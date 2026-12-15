// Eigener Träger „Bastion“ (Vorlage templates/Big_Space_ship.jpg). Lokale Achsen: Bug −Z, oben +Y.
// Aufbau wie in der Vorlage: mehrere übereinanderliegende, glatt gerundete Rumpfschalen (oben, Mitte, unten),
// dazwischen tief liegende dunkle Fensterbänder, Gewächshaus-Verglasung im Oberdeck, dunkle Bauchnische,
// Fachwerk-Andockrahmen unter dem Rumpf und je Seite zwei übereinanderliegende Triebwerksgondeln am Heck.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  rng, glowMaterial, glowSprite, panelTexture, SE_SEG, seColliders,
} from '../models.js';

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
// oB = oT eine Scheuerleiste, sehr kleine Werte eine dunkle Fuge.
function sideStrip(rings, y0f, y1f, oB, oT, inset = 0.8) {
  const q = new QuadSoup();
  for (const s of [-1, 1]) {
    let prev = null;
    for (const r of rings) {
      const y0 = y0f(r), y1 = y1f(r);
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

// Gewächshaus: klare Verglasung mit Bäumen, Terrassen und hellem Innenraum (Rahmen sind echte Geometrie)
// Kachel = 44 Einheiten Länge (u) × 48 Einheiten Höhe (v); v = (y − 20) / 48
// Untere Reihe y 24…38, Kämpfer 38…41.5, obere Reihe darüber
function greenhouseTextures() {
  const W = 1024, H = 1024;
  const r = rng(13);
  const C = canvas(W, H), E = canvas(W, H);
  const c = C.getContext('2d'), e = E.getContext('2d');
  const py = (y) => Math.round((1 - (y - 20) / 48) * H);
  c.fillStyle = '#e4e8ec';
  c.fillRect(0, 0, W, H);
  const tree = (bx, by, rad) => {
    // Stamm, dann Krone aus mehreren Kugeln mit Licht und Schatten
    c.fillStyle = '#4a3c2c';
    c.fillRect(bx - rad * 0.08, by - rad * 0.9, rad * 0.16, rad * 0.9);
    for (let k = 0; k < 6; k++) {
      const ox = (r() - 0.5) * rad * 1.3, oy = -rad * (0.9 + r() * 0.9);
      const rr = rad * (0.45 + r() * 0.4);
      const gv = 96 + Math.floor(r() * 70);
      c.fillStyle = `rgb(${34 + Math.floor(r() * 30)},${gv},${38 + Math.floor(r() * 26)})`;
      c.beginPath();
      c.arc(bx + ox, by + oy, rr, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = 'rgba(178,226,128,0.45)';
      c.beginPath();
      c.arc(bx + ox - rr * 0.3, by + oy - rr * 0.35, rr * 0.42, 0, Math.PI * 2);
      c.fill();
    }
  };
  // Obere Reihe: hoher Hallenraum mit Bäumen auf Terrassen
  {
    const y0 = py(41.5), y1 = 0;
    const g = c.createLinearGradient(0, y1, 0, y0);
    g.addColorStop(0, '#b4ccd3');
    g.addColorStop(0.45, '#83a3ad');
    g.addColorStop(1, '#5c7c86');
    c.fillStyle = g;
    c.fillRect(0, y1, W, y0 - y1);
    // Innenstruktur: Galeriebänder, Lichtreihen
    for (const yy of [64, 56]) {
      c.fillStyle = 'rgba(240,244,246,0.85)';
      c.fillRect(0, py(yy), W, 10);
      for (let x = 6; x < W; x += 40) {
        c.fillStyle = '#ffffff';
        c.fillRect(x, py(yy) + 12, 22, 4);
      }
    }
    // Hintere Baumreihe (heller, kleiner), vordere Reihe (größer, kräftiger)
    for (let i = 0; i < 26; i++) tree(r() * W, py(50) + r() * 20, 22 + r() * 16);
    c.fillStyle = 'rgba(150,182,192,0.28)';
    c.fillRect(0, py(60), W, py(48) - py(60));
    for (let i = 0; i < 22; i++) tree(r() * W, y0 - 6 - r() * 26, 34 + r() * 26);
    // Bodenbewuchs
    for (let i = 0; i < 120; i++) {
      c.fillStyle = `rgb(${40 + Math.floor(r() * 30)},${110 + Math.floor(r() * 60)},${42 + Math.floor(r() * 30)})`;
      c.beginPath();
      c.arc(r() * W, y0 - r() * 30, 8 + r() * 14, 0, Math.PI * 2);
      c.fill();
    }
  }
  // Untere Reihe: helle Decke mit Lichtbändern, Pflanztröge
  {
    const y0 = py(24), y1 = py(38);
    const g = c.createLinearGradient(0, y1, 0, y0);
    g.addColorStop(0, '#c9d6da');
    g.addColorStop(0.35, '#8ea9b1');
    g.addColorStop(1, '#617f88');
    c.fillStyle = g;
    c.fillRect(0, y1, W, y0 - y1);
    for (let x = 8; x < W; x += 48) {
      c.fillStyle = '#ffffff';
      c.fillRect(x, y1 + 18, 32, 5);
      c.fillRect(x + 6, y1 + 44, 20, 4);
    }
    for (let i = 0; i < 30; i++) tree(r() * W, y0 - 18, 14 + r() * 12);
    c.fillStyle = '#c4ced2';
    c.fillRect(0, y0 - 18, W, 18);
  }
  // Spiegelungen auf dem Glas (diagonale Lichtstreifen)
  c.save();
  for (let k = 0; k < 7; k++) {
    const sx = r() * W;
    const wdt = 20 + r() * 60;
    c.fillStyle = `rgba(255,255,255,${0.16 + r() * 0.18})`;
    c.beginPath();
    c.moveTo(sx, 0);
    c.lineTo(sx + wdt, 0);
    c.lineTo(sx + wdt + 260, H);
    c.lineTo(sx + 260, H);
    c.closePath();
    c.fill();
  }
  c.restore();
  // Kämpfer und Brüstung (falls die Geometrie Lücken lässt)
  c.fillStyle = '#e8ecef';
  c.fillRect(0, py(41.5), W, py(38) - py(41.5));
  c.fillRect(0, py(24), W, H - py(24));
  // Emissiv: Innenraum leicht leuchtend
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  e.globalAlpha = 0.6;
  e.drawImage(C, 0, 0);
  e.globalAlpha = 1;
  e.fillStyle = '#000';
  e.fillRect(0, py(41.5), W, py(38) - py(41.5));
  e.fillRect(0, py(24), W, H - py(24));
  return { map: tex(C), emissive: tex(E) };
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

// ---------- Rumpfprofile [z, hw, top, bot, n] ----------
// Obere Rumpfschale (mit Oberdeck); im Bereich des Gewächshauses hebt sich ihre Unterkante (Glasbogen)
const UPPER = [
  [-252, 48, 46, 22, 3, 3], [-228, 60, 60, 26, 4.4, 3.4], [-180, 67, 70, 28, 5.6, 3.4], [-100, 70, 76, 30, 5.8, 3.4],
  [-56, 70, 80, 34, 5.8, 3.4], [-16, 70, 85, 52, 5.8, 3.4], [30, 69, 88, 72, 5.8, 3.4], [80, 67, 87, 75, 5.8, 3.4], [120, 61, 80, 64, 5.6, 3.4],
  [156, 50, 66, 46, 5, 3.4], [182, 36, 52, 33, 4, 3.4], [200, 20, 41, 28, 2.6, 2.6], [208, 6, 36, 30, 2.2, 2.2],
];
// Mittlere Rumpfschale (breiteste Schale, reicht weit nach unten; Unterkante hinten angehoben → unteres Fensterband)
const MIDDLE = [
  [-252, 55, 24, -30, 3.2, 3], [-228, 67, 20, -31, 4.6, 3], [-180, 74, 14, -34, 6.2, 3], [-80, 78, 11, -36, 6.6, 3],
  [-46, 78, 20, -33, 6.6, 3], [-10, 78, 24, -24, 6.6, 3], [100, 77, 25, -18, 6.6, 3], [148, 68, 22, -18, 6, 3],
  [185, 52, 17, -18, 4.6, 3], [212, 30, 11, -13, 3, 3], [226, 10, 5, -6, 2.4, 2.4],
];
// Untere Rumpfschale (flacher Unterbau); vorn eingezogen für die Bauchnische
const LOWER = [
  [-150, 22, -28, -36, 3, 2.6], [-132, 50, -26, -52, 4, 2.8], [-110, 57, -26, -62, 4.4, 2.8], [-66, 58, -27, -64, 4.4, 2.8],
  [-34, 60, -30, -58, 4.6, 2.8], [0, 63, -30, -54, 4.8, 2.8], [70, 62, -30, -54, 4.8, 2.8],
  [130, 57, -30, -52, 4.6, 2.8], [170, 45, -29, -46, 4, 2.8], [198, 29, -25, -38, 2.6, 2.6], [214, 11, -21, -29, 2.2, 2.2],
];
// Dunkler Kern: in den Lücken zwischen den Schalen sichtbar (Fensterbänder)
const CORE = [
  [-250, 46, 30, -22, 5], [-200, 59, 34, -23, 6], [-140, 61, 35, -25, 6], [-60, 61, 36, -38, 6], [0, 61, 36, -36, 6],
  [130, 58, 34, -36, 6], [172, 44, 28, -34, 5], [205, 26, 20, -26, 4], [222, 8, 10, -16, 3],
];
// Gewächshaus-Verglasung (unter der angehobenen Oberschale)
const GLASS = [
  [-84, 22, 34, 24, 4], [-60, 61, 52, 22, 5], [-10, 63, 80, 22, 5], [100, 62, 82, 22, 5],
  [140, 54, 64, 22, 5], [170, 40, 48, 22, 4], [186, 16, 34, 24, 3],
];
// Bauchnische (dunkel): eingelassene Technikfläche in der Flanke der vorderen Bauchwölbung
const NICHE = [
  [-130, 20, -38, -50, 3], [-118, 57, -35, -56, 5], [-100, 61, -35, -57, 6], [-70, 61, -35, -57, 6], [-46, 58, -37, -55, 5.4], [-32, 22, -40, -50, 3],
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
  const glass = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: gt.map, emissive: 0xffffff, emissiveMap: gt.emissive, emissiveIntensity: 0.5,
    metalness: 0.45, roughness: 0.08,
  });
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
  const blue = new THREE.MeshBasicMaterial({ color: 0x8fd8ff });
  const red = new THREE.MeshBasicMaterial({ color: 0xff4040 });
  const green = new THREE.MeshBasicMaterial({ color: 0x40ff70 });
  const hangarInner = new THREE.MeshStandardMaterial({ color: 0x7a838e, metalness: 0.5, roughness: 0.6, map: panelTexture() });
  const frameGlow = new THREE.MeshBasicMaterial({ color: 0x7fd4ff });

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
  // Hangar-Hohlraum (Öffnung −Z)
  const cavity = [[-35, -20, -266], [35, 16, -110]];
  // Für die Kollisionsquader nach vorn verlängert, damit auch der Bugring vor der Öffnung ausgespart wird
  const cavityOpen = [[-35, -20, -400], [35, 16, -110]];

  // ----- Rumpfschalen -----
  const up = dense(UPPER), mid = dense(MIDDLE), low = dense(LOWER), core = dense(CORE);
  const gl = dense(GLASS), ni = dense(NICHE);
  put(white, smoothLoft(up, { capStart: false, vUnit: 100 }));
  put(white, smoothLoft(mid, { capStart: false, vUnit: 100 }));
  put(white, smoothLoft(low, { vUnit: 100 }));
  put(band, sideUV(smoothLoft(core, { capStart: false }), 64, 32));
  put(glass, sideUV(smoothLoft(gl), 44, 48, 20));
  put(niche, smoothLoft(ni, { vUnit: 100 }));
  for (const rings of [up, mid, low, core]) shellColliders(rings, 46, col, cavityOpen);

  // ----- Schalenkanten: keilförmige Stufen (scharfe, lange Unterkanten), Scheuerleisten und dunkle Fugen -----
  // Alle folgen den Profilkurven der Schalen und zeichnen so die geschwungenen S-Linien der Vorlage nach.
  const at = (k) => (r) => r.bot + (r.top - r.bot) * k;
  const plus = (k, d) => (r) => r.bot + (r.top - r.bot) * k + d;
  const wedge = (rings, k, h, o) => {
    put(trim, sideStrip(rings, at(k), plus(k, h), o, 0.05));
    put(seamMat, sideStrip(rings, plus(k, -0.7), at(k), 0.12, 0.12, 0.3));
  };
  const seamLine = (rings, k, h = 0.5) => put(seamMat, sideStrip(rings, at(k), plus(k, h), 0.1, 0.1, 0.3));
  wedge(up, 0.18, 5, 1.8);
  seamLine(up, 0.42);
  wedge(mid, 0.74, 6, 2.4);
  put(trim, sideStrip(mid, at(0.32), plus(0.32, 1.6), 1.1, 1.1));
  seamLine(mid, 0.52);
  // Langer dunkler Schlitz an der Unterkante der Mittelschale (Vorlage: vorderer Rumpfboden)
  put(seamMat, sideStrip(mid.filter((r) => r.z < -40), at(0.1), at(0.15), 0.15, 0.15, 0.3));
  wedge(low, 0.6, 4, 1.6);
  seamLine(low, 0.32);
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

  // ----- Gewächshaus: echte, kräftige weiße Fensterrahmen -----
  const gStart = gl[0].z + 6, gEnd = gl[gl.length - 1].z - 4;
  for (let z = gStart + 10; z < gEnd; z += 29) {
    const gr = ringAt(gl, z);
    const yTop = Math.min(gr.top - 1.5, ringAt(up, z).bot + 3);
    if (yTop > 45) put(trim, ribGeo(gr, 41, yTop, z, 2.6, 1.6));
  }
  for (let z = gStart + 4; z < gEnd; z += 27) {
    const gr = ringAt(gl, z);
    const yTop = Math.min(gr.top - 1, ringAt(up, z).bot + 3);
    put(trim, ribGeo(gr, Math.max(gr.bot + 0.5, ringAt(mid, z).top - 1.5), Math.min(38.5, yTop), z, 2.4, 1.4, 6));
  }
  put(trim, sideStrip(gl.filter((r) => r.top > 44 && r.z > gStart), () => 38, () => 41.6, 1.8, 1.8));

  // ----- Bugring mit Hangaröffnung -----
  const BOW = [[-268, 52, 40, -38, 2.8], [-264, 60, 47, -42, 3], [-256, 63, 50, -44, 3.2], [-244, 62, 50, -43, 3.2]];
  const bow = dense(BOW, 3);
  put(white, smoothLoft(bow, { capStart: false, capEnd: false, vUnit: 100 }));
  shellColliders(bow, 12, col, cavityOpen);
  const front = new THREE.Shape();
  for (let j = 0; j <= 64; j++) {
    const [x, y] = seRing(bow[0], j / 64);
    if (j === 0) front.moveTo(x, y);
    else front.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.moveTo(-36, -21); hole.lineTo(36, -21); hole.lineTo(36, 17); hole.lineTo(-36, 17); hole.closePath();
  front.holes.push(hole);
  const frontGeo = new THREE.ShapeGeometry(front, 4);
  frontGeo.rotateY(Math.PI);
  put(plain, place(frontGeo, [0, 0, -268]));
  // Abgesetzte Rahmenplatten um die Öffnung (Schürze), dunkle Fugen
  put(grey, boxGeo([-44, 17, -269.5], [44, 23, -266]));
  put(grey, boxGeo([-44, -27, -269.5], [44, -21, -266]));
  put(grey, boxGeo([-44, -21, -269.5], [-36, 17, -266]));
  put(grey, boxGeo([36, -21, -269.5], [44, 17, -266]));
  for (const [a, b] of [
    [[-37, 16.5, -270.2], [37, 18, -269]], [[-37, -22, -270.2], [37, -20.5, -269]],
    [[-37.5, -22, -270.2], [-36, 18, -269]], [[36, -22, -270.2], [37.5, 18, -269]],
  ]) put(frameGlow, boxGeo(a, b));
  // Leitlichter (Chevrons) unter der Öffnung
  for (let k = 0; k < 5; k++) {
    for (const s of [-1, 1]) put(blue, beamGeo([s * (6 + k * 6), -31, -268.6], [s * (10 + k * 6), -35, -268.6], 1.2));
  }

  // ----- Hangar: Verkleidung, Rippen, Deckenlichter, Landebahn -----
  put(hangarInner, boxGeo([-36, -21, -266], [36, -20, -110]));
  put(hangarInner, boxGeo([-36, 16, -266], [36, 17, -110]));
  put(hangarInner, boxGeo([-36, -21, -266], [-35, 17, -110]));
  put(hangarInner, boxGeo([35, -21, -266], [36, 17, -110]));
  put(hangarInner, boxGeo([-35, -20, -111], [35, 16, -110]));
  for (let z = -250; z <= -122; z += 16) {
    put(grey, boxGeo([-35, -20, z], [-33.5, 16, z + 2]));
    put(grey, boxGeo([33.5, -20, z], [35, 16, z + 2]));
    put(grey, boxGeo([-35, 14.5, z], [35, 16, z + 2]));
    put(frameGlow, boxGeo([-20, 15.6, z + 6], [20, 15.9, z + 8]));
  }
  for (let z = -262; z <= -116; z += 8) {
    for (const x of [-28, 28]) put(blue, boxGeo([x - 0.8, -19.9, z - 1.5], [x + 0.8, -19.6, z + 1.5]));
    put(blue, boxGeo([-0.4, -19.9, z - 2.5], [0.4, -19.7, z + 2.5]));
  }
  // Leuchtendes Tor an der Rückwand
  for (const [a, b] of [[[-18, -20, -111.2], [-16, 8, -111]], [[16, -20, -111.2], [18, 8, -111]], [[-18, 6, -111.2], [18, 8, -111]]]) {
    put(frameGlow, boxGeo(a, b));
  }
  const hangarLight = new THREE.PointLight(0xbfdcff, 3, 260, 1.2);
  hangarLight.position.set(0, 10, -185);
  g.add(hangarLight);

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
    for (let z = -190; z < 150; z += 46) {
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
  const ar = { cy: -76, R: 35, zs: [62, 90, 118, 146] };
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
  // Mechanik-Gehäuse am Rumpfboden über dem Dock
  put(dark, boxGeo([-22, -56, 56], [22, -48, 152]));
  for (let z = 60; z < 150; z += 9) put(grey, boxGeo([-20, -59, z], [20, -54, z + 4]));
  // Lange Kapsel durch die Rahmen
  put(plain, place(new THREE.CapsuleGeometry(20, 74, 10, 24), [0, ar.cy - 4, 104], [Math.PI / 2, 0, 0], [1.1, 1, 1]));
  put(blue, boxGeo([-22.2, ar.cy - 5, 70], [-21.8, ar.cy - 3, 140]));
  put(blue, boxGeo([21.8, ar.cy - 5, 70], [22.2, ar.cy - 3, 140]));
  // Kapselnase vor dem Dock (am Rumpf)
  put(plain, place(new THREE.CapsuleGeometry(15, 20, 8, 20), [0, -56, 40], [Math.PI / 2, 0, 0], [1.4, 1, 1]));
  col([-ar.R, ar.cy - ar.R, ar.zs[0] - 4], [ar.R, -52, ar.zs[3] + 4]);

  // ----- Triebwerksgondeln: je Seite zwei übereinanderliegende, bauchige Gondeln mit abgerundet-rechteckigem Einlass -----
  // (Vorlage: von der Seite sieht man ein Paar; das zweite Paar liegt spiegelbildlich auf der anderen Seite)
  // Außenhaut von der Einlauflippe nach hinten; Querschnitt Superellipse (n ≈ 3 → „Squircle“)
  const NAC_OUT = [
    [-50, 18.5, 12.5, 3.4], [-53, 19.8, 13.8, 3.3], [-55.2, 22.2, 16.2, 3.1], [-55.6, 25, 19, 2.9], [-54.2, 27.8, 21.8, 2.7],
    [-50.5, 30.2, 24.6, 2.6], [-42, 32.4, 27, 2.5], [-24, 33.6, 28.4, 2.4], [-4, 33.4, 28.4, 2.35], [14, 31.4, 27, 2.3],
    [28, 27, 23.6, 2.2], [39, 20.5, 18.4, 2.1], [47, 13, 12, 2],
  ].map(([z, hw, hh, n]) => ({ z, hw, hh, n }));
  // Dunkler Einlaufkanal (schließt nahtlos an die Lippe an)
  const NAC_DUCT = [[-28, 17, 11.2, 3.5], [-40, 17.8, 11.8, 3.5], [-50, 18.5, 12.5, 3.4]].map(([z, hw, hh, n]) => ({ z, hw, hh, n }));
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
  const NZ = NAC.z, NX = NAC.x, K = NAC.k;
  for (const side of [-1, 1]) {
    const nx = side * NX;
    for (const n of [{ y: NAC.yUp, s: 1 }, { y: NAC.yLo, s: -1 }]) {
      // Teile um den Gondelmittelpunkt aufbauen, dann gemeinsam skalieren und verschieben
      const putN = (mat, geo, pos = [0, 0, 0], rot = [0, 0, 0], sc = [1, 1, 1]) => {
        place(geo, pos, rot, sc);
        put(mat, place(geo, [nx, n.y, NZ], [0, 0, 0], [K, K, K]));
      };
      putN(white, loftC(NAC_OUT, { vUnit: 60 }));
      putN(dark, loftC(NAC_DUCT));
      // Innenleben des Einlasses: Rückwand, eingesetzter Innenrahmen, senkrechte Leitschaufeln, Querholm, Nabe
      putN(dark, new THREE.ShapeGeometry(sqShape(17.2, 11.4, 3.5), 2), [0, 0, -28.2], [0, Math.PI, 0]);
      putN(inner, new THREE.ShapeGeometry(sqShape(18, 12, 3.5, 0.8), 2), [0, 0, -41], [0, Math.PI, 0]);
      putN(inner, new THREE.ShapeGeometry(sqShape(18, 12, 3.5, 0.8), 2), [0, 0, -41], [0, 0, 0]);
      for (let k = -2; k <= 2; k++) {
        const x = k * 5.2;
        const hy = 11.8 * Math.pow(1 - Math.pow(Math.abs(x) / 17.8, 3.5), 1 / 3.5);
        putN(inner, new THREE.BoxGeometry(0.9, hy * 2, 10), [x, 0, -34]);
      }
      putN(inner, new THREE.BoxGeometry(34, 1.4, 8), [0, 0, -33]);
      putN(inner, new THREE.SphereGeometry(4.5, 16, 10), [0, 0, -30], [0, 0, 0], [1, 1, 1.3]);
      // Außen: dunkler Schlitz hinter der Lippe, Fuge, seitlicher Heckwulst, Positionslicht
      putN(seamMat, new THREE.BoxGeometry(1.2, 18, 2), [side * 32.2, 0, -38]);
      putN(seamMat, new THREE.BoxGeometry(18, 1.2, 1.2), [0, n.s * 28.3, -18]);
      putN(white, new THREE.SphereGeometry(10, 20, 12), [side * 30.5, -n.s * 2, 20], [0, 0, 0], [0.8, 0.9, 2.5]);
      putN(grey, new THREE.ConeGeometry(6.5, 11, 16), [side * 30.5, -n.s * 2, 47.5], [Math.PI / 2, 0, 0]);
      putN(blue, new THREE.BoxGeometry(7, 3, 4), [-side * 4, -n.s * 27.6, -40]);
      // Düse, Heckkegel
      putN(grey, new THREE.CylinderGeometry(12.5, 9, 10, 32, 1, true), [0, 0, 53], [Math.PI / 2, 0, 0]);
      putN(dark, new THREE.CircleGeometry(12.4, 32), [0, 0, 48.5]);
      putN(plain, new THREE.ConeGeometry(7, 22, 20), [0, 0, 64], [Math.PI / 2, 0, 0]);
      const glow = new THREE.Mesh(new THREE.CircleGeometry(10 * K, 32), glowMaterial(0xa8dcff));
      glow.position.set(nx, n.y, NZ + 58.5 * K);
      g.add(glow);
      for (const [size, z, color] of [[120, 92, 0x5aa8ff], [50, 66, 0xcfeaff]]) {
        const sp = glowSprite(color, size * K);
        sp.position.set(nx, n.y, NZ + z * K);
        g.add(sp);
      }
      col([nx - 33 * K, n.y - 27 * K, NZ - 55 * K], [nx + 33 * K, n.y + 27 * K, NZ + 48 * K]);
    }
    // Verbindungspylon zwischen den Gondeln: geschwungener, taillierter Steg mit Gelenkkasten
    const yA = NAC.yLo + 22 * K, yB = NAC.yUp - 22 * K, ym = (yA + yB) / 2;
    const py = [[yA - 4, 11.5, 19], [yA + 6, 9.5, 16.5], [ym, 8.5, 14.5], [yB - 6, 9.5, 16.5], [yB + 4, 11.5, 19]]
      .map(([z, hw, hh]) => ({ z, hw, hh, n: 3 }));
    const pylon = loftC(py, { vUnit: 40 });
    pylon.rotateX(-Math.PI / 2);
    put(white, place(pylon, [nx, 0, NZ + 12]));
    put(grey, boxGeo([nx - 9, ym - 7, NZ - 1], [nx + 9, ym + 7, NZ + 25]));
    put(seamMat, boxGeo([nx - 9.4, ym - 1, NZ - 1.4], [nx + 9.4, ym + 1, NZ + 25.4]));
    put(grey, boxGeo([nx - 4, ym + 7, NZ + 4], [nx + 4, ym + 11, NZ + 20]));
    col([nx - 7, yA, NZ - 3], [nx + 7, yB, NZ + 27]);
    // Geformte Hälse vom Heck zu den Gondeln (oben kräftig aus der Oberschale, unten schlanker aus dem Unterbau)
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
    neck([[140, 26, 46, 20, 20, 3], [166, 36, 35, 17, 16, 2.9], [190, 49, 26, 14, 13, 2.7], [208, 60, 20, 12.5, 12, 2.6],
      [222, 69, 17, 13, 13, 2.5], [234, 74, 16.5, 15, 15, 2.5]]);
    neck([[150, 26, -38, 14, 11, 3], [178, 40, -48, 11, 10, 2.8], [204, 57, -61, 10, 10, 2.6], [222, 69, -69, 11, 11, 2.5],
      [234, 74, -71, 13, 13, 2.5]]);
    // Kragen am Übergang Hals → Gondel
    put(grey, loftC([[218, 15.6], [221, 16.4], [224, 16.4], [227, 15.6]].map(([z, r]) => ({ z, cx: side * 68, cy: 17, hw: r, hh: r, n: 2.5 }))));
  }

  // ----- Nach unten hängende Antennen vorn am Rumpfboden -----
  for (const [x, z, h] of [[-30, -214, 24], [-22, -206, 18], [-36, -160, 20], [30, -214, 24], [22, -206, 18], [36, -160, 20]]) {
    const r = ringAt(mid, z);
    const y = r.bot + 2;
    put(grey, place(new THREE.CylinderGeometry(0.8, 1.2, h, 6), [x, y - h / 2, z]));
    put(grey, place(new THREE.CylinderGeometry(1.6, 1.6, 2, 8), [x, y - h * 0.7, z]));
  }

  // ----- Navigationslichter am Bug -----
  put(red, place(new THREE.SphereGeometry(2, 8, 6), [-61, 0, -250]));
  put(green, place(new THREE.SphereGeometry(2, 8, 6), [61, 0, -250]));

  // Zusammenführen: ein Mesh je Material
  for (const [mat, geos] of buckets) {
    const merged = mergeGeometries(geos, false);
    const m = new THREE.Mesh(merged, mat);
    g.add(m);
  }

  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...cavity[0]), max: new THREE.Vector3(...cavity[1]) };
  // Startplätze: Anführer vorn Mitte, Flügelmänner in V-Formation dahinter
  const dir = () => new THREE.Vector3(0, 0, -1);
  const spawns = [
    [0, -8, -170], [-12, -8, -156], [12, -8, -156], [-24, -8, -142], [24, -8, -142],
  ].map((p) => ({ pos: new THREE.Vector3(...p), dir: dir() }));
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
