// Prozedurale Schiffsmodelle. Alle Schiffe blicken entlang −Z (lokal).
// Gemeinsame Helfer (Texturen, Lofts, Kollisionsquader), Cockpit, Geschütztürme und Raketen.
// Die Schiffsmodelle nach den Vorlagen in templates/ liegen in src/models/.

import * as THREE from 'three';

// ---------- Texturen ----------
export function makeCanvas(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ---------- Fenster ----------
// Zeichnet ein Fenster in alle Kanäle: Farbe (Rahmen, dunkles Glas mit Spiegelung, Sprossen),
// Leuchten (Innenlicht mit Verlauf, warm oder kühl), Relief (Rahmen erhaben, Scheibe vertieft) und Rauheit (Glas glatt).
export function drawWindow(ch, x, y, w, h, lit, r, opts = {}) {
  const { c, e, b, ro } = ch;
  const frame = opts.frame || '#6a707a';
  // Rahmen
  c.fillStyle = frame;
  c.fillRect(x - 1, y - 1, w + 2, h + 2);
  // Glas: dunkel mit hellem Himmelsreflex oben
  const gr = c.createLinearGradient(x, y, x + w * 0.4, y + h);
  gr.addColorStop(0, '#5d7088');
  gr.addColorStop(0.35, '#18232f');
  gr.addColorStop(1, '#0b1118');
  c.fillStyle = gr;
  c.fillRect(x, y, w, h);
  // Sprossen bei größeren Fenstern
  const mull = opts.mullions || (w >= 9 ? Math.floor(w / 6) : 0);
  c.fillStyle = frame;
  for (let i = 1; i <= mull; i++) c.fillRect(x + Math.round((w * i) / (mull + 1)), y, 1, h);
  if (opts.transom && h >= 8) c.fillRect(x, y + Math.round(h * 0.38), w, 1);
  // Relief und Rauheit
  if (b) {
    b.fillStyle = '#c8c8c8';
    b.fillRect(x - 1, y - 1, w + 2, h + 2);
    b.fillStyle = '#3a3a3a';
    b.fillRect(x, y, w, h);
  }
  if (ro) {
    ro.fillStyle = '#1c1c1c';
    ro.fillRect(x, y, w, h);
  }
  if (lit && e) {
    const warm = r() < 0.72;
    const k = 0.45 + r() * 0.55;
    const col = warm ? [255, 196, 120] : [165, 205, 255];
    const eg = e.createLinearGradient(x, y, x, y + h);
    const rgb = (f) => `rgb(${Math.floor(col[0] * k * f)},${Math.floor(col[1] * k * f)},${Math.floor(col[2] * k * f)})`;
    eg.addColorStop(0, rgb(0.55));
    eg.addColorStop(1, rgb(1));
    e.fillStyle = eg;
    e.fillRect(x, y, w, h);
    // Sprossen und gelegentliche Silhouetten verdecken das Licht
    e.fillStyle = '#000';
    for (let i = 1; i <= mull; i++) e.fillRect(x + Math.round((w * i) / (mull + 1)), y, 1, h);
    if (opts.transom && h >= 8) e.fillRect(x, y + Math.round(h * 0.38), w, 1);
    if (r() < 0.12) e.fillRect(x + Math.floor(r() * (w - 2)), y + Math.floor(h * 0.35), 2, h - Math.floor(h * 0.35));
  }
}

// ---------- Rumpftexturen (Platten, Fugen, Luken, Fensterreihen) ----------
// Liefert Farb-, Leucht-, Relief- und Rauheitstextur, die exakt zueinander passen.
export const _hullSets = {};
export function hullTextureSet(variant = 'grey') {
  if (_hullSets[variant]) return _hullSets[variant];
  const S = 1024;
  const white = variant === 'white';
  const r = rng(white ? 21 : 7);
  const cv = () => {
    const el = document.createElement('canvas');
    el.width = el.height = S;
    return el;
  };
  const C = cv(), E = cv(), B = cv(), R = cv();
  const ch = { c: C.getContext('2d'), e: E.getContext('2d'), b: B.getContext('2d'), ro: R.getContext('2d') };
  const { c, e, b, ro } = ch;
  c.fillStyle = white ? '#e4e6e9' : '#bcbfc4';
  c.fillRect(0, 0, S, S);
  e.fillStyle = '#000';
  e.fillRect(0, 0, S, S);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, S, S);
  ro.fillStyle = '#909090';
  ro.fillRect(0, 0, S, S);

  // Platten unterschiedlicher Größe (auf 32er-Raster) mit leicht variierender Tönung und Rauheit
  const sizes = [32, 64, 64, 96, 128, 192];
  for (let i = 0; i < 700; i++) {
    const w = sizes[Math.floor(r() * sizes.length)];
    const h = sizes[Math.floor(r() * 4)] / (r() < 0.5 ? 1 : 2);
    const x = Math.floor(r() * (S / 32)) * 32;
    const y = Math.floor(r() * (S / 32)) * 32;
    const v = white ? 218 + Math.floor(r() * 26) : 176 + Math.floor(r() * 40);
    c.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
    c.fillRect(x, y, w, h);
    const bv = 118 + Math.floor(r() * 20);
    b.fillStyle = `rgb(${bv},${bv},${bv})`;
    b.fillRect(x, y, w, h);
    const rv = 110 + Math.floor(r() * 70);
    ro.fillStyle = `rgb(${rv},${rv},${rv})`;
    ro.fillRect(x, y, w, h);
  }
  // Plattenfugen (Farbe dunkel, Relief vertieft) entlang des 32er-Rasters, unregelmäßig
  c.strokeStyle = white ? 'rgba(110,116,126,0.55)' : 'rgba(40,42,48,0.6)';
  b.strokeStyle = '#3a3a3a';
  c.lineWidth = b.lineWidth = 1;
  for (let i = 0; i < 360; i++) {
    const x = Math.floor(r() * (S / 32)) * 32 + 0.5;
    const y = Math.floor(r() * (S / 32)) * 32 + 0.5;
    const w = sizes[Math.floor(r() * sizes.length)];
    const h = sizes[Math.floor(r() * 4)] / 2;
    c.strokeRect(x, y, w, h);
    b.strokeRect(x, y, w, h);
  }
  for (let k = 0; k <= S; k += 128) {
    for (const g of [c, b]) {
      g.beginPath();
      g.moveTo(k + 0.5, 0);
      g.lineTo(k + 0.5, S);
      g.moveTo(0, k + 0.5);
      g.lineTo(S, k + 0.5);
      g.stroke();
    }
  }
  // Nieten entlang einiger Fugen
  c.fillStyle = white ? 'rgba(120,126,136,0.6)' : 'rgba(60,62,68,0.7)';
  b.fillStyle = '#b0b0b0';
  for (let k = 0; k < 40; k++) {
    const y = Math.floor(r() * (S / 32)) * 32 + 3;
    const x0 = Math.floor(r() * S);
    for (let x = x0; x < Math.min(S, x0 + 120); x += 6) {
      c.fillRect(x, y, 1, 1);
      b.fillRect(x, y, 1, 1);
    }
  }
  // Luken, Lüftungsgitter, Wartungsklappen
  for (let i = 0; i < 120; i++) {
    const w = 6 + Math.floor(r() * 26);
    const h = 4 + Math.floor(r() * 10);
    const x = Math.floor(r() * (S - w));
    const y = Math.floor(r() * (S - h));
    c.fillStyle = white ? 'rgba(150,156,166,0.8)' : 'rgba(70,72,80,0.85)';
    c.fillRect(x, y, w, h);
    b.fillStyle = r() < 0.5 ? '#606060' : '#a0a0a0';
    b.fillRect(x, y, w, h);
    if (r() < 0.5) {
      // Gitter
      c.fillStyle = 'rgba(20,22,26,0.6)';
      b.fillStyle = '#505050';
      for (let yy = y + 1; yy < y + h - 1; yy += 2) {
        c.fillRect(x + 1, yy, w - 2, 1);
        b.fillRect(x + 1, yy, w - 2, 1);
      }
    }
  }
  // Fensterreihen (Decks): Gruppen gleich großer Fenster, dazwischen Lücken; einzelne Aussichtsfenster
  for (let row = 0; row < 9; row++) {
    const y = 48 + row * 112 + Math.floor(r() * 10);
    const twin = r() < 0.5; // zwei Decks übereinander
    let x = Math.floor(r() * 60);
    while (x < S - 20) {
      const big = r() < 0.08;
      const ww = big ? 26 : 9;
      const wh = big ? 13 : 10;
      const n = big ? 1 + Math.floor(r() * 3) : 4 + Math.floor(r() * 18);
      const runLit = r() < 0.8;
      for (let i = 0; i < n && x + ww < S - 2; i++) {
        drawWindow(ch, x, y, ww, wh, runLit && r() < 0.82, r, { mullions: big ? 3 : 0, transom: big });
        if (twin) drawWindow(ch, x, y + 18, ww, wh, runLit && r() < 0.75, r);
        x += ww + (big ? 4 : 6);
      }
      x += 24 + Math.floor(r() * 140);
    }
  }
  const mk = (el, srgb) => {
    const t = new THREE.CanvasTexture(el);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  _hullSets[variant] = { map: mk(C, true), emissive: mk(E, true), bump: mk(B, false), rough: mk(R, false) };
  return _hullSets[variant];
}

// Einfache Plattentextur (Hangar-Innenwände)
export function panelTexture() {
  return hullTextureSet('grey').map;
}
// UVs einer Box so skalieren, dass das Panel-Muster weltweit gleich groß ist
export function scaleBoxUV(geo, w, h, d, unit) {
  const uv = geo.attributes.uv;
  const dims = [
    [d, h], [d, h], // px, nx
    [w, d], [w, d], // py, ny
    [w, h], [w, h], // pz, nz
  ];
  for (let f = 0; f < 6; f++) {
    for (let i = 0; i < 4; i++) {
      const idx = f * 4 + i;
      uv.setXY(idx, (uv.getX(idx) * dims[f][0]) / unit, (uv.getY(idx) * dims[f][1]) / unit);
    }
  }
  uv.needsUpdate = true;
}

export function hullMaterial(color, lightsColor = 0xffe0a0, lightsIntensity = 0.8, variant = 'grey') {
  const t = hullTextureSet(variant);
  return new THREE.MeshStandardMaterial({
    color,
    map: t.map,
    emissive: lightsColor,
    emissiveMap: t.emissive,
    emissiveIntensity: lightsIntensity,
    bumpMap: t.bump,
    bumpScale: 1.2,
    roughnessMap: t.rough,
    metalness: 0.45,
    roughness: 0.9,
  });
}

// Zerlegt einen Quader mit einer Aussparung (Hangar) in bis zu 6 Teilquader.
export function subtractBox(outer, cavity) {
  const [o0, o1] = outer;
  const [c0, c1] = cavity;
  const boxes = [];
  const push = (a, b) => {
    if (b[0] - a[0] > 0.01 && b[1] - a[1] > 0.01 && b[2] - a[2] > 0.01) boxes.push([a, b]);
  };
  push([o0[0], o0[1], o0[2]], [c0[0], o1[1], o1[2]]); // links
  push([c1[0], o0[1], o0[2]], [o1[0], o1[1], o1[2]]); // rechts
  push([c0[0], o0[1], o0[2]], [c1[0], c0[1], o1[2]]); // unten
  push([c0[0], c1[1], o0[2]], [c1[0], o1[1], o1[2]]); // oben
  push([c0[0], c0[1], o0[2]], [c1[0], c1[1], c0[2]]); // vorne (−Z)
  push([c0[0], c0[1], c1[2]], [c1[0], c1[1], o1[2]]); // hinten (+Z)
  return boxes;
}

export function glowMaterial(color, opacity = 1) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}

let _glowTex = null;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.6)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  _glowTex = new THREE.CanvasTexture(c);
  _glowTex.colorSpace = THREE.SRGBColorSpace;
  return _glowTex;
}

export function glowSprite(color, size) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(),
      color,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    })
  );
  s.scale.set(size, size, size);
  return s;
}

// ---------- Geometrie-Helfer ----------
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _n = new THREE.Vector3();
const _ref = new THREE.Vector3();

// Planare UVs je Dreieck nach Hauptachse der Normale (für Panel-Texturen auf freien Formen)
export function planarUV(geo, unit) {
  const pos = geo.attributes.position;
  const uv = new Float32Array((pos.count) * 2);
  for (let i = 0; i < pos.count; i += 3) {
    _a.fromBufferAttribute(pos, i);
    _b.fromBufferAttribute(pos, i + 1);
    _c.fromBufferAttribute(pos, i + 2);
    _n.subVectors(_c, _b).cross(_ref.subVectors(_a, _b));
    const ax = Math.abs(_n.x), ay = Math.abs(_n.y), az = Math.abs(_n.z);
    for (let k = 0; k < 3; k++) {
      const v = k === 0 ? _a : k === 1 ? _b : _c;
      let u, w;
      if (ay >= ax && ay >= az) { u = v.x; w = v.z; }
      else if (ax >= az) { u = v.z; w = v.y; }
      else { u = v.x; w = v.y; }
      uv[(i + k) * 2] = u / unit;
      uv[(i + k) * 2 + 1] = w / unit;
    }
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

// Verbindet Querschnitte (Ringe gleicher Punktzahl) zu einer geschlossenen Hülle.
// rings: [{ z, pts: [[x,y], ...] }] entlang z. Ergibt facettierte Flächen (Hard-Surface-Look).
export function loftGeometry(rings, { capStart = true, capEnd = true, unit = 0 } = {}) {
  const verts = [];
  const centers = rings.map((r) => {
    let cx = 0, cy = 0;
    for (const p of r.pts) { cx += p[0]; cy += p[1]; }
    return new THREE.Vector3(cx / r.pts.length, cy / r.pts.length, r.z);
  });
  const tri = (p1, p2, p3, ref) => {
    _a.set(...p1); _b.set(...p2); _c.set(...p3);
    _n.subVectors(_b, _a).cross(_ref.subVectors(_c, _a));
    const mid = _ref.copy(_a).add(_b).add(_c).multiplyScalar(1 / 3).sub(ref);
    if (_n.dot(mid) < 0) verts.push(...p1, ...p3, ...p2);
    else verts.push(...p1, ...p2, ...p3);
  };
  const P = (ri, j) => {
    const r = rings[ri];
    const p = r.pts[(j + r.pts.length) % r.pts.length];
    return [p[0], p[1], r.z];
  };
  for (let i = 0; i < rings.length - 1; i++) {
    const n = rings[i].pts.length;
    const ref = centers[i].clone().lerp(centers[i + 1], 0.5);
    for (let j = 0; j < n; j++) {
      const a = P(i, j), b = P(i, j + 1), c = P(i + 1, j + 1), d = P(i + 1, j);
      // Referenz: Achse auf Höhe der Fläche
      const zr = (a[2] + c[2]) / 2;
      const t = rings[i + 1].z === rings[i].z ? 0.5 : (zr - rings[i].z) / (rings[i + 1].z - rings[i].z);
      const rr = centers[i].clone().lerp(centers[i + 1], t);
      tri(a, b, c, rr);
      tri(a, c, d, rr);
    }
    void ref;
  }
  const cap = (ri, outward) => {
    const n = rings[ri].pts.length;
    const c = centers[ri];
    const ref = c.clone().addScaledVector(new THREE.Vector3(0, 0, 1), -outward * 10);
    for (let j = 0; j < n; j++) tri([c.x, c.y, c.z], P(ri, j), P(ri, j + 1), ref);
  };
  const dir = Math.sign(rings[rings.length - 1].z - rings[0].z) || 1;
  if (capStart) cap(0, -dir);
  if (capEnd) cap(rings.length - 1, dir);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  if (unit) planarUV(geo, unit);
  return geo;
}

// Achteckiger Querschnitt mit Fasen: halbe Breite, Oberkante, Unterkante, Fasenanteil
export function octRing(hw, top, bot, ch = 0.3, cx = 0, cy = 0) {
  const fx = hw * (1 - ch);
  const ty = top - (top - bot) * ch * 0.5;
  const by = bot + (top - bot) * ch * 0.5;
  return [
    [cx + fx, cy + top], [cx + hw, cy + ty], [cx + hw, cy + by], [cx + fx, cy + bot],
    [cx - fx, cy + bot], [cx - hw, cy + by], [cx - hw, cy + ty], [cx - fx, cy + top],
  ];
}

// ---------- Glatte Rumpfflächen (Träger) ----------
// Superellipsen-Querschnitt: hw = halbe Breite, top/bot = Ober-/Unterkante, n = Rundheit (2 = Ellipse, größer = kantiger)
export const SE_SEG = 48;
export function seRing(r, t) {
  // t: 0..1 um den Umfang, Start unten (−Y), dann +X, oben, −X
  const a = -Math.PI / 2 + t * Math.PI * 2;
  const c = Math.cos(a), s = Math.sin(a);
  const e = 2 / r.n;
  const yc = (r.top + r.bot) / 2, hh = (r.top - r.bot) / 2;
  return [Math.sign(c) * Math.abs(c) ** e * r.hw, yc + Math.sign(s) * Math.abs(s) ** e * hh];
}
// Linear interpolierter Querschnitt an Position z
export function ringAt(rings, z) {
  if (z <= rings[0].z) return rings[0];
  for (let i = 0; i < rings.length - 1; i++) {
    const a = rings[i], b = rings[i + 1];
    if (z <= b.z) {
      const t = (z - a.z) / (b.z - a.z);
      const L = (k) => a[k] + (b[k] - a[k]) * t;
      return { z, hw: L('hw'), top: L('top'), bot: L('bot'), n: L('n') };
    }
  }
  return rings[rings.length - 1];
}
// Seitliche Außenkante (x) eines Querschnitts auf Höhe y
export function seSideX(r, y) {
  const yc = (r.top + r.bot) / 2, hh = (r.top - r.bot) / 2;
  const v = Math.min(1, Math.abs((y - yc) / hh));
  return r.hw * Math.pow(1 - Math.pow(v, r.n), 1 / r.n);
}
// Glatte, indizierte Hülle mit Umfangs-UVs (u = Umfang, v = z / vUnit)
export function smoothLoft(rings, { capStart = true, capEnd = true, vUnit = 100 } = {}) {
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
// Kollisionsquader innerhalb einer glatten Hülle (zwei gestufte Quader je Scheibe)
export function seColliders(rings, step, col, cavity = null) {
  const z0 = rings[0].z, z1 = rings[rings.length - 1].z;
  for (let z = z0; z < z1 - 0.01; z += step) {
    const ze = Math.min(z1, z + step);
    const ra = ringAt(rings, z), rb = ringAt(rings, ze);
    const r = { hw: Math.min(ra.hw, rb.hw), top: Math.min(ra.top, rb.top), bot: Math.max(ra.bot, rb.bot), n: Math.min(ra.n, rb.n) };
    const yc = (r.top + r.bot) / 2, hh = (r.top - r.bot) / 2;
    for (const f of [0.25, 0.55, 0.92]) {
      const hy = hh * f;
      const hx = seSideX(r, yc + hy) * 0.97;
      const box = [[-hx, yc - hy, z], [hx, yc + hy, ze]];
      if (cavity) {
        // Aussparung auf den Quader begrenzen
        const cv = [cavity[0].map((v, k) => Math.max(v, box[0][k])), cavity[1].map((v, k) => Math.min(v, box[1][k]))];
        if (cv[1][0] - cv[0][0] > 0 && cv[1][1] - cv[0][1] > 0) for (const [a, b] of subtractBox(box, cv)) col(a, b);
        else col(box[0], box[1]);
      }
      else col(box[0], box[1]);
    }
  }
}

// Fensterreihe als Textur: cols × rows gerahmte Scheiben (Brücke, Gewächshaus, Cockpit)
export function windowGridTextures(cols, rows, { pw = 64, ph = 48, frame = '#6a707a', litProb = 0.85, seed = 3, tint = null } = {}) {
  const W = cols * pw, H = rows * ph;
  const r = rng(seed);
  const mkc = () => {
    const el = document.createElement('canvas');
    el.width = W;
    el.height = H;
    return el;
  };
  const C = mkc(), E = mkc();
  const ch = { c: C.getContext('2d'), e: E.getContext('2d') };
  ch.c.fillStyle = frame;
  ch.c.fillRect(0, 0, W, H);
  ch.e.fillStyle = '#000';
  ch.e.fillRect(0, 0, W, H);
  const fw = Math.max(3, Math.round(pw * 0.08));
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      drawWindow(ch, x * pw + fw, y * ph + fw, pw - 2 * fw, ph - 2 * fw, r() < litProb, r, { frame, mullions: 1, transom: true });
    }
  }
  if (tint) {
    ch.e.globalCompositeOperation = 'multiply';
    ch.e.fillStyle = tint;
    ch.e.fillRect(0, 0, W, H);
  }
  const mk = (el) => {
    const t = new THREE.CanvasTexture(el);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  return { map: mk(C), emissive: mk(E) };
}

// ---------- Geschützturm ----------
export function buildTurret() {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x4a3c40, metalness: 0.8, roughness: 0.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(4, 5, 3, 10), mat);
  base.position.y = 1.5;
  g.add(base);
  const head = new THREE.Group();
  head.position.y = 4.5;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat);
  head.add(dome);
  const barrels = new THREE.Group();
  barrels.position.y = 1.2;
  const bMat = new THREE.MeshStandardMaterial({ color: 0x222022, metalness: 0.9, roughness: 0.3 });
  for (const x of [-1.1, 1.1]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 7, 6), bMat);
    b.rotation.x = Math.PI / 2;
    b.position.set(x, 0, -3.5);
    barrels.add(b);
  }
  const light = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2010, emissiveIntensity: 2 })
  );
  light.position.set(0, 0.8, -1.5);
  head.add(light);
  head.add(barrels);
  g.add(head);
  g.userData.head = head;
  g.userData.barrels = barrels;
  return g;
}

// ---------- Rakete ----------
export function buildMissile() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 1.6, 6),
    new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.5, roughness: 0.4 })
  );
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.5, 6),
    new THREE.MeshStandardMaterial({ color: 0xff5a1a, emissive: 0x401000 })
  );
  tip.rotation.x = -Math.PI / 2;
  tip.position.z = -1.05;
  g.add(tip);
  const flame = glowSprite(0xffaa44, 2.4);
  flame.position.z = 1.1;
  g.add(flame);
  return g;
}

// ---------- Cockpit-Innenraum des Spielerjägers ----------
// Koordinaten im Schiffssystem (Blick −Z), nach Vorlage templates/Cockpit View.jpg: gebogene Haubenstreben,
// Armaturenbrett mit drei Multifunktionsanzeigen (Ziel, Radar-Globus, Systeme – live), Warnlampen, Seitenkonsolen,
// Rundinstrument, Schubhebel und Steuerknüppel mit behandschuhten Händen (folgen der Eingabe), Knie des Piloten.
const EYE = new THREE.Vector3(0, 0.85, -0.45);

export function consoleTexture() {
  const r = rng(42);
  const W = 256, H = 512;
  const mk = () => {
    const el = document.createElement('canvas');
    el.width = W;
    el.height = H;
    return el;
  };
  const C = mk(), E = mk();
  const c = C.getContext('2d'), e = E.getContext('2d');
  c.fillStyle = '#2a2e34';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  c.strokeStyle = '#15181c';
  for (let y = 0; y < H; y += 64) c.strokeRect(4.5, y + 4.5, W - 9, 56);
  const cols = ['#ff5030', '#40ff80', '#ffd040', '#40c0ff', '#ffffff'];
  for (let y = 12; y < H - 12; y += 64) {
    for (let k = 0; k < 10; k++) {
      const x = 14 + (k % 5) * 46, yy = y + (k < 5 ? 6 : 30);
      c.fillStyle = '#4a5058';
      c.fillRect(x, yy, 30, 16);
      c.fillStyle = '#111';
      c.fillRect(x + 3, yy + 3, 24, 10);
      if (r() < 0.6) {
        const col = cols[Math.floor(r() * cols.length)];
        e.fillStyle = col;
        e.fillRect(x + 4, yy + 4, 22, 8);
        c.fillStyle = col;
        c.fillRect(x + 4, yy + 4, 22, 8);
      }
    }
  }
  const t1 = new THREE.CanvasTexture(C);
  const t2 = new THREE.CanvasTexture(E);
  t1.colorSpace = t2.colorSpace = THREE.SRGBColorSpace;
  return { map: t1, emissive: t2 };
}

export function buildCockpit() {
  const g = new THREE.Group();
  // Platzierung in Bildschirmkoordinaten der Vorlage (sx, sy ∈ 0..1 bei 16:9 und 74° Bildwinkel) und Tiefe dz vor dem Auge
  const TY = Math.tan(THREE.MathUtils.degToRad(37)), TX = TY * 16 / 9;
  const S = (sx, sy, dz) => new THREE.Vector3(EYE.x + (sx - 0.5) * 2 * TX * dz, EYE.y + (0.5 - sy) * 2 * TY * dz, EYE.z - dz);

  // Materialien
  const ribTex = makeCanvas(64, 512, (c, w, h) => {
    c.fillStyle = '#808080';
    c.fillRect(0, 0, w, h);
    // wenige Rippen-Abschnitte, sonst glatt
    for (let y = 0; y < h; y += 8) {
      if (y % 256 > 64) continue;
      c.fillStyle = '#9a9a9a';
      c.fillRect(0, y, w, 4);
      c.fillStyle = '#5a5a5a';
      c.fillRect(0, y + 4, w, 2);
    }
    c.fillStyle = '#5a5a5a';
    c.fillRect(w / 2 - 2, 0, 4, h);
  }, false);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x6a7078, metalness: 0.45, roughness: 0.58, bumpMap: ribTex, bumpScale: 0.6 });
  const frameDark = new THREE.MeshStandardMaterial({ color: 0x3c4249, metalness: 0.45, roughness: 0.6, bumpMap: ribTex, bumpScale: 0.5 });
  // Schwerer Rahmen: dunkles Stahlprofil, hellere Fase, Bolzen, gerippte Leitungen
  const frameHeavy = new THREE.MeshStandardMaterial({ color: 0x2c3036, metalness: 0.35, roughness: 0.62 });
  const frameBevel = new THREE.MeshStandardMaterial({ color: 0x565d66, metalness: 0.35, roughness: 0.58 });
  const frameGroove = new THREE.MeshStandardMaterial({ color: 0x1c1f23, metalness: 0.3, roughness: 0.7 });
  const boltMat = new THREE.MeshStandardMaterial({ color: 0x9aa1aa, metalness: 0.8, roughness: 0.3 });
  const hoseTex = makeCanvas(64, 256, (c, w, h) => {
    for (let y = 0; y < h; y += 8) {
      c.fillStyle = '#9a9a9a';
      c.fillRect(0, y, w, 5);
      c.fillStyle = '#3a3a3a';
      c.fillRect(0, y + 5, w, 3);
    }
  }, false);
  hoseTex.wrapS = hoseTex.wrapT = THREE.RepeatWrapping;
  const hoseMat = new THREE.MeshStandardMaterial({ color: 0x2c3036, metalness: 0.5, roughness: 0.45, bumpMap: hoseTex, bumpScale: 1.2 });
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x4a5058, metalness: 0.6, roughness: 0.55, map: panelTexture(), side: THREE.DoubleSide });
  const panelDark = new THREE.MeshStandardMaterial({ color: 0x23272c, metalness: 0.5, roughness: 0.55, side: THREE.DoubleSide });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x2a2f35, metalness: 0.6, roughness: 0.45 });
  const ct = consoleTexture();
  const consoleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: ct.map, emissive: 0xffffff, emissiveMap: ct.emissive, emissiveIntensity: 1.3, metalness: 0.3, roughness: 0.6, side: THREE.DoubleSide,
  });
  const lamp = (color) => new THREE.MeshStandardMaterial({ color: 0x111111, emissive: color, emissiveIntensity: 2.2 });
  const lampMats = [lamp(0xff3020), lamp(0xff9020), lamp(0x30ff70), lamp(0xffd040)];
  const glove = new THREE.MeshStandardMaterial({ color: 0x4a4538, metalness: 0.05, roughness: 0.85 });
  const gloveDark = new THREE.MeshStandardMaterial({ color: 0x24221f, metalness: 0.2, roughness: 0.6 });
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x57533f, metalness: 0.05, roughness: 0.95 });

  // ---------- Haubenstreben: gebogene Profilträger (abgeflachter Querschnitt, breite Seite zum Piloten) ----------
  const strut = (pts, w, h = w * 0.8, mat = frameMat, seg = 48) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([sx, sy, dz]) => S(sx, sy, dz)));
    const prof = [[-1, -0.6], [-0.7, -1], [0.7, -1], [1, -0.6], [1, 0.6], [0.7, 1], [-0.7, 1], [-1, 0.6]];
    const pos = [], uv = [], idx = [];
    const len = curve.getLength();
    const T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 0; i <= seg; i++) {
      const u = i / seg;
      curve.getPointAt(u, p);
      curve.getTangentAt(u, T);
      N.subVectors(p, EYE).normalize(); // Tiefe: vom Auge weg
      B.crossVectors(T, N).normalize(); // Breite: quer zur Blickrichtung
      N.crossVectors(B, T).normalize();
      for (let j = 0; j <= prof.length; j++) {
        const [bx, ny] = prof[j % prof.length];
        pos.push(p.x + B.x * bx * w + N.x * ny * h, p.y + B.y * bx * w + N.y * ny * h, p.z + B.z * bx * w + N.z * ny * h);
        uv.push(j / prof.length, u * len * 0.9);
      }
    }
    const row = prof.length + 1;
    for (let i = 0; i < seg; i++) for (let j = 0; j < prof.length; j++) {
      const a = i * row + j, b = a + 1, c = a + row, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat.isMeshStandardMaterial && mat.bumpMap ? new THREE.MeshStandardMaterial().copy(mat) : mat);
    m.material.side = THREE.DoubleSide;
    m.userData.curve = curve;
    g.add(m);
    return m;
  };
  // Schwerer Rahmenträger (nach Vorlage): dunkles Profil, hellere erhabene Fase zum Piloten, Bolzenreihen an den Kanten
  const boltGeo = new THREE.CylinderGeometry(1, 1, 1, 8).rotateX(Math.PI / 2);
  const heavy = (pts, w, h = w * 0.8, bolts = 8) => {
    const m = strut(pts, w, h, frameHeavy);
    strut(pts, w * 0.74, h * 1.2, frameBevel);
    strut(pts, w * 0.12, h * 1.32, frameGroove);
    const curve = m.userData.curve;
    const T = new THREE.Vector3(), B = new THREE.Vector3(), N = new THREE.Vector3(), p = new THREE.Vector3();
    for (let i = 1; i < bolts; i++) {
      const u = i / bolts;
      curve.getPointAt(u, p);
      curve.getTangentAt(u, T);
      N.subVectors(EYE, p).normalize();
      B.crossVectors(T, N).normalize();
      for (const s of [-1, 1]) {
        const b = new THREE.Mesh(boltGeo, boltMat);
        b.scale.set(w * 0.09, w * 0.09, w * 0.12);
        b.position.copy(p).addScaledVector(B, s * w * 0.78).addScaledVector(N, h * 0.92);
        b.lookAt(EYE);
        g.add(b);
      }
    }
    return m;
  };
  // Gerippte Leitung, seitlich versetzt neben einem Träger (Bildschirmversatz dx, dy)
  const hose = (pts, dx, dy, r) => strut(pts.map(([sx, sy, dz]) => [sx + dx, sy + dy, dz * 0.985]), r, r, hoseMat, 40);

  // Hauptbogen um die Frontscheibe (Schultern bei ~0,31/0,28)
  heavy([[0.232, 0.70, 0.76], [0.24, 0.52, 0.78], [0.265, 0.38, 0.8], [0.3, 0.29, 0.82], [0.4, 0.25, 0.85], [0.5, 0.242, 0.86], [0.6, 0.25, 0.85], [0.7, 0.29, 0.82], [0.735, 0.38, 0.8], [0.76, 0.52, 0.78], [0.768, 0.7, 0.76]], 0.044, 0.04, 14);
  // Innerer Scheibenrahmen: oben eng am Hauptbogen (doppelter Querträger wie in der Vorlage)
  heavy([[0.352, 0.67, 0.84], [0.354, 0.45, 0.86], [0.37, 0.35, 0.88], [0.42, 0.29, 0.9], [0.5, 0.278, 0.9], [0.58, 0.29, 0.9], [0.63, 0.35, 0.88], [0.646, 0.45, 0.86], [0.648, 0.67, 0.84]], 0.026, 0.026, 12);
  for (const s of [-1, 1]) {
    const X = (x) => (s < 0 ? x : 1 - x);
    // Dicke Diagonalstrebe von der Schulter zur oberen Ecke und weiter über den Kopf, mit gerippter Leitung außen
    const diag = [[X(0.3), 0.295, 0.82], [X(0.24), 0.16, 0.8], [X(0.14), 0.0, 0.74], [X(0.02), -0.2, 0.64], [X(-0.05), -0.5, 0.5]];
    heavy(diag, 0.05, 0.045, 8);
    hose(diag, -s * 0.03, -0.012, 0.014);
    hose(diag, -s * 0.045, -0.004, 0.009);
    // Haubenrand unten
    heavy([[X(0.232), 0.70, 0.74], [X(0.16), 0.72, 0.66], [X(0.08), 0.76, 0.56], [X(0.0), 0.8, 0.46], [X(-0.15), 0.88, 0.34]], 0.036, 0.034, 6);
  }
  // Querbogen über dem Kopf (oberer Haubenrahmen)
  heavy([[0.02, -0.2, 0.64], [0.25, -0.12, 0.74], [0.5, -0.1, 0.76], [0.75, -0.12, 0.74], [0.98, -0.2, 0.64]], 0.036, 0.035, 10);
  hose([[0.1, -0.17, 0.68], [0.3, -0.11, 0.74], [0.5, -0.095, 0.76], [0.7, -0.11, 0.74], [0.9, -0.17, 0.68]], 0, 0.035, 0.011);

  // ---------- Nase des Jägers vor der Frontscheibe (eigenes Modell, dunkel lackiert mit Markierungen) ----------
  const noseTex = makeCanvas(256, 512, (c, w, h) => {
    c.fillStyle = '#464c53';
    c.fillRect(0, 0, w, h);
    // Mittelpaneel etwas heller, Plattenfugen
    c.fillStyle = '#545b63';
    c.fillRect(w * 0.3, 0, w * 0.4, h);
    c.strokeStyle = '#2c3036';
    c.lineWidth = 3;
    for (const y of [90, 200, 330, 440]) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }
    for (const x of [w * 0.3, w * 0.7]) {
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, h);
      c.stroke();
    }
    // Markierungen an der Spitze (oben im Bild): orange und blau
    c.fillStyle = '#c86a2a';
    c.fillRect(w * 0.36, 18, w * 0.12, 40);
    c.fillStyle = '#3f7fb8';
    c.fillRect(w * 0.52, 18, w * 0.12, 40);
    c.fillStyle = '#2a2e33';
    for (let i = 0; i < 14; i++) c.fillRect(20 + ((i * 53) % 200), 110 + i * 26, 14, 6);
  });
  noseTex.anisotropy = 4;
  const noseMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: noseTex, metalness: 0.45, roughness: 0.55 });
  const noseSide = new THREE.MeshStandardMaterial({ color: 0x40454c, metalness: 0.45, roughness: 0.6 });
  const quad = (a, b, c, d, mat, uv = [0, 1, 1, 1, 1, 0, 0, 0]) => {
    const v = [a, b, c, d].map(([sx, sy, dz]) => S(sx, sy, dz));
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v.flatMap((p) => [p.x, p.y, p.z]), 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.material.side = THREE.DoubleSide;
    g.add(m);
    return m;
  };
  // Oberseite: Trapez vom Armaturenbrett zur Spitze, Flanken fallen nach außen ab
  const NB = 0.64, NT = 2.6; // Tiefe Basis / Spitze
  quad([0.432, 0.664, NB], [0.568, 0.664, NB], [0.532, 0.583, NT], [0.468, 0.583, NT], noseMat);
  quad([0.432, 0.664, NB], [0.468, 0.583, NT], [0.452, 0.596, NT], [0.405, 0.69, NB], noseSide);
  quad([0.568, 0.664, NB], [0.532, 0.583, NT], [0.548, 0.596, NT], [0.595, 0.69, NB], noseSide);
  quad([0.468, 0.583, NT], [0.532, 0.583, NT], [0.548, 0.596, NT], [0.452, 0.596, NT], noseSide);

  // Glas: leicht getönt, spiegelt die Umgebung
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x9fb8d0, metalness: 1, roughness: 0.05, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide,
  });
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 16, Math.PI * 0.12, Math.PI * 1.76, 0, Math.PI * 0.62), glassMat);
  glass.position.copy(EYE);
  glass.renderOrder = 5;
  g.add(glass);

  // ---------- Flächen aus Bildschirmpunkten ----------
  const poly = (pts, mat) => {
    const v = pts.map(([sx, sy, dz]) => S(sx, sy, dz));
    const c = v.reduce((a, b) => a.add(b), new THREE.Vector3()).multiplyScalar(1 / v.length);
    const pos = [];
    for (let i = 0; i < v.length; i++) {
      const a = v[i], b = v[(i + 1) % v.length];
      pos.push(c.x, c.y, c.z, a.x, a.y, a.z, b.x, b.y, b.z);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const uv = [];
    for (let i = 0; i < pos.length; i += 3) uv.push(pos[i] * 4, pos[i + 1] * 4);
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    g.add(m);
    return m;
  };
  // Box, die zum Auge zeigt, an Bildschirmposition
  const boxAt = (sx, sy, dz, w, h, d, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.copy(S(sx, sy, dz));
    m.lookAt(EYE);
    g.add(m);
    return m;
  };

  // Cockpitwanne: Boden und Seitenwände (der Rumpf des Jägers wird hier vom Spiel ausgeschnitten, siehe userData.clipBox)
  const tubMat = new THREE.MeshStandardMaterial({ color: 0x1e2226, metalness: 0.4, roughness: 0.7, map: panelTexture(), side: THREE.DoubleSide });
  const tubBox = (min, max) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(max[0] - min[0], max[1] - min[1], max[2] - min[2]), tubMat);
    m.position.set((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2);
    g.add(m);
  };
  tubBox([-0.56, 0.3, -1.12], [0.56, 0.33, 0.48]);
  tubBox([-0.58, 0.3, -1.12], [-0.55, 0.62, 0.48]);
  tubBox([0.55, 0.3, -1.12], [0.58, 0.62, 0.48]);
  tubBox([-0.58, 0.3, -1.14], [0.58, 0.6, -1.11]);
  tubBox([-0.58, 0.3, 0.46], [0.58, 1.1, 0.49]);
  g.userData.clipBox = { min: new THREE.Vector3(-0.55, 0.33, -1.11), max: new THREE.Vector3(0.55, 3, 0.46) };

  // ---------- Armaturenbrett ----------
  const DZ = 0.58;
  poly([[0.3, 0.668, DZ], [0.7, 0.668, DZ], [0.745, 0.73, DZ - 0.02], [0.75, 0.86, DZ - 0.03], [0.25, 0.86, DZ - 0.03], [0.255, 0.73, DZ - 0.02]], panelMat);
  // Verkleidung darunter (zwischen den Knien) und Mittelsockel
  poly([[0.25, 0.86, DZ - 0.03], [0.75, 0.86, DZ - 0.03], [0.75, 1.1, 0.68], [0.25, 1.1, 0.68]], panelDark);
  const ped = boxAt(0.5, 0.95, 0.5, 0.075, 0.16, 0.04, panelMat);
  ped.rotateX(-0.5);
  const pedBtn = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.11), consoleMat);
  pedBtn.position.z = 0.021;
  ped.add(pedBtn);
  // Haube mit Warnlampen-Reihe und Lüftungsgittern
  const hood = boxAt(0.5, 0.676, DZ - 0.04, 0.27, 0.022, 0.08, panelDark);
  for (let i = 0; i < 7; i++) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.008, 0.006), lampMats[[0, 1, 0, 3, 0, 1, 0][i]]);
    l.position.set(-0.045 + i * 0.015, 0, 0.041);
    hood.add(l);
  }
  for (const sx of [0.36, 0.64]) {
    const vent = boxAt(sx, 0.676, DZ - 0.03, 0.06, 0.014, 0.05, bezelMat);
    for (let k = 0; k < 4; k++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.0015, 0.002), panelDark);
      slot.position.set(0, -0.004 + k * 0.003, 0.026);
      vent.add(slot);
    }
  }

  // Drei Multifunktionsanzeigen (Canvas, live gezeichnet): links Ziel, Mitte Radar-Globus, rechts Systeme
  const screens = [];
  const addScreen = (sx, sy, w, h, cw, chh, yaw) => {
    const grp = new THREE.Group();
    grp.position.copy(S(sx, sy, DZ - 0.02));
    grp.lookAt(EYE);
    grp.rotateY(yaw);
    g.add(grp);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.03, h + 0.03, 0.02), bezelMat);
    grp.add(frame);
    const cv = document.createElement('canvas');
    cv.width = cw;
    cv.height = chh;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    scr.position.z = 0.0105;
    grp.add(scr);
    // Seitliche Leuchttasten
    for (const s of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.007, 0.004), k < 2 ? lampMats[2] : lampMats[s < 0 ? 0 : 2]);
        b.position.set(s * (w / 2 + 0.009), h / 2 - 0.012 - k * 0.013, 0.011);
        grp.add(b);
      }
    }
    for (let k = 0; k < 5; k++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.006, 0.004), bezelMat);
      b.position.set(-w / 2 + 0.02 + k * (w - 0.04) / 4, -h / 2 - 0.009, 0.012);
      grp.add(b);
    }
    screens.push({ cv, ctx: cv.getContext('2d'), tex });
    return grp;
  };
  addScreen(0.392, 0.752, 0.11, 0.075, 256, 176, 0.25);
  addScreen(0.5, 0.758, 0.125, 0.09, 256, 184, 0);
  addScreen(0.608, 0.752, 0.11, 0.075, 256, 176, -0.25);
  // Kleine Anzeige und Drehknöpfe unter dem Radar
  const small = boxAt(0.5, 0.835, DZ - 0.03, 0.05, 0.012, 0.01, bezelMat);
  const smallGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.044, 0.008), lampMats[2]);
  smallGlow.position.z = 0.0055;
  small.add(smallGlow);
  for (const sx of [0.455, 0.545]) {
    const k = boxAt(sx, 0.835, DZ - 0.035, 0.016, 0.016, 0.012, bezelMat);
    k.geometry = new THREE.CylinderGeometry(0.009, 0.01, 0.012, 14).rotateX(Math.PI / 2);
  }
  // Tastenfelder links/rechts auf dem Armaturenbrett
  for (const sx of [0.3, 0.7]) {
    const pad = boxAt(sx, 0.76, DZ - 0.03, 0.05, 0.08, 0.006, consoleMat);
    void pad;
  }

  // ---------- Seitenkonsolen ----------
  for (const s of [-1, 1]) {
    const X = (x) => (s < 0 ? x : 1 - x);
    poly([[X(0.255), 0.73, DZ - 0.02], [X(0.25), 0.86, DZ - 0.03], [X(0.2), 0.98, 0.42], [X(0.05), 1.05, 0.3], [X(0.0), 0.9, 0.32], [X(0.12), 0.78, 0.46]], panelMat);
    const btn = boxAt(X(0.225), 0.86, 0.47, 0.07, 0.05, 0.005, consoleMat);
    btn.rotateX(-0.6);
    // Große Leuchttasten (rot/grün/gelb wie in der Vorlage)
    const cols = s < 0 ? [0, 2, 3, 1] : [2, 0, 3, 0];
    for (let k = 0; k < 4; k++) {
      const b = boxAt(X(0.2 + (k % 2) * 0.035), 0.92 + Math.floor(k / 2) * 0.035, 0.4, 0.016, 0.012, 0.008, lampMats[cols[k]]);
      b.rotateX(-0.6);
    }
  }
  // Rundinstrument links unten
  const gauge = new THREE.Group();
  gauge.position.copy(S(0.16, 0.95, 0.36));
  gauge.lookAt(EYE);
  g.add(gauge);
  const gBez = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.012, 24), frameDark);
  gBez.rotation.x = Math.PI / 2;
  gauge.add(gBez);
  const gFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.028, 24),
    new THREE.MeshStandardMaterial({ color: 0x101010, emissive: 0xffffff, emissiveIntensity: 0.8, emissiveMap: gaugeTexture() })
  );
  gFace.position.z = 0.007;
  gauge.add(gFace);
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.0025, 0.024, 0.001), lampMats[1]);
  needle.geometry.translate(0, 0.01, 0);
  needle.position.z = 0.008;
  gauge.add(needle);

  // ---------- Schubhebel (links) und Steuerknüppel (rechts) mit Händen ----------
  // Fingerkuppen: geschlossene Handschuhe (etwas heller vernähtes Leder)
  const skin = new THREE.MeshStandardMaterial({ color: 0x5a5446, metalness: 0.05, roughness: 0.8 });
  const HS = 1.2; // Handgröße
  const throttle = new THREE.Group();
  throttle.position.copy(S(0.335, 0.97, 0.42));
  g.add(throttle);
  const tBase = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.03, 0.14), frameDark);
  throttle.add(tBase);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.004, 0.11), panelDark);
  slot.position.y = 0.016;
  throttle.add(slot);
  const lever = new THREE.Group();
  throttle.add(lever);
  const tShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.05, 8), frameMat);
  tShaft.position.y = 0.025;
  lever.add(tShaft);
  const tGrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.06, 4, 12), gloveDark);
  tGrip.position.y = 0.09;
  lever.add(tGrip);
  const tCap = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.022, 0.016, 16), lampMats[0]);
  tCap.position.y = 0.135;
  lever.add(tCap);
  const lh = hand(glove, gloveDark, sleeve, skin);
  lh.scale.set(-HS, HS, HS);
  lh.position.y = 0.088;
  lh.rotation.y = -0.25;
  lever.add(lh);

  const stick = new THREE.Group();
  stick.position.copy(S(0.68, 1.02, 0.46));
  g.add(stick);
  const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.05, 12), gloveDark);
  stick.add(boot);
  const sGrp = new THREE.Group();
  stick.add(sGrp);
  const sShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.1, 8), frameMat);
  sShaft.position.y = 0.05;
  sGrp.add(sShaft);
  const sGrip = new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.075, 4, 12), frameDark);
  sGrip.position.y = 0.13;
  sGrp.add(sGrip);
  const sHead = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.024, 4, 12), frameDark);
  sHead.rotation.x = Math.PI / 2;
  sHead.position.set(0, 0.19, -0.01);
  sGrp.add(sHead);
  for (const [x, y, z, m] of [[-0.012, 0.207, -0.026, 0], [0.012, 0.207, -0.022, 1], [0, 0.214, 0.004, 1]]) {
    const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.008, 10), m === 0 ? lampMats[0] : bezelMat);
    bt.position.set(x, y, z);
    sGrp.add(bt);
  }
  const trig = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.02, 0.012), lampMats[0]);
  trig.position.set(0, 0.165, -0.026);
  sGrp.add(trig);
  const rh = hand(glove, gloveDark, sleeve, skin);
  rh.scale.setScalar(HS);
  rh.position.y = 0.125;
  rh.rotation.y = 0.2;
  sGrp.add(rh);

  // Oberschenkel und Knie des Piloten (unten in der Mitte)
  const trousers = new THREE.MeshStandardMaterial({ color: 0x3e3c2f, metalness: 0, roughness: 0.95 });
  const trousersDark = new THREE.MeshStandardMaterial({ color: 0x2c2b22, metalness: 0, roughness: 0.95 });
  const kneeGeo = new THREE.SphereGeometry(1, 18, 12);
  for (const sx of [0.415, 0.585]) {
    const knee = S(sx, 0.965, 0.46);
    const hip = new THREE.Vector3(knee.x * 0.85, knee.y - 0.1, EYE.z + 0.15);
    const dir = new THREE.Vector3().subVectors(knee, hip);
    const len = dir.length();
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.064, len, 6, 16), trousers);
    thigh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    thigh.position.copy(hip).addScaledVector(dir, len * 0.5);
    g.add(thigh);
    // Kniepolster und Falten der Fliegerhose
    const pad = new THREE.Mesh(kneeGeo, trousersDark);
    pad.scale.set(0.058, 0.03, 0.05);
    pad.position.copy(knee).add(new THREE.Vector3(0, 0.055, 0.01));
    g.add(pad);
    for (let k = 0; k < 3; k++) {
      const fold = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.006, 6, 18, Math.PI), trousersDark);
      fold.quaternion.copy(thigh.quaternion);
      fold.rotateX(Math.PI / 2);
      fold.position.copy(hip).addScaledVector(dir, len * (0.55 + k * 0.1));
      g.add(fold);
    }
    // Unterschenkel unter das Armaturenbrett
    const foot = S(sx + (sx < 0.5 ? 0.02 : -0.02), 1.15, 0.75);
    const sd = new THREE.Vector3().subVectors(foot, knee);
    const sl = sd.length();
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, sl, 6, 14), trousers);
    shin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sd.normalize());
    shin.position.copy(knee).addScaledVector(sd, sl * 0.5);
    g.add(shin);
  }

  // Innenlicht (dezent) – leuchtet Armaturen und Hände aus
  const fill = new THREE.PointLight(0x9fc8ff, 0.6, 2.2, 1.5);
  fill.position.set(0, 1.0, -0.2);
  // Nicht an die (aus-/einblendbare) Gruppe hängen: das Spiel hängt es an den Jäger und regelt die Stärke
  g.userData.light = fill;

  // ---------- Anzeigen zeichnen ----------
  const CY = '#5fe8ff', CYD = '#1f6a7a';
  const clear = (ctx, w, h, title) => {
    const gr = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7);
    gr.addColorStop(0, '#062a30');
    gr.addColorStop(1, '#021014');
    ctx.fillStyle = gr;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = CYD;
    ctx.lineWidth = 2;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.lineWidth = 1;
    ctx.fillStyle = CY;
    ctx.font = 'bold 12px monospace';
    ctx.fillText(title, 9, 17);
  };
  const bar2 = (ctx, x, y, w, label, v, col) => {
    ctx.fillStyle = CY;
    ctx.font = 'bold 12px monospace';
    ctx.fillText(label, x, y - 3);
    ctx.fillText(String(Math.round(v * 100)).padStart(3, ' ') + '%', x + w - 36, y - 3);
    ctx.strokeStyle = CYD;
    ctx.strokeRect(x + 0.5, y + 0.5, w, 9);
    ctx.fillStyle = col;
    ctx.fillRect(x + 2, y + 2, Math.max(0, (w - 3) * Math.min(1, v)), 6);
  };
  const scope = (ctx, cx, cy, R) => {
    ctx.strokeStyle = CYD;
    for (const f of [1, 0.66, 0.33]) {
      ctx.beginPath();
      ctx.arc(cx, cy, R * f, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx - R, cy);
    ctx.lineTo(cx + R, cy);
    ctx.moveTo(cx, cy - R);
    ctx.lineTo(cx, cy + R);
    ctx.stroke();
  };
  const _q = new THREE.Quaternion();
  const _r = new THREE.Vector3();
  const _r2 = new THREE.Vector3();
  g.userData.update = (game, p) => {
    // Links: Zielerfassung (Lage des Ziels relativ zur Flugrichtung)
    let ctx = screens[0].ctx;
    clear(ctx, 256, 176, 'ZIEL');
    scope(ctx, 128, 88, 60);
    _q.copy(p.quat).invert();
    const t = p.target;
    if (t && t.alive) {
      _r.copy(t.getWorldPos(_r2)).sub(p.pos);
      const d = _r.length();
      _r.applyQuaternion(_q).normalize();
      // Winkelablage (vorn = Mitte, hinten = Rand)
      const ang = Math.acos(THREE.MathUtils.clamp(-_r.z, -1, 1)) / Math.PI;
      const l = Math.hypot(_r.x, _r.y) || 1;
      const x = 128 + (_r.x / l) * ang * 60, y = 88 - (_r.y / l) * ang * 60;
      ctx.strokeStyle = '#ff5040';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 7, y - 7, 14, 14);
      ctx.lineWidth = 1;
      ctx.fillStyle = '#ff8060';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(t.name.slice(0, 26), 9, 166);
      ctx.fillText(Math.round(d) + ' m', 190, 17);
      ctx.strokeStyle = '#7f3f30';
      ctx.strokeRect(150.5, 158.5, 96, 7);
      ctx.fillStyle = '#ff6040';
      ctx.fillRect(152, 160, 93 * Math.max(0, t.hp / t.maxHp), 4);
    } else {
      ctx.fillStyle = CYD;
      ctx.font = 'bold 12px monospace';
      ctx.fillText('KEIN ZIEL', 9, 166);
    }
    screens[0].tex.needsUpdate = true;

    // Mitte: Radar-Globus
    ctx = screens[1].ctx;
    clear(ctx, 256, 184, 'RADAR');
    const cx = 128, cy = 96, R = 66, range = 4500;
    const glow = ctx.createRadialGradient(cx, cy, 5, cx, cy, R);
    glow.addColorStop(0, 'rgba(60,220,255,0.25)');
    glow.addColorStop(1, 'rgba(60,220,255,0.05)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2fb8d0';
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(80,210,240,0.45)';
    for (const f of [0.35, 0.7]) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, R, R * f, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * f, R, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx - R, cy);
    ctx.lineTo(cx + R, cy);
    ctx.moveTo(cx, cy - R);
    ctx.lineTo(cx, cy + R);
    ctx.stroke();
    const blip = (pos, col, sz) => {
      _r.subVectors(pos, p.pos).applyQuaternion(_q);
      let x = _r.x / range, y = _r.z / range;
      const l = Math.hypot(x, y);
      if (l > 1) { x /= l; y /= l; }
      ctx.fillStyle = col;
      ctx.fillRect(cx + x * R - sz / 2, cy + y * R * 0.7 - sz / 2 - (_r.y / range) * R * 0.3, sz, sz);
    };
    blip(game.carrier.center, '#4ab0ff', 6);
    if (game.station) blip(game.station.center, '#9fe8ff', 6);
    for (const c of game.cruisers) if (c.alive) blip(c.center, '#ff4030', 7);
    for (const f of game.fighters) if (f.alive) blip(f.pos, '#ff7060', 3);
    for (const w of game.wingmen) if (w.alive) blip(w.pos, '#7fffb0', 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 2, cy - 2, 4, 4);
    const aa = p.atmoAlt ?? 0;
    ctx.fillStyle = aa < 0 ? '#ff5040' : aa < 1900 ? '#ffc040' : CY;
    ctx.font = 'bold 12px monospace';
    ctx.fillText('ATM ' + (aa < 0 ? 'EINTRITT' : '+' + Math.round(aa) + ' m'), 140, 17);
    ctx.fillStyle = CY;
    ctx.fillText('TEMPO ' + Math.round(p.speed) + ' m/s', 9, 178);
    screens[1].tex.needsUpdate = true;

    // Rechts: Systeme und Waffen
    ctx = screens[2].ctx;
    clear(ctx, 256, 176, 'SYSTEME');
    bar2(ctx, 10, 36, 236, 'SCHILD', p.shield / 100, '#4ab0ff');
    bar2(ctx, 10, 64, 236, 'RUMPF', p.hull / 100, p.hull < 30 ? '#ff4030' : '#5ae08a');
    bar2(ctx, 10, 92, 236, 'BOOST', p.boost / 100, '#ffc040');
    bar2(ctx, 10, 120, 236, 'SCHUB', p.throttle, '#7fe8c0');
    ctx.strokeStyle = '#6aff9a';
    ctx.strokeRect(10 + 236 * 0.35, 119, 236 * 0.3, 12);
    ctx.font = 'bold 12px monospace';
    ctx.fillStyle = p.overheated ? '#ff5040' : CY;
    ctx.fillText(p.overheated ? 'LASER ÜBERHITZT' : 'LASER ' + Math.round(p.heat) + '°', 10, 152);
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = i < p.missiles ? '#ffb040' : '#1f3a40';
      ctx.fillRect(130 + i * 11, 142, 8, 12);
    }
    const sq = game.wingmen.filter((w) => w.alive).length;
    ctx.fillStyle = '#7fffb0';
    ctx.fillText('STAFFEL ' + sq + '/4', 10, 170);
    screens[2].tex.needsUpdate = true;

    // Hebel folgen der Eingabe
    lever.rotation.x = -0.35 + p.throttle * 0.7;
    const inp = p.input || { pitch: 0, roll: 0, yaw: 0 };
    sGrp.rotation.x = THREE.MathUtils.clamp(-inp.pitch, -1, 1) * 0.25;
    sGrp.rotation.z = THREE.MathUtils.clamp(-inp.roll - inp.yaw * 0.5, -1, 1) * 0.25;
    needle.rotation.z = 2.2 - (p.speed / 175) * 4.4;
  };
  g.userData.eye = EYE.clone();
  g.userData.fov = 74;
  return g;
}

// Ziffernblatt für das Rundinstrument
function gaugeTexture() {
  return makeCanvas(128, 128, (c, w) => {
    c.fillStyle = '#000';
    c.fillRect(0, 0, w, w);
    c.strokeStyle = '#ffb060';
    c.lineWidth = 3;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      c.beginPath();
      c.moveTo(64 + Math.cos(a) * 48, 64 + Math.sin(a) * 48);
      c.lineTo(64 + Math.cos(a) * 58, 64 + Math.sin(a) * 58);
      c.stroke();
    }
    c.fillStyle = '#ff6030';
    c.font = 'bold 16px monospace';
    c.fillText('2000', 44, 98);
  });
}

// Behandschuhte rechte Hand um einen senkrechten Griff (Achse Y, Radius ~0,019) mit Unterarm Richtung Pilot.
// Die linke Hand entsteht durch Spiegeln (scale.x = −1).
function hand(glove, gloveDark, sleeve, skin) {
  const h = new THREE.Group();
  // Handfläche/Handrücken: hinten außen am Griff
  const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), glove);
  palm.scale.set(0.026, 0.043, 0.03);
  palm.position.set(0.026, -0.004, 0.02);
  h.add(palm);
  // Polster auf dem Handrücken
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.06, 0.036), gloveDark);
  pad.position.set(0.045, -0.002, 0.024);
  pad.rotation.y = -0.6;
  h.add(pad);
  // Vier Finger als Bögen um den Griff (von außen hinten über vorn nach innen), fingerlose Handschuhe
  for (let i = 0; i < 4; i++) {
    const y = 0.03 - i * 0.02;
    const r = 0.03 - (i === 3 ? 0.002 : 0);
    const f = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0105, 8, 16, Math.PI * 1.05), i % 2 ? glove : gloveDark);
    f.rotation.set(Math.PI / 2, 0, 0);
    f.rotation.order = 'YXZ';
    f.rotation.y = Math.PI * 0.95;
    f.position.y = y;
    h.add(f);
    const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.0118, 10, 8), gloveDark);
    knuckle.position.set(0.026, y, -0.016);
    h.add(knuckle);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.0098, 10, 8), skin);
    tip.position.set(r * Math.cos(-Math.PI * 0.95), y, r * Math.sin(-Math.PI * 0.95));
    h.add(tip);
  }
  // Knöchelschutz: harte Platte über den Knöcheln, Riemen am Handgelenk
  const armor = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.05, 4, 8), gloveDark);
  armor.position.set(0.034, 0.0, -0.02);
  h.add(armor);
  for (let i = 0; i < 4; i++) {
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.012, 0.016), glove);
    seg.position.set(0.006, 0.03 - i * 0.02, -0.031);
    seg.rotation.y = 0.5;
    h.add(seg);
  }
  // Daumen schräg über dem Griff
  const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.035, 4, 10), glove);
  th.position.set(-0.004, 0.055, 0.016);
  th.rotation.set(0.5, 0, 1.0);
  h.add(th);
  // Stulpe und Unterarm (nach hinten, unten, außen zum Ellbogen)
  const d = new THREE.Vector3(0.35, -0.5, 1.0).normalize();
  const up = new THREE.Vector3(0, 1, 0);
  const wrist = new THREE.Vector3(0.024, -0.035, 0.04);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.06, 14), gloveDark);
  cuff.quaternion.setFromUnitVectors(up, d);
  cuff.position.copy(wrist).addScaledVector(d, 0.035);
  h.add(cuff);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.005, 6, 18), skin);
  strap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d);
  strap.position.copy(wrist).addScaledVector(d, 0.02);
  h.add(strap);
  const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.043, 0.28, 6, 14), sleeve);
  arm.quaternion.setFromUnitVectors(up, d);
  arm.position.copy(wrist).addScaledVector(d, 0.21);
  h.add(arm);
  return h;
}
