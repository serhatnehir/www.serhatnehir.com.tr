# C# İLE YAZILIM GELİŞTİRME
## Kapsamlı Kitap Üretim Planı ve İçindekiler Tasarımı

> **Belge türü:** ADIM 1 üretim planı
> **Hedef kitap:** `C:\book\kitaplik\c_ile_yazilim_gelistirme\`
> **Kaynak klasör:** `C:\book\C# ile Yazılım Geliştirme\`
> **Planlanan çıktı:** 20 bölüm, bağımsız HTML5 web kitabı, EPUB ve PDF
> **Dil:** %100 Türkçe anlatım; C# anahtar kelimeleri, .NET API adları, SQL ve komut satırı özgün

---

## 1. KAYNAK TARAMA RAPORU

### 1.1. Tarama Yöntemi

- `C:\book\C# ile Yazılım Geliştirme\` kök dizini ve **tüm alt dizinleri** özyinelemeli taranmıştır.
- Kaynak klasöründe **alt klasör yoktur**; 9 dosya doğrudan kök dizindedir.
- 8 PDF PyMuPDF ile, 1 DOCX `python-docx` ile metne dönüştürülmüştür. Hepsi metin katmanı içerir.
- Üretim çıktıları bu klasörün dışına (`kitaplik\`) yazıldığı için tarama kapsamına dâhil değildir.

### 1.2. Özyinelemeli Dosya Envanteri

| # | Dosya | Biçim | Sayfa | Metin | Ana Katkı Alanı |
|---|-------|-------|-------|-------|-----------------|
| 1 | `C# Çözümlü Soru Bankası` | PDF | 345 | 264.321 | .NET, konsol, değişken, operatör, kontrol, diziler, hata, string, metot, sınıf, dosya, registry, form kontrolleri, diyalog |
| 2 | `Nesne Tabanlı Programlama 2` | PDF | 281 | 505.548 | OOP ileri konular, kalıtım, arayüz, koleksiyonlar, dosya, veri tabanı |
| 3 | `Yeni Başlayanlar İçin C# ile Nesne Tabanlı Programlama` | PDF | 498 | 517.246 | 18 bölüm: temeller, mimari, algoritma, .NET, değişken, operatör, karar, döngü, metot, dizi, OOP, kalıtım/polimorfizm, yapı/enum, istisna, dosya, generics |
| 4 | `C# ile Nesne Tabanlı Programlama` | PDF | 313 | 285.511 | Visual Studio arayüzü, .NET Framework, isim uzayı, OOP, koleksiyonlar, kalıtım |
| 5 | `Görsel Programlama` (MEB) | PDF | 544 | 642.425 | Kurulum, arayüz, kod parçaları, komutlar, hata giderme, veri tabanı, internet uygulamaları |
| 6 | `C# ile Görsel Programlama` | PDF | 770 | 1.011.343 | Programlamaya giriş, C# temelleri, form kontrolleri, olaylar, veri tabanı, grafik |
| 7 | `Projeler ile C# 7.0 ve SQL Server 2016` | PDF | 1.153 | 1.404.737 | Visual Studio 2017, form kontrolleri, proje geliştirme, SQL Server, ADO.NET, raporlama |
| 8 | `Her Yönüyle C# 8.0` | PDF | 1.065 | 1.151.644 | **Ana kaynak:** 32 bölüm — ortam, konsol, türler, operatör, kontrol, döngü, koleksiyon, istisna, form, diyalog, string, tarih, matematik, regex, resource, Drawing, yazdırma, metot, extension, sınıf, user control, registry, Office, dosya, veri tabanı, LINQ, threading, paralel, setup, C# 8 yenilikleri |
| 9 | `Nesneye Yönelik Programlama` | DOCX | 1.319 paragraf | 155.450 | OOP kavramları, sınıf tasarımı, UML, kalıtım, arayüz |

**Toplam:** 9 dosya, yaklaşık **5.500 sayfa**, **5,9 milyon karakter**.

### 1.3. Ortak Müfredat Omurgası

1. .NET ekosistemi, CLR, derleme süreci (kaynak → CIL → JIT)
2. Geliştirme ortamı: Visual Studio, .NET CLI, çözüm/proje yapısı
3. Konsol G/Ç, değişken, sabit, değer/referans türleri
4. Operatörler, ifadeler, öncelik, tür dönüşümü
5. Karar yapıları, pattern matching, switch expressions
6. Döngüler, `foreach`, `break`/`continue`, döngü kalıpları
7. Metotlar, parametre geçişi (`ref`/`out`/`in`), aşırı yükleme, yerel fonksiyonlar
8. Diziler, çok boyutlu diziler, `Array` metotları, arama/sıralama
9. Koleksiyonlar: generic ve non-generic, kapasite, karmaşıklık
10. String, `StringBuilder`, biçimlendirme, kültür
11. `DateTime`, `TimeSpan`, `Math`, düzenli ifadeler
12. İstisna yönetimi, `finally`, filtreler, özel istisna
13. OOP: sınıf, nesne, kurucu, kapsülleme, özellikler
14. Kalıtım, polimorfizm, soyut sınıf, arayüz, bileşim
15. `struct`, `enum`, `record`, `nullable`
16. Generics, extension methods, LINQ
17. Dosya/klasör işlemleri, serileştirme, `System.Text.Json`
18. Asenkron programlama, `Task`, `async/await`, paralel işlemler, iş parçacığı güvenliği
19. Windows Forms: kontroller, olaylar, düzen, diyaloglar
20. Veri tabanı, ADO.NET, katmanlı mimari, kapanış projesi

### 1.4. Çevrimiçi Kaynaklar

| Kaynak | Kullanım |
|--------|----------|
| `https://www.geeksforgeeks.org/` | Kavram doğrulama, güncel terminoloji |
| `https://www.geeksforgeeks.org/c-sharp/csharp-programming-language/` | C# dil kapsamı, tür sistemi, OOP, LINQ, async |
| `https://www.geeksforgeeks.org/websites-apps/software-and-tools-a-to-z-list/` | Araç ekosistemi bağlamı |
| .NET resmî belgelendirmesi | API doğruluğu |

> Kaynaklardaki web/form/veri tabanı bölümlerinden yalnızca bu kitabın kapsamına giren C# tarafı alınmıştır.

### 1.5. Kurum ve İsim Dönüşümleri

| Kaynakta | Kitapta |
|---|---|
| İstanbul Üniversitesi | Gazi Üniversitesi |
| Anadolu Üniversitesi | Hacı Bayram-ı Veli Üniversitesi |
| Atatürk Üniversitesi | Hacettepe Üniversitesi |
| Yazar/eğitmen adları | Tamamen farklı Türkçe adlar |
| Yabancı örnek adlar | Ahmet, Serhat, Kerem, Elif, Selin, Burak; Anadolu Bilişim A.Ş., Kuzey Yıldızı Lojistik, Ege Sağlık Grubu |

---

## 2. KİTABIN KİMLİĞİ

- **Ad:** C# ile Yazılım Geliştirme
- **Alt başlık:** Nesne Yönelimli Temellerden Katmanlı Masaüstü Uygulamaya
- **Hedef kitle:** Programlamaya yeni başlayanlar, bilgisayar mühendisliği/bilişim öğrencileri, meslek yüksekokulu öğrencileri, kariyer değiştirenler, .NET ekosistemine geçen geliştiriciler
- **Sürüm odağı:** Modern C# (10–12): `record`, `init`, pattern matching, `switch` ifadeleri, nullable reference types, top-level statements, `async/await`, LINQ
- **Bölüm sayısı:** 20
- **Planlanan görsel:** 62
- **Planlanan kod bloğu:** 138
- **Dipnot:** 80 (bölüm başına 4)
- **Değerlendirme sorusu:** 120 (bölüm başına 6)

---

## 3. ANA BÖLÜMLER, ALT BAŞLIKLAR VE KAPSAM

### BÖLÜM 1 — .NET Ekosistemi ve C# Diline Giriş
`bolum_01.html` — .NET'in ne olduğunu, CLR/CIL/JIT zincirini ve C#'ın bu yapıdaki yerini kavratmak.

| Alt başlık | Çapa |
|---|---|
| Yönetilen Kod ve CLR | `#konu-1` |
| CIL, JIT ve Derleme Süreci | `#konu-2` |
| .NET Sürümleri ve Platformlar | `#konu-3` |
| C#'ın Tasarım İlkeleri | `#konu-4` |
| Proje Türleri | `#konu-5` |
| Çöp Toplayıcı ve Bellek Yönetimi | `#konu-6` |
| Ekosistem: NuGet, SDK, Araçlar | `#konu-7` |
| İlk Program ve Top-Level Statements | `#konu-8` |

**Görseller:** 1.1 .NET katmanları · 1.2 derleme hattı (kaynak→CIL→JIT→makine) · 1.3 çöp toplayıcı nesil modeli
**Senaryo:** Ege Sağlık Grubu'nun eski VB6 modülünü .NET'e taşıma kararı
**Kod:** İlk konsol programı; `dotnet new/run`; CIL karşılığı; `GC.Collect` gözlemi; NuGet paketi ekleme

---

### BÖLÜM 2 — Geliştirme Ortamı ve Proje Yapısı
`bolum_02.html` — Visual Studio ve .NET CLI ile çalışma düzenini, proje/çözüm yapısını öğretmek.

| Alt başlık | Çapa |
|---|---|
| Visual Studio Arayüzü | `#konu-1` |
| .NET CLI ile Çalışmak | `#konu-2` |
| Çözüm ve Proje Kavramı | `#konu-3` |
| `csproj` Dosyası | `#konu-4` |
| İsim Uzayları ve `using` | `#konu-5` |
| Derleme Yapılandırmaları | `#konu-6` |
| Hata Listesi ve Uyarılar | `#konu-7` |
| Hata Ayıklayıcı Temelleri | `#konu-8` |

**Görseller:** 2.1 Visual Studio yerleşimi · 2.2 çözüm–proje–dosya hiyerarşisi · 2.3 hata ayıklama akışı
**Senaryo:** Anadolu Bilişim A.Ş.'de ekip içi ortam standardı
**Kod:** `dotnet` komutları; `csproj` örneği; isim uzayı; kesme noktası senaryosu; uyarı düzeyi

---

### BÖLÜM 3 — Değişkenler, Sabitler ve Tür Sistemi
`bolum_03.html` — Değer/referans ayrımını, tür boyutlarını ve `var`/`const`/`readonly` kullanımını öğretmek.

| Alt başlık | Çapa |
|---|---|
| Tür Sistemi ve Bellek Modeli | `#konu-1` |
| Değer Türleri | `#konu-2` |
| Referans Türleri | `#konu-3` |
| `var`, `const`, `readonly` | `#konu-4` |
| Nullable Türler | `#konu-5` |
| Tür Dönüşümleri | `#konu-6` |
| Biçimlendirme ve Kültür | `#konu-7` |
| Konsol Girdi/Çıktı | `#konu-8` |

**Görseller:** 3.1 yığın/öbek yerleşimi · 3.2 değer–referans atama farkı · 3.3 nullable akışı
**Senaryo:** Perakende mağazasında kuruş kaybını önleyen `decimal` kararı
**Kod:** Tür tanımları; kutu­lama (boxing); nullable; `Parse`/`TryParse`; `ToString` biçimleri; konsol okuma

---

### BÖLÜM 4 — Operatörler ve İfadeler
`bolum_04.html` — Operatör önceliğini, birleşik atamayı, mantıksal kısa devreyi öğretmek.

| Alt başlık | Çapa |
|---|---|
| Aritmetik Operatörler | `#konu-1` |
| Atama ve Birleşik Atama | `#konu-2` |
| Karşılaştırma | `#konu-3` |
| Mantıksal Operatörler | `#konu-4` |
| Bitsel Operatörler | `#konu-5` |
| Null Birleştirme ve Koşullu Erişim | `#konu-6` |
| Öncelik ve Parantez | `#konu-7` |
| `checked`/`unchecked` ve Taşma | `#konu-8` |

**Görseller:** 4.1 operatör öncelik merdiveni · 4.2 bitsel işlem görselleştirmesi · 4.3 kısa devre akışı
**Senaryo:** Fatura hesaplamasında taşma ve yuvarlama
**Kod:** Tüm operatör grupları; `??`, `?.`, `??=`; bitsel maskeleme; `checked` bloğu

---

### BÖLÜM 5 — Karar Yapıları ve Desen Eşleştirme
`bolum_05.html` — `if`, `switch`, pattern matching ve `switch` ifadelerini öğretmek.

| Alt başlık | Çapa |
|---|---|
| `if` / `else if` / `else` | `#konu-1` |
| İç İçe Kararlar ve Erken Çıkış | `#konu-2` |
| `switch` Deyimi | `#konu-3` |
| Desen Eşleştirme | `#konu-4` |
| `switch` İfadeleri | `#konu-5` |
| `when` Yan Tümceleri | `#konu-6` |
| Sınır Durumları | `#konu-7` |
| Savunmacı Doğrulama | `#konu-8` |

**Görseller:** 5.1 dallanma diyagramı · 5.2 switch ifadesi eşleme tablosu · 5.3 desen türleri
**Senaryo:** Üniversite burs uygunluk zinciri
**Kod:** Not harfi; `switch` ifadesi; tip deseni; `when`; doğrulama metodu

---

### BÖLÜM 6 — Döngüler
`bolum_06.html` — `for`, `foreach`, `while`, `do-while` ve döngü kalıplarını öğretmek.

| Alt başlık | Çapa |
|---|---|
| `for` Döngüsü | `#konu-1` |
| `foreach` ve `IEnumerable` | `#konu-2` |
| `while` Döngüsü | `#konu-3` |
| `do-while` | `#konu-4` |
| İç İçe Döngüler | `#konu-5` |
| `break`, `continue`, `goto` | `#konu-6` |
| Döngü Kalıpları | `#konu-7` |
| Sonsuz Döngü ve Değişmez | `#konu-8` |

**Görseller:** 6.1 üç döngü karşılaştırması · 6.2 iç içe döngü sırası · 6.3 değişmez izleme tablosu
**Senaryo:** Spor salonu aidat ve gecikme faizi
**Kod:** Faktöriyel; asal; desen; çarpım tablosu; `foreach` ile koleksiyon; döngü değişmezi

---

### BÖLÜM 7 — Metotlar ve Parametre Yönetimi
`bolum_07.html` — Metot tasarımını, parametre geçiş yöntemlerini ve aşırı yüklemeyi öğretmek.

| Alt başlık | Çapa |
|---|---|
| Metot Tanımı ve Çağrı | `#konu-1` |
| Dönüş Değerleri | `#konu-2` |
| Değere/Referansa Göre Geçiş | `#konu-3` |
| `ref`, `out`, `in` | `#konu-4` |
| Varsayılan ve İsimli Argümanlar | `#konu-5` |
| Aşırı Yükleme | `#konu-6` |
| Yerel Fonksiyonlar ve İfade Gövdeli Üyeler | `#konu-7` |
| Test Edilebilir Metot Tasarımı | `#konu-8` |

**Görseller:** 7.1 çağrı yığını · 7.2 parametre geçiş türleri · 7.3 metot imzası ve çözümleme
**Senaryo:** Muhasebe modüllerinin ayrıştırılması
**Kod:** Asal metodu; `out` ile `TryParse`; referansla takas; varsayılan parametre; aşırı yükleme; yerel fonksiyon

---

### BÖLÜM 8 — Diziler ve Bellek Yerleşimi
`bolum_08.html` — Dizileri, çok boyutlu dizileri ve `Array` API'sini öğretmek.

| Alt başlık | Çapa |
|---|---|
| Dizi Kavramı ve Bitişik Bellek | `#konu-1` |
| Tanımlama ve Başlatma | `#konu-2` |
| Gezinme ve Sınır Denetimi | `#konu-3` |
| `Array` Sınıfı Metotları | `#konu-4` |
| Arama ve Sıralama | `#konu-5` |
| İki Boyutlu Diziler | `#konu-6` |
| Düzensiz Diziler (Jagged) | `#konu-7` |
| `Span<T>` ve `Memory<T>` | `#konu-8` |

**Görseller:** 8.1 bellek yerleşimi · 8.2 iki boyutlu indeks haritası · 8.3 jagged dizi yapısı
**Senaryo:** Okul not matrisi ve sınav ortalamaları
**Kod:** Dizi tanımı; `Array.Sort`/`Reverse`; ikili arama; matris çarpımı; jagged dizi; `Span` dilimleme

---

### BÖLÜM 9 — Koleksiyonlar
`bolum_09.html` — `List`, `Dictionary`, `HashSet`, `Queue`, `Stack` ve karmaşıklıklarını öğretmek.

| Alt başlık | Çapa |
|---|---|
| Koleksiyon Seçimi | `#konu-1` |
| `List<T>` | `#konu-2` |
| `Dictionary<TKey,TValue>` | `#konu-3` |
| `HashSet<T>` | `#konu-4` |
| `Queue<T>` ve `Stack<T>` | `#konu-5` |
| `SortedList` ve `SortedSet` | `#konu-6` |
| Generic Olmayan Koleksiyonlar | `#konu-7` |
| Karmaşıklık Karşılaştırması | `#konu-8` |

**Görseller:** 9.1 koleksiyon işlem maliyetleri · 9.2 hash tablosu çakışma · 9.3 yığın/kuyruk
**Senaryo:** Kargo takip sisteminde kayıt indeksleme
**Kod:** `List` işlemleri; `Dictionary` sayaç; `HashSet` tekilleştirme; kuyruk simülasyonu; karmaşıklık ölçümü

---

### BÖLÜM 10 — String ve StringBuilder
`bolum_10.html` — Metin işlemeyi, değişmezliği ve biçimlendirmeyi öğretmek.

| Alt başlık | Çapa |
|---|---|
| `string` Değişmezliği | `#konu-1` |
| Temel Metin İşlemleri | `#konu-2` |
| Arama, Değiştirme, Bölme | `#konu-3` |
| Karşılaştırma ve Kültür | `#konu-4` |
| `StringBuilder` | `#konu-5` |
| Biçimlendirme ve İnterpolasyon | `#konu-6` |
| Palindrom ve Anogram | `#konu-7` |
| `Regex` ile Metin Doğrulama | `#konu-8` |

**Görseller:** 10.1 string değişmezliği bellek etkisi · 10.2 StringBuilder buffer · 10.3 regex eşleme akışı
**Senaryo:** CSV teslimat raporunda metin normalizasyonu
**Kod:** Temel metin; `Split`/`Join`; `StringBuilder` döngü; interpolasyon; palindrom; regex doğrulama

---

### BÖLÜM 11 — Tarih, Zaman ve Matematik
`bolum_11.html` — `DateTime`, `DateTimeOffset`, `TimeSpan`, `Math` ve finansal yuvarlamayı öğretmek.

| Alt başlık | Çapa |
|---|---|
| `DateTime` ve `DateTimeOffset` | `#konu-1` |
| Biçimlendirme ve Ayrıştırma | `#konu-2` |
| `TimeSpan` ile Süre Hesabı | `#konu-3` |
| Tarih Karşılaştırma | `#konu-4` |
| `Math` Sınıfı | `#konu-5` |
| Yuvarlama Stratejileri | `#konu-6` |
| Rastgelelik | `#konu-7` |
| Zaman Dilimi ve Yaz Saati | `#konu-8` |

**Görseller:** 11.1 tarih-saat bileşenleri · 11.2 yuvarlama yöntemleri karşılaştırması · 11.3 zaman dilimi dönüşümü
**Senaryo:** Bankacılıkta vade ve faiz günü hesabı
**Kod:** Tarih aritmetiği; `TimeSpan`; biçimlendirme; `Math.Round` modları; `Random`; zaman dilimi dönüşümü

---

### BÖLÜM 12 — İstisna Yönetimi
`bolum_12.html` — Hataları yakalamayı, kaynak temizliğini ve özel istisna tasarımını öğretmek.

| Alt başlık | Çapa |
|---|---|
| İstisna Nedir? | `#konu-1` |
| `try`/`catch`/`finally` | `#konu-2` |
| İstisna Türleri | `#konu-3` |
| `throw` ve Yeniden Fırlatma | `#konu-4` |
| İstisna Filtreleri | `#konu-5` |
| Özel İstisna Sınıfı | `#konu-6` |
| `using` ve `IDisposable` | `#konu-7` |
| Günlükleme ve Hata Raporlama | `#konu-8` |

**Görseller:** 12.1 istisna akışı · 12.2 istisna hiyerarşisi · 12.3 kaynak temizleme sırası
**Senaryo:** Bankacılıkta faiz hesabında sınır hatası
**Kod:** `try/catch`; çoklu catch; `when` filtresi; özel istisna; `using`; yapılandırılmış günlük

---

### BÖLÜM 13 — Nesne Yönelimli Programlama Temelleri
`bolum_13.html` — Sınıf, nesne, kurucu, özellik ve kapsüllemeyi öğretmek.

| Alt başlık | Çapa |
|---|---|
| Neden Nesne Yönelimli? | `#konu-1` |
| Sınıf ve Nesne | `#konu-2` |
| Kurucular ve Yıkıcılar | `#konu-3` |
| Kapsülleme ve Erişim Belirleyicileri | `#konu-4` |
| Özellikler (`property`) | `#konu-5` |
| `static` Üyeler | `#konu-6` |
| Nesne Başlatıcıları | `#konu-7` |
| Sınıf Tasarım İlkeleri | `#konu-8` |

**Görseller:** 13.1 sınıf–nesne ilişkisi · 13.2 kapsülleme sınırı · 13.3 nesne yaşam döngüsü
**Senaryo:** Kütüphane üye/kitap/ödünç modeli
**Kod:** `Ogrenci` sınıfı; kurucu doğrulama; özellik ve arka alan; `static` sayaç; nesne başlatıcı; UML karşılığı

---

### BÖLÜM 14 — Kalıtım, Polimorfizm ve Arayüzler
`bolum_14.html` — Kalıtım hiyerarşisi, sanal üyeler, soyut sınıf ve arayüz tasarımını öğretmek.

| Alt başlık | Çapa |
|---|---|
| Kalıtım Temelleri | `#konu-1` |
| `virtual` / `override` / `sealed` | `#konu-2` |
| Soyut Sınıflar | `#konu-3` |
| Arayüzler | `#konu-4` |
| Çok Biçimlilik | `#konu-5` |
| Bileşim ve Kalıtım Seçimi | `#konu-6` |
| `is`/`as` ve Tür Dönüşümü | `#konu-7` |
| SOLID İlkelerine Giriş | `#konu-8` |

**Görseller:** 14.1 kalıtım ağacı · 14.2 sanal çağrı çözümlemesi · 14.3 arayüz sözleşmesi
**Senaryo:** Sigorta ürün ailesinin polimorfik fiyatlandırılması
**Kod:** `Calisan`/`Yazilimci`; sanal metot; soyut sınıf; arayüz; `is`/`as`; bileşim örneği

---

### BÖLÜM 15 — Yapılar, Enum, Record ve Nullable
`bolum_15.html` — Değer türlü tasarımları ve modern C# kayıt türlerini öğretmek.

| Alt başlık | Çapa |
|---|---|
| `struct` | `#konu-1` |
| `enum` | `#konu-2` |
| `record` ve Değer Eşitliği | `#konu-3` |
| `record struct` | `#konu-4` |
| `init` ve `required` | `#konu-5` |
| Nullable Reference Types | `#konu-6` |
| `ValueTuple` | `#konu-7` |
| Tür Seçim Rehberi | `#konu-8` |

**Görseller:** 15.1 değer/referans tür karşılaştırması · 15.2 record eşitlik davranışı · 15.3 nullable akış analizi
**Senaryo:** Coğrafi koordinat ve para birimi türlerinin tasarımı
**Kod:** `struct` örneği; `enum`; `record`; `record struct`; `required`; nullable; tuple döndürme

---

### BÖLÜM 16 — Generics, Extension Methods ve LINQ
`bolum_16.html` — Tip güvenli yeniden kullanımı ve LINQ ile veri sorgulamayı öğretmek.

| Alt başlık | Çapa |
|---|---|
| Generic Türler ve Kısıtlar | `#konu-1` |
| Generic Metotlar | `#konu-2` |
| Arayüz Kısıtları | `#konu-3` |
| Extension Methods | `#konu-4` |
| LINQ Sorgu Sözdizimi | `#konu-5` |
| LINQ Metot Sözdizimi | `#konu-6` |
| Ertelemeli Yürütme | `#konu-7` |
| Gruplama ve Birleştirme | `#konu-8` |

**Görseller:** 16.1 generic kısıt türleri · 16.2 LINQ işlem hattı · 16.3 ertelenmiş yürütme
**Senaryo:** Kargo kayıtlarının LINQ ile gruplanıp raporlanması
**Kod:** `Depo<T>`; `where T : class`; extension metot; `Where/Select`; `GroupBy`; `Join`; `Any/All`

---

### BÖLÜM 17 — Dosya İşlemleri ve Serileştirme
`bolum_17.html` — Dosya/klasör işlemlerini, akışları ve JSON serileştirmeyi öğretmek.

| Alt başlık | Çapa |
|---|---|
| `File`, `Directory`, `Path` | `#konu-1` |
| Metin Dosyası Okuma/Yazma | `#konu-2` |
| `Stream` ve `FileStream` | `#konu-3` |
| `StreamReader`/`StreamWriter` | `#konu-4` |
| CSV İşleme | `#konu-5` |
| `System.Text.Json` | `#konu-6` |
| Ayar Dosyaları | `#konu-7` |
| Günlük Dosyası Uygulaması | `#konu-8` |

**Görseller:** 17.1 dosya akış hattı · 17.2 JSON serileştirme · 17.3 günlük dosyası döndürme
**Senaryo:** Kargo teslimat CSV'sinin işlenmesi ve raporlanması
**Kod:** `File` API; `StreamWriter`; `FileStream`; CSV ayrıştırma; JSON serialize/deserialize; günlük yazıcı

---

### BÖLÜM 18 — Asenkron ve Paralel Programlama
`bolum_18.html` — `Task`, `async/await`, iptal ve iş parçacığı güvenliğini öğretmek.

| Alt başlık | Çapa |
|---|---|
| Senkron ve Asenkron Farkı | `#konu-1` |
| `Task` ve `Task<T>` | `#konu-2` |
| `async` / `await` | `#konu-3` |
| İptal (`CancellationToken`) | `#konu-4` |
| `Parallel` ve `PLINQ` | `#konu-5` |
| Yarış Durumu ve Kilitler | `#konu-6` |
| `async` UI Desenleri | `#konu-7` |
| Asenkron Test | `#konu-8` |

**Görseller:** 18.1 senkron/asenkron zaman çizelgesi · 18.2 iptal akışı · 18.3 kilit ve yarış durumu
**Senaryo:** Masaüstü uygulamada arayüz donmadan rapor üretimi
**Kod:** `Task.Run`; `await`; `CancellationToken`; `Parallel.For`; `lock`; `SemaphoreSlim`; asenkron test

---

### BÖLÜM 19 — Windows Forms ile Masaüstü Uygulama
`bolum_19.html` — Form tasarımını, kontrolleri ve olay yönetimini öğretmek.

| Alt başlık | Çapa |
|---|---|
| Windows Forms Mimarisi | `#konu-1` |
| Form ve Yaşam Döngüsü | `#konu-2` |
| Temel Kontroller | `#konu-3` |
| Yerleşim ve Duyarlılık | `#konu-4` |
| Olay Yönetimi | `#konu-5` |
| Diyalog Pencereleri | `#konu-6` |
| Veri Bağlama | `#konu-7` |
| Doğrulama ve Kullanıcı Deneyimi | `#konu-8` |

**Görseller:** 19.1 form yerleşim ızgarası · 19.2 olay akışı · 19.3 veri bağlama yönü
**Senaryo:** Kargo kayıt ekranının arayüz iskeleti
**Kod:** Form tanımı; buton olayı; `TextBox` doğrulama; `DataGridView` bağlama; `OpenFileDialog`; `ErrorProvider`

---

### BÖLÜM 20 — Veri Tabanı, Katmanlı Mimari ve Kapanış Projesi
`bolum_20.html` — ADO.NET ile veri erişimini, katmanlı mimariyi ve uçtan uca projeyi öğretmek.

| Alt başlık | Çapa |
|---|---|
| İlişkisel Model ve SQL Özeti | `#konu-1` |
| ADO.NET Nesneleri | `#konu-2` |
| Parametreli Sorgular ve Güvenlik | `#konu-3` |
| İşlem (Transaction) | `#konu-4` |
| Katmanlı Mimari | `#konu-5` |
| Proje: Veri Erişim Katmanı | `#konu-6` |
| Proje: İş Kuralları ve Arayüz | `#konu-7` |
| Test, Yayın ve Teslim | `#konu-8` |

**Görseller:** 20.1 katmanlı mimari · 20.2 ER diyagramı · 20.3 ADO.NET nesne ilişkileri
**Senaryo:** Kuzey Yıldızı Lojistik sevkiyat uygulamasının uçtan uca teslimi
**Kod:** `SqlConnection`/`SqlCommand`; parametreli sorgu; transaction; repository; servis; form; test

---

## 4. GÖRSEL ÜRETİM PLANI

Toplam **62 görsel**. Hepsi özgün SVG; erişilebilir (`role="img"`, `<title>`, `<desc>`); koyu/açık temada okunur.

| Tür | Adet |
|---|---|
| Mimari/akış diyagramı | 14 |
| Bellek/veri yapısı çizimi | 12 |
| Karşılaştırma tablosu/grafik | 12 |
| Sınıf/UML diyagramı | 7 |
| Zaman çizelgesi/sıra diyagramı | 6 |
| Arayüz maketi (form/terminal) | 6 |
| Matematiksel/mantık şeması | 5 |

---

## 5. KOD ÖRNEKLERİ PLANI

- **Toplam:** 138 kod bloğu
- **Diller:** C# (%82), SQL (%8), XML/JSON (%5), CLI (%3), XAML-dışı form kodu (%2)
- **Standart:** VS Code Dark+ görünümü, `ide-header`, satır numaraları, dil etiketi, sözdizimi renklendirme
- **Kural:** `// ...` gibi kısaltma yok; her örnek eksiksiz
- **Dosya adları:** `Ogrenci.cs`, `KargoService.cs`, `Program.cs`, `sorgular.sql` gibi gerçekçi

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
| 1 | VB6 modülünün .NET'e taşınması | Sağlık |
| 2 | Ekip ortam standardı | Bilişim |
| 3 | Kuruş kaybı ve `decimal` | Perakende |
| 4 | Fatura taşması | Finans |
| 5 | Burs uygunluk zinciri | Eğitim |
| 6 | Spor salonu aidatı | Hizmet |
| 7 | Muhasebe modülleri | Finans |
| 8 | Sınav notu matrisi | Eğitim |
| 9 | Kargo kayıt indeksleme | Lojistik |
| 10 | CSV normalizasyonu | Lojistik |
| 11 | Vade ve faiz günü | Bankacılık |
| 12 | Faiz sınır hatası | Bankacılık |
| 13 | Kütüphane modeli | Eğitim |
| 14 | Sigorta ürün ailesi | Sigorta |
| 15 | Koordinat ve para türü | Harita/Finans |
| 16 | LINQ ile kargo raporu | Lojistik |
| 17 | Teslimat CSV raporu | Lojistik |
| 18 | Donmayan arayüz | Masaüstü |
| 19 | Kargo kayıt ekranı | Lojistik |
| 20 | Uçtan uca sevkiyat uygulaması | Lojistik |

---

## 8. DOSYA YAPISI

```
C:\book\kitaplik\c_ile_yazilim_gelistirme\
├── ICINDEKILER.md
├── index.html
├── icindekiler.html
├── dipnotlar.html
├── kaynakca.html
├── sozluk.html
├── bolumler\bolum_01.html … bolum_20.html
├── gorseller\sekil_1_1.svg …
├── cikti\c_ile_yazilim_gelistirme.html
└── indir\c_ile_yazilim_gelistirme.epub
    indir\c_ile_yazilim_gelistirme.pdf
```

---

## 9. BÖLÜM ŞABLONU

1. Ekmek kırıntısı · 2. Başlık ve giriş · 3. `callout-goals` · 4. Alt başlıklar (`section#konu-N`)
5. En az 3 `figure` · 6. Tıklanabilir dipnotlar · 7. `callout-scenario` · 8. `callout-warning`
9. `callout-tip` · 10. 6 soru + çözüm · 11. Gezinme · 12. `toc-sidebar`

---

## 10. KALİTE GÜVENCESİ

- [ ] Bölüm başına ≥6 soru, ≥3 görsel, ≥5 kod bloğu
- [ ] Tüm bağlantılar çalışır, dipnotlar karşılıklı
- [ ] Yasaklı kurum adı ve yabancı özel ad yok
- [ ] Kod kısaltması yok
- [ ] `kontrol.py` 0 hata / 0 uyarı
- [ ] EPUB geçerli (`testzip`, `mimetype`), PDF A4
- [ ] Portalda kart `Tamamlandı`, 20 bölüm
- [ ] SVG'lerde taşma/çakışma yok (tarayıcı ölçümü)

---

## 11. ONAY

Plan onaylanmıştır (kullanıcı "geç" talimatı verdi). Sırasıyla: görseller → 20 bölüm →
dipnotlar → yardımcı sayfalar → kapak → denetim → derleme (HTML/EPUB/PDF) → portal.
