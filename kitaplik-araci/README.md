# Kitaplık Yönetimi

Bu klasör, sitedeki kitap vitrinini üreten araçları içerir. **Web'e kapalıdır** (`.htaccess` ile), yalnızca kendi bilgisayarında çalıştırılır.

## Dosyalar

| Dosya | Görev |
| --- | --- |
| `uret.js` | Kitapları kopyalar, yaklaşık %10 ücretsiz önizleme sayfalarını ve ana sayfa kartlarını üretir. |
| `veri.json` | Panelden indirilen ayarlar: kitap sırası ve satın alma bağlantıları. Yoksa varsayılanlar kullanılır. |
| `kontrol.js` | Üretim sonrası hızlı doğrulama (kart sayısı, mükerrer kontrolü, sayaçlar). |

## Günlük akış

1. `admin/index.html` dosyasını tarayıcıda aç (sitedeki **Admin** bağlantısı).
2. Kitapları sürükleyerek veya **↑ ↓** ile sırala.
3. Satın alma bağlantılarını gir. **Boş bıraktığın mağaza sitede hiç görünmez.**
   - Sadece Google Play doluysa → yalnızca Google Play düğmesi çıkar.
   - Google + Kobo doluysa → yalnızca bu ikisi çıkar.
   - Üçü de boşsa → "satın alma bağlantısı henüz eklenmedi" notu görünür.
4. **JSON indir** → inen `veri.json` dosyasını bu klasöre kopyala.
5. Üret:

```powershell
node kitaplik-araci/uret.js
node kitaplik-araci/kontrol.js
```

6. `git add -A && git commit -m "Kitaplık güncellendi" && git push`

## Notlar

- `kitaplik/index.html` portalı artık üretilmez. Kitapların listesi ana sayfadaki `#kitaplarim` bölümüdür; kitap sayfalarındaki "Kitaplarım" bağlantıları oraya gider. Eski `/kitaplik/` adresi `.htaccess` ile `/#kitaplarim` adresine yönlendirilir.
- Ücretsiz önizleme her kitabın yaklaşık %10'udur (en az 1 bölüm). Satın alma düğmeleri ayrı bir sayfaya değil, doğrudan doldurulmuş ilk mağaza bağlantısına gider; `satin-al.html` üretilmez.
- Ana sayfa kartlarında **Kitabı Aç** doğrudan `onizleme.html` sayfasını, **Satın Al** ise kitabın kendi `index.html` sayfasını açar. Satın Al yalnızca en az bir mağaza bağlantısı doluysa görünür.
- Ana sayfanın sitesi ikonu (`images/favicon.ico`) üretim sırasında bütün HTML sayfalarına eklenir.
- Panel değişiklikleri önce tarayıcının `localStorage`'ında tutulur. `veri.json` oluşturmadan yayına bir şey yansımaz.
- `veri.json` içinde bir kitap varsa, o kitabın bağlantıları **tamamen** bu dosyadan okunur (temizlediğin bağlantı geri gelmez). Dosyada olmayan kitaplar `<kaynak>\ortak\magaza.json` ve `uret.js` içindeki yerleşik listeyi kullanır.
- `uret.js` her çalıştığında `kitaplik/` klasörünü sıfırdan üretir; `index.html` kart ızgarasını da baştan yazar. Bu yüzden tekrar çalıştırmak mükerrer kart oluşturmaz.
- Kitap kaynakları: `C:\dev\book\kitaplik\<slug>\` (eski konum `C:\book\kitaplik` de desteklenir; `uret.js` hangisi varsa onu kullanır). Yeni kitap eklemek için kaynak klasörü ve `ortak/kitaplar.json` kaydı gerekir.
- Kitapların PDF/EPUB/DOCX dosyaları (`indir/`) ve kilitli bölüm metinleri bilinçli olarak siteye kopyalanmaz.


## İngilizce baskılar

Kaynakta `en/<slug>/` altında kitapların İngilizce sürümleri bulunur. Üretim bunları
`kitaplik/en/<slug>/` altına taşır; **aynı %10 önizleme kuralı** uygulanır
(ilk %10 dışındaki bölüm metni kopyalanmaz, kilitli bölümler için yer tutucu üretilir).

- Ana sayfadaki **KİTAPLARIM** bölümünde başlığın yanında **TR | EN** düğmeleri vardır.
  TR seçiliyken Türkçe 37 kart + Türkçe kategori filtreleri, EN seçiliyken İngilizce 37 kart
  (`kitaplik/en/<slug>/`) + İngilizce kategori filtreleri (All, Web Development, Software
  Development, Data, Artificial Intelligence, Computer Usage, Other) gösterilir; ikisi aynı
  anda görünmez. Seçim `localStorage` (`sn-kitap-dil`) ile hatırlanır. İngilizce kartlarda
  `Preview` → `onizleme.html`.
- Kitap sayaçları (büyük sayı ve kategori dağılımı) Türkçe + İngilizce baskıları birlikte
  sayar (37 + 37 = 74). Özgeçmişte "37 Türkçe, 37 İngilizce olmak üzere toplam 74 kitabım"
  yazar; bu sayılar `uret.js` içinde otomatik güncellenir.
- Her TR/EN sayfasında sağ üstte **TR | EN** dil düğmesi vardır; aynı sayfanın karşılığına geçer.
- `en/` için ana sayfa `main` etiketi, önizleme sayfaları ve kilitli bölüm yer tutucuları
  `kitaplik-araci/uret.js` tarafından üretilir (`onizlemeUretEn`, `kilitliBolumYerTutucuEn`).
- İngilizce kaynak içindeki `indir/`, `tam/` (tam metin) ve `ceviri/` klasörleri siteye kopyalanmaz.
