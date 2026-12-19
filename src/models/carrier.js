// Eigener Träger „Bastion“ (Vorlage templates/Big_Space_ship.jpg). Lokale Achsen: Bug −Z, oben +Y.
// Aufbau wie in der Vorlage: mehrere übereinanderliegende, glatt gerundete Rumpfschalen (oben, Mitte, unten),
// dazwischen tief liegende dunkle Fensterbänder, Gewächshaus-Verglasung im Oberdeck, dunkle Bauchnische,
// Fachwerk-Andockrahmen unter dem Rumpf und je Seite zwei übereinanderliegende Triebwerksgondeln am Heck.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  rng, glowMaterial, glowSprite, SE_SEG, seColliders, subtractBox,
} from '../models.js';
import { CONFIG } from '../config.js';
import { buildHangar, forceFieldMaterial, HALL as HANGAR, HALL_MAIN, CORRIDOR, BAY_OPEN } from './hangar.js';
import { GEAR_HEIGHT } from './fighter.js';

// Rumpfflächen, die durch die Hangarhalle laufen, werden dort im Shader ausgespart (die Schalen sind
// geschlossene Röhren; ohne Aussparung ragten ihre Ober- und Unterseiten als Ebenen in die Halle).
function clipHall(mat, extra = []) {
  const prev = mat.onBeforeCompile;
  const prevKey = mat.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey ? mat.customProgramCacheKey : null;
  const m = 0.3;
  const f = (v) => v.toFixed(2);
  const vec = (a) => `vec3(${f(a[0])}, ${f(a[1])}, ${f(a[2])})`;
  // Ausgesparte Quader: Korridor plus der Innenraum jeder geschlossenen Flankenbucht (sonst bleibt die Außenhaut davor)
  const hb = (h) => [[h.x0 + m, h.y0 + m, h.z0 + m], [h.x1 - m, h.y1 - m, h.z1 - m]];
  const boxes = [hb(HALL_MAIN), hb(CORRIDOR), hb(BAY_OPEN), ...extra];
  const test = boxes.map(([lo, hi]) => `(all(greaterThan(vHallPos, ${vec(lo)})) && all(lessThan(vHallPos, ${vec(hi)})))`).join(' || ');
  mat.onBeforeCompile = (sh, r) => {
    if (prev) prev(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHallPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvHallPos = position;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vHallPos;')
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
if (${test}) discard;`);
  };
  mat.customProgramCacheKey = () => (prevKey ? prevKey() : '') + '_hallClip' + boxes.length;
}

// ---------- Asymmetrische Superellipsen-Querschnitte ----------
// Ring {z, hw, top, bot, n, nb}: n = Rundheit der oberen Hälfte, nb = der unteren Hälfte (kleiner → schräg
// einziehende, breite Unterseite wie bei den Schalen der Vorlage). Ohne nb symmetrisch.
function seRing(r, t) {
  const a = -Math.PI / 2 + t * Math.PI * 2;
  const c = Math.cos(a), s = Math.sin(a);
  const e = 2 / (s < 0 ? (r.nb || r.n) : r.n);
  const yc = (r.top + r.bot) / 2, hh = (r.top - r.bot) / 2;
  return [Math.sign(c) * Math.abs(c) ** e * r.hw, yc + Math.sign(s) * Math.abs(s) ** e * hh];
}
function ringAt(rings, z) {
  if (z <= rings[0].z) return rings[0];
  for (let i = 0; i < rings.length - 1; i++) {
    const a = rings[i], b = rings[i + 1];
    if (z <= b.z) {
      const t = (z - a.z) / (b.z - a.z);
      const L = (k) => (a[k] || a.n) + ((b[k] || b.n) - (a[k] || a.n)) * t;
      return { z, hw: L('hw'), top: L('top'), bot: L('bot'), n: L('n'), nb: L('nb') };
    }
  }
  return rings[rings.length - 1];
}
function seSideX(r, y) {
  const yc = (r.top + r.bot) / 2, hh = (r.top - r.bot) / 2;
  const n = y < yc ? (r.nb || r.n) : r.n;
  const v = Math.min(1, Math.abs((y - yc) / hh));
  return r.hw * Math.pow(1 - Math.pow(v, n), 1 / n);
}
function smoothLoft(rings, { capStart = true, capEnd = true, vUnit = 100 } = {}) {
  const pos = [], uv = [], idx = [];
  const M = SE_SEG;
  for (const r of rings) {
    for (let j = 0; j <= M; j++) {
      const [x, y] = seRing(r, j / M);
      pos.push(x, y, r.z);
      uv.push(j / M, r.z / vUnit);
    }
  }
  const row = M + 1;
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < M; j++) {
      const a = i * row + j, b = a + 1, d = a + row, c = d + 1;
      idx.push(a, b, d, b, c, d);
    }
  }
  const cap = (ri, front) => {
    const r = rings[ri];
    const base = pos.length / 3;
    pos.push(0, (r.top + r.bot) / 2, r.z);
    uv.push(0.5, 0.5);
    for (let j = 0; j <= M; j++) {
      const [x, y] = seRing(r, j / M);
      pos.push(x, y, r.z);
      uv.push(x / 200 + 0.5, y / 200 + 0.5);
    }
    for (let j = 0; j < M; j++) {
      if (front) idx.push(base, base + 2 + j, base + 1 + j);
      else idx.push(base, base + 1 + j, base + 2 + j);
    }
  };
  if (capStart) cap(0, true);
  if (capEnd) cap(rings.length - 1, false);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
// Kollisionsquader: mit der jeweils kleineren Rundheit gerechnet → liegen sicher innerhalb der Hülle
function shellColliders(rings, step, col, cavity = null) {
  seColliders(rings.map((r) => ({ ...r, n: Math.min(r.n, r.nb || r.n) })), step, col, cavity);
}

// ---------- Hilfen ----------
function canvas(w, h) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return el;
}
function tex(el, srgb = true) {
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Dichte Querschnittsfolge aus Stützstellen [z, hw, top, bot, n] (Catmull-Rom je Größe, z linear)
function dense(keys, step = 6) {
  const K = keys.map(([z, hw, top, bot, n, nb]) => ({ z, hw, top, bot, n, nb: nb || n }));
  const out = [];
  const cr = (a, b, c, d, t) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  for (let i = 0; i < K.length - 1; i++) {
    const p0 = K[Math.max(0, i - 1)], p1 = K[i], p2 = K[i + 1], p3 = K[Math.min(K.length - 1, i + 2)];
    const n = Math.max(1, Math.ceil((p2.z - p1.z) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const r = { z: p1.z + (p2.z - p1.z) * t };
      for (const p of ['hw', 'top', 'bot', 'n', 'nb']) r[p] = cr(p0[p], p1[p], p2[p], p3[p], t);
      r.hw = Math.max(0.5, r.hw);
      r.n = Math.max(2, r.n);
      r.nb = Math.max(2, r.nb);
      if (r.top - r.bot < 1) r.top = r.bot + 1;
      out.push(r);
    }
  }
  out.push({ ...K[K.length - 1] });
  return out;
}

// Seitliche Planar-UVs: u = z / uUnit, v = (y − y0) / vUnit (Fensterreihen liegen so waagerecht)
function sideUV(geo, uUnit, vUnit, y0 = 0) {
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i) / uUnit, (p.getY(i) - y0) / vUnit);
  uv.needsUpdate = true;
  return geo;
}

// Hülle aus Superellipsen-Ringen mit eigenem Mittelpunkt {z, cx, cy, hw, hh, n}.
// Die Ringfolge darf in z auch zurücklaufen (z. B. Einlauflippe, die nach innen in den Kanal umschlägt).
function loftC(rings, { vUnit = 100, M = SE_SEG } = {}) {
  const pos = [], uv = [], idx = [];
  for (const r of rings) {
    const e = 2 / r.n;
    for (let j = 0; j <= M; j++) {
      const a = -Math.PI / 2 + (j / M) * Math.PI * 2;
      const c = Math.cos(a), s = Math.sin(a);
      pos.push((r.cx || 0) + Math.sign(c) * Math.abs(c) ** e * r.hw, (r.cy || 0) + Math.sign(s) * Math.abs(s) ** e * r.hh, r.z);
      uv.push(j / M, r.z / vUnit);
    }
  }
  const row = M + 1;
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < M; j++) {
      const a = i * row + j, b = a + 1, d = a + row, c = d + 1;
      idx.push(a, b, d, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// Dreiecksliste mit Vierecken, deren Umlaufsinn an einer gewünschten Außenrichtung ausgerichtet wird
class QuadSoup {
  constructor() { this.p = []; this.uv = []; }
  quad(a, b, c, d, out, uvUnit = 20) {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
    const flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0;
    const tri = flip ? [a, c, b, a, d, c] : [a, b, c, a, c, d];
    const ax = Math.abs(out[0]) > 0.5 ? 2 : 0;
    for (const v of tri) {
      this.p.push(...v);
      this.uv.push(v[ax] / uvUnit, v[1] / uvUnit);
    }
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeVertexNormals();
    return g;
  }
}

// Längsleiste auf beiden Flanken einer Hülle: zwischen Höhe y0(r) und y1(r), Vorsprung unten oB / oben oT.
// oB > oT ergibt eine keilförmige Stufe (überlappende Schale mit scharfer Unterkante),
// oB = oT eine Scheuerleiste, sehr kleine Werte eine dunkle Fuge. oB/oT dürfen auch Funktionen des Rings sein.
function sideStrip(rings, y0f, y1f, oBv, oTv, inset = 0.8) {
  const q = new QuadSoup();
  const fB = typeof oBv === 'function' ? oBv : () => oBv, fT = typeof oTv === 'function' ? oTv : () => oTv;
  for (const s of [-1, 1]) {
    let prev = null;
    for (const r of rings) {
      const y0 = y0f(r), y1 = y1f(r), oB = fB(r), oT = fT(r);
      const x0 = seSideX(r, y0), x1 = seSideX(r, y1);
      const ok = y1 > y0 && x0 > 1.5 && x1 > 1.5 && y0 > r.bot && y1 < r.top;
      const cur = ok ? {
        IB: [s * (x0 - inset), y0, r.z], OB: [s * (x0 + oB), y0, r.z],
        OT: [s * (x1 + oT), y1, r.z], IT: [s * (x1 - inset), y1, r.z],
      } : null;
      if (prev && cur) {
        q.quad(prev.IB, prev.OB, cur.OB, cur.IB, [0, -1, 0]);
        q.quad(prev.OB, prev.OT, cur.OT, cur.OB, [s, 0, 0]);
        q.quad(prev.OT, prev.IT, cur.IT, cur.OT, [0, 1, 0]);
      }
      // Stirnflächen an Anfang und Ende einer Leiste
      if (cur && !prev) q.quad(cur.IB, cur.OB, cur.OT, cur.IT, [0, 0, -1]);
      if (prev && !cur) q.quad(prev.IB, prev.OB, prev.OT, prev.IT, [0, 0, 1]);
      prev = cur;
    }
    if (prev) q.quad(prev.IB, prev.OB, prev.OT, prev.IT, [0, 0, 1]);
  }
  return q.geo();
}

// Querrippe (Fensterpfosten) entlang einer Querschnittskurve bei festem z, auf beiden Flanken
function ribGeo(ring, ya, yb, z, w = 2.4, d = 1.4, steps = 10) {
  const q = new QuadSoup();
  for (const s of [-1, 1]) {
    const pts = [];
    for (let k = 0; k <= steps; k++) {
      const y = ya + ((yb - ya) * k) / steps;
      pts.push([seSideX(ring, y), y]);
    }
    const nrm = pts.map((p, k) => {
      const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)];
      let nx = b[1] - a[1], ny = -(b[0] - a[0]);
      if (nx < 0) { nx = -nx; ny = -ny; }
      const l = Math.hypot(nx, ny) || 1;
      return [nx / l, ny / l];
    });
    const P = (k, off, zz) => [s * (pts[k][0] + nrm[k][0] * off), pts[k][1] + nrm[k][1] * off, zz];
    for (let k = 0; k < steps; k++) {
      const out = [s * nrm[k][0], nrm[k][1], 0];
      q.quad(P(k, d, z - w / 2), P(k, d, z + w / 2), P(k + 1, d, z + w / 2), P(k + 1, d, z - w / 2), out);
      q.quad(P(k, -0.4, z - w / 2), P(k, d, z - w / 2), P(k + 1, d, z - w / 2), P(k + 1, -0.4, z - w / 2), [0, 0, -1]);
      q.quad(P(k, -0.4, z + w / 2), P(k, d, z + w / 2), P(k + 1, d, z + w / 2), P(k + 1, -0.4, z + w / 2), [0, 0, 1]);
    }
  }
  return q.geo();
}

// ---------- Texturen ----------
// Rumpfplatten: dichtes, versetztes Plattenraster in Weiß bis Grau-Blau, mit Fugen, Luken und Markierungen
// u = Umfang (Spalten), v = Länge (Reihen)
function hullTextures() {
  const W = 1024, H = 1024;
  const r = rng(21);
  const C = canvas(W, H), B = canvas(W, H);
  const c = C.getContext('2d'), b = B.getContext('2d');
  c.fillStyle = '#dfe3e8';
  c.fillRect(0, 0, W, H);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, W, H);
  const tone = () => {
    const k = r();
    if (k < 0.12) { const v = 192 + Math.floor(r() * 14); return [v - 10, v - 2, v + 10]; } // grau-blaue Platte
    if (k < 0.3) { const v = 208 + Math.floor(r() * 10); return [v - 6, v, v + 8]; }
    const v = 222 + Math.floor(r() * 14);
    return [v - 4, v, v + 4];
  };
  const rgb = (t, d = 0) => `rgb(${t[0] + d},${t[1] + d},${t[2] + d})`;
  const seam = (x, y, w, h, strong) => {
    c.fillStyle = strong ? 'rgba(58,68,84,0.75)' : 'rgba(80,90,106,0.55)';
    c.fillRect(x, y, w, h);
    b.fillStyle = strong ? '#2a2a2a' : '#484848';
    b.fillRect(x, y, w, h);
  };
  const pw = 64, ph = 256;
  for (let col = 0; col < W / pw; col++) {
    const off = (col % 2) * ph * 0.5 + (col % 3) * 40;
    for (let row = -1; row < H / ph + 1; row++) {
      const x = col * pw, y = row * ph + off;
      const t = tone();
      c.fillStyle = rgb(t);
      c.fillRect(x, y, pw, ph);
      // Unterteilung in Längsrichtung (kürzere Platten) und quer (schmale Streifen)
      if (r() < 0.55) {
        const sy = y + Math.floor(ph * (0.25 + r() * 0.5));
        c.fillStyle = rgb(tone());
        c.fillRect(x, sy, pw, y + ph - sy);
        seam(x, sy, pw, 2, false);
      }
      if (r() < 0.25) {
        const sx = x + (r() < 0.5 ? pw / 2 : pw / 3);
        const sy0 = y + Math.floor(r() * ph * 0.5);
        c.fillStyle = rgb(t, -6);
        c.fillRect(sx, sy0, x + pw - sx, ph * 0.4);
        seam(sx, sy0, 2, ph * 0.4, false);
        seam(sx, sy0, x + pw - sx, 2, false);
      }
      // Weiche Schattierung innerhalb der Platte (gewölbter Eindruck)
      const gr = c.createLinearGradient(x, 0, x + pw, 0);
      gr.addColorStop(0, 'rgba(255,255,255,0.10)');
      gr.addColorStop(1, 'rgba(60,76,100,0.08)');
      c.fillStyle = gr;
      c.fillRect(x, y, pw, ph);
      seam(x, y, pw, 2, col % 4 === 0);
      seam(x, y, 2, ph, col % 4 === 0);
      c.fillStyle = 'rgba(255,255,255,0.55)';
      c.fillRect(x + 2, y + 2, pw - 2, 1);
      // Luken, Lüftungsschlitze, Markierungen
      if (r() < 0.4) {
        const hx = x + 8 + Math.floor(r() * (pw - 30)), hy = y + 16 + Math.floor(r() * (ph - 50));
        const hw = 10 + Math.floor(r() * 14), hh = 10 + Math.floor(r() * 24);
        c.strokeStyle = 'rgba(78,88,104,0.6)';
        c.lineWidth = 1.5;
        c.strokeRect(hx, hy, hw, hh);
        b.strokeStyle = '#505050';
        b.strokeRect(hx, hy, hw, hh);
      }
      if (r() < 0.14) {
        const mx = x + 8 + Math.floor(r() * (pw - 24)), my = y + 10 + Math.floor(r() * (ph - 40));
        for (let k = 0; k < 4; k++) {
          c.fillStyle = 'rgba(64,72,84,0.75)';
          c.fillRect(mx, my + k * 6, 14, 3);
          b.fillStyle = '#3a3a3a';
          b.fillRect(mx, my + k * 6, 14, 3);
        }
      }
      if (r() < 0.05) {
        c.fillStyle = r() < 0.5 ? 'rgba(160,50,40,0.7)' : 'rgba(70,90,120,0.7)';
        c.fillRect(x + 10, y + 20 + Math.floor(r() * 100), 4, 4);
      }
    }
  }
  // Leichte, grau-blaue Verschmutzung und Anlauf
  for (let i = 0; i < 140; i++) {
    c.fillStyle = `rgba(${100 + Math.floor(r() * 30)},${112 + Math.floor(r() * 30)},${134 + Math.floor(r() * 30)},${0.025 + r() * 0.04})`;
    c.beginPath();
    c.ellipse(r() * W, r() * H, 6 + r() * 30, 20 + r() * 90, 0, 0, Math.PI * 2);
    c.fill();
  }
  return { map: tex(C), bump: tex(B, false) };
}

// Fensterband: dunkle Galerie mit Deckreihen voller kleiner, teils beleuchteter Fenster
// Kachel = 64 Einheiten Länge (u) × 32 Einheiten Höhe (v)
function bandTextures() {
  const W = 1024, H = 512;
  const r = rng(7);
  const C = canvas(W, H), E = canvas(W, H), B = canvas(W, H);
  const c = C.getContext('2d'), e = E.getContext('2d'), b = B.getContext('2d');
  c.fillStyle = '#232a33';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  b.fillStyle = '#606060';
  b.fillRect(0, 0, W, H);
  const deck = 64; // 4 Einheiten je Deck
  for (let y = 0; y < H; y += deck) {
    c.fillStyle = '#3b444f';
    c.fillRect(0, y, W, 8);
    b.fillStyle = '#a0a0a0';
    b.fillRect(0, y, W, 8);
    let x = 4;
    while (x < W - 16) {
      const run = 4 + Math.floor(r() * 14);
      const lit = r() < 0.78;
      for (let i = 0; i < run && x < W - 16; i++) {
        const on = lit && r() < 0.8;
        c.fillStyle = on ? '#cfd6dc' : '#2e3742';
        c.fillRect(x, y + 22, 12, 26);
        b.fillStyle = '#404040';
        b.fillRect(x, y + 22, 12, 26);
        if (on) {
          const warm = r() < 0.55;
          const k = 0.55 + r() * 0.45;
          const col = warm ? [255, 214, 150] : [190, 220, 255];
          e.fillStyle = `rgb(${Math.floor(col[0] * k)},${Math.floor(col[1] * k)},${Math.floor(col[2] * k)})`;
          e.fillRect(x, y + 22, 12, 26);
          c.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
          c.fillRect(x + 1, y + 23, 10, 24);
        }
        x += 18;
      }
      x += 10 + Math.floor(r() * 30);
    }
  }
  // Tragende Pfeiler und Technikblöcke
  for (let x = 0; x < W; x += 256) {
    c.fillStyle = '#151a20';
    c.fillRect(x, 0, 22, H);
    c.fillStyle = '#4a535e';
    c.fillRect(x + 22, 0, 3, H);
    e.fillStyle = '#000';
    e.fillRect(x, 0, 25, H);
  }
  for (let i = 0; i < 10; i++) {
    const x = Math.floor(r() * W), y = Math.floor(r() * H / deck) * deck + 10;
    c.fillStyle = '#5a636e';
    c.fillRect(x, y, 30 + r() * 50, 50);
    e.fillStyle = '#000';
    e.fillRect(x, y, 80, 50);
  }
  return { map: tex(C), emissive: tex(E), bump: tex(B, false) };
}

// Laubbaum malen: Stamm mit Ästen, darüber Laubballen aus vielen kleinen Blatttupfern, je Ballen von unten-innen
// (dunkel, Schatten) nach oben-links (hell, Licht) aufgebaut. haze > 0 mischt alles zum Dunst der Halle hin.
// kind: 0 = runde Krone, 1 = schlanke Säule, 2 = breiter Schirm, 3 = Busch ohne sichtbaren Stamm
function paintTree(c, r, cx, by, h, w, kind, haze = 0, dabScale = 1) {
  const H = [196, 212, 214];
  const col = (rgb, d = 0) => {
    const v = rgb.map((x, k) => Math.max(0, Math.min(255, Math.round((x + d) * (1 - haze) + H[k] * haze))));
    return `rgb(${v[0]},${v[1]},${v[2]})`;
  };
  const trunkK = [0.3, 0.2, 0.42, 0.04][kind];
  const trunkH = h * trunkK;
  // Stamm und Äste
  if (kind !== 3) {
    c.lineCap = 'round';
    c.strokeStyle = col([78, 66, 54]);
    c.lineWidth = Math.max(2, w * (kind === 1 ? 0.045 : 0.06));
    const tx = cx + (r() - 0.5) * w * 0.08;
    c.beginPath();
    c.moveTo(cx, by);
    c.quadraticCurveTo(cx + (r() - 0.5) * w * 0.12, by - trunkH * 0.6, tx, by - trunkH);
    c.stroke();
    c.lineWidth = Math.max(1.2, w * 0.022);
    for (let i = 0; i < 7; i++) {
      const t = 0.45 + r() * 0.55;
      const sx = cx + (tx - cx) * t, sy = by - trunkH * t;
      const ex = cx + (r() - 0.5) * w * (kind === 1 ? 0.35 : 0.85), ey = sy - h * (0.12 + r() * 0.22);
      c.beginPath();
      c.moveTo(sx, sy);
      c.quadraticCurveTo((sx + ex) / 2, sy - (sy - ey) * 0.2, ex, ey);
      c.stroke();
    }
  }
  // Laubballen: Mittelpunkte in der Kronenfläche verteilt
  const crownH = h - trunkH * 0.75, ccy = by - trunkH * 0.75 - crownH * 0.5;
  const crw = [0.5, 0.26, 0.5, 0.5][kind] * w, crh = [0.5, 0.5, 0.36, 0.5][kind] * crownH;
  const clusters = [];
  const nCl = [26, 18, 26, 16][kind];
  for (let i = 0; i < nCl; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.8;
    let yy = ccy + Math.sin(a) * d * crh;
    if (kind === 2) yy -= (1 - Math.abs(Math.cos(a) * d)) * crh * 0.3;
    clusters.push({ x: cx + Math.cos(a) * d * crw, y: yy, rad: (0.22 + r() * 0.16) * Math.min(crw, crh * 1.2) });
  }
  clusters.sort((p, q) => q.y - p.y || p.x - q.x);
  // Grundtöne je Baum leicht variiert (gelblicher oder bläulicher Grünton)
  const tint = (r() - 0.5) * 24;
  const tones = [[24, 48, 26], [40, 78, 36], [66, 110, 50], [104, 146, 70], [158, 192, 106]].map(([R, G, B]) => [R + tint * 0.6, G + tint * 0.3, B - tint * 0.4]);
  const dab = (x, y, s, rgb, d) => {
    c.fillStyle = col(rgb, d);
    c.beginPath();
    c.ellipse(x, y, s, s * (0.55 + r() * 0.4), r() * Math.PI, 0, Math.PI * 2);
    c.fill();
  };
  const ds = dabScale * Math.max(1.1, w / 120);
  for (const cl of clusters) {
    const R = cl.rad;
    // geschlossener, dunkler Grund unter jedem Ballen (keine Löcher im Laub)
    c.fillStyle = col(tones[0], -4);
    c.beginPath();
    c.ellipse(cl.x, cl.y, R * 0.82, R * 0.72, 0, 0, Math.PI * 2);
    c.fill();
    // Schattenkern, Mittelton, Lichtseite oben links, einzelne Glanzlichter
    const layers = [[0, 0, 1.05, 0, 1.0, 110], [-0.1, -0.12, 0.9, 1, 0.9, 150], [-0.22, -0.26, 0.66, 2, 0.8, 120],
      [-0.32, -0.38, 0.42, 3, 0.7, 60], [-0.4, -0.46, 0.22, 4, 0.6, 18]];
    for (const [ox, oy, rk, ti, sk, n] of layers) {
      for (let k = 0; k < n; k++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R * rk;
        dab(cl.x + ox * R + Math.cos(a) * d, cl.y + oy * R + Math.sin(a) * d * 0.9, ds * sk * (1.4 + r() * 2.2), tones[ti], (r() - 0.5) * 16);
      }
    }
    // Lücken im Laub: ein paar dunkle Löcher, durch die der Hintergrund kaum durchscheint
    for (let k = 0; k < 6; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * R * 0.7;
      dab(cl.x + Math.cos(a) * d, cl.y + R * 0.25 + Math.sin(a) * d * 0.5, ds * 1.6, tones[0], -8);
    }
  }
}

// Gewächshaus-Hintergrund: eine hohe, helle Halle (Rückwand mit Galerien, Decke mit Lichtbändern, Baumreihen im
// Dunst, Pflanzbeete am Boden). Die vorderen Bäume sind eigene Geometrie zwischen Glas und Rückwand.
// Kachel = 44 Einheiten Länge (u) × 52 Einheiten Höhe (v); v = (y − 30) / 52, sichtbar etwa y 37…80
function greenhouseTextures() {
  const W = 1024, H = 1024;
  const r = rng(13);
  const C = canvas(W, H), E = canvas(W, H);
  const c = C.getContext('2d'), e = E.getContext('2d');
  const py = (y) => Math.round((1 - (y - 30) / 52) * H);
  // Hallenraum: oben hell (Licht von der Decke), nach unten in Dunst und Grün übergehend
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#eef3f4');
  g.addColorStop(0.28, '#d2dfe2');
  g.addColorStop(0.55, '#b4c8cc');
  g.addColorStop(0.8, '#90aca8');
  g.addColorStop(1, '#5e7a6c');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  // Decke: Lichtbänder in Rastern, dazwischen Träger
  for (const yy of [79, 75.5, 72.5]) {
    for (let x = 6; x < W; x += 42) {
      c.fillStyle = '#ffffff';
      c.fillRect(x, py(yy), 30, 6);
    }
  }
  for (let x = 0; x < W; x += 128) {
    c.fillStyle = 'rgba(150,166,172,0.75)';
    c.fillRect(x, 0, 6, py(70));
  }
  // Rückwand mit zwei Galerien (Brüstung, Stützen, beleuchtete Büros dahinter)
  for (const yy of [67, 60]) {
    for (let x = 0; x < W; x += 22) {
      c.fillStyle = r() < 0.6 ? 'rgba(255,248,226,0.85)' : 'rgba(176,196,204,0.8)';
      c.fillRect(x + 2, py(yy + 4.2), 16, py(yy) - py(yy + 4.2) - 3);
    }
    c.fillStyle = 'rgba(240,244,246,0.95)';
    c.fillRect(0, py(yy), W, 8);
    c.fillStyle = 'rgba(110,126,134,0.8)';
    c.fillRect(0, py(yy) + 8, W, 3);
    for (let x = 0; x < W; x += 64) {
      c.fillStyle = 'rgba(120,138,146,0.8)';
      c.fillRect(x, py(yy) + 8, 4, py(yy - 7) - py(yy) - 8);
    }
  }
  // Ferne Baumreihen im Dunst (zwei Lagen, die vordere kräftiger)
  for (let i = 0; i < 26; i++) {
    const s = 0.7 + r() * 0.5;
    paintTree(c, r, r() * W, py(44) + r() * 10, 230 * s, 150 * s, Math.floor(r() * 3), 0.55, 0.8);
  }
  for (let i = 0; i < 22; i++) {
    const s = 0.75 + r() * 0.45;
    paintTree(c, r, r() * W, py(40.5) + r() * 10, 300 * s, 200 * s, Math.floor(r() * 4), 0.3, 0.9);
  }
  // Pflanzbeete am Boden: dichter, dunkler Bewuchs, davor die Beetkante
  for (let i = 0; i < 46; i++) paintTree(c, r, r() * W, py(37.5), 70 + r() * 50, 90 + r() * 70, 3, 0.12, 0.7);
  c.fillStyle = '#56645a';
  c.fillRect(0, py(37.2), W, H - py(37.2));
  c.fillStyle = '#8e9c96';
  c.fillRect(0, py(37.2), W, 4);
  // Emissiv: Innenraum leuchtet (eigene Hallenbeleuchtung), Decke und Galerien stärker
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  e.globalAlpha = 0.55;
  e.drawImage(C, 0, 0);
  e.globalAlpha = 1;
  return { map: tex(C), emissive: tex(E) };
}

// Spiegelung auf der Gewächshausscheibe (wirkt additiv): heller Saum oben, wo sich die überstehende weiße Schale
// spiegelt, dazu breite, weiche Schräglichter und feine Glanzlinien. Kachel = 150 Einheiten Länge × 52 Höhe
function glassSheenTexture() {
  const W = 1024, H = 512;
  const r = rng(77);
  const C = canvas(W, H);
  const c = C.getContext('2d');
  const py = (y) => Math.round((1 - (y - 30) / 52) * H);
  const g = c.createLinearGradient(0, py(84), 0, py(36));
  g.addColorStop(0, 'rgb(170,180,188)');
  g.addColorStop(0.1, 'rgb(96,108,118)');
  g.addColorStop(0.3, 'rgb(28,34,40)');
  g.addColorStop(0.75, 'rgb(6,8,10)');
  g.addColorStop(1, 'rgb(18,22,26)');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 7; k++) {
    const sx = r() * W, wd = 30 + r() * 120, sl = 120 + r() * 120, a = 0.16 + r() * 0.22;
    for (const ox of [-W, 0, W]) {
      const gr = c.createLinearGradient(sx + ox, 0, sx + ox + wd, 0);
      gr.addColorStop(0, 'rgba(200,214,224,0)');
      gr.addColorStop(0.5, `rgba(200,214,224,${a})`);
      gr.addColorStop(1, 'rgba(200,214,224,0)');
      c.fillStyle = gr;
      c.beginPath();
      c.moveTo(sx + ox, 0);
      c.lineTo(sx + ox + wd, 0);
      c.lineTo(sx + ox + wd - sl, H);
      c.lineTo(sx + ox - sl, H);
      c.closePath();
      c.fill();
    }
  }
  for (let k = 0; k < 10; k++) {
    const sx = r() * W;
    c.strokeStyle = `rgba(230,238,244,${0.12 + r() * 0.16})`;
    c.lineWidth = 2 + r() * 3;
    c.beginPath();
    c.moveTo(sx, 0);
    c.lineTo(sx - 160, H);
    c.stroke();
  }
  c.globalCompositeOperation = 'source-over';
  return tex(C);
}

// Bäume für die Halle: Atlas 1024 × 512 mit drei Baumformen (je 256 × 512) und zwei Büschen (je 256 × 256)
const TREE_CELLS = [
  { u0: 0, u1: 0.25, v0: 0, v1: 1, ar: 0.5 }, { u0: 0.25, u1: 0.5, v0: 0, v1: 1, ar: 0.5 },
  { u0: 0.5, u1: 0.75, v0: 0, v1: 1, ar: 0.5 }, { u0: 0.75, u1: 1, v0: 0.5, v1: 1, ar: 1 }, { u0: 0.75, u1: 1, v0: 0, v1: 0.5, ar: 1 },
];
function treeTextures() {
  const W = 1024, H = 512;
  const r = rng(31);
  const C = canvas(W, H);
  const c = C.getContext('2d');
  c.clearRect(0, 0, W, H);
  // Jede Zelle beschnitten, damit kein Laub in die Nachbarzelle reicht
  for (const [x, y, w, h, bx, by, th, tw, kind] of [
    [0, 0, 256, 512, 128, 506, 480, 176, 0], [256, 0, 256, 512, 384, 506, 490, 150, 1], [512, 0, 256, 512, 640, 506, 470, 184, 2],
    [768, 0, 256, 256, 896, 252, 236, 172, 3], [768, 256, 256, 256, 896, 508, 210, 176, 3],
  ]) {
    c.save();
    c.beginPath();
    c.rect(x + 1, y + 1, w - 2, h - 2);
    c.clip();
    paintTree(c, r, bx, by, th, tw, kind);
    c.restore();
  }
  const t = tex(C);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

// Bauchnische: dunkle Technikflächen mit blauen Lichtern
function nicheTextures() {
  const W = 512, H = 512;
  const r = rng(9);
  const C = canvas(W, H), E = canvas(W, H);
  const c = C.getContext('2d'), e = E.getContext('2d');
  c.fillStyle = '#1e252e';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const v = 34 + Math.floor(r() * 20);
    c.fillStyle = `rgb(${v},${v + 6},${v + 14})`;
    c.fillRect(r() * W, r() * H, 20 + r() * 90, 10 + r() * 60);
  }
  c.strokeStyle = '#3a4552';
  for (let x = 0; x < W; x += 64) c.strokeRect(x, 0, 64, H);
  for (let i = 0; i < 26; i++) {
    const x = r() * W, y = r() * H;
    const blue = r() < 0.75;
    e.fillStyle = blue ? '#6ac8ff' : '#ffd9a0';
    c.fillStyle = blue ? '#9fdcff' : '#ffe6c0';
    const w = 8 + r() * 26;
    e.fillRect(x, y, w, 5);
    c.fillRect(x, y, w, 5);
  }
  return { map: tex(C), emissive: tex(E) };
}

// ---------- Rumpfprofile [z, hw, top, bot, n, nb] ----------
// Silhouette wie in der Vorlage: kantiger, breiter Bug mit fast eckigem Querschnitt, höchster Punkt über dem
// Gewächshaus, danach verjüngt sich der Rumpf in Breite und Höhe deutlich zu einem schlanken Heckkörper.
// Obere Rumpfschale (mit Oberdeck); im Bereich des Gewächshauses hebt sich ihre Unterkante (Fensteroberkante)
const UPPER = [
  [-258, 64, 50, 24, 4.6, 3.2], [-240, 69, 60, 26, 5.4, 3.4], [-200, 71, 68, 28, 5.8, 3.4], [-110, 71, 76, 30, 5.8, 3.4],
  [-74, 70, 80, 32, 5.8, 3.4], [-60, 69, 82, 52, 5.7, 3.4], [-40, 68, 85, 63, 5.6, 3.4], [30, 63, 89, 68, 5.4, 3.4],
  [80, 57, 85, 66, 5.1, 3.4], [120, 49, 76, 58, 4.8, 3.4], [150, 41, 66, 50, 4.4, 3.2], [176, 33, 56, 40, 3.8, 3],
  [196, 26, 47, 32, 3.2, 2.8], [210, 19, 42, 30, 2.8, 2.6], [220, 6, 37, 31, 2.2, 2.2],
];
// Mittlere Rumpfschale (breiteste Schale, reicht weit nach unten; Unterkante hinten angehoben → unteres Fensterband)
const MIDDLE = [
  [-262, 66, 24, -32, 4.6, 3.6], [-242, 74, 20, -33, 5.6, 4.2], [-196, 77, 15, -35, 6.4, 4.4], [-80, 78, 11, -36, 6.6, 4.2],
  [-46, 77, 20, -33, 6.6, 3.6], [-10, 75, 24, -24, 6.4, 3], [50, 70, 25, -20, 6, 3], [100, 63, 24, -18, 5.6, 3],
  [148, 51, 21, -17, 4.8, 3], [184, 38, 16, -15, 4, 3], [212, 27, 11, -12, 3.2, 3], [238, 12, 6, -6, 2.4, 2.4],
];
// Untere Rumpfschale (flacher, gestufter Unterbau); vorn eingezogen für die Bauchnische,
// hinten durch die Andock-Aussparung in Vorder- und Heckteil getrennt (ebene Stirnwände)
const LOWER = [
  [-250, 46, -33, -42, 4.6, 2.2], [-238, 64, -34, -50, 5.8, 2.3], [-204, 70, -35, -56, 6, 2.3], [-140, 71, -36, -59, 6, 2.3],
  [-74, 70, -36, -60, 6, 2.3], [-30, 66, -34, -58, 5.6, 2.4], [0, 62, -32, -55, 5, 2.6], [30, 58, -30, -54, 4.8, 2.8],
  [54, 56, -30, -53, 4.8, 2.8],
];
const LOWER_AFT = [
  [152, 46, -29, -47, 4.4, 2.8], [170, 39, -27, -43, 4, 2.8], [192, 29, -24, -36, 3, 2.6], [208, 19, -21, -30, 2.6, 2.4],
  [220, 8, -20, -27, 2.2, 2.2],
];
// Schlanker Heckkörper zwischen den Gondelauslegern (endet mit abgesetzter Stirnplatte)
const TAIL = [[184, 27, 34, -30, 3.8, 3.2], [214, 23, 27, -25, 3.6, 3], [240, 18, 21, -19, 3.4, 3], [254, 15, 17, -15, 3.2, 3]];
// Decke der Andock-Aussparung (dunkle Technikfläche zwischen den beiden Teilen der Unterschale)
const BAY = [[50, 52, -28, -42, 4.6], [100, 50, -28, -42, 4.6], [156, 44, -28, -42, 4.4]];
// Dunkler Kern: in den Lücken zwischen den Schalen sichtbar (Fensterbänder)
const CORE = [
  [-256, 58, 30, -24, 5], [-238, 64, 33, -38, 5.6], [-200, 67, 34, -42, 6], [-140, 68, 35, -43, 6], [-60, 66, 36, -43, 6],
  [0, 64, 36, -38, 6],
  [80, 57, 34, -36, 6], [140, 45, 32, -34, 5.4], [180, 33, 26, -30, 4.6], [212, 22, 18, -22, 3.6], [244, 9, 9, -10, 2.6],
];
// Gewächshaus-Verglasung: ein langes Fensterband in der Flanke der Oberschale (Glas liegt gegenüber der Schale zurück)
const GLASS = [
  [-74, 30, 40, 31, 3.6], [-56, 62, 72, 31, 5.4], [-24, 63, 82, 31, 5.4], [30, 59, 84, 31, 5.2], [80, 53, 82, 31, 5],
  [120, 45, 71, 31, 4.6], [150, 37, 61, 31, 4.2], [176, 29, 50, 31, 3.6], [194, 12, 40, 31, 2.8],
];

// Triebwerksgondeln: Abstand zur Mittelachse, Längsposition, Höhe der oberen/unteren Gondel, Größe
const NAC = { x: 96, z: 240, yUp: 16, yLo: -72, k: 1.1 };

// ---------- Eigener Träger „Bastion“ ----------
export function buildCarrier() {
  const g = new THREE.Group();
  const ht = hullTextures();
  const bt = bandTextures();
  const gt = greenhouseTextures();
  const nt = nicheTextures();
  const rep = (t, u, v) => {
    const c = t.clone();
    c.repeat.set(u, v);
    return c;
  };

  // Materialien
  // Rumpfschalen: Plattentextur plus Vertexfarben (Unterseiten grau-blau abgeschattet wie in der Vorlage)
  const white = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: rep(ht.map, 2, 0.8), bumpMap: rep(ht.bump, 2, 0.8), bumpScale: 0.7, metalness: 0.14, roughness: 0.52,
    vertexColors: true,
  });
  white.userData.shade = true;
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x46505e, metalness: 0.5, roughness: 0.6 });
  // Kanten, Leisten und Fensterrahmen: glattes Weiß ohne Textur, ebenfalls abgeschattet
  const trim = new THREE.MeshStandardMaterial({ color: 0xf2f4f6, metalness: 0.15, roughness: 0.45, vertexColors: true });
  trim.userData.shade = true;
  const inner = new THREE.MeshStandardMaterial({ color: 0x4c545e, metalness: 0.6, roughness: 0.5 });
  const plain = new THREE.MeshStandardMaterial({
    color: 0xeef0f2, map: ht.map, bumpMap: ht.bump, bumpScale: 0.5, metalness: 0.15, roughness: 0.5,
  });
  const band = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: bt.map, emissive: 0xffffff, emissiveMap: bt.emissive, emissiveIntensity: 1.25,
    bumpMap: bt.bump, bumpScale: 0.8, metalness: 0.4, roughness: 0.6,
  });
  // Gewächshaus-Verglasung: echte, spiegelnde Scheibe vor einer tiefen Halle (Hintergrund, Bäume, Beete).
  // Mischung wie bei vormultipliziertem Alpha: die Spiegelung wird voll addiert, die Halle dahinter nur um den
  // Deckungsgrad abgedunkelt; zum streifenden Blick hin deckt das Glas stärker (Fresnel), die Umgebungsspiegelung
  // ist gegenüber der übrigen Szene verstärkt (scene.environmentIntensity gilt für alle Materialien gemeinsam).
  const glass = new THREE.MeshStandardMaterial({
    color: 0x1c2a34, metalness: 0.0, roughness: 0.04, transparent: true, opacity: 0.3,
    emissive: 0xd6e6f4, emissiveMap: glassSheenTexture(), emissiveIntensity: 1.0,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const boostEnv = (mat, k, fres = 0) => {
    mat.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular )
  radiance *= ${k.toFixed(2)};
#endif`);
      if (fres > 0) {
        sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `{
  float fr = pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 );
  diffuseColor.a = mix( diffuseColor.a, ${fres.toFixed(2)}, fr );
}
#include <opaque_fragment>`);
      }
    };
    mat.customProgramCacheKey = () => `carrierEnv${k}_${fres}`;
  };
  boostEnv(glass, 9, 0.9);
  const hall = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: gt.map, emissive: 0xffffff, emissiveMap: gt.emissive, emissiveIntensity: 0.42,
    metalness: 0.0, roughness: 0.9,
  });
  const treeTex = treeTextures();
  const leaves = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: treeTex, emissive: 0xffffff, emissiveMap: treeTex, emissiveIntensity: 0.32,
    alphaTest: 0.45, metalness: 0.0, roughness: 0.85,
  });
  const soil = new THREE.MeshStandardMaterial({ color: 0x3a5434, emissive: 0x16260f, metalness: 0.0, roughness: 0.95 });
  const niche = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: rep(nt.map, 3, 2), emissive: 0xffffff, emissiveMap: rep(nt.emissive, 3, 2), emissiveIntensity: 1.2,
    metalness: 0.6, roughness: 0.4,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x262b32, metalness: 0.7, roughness: 0.45 });
  const grey = new THREE.MeshStandardMaterial({ color: 0x8d949d, map: ht.map, metalness: 0.55, roughness: 0.45 });
  const truss = new THREE.MeshStandardMaterial({ color: 0x737a83, metalness: 0.75, roughness: 0.4 });
  const domeGlass = new THREE.MeshStandardMaterial({
    color: 0x8fb4c4, metalness: 0.9, roughness: 0.06, emissive: 0x2a5a6a, emissiveIntensity: 0.6,
  });
  boostEnv(domeGlass, 3);
  const blue = new THREE.MeshBasicMaterial({ color: 0x8fd8ff });
  const red = new THREE.MeshBasicMaterial({ color: 0xff4040 });
  const green = new THREE.MeshBasicMaterial({ color: 0x40ff70 });
  const frameGlow = new THREE.MeshBasicMaterial({ color: 0x7fd4ff });
  // Gondeln: glatte Haut mit feinem, kontrastarmem Plattenraster (keine Kissenwirkung)
  const nacMat = new THREE.MeshStandardMaterial({
    color: 0xf6f7f9, map: rep(ht.map, 1, 0.45), metalness: 0.16, roughness: 0.42, vertexColors: true,
  });
  nacMat.userData.shade = true;
  const strut = new THREE.MeshStandardMaterial({ color: 0x7c848e, metalness: 0.65, roughness: 0.38 });
  // Fensterpfosten des Gewächshauses: helles, seidenmattes Metall wie die Einfassung der Vorlage
  const mullion = new THREE.MeshStandardMaterial({ color: 0xc2c9d0, metalness: 0.45, roughness: 0.32 });

  // Geometrien je Material sammeln und am Ende zusammenführen
  const buckets = new Map();
  const UNDER = [0.54, 0.6, 0.7]; // grau-blaue Unterseite
  const put = (mat, geo) => {
    if (!buckets.has(mat)) buckets.set(mat, []);
    const ng = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(ng.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ng.deleteAttribute(k);
    if (!ng.attributes.normal) ng.computeVertexNormals();
    if (mat.userData.shade) {
      // Vertexfarbe aus der Flächenneigung: oben weiß, Flanken hellgrau, Unterseite grau-blau
      const nrm = ng.attributes.normal, n = nrm.count, col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        let f = Math.min(1, Math.max(0, (0.45 - nrm.getY(i)) / 1.3));
        f = f * f * (3 - 2 * f);
        for (let k = 0; k < 3; k++) col[i * 3 + k] = 1 + (UNDER[k] - 1) * f;
      }
      ng.setAttribute('color', new THREE.BufferAttribute(col, 3));
    }
    buckets.get(mat).push(ng);
  };
  const _o = new THREE.Object3D();
  const place = (geo, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) => {
    _o.position.set(...pos);
    _o.rotation.set(...rot);
    _o.scale.set(...scale);
    _o.updateMatrix();
    return geo.applyMatrix4(_o.matrix);
  };
  const boxGeo = (a, b) => {
    const geo = new THREE.BoxGeometry(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    return place(geo, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
  };
  const beamGeo = (a, b, t = 2.2) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const geo = new THREE.BoxGeometry(t, t, va.distanceTo(vb));
    _o.position.copy(va).add(vb).multiplyScalar(0.5);
    _o.scale.set(1, 1, 1);
    _o.lookAt(vb);
    _o.updateMatrix();
    return geo.applyMatrix4(_o.matrix);
  };

  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  // Startbereich: Halle und Korridor (quer, Austritt Steuerbord) und die Öffnung durch die Flanke
  const cavity = [[HANGAR.x0, HANGAR.y0, HANGAR.z0], [HANGAR.x1, HANGAR.y1, HANGAR.z1]];
  const hallCut = cavity;
  const doorCut = [[HANGAR.x0, HANGAR.y0 - 1, HANGAR.z0], [HANGAR.x1 + 8, HANGAR.y1 + 1, HANGAR.z1]];
  // Kollisionsquader der Schalen: Halle ausgespart (seColliders), zusätzlich der Ausgang
  const colShell = (a, b) => {
    const cv = [doorCut[0].map((v, k) => Math.max(v, a[k])), doorCut[1].map((v, k) => Math.min(v, b[k]))];
    if (cv[1][0] - cv[0][0] > 0 && cv[1][1] - cv[0][1] > 0 && cv[1][2] - cv[0][2] > 0) for (const [p, q] of subtractBox([a, b], cv)) col(p, q);
    else col(a, b);
  };

  // ----- Rumpfschalen -----
  const up = dense(UPPER), mid = dense(MIDDLE), low = dense(LOWER), lowA = dense(LOWER_AFT), core = dense(CORE);
  const gl = dense(GLASS), bay = dense(BAY, 8);
  put(white, smoothLoft(up, { capStart: false, vUnit: 100 }));
  put(white, smoothLoft(mid, { capStart: false, vUnit: 100 }));
  put(white, smoothLoft(low, { vUnit: 100 }));
  put(white, smoothLoft(lowA, { vUnit: 100 }));
  put(band, sideUV(smoothLoft(core, { capStart: false }), 64, 32));
  put(glass, sideUV(smoothLoft(gl), 150, 52, 30));
  put(niche, smoothLoft(bay, { vUnit: 100 }));
  const tail = dense(TAIL, 6);
  put(white, smoothLoft(tail, { capStart: false, vUnit: 100 }));
  for (const rings of [up, mid, low, lowA, core, bay, tail]) shellColliders(rings, 46, colShell, hallCut);
  // Bugpartie der Oberschale feiner unterteilt (steile Oberkante)
  shellColliders(up.filter((r) => r.z <= -186), 14, colShell, hallCut);
  shellColliders(low.filter((r) => r.z <= -190), 14, colShell, hallCut);
  // Heck: abgesetzte Stirnplatte, umlaufende Fuge, Positionslichter
  put(grey, place(new THREE.CylinderGeometry(11, 12.5, 3, 32), [0, 1, 255.5], [Math.PI / 2, 0, 0], [1, 1.1, 1]));
  put(seamMat, sideStrip(tail.filter((r) => r.z > 226 && r.z < 236), (r) => r.bot + 3, (r) => r.top - 3, 0.15, 0.15, 0.3));
  for (const s of [-1, 1]) put(blue, boxGeo([s * 8 - 1.5, -3, 257], [s * 8 + 1.5, 5, 257.6]));

  // ----- Schalenkanten: keilförmige Stufen (scharfe, lange Unterkanten), Scheuerleisten und dunkle Fugen -----
  // Alle folgen den Profilkurven der Schalen und zeichnen so die geschwungenen S-Linien der Vorlage nach.
  const at = (k) => (r) => r.bot + (r.top - r.bot) * k;
  const plus = (k, d) => (r) => r.bot + (r.top - r.bot) * k + d;
  const wedge = (rings, k, h, o) => {
    put(trim, sideStrip(rings, at(k), plus(k, h), o, 0.05));
    put(seamMat, sideStrip(rings, plus(k, -0.7), at(k), 0.12, 0.12, 0.3));
  };
  const seamLine = (rings, k, h = 0.5) => put(seamMat, sideStrip(rings, at(k), plus(k, h), 0.1, 0.1, 0.3));
  seamLine(up, 0.42);
  wedge(mid, 0.74, 6, 2.4);
  put(trim, sideStrip(mid, at(0.32), plus(0.32, 1.6), 1.1, 1.1));
  seamLine(mid, 0.52);
  // Langer dunkler Schlitz an der Unterkante der Mittelschale (Vorlage: vorderer Rumpfboden)
  put(seamMat, sideStrip(mid.filter((r) => r.z < -40), at(0.1), at(0.15), 0.15, 0.15, 0.3));
  for (const rings of [low, lowA]) {
    wedge(rings, 0.6, 4, 1.6);
    seamLine(rings, 0.32);
  }
  // Schräg über die Schalen laufende, geschwungene Plattenfugen (Vorlage: lange S-Linien quer zur Schalenkante)
  const sweep = (z0, k0, z1, k1, h = 0.55) => {
    const kz = (z) => {
      const t = Math.min(1, Math.max(0, (z - z0) / (z1 - z0)));
      return k0 + (k1 - k0) * t * t * (3 - 2 * t);
    };
    return [(r) => r.bot + (r.top - r.bot) * kz(r.z), (r) => r.bot + (r.top - r.bot) * kz(r.z) + h];
  };
  const sweepSeam = (rings, z0, k0, z1, k1, zA = -1e9, zB = 1e9) => {
    const [f0, f1] = sweep(z0, k0, z1, k1);
    put(seamMat, sideStrip(rings.filter((r) => r.z >= zA && r.z <= zB), f0, f1, 0.1, 0.1, 0.3));
  };
  sweepSeam(mid, -230, 0.66, 40, 0.24, -236, 120);
  sweepSeam(mid, -60, 0.92, 170, 0.42, -40, 190);
  sweepSeam(up, -240, 0.3, -70, 0.78, -246, -40);
  sweepSeam(up, 20, 0.95, 170, 0.45, 40, 186);
  sweepSeam(low, -40, 0.85, 160, 0.35, -20, 190);
  // Lange Längsfugen auf der glatten, gewölbten Unterseite und schräg auslaufende Fugen zum Bug hin
  seamLine(low.filter((r) => r.z > -240 && r.z < 50), 0.05, 0.45);
  sweepSeam(low, -240, 0.14, -60, 0.45, -240, -40);
  sweepSeam(lowA, -40, 0.85, 160, 0.35, -20, 190);

  // ----- Gewächshaus: ein langes Fenster mit erhabener weißer Einfassung und kräftigen grauen Streben -----
  // Fensteroberkante: Höhe, ab der die Oberschale in der Seitenansicht vor dem zurückliegenden Glas liegt
  const gA = gl[0].z, gB = gl[gl.length - 1].z, SILL = [29, 37.5];
  const winTop = (z) => {
    if (z < gA + 2 || z > gB - 2) return null;
    const gr = ringAt(gl, z), ur = ringAt(up, z);
    for (let y = (ur.top + ur.bot) / 2; y > SILL[1]; y -= 0.25) {
      if (seSideX(ur, y) < seSideX(gr, y) + 0.6) return y;
    }
    return SILL[1];
  };
  // Obere Einfassung: kräftige Lippe an der Unterkante der Oberschale, außerhalb des Fensters als Schalenstufe
  const lipY = (r) => {
    const w = winTop(r.z);
    const base = r.bot + (r.top - r.bot) * 0.18;
    return w === null ? base : Math.max(SILL[1] + 0.5, Math.min(w, base + 40));
  };
  const lipO = (r) => {
    const w = winTop(r.z);
    return w === null ? 1.8 : 3.2;
  };
  put(trim, sideStrip(up, lipY, (r) => lipY(r) + 4.5, lipO, 0.05));
  put(seamMat, sideStrip(up, (r) => lipY(r) - 0.7, lipY, 0.12, 0.12, 0.3));
  // Untere Einfassung (Brüstung): breiter, vorstehender Wulst unter dem Glas
  const glIn = gl.filter((r) => r.z > gA + 3 && r.z < gB - 2);
  put(trim, sideStrip(glIn, () => SILL[0], () => SILL[1], 5.2, 4.2, 0.5));
  put(seamMat, sideStrip(glIn, () => SILL[0] - 0.6, () => SILL[0], 5.3, 5.3, 0.5));
  // Senkrechte Pfosten (hell, schlanker als zuvor), leicht hinter der Einfassung zurückliegend
  for (let z = gA + 14; z < gB - 6; z += 23) {
    const w = winTop(z);
    if (w === null || w < SILL[1] + 4) continue;
    put(mullion, ribGeo(ringAt(gl, z), SILL[1] - 1, w + 1.5, z, 3.2, 2.4, 8));
  }
  // Halle hinter dem Glas: Rückwand (HALL Einheiten hinter der Scheibe), Pflanzbeet als Boden, Bäume und Büsche
  // als gekreuzte Bildtafeln aus dem Baumatlas (je drei Tafeln, beidseitig, Normalen nach außen-oben → gleichmäßiges Licht)
  const HALL = 16, FLOOR = SILL[1] - 0.25;
  const gridGeo = (ni, nj, P, U, out) => {
    const pos = [], uv = [], idx = [];
    for (let i = 0; i <= ni; i++) for (let j = 0; j <= nj; j++) { pos.push(...P(i, j)); uv.push(...U(i, j)); }
    const row = nj + 1;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    // Umlaufsinn an einem Viereck aus der Mitte prüfen
    const v = (k) => new THREE.Vector3(pos[k * 3], pos[k * 3 + 1], pos[k * 3 + 2]);
    const a0 = Math.floor(ni / 2) * row + Math.floor(nj / 2);
    const nrm = new THREE.Vector3().crossVectors(v(a0 + 1).sub(v(a0)), v(a0 + row).sub(v(a0)));
    const flip = nrm.dot(new THREE.Vector3(...out)) < 0;
    for (let i = 0; i < ni; i++) {
      for (let j = 0; j < nj; j++) {
        const a = i * row + j, b = a + 1, d = a + row, c = d + 1;
        if (flip) idx.push(a, d, b, b, d, c);
        else idx.push(a, b, d, b, c, d);
      }
    }
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  };
  const hallX = (r, y) => Math.max(1, seSideX(r, y) - HALL);
  for (const s of [-1, 1]) {
    const NJ = 8;
    put(hall, gridGeo(gl.length - 1, NJ, (i, j) => {
      const r = gl[i], y = 30 + (r.top - 30.5) * (j / NJ);
      return [s * hallX(r, y), y, r.z];
    }, (i, j) => {
      const r = gl[i], y = 30 + (r.top - 30.5) * (j / NJ);
      return [r.z / 44, (y - 30) / 52];
    }, [s, 0, 0]));
    put(soil, gridGeo(gl.length - 1, 1, (i, j) => {
      const r = gl[i];
      return [s * (j ? seSideX(r, FLOOR) + 0.3 : hallX(r, FLOOR) - 0.5), FLOOR, r.z];
    }, (i, j) => [i / 4, j], [0, 1, 0]));
  }
  {
    const tr = rng(57);
    const tp = [], tn = [], tu = [];
    const tree = (s, xb, yb, zb, h, cell, rot) => {
      const C = TREE_CELLS[cell], w = h * C.ar;
      const n = new THREE.Vector3(s * 0.6, 0.8, 0).normalize();
      for (let k = 0; k < 3; k++) {
        const a = rot + (k * Math.PI) / 3, dx = Math.sin(a) * w / 2, dz = Math.cos(a) * w / 2;
        const P = [[xb - dx, yb, zb - dz], [xb + dx, yb, zb + dz], [xb + dx, yb + h, zb + dz], [xb - dx, yb + h, zb - dz]];
        const U = [[C.u0, C.v0], [C.u1, C.v0], [C.u1, C.v1], [C.u0, C.v1]];
        for (const tri of [[0, 1, 2, 0, 2, 3], [0, 2, 1, 0, 3, 2]]) {
          for (const q of tri) { tp.push(...P[q]); tn.push(n.x, n.y, n.z); tu.push(...U[q]); }
        }
      }
    };
    for (const s of [-1, 1]) {
      for (let z = gA + 8; z < gB - 6; z += 2.2 + tr() * 2.8) {
        const w = winTop(z);
        if (w === null || w < SILL[1] + 9) continue;
        const gr = ringAt(gl, z);
        const xg = seSideX(gr, FLOOR + 1), xh = hallX(gr, FLOOR + 1);
        const room = w - FLOOR - 1.5;
        // Bäume: hintere Reihe groß, vordere kleiner; Breite so begrenzt, dass keine Tafel durch Glas oder Rückwand ragt
        const t = tr();
        const xb = xh + 2 + (xg - xh - 4) * (0.15 + t * 0.7);
        let h = room * (0.58 + (1 - t) * 0.3 + tr() * 0.1);
        const cell = Math.floor(tr() * 3);
        const lim = Math.min(xb - xh - 0.4, Math.min(xg, seSideX(gr, FLOOR + h)) - xb - 0.6);
        h = Math.min(h, (2 * lim) / TREE_CELLS[cell].ar);
        if (h > 3) tree(s, s * xb, FLOOR, z + (tr() - 0.5) * 2, h, cell, tr() * Math.PI);
        // Büsche dicht hinter der Brüstung und am Fuß der Bäume
        if (tr() < 0.75) {
          const xs = xg - 1.8 - tr() * 3;
          const hs = Math.min(2.4 + tr() * 3.2, 2 * (xg - xs - 0.4));
          tree(s, s * xs, FLOOR - 0.3, z + (tr() - 0.5) * 3, hs, 3 + Math.floor(tr() * 2), tr() * Math.PI);
        }
      }
    }
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3));
    tg.setAttribute('normal', new THREE.Float32BufferAttribute(tn, 3));
    tg.setAttribute('uv', new THREE.Float32BufferAttribute(tu, 2));
    put(leaves, tg);
  }

  // ----- Geschlossener Bug (Vorlage: spitze, glatte Nase, keine Stirnöffnung) -----
  const BOW = [[-268, 60, 42, -40, 4], [-265, 65, 47, -43, 4.4], [-258, 67, 50, -45, 4.6], [-246, 67, 50, -44, 4.6]];
  const bow = dense(BOW, 3);
  put(white, smoothLoft(bow, { capStart: false, capEnd: false, vUnit: 100 }));
  shellColliders(bow, 12, colShell, hallCut);
  const front = new THREE.Shape();
  for (let j = 0; j <= 64; j++) {
    const [x, y] = seRing(bow[0], j / 64);
    if (j === 0) front.moveTo(x, y);
    else front.lineTo(x, y);
  }
  front.closePath();
  const frontGeo = new THREE.ShapeGeometry(front, 4);
  frontGeo.rotateY(Math.PI);
  put(plain, place(frontGeo, [0, 0, -268]));
  put(seamMat, place(new THREE.TorusGeometry(28, 0.7, 6, 28), [0, 2, -266.5], [Math.PI / 2, 0, 0], [1.6, 1.15, 1]));

  // ----- Startkorridor (mündet in der mittleren Steuerbordbucht) -----
  const hangar = buildHangar();
  g.add(hangar);

  // ----- Startbuchten an beiden Flanken (Vorlage Carrier.jpg: drei leuchtende Buchten je Seite) -----
  // Eigene Meshes, nicht im Hallen-Clip: die offene Bucht sitzt genau im ausgesparten Volumen.
  // Alles unbeleuchtet (MeshBasic): Innenräume bleiben auch im Schatten des Rumpfs lesbar, blaue Rahmen leuchten (Bloom).
  const basicMat = (r, gg, bb) => {
    const m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    m.color.setRGB(r, gg, bb);
    return m;
  };
  const bayFrameMat = new THREE.MeshStandardMaterial({ color: 0xd5dbe2, metalness: 0.35, roughness: 0.4 });
  const bayGlowMat = basicMat(0.3, 1.0, 2.2);
  const roomFloor = basicMat(0.3, 0.34, 0.42);
  const roomCeil = basicMat(0.2, 0.24, 0.32);
  const roomWall = basicMat(0.16, 0.2, 0.28);
  const roomBack = basicMat(0.09, 0.12, 0.18);
  const roomLamp = basicMat(1.8, 1.9, 2.1);
  const roomLine = basicMat(0.8, 0.5, 0.08);
  const roomShip = basicMat(0.62, 0.67, 0.74);
  const roomShipDark = basicMat(0.2, 0.22, 0.27);
  const roomEngine = basicMat(0.4, 1.0, 2.0);
  // Abgeschrägtes Rechteck (wie der Hallenquerschnitt und die Buchten der Vorlage); Loch = kleinere Form
  const bayShape = (hw, hh, hole = 0, cham = 0.38) => {
    const pts = (k) => {
      const w = hw * k, h = hh * k;
      return [[-w * (1 - cham), h], [w * (1 - cham), h], [w, h * (1 - cham)], [w, -h * (1 - cham)], [w * (1 - cham), -h], [-w * (1 - cham), -h], [-w, -h * (1 - cham)], [-w, h * (1 - cham)]];
    };
    const sh = new THREE.Shape();
    pts(1).forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    sh.closePath();
    if (hole > 0) {
      const ph = new THREE.Path();
      pts(hole).forEach(([x, y], i) => (i ? ph.lineTo(x, y) : ph.moveTo(x, y)));
      ph.closePath();
      sh.holes.push(ph);
    }
    return sh;
  };
  // Ring um die Öffnung (hw × hh): außen +out, innen −in
  const bayRing = (hw, hh, out, inn) => {
    const sh = bayShape(hw + out, hh + out);
    const ph = bayShape(hw - inn, hh - inn);
    sh.holes.push(new THREE.Path(ph.getPoints()));
    return sh;
  };
  // Kraftfeld in der geschlossenen Bucht: gleiches Sechseckfeld wie am Ausgang, UVs auf 0..1 normiert
  const bayFieldMat = forceFieldMaterial();
  const bayField = (hw, hh) => {
    const geo = new THREE.ShapeGeometry(bayShape(hw, hh));
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (2 * hw) + 0.5, uv.getY(i) / (2 * hh) + 0.5);
    return geo;
  };
  // Raum-Quader werden je Material gesammelt und am Ende zu einem Mesh je Material zusammengeführt
  const roomBuckets = new Map();
  const box3 = (mat, w, h, d, x, y, z, tf) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    geo.translate(x, y, z);
    if (tf) geo.applyMatrix4(tf);
    for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k);
    if (!roomBuckets.has(mat)) roomBuckets.set(mat, []);
    roomBuckets.get(mat).push(geo);
  };
  // Beleuchteter Innenraum hinter der Bucht (Gruppen-Z zeigt nach außen, Raum liegt bei −Z): Boden, Decke, Wände,
  // Deckenleuchten, Leitlinie und zwei geparkte Jäger mit der Nase zur Öffnung. gm = Matrix der Buchtgruppe.
  const bayRoom = (hw, hh, gm) => {
    const D = 20;
    const w = hw * 1.04, h = hh * 1.04;
    const add = (mat, bw, bh, bd, x, y, z, tf) => box3(mat, bw, bh, bd, x, y, z, tf ? gm.clone().multiply(tf) : gm);
    add(roomFloor, w * 2, 0.5, D, 0, -h, -D / 2);
    add(roomCeil, w * 2, 0.5, D, 0, h, -D / 2);
    add(roomWall, 0.5, h * 2, D, -w, 0, -D / 2);
    add(roomWall, 0.5, h * 2, D, w, 0, -D / 2);
    add(roomBack, w * 2, h * 2, 0.5, 0, 0, -D);
    add(roomWall, w * 1.2, h * 0.9, 0.3, 0, -h * 0.1, -D + 0.4);
    for (const lx of [-w * 0.45, 0, w * 0.45]) add(roomLamp, 3.2, 0.2, D * 0.7, lx, h - 0.4, -D * 0.5);
    add(roomLine, 0.9, 0.1, D, -w * 0.55, -h + 0.35, -D / 2);
    add(roomLine, 0.9, 0.1, D, w * 0.55, -h + 0.35, -D / 2);
    for (const sx of [-w * 0.4, w * 0.38]) {
      const tf = new THREE.Matrix4().makeTranslation(sx, -h + 2.4, -D * 0.5).scale(new THREE.Vector3(1.45, 1.45, 1.45));
      add(roomShip, 2.2, 1.6, 11, 0, 0, 0, tf);
      add(roomShip, 9, 0.25, 3.4, 0, -0.1, 1.2, tf);
      add(roomShipDark, 2.4, 0.8, 3.2, 0, 0.9, -1.6, tf);
      add(roomShipDark, 0.3, 1.8, 1.6, -1.8, 0.6, 4.4, tf);
      add(roomShipDark, 0.3, 1.8, 1.6, 1.8, 0.6, 4.4, tf);
      add(roomEngine, 1.1, 1.1, 0.4, -0.7, 0, -5.6, tf);
      add(roomEngine, 1.1, 1.1, 0.4, 0.7, 0, -5.6, tf);
    }
  };
  const bays = new THREE.Group();
  bays.name = 'launch-bays';
  const bayClips = [];
  const bayFields = [];
  // side, z, y, halbe Breite, halbe Höhe, open
  const baySpecs = [
    [1, -130, -2, 34, 16, false],
    [1, -50, -4, 34, 16, true],
    [1, 30, -6, 30, 15, false],
    [-1, -130, -2, 34, 16, false],
    [-1, -50, -4, 34, 16, false],
    [-1, 30, -6, 30, 15, false],
  ];
  for (const [side, z, y, hw, hh, open] of baySpecs) {
    const rm = ringAt(mid, z);
    const skin = seSideX(rm, y);
    const x = side * (skin - 0.4);
    const grp = new THREE.Group();
    grp.position.set(x, y, z);
    // Form in XY, Extrusion +Z; für die Flanke so drehen, dass +Z nach außen (side * +X) zeigt.
    // Die Flanke verjüngt sich nach hinten: Rahmen um den Neigungswinkel mitdrehen, sonst sinkt eine Seite im Rumpf ein.
    const slope = (seSideX(ringAt(mid, z + hw), y) - seSideX(ringAt(mid, z - hw), y)) / (2 * hw);
    grp.rotation.y = side > 0 ? Math.PI / 2 + Math.atan(slope) : -Math.PI / 2 - Math.atan(slope);
    const frame = new THREE.Mesh(new THREE.ExtrudeGeometry(bayRing(hw, hh, 4, 0), { depth: 3.2, bevelEnabled: true, bevelThickness: 0.6, bevelSize: 0.5, bevelSegments: 2 }), bayFrameMat);
    frame.position.z = -1.2;
    grp.add(frame);
    // Leuchtender Innenrand wie in der Vorlage (blau, Bloom)
    const glow = new THREE.Mesh(new THREE.ExtrudeGeometry(bayRing(hw, hh, 0.2, 1.7), { depth: 0.5, bevelEnabled: false }), bayGlowMat);
    glow.position.z = 2.2;
    grp.add(glow);
    if (!open) {
      // Außenhaut und Schalen hinter der Bucht aussparen, damit man in den Raum sieht
      const xa = side * (skin - 24), xb = side * (skin + 12);
      bayClips.push([[Math.min(xa, xb), y - hh + 0.4, z - hw + 0.4], [Math.max(xa, xb), y + hh - 0.4, z + hw - 0.4]]);
      const field = new THREE.Mesh(bayField(hw, hh), bayFieldMat);
      field.position.z = 1.0;
      field.renderOrder = 5;
      grp.add(field);
      bayFields.push(field);
      grp.updateMatrix();
      bayRoom(hw, hh, grp.matrix);
    }
    bays.add(grp);
  }
  for (const [mat, geos] of roomBuckets) bays.add(new THREE.Mesh(mergeGeometries(geos, false), mat));
  g.userData.bayFields = bayFields;
  g.add(bays);
  // Die Kraftfelder der geschlossenen Buchten laufen mit dem Takt des Ausgangsfelds
  {
    const ffs = hangar.userData.forceField;
    const base = ffs.set;
    bayFieldMat.uniforms.size.value.set(80, 36);
    ffs.set = (level, flicker, t) => {
      base(level, flicker, t);
      bayFieldMat.uniforms.time.value = t;
      // Wrack: Felder der geschlossenen Buchten aus (Carrier.darken setzt baysDark)
      for (const f of bayFields) f.visible = !g.userData.baysDark;
    };
  }

  // ----- Oberdeck: flache Glaskuppel und Antennen -----
  const dz = 140, dTop = ringAt(up, dz).top;
  put(domeGlass, place(new THREE.SphereGeometry(16, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), [0, dTop - 3, dz], [0, 0, 0], [1, 0.6, 1.5]));
  put(plain, place(new THREE.TorusGeometry(16, 1.6, 8, 40), [0, dTop - 2.6, dz], [Math.PI / 2, 0, 0], [1, 1.5, 1]));
  put(plain, place(new THREE.SphereGeometry(20, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2), [0, dTop - 6, dz], [0, 0, 0], [1, 0.4, 1.7]));
  for (const [x, z, h] of [[-4, 170, 30], [3, 176, 42], [-1, 183, 24]]) {
    const top = ringAt(up, z).top - 1;
    put(grey, place(new THREE.CylinderGeometry(0.5, 1.1, h, 6), [x, top + h / 2, z]));
    put(red, place(new THREE.SphereGeometry(1.1, 8, 6), [x, top + h, z]));
  }

  // ----- Blaue Positionslichter (Strichreihen an den Schalenkanten) -----
  for (const s of [-1, 1]) {
    for (let z = -200; z < 170; z += 34) {
      for (let k = 0; k < 3; k++) {
        const zz = z + k * 4;
        const rm = ringAt(mid, zz);
        const y = rm.bot + (rm.top - rm.bot) * 0.12;
        const x = seSideX(rm, y) + 0.2;
        put(blue, boxGeo([s * x - 0.4, y - 0.5, zz], [s * x + 0.4, y + 0.5, zz + 2.4]));
      }
    }
    for (let z = -190; z < -80; z += 46) {
      const ru = ringAt(up, z);
      const y = ru.bot + 3;
      const x = seSideX(ru, y) + 0.2;
      put(blue, boxGeo([s * x - 0.4, y - 0.4, z], [s * x + 0.4, y + 0.4, z + 3]));
    }
  }

  // ----- Fachwerk-Andockrahmen unter dem Rumpf -----
  const octShape = (R, Ri) => {
    const s = new THREE.Shape(), h = new THREE.Path();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      if (i === 0) { s.moveTo(Math.cos(a) * R, Math.sin(a) * R); h.moveTo(Math.cos(a) * Ri, Math.sin(a) * Ri); }
      else { s.lineTo(Math.cos(a) * R, Math.sin(a) * R); h.lineTo(Math.cos(a) * Ri, Math.sin(a) * Ri); }
    }
    s.closePath();
    h.closePath();
    s.holes.push(h);
    return s;
  };
  const portal = (cx, cy, z, R) => {
    // Doppelter Achteckrahmen mit Querstreben (Fachwerk-Optik)
    for (const dzz of [-2.5, 2.5]) {
      const geo = new THREE.ExtrudeGeometry(octShape(R, R - 3.2), { depth: 2, bevelEnabled: false });
      put(truss, place(geo, [cx, cy, z + dzz - 1]));
    }
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      const x = cx + Math.cos(a) * (R - 1.6), y = cy + Math.sin(a) * (R - 1.6);
      put(truss, beamGeo([x, y, z - 3.5], [x, y, z + 3.5], 1.6));
      const b2 = Math.PI / 8 + ((i + 1) * Math.PI) / 4;
      put(truss, beamGeo([x, y, z - 2.5], [cx + Math.cos(b2) * (R - 1.6), cy + Math.sin(b2) * (R - 1.6), z + 2.5], 0.9));
    }
  };
  // Vorderes Dock: zwei leere Portalrahmen hinter der Bauchnische
  const fr = { cy: -70, R: 28, zs: [-68, -36] };
  for (const z of fr.zs) portal(0, fr.cy, z, fr.R);
  for (const a of [Math.PI / 8 + Math.PI, -Math.PI / 8, Math.PI + Math.PI * 3 / 8, -Math.PI * 3 / 8]) {
    const x = Math.cos(a) * (fr.R - 1.6), y = fr.cy + Math.sin(a) * (fr.R - 1.6);
    put(truss, beamGeo([x, y, fr.zs[0]], [x, y, fr.zs[1]], 1.8));
  }
  put(truss, beamGeo([-fr.R + 3, fr.cy - 6, fr.zs[0]], [fr.R - 3, fr.cy + 6, fr.zs[1]], 1.2));
  col([-fr.R, fr.cy - fr.R, fr.zs[0] - 4], [fr.R, -52, fr.zs[1] + 4]);
  // Hinteres Dock: vier Portalrahmen um eine lange Kapsel, vorn eine Kapselnase am Rumpf
  const ar = { cy: -70, R: 33, zs: [64, 90, 116, 142] };
  for (const z of ar.zs) portal(0, ar.cy, z, ar.R);
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + (i * Math.PI) / 4;
    const x = Math.cos(a) * (ar.R - 1.6), y = ar.cy + Math.sin(a) * (ar.R - 1.6);
    put(truss, beamGeo([x, y, ar.zs[0]], [x, y, ar.zs[3]], 1.8));
  }
  for (let k = 0; k < 3; k++) {
    for (const s of [-1, 1]) {
      put(truss, beamGeo([s * (ar.R - 2), ar.cy - 8, ar.zs[k]], [s * (ar.R - 2), ar.cy + 8, ar.zs[k + 1]], 1.1));
    }
  }
  // Andock-Aussparung: Mechanik an der Decke, Spanten an den Stirnwänden, Kranschienen
  put(dark, boxGeo([-26, -47, 58], [26, -41, 150]));
  for (let z = 60; z < 150; z += 9) put(grey, boxGeo([-24, -50, z], [24, -46, z + 4]));
  for (const x of [-40, -32, 32, 40]) put(truss, boxGeo([x - 1.5, -44, 54], [x + 1.5, -41, 152]));
  for (const [z0, z1] of [[53, 57], [149, 153]]) {
    for (let x = -44; x <= 44; x += 11) put(grey, boxGeo([x - 1.6, -52, z0], [x + 1.6, -30, z1]));
    put(blue, boxGeo([-40, -36, z0 - 0.3], [40, -35, z1 + 0.3]));
  }
  // Lange Kapsel durch die Rahmen, oben in die Aussparung eingezogen
  put(plain, place(new THREE.CapsuleGeometry(20, 74, 10, 24), [0, ar.cy + 4, 103], [Math.PI / 2, 0, 0], [1.1, 1, 1]));
  put(blue, boxGeo([-22.2, ar.cy + 3, 70], [-21.8, ar.cy + 5, 136]));
  put(blue, boxGeo([21.8, ar.cy + 3, 70], [22.2, ar.cy + 5, 136]));
  // Kapselnase vor dem Dock (unter der vorderen Stirnwand)
  put(plain, place(new THREE.CapsuleGeometry(15, 20, 8, 20), [0, -58, 40], [Math.PI / 2, 0, 0], [1.4, 1, 1]));
  col([-ar.R, ar.cy - ar.R, ar.zs[0] - 4], [ar.R, -42, ar.zs[3] + 4]);

  // ----- Triebwerksgondeln: je Seite zwei übereinanderliegende, glatte, eiförmige Gondeln -----
  // (Vorlage: von der Seite sieht man ein Paar; das zweite Paar liegt spiegelbildlich auf der anderen Seite)
  // Vorn eine große, ovale, dunkle Einlassöffnung, eingefasst von einem dicken, abgerundeten Wulst; dahinter
  // eine flache Fuge, dann der glatte Eikörper, der hinten stumpf in einem dunklen Düsenring endet; aus dem Heck
  // ragt, nach außen versetzt, eine große, längliche Heckkappe (Vorlage: tropfenförmiger Aufsatz am Gondelende).
  // Querschnitt Superellipse mit n ≈ 2,1…2,6 (fast elliptisch, Einlass etwas eckiger)
  const NAC_OUT = [
    [-51, 22.4, 15.8, 2.6], [-54.5, 24, 17.6, 2.55], [-56.3, 26.4, 20, 2.5], [-56.2, 29, 22.6, 2.45], [-54.6, 31.2, 24.8, 2.4],
    [-51.5, 32.6, 26.4, 2.35], [-48.4, 32.9, 26.8, 2.3], [-47.2, 32.2, 26.1, 2.3], [-45.8, 32.3, 26.2, 2.3], [-44.4, 33.1, 27, 2.3],
    [-38, 34, 28.2, 2.25], [-24, 34.6, 28.8, 2.2], [-8, 34, 28.4, 2.15], [8, 31.8, 26.6, 2.1], [22, 28.4, 23.8, 2.05],
    [32, 25, 21, 2.05], [39, 21.2, 17.8, 2.05], [43.5, 17.6, 14.8, 2.1], [45.6, 15.6, 13.2, 2.15],
    // stumpfes Ende: die Haut schlägt als Düsenlippe nach innen um
    [46.3, 14.2, 12, 2.2], [45.7, 13, 11.1, 2.2],
  ].map(([z, hw, hh, n]) => ({ z, hw, hh, n }));
  // Dunkler Einlaufkanal (schließt nahtlos an die Innenseite des Wulsts an)
  const NAC_DUCT = [[-34, 20.6, 14.2, 2.6], [-44, 21.4, 14.8, 2.6], [-51, 22.4, 15.8, 2.6]].map(([z, hw, hh, n]) => ({ z, hw, hh, n }));
  const sqShape = (hw, hh, n, holeK = 0) => {
    const sh = new THREE.Shape(), hole = new THREE.Path();
    for (let j = 0; j <= 64; j++) {
      const a = (j / 64) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), e = 2 / n;
      const x = Math.sign(c) * Math.abs(c) ** e, y = Math.sign(sn) * Math.abs(sn) ** e;
      if (j === 0) { sh.moveTo(x * hw, y * hh); hole.moveTo(x * hw * holeK, y * hh * holeK); }
      else { sh.lineTo(x * hw, y * hh); hole.lineTo(x * hw * holeK, y * hh * holeK); }
    }
    if (holeK > 0) sh.holes.push(hole);
    return sh;
  };
  // Umlaufende Plattenfuge: schmaler, dunkler Ring knapp über der Gondelhaut
  const nacSeam = (z) => {
    const r = ringAt(NAC_OUT.map((q) => ({ ...q, top: q.hh, bot: -q.hh })), z);
    return loftC([[z - 0.5], [z + 0.5]].map(([zz]) => ({ z: zz, hw: r.hw + 0.12, hh: r.top + 0.12, n: r.n })), { M: 40 });
  };
  const NZ = NAC.z, NX = NAC.x, K = NAC.k;
  for (const side of [-1, 1]) {
    const nx = side * NX;
    for (const n of [{ y: NAC.yUp, s: 1 }, { y: NAC.yLo, s: -1 }]) {
      // Teile um den Gondelmittelpunkt aufbauen, dann gemeinsam skalieren und verschieben
      const putN = (mat, geo, pos = [0, 0, 0], rot = [0, 0, 0], sc = [1, 1, 1]) => {
        place(geo, pos, rot, sc);
        put(mat, place(geo, [nx, n.y, NZ], [0, 0, 0], [K, K, K]));
      };
      putN(nacMat, loftC(NAC_OUT, { vUnit: 60 }));
      putN(dark, loftC(NAC_DUCT));
      for (const z of [-20, 12]) putN(seamMat, nacSeam(z));
      // Innenleben des Einlasses: Rückwand, eingesetzter Innenrahmen, waagerechte Lamellen
      putN(dark, new THREE.ShapeGeometry(sqShape(20.6, 14.2, 2.6), 2), [0, 0, -34.2], [0, Math.PI, 0]);
      putN(inner, new THREE.ShapeGeometry(sqShape(21, 14.5, 2.6, 0.82), 2), [0, 0, -42], [0, Math.PI, 0]);
      putN(inner, new THREE.ShapeGeometry(sqShape(21, 14.5, 2.6, 0.82), 2), [0, 0, -42], [0, 0, 0]);
      for (const y of [-6, 0, 6]) {
        const hx = 20.4 * Math.pow(1 - Math.pow(Math.abs(y) / 14.4, 2.6), 1 / 2.6);
        putN(inner, new THREE.BoxGeometry(hx * 2, 0.9, 7), [0, y, -38]);
      }
      // Außen: dunkler Schlitz seitlich hinter dem Wulst, Längsfuge, Positionslicht
      putN(seamMat, new THREE.BoxGeometry(1.4, 9, 2.6), [side * 33.4, 0, -40]);
      putN(seamMat, new THREE.BoxGeometry(12, 1, 3), [0, n.s * 28.5, -36]);
      putN(blue, new THREE.BoxGeometry(7, 2.4, 4), [-side * 4, -n.s * 28.1, -36]);
      // Düse im stumpfen Heck: kurzer dunkler Kanal, Rückwand, grauer Mittelkegel
      putN(dark, loftC([[45.7, 13, 11.1], [43.4, 12.4, 10.6]].map(([z, hw, hh]) => ({ z, hw, hh, n: 2.2 }))));
      putN(dark, new THREE.ShapeGeometry(sqShape(12.6, 10.8, 2.2), 2), [0, 0, 43.5]);
      putN(grey, new THREE.ConeGeometry(5.2, 5, 20, 1, true), [-side * 2, 0, 45.5], [Math.PI / 2, 0, 0]);
      // Große Heckkappe: länglicher Tropfen, nach außen und leicht nach oben versetzt, ragt weit über das Heck hinaus
      const PCX = side * 16, PCY = 2.5;
      const POD = [[22, 6], [29, 9.4], [38, 11.4], [49, 11.9], [60, 11.1], [68, 9.3], [74, 7], [78, 4.5], [80, 2.1], [80.7, 0.3]];
      putN(nacMat, loftC(POD.map(([z, r]) => ({ z, cx: PCX, cy: PCY, hw: r, hh: r * 0.92, n: 2.1 })), { vUnit: 40, M: 32 }));
      const podR = (z) => ringAt(POD.map(([pz, r]) => ({ z: pz, hw: r, top: r, bot: -r, n: 2 })), z).hw;
      for (const z of [56, 70]) {
        const r = Math.max(podR(z - 0.45), podR(z + 0.45));
        putN(seamMat, loftC([z - 0.45, z + 0.45].map((zz) => ({ z: zz, cx: PCX, cy: PCY, hw: r + 0.14, hh: r * 0.92 + 0.14, n: 2.1 })), { M: 32 }));
      }
      putN(blue, new THREE.BoxGeometry(0.6, 1.6, 3), [PCX + side * 11.8, PCY, 50]);
      // Abgasschein: Ring in der Düse, Lichtkegel hinter dem Heck (um die Kappe herum, zur Innenseite hin)
      const glow = new THREE.Mesh(new THREE.RingGeometry(5.6 * K, 12 * K, 32), glowMaterial(0xa8dcff));
      glow.position.set(nx - side * 2 * K, n.y, NZ + 44 * K);
      g.add(glow);
      for (const [size, z, ox, color] of [[130, 88, -6, 0x5aa8ff], [56, 58, -5, 0xcfeaff]]) {
        const sp = glowSprite(color, size * K);
        sp.position.set(nx + side * ox * K, n.y, NZ + z * K);
        g.add(sp);
      }
      for (const [z0, z1, hw, hh] of [[-56, -30, 29, 23], [-30, 14, 32, 26], [14, 44, 24, 19]]) {
        col([nx - hw * K, n.y - hh * K, NZ + z0 * K], [nx + hw * K, n.y + hh * K, NZ + z1 * K]);
      }
      // Heckkappe als eigener Kollisionsquader
      col([nx + (PCX - 8) * K, n.y + (PCY - 7.5) * K, NZ + 44 * K], [nx + (PCX + 8) * K, n.y + (PCY + 7.5) * K, NZ + 74 * K]);
    }
    // Senkrechte Strebe zwischen oberer und unterer Gondel (innen, hinten), leicht zum Rumpf gebogen,
    // mit eingelassener Fuge und Gelenkkasten in der Mitte
    const sx = nx - side * 9, sz = NZ + 16 * K;
    const yA = NAC.yLo + 18 * K, yB = NAC.yUp - 18 * K, ym = (yA + yB) / 2;
    const py = [[yA - 6, 0, 10, 15], [yA + 6, -2, 8.5, 13], [ym, -4, 7.8, 12], [yB - 6, -2, 8.5, 13], [yB + 6, 0, 10, 15]]
      .map(([z, cx, hw, hh]) => ({ z, cx: side * cx, hw, hh, n: 3.2 }));
    const strutGeo = loftC(py, { vUnit: 40 });
    strutGeo.rotateX(-Math.PI / 2);
    put(trim, place(strutGeo, [sx, 0, sz]));
    const bx = sx - side * 4;
    put(grey, boxGeo([bx - 3, yA + 8, sz - 12.6], [bx + 3, yB - 8, sz - 10]));
    put(grey, boxGeo([bx - 9.5, ym - 6, sz - 10], [bx + 9.5, ym + 6, sz + 10]));
    put(seamMat, boxGeo([bx - 9.9, ym - 0.8, sz - 10.4], [bx + 9.9, ym + 0.8, sz + 10.4]));
    col([Math.min(sx, bx) - 6, yA, sz - 9], [Math.max(sx, bx) + 6, yB, sz + 9]);
    // Kräftige, gebogene Ausleger vom Heck zu den Gondeln (münden innen-vorn in die Gondel)
    const neck = (keys) => {
      const rings = keys.map(([z, cx, cy, hw, hh, nn]) => ({ z, cx: side * cx, cy, hw, hh, n: nn }));
      put(white, loftC(rings, { vUnit: 60 }));
      for (let i = 0; i < rings.length - 1; i++) {
        const a = rings[i], b = rings[i + 1];
        const hw = Math.min(a.hw, b.hw) * 0.7, hh = Math.min(a.hh, b.hh) * 0.7;
        const cx = (a.cx + b.cx) / 2, cy = (a.cy + b.cy) / 2;
        col([cx - hw, cy - hh, a.z], [cx + hw, cy + hh, b.z]);
      }
    };
    neck([[170, 12, 42, 19, 17, 3], [188, 25, 35, 18, 16, 2.8], [202, 40, 27, 17, 15.5, 2.6], [214, 54, 21, 16.5, 15, 2.5],
      [224, 66, 17.5, 16.5, 15.5, 2.4], [232, 76, 16.5, 17, 16, 2.4]]);
    neck([[172, 12, -30, 16, 13, 3], [190, 27, -42, 15.5, 13, 2.8], [205, 44, -55, 15, 13, 2.6], [218, 60, -65, 15, 13.5, 2.5],
      [230, 76, -71, 15.5, 14, 2.4]]);
    // Kragen am Übergang Ausleger → Gondel
    put(grey, loftC([[217, 17.6], [219.5, 18.4], [222, 18.4], [224.5, 17.6]].map(([z, r]) => ({ z, cx: side * 61, cy: 19, hw: r, hh: r * 0.94, n: 2.4 }))));
    put(grey, loftC([[220, 16], [222.5, 16.8], [225, 16.8], [227.5, 16]].map(([z, r]) => ({ z, cx: side * 64, cy: -66.5, hw: r, hh: r * 0.9, n: 2.4 }))));
  }

  // ----- Nach unten hängende Antennen vorn am Rumpfboden -----
  for (const [x, z, h] of [[-30, -214, 24], [-22, -206, 18], [-36, -160, 20], [30, -214, 24], [22, -206, 18], [36, -160, 20]]) {
    const r = ringAt(low, z);
    const y = r.bot + (r.top - r.bot) * 0.12;
    put(grey, place(new THREE.CylinderGeometry(0.8, 1.2, h, 6), [x, y - h / 2, z]));
    put(grey, place(new THREE.CylinderGeometry(1.6, 1.6, 2, 8), [x, y - h * 0.7, z]));
  }

  // ----- Fahrwerk: kleine Fahrwerke unter dem Rumpf (Vorlage) -----
  for (const [x, z] of [[-28, -150], [28, -150], [-22, -40], [22, -40], [-16, 40], [16, 40]]) {
    const r = ringAt(low, z);
    const y = r.bot + 2;
    put(grey, place(new THREE.CylinderGeometry(1.4, 1.8, 10, 6), [x, y - 6, z]));
    put(dark, boxGeo([x - 4.5, y - 12, z - 2.2], [x + 4.5, y - 9.5, z + 2.2]));
    put(grey, place(new THREE.CylinderGeometry(1.5, 1.5, 1.2, 10), [x - 3.2, y - 12, z], [0, 0, Math.PI / 2]));
    put(grey, place(new THREE.CylinderGeometry(1.5, 1.5, 1.2, 10), [x + 3.2, y - 12, z], [0, 0, Math.PI / 2]));
  }

  // ----- Navigationslichter am Bug -----
  put(red, place(new THREE.SphereGeometry(2, 8, 6), [-67.5, 0, -252]));
  put(green, place(new THREE.SphereGeometry(2, 8, 6), [67.5, 0, -252]));

  // Zusammenführen: ein Mesh je Material
  for (const [mat, geos] of buckets) {
    clipHall(mat, bayClips);
    const merged = mergeGeometries(geos, false);
    const m = new THREE.Mesh(merged, mat);
    g.add(m);
  }

  // Wände, Korridorhülle und geparkte Jäger der Halle (Improvements 5b)
  for (const [a, b] of hangar.userData.colliders) col(a, b);
  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...cavity[0]), max: new THREE.Vector3(...cavity[1]) };
  // Start in der Halle auf dem Fahrwerk am Boden (Improvements 6), Nase zum Korridor (+X).
  // Anführer vorn in der Mittelbahn, Flügelmänner versetzt dahinter.
  const dir = () => new THREE.Vector3(1, 0, 0);
  const gy = HANGAR.y0 + GEAR_HEIGHT / CONFIG.scale.carrier;
  const zc = (HANGAR.z0 + HANGAR.z1) / 2;
  const spawns = [
    [-20, gy, zc],
    [-31, gy, zc - 6],
    [-31, gy, zc + 6],
    [-42, gy, zc - 9.5],
    [-42, gy, zc + 9.5],
  ].map((p) => ({ pos: new THREE.Vector3(...p), dir: dir() }));
  g.userData.hangarFloor = HANGAR.y0;
  g.userData.forceField = hangar.userData.forceField;
  g.userData.hangarReflection = hangar.userData.reflection;
  g.userData.door = {
    apron: {
      min: new THREE.Vector3(HANGAR.x0 - 4, HANGAR.y0 - 6, HANGAR.z0 - 8),
      max: new THREE.Vector3(HANGAR.x1 + 70, HANGAR.y1 + 16, HANGAR.z1 + 8),
    },
  };
  g.userData.spawns = spawns;
  g.userData.spawn = { pos: spawns[0].pos.clone(), dir: dir() };
  // Bounding-Sphäre um den lokalen Ursprung
  const box = new THREE.Box3();
  g.traverse((o) => {
    if (o.isMesh) {
      o.geometry.computeBoundingBox();
      box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrix));
    }
  });
  g.userData.radius = Math.ceil(Math.max(box.min.length(), box.max.length()) + 4);
  return g;
}
