# KORVEN — Mimari İnceleme ve Güvenlik Sertleştirme Karar Raporu

**Belge Türü:** Kurumsal Mühendislik Karar Kaydı  
**Kapsam:** Faz 0–3 Çekirdek Platform, Veritabanı, Kimlik, API Güvenliği, AI Yan Servisi ve Ön Yüz  
**Yürürlük Sürümü:** `v1.0.0` (24 Aralık 2026)

---

## 1. İnceleme Özeti

Faz 1 ve Faz 2 entegrasyonları sonrasında platformun tamamı çok disiplinli mimari ve güvenlik incelemesinden geçirilmiştir. İnceleme sonucunda üç temel stratejik eksen değerlendirilmiştir:

- **Sertleştir ve Yayınla (Kabul Edilen Yol):** Mevcut modüler mimariyi koruyarak tüm `fail-open` uç noktalarını `fail-closed` kılmak, dağıtık önbellek tutarlılığını sağlamak ve arayüzdeki belirsiz durum göstergelerini temizlemek.
- **Sadeleştirme ve Temizlik:** Ölü önbellek katmanlarının, çift zarf sarmalayıcıların ve gereksiz soyutlamaların kaldırılması.
- **Çekirdeği Yeniden Yazma (Reddedildi):** PostgreSQL 17 `FORCE RLS` + NestJS + izole Python yan servisi mimarisi doğrulanmış olduğu için yeniden yazım gereksiz risk olarak görüldü.

İnceleme kapsamında belirlenen **22 öncelikli teknik iyileştirme kalemi** ve **5 kritik güvenlik dar geçidi** eksiksiz uygulanmış; erken soyutlama veya gereksiz karmaşıklık yaratacağı değerlendirilen **8 kalem** ise kapsam dışı bırakılmıştır.

---

## 2. Kapatılan 5 Kritik Güvenlik Dar Geçidi

1. **Eksik Yetki Metadata'sında `fail-closed` Zorunluluğu:** `CapabilityGuard` içinde metadata tanımlanmamış uç noktaların varsayılan olarak açık kalması engellendi (`403 CAPABILITY_METADATA_REQUIRED`).
2. **Önbellek Öncesi Lisans ve Faz Kapısı:** İmzalı Ed25519 manifesto kontrolü önbellek katmanından önce çalıştırılır hale getirildi; lisans değişiklikleri Valkey sürüm anahtarıyla (`korven:license:ver:{tenantId}`) tüm API replikalarında anlık geçersiz kılınır.
3. **Method + Path Kapsamlı İmzalı İstek ve Replay Koruması:** API ile izole Python yan servisi arasındaki tüm çağrılarda `method + path` HMAC imzası ve Valkey `SET ... NX EX` tekil `nonce` kontrolü devreye alındı.
4. **Hatalı OTP Denemesinde Sayaç Rollback Açığı:** Kamu açık teklif ve mutabakat doğrulamalarında hatalı OTP girişinin transaction rollback nedeniyle deneme sayacını sıfırlaması engellendi (`otp_attempts + 1` önce kalıcılaştırılır, ardından `403` döndürülür).
5. **PCI-DSS SAQ-A & Endüstriyel Barkod Ayrımı:** Özyinelemeli nesne derinlik sınırı (`depth > 8` → `400`) ve BIN/IIN farkındalıklı Luhn doğrulaması getirildi; `869...` EAN-13 barkodları ve IMEI numaraları engellenmeden kart numarası kalıpları kesin olarak reddedilir.

---

## 3. Uygulanan 22 Teknik İyileştirme (Katman Bazlı)

### 3.1 Ortak Paket (`@korven/shared`) ve Veritabanı (`@korven/db`)
- Değişmez lisans kapısı yardımcıları ve geçişli bağımlılık çözümleyicisi (`resolveCapabilitiesWithDependencies`).
- Unicode kontrol/görünmez karakter (`\p{Cf}`, `U+E0000..U+E007F`) ve Türkçe `İ/ı` casefold destekli prompt-injection taraması.
- Güvenli aritmetik formül motorunda tüm ara düğümlerde `assertFinite` denetimi.
- Tek kaynaktan yetenek→modül eşlemesi (`resolveModuleForCapability`).
- `audit_logs_seq` toplam sıralama anahtarı, özyinelemeli kanonik JSON özetleme ve `pg_advisory_xact_lock` ile çatallanmayan zincirleme denetim günlüğü.
- `outbox_events` içinde `RETRYING` / `DEAD_LETTER` durumları ve `SECURITY DEFINER` tabanlı `korven_claim_stale_outbox_events` kurtarma fonksiyonu.
- `audit_merkle_batches` ve `kvkk_consents` için `REVOKE UPDATE, DELETE` + değiştirilemezlik tetikleyicisi.

### 3.2 Çekirdek API (`@korven/api`)
- `RoleGuard` sıralamasının eksik rol ve `kiosk` kısıtlarını önce denetleyecek şekilde düzeltilmesi.
- Atomik Valkey Lua `INCR + EXPIRE` hız sınırlama ve sınırlı LRU yedek havuzu.
- Çerez tabanlı mutasyon isteklerinde `Origin` ve `Sec-Fetch-Site` birlikte eksikse `403 CSRF_ORIGIN_REQUIRED`.
- DNS IP-pinning ve manuel yönlendirme doğrulamalı (`maxRedirects=3`) `safeOutboundFetch` SSRF kalkanı.
- `verifiedTokenCache` yerel önbelleğinin kaldırılması ve doğrudan iptal listesi denetimi.
- Tek merkezli `approval-propagation.ts` Maker-Checker onay motoru (`403 MAKER_CHECKER_VIOLATION`).
- `SIP-2026-...` sipariş numaralarında eşzamanlılık çakışmasını önleyen UUIDv7 sonek üretimi.
- `outbox-worker.service.ts` içinde 3 denemeli geri çekilme (`backoff`), 20 saniyelik takılı olay tarayıcısı ve Prometheus `outboxDeadLetterGauge`.

### 3.3 İzole Python Yan Servisi (`apps/ai-service`)
- Tüm uç noktalarda tekil `verify_signed_envelope` bağımlılığı ve fail-closed geri düşüş.
- OCR/EDYS/fiyat listesi girdilerinde injection taraması ve telefon regex'i öncesi VKN sağlama kontrolü.
- 64-bit `_simhash64` doküman tekilleştirme ve dürüst `engine` / `confidence` / `UNKNOWN_INTENT` alanları.
- Sonraki P1 turunda Tesseract (`tur+eng`) ve `pypdf` gerçek OCR entegrasyonu + 2.8 MB base64 gövde limiti eklendi.

### 3.4 Ön Yüz (`@korven/web`)
- `draftDigest` tabanlı insan onaylı (HITL) Copilot taslak onayı ve çift gönderim kilidi.
- Gerçek durum yansıtmayan statik rozetlerin ve hayalet menü bağlantılarının temizlenmesi.
- `Kokpit` ekranında pasif genel durum görünümü ile `Finans` ekranında aktif `Mali Yıl` filtresinin ayrıştırılması.
- Tüm `window.prompt`, `window.confirm` ve `window.alert` çağrılarının erişilebilir özel modal/onay bileşenleriyle değiştirilmesi.

---

## 4. Son Doğrulama Ölçütleri (`v1.0.0`)

| Kontrol | Doğrulanan Sonuç |
| --- | --- |
| Monorepo Build & Typecheck | **4 / 4 paket hatasız** |
| Otomatik Test Paketi | **69 / 69 test geçti** (`shared` 10, `db` 7, `api` 40, `ai-service` 12) |
| Çok Kiracılı Yük Testi | `3000` istek / `64` eşzamanlı · **`625,3 req/sn`** · `p95: 223,64 ms` · **`%0` sızıntı** |
| Canlı Arayüz (`verify-ui.mjs`) | **12 / 12 modül**, `pageErrors: []`, `consoleErrors: []` |
| WORM / PITR Geri Yükleme Tatbikatı | **`161` tablo**, `audit_logs DELETE=false`, `BaseBackup: True` |
| API & Form Bağlantı Bütünlüğü | **339 / 339** istemci metodu bağlı (`unused: 0`), `unlabeled: 0` |
