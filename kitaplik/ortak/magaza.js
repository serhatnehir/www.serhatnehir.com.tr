/* ==========================================================================
   ortak/magaza.js — kitap ana sayfasındaki mağaza düğmelerini doldurur.
   Kaynak: localStorage "snk-magaza" (portalda düzenlenebilir) veya boş.
   slug, düğme grubunun data-kitap-slug özniteliğinden okunur; böylece
   her kitap için ayrı inline <script> gerekmez (sıkı CSP uyumlu).
   ========================================================================== */
(function () {
  "use strict";
  var grup = document.getElementById("magaza-grubu");
  if (!grup) { return; }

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

  var yerel = null;
  try {
    yerel = JSON.parse(localStorage.getItem("snk-magaza") || "null");
  } catch (e) {
    yerel = null;
  }
  uygula(yerel || {});
})();
