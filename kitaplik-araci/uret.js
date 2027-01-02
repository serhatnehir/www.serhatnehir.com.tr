/* Kitaplık kopyalama + önizleme/satın alma üretimi */
const fs = require("fs");
const path = require("path");
const childProcess = require("child_process");

// Kaynak klasörün yeri değişebiliyor; ilk bulunan kullanılır.
const SRC_ADAYLAR = [
  "C:/dev/Kitaplarim",
  "C:/dev/kitaplarim",
  "C:/dev/book/kitaplik",
  "C:/book/kitaplik"
];
const SRC = SRC_ADAYLAR.find((y) => fs.existsSync(path.join(y, "ortak", "kitaplar.json"))) || SRC_ADAYLAR[0];
const SITE = "C:/dev/www.serhatnehir.com.tr";
const DEST = path.join(SITE, "kitaplik");

const kitaplar = JSON.parse(fs.readFileSync(path.join(SRC, "ortak", "kitaplar.json"), "utf8")).kitaplar;
const magazaDosya = JSON.parse(fs.readFileSync(path.join(SRC, "ortak", "magaza.json"), "utf8"));
// Uygulama içi satın alma fiyatları (KDV dahil, TL) — kaynak: kitaplik-araci/fiyatlar.json
const fiyatDosya = (() => {
  try {
    return JSON.parse(fs.readFileSync(path.join(SITE, "kitaplik-araci", "fiyatlar.json"), "utf8"));
  } catch (e) {
    return { paraBirimi: "TRY", kdvDahil: true, kitaplar: {}, tumKitaplar: { fiyat: 5999.99 } };
  }
})();
const FIYATLAR = fiyatDosya.kitaplar || {};
// İngilizce baskıların mağaza bağlantıları (kaynak: ortak/magaza-en.json).
const magazaEnDosya = (() => {
  try {
    return JSON.parse(fs.readFileSync(path.join(SRC, "ortak", "magaza-en.json"), "utf8"));
  } catch (e) {
    return {};
  }
})();

// ---------------- İngilizce kitaplar ----------------
// Kaynakta en/<slug>/ altında her kitabın İngilizce baskısı bulunur.
// Ad, kategori ve bölüm bilgisi en/index.html kartlarından okunur.
function enKitaplarOku() {
  const harita = {};
  const dosya = path.join(SRC, "en", "index.html");
  if (!fs.existsSync(dosya)) return harita;
  const h = fs.readFileSync(dosya, "utf8");
  const re = /<a class="kitap-kart"([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(h))) {
    const blok = m[1];
    const oz = function (ad) {
      const x = blok.match(new RegExp("\\b" + ad + '="([^"]*)"'));
      return x ? varlikCoz(x[1]) : "";
    };
    const slug = oz("data-slug");
    if (!slug) continue;
    const kisa = (blok.match(/<p class="kart-aciklama">([\s\S]*?)<\/p>/) || [])[1] || "";
    harita[slug] = {
      slug,
      ad: oz("data-kitap"),
      kategori: oz("data-kategori"),
      alt: oz("data-altbaslik"),
      aciklama: oz("data-aciklama"),
      aciklamaKisa: etiketTemizle(kisa),
      bolum: Number(oz("data-bolum")) || 0
    };
  }
  return harita;
}
const enKitaplar = enKitaplarOku();

// Ana index.html'deki bilinen mağaza bağlantıları
const magazaEk = {
  programlamaya_giris_algoritmalar: {
    google: "https://play.google.com/store/books/details?id=C9mTDwAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/programlamaya-giris-algoritmalar-ve-aks-semalar"
  },
  algoritmalar_ve_programlama: {
    google: "https://play.google.com/store/books/details?id=MaDPEQAAQBAJ"
  },
  delphi_ile_programlama: {
    google: "https://play.google.com/store/books/details?id=DdmTDwAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/borland-delphi-ile-programlama"
  },
  visual_basic_ile_programlama: {
    google: "https://play.google.com/store/books/details?id=U9mTDwAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/microsoft-visual-basic-ile-programlama"
  },
  grafik_tasarimi: {
    google: "https://play.google.com/store/books/details?id=Y8f0EAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/coreldraw-ile-grafik-tasarm"
  },
  office_programlari_kullanimi: {
    google: "https://play.google.com/store/books/details?id=yRIuEAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/office-programlar-kullanm"
  },
  ileri_excel_kullanimi: {
    google: "https://play.google.com/store/books/details?id=nsn1EAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/leri-excel-kullanm"
  },
  komut_istemi_kullanimi: {
    google: "https://play.google.com/store/books/details?id=oMn1EAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/komut-stemi-kullanm"
  },
  bilgisayar_kullanimi: {
    google: "https://play.google.com/store/books/details?id=l-WTDwAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/bilgisayar-sletmenligi"
  },
  web_tasarimi_ve_kodlama: {
    google: "https://play.google.com/store/books/details?id=DcVvEAAAQBAJ"
  },
  php_ve_mysql_ile_web_gelistirme: {
    google: "https://play.google.com/store/books/details?id=OqHPEQAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/php-mysql-ile-web-programlama"
  },
  veri_yapilari: {
    google: "https://play.google.com/store/books/details?id=3xIuEAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/veri-yaplar"
  },
  veri_ambari_ve_veri_madenciligi: {
    google: "https://play.google.com/store/books/details?id=3RIuEAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/veri-ambar-ve-veri-madenciligi"
  },
  python_ile_veri_bilimi: {
    google: "https://play.google.com/store/books/details?id=1xIuEAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/python-ile-veri-bilimi-1"
  },
  c_ile_yazilim_gelistirme: {
    google: "https://play.google.com/store/books/details?id=HqHPEQAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/c-ile-nesneye-yonelik-programlama"
  },
  java_ile_yazilim_gelistirme: {
    google: "https://play.google.com/store/books/details?id=OKHPEQAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/java-ile-nesneye-yonelik-programlama"
  },
  python_ile_yazilim_gelistirme: {
    google: "https://play.google.com/store/books/details?id=PKHPEQAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/python-ile-programlama"
  },
  angular_ile_web_gelistirme: {
    google: "https://play.google.com/store/books/details?id=KKHPEQAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/angular-ile-web-programlama"
  },
  react_ile_web_gelistirme: {
    google: "https://play.google.com/store/books/details?id=hGBYEAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/react-ile-web-programlama"
  },
  veri_tabani_tasarimi: {
    google: "https://play.google.com/store/books/details?id=2xIuEAAAQBAJ",
    kobo: "https://www.kobo.com/tr/tr/ebook/sql-server-2019-veri-taban"
  },
  yazilimcilar_icin_matematik: {
    google: "https://play.google.com/store/books/details?id=PqHPEQAAQBAJ"
  },
  makine_ogrenimi: {
    google: "https://play.google.com/store/books/details?id=_KDPEQAAQBAJ"
  },
  yazilimcilar_icin_ingilizce: {
    google: "https://play.google.com/store/books/details?id=IWb1EAAAQBAJ"
  }
};

const AYAR_YOL = path.join(SITE, "kitaplik-araci", "veri.json");

// Admin panelinden dışa aktarılan ayarlar: kitap sırası ve mağaza bağlantıları.
// Dosya yoksa kitaplar.json sırası ve bilinen bağlantılar kullanılır.
let kullanici = { sira: [], magaza: {} };
if (fs.existsSync(AYAR_YOL)) {
  try {
    const ham = JSON.parse(fs.readFileSync(AYAR_YOL, "utf8"));
    kullanici = {
      sira: Array.isArray(ham.sira) ? ham.sira : [],
      magaza: ham.magaza && typeof ham.magaza === "object" ? ham.magaza : {}
    };
  } catch (e) {
    console.warn("veri.json okunamadı, varsayılanlar kullanılıyor:", e.message);
  }
}

function magazaBirlestir(slug) {
  // Panelde o kitap için kayıt varsa yalnızca o kullanılır: temizlenen bağlantı geri gelmez.
  if (Object.prototype.hasOwnProperty.call(kullanici.magaza, slug)) {
    const c = kullanici.magaza[slug] || {};
    return {
      google: String(c.google || "").trim(),
      kobo: String(c.kobo || "").trim(),
      apple: String(c.apple || "").trim()
    };
  }
  // Kaynak ortak/magaza.json (güncel mağaza listesi) esas alınır; onda olmayan
  // eski Kobo bağlantıları için magazaEk yalnızca boş alanları tamamlar.
  const a = magazaDosya[slug] || {};
  const b = magazaEk[slug] || {};
  const birlesik = Object.assign({}, b, a);
  return {
    google: String(birlesik.google || "").trim(),
    kobo: String(birlesik.kobo || "").trim(),
    apple: String(birlesik.apple || "").trim()
  };
}

// İngilizce baskı için mağaza bağlantıları (ortak/magaza-en.json).
function magazaBirlestirEn(slug) {
  const c = magazaEnDosya[slug] || {};
  return {
    google: String(c.google || "").trim(),
    kobo: String(c.kobo || "").trim(),
    apple: String(c.apple || "").trim()
  };
}

function satisVarMi(magaza) {
  return Boolean(magaza && (magaza.google || magaza.kobo || magaza.apple));
}

function ilkMagazaUrl(magaza) {
  // Satın alma eylemi doğrudan ilk dolu mağaza bağlantısına gider.
  for (const anahtar of ["google", "kobo", "apple"]) {
    const adres = magaza && magaza[anahtar] ? String(magaza[anahtar]).trim() : "";
    if (adres) return adres;
  }
  return "";
}

function guvenli(s) {
  return String(s == null ? "" : s);
}

function htmlKacis(s) {
  return guvenli(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function varlikCoz(s) {
  return guvenli(s)
    .replace(/&#x([0-9a-f]+);/gi, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (m, d) { return String.fromCharCode(parseInt(d, 10)); })
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function etiketTemizle(s) {
  return varlikCoz(guvenli(s).replace(/<[^>]*>/g, "")).replace(/\s+/g, " ").trim();
}

function ucretsizSayisi(bolum) {
  // Ücretsiz önizleme kitabın yaklaşık %10'u kadardır (en az 1 bölüm açık kalır).
  // En yakın tam sayıya yuvarlanır: 20-21 bölümlük kitapta 2 bölüm (%10),
  // 43 bölümlük kitapta 4 bölüm (%9). 10 bölümden kısa kitaplarda en az 1
  // bölüm kuralı yüzünden oran %11-20 arasında kalır.
  return Math.max(1, Math.round((Number(bolum) || 1) * 0.1));
}

function googleAra(ad) {
  return "https://play.google.com/store/search?q=" + encodeURIComponent(ad + " Serhat Nehir") + "&c=books";
}
function koboAra(ad) {
  return "https://www.kobo.com/tr/tr/search?query=" + encodeURIComponent(ad);
}
function appleAra(ad) {
  return "https://books.apple.com/tr/search?term=" + encodeURIComponent(ad);
}

// Admin panelinden sıralama uygulanır (listede olmayanlar sona eklenir).
if (kullanici.sira && kullanici.sira.length) {
  const konum = {};
  kullanici.sira.forEach(function (s, i) { konum[s] = i; });
  kitaplar.sort(function (a, b) {
    const ai = Object.prototype.hasOwnProperty.call(konum, a.slug) ? konum[a.slug] : 9999;
    const bi = Object.prototype.hasOwnProperty.call(konum, b.slug) ? konum[b.slug] : 9999;
    return ai - bi;
  });
}

// ---------------- Kopyalama ----------------
function temizle() {
  if (fs.existsSync(DEST)) {
    fs.rmSync(DEST, { recursive: true, force: true });
  }
  fs.mkdirSync(DEST, { recursive: true });
}

// Kaynak şablondaki poppins.css, fontları "fontlar/" önekiyle çağırıyor.
// Dosya zaten fontlar/ içinde olduğu için yol fontlar/fontlar/... olup 404 veriyor.
function fontYoluDuzelt() {
  const css = path.join(DEST, "ortak", "fontlar", "poppins.css");
  if (!fs.existsSync(css)) return;
  const eski = fs.readFileSync(css, "utf8");
  const yeni = eski.replace(/url\("fontlar\//g, 'url("');
  if (yeni !== eski) {
    fs.writeFileSync(css, yeni, "utf8");
    console.log("Font yolu düzeltildi: ortak/fontlar/poppins.css");
  }
}

function kopyala() {
  fs.cpSync(path.join(SRC, "ortak"), path.join(DEST, "ortak"), {
    recursive: true,
    // Kaynak klasörde kalan yedek/kopya dosyaları siteye taşınmaz.
    // portal.js (kaldırılan portal), isimler.json ve buyukluk.json hiçbir
    // sayfada referans edilmiyor; yayına taşınmazlar.
    filter: (kaynak) => {
      if (/\.(yedek|bak|bkp|tmp|old)$/i.test(kaynak)) return false;
      const ad = path.basename(kaynak).toLowerCase();
      return ![
        "portal.js", "portal-en.js", "isimler.json", "buyukluk.json",
        "ceviri-ui-en.json", "magaza-en.json", "yerel-yonlendir.js",
        // Google Fonts kaynak CSS'i (harici gstatic URL'leri) arşivdedir; yayına taşınmaz.
        "_kaynak.css"
      ].includes(ad);
    }
  });
  // Kitaplık portalı artık üretilmez: kitapların listesi ana sayfadaki #kitaplarim bölümüdür.

  for (const k of kitaplar) {
    const kaynak = path.join(SRC, k.slug);
    const hedef = path.join(DEST, k.slug);
    if (!fs.existsSync(kaynak)) {
      console.warn("Klasör yok, atlandı:", k.slug);
      continue;
    }
    const ucretsiz = ucretsizSayisi(k.bolum);
    fs.cpSync(kaynak, hedef, {
      recursive: true,
      filter(src) {
        const rel = path.relative(kaynak, src).replace(/\\/g, "/");
        if (rel === "indir" || rel.startsWith("indir/")) return false;
        // "tam/" klasörü kitabın TAM metnini tek dosyada tutar (EPUB/PDF üretimi).
        // Ücretli içerik olduğu için siteye asla kopyalanmaz.
        if (rel === "tam" || rel.startsWith("tam/")) return false;
        // Ingilizce ceviri kataloglari, kaynak JSON'lari ve cift dilli kapaklar
        // bu sitede kullanilmaz; yayina tasinmaz.
        if (rel === "ceviri" || rel.startsWith("ceviri/")) return false;
        if (/^(bolum_plan|kaynakca|notlar|sozluk)\.json$/i.test(rel)) return false;
        if (/^gorseller\/kapak_(en|epub)/i.test(rel)) return false;
        // Kitap klasöründeki üretim betikleri ve derlenmiş dosyalar siteye taşınmaz.
        if (rel.split("/").includes("__pycache__")) return false;
        if (/\.(py|pyc)$/i.test(src)) return false;
        const m = rel.match(/bolum_(\d+)\.html$/);
        if (m && Number(m[1]) > ucretsiz) return false;
        return true;
      }
    });
  }

  // İngilizce baskılar: en/<slug>/ → kitaplik/en/<slug>/
  // Aynı önizleme kuralı uygulanır: ilk %10 dışındaki bölüm metni kopyalanmaz.
  const enKaynak = path.join(SRC, "en");
  if (fs.existsSync(enKaynak)) {
    for (const k of kitaplar) {
      const kaynak = path.join(enKaynak, k.slug);
      if (!fs.existsSync(kaynak)) {
        console.warn("İngilizce klasör yok, atlandı:", k.slug);
        continue;
      }
      const hedef = path.join(DEST, "en", k.slug);
      const ucretsiz = ucretsizSayisi(k.bolum);
      fs.cpSync(kaynak, hedef, {
        recursive: true,
        filter(src) {
          const rel = path.relative(kaynak, src).replace(/\\/g, "/");
          if (rel === "indir" || rel.startsWith("indir/")) return false;
          if (rel === "tam" || rel.startsWith("tam/")) return false;
          if (rel === "ceviri" || rel.startsWith("ceviri/")) return false;
          if (rel.split("/").includes("__pycache__")) return false;
          if (/\.(py|pyc)$/i.test(src)) return false;
          if (path.basename(src) === ".hazir") return false;
          if (/^gorseller\/kapak_epub/i.test(rel)) return false;
          const m = rel.match(/bolum_(\d+)\.html$/);
          if (m && Number(m[1]) > ucretsiz) return false;
          return true;
        }
      });
    }
  }
}

// ---------------- Veri ----------------

function kitapVerisi(k) {
  const ucretsiz = ucretsizSayisi(k.bolum);
  const magaza = magazaBirlestir(k.slug);
  const magazaEn = magazaBirlestirEn(k.slug);
  return {
    slug: k.slug,
    ad: k.ad,
    alt: k.alt_baslik || "",
    kategori: k.kategori || "",
    aciklama: k.aciklama || "",
    aciklamaUzun: k.aciklama_uzun || k.aciklama || "",
    bolum: Number(k.bolum) || 0,
    ucretsiz,
    yuzde: Math.round((ucretsiz / (Number(k.bolum) || 1)) * 100),
    dil: k.dil || "Türkçe",
    adEn: enKitaplar[k.slug] ? enKitaplar[k.slug].ad : "",
    kapak: "gorseller/kapak.jpg",
    magaza,
    satisVar: satisVarMi(magaza),
    magazaEn,
    satisVarEn: satisVarMi(magazaEn),
    fiyat: typeof FIYATLAR[k.slug] === "number" ? FIYATLAR[k.slug] : 500,
    urunId: "kitap_" + k.slug
  };
}

function icindekilerOku(slug, dil) {
  const yol = dil === "en"
    ? path.join(SRC, "en", slug, "icindekiler.html")
    : path.join(SRC, slug, "icindekiler.html");
  if (!fs.existsSync(yol)) return [];
  const html = fs.readFileSync(yol, "utf8");
  const liste = [];
  const re = /<li><a href="bolumler\/bolum_(\d+)\.html">([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const no = Number(m[1]);
    if (!liste.some((x) => x.no === no)) {
      liste.push({ no, ad: etiketTemizle(m[2]) });
    }
  }
  liste.sort((a, b) => a.no - b.no);
  return liste;
}

// ---------------- Kilitli bölümler için yer tutucu sayfalar ----------------
function kilitliBolumYerTutucu(k, veri) {
  const klasor = path.join(DEST, k.slug, "bolumler");
  for (let i = veri.ucretsiz + 1; i <= veri.bolum; i += 1) {
    const no = String(i).padStart(2, "0");
    const dosya = path.join(klasor, "bolum_" + no + ".html");
    const sayfa =
`<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bölüm ${i} — ${htmlKacis(veri.ad)} | Serhat Nehir</title>
<meta name="robots" content="noindex, follow">
<link rel="stylesheet" href="../../ortak/style.css?v=20261130">
<script src="../../ortak/tema.js?v=20261130" defer></script>
</head>
<body>
<header class="site-header">
<div class="site-header__ic">
<a class="site-header__marka" href="../../index.html"><img class="marka-logo" src="../../ortak/sn.png" alt="" width="44" height="44"><span class="marka-ad">Serhat Nehir</span></a>
</div>
</header>
<nav class="ekmek" aria-label="Ekmek kırıntısı">
<ol>
<li><a href="../../index.html">Ana Kütüphane</a></li>
<li><a href="../index.html">${htmlKacis(veri.ad)}</a></li>
<li><a href="../icindekiler.html">İçindekiler</a></li>
<li aria-current="page">Bölüm ${i}</li>
</ol>
</nav>
<div class="duzen">
<main class="icerik" id="icerik"></main>
</div>
</body>
</html>`;
    fs.writeFileSync(dosya, sayfa, "utf8");
  }
}

// ---------------- İngilizce kilitli bölümler için yer tutucu ----------------
function kilitliBolumYerTutucuEn(slug, ad, ucretsiz, bolum) {
  const klasor = path.join(DEST, "en", slug, "bolumler");
  for (let i = ucretsiz + 1; i <= bolum; i += 1) {
    const no = String(i).padStart(2, "0");
    const dosya = path.join(klasor, "bolum_" + no + ".html");
    const sayfa =
`<!DOCTYPE html>
<html data-dil="en" data-dil-kok="${slug}" lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Chapter ${i} — ${htmlKacis(ad)} | Serhat Nehir</title>
<meta name="robots" content="noindex, follow">
<link rel="stylesheet" href="../../../ortak/style.css?v=20261130">
<script src="../../../ortak/tema.js?v=20261130" defer></script>
</head>
<body>
<header class="site-header">
<div class="site-header__ic">
<a class="site-header__marka" href="../../../../index.html#kitaplarim"><img class="marka-logo" src="../../../ortak/sn.png" alt="" width="44" height="44"><span class="marka-ad">Serhat Nehir</span></a>
</div>
</header>
<nav class="ekmek" aria-label="Breadcrumb">
<ol>
<li><a href="../../../../index.html#kitaplarim">Main Library</a></li>
<li><a href="../index.html">${htmlKacis(ad)}</a></li>
<li><a href="../icindekiler.html">Contents</a></li>
<li aria-current="page">Chapter ${i}</li>
</ol>
</nav>
<div class="duzen">
<main class="icerik" id="icerik"></main>
</div>
</body>
</html>`;
    fs.writeFileSync(dosya, sayfa, "utf8");
  }
}

// ---------------- tema.js erişim modülü ----------------

function erisimModulu(veri) {
  const json = JSON.stringify(veri);
  return `
/* ==========================================================================
   SN KİTAPLIK — ücretsiz önizleme / satın alma denetimi (otomatik eklenmiştir)
   Mobil uygulamada (Capacitor native) satın alma uygulama içi (IAP) yapılır;
   web sitesinde yalnızca kitapların %10'u açıktır ve dış mağaza bağlantıları gösterilir.
   ========================================================================== */
window.__SN_KITAPLAR = ${json};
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
    ].join("\\n");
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
      var no = (noEl.textContent || "").replace(/\\D/g, "");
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
      var m = h.match(/bolum_(\\d+)\\.html/);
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
    var bm = dosya.match(/^bolum_(\\d+)\\.html$/);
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
`;
}

function siteAracModulu() {
  return `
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
`;
}

// ---------------- Uygulama içi satın alma (IAP) betiği ----------------
// Tüm kitap sayfalarına /js/satis.js defer olarak eklenir (web'de etkisizdir; native'de IAP).
function satisScriptEkle() {
  const satisJs = path.join(SITE, "js", "satis.js");
  if (!fs.existsSync(satisJs)) return;
  let sayi = 0;
  (function gez(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { gez(p); continue; }
      if (!/\.html$/i.test(e.name)) continue;
      let h = fs.readFileSync(p, "utf8");
      if (h.includes("js/satis.js")) continue;
      if (!/tema\.js/i.test(h)) continue;
      const rel = path.relative(path.dirname(p), satisJs).replace(/\\/g, "/");
      const etiket = '<script src="' + rel + '?v=20270102" defer></script>';
      if (/<\/head>/i.test(h)) {
        h = h.replace(/<\/head>/i, etiket + "\n</head>");
        fs.writeFileSync(p, h, "utf8");
        sayi += 1;
      }
    }
  })(DEST);
  console.log("satis.js eklenen sayfa:", sayi);
}

function erisimEkle(veri) {
  const yol = path.join(DEST, "ortak", "tema.js");
  let js = fs.readFileSync(yol, "utf8");
  js += "\n" + erisimModulu(veri) + "\n" + siteAracModulu();
  fs.writeFileSync(yol, js, "utf8");
}

// ---------------- Bölüm sayısı düzeltmesi ----------------
// Kaynak şablonlarında "Bölüm 1 / 20" gibi sabit bir toplam kalabiliyor.
// Gerçek bölüm sayısıyla değiştirilir.
function bolumSayisiDuzelt(slug, bolum, dil) {
  const klasor = dil === "en"
    ? path.join(DEST, "en", slug, "bolumler")
    : path.join(DEST, slug, "bolumler");
  if (!fs.existsSync(klasor)) return;
  for (const e of fs.readdirSync(klasor, { withFileTypes: true })) {
    if (!e.isFile() || !/\.html$/i.test(e.name)) continue;
    const f = path.join(klasor, e.name);
    const eski = fs.readFileSync(f, "utf8");
    const yeni = dil === "en"
      ? eski.replace(/Chapter (\d+) \/ \d+/g, "Chapter $1 / " + bolum)
      : eski.replace(/Bölüm (\d+) \/ \d+/g, "Bölüm $1 / " + bolum);
    if (yeni !== eski) fs.writeFileSync(f, yeni, "utf8");
  }
}

// ---------------- Kitap ana sayfasına <main> ekle ----------------
// Kaynak şablonlarda ana içerik <main> ile sarılmamış; erişilebilirlik ve
// SEO için tek bir ana bölge eklenir. Şablon değişse bile çalışır:
// <div class="kapak-alani"> ... <footer class="site-footer"> arası sarılır.
function kitapMainEkle(slug, dil) {
  const dosya = dil === "en"
    ? path.join(DEST, "en", slug, "index.html")
    : path.join(DEST, slug, "index.html");
  if (!fs.existsSync(dosya)) return;
  let h = fs.readFileSync(dosya, "utf8");
  if (/<main[\s>]/i.test(h)) return;

  const basIsaret = '<div class="kapak-alani">';
  const sonIsaret = '<footer class="site-footer">';
  const i = h.indexOf(basIsaret);
  const j = h.indexOf(sonIsaret);
  if (i === -1 || j === -1 || j < i) return;

  h = h.slice(0, i) + '<main id="icerik">\n' + h.slice(i, j) + '</main>\n' + h.slice(j);
  fs.writeFileSync(dosya, h, "utf8");
}

// ---------------- Önizlemede başlık hiyerarşisi ----------------
// Önizleme sayfası birden çok bölümü tek sayfada toplar; her bölümün <h1>'i
// sayfada 6+ h1 oluşturuyordu. Bölüm başlıkları h2'ye indirilir.
function onizlemeBasliklari(html) {
  return html
    .replace(/<h1(\s|>)/g, "<h2$1")
    .replace(/<\/h1>/g, "</h2>");
}

// ---------------- Kilitli bağlantıları etkisizleştir ----------------
function kilitliLinkTemizle(slug, ucretsiz, dil) {
  const kok = dil === "en" ? path.join(DEST, "en", slug) : path.join(DEST, slug);
  const dosyalar = [];
  (function gez(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) gez(p);
      else if (e.name.toLowerCase().endsWith(".html")) dosyalar.push(p);
    }
  })(kok);
  for (const f of dosyalar) {
    let h = fs.readFileSync(f, "utf8");
    h = h.replace(/href="((?:bolumler\/|\.\.\/)?bolum_(\d+)\.html(?:#[^"]*)?)"/g, function (tam, hedef, no) {
      if (Number(no) > ucretsiz) {
        // Orijinal hedef saklanır: satın alma sonrası bağlantılar yeniden açılır.
        return 'href="#" data-kilit="1" data-kilit-hedef="' + hedef.replace(/"/g, "&quot;") + '"';
      }
      return tam;
    });
    fs.writeFileSync(f, h, "utf8");
  }
}

// ---------------- Önizleme sayfası ----------------
function onizlemeUret(k, veri, toc) {
  const ucretsiz = veri.ucretsiz;
  const satinUrl = ilkMagazaUrl(veri.magaza);
  const dipnotScript = fs.existsSync(path.join(SRC, k.slug, "dipnot-veri.js"))
    ? '<script src="dipnot-veri.js?v=20261130" defer></script>'
    : "";
  const bolumler = [];
  for (let i = 1; i <= ucretsiz; i += 1) {
    const dosya = path.join(SRC, k.slug, "bolumler", "bolum_" + String(i).padStart(2, "0") + ".html");
    if (!fs.existsSync(dosya)) continue;
    const ham = fs.readFileSync(dosya, "utf8");
    const makale = ham.match(/<article[^>]*>([\s\S]*?)<\/article>/);
    const bas = ham.indexOf("<!-- ICERIK-BASLANGIC -->");
    const bit = ham.indexOf("<!-- ICERIK-BITIS -->");
    let icerik = makale ? makale[1] : (bas >= 0 && bit > bas ? ham.slice(bas, bit) : "");
    icerik = icerik
      .replace(/src="\.\.\/gorseller\//g, 'src="gorseller/')
      .replace(/href="\.\.\/gorseller\//g, 'href="gorseller/')
      .replace(/src="\.\.\/\.\.\/ortak\//g, 'src="../ortak/')
      .replace(/href="\.\.\/\.\.\/ortak\//g, 'href="../ortak/')
      .replace(/href="(bolum_\d+\.html(?:#[^"]*)?)"/g, 'href="bolumler/$1"')
      .replace(/href="\.\.\/(dipnotlar|icindekiler|kaynakca|sozluk)\.html/g, 'href="$1.html')
      .replace(/id="konu-/g, 'id="b' + i + '-konu-')
      .replace(/href="#konu-/g, 'href="#b' + i + '-konu-')
      // Kaynak şablonundan kalan yanlış toplam bölüm sayısını düzeltir (örn. 1 / 20 → 1 / 39).
      .replace(/Bölüm (\d+) \/ \d+/g, 'Bölüm $1 / ' + veri.bolum);
    bolumler.push(
      '<section class="onizleme-bolum" id="onizleme-bolum-' + i + '">' +
      onizlemeBasliklari(icerik) + "</section>"
    );
  }

  const tocSatirlari = toc.map(function (x) {
    const acik = x.no <= ucretsiz;
    if (acik) {
      return '<li><a href="bolumler/bolum_' + String(x.no).padStart(2, "0") + '.html">' + htmlKacis(x.ad) + '</a></li>';
    }
    return '<li class="kilitli"><span class="onizleme-no">' + String(x.no).padStart(2, "0") + '</span>' +
      '<span class="onizleme-ad">' + htmlKacis(x.ad) + '</span>' +
      '<span class="kilit-rozet" aria-hidden="true">🔒</span>' +
      '<span class="kilit-not">Satın alma sonrası</span></li>';
  }).join("\n");

  const sayfa =
`<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Önizleme — ${htmlKacis(veri.ad)} | Serhat Nehir</title>
<meta name="description" content="${htmlKacis(veri.aciklama)}">
<link rel="stylesheet" href="../ortak/style.css?v=20261130">
<style>
.onizleme-kapak{display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start;margin:0 0 2rem}
.onizleme-kapak img{width:220px;max-width:100%;border-radius:12px;box-shadow:0 18px 40px rgba(15,23,42,.18)}
.onizleme-kapak__bilgi{flex:1;min-width:260px}
.onizleme-kapak__bilgi h1{margin:.15rem 0 .5rem}
.onizleme-kapak__bilgi p{color:var(--renk-metin-soluk,#5b6472)}
.onizleme-rozet{display:inline-block;background:var(--renk-vurgu-acik,#eef4ff);color:var(--renk-vurgu-koyu,#1d4ed8);border-radius:999px;padding:.28rem .7rem;font-size:.76rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.onizleme-bolum{border-top:1px solid var(--renk-cizgi,#dfe3ea);padding-top:1.6rem;margin-top:2.2rem}
.onizleme-bolum h2{margin-top:0}
.onizleme-toc{margin-top:3rem;border-top:2px solid var(--renk-cizgi,#dfe3ea);padding-top:1.6rem}
.onizleme-toc .icindekiler-liste>li{display:flex;align-items:baseline;gap:.55rem;padding:.6rem .2rem;border-bottom:1px solid var(--renk-cizgi,#eef0f4)}
.onizleme-toc .icindekiler-liste>li>a{flex:1}
.onizleme-toc .icindekiler-liste>li.kilitli{color:var(--renk-metin-soluk,#5b6472)}
.onizleme-no{font-family:var(--yazi-kod,monospace);font-size:.78rem;color:var(--renk-vurgu,#2f6fed);min-width:1.7rem}
.onizleme-ad{flex:1}
.onizleme-son{margin:2.4rem 0 1rem;padding:1.3rem 1.4rem;border:1px dashed color-mix(in srgb,var(--renk-vurgu,#2f6fed) 40%,transparent);border-radius:14px;background:color-mix(in srgb,var(--renk-vurgu-acik,#eef4ff) 70%,transparent)}
.onizleme-son h2{margin:.1rem 0 .5rem;font-size:1.2rem}
.onizleme-son p{margin:0 0 .9rem}
.satin-yok{display:inline-block;font-size:.86rem;color:var(--renk-metin-soluk,#5b6472);background:var(--renk-yuzey-2,#f3f5f9);border:1px dashed var(--renk-cizgi,#dfe3ea);border-radius:8px;padding:.55rem .85rem}
</style>
${dipnotScript}
<script src="../ortak/tema.js?v=20261130" defer></script>
</head>
<body>
<header class="site-header">
<div class="site-header__ic">
<a class="site-header__marka" href="../index.html"><img class="marka-logo" src="../ortak/sn.png" alt="" width="44" height="44"><span class="marka-ad">Serhat Nehir</span></a>
</div>
</header>
<nav class="ekmek" aria-label="Ekmek kırıntısı">
<ol>
<li><a href="../index.html">Ana Kütüphane</a></li>
<li><a href="index.html">${htmlKacis(veri.ad)}</a></li>
<li aria-current="page">Önizleme</li>
</ol>
</nav>
<div class="duzen" style="grid-template-columns:minmax(0,1fr)">
<main class="icerik icerik--genis" id="icerik">
<div class="onizleme-kapak">
<img src="gorseller/kapak.jpg" alt="${htmlKacis(veri.ad)} kapak görseli" width="600" height="900">
<div class="onizleme-kapak__bilgi">
<p class="bolum-baslik__ust">${htmlKacis(veri.kategori)}</p>
<h1>${htmlKacis(veri.ad)}</h1>
<p>${htmlKacis(veri.alt)}</p>
<p><span class="onizleme-rozet">Ücretsiz önizleme · İlk %${veri.yuzde}</span></p>
<p>Bu sayfada kitabın ilk <strong>${ucretsiz} bölümü</strong> açıktır. Kitabın geri kalan <strong>${veri.bolum - ucretsiz} bölümü</strong> aşağıdaki içindekiler listesinde görünür; okumak için kitabı satın almanız gerekir.</p>
<p>${satinUrl
  ? `<a class="buton buton--birincil" href="${htmlKacis(satinUrl)}" target="_blank" rel="noopener noreferrer">Kitabı Satın Al</a>`
  : `<span class="satin-yok">Satın alma bağlantısı henüz eklenmedi</span>`}
<a class="buton" href="index.html">Kitap Ana Sayfası</a>
<a class="buton" href="icindekiler.html">İçindekiler</a></p>
</div>
</div>
${bolumler.join("\n")}
<section class="onizleme-toc">
<h2>Kitabın Tam İçindekileri</h2>
<p>İlk ${ucretsiz} bölüm ücretsiz önizleme kapsamındadır. Kilitli bölümler satın alma sonrasında açılır.</p>
<ol class="icindekiler-liste">
${tocSatirlari}
</ol>
</section>
<div class="onizleme-son">
<h2>Devamını okumak ister misiniz?</h2>
<p>“${htmlKacis(veri.ad)}” kitabının tamamına sahip olmak için aşağıdaki düğmeyi kullanın.</p>
${satinUrl
  ? `<a class="buton buton--birincil" href="${htmlKacis(satinUrl)}" target="_blank" rel="noopener noreferrer">Kitabı Satın Al</a>`
  : `<span class="satin-yok">Satın alma bağlantısı henüz eklenmedi</span>`}
</div>
</main>
</div>
<footer class="site-footer">
<div class="site-footer__ic">
<p>© 2026 Serhat Nehir Kitapları · <strong>${htmlKacis(veri.ad)}</strong></p>
<nav aria-label="Alt gezinme">
<a href="../index.html">Ana Kütüphane</a>
<a href="index.html">Kitap Ana Sayfası</a>
<a href="icindekiler.html">İçindekiler</a>
${satinUrl ? `<a href="${htmlKacis(satinUrl)}" target="_blank" rel="noopener noreferrer">Satın Al</a>` : ""}
</nav>
</div>
</footer>
</body>
</html>`;
  fs.writeFileSync(path.join(DEST, k.slug, "onizleme.html"), sayfa, "utf8");
}

// ---------------- İngilizce önizleme sayfası ----------------
function onizlemeUretEn(k, veri, toc) {
  const ucretsiz = veri.ucretsiz;
  const satinUrl = ilkMagazaUrl(veri.magaza);
  const dipnotScript = fs.existsSync(path.join(SRC, "en", k.slug, "dipnot-veri.js"))
    ? '<script src="dipnot-veri.js?v=20261130" defer></script>'
    : "";
  const bolumler = [];
  for (let i = 1; i <= ucretsiz; i += 1) {
    const dosya = path.join(SRC, "en", k.slug, "bolumler", "bolum_" + String(i).padStart(2, "0") + ".html");
    if (!fs.existsSync(dosya)) continue;
    const ham = fs.readFileSync(dosya, "utf8");
    const makale = ham.match(/<article[^>]*>([\s\S]*?)<\/article>/);
    let icerik = makale ? makale[1] : "";
    icerik = icerik
      .replace(/src="\.\.\/gorseller\//g, 'src="gorseller/')
      .replace(/href="\.\.\/gorseller\//g, 'href="gorseller/')
      .replace(/src="\.\.\/\.\.\/ortak\//g, 'src="../ortak/')
      .replace(/href="\.\.\/\.\.\/ortak\//g, 'href="../ortak/')
      .replace(/href="(bolum_\d+\.html(?:#[^"]*)?)"/g, 'href="bolumler/$1"')
      .replace(/href="\.\.\/(dipnotlar|icindekiler|kaynakca|sozluk)\.html/g, 'href="$1.html')
      .replace(/id="konu-/g, 'id="b' + i + '-konu-')
      .replace(/href="#konu-/g, 'href="#b' + i + '-konu-')
      .replace(/Chapter (\d+) \/ \d+/g, 'Chapter $1 / ' + veri.bolum);
    bolumler.push(
      '<section class="onizleme-bolum" id="onizleme-bolum-' + i + '">' +
      onizlemeBasliklari(icerik) + "</section>"
    );
  }

  const tocSatirlari = toc.map(function (x) {
    const acik = x.no <= ucretsiz;
    if (acik) {
      return '<li><a href="bolumler/bolum_' + String(x.no).padStart(2, "0") + '.html">' + htmlKacis(x.ad) + '</a></li>';
    }
    return '<li class="kilitli"><span class="onizleme-no">' + String(x.no).padStart(2, "0") + '</span>' +
      '<span class="onizleme-ad">' + htmlKacis(x.ad) + '</span>' +
      '<span class="kilit-rozet" aria-hidden="true">🔒</span>' +
      '<span class="kilit-not">After purchase</span></li>';
  }).join("\n");

  const sayfa =
`<!DOCTYPE html>
<html data-dil="en" data-dil-kok="${k.slug}" lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Preview — ${htmlKacis(veri.ad)} | Serhat Nehir</title>
<meta name="description" content="${htmlKacis(veri.aciklama)}">
<link rel="stylesheet" href="../../ortak/style.css?v=20261130">
<style>
.onizleme-kapak{display:flex;gap:1.6rem;flex-wrap:wrap;align-items:flex-start;margin:0 0 2rem}
.onizleme-kapak img{width:220px;max-width:100%;border-radius:12px;box-shadow:0 18px 40px rgba(15,23,42,.18)}
.onizleme-kapak__bilgi{flex:1;min-width:260px}
.onizleme-kapak__bilgi h1{margin:.15rem 0 .5rem}
.onizleme-kapak__bilgi p{color:var(--renk-metin-soluk,#5b6472)}
.onizleme-rozet{display:inline-block;background:var(--renk-vurgu-acik,#eef4ff);color:var(--renk-vurgu-koyu,#1d4ed8);border-radius:999px;padding:.28rem .7rem;font-size:.76rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.onizleme-bolum{border-top:1px solid var(--renk-cizgi,#dfe3ea);padding-top:1.6rem;margin-top:2.2rem}
.onizleme-bolum h2{margin-top:0}
.onizleme-toc{margin-top:3rem;border-top:2px solid var(--renk-cizgi,#dfe3ea);padding-top:1.6rem}
.onizleme-toc .icindekiler-liste>li{display:flex;align-items:baseline;gap:.55rem;padding:.6rem .2rem;border-bottom:1px solid var(--renk-cizgi,#eef0f4)}
.onizleme-toc .icindekiler-liste>li>a{flex:1}
.onizleme-toc .icindekiler-liste>li.kilitli{color:var(--renk-metin-soluk,#5b6472)}
.onizleme-no{font-family:var(--yazi-kod,monospace);font-size:.78rem;color:var(--renk-vurgu,#2f6fed);min-width:1.7rem}
.onizleme-ad{flex:1}
.onizleme-son{margin:2.4rem 0 1rem;padding:1.3rem 1.4rem;border:1px dashed color-mix(in srgb,var(--renk-vurgu,#2f6fed) 40%,transparent);border-radius:14px;background:color-mix(in srgb,var(--renk-vurgu-acik,#eef4ff) 70%,transparent)}
.onizleme-son h2{margin:.1rem 0 .5rem;font-size:1.2rem}
.onizleme-son p{margin:0 0 .9rem}
.satin-yok{display:inline-block;font-size:.86rem;color:var(--renk-metin-soluk,#5b6472);background:var(--renk-yuzey-2,#f3f5f9);border:1px dashed var(--renk-cizgi,#dfe3ea);border-radius:8px;padding:.55rem .85rem}
</style>
${dipnotScript}
<script src="../../ortak/tema.js?v=20261130" defer></script>
</head>
<body>
<header class="site-header">
<div class="site-header__ic">
<a class="site-header__marka" href="../../../index.html#kitaplarim"><img class="marka-logo" src="../../ortak/sn.png" alt="" width="44" height="44"><span class="marka-ad">Serhat Nehir</span></a>
</div>
</header>
<nav class="ekmek" aria-label="Breadcrumb">
<ol>
<li><a href="../../../index.html#kitaplarim">Main Library</a></li>
<li><a href="index.html">${htmlKacis(veri.ad)}</a></li>
<li aria-current="page">Preview</li>
</ol>
</nav>
<div class="duzen" style="grid-template-columns:minmax(0,1fr)">
<main class="icerik icerik--genis" id="icerik">
<div class="onizleme-kapak">
<img src="gorseller/kapak.jpg" alt="${htmlKacis(veri.ad)} cover" width="600" height="900">
<div class="onizleme-kapak__bilgi">
<p class="bolum-baslik__ust">${htmlKacis(veri.kategori)}</p>
<h1>${htmlKacis(veri.ad)}</h1>
<p>${htmlKacis(veri.alt)}</p>
<p><span class="onizleme-rozet">Free preview · First %${veri.yuzde}</span></p>
<p>This page opens the first <strong>${ucretsiz} chapters</strong> of the book. The remaining <strong>${veri.bolum - ucretsiz} chapters</strong> appear in the contents list below; purchase the book to read them.</p>
<p>${satinUrl
  ? `<a class="buton buton--birincil" href="${htmlKacis(satinUrl)}" target="_blank" rel="noopener noreferrer">Buy the Book</a>`
  : `<span class="satin-yok">Purchase link not added yet</span>`}
<a class="buton" href="index.html">Book Home</a>
<a class="buton" href="icindekiler.html">Contents</a></p>
</div>
</div>
${bolumler.join("\n")}
<section class="onizleme-toc">
<h2>Full Table of Contents</h2>
<p>The first ${ucretsiz} chapters are included in the free preview. Locked chapters open after purchase.</p>
<ol class="icindekiler-liste">
${tocSatirlari}
</ol>
</section>
<div class="onizleme-son">
<h2>Want to read the rest?</h2>
<p>Use the button below to get the complete “${htmlKacis(veri.ad)}” book.</p>
${satinUrl
  ? `<a class="buton buton--birincil" href="${htmlKacis(satinUrl)}" target="_blank" rel="noopener noreferrer">Buy the Book</a>`
  : `<span class="satin-yok">Purchase link not added yet</span>`}
</div>
</main>
</div>
<footer class="site-footer">
<div class="site-footer__ic">
<p>© 2026 Serhat Nehir Books · <strong>${htmlKacis(veri.ad)}</strong></p>
<nav aria-label="Footer navigation">
<a href="../../../index.html#kitaplarim">Main Library</a>
<a href="index.html">Book Home</a>
<a href="icindekiler.html">Contents</a>
${satinUrl ? `<a href="${htmlKacis(satinUrl)}" target="_blank" rel="noopener noreferrer">Buy</a>` : ""}
</nav>
</div>
</footer>
</body>
</html>`;
  fs.writeFileSync(path.join(DEST, "en", k.slug, "onizleme.html"), sayfa, "utf8");
}

// ---------------- Ana index.html kartları ----------------

// Kategori filtresi: eski kitapların mevcut filtreleri korunur.
const FILTRE = {
  web_tasarimi_ve_kodlama: "Type 1",
  php_ve_mysql_ile_web_gelistirme: "Type 1",
  angular_ile_web_gelistirme: "Type 1",
  react_ile_web_gelistirme: "Type 1",
  algoritmalar_ve_programlama: "Type 2",
  delphi_ile_programlama: "Type 2",
  visual_basic_ile_programlama: "Type 2",
  c_ile_yazilim_gelistirme: "Type 2",
  java_ile_yazilim_gelistirme: "Type 2",
  python_ile_yazilim_gelistirme: "Type 2",
  yazilimcilar_icin_matematik: "Type 2",
  yazilimcilar_icin_ingilizce: "Type 2",
  programlamaya_giris_algoritmalar: "Type 2",
  yazilim_testi: "Type 2",
  veri_yapilari: "Type 3",
  veri_ambari_ve_veri_madenciligi: "Type 3",
  python_ile_veri_bilimi: "Type 3",
  veri_tabani_tasarimi: "Type 3",
  office_programlari_kullanimi: "Type 4",
  ileri_excel_kullanimi: "Type 4",
  komut_istemi_kullanimi: "Type 4",
  powershell_kullanimi: "Type 4",
  bilgisayar_kullanimi: "Type 4",
  windows_11_kullanimi: "Type 4",
  grafik_tasarimi: "Type 5",
  siber_guvenlik: "Type 5",
  yapay_zekaya_giris: "Type 6",
  derin_ogrenme: "Type 6",
  yapay_zeka: "Type 6",
  yapay_zekada_kolaylastirici_araclar: "Type 6",
  makine_ogrenimi: "Type 6",
  yapay_sinir_agi: "Type 6",
  yapay_zeka_etigi: "Type 6",
  bilisim_ve_yapay_zeka_hukuku: "Type 6",
  prompt_muhendisligi: "Type 6",
  uretken_yapay_zekaya_giris: "Type 6",
  dogal_dil_isleme_ve_diyalog_sistemleri: "Type 6"
};

function kitapKartiHtml(opts) {
  const { ad, slug, tip, aciklama, magazaUrl, onizlemeYolu, kitapYolu, etiket, l } = opts;
  const satin = magazaUrl
    ? `
              <a class="kitap-kart-satin" href="${htmlKacis(magazaUrl)}" data-kitap-slug="${slug}" target="_blank" rel="noopener noreferrer">${etiket}</a>`
    : "";
  return `
            <div class="col-6 col-sm-4 col-md-3 col-lg-2 isotope-item" data-filter="${tip}">
              <article class="thumbnail thumbnail-classic thumbnail-xs">
                <div class="thumbnail-classic-figure">
                  <a href="${kitapYolu}" aria-label="${ad} ${l}">
                    <img src="${opts.kapak}" alt="${ad}" width="640" height="905" loading="lazy"/>
                  </a>
                </div>
                <div class="thumbnail-classic-caption">
                  <a class="thumbnail-classic-perde" href="${kitapYolu}" aria-label="${ad} ${l}">
                    <span class="thumbnail-classic-ikon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm1 4v2h10V6H7zm0 4v2h10v-2H7zm0 4v2h7v-2H7z"/></svg></span>
                    <span class="thumbnail-classic-kitap-ad">${ad}</span>
                    <span class="thumbnail-classic-aciklama">${aciklama}</span>
                  </a>
                </div>
              </article>${satin}
            </div>`;
}

function kartHtml(v) {
  const ad = htmlKacis(v.ad);
  const slug = v.slug;
  const tip = FILTRE[slug] || "Type 5";
  const aciklama = htmlKacis(v.aciklama || "");
  return kitapKartiHtml({
    ad, slug, tip, aciklama,
    magazaUrl: ilkMagazaUrl(v.magaza),
    kitapYolu: "kitaplik/" + slug + "/index.html",
    kapak: "kitaplik/" + slug + "/gorseller/kapak.jpg",
    onizlemeYolu: "kitaplik/" + slug + "/onizleme.html",
    etiket: "Satın Al",
    l: "kitabını aç"
  });
}

function enKartHtml(v) {
  const en = enKitaplar[v.slug];
  if (!en) return "";
  const ad = htmlKacis(en.ad);
  const slug = v.slug;
  const tip = FILTRE[v.slug] || "Type 5";
  const aciklama = htmlKacis(en.aciklamaKisa || en.aciklama || "");
  return kitapKartiHtml({
    ad, slug, tip, aciklama,
    magazaUrl: ilkMagazaUrl(v.magazaEn),
    kitapYolu: "kitaplik/en/" + slug + "/index.html",
    kapak: "kitaplik/en/" + slug + "/gorseller/kapak.jpg",
    onizlemeYolu: "kitaplik/en/" + slug + "/onizleme.html",
    etiket: "Buy",
    l: "kitabını aç"
  });
}

function anaIndexGuncelle() {
  const yol = path.join(SITE, "index.html");
  let h = fs.readFileSync(yol, "utf8").replace(/\r\n/g, "\n");

  // Kart ızgarasını veri sırasına göre baştan üret (tekrar çalıştırmada çoğalmaz).
  const kartlar = veriListe.map(kartHtml).join("\n");
  const rowBas = '<div class="row row-30 isotope" data-isotope-layout="fitRows" data-isotope-group="gallery" data-lightgallery="group">';
  const i = h.indexOf(rowBas);
  if (i === -1) {
    throw new Error("Ana index.html içinde kitap ızgarası bulunamadı.");
  }
  const govdeBas = i + rowBas.length;
  const bitisIsaret = "\n          </div>\n          </div>\n          <div class=\"kitap-dil-icerik\" id=\"kitap-izgara-en\"";
  const j = h.indexOf(bitisIsaret, govdeBas);
  if (j === -1) {
    throw new Error("Ana index.html içinde ızgara bitiş işareti bulunamadı.");
  }
  h = h.slice(0, govdeBas) +
    "\n<!-- KITAPLIK-BASLANGIC -->\n" + kartlar + "\n<!-- KITAPLIK-BITIS -->\n            " +
    h.slice(j);

  // İngilizce kitaplar: aynı #kitaplarim bölümündeki EN ızgarası (TR/EN düğmesiyle gösterilir)
  const enListe = veriListe.filter(function (v) { return !!enKitaplar[v.slug]; });
  const enBas = "<!-- KITAPLIK-EN-BASLANGIC -->";
  const enBit = "<!-- KITAPLIK-EN-BITIS -->";
  const ei = h.indexOf(enBas);
  const ej = h.indexOf(enBit, ei + 1);
  if (ei !== -1 && ej !== -1) {
    h = h.slice(0, ei + enBas.length) + "\n" + enListe.map(enKartHtml).join("\n") + "\n" + h.slice(ej);
  }

  // Sayaçlar: Türkçe + İngilizce baskılar birlikte sayılır.
  const sayilar = {
    "Type 1": 0, "Type 2": 0, "Type 3": 0, "Type 4": 0, "Type 5": 0, "Type 6": 0
  };
  veriListe.forEach(function (v) {
    const tip = FILTRE[v.slug] || "Type 5";
    sayilar[tip] += 1;
    if (enKitaplar[v.slug]) sayilar[tip] += 1;
  });
  const toplamKitap = veriListe.length + veriListe.filter(function (v) {
    return !!enKitaplar[v.slug];
  }).length;

  h = h.replace(/(<a class="text-img" href="#kitaplarim"><span class="counter">)\d+(<\/span>)/,
    "$1" + toplamKitap + "$2");
  h = h.replace(/\(\d+ Orijinal/, "(" + toplamKitap + " Orijinal");

  // Özgeçmiş: Türkçe ve İngilizce kitap sayıları ayrı ayrı belirtilir.
  const trAdet = veriListe.length;
  const enAdet = toplamKitap - trAdet;
  h = h.replace(/Şu an itibarıyla[^<]*kitabım bulunmaktadır\./,
    "Şu an itibarıyla " + trAdet + " Türkçe, " + enAdet +
    " İngilizce olmak üzere toplam " + toplamKitap + " kitabım bulunmaktadır.");

  function sayac(baslik, adet) {
    const re = new RegExp('(<div class="counter-amy-number"><span class="counter">)\\d+(<\\/span><\\/div>\\s*<h6 class="counter-amy-title">' +
      baslik.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "</h6>)");
    h = h.replace(re, "$1" + adet + "$2");
  }
  sayac("Web Geliştirme", sayilar["Type 1"]);
  sayac("Yazılım Geliştirme", sayilar["Type 2"]);
  sayac("Veri", sayilar["Type 3"]);
  sayac("Bilgisayar Kullanımı", sayilar["Type 4"]);
  sayac("Diğer", sayilar["Type 5"]);
  sayac("Makine Öğrenmesi /<br>Yapay Zeka", sayilar["Type 6"]);

  fs.writeFileSync(yol, h, "utf8");
}

// ---------------- Admin paneli ----------------
function adminUret(liste) {
  const veri = liste.map(function (v) {
    return {
      slug: v.slug,
      ad: v.ad,
      kategori: v.kategori,
      bolum: v.bolum,
      magaza: v.magaza
    };
  });
  const sayfa = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Admin — Kitap Yönetimi | Serhat Nehir</title>
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="../images/favicon.ico" type="image/x-icon">
<style>
:root{
  --vurgu:#2f6fed;--vurgu-koyu:#1d4ed8;--metin:#101828;--soluk:#5b6472;
  --cizgi:#e3e7ee;--yuzey:#fff;--arka:#f4f6fa;--basari:#12805c;--uyari:#b45309;--hata:#b42318;
  --golge:0 8px 26px rgba(16,24,40,.08);
}
*{box-sizing:border-box}
body{margin:0;background:var(--arka);color:var(--metin);
  font-family:"Poppins",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;line-height:1.5}
header{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.94);backdrop-filter:blur(8px);
  border-bottom:1px solid var(--cizgi)}
.ic{max-width:1180px;margin:0 auto;padding:.8rem 1.1rem;display:flex;gap:.9rem;align-items:center;flex-wrap:wrap}
.marka{display:flex;align-items:center;gap:.55rem;font-weight:700;text-decoration:none;color:inherit;margin-right:auto}
.marka img{width:34px;height:34px;border-radius:50%}
.marka small{display:block;font-weight:500;font-size:.7rem;letter-spacing:.12em;text-transform:uppercase;color:var(--soluk)}
button,.dugme{font:inherit;cursor:pointer;border-radius:9px;border:1px solid var(--cizgi);
  background:#fff;color:var(--metin);padding:.52rem .85rem;font-weight:600;font-size:.86rem;text-decoration:none;display:inline-flex;align-items:center;gap:.35rem}
button:hover,.dugme:hover{border-color:var(--vurgu);color:var(--vurgu-koyu)}
button.birincil{background:var(--vurgu);border-color:var(--vurgu);color:#fff}
button.birincil:hover{background:var(--vurgu-koyu);color:#fff}
button.tehlike:hover{border-color:var(--hata);color:var(--hata)}
main{max-width:1180px;margin:0 auto;padding:1.2rem 1.1rem 4rem}
.komut{background:#fff;border:1px solid var(--cizgi);border-radius:14px;padding:1rem 1.1rem;margin-bottom:1rem;box-shadow:var(--golge)}
.komut h1{margin:.1rem 0 .35rem;font-size:1.18rem}
.komut p{margin:.25rem 0;color:var(--soluk);font-size:.88rem}
.komut code{background:#eef2fb;border-radius:5px;padding:.1rem .35rem;font-size:.85em}
.arac{display:flex;gap:.6rem;flex-wrap:wrap;align-items:center;margin-top:.8rem}
.arac input[type="search"]{flex:1;min-width:220px;font:inherit;padding:.55rem .8rem;border:1px solid var(--cizgi);border-radius:9px}
.rozet{display:inline-block;border-radius:999px;padding:.16rem .55rem;font-size:.72rem;font-weight:700}
.rozet--var{background:#e7f6ef;color:var(--basari)}
.rozet--yok{background:#fdf0e6;color:var(--uyari)}
.liste{display:flex;flex-direction:column;gap:.6rem}
.satir{background:#fff;border:1px solid var(--cizgi);border-radius:12px;padding:.7rem .85rem;
  display:grid;grid-template-columns:auto 44px minmax(150px,1fr) minmax(240px,2fr);gap:.85rem;align-items:center;
  transition:border-color .15s,box-shadow .15s,opacity .15s}
.satir.uzerinde{border-color:var(--vurgu);box-shadow:0 0 0 3px rgba(47,111,237,.16)}
.satir.suruklenen{opacity:.45}
.tut{display:flex;flex-direction:column;gap:.2rem;align-items:center}
.tut .kulp{cursor:grab;font-size:1.05rem;color:#98a2b3;line-height:1;user-select:none}
.tut .kulp:active{cursor:grabbing}
.tut .no{font-size:.68rem;color:#98a2b3;font-variant-numeric:tabular-nums}
.tut button{padding:.16rem .4rem;font-size:.66rem;border-radius:6px;line-height:1}
.satir img{width:44px;height:62px;object-fit:cover;border-radius:6px;border:1px solid var(--cizgi)}
.ad{min-width:0}
.ad strong{display:block;font-size:.9rem;line-height:1.3}
.ad span{font-size:.76rem;color:var(--soluk)}
.ad .baglantilar{margin-top:.3rem;display:flex;gap:.35rem;flex-wrap:wrap}
.ad .baglantilar a{font-size:.72rem;color:var(--vurgu-koyu);text-decoration:none}
.ad .baglantilar a:hover{text-decoration:underline}
.alanlar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.45rem}
.alan{display:flex;flex-direction:column;gap:.18rem;min-width:0}
.alan label{font-size:.68rem;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--soluk);display:flex;justify-content:space-between;align-items:center}
.alan label .temizle{border:0;background:none;color:#98a2b3;padding:0 .1rem;font-size:.68rem;font-weight:600}
.alan label .temizle:hover{color:var(--hata)}
.alan input{font:inherit;font-size:.76rem;padding:.42rem .5rem;border:1px solid var(--cizgi);border-radius:7px;width:100%;min-width:0}
.alan input:focus{outline:2px solid rgba(47,111,237,.35);outline-offset:1px;border-color:var(--vurgu)}
.alan input.dolu{background:#f3f8ff;border-color:#c7d9fb}
.bos{color:var(--soluk);text-align:center;padding:2rem 1rem}
.durum{position:fixed;left:50%;bottom:1.2rem;transform:translateX(-50%) translateY(1.5rem);opacity:0;
  background:#101828;color:#fff;padding:.6rem 1rem;border-radius:10px;font-size:.85rem;pointer-events:none;transition:.25s;z-index:50}
.durum.acik{opacity:1;transform:translateX(-50%) translateY(0)}
.yardim{margin-top:1.4rem;background:#fff;border:1px dashed var(--cizgi);border-radius:12px;padding:1rem 1.1rem}
.yardim h2{font-size:.95rem;margin:0 0 .5rem}
.yardim ol{margin:0;padding-left:1.2rem;color:var(--soluk);font-size:.85rem}
.yardim li{margin:.25rem 0}
@media (max-width:860px){
  .satir{grid-template-columns:auto 40px 1fr;grid-template-areas:"tut kap ad" "alan alan alan"}
  .tut{grid-area:tut}.satir img{grid-area:kap}.ad{grid-area:ad}.alanlar{grid-area:alan;grid-template-columns:1fr}
}
</style>
</head>
<body>
<header>
<div class="ic">
<a class="marka" href="../index.html"><img src="../kitaplik/ortak/sn.png" alt=""><span>Serhat Nehir<small>Kitap Yönetimi</small></span></a>
<button class="birincil" id="indir" type="button">JSON indir</button>
<label class="dugme" for="yukle">JSON yükle</label>
<input id="yukle" type="file" accept="application/json,.json" hidden>
<button id="sifirla" class="tehlike" type="button">Sıfırla</button>
<a class="dugme" href="../index.html">Siteye dön</a>
</div>
</header>

<main>
<section class="komut">
<h1>Kitapları sırala ve satın alma bağlantılarını yönet</h1>
<p>Satırları sürükleyerek veya <strong>↑ ↓</strong> düğmeleriyle sırayı değiştir. Bir mağaza alanını boş bırakırsan o mağaza sitede <strong>hiç görünmez</strong>. Yalnızca doldurduğun bağlantılar yayınlanır.</p>
<p>Değişiklikler otomatik olarak bu tarayıcıda saklanır. Kalıcı olması için <strong>JSON indir</strong> ile dosyayı kaydet, <code>kitaplik-araci/veri.json</code> olarak yerleştir ve <code>node kitaplik-araci/uret.js</code> komutunu çalıştır.</p>
<div class="arac">
<input type="search" id="ara" placeholder="Kitap adı veya kategori ara…" aria-label="Kitap ara">
<span id="ozet" class="rozet rozet--var"></span>
</div>
</section>

<div class="liste" id="liste"></div>
<p class="bos" id="bos" hidden>Eşleşen kitap yok.</p>

<section class="yardim">
<h2>Nasıl yayınlanır?</h2>
<ol>
<li>Bu sayfada sırayı ve bağlantıları düzenle.</li>
<li><strong>JSON indir</strong> düğmesine bas. İnen dosyanın adı <code>veri.json</code>.</li>
<li>Dosyayı <code>C:\\dev\\www.serhatnehir.com.tr\\kitaplik-araci\\veri.json</code> olarak kaydet (varsa üzerine yaz).</li>
<li>Terminalde <code>node kitaplik-araci/uret.js</code> çalıştır. Site, kitaplık sayfaları ve bu panel yeniden üretilir.</li>
<li>Değişiklikleri git ile commit’leyip yayına al.</li>
</ol>
</section>
</main>

<div class="durum" id="durum" role="status" aria-live="polite"></div>

<script>
(function () {
  "use strict";
  var TEMEL = ${JSON.stringify(veri)};
  var ANAHTAR = "sn-admin-veri";
  var MAGAZALAR = [
    ["google", "Google Play Kitap"],
    ["kobo", "Kobo"],
    ["apple", "Apple Books"]
  ];

  function kopyala(v) { return JSON.parse(JSON.stringify(v)); }
  function depoOku() {
    try {
      var ham = localStorage.getItem(ANAHTAR);
      return ham ? JSON.parse(ham) : null;
    } catch (e) { return null; }
  }
  function depoYaz(v) {
    try { localStorage.setItem(ANAHTAR, JSON.stringify(v)); } catch (e) {}
  }
  function durum(metin) {
    var d = document.getElementById("durum");
    d.textContent = metin;
    d.classList.add("acik");
    clearTimeout(durum.zaman);
    durum.zaman = setTimeout(function () { d.classList.remove("acik"); }, 2200);
  }
  function kacis(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function urlGecerli(deger) {
    var s = String(deger || "").trim();
    if (!s) { return ""; }
    if (/^https?:\\/\\//i.test(s)) { return s; }
    return "";
  }

  var temelMap = {};
  TEMEL.forEach(function (k) { temelMap[k.slug] = k; });

  var kayit = depoOku();
  var durumVerisi;

  if (kayit && Array.isArray(kayit.sira) && kayit.sira.length) {
    var sirali = kayit.sira.filter(function (s) { return temelMap[s]; });
    var kalan = TEMEL.map(function (k) { return k.slug; }).filter(function (s) {
      return sirali.indexOf(s) === -1;
    });
    durumVerisi = { sira: sirali.concat(kalan), magaza: kayit.magaza || {} };
  } else {
    durumVerisi = {
      sira: TEMEL.map(function (k) { return k.slug; }),
      magaza: {}
    };
  }

  function magazaDeger(slug, anahtar) {
    var m = durumVerisi.magaza[slug];
    if (m && typeof m[anahtar] === "string") { return m[anahtar]; }
    var t = temelMap[slug] && temelMap[slug].magaza;
    return t && t[anahtar] ? t[anahtar] : "";
  }

  function magazaYaz(slug, anahtar, deger) {
    if (!durumVerisi.magaza[slug]) { durumVerisi.magaza[slug] = {}; }
    durumVerisi.magaza[slug][anahtar] = deger;
  }

  function baglantiSayisi(slug) {
    return MAGAZALAR.reduce(function (n, m) {
      return n + (magazaDeger(slug, m[0]) ? 1 : 0);
    }, 0);
  }

  var liste = document.getElementById("liste");
  var bos = document.getElementById("bos");
  var ara = document.getElementById("ara");

  function ciz() {
    var q = (ara.value || "").toLocaleLowerCase("tr").trim();
    liste.innerHTML = "";
    var gorunen = 0;

    durumVerisi.sira.forEach(function (slug, i) {
      var k = temelMap[slug];
      if (!k) { return; }
      if (q && (k.ad + " " + k.kategori).toLocaleLowerCase("tr").indexOf(q) === -1) { return; }
      gorunen += 1;

      var satir = document.createElement("div");
      satir.className = "satir";
      satir.draggable = true;
      satir.setAttribute("data-slug", slug);
      satir.setAttribute("data-indeks", String(i));

      var alanlar = MAGAZALAR.map(function (m) {
        var deger = magazaDeger(slug, m[0]);
        return '<div class="alan">' +
          '<label>' + m[1] +
          '<button class="temizle" type="button" data-temizle="' + m[0] + '" title="Bu bağlantıyı sil">temizle</button></label>' +
          '<input type="url" inputmode="url" spellcheck="false" data-slug="' + slug + '" data-magaza="' + m[0] +
          '" value="' + kacis(deger) + '" placeholder="https://…" class="' + (deger ? "dolu" : "") + '">' +
          '</div>';
      }).join("");

      var n = baglantiSayisi(slug);
      satir.innerHTML =
        '<div class="tut">' +
          '<span class="kulp" title="Sürükleyerek taşı" aria-hidden="true">⠿</span>' +
          '<span class="no">' + (i + 1) + '</span>' +
          '<button type="button" data-yukari title="Yukarı taşı" aria-label="Yukarı taşı">↑</button>' +
          '<button type="button" data-asagi title="Aşağı taşı" aria-label="Aşağı taşı">↓</button>' +
        '</div>' +
        '<img src="../kitaplik/' + slug + '/gorseller/kapak.jpg" alt="" loading="lazy">' +
        '<div class="ad"><strong>' + kacis(k.ad) + '</strong>' +
          '<span>' + kacis(k.kategori) + ' · ' + k.bolum + ' bölüm</span>' +
          '<div class="baglantilar">' +
            '<span class="rozet ' + (n ? "rozet--var" : "rozet--yok") + '">' +
              (n ? n + " bağlantı" : "bağlantı yok") + '</span>' +
            '<a href="../kitaplik/' + slug + '/index.html" target="_blank" rel="noopener">Kitabı aç ↗</a>' +
          '</div>' +
        '</div>' +
        '<div class="alanlar">' + alanlar + '</div>';

      liste.appendChild(satir);
    });

    bos.hidden = gorunen > 0;
    guncelleOzet();
  }

  function guncelleOzet() {
    var toplam = durumVerisi.sira.length;
    var satista = durumVerisi.sira.filter(function (s) { return baglantiSayisi(s) > 0; }).length;
    var o = document.getElementById("ozet");
    o.textContent = toplam + " kitap · " + satista + " satışta";
  }

  function kaydet() {
    depoYaz(durumVerisi);
  }

  function tasi(indeks, yon) {
    var hedef = indeks + yon;
    if (hedef < 0 || hedef >= durumVerisi.sira.length) { return; }
    var s = durumVerisi.sira;
    var gecici = s[indeks];
    s[indeks] = s[hedef];
    s[hedef] = gecici;
    kaydet();
    ciz();
  }

  // Butonlar / temizle / input
  liste.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) { return; }
    var satir = b.closest(".satir");
    var slug = satir.getAttribute("data-slug");
    var indeks = durumVerisi.sira.indexOf(slug);

    if (b.hasAttribute("data-yukari")) { tasi(indeks, -1); return; }
    if (b.hasAttribute("data-asagi")) { tasi(indeks, 1); return; }
    if (b.hasAttribute("data-temizle")) {
      magazaYaz(slug, b.getAttribute("data-temizle"), "");
      kaydet();
      ciz();
    }
  });

  liste.addEventListener("input", function (e) {
    var g = e.target;
    if (!g.matches("input[data-magaza]")) { return; }
    var slug = g.getAttribute("data-slug");
    var anahtar = g.getAttribute("data-magaza");
    var deger = urlGecerli(g.value);
    magazaYaz(slug, anahtar, deger);
    g.classList.toggle("dolu", !!deger);
    kaydet();
    var satir = g.closest(".satir");
    var rozet = satir.querySelector(".rozet");
    var n = baglantiSayisi(slug);
    rozet.className = "rozet " + (n ? "rozet--var" : "rozet--yok");
    rozet.textContent = n ? n + " bağlantı" : "bağlantı yok";
    guncelleOzet();
  });

  liste.addEventListener("change", function (e) {
    var g = e.target;
    if (!g.matches("input[data-magaza]")) { return; }
    var ham = g.value.trim();
    if (ham && !urlGecerli(ham)) {
      durum("Geçerli bir http(s) adresi girin.");
      g.value = "";
      magazaYaz(g.getAttribute("data-slug"), g.getAttribute("data-magaza"), "");
      kaydet();
    }
  });

  // Sürükle-bırak
  var suruklenen = null;
  liste.addEventListener("dragstart", function (e) {
    var satir = e.target.closest(".satir");
    if (!satir) { return; }
    suruklenen = satir;
    satir.classList.add("suruklenen");
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", satir.getAttribute("data-slug"));
    }
  });
  liste.addEventListener("dragend", function () {
    if (suruklenen) { suruklenen.classList.remove("suruklenen"); }
    suruklenen = null;
    Array.prototype.forEach.call(liste.querySelectorAll(".satir"), function (s) {
      s.classList.remove("uzerinde");
    });
  });
  liste.addEventListener("dragover", function (e) {
    var satir = e.target.closest(".satir");
    if (!satir || !suruklenen || satir === suruklenen) { return; }
    e.preventDefault();
    Array.prototype.forEach.call(liste.querySelectorAll(".satir"), function (s) {
      s.classList.remove("uzerinde");
    });
    satir.classList.add("uzerinde");
  });
  liste.addEventListener("drop", function (e) {
    var satir = e.target.closest(".satir");
    if (!satir || !suruklenen || satir === suruklenen) { return; }
    e.preventDefault();
    var s = durumVerisi.sira;
    var kaynak = s.indexOf(suruklenen.getAttribute("data-slug"));
    var hedef = s.indexOf(satir.getAttribute("data-slug"));
    if (kaynak === -1 || hedef === -1) { return; }
    s.splice(hedef, 0, s.splice(kaynak, 1)[0]);
    kaydet();
    ciz();
    durum("Sıra güncellendi.");
  });

  ara.addEventListener("input", ciz);

  // Dışa aktarma
  function disaAktar() {
    var magaza = {};
    // Panelde dokunulan her kitap, üç mağaza alanıyla birlikte tam olarak dışa aktarılır.
    // Dokunulmayan kitaplar dosyaya yazılmaz; onlar varsayılan bağlantılarını korur.
    Object.keys(durumVerisi.magaza).forEach(function (slug) {
      var temiz = {};
      MAGAZALAR.forEach(function (x) {
        var ham = Object.prototype.hasOwnProperty.call(durumVerisi.magaza[slug] || {}, x[0])
          ? durumVerisi.magaza[slug][x[0]]
          : magazaDeger(slug, x[0]);
        temiz[x[0]] = urlGecerli(ham);
      });
      magaza[slug] = temiz;
    });
    var cikti = { sira: durumVerisi.sira.slice(), magaza: magaza };
    var metin = JSON.stringify(cikti, null, 2);
    var blob = new Blob([metin], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "veri.json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    durum("veri.json indirildi.");
  }

  document.getElementById("indir").addEventListener("click", disaAktar);

  document.getElementById("yukle").addEventListener("change", function (e) {
    var dosya = e.target.files && e.target.files[0];
    if (!dosya) { return; }
    var okuyucu = new FileReader();
    okuyucu.onload = function () {
      try {
        var g = JSON.parse(String(okuyucu.result));
        var sira = (g.sira || []).filter(function (s) { return temelMap[s]; });
        var kalan = TEMEL.map(function (k) { return k.slug; }).filter(function (s) {
          return sira.indexOf(s) === -1;
        });
        durumVerisi = { sira: sira.concat(kalan), magaza: g.magaza || {} };
        kaydet();
        ciz();
        durum("JSON yüklendi.");
      } catch (hata) {
        durum("Dosya okunamadı: geçerli bir JSON değil.");
      }
      e.target.value = "";
    };
    okuyucu.readAsText(dosya, "utf-8");
  });

  document.getElementById("sifirla").addEventListener("click", function () {
    if (!confirm("Bu tarayıcıdaki tüm değişiklikler silinsin mi?")) { return; }
    try { localStorage.removeItem(ANAHTAR); } catch (e) {}
    durumVerisi = {
      sira: TEMEL.map(function (k) { return k.slug; }),
      magaza: {}
    };
    ciz();
    durum("Sıfırlandı.");
  });

  ciz();
})();
</script>
</body>
</html>`;
  const klasor = path.join(SITE, "admin");
  fs.mkdirSync(klasor, { recursive: true });
  fs.writeFileSync(path.join(klasor, "index.html"), sayfa, "utf8");
}

// ---------------- Kitaplık portalı bağlantıları ----------------
// Eski kitaplık portalı kaldırıldı. Kaynak bölüm dosyalarındaki "Ana Kütüphane"
// bağlantıları ana sayfanın #kitaplarim bölümüne yönlendirilir.
function portalBaglantilariDuzelt() {
  const portal = path.resolve(DEST, "index.html");
  const portalKlasor = path.resolve(DEST);
  const portalEn = path.resolve(DEST, "en", "index.html");
  const anaSayfa = path.join(SITE, "index.html");
  const dosyalar = [];

  (function gez(dir) {
    for (const g of fs.readdirSync(dir, { withFileTypes: true })) {
      const tam = path.join(dir, g.name);
      if (g.isDirectory()) {
        gez(tam);
      } else if (/\.html$/i.test(g.name)) {
        dosyalar.push(tam);
      }
    }
  })(DEST);

  for (const dosya of dosyalar) {
    let html = fs.readFileSync(dosya, "utf8");
    const once = html;

    html = html.replace(/\bhref=(["'])([^"']+)\1/gi, function (tam, tirnak, adres) {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(adres)) {
        return tam;
      }
      const yol = adres.split("#")[0].split("?")[0];
      if (!yol) {
        return tam;
      }
      let cozulen;
      try {
        cozulen = path.resolve(path.dirname(dosya), decodeURI(yol));
      } catch (e) {
        return tam;
      }
      if (cozulen === portal || cozulen === portalKlasor || cozulen === portalEn) {
        const yeni = path.relative(path.dirname(dosya), anaSayfa).replace(/\\/g, "/");
        return "href=" + tirnak + yeni + "#kitaplarim" + tirnak;
      }
      return tam;
    });

    html = html.replace(/>Ana Kütüphane<\/a>/g, ">Kitaplarım</a>")
      .replace(/>Kitaplık<\/a>/g, ">Kitaplarım</a>");

    // Kitap sayfalarındaki "Gizlilik Politikası" bağlantısı (../gizlilik.html)
    // sitedeki herkese açık politikaya (/gizlilik-politikasi.html) yönlendirilir.
    const gizlilikHedef = path.relative(path.dirname(dosya), path.join(SITE, "gizlilik-politikasi.html")).replace(/\\/g, "/");
    html = html.replace(/\bhref=(["'])(?:\.\.\/)*gizlilik\.html\1/gi, 'href="' + gizlilikHedef + '"');

    if (html !== once) {
      fs.writeFileSync(dosya, html, "utf8");
    }
  }
}

// ---------------- Site ikonu ----------------
// Ana sayfadaki favicon tüm alt sayfalara eklenir.
function ikonlariEkle() {
  const ikon = path.join(SITE, "images", "favicon.ico");
  if (!fs.existsSync(ikon)) {
    return;
  }
  const dosyalar = [path.join(SITE, "index.html")];

  for (const klasor of ["admin", "kitaplik", "makalelerim"]) {
    const kok = path.join(SITE, klasor);
    if (!fs.existsSync(kok)) {
      continue;
    }
    (function gez(dir) {
      for (const g of fs.readdirSync(dir, { withFileTypes: true })) {
        const tam = path.join(dir, g.name);
        if (g.isDirectory()) {
          gez(tam);
        } else if (/\.html$/i.test(g.name)) {
          dosyalar.push(tam);
        }
      }
    })(kok);
  }

  for (const dosya of dosyalar) {
    if (!fs.existsSync(dosya)) {
      continue;
    }
    let html = fs.readFileSync(dosya, "utf8");
    if (!/<\/head>/i.test(html)) {
      continue;
    }
    const href = path.relative(path.dirname(dosya), ikon).replace(/\\/g, "/");
    const etiket = '<link rel="icon" href="' + href + '" type="image/x-icon">';
    const eski = /<link[^>]*\brel=["'](?:shortcut\s+)?icon["'][^>]*>/i;
    const yeni = eski.test(html)
      ? html.replace(eski, etiket)
      : html.replace(/<\/head>/i, etiket + "\n</head>");
    if (yeni !== html) {
      fs.writeFileSync(dosya, yeni, "utf8");
    }
  }
}

// ---------------- Sitemap ----------------
function sitemapGuncelle() {
  const yol = path.join(SITE, "sitemap.xml");
  let x = fs.readFileSync(yol, "utf8");

  // Kaldırılan kitaplık portalı kaydını temizle.
  x = x.replace(/[ \t]*<url>\s*<loc>https:\/\/www\.serhatnehir\.com\.tr\/kitaplik\/<\/loc>[\s\S]*?<\/url>\s*/g, "");

  const tarih = "2026-11-30";
  const girisler = [];
  veriListe.forEach(function (v) {
    girisler.push({ yer: "https://www.serhatnehir.com.tr/kitaplik/" + v.slug + "/", oncelik: "0.7" });
    if (enKitaplar[v.slug]) {
      girisler.push({ yer: "https://www.serhatnehir.com.tr/kitaplik/en/" + v.slug + "/", oncelik: "0.6" });
    }
  });
  const eksik = girisler.filter(function (g) { return !x.includes("<loc>" + g.yer + "</loc>"); });
  if (eksik.length) {
    const blok = eksik.map(function (g) {
      return "  <url>\n    <loc>" + g.yer + "</loc>\n    <lastmod>" + tarih +
        "</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>" + g.oncelik +
        "</priority>\n  </url>\n";
    }).join("");
    x = x.replace("</urlset>", blok + "</urlset>");
  }
  fs.writeFileSync(yol, x, "utf8");
}

// ---------------- Sürüm damgası ----------------
// Kaynaktan kopyalanan sayfalar sabit "?v=2026..." damgası taşıyor; bu yüzden
// güncellenen tema.js/style.css tarayıcıda eski sürümle kalabiliyor.
// Üretim zamanını bütün HTML sayfalarına yazarak önbelleği kırarız.
function surumDamgala() {
  const damga = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  let sayi = 0;
  (function gez(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { gez(p); continue; }
      if (!/\.html$/i.test(e.name)) { continue; }
      const eski = fs.readFileSync(p, "utf8");
      const yeni = eski.replace(/((?:tema|style)\.(?:js|css)|dipnot-veri\.js|magaza(?:-veri)?\.js)\?v=[^"'&]+/g, "$1?v=" + damga);
      if (yeni !== eski) {
        fs.writeFileSync(p, yeni, "utf8");
        sayi += 1;
      }
    }
  })(DEST);
  console.log("Sürüm damgası:", damga, "| güncellenen sayfa:", sayi);
}

// ---------------- Kök sayfalarda CSS/JS sürüm damgası ----------------
// Ana sayfa ve makale sayfaları style.css/script.js dosyalarını sürümsüz
// çağırıyordu; tarayıcı bir kez indirdiği eski dosyayı aylarca kullanabiliyordu.
function kokSayfaDamgala() {
  const betik = path.join(SITE, "kitaplik-araci", "surum-damgala.js");
  if (!fs.existsSync(betik)) return;
  const r = childProcess.spawnSync(process.execPath, [betik], {
    cwd: SITE,
    encoding: "utf8",
    windowsHide: true
  });
  if (r.status === 0 && r.stdout) console.log(r.stdout.trim());
}

// ---------------- yerel-yonlendir.js temizle ----------------
// Kaynak şablon her sayfaya yerel-yonlendir.js ekliyor; bu betik yalnızca
// kütüphanenin yerel geliştirme düzeninde (file:// / 127.0.0.1) gerekli.
// Sitede dosya kopyalanmadığı için script etiketi kaldırılır.
function yerelYonlendirTemizle() {
  let sayi = 0;
  (function gez(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { gez(p); continue; }
      if (!/\.html$/i.test(e.name)) continue;
      const eski = fs.readFileSync(p, "utf8");
      if (!eski.includes("yerel-yonlendir.js")) continue;
      const yeni = eski.replace(/^[ \t]*<script[^>]*yerel-yonlendir\.js[^>]*>\s*<\/script>\r?\n?/gim, "");
      if (yeni !== eski) {
        fs.writeFileSync(p, yeni, "utf8");
        sayi += 1;
      }
    }
  })(DEST);
  console.log("yerel-yonlendir temizlenen sayfa:", sayi);
}

// ---------------- Kapak görsellerini küçült ----------------
// Kaynaktaki yüksek çözünürlüklü kapaklar siteye olduğu gibi kopyalanınca
// ana sayfa gereksiz yere ağırlaşıyordu. Python + Pillow varsa kapaklar
// 640 px genişliğe indirilir; yoksa üretim sessizce devam eder.
function kapaklariDaralt() {
  const betik = path.join(SITE, "kitaplik-araci", "gorsel-daralt.py");
  if (!fs.existsSync(betik)) return;
  const r = childProcess.spawnSync("python", [betik], {
    cwd: SITE,
    encoding: "utf8",
    windowsHide: true
  });
  if (r.error || r.status !== 0) {
    console.warn("Kapak daraltma atlandı (Python/Pillow yok olabilir).");
    return;
  }
  const satir = (r.stdout || "").trim().split("\n").filter(Boolean).pop();
  if (satir) console.log(satir.trim());
}

// ---------------- Çalıştır ----------------
temizle();
kopyala();

const veriMap = {};
const veriListe = [];
for (const k of kitaplar) {
  const v = kitapVerisi(k);
  v.icindekiler = icindekilerOku(k.slug);
  v.icindekilerEn = icindekilerOku(k.slug, "en");
  veriMap[k.slug] = v;
  veriListe.push(v);
  kilitliLinkTemizle(k.slug, v.ucretsiz);
  bolumSayisiDuzelt(k.slug, v.bolum);
  kitapMainEkle(k.slug);
  kilitliBolumYerTutucu(k, v);
  onizlemeUret(k, v, v.icindekiler);

  // İngilizce baskı (en/<slug>/): aynı %10 önizleme kuralı.
  const en = enKitaplar[k.slug];
  if (en && fs.existsSync(path.join(DEST, "en", k.slug, "index.html"))) {
    const veBolum = Number(en.bolum) || v.bolum;
    const ve = {
      slug: k.slug,
      ad: en.ad,
      alt: en.alt,
      kategori: en.kategori,
      aciklama: en.aciklama,
      bolum: veBolum,
      ucretsiz: ucretsizSayisi(veBolum),
      magaza: magazaBirlestirEn(k.slug),
      satisVar: satisVarMi(magazaBirlestirEn(k.slug))
    };
    ve.yuzde = Math.round((ve.ucretsiz / (veBolum || 1)) * 100);
    kilitliLinkTemizle(k.slug, ve.ucretsiz, "en");
    bolumSayisiDuzelt(k.slug, veBolum, "en");
    kitapMainEkle(k.slug, "en");
    kilitliBolumYerTutucuEn(k.slug, en.ad, ve.ucretsiz, veBolum);
    onizlemeUretEn(k, ve, v.icindekilerEn);
    console.log("  EN", k.slug, "->", veBolum, "chapters, free:", ve.ucretsiz, "(%" + ve.yuzde + ")");
  }
}

fontYoluDuzelt();
yerelYonlendirTemizle();
erisimEkle(veriMap);
satisScriptEkle();
anaIndexGuncelle();
adminUret(veriListe);
portalBaglantilariDuzelt();
ikonlariEkle();
sitemapGuncelle();
surumDamgala();
kokSayfaDamgala();
kapaklariDaralt();

console.log("Bitti. Hedef:", DEST);
