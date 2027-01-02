# Apple Store Sürümü — App Store Yükleme Rehberi (Bağımsız Capacitor Uygulaması)

Uygulama türü: **Bağımsız (standalone) Capacitor 6 paketi**. `server.url` ile canlı
siteyi göstermez; tüm içerik `www/` klasöründen cihaz içinden yüklenir (WKWebView).

| Alan | Değer |
| --- | --- |
| Uygulama adı | Serhat Nehir |
| Bundle ID | `tr.com.serhatnehir.app` |
| Sürüm | 1.0.0 (build 1) |
| Min. iOS | 15.0 (StoreKit 2 — capacitor-plugin-cdv-purchase) |
| Web kökü | `www/` (Capacitor `webDir`) |
| Çevrimdışı | Evet — içerik pakette, Service Worker native'de kayıt edilmez |
| Reklam | Yok |
| Yaş grubu | Tüm yaş grupları (4+) |
| Destek e-posta | nehirdijital.dev@gmail.com |
| Adres | Ankara, Türkiye |
| Gizlilik Politikası URL | https://www.serhatnehir.com.tr/privacy-policy |
| Mağaza görselleri | `Apple Store Sürümü/gorseller/` |

---

## App Store 4.2 (Minimum Functionality) notu

Apple, yalnızca bir web sitesini gösteren uygulamaları 4.2 gerekçesiyle reddeder.
Bu paket bağımsız olduğu, çevrimdışı çalıştığı ve yerel yetenekleri kullandığı için
risk azaltılmıştır:

| Özellik | Durum | Uygulama |
| --- | --- | --- |
| Çevrimdışı okuma | Pakette hazır | Tüm dosyalar `www/` içinde; ağ gerekmez |
| Tema tercihi cihazda | Pakette hazır | `localStorage` + `@capacitor/preferences` |
| Cihaz durum çubuğu | Pakette hazır | `@capacitor/status-bar` |
| Klavye uyumu | Pakette hazır | `@capacitor/keyboard` |
| Ağ durumu algılama | Pakette hazır | `@capacitor/network` |
| Canlı güncelleme (OTA) | Pakette hazır | `@capgo/capacitor-updater` |
| Hata bildirimi | Pakette hazır | `hata-bildir.html` (mailto + kopyalama) |

---

## 0. Ön koşullar

| Gereksinim | Açıklama |
| --- | --- |
| macOS | iOS derlemesi yalnızca macOS'ta yapılabilir |
| Xcode 15+ | App Store Connect yüklemesi için |
| CocoaPods | `sudo gem install cocoapods` |
| Apple Developer Program | Yıllık 99 USD |

---

## 1. Web paketini üret ve doğrula

```bash
node kitaplik-araci/mobil-kopyala.js
node kitaplik-araci/mobil-kontrol.js
```

## 2. iOS projesini oluştur (macOS)

```bash
npm install
npx cap add ios
npx cap sync ios
npx cap open ios
```

`ios/` kaynak klasörü depoda izlenir; yalnızca `Pods/`, `build/`, `DerivedData/` gibi
derleme çıktıları `.gitignore` dışındadır. Yoksa `npx cap add ios` ile yeniden üretilir.

## 3. Xcode ayarları

- **Signing & Capabilities**: Team seçin, Bundle Identifier `tr.com.serhatnehir.app`.
- **General → Deployment Info**: Minimum iOS 13.0, yön: Portrait, iPhone (ve istenirse iPad).
- **Info.plist**: `Info.plist.referans` ile karşılaştırın. `CFBundleDevelopmentRegion` = `tr`,
  `ITSAppUsesNonExemptEncryption` = `NO`, gereksiz izin metinleri (kamera, konum, mikrofon,
  kişiler, fotoğraflar) **bulunmamalıdır**.
- **App Icon 1024×1024**: `gorseller/uygulama-ikonu-1024.png`
  (Assets.xcassets → AppIcon; saydamlık yok).
- **PrivacyInfo.xcprivacy**: `PrivacyInfo.xcprivacy` dosyasını App hedefine ekleyin
  (veri toplanmıyor, tracking yok, yalnızca UserDefaults `CA92.1` API türü).
- **Splash**: `capacitor.config.json` içinde arka plan `#0b1220`.

## 4. Canlı güncelleme (OTA)

`@capgo/capacitor-updater` ile kendi alan adımızdan OTA yapılır:
`capacitor.config.json` → `CapacitorUpdater.updateUrl` =
`https://www.serhatnehir.com.tr/ota/updates.json`. Ayrıntı: `ota/README.md` ve
`UYGULAMA_GELISTIRICI.html` → iOS sekmesi. Yeni native izin/eklenti yoksa App Store'a
yeni sürüm yüklemek gerekmez.

## 5. Arşivle ve yükle

1. Sürüm senkronu: `node kitaplik-araci/surum-yukselt.js 1.0.1 --build 2`
   (`CFBundleShortVersionString` / `CFBundleVersion` güncellenir).
2. Xcode → hedef **Any iOS Device (arm64)**.
3. **Product → Archive**.
4. Organizer → **Distribute App → App Store Connect → Upload** (veya
   `xcodebuild -exportArchive -exportOptionsPlist ExportOptions.plist`).
5. App Store Connect'te sürüm bilgilerini doldurun (`magaza-metinleri.md`).

> Bu Windows makinede macOS/Xcode bulunmadığı için `.ipa` üretilmemiştir; depoda
> imzalı uygulama dosyası yoktur.

## 6. App Store Connect kontrol listesi

- [ ] Uygulama adı: **Serhat Nehir**
- [ ] Alt başlık (30 karakter): "73 kitap, makale, çevrimdışı"
- [ ] Anahtar kelimeler: kitap, yazılım, yapay zeka, makale, KVKK, siber güvenlik, python
- [ ] Açıklama ve sürüm notları → `magaza-metinleri.md`
- [ ] Ekran görüntüleri (6.7" 1290×2796) → `gorseller/ekran-*.png`
- [ ] Uygulama ikonu 1024×1024 → `gorseller/uygulama-ikonu-1024.png`
- [ ] Gizlilik Politikası URL'si: `https://www.serhatnehir.com.tr/privacy-policy`
- [ ] Destek URL'si: `https://www.serhatnehir.com.tr/`
- [ ] Destek / geliştirici e-postası: `nehirdijital.dev@gmail.com`
- [ ] App Privacy: **Veri Toplanmıyor** · Tracking: **Hayır** (satın alma işlemleri Apple tarafından işlenir; geliştiriciye ödeme/kişisel veri ulaşmaz)
- [ ] In-App Purchases: 37 adet `kitap_<slug>` (Non-Consumable) + `tum_kitaplar_yillik` (Auto-Renewable Subscription, 1 yıl, **₺5.999,99**, abonelik grubu `Tum Kitaplar`) — tam liste: `IAP-URUNLERI.md`
- [ ] Abonelik ekranında otomatik yenileme, süre (1 yıl), fiyat ve "Abonelikler" yönetim/iptal bilgisi görünür
- [ ] "Satın Alımları Geri Yükle" düğmesi çalışıyor (App Store kılavuzu 3.1.1)
- [ ] Xcode → Signing & Capabilities → In-App Purchase yeteneği açık
- [ ] Yaş derecelendirmesi: **4+** (tüm kategoriler “Yok”)
- [ ] İhracat uyumluluğu: `ITSAppUsesNonExemptEncryption = NO`
- [ ] İnceleme notu: "Uygulama tamamen çevrimdışı çalışır; kitapların önizlemeleri,
      makaleler ve projeler cihaz içindeki paketten yüklenir. Giriş gerekmez. Satın alma
      işlemleri harici mağazalara yönlendirilir. Reklam yoktur."
