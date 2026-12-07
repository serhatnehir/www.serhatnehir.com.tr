/* ==========================================================================
   Serhat Nehir Kitapları — portal: sıralama, sürükle-bırak, künye, arama
   ========================================================================== */
(function () {
  "use strict";

  var ANAHTAR_SIRA = "snk-sira";
  var ANAHTAR_KUNYE = "snk-kunye";
  var ANAHTAR_DUZEN = "snk-duzen";
  var ANAHTAR_SIRALAMA = "snk-siralama";

  function oku(anahtar, varsayilan) {
    try {
      var ham = localStorage.getItem(anahtar);
      return ham ? JSON.parse(ham) : varsayilan;
    } catch (e) {
      return varsayilan;
    }
  }

  function yaz(anahtar, deger) {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger));
    } catch (e) {
      /* kota dolu olabilir; sessizce geç */
    }
  }

  function kartlar() {
    return Array.prototype.slice.call(document.querySelectorAll(".kitap-kart"));
  }

  function izgara() {
    return document.getElementById("kitap-listesi");
  }

  function trKarsilastir(a, b) {
    return a.localeCompare(b, "tr", { sensitivity: "base" });
  }

  /* "2026", "03.2026", "12.03.2026", "2026-03-12" gibi değerleri
     karşılaştırılabilir bir sayıya çevirir: YYYYAAGG. */
  function tarihDegeri(metin) {
    var s = (metin || "").trim();
    if (!s) {
      return 0;
    }
    var yil = 0, ay = 0, gun = 0;
    var m;

    if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/))) {
      yil = +m[1]; ay = +m[2]; gun = +m[3];
    } else if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))) {
      gun = +m[1]; ay = +m[2]; yil = +m[3];
    } else if ((m = s.match(/^(\d{1,2})[-/.](\d{4})$/))) {
      ay = +m[1]; yil = +m[2];
    } else if ((m = s.match(/^(\d{4})$/))) {
      yil = +m[1];
    } else {
      var t = Date.parse(s);
      if (!isNaN(t)) {
        var d = new Date(t);
        yil = d.getFullYear(); ay = d.getMonth() + 1; gun = d.getDate();
      }
    }
    return yil * 10000 + ay * 100 + gun;
  }

  function tarihYaz(metin) {
    var s = (metin || "").trim();
    if (!s) { return "—"; }
    var v = tarihDegeri(s);
    if (!v) { return s; }
    var yil = Math.floor(v / 10000);
    var ay = Math.floor((v % 10000) / 100);
    var gun = v % 100;
    if (!ay) { return String(yil); }
    if (!gun) { return ay + "." + yil; }
    return (gun < 10 ? "0" + gun : gun) + "." + (ay < 10 ? "0" + ay : ay) + "." + yil;
  }

  /* ---------------- Sıralama ---------------- */
  function siraUygula() {
    var sira = oku(ANAHTAR_SIRA, []);
    if (!sira.length) {
      return;
    }
    var hedef = izgara();
    if (!hedef) {
      return;
    }
    kartlar().sort(function (a, b) {
      var ai = sira.indexOf(a.getAttribute("data-slug"));
      var bi = sira.indexOf(b.getAttribute("data-slug"));
      if (ai === -1) { ai = 9999; }
      if (bi === -1) { bi = 9999; }
      return ai - bi;
    }).forEach(function (k) { hedef.appendChild(k); });
  }

  function siraKaydet() {
    yaz(ANAHTAR_SIRA, kartlar().map(function (k) {
      return k.getAttribute("data-slug");
    }));
  }

  function sirala(mod) {
    var hedef = izgara();
    if (!hedef) {
      return;
    }
    hedef.setAttribute("data-siralama", mod);
    var liste = kartlar();

    if (mod === "varsayilan") {
      hedef.removeAttribute("data-siralama");
      siraUygula();
      return;
    }

    var ad = function (k) { return k.getAttribute("data-kitap") || ""; };
    var kat = function (k) { return k.getAttribute("data-kategori") || ""; };
    var yil = function (k) { return tarihDegeri(k.getAttribute("data-yayim")); };

    liste.sort(function (a, b) {
      if (mod === "ad") { return trKarsilastir(ad(a), ad(b)); }
      if (mod === "ad-tersten") { return trKarsilastir(ad(b), ad(a)); }
      if (mod === "kategori") {
        var kf = trKarsilastir(kat(a), kat(b));
        return kf !== 0 ? kf : trKarsilastir(ad(a), ad(b));
      }
      if (mod === "yayim") {
        return yil(b) - yil(a) || trKarsilastir(ad(a), ad(b));
      }
      if (mod === "yayim-eski") {
        return yil(a) - yil(b) || trKarsilastir(ad(a), ad(b));
      }
      return 0;
    });
    liste.forEach(function (k) { hedef.appendChild(k); });
  }

  function sayacYenile() {
    var el = document.getElementById("portal-sayac");
    if (!el) {
      return;
    }
    var toplam = kartlar().length;
    var hazir = kartlar().filter(function (k) {
      return !k.classList.contains("kitap-kart--pasif");
    }).length;
    el.textContent = hazir + " kitap yayında · " + (toplam - hazir) + " kitap hazırlanıyor";
  }

  /* ---------------- Sürükle-bırak ---------------- */
  var suruklenen = null;

  function suruklemeKur() {
    kartlar().forEach(function (k) {
      k.setAttribute("draggable", "false");
      if (!k.dataset.suruklemeBagli) {
        k.dataset.suruklemeBagli = "1";

        k.addEventListener("dragstart", function (e) {
          if (!document.body.classList.contains("duzenleme")) {
            e.preventDefault();
            return;
          }
          suruklenen = k;
          k.classList.add("surukleniyor");
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = "move";
            try { e.dataTransfer.setData("text/plain", k.getAttribute("data-slug")); } catch (err) {}
          }
        });

        k.addEventListener("dragend", function () {
          k.classList.remove("surukleniyor");
          kartlar().forEach(function (x) { x.classList.remove("surukleme-hedef"); });
          suruklenen = null;
        });

        k.addEventListener("dragover", function (e) {
          if (!suruklenen || suruklenen === k) {
            return;
          }
          e.preventDefault();
          if (e.dataTransfer) { e.dataTransfer.dropEffect = "move"; }
          kartlar().forEach(function (x) {
            if (x !== k) { x.classList.remove("surukleme-hedef"); }
          });
          k.classList.add("surukleme-hedef");
        });

        k.addEventListener("dragleave", function () {
          k.classList.remove("surukleme-hedef");
        });

        k.addEventListener("drop", function (e) {
          if (!suruklenen || suruklenen === k) {
            return;
          }
          e.preventDefault();
          k.classList.remove("surukleme-hedef");

          var kutu = k.getBoundingClientRect();
          var sonra = (e.clientX - kutu.left) > kutu.width / 2;
          var hedef = izgara();
          hedef.setAttribute("data-siralama", "varsayilan");
          hedef.removeAttribute("data-siralama");
          if (sonra) {
            hedef.insertBefore(suruklenen, k.nextSibling);
          } else {
            hedef.insertBefore(suruklenen, k);
          }
          var sec = document.getElementById("siralama-sec");
          if (sec) { sec.value = "varsayilan"; }
          siraKaydet();
          ayarListesiKur();
        });
      }
    });
  }

  function suruklemeModu(acik) {
    kartlar().forEach(function (k) {
      k.setAttribute("draggable", acik ? "true" : "false");
    });
    var hedef = izgara();
    if (hedef) {
      hedef.classList.toggle("suruklenebilir", acik);
    }
  }

  /* ---------------- Ayar listesi (sürükle-bırak + oklar) ---------------- */
  var suruklenenLi = null;

  function ayarListesiKur() {
    var liste = document.getElementById("ayar-liste");
    if (!liste) {
      return;
    }
    liste.innerHTML = "";
    kartlar().forEach(function (k, i) {
      var li = document.createElement("li");
      li.setAttribute("data-slug", k.getAttribute("data-slug"));
      li.setAttribute("draggable", "true");
      li.className = "ayar-satir";
      var ad = k.querySelector("h2").textContent;
      li.innerHTML = '<span class="ayar-tut" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">' +
        '<circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/>' +
        '<circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/>' +
        '<circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/>' +
        '</svg></span>' +
        '<span class="ayar-ad"></span>' +
        '<span class="ayar-oklar">' +
        '<button type="button" data-yon="yukari" aria-label="Yukarı taşı">&#9650;</button>' +
        '<button type="button" data-yon="asagi" aria-label="Aşağı taşı">&#9660;</button>' +
        '</span>';
      li.querySelector(".ayar-ad").textContent = (i + 1) + ". " + ad;

      li.addEventListener("dragstart", function (e) {
        suruklenenLi = li;
        li.classList.add("surukleniyor");
        try {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", li.getAttribute("data-slug"));
        } catch (h) { /* bazı tarayıcılar kısıtlar */ }
      });

      li.addEventListener("dragend", function () {
        li.classList.remove("surukleniyor");
        suruklenenLi = null;
        liste.querySelectorAll(".birakma-hedefi").forEach(function (x) {
          x.classList.remove("birakma-hedefi");
        });
      });

      li.addEventListener("dragover", function (e) {
        e.preventDefault();
        if (e.dataTransfer) {
          e.dataTransfer.dropEffect = "move";
        }
        if (!suruklenenLi || suruklenenLi === li) {
          return;
        }
        liste.querySelectorAll(".birakma-hedefi").forEach(function (x) {
          x.classList.remove("birakma-hedefi");
        });
        li.classList.add("birakma-hedefi");
      });

      li.addEventListener("dragleave", function () {
        li.classList.remove("birakma-hedefi");
      });

      li.addEventListener("drop", function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!suruklenenLi || suruklenenLi === li) {
          return;
        }
        var kutu = li.getBoundingClientRect();
        var altYari = e.clientY > kutu.top + kutu.height / 2;

        if (altYari) {
          li.parentNode.insertBefore(suruklenenLi, li.nextSibling);
        } else {
          li.parentNode.insertBefore(suruklenenLi, li);
        }

        var slug = suruklenenLi.getAttribute("data-slug");
        var hedefSlug = li.getAttribute("data-slug");
        kartTasi(slug, hedefSlug, altYari);

        siraKaydet();
        ayarListesiKur();
      });

      liste.appendChild(li);
    });
  }

  /* Kart ızgarasında yeniden sıralama */
  function kartTasi(slug, hedefSlug, sonra) {
    var hepsi = kartlar();
    var a = hepsi.find(function (k) { return k.getAttribute("data-slug") === slug; });
    var b = hepsi.find(function (k) { return k.getAttribute("data-slug") === hedefSlug; });
    if (!a || !b || a === b) {
      return;
    }
    if (sonra) {
      b.parentNode.insertBefore(a, b.nextSibling);
    } else {
      b.parentNode.insertBefore(a, b);
    }
  }

  function tasi(slug, yon) {
    var hepsi = kartlar();
    var i = hepsi.findIndex(function (k) {
      return k.getAttribute("data-slug") === slug;
    });
    if (i === -1) {
      return;
    }
    var hedef = yon === "yukari" ? i - 1 : i + 1;
    if (hedef < 0 || hedef >= hepsi.length) {
      return;
    }
    var a = hepsi[i];
    var b = hepsi[hedef];
    if (yon === "yukari") {
      b.parentNode.insertBefore(a, b);
    } else {
      b.parentNode.insertBefore(b, a);
    }
    siraKaydet();
    ayarListesiKur();
  }

  /* ---------------- Künye ---------------- */
  function kunyeUygula() {
    var veri = oku(ANAHTAR_KUNYE, {});
    kartlar().forEach(function (k) {
      var slug = k.getAttribute("data-slug");
      var d = veri[slug];
      if (!d) {
        return;
      }
      if (d.ad) {
        k.querySelector("h2").textContent = d.ad;
        k.setAttribute("data-kitap", d.ad);
        k.setAttribute("aria-label", d.ad + (k.classList.contains("kitap-kart--pasif")
          ? " — hazırlanıyor" : " — kitabı aç"));
      }
      if (d.aciklama_uzun) { k.setAttribute("data-aciklama", d.aciklama_uzun); }
      if (d.aciklama_kisa) { k.querySelector(".kart-aciklama").textContent = d.aciklama_kisa; }
      if (d.kategori) {
        k.querySelector(".kart-kategori").textContent = d.kategori;
        k.setAttribute("data-kategori", d.kategori);
      }
      if (d.yayim) { k.setAttribute("data-yayim", d.yayim); }
      ["altbaslik", "ornek", "odak", "bicim", "surum", "dil"].forEach(function (alan) {
        if (d[alan]) { k.setAttribute("data-" + alan, d[alan]); }
      });
      var yilEtiket = k.querySelector(".kart-yayim");
      if (yilEtiket) {
        yilEtiket.textContent = tarihYaz(d.yayim || k.getAttribute("data-yayim"));
      }
    });
  }

  /* ---------------- Künye: kitap listesi ---------------- */
  function kunyeListesiKur() {
    var liste = document.getElementById("kunye-liste");
    var ara = document.getElementById("kunye-ara");
    if (!liste) {
      return;
    }
    var kuruldu = false;

    function kur() {
      liste.innerHTML = "";
      var kayitlar = kartlar().map(function (k) {
        return {
          slug: k.getAttribute("data-slug"),
          ad: k.getAttribute("data-kitap") || k.getAttribute("data-slug"),
          kategori: k.getAttribute("data-kategori") || "",
          bolum: k.getAttribute("data-bolum") || "",
        };
      });
      kayitlar.sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });

      kayitlar.forEach(function (x) {
        var li = document.createElement("li");
        li.className = "kunye-kitap";
        li.dataset.arama = (x.ad + " " + x.slug + " " + x.kategori)
          .toLocaleLowerCase("tr");

        var b = document.createElement("button");
        b.type = "button";
        b.className = "kunye-kitap__bas";

        var ad = document.createElement("span");
        ad.className = "kunye-kitap__ad";
        ad.textContent = x.ad;

        var alt = document.createElement("span");
        alt.className = "kunye-kitap__alt";
        alt.textContent = [x.kategori, x.bolum ? x.bolum + " bölüm" : ""]
          .filter(Boolean).join(" · ");

        var ok = document.createElement("span");
        ok.className = "kunye-kitap__ok";
        ok.setAttribute("aria-hidden", "true");
        ok.textContent = "✎";

        b.appendChild(ad);
        b.appendChild(alt);
        b.appendChild(ok);

        b.addEventListener("click", function () {
          document.getElementById("pencere-kunye").hidden = true;
          kunyeAc(x.slug);
        });

        li.appendChild(b);
        liste.appendChild(li);
      });

      kuruldu = true;
    }

    if (ara && !ara.dataset.bagli) {
      ara.dataset.bagli = "1";
      ara.addEventListener("input", function () {
        var q = ara.value.toLocaleLowerCase("tr").trim();
        liste.querySelectorAll(".kunye-kitap").forEach(function (li) {
          li.hidden = q && li.dataset.arama.indexOf(q) === -1;
        });
      });
    }

    if (!kuruldu) {
      kur();
    }
  }

  function kunyeListesineDon() {
    document.getElementById("kunye-panel").hidden = true;
    var p = document.getElementById("pencere-kunye");
    if (p) {
      kunyeListesiKur();
      p.hidden = false;
    }
  }

  function kunyeAc(slug) {
    var veri = oku(ANAHTAR_KUNYE, {});
    var k = document.querySelector('.kitap-kart[data-slug="' + slug + '"]');
    if (!k) {
      return;
    }
    var d = veri[slug] || {};
    document.getElementById("kunye-slug").value = slug;
    document.getElementById("kunye-baslik").textContent = "Künye — " + k.querySelector("h2").textContent;
    document.getElementById("kunye-ad").value = d.ad || k.querySelector("h2").textContent;
    document.getElementById("kunye-yazar").value = d.yazar || "Serhat Nehir";
    document.getElementById("kunye-aciklama").value =
      d.aciklama_uzun || d.aciklama || k.getAttribute("data-aciklama") ||
      k.querySelector(".kart-aciklama").textContent;
    document.getElementById("kunye-yayim").value = d.yayim || k.getAttribute("data-yayim") || "2026";
    document.getElementById("kunye-dil").value = d.dil || k.getAttribute("data-dil") || "Türkçe";
    document.getElementById("kunye-altbaslik").value =
      d.altbaslik || k.getAttribute("data-altbaslik") || "";
    document.getElementById("kunye-ornek").value = d.ornek || k.getAttribute("data-ornek") || "";
    document.getElementById("kunye-odak").value = d.odak || k.getAttribute("data-odak") || "";
    document.getElementById("kunye-bicim").value = d.bicim || k.getAttribute("data-bicim") || "";
    document.getElementById("kunye-surum").value = d.surum || k.getAttribute("data-surum") || "";
    document.getElementById("kunye-bolum").value = k.getAttribute("data-bolum") || "";
    diziListeKur(d.dizi || k.getAttribute("data-kategori") || "");
    var magaza = magazaVeri()[slug] || {};
    document.getElementById("kunye-google").value = magaza.google || "";
    document.getElementById("kunye-kobo").value = magaza.kobo || "";
    document.getElementById("kunye-apple").value = magaza.apple || "";
    document.getElementById("kunye-panel").hidden = false;
    document.getElementById("kunye-ad").focus();
  }

  /* ---------------- Dizi listesi ---------------- */
  function diziVeri() {
    var yerel = oku("snk-diziler", null);
    if (Array.isArray(yerel) && yerel.length) {
      return yerel.slice();
    }
    return (window.__diziler || []).slice();
  }

  function diziKaydet(liste) {
    yaz("snk-diziler", liste);
    window.__diziler = liste;
    diziListeKur(document.getElementById("kunye-dizi").value);
  }

  function diziListeKur(secili) {
    var sel = document.getElementById("kunye-dizi");
    if (!sel) { return; }
    var liste = diziVeri();
    sel.innerHTML = "";
    liste.forEach(function (ad) {
      var o = document.createElement("option");
      o.value = ad;
      o.textContent = ad;
      sel.appendChild(o);
    });
    if (secili) {
      var var_mi = liste.indexOf(secili) !== -1;
      if (!var_mi) {
        var o2 = document.createElement("option");
        o2.value = secili;
        o2.textContent = secili;
        sel.appendChild(o2);
      }
      sel.value = secili;
    }
  }

  function kunyeKaydet(olay) {
    olay.preventDefault();
    var slug = document.getElementById("kunye-slug").value;
    var veri = oku(ANAHTAR_KUNYE, {});
    var dizi = document.getElementById("kunye-dizi").value;
    veri[slug] = {
      ad: document.getElementById("kunye-ad").value.trim(),
      yazar: document.getElementById("kunye-yazar").value.trim(),
      aciklama_uzun: document.getElementById("kunye-aciklama").value.trim(),
      yayim: document.getElementById("kunye-yayim").value.trim(),
      dil: document.getElementById("kunye-dil").value.trim(),
      altbaslik: document.getElementById("kunye-altbaslik").value.trim(),
      ornek: document.getElementById("kunye-ornek").value.trim(),
      odak: document.getElementById("kunye-odak").value.trim(),
      bicim: document.getElementById("kunye-bicim").value.trim(),
      surum: document.getElementById("kunye-surum").value.trim(),
      dizi: dizi,
      kategori: dizi
    };
    yaz(ANAHTAR_KUNYE, veri);

    var magazaVerisi = magazaVeri();
    magazaVerisi[slug] = {
      google: document.getElementById("kunye-google").value.trim(),
      kobo: document.getElementById("kunye-kobo").value.trim(),
      apple: document.getElementById("kunye-apple").value.trim()
    };
    yaz(ANAHTAR_MAGAZA, magazaVerisi);

    document.getElementById("kunye-panel").hidden = true;
    kunyeUygula();
    ayarListesiKur();
    kunyeListesineDon();
  }

  /* ---------------- Dizi düzenleme ---------------- */
  function diziYeni() {
    var ad = window.prompt("Yeni dizi adı:");
    if (!ad) { return; }
    ad = ad.trim();
    if (!ad) { return; }
    var liste = diziVeri();
    if (liste.indexOf(ad) !== -1) {
      window.alert("Bu dizi zaten var.");
      return;
    }
    liste.push(ad);
    diziKaydet(liste);
    document.getElementById("kunye-dizi").value = ad;
  }

  function diziAdlandir() {
    var sel = document.getElementById("kunye-dizi");
    var eski = sel.value;
    if (!eski) { return; }
    var yeni = window.prompt("Dizinin yeni adı:", eski);
    if (!yeni) { return; }
    yeni = yeni.trim();
    if (!yeni || yeni === eski) { return; }
    var liste = diziVeri();
    var i = liste.indexOf(eski);
    if (i !== -1) { liste[i] = yeni; }
    diziKaydet(liste);

    // Bu diziyi kullanan kitapların künyesini de güncelle
    var kunye = oku(ANAHTAR_KUNYE, {});
    Object.keys(kunye).forEach(function (s) {
      if (kunye[s].dizi === eski || kunye[s].kategori === eski) {
        kunye[s].dizi = yeni;
        kunye[s].kategori = yeni;
      }
    });
    yaz(ANAHTAR_KUNYE, kunye);
    kunyeUygula();
    document.getElementById("kunye-dizi").value = yeni;
  }

  function diziSil() {
    var sel = document.getElementById("kunye-dizi");
    var ad = sel.value;
    if (!ad) { return; }
    if (!window.confirm("“" + ad + "” dizisi listeden silinsin mi?\nBu diziyi kullanan kitaplar dizisiz kalır.")) {
      return;
    }
    var liste = diziVeri().filter(function (x) { return x !== ad; });
    diziKaydet(liste);
    var kunye = oku(ANAHTAR_KUNYE, {});
    Object.keys(kunye).forEach(function (s) {
      if (kunye[s].dizi === ad) {
        kunye[s].dizi = "";
        kunye[s].kategori = "";
      }
    });
    yaz(ANAHTAR_KUNYE, kunye);
    kunyeUygula();
  }

  function kunyeIndir() {
    var kunye = oku(ANAHTAR_KUNYE, {});
    var magaza = magazaVeri();
    var sira = oku(ANAHTAR_SIRA, []);
    var diziler = diziVeri();

    // Ekrandaki kartlardan güncel kitaplar.json üret
    var liste = kartlar().map(function (k) {
      var slug = k.getAttribute("data-slug");
      var d = kunye[slug] || {};
      var m = magaza[slug] || {};
      return {
        slug: slug,
        ad: d.ad || k.getAttribute("data-kitap") || "",
        kategori: d.kategori || k.getAttribute("data-kategori") || "",
        aciklama: d.aciklama || (k.querySelector(".kart-aciklama") || {}).textContent || "",
        aciklama_uzun: d.aciklama_uzun || k.getAttribute("data-aciklama") || "",
        bolum: parseInt(k.getAttribute("data-bolum") || "0", 10) || 0,
        durum: k.classList.contains("kitap-kart--pasif") ? "yakinda" : "tamamlandi",
        yayim: d.yayim || k.getAttribute("data-yayim") || "",
        dil: d.dil || k.getAttribute("data-dil") || "Türkçe",
        alt_baslik: d.altbaslik || k.getAttribute("data-altbaslik") || "",
        dizi: d.dizi || k.getAttribute("data-kategori") || "",
        ornek_dilleri: d.ornek || k.getAttribute("data-ornek") || "",
        surum_odagi: d.odak || k.getAttribute("data-odak") || "",
        bicim: d.bicim || k.getAttribute("data-bicim") || "",
        surum: d.surum || k.getAttribute("data-surum") || "",
        google: m.google || "",
        kobo: m.kobo || "",
        apple: m.apple || ""
      };
    });

    var cikti = {
      marka: "Serhat Nehir Kitapları",
      yazar: "Serhat Nehir",
      yil: "2026",
      diziler: diziler,
      sira: sira,
      kitaplar: liste
    };
    var blob = new Blob([JSON.stringify(cikti, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "kitaplar.json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  /* ---------------- Arama ---------------- */
  var onbellek = {};
  var kitaplar = [];

  function kitaplariTopla() {
    return kartlar().map(function (k) {
      return {
        slug: k.getAttribute("data-slug"),
        ad: k.querySelector("h2").textContent,
        kategori: k.querySelector(".kart-kategori").textContent,
        pasif: k.classList.contains("kitap-kart--pasif")
      };
    });
  }

  function metinGetir(slug) {
    if (onbellek[slug]) {
      return Promise.resolve(onbellek[slug]);
    }
    return fetch("./" + slug + "/tam/" + slug + ".html")
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (t) {
        onbellek[slug] = t;
        return t;
      })
      .catch(function () { return ""; });
  }

  function sadele(st) {
    return st.replace(/\s+/g, " ").trim();
  }

  function ara(sorgu) {
    var durum = document.getElementById("arama-durum");
    var sonuc = document.getElementById("arama-sonuc");
    sonuc.innerHTML = "";
    if (sorgu.length < 2) {
      durum.textContent = "En az iki harf yazın.";
      return;
    }
    durum.textContent = "Kitaplar taranıyorâ€¦";
    var kucuk = sorgu.toLocaleLowerCase("tr");

    Promise.all(kitaplar.map(function (k) {
      if (k.ad.toLocaleLowerCase("tr").indexOf(kucuk) !== -1 ||
          k.kategori.toLocaleLowerCase("tr").indexOf(kucuk) !== -1) {
        return Promise.resolve({ kitap: k, ic: [] });
      }
      if (k.pasif) {
        return Promise.resolve({ kitap: k, metin: "" });
      }
      return metinGetir(k.slug).then(function (metin) {
        return { kitap: k, metin: metin };
      });
    })).then(function (liste) {
      var toplam = 0;
      liste.forEach(function (o) {
        var parcalar = [];
        if (o.metin) {
          var temiz = o.metin
            .replace(/<script[\s\S]*?<\/script>/gi, " ")
            .replace(/<style[\s\S]*?<\/style>/gi, " ")
            .replace(/<[^>]+>/g, " ");
          var duz = sadele(temiz);
          var alt = duz.toLocaleLowerCase("tr");
          var i = alt.indexOf(kucuk);
          var sayac = 0;
          while (i !== -1 && sayac < 5) {
            var bas = Math.max(0, i - 90);
            var son = Math.min(duz.length, i + kucuk.length + 130);
            parcalar.push({ on: duz.slice(bas, son) });
            i = alt.indexOf(kucuk, i + kucuk.length);
            sayac += 1;
          }
        } else if (o.kitap.ad.toLocaleLowerCase("tr").indexOf(kucuk) !== -1) {
          parcalar.push({ on: o.kitap.ad + " — " + o.kitap.kategori, baslik: true });
        }
        if (parcalar.length) {
          toplam += parcalar.length;
          var blok = document.createElement("section");
          blok.className = "arama-kitap";
          var bas = document.createElement("h3");
          bas.textContent = o.kitap.ad;
          var alt2 = document.createElement("p");
          alt2.className = "arama-kategori";
          alt2.textContent = o.kitap.kategori + (o.kitap.pasif ? " · hazırlanıyor" : "");
          blok.appendChild(bas);
          blok.appendChild(alt2);
          parcalar.forEach(function (p) {
            var a = document.createElement("a");
            a.className = "arama-satir";
            a.href = "./" + o.kitap.slug + "/index.html";
            a.textContent = "â€¦ " + p.on + " â€¦";
            blok.appendChild(a);
          });
          sonuc.appendChild(blok);
        }
      });
      durum.textContent = toplam
        ? toplam + " sonuç bulundu."
        : "Sonuç bulunamadı.";
    });
  }

  /* ---------------- Mağaza bağlantıları (kitaplar.json içinde) ---------------- */
  var ANAHTAR_MAGAZA = "snk-magaza";
  var magazaDosya = (typeof window !== "undefined" && window.__magazaVeri) || {};

  function magazaVeri() {
    var yerel = oku(ANAHTAR_MAGAZA, {});
    var birlesik = {};
    Object.keys(magazaDosya).forEach(function (s) { birlesik[s] = magazaDosya[s]; });
    Object.keys(yerel).forEach(function (s) {
      birlesik[s] = Object.assign({}, birlesik[s] || {}, yerel[s]);
    });
    return birlesik;
  }

  function magazaDosyaYukle() {
    // file:// altında fetch engellenir; gömülü veri yeterli.
    if (Object.keys(magazaDosya).length) {
      magazaLinkleriKur();
      return;
    }
    fetch("ortak/magaza.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (veri) {
        if (veri && typeof veri === "object") {
          magazaDosya = veri;
        }
        magazaLinkleriKur();
      })
      .catch(function () { magazaLinkleriKur(); });
  }

  /* ---------------- Ayarlar: salt okunur satın alma bağlantıları ---------------- */
  var MAGAZA_ADLARI = [
    ["google", "Google Play Kitap"],
    ["kobo", "Kobo"],
    ["apple", "Apple Books"]
  ];

  function magazaLinkleriKur() {
    var liste = document.getElementById("magaza-liste");
    if (!liste) {
      return;
    }
    var sayac = document.getElementById("magaza-sayac");
    var magaza = magazaVeri();
    liste.innerHTML = "";

    // Tüm kitaplar listelenir; bağlantısı olmayanlar da düzenlenebilir.
    var kayitlar = kartlar().map(function (k) {
      var slug = k.getAttribute("data-slug");
      return {
        slug: slug,
        ad: k.getAttribute("data-kitap") || slug,
        m: magaza[slug] || {}
      };
    });

    kayitlar.sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });

    function guncelle() {
      var bulunan = kayitlar.filter(function (x) {
        return MAGAZA_ADLARI.some(function (c) {
          return !!(x.m[c[0]] || "").trim();
        });
      });
      if (sayac) {
        sayac.textContent = bulunan.length + " kitapta satın alma bağlantısı " +
          "tanımlı. Toplam " + kayitlar.length + " kitap listeleniyor.";
      }
    }

    kayitlar.forEach(function (x) {
      var li = document.createElement("li");
      li.className = "magaza-kitap";

      var ad = document.createElement("p");
      ad.className = "magaza-kitap__ad";
      ad.textContent = x.ad;
      li.appendChild(ad);

      var izgara = document.createElement("div");
      izgara.className = "magaza-alanlar";

      MAGAZA_ADLARI.forEach(function (c) {
        var anahtar = c[0];
        var etiket = document.createElement("label");
        etiket.className = "magaza-alan";

        var span = document.createElement("span");
        span.textContent = c[1];

        var girdi = document.createElement("input");
        girdi.type = "url";
        girdi.inputMode = "url";
        girdi.placeholder = "https://…";
        girdi.value = (x.m[anahtar] || "").trim();
        girdi.dataset.slug = x.slug;
        girdi.dataset.magaza = anahtar;

        girdi.addEventListener("input", function () {
          var deger = girdi.value.trim();
          x.m[anahtar] = deger;
          var tumu = magazaVeri();
          tumu[x.slug] = tumu[x.slug] || {};
          tumu[x.slug][anahtar] = deger;
          yaz(ANAHTAR_MAGAZA, tumu);
          guncelle();
        });

        etiket.appendChild(span);
        etiket.appendChild(girdi);
        izgara.appendChild(etiket);
      });

      li.appendChild(izgara);
      liste.appendChild(li);
    });

    guncelle();
  }
  /* ---------------- Ayarlar: özel isim ve kurumlar ---------------- */
  function isimlerKur() {
    var liste = document.getElementById("isim-liste");
    var ara = document.getElementById("isim-ara");
    if (!liste) {
      return;
    }
    var veri = (typeof window !== "undefined" && window.__isimVeri) || {};
    var kuruldu = false;

    function kur() {
      liste.innerHTML = "";
      var kayitlar = kartlar().map(function (k) {
        var slug = k.getAttribute("data-slug");
        return {
          slug: slug,
          ad: k.getAttribute("data-kitap") || slug,
          d: veri[slug] || null
        };
      }).filter(function (x) {
        return x.d && ((x.d.kisiler || []).length || (x.d.kurumlar || []).length);
      });

      kayitlar.sort(function (a, b) {
        var ka = (a.d.kisiler || []).length + (a.d.kurumlar || []).length;
        var kb = (b.d.kisiler || []).length + (b.d.kurumlar || []).length;
        return kb - ka;
      });

      kayitlar.forEach(function (x) {
        var li = document.createElement("li");
        li.className = "isim-kitap";

        var bas = document.createElement("button");
        bas.type = "button";
        bas.className = "isim-kitap__bas";
        bas.setAttribute("aria-expanded", "false");
        bas.dataset.arama = (x.ad + " "
          + (x.d.kisiler || []).concat(x.d.kurumlar || [])
              .map(function (y) { return y.ad; }).join(" ")
          ).toLocaleLowerCase("tr");

        var ad = document.createElement("span");
        ad.className = "isim-kitap__ad";
        ad.textContent = x.ad;

        var say = document.createElement("span");
        say.className = "isim-kitap__sayi";
        say.textContent = (x.d.kisiler || []).length + " kişi · " +
          (x.d.kurumlar || []).length + " kurum";

        bas.appendChild(ad);
        bas.appendChild(say);
        li.appendChild(bas);

        var alt = document.createElement("div");
        alt.className = "isim-govde";
        alt.hidden = true;

        function bolum(baslik, maddeler, sinif) {
          if (!maddeler.length) {
            return;
          }
          var h = document.createElement("p");
          h.className = "isim-grup";
          h.textContent = baslik;
          alt.appendChild(h);
          var kap = document.createElement("div");
          kap.className = "isim-etiketler";
          maddeler.forEach(function (y) {
            var e = document.createElement("span");
            e.className = "isim-etiket " + sinif;
            e.textContent = y.ad;
            var s = document.createElement("small");
            s.textContent = y.sayi;
            e.appendChild(s);
            kap.appendChild(e);
          });
          alt.appendChild(kap);
        }

        bolum("Kişiler", x.d.kisiler || [], "isim-etiket--kisi");
        bolum("Kurumlar", x.d.kurumlar || [], "isim-etiket--kurum");

        li.appendChild(alt);

        bas.addEventListener("click", function () {
          var acik = bas.getAttribute("aria-expanded") === "true";
          bas.setAttribute("aria-expanded", acik ? "false" : "true");
          alt.hidden = acik;
          li.classList.toggle("acik", !acik);
        });

        liste.appendChild(li);
      });

      kuruldu = true;
    }

    if (ara && !ara.dataset.bagli) {
      ara.dataset.bagli = "1";
      ara.addEventListener("input", function () {
        var q = ara.value.toLocaleLowerCase("tr").trim();
        liste.querySelectorAll(".isim-kitap").forEach(function (li) {
          var b = li.querySelector(".isim-kitap__bas");
          var uygun = !q || (b.dataset.arama || "").indexOf(q) !== -1;
          li.hidden = !uygun;
        });
      });
    }

    // pencere açıldığında da veri hazır olsun
    kur();
    return;
  }

  /* Kişi ve kurum listelerini kitap bazında düz metin (.txt) olarak indirir.
     Adlar kodda tutulmaz; hepsi window.__isimVeri üzerinden okunur. */
  function isimListesiIndir(tur, baslik, dosyaAdi) {
    var veri = (typeof window !== "undefined" && window.__isimVeri) || {};
    var satirlar = [
      baslik,
      "Serhat Nehir Kitapları",
      "Biçim: kitap adı, ardından ada ve geçiş sayısına göre sıralı liste.",
      ""
    ];
    var toplam = 0;
    var kitapSayisi = 0;

    kartlar().forEach(function (k) {
      var slug = k.getAttribute("data-slug");
      var d = veri[slug];
      if (!d || !(d[tur] || []).length) {
        return;
      }
      var ad = k.getAttribute("data-kitap") || slug;
      var maddeler = d[tur].slice().sort(function (a, b) {
        return (b.sayi || 0) - (a.sayi || 0)
          || a.ad.localeCompare(b.ad, "tr");
      });
      kitapSayisi += 1;
      toplam += maddeler.length;
      satirlar.push(ad + " (" + slug + ")");
      satirlar.push("-".repeat(Math.min(60, Math.max(12, ad.length + 8))));
      maddeler.forEach(function (y) {
        satirlar.push("  " + y.ad + " — " + (y.sayi || 0));
      });
      satirlar.push("");
    });

    satirlar.push("Toplam: " + toplam + " ad, " + kitapSayisi + " kitap.");

    var blob = new Blob(["\ufeff" + satirlar.join("\r\n")],
      { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = dosyaAdi;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function kisileriIndir() {
    isimListesiIndir("kisiler", "ÖZEL İSİMLER — KİŞİLER",
      "kisiler.txt");
  }

  function kurumlariIndir() {
    isimListesiIndir("kurumlar", "ÖZEL İSİMLER — KURUMLAR",
      "kurumlar.txt");
  }

  function magazaIndir() {
    var veri = magazaVeri();
    var blob = new Blob([JSON.stringify(veri, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "magaza.json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  /* ---------------- Ayarlar: kitap büyüklüğü (kelime sayıları) ---------------- */
  function sayiBicim(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function buyuklukKur() {
    var ozet = document.getElementById("buyukluk-ozet");
    var liste = document.getElementById("buyukluk-liste");
    var ara = document.getElementById("buyukluk-ara");
    if (!liste) {
      return;
    }
    var veri = (typeof window !== "undefined" && window.__buyuklukVeri) || {};
    var sira = "kelime";
    var arama = "";
    var acikKitaplar = {};

    function sayi(n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function ciz() {
      liste.innerHTML = "";
      var kayitlar = kartlar().map(function (k) {
        var slug = k.getAttribute("data-slug");
        return {
          slug: slug,
          ad: k.getAttribute("data-kitap") || slug,
          d: veri[slug] || null
        };
      }).filter(function (x) { return x.d && x.d.toplam; });

      var toplamKelime = 0, toplamBolum = 0;
      var enUzun = null, enKisa = null;

      kayitlar.forEach(function (x) {
        toplamKelime += x.d.toplam || 0;
        toplamBolum += x.d.bolum || 0;
        if (!enUzun || x.d.toplam > enUzun.d.toplam) { enUzun = x; }
        if (!enKisa || x.d.toplam < enKisa.d.toplam) { enKisa = x; }
      });

      if (ozet) {
        ozet.innerHTML = "";
        [
          ["Kitap", kayitlar.length, ""],
          ["Bölüm", toplamBolum, ""],
          ["Toplam kelime", toplamKelime, ""],
          ["Ortalama kelime / bölüm",
           toplamBolum ? Math.round(toplamKelime / toplamBolum) : 0, ""],
          ["En uzun kitap", enUzun ? enUzun.ad : "—",
           enUzun ? sayi(enUzun.d.toplam) : ""],
          ["En kısa kitap", enKisa ? enKisa.ad : "—",
           enKisa ? sayi(enKisa.d.toplam) : ""]
        ].forEach(function (c) {
          var kutu = document.createElement("div");
          var deger = document.createElement("strong");
          deger.textContent = typeof c[1] === "number" ? sayi(c[1]) : c[1];
          var etiket = document.createElement("span");
          etiket.textContent = c[0];
          kutu.appendChild(deger);
          if (c[2]) {
            var ek = document.createElement("em");
            ek.textContent = c[2] + " kelime";
            kutu.appendChild(ek);
          }
          kutu.appendChild(etiket);
          ozet.appendChild(kutu);
        });
      }

      if (sira === "ad") {
        kayitlar.sort(function (a, b) { return a.ad.localeCompare(b.ad, "tr"); });
      } else if (sira === "bolum") {
        kayitlar.sort(function (a, b) { return b.d.bolum - a.d.bolum; });
      } else {
        kayitlar.sort(function (a, b) { return b.d.toplam - a.d.toplam; });
      }

      var enBuyuk = kayitlar.reduce(function (m, x) {
        return Math.max(m, x.d.toplam);
      }, 1);

      kayitlar.forEach(function (x) {
        var li = document.createElement("li");
        li.className = "buyukluk-kitap";
        li.dataset.arama = (x.ad + " " + x.slug).toLocaleLowerCase("tr");

        var bas = document.createElement("button");
        bas.type = "button";
        bas.className = "buyukluk-kitap__bas";
        var acik = !!acikKitaplar[x.slug];
        bas.setAttribute("aria-expanded", acik ? "true" : "false");

        var ad = document.createElement("span");
        ad.className = "buyukluk-kitap__ad";
        ad.textContent = x.ad;

        var sy = document.createElement("span");
        sy.className = "buyukluk-kitap__sayi";
        sy.textContent = sayi(x.d.toplam) + " kelime · " + x.d.bolum + " bölüm";

        var cubukKap = document.createElement("span");
        cubukKap.className = "buyukluk-cubuk";
        var cubuk = document.createElement("span");
        cubuk.className = "buyukluk-cubuk__dolu";
        cubuk.style.width = Math.max(2, Math.round(x.d.toplam / enBuyuk * 100)) + "%";
        cubukKap.appendChild(cubuk);

        bas.appendChild(ad);
        bas.appendChild(sy);
        bas.appendChild(cubukKap);
        li.appendChild(bas);

        var alt = document.createElement("div");
        alt.className = "buyukluk-bolumler";
        alt.hidden = !acik;
        if (acik) {
          li.classList.add("acik");
        }

        var bolumler = (x.d.bolumler || []).slice();
        var enUzunBolum = bolumler.reduce(function (m, b) {
          return Math.max(m, b.kelime);
        }, 1);

        bolumler.forEach(function (b) {
          var satir = document.createElement("div");
          satir.className = "buyukluk-bolum";

          var no = document.createElement("span");
          no.className = "buyukluk-bolum__no";
          no.textContent = b.no;

          var bad = document.createElement("span");
          bad.className = "buyukluk-bolum__ad";
          bad.textContent = b.ad;

          var bk = document.createElement("span");
          bk.className = "buyukluk-bolum__kelime";
          bk.textContent = sayi(b.kelime);

          var cb = document.createElement("span");
          cb.className = "buyukluk-bolum__cubuk";
          var ci = document.createElement("span");
          ci.style.width = Math.max(2, Math.round(b.kelime / enUzunBolum * 100)) + "%";
          cb.appendChild(ci);

          satir.appendChild(no);
          satir.appendChild(bad);
          satir.appendChild(bk);
          satir.appendChild(cb);
          alt.appendChild(satir);
        });

        li.appendChild(alt);

        bas.addEventListener("click", function () {
          var suAn = bas.getAttribute("aria-expanded") === "true";
          bas.setAttribute("aria-expanded", suAn ? "false" : "true");
          alt.hidden = suAn;
          li.classList.toggle("acik", !suAn);
          if (suAn) {
            delete acikKitaplar[x.slug];
          } else {
            acikKitaplar[x.slug] = 1;
          }
        });

        if (arama && li.dataset.arama.indexOf(arama) === -1) {
          li.hidden = true;
        }
        liste.appendChild(li);
      });
    }

    if (ara && !ara.dataset.bagli) {
      ara.dataset.bagli = "1";
      ara.addEventListener("input", function () {
        arama = ara.value.toLocaleLowerCase("tr").trim();
        ciz();
      });
    }
    var siralaDugmeleri = document.querySelectorAll(".buyukluk-sirala__dugme");
    siralaDugmeleri.forEach(function (b) {
      b.addEventListener("click", function () {
        siralaDugmeleri.forEach(function (x) { x.classList.remove("aktif"); });
        b.classList.add("aktif");
        sira = b.getAttribute("data-sira") || "kelime";
        ciz();
      });
    });

    ciz();
  }
  /* ---------------- Bağlama ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    kitaplar = kitaplariTopla();

    var kayitliSirala = localStorage.getItem(ANAHTAR_SIRALAMA) || "varsayilan";
    var sec = document.getElementById("siralama-sec");
    if (sec) {
      sec.value = kayitliSirala;
      sec.addEventListener("change", function () {
        localStorage.setItem(ANAHTAR_SIRALAMA, sec.value);
        sirala(sec.value);
      });
    }

    if (kayitliSirala === "varsayilan") {
      siraUygula();
    } else {
      sirala(kayitliSirala);
    }
    kunyeUygula();
    ayarListesiKur();
    suruklemeKur();
    diziListeKur("");
    magazaDosyaYukle();
    magazaLinkleriKur();
    buyuklukKur();
    isimlerKur();
    sayacYenile();

    document.getElementById("sira-sifirla").addEventListener("click", function () {
      localStorage.removeItem(ANAHTAR_SIRA);
      localStorage.removeItem(ANAHTAR_SIRALAMA);
      window.location.reload();
    });

    document.getElementById("ayar-liste").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-yon]");
      if (!b) {
        return;
      }
      var li = b.closest("li");
      tasi(li.getAttribute("data-slug"), b.getAttribute("data-yon"));
    });

    document.getElementById("kunye-form").addEventListener("submit", kunyeKaydet);
    document.getElementById("kunye-kapat").addEventListener("click", function () {
      kunyeListesineDon();
    });
    var diziYeniBtn = document.getElementById("dizi-yeni");
    if (diziYeniBtn) {
      diziYeniBtn.addEventListener("click", diziYeni);
      document.getElementById("dizi-adlandir").addEventListener("click", diziAdlandir);
      document.getElementById("dizi-sil").addEventListener("click", diziSil);
    }
    document.getElementById("kunye-indir").addEventListener("click", kunyeIndir);
    var magazaIndirBtn = document.getElementById("magaza-indir")
      || document.getElementById("magaza-json-indir");
    if (magazaIndirBtn) {
      magazaIndirBtn.addEventListener("click", magazaIndir);
    }
    var kisiIndirBtn = document.getElementById("isim-kisi-indir");
    if (kisiIndirBtn) {
      kisiIndirBtn.addEventListener("click", kisileriIndir);
    }
    var kurumIndirBtn = document.getElementById("isim-kurum-indir");
    if (kurumIndirBtn) {
      kurumIndirBtn.addEventListener("click", kurumlariIndir);
    }

    var ayar = document.getElementById("ayar-panel");
    document.getElementById("ayar-ac").addEventListener("click", function () {
      ayar.hidden = false;
      ayarListesiKur();
    });
    document.getElementById("ayar-kapat").addEventListener("click", function () {
      ayar.hidden = true;
    });
    ayar.addEventListener("click", function (e) {
      if (e.target === ayar) {
        ayar.hidden = true;
      }
    });

    /* ---- Ayarlar: dört ayrı pencere ---- */
    function pencereAc(id) {
      var p = document.getElementById(id);
      if (!p) {
        return;
      }
      ayar.hidden = true;
      p.hidden = false;
      var ilk = p.querySelector("button, input, select, textarea");
      if (ilk) {
        ilk.focus();
      }
    }

    function pencereKapat(p) {
      p.hidden = true;
      ayar.hidden = false;
    }

    ["pencere-sira", "pencere-buyukluk", "pencere-magaza", "pencere-kunye", "pencere-isimler"]
      .forEach(function (id) {
        var p = document.getElementById(id);
        if (!p) {
          return;
        }
        p.addEventListener("click", function (e) {
          if (e.target === p) {
            pencereKapat(p);
          }
        });
        p.querySelectorAll("[data-kapat]").forEach(function (b) {
          b.addEventListener("click", function () { pencereKapat(p); });
        });
      });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") {
        return;
      }
      ["pencere-sira", "pencere-buyukluk", "pencere-magaza", "pencere-kunye", "pencere-isimler"]
        .forEach(function (id) {
          var p = document.getElementById(id);
          if (p && !p.hidden) {
            pencereKapat(p);
          }
        });
    });

    var acSira = document.getElementById("ac-sira");
    if (acSira) {
      acSira.addEventListener("click", function () {
        ayarListesiKur();
        pencereAc("pencere-sira");
      });
    }
    var acBuyukluk = document.getElementById("ac-buyukluk");
    if (acBuyukluk) {
      acBuyukluk.addEventListener("click", function () { pencereAc("pencere-buyukluk"); });
    }
    var acMagaza = document.getElementById("ac-magaza");
    if (acMagaza) {
      acMagaza.addEventListener("click", function () {
        magazaLinkleriKur();
        pencereAc("pencere-magaza");
      });
    }
    var acKunye = document.getElementById("ac-kunye");
    if (acKunye) {
      acKunye.addEventListener("click", function () {
        kunyeListesiKur();
        pencereAc("pencere-kunye");
      });
    }
    var acIsim = document.getElementById("ac-isimler");
    if (acIsim) {
      acIsim.addEventListener("click", function () { pencereAc("pencere-isimler"); });
    }

    var panel = document.getElementById("arama-panel");
    var girdi = document.getElementById("genel-arama");
    var zaman = null;
    var aramaAc = document.getElementById("arama-ac");
    if (aramaAc) {
      aramaAc.addEventListener("click", function () {
        panel.hidden = false;
        girdi.focus();
      });
    }
    document.getElementById("arama-kapat").addEventListener("click", function () {
      panel.hidden = true;
    });
    panel.addEventListener("click", function (e) {
      if (e.target === panel) {
        panel.hidden = true;
      }
    });
    girdi.addEventListener("input", function () {
      clearTimeout(zaman);
      var deger = girdi.value.trim();
      zaman = setTimeout(function () { ara(deger); }, 260);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        panel.hidden = true;
        ayar.hidden = true;
        if (!document.getElementById("kunye-panel").hidden) {
          kunyeListesineDon();
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        panel.hidden = false;
        girdi.focus();
      }
    });

    /* Kart içi hızlı süzme */
    var hizli = document.getElementById("kitap-arama");
    var form = document.getElementById("portal-arama-form");
    function suz(deger) {
      var q = deger.trim().toLocaleLowerCase("tr");
      var gorunen = 0;
      kartlar().forEach(function (k) {
        var metin = (k.textContent || "").toLocaleLowerCase("tr");
        var uygun = !q || metin.indexOf(q) !== -1;
        k.hidden = !uygun;
        if (uygun) { gorunen += 1; }
      });
      document.getElementById("portal-bos").hidden = gorunen !== 0;
    }
    hizli.addEventListener("input", function () { suz(hizli.value); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      suz(hizli.value);
    });
  });
})();
