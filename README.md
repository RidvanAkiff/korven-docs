# KORVEN Tanıtım ve Kurumsal Rapor Arşivi

Bu depo, KORVEN kurumsal kaynak planlama ve hibrit işletme işletim sisteminin (`v2.0.0`, Faz 0–5 Tam Kapsam) teknik tanıtım sitesini ve herkese açık örnek rapor indirme arşivini barındırır. Derleme adımı gerektirmez; doğrudan GitHub Pages üzerinde çalışacak şekilde saf statik HTML5, CSS ve ES modülleri ile hazırlanmıştır.

Ana ERP uygulamasının kaynak kodu bu depoda yer almaz.

## GitHub Pages ile Yayınlama

1. GitHub üzerinde yeni bir açık (public) depo oluşturun (örnek: `korven-docs`).
2. Bu klasörden uzak depoyu bağlayıp gönderin:

```bash
git remote add origin https://github.com/RidvanAkiff/korven-docs.git
git push -u origin main
```

3. Depo ayarlarında **Settings → Pages → Build and deployment → Source** seçeneğini **GitHub Actions** olarak işaretleyin. `.github/workflows/pages.yml` iş akışı siteyi otomatik yayınlar.

Yayın adresi: `https://ridvanakiff.github.io/korven-docs/`

## İçerik Özeti

- `index.html`: Ana tanıtım, animasyonlu mimari şema, Faz 4–5 genişleme matrisi, 12 modül, 15 Bölüm 0 garantisi, 145+ yetenek gezgini, güvenlik özeti (`111+` test, `0` audit açığı, `14/14` perimeter taraması), 15 canlı ekran galerisi ve rapor indirme merkezi.
- `reports/`: 3 Word (`.docx`) raporu, 4 Markdown (`.md`) raporu ve 7 dosyanın tamamını içeren `KORVEN_Tum_Raporlar_Paketi_v2.0.0.zip` paketi.
- `assets/screenshots/`: Çalışan KORVEN uygulamasından alınan 15 canlı ekran görüntüsü (temel ekran doğrulama seti).
