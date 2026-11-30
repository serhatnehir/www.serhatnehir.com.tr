# İLERİ EXCEL KULLANIMI
## Üretim Planı ve İçindekiler Tasarımı

> **Belge türü:** ADIM 1 üretim planı
> **Hedef kitap:** `C:\book\kitaplik\ileri_excel_kullanimi\`
> **Kaynak klasör:** `C:\book\İleri Excel Kullanımı\`
> **Planlanan çıktı:** 20 bölüm, bağımsız HTML5 web kitabı, EPUB ve PDF
> **Dil:** %100 Türkçe anlatım; formül adları, VBA anahtar sözcükleri ve M dili özgün

---

## 1. KAYNAK TARAMA RAPORU

### 1.1. Tarama Yöntemi

- `C:\book\İleri Excel Kullanımı\` kök dizini ve **tüm alt dizinleri** özyinelemeli taranmıştır.
- 11 PDF ve 1 DOCX metne dönüştürülmüştür. Ayrıca 60'tan fazla `.xlsx`/`.xlsm` alıştırma dosyası
  konu haritası çıkarmak için kullanılmıştır.
- Alıştırma dosyaları metin olarak okunmamış; dosya adları ve klasör yapısı, müfredatın gerçek
  sırasını doğrulamak için kaynak olarak alınmıştır.

### 1.2. Dosya Envanteri

| # | Dosya | Biçim | Sayfa/Paragraf | Ana Katkı Alanı |
|---|-------|-------|----------------|-----------------|
| 1 | İleri Excel Kullanımı | DOCX | 1.223 paragraf | Menüler, matematiksel/metin/finansal formüller, grafik |
| 2 | İşlem Tabloları (AÖF) | PDF | 220 | Temel kavramlar, formüller, grafikler, özet tablo |
| 3 | İşlem Tablosu Programlama | PDF | 126 | Makro, VBA, olay yordamları |
| 4 | Herkes İçin Excel | PDF | 298 | Formül mantığı, işlev kitaplığı, hata ayıklama |
| 5 | Word ve Excel İçin Otomasyon Çözümleri | PDF | 489 | Makro, VBA, otomasyon desenleri |
| 6 | Hızlı ve Kolay Office | PDF | 613 | Arayüz, biçimlendirme, yazdırma |
| 7 | Buluta Giden Yol: Office 365 | PDF | 505 | Bulut iş birliği, sürümleme, paylaşım |
| 8 | Makrolar ve Visual Basic | PDF | 225 | VBA sözdizimi, nesne modeli, hata yönetimi |
| 9 | Projeler ile Excel ve Makrolar + SQL Server | PDF | 969 | ADO, veri tabanı bağlantısı, uçtan uca proje |
| 10 | Yeni Başlayanlar İçin Excel | PDF | 273 | Temel işlemler, tablo, grafik |
| 11 | Excel 2010 ve VBA | PDF | 329 | VBA, kullanıcı formları, olaylar |
| 12 | Alıştırma dosyaları (60+) | XLSX/XLSM | — | Konu sırası doğrulaması, örnek veri |

**Toplam:** yaklaşık 4.200 sayfa, 4,8 milyon karakter.

### 1.3. Ortak Müfredat Omurgası

1. Çalışma kitabı, sayfa, hücre; A1 ve $A$1 başvuru biçimleri
2. Formül sözdizimi, operatör önceliği, hata türleri, adım adım değerlendirme
3. Mantıksal işlevler: EĞER, VE, YADA, DEĞİL, IFS, iç içe EĞER
4. Koşullu sayma/toplama: EĞERSAY, ETOPLA, ÇOKEĞERSAY, ÇOKETOPLA
5. Arama: DÜŞEYARA, YATAYARA, XLOOKUP ve sınırları
6. İNDİS/KAÇINCI, KAYDIR, DOLAYLI, dinamik aralık
7. Metin: SOLDAN, SAĞDAN, PARÇAAL, BUL, YERİNEKOY, METİNBİRLEŞTİR, TEXTJOIN
8. Tarih/saat: BUGÜN, TARİH, İŞGÜNÜ, NETİŞGÜNÜ, EOMONTH, yaş hesabı
9. Matematik/yuvarlama: YUVARLA, YUKARIYUVARLA, AŞAĞIYUVARLA, TAMSAYI, MOD
10. İstatistik: ORTALAMA, MEDYAN, MOD, STD_SAPMA, YÜZDELİK, RANK
11. Finansal: NBD, İÇ_VERİM_ORANI, DEVRESEL_ÖDEME, ANA_PARA, amortisman
12. Koşullu biçimlendirme: kural türleri, formül tabanlı, veri çubukları
13. Veri doğrulama: liste, aralık, özel formül, bağımlı liste
14. Sıralama, filtre, gelişmiş filtre, dilimleyici
15. Pivot tablo: yerleşim, gruplama, hesaplanan alan
16. Excel tablosu, yapısal başvuru, ad yöneticisi
17. Grafikler: tür seçimi, ikincil eksen, mini grafik
18. Power Query: veri alma, dönüşüm, birleştirme, M dili
19. Makro: kayıt, VBA düzenleyici, nesne modeli, döngü, hata yönetimi
20. Uçtan uca proje: satış panosu

### 1.4. Çevrimiçi Kaynaklar

| Kaynak | Kullanım |
|--------|----------|
| `https://www.geeksforgeeks.org/` | Kavram doğrulama |
| `https://support.microsoft.com/tr-tr/excel` | İşlev sözdizimi doğrulaması |
| `https://learn.microsoft.com/tr-tr/office/vba/api/overview/excel` | VBA nesne modeli |
| `https://learn.microsoft.com/tr-tr/power-query/` | M dili ve dönüşümler |

### 1.5. Kurum ve İsim Dönüşümleri

| Kaynakta | Kitapta |
|---|---|
| İstanbul Üniversitesi | Gazi Üniversitesi |
| Anadolu Üniversitesi | Hacı Bayram-ı Veli Üniversitesi |
| Atatürk Üniversitesi | Hacettepe Üniversitesi |
| Yazar/eğitmen adları | Tamamen farklı Türkçe adlar |
| Yabancı örnek adlar | Serhat Nehir, Ahmet Yıldırım, Elif Demir, Kerem Şahin, Selin Aydın, Burak Yıldırım |
| Örnek kurumlar | Kuzey Yıldızı Lojistik, Anadolu Bilişim A.Ş., Ege Sağlık Grubu, Yıldız Perakende |

---

## 2. KİTABIN KİMLİĞİ

- **Ad:** İleri Excel Kullanımı
- **Alt başlık:** Formülden Panoya, Veriden Karara
- **Hedef kitle:** Formül yazan ofis kullanıcıları, muhasebe/finans çalışanları, analist adayları, bilişim öğrencileri
- **Sürüm odağı:** Microsoft 365 (dinamik diziler, XLOOKUP, LET, Power Query)
- **Bölüm sayısı:** 20
- **Görsel:** 60 özgün SVG
- **Dipnot:** 80 (bölüm başına 4)
- **Değerlendirme sorusu:** 120 (bölüm başına 6)

---

## 3. BÖLÜMLER

| # | Başlık | Şekiller | Senaryo |
|---|--------|----------|---------|
| 1 | Excel'de İleri Düzey Bakış | 1.1–1.3 | Şube raporunun tek dosyada toplanması |
| 2 | Formül Temelleri ve Hata Ayıklama | 2.1–2.3 | Kopyalanınca bozulan formül |
| 3 | Mantıksal Fonksiyonlar | 3.1–3.3 | Kademeli prim hesabı |
| 4 | Koşullu Sayma ve Toplama | 4.1–4.3 | Bölge bazlı satış özeti |
| 5 | DÜŞEYARA ve Arama Fonksiyonları | 5.1–5.3 | Personel listesinden unvan çekme |
| 6 | İNDİS, KAÇINCI ve Dinamik Başvuru | 6.1–6.3 | İki boyutlu fiyat tablosu |
| 7 | Metin Fonksiyonları | 7.1–7.3 | Ad-soyad ayrıştırma |
| 8 | Tarih ve Saat Hesapları | 8.1–8.3 | Vade ve gecikme günü |
| 9 | Matematiksel ve Yuvarlama Fonksiyonları | 9.1–9.3 | Kuruş farkı kapatma |
| 10 | İstatistiksel Analiz | 10.1–10.3 | Sınav sonuç dağılımı |
| 11 | Finansal Fonksiyonlar | 11.1–11.3 | Yatırım geri dönüşü |
| 12 | Koşullu Biçimlendirme | 12.1–12.3 | Gecikmiş alacak takibi |
| 13 | Veri Doğrulama ve Giriş Denetimi | 13.1–13.3 | Sipariş formu hata önleme |
| 14 | Sıralama, Filtreleme ve Gelişmiş Filtre | 14.1–14.3 | Depo stok listesi |
| 15 | Pivot Tablolar | 15.1–15.3 | Aylık satış analizi |
| 16 | Tablolar ve Adlandırılmış Aralıklar | 16.1–16.3 | Büyüyen veri aralığı |
| 17 | Grafikler ve Görselleştirme | 17.1–17.3 | Yönetim sunumu |
| 18 | Power Query ile Veri Alma | 18.1–18.3 | Üç şubeden gelen dosya |
| 19 | Makrolara Giriş ve VBA | 19.1–19.3 | Tekrarlayan rapor üretimi |
| 20 | Uçtan Uca Proje: Satış Panosu | 20.1–20.3 | Kuzey Yıldızı satış panosu |

---

## 4. GÖRSEL ÜRETİM PLANI

Toplam **60 görsel**. Hepsi özgün SVG; erişilebilir (`role="img"`, `<title>`, `<desc>`).

| Tür | Adet |
|---|---|
| Ekran/arayüz maketi | 14 |
| Formül akış şeması | 16 |
| Tablo/karşılaştırma | 12 |
| Zaman çizelgesi/takvim | 6 |
| Grafik örneği | 7 |
| Ağaç/karar diyagramı | 5 |

---

## 5. KOD ÖRNEKLERİ PLANI

- **Toplam:** 120'den fazla formül/VBA bloğu
- **Diller:** Excel formülü (%65), VBA (%22), Power Query M (%8), SQL (%3), metin (%2)
- **Kural:** `...` gibi kısaltma yok; her formül ve yordam tam yazılır
- **Dosya adları:** `ETOPLA.xlsx`, `DuseyAra.xlsx`, `Rapor.bas`, `Sorgu.m` gibi gerçekçi

---

## 6. DİPNOT PLANI

| Bölüm | Dipnot |
|---|---|
| 1–5 | 20 |
| 6–10 | 20 |
| 11–15 | 20 |
| 16–20 | 20 |
| **Toplam** | **80** |

---

## 7. SENARYO HARİTASI

| Bölüm | Senaryo | Sektör |
|---|---|---|
| 1 | Şube raporlarının birleştirilmesi | Perakende |
| 2 | Kopyalanınca bozulan başvuru | Muhasebe |
| 3 | Kademeli prim hesabı | Satış |
| 4 | Bölge bazlı satış özeti | Perakende |
| 5 | Personel unvan eşleştirme | İnsan kaynakları |
| 6 | İki boyutlu fiyat tablosu | Üretim |
| 7 | Ad-soyad ve adres ayrıştırma | Lojistik |
| 8 | Vade ve gecikme faizi | Finans |
| 9 | Kuruş farkı kapatma | Muhasebe |
| 10 | Sınav sonuç dağılımı | Eğitim |
| 11 | Yatırım geri dönüş süresi | Finans |
| 12 | Gecikmiş alacak takibi | Finans |
| 13 | Sipariş formu doğrulama | Üretim |
| 14 | Depo stok listesi | Lojistik |
| 15 | Aylık satış pivotu | Perakende |
| 16 | Büyüyen veri aralığı | Bilişim |
| 17 | Yönetim sunumu grafiği | Yönetim |
| 18 | Üç şubeden veri birleştirme | Perakende |
| 19 | Tekrarlayan rapor makrosu | Muhasebe |
| 20 | Satış panosu teslimi | Perakende |

---

## 8. DOSYA YAPISI

```
C:\book\kitaplik\ileri_excel_kullanimi\
├── ICINDEKILER.md
├── index.html
├── icindekiler.html
├── dipnotlar.html
├── kaynakca.html
├── sozluk.html
├── bolumler\bolum_01.html … bolum_20.html
├── gorseller\sekil_1_1.svg …
├── cikti\ileri_excel_kullanimi.html
└── indir\ileri_excel_kullanimi.epub
    indir\ileri_excel_kullanimi.pdf
```

---

## 9. BÖLÜM ŞABLONU

1. Ekmek kırıntısı · 2. Başlık ve özet · 3. `callout-goals` · 4. Yedi alt başlık (`section#konu-N`)
5. En az üç `figure` · 6. Tıklanabilir dipnotlar · 7. `callout-scenario` · 8. `callout-warning`
9. `callout-tip` · 10. Altı soru + çözüm · 11. Gezinme · 12. `toc-sidebar`

---

## 10. KALİTE GÜVENCESİ

- [ ] Bölüm başına ≥6 soru, ≥3 görsel, ≥5 kod bloğu
- [ ] Tüm bağlantılar çalışır, dipnotlar karşılıklı
- [ ] Yasaklı kurum adı ve yabancı özel ad yok
- [ ] Kod kısaltması yok
- [ ] `kontrol.py` 0 hata / 0 uyarı
- [ ] EPUB geçerli, PDF A4
- [ ] Portalda kart `Tamamlandı`, 20 bölüm
- [ ] SVG'lerde taşma yok (tarayıcı ölçümü)

---

## 11. ONAY

Plan onaylanmıştır (kullanıcı sıralı üretim talimatı verdi). Sırasıyla: görseller → 20 bölüm →
dipnotlar → yardımcı sayfalar → kapak → denetim → derleme (HTML/EPUB/PDF) → portal.
