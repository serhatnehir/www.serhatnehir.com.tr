# MAKİNE ÖĞRENİMİ
## Üretim Planı ve İçindekiler Tasarımı

> **Belge türü:** ADIM 1 üretim planı
> **Hedef kitap:** `C:\book\kitaplik\makine_ogrenimi\`
> **Kaynak klasör:** `C:\book\Makine Öğrenimi\`
> **Planlanan çıktı:** 20 bölüm, bağımsız HTML5 web kitabı, EPUB ve PDF
> **Dil:** %100 Türkçe anlatım; Python, scikit-learn API adları ve formüller özgün

---

## 1. KAYNAK TARAMA RAPORU

### 1.1. Tarama Yöntemi

- `C:\book\Makine Öğrenimi\` kök dizini taranmıştır; alt klasör yoktur, 12 dosya vardır.
- 2 DOCX python-docx ile, 10 PDF PyMuPDF ile metne dönüştürülmüştür.
- `Elif Kartal - Makina Öğrenmesi.pdf` ve iki DOCX dosyası, Türkçe karakter kodlaması bozuk
  olduğu için başlık yapısı ve içerik doğrulaması manuel yapılmıştır.

### 1.2. Dosya Envanteri

| # | Dosya | Biçim | Hacim | Ana Katkı Alanı |
|---|-------|-------|-------|-----------------|
| 1 | Yapay Zeka ve Makina Öğrenmesi | DOCX | 363.835 karakter | 10 ünite: kavramlar, süreç, algoritmalar, değerlendirme |
| 2 | Makine Öğrenmesi (Orhan Er) | DOCX | 219.719 karakter | 9 bölüm: türler, KNN, SVM, Bayes, K-Means, Apriori, metrikler, etik |
| 3 | Makina Öğrenmesi | PDF | 321 sayfa | Doğrusal/lojistik regresyon, sınıflandırma, değerlendirme |
| 4 | Yapay Zeka | PDF | 385 sayfa | Yapay zekâ tarihi, arama, bilgi gösterimi |
| 5 | Derin Öğrenme | PDF | 145 sayfa | (Derin Öğrenme kitabında kullanıldı) |
| 6 | Projelerle Yapay Zekâ ve Bilgisayarlı Görü | PDF | 609 sayfa | Benzerlik, bulanık mantık, klasik ML, proje |
| 7 | TensorFlow ile Derin Öğrenme | PDF | 161 sayfa | (Derin Öğrenme kitabında kullanıldı) |
| 8–12 | Diğer | PDF | — | Kapsam doğrulaması |

**Toplam (kitaba özgü):** ~1.100 sayfa, 1,1 milyon karakter.

### 1.3. Ortak Müfredat Omurgası

1. Yapay zekâ → makine öğrenmesi → veri madenciliği ayrımı; tarihsel gelişim
2. Makine öğrenimi süreci: problem → veri → model → değerlendirme → dağıtım
3. Python ekosistemi: NumPy, pandas, matplotlib, scikit-learn
4. Öğrenme türleri: denetimli, denetimsiz, pekiştirmeli, yarı denetimli, transfer
5. Veri hazırlama: eksik değer, aykırı değer, kodlama, normalizasyon
6. Eğitim/test bölme, çapraz doğrulama, sızıntı
7. Doğrusal regresyon: en küçük kareler, katsayı yorumu, varsayımlar
8. Lojistik regresyon: olasılık, odds, eşik
9. KNN: mesafe, k seçimi, ölçekleme zorunluluğu
10. Naive Bayes: koşullu olasılık, bağımsızlık varsayımı
11. SVM: marj, çekirdek hilesi, C ve gamma
12. Karar ağaçları: bölme ölçütü, budama, aşırı öğrenme
13. Topluluklar: bagging, boosting, Random Forest, Gradient Boosting
14. K-Means: atama-güncelleme, dirsek yöntemi, başlatma
15. Hiyerarşik kümeleme ve DBSCAN
16. Birliktelik kuralları: destek, güven, lift, Apriori
17. Boyut indirgeme: PCA, açıklanan varyans, TSNE
18. Değerlendirme: karışıklık matrisi, kesinlik/duyarlılık/F1, ROC-AUC, R²
19. Hiperparametre arama, özellik seçimi, model karşılaştırma
20. Uçtan uca proje ve etik

### 1.4. Çevrimiçi Kaynaklar

| Kaynak | Kullanım |
|--------|----------|
| `https://www.geeksforgeeks.org/machine-learning/` | Algoritma aileleri, ölçütler |
| `https://scikit-learn.org/stable/user_guide.html` | API doğruluğu |
| `https://pandas.pydata.org/docs/` | Veri işleme |
| `https://learn.microsoft.com/tr-tr/` | Genel kavram doğrulama |

### 1.5. Kurum ve İsim Dönüşümleri

| Kaynakta | Kitapta |
|---|---|
| İstanbul Üniversitesi | Gazi Üniversitesi |
| Anadolu Üniversitesi | Hacı Bayram-ı Veli Üniversitesi |
| Atatürk Üniversitesi | Hacettepe Üniversitesi |
| Yazar adları | Tamamen farklı Türkçe adlar |
| Örnek adlar | Serhat Nehir, Ahmet Yıldırım, Elif Demir, Kerem Şahin, Selin Aydın, Burak Yıldırım |
| Örnek kurumlar | Kuzey Yıldızı Lojistik, Anadolu Bilişim A.Ş., Ege Sağlık Grubu, Yıldız Perakende |

---

## 2. KİTABIN KİMLİĞİ

- **Ad:** Makine Öğrenimi
- **Alt başlık:** Veriden Modelle Karara
- **Hedef kitle:** Veri analisti adayları, Python bilen geliştiriciler, mühendislik öğrencileri
- **Sürüm odağı:** scikit-learn 1.x, pandas 2.x; klasik ML algoritmaları
- **Bölüm sayısı:** 20
- **Görsel:** 60 özgün SVG
- **Dipnot:** 80 (bölüm başına 4)
- **Değerlendirme sorusu:** 120 (bölüm başına 6)

---

## 3. BÖLÜMLER

| # | Başlık | Şekiller | Senaryo |
|---|--------|----------|---------|
| 1 | Makine Öğrenimine Giriş | 1.1–1.3 | Sigorta hasar tahmini kararı |
| 2 | Python Ekosistemi ve Araçlar | 2.1–2.3 | Ortam kurulumunda sürüm çatışması |
| 3 | Öğrenme Türleri | 3.1–3.3 | Etiketsiz veriden müşteri segmenti |
| 4 | Makine Öğrenimi Süreci | 4.1–4.3 | Yanlış tanımlanmış problem |
| 5 | Veri Keşfi ve Kalite | 5.1–5.3 | Eksik ve aykırı değer |
| 6 | Öznitelik Mühendisliği ve Ölçekleme | 6.1–6.3 | Kategorik değişken kodlama |
| 7 | Eğitim, Test ve Çapraz Doğrulama | 7.1–7.3 | Sızan test verisi |
| 8 | Doğrusal Regresyon | 8.1–8.3 | Fiyat tahmini |
| 9 | Lojistik Regresyon | 9.1–9.3 | Kredi riski |
| 10 | K-En Yakın Komşuluk | 10.1–10.3 | Ürün sınıflandırma |
| 11 | Naive Bayes | 11.1–11.3 | Destek talebi etiketleme |
| 12 | Destek Vektör Makineleri | 12.1–12.3 | Görüntü sınıflandırma |
| 13 | Karar Ağaçları | 13.1–13.3 | Müşteri kaybı |
| 14 | Topluluk Yöntemleri | 14.1–14.3 | Talep tahmini |
| 15 | K-Means Kümeleme | 15.1–15.3 | Mağaza müşteri segmenti |
| 16 | Hiyerarşik Kümeleme ve DBSCAN | 16.1–16.3 | Konum kümeleme |
| 17 | Birliktelik Kuralları | 17.1–17.3 | Market sepet analizi |
| 18 | Boyut İndirgeme | 18.1–18.3 | Yüksek boyutlu metin verisi |
| 19 | Model Değerlendirme ve Seçim | 19.1–19.3 | Dengesiz veride yanıltıcı doğruluk |
| 20 | Uçtan Uca Proje ve Etik | 20.1–20.3 | Kuzey Yıldızı talep tahmini |

---

## 4. GÖRSEL ÜRETİM PLANI

Toplam **60 görsel**. Hepsi özgün SVG; erişilebilir (`role="img"`, `<title>`, `<desc>`).

| Tür | Adet |
|---|---|
| Karar ağacı/akış | 14 |
| Veri dağılımı grafiği | 13 |
| Algoritma şeması | 12 |
| Karşılaştırma tablosu | 9 |
| Süreç hattı | 7 |
| Matris/karışıklık gösterimi | 5 |

---

## 5. KOD ÖRNEKLERİ PLANI

- **Toplam:** 120'den fazla Python bloğu
- **Kitaplıklar:** pandas, NumPy, scikit-learn, matplotlib
- **Kural:** `...` gibi kısaltma yok; her örnek çalışır hâlde
- **Dosya adları:** `veri_hazirla.py`, `model_egit.py`, `degerlendir.py` gibi gerçekçi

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
| 1 | Hasar tahmini kararı | Sigorta |
| 2 | Sürüm çatışması | Bilişim |
| 3 | Etiketsiz segmentasyon | Perakende |
| 4 | Yanlış problem tanımı | Lojistik |
| 5 | Eksik veri | Sağlık |
| 6 | Kategorik kodlama | E-ticaret |
| 7 | Test sızıntısı | Finans |
| 8 | Fiyat tahmini | Gayrimenkul |
| 9 | Kredi riski | Bankacılık |
| 10 | Ürün sınıflandırma | Üretim |
| 11 | Talep etiketleme | Destek |
| 12 | Görüntü sınıflandırma | Kalite kontrol |
| 13 | Müşteri kaybı | Telekom |
| 14 | Talep tahmini | Perakende |
| 15 | Mağaza segmenti | Perakende |
| 16 | Konum kümeleme | Lojistik |
| 17 | Sepet analizi | Market |
| 18 | Metin boyut indirgeme | Yayıncılık |
| 19 | Dengesiz veri | Dolandırıcılık |
| 20 | Uçtan uca proje | Lojistik |

---

## 8. DOSYA YAPISI

```
C:\book\kitaplik\makine_ogrenimi\
├── ICINDEKILER.md
├── index.html
├── icindekiler.html
├── dipnotlar.html
├── kaynakca.html
├── sozluk.html
├── bolumler\bolum_01.html … bolum_20.html
├── gorseller\sekil_1_1.svg …
├── cikti\makine_ogrenimi.html
└── indir\makine_ogrenimi.epub
    indir\makine_ogrenimi.pdf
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
