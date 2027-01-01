/* Platform klasörlerine sürüm bilgisi ve Web Sürümü/dist yedeğini senkronlar.
   Bat dosyalarındaki Türkçe karakter/boşluk sorunlarını önlemek için Node kullanılır. */
"use strict";
const fs = require("fs");
const path = require("path");
const KOK = path.resolve(__dirname, "..");

function kopyalaDosya(relKaynak, relHedef) {
  const kaynak = path.join(KOK, relKaynak);
  const hedef = path.join(KOK, relHedef);
  if (!fs.existsSync(kaynak)) return false;
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.copyFileSync(kaynak, hedef);
  return true;
}

const www = path.join(KOK, "www");
const dist = path.join(KOK, "Web Sürümü", "dist");
if (fs.existsSync(www)) {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });
  fs.cpSync(www, dist, { recursive: true });
  console.log("Web Sürümü/dist güncellendi (www/ kopyası, git dışı).");
}

const hedefler = [
  "Web Sürümü/son-surum.json",
  "Android Sürümü/son-surum.json",
  "Apple Store Sürümü/son-surum.json"
];
let sayi = 0;
for (const h of hedefler) if (kopyalaDosya("version.json", h)) sayi += 1;
console.log("Sürüm bilgisi kopyalanan platform dosyası:", sayi + "/" + hedefler.length);
