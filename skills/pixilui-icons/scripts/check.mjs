import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

function cssBlocks(css) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out = [];
  let at = 0;
  for (let open = text.indexOf("{", at); open >= 0; open = text.indexOf("{", at)) {
    let depth = 1;
    let end = open + 1;
    for (; depth > 0 && end < text.length; end++) depth += text[end] === "{" ? 1 : text[end] === "}" ? -1 : 0;
    if (depth) throw new Error(`the CSS has an open block at "${text.slice(at, at + 40)}"`);
    out.push([text.slice(at, open).trim(), text.slice(open + 1, end - 1)]);
    at = end;
  }
  return out;
}

var HOVER = ":is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])";
var files = process.argv.slice(2);
if (!files.length) throw new Error("Usage: node scripts/check.mjs <file.svg> [more.svg]");
var SHARED = /* @__PURE__ */ new Set(["pxi-draw", "pxi-redraw", "pxi-rdraw", "pxi-pop", "pxi-pop0", "pxi-twinkle"]);
var failed = false;
for (const file of files) {
  const id = path.basename(file, ".svg");
  const wrong = [];
  const look = [];
  const svg = fs.readFileSync(file, "utf8").replace(' xmlns="http://www.w3.org/2000/svg"', "").trim();
  const root = `<svg class="pxi pxi-${id}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) wrong.push(`the file name is the id: lowercase words with hyphens, not "${id}"`);
  if (!svg.startsWith(root)) wrong.push(`the <svg> tag must be exactly:
    ${root}`);
  const css = /<style>([\s\S]*?)<\/style>/.exec(svg)?.[1];
  const body = svg.slice(svg.indexOf("</style>") + 8).replace(/<\/svg>$/, "");
  if (css === void 0) wrong.push("no <style> inside the <svg>: the motion belongs in the file");
  else {
    let blocks = [];
    try {
      blocks = cssBlocks(css);
    } catch (error) {
      wrong.push(error.message);
    }
    const own = `.pxi-${id}`;
    const moving = (head) => /^@media\s*\(prefers-reduced-motion:\s*no-preference\)$/.test(head);
    const motion = blocks.filter(([head]) => moving(head)).map(([, rule]) => rule).join("");
    if (!motion) wrong.push("no @media (prefers-reduced-motion:no-preference) block: nothing moves");
    for (const [head, rule] of blocks) {
      if (moving(head)) continue;
      if (head.startsWith("@")) wrong.push(`${head.slice(0, 40)} belongs inside the reduced-motion block`);
      else if (/(?:^|;)\s*(?:animation|transition)\s*:/.test(rule)) wrong.push(`"${head}" moves outside the reduced-motion block`);
      const switches = /^\[data-state=[a-z]+\]$/.test(head) && rule.split(";").every((d) => !d.trim() || d.trim().startsWith("--pxi-"));
      if (!head.startsWith("@") && !switches && !head.split(/,(?![^(]*\))/).every((s) => s.includes(own))) wrong.push(`"${head}" does not name ${own}, so it reaches other icons`);
    }
    if (!css.replace(/\s/g, "").includes(`${own}{stroke-width:var(--pxi-stroke,1.5)`)) wrong.push(`the first rule must be ${own}{stroke-width:var(--pxi-stroke,1.5);overflow:visible}`);
    const names = /* @__PURE__ */ new Set();
    const inner = cssBlocks(motion);
    for (const [head, rule] of inner) {
      const name = /^@keyframes\s+(\S+)$/.exec(head)?.[1];
      if (!name) {
        if (!head.includes(own)) wrong.push(`"${head}" does not name ${own}`);
        const time = /animation:[^;]*?\s(-?[\d.]+)(m?s)\b/.exec(rule);
        const s = time ? Number(time[1]) / (time[2] === "ms" ? 1e3 : 1) : 0;
        if (head.includes(":hover") && (s < 0.25 || s > 1.4)) look.push(`the hover move runs ${s}s; ours run 0.6 to 1.2`);
        continue;
      }
      names.add(name);
      if (!name.startsWith(`pxi-${id}-`) && !SHARED.has(name)) wrong.push(`@keyframes ${name} must start with pxi-${id}-, or it replaces another icon's`);
      for (const [, frame] of cssBlocks(rule)) {
        for (const decl of frame.split(";").map((d) => d.trim()).filter(Boolean)) {
          const prop = decl.slice(0, decl.indexOf(":")).trim();
          if (!["transform", "opacity", "stroke-dashoffset", "animation-timing-function"].includes(prop)) wrong.push(`${name} animates ${prop}; only transform, opacity and stroke-dashoffset stay smooth`);
          for (const [, value] of decl.matchAll(/scale[XY]?\(([^)]*)\)/g)) if (value.split(",").some((v) => Math.abs(Number(v)) > 1.35)) look.push(`${name} scales to ${value}; past 1.2 the line looks fat`);
        }
      }
    }
    if (motion && !motion.replace(/\s/g, "").includes(HOVER.replace(/\s/g, ""))) wrong.push(`the hover trigger must be exactly:
    ${HOVER}`);
    for (const used of css.matchAll(/animation:\s*([\w-]+)/g)) if (!names.has(used[1]) && used[1] !== "none") wrong.push(`animation ${used[1]} has no @keyframes`);
    if (/(?<![-\w])infinite(?![-\w])/.test(css) && !/\[data-pxi-paused\][^{}]*\{\s*animation-play-state:\s*paused\s*!important/.test(css)) wrong.push(`a loop also needs [data-pxi-paused] ${own} *{animation-play-state:paused!important}`);
    if (/#[0-9a-f]{3,8}\b|\brgba?\(|\boklch\(|\bhsla?\(/i.test(css + body)) wrong.push("a color is written in; the icon takes the text color");
    const classes = new Set([...body.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(" ")));
    for (const [, c] of css.matchAll(/\.([a-z][\w-]*)/gi)) if (!/^(pxi|q\w$)/.test(c) && !classes.has(c)) wrong.push(`the CSS moves .${c}, and no shape has that class`);
  }
  for (const [, tag] of body.matchAll(/<(\w+)/g)) if (tag !== "path" && tag !== "g") wrong.push(`<${tag}>: draw with <path> inside optional <g>`);
  for (const [, name] of body.matchAll(/\s([\w:-]+)="/g)) if (!["class", "d", "pathLength", "style"].includes(name)) wrong.push(`${name}="" on a shape; the root and the CSS set the look`);
  if (/\d\.\d{3,}/.test(body)) wrong.push("more than two decimals in a path");
  const paths = (body.match(/<path/g) ?? []).length;
  if (paths > 7) look.push(`${paths} paths; most of ours have two to five`);
  for (const [, x, y] of body.matchAll(/[ML]\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/g)) if ([x, y].some((v) => Number(v) < 1.5 || Number(v) > 22.5)) look.push(`a point sits at ${x} ${y}; keep the drawing between 2 and 22`);
  const size = zlib.gzipSync(svg).length;
  if (size > 1400) look.push(`${size} bytes gzipped; aim for under 1,000`);
  console.log(`${wrong.length ? "✗" : "✓"} ${id}`);
  for (const line of new Set(wrong)) console.log(`  fix:  ${line}`);
  for (const line of new Set(look)) console.log(`  look: ${line}`);
  failed ||= wrong.length > 0;
}
if (!failed) console.log("The file is right. Whether the drawing is good is for your eyes: node scripts/preview.mjs <file.svg>");
process.exit(failed ? 1 : 0);
