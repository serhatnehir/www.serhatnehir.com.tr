# Web Sürümü — Cloudflare Pages

Bu proje **derlemesiz statik HTML/CSS/JS** sitesidir (React/Vite/CRA değil).
Cloudflare Pages yayın kökü doğrudan depo köküdür (`/`), build komutu yoktur.
`public/` klasörü Vite projelerindeki gibi bir derleme kaynağı değildir; bu projede
`index.html`, `_headers`, `_redirects`, `manifest.json`, `sw.js`, `version.json`,
`privacy-policy.html` dosyaları **kök dizinde** yer alır.

## Yayın akışı

1. `main` dalına push → GitHub → Cloudflare Pages otomatik yayın.
2. Yeni sürümde `package.json`, `version.json`, `public/version.json`,
   `capacitor.config.json` ve HTML `meta app-version` senkron güncellenir
   (`guncelleme-yayinla.bat` veya `node kitaplik-araci/surum-yukselt.js 1.0.1`).
3. Web sitesi açıldığında `js/ota.js` `/version.json` dosyasını kontrol eder; yeni
   sürüm varsa kullanıcıya “Yeni sürüm hazır — Yenile” bildirimi gösterir.
4. Service Worker (`sw.js`) uygulama kabuğunu önbelleğe alır; HTML Network-First,
   statik varlıklar Cache-First çalışır. Sürüm artırılınca eski önbellek silinir.

## Cloudflare Pages ayarları

| Ayar | Değer |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | (boş) |
| Build output directory | `/` |
| Root directory | `/` |
| Environment variables | yok (istemci tarafında sır yok) |

## Dosyalar

| Dosya | Görev |
| --- | --- |
| `_headers` | CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, önbellek |
| `_redirects` | Kaldırılan sayfalar ve eski proje adresleri için 301 |
| `_routes.json` | Functions'ın çalışacağı engelli yollar |
| `functions/[[path]].js` | Engelli yollar + gerçek 404 |
| `manifest.json` | PWA manifest |
| `sw.js` | Service Worker (native ortamda kayıt edilmez) |
| `version.json` | Web + OTA sürüm bilgisi (kök + `public/version.json` kopyası) |
| `privacy-policy.html` | Gizlilik Politikası (TR + EN) — `/privacy-policy` ve `/public/privacy-policy.html` |
| `hata-bildir.html` | Hata Bildir modülü (mailto + kopyalama) |
| `ota/updates.json` | Mobil OTA manifest şablonu |
| `Web Sürümü/cloudflare-pages-ayarlari.txt` | Ayar özeti |
| `Web Sürümü/_headers.kopya`, `_redirects.kopya` | Yerel yedek kopyalar |

> `Web Sürümü/dist/` ve `Web Sürümü/build/` yerel derleme yedeği içindir; `.gitignore`
> ile depo dışında tutulur.
