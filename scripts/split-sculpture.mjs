#!/usr/bin/env node
/*
 * Splits the blue sculpture into its two letters for the opening's join (owner, 28/11/2026: the silver C
 * comes from the left, the blue C from the right, and they meet). Every pixel of the original goes to
 * exactly one layer with its own colour and alpha, so the two layers stacked are the original. Where one
 * C passes in front of the other, the C behind has a gap: the artwork has nothing there.
 *
 * No retouching or AI: a binary mask by colour (confident blue enamel vs. confident chrome), ambiguous
 * pixels take the label of the nearest confident one, and small blue islands inside the chrome (its
 * reflections) go back to the chrome.
 *
 *   node scripts/split-sculpture.mjs              writes public/brand/codice-sculpture-blue-{left,right}-{360,680}.webp + .json
 *   node scripts/split-sculpture.mjs --preview D  writes PNG previews to D only (nothing in the repository)
 *   node scripts/split-sculpture.mjs --liquid     writes only the liquid copies (see bakeLiquid), with --preview D to D
 */
import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const sourcePath = 'public/brand/codice-sculpture-blue.png';
const widths = [360, 680];
const BLUE_MIN = 55;     // b - max(r, g) above this, with enough light: enamel
const CHROME_MAX = 18;   // b - max(r, g) below this: chrome
const ISLAND_MAX = 2500; // blue components smaller than this (px at 1254) are reflections on the chrome
const CHROME_ISLAND_MAX = 40000; // chrome components smaller than this are highlights on the enamel

const liquidOnly = process.argv.includes('--liquid');
const previewIndex = process.argv.indexOf('--preview');
const previewDir = previewIndex > -1 ? path.resolve(process.argv[previewIndex + 1]) : null;

const sha256 = buffer => createHash('sha256').update(buffer).digest('hex');
const source = await readFile(path.join(root, sourcePath));
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const N = W * H;

// 0 = transparent, 1 = chrome, 2 = blue, 3 = undecided
const label = new Uint8Array(N);
for (let i = 0; i < N; i++) {
  const o = i * 4, r = data[o], g = data[o + 1], b = data[o + 2], a = data[o + 3];
  if (a === 0) continue;
  const lead = b - Math.max(r, g);
  label[i] = lead > BLUE_MIN && b > 70 ? 2 : lead < CHROME_MAX ? 1 : 3;
}

// Small islands are the other material's lights: blue reflections on the chrome, white highlights on
// the enamel. The real letters are one large component each.
const seen = new Uint8Array(N);
const stack = new Int32Array(N);
const dropIslands = (target, limit) => {
  seen.fill(0);
  for (let start = 0; start < N; start++) {
    if (label[start] !== target || seen[start]) continue;
    const members = [];
    let top = 0; stack[top++] = start; seen[start] = 1;
    while (top) {
      const i = stack[--top]; members.push(i);
      const x = i % W, y = (i - x) / W;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
        const j = ny * W + nx;
        if (label[j] === target && !seen[j]) { seen[j] = 1; stack[top++] = j; }
      }
    }
    if (members.length < limit) for (const i of members) label[i] = 3;
  }
};
dropIslands(2, ISLAND_MAX);
dropIslands(1, CHROME_ISLAND_MAX);

// Undecided pixels take the nearest decided label (multi-source breadth-first growth).
let frontier = [];
for (let i = 0; i < N; i++) if (label[i] === 1 || label[i] === 2) frontier.push(i);
while (frontier.length) {
  const next = [];
  for (const i of frontier) {
    const x = i % W, y = (i - x) / W;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (label[j] === 3) { label[j] = label[i]; next.push(j); }
    }
  }
  frontier = next;
}

const layer = keep => {
  const out = Buffer.from(data);
  for (let i = 0; i < N; i++) if (label[i] !== keep) out[i * 4 + 3] = 0;
  return out;
};
const layers = { left: layer(1), right: layer(2) };

/*
 * Liquid copies (owner, 28/11/2026: "nao tem como transformar eles em liquido???"). The same letter run once
 * through a fixed SVG filter, rendered here by librsvg so the browser never runs a filter: fractal noise
 * displaces the letter (a ripple) and a goo pass (blur, then a steep alpha curve) melts its edges into drops,
 * with the sharp letter composited back inside. The canvas is 30% larger than the letter so the drops are
 * not cut; hero-sculpture.css sets the liquid image 15% past each side of the letter's box. The noise
 * frequency, displacement (24% of the letter) and blur (4%) scale with the file, so every width shows the same
 * drop; librsvg reads them in pixels.
 */
const LIQUID_PAD = .15;
const liquidCanvas = size => Math.round(size * (1 + LIQUID_PAD * 2));
const bakeLiquid = async (raw, size, seed) => {
  const letter = await sharp(raw, { raw: { width: W, height: H, channels: 4 } }).resize(size, size, { kernel: 'lanczos3' }).png().toBuffer();
  const canvas = liquidCanvas(size), pad = (canvas - size) / 2;
  const fx = (.009 * 340 / size).toFixed(5), fy = (.014 * 340 / size).toFixed(5);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${canvas}" height="${canvas}" viewBox="0 0 ${canvas} ${canvas}">
  <defs><filter id="liquid" x="-.25" y="-.25" width="1.5" height="1.5" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="${fx} ${fy}" numOctaves="2" seed="${seed}" result="noise"/>
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="${(.24 * size).toFixed(1)}" xChannelSelector="R" yChannelSelector="G" result="flow"/>
    <feGaussianBlur in="flow" stdDeviation="${(.04 * size).toFixed(1)}" result="soft"/>
    <feColorMatrix in="soft" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo"/>
    <feComposite in="flow" in2="goo" operator="atop" result="drops"/>
    <feMerge><feMergeNode in="goo"/><feMergeNode in="drops"/></feMerge>
  </filter></defs>
  <image x="${pad}" y="${pad}" width="${size}" height="${size}" xlink:href="data:image/png;base64,${letter.toString('base64')}" filter="url(#liquid)"/>
</svg>`;
  return sharp(Buffer.from(svg));
};
const seeds = { left: 4, right: 11 };

if (liquidOnly) {
  const createdAtUtc = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  if (previewDir) await mkdir(previewDir, { recursive: true });
  for (const [side, raw] of Object.entries(layers)) {
    for (const size of widths) {
      const image = await bakeLiquid(raw, size, seeds[side]);
      if (previewDir) { await image.flatten({ background: '#f7f9fc' }).png().toFile(path.join(previewDir, `liquid-${side}-${size}.png`)); continue; }
      const rel = `public/brand/codice-sculpture-blue-${side}-liquid-${size}.webp`;
      const buffer = await image.webp({ quality: 88, effort: 6, preset: 'picture', alphaQuality: 90 }).toBuffer();
      await writeFile(path.join(root, rel), buffer);
      const canvas = liquidCanvas(size);
      const manifest = {
        createdAtUtc,
        source: { path: sourcePath, width: W, height: H, bytes: source.length, sha256: sha256(source) },
        derivative: { path: rel, width: canvas, height: canvas, bytes: buffer.length, sha256: sha256(buffer) },
        transformations: [
          `binary colour mask keeping only the ${side === 'left' ? 'chrome (silver) C' : 'blue enamel C'}, as in codice-sculpture-blue-${side}-${size}.webp`,
          `Lanczos resize to ${size}x${size}, centred on a transparent ${canvas}x${canvas} canvas`,
          `fixed SVG filter rendered by librsvg (sharp): fractal noise (seed ${seeds[side]}) displacement and goo edges (scripts/split-sculpture.mjs, bakeLiquid)`,
          'WebP quality 88, alpha quality 90, effort 6, preset picture (sharp)',
          'no retouching or AI; shown only while the letters fly in, never at rest'
        ],
        originalBytesPreserved: true
      };
      await writeFile(path.join(root, `${rel}.json`), `${JSON.stringify(manifest, null, 2)}\n`);
      console.log(`${rel} ${buffer.length} B`);
    }
  }
  process.exit(0);
}

if (previewDir) {
  await mkdir(previewDir, { recursive: true });
  for (const [name, raw] of Object.entries(layers)) {
    await sharp(raw, { raw: { width: W, height: H, channels: 4 } })
      .flatten({ background: '#d9d9d9' }).resize(627).png().toFile(path.join(previewDir, `${name}.png`));
  }
  const apart = Buffer.alloc(W * 2 * H * 4);
  for (let y = 0; y < H; y++) {
    layers.left.copy(apart, (y * W * 2) * 4, y * W * 4, (y + 1) * W * 4);
    layers.right.copy(apart, (y * W * 2 + W) * 4, y * W * 4, (y + 1) * W * 4);
  }
  await sharp(apart, { raw: { width: W * 2, height: H, channels: 4 } })
    .flatten({ background: '#f7f9fc' }).resize(1254).png().toFile(path.join(previewDir, 'apart.png'));
  console.log(`previews in ${previewDir}`);
  process.exit(0);
}

const createdAtUtc = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
for (const [side, raw] of Object.entries(layers)) {
  for (const size of widths) {
    const rel = `public/brand/codice-sculpture-blue-${side}-${size}.webp`;
    const buffer = await sharp(raw, { raw: { width: W, height: H, channels: 4 } })
      .resize(size, size, { kernel: 'lanczos3' })
      .webp({ quality: 90, effort: 6, preset: 'picture', alphaQuality: 100 })
      .toBuffer();
    await writeFile(path.join(root, rel), buffer);
    const manifest = {
      createdAtUtc,
      source: { path: sourcePath, width: W, height: H, bytes: source.length, sha256: sha256(source) },
      derivative: { path: rel, width: size, height: size, bytes: buffer.length, sha256: sha256(buffer) },
      transformations: [
        `binary colour mask keeping only the ${side === 'left' ? 'chrome (silver) C' : 'blue enamel C'}; other pixels made transparent (scripts/split-sculpture.mjs: BLUE_MIN ${BLUE_MIN}, CHROME_MAX ${CHROME_MAX}, ISLAND_MAX ${ISLAND_MAX}, CHROME_ISLAND_MAX ${CHROME_ISLAND_MAX})`,
        `Lanczos resize to ${size}x${size}`,
        'WebP quality 90, alpha quality 100, effort 6, preset picture (sharp)',
        'no crop, retouching or AI; the two layers stacked reproduce the source'
      ],
      originalBytesPreserved: true
    };
    await writeFile(path.join(root, `${rel}.json`), `${JSON.stringify(manifest, null, 2)}\n`);
    console.log(`${rel} ${buffer.length} B`);
  }
}
