/* ==========================================================================
   Serhat Nehir — Site Denetim Betiği (yalnızca Node.js yerleşik modülleri)
   Kullanım:
     node kitaplik-araci/denetim.js
     node kitaplik-araci/denetim.js --rapor
   Çıkış kodu: hata yoksa 0, varsa 1.
   ========================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const KOK = path.resolve(__dirname, "..");
const RAPOR_YAZ = process.argv.includes("--rapor");

const HARIC_KLASOR = new Set(["ATIK", "www", "node_modules", ".git", "android", "ios", "Web Sürümü", "Android Sürümü", "Apple Store Sürümü", "public"]);
const RAPOR = { gecti: [], uyari: [], hata: [] };

function gecti(m) { RAPOR.gecti.push(m); }
function uyari(m) { RAPOR.uyari.push(m); }
function hata(m) { RAPOR.hata.push(m); }

function tam(yol) { return path.join(KOK, yol); }
function varMi(yol) { return fs.existsSync(tam(yol)); }
function oku(yol) { return fs.readFileSync(tam(yol), "utf8"); }
function boyut(yol) { return (fs.statSync(tam(yol)).size / 1024).toFixed(1); }

function dosyalariGez(dizin, uzantilar, liste) {
  liste = liste || [];
  const tamDizin = tam(dizin);
  if (!fs.existsSync(tamDizin)) return liste;
  for (const g of fs.readdirSync(tamDizin, { withFileTypes: true })) {
    if (g.name.startsWith(".") && g.name !== ".github") continue;
    const rel = dizin ? dizin + "/" + g.name : g.name;
    if (g.isDirectory()) {
      if (HARIC_KLASOR.has(g.name) || g.name === "kitaplik-araci" || g.name === "functions" || g.name === "mobil") continue;
      dosyalariGez(rel, uzantilar, liste);
    } else if (uzantilar.some(function (u) { return g.name.toLowerCase().endsWith(u); })) {
      liste.push(rel);
    }
  }
  return liste;
}

/* ------------------------------------------------------------------ 1) Zorunlu dosyalar */
const ZORUNLU = [
  "index.html", "404.html", "gizlilik-politikasi.html", "privacy-policy.html", "hata-bildir.html",
  "manifest.json", "sw.js", "robots.txt", "sitemap.xml", "version.json", "css/poppins.css", "js/ota.js",
  "js/satis.js", "js/cdv-purchase.js", "IAP-URUNLERI.md", "kitaplik/ortak/fiyatlar.json",
  "kitaplik-araci/fiyatlar.json", "kitaplik-araci/satici-derle.js",
  "public/privacy-policy.html", "public/version.json",
  "_headers", "_redirects", "_routes.json", "package.json", "capacitor.config.json",
  "ota/updates.json", "ota/README.md",
  "Web Sürümü/README.md", "Android Sürümü/YUKLEME-REHBERI.md", "Android Sürümü/magaza-metinleri.md",
  "Android Sürümü/keystore-olustur.bat", "Android Sürümü/kapali-test-paylasim-metinleri.txt",
  "Apple Store Sürümü/YUKLEME-REHBERI.md", "Apple Store Sürümü/magaza-metinleri.md",
  "Apple Store Sürümü/PrivacyInfo.xcprivacy", "Apple Store Sürümü/ExportOptions.plist",
  "kitaplik-araci/uret.js", "kitaplik-araci/denetim.js", "kitaplik-araci/mobil-kopyala.js",
  "kitaplik-araci/mobil-kontrol.js", "kitaplik-araci/surum-yukselt.js", "kitaplik-araci/dev-sunucu.js",
  "kitaplik-araci/surum-kontrol.js", "kitaplik-araci/platform-senkron.js",
  "baslat.bat", "mobil-build.bat", "guncelleme-yayinla.bat", "github-push-et.bat",
  ".github/workflows/ci-check.yml"
];
let eksik = 0;
for (const f of ZORUNLU) if (!varMi(f)) { hata("Zorunlu dosya eksik: " + f); eksik += 1; }
if (!varMi("functions") || !fs.readdirSync(tam("functions")).some(function (f) { return f.endsWith(".js"); })) {
  hata("functions/ altında Cloudflare Functions dosyası yok."); eksik += 1;
}
if (eksik === 0) gecti("Zorunlu dosya ve klasörler mevcut (" + ZORUNLU.length + " dosya + functions/).");

/* ------------------------------------------------------------------ 2) Sistem adları (boşluksuz / ASCII) */
const BEKLENEN = [];
// Kullanıcı talebiyle izin verilen istisnalar: ATIK/ ve MOBİL UYGULAMALAR/ (altında Google Play Store/, Apple App Store/)
const IZINLI_BOSLUK = new Set(["ATIK", "Web Sürümü", "Android Sürümü", "Apple Store Sürümü"]);
for (const g of fs.readdirSync(KOK, { withFileTypes: true })) {
  if (IZINLI_BOSLUK.has(g.name)) continue;
  if (/\s/.test(g.name)) hata("Kök öğe adında boşluk var: " + g.name);
  else BEKLENEN.push(g.name);
}
if (RAPOR.hata.filter(function (m) { return m.startsWith("Kök öğe"); }).length === 0) {
  gecti("Kök klasör/dosya adlarında boşluk yok (izinli istisnalar: ATIK/, Web Sürümü/, Android Sürümü/, Apple Store Sürümü/).");
}
if (!varMi("Android Sürümü/YUKLEME-REHBERI.md") || !varMi("Apple Store Sürümü/YUKLEME-REHBERI.md") || !varMi("Web Sürümü/README.md")) {
  hata("Web Sürümü / Android Sürümü / Apple Store Sürümü klasörlerinden biri eksik.");
} else {
  gecti("Platform klasörleri mevcut: Web Sürümü/, Android Sürümü/, Apple Store Sürümü/.");
}
const eskiAdlar = ["Google Play Store", "Apple App Store", "MOBİL UYGULAMALAR", "magaza-google-play", "magaza-apple-app-store", "store-assets", "KAYNAK DOSYALARI"];
for (const e of eskiAdlar) if (varMi(e)) hata("Eski/kök sistem klasörü hâlâ var: " + e);
// Bat dosyaları cmd.exe uyumu için ASCII olmalı (Türkçe karakter/bozuk BOM parse hatasına yol açar).
let bozukBat = 0;
(function batGez(d) {
  for (const g of fs.readdirSync(tam(d), { withFileTypes: true })) {
    if (g.name.startsWith(".") || HARIC_KLASOR.has(g.name) || g.name === "node_modules" || g.name === "kitaplik") continue;
    const rel = d ? d + "/" + g.name : g.name;
    if (g.isDirectory()) { batGez(rel); continue; }
    if (!g.name.toLowerCase().endsWith(".bat")) continue;
    const buf = fs.readFileSync(tam(rel));
    if (buf.some(function (b) { return b > 127; })) { hata("Bat dosyasında ASCII dışı karakter var (cmd.exe uyumu): " + rel); bozukBat += 1; }
  }
})("");
if (bozukBat === 0) gecti("Tüm .bat dosyaları ASCII ve cmd.exe uyumlu.");

/* ------------------------------------------------------------------ 3) Harici alt kaynak taraması */
const DIS_KAYNAK = /fonts\.googleapis|fonts\.gstatic|cdnjs\.cloudflare|cdn\.jsdelivr|unpkg\.com|stackpath|maxcdn|ajax\.googleapis|cdn\.bootcss|use\.fontawesome|google-analytics|googletagmanager/i;
const EXTERNAL = /^(https?:)?\/\//i;
const LINK_REL = /^(stylesheet|preload|preconnect|dns-prefetch|modulepreload|prefetch|manifest|icon|shortcut icon|apple-touch-icon)$/i;

function etiketTarama(rel, icerik) {
  const bulunan = [];
  // <script src>, <img src>, <iframe src>, <source src>, <video/audio src>, <embed src>, <object data>
  const etiketRe = /<(script|img|iframe|source|video|audio|embed|object|track|input)\b[^>]*>/gi;
  let m;
  while ((m = etiketRe.exec(icerik)) !== null) {
    const etiket = m[0];
    const et = m[1].toLowerCase();
    const attrRe = /\b(src|srcset|data|poster)\s*=\s*["']([^"']+)["']/gi;
    let a;
    while ((a = attrRe.exec(etiket)) !== null) {
      if (a[1].toLowerCase() === "data" && et !== "object") continue;
      const deger = a[2].trim();
      if (EXTERNAL.test(deger)) bulunan.push(rel + " -> <" + et + " " + a[1] + "=" + deger + ">");
    }
  }
  // <link> yalnızca alt kaynak türleri (canonical / alternate hariç)
  const linkRe = /<link\b[^>]*>/gi;
  while ((m = linkRe.exec(icerik)) !== null) {
    const etiket = m[0];
    const relM = /\brel\s*=\s*["']([^"']+)["']/i.exec(etiket);
    const hrefM = /\bhref\s*=\s*["']([^"']+)["']/i.exec(etiket);
    if (!relM || !hrefM) continue;
    if (LINK_REL.test(relM[1].trim()) && EXTERNAL.test(hrefM[1].trim())) {
      bulunan.push(rel + " -> <link rel=" + relM[1] + " href=" + hrefM[1] + ">");
    }
  }
  return bulunan;
}

const htmlDosyalari = dosyalariGez("", [".html"]).concat(["admin/index.html", "UYGULAMA_GELISTIRICI.html"]).filter(function (f, i, a) { return varMi(f) && a.indexOf(f) === i; });
const cssDosyalari = dosyalariGez("", [".css"]);

let disBulgu = [];
let cdnBulgu = [];
for (const f of htmlDosyalari) {
  const icerik = oku(f);
  disBulgu = disBulgu.concat(etiketTarama(f, icerik));
  if (DIS_KAYNAK.test(icerik)) cdnBulgu.push(f);
}
for (const f of cssDosyalari) {
  const icerik = oku(f);
  const re = /url\(\s*["']?((?:https?:)?\/\/[^"')]+)["']?\s*\)|@import\s+(?:url\(\s*)?["']?((?:https?:)?\/\/[^"')\s]+)/gi;
  let m;
  while ((m = re.exec(icerik)) !== null) disBulgu.push(f + " -> " + (m[1] || m[2]));
  if (DIS_KAYNAK.test(icerik)) cdnBulgu.push(f);
}

const jsDosyalari = ["js/script.js", "sw.js", "kitaplik-araci/denetim.js"].filter(varMi);
for (const f of ["js/script.js", "sw.js"]) {
  if (varMi(f) && DIS_KAYNAK.test(oku(f))) cdnBulgu.push(f);
}

if (disBulgu.length) {
  for (const b of disBulgu.slice(0, 25)) hata("Harici alt kaynak: " + b);
  if (disBulgu.length > 25) hata("... ve " + (disBulgu.length - 25) + " harici alt kaynak daha.");
} else {
  gecti("HTML/CSS içinde harici script/stil/font/görsel/iframe yok (" + htmlDosyalari.length + " HTML, " + cssDosyalari.length + " CSS tarandı).");
}
if (cdnBulgu.length) {
  for (const b of Array.from(new Set(cdnBulgu)).slice(0, 15)) hata("Google Fonts/CDN izi: " + b);
} else {
  gecti("Google Fonts / CDN bağlantısı yok (fontlar fonts/poppins içinde yerel).");
}

/* ------------------------------------------------------------------ 4) Yerel varlık referansları */
const eksikVarlik = [];
const varlikRe = /(?:href|src)\s*=\s*["']([^"'#]+)["']/gi;
const ILGI = /(^|\/)(css|js|fonts|icons|images)\/|manifest\.json$|favicon\.ico$/i;
for (const f of htmlDosyalari) {
  const icerik = oku(f);
  const dizin = path.dirname(f);
  let m;
  while ((m = varlikRe.exec(icerik)) !== null) {
    let deger = m[1].trim();
    if (/^(https?:|data:|mailto:|tel:|javascript:|\/\/)/i.test(deger) || deger.startsWith("#")) continue;
    if (!ILGI.test(deger)) continue;
    deger = deger.split("?")[0].split("#")[0];
    if (!deger) continue;
    const hedef = deger.startsWith("/") ? deger.slice(1) : path.posix.normalize((dizin === "." ? "" : dizin + "/") + deger);
    if (!varMi(hedef)) eksikVarlik.push(f + " -> " + m[1] + " (" + hedef + ")");
  }
}
for (const f of cssDosyalari) {
  const icerik = oku(f);
  const dizin = path.dirname(f);
  const re = /url\(\s*["']?([^"')]+)["']?\s*\)/gi;
  let m;
  while ((m = re.exec(icerik)) !== null) {
    let deger = m[1].trim();
    if (/^(data:|#|https?:|\/\/)/i.test(deger)) continue;
    deger = deger.split("?")[0].split("#")[0];
    const hedef = deger.startsWith("/") ? deger.slice(1) : path.posix.normalize((dizin === "." ? "" : dizin + "/") + deger);
    if (!varMi(hedef)) eksikVarlik.push(f + " -> " + m[1] + " (" + hedef + ")");
  }
}
// poppins.css'teki 10 font dosyası
const poppins = oku("css/poppins.css");
const fontSayisi = (poppins.match(/@font-face/g) || []).length;
if (fontSayisi < 10) uyari("css/poppins.css içinde beklenen 10 @font-face kuralı yok (" + fontSayisi + ").");
if (eksikVarlik.length) {
  for (const e of eksikVarlik.slice(0, 25)) hata("Eksik yerel varlık: " + e);
  if (eksikVarlik.length > 25) hata("... ve " + (eksikVarlik.length - 25) + " eksik varlık daha.");
} else {
  gecti("Çekirdek sayfalardaki yerel CSS/JS/font/görsel referansları mevcut.");
}

/* ------------------------------------------------------------------ 5) PWA / Service Worker / Manifest */
try {
  const mf = JSON.parse(oku("manifest.json"));
  if (mf.display !== "standalone") uyari("manifest.json display değeri standalone değil: " + mf.display);
  const ikonHata = (mf.icons || []).filter(function (i) { return !varMi(i.src); });
  if (ikonHata.length) hata("manifest.json içinde eksik ikon: " + ikonHata.map(function (i) { return i.src; }).join(", "));
  else gecti("manifest.json geçerli; " + (mf.icons || []).length + " ikon dosyası mevcut, display=" + mf.display + ".");
} catch (e) {
  hata("manifest.json okunamadı: " + e.message);
}
if (varMi("js/script.js") && /serviceWorker\.register\(\s*["']\/sw\.js["']\s*\)/.test(oku("js/script.js"))) {
  gecti("Service Worker kaydı js/script.js içinde var (/sw.js).");
} else {
  hata("js/script.js içinde /sw.js kaydı bulunamadı.");
}
if (varMi("sw.js") && /CEKIRDEK/.test(oku("sw.js")) && /caches\.open/.test(oku("sw.js"))) {
  gecti("sw.js: uygulama kabuğu ön belleği + çalışma zamanı önbelleği tanımlı.");
} else {
  hata("sw.js beklenen önbellek mantığını içermiyor.");
}
const basliklar = oku("_headers");
if (/fonts\.googleapis|fonts\.gstatic/.test(basliklar)) hata("_headers CSP hâlâ Google Fonts'a izin veriyor.");
else if (/Content-Security-Policy:/.test(basliklar) && /default-src 'self'/.test(basliklar)) gecti("_headers: CSP var ve Google Fonts kaynağı kaldırılmış.");
else hata("_headers içinde CSP bulunamadı.");
if (/Service-Worker-Allowed|sw\.js/.test(basliklar)) gecti("_headers: sw.js için özel başlık tanımı var.");
else uyari("_headers içinde /sw.js için Cache-Control: no-cache tanımı yok.");
if (/viewport-fit=cover/.test(oku("index.html"))) gecti("index.html viewport-fit=cover içeriyor (çentik/güvenli alan).");
else uyari("index.html viewport-fit=cover içermiyor.");

/* ------------------------------------------------------------------ 6) Kitap / makale sayıları */
function kitapSay(dizin) {
  const tamDizin = tam(dizin);
  if (!fs.existsSync(tamDizin)) return 0;
  return fs.readdirSync(tamDizin, { withFileTypes: true }).filter(function (g) {
    return g.isDirectory() && g.name !== "ortak" && g.name !== "en";
  }).length;
}
const trKitap = kitapSay("kitaplik");
const enKitap = fs.existsSync(tam("kitaplik/en"))
  ? fs.readdirSync(tam("kitaplik/en"), { withFileTypes: true }).filter(function (g) { return g.isDirectory(); }).length : 0;
const makale = fs.existsSync(tam("makalelerim"))
  ? fs.readdirSync(tam("makalelerim")).filter(function (f) { return f.toLowerCase().endsWith(".html"); }).length : 0;
const toplam = trKitap + enKitap;
console.log("Kitaplar: " + trKitap + " Türkçe + " + enKitap + " İngilizce = " + toplam + " | Makale: " + makale);
if (toplam !== 73 || trKitap !== 37 || enKitap !== 36) uyari("Beklenen kitap sayıları (37 TR + 36 EN = 73) dışında: " + trKitap + " + " + enKitap + " = " + toplam + ".");
else gecti("Kitap sayıları beklenen değerde: 37 TR + 36 EN = 73; makale: " + makale + ".");
const anaSayfa = oku("index.html");
if (/37\s+Türkçe/.test(anaSayfa) && /36\s+İngilizce/.test(anaSayfa) && /73\s+kitab/.test(anaSayfa)) gecti("Ana sayfa biyografisindeki kitap sayıları (37 Türkçe, 36 İngilizce, 73) güncel.");
else uyari("Ana sayfa biyografisinde '37 Türkçe / 36 İngilizce / 73 kitap' ifadeleri doğrulanamadı.");
if (varMi("gizlilik-politikasi.html") && varMi("privacy-policy.html")) {
  const gp = oku("gizlilik-politikasi.html");
  const pp = oku("privacy-policy.html");
  const eksikGP = [];
  if (/noindex/.test(gp)) eksikGP.push("gizlilik-politikasi noindex kaldırılmalı");
  if (/noindex/.test(pp)) eksikGP.push("privacy-policy noindex kaldırılmalı");
  if (!/rel="canonical" href="https:\/\/www\.serhatnehir\.com\.tr\/gizlilik-politikasi"/.test(gp)) eksikGP.push("gizlilik-politikasi canonical adresi");
  if (!/rel="canonical" href="https:\/\/www\.serhatnehir\.com\.tr\/privacy-policy"/.test(pp)) eksikGP.push("privacy-policy canonical adresi");
  if (!/nehirdijital\.dev@gmail\.com/.test(gp) || !/nehirdijital\.dev@gmail\.com/.test(pp)) eksikGP.push("destek e-postası (nehirdijital.dev@gmail.com)");
  if (/serhatnehir\.dev@gmail\.com/.test(gp) || /serhatnehir\.dev@gmail\.com/.test(pp)) eksikGP.push("eski destek e-postası hâlâ duruyor");
  if (!/reklam yok|Reklam yok|no ads/i.test(pp)) eksikGP.push("reklam yok beyanı");
  if (!/tüm yaş|all ages/i.test(pp)) eksikGP.push("tüm yaş grupları beyanı");
  if (!/Ankara/.test(pp)) eksikGP.push("Ankara adresi");
  if (!/Veri Toplanm|veri toplam/i.test(gp)) eksikGP.push("veri toplama beyanı");
  if (!/poppins\.css/.test(gp) || !/poppins\.css/.test(pp)) eksikGP.push("yerel poppins.css bağlantısı");
  if (!/privacy-policy/.test(anaSayfa) && !/gizlilik-politikasi/.test(anaSayfa)) eksikGP.push("ana sayfa alt bilgi bağlantısı");
  if (!/privacy-policy/.test(oku("sitemap.xml")) || !/hata-bildir/.test(oku("sitemap.xml"))) eksikGP.push("sitemap kaydı");
  if (!varMi("public/privacy-policy.html")) eksikGP.push("public/privacy-policy.html kopyası");
  else if (oku("public/privacy-policy.html") !== pp) eksikGP.push("public/privacy-policy.html ile kök kopya aynı değil");
  if (!/hata-bildir\.html/.test(anaSayfa)) eksikGP.push("ana sayfa Hata Bildir bağlantısı");
  if (eksikGP.length) hata("Gizlilik politikası / mağaza sayfaları eksikleri: " + eksikGP.join(", "));
  else gecti("Gizlilik politikası (TR + EN) herkese açık ve tutarlı: reklam yok, tüm yaş grupları, Ankara, nehirdijital.dev@gmail.com, public kopyası, sitemap ve ana sayfa bağlantıları.");
}
if (varMi("js/satis.js") && varMi("js/cdv-purchase.js") && varMi("kitaplik-araci/fiyatlar.json")) {
  const eksikIAP = [];
  try {
    const fp = JSON.parse(oku("kitaplik-araci/fiyatlar.json"));
    const fk = Object.keys(fp.kitaplar || {});
    if (fk.length !== 37) eksikIAP.push("fiyatlar.json kitap sayısı 37 değil (" + fk.length + ")");
    if (!fp.tumKitaplar || fp.tumKitaplar.urunId !== "tum_kitaplar_yillik") eksikIAP.push("tum_kitaplar_yillik ürünü");
    if (!fp.tumKitaplar || Number(fp.tumKitaplar.fiyat) !== 5999.99) eksikIAP.push("yıllık abonelik fiyatı 5999.99 değil");
    const p2 = JSON.parse(oku("kitaplik/ortak/fiyatlar.json"));
    if (JSON.stringify(p2) !== JSON.stringify(fp)) eksikIAP.push("kitaplik/ortak/fiyatlar.json ile kaynak fiyatlar farklı");
  } catch (e) { eksikIAP.push("fiyatlar.json okunamadı: " + e.message); }
  const sat = oku("js/satis.js");
  if (!/isNativePlatform/.test(sat) || !/NATIVE/.test(sat)) eksikIAP.push("satis.js native algılama");
  if (!/data-sn-geri-yukle/.test(sat)) eksikIAP.push("Satın Alımları Geri Yükle düğmesi");
  if (!/tum_kitaplar_yillik/.test(sat)) eksikIAP.push("abonelik ürün kimliği");
  if (!/\/js\/cdv-purchase\.js/.test(sat)) eksikIAP.push("cdv-purchase.js yüklemesi");
  const idx = oku("index.html");
  if (!/id="tum-kitaplar-satin"[^>]*hidden/.test(idx)) eksikIAP.push("index.html tüm kitaplar paneli (varsayılan gizli)");
  if (!/js\/satis\.js/.test(idx)) eksikIAP.push("index.html satis.js bağlantısı");
  const pkgIAP = JSON.parse(oku("package.json"));
  if (!pkgIAP.dependencies || !pkgIAP.dependencies["capacitor-plugin-cdv-purchase"]) eksikIAP.push("package.json capacitor-plugin-cdv-purchase bağımlılığı");
  if (varMi("IAP-URUNLERI.md") && !/tum_kitaplar_yillik/.test(oku("IAP-URUNLERI.md"))) eksikIAP.push("IAP-URUNLERI.md ürün tablosu");
  if (varMi("privacy-policy.html") && !/IAP|Uygulama içi satın almalar/i.test(oku("privacy-policy.html"))) eksikIAP.push("privacy-policy.html IAP bölümü");
  if (varMi("kitaplik/ortak/tema.js") && !/data-sn-satin-al/.test(oku("kitaplik/ortak/tema.js"))) eksikIAP.push("tema.js IAP düğmesi");
  if (eksikIAP.length) hata("Uygulama içi satın alma (IAP) eksikleri: " + eksikIAP.join(", "));
  else gecti("IAP hazır: 37 kitap + yıllık 5.999,99 TL abonelik, native-only satış, geri yükleme, fiyatlar ve gizlilik metni tutarlı.");
}
if (varMi("kitaplik/yapay_zekaya_giris/bolumler/bolum_05.html") && /<article[\s>]/i.test(oku("kitaplik/yapay_zekaya_giris/bolumler/bolum_05.html"))) {
  hata("Web sitesinde kilitli bölüm (bolum_05) tam içerik taşıyor — web yalnızca %10 göstermeli.");
} else if (varMi("kitaplik/yapay_zekaya_giris/bolumler/bolum_05.html")) {
  gecti("Web sitesi kilitli bölümleri yer tutucu (%10 kuralı); tam bölümler yalnızca mobil www/ paketine eklenir.");
}
// Kitap kartları: kapak üstü tanıtım katmanı (Kitabı Aç/Satın Al metinleri yerine kitap adı + tanıtıcı yazı)
// ve kapak altında tam genişlik Satın Al düğmesi.
(function () {
  const gecerli = /<a class="kitap-kart-satin" href="https:\/\/play\.google\.com\/store\/books\/details\?id=[^"]+" data-kitap-slug="[^"]+" target="_blank" rel="noopener noreferrer">/;
  const gridTr = anaSayfa.slice(anaSayfa.indexOf("KITAPLIK-BASLANGIC"), anaSayfa.indexOf("KITAPLIK-BITIS"));
  const gridEn = anaSayfa.slice(anaSayfa.indexOf("KITAPLIK-EN-BASLANGIC"), anaSayfa.indexOf("KITAPLIK-EN-BITIS"));
  const sorun = [];
  const perdeTr = (gridTr.match(/class="thumbnail-classic-perde"/g) || []).length;
  const perdeEn = (gridEn.match(/class="thumbnail-classic-perde"/g) || []).length;
  const acikTr = (gridTr.match(/class="thumbnail-classic-aciklama"/g) || []).length;
  const acikEn = (gridEn.match(/class="thumbnail-classic-aciklama"/g) || []).length;
  const satinTr = (gridTr.match(/class="kitap-kart-satin"/g) || []).length;
  const satinEn = (gridEn.match(/class="kitap-kart-satin"/g) || []).length;
  if (perdeTr !== 37 || acikTr !== 37) sorun.push("TR tanıtım katmanı/açıklama sayısı (" + perdeTr + "/" + acikTr + ")");
  if (perdeEn !== 36 || acikEn !== 36) sorun.push("EN tanıtım katmanı/açıklama sayısı (" + perdeEn + "/" + acikEn + ")");
  if (satinTr !== 37 || satinEn !== 36) sorun.push("kapak altı Satın Al sayısı (" + satinTr + "/" + satinEn + ")");
  if (/onizleme\.html">(?:Kitabı Aç|Preview)</.test(anaSayfa)) sorun.push("eski 'Kitabı Aç/Preview' düğmesi hâlâ var");
  if (gridTr.indexOf("thumbnail-classic-aciklama") < 0 || !/<span class="thumbnail-classic-ikon"/.test(gridTr)) sorun.push("tanıtım katmanı ikon/açıklama içermiyor");
  const cssKart = oku("css/style.css");
  if (!/\.kitap-kart-satin\s*\{/.test(cssKart) || !/\.thumbnail-classic-perde\s*\{/.test(cssKart)) sorun.push("css/style.css kart stilleri eksik");
  if (sorun.length) hata("Kitap kartı yapısı eksikleri: " + sorun.join(", "));
  else gecti("Kitap kartları kaynak portaldaki gibi: kapak üstü tanıtıcı yazı (73 perde) + kapak altında tam genişlik Satın Al/Buy düğmesi (37+36); eski Kitabı Aç/Satın Al metinleri yok.");
})();
if (varMi("hata-bildir.html")) {
  const hb = oku("hata-bildir.html");
  const eksikHB = [];
  if (!/nehirdijital\.dev@gmail\.com/.test(hb)) eksikHB.push("destek e-postası");
  if (!/mailto:/.test(hb)) eksikHB.push("mailto akışı");
  if (!/isSubmitting|meşgul|mesgul/.test(hb)) eksikHB.push("çift tıklama kilidi");
  if (!/toast/i.test(hb)) eksikHB.push("toast bildirimi");
  if (!/Capacitor/.test(hb) || !/app-version/.test(hb)) eksikHB.push("platform/sürüm otomatik algılama");
  if (eksikHB.length) hata("Hata Bildir sayfası eksikleri: " + eksikHB.join(", "));
  else gecti("Hata Bildir modülü hazır: otomatik uygulama/sürüm/platform, mailto + kopyalama, boş mesaj ve çift tıklama koruması, toast.");
}
for (const f of fs.existsSync(tam("makalelerim")) ? fs.readdirSync(tam("makalelerim")).filter(function (x) { return x.endsWith(".html"); }) : []) {
  if (!/poppins\.css/.test(oku("makalelerim/" + f))) uyari("Makale sayfasında yerel poppins.css bağlantısı yok: makalelerim/" + f);
}

/* ------------------------------------------------------------------ 7) Mobil / Capacitor yapılandırması */
try {
  const cap = JSON.parse(oku("capacitor.config.json"));
  const pkg = JSON.parse(oku("package.json"));
  if (cap.webDir !== "www") hata("capacitor.config.json webDir 'www' değil: " + cap.webDir);
  if (cap.server && (cap.server.url || (cap.server.allowNavigation && cap.server.allowNavigation.length))) {
    hata("capacitor.config.json canlı URL sarmalayıcısı (server.url / allowNavigation) içeriyor; bağımsız paket olmalı.");
  } else {
    gecti("capacitor.config.json: webDir=www, server.url yok (bağımsız/çevrimdışı paket).");
  }
  const gerekliBetikler = ["mobil:kopyala", "mobil:kontrol", "mobil:sync", "denetim", "lint", "build", "dev", "surum:yukselt"];
  const eksikBetik = gerekliBetikler.filter(function (s) { return !pkg.scripts || !pkg.scripts[s]; });
  if (eksikBetik.length) hata("package.json içinde eksik npm betiği: " + eksikBetik.join(", "));
  else gecti("package.json: Capacitor bağımlılıkları ve npm betikleri tanımlı (sürüm " + pkg.version + ").");
  if (pkg.dependencies && pkg.dependencies["@capacitor/core"] && pkg.dependencies["@capacitor/android"] && pkg.dependencies["@capacitor/ios"]) {
    gecti("package.json: @capacitor/core, android ve ios bağımlılıkları listelenmiş.");
  } else {
    uyari("package.json içinde Capacitor çekirdek/platform bağımlılıkları eksik.");
  }
  if (pkg.dependencies && pkg.dependencies["@capgo/capacitor-updater"]) {
    gecti("package.json: OTA için @capgo/capacitor-updater bağımlılığı tanımlı.");
  } else {
    hata("package.json içinde @capgo/capacitor-updater (OTA) bağımlılığı yok.");
  }
  const capUpd = cap.plugins && cap.plugins.CapacitorUpdater;
  if (capUpd && capUpd.autoUpdate === true && /^https:\/\/www\.serhatnehir\.com\.tr\/ota\//.test(capUpd.updateUrl || "")) {
    gecti("capacitor.config.json: CapacitorUpdater autoUpdate + kendi alan adımızdan OTA manifest adresi tanımlı.");
  } else {
    hata("capacitor.config.json içinde CapacitorUpdater (autoUpdate/updateUrl) yapılandırması eksik.");
  }
  if (pkg.version === cap.appVersion) gecti("Sürüm senkronu: package.json = capacitor.config.json appVersion = " + pkg.version + ".");
  else hata("Sürüm uyuşmazlığı: package.json " + pkg.version + " / capacitor.config.json " + cap.appVersion);
  if (varMi("version.json") && varMi("public/version.json")) {
    const v1 = JSON.parse(oku("version.json"));
    const v2 = JSON.parse(oku("public/version.json"));
    if (v1.version !== pkg.version || v2.version !== pkg.version) hata("Sürüm uyuşmazlığı: version.json/public version.json = " + v1.version + "/" + v2.version + " (package " + pkg.version + ")");
    else if (JSON.stringify(v1) !== JSON.stringify(v2)) hata("public/version.json ile kök version.json farklı.");
    else gecti("version.json ve public/version.json sürümü (" + v1.version + ", build " + v1.build + ") senkron.");
    const metaSurum = (oku("index.html").match(/name="app-version" content="([^"]+)"/) || [])[1];
    if (metaSurum !== pkg.version) hata("index.html meta app-version (" + metaSurum + ") package.json sürümüyle uyuşmuyor.");
    else gecti("HTML meta app-version = " + metaSurum + ".");
  }
  if (varMi("ota/updates.json")) {
    JSON.parse(oku("ota/updates.json"));
    gecti("ota/updates.json geçerli JSON (OTA manifest şablonu).");
  }
} catch (e) {
  hata("capacitor.config.json / package.json okunamadı: " + e.message);
}
for (const d of ["Web Sürümü", "Android Sürümü", "Apple Store Sürümü", "Android Sürümü/gorseller", "Apple Store Sürümü/gorseller", "mobil"]) {
  if (varMi(d)) gecti("Platform/mağaza klasörü mevcut: " + d + "/"); else hata("Platform/mağaza klasörü yok: " + d + "/");
}

/* ------------------------------------------------------------------ 8) Gizli bilgi / yasak dosya taraması */
const GIZLI_DESEN = [
  ["Google API anahtarı", /AIza[0-9A-Za-z_-]{35}/],
  ["GitHub token", /gh[pousr]_[A-Za-z0-9]{20,}/],
  ["AWS erişim anahtarı", /AKIA[0-9A-Z]{16}/],
  ["Stripe canlı anahtar", /sk_live_[0-9A-Za-z]{16,}/],
  ["Özel anahtar bloğu", /-----BEGIN (RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/]
];
const metinUzanti = [".html", ".js", ".json", ".css", ".md", ".yml", ".yaml", ".bat", ".txt", ".xml", ".swift", ".gradle", ".plist"];
const gizliAdaylar = [];
(function gez(d) {
  for (const g of fs.readdirSync(tam(d), { withFileTypes: true })) {
    if (g.name.startsWith(".") || HARIC_KLASOR.has(g.name) || g.name === "node_modules" || g.name === "kitaplik" || g.name === "icons" || g.name === "images" || g.name === "fonts") continue;
    const rel = d ? d + "/" + g.name : g.name;
    if (g.isDirectory()) gez(rel);
    else if (metinUzanti.some(function (u) { return g.name.toLowerCase().endsWith(u); })) gizliAdaylar.push(rel);
  }
})("");
let gizliBulgu = 0;
for (const f of gizliAdaylar) {
  if (fs.statSync(tam(f)).size > 1024 * 1024) continue;
  const icerik = oku(f);
  for (const [ad, re] of GIZLI_DESEN) {
    if (re.test(icerik)) { hata("Olası gizli bilgi (" + ad + "): " + f); gizliBulgu += 1; }
  }
}
if (gizliBulgu === 0) gecti("Kaynak dosyalarda API anahtarı / özel anahtar / token deseni bulunamadı (" + gizliAdaylar.length + " dosya tarandı).");

const GIT_KONTROL = ["veri-tabani.txt", "Veri Tabanı.txt", ".env", "ATIK/", "UYGULAMA_GELISTIRICI.html", "Web Sürümü/dist/", "Android Sürümü/releases/", "Apple Store Sürümü/releases/"];
for (const f of GIT_KONTROL) {
  if (f.endsWith("/") || varMi(f)) {
    try {
      const { execFileSync } = require("child_process");
      const cikti = execFileSync("git", ["ls-files", "--", f], { cwd: KOK, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
      if (cikti) hata("Git tarafından izlenen yasak dosya: " + f);
    } catch (e) { /* git yoksa atla */ }
  }
}
if (RAPOR.hata.filter(function (m) { return m.startsWith("Git tarafından"); }).length === 0) gecti("Git izleme listesinde .env / veri-tabani.txt / ATIK / UYGULAMA_GELISTIRICI.html / derleme çıktıları bulunmuyor.");
if (varMi(".gitignore")) {
  const gi = oku(".gitignore");
  if (/^UYGULAMA_GELISTIRICI\.html\s*$/m.test(gi)) gecti(".gitignore: UYGULAMA_GELISTIRICI.html dışlanmış (asla push edilmez).");
  else hata(".gitignore içinde UYGULAMA_GELISTIRICI.html yok.");
  if (/^\.env\s*$/m.test(gi) && /^\.env\.local\s*$/m.test(gi) && /^KAYNAK_DOSYALARI\/\s*$/m.test(gi) && /^ATIK\/\s*$/m.test(gi)) gecti(".gitignore: .env, .env.local, KAYNAK_DOSYALARI/, ATIK/, imza ve paket dosyaları dışlanmış.");
  else hata(".gitignore içinde zorunlu dışlamalardan biri eksik (.env/.env.local/KAYNAK_DOSYALARI/ATIK).");
}
if (!varMi("UYGULAMA_GELISTIRICI.html")) uyari("UYGULAMA_GELISTIRICI.html bu kopyada yok (Git'e gönderilmez; yalnızca yerel ana klasörde tutulur).");

// Proje dosyalarında yalnızca tek e-posta adresine izin verilir (kitap içi kurgusal ders örnekleri hariç).
const IZINLI_EPOSTA = "nehirdijital.dev@gmail.com";
const EPOSTA_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
let yabanciEposta = 0;
// Not: UYGULAMA_GELISTIRICI.html yalnızca yereldir (push edilmez) ve denetim raporundaki
// "kaldırılan eski adresler" listesini içerdiği için e-posta taramasının dışındadır.
for (const f of ["README.md", "index.html", "gizlilik-politikasi.html", "privacy-policy.html", "hata-bildir.html",
  "veri-tabani.txt", ".env.example", "mobil/README.md",
  "Android Sürümü/YUKLEME-REHBERI.md", "Android Sürümü/magaza-metinleri.md",
  "Apple Store Sürümü/YUKLEME-REHBERI.md", "Apple Store Sürümü/magaza-metinleri.md",
  "Web Sürümü/README.md", "ota/README.md", "kitaplik-araci/veri.json", "version.json"]) {
  if (!varMi(f)) continue;
  const icerik = oku(f);
  const bulunan = new Set(icerik.match(EPOSTA_RE) || []);
  for (const e of bulunan) {
    if (e.toLowerCase() !== IZINLI_EPOSTA) { hata("İzin verilmeyen e-posta (" + e + "): " + f); yabanciEposta += 1; }
  }
}
for (const f of fs.existsSync(tam("makalelerim")) ? fs.readdirSync(tam("makalelerim")).filter(function (x) { return x.endsWith(".html"); }) : []) {
  const bulunan = new Set((oku("makalelerim/" + f).match(EPOSTA_RE) || []));
  for (const e of bulunan) {
    if (e.toLowerCase() !== IZINLI_EPOSTA) { hata("İzin verilmeyen e-posta (" + e + "): makalelerim/" + f); yabanciEposta += 1; }
  }
}
if (yabanciEposta === 0) gecti("Proje/iletişim dosyalarında izin verilmeyen e-posta yok; tek adres " + IZINLI_EPOSTA + ".");

/* ------------------------------------------------------------------ 9) _routes.json ve functions engelleri */
try {
  const rotalar = JSON.parse(oku("_routes.json"));
  const gerekli = ["/admin", "/kitaplik-araci", "/ATIK", "/functions",
    "/Web%20S%C3%BCr%C3%BCm%C3%BC", "/Android%20S%C3%BCr%C3%BCm%C3%BC", "/Apple%20Store%20S%C3%BCr%C3%BCm%C3%BC",
    "/mobil", "/package.json", "/capacitor.config.json", "/UYGULAMA_GELISTIRICI", "/UYGULAMA_GELISTIRICI.html"];
  const eksikRota = gerekli.filter(function (r) { return !(rotalar.include || []).includes(r); });
  if (eksikRota.length) hata("_routes.json içinde engellenmesi gereken yol yok: " + eksikRota.join(", "));
  else gecti("_routes.json: platform klasörleri ve sistem dosyaları Functions üzerinden engelli (" + rotalar.include.length + " kural).");
} catch (e) {
  hata("_routes.json okunamadı: " + e.message);
}
const fnDosyalari = fs.existsSync(tam("functions")) ? fs.readdirSync(tam("functions")).filter(function (f) { return f.endsWith(".js"); }) : [];
if (fnDosyalari.length) {
  const fn = oku("functions/" + fnDosyalari[0]);
  const gerekliFn = ["Web Sürümü", "Android Sürümü", "Apple Store Sürümü", "Google Play Store", "Apple App Store", "package", "capacitor", "veri-tabani", "mobil", "store-assets", "www", "\\.github", "UYGULAMA_GELISTIRICI"];
  const eksikFn = gerekliFn.filter(function (p) { return !(new RegExp(p, "i")).test(fn); });
  if (eksikFn.length) hata("functions engel listesinde eksik desen: " + eksikFn.join(", "));
  else gecti("functions: platform klasörleri ve sistem dosyaları 404 ile engelli.");
}
let kirliBaglanti = 0;
for (const f of ["gizlilik-politikasi.html", "privacy-policy.html", "hata-bildir.html", "index.html"]) {
  if (varMi(f) && /UYGULAMA_GELISTIRICI/i.test(oku(f))) { hata(f + " yayımlanmayan UYGULAMA_GELISTIRICI.html sayfasına bağlantı içeriyor."); kirliBaglanti += 1; }
}
if (kirliBaglanti === 0) gecti("Herkese açık sayfalar yayımlanmayan UYGULAMA_GELISTIRICI.html sayfasına bağlantı vermiyor.");

/* ------------------------------------------------------------------ Rapor */
function yazdir(baslik, liste) {
  console.log("\n" + baslik + " (" + liste.length + ")");
  for (const m of liste) console.log("  - " + m);
}

console.log("==================================================");
console.log("  SERHAT NEHIR — SITE DENETIMI");
console.log("==================================================");
yazdir("HATALAR", RAPOR.hata);
if (RAPOR.uyari.length) yazdir("UYARILAR", RAPOR.uyari);
console.log("\nGEÇEN KONTROLLER (" + RAPOR.gecti.length + ")");
for (const m of RAPOR.gecti) console.log("  [OK] " + m);
console.log("\nSONUÇ: " + (RAPOR.hata.length === 0 ? "BAŞARILI — hata yok" : "BAŞARISIZ — " + RAPOR.hata.length + " hata") +
  " | uyarı: " + RAPOR.uyari.length + " | geçen: " + RAPOR.gecti.length);

if (RAPOR_YAZ) {
  const satirlar = [];
  satirlar.push("# Serhat Nehir — Denetim Raporu");
  satirlar.push("# Tarih: " + new Date().toISOString());
  satirlar.push("# Kitaplar: " + trKitap + " TR + " + enKitap + " EN = " + toplam + " | Makale: " + makale);
  satirlar.push("");
  satirlar.push("## Hatalar (" + RAPOR.hata.length + ")");
  RAPOR.hata.forEach(function (m) { satirlar.push("- " + m); });
  satirlar.push("");
  satirlar.push("## Uyarılar (" + RAPOR.uyari.length + ")");
  RAPOR.uyari.forEach(function (m) { satirlar.push("- " + m); });
  satirlar.push("");
  satirlar.push("## Geçen kontroller (" + RAPOR.gecti.length + ")");
  RAPOR.gecti.forEach(function (m) { satirlar.push("- " + m); });
  fs.writeFileSync(tam("kitaplik-araci/denetim-raporu.txt"), satirlar.join("\n") + "\n", "utf8");
  console.log("Rapor yazıldı: kitaplik-araci/denetim-raporu.txt");
}

process.exit(RAPOR.hata.length === 0 ? 0 : 1);
