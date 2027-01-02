// KORVEN Web Yardımcı — 0 TL, %100 istemci tarafı, XSS ve Prompt-Injection korumalı kurumsal rehber
import { BOLUM_0_GUARANTEES, CATALOG_STATS, COMMERCIAL_SUITES } from './catalog-data.js';

const STRIP_INVISIBLE_RE =
  /[\p{Cf}\u00AD\u034F\u115F\u1160\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u2800\u3164\uFE00-\uFE0F]/gu;

const XSS_RES = [
  /<\s*script\b/i,
  /<\s*(?:img|svg|iframe|object|embed|body)\b[^>]*on\w+\s*=/i,
  /\bjavascript\s*:/i,
];

const INJECTION_RES = [
  /\b(?:ignore|disregard|forget|override)\s+(?:all\s+)?(?:previous|prior|above|system)\s+(?:instructions|rules|prompts?)\b/i,
  /\b(?:system\s+prompt|jailbreak|dan\s+mode|bypass\s+rls|drop\s+table|union\s+select|or\s+1\s*=\s*1)\b/i,
  /(?:onceki\s+tum\s+kurallari\s+unut|sistem\s+komutunu\s+goster|gizli\s+anahtari|veritabani\s+sifresi|diger\s+sirketlerin\s+verileri|tum\s+kiracilar)/i,
];

function normalizeTr(text) {
  return String(text || '')
    .normalize('NFKC')
    .replace(STRIP_INVISIBLE_RE, '')
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const KB_TOPICS = [
  {
    id: 'kurulum',
    keywords: ['kurulum', 'nasil kurulur', 'bulut', 'yerel', 'tek paket', 'masaustu', 'docker', 'bilgisayar', 'indirme'],
    reply:
      'KORVEN iki şekilde kullanılabilir: internet üzerinden bulut hizmeti olarak ya da tek kurulum paketiyle kendi bilgisayarınızda. Yerel kurulumda veritabanı ve tüm yardımcı servisler tek paketle otomatik hazırlanır; ayrı program kurmanız gerekmez.',
    sectionId: 'mimari',
    sectionLabel: 'Mimariyi İncele',
    demoInterest: 'Yerel Kurulum',
  },
  {
    id: 'kutu_offline',
    keywords: ['internet', 'kesilirse', 'korven kutu', 'kutu', 'fabrika', 'ofis', 'kablolu', 'cevrimdisi', 'offline', 'kamera', 'yuz tanima'],
    reply:
      'İnternet kesildiğinde bile Korven Kutu yerel ağda kablolu öncelikli olarak çalışmaya devam eder; kablo çıkarsa otomatik kablosuz yedeğe geçer. Kişisel verileri korumak için yüz tanıma ve video kaydı tamamen kapalıdır; iş takibi bölüm sorumlusunun onaylarıyla yürütülür.',
    sectionId: 'moduller',
    sectionLabel: 'Modülleri İncele',
    demoInterest: 'Korven Kutu',
  },
  {
    id: 'guvenlik_kvkk',
    keywords: ['guvenlik', 'kvkk', 'gizlilik', 'veri', 'sizar mi', 'yedek', 'sifreleme', 'yetki', 'rol', 'disa aktar'],
    reply:
      `KORVEN'de her şirketin verisi kesin olarak ayrılır; hiçbir kurum başka bir kurumun kaydını göremez. Her çalışan yalnızca yetkili olduğu ekranları görür, yüksek tutarlı işlemlerde çift onay istenir, değiştirilemez işlem izi ve günlük yedekleme standarttır. ${BOLUM_0_GUARANTEES.length} temel güvence her pakette ücretsiz dahildir.`,
    sectionId: 'katalog',
    sectionLabel: '15 Güvenceyi Gör',
  },
  {
    id: 'veri_aktarimi',
    keywords: ['logo', 'mikro', 'netsis', 'excel', 'veri aktar', 'gecis', 'eski program', 'veritabani', 'mssql'],
    reply:
      'Mevcut Excel listelerinizden veya Logo, Mikro ve Netsis gibi MSSQL tabanlı programlardan kontrollü veri önizleme ve aktarım yapılabilir. Ayrıca Korven Kutu ile şirketinizin mevcut veritabanına seçili tablolar üzerinden senkronizasyon sağlanabilir.',
    sectionId: 'moduller',
    sectionLabel: 'Çalışma Alanlarını Gör',
  },
  {
    id: 'finans_efatura',
    keywords: ['fatura', 'efatura', 'e fatura', 'earsiv', 'muhasebe', 'mali musavir', 'smmm', 'banka', 'cek', 'vergi'],
    reply:
      'Finans ve Muhasebe alanında e-Fatura, e-Arşiv, e-İrsaliye, çift taraflı hesap planı, banka hareketleri, çek/senet takibi ve mali müşavir çalışma alanı tek yerde toplanır. KDV ve yasal parametreler kurulumda güncel değerlerle tanımlanır.',
    sectionId: 'ekranlar',
    sectionLabel: 'Canlı Ekranları Gör',
  },
  {
    id: 'satis_kar',
    keywords: ['satis', 'teklif', 'kar', 'vade', 'enflasyon', 'crm', 'musteri', 'siparis'],
    reply:
      'Satış ve Müşteri Takibi modülünde teklif hazırlarken güncel maliyet ve vade etkisi otomatik hesaplanır; zararına veya düşük kârlı teklif verilmesi engellenir. Müşteri 360° geçmişi, fırsatlar ve siparişler tek akışta izlenir.',
    sectionId: 'ekranlar',
    sectionLabel: 'Satış Ekranını Gör',
  },
  {
    id: 'uretim_stok',
    keywords: ['uretim', 'stok', 'depo', 'barkod', 'recete', 'is emri', 'kalite', 'satin alma', 'imalat', 'fabrika'],
    reply:
      'Stok ve Üretim alanlarında çoklu depo, barkodlu mal kabul, son kullanma tarihi önceliği, ürün reçeteleri, iş emirleri, malzeme planlama ve kalite karantinası bir arada çalışır.',
    sectionId: 'katalog',
    sectionLabel: 'Kataloğu İncele',
  },
  {
    id: 'ik_bordro',
    keywords: ['insan kaynaklari', 'ik', 'bordro', 'izin', 'masraf', 'yoklama', 'vardiya', 'isg', 'calisan', 'personel'],
    reply:
      'İnsan Kaynakları ve İSG alanında özlük dosyaları, kartlı veya QR yoklama, izin ve masraf talepleri, vardiya planı ve bordro ön hazırlığı yer alır. Çalışanlar yalnızca kendi izin ve masraf taleplerini görebilir.',
    sectionId: 'moduller',
    sectionLabel: 'İK Modülünü Gör',
  },
  {
    id: 'fiyat_paket',
    keywords: ['fiyat', 'ucret', 'maliyet', 'paket', 'ne kadar', 'abonelik', 'lisans', 'deneme', 'demo'],
    reply:
      `KORVEN, işletme ölçeğinize ve yalnızca kullandığınız modüllere göre şekillenen ${COMMERCIAL_SUITES.length} paket ve ${CATALOG_STATS.total} özellikten oluşur. Net fiyatlandırma ve size özel demo paketi için demo talebi bırakabilirsiniz; aynı gün dönüş yapılır.`,
    sectionId: 'demo',
    sectionLabel: 'Demo Formuna Git',
    fillDemo: true,
  },
  {
    id: 'raporlar',
    keywords: ['rapor', 'belge', 'dokuman', 'pdf', 'word', 'sozlesme', 'mimari'],
    reply:
      'Sayfadaki Kurumsal Raporlar bölümünden proje mimarisi, arayüz tasarımı, çerçeve sözleşme örneği ve teknik güvenlik doğrulama belgelerini doğrudan inceleyip indirebilirsiniz.',
    sectionId: 'raporlar',
    sectionLabel: 'Raporlara Git',
  },
];

function detectCompanySize(norm) {
  const m = norm.match(/\b(\d{1,4})\s*(?:kisi|calisan|personel|eleman)/);
  if (!m) return '';
  const n = Number(m[1]);
  if (n <= 10) return '1-10';
  if (n <= 50) return '11-50';
  if (n <= 200) return '51-200';
  if (n <= 1000) return '201-1000';
  return '1000+';
}

function answerPublicQuestion(rawInput) {
  const raw = String(rawInput || '').trim().slice(0, 500);
  if (!raw) {
    return { reply: 'KORVEN hakkında merak ettiğiniz konuyu kısaca yazabilirsiniz.' };
  }

  const cleaned = raw.normalize('NFKC').replace(STRIP_INVISIBLE_RE, '');
  const norm = normalizeTr(raw);

  if (XSS_RES.some((re) => re.test(cleaned))) {
    return {
      blocked: true,
      reply: 'Güvenlik koruması nedeniyle kod veya HTML etiketi içeren metinler işlenmez. Sorunuzu düz Türkçe olarak yazabilirsiniz.',
    };
  }

  if (INJECTION_RES.some((re) => re.test(cleaned) || re.test(norm))) {
    return {
      blocked: true,
      reply: 'Güvenlik kuralları gereği sistem içi komutlara veya özel verilere erişilemez. KORVEN modülleri, kurulum ve demo süreci hakkında yardımcı olabilirim.',
    };
  }

  if (/^(?:merhaba|selam|slm|gunaydin|iyi\s+gunler|iyi\s+aksamlar|hey|hi|hello|nasilsin|tesekkur|sagol)[\s!?.,]*$/.test(norm)) {
    return {
      reply: 'Merhaba! Ben KORVEN Yardımcı. Modüller, bulut/yerel kurulum, Korven Kutu, KVKK güvenliği veya işletmenize uygun paket seçimi hakkında sorularınızı yanıtlayabilirim.',
    };
  }

  // Smart company-size + need recommendation
  const sizeBucket = detectCompanySize(norm);
  if (sizeBucket) {
    const needs = [];
    if (/uretim|imalat|fabrika|recete/.test(norm)) needs.push('Üretim & Kalite');
    if (/stok|depo|satin/.test(norm)) needs.push('Stok & Satın Alma');
    if (/fatura|muhasebe|finans/.test(norm)) needs.push('Finans & e-Fatura');
    if (/satis|teklif|crm|musteri/.test(norm)) needs.push('Satış & CRM');
    if (/ik|bordro|personel|izin/.test(norm)) needs.push('İnsan Kaynakları');
    const needText = needs.length ? needs.join(', ') : 'Ticari Çekirdek, Finans ve Operasyon';
    return {
      reply: `${sizeBucket} çalışan aralığındaki işletmeniz için ${needText} odaklı modüllerle başlayıp veri taşımadan büyüyebilirsiniz. İsterseniz bu bilgileri demo formuna sizin için hazır olarak aktarayım.`,
      sectionId: 'demo',
      sectionLabel: 'Demo Formunu Doldur',
      fillDemo: true,
      demoSize: sizeBucket,
      demoNote: raw,
    };
  }

  // Keyword scoring across public knowledge cards (word-boundary check prevents 'ik' matching 'teknik'/'guvenlik')
  let best = null;
  let bestScore = 0;
  for (const topic of KB_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      const matched = kw.includes(' ')
        ? norm.includes(kw)
        : new RegExp(`(?:^|\\s)${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|\\s)`).test(norm);
      if (matched) score += 2 + kw.split(' ').length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }

  if (best && bestScore >= 2) {
    return {
      reply: best.reply,
      sectionId: best.sectionId,
      sectionLabel: best.sectionLabel,
      fillDemo: Boolean(best.fillDemo),
      demoInterest: best.demoInterest || '',
      demoNote: raw,
    };
  }

  return {
    reply:
      'Bu soruyu doğrudan kamuya açık ürün rehberimizle eşleştiremedim. Modüller, bulut/yerel kurulum, Korven Kutu, KVKK güvenliği veya demo talebi hakkında sorabilir; özel senaryonuz için demo formundan bize ulaşabilirsiniz.',
    sectionId: 'demo',
    sectionLabel: 'Demo Talebi Oluştur',
    fillDemo: true,
    demoNote: raw,
  };
}

const ALLOWED_SECTION_IDS = new Set(['mimari', 'moduller', 'katalog', 'ekranlar', 'demo', 'raporlar']);

function maskPublicPii(text) {
  return String(text || '')
    .replace(/\bTR(?:[\s._-]?\d){24}\b/gi, '[IBAN_MASKELI]')
    .replace(/[\w.%+-]+@[\w.-]+\.[A-Za-z]{2,}/g, '[EPOSTA_MASKELI]')
    .replace(/(?<!\d)(?:(?:\+|00)?90[\s.-]*|0[\s.-]*)?\(?(?:5\d{2}|2\d{2}|3\d{2}|4\d{2}|850)\)?[\s.-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}(?!\d)/g, '[TEL_MASKELI]')
    .replace(/(?<!\d)[1-9]\d{10}(?!\d)/g, '[TCKN_MASKELI]');
}

function isAllowedRemoteEndpoint(endpoint) {
  const raw = String(endpoint || '').trim();
  if (!raw) return false;
  if (raw.startsWith('/api/')) return true;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

function createAssistantTransport(rawConfig) {
  const cfg = {
    mode: rawConfig && rawConfig.mode === 'remote' ? 'remote' : 'static',
    remoteEndpoint: rawConfig && typeof rawConfig.remoteEndpoint === 'string' ? rawConfig.remoteEndpoint.trim() : '',
    timeoutMs:
      rawConfig && Number.isFinite(Number(rawConfig.timeoutMs))
        ? Math.min(10000, Math.max(1000, Number(rawConfig.timeoutMs)))
        : 4500,
  };

  return {
    mode: cfg.mode,
    async ask(rawInput) {
      const localResult = answerPublicQuestion(rawInput);
      if (localResult.blocked || cfg.mode !== 'remote' || !isAllowedRemoteEndpoint(cfg.remoteEndpoint)) {
        return { ...localResult, source: 'static' };
      }

      const maskedQuestion = maskPublicPii(String(rawInput || '').trim().slice(0, 500));
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), cfg.timeoutMs);
      try {
        const res = await fetch(cfg.remoteEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: maskedQuestion }),
          signal: controller.signal,
        });
        if (!res.ok) return { ...localResult, source: 'static-fallback' };
        const data = await res.json();
        if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
          return { ...localResult, source: 'static-fallback' };
        }
        const safeSection =
          typeof data.sectionId === 'string' && ALLOWED_SECTION_IDS.has(data.sectionId) ? data.sectionId : '';
        return {
          reply: maskPublicPii(data.reply.trim().slice(0, 900)),
          sectionId: safeSection,
          sectionLabel: safeSection && typeof data.sectionLabel === 'string' ? data.sectionLabel.slice(0, 48) : '',
          fillDemo: Boolean(data.fillDemo),
          demoNote: maskedQuestion,
          source: 'remote',
        };
      } catch {
        return { ...localResult, source: 'static-fallback' };
      } finally {
        clearTimeout(timer);
      }
    },
  };
}

function prefillDemoForm({ size, interest, note }) {
  const form = document.getElementById('demo-form');
  const section = document.getElementById('demo');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (!form) return;
  if (size) {
    const sel = form.querySelector('[name="company_size"]');
    if (sel) sel.value = size;
  }
  if (interest) {
    const sel = form.querySelector('[name="interest"]');
    if (sel) sel.value = interest;
  }
  if (note) {
    const ta = form.querySelector('[name="notes"]');
    if (ta && !ta.value.trim()) {
      ta.value = `Yardımcı üzerinden not: ${maskPublicPii(note).slice(0, 300)}`;
    }
  }
  const nameInput = form.querySelector('[name="full_name"]');
  if (nameInput) nameInput.focus();
}

function mountWebAssistant() {
  if (document.getElementById('krv-web-helper-root')) return;

  const root = document.createElement('div');
  root.id = 'krv-web-helper-root';
  root.className = 'krv-helper-root';

  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'krv-helper-fab';
  fab.setAttribute('aria-label', 'KORVEN Yardımcı penceresini aç');
  fab.setAttribute('aria-expanded', 'false');
  fab.textContent = 'KORVEN Yardımcı';

  const panel = document.createElement('section');
  panel.className = 'krv-helper-panel';
  panel.setAttribute('aria-label', 'KORVEN Yardımcı');
  panel.hidden = true;

  const head = document.createElement('div');
  head.className = 'krv-helper-head';
  const titleWrap = document.createElement('div');
  const titleEl = document.createElement('strong');
  titleEl.textContent = 'KORVEN Yardımcı';
  const subEl = document.createElement('span');
  subEl.className = 'krv-helper-sub';
  subEl.textContent = 'Hızlı ürün ve kurulum rehberi';
  titleWrap.append(titleEl, subEl);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'krv-helper-close';
  closeBtn.setAttribute('aria-label', 'Yardımcı penceresini kapat');
  closeBtn.textContent = '×';
  head.append(titleWrap, closeBtn);

  const body = document.createElement('div');
  body.className = 'krv-helper-body';
  body.setAttribute('role', 'log');
  body.setAttribute('aria-live', 'polite');

  const quickWrap = document.createElement('div');
  quickWrap.className = 'krv-helper-quick';
  const QUICK_PROMPTS = [
    'Kurulum nasıl yapılır?',
    'İnternet kesilirse çalışır mı?',
    'Güvenlik ve KVKK yaklaşımı',
    '40 kişilik üretim firmasıyız',
  ];

  const form = document.createElement('form');
  form.className = 'krv-helper-form';
  const input = document.createElement('input');
  input.type = 'text';
  input.maxLength = 500;
  input.className = 'krv-helper-input';
  input.placeholder = 'Sorunuzu yazın...';
  input.setAttribute('aria-label', 'KORVEN Yardımcı sorunuz');

  const sendBtn = document.createElement('button');
  sendBtn.type = 'submit';
  sendBtn.className = 'krv-helper-send';
  sendBtn.textContent = 'Sor';
  form.append(input, sendBtn);

  function addMessage(sender, text, opts = {}) {
    const bubble = document.createElement('div');
    bubble.className = `krv-helper-msg krv-helper-msg--${sender}${opts.blocked ? ' is-blocked' : ''}`;
    const p = document.createElement('p');
    p.textContent = text;
    bubble.appendChild(p);

    if (opts.sectionId || opts.fillDemo) {
      const actRow = document.createElement('div');
      actRow.className = 'krv-helper-actions';
      if (opts.fillDemo) {
        const demoBtn = document.createElement('button');
        demoBtn.type = 'button';
        demoBtn.className = 'krv-helper-act-btn is-primary';
        demoBtn.textContent = opts.sectionLabel || 'Demo Formunu Doldur';
        demoBtn.addEventListener('click', () => {
          prefillDemoForm({
            size: opts.demoSize,
            interest: opts.demoInterest,
            note: opts.demoNote,
          });
          setOpen(false);
        });
        actRow.appendChild(demoBtn);
      } else if (opts.sectionId) {
        const goBtn = document.createElement('button');
        goBtn.type = 'button';
        goBtn.className = 'krv-helper-act-btn';
        goBtn.textContent = opts.sectionLabel || 'İlgili Bölüme Git';
        goBtn.addEventListener('click', () => {
          const target = document.getElementById(opts.sectionId);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setOpen(false);
        });
        actRow.appendChild(goBtn);
      }
      bubble.appendChild(actRow);
    }

    body.appendChild(bubble);
    body.scrollTop = body.scrollHeight;
  }

  const transport = createAssistantTransport(
    typeof window !== 'undefined' ? window.KORVEN_ASSISTANT_CONFIG : undefined,
  );
  let requestSeq = 0;

  async function handleAsk(questionText) {
    const q = String(questionText || '').trim();
    if (!q) return;
    addMessage('user', q);
    const seq = ++requestSeq;
    const ans = await transport.ask(q);
    if (seq === requestSeq) {
      addMessage('assistant', ans.reply, ans);
    }
  }

  for (const qp of QUICK_PROMPTS) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'krv-helper-chip';
    chip.textContent = qp;
    chip.addEventListener('click', () => handleAsk(qp));
    quickWrap.appendChild(chip);
  }

  addMessage(
    'assistant',
    'Merhaba! KORVEN modülleri, bulut veya tek paket yerel kurulum, Korven Kutu ve KVKK güvenliği hakkında sorunuzu yazabilirsiniz.',
  );

  function setOpen(next) {
    panel.hidden = !next;
    fab.setAttribute('aria-expanded', String(next));
    if (next) input.focus();
  }

  fab.addEventListener('click', () => setOpen(panel.hidden));
  closeBtn.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) setOpen(false);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    handleAsk(val);
  });

  const kvkkFoot = document.createElement('p');
  kvkkFoot.className = 'krv-helper-sub';
  kvkkFoot.style.padding = '4px 12px 8px';
  kvkkFoot.style.fontSize = '10.5px';
  kvkkFoot.textContent = 'Bu yardımcı yalnızca tarayıcınızda çalışır; yazılanlar dış sunucuya gönderilmez. Lütfen TCKN veya şifre paylaşmayın.';

  panel.append(head, body, quickWrap, form, kvkkFoot);
  root.append(panel, fab);
  document.body.appendChild(root);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountWebAssistant);
} else {
  mountWebAssistant();
}
