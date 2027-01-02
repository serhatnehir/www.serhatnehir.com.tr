/* ==========================================================================
   Serhat Nehir — Uygulama İçi Satın Alma (IAP) katmanı
   - Yalnızca mobil uygulamada (Capacitor native) çalışır; web sitesinde satın alma
     seçenekleri gösterilmez/gösterilmez ve dış mağaza bağlantılarına dokunulmaz.
   - Motor: capacitor-plugin-cdv-purchase (Google Play Billing / Apple StoreKit 2),
     yalnızca native ortamda /js/cdv-purchase.js olarak dinamik yüklenir.
   - Ürünler: kitap_<slug> (non-consumable, tek seferlik) + tum_kitaplar_yillik
     (auto-renewable yıllık abonelik, KDV dahil 5.999,99 TL).
   - Yetki cihazda (localStorage "sn-satin-alimlar") tutulur; mağaza makbuzları
     cihazdan okunur ("Satın Alımları Geri Yükle").
   ========================================================================== */
(function () {
  "use strict";

  var PREFIX = "kitap_";
  var SUB_ID = "tum_kitaplar_yillik";
  var DEPO_ANAHTAR = "sn-satin-alimlar";
  var FIYAT_URL = "/kitaplik/ortak/fiyatlar.json";
  var SCRIPT_URL = "/js/cdv-purchase.js";

  function nativeMi() {
    try {
      return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" &&
        window.Capacitor.isNativePlatform());
    } catch (e) { return false; }
  }
  function platformBul() {
    try {
      if (window.Capacitor && typeof window.Capacitor.getPlatform === "function") {
        return window.Capacitor.getPlatform();
      }
    } catch (e) { /* yoksay */ }
    return "web";
  }

  var NATIVE = nativeMi();
  var PLATFORM = platformBul();
  var store = null;
  var cdv = null;
  var hazirCozum = null;
  var hazirPromise = null;
  var mesgul = false;
  var fiyatlar = { kitaplar: {}, tumKitaplar: { fiyat: 5999.99, ad: "Tüm Kitaplar Yıllık Erişim" } };
  var magazaFiyatlari = {};
  var yetki = { kitaplar: {}, tum: false, bitis: null };

  function tlYaz(n) {
    try {
      return "₺" + Number(n).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    } catch (e) { return "₺" + n; }
  }

  function urunId(slug) { return PREFIX + slug; }
  function slugCoz(id) {
    if (!id || id.indexOf(PREFIX) !== 0) return null;
    return id.slice(PREFIX.length);
  }

  function depoOku() {
    try {
      var v = JSON.parse(localStorage.getItem(DEPO_ANAHTAR) || "null");
      if (v && typeof v === "object") {
        yetki = {
          kitaplar: (v.kitaplar && typeof v.kitaplar === "object") ? v.kitaplar : {},
          tum: !!v.tum,
          bitis: v.bitis || null
        };
      }
    } catch (e) { /* yoksay */ }
  }
  function depoYaz() {
    try { localStorage.setItem(DEPO_ANAHTAR, JSON.stringify(yetki)); } catch (e) { /* yoksay */ }
  }

  function fiyatYukle() {
    if (window.__SN_FIYATLAR && window.__SN_FIYATLAR.kitaplar) {
      fiyatlar = window.__SN_FIYATLAR;
      return Promise.resolve(fiyatlar);
    }
    return fetch(FIYAT_URL, { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (v && v.kitaplar) { fiyatlar = v; window.__SN_FIYATLAR = v; }
        return fiyatlar;
      })
      .catch(function () { return fiyatlar; });
  }

  /* ---------- Yetki hesaplama ---------- */
  function yetkiHesapla() {
    var yeni = { kitaplar: {}, tum: false, bitis: null };
    if (!store) { yetki = yeni; depoYaz(); return; }
    var receipts = [];
    try { receipts = store.localReceipts || []; } catch (e) { receipts = []; }
    receipts.forEach(function (r) {
      var txs = (r && r.transactions) || [];
      txs.forEach(function (tx) {
        if (!tx || tx.isPending || tx.isConsumed) return;
        var urunler = tx.products || [];
        urunler.forEach(function (p) {
          var id = p && p.id;
          if (!id) return;
          if (id === SUB_ID) {
            var bitis = tx.expirationDate ? new Date(tx.expirationDate) : null;
            if (!bitis || bitis.getTime() > Date.now()) {
              yeni.tum = true;
              if (bitis && (!yeni.bitis || bitis > new Date(yeni.bitis))) yeni.bitis = bitis.toISOString();
            }
          } else {
            var slug = slugCoz(id);
            if (slug) yeni.kitaplar[slug] = true;
          }
        });
      });
    });
    // Plugin'in kendi sahiplik kontrolü (silinmiş/eski kayıtları da kapsar)
    try {
      if (store.owned && store.owned(SUB_ID)) {
        if (!yeni.tum) { yeni.tum = true; }
      }
      Object.keys(fiyatlar.kitaplar || {}).forEach(function (slug) {
        if (!yeni.kitaplar[slug] && store.owned && store.owned(urunId(slug))) yeni.kitaplar[slug] = true;
      });
    } catch (e) { /* yoksay */ }
    // Abonelik süresi dolmuşsa ve başka kanıt yoksa kapat
    if (yeni.tum && yeni.bitis && new Date(yeni.bitis).getTime() <= Date.now()) {
      yeni.tum = false; yeni.bitis = null;
    }
    // Çevrimdışı / makbuz henüz yüklenmemişken cihazdaki önceki yetkiyi koru (birleşim).
    Object.keys(yetki.kitaplar || {}).forEach(function (s) { if (yetki.kitaplar[s]) yeni.kitaplar[s] = true; });
    if (yetki.tum && (!yetki.bitis || new Date(yetki.bitis).getTime() > Date.now())) {
      yeni.tum = true;
      if (yetki.bitis && (!yeni.bitis || new Date(yetki.bitis) > new Date(yeni.bitis))) yeni.bitis = yetki.bitis;
    }
    yetki = yeni;
    depoYaz();
  }

  function bildir() {
    try {
      document.dispatchEvent(new CustomEvent("sn-satis-degisim", { detail: durum() }));
    } catch (e) { /* yoksay */ }
    uiGuncelle();
  }

  /* ---------- UI ---------- */
  function stilEkle() {
    if (document.getElementById("sn-satis-stil")) return;
    var s = document.createElement("style");
    s.id = "sn-satis-stil";
    s.textContent = [
      ".sn-tum-kitaplar{max-width:1180px;margin:0 auto 1.25rem;padding:1rem 1.15rem;border:1px solid color-mix(in srgb,var(--renk-vurgu,#6689ff) 35%,transparent);border-radius:14px;background:var(--renk-vurgu-acik,#f1f4ff);display:flex;gap:.9rem;align-items:center;justify-content:space-between;flex-wrap:wrap}",
      ".sn-tum-kitaplar h3{margin:0 0 .25rem;font-size:1.05rem}",
      ".sn-tum-kitaplar p{margin:0;font-size:.86rem;color:var(--renk-metin-soluk,#5b6472);line-height:1.5}",
      ".sn-tum-kitaplar .sn-aksiyon{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center}",
      ".sn-buton{font:inherit;font-weight:600;font-size:.86rem;border-radius:9px;padding:.55rem .95rem;border:1px solid var(--renk-vurgu,#6689ff);background:var(--renk-vurgu,#6689ff);color:#fff;cursor:pointer;min-height:40px}",
      ".sn-buton:hover{filter:brightness(.95)}",
      ".sn-buton.ikincil{background:transparent;color:var(--renk-vurgu-koyu,#4d74f6)}",
      ".sn-buton:disabled{opacity:.6;cursor:wait}",
      ".sn-link-buton{font:inherit;font-weight:500;font-size:.82rem;border:0;background:none;color:var(--renk-vurgu-koyu,#4d74f6);text-decoration:underline;cursor:pointer;padding:0;margin:0 0 .2rem}",
      ".sn-link-buton:hover{text-decoration-thickness:2px}",
      ".sn-kart-satin-satir{position:relative;z-index:3;display:flex;justify-content:center;margin:-.35rem 0 .75rem;padding:0 .4rem}",
      ".sn-kart-satin-satir .sn-link-buton{border:1px solid var(--renk-vurgu,#6689ff);border-radius:8px;padding:.32rem .6rem;background:var(--renk-vurgu-acik,#f1f4ff);text-decoration:none;font-size:.76rem;line-height:1.2;min-height:32px;display:inline-flex;align-items:center;gap:.25rem}",
      ".sn-satis-toast{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translateX(-50%) translateY(18px);opacity:0;background:#0f172a;color:#fff;padding:.6rem .95rem;border-radius:10px;font-size:.82rem;line-height:1.45;max-width:calc(100vw - 28px);text-align:center;z-index:100000;transition:.25s;pointer-events:none;box-shadow:0 12px 30px rgba(0,0,0,.28)}",
      ".sn-satis-toast.acik{opacity:1;transform:translateX(-50%) translateY(0)}",
      ".sn-sahip-rozet{display:inline-block;background:#dcfce7;color:#166534;border-radius:999px;padding:.2rem .65rem;font-size:.75rem;font-weight:700;margin-left:.4rem}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function toast(mesaj, sure) {
    if (!document.body) return;
    var t = document.getElementById("sn-satis-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "sn-satis-toast";
      t.className = "sn-satis-toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = mesaj;
    t.classList.add("acik");
    clearTimeout(toast._z);
    toast._z = setTimeout(function () { t.classList.remove("acik"); }, sure || 3200);
  }

  function tumFiyat() {
    if (magazaFiyatlari[SUB_ID]) return magazaFiyatlari[SUB_ID];
    var f = (fiyatlar.tumKitaplar && fiyatlar.tumKitaplar.fiyat) || 5999.99;
    return tlYaz(f);
  }

  function tumPanelKur() {
    var kap = document.getElementById("tum-kitaplar-satin");
    if (!kap || !NATIVE) return;
    stilEkle();
    kap.hidden = false;
    if (yetki.tum) {
      var bitisYazi = yetki.bitis ? (" Erişim bitişi: " + new Date(yetki.bitis).toLocaleDateString("tr-TR") + ".") : "";
      kap.innerHTML =
        '<div><h3>Tüm Kitaplar — Yıllık Erişim aktif <span class="sn-sahip-rozet">Açık</span></h3>' +
        '<p>73 kitabın tamamı (37 Türkçe + 36 İngilizce) süreniz boyunca açık.' + bitisYazi + '</p></div>' +
        '<div class="sn-aksiyon">' +
        '<button type="button" class="sn-buton ikincil" data-sn-geri-yukle="1">Satın Alımları Geri Yükle</button>' +
        '</div>';
    } else {
      kap.innerHTML =
        '<div><h3>Tüm Kitaplar — Yıllık Erişim</h3>' +
        '<p>73 kitabın tamamına (37 Türkçe + 36 İngilizce) 1 yıl boyunca erişin. Tek seferlik kitap alımı da yapabilirsiniz. Abonelik otomatik yenilenir; mağaza hesabınızdan yönetilir.</p></div>' +
        '<div class="sn-aksiyon">' +
        '<button type="button" class="sn-buton" data-sn-tum-al="1">Yıllık Abone Ol · ' + tumFiyat() + '</button>' +
        '<button type="button" class="sn-buton ikincil" data-sn-geri-yukle="1">Satın Alımları Geri Yükle</button>' +
        '</div>';
    }
  }

  function gridDiliIngilizceMi(el) {
    return !!(el && el.closest && el.closest("#kitap-izgara-en"));
  }

  function kartButonDurumu() {
    document.querySelectorAll("button[data-sn-satin-al][data-sn-grid]").forEach(function (b) {
      var slug = b.getAttribute("data-sn-satin-al");
      var en = gridDiliIngilizceMi(b);
      if (sahipMi(slug)) {
        if (b.getAttribute("data-sn-sahip") !== "1") {
          b.setAttribute("data-sn-sahip", "1");
          b.classList.add("sahip");
          b.textContent = en ? "Unlocked ✓" : "Tamamı Açık ✓";
        }
      } else if (b.getAttribute("data-sn-sahip") === "1") {
        b.removeAttribute("data-sn-sahip");
        b.classList.remove("sahip");
        b.textContent = (en ? "Buy" : "Satın Al") + " · " + fiyatMetni(slug);
      }
    });
  }

  function kartButonlariniCevir() {
    if (!NATIVE) return;
    // Ana sayfa / kitaplar bölümü: "Satın Al" / "Buy" dış mağaza linklerini uygulama içi satın alma düğmesine çevir.
    document.querySelectorAll("a[data-kitap-slug][href*='play.google.com/store/books']").forEach(function (a) {
      if (a.getAttribute("data-sn-cevrildi") === "1") return;
      var slug = a.getAttribute("data-kitap-slug");
      var en = gridDiliIngilizceMi(a) || (a.textContent || "").trim().toLowerCase() === "buy";
      var b = document.createElement("button");
      b.type = "button";
      b.className = (a.className || "sn-link-buton");
      if (b.className.indexOf("sn-link-buton") === -1) b.className += " sn-link-buton";
      b.setAttribute("data-sn-satin-al", slug);
      b.setAttribute("data-sn-cevrildi", "1");
      b.setAttribute("data-sn-grid", "1");
      b.textContent = (en ? "Buy" : "Satın Al") + " · " + fiyatMetni(slug);
      a.replaceWith(b);
    });
    kartButonDurumu();
    // Kitap sayfalarında dış mağaza düğmelerini uygulama içi satın alma ile değiştir.
    var sayfaSlug = kitapSlugBul();
    if (sayfaSlug) {
      document.querySelectorAll("a[href*='play.google.com/store/books/details']").forEach(function (a) {
        if (a.getAttribute("data-sn-cevrildi") === "1") return;
        var b = document.createElement("button");
        b.type = "button";
        b.className = (a.className || "buton") + " buton--birincil";
        b.setAttribute("data-sn-satin-al", sayfaSlug);
        b.setAttribute("data-sn-cevrildi", "1");
        b.textContent = "Kitabı Satın Al · " + fiyatMetni(sayfaSlug);
        a.replaceWith(b);
      });
      var grup = document.getElementById("magaza-grubu");
      if (grup) { grup.hidden = true; grup.style.display = "none"; }
    }
  }

  function kitapSlugBul() {
    var K = window.__SN_KITAPLAR || null;
    var P = location.pathname.split("/").filter(Boolean);
    if (K) {
      for (var i = 0; i < P.length; i += 1) {
        if (Object.prototype.hasOwnProperty.call(K, P[i])) return P[i];
      }
    }
    for (var j = P.length - 1; j >= 0; j -= 1) {
      if (fiyatlar.kitaplar && Object.prototype.hasOwnProperty.call(fiyatlar.kitaplar, P[j])) return P[j];
    }
    return null;
  }

  function uiGuncelle() {
    if (!NATIVE) return;
    tumPanelKur();
    kartButonlariniCevir();
  }

  function fiyatMetni(slug) {
    if (magazaFiyatlari[urunId(slug)]) return magazaFiyatlari[urunId(slug)];
    var f = fiyatlar.kitaplar && fiyatlar.kitaplar[slug];
    return tlYaz(typeof f === "number" ? f : 500);
  }

  function durum() {
    return {
      native: NATIVE,
      platform: PLATFORM,
      kitaplar: Object.keys(yetki.kitaplar),
      tum: !!yetki.tum,
      bitis: yetki.bitis
    };
  }

  function sahipMi(slug) {
    if (!NATIVE) return false;
    return !!(yetki.tum || yetki.kitaplar[slug]);
  }

  /* ---------- Motor (Capacitor native) ---------- */
  function scriptYukle() {
    return new Promise(function (coz, red) {
      if (window.SN_CDV_PURCHASE || window.CdvPurchase) { coz(); return; }
      var s = document.createElement("script");
      s.src = SCRIPT_URL;
      s.async = true;
      s.onload = function () { coz(); };
      s.onerror = function () { red(new Error("Satın alma motoru yüklenemedi")); };
      document.head.appendChild(s);
    });
  }

  function magazaPlatformu() {
    if (!cdv) return null;
    return PLATFORM === "ios" ? cdv.Platform.APPLE_APPSTORE : cdv.Platform.GOOGLE_PLAY;
  }

  function hazirOl() {
    if (!NATIVE) {
      if (!hazirPromise) hazirPromise = fiyatYukle().then(function () { return durum(); });
      return hazirPromise;
    }
    if (hazirPromise) return hazirPromise;
    hazirPromise = fiyatYukle()
      .then(function () { return scriptYukle(); })
      .then(function () {
        cdv = window.SN_CDV_PURCHASE || (window.CdvPurchase ? {
          store: window.CdvPurchase.store,
          ProductType: window.CdvPurchase.ProductType,
          Platform: window.CdvPurchase.Platform,
          ErrorCode: window.CdvPurchase.ErrorCode,
          LogLevel: window.CdvPurchase.LogLevel
        } : null);
        if (!cdv || !cdv.store) throw new Error("CdvPurchase motoru bulunamadı");
        store = cdv.store;
        try { store.verbosity = cdv.LogLevel.WARNING; } catch (e) { /* yoksay */ }
        var plat = magazaPlatformu();
        var kayit = [];
        Object.keys(fiyatlar.kitaplar || {}).forEach(function (slug) {
          kayit.push({ id: urunId(slug), platform: plat, type: cdv.ProductType.NON_CONSUMABLE });
        });
        kayit.push({ id: SUB_ID, platform: plat, type: cdv.ProductType.PAID_SUBSCRIPTION, group: "tum_kitaplar" });
        store.register(kayit);
        store.when()
          .productUpdated(function (p) {
            try {
              var offer = p && p.offers && p.offers[0];
              var phase = offer && offer.pricingPhases && offer.pricingPhases[0];
              if (phase && phase.price) { magazaFiyatlari[p.id] = phase.price; }
              uiGuncelle();
            } catch (e) { /* yoksay */ }
          })
          .approved(function (tx) {
            yetkiHesapla();
            try { if (!tx.isAcknowledged && typeof tx.finish === "function") tx.finish(); } catch (e) { /* yoksay */ }
            bildir();
            toast("Satın alma tamamlandı. İçerik açıldı.", 3200);
          })
          .receiptUpdated(function () {
            yetkiHesapla();
            bildir();
          });
        store.error(function (err) {
          if (!err) return;
          try {
            if (err.code === cdv.ErrorCode.PAYMENT_CANCELLED) return;
          } catch (e) { /* yoksay */ }
          toast("Satın alma hatası: " + (err.message || "bilinmeyen hata"), 4200);
        });
        return store.initialize().then(function (hatalar) {
          if (hatalar && hatalar.length) {
            try { console.warn("IAP başlatma uyarısı:", hatalar[0] && hatalar[0].message); } catch (e) {}
          }
          yetkiHesapla();
          bildir();
          return durum();
        });
      })
      .catch(function (hata) {
        try { console.warn("IAP hazır değil:", hata && hata.message); } catch (e) {}
        toast("Satın alma hizmeti şu anda kullanılamıyor.", 3500);
        return durum();
      });
    return hazirPromise;
  }

  function urunBul(id) {
    if (!store) return null;
    try {
      var p = store.get ? store.get(id) : null;
      if (p) return p;
    } catch (e) { /* yoksay */ }
    var liste = (store.products || []);
    for (var i = 0; i < liste.length; i += 1) if (liste[i].id === id) return liste[i];
    return null;
  }

  function teklifBul(product, abonelikMi) {
    if (!product || !product.offers || !product.offers.length) return null;
    var uygun = product.offers.filter(function (o) { return !o.canPurchase ? false : true; });
    if (!uygun.length) uygun = product.offers;
    if (abonelikMi) {
      // Mağaza promosyonu olmayan temel teklifi tercih et (id: urun@tabanplan)
      var temel = uygun.find(function (o) { return /^[^@]+@[^@]+$/.test(o.id || ""); });
      if (temel) return temel;
    }
    return uygun[0];
  }

  function kilitliCalistir(gorev) {
    if (mesgul) return Promise.resolve(undefined);
    mesgul = true;
    document.querySelectorAll("[data-sn-satin-al],[data-sn-tum-al],[data-sn-geri-yukle]").forEach(function (b) {
      try { b.disabled = true; } catch (e) {}
    });
    return Promise.resolve().then(gorev).catch(function (e) {
      toast("İşlem tamamlanamadı: " + (e && e.message ? e.message : "bilinmeyen hata"), 3800);
    }).then(function (r) {
      mesgul = false;
      document.querySelectorAll("[data-sn-satin-al],[data-sn-tum-al],[data-sn-geri-yukle]").forEach(function (b) {
        try { b.disabled = false; } catch (e) {}
      });
      return r;
    });
  }

  function satinAl(slug) {
    if (!NATIVE) { toast("Satın alma yalnızca mobil uygulamada kullanılabilir.", 3000); return Promise.resolve(); }
    if (sahipMi(slug)) { toast("Bu kitaba zaten sahipsiniz.", 2500); return Promise.resolve(); }
    return kilitliCalistir(function () {
      return hazirOl().then(function () {
        var id = urunId(slug);
        var p = urunBul(id);
        var offer = teklifBul(p, false);
        if (!offer) { toast("Bu kitap mağazada bulunamadı. Lütfen daha sonra tekrar deneyin.", 3800); return; }
        toast("Mağaza ödeme ekranı açılıyor…", 2000);
        return store.order(offer).then(function (hata) {
          if (hata) {
            try { if (cdv && hata.code === cdv.ErrorCode.PAYMENT_CANCELLED) return; } catch (e) {}
            toast("Satın alma tamamlanamadı: " + (hata.message || ""), 4200);
          }
        });
      });
    });
  }

  function tumunuAl() {
    if (!NATIVE) { toast("Satın alma yalnızca mobil uygulamada kullanılabilir.", 3000); return Promise.resolve(); }
    if (yetki.tum) { toast("Tüm kitaplar erişiminiz zaten açık.", 2500); return Promise.resolve(); }
    return kilitliCalistir(function () {
      return hazirOl().then(function () {
        var p = urunBul(SUB_ID);
        var offer = teklifBul(p, true);
        if (!offer) { toast("Abonelik ürünü mağazada bulunamadı. Lütfen daha sonra tekrar deneyin.", 3800); return; }
        toast("Mağaza ödeme ekranı açılıyor…", 2000);
        return store.order(offer).then(function (hata) {
          if (hata) {
            try { if (cdv && hata.code === cdv.ErrorCode.PAYMENT_CANCELLED) return; } catch (e) {}
            toast("Abonelik başlatılamadı: " + (hata.message || ""), 4200);
          }
        });
      });
    });
  }

  function geriYukle() {
    if (!NATIVE) { toast("Geri yükleme yalnızca mobil uygulamada kullanılabilir.", 3000); return Promise.resolve(); }
    return kilitliCalistir(function () {
      return hazirOl().then(function () {
        if (!store) return;
        toast("Satın alımlar denetleniyor…", 2000);
        return store.restorePurchases().then(function () {
          yetkiHesapla();
          bildir();
          var adet = Object.keys(yetki.kitaplar).length + (yetki.tum ? 1 : 0);
          toast(adet ? "Satın alımlar geri yüklendi." : "Bu hesapta geri yüklenecek satın alım bulunamadı.", 3200);
        });
      });
    });
  }

  /* ---------- Olaylar ---------- */
  function tikla(olay) {
    var hedef = olay.target && olay.target.closest ? olay.target.closest("[data-sn-satin-al],[data-sn-tum-al],[data-sn-geri-yukle]") : null;
    if (!hedef) return;
    olay.preventDefault();
    if (hedef.hasAttribute("data-sn-satin-al")) {
      if (hedef.getAttribute("data-sn-grid") === "1" && hedef.getAttribute("data-sn-sahip") === "1") {
        var slug = hedef.getAttribute("data-sn-satin-al");
        location.href = (gridDiliIngilizceMi(hedef) ? "kitaplik/en/" : "kitaplik/") + slug + "/index.html";
        return;
      }
      satinAl(hedef.getAttribute("data-sn-satin-al"));
    }
    else if (hedef.hasAttribute("data-sn-tum-al")) tumunuAl();
    else if (hedef.hasAttribute("data-sn-geri-yukle")) geriYukle();
  }

  depoOku();
  document.addEventListener("click", tikla);

  function baslat() {
    if (!NATIVE) {
      fiyatYukle();
      return;
    }
    stilEkle();
    uiGuncelle();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { uiGuncelle(); hazirOl(); });
    } else {
      hazirOl();
    }
  }
  baslat();

  window.SN_SATIS = {
    native: NATIVE,
    platform: PLATFORM,
    hazir: hazirOl,
    sahipMi: sahipMi,
    tumErisim: function () { return NATIVE && !!yetki.tum; },
    fiyatMetni: fiyatMetni,
    tumFiyatMetni: tumFiyat,
    satinAl: satinAl,
    tumunuAl: tumunuAl,
    geriYukle: geriYukle,
    durum: durum
  };
})();
