const fs = require("fs");
const path = require("path");

const kok = process.cwd();
const yol = path.join(kok, "index.html");
const s = fs.readFileSync(yol, "utf8");
console.log("CRLF:", s.includes("\r\n"));
console.log("isotope-item:", (s.match(/isotope-item/g) || []).length);
console.log("Kitabı Aç:", (s.match(/>Kitabı Aç</g) || []).length, "(artık kapak üstü tanıtım katmanı: .thumbnail-classic-perde)");
console.log("tanıtım katmanı (.thumbnail-classic-perde):", (s.match(/class="thumbnail-classic-perde"/g) || []).length);
console.log("kapak altı Satın Al (.kitap-kart-satin):", (s.match(/class="kitap-kart-satin"/g) || []).length);
console.log("tanıtıcı yazı (.thumbnail-classic-aciklama):", (s.match(/class="thumbnail-classic-aciklama"/g) || []).length);
console.log("Satın Al:", (s.match(/>Satın Al<\/a>/g) || []).length);
console.log("satin-al kalıntısı:", (s.match(/satin-al\.html/g) || []).length);
console.log("marker:", (s.match(/KITAPLIK-BASLANGIC/g) || []).length);
console.log("sayaçlar:", (s.match(/<span class="counter">(\d+)<\/span>/g) || []).join(" "));
const grid = s.slice(s.indexOf("KITAPLIK-BASLANGIC"), s.indexOf("KITAPLIK-BITIS"));
const sluglar = [...grid.matchAll(/kitaplik\/([a-z0-9_]+)\/index\.html"/g)].map((m) => m[1]);
console.log("ızgara kitap linki:", sluglar.length, "tekil:", new Set(sluglar).size);
console.log("ilk 5:", sluglar.slice(0, 5).join(", "));
console.log("Kitabı Aç -> onizleme:", (grid.match(/onizleme\.html">Kitabı Aç</g) || []).length, "(kaldırıldı; perde kitap sayfasına gider)");
console.log("Satın Al -> index.html:", (grid.match(/index\.html">Satın Al</g) || []).length);
console.log("Satın Al -> mağaza:", (grid.match(/<a class="kitap-kart-satin" href="https:\/\/play\.google\.com\/store\/books\/details\?id=[^"]+"[^>]*>Satın Al<\/a>/g) || []).length);

// --- Önizleme yüzdeleri ---
const onizlemeler = fs.readdirSync(path.join(kok, "kitaplik"), { withFileTypes: true })
  .filter((g) => g.isDirectory())
  .map((g) => path.join(kok, "kitaplik", g.name, "onizleme.html"))
  .filter((f) => fs.existsSync(f));
const yuzdeler = onizlemeler.map((f) => {
  const m = fs.readFileSync(f, "utf8").match(/Ücretsiz önizleme · İlk %(\d+)/);
  return m ? Number(m[1]) : null;
}).filter((n) => n !== null);
console.log("önizleme sayfası:", onizlemeler.length,
  "yüzde aralığı:", yuzdeler.length ? Math.min(...yuzdeler) + "-" + Math.max(...yuzdeler) : "yok");
console.log("satin-al.html var mı:", fs.existsSync(path.join(kok, "kitaplik", "satin-al.html")));

// --- İngilizce kitaplar ---
const enKok = path.join(kok, "kitaplik", "en");
let enOnizlemeler = [];
if (fs.existsSync(enKok)) {
  enOnizlemeler = fs.readdirSync(enKok, { withFileTypes: true })
    .filter((g) => g.isDirectory())
    .map((g) => path.join(enKok, g.name, "onizleme.html"))
    .filter((f) => fs.existsSync(f));
}
const enYuzdeler = enOnizlemeler.map((f) => {
  const m = fs.readFileSync(f, "utf8").match(/Free preview · First %(\d+)/);
  return m ? Number(m[1]) : null;
}).filter((n) => n !== null);
console.log("EN önizleme sayfası:", enOnizlemeler.length,
  "| yüzde aralığı:", enYuzdeler.length ? Math.min(...enYuzdeler) + "-" + Math.max(...enYuzdeler) : "yok");
const enGrid = s.slice(s.indexOf("KITAPLIK-EN-BASLANGIC"), s.indexOf("KITAPLIK-EN-BITIS"));
console.log("EN ızgara kartı:", (enGrid.match(/thumbnail thumbnail-classic/g) || []).length,
  "| perde:", (enGrid.match(/class="thumbnail-classic-perde"/g) || []).length,
  "| Buy -> mağaza:", (enGrid.match(/<a class="kitap-kart-satin" href="https:\/\/play\.google\.com\/store\/books\/details\?id=[^"]+"[^>]*>Buy<\/a>/g) || []).length);

// --- Alt sayfa kontrolleri ---
const files = [];
(function gez(d) {
  for (const g of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, g.name);
    if (g.isDirectory()) {
      if (g.name === ".git" || g.name === "node_modules" || g.name === "www" || g.name === "Web Sürümü") continue;
      gez(p);
    } else if (/\.html$/i.test(g.name)) {
      files.push(p);
    }
  }
})(kok);

let ikonYok = [];
let ikonHedefYok = [];
let portal = [];
let kitaplarim = 0;

for (const f of files) {
  const h = fs.readFileSync(f, "utf8");
  const ic = h.match(/<link[^>]+rel=["'](?:shortcut )?icon["'][^>]*>/i);
  if (!ic) {
    ikonYok.push(f);
  } else {
    const m = ic[0].match(/href=["']([^"']+)["']/);
    if (!m) {
      ikonYok.push(f);
    } else {
      const h0 = decodeURI(m[1]);
      const t = h0.startsWith("/") ? path.join(kok, h0) : path.resolve(path.dirname(f), h0);
      if (!fs.existsSync(t)) ikonHedefYok.push(f + " -> " + m[1]);
    }
  }

  for (const mm of h.matchAll(/href=["']([^"']+)["']/g)) {
    const u = mm[1];
    if (/^(https?:|mailto:|tel:|#|javascript:|data:)/i.test(u)) continue;
    if (u.includes("index.html#kitaplarim")) kitaplarim += 1;
    const p0 = u.split("#")[0].split("?")[0];
    if (!p0) continue;
    try {
      const r = path.resolve(path.dirname(f), decodeURI(p0));
      if (r === path.resolve(kok, "kitaplik", "index.html")) portal.push(f + " -> " + u);
    } catch (e) { /* yoksay */ }
  }
}

console.log("---");
console.log("html:", files.length);
console.log("ikon eksik:", ikonYok.length, ikonYok.slice(0, 5));
console.log("ikon dosyası yok:", ikonHedefYok.length, ikonHedefYok.slice(0, 5));
console.log("portal linki:", portal.length, portal.slice(0, 5));
console.log("#kitaplarim bağlantısı:", kitaplarim);
console.log("kitaplik/index.html var mı:", fs.existsSync(path.join(kok, "kitaplik", "index.html")));
