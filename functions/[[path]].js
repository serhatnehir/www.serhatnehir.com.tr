// ------------------------------------------------------------------
// Cloudflare Pages Functions — erişim kontrolü ve gerçek 404
// _redirects 404 kodunu desteklemediği için engelleme burada yapılır.
// Yalnızca var olmayan/engellenen yolları etkiler; mevcut sayfalar
// doğrudan statik varlık olarak servis edilir.
// ------------------------------------------------------------------

// Yayında asla erişilmemesi gereken yollar.
const ENGELLI = [
  /^\/kitaplik-araci(\/|$)/i,
  /^\/admin(\/|$)/i,
  /^\/ATIK(\/|$)/i,
  /^\/Google Play Store(\/|$)/i,
  /^\/Apple App Store(\/|$)/i,
  /^\/functions(\/|$)/i
];

// Yayında asla erişilmemesi gereken dosya adları.
const ENGELLI_DOSYA = [
  /^\/_headers$/i,
  /^\/_redirects$/i,
  /^\/_worker\.js$/i,
  /^\/\.htaccess$/i,
  /^\/\.env(\.|$)/i,
  /^\/Veri Tabanı\.txt$/i,
  /^\/\.git(\/|$)/i,
  /\.(rules|bat|ps1|vbs|py|pyc|md|ya?ml|lock)$/i
];

function engelliMi(yol) {
  return ENGELLI.some((re) => re.test(yol)) || ENGELLI_DOSYA.some((re) => re.test(yol));
}

function htmlYanit(govde, durum) {
  return new Response(govde, {
    status: durum,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "x-content-type-options": "nosniff"
    }
  });
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const yol = decodeURIComponent(url.pathname);

  // 1) Hassas yollar: herkese 404 (varlık var olsa bile).
  if (engelliMi(yol)) {
    const sayfa = await context.env.ASSETS.fetch(new URL("/404.html", url));
    const govde = sayfa.ok ? await sayfa.text() : "<!doctype html><title>404</title><h1>404 — Bulunamadı</h1>";
    return htmlYanit(govde, 404);
  }

  // 2) Normal akış: statik varlık servis edilsin.
  const yanit = await context.next();
  if (yanit.status !== 404) return yanit;

  // 3) Bulunamayan yol: gerçek 404 sayfası ve 404 durum kodu.
  const sayfa = await context.env.ASSETS.fetch(new URL("/404.html", url));
  const govde = sayfa.ok ? await sayfa.text() : "<!doctype html><title>404</title><h1>404 — Bulunamadı</h1>";
  return htmlYanit(govde, 404);
}
