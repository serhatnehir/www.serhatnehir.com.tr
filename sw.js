/* ==========================================================================
   Serhat Nehir — Service Worker (yalnızca web; Capacitor native'de kayıt edilmez)
   - Uygulama kabuğu (HTML/CSS/JS/font/ikon): kurulumda önbelleğe alınır
   - Sayfa gezinmeleri: Network-First (çevrimdışıysa önbellek / ana sayfa)
   - Statik varlıklar (/css, /js, /fonts, /icons, /images, /kitaplik):
     Cache-First; sorgu parametreleri (?v=...) önbellek anahtarında yok sayılır
   - Admin, üretim araçları ve sistem dosyaları asla önbelleğe alınmaz.
   ========================================================================== */
"use strict";

var SURUM = "sn-v20270102-2";
var ONBELLEK = SURUM;

var STATIK_ON_EK = ["/css/", "/js/", "/fonts/", "/icons/", "/images/", "/kitaplik/"];
var HARIC = [
  "/admin/", "/kitaplik-araci/", "/functions/", "/.env",
  "/Veri%20Taban", "/veri-tabani", "/magaza-", "/mobil/", "/www/",
  "/Web%20S", "/Android%20S", "/Apple%20Store", "/UYGULAMA_GELISTIRICI",
  "/public/", "/package.json", "/capacitor.config.json", "/js/cdv-purchase.js"
];
var AG_ZAMAN_ASIMI = 4500;

/* Çevrimdışıyken de açılabilmesi için uygulama kabuğu */
var CEKIRDEK = [
  "/",
  "/index.html",
  "/404.html",
  "/gizlilik-politikasi",
  "/gizlilik-politikasi.html",
  "/privacy-policy",
  "/privacy-policy.html",
  "/hata-bildir",
  "/hata-bildir.html",
  "/manifest.json",
  "/favicon.ico",
  "/css/poppins.css",
  "/css/bootstrap.css",
  "/css/fonts.css",
  "/css/style.css",
  "/js/core.min.js",
  "/js/script.js",
  "/js/ota.js",
  "/js/satis.js",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/fonts/poppins/poppins-300-latin.woff2",
  "/fonts/poppins/poppins-300-latin-ext.woff2",
  "/fonts/poppins/poppins-400-latin.woff2",
  "/fonts/poppins/poppins-400-latin-ext.woff2",
  "/fonts/poppins/poppins-500-latin.woff2",
  "/fonts/poppins/poppins-500-latin-ext.woff2",
  "/fonts/poppins/poppins-600-latin.woff2",
  "/fonts/poppins/poppins-600-latin-ext.woff2",
  "/fonts/poppins/poppins-700-latin.woff2",
  "/fonts/poppins/poppins-700-latin-ext.woff2"
];

self.addEventListener("install", function (olay) {
  olay.waitUntil(
    caches.open(ONBELLEK).then(function (onbellek) {
      /* Tek bir dosya bile alınamazsa kurulum bozulmasın. */
      return Promise.all(CEKIRDEK.map(function (adres) {
        return onbellek.add(new Request(adres, { cache: "reload" })).catch(function () { return null; });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (olay) {
  olay.waitUntil(
    caches.keys().then(function (adlar) {
      return Promise.all(adlar.map(function (ad) {
        if (ad !== ONBELLEK) return caches.delete(ad);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function haricMi(yol) {
  for (var i = 0; i < HARIC.length; i += 1) {
    if (yol.indexOf(HARIC[i]) !== -1) return true;
  }
  return false;
}

function statikMi(yol) {
  for (var i = 0; i < STATIK_ON_EK.length; i += 1) {
    if (yol.indexOf(STATIK_ON_EK[i]) === 0) return true;
  }
  return false;
}

/* Sorgu parametrelerinden bağımsız önbellek anahtarı: /css/style.css?v=... -> /css/style.css */
function anahtar(adres) {
  return new Request(adres.origin + adres.pathname);
}

function agaSor(istek) {
  return new Promise(function (coz, red) {
    var zaman = setTimeout(function () { red(new Error("zaman asimi")); }, AG_ZAMAN_ASIMI);
    fetch(istek).then(function (yanit) {
      clearTimeout(zaman);
      coz(yanit);
    }).catch(function (hata) {
      clearTimeout(zaman);
      red(hata);
    });
  });
}

function cevrimdisiYanit() {
  return new Response("Çevrimdışısınız.", {
    status: 503,
    headers: { "content-type": "text/plain; charset=utf-8" }
  });
}

self.addEventListener("fetch", function (olay) {
  var istek = olay.request;
  if (istek.method !== "GET") return;

  var adres;
  try { adres = new URL(istek.url); } catch (e) { return; }
  if (adres.origin !== self.location.origin) return;
  if (haricMi(adres.pathname)) return;
  if (istek.headers.has("range")) return;

  var gezinme = istek.mode === "navigate" || (istek.headers.get("accept") || "").indexOf("text/html") !== -1;

  if (gezinme) {
    /* Network-First: çevrimiçiyken her zaman güncel HTML; çevrimdışıysa önbellek. */
    olay.respondWith(
      agaSor(istek).then(function (yanit) {
        if (yanit && yanit.ok) {
          var kopya = yanit.clone();
          caches.open(ONBELLEK).then(function (c) { c.put(istek, kopya); });
        }
        return yanit;
      }).catch(function () {
        return caches.match(istek, { ignoreSearch: true }).then(function (kayit) {
          if (kayit) return kayit;
          return caches.match("/index.html").then(function (ana) {
            return ana || cevrimdisiYanit();
          });
        });
      })
    );
    return;
  }

  if (statikMi(adres.pathname)) {
    /* Cache-First: statik varlıklar önbellekten; yoksa ağdan alınıp saklanır. */
    olay.respondWith(
      caches.match(anahtar(adres), { ignoreSearch: true }).then(function (kayit) {
        if (kayit) return kayit;
        return fetch(istek).then(function (yanit) {
          if (yanit && yanit.ok && yanit.type === "basic") {
            var kopya = yanit.clone();
            caches.open(ONBELLEK).then(function (c) { c.put(anahtar(adres), kopya); });
          }
          return yanit;
        }).catch(function () {
          return cevrimdisiYanit();
        });
      })
    );
  }
});
