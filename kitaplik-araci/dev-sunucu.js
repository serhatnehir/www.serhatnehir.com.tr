/* ==========================================================================
   Serhat Nehir — Yerel geliştirme sunucusu (bağımlılık yok, Node yerleşik modülleri)
   Kullanım: node kitaplik-araci/dev-sunucu.js [port] [--acik]
   ========================================================================== */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const KOK = path.resolve(__dirname, "..");
const PORT = Number(process.argv[2]) || 8787;
const ACMA = process.argv.includes("--acik");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".epub": "application/epub+zip"
};

function guvenliYol(urlYolu) {
  let cozulen;
  try {
    cozulen = decodeURIComponent((urlYolu || "/").split("?")[0]);
  } catch (e) {
    return null;
  }
  if (cozulen === "/") cozulen = "/index.html";
  const tam = path.resolve(KOK, "." + cozulen);
  if (!tam.startsWith(KOK + path.sep) && tam !== KOK) return null;
  return tam;
}

const sunucu = http.createServer(function (istek, yanit) {
  if (istek.method !== "GET" && istek.method !== "HEAD") {
    yanit.writeHead(405, { "content-type": "text/plain; charset=utf-8" });
    yanit.end("Yöntem desteklenmiyor");
    return;
  }
  const hedef = guvenliYol(istek.url);
  if (!hedef) {
    yanit.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
    yanit.end("Erişim yok");
    return;
  }
  let dosya = hedef;
  try {
    let ist = fs.statSync(dosya);
    if (ist.isDirectory()) {
      dosya = path.join(dosya, "index.html");
      ist = fs.statSync(dosya);
    }
    const uzanti = path.extname(dosya).toLowerCase();
    yanit.writeHead(200, {
      "content-type": MIME[uzanti] || "application/octet-stream",
      "cache-control": "no-cache",
      "x-content-type-options": "nosniff"
    });
    if (istek.method === "HEAD") { yanit.end(); return; }
    fs.createReadStream(dosya).pipe(yanit);
  } catch (e) {
    const hataSayfa = path.join(KOK, "404.html");
    if (fs.existsSync(hataSayfa)) {
      yanit.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      yanit.end(fs.readFileSync(hataSayfa));
    } else {
      yanit.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      yanit.end("Bulunamadı");
    }
  }
});

sunucu.listen(PORT, "127.0.0.1", function () {
  const adres = "http://127.0.0.1:" + PORT + "/index.html";
  console.log("Yerel önizleme: " + adres);
  if (ACMA) {
    const komut = process.platform === "win32" ? "start" : process.platform === "darwin" ? "open" : "xdg-open";
    try {
      require("child_process")[komut === "start" ? "spawn" : "spawn"](komut, [adres], { shell: process.platform === "win32", detached: true, stdio: "ignore" }).unref();
    } catch (e) { /* tarayıcı açılamadı */ }
  }
});
