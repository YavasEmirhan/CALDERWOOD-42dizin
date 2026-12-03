// Builds src/assets/tree-logo.bin: an inflated ("pillow") mesh of the Calderwood logo tree.
// Run: node src/tools/make-tree.mjs
// For every outline piece: smooth the traced outline, compute a signed distance field on a grid,
// triangulate the inside with marching squares (rim vertices sit exactly on the outline) and store x, y and the
// normalized distance to the rim. The browser turns that distance into a rounded height on both sides.
import fs from 'fs';
import path from 'path';
import { BLUE, ORANGE, parse } from './tree-contours.mjs';

const CELL = 0.6;            // grid size in logo pixels
const CX = 95, CY = 83;      // logo-pixel centre of the tree crop
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// closed centripetal Catmull-Rom through the traced points
function smooth(loop) {
  const pts = loop.filter((p, i) => dist(p, loop[(i + 1) % loop.length]) > 0.05);
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const t0 = 0, t1 = t0 + Math.sqrt(dist(p0, p1)), t2 = t1 + Math.sqrt(dist(p1, p2)), t3 = t2 + Math.sqrt(dist(p2, p3));
    const steps = Math.max(1, Math.ceil(dist(p1, p2) / 0.5));
    for (let s = 0; s < steps; s++) {
      const t = t1 + (t2 - t1) * s / steps, q = [0, 0];
      for (let k = 0; k < 2; k++) {
        const A1 = (t1 - t) / (t1 - t0) * p0[k] + (t - t0) / (t1 - t0) * p1[k];
        const A2 = (t2 - t) / (t2 - t1) * p1[k] + (t - t1) / (t2 - t1) * p2[k];
        const A3 = (t3 - t) / (t3 - t2) * p2[k] + (t - t2) / (t3 - t2) * p3[k];
        const B1 = (t2 - t) / (t2 - t0) * A1 + (t - t0) / (t2 - t0) * A2;
        const B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3;
        q[k] = (t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2;
      }
      out.push(q);
    }
  }
  // Taubin smoothing: takes the pixel wobble out of the traced outline without shrinking it
  let cur = out;
  for (let it = 0; it < 45; it++) for (const f of [.5, -.52]) {
    const m = cur.length; cur = cur.map((p, i) => { const a = cur[(i - 1 + m) % m], b = cur[(i + 1) % m]; return [p[0] + f * ((a[0] + b[0]) / 2 - p[0]), p[1] + f * ((a[1] + b[1]) / 2 - p[1])]; });
  }
  return cur;
}
const area = (l) => { let a = 0; for (let i = 0; i < l.length; i++) { const p = l[i], q = l[(i + 1) % l.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
const inside = (pt, l) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[i], b = l[j]; if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };

function meshPiece(loops, R, ridgeSmooth) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const l of loops) for (const p of l) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  x0 -= CELL * 2; y0 -= CELL * 2;
  const NX = Math.ceil((x1 - x0) / CELL) + 3, NY = Math.ceil((y1 - y0) / CELL) + 3;
  const segs = []; for (const l of loops) for (let i = 0; i < l.length; i++) segs.push([l[i], l[(i + 1) % l.length]]);
  const sdf = new Float32Array(NX * NY);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const px = x0 + i * CELL, py = y0 + j * CELL; let d2 = 1e9;
    for (const [a, b] of segs) {
      const vx = b[0] - a[0], vy = b[1] - a[1], wx = px - a[0], wy = py - a[1];
      let t = (wx * vx + wy * vy) / (vx * vx + vy * vy || 1); t = t < 0 ? 0 : t > 1 ? 1 : t;
      const dx = wx - vx * t, dy = wy - vy * t, q = dx * dx + dy * dy; if (q < d2) d2 = q;
    }
    let ins = false; for (const l of loops) if (inside([px, py], l)) ins = !ins;
    sdf[j * NX + i] = (ins ? 1 : -1) * Math.sqrt(d2);
  }
  // normalized distance, with the medial ridge softened on wide strokes
  let dc = new Float32Array(NX * NY);
  for (let k = 0; k < dc.length; k++) dc[k] = Math.min(Math.max(sdf[k], 0) / R, 1);
  for (let pass = 0; pass < ridgeSmooth; pass++) {
    const nd = new Float32Array(dc);
    for (let j = 1; j < NY - 1; j++) for (let i = 1; i < NX - 1; i++) {
      const k = j * NX + i; if (sdf[k] <= 0) continue;
      let s = 0, c = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = k + b * NX + a; if (sdf[q] > 0) { s += dc[q]; c++; } }
      const w = Math.min(1, Math.max(0, (dc[k] - .35) / .35)); nd[k] = dc[k] + (s / c - dc[k]) * w * w * (3 - 2 * w);
    }
    dc = nd;
  }
  const verts = [], idx = [], gridId = new Map(), edgeId = new Map();
  const gv = (i, j) => { const k = j * NX + i; if (!gridId.has(k)) { gridId.set(k, verts.length / 3); verts.push(x0 + i * CELL, y0 + j * CELL, Math.max(dc[k], 1.2 / 255)); } return gridId.get(k); };
  const ev = (i, j, vert) => { // edge from (i,j) to (i+1,j) or (i,j+1)
    const k = (j * NX + i) * 2 + (vert ? 1 : 0);
    if (!edgeId.has(k)) { const a = sdf[j * NX + i], b = vert ? sdf[(j + 1) * NX + i] : sdf[j * NX + i + 1]; const t = a / (a - b);
      edgeId.set(k, verts.length / 3); verts.push(x0 + (i + (vert ? 0 : t)) * CELL, y0 + (j + (vert ? t : 0)) * CELL, 0); }
    return edgeId.get(k);
  };
  const tri = (a, b, c) => { if (a === b || b === c || a === c) return;
    const ax = verts[a * 3], ay = verts[a * 3 + 1], bx = verts[b * 3], by = verts[b * 3 + 1], cx = verts[c * 3], cy = verts[c * 3 + 1];
    const z = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); if (Math.abs(z) < 1e-9) return;
    // y is flipped in the browser, so clockwise here = counter-clockwise there
    if (z > 0) idx.push(a, c, b); else idx.push(a, b, c);
  };
  for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) {
    const s = [sdf[j * NX + i] > 0, sdf[j * NX + i + 1] > 0, sdf[(j + 1) * NX + i + 1] > 0, sdf[(j + 1) * NX + i] > 0];
    const n = s[0] + s[1] + s[2] + s[3]; if (!n) continue;
    const corner = [() => gv(i, j), () => gv(i + 1, j), () => gv(i + 1, j + 1), () => gv(i, j + 1)];
    const edge = [() => ev(i, j, 0), () => ev(i + 1, j, 1), () => ev(i, j + 1, 0), () => ev(i, j, 1)]; // between corner k and k+1
    const ring = [];
    for (let k = 0; k < 4; k++) { if (s[k]) ring.push(corner[k]()); if (s[k] !== s[(k + 1) % 4]) ring.push(edge[k]()); }
    const saddle = n === 2 && s[0] === s[2];
    const cen = (sdf[j * NX + i] + sdf[j * NX + i + 1] + sdf[(j + 1) * NX + i + 1] + sdf[(j + 1) * NX + i]) / 4 > 0;
    if (saddle && !cen) { // two separate corners
      if (s[0]) { tri(ring[0], ring[1], ring[5]); tri(ring[3], ring[4], ring[2]); } else { tri(ring[1], ring[2], ring[0]); tri(ring[4], ring[5], ring[3]); }
    } else for (let k = 1; k < ring.length - 1; k++) tri(ring[0], ring[k], ring[k + 1]);
  }
  return { verts, idx };
}

const pieces = [];
const svgPaths = {};
for (const [src, color] of [[BLUE, 'blue'], [ORANGE, 'orange']]) {
  const loops = parse(src).map(smooth);
  svgPaths[color] = loops.map(l => 'M' + l.filter((_, i) => i % 3 === 0).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z').join('');
  const outers = loops.filter(l => !loops.some(o => o !== l && inside(l[0], o)));
  for (const o of outers) {
    const holes = loops.filter(l => l !== o && inside(l[0], o));
    const a = Math.abs(area(o));
    let cx = 0, cy = 0; for (const p of o) { cx += p[0]; cy += p[1]; } cx /= o.length; cy /= o.length;
    const kind = color === 'orange' ? 'leaf' : a > 400 ? 'body' : cy > 135 ? 'foot' : 'leaf';
    const R = kind === 'leaf' ? 5.2 : kind === 'foot' ? 4 : 4.8;
    const m = meshPiece([o, ...holes], R, kind === 'leaf' ? 0 : 3);
    pieces.push({ kind, color, R, cx: +(cx - CX).toFixed(2), cy: +(CY - cy).toFixed(2), area: Math.round(a), ...m });
  }
}

const Q = 128;
let nv = 0, ni = 0; for (const p of pieces) { if (p.verts.length / 3 > 65535) throw new Error('piece too large'); nv += p.verts.length / 3; ni += p.idx.length; }
const header = { q: Q, pieces: pieces.map(p => ({ kind: p.kind, color: p.color, R: p.R, cx: p.cx, cy: p.cy, nv: p.verts.length / 3, ni: p.idx.length })) };
let hj = JSON.stringify(header); while ((hj.length + 4) % 4) hj += ' ';
const xy = new Int16Array(nv * 2), dd = new Uint8Array(nv), ix = new Uint16Array(ni);
let vo = 0, io = 0;
for (const p of pieces) {
  for (let k = 0; k < p.verts.length / 3; k++) { xy[(vo + k) * 2] = Math.round((p.verts[k * 3] - CX) * Q); xy[(vo + k) * 2 + 1] = Math.round((CY - p.verts[k * 3 + 1]) * Q); dd[vo + k] = Math.round(p.verts[k * 3 + 2] * 255); }
  ix.set(p.idx, io); vo += p.verts.length / 3; io += p.idx.length;
}
const head = Buffer.alloc(4); head.writeUInt32LE(hj.length);
const out = Buffer.concat([head, Buffer.from(hj), Buffer.from(xy.buffer), Buffer.from(ix.buffer), Buffer.from(dd.buffer)]);
const file = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../assets/tree-logo.bin');
fs.writeFileSync(file, out);
console.log(pieces.map(p => `${p.color} ${p.kind} v${p.verts.length / 3} t${p.idx.length / 3}`).join('\n'));
console.log('total', nv, 'verts', ni / 3, 'tris', (out.length / 1024).toFixed(0) + ' KB');

// flat versions of the same outline: tab icon (on a paper tile) and a plain mark (shown while the 3D model loads)
const brand = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../assets/brand');
const art = `<path fill="#1B3357" fill-rule="evenodd" d="${svgPaths.blue}"/><path fill="#AB8C35" d="${svgPaths.orange}"/>`;
fs.writeFileSync(path.join(brand, 'tree-icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" rx="40" fill="#F7F5EF"/><g transform="translate(100 100) scale(.98) translate(-95 -84)">${art}</g></svg>`);
fs.writeFileSync(path.join(brand, 'tree-mark.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 0 180 166">${art}</svg>`);
