# www.serhatnehir.com.tr

Serhat Nehir'in kişisel sitesi: **statik HTML/CSS/JS** (React değil, derleme adımı yok).
Cloudflare Pages kök dizini doğrudan yayınlar. İçerik: 37 Türkçe + 36 İngilizce = 73 kitap,
10 makale, projeler. Tam geliştirici rehberi: `UYGULAMA_GELISTIRICI.html` (yalnızca yerel;
canlı sitede yayımlanmaz, Functions ile 404 döner).

## Klasörler

| Yol | Görev |
| --- | --- |
| `index.html`, `404.html`, `makalelerim/` | Ana sayfa, 404, 10 makale |
| `gizlilik-politikasi.html` | Herkese açık gizlilik politikası (mağazalara verilen adres: `/gizlilik-politikasi`) |
| `kitaplik/` | 37 TR + 36 EN kitap (`kitaplik/en/` İngilizce) |
| `css/`, `js/`, `fonts/poppins/`, `icons/`, `images/` | Yerel varlıklar (harici CDN/font yok) |
| `manifest.json`, `sw.js` | PWA + çevrimdışı Service Worker |
| `capacitor.config.json`, `package.json` | Bağımsız Capacitor 6 mobil paketi |
| `MOBİL UYGULAMALAR/Google Play Store/`, `MOBİL UYGULAMALAR/Apple App Store/`, `mobil/` | Mağaza rehberleri, metinler, ortak mobil belge |
| `store-assets/` | Mağaza ekran görüntüleri, ikonlar, öne çıkan görsel |
| `kitaplik-araci/` | Kitap üretimi, kontrol, denetim, mobil kopyalama/doğrulama |
| `functions/`, `_headers`, `_redirects`, `_routes.json` | Cloudflare güvenlik, engelleme, 404 |
| `admin/` | Yerel yönetim paneli (canlıda 404) |

## Günlük komutlar (Windows)

| Dosya | İş |
| --- | --- |
| `baslat.bat` | Yerel önizleme (`http://127.0.0.1:8787`) |
| `durdur.bat` | Yerel sunucuyu durdurur |
| `denetim.bat` | Site + mobil paket denetimi (rapor: `kitaplik-araci/denetim-raporu.txt`) |
| `mobil-hazirla.bat` | `www/` üretir, Capacitor bağımlılıklarını kurar, platform ekler, senkronize eder |
| `github-yukle.bat "Mesaj"` | Üretim + denetim + commit + rebase + push |
| `github-push-et.bat "Mesaj"` | Hassas dosya denetimli güvenli push |

### Doğrudan Node komutları

```powershell
node kitaplik-araci/uret.js            # kitapları ve sayaçları üret
node kitaplik-araci/surum-damgala.js   # css/js ?v= damgasını güncelle
node kitaplik-araci/denetim.js         # harici kaynak, bağlantı, gizli bilgi, PWA, mobil denetimi
node kitaplik-araci/mobil-kopyala.js   # statik site -> www/
node kitaplik-araci/mobil-kontrol.js   # www/ bağımsızlık ve çevrimdışı doğrulaması
```

## İletişim ve yasal

Geliştirici / destek e-postası: `nehirdijital.dev@gmail.com`
Gizlilik Politikası: `https://www.serhatnehir.com.tr/gizlilik-politikasi`
Google Play ve App Store yayın bilgileri: `UYGULAMA_GELISTIRICI.html` → “Gizlilik politikası ve mağaza yayın bilgileri” bölümü.

## Kitap yönetimi

Kitap sırası ve mağaza bağlantıları `kitaplik-araci/veri.json` içindedir; yerel
`/admin` paneliyle düzenlenir. Kitap kaynağı `C:\dev\Kitaplarim` klasörüdür.
Ayrıntılar: `kitaplik-araci/README.md`.

## Mobil uygulama (özet)

- Mobil paket canlı siteyi **sarmaz** (`server.url` yok); site içeriği `www/` içinden yüklenir.
- `node kitaplik-araci/mobil-kopyala.js` → `www/` üretir.
- `mobil-hazirla.bat` → `npm install`, doğrulama, `npx cap add android` (ve macOS'ta `ios`), `npx cap sync`.
- Ayrıntılı yayın adımları: `MOBİL UYGULAMALAR/Google Play Store/YUKLEME-REHBERI.md`,
  `MOBİL UYGULAMALAR/Apple App Store/YUKLEME-REHBERI.md`, `mobil/README.md`.
- Depoda derlenmiş `.aab`/`.ipa` yoktur; mağaza yüklemesi ilgili hesaplardan manuel yapılır.

## Yayın akışı

`github-yukle.bat "Mesaj"` → GitHub `main` → Cloudflare Pages otomatik yayın.
Canlı doğrulama: `https://www.serhatnehir.com.tr/` (ana sayfa, `/sw.js`, `/css/poppins.css`
200; bilinmeyen yol, `/admin`, `/kitaplik-araci` 404).
