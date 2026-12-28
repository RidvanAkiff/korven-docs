import {
  ALL_CAPABILITIES,
  BOLUM_0_GUARANTEES,
  COMMERCIAL_SUITES,
  DOMAIN_INDEX,
  ROLES,
} from './catalog-data.js';
import { BUNDLE_INFO, REPORTS } from './reports-data.js';

const SCREENSHOTS = [
  { file: 'phase0_live_login.jpg', title: 'Kurumsal Giriş ve Kiosk Modu', phase: 'f1', phaseLabel: 'Faz 0–1', desc: 'Çift kiracı seçimi, parola ve saha kiosk giriş ekranı.' },
  { file: 'phase1_live_cockpit.jpg', title: 'Canlı Yönetici Kokpiti', phase: 'f1', phaseLabel: 'Faz 1', desc: 'Günlük nakit akışı, onay kuyruğu ve modül durum özeti.' },
  { file: 'phase1_live_sales.jpg', title: 'Satış, CRM ve Akıllı Teklif', phase: 'f1', phaseLabel: 'Faz 1', desc: 'Fırsat hattı, taban kâr kontrolü ve sipariş dönüşümü.' },
  { file: 'phase1_live_finance.jpg', title: 'Finans, TDHP ve e-Belge', phase: 'f1', phaseLabel: 'Faz 1', desc: 'Çift taraflı yevmiye, GİB 16 haneli seri ve OCR girişi.' },
  { file: 'phase1_live_hr.jpg', title: 'İK, PDKS ve Özlük Yönetimi', phase: 'f1', phaseLabel: 'Faz 1', desc: 'Biyometri engelli Kart/QR/PIN puantajı, izin ve masraf.' },
  { file: 'phase1_live_kvkk.jpg', title: 'KVKK, Merkle ve Ed25519 Lisans', phase: 'f1', phaseLabel: 'Faz 1', desc: '145 yetenek durumu, TOTP/Passkey ve zamanlanmış görevler.' },
  { file: 'phase2_live_cockpit.jpg', title: 'Holding Konsolide Kokpit', phase: 'f2', phaseLabel: 'Faz 2', desc: 'Çoklu tüzel kişilik özeti ve canlı denetim bildirim akışı.' },
  { file: 'phase2_live_finance.jpg', title: 'Hazine, Bütçe ve Vergi Radarı', phase: 'f2', phaseLabel: 'Faz 2', desc: 'What-If nakit simülasyonu, kredi/teminat ve ön kontrol radarı.' },
  { file: 'phase2_live_industrial.jpg', title: 'MRP, Fason ve Kalite/NCR', phase: 'f2', phaseLabel: 'Faz 2', desc: 'Üretim planlama, malzeme ihtiyaçları ve lot karantina takibi.' },
  { file: 'phase2_live_edge_secops.jpg', title: 'Kutu S/M, Filo ve SecOps', phase: 'f2', phaseLabel: 'Faz 2', desc: 'Saha cihaz sağlığı, OTA dağıtım ve güvenlik olay izleme.' },
  { file: 'phase3_live_finance_ifrs.jpg', title: 'VUK + IFRS Paralel Kayıt', phase: 'f3', phaseLabel: 'Faz 3', desc: 'Dönem sonu IFRS düzeltmeleri ve SMMM bordro onay kuyruğu.' },
  { file: 'phase3_live_verticals.jpg', title: '5 Sektörel Dikey Paket', phase: 'f3', phaseLabel: 'Faz 3', desc: 'HoReCa, randevu, mülk/TÜFE, tarım e-müstahsil ve oto servis.' },
  { file: 'phase3_live_hr_gov.jpg', title: 'Bordro, OKR, ISO ve SKDM', phase: 'f3', phaseLabel: 'Faz 3', desc: 'Resmi bordro/MUHSGK, OKR hedefleri, ISO denetimi ve karbon.' },
  { file: 'phase3_live_ai_studio.jpg', title: 'Mini-App Stüdyosu ve Yerel LLM', phase: 'f3', phaseLabel: 'Faz 3', desc: 'Özel iş ekranı tasarımcısı ve hava boşluklu model ayarı.' },
  { file: 'phase3_live_edge_byok.jpg', title: 'Kutu L-AI, LPR ve BYOK/CMEK', phase: 'f3', phaseLabel: 'Faz 3', desc: 'Kamera/Andon köprüsü, KMS anahtar yönetimi ve kripto-imha.' },
];

const HERO_TABS = [
  { id: 'kokpit', label: 'Kokpit', file: 'phase1_live_cockpit.jpg', captionTitle: 'Kokpit (Faz 1)', captionText: 'Canlı nakit, onay kuyruğu ve genel durum özeti' },
  { id: 'finans', label: 'Finans & TDHP', file: 'phase1_live_finance.jpg', captionTitle: 'Finans (Faz 1)', captionText: 'Çift taraflı TDHP yevmiye, e-Fatura ve OCR belge akışı' },
  { id: 'ifrs', label: 'VUK + IFRS', file: 'phase3_live_finance_ifrs.jpg', captionTitle: 'Finans (Faz 3)', captionText: 'Paralel VUK/IFRS defteri ve SMMM bordro onay kuyruğu' },
  { id: 'kvkk', label: 'KVKK & Lisans', file: 'phase1_live_kvkk.jpg', captionTitle: 'KVKK & Ayar', captionText: 'Ed25519 lisans manifestosu, Merkle mühür ve MFA yönetimi' },
  { id: 'byok', label: 'Kutu L-AI & BYOK', file: 'phase3_live_edge_byok.jpg', captionTitle: 'Kutu / OT (Faz 3)', captionText: 'Saha cihaz filosu, LPR/Andon ve BYOK anahtar kontrolü' },
];

const MODULES = [
  {
    id: 'kokpit',
    name: 'Kokpit ve Holding',
    count: '00.02–03',
    summary: 'Günlük nakit, onay kuyruğu, cari 360° rehberi ve çoklu şirket konsolidasyonunu tek merkezde toplar.',
    f1: 'Canlı yönetici kokpiti, günlük özet, cari rehber ve çoklu tüzel kişilikler arası geçiş.',
    f2: 'Grup içi elemeli konsolide nakit/bilanço, What-If etki simülasyonu ve mobil Passkey onayı.',
    f3: 'İzole kum alanı (sandbox), beyaz etiket ve kurumsal yönetim kurulu raporları.',
    roles: 'Yönetici/CFO, Beyaz Yaka, Satın Alma, İK & İSG, Çalışan Self-Servis',
    shot: 'phase2_live_cockpit.jpg',
    shotAlt: 'Holding konsolide kokpit ekranı',
  },
  {
    id: 'satis',
    name: 'Satış ve CRM',
    count: '01.01–04',
    summary: 'Fırsat hattından akıllı teklife, siparişe ve saha plasiyer yönetimine kadar tüm gelir sürecini yürütür.',
    f1: 'Cari 360°, fırsat yönetimi, taban kâr/vade kontrollü teklif ve satış siparişi dönüşümü.',
    f2: 'Prim/kota hesaplama, VoIP/CTI çağrı kaydı, plasiyer rut takibi, NPS ve İYS izin yönetimi.',
    f3: 'K-anonim sektör aynası ve gelişmiş kârlılık kıyaslamaları.',
    roles: 'Yönetici/CFO, Beyaz Yaka',
    shot: 'phase1_live_sales.jpg',
    shotAlt: 'Satış ve CRM ekranı',
  },
  {
    id: 'stok',
    name: 'Stok, Depo ve Satın Alma',
    count: '02.01–04',
    summary: 'Çoklu depo, FIFO/FEFO takibi, satınalma talepleri, üçlü mutabakat ve kalite karantinasını kapsar.',
    f1: 'Çoklu depo, barkod/kantar, FIFO, satınalma siparişi, mal kabul ve üçlü eşleştirme.',
    f2: 'WMS dalga toplama, dış ticaret dosyaları, POD teslimat kanıtı ve lot izlenebilirlik.',
    f3: 'KORVEN↔KORVEN B2B tedarikçi ağı ve otomatik UBL-TR sipariş alışverişi.',
    roles: 'Yönetici/CFO, Beyaz Yaka, Satın Alma, Mavi Yaka',
    shot: 'phase2_live_industrial.jpg',
    shotAlt: 'Stok ve üretim operasyon ekranı',
  },
  {
    id: 'finans',
    name: 'Finans ve Muhasebe',
    count: '03.01–04',
    summary: 'Değiştirilemez çift taraflı TDHP yevmiye, 16 haneli GİB e-Belge, banka mutabakatı ve hazine yönetimidir.',
    f1: 'TDHP yevmiye, mizan, KDV1/KDV2/MUHSGK, 16 haneli e-Fatura/e-Arşiv, çek/senet ve MSSQL göç.',
    f2: 'Hazine, kredi/teminat, bütçe, ISO 20022 camt.053/MT940 banka ekstresi ve vergi radarı.',
    f3: 'VUK + IFRS paralel defteri, XBRL-GL e-Defter/Berat ve SMMM Maker-Checker onayı.',
    roles: 'Yönetici/CFO, Beyaz Yaka, Mali Müşavir (SMMM — 0×)',
    shot: 'phase3_live_finance_ifrs.jpg',
    shotAlt: 'Finans VUK ve IFRS ekranı',
  },
  {
    id: 'perakende',
    name: 'Perakende, POS ve E-Ticaret',
    count: '04.01–04',
    summary: 'Mağaza kasası, pazaryeri entegrasyonları, sadakat programları ve çevrimdışı satış sürekliliğini sağlar.',
    f1: 'Sipariş eşleştirme, temel VUK 507 kasa akışı ve pazaryeri stok senkronizasyonu.',
    f2: 'Offline POS, sadakat/hediye çeki, kampanya kuralları ve iyzico/PayTR/Param webhook.',
    f3: 'Çoklu şube dikey POS akışları (HoReCa masa/KDS bağlantısı).',
    roles: 'Yönetici/CFO, Beyaz Yaka, Mavi Yaka',
    shot: 'phase2_live_finance.jpg',
    shotAlt: 'Hazine ve tahsilat ekranı',
  },
  {
    id: 'uretim',
    name: 'Üretim, MRP ve Sektörler',
    count: '05.01–08',
    summary: 'Ürün ağacından iş emrine, kalite kontrolünden 5 dikey sektör paketine kadar üretim operasyonunu yönetir.',
    f1: 'BOM ürün ağacı, iş emri, fire kaydı ve geri düşüm (backflush) maliyet hesabı.',
    f2: 'MRP malzeme planlama, fason takip, kapasite, maliyet sapması ve kalite/NCR karantinası.',
    f3: 'HoReCa/KDS, randevu, mülk/TÜFE, tarım e-müstahsil ve oto servis dikey şablonları.',
    roles: 'Yönetici/CFO, Beyaz Yaka, Mavi Yaka',
    shot: 'phase3_live_verticals.jpg',
    shotAlt: 'Sektörel dikey paketler ekranı',
  },
  {
    id: 'proje',
    name: 'Proje, Görev ve Hakediş',
    count: '05.03',
    summary: 'İş kırılım yapısı (WBS), zaman/maliyet kaydı, saha görevleri ve taşeron hakedişlerini izler.',
    f1: 'Proje tanımlama, görev atama, kişisel iş listesi ve temel süre takibi.',
    f2: 'WBS aşamaları, taşeron/müşteri hakediş dosyaları ve bütçe gerçekleşme farkları.',
    f3: 'Kurumsal KPI/OKR hedefleriyle otomatik proje ilerleme senkronizasyonu.',
    roles: 'Yönetici/CFO, Beyaz Yaka, Çalışan Self-Servis',
    shot: 'phase2_live_industrial.jpg',
    shotAlt: 'Proje ve endüstriyel takip ekranı',
  },
  {
    id: 'ik',
    name: 'İK, İSG ve Bordro',
    count: '06.01–08',
    summary: 'Özlük dosyasından biyometri yasaklı Kart/QR PDKS puantajına, EDYS/KEP ve 2026 bordroya kadar uzanır.',
    f1: 'Özlük, izin, vardiya, Kart/QR/PIN PDKS, self-servis masraf/izin ve devir-teslim.',
    f2: 'EDYS/e-İmza/KEP, şirket wiki/SOP, zimmet/filo, İSG, nizamiye ziyaretçi ve işe alım.',
    f3: '2026 kümülatif TR bordro, MUHSGK XML, OKR, ISO 9001/27001, SKDM ve hukuk/YK defteri.',
    roles: 'Yönetici/CFO, İK & İSG, Çalışan Self-Servis',
    shot: 'phase3_live_hr_gov.jpg',
    shotAlt: 'İK, bordro, OKR ve yönetişim ekranı',
  },
  {
    id: 'ai',
    name: 'Korven Yardımcı Zekâ ve Stüdyo',
    count: '07.01–04',
    summary: 'İzole Python yan servisi üzerinden PII maskeli özet, Tesseract OCR ve özel mini-app tasarımı sunar.',
    f1: 'Ekran farkında yardımcı asistan, insan onaylı (HITL) taslak üretimi ve kredi takibi.',
    f2: 'Tesseract (tur+eng) belge OCR, sesli komut taslağı, sözleşme özeti ve kaçak radarı.',
    f3: 'Mini-App Stüdyosu (DRAFT kilitli) ve hava boşluklu yerel LLM (Ollama) desteği.',
    roles: 'Yönetici/CFO, Beyaz Yaka, Satın Alma, İK & İSG',
    shot: 'phase3_live_ai_studio.jpg',
    shotAlt: 'Mini-App Stüdyosu ve yerel model ekranı',
  },
  {
    id: 'kutu',
    name: 'Korven Kutu / OT ve Edge',
    count: '08.01–05',
    summary: 'Kesintili fabrika ve depo ağlarında çevrimdışı çalışan donanım köprüsü, filo yönetimi ve kamera/Andon entegrasyonudur.',
    f1: 'Mobil çevrimdışı mod, veritabanısız OT/IoT köprüsü, kantar ve barkod okuyucu.',
    f2: 'Korven Kutu S/M, delta senkronizasyon, 4G/LTE acil mod, OTA dağıtım ve SecOps izleme.',
    f3: 'Korven Kutu L-AI, LPR plaka/kamera, Andon/ESL göstergeleri ve BYOK anahtar kilidi.',
    roles: 'Yönetici/CFO, Mavi Yaka',
    shot: 'phase3_live_edge_byok.jpg',
    shotAlt: 'Kutu L-AI ve BYOK anahtar yönetim ekranı',
  },
  {
    id: 'portal',
    name: 'Portallar ve Servis Masası',
    count: '04.01, 10.01',
    summary: 'Müşteri, bayi ve tedarikçilerin şifresiz güvenli bağlantılar ve Write-OTP ile işlem yapmasını sağlar.',
    f1: 'Magic-link müşteri ve bayi portalları, bakiye/ekstre görüntüleme ve sipariş talebi.',
    f2: 'Tedarikçi RFQ fiyat toplama, saha servis iş emri ve iç IT/destek talep masası.',
    f3: 'B2B ağ üzerinden tek QR ile karşı firma eşleşmesi ve mutabakat onayı.',
    roles: 'Yönetici/CFO, Beyaz Yaka, Satın Alma',
    shot: 'phase1_live_sales.jpg',
    shotAlt: 'Portal ve ticari akış ekranı',
  },
  {
    id: 'kvkk',
    name: 'KVKK, Lisans ve Yönetişim',
    count: '11.01–03',
    summary: 'Ed25519 lisans doğrulama, Merkle denetim kökü, MFA/Passkey, kullanıcı yönetimi ve veri özgürlüğü ihracıdır.',
    f1: 'Ed25519 manifesto, JSON/CSV/SQL veri ihracı, JIT destek kilidi, Panik Kilidi ve TOTP/Passkey.',
    f2: 'VERBİS envanteri, API anahtar kapsamları, SSRF korumalı webhook ve KVKK m.11 imha.',
    f3: 'BYOK/CMEK kripto-imha, Geo-DR hazırlığı ve RFC-3161 zaman damgası entegrasyonu.',
    roles: 'Yönetici/CFO, İK & İSG, Mali Müşavir (sınırlı)',
    shot: 'phase1_live_kvkk.jpg',
    shotAlt: 'KVKK ve imzalı lisans manifestosu ekranı',
  },
];

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function phaseBadgeClass(release) {
  if (release === 'Faz 1') return 'badge badge-f1';
  if (release === 'Faz 2') return 'badge badge-f2';
  return 'badge badge-f3';
}

/* Safe Markdown -> HTML renderer (escapes raw HTML before formatting) */
function renderMarkdownSafe(md) {
  const lines = String(md ?? '').replaceAll('\r\n', '\n').split('\n');
  let html = '';
  let inCode = false;
  let codeBuf = [];
  let inList = null;
  let inTable = false;
  let tableHeaderDone = false;

  const closeList = () => {
    if (inList) {
      html += `</${inList}>`;
      inList = null;
    }
  };
  const closeTable = () => {
    if (inTable) {
      html += '</tbody></table>';
      inTable = false;
      tableHeaderDone = false;
    }
  };

  const inline = (text) => {
    let out = esc(text);
    out = out.replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`);
    out = out.replace(/\*\*([^*]+)\*\*/g, (_, b) => `<strong>${b}</strong>`);
    out = out.replace(/\*([^*]+)\*/g, (_, i) => `<em>${i}</em>`);
    return out;
  };

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
    if (raw.trim().startsWith('```')) {
      if (inCode) {
        html += `<pre><code>${esc(codeBuf.join('\n'))}</code></pre>`;
        codeBuf = [];
        inCode = false;
      } else {
        closeList();
        closeTable();
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      codeBuf.push(raw);
      continue;
    }
    const trimmed = raw.trim();
    if (!trimmed) {
      closeList();
      closeTable();
      continue;
    }
    if (/^---+$/.test(trimmed)) {
      closeList();
      closeTable();
      html += '<hr />';
      continue;
    }
    // Table rows
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      closeList();
      const cells = trimmed.slice(1, -1).split('|').map((c) => c.trim());
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) {
        tableHeaderDone = true;
        continue;
      }
      if (!inTable) {
        html += '<table><thead><tr>' + cells.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>';
        inTable = true;
        tableHeaderDone = false;
      } else {
        if (!tableHeaderDone) {
          html += '<tr>' + cells.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr>';
        } else {
          html += '<tr>' + cells.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>';
        }
      }
      continue;
    }
    closeTable();

    const hMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
    if (hMatch) {
      closeList();
      const lvl = hMatch[1].length;
      html += `<h${lvl}>${inline(hMatch[2])}</h${lvl}>`;
      continue;
    }
    if (trimmed.startsWith('>')) {
      closeList();
      html += `<blockquote>${inline(trimmed.replace(/^>\s*/, ''))}</blockquote>`;
      continue;
    }
    const ulMatch = trimmed.match(/^[-*]\s+(.*)$/);
    if (ulMatch) {
      if (inList !== 'ul') {
        closeList();
        html += '<ul>';
        inList = 'ul';
      }
      html += `<li>${inline(ulMatch[1])}</li>`;
      continue;
    }
    const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (olMatch) {
      if (inList !== 'ol') {
        closeList();
        html += '<ol>';
        inList = 'ol';
      }
      html += `<li>${inline(olMatch[1])}</li>`;
      continue;
    }
    closeList();
    html += `<p>${inline(trimmed)}</p>`;
  }
  closeList();
  closeTable();
  if (inCode) {
    html += `<pre><code>${esc(codeBuf.join('\n'))}</code></pre>`;
  }
  return html;
}

/* Reduced Motion Preference */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  document.documentElement.classList.add('js-ready');
}

/* Scroll Progress Bar & Sticky Header Elevation */
const scrollProgressEl = document.getElementById('scroll-progress');
const siteHeaderEl = document.querySelector('.site-header');
let scrollTicking = false;

function updateScrollUI() {
  const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
  siteHeaderEl?.classList.toggle('is-scrolled', scrollY > 12);
  if (scrollProgressEl && !prefersReducedMotion) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    scrollProgressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
  scrollTicking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  },
  { passive: true },
);
updateScrollUI();

/* Scroll-Spy Active Navigation Highlight */
const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"], .mobile-nav a[href^="#"]'));
const trackedSections = Array.from(new Set(navLinks.map((a) => a.getAttribute('href').slice(1))))
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function setActiveNav(id) {
  navLinks.forEach((a) => {
    const active = a.getAttribute('href') === `#${id}`;
    a.classList.toggle('is-active', active);
    if (active) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

if ('IntersectionObserver' in window && trackedSections.length > 0) {
  const spyObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target?.id) {
        setActiveNav(visible[0].target.id);
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
  );
  trackedSections.forEach((sec) => spyObserver.observe(sec));
}

/* Scroll-Choreographed Reveals */
const revealEls = Array.from(document.querySelectorAll('.krv-reveal'));
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}

/* Animated Numeric Counters (ease-out cubic, tabular-nums) */
const counterEls = Array.from(document.querySelectorAll('[data-count-to]'));
function animateCounter(el) {
  if (el.dataset.counted === 'true') return;
  el.dataset.counted = 'true';
  const target = Number(el.dataset.countTo);
  const decimals = Number(el.dataset.countDecimals || 0);
  const suffix = el.dataset.countSuffix || '';
  const fmt = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  if (prefersReducedMotion || !Number.isFinite(target)) {
    el.textContent = `${fmt.format(target)}${suffix}`;
    return;
  }

  const duration = 760;
  const start = performance.now();
  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const current = t === 1 ? target : target * eased;
    el.textContent = `${fmt.format(current)}${suffix}`;
    if (t < 1) window.requestAnimationFrame(frame);
  }
  window.requestAnimationFrame(frame);
}

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  counterEls.forEach((el) => animateCounter(el));
} else {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  counterEls.forEach((el) => counterObserver.observe(el));
}

/* Mobile Menu */
const mobileBtn = document.getElementById('mobile-menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
mobileBtn?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('is-open');
  mobileBtn.setAttribute('aria-expanded', String(open));
});
mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('is-open');
    mobileBtn?.setAttribute('aria-expanded', 'false');
  });
});

/* Hero Preview Tabs */
const heroTabsEl = document.getElementById('hero-tabs');
const heroImgEl = document.getElementById('hero-preview-img');
const heroCaptionEl = document.getElementById('hero-preview-caption');
let activeHeroFile = HERO_TABS[0].file;

let heroSwapTimer = null;
function setHeroTab(id) {
  const tab = HERO_TABS.find((t) => t.id === id) || HERO_TABS[0];
  if (activeHeroFile === tab.file && heroImgEl.getAttribute('src')?.includes(tab.file)) {
    heroTabsEl.querySelectorAll('button').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.heroTab === tab.id));
    });
    return;
  }
  activeHeroFile = tab.file;
  heroTabsEl.querySelectorAll('button').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.heroTab === tab.id));
  });

  if (prefersReducedMotion) {
    heroImgEl.src = `./assets/screenshots/${tab.file}`;
    heroImgEl.alt = `${tab.captionTitle} ekran görüntüsü`;
    heroCaptionEl.innerHTML = `<strong>${esc(tab.captionTitle)}</strong> ${esc(tab.captionText)}`;
    return;
  }

  window.clearTimeout(heroSwapTimer);
  heroImgEl.classList.add('is-swapping');
  heroCaptionEl.classList.add('is-swapping');
  heroSwapTimer = window.setTimeout(() => {
    heroImgEl.src = `./assets/screenshots/${tab.file}`;
    heroImgEl.alt = `${tab.captionTitle} ekran görüntüsü`;
    heroCaptionEl.innerHTML = `<strong>${esc(tab.captionTitle)}</strong> ${esc(tab.captionText)}`;
    const reveal = () => {
      heroImgEl.classList.remove('is-swapping');
      heroCaptionEl.classList.remove('is-swapping');
    };
    if (heroImgEl.complete) reveal();
    else heroImgEl.addEventListener('load', reveal, { once: true });
    window.setTimeout(reveal, 260);
  }, 110);
}

if (heroTabsEl) {
  heroTabsEl.innerHTML = HERO_TABS.map(
    (t, i) =>
      `<button type="button" class="preview-tab" role="tab" aria-selected="${i === 0}" data-hero-tab="${esc(t.id)}">${esc(t.label)}</button>`,
  ).join('');
  heroTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-hero-tab]');
    if (btn) setHeroTab(btn.dataset.heroTab);
  });
}

document.getElementById('hero-zoom-btn')?.addEventListener('click', () => {
  const idx = SCREENSHOTS.findIndex((s) => s.file === activeHeroFile);
  openLightbox(idx >= 0 ? idx : 0);
});

/* 12 Module Explorer */
const modListEl = document.getElementById('module-list');
const modDetailEl = document.getElementById('module-detail');

function renderModule(id) {
  const mod = MODULES.find((m) => m.id === id) || MODULES[0];
  modListEl.querySelectorAll('button').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.modId === mod.id));
  });
  const shotIndex = SCREENSHOTS.findIndex((s) => s.file === mod.shot);
  modDetailEl.innerHTML = `
    <div>
      <h3>${esc(mod.name)}</h3>
      <p class="module-summary">${esc(mod.summary)}</p>
      <div class="phase-list">
        <div class="phase-row"><strong>Faz 1</strong>${esc(mod.f1)}</div>
        <div class="phase-row"><strong>Faz 2</strong>${esc(mod.f2)}</div>
        <div class="phase-row"><strong>Faz 3</strong>${esc(mod.f3)}</div>
      </div>
      <div class="module-roles"><strong>Erişebilen roller:</strong> ${esc(mod.roles)}</div>
    </div>
    <div class="module-shot">
      <button type="button" data-open-shot="${shotIndex >= 0 ? shotIndex : 0}" aria-label="${esc(mod.shotAlt)} büyüt">
        <img src="./assets/screenshots/${esc(mod.shot)}" alt="${esc(mod.shotAlt)}" loading="lazy" />
      </button>
      <div class="module-shot-cap">${esc(mod.shotAlt)} (büyütmek için tıklayın)</div>
    </div>
  `;
  if (!prefersReducedMotion) {
    modDetailEl.classList.remove('is-entering');
    void modDetailEl.offsetWidth;
    modDetailEl.classList.add('is-entering');
  }
}

if (modListEl && modDetailEl) {
  modListEl.innerHTML = MODULES.map(
    (m, i) =>
      `<button type="button" class="module-btn" role="tab" aria-selected="${i === 0}" data-mod-id="${esc(m.id)}"><span>${esc(m.name)}</span><span class="module-count">${esc(m.count)}</span></button>`,
  ).join('');
  modListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mod-id]');
    if (btn) renderModule(btn.dataset.modId);
  });
  modDetailEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-open-shot]');
    if (btn) openLightbox(Number(btn.dataset.openShot));
  });
  renderModule(MODULES[0].id);
}

/* Commercial Suites & Roles */
document.getElementById('suites-tbody').innerHTML = COMMERCIAL_SUITES.map(
  (s) => `
    <tr>
      <td class="mono" style="font-weight:700;">${esc(s.code)}</td>
      <td style="font-weight:600;white-space:nowrap;">${esc(s.name)}</td>
      <td><span class="badge badge-neutral">${esc(s.releaseGate)}</span></td>
      <td class="muted-cell">${esc(s.summary)}</td>
    </tr>`,
).join('');

document.getElementById('roles-tbody').innerHTML = ROLES.map(
  (r) => `
    <tr>
      <td style="font-weight:600;white-space:nowrap;">${esc(r.label)}</td>
      <td class="mono" style="white-space:nowrap;">${esc(r.tier)}</td>
      <td style="white-space:nowrap;">${esc(r.modules)}</td>
      <td class="muted-cell">${esc(r.summary)}</td>
    </tr>`,
).join('');

/* 15 Guarantees & 145 Capabilities Catalog */
document.getElementById('b0-grid').innerHTML = BOLUM_0_GUARANTEES.map(
  (b) => `
    <article class="b0-item">
      <span class="b0-code">${esc(b.code)}</span>
      <h3>${esc(b.title)}</h3>
      <p>${esc(b.summary)}</p>
    </article>`,
).join('');

const catTabB0 = document.getElementById('cat-tab-b0');
const catTab145 = document.getElementById('cat-tab-145');
const catPanelB0 = document.getElementById('cat-panel-b0');
const catPanel145 = document.getElementById('cat-panel-145');

function switchCatTab(which) {
  const isB0 = which === 'b0';
  catTabB0.setAttribute('aria-selected', String(isB0));
  catTab145.setAttribute('aria-selected', String(!isB0));
  catPanelB0.hidden = !isB0;
  catPanel145.hidden = isB0;
}
catTabB0?.addEventListener('click', () => switchCatTab('b0'));
catTab145?.addEventListener('click', () => switchCatTab('145'));

const capDomainEl = document.getElementById('cap-domain');
capDomainEl.innerHTML =
  '<option value="ALL">Tüm alanlar (13 alan)</option>' +
  DOMAIN_INDEX.map(
    (d) => `<option value="${esc(d.code)}">${esc(d.code)} — ${esc(d.title)} (${d.count})</option>`,
  ).join('');

const capSearchEl = document.getElementById('cap-search');
const capCountEl = document.getElementById('cap-count');
const capTbodyEl = document.getElementById('cap-tbody');
let capPhase = 'ALL';

function renderCapabilities() {
  const q = capSearchEl.value.trim().toLocaleLowerCase('tr-TR');
  const dom = capDomainEl.value;
  const rows = ALL_CAPABILITIES.filter((c) => {
    if (capPhase !== 'ALL' && c.release !== capPhase) return false;
    if (dom !== 'ALL' && c.domainCode !== dom) return false;
    if (q) {
      const hay = `${c.code} ${c.title} ${c.desc} ${c.domainTitle} ${c.subfolderTitle}`.toLocaleLowerCase('tr-TR');
      return hay.includes(q);
    }
    return true;
  });

  capCountEl.textContent = `${rows.length} yetenek gösteriliyor (toplam 145).`;
  if (rows.length === 0) {
    capTbodyEl.innerHTML = '<tr><td colspan="5" class="muted-cell" style="text-align:center;padding:24px;">Seçili filtreye uygun yetenek bulunamadı.</td></tr>';
    return;
  }
  capTbodyEl.innerHTML = rows.map(
    (c) => `
      <tr>
        <td class="mono tnum" style="font-weight:600;white-space:nowrap;">${esc(c.code)}</td>
        <td>
          <div style="font-weight:600;margin-bottom:2px;">${esc(c.title)}</div>
          <div class="muted-cell" style="font-size:12.5px;">${esc(c.desc)}</div>
        </td>
        <td><span class="${phaseBadgeClass(c.release)}">${esc(c.release)}</span></td>
        <td class="muted-cell" style="font-size:12.5px;white-space:nowrap;">${esc(c.dep)}</td>
        <td style="font-size:12.5px;white-space:nowrap;">${esc(c.price)}</td>
      </tr>`,
  ).join('');
}

capSearchEl?.addEventListener('input', renderCapabilities);
capDomainEl?.addEventListener('change', renderCapabilities);
document.querySelectorAll('button[data-phase]').forEach((btn) => {
  btn.addEventListener('click', () => {
    capPhase = btn.dataset.phase;
    document.querySelectorAll('button[data-phase]').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderCapabilities();
  });
});
renderCapabilities();

/* Screenshots Gallery & Lightbox */
const galleryEl = document.getElementById('gallery-grid');
let shotFilter = 'ALL';

function renderGallery() {
  const items = SCREENSHOTS.map((s, idx) => ({ ...s, idx })).filter(
    (s) => shotFilter === 'ALL' || s.phase === shotFilter,
  );
  galleryEl.innerHTML = items.map(
    (s) => `
      <article class="shot-card">
        <button type="button" class="shot-trigger" data-lightbox-idx="${s.idx}" aria-label="${esc(s.title)} ekranını büyüt">
          <img src="./assets/screenshots/${esc(s.file)}" alt="${esc(s.title)}" loading="lazy" />
        </button>
        <div class="shot-meta">
          <div>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.desc)}</p>
          </div>
          <span class="badge ${s.phase === 'f1' ? 'badge-f1' : s.phase === 'f2' ? 'badge-f2' : 'badge-f3'}">${esc(s.phaseLabel)}</span>
        </div>
      </article>`,
  ).join('');
}

document.querySelectorAll('button[data-shot-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    shotFilter = btn.dataset.shotFilter;
    document.querySelectorAll('button[data-shot-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderGallery();
  });
});
galleryEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-lightbox-idx]');
  if (btn) openLightbox(Number(btn.dataset.lightboxIdx));
});
renderGallery();

const lbModal = document.getElementById('lightbox-modal');
const lbTitle = document.getElementById('lightbox-title');
const lbImg = document.getElementById('lightbox-img');
const lbDesc = document.getElementById('lightbox-desc');
const lbIdx = document.getElementById('lightbox-index');
let currentLbIndex = 0;

function showLightboxSlide(index) {
  currentLbIndex = (index + SCREENSHOTS.length) % SCREENSHOTS.length;
  const s = SCREENSHOTS[currentLbIndex];
  lbTitle.textContent = `${s.title} (${s.phaseLabel})`;
  lbImg.src = `./assets/screenshots/${s.file}`;
  lbImg.alt = s.title;
  lbDesc.textContent = s.desc;
  lbIdx.textContent = `${currentLbIndex + 1} / ${SCREENSHOTS.length}`;
}

/* Accessible Modal Helpers (Focus Trap, Scroll Lock, Restore Focus, Exit Transition) */
let lastFocusedElement = null;
const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getModalFocusable(modalEl) {
  return Array.from(modalEl.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null && !el.hasAttribute('hidden'),
  );
}

function showModal(modalEl, initialFocusId) {
  lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modalEl.classList.remove('is-closing');
  modalEl.classList.add('is-open');
  document.body.classList.add('modal-open');
  window.requestAnimationFrame(() => {
    document.getElementById(initialFocusId)?.focus();
  });
}

function hideModal(modalEl) {
  if (!modalEl.classList.contains('is-open')) return;
  const finalize = () => {
    modalEl.classList.remove('is-open', 'is-closing');
    if (!lbModal?.classList.contains('is-open') && !repModal?.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };
  if (prefersReducedMotion) {
    finalize();
    return;
  }
  modalEl.classList.add('is-closing');
  window.setTimeout(finalize, 170);
}

function trapModalTab(e, modalEl) {
  if (e.key !== 'Tab' || !modalEl?.classList.contains('is-open')) return;
  const focusable = getModalFocusable(modalEl);
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function openLightbox(index) {
  showLightboxSlide(index);
  showModal(lbModal, 'lightbox-close');
}

function closeLightbox() {
  hideModal(lbModal);
}

document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
document.getElementById('lightbox-prev')?.addEventListener('click', () => showLightboxSlide(currentLbIndex - 1));
document.getElementById('lightbox-next')?.addEventListener('click', () => showLightboxSlide(currentLbIndex + 1));
lbModal?.addEventListener('click', (e) => {
  if (e.target === lbModal) closeLightbox();
});

/* Reports Archive & Markdown Preview Modal */
document.getElementById('bundle-title').textContent = BUNDLE_INFO.title;
document.getElementById('bundle-meta').textContent =
  `${BUNDLE_INFO.count} rapor (3 DOCX + 4 Markdown) tek ZIP arşivinde paketlenmiştir. Sıkıştırılmış boyut: ${BUNDLE_INFO.sizeLabel} (açık: ${BUNDLE_INFO.uncompressedLabel}).`;
const bundleDl = document.getElementById('bundle-download');
bundleDl.href = BUNDLE_INFO.href;
bundleDl.setAttribute('download', BUNDLE_INFO.file);
bundleDl.textContent = `Tüm Raporları İndir (${BUNDLE_INFO.sizeLabel})`;

const reportListEl = document.getElementById('report-list');
let activeReportCat = 'ALL';

function renderReports() {
  const rows = REPORTS.filter((r) => activeReportCat === 'ALL' || r.category === activeReportCat);
  reportListEl.innerHTML = rows.map(
    (r) => `
      <article class="report-row">
        <div class="report-row-main">
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.description)}</p>
          <div class="report-meta">
            <span class="badge badge-neutral">${esc(r.format)}</span>
            <span>${esc(r.category)}</span>
            <span class="mono tnum">${esc(r.sizeLabel)}</span>
            <span class="mono tnum">${esc(r.date)}</span>
            <span class="mono" style="font-size:11.5px;">${esc(r.file)}</span>
          </div>
        </div>
        <div class="report-actions">
          ${r.previewMarkdown ? `<button type="button" class="btn btn-secondary btn-sm" data-preview-file="${esc(r.file)}">Önizle</button>` : ''}
          <a class="btn btn-primary btn-sm" href="${esc(r.href)}" download="${esc(r.file)}">İndir (${esc(r.format)})</a>
        </div>
      </article>`,
  ).join('');
}

document.querySelectorAll('button[data-rep-cat]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeReportCat = btn.dataset.repCat;
    document.querySelectorAll('button[data-rep-cat]').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderReports();
  });
});

const repModal = document.getElementById('report-modal');
const repModalTitle = document.getElementById('report-modal-title');
const repModalContent = document.getElementById('report-modal-content');
const repModalDl = document.getElementById('report-modal-dl');

function openReportPreview(file) {
  const r = REPORTS.find((x) => x.file === file);
  if (!r || !r.previewMarkdown) return;
  repModalTitle.textContent = r.title;
  repModalContent.innerHTML = renderMarkdownSafe(r.previewMarkdown);
  repModalDl.href = r.href;
  repModalDl.setAttribute('download', r.file);
  showModal(repModal, 'report-modal-close');
}

function closeReportModal() {
  hideModal(repModal);
}

reportListEl?.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-preview-file]');
  if (btn) openReportPreview(btn.dataset.previewFile);
});
document.getElementById('report-modal-close')?.addEventListener('click', closeReportModal);
document.getElementById('report-print-btn')?.addEventListener('click', () => window.print());
repModal?.addEventListener('click', (e) => {
  if (e.target === repModal) closeReportModal();
});
renderReports();

/* Ready-state toggle: flip to true when public launch is approved */
const PUBLIC_DOWNLOADS_ENABLED = false;

(function applyPublicDownloadVisibility() {
  const indirSection = document.getElementById('indir');
  if (indirSection) indirSection.hidden = !PUBLIC_DOWNLOADS_ENABLED;
  document.querySelectorAll('[data-public-download-el="true"]').forEach((el) => {
    el.hidden = !PUBLIC_DOWNLOADS_ENABLED;
  });
})();

/* Highlight recommended desktop OS download card */
(function highlightRecommendedOs() {
  if (!PUBLIC_DOWNLOADS_ENABLED) return;
  const ua = (navigator.userAgent || '').toLowerCase();
  const plat = (navigator.platform || '').toLowerCase();
  let key = '';
  if (plat.includes('win') || ua.includes('windows')) key = 'win';
  else if (plat.includes('mac') || ua.includes('macintosh')) key = 'mac';
  else if (plat.includes('linux') || ua.includes('linux')) key = 'linux';
  if (!key) return;
  const card = document.querySelector(`[data-os-card="${key}"]`);
  if (!card) return;
  card.classList.add('is-recommended');
  const badge = card.querySelector('.dl-rec-badge');
  if (badge) badge.hidden = false;
})();

/* Global Keyboard Handling */
document.addEventListener('keydown', (e) => {
  if (lbModal?.classList.contains('is-open')) {
    trapModalTab(e, lbModal);
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showLightboxSlide(currentLbIndex - 1);
    else if (e.key === 'ArrowRight') showLightboxSlide(currentLbIndex + 1);
    return;
  }
  if (repModal?.classList.contains('is-open')) {
    trapModalTab(e, repModal);
    if (e.key === 'Escape') closeReportModal();
    return;
  }
  if (e.key === 'Escape' && mobileNav?.classList.contains('is-open')) {
    mobileNav.classList.remove('is-open');
    mobileBtn?.setAttribute('aria-expanded', 'false');
    mobileBtn?.focus();
  }
});
