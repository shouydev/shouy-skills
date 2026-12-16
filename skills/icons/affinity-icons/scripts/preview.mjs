#!/usr/bin/env node
// Builds one HTML page with every SVG of a folder at several sizes, on light and dark. No dependencies.
import fs from 'node:fs';
import path from 'node:path';

const [input, output, sizes = '16,24,48'] = process.argv.slice(2);
if (!input || !output) {
  console.log('Usage: node preview.mjs <svg-folder> <output.html> [sizes, for example 22,33,44]');
  process.exit(input === '--help' ? 0 : 2);
}
const cells = fs.readdirSync(input).filter((f) => f.endsWith('.svg')).sort().map((file) => {
  const svg = fs.readFileSync(path.join(input, file), 'utf8').trim();
  const copies = sizes.split(',').map((s) => svg.replace('<svg ', `<svg width="${Number(s)}" height="${Number(s)}" `)).join('');
  return `<figure>${copies}<figcaption>${file.slice(0, -4)}</figcaption></figure>`;
}).join('');
fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
fs.writeFileSync(output, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Icon preview</title>
<style>body{margin:0;font:12px system-ui}section{display:flex;flex-wrap:wrap;gap:24px;padding:24px}figure{margin:0;display:flex;flex-wrap:wrap;gap:16px;align-items:center}figcaption{flex-basis:100%}.dark{background:#111;color:#f0f0f0}</style>
<section>${cells}</section><section class="dark">${cells}</section></html>\n`);
console.log(output);
