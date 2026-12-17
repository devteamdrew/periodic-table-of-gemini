// Reads guys/<SYM>/stack/ and guys/<SYM>/botstudio/ (meta.json + PNGs) and writes guys-manifest.js, which index.html loads.
// Why a generated file: from file:// the page cannot fetch() meta.json, cannot probe for missing files without console errors,
// and cannot read pixels of local images (tainted). This tool does all three and hands the page a classic <script>.
// Run after a little guy is added or changed:   node tools/sync-guys.mjs        (test: --guys <dir> --out <file>)
// Read-only on guys/. Missing or invalid entries are skipped with a message (the page then keeps the placeholder).
//
// Per style it emits:
//   sets:  pre-rendered idle frame sets, one per native size (e.g. 64 and 256), each with fps and the content bounding box
//          (alpha >= 48, union over the loop) so the page can fit the guy to the slot and swap sets by zoom level.
//   strip: (stack only) the slice strip for the live sprite-stack renderer, used when there are no frame sets.
//   still: a single PNG fallback when there are neither.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const GUYS = path.resolve(ROOT, arg('--guys') || 'guys');
const OUT = path.resolve(ROOT, arg('--out') || 'guys-manifest.js');
const rel = (f) => path.relative(ROOT, f).split(path.sep).join('/');
const num = (v) => (v == null || v === '' || isNaN(+v) ? undefined : +v);
const pick = (o, ...ks) => { for (const k of ks) { const v = k.split('.').reduce((a, p) => (a == null ? a : a[p]), o); if (v != null) return v; } };
const byNum = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const pngsIn = (dir) => fs.readdirSync(dir).filter((n) => /\.png$/i.test(n) && !n.startsWith('_')).sort(byNum);
const isDir = (p) => fs.existsSync(p) && fs.statSync(p).isDirectory();
const warn = (m) => console.warn('  ! ' + m);

// ---- minimal PNG reader (8-bit, non-interlaced; grey, RGB, palette, grey+alpha, RGBA) -> alpha bbox
function pngInfo(f) { const b = fs.readFileSync(f); if (b.toString('ascii', 1, 4) !== 'PNG') throw new Error(`${rel(f)} is not a PNG`); return { W: b.readUInt32BE(16), H: b.readUInt32BE(20) }; }
function pngAlpha(f) {
  const b = fs.readFileSync(f); let p = 8, W, H, depth, ct, il, idat = [], trns = null;
  while (p < b.length) {
    const len = b.readUInt32BE(p), type = b.toString('ascii', p + 4, p + 8), d = b.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') { W = d.readUInt32BE(0); H = d.readUInt32BE(4); depth = d[8]; ct = d[9]; il = d[12]; }
    else if (type === 'tRNS') trns = d; else if (type === 'IDAT') idat.push(d); else if (type === 'IEND') break;
    p += 12 + len;
  }
  if (depth !== 8 || il) return null;                                  // unsupported: caller falls back to the full frame
  const bpp = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[ct], raw = zlib.inflateSync(Buffer.concat(idat)), stride = W * bpp;
  const a = new Uint8Array(W * H), cur = new Uint8Array(stride), prev = new Uint8Array(stride);
  for (let y = 0, o = 0; y < H; y++) {
    const ft = raw[o++];
    for (let x = 0; x < stride; x++) {
      const l = x >= bpp ? cur[x - bpp] : 0, u = prev[x], ul = x >= bpp ? prev[x - bpp] : 0, r = raw[o++];
      let v;
      if (ft === 0) v = r; else if (ft === 1) v = r + l; else if (ft === 2) v = r + u; else if (ft === 3) v = r + ((l + u) >> 1);
      else { const pp = l + u - ul, pa = Math.abs(pp - l), pb = Math.abs(pp - u), pc = Math.abs(pp - ul); v = r + (pa <= pb && pa <= pc ? l : pb <= pc ? u : ul); }
      cur[x] = v & 255;
    }
    for (let x = 0; x < W; x++) a[y * W + x] = ct === 6 ? cur[x * 4 + 3] : ct === 4 ? cur[x * 2 + 1] : ct === 3 ? (trns && cur[x] < trns.length ? trns[cur[x]] : 255) : 255;
    prev.set(cur);
  }
  return { W, H, a };
}
function bboxOf(files, thr = 48) {
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, W, H;
  const step = Math.max(1, Math.floor(files.length / 8));                // sample the loop
  for (let i = 0; i < files.length; i += step) {
    const r = pngAlpha(files[i]); if (!r) return null; W = r.W; H = r.H;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (r.a[y * W + x] >= thr) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  return [x0 / W, y0 / H, (x1 + 1) / W, (y1 + 1) / H].map((v) => +v.toFixed(4));
}
function readMeta(dir) {
  const f = path.join(dir, 'meta.json'); if (!fs.existsSync(f)) return {};
  try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { warn(`${rel(f)}: bad JSON (${e.message})`); return {}; }
}
// frame sets: meta.frames { "64": { dir }, "256": { dir } } | meta.frames "dir/idle_00.png .. idle_23.png" | any idle* subfolder
function frameSets(dir, m, pixelated) {
  const dirs = new Set();
  const fr = pick(m, 'frames', 'idle.frames', 'animation.frames');
  if (fr && typeof fr === 'object' && !Array.isArray(fr)) for (const v of Object.values(fr)) { const d = typeof v === 'string' ? v : v && v.dir; if (d) dirs.add(path.join(dir, d.split(/[\\/]/)[0])); }
  for (const s of [fr, pick(m, 'files.idle')].flat()) if (typeof s === 'string') { const mm = s.match(/^([\w.-]+)[\\/]/); if (mm) dirs.add(path.join(dir, mm[1])); }
  for (const n of fs.readdirSync(dir)) if (/idle/i.test(n) && !/turntable/i.test(n) && isDir(path.join(dir, n))) dirs.add(path.join(dir, n));
  const fps = num(pick(m, 'fps', 'idle.fps', 'animation.fps', 'previewFrames.fps')) || 12;
  const sets = [];
  for (const d of dirs) {
    if (!isDir(d)) { warn(`${rel(d)}: listed in meta but missing`); continue; }
    const files = pngsIn(d).filter((n) => /\d/.test(n)).map((n) => path.join(d, n));
    if (files.length < 2) continue;
    const { W, H } = pngInfo(files[0]);
    if (files.some((f) => { const s = pngInfo(f); return s.W !== W || s.H !== H; })) { warn(`${rel(d)}: frames differ in size`); continue; }
    sets.push({ size: Math.max(W, H), W, H, fps, frames: files.map(rel), bbox: bboxOf(files) || [0, 0, 1, 1], pixelated });
  }
  return sets.sort((a, b) => a.size - b.size);
}
function stripOf(dir, m) {
  const list = pngsIn(dir); if (!list.length) return null;
  const named = pick(m, 'file', 'strip', 'files.strip', 'files.slices', 'files.main');
  const file = (typeof named === 'string' && /\.png$/i.test(named) && fs.existsSync(path.join(dir, named)) && named) ||
    list.find((n) => /strip|slices/i.test(n) && !/blink|normal|emissive|mask|idle/i.test(n));
  if (!file) return null;
  const f = path.join(dir, file), { W, H } = pngInfo(f);
  let slices = num(pick(m, 'slices', 'sliceCount', 'slice_count', 'layers'));
  let w = num(pick(m, 'w', 'sliceW', 'sliceWidth', 'slice.w')), h = H;
  if (file !== named && named) { slices = undefined; w = undefined; }   // meta numbers describe a different file
  if (w && W === w) w = undefined;
  if (slices && w && slices * w !== W) { if (W % w === 0) slices = W / w; else if (W % slices === 0) w = W / slices; }
  if (!slices && w) slices = W / w; if (!w && slices) w = W / slices; if (!slices && !w) { w = H; slices = W / H; }
  if (!Number.isInteger(slices) || slices * w !== W) { warn(`${rel(f)}: ${W}x${H} does not split into ${slices} slices of ${w}`); return null; }
  const o = { src: rel(f), slices, w, h };
  for (const [k, ...alts] of [['yaw', 'defaultYaw'], ['squash'], ['spacing', 'layerSpacing', 'sliceSpacing'], ['outline', 'outlineColor', 'outlineDefault'], ['scale'], ['spin']]) {
    const v = pick(m, k, ...alts); if (v != null) o[k] = Array.isArray(v) ? `rgb(${v.join(',')})` : v;
  }
  return o;
}
function stillOf(dir, m) {
  const named = pick(m, 'still', 'files.still', 'image');
  const list = pngsIn(dir).filter((n) => !/strip|slices|normal|sheet|views|blink|shadow/i.test(n));
  const file = (typeof named === 'string' && fs.existsSync(path.join(dir, named)) && named) || list.sort((a, b) => pngInfo(path.join(dir, b)).W - pngInfo(path.join(dir, a)).W)[0];
  if (!file) return null;
  const f = path.join(dir, file), { W, H } = pngInfo(f);
  return { size: Math.max(W, H), W, H, fps: 1, frames: [rel(f)], bbox: bboxOf([f]) || [0, 0, 1, 1] };
}

const out = {};
if (fs.existsSync(GUYS)) for (const sym of fs.readdirSync(GUYS).sort()) {
  const base = path.join(GUYS, sym); if (!/^[A-Z][a-z]?$/.test(sym) || !isDir(base)) continue;
  const e = {}, notes = [];
  for (const style of ['stack', 'botstudio']) {
    const d = path.join(base, style); if (!isDir(d)) { notes.push(`${style} -`); continue; }
    try {
      const m = readMeta(d), o = {};
      const sets = frameSets(d, m, style === 'stack'); if (sets.length) o.sets = sets;
      if (style === 'stack') { const s = stripOf(d, m); if (s) o.strip = s; }
      if (!o.sets && !o.strip) { const s = stillOf(d, m); if (s) { s.pixelated = style === 'stack'; o.sets = [s]; } }
      if (o.sets || o.strip) { e[style] = o; notes.push(`${style} ${o.sets ? 'frames ' + o.sets.map((s) => s.size + 'px x' + s.frames.length).join(' + ') : ''}${o.strip ? (o.sets ? ', ' : '') + 'strip ' + o.strip.slices + ' slices' : ''}`); }
      else notes.push(`${style} - (nothing usable yet)`);
    } catch (err) { warn(`${rel(d)}: ${err.message}`); notes.push(`${style} -`); }
  }
  if (Object.keys(e).length) out[sym] = e;
  console.log(`${sym}: ${notes.join(' | ')}`);
}
fs.writeFileSync(OUT, `// GENERATED by tools/sync-guys.mjs from ${rel(GUYS)}/<SYM>/{stack,botstudio}/ - do not edit by hand, re-run the tool.\nwindow.GUYS = ${JSON.stringify(out)};\n`);
console.log(`wrote ${rel(OUT)} (${Object.keys(out).length} element(s))`);
