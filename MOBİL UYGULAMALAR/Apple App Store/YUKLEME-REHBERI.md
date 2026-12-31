# Serhat Nehir — Apple App Store Yükleme Rehberi (Bağımsız Capacitor Uygulaması)

Uygulama türü: **Bağımsız (standalone) Capacitor 6 paketi** — `server.url` ile canlı
siteyi göstermez; tüm içerik `www/` klasöründen cihaz içinden yüklenir (WKWebView).

| Alan | Değer |
| --- | --- |
| Uygulama adı | Serhat Nehir |
| Bundle ID | `tr.com.serhatnehir.app` |
| Sürüm | 1.0.0 (build 1) |
| Min. iOS | 13.0 (Capacitor 6 varsayılanı) |
| Web kökü | `www/` (Capacitor `webDir`) |
| Çevrimdışı | Evet — içerik pakette, Service Worker native'de kayıt edilmez |
| Mağaza görselleri | `store-assets/apple-app-store/` |

---

## App Store 4.2 (Minimum Functionality) notu

Apple, yalnızca bir web sitesini gösteren uygulamaları 4.2 gerekçesiyle reddeder.
Bu paket bağımsız olduğu ve aşağıdaki yerel yetenekleri kullandığı için risk
azaltılmıştır; yine de inceleme öncesi en az iki yerel özelliğin çalıştığını gösterin:

| Özellik | Durum | Uygulama |
| --- | --- | --- |
| Çevrimdışı okuma | Pakette hazır | Tüm dosyalar `www/` içinde; ağ gerekmez |
| Tema tercihi cihazda | Pakette hazır | `localStorage` + `@capacitor/preferences` |
| Cihaz durum çubuğu | Pakette hazır | `@capacitor/status-bar` |
| Klavye uyumu | Pakette hazır | `@capacitor/keyboard` |
| Ağ durumu algılama | Pakette hazır | `@capacitor/network` |
| Paylaşım | İsteğe bağlı | `@capacitor/share` eklenebilir |

---

## 0. Ön koşullar

| Gereksinim | Açıklama |
| --- | --- |
| macOS | iOS derlemesi yalnızca macOS'ta yapılabilir (bu Windows makinede üretilemez) |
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

`ios/` klasörü `.gitignore` ile dışlanmıştır; `npx cap add ios` ile yeniden üretilir.

## 3. Xcode ayarları

- **Signing & Capabilities**: Team seçin, Bundle Identifier `tr.com.serhatnehir.app`.
- **General → Deployment Info**: Minimum iOS 13.0, yön: Portrait, iPhone + iPad (veya yalnız iPhone).
- **Info.plist**: Uygulama Türkçe ağırlıklıdır; `CFBundleDevelopmentRegion` = `tr`.
  Dış bağlantılar (Kobo, Google Play, Apple Books, wa.me) sistem tarayıcısında açılır;
  `LSApplicationQueriesSchemes` gerekmez.
- **App Icon 1024×1024**: `store-assets/apple-app-store/uygulama-ikonu-1024.png`
  (Assets.xcassets → AppIcon).
- **Splash**: Capacitor SplashScreen eklentisi kullanılır; `capacitor.config.json`
  içinde arka plan `#0b1220`.
- **PrivacyInfo.xcprivacy**: Uygulama veri toplamaz; `NSPrivacyTracking = false`,
  toplanan veri türleri boş, `NSPrivacyAccessedAPITypes` yalnızca gerekliyse
  (UserDefaults için `CA92.1`).

## 4. Arşivle ve yükle

1. Xcode → hedef cihaz **Any iOS Device (arm64)**.
2. **Product → Archive**.
3. Organizer → **Distribute App → App Store Connect → Upload**.
4. App Store Connect'te sürüm bilgilerini doldurun (`magaza-metinleri.md`).

> Bu Windows makinede macOS/Xcode bulunmadığı için `.ipa` üretilmemiştir; depoda
> imzalı uygulama dosyası yoktur.

## 5. App Store Connect kontrol listesi

- [ ] Uygulama adı: **Serhat Nehir**
- [ ] Alt başlık (30 karakter): "73 kitap, 10 makale, çevrimdışı"
- [ ] Anahtar kelimeler: kitap, yazılım, yapay zeka, makale, KVKK, siber güvenlik, python
- [ ] Açıklama → `magaza-metinleri.md`
- [ ] Ekran görüntüleri (6.7" 1290×2796) → `store-assets/apple-app-store/ekran-*.png`
- [ ] Uygulama ikonu 1024×1024 → `store-assets/apple-app-store/uygulama-ikonu-1024.png`
- [ ] Gizlilik: **Veri Toplanmıyor**
- [ ] Yaş sınırı: 4+
- [ ] Gizlilik Politikası URL'si: `https://www.serhatnehir.com.tr/gizlilik-politikasi` (yayında hazır; kaynak: `gizlilik-politikasi.html`)
- [ ] Destek URL'si: `https://www.serhatnehir.com.tr/`
- [ ] Destek / geliştirici e-postası: `nehirdijital.dev@gmail.com` (App Store Connect → App Information → Contact Information)
- [ ] İnceleme notu: "Uygulama tamamen çevrimdışı çalışır; kitapların önizlemeleri,
      makaleler ve projeler cihaz içindeki paketten yüklenir. Satın alma işlemleri
      harici mağazalara yönlendirilir."

> Eski `ATIK/eski-apple-app-store/` klasöründeki sarmalayıcı (`server.url`) şablonu
> **kullanılmaz**.
