# KORVEN — Faz 0–3 Tamamlanma, Çapraz Faz Entegrasyon ve Güvenlik Denetim Raporu

**Güncelleme Tarihi:** 24 Aralık 2026  
**Depo:** `korven` (Dal: `main`, Sürüm: `v1.0.0`)  
**Önceki Sürümler:** 15 Aralık 2026 (`d1e21c1` — Faz 1+2), 16 Aralık 2026 (`b2f6f22` — 18 Üyeli Konsey), 19 Aralık 2026 (`8bf8ece` — Faz 3 + Sertleştirme), 20 Aralık 2026 (`833124b` — Çapraz Faz Birleştirme), 22 Aralık 2026 (`eec30fb` — 4 Stratejik Sütun), 23 Aralık 2026 (`b2aa385` — Denetim İyileştirme)

---

## 1. Kapsam, Veritabanı ve Lisans Sınırları (Bölüm 0 & EK-1B)

- **Toplam Katalog:** `packages/shared/src/catalog.data.ts` içinde **145** tekil yetenek (**56 Faz 1 + 66 Faz 2 + 23 Faz 3**) ve **15 Bölüm 0** sabit garantisi.
- **Veritabanı Mimarisi:** **136 uygulama tablosu** (`schema_migrations` ile 137 temel tablo, bölüm tablolarıyla toplam 157 tablo), **15 SQL migrasyonu (`0001`–`0015`)**, PostgreSQL 17.2 (`archive_mode = on` WAL arşivleme) + PgBouncer (transaction pool), tüm kiracı tablolarında `ENABLE` + `FORCE ROW LEVEL SECURITY` (`app.tenant_id`) ve `migrator_full_access`.
- **Kiracı 1 (`ABC Makina`):** Ed25519 imzalı manifesto ile **145 / 145 aktif yetenek (`56 Faz 1 + 66 Faz 2 + 23 Faz 3`)** canlı olarak çalışır.
- **Kiracı 2 (`Kuzey Gıda` — P1 + P2 Faz 1):** Yalnızca **23 Faz 1** yeteneğine sahiptir; lisanssız Faz 1 modüllerinde, tüm **66 Faz 2** ve tüm **23 Faz 3** uç noktalarında `403 CAPABILITY_NOT_LICENSED` alır.

---

## 2. Faz 1 Baştan Sona Denetim ve Kapatılan Bulgular (`A1`–`A7`)

1. **`A1` — Copilot Yetki Kapısı:** `copilot.controller.ts` üzerinde `ask` (`07.01.01`) ve `approve-draft` (`07.01.01` / `06.02.01`) uç noktalarına `@RequireCapability` eklendi; harici `HARICI_SMMM` rolü engellendi.
2. **`A2` — Dinamik Eklenti & Yönetişim Dilimleme:** `ai-edge-platform.controller.ts` içinde `/extensions` alt türlere (`99.01.01/02/03`) göre lisans kontrolüne geçirildi; `/governance-hub` aktif yeteneklere göre dilimlendi.
3. **`A3` — GİB 16-Hane Seri İzolasyonu:** `finance-accounting.controller.ts` içinde `(legalEntityId, seriesPrefix, fiscalYear)` kilidi + ayrı önekler (`KRV`, `EAR`, `EIR`, `SMM`, `MST`) ve Intercompany `'ICM'` ayna seri ataması sağlandı.
4. **`A4` — B2B Hızlı Sipariş Katalog Bağımsızlığı:** `commerce-pos-portal.controller.ts` içine `defaultOrderCatalog` ve stok rezervasyon kilidi (`FOR UPDATE` + `reservedQty`) eklendi.
5. **`A5` — Çoklu Tüzel Kişilik & Intercompany:** `/api/v1/finance/intercompany-entities` ve `FinanceAccountingView.tsx` üzerinde `INTERCOMPANY` seçimi ve taslak fatura deftere işleme (`POST /api/v1/finance/invoices/:id/post`) aktif edildi.
6. **`A6` — Copilot HITL & Çift Gönderim Kilidi:** `CopilotDrawer.tsx` içine `draftDigest` tabanlı HITL onay, `approving` kilidi ve onay sonrası otomatik yenileme (`onTaskApproved`) eklendi.
7. **`A7` — Oturum, Rol Geçişi & Self-Servis Uyumu:** `App.tsx` ve `navigation.ts` içine `CALISAN_SELF_SERVIS` rolü, `targetTab` derin yönlendirme ve rol değişiminde tam durum temizliği eklendi.

---

## 3. Faz 2 Tam Teslimat Özeti (66/66 Yetenek)

- **PostgreSQL 17 Şema & Güvenlik:** `schema-phase2.ts`, `0007_phase2_complete_schema.sql`, `0008_phase2_security_hardening.sql` ve `seed-phase2.ts`.
- **NestJS Faz 2 Denetleyicileri (`apps/api/src/phase2/`):** Holding konsolidasyon/simülasyon, CRM/CTI/NPS/İYS, WMS/dış ticaret/POD, hazine/vergi/demirbaş, RFQ/saha servis/sadakat, MRP/kalite/proje hakediş, EDYS/KEP/İSG/ATS, AI zekâ ve Korven Kutu/Filo/SecOps modülleri (9 denetleyici).
- **İzole Python 3.13 AI Sidecar (`main.py`):** Method+path HMAC + Valkey `SET ... NX EX` replay koruması (`ttl_sec = max(skew, expires - now + 60)`), Unicode `Cf` + Türkçe casefold prompt-injection taraması, 64-bit `_simhash64` ve sesli taslak/EDYS/CTI/fiyat radarı uç noktaları.

---

## 4. Faz 3 Tam Teslimat Özeti (23/23 Yetenek)

- **Veritabanı & Seed:** `schema-phase3.ts`, `0011_phase3_complete_schema.sql`, `0012_phase3_security_hardening.sql` ve `seed-phase3.ts` (toplam tablo sayısı **132**'ye ulaştı).
- **NestJS Faz 3 Denetleyicileri (`apps/api/src/phase3/`):**
  - `studio-ai-local.controller.ts`: Mini-App Stüdyosu (`00.05.01`), AI Mini-App Tasarımcısı (`07.01.03`), Air-Gap Yerel LLM (`07.04.02`) — PCI-DSS `body.data` denetimi, özyinelemeli PII maskeleme ve `DRAFT` mini-app kayıt kilidi (`400 MINI_APP_NOT_ACTIVE`).
  - `vertical-packs.controller.ts`: 5 dikey paket (`05.04` HoReCa/KDS/POS, `05.05` Randevu & Türkçe HBYS yasağı, `05.06` Konaklama/Mülk/TÜFE tahakkuku + taslak fatura, `05.07` Tarım/Kooperatif e-Müstahsil, `05.08` Oto Servis & 360° ekspertiz + cari listesi).
  - `finance-governance-hr.controller.ts`: VUK+IFRS paralel kayıt (`03.03.08`), canlı OKR senkronu (`06.03.01`), ISO 9001/27001 denetim (`06.05.02`), AB SKDM/CBAM karbon (`06.05.03`), Resmi Bordro/SGK + SMMM Maker-Checker (`06.06.04`), Dava/Karşılık (`06.08.01`) ve YK Karar Defteri → Onay Matrisi (`06.08.02`).
  - `edge-ot-byok.controller.ts` & `b2b-network-mirror.controller.ts`: On-Premise Hub (`08.01.02`), Kutu L/AI EK-2A HaaS kilidi (`08.03.04`), LPR/Kamera (`08.04.04`), Andon/ESL (`08.04.05`), BYOK/CMEK + Crypto-Shred (`11.02.01`), KORVEN↔KORVEN B2B Ağı (`10.01.01`), XXE korumalı UBL-TR davet (`10.01.02`) ve dürüst T-90 K-Anonim Sektör Aynası (`10.02.01`).
- **Web Faz 3 Panelleri (`apps/web/src/components/modules/phase3/`):** `FinanceGovernanceHrPhase3Panels.tsx`, `VerticalPacksPhase3Panel.tsx`, `StudioAiEdgePhase3Panels.tsx` — tüm 12 modül kabuğuna entegre.

---

## 5. Çapraz Faz Birleştirme, Güvenlik & Altyapı Sertleştirmesi (`0013`, Commit `833124b`)

1. **Veritabanı Değiştirilemezlik & İndeksler (`0013_cross_phase_hardening_and_immutability.sql`):** `audit_merkle_batches` ve `kvkk_consents` için `REVOKE UPDATE, DELETE` + `trg_prevent_audit_merkle_mutation` tetikleyicisi; 3 güvenlik fonksiyonunda `search_path = public, pg_temp`; `chk_approval_maker_checker` veritabanı kısıtı; `korven_claim_stale_outbox_events` içinde `tenant_id` eşleşmesi + takılı `DISPATCHED` kurtarma; 12 bileşik performans indeksi; `migrate.ts` atomik işlem bloğu.
2. **Ortak Maker-Checker Onay Motoru (`approval-propagation.ts`):** Faz 1 `decideApproval` ve Faz 2 `mobilePasskeyApprove` tek fonksiyonda birleştirildi; `QUOTE`, `OCR_EXPENSE`, `LEAVE`, `TRAVEL_CLAIM`, `DLP_EXPORT`, `PAYROLL_RUN` ve `MINI_APP:*` kayıtlarına atomik durum aktarımı ve `403 MAKER_CHECKER_VIOLATION` zorunluluğu getirildi.
3. **Kritik OTP Rollback Açığının Kapatılması:** `crm-sales.controller.ts` (`confirmPublicQuoteOtp`) ve `finance-accounting.controller.ts` (`confirmPublicReconciliation`) içinde hatalı OTP denemesinde transaction rollback nedeniyle sayaç artmama açığı kapatıldı (`otp_attempts + 1` commit edilir, ardından `403` fırlatılır).
4. **QC Karantina, Outbox & Global Exception Filter:**
   - `inventory-procurement.controller.ts`: Sevkiyatta `quality_inspections_ncr` lot bazlı `QUARANTINE`/`REJECT` bloğu; `verifyThreeWayMatch` stok + `RECEIPT` hareket kaydı.
   - `outbox-worker.service.ts`: `BYOK_CRYPTO_SHRED_ISSUED` → Kutu karantina, `automation_rules` tetikleme ve `notification_dispatches` (`QUEUED` → `SENT`) gerçek işleyicileri.
   - `main.ts`: Tip güvenli `trustProxy` fonksiyonu ve `GlobalSecurityExceptionFilter` JSON `content-type` sıfırlaması (`/metrics` `403` yanıtında `500` hatası giderildi).
5. **Çift Modlu Docker (`local` / `server`), Prometheus Bearer Scrape & Yedekleme:**
   - `docker-compose.yml` & `docker-compose.server.yml`: `METRICS_SCRAPE_TOKEN` Bearer doğrulaması (`credentials_file: /tmp/scrape_token`, `umask 077`), `server` modunda `KORVEN_VENDOR_ED25519_PRIVATE_KEY` zorunluluğunun kaldırılması (`:-`), ölü `docker-compose.prod.yml` ve `pgbouncer.ini`/`userlist.txt` dosyalarının temizlenmesi.
   - `default.conf`: CSP, `nosniff`, `DENY`, `no-referrer`, `X-Forwarded-Proto` koruma ve `/metrics` için yalnızca `127.0.0.1` izni.
   - `korven-backup.ps1` / `korven-backup.sh`: `DB_NAME` doğrulaması, `pg_dump -Fc` + `pg_dumpall --globals-only` ve boyut kontrolü.
   - `korven-setup.ps1` / `korven-setup.sh`: Tek komutlu `local` / `server` kurulum sihirbazı ve sağlık bekleme döngüsü.

---

## 6. Doğrulama Sonuçları (Commit `b2aa385` — Tam Denetim İyileştirmeleri Dahil)

| Kontrol | Sonuç | Doğrulanan Çıktı / Kanıt |
| --- | --- | --- |
| **PostgreSQL 17 Migrasyon & Seed** | Geçti (`exit 0`) | `0001`–`0015` uygulandı (`136` uygulama tablosu, `schema_migrations` + bölümlerle `157` tablo, `archive_mode = on`); `0015` ile 27 bileşik FK `ON DELETE SET NULL (<col>)` ve RLS/izin sertleştirmeleri aktif |
| **Monorepo Build & Typecheck** | **4 / 4 Geçti** | `@korven/shared`, `@korven/db`, `@korven/api`, `@korven/web` hatasız (`0` Vite chunk uyarısı) |
| **TypeScript Test Paketi (`pnpm -r run test`)** | **51 / 51 Geçti** | `@korven/shared`: `10/10` · `@korven/db`: `7/7` (50 eşzamanlı PgBouncer RLS, %0 sızıntı) · `@korven/api`: `34/34` (`api`, `phase1`, `phase2`, `phase3`, `pillars`) |
| **Python AI Sidecar (`pytest -q`)** | **12 / 12 Geçti** | 2 MB OCR gövde sınırı + PNG/JPEG/PDF sihirli bayt doğrulaması dahil toplam **63 / 63** otomatik test geçti |
| **Canlı Docker Yığını (`local` modu)** | **7 / 7 Healthy** | `db-init` `Exited (0)`; `postgres` (`archive_mode=on`), `pgbouncer`, `valkey`, `ai-service`, `api`, `web`, `prometheus` sağlıklı; 3 Compose katmanı (`mssql-bridge` dahil) doğrulandı |
| **Canlı Güvenlik & Prometheus Kontrolü** | Geçti | Nginx CSP/`nosniff`/`DENY`/`no-referrer`/`Permissions-Policy` aktif · API `/api/v1/health` `200` · Prometheus `api:4000/metrics` **`health: "up"`** (`6.7ms`) · (Not: `local` mod `.env` içinde yerel test anahtarı bulunduğu için `KORVEN_VENDOR_ED25519_PRIVATE_KEY` mevcut; `server` modunda boş bırakılır) |
| **WORM/PITR Geri Yükleme Tatbikatı** | Geçti (`exit 0`) | `korven-pitr-worm-backup.ps1 -VerifyRestore` ile sahiplik/GRANT korumalı **157 tablo** + **`audit_logs DELETE=false`** doğrulandı (`1.035.391 bayt`, **`BaseBackup: True`**, SHA-256 manifest + yerel read-only WORM kilidi) |
| **Çok Kiracılı Yük Testi (`run-load-test.mjs`)** | Geçti (`exit 0`) | `3000` istek (`64` eşzamanlı) · **`625.3 req/sn`** · `p50: 111.59ms`, `p95: 223.64ms`, `p99: 568.51ms` · **`errors: 0`** · **`crossTenantLeaks: 0`** · `prometheusMetricsPresent: true` |
| **Playwright Canlı UI (`verify-ui.mjs`)** | **Geçti (`ok: true`)** | **12 / 12** modül gezildi (`role="tab"` ARIA uyumlu) · `pageErrors: []` · `consoleErrors: []` · 15 ekran görüntüsü |

### Canlı Görsel Doğrulama Ekran Görüntüleri (Faz 0–3)

> *Canlı ekran görüntüleri web sitesindeki **Canlı Uygulama Ekranları** galerisinde yer almaktadır.*

---

## 7. Tamamlanan 4 Stratejik Sütun (Commit `eec30fb`, Migrasyon `0014`)

1. **MSSQL / Logo-Mikro-Netsis Köprüsü (Tamamlandı):** Gömülü PostgreSQL 17 + `FORCE RLS` çekirdeği korundu; `mssql-legacy-bridge.service.ts` (`tedious`, izin listeli sorgular, SSRF/metadata koruması), `POST /api/v1/finance/migrations/mssql/preview|import` uç noktaları, isteğe bağlı `docker-compose.mssql-bridge.yml` profili ve arayüz önizleme butonu eklendi.
2. **Gerçek Dış Entegrasyon Adaptörleri (Tamamlandı):**
   - **GİB UBL-TR 1.2 + XAdES-BES:** `gib-ubl-xades.adapter.ts` + `GET /api/v1/finance/invoices/:id/ubl-xml`.
   - **TCMB EVDS / `today.xml` Canlı Kur:** `tcmb-evds.adapter.ts` (XXE korumalı ayrıştırıcı, `safeOutboundFetch`) + `POST /api/v1/core/fx-rates/sync-tcmb`.
   - **6493 Banka H2H Salt-Okunur Ekstre:** `bank-h2h.adapter.ts` (ISO 20022 `camt.053` & SWIFT `MT940`, XXE engeli) + `POST /api/v1/finance/bank-h2h/ingest-statement` (`method: 'H2H_OPEN_BANKING'`, `matchedStatus: 'MATCHED'`).
   - **KMS / HSM Probe & Canlı LLM/Ollama:** `kms-hsm.adapter.ts` (Vault Transit, AWS KMS SigV4, PKCS#11, yerel AES-256-GCM test) + `apps/ai-service/app/main.py` (PII maskeleme ve injection kontrolü sonrası Ollama/OpenAI uyumlu çağrı ve dürüst fallback).
3. **Kimlik & Oturum İleri Sertleştirme (Tamamlandı):** `0014_identity_mfa_webauthn_refresh_and_ops.sql` (`user_refresh_tokens`, `user_mfa_totp`, `user_webauthn_credentials`, `scheduled_job_runs` — hepsi `app.tenant_id` `FORCE RLS` + `migrator_full_access`), `mfa-webauthn.ts` (RFC-6238 TOTP tekrar oynatma koruması + 8 yedek kod, W3C WebAuthn/FIDO2 doğrulama ve `signCount` klon tespiti), 14 günlük Refresh Token rotasyonu (aile bazlı çalınma iptali) ve `panic-lock` oturum temizliği.
4. **CI/CD & Operasyon Otomasyonu (Tamamlandı):** `ci.yml` (4 aşamalı GitHub Actions hattı), Valkey kilitli `scheduled-ops.service.ts`, PG17 `archive_mode = on` WAL arşivleme ve `korven-pitr-worm-backup.ps1` / `.sh` (SHA-256 manifest, yerel WORM salt-okunur kilit, opsiyonel S3 Object-Lock, canlı 157 tablo restore tatbikatı doğrulandı).

## 8. Denetim Bulguları Kapatma Turu (Commit `b2aa385`, Migrasyon `0015`)

1. **Veritabanı & RLS Sertleştirme (`0015_audit_remediation_hardening.sql`):** `user_refresh_tokens.active_role`, `parent_token_id` FK, `REVOKE DELETE`, `REVOKE UPDATE ON scheduled_job_runs`, kiracı kapsamlı WebAuthn benzersizlik ve `sign_count >= 0` kısıtları, 27 bileşik `ON DELETE SET NULL (<col>)` FK düzeltmesi ve sıkılaştırılmış yevmiye değiştirilemezlik tetikleyicisi.
2. **Kimlik, TOTP, WebAuthn & Gerçek Step-Up:** Tek kullanımlık Valkey biletli `POST /api/v1/auth/step-up/verify` (`mfaCodeVerified`/`passkeyAssertionVerified` sahte boolean atlamaları kaldırıldı), `FOR UPDATE` TOTP/backup TOCTOU koruması, KRV-08 uyumlu `korven_auth_lookup_login` doğrulaması, sıfır bağımlılıklı CBOR/COSE `attestationObject` ayrıştırması, `active_role` koruyan refresh rotasyonu ve hız sınırlandırma iyileştirmeleri.
3. **SSRF, KMS, UBL-TR, Bank H2H, MSSQL, TCMB & Muhasebe:** Çapraz origin yönlendirmede hassas başlık (`x-vault-token`, `key`, `x-amz-security-token`, `x-api-key`) temizliği; Vault origin sabitleme; GİB XAdES kanonik imza + `skipDispatch` ayrımı; `camt.053` `BOOK`/CRDT/DBIT ve `MT940` `RC`/`RD` düzeltmesi; DNS çözümlü MSSQL SSRF koruması ve dengeli açılış fişi; `SAQA_POS_LINK` `UNMATCHED` başlangıç + `confirm-pos`; `MERKLE_SEAL` danışma kilidi/mikrosaniye uyumu; sahte `QUEUED → SENT` bildirim geçişinin kaldırılması.
4. **CI/CD, Docker, Nginx, PgBouncer, PITR/WORM & AI Sidecar:** Atomic WAL `archive_command`, dinamik Nginx DNS çözümü + `Permissions-Policy`, PgBouncer `dns_max_ttl = 15`, sabitlenmiş MSSQL imaj etiketi + zorunlu parola + `mem_limit`, fiziksel `pg_basebackup` + `pg_archivecleanup` + sahiplik/GRANT korumalı `pg_restore`, 2 MB OCR gövde ve sihirli bayt doğrulaması (`TEXT_REGEX_FALLBACK`).
5. **Ön Yüz & Erişilebilirlik:** Vite `manualChunks` + `React.lazy` (0 chunk uyarısı), tek uçuşlu `401 → /auth/refresh`, F5 oturum geri yükleme, 2 adımlı TOTP giriş, tam TOTP/WebAuthn yaşam döngüsü, Bank H2H + MSSQL canlı arayüz formları, UBL-TR XML indir/kopyala, `role="tablist"`/`role="tab"` ve `Escape` kapatma desteği.

### Son Faz Sonrası Genel Bakışa Ertelenen Maddeler
Harici sertifika, özel entegratör, donanım/HSM ve ödeme/iletişim sağlayıcısı gerektiren maddeler `KORVEN_Ertelenen_Uretim_Entegrasyonlari_Notu.md` dosyasında izlenmektedir (Bölüm 5 Ön Yüz & Erişilebilirlik borcu `b7cb614` ile kapatıldı).

---

## 9. Ön Yüz, Tam Yönlendirme, CRUD Aktivasyonu & WCAG 2.1 AA (Commit `b7cb614`)

- **Çift Yönlü URL Hash Yönlendiricisi (`#/<modül>/<sekme>`):** `App.tsx`, `ShellHeader.tsx` ve `packages/shared/src/navigation.ts` (`resolveRouteForCapability` + `TOP_AXES.itemTargets`) güncellendi; tüm 12 modül ve alt sayfalar tarayıcı İleri/Geri ve doğrudan derin bağlantı destekli hâle getirildi.
- **%100 API & Backend Rota Kapsamı:** Kalan tüm Faz 1/2/3 ekleme, düzenleme ve sorgulama formları (Cari rehberi, fırsat, sözleşme, ATP/kâr ön hesaplama, satış/satınalma siparişi, fiyat matrisi, kargo, manuel dengeli yevmiye, UBL-TR dispatch, POS onay, Bank H2H durumu, tüzel kişilik/şube/kur/onay/özel alan/şablon, VERBİS, WebAuthn step-up testi, White-Label tema/shard/BI, saha rutu/RFM, TMS/GÇB, hazine/bütçe/faktoring/demirbaş/gölge koşu, RFQ/saha servis/RMA, fason/sapma/NCR/bakım/WBS/hakediş, EDYS/AI risk/filo/harcırah, Kutu S/VUK 509/IoT/SSO/SIEM ve Mini-App kayıt listesi) bağlandı: **`320 / 320` `api.ts` metodu (`0` kullanılmayan)**, **`318 / 318` kullanıcıya açık backend rotası (`0` bağlanmamış)**.
- **%100 WCAG 2.1 AA Form Etiketleme:** `apps/web/src/**/*.tsx` genelindeki **`239 / 239`** `<input>`, `<select>` ve `<textarea>` elemanı etiketlendi (**`unlabeledControls: 0`**, `dangerouslySetInnerHTML: 0`).
- **Doğrulama:** `@korven/web` build (`0` Vite chunk uyarısı) · `4/4` typecheck · **`51/51` TypeScript testi** (`shared 10/10`, `db 7/7`, `api 34/34`) · **Playwright `12/12` modül + `#/kokpit/parties` hash testi (`ok: true`, `pageErrors: []`, `consoleErrors: []`)**.


---

## 9. Yayın Öncesi (P0–P1–P2) Sertleştirme ve `v1.0.0` Nihai Doğrulama

24 Aralık 2026 tarihinde tamamlanan canlıya çıkış kapanış turunda (`0016`–`0017` migrasyonları, `be51571`) aşağıdaki sonuçlar doğrulanmıştır:

- **Veritabanı & RLS:** SHA-256 checksum doğrulamalı migrasyon motoru (`0001`–`0017`), `public_lead_inquiries` üzerinde `ENABLE + FORCE ROW LEVEL SECURITY`, `legal_consent_records`, `password_reset_tokens`, `user_invitations`, temiz üretim `db:bootstrap` CLI. Toplam **`161` tablo** (bölümler dahil).
- **Güvenlik & Kimlik:** Kalıcı Valkey brute-force kilidi (5 başarısız giriş → 300sn, 10 → 900sn), cookie-only `refreshToken`, `X-Korven-Api-Key` kapsam denetimi, rol kapsamlı lisans manifestosu + Step-Up yükleme ucu, parola sıfırlama/davet/oturum yönetimi, JSON log redaksiyonu ve global hız sınırlama (`API_GLOBAL_RPM`).
- **Nginx & Altyapı:** `security-headers.conf` dosyasının `/etc/nginx/snippets/` altına taşınmasıyla `/api/*` üzerinde tekil Fastify Helmet başlıkları ve `/` üzerinde tekil Nginx CSP/Permissions-Policy başlıkları doğrulandı.
- **PITR / WORM Tatbikatı:** `pg_hba.conf` yerel `replication` `scram-sha-256` kuralı ve `PGPASSWORD` entegrasyonuyla `korven-pitr-worm-backup.ps1 -VerifyRestore` **`161` tablo**, **`audit_logs DELETE=false`** ve **`BaseBackup: True`** (`1.108.368` bayt) ile tamamlandı.
- **Gerçek Protokol Adaptörleri (P1):** SMTP/Resend/SendGrid/Netgsm/Twilio/WhatsApp/HMAC webhook adaptörü, Iyzico/PayTR/Param HMAC POS webhook, 2026 kümülatif TR bordro + MUHSGK XML, XBRL-GL e-Defter/Berat üretimi, RFC-3161 ASN.1 DER zaman damgası, Azure/GCP KMS iptal kancaları, MSSQL `OFFSET/FETCH` sayfalama ve `ai-service` içinde Tesseract (`tur+eng`) + `pypdf` OCR.
- **Nihai Test & Kalite Kapıları:** Monorepo build/typecheck **4/4**, toplam otomatik test **69/69** (`@korven/shared` 10, `@korven/db` 7, `@korven/api` 40, Python `ai-service` 12), `api.ts` bağlama **339/339** (`unused: 0`), `unlabeledControls: 0`, `window.prompt/confirm/alert: 0`, `dangerouslySetInnerHTML: 0`, Playwright canlı arayüz **12/12 modül (`pageErrors: []`, `consoleErrors: []`)**.
- **Not (Yayın Modu):** Harici sağlayıcı kimlik bilgileri (GİB özel entegratör, Mali Mühür PKCS#11, canlı SMTP/SMS/POS, S3 Object-Lock, RFC-3161 TSA) tanımlanana kadar adaptörler dürüst `NOT_CONFIGURED` / `PENDING_PROVIDER_CONFIG` durumunda çalışır.
