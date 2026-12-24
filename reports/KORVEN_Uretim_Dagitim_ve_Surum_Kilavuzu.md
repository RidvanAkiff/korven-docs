# KORVEN — Üretim Dağıtım ve Sürüm Yayın Kılavuzu

Bu kılavuz, KORVEN'i sıfırdan bir **üretim sunucusuna (HTTPS / Caddy + PostgreSQL 17 + PgBouncer + Valkey + AI Sidecar)** veya **yerel/on-prem müşteri ortamına** güvenli biçimde kurmak ve sürüm yayınlamak için adım adım referanstır.

---

## 0. Sunucu Ön Koşulları
- **İşletim Sistemi:** Ubuntu 24.04 LTS / Debian 12+ (KVKK veri yerleşimi için Türkiye veri merkezi önerilir).
- **Kaynak:** En az 4 vCPU, 8 GB RAM, 80+ GB SSD (Büyük kurulumlar için 8 vCPU / 16 GB RAM).
- **Yazılım:** Docker Engine 26+ ve Docker Compose v2 (`docker compose version`).
- **Ağ & DNS:**
  - `erp.sirketiniz.com.tr` için sunucu IP'sine `A` kaydı tanımlı olmalı.
  - Güvenlik duvarında yalnızca **80/tcp, 443/tcp, 443/udp** (Caddy HTTPS) ve yönetim SSH portu açık olmalı; PostgreSQL (`5432`), PgBouncer (`6432`), Valkey (`6379`) ve Prometheus (`9090`) **dışarıya kapalı** kalmalıdır.

---

## 1. Uzak Depoya Gönderim ve Sürüm Yayınlama (CI/CD + GHCR)

Yerel depoda henüz uzak depo (`origin`) tanımlı değilse geliştirme makinesinde bir kez çalıştırın:

```bash
git remote add origin https://github.com/<KULLANICI_VEYA_ORG>/korven.git
git push -u origin main
git push origin v1.0.0
```

> `v*.*.*` biçiminde bir etiket gönderildiğinde `.github/workflows/release.yml` (ana ERP deposunda) otomatik olarak `api`, `web`, `ai-service` ve `pgbouncer` imajlarını **SBOM + provenance** ile `ghcr.io/<sahip>/korven-*` altına yayınlar.

Yeni bir sürüm çıkarmak için:
```bash
git tag -a v1.0.1 -m "KORVEN v1.0.1"
git push origin main
git push origin v1.0.1
```

---

## 2. Sunucuda Ortam Dosyası (`.env.docker`) ve Anahtarların Üretilmesi

Sunucuya depoyu indirdikten sonra üretim parolalarını ve Ed25519 lisans anahtar çiftini oluşturun:

```bash
git clone https://github.com/<KULLANICI_VEYA_ORG>/korven.git /opt/korven
cd /opt/korven

# Node.js kuruluysa doğrudan, değilse Docker üzerinden çalıştırın:
docker run --rm -v "$(pwd):/work" -w /work node:22.14-alpine3.20 \
  node /work/scripts/korven-env-init.mjs \
  --mode server \
  --origin https://erp.sirketiniz.com.tr \
  --seed false \
  --out .env.docker
```

**Kritik Güvenlik Adımları:**
1. Oluşan `korven-vendor-root-PRIVATE.pem` dosyasını sunucudan indirip **çevrimdışı kasaya** alın ve sunucudan **silin** (`shred -u korven-vendor-root-PRIVATE.pem`). Sunucuda yalnızca `.env.docker` içindeki açık anahtar (`KORVEN_VENDOR_ED25519_PUBLIC_KEY`) kalmalıdır.
2. `.env.docker` dosya izinlerini kilitleyin: `chmod 600 .env.docker`.
3. `.env.docker` içine aşağıdaki üretim değişkenlerini ekleyin / doğrulayın:

```dotenv
# Zorunlu üretim ayarları
NODE_ENV=production
KORVEN_AUTO_SEED=false
KORVEN_ENABLE_SCHEDULER=true
KORVEN_DOMAIN=erp.sirketiniz.com.tr
WEB_ORIGIN=https://erp.sirketiniz.com.tr
WEBAUTHN_RP_ID=erp.sirketiniz.com.tr

# E-posta (parola sıfırlama, kullanıcı daveti ve Write-OTP için en az biri)
SMTP_HOST=smtp.sirketiniz.com.tr
SMTP_PORT=587
SMTP_USER=bildirim@sirketiniz.com.tr
SMTP_PASS=...
SMTP_FROM=KORVEN <bildirim@sirketiniz.com.tr>
# (Alternatif: RESEND_API_KEY=... veya SENDGRID_API_KEY=...)

# Değiştirilemez WORM / PITR yedekleme (S3 Object-Lock COMPLIANCE + KMS)
KORVEN_WORM_S3_BUCKET=korven-worm-yedek-tr
KORVEN_WAL_S3_BUCKET=korven-wal-arsiv-tr

# Opsiyonel dış sağlayıcılar (boş bırakılırsa güvenli NOT_CONFIGURED modunda kalır)
# GIB_INTEGRATOR_URL=  GIB_INTEGRATOR_TOKEN=  GIB_MALI_MUHUR_KEY_PEM=
# TSA_URL=  TSA_USERNAME=  TSA_PASSWORD=
# IYZICO_WEBHOOK_SECRET=  PAYTR_MERCHANT_KEY=  PARAM_WEBHOOK_SECRET=
# NETGSM_USERCODE=  NETGSM_PASSWORD=  WHATSAPP_CLOUD_TOKEN=
# OPENAI_COMPAT_BASE_URL=  OPENAI_COMPAT_API_KEY=  OPENAI_COMPAT_MODEL=
```

---

## 3. Üretim Yığınını HTTPS (Caddy TLS) ile Başlatma

```bash
docker compose --env-file .env.docker \
  -f infra/docker/docker-compose.yml \
  -f infra/docker/docker-compose.server.yml \
  -f infra/docker/docker-compose.tls.yml \
  up -d --build
```

İhtiyaca göre aynı komuta eklenebilecek opsiyonel katmanlar:
- **İzleme & Alarm (Prometheus + Alertmanager + Grafana):** `-f infra/docker/docker-compose.observability.yml`
- **Otomatik Günlük Yedekleme Cron:** `-f infra/docker/docker-compose.backup-cron.yml`
- **Harici LLM API Çıkışı (AI Sidecar):** `-f infra/docker/docker-compose.ai-egress.yml`
- **MSSQL Köprüsü (Logo / Mikro / Netsis):** `-f infra/docker/docker-compose.mssql-bridge.yml`

---

## 4. Temiz İlk Kurulum (Zero-Demo Production Bootstrap)

Demo verisi eklemeden ilk gerçek kiracı ve `YONETICI_CFO` yöneticisini oluşturun:

```bash
docker compose --env-file .env.docker \
  -f infra/docker/docker-compose.yml \
  -f infra/docker/docker-compose.server.yml \
  exec -T api node packages/db/dist/bootstrap.js \
  --slug sirketiniz \
  --name "Şirketiniz A.Ş." \
  --vkn 1234567890 \
  --tax-office "Kurumlar VD" \
  --admin-email yonetici@sirketiniz.com.tr \
  --admin-name "Ad Soyad" \
  --admin-password "GucluParola2026!" \
  --scale-tier ORTA_76_500 \
  --manifest-file /run/secrets/signed-manifest.json
```

> **Not:** `--manifest-file` kullanıldığında Ed25519 özel anahtarının sunucuda bulunmasına gerek kalmaz. İlk girişten hemen sonra **KVKK & Ayar** ekranından yönetici hesabında **TOTP 2FA** ve/veya **Passkey (WebAuthn)** etkinleştirin.

---

## 5. Canlıya Çıkış Doğrulaması ve Yedekleme Tatbikatı

```bash
# 1. Tüm konteynerlerin healthy olduğunu doğrulayın
docker compose --env-file .env.docker -f infra/docker/docker-compose.yml ps

# 2. HTTPS sağlık ucu ve tekil güvenlik başlıklarını kontrol edin
curl -fsSI https://erp.sirketiniz.com.tr/api/v1/health

# 3. İlk WORM + PITR yedekleme ve geri yükleme tatbikatını çalıştırın
sh scripts/korven-pitr-worm-backup.sh --env-file=.env.docker --verify-restore
```

Acil durum geri yükleme komutu:
```bash
sh scripts/korven-restore.sh backups/worm/korven-pitr-<DAMGA>.dump korven .env.docker
```

---

## 6. Müşteri Yerel / On-Prem Tek-Tık Kurulum (Windows & Linux)

- **Windows (PowerShell):**
  ```powershell
  .\korven-setup.ps1 -Mode local -Port 8080
  ```
- **Linux / macOS:**
  ```bash
  sh ./korven-setup.sh --mode local --port 8080
  ```
- Güncelleme sırasında yalnızca `git pull` + ilgili `docker compose ... up -d --build` yeterlidir; şema migrasyonları (`db-init`) SHA-256 checksum doğrulamasıyla otomatik ve idempotent çalışır.
