# Serhat Nehir — Google Play Yükleme Rehberi (Bağımsız Capacitor Uygulaması)

Uygulama türü: **Bağımsız (standalone) Capacitor 6 paketi** — canlı siteyi sarmalar
(TWA / WebView URL yükleme) **yoktur**. Tüm içerik `www/` klasöründen cihaz içinden yüklenir.

| Alan | Değer |
| --- | --- |
| Uygulama adı | Serhat Nehir |
| Paket adı (applicationId) | `tr.com.serhatnehir.app` |
| Sürüm | 1.0.0 (versionCode 1) |
| Min. Android | 7.0 (API 24) — Capacitor 6 varsayılanı |
| Hedef Android | 14 (API 34) |
| Web kökü | `www/` (Capacitor `webDir`) |
| Çevrimdışı | Evet — HTML/CSS/JS/font/ikon/kitap içeriği pakette |
| Mağaza görselleri | `store-assets/google-play/` |

---

## 0. Ön koşullar

| Gereksinim | Açıklama |
| --- | --- |
| Node.js 18+ | Capacitor CLI ve paketleme betikleri için |
| JDK 17 | Android derlemesi için (Android Studio ile gelir) |
| Android Studio / Android SDK | `ANDROID_HOME` tanımlı olmalı |
| Google Play Geliştirici Hesabı | Tek seferlik 25 USD kayıt ücreti |

---

## 1. Web paketini üret ve doğrula

```powershell
cd C:\dev\www.serhatnehir.com.tr
node kitaplik-araci\mobil-kopyala.js
node kitaplik-araci\mobil-kontrol.js
```

`mobil-kontrol.js` şunları doğrular: kabuk dosyaları tam, `admin/` ve `kitaplik-araci/`
pakete sızmamış, harici font/CDN yok, `capacitor.config.json` içinde `server.url` yok,
37 TR + 36 EN kitap ve 10 makale `www/` içinde.

Alternatif: `mobil-hazirla.bat` tüm adımları (npm install, www/, cap add, cap sync) çalıştırır.

## 2. Android projesini oluştur

```powershell
npm install
npx cap add android
npx cap sync android
npx cap open android
```

`android/` klasörü `.gitignore` ile dışlanmıştır; her geliştirici kendi makinesinde
`npx cap add android` ile yeniden üretir. Kaynak gerçek `www/` + `capacitor.config.json`'dur.

## 3. Uygulama kimliği ve sürüm

`android/app/build.gradle` içinde Capacitor şablonu `applicationId` ve sürümü
`capacitor.config.json` / `package.json` değerlerinden alır. Kontrol edin:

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

Her yeni mağaza sürümünde `versionCode` bir artırılmalı, `versionName` güncellenmelidir.

## 4. İmza anahtarı oluştur (bir kez, depo dışında saklayın)

```powershell
keytool -genkeypair -v -keystore C:\gizli\serhatnehir-android.keystore `
  -alias serhatnehir -keyalg RSA -keysize 2048 -validity 10000
```

`android/keystore.properties` (git'e **girmez**):

```properties
storeFile=C:/gizli/serhatnehir-android.keystore
storePassword=***
keyAlias=serhatnehir
keyPassword=***
```

`android/app/build.gradle` içinde imzalama bloğu:

```gradle
def keystoreProperties = new Properties()
def keystorePropertiesFile = rootProject.file("keystore.properties")
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}
android {
    signingConfigs {
        release {
            storeFile file(keystoreProperties["storeFile"])
            storePassword keystoreProperties["storePassword"]
            keyAlias keystoreProperties["keyAlias"]
            keyPassword keystoreProperties["keyPassword"]
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro"
        }
    }
}
```

## 5. İmzalı AAB üret

```powershell
cd C:\dev\www.serhatnehir.com.tr
npm run mobil:aab
```

Çıktı: `android\app\build\outputs\bundle\release\app-release.aab`

Node/JDK yoksa bu adım bu makinede çalıştırılamaz; `.aab` dosyası **bu depoda yoktur
ve üretilmemiştir**. Mağazaya yükleme, imzalı AAB'nin Play Console'da elle
yüklenmesiyle yapılır.

## 6. Play Console kontrol listesi

- [ ] Uygulama adı: **Serhat Nehir**
- [ ] Kısa açıklama (80 karakter) → `magaza-metinleri.md`
- [ ] Tam açıklama (4000 karakter) → `magaza-metinleri.md`
- [ ] Uygulama ikonu 512×512 PNG → `store-assets/google-play/uygulama-ikonu-512.png`
- [ ] Öne çıkan grafik 1024×500 PNG → `store-assets/google-play/one-cikan-gorsel-1024x500.png`
- [ ] Telefon ekran görüntüleri (en az 2, 1080×1920) → `store-assets/google-play/ekran-*.png`
- [ ] İçerik derecelendirmesi anketi (kitap/makale içeriği, reklam yok, kullanıcı verisi toplanmıyor)
- [ ] Veri güvenliği formu: **Veri toplanmıyor / paylaşılmıyor** (site çerez kullanmaz, hesap yoktur)
- [ ] Geliştirici / destek e-postası: `nehirdijital.dev@gmail.com` (Play Console → Store presence → Main store listing → Contact details)
- [ ] Gizlilik politikası URL'si: `https://www.serhatnehir.com.tr/gizlilik-politikasi` (yayında hazır; kaynak: `gizlilik-politikasi.html`)
- [ ] APK/AAB imzalama: yukarıdaki release anahtarı

## 7. Yeni sürüm yayınlama

```powershell
node kitaplik-araci\mobil-kopyala.js
node kitaplik-araci\mobil-kontrol.js
npm run mobil:sync
npm run mobil:aab
```

1. `versionCode`/`versionName` artır → 2. AAB üret → 3. Play Console'a yükle →
4. İncelemeye gönder.

> Not: Eski `ATIK/eski-google-play-twa/` klasöründeki TWA şablonu **kullanılmaz**;
> o şablon canlı siteyi sarıyordu ve bu nedenle bağımsız/çevrimdışı gereksinimini karşılamıyordu.
