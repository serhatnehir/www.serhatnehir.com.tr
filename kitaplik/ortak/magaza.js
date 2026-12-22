/* ==========================================================================
   ortak/magaza.js - kitap ana sayfasındaki mağaza düğmelerini doldurur.
   Kaynak: önce gömülü ortak/magaza-veri.js (TR: window.__magazaVeri,
   EN: window.__magazaVeriEn), üzerine tarayıcıda ayarlardan yapılan
   düzenlemeler (TR: localStorage "snk-magaza", EN: "snk-magaza-en").
   Türkçe ve İngilizce sürümlerin satış bağlantıları ayrıdır; dil
   <html lang="..."> / data-dil özniteliğinden okunur. Tarayıcı önbelleği
   temizlense bile gömülü bağlantılar kalır.
   slug, düğme grubunun data-kitap-slug özniteliğinden okunur; böylece
   her kitap için ayrı inline <script> gerekmez (sıkı CSP uyumlu).
   ========================================================================== */
(function () {
  "use strict";
  var grup = document.getElementById("magaza-grubu");
  if (!grup) { return; }

  var kok = document.documentElement;
  var dil = String((kok && (kok.getAttribute("data-dil") || kok.getAttribute("lang"))) || "tr")
    .toLowerCase();
  var ingilizce = dil.indexOf("en") === 0;
  var anahtar = ingilizce ? "snk-magaza-en" : "snk-magaza";
  var gomulu = ingilizce
    ? ((typeof window !== "undefined" && window.__magazaVeriEn) || {})
    : ((typeof window !== "undefined" && window.__magazaVeri) || {});
  var slug = grup.getAttribute("data-kitap-slug") || "";

  function uygula(veri) {
    var d = (veri && veri[slug]) || {};
    var sayac = 0;
    grup.querySelectorAll("[data-magaza]").forEach(function (a) {
      var adres = String(d[a.getAttribute("data-magaza")] || "").trim();
      if (adres) {
        a.href = adres;
        a.hidden = false;
        sayac += 1;
      } else {
        a.hidden = true;
      }
    });
    grup.hidden = sayac === 0;
  }

  function birlestir() {
    var birlesik = {};
    Object.keys(gomulu).forEach(function (s) {
      birlesik[s] = Object.assign({}, gomulu[s] || {});
    });
    var yerel = null;
    try {
      yerel = JSON.parse(localStorage.getItem(anahtar) || "null");
    } catch (e) {
      yerel = null;
    }
    if (yerel && typeof yerel === "object") {
      Object.keys(yerel).forEach(function (s) {
        birlesik[s] = Object.assign({}, birlesik[s] || {}, yerel[s] || {});
      });
    }
    return birlesik;
  }

  uygula(birlestir());
})();
