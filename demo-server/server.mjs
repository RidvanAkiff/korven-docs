import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_ROOT = path.resolve(__dirname, '..');
const ENV_PATH = path.join(__dirname, '.env');
const SYNC_ONCE = process.argv.includes('--sync-once');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(ENV_PATH);

const HOST = '127.0.0.1';
const PORT = Number.parseInt(process.env.PORT || '4173', 10) || 4173;
const MYSQL_HOST = process.env.MYSQL_HOST || '127.0.0.1';
const MYSQL_PORT = Number.parseInt(process.env.MYSQL_PORT || '3306', 10) || 3306;
const MYSQL_USER = process.env.MYSQL_USER || '';
const MYSQL_PASSWORD = process.env.MYSQL_PASSWORD || '';
const MYSQL_DATABASE = process.env.MYSQL_DATABASE || 'korven_demo';
const IP_HASH_SALT = process.env.IP_HASH_SALT || crypto.randomBytes(16).toString('hex');
const SUPABASE_SYNC_URL = (process.env.SUPABASE_SYNC_URL || '').trim();
const SUPABASE_SYNC_TOKEN = (process.env.SUPABASE_SYNC_TOKEN || '').trim();
const SYNC_INTERVAL_MS = Math.max(
  5000,
  Number.parseInt(process.env.SYNC_INTERVAL_MS || '10000', 10) || 10000
);

const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_SIZES = new Set(['', '1-10', '11-50', '51-200', '201-1000', '1000+']);
const ALLOWED_INTERESTS = new Set(['', 'Bulut', 'Yerel Kurulum', 'Korven Kutu', 'Henüz karar vermedim']);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const pool =
  MYSQL_USER && MYSQL_DATABASE
    ? mysql.createPool({
        host: MYSQL_HOST,
        port: MYSQL_PORT,
        user: MYSQL_USER,
        password: MYSQL_PASSWORD,
        database: MYSQL_DATABASE,
        waitForConnections: true,
        connectionLimit: 5,
        queueLimit: 20,
        charset: 'utf8mb4',
      })
    : null;

const syncEnabled = Boolean(pool && SUPABASE_SYNC_URL && SUPABASE_SYNC_TOKEN);
const syncState = {
  enabled: syncEnabled,
  intervalMs: SYNC_INTERVAL_MS,
  lastSyncAt: null,
  lastSyncedCount: 0,
  totalSynced: 0,
  lastError: null,
};
let syncInFlight = false;

const rateBuckets = new Map();

function isLoopback(addr) {
  return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
}

function hashIp(addr) {
  return crypto.createHash('sha256').update(`${addr || 'unknown'}:${IP_HASH_SALT}`).digest('hex');
}

function toMysqlDateTime(isoValue) {
  const dt = new Date(isoValue || Date.now());
  if (Number.isNaN(dt.getTime())) {
    return new Date().toISOString().slice(0, 19).replace('T', ' ');
  }
  return dt.toISOString().slice(0, 19).replace('T', ' ');
}

function checkRateLimit(ipKey) {
  const now = Date.now();
  const list = (rateBuckets.get(ipKey) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (list.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ipKey, list);
    return false;
  }
  list.push(now);
  rateBuckets.set(ipKey, list);
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets.entries()) {
      const fresh = v.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, fresh);
    }
  }
  return true;
}

function applySecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'DENY');
}

function sendJson(res, statusCode, body) {
  applySecurityHeaders(res);
  const payload = JSON.stringify(body);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    let aborted = false;

    req.on('data', (chunk) => {
      if (aborted) return;
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        aborted = true;
        reject(Object.assign(new Error('payload_too_large'), { code: 'PAYLOAD_TOO_LARGE' }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (aborted) return;
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(text));
      } catch {
        reject(Object.assign(new Error('invalid_json'), { code: 'INVALID_JSON' }));
      }
    });

    req.on('error', () => {
      if (!aborted) reject(Object.assign(new Error('read_error'), { code: 'READ_ERROR' }));
    });
  });
}

function validateInput(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { error: 'Geçersiz istek gövdesi.' };
  }

  const website = typeof raw.website === 'string' ? raw.website.trim() : '';
  if (website.length > 0) {
    return { honeypot: true };
  }

  const full_name = typeof raw.full_name === 'string' ? raw.full_name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const company_name = typeof raw.company_name === 'string' ? raw.company_name.trim() : '';
  const company_size = typeof raw.company_size === 'string' ? raw.company_size.trim() : '';
  const interest = typeof raw.interest === 'string' ? raw.interest.trim() : '';
  const notes = typeof raw.notes === 'string' ? raw.notes.trim() : '';
  const kvkk_accepted = raw.kvkk_accepted === true;

  if (full_name.length < 2 || full_name.length > 120) {
    return { error: 'Ad soyad 2 ile 120 karakter arasında olmalıdır.' };
  }
  if (!email || email.length > 190 || !EMAIL_RE.test(email)) {
    return { error: 'Geçerli bir e-posta adresi girin.' };
  }
  if (phone.length > 40) {
    return { error: 'Telefon numarası en fazla 40 karakter olabilir.' };
  }
  if (!company_name || company_name.length > 160) {
    return { error: 'Şirket adı zorunludur (en fazla 160 karakter).' };
  }
  if (!ALLOWED_SIZES.has(company_size)) {
    return { error: 'Geçersiz çalışan sayısı seçimi.' };
  }
  if (!ALLOWED_INTERESTS.has(interest)) {
    return { error: 'Geçersiz kurulum tercihi seçimi.' };
  }
  if (notes.length > 2000) {
    return { error: 'Notlar alanı en fazla 2000 karakter olabilir.' };
  }
  if (!kvkk_accepted) {
    return { error: 'KVKK aydınlatma onayı zorunludur.' };
  }

  return {
    data: {
      full_name,
      email,
      phone: phone || null,
      company_name,
      company_size: company_size || null,
      interest: interest || null,
      notes: notes || null,
      kvkk_accepted: 1,
    },
  };
}

async function syncFromCloud() {
  if (!syncEnabled) {
    return { ok: false, skipped: true, synced: 0, reason: 'sync_not_configured' };
  }
  if (syncInFlight) {
    return { ok: true, skipped: true, synced: 0, reason: 'already_running' };
  }
  syncInFlight = true;
  let totalBatch = 0;

  try {
    const [maxRows] = await pool.query('SELECT COALESCE(MAX(remote_id), 0) AS last_id FROM demo_requests');
    let lastId = Number(maxRows[0]?.last_id || 0);

    for (let page = 0; page < 10; page += 1) {
      const url = new URL(SUPABASE_SYNC_URL);
      url.searchParams.set('after_id', String(lastId));
      url.searchParams.set('limit', '100');

      const resp = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${SUPABASE_SYNC_TOKEN}`,
          Accept: 'application/json',
        },
      });

      if (!resp.ok) {
        throw new Error(`sync_http_${resp.status}`);
      }

      const payload = await resp.json();
      const items = Array.isArray(payload?.items) ? payload.items : [];
      if (items.length === 0) break;

      for (const item of items) {
        const remoteId = Number(item.id);
        if (!Number.isFinite(remoteId) || remoteId <= 0) continue;

        const [res] = await pool.execute(
          `INSERT IGNORE INTO demo_requests
            (remote_id, source_origin, full_name, email, phone, company_name, company_size, interest, notes, kvkk_accepted, status, ip_hash, user_agent, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            remoteId,
            String(item.source_origin || 'github-pages').slice(0, 120),
            String(item.full_name || '').slice(0, 120),
            String(item.email || '').slice(0, 190),
            item.phone ? String(item.phone).slice(0, 40) : null,
            String(item.company_name || '').slice(0, 160),
            item.company_size ? String(item.company_size).slice(0, 20) : null,
            item.interest ? String(item.interest).slice(0, 40) : null,
            item.notes ? String(item.notes).slice(0, 2000) : null,
            item.kvkk_accepted ? 1 : 0,
            String(item.status || 'NEW').slice(0, 32),
            item.ip_hash ? String(item.ip_hash).slice(0, 64) : null,
            item.user_agent ? String(item.user_agent).slice(0, 255) : null,
            toMysqlDateTime(item.created_at),
          ]
        );
        if (res.affectedRows > 0) totalBatch += 1;
        if (remoteId > lastId) lastId = remoteId;
      }

      if (items.length < 100) break;
    }

    syncState.lastSyncAt = new Date().toISOString();
    syncState.lastSyncedCount = totalBatch;
    syncState.totalSynced += totalBatch;
    syncState.lastError = null;
    if (totalBatch > 0) {
      console.log(`[demo-server] Bulut senkronu tamamlandı: ${totalBatch} yeni talep MySQL'e eklendi.`);
    }
    return { ok: true, synced: totalBatch, lastSyncAt: syncState.lastSyncAt };
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'sync_failed';
    syncState.lastError = reason;
    console.warn(`[demo-server] Bulut senkron uyarısı: ${reason}`);
    return { ok: false, synced: totalBatch, error: reason };
  } finally {
    syncInFlight = false;
  }
}

function serveStatic(req, res, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    applySecurityHeaders(res);
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (decoded.includes('\0') || decoded.includes('\\')) {
    applySecurityHeaders(res);
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const normalized = path.posix.normalize(decoded);
  if (normalized.startsWith('/..') || normalized.includes('/../')) {
    applySecurityHeaders(res);
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const segments = normalized.split('/').filter(Boolean);
  if (
    segments.some((seg) => seg.startsWith('.') || seg.toLowerCase() === 'demo-server') &&
    !(segments.length === 1 && segments[0] === '')
  ) {
    applySecurityHeaders(res);
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const relPath = normalized === '/' ? 'index.html' : normalized.slice(1);
  const absPath = path.resolve(SITE_ROOT, relPath);
  if (absPath !== SITE_ROOT && !absPath.startsWith(SITE_ROOT + path.sep)) {
    applySecurityHeaders(res);
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let stat;
  try {
    stat = fs.statSync(absPath);
  } catch {
    applySecurityHeaders(res);
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const filePath = stat.isDirectory() ? path.join(absPath, 'index.html') : absPath;
  if (!filePath.startsWith(SITE_ROOT + path.sep) || !fs.existsSync(filePath)) {
    applySecurityHeaders(res);
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  applySecurityHeaders(res);
  res.writeHead(200, { 'Content-Type': contentType });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('Internal Error');
  });
  stream.pipe(res);
}

if (SYNC_ONCE) {
  syncFromCloud()
    .then(async (res) => {
      console.log(JSON.stringify(res));
      if (pool) await pool.end();
      process.exit(res.ok ? 0 : 1);
    })
    .catch(async () => {
      if (pool) await pool.end();
      process.exit(1);
    });
} else {
  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url || '/', `http://${HOST}:${PORT}`);
    const pathname = reqUrl.pathname;

    if (pathname === '/api/health' && req.method === 'GET') {
      if (!pool) {
        sendJson(res, 503, { ok: false, mysql: false, error: 'db_not_configured', cloud_sync: syncState });
        return;
      }
      try {
        await pool.query('SELECT 1');
        sendJson(res, 200, { ok: true, mysql: true, cloud_sync: syncState });
      } catch {
        sendJson(res, 503, { ok: false, mysql: false, error: 'db_unavailable', cloud_sync: syncState });
      }
      return;
    }

    if (pathname === '/api/sync' && req.method === 'POST') {
      if (!isLoopback(req.socket.remoteAddress || '')) {
        sendJson(res, 403, { message: 'Bu uç nokta yalnızca yerel erişime açıktır.' });
        return;
      }
      const result = await syncFromCloud();
      sendJson(res, result.ok ? 200 : 503, result);
      return;
    }

    if (pathname === '/api/demo-requests' && req.method === 'POST') {
      const contentType = String(req.headers['content-type'] || '').toLowerCase();
      if (!contentType.startsWith('application/json')) {
        sendJson(res, 400, { message: 'Yalnızca application/json içeriği kabul edilir.' });
        return;
      }

      const remoteAddr = req.socket.remoteAddress || '';
      const ipKey = hashIp(remoteAddr);
      if (!checkRateLimit(ipKey)) {
        sendJson(res, 429, { message: 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.' });
        return;
      }

      let raw;
      try {
        raw = await readJsonBody(req);
      } catch (err) {
        if (err && err.code === 'PAYLOAD_TOO_LARGE') {
          sendJson(res, 413, { message: 'İstek gövdesi izin verilen boyutu aşıyor.' });
          return;
        }
        sendJson(res, 400, { message: 'Geçersiz JSON biçimi.' });
        return;
      }

      const checked = validateInput(raw);
      if (checked.honeypot) {
        sendJson(res, 201, { id: 0, ok: true });
        return;
      }
      if (checked.error) {
        sendJson(res, 400, { message: checked.error });
        return;
      }

      if (!pool) {
        sendJson(res, 503, { message: 'Veritabanı bağlantısı henüz yapılandırılmadı.' });
        return;
      }

      const userAgent = String(req.headers['user-agent'] || '').slice(0, 255) || null;
      try {
        const [result] = await pool.execute(
          `INSERT INTO demo_requests
            (source_origin, full_name, email, phone, company_name, company_size, interest, notes, kvkk_accepted, ip_hash, user_agent)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            'local',
            checked.data.full_name,
            checked.data.email,
            checked.data.phone,
            checked.data.company_name,
            checked.data.company_size,
            checked.data.interest,
            checked.data.notes,
            checked.data.kvkk_accepted,
            ipKey,
            userAgent,
          ]
        );
        sendJson(res, 201, { id: result.insertId, ok: true });
      } catch (err) {
        console.error('[demo-server] Insert error:', err && err.code ? err.code : 'unknown');
        sendJson(res, 500, { message: 'Kayıt sırasında bir hata oluştu.' });
      }
      return;
    }

    if (pathname === '/api/demo-requests' && req.method === 'GET') {
      if (!isLoopback(req.socket.remoteAddress || '')) {
        sendJson(res, 403, { message: 'Bu uç nokta yalnızca yerel erişime açıktır.' });
        return;
      }
      if (!pool) {
        sendJson(res, 503, { ok: false, error: 'db_not_configured' });
        return;
      }
      try {
        const [rows] = await pool.query(
          `SELECT id, remote_id, source_origin, full_name, email, phone, company_name, company_size, interest, notes, status, created_at
           FROM demo_requests
           ORDER BY id DESC
           LIMIT 100`
        );
        sendJson(res, 200, { items: rows });
      } catch (err) {
        console.error('[demo-server] List error:', err && err.code ? err.code : 'unknown');
        sendJson(res, 500, { message: 'Kayıtlar alınırken bir hata oluştu.' });
      }
      return;
    }

    if (pathname.startsWith('/api/')) {
      sendJson(res, 404, { message: 'Uç nokta bulunamadı.' });
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      applySecurityHeaders(res);
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method Not Allowed');
      return;
    }

    serveStatic(req, res, pathname);
  });

  server.listen(PORT, HOST, async () => {
    console.log(`[demo-server] KORVEN vitrin ve demo API hazır: http://${HOST}:${PORT}/#demo`);
    if (!pool) {
      console.warn('[demo-server] Uyarı: .env yapılandırılmadı. Kurulum için .\\demo-server\\setup-mysql.ps1 çalıştırın.');
      return;
    }
    try {
      await pool.query('SELECT 1');
      console.log(`[demo-server] MySQL bağlantısı doğrulandı (${MYSQL_HOST}:${MYSQL_PORT}/${MYSQL_DATABASE}).`);
      if (syncEnabled) {
        console.log(`[demo-server] Bulut senkronu etkin (${SYNC_INTERVAL_MS / 1000} sn aralıkla).`);
        await syncFromCloud();
        const timer = setInterval(() => {
          void syncFromCloud();
        }, SYNC_INTERVAL_MS);
        timer.unref();
      }
    } catch (err) {
      console.warn(
        `[demo-server] Uyarı: MySQL bağlantısı henüz kurulamadı (${err && err.code ? err.code : 'unknown'}).`
      );
    }
  });

  function shutdown() {
    server.close(async () => {
      if (pool) {
        try {
          await pool.end();
        } catch {
          // ignore close errors
        }
      }
      process.exit(0);
    });
  }

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
