# www.serhatnehir.com.tr

Serhat Nehir'in kişisel sitesi: **statik HTML/CSS/JS** (React/Vite/CRA değil, derleme adımı yok).
Cloudflare Pages kök dizini doğrudan yayınlar. İçerik: 37 Türkçe + 36 İngilizce = 73 kitap,
10 makale, projeler. Mobil uygulama Capacitor 6 ile **bağımsız** paketlenir
(`server.url` yok, çevrimdışı çalışır) ve `@capgo/capacitor-updater` ile OTA güncellenir.

- Geliştirici / destek e-postası: **nehirdijital.dev@gmail.com**
- Adres: Ankara, Türkiye
- Gizlilik Politikası: `https://www.serhatnehir.com.tr/privacy-policy`
- Hata Bildir: `https://www.serhatnehir.com.tr/hata-bildir`
- Reklam: yok · Tüm yaş grupları (PEGI 3 / Everyone / 4+)

## Klasörler

| Yol | Görev |
| --- | --- |
| `index.html`, `404.html`, `makalelerim/` | Ana sayfa, 404, 10 makale |
| `gizlilik-politikasi.html`, `privacy-policy.html`, `public/privacy-policy.html` | Gizlilik Politikası (TR + EN) |
| `hata-bildir.html` | Hata Bildir modülü (otomatik sürüm/platform, mailto + kopyalama) |
| `version.json`, `public/version.json`, `ota/` | Sürüm bilgisi, OTA manifesti ve rehberi |
| `kitaplik/` | 37 TR + 36 EN kitap (`kitaplik/en/` İngilizce) |
| `css/`, `js/`, `fonts/poppins/`, `icons/`, `images/` | Yerel varlıklar (harici CDN/font yok) |
| `js/ota.js` | Web sürüm kontrolü + Capacitor OTA `notifyAppReady()` katmanı |
| `js/satis.js`, `js/cdv-purchase.js` | Mobil uygulama içi satın alma (IAP): 37 kitap açma + yıllık tüm kitaplar aboneliği (5.999,99 TL); web'de etkisiz |
| `IAP-URUNLERI.md`, `kitaplik/ortak/fiyatlar.json` | Mağaza ürün ID'leri, KDV dahil fiyat tablosu |
| `manifest.json`, `sw.js` | PWA + çevrimdışı Service Worker |
| `capacitor.config.json`, `package.json` | Bağımsız Capacitor 6 + OTA yapılandırması |
| `Web Sürümü/` | Web yayın notları, Cloudflare ayar kopyaları, yerel `dist/` yedeği (git dışı) |
| `Android Sürümü/` | Play Store metinleri, görseller, Manifest/Gradle referansları, `keystore-olustur.bat`, kapalı test şablonları |
| `Apple Store Sürümü/` | App Store metinleri, görseller, Info.plist/PrivacyInfo/ExportOptions |
| `MOBİL UYGULAMALAR/` | (Kaldırıldı — içerik yukarıdaki platform klasörlerine taşındı) |
| `mobil/` | Ortak mobil belge |
| `kitaplik-araci/` | Kitap üretimi, denetim (`denetim.js`), mobil kopyalama/doğrulama, sürüm yükseltme, yerel sunucu |
| `functions/`, `_headers`, `_redirects`, `_routes.json` | Cloudflare güvenlik, engelleme, gerçek 404 |
| `admin/` | Yerel yönetim paneli (canlıda 404) |
| `UYGULAMA_GELISTIRICI.html` | Yalnızca yerel geliştirici rehberi — `.gitignore` dışında, **asla push edilmez** |

## Günlük komutlar (Windows)

| Dosya | İş |
| --- | --- |
| `baslat.bat` | Bağımlılık kontrolü + `.env` + yerel önizleme (`http://127.0.0.1:8787`) |
| `durdur.bat` | Yerel önizleme sunucusunu durdurur |
| `denetim.bat` | Site + mobil paket denetimi (rapor: `kitaplik-araci/denetim-raporu.txt`) |
| `mobil-build.bat` | `www/` üretir, doğrular, sürüm senkronunu kontrol eder, `cap sync` ve `Web Sürümü/dist` yedeği |
| `guncelleme-yayinla.bat "1.0.1"` | Sürümü tüm dosyalarda senkronlar → build/doğrulama → güvenli push (Web + OTA) |
| `github-push-et.bat "Mesaj"` | `UYGULAMA_GELISTIRICI.html` takip kontrolü + hassas dosya denetimi + güvenli push |
| `github-yukle.bat "Mesaj"` | Üretim + denetim + commit + rebase + push |
| `mobil-hazirla.bat`, `keystore-olustur.bat` | Capacitor platform kurulumu / Android imza anahtarı |

### Node komutları

```powershell
npm run dev             # yerel geliştirme sunucusu (8787)
npm run lint            # güvenlik/gizlilik/e-posta/erişim denetimi
npm run build           # bağımsız mobil web paketi (www/)
npm run mobil:kontrol   # www/ bağımsızlık ve çevrimdışı doğrulaması
node kitaplik-araci/uret.js            # kitapları ve sayaçları üret
node kitaplik-araci/surum-damgala.js   # css/js ?v= damgasını güncelle
node kitaplik-araci/surum-yukselt.js 1.0.1 --build 2 --not "Not"
```

## Kitap yönetimi

Kitap sırası ve mağaza bağlantıları `kitaplik-araci/veri.json` içindedir; yerel
`/admin` paneliyle düzenlenir. Kitap kaynağı `C:\dev\Kitaplarim` klasörüdür.
Ayrıntılar: `kitaplik-araci/README.md`.

## Mobil uygulama ve OTA

- Mobil paket canlı siteyi **sarmaz** (`server.url` yok); site içeriği `www/` içinden yüklenir.
- `npm run build` → `www/`; `npx cap sync` → `android/` ve `ios/` (varsa).
- OTA: `ota/updates.json` + `ota/serhatnehir-<sürüm>.zip` → `@capgo/capacitor-updater` (autoUpdate).
- Rehberler: `Android Sürümü/YUKLEME-REHBERI.md`, `Apple Store Sürümü/YUKLEME-REHBERI.md`, `ota/README.md`.
- Depoda derlenmiş `.aab`/`.ipa` ve imza dosyası yoktur; mağaza yüklemesi ilgili hesaplardan manuel yapılır.
- Play Console: https://play.google.com/console/u/0/developers/6147440481501817050/home

## Yayın akışı

`guncelleme-yayinla.bat "1.0.1"` veya `github-push-et.bat "Mesaj"` → GitHub `main` →
Cloudflare Pages otomatik yayın. Canlı doğrulama: ana sayfa, `/privacy-policy`,
`/version.json`, `/hata-bildir` 200; `/admin`, `/kitaplik-araci`, `/UYGULAMA_GELISTIRICI`,
`/Android%20S%C3%BCr%C3%BCm%C3%BC/` 404.
