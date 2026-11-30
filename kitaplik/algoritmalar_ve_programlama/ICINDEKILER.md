# ALGORİTMALAR VE PROGRAMLAMA
## Kapsamlı Kitap Üretim Planı ve İçindekiler Tasarımı

> **Belge türü:** ADIM 1 üretim planı  
> **Hedef kitap:** `C:\book\Algoritmalar ve Programlama\`  
> **Planlanan çıktı:** 17 bölüm, bağımsız HTML5 web kitabı, tek parça PDF sürümü  
> **Dil:** %100 Türkçe anlatım; kod, HTML, CSS, SQL ve komut satırı özgün sözdizimiyle

---

## 1. KAYNAK TARAMA RAPORU

### 1.1. Tarama Yöntemi

- `C:\book\Algoritmalar ve Programlama\` kök dizini ve **tüm alt dizinleri** özyinelemeli (`os.walk` eşdeğeri) taranmıştır.
- Kaynak klasöründe **alt klasör bulunmamaktadır**; 18 adet dosya doğrudan kök dizinde yer almaktadır.
- PDF dosyaları PyMuPDF ile sayfa sayfa metne dönüştürülmüş, DOCX dosyası `python-docx` ile paragraf paragraf çözümlenmiştir.
- Üretim çıktıları (`index.html`, `icindekiler.html`, `bolumler\`, `gorseller\`, `cikti\` vb.) henüz oluşturulmadığı için tarama kapsamına dâhil edilmemiştir.
- Üç PDF tarama (görüntü) tabanlı olduğu için metin katmanı içermemektedir; bu dosyalar envanterde işaretlenmiş, görsel sayfa incelemesiyle desteklenmek üzere planlanmıştır.

### 1.2. Özyinelemeli Dosya Envanteri

| # | Dosya | Biçim | Sayfa / Paragraf | Metin Katmanı | Ana Katkı Alanı |
|---|-------|-------|------------------|---------------|-----------------|
| 1 | `Algoritma Ders Notları.pdf` | PDF | 24 sayfa | Var (22.686 karakter) | Algoritma örnekleri, akış diyagramı sezgisi |
| 2 | `Anadolu Üniversitesi - Bilgisayar ve Programlamaya Giriş.pdf` | PDF | 170 sayfa | Var (408.056 karakter) | Bilgisayar tarihi, mimari, sayı sistemleri, veri saklama, programlama dilleri |
| 3 | `Atatürk Üniversitesi - Programlamanın Temelleri.pdf` | PDF | 320 sayfa | Var (550.832 karakter) | 14 ünite: C++ temelleri, akış diyagramları, karar/döngü/fonksiyon/dizi/dosya/OOP/hata ayıklama |
| 4 | `Burcu Yılmazel - Sevcan Yılmaz Gündüz - Alper Kürşat Uysal - Algoritmalar ve Programlama.pdf` | PDF | 181 sayfa | Var (349.412 karakter) | 8 ünite: algoritma, veri yapıları, ağaçlar, tasarım, analiz, arama, sıralama, çizgeler |
| 5 | `Bülent Çobanoğlu - Algoritma Geliştirme ve Veri Yapıları.pdf` | PDF | 263 sayfa | **Yok (taranmış)** | Algoritma geliştirme, veri yapıları (görsel inceleme ile desteklenecek) |
| 6 | `Fahrettin Erdinç - Yeni Başlayanlar İçin C# ile Algoritmalara ve Programcılığa Giriş.pdf` | PDF | 273 sayfa | **Yok (taranmış)** | C# ile algoritma ve programcılık temelleri (görsel inceleme) |
| 7 | `Fatih Kaplan - Bilgisayar Mühendisliğine Giriş.pdf` | PDF | 345 sayfa | Var (508.053 karakter) | Donanım, işletim sistemleri, yazılım mühendisliği, veri tabanı, ağlar |
| 8 | `H. Burak Tungut - Algoritma ve Programlama Mantığı.pdf` | PDF | 318 sayfa | Var (338.578 karakter) | Algoritma mantığı, akış diyagramları, Java/C++ örnekleri, uygulama bölümü |
| 9 | `H. Turgut Uyar - Programlamaya Giriş Ders Notları.pdf` | PDF | 191 sayfa | Var (265.170 karakter) | C/C++ ile programlamaya giriş, sayısal yöntemler, sıralama |
| 10 | `Kadir Çamoğlu - Algoritmalar.pdf` | PDF | 393 sayfa | Var (369.720 karakter) | Algoritma kavramı, akış diyagramları, sözde kod, sıralama/arama, veri yapıları |
| 11 | `Kadir Çamoğlu - Programlama ve Veritabanı Mantığı.pdf` | PDF | 483 sayfa | Var (531.443 karakter) | Programlama dili temelleri, veri tipleri, kontrol akışı, diziler, OOP, hata ayıklama, SQL |
| 12 | `Kerem Köseoğlu - Programcılık Mantığı.pdf` | PDF | 353 sayfa | **Yok (taranmış)** | Programcılık mantığı (görsel inceleme) |
| 13 | `Milli Eğitim Bakanlığı - Temel Algoritmalar.pdf` | PDF | 47 sayfa | Var (45.339 karakter) | Sıralama, arama, hash, kod iyileştirme |
| 14 | `Mustafa Aksu - Algoritma.pdf` | PDF | 66 sayfa | Var (93.397 karakter) | Problem çözme, algoritma, akış diyagramları, Pascal uygulamaları |
| 15 | `İAÜ - Algoritma ve Programlamaya Giriş.pdf` | PDF | 374 sayfa | Var (251.388 karakter) | Akış şeması sembolleri, Pascal, C, örnek uygulamalar |
| 16 | `İstanbul Üniversitesi - Algoritmalar (Slayt).pdf` | PDF | 295 sayfa | Var (131.603 karakter) | Algoritma tanımları, ifade yöntemleri, C++ örnekleri |
| 17 | `İstanbul Üniversitesi - Algoritmalar ve Programlamaya Giriş.docx` | DOCX | 1.892 paragraf | Var (213.845 karakter) | Algoritma, akış şemaları, C++ programlama, fonksiyonlar, diziler |
| 18 | `İstanbul Üniversitesi - Algoritmalar.pdf` | PDF | 107 sayfa | Var (131.237 karakter) | Algoritma kavramı, analiz, arama/sıralama, veri yapıları |

**Toplam:** 18 dosya, 3'ü taranmış PDF, 15'i metin katmanlı kaynak. Yaklaşık **4,6 milyon karakter** çözümlenmiş kaynak metni.

### 1.3. Kaynaklardan Çıkarılan Ortak Müfredat Omurgası

Kaynakların tümü karşılaştırıldığında şu ortak konu hattı öne çıkmaktadır:

1. Bilgisayarın çalışma modeli, donanım-yazılım ayrımı, programlama dillerinin seviyeleri
2. Sayı sistemleri, ikilik/onaltılık dönüşümler, veri temsili, bellek hiyerarşisi
3. Algoritma tanımı, özellikleri, problem çözme adımları
4. Doğal dil, sözde kod ve akış şeması ile gösterim
5. Değişken, sabit, veri türü, operatör ve ifade kavramları
6. Koşullu yapılar, mantıksal operatörler, iç içe kararlar
7. Döngüler, sayaç/akümülatör kalıpları, iç içe döngüler
8. Fonksiyonlar, parametre geçişi, kapsam (scope), modülerlik
9. Diziler, çok boyutlu diziler, matris işlemleri
10. Karakter dizileri, metin arama/değiştirme/doğrulama
11. Dosya okuma-yazma, kalıcı veri, hata denetimi
12. Nesne yönelimli programlama: sınıf, nesne, kapsülleme, kalıtım, çok biçimlilik
13. Hata ayıklama, test stratejileri, kod kalitesi
14. Asimptotik analiz, Big-O/Omega/Theta, zaman-uzay karmaşıklığı
15. Doğrusal ve ikili arama; baloncuk, seçmeli, araya sokma, hızlı, birleştirmeli, yığın sıralaması
16. Özyineleme, böl-yönet, açgözlü, dinamik programlama, geri izleme
17. Bağlı listeler, yığınlar, kuyruklar, ağaçlar, hash tabloları, çizgeler
18. BFS, DFS, Dijkstra, topolojik sıralama, minimum yayılan ağaç

### 1.4. Çevrimiçi Kaynaklar

| Kaynak | Kullanım Amacı |
|--------|----------------|
| `https://www.geeksforgeeks.org/` | Genel kavram doğrulama, güncel terminoloji |
| `https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/` | DSA öğrenme yolu, karmaşıklık analizi, arama/sıralama/veri yapısı sınıflandırması |
| GeeksforGeeks alt sayfaları (Big-O, recursion, sorting, searching, linked list, stack, queue, tree, graph, DP, greedy, backtracking) | Bölüm 13-16'nın teknik kapsamını doğrulama ve güncel örnek çeşitliliği |

> Çevrimiçi kaynaklardan yalnızca bu kitabın kapsamına giren DSA konuları alınmıştır. Web geliştirme, veri tabanı, makine öğrenimi gibi diğer kitaplara ait konular bu kitaba dâhil edilmemiştir.

### 1.5. Kurum ve Özel İsim Dönüşümleri

Planlanan metinlerde aşağıdaki dönüşümler uygulanacaktır:

| Kaynakta geçen | Kitapta kullanılacak |
|----------------|----------------------|
| İstanbul Üniversitesi | Gazi Üniversitesi |
| Anadolu Üniversitesi | Hacı Bayram-ı Veli Üniversitesi |
| Atatürk Üniversitesi | Hacettepe Üniversitesi |
| Kaynak yazar/eğitmen adları | Tamamen farklı Türkçe adlar |
| Yabancı örnek kişi/şirket adları | Ahmet, Serhat, Kerem, Elif, Anadolu Bilişim A.Ş., Kuzey Yıldızı Lojistik gibi özgün Türkçe adlar |

Kitapta hiçbir kaynak cümlesi birebir kopyalanmayacak; tüm anlatım, tablo, örnek ve senaryolar özgün olarak yeniden kaleme alınacaktır.

---

## 2. KİTABIN KİMLİĞİ

- **Ad:** Algoritmalar ve Programlama
- **Alt başlık:** Problem Çözmeden Uygulamaya, Temellerden Veri Yapılarına
- **Hedef kitle:** Programlamaya yeni başlayanlar, bilgisayar mühendisliği/bilişim bölümü öğrencileri, meslek yüksekokulu öğrencileri, kariyer değiştirenler ve algoritma temellerini sağlamlaştırmak isteyen geliştiriciler
- **Öğretim yaklaşımı:** Kavram → görsel model → adım adım uygulama → gerçek hayat senaryosu → hata tuzağı → değerlendirme
- **Örnek dil politikası:** Kavramlar dilden bağımsız anlatılacak; uygulamalar ağırlıklı olarak **C++** ve **Python** ile gösterilecek, yeri geldiğinde C# ve Java karşılaştırmaları verilecek
- **Bölüm sayısı:** 17
- **Üretilen görsel sayısı:** 58
- **Üretilen tam kod örneği:** 101
- **Üretilen dipnot:** 68
- **Her bölümde değerlendirme sorusu:** 6 (toplam 102)

---

## 3. ANA BÖLÜMLER, ALT BAŞLIKLAR VE TEKNİK KAPSAM

### BÖLÜM 1 — Bilgisayar Bilimi ve Programlamaya Giriş

**Dosya:** `bolumler/bolum_01.html`  
**Amaç:** Bilgisayarın ne olduğunu, veriyi nasıl işlediğini ve programlamanın bu süreçteki yerini kavratmak.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Bilgi İşlem Makinesi Olarak Bilgisayar | `#konu-1` | Girdi-işlem-çıktı-depolama modeli, program ile veri ayrımı, otomasyon |
| Donanım Bileşenleri | `#konu-2` | CPU, ALU, kontrol birimi, yazmaçlar, RAM/ROM, ön bellek, veri yolları, çevre birimleri |
| Von Neumann Mimarisi ve Darboğaz | `#konu-3` | Komut-veri ortak belleği, getir-çöz-yürüt döngüsü, von Neumann darboğazı |
| Yazılım Katmanları | `#konu-4` | Sistem yazılımı, uygulama yazılımı, işletim sistemi, sürücüler, çekirdek |
| Programlama Dillerinin Evrimi | `#konu-5` | Makine dili, assembly, yüksek seviyeli diller, derleyici-yorumlayıcı farkı |
| Kaynak Kodun Yolculuğu | `#konu-6` | Düzenleme → önişleme → derleme → bağlama → yükleme → çalıştırma |
| Neden Algoritma Öğrenmeliyiz? | `#konu-7` | Problem çözme becerisi, performans, sürdürülebilirlik, mesleki önem |

**Görseller:**
- Şekil 1.1 — Bilgisayarın girdi-işlem-çıktı-depolama döngüsü
- Şekil 1.2 — Von Neumann mimarisi blok diyagramı
- Şekil 1.3 — Kaynak kodun derleme ve çalıştırma hattı

**Gerçek hayat senaryosu:** Bir hastanenin laboratuvar sonuçlarını kâğıt formdan dijital sisteme taşıyan ekibin, hangi katmanda hangi yazılım bileşenine ihtiyaç duyduğunu planlaması.  
**Kod örnekleri:** Python ve C++ ile "Merhaba, dünya" programı; derleme komutları; hata mesajı okuma örneği.

---

### BÖLÜM 2 — Sayı Sistemleri, Veri Temsili ve Bellek

**Dosya:** `bolumler/bolum_02.html`  
**Amaç:** Bilgisayarın veriyi ikilik düzende nasıl sakladığını ve sayı tabanları arasında nasıl dönüşüm yapıldığını öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Konumsal Sayı Sistemleri | `#konu-1` | Taban kavramı, basamak değeri, onluk/ikilik/sekizlik/onaltılık |
| Taban Dönüşümleri | `#konu-2` | Bölme-kalan yöntemi, çarpma yöntemi, gruplama, ara taban kullanımı |
| İkilik Aritmetik | `#konu-3` | Toplama, çıkarma, çarpma, bölme, işaretli sayılar, ikiye tümleyen |
| Tam Sayı ve Gerçek Sayı Temsili | `#konu-4` | Sabit noktalı, kayan noktalı (IEEE 754), taşma, yuvarlama hataları |
| Karakter Kodlaması | `#konu-5` | ASCII, genişletilmiş ASCII, Unicode, UTF-8, kod noktası |
| Görüntü, Ses ve Video Temsili | `#konu-6` | Piksel, çözünürlük, örnekleme, bit derinliği, sıkıştırma |
| Bellek Hiyerarşisi | `#konu-7` | Yazmaç, L1/L2/L3 ön bellek, RAM, SSD/HDD, yerellik ilkesi |

**Görseller:**
- Şekil 2.1 — Onluk-ikilik-onaltılık dönüşüm haritası
- Şekil 2.2 — 8 bitlik ikiye tümleyen gösterimi
- Şekil 2.3 — Bellek hiyerarşisi piramidi
- Şekil 2.4 — UTF-8 kodlama örneği

**Gerçek hayat senaryosu:** Bir belediyenin su sayaç verilerini 16 bitlik alandan 32 bitlik alana taşırken taşma riskini hesaplaması.  
**Kod örnekleri:** Python `bin()`, `hex()`, `int(..., taban)`; C++ `bitset`; ikiye tümleyen hesabı; IEEE 754 çözümlemesi.

---

### BÖLÜM 3 — Algoritma Kavramı ve Problem Çözme

**Dosya:** `bolumler/bolum_03.html`  
**Amaç:** Algoritmanın tanımını, temel özelliklerini ve problem çözme sürecindeki yerini derinlemesine ele almak.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Algoritma Nedir, Ne Değildir? | `#konu-1` | Tanım, günlük hayat örnekleri, kod ile algoritma farkı |
| Algoritmanın Beş Temel Özelliği | `#konu-2` | Girdi, çıktı, kesinlik, sonluluk, etkinlik; genellik ve doğruluk |
| Problem Çözme Süreci | `#konu-3` | Problemi anlama, girdi-çıktı belirleme, çözüm üretme, sınama |
| Problem Ayrıştırma | `#konu-4` | Alt problemlere bölme, soyutlama, sözleşme tasarımı |
| Algoritma Tasarım Stratejilerine Bakış | `#konu-5` | Kaba kuvvet, böl-yönet, açgözlü, dinamik programlama, geri izleme |
| Doğruluk ve Sınama | `#konu-6` | Örnek izleme (trace), sınır durumları, karşı örnek üretme |
| Algoritma-Sürdürülebilirlik İlişkisi | `#konu-7` | Okunabilirlik, belgeleme, bakım maliyeti |

**Görseller:**
- Şekil 3.1 — Problem çözme döngüsü
- Şekil 3.2 — Problemin alt problemlere ayrıştırılması
- Şekil 3.3 — Aynı probleme üç farklı algoritma yaklaşımı

**Gerçek hayat senaryosu:** Kuzey Yıldızı Lojistik'te kargo aktarma merkezinde paketlerin en kısa sürede dağıtılması probleminin alt problemlere ayrılması.  
**Kod örnekleri:** Aynı toplam probleminin üç farklı algoritmayla çözümü; adım sayısı karşılaştırması; hatalı algoritmanın karşı örnekle çürütülmesi.

---

### BÖLÜM 4 — Algoritma Gösterimi ve Akış Şemaları

**Dosya:** `bolumler/bolum_04.html`  
**Amaç:** Algoritmaları doğal dil, sözde kod ve akış şeması ile eksiksiz ifade etmeyi öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Doğal Dil ile Gösterim | `#konu-1` | Numaralandırma, adım yazımı, belirsizlikten kaçınma |
| Sözde Kod Standartları | `#konu-2` | Giriş/çıkış, atama, karar, döngü, fonksiyon sözde kodları |
| Akış Şeması Sembolleri | `#konu-3` | Başla/dur, işlem, giriş/çıkış, karar, döngü, bağlaç, altprogram |
| Sıralı, Koşullu ve Döngülü Akış | `#konu-4` | Doğrusal akış, dallanma, geri dönüş oku |
| Akış Şemasından Koda Geçiş | `#konu-5` | Şema elemanlarının C++/Python karşılıkları |
| Hatalı Şema Okuma | `#konu-6` | Kopuk ok, eksik başla/dur, sonsuz döngü, belirsiz karar |
| Görsel Düşünme ve İletişim | `#konu-7` | Ekip içi ortak dil, tasarım dokümanı, kod incelemesi |

**Görseller:**
- Şekil 4.1 — Akış şeması sembol kataloğu
- Şekil 4.2 — İki sayının ortalaması: akış şeması
- Şekil 4.3 — Not geçme kararı: dallanan akış
- Şekil 4.4 — 1'den N'e toplam: döngülü akış

**Gerçek hayat senaryosu:** Bir üniversite öğrenci işleri biriminin burs uygunluk kontrolünü akış şemasıyla modellemesi.  
**Kod örnekleri:** Sözde koddan Python ve C++'a birebir çeviri; iç içe karar şeması; döngü sayacı.

---

### BÖLÜM 5 — Değişkenler, Veri Türleri, Sabitler ve Operatörler

**Dosya:** `bolumler/bolum_05.html`  
**Amaç:** Verinin program içinde nasıl tutulduğunu, tür sistemini ve ifadelerin değerlendirilmesini öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Değişken Kavramı ve Bellek Modeli | `#konu-1` | İsim, tür, değer, adres; bildirim, tanımlama, başlatma |
| Temel Veri Türleri | `#konu-2` | Tam sayı, gerçek sayı, karakter, mantıksal, string; tür boyutları |
| Sabitler ve Değişmezlik | `#konu-3` | `const`, `final`, `#define`, anlamlı sabit kullanımı |
| Aritmetik Operatörler | `#konu-4` | Öncelik, birleşme, tam sayı bölmesi, mod, taşma |
| Karşılaştırma ve Mantıksal Operatörler | `#konu-5` | `==`, `!=`, `<`, `>`, `&&`, `||`, `!`; kısa devre değerlendirme |
| Atama ve Birleşik Atama | `#konu-6` | `=`, `+=`, `-=`, `*=`, `/=`, `%=`; atama ifadesinin değeri |
| Tür Dönüşümleri | `#konu-7` | Örtük/açık dönüşüm, veri kaybı, yuvarlama, doğrulama |
| İfade Değerlendirme ve Hata Ayıklama | `#konu-8` | Operatör öncelik tablosu, parantez, yaygın hatalar |

**Görseller:**
- Şekil 5.1 — Değişkenin bellekte temsili
- Şekil 5.2 — Operatör öncelik merdiveni
- Şekil 5.3 — Tür dönüşümünde veri kaybı

**Gerçek hayat senaryosu:** Bir mağazanın KDV ve indirim hesaplarında kuruş kaybını önleyecek veri türü seçimi.  
**Kod örnekleri:** C++ ve Python'da tür bildirimleri; `const` kullanımı; operatör öncelik testi; güvenli ortalama hesabı.

---

### BÖLÜM 6 — Karar Yapıları ve Mantıksal Akıl Yürütme

**Dosya:** `bolumler/bolum_06.html`  
**Amaç:** Koşullu yürütmeyi, iç içe kararları ve mantıksal ifadelerin doğruluk tablolarını kavratmak.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Koşul Nedir, Neden Gerekir? | `#konu-1` | Akış kontrolü, dallanma, deterministik karar |
| `if` / `else if` / `else` | `#konu-2` | Tek seçenek, iki seçenek, çok seçenek; blok kullanımı |
| İç İçe Kararlar | `#konu-3` | Girinti, askıda else problemi, erken çıkış |
| `switch` / `case` Yapısı | `#konu-4` | Sabit değer eşleştirme, `break`, `default`, fall-through |
| Mantıksal İfadeler ve Doğruluk Tabloları | `#konu-5` | AND/OR/NOT, De Morgan kuralları, kısa devre |
| Koşul Tasarımında Sınır Durumları | `#konu-6` | `<=` / `<` ayrımı, aralık dışı değerler, `null`/boş veri |
| Savunmacı Programlama | `#konu-7` | Girdi doğrulama, erken dönüş, anlaşılır hata mesajı |

**Görseller:**
- Şekil 6.1 — `if-else` dallanma diyagramı
- Şekil 6.2 — Çok seçenekli not değerlendirme akışı
- Şekil 6.3 — Mantık kapıları ve doğruluk tablosu

**Gerçek hayat senaryosu:** Anadolu Bilişim A.Ş.'de uzaktan çalışma izni kurallarının çok koşullu olarak modellenmesi.  
**Kod örnekleri:** Not harfi hesaplama; üçgen geçerlilik kontrolü; `switch` ile menü; De Morgan doğrulaması; girdi doğrulama.

---

### BÖLÜM 7 — Döngüler ve Tekrarlı İşlemler

**Dosya:** `bolumler/bolum_07.html`  
**Amaç:** Tekrar eden işleri döngüyle ifade etmeyi, döngü değişmezlerini ve performans etkilerini öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Tekrar Neden Gerekir? | `#konu-1` | Kod tekrarı, bakım maliyeti, ölçeklenebilirlik |
| `for` Döngüsü | `#konu-2` | Başlangıç, koşul, artış; sayaç mantığı; kapsam |
| `while` Döngüsü | `#konu-3` | Ön koşullu tekrar, bilinmeyen iterasyon sayısı |
| `do-while` Döngüsü | `#konu-4` | En az bir kez çalışma, menü örnekleri |
| İç İçe Döngüler | `#konu-5` | Çarpım tablosu, desen çizimi, matris gezinme |
| `break` ve `continue` | `#konu-6` | Erken çıkış, iterasyon atlama, okunabilirlik dengesi |
| Döngü Kalıpları | `#konu-7` | Sayma, toplama, ortalama, en büyük/en küçük, doğrulama |
| Sonsuz Döngü ve Döngü Değişmezi | `#konu-8` | Terminasyon, değişmez (invariant), hata ayıklama |

**Görseller:**
- Şekil 7.1 — `for`, `while`, `do-while` karşılaştırması
- Şekil 7.2 — İç içe döngüde yürütme sırası
- Şekil 7.3 — Döngü değişmezi örneği

**Gerçek hayat senaryosu:** Bir spor salonunun aylık üye ödemelerini ve gecikme faizlerini döngüyle hesaplaması.  
**Kod örnekleri:** Faktöriyel; asal kontrolü; yıldızlarla üçgen; çarpım tablosu; en büyük sayıyı bulma; doğrulama döngüsü.

---

### BÖLÜM 8 — Fonksiyonlar, Parametreler ve Modüler Programlama

**Dosya:** `bolumler/bolum_08.html`  
**Amaç:** Kodu yeniden kullanılabilir parçalara ayırmayı, parametre ve dönüş değeri mekanizmalarını öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Fonksiyon Neden Gerekir? | `#konu-1` | Tekrarı azaltma, soyutlama, test edilebilirlik |
| Fonksiyon Tanımı ve Çağrısı | `#konu-2` | İmza, gövde, dönüş tipi, çağrı yığını |
| Parametre ve Argüman | `#konu-3` | Değere göre geçiş, referansa göre geçiş, varsayılan parametre |
| Dönüş Değeri ve Erken Dönüş | `#konu-4` | `return`, çoklu dönüş, `void` fonksiyonlar |
| Kapsam ve Yaşam Süresi | `#konu-5` | Yerel/global değişken, blok kapsamı, gölgeleme |
| Aşırı Yükleme ve Varsayılanlar | `#konu-6` | C++ overloading, Python varsayılanları, isimlendirme |
| Modüler Tasarım | `#konu-7` | Tek sorumluluk, başlık dosyaları, paketleme |
| Test Edilebilir Fonksiyon Tasarımı | `#konu-8` | Saf fonksiyon, yan etki, birim testi |

**Görseller:**
- Şekil 8.1 — Fonksiyon çağrı yığını
- Şekil 8.2 — Değere göre / referansa göre parametre geçişi
- Şekil 8.3 — Modüler programlama katmanları

**Gerçek hayat senaryosu:** Bir muhasebe yazılımında KDV, iskonto ve kargo ücreti hesaplarının ayrı fonksiyonlara ayrılması.  
**Kod örnekleri:** Asal sayı fonksiyonu; güvenli bölme; referansla takas; varsayılan parametre; birim testi örneği.

---

### BÖLÜM 9 — Diziler, Matrisler ve Koleksiyon Mantığı

**Dosya:** `bolumler/bolum_09.html`  
**Amaç:** Aynı türden çok sayıda veriyi indeksli yapılarda saklamayı ve işlemeyi öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Dizi Kavramı ve Bellek Yerleşimi | `#konu-1` | Bitişik bellek, indeks, taban adres, boyut |
| Dizi Tanımlama ve Başlatma | `#konu-2` | Statik/dinamik diziler, başlangıç listeleri, sıfırlama |
| Dizi Gezinme ve Sınır Denetimi | `#konu-3` | `for` ile gezinme, taşma, negatif indeks |
| Dizilerde Temel Algoritmalar | `#konu-4` | Toplam, ortalama, en büyük/küçük, ters çevirme, arama |
| İki Boyutlu Diziler | `#konu-5` | Satır-sütun, matris toplama, çarpma, devrik |
| Çok Boyutlu Diziler | `#konu-6` | Üç boyutlu veri, katman/satır/sütun modeli |
| Dinamik Koleksiyonlar | `#konu-7` | `std::vector`, Python `list`, kapasite/boyut farkı |
| Performans ve Bellek Maliyeti | `#konu-8` | Erişim O(1), ekleme maliyeti, önbellek dostu yerleşim |

**Görseller:**
- Şekil 9.1 — Dizinin bellekte bitişik yerleşimi
- Şekil 9.2 — İki boyutlu dizinin satır-sütun haritası
- Şekil 9.3 — Matris çarpımı adımları

**Gerçek hayat senaryosu:** Bir okulun 30 öğrencisinin 5 sınav notunu matriste tutup ders ortalamalarını hesaplaması.  
**Kod örnekleri:** Sınav ortalaması; en yüksek not; diziyi ters çevirme; matris toplama; matris çarpımı; `vector` kullanımı.

---

### BÖLÜM 10 — Metin İşleme ve Dosya Yönetimi

**Dosya:** `bolumler/bolum_10.html`  
**Amaç:** Karakter dizilerini işlemeyi ve veriyi dosyalarda kalıcı olarak saklamayı öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Karakter Dizisi Kavramı | `#konu-1` | C stili `char[]`, `std::string`, Python `str`, sonlandırıcı karakter |
| Metin İşlemleri | `#konu-2` | Uzunluk, birleştirme, alt dizi, arama, değiştirme |
| Palindrom ve Anogram Kontrolü | `#konu-3` | İki işaretçi, frekans sayımı, normalize etme |
| Dosya Kavramı ve Akışlar | `#konu-4` | Metin/ikili dosya, dosya tanıtıcısı, tampon |
| Dosya Okuma ve Yazma | `#konu-5` | `ifstream/ofstream`, Python `open`, `with` bloğu |
| CSV ve Yapılandırılmış Veri | `#konu-6` | Ayırıcı, kaçış karakteri, başlık satırı, doğrulama |
| Hata ve Kaynak Yönetimi | `#konu-7` | Dosya yok, izin hatası, kapanmamış dosya, istisna |
| Günlük (Log) Dosyası Uygulaması | `#konu-8` | Zaman damgası, seviye, ekleme modu, döndürme |

**Görseller:**
- Şekil 10.1 — Metin dosyası okuma akışı
- Şekil 10.2 — CSV dosyasının alan haritası
- Şekil 10.3 — Dosya işlem hattı ve hata noktaları

**Gerçek hayat senaryosu:** Bir kargo şirketinin günlük teslimat CSV dosyasını okuyup geciken gönderileri raporlaması.  
**Kod örnekleri:** Palindrom kontrolü; kelime sayacı; CSV okuma; güvenli dosya yazma; log kaydı.

---

### BÖLÜM 11 — Nesne Yönelimli Programlamaya Giriş

**Dosya:** `bolumler/bolum_11.html`  
**Amaç:** Gerçek dünya varlıklarını sınıf ve nesne olarak modellemeyi öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Neden Nesne Yönelimli? | `#konu-1` | Prosedürel yaklaşımın sınırları, modelleme gücü |
| Sınıf ve Nesne | `#konu-2` | Şablon-instance ilişkisi, alanlar, metotlar, kurucu |
| Kapsülleme | `#konu-3` | `private/public/protected`, getter-setter, değişmezlik |
| Kalıtım | `#konu-4` | Üst/alt sınıf, `extends`, `: public`, kod yeniden kullanımı |
| Çok Biçimlilik | `#konu-5` | Sanal fonksiyon, override, arayüz, dinamik bağlama |
| Bileşim ve İlişkiler | `#konu-6` | Has-a / is-a, bağımlılık, UML sınıf diyagramı |
| Sınıf Tasarım İlkeleri | `#konu-7` | Tek sorumluluk, yüksek uyum, düşük bağlaşım |
| Gerçek Modelleme Atölyesi | `#konu-8` | Kütüphane, sipariş, öğrenci örnekleri |

**Görseller:**
- Şekil 11.1 — UML sınıf diyagramı: `Kitap`, `Uye`, `Odunc`
- Şekil 11.2 — Kalıtım hiyerarşisi
- Şekil 11.3 — Kapsülleme ve erişim denetimi

**Gerçek hayat senaryosu:** Bir kütüphanenin üye, kitap ve ödünç işlemlerini nesne modeliyle tasarlaması.  
**Kod örnekleri:** C++ ve Python'da sınıf tanımı; kurucu; kapsülleme; kalıtım; sanal metot; bileşim.

---

### BÖLÜM 12 — Hata Ayıklama, Test ve Kod Kalitesi

**Dosya:** `bolumler/bolum_12.html`  
**Amaç:** Hataları sistematik biçimde bulmayı, test etmeyi ve sürdürülebilir kod yazmayı öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Hata Türleri | `#konu-1` | Sözdizimi, çalışma zamanı, mantık hatası |
| Hata Mesajı Okuma | `#konu-2` | Derleyici çıktısı, satır numarası, yığın izi (stack trace) |
| Adım Adım İzleme | `#konu-3` | Kesme noktası, izleme tablosu, değişken gözleme |
| Savunmacı Programlama | `#konu-4` | Girdi doğrulama, sözleşme, erken hata |
| Birim Testi | `#konu-5` | Test durumu, beklenen/gerçek sonuç, sınır testi |
| Hata Ayıklama Stratejileri | `#konu-6` | İkili arama ile hata izolasyonu, lastik ördek, minimal tekrar |
| Kod Kalitesi | `#konu-7` | İsimlendirme, fonksiyon uzunluğu, yorum, biçimlendirme |
| Sürüm Kontrolü ve İnceleme | `#konu-8` | Git temel akışı, kod incelemesi, değişiklik kaydı |

**Görseller:**
- Şekil 12.1 — Hata türleri sınıflandırması
- Şekil 12.2 — Hata ayıklama döngüsü
- Şekil 12.3 — Test piramidi

**Gerçek hayat senaryosu:** Bir bankacılık uygulamasında faiz hesabının sınır değerlerde yanlış sonuç vermesinin testlerle bulunması.  
**Kod örnekleri:** Kasıtlı hatalı kod ve düzeltmesi; `assert`; Python `unittest`; C++ `assert`; yığın izi okuma.

---

### BÖLÜM 13 — Algoritma Analizi ve Asimptotik Karmaşıklık

**Dosya:** `bolumler/bolum_13.html`  
**Amaç:** Algoritmaların zaman ve bellek maliyetini ölçmeyi, Big-O ile karşılaştırmayı öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Neden Analiz Yaparız? | `#konu-1` | Girdi büyüklüğü, ölçeklenme, donanımdan bağımsız karşılaştırma |
| Büyüme Mertebesi | `#konu-2` | Sabit, logaritmik, doğrusal, doğrusal-logaritmik, karesel, üstel |
| Asimptotik Gösterimler | `#konu-3` | Big-O, Big-Omega, Big-Theta; üst/alt/sıkı sınır |
| En İyi, En Kötü, Ortalama Durum | `#konu-4` | Girdi dağılımı, beklenen maliyet |
| Döngü ve İç İçe Döngü Analizi | `#konu-5` | Toplama kuralı, çarpma kuralı, baskın terim |
| Özyinelemeli Analiz | `#konu-6` | Yineleme bağıntısı, Master Theorem sezgisi |
| Uzay Karmaşıklığı | `#konu-7` | Yardımcı bellek, özyineleme yığını, yerinde algoritma |
| Profil Oluşturma | `#konu-8` | Zaman ölçümü, darboğaz bulma, erken optimizasyon tuzağı |

**Görseller:**
- Şekil 13.1 — Büyüme eğrileri grafiği
- Şekil 13.2 — Big-O / Omega / Theta kümeleri
- Şekil 13.3 — Özyineleme ağacı maliyet modeli

**Gerçek hayat senaryosu:** Bir e-ticaret sitesinde 1 milyon ürün içinde arama yapan iki algoritmanın yanıt süresi karşılaştırması.  
**Kod örnekleri:** O(n), O(n²), O(log n) örnekleri; adım sayacı; çalışma süresi ölçümü; uzay maliyeti karşılaştırması.

---

### BÖLÜM 14 — Arama ve Sıralama Algoritmaları

**Dosya:** `bolumler/bolum_14.html`  
**Amaç:** Temel arama ve sıralama algoritmalarını hem sezgisel hem kod düzeyinde öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Arama Probleminin Tanımı | `#konu-1` | Anahtar, kayıt, bulunamama durumu |
| Doğrusal Arama | `#konu-2` | Sırasız veri, en iyi/en kötü durum, O(n) |
| İkili Arama | `#konu-3` | Sıralı veri şartı, orta nokta, O(log n), taşma tuzağı |
| Baloncuk Sıralaması | `#konu-4` | Komşu takası, erken çıkış optimizasyonu |
| Seçmeli ve Araya Sokma Sıralaması | `#konu-5` | En küçüğü seçme, kademeli yerleştirme |
| Hızlı Sıralama | `#konu-6` | Pivot, bölümleme, özyineleme, en kötü durum |
| Birleştirmeli Sıralama | `#konu-7` | Böl-yönet, birleştirme, kararlılık |
| Yığın Sıralaması ve Karşılaştırma | `#konu-8` | Yığın ağacı, O(n log n), yerinde sıralama; algoritma seçim tablosu |

**Görseller:**
- Şekil 14.1 — Doğrusal ve ikili arama karşılaştırması
- Şekil 14.2 — Baloncuk sıralamasında takas adımları
- Şekil 14.3 — Hızlı sıralama bölümleme ağacı
- Şekil 14.4 — Sıralama algoritmaları karmaşıklık tablosu

**Gerçek hayat senaryosu:** Bir üniversitenin sınav sonuçlarını hem numaraya hem başarı sırasına göre listeleyen sistem.  
**Kod örnekleri:** Doğrusal/ikili arama; baloncuk, seçmeli, araya sokma, hızlı, birleştirmeli sıralama; karşılaştırma sayacı.

---

### BÖLÜM 15 — Özyineleme ve İleri Algoritma Tasarımı

**Dosya:** `bolumler/bolum_15.html`  
**Amaç:** Özyinelemeyi ve böl-yönet, açgözlü, dinamik programlama, geri izleme stratejilerini öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Özyineleme Mantığı | `#konu-1` | Taban durum, özyineleme adımı, çağrı yığını |
| Özyineleme Örnekleri | `#konu-2` | Faktöriyel, Fibonacci, Hanoi kuleleri, Öklid |
| Özyineleme mı Döngü mü? | `#konu-3` | Bellek maliyeti, okunabilirlik, kuyruk özyinelemesi |
| Böl ve Yönet | `#konu-4` | Alt problemlere bölme, birleştirme, merge sort sezgisi |
| Açgözlü Algoritmalar | `#konu-5` | Yerel optimum, geri alınamaz karar, para üstü örneği |
| Dinamik Programlama | `#konu-6` | Örtüşen alt problemler, memoization, tabulation, sırt çantası |
| Geri İzleme | `#konu-7` | Aday üretme, uygunluk kontrolü, geri alma; N-vezir |
| Strateji Seçim Rehberi | `#konu-8` | Problem ipuçlarına göre yöntem seçimi |

**Görseller:**
- Şekil 15.1 — Özyineleme çağrı ağacı
- Şekil 15.2 — Böl-yönet adımları
- Şekil 15.3 — Dinamik programlama tablosu
- Şekil 15.4 — N-vezir geri izleme tahtası

**Gerçek hayat senaryosu:** Bir kargo aracının sınırlı hacimde en yüksek değerli paketleri seçmesi (0/1 sırt çantası).  
**Kod örnekleri:** Faktöriyel; Hanoi; Fibonacci (üç yaklaşım); para üstü; sırt çantası; N-vezir.

---

### BÖLÜM 16 — Veri Yapıları ve Çizge Algoritmaları

**Dosya:** `bolumler/bolum_16.html`  
**Amaç:** Bağlı liste, yığın, kuyruk, ağaç, hash tablosu ve çizge yapılarını uygulamalı olarak öğretmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Veri Yapısı Seçimi | `#konu-1` | İşlem maliyetleri, erişim/ekleme/silme dengesi |
| Bağlı Listeler | `#konu-2` | Düğüm, işaretçi, tek/çift yönlü, ekleme-silme-gezinme |
| Yığın (Stack) | `#konu-3` | LIFO, `push/pop`, parantez dengeleme, çağrı yığını |
| Kuyruk (Queue) | `#konu-4` | FIFO, dairesel kuyruk, BFS altyapısı |
| Ağaçlar ve İkili Arama Ağacı | `#konu-5` | Kök, yaprak, yükseklik, gezinme, ekleme/silme |
| Yığın Ağacı (Heap) | `#konu-6` | Min/max heap, öncelik kuyruğu |
| Hash Tabloları | `#konu-7` | Hash fonksiyonu, çakışma, zincirleme, açık adresleme |
| Çizgeler | `#konu-8` | Komşuluk matrisi/listesi, BFS, DFS, Dijkstra, topolojik sıralama |

**Görseller:**
- Şekil 16.1 — Tek yönlü bağlı liste düğüm yapısı
- Şekil 16.2 — Yığın ve kuyruk işlemleri
- Şekil 16.3 — İkili arama ağacı gezinme sırası
- Şekil 16.4 — Hash tablosunda çakışma çözümü
- Şekil 16.5 — Çizge ve BFS katmanları

**Gerçek hayat senaryosu:** Bir şehir içi ulaşım uygulamasında duraklar arası en kısa yolun Dijkstra ile bulunması; tarayıcı geri düğmesinin yığınla modellenmesi.  
**Kod örnekleri:** Bağlı liste; yığınla parantez kontrolü; dairesel kuyruk; BST; hash tablosu; BFS/DFS; Dijkstra.

---

### BÖLÜM 17 — Kapanış Projesi: Akıllı Lojistik Planlayıcı

**Dosya:** `bolumler/bolum_17.html`  
**Amaç:** Önceki 16 bölümün tamamını tek bir uçtan uca projede birleştirmek.

| Alt başlık | Çapa | Teknik kapsam |
|------------|------|----------------|
| Proje Tanımı ve Gereksinimler | `#konu-1` | Paydaşlar, işlevsel/işlevsel olmayan gereksinimler |
| Veri Modeli Tasarımı | `#konu-2` | `Paket`, `Araç`, `Durak`, `Rota` sınıfları; dosya biçimi |
| Modül Mimarisi | `#konu-3` | Katmanlar, fonksiyon sorumlulukları, arayüzler |
| Algoritma Seçimi | `#konu-4` | Sıralama, arama, çizge, sırt çantası gerekçeleri |
| Uygulama: Veri Yükleme | `#konu-5` | CSV okuma, doğrulama, hata raporu |
| Uygulama: Rota Optimizasyonu | `#konu-6` | Mesafe matrisi, Dijkstra, kapasite kısıtı |
| Uygulama: Raporlama | `#konu-7` | Özet istatistik, gecikme analizi, çıktı dosyası |
| Test ve Teslim | `#konu-8` | Birim testleri, senaryo testi, kullanım kılavuzu |

**Görseller:**
- Şekil 17.1 — Proje modül mimarisi
- Şekil 17.2 — Lojistik ağ çizgesi
- Şekil 17.3 — Rota optimizasyonu akışı

**Gerçek hayat senaryosu:** Kuzey Yıldızı Lojistik'in 12 dağıtım noktası, 4 aracı ve günlük 180 paketi için rota planlama yazılımı.  
**Kod örnekleri:** Tam proje: sınıf tanımları, CSV okuyucu, Dijkstra, kapasite kontrolü, rapor üretici, testler.

---

## 4. GÖRSEL ÜRETİM PLANI

Toplam **58 görsel** üretilmiştir. Tümü özgün SVG olarak `gorseller/` klasörüne yazılacak; hiçbir kaynaktan görsel kopyalanmayacaktır.

| Görsel türü | Yaklaşık adet | Kullanım |
|-------------|------|----------|
| Blok diyagram / mimari şema | 9 | Bilgisayar mimarisi, derleme hattı, modülerlik |
| Akış şeması | 8 | Algoritma gösterimi, karar ve döngü akışları |
| Bellek / veri yapısı çizimi | 10 | Dizi, bağlı liste, yığın, kuyruk, ağaç, hash, çizge |
| Karşılaştırma / tablo grafiği | 6 | Karmaşıklık, sıralama, veri türleri |
| Matematiksel grafik | 5 | Büyüme eğrileri, sayı sistemleri, IEEE 754 |
| UML / nesne modeli | 4 | Sınıf diyagramı, kalıtım, bileşim |
| Süreç / yaşam döngüsü | 4 | Problem çözme, hata ayıklama, dosya akışı, proje |

**Teknik standart:** Her SVG `viewBox` tanımlı, `role="img"` ve `<title>/<desc>` içeren erişilebilir yapıda; renk paleti ortak CSS değişkenleriyle uyumlu; koyu tema metinlerinde okunabilir olacaktır.

---

## 5. KOD ÖRNEKLERİ PLANI

- **Toplam üretilen kod bloğu:** 101
- **Diller:** C++ (%45), Python (%40), C# (%10), Java (%5)
- **Her kod bloğu:** VS Code Dark+ görünümü, `ide-header`, satır numaraları, dil etiketi, Pygments uyumlu sınıflar
- **Kural:** Hiçbir kodda `// ...`, `# ...`, `vb.` kısaltması bulunmayacak; tüm örnekler baştan sona çalışır durumda olacak
- **Kod dosyası adları:** `merhaba_dunya.cpp`, `not_hesaplama.py`, `siralama.cpp`, `lojistik.py` gibi gerçekçi ve tutarlı adlar

---

## 6. DİPNOT PLANI

| Bölüm aralığı | Dipnot sayısı | Örnek konu |
|---------------|---------------|------------|
| 1-4 | 16 | Von Neumann, IEEE 754, akış şeması standartları |
| 5-8 | 16 | Tür sistemleri, kapsam kuralları, çağrı yığını |
| 9-12 | 16 | Bellek yerleşimi, dosya tamponları, UML, test piramidi |
| 13-17 | 20 | Asimptotik gösterim, kararlılık, NP-tamlık sezgisi, Dijkstra varsayımları |
| **Toplam** | **68** | |

Her dipnot `../dipnotlar.html#dn-XX` biçiminde tıklanabilir olacak; dipnotlar sayfasında bölüm bazlı gruplama ve "↩ Metne Dön" bağlantısı yer alacak.

---

## 7. GERÇEK HAYAT SENARYOLARI HARİTASI

| Bölüm | Senaryo | Sektör | Uygulanan kavramlar |
|-------|---------|--------|---------------------|
| 1 | Laboratuvar sonuçlarının dijitalleştirilmesi | Sağlık | Donanım-yazılım katmanları, derleme |
| 2 | Su sayaç verilerinde taşma riski | Kamu | Sayı sistemleri, bit genişliği |
| 3 | Kargo aktarma merkezi planlaması | Lojistik | Problem ayrıştırma |
| 4 | Burs uygunluk akışı | Eğitim | Akış şeması, karar |
| 5 | KDV ve indirimde kuruş kaybı | Perakende | Veri türleri, yuvarlama |
| 6 | Uzaktan çalışma izni kuralları | Bilişim | Mantıksal ifadeler |
| 7 | Spor salonu aidat ve gecikme faizi | Spor/Hizmet | Döngüler, akümülatör |
| 8 | Muhasebe modülleri | Finans | Fonksiyonlar, modülerlik |
| 9 | Sınav notu matrisi | Eğitim | Diziler, matris |
| 10 | Kargo teslimat CSV raporu | Lojistik | Dosya, metin işleme |
| 11 | Kütüphane ödünç sistemi | Eğitim | OOP, UML |
| 12 | Faiz hesabında sınır hatası | Bankacılık | Test, hata ayıklama |
| 13 | 1 milyon üründe arama | E-ticaret | Karmaşıklık analizi |
| 14 | Sınav sonuçlarının sıralanması | Eğitim | Arama, sıralama |
| 15 | Araç kapasitesine göre paket seçimi | Lojistik | Dinamik programlama |
| 16 | En kısa ulaşım rotası | Ulaşım | Çizge, Dijkstra |
| 17 | Uçtan uca lojistik planlayıcı | Lojistik | Tüm konular |

Tüm senaryolarda Türkçe kişi adları (Ahmet, Serhat, Kerem, Elif, Burak, Selin), Türkçe kurum adları (Anadolu Bilişim A.Ş., Kuzey Yıldızı Lojistik, Ege Sağlık Grubu) kullanılacaktır.

---

## 8. ÜRETİLECEK DOSYA YAPISI

```
C:\book\Algoritmalar ve Programlama\
├── ICINDEKILER.md                  (bu plan)
├── index.html                      (kapak, künye, tanıtım, istatistikler)
├── icindekiler.html                (bölüm/alt başlık/şekil/kod dizini)
├── dipnotlar.html                  (68 dipnot, bölüm bazlı)
├── kaynakca.html                   (yerel + çevrimiçi kaynaklar)
├── sozluk.html                     (teknik terim sözlüğü)
├── bolumler\
│   ├── bolum_01.html
│   ├── bolum_02.html
│   ├── ...
│   └── bolum_17.html
├── gorseller\
│   ├── sekil_1_1.svg
│   ├── ...
│   └── sekil_17_3.svg
└── cikti\
    └── algoritmalar-ve-programlama.html   (derle.py tarafından üretilecek)
```

Ortak altyapı:
```
C:\book\ortak\
├── style.css
├── kontrol.py
└── derle.py
```

---

## 9. BÖLÜM ŞABLONU (HER BÖLÜMDE UYGULANACAK)

1. Ekmek kırıntısı: `Ana Kütüphane > Algoritmalar ve Programlama > İçindekiler > Bölüm X`
2. Bölüm başlığı ve güçlü giriş
3. `<div class="callout-goals">` bölüm hedefleri
4. Ana anlatım: her alt başlık `<section id="konu-N">` olarak
5. En az 2 özgün `<figure>` ve `<figcaption>`
6. Tıklanabilir dipnotlar
7. `<div class="callout-scenario">` gerçek hayat senaryosu ve tam çözüm
8. `<div class="callout-warning">` sık yapılan hatalar
9. `<div class="callout-tip">` uzman ipuçları
10. `<section class="chapter-quiz">` 6 soru + ayrıntılı çözüm anahtarı
11. Önceki / İçindekiler / Sonraki gezinme butonları
12. `<aside class="toc-sidebar">` sabit bölüm içi menü

---

## 10. KALİTE GÜVENCESİ

- [ ] Her bölümde en az 6 değerlendirme sorusu ve açıklamalı çözüm
- [ ] Her bölümde en az 2 görsel ve anlamlı `alt` metni
- [ ] Her bölümde en az 4 tam kod örneği
- [ ] Tüm `href`/`src` bağlantıları çalışır durumda
- [ ] Tüm dipnotlar karşılıklı bağlantılı
- [ ] Yasaklı kurum adları ve yabancı özel adlar temizlenmiş
- [ ] Kod bloklarında eksik/kesik bölüm yok
- [ ] HTML5 doğrulaması ve UTF-8 kodlama
- [ ] `kontrol.py` uyarısız
- [ ] `derle.py` tek parça çıktıyı başarıyla üretiyor
- [ ] Ana kütüphane portalı güncellendi

---

## 11. ONAY NOKTASI

Bu plan onaylandığında sırasıyla:

1. `C:\book\ortak\style.css`, `kontrol.py`, `derle.py` oluşturulacak
2. 17 bölümün SVG görselleri üretilecek
3. `bolum_01.html`'den `bolum_17.html`'e kadar tüm bölümler özetleme yapılmadan yazılacak
4. `index.html`, `icindekiler.html`, `dipnotlar.html`, `kaynakca.html`, `sozluk.html` tamamlanacak
5. `kontrol.py` ve `derle.py` çalıştırılıp hatalar giderilecek
6. Ana kütüphane portalı güncellenecek
7. Rapor sunulup 2. kitap için onay istenecek

---

## 12. ÜRETİM DURUMU (tamamlandı)

| Öğe | Değer |
|-----|-------|
| Bölüm | 17 / 17 |
| Görsel (SVG) | 58 |
| Kod bloğu | 101 |
| Dipnot | 68 |
| Değerlendirme sorusu | 102 |
| Sözlük terimi | 60 |
| Kaynakça kaydı | 34 |
| `kontrol.py` | 0 hata, 0 uyarı |
| `derle.py` | Tek parça sürüm üretildi |

Ek olarak planlanmayan iki görsel üretilmiştir: `sekil_17_4.svg` (terminal rapor maketi)
ve `sekil_14_4.svg` (sıralama karşılaştırma tablosu) genişletilmiştir.
