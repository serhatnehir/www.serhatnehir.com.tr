# Android Sürümü — Google Play Yükleme Rehberi (Bağımsız Capacitor Uygulaması)

Uygulama türü: **Bağımsız (standalone) Capacitor 6 paketi**. Canlı web sitesini sarmalar
(TWA / `server.url` / iframe yoktur). Tüm içerik `www/` klasöründen cihaz içinden yüklenir.

| Alan | Değer |
| --- | --- |
| Uygulama adı | Serhat Nehir |
| Paket adı (applicationId) | `tr.com.serhatnehir.app` |
| Sürüm | 1.0.0 (versionCode 1) |
| Min. Android | 7.0 (API 24) |
| Hedef Android | 14 (API 34) |
| Web kökü | `www/` (Capacitor `webDir`) |
| Çevrimdışı | Evet — HTML/CSS/JS/font/ikon/kitap içeriği pakette |
| Reklam | Yok |
| Yaş grubu | Tüm yaş grupları (PEGI 3 / Everyone / 3+) |
| Destek e-posta | nehirdijital.dev@gmail.com |
| Adres | Ankara, Türkiye |
| Gizlilik Politikası URL | https://www.serhatnehir.com.tr/privacy-policy |
| Play Console | https://play.google.com/console/u/0/developers/6147440481501817050/home |
| Mağaza görselleri | `Android Sürümü/gorseller/` |

---

## 0. Ön koşullar

| Gereksinim | Açıklama |
| --- | --- |
| Node.js 18+ | Capacitor CLI ve paketleme betikleri için |
| JDK 17 | Android derlemesi için (Android Studio ile gelir) |
| Android Studio / Android SDK | `ANDROID_HOME` tanımlı olmalı |
| Google Play Geliştirici Hesabı | Play Console adresi yukarıda |

---

## 1. Web paketini üret ve doğrula

```powershell
cd C:\dev\www.serhatnehir.com.tr
node kitaplik-araci\mobil-kopyala.js
node kitaplik-araci\mobil-kontrol.js
```

`mobil-kontrol.js` şunları doğrular: kabuk dosyaları tam, `admin/` ve `kitaplik-araci/`
pakete sızmamış, harici font/CDN yok, `capacitor.config.json` içinde `server.url` yok,
37 TR + 36 EN kitap ve 10 makale `www/` içinde, `UYGULAMA_GELISTIRICI.html` ve
`Web Sürümü/`, `Android Sürümü/`, `Apple Store Sürümü/`, `public/` pakete sızmamış.

Alternatif tek adım: `mobil-build.bat` veya `mobil-hazirla.bat`.

## 2. Android projesini oluştur

```powershell
npm install
npx cap add android
npx cap sync android
npx cap open android
```

`android/` kaynak klasörü depoda izlenir; yalnızca `android/app/build/`,
`android/.gradle/` gibi derleme çıktıları `.gitignore` dışındadır. Başka bir makinede
`android/` yoksa `npx cap add android` ile yeniden üretilir.

## 3. Uygulama kimliği, sürüm ve izinler

`android/app/build.gradle` içinde kontrol edin (`build.referans.gradle` ile karşılaştırın):

```gradle
namespace "tr.com.serhatnehir.app"
defaultConfig {
    applicationId "tr.com.serhatnehir.app"
    versionCode 1
    versionName "1.0.0"
    minSdkVersion 24
    targetSdkVersion 34
}
```

Sürüm güncellemek için elle düzenlemek yerine:

```powershell
node kitaplik-araci\surum-yukselt.js 1.0.1 --build 2 --not "Sürüm notu"
```

Bu betik `package.json`, `version.json`, `public/version.json`, `capacitor.config.json`,
`android/app/build.gradle` ve `ios/App/App/Info.plist` (varsa) dosyalarını birlikte günceller.

`AndroidManifest.xml` içinde **yalnızca `INTERNET` izni** bulunur (isteğe bağlı OTA
kontrolü için). Konum, kamera, mikrofon, kişiler, depolama, bildirim izni yoktur.
Referans: `Android Sürümü/AndroidManifest.referans.xml`.

## 4. İmza anahtarı oluştur (bir kez, depo dışında)

Hazır betik: `Android Sürümü\keystore-olustur.bat` (anahtarı
`Android Sürümü\releases\` altında üretir; bu klasör `.gitignore` dışındadır).

Elle:

```powershell
keytool -genkeypair -v -keystore "C:\gizli\serhatnehir-android.keystore" `
  -alias serhatnehir -keyalg RSA -keysize 2048 -validity 10000
```

`android/keystore.properties` (git'e **girmez**):

```properties
storeFile=C:/gizli/serhatnehir-android.keystore
storePassword=***
keyAlias=serhatnehir
keyPassword=***
```

`build.gradle` imzalama bloğu için `build.referans.gradle` dosyasına bakın.

## 5. İmzalı AAB üret

```powershell
npm run mobil:aab
```

Çıktı: `android\app\build\outputs\bundle\release\app-release.aab`
Kopyalama önerisi: `Android Sürümü\releases\serhatnehir-1.0.0.aab` (git dışı).

Bu Windows makinede Android SDK/JDK kurulu değilse AAB üretilemez; dosya depoda yoktur
ve üretilmemiştir. Mağazaya yükleme Play Console'dan manuel yapılır.

## 6. Canlı güncelleme (OTA)

Canlı güncelleme `@capgo/capacitor-updater` ile kendi alan adımızdan yapılır:

1. `www/` içeriğini zip'leyin: `ota/serhatnehir-<sürüm>.zip` (kökünde `index.html`).
2. `ota/updates.json` içine `version`, `url` ve `sha256` checksum yazın.
3. Push edin → uygulama bir sonraki açılışta paketi indirir ve uygular.

Ayrıntı: `ota/README.md` ve `UYGULAMA_GELISTIRICI.html` → Android sekmesi.
Yeni native izin/eklenti yoksa mağazaya yeni AAB yüklemek gerekmez.

## 7. Kapalı test (12 test kullanıcısı / 14 gün)

Yeni kişisel geliştirici hesapları için Google Play, üretim öncesi **en az 12 test
kullanıcısı ile 14 gün kesintisiz kapalı test** ister. Tüm adımlar, Google Groups
kurulumu, Türkçe/İngilizce paylaşım şablonları ve 14 günlük takip listesi:
`Android Sürümü/kapali-test-paylasim-metinleri.txt`.

## 8. Play Console kontrol listesi

- [ ] Uygulama adı: **Serhat Nehir**
- [ ] Kısa açıklama (80 karakter) → `magaza-metinleri.md`
- [ ] Tam açıklama (4000 karakter) → `magaza-metinleri.md`
- [ ] Uygulama ikonu 512×512 PNG → `gorseller/uygulama-ikonu-512.png`
- [ ] Öne çıkan grafik 1024×500 PNG → `gorseller/one-cikan-gorsel-1024x500.png`
- [ ] Telefon ekran görüntüleri (5 adet, 1080×1920) → `gorseller/ekran-*.png`
- [ ] Kategori: Kitaplar ve Referans
- [ ] İletişim e-postası: `nehirdijital.dev@gmail.com` · Web: `https://www.serhatnehir.com.tr/`
- [ ] Gizlilik Politikası: `https://www.serhatnehir.com.tr/privacy-policy`
- [ ] Reklamlar: **Hayır**
- [ ] Uygulama erişimi: tüm işlevler kısıtlamasız (giriş yok)
- [ ] Hedef kitle: **Tüm yaş grupları** (çocuklara yönelik değil; aile dostu içerik)
- [ ] İçerik derecelendirmesi: tüm bölümler “Yok” → Everyone / PEGI 3 / 3+
- [ ] Data safety: **Veri toplanmıyor, veri paylaşılmıyor, izleme yok** (satın alma durumu yalnızca cihazda tutulur; kart bilgisi uygulamaya ulaşmaz)
- [ ] Monetize → Products: 37 adet `kitap_<slug>` (Non-consumable, tek seferlik, TR fiyatları `IAP-URUNLERI.md`)
- [ ] Monetize → Subscriptions: `tum_kitaplar_yillik` (base plan `yillik`, P1Y, otomatik yenilenen, **5.999,99 TL/yıl**, KDV dahil)
- [ ] In-app purchases: **Var** (isteğe bağlı; Google Play Billing `capacitor-plugin-cdv-purchase`)
- [ ] "Satın Alımları Geri Yükle" ve abonelik yönetimi mağaza hesabından çalışıyor
- [ ] Ads: **Uygulama reklam içermiyor**
- [ ] AAB imzalama ve Internal testing → Closed testing → Production akışı
