# DERİN ÖĞRENME
## Üretim Planı ve İçindekiler Tasarımı

> **Belge türü:** ADIM 1 üretim planı
> **Hedef kitap:** `C:\book\kitaplik\derin_ogrenme\`
> **Kaynak klasör:** `C:\book\Derin Öğrenme\`
> **Planlanan çıktı:** 20 bölüm, bağımsız HTML5 web kitabı, EPUB ve PDF
> **Dil:** %100 Türkçe anlatım; Python, PyTorch/TensorFlow API adları, kabuk komutları özgün

---

## 1. KAYNAK TARAMA RAPORU

### 1.1. Tarama Yöntemi

- `C:\book\Derin Öğrenme\` kök dizini taranmıştır; alt klasör yoktur, 11 dosya kök dizindedir.
- 9 PDF PyMuPDF ile, 2 DOCX python-docx ile metne dönüştürülmüştür.
- İki PDF (Yapay Zeka ve Makina Öğrenmesi, Makine Öğrenmesi) yalnızca görüntü katmanı taşıdığı için
  metin çıkarımı sınırlı kalmış; aynı eserlerin DOCX sürümleri kullanılmıştır.

### 1.2. Dosya Envanteri

| # | Dosya | Biçim | Sayfa/Paragraf | Ana Katkı Alanı |
|---|-------|-------|----------------|-----------------|
| 1 | Derin Öğrenme | PDF | 145 | Nöron, ağırlık, sapma, aktivasyon, ileri/geri yayılım, CNN, RNN, kaybolan gradyan |
| 2 | TensorFlow ile Derin Öğrenme | PDF | 161 | Görüntü işleme, OpenCV, kurulum, obje tanıma, TensorFlow akışı |
| 3 | Projelerle Yapay Zekâ ve Bilgisayarlı Görü | PDF | 609 | Benzerlik algoritmaları, bulanık mantık, klasik ML, derin öğrenme projeleri |
| 4 | Yapay Zekâ | PDF | 385 | Yapay zekâ tarihi, arama, bilgi gösterimi, öğrenme |
| 5 | Makina Öğrenmesi | PDF | 321 | Denetimli/denetimsiz öğrenme, model değerlendirme |
| 6 | Yapay Zekâ ve Makina Öğrenmesi | DOCX | 1.841 paragraf | Kapsamlı ML/DL çerçevesi, ölçütler, uygulama örnekleri |
| 7 | Makine Öğrenmesi | DOCX | 1.426 paragraf | Temel kavramlar, algoritma aileleri, değerlendirme |
| 8 | Yapay Zeka Yöntemleri ile Uzaktan Eğitim | PDF | 152 | Eğitimde veri madenciliği ve model uygulaması |
| 9 | Akademisyenler için Üretken Yapay Zekâ Rehberi | PDF | 25 | Üretken YZ, istem mühendisliği, etik, doğrulama |
| 10 | Öğrenciler için Üretken Yapay Zekâ Rehberi | PDF | 17 | Öğrenme sürecinde ÜYZ kullanımı, sınırlar |
| 11 | (5 numaralı eserin PDF sürümü) | PDF | 281 | Görüntü katmanı; metin DOCX'ten alınmıştır |

**Toplam:** yaklaşık 2.500 sayfa, 3,3 milyon karakter.

### 1.3. Ortak Müfredat Omurgası

1. Yapay zekâ → makine öğrenmesi → derin öğrenme ayrımı ve tarihsel gelişim
2. Öğrenme türleri; yanlılık–varyans; temsil öğrenme
3. Nöron modeli, algılayıcı, doğrusal ayrılabilirlik, XOR sınırı
4. Çok katmanlı ağlar, ileri yayılım, tensör boyutları
5. Aktivasyon fonksiyonları, softmax, doygunluk
6. Kayıp fonksiyonları, eğitim döngüsü, eğri okuma
7. Geri yayılım, zincir kuralı, otomatik türev
8. Gradyan inişi, momentum, Adam, yığın boyutu
9. Aşırı öğrenme, düzenlileştirme, bırakma, erken durdurma
10. Normalizasyon, ağırlık başlatma
11. Veri hazırlama, çoğaltma, dengesizlik
12. Evrişim, havuzlama, dolgu, CNN yığını
13. CNN mimarileri, artık bloklar, transfer öğrenme
14. RNN, LSTM, GRU
15. Dikkat, Transformer, konum kodlaması
16. Büyük dil modelleri, istem mühendisliği, RAG
17. Otokodlayıcı, VAE, GAN
18. Pekiştirmeli öğrenme, Q-öğrenme, keşif dengesi
19. Değerlendirme, yorumlanabilirlik, etik
20. Uçtan uca proje: veri hattından servise

### 1.4. Çevrimiçi Kaynaklar

| Kaynak | Kullanım |
|--------|----------|
| `https://www.geeksforgeeks.org/` | Kavram doğrulama, güncel terminoloji |
| `https://www.geeksforgeeks.org/machine-learning/` | Algoritma aileleri, ölçütler |
| `https://pytorch.org/docs/` | API doğruluğu |
| `https://www.tensorflow.org/` | Keras katmanları, eğitim döngüsü |
| `https://scikit-learn.org/` | Ölçütler ve veri bölme |

### 1.5. Kurum ve İsim Dönüşümleri

| Kaynakta | Kitapta |
|---|---|
| İstanbul Üniversitesi | Gazi Üniversitesi |
| Anadolu Üniversitesi | Hacı Bayram-ı Veli Üniversitesi |
| Atatürk Üniversitesi | Hacettepe Üniversitesi |
| Yazar adları | Tamamen farklı Türkçe adlar |
| Yabancı örnek adlar | Ahmet, Serhat, Kerem, Elif, Selin, Burak; Anadolu Bilişim A.Ş., Kuzey Yıldızı Lojistik, Ege Sağlık Grubu |

---

## 2. KİTABIN KİMLİĞİ

- **Ad:** Derin Öğrenme
- **Alt başlık:** Sinir Ağlarının Matematiğinden Üretime
- **Hedef kitle:** Programlama temeli olan öğrenciler, veri bilimiyle ilgilenen geliştiriciler, mühendislik öğrencileri
- **Sürüm odağı:** PyTorch 2.x ve Keras 3 sözdizimi, modern Transformer mimarisi
- **Bölüm sayısı:** 20
- **Görsel:** 60 özgün SVG
- **Dipnot:** 80 (bölüm başına 4)
- **Değerlendirme sorusu:** 120 (bölüm başına 6)

---

## 3. BÖLÜMLER

| # | Başlık | Şekiller | Senaryo |
|---|--------|----------|---------|
| 1 | Derin Öğrenmeye Giriş ve Tarihsel Gelişim | 1.1–1.3 | Ege Sağlık Grubu'nun görüntü arşivi |
| 2 | Makine Öğrenmesinden Derin Öğrenmeye | 2.1–2.3 | Pazarlama verisinde temsil öğrenme |
| 3 | Nöron Modeli ve Algılayıcı | 3.1–3.3 | Kalite kontrolünde eşik kararı |
| 4 | Çok Katmanlı Ağlar ve İleri Yayılım | 4.1–4.3 | Boyut uyuşmazlığı hatası |
| 5 | Aktivasyon Fonksiyonları | 5.1–5.3 | Doygunluk yüzünden duran eğitim |
| 6 | Kayıp Fonksiyonları ve Eğitim Döngüsü | 6.1–6.3 | Yanlış kayıp seçimi |
| 7 | Geri Yayılım ve Otomatik Türev | 7.1–7.3 | Elle gradyan kontrolü |
| 8 | Gradyan İnişi ve Optimizasyon | 8.1–8.3 | Öğrenme oranı ızgarası |
| 9 | Aşırı Öğrenme ve Düzenlileştirme | 9.1–9.3 | Küçük veri kümesinde bırakma |
| 10 | Normalizasyon ve Başlatma | 10.1–10.3 | Derin ağda eğitimin yakınsaması |
| 11 | Veri Hazırlama ve Çoğaltma | 11.1–11.3 | Dengesiz sınıf ve yanıltıcı doğruluk |
| 12 | Evrişimli Sinir Ağları | 12.1–12.3 | Ürün ayıklama hattı |
| 13 | CNN Mimarileri ve Transfer Öğrenme | 13.1–13.3 | Az veriyle sınıflandırma |
| 14 | Yinelemeli Ağlar | 14.1–14.3 | Destek talebi sınıflandırma |
| 15 | Dikkat ve Transformer | 15.1–15.3 | Uzun metinlerde bağlam |
| 16 | Büyük Dil Modelleri ve İstem Mühendisliği | 16.1–16.3 | Şirket içi bilgi asistanı |
| 17 | Otokodlayıcılar ve Üretken Modeller | 17.1–17.3 | Üretim hattında anormallik |
| 18 | Pekiştirmeli Öğrenme | 18.1–18.3 | Depo robotu rota öğrenmesi |
| 19 | Değerlendirme, Yorumlanabilirlik ve Etik | 19.1–19.3 | Sağlıkta model denetimi |
| 20 | Uçtan Uca Proje | 20.1–20.3 | Kuzey Yıldızı Lojistik hasar tespiti |

---

## 4. BÖLÜM ŞABLONU

1. Ekmek kırıntısı · 2. Başlık ve özet · 3. `callout-goals` · 4. Yedi alt başlık (`section#konu-N`)
5. En az üç `figure` · 6. Tıklanabilir dipnotlar · 7. `callout-scenario` · 8. `callout-warning`
9. `callout-tip` · 10. Altı soru + çözüm · 11. Gezinme · 12. `toc-sidebar`

---

## 5. KALİTE GÜVENCESİ

- [ ] Bölüm başına ≥6 soru, ≥3 görsel, ≥5 kod bloğu
- [ ] Tüm bağlantılar çalışır, dipnotlar karşılıklı
- [ ] Yasaklı kurum adı ve yabancı özel ad yok
- [ ] Kod kısaltması yok
- [ ] `kontrol.py` 0 hata / 0 uyarı
- [ ] EPUB geçerli, PDF A4
- [ ] Portalda kart `Tamamlandı`, 20 bölüm
- [ ] SVG'lerde taşma yok (tarayıcı ölçümü)

---

## 6. ONAY

Plan onaylanmıştır (kullanıcı "geç" talimatı verdi). Sırasıyla: görseller → 20 bölüm →
dipnotlar → yardımcı sayfalar → kapak → denetim → derleme (HTML/EPUB/PDF) → portal.
