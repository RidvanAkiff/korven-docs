# KORVEN — Üretim Entegrasyonları ve Canlıya Çıkış Durum Notu

**Güncelleme Tarihi:** 24 Aralık 2026 (`v1.0.0`)  
**İlke:** Harici kimlik bilgisi, sertifika veya üçüncü taraf sözleşme tanımlanana kadar hiçbir adaptör sahte başarı üretmez; dürüst olarak `NOT_CONFIGURED`, `PENDING_PROVIDER_CONFIG` veya `READY_LOCAL_PENDING_GIB_UPLOAD` durumu döndürür.

---

## 1. P1 Turunda Kodu Tamamlanan Adaptörler (Kimlik Bilgisi Bekleyenler)

| # | Alan | Kod Durumu (`v1.0.0`) | Canlıda Girilecek `.env.docker` / Altyapı Bilgisi |
| --- | --- | --- | --- |
| 1 | **SMTP / Resend / SendGrid / SMS / WhatsApp / Webhook** | `notification-delivery.adapter.ts` tamamlandı (`STARTTLS`/`SMTPS`, Netgsm, Twilio, WhatsApp Cloud, HMAC SSRF-safe webhook). | `SMTP_HOST/PORT/USER/PASS/FROM` veya `RESEND_API_KEY` / `SENDGRID_API_KEY` / `NETGSM_*` / `WHATSAPP_CLOUD_TOKEN` |
| 2 | **Sanal POS HMAC Webhook** | `virtual-pos.adapter.ts` ve `POST /api/v1/public/pos-webhook/:provider` (Iyzico, PayTR, Param) tamamlandı. | `IYZICO_WEBHOOK_SECRET`, `PAYTR_MERCHANT_KEY`, `PARAM_WEBHOOK_SECRET` |
| 3 | **2026 Kümülatif TR Bordro & MUHSGK XML** | `tr-payroll-engine.ts` (%15–%40 GVK dilimleri, asgari ücret istisnası, SGK tavan/teşvik, MUHSGK XML, banka EFT CSV) ve indirme ucu tamamlandı. | Müşteri teşvik kodu ve resmi kurum parametre güncellemeleri |
| 4 | **e-Defter XBRL-GL & Berat Üretimi** | `edefter-xbrl.adapter.ts` (Yevmiye/Kebir XBRL-GL + Berat XML + opsiyonel GİB gönderimi) tamamlandı. | Mali Mühür PKCS#11 sürücüsü + yetkili Özel Entegratör gönderim hesabı |
| 5 | **RFC-3161 Zaman Damgası (TSA)** | `rfc3161-tsa.adapter.ts` (ASN.1 DER `TimeStampReq` üretimi ve HTTP gönderimi) tamamlandı. | `TSA_URL`, `TSA_USERNAME`, `TSA_PASSWORD` |
| 6 | **Azure Key Vault & GCP Cloud KMS** | `kms-hsm.adapter.ts` içinde Vault Transit, AWS KMS SigV4, Azure/GCP probe ve `revokeKmsKeyIfConfigured` tamamlandı. | Bulut KMS / Managed Identity / IAM anahtar kimlikleri |
| 7 | **Gerçek Görsel OCR (`tur+eng`)** | `apps/ai-service` içinde Tesseract (`tesseract-ocr-tur`, `tesseract-ocr-eng`), Pillow ve `pypdf` kuruldu ve konteynerde doğrulandı. | Yüksek hacimli kullanım için ek GPU/worker ölçeklemesi (opsiyonel) |
| 8 | **TLS / Caddy & S3 Object-Lock Yedek** | `docker-compose.tls.yml`, `Caddyfile`, `docker-compose.backup-cron.yml`, `korven-pitr-worm-backup.{sh,ps1}` ve `korven-restore.{sh,ps1}` hazır. | Alan adı DNS `A` kaydı, `KORVEN_WORM_S3_BUCKET`, `KORVEN_WAL_S3_BUCKET`, AWS CLI yetkisi |
| 9 | **Otomatik Partition Bakım Görevi** | `scheduled-ops.service.ts` içinde `PARTITION_MAINTENANCE` (başlangıçta + 24 saatte bir) ve arayüz tetikleyicisi tamamlandı. | Üretimde `KORVEN_ENABLE_SCHEDULER=true` |
| 10 | **MSSQL Legacy Köprüsü (Logo / Mikro / Netsis)** | `OFFSET/FETCH` sayfalama (50.000 satıra kadar), Netsis `TBLCASABITEK` eşlemesi ve DNS-rebinding korumalı IP sabitleme tamamlandı. | `ALLOW_LOCAL_MSSQL_BRIDGE=true` ve müşteri salt-okunur SQL hesabı |

---

## 2. Harici Donanım / Sözleşme / İleri Faz Gerektiren Alanlar

| # | Alan | Mevcut Durum | Sonraki Faz Gereksinimi |
| --- | --- | --- | --- |
| 11 | **Kamu SM Mali Mühür (Donanım Token / HSM)** | `gib-ubl-xades.adapter.ts` kanonik imza yapısı hazır; anahtar yoksa `UNSIGNED_MISSING_MALI_MUHUR` döner. | Fiziksel PKCS#11 modülü, PIN/slot yönetimi, CRL/OCSP zincir doğrulaması. |
| 12 | **GİB Özel Entegratör SOAP Zarf Takibi** | UBL-TR 1.2 XML üretimi ve dışa aktarım hazır. | Yetkili entegratör sözleşmesi ve 1200/1300 zarf durum kodu mutabakatı. |
| 13 | **BKM / TCMB YÖS Açık Bankacılık mTLS** | ISO 20022 `camt.053` ve SWIFT `MT940` salt-okunur içe aktarma aktif. | Canlı mTLS istemci sertifikası ve OAuth2 geçidi. |
| 14 | **Findeks / KKB Risk & Çek Sorgusu** | Risk limiti ve çek/senet takibi yerel veritabanında aktif. | Kurumsal KKB API sözleşmesi ve açık rıza akışı. |
| 15 | **Fiziksel Saha OT / MQTT / Modbus / Kamera** | Edge şemaları ve API sözleşmeleri aktif. | Saha donanımı, MQTT broker (Mosquitto/EMQX), OPC-UA ve RTSP/WebRTC test hattı. |
| 16 | **İleri ML Tahmin & APS Çizelgeleme** | Deterministik zaman serisi ve geri düşüm (`backflush`) maliyet hesabı aktif. | Yeterli müşteri geçmiş verisiyle Prophet/XGBoost eğitim hattı ve kapasite kısıtlı APS. |
| 17 | **Şirket Hukuki Metin Son Onayı** | `LegalDocumentsModal.tsx` içinde KVKK, Çerez, Gizlilik ve Kullanım Koşulları şablonları aktif. | Şirket unvanı, VKN/MERSİS, KEP adresi ve hukuk müşavirliği son metni. |
