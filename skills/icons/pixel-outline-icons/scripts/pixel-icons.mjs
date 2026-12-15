#!/usr/bin/env node
// Validates, exports and previews 11×11 pixel icons written as text. No dependencies.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, statSync } from "node:fs";
import { join, basename, dirname, resolve } from "node:path";

const N = 11;
const USAGE = `Usage:
  node pixel-icons.mjs check   <folder|file.txt>
  node pixel-icons.mjs build   <folder|file.txt> --out <folder> [--size 22]
  node pixel-icons.mjs preview <folder|file.txt> --out <file.html>`;
const exit = (msg) => { console.error(msg); process.exit(2); };

const [cmd, src, ...rest] = process.argv.slice(2);
const opt = (k, d) => { const i = rest.indexOf(k); return i < 0 ? d : rest[i + 1]; };
if (!["check", "build", "preview"].includes(cmd) || !src) exit(USAGE);

const load = (p) => {
  let st; try { st = statSync(p); } catch { exit(`Not found: ${p}`); }
  const files = st.isDirectory() ? readdirSync(p).filter((f) => f.endsWith(".txt")).sort().map((f) => join(p, f)) : [p];
  if (!files.length) exit(`No .txt files in ${p}`);
  return files.map((f) => ({ name: basename(f, ".txt"), rows: readFileSync(f, "utf8").replace(/^\uFEFF/, "").replace(/\r/g, "").replace(/\n+$/, "").split("\n") }));
};

const validate = ({ name, rows }) => {
  const err = [], warn = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) err.push("the name must be lowercase with hyphens");
  if (rows.length !== N) err.push(`has ${rows.length} rows, expected ${N}`);
  rows.forEach((r, y) => {
    if (r.length !== N) err.push(`row ${y + 1} has ${r.length} columns, expected ${N}`);
    if (/[^.#]/.test(r)) err.push(`row ${y + 1} has characters other than "." and "#"`);
  });
  if (err.length) return { err, warn };
  const on = (x, y) => rows[y]?.[x] === "#", px = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (on(x, y)) px.push([x, y]);
  if (!px.length) return { err: ["is empty"], warn };
  for (const [x, y] of px) {
    if (on(x + 1, y) && on(x, y + 1) && on(x + 1, y + 1)) warn.push(`2×2 block at column ${x + 1}, row ${y + 1}: only fine where a diagonal meets a corner`);
    let v = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if ((i || j) && on(x + i, y + j)) v++;
    if (!v) warn.push(`lone pixel at column ${x + 1}, row ${y + 1}`);
  }
  const xs = px.map((p) => p[0]), ys = px.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  if (Math.max(w, h) < 7) warn.push(`only covers ${w}×${h}: it will look small next to the others`);
  if (Math.abs(x0 - (N - 1 - x1)) > 1 || Math.abs(y0 - (N - 1 - y1)) > 1) warn.push("is off-center by more than 1 pixel");
  return { err, warn };
};

const path = (rows) => rows.map((r, y) => [...r.matchAll(/#+/g)].map((m) => `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`).join("")).join("");
const svg = (rows, size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${N} ${N}" width="${size}" height="${size}" fill="currentColor" shape-rendering="crispEdges"><path d="${path(rows)}"/></svg>`;

const icons = load(src);
let errors = 0;
for (const ic of icons) {
  const { err, warn } = validate(ic); errors += err.length;
  if (cmd === "check") console.log(`\n${ic.name}${err.length ? "  ERROR" : warn.length ? "  warning" : "  ok"}\n${ic.rows.map((r) => "  " + r.replace(/#/g, "██").replace(/\./g, "· ")).join("\n")}`);
  for (const m of err) console.log(`  ERROR ${ic.name}: ${m}`);
  if (cmd === "check") for (const m of warn) console.log(`  warning ${ic.name}: ${m}`);
}
if (errors) { console.error(`\n${errors} error(s). Fix them before exporting.`); process.exit(1); }

if (cmd === "check") console.log(`\n${icons.length} valid icon(s).`);
else {
  const out = opt("--out"); if (!out) exit(USAGE);
  if (cmd === "build") {
    const size = Number(opt("--size", 22)); if (!(size > 0)) exit("--size must be a number greater than 0");
    mkdirSync(out, { recursive: true });
    for (const ic of icons) writeFileSync(join(out, `${ic.name}.svg`), svg(ic.rows, size) + "\n");
  } else {
    mkdirSync(dirname(resolve(out)), { recursive: true });
    const cells = icons.map((ic) => `<figure><span class="g">${svg(ic.rows, 44)}</span><span class="s">${svg(ic.rows, 27)}</span><figcaption>${ic.name}</figcaption></figure>`).join("");
    writeFileSync(out, `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Icon preview</title>
<style>body{margin:0;font:12px ui-monospace,monospace}section{padding:24px;display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}
.c{background:#fff;color:#0d0d0d}.o{background:#111;color:#f0f0f0}figure{margin:0;padding:16px 8px;border:1px solid #8884;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px}
svg{display:block}figcaption{flex-basis:100%;text-align:center;opacity:.6}</style>
<section class="c">${cells}</section><section class="o">${cells}</section>
<script>const d=devicePixelRatio||1;for(const[c,p]of[["g",4],["s",2.5]])for(const s of document.querySelectorAll("."+c+" svg")){const z=${N}*Math.max(1,Math.round(p*d))/d;s.setAttribute("width",z);s.setAttribute("height",z)}</script></html>\n`);
  }
  console.log(`${icons.length} icon(s) in ${out}`);
}
