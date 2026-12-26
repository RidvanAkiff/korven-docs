# KORVEN — Ertelenen Üretim Entegrasyonları ve Canlıya Geçiş Durum Notu (`v2.0.0`)

**Son Güncelleme:** 26 Aralık 2026 (`v2.0.0` — Faz 4 + Faz 5 Tam Mühendislik Kapanışı)  
**Kapsam:** Faz 4 ve Faz 5 kapsamında yazılım, güvenlik, dikey telemetri, Web UI paritesi, Edge OT, güncelleme sunucusu ve yük testi tarafında tamamlanan tüm katmanlar ile yalnızca harici sertifika, sözleşme, donanım veya kullanıcı sırrı bekleyen kalan kalemlerin dürüst ayrımı.  
**İlke:** Harici kimlik bilgisi, mali mühür veya donanım olmadan hiçbir madde "canlıda aktif" gösterilmez; tüm yasal/dış uçlar `NOT_CONFIGURED` veya HTTP 412 `SANDBOX` kilidiyle fail-closed çalışır.

---

## 1. Yasal, Mali ve Kamu Entegrasyonları (P0)

| # | Alan | Kod / Adaptör Durumu (`v2.0.0`) | Canlıya Almak İçin Dışarıdan Gerekenler |
| --- | --- | --- | --- |
| 1 | **Kamu SM Mali Mühür (X.509 / PKCS#11 / HSM)** | **KOD HAZIR** — `inspectMaliMuhurCertificate` (`crypto.X509Certificate`), paylaşılan kanonik `signXmlElementXadesBes` ve üretimde `UNSIGNED_MISSING_MALI_MUHUR`. | Kamu SM akıllı kart / HSM cihazı, `GIB_MALI_MUHUR_KEY_PEM` + `GIB_MALI_MUHUR_CERT_PEM` veya `KORVEN_PKCS11_MODULE_PATH` (`pkcs11js` + PIN/slot + CRL/OCSP). |
| 2 | **GİB e-Fatura / e-Arşiv / e-İrsaliye Özel Entegratör** | **KOD HAZIR** — UBL-TR 1.2 Fatura + `DespatchAdvice` e-İrsaliye (`POST /finance/despatch-advice/ubl-preview`), Uyumsoft / İzibiz / QNB e-Finans SOAP 1.1 & WS-Security + Foriba REST + `1000..1300` durum normalleştirici + HTTP 412 `SANDBOX` kilidi. | Tek yetkili özel entegratör sözleşmesi ve canlı `GIB_INTEGRATOR_PROVIDER`, `GIB_INTEGRATOR_URL`, `GIB_INTEGRATOR_TOKEN` (veya `USERNAME`/`PASSWORD`). |
| 3 | **e-Defter (XBRL-GL 2.1 & İmzalı Berat)** | **KOD HAZIR** — `gl-cor` + `gl-bus` XBRL-GL 2.1 üretimi, `EDEF-001..007` Schematron doğrulayıcısı ve XAdES-BES imzalı Berat (`POST /finance/edefter/generate`). | Mali Mühür sertifikası ve GİB e-Defter / özel entegratör yükleme uç noktası. |
| 4 | **BKM / TCMB ÖHVPS v2.0 Açık Bankacılık mTLS** | **KOD HAZIR** — Detached RS256 JWS (`X-JWS-Signature`), zorunlu `TR.OHVPS.*` başlık/hata eşleştirme, Node mTLS `https.request` istemcisi (`POST /finance/bank-h2h/ohvps-sync`, 6493 salt-okunur). | TCMB/BKM YÖS lisansı veya banka mTLS istemci sertifikası (`BKM_GATEWAY_BASE_URL`, `BKM_TPP_CODE`, `BKM_MTLS_CERT_PEM`, `BKM_MTLS_KEY_PEM`). |
| 5 | **KEP, e-İmza & RFC-3161 Zaman Damgası (TSA)** | **KOD HAZIR** — ASN.1 DER `TimeStampReq` ve Merkle mühürleme entegrasyonu (`rfc3161-tsa.adapter.ts`). | Yetkili ESHS/KEP aboneliği ve `RFC3161_TSA_URL` (+ `RFC3161_TSA_AUTH_TOKEN`). |
| 6 | **Resmi Bordro / MUHSGK & SGK e-Bildirge v2** | **KOD HAZIR** — Kullanıcı tanımlı mevzuat parametreleri (`BİLİNMEYEN` / `null` varsayılan, kurulumda veya Ayarlar > Mevzuat ekranında girilir; girilmeden HTTP 412 `STATUTORY_PARAMETERS_UNCONFIGURED` ile fail-closed durur), artan oranlı GVK, asgari ücret istisnası, sektörel SGK teşvikleri (`05510_IMALAT` / `05510_DIGER` / `06111`), kişi bazlı `MUHSGK_1003A_20` XML ve `AYLIKBILDIRGELER` e-Bildirge v2 XML + SMMM Maker-Checker 403. | Kurulumda güncel yıl asgari ücret/SGK/GVK/KDV değerlerinin kullanıcı tarafından girilmesi; canlı gönderim için `SGK_EBILDIRGE_URL` ve `SGK_EBILDIRGE_TOKEN` (+ işyeri sicil numarası). |

---

## 2. Ödeme, İletişim ve Üçüncü Taraf SaaS Sağlayıcıları (P1)

| # | Alan | Kod / Adaptör Durumu (`v2.0.0`) | Canlıya Almak İçin Dışarıdan Gerekenler |
| --- | --- | --- | --- |
| 7 | **Sanal POS (iyzico V3 / PayTR / Param)** | **KOD HAZIR** — Ham gövde (`rawBody`) + `application/x-www-form-urlencoded`, resmi `iyzico X-IYZ-SIGNATURE-V3` (Direct/HPP/Subscription), `PayTR` Base64 HMAC (`OK` yanıtı), `Param` SHA-256 doğrulayıcı ve `0022` migrasyonu ile `REFUNDED`/`CHARGEBACK` bakiye geri alma. | Üye işyeri sözleşmesi ve `IYZICO_SECRET_KEY` / `PAYTR_MERCHANT_KEY` + `PAYTR_MERCHANT_SALT` / `PARAM_GUID` + `POS_CHECKOUT_BASE_URL`. |
| 8 | **SMTP / SMS / WhatsApp Bildirim** | **KOD HAZIR** — STARTTLS SMTP, Resend, SendGrid, Netgsm, Twilio ve WhatsApp Cloud API bağlayıcıları (`notification-delivery.adapter.ts`). | Sağlayıcı hesapları ve `SMTP_*` / `RESEND_API_KEY` / `NETGSM_*` / `WHATSAPP_*` sırları. |
| 9 | **Findeks / KKB Risk ve Çek Sorgu** | **KOD HAZIR** — KVKK açık rıza kapısı (`explicitConsentConfirmed`), günlük kiracı kotası ve dürüst yerel davranış skoru fallback'i (`findeks-kkb.adapter.ts`). | Kurumsal KKB/Findeks API sözleşmesi ve `FINDEKS_API_URL` + `FINDEKS_API_KEY`. |

---

## 3. Kriptografi, KMS/HSM, Altyapı & Dağıtım Güveni (P1)

| # | Alan | Kod / Adaptör Durumu (`v2.0.0`) | Canlıya Almak İçin Dışarıdan Gerekenler |
| --- | --- | --- | --- |
| 10 | **Azure Key Vault & GCP Cloud KMS** | **KOD HAZIR** — Azure Entra ID OAuth2 `client_credentials` + `/wrapkey`/`/unwrapkey`, GCP Service Account RS256 JWT + `:encrypt`/`:decrypt`, AWS SigV4 ve Vault Transit (`kms-hsm.adapter.ts`). | Bulut KMS hesapları (`AZURE_TENANT_ID`/`CLIENT_ID`/`CLIENT_SECRET`/`KEY_VAULT_URL` veya `GCP_CLIENT_EMAIL`/`PRIVATE_KEY_PEM`/`KMS_KEY_RESOURCE` veya `AWS_*` / `VAULT_*`). |
| 11 | **BYOK/CMEK DEK Wrap/Unwrap & Crypto-Shred** | **KOD HAZIR** — Kiracı bazlı `v2-kms:` zarf şifreleme/çözme (`POST /phase3/edge-byok/byok-cmek/:id/envelope-test`) ve imha edilen anahtarda HTTP `410 KEY_SHREDDED_IRREVERSIBLE`. | Dedicated DB kümesi ve müşteri tarafından yönetilen gerçek bulut KMS/HSM anahtarı. |
| 12 | **Otomatik Partition Bakım Cron'u** | **KOD HAZIR** — `ScheduledOpsService` (`KORVEN_ENABLE_SCHEDULER=true`) ve dağıtık Valkey kilidi. | Üretim `.env` dosyasında `KORVEN_ENABLE_SCHEDULER=true` açılması. |
| 13 | **Off-Site S3 Object-Lock & Üretim TLS Proxy** | **KOD HAZIR** — `korven-pitr-worm-backup.ps1/.sh`, `docker-compose.tls.yml`, `korven-preflight.mjs`. | Gerçek S3/MinIO Object-Lock (Compliance Mode) bucket + üretim DNS & Let's Encrypt / kurumsal TLS sertifikası. |
| 14 | **İzole `KORVEN_VENDOR_ED25519_PRIVATE_KEY`** | **KOD HAZIR** — Air-gapped `scripts/korven-license-signer.mjs` CLI (`keygen`/`sign`/`verify`). | Çevrimdışı anahtar çifti üretimi ve kasada saklama (API konteynerine yalnızca açık anahtar konur). |
| D1 | **Masaüstü Kod İmzalama & Apple Notarization** | **KOD HAZIR** — `desktop-release.yml` koşullu sır aktarımı + `06-MASAUSTU-KOD-IMZALAMA-REHBERI.md`. | Windows EV/OV sertifikası (`CSC_LINK`, `CSC_KEY_PASSWORD`) ve Apple Developer ID (`APPLE_*`). |
| D2 | **Harici İmzalı Güncelleme Sunucusu (Ed25519)** | **KOD HAZIR** — `generate-update-manifest.mjs`, fail-closed `updater.cjs` ve hazır `infra/update-server/` (Cloudflare Worker + R2 + Nginx statik şablonları). | Özel depodan ayrı HTTPS güncelleme uç noktası yayını ve `KORVEN_UPDATE_SIGNING_PRIVATE_KEY_PEM` sırrı. |

---

## 4. Saha / Edge OT, AI Görsel İşleme ve Derin Planlama Motorları (P2)

| # | Alan | Kod / Adaptör Durumu (`v2.0.0`) | Canlıya Almak İçin Dışarıdan Gerekenler |
| --- | --- | --- | --- |
| 15 | **MQTT 3.1.1 / Modbus TCP / OPC-UA / RTSP** | **KOD HAZIR** — Sıfır bağımlılıklı ikili paket kodlayıcılar ve metadata SSRF korumalı soket yoklaması (`POST /phase3/edge-byok/ot-probe`). | Fiziksel saha donanımı/broker (`KORVEN_OT_ALLOW_LAN=true` ve `KORVEN_OT_ALLOWED_HOSTS` izin listesi). |
| 16 | **Yapılandırılmış Fatura OCR (Türkçe)** | **KOD HAZIR** — Tesseract `tur+eng` + PDF metin çıkarımı + fatura no, tarih, ETTN, matrah, KDV ve kalem ayrıştırma. | İsteğe bağlı GPU/PaddleOCR veya harici Vision API konteyneri ve gerçek fatura veri setiyle doğruluk kalibrasyonu. |
| 17 | **Zaman Serisi Talep Tahmini & Backtest** | **KOD HAZIR** — `POST /v1/forecast/demand-backtest` ve `POST /phase2/ai/demand-forecast` (WMA, Holt Linear, Seasonal Additive walk-forward MAPE/RMSE/MAE + %95 güven aralığı + yeniden sipariş noktası). | 12–24 aylık gerçek müşteri satış geçmişi. |
| 18 | **Kapasite Kısıtlı APS / Fason MRP Motoru** | **KOD HAZIR** — 3-renkli döngü reddi, çok seviyeli patlatma, gün bazlı sonlu kapasite seviyeleme (`apsSchedule.scheduleSlots`) ve fason yönlendirme önerisi (`subcontractOverflowRecommendations`). | Gerçek vardiya takvimi, makine bakım duruşları ve fason tedarikçi SLA parametreleri. |

---

## 5. Tamamlanan Önceki Borçlar (`b7cb614`)
- **#19** Ön yüz yönlendirme ve alt CRUD bağlantıları (`320/320` API metodu, `318/318` rota) — **TAMAMLANDI**.
- **#20** Form erişilebilirliği (`239/239` kontrollü etiket) — **TAMAMLANDI**.

---

## 6. Faz 5 & `v2.0.0` Final Mühendislik Kapanışı
- **Tedarik Zinciri & Güvenlik (`pnpm audit`):** **77 açık → 0 açık** (`No known vulnerabilities found`). Yükseltmeler: `zod` `^4.6.7`, `vitest` `^4.1.11` (kilit: `4.1.12`), `electron` `^45.8.2`, `electron-builder` `^26.18.0`, `pnpm-workspace.yaml` yamaları (`cron-parser >=5.10.1`, `semver >=7.8.6`, `minimatch >=11.0.1`, `tar >=8.0.0`).
- **90 Günlük Dikey Paket Telemetrisi (Faz 5):** `GET /api/v1/integrations/vertical-telemetry` (yalnızca `YONETICI_CFO`) eklendi; 13 dikey/kurumsal tablo üzerinde aktif/inceleme/kullanılmıyor önerileri ve tek tık yalın profil uygulama (`IntegrationReadinessPanel.tsx`).
- **%100 Faz 4/5 Web UI Paritesi (`51/51` form kontrolü a11y etiketli):** e-İrsaliye UBL-TR 1.2 ön izleme, TCMB/BKM ÖHVPS v2.0 salt-okunur sorgu, BYOK `DEK Zarf Testi` (`v2-kms`), Edge OT protokol yoklaması (`MQTT` / `Modbus TCP` / `OPC-UA` / `RTSP`), Walk-Forward talep tahmini (`07.03.02`) ve Faz 5 dikey telemetri paneli canlıda doğrulandı.
- **Edge OT Compose Overlay:** `infra/docker/docker-compose.edge-ot.yml` (`eclipse-mosquitto:2.0.20` + `bluenviron/mediamtx:1.11.3`, `record: no` KVKK korumalı) eklendi ve `ci.yml` doğrulamasına dahil edildi.
- **Harici Vision OCR Kancası & Otomatik Yedek Heartbeat:** `apps/ai-service/app/main.py` içinde SSRF korumalı opsiyonel `OCR_VISION_URL` desteği (+ pytest testi); `korven-pitr-worm-backup.sh/.ps1` ve `docker-compose.backup-cron.yml` içine opsiyonel `KORVEN_BACKUP_HEARTBEAT_URL`/`TOKEN` bildirimi eklendi.
- **Anahtar Teslim Güncelleme Sunucusu & Go-Live Karnesi:** `infra/update-server/` (Cloudflare Worker + R2 + Nginx şablonu) ve `scripts/korven-golive-checklist.mjs` (`pnpm run golive:check` → `READY_FOR_USER_CUTOVER`, `PASS=6, WARN=2, FAIL=0`).
- **Gerçek Canlı Yük Testi (`scripts/run-load-test.mjs`, PG17 + PgBouncer + Valkey 8 + AI Yan Servisi):** **3.000 istek / 64 eşzamanlılık → 909,9 req/sn, p50=73,05 ms, p95=150,80 ms, p99=350,53 ms, 0 hata, 0 kiracı sızıntısı, Prometheus `/metrics` doğrulandı.**
- **Otomatik Test Özeti:** **111/111** (`apps/api` 72/72, `packages/shared` 11/11, `packages/db` RLS 7/7, `apps/desktop` 5/5, `apps/ai-service` pytest 16/16). Canlı Docker: güvenlik taraması **14/14**, E2E akışlar **4/4**, pilot yaşam döngüsü **OK**, Playwright Go-Live **6/6**.
- **Masaüstü & Tek Konteyner:** Electron `45.8.2` masaüstü paketi ve `korven-appliance:local` temiz derlendi.
