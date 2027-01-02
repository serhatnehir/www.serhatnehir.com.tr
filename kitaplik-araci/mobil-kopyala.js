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

/* --------------------------------------------------------------------------
   Tam bölümler (mobil): sitede ilk %10 dışındaki bölümler kilitli yer tutucudur.
   Uygulama içi satın alma (IAP) sonrası kitabın tamamının okunabilmesi için
   tam bölüm HTML'leri kaynaktan (C:/dev/Kitaplarim) www/ içine eklenir.
   Web sitesi çıktısı (kitaplik/) değişmez; yalnızca mobil paket (www/) tamdır.
   -------------------------------------------------------------------------- */
function tamBolumleriEkle() {
  const kaynakKok = ["C:/dev/Kitaplarim", "C:/dev/kitaplarim", "C:/dev/book/kitaplik", "C:/book/kitaplik"]
    .find(function (y) { return fs.existsSync(path.join(y, "ortak", "kitaplar.json")); });
  if (!kaynakKok) { console.log("Tam bölüm kaynağı bulunamadı; kilitli bölümler yer tutucu kalıyor."); return 0; }
  const kaynakDosya = path.join(kaynakKok, "ortak", "kitaplar.json");
  const kitaplar = JSON.parse(fs.readFileSync(kaynakDosya, "utf8")).kitaplar || [];
  let eklenen = 0;
  function duzelt(html, dil) {
    let h = html;
    h = h.replace(/^[ \t]*<script[^>]*yerel-yonlendir\.js[^>]*>\s*<\/script>\r?\n?/gim, "");
    // Portal "Ana Kütüphane" bağlantısı sitedeki ana sayfaya yönlendirilir
    h = h.replace(/href="\.\.\/\.\.\/index\.html"/g, 'href="../../../index.html#kitaplarim"');
    h = h.replace(/href="\.\.\/\.\.\/gizlilik\.html"/g, 'href="../../../gizlilik-politikasi.html"');
    h = h.replace(/>Ana Kütüphane<\/a>/g, ">Kitaplarım</a>");
    // İndirilebilir dosya bağlantıları (indir/) siteye/pakete taşınmaz; nitelikleri kaldır
    h = h.replace(/\sdata-(epub|pdf)="[^"]*"/g, "");
    // Uygulama içi satın alma betiği (kilit açma / IAP) — konuma göre göreli yol
    if (!h.includes("js/satis.js") && /<\/head>/i.test(h)) {
      var onek = dil === "en" ? "../../../../js/satis.js" : "../../../js/satis.js";
      h = h.replace(/<\/head>/i, '<script src="' + onek + '?v=20270102" defer></script>\n</head>');
    }
    return h;
  }
  for (const k of kitaplar) {
    const bolum = Number(k.bolum) || 0;
    if (bolum < 1) continue;
    const ucretsiz = Math.max(1, Math.round(bolum * 0.1));
    for (let i = ucretsiz + 1; i <= bolum; i += 1) {
      const ad = "bolum_" + String(i).padStart(2, "0") + ".html";
      // TR
      const trKaynak = path.join(kaynakKok, k.slug, "bolumler", ad);
      const trHedef = path.join(HEDEF, "kitaplik", k.slug, "bolumler", ad);
      if (fs.existsSync(trKaynak) && fs.existsSync(path.dirname(trHedef))) {
        fs.writeFileSync(trHedef, duzelt(fs.readFileSync(trKaynak, "utf8"), "tr"), "utf8");
        eklenen += 1;
      }
      // EN
      const enKaynak = path.join(kaynakKok, "en", k.slug, "bolumler", ad);
      const enHedef = path.join(HEDEF, "kitaplik", "en", k.slug, "bolumler", ad);
      if (fs.existsSync(enKaynak) && fs.existsSync(path.dirname(enHedef))) {
        fs.writeFileSync(enHedef, duzelt(fs.readFileSync(enKaynak, "utf8"), "en"), "utf8");
        eklenen += 1;
      }
    }
  }
  return eklenen;
}

if (fs.existsSync(HEDEF)) {
  fs.rmSync(HEDEF, { recursive: true, force: true });
}
// Proje kökü www içinde; kopyala() zaten HEDEF'i atlar.
const gecici = path.join(KOK, "www");
fs.mkdirSync(gecici, { recursive: true });
kopyala(KOK, gecici);
const tamBolumSayisi = tamBolumleriEkle();
try { fs.mkdirSync(path.join(HEDEF, "kitaplik"), { recursive: true }); fs.writeFileSync(path.join(HEDEF, "kitaplik", "tam-bolumler.json"), JSON.stringify({ tamBolum: tamBolumSayisi }), "utf8"); } catch (e) { /* yoksay */ }
console.log("Mobil pakete eklenen tam bölüm dosyası:", tamBolumSayisi);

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
