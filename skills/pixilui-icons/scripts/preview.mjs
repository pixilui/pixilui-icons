import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

var config = { "name": "pixilui", "title": "PixilUI", "siteUrl": "https://pixilui.com", "iconsUrl": "https://icons.pixilui.com", "installDir": "components/pixilui" };

var args = process.argv.slice(2);
var option = (name) => args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : void 0;
var file = args[0];
if (!file || file.startsWith("--")) throw new Error("Usage: node scripts/preview.mjs <file.svg> [--beside id,id] [--out preview.html]");
var id = path.basename(file, ".svg");
var examples = fileURLToPath(new URL("../examples/", import.meta.url));
var pkg = path.resolve("node_modules/@pixilui/icons/svg");
var read = async (name) => {
  for (const dir of [examples, pkg]) if (fs.existsSync(path.join(dir, `${name}.svg`))) return fs.readFileSync(path.join(dir, `${name}.svg`), "utf8");
  const res = await fetch(`${config.iconsUrl}/svg/${name}.svg`);
  if (!res.ok) throw new Error(`no icon named ${name}`);
  return res.text();
};
var names = option("beside")?.split(",") ?? fs.readdirSync(examples).filter((f) => f.endsWith(".svg")).slice(0, 5).map((f) => f.slice(0, -4));
var mine = fs.readFileSync(file, "utf8");
var all = [...await Promise.all(names.map(async (n) => [n, await read(n)]))];
all.splice(Math.ceil(all.length / 2), 0, [id, mine]);
var states = [...new Set([...mine.matchAll(/\[data-state=["']?([\w-]+)["']?\]/g)].map((m) => m[1]))];
var row = (size) => `<div class="row">${all.map(([n, svg]) => `<button style="--s:${size}px" title="${n}">${svg}</button>`).join("")}<span>${size} px</span></div>`;
var frames = Array.from({ length: 10 }, (_, n) => `<div class="frame" data-pxi-play data-at="${n / 9}">${mine}</div>`).join("");
var panel = (theme) => `<section class="${theme}">
<h2>${id} is in the middle${all.length > 1 ? `, beside ${names.join(", ")}` : ""}. Hover to play.</h2>
${[16, 20, 24, 64].map(row).join("")}
<h2>The move in ten frames, first to last</h2><div class="row">${frames}</div>
${states.length ? `<h2>States, still</h2><div class="row">${states.map((s) => `<div class="frame still" data-state="${s}">${mine}<small>${s}</small></div>`).join("")}</div>` : ""}
</section>`;
var html = `<!doctype html><meta charset="utf-8"><title>${id}</title><style>
body{margin:0;font:13px/20px system-ui,sans-serif}section{padding:24px 32px}.light{background:#fff;color:#171717}.dark{background:#0b0b0c;color:#f4f4f5}
h2{font-size:13px;font-weight:400;opacity:.65;margin:16px 0 8px}.row{display:flex;align-items:center;gap:12px}button{all:unset;display:grid;place-items:center;width:88px;height:calc(var(--s) + 16px)}button svg{width:var(--s);height:var(--s)}
span{opacity:.65}.frame{width:76px;height:76px;display:grid;place-items:center}.frame svg{width:56px;height:56px}.still *{animation:none!important;transition:none!important}
</style>${panel("light")}${panel("dark")}<script>
for (const f of document.querySelectorAll("[data-at]")) {
  const moves = f.getAnimations({ subtree: true });
  const end = Math.max(...moves.map((a) => a.effect.getComputedTiming().endTime).filter(Number.isFinite), 1);
  for (const a of moves) { a.pause(); a.currentTime = Math.min(f.dataset.at * end, end - 0.01); }
}
</script>`;
var out = path.resolve(option("out") ?? `${id}.preview.html`);
fs.writeFileSync(out, html);
console.log(`Wrote ${out}`);
try {
  const from = createRequire(path.resolve("package.json"));
  const { chromium } = ["playwright", "@playwright/test"].map((n) => {
    try {
      return from(n);
    } catch {
      return void 0;
    }
  }).find(Boolean);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 960, height: 600 }, deviceScaleFactor: 2 });
  await page.goto(`file://${out}`);
  await page.screenshot({ path: out.replace(/\.html$/, ".png"), fullPage: true });
  await browser.close();
  console.log(`Wrote ${out.replace(/\.html$/, ".png")}`);
} catch {
  console.log("Open it in a browser and take a screenshot. (With Playwright in this project the script takes one itself.)");
}
