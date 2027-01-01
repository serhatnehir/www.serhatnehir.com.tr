/* Sürüm senkronu ve bağımsız paket doğrulaması (mobil-build / CI / guncelleme için) */
"use strict";
const fs = require("fs");
const path = require("path");
const KOK = path.resolve(__dirname, "..");
function oku(rel) { return JSON.parse(fs.readFileSync(path.join(KOK, rel), "utf8")); }
const cap = oku("capacitor.config.json");
const pkg = oku("package.json");
const v = oku("version.json");
const v2 = oku("public/version.json");
if (cap.server && (cap.server.url || (cap.server.allowNavigation && cap.server.allowNavigation.length))) {
  console.error("HATA: capacitor.config.json içinde server.url / allowNavigation dolu (bağımsız paket olmalı).");
  process.exit(1);
}
if (pkg.version !== v.version || v.version !== v2.version || cap.appVersion !== pkg.version) {
  console.error("HATA: sürüm uyuşmazlığı — package.json=" + pkg.version + ", version.json=" + v.version +
    ", public/version.json=" + v2.version + ", capacitor.config.json=" + cap.appVersion);
  process.exit(1);
}
if (v.build !== v2.build || v.build !== cap.appBuild) {
  console.error("HATA: build numarası uyuşmazlığı — version.json=" + v.build + ", public=" + v2.build + ", capacitor=" + cap.appBuild);
  process.exit(1);
}
console.log("OK: bağımsız paket (server.url yok), sürüm " + pkg.version + " (build " + v.build + ") senkron.");
