const fs = require("fs");
const path = require("path");

const kok = process.cwd();
const yol = path.join(kok, "index.html");
const s = fs.readFileSync(yol, "utf8");
console.log("CRLF:", s.includes("\r\n"));
console.log("isotope-item:", (s.match(/isotope-item/g) || []).length);
console.log("Kitabı Aç:", (s.match(/>Kitabı Aç</g) || []).length);
console.log("Satın Al:", (s.match(/satin-al\.html\?kitap=/g) || []).length);
console.log("marker:", (s.match(/KITAPLIK-BASLANGIC/g) || []).length);
console.log("sayaçlar:", (s.match(/<span class="counter">(\d+)<\/span>/g) || []).join(" "));
const grid = s.slice(s.indexOf("KITAPLIK-BASLANGIC"), s.indexOf("KITAPLIK-BITIS"));
const sluglar = [...grid.matchAll(/kitaplik\/([a-z0-9_]+)\/index\.html/g)].map((m) => m[1]);
console.log("ızgara kitap linki:", sluglar.length, "tekil:", new Set(sluglar).size);
console.log("ilk 5:", sluglar.slice(0, 5).join(", "));

// --- Alt sayfa kontrolleri ---
const files = [];
(function gez(d) {
  for (const g of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, g.name);
    if (g.isDirectory()) {
      if (g.name === ".git") continue;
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
      const t = path.resolve(path.dirname(f), decodeURI(m[1]));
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
