/* ==========================================================================
   Serhat Nehir — Sürüm yükseltme (package.json + version.json + public/version.json
   + capacitor.config.json + varsa android/build.gradle + ios/Info.plist + meta app-version)
   Kullanım:
     node kitaplik-araci/surum-yukselt.js 1.0.1
     node kitaplik-araci/surum-yukselt.js 1.0.1 --build 2 --not "Sürüm notu"
   ========================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const KOK = path.resolve(__dirname, "..");
const argv = process.argv.slice(2);
const surum = argv.find(function (a) { return !a.startsWith("--") && /^\d+\.\d+\.\d+$/.test(a); });
function argDeger(ad) {
  const i = argv.indexOf(ad);
  return i !== -1 && argv[i + 1] ? argv[i + 1] : null;
}
if (!surum) {
  console.error("Kullanım: node kitaplik-araci/surum-yukselt.js <1.0.1> [--build 2] [--not \"Sürüm notu\"]");
  process.exit(1);
}
const buildArg = argDeger("--build");
const not = argDeger("--not");

function oku(rel) { return fs.readFileSync(path.join(KOK, rel), "utf8"); }
function yaz(rel, icerik) { fs.writeFileSync(path.join(KOK, rel), icerik, "utf8"); }
function jsonYaz(rel, veri) { yaz(rel, JSON.stringify(veri, null, 2) + "\n"); }

// 1) package.json
const pkg = JSON.parse(oku("package.json"));
pkg.version = surum;
jsonYaz("package.json", pkg);

// 2) version.json + public/version.json
const vp = path.join(KOK, "version.json");
const veri = fs.existsSync(vp) ? JSON.parse(oku("version.json")) : {};
const eskiBuild = Number(veri.build) || 0;
veri.version = surum;
veri.build = buildArg !== null ? Number(buildArg) : eskiBuild + (veri.version === surum ? 0 : 1);
veri.released = new Date().toISOString().slice(0, 10);
if (not) veri.notes = not;
jsonYaz("version.json", veri);
if (fs.existsSync(path.join(KOK, "public"))) jsonYaz("public/version.json", veri);

// 3) capacitor.config.json
if (fs.existsSync(path.join(KOK, "capacitor.config.json"))) {
  const cap = JSON.parse(oku("capacitor.config.json"));
  cap.appVersion = surum;
  cap.appBuild = veri.build;
  jsonYaz("capacitor.config.json", cap);
}

// 4) Android build.gradle (varsa)
const gradleYol = "android/app/build.gradle";
if (fs.existsSync(path.join(KOK, gradleYol))) {
  let g = oku(gradleYol);
  g = g.replace(/(versionCode\s+)(\d+)/, "$1" + veri.build);
  g = g.replace(/(versionName\s+["'])[^"']+(["'])/, "$1" + surum + "$2");
  yaz(gradleYol, g);
}

// 5) iOS Info.plist (varsa)
const plistYol = "ios/App/App/Info.plist";
if (fs.existsSync(path.join(KOK, plistYol))) {
  let p = oku(plistYol);
  p = p.replace(/(<key>CFBundleShortVersionString<\/key>\s*<string>)[^<]*(<\/string>)/, "$1" + surum + "$2");
  p = p.replace(/(<key>CFBundleVersion<\/key>\s*<string>)[^<]*(<\/string>)/, "$1" + veri.build + "$2");
  yaz(plistYol, p);
}

// 6) Kök HTML sayfalarındaki meta app-version
let metaSayisi = 0;
for (const ad of fs.readdirSync(KOK)) {
  if (!ad.toLowerCase().endsWith(".html")) continue;
  const icerik = oku(ad);
  if (!/<meta\s+name=["']app-version["']/i.test(icerik)) continue;
  const yeni = icerik.replace(/(<meta\s+name=["']app-version["']\s+content=["'])[^"']*(["'])/i, "$1" + surum + "$2");
  if (yeni !== icerik) { yaz(ad, yeni); metaSayisi += 1; }
}

// 7) public/ kopyaları (privacy-policy.html) kök ile senkron tutulur
if (fs.existsSync(path.join(KOK, "public", "privacy-policy.html")) && fs.existsSync(path.join(KOK, "privacy-policy.html"))) {
  fs.copyFileSync(path.join(KOK, "privacy-policy.html"), path.join(KOK, "public", "privacy-policy.html"));
}

console.log("Sürüm güncellendi: v" + surum + " (build " + veri.build + ")");
console.log("Güncellenen: package.json, version.json, public/version.json, capacitor.config.json" +
  (fs.existsSync(path.join(KOK, gradleYol)) ? ", " + gradleYol : "") +
  (fs.existsSync(path.join(KOK, plistYol)) ? ", " + plistYol : "") +
  (metaSayisi ? ", " + metaSayisi + " HTML meta" : ""));
