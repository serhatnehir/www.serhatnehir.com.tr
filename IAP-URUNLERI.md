# Serhat Nehir — Uygulama İçi Satın Alma (IAP) Ürün Listesi
Mağazalarda (Google Play Console → Monetize → Products / Subscriptions; App Store Connect → In-App Purchases / Subscriptions) oluşturulacak ürünler.
- Her kitap tek üründür ve satın alındığında kitabın **Türkçe ve İngilizce** baskısının tüm bölümlerini açar. Fiyat, tablodaki TR (Türkiye) mağaza fiyatıdır; CSV’de İngilizce baskı için farklı fiyat olan kitaplarda (ör. Borland Delphi EN 350 TL) tek ürün fiyatı olarak TR fiyatı esas alınmıştır.
- Tüm fiyatlar **KDV dahil** ve **TR (Türkiye) mağaza fiyatıdır**; mağaza fiyatı satırında bu değer girilir. Diğer ülkeler mağaza tarafından otomatik dönüştürülür.
- Ürün kimlikleri Android ve iOS'ta **aynıdır** (`kitap_<slug>` ve `tum_kitaplar_yillik`).
- Satın alma seçenekleri **yalnızca mobil uygulamada** sunulur; web sitesinde uygulama içi satın alma yoktur.
- Kitaplar **tek seferlik (non-consumable)** üründür: bir kez satın alınınca ilgili kitabın **tüm bölümleri (TR + EN)** açılır.
- Tüm kitaplar **yıllık otomatik yenilenen abonelik** (auto-renewable subscription) ürünüdür.
## 1. Yıllık Abonelik
| Ürün ID | Ad | Tür | Fiyat (KDV dahil) | Kapsam |
|---|---|---|---|---|
| `tum_kitaplar_yillik` | Tüm Kitaplar Yıllık Erişim | Otomatik yenilenen abonelik (Yıllık / P1Y) | **₺5.999,99 / yıl** | 73 kitabın tamamı (37 Türkçe + 36 İngilizce) 1 yıl boyunca açık; süre bitiminde otomatik yenilenir, mağaza hesabından iptal edilebilir. |

**Abonelik grubu:** Android `tum_kitaplar` (base plan: `yillik`), iOS abonelik grubu `Tum Kitaplar` (ürün: `tum_kitaplar_yillik`).

## 2. Tek Seferlik Kitaplar (37 ürün — 73 baskıyı kapsar)
| # | Ürün ID | Kitap (TR) | Book (EN) | Fiyat (KDV dahil) |
|---|---|---|---|---|
| 1 | `kitap_yapay_zekaya_giris` | Yapay Zekaya Giriş | Introduction to Artificial Intelligence | **₺500,00** |
| 2 | `kitap_algoritmalar_ve_programlama` | Algoritmalar ve Programlama | Algorithms and Programming | **₺500,00** |
| 3 | `kitap_angular_ile_web_gelistirme` | Angular ile Web Geliştirme | Web Development with Angular | **₺500,00** |
| 4 | `kitap_c_ile_yazilim_gelistirme` | C# ile Yazılım Geliştirme | Software Development with C# | **₺500,00** |
| 5 | `kitap_derin_ogrenme` | Derin Öğrenme | Deep Learning | **₺500,00** |
| 6 | `kitap_ileri_excel_kullanimi` | İleri Excel Kullanımı | Advanced Use of Excel | **₺500,00** |
| 7 | `kitap_komut_istemi_kullanimi` | Komut İstemi Kullanımı | Command Prompt Usage | **₺500,00** |
| 8 | `kitap_makine_ogrenimi` | Makine Öğrenimi | Machine Learning | **₺500,00** |
| 9 | `kitap_yapay_zeka` | Yapay Zeka | Artificial Intelligence | **₺500,00** |
| 10 | `kitap_yapay_zekada_kolaylastirici_araclar` | Yapay Zekada Kolaylaştırıcı Araçlar | Facilitator Tools in Artificial Intelligence | **₺500,00** |
| 11 | `kitap_react_ile_web_gelistirme` | React ile Web Geliştirme | Web Development with React | **₺500,00** |
| 12 | `kitap_python_ile_veri_bilimi` | Python ile Veri Bilimi | Python for Data Science | **₺500,00** |
| 13 | `kitap_python_ile_yazilim_gelistirme` | Python ile Yazılım Geliştirme | Software Development with Python | **₺500,00** |
| 14 | `kitap_java_ile_yazilim_gelistirme` | Java ile Yazılım Geliştirme | Software Development with Java | **₺500,00** |
| 15 | `kitap_bilgisayar_kullanimi` | Bilgisayar Kullanımı | Computer Basics | **₺500,00** |
| 16 | `kitap_delphi_ile_programlama` | Borland Delphi ile Programlama | Programming with Borland Delphi | **₺300,00** |
| 17 | `kitap_visual_basic_ile_programlama` | Microsoft Visual Basic ile Programlama | Programming with Microsoft Visual Basic | **₺300,00** |
| 18 | `kitap_programlamaya_giris_algoritmalar` | Programlamaya Giriş: Algoritmalar ve Akış Şemaları | Introduction to Programming: Algorithms and Flowcharts | **₺500,00** |
| 19 | `kitap_veri_yapilari` | Veri Yapıları | Data Structures | **₺500,00** |
| 20 | `kitap_veri_ambari_ve_veri_madenciligi` | Veri Ambarı ve Veri Madenciliği | Data Warehousing and Data Mining | **₺500,00** |
| 21 | `kitap_veri_tabani_tasarimi` | Veri Tabanı Tasarımı | Database Design | **₺500,00** |
| 22 | `kitap_yazilimcilar_icin_ingilizce` | Yazılımcılar için İngilizce | - | **₺500,00** |
| 23 | `kitap_yazilimcilar_icin_matematik` | Yazılımcılar için Matematik | Mathematics for Programmers | **₺500,00** |
| 24 | `kitap_web_tasarimi_ve_kodlama` | Web Tasarımı ve Kodlama | Web Design and Coding | **₺500,00** |
| 25 | `kitap_php_ve_mysql_ile_web_gelistirme` | PHP & MySQL ile Web Geliştirme | Web Development with PHP & MySQL | **₺500,00** |
| 26 | `kitap_grafik_tasarimi` | Grafik Tasarımı | Graphic Design | **₺500,00** |
| 27 | `kitap_windows_11_kullanimi` | Windows 11 Kullanımı | Using Windows 11 | **₺500,00** |
| 28 | `kitap_yazilim_testi` | Yazılım Testi | Software Testing | **₺500,00** |
| 29 | `kitap_siber_guvenlik` | Siber Güvenlik | Cybersecurity | **₺500,00** |
| 30 | `kitap_yapay_zeka_etigi` | Yapay Zeka Etiği | Artificial Intelligence Ethics | **₺800,00** |
| 31 | `kitap_bilisim_ve_yapay_zeka_hukuku` | Bilişim ve Yapay Zeka Hukuku | Information Technology and Artificial Intelligence Law | **₺500,00** |
| 32 | `kitap_prompt_muhendisligi` | Prompt Mühendisliği | Prompt Engineering | **₺500,00** |
| 33 | `kitap_uretken_yapay_zekaya_giris` | Üretken Yapay Zekaya Giriş | Introduction to Generative AI | **₺500,00** |
| 34 | `kitap_yapay_sinir_agi` | Yapay Sinir Ağı | Artificial Neural Network | **₺500,00** |
| 35 | `kitap_powershell_kullanimi` | PowerShell Kullanımı | Using PowerShell | **₺500,00** |
| 36 | `kitap_office_programlari_kullanimi` | Office Programları Kullanımı | Using Office Programs | **₺500,00** |
| 37 | `kitap_dogal_dil_isleme_ve_diyalog_sistemleri` | Doğal Dil İşleme ve Diyalog Sistemleri | Natural Language Processing and Dialogue Systems | **₺500,00** |
