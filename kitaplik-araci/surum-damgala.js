const fs = require("fs");
const path = require("path");

const damga = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 12);
const kok = process.cwd();

function gez(d, derinlik) {
  if (derinlik > 1) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (["kitaplik", "node_modules", ".git", "kitaplik-araci"].includes(e.name)) continue;
      gez(p, derinlik + 1);
      continue;
    }
    if (!/\.html$/i.test(e.name)) continue;
    const eski = fs.readFileSync(p, "utf8");
    const yeni = eski
      .replace(/(href="[^"]*css\/style\.css)(\?v=[^"]*)?(")/g, "$1?v=" + damga + "$3")
      .replace(/(href="[^"]*css\/bootstrap\.css)(\?v=[^"]*)?(")/g, "$1?v=" + damga + "$3")
      .replace(/(href="[^"]*css\/fonts\.css)(\?v=[^"]*)?(")/g, "$1?v=" + damga + "$3")
      .replace(/(href="[^"]*css\/poppins\.css)(\?v=[^"]*)?(")/g, "$1?v=" + damga + "$3")
      .replace(/(src="[^"]*js\/script\.js)(\?v=[^"]*)?(")/g, "$1?v=" + damga + "$3")
      .replace(/(src="[^"]*js\/core\.min\.js)(\?v=[^"]*)?(")/g, "$1?v=" + damga + "$3");
    if (yeni !== eski) fs.writeFileSync(p, yeni, "utf8");
  }
}

gez(kok, 0);
console.log("CSS/JS sürüm damgası:", damga);
