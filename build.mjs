// src/ をまとめて index.html 1枚にする。 使い方: npm install && npm run build
// src/game/ の中は、名前の順につなげて1つの大きな関数の中に入る(import はない。前のファイルの名前がそのまま使える)。
import { readFileSync as read, readdirSync, writeFileSync } from "node:fs";
import { transformSync } from "esbuild";

const dir = new URL("./src/", import.meta.url).pathname;
const out = process.argv[2] || new URL("./index.html", import.meta.url).pathname;
const game = readdirSync(dir + "game")
  .filter((f) => f.endsWith(".js"))
  .sort()
  .map((f) => read(dir + "game/" + f, "utf8"))
  .join("\n");
const js = transformSync(`(()=>{${read(dir + "vendor/three.js", "utf8")}\n${game}})();`, {
  minify: true,
  charset: "utf8",
  target: "es2021",
  legalComments: "none",
}).code.trim();
const html = read(dir + "page.html", "utf8")
  .replace(/\{\{(\w+)\}\}/g, (_, f) => read(`${dir}fonts/${f}.woff2`).toString("base64"))
  .replace("[[icon]]", () => read(dir + "icon.png").toString("base64"))
  .replace("/*GAME*/", () => js);
writeFileSync(out, html);
console.log(`${out}  ${(html.length / 1024).toFixed(0)} KB`);
