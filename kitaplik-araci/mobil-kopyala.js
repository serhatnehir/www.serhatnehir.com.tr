/* Statik siteyi Capacitor'un webDir'i (www/) içine kopyalar.
   Mobil uygulama bu dosyaları paketin içinden yükler; canlı siteye bağlanmaz. */
const fs = require("fs");
const path = require("path");

const KOK = path.resolve(__dirname, "..");
const HEDEF = path.join(KOK, "www");

const HARIC_KLASOR = new Set([
  "www", "node_modules", ".git", ".github", "android", "ios", "mobil",
  "kitaplik-araci", "admin", "functions", "ATIK", "public", "ota",
  "Web Sürümü", "Android Sürümü", "Apple Store Sürümü",
  "MOBİL UYGULAMALAR", "magaza-google-play", "magaza-apple-app-store",
  "store-assets", "Google Play Store", "Apple App Store",
  "KAYNAK DOSYALARI", "KAYNAK_DOSYALARI", "dist", "build"
]);

const HARIC_DOSYA = [
  /^\./,                          // .env, .gitignore, .htaccess
  /\.bat$/i,
  /^veri-tabani\.txt$/i,
  /^Veri Tabanı\.txt$/i,
  /^UYGULAMA_GELISTIRICI\.html$/i,
  /^_headers$/i,
  /^_redirects$/i,
  /^_routes\.json$/i,
  /^sw\.js$/i,
  /^README\.md$/i,
  /\.[a-z0-9]+\.md$/i,
  /^package(-lock)?\.json$/i,
  /^capacitor\.config\.json$/i,
  /^prompt\.md$/i,
  /^denetim-raporu\.txt$/i
];

function haricDosyaMi(ad) {
  return HARIC_DOSYA.some(function (re) { return re.test(ad); });
}

function kopyala(kaynakDizin, hedefDizin) {
  fs.mkdirSync(hedefDizin, { recursive: true });
  for (const g of fs.readdirSync(kaynakDizin, { withFileTypes: true })) {
    if (g.name === HEDEF) continue;
    if (g.isDirectory()) {
      if (HARIC_KLASOR.has(g.name)) continue;
      // kitaplik-araci dışındaki gizli klasörleri atla
      if (g.name.startsWith(".")) continue;
      kopyala(path.join(kaynakDizin, g.name), path.join(hedefDizin, g.name));
    } else if (g.isFile()) {
      if (haricDosyaMi(g.name)) continue;
      fs.copyFileSync(path.join(kaynakDizin, g.name), path.join(hedefDizin, g.name));
    }
  }
}

if (fs.existsSync(HEDEF)) {
  fs.rmSync(HEDEF, { recursive: true, force: true });
}
// Proje kökü www içinde; kopyala() zaten HEDEF'i atlar.
const gecici = path.join(KOK, "www");
fs.mkdirSync(gecici, { recursive: true });
kopyala(KOK, gecici);

let sayi = 0;
let boyut = 0;
(function say(d) {
  for (const g of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, g.name);
    if (g.isDirectory()) say(p);
    else { sayi += 1; boyut += fs.statSync(p).size; }
  }
})(HEDEF);

console.log("Mobil paket klasörü hazır: www/ | dosya:", sayi, "| boyut:", (boyut / 1048576).toFixed(1), "MB");
