const PUBLIC_INTAKE_URL = 'https://rnwqzeocrpimuulxjhqh.supabase.co/functions/v1/demo-intake';
const OFFLINE_MESSAGE = 'Demo talep sunucusu şu an çevrimdışı; lütfen daha sonra tekrar deneyin.';
const RATE_LIMIT_MESSAGE = 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_SIZES = new Set(['', '1-10', '11-50', '51-200', '201-1000', '1000+']);
const ALLOWED_INTERESTS = new Set(['', 'Bulut', 'Yerel Kurulum', 'Korven Kutu', 'Henüz karar vermedim']);

function isLocalOrigin() {
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

function getEndpointUrl() {
  return isLocalOrigin() ? '/api/demo-requests' : PUBLIC_INTAKE_URL;
}

function setStatus(el, text, kind) {
  if (!el) return;
  el.textContent = text;
  el.classList.remove('is-success', 'is-error');
  if (kind === 'success') el.classList.add('is-success');
  if (kind === 'error') el.classList.add('is-error');
}

function validatePayload(payload) {
  if (payload.full_name.length < 2 || payload.full_name.length > 120) {
    return 'Lütfen ad soyad bilgisini 2 ile 120 karakter arasında girin.';
  }
  if (!payload.email || payload.email.length > 190 || !EMAIL_RE.test(payload.email)) {
    return 'Lütfen geçerli bir e-posta adresi girin.';
  }
  if (payload.phone.length > 40) {
    return 'Telefon numarası en fazla 40 karakter olabilir.';
  }
  if (!payload.company_name || payload.company_name.length > 160) {
    return 'Lütfen şirket adını girin; en fazla 160 karakter olmalıdır.';
  }
  if (!ALLOWED_SIZES.has(payload.company_size)) {
    return 'Geçersiz çalışan sayısı seçimi.';
  }
  if (!ALLOWED_INTERESTS.has(payload.interest)) {
    return 'Geçersiz kurulum tercihi seçimi.';
  }
  if (payload.notes.length > 2000) {
    return 'Notlar alanı en fazla 2000 karakter olabilir.';
  }
  if (!payload.kvkk_accepted) {
    return 'Devam etmek için KVKK aydınlatma onayını işaretleyin.';
  }
  return null;
}

const form = document.getElementById('demo-form');
const submitBtn = document.getElementById('demo-submit');
const statusEl = document.getElementById('demo-status');

if (form && submitBtn && statusEl) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const fd = new FormData(form);
    const payload = {
      full_name: String(fd.get('full_name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      company_name: String(fd.get('company_name') || '').trim(),
      company_size: String(fd.get('company_size') || '').trim(),
      interest: String(fd.get('interest') || '').trim(),
      notes: String(fd.get('notes') || '').trim(),
      kvkk_accepted: fd.get('kvkk_accepted') === 'on',
      website: String(fd.get('website') || '').trim(),
    };

    const validationError = validatePayload(payload);
    if (validationError) {
      setStatus(statusEl, validationError, 'error');
      return;
    }

    submitBtn.disabled = true;
    const prevLabel = submitBtn.textContent;
    submitBtn.textContent = 'Gönderiliyor...';
    setStatus(statusEl, 'Talebiniz kaydediliyor...', '');

    try {
      const response = await fetch(getEndpointUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (response.status === 201 && data && typeof data.id !== 'undefined') {
        setStatus(statusEl, `Talebiniz alındı. Kayıt numaranız: #${data.id}. Teşekkür ederiz.`, 'success');
        form.reset();
        return;
      }

      if (response.status === 400) {
        setStatus(
          statusEl,
          (data && data.message) || 'Lütfen form alanlarını kontrol edip tekrar deneyin.',
          'error'
        );
        return;
      }

      if (response.status === 429) {
        setStatus(statusEl, RATE_LIMIT_MESSAGE, 'error');
        return;
      }

      setStatus(statusEl, OFFLINE_MESSAGE, 'error');
    } catch {
      setStatus(statusEl, OFFLINE_MESSAGE, 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = prevLabel;
    }
  });
}
