/* ==========================================================================
   Serhat Nehir — capacitor-plugin-cdv-purchase paketinden tarayıcı (IIFE) sürümü üretir.
   Çıktı: js/cdv-purchase.js  (yalnızca Capacitor native ortamda js/satis.js tarafından yüklenir)
   Kullanım: node kitaplik-araci/satici-derle.js
   ========================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");

const KOK = path.resolve(__dirname, "..");
const KAYNAK = path.join(KOK, "node_modules", "capacitor-plugin-cdv-purchase", "dist", "index.js");
const HEDEF = path.join(KOK, "js", "cdv-purchase.js");

if (!fs.existsSync(KAYNAK)) {
  console.error("[HATA] capacitor-plugin-cdv-purchase bulunamadı. Önce: npm install");
  process.exit(1);
}

let kod = fs.readFileSync(KAYNAK, "utf8");

// 1) Capacitor core import satırını kaldır (registerPlugin yerine native köprü window.Capacitor.Plugins kullanılır).
kod = kod.replace(/^import\s+\{\s*registerPlugin\s*\}\s+from\s+'@capacitor\/core';\s*\r?\n/m, "");

// 2) registerPlugin çağrısını kaldır.
kod = kod.replace(/^const PurchasePlugin = registerPlugin\('PurchasePlugin'\);\s*\r?\n/m, "const PurchasePlugin = null;\n");

// 3) Sondaki ES module export satırını kaldır.
kod = kod.replace(/^export\s+\{[\s\S]*?\};\s*\r?\n?/m, "");

// 4) sourceMappingURL notunu kaldır.
kod = kod.replace(/^\/\/# sourceMappingURL=.*$/m, "");

// 5) IIFE ile sar; native köprü işaretini set et; sonunda pencereye aç.
const sarmalayici = `/*!
 * capacitor-plugin-cdv-purchase v13.20.1 (tarayıcı IIFE sürümü — MIT)
 * Kaynak: https://github.com/j3k0/cordova-plugin-purchase
 * Bu dosya kitaplik-araci/satici-derle.js ile üretilmiştir; elle düzenlemeyin.
 */
(function () {
  "use strict";
  if (typeof window === "undefined") { return; }
  window.CdvPurchaseCapacitor = { installed: true };
${kod.split("\n").map(function (satir) { return satir ? "  " + satir : satir; }).join("\n")}
  try {
    if (window.CdvPurchase) {
      window.SN_CDV_PURCHASE = {
        store: window.CdvPurchase.store,
        ProductType: window.CdvPurchase.ProductType,
        Platform: window.CdvPurchase.Platform,
        ErrorCode: window.CdvPurchase.ErrorCode,
        LogLevel: window.CdvPurchase.LogLevel
      };
    }
  } catch (e) { /* yoksay */ }
})();
`;

fs.writeFileSync(HEDEF, sarmalayici, "utf8");
console.log("js/cdv-purchase.js üretildi:", (sarmalayici.length / 1024).toFixed(1), "KB");
