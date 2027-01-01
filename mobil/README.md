# Mobil Uygulama — Bağımsız Capacitor Paketi

Bu klasör, sitenin **canlı URL sarmalayıcısı olmadan** (TWA / `server.url` yok)
Capacitor 6 ile bağımsız Android ve iOS uygulaması olarak paketlenmesi için
ortak belgeleri ve yardımcı dosyaları tutar.

## Nasıl çalışır?

1. `node kitaplik-araci/mobil-kopyala.js` → statik sitenin tamamı (HTML, CSS, JS,
   yerel Poppins fontları, ikonlar, 73 kitap, 10 makale) `www/` klasörüne kopyalanır.
   `www/` geçicidir, `.gitignore` ile dışlanır.
2. `capacitor.config.json` → `webDir: "www"`, `server.url` **yok**, `allowNavigation` boş.
   Uygulama tüm içeriği cihazın içinden (`https://localhost` şeması) yükler.
3. `npx cap add android` / macOS'ta `npx cap add ios` → platform projeleri üretilir.
4. `npx cap sync` → `www/` platform projelerine kopyalanır.
5. Android Studio / Xcode ile imzalı `.aab` / `.ipa` üretilir.

## Hızlı komutlar (Windows)

| Dosya / komut | İş |
| --- | --- |
| `mobil-hazirla.bat` | www/ üretir, `npm install`, doğrular, platform ekler, `cap sync` yapar |
| `npm run mobil:dogrula` | Yalnızca `www/` üretip bağımsızlık/harici kaynak denetimi yapar |
| `npm run mobil:android` | Senkronize edip Android Studio'yu açar |
| `npm run mobil:ios` | Senkronize edip Xcode'u açar (yalnızca macOS) |
| `npm run mobil:aab` | Release `.aab` üretir (`android/gradlew.bat bundleRelease`) |

## Neden bağımsız paket?

- İnternet olmadan da açılır: HTML/CSS/JS/fontlar/ikonlar/kitaplık verisi cihazdadır.
- Web Service Worker'ı native kabukta kayıt edilmez (`js/script.js` içinde
  `Capacitor.isNativePlatform()` kontrolü vardır); native kabuk dosyaları doğrudan
  cihazdan yükler.
- Mağaza kuralları (Google Play "Minimum Functionality", App Store 4.2) için
  çevrimdışı okuma, yerel tema, cihaz durum çubuğu uyumu gibi yerel özellikler
  Capacitor eklentileriyle (`@capacitor/preferences`, `@capacitor/status-bar`,
  `@capacitor/network`, `@capacitor/splash-screen`, `@capacitor/keyboard`) hazırdır.

## İmzalama sırları

`*.keystore`, `*.jks`, `*.p12`, `*.mobileprovision`, `android.keystore.properties`,
`google-services.json` ve `GoogleService-Info.plist` dosyaları `.gitignore` ile
dışlanmıştır; **asla** depoya eklenmez. Ayrıntılar:

- `Android Sürümü/YUKLEME-REHBERI.md`
- `Apple Store Sürümü/YUKLEME-REHBERI.md`
- `ota/README.md` (canlı güncelleme / OTA)
