# OTA — Canlı Güncelleme (Android / iOS)

Mobil uygulama canlı web sitesine bağlanmaz (`server.url` yoktur); içerik `www/`
paketinin içinde gömülüdür. Canlı güncelleme, `@capgo/capacitor-updater` eklentisi
ile **kendi alan adımızdan** (`https://www.serhatnehir.com.tr/ota/`) yapılır.

## Akış

1. `node kitaplik-araci/mobil-kopyala.js` → `www/` üretilir.
2. `npm run mobil:sync` (`npx cap sync`) → `www/` platform projelerine kopyalanır.
3. Yeni sürümde `www/` içeriği zip'lenir: `ota/serhatnehir-<sürüm>.zip`.
   Zip'in kökünde `index.html` bulunmalıdır (klasör iç içe olmamalıdır).
4. `ota/updates.json` güncellenir:

```json
{
  "version": "1.0.1",
  "url": "https://www.serhatnehir.com.tr/ota/serhatnehir-1.0.1.zip",
  "checksum": "<zip dosyasının sha256 değeri>"
}
```

5. `main` dalına push edilir → Cloudflare Pages hem siteyi hem `ota/updates.json`
   ve zip dosyasını yayınlar.

## Capacitor yapılandırması

`capacitor.config.json` içinde:

```json
"CapacitorUpdater": {
  "autoUpdate": true,
  "updateUrl": "https://www.serhatnehir.com.tr/ota/updates.json",
  "resetWhenUpdate": true
}
```

`js/ota.js` uygulama açılışında `CapacitorUpdater.notifyAppReady()` çağrısını yapar
(eklenti yoksa sessizce atlar) ve web tarafında `version.json` üzerinden yeni sürüm
kontrolü yapar. İnternet yoksa hata verilmez; mevcut gömülü paket çalışmaya devam eder.

## Not

- Yeni native eklenti/izin gerekmiyorsa mağazaya yeni `.aab`/`.ipa` yüklemek gerekmez;
  OTA paketi yeterlidir.
- Native bağımlılık değiştiyse (Capacitor sürümü, izin, eklenti) imzalı yeni paket
  mağazalara yüklenmelidir.
- Zip dosyaları büyük olabileceği için depoya eklenmez; `.gitignore` dışındadır.
- `ota/updates.json` şu an `1.0.0` değerini taşır; uygulama sürümü (1.1.0) daha yüksek olduğundan
  indirme denenmez. Yeni bir OTA paketi yayımlarken zip'i ve `updates.json` sürümünü
  uygulama sürümünden **yüksek** bir değere getirin.
- 1.1.0 sürümü yeni native eklenti (`capacitor-plugin-cdv-purchase`) içerdiği için ilk kez
  mağazadan (yeni AAB/IPA) yüklenmelidir; sonraki içerik güncellemeleri OTA ile dağıtılabilir.

## Sürüm senkronizasyonu

`guncelleme-yayinla.bat` / `node kitaplik-araci/surum-yukselt.js <sürüm>` şu dosyaları
birlikte günceller: `package.json`, `version.json`, `public/version.json`,
`capacitor.config.json`, varsa `android/app/build.gradle` (`versionCode`/`versionName`)
ve `ios/App/App/Info.plist` (`CFBundleShortVersionString`/`CFBundleVersion`).
