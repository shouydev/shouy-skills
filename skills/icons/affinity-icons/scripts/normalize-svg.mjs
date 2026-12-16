#!/usr/bin/env node
// Turns SVGs exported by Affinity into clean, single-color SVGs. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const USAGE = 'Usage: node normalize-svg.mjs <input-folder> <output-folder> [--canvas 24] [--padding 0] [--pixel]';
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const round = (n) => String(Number(n.toFixed(3)));

const parseAttributes = (text) =>
  Object.fromEntries([...text.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

const parseStyle = (text = '') =>
  Object.fromEntries(text.split(';').filter(Boolean).map((pair) => pair.split(':').map((s) => s.trim())));

// Only translations are accepted: that is what Affinity adds when exporting an artboard.
function parseTranslation(transform) {
  if (!transform) return [0, 0];
  const v = transform.match(/^matrix\(([^)]+)\)$/)?.[1].split(/[\s,]+/).map(Number);
  if (v?.length !== 6 || v.some(Number.isNaN) || v[0] !== 1 || v[1] !== 0 || v[2] !== 0 || v[3] !== 1) {
    throw new Error(`unsupported transform: ${transform}`);
  }
  return [v[4], v[5]];
}

function parsePath(d, dx, dy, canvas, padding) {
  if (/[^MLCZ\d\s,.\-e]/.test(d)) throw new Error('the path uses commands other than M, L, C and Z');
  return [...d.matchAll(/([MLCZ])([^MLCZ]*)/g)].map(([, command, args]) => ({
    command,
    values: (args.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map((raw, i) => {
      const value = Number(raw) + (i % 2 ? dy : dx);
      if (value < padding - 0.001 || value > canvas - padding + 0.001) {
        throw new Error(`point outside the live area: ${round(value)}`);
      }
      return value;
    }),
  }));
}

// Pixel art: whole-number points joined by horizontal or vertical edges.
function checkPixels(segments) {
  let start, point;
  const edge = (to) => {
    if (point[0] !== to[0] && point[1] !== to[1]) throw new Error(`diagonal edge at ${point} -> ${to}`);
    point = to;
  };
  for (const { command, values } of segments) {
    if (command === 'C') throw new Error('curves are not allowed in pixel mode');
    if (command === 'Z') { edge(start); continue; }
    for (let i = 0; i < values.length; i += 2) {
      const to = [values[i], values[i + 1]].map((n) => Number(n.toFixed(3)));
      if (!to.every(Number.isInteger)) throw new Error(`point off the pixel grid: ${to}`);
      if (command === 'M' && i === 0) start = point = to;
      else edge(to);
    }
  }
}

const serialize = (segments) =>
  segments.map(({ command, values }) => command + values.map(round).join(' ')).join('');

export function normalize(svg, { canvas = 24, padding = 0, pixel = false } = {}) {
  const stack = [[0, 0]];
  const paths = [];
  let root = {};

  for (const [, closing, tag, text, empty] of svg.matchAll(/<(\/?)([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g)) {
    if (closing) {
      if (tag === 'g') stack.pop();
      continue;
    }
    const attributes = parseAttributes(text);
    const style = parseStyle(attributes.style);
    const [x, y] = stack.at(-1);

    if (tag === 'svg') {
      if (attributes.viewBox !== `0 0 ${canvas} ${canvas}`) throw new Error(`unexpected viewBox: ${attributes.viewBox}`);
      root = style;
    } else if (tag === 'g') {
      const [dx, dy] = parseTranslation(attributes.transform);
      if (!empty) stack.push([x + dx, y + dy]);
    } else if (tag === 'rect' && style.fill === 'none' && !style.stroke) {
      continue; // transparent artboard background
    } else if (tag === 'path') {
      const [dx, dy] = parseTranslation(attributes.transform);
      const filled = style.fill !== 'none';
      const stroked = Boolean(style.stroke) && style.stroke !== 'none';
      if (!filled && !stroked) continue;
      if (pixel && stroked) throw new Error('strokes are not allowed in pixel mode');

      const paint = { fill: filled ? 'currentColor' : 'none' };
      if (filled && root['fill-rule'] === 'evenodd') paint['fill-rule'] = 'evenodd';
      if (stroked) {
        const all = { ...root, ...style };
        paint.stroke = 'currentColor';
        paint['stroke-width'] = round(parseFloat(all['stroke-width'] ?? '1'));
        for (const key of ['stroke-linecap', 'stroke-linejoin']) if (all[key]) paint[key] = all[key];
      }
      const segments = parsePath(attributes.d, x + dx, y + dy, canvas, padding);
      if (pixel) checkPixels(segments);
      paths.push({ d: serialize(segments), paint: JSON.stringify(paint) });
    } else {
      throw new Error(`unsupported element: <${tag}> (convert the shape to curves)`);
    }
  }

  if (!paths.length) throw new Error('no visible path');
  if (new Set(paths.map((p) => p.paint)).size > 1) throw new Error('mixed fill or stroke styles');

  const attributes = { ...JSON.parse(paths[0].paint), ...(pixel && { 'shape-rendering': 'crispEdges' }) };
  const paint = Object.entries(attributes).map(([k, v]) => `${k}="${v}"`).join(' ');
  const body = paths.map((p) => `<path d="${p.d}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvas} ${canvas}" ${paint}>${body}</svg>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      canvas: { type: 'string', default: '24' },
      padding: { type: 'string', default: '0' },
      pixel: { type: 'boolean', default: false },
      help: { type: 'boolean' },
    },
  });
  const [input, output] = positionals;
  const canvas = Number(values.canvas);
  const padding = Number(values.padding);
  if (values.help || !input || !output || !(canvas > 0) || !(padding >= 0)) {
    console.log(USAGE);
    process.exit(values.help ? 0 : 2);
  }
  fs.mkdirSync(output, { recursive: true });
  let errors = 0;
  for (const file of fs.readdirSync(input).filter((f) => f.endsWith('.svg')).sort()) {
    try {
      if (!NAME.test(file.slice(0, -4))) throw new Error('the name is not kebab-case');
      const svg = normalize(fs.readFileSync(path.join(input, file), 'utf8'), { canvas, padding, pixel: values.pixel });
      fs.writeFileSync(path.join(output, file), svg);
      console.log(`ok     ${file}`);
    } catch (error) {
      errors++;
      console.error(`error  ${file}: ${error.message}`);
    }
  }
  if (errors) process.exit(1);
}
