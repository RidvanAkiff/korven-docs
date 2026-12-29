# KORVEN Yerel Demo Talep Sunucusu

Bu klasör, vitrin sitesindeki **Demo Talebi** formunun bilgisayarınızdaki yerel **MySQL 8.0** veritabanına kayıt yapmasını sağlar. Ana `korven` ERP projesinden tamamen bağımsızdır.

## 3 Adımda Kurulum ve Çalıştırma

### 1. MySQL veritabanı ve uygulama kullanıcısını oluşturun
PowerShell'i `korven-showcase` klasöründe açıp çalıştırın:

```powershell
.\demo-server\setup-mysql.ps1
```

Bu betik sizden MySQL `root` parolanızı doğrudan `mysql.exe` istemi üzerinden ister; ardından:
- `korven_demo` veritabanını (`utf8mb4_unicode_ci`) ve `demo_requests` tablosunu oluşturur,
- Yalnızca `SELECT, INSERT` yetkili `korven_demo_app` kullanıcısını rastgele güçlü bir parolayla tanımlar,
- Bağlantı bilgilerini `.gitignore` kapsamındaki `demo-server\.env` dosyasına yazar.

### 2. Yerel sunucuyu başlatın

```powershell
.\demo-server\start-demo-server.ps1
```

### 3. Formu test edin

Tarayıcınızda şu adresi açın:

- `http://127.0.0.1:4173/#demo`

## Kayıtları MySQL Workbench'te Görüntüleme

MySQL Workbench veya `mysql.exe` içinde aşağıdaki sorguyu çalıştırın:

```sql
SELECT * FROM korven_demo.demo_requests ORDER BY id DESC;
```

Yerel JSON görünümü (yalnızca `127.0.0.1` erişimine açıktır):

- `http://127.0.0.1:4173/api/demo-requests`
- `http://127.0.0.1:4173/api/health`

## Not

- `demo-server/.env` ve `demo-server/node_modules/` `.gitignore` içindedir; GitHub'a gönderilmez.
- GitHub Pages üzerindeki herkese açık statik kopya yerel MySQL'e erişemediği için form gönderiminde *"Demo talep sunucusu şu an çevrimdışı"* uyarısını gösterir.
