/* ==========================================================================
   Serhat Nehir Kitapları — tema, mavi ışık, içindekiler menüsü
   Tüm sayfalara ortak/tema.js betiği defer ile eklenir.
   ========================================================================== */
(function () {
  "use strict";

  var ANAHTAR_TEMA = "snk-tema";
  var ANAHTAR_SN_TEMA = "sn_theme";
  var ANAHTAR_MAVI = "snk-mavi";
  var ANAHTAR_MAVI_GUC = "snk-mavi-guc";
  var MAVI_VARSAYILAN = 30;
  var html = document.documentElement;
  /* Sayfa dili: arayüz etiketleri ve dil düğmesi buna göre seçilir. */
  var EN = (html.getAttribute("lang") || "").toLowerCase().indexOf("en") === 0;
  function C(tr, en) { return EN ? en : tr; }

  /* localStorage bazı ortamlarda (file://, gizli mod, katı gizlilik) hata verir.
     Tüm erişim bu iki yardımcıdan geçer; hata olsa da sayfa çalışmaya devam eder. */
  function depoOku(anahtar) {
    try { return window.localStorage.getItem(anahtar); } catch (e) { return null; }
  }
  function depoYaz(anahtar, deger) {
    try { window.localStorage.setItem(anahtar, deger); } catch (e) {}
  }
  function depoSil(anahtar) {
    try { window.localStorage.removeItem(anahtar); } catch (e) {}
  }

  function maviGucOku() {
    var ham = parseInt(depoOku(ANAHTAR_MAVI_GUC) || "", 10);
    if (isNaN(ham)) {
      return MAVI_VARSAYILAN;
    }
    return Math.max(5, Math.min(100, ham));
  }

  var IKON_AY_REF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var IKON_GUNES_REF = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var TEMA_ETIKETI = C("Tema (Aydınlık/Karanlık)", "Theme (Light/Dark)");

  /* Referans sitedeki sn_theme ("dark"/"light") anahtarı kullanılır.
     Eski snk-tema değerleri taşınır: koyu → dark, diğerleri → light. */
  function snTemaOku() {
    var sn = depoOku(ANAHTAR_SN_TEMA);
    if (sn === "dark" || sn === "light") {
      return sn;
    }
    var eski = depoOku(ANAHTAR_TEMA);
    var t = eski === "koyu" ? "dark" : "light";
    if (eski) {
      depoYaz(ANAHTAR_SN_TEMA, t);
    }
    return t;
  }

  /* Logo ışığa/karanlığa göre değişir: logo_siyah.png / logo_beyaz.png */
  function updateThemeLogos(koyu) {
    var resimler = document.querySelectorAll(
      'img.marka-logo, .site-header__marka img, .brand img, img[src*="ortak/logo_"]'
    );
    resimler.forEach(function (img) {
      var kaynak = img.getAttribute("src");
      if (!kaynak) {
        return;
      }
      var yeni = kaynak.replace(
        /logo(_siyah|_beyaz)?\.png/i,
        koyu ? "logo_beyaz.png" : "logo_siyah.png"
      );
      if (yeni !== kaynak) {
        img.setAttribute("src", yeni);
      }
    });
  }

  function temaDugmesiGuncelle(koyu) {
    var b = document.getElementById("theme-toggle");
    if (b) {
      b.innerHTML = koyu ? IKON_GUNES_REF : IKON_AY_REF;
    }
  }

  /* Yüzen tema düğmesi: referans #theme-toggle / .theme-toggle-btn */
  function temaDugmesiKur() {
    var b = document.getElementById("theme-toggle");
    if (!b) {
      b = document.createElement("button");
      b.type = "button";
      b.id = "theme-toggle";
      b.className = "theme-toggle-btn";
      b.setAttribute("title", TEMA_ETIKETI);
      b.setAttribute("aria-label", TEMA_ETIKETI);
      b.addEventListener("click", function () {
        var koyu = !html.classList.contains("dark-mode");
        depoYaz(ANAHTAR_SN_TEMA, koyu ? "dark" : "light");
        depoSil(ANAHTAR_TEMA);
        uygula(koyu ? "dark" : "light",
               html.getAttribute("data-mavi") === "acik" ? "acik" : "");
      });
      document.body.appendChild(b);
    }
    temaDugmesiGuncelle(html.classList.contains("dark-mode"));
  }

  /* ---------- Kayıtlı tercihleri en erken anda uygula ---------- */
  function uygula(tema, mavi) {
    var koyu = tema === "dark" || tema === "koyu";
    html.classList.toggle("dark-mode", koyu);
    if (koyu) {
      html.setAttribute("data-tema", "koyu");
    } else {
      html.removeAttribute("data-tema");
    }
    if (mavi === "acik") {
      html.setAttribute("data-mavi", "acik");
      html.style.setProperty("--mavi-guc", String(maviGucOku() / 100));
      katmanEkle();
    } else {
      html.removeAttribute("data-mavi");
      html.style.removeProperty("--mavi-guc");
      katmanKaldir();
    }
    updateThemeLogos(koyu);
    temaDugmesiGuncelle(koyu);
    dugmeleriGuncelle(koyu ? "dark" : "light", mavi);
  }

  function katmanEkle() {
    if (!document.body || document.querySelector(".mavi-katman")) {
      return;
    }
    var d = document.createElement("div");
    d.className = "mavi-katman";
    d.setAttribute("aria-hidden", "true");
    document.body.appendChild(d);
  }

  function katmanKaldir() {
    var d = document.querySelector(".mavi-katman");
    if (d) {
      d.remove();
    }
  }

  function dugmeleriGuncelle(tema, mavi) {
    document.querySelectorAll("[data-tema-sec]").forEach(function (b) {
      var deger = b.getAttribute("data-tema-sec");
      b.setAttribute("aria-pressed",
        String(deger === tema) || (deger === "otomatik" && !tema));
    });
    var mb = document.querySelector("[data-mavi-dugme]");
    if (mb) {
      mb.setAttribute("aria-pressed", String(mavi === "acik"));
    }
    document.querySelectorAll("[data-mavi-guc]").forEach(function (g) {
      g.value = String(maviGucOku());
    });
    document.querySelectorAll("[data-mavi-sarici]").forEach(function (s) {
      s.hidden = mavi !== "acik";
    });
  }

  function gucAyarla(deger) {
    var sayi = Math.max(5, Math.min(100, parseInt(deger, 10) || MAVI_VARSAYILAN));
    depoYaz(ANAHTAR_MAVI_GUC, String(sayi));
    if (html.getAttribute("data-mavi") === "acik") {
      html.style.setProperty("--mavi-guc", String(sayi / 100));
    }
    document.querySelectorAll("[data-mavi-guc]").forEach(function (g) {
      if (g.value !== String(sayi)) {
        g.value = String(sayi);
      }
    });
  }

  /* ---------- Araç çubuğunu kur ---------- */
  var IKON_GUNES = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>';
  var IKON_AY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 13.4A8.4 8.4 0 1 1 10.6 4a6.9 6.9 0 0 0 9.4 9.4z"/></svg>';
  var IKON_SAYFA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>';
  var IKON_SEPYA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M6 3h12l2 6-8 12L4 9z"/></svg>';
  var IKON_MAVI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/><path d="M12 7.5a4.5 4.5 0 0 1 0 9z" fill="currentColor" stroke="none"/></svg>';

  function cubukKur() {
    var hedef = document.querySelector(".site-header__ic");
    if (!hedef || hedef.querySelector(".arac-cubugu")) {
      return;
    }

    var sarici = document.createElement("div");
    sarici.className = "arac-cubugu";
    sarici.setAttribute("role", "group");
    sarici.setAttribute("aria-label", C("Okuma ayarları", "Reading settings"));

    var maviBtn = document.createElement("button");
    maviBtn.type = "button";
    maviBtn.className = "arac-btn";
    maviBtn.setAttribute("data-mavi-dugme", "");
    maviBtn.setAttribute("title", C("Mavi ışık filtresi", "Blue light filter"));
    maviBtn.setAttribute("aria-label", C("Mavi ışık filtresini aç veya kapat", "Toggle the blue light filter"));
    maviBtn.innerHTML = IKON_MAVI;
    maviBtn.addEventListener("click", function () {
      var acik = html.getAttribute("data-mavi") === "acik";
      if (acik) {
        depoSil(ANAHTAR_MAVI);
        uygula(snTemaOku(), "");
      } else {
        depoYaz(ANAHTAR_MAVI, "acik");
        uygula(snTemaOku(), "acik");
      }
    });

    var gucSarici = document.createElement("div");
    gucSarici.className = "arac-guc";
    gucSarici.setAttribute("data-mavi-sarici", "");
    gucSarici.hidden = true;

    var guc = document.createElement("input");
    guc.type = "range";
    guc.min = "5";
    guc.max = "100";
    guc.step = "5";
    guc.value = String(maviGucOku());
    guc.setAttribute("data-mavi-guc", "");
    guc.setAttribute("aria-label", C("Mavi ışık filtresi gücü", "Blue light filter strength"));
    guc.setAttribute("title", C("Filtre gücü", "Filter strength"));
    guc.addEventListener("input", function () {
      gucAyarla(guc.value);
    });
    gucSarici.appendChild(guc);

    var maviGrup = document.createElement("div");
    maviGrup.className = "arac-grup arac-grup--mavi";
    maviGrup.appendChild(maviBtn);
    maviGrup.appendChild(gucSarici);

    sarici.appendChild(maviGrup);

    // Sıra: mavi ışık → Ayarlar (tema düğmesi sağ altta yüzer)
    var ayarDugmesi = document.querySelector("#ayar-ac");
    if (ayarDugmesi && ayarDugmesi.parentNode) {
      ayarDugmesi.parentNode.insertBefore(sarici, ayarDugmesi);
    } else {
      hedef.appendChild(sarici);
    }

    dugmeleriGuncelle(snTemaOku(), depoOku(ANAHTAR_MAVI) || "");
  }

  /* ---------- Dil seçimi: TR | EN ---------- */
  function dilSecimKur() {
    if (html.getAttribute("data-en-yok") !== null) {
      return;
    }
    var hedef = document.querySelector(".site-header__ic");
    if (!hedef || hedef.querySelector(".dil-sec")) {
      return;
    }
    var betik = document.querySelector('script[src*="ortak/tema.js"]');
    var trAdres = "";
    var enAdres = "";
    try {
      var src = betik ? betik.getAttribute("src") : "";
      var kokUrl = new URL(src, location.href).href.replace(/ortak\/tema\.js.*$/, "");
      var simdiki = location.origin + location.pathname;
      var goreli = simdiki.indexOf(kokUrl) === 0 ? simdiki.slice(kokUrl.length) : "";
      if (EN) {
        var trParca = goreli.indexOf("en/") === 0 ? goreli.slice(3) : goreli;
        trAdres = kokUrl + (trParca === "" ? "index.html" : trParca);
        enAdres = simdiki;
      } else {
        var trNorm = goreli === "" ? "index.html" : goreli;
        trAdres = simdiki;
        enAdres = kokUrl + "en/" + trNorm;
      }
    } catch (e) {
      trAdres = EN ? "../index.html" : "index.html";
      enAdres = EN ? "index.html" : "en/index.html";
    }

    var grup = document.createElement("div");
    grup.className = "dil-sec";
    grup.setAttribute("role", "group");
    grup.setAttribute("aria-label", "Language / Dil");

    function dugme(etiket, adres, aktif, dilKodu, baslik) {
      var a = document.createElement("a");
      a.className = "dil-btn" + (aktif ? " dil-btn--aktif" : "");
      a.href = adres;
      a.textContent = etiket;
      a.setAttribute("lang", dilKodu);
      a.setAttribute("hreflang", dilKodu);
      a.setAttribute("title", baslik);
      if (aktif) {
        a.setAttribute("aria-current", "true");
      }
      return a;
    }

    grup.appendChild(dugme("TR", trAdres, !EN, "tr", "Türkçe"));
    grup.appendChild(dugme("EN", enAdres, EN, "en", "English"));

    var cubuk = hedef.querySelector(".arac-cubugu");
    var ayarDugmesi = hedef.querySelector("#ayar-ac");
    if (cubuk && cubuk.parentNode === hedef) {
      hedef.insertBefore(grup, cubuk);
    } else if (ayarDugmesi && ayarDugmesi.parentNode === hedef) {
      hedef.insertBefore(grup, ayarDugmesi);
    } else {
      hedef.appendChild(grup);
    }
  }

  /* ---------- İçindekiler: başlıkları aç / kapa ---------- */
  function icindekilerKur() {
    document.querySelectorAll("[data-katla]").forEach(function (yer) {
      var basliklar = yer.querySelectorAll(":scope > ol > li, :scope > li");
      if (!basliklar.length) {
        return;
      }
      basliklar.forEach(function (li) {
        var alt = li.querySelector("ul");
        if (!alt) {
          return;
        }
        var link = li.querySelector(":scope > a");
        var dugme = document.createElement("button");
        dugme.type = "button";
        dugme.className = "katla-dugme";
        dugme.setAttribute("aria-expanded", "true");
        dugme.setAttribute("aria-label", C("Alt başlıkları gizle", "Hide subsections"));
        dugme.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
        dugme.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          var kapali = li.classList.toggle("katli");
          dugme.setAttribute("aria-expanded", kapali ? "false" : "true");
          dugme.setAttribute("aria-label", kapali ? C("Alt başlıkları göster", "Show subsections") : C("Alt başlıkları gizle", "Hide subsections"));
        });
        if (link && link.parentNode === li) {
          li.insertBefore(dugme, link);
        } else {
          li.insertBefore(dugme, li.firstChild);
        }
      });
    });
  }

  /* ---------- İçindekiler: kaydırırken okunan başlığı işaretle ---------- */
  function okunanBaslikKur() {
    var menu = document.querySelector(".toc-sidebar");
    if (!menu) {
      return;
    }
    var bolumler = Array.prototype.slice.call(
      document.querySelectorAll('main section[id^="konu-"]')
    );
    if (!bolumler.length) {
      return;
    }

    var baglantilar = {};
    var sayfa = location.pathname.split("/").pop() || "";
    menu.querySelectorAll('a[href*="#konu-"]').forEach(function (a) {
      var href = a.getAttribute("href") || "";
      var parca = href.split("#")[1];
      if (!parca) {
        return;
      }
      var dosya = href.split("#")[0];
      if (dosya === "" || dosya === sayfa) {
        baglantilar[parca] = a;
      }
    });

    var bolumLink = null;
    var sonAktif = null;
    var zaman = null;

    // Okunan bölümü bul ve alt başlıklarını aç.
    menu.querySelectorAll(".kitap-toc > li").forEach(function (li) {
      var a = li.querySelector(":scope > a");
      if (!a) {
        return;
      }
      if ((a.getAttribute("href") || "").split("#")[0] === sayfa) {
        bolumLink = a;
        if (li.classList.contains("katli")) {
          li.classList.remove("katli");
          var acDugme = li.querySelector(".katla-dugme");
          if (acDugme) {
            acDugme.setAttribute("aria-expanded", "true");
            acDugme.setAttribute("aria-label", C("Alt başlıkları gizle", "Hide subsections"));
          }
        }
      }
    });

    function isaretle() {
      var esik = 120;
      var gecerli = bolumler[0];
      for (var i = 0; i < bolumler.length; i += 1) {
        if (bolumler[i].getBoundingClientRect().top - esik <= 0) {
          gecerli = bolumler[i];
        } else {
          break;
        }
      }
      var hedef = baglantilar[gecerli.id] || null;
      if (hedef === sonAktif) {
        return;
      }
      if (sonAktif) {
        sonAktif.classList.remove("okunan-konu");
      }
      sonAktif = hedef;
      if (hedef) {
        hedef.classList.add("okunan-konu");
        // Menü kendi içinde kaydırılır; sayfa kaymaz.
        var ust = hedef.offsetTop - menu.clientHeight / 2 + hedef.offsetHeight / 2;
        if (menu.scrollHeight > menu.clientHeight) {
          menu.scrollTo({ top: Math.max(0, ust), behavior: "smooth" });
        }
      }
      if (bolumLink) {
        bolumLink.classList.add("okunan-bolum");
      }
    }

    window.addEventListener("scroll", function () {
      if (zaman) {
        return;
      }
      zaman = window.requestAnimationFrame(function () {
        zaman = null;
        isaretle();
      });
    }, { passive: true });

    isaretle();
  }

  /* ---------- Dipnot: tıklanınca küçük pencerede göster ---------- */
  function dipnotPencereKur() {
    var katman = null;
    var kutu = null;
    var govde = null;
    var sonOdak = null;

    function kapat() {
      if (!katman) {
        return;
      }
      katman.hidden = true;
      document.body.classList.remove("dipnot-acik");
      if (sonOdak && sonOdak.focus) {
        sonOdak.focus();
      }
    }

    function kur() {
      katman = document.createElement("div");
      katman.className = "dipnot-katman";
      katman.hidden = true;
      katman.setAttribute("role", "dialog");
      katman.setAttribute("aria-modal", "true");
      katman.setAttribute("aria-label", C("Dipnot", "Note"));

      kutu = document.createElement("div");
      kutu.className = "dipnot-kutu";

      var bas = document.createElement("div");
      bas.className = "dipnot-kutu__bas";
      var no = document.createElement("span");
      no.className = "dipnot-kutu__no";
      no.id = "dipnot-baslik";
      var kapaDugme = document.createElement("button");
      kapaDugme.type = "button";
      kapaDugme.className = "dipnot-kutu__kapat";
      kapaDugme.setAttribute("aria-label", C("Kapat", "Close"));
      kapaDugme.textContent = "×";
      kapaDugme.addEventListener("click", kapat);
      bas.appendChild(no);
      bas.appendChild(kapaDugme);

      govde = document.createElement("div");
      govde.className = "dipnot-kutu__govde";

      kutu.appendChild(bas);
      kutu.appendChild(govde);
      katman.appendChild(kutu);
      document.body.appendChild(katman);

      katman.addEventListener("click", function (e) {
        if (e.target === katman) {
          kapat();
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && katman && !katman.hidden) {
          kapat();
        }
      });
    }

    function metinBul(kimlik) {
      var veri = window.__dipnotVeri;
      if (veri && typeof veri === "object" && veri[kimlik]) {
        return String(veri[kimlik]);
      }
      var hedef = document.getElementById(kimlik);
      if (!hedef) {
        return "";
      }
      var kopya = hedef.cloneNode(true);
      var donus = kopya.querySelector(".dipnot-donus");
      if (donus) {
        donus.parentNode.removeChild(donus);
      }
      var numara = kopya.querySelector(".dipnot-numara");
      if (numara) {
        numara.parentNode.removeChild(numara);
      }
      return kopya.textContent.trim();
    }

    document.addEventListener("click", function (e) {
      var bag = e.target.closest ? e.target.closest("a.footnote-ref") : null;
      if (!bag) {
        return;
      }
      var adres = bag.getAttribute("href") || "";
      var kimlik = adres.split("#")[1];
      var icerik = kimlik ? metinBul(kimlik) : "";
      // Metin bulunamasa bile sayfa kaymasını/bağlantıya gitmeyi engelle:
      // dipnot her zaman küçük pencerede açılır.
      e.preventDefault();
      if (!katman) {
        kur();
      }
      sonOdak = bag;
      var numaraMetni = (bag.textContent || "").replace(/[\[\]]/g, "").trim();
      document.getElementById("dipnot-baslik").textContent =
        C("Dipnot ", "Note ") + numaraMetni;
      govde.textContent = icerik ||
        C("Bu dipnotun metni bulunamadı. Dipnotlar sayfasından kontrol edebilirsiniz.", "The text of this note could not be found. Please check the Notes page.");
      katman.hidden = false;
      document.body.classList.add("dipnot-acik");
      var kapatDugme = kutu.querySelector(".dipnot-kutu__kapat");
      if (kapatDugme) {
        kapatDugme.focus();
      }
    });
  }

  /* ---------- Referans tema davranışları ---------- */
  function masaustuSinifiKur() {
    var masaustu = !!(window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      window.innerWidth >= 768);
    html.classList.toggle("desktop", masaustu);
  }

  function ilerlemeCubuguKur() {
    var cubuk = document.getElementById("scroll-progress");
    if (!cubuk) {
      cubuk = document.createElement("div");
      cubuk.id = "scroll-progress";
      cubuk.setAttribute("aria-hidden", "true");
      document.body.insertBefore(cubuk, document.body.firstChild);
    }
    var baslik = document.querySelector(".site-header");
    var zaman = null;

    function guncelle() {
      var ust = window.pageYOffset || document.documentElement.scrollTop || 0;
      var yukseklik = Math.max(
        document.documentElement.scrollHeight,
        document.body ? document.body.scrollHeight : 0
      ) - window.innerHeight;
      var oran = yukseklik > 0
        ? Math.min(100, Math.max(0, (ust / yukseklik) * 100))
        : 0;
      cubuk.style.width = oran + "%";
      if (baslik) {
        baslik.classList.toggle("is-stuck", ust > 10);
      }
      zaman = null;
    }

    function tetikle() {
      if (zaman) {
        return;
      }
      zaman = window.requestAnimationFrame(guncelle);
    }

    window.addEventListener("scroll", tetikle, { passive: true });
    window.addEventListener("resize", tetikle);
    guncelle();
  }

  function temaDugmesiKurVeBaslat() {
    temaDugmesiKur();
  }

  function yukariDugmesiKur() {
    var masaustu = !!(window.matchMedia &&
      window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)").matches);
    if (!masaustu || document.querySelector(".ui-to-top")) {
      return;
    }
    var a = document.createElement("a");
    var ustEtiket = C("Sayfa başına dön", "Back to top");
    a.href = "#";
    a.className = "ui-to-top";
    a.setAttribute("aria-label", ustEtiket);
    a.setAttribute("role", "button");
    a.setAttribute("tabindex", "0");
    a.setAttribute("title", ustEtiket);
    a.textContent = "↑";
    document.body.appendChild(a);

    function gorunum() {
      var ust = window.pageYOffset || document.documentElement.scrollTop || 0;
      a.classList.toggle("active", ust > 200);
    }

    function yukari(e) {
      if (e) {
        e.preventDefault();
      }
      var baslangic = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (baslangic <= 0) {
        return;
      }
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        window.scrollTo(0, 0);
        return;
      }
      var baslangicZamani = null;
      var sure = 800;
      var kok = document.documentElement;
      var eskiDavranis = kok.style.scrollBehavior;
      kok.style.scrollBehavior = "auto";
      function adim(zaman) {
        if (baslangicZamani === null) {
          baslangicZamani = zaman;
        }
        var oran = Math.min((zaman - baslangicZamani) / sure, 1);
        var easing = 1 - (1 - oran) * (1 - oran);
        window.scrollTo(0, Math.round(baslangic * (1 - easing)));
        if (oran < 1) {
          window.requestAnimationFrame(adim);
        } else {
          kok.style.scrollBehavior = eskiDavranis;
        }
      }
      window.requestAnimationFrame(adim);
    }

    a.addEventListener("click", yukari);
    a.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        yukari(e);
      }
    });
    window.addEventListener("scroll", gorunum, { passive: true });
    gorunum();
  }

  function onYukleyiciKur() {
    var yukleyici = document.querySelector(".preloader");
    if (!yukleyici) {
      return;
    }
    function bitir() {
      yukleyici.classList.add("loaded");
    }
    if (document.readyState === "complete") {
      bitir();
    } else {
      window.addEventListener("load", bitir, { once: true });
    }
    window.setTimeout(bitir, 2500);
  }

  function telifYiliGuncelle() {
    var yil = String(new Date().getFullYear());
    document.querySelectorAll(".copyright-year").forEach(function (el) {
      el.textContent = yil;
    });
  }

  function kartEtkilesimKur() {
    /* Referans davranış: .thumbnail-classic tıklanınca .active-caption.
       Uygulamadaki portal kartları gerçek bağlantı olduğu için tıklama
       engellenmez; bağlantı gezinmesi aynen çalışır. */
    document.addEventListener("click", function (e) {
      var hedef = e.target;
      if (!hedef || !hedef.closest) {
        return;
      }
      var kart = hedef.closest(".thumbnail-classic");
      if (!kart || kart.tagName === "A") {
        return;
      }
      if (hedef.closest(".thumbnail-classic-caption a")) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      var zaten = kart.classList.contains("active-caption");
      document.querySelectorAll(".thumbnail-classic.active-caption").forEach(function (k) {
        k.classList.remove("active-caption");
      });
      if (!zaten) {
        kart.classList.add("active-caption");
      }
    });

    function kapat(e) {
      if (e && e.target && e.target.closest &&
          e.target.closest(".thumbnail-classic, .kitap-kart")) {
        return;
      }
      document.querySelectorAll(".thumbnail-classic.active-caption, .kitap-kart.active-caption")
        .forEach(function (k) { k.classList.remove("active-caption"); });
    }
    document.addEventListener("click", kapat);
    document.addEventListener("touchstart", kapat, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        kapat();
      }
    });
  }

  /* ---------- Başlangıç ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    uygula(snTemaOku(), depoOku(ANAHTAR_MAVI) || "");
    masaustuSinifiKur();
    cubukKur();
    dilSecimKur();
    temaDugmesiKurVeBaslat();
    onYukleyiciKur();
    ilerlemeCubuguKur();
    yukariDugmesiKur();
    telifYiliGuncelle();
    kartEtkilesimKur();
    icindekilerKur();
    okunanBaslikKur();
    dipnotPencereKur();
    window.addEventListener("resize", masaustuSinifiKur);
  });

  /* Kayıtlı tema varsa ilk boyamadan önce uygula */
  uygula(snTemaOku(), depoOku(ANAHTAR_MAVI) || "");
})();


/* ==========================================================================
   SN KİTAPLIK — ücretsiz önizleme / satın alma denetimi (otomatik eklenmiştir)
   Mobil uygulamada (Capacitor native) satın alma uygulama içi (IAP) yapılır;
   web sitesinde yalnızca kitapların %10'u açıktır ve dış mağaza bağlantıları gösterilir.
   ========================================================================== */
window.__SN_KITAPLAR = {"yapay_zekaya_giris":{"slug":"yapay_zekaya_giris","ad":"Yapay Zekaya Giriş","alt":"Kavramdan Uygulamaya, Veriden Etiğe","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Kavramdan uygulamaya, veriden etiğe uzanan bütünsel bir yapay zekâ girişi.","aciklamaUzun":"Bu kitap yapay zekâyı tek bir teknik olarak değil, bir düşünme biçimi olarak tanıtır. Zekâ, bilinç ve hesaplama kavramlarını birbirinden ayırır; ardından veri, öğrenme, algılama ve üretme yeteneklerini sırayla kurar. Tarihsel bölümler, alanın neden iki kez kış yaşadığını ve bu döngülerin bugünkü yönetişim tartışmalarına nasıl taşındığını açıklar. Veri bölümleri, kalitenin ve temsiliyetin model davranışını nasıl belirlediğini örneklerle gösterir. Öğrenme bölümleri denetimli, denetimsiz ve pekiştirmeli yaklaşımları tek bir çerçevede karşılaştırır. Görü, dil ve üretken modeller, mekanizma düzeyinde anlatılır. Ajan bölümü, otonomi seviyelerini ve araç kullanımının risklerini ele alır. Etik, güvenlik ve düzenleme konuları sona eklenmiş bir bölüm değil, kitabın boyunca taşınan bir sorumluluk olarak işlenir. Her bölümde kavram tanımlanır, gerekçesi açıklanır, somut bir örnek verilir ve sınırı belirtilir. Bölüm sonu soruları, konuyu derinleştirmek isteyen okura yol gösterir.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Introduction to Artificial Intelligence","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=ZCk1EgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=SIhEEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_yapay_zekaya_giris","icindekiler":[{"no":1,"ad":"Yapay Zekâya Giriş: Kavram, Tanım ve Sınırlar"},{"no":2,"ad":"Zekâ, Bilinç ve Hesaplama İlişkisi"},{"no":3,"ad":"Yapay Zekâ Türleri ve Sınıflandırma Ölçütleri"},{"no":4,"ad":"Disiplinler Arası Temeller"},{"no":5,"ad":"Tarihsel Gelişim: Düşünen Makineden Derin Öğrenmeye"},{"no":6,"ad":"Yapay Zekâ Kışları ve Alınan Dersler"},{"no":7,"ad":"Veri Kavramı: Veriden Bilgiye, Bilgiden Bilgeliğe"},{"no":8,"ad":"Veri Türleri, Kaynakları ve Kalite Ölçütleri"},{"no":9,"ad":"Veri Ön Yargısı, Temsiliyet ve Mahremiyet"},{"no":10,"ad":"Makine Öğrenmesine Giriş"},{"no":11,"ad":"Derin Öğrenme ve Yapay Sinir Ağları"},{"no":12,"ad":"Bilgisayarla Görü: Piksellerden Anlama"},{"no":13,"ad":"Doğal Dil İşleme ve Büyük Dil Modelleri"},{"no":14,"ad":"Üretken Yapay Zekâ"},{"no":15,"ad":"Ajan Tabanlı Yapay Zekâ ve Otonomi"},{"no":16,"ad":"İnsan-Yapay Zekâ İş Birliği ve Hibrit Zekâ"},{"no":17,"ad":"Disiplinler Arası Uygulamalar"},{"no":18,"ad":"Etik, Güvenlik, Düzenleme ve Sorumluluk"},{"no":19,"ad":"Yapay Zekâ Okuryazarlığı ve Geleceğin Yetkinlikleri"},{"no":20,"ad":"Yol Haritası: Disipline Göre Öğrenme Planı ve Kapanış Projesi"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Artificial Intelligence: Concept, Definition, and Limits"},{"no":2,"ad":"The Relationship Between Intelligence, Consciousness, and Computation"},{"no":3,"ad":"Types of Artificial Intelligence and Classification Criteria"},{"no":4,"ad":"Interdisciplinary Foundations"},{"no":5,"ad":"Historical Development: From the Thinking Machine to Deep Learning"},{"no":6,"ad":"AI Winters and the Lessons Learned"},{"no":7,"ad":"The Concept of Data: From Data to Information, from Information to Wisdom"},{"no":8,"ad":"Data Types, Sources, and Quality Criteria"},{"no":9,"ad":"Data Bias, Representativeness, and Privacy"},{"no":10,"ad":"Introduction to Machine Learning"},{"no":11,"ad":"Deep Learning and Artificial Neural Networks"},{"no":12,"ad":"Computer Vision: From Pixels to Understanding"},{"no":13,"ad":"Natural Language Processing and Large Language Models"},{"no":14,"ad":"Generative Artificial Intelligence"},{"no":15,"ad":"Agent-Based Artificial Intelligence and Autonomy"},{"no":16,"ad":"Human–AI Collaboration and Hybrid Intelligence"},{"no":17,"ad":"Interdisciplinary Applications"},{"no":18,"ad":"Ethics, Safety, Regulation, and Responsibility"},{"no":19,"ad":"AI Literacy and the Competencies of the Future"},{"no":20,"ad":"Roadmap: A Discipline-Based Learning Plan and Capstone Project"}]},"uretken_yapay_zekaya_giris":{"slug":"uretken_yapay_zekaya_giris","ad":"Üretken Yapay Zekaya Giriş","alt":"Temelden Uygulamaya, RAG'den Ajanlara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Metin, görsel, ses ve videonun nasıl üretildiğini; dil modellerinden RAG, ince ayar, ajanlar ve üretim mimarisine uzanan uygulamalı bir hatla anlatan giriş kitabı.","aciklamaUzun":"Üretken yapay zekâ, bir modelin olasılık dağılımından yeni içerik örneklemesidir; ama bu tek cümlenin arkasında veri hazırlığı, mimari, eğitim, hizalama, çıkarım ve değerlendirme katmanları vardır. Bu kitap katmanları sırayla açar: dil modellerinin nasıl çalıştığını, görsel ve ses modellerinin difüzyonla nasıl üretim yaptığını, bağlam penceresi ve belirteçleme gibi pratik kısıtları, ardından kurumsal kullanımın belkemiği olan RAG, vektör veritabanı, ince ayar, ajan ve yerel model konularını ele alır. Her başlıkta çalıştırılabilir bir akış, beklenen çıktı ve çıktının yorumu bulunur. Kitap, üretken yapay zekâyı bir araç kutusu olarak kullanmak isteyen profesyonelleri, geliştiricileri ve öğrencileri hedefler.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Introduction to Generative AI","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=kfZBEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=pYhEEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_uretken_yapay_zekaya_giris","icindekiler":[{"no":1,"ad":"Üretken Yapay Zekâya Giriş: Kavram ve Konum"},{"no":2,"ad":"Üretken Modellerin Matematiği: Olasılık ve Öğrenme"},{"no":3,"ad":"Dil Modelleri ve Transformer Mimarisi"},{"no":4,"ad":"Belirteçleme, Gömme ve Bağlam Penceresi"},{"no":5,"ad":"Eğitim, Hizalama ve Talimat Takibi"},{"no":6,"ad":"Çıkarım Parametreleri: Sıcaklık, Top-p ve Örnekleme"},{"no":7,"ad":"Metin Üretimi: Özetleme, Yazma ve Çeviri"},{"no":8,"ad":"Görsel Üretimi: Difüzyon Modelleri ve Kontrol Araçları"},{"no":9,"ad":"Ses, Müzik ve Video Üretimi"},{"no":10,"ad":"Çok Kipli Modeller: Görme, Duyma ve Anlama"},{"no":11,"ad":"İstem Tasarımına Giriş: Bağlam, Görev ve Biçim"},{"no":12,"ad":"Retrieval-Augmented Generation: Kurumsal Bilgiyle Üretim"},{"no":13,"ad":"Vektör Veritabanları ve Arama Mimarileri"},{"no":14,"ad":"İnce Ayar, LoRA ve Parametre Verimli Eğitim"},{"no":15,"ad":"RAG ve İnce Ayar Karşılaştırması"},{"no":16,"ad":"Yapay Zekâ Ajanları ve Araç Kullanımı"},{"no":17,"ad":"Yerel ve Açık Kaynak Modellerle Çalışma"},{"no":18,"ad":"Değerlendirme, Güvenlik ve Kötüye Kullanımın Önlenmesi"},{"no":19,"ad":"Maliyet, Gecikme ve Üretim Mimarisi"},{"no":20,"ad":"İzleme, Yönetişim ve Gelecek Eğilimleri"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Generative AI: Concept and Position"},{"no":2,"ad":"The Mathematics of Generative Models: Probability and Learning"},{"no":3,"ad":"Language Models and the Transformer Architecture"},{"no":4,"ad":"Tokenization, Embeddings and the Context Window"},{"no":5,"ad":"Training, Alignment and Instruction Following"},{"no":6,"ad":"Inference Parameters: Temperature, Top-p and Sampling"},{"no":7,"ad":"Text Generation: Summarization, Writing and Translation"},{"no":8,"ad":"Image Generation: Diffusion Models and Control Tools"},{"no":9,"ad":"Audio, Music and Video Generation"},{"no":10,"ad":"Multimodal Models: Seeing, Hearing and Understanding"},{"no":11,"ad":"Introduction to Prompt Design: Context, Task and Format"},{"no":12,"ad":"Retrieval-Augmented Generation: Generation with Institutional Knowledge"},{"no":13,"ad":"Vector Databases and Search Architectures"},{"no":14,"ad":"Fine-Tuning, LoRA and Parameter-Efficient Training"},{"no":15,"ad":"Comparing RAG and Fine-Tuning"},{"no":16,"ad":"AI Agents and Tool Use"},{"no":17,"ad":"Working with Local and Open-Source Models"},{"no":18,"ad":"Evaluation, Safety and Preventing Misuse"},{"no":19,"ad":"Cost, Latency and Production Architecture"},{"no":20,"ad":"Monitoring, Governance and Future Trends"}]},"yapay_zekada_kolaylastirici_araclar":{"slug":"yapay_zekada_kolaylastirici_araclar","ad":"Yapay Zekada Kolaylaştırıcı Araçlar","alt":"Komuttan Çıktıya, Çıktıdan Denetime","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Yazılım geliştirme, görsel, video ve ses üretiminde yapay zekâ araçları.","aciklamaUzun":"Bu kitap, günlük işte yapay zekâ araçlarını kullanmayı uçtan uca kurar: doğru aracı seçmek, net komut yazmak, kod ve görsel üretmek, video ve ses hazırlamak, veriyi analiz etmek, çıktıyı doğrulamak ve teslim etmek. Her bölüm önce kavramı tanımlar, sonra günlük işten bir örnek verir, en sonunda kararın gerekçesini açıklar. Örnekler ChatGPT, Gemini, Claude Code, Imagen, Veo ve metin okuma araçlarından seçilmiştir; anlatım araç adına değil iş türüne bağlıdır. Kod bölümleri imza, açıklama ve test üçlüsüyle ilerler; ajan bölümü izin, küçük diff ve insan onayı kurallarını verir. Görsel ve video bölümleri komutun beş parçasını, tohum ve referansla tutarlılığı gösterir. Ses bölümü metin hazırlığından teslim düzeyine kadar uzanır. Veri bölümü, üretilen kodun ve sayının nasıl doğrulanacağını anlatır. Doğrulama, halüsinasyon ve güvenlik bölümü, yapay zekâ kullanımının bedelini açıkça yazar. Etik bölümünde telif, yanlılık ve kurumsal politika ele alınır. Kitap, yeni başlayanlardan kurumsal politika yazan yöneticilere kadar geniş bir okura hitap eder. Her bölümün sonunda değerlendirme soruları ve açıklamalı cevaplar bulunur.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Facilitator Tools in Artificial Intelligence","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=ucwyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=PYlEEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_yapay_zekada_kolaylastirici_araclar","icindekiler":[{"no":1,"ad":"Yapay Zekâ Araçlarına Giriş"},{"no":2,"ad":"Dil Modelleri Nasıl Çalışır?"},{"no":3,"ad":"İyi Komut Yazmak"},{"no":4,"ad":"Bağlam ve Bellek Yönetimi"},{"no":5,"ad":"Kod Yazma: ChatGPT"},{"no":6,"ad":"Claude Code ile Ajan Çalışma"},{"no":7,"ad":"Gemini ile Çok Kipli Çalışma"},{"no":8,"ad":"Kod İncelemesi ve Hata Ayıklama"},{"no":9,"ad":"Test ve Dokümantasyon Üretimi"},{"no":10,"ad":"Görsel Oluşturma: Temeller"},{"no":11,"ad":"Görsel Oluşturma: İleri Teknikler"},{"no":12,"ad":"Video Oluşturma"},{"no":13,"ad":"Ses, Müzik ve Konuşma"},{"no":14,"ad":"Sunum, Belge ve Rapor"},{"no":15,"ad":"Veri Analizi ve Raporlama"},{"no":16,"ad":"Ajanlar ve Otomasyon"},{"no":17,"ad":"Kendi İş Akışını Kurmak"},{"no":18,"ad":"Doğrulama, Halüsinasyon ve Güvenlik"},{"no":19,"ad":"Etik, Telif ve Kurumsal Kullanım"},{"no":20,"ad":"Proje: Uçtan Uca Yapay Zekâ İş Akışı"}],"icindekilerEn":[{"no":1,"ad":"Introduction to AI Tools"},{"no":2,"ad":"How Do Language Models Work?"},{"no":3,"ad":"Writing Good Prompts"},{"no":4,"ad":"Context and Memory Management"},{"no":5,"ad":"Writing Code: ChatGPT"},{"no":6,"ad":"Agentic Work with Claude Code"},{"no":7,"ad":"Multimodal Work with Gemini"},{"no":8,"ad":"Code Review and Debugging"},{"no":9,"ad":"Test and Documentation Generation"},{"no":10,"ad":"Image Generation: Fundamentals"},{"no":11,"ad":"Image Generation: Advanced Techniques"},{"no":12,"ad":"Video Generation"},{"no":13,"ad":"Audio, Music, and Speech"},{"no":14,"ad":"Presentations, Documents, and Reports"},{"no":15,"ad":"Data Analysis and Reporting"},{"no":16,"ad":"Agents and Automation"},{"no":17,"ad":"Building Your Own Workflow"},{"no":18,"ad":"Verification, Hallucination, and Security"},{"no":19,"ad":"Ethics, Copyright, and Corporate Use"},{"no":20,"ad":"Project: End-to-End AI Workflow"}]},"derin_ogrenme":{"slug":"derin_ogrenme","ad":"Derin Öğrenme","alt":"Sinir Ağlarının Matematiğinden Üretime","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Sinir ağı mimarileri, geri yayılım, CNN, RNN ve Transformer modelleri.","aciklamaUzun":"Bu kitap, bir yapay nöronun ağırlıklı toplamından başlayıp servise alınmış bir görüntü modeline uzanan tek bir öğrenme hattı kurar. Her konu önce matematiksel olarak tanımlanır, sonra küçük bir örnekle elle hesaplanır, en sonunda kodla doğrulanır. Geri yayılım, zincir kuralı üzerinden adım adım türetilir; kara kutu olarak bırakılmaz. Evrişimli ağlar, görüntü üzerinde tensör boyutları takip edilerek anlatılır. Dizilim modelleri ve dikkat mekanizması, Transformer mimarisiyle bağlantılı biçimde işlenir. Eğitim döngüsü, kayıp fonksiyonu ve en iyileyici seçimleri karşılaştırmalı olarak sunulur. Aşırı öğrenme, düzenlileştirme ve veri artırma konuları ölçümle birlikte ele alınır. Model değerlendirme ve hata analizi, yayına alma kararının parçası olarak anlatılır. Her bölümde kod örnekleri eksiksiz verilir ve çıktıları yorumlanır. Bölüm sonu soruları, kavramı kendi verinizde denemeniz için tasarlanmıştır. Kitap, temel istatistik ve Python bilen okuru hedefler.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Deep Learning","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=cLcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=_lNFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_derin_ogrenme","icindekiler":[{"no":1,"ad":"Derin Öğrenmeye Giriş ve Tarihsel Gelişim"},{"no":2,"ad":"Makine Öğrenmesinden Derin Öğrenmeye"},{"no":3,"ad":"Nöron Modeli ve Algılayıcı"},{"no":4,"ad":"Çok Katmanlı Ağlar ve İleri Yayılım"},{"no":5,"ad":"Aktivasyon Fonksiyonları"},{"no":6,"ad":"Kayıp Fonksiyonları ve Eğitim Döngüsü"},{"no":7,"ad":"Geri Yayılım ve Otomatik Türev"},{"no":8,"ad":"Gradyan İnişi ve Optimizasyon"},{"no":9,"ad":"Aşırı Öğrenme ve Düzenlileştirme"},{"no":10,"ad":"Normalizasyon ve Başlatma"},{"no":11,"ad":"Veri Hazırlama ve Çoğaltma"},{"no":12,"ad":"Evrişimli Sinir Ağları"},{"no":13,"ad":"CNN Mimarileri ve Transfer Öğrenme"},{"no":14,"ad":"Yinelemeli Ağlar"},{"no":15,"ad":"Dikkat ve Transformer"},{"no":16,"ad":"Büyük Dil Modelleri ve İstem Mühendisliği"},{"no":17,"ad":"Otokodlayıcılar ve Üretken Modeller"},{"no":18,"ad":"Pekiştirmeli Öğrenme"},{"no":19,"ad":"Değerlendirme, Yorumlanabilirlik ve Etik"},{"no":20,"ad":"Uçtan Uca Proje"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Deep Learning and Historical Development"},{"no":2,"ad":"From Machine Learning to Deep Learning"},{"no":3,"ad":"Neuron Model and Perceptron"},{"no":4,"ad":"Multilayer Networks and Forward Propagation"},{"no":5,"ad":"Activation Functions"},{"no":6,"ad":"Loss Functions and the Training Loop"},{"no":7,"ad":"Backpropagation and Automatic Differentiation"},{"no":8,"ad":"Gradient Descent and Optimization"},{"no":9,"ad":"Overfitting and Regularization"},{"no":10,"ad":"Normalization and Initialization"},{"no":11,"ad":"Data Preparation and Augmentation"},{"no":12,"ad":"Convolutional Neural Networks"},{"no":13,"ad":"CNN Architectures and Transfer Learning"},{"no":14,"ad":"Recurrent Networks"},{"no":15,"ad":"Attention and the Transformer"},{"no":16,"ad":"Large Language Models and Prompt Engineering"},{"no":17,"ad":"Autoencoders and Generative Models"},{"no":18,"ad":"Reinforcement Learning"},{"no":19,"ad":"Evaluation, Interpretability and Ethics"},{"no":20,"ad":"End-to-End Project"}]},"makine_ogrenimi":{"slug":"makine_ogrenimi","ad":"Makine Öğrenimi","alt":"Veriden Modele, Modelden Karara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Gözetimli ve gözetimsiz öğrenme, model değerlendirme ve özellik mühendisliği.","aciklamaUzun":"Bu kitap, makine öğrenmesini bir araç kutusu olarak değil, karar süreci olarak öğretir. Gözetimli öğrenme, sınıflandırma ve regresyon ayrımıyla başlar. Özellik mühendisliği, veriyi tanımanın ilk adımı olarak ele alınır. Model seçimi, çapraz doğrulama ve ölçüt seçimi birlikte işlenir. Aşırı öğrenme ve alt öğrenme, öğrenme eğrileriyle görselleştirilir. Gözetimsiz öğrenmede kümeleme ve boyut indirgeme konuları uygulamalı anlatılır. Veri sızıntısı, gerçek projelerde en sık yapılan hata olarak ayrıca vurgulanır. Model yorumlanabilirliği, sonucun iş diline çevrilmesi bağlamında sunulur. Her bölümde kod örnekleri eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, kavramı kendi veri kümenizde denemeniz için hazırlanmıştır. Kitap, temel Python ve istatistik bilen okuru hedefler. Amacı, model kurmaktan çok doğru modeli seçmeyi öğretmektir.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Machine Learning","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=XrcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=MlRFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_makine_ogrenimi","icindekiler":[{"no":1,"ad":"Makine Öğrenimine Giriş"},{"no":2,"ad":"Python Ekosistemi ve Araçlar"},{"no":3,"ad":"Öğrenme Türleri"},{"no":4,"ad":"Makine Öğrenimi Süreci"},{"no":5,"ad":"Veri Keşfi ve Kalite"},{"no":6,"ad":"Öznitelik Mühendisliği ve Ölçekleme"},{"no":7,"ad":"Eğitim, Test ve Çapraz Doğrulama"},{"no":8,"ad":"Doğrusal Regresyon"},{"no":9,"ad":"Lojistik Regresyon"},{"no":10,"ad":"K-En Yakın Komşuluk"},{"no":11,"ad":"Naive Bayes"},{"no":12,"ad":"Destek Vektör Makineleri"},{"no":13,"ad":"Karar Ağaçları"},{"no":14,"ad":"Topluluk Yöntemleri"},{"no":15,"ad":"K-Means Kümeleme"},{"no":16,"ad":"Hiyerarşik Kümeleme ve DBSCAN"},{"no":17,"ad":"Birliktelik Kuralları"},{"no":18,"ad":"Boyut İndirgeme"},{"no":19,"ad":"Model Değerlendirme ve Seçimi"},{"no":20,"ad":"Uçtan Uca Proje"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Machine Learning"},{"no":2,"ad":"The Python Ecosystem and Tools"},{"no":3,"ad":"Learning Types"},{"no":4,"ad":"The Machine Learning Process"},{"no":5,"ad":"Data Exploration and Quality"},{"no":6,"ad":"Feature Engineering and Scaling"},{"no":7,"ad":"Training, Test, and Cross-Validation"},{"no":8,"ad":"Linear Regression"},{"no":9,"ad":"Logistic Regression"},{"no":10,"ad":"K-Nearest Neighbors"},{"no":11,"ad":"Naive Bayes"},{"no":12,"ad":"Support Vector Machines"},{"no":13,"ad":"Decision Trees"},{"no":14,"ad":"Ensemble Methods"},{"no":15,"ad":"K-Means Clustering"},{"no":16,"ad":"Hierarchical Clustering and DBSCAN"},{"no":17,"ad":"Association Rules"},{"no":18,"ad":"Dimensionality Reduction"},{"no":19,"ad":"Model Evaluation and Selection"},{"no":20,"ad":"End-to-End Project"}]},"yapay_zeka":{"slug":"yapay_zeka","ad":"Yapay Zeka","alt":"Aramadan Öğrenmeye, Modelden Karara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Arama, bilgi gösterimi, öğrenme, dil, görü ve üretken modeller.","aciklamaUzun":"Bu kitap, yapay zekâyı tek bir teknik olarak değil, bir problem çözme alanı olarak tanıtır. Arama algoritmaları, durum uzayı ve sezgisel yaklaşımlarla başlar. Bilgi gösterimi ve çıkarım, kural tabanlı sistemler üzerinden anlatılır. Olasılık ve belirsizlik, karar vermenin temeli olarak işlenir. Öğrenme konusu, makine öğrenmesine köprü kuracak biçimde verilir. Doğal dil işleme, metin temsilleri ve dil modelleriyle birlikte ele alınır. Görü ve algılama, görüntü işlemenin temel adımlarıyla tanıtılır. Üretken modeller, olanaklar ve sınırlar birlikte tartışılarak sunulur. Etik konular, veri mahremiyeti ve yanlılık başlıklarıyla ayrı bir bölümde işlenir. Her bölümde kavram, örnek ve kod birlikte verilir. Bölüm sonu soruları, konuyu derinleştirmek isteyen okura yol gösterir. Kitap, alana yeni giren ve bütünsel bir harita arayan okur için yazılmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Artificial Intelligence","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=dLcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=VFRFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_yapay_zeka","icindekiler":[{"no":1,"ad":"Yapay Zekaya Giriş"},{"no":2,"ad":"Arama Algoritmaları"},{"no":3,"ad":"Sezgisel Arama ve A*"},{"no":4,"ad":"Oyun Oynama ve Minimax"},{"no":5,"ad":"Kısıt Sağlama Problemleri"},{"no":6,"ad":"Mantık ve Bilgi Gösterimi"},{"no":7,"ad":"Kural Tabanlı Uzman Sistemler"},{"no":8,"ad":"Olasılık ve Bayes Ağları"},{"no":9,"ad":"Bulanık Mantık"},{"no":10,"ad":"Doğal Dil İşleme"},{"no":11,"ad":"Kelime Temsilleri"},{"no":12,"ad":"Derin Öğrenme ve Dönüştürücüler"},{"no":13,"ad":"Üretken Yapay Zeka"},{"no":14,"ad":"Bilgisayarlı Görü"},{"no":15,"ad":"Evrişimli Sinir Ağları"},{"no":16,"ad":"Ses İşleme"},{"no":17,"ad":"Öneri Sistemleri"},{"no":18,"ad":"Pekiştirmeli Öğrenme"},{"no":19,"ad":"Yapay Zeka Ajanları"},{"no":20,"ad":"Etik, Güvenlik ve Üretim"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Artificial Intelligence"},{"no":2,"ad":"Search Algorithms"},{"no":3,"ad":"Heuristic Search and A*"},{"no":4,"ad":"Game Playing and Minimax"},{"no":5,"ad":"Constraint Satisfaction Problems"},{"no":6,"ad":"Logic and Knowledge Representation"},{"no":7,"ad":"Rule-Based Expert Systems"},{"no":8,"ad":"Probability and Bayesian Networks"},{"no":9,"ad":"Fuzzy Logic"},{"no":10,"ad":"Natural Language Processing"},{"no":11,"ad":"Word Representations"},{"no":12,"ad":"Deep Learning and Transformers"},{"no":13,"ad":"Generative Artificial Intelligence"},{"no":14,"ad":"Computer Vision"},{"no":15,"ad":"Convolutional Neural Networks"},{"no":16,"ad":"Audio Processing"},{"no":17,"ad":"Recommender Systems"},{"no":18,"ad":"Reinforcement Learning"},{"no":19,"ad":"Artificial Intelligence Agents"},{"no":20,"ad":"Ethics, Security, and Production"}]},"yapay_zeka_etigi":{"slug":"yapay_zeka_etigi","ad":"Yapay Zeka Etiği","alt":"İlkelerden Karara, Riskten Hesap Verebilirliğe","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Yapay zekâ etiğini klasik etik kuramlardan başlayıp adalet, şeffaflık, gizlilik, güvenlik, sağlık, eğitim, çalışma ve medya başlıklarında somut ikilemlerle ele alan kapsamlı bir inceleme.","aciklamaUzun":"Yapay zekâ etiği, soyut ilkelerin listesinden ibaret değildir; bir sistem tasarlanırken verilen küçük kararların kimin lehine ve kimin aleyhine sonuç doğurduğunu görmekle ilgilidir. Bu kitap etik kuramları (faydacılık, deontoloji, erdem etiği, adalet yaklaşımları) somut teknoloji ikilemlerine bağlar; uluslararası ilkeleri, kurumsal yönetişimi ve etki değerlendirmesini araçlarıyla birlikte anlatır. Önyargı, şeffaflık, hesap verebilirlik, gizlilik, otonom araçlar, askerî kullanım, sağlık, eğitim, çalışma yaşamı, dezenformasyon ve üretken yapay zekâ telifi gibi başlıklar vaka çözümlemeleriyle işlenir. Kitap, teknoloji geliştiren, denetleyen ve öğreten herkes için etik karar verme alışkanlığı kazandırmayı amaçlar.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Artificial Intelligence Ethics","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=2fZBEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=tlRFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":800,"urunId":"kitap_yapay_zeka_etigi","icindekiler":[{"no":1,"ad":"Etik, Ahlak ve Yapay Zekâ Etiğine Giriş"},{"no":2,"ad":"Yapay Zekâ Tanımları, Paydaşlar ve Risk Haritası"},{"no":3,"ad":"Etik İkilemler: Faydacılık, Deontoloji ve Erdem Etiği"},{"no":4,"ad":"Otonom Araçlar ve Ahlaki Tercih Problemleri"},{"no":5,"ad":"Yapay Zekânın Amacı ve Değer Hizalama Sorunu"},{"no":6,"ad":"Uluslararası Yapay Zekâ İlkeleri: OECD, UNESCO ve AB"},{"no":7,"ad":"Adalet, Ayrımcılık ve Önyargı"},{"no":8,"ad":"Şeffaflık, Açıklanabilirlik ve Hesap Verebilirlik"},{"no":9,"ad":"Gizlilik, Gözetim ve Veri Etiği"},{"no":10,"ad":"Güvenlik, Otonomi ve Askerî Yapay Zekâ Etiği"},{"no":11,"ad":"Sağlık ve Tıpta Yapay Zekâ Etiği"},{"no":12,"ad":"Eğitimde Yapay Zekâ Etiği"},{"no":13,"ad":"Çalışma Yaşamı ve Ekonomik Adalet"},{"no":14,"ad":"Medya, Dezenformasyon ve Derin Sahtecilik"},{"no":15,"ad":"Üretken Yapay Zekâ ve Telif Etiği"},{"no":16,"ad":"Çocuklar, Kırılgan Gruplar ve Dijital Refah"},{"no":17,"ad":"Çevresel Etki ve Sürdürülebilirlik"},{"no":18,"ad":"Kurumsal Etik Yönetişimi ve Etki Değerlendirmesi"},{"no":19,"ad":"Yapay Zekâ Etiği Öğretimi ve Okuryazarlık"},{"no":20,"ad":"Katılım, Düzenleme ve Geleceğin Etiği"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Ethics, Morality, and AI Ethics"},{"no":2,"ad":"AI Definitions, Stakeholders, and the Risk Map"},{"no":3,"ad":"Ethical Dilemmas: Utilitarianism, Deontology, and Virtue Ethics"},{"no":4,"ad":"Autonomous Vehicles and Moral Preference Problems"},{"no":5,"ad":"The Purpose of AI and the Value Alignment Problem"},{"no":6,"ad":"International AI Principles: OECD, UNESCO, and the EU"},{"no":7,"ad":"Justice, Discrimination, and Bias"},{"no":8,"ad":"Transparency, Explainability, and Accountability"},{"no":9,"ad":"Privacy, Surveillance, and Data Ethics"},{"no":10,"ad":"Security, Autonomy, and the Ethics of Military AI"},{"no":11,"ad":"AI Ethics in Health and Medicine"},{"no":12,"ad":"AI Ethics in Education"},{"no":13,"ad":"Working Life and Economic Justice"},{"no":14,"ad":"Media, Disinformation, and Deepfakes"},{"no":15,"ad":"Generative AI and the Ethics of Copyright"},{"no":16,"ad":"Children, Vulnerable Groups, and Digital Well-being"},{"no":17,"ad":"Environmental Impact and Sustainability"},{"no":18,"ad":"Institutional Ethics Governance and Impact Assessment"},{"no":19,"ad":"Teaching AI Ethics and Literacy"},{"no":20,"ad":"Participation, Regulation, and the Ethics of the Future"}]},"prompt_muhendisligi":{"slug":"prompt_muhendisligi","ad":"Prompt Mühendisliği","alt":"Bağlamdan Denetime, Kalıptan Güvenliğe","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Büyük dil modellerinden güvenilir çıktı almak için istem tasarımını, ileri kalıpları, yapılandırılmış çıktıyı, RAG ve ajan istemlerini, güvenlik ve değerlendirme yöntemlerini öğreten uygulamalı kılavuz.","aciklamaUzun":"Prompt mühendisliği, bir modele ne söyleneceğini değil, hangi bağlamda, hangi sınırlarla ve hangi doğrulama adımlarıyla ne yaptırılacağını tasarlama işidir. Bu kitap, dil modellerinin temel çalışma ilkelerinden başlayıp istem kalıplarını, sistem talimatlarını, çıktı biçimi zorlamayı, derin araştırma akışlarını, halüsinasyon denetimini, yapılandırılmış bilgi çıkarımını, çok kipli istemleri ve ajan döngülerini sırayla kurar. Her kalıp bir iş senaryosuyla, tam istem örneğiyle, beklenen çıktıyla ve zayıf noktalarıyla birlikte verilir. İstem güvenliği, enjeksiyon saldırıları, değerlendirme ölçütleri ve sürüm yönetimi ayrı bölümlerde ele alınır. Kitap, dil modellerini günlük işinde kullanan herkes için sistematik bir başvuru ve alıştırma kaynağıdır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Prompt Engineering","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=__ZBEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=MlVFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_prompt_muhendisligi","icindekiler":[{"no":1,"ad":"Prompt Mühendisliğine Giriş ve Üretken Yapay Zekâ Nasıl Çalışır?"},{"no":2,"ad":"Prompt Temelleri: Rol, Bağlam, Görev ve Biçim"},{"no":3,"ad":"Temel Kalıplar: Sıfır Örnek, Az Örnek ve Zincir Düşünme"},{"no":4,"ad":"İleri Kalıplar: Adım Adım, Öz-Tutarlılık ve Ağaç Düşünme"},{"no":5,"ad":"Kısıtlar, Örnek Tabanlı Yaklaşımlar ve Çıktı Formatı Zorlama"},{"no":6,"ad":"Sistem Talimatları ve Rol Tanımlama"},{"no":7,"ad":"Derin Araştırma Promptları ve Kaynak Sentezi"},{"no":8,"ad":"Halüsinasyon Engelleyici Promptlar ve Doğrulama"},{"no":9,"ad":"Belgelerden Bilgi Çıkarma ve Yapılandırılmış Çıktı"},{"no":10,"ad":"Yaratıcı Yazma, Üslup ve Ses Taklidi"},{"no":11,"ad":"Promptlarla Kod Üretimi, İnceleme ve Hata Ayıklama"},{"no":12,"ad":"Veri Analizi, Tablo Yorumlama ve Raporlama Promptları"},{"no":13,"ad":"Görsel, Ses ve Çok Kipli Promptlar"},{"no":14,"ad":"Eğitim ve Öğretim İçin Prompt Tasarımı"},{"no":15,"ad":"İş Süreçleri: Müşteri Hizmetleri, Satış ve İnsan Kaynakları"},{"no":16,"ad":"RAG Promptları ve Bağlama Sadakat"},{"no":17,"ad":"Ajan Promptları: Planlama, Araç Seçimi ve Döngü Kontrolü"},{"no":18,"ad":"Prompt Güvenliği: Enjeksiyon, Sızıntı ve Kötüye Kullanım"},{"no":19,"ad":"Prompt Değerlendirme, Test ve Sürüm Yönetimi"},{"no":20,"ad":"Prompt Kütüphanesi, Kariyer ve Gelecek"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Prompt Engineering and How Generative AI Works"},{"no":2,"ad":"Prompt Fundamentals: Role, Context, Task, and Format"},{"no":3,"ad":"Basic Patterns: Zero-Shot, Few-Shot, and Chain-of-Thought"},{"no":4,"ad":"Advanced Patterns: Step by Step, Self-Consistency, and Tree of Thought"},{"no":5,"ad":"Constraints, Example-Based Approaches, and Output Format Enforcement"},{"no":6,"ad":"System Instructions and Role Definition"},{"no":7,"ad":"Deep Research Prompts and Source Synthesis"},{"no":8,"ad":"Hallucination-Preventing Prompts and Verification"},{"no":9,"ad":"Information Extraction from Documents and Structured Output"},{"no":10,"ad":"Creative Writing, Style, and Voice Imitation"},{"no":11,"ad":"Code Generation, Review, and Debugging with Prompts"},{"no":12,"ad":"Data Analysis, Table Interpretation, and Reporting Prompts"},{"no":13,"ad":"Visual, Audio, and Multimodal Prompts"},{"no":14,"ad":"Prompt Design for Education and Training"},{"no":15,"ad":"Business Processes: Customer Service, Sales, and Human Resources"},{"no":16,"ad":"RAG Prompts and Fidelity to Context"},{"no":17,"ad":"Agent Prompts: Planning, Tool Selection, and Loop Control"},{"no":18,"ad":"Prompt Security: Injection, Leakage, and Misuse"},{"no":19,"ad":"Prompt Evaluation, Testing, and Version Management"},{"no":20,"ad":"Prompt Library, Career, and the Future"}]},"dogal_dil_isleme_ve_diyalog_sistemleri":{"slug":"dogal_dil_isleme_ve_diyalog_sistemleri","ad":"Doğal Dil İşleme ve Diyalog Sistemleri","alt":"Dil Biliminden Sohbet Robotlarına, Ön İşlemeden Büyük Dil Modellerine","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"İnsan dilini yazılı ve sözlü biçimde işleyen sistemlerin temellerini, klasik yöntemlerden Transformer ve modern diyalog sistemlerine uzanan bütüncül bir hatla anlatan uygulamalı kılavuz.","aciklamaUzun":"Bu kitap, doğal dil işlemeyi dil bilimi temellerinden başlayıp diyalog sistemlerine uzanan tek bir mühendislik hattı olarak ele alır. Metnin nasıl normalleştirildiğini, belirteçlere ayrıldığını ve köklerine indirgendiğini; istatistiksel dil modellerinin olasılık hesabını; kelime çantasından TF-IDF'ye, Word2Vec'ten FastText'e dağıtık temsilleri; metin sınıflandırma, varlık tanıma, ayrıştırma, anlam çözümleme, soru cevaplama, özetleme, çeviri ve konuşma teknolojilerini uygulamalı örneklerle işler. Ardından diyalog sistemlerine geçer: niyet tanıma, slot doldurma, diyalog durum yönetimi, kural tabanlı ve açık alan sohbet robotları, doğal dil üretimi, kişilik tasarımı, RAG, büyük dil modelleri, değerlendirme, güvenlik ve etik başlıklarını gerçekçi senaryolarla sınar. Her bölüm tanımla başlar, örnekle somutlaşır, çıktıyı yorumlar ve sık yapılan hatayı gerekçesiyle birlikte gösterir.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Natural Language Processing and Dialogue Systems","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=b_hBEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=GVdFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_dogal_dil_isleme_ve_diyalog_sistemleri","icindekiler":[{"no":1,"ad":"Doğal Dil İşleme ve Diyalog Sistemlerine Giriş"},{"no":2,"ad":"Dil Bilimi Temelleri: Sesbilim, Biçimbilim, Sözdizim ve Anlambilim"},{"no":3,"ad":"Metin Ön İşleme: Normalizasyon, Belirteçleme ve Kök Çıkarma"},{"no":4,"ad":"Dil Modelleri ve İstatistiksel Temeller: N-gram, Entropi ve Perplexity"},{"no":5,"ad":"Dağıtık Temsiller: Kelime Çantası, TF-IDF, Word2Vec, GloVe ve FastText"},{"no":6,"ad":"Metin Sınıflandırma: Duygu Analizi, Spam Tespiti ve Zehirlilik"},{"no":7,"ad":"Adlandırılmış Varlık Tanıma ve Dizi Etiketleme"},{"no":8,"ad":"Sözdizimsel Ayrıştırma ve Bağımlılık Analizi"},{"no":9,"ad":"Anlamsal Analiz: Varlık Bağlama, Rol Etiketleme ve Çıkarım"},{"no":10,"ad":"Soru Cevaplama Sistemleri: Açık Alan, Çoktan Seçmeli ve Bilgi Çıkarımı"},{"no":11,"ad":"Metin Özetleme: Çıkarımsal ve Üretici Yaklaşımlar"},{"no":12,"ad":"Makine Çevirisi ve Diller Arası Aktarım"},{"no":13,"ad":"Konuşma Tanıma ve Konuşma Sentezi"},{"no":14,"ad":"Derin Öğrenmeden Transformer'a: RNN, LSTM, Dikkat ve BERT"},{"no":15,"ad":"Diyalog Sistemlerine Giriş: Türler, Yapı Taşları ve Tarihçe"},{"no":16,"ad":"Niyet Tanıma, Slot Doldurma ve Diyalog Durum Yönetimi"},{"no":17,"ad":"Kural Tabanlı ve Açık Alan Sohbet Robotları"},{"no":18,"ad":"Diyalogda Doğal Dil Üretimi ve Kişilik Tasarımı"},{"no":19,"ad":"RAG, Büyük Dil Modelleri ve Modern Diyalog Sistemleri"},{"no":20,"ad":"Değerlendirme, Güvenlik, Etik ve Gelecek"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Natural Language Processing and Dialogue Systems"},{"no":2,"ad":"Foundations of Linguistics: Phonetics, Morphology, Syntax and Semantics"},{"no":3,"ad":"Text Preprocessing: Normalization, Tokenization and Stemming"},{"no":4,"ad":"Language Models and Statistical Foundations: N-gram, Entropy and Perplexity"},{"no":5,"ad":"Distributed Representations: Bag of Words, TF-IDF, Word2Vec, GloVe and FastText"},{"no":6,"ad":"Text Classification: Sentiment Analysis, Spam Detection and Toxicity"},{"no":7,"ad":"Named Entity Recognition and Sequence Labelling"},{"no":8,"ad":"Syntactic Parsing and Dependency Analysis"},{"no":9,"ad":"Semantic Analysis: Entity Linking, Role Labelling and Inference"},{"no":10,"ad":"Question Answering Systems: Open Domain, Multiple Choice and Information Extraction"},{"no":11,"ad":"Text Summarization: Extractive and Generative Approaches"},{"no":12,"ad":"Machine Translation and Cross-Lingual Transfer"},{"no":13,"ad":"Speech Recognition and Speech Synthesis"},{"no":14,"ad":"From Deep Learning to the Transformer: RNN, LSTM, Attention and BERT"},{"no":15,"ad":"Introduction to Dialogue Systems: Types, Building Blocks and History"},{"no":16,"ad":"Intent Recognition, Slot Filling and Dialogue State Management"},{"no":17,"ad":"Rule-Based and Open-Domain Chatbots"},{"no":18,"ad":"Natural Language Generation in Dialogue and Personality Design"},{"no":19,"ad":"RAG, Large Language Models and Modern Dialogue Systems"},{"no":20,"ad":"Evaluation, Safety, Ethics and the Future"}]},"yapay_sinir_agi":{"slug":"yapay_sinir_agi","ad":"Yapay Sinir Ağı","alt":"Nörondan Derin Ağlara, Teoriden Üretime","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Tek nörondan Transformer'a uzanan, matematiği ve kodu birlikte kuran uygulamalı yapay sinir ağı kılavuzu.","aciklamaUzun":"Bu kitap yapay sinir ağlarını hazır kütüphane çağrıları olarak değil, adım adım kurulan bir hesap makinesi gibi öğretir. Tek nöronun ağırlıklı toplamından başlar; aktivasyon, kayıp, gradyan inişi ve geri yayılımı elle hesaplanabilir örneklerle açar. Ardından çok katmanlı ağlar, başlatma, normalizasyon, düzenlileştirme ve optimizasyon konularını tek bir eğitim döngüsünde birleştirir. Evrişimli ağlar, tekrarlayan ağlar, dikkat mekanizması ve Transformer mimarisi tensör boyutları takip edilerek anlatılır. Üretken modeller, pekiştirmeli öğrenme, model sıkıştırma ve yorumlanabilirlik ayrı bölümlerde ele alınır. Her konu çalıştırılabilir Python koduyla gösterilir, çıktısı yorumlanır ve gerçek bir iş senaryosuyla sınanır. Kitap, temel Python ve lise düzeyinde matematik bilen okuru hedefler; hiçbir formülü kara kutu olarak bırakmaz.","bolum":43,"ucretsiz":4,"yuzde":9,"dil":"Türkçe","adEn":"Artificial Neural Network","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=tio9EgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=kVdFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_yapay_sinir_agi","icindekiler":[{"no":1,"ad":"Yapay Sinir Ağı Nedir?"},{"no":2,"ad":"Matematik Temeli: Vektör, Matris, Türev"},{"no":3,"ad":"Tensörler ve NumPy ile Hesap"},{"no":4,"ad":"Doğrusal Modelden Nörona"},{"no":5,"ad":"Aktivasyon Fonksiyonları"},{"no":6,"ad":"Kayıp Fonksiyonları"},{"no":7,"ad":"Gradyan İnişi ve Varyantları"},{"no":8,"ad":"Geri Yayılım: Zincir Kuralının Ölçeklenmesi"},{"no":9,"ad":"Sıfırdan Bir Ağ: NumPy ile MLP"},{"no":10,"ad":"PyTorch'a Giriş"},{"no":11,"ad":"Eğitim Döngüsü ve Hiperparametreler"},{"no":12,"ad":"Ağırlık Başlatma"},{"no":13,"ad":"Normalizasyon: Batch, Layer, Group"},{"no":14,"ad":"Düzenlileştirme ve Aşırı Öğrenme"},{"no":15,"ad":"Optimizasyon Algoritmaları"},{"no":16,"ad":"Öğrenme Oranı Zamanlayıcıları"},{"no":17,"ad":"Değerlendirme ve Çapraz Doğrulama"},{"no":18,"ad":"Veri Hattı ve Ön İşleme"},{"no":19,"ad":"Dengesiz Sınıf ve Metrikler"},{"no":20,"ad":"Evrişimli Ağlar: Temel"},{"no":21,"ad":"CNN Mimarileri: VGG, ResNet ve Ötesi"},{"no":22,"ad":"Transfer Öğrenme"},{"no":23,"ad":"Görüntü Artırma ve Yoğun Tahmin"},{"no":24,"ad":"Tekrarlayan Ağlar"},{"no":25,"ad":"LSTM ve GRU: Kapılar"},{"no":26,"ad":"Diziden Diziye ve Dikkat"},{"no":27,"ad":"Transformer Mimarisi"},{"no":28,"ad":"Gömme Vektörleri"},{"no":29,"ad":"Dil Modelleri ve Üretim"},{"no":30,"ad":"Otokodlayıcılar ve VAE"},{"no":31,"ad":"Çekişmeli Üretici Ağlar"},{"no":32,"ad":"Difüzyon Modelleri"},{"no":33,"ad":"Pekiştirmeli Öğrenme"},{"no":34,"ad":"Derin Pekiştirmeli Öğrenme"},{"no":35,"ad":"Model Sıkıştırma ve Hızlandırma"},{"no":36,"ad":"Yorumlanabilirlik"},{"no":37,"ad":"Hata Ayıklama ve Tanılama"},{"no":38,"ad":"Etik, Önyargı ve Gizlilik"},{"no":39,"ad":"Üretime Alma ve İzleme"},{"no":40,"ad":"Kapanış Projesi: Uçtan Uca Görüntü Sınıflandırıcı"},{"no":41,"ad":"Sık Sorulan Sorular ve Yanlış İnançlar"},{"no":42,"ad":"Alıştırmalar ve Çözümler"},{"no":43,"ad":"Hızlı Başvuru"}],"icindekilerEn":[{"no":1,"ad":"What Is an Artificial Neural Network?"},{"no":2,"ad":"Mathematical Foundations: Vector, Matrix, Derivative"},{"no":3,"ad":"Tensors and Computation with NumPy"},{"no":4,"ad":"From Linear Model to Neuron"},{"no":5,"ad":"Activation Functions"},{"no":6,"ad":"Loss Functions"},{"no":7,"ad":"Gradient Descent and Its Variants"},{"no":8,"ad":"Backpropagation: Scaling the Chain Rule"},{"no":9,"ad":"A Network from Scratch: MLP with NumPy"},{"no":10,"ad":"Introduction to PyTorch"},{"no":11,"ad":"The Training Loop and Hyperparameters"},{"no":12,"ad":"Weight Initialization"},{"no":13,"ad":"Normalization: Batch, Layer, Group"},{"no":14,"ad":"Regularization and Overfitting"},{"no":15,"ad":"Optimization Algorithms"},{"no":16,"ad":"Learning Rate Schedulers"},{"no":17,"ad":"Evaluation and Cross-Validation"},{"no":18,"ad":"Data Pipeline and Preprocessing"},{"no":19,"ad":"Imbalanced Classes and Metrics"},{"no":20,"ad":"Convolutional Networks: Fundamentals"},{"no":21,"ad":"CNN Architectures: VGG, ResNet, and Beyond"},{"no":22,"ad":"Transfer Learning"},{"no":23,"ad":"Image Augmentation and Dense Prediction"},{"no":24,"ad":"Recurrent Networks"},{"no":25,"ad":"LSTM and GRU: Gates"},{"no":26,"ad":"Sequence-to-Sequence and Attention"},{"no":27,"ad":"The Transformer Architecture"},{"no":28,"ad":"Embedding Vectors"},{"no":29,"ad":"Language Models and Generation"},{"no":30,"ad":"Autoencoders and VAE"},{"no":31,"ad":"Generative Adversarial Networks"},{"no":32,"ad":"Diffusion Models"},{"no":33,"ad":"Reinforcement Learning"},{"no":34,"ad":"Deep Reinforcement Learning"},{"no":35,"ad":"Model Compression and Acceleration"},{"no":36,"ad":"Interpretability"},{"no":37,"ad":"Debugging and Diagnosis"},{"no":38,"ad":"Ethics, Bias, and Privacy"},{"no":39,"ad":"Deployment and Monitoring"},{"no":40,"ad":"Closing Project: End-to-End Image Classifier"},{"no":41,"ad":"Frequently Asked Questions and Misconceptions"},{"no":42,"ad":"Exercises and Solutions"},{"no":43,"ad":"Quick Reference"}]},"programlamaya_giris_algoritmalar":{"slug":"programlamaya_giris_algoritmalar","ad":"Programlamaya Giriş: Algoritmalar ve Akış Şemaları","alt":"Algoritma, Akış Şeması ve Sözde Kod","kategori":"Programlama Dilleri","aciklama":"Algoritma mantığı, akış diyagramları, değişkenler ve temel programlama yapıları.","aciklamaUzun":"Bu kitap, programlamaya girişin iki temel aracını bir arada verir: algoritma ve akış şeması. Programın ne olduğu, kaynak dosyadan çalıştırmaya kadar uzanan süreçle anlatılır. Problem çözme adımları, analiz ve tasarım ayrımıyla kurulur. Akış şeması sembolleri tek tek tanıtılır ve örneklerle kullanılır. Değişken ve sabit kavramları, bellek mantığıyla birlikte açıklanır. Karar yapıları, günlük hayattan koşullarla işlenir. Döngüler, sayaç ve koşul kontrollü örneklerle verilir. Uygulamalı algoritma bölümü, öğrenileni probleme dönüştürerek pekiştirir. Uygulamalı akış şeması bölümü, aynı problemleri görsel olarak kurar. Her bölümde örnekler adım adım çözülür, sonuç yorumlanır. Bölüm sonundaki sorular, konuyu kendi başına denemenizi sağlar. Kitap, programlamaya ilk adımı atan ve dilden bağımsız düşünmek isteyen okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Introduction to Programming: Algorithms and Flowcharts","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=C9mTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/programlamaya-giris-algoritmalar-ve-aks-semalar","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=vFpFEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_programlamaya_giris_algoritmalar","icindekiler":[{"no":1,"ad":"PROGRAMLAMAYA GİRİŞ"},{"no":2,"ad":"UYGULAMALI ALGORİTMA ANLATIMI"},{"no":3,"ad":"UYGULAMALI AKIŞ ŞEMALARI ANLATIMI"},{"no":4,"ad":"SAYI SİSTEMLERİ VE VERİ TEMSİLİ"},{"no":5,"ad":"DEĞİŞKENLER, SABİTLER VE VERİ TÜRLERİ"},{"no":6,"ad":"OPERATÖRLER VE İFADE DEĞERLENDİRME"},{"no":7,"ad":"KARAR YAPILARI"},{"no":8,"ad":"DÖNGÜLER"},{"no":9,"ad":"DİZİLER VE KOLLEKSİYON MANTIĞI"},{"no":10,"ad":"FONKSİYONLAR VE ALTPROGRAMLAR"},{"no":11,"ad":"METİN İŞLEMLERİ"},{"no":12,"ad":"DOSYA İŞLEMLERİ"},{"no":13,"ad":"HATA AYIKLAMA VE TEST"},{"no":14,"ad":"ALGORİTMA ANALİZİ VE KARMAŞIKLIK"},{"no":15,"ad":"ARAMA ALGORİTMALARI"},{"no":16,"ad":"SIRALAMA ALGORİTMALARI"},{"no":17,"ad":"ÖZYİNELEME"},{"no":18,"ad":"TEMEL VERİ YAPILARI"},{"no":19,"ad":"PROJE: ÖĞRENCİ NOT SİSTEMİ"},{"no":20,"ad":"PROJE: STOK VE SİPARİŞ TAKİBİ"}],"icindekilerEn":[{"no":1,"ad":"INTRODUCTION TO PROGRAMMING"},{"no":2,"ad":"APPLIED ALGORITHMS"},{"no":3,"ad":"APPLIED FLOWCHARTS"},{"no":4,"ad":"NUMBER SYSTEMS AND DATA REPRESENTATION"},{"no":5,"ad":"VARIABLES, CONSTANTS, AND DATA TYPES"},{"no":6,"ad":"OPERATORS AND EXPRESSION EVALUATION"},{"no":7,"ad":"DECISION STRUCTURES"},{"no":8,"ad":"LOOPS"},{"no":9,"ad":"ARRAYS AND COLLECTION LOGIC"},{"no":10,"ad":"FUNCTIONS AND SUBROUTINES"},{"no":11,"ad":"STRING OPERATIONS"},{"no":12,"ad":"FILE OPERATIONS"},{"no":13,"ad":"DEBUGGING AND TESTING"},{"no":14,"ad":"ALGORITHM ANALYSIS AND COMPLEXITY"},{"no":15,"ad":"SEARCH ALGORITHMS"},{"no":16,"ad":"SORTING ALGORITHMS"},{"no":17,"ad":"RECURSION"},{"no":18,"ad":"FUNDAMENTAL DATA STRUCTURES"},{"no":19,"ad":"PROJECT: STUDENT GRADE SYSTEM"},{"no":20,"ad":"PROJECT: STOCK AND ORDER TRACKING"}]},"algoritmalar_ve_programlama":{"slug":"algoritmalar_ve_programlama","ad":"Algoritmalar ve Programlama","alt":"Problem Çözmeden Uygulamaya, Temellerden Veri Yapılarına","kategori":"Programlama Dilleri","aciklama":"Problem çözmeden uygulamaya, temellerden veri yapılarına uzanan kapsamlı giriş.","aciklamaUzun":"Bu kitap, programlamaya sıfırdan başlayan okuru problem çözme alışkanlığıyla tanıştırır ve zamanla veri yapılarına kadar uzanan bir hatta taşır. Kitabın çıkış noktası, kod yazmadan önce problemi anlamanın zorunlu olduğu fikridir. Her bölüm önce problemi tanımlar, sonra çözüm yolunu adım adım kurar, en sonunda çalışan kodu verir. Akış şemaları ve sözde kod, dilden bağımsız düşünmeyi öğretir; böylece okur aynı mantığı farklı dillerde kurabilir. Değişken, koşul, döngü ve fonksiyon konuları günlük hayattan örneklerle anlatılır. Diziler, bağlı listeler, yığınlar ve kuyruklar kendi bölümlerinde ayrıntılı biçimde ele alınır. Her bölümün sonunda değerlendirme soruları ve açıklamalı cevaplar bulunur. Kod örnekleri kısaltılmadan, çalışır hâlde verilmiştir. Kitap, ders izleyen öğrenciler kadar kendi kendine öğrenenler için de hazırlanmıştır. Amacı, okurun ezberlemesi değil, benzer problemleri kendi başına çözebilmesidir.","bolum":17,"ucretsiz":2,"yuzde":12,"dil":"Türkçe","adEn":"Algorithms and Programming","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=MaDPEQAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=r01GEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_algoritmalar_ve_programlama","icindekiler":[{"no":1,"ad":"Bilgisayar Bilimi ve Programlamaya Giriş"},{"no":2,"ad":"Sayı Sistemleri, Veri Temsili ve Bellek"},{"no":3,"ad":"Algoritma Kavramı ve Problem Çözme"},{"no":4,"ad":"Algoritma Gösterimi ve Akış Şemaları"},{"no":5,"ad":"Değişkenler, Veri Türleri, Sabitler ve Operatörler"},{"no":6,"ad":"Karar Yapıları ve Mantıksal Akıl Yürütme"},{"no":7,"ad":"Döngüler ve Tekrarlı İşlemler"},{"no":8,"ad":"Fonksiyonlar, Parametreler ve Modüler Programlama"},{"no":9,"ad":"Diziler, Matrisler ve Koleksiyon Mantığı"},{"no":10,"ad":"Metin İşleme ve Dosya Yönetimi"},{"no":11,"ad":"Nesne Yönelimli Programlamaya Giriş"},{"no":12,"ad":"Hata Ayıklama, Test ve Kod Kalitesi"},{"no":13,"ad":"Algoritma Analizi ve Asimptotik Karmaşıklık"},{"no":14,"ad":"Arama ve Sıralama Algoritmaları"},{"no":15,"ad":"Özyineleme ve İleri Algoritma Tasarımı"},{"no":16,"ad":"Veri Yapıları ve Çizge Algoritmaları"},{"no":17,"ad":"Kapanış Projesi: Akıllı Lojistik Planlayıcı"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Computer Science and Programming"},{"no":2,"ad":"Number Systems, Data Representation, and Memory"},{"no":3,"ad":"The Concept of Algorithms and Problem Solving"},{"no":4,"ad":"Algorithm Representation and Flowcharts"},{"no":5,"ad":"Variables, Data Types, Constants, and Operators"},{"no":6,"ad":"Decision Structures and Logical Reasoning"},{"no":7,"ad":"Loops and Repetitive Operations"},{"no":8,"ad":"Functions, Parameters, and Modular Programming"},{"no":9,"ad":"Arrays, Matrices, and Collection Logic"},{"no":10,"ad":"Text Processing and File Management"},{"no":11,"ad":"Introduction to Object-Oriented Programming"},{"no":12,"ad":"Debugging, Testing, and Code Quality"},{"no":13,"ad":"Algorithm Analysis and Asymptotic Complexity"},{"no":14,"ad":"Searching and Sorting Algorithms"},{"no":15,"ad":"Recursion and Advanced Algorithm Design"},{"no":16,"ad":"Data Structures and Graph Algorithms"},{"no":17,"ad":"Capstone Project: Smart Logistics Planner"}]},"veri_yapilari":{"slug":"veri_yapilari","ad":"Veri Yapıları","alt":"Bellekten Grafiğe, Ölçümden Karara","kategori":"Veri ve Sistem","aciklama":"Diziler, bağlı listeler, yığınlar, kuyruklar, ağaçlar ve grafikler.","aciklamaUzun":"Bu kitap, veri yapılarını soyut tanımlardan çıkarıp seçim kararına dönüştürür. Diziler, bellek düzeni ve erişim maliyetiyle birlikte anlatılır. Bağlı listeler, işaretçi mantığı adım adım kurularak işlenir. Yığınlar ve kuyruklar, gerçek kullanım örnekleriyle verilir. Ağaçlar, arama ve denge konularıyla birlikte ele alınır. Grafikler, temsil biçimleri ve geçiş algoritmalarıyla tanıtılır. Karma tabloları, çakışma yönetimiyle birlikte açıklanır. Sıralama ve arama algoritmaları, karmaşıklık analiziyle birlikte karşılaştırılır. Bellek ve zaman ödünleşimi her bölümde açıkça tartışılır. Her bölümde kod eksiksiz verilir ve çalıştırılır. Bölüm sonu soruları, doğru yapıyı seçme becerisini ölçer. Kitap, programlama temelini kurmuş ve algoritma düşüncesini derinleştirmek isteyen okura hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Data Structures","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=1rcxEgAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/veri-yaplar","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=Ak5GEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_veri_yapilari","icindekiler":[{"no":1,"ad":"Veri Yapılarına Giriş"},{"no":2,"ad":"Diziler ve Dinamik Diziler"},{"no":3,"ad":"Bağlı Listeler"},{"no":4,"ad":"Çift Yönlü ve Dairesel Listeler"},{"no":5,"ad":"Yığın"},{"no":6,"ad":"Kuyruklar"},{"no":7,"ad":"Karma Tablolar"},{"no":8,"ad":"Ağaçlar ve İkili Arama Ağaçları"},{"no":9,"ad":"Dengeli Ağaçlar"},{"no":10,"ad":"Yığınlar (Heap)"},{"no":11,"ad":"Grafikler"},{"no":12,"ad":"Grafik Dolaşması ve En Kısa Yol"},{"no":13,"ad":"En Kısa Yol Algoritmaları"},{"no":14,"ad":"Sıralama Algoritmaları"},{"no":15,"ad":"Arama ve Seçim"},{"no":16,"ad":"Trie ve Önek Ağaçları"},{"no":17,"ad":"Birlik–Bulma ve Segment Ağacı"},{"no":18,"ad":"Bellek, Önbellek ve Başarım"},{"no":19,"ad":"Proje: Katalog Sistemi"},{"no":20,"ad":"Sürdürülebilir Veri Yapıları"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Data Structures"},{"no":2,"ad":"Arrays and Dynamic Arrays"},{"no":3,"ad":"Linked Lists"},{"no":4,"ad":"Doubly and Circular Linked Lists"},{"no":5,"ad":"Stack"},{"no":6,"ad":"Queues"},{"no":7,"ad":"Hash Tables"},{"no":8,"ad":"Trees and Binary Search Trees"},{"no":9,"ad":"Balanced Trees"},{"no":10,"ad":"Heaps"},{"no":11,"ad":"Graphs"},{"no":12,"ad":"Graph Traversal and Shortest Paths"},{"no":13,"ad":"Shortest Path Algorithms"},{"no":14,"ad":"Sorting Algorithms"},{"no":15,"ad":"Search and Selection"},{"no":16,"ad":"Tries and Prefix Trees"},{"no":17,"ad":"Union–Find and Segment Tree"},{"no":18,"ad":"Memory, Cache, and Performance"},{"no":19,"ad":"Project: Catalog System"},{"no":20,"ad":"Sustainable Data Structures"}]},"react_ile_web_gelistirme":{"slug":"react_ile_web_gelistirme","ad":"React ile Web Geliştirme","alt":"Bileşenlerden Mimariye, Modern Ön Yüz Geliştirme","kategori":"Web Geliştirme","aciklama":"Bileşenlerden mimariye, test edilmiş ve yayına hazır modern ön yüz geliştirme.","aciklamaUzun":"Bu kitap, React'i bileşen düşüncesinden başlayıp yayına hazır mimariye kadar götürür. Bileşen sınırı, durumun yeri ve veri akışı konuları birlikte ele alınır. Kancalar, sınıf bileşenleriyle karşılaştırmalı olarak anlatılır. Yan etkiler, bağımlılık listesi ve temizleme kuralları örneklerle netleştirilir. Formlar ve doğrulama, kullanıcı deneyimi gözetilerek işlenir. Yönlendirme ve veri çekme, gerçek uygulama akışı içinde verilir. Durum yönetimi, gereksiz karmaşıklıktan kaçınan bir yaklaşımla sunulur. Test yazımı, bileşen ve etkileşim testleriyle birlikte anlatılır. Başarım, yeniden çizim ve paket boyutu konuları ölçümle birlikte ele alınır. Her bölümde kod eksiksiz verilir ve kararların gerekçesi açıklanır. Bölüm sonu soruları, konuyu kendi projenizde uygulamanızı sağlar. Kitap, temel JavaScript bilen ve sürdürülebilir ön yüz geliştirmek isteyenler için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Web Development with React","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=hGBYEAAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=Nk5GEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_react_ile_web_gelistirme","icindekiler":[{"no":1,"ad":"React'e Giriş"},{"no":2,"ad":"Kurulum ve Araçlar"},{"no":3,"ad":"JSX ve Bileşenler"},{"no":4,"ad":"Props ve Kompozisyon"},{"no":5,"ad":"Durum ve Olaylar"},{"no":6,"ad":"Koşullu ve Listeli Render"},{"no":7,"ad":"Formlar ve Girdi"},{"no":8,"ad":"Yan Etkiler ve useEffect"},{"no":9,"ad":"Ref'ler ve Hook'lar"},{"no":10,"ad":"Context ve Durum Yönetimi"},{"no":11,"ad":"Veri Çekme"},{"no":12,"ad":"Performans"},{"no":13,"ad":"Yönlendirme"},{"no":14,"ad":"Test ve Kalite"},{"no":15,"ad":"Stil ve Tasarım"},{"no":16,"ad":"Sunucu Bileşenleri"},{"no":17,"ad":"Yayına Alma"},{"no":18,"ad":"Erişilebilirlik"},{"no":19,"ad":"Mimari ve Ekip"},{"no":20,"ad":"Uçtan Uca Proje"}],"icindekilerEn":[{"no":1,"ad":"Introduction to React"},{"no":2,"ad":"Setup and Tools"},{"no":3,"ad":"JSX and Components"},{"no":4,"ad":"Props and Composition"},{"no":5,"ad":"State and Events"},{"no":6,"ad":"Conditional and List Rendering"},{"no":7,"ad":"Forms and Input"},{"no":8,"ad":"Side Effects and useEffect"},{"no":9,"ad":"Refs and Hooks"},{"no":10,"ad":"Context and State Management"},{"no":11,"ad":"Data Fetching"},{"no":12,"ad":"Performance"},{"no":13,"ad":"Routing"},{"no":14,"ad":"Testing and Quality"},{"no":15,"ad":"Styling and Design"},{"no":16,"ad":"Server Components"},{"no":17,"ad":"Going Live"},{"no":18,"ad":"Accessibility"},{"no":19,"ad":"Architecture and Team"},{"no":20,"ad":"End-to-End Project"}]},"angular_ile_web_gelistirme":{"slug":"angular_ile_web_gelistirme","ad":"Angular ile Web Geliştirme","alt":"Bileşen Mimarisi, Reaktif Veri Akışı ve Üretim Kalitesinde Ön Yüz","kategori":"Web Geliştirme","aciklama":"Bileşen mimarisi, reaktif veri akışı ve üretim kalitesinde ön yüz geliştirme.","aciklamaUzun":"Bu kitap, Angular çatısını yalnızca söz dizimi düzeyinde değil, mimari düzeyinde öğretmeyi amaçlar. Bileşen, servis, yönlendirme ve reaktif veri akışı konuları birbirine bağlı biçimde işlenir. Kitap, küçük bir uygulamanın adım adım büyümesini izler; her yeni konu önceki adımın üzerine kurulur. Şablonlar, veri bağlama ve yaşam döngüsü olayları örneklerle açıklanır. Gözlemlenebilir veri akışı ve durum yönetimi, gerçek uygulama senaryolarıyla anlatılır. Formlar ve doğrulama, kullanıcı deneyimi gözetilerek ele alınır. Test yazımı ayrı bir bölümde, bileşen testinden servis testine uzanan sırayla verilir. Başarım ve paket boyutu konuları, yayına hazırlık sürecinin parçası olarak işlenir. Her bölümde kod blokları eksiksiz verilir ve kararların gerekçesi açıklanır. Bölüm sonu soruları, konuyu kendi projesinde uygulamak isteyen okura yol gösterir. Kitap, temel JavaScript bilen ve üretim kalitesinde ön yüz geliştirmek isteyenler için yazılmıştır.","bolum":18,"ucretsiz":2,"yuzde":11,"dil":"Türkçe","adEn":"Web Development with Angular","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=KKHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/angular-ile-web-programlama","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=l09GEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_angular_ile_web_gelistirme","icindekiler":[{"no":1,"ad":"Web Platformunun Temelleri ve Angular'ın Yeri"},{"no":2,"ad":"TypeScript ile Tip Güvenli Geliştirme"},{"no":3,"ad":"Angular Mimarisi ve Proje İskeleti"},{"no":4,"ad":"Şablonlar ve Veri Bağlama"},{"no":5,"ad":"Direktifler: Yapısal ve Öznitelik"},{"no":6,"ad":"Boru Hatları (Pipes)"},{"no":7,"ad":"Bileşen Yaşam Döngüsü ve Bileşenler Arası İletişim"},{"no":8,"ad":"Servisler ve Bağımlılık Enjeksiyonu"},{"no":9,"ad":"RxJS ve Reaktif Akışlar"},{"no":10,"ad":"HTTP İstemcisi ve API Entegrasyonu"},{"no":11,"ad":"Yönlendirme, Koruyucular ve Tembel Yükleme"},{"no":12,"ad":"Şablon Tabanlı Formlar"},{"no":13,"ad":"Reaktif Formlar ve İleri Doğrulama"},{"no":14,"ad":"Durum Yönetimi ve Sinyaller"},{"no":15,"ad":"Test Stratejisi: Birim, Bileşen ve Uçtan Uca"},{"no":16,"ad":"Başarım, Erişilebilirlik ve Yayına Alma"},{"no":17,"ad":"Hibrit Mobil: Ionic ve Capacitor"},{"no":18,"ad":"Kapanış Projesi: AngularJS'ten Modern Angular'a Geçiş"}],"icindekilerEn":[{"no":1,"ad":"Fundamentals of the Web Platform and Angular's Place"},{"no":2,"ad":"Type-Safe Development with TypeScript"},{"no":3,"ad":"Angular Architecture and the Project Skeleton"},{"no":4,"ad":"Templates and Data Binding"},{"no":5,"ad":"Directives: Structural and Attribute"},{"no":6,"ad":"Pipes"},{"no":7,"ad":"Component Lifecycle and Communication Between Components"},{"no":8,"ad":"Services and Dependency Injection"},{"no":9,"ad":"RxJS and Reactive Streams"},{"no":10,"ad":"HTTP Client and API Integration"},{"no":11,"ad":"Routing, Guards, and Lazy Loading"},{"no":12,"ad":"Template-Driven Forms"},{"no":13,"ad":"Reactive Forms and Advanced Validation"},{"no":14,"ad":"State Management and Signals"},{"no":15,"ad":"Test Strategy: Unit, Component, and End-to-End"},{"no":16,"ad":"Performance, Accessibility, and Deployment"},{"no":17,"ad":"Hybrid Mobile: Ionic and Capacitor"},{"no":18,"ad":"Capstone Project: Migrating from AngularJS to Modern Angular"}]},"java_ile_yazilim_gelistirme":{"slug":"java_ile_yazilim_gelistirme","ad":"Java ile Yazılım Geliştirme","alt":"Sözdiziminden Sürdürülebilir Sisteme","kategori":"Programlama Dilleri","aciklama":"JVM temelleri, nesne yönelimli tasarım, koleksiyonlar ve eşzamanlılık.","aciklamaUzun":"Bu kitap, Java dilini JVM temellerinden başlayıp eşzamanlı ve ölçeklenebilir uygulamalara götürür. Dilin tür sistemi ve bellek modeli, davranışın nedenini açıklamak için kullanılır. Nesne yönelimli tasarım, arayüz ve kalıtım ayrımı üzerinden işlenir. Koleksiyonlar, veri yapılarıyla bağlantılı olarak anlatılır. İstisna yönetimi, kaynak temizliğiyle birlikte ele alınır. Jenerikler, tür güvenliğinin pratik faydası gösterilerek açıklanır. Akışlar ve dosya işlemleri, gerçek dosyalar üzerinde uygulanır. Eşzamanlılık, iş parçacığı ve kilitleme konuları dikkatle işlenir. Test yazımı ve derleme araçları, günlük geliştirme akışına yerleşir. Her bölümde kod eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, kavramı kendi projenizde denemenizi amaçlar. Kitap, Java'ya yeni başlayan ve kurumsal projelerde çalışmayı hedefleyen okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Software Development with Java","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=OKHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/java-ile-nesneye-yonelik-programlama","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=x09GEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_java_ile_yazilim_gelistirme","icindekiler":[{"no":1,"ad":"Java'ya Giriş"},{"no":2,"ad":"Dil Temelleri"},{"no":3,"ad":"Sınıflar ve Nesneler"},{"no":4,"ad":"Arayüzler ve Koleksiyonlar"},{"no":5,"ad":"İstisna Yönetimi"},{"no":6,"ad":"Jenerikler, Lambda ve Stream"},{"no":7,"ad":"Test ve Hata Ayıklama"},{"no":8,"ad":"Bellek ve Koleksiyon Seçimi"},{"no":9,"ad":"Maven, Gradle ve Proje Yapısı"},{"no":10,"ad":"Katmanlı Mimari ve Spring Boot"},{"no":11,"ad":"Eşzamanlılık"},{"no":12,"ad":"Derleme, Test ve Paketleme Hattı"},{"no":13,"ad":"Tasarım İlkeleri ve Desenler"},{"no":14,"ad":"Hata Yönetimi ve Dayanıklılık"},{"no":15,"ad":"Web Servisleri ve Doğrulama"},{"no":16,"ad":"Güvenlik"},{"no":17,"ad":"Dağıtım ve İzleme"},{"no":18,"ad":"Ekip Çalışması ve Kod Kalitesi"},{"no":19,"ad":"Proje: Kütüphane Sistemi"},{"no":20,"ad":"Sürdürülebilir Java"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Java"},{"no":2,"ad":"Language Fundamentals"},{"no":3,"ad":"Classes and Objects"},{"no":4,"ad":"Interfaces and Collections"},{"no":5,"ad":"Exception Handling"},{"no":6,"ad":"Generics, Lambda, and Stream"},{"no":7,"ad":"Testing and Debugging"},{"no":8,"ad":"Memory and Collection Selection"},{"no":9,"ad":"Maven, Gradle, and Project Structure"},{"no":10,"ad":"Layered Architecture and Spring Boot"},{"no":11,"ad":"Concurrency"},{"no":12,"ad":"Build, Test, and Packaging Pipeline"},{"no":13,"ad":"Design Principles and Patterns"},{"no":14,"ad":"Error Handling and Resilience"},{"no":15,"ad":"Web Services and Validation"},{"no":16,"ad":"Security"},{"no":17,"ad":"Deployment and Monitoring"},{"no":18,"ad":"Teamwork and Code Quality"},{"no":19,"ad":"Project: Library System"},{"no":20,"ad":"Sustainable Java"}]},"c_ile_yazilim_gelistirme":{"slug":"c_ile_yazilim_gelistirme","ad":"C# ile Yazılım Geliştirme","alt":"Nesne Yönelimli Temellerden Katmanlı Masaüstü Uygulamaya","kategori":"Programlama Dilleri","aciklama":"Nesne yönelimli temellerden LINQ, async/await ve .NET ekosistemine uzanan rehber.","aciklamaUzun":"Bu kitap, C# dilini nesne yönelimli temellerden başlayıp .NET ekosistemine kadar götürür. Kitabın izlediği sıra, dilin kendi mantığına uyar: önce türler ve değişkenler, sonra akış denetimi, ardından sınıflar ve arayüzler. Koleksiyonlar, LINQ sorguları ve temsilciler ayrı bölümlerde, gerçek veri üzerinden anlatılır. Hata yönetimi ve istisna akışı, kod örnekleriyle birlikte verilir. Asenkron programlama konusu, eşzamanlılık ile karıştırılmadan açıklanır. Dosya işlemleri, serileştirme ve yapılandırma konuları uygulama geliştirme bağlamında işlenir. Test yazımı ve hata ayıklama, geliştirme döngüsünün doğal bir parçası olarak sunulur. Her bölümde kod blokları kısaltılmadan verilmiş, kararların nedeni ayrıca açıklanmıştır. Bölüm sonlarındaki değerlendirme soruları, konuyu pekiştirmek için cevaplarıyla birlikte hazırlanmıştır. Kitap, dili ilk kez öğrenenler kadar bildiğini düzenlemek isteyen geliştiricilere de hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Software Development with C#","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=HqHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/c-ile-nesneye-yonelik-programlama","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=7U9GEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_c_ile_yazilim_gelistirme","icindekiler":[{"no":1,"ad":".NET Ekosistemi ve C# Diline Giriş"},{"no":2,"ad":"Geliştirme Ortamı ve Proje Yapısı"},{"no":3,"ad":"Değişkenler, Sabitler ve Tür Sistemi"},{"no":4,"ad":"Operatörler ve İfadeler"},{"no":5,"ad":"Karar Yapıları ve Desen Eşleştirme"},{"no":6,"ad":"Döngüler"},{"no":7,"ad":"Metotlar ve Parametre Yönetimi"},{"no":8,"ad":"Diziler ve Bellek Yerleşimi"},{"no":9,"ad":"Koleksiyonlar"},{"no":10,"ad":"String ve StringBuilder"},{"no":11,"ad":"Tarih, Zaman ve Matematik"},{"no":12,"ad":"İstisna Yönetimi"},{"no":13,"ad":"Nesne Yönelimli Programlama Temelleri"},{"no":14,"ad":"Kalıtım, Polimorfizm ve Arayüzler"},{"no":15,"ad":"Yapılar, Enum, Record ve Nullable"},{"no":16,"ad":"Generics, Extension Methods ve LINQ"},{"no":17,"ad":"Dosya İşlemleri ve Serileştirme"},{"no":18,"ad":"Asenkron ve Paralel Programlama"},{"no":19,"ad":"Windows Forms ile Masaüstü Uygulama"},{"no":20,"ad":"Veri Tabanı, Katmanlı Mimari ve Kapanış Projesi"}],"icindekilerEn":[{"no":1,"ad":".NET Ecosystem and Introduction to the C# Language"},{"no":2,"ad":"Development Environment and Project Structure"},{"no":3,"ad":"Variables, Constants and the Type System"},{"no":4,"ad":"Operators and Expressions"},{"no":5,"ad":"Decision Structures and Pattern Matching"},{"no":6,"ad":"Loops"},{"no":7,"ad":"Methods and Parameter Management"},{"no":8,"ad":"Arrays and Memory Layout"},{"no":9,"ad":"Collections"},{"no":10,"ad":"String and StringBuilder"},{"no":11,"ad":"Date, Time and Mathematics"},{"no":12,"ad":"Exception Management"},{"no":13,"ad":"Fundamentals of Object-Oriented Programming"},{"no":14,"ad":"Inheritance, Polymorphism and Interfaces"},{"no":15,"ad":"Structs, Enums, Records and Nullable"},{"no":16,"ad":"Generics, Extension Methods and LINQ"},{"no":17,"ad":"File Operations and Serialization"},{"no":18,"ad":"Asynchronous and Parallel Programming"},{"no":19,"ad":"Desktop Application with Windows Forms"},{"no":20,"ad":"Database, Layered Architecture and Capstone Project"}]},"python_ile_yazilim_gelistirme":{"slug":"python_ile_yazilim_gelistirme","ad":"Python ile Yazılım Geliştirme","alt":"Dil Temellerinden Üretimde Çalışan Servise","kategori":"Programlama Dilleri","aciklama":"Dil temellerinden test, servis, paketleme ve üretime uzanan geliştirme hattı.","aciklamaUzun":"Bu kitap, Python dilini temellerden başlayıp üretime hazır bir geliştirme hattına taşır. Tür, kapsam ve bellek modeli konuları erken bölümlerde netleştirilir. Fonksiyonlar, modüller ve paketler, kodun büyümesini yönetmek için anlatılır. Nesne yönelimli tasarım, kalıp ezberi yerine sorun odaklı işlenir. Hata yönetimi ve günlükleme, güvenilir yazılımın iki ayağı olarak sunulur. Dosya, ağ ve veritabanı erişimi uygulamalı örneklerle verilir. Test yazımı ve otomasyon, geliştirme döngüsünün parçası olarak ele alınır. Paketleme ve sanal ortamlar, bağımlılık yönetimini kurar. Başarım ölçümü ve en iyileme, ölçüme dayalı yaklaşımla anlatılır. Her bölümde kod eksiksiz verilir, kararların nedeni açıklanır. Bölüm sonu soruları, konuyu kendi projenizde uygulamanızı sağlar. Kitap, Python'a yeni başlayanlar kadar bildiğini düzenlemek isteyen geliştiricilere de hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Software Development with Python","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=1LcxEgAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/python-ile-programlama","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=FVBGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_python_ile_yazilim_gelistirme","icindekiler":[{"no":1,"ad":"Python'a Giriş"},{"no":2,"ad":"Dil Temelleri"},{"no":3,"ad":"Fonksiyonlar ve Modüller"},{"no":4,"ad":"Veri Yapıları"},{"no":5,"ad":"Nesne Yönelimli Python"},{"no":6,"ad":"Hata Yönetimi ve Dosya"},{"no":7,"ad":"Test ve Hata Ayıklama"},{"no":8,"ad":"Üreticiler ve Eşzamanlılık"},{"no":9,"ad":"Proje Mimarisi"},{"no":10,"ad":"Tip Sistemi ve Kod Kalitesi"},{"no":11,"ad":"HTTP ve API İstemcileri"},{"no":12,"ad":"Web Servisi Geliştirme"},{"no":13,"ad":"Sürüm Kontrolü ve CI"},{"no":14,"ad":"Paketleme ve Dağıtım"},{"no":15,"ad":"Nesne Yönelimli Tasarım"},{"no":16,"ad":"Bağımlılık Yönetimi ve Desenler"},{"no":17,"ad":"İleri Mimari ve Kararlar"},{"no":18,"ad":"Güvenlik ve Üretim"},{"no":19,"ad":"Ekip Pratikleri"},{"no":20,"ad":"Uçtan Uca Proje"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Python"},{"no":2,"ad":"Language Fundamentals"},{"no":3,"ad":"Functions and Modules"},{"no":4,"ad":"Data Structures"},{"no":5,"ad":"Object-Oriented Python"},{"no":6,"ad":"Error Handling and Files"},{"no":7,"ad":"Testing and Debugging"},{"no":8,"ad":"Generators and Concurrency"},{"no":9,"ad":"Project Architecture"},{"no":10,"ad":"Type System and Code Quality"},{"no":11,"ad":"HTTP and API Clients"},{"no":12,"ad":"Web Service Development"},{"no":13,"ad":"Version Control and CI"},{"no":14,"ad":"Packaging and Deployment"},{"no":15,"ad":"Object-Oriented Design"},{"no":16,"ad":"Dependency Management and Patterns"},{"no":17,"ad":"Advanced Architecture and Decisions"},{"no":18,"ad":"Security and Production"},{"no":19,"ad":"Team Practices"},{"no":20,"ad":"End-to-End Project"}]},"delphi_ile_programlama":{"slug":"delphi_ile_programlama","ad":"Borland Delphi ile Programlama","alt":"Object Pascal ile Masaüstü Uygulama Geliştirme","kategori":"Programlama Dilleri","aciklama":"Delphi arayüzü, Object Pascal dili, bileşenler ve veritabanı uygulamaları.","aciklamaUzun":"Bu kitap, Delphi ortamını ve Object Pascal dilini birlikte öğretir. Arayüz tasarımı, bileşen yerleştirme ve olay bağlama adımlarıyla anlatılır. Dilin tür sistemi, değişken ve sabit konularıyla kurulur. Karar yapıları ve döngüler, küçük programlarla pekiştirilir. Prosedür ve fonksiyonlar, kodun yeniden kullanımı bağlamında ele alınır. Diziler ve kayıtlar, veri gruplamanın temel araçları olarak işlenir. Nesne yönelimli Programlama, sınıf ve kalıtım örnekleriyle verilir. Formlar arası geçiş ve veri aktarımı, gerçek uygulama akışında gösterilir. Dosya işlemleri ve veritabanı bağlantısı, uygulama geliştirme bağlamında anlatılır. Hata ayıklama, adım adım izleme ve kesme noktalarıyla öğretilir. Her bölümde kod eksiksiz verilir ve ekran görüntüleriyle desteklenir. Bölüm sonu soruları, konuyu kendi projenizde denemenizi sağlar. Kitap, Delphi'ye yeni başlayan ve masaüstü uygulama geliştirmek isteyen okuru hedefler.","bolum":9,"ucretsiz":1,"yuzde":11,"dil":"Türkçe","adEn":"Programming with Borland Delphi","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=DdmTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/borland-delphi-ile-programlama","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=b1BGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":300,"urunId":"kitap_delphi_ile_programlama","icindekiler":[{"no":1,"ad":"BORLAND DELPHİ 6.0’A GİRİŞ"},{"no":2,"ad":"BİLGİ GİRİŞ VE ÇIKIŞ PENCERELERİ"},{"no":3,"ad":"DELPHİNİN TEMELLERİ"},{"no":4,"ad":"PROSEDÜRLER"},{"no":5,"ad":"PROGRAM KONTROLÜ"},{"no":6,"ad":"FONKSİYONLAR"},{"no":7,"ad":"NESNELER"},{"no":8,"ad":"GENEL ÖRNEKLER"},{"no":9,"ad":"UYGULAMALAR"}],"icindekilerEn":[{"no":1,"ad":"INTRODUCTION TO BORLAND DELPHI 6.0"},{"no":2,"ad":"DATA INPUT AND OUTPUT WINDOWS"},{"no":3,"ad":"DELPHI FUNDAMENTALS"},{"no":4,"ad":"PROCEDURES"},{"no":5,"ad":"PROGRAM CONTROL"},{"no":6,"ad":"FUNCTIONS"},{"no":7,"ad":"OBJECTS"},{"no":8,"ad":"GENERAL EXAMPLES"},{"no":9,"ad":"APPLICATIONS"}]},"visual_basic_ile_programlama":{"slug":"visual_basic_ile_programlama","ad":"Microsoft Visual Basic ile Programlama","alt":"Visual Basic .NET ile Uygulama Geliştirme","kategori":"Programlama Dilleri","aciklama":"Visual Basic arayüzü, değişkenler, döngüler, formlar ve dosya işlemleri.","aciklamaUzun":"Bu kitap, Visual Basic ortamında masaüstü uygulama geliştirmeyi adım adım öğretir. Arayüz tasarımı, form ve denetim yerleştirme ile başlar. Değişkenler, türler ve operatörler günlük örneklerle anlatılır. Karar yapıları ve döngüler, küçük programlarla pekiştirilir. Diziler, çoklu veri saklamanın temel aracı olarak işlenir. Fonksiyon ve alt yordamlar, kod düzeninin omurgası olarak sunulur. Formlar arası geçiş ve veri aktarımı uygulamalı gösterilir. Dosya okuma ve yazma, gerçek dosyalar üzerinde denenir. Hata yakalama ve doğrulama, güvenilir uygulamanın parçası olarak ele alınır. Hata ayıklama, kesme noktası ve adım adım izleme ile öğretilir. Her bölümde kod eksiksiz verilir, ekran adımları sırayla yazılır. Bölüm sonu soruları, öğrendiğinizi kendi uygulamanızda denemenizi amaçlar. Kitap, programlamaya yeni başlayan ve görsel arayüzle öğrenmeyi seven okur için hazırlanmıştır.","bolum":8,"ucretsiz":1,"yuzde":13,"dil":"Türkçe","adEn":"Programming with Microsoft Visual Basic","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=U9mTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/microsoft-visual-basic-ile-programlama","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=xlBGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":300,"urunId":"kitap_visual_basic_ile_programlama","icindekiler":[{"no":1,"ad":"VİSUAL BASİC 6.0 ‘A GİRİŞ"},{"no":2,"ad":"BİLGİ GİRİŞ VE ÇIKIŞ PENCERELERİ"},{"no":3,"ad":"DİZİLER (ARRAYS)"},{"no":4,"ad":"PROGRAM KONTROLÜ"},{"no":5,"ad":"FONKSİYONLAR"},{"no":6,"ad":"NESNELER"},{"no":7,"ad":"GENEL ÖRNEKLER"},{"no":8,"ad":"UYGULAMALARIM"}],"icindekilerEn":[{"no":1,"ad":"INTRODUCTION TO VISUAL BASIC 6.0"},{"no":2,"ad":"DATA INPUT AND OUTPUT WINDOWS"},{"no":3,"ad":"ARRAYS"},{"no":4,"ad":"PROGRAM CONTROL"},{"no":5,"ad":"FUNCTIONS"},{"no":6,"ad":"OBJECTS"},{"no":7,"ad":"GENERAL EXAMPLES"},{"no":8,"ad":"MY APPLICATIONS"}]},"office_programlari_kullanimi":{"slug":"office_programlari_kullanimi","ad":"Office Programları Kullanımı","alt":"Belgeden Veriye, Sunumdan Otomasyona","kategori":"Ofis ve Tasarım","aciklama":"Word, Excel, PowerPoint, Access, Outlook ve OneNote ile belge, hesap tablosu, sunum, veritabanı, iletişim ve not yönetimini tek bir iş akışında birleştiren uygulamalı ofis kitabı.","aciklamaUzun":"Bu kitap, ofis programlarını birbirinden bağımsız araçlar olarak değil, birlikte çalışan bir üretim hattı olarak öğretir. Kelime işlemcide belge düzeni, stiller ve bölüm yapısıyla kurulur. Sayfa düzeni, başlık ve içindekiler üretimi adım adım anlatılır. Hesap tablosunda formüller, aralık adları ve işlevler günlük örneklerle verilir. Grafikler ve koşullu biçimlendirme, veriyi anlatmanın aracı olarak işlenir. Pivot tablolar, özet ve ayrıntı dengesi gözetilerek tanıtılır. Sunum programında slayt akışı, mesaj ve görsel hiyerarşi üzerinden kurulur. Dosya biçimleri ve paylaşım, uyumluluk sorunlarıyla birlikte ele alınır. Yazdırma ve dışa aktarma, çıktı kalitesi gözetilerek anlatılır. Her bölümde ekran adımları sırayla yazılmıştır. Bölüm sonu soruları, öğrendiğinizi kendi belgenizde uygulamanızı amaçlar. Kitap, ofis işlerini hızlı ve düzenli yapmak isteyen herkes için hazırlanmıştır. OneNote bölümünde dijital not defteri kurma, not yakalama yöntemleri, etiketleme ve arama, mürekkep, şablonlar, ekip defterleri, eşitleme ve yedekleme adım adım anlatılır.","bolum":21,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Using Office Programs","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=yRIuEAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/office-programlar-kullanm","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=ClFGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_office_programlari_kullanimi","icindekiler":[{"no":1,"ad":"Office Paketine Giriş"},{"no":2,"ad":"Word: Belge Oluşturma"},{"no":3,"ad":"Excel: Temel Kavramlar"},{"no":4,"ad":"PowerPoint: Sunum Temelleri"},{"no":5,"ad":"Access: Veritabanı Temelleri"},{"no":6,"ad":"Sayfa Düzeni ve Baskı"},{"no":7,"ad":"Veri Doğrulama ve Koşullu Biçim"},{"no":8,"ad":"Excel: Formüller ve İşlevler"},{"no":9,"ad":"Excel: Tablo, Süzme ve Sıralama"},{"no":10,"ad":"Excel: Grafikler ve Özet Tablo"},{"no":11,"ad":"Word: Uzun Belge Yönetimi"},{"no":12,"ad":"Posta Birleştirme ve Şablonlar"},{"no":13,"ad":"PowerPoint: Ustalık ve Tasarım"},{"no":14,"ad":"Access: Sorgu, Form ve Rapor"},{"no":15,"ad":"Outlook: E-posta ve Takvim"},{"no":16,"ad":"Bulut ve İş Birliği"},{"no":17,"ad":"Makrolar ve VBA"},{"no":18,"ad":"Power Query ve Veri Modelleme"},{"no":19,"ad":"Güvenlik, Yedekleme ve Sorun Giderme"},{"no":20,"ad":"Proje: Bütünleşik Ofis Çalışması"},{"no":21,"ad":"OneNote: Dijital Not Defteri"}],"icindekilerEn":[{"no":1,"ad":"Introduction to the Office Suite"},{"no":2,"ad":"Word: Creating Documents"},{"no":3,"ad":"Excel: Basic Concepts"},{"no":4,"ad":"PowerPoint: Presentation Fundamentals"},{"no":5,"ad":"Access: Database Fundamentals"},{"no":6,"ad":"Page Layout and Printing"},{"no":7,"ad":"Data Validation and Conditional Formatting"},{"no":8,"ad":"Excel: Formulas and Functions"},{"no":9,"ad":"Excel: Tables, Filtering, and Sorting"},{"no":10,"ad":"Excel: Charts and PivotTables"},{"no":11,"ad":"Word: Long Document Management"},{"no":12,"ad":"Mail Merge and Templates"},{"no":13,"ad":"PowerPoint: Mastery and Design"},{"no":14,"ad":"Access: Queries, Forms, and Reports"},{"no":15,"ad":"Outlook: Email and Calendar"},{"no":16,"ad":"Cloud and Collaboration"},{"no":17,"ad":"Macros and VBA"},{"no":18,"ad":"Power Query and Data Modelling"},{"no":19,"ad":"Security, Backup, and Troubleshooting"},{"no":20,"ad":"Project: Integrated Office Work"},{"no":21,"ad":"OneNote: Digital Notebook"}]},"ileri_excel_kullanimi":{"slug":"ileri_excel_kullanimi","ad":"İleri Excel Kullanımı","alt":"Formülden Panoya, Veriden Karara","kategori":"Ofis ve Tasarım","aciklama":"Formüller, pivot tablolar, koşullu biçimlendirme ve veri modelleme teknikleri.","aciklamaUzun":"Bu kitap, Excel'i bir tablo aracı olarak değil, karar destek aracı olarak kullanmayı öğretir. Formüller, aralık adları ve dinamik dizi işlevleri günlük iş örnekleriyle anlatılır. Koşullu biçimlendirme, verinin kendini anlatmasını sağlayacak biçimde kurulur. Pivot tablolar, özet ve ayrıntı dengesi gözetilerek işlenir. Veri doğrulama ve hata denetimi, yanlış girişi kaynağında durdurur. Power Query ile veri temizleme, tekrarlanan işi tek tuşa indirir. Veri modeli ve ilişkiler, birden çok tablonun birlikte çalışmasını sağlar. Makrolar ve VBA, otomasyonun ne zaman gerekli olduğu sorusuyla birlikte verilir. Grafikler ve gösterge panoları, mesaj odaklı tasarım ilkeleriyle hazırlanır. Her bölümde dosya yapısı ve adım sırası açıkça yazılmıştır. Bölüm sonu soruları, öğrendiğinizi kendi dosyanızda uygulamayı amaçlar. Kitap, Excel'i günlük işinde yoğun kullanan ve rapor üreten okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Advanced Use of Excel","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=nsn1EAAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=MFFGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_ileri_excel_kullanimi","icindekiler":[{"no":1,"ad":"Excel'de İleri Düzey Bakış"},{"no":2,"ad":"Formül Temelleri ve Hata Ayıklama"},{"no":3,"ad":"Mantıksal Fonksiyonlar"},{"no":4,"ad":"Koşullu Sayma ve Toplama"},{"no":5,"ad":"DÜŞEYARA ve Arama Fonksiyonları"},{"no":6,"ad":"İNDİS, KAÇINCI ve Dinamik Başvuru"},{"no":7,"ad":"Metin Fonksiyonları"},{"no":8,"ad":"Tarih ve Saat Hesapları"},{"no":9,"ad":"Matematiksel ve Yuvarlama Fonksiyonları"},{"no":10,"ad":"İstatistiksel Analiz"},{"no":11,"ad":"Finansal Fonksiyonlar"},{"no":12,"ad":"Koşullu Biçimlendirme"},{"no":13,"ad":"Veri Doğrulama ve Giriş Denetimi"},{"no":14,"ad":"Sıralama, Filtreleme ve Gelişmiş Filtre"},{"no":15,"ad":"Pivot Tablolar"},{"no":16,"ad":"Tablolar ve Adlandırılmış Aralıklar"},{"no":17,"ad":"Grafikler ve Görselleştirme"},{"no":18,"ad":"Power Query ile Veri Alma"},{"no":19,"ad":"Makrolara Giriş ve VBA"},{"no":20,"ad":"Uçtan Uca Proje: Satış Panosu"}],"icindekilerEn":[{"no":1,"ad":"Advanced Overview of Excel"},{"no":2,"ad":"Formula Basics and Debugging"},{"no":3,"ad":"Logical Functions"},{"no":4,"ad":"Conditional Counting and Summing"},{"no":5,"ad":"VLOOKUP and Lookup Functions"},{"no":6,"ad":"INDEX, MATCH, and Dynamic Reference"},{"no":7,"ad":"Text Functions"},{"no":8,"ad":"Date and Time Calculations"},{"no":9,"ad":"Mathematical and Rounding Functions"},{"no":10,"ad":"Statistical Analysis"},{"no":11,"ad":"Financial Functions"},{"no":12,"ad":"Conditional Formatting"},{"no":13,"ad":"Data Validation and Entry Control"},{"no":14,"ad":"Sorting, Filtering, and Advanced Filter"},{"no":15,"ad":"PivotTables"},{"no":16,"ad":"Tables and Named Ranges"},{"no":17,"ad":"Charts and Visualization"},{"no":18,"ad":"Getting Data with Power Query"},{"no":19,"ad":"Introduction to Macros and VBA"},{"no":20,"ad":"End-to-End Project: Sales Dashboard"}]},"komut_istemi_kullanimi":{"slug":"komut_istemi_kullanimi","ad":"Komut İstemi Kullanımı","alt":"Siyah Ekrandan Otomasyona","kategori":"Veri ve Sistem","aciklama":"Dosya sistemi, boru hatları, betik yazımı ve sistem yönetimi komutları.","aciklamaUzun":"Bu kitap, komut satırını korkulacak bir yer olmaktan çıkarıp günlük iş aracına dönüştürmeyi amaçlar. Dosya ve klasör işlemleri en temel komutlardan başlanarak anlatılır. Yollar, göreli ve mutlak adresler, örneklerle netleştirilir. Boru hatları ve yönlendirme, küçük araçları birleştirmenin mantığını kurar. Metin arama ve süzme komutları, gerçek dosyalar üzerinde denenir. Betik yazımı, değişken ve koşul konularıyla adım adım ilerler. Ortam değişkenleri ve başlangıç dosyaları, çalışma ortamını kişiselleştirmeyi sağlar. Süreç yönetimi ve izleme, sorun gidermenin temel adımları olarak verilir. Ağ komutları, bağlantı sorunlarını ayırmayı öğretir. Her bölümde komutlar tek tek açıklanır ve çıktıları yorumlanır. Bölüm sonu soruları, komutları ezberlemek yerine mantığını kavramayı hedefler. Kitap, komut satırına yeni başlayan ve günlük işini hızlandırmak isteyen herkes için yazılmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Command Prompt Usage","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=oMn1EAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/komut-stemi-kullanm","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=R1FGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_komut_istemi_kullanimi","icindekiler":[{"no":1,"ad":"Komut Satırına Giriş ve Tarihçe"},{"no":2,"ad":"Kabuk, Terminal ve İlk Komutlar"},{"no":3,"ad":"Dosya Sistemi ve Yollar"},{"no":4,"ad":"Dizin Gezinme"},{"no":5,"ad":"Dosya İşlemleri"},{"no":6,"ad":"Klasör İşlemleri ve Kopyalama"},{"no":7,"ad":"Metin ve Çıktı İşleme"},{"no":8,"ad":"Yönlendirme ve Boru Hatları"},{"no":9,"ad":"Ortam Değişkenleri"},{"no":10,"ad":"Toplu İş Dosyalarına Giriş"},{"no":11,"ad":"Batch: Koşul ve Döngü"},{"no":12,"ad":"Batch: Parametre ve Hata Düzeyi"},{"no":13,"ad":"Sistem Bilgisi Komutları"},{"no":14,"ad":"Disk ve Dosya Sistemi"},{"no":15,"ad":"Ağ Komutları"},{"no":16,"ad":"Süreç ve Görev Yönetimi"},{"no":17,"ad":"Hizmetler ve Kayıt Defteri"},{"no":18,"ad":"İzinler ve Güvenlik"},{"no":19,"ad":"PowerShell'e Geçiş"},{"no":20,"ad":"Uçtan Uca Proje: Yedekleme Sistemi"}],"icindekilerEn":[{"no":1,"ad":"Introduction to the Command Line and History"},{"no":2,"ad":"Shell, Terminal and First Commands"},{"no":3,"ad":"File System and Paths"},{"no":4,"ad":"Directory Navigation"},{"no":5,"ad":"File Operations"},{"no":6,"ad":"Folder Operations and Copying"},{"no":7,"ad":"Text and Output Processing"},{"no":8,"ad":"Redirection and Pipes"},{"no":9,"ad":"Environment Variables"},{"no":10,"ad":"Introduction to Batch Files"},{"no":11,"ad":"Batch: Conditions and Loops"},{"no":12,"ad":"Batch: Parameters and Error Level"},{"no":13,"ad":"System Information Commands"},{"no":14,"ad":"Disk and File System"},{"no":15,"ad":"Network Commands"},{"no":16,"ad":"Process and Task Management"},{"no":17,"ad":"Services and Registry"},{"no":18,"ad":"Permissions and Security"},{"no":19,"ad":"Transition to PowerShell"},{"no":20,"ad":"End-to-End Project: Backup System"}]},"powershell_kullanimi":{"slug":"powershell_kullanimi","ad":"PowerShell Kullanımı","alt":"Komut Satırından Kurumsal Otomasyona","kategori":"Veri ve Sistem","aciklama":"Nesne boru hattından uzak yönetime, JEA'dan Pester'a uzanan uygulamalı bir PowerShell kılavuzu.","aciklamaUzun":"Bu kitap PowerShell'i tek tek komutların listesi olarak değil, nesne akışına dayanan bir otomasyon dili olarak öğretir. Cmdlet yapısından nesne boru hattına, değişken ve tür sisteminden gelişmiş fonksiyonlara, hata yönetiminden günlüklemeye kadar dilin tamamını sırayla kurar. Dosya sistemi ve kayıt defteri sağlayıcıları, WMI/CIM ile sistem envanteri, PowerShell Remoting ile çok makineli yönetim, modül ve Galeri ile paket dağıtımı, yürütme ilkesi ve JEA ile güvenlik sınırları, Pester ile test ve sonunda uçtan uca bir yönetim otomasyonu projesi anlatılır. Her bölüm gerçek bir iş senaryosuyla açılır, çalıştırılabilir örnekle sürer ve çıktı yorumuyla kapanır.","bolum":39,"ucretsiz":4,"yuzde":10,"dil":"Türkçe","adEn":"Using PowerShell","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=bJY5EgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=BlRGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_powershell_kullanimi","icindekiler":[{"no":1,"ad":"PowerShell'e Giriş ve Nesne Felsefesi"},{"no":2,"ad":"Kurulum, Sürümler ve İlk Oturum"},{"no":3,"ad":"Cmdlet Anatomisi ve Yardım Sistemi"},{"no":4,"ad":"Nesne Boru Hattı"},{"no":5,"ad":"Çıktı Biçimlendirme ve Görüntüleme"},{"no":6,"ad":"Değişkenler, Türler ve Kapsam"},{"no":7,"ad":"Diziler, Koleksiyonlar ve Hash Tabloları"},{"no":8,"ad":"Operatörler ve İfade Değerlendirme"},{"no":9,"ad":"Karar Yapıları ve Döngüler"},{"no":10,"ad":"Fonksiyonlar ve Parametreler"},{"no":11,"ad":"Hata Yönetimi ve Günlükleme"},{"no":12,"ad":"Dosya Sistemi ve Sağlayıcılar"},{"no":13,"ad":"Metin İşleme ve Düzenli İfadeler"},{"no":14,"ad":"JSON, XML ve CSV ile Veri İşleme"},{"no":15,"ad":"Süreç, Hizmet ve CIM Yönetimi"},{"no":16,"ad":"Kayıt Defteri ve Yapılandırma"},{"no":17,"ad":"PowerShell Remoting"},{"no":18,"ad":"Modüller ve Paket Yönetimi"},{"no":19,"ad":"Güvenlik: Yürütme İlkesi, İmzalama ve Şifreleme"},{"no":20,"ad":"JEA: Tam Yetki Vermeden Yönetim"},{"no":21,"ad":"Pester ile Test"},{"no":22,"ad":"Performans ve Optimizasyon"},{"no":23,"ad":"Bulut Yönetimi"},{"no":24,"ad":"Dizin Hizmeti ve Kullanıcı Yönetimi"},{"no":25,"ad":"Zamanlanmış Görevler ve Otomasyon"},{"no":26,"ad":"Hata Ayıklama"},{"no":27,"ad":"Kod Kalitesi ve Statik Analiz"},{"no":28,"ad":"Sık Sorulan Sorular ve Yanlış İnanışlar"},{"no":29,"ad":"Hızlı Başvuru"},{"no":30,"ad":"Kapanış Projesi: Uçtan Uca Otomasyon"},{"no":31,"ad":"Windows PowerShell 5.1 ve 7 Karşılaştırması"},{"no":32,"ad":"Klavye Kısayolları ve Günlük İpuçları"},{"no":33,"ad":"Alıştırmalar ve Çözümler"},{"no":34,"ad":"Windows Update ve Yazılım Dağıtımı"},{"no":35,"ad":"REST API ve Web Servisleri"},{"no":36,"ad":"Günlükleme, Denetim ve Uyumluluk"},{"no":37,"ad":"Darboğaz Analizi ve Ölçüm"},{"no":38,"ad":"Kod İncelemesi ve Yeniden Düzenleme"},{"no":39,"ad":"Kapanış: Son Sorular ve Terimler"}],"icindekilerEn":[{"no":1,"ad":"Introduction to PowerShell and the Object Philosophy"},{"no":2,"ad":"Installation, Versions, and the First Session"},{"no":3,"ad":"Cmdlet Anatomy and the Help System"},{"no":4,"ad":"The Object Pipeline"},{"no":5,"ad":"Output Formatting and Display"},{"no":6,"ad":"Variables, Types, and Scope"},{"no":7,"ad":"Arrays, Collections, and Hash Tables"},{"no":8,"ad":"Operators and Expression Evaluation"},{"no":9,"ad":"Decision Structures and Loops"},{"no":10,"ad":"Functions and Parameters"},{"no":11,"ad":"Error Handling and Logging"},{"no":12,"ad":"File System and Providers"},{"no":13,"ad":"Text Processing and Regular Expressions"},{"no":14,"ad":"Data Processing with JSON, XML, and CSV"},{"no":15,"ad":"Process, Service, and CIM Management"},{"no":16,"ad":"The Registry and Configuration"},{"no":17,"ad":"PowerShell Remoting"},{"no":18,"ad":"Modules and Package Management"},{"no":19,"ad":"Security: Execution Policy, Signing, and Encryption"},{"no":20,"ad":"JEA: Administration Without Full Privileges"},{"no":21,"ad":"Testing with Pester"},{"no":22,"ad":"Performance and Optimization"},{"no":23,"ad":"Cloud Management"},{"no":24,"ad":"Directory Service and User Management"},{"no":25,"ad":"Scheduled Tasks and Automation"},{"no":26,"ad":"Debugging"},{"no":27,"ad":"Code Quality and Static Analysis"},{"no":28,"ad":"Frequently Asked Questions and Misconceptions"},{"no":29,"ad":"Quick Reference"},{"no":30,"ad":"Closing Project: End-to-End Automation"},{"no":31,"ad":"Windows PowerShell 5.1 vs. 7 Comparison"},{"no":32,"ad":"Keyboard Shortcuts and Daily Tips"},{"no":33,"ad":"Exercises and Solutions"},{"no":34,"ad":"Windows Update and Software Deployment"},{"no":35,"ad":"REST API and Web Services"},{"no":36,"ad":"Logging, Auditing, and Compliance"},{"no":37,"ad":"Bottleneck Analysis and Measurement"},{"no":38,"ad":"Code Review and Refactoring"},{"no":39,"ad":"Closing: Final Questions and Terms"}]},"python_ile_veri_bilimi":{"slug":"python_ile_veri_bilimi","ad":"Python ile Veri Bilimi","alt":"Ham Veriden Temiz Tabloya, Tablodan Karara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"pandas, NumPy, görselleştirme, istatistik ve uçtan uca analiz.","aciklamaUzun":"Bu kitap, veri bilimini uçtan uca bir iş akışı olarak öğretir. Veri okuma ve temizleme, her projenin gerçek başlangıcı olarak ele alınır. NumPy dizileri ve pandas tabloları, günlük iş örnekleriyle anlatılır. Eksik veri, aykırı değer ve tip dönüşümü konuları ayrıntılı işlenir. Betimsel istatistik, veriyi tanımanın aracı olarak sunulur. Görselleştirme, mesaj odaklı grafik tasarımı ilkeleriyle birlikte verilir. Gruplama ve birleştirme işlemleri, gerçek tablolarla uygulanır. Zaman serisi ve dönemsel analiz, pratik örneklerle tanıtılır. Modelleme bölümü, veri biliminin makine öğrenmesine bağlandığı yeri gösterir. Her bölümde kod eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, öğrendiğinizi kendi verinizde denemenizi amaçlar. Kitap, veriyle çalışmaya yeni başlayan ve Python bilen okur için yazılmıştır. Anlatımda ezber değil, karar gerekçesi öne çıkarılır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Python for Data Science","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=0rcxEgAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/python-ile-veri-bilimi-1","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=I1RGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_python_ile_veri_bilimi","icindekiler":[{"no":1,"ad":"Veri Bilimine Giriş"},{"no":2,"ad":"Python Ortamı ve Araçlar"},{"no":3,"ad":"NumPy ile Sayısal Veri"},{"no":4,"ad":"pandas: DataFrame"},{"no":5,"ad":"Veri Okuma ve Yazma"},{"no":6,"ad":"Veri Temizliği"},{"no":7,"ad":"Eksik ve Aykırı Değerler"},{"no":8,"ad":"Gruplama ve Özetleme"},{"no":9,"ad":"Birleştirme ve Yeniden Şekillendirme"},{"no":10,"ad":"Zaman Serileri"},{"no":11,"ad":"Keşifsel Veri Analizi"},{"no":12,"ad":"Matplotlib ile Görselleştirme"},{"no":13,"ad":"Seaborn ile Görselleştirme"},{"no":14,"ad":"İstatistiksel Temeller"},{"no":15,"ad":"Olasılık ve Dağılımlar"},{"no":16,"ad":"Hipotez Testleri"},{"no":17,"ad":"Korelasyon ve Regresyon"},{"no":18,"ad":"Özellik Mühendisliği"},{"no":19,"ad":"Analizden Rapor ve Otomasyon"},{"no":20,"ad":"Uçtan Uca Proje"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Data Science"},{"no":2,"ad":"The Python Environment and Tools"},{"no":3,"ad":"Numerical Data with NumPy"},{"no":4,"ad":"pandas: DataFrame"},{"no":5,"ad":"Reading and Writing Data"},{"no":6,"ad":"Data Cleaning"},{"no":7,"ad":"Missing and Outlier Values"},{"no":8,"ad":"Grouping and Summarizing"},{"no":9,"ad":"Merging and Reshaping"},{"no":10,"ad":"Time Series"},{"no":11,"ad":"Exploratory Data Analysis"},{"no":12,"ad":"Visualization with Matplotlib"},{"no":13,"ad":"Visualization with Seaborn"},{"no":14,"ad":"Statistical Foundations"},{"no":15,"ad":"Probability and Distributions"},{"no":16,"ad":"Hypothesis Tests"},{"no":17,"ad":"Correlation and Regression"},{"no":18,"ad":"Feature Engineering"},{"no":19,"ad":"From Analysis to Report and Automation"},{"no":20,"ad":"End-to-End Project"}]},"veri_ambari_ve_veri_madenciligi":{"slug":"veri_ambari_ve_veri_madenciligi","ad":"Veri Ambarı ve Veri Madenciliği","alt":"Ham Veriden Karara Giden Hat","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Veri ambarı mimarisi, ETL, boyut modelleme ve madencilik yöntemleri.","aciklamaUzun":"Bu kitap, veri ambarını bir depo değil, karar altyapısı olarak anlatır. Katmanlı mimari, ham veriden rapora uzanan akışla kurulur. ETL süreçleri, çıkarma, dönüştürme ve yükleme adımlarıyla ayrıntılı işlenir. Boyut modelleme, yıldız ve kar tanesi şemalarıyla açıklanır. Yavaş değişen boyutlar, gerçek iş senaryolarıyla verilir. Veri kalitesi, ölçüm ve denetim kurallarıyla ele alınır. Veri madenciliği, sınıflandırma ve kümeleme yöntemleriyle tanıtılır. Ölçüt seçimi ve sonuç yorumu, iş diline çevrilerek sunulur. Raporlama ve gösterge panoları, mesaj odaklı tasarımla işlenir. Her bölümde SQL ve kod örnekleri eksiksiz verilir. Bölüm sonu soruları, konuyu kendi verinizde denemenizi sağlar. Kitap, veriyle kurumsal düzeyde çalışan ve analitik altyapı kurmak isteyen okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Data Warehousing and Data Mining","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=3RIuEAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/veri-ambar-ve-veri-madenciligi","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=RVRGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_veri_ambari_ve_veri_madenciligi","icindekiler":[{"no":1,"ad":"Veri Ambarına Giriş"},{"no":2,"ad":"Ambar Mimarisi ve Yaklaşımlar"},{"no":3,"ad":"Boyut Modelleme"},{"no":4,"ad":"Boyutlar ve Anahtarlar"},{"no":5,"ad":"Yavaş Değişen Boyutlar"},{"no":6,"ad":"Veri Çıkarma"},{"no":7,"ad":"Dönüştürme ve Yükleme"},{"no":8,"ad":"ETL/ELT Hatları"},{"no":9,"ad":"Veri Kalitesi"},{"no":10,"ad":"Başarım ve Sorgu Eniyileme"},{"no":11,"ad":"OLAP ve Küp Mantığı"},{"no":12,"ad":"İleri SQL ve Analitik Sorgular"},{"no":13,"ad":"Veri Madenciliğine Giriş"},{"no":14,"ad":"Birliktelik Kuralları ve Kümeleme"},{"no":15,"ad":"Sınıflandırma ve Regresyon"},{"no":16,"ad":"Değerlendirme ve Yorumlama"},{"no":17,"ad":"Proje: Ambar Kurulumu"},{"no":18,"ad":"Gerçek Zamanlı ve Akış"},{"no":19,"ad":"Yönetişim ve Veri Sözlüğü"},{"no":20,"ad":"Sürdürülebilir Ambar"}],"icindekilerEn":[{"no":1,"ad":"Introduction to the Data Warehouse"},{"no":2,"ad":"Warehouse Architecture and Approaches"},{"no":3,"ad":"Dimensional Modelling"},{"no":4,"ad":"Dimensions and Keys"},{"no":5,"ad":"Slowly Changing Dimensions"},{"no":6,"ad":"Data Extraction"},{"no":7,"ad":"Transformation and Loading"},{"no":8,"ad":"ETL/ELT Pipelines"},{"no":9,"ad":"Data Quality"},{"no":10,"ad":"Performance and Query Optimisation"},{"no":11,"ad":"OLAP and Cube Logic"},{"no":12,"ad":"Advanced SQL and Analytical Queries"},{"no":13,"ad":"Introduction to Data Mining"},{"no":14,"ad":"Association Rules and Clustering"},{"no":15,"ad":"Classification and Regression"},{"no":16,"ad":"Evaluation and Interpretation"},{"no":17,"ad":"Project: Warehouse Setup"},{"no":18,"ad":"Real-Time and Streaming"},{"no":19,"ad":"Governance and Data Dictionary"},{"no":20,"ad":"Sustainable Warehouse"}]},"veri_tabani_tasarimi":{"slug":"veri_tabani_tasarimi","ad":"Veri Tabanı Tasarımı","alt":"Modelden İndekse, Kısıttan Kurtarmaya","kategori":"Veri ve Sistem","aciklama":"İlişkisel model, normalleştirme, SQL, indeksleme ve işlem yönetimi.","aciklamaUzun":"Bu kitap, veritabanı tasarımını tablo oluşturmaktan çok modelleme kararı olarak öğretir. İlişkisel model, varlık ve ilişki kavramlarıyla kurulur. Normalleştirme, tekrar ve tutarsızlığı azaltmanın aracı olarak adım adım anlatılır. Birincil ve yabancı anahtarlar, bütünlük kurallarıyla birlikte işlenir. SQL, sorgu yazmanın mantığı üzerinden öğretilir. Birleştirmeler, gerçek tablolarla ve artan zorlukta verilir. İndeksleme, sorgu planı okuma ile birlikte ele alınır. İşlem yönetimi, eşzamanlılık ve kilit konularıyla açıklanır. Yedekleme ve kurtarma, veri kaybını önlemenin parçası olarak sunulur. Her bölümde SQL örnekleri eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, tasarım kararını gerekçelendirmenizi ister. Kitap, veritabanı kuracak ve yönetecek okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Database Design","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=2xIuEAAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=lFRGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_veri_tabani_tasarimi","icindekiler":[{"no":1,"ad":"Veri Tabanına Giriş"},{"no":2,"ad":"Varlık–İlişki Modelleme"},{"no":3,"ad":"Anahtarlar ve Kısıtlar"},{"no":4,"ad":"Normalleştirme"},{"no":5,"ad":"İşlemler ve ACID"},{"no":6,"ad":"İndeksleme"},{"no":7,"ad":"Sorgu Eniyileme"},{"no":8,"ad":"Görünüm, Bölümleme ve Kümeleme"},{"no":9,"ad":"Kurtarma ve Yedekleme"},{"no":10,"ad":"Güvenlik ve Yetkilendirme"},{"no":11,"ad":"Eşzamanlılık ve Kilitler"},{"no":12,"ad":"Dağıtık Veritabanları ve Çoğaltma"},{"no":13,"ad":"Şema Göçü ve Sürümleme"},{"no":14,"ad":"NoSQL ve Model Seçimi"},{"no":15,"ad":"Başarım ve İzleme"},{"no":16,"ad":"Test ve Kalite"},{"no":17,"ad":"Proje: Kütüphane Veritabanı"},{"no":18,"ad":"Analitik ve Yeni Yaklaşımlar"},{"no":19,"ad":"Sürdürülebilirlik ve Dokümantasyon"},{"no":20,"ad":"Veritabanı Seçimi ve Kapanış"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Databases"},{"no":2,"ad":"Entity–Relationship Modeling"},{"no":3,"ad":"Keys and Constraints"},{"no":4,"ad":"Normalization"},{"no":5,"ad":"Transactions and ACID"},{"no":6,"ad":"Indexing"},{"no":7,"ad":"Query Optimization"},{"no":8,"ad":"Views, Partitioning, and Clustering"},{"no":9,"ad":"Recovery and Backup"},{"no":10,"ad":"Security and Authorization"},{"no":11,"ad":"Concurrency and Locks"},{"no":12,"ad":"Distributed Databases and Replication"},{"no":13,"ad":"Schema Migration and Versioning"},{"no":14,"ad":"NoSQL and Model Selection"},{"no":15,"ad":"Performance and Monitoring"},{"no":16,"ad":"Testing and Quality"},{"no":17,"ad":"Project: Library Database"},{"no":18,"ad":"Analytics and New Approaches"},{"no":19,"ad":"Sustainability and Documentation"},{"no":20,"ad":"Database Selection and Closing"}]},"yazilimcilar_icin_ingilizce":{"slug":"yazilimcilar_icin_ingilizce","ad":"Yazılımcılar için İngilizce","alt":"Hata Mesajından Ekip İletişimine","kategori":"Matematik ve Dil","aciklama":"Günlük yazılım sözcükleri, Git/GitHub/GitLab ve IDE terimleri, jargon, hata mesajları: 733 terimlik İngilizce–Türkçe sözlük ve yazılı iletişim kalıpları.","aciklamaUzun":"Bu kitap, yazılımda gereken İngilizceyi günlük işin içinden öğretir. Hata mesajı okumak, ilk ve en çok işe yarayan beceri olarak ele alınır. Doküman okuma, sürüm notu ve API başvurusu üzerinden anlatılır. Kod ve yorum dili, adlandırma kurallarıyla birlikte işlenir. Commit, pull request ve kod incelemesi kalıpları örnekleriyle verilir. Git, GitHub ve GitLab terimleri ayrı tablolarda toplanmıştır. Visual Studio ve IDE terimleri, günlük kullanılan komutlarla birlikte açıklanır. Toplantı, e-posta ve mülakat dili, kalıp cümlelerle öğretilir. Telaffuz ve dinleme, kısa ve uygulanabilir alıştırmalarla desteklenir. Sözlük bölümünde yüzlerce terim İngilizce–Türkçe karşılıklarıyla verilir. Her bölümde örnek metin ve tablo bulunur. Bölüm sonu soruları, kalıbı kendi cümlenizde kullanmanızı ister. Kitap, teknik İngilizcesini güçlendirmek isteyen yazılımcı ve öğrenciler için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=3LcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"","kobo":"","apple":""},"satisVarEn":false,"fiyat":500,"urunId":"kitap_yazilimcilar_icin_ingilizce","icindekiler":[{"no":1,"ad":"Neden İngilizce?"},{"no":2,"ad":"Teknik Sözcük Dağarcığı"},{"no":3,"ad":"Hata Mesajlarını Okumak"},{"no":4,"ad":"Dokümantasyon Okuma"},{"no":5,"ad":"Kod ve Yorum Dili"},{"no":6,"ad":"Değişken ve Fonksiyon Adlandırma"},{"no":7,"ad":"Commit Mesajları"},{"no":8,"ad":"Pull Request ve Kod İncelemesi"},{"no":9,"ad":"Hata Raporu Yazmak"},{"no":10,"ad":"Toplantı ve Günlük Akış"},{"no":11,"ad":"E-posta ve Mesajlaşma"},{"no":12,"ad":"Mülakat İngilizcesi"},{"no":13,"ad":"Teknik Sunum"},{"no":14,"ad":"Sesli İletişim ve Telaffuz"},{"no":15,"ad":"Dinleme: Video ve Podcast"},{"no":16,"ad":"Akademik Makale Okuma"},{"no":17,"ad":"RFC ve Standart Okuma"},{"no":18,"ad":"Forum ve GitHub Tartışması"},{"no":19,"ad":"Kültürlerarası İletişim"},{"no":20,"ad":"Proje: Teknik İngilizce Portföyü"}],"icindekilerEn":[]},"yazilimcilar_icin_matematik":{"slug":"yazilimcilar_icin_matematik","ad":"Yazılımcılar için Matematik","alt":"Sezgiden Modele, Modelden Kanıta","kategori":"Matematik ve Dil","aciklama":"Kümeler, mantık, sayı sistemleri, cebir, olasılık ve algoritma matematiği.","aciklamaUzun":"Bu kitap, matematiği sınav konusu olmaktan çıkarıp yazılım kararına bağlar. Kümeler ve fonksiyonlar, veri gruplamanın dili olarak anlatılır. Mantık, koşul yazmanın kurallarını kurar. Sayı sistemleri ve bit işlemleri, taşma ve yuvarlama hatalarını açıklar. Boolean cebiri, koşul sadeleştirmenin aracı olarak işlenir. Modüler aritmetik, döngüsel sayma ve hash mantığını kurar. Kombinatorik ve olasılık, test kapsamı ve risk hesabıyla bağlanır. İstatistik, ölçüm yanılgılarını göstermek için kullanılır. Lineer cebir, vektör ve matris işlemleriyle sunulur. Türev ve integral, en iyileme ve birikim konularıyla ele alınır. Grafikler, ağaçlar ve karmaşıklık, algoritma seçiminin temeli olarak verilir. Her bölümde elle hesap ve kod birlikte yer alır. Kitap, matematiği iş için tazelemek isteyen yazılımcıya hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Mathematics for Programmers","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=6LcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=CVhGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_yazilimcilar_icin_matematik","icindekiler":[{"no":1,"ad":"Matematiğe Giriş"},{"no":2,"ad":"Kümeler ve Fonksiyonlar"},{"no":3,"ad":"Mantık"},{"no":4,"ad":"Sayı Sistemleri"},{"no":5,"ad":"Boolean Cebiri"},{"no":6,"ad":"Modüler Aritmetik"},{"no":7,"ad":"Kombinatorik"},{"no":8,"ad":"Olasılık"},{"no":9,"ad":"İstatistik"},{"no":10,"ad":"Diziler ve Seriler"},{"no":11,"ad":"Lineer Cebir: Vektörler"},{"no":12,"ad":"Matrisler"},{"no":13,"ad":"Türev"},{"no":14,"ad":"İntegral"},{"no":15,"ad":"Graf Teorisi"},{"no":16,"ad":"Ağaçlar ve Yollar"},{"no":17,"ad":"Algoritma Karmaşıklığı"},{"no":18,"ad":"Sayı Teorisi ve Kriptografi"},{"no":19,"ad":"Optimizasyon"},{"no":20,"ad":"Proje: Matematiksel Modelleme"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Mathematics"},{"no":2,"ad":"Sets and Functions"},{"no":3,"ad":"Logic"},{"no":4,"ad":"Number Systems"},{"no":5,"ad":"Boolean Algebra"},{"no":6,"ad":"Modular Arithmetic"},{"no":7,"ad":"Combinatorics"},{"no":8,"ad":"Probability"},{"no":9,"ad":"Statistics"},{"no":10,"ad":"Sequences and Series"},{"no":11,"ad":"Linear Algebra: Vectors"},{"no":12,"ad":"Matrices"},{"no":13,"ad":"Derivative"},{"no":14,"ad":"Integral"},{"no":15,"ad":"Graph Theory"},{"no":16,"ad":"Trees and Paths"},{"no":17,"ad":"Algorithm Complexity"},{"no":18,"ad":"Number Theory and Cryptography"},{"no":19,"ad":"Optimization"},{"no":20,"ad":"Project: Mathematical Modeling"}]},"bilisim_ve_yapay_zeka_hukuku":{"slug":"bilisim_ve_yapay_zeka_hukuku","ad":"Bilişim ve Yapay Zeka Hukuku","alt":"Veriden Sorumluluğa, Düzenlemeden Uygulamaya","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Yapay zekânın hukuk düzenindeki yerini; veri koruma, sorumluluk, fikri mülkiyet, ceza, iş, tüketici, rekabet ve düzenleme başlıklarında bütüncül biçimde inceleyen uygulamalı bir kılavuz.","aciklamaUzun":"Bu kitap, yapay zekâ sistemlerini yalnızca teknik bir yenilik olarak değil; haklar, yükümlülükler ve sorumluluk ilişkileri üreten birer sosyoteknik sistem olarak ele alır. Bilişim hukukunun temel kavramlarından başlar; veri koruma, fikri mülkiyet, sözleşme, ürün sorumluluğu, haksız fiil, ceza, iş, tüketici, ayrımcılık ve rekabet hukuku başlıklarını gerçek olay örgüleriyle işler. AB Yapay Zekâ Yasası, Türkiye'deki kurumsal çerçeve ve uluslararası ilkeler karşılaştırmalı olarak değerlendirilir. Her bölüm kavramı tanımlar, normu açıklar, olayı çözer ve uygulanabilir bir kontrol listesiyle biter. Hukuk öğrencileri, avukatlar, uyum uzmanları, ürün yöneticileri ve yapay zekâ geliştiren ekipler için başvuru kaynağıdır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Information Technology and Artificial Intelligence Law","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=qfZBEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=LVhGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_bilisim_ve_yapay_zeka_hukuku","icindekiler":[{"no":1,"ad":"Bilişim Hukukuna Giriş: Kavramlar, Kaynaklar ve Yöntem"},{"no":2,"ad":"Yapay Zekânın Teknik Anatomisi ve Hukuki Karşılıkları"},{"no":3,"ad":"Veri Koruma Hukuku: Kişisel Veri, Hukuki Sebep ve Otomatik Kararlar"},{"no":4,"ad":"Özel Nitelikli Veriler, Biyometri ve Yüz Tanıma"},{"no":5,"ad":"Fikri Mülkiyet ve Telif Hukuku: Eğitim Verileri ve Üretilen Çıktılar"},{"no":6,"ad":"Marka, Patent, Ticari Sır ve Haksız Rekabet Açısından Yapay Zekâ"},{"no":7,"ad":"Yapay Zekâ Sözleşmeleri: Hizmet, Lisans, Veri İşleme ve Sorumluluk"},{"no":8,"ad":"Ürün Sorumluluğu ve Yapay Zekâ Sistemlerindeki Zararlar"},{"no":9,"ad":"Haksız Fiil Sorumluluğu, İspat ve Tazminat"},{"no":10,"ad":"Ceza Hukuku ve Yapay Zekâ: Suç, Kusur ve Delil"},{"no":11,"ad":"İş Hukuku ve Yapay Zekâ: İşe Alım, İzleme ve Fesih"},{"no":12,"ad":"Tüketici Hukuku, Dijital Hizmetler ve Karanlık Desenler"},{"no":13,"ad":"Ayrımcılık Yasağı, Eşitlik ve Temel Haklar"},{"no":14,"ad":"AB Yapay Zekâ Yasası: Risk Sınıfları, Yükümlülükler ve Uyum"},{"no":15,"ad":"Türkiye'de Yapay Zekâ Düzenlemeleri ve Kurumsal Çerçeve"},{"no":16,"ad":"Rekabet Hukuku ve Dijital Piyasalarda Algoritmik Davranış"},{"no":17,"ad":"Kurumsal Yapay Zekâ Yönetişimi ve Uyum Programı"},{"no":18,"ad":"İspat, Dijital Delil ve Bilirkişilik"},{"no":19,"ad":"Sektörel Uygulamalar: Sağlık, Finans, Kamu ve Eğitim"},{"no":20,"ad":"Gelecek, Kariyer ve Uygulama Rehberi"}],"icindekilerEn":[{"no":1,"ad":"Introduction to IT Law: Concepts, Sources and Method"},{"no":2,"ad":"The Technical Anatomy of AI and Its Legal Counterparts"},{"no":3,"ad":"Data Protection Law: Personal Data, Legal Basis and Automated Decisions"},{"no":4,"ad":"Special Categories of Data, Biometrics and Facial Recognition"},{"no":5,"ad":"Intellectual Property and Copyright Law: Training Data and Generated Outputs"},{"no":6,"ad":"Artificial Intelligence from the Perspective of Trade Marks, Patents, Trade Secrets and Unfair Competition"},{"no":7,"ad":"AI Contracts: Services, Licensing, Data Processing and Liability"},{"no":8,"ad":"Product Liability and Harm Caused by AI Systems"},{"no":9,"ad":"Tort Liability, Proof and Compensation"},{"no":10,"ad":"Criminal Law and Artificial Intelligence: Offence, Fault and Evidence"},{"no":11,"ad":"Labour Law and Artificial Intelligence: Recruitment, Monitoring and Termination"},{"no":12,"ad":"Consumer Law, Digital Services and Dark Patterns"},{"no":13,"ad":"Prohibition of Discrimination, Equality and Fundamental Rights"},{"no":14,"ad":"The EU AI Act: Risk Classes, Obligations and Compliance"},{"no":15,"ad":"AI Regulations and the Institutional Framework in Türkiye"},{"no":16,"ad":"Competition Law and Algorithmic Conduct in Digital Markets"},{"no":17,"ad":"Corporate AI Governance and Compliance Programme"},{"no":18,"ad":"Proof, Digital Evidence and Expert Evidence"},{"no":19,"ad":"Sectoral Applications: Health, Finance, Public Sector and Education"},{"no":20,"ad":"The Future, Career and Practice Guide"}]},"web_tasarimi_ve_kodlama":{"slug":"web_tasarimi_ve_kodlama","ad":"Web Tasarımı ve Kodlama","alt":"","kategori":"Web Geliştirme","aciklama":"HTML, CSS, JavaScript, responsive tasarım ve yayına alma.","aciklamaUzun":"Bu kitap, bir HTML dosyasından başlayıp yayına hazır siteye uzanan tek bir hat kurar. Yapı, görünüm ve davranış katmanları ayrı ayrı ama birbirine bağlı biçimde öğretilir. Semantik işaretleme, erişilebilirliğin temeli olarak anlatılır. CSS'te kutu modeli, düzen ve duyarlılık adım adım işlenir. Flexbox ve Grid, gerçek sayfa iskeletleri üzerinden verilir. Tipografi ve renk, okunurluk ve kontrast ölçütleriyle ele alınır. Erişilebilirlik, ayrı bir bölüm olarak değil her konunun parçası olarak işlenir. JavaScript, DOM ve olay yönetimiyle tanıtılır. Form doğrulama, fetch ve bileşen düşüncesi uygulamalı örneklerle verilir. Başarım, ölçüm ve iyileştirme sırasıyla anlatılır. Her bölümde kod eksiksiz verilir ve kararlar gerekçelendirilir. Bölüm sonu soruları, konuyu kendi projenizde uygulamanızı sağlar. Kitap, web'e sistemli girmek isteyen herkes için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Web Design and Coding","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=DcVvEAAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=uFhGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_web_tasarimi_ve_kodlama","icindekiler":[{"no":1,"ad":"Web'e Giriş"},{"no":2,"ad":"HTML Temelleri"},{"no":3,"ad":"Semantik HTML ve Formlar"},{"no":4,"ad":"CSS Temelleri"},{"no":5,"ad":"Kutu Modeli ve Yerleşim"},{"no":6,"ad":"Flexbox ve Grid"},{"no":7,"ad":"Duyarlı Tasarım"},{"no":8,"ad":"Tipografi ve Renk"},{"no":9,"ad":"Görsel ve Medya"},{"no":10,"ad":"Erişilebilirlik"},{"no":11,"ad":"JavaScript Temelleri"},{"no":12,"ad":"DOM ve Olaylar"},{"no":13,"ad":"Form Doğrulama ve Veri"},{"no":14,"ad":"Fetch ve API"},{"no":15,"ad":"Bileşen Düşüncesi"},{"no":16,"ad":"CSS Değişkenleri ve Tema"},{"no":17,"ad":"Animasyon ve Geçiş"},{"no":18,"ad":"Başarım ve Optimizasyon"},{"no":19,"ad":"Yayınlama ve Bakım"},{"no":20,"ad":"Proje: Kişisel Site"}],"icindekilerEn":[{"no":1,"ad":"Introduction to the Web"},{"no":2,"ad":"HTML Basics"},{"no":3,"ad":"Semantic HTML and Forms"},{"no":4,"ad":"CSS Basics"},{"no":5,"ad":"Box Model and Layout"},{"no":6,"ad":"Flexbox and Grid"},{"no":7,"ad":"Responsive Design"},{"no":8,"ad":"Typography and Colour"},{"no":9,"ad":"Images and Media"},{"no":10,"ad":"Accessibility"},{"no":11,"ad":"JavaScript Basics"},{"no":12,"ad":"DOM and Events"},{"no":13,"ad":"Form Validation and Data"},{"no":14,"ad":"Fetch and API"},{"no":15,"ad":"Thinking in Components"},{"no":16,"ad":"CSS Variables and Theme"},{"no":17,"ad":"Animation and Transition"},{"no":18,"ad":"Performance and Optimisation"},{"no":19,"ad":"Deployment and Maintenance"},{"no":20,"ad":"Project: Personal Site"}]},"php_ve_mysql_ile_web_gelistirme":{"slug":"php_ve_mysql_ile_web_gelistirme","ad":"PHP & MySQL ile Web Geliştirme","alt":"Sunucudan Veriye, Veriden Güvenli Uygulamaya","kategori":"Web Geliştirme","aciklama":"PHP ve MySQL ile güvenli, katmanlı web uygulaması geliştirme.","aciklamaUzun":"Bu kitap, sunucu tarafını dil ve veritabanı birlikte öğreterek kurar. PHP'nin çalışma modeli, istek ve yanıt döngüsü üzerinden anlatılır. Türler, fonksiyonlar ve metin işlemleri günlük örneklerle verilir. Form verisi, doğrulama ve kaçırma birlikte ele alınır. Oturum ve çerezler, durum yönetiminin araçları olarak işlenir. MySQL şeması, tür seçimi ve ilişkilerle kurulur. SQL sorguları, filtre ve birleştirme örnekleriyle öğretilir. PDO ile hazır sorgular, enjeksiyonu kökten engelleyen yaklaşım olarak anlatılır. CRUD uygulaması, adım adım tamamlanan bir projede birleştirilir. Kimlik doğrulama ve yetkilendirme, güvenlik gözetilerek işlenir. Hata yönetimi ve günlük, canlı ortamın parçası olarak sunulur. Her bölümde kod eksiksiz verilir. Kitap, sunucu tarafına yeni giren ve güvenli uygulama kurmak isteyen okuru hedefler.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Web Development with PHP & MySQL","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=OqHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/php-mysql-ile-web-programlama","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=0FhGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_php_ve_mysql_ile_web_gelistirme","icindekiler":[{"no":1,"ad":"PHP'ye Giriş"},{"no":2,"ad":"Değişkenler ve Veri Türleri"},{"no":3,"ad":"Karar ve Döngüler"},{"no":4,"ad":"Fonksiyonlar"},{"no":5,"ad":"Metin ve Dizi İşlevleri"},{"no":6,"ad":"Form Verisi ve Süper Küreseller"},{"no":7,"ad":"Oturum ve Çerezler"},{"no":8,"ad":"Dosya İşlemleri"},{"no":9,"ad":"MySQL'e Giriş"},{"no":10,"ad":"SQL Sorguları"},{"no":11,"ad":"PDO ile Veritabanı"},{"no":12,"ad":"CRUD Uygulaması"},{"no":13,"ad":"SQL Enjeksiyonu ve Güvenli Sorgu"},{"no":14,"ad":"Kimlik Doğrulama"},{"no":15,"ad":"Yetkilendirme ve Roller"},{"no":16,"ad":"Şablonlama ve Yapı"},{"no":17,"ad":"Hata Yönetimi ve Günlük"},{"no":18,"ad":"Test ve Kalite"},{"no":19,"ad":"Yayınlama ve Bakım"},{"no":20,"ad":"Proje: Blog Uygulaması"}],"icindekilerEn":[{"no":1,"ad":"Introduction to PHP"},{"no":2,"ad":"Variables and Data Types"},{"no":3,"ad":"Decisions and Loops"},{"no":4,"ad":"Functions"},{"no":5,"ad":"String and Array Functions"},{"no":6,"ad":"Form Data and Superglobals"},{"no":7,"ad":"Sessions and Cookies"},{"no":8,"ad":"File Operations"},{"no":9,"ad":"Introduction to MySQL"},{"no":10,"ad":"SQL Queries"},{"no":11,"ad":"Database with PDO"},{"no":12,"ad":"CRUD Application"},{"no":13,"ad":"SQL Injection and Secure Queries"},{"no":14,"ad":"Authentication"},{"no":15,"ad":"Authorization and Roles"},{"no":16,"ad":"Templating and Structure"},{"no":17,"ad":"Error Handling and Logging"},{"no":18,"ad":"Testing and Quality"},{"no":19,"ad":"Publishing and Maintenance"},{"no":20,"ad":"Project: Blog Application"}]},"windows_11_kullanimi":{"slug":"windows_11_kullanimi","ad":"Windows 11 Kullanımı","alt":"","kategori":"İşletim Sistemleri","aciklama":"Masaüstü, ayarlar, dosya yönetimi ve bakım: günlük kullanımın tamamı.","aciklamaUzun":"Bu kitap, Windows 11'i günlük kullanımın tamamı üzerinden öğretir. Masaüstü, görev çubuğu ve pencere yönetimi temel alışkanlıklarla başlar. Dosya ve klasör düzeni, kaybolmayan bir yapı kurmak için anlatılır. Ayarlar ve kişiselleştirme, gereksiz seçenekten arındırılarak verilir. Arama ve kısayollar, günlük zamandan tasarruf ettirecek biçimde işlenir. Hesaplar ve güvenlik, yerel ve bulut hesap ayrımıyla ele alınır. Güncellemeler ve BitLocker, veri korumanın iki ayağı olarak sunulur. Sistem araçları ve sorun giderme, adım adım yöntemlerle verilir. Ağ ve paylaşım, ev ve ofis senaryolarıyla anlatılır. Uygulama kurulumu ve kaldırma, kalıntı temizliğiyle birlikte işlenir. Yedekleme ve onarım, veri kaybını önleyen alışkanlıklar olarak verilir. Kitap, bilgisayarını düzenli ve güvenli kullanmak isteyen herkes için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Using Windows 11","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=jEoyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=4lhGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_windows_11_kullanimi","icindekiler":[{"no":1,"ad":"Windows 11'e Giriş"},{"no":2,"ad":"Dosya ve Klasör Yönetimi"},{"no":3,"ad":"Ayarlar ve Kişiselleştirme"},{"no":4,"ad":"Masaüstü ve Pencere Yönetimi"},{"no":5,"ad":"Arama, Kısayollar ve Bildirimler"},{"no":6,"ad":"Hesaplar ve Güvenlik"},{"no":7,"ad":"Güncellemeler, Güvenlik ve Yedekleme"},{"no":8,"ad":"Sistem Araçları ve Sorun Giderme"},{"no":9,"ad":"Ağ ve İnternet"},{"no":10,"ad":"Uygulama Kurulumu ve Kaldırma"},{"no":11,"ad":"Donanım, Sürücüler ve Bakım"},{"no":12,"ad":"Yazılım Araçları ve Üretkenlik"},{"no":13,"ad":"Disk ve Depolama Yönetimi"},{"no":14,"ad":"Ağ Güvenliği ve Paylaşım"},{"no":15,"ad":"Kimlik, Oturum ve Gizlilik"},{"no":16,"ad":"Erişilebilirlik"},{"no":17,"ad":"Dosya Organizasyonu ve Arşiv"},{"no":18,"ad":"Başarım, Bakım ve Onarım"},{"no":19,"ad":"Paylaşım, İzinler ve Çok Kullanıcı"},{"no":20,"ad":"Kurulum, Geçiş ve Teslim"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Windows 11"},{"no":2,"ad":"File and Folder Management"},{"no":3,"ad":"Settings and Personalisation"},{"no":4,"ad":"Desktop and Window Management"},{"no":5,"ad":"Search, Shortcuts and Notifications"},{"no":6,"ad":"Accounts and Security"},{"no":7,"ad":"Updates, Security and Backup"},{"no":8,"ad":"System Tools and Troubleshooting"},{"no":9,"ad":"Network and Internet"},{"no":10,"ad":"Application Installation and Removal"},{"no":11,"ad":"Hardware, Drivers and Maintenance"},{"no":12,"ad":"Software Tools and Productivity"},{"no":13,"ad":"Disk and Storage Management"},{"no":14,"ad":"Network Security and Sharing"},{"no":15,"ad":"Identity, Sign-in and Privacy"},{"no":16,"ad":"Accessibility"},{"no":17,"ad":"File Organisation and Archiving"},{"no":18,"ad":"Performance, Maintenance and Repair"},{"no":19,"ad":"Sharing, Permissions and Multi-user"},{"no":20,"ad":"Installation, Migration and Handover"}]},"yazilim_testi":{"slug":"yazilim_testi","ad":"Yazılım Testi","alt":"","kategori":"Yazılım Mühendisliği","aciklama":"Test türleri, otomasyon, hata yönetimi ve kalite güvencesi.","aciklamaUzun":"Bu kitap, testi kalite kapısı olmaktan çıkarıp günlük mühendislik pratiğine yerleştirir. Testin ilkeleri ve maliyeti, neden test ettiğimiz sorusuyla başlar. Test seviyeleri, birimden kabul testine uzanan hiyerarşiyle anlatılır. Kara kutu ve beyaz kutu teknikleri, girdi seçimi ve kapsam ölçümüyle verilir. Sınır değer, karar tablosu ve durum geçişi teknikleri uygulamalı işlenir. Senaryo ve kullanım durumu testi, gerçek akışlarla kurulur. Birim testi ve test çiftleri, kod örnekleriyle anlatılır. Entegrasyon ve sözleşme testi, servisler arası ilişkiyi gösterir. Otomasyon, kırılgan test ve katman seçimi birlikte ele alınır. Hata yönetimi ve regresyon, süreç içinde konumlandırılır. Başarım, güvenlik ve erişilebilirlik testleri ayrı bölümlerde verilir. Kitap, testi kendi işine yerleştirmek isteyen geliştirici ve test uzmanına hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Software Testing","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=gkoyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=AllGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_yazilim_testi","icindekiler":[{"no":1,"ad":"Teste Giriş"},{"no":2,"ad":"Test Türleri ve Seviyeleri"},{"no":3,"ad":"Test Stratejisi ve Piramit"},{"no":4,"ad":"Kara Kutu Testi ve Girdi Seçimi"},{"no":5,"ad":"Beyaz Kutu Testi ve Kapsam"},{"no":6,"ad":"Sınır Değer, Karar Tablosu ve Durum Geçişi"},{"no":7,"ad":"Senaryo ve Kullanım Durumu Testi"},{"no":8,"ad":"Birim Testi ve Test Çiftleri"},{"no":9,"ad":"Entegrasyon Testi"},{"no":10,"ad":"Test Otomasyonu"},{"no":11,"ad":"Hata Yönetimi"},{"no":12,"ad":"Regresyon ve Kapsam Ölçümü"},{"no":13,"ad":"Başarım, Güvenlik ve Erişilebilirlik"},{"no":14,"ad":"Test Verisi ve Ortam"},{"no":15,"ad":"Keşif Testi ve Hata Tahmini"},{"no":16,"ad":"Sürekli Test ve CI"},{"no":17,"ad":"Test Organizasyonu ve Metrikler"},{"no":18,"ad":"Proje: Test Stratejisi ve Kaçan Hata"},{"no":19,"ad":"Uygulamalı Test Atölyesi"},{"no":20,"ad":"Test Kültürü ve Kapanış"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Testing"},{"no":2,"ad":"Test Types and Levels"},{"no":3,"ad":"Test Strategy and the Pyramid"},{"no":4,"ad":"Black-Box Testing and Input Selection"},{"no":5,"ad":"White-Box Testing and Coverage"},{"no":6,"ad":"Boundary Value, Decision Table and State Transition"},{"no":7,"ad":"Scenario and Use Case Testing"},{"no":8,"ad":"Unit Testing and Test Doubles"},{"no":9,"ad":"Integration Testing"},{"no":10,"ad":"Test Automation"},{"no":11,"ad":"Defect Management"},{"no":12,"ad":"Regression and Coverage Measurement"},{"no":13,"ad":"Performance, Security and Accessibility"},{"no":14,"ad":"Test Data and Environment"},{"no":15,"ad":"Exploratory Testing and Defect Prediction"},{"no":16,"ad":"Continuous Testing and CI"},{"no":17,"ad":"Test Organisation and Metrics"},{"no":18,"ad":"Project: Test Strategy and Escaped Defects"},{"no":19,"ad":"Practical Testing Workshop"},{"no":20,"ad":"Test Culture and Closing"}]},"siber_guvenlik":{"slug":"siber_guvenlik","ad":"Siber Güvenlik","alt":"","kategori":"Güvenlik","aciklama":"Tehdit modeli, ağ güvenliği, kimlik ve olay müdahalesi.","aciklamaUzun":"Bu kitap, güvenliği ürün değil süreç olarak anlatır. Neyi koruduğumuz sorusu, varlık ve değer üzerinden yanıtlanır. Tehdit modeli, saldırganın gözünden bakmayı öğretir. Sosyal mühendislik ve kimlik avı, zincirin her halkası ayrı ele alınarak işlenir. Kötü amaçlı yazılım ve fidye, ilk saat adımlarıyla birlikte verilir. Kimlik ve erişim yönetimi, en az yetki ilkesiyle kurulur. Ağ segmentasyonu ve güvenlik duvarı, kural yazma mantığıyla anlatılır. Risk yönetimi, puanlama ve iş diline çevirme ile tamamlanır. Günlükleme ve tespit, alarm tasarımıyla birlikte işlenir. Olay müdahalesi, kanıt bütünlüğü gözetilerek anlatılır. Bulut güvenliği ve uyum, sorumluluk paylaşımıyla verilir. Her bölümde kontrol listesi ve gerçek senaryo bulunur. Kitap, güvenliği teknik ve yönetsel boyutuyla öğrenmek isteyen okura hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Cybersecurity","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=ikoyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=GFlGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_siber_guvenlik","icindekiler":[{"no":1,"ad":"Siber Güvenliğe Giriş"},{"no":2,"ad":"Sosyal Mühendislik ve Kimlik Avı"},{"no":3,"ad":"Kötü Amaçlı Yazılım ve Fidye"},{"no":4,"ad":"Kimlik ve Erişim Yönetimi"},{"no":5,"ad":"Ağ Güvenliği ve Segmentasyon"},{"no":6,"ad":"Risk Yönetimi ve Varlık Envanteri"},{"no":7,"ad":"Parola, MFA ve Kimlik Saldırıları"},{"no":8,"ad":"Uygulama Güvenliği"},{"no":9,"ad":"İzleme, Günlük ve Tespit"},{"no":10,"ad":"Olay Müdahalesi"},{"no":11,"ad":"Bulut Güvenliği"},{"no":12,"ad":"Günlük Hayatta Güvenlik"},{"no":13,"ad":"Web Uygulama Güvenliği ve Test"},{"no":14,"ad":"Tehdit Avcılığı ve MITRE"},{"no":15,"ad":"Uyum, Politika ve Çerçeveler"},{"no":16,"ad":"Farkındalık ve Eğitim"},{"no":17,"ad":"Sızma Testi ve Doğrulama"},{"no":18,"ad":"Güvenlik Projesi ve Yol Haritası"},{"no":19,"ad":"Yasal Çerçeve ve Veri Koruma"},{"no":20,"ad":"Güvenlik Kültürü ve Kapanış"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Cybersecurity"},{"no":2,"ad":"Social Engineering and Phishing"},{"no":3,"ad":"Malware and Ransomware"},{"no":4,"ad":"Identity and Access Management"},{"no":5,"ad":"Network Security and Segmentation"},{"no":6,"ad":"Risk Management and Asset Inventory"},{"no":7,"ad":"Passwords, MFA and Identity Attacks"},{"no":8,"ad":"Application Security"},{"no":9,"ad":"Monitoring, Logs and Detection"},{"no":10,"ad":"Incident Response"},{"no":11,"ad":"Cloud Security"},{"no":12,"ad":"Everyday Security"},{"no":13,"ad":"Web Application Security and Testing"},{"no":14,"ad":"Threat Hunting and MITRE"},{"no":15,"ad":"Compliance, Policy and Frameworks"},{"no":16,"ad":"Awareness and Training"},{"no":17,"ad":"Penetration Testing and Verification"},{"no":18,"ad":"Security Project and Roadmap"},{"no":19,"ad":"Legal Framework and Data Protection"},{"no":20,"ad":"Security Culture and Closing"}]},"grafik_tasarimi":{"slug":"grafik_tasarimi","ad":"Grafik Tasarımı","alt":"Algıdan Biçime, Biçimden Markaya","kategori":"Ofis ve Tasarım","aciklama":"Renk, tipografi, kompozisyon, vektör ve piksel tabanlı tasarım araçları.","aciklamaUzun":"Bu kitap, tasarımı zevk tartışmasından çıkarıp gerekçeli karara bağlar. Algı ve görsel dil, insanın nasıl baktığı üzerinden anlatılır. Renk teorisi, palet kurma ve kontrast ölçümüyle birlikte verilir. Tipografi, ölçek ve okunurluk ölçütleriyle işlenir. Düzen ve ızgara, sayfa iskeletinin temeli olarak kurulur. Hiyerarşi ve kompozisyon, bakışın yönlendirilmesiyle açıklanır. Vektör ve piksel ayrımı, dosya biçimi kararlarını belirler. Marka kimliği ve logo, stratejiden biçime giden yolla anlatılır. Ambalaj, afiş ve editoryal tasarım kendi bölümlerinde işlenir. Arayüz tasarımı, durumlar ve erişilebilirlik gözetilerek verilir. Baskı öncesi hazırlık, taşma payı ve renk ayrımıyla tamamlanır. Her bölümde örnek ve karar tablosu bulunur. Kitap, tasarıma sistemli girmek isteyen herkes için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","adEn":"Graphic Design","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=Y8f0EAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/coreldraw-ile-grafik-tasarm","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=IllGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_grafik_tasarimi","icindekiler":[{"no":1,"ad":"Tasarıma Giriş"},{"no":2,"ad":"Görsel Dil ve Algı"},{"no":3,"ad":"Renk Teorisi"},{"no":4,"ad":"Tipografi"},{"no":5,"ad":"Düzen ve Izgara"},{"no":6,"ad":"Hiyerarşi ve Kontrast"},{"no":7,"ad":"Kompozisyon"},{"no":8,"ad":"Vektör ve Piksel"},{"no":9,"ad":"Görsel Üretimi ve Fotoğraf"},{"no":10,"ad":"Marka Kimliği"},{"no":11,"ad":"Logo Tasarımı"},{"no":12,"ad":"Kurumsal Kimlik Kılavuzu"},{"no":13,"ad":"Ambalaj Tasarımı"},{"no":14,"ad":"Afiş ve Editoryal Tasarım"},{"no":15,"ad":"Web ve Arayüz Tasarımı"},{"no":16,"ad":"Hareket ve Video Grafik"},{"no":17,"ad":"Baskı Öncesi ve Baskı"},{"no":18,"ad":"Tasarım Dosyaları ve İş Akışı"},{"no":19,"ad":"Portföy ve Müşteri İlişkisi"},{"no":20,"ad":"Proje: Marka Kılavuzu"}],"icindekilerEn":[{"no":1,"ad":"Introduction to Design"},{"no":2,"ad":"Visual Language and Perception"},{"no":3,"ad":"Colour Theory"},{"no":4,"ad":"Typography"},{"no":5,"ad":"Layout and Grid"},{"no":6,"ad":"Hierarchy and Contrast"},{"no":7,"ad":"Composition"},{"no":8,"ad":"Vector and Pixel"},{"no":9,"ad":"Visual Production and Photography"},{"no":10,"ad":"Brand Identity"},{"no":11,"ad":"Logo Design"},{"no":12,"ad":"Corporate Identity Guidelines"},{"no":13,"ad":"Packaging Design"},{"no":14,"ad":"Poster and Editorial Design"},{"no":15,"ad":"Web and Interface Design"},{"no":16,"ad":"Motion and Video Graphics"},{"no":17,"ad":"Prepress and Print"},{"no":18,"ad":"Design Files and Workflow"},{"no":19,"ad":"Portfolio and Client Relations"},{"no":20,"ad":"Project: Brand Guidelines"}]},"bilgisayar_kullanimi":{"slug":"bilgisayar_kullanimi","ad":"Bilgisayar Kullanımı","alt":"Temel Kavramlardan Günlük Kullanıma","kategori":"Veri ve Sistem","aciklama":"Donanım, işletim sistemi, ofis yazılımları ve internet kullanımı.","aciklamaUzun":"Bu kitap, bilgisayarı günlük iş aracı olarak kullanmayı sıfırdan öğretir. Donanım birimleri, görevleriyle birlikte tanıtılır. İşletim sistemi, masaüstü ve dosya düzeni üzerinden anlatılır. Dosya ve klasör işlemleri, düzenli çalışma alışkanlığı kazandıracak biçimde verilir. Kelime işlemci, hesap tablosu ve sunum programları temel düzeyde işlenir. İnternet kullanımı, güvenli gezinme kurallarıyla birlikte ele alınır. Elektronik posta ve dosya paylaşımı, günlük iş örnekleriyle anlatılır. Yazıcı ve çevre birimleri, kurulum ve sorun giderme adımlarıyla tanıtılır. Güvenlik ve yedekleme, veri kaybını önlemenin iki ayağı olarak sunulur. Her bölümde ekran adımları sırayla yazılmıştır. Bölüm sonu soruları, öğrendiğinizi kendi bilgisayarınızda uygulamanızı amaçlar. Kitap, bilgisayarla ilk kez sistemli çalışan okur için hazırlanmıştır.","bolum":5,"ucretsiz":1,"yuzde":20,"dil":"Türkçe","adEn":"Computer Basics","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=l-WTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/bilgisayar-sletmenligi","apple":""},"satisVar":true,"magazaEn":{"google":"https://play.google.com/store/books/details?id=ZFlGEgAAQBAJ","kobo":"","apple":""},"satisVarEn":true,"fiyat":500,"urunId":"kitap_bilgisayar_kullanimi","icindekiler":[{"no":1,"ad":"TEMEL BİLGİSAYAR"},{"no":2,"ad":"MİCROSOFT WİNDOWS XP"},{"no":3,"ad":"MİCROSOFT WORD 2003"},{"no":4,"ad":"MICROSOFT EXCEL 2003"},{"no":5,"ad":"MİCROSOFT POWERPOİNT 2003"}],"icindekilerEn":[{"no":1,"ad":"BASIC COMPUTER"},{"no":2,"ad":"MICROSOFT WINDOWS XP"},{"no":3,"ad":"MICROSOFT WORD 2003"},{"no":4,"ad":"MICROSOFT EXCEL 2003"},{"no":5,"ad":"MICROSOFT POWERPOINT 2003"}]}};
(function () {
  "use strict";
  var K = window.__SN_KITAPLAR || {};
  var P = location.pathname.split("/").filter(Boolean);
  var slug = null;
  for (var i = 0; i < P.length; i += 1) {
    if (Object.prototype.hasOwnProperty.call(K, P[i])) { slug = P[i]; break; }
  }
  if (!slug) { return; }
  var EN = (document.documentElement.getAttribute("lang") || "").toLowerCase().indexOf("en") === 0;
  function T(tr, en) { return EN ? en : tr; }
  var kitap = K[slug];
  var kitapAd = (EN && kitap.adEn) ? kitap.adEn : kitap.ad;
  var magaza = (EN && kitap.magazaEn) ? kitap.magazaEn : (kitap.magaza || {});
  var satis = !!(magaza.google || magaza.kobo || magaza.apple);
  var dosya = (P[P.length - 1] || "").split("?")[0];
  // Sunucu .html uzantısını gizlediğinde adres "/kitap/" veya "/kitap/bolumler/bolum_05"
  // biçiminde gelir; son parça dosya adı yerine klasör ya da uzantısız ad olur.
  if (dosya === slug || dosya === "") {
    dosya = "index.html";
  } else if (dosya.indexOf(".") === -1) {
    dosya += ".html";
  }
  var bolumKlasoru = P[P.length - 2] === "bolumler";
  var seviye = bolumKlasoru ? 2 : 1;
  var onizleme = (seviye === 2 ? "../" : "") + "onizleme.html";
  var kilitliSayfaGosterildi = false;

  function nativeMi() {
    return !!(window.SN_SATIS && window.SN_SATIS.native);
  }
  function sahipMi() {
    try { return !!(window.SN_SATIS && window.SN_SATIS.sahipMi && window.SN_SATIS.sahipMi(slug)); }
    catch (e) { return false; }
  }
  function fiyatYazi() {
    try {
      if (window.SN_SATIS && typeof window.SN_SATIS.fiyatMetni === "function") return window.SN_SATIS.fiyatMetni(slug);
    } catch (e) { /* yoksay */ }
    return "₺" + (Number(kitap.fiyat) || 500).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  var MAGAZA_SIRASI = ["google", "kobo", "apple"];
  var satin = "";
  for (var mi = 0; mi < MAGAZA_SIRASI.length; mi += 1) {
    var mk = MAGAZA_SIRASI[mi];
    if (magaza[mk] && String(magaza[mk]).trim()) { satin = String(magaza[mk]).trim(); break; }
  }

  function magazaVar(anahtar) {
    return !!(magaza[anahtar] && String(magaza[anahtar]).trim());
  }

  function iapDugme(ekSinif) {
    return '<button type="button" class="buton buton--birincil sn-satin-buton' + (ekSinif || "") + '" data-sn-satin-al="' + slug + '">' +
      T("Kitabı Satın Al", "Buy the Book") + ' · ' + fiyatYazi() + '</button>';
  }

  function geriYukleDugme(ekSinif) {
    return '<button type="button" class="sn-buton ikincil' + (ekSinif || "") + '" data-sn-geri-yukle="1">' +
      T("Satın Alımları Geri Yükle", "Restore Purchases") + '</button>';
  }

  function sahipRozet() {
    return '<span class="sn-sahip-rozet">' + T("Kitabın tamamı sizde", "Full book unlocked") + '</span>';
  }

  function satinDugme(ekSinif) {
    if (sahipMi()) { return sahipRozet(); }
    if (nativeMi()) { return iapDugme(ekSinif) + " " + geriYukleDugme(ekSinif); }
    if (satis && satin) {
      return '<a class="buton buton--birincil' + (ekSinif || "") + '" href="' + satin +
        '" target="_blank" rel="noopener noreferrer">' + T("Kitabı Satın Al", "Buy the Book") + '</a>';
    }
    return '<span class="satin-yok" role="note">' + T("Satın alma bağlantısı henüz eklenmedi", "Purchase link not added yet") + '</span>';
  }

  function stilEkle() {
    if (document.getElementById("sn-erisim-stil")) { return; }
    var s = document.createElement("style");
    s.id = "sn-erisim-stil";
    s.textContent = [
      ".onizleme-serit{display:flex;gap:1rem;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--renk-vurgu-acik,#eef4ff);border:1px solid color-mix(in srgb,var(--renk-vurgu,#2f6fed) 24%,transparent);border-radius:12px;padding:.85rem 1.05rem;margin:0 0 1.5rem;font-size:.9rem;line-height:1.5}",
      ".onizleme-serit strong{color:var(--renk-vurgu-koyu,#1d4ed8)}",
      ".onizleme-serit .buton{white-space:nowrap}",
      ".onizleme-serit .sn-aksiyon{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center}",
      ".onizleme-not{font-size:.9rem;color:var(--renk-metin-soluk,#5b6472);margin:.2rem 0 1.4rem}",
      ".kilitli-baglanti{opacity:.48;text-decoration:none!important;cursor:not-allowed}",
      ".kilitli-baglanti:hover{color:inherit!important;background:transparent!important}",
      ".kilit-rozet{display:inline-block;margin-left:.35rem;font-size:.78em;opacity:.9;vertical-align:middle}",
      ".onizleme-son{margin:2.4rem 0 1rem;padding:1.3rem 1.4rem;border:1px dashed color-mix(in srgb,var(--renk-vurgu,#2f6fed) 40%,transparent);border-radius:14px;background:color-mix(in srgb,var(--renk-vurgu-acik,#eef4ff) 70%,transparent)}",
      ".onizleme-son h2{margin:.1rem 0 .5rem;font-size:1.2rem}",
      ".onizleme-son p{margin:0 0 .9rem}",
      ".onizleme-kilit-kutu{max-width:640px;margin:2rem auto;padding:1.5rem;border:1px solid var(--renk-cizgi,#dfe3ea);border-radius:16px;background:var(--renk-yuzey,#fff)}",
      ".onizleme-kilit-kutu h1{font-size:1.35rem;margin:.2rem 0 .8rem}",
      ".onizleme-kilit-kutu p{color:var(--renk-metin-soluk,#5b6472)}",
      ".onizleme-kilit-kutu .sn-aksiyon{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center;margin:.4rem 0 1rem}",
      ".kilitli{opacity:.55}",
      ".kilitli-ad{display:block;padding:.6rem .2rem;font-weight:600}",
      ".kilitli .kilit-not{font-size:.78rem;color:var(--renk-metin-soluk,#5b6472);margin-left:.4rem}",
      ".satin-yok{display:inline-block;font-size:.86rem;color:var(--renk-metin-soluk,#5b6472);background:var(--renk-yuzey-2,#f3f5f9);border:1px dashed var(--renk-cizgi,#dfe3ea);border-radius:8px;padding:.55rem .85rem}",
      ".kapak-sutun .magaza-grubu{display:flex;flex-direction:column;gap:.45rem;margin-top:.8rem}",
      ".sn-satin-buton{cursor:pointer}",
      ".sn-sahip-rozet{display:inline-block;background:#dcfce7;color:#166534;border-radius:999px;padding:.28rem .7rem;font-size:.78rem;font-weight:700}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function seritEkle(main) {
    if (!main || document.querySelector(".onizleme-serit")) { return; }
    if (sahipMi()) { return; }
    var d = document.createElement("div");
    d.className = "onizleme-serit";
    d.innerHTML = '<div><strong>' + T("Ücretsiz önizleme:", "Free preview:") + '</strong> ' +
      T("İlk ", "The first ") + kitap.ucretsiz +
      T(" bölüm (", " chapters (") + kitap.yuzde +
      T("%) açıktır. Kitabın geri kalan ", "%) are open. The remaining ") +
      (kitap.bolum - kitap.ucretsiz) +
      T(" bölümü satın alma sonrası açılır.", " chapters open after purchase.") + "</div>" +
      '<div class="sn-aksiyon">' + satinDugme(" buton--kucuk") + "</div>";
    main.insertBefore(d, main.firstChild);
  }

  function kilitle(a) {
    if (!a || a.getAttribute("data-kilit-islenmis") === "1") { return; }
    var asil = a.getAttribute("href") || "";
    if (asil && asil !== "#" && !a.getAttribute("data-kilit-hedef")) {
      a.setAttribute("data-kilit-hedef", asil);
    }
    a.setAttribute("data-kilit-islenmis", "1");
    a.classList.add("kilitli-baglanti");
    a.setAttribute("href", "#");
    a.setAttribute("aria-disabled", "true");
    a.setAttribute("title", T("Bu bölümü okumak için kitabı satın alın", "Buy the book to read this chapter"));
    if (!a.querySelector(".kilit-rozet")) {
      var r = document.createElement("span");
      r.className = "kilit-rozet";
      r.setAttribute("aria-hidden", "true");
      r.textContent = "🔒";
      a.appendChild(r);
    }
    if (a.getAttribute("data-kilit-tik") !== "1") {
      a.setAttribute("data-kilit-tik", "1");
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (!sahipMi()) {
          if (nativeMi() && window.SN_SATIS) { window.SN_SATIS.satinAl(slug); }
          else if (satin) { window.open(satin, "_blank", "noopener"); }
        }
      });
    }
  }

  function kilidiAc(a) {
    if (!a) { return; }
    var hedef = a.getAttribute("data-kilit-hedef");
    if (hedef) { a.setAttribute("href", hedef); }
    a.classList.remove("kilitli-baglanti");
    a.removeAttribute("aria-disabled");
    a.removeAttribute("title");
    a.removeAttribute("data-kilit-islenmis");
    a.querySelectorAll(".kilit-rozet").forEach(function (r) { r.remove(); });
  }

  function kilitleriAc() {
    document.querySelectorAll(".kilitli-baglanti").forEach(kilidiAc);
    document.querySelectorAll("a[data-kilit='1']").forEach(kilidiAc);
    // Önizleme sayfasındaki kilitli içindekiler satırlarını bağlantıya çevir
    document.querySelectorAll(".icindekiler-liste li.kilitli, .onizleme-toc li.kilitli").forEach(function (li) {
      if (li.querySelector("a")) { kilidiAc(li.querySelector("a")); return; }
      var noEl = li.querySelector(".onizleme-no");
      var adEl = li.querySelector(".onizleme-ad") || li.querySelector(".kilitli-ad");
      if (!noEl || !adEl) { return; }
      var no = (noEl.textContent || "").replace(/\D/g, "");
      if (!no) { return; }
      var a = document.createElement("a");
      a.href = "bolumler/bolum_" + no.padStart(2, "0") + ".html";
      a.textContent = adEl.textContent.replace(/🔒/g, "").trim();
      li.classList.remove("kilitli");
      li.innerHTML = "";
      li.appendChild(a);
    });
    // Bölüm gezinme: "Devamını oku / satın al" düğmelerini gerçek bağlantıya çevir
    document.querySelectorAll(".bolum-gezinme a[data-kilit='1']").forEach(function (a) {
      var hedef = a.getAttribute("data-kilit-hedef");
      if (hedef) {
        a.setAttribute("href", hedef);
        a.classList.remove("kilitli-baglanti");
        a.removeAttribute("aria-disabled");
        a.removeAttribute("title");
      }
    });
    // "Kitabın tamamı sizde" rozeti ve satın alma düğmelerini güncelle
    document.querySelectorAll(".onizleme-serit").forEach(function (serit) {
      serit.remove();
    });
    document.querySelectorAll(".onizleme-son, .onizleme-kapak__bilgi").forEach(function (kutu) {
      kutu.querySelectorAll("[data-sn-satin-al], [data-sn-geri-yukle], a[href*='play.google.com/store/books/details'], a[data-sn-satin-grup]").forEach(function (b) {
        if (b.parentElement && b.parentElement.querySelector(".sn-sahip-rozet")) return;
        b.insertAdjacentHTML("afterend", " " + sahipRozet());
        b.remove();
      });
    });
    document.querySelectorAll(".onizleme-not").forEach(function (n) {
      if (n.querySelector(".sn-sahip-rozet")) return;
      n.innerHTML = "<strong>" + T("Kitabın tamamı sizde:", "Full book unlocked:") + "</strong> " + sahipRozet();
    });
  }

  function kilitleriUygula() {
    if (sahipMi()) { kilitleriAc(); return; }
    document.querySelectorAll('a[data-kilit="1"]').forEach(kilitle);
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href") || "";
      var m = h.match(/bolum_(\d+)\.html/);
      if (m && Number(m[1]) > kitap.ucretsiz) { kilitle(a); }
    });
    var gezinme = document.querySelector(".bolum-gezinme");
    if (gezinme) {
      gezinme.querySelectorAll('a[data-kilit="1"]').forEach(function (a) {
        if (a.getAttribute("data-kilit-islenmis") !== "1") { kilitle(a); }
        a.classList.remove("kilitli-baglanti");
        a.removeAttribute("aria-disabled");
        a.removeAttribute("title");
        if (nativeMi()) {
          a.removeAttribute("href");
          a.setAttribute("role", "button");
          a.setAttribute("tabindex", "0");
          a.setAttribute("data-sn-satin-al", slug);
        } else {
          a.setAttribute("href", satin || "#");
        }
        a.innerHTML = T("<span>Devamını oku</span><strong>Kitabı satın al →</strong>",
          "<span>Continue reading</span><strong>Buy the book →</strong>");
      });
    }
  }

  function kilitSayfasi() {
    var main = document.querySelector("main.icerik") || document.querySelector("main");
    if (!main) { return; }
    kilitliSayfaGosterildi = true;
    var toc = EN ? (kitap.icindekilerEn || kitap.icindekiler || []) : (kitap.icindekiler || []);
    var liste = "";
    if (toc.length) {
      liste = '<ol class="icindekiler-liste">' + toc.map(function (x) {
        var acik = x.no <= kitap.ucretsiz;
        if (!acik) {
          return '<li class="kilitli"><span class="kilitli-ad">' + x.ad +
            ' <span class="kilit-rozet">🔒</span></span></li>';
        }
        return '<li><a href="../bolumler/bolum_' + String(x.no).padStart(2, "0") +
          '.html">' + x.ad + '</a></li>';
      }).join("") + '</ol>';
    }
    main.innerHTML = '<div class="onizleme-kilit-kutu"><p class="bolum-baslik__ust">' +
      T("Önizleme dışı", "Out of preview") + '</p>' +
      "<h1>" + kitapAd + "</h1><p>" +
      T("Bu bölüm ücretsiz önizleme kapsamında değildir. Kitabın tamamını satın alarak okumaya devam edebilirsiniz.",
        "This chapter is outside the free preview. Purchase the full book to keep reading.") + "</p>" +
      '<div class="sn-aksiyon">' + satinDugme("") +
      ' <a class="buton" href="../index.html">' + T("Kitap ana sayfası", "Book home") + '</a></div>' + liste + "</div>";
    seritEkle(main);
  }

  function magazaGrubuDoldur() {
    var grup = document.getElementById("magaza-grubu");
    if (!grup) { return; }
    if (nativeMi()) {
      // Mobil uygulamada kitap satın alma yalnızca uygulama içi (IAP) yapılır; dış mağaza bağlantıları gösterilmez.
      grup.hidden = true;
      grup.style.display = "none";
      return;
    }
    var gorunen = 0;
    Array.prototype.forEach.call(grup.querySelectorAll("[data-magaza]"), function (a) {
      var anahtar = a.getAttribute("data-magaza");
      var adres = magaza[anahtar] || "";
      if (magazaVar(anahtar)) {
        a.setAttribute("href", adres);
        a.removeAttribute("hidden");
        a.style.display = "";
        gorunen += 1;
      } else {
        a.setAttribute("hidden", "hidden");
        a.style.display = "none";
        a.removeAttribute("href");
      }
    });
    grup.hidden = gorunen === 0;
    grup.style.display = gorunen === 0 ? "none" : "";
  }

  function satinAlButonunuGuncelle() {
    var grup = document.querySelector(".buton-grubu");
    if (!grup) { return; }
    var mevcut = grup.querySelector("[data-satin-al]");
    if (mevcut) { mevcut.remove(); }
    if (sahipMi()) {
      if (!grup.querySelector("[data-sn-oku]")) {
        var oku = document.createElement("a");
        oku.className = "buton buton--birincil";
        oku.setAttribute("data-sn-oku", "1");
        oku.href = "bolumler/bolum_01.html";
        oku.textContent = T("Kitabın Tamamını Oku", "Read the Full Book");
        grup.appendChild(oku);
      }
      return;
    }
    if (nativeMi() && window.SN_SATIS) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "buton buton--birincil sn-satin-buton";
      b.setAttribute("data-satin-al", "1");
      b.setAttribute("data-sn-satin-al", slug);
      b.textContent = T("Kitabı Satın Al", "Buy the Book") + " · " + fiyatYazi();
      grup.appendChild(b);
    } else if (satis && satin) {
      var a = document.createElement("a");
      a.className = "buton";
      a.setAttribute("data-satin-al", "1");
      a.href = satin;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = T("Kitabı Satın Al", "Buy the Book");
      grup.appendChild(a);
    }
  }

  function notGuncelle() {
    var grup = document.querySelector(".buton-grubu");
    if (!grup) { return; }
    var not = document.querySelector(".onizleme-not");
    if (!not) {
      not = document.createElement("p");
      not.className = "onizleme-not";
      grup.insertAdjacentElement("afterend", not);
    }
    if (sahipMi()) {
      not.innerHTML = "<strong>" + T("Kitabın tamamı sizde:", "Full book unlocked:") + "</strong> " + sahipRozet() +
        " " + T("Tüm bölümleri okuyabilirsiniz.", "You can read every chapter.");
    } else if (nativeMi()) {
      not.innerHTML = "<strong>" + T("Ücretsiz önizleme:", "Free preview:") + "</strong> " +
        T("İlk ", "The first ") + kitap.ucretsiz + T(" bölüm (", " chapters (") + kitap.yuzde +
        T("%) açıktır. Kitabın tamamı için uygulama içinden satın alın.", "%) are open. Purchase the full book in the app.");
    } else if (satis) {
      not.innerHTML = "<strong>" + T("Ücretsiz önizleme:", "Free preview:") + "</strong> " +
        T("İlk ", "The first ") + kitap.ucretsiz + T(" bölüm (", " chapters (") + kitap.yuzde +
        T("%) açıktır. Kitabın tamamı için satın alın.", "%) are open. Purchase the book to read the rest.");
    } else {
      not.innerHTML = "<strong>" + T("Ücretsiz önizleme:", "Free preview:") + "</strong> " +
        T("İlk ", "The first ") + kitap.ucretsiz + T(" bölüm (", " chapters (") + kitap.yuzde +
        T("%) açıktır. <strong>Satın alma bağlantısı henüz eklenmedi.</strong>", "%) are open. <strong>Purchase link not added yet.</strong>");
    }
  }

  function sayfaKur() {
    if (kilitliSayfaGosterildi && sahipMi()) { location.reload(); return; }
    if (dosya === "index.html" || dosya === "") {
      if (sahipMi()) {
        var eski = document.querySelector(".buton-grubu [data-satin-al]");
        if (eski) { eski.remove(); }
      }
      satinAlButonunuGuncelle();
      notGuncelle();
      magazaGrubuDoldur();
      if (sahipMi()) { kilitleriAc(); }
      return;
    }
    if (dosya === "icindekiler.html") {
      var main = document.querySelector("main.icerik") || document.querySelector("main");
      if (!sahipMi()) { seritEkle(main); }
      kilitleriUygula();
      return;
    }
    if (dosya === "onizleme.html") {
      var m0 = document.querySelector("main.icerik") || document.querySelector("main");
      if (nativeMi() && window.SN_SATIS) {
        document.querySelectorAll("a[href*='play.google.com/store/books/details']").forEach(function (a) {
          if (a.getAttribute("data-sn-cevrildi") === "1") return;
          var b = document.createElement("button");
          b.type = "button";
          b.className = (a.className || "buton") + " sn-satin-buton";
          b.setAttribute("data-sn-satin-al", slug);
          b.setAttribute("data-sn-cevrildi", "1");
          b.textContent = (EN ? "Buy the Book" : "Kitabı Satın Al") + " · " + fiyatYazi();
          a.replaceWith(b);
        });
      }
      if (sahipMi()) { kilitleriAc(); }
      return;
    }
    var bm = dosya.match(/^bolum_(\d+)\.html$/);
    if (bm) {
      var no = Number(bm[1]);
      if (no > kitap.ucretsiz && !sahipMi()) { kilitSayfasi(); return; }
      var m2 = document.querySelector("main.icerik") || document.querySelector("main");
      if (!sahipMi()) { seritEkle(m2); }
      kilitleriUygula();
      if (sahipMi()) { return; }
      if (no === kitap.ucretsiz) {
        var makale = m2.querySelector("article") || m2;
        var son = document.createElement("div");
        son.className = "onizleme-son";
        son.innerHTML = "<h2>" + T("Önizleme burada bitiyor", "The preview ends here") + "</h2><p>" +
          T("Kitabın geri kalan ", "Buy the book to read the remaining ") +
          (kitap.bolum - kitap.ucretsiz) + T(" bölümünü okumak için satın alın.", " chapters.") + "</p>" +
          satinDugme("");
        makale.appendChild(son);
      }
    }
  }

  document.addEventListener("sn-satis-degisim", function () {
    stilEkle();
    if (sahipMi()) { kilitleriAc(); }
    sayfaKur();
  });

  document.addEventListener("DOMContentLoaded", function () {
    stilEkle();
    sayfaKur();
  });
})();


/* ==========================================================================
   Serhat Nehir — ortak site araçları: Hata Bildir bağlantısı + OTA sürüm kontrolü
   ========================================================================== */
(function () {
  "use strict";
  try {
    if (!document.querySelector('script[data-sn-ota]')) {
      var s = document.createElement("script");
      s.src = "/js/ota.js";
      s.defer = true;
      s.setAttribute("data-sn-ota", "1");
      document.head.appendChild(s);
    }
  } catch (e) {}
  function ekle() {
    var nav = document.querySelector("footer .site-footer__gezinme nav");
    if (nav && !nav.querySelector('a[href="/hata-bildir.html"]')) {
      var a = document.createElement("a");
      a.href = "/hata-bildir.html";
      a.textContent = document.documentElement.getAttribute("lang") === "en" ? "Report a Bug" : "Hata Bildir";
      nav.appendChild(a);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ekle);
  } else {
    ekle();
  }
})();
