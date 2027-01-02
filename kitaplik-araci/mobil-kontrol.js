/* ==========================================================================
   Serhat Nehir — Mobil Paket Kontrolü (Capacitor / bağımsız uygulama)
   Önce: node kitaplik-araci/mobil-kopyala.js
   Sonra: node kitaplik-araci/mobil-kontrol.js
   Amaç: www/ içindeki paketin canlı siteye bağlanmadan, tüm varlıklarıyla
   çevrimdışı çalışabileceğini doğrulamak. Yalnızca Node.js yerleşik modülleri.
   ========================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const KOK = path.resolve(__dirname, "..");
const WWW = path.join(KOK, "www");
const hatalar = [];
const uyarilar = [];
const gecenler = [];

function hata(m) { hatalar.push(m); }
function uyari(m) { uyarilar.push(m); }
function gecti(m) { gecenler.push(m); }
function tamWww(rel) { return path.join(WWW, rel); }
function varMi(rel) { return fs.existsSync(tamWww(rel)); }
function oku(rel) { return fs.readFileSync(tamWww(rel), "utf8"); }

if (!fs.existsSync(WWW) || !fs.statSync(WWW).isDirectory()) {
  console.error("[HATA] www/ klasörü yok. Önce `node kitaplik-araci/mobil-kopyala.js` çalıştırın.");
  process.exit(1);
}

/* 1) Zorunlu kabuk dosyaları */
const ZORUNLU = [
  "index.html", "404.html", "manifest.json", "privacy-policy.html", "gizlilik-politikasi.html",
  "hata-bildir.html", "version.json", "js/satis.js", "js/cdv-purchase.js",
  "kitaplik/ortak/fiyatlar.json", "css/poppins.css", "css/bootstrap.css",
  "css/fonts.css", "css/style.css", "js/core.min.js", "js/script.js", "js/ota.js",
  "fonts/poppins/poppins-400-latin.woff2", "fonts/poppins/poppins-400-latin-ext.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "kitaplik/ortak/kitaplar.json", "kitaplik/ortak/tema.js", "makalelerim"
];
const eksik = ZORUNLU.filter(function (f) { return !varMi(f); });
if (eksik.length) hatalar.push("www/ içinde eksik zorunlu dosya: " + eksik.join(", "));
else gecti("Uygulama kabuğu www/ içinde tam: HTML, CSS, JS, yerel fontlar, ikonlar, kitaplık verisi.");

/* 2) Yayında olmaması gereken sistem dosyaları pakete girmemeli */
const YASAK = [
  "admin", "kitaplik-araci", "functions", "ATIK", "node_modules", ".git", ".github",
  "Web Sürümü", "Android Sürümü", "Apple Store Sürümü", "public", "ota",
  "MOBİL UYGULAMALAR", "MOBIL UYGULAMALAR", "magaza-google-play", "magaza-apple-app-store",
  "mobil", "store-assets",
  "www", "package.json", "package-lock.json", "capacitor.config.json", "_headers",
  "_redirects", "_routes.json", "sw.js", ".env", ".env.example", "veri-tabani.txt",
  "UYGULAMA_GELISTIRICI.html", "README.md", "baslat.bat", "durdur.bat",
  "github-yukle.bat", "github-push-et.bat", "denetim.bat", "mobil-hazirla.bat",
  "mobil-build.bat", "guncelleme-yayinla.bat"
];
const sizan = YASAK.filter(function (f) { return fs.existsSync(tamWww(f)); });
if (sizan.length) hatalar.push("www/ içine sızan sistem dosyası/klasörü: " + sizan.join(", "));
else gecti("www/ içinde admin, üretim araçları, mağaza klasörleri, .env veya yapılandırma dosyası yok.");

/* 3) Harici alt kaynak olmamalı (çevrimdışı çalışma için) */
const DIS = /fonts\.googleapis|fonts\.gstatic|cdnjs\.cloudflare|cdn\.jsdelivr|unpkg\.com|stackpath|maxcdn|ajax\.googleapis|use\.fontawesome/i;
const harici = [];
function htmlGez(dizin) {
  for (const g of fs.readdirSync(path.join(WWW, dizin), { withFileTypes: true })) {
    const rel = dizin ? dizin + "/" + g.name : g.name;
    if (g.isDirectory()) htmlGez(rel);
    else if (g.name.toLowerCase().endsWith(".html")) {
      const ic = fs.readFileSync(tamWww(rel), "utf8");
      // Yalnızca gerçek alt kaynak etiketleri: src= harici olan öğeler ve rel=stylesheet/preload/icon/manifest linkleri.
      // canonical / og:url gibi sayfa meta bağlantıları ve kod örneği olarak kaçışlanmış metinler hariç tutulur.
      var srcEtiket = /<(?:script|img|iframe|source|video|audio|embed|track|input)\b[^>]*\bsrc\s*=\s*["'](?:https?:)?\/\//i;
      var linkEtiket = /<link\b[^>]*\brel\s*=\s*["'](?:stylesheet|preload|preconnect|dns-prefetch|modulepreload|manifest|icon|shortcut icon|apple-touch-icon)["'][^>]*\bhref\s*=\s*["'](?:https?:)?\/\//i;
      var linkEtiket2 = /<link\b[^>]*\bhref\s*=\s*["'](?:https?:)?\/\/[^>]*\brel\s*=\s*["'](?:stylesheet|preload|preconnect|manifest|icon|apple-touch-icon)["']/i;
      if (srcEtiket.test(ic) || linkEtiket.test(ic) || linkEtiket2.test(ic)) harici.push(rel);
    }
  }
}
htmlGez("");
for (const f of ["css/poppins.css", "css/style.css", "css/fonts.css", "js/script.js"]) {
  if (varMi(f) && /url\(\s*["']?https?:|@import\s+(url\()?["']?https?:/i.test(oku(f))) harici.push(f);
}
if (harici.length) hatalar.push("Mobil pakette harici kaynak izi: " + Array.from(new Set(harici)).slice(0, 10).join(", "));
else gecti("Mobil paketteki HTML/CSS/JS dosyalarında harici font/CDN bağlantısı yok.");

/* 3b) Uygulama içi satın alma (IAP): tam bölümler yalnızca mobil pakette */
try {
  const fp = JSON.parse(oku("kitaplik/ortak/fiyatlar.json"));
  const kitapSay = Object.keys(fp.kitaplar || {}).length;
  const ornekTam = "kitaplik/yapay_zekaya_giris/bolumler/bolum_05.html";
  const ornekEn = "kitaplik/en/yapay_zekaya_giris/bolumler/bolum_05.html";
  const iapSorun = [];
  if (kitapSay !== 37) iapSorun.push("fiyatlar.json kitap sayısı " + kitapSay);
  if (!fp.tumKitaplar || Number(fp.tumKitaplar.fiyat) !== 5999.99) iapSorun.push("yıllık abonelik fiyatı");
  let tamSayi = 0;
  try { tamSayi = Number(JSON.parse(oku("kitaplik/tam-bolumler.json")).tamBolum) || 0; } catch (e) { tamSayi = 0; }
  if (tamSayi > 0) {
    if (!varMi(ornekTam)) iapSorun.push("TR tam bölüm yok");
    else if (!/<article[\s>]/i.test(oku(ornekTam))) iapSorun.push("TR bolum_05 tam içerik değil");
    if (!varMi(ornekEn) || !/<article[\s>]/i.test(oku(ornekEn))) iapSorun.push("EN bolum_05 tam içerik değil");
  } else {
    uyari("Tam bölüm kaynağı bu ortamda yok (CI); tam bölüm içerik doğrulaması yerel derlemede yapılır.");
  }
  const tema = varMi("kitaplik/ortak/tema.js") ? oku("kitaplik/ortak/tema.js") : "";
  if (!/data-sn-satin-al/.test(tema)) iapSorun.push("tema.js IAP düğmesi");
  if (!varMi("kitaplik/ortak/fiyatlar.json")) iapSorun.push("www içinde fiyatlar.json yok");
  if (!/id="tum-kitaplar-satin"[^>]*hidden/.test(oku("index.html"))) iapSorun.push("index tüm kitaplar paneli");
  if (iapSorun.length) hatalar.push("IAP paket sorunu: " + iapSorun.join(", "));
  else gecti("IAP paketi hazır: 37 kitap + yıllık 5.999,99 TL, tam bölümler (TR+EN) www/ içinde, web kilitli kalıyor.");
} catch (e) {
  hatalar.push("IAP IAP kontrol hatası: " + e.message);
}

/* 4) Yerel fontlar */
const poppins = varMi("css/poppins.css") ? oku("css/poppins.css") : "";
const fontlar = (poppins.match(/url\("\.\.\/fonts\/poppins\/([^"]+)"\)/g) || []).map(function (s) { return s.replace(/^url\("\.\.\//, "").replace(/"\)$/, ""); });
const eksikFont = Array.from(new Set(fontlar)).filter(function (f) { return !varMi(f); });
if (!fontlar.length) hata("css/poppins.css içinde yerel font referansı bulunamadı.");
else if (eksikFont.length) hata("www/ içinde eksik font dosyası: " + eksikFont.join(", "));
else gecti("Yerel Poppins fontları www/ içinde mevcut (" + new Set(fontlar).size + " dosya, " + (poppins.match(/@font-face/g) || []).length + " kural).");

/* 5) Capacitor yapılandırması: canlı URL sarmalayıcısı yok */
try {
  const cap = JSON.parse(fs.readFileSync(path.join(KOK, "capacitor.config.json"), "utf8"));
  if (cap.webDir !== "www") hata("capacitor.config.json webDir 'www' değil.");
  if (cap.server && (cap.server.url || (cap.server.allowNavigation && cap.server.allowNavigation.length))) {
    hata("capacitor.config.json server.url / allowNavigation içeriyor — uygulama canlı siteyi sarmalıyor.");
  } else {
    gecti("capacitor.config.json bağımsız paket modunda (server.url yok, webDir=www).");
  }
  const otaUrl = (cap.plugins && cap.plugins.CapacitorUpdater && cap.plugins.CapacitorUpdater.updateUrl) || "";
  const digerCap = Object.assign({}, cap, { plugins: Object.assign({}, cap.plugins, { CapacitorUpdater: undefined }) });
  if (/serhatnehir\.com\.tr/.test(JSON.stringify(digerCap))) {
    uyari("capacitor.config.json içinde site alan adı OTA dışında bir yerde geçiyor (server.url/allowNavigation olmamalı).");
  } else if (!/^https:\/\/www\.serhatnehir\.com\.tr\/ota\//.test(otaUrl)) {
    uyari("capacitor.config.json OTA updateUrl kendi alan adımıza ait değil: " + otaUrl);
  } else {
    gecti("Alan adı yalnızca OTA manifest adresinde kullanılıyor (" + otaUrl + "); server.url/allowNavigation yok.");
  }
} catch (e) {
  hata("capacitor.config.json okunamadı: " + e.message);
}

/* 6) Kitaplar ve makaleler pakete girmiş mi? */
function say(dizin, filtre) {
  let n = 0;
  for (const g of fs.readdirSync(tamWww(dizin), { withFileTypes: true })) {
    if (g.isDirectory()) {
      if (filtre && filtre(g.name)) n += 1;
      else if (!filtre) n += say(dizin + "/" + g.name, null);
    }
  }
  return n;
}
const tr = varMi("kitaplik") ? fs.readdirSync(tamWww("kitaplik"), { withFileTypes: true }).filter(function (g) { return g.isDirectory() && g.name !== "ortak" && g.name !== "en"; }).length : 0;
const en = varMi("kitaplik/en") ? fs.readdirSync(tamWww("kitaplik/en"), { withFileTypes: true }).filter(function (g) { return g.isDirectory(); }).length : 0;
const makale = varMi("makalelerim") ? fs.readdirSync(tamWww("makalelerim")).filter(function (f) { return f.toLowerCase().endsWith(".html"); }).length : 0;
if (tr === 37 && en === 36) gecti("Kitaplık pakete dahil: 37 Türkçe + 36 İngilizce = 73 kitap; makale: " + makale + ".");
else hata("Kitaplık sayıları beklenenden farklı: " + tr + " TR + " + en + " EN (beklenen 37 + 36).");
if (makale !== 10) uyari("Makale sayısı 10 değil: " + makale + ".");

/* 7) Boyut ve dosya sayısı */
let dosyaSayisi = 0, toplamBayt = 0;
(function boyutGez(d) {
  for (const g of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, g.name);
    if (g.isDirectory()) boyutGez(p);
    else { dosyaSayisi += 1; toplamBayt += fs.statSync(p).size; }
  }
})(WWW);
const mb = toplamBayt / 1048576;
if (mb > 200) uyari("Mobil paket boyutu yüksek: " + mb.toFixed(1) + " MB.");
gecti("Mobil paket: " + dosyaSayisi + " dosya, " + mb.toFixed(1) + " MB (www/).");

/* Rapor */
console.log("==================================================");
console.log("  SERHAT NEHIR — MOBIL PAKET KONTROLU");
console.log("==================================================");
if (hatalar.length) { console.log("\nHATALAR (" + hatalar.length + ")"); hatalar.forEach(function (m) { console.log("  - " + m); }); }
if (uyarilar.length) { console.log("\nUYARILAR (" + uyarilar.length + ")"); uyarilar.forEach(function (m) { console.log("  - " + m); }); }
console.log("\nGEÇEN KONTROLLER (" + gecenler.length + ")");
gecenler.forEach(function (m) { console.log("  [OK] " + m); });
console.log("\nSONUÇ: " + (hatalar.length === 0 ? "BAŞARILI — paket bağımsız ve çevrimdışına hazır" : "BAŞARISIZ — " + hatalar.length + " hata"));
process.exit(hatalar.length === 0 ? 0 : 1);
