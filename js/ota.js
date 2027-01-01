/* ==========================================================================
   Serhat Nehir — Sürüm / OTA kontrol katmanı (web + Capacitor)
   - Web: version.json ile yeni sürüm kontrolü (çevrimdışıysa sessizce atlar)
   - Mobil (Capacitor): @capgo/capacitor-updater varsa notifyAppReady() çağırır;
     indirme/yükleme capacitor.config.json içindeki autoUpdate ayarıyla yapılır.
   - Harici istek yoktur; yalnızca kendi alan adımızdaki /version.json okunur.
   ========================================================================== */
(function () {
  "use strict";

  var meta = document.querySelector('meta[name="app-version"]');
  var SURUM = (meta && meta.getAttribute("content")) || "1.0.0";
  var sonKontrol = 0;
  var kontrolEdiliyor = false;
  var ARALIK = 5 * 60 * 1000;

  function nativeMi() {
    try {
      return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" &&
        window.Capacitor.isNativePlatform());
    } catch (e) { return false; }
  }

  function platformAdi() {
    try {
      if (window.Capacitor && typeof window.Capacitor.getPlatform === "function") {
        return window.Capacitor.getPlatform();
      }
    } catch (e) { /* yoksay */ }
    return "web";
  }

  function karsilastir(a, b) {
    var pa = String(a || "0").replace(/[^0-9.]/g, "").split(".").map(Number);
    var pb = String(b || "0").replace(/[^0-9.]/g, "").split(".").map(Number);
    for (var i = 0; i < Math.max(pa.length, pb.length); i += 1) {
      var x = pa[i] || 0;
      var y = pb[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }

  function bildirimGoster(veri) {
    if (document.getElementById("sn-guncelleme-bildirimi")) return;
    var kutu = document.createElement("div");
    kutu.id = "sn-guncelleme-bildirimi";
    kutu.setAttribute("role", "status");
    kutu.setAttribute("aria-live", "polite");
    kutu.style.cssText = [
      "position:fixed", "left:50%", "bottom:calc(18px + env(safe-area-inset-bottom, 0px))",
      "transform:translateX(-50%)", "z-index:99999", "max-width:calc(100vw - 24px)",
      "display:flex", "align-items:center", "gap:10px", "flex-wrap:wrap",
      "background:#0f172a", "color:#f8fafc", "border:1px solid #334155",
      "border-radius:12px", "padding:10px 12px", "font-size:13px",
      "font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif",
      "box-shadow:0 12px 30px rgba(0,0,0,.28)"
    ].join(";");
    var metin = document.createElement("span");
    metin.textContent = "Yeni sürüm hazır: v" + veri.version;
    var yenile = document.createElement("button");
    yenile.type = "button";
    yenile.textContent = "Yenile";
    yenile.style.cssText = "background:#3b82f6;color:#fff;border:0;border-radius:8px;padding:6px 12px;font-weight:600;cursor:pointer;font:inherit";
    yenile.addEventListener("click", function () { location.reload(); });
    var kapat = document.createElement("button");
    kapat.type = "button";
    kapat.textContent = "Sonra";
    kapat.style.cssText = "background:transparent;color:#cbd5e1;border:1px solid #475569;border-radius:8px;padding:6px 12px;cursor:pointer;font:inherit";
    kapat.addEventListener("click", function () { kutu.remove(); });
    kutu.appendChild(metin);
    kutu.appendChild(yenile);
    kutu.appendChild(kapat);
    document.body.appendChild(kutu);
  }

  function kontrolEt(zorla) {
    if (!navigator.onLine) return;
    if (kontrolEdiliyor) return;
    var simdi = Date.now();
    if (!zorla && simdi - sonKontrol < ARALIK) return;
    sonKontrol = simdi;
    kontrolEdiliyor = true;
    var kok = location.protocol === "http:" || location.protocol === "https:" ? "" : "";
    fetch(kok + "/version.json?t=" + simdi, { cache: "no-store" })
      .then(function (yanit) { return yanit && yanit.ok ? yanit.json() : null; })
      .then(function (veri) {
        if (!veri || !veri.version) return;
        if (karsilastir(veri.version, SURUM) <= 0) return;
        if (nativeMi()) {
          // Native tarafta indirme/yükleme CapacitorUpdater autoUpdate ile yapılır.
          return;
        }
        bildirimGoster(veri);
      })
      .catch(function () { /* çevrimdışı veya geçici hata: sessizce yoksay */ })
      .then(function () { kontrolEdiliyor = false; });
  }

  /* Native: eklenti varsa hazır sinyali gönder. */
  try {
    if (nativeMi() && window.Capacitor && window.Capacitor.Plugins &&
        window.Capacitor.Plugins.CapacitorUpdater &&
        typeof window.Capacitor.Plugins.CapacitorUpdater.notifyAppReady === "function") {
      window.Capacitor.Plugins.CapacitorUpdater.notifyAppReady().catch(function () {});
    }
  } catch (e) { /* eklenti yoksa yoksay */ }

  window.__SN_OTA = {
    surum: SURUM,
    platform: platformAdi(),
    native: nativeMi(),
    kontrolEt: kontrolEt
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { kontrolEt(false); });
  } else {
    kontrolEt(false);
  }
  window.addEventListener("online", function () { kontrolEt(false); });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") kontrolEt(false);
  });
})();
