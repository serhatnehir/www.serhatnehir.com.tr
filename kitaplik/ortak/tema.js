/* ==========================================================================
   Serhat Nehir Kitapları — tema, mavi ışık, içindekiler menüsü
   Tüm sayfalara ortak/tema.js betiği defer ile eklenir.
   ========================================================================== */
(function () {
  "use strict";

  var ANAHTAR_TEMA = "snk-tema";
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

  /* ---------- Kayıtlı tercihleri en erken anda uygula ---------- */
  function uygula(tema, mavi) {
    if (tema) {
      html.setAttribute("data-tema", tema);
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
    dugmeleriGuncelle(tema, mavi);
  }

  function katmanEkle() {
    if (document.querySelector(".mavi-katman")) {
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

    var temaGrup = document.createElement("div");
    temaGrup.className = "arac-grup";
    temaGrup.setAttribute("role", "group");
    temaGrup.setAttribute("aria-label", C("Arka plan teması", "Background theme"));

    [
      ["otomatik", C("Sistem teması", "System theme"), IKON_GUNES],
      ["beyaz", C("Beyaz arka plan", "White background"), IKON_SAYFA],
      ["sepya", C("Sepya arka plan", "Sepia background"), IKON_SEPYA],
      ["koyu", C("Koyu arka plan", "Dark background"), IKON_AY]
    ].forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "arac-btn";
      b.setAttribute("data-tema-sec", t[0]);
      b.setAttribute("title", t[1]);
      b.setAttribute("aria-label", t[1]);
      b.innerHTML = t[2];
      b.addEventListener("click", function () {
        var secili = t[0] === "otomatik" ? "" : t[0];
        if (secili) {
          depoYaz(ANAHTAR_TEMA, secili);
        } else {
          depoSil(ANAHTAR_TEMA);
        }
        uygula(secili, depoOku(ANAHTAR_MAVI) || "");
      });
      temaGrup.appendChild(b);
    });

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
        uygula(depoOku(ANAHTAR_TEMA) || "", "");
      } else {
        depoYaz(ANAHTAR_MAVI, "acik");
        uygula(depoOku(ANAHTAR_TEMA) || "", "acik");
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

    sarici.appendChild(temaGrup);
    sarici.appendChild(maviGrup);

    // Sıra: temalar → mavi ışık → Ayarlar (Ayarlar her zaman en sağda)
    var ayarDugmesi = document.querySelector("#ayar-ac");
    if (ayarDugmesi && ayarDugmesi.parentNode) {
      ayarDugmesi.parentNode.insertBefore(sarici, ayarDugmesi);
    } else {
      hedef.appendChild(sarici);
    }

    dugmeleriGuncelle(depoOku(ANAHTAR_TEMA) || "",
                      depoOku(ANAHTAR_MAVI) || "");
  }

  /* ---------- Dil seçimi: TR | EN ---------- */
  function dilSecimKur() {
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

  /* ---------- Başlangıç ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    uygula(depoOku(ANAHTAR_TEMA) || "", depoOku(ANAHTAR_MAVI) || "");
    cubukKur();
    /* dil secimi bu sitede kapali */
    icindekilerKur();
    okunanBaslikKur();
    dipnotPencereKur();
  });

  /* Kayıtlı tema varsa ilk boyamadan önce uygula */
  uygula(depoOku(ANAHTAR_TEMA) || "", depoOku(ANAHTAR_MAVI) || "");
})();


/* ==========================================================================
   SN KİTAPLIK — ücretsiz önizleme / satın alma denetimi (otomatik eklenmiştir)
   ========================================================================== */
window.__SN_KITAPLAR = {"yapay_zekaya_giris":{"slug":"yapay_zekaya_giris","ad":"Yapay Zekaya Giriş","alt":"Kavramdan Uygulamaya, Veriden Etiğe","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Kavramdan uygulamaya, veriden etiğe uzanan bütünsel bir yapay zekâ girişi.","aciklamaUzun":"Bu kitap yapay zekâyı tek bir teknik olarak değil, bir düşünme biçimi olarak tanıtır. Zekâ, bilinç ve hesaplama kavramlarını birbirinden ayırır; ardından veri, öğrenme, algılama ve üretme yeteneklerini sırayla kurar. Tarihsel bölümler, alanın neden iki kez kış yaşadığını ve bu döngülerin bugünkü yönetişim tartışmalarına nasıl taşındığını açıklar. Veri bölümleri, kalitenin ve temsiliyetin model davranışını nasıl belirlediğini örneklerle gösterir. Öğrenme bölümleri denetimli, denetimsiz ve pekiştirmeli yaklaşımları tek bir çerçevede karşılaştırır. Görü, dil ve üretken modeller, mekanizma düzeyinde anlatılır. Ajan bölümü, otonomi seviyelerini ve araç kullanımının risklerini ele alır. Etik, güvenlik ve düzenleme konuları sona eklenmiş bir bölüm değil, kitabın boyunca taşınan bir sorumluluk olarak işlenir. Her bölümde kavram tanımlanır, gerekçesi açıklanır, somut bir örnek verilir ve sınırı belirtilir. Bölüm sonu soruları, konuyu derinleştirmek isteyen okura yol gösterir.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=ZCk1EgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Yapay Zekâya Giriş: Kavram, Tanım ve Sınırlar"},{"no":2,"ad":"Zekâ, Bilinç ve Hesaplama İlişkisi"},{"no":3,"ad":"Yapay Zekâ Türleri ve Sınıflandırma Ölçütleri"},{"no":4,"ad":"Disiplinler Arası Temeller"},{"no":5,"ad":"Tarihsel Gelişim: Düşünen Makineden Derin Öğrenmeye"},{"no":6,"ad":"Yapay Zekâ Kışları ve Alınan Dersler"},{"no":7,"ad":"Veri Kavramı: Veriden Bilgiye, Bilgiden Bilgeliğe"},{"no":8,"ad":"Veri Türleri, Kaynakları ve Kalite Ölçütleri"},{"no":9,"ad":"Veri Ön Yargısı, Temsiliyet ve Mahremiyet"},{"no":10,"ad":"Makine Öğrenmesine Giriş"},{"no":11,"ad":"Derin Öğrenme ve Yapay Sinir Ağları"},{"no":12,"ad":"Bilgisayarla Görü: Piksellerden Anlama"},{"no":13,"ad":"Doğal Dil İşleme ve Büyük Dil Modelleri"},{"no":14,"ad":"Üretken Yapay Zekâ"},{"no":15,"ad":"Ajan Tabanlı Yapay Zekâ ve Otonomi"},{"no":16,"ad":"İnsan-Yapay Zekâ İş Birliği ve Hibrit Zekâ"},{"no":17,"ad":"Disiplinler Arası Uygulamalar"},{"no":18,"ad":"Etik, Güvenlik, Düzenleme ve Sorumluluk"},{"no":19,"ad":"Yapay Zekâ Okuryazarlığı ve Geleceğin Yetkinlikleri"},{"no":20,"ad":"Yol Haritası: Disipline Göre Öğrenme Planı ve Kapanış Projesi"}]},"yapay_zekada_kolaylastirici_araclar":{"slug":"yapay_zekada_kolaylastirici_araclar","ad":"Yapay Zekada Kolaylaştırıcı Araçlar","alt":"Komuttan Çıktıya, Çıktıdan Denetime","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Yazılım geliştirme, görsel, video ve ses üretiminde yapay zekâ araçları.","aciklamaUzun":"Bu kitap, günlük işte yapay zekâ araçlarını kullanmayı uçtan uca kurar: doğru aracı seçmek, net komut yazmak, kod ve görsel üretmek, video ve ses hazırlamak, veriyi analiz etmek, çıktıyı doğrulamak ve teslim etmek. Her bölüm önce kavramı tanımlar, sonra günlük işten bir örnek verir, en sonunda kararın gerekçesini açıklar. Örnekler ChatGPT, Gemini, Claude Code, Imagen, Veo ve metin okuma araçlarından seçilmiştir; anlatım araç adına değil iş türüne bağlıdır. Kod bölümleri imza, açıklama ve test üçlüsüyle ilerler; ajan bölümü izin, küçük diff ve insan onayı kurallarını verir. Görsel ve video bölümleri komutun beş parçasını, tohum ve referansla tutarlılığı gösterir. Ses bölümü metin hazırlığından teslim düzeyine kadar uzanır. Veri bölümü, üretilen kodun ve sayının nasıl doğrulanacağını anlatır. Doğrulama, halüsinasyon ve güvenlik bölümü, yapay zekâ kullanımının bedelini açıkça yazar. Etik bölümünde telif, yanlılık ve kurumsal politika ele alınır. Kitap, yeni başlayanlardan kurumsal politika yazan yöneticilere kadar geniş bir okura hitap eder. Her bölümün sonunda değerlendirme soruları ve açıklamalı cevaplar bulunur.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=ucwyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Yapay Zekâ Araçlarına Giriş"},{"no":2,"ad":"Dil Modelleri Nasıl Çalışır?"},{"no":3,"ad":"İyi Komut Yazmak"},{"no":4,"ad":"Bağlam ve Bellek Yönetimi"},{"no":5,"ad":"Kod Yazma: ChatGPT"},{"no":6,"ad":"Claude Code ile Ajan Çalışma"},{"no":7,"ad":"Gemini ile Çok Kipli Çalışma"},{"no":8,"ad":"Kod İncelemesi ve Hata Ayıklama"},{"no":9,"ad":"Test ve Dokümantasyon Üretimi"},{"no":10,"ad":"Görsel Oluşturma: Temeller"},{"no":11,"ad":"Görsel Oluşturma: İleri Teknikler"},{"no":12,"ad":"Video Oluşturma"},{"no":13,"ad":"Ses, Müzik ve Konuşma"},{"no":14,"ad":"Sunum, Belge ve Rapor"},{"no":15,"ad":"Veri Analizi ve Raporlama"},{"no":16,"ad":"Ajanlar ve Otomasyon"},{"no":17,"ad":"Kendi İş Akışını Kurmak"},{"no":18,"ad":"Doğrulama, Halüsinasyon ve Güvenlik"},{"no":19,"ad":"Etik, Telif ve Kurumsal Kullanım"},{"no":20,"ad":"Proje: Uçtan Uca Yapay Zekâ İş Akışı"}]},"derin_ogrenme":{"slug":"derin_ogrenme","ad":"Derin Öğrenme","alt":"Sinir Ağlarının Matematiğinden Üretime","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Sinir ağı mimarileri, geri yayılım, CNN, RNN ve Transformer modelleri.","aciklamaUzun":"Bu kitap, bir yapay nöronun ağırlıklı toplamından başlayıp servise alınmış bir görüntü modeline uzanan tek bir öğrenme hattı kurar. Her konu önce matematiksel olarak tanımlanır, sonra küçük bir örnekle elle hesaplanır, en sonunda kodla doğrulanır. Geri yayılım, zincir kuralı üzerinden adım adım türetilir; kara kutu olarak bırakılmaz. Evrişimli ağlar, görüntü üzerinde tensör boyutları takip edilerek anlatılır. Dizilim modelleri ve dikkat mekanizması, Transformer mimarisiyle bağlantılı biçimde işlenir. Eğitim döngüsü, kayıp fonksiyonu ve en iyileyici seçimleri karşılaştırmalı olarak sunulur. Aşırı öğrenme, düzenlileştirme ve veri artırma konuları ölçümle birlikte ele alınır. Model değerlendirme ve hata analizi, yayına alma kararının parçası olarak anlatılır. Her bölümde kod örnekleri eksiksiz verilir ve çıktıları yorumlanır. Bölüm sonu soruları, kavramı kendi verinizde denemeniz için tasarlanmıştır. Kitap, temel istatistik ve Python bilen okuru hedefler.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=cLcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Derin Öğrenmeye Giriş ve Tarihsel Gelişim"},{"no":2,"ad":"Makine Öğrenmesinden Derin Öğrenmeye"},{"no":3,"ad":"Nöron Modeli ve Algılayıcı"},{"no":4,"ad":"Çok Katmanlı Ağlar ve İleri Yayılım"},{"no":5,"ad":"Aktivasyon Fonksiyonları"},{"no":6,"ad":"Kayıp Fonksiyonları ve Eğitim Döngüsü"},{"no":7,"ad":"Geri Yayılım ve Otomatik Türev"},{"no":8,"ad":"Gradyan İnişi ve Optimizasyon"},{"no":9,"ad":"Aşırı Öğrenme ve Düzenlileştirme"},{"no":10,"ad":"Normalizasyon ve Başlatma"},{"no":11,"ad":"Veri Hazırlama ve Çoğaltma"},{"no":12,"ad":"Evrişimli Sinir Ağları"},{"no":13,"ad":"CNN Mimarileri ve Transfer Öğrenme"},{"no":14,"ad":"Yinelemeli Ağlar"},{"no":15,"ad":"Dikkat ve Transformer"},{"no":16,"ad":"Büyük Dil Modelleri ve İstem Mühendisliği"},{"no":17,"ad":"Otokodlayıcılar ve Üretken Modeller"},{"no":18,"ad":"Pekiştirmeli Öğrenme"},{"no":19,"ad":"Değerlendirme, Yorumlanabilirlik ve Etik"},{"no":20,"ad":"Uçtan Uca Proje"}]},"makine_ogrenimi":{"slug":"makine_ogrenimi","ad":"Makine Öğrenimi","alt":"Veriden Modele, Modelden Karara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Gözetimli ve gözetimsiz öğrenme, model değerlendirme ve özellik mühendisliği.","aciklamaUzun":"Bu kitap, makine öğrenmesini bir araç kutusu olarak değil, karar süreci olarak öğretir. Gözetimli öğrenme, sınıflandırma ve regresyon ayrımıyla başlar. Özellik mühendisliği, veriyi tanımanın ilk adımı olarak ele alınır. Model seçimi, çapraz doğrulama ve ölçüt seçimi birlikte işlenir. Aşırı öğrenme ve alt öğrenme, öğrenme eğrileriyle görselleştirilir. Gözetimsiz öğrenmede kümeleme ve boyut indirgeme konuları uygulamalı anlatılır. Veri sızıntısı, gerçek projelerde en sık yapılan hata olarak ayrıca vurgulanır. Model yorumlanabilirliği, sonucun iş diline çevrilmesi bağlamında sunulur. Her bölümde kod örnekleri eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, kavramı kendi veri kümenizde denemeniz için hazırlanmıştır. Kitap, temel Python ve istatistik bilen okuru hedefler. Amacı, model kurmaktan çok doğru modeli seçmeyi öğretmektir.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=XrcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Makine Öğrenimine Giriş"},{"no":2,"ad":"Python Ekosistemi ve Araçlar"},{"no":3,"ad":"Öğrenme Türleri"},{"no":4,"ad":"Makine Öğrenimi Süreci"},{"no":5,"ad":"Veri Keşfi ve Kalite"},{"no":6,"ad":"Öznitelik Mühendisliği ve Ölçekleme"},{"no":7,"ad":"Eğitim, Test ve Çapraz Doğrulama"},{"no":8,"ad":"Doğrusal Regresyon"},{"no":9,"ad":"Lojistik Regresyon"},{"no":10,"ad":"K-En Yakın Komşuluk"},{"no":11,"ad":"Naive Bayes"},{"no":12,"ad":"Destek Vektör Makineleri"},{"no":13,"ad":"Karar Ağaçları"},{"no":14,"ad":"Topluluk Yöntemleri"},{"no":15,"ad":"K-Means Kümeleme"},{"no":16,"ad":"Hiyerarşik Kümeleme ve DBSCAN"},{"no":17,"ad":"Birliktelik Kuralları"},{"no":18,"ad":"Boyut İndirgeme"},{"no":19,"ad":"Model Değerlendirme ve Seçimi"},{"no":20,"ad":"Uçtan Uca Proje"}]},"yapay_zeka":{"slug":"yapay_zeka","ad":"Yapay Zeka","alt":"Aramadan Öğrenmeye, Modelden Karara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Arama, bilgi gösterimi, öğrenme, dil, görü ve üretken modeller.","aciklamaUzun":"Bu kitap, yapay zekâyı tek bir teknik olarak değil, bir problem çözme alanı olarak tanıtır. Arama algoritmaları, durum uzayı ve sezgisel yaklaşımlarla başlar. Bilgi gösterimi ve çıkarım, kural tabanlı sistemler üzerinden anlatılır. Olasılık ve belirsizlik, karar vermenin temeli olarak işlenir. Öğrenme konusu, makine öğrenmesine köprü kuracak biçimde verilir. Doğal dil işleme, metin temsilleri ve dil modelleriyle birlikte ele alınır. Görü ve algılama, görüntü işlemenin temel adımlarıyla tanıtılır. Üretken modeller, olanaklar ve sınırlar birlikte tartışılarak sunulur. Etik konular, veri mahremiyeti ve yanlılık başlıklarıyla ayrı bir bölümde işlenir. Her bölümde kavram, örnek ve kod birlikte verilir. Bölüm sonu soruları, konuyu derinleştirmek isteyen okura yol gösterir. Kitap, alana yeni giren ve bütünsel bir harita arayan okur için yazılmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=dLcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Yapay Zekaya Giriş"},{"no":2,"ad":"Arama Algoritmaları"},{"no":3,"ad":"Sezgisel Arama ve A*"},{"no":4,"ad":"Oyun Oynama ve Minimax"},{"no":5,"ad":"Kısıt Sağlama Problemleri"},{"no":6,"ad":"Mantık ve Bilgi Gösterimi"},{"no":7,"ad":"Kural Tabanlı Uzman Sistemler"},{"no":8,"ad":"Olasılık ve Bayes Ağları"},{"no":9,"ad":"Bulanık Mantık"},{"no":10,"ad":"Doğal Dil İşleme"},{"no":11,"ad":"Kelime Temsilleri"},{"no":12,"ad":"Derin Öğrenme ve Dönüştürücüler"},{"no":13,"ad":"Üretken Yapay Zeka"},{"no":14,"ad":"Bilgisayarlı Görü"},{"no":15,"ad":"Evrişimli Sinir Ağları"},{"no":16,"ad":"Ses İşleme"},{"no":17,"ad":"Öneri Sistemleri"},{"no":18,"ad":"Pekiştirmeli Öğrenme"},{"no":19,"ad":"Yapay Zeka Ajanları"},{"no":20,"ad":"Etik, Güvenlik ve Üretim"}]},"yapay_sinir_agi":{"slug":"yapay_sinir_agi","ad":"Yapay Sinir Ağı","alt":"Nörondan Derin Ağlara, Teoriden Üretime","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Tek nörondan Transformer'a uzanan, matematiği ve kodu birlikte kuran uygulamalı yapay sinir ağı kılavuzu.","aciklamaUzun":"Bu kitap yapay sinir ağlarını hazır kütüphane çağrıları olarak değil, adım adım kurulan bir hesap makinesi gibi öğretir. Tek nöronun ağırlıklı toplamından başlar; aktivasyon, kayıp, gradyan inişi ve geri yayılımı elle hesaplanabilir örneklerle açar. Ardından çok katmanlı ağlar, başlatma, normalizasyon, düzenlileştirme ve optimizasyon konularını tek bir eğitim döngüsünde birleştirir. Evrişimli ağlar, tekrarlayan ağlar, dikkat mekanizması ve Transformer mimarisi tensör boyutları takip edilerek anlatılır. Üretken modeller, pekiştirmeli öğrenme, model sıkıştırma ve yorumlanabilirlik ayrı bölümlerde ele alınır. Her konu çalıştırılabilir Python koduyla gösterilir, çıktısı yorumlanır ve gerçek bir iş senaryosuyla sınanır. Kitap, temel Python ve lise düzeyinde matematik bilen okuru hedefler; hiçbir formülü kara kutu olarak bırakmaz.","bolum":43,"ucretsiz":4,"yuzde":9,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"","kobo":"","apple":""},"satisVar":false,"icindekiler":[{"no":1,"ad":"Yapay Sinir Ağı Nedir?"},{"no":2,"ad":"Matematik Temeli: Vektör, Matris, Türev"},{"no":3,"ad":"Tensörler ve NumPy ile Hesap"},{"no":4,"ad":"Doğrusal Modelden Nörona"},{"no":5,"ad":"Aktivasyon Fonksiyonları"},{"no":6,"ad":"Kayıp Fonksiyonları"},{"no":7,"ad":"Gradyan İnişi ve Varyantları"},{"no":8,"ad":"Geri Yayılım: Zincir Kuralının Ölçeklenmesi"},{"no":9,"ad":"Sıfırdan Bir Ağ: NumPy ile MLP"},{"no":10,"ad":"PyTorch'a Giriş"},{"no":11,"ad":"Eğitim Döngüsü ve Hiperparametreler"},{"no":12,"ad":"Ağırlık Başlatma"},{"no":13,"ad":"Normalizasyon: Batch, Layer, Group"},{"no":14,"ad":"Düzenlileştirme ve Aşırı Öğrenme"},{"no":15,"ad":"Optimizasyon Algoritmaları"},{"no":16,"ad":"Öğrenme Oranı Zamanlayıcıları"},{"no":17,"ad":"Değerlendirme ve Çapraz Doğrulama"},{"no":18,"ad":"Veri Hattı ve Ön İşleme"},{"no":19,"ad":"Dengesiz Sınıf ve Metrikler"},{"no":20,"ad":"Evrişimli Ağlar: Temel"},{"no":21,"ad":"CNN Mimarileri: VGG, ResNet ve Ötesi"},{"no":22,"ad":"Transfer Öğrenme"},{"no":23,"ad":"Görüntü Artırma ve Yoğun Tahmin"},{"no":24,"ad":"Tekrarlayan Ağlar"},{"no":25,"ad":"LSTM ve GRU: Kapılar"},{"no":26,"ad":"Diziden Diziye ve Dikkat"},{"no":27,"ad":"Transformer Mimarisi"},{"no":28,"ad":"Gömme Vektörleri"},{"no":29,"ad":"Dil Modelleri ve Üretim"},{"no":30,"ad":"Otokodlayıcılar ve VAE"},{"no":31,"ad":"Çekişmeli Üretici Ağlar"},{"no":32,"ad":"Difüzyon Modelleri"},{"no":33,"ad":"Pekiştirmeli Öğrenme"},{"no":34,"ad":"Derin Pekiştirmeli Öğrenme"},{"no":35,"ad":"Model Sıkıştırma ve Hızlandırma"},{"no":36,"ad":"Yorumlanabilirlik"},{"no":37,"ad":"Hata Ayıklama ve Tanılama"},{"no":38,"ad":"Etik, Önyargı ve Gizlilik"},{"no":39,"ad":"Üretime Alma ve İzleme"},{"no":40,"ad":"Kapanış Projesi: Uçtan Uca Görüntü Sınıflandırıcı"},{"no":41,"ad":"Sık Sorulan Sorular ve Yanlış İnançlar"},{"no":42,"ad":"Alıştırmalar ve Çözümler"},{"no":43,"ad":"Hızlı Başvuru"}]},"yapay_zeka_etigi":{"slug":"yapay_zeka_etigi","ad":"Yapay Zeka Etiği","alt":"İlkelerden Karara, Riskten Hesap Verebilirliğe","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Yapay zekâ etiğini klasik etik kuramlardan başlayıp adalet, şeffaflık, gizlilik, güvenlik, sağlık, eğitim, çalışma ve medya başlıklarında somut ikilemlerle ele alan kapsamlı bir inceleme.","aciklamaUzun":"Yapay zekâ etiği, soyut ilkelerin listesinden ibaret değildir; bir sistem tasarlanırken verilen küçük kararların kimin lehine ve kimin aleyhine sonuç doğurduğunu görmekle ilgilidir. Bu kitap etik kuramları (faydacılık, deontoloji, erdem etiği, adalet yaklaşımları) somut teknoloji ikilemlerine bağlar; uluslararası ilkeleri, kurumsal yönetişimi ve etki değerlendirmesini araçlarıyla birlikte anlatır. Önyargı, şeffaflık, hesap verebilirlik, gizlilik, otonom araçlar, askerî kullanım, sağlık, eğitim, çalışma yaşamı, dezenformasyon ve üretken yapay zekâ telifi gibi başlıklar vaka çözümlemeleriyle işlenir. Kitap, teknoloji geliştiren, denetleyen ve öğreten herkes için etik karar verme alışkanlığı kazandırmayı amaçlar.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"","kobo":"","apple":""},"satisVar":false,"icindekiler":[{"no":1,"ad":"Etik, Ahlak ve Yapay Zekâ Etiğine Giriş"},{"no":2,"ad":"Yapay Zekâ Tanımları, Paydaşlar ve Risk Haritası"},{"no":3,"ad":"Etik İkilemler: Faydacılık, Deontoloji ve Erdem Etiği"},{"no":4,"ad":"Otonom Araçlar ve Ahlaki Tercih Problemleri"},{"no":5,"ad":"Yapay Zekânın Amacı ve Değer Hizalama Sorunu"},{"no":6,"ad":"Uluslararası Yapay Zekâ İlkeleri: OECD, UNESCO ve AB"},{"no":7,"ad":"Adalet, Ayrımcılık ve Önyargı"},{"no":8,"ad":"Şeffaflık, Açıklanabilirlik ve Hesap Verebilirlik"},{"no":9,"ad":"Gizlilik, Gözetim ve Veri Etiği"},{"no":10,"ad":"Güvenlik, Otonomi ve Askerî Yapay Zekâ Etiği"},{"no":11,"ad":"Sağlık ve Tıpta Yapay Zekâ Etiği"},{"no":12,"ad":"Eğitimde Yapay Zekâ Etiği"},{"no":13,"ad":"Çalışma Yaşamı ve Ekonomik Adalet"},{"no":14,"ad":"Medya, Dezenformasyon ve Derin Sahtecilik"},{"no":15,"ad":"Üretken Yapay Zekâ ve Telif Etiği"},{"no":16,"ad":"Çocuklar, Kırılgan Gruplar ve Dijital Refah"},{"no":17,"ad":"Çevresel Etki ve Sürdürülebilirlik"},{"no":18,"ad":"Kurumsal Etik Yönetişimi ve Etki Değerlendirmesi"},{"no":19,"ad":"Yapay Zekâ Etiği Öğretimi ve Okuryazarlık"},{"no":20,"ad":"Katılım, Düzenleme ve Geleceğin Etiği"}]},"bilisim_ve_yapay_zeka_hukuku":{"slug":"bilisim_ve_yapay_zeka_hukuku","ad":"Bilişim ve Yapay Zeka Hukuku","alt":"Veriden Sorumluluğa, Düzenlemeden Uygulamaya","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Yapay zekânın hukuk düzenindeki yerini; veri koruma, sorumluluk, fikri mülkiyet, ceza, iş, tüketici, rekabet ve düzenleme başlıklarında bütüncül biçimde inceleyen uygulamalı bir kılavuz.","aciklamaUzun":"Bu kitap, yapay zekâ sistemlerini yalnızca teknik bir yenilik olarak değil; haklar, yükümlülükler ve sorumluluk ilişkileri üreten birer sosyoteknik sistem olarak ele alır. Bilişim hukukunun temel kavramlarından başlar; veri koruma, fikri mülkiyet, sözleşme, ürün sorumluluğu, haksız fiil, ceza, iş, tüketici, ayrımcılık ve rekabet hukuku başlıklarını gerçek olay örgüleriyle işler. AB Yapay Zekâ Yasası, Türkiye'deki kurumsal çerçeve ve uluslararası ilkeler karşılaştırmalı olarak değerlendirilir. Her bölüm kavramı tanımlar, normu açıklar, olayı çözer ve uygulanabilir bir kontrol listesiyle biter. Hukuk öğrencileri, avukatlar, uyum uzmanları, ürün yöneticileri ve yapay zekâ geliştiren ekipler için başvuru kaynağıdır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"","kobo":"","apple":""},"satisVar":false,"icindekiler":[{"no":1,"ad":"Bilişim Hukukuna Giriş: Kavramlar, Kaynaklar ve Yöntem"},{"no":2,"ad":"Yapay Zekânın Teknik Anatomisi ve Hukuki Karşılıkları"},{"no":3,"ad":"Veri Koruma Hukuku: Kişisel Veri, Hukuki Sebep ve Otomatik Kararlar"},{"no":4,"ad":"Özel Nitelikli Veriler, Biyometri ve Yüz Tanıma"},{"no":5,"ad":"Fikri Mülkiyet ve Telif Hukuku: Eğitim Verileri ve Üretilen Çıktılar"},{"no":6,"ad":"Marka, Patent, Ticari Sır ve Haksız Rekabet Açısından Yapay Zekâ"},{"no":7,"ad":"Yapay Zekâ Sözleşmeleri: Hizmet, Lisans, Veri İşleme ve Sorumluluk"},{"no":8,"ad":"Ürün Sorumluluğu ve Yapay Zekâ Sistemlerindeki Zararlar"},{"no":9,"ad":"Haksız Fiil Sorumluluğu, İspat ve Tazminat"},{"no":10,"ad":"Ceza Hukuku ve Yapay Zekâ: Suç, Kusur ve Delil"},{"no":11,"ad":"İş Hukuku ve Yapay Zekâ: İşe Alım, İzleme ve Fesih"},{"no":12,"ad":"Tüketici Hukuku, Dijital Hizmetler ve Karanlık Desenler"},{"no":13,"ad":"Ayrımcılık Yasağı, Eşitlik ve Temel Haklar"},{"no":14,"ad":"AB Yapay Zekâ Yasası: Risk Sınıfları, Yükümlülükler ve Uyum"},{"no":15,"ad":"Türkiye'de Yapay Zekâ Düzenlemeleri ve Kurumsal Çerçeve"},{"no":16,"ad":"Rekabet Hukuku ve Dijital Piyasalarda Algoritmik Davranış"},{"no":17,"ad":"Kurumsal Yapay Zekâ Yönetişimi ve Uyum Programı"},{"no":18,"ad":"İspat, Dijital Delil ve Bilirkişilik"},{"no":19,"ad":"Sektörel Uygulamalar: Sağlık, Finans, Kamu ve Eğitim"},{"no":20,"ad":"Gelecek, Kariyer ve Uygulama Rehberi"}]},"prompt_muhendisligi":{"slug":"prompt_muhendisligi","ad":"Prompt Mühendisliği","alt":"Bağlamdan Denetime, Kalıptan Güvenliğe","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Büyük dil modellerinden güvenilir çıktı almak için istem tasarımını, ileri kalıpları, yapılandırılmış çıktıyı, RAG ve ajan istemlerini, güvenlik ve değerlendirme yöntemlerini öğreten uygulamalı kılavuz.","aciklamaUzun":"Prompt mühendisliği, bir modele ne söyleneceğini değil, hangi bağlamda, hangi sınırlarla ve hangi doğrulama adımlarıyla ne yaptırılacağını tasarlama işidir. Bu kitap, dil modellerinin temel çalışma ilkelerinden başlayıp istem kalıplarını, sistem talimatlarını, çıktı biçimi zorlamayı, derin araştırma akışlarını, halüsinasyon denetimini, yapılandırılmış bilgi çıkarımını, çok kipli istemleri ve ajan döngülerini sırayla kurar. Her kalıp bir iş senaryosuyla, tam istem örneğiyle, beklenen çıktıyla ve zayıf noktalarıyla birlikte verilir. İstem güvenliği, enjeksiyon saldırıları, değerlendirme ölçütleri ve sürüm yönetimi ayrı bölümlerde ele alınır. Kitap, dil modellerini günlük işinde kullanan herkes için sistematik bir başvuru ve alıştırma kaynağıdır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"","kobo":"","apple":""},"satisVar":false,"icindekiler":[{"no":1,"ad":"Prompt Mühendisliğine Giriş ve Üretken Yapay Zekâ Nasıl Çalışır?"},{"no":2,"ad":"Prompt Temelleri: Rol, Bağlam, Görev ve Biçim"},{"no":3,"ad":"Temel Kalıplar: Sıfır Örnek, Az Örnek ve Zincir Düşünme"},{"no":4,"ad":"İleri Kalıplar: Adım Adım, Öz-Tutarlılık ve Ağaç Düşünme"},{"no":5,"ad":"Kısıtlar, Örnek Tabanlı Yaklaşımlar ve Çıktı Formatı Zorlama"},{"no":6,"ad":"Sistem Talimatları ve Rol Tanımlama"},{"no":7,"ad":"Derin Araştırma Promptları ve Kaynak Sentezi"},{"no":8,"ad":"Halüsinasyon Engelleyici Promptlar ve Doğrulama"},{"no":9,"ad":"Belgelerden Bilgi Çıkarma ve Yapılandırılmış Çıktı"},{"no":10,"ad":"Yaratıcı Yazma, Üslup ve Ses Taklidi"},{"no":11,"ad":"Promptlarla Kod Üretimi, İnceleme ve Hata Ayıklama"},{"no":12,"ad":"Veri Analizi, Tablo Yorumlama ve Raporlama Promptları"},{"no":13,"ad":"Görsel, Ses ve Çok Kipli Promptlar"},{"no":14,"ad":"Eğitim ve Öğretim İçin Prompt Tasarımı"},{"no":15,"ad":"İş Süreçleri: Müşteri Hizmetleri, Satış ve İnsan Kaynakları"},{"no":16,"ad":"RAG Promptları ve Bağlama Sadakat"},{"no":17,"ad":"Ajan Promptları: Planlama, Araç Seçimi ve Döngü Kontrolü"},{"no":18,"ad":"Prompt Güvenliği: Enjeksiyon, Sızıntı ve Kötüye Kullanım"},{"no":19,"ad":"Prompt Değerlendirme, Test ve Sürüm Yönetimi"},{"no":20,"ad":"Prompt Kütüphanesi, Kariyer ve Gelecek"}]},"uretken_yapay_zekaya_giris":{"slug":"uretken_yapay_zekaya_giris","ad":"Üretken Yapay Zekaya Giriş","alt":"Temelden Uygulamaya, RAG'den Ajanlara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Metin, görsel, ses ve videonun nasıl üretildiğini; dil modellerinden RAG, ince ayar, ajanlar ve üretim mimarisine uzanan uygulamalı bir hatla anlatan giriş kitabı.","aciklamaUzun":"Üretken yapay zekâ, bir modelin olasılık dağılımından yeni içerik örneklemesidir; ama bu tek cümlenin arkasında veri hazırlığı, mimari, eğitim, hizalama, çıkarım ve değerlendirme katmanları vardır. Bu kitap katmanları sırayla açar: dil modellerinin nasıl çalıştığını, görsel ve ses modellerinin difüzyonla nasıl üretim yaptığını, bağlam penceresi ve belirteçleme gibi pratik kısıtları, ardından kurumsal kullanımın belkemiği olan RAG, vektör veritabanı, ince ayar, ajan ve yerel model konularını ele alır. Her başlıkta çalıştırılabilir bir akış, beklenen çıktı ve çıktının yorumu bulunur. Kitap, üretken yapay zekâyı bir araç kutusu olarak kullanmak isteyen profesyonelleri, geliştiricileri ve öğrencileri hedefler.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"","kobo":"","apple":""},"satisVar":false,"icindekiler":[{"no":1,"ad":"Üretken Yapay Zekâya Giriş: Kavram ve Konum"},{"no":2,"ad":"Üretken Modellerin Matematiği: Olasılık ve Öğrenme"},{"no":3,"ad":"Dil Modelleri ve Transformer Mimarisi"},{"no":4,"ad":"Belirteçleme, Gömme ve Bağlam Penceresi"},{"no":5,"ad":"Eğitim, Hizalama ve Talimat Takibi"},{"no":6,"ad":"Çıkarım Parametreleri: Sıcaklık, Top-p ve Örnekleme"},{"no":7,"ad":"Metin Üretimi: Özetleme, Yazma ve Çeviri"},{"no":8,"ad":"Görsel Üretimi: Difüzyon Modelleri ve Kontrol Araçları"},{"no":9,"ad":"Ses, Müzik ve Video Üretimi"},{"no":10,"ad":"Çok Kipli Modeller: Görme, Duyma ve Anlama"},{"no":11,"ad":"İstem Tasarımına Giriş: Bağlam, Görev ve Biçim"},{"no":12,"ad":"Retrieval-Augmented Generation: Kurumsal Bilgiyle Üretim"},{"no":13,"ad":"Vektör Veritabanları ve Arama Mimarileri"},{"no":14,"ad":"İnce Ayar, LoRA ve Parametre Verimli Eğitim"},{"no":15,"ad":"RAG ve İnce Ayar Karşılaştırması"},{"no":16,"ad":"Yapay Zekâ Ajanları ve Araç Kullanımı"},{"no":17,"ad":"Yerel ve Açık Kaynak Modellerle Çalışma"},{"no":18,"ad":"Değerlendirme, Güvenlik ve Kötüye Kullanımın Önlenmesi"},{"no":19,"ad":"Maliyet, Gecikme ve Üretim Mimarisi"},{"no":20,"ad":"İzleme, Yönetişim ve Gelecek Eğilimleri"}]},"dogal_dil_isleme_ve_diyalog_sistemleri":{"slug":"dogal_dil_isleme_ve_diyalog_sistemleri","ad":"Doğal Dil İşleme ve Diyalog Sistemleri","alt":"Dil Biliminden Sohbet Robotlarına, Ön İşlemeden Büyük Dil Modellerine","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"İnsan dilini yazılı ve sözlü biçimde işleyen sistemlerin temellerini, klasik yöntemlerden Transformer ve modern diyalog sistemlerine uzanan bütüncül bir hatla anlatan uygulamalı kılavuz.","aciklamaUzun":"Bu kitap, doğal dil işlemeyi dil bilimi temellerinden başlayıp diyalog sistemlerine uzanan tek bir mühendislik hattı olarak ele alır. Metnin nasıl normalleştirildiğini, belirteçlere ayrıldığını ve köklerine indirgendiğini; istatistiksel dil modellerinin olasılık hesabını; kelime çantasından TF-IDF'ye, Word2Vec'ten FastText'e dağıtık temsilleri; metin sınıflandırma, varlık tanıma, ayrıştırma, anlam çözümleme, soru cevaplama, özetleme, çeviri ve konuşma teknolojilerini uygulamalı örneklerle işler. Ardından diyalog sistemlerine geçer: niyet tanıma, slot doldurma, diyalog durum yönetimi, kural tabanlı ve açık alan sohbet robotları, doğal dil üretimi, kişilik tasarımı, RAG, büyük dil modelleri, değerlendirme, güvenlik ve etik başlıklarını gerçekçi senaryolarla sınar. Her bölüm tanımla başlar, örnekle somutlaşır, çıktıyı yorumlar ve sık yapılan hatayı gerekçesiyle birlikte gösterir.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"","kobo":"","apple":""},"satisVar":false,"icindekiler":[{"no":1,"ad":"Doğal Dil İşleme ve Diyalog Sistemlerine Giriş"},{"no":2,"ad":"Dil Bilimi Temelleri: Sesbilim, Biçimbilim, Sözdizim ve Anlambilim"},{"no":3,"ad":"Metin Ön İşleme: Normalizasyon, Belirteçleme ve Kök Çıkarma"},{"no":4,"ad":"Dil Modelleri ve İstatistiksel Temeller: N-gram, Entropi ve Perplexity"},{"no":5,"ad":"Dağıtık Temsiller: Kelime Çantası, TF-IDF, Word2Vec, GloVe ve FastText"},{"no":6,"ad":"Metin Sınıflandırma: Duygu Analizi, Spam Tespiti ve Zehirlilik"},{"no":7,"ad":"Adlandırılmış Varlık Tanıma ve Dizi Etiketleme"},{"no":8,"ad":"Sözdizimsel Ayrıştırma ve Bağımlılık Analizi"},{"no":9,"ad":"Anlamsal Analiz: Varlık Bağlama, Rol Etiketleme ve Çıkarım"},{"no":10,"ad":"Soru Cevaplama Sistemleri: Açık Alan, Çoktan Seçmeli ve Bilgi Çıkarımı"},{"no":11,"ad":"Metin Özetleme: Çıkarımsal ve Üretici Yaklaşımlar"},{"no":12,"ad":"Makine Çevirisi ve Diller Arası Aktarım"},{"no":13,"ad":"Konuşma Tanıma ve Konuşma Sentezi"},{"no":14,"ad":"Derin Öğrenmeden Transformer'a: RNN, LSTM, Dikkat ve BERT"},{"no":15,"ad":"Diyalog Sistemlerine Giriş: Türler, Yapı Taşları ve Tarihçe"},{"no":16,"ad":"Niyet Tanıma, Slot Doldurma ve Diyalog Durum Yönetimi"},{"no":17,"ad":"Kural Tabanlı ve Açık Alan Sohbet Robotları"},{"no":18,"ad":"Diyalogda Doğal Dil Üretimi ve Kişilik Tasarımı"},{"no":19,"ad":"RAG, Büyük Dil Modelleri ve Modern Diyalog Sistemleri"},{"no":20,"ad":"Değerlendirme, Güvenlik, Etik ve Gelecek"}]},"programlamaya_giris_algoritmalar":{"slug":"programlamaya_giris_algoritmalar","ad":"Programlamaya Giriş: Algoritmalar ve Akış Şemaları","alt":"Algoritma, Akış Şeması ve Sözde Kod","kategori":"Programlama Dilleri","aciklama":"Algoritma mantığı, akış diyagramları, değişkenler ve temel programlama yapıları.","aciklamaUzun":"Bu kitap, programlamaya girişin iki temel aracını bir arada verir: algoritma ve akış şeması. Programın ne olduğu, kaynak dosyadan çalıştırmaya kadar uzanan süreçle anlatılır. Problem çözme adımları, analiz ve tasarım ayrımıyla kurulur. Akış şeması sembolleri tek tek tanıtılır ve örneklerle kullanılır. Değişken ve sabit kavramları, bellek mantığıyla birlikte açıklanır. Karar yapıları, günlük hayattan koşullarla işlenir. Döngüler, sayaç ve koşul kontrollü örneklerle verilir. Uygulamalı algoritma bölümü, öğrenileni probleme dönüştürerek pekiştirir. Uygulamalı akış şeması bölümü, aynı problemleri görsel olarak kurar. Her bölümde örnekler adım adım çözülür, sonuç yorumlanır. Bölüm sonundaki sorular, konuyu kendi başına denemenizi sağlar. Kitap, programlamaya ilk adımı atan ve dilden bağımsız düşünmek isteyen okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=C9mTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/programlamaya-giris-algoritmalar-ve-aks-semalar","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"PROGRAMLAMAYA GİRİŞ"},{"no":2,"ad":"UYGULAMALI ALGORİTMA ANLATIMI"},{"no":3,"ad":"UYGULAMALI AKIŞ ŞEMALARI ANLATIMI"},{"no":4,"ad":"SAYI SİSTEMLERİ VE VERİ TEMSİLİ"},{"no":5,"ad":"DEĞİŞKENLER, SABİTLER VE VERİ TÜRLERİ"},{"no":6,"ad":"OPERATÖRLER VE İFADE DEĞERLENDİRME"},{"no":7,"ad":"KARAR YAPILARI"},{"no":8,"ad":"DÖNGÜLER"},{"no":9,"ad":"DİZİLER VE KOLLEKSİYON MANTIĞI"},{"no":10,"ad":"FONKSİYONLAR VE ALTPROGRAMLAR"},{"no":11,"ad":"METİN İŞLEMLERİ"},{"no":12,"ad":"DOSYA İŞLEMLERİ"},{"no":13,"ad":"HATA AYIKLAMA VE TEST"},{"no":14,"ad":"ALGORİTMA ANALİZİ VE KARMAŞIKLIK"},{"no":15,"ad":"ARAMA ALGORİTMALARI"},{"no":16,"ad":"SIRALAMA ALGORİTMALARI"},{"no":17,"ad":"ÖZYİNELEME"},{"no":18,"ad":"TEMEL VERİ YAPILARI"},{"no":19,"ad":"PROJE: ÖĞRENCİ NOT SİSTEMİ"},{"no":20,"ad":"PROJE: STOK VE SİPARİŞ TAKİBİ"}]},"algoritmalar_ve_programlama":{"slug":"algoritmalar_ve_programlama","ad":"Algoritmalar ve Programlama","alt":"Problem Çözmeden Uygulamaya, Temellerden Veri Yapılarına","kategori":"Programlama Dilleri","aciklama":"Problem çözmeden uygulamaya, temellerden veri yapılarına uzanan kapsamlı giriş.","aciklamaUzun":"Bu kitap, programlamaya sıfırdan başlayan okuru problem çözme alışkanlığıyla tanıştırır ve zamanla veri yapılarına kadar uzanan bir hatta taşır. Kitabın çıkış noktası, kod yazmadan önce problemi anlamanın zorunlu olduğu fikridir. Her bölüm önce problemi tanımlar, sonra çözüm yolunu adım adım kurar, en sonunda çalışan kodu verir. Akış şemaları ve sözde kod, dilden bağımsız düşünmeyi öğretir; böylece okur aynı mantığı farklı dillerde kurabilir. Değişken, koşul, döngü ve fonksiyon konuları günlük hayattan örneklerle anlatılır. Diziler, bağlı listeler, yığınlar ve kuyruklar kendi bölümlerinde ayrıntılı biçimde ele alınır. Her bölümün sonunda değerlendirme soruları ve açıklamalı cevaplar bulunur. Kod örnekleri kısaltılmadan, çalışır hâlde verilmiştir. Kitap, ders izleyen öğrenciler kadar kendi kendine öğrenenler için de hazırlanmıştır. Amacı, okurun ezberlemesi değil, benzer problemleri kendi başına çözebilmesidir.","bolum":17,"ucretsiz":2,"yuzde":12,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=MaDPEQAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Bilgisayar Bilimi ve Programlamaya Giriş"},{"no":2,"ad":"Sayı Sistemleri, Veri Temsili ve Bellek"},{"no":3,"ad":"Algoritma Kavramı ve Problem Çözme"},{"no":4,"ad":"Algoritma Gösterimi ve Akış Şemaları"},{"no":5,"ad":"Değişkenler, Veri Türleri, Sabitler ve Operatörler"},{"no":6,"ad":"Karar Yapıları ve Mantıksal Akıl Yürütme"},{"no":7,"ad":"Döngüler ve Tekrarlı İşlemler"},{"no":8,"ad":"Fonksiyonlar, Parametreler ve Modüler Programlama"},{"no":9,"ad":"Diziler, Matrisler ve Koleksiyon Mantığı"},{"no":10,"ad":"Metin İşleme ve Dosya Yönetimi"},{"no":11,"ad":"Nesne Yönelimli Programlamaya Giriş"},{"no":12,"ad":"Hata Ayıklama, Test ve Kod Kalitesi"},{"no":13,"ad":"Algoritma Analizi ve Asimptotik Karmaşıklık"},{"no":14,"ad":"Arama ve Sıralama Algoritmaları"},{"no":15,"ad":"Özyineleme ve İleri Algoritma Tasarımı"},{"no":16,"ad":"Veri Yapıları ve Çizge Algoritmaları"},{"no":17,"ad":"Kapanış Projesi: Akıllı Lojistik Planlayıcı"}]},"veri_yapilari":{"slug":"veri_yapilari","ad":"Veri Yapıları","alt":"Bellekten Grafiğe, Ölçümden Karara","kategori":"Veri ve Sistem","aciklama":"Diziler, bağlı listeler, yığınlar, kuyruklar, ağaçlar ve grafikler.","aciklamaUzun":"Bu kitap, veri yapılarını soyut tanımlardan çıkarıp seçim kararına dönüştürür. Diziler, bellek düzeni ve erişim maliyetiyle birlikte anlatılır. Bağlı listeler, işaretçi mantığı adım adım kurularak işlenir. Yığınlar ve kuyruklar, gerçek kullanım örnekleriyle verilir. Ağaçlar, arama ve denge konularıyla birlikte ele alınır. Grafikler, temsil biçimleri ve geçiş algoritmalarıyla tanıtılır. Karma tabloları, çakışma yönetimiyle birlikte açıklanır. Sıralama ve arama algoritmaları, karmaşıklık analiziyle birlikte karşılaştırılır. Bellek ve zaman ödünleşimi her bölümde açıkça tartışılır. Her bölümde kod eksiksiz verilir ve çalıştırılır. Bölüm sonu soruları, doğru yapıyı seçme becerisini ölçer. Kitap, programlama temelini kurmuş ve algoritma düşüncesini derinleştirmek isteyen okura hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=1rcxEgAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/veri-yaplar","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Veri Yapılarına Giriş"},{"no":2,"ad":"Diziler ve Dinamik Diziler"},{"no":3,"ad":"Bağlı Listeler"},{"no":4,"ad":"Çift Yönlü ve Dairesel Listeler"},{"no":5,"ad":"Yığın"},{"no":6,"ad":"Kuyruklar"},{"no":7,"ad":"Karma Tablolar"},{"no":8,"ad":"Ağaçlar ve İkili Arama Ağaçları"},{"no":9,"ad":"Dengeli Ağaçlar"},{"no":10,"ad":"Yığınlar (Heap)"},{"no":11,"ad":"Grafikler"},{"no":12,"ad":"Grafik Dolaşması ve En Kısa Yol"},{"no":13,"ad":"En Kısa Yol Algoritmaları"},{"no":14,"ad":"Sıralama Algoritmaları"},{"no":15,"ad":"Arama ve Seçim"},{"no":16,"ad":"Trie ve Önek Ağaçları"},{"no":17,"ad":"Birlik–Bulma ve Segment Ağacı"},{"no":18,"ad":"Bellek, Önbellek ve Başarım"},{"no":19,"ad":"Proje: Katalog Sistemi"},{"no":20,"ad":"Sürdürülebilir Veri Yapıları"}]},"react_ile_web_gelistirme":{"slug":"react_ile_web_gelistirme","ad":"React ile Web Geliştirme","alt":"Bileşenlerden Mimariye, Modern Ön Yüz Geliştirme","kategori":"Web Geliştirme","aciklama":"Bileşenlerden mimariye, test edilmiş ve yayına hazır modern ön yüz geliştirme.","aciklamaUzun":"Bu kitap, React'i bileşen düşüncesinden başlayıp yayına hazır mimariye kadar götürür. Bileşen sınırı, durumun yeri ve veri akışı konuları birlikte ele alınır. Kancalar, sınıf bileşenleriyle karşılaştırmalı olarak anlatılır. Yan etkiler, bağımlılık listesi ve temizleme kuralları örneklerle netleştirilir. Formlar ve doğrulama, kullanıcı deneyimi gözetilerek işlenir. Yönlendirme ve veri çekme, gerçek uygulama akışı içinde verilir. Durum yönetimi, gereksiz karmaşıklıktan kaçınan bir yaklaşımla sunulur. Test yazımı, bileşen ve etkileşim testleriyle birlikte anlatılır. Başarım, yeniden çizim ve paket boyutu konuları ölçümle birlikte ele alınır. Her bölümde kod eksiksiz verilir ve kararların gerekçesi açıklanır. Bölüm sonu soruları, konuyu kendi projenizde uygulamanızı sağlar. Kitap, temel JavaScript bilen ve sürdürülebilir ön yüz geliştirmek isteyenler için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=hGBYEAAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"React'e Giriş"},{"no":2,"ad":"Kurulum ve Araçlar"},{"no":3,"ad":"JSX ve Bileşenler"},{"no":4,"ad":"Props ve Kompozisyon"},{"no":5,"ad":"Durum ve Olaylar"},{"no":6,"ad":"Koşullu ve Listeli Render"},{"no":7,"ad":"Formlar ve Girdi"},{"no":8,"ad":"Yan Etkiler ve useEffect"},{"no":9,"ad":"Ref'ler ve Hook'lar"},{"no":10,"ad":"Context ve Durum Yönetimi"},{"no":11,"ad":"Veri Çekme"},{"no":12,"ad":"Performans"},{"no":13,"ad":"Yönlendirme"},{"no":14,"ad":"Test ve Kalite"},{"no":15,"ad":"Stil ve Tasarım"},{"no":16,"ad":"Sunucu Bileşenleri"},{"no":17,"ad":"Yayına Alma"},{"no":18,"ad":"Erişilebilirlik"},{"no":19,"ad":"Mimari ve Ekip"},{"no":20,"ad":"Uçtan Uca Proje"}]},"angular_ile_web_gelistirme":{"slug":"angular_ile_web_gelistirme","ad":"Angular ile Web Geliştirme","alt":"Bileşen Mimarisi, Reaktif Veri Akışı ve Üretim Kalitesinde Ön Yüz","kategori":"Web Geliştirme","aciklama":"Bileşen mimarisi, reaktif veri akışı ve üretim kalitesinde ön yüz geliştirme.","aciklamaUzun":"Bu kitap, Angular çatısını yalnızca söz dizimi düzeyinde değil, mimari düzeyinde öğretmeyi amaçlar. Bileşen, servis, yönlendirme ve reaktif veri akışı konuları birbirine bağlı biçimde işlenir. Kitap, küçük bir uygulamanın adım adım büyümesini izler; her yeni konu önceki adımın üzerine kurulur. Şablonlar, veri bağlama ve yaşam döngüsü olayları örneklerle açıklanır. Gözlemlenebilir veri akışı ve durum yönetimi, gerçek uygulama senaryolarıyla anlatılır. Formlar ve doğrulama, kullanıcı deneyimi gözetilerek ele alınır. Test yazımı ayrı bir bölümde, bileşen testinden servis testine uzanan sırayla verilir. Başarım ve paket boyutu konuları, yayına hazırlık sürecinin parçası olarak işlenir. Her bölümde kod blokları eksiksiz verilir ve kararların gerekçesi açıklanır. Bölüm sonu soruları, konuyu kendi projesinde uygulamak isteyen okura yol gösterir. Kitap, temel JavaScript bilen ve üretim kalitesinde ön yüz geliştirmek isteyenler için yazılmıştır.","bolum":18,"ucretsiz":2,"yuzde":11,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=KKHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/angular-ile-web-programlama","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Web Platformunun Temelleri ve Angular'ın Yeri"},{"no":2,"ad":"TypeScript ile Tip Güvenli Geliştirme"},{"no":3,"ad":"Angular Mimarisi ve Proje İskeleti"},{"no":4,"ad":"Şablonlar ve Veri Bağlama"},{"no":5,"ad":"Direktifler: Yapısal ve Öznitelik"},{"no":6,"ad":"Boru Hatları (Pipes)"},{"no":7,"ad":"Bileşen Yaşam Döngüsü ve Bileşenler Arası İletişim"},{"no":8,"ad":"Servisler ve Bağımlılık Enjeksiyonu"},{"no":9,"ad":"RxJS ve Reaktif Akışlar"},{"no":10,"ad":"HTTP İstemcisi ve API Entegrasyonu"},{"no":11,"ad":"Yönlendirme, Koruyucular ve Tembel Yükleme"},{"no":12,"ad":"Şablon Tabanlı Formlar"},{"no":13,"ad":"Reaktif Formlar ve İleri Doğrulama"},{"no":14,"ad":"Durum Yönetimi ve Sinyaller"},{"no":15,"ad":"Test Stratejisi: Birim, Bileşen ve Uçtan Uca"},{"no":16,"ad":"Başarım, Erişilebilirlik ve Yayına Alma"},{"no":17,"ad":"Hibrit Mobil: Ionic ve Capacitor"},{"no":18,"ad":"Kapanış Projesi: AngularJS'ten Modern Angular'a Geçiş"}]},"java_ile_yazilim_gelistirme":{"slug":"java_ile_yazilim_gelistirme","ad":"Java ile Yazılım Geliştirme","alt":"Sözdiziminden Sürdürülebilir Sisteme","kategori":"Programlama Dilleri","aciklama":"JVM temelleri, nesne yönelimli tasarım, koleksiyonlar ve eşzamanlılık.","aciklamaUzun":"Bu kitap, Java dilini JVM temellerinden başlayıp eşzamanlı ve ölçeklenebilir uygulamalara götürür. Dilin tür sistemi ve bellek modeli, davranışın nedenini açıklamak için kullanılır. Nesne yönelimli tasarım, arayüz ve kalıtım ayrımı üzerinden işlenir. Koleksiyonlar, veri yapılarıyla bağlantılı olarak anlatılır. İstisna yönetimi, kaynak temizliğiyle birlikte ele alınır. Jenerikler, tür güvenliğinin pratik faydası gösterilerek açıklanır. Akışlar ve dosya işlemleri, gerçek dosyalar üzerinde uygulanır. Eşzamanlılık, iş parçacığı ve kilitleme konuları dikkatle işlenir. Test yazımı ve derleme araçları, günlük geliştirme akışına yerleşir. Her bölümde kod eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, kavramı kendi projenizde denemenizi amaçlar. Kitap, Java'ya yeni başlayan ve kurumsal projelerde çalışmayı hedefleyen okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=OKHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/java-ile-nesneye-yonelik-programlama","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Java'ya Giriş"},{"no":2,"ad":"Dil Temelleri"},{"no":3,"ad":"Sınıflar ve Nesneler"},{"no":4,"ad":"Arayüzler ve Koleksiyonlar"},{"no":5,"ad":"İstisna Yönetimi"},{"no":6,"ad":"Jenerikler, Lambda ve Stream"},{"no":7,"ad":"Test ve Hata Ayıklama"},{"no":8,"ad":"Bellek ve Koleksiyon Seçimi"},{"no":9,"ad":"Maven, Gradle ve Proje Yapısı"},{"no":10,"ad":"Katmanlı Mimari ve Spring Boot"},{"no":11,"ad":"Eşzamanlılık"},{"no":12,"ad":"Derleme, Test ve Paketleme Hattı"},{"no":13,"ad":"Tasarım İlkeleri ve Desenler"},{"no":14,"ad":"Hata Yönetimi ve Dayanıklılık"},{"no":15,"ad":"Web Servisleri ve Doğrulama"},{"no":16,"ad":"Güvenlik"},{"no":17,"ad":"Dağıtım ve İzleme"},{"no":18,"ad":"Ekip Çalışması ve Kod Kalitesi"},{"no":19,"ad":"Proje: Kütüphane Sistemi"},{"no":20,"ad":"Sürdürülebilir Java"}]},"c_ile_yazilim_gelistirme":{"slug":"c_ile_yazilim_gelistirme","ad":"C# ile Yazılım Geliştirme","alt":"Nesne Yönelimli Temellerden Katmanlı Masaüstü Uygulamaya","kategori":"Programlama Dilleri","aciklama":"Nesne yönelimli temellerden LINQ, async/await ve .NET ekosistemine uzanan rehber.","aciklamaUzun":"Bu kitap, C# dilini nesne yönelimli temellerden başlayıp .NET ekosistemine kadar götürür. Kitabın izlediği sıra, dilin kendi mantığına uyar: önce türler ve değişkenler, sonra akış denetimi, ardından sınıflar ve arayüzler. Koleksiyonlar, LINQ sorguları ve temsilciler ayrı bölümlerde, gerçek veri üzerinden anlatılır. Hata yönetimi ve istisna akışı, kod örnekleriyle birlikte verilir. Asenkron programlama konusu, eşzamanlılık ile karıştırılmadan açıklanır. Dosya işlemleri, serileştirme ve yapılandırma konuları uygulama geliştirme bağlamında işlenir. Test yazımı ve hata ayıklama, geliştirme döngüsünün doğal bir parçası olarak sunulur. Her bölümde kod blokları kısaltılmadan verilmiş, kararların nedeni ayrıca açıklanmıştır. Bölüm sonlarındaki değerlendirme soruları, konuyu pekiştirmek için cevaplarıyla birlikte hazırlanmıştır. Kitap, dili ilk kez öğrenenler kadar bildiğini düzenlemek isteyen geliştiricilere de hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=HqHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/c-ile-nesneye-yonelik-programlama","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":".NET Ekosistemi ve C# Diline Giriş"},{"no":2,"ad":"Geliştirme Ortamı ve Proje Yapısı"},{"no":3,"ad":"Değişkenler, Sabitler ve Tür Sistemi"},{"no":4,"ad":"Operatörler ve İfadeler"},{"no":5,"ad":"Karar Yapıları ve Desen Eşleştirme"},{"no":6,"ad":"Döngüler"},{"no":7,"ad":"Metotlar ve Parametre Yönetimi"},{"no":8,"ad":"Diziler ve Bellek Yerleşimi"},{"no":9,"ad":"Koleksiyonlar"},{"no":10,"ad":"String ve StringBuilder"},{"no":11,"ad":"Tarih, Zaman ve Matematik"},{"no":12,"ad":"İstisna Yönetimi"},{"no":13,"ad":"Nesne Yönelimli Programlama Temelleri"},{"no":14,"ad":"Kalıtım, Polimorfizm ve Arayüzler"},{"no":15,"ad":"Yapılar, Enum, Record ve Nullable"},{"no":16,"ad":"Generics, Extension Methods ve LINQ"},{"no":17,"ad":"Dosya İşlemleri ve Serileştirme"},{"no":18,"ad":"Asenkron ve Paralel Programlama"},{"no":19,"ad":"Windows Forms ile Masaüstü Uygulama"},{"no":20,"ad":"Veri Tabanı, Katmanlı Mimari ve Kapanış Projesi"}]},"python_ile_yazilim_gelistirme":{"slug":"python_ile_yazilim_gelistirme","ad":"Python ile Yazılım Geliştirme","alt":"Dil Temellerinden Üretimde Çalışan Servise","kategori":"Programlama Dilleri","aciklama":"Dil temellerinden test, servis, paketleme ve üretime uzanan geliştirme hattı.","aciklamaUzun":"Bu kitap, Python dilini temellerden başlayıp üretime hazır bir geliştirme hattına taşır. Tür, kapsam ve bellek modeli konuları erken bölümlerde netleştirilir. Fonksiyonlar, modüller ve paketler, kodun büyümesini yönetmek için anlatılır. Nesne yönelimli tasarım, kalıp ezberi yerine sorun odaklı işlenir. Hata yönetimi ve günlükleme, güvenilir yazılımın iki ayağı olarak sunulur. Dosya, ağ ve veritabanı erişimi uygulamalı örneklerle verilir. Test yazımı ve otomasyon, geliştirme döngüsünün parçası olarak ele alınır. Paketleme ve sanal ortamlar, bağımlılık yönetimini kurar. Başarım ölçümü ve en iyileme, ölçüme dayalı yaklaşımla anlatılır. Her bölümde kod eksiksiz verilir, kararların nedeni açıklanır. Bölüm sonu soruları, konuyu kendi projenizde uygulamanızı sağlar. Kitap, Python'a yeni başlayanlar kadar bildiğini düzenlemek isteyen geliştiricilere de hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=1LcxEgAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/python-ile-programlama","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Python'a Giriş"},{"no":2,"ad":"Dil Temelleri"},{"no":3,"ad":"Fonksiyonlar ve Modüller"},{"no":4,"ad":"Veri Yapıları"},{"no":5,"ad":"Nesne Yönelimli Python"},{"no":6,"ad":"Hata Yönetimi ve Dosya"},{"no":7,"ad":"Test ve Hata Ayıklama"},{"no":8,"ad":"Üreticiler ve Eşzamanlılık"},{"no":9,"ad":"Proje Mimarisi"},{"no":10,"ad":"Tip Sistemi ve Kod Kalitesi"},{"no":11,"ad":"HTTP ve API İstemcileri"},{"no":12,"ad":"Web Servisi Geliştirme"},{"no":13,"ad":"Sürüm Kontrolü ve CI"},{"no":14,"ad":"Paketleme ve Dağıtım"},{"no":15,"ad":"Nesne Yönelimli Tasarım"},{"no":16,"ad":"Bağımlılık Yönetimi ve Desenler"},{"no":17,"ad":"İleri Mimari ve Kararlar"},{"no":18,"ad":"Güvenlik ve Üretim"},{"no":19,"ad":"Ekip Pratikleri"},{"no":20,"ad":"Uçtan Uca Proje"}]},"delphi_ile_programlama":{"slug":"delphi_ile_programlama","ad":"Borland Delphi ile Programlama","alt":"Object Pascal ile Masaüstü Uygulama Geliştirme","kategori":"Programlama Dilleri","aciklama":"Delphi arayüzü, Object Pascal dili, bileşenler ve veritabanı uygulamaları.","aciklamaUzun":"Bu kitap, Delphi ortamını ve Object Pascal dilini birlikte öğretir. Arayüz tasarımı, bileşen yerleştirme ve olay bağlama adımlarıyla anlatılır. Dilin tür sistemi, değişken ve sabit konularıyla kurulur. Karar yapıları ve döngüler, küçük programlarla pekiştirilir. Prosedür ve fonksiyonlar, kodun yeniden kullanımı bağlamında ele alınır. Diziler ve kayıtlar, veri gruplamanın temel araçları olarak işlenir. Nesne yönelimli Programlama, sınıf ve kalıtım örnekleriyle verilir. Formlar arası geçiş ve veri aktarımı, gerçek uygulama akışında gösterilir. Dosya işlemleri ve veritabanı bağlantısı, uygulama geliştirme bağlamında anlatılır. Hata ayıklama, adım adım izleme ve kesme noktalarıyla öğretilir. Her bölümde kod eksiksiz verilir ve ekran görüntüleriyle desteklenir. Bölüm sonu soruları, konuyu kendi projenizde denemenizi sağlar. Kitap, Delphi'ye yeni başlayan ve masaüstü uygulama geliştirmek isteyen okuru hedefler.","bolum":9,"ucretsiz":1,"yuzde":11,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=DdmTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/borland-delphi-ile-programlama","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"BORLAND DELPHİ 6.0’A GİRİŞ"},{"no":2,"ad":"BİLGİ GİRİŞ VE ÇIKIŞ PENCERELERİ"},{"no":3,"ad":"DELPHİNİN TEMELLERİ"},{"no":4,"ad":"PROSEDÜRLER"},{"no":5,"ad":"PROGRAM KONTROLÜ"},{"no":6,"ad":"FONKSİYONLAR"},{"no":7,"ad":"NESNELER"},{"no":8,"ad":"GENEL ÖRNEKLER"},{"no":9,"ad":"UYGULAMALAR"}]},"visual_basic_ile_programlama":{"slug":"visual_basic_ile_programlama","ad":"Microsoft Visual Basic ile Programlama","alt":"Visual Basic .NET ile Uygulama Geliştirme","kategori":"Programlama Dilleri","aciklama":"Visual Basic arayüzü, değişkenler, döngüler, formlar ve dosya işlemleri.","aciklamaUzun":"Bu kitap, Visual Basic ortamında masaüstü uygulama geliştirmeyi adım adım öğretir. Arayüz tasarımı, form ve denetim yerleştirme ile başlar. Değişkenler, türler ve operatörler günlük örneklerle anlatılır. Karar yapıları ve döngüler, küçük programlarla pekiştirilir. Diziler, çoklu veri saklamanın temel aracı olarak işlenir. Fonksiyon ve alt yordamlar, kod düzeninin omurgası olarak sunulur. Formlar arası geçiş ve veri aktarımı uygulamalı gösterilir. Dosya okuma ve yazma, gerçek dosyalar üzerinde denenir. Hata yakalama ve doğrulama, güvenilir uygulamanın parçası olarak ele alınır. Hata ayıklama, kesme noktası ve adım adım izleme ile öğretilir. Her bölümde kod eksiksiz verilir, ekran adımları sırayla yazılır. Bölüm sonu soruları, öğrendiğinizi kendi uygulamanızda denemenizi amaçlar. Kitap, programlamaya yeni başlayan ve görsel arayüzle öğrenmeyi seven okur için hazırlanmıştır.","bolum":8,"ucretsiz":1,"yuzde":13,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=U9mTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/microsoft-visual-basic-ile-programlama","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"VİSUAL BASİC 6.0 ‘A GİRİŞ"},{"no":2,"ad":"BİLGİ GİRİŞ VE ÇIKIŞ PENCERELERİ"},{"no":3,"ad":"DİZİLER (ARRAYS)"},{"no":4,"ad":"PROGRAM KONTROLÜ"},{"no":5,"ad":"FONKSİYONLAR"},{"no":6,"ad":"NESNELER"},{"no":7,"ad":"GENEL ÖRNEKLER"},{"no":8,"ad":"UYGULAMALARIM"}]},"office_programlari_kullanimi":{"slug":"office_programlari_kullanimi","ad":"Office Programları Kullanımı","alt":"Belgeden Veriye, Sunumdan Otomasyona","kategori":"Ofis ve Tasarım","aciklama":"Word, Excel, PowerPoint, Access, Outlook ve OneNote ile belge, hesap tablosu, sunum, veritabanı, iletişim ve not yönetimini tek bir iş akışında birleştiren uygulamalı ofis kitabı.","aciklamaUzun":"Bu kitap, ofis programlarını birbirinden bağımsız araçlar olarak değil, birlikte çalışan bir üretim hattı olarak öğretir. Kelime işlemcide belge düzeni, stiller ve bölüm yapısıyla kurulur. Sayfa düzeni, başlık ve içindekiler üretimi adım adım anlatılır. Hesap tablosunda formüller, aralık adları ve işlevler günlük örneklerle verilir. Grafikler ve koşullu biçimlendirme, veriyi anlatmanın aracı olarak işlenir. Pivot tablolar, özet ve ayrıntı dengesi gözetilerek tanıtılır. Sunum programında slayt akışı, mesaj ve görsel hiyerarşi üzerinden kurulur. Dosya biçimleri ve paylaşım, uyumluluk sorunlarıyla birlikte ele alınır. Yazdırma ve dışa aktarma, çıktı kalitesi gözetilerek anlatılır. Her bölümde ekran adımları sırayla yazılmıştır. Bölüm sonu soruları, öğrendiğinizi kendi belgenizde uygulamanızı amaçlar. Kitap, ofis işlerini hızlı ve düzenli yapmak isteyen herkes için hazırlanmıştır. OneNote bölümünde dijital not defteri kurma, not yakalama yöntemleri, etiketleme ve arama, mürekkep, şablonlar, ekip defterleri, eşitleme ve yedekleme adım adım anlatılır.","bolum":21,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=yRIuEAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/office-programlar-kullanm","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Office Paketine Giriş"},{"no":2,"ad":"Word: Belge Oluşturma"},{"no":3,"ad":"Excel: Temel Kavramlar"},{"no":4,"ad":"PowerPoint: Sunum Temelleri"},{"no":5,"ad":"Access: Veritabanı Temelleri"},{"no":6,"ad":"Sayfa Düzeni ve Baskı"},{"no":7,"ad":"Veri Doğrulama ve Koşullu Biçim"},{"no":8,"ad":"Excel: Formüller ve İşlevler"},{"no":9,"ad":"Excel: Tablo, Süzme ve Sıralama"},{"no":10,"ad":"Excel: Grafikler ve Özet Tablo"},{"no":11,"ad":"Word: Uzun Belge Yönetimi"},{"no":12,"ad":"Posta Birleştirme ve Şablonlar"},{"no":13,"ad":"PowerPoint: Ustalık ve Tasarım"},{"no":14,"ad":"Access: Sorgu, Form ve Rapor"},{"no":15,"ad":"Outlook: E-posta ve Takvim"},{"no":16,"ad":"Bulut ve İş Birliği"},{"no":17,"ad":"Makrolar ve VBA"},{"no":18,"ad":"Power Query ve Veri Modelleme"},{"no":19,"ad":"Güvenlik, Yedekleme ve Sorun Giderme"},{"no":20,"ad":"Proje: Bütünleşik Ofis Çalışması"},{"no":21,"ad":"OneNote: Dijital Not Defteri"}]},"ileri_excel_kullanimi":{"slug":"ileri_excel_kullanimi","ad":"İleri Excel Kullanımı","alt":"Formülden Panoya, Veriden Karara","kategori":"Ofis ve Tasarım","aciklama":"Formüller, pivot tablolar, koşullu biçimlendirme ve veri modelleme teknikleri.","aciklamaUzun":"Bu kitap, Excel'i bir tablo aracı olarak değil, karar destek aracı olarak kullanmayı öğretir. Formüller, aralık adları ve dinamik dizi işlevleri günlük iş örnekleriyle anlatılır. Koşullu biçimlendirme, verinin kendini anlatmasını sağlayacak biçimde kurulur. Pivot tablolar, özet ve ayrıntı dengesi gözetilerek işlenir. Veri doğrulama ve hata denetimi, yanlış girişi kaynağında durdurur. Power Query ile veri temizleme, tekrarlanan işi tek tuşa indirir. Veri modeli ve ilişkiler, birden çok tablonun birlikte çalışmasını sağlar. Makrolar ve VBA, otomasyonun ne zaman gerekli olduğu sorusuyla birlikte verilir. Grafikler ve gösterge panoları, mesaj odaklı tasarım ilkeleriyle hazırlanır. Her bölümde dosya yapısı ve adım sırası açıkça yazılmıştır. Bölüm sonu soruları, öğrendiğinizi kendi dosyanızda uygulamayı amaçlar. Kitap, Excel'i günlük işinde yoğun kullanan ve rapor üreten okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=nsn1EAAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Excel'de İleri Düzey Bakış"},{"no":2,"ad":"Formül Temelleri ve Hata Ayıklama"},{"no":3,"ad":"Mantıksal Fonksiyonlar"},{"no":4,"ad":"Koşullu Sayma ve Toplama"},{"no":5,"ad":"DÜŞEYARA ve Arama Fonksiyonları"},{"no":6,"ad":"İNDİS, KAÇINCI ve Dinamik Başvuru"},{"no":7,"ad":"Metin Fonksiyonları"},{"no":8,"ad":"Tarih ve Saat Hesapları"},{"no":9,"ad":"Matematiksel ve Yuvarlama Fonksiyonları"},{"no":10,"ad":"İstatistiksel Analiz"},{"no":11,"ad":"Finansal Fonksiyonlar"},{"no":12,"ad":"Koşullu Biçimlendirme"},{"no":13,"ad":"Veri Doğrulama ve Giriş Denetimi"},{"no":14,"ad":"Sıralama, Filtreleme ve Gelişmiş Filtre"},{"no":15,"ad":"Pivot Tablolar"},{"no":16,"ad":"Tablolar ve Adlandırılmış Aralıklar"},{"no":17,"ad":"Grafikler ve Görselleştirme"},{"no":18,"ad":"Power Query ile Veri Alma"},{"no":19,"ad":"Makrolara Giriş ve VBA"},{"no":20,"ad":"Uçtan Uca Proje: Satış Panosu"}]},"komut_istemi_kullanimi":{"slug":"komut_istemi_kullanimi","ad":"Komut İstemi Kullanımı","alt":"Siyah Ekrandan Otomasyona","kategori":"Veri ve Sistem","aciklama":"Dosya sistemi, boru hatları, betik yazımı ve sistem yönetimi komutları.","aciklamaUzun":"Bu kitap, komut satırını korkulacak bir yer olmaktan çıkarıp günlük iş aracına dönüştürmeyi amaçlar. Dosya ve klasör işlemleri en temel komutlardan başlanarak anlatılır. Yollar, göreli ve mutlak adresler, örneklerle netleştirilir. Boru hatları ve yönlendirme, küçük araçları birleştirmenin mantığını kurar. Metin arama ve süzme komutları, gerçek dosyalar üzerinde denenir. Betik yazımı, değişken ve koşul konularıyla adım adım ilerler. Ortam değişkenleri ve başlangıç dosyaları, çalışma ortamını kişiselleştirmeyi sağlar. Süreç yönetimi ve izleme, sorun gidermenin temel adımları olarak verilir. Ağ komutları, bağlantı sorunlarını ayırmayı öğretir. Her bölümde komutlar tek tek açıklanır ve çıktıları yorumlanır. Bölüm sonu soruları, komutları ezberlemek yerine mantığını kavramayı hedefler. Kitap, komut satırına yeni başlayan ve günlük işini hızlandırmak isteyen herkes için yazılmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=oMn1EAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/komut-stemi-kullanm","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Komut Satırına Giriş ve Tarihçe"},{"no":2,"ad":"Kabuk, Terminal ve İlk Komutlar"},{"no":3,"ad":"Dosya Sistemi ve Yollar"},{"no":4,"ad":"Dizin Gezinme"},{"no":5,"ad":"Dosya İşlemleri"},{"no":6,"ad":"Klasör İşlemleri ve Kopyalama"},{"no":7,"ad":"Metin ve Çıktı İşleme"},{"no":8,"ad":"Yönlendirme ve Boru Hatları"},{"no":9,"ad":"Ortam Değişkenleri"},{"no":10,"ad":"Toplu İş Dosyalarına Giriş"},{"no":11,"ad":"Batch: Koşul ve Döngü"},{"no":12,"ad":"Batch: Parametre ve Hata Düzeyi"},{"no":13,"ad":"Sistem Bilgisi Komutları"},{"no":14,"ad":"Disk ve Dosya Sistemi"},{"no":15,"ad":"Ağ Komutları"},{"no":16,"ad":"Süreç ve Görev Yönetimi"},{"no":17,"ad":"Hizmetler ve Kayıt Defteri"},{"no":18,"ad":"İzinler ve Güvenlik"},{"no":19,"ad":"PowerShell'e Geçiş"},{"no":20,"ad":"Uçtan Uca Proje: Yedekleme Sistemi"}]},"powershell_kullanimi":{"slug":"powershell_kullanimi","ad":"PowerShell Kullanımı","alt":"Komut Satırından Kurumsal Otomasyona","kategori":"Veri ve Sistem","aciklama":"Nesne boru hattından uzak yönetime, JEA'dan Pester'a uzanan uygulamalı bir PowerShell kılavuzu.","aciklamaUzun":"Bu kitap PowerShell'i tek tek komutların listesi olarak değil, nesne akışına dayanan bir otomasyon dili olarak öğretir. Cmdlet yapısından nesne boru hattına, değişken ve tür sisteminden gelişmiş fonksiyonlara, hata yönetiminden günlüklemeye kadar dilin tamamını sırayla kurar. Dosya sistemi ve kayıt defteri sağlayıcıları, WMI/CIM ile sistem envanteri, PowerShell Remoting ile çok makineli yönetim, modül ve Galeri ile paket dağıtımı, yürütme ilkesi ve JEA ile güvenlik sınırları, Pester ile test ve sonunda uçtan uca bir yönetim otomasyonu projesi anlatılır. Her bölüm gerçek bir iş senaryosuyla açılır, çalıştırılabilir örnekle sürer ve çıktı yorumuyla kapanır.","bolum":39,"ucretsiz":4,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=bJY5EgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"PowerShell'e Giriş ve Nesne Felsefesi"},{"no":2,"ad":"Kurulum, Sürümler ve İlk Oturum"},{"no":3,"ad":"Cmdlet Anatomisi ve Yardım Sistemi"},{"no":4,"ad":"Nesne Boru Hattı"},{"no":5,"ad":"Çıktı Biçimlendirme ve Görüntüleme"},{"no":6,"ad":"Değişkenler, Türler ve Kapsam"},{"no":7,"ad":"Diziler, Koleksiyonlar ve Hash Tabloları"},{"no":8,"ad":"Operatörler ve İfade Değerlendirme"},{"no":9,"ad":"Karar Yapıları ve Döngüler"},{"no":10,"ad":"Fonksiyonlar ve Parametreler"},{"no":11,"ad":"Hata Yönetimi ve Günlükleme"},{"no":12,"ad":"Dosya Sistemi ve Sağlayıcılar"},{"no":13,"ad":"Metin İşleme ve Düzenli İfadeler"},{"no":14,"ad":"JSON, XML ve CSV ile Veri İşleme"},{"no":15,"ad":"Süreç, Hizmet ve CIM Yönetimi"},{"no":16,"ad":"Kayıt Defteri ve Yapılandırma"},{"no":17,"ad":"PowerShell Remoting"},{"no":18,"ad":"Modüller ve Paket Yönetimi"},{"no":19,"ad":"Güvenlik: Yürütme İlkesi, İmzalama ve Şifreleme"},{"no":20,"ad":"JEA: Tam Yetki Vermeden Yönetim"},{"no":21,"ad":"Pester ile Test"},{"no":22,"ad":"Performans ve Optimizasyon"},{"no":23,"ad":"Bulut Yönetimi"},{"no":24,"ad":"Dizin Hizmeti ve Kullanıcı Yönetimi"},{"no":25,"ad":"Zamanlanmış Görevler ve Otomasyon"},{"no":26,"ad":"Hata Ayıklama"},{"no":27,"ad":"Kod Kalitesi ve Statik Analiz"},{"no":28,"ad":"Sık Sorulan Sorular ve Yanlış İnanışlar"},{"no":29,"ad":"Hızlı Başvuru"},{"no":30,"ad":"Kapanış Projesi: Uçtan Uca Otomasyon"},{"no":31,"ad":"Windows PowerShell 5.1 ve 7 Karşılaştırması"},{"no":32,"ad":"Klavye Kısayolları ve Günlük İpuçları"},{"no":33,"ad":"Alıştırmalar ve Çözümler"},{"no":34,"ad":"Windows Update ve Yazılım Dağıtımı"},{"no":35,"ad":"REST API ve Web Servisleri"},{"no":36,"ad":"Günlükleme, Denetim ve Uyumluluk"},{"no":37,"ad":"Darboğaz Analizi ve Ölçüm"},{"no":38,"ad":"Kod İncelemesi ve Yeniden Düzenleme"},{"no":39,"ad":"Kapanış: Son Sorular ve Terimler"}]},"python_ile_veri_bilimi":{"slug":"python_ile_veri_bilimi","ad":"Python ile Veri Bilimi","alt":"Ham Veriden Temiz Tabloya, Tablodan Karara","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"pandas, NumPy, görselleştirme, istatistik ve uçtan uca analiz.","aciklamaUzun":"Bu kitap, veri bilimini uçtan uca bir iş akışı olarak öğretir. Veri okuma ve temizleme, her projenin gerçek başlangıcı olarak ele alınır. NumPy dizileri ve pandas tabloları, günlük iş örnekleriyle anlatılır. Eksik veri, aykırı değer ve tip dönüşümü konuları ayrıntılı işlenir. Betimsel istatistik, veriyi tanımanın aracı olarak sunulur. Görselleştirme, mesaj odaklı grafik tasarımı ilkeleriyle birlikte verilir. Gruplama ve birleştirme işlemleri, gerçek tablolarla uygulanır. Zaman serisi ve dönemsel analiz, pratik örneklerle tanıtılır. Modelleme bölümü, veri biliminin makine öğrenmesine bağlandığı yeri gösterir. Her bölümde kod eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, öğrendiğinizi kendi verinizde denemenizi amaçlar. Kitap, veriyle çalışmaya yeni başlayan ve Python bilen okur için yazılmıştır. Anlatımda ezber değil, karar gerekçesi öne çıkarılır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=0rcxEgAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/python-ile-veri-bilimi-1","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Veri Bilimine Giriş"},{"no":2,"ad":"Python Ortamı ve Araçlar"},{"no":3,"ad":"NumPy ile Sayısal Veri"},{"no":4,"ad":"pandas: DataFrame"},{"no":5,"ad":"Veri Okuma ve Yazma"},{"no":6,"ad":"Veri Temizliği"},{"no":7,"ad":"Eksik ve Aykırı Değerler"},{"no":8,"ad":"Gruplama ve Özetleme"},{"no":9,"ad":"Birleştirme ve Yeniden Şekillendirme"},{"no":10,"ad":"Zaman Serileri"},{"no":11,"ad":"Keşifsel Veri Analizi"},{"no":12,"ad":"Matplotlib ile Görselleştirme"},{"no":13,"ad":"Seaborn ile Görselleştirme"},{"no":14,"ad":"İstatistiksel Temeller"},{"no":15,"ad":"Olasılık ve Dağılımlar"},{"no":16,"ad":"Hipotez Testleri"},{"no":17,"ad":"Korelasyon ve Regresyon"},{"no":18,"ad":"Özellik Mühendisliği"},{"no":19,"ad":"Analizden Rapor ve Otomasyon"},{"no":20,"ad":"Uçtan Uca Proje"}]},"veri_ambari_ve_veri_madenciligi":{"slug":"veri_ambari_ve_veri_madenciligi","ad":"Veri Ambarı ve Veri Madenciliği","alt":"Ham Veriden Karara Giden Hat","kategori":"Veri Bilimi ve Yapay Zeka","aciklama":"Veri ambarı mimarisi, ETL, boyut modelleme ve madencilik yöntemleri.","aciklamaUzun":"Bu kitap, veri ambarını bir depo değil, karar altyapısı olarak anlatır. Katmanlı mimari, ham veriden rapora uzanan akışla kurulur. ETL süreçleri, çıkarma, dönüştürme ve yükleme adımlarıyla ayrıntılı işlenir. Boyut modelleme, yıldız ve kar tanesi şemalarıyla açıklanır. Yavaş değişen boyutlar, gerçek iş senaryolarıyla verilir. Veri kalitesi, ölçüm ve denetim kurallarıyla ele alınır. Veri madenciliği, sınıflandırma ve kümeleme yöntemleriyle tanıtılır. Ölçüt seçimi ve sonuç yorumu, iş diline çevrilerek sunulur. Raporlama ve gösterge panoları, mesaj odaklı tasarımla işlenir. Her bölümde SQL ve kod örnekleri eksiksiz verilir. Bölüm sonu soruları, konuyu kendi verinizde denemenizi sağlar. Kitap, veriyle kurumsal düzeyde çalışan ve analitik altyapı kurmak isteyen okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=3RIuEAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/veri-ambar-ve-veri-madenciligi","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Veri Ambarına Giriş"},{"no":2,"ad":"Ambar Mimarisi ve Yaklaşımlar"},{"no":3,"ad":"Boyut Modelleme"},{"no":4,"ad":"Boyutlar ve Anahtarlar"},{"no":5,"ad":"Yavaş Değişen Boyutlar"},{"no":6,"ad":"Veri Çıkarma"},{"no":7,"ad":"Dönüştürme ve Yükleme"},{"no":8,"ad":"ETL/ELT Hatları"},{"no":9,"ad":"Veri Kalitesi"},{"no":10,"ad":"Başarım ve Sorgu Eniyileme"},{"no":11,"ad":"OLAP ve Küp Mantığı"},{"no":12,"ad":"İleri SQL ve Analitik Sorgular"},{"no":13,"ad":"Veri Madenciliğine Giriş"},{"no":14,"ad":"Birliktelik Kuralları ve Kümeleme"},{"no":15,"ad":"Sınıflandırma ve Regresyon"},{"no":16,"ad":"Değerlendirme ve Yorumlama"},{"no":17,"ad":"Proje: Ambar Kurulumu"},{"no":18,"ad":"Gerçek Zamanlı ve Akış"},{"no":19,"ad":"Yönetişim ve Veri Sözlüğü"},{"no":20,"ad":"Sürdürülebilir Ambar"}]},"veri_tabani_tasarimi":{"slug":"veri_tabani_tasarimi","ad":"Veri Tabanı Tasarımı","alt":"Modelden İndekse, Kısıttan Kurtarmaya","kategori":"Veri ve Sistem","aciklama":"İlişkisel model, normalleştirme, SQL, indeksleme ve işlem yönetimi.","aciklamaUzun":"Bu kitap, veritabanı tasarımını tablo oluşturmaktan çok modelleme kararı olarak öğretir. İlişkisel model, varlık ve ilişki kavramlarıyla kurulur. Normalleştirme, tekrar ve tutarsızlığı azaltmanın aracı olarak adım adım anlatılır. Birincil ve yabancı anahtarlar, bütünlük kurallarıyla birlikte işlenir. SQL, sorgu yazmanın mantığı üzerinden öğretilir. Birleştirmeler, gerçek tablolarla ve artan zorlukta verilir. İndeksleme, sorgu planı okuma ile birlikte ele alınır. İşlem yönetimi, eşzamanlılık ve kilit konularıyla açıklanır. Yedekleme ve kurtarma, veri kaybını önlemenin parçası olarak sunulur. Her bölümde SQL örnekleri eksiksiz verilir ve çıktı yorumlanır. Bölüm sonu soruları, tasarım kararını gerekçelendirmenizi ister. Kitap, veritabanı kuracak ve yönetecek okur için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=2xIuEAAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Veri Tabanına Giriş"},{"no":2,"ad":"Varlık–İlişki Modelleme"},{"no":3,"ad":"Anahtarlar ve Kısıtlar"},{"no":4,"ad":"Normalleştirme"},{"no":5,"ad":"İşlemler ve ACID"},{"no":6,"ad":"İndeksleme"},{"no":7,"ad":"Sorgu Eniyileme"},{"no":8,"ad":"Görünüm, Bölümleme ve Kümeleme"},{"no":9,"ad":"Kurtarma ve Yedekleme"},{"no":10,"ad":"Güvenlik ve Yetkilendirme"},{"no":11,"ad":"Eşzamanlılık ve Kilitler"},{"no":12,"ad":"Dağıtık Veritabanları ve Çoğaltma"},{"no":13,"ad":"Şema Göçü ve Sürümleme"},{"no":14,"ad":"NoSQL ve Model Seçimi"},{"no":15,"ad":"Başarım ve İzleme"},{"no":16,"ad":"Test ve Kalite"},{"no":17,"ad":"Proje: Kütüphane Veritabanı"},{"no":18,"ad":"Analitik ve Yeni Yaklaşımlar"},{"no":19,"ad":"Sürdürülebilirlik ve Dokümantasyon"},{"no":20,"ad":"Veritabanı Seçimi ve Kapanış"}]},"yazilimcilar_icin_ingilizce":{"slug":"yazilimcilar_icin_ingilizce","ad":"Yazılımcılar için İngilizce","alt":"Hata Mesajından Ekip İletişimine","kategori":"Matematik ve Dil","aciklama":"Günlük yazılım sözcükleri, Git/GitHub/GitLab ve IDE terimleri, jargon, hata mesajları: 733 terimlik İngilizce–Türkçe sözlük ve yazılı iletişim kalıpları.","aciklamaUzun":"Bu kitap, yazılımda gereken İngilizceyi günlük işin içinden öğretir. Hata mesajı okumak, ilk ve en çok işe yarayan beceri olarak ele alınır. Doküman okuma, sürüm notu ve API başvurusu üzerinden anlatılır. Kod ve yorum dili, adlandırma kurallarıyla birlikte işlenir. Commit, pull request ve kod incelemesi kalıpları örnekleriyle verilir. Git, GitHub ve GitLab terimleri ayrı tablolarda toplanmıştır. Visual Studio ve IDE terimleri, günlük kullanılan komutlarla birlikte açıklanır. Toplantı, e-posta ve mülakat dili, kalıp cümlelerle öğretilir. Telaffuz ve dinleme, kısa ve uygulanabilir alıştırmalarla desteklenir. Sözlük bölümünde yüzlerce terim İngilizce–Türkçe karşılıklarıyla verilir. Her bölümde örnek metin ve tablo bulunur. Bölüm sonu soruları, kalıbı kendi cümlenizde kullanmanızı ister. Kitap, teknik İngilizcesini güçlendirmek isteyen yazılımcı ve öğrenciler için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=3LcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Neden İngilizce?"},{"no":2,"ad":"Teknik Sözcük Dağarcığı"},{"no":3,"ad":"Hata Mesajlarını Okumak"},{"no":4,"ad":"Dokümantasyon Okuma"},{"no":5,"ad":"Kod ve Yorum Dili"},{"no":6,"ad":"Değişken ve Fonksiyon Adlandırma"},{"no":7,"ad":"Commit Mesajları"},{"no":8,"ad":"Pull Request ve Kod İncelemesi"},{"no":9,"ad":"Hata Raporu Yazmak"},{"no":10,"ad":"Toplantı ve Günlük Akış"},{"no":11,"ad":"E-posta ve Mesajlaşma"},{"no":12,"ad":"Mülakat İngilizcesi"},{"no":13,"ad":"Teknik Sunum"},{"no":14,"ad":"Sesli İletişim ve Telaffuz"},{"no":15,"ad":"Dinleme: Video ve Podcast"},{"no":16,"ad":"Akademik Makale Okuma"},{"no":17,"ad":"RFC ve Standart Okuma"},{"no":18,"ad":"Forum ve GitHub Tartışması"},{"no":19,"ad":"Kültürlerarası İletişim"},{"no":20,"ad":"Proje: Teknik İngilizce Portföyü"}]},"yazilimcilar_icin_matematik":{"slug":"yazilimcilar_icin_matematik","ad":"Yazılımcılar için Matematik","alt":"Sezgiden Modele, Modelden Kanıta","kategori":"Matematik ve Dil","aciklama":"Kümeler, mantık, sayı sistemleri, cebir, olasılık ve algoritma matematiği.","aciklamaUzun":"Bu kitap, matematiği sınav konusu olmaktan çıkarıp yazılım kararına bağlar. Kümeler ve fonksiyonlar, veri gruplamanın dili olarak anlatılır. Mantık, koşul yazmanın kurallarını kurar. Sayı sistemleri ve bit işlemleri, taşma ve yuvarlama hatalarını açıklar. Boolean cebiri, koşul sadeleştirmenin aracı olarak işlenir. Modüler aritmetik, döngüsel sayma ve hash mantığını kurar. Kombinatorik ve olasılık, test kapsamı ve risk hesabıyla bağlanır. İstatistik, ölçüm yanılgılarını göstermek için kullanılır. Lineer cebir, vektör ve matris işlemleriyle sunulur. Türev ve integral, en iyileme ve birikim konularıyla ele alınır. Grafikler, ağaçlar ve karmaşıklık, algoritma seçiminin temeli olarak verilir. Her bölümde elle hesap ve kod birlikte yer alır. Kitap, matematiği iş için tazelemek isteyen yazılımcıya hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=6LcxEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Matematiğe Giriş"},{"no":2,"ad":"Kümeler ve Fonksiyonlar"},{"no":3,"ad":"Mantık"},{"no":4,"ad":"Sayı Sistemleri"},{"no":5,"ad":"Boolean Cebiri"},{"no":6,"ad":"Modüler Aritmetik"},{"no":7,"ad":"Kombinatorik"},{"no":8,"ad":"Olasılık"},{"no":9,"ad":"İstatistik"},{"no":10,"ad":"Diziler ve Seriler"},{"no":11,"ad":"Lineer Cebir: Vektörler"},{"no":12,"ad":"Matrisler"},{"no":13,"ad":"Türev"},{"no":14,"ad":"İntegral"},{"no":15,"ad":"Graf Teorisi"},{"no":16,"ad":"Ağaçlar ve Yollar"},{"no":17,"ad":"Algoritma Karmaşıklığı"},{"no":18,"ad":"Sayı Teorisi ve Kriptografi"},{"no":19,"ad":"Optimizasyon"},{"no":20,"ad":"Proje: Matematiksel Modelleme"}]},"web_tasarimi_ve_kodlama":{"slug":"web_tasarimi_ve_kodlama","ad":"Web Tasarımı ve Kodlama","alt":"","kategori":"Web Geliştirme","aciklama":"HTML, CSS, JavaScript, responsive tasarım ve yayına alma.","aciklamaUzun":"Bu kitap, bir HTML dosyasından başlayıp yayına hazır siteye uzanan tek bir hat kurar. Yapı, görünüm ve davranış katmanları ayrı ayrı ama birbirine bağlı biçimde öğretilir. Semantik işaretleme, erişilebilirliğin temeli olarak anlatılır. CSS'te kutu modeli, düzen ve duyarlılık adım adım işlenir. Flexbox ve Grid, gerçek sayfa iskeletleri üzerinden verilir. Tipografi ve renk, okunurluk ve kontrast ölçütleriyle ele alınır. Erişilebilirlik, ayrı bir bölüm olarak değil her konunun parçası olarak işlenir. JavaScript, DOM ve olay yönetimiyle tanıtılır. Form doğrulama, fetch ve bileşen düşüncesi uygulamalı örneklerle verilir. Başarım, ölçüm ve iyileştirme sırasıyla anlatılır. Her bölümde kod eksiksiz verilir ve kararlar gerekçelendirilir. Bölüm sonu soruları, konuyu kendi projenizde uygulamanızı sağlar. Kitap, web'e sistemli girmek isteyen herkes için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=DcVvEAAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Web'e Giriş"},{"no":2,"ad":"HTML Temelleri"},{"no":3,"ad":"Semantik HTML ve Formlar"},{"no":4,"ad":"CSS Temelleri"},{"no":5,"ad":"Kutu Modeli ve Yerleşim"},{"no":6,"ad":"Flexbox ve Grid"},{"no":7,"ad":"Duyarlı Tasarım"},{"no":8,"ad":"Tipografi ve Renk"},{"no":9,"ad":"Görsel ve Medya"},{"no":10,"ad":"Erişilebilirlik"},{"no":11,"ad":"JavaScript Temelleri"},{"no":12,"ad":"DOM ve Olaylar"},{"no":13,"ad":"Form Doğrulama ve Veri"},{"no":14,"ad":"Fetch ve API"},{"no":15,"ad":"Bileşen Düşüncesi"},{"no":16,"ad":"CSS Değişkenleri ve Tema"},{"no":17,"ad":"Animasyon ve Geçiş"},{"no":18,"ad":"Başarım ve Optimizasyon"},{"no":19,"ad":"Yayınlama ve Bakım"},{"no":20,"ad":"Proje: Kişisel Site"}]},"php_ve_mysql_ile_web_gelistirme":{"slug":"php_ve_mysql_ile_web_gelistirme","ad":"PHP & MySQL ile Web Geliştirme","alt":"Sunucudan Veriye, Veriden Güvenli Uygulamaya","kategori":"Web Geliştirme","aciklama":"PHP ve MySQL ile güvenli, katmanlı web uygulaması geliştirme.","aciklamaUzun":"Bu kitap, sunucu tarafını dil ve veritabanı birlikte öğreterek kurar. PHP'nin çalışma modeli, istek ve yanıt döngüsü üzerinden anlatılır. Türler, fonksiyonlar ve metin işlemleri günlük örneklerle verilir. Form verisi, doğrulama ve kaçırma birlikte ele alınır. Oturum ve çerezler, durum yönetiminin araçları olarak işlenir. MySQL şeması, tür seçimi ve ilişkilerle kurulur. SQL sorguları, filtre ve birleştirme örnekleriyle öğretilir. PDO ile hazır sorgular, enjeksiyonu kökten engelleyen yaklaşım olarak anlatılır. CRUD uygulaması, adım adım tamamlanan bir projede birleştirilir. Kimlik doğrulama ve yetkilendirme, güvenlik gözetilerek işlenir. Hata yönetimi ve günlük, canlı ortamın parçası olarak sunulur. Her bölümde kod eksiksiz verilir. Kitap, sunucu tarafına yeni giren ve güvenli uygulama kurmak isteyen okuru hedefler.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=OqHPEQAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/php-mysql-ile-web-programlama","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"PHP'ye Giriş"},{"no":2,"ad":"Değişkenler ve Veri Türleri"},{"no":3,"ad":"Karar ve Döngüler"},{"no":4,"ad":"Fonksiyonlar"},{"no":5,"ad":"Metin ve Dizi İşlevleri"},{"no":6,"ad":"Form Verisi ve Süper Küreseller"},{"no":7,"ad":"Oturum ve Çerezler"},{"no":8,"ad":"Dosya İşlemleri"},{"no":9,"ad":"MySQL'e Giriş"},{"no":10,"ad":"SQL Sorguları"},{"no":11,"ad":"PDO ile Veritabanı"},{"no":12,"ad":"CRUD Uygulaması"},{"no":13,"ad":"SQL Enjeksiyonu ve Güvenli Sorgu"},{"no":14,"ad":"Kimlik Doğrulama"},{"no":15,"ad":"Yetkilendirme ve Roller"},{"no":16,"ad":"Şablonlama ve Yapı"},{"no":17,"ad":"Hata Yönetimi ve Günlük"},{"no":18,"ad":"Test ve Kalite"},{"no":19,"ad":"Yayınlama ve Bakım"},{"no":20,"ad":"Proje: Blog Uygulaması"}]},"grafik_tasarimi":{"slug":"grafik_tasarimi","ad":"Grafik Tasarımı","alt":"Algıdan Biçime, Biçimden Markaya","kategori":"Ofis ve Tasarım","aciklama":"Renk, tipografi, kompozisyon, vektör ve piksel tabanlı tasarım araçları.","aciklamaUzun":"Bu kitap, tasarımı zevk tartışmasından çıkarıp gerekçeli karara bağlar. Algı ve görsel dil, insanın nasıl baktığı üzerinden anlatılır. Renk teorisi, palet kurma ve kontrast ölçümüyle birlikte verilir. Tipografi, ölçek ve okunurluk ölçütleriyle işlenir. Düzen ve ızgara, sayfa iskeletinin temeli olarak kurulur. Hiyerarşi ve kompozisyon, bakışın yönlendirilmesiyle açıklanır. Vektör ve piksel ayrımı, dosya biçimi kararlarını belirler. Marka kimliği ve logo, stratejiden biçime giden yolla anlatılır. Ambalaj, afiş ve editoryal tasarım kendi bölümlerinde işlenir. Arayüz tasarımı, durumlar ve erişilebilirlik gözetilerek verilir. Baskı öncesi hazırlık, taşma payı ve renk ayrımıyla tamamlanır. Her bölümde örnek ve karar tablosu bulunur. Kitap, tasarıma sistemli girmek isteyen herkes için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=Y8f0EAAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/coreldraw-ile-grafik-tasarm","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Tasarıma Giriş"},{"no":2,"ad":"Görsel Dil ve Algı"},{"no":3,"ad":"Renk Teorisi"},{"no":4,"ad":"Tipografi"},{"no":5,"ad":"Düzen ve Izgara"},{"no":6,"ad":"Hiyerarşi ve Kontrast"},{"no":7,"ad":"Kompozisyon"},{"no":8,"ad":"Vektör ve Piksel"},{"no":9,"ad":"Görsel Üretimi ve Fotoğraf"},{"no":10,"ad":"Marka Kimliği"},{"no":11,"ad":"Logo Tasarımı"},{"no":12,"ad":"Kurumsal Kimlik Kılavuzu"},{"no":13,"ad":"Ambalaj Tasarımı"},{"no":14,"ad":"Afiş ve Editoryal Tasarım"},{"no":15,"ad":"Web ve Arayüz Tasarımı"},{"no":16,"ad":"Hareket ve Video Grafik"},{"no":17,"ad":"Baskı Öncesi ve Baskı"},{"no":18,"ad":"Tasarım Dosyaları ve İş Akışı"},{"no":19,"ad":"Portföy ve Müşteri İlişkisi"},{"no":20,"ad":"Proje: Marka Kılavuzu"}]},"windows_11_kullanimi":{"slug":"windows_11_kullanimi","ad":"Windows 11 Kullanımı","alt":"","kategori":"İşletim Sistemleri","aciklama":"Masaüstü, ayarlar, dosya yönetimi ve bakım: günlük kullanımın tamamı.","aciklamaUzun":"Bu kitap, Windows 11'i günlük kullanımın tamamı üzerinden öğretir. Masaüstü, görev çubuğu ve pencere yönetimi temel alışkanlıklarla başlar. Dosya ve klasör düzeni, kaybolmayan bir yapı kurmak için anlatılır. Ayarlar ve kişiselleştirme, gereksiz seçenekten arındırılarak verilir. Arama ve kısayollar, günlük zamandan tasarruf ettirecek biçimde işlenir. Hesaplar ve güvenlik, yerel ve bulut hesap ayrımıyla ele alınır. Güncellemeler ve BitLocker, veri korumanın iki ayağı olarak sunulur. Sistem araçları ve sorun giderme, adım adım yöntemlerle verilir. Ağ ve paylaşım, ev ve ofis senaryolarıyla anlatılır. Uygulama kurulumu ve kaldırma, kalıntı temizliğiyle birlikte işlenir. Yedekleme ve onarım, veri kaybını önleyen alışkanlıklar olarak verilir. Kitap, bilgisayarını düzenli ve güvenli kullanmak isteyen herkes için hazırlanmıştır.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=jEoyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Windows 11'e Giriş"},{"no":2,"ad":"Dosya ve Klasör Yönetimi"},{"no":3,"ad":"Ayarlar ve Kişiselleştirme"},{"no":4,"ad":"Masaüstü ve Pencere Yönetimi"},{"no":5,"ad":"Arama, Kısayollar ve Bildirimler"},{"no":6,"ad":"Hesaplar ve Güvenlik"},{"no":7,"ad":"Güncellemeler, Güvenlik ve Yedekleme"},{"no":8,"ad":"Sistem Araçları ve Sorun Giderme"},{"no":9,"ad":"Ağ ve İnternet"},{"no":10,"ad":"Uygulama Kurulumu ve Kaldırma"},{"no":11,"ad":"Donanım, Sürücüler ve Bakım"},{"no":12,"ad":"Yazılım Araçları ve Üretkenlik"},{"no":13,"ad":"Disk ve Depolama Yönetimi"},{"no":14,"ad":"Ağ Güvenliği ve Paylaşım"},{"no":15,"ad":"Kimlik, Oturum ve Gizlilik"},{"no":16,"ad":"Erişilebilirlik"},{"no":17,"ad":"Dosya Organizasyonu ve Arşiv"},{"no":18,"ad":"Başarım, Bakım ve Onarım"},{"no":19,"ad":"Paylaşım, İzinler ve Çok Kullanıcı"},{"no":20,"ad":"Kurulum, Geçiş ve Teslim"}]},"yazilim_testi":{"slug":"yazilim_testi","ad":"Yazılım Testi","alt":"","kategori":"Yazılım Mühendisliği","aciklama":"Test türleri, otomasyon, hata yönetimi ve kalite güvencesi.","aciklamaUzun":"Bu kitap, testi kalite kapısı olmaktan çıkarıp günlük mühendislik pratiğine yerleştirir. Testin ilkeleri ve maliyeti, neden test ettiğimiz sorusuyla başlar. Test seviyeleri, birimden kabul testine uzanan hiyerarşiyle anlatılır. Kara kutu ve beyaz kutu teknikleri, girdi seçimi ve kapsam ölçümüyle verilir. Sınır değer, karar tablosu ve durum geçişi teknikleri uygulamalı işlenir. Senaryo ve kullanım durumu testi, gerçek akışlarla kurulur. Birim testi ve test çiftleri, kod örnekleriyle anlatılır. Entegrasyon ve sözleşme testi, servisler arası ilişkiyi gösterir. Otomasyon, kırılgan test ve katman seçimi birlikte ele alınır. Hata yönetimi ve regresyon, süreç içinde konumlandırılır. Başarım, güvenlik ve erişilebilirlik testleri ayrı bölümlerde verilir. Kitap, testi kendi işine yerleştirmek isteyen geliştirici ve test uzmanına hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=gkoyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Teste Giriş"},{"no":2,"ad":"Test Türleri ve Seviyeleri"},{"no":3,"ad":"Test Stratejisi ve Piramit"},{"no":4,"ad":"Kara Kutu Testi ve Girdi Seçimi"},{"no":5,"ad":"Beyaz Kutu Testi ve Kapsam"},{"no":6,"ad":"Sınır Değer, Karar Tablosu ve Durum Geçişi"},{"no":7,"ad":"Senaryo ve Kullanım Durumu Testi"},{"no":8,"ad":"Birim Testi ve Test Çiftleri"},{"no":9,"ad":"Entegrasyon Testi"},{"no":10,"ad":"Test Otomasyonu"},{"no":11,"ad":"Hata Yönetimi"},{"no":12,"ad":"Regresyon ve Kapsam Ölçümü"},{"no":13,"ad":"Başarım, Güvenlik ve Erişilebilirlik"},{"no":14,"ad":"Test Verisi ve Ortam"},{"no":15,"ad":"Keşif Testi ve Hata Tahmini"},{"no":16,"ad":"Sürekli Test ve CI"},{"no":17,"ad":"Test Organizasyonu ve Metrikler"},{"no":18,"ad":"Proje: Test Stratejisi ve Kaçan Hata"},{"no":19,"ad":"Uygulamalı Test Atölyesi"},{"no":20,"ad":"Test Kültürü ve Kapanış"}]},"siber_guvenlik":{"slug":"siber_guvenlik","ad":"Siber Güvenlik","alt":"","kategori":"Güvenlik","aciklama":"Tehdit modeli, ağ güvenliği, kimlik ve olay müdahalesi.","aciklamaUzun":"Bu kitap, güvenliği ürün değil süreç olarak anlatır. Neyi koruduğumuz sorusu, varlık ve değer üzerinden yanıtlanır. Tehdit modeli, saldırganın gözünden bakmayı öğretir. Sosyal mühendislik ve kimlik avı, zincirin her halkası ayrı ele alınarak işlenir. Kötü amaçlı yazılım ve fidye, ilk saat adımlarıyla birlikte verilir. Kimlik ve erişim yönetimi, en az yetki ilkesiyle kurulur. Ağ segmentasyonu ve güvenlik duvarı, kural yazma mantığıyla anlatılır. Risk yönetimi, puanlama ve iş diline çevirme ile tamamlanır. Günlükleme ve tespit, alarm tasarımıyla birlikte işlenir. Olay müdahalesi, kanıt bütünlüğü gözetilerek anlatılır. Bulut güvenliği ve uyum, sorumluluk paylaşımıyla verilir. Her bölümde kontrol listesi ve gerçek senaryo bulunur. Kitap, güvenliği teknik ve yönetsel boyutuyla öğrenmek isteyen okura hitap eder.","bolum":20,"ucretsiz":2,"yuzde":10,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=ikoyEgAAQBAJ","kobo":"","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"Siber Güvenliğe Giriş"},{"no":2,"ad":"Sosyal Mühendislik ve Kimlik Avı"},{"no":3,"ad":"Kötü Amaçlı Yazılım ve Fidye"},{"no":4,"ad":"Kimlik ve Erişim Yönetimi"},{"no":5,"ad":"Ağ Güvenliği ve Segmentasyon"},{"no":6,"ad":"Risk Yönetimi ve Varlık Envanteri"},{"no":7,"ad":"Parola, MFA ve Kimlik Saldırıları"},{"no":8,"ad":"Uygulama Güvenliği"},{"no":9,"ad":"İzleme, Günlük ve Tespit"},{"no":10,"ad":"Olay Müdahalesi"},{"no":11,"ad":"Bulut Güvenliği"},{"no":12,"ad":"Günlük Hayatta Güvenlik"},{"no":13,"ad":"Web Uygulama Güvenliği ve Test"},{"no":14,"ad":"Tehdit Avcılığı ve MITRE"},{"no":15,"ad":"Uyum, Politika ve Çerçeveler"},{"no":16,"ad":"Farkındalık ve Eğitim"},{"no":17,"ad":"Sızma Testi ve Doğrulama"},{"no":18,"ad":"Güvenlik Projesi ve Yol Haritası"},{"no":19,"ad":"Yasal Çerçeve ve Veri Koruma"},{"no":20,"ad":"Güvenlik Kültürü ve Kapanış"}]},"bilgisayar_kullanimi":{"slug":"bilgisayar_kullanimi","ad":"Bilgisayar Kullanımı","alt":"Temel Kavramlardan Günlük Kullanıma","kategori":"Veri ve Sistem","aciklama":"Donanım, işletim sistemi, ofis yazılımları ve internet kullanımı.","aciklamaUzun":"Bu kitap, bilgisayarı günlük iş aracı olarak kullanmayı sıfırdan öğretir. Donanım birimleri, görevleriyle birlikte tanıtılır. İşletim sistemi, masaüstü ve dosya düzeni üzerinden anlatılır. Dosya ve klasör işlemleri, düzenli çalışma alışkanlığı kazandıracak biçimde verilir. Kelime işlemci, hesap tablosu ve sunum programları temel düzeyde işlenir. İnternet kullanımı, güvenli gezinme kurallarıyla birlikte ele alınır. Elektronik posta ve dosya paylaşımı, günlük iş örnekleriyle anlatılır. Yazıcı ve çevre birimleri, kurulum ve sorun giderme adımlarıyla tanıtılır. Güvenlik ve yedekleme, veri kaybını önlemenin iki ayağı olarak sunulur. Her bölümde ekran adımları sırayla yazılmıştır. Bölüm sonu soruları, öğrendiğinizi kendi bilgisayarınızda uygulamanızı amaçlar. Kitap, bilgisayarla ilk kez sistemli çalışan okur için hazırlanmıştır.","bolum":5,"ucretsiz":1,"yuzde":20,"dil":"Türkçe","kapak":"gorseller/kapak.jpg","magaza":{"google":"https://play.google.com/store/books/details?id=l-WTDwAAQBAJ","kobo":"https://www.kobo.com/tr/tr/ebook/bilgisayar-sletmenligi","apple":""},"satisVar":true,"icindekiler":[{"no":1,"ad":"TEMEL BİLGİSAYAR"},{"no":2,"ad":"MİCROSOFT WİNDOWS XP"},{"no":3,"ad":"MİCROSOFT WORD 2003"},{"no":4,"ad":"MICROSOFT EXCEL 2003"},{"no":5,"ad":"MİCROSOFT POWERPOİNT 2003"}]}};
(function () {
  "use strict";
  var K = window.__SN_KITAPLAR || {};
  var P = location.pathname.split("/").filter(Boolean);
  var slug = null;
  for (var i = 0; i < P.length; i += 1) {
    if (Object.prototype.hasOwnProperty.call(K, P[i])) { slug = P[i]; break; }
  }
  if (!slug) { return; }
  var kitap = K[slug];
  var magaza = kitap.magaza || {};
  var satis = !!kitap.satisVar;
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

  var MAGAZA_ADI = { google: "Google Play Kitap", kobo: "Kobo", apple: "Apple Books" };
  var MAGAZA_SIRASI = ["google", "kobo", "apple"];
  var satin = "";
  for (var mi = 0; mi < MAGAZA_SIRASI.length; mi += 1) {
    var mk = MAGAZA_SIRASI[mi];
    if (magaza[mk] && String(magaza[mk]).trim()) { satin = String(magaza[mk]).trim(); break; }
  }

  function magazaVar(anahtar) {
    return !!(magaza[anahtar] && String(magaza[anahtar]).trim());
  }

  function satinDugme(ekSinif) {
    if (satis && satin) {
      return '<a class="buton buton--birincil' + (ekSinif || "") + '" href="' + satin +
        '" target="_blank" rel="noopener noreferrer">Kitabı Satın Al</a>';
    }
    return '<span class="satin-yok" role="note">Satın alma bağlantısı henüz eklenmedi</span>';
  }

  function stilEkle() {
    if (document.getElementById("sn-erisim-stil")) { return; }
    var s = document.createElement("style");
    s.id = "sn-erisim-stil";
    s.textContent = [
      ".onizleme-serit{display:flex;gap:1rem;align-items:center;justify-content:space-between;flex-wrap:wrap;background:var(--renk-vurgu-acik,#eef4ff);border:1px solid color-mix(in srgb,var(--renk-vurgu,#2f6fed) 24%,transparent);border-radius:12px;padding:.85rem 1.05rem;margin:0 0 1.5rem;font-size:.9rem;line-height:1.5}",
      ".onizleme-serit strong{color:var(--renk-vurgu-koyu,#1d4ed8)}",
      ".onizleme-serit .buton{white-space:nowrap}",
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
      ".kilitli{opacity:.55}",
      ".kilitli-ad{display:block;padding:.6rem .2rem;font-weight:600}",
      ".kilitli .kilit-not{font-size:.78rem;color:var(--renk-metin-soluk,#5b6472);margin-left:.4rem}",
      ".satin-yok{display:inline-block;font-size:.86rem;color:var(--renk-metin-soluk,#5b6472);background:var(--renk-yuzey-2,#f3f5f9);border:1px dashed var(--renk-cizgi,#dfe3ea);border-radius:8px;padding:.55rem .85rem}",
      ".kapak-sutun .magaza-grubu{display:flex;flex-direction:column;gap:.45rem;margin-top:.8rem}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function seritEkle(main) {
    if (!main || document.querySelector(".onizleme-serit")) { return; }
    var d = document.createElement("div");
    d.className = "onizleme-serit";
    d.innerHTML = '<div><strong>Ücretsiz önizleme:</strong> İlk ' + kitap.ucretsiz +
      " bölüm (" + kitap.yuzde + "%) açıktır. Kitabın geri kalan " +
      (kitap.bolum - kitap.ucretsiz) + " bölümü satın alma sonrası açılır.</div>" +
      satinDugme(" buton--kucuk");
    main.insertBefore(d, main.firstChild);
  }

  function kilitle(a) {
    if (!a || a.getAttribute("data-kilit-islenmis") === "1") { return; }
    a.setAttribute("data-kilit-islenmis", "1");
    a.classList.add("kilitli-baglanti");
    a.setAttribute("href", "#");
    a.setAttribute("aria-disabled", "true");
    a.setAttribute("title", "Bu bölümü okumak için kitabı satın alın");
    if (!a.querySelector(".kilit-rozet")) {
      var r = document.createElement("span");
      r.className = "kilit-rozet";
      r.setAttribute("aria-hidden", "true");
      r.textContent = "🔒";
      a.appendChild(r);
    }
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (satin) { window.open(satin, "_blank", "noopener"); }
    });
  }

  function kilitleriUygula() {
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
        a.setAttribute("href", satin || "#");
        a.removeAttribute("aria-disabled");
        a.removeAttribute("title");
        a.innerHTML = "<span>Devamını oku</span><strong>Kitabı satın al →</strong>";
      });
    }
  }

  function kilitSayfasi() {
    var main = document.querySelector("main.icerik") || document.querySelector("main");
    if (!main) { return; }
    var toc = kitap.icindekiler || [];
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
    main.innerHTML = '<div class="onizleme-kilit-kutu"><p class="bolum-baslik__ust">Önizleme dışı</p>' +
      "<h1>" + kitap.ad + "</h1><p>Bu bölüm ücretsiz önizleme kapsamında değildir. Kitabın tamamını satın alarak okumaya devam edebilirsiniz.</p>" +
      '<p>' + satinDugme("") +
      ' <a class="buton" href="../index.html">Kitap ana sayfası</a></p>' + liste + "</div>";
    seritEkle(main);
  }

  function magazaGrubuDoldur() {
    var grup = document.getElementById("magaza-grubu");
    if (!grup) { return; }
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

  document.addEventListener("DOMContentLoaded", function () {
    stilEkle();

    if (dosya === "index.html" || dosya === "") {
      var grup = document.querySelector(".buton-grubu");
      if (grup) {
        Array.prototype.forEach.call(grup.querySelectorAll("a"), function (a) {
          if ((a.textContent || "").trim().indexOf("Okumaya") === 0) {
            a.setAttribute("href", onizleme);
          }
        });
        var eski = grup.querySelector("[data-satin-al]");
        if (!satis && eski) {
          eski.remove();
        }
        if (satis && satin && !grup.querySelector("[data-satin-al]")) {
          var b = document.createElement("a");
          b.className = "buton";
          b.setAttribute("data-satin-al", "1");
          b.href = satin;
          b.target = "_blank";
          b.rel = "noopener noreferrer";
          b.textContent = "Kitabı Satın Al";
          grup.appendChild(b);
        }
        if (!satis && !document.querySelector(".onizleme-not")) {
          var y = document.createElement("p");
          y.className = "onizleme-not";
          y.innerHTML = "<strong>Ücretsiz önizleme:</strong> İlk " + kitap.ucretsiz +
            " bölüm (" + kitap.yuzde + "%) açıktır. <strong>Satın alma bağlantısı henüz eklenmedi.</strong>";
          grup.insertAdjacentElement("afterend", y);
        }
        if (satis && !document.querySelector(".onizleme-not")) {
          var n = document.createElement("p");
          n.className = "onizleme-not";
          n.innerHTML = "<strong>Ücretsiz önizleme:</strong> İlk " + kitap.ucretsiz +
            " bölüm (" + kitap.yuzde + "%) açıktır. Kitabın tamamı için satın alın.";
          grup.insertAdjacentElement("afterend", n);
        }
      }
      magazaGrubuDoldur();
      return;
    }

    if (dosya === "icindekiler.html") {
      var main = document.querySelector("main.icerik") || document.querySelector("main");
      seritEkle(main);
      kilitleriUygula();
      return;
    }

    var bm = dosya.match(/^bolum_(\d+)\.html$/);
    if (bm) {
      var no = Number(bm[1]);
      if (no > kitap.ucretsiz) { kilitSayfasi(); return; }
      var m2 = document.querySelector("main.icerik") || document.querySelector("main");
      seritEkle(m2);
      kilitleriUygula();
      if (no === kitap.ucretsiz) {
        var makale = m2.querySelector("article") || m2;
        var son = document.createElement("div");
        son.className = "onizleme-son";
        son.innerHTML = "<h2>Önizleme burada bitiyor</h2><p>Kitabın geri kalan " +
          (kitap.bolum - kitap.ucretsiz) + " bölümünü okumak için satın alın.</p>" +
          satinDugme("");
        makale.appendChild(son);
      }
    }
  });
})();
