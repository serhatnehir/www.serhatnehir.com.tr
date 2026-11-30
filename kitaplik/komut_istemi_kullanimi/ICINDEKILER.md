# KOMUT İSTEMİ KULLANIMI
## Üretim Planı ve İçindekiler Tasarımı

> **Belge türü:** ADIM 1 üretim planı
> **Hedef kitap:** `C:\book\kitaplik\komut_istemi_kullanimi\`
> **Kaynak klasör:** `C:\book\Komut İstemi Kullanımı\`
> **Planlanan çıktı:** 20 bölüm, bağımsız HTML5 web kitabı, EPUB ve PDF
> **Dil:** %100 Türkçe anlatım; komut adları, anahtarlar ve betik sözdizimi özgün

---

## 1. KAYNAK TARAMA RAPORU

### 1.1. Tarama Yöntemi

- `C:\book\Komut İstemi Kullanımı\` kök dizini taranmıştır; alt klasör yoktur, 2 dosya vardır.
- `Kodlar.docx` python-docx ile metne dönüştürülmüştür (58.491 karakter, 849 paragraf).
- `Ms-Dos Ders Notları.doc` eski ikili biçimdedir; metin katmanı çıkarılamamıştır. Konu kapsamı
  DOCX dosyası ve alanın standart müfredatı üzerinden belirlenmiştir.

### 1.2. Dosya Envanteri

| # | Dosya | Biçim | Boyut | Ana Katkı Alanı |
|---|-------|-------|-------|-----------------|
| 1 | Kodlar | DOCX | 849 paragraf / 58 KB metin | 268 komut açıklaması, 9 konu grubu |
| 2 | Ms-Dos Ders Notları | DOC | 105 KB | (metin katmanı yok; kapsam doğrulaması) |

**Kapsam doğrulaması:** DOCX içinde 268 ayrı komut tanımı bulunmuştur. Bunların dağılımı:
sistem araçları (~60), ağ komutları (~25), dosya/klasör (~30), disk (~20), süreç/görev (~15),
güvenlik/izin (~15), betik/akış (~20), diğer/eski DOS (~80).

### 1.3. Ortak Müfredat Omurgası

1. Komut satırının tarihi: MS-DOS → Windows NT → cmd.exe → PowerShell
2. Kabuk, yorumlayıcı, terminal ayrımı; yönetici yetkisi
3. Dosya sistemi: sürücü, yol, kök, göreli/mutlak yol, joker
4. Dizin gezinme: cd, dir, tree, pushd/popd, sürücü değiştirme
5. Dosya işlemleri: copy, move, del, ren, attrib, type
6. Klasör işlemleri: md, rd, xcopy, robocopy, mklink
7. Metin işleme: type, more, find, findstr, sort, clip
8. Yönlendirme: >, >>, <, |, 2>&1, nul
9. Ortam değişkenleri: set, setx, %PATH%, %USERPROFILE%
10. Toplu iş dosyası: .bat/.cmd, echo off, @, rem
11. Batch kontrol akışı: if, for, goto, call, exit /b
12. Batch parametreleri: %1, %*, shift, errorlevel
13. Sistem bilgisi: systeminfo, ver, whoami, hostname, driverquery
14. Disk: chkdsk, diskpart, format, convert, defrag, vol
15. Ağ: ipconfig, ping, tracert, pathping, netstat, nslookup, arp, net use
16. Süreç: tasklist, taskkill, start, schtasks, shutdown, timeout
17. Hizmet ve kayıt: sc, net start/stop, reg query/add
18. Güvenlik: icacls, cacls, takeown, cipher, runas, auditpol
19. PowerShell ve modern alternatifler: Get-ChildItem, pipeline farkı
20. Uçtan uca proje: yedekleme + günlük rapor sistemi

### 1.4. Çevrimiçi Kaynaklar

| Kaynak | Kullanım |
|--------|----------|
| `https://learn.microsoft.com/tr-tr/windows-server/administration/windows-commands/` | Komut sözdizimi doğrulaması |
| `https://learn.microsoft.com/tr-tr/powershell/` | Modern karşılıklar |
| `https://www.geeksforgeeks.org/` | Kavram doğrulama |

### 1.5. Kurum ve İsim Dönüşümleri

| Kaynakta | Kitapta |
|---|---|
| İstanbul Üniversitesi | Gazi Üniversitesi |
| Anadolu Üniversitesi | Hacı Bayram-ı Veli Üniversitesi |
| Atatürk Üniversitesi | Hacettepe Üniversitesi |
| Yazar adları | Tamamen farklı Türkçe adlar |
| Örnek adlar | Serhat Nehir, Ahmet Yıldırım, Elif Demir, Kerem Şahin, Selin Aydın, Burak Yıldırım |
| Örnek kurumlar | Kuzey Yıldızı Lojistik, Anadolu Bilişim A.Ş., Ege Sağlık Grubu |

---

## 2. KİTABIN KİMLİĞİ

- **Ad:** Komut İstemi Kullanımı
- **Alt başlık:** Siyah Ekrandan Otomasyona
- **Hedef kitle:** Sistem yöneticisi adayları, teknik destek çalışanları, bilişim öğrencileri, otomasyon yazan geliştiriciler
- **Sürüm odağı:** Windows 10/11 cmd.exe, toplu iş dosyaları, PowerShell geçişi
- **Bölüm sayısı:** 20
- **Görsel:** 60 özgün SVG
- **Dipnot:** 80 (bölüm başına 4)
- **Değerlendirme sorusu:** 120 (bölüm başına 6)

---

## 3. BÖLÜMLER

| # | Başlık | Şekiller | Senaryo |
|---|--------|----------|---------|
| 1 | Komut Satırına Giriş ve Tarihçe | 1.1–1.3 | Eski DOS raporunun kurtarılması |
| 2 | Kabuk, Terminal ve İlk Komutlar | 2.1–2.3 | Yönetici yetkisiyle çözülen kurulum |
| 3 | Dosya Sistemi ve Yollar | 3.1–3.3 | Uzun yol hatası |
| 4 | Dizin Gezinme | 4.1–4.3 | Ağ sürücüsünde kaybolmak |
| 5 | Dosya İşlemleri | 5.1–5.3 | Yanlışlıkla silinen dosya |
| 6 | Klasör İşlemleri ve Kopyalama | 6.1–6.3 | 40 GB klasör taşıma |
| 7 | Metin ve Çıktı İşleme | 7.1–7.3 | Günlük dosyasında hata aramak |
| 8 | Yönlendirme ve Boru Hatları | 8.1–8.3 | Rapor üretim zinciri |
| 9 | Ortam Değişkenleri | 9.1–9.3 | PATH bozulması |
| 10 | Toplu İş Dosyalarına Giriş | 10.1–10.3 | Tekrarlayan kopyalama |
| 11 | Batch: Koşul ve Döngü | 11.1–11.3 | Klasördeki dosyaları işleme |
| 12 | Batch: Parametre ve Hata Düzeyi | 12.1–12.3 | Zamanlanmış yedek |
| 13 | Sistem Bilgisi Komutları | 13.1–13.3 | Envanter çıkarma |
| 14 | Disk ve Dosya Sistemi | 14.1–14.3 | Disk dolması ve temizlik |
| 15 | Ağ Komutları | 15.1–15.3 | Bağlantı sorunu teşhisi |
| 16 | Süreç ve Görev Yönetimi | 16.1–16.3 | Kilitlenen süreç |
| 17 | Hizmetler ve Kayıt Defteri | 17.1–17.3 | Hizmet başlamıyor |
| 18 | İzinler ve Güvenlik | 18.1–18.3 | Paylaşım izni karmaşası |
| 19 | PowerShell'e Geçiş | 19.1–19.3 | cmd'den modern kabuğa |
| 20 | Uçtan Uca Proje: Yedekleme Sistemi | 20.1–20.3 | Kuzey Yıldızı yedekleme |

---

## 4. GÖRSEL ÜRETİM PLANI

Toplam **60 görsel**. Hepsi özgün SVG; erişilebilir (`role="img"`, `<title>`, `<desc>`).

| Tür | Adet |
|---|---|
| Terminal ekran maketi | 16 |
| Akış/karar diyagramı | 14 |
| Dosya sistemi ağacı | 9 |
| Yönlendirme/boru şeması | 7 |
| Zaman çizelgesi | 4 |
| Karşılaştırma tablosu | 6 |
| Katman/mimari şeması | 4 |

---

## 5. KOD ÖRNEKLERİ PLANI

- **Toplam:** 120'den fazla komut ve betik bloğu
- **Diller:** cmd (%55), batch (%30), PowerShell (%10), metin (%5)
- **Kural:** `...` gibi kısaltma yok; her komut ve betik tam yazılır
- **Dosya adları:** `yedek.bat`, `rapor.cmd`, `temizlik.bat` gibi gerçekçi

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
| 1 | Eski DOS raporunun kurtarılması | Üretim |
| 2 | Yönetici yetkisi gerektiren kurulum | Bilişim |
| 3 | Uzun yol hatası | Lojistik |
| 4 | Ağ sürücüsünde kaybolmak | Perakende |
| 5 | Yanlışlıkla silinen dosya | Muhasebe |
| 6 | 40 GB klasör taşıma | Medya |
| 7 | Günlükte hata avı | Bilişim |
| 8 | Rapor üretim zinciri | Finans |
| 9 | PATH bozulması | Bilişim |
| 10 | Tekrarlayan kopyalama | Muhasebe |
| 11 | Klasördeki dosyaları işleme | Lojistik |
| 12 | Zamanlanmış yedek | Bilişim |
| 13 | Envanter çıkarma | Eğitim |
| 14 | Disk dolması | Sağlık |
| 15 | Bağlantı teşhisi | Lojistik |
| 16 | Kilitlenen süreç | Üretim |
| 17 | Hizmet başlamıyor | Bilişim |
| 18 | Paylaşım izni | Hukuk |
| 19 | Modern kabuğa geçiş | Bilişim |
| 20 | Yedekleme sistemi teslimi | Lojistik |

---

## 8. DOSYA YAPISI

```
C:\book\kitaplik\komut_istemi_kullanimi\
├── ICINDEKILER.md
├── index.html
├── icindekiler.html
├── dipnotlar.html
├── kaynakca.html
├── sozluk.html
├── bolumler\bolum_01.html … bolum_20.html
├── gorseller\sekil_1_1.svg …
├── cikti\komut_istemi_kullanimi.html
└── indir\komut_istemi_kullanimi.epub
    indir\komut_istemi_kullanimi.pdf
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
