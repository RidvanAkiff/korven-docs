// Auto-generated from KORVEN Single Source of Truth (catalog.data.ts)
export const CATALOG_STATS = {"bolum0": 15, "suites": 8, "domains": 13, "total": 145, "faz1": 56, "faz2": 66, "faz3": 23};

export const BOLUM_0_GUARANTEES = [
  {
    "code": "B0.01",
    "title": "Organizasyon & Çoklu Şube Ağacı",
    "summary": "Şube, depo, mağaza, fabrika ve departman hiyerarşisini tek merkezden yönetir."
  },
  {
    "code": "B0.02",
    "title": "RBAC & 4 Kademeli Olgunluk Profili",
    "summary": "Şube/kayıt/alan bazlı yetki kontrolü + Başlangıç→KOBİ→Orta→Kurumsal arayüz profili (veri taşımadan büyüme)."
  },
  {
    "code": "B0.03",
    "title": "2FA / Passkey (WebAuthn), Token Rotasyonu & Panik Kilidi",
    "summary": "TOTP/Passkey girişi, tek kullanımlık Refresh Token çalınma tespiti ve tek tıkla acil oturum/API/ödeme dondurma."
  },
  {
    "code": "B0.04",
    "title": "Çift Hız Veri Girişi, Sabah Brifingi, Belge Soy Ağacı & @Mention",
    "summary": "Rehberli sade mod + klavye/Excel ızgara (`Ctrl+K`), rol bazlı günlük aksiyon kutusu, uçtan uca belge soy ağacı ve kayıt içi sohbet."
  },
  {
    "code": "B0.05",
    "title": "Özel Alanlar & Görsel PDF/Etiket Şablon Tasarımcısı",
    "summary": "JSONB özel alanlar/doğrulamalar ve kurum kimliğine uygun teklif, fatura, irsaliye ve barkod şablon tasarımı."
  },
  {
    "code": "B0.06",
    "title": "Merkezi Türkiye Mevzuat Motoru, TCMB Kuru & Mali Takvim",
    "summary": "Tarih-aralıklı KDV/tevkifat/stopaj/had kayıt defteri, TCMB otomatik kuru ve güncel beyanname/e-Defter berat takvimi."
  },
  {
    "code": "B0.07",
    "title": "İmzalı Lisans Manifestosu, Sandbox Deneme & 90 Gün Tasarruf Radarı",
    "summary": "EK-1 ile birebir eşleşen Ed25519 lisans manifestosu, yılda 1 kez Sandbox 14 gün deneme ve 90 gün kullanılmayan aktif modül bildirimi (Madde 10.3 kurallarıyla)."
  },
  {
    "code": "B0.08",
    "title": "Tek Tıkla Veri Özgürlüğü & Türkiye Bulut Günlük Yedekleme",
    "summary": "SQL/CSV/Parquet/PDF açık formatlı tam veri ihracı (sıfır kilitlenme) ve Türkiye içi veri merkezlerinde günlük şifreli yedek."
  },
  {
    "code": "B0.09",
    "title": "Çift Kilitli Kiracı İzolasyonu (FORCE RLS + PgBouncer)",
    "summary": "PostgreSQL `FORCE ROW LEVEL SECURITY`, transaction-scoped `SET LOCAL app.tenant_id` ve her sürümde otomatik negatif IDOR/BOLA testi."
  },
  {
    "code": "B0.10",
    "title": "OWASP Güvenliği, Hub AV/CDR Tarama, WAF & PCI-DSS SAQ-A",
    "summary": "Parametreli Drizzle SQL, Zod beyaz-liste, HttpOnly/SameSite çerezler, sıkı CSP, SSRF çıkış duvarı, Hub dosya taraması ve kart verisine temas etmeyen ödeme izolasyonu."
  },
  {
    "code": "B0.11",
    "title": "Tam Zamanında (JIT) Süreli & Onaylı Teknik Destek Erişimi",
    "summary": "KORVEN personeli dahil kimsenin müşteri verisine kalıcı erişimi yoktur; yalnızca müşteri onayıyla saat sınırlı ve kayıtlı geçici izin açılır."
  },
  {
    "code": "B0.12",
    "title": "Çok Katmanlı Kriptografi & Sıfır Kodda Sır",
    "summary": "TLS 1.3 / mTLS / WireGuard; doğrudan tanımlayıcı ve sırlarda (TCKN/IBAN/API/m.6) kiracı DEK AES-256-GCM + kör indeks; maaş/finansta TDE + izole şema/RLS; Vault/KMS rotasyonu."
  },
  {
    "code": "B0.13",
    "title": "Per-Node Periyodik Merkle Değiştirilemez Denetim İzi",
    "summary": "Eşzamanlılığı kilitlemeyen ve KVKK m.11 kripto-imha ile uyumlu periyodik Merkle özetli değiştirilemez denetim günlüğü."
  },
  {
    "code": "B0.14",
    "title": "WORM Yedekleme, 3-2-1-1-0 Tatbikatı & DevSecOps",
    "summary": "Değiştirilemez S3 Object Lock yedek katmanı, periyodik geri yükleme testi, UTC adli kanıt koruması, SAST/SCA/SBOM ve yayınlandıkça pentest özeti."
  },
  {
    "code": "B0.15",
    "title": "6698 KVKK Temel Uyumu, Koşullu AI & Koşullu Korven Kutu Güvenliği",
    "summary": "Türkiye veri yerleşimi, m.9 SCC (5 iş günü bildirim) & harici kanal aydınlatması, m.6 kasa (biyometrik hariç, WhatsApp bloklu), 36–48s ihlal bildirimi; AI açıkken PII maskeleme/Prompt Injection/RBAC RAG; Kutu açıkken SKU’suna göre Secure Boot/Immutable OS/fTPM 2.0/Offline Lease/M-of-N OTA."
  }
];

export const COMMERCIAL_SUITES = [
  {
    "code": "P1",
    "name": "Ticari Çekirdek & CRM Başlangıç",
    "releaseGate": "Faz 1",
    "summary": "Cari 360°, Fırsat Hattı, Akıllı Teklif (Gerçek Kâr/Vade + ATP), Satış Siparişi, Çoklu Depo/FIFO, Satınalma, 16-Hane GİB e-Belge, Cari/Kasa/Banka/Çek, Linkle Tahsilat ve Hızlı Göç."
  },
  {
    "code": "P2",
    "name": "Genel Muhasebe (TDHP) & SMMM Paketi",
    "releaseGate": "Faz 1",
    "summary": "Değiştirilemez Çift Taraflı TDHP Yevmiye, Mizan/Bilanço/KDV1/7491-KDV2/MUHSGK, e-Defter Entegratör/İkincil Kopya, Masraf Merkezi, Duran Varlık/298-Ç ve Ücretsiz SMMM Büro Alanı."
  },
  {
    "code": "P3",
    "name": "Satış Gücü Pro, Hazine & Mali Zekâ",
    "releaseGate": "Faz 1–2",
    "summary": "Prim/Kota, VoIP, Plasiyer/Rut, NPS, Pazarlama/İYS, What-If Nakit, Findeks/KKB, Hazine/Kredi/Teminat, Bütçe, Alacak Kurtarma, Açık Bankacılık Teknik API ve Vergi Ön Kontrol Radarı."
  },
  {
    "code": "P4",
    "name": "Portallar, Perakende POS, E-Ticaret & Servis",
    "releaseGate": "Faz 1–2",
    "summary": "Magic-Link Müşteri/Bayi/Tedarikçi-RFQ Portalları (Write-OTP), Destek/İç IT Masası, Saha Servis, Offline POS & VUK 507/ÖKC, Pazaryerleri (Trendyol/HB/N11/Amazon/Shopify)."
  },
  {
    "code": "P5",
    "name": "Üretim, Kalite, Proje & Sektör Şablonları",
    "releaseGate": "Faz 1–3",
    "summary": "BOM/İş Emri/Fire [Faz 1], MRP/Kapasite, Fason, Maliyet Sapması, Lot İzlenebilirlik, Kalite/Bakım, Proje/İnşaat Hakediş [Faz 2] ve 5 Sektör Dikey Şablonu [Faz 3]."
  },
  {
    "code": "P6",
    "name": "İnsan Kaynakları, Bordro & Business OS",
    "releaseGate": "Faz 1–3",
    "summary": "Özlük/Self-Servis/Devir-Teslim, İzin/Vardiya/Puantaj [Faz 1]; EDYS/e-İmza/KEP, Wiki/SOP, Zimmet/Filo, İSG/Nizamiye, İşe Alım, Seyahat/Masraf [Faz 2]; Resmi Bordro/SGK, OKR, ISO/SKDM, Hukuk [Faz 2–3]."
  },
  {
    "code": "P7",
    "name": "Korven AI Pro, Yönetişim & Kurumsal Güvenlik",
    "releaseGate": "Faz 1–3",
    "summary": "Ekran Farkında AI Asistan [Faz 1]; Sesli Komut, Akıllı OCR, Sözleşme Risk Özeti, Sanal CFO/Kaçak Radarı, Tahminleme, SSO/SCIM, DLP, 4-Göz Step-Up, ESHS 5651, SIEM, KVKK m.11/İmha, Geo-DR/İzole DB [Faz 2]; Offline AI & BYOK [Faz 3]."
  },
  {
    "code": "P8",
    "name": "Hibrit Korven Kutu, OT/IoT & B2B Ağı",
    "releaseGate": "Faz 1–3",
    "summary": "Mobil Offline, OT/IoT Köprüsü (Pi CM5, DB’siz), Kart/QR PDKS, Kantar/Barkod [Faz 1]; Korven Kutu S/M (x86_64), Delta Senkron, 4G/Matbu Acil Durum, Fleet OTA, PLC/Enerji, Gigabit Drive [Faz 2]; Kutu L/AI & B2B Ağı [Faz 3]."
  }
];

export const DOMAIN_INDEX = [
  {
    "code": "00",
    "title": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "count": 9
  },
  {
    "code": "01",
    "title": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "count": 12
  },
  {
    "code": "02",
    "title": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "count": 12
  },
  {
    "code": "03",
    "title": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "count": 24
  },
  {
    "code": "04",
    "title": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "count": 10
  },
  {
    "code": "05",
    "title": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "count": 14
  },
  {
    "code": "06",
    "title": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "count": 17
  },
  {
    "code": "07",
    "title": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "count": 10
  },
  {
    "code": "08",
    "title": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "count": 16
  },
  {
    "code": "09",
    "title": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "count": 7
  },
  {
    "code": "10",
    "title": "KORVEN B2B TİCARET AĞI & K-ANONİM SEKTÖR AYNASI [Faz 3 — Ön Talep]",
    "count": 3
  },
  {
    "code": "11",
    "title": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "count": 8
  },
  {
    "code": "99",
    "title": "KURUMA ÖZEL İZOLE EKLENTİLER & ENTEGRASYONLAR (EK-3)",
    "count": 3
  }
];

export const ALL_CAPABILITIES = [
  {
    "code": "00.02.01",
    "title": "Çoklu Tüzel Kişilik & Şirketler Arası (Intercompany) Karşılıklı Fatura",
    "desc": "Tek hesapla kardeş şirketler arasında anlık geçiş yapar; A şirketinin B şirketine kestiği satış faturası B’de otomatik alış taslağı ve denk cari oluşturur.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.02",
    "subfolderTitle": "Çoklu Şirket, Grup & Holding Yapısı (`legal_entity_id`)"
  },
  {
    "code": "00.02.02",
    "title": "Grup / Holding Konsolide Nakit, Bilanço & Kârlılık Raporlaması",
    "desc": "Tüm bağlı şirketlerin nakit, borç-alacak ve mali tablolarını grup içi işlemleri eleyerek tek konsolide ekranda birleştirir.",
    "release": "Faz 2",
    "dep": "Gerektirir: 00.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.02",
    "subfolderTitle": "Çoklu Şirket, Grup & Holding Yapısı (`legal_entity_id`)"
  },
  {
    "code": "00.03.01",
    "title": "Korkusuz Önizleme (Etki Simülasyonu) & İzole Personel Eğitim/Kum Alanı",
    "desc": "Toplu zam, dönem kapama veya veri aktarımı öncesi canlı etki özeti üretir; yeni personel ve 14 günlük denemeler için gerçek veriye dokunmayan klon sandbox açar.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.03",
    "subfolderTitle": "İleri Yönetici Deneyimi & Simülasyon"
  },
  {
    "code": "00.03.02",
    "title": "Patron Cep Komutanlığı (Mobil Biyometrik Onay & Salt-Okunur Özet)",
    "desc": "KORVEN Mobil/PWA içinde FaceID/Passkey ile nakit etkisini görerek tek dokunuş onay; isteğe bağlı salt-okunur günlük özet bildirimi (hassas veri maskeli).",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.03",
    "subfolderTitle": "İleri Yönetici Deneyimi & Simülasyon"
  },
  {
    "code": "00.04.01",
    "title": "Çok Kademeli Onay Matrisi, Vekalet Devri & SLA Eskalasyonu",
    "desc": "Tutar, iskonto ve risk limiti onay kuralları kurar; izinli veya geciken yöneticinin onayını otomatik vekiline/üst makama devreder.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.04",
    "subfolderTitle": "İş Akışı, Onay Matrisi & Olay Otomasyonu"
  },
  {
    "code": "00.04.02",
    "title": "Kural Tabanlı İş Otomasyonu ('Eğer X Olursa → Y Yap, Z’ye Bildir')",
    "desc": "Olay tetikleyicileriyle otomatik görev, bildirim, durum değişimi ve açık webhook çağrısı yürütür.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.04",
    "subfolderTitle": "İş Akışı, Onay Matrisi & Olay Otomasyonu"
  },
  {
    "code": "00.05.01",
    "title": "Sıfır Kod Özel Varlık (Mini-App) Stüdyosu (JSONB Metadata Motoru)",
    "desc": "Öngörülmemiş niş süreçler için yeni varlık tabloları (JSONB+GIN) ve formlar üretip yetki, arama ve raporlamaya otomatik bağlar.",
    "release": "Faz 3",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.05",
    "subfolderTitle": "Kurumsal Özelleştirme & Mini-App Stüdyosu"
  },
  {
    "code": "00.05.02",
    "title": "Kurumsal Marka Giydirme (White-Label: Özel Alan Adı, Logo, E-Posta)",
    "desc": "Platformu ve portalları kendi alan adınız (erp.firmaniz.com), kurumsal logonuz ve gönderici e-postanızla çalıştırır.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.05",
    "subfolderTitle": "Kurumsal Özelleştirme & Mini-App Stüdyosu"
  },
  {
    "code": "00.07.01",
    "title": "Kurumsal İzole Veritabanı / Özel Küme Yerleşimi (Shard Router)",
    "desc": "Paylaşımlı küme yerine yalnızca kuruma tahsisli ayrı PostgreSQL veritabanı ve kaynak havuzu sağlar (sıfır veri kaybıyla canlı geçiş).",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "00",
    "domainTitle": "PLATFORM, ÇOKLU ŞİRKET, ONAY & ÖLÇEK OPSİYONLARI",
    "subfolderCode": "00.07",
    "subfolderTitle": "Kurumsal İzole Yerleşim"
  },
  {
    "code": "01.01.01",
    "title": "Cari / Firma / Kişi 360° Kartı, Mükerrer Engelleme & GİB VKN Doldurma",
    "desc": "Tüm görüşme, teklif, sipariş, fatura, bakiye ve çekleri tek ekranda gösterir; VKN ile resmi ünvan ve e-fatura mükellefiyetini otomatik çeker.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.01",
    "subfolderTitle": "Aday (Lead) & Müşteri 360° İlişki Yönetimi"
  },
  {
    "code": "01.01.02",
    "title": "Çok Kanallı Aday Yakalama, Otomatik Dağıtım & Sıcaklık Puanlaması",
    "desc": "Web formu, e-posta, fuar QR veya WhatsApp’tan gelen talepleri bölge/sektör kuralıyla doğru satışçıya atar ve önceliklendirir.",
    "release": "Faz 1",
    "dep": "Gerektirir: 01.01.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.01",
    "subfolderTitle": "Aday (Lead) & Müşteri 360° İlişki Yönetimi"
  },
  {
    "code": "01.02.01",
    "title": "Çoklu Satış Hunisi, Aktivite/Ziyaret Takibi & Kazanım/Kayıp Analizi",
    "desc": "B2B/bayi/ihale hunileri, ağırlıklı ciro tahmini, GPS check-in ziyaretleri, takvim hatırlatıcıları ve rakip/kayıp neden analizi sunar.",
    "release": "Faz 1",
    "dep": "Gerektirir: 01.01.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.02",
    "subfolderTitle": "Fırsat Hattı, Santral, Saha Plasiyer & Memnuniyet"
  },
  {
    "code": "01.02.02",
    "title": "Satış Hedefleri, Kota & Otomatik Prim / Komisyon Hesaplama",
    "desc": "Satışçı ve ekip hedeflerini tahsilat veya gerçek kârlılığa bağlayarak hak edilen primleri otomatik hesaplar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 01.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.02",
    "subfolderTitle": "Fırsat Hattı, Santral, Saha Plasiyer & Memnuniyet"
  },
  {
    "code": "01.02.03",
    "title": "Bulut Santral / VoIP (CTI) Entegrasyonu & İzinli AI Çağrı Özeti",
    "desc": "Arayan müşterinin 360° kartını anında açar; KVKK aydınlatmalı görüşme kaydından özet ve takip görevi çıkarır.",
    "release": "Faz 2",
    "dep": "Gerektirir: 01.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.02",
    "subfolderTitle": "Fırsat Hattı, Santral, Saha Plasiyer & Memnuniyet"
  },
  {
    "code": "01.02.04",
    "title": "Sıcak / Soğuk Saha Satış (Plasiyer), Rut, Araç İçi Depo & Mobil Yazıcı",
    "desc": "GPS rut planı, araç içi canlı stok, raf fotoğrafı/rakip fiyat girişi ve Bluetooth yazıcıdan sahada anında belge çıktısı sağlar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 01.01.01 + 02.02.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.02",
    "subfolderTitle": "Fırsat Hattı, Santral, Saha Plasiyer & Memnuniyet"
  },
  {
    "code": "01.02.05",
    "title": "Müşteri Memnuniyeti (NPS / CSAT) & Düşük Puan Kurtarma Alarmı",
    "desc": "Teslimat veya destek kapanışı sonrası 1 soruluk anket yollar; düşük puan (1–3) veren müşteride yöneticiye anında kurtarma görevi açar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 01.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.02",
    "subfolderTitle": "Fırsat Hattı, Santral, Saha Plasiyer & Memnuniyet"
  },
  {
    "code": "01.03.01",
    "title": "Çok Revizyonlu Teklif & İnteraktif Canlı Teklif Linki (Write-OTP Onaylı)",
    "desc": "çoklu revizyonlu ve opsiyon satırlı teklif hazırlar; şifresiz mobil linkle açılma takibi yapar, müşteri GSM/e-posta OTP doğrulamasıyla tek tıkta siparişe dönüştürür.",
    "release": "Faz 1",
    "dep": "Gerektirir: 01.01.01",
    "price": "Pakete Dahil",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.03",
    "subfolderTitle": "Akıllı Teklif, Gerçek Kâr Kontrolü & Sözleşme Yenileme"
  },
  {
    "code": "01.03.02",
    "title": "Gerçek Kâr, Kur & Vade Maliyeti Kontrolü (Enflasyon/Faiz Koruması)",
    "desc": "Teklif anında güncel yerine koyma maliyetini, döviz kurunu ve seçilen vadenin aylık finansman yükünü hesaplayıp gizli zararı kesilmeden uyarır.",
    "release": "Faz 1",
    "dep": "Gerektirir: 01.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.03",
    "subfolderTitle": "Akıllı Teklif, Gerçek Kâr Kontrolü & Sözleşme Yenileme"
  },
  {
    "code": "01.03.03",
    "title": "CRM İçi Canlı Stok/Termin Sözü (ATP) & Risk Limiti İstisna Onayı",
    "desc": "Teklif ekranında canlı depo stoğunu, yoldaki tedarik/üretim tarihini ve cari risk limitini gösterir; limit aşımında finans yöneticisinden tek tık istisna onayı ister.",
    "release": "Faz 1",
    "dep": "Gerektirir: 01.03.01 + 02.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.03",
    "subfolderTitle": "Akıllı Teklif, Gerçek Kâr Kontrolü & Sözleşme Yenileme"
  },
  {
    "code": "01.03.04",
    "title": "Tekrarlayan Sözleşme, Abonelik & TÜFE/Endeksli Otomatik Yenileme",
    "desc": "Bakım, kira ve abonelik sözleşmelerinin dönem yenilemelerini takip eder, yasal endeksle yeni tutarı hesaplayıp fatura taslağı üretir.",
    "release": "Faz 1",
    "dep": "Gerektirir: 01.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.03",
    "subfolderTitle": "Akıllı Teklif, Gerçek Kâr Kontrolü & Sözleşme Yenileme"
  },
  {
    "code": "01.04.01",
    "title": "Dinamik RFM Segmentasyonu, Çok Kanallı Kampanya & 6563 İYS İzin/Ret Yönetimi",
    "desc": "Sipariş sıklığı ve kârlılığa göre canlı müşteri segmentleri oluşturur; 6563 ETK / İYS izin-ret senkronizasyonu (3 iş günü ret işleme takibi) ile kampanya yürütüp ROI ölçer.",
    "release": "Faz 2",
    "dep": "Gerektirir: 01.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "01",
    "domainTitle": "CRM, SATIŞ, AKILLI TEKLİF & PAZARLAMA",
    "subfolderCode": "01.04",
    "subfolderTitle": "Pazarlama Otomasyonu & İYS Uyumu"
  },
  {
    "code": "02.01.01",
    "title": "Satış Siparişi, Rezervasyon, Kısmi Sevkiyat, İade & Konsinye",
    "desc": "Satır-miktar bağlantı grafiğiyle kısmi sevk, çoklu irsaliye birleştirme, satış iade/değişim ve bayideki konsinye stokları eksiksiz izler.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.01",
    "subfolderTitle": "Satış Siparişi & Fiyatlandırma"
  },
  {
    "code": "02.01.02",
    "title": "Gelişmiş Fiyat & İskonto Matrisi (Bayi, Miktar, Tarih, Döviz, Kampanya)",
    "desc": "Müşteri grubuna, alım adedine, ödeme vadesine ve geçerlilik tarihine göre çok kademeli fiyat/iskonto kuralları uygular.",
    "release": "Faz 1",
    "dep": "Gerektirir: 02.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.01",
    "subfolderTitle": "Satış Siparişi & Fiyatlandırma"
  },
  {
    "code": "02.02.01",
    "title": "Çoklu Depo, Varyant/Birim, FIFO/Ortalama Maliyet & Kritik Stok/Reorder",
    "desc": "Merkez/şube/transfer depoları, renk-beden varyantları, koli-adet çevrimi, Hub-otoriteli FIFO/ortalama + yerine koyma maliyeti ve kritik stok yeniden sipariş uyarısı.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.02",
    "subfolderTitle": "Stok & Depo Yönetimi (WMS)"
  },
  {
    "code": "02.02.02",
    "title": "Barkod / QR / GS1 Etiket & Mobil El Terminali Toplama/Sayım",
    "desc": "Telefon veya el terminaliyle çevrimdışı dâhil hızlı mal kabul, sipariş toplama, sevkiyat ve dönemsel sayım farkı yönetimi.",
    "release": "Faz 1",
    "dep": "Gerektirir: 02.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.02",
    "subfolderTitle": "Stok & Depo Yönetimi (WMS)"
  },
  {
    "code": "02.02.03",
    "title": "Lot / Seri Numarası, Son Kullanma Tarihi (SKT) & FEFO Çıkış Kuralı",
    "desc": "Parti/seri numarası izler; son kullanma tarihi en yakın lotun önce sevk edilmesini (FEFO) ve ileri/geri izlenebilirliği sağlar.",
    "release": "Faz 1",
    "dep": "Gerektirir: 02.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.02",
    "subfolderTitle": "Stok & Depo Yönetimi (WMS)"
  },
  {
    "code": "02.02.04",
    "title": "Raf / Koridor / Hücre Lokasyon Yönetimi & Dalga (Wave) Toplama",
    "desc": "Ürünlerin raf gözlerini yönetir, depocuya en kısa yürüme rotasıyla toplu sipariş toplama listesi çıkarır.",
    "release": "Faz 2",
    "dep": "Gerektirir: 02.02.02",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.02",
    "subfolderTitle": "Stok & Depo Yönetimi (WMS)"
  },
  {
    "code": "02.03.01",
    "title": "Satınalma Talebi, 3 Yönlü Eşleştirme & Tedarikçi Performans Puanlaması",
    "desc": "Talep→Sipariş→Mal Kabul akışında Sipariş–İrsaliye–Fatura 3 yönlü eşleştirme yapar ve tedarikçilerin termin/kalite/fiyat sapmasını puanlar.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.03",
    "subfolderTitle": "Satınalma & İthalat Maliyet Dağıtımı"
  },
  {
    "code": "02.03.02",
    "title": "İthalat Dosyası & Maliyet Dağıtımı (Landed Cost)",
    "desc": "Gümrük vergisi, navlun, sigorta, ardiye ve müşavirlik masraflarını ağırlık/tutar/hacim anahtarıyla ithal ürünlerin birim maliyetine dağıtır.",
    "release": "Faz 2",
    "dep": "Gerektirir: 02.03.01 + 02.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.03",
    "subfolderTitle": "Satınalma & İthalat Maliyet Dağıtımı"
  },
  {
    "code": "02.04.01",
    "title": "Sevkiyat Planlama, Yükleme Emri, Araç Doluluk & Rota Optimizasyonu",
    "desc": "Günlük siparişleri bölge ve araç tonajına göre yükleme planına ve verimli dağıtım sırasına dönüştürür.",
    "release": "Faz 2",
    "dep": "Gerektirir: 02.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.04",
    "subfolderTitle": "Lojistik, Sevkiyat & Dış Ticaret Evrakları"
  },
  {
    "code": "02.04.02",
    "title": "Kargo Firmaları Entegrasyon Adaptörü (Barkod & Teslimat Takibi)",
    "desc": "Anlaşmalı kargolara tek tıkla gönderi açar, kargo barkodu basar ve teslimat durumunu müşteriye otomatik bildirir.",
    "release": "Faz 1",
    "dep": "Gerektirir: 02.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.04",
    "subfolderTitle": "Lojistik, Sevkiyat & Dış Ticaret Evrakları"
  },
  {
    "code": "02.04.03",
    "title": "Kendi Araç Filosuyla Dağıtım & Mobil Teslimat Kanıtı (İmza + Foto + GPS)",
    "desc": "Şoför mobil ekranından teslimat anında alıcı imzası, koli fotoğrafı ve konum kaydederek teslimat uyuşmazlıklarını azaltır.",
    "release": "Faz 2",
    "dep": "Gerektirir: 02.04.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.04",
    "subfolderTitle": "Lojistik, Sevkiyat & Dış Ticaret Evrakları"
  },
  {
    "code": "02.04.04",
    "title": "İthalat / İhracat Evrak Seti (Proforma, Çeki Listesi, ATR, Menşe, GÇB)",
    "desc": "Çok dilli ihracat evraklarını ve GÇB kapanış tarihlerini fatura ve KDV iadesiyle bağlı yönetir.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "02",
    "domainTitle": "TİCARİ OPERASYON: SİPARİŞ, STOK/WMS, SATINALMA & LOJİSTİK",
    "subfolderCode": "02.04",
    "subfolderTitle": "Lojistik, Sevkiyat & Dış Ticaret Evrakları"
  },
  {
    "code": "03.01.01",
    "title": "Tüm Fatura Tipleri (Tevkifat/İstisna/ÖTV) & Kur/Vade Farkı Faturası",
    "desc": "VUK 573/589 (2026 0 TL bilanço e-Arşiv kuralı) ve VUK m.231/5 (7 gün / dönem taşma kontrolü) uyumlu fatura ve otomatik kur/vade farkı hesabı.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.01",
    "subfolderTitle": "Faturalama, GİB e-Belge Merkezi & Dijital Mutabakat"
  },
  {
    "code": "03.01.02",
    "title": "GİB e-Fatura, e-Arşiv, e-İrsaliye, e-SMM, e-Müstahsil & 8 Gün Ticari SLA",
    "desc": "16 haneli UBL-TR (F012026000000142) entegratör adaptörü, gelen ticari e-faturalarda 8 günlük kabul/ret SLA alarmı ve e-Arşiv iptal/rapor takibi.",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.01.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.01",
    "subfolderTitle": "Faturalama, GİB e-Belge Merkezi & Dijital Mutabakat"
  },
  {
    "code": "03.01.04",
    "title": "Mobil / WhatsApp Fiş, Alış Faturası & Personel Masraf OCR",
    "desc": "Fiş/fatura fotoğrafından VKN, tarih, KDV ve tutarı okuyup pHash + mükerrerlik kontrolüyle onay bekleyen taslak oluşturur (ortak OCR kontör havuzu).",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.01.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.01",
    "subfolderTitle": "Faturalama, GİB e-Belge Merkezi & Dijital Mutabakat"
  },
  {
    "code": "03.01.05",
    "title": "Tek Tıkla Dijital Cari Bakiye & e-Belge Satır Mutabakatı",
    "desc": "VUK 565 sonrası güncel cari bakiye ve fatura mutabakatı: Write-OTP doğrulamalı 'Mutabıkım / Fark Var + Ekstre Yükle' akışı ve arşiv kaydı.",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.01",
    "subfolderTitle": "Faturalama, GİB e-Belge Merkezi & Dijital Mutabakat"
  },
  {
    "code": "03.02.01",
    "title": "Çoklu Döviz Cari Hesap, Kasa, Banka & Dinamik Risk Limiti Blokajı",
    "desc": "TRY/USD/EUR cari ekstre, yaşlandırma ve (Açık Hesap + Kendi Çeki + Ciro Çeki − Teminat Mektubu) formüllü otomatik sipariş/sevkiyat risk blokajı.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.02",
    "title": "Görsel Çek / Senet Portföyü, Ciro Zinciri & Keşideci Toplam Riski",
    "desc": "Giriş, ciro, tahsil, teminat ve karşılıksız bordro döngüsü; farklı müşterilerden ciro gelen aynı keşideciye ait toplam risk yoğunlaşmasını izler.",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.03",
    "title": "Banka Entegrasyonu (6493 Uyumlu H2H/YÖS) & Akıllı Fatura Eşleştirme",
    "desc": "Ekran kazıma yapmadan doğrudan banka API veya TCMB lisanslı YÖS (HBHS) adaptörüyle salt-okunur ekstre çeker, parçalı/toplu EFT’leri faturalarla eşleştirir.",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.04",
    "title": "Sanal POS & Tek Tık Linkle/QR Online Tahsilat (PCI-DSS SAQ-A)",
    "desc": "KORVEN fon tutmadan müşterinin kendi Sanal POS/lisanslı ödeme kuruluşuna yönlendirir; ödeme onaylandığı an cari kapanır ve yevmiye taslağı/fişi oluşur.",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.05",
    "title": "What-If Nakit Akışı Simülatörü (Kur, Vade & Gecikme Stres Testi)",
    "desc": "30–180 günlük çek, maaş, vergi ve alacak takviminde kur artışı veya tahsilat gecikmesi senaryolarıyla nakit açığı gününü önceden gösterir.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.06",
    "title": "Kiracı-İçi Ödeme Davranışı Analizi & Resmi Findeks / KKB API Adaptörü",
    "desc": "Şirketin kendi tahsilat geçmişinden ortalama gecikme profilini çıkarır ve opsiyonel olarak resmi Findeks/KKB sorgu adaptörüyle risk kontrolü yapar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.02.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.07",
    "title": "Hazine Yönetimi: Kredi, Leasing, Teminat Mektubu, Mevduat/Repo & Hedge",
    "desc": "Kredi/leasing taksitleri, faiz/BSMV, teminat mektubu komisyonları ile atıl nakdin mevduat/repo/fon/döviz getirilerini ve vade dönüşlerini izler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.08",
    "title": "Departman / Proje Bütçe Planlama & Gerçekleşen Sapma Kontrolü",
    "desc": "Yıllık bütçeyi canlı harcamalarla kıyaslar; aşım yaklaşan kalemlerde satınalma aşamasında uyarı veya onay kilidi uygular.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.09",
    "title": "Alacak Kurtarma: Self-Servis Taksitlendirme & Avukat İcra Ön Hazırlık Dosyası",
    "desc": "Geciken müşteriye onaylı vade farkıyla portal taksitlendirme sunar; tahsil edilemeyen alacakta imzalı teklif, e-fatura, teslimat ve mutabakatı avukat paketinde derler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.02.10",
    "title": "Lisanslı Banka / Faktoring & BaaS/MFKS Teknik API Bağlayıcısı",
    "desc": "KORVEN finansman veya aracılık yapmaz; müşterinin onayıyla onaylı e-Fatura/çek verisini BDDK lisanslı banka/faktoring kuruluşlarına güvenli teknik API ile iletir.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.02.05",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.02",
    "subfolderTitle": "Finans, Nakit Akışı, Çek/Senet & Hazine Yönetimi"
  },
  {
    "code": "03.03.01",
    "title": "TDHP Çift Taraflı Yevmiye, Mizan/Bilanço, Dönem Kilidi & Vergi Hazırlığı",
    "desc": "Otomatik yevmiye, ters kayıt, dönem kilidi, SMM/kur değerleme kapanış fişleri ile KDV1, 7491 KDV-2 (ödeme-indirim kontrolü), MUHSGK, GEKAP ve Geçici/Asgari Kurumlar hazırlığı.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.03.02",
    "title": "e-Defter & GİB Berat Entegratör Adaptörü + İkincil Kopya Takibi",
    "desc": "1 Ocak 2025 bilanço zorunluluğuna uyumlu; onaylı özel entegratör üzerinden Aylık/3 Aylık berat (Gelir: 4. ayın 10’u / Kurumlar: 14’ü) ve GİB İkincil Kopya kontrolü.",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.03.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.03.03",
    "title": "Güncel SGK Teşvikleri & KDV İade Taslak Hazırlık Radarı (SMMM/YMM)",
    "desc": "Tarihe duyarlı yürürlükteki SGK teşviklerini (5510, 6111, 14857, 5746 vb.) ve KDV iadesi listelerini SMMM/yetkili YMM (3568 m.12) tasdikine hazır taslak olarak derler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.03.04",
    "title": "Vergi İnceleme Ön Kontrol & Mali Risk Uyarı Radarı (Gece Taraması)",
    "desc": "Her gece 100 Kasa/131 Ortaklar adat sinyali, 7 gün e-fatura süresi, eksi stok ve irsaliye-fatura tarih tutarsızlığını tarayıp mali müşavir kontrolüne sunar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.03.05",
    "title": "Masraf / Maliyet Merkezleri & Dağıtım Anahtarları",
    "desc": "Genel giderleri şube, proje, departman veya ürün gruplarına tanımlı anahtarlarla dağıtarak gerçek bölüm kârlılığını çıkarır.",
    "release": "Faz 1",
    "dep": "Gerektirir: 03.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.03.06",
    "title": "Duran Varlıklar, Amortisman, VUK Mük. 298/Ç & Koşullu Enflasyon Düzeltmesi",
    "desc": "Normal/azalan amortisman, 2025–2027 VUK Geçici m.37 uyumlu VUK Mük. 298/Ç yeniden değerleme ve kuyumcu/TMS 29 enflasyon düzeltmesi hazırlığı.",
    "release": "Faz 2",
    "dep": "Gerektirir: 03.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.03.07",
    "title": "Ücretsiz Mali Müşavir (SMMM) Canlı Çalışma Alanı & Büro Paneli",
    "desc": "Mali müşavire ücretsiz çoklu mükellef erişimi, eksik belge bayrağı ve Luca/Zirve fiş dışa aktarımı sunar (3568 uyumlu — ticari komisyon içermez).",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.03.08",
    "title": "VUK + IFRS / UFRS Paralel Defter & Çoklu Ülke/Dil Mali Raporlama",
    "desc": "Uluslararası ortaklı/şubeli kurumlar için yerel vergi defteri (TDHP) ile IFRS/UFRS raporlamasını aynı kayıttan paralel üretir.",
    "release": "Faz 3",
    "dep": "Gerektirir: 03.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.03",
    "subfolderTitle": "Genel Muhasebe (TDHP), Vergi Hazırlığı & SMMM İş Birliği"
  },
  {
    "code": "03.04.01",
    "title": "Self-Servis Veri Göçü (Logo/Mikro/Netsis/Excel/Vergi Levhası) & Mizan Kanıtı",
    "desc": "Karakter temizliği, bulanık mükerrer cari birleştirme ve canlıya geçiş öncesi eski sistem ↔ KORVEN %100 mizan eşitlik doğrulama raporu.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.04",
    "subfolderTitle": "Hızlı Veri Göçü & Gölge Modu (Shadow Run)"
  },
  {
    "code": "03.04.02",
    "title": "Gölge Modu (Shadow Run — Eski ERP Kapanmadan 30 Gün Paralel İkiz)",
    "desc": "Mevcut ERP kapatılmadan salt-okunur GİB/banka aynasıyla 30 gün paralel çalışır; kurulum bedeli 12 ay aboneliğe geçişte %100 mahsup edilir.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "03",
    "domainTitle": "FATURALAMA, FİNANS, HAZİNE & MUHASEBE (GÜNCEL TÜRKİYE MEVZUATI)",
    "subfolderCode": "03.04",
    "subfolderTitle": "Hızlı Veri Göçü & Gölge Modu (Shadow Run)"
  },
  {
    "code": "04.01.01",
    "title": "Müşteri Self-Servis Portalı (Canlı Ekstre, e-Fatura PDF, Online Ödeme)",
    "desc": "Müşteri muhasebeyi aramadan ekstresini ve faturalarını indirir, sipariş durumunu izler ve kredi kartıyla tek tıkla ödeme yapar.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.01",
    "subfolderTitle": "Şifresiz (Magic-Link + Write-OTP) Dış Paydaş Portalları"
  },
  {
    "code": "04.01.02",
    "title": "B2B Bayi Sipariş Portalı (Özel Fiyat, Kampanya, Kredi Limiti, Hızlı Sipariş)",
    "desc": "Bayiler 7/24 kendi fiyat/iskontolarını görerek kredi limitleri dahilinde doğrudan ERP’ye düşen toplu sipariş verir.",
    "release": "Faz 1",
    "dep": "Gerektirir: 04.01.01 + 02.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.01",
    "subfolderTitle": "Şifresiz (Magic-Link + Write-OTP) Dış Paydaş Portalları"
  },
  {
    "code": "04.01.03",
    "title": "Tedarikçi Self-Servis & Şifresiz İhale/Teklif Toplama Portalı (RFQ)",
    "desc": "Çoklu tedarikçiye teklif linki yollar; Fiyat + Vade + Teslim Süresi + Performans matrisinde kıyaslayıp sipariş onayı ve ödeme takibini yürütür.",
    "release": "Faz 2",
    "dep": "Gerektirir: 02.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.01",
    "subfolderTitle": "Şifresiz (Magic-Link + Write-OTP) Dış Paydaş Portalları"
  },
  {
    "code": "04.02.01",
    "title": "Çok Kanallı Destek Masası (Müşteri & İç IT/İdari Ticket, SLA, Bilgi Tabanı)",
    "desc": "Müşteri şikâyetlerini ve şirket içi IT/idari talepleri SLA sayaçlarıyla takip eder; ilgili müşteri/demirbaş geçmişini aynı ekranda açar.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.02",
    "subfolderTitle": "Destek Masası (Müşteri + İç IT) & Saha Servis"
  },
  {
    "code": "04.02.02",
    "title": "Saha Servis, Teknisyen Randevu/Rota, Mobil Kapanış & Yedek Parça",
    "desc": "Teknisyene iş emri atar; araç stoğundan yedek parça düşer, müşteri imzasını mobilde alıp anında servis faturasına dönüştürür.",
    "release": "Faz 2",
    "dep": "Gerektirir: 04.02.01 + 02.02.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.02",
    "subfolderTitle": "Destek Masası (Müşteri + İç IT) & Saha Servis"
  },
  {
    "code": "04.02.03",
    "title": "Seri No Garanti, Bakım Sözleşmesi & Arıza / RMA Yönetimi",
    "desc": "Satılan cihazın seri numarasından garanti bitişini, geçmiş arızalarını ve periyodik bakım haklarını otomatik denetler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 02.02.03",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.02",
    "subfolderTitle": "Destek Masası (Müşteri + İç IT) & Saha Servis"
  },
  {
    "code": "04.03.01",
    "title": "Offline-First Hızlı Kasa & VUK 507 (GMÖEBYS) Android POS / SoftPOS",
    "desc": "İnternet kesintisinde yerel kuyrukla satış, çoklu ödeme, vardiya Z-raporu ve donanım kutusu gerektirmeyen bulut/Android POS (VUK 507/598) entegrasyonu.",
    "release": "Faz 1",
    "dep": "Gerektirir: 02.02.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.03",
    "subfolderTitle": "Perakende / Mağaza POS & VUK 507 / ÖKC"
  },
  {
    "code": "04.03.02",
    "title": "Klasik Donanım Yeni Nesil ÖKC (GMP3/TSM) Yerel Kasa Köprüsü",
    "desc": "Mevcut fiziki YN-ÖKC cihazlarına kasa PC köprüsü veya x86 Korven Kutu üzerinden tutar aktararak hatalı tuşlamayı önler.",
    "release": "Faz 1",
    "dep": "Gerektirir: 04.03.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.03",
    "subfolderTitle": "Perakende / Mağaza POS & VUK 507 / ÖKC"
  },
  {
    "code": "04.03.03",
    "title": "Mağaza Kampanyaları, Sadakat Puanı & Hediye Çeki (Hub-Otoriteli)",
    "desc": "'3 al 2 öde', sepet indirimi, puan kazanma/harcama ve hediye çeki kuralları (çifte harcamayı önlemek için puan/çek harcaması çevrimiçi Hub doğrulamalıdır).",
    "release": "Faz 2",
    "dep": "Gerektirir: 04.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.03",
    "subfolderTitle": "Perakende / Mağaza POS & VUK 507 / ÖKC"
  },
  {
    "code": "04.04.01",
    "title": "Pazaryeri Merkezi (Trendyol/HB/N11/Amazon TR/Shopify), e-Arşiv & 6502 İade SLA",
    "desc": "Sipariş toplama, stok/fiyat ve son 30 gün en düşük indirimli fiyat kaydı, toplu kargo/e-Arşiv, komisyon mutabakatı ve 6502 (2026) 14+10+14 gün cayma/iade SLA takibi.",
    "release": "Faz 1",
    "dep": "Gerektirir: 02.02.01 + 03.01.02",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "04",
    "domainTitle": "PORTALLAR, PERAKENDE POS, E-TİCARET & DESTEK/SERVİS",
    "subfolderCode": "04.04",
    "subfolderTitle": "Çok Kanallı E-Ticaret & Pazaryeri Merkezi"
  },
  {
    "code": "05.01.01",
    "title": "Çok Seviyeli BOM, Rota, Üretim İş Emirleri, Hammadde Çıkışı & Fire/Hurda",
    "desc": "Ürün ağaçları, versiyonlar, operasyon rotaları, iş emri bazlı hammadde tüketimi, fire/hurda ve mamul girişi.",
    "release": "Faz 1",
    "dep": "Gerektirir: 02.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.01",
    "subfolderTitle": "Üretim & İmalat (MRP / MES)"
  },
  {
    "code": "05.01.02",
    "title": "MRP (Malzeme İhtiyaç Planlaması) & Makine/İş Gücü Kapasite Çizelgeleme",
    "desc": "Açık siparişlere göre hammadde alım takvimini hesaplar ve iş merkezi/hat darboğazlarını önceden gösterir.",
    "release": "Faz 2",
    "dep": "Gerektirir: 05.01.01 + 02.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.01",
    "subfolderTitle": "Üretim & İmalat (MRP / MES)"
  },
  {
    "code": "05.01.03",
    "title": "Fason Üretim Yönetimi (Fasoncu Deposu, Gönderim, Kabul & İşçilik Faturası)",
    "desc": "Fasoncuya gönderilen hammaddeleri ayrı fason deposunda izler, dönen mamulden tüketimi düşüp işçilik faturasını eşler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 05.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.01",
    "subfolderTitle": "Üretim & İmalat (MRP / MES)"
  },
  {
    "code": "05.01.04",
    "title": "Gerçekleşen Üretim Maliyeti & Standart Maliyet Sapma Analizi",
    "desc": "Planlanan hammadde, işçilik ve genel üretim giderini fiili tüketimle kıyaslayarak parti bazında gerçek maliyet çıkarır.",
    "release": "Faz 2",
    "dep": "Gerektirir: 05.01.01 + 03.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.01",
    "subfolderTitle": "Üretim & İmalat (MRP / MES)"
  },
  {
    "code": "05.01.05",
    "title": "İleri / Geri Üretim Lot İzlenebilirliği (Geri Çağırma Zinciri)",
    "desc": "Hatalı hammadde lotunun hangi iş emirlerinde kullanıldığını ve hangi müşterilere sevk edildiğini saniyeler içinde listeler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 05.01.01 + 02.02.03",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.01",
    "subfolderTitle": "Üretim & İmalat (MRP / MES)"
  },
  {
    "code": "05.02.01",
    "title": "Giriş/Proses/Son Kalite Kontrol, Karantina, NCR/DÖF & Kalibrasyon",
    "desc": "Numune ve ölçüm kabul/ret kuralları, karantina deposu, uygunsuzluk kök neden takibi ve ölçüm cihazı kalibrasyon takvimi.",
    "release": "Faz 2",
    "dep": "Gerektirir: 02.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.02",
    "subfolderTitle": "Kalite Kontrol & Endüstriyel Bakım"
  },
  {
    "code": "05.02.02",
    "title": "Periyodik, Arızi & Kestirimci Makine Bakım Planları & Yedek Parça",
    "desc": "Çalışma saati veya takvime göre bakım iş emri açar; duruş sürelerini ve bakım maliyetlerini makine bazında ölçer.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.02",
    "subfolderTitle": "Kalite Kontrol & Endüstriyel Bakım"
  },
  {
    "code": "05.03.01",
    "title": "Proje WBS, Gantt, Adam-Saat Faturalama & Proje Bütçe-Gerçekleşen",
    "desc": "İş kırılımı, kaynak doluluğu, harcanan saat ve masrafların tek tıkla faturalanması ile canlı proje kârlılık takibi.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.03",
    "subfolderTitle": "Proje, İnşaat & Taahhüt Yönetimi"
  },
  {
    "code": "05.03.02",
    "title": "İnşaat / Taahhüt Hakediş, Taşeron, Teminat Kesintisi & Şantiye Deposu",
    "desc": "Poz/metraj bazlı işveren ve taşeron hakedişleri, avans mahsubu, nakit teminat kesintisi, şantiye deposu ve günlük şantiye raporu.",
    "release": "Faz 2",
    "dep": "Gerektirir: 05.03.01 + 03.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.03",
    "subfolderTitle": "Proje, İnşaat & Taahhüt Yönetimi"
  },
  {
    "code": "05.04.01",
    "title": "HoReCa Paketi (Restoran/Kafe Masa, QR Menü, KDS, Porsiyon Reçete & Yemek Platformları)",
    "desc": "Salon/masa yönetimi, mutfak ekranı, tabak bazlı reçete/fire maliyeti ve Yemeksepeti/Getir/Trendyol Go entegrasyonu.",
    "release": "Faz 3",
    "dep": "Gerektirir: 04.03.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.04",
    "subfolderTitle": "Dikey Sektör Yapılandırma Paketleri [Faz 3 — Yol Haritası Ön Talebi]"
  },
  {
    "code": "05.05.01",
    "title": "Randevu & Profesyonel Hizmet Paketi (Uzman/Oda Takvimi, SMS Teyit & Seans Kredisi)",
    "desc": "Danışmanlık, güzellik, spor ve eğitim kurumları için çoklu uzman/oda randevu, otomatik hatırlatma ve seans/paket takibi (Tıbbi HBYS/e-Nabız kapsam dışıdır).",
    "release": "Faz 3",
    "dep": "Opsiyonel",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.04",
    "subfolderTitle": "Dikey Sektör Yapılandırma Paketleri [Faz 3 — Yol Haritası Ön Talebi]"
  },
  {
    "code": "05.06.01",
    "title": "Konaklama, Emlak & Mülk/Site Kiralama Paketi (Konaklama Vergisi & TÜFE)",
    "desc": "Oda/mülk doluluk ve dinamik fiyat takvimi, otomatik kira/aidat tahakkuku, yasal TÜFE artışı, depozito tutanağı ve Konaklama Vergisi uyumu.",
    "release": "Faz 3",
    "dep": "Gerektirir: 03.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.04",
    "subfolderTitle": "Dikey Sektör Yapılandırma Paketleri [Faz 3 — Yol Haritası Ön Talebi]"
  },
  {
    "code": "05.07.01",
    "title": "Tarım, Hayvancılık, Kooperatif & Toplu e-Müstahsil Paketi",
    "desc": "Tarla/parsel/sürü maliyeti, rekolte takibi, üretici cari hesabı, stopaj/borsa kesintili toplu e-Müstahsil ve kasa/soğuk hava emaneti.",
    "release": "Faz 3",
    "dep": "Gerektirir: 03.01.02",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.04",
    "subfolderTitle": "Dikey Sektör Yapılandırma Paketleri [Faz 3 — Yol Haritası Ön Talebi]"
  },
  {
    "code": "05.08.01",
    "title": "Oto Servis, Ekspertiz & Araç/İş Makinesi Kiralama Paketi",
    "desc": "Plaka/şasi kabul, 360° hasar fotoğrafı, parça/işçilik servis iş emri ve saatlik/günlük/aylık araç-ekipman kiralama sözleşmesi.",
    "release": "Faz 3",
    "dep": "Gerektirir: 02.02.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "05",
    "domainTitle": "SEKTÖREL DERİNLEŞME (ÜRETİM, KALİTE, PROJE & DİKEY ŞABLONLAR)",
    "subfolderCode": "05.04",
    "subfolderTitle": "Dikey Sektör Yapılandırma Paketleri [Faz 3 — Yol Haritası Ön Talebi]"
  },
  {
    "code": "06.01.01",
    "title": "EDYS Dijital Arşiv, Sürüm, Tam Metin OCR & Sözleşme/Ruhsat Bitiş Alarmları",
    "desc": "Taranmış belgelerde tam metin arama, sürüm geçmişi ve sözleşme/ruhsat/vekalet/marka/sigorta bitişine 60/30/7 gün kala otomatik yenileme görevi.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.01",
    "subfolderTitle": "EDYS — Kurumsal Doküman, Sözleşme & Dijital Arşiv"
  },
  {
    "code": "06.01.02",
    "title": "e-İmza & KEP (Kayıtlı Elektronik Posta) Entegrasyon Adaptörü",
    "desc": "Sözleşme, bordro bildirimi ve resmi ihtarların yasal geçerli e-İmza/KEP üzerinden gönderimi ve delil arşivlemesi.",
    "release": "Faz 2",
    "dep": "Gerektirir: 06.01.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.01",
    "subfolderTitle": "EDYS — Kurumsal Doküman, Sözleşme & Dijital Arşiv"
  },
  {
    "code": "06.02.01",
    "title": "Kanban / Liste Görev Yönetimi & Toplantı Kararı → Aksiyon Takibi",
    "desc": "Departman/proje görevleri, okundu takipli şirket duyuruları ve toplantı kararlarının sorumlu/terminle tek tıkta göreve dönüşmesi.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.02",
    "subfolderTitle": "Görev Yönetimi & Kurumsal Wiki / SOP Merkezi"
  },
  {
    "code": "06.02.02",
    "title": "Kurumsal Wiki & SOP (Standart İş Prosedürleri — AI Bilgi Kaynağı)",
    "desc": "Şirket yönetmeliklerini ve iş yapış kılavuzlarını tek yerde toplar; Korven AI açıkken bu onaylı SOP’lardan kaynak göstererek yanıt üretir.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.02",
    "subfolderTitle": "Görev Yönetimi & Kurumsal Wiki / SOP Merkezi"
  },
  {
    "code": "06.03.01",
    "title": "Şirket / Departman / Kişi OKR Ağacı & Canlı Veri Bağlantısı",
    "desc": "Ciro, kâr marjı, tahsilat hızı ve fire hedeflerinin ilerleme yüzdesini canlı sistem verilerinden otomatik hesaplar.",
    "release": "Faz 3",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.03",
    "subfolderTitle": "OKR, KPI & Strateji Merkezi"
  },
  {
    "code": "06.04.01",
    "title": "Demirbaş & IT Envanteri, QR Etiket & Tek Tık Dijital Zimmet Teslim/İade",
    "desc": "Laptop, telefon ve ekipmanları QR ile izler; İK işe giriş/çıkışta dijital imzalı zimmet formu ve muhasebe duran varlık bağlantısı kurar.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.04",
    "subfolderTitle": "Varlık, Demirbaş, Dijital Zimmet & Şirket Araç Filosu"
  },
  {
    "code": "06.04.02",
    "title": "Şirket Araç Filosu (Kasko, Trafik, Muayene, Bakım, HGS/OGS, Yakıt, Ceza)",
    "desc": "Araçların tüm yasal sürelerini, KM/yakıt tüketimini, trafik cezalarını ve sürücü zimmetlerini tek ekranda yönetir.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.04",
    "subfolderTitle": "Varlık, Demirbaş, Dijital Zimmet & Şirket Araç Filosu"
  },
  {
    "code": "06.05.01",
    "title": "İSG Yönetimi, KKD Zimmet, Ramak Kala & İSG Blokajlı QR Ziyaretçi/Taşeron Nizamiye",
    "desc": "Sağlık raporu/eğitim süresi dolan personeli ve İSG belgesi eksik taşeronu uyarır/girişte bloklar; ziyaretçi QR davetiye ve KVKK aydınlatmasını yönetir.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.05",
    "subfolderTitle": "GRC — İSG, ISO Kalite, Risk & AB SKDM (KVKK Araçları 11.03’tedir)"
  },
  {
    "code": "06.05.02",
    "title": "ISO 9001 / 27001 İç Denetim Listeleri, Bulgular & Kurumsal Risk Matrisi",
    "desc": "İç denetim planlarını, uygunsuzluk bulgularını, düzeltici faaliyetleri ve risk matrisini izlenebilir kayıtlarla yönetir.",
    "release": "Faz 3",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.05",
    "subfolderTitle": "GRC — İSG, ISO Kalite, Risk & AB SKDM (KVKK Araçları 11.03’tedir)"
  },
  {
    "code": "06.05.03",
    "title": "AB Karbon Sınır Vergisi (SKDM / CBAM) & Ürün Karbon Ayak İzi Raporu",
    "desc": "BOM, enerji faturaları/sayaçları ve ihracat kayıtlarından ürün başına gömülü emisyon taslak raporu üretir (resmi doğrulama akredite kuruluşa aittir).",
    "release": "Faz 3",
    "dep": "Gerektirir: 05.01.01 + 03.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.05",
    "subfolderTitle": "GRC — İSG, ISO Kalite, Risk & AB SKDM (KVKK Araçları 11.03’tedir)"
  },
  {
    "code": "06.06.01",
    "title": "Personel Özlük Dosyası, Çalışan Self-Servis & 5 Dakikada Devir-Teslim Paketi",
    "desc": "Dijital özlük, mobil izin/avans/bordro görüntüleme ve ayrılan personelin tüm açık fırsat/görev/zimmetlerini tek tıkla yeni çalışana devretme.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.06",
    "subfolderTitle": "İnsan Kaynakları, Puantaj & Türkiye Bordro"
  },
  {
    "code": "06.06.02",
    "title": "İzin, Vardiya Planlama, Fazla Mesai & Kart/QR PDKS Puantajı",
    "desc": "Çok vardiyalı çalışma planları, yıllık/mazeret izin hak edişleri ve KVKK uyumlu kartlı/QR PDKS verisiyle otomatik puantaj.",
    "release": "Faz 1",
    "dep": "Gerektirir: 06.06.01",
    "price": "Pakete Dahil",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.06",
    "subfolderTitle": "İnsan Kaynakları, Puantaj & Türkiye Bordro"
  },
  {
    "code": "06.06.03",
    "title": "İşe Alım (ATS), Mülakat & İşe Giriş/Çıkış Otomatik Kontrol Listeleri",
    "desc": "Aday havuzu ve mülakat takibi; işe alım onayında IT, İSG ve muhasebeye otomatik görevler açar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 06.06.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.06",
    "subfolderTitle": "İnsan Kaynakları, Puantaj & Türkiye Bordro"
  },
  {
    "code": "06.06.04",
    "title": "Türkiye Resmi Bordro, SGK, BES, Teşvik & Kıdem/İhbar Karşılığı",
    "desc": "Güncel vergi dilimleri, asgari ücret istisnası, yürürlükteki SGK teşvikleri ve BES ile bordro, banka ödeme listesi ve mahsup fişi üretir (nihai onay işveren/SMMM’ye aittir).",
    "release": "Faz 3",
    "dep": "Gerektirir: 06.06.02 + 03.03.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.06",
    "subfolderTitle": "İnsan Kaynakları, Puantaj & Türkiye Bordro"
  },
  {
    "code": "06.07.01",
    "title": "Seyahat Onayı, İş Avansı, Harcırah Limitleri & Personel Masraf Akışı",
    "desc": "Unvana/şehre göre konaklama ve yemek limitlerini denetler; ortak OCR motorundan (`03.01.04`) gelen onaylı masrafları personel carisine işler.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.07",
    "subfolderTitle": "Seyahat, İş Avansı & Harcırah Politikaları"
  },
  {
    "code": "06.08.01",
    "title": "Kurumsal Dava & Arabuluculuk Dosyası Takibi (Muhasebe Karşılığı Bağlı)",
    "desc": "İşçi ve ticari davaları, duruşma takvimini ve dış avukat ücretlerini takip eder; riskli davalar için muhasebe karşılık fişi önerir.",
    "release": "Faz 3",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.08",
    "subfolderTitle": "Kurumsal Hukuk, Dava & Yönetim Kurulu İşleri"
  },
  {
    "code": "06.08.02",
    "title": "Genel Kurul, Yönetim Kurulu Karar Defteri & İmza Sirküleri Onay Eşlemesi",
    "desc": "Resmi karar defterlerini ve temsil/ilzam limitlerini arşivler; imza sirküleri tutar sınırlarını doğrudan `00.04.01` onay matrisine bağlar.",
    "release": "Faz 3",
    "dep": "Gerektirir: 00.04.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "06",
    "domainTitle": "KURUMSAL OPERASYON SİSTEMLERİ (BUSINESS OS)",
    "subfolderCode": "06.08",
    "subfolderTitle": "Kurumsal Hukuk, Dava & Yönetim Kurulu İşleri"
  },
  {
    "code": "07.01.01",
    "title": "Ekran & Yetki Farkında Canlı AI Asistan + Doğal Dille Rapor/Grafik Sorgulama",
    "desc": "Açık kaydı ve yetkinizi bilir; soruları yanıtlar, doğal dille anlık tablo/grafik üretir ve tüm yazma işlemlerini yalnızca onaylı taslak kartıyla sunar.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.01",
    "subfolderTitle": "Bağlamsal Asistan, Sesli Taslak & AI Ekran Tasarımcısı"
  },
  {
    "code": "07.01.02",
    "title": "Sesli Taslak Üretimi (Voice-to-Action — Oturumlu Uygulama İçi) & Çok Dilli Çeviri",
    "desc": "KORVEN Mobil/Web içinde konuşarak taslak teklif/tahsilat/görev üretir (ses kimlik doğrulama/onay aracı değildir); yabancı müşterilere akıcı metin hazırlar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 07.01.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.01",
    "subfolderTitle": "Bağlamsal Asistan, Sesli Taslak & AI Ekran Tasarımcısı"
  },
  {
    "code": "07.01.03",
    "title": "AI ile Konuşarak Özel Ekran & İş Akışı Tasarlama",
    "desc": "Düz Türkçe tarif edilen sektörel süreci Sıfır Kod Mini-App Stüdyosu içinde taslak ekran ve onay akışına dönüştürür.",
    "release": "Faz 3",
    "dep": "Gerektirir: 07.01.01 + 00.05.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.01",
    "subfolderTitle": "Bağlamsal Asistan, Sesli Taslak & AI Ekran Tasarımcısı"
  },
  {
    "code": "07.02.01",
    "title": "Akıllı Tedarikçi Excel / PDF Fiyat Listesi İçe Aktarım & Zam Radarı",
    "desc": "Karmaşık tedarikçi listelerini mevcut ürünlerle eşleştirir, anlaşma üstü veya yüksek zamlı kalemleri kırmızı işaretler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 07.01.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.02",
    "subfolderTitle": "Belge, Fiyat Listesi & Sözleşme Ön İnceleme Zekâsı"
  },
  {
    "code": "07.02.02",
    "title": "AI Sözleşme Risk Özeti (Cezai Şart & Otomatik Yenileme Uyarıcısı)",
    "desc": "EDYS’ye yüklenen sözleşmelerdeki tek taraflı cezai şartları ve fesih sürelerini özetler (hukuki danışmanlık değildir; avukat incelemesine yardımcıdır).",
    "release": "Faz 2",
    "dep": "Gerektirir: 07.01.01 + 06.01.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.02",
    "subfolderTitle": "Belge, Fiyat Listesi & Sözleşme Ön İnceleme Zekâsı"
  },
  {
    "code": "07.03.01",
    "title": "Sanal CFO/COO Haftalık Brifingi, Darboğaz, Sessiz Kâr Kaçağı & Ölü Stok Radarı",
    "desc": "Onay beklemelerini, tedarikçi sessiz zamlarını, iskonto sapmalarını ve 120+ gündür duran ölü stokları haftalık aksiyon önerileriyle raporlar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 07.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.03",
    "subfolderTitle": "Yönetici Zekâsı, Kâr Kaçağı & Tahminleme"
  },
  {
    "code": "07.03.02",
    "title": "Tahminleme Motoru (Talep/Stok, Geç Tahsilat & Müşteri Kaybı/Churn)",
    "desc": "Mevsimsellik ve geçmiş verilere göre stok bitişini, gecikme riski yüksek faturaları ve kayıp riskli müşterileri önceden tahminler.",
    "release": "Faz 2",
    "dep": "Gerektirir: 07.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.03",
    "subfolderTitle": "Yönetici Zekâsı, Kâr Kaçağı & Tahminleme"
  },
  {
    "code": "07.03.03",
    "title": "Mali / Operasyonel Anomali Radarı (Bölünmüş Fatura & Aşırı İskonto)",
    "desc": "Onay limitini aşmamak için bölünmüş satınalma faturalarını ve olağandışı iptal/iskonto kalıplarını şeffaf KVKK kurallarıyla denetime sunar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 07.01.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.03",
    "subfolderTitle": "Yönetici Zekâsı, Kâr Kaçağı & Tahminleme"
  },
  {
    "code": "07.04.01",
    "title": "Bulut AI Kredi Paketi veya BYOK (Kurumun Kendi LLM API Anahtarı)",
    "desc": "KORVEN kredi paketi veya kendi kurumsal API anahtarınızla (Zero-Data-Retention sözleşmeli, PII maskeli) çalışır.",
    "release": "Faz 1",
    "dep": "Gerektirir: 07.01.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.04",
    "subfolderTitle": "AI Çalıştırma & Kredi Tercihi"
  },
  {
    "code": "07.04.02",
    "title": "Offline / Yerel Gizli AI Motoru (Veri Şirket Binasından Çıkmaz)",
    "desc": "GPU/NPU’lu Korven Kutu L/AI üzerinde tamamen internetsiz yerel açık ağırlıklı LLM çalıştırır; dış AI kredi maliyeti 0’dır.",
    "release": "Faz 3",
    "dep": "Gerektirir: 08.03.04",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "07",
    "domainTitle": "KORVEN AI — HER AN YANINDA YAPAY ZEKA & KARAR DESTEK",
    "subfolderCode": "07.04",
    "subfolderTitle": "AI Çalıştırma & Kredi Tercihi"
  },
  {
    "code": "08.01.01",
    "title": "İkinci Veri Merkezi Coğrafi Yedekleme (Geo-DR) & PITR WAL Arşivleme",
    "desc": "Farklı şehirdeki ikinci TR veri merkezine sürekli WAL arşivleme ile düşük RPO/RTO felaket kurtarma hedefler.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.01",
    "subfolderTitle": "İleri Barındırma & Coğrafi Felaket Kurtarma"
  },
  {
    "code": "08.01.02",
    "title": "Tam Şirket İçi Merkez (On-Premise Hub) Kurulumu",
    "desc": "Ana veritabanı ve tüm merkezi sistemin tamamen kurumun kendi veri merkezinde veya Korven Kutu L üzerinde çalışması.",
    "release": "Faz 3",
    "dep": "Gerektirir: 08.03.04",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.01",
    "subfolderTitle": "İleri Barındırma & Coğrafi Felaket Kurtarma"
  },
  {
    "code": "08.02.01",
    "title": "Çift Yönlü İmzalı Delta Senkron (Domain Authority) & WireGuard/mTLS Ters Tünel",
    "desc": "Depo/şube operasyonları yerel otoritede çalışır; TDHP/GİB/kredi limiti Hub otoritesindedir. Sabit IP veya port açma gerektirmez.",
    "release": "Faz 2",
    "dep": "Gerektirir: 08.03.02",
    "price": "Pakete Dahil",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.02",
    "subfolderTitle": "Hibrit Senkronizasyon, Offline Çalışma & 4G/Matbu Acil Durum"
  },
  {
    "code": "08.02.02",
    "title": "Offline-First Mobil / Depo / Saha Çalışma Tamponu (PWA / Capacitor)",
    "desc": "Depo raf aralarında ve sahada internet çekmediğinde barkod, sipariş ve teslimat verilerini yerel IndexedDB kuyruğunda işleyip senkronlar.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.02",
    "subfolderTitle": "Hibrit Senkronizasyon, Offline Çalışma & 4G/Matbu Acil Durum"
  },
  {
    "code": "08.02.03",
    "title": "4G/LTE Otomatik Yedek Hat Failover & VUK 509 Matbu Kağıt Acil Durum Sevk Modu",
    "desc": "Fiber kesintisinde GİB e-İrsaliye/e-Fatura akışını 4G/LTE ile sürdürür; tam kesintide VUK 509 uyumlu matbu kağıt irsaliye kaydı ve bağlantı sonrası mutabakat sunar.",
    "release": "Faz 2",
    "dep": "Gerektirir: 08.03.02",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.02",
    "subfolderTitle": "Hibrit Senkronizasyon, Offline Çalışma & 4G/Matbu Acil Durum"
  },
  {
    "code": "08.03.01",
    "title": "Korven OT/IoT Köprüsü (Nano Bridge — RPi CM5 ARM64, DB’siz, <256 MB Ajan)",
    "desc": "Yerel veritabanı tutmaz; mağaza/depo/fabrikadaki kantar, barkod yazıcı, kart/QR turnike ve sensörleri buluta güvenli bağlar (Satış veya EK-2B 24 ay HaaS).",
    "release": "Faz 1",
    "dep": "Detay: EK-2A/2B",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.03",
    "subfolderTitle": "Korven Kutu Donanım Ailesi (Detaylı Şartname: EK-2A / EK-2B)"
  },
  {
    "code": "08.03.02",
    "title": "Korven Kutu S (x86_64 N100/N150, 16 GB RAM, RAID-1 NVMe, fTPM 2.0, Dual LAN)",
    "desc": "15–75 kullanıcı KOBİ/şube Edge sunucusu (UEFI Secure Boot, 4G/LTE, Mini-UPS, Offline Lease; AV/OCR/AI Hub’da koşar). Satış, BYOH veya EK-2B 24 ay HaaS.",
    "release": "Faz 2",
    "dep": "Detay: EK-2A/2B",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.03",
    "subfolderTitle": "Korven Kutu Donanım Ailesi (Detaylı Şartname: EK-2A / EK-2B)"
  },
  {
    "code": "08.03.03",
    "title": "Korven Kutu M (x86_64 Xeon/EPYC, 32–64 GB ECC, RAID-1, Discrete TPM 2.0, Tamper)",
    "desc": "75–500 kullanıcı fabrika/merkez sunucusu (kasa açılma sensörü, IPMI, UPS). Yalnızca Peşin Satış, BYOH veya BDDK Leasing Partneri.",
    "release": "Faz 2",
    "dep": "Detay: EK-2A",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.03",
    "subfolderTitle": "Korven Kutu Donanım Ailesi (Detaylı Şartname: EK-2A / EK-2B)"
  },
  {
    "code": "08.03.04",
    "title": "Korven Kutu L / AI (HA İkili Küme, 128–512 GB ECC, Discrete TPM 2.0, GPU/NPU)",
    "desc": "500–10.000+ kullanıcı On-Premise Hub & Offline Yerel AI sunucusu. Yalnızca Kurumsal Satış, BYOH veya BDDK Leasing Partneri.",
    "release": "Faz 3",
    "dep": "Detay: EK-2A",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.03",
    "subfolderTitle": "Korven Kutu Donanım Ailesi (Detaylı Şartname: EK-2A / EK-2B)"
  },
  {
    "code": "08.04.01",
    "title": "KVKK Uyumlu PDKS Köprüsü (RFID/NFC Kart, Dinamik QR, Turnike — Biyometrik Hariç)",
    "desc": "KVKK 2026/921 ilke kararına tam uyumlu: Parmak izi veya yüz verisi TOPLAMAZ; yalnızca kart/QR turnike geçiş olay logunu (`personel_id, zaman, yön`) puantaja aktarır.",
    "release": "Faz 1",
    "dep": "Gerektirir: 08.03.01 + 06.06.02",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.04",
    "subfolderTitle": "Yerel Fiziksel Cihaz (OT / IoT) Köprüleri & Yerel Drive"
  },
  {
    "code": "08.04.02",
    "title": "Kantar, Terazi, Endüstriyel Barkod Yazıcı & RFID Kapı Köprüsü",
    "desc": "Tartım kilosunu irsaliyeye otomatik yazar; sevkiyat kapısından geçen RFID/barkod paletleri stok hareketine işler.",
    "release": "Faz 1",
    "dep": "Gerektirir: 08.03.01",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.04",
    "subfolderTitle": "Yerel Fiziksel Cihaz (OT / IoT) Köprüleri & Yerel Drive"
  },
  {
    "code": "08.04.03",
    "title": "PLC / CNC / Modbus / OPC-UA, Sıcaklık-Nem & Enerji Sayacı IoT Köprüsü",
    "desc": "Tezgâh adet/duruş, soğuk depo ısı alarmı ve elektrik/su/gaz sayaç verilerini üretim, bakım, masraf merkezi ve SKDM’ye aktarır.",
    "release": "Faz 2",
    "dep": "Gerektirir: 08.03.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.04",
    "subfolderTitle": "Yerel Fiziksel Cihaz (OT / IoT) Köprüleri & Yerel Drive"
  },
  {
    "code": "08.04.04",
    "title": "Akıllı LPR Kamera Olay Alıcı (Plaka Webhook → Mal Kabul / Sevkiyat Sırası)",
    "desc": "Görüntü işlemeyi LPR kamerada tutar; yalnızca doğrulanmış plaka olayını alıp depo mal kabul/yükleme sırasını açar.",
    "release": "Faz 3",
    "dep": "Gerektirir: 08.03.02",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.04",
    "subfolderTitle": "Yerel Fiziksel Cihaz (OT / IoT) Köprüleri & Yerel Drive"
  },
  {
    "code": "08.04.05",
    "title": "Fabrika Andon TV & Elektronik Raf Etiketi (ESL) Yayın Köprüsü",
    "desc": "Mağaza fiyat değişiminde ESL etiketlerini, fabrika/depo duvar TV ekranlarında canlı üretim/sevkiyat Andon panosunu günceller.",
    "release": "Faz 3",
    "dep": "Gerektirir: 08.03.02",
    "price": "Koltuk / Birim Bazlı",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.04",
    "subfolderTitle": "Yerel Fiziksel Cihaz (OT / IoT) Köprüleri & Yerel Drive"
  },
  {
    "code": "08.04.06",
    "title": "Korven Kutu Yerel Gigabit Şirket Drive’ı (Ransomware Devre Kesicili)",
    "desc": "Büyük CAD/medya dosyalarını LAN hızında EDYS ile senkronlar; toplu şifreleme/entropi sıçramasında bulut senkronunu otomatik donduran devre kesici içerir.",
    "release": "Faz 2",
    "dep": "Gerektirir: 08.03.03",
    "price": "Pakete Dahil",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.04",
    "subfolderTitle": "Yerel Fiziksel Cihaz (OT / IoT) Köprüleri & Yerel Drive"
  },
  {
    "code": "08.05.01",
    "title": "Korven Fleet: 7/24 Sağlık İzleme, M-of-N Şeffaf A/B OTA & Bulut Yedekleme",
    "desc": "Disk SMART, ısı ve senkron sağlığını izler; kamusal şeffaflık günlüklü M-of-N imzalı A/B geri almalı güncellemeleri müşteri bakım penceresinde uygular.",
    "release": "Faz 2",
    "dep": "Gerektirir: 08.03.01",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "08",
    "domainTitle": "HİBRİT MİMARİ, KORVEN KUTU DONANIMI, OT/IoT & FİLO YÖNETİMİ",
    "subfolderCode": "08.05",
    "subfolderTitle": "Korven Fleet — Merkezi Cihaz İzleme & Şeffaf OTA Yönetimi"
  },
  {
    "code": "09.01.01",
    "title": "Sürükle-Bırak Rapor/Pano Tasarımcısı, Zamanlanmış Gönderim & Aylık Board Pack",
    "desc": "Özel rapor ve yönetim kurulu aylık özet paketini (Board Pack) oluşturup belirlenen takvimde otomatik iletir.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Pakete Dahil",
    "domainCode": "09",
    "domainTitle": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "subfolderCode": "09.01",
    "subfolderTitle": "Raporlama, İş Zekâsı (BI) & Güvenli Dış Analitik"
  },
  {
    "code": "09.01.02",
    "title": "Kiracı-İzole Analitik Akışı (Parquet/BI API) veya Dedicated DB Read Replica",
    "desc": "Power BI/Looker için paylaşımlı bulutta güvenli Parquet/OData/BI API; yalnızca Dedicated DB (`00.07.01`) müşterilerinde rol-kilitli SQL Read Replica sunar.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "09",
    "domainTitle": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "subfolderCode": "09.01",
    "subfolderTitle": "Raporlama, İş Zekâsı (BI) & Güvenli Dış Analitik"
  },
  {
    "code": "09.02.01",
    "title": "WhatsApp Business, SMS & Kurumsal E-Posta (SMTP/OAuth) Adaptörleri",
    "desc": "Teklif, mutabakat ve bildirim gönderimi (WhatsApp gibi yurtdışı kanallar müşteri tercihi/m.9 sorumluluğundadır; m.6 sağlık verisi gönderimi sistemce bloklanır).",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "09",
    "domainTitle": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "subfolderCode": "09.02",
    "subfolderTitle": "İletişim Kanalları & Açık Geliştirici API’si"
  },
  {
    "code": "09.02.02",
    "title": "Açık REST API, İmzalı Webhook Motoru & Geliştirici Anahtarları",
    "desc": "Hız sınırlı, denetlenebilir çift yönlü API ve harici otomasyon araçları (n8n/Make/özel yazılım) için HMAC imzalı webhook akışı.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "09",
    "domainTitle": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "subfolderCode": "09.02",
    "subfolderTitle": "İletişim Kanalları & Açık Geliştirici API’si"
  },
  {
    "code": "09.03.01",
    "title": "Süreç Analizi, Sistem Yapılandırma & Destekli Veri Göçü Hizmeti",
    "desc": "KORVEN uzmanlarının şablonları uyarlaması ve eski sistem göçünü mizan doğrulamasıyla tamamlaması (Adam/Gün).",
    "release": "Faz 1",
    "dep": "Detay: EK-4",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "09",
    "domainTitle": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "subfolderCode": "09.03",
    "subfolderTitle": "Profesyonel Hizmetler & Destek SLA (Bedeller EK-4’te Netleşir)"
  },
  {
    "code": "09.03.02",
    "title": "Rol Bazlı Kullanıcı, Yönetici & SMMM Eğitimi (Online / Yerinde)",
    "desc": "Departman bazlı uygulamalı eğitim oturumları ve kayıtlı video kılavuzlar.",
    "release": "Faz 1",
    "dep": "Detay: EK-4",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "09",
    "domainTitle": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "subfolderCode": "09.03",
    "subfolderTitle": "Profesyonel Hizmetler & Destek SLA (Bedeller EK-4’te Netleşir)"
  },
  {
    "code": "09.03.03",
    "title": "Destek Seviyesi (SLA): Mesai İçi Standart / Öncelikli / Kurumsal 7x24",
    "desc": "İlk yanıt süreleri, istisnalar ve Hizmet Kredisi tavanı EK-4 ve Madde 7’de tanımlanır.",
    "release": "Faz 1",
    "dep": "Detay: EK-4",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "09",
    "domainTitle": "RAPORLAMA / BI, İLETİŞİM KANALLARI, API & PROFESYONEL HİZMETLER",
    "subfolderCode": "09.03",
    "subfolderTitle": "Profesyonel Hizmetler & Destek SLA (Bedeller EK-4’te Netleşir)"
  },
  {
    "code": "10.01.01",
    "title": "Çift Taraflı Teklif/Sipariş, Tek QR Mal Kabul & Otomatik Bakiye Mutabakatı",
    "desc": "Doğrulanmış KORVEN firmaları arasında teklif→sipariş, yüzlerce satırlık irsaliyenin tek QR ile mal kabulü ve gerçek zamanlı cari bakiye mutabakatı.",
    "release": "Faz 3",
    "dep": "Gerektirir: 02.01.01 + 02.03.01",
    "price": "Pakete Dahil",
    "domainCode": "10",
    "domainTitle": "KORVEN B2B TİCARET AĞI & K-ANONİM SEKTÖR AYNASI [Faz 3 — Ön Talep]",
    "subfolderCode": "10.01",
    "subfolderTitle": "KORVEN ↔ KORVEN Çift Taraflı Doğrulanmış B2B Ticaret Köprüsü"
  },
  {
    "code": "10.01.02",
    "title": "Harici Firmalar İçin Tek Tıkla UBL-TR İçe Aktarım & Ağ Daveti",
    "desc": "KORVEN kullanmayan karşı tarafa giden teklif/fatura linklerinde ücretsiz hesapla otomatik belge içe aktarım daveti sunar.",
    "release": "Faz 3",
    "dep": "Gerektirir: 10.01.01",
    "price": "Pakete Dahil",
    "domainCode": "10",
    "domainTitle": "KORVEN B2B TİCARET AĞI & K-ANONİM SEKTÖR AYNASI [Faz 3 — Ön Talep]",
    "subfolderCode": "10.01",
    "subfolderTitle": "KORVEN ↔ KORVEN Çift Taraflı Doğrulanmış B2B Ticaret Köprüsü"
  },
  {
    "code": "10.02.01",
    "title": "T-90 Gün Gecikmeli K-Anonim Sektör Kıyaslama Aynası (Opt-In)",
    "desc": "En az 15 bağımsız tüzel kişiden (hiçbirinin payı >%25 olmadan, şahıs şirketleri/fiyat/kâr marjı hariç) toplulaştırılmış tahsilat süresi ve stok devir hızı kıyaslaması.",
    "release": "Faz 3",
    "dep": "Opt-In + ≥1.000 Firma",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "10",
    "domainTitle": "KORVEN B2B TİCARET AĞI & K-ANONİM SEKTÖR AYNASI [Faz 3 — Ön Talep]",
    "subfolderCode": "10.02",
    "subfolderTitle": "4054 & KVKK Uyumlu K-Anonim Sektör Aynası (≥1.000 Tüzel Kişi Eşiği)"
  },
  {
    "code": "11.01.01",
    "title": "Kurumsal Tek Oturum Açma (SSO: SAML 2.0 / OIDC / Azure AD / Google) & SCIM",
    "desc": "Mevcut kurumsal dizinle tek tık giriş ve işe giriş/çıkışta otomatik hesap açma/kapama.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.01",
    "subfolderTitle": "Kurumsal Erişim, DLP & 4-Göz Güvenlik Eklentileri"
  },
  {
    "code": "11.01.02",
    "title": "Veri Sızıntısı Önleme (DLP): Dinamik Kullanıcı/IP Filigranı & Toplu İhracat Onayı",
    "desc": "Müşteri/fiyat/maaş listelerinde kullanıcı+IP filigranı basar; toplu Excel/CSV dışa aktarımını yönetici onayına bağlayarak sızıntıyı caydırır ve izler.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.01",
    "subfolderTitle": "Kurumsal Erişim, DLP & 4-Göz Güvenlik Eklentileri"
  },
  {
    "code": "11.01.03",
    "title": "Kritik İşlemde Adım Yükseltme (Step-Up MFA) & Çift Yetkili (4-Göz / Maker-Checker)",
    "desc": "Tedarikçi IBAN değişikliği, yüksek tutarlı ödeme veya dönem kilidi açmada taze MFA ve ikinci yönetici onayı zorunlu kılar.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.01",
    "subfolderTitle": "Kurumsal Erişim, DLP & 4-Göz Güvenlik Eklentileri"
  },
  {
    "code": "11.02.01",
    "title": "Müşteri Yönetimli Şifreleme Anahtarı (BYOK / CMEK) & Kriptografik İmha",
    "desc": "Dedicated DB üzerinde müşterinin kendi KMS/HSM anahtarını bağlamasını sağlar; anahtar iptalinde bulut verisi kriptografik olarak kapanır (Edge kutularda ilk bağlantıda/lease bitiminde etkili olur).",
    "release": "Faz 3",
    "dep": "Gerektirir: 00.07.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.02",
    "subfolderTitle": "Kurumsal Anahtar (BYOK), Resmi 5651 Zaman Damgası & SIEM"
  },
  {
    "code": "11.02.02",
    "title": "BTK Lisanslı ESHS Resmi Zaman Damgası Entegrasyonu (5070 / 5651)",
    "desc": "Periyodik Merkle denetim köklerinin ve kritik sözleşme/mutabakatların BTK yetkili ESHS (KamuSM/Türktrust vb.) ile nitelikli zaman damgasıyla mühürlenmesi.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.02",
    "subfolderTitle": "Kurumsal Anahtar (BYOK), Resmi 5651 Zaman Damgası & SIEM"
  },
  {
    "code": "11.02.03",
    "title": "Kurumsal SOC / SIEM (Syslog / CEF) Canlı Güvenlik Log Akışı & Anomali Alarmları",
    "desc": "SEV1–SEV4 güvenlik olaylarını ve yetki/oturum loglarını kurumun kendi SIEM sistemine gerçek zamanlı aktarır.",
    "release": "Faz 2",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.02",
    "subfolderTitle": "Kurumsal Anahtar (BYOK), Resmi 5651 Zaman Damgası & SIEM"
  },
  {
    "code": "11.03.01",
    "title": "Otomatik Kişisel Veri Envanteri / VERBİS Raporu & Sürümlü Aydınlatma/Açık Rıza Defteri",
    "desc": "Veri kategorisi, amaç ve saklama süresine göre VERBİS raporu üretir; müşteri/çalışan/aday aydınlatma ve rıza geçmişini zaman damgalı saklar.",
    "release": "Faz 1",
    "dep": "Opsiyonel",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.03",
    "subfolderTitle": "6698 Sayılı KVKK Yönetim & Otomasyon Araçları"
  },
  {
    "code": "11.03.02",
    "title": "İlgili Kişi Başvuru Portalı (KVKK m.11), VERBİS Envanter Taslağı & 6 Aylık İmha",
    "desc": "30 günlük m.11 başvuru SLA’sını yönetir, VERBİS veri envanteri taslağı çıkarır; TTK/VUK mali belgelerini bozmadan seçici anonimleştirme ve 6 aylık resmi İmha Tutanağı üretir.",
    "release": "Faz 2",
    "dep": "Gerektirir: 11.03.01",
    "price": "Sabit Aylık Eklenti",
    "domainCode": "11",
    "domainTitle": "KURUMSAL İLERİ GÜVENLİK, KRİPTOGRAFİ, SIEM & KVKK ARAÇLARI",
    "subfolderCode": "11.03",
    "subfolderTitle": "6698 Sayılı KVKK Yönetim & Otomasyon Araçları"
  },
  {
    "code": "99.01.01",
    "title": "Kuruma Özel İş Kuralı, Hesaplama veya Süreç-Dışı İzole Eklenti",
    "desc": "Yalnızca ilgili kuruma özgü sektörel hesaplama/akışların çekirdek güncellemelerini etkilemeyecek izole eklenti olarak geliştirilmesi.",
    "release": "Faz 1",
    "dep": "Detay: EK-3",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "99",
    "domainTitle": "KURUMA ÖZEL İZOLE EKLENTİLER & ENTEGRASYONLAR (EK-3)",
    "subfolderCode": "99.01",
    "subfolderTitle": "Kuruma Özel Geliştirme, Entegrasyon & Çıktı Talepleri"
  },
  {
    "code": "99.01.02",
    "title": "Özel 3. Parti Yazılım, Eski ERP veya Özel Makine Protokolü Adaptörü",
    "desc": "Kurumun mevcut özel yazılımları veya standart dışı üretim/ölçüm makineleriyle çift yönlü izole adaptör geliştirilmesi.",
    "release": "Faz 1",
    "dep": "Detay: EK-3",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "99",
    "domainTitle": "KURUMA ÖZEL İZOLE EKLENTİLER & ENTEGRASYONLAR (EK-3)",
    "subfolderCode": "99.01",
    "subfolderTitle": "Kuruma Özel Geliştirme, Entegrasyon & Çıktı Talepleri"
  },
  {
    "code": "99.01.03",
    "title": "Kuruma Özel Matbu Form, Yönetim Raporu veya Resmi Kurum Çıktısı",
    "desc": "Özel baskı şablonları, ihale/denetim çıktıları veya çok dilli kurumsal evrak tasarımları.",
    "release": "Faz 1",
    "dep": "Detay: EK-3",
    "price": "Kullanım / Proje / Donanım",
    "domainCode": "99",
    "domainTitle": "KURUMA ÖZEL İZOLE EKLENTİLER & ENTEGRASYONLAR (EK-3)",
    "subfolderCode": "99.01",
    "subfolderTitle": "Kuruma Özel Geliştirme, Entegrasyon & Çıktı Talepleri"
  }
];

export const ROLES = [
  {
    "id": "YONETICI_CFO",
    "label": "Yönetici / CFO Paneli",
    "tier": "Tam (1×)",
    "modules": "Tümü (12 modül + Hesap)",
    "summary": "Yönetici Kokpiti, Onay Kuyruğu, Gerçek Kâr ve Nakit, JIT Onayı ve KVKK Kontrolü."
  },
  {
    "id": "BEYAZ_YAKA_OFIS",
    "label": "Beyaz Yaka / Ofis",
    "tier": "Tam (1×)",
    "modules": "10 modül (İK ve KVKK hariç)",
    "summary": "CRM, Akıllı Teklif (taban kâr dahilinde), Sipariş, Pazaryeri ve Raporlama."
  },
  {
    "id": "SATINALMA_TEDARIK",
    "label": "Satın Alma ve Tedarik",
    "tier": "Tam (1×)",
    "modules": "Kokpit, Stok, Portallar, AI",
    "summary": "Satınalma talepleri, tedarikçi RFQ kıyaslama, sipariş, mal kabul ve tedarikçi portalı."
  },
  {
    "id": "IK_ISG",
    "label": "İnsan Kaynakları ve İSG",
    "tier": "Tam (1×)",
    "modules": "Kokpit, İK & İSG, AI, KVKK",
    "summary": "Özlük, Kart/QR PDKS puantajı, izin/masraf, ziyaretçi nizamiye ve resmi bordro."
  },
  {
    "id": "MAVI_YAKA_SAHA",
    "label": "Mavi Yaka / Üretim ve Depo",
    "tier": "Operasyonel (0,3×)",
    "modules": "Stok, Perakende, Üretim, Kutu",
    "summary": "İş emirleri, depo el terminali barkod, Lot/FEFO, kantar ve VUK 507 kasa."
  },
  {
    "id": "CALISAN_SELF_SERVIS",
    "label": "Çalışan Self-Servis",
    "tier": "Self-Servis (0,05×)",
    "modules": "Kokpit, İK (kendi), Proje",
    "summary": "İzin/masraf talepleri, kişisel görevler ve sabah özeti (yalnızca kendi kayıtları)."
  },
  {
    "id": "HARICI_SMMM",
    "label": "Mali Müşavir (SMMM)",
    "tier": "Ücretsiz (0×)",
    "modules": "Finans, KVKK (sınırlı)",
    "summary": "3568 uyumlu ücretsiz büro çalışma alanı: TDHP, Mizan, KDV/MUHSGK ve e-Defter."
  }
];
