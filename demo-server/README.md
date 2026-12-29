# KORVEN Demo Talebi ve Yerel MySQL Senkron Sunucusu

Bu klasör iki akışı tek yerde yönetir ve ana `korven` ERP projesinden tamamen bağımsızdır:

1. **Herkese açık GitHub Pages sitesi (`https://ridvanakiff.github.io/korven-docs/#demo`)**:
   Form gönderimleri HTTPS üzerinden Supabase Edge Function (`demo-intake`) aracılığıyla RLS kilitli `public.demo_requests` tablosuna yazılır.
2. **Yerel MySQL köprüsü (`demo-server/server.mjs`)**:
   Her **10 saniyede bir** `demo-sync` uç noktasından (SHA-256 doğrulamalı Bearer token ile) yeni kayıtları çeker ve bilgisayarınızdaki **MySQL 8.0.46** içindeki `korven_demo.demo_requests` tablosuna aktarır (`remote_id` üzerinde `UNIQUE KEY` ile mükerrer kayıt engellenir).

## Kullanım

### Çalıştırma (Bilgisayar yeniden açıldığında)

```powershell
.\demo-server\start-demo-server.ps1
```

Tek seferlik senkron çalıştırmak için:

```powershell
node .\demo-server\server.mjs --sync-once
```

### MySQL Workbench'te Kayıtları Görüntüleme

Sol panelde **Schemas → Refresh (yenile)** yaptıktan sonra `korven_demo → Tables → demo_requests` yolunu açın veya şu sorguyu çalıştırın:

```sql
SELECT * FROM korven_demo.demo_requests ORDER BY id DESC;
```

### Sıfırdan Kurulum (yeni bir bilgisayar için)

```powershell
.\demo-server\setup-mysql.ps1
```

`setup-mysql.ps1`, `schema.sql` ile `korven_demo` veritabanını ve yalnızca `SELECT, INSERT` yetkili `korven_demo_app` kullanıcısını oluşturup parolaları `.gitignore` içindeki `demo-server\.env` dosyasına yazar.

### Yerel API Uç Noktaları (`127.0.0.1:4173`)

- `GET /api/health` — MySQL ve bulut senkron durumu
- `GET /api/demo-requests` — Yerel MySQL'deki son 100 talep (yalnızca `127.0.0.1`)
- `POST /api/demo-requests` — Yerel form üzerinden doğrudan MySQL'e kayıt
- `POST /api/sync` — Buluttan anında senkron tetikleme (yalnızca `127.0.0.1`)
