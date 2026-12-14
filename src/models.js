// Prozedurale Schiffsmodelle. Alle Schiffe blicken entlang −Z (lokal).
// Formen nach den Vorlagen in templates/ (Jäger mit X-Flügeln, Keil-Kreuzer, weißer Träger).

import * as THREE from 'three';

// ---------- Texturen ----------
function makeCanvas(w, h, draw, srgb = true) {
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

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ---------- Fenster ----------
// Zeichnet ein Fenster in alle Kanäle: Farbe (Rahmen, dunkles Glas mit Spiegelung, Sprossen),
// Leuchten (Innenlicht mit Verlauf, warm oder kühl), Relief (Rahmen erhaben, Scheibe vertieft) und Rauheit (Glas glatt).
function drawWindow(ch, x, y, w, h, lit, r, opts = {}) {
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
const _hullSets = {};
function hullTextureSet(variant = 'grey') {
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
export function panelTextureSoft() {
  return hullTextureSet('white').map;
}

// UVs einer Box so skalieren, dass das Panel-Muster weltweit gleich groß ist
function scaleBoxUV(geo, w, h, d, unit) {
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

// Box aus min/max-Ecken erzeugen; gibt Mesh zurück
export function boxMesh(min, max, material, unit = 48) {
  const w = max[0] - min[0];
  const h = max[1] - min[1];
  const d = max[2] - min[2];
  const geo = new THREE.BoxGeometry(w, h, d);
  scaleBoxUV(geo, w, h, d, unit);
  const m = new THREE.Mesh(geo, material);
  m.position.set((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2);
  return m;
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

function glowMaterial(color, opacity = 1) {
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

function extrudeShape(points, depth, bevel = 0.05, holes = []) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  for (const hp of holes) {
    const path = new THREE.Path();
    path.moveTo(hp[0][0], hp[0][1]);
    for (let i = 1; i < hp.length; i++) path.lineTo(hp[i][0], hp[i][1]);
    path.closePath();
    shape.holes.push(path);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// ---------- Geometrie-Helfer ----------
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _n = new THREE.Vector3();
const _ref = new THREE.Vector3();

// Planare UVs je Dreieck nach Hauptachse der Normale (für Panel-Texturen auf freien Formen)
function planarUV(geo, unit) {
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
function loftGeometry(rings, { capStart = true, capEnd = true, unit = 0 } = {}) {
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
function octRing(hw, top, bot, ch = 0.3, cx = 0, cy = 0) {
  const fx = hw * (1 - ch);
  const ty = top - (top - bot) * ch * 0.5;
  const by = bot + (top - bot) * ch * 0.5;
  return [
    [cx + fx, cy + top], [cx + hw, cy + ty], [cx + hw, cy + by], [cx + fx, cy + bot],
    [cx - fx, cy + bot], [cx - hw, cy + by], [cx - hw, cy + ty], [cx - fx, cy + top],
  ];
}

function rectRing(hw, top, bot) {
  return [[hw, top], [hw, bot], [-hw, bot], [-hw, top]];
}

function cyl(rTop, rBot, len, seg, mat, open = false) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, seg, 1, open), mat);
  m.rotation.x = Math.PI / 2;
  return m;
}

// ---------- Jäger (Vorlage „Jaeger_ausgeklappt“ / „Jaeger_zusammengeklappt“) ----------
// Langer Spitzrumpf, vier Flügel in X-Stellung mit Kanonen an den Spitzen, vier Triebwerke an den
// Flügelwurzeln. Die Flügel lassen sich zusammenklappen (Reiseflug) und aufklappen (Kampf).
const LIVERY = {
  player: {
    hull: 0xe6e8ea, nose: 0x5a6068, accent: 0xff7a1a, stripe: 0x6f8aa0, dark: 0x30353c,
    glass: 0x0b2236, glassGlow: 0x0a2a48, engine: 0x7fd0ff, flame: 0x55bbff, band: 0xff8a2a, barrelBand: 0x7fc8ff,
  },
  enemy: {
    hull: 0x5a5f68, nose: 0x2a2d33, accent: 0xd02a2a, stripe: 0x8a2a30, dark: 0x1e2126,
    glass: 0x2a0606, glassGlow: 0x400808, engine: 0xff5a40, flame: 0xff3a22, band: 0xc02020, barrelBand: 0xff5040,
  },
};

const FOIL_OPEN = 0.25; // rad je Flügel (~14°)
const FOIL_CLOSED = 0.015;

function buildFighter(kind) {
  const L = LIVERY[kind];
  const g = new THREE.Group();
  const std = (color, metal = 0.35, rough = 0.42, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough, flatShading: true, ...extra });
  const white = std(L.hull, 0.15, 0.55);
  const noseM = std(L.nose, 0.55, 0.4);
  const accent = std(L.accent, 0.25, 0.45);
  const stripe = std(L.stripe, 0.3, 0.45);
  const dark = std(L.dark, 0.7, 0.4);
  const glass = new THREE.MeshStandardMaterial({
    color: L.glass, metalness: 0.95, roughness: 0.08, emissive: L.glassGlow, emissiveIntensity: 0.6, flatShading: true,
  });

  // Rumpf: lange, schmale Nase → breiter Mittel-/Heckteil
  const noseRings = [
    { z: -6.6, pts: octRing(0.04, 0.03, -0.03) },
    { z: -6.1, pts: octRing(0.22, 0.17, -0.15, 0.35) },
    { z: -5.0, pts: octRing(0.34, 0.27, -0.24, 0.35) },
  ];
  g.add(new THREE.Mesh(loftGeometry(noseRings, { capStart: false, capEnd: false }), noseM));
  const bodyRings = [
    { z: -5.0, pts: octRing(0.34, 0.27, -0.24, 0.35) },
    { z: -2.4, pts: octRing(0.5, 0.42, -0.38, 0.35) },
    { z: -0.6, pts: octRing(0.68, 0.58, -0.5, 0.33) },
    { z: 0.6, pts: octRing(0.86, 0.66, -0.56, 0.3) },
    { z: 3.4, pts: octRing(0.86, 0.6, -0.56, 0.3) },
    { z: 3.75, pts: octRing(0.72, 0.48, -0.46, 0.3) },
  ];
  g.add(new THREE.Mesh(loftGeometry(bodyRings), white));
  // Heckplatte (dunkles Wabenfeld der Rückansicht)
  const rear = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 6), dark);
  rear.rotation.x = Math.PI / 2;
  rear.position.z = 3.79;
  g.add(rear);

  // Cockpit-Haube
  const canopy = loftGeometry([
    { z: -1.9, pts: octRing(0.08, 0.5, 0.44, 0.4) },
    { z: -1.0, pts: octRing(0.4, 0.86, 0.46, 0.45) },
    { z: 0.2, pts: octRing(0.46, 0.98, 0.56, 0.45) },
    { z: 0.9, pts: octRing(0.34, 0.86, 0.6, 0.45) },
  ]);
  const canopyMesh = new THREE.Mesh(canopy, glass);
  g.add(canopyMesh);
  // Teile, die in der Cockpit-Perspektive ausgeblendet werden (der Innenraum ersetzt sie)
  const canopyParts = [canopyMesh];
  // Hauben-Rahmen
  for (const z of [-1.0, 0.2]) {
    const fr = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.03, 4, 12, Math.PI), white);
    fr.position.set(0, 0.56 + (z > 0 ? 0.05 : 0), z);
    fr.scale.set(1, 0.85, 1);
    g.add(fr);
    canopyParts.push(fr);
  }
  g.userData.canopyParts = canopyParts;
  // Dunkle Abdeckung hinter dem Cockpit
  const hatch = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 2.0), dark);
  hatch.position.set(0, 0.65, 2.1);
  g.add(hatch);
  for (const z of [1.5, 2.1, 2.7]) {
    const k = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 8), noseM);
    k.position.set(0, 0.7, z);
    g.add(k);
  }
  // Markierungen am Rumpf
  for (const side of [1, -1]) {
    const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, 0.7), accent);
    m1.position.set(side * 0.5, 0.05, -2.6);
    m1.rotation.y = side * 0.06;
    g.add(m1);
    const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 1.4), stripe);
    m2.position.set(side * 0.87, 0.1, 1.9);
    g.add(m2);
  }

  // Flügel + Triebwerke + Kanonen je Viertel
  const wingShape = [[0, -0.1], [3.65, 1.05], [3.65, 2.9], [0, 3.05]]; // (x=Spannweite, y→z)
  const wingGeo = extrudeShape(wingShape, 0.11, 0.025);
  const pivots = [];
  const engines = [];
  const muzzleRefs = [];
  for (const side of [1, -1]) {
    for (const up of [1, -1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.72, up * 0.13, 0);
      pivot.userData.sign = side * up;
      g.add(pivot);
      pivots.push(pivot);

      const wing = new THREE.Mesh(wingGeo, white);
      wing.rotation.x = Math.PI / 2;
      wing.scale.x = side;
      pivot.add(wing);
      // Lackierung auf der Flügeloberfläche (bzw. -unterseite)
      const sy = up * 0.075;
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.02, 0.55), stripe);
      p1.position.set(side * 2.6, sy, 2.25);
      pivot.add(p1);
      const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.35), stripe);
      p2.position.set(side * 1.55, sy, 1.15);
      pivot.add(p2);
      const p3 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.9), accent);
      p3.position.set(side * 3.15, sy, 2.15);
      pivot.add(p3);
      const p4 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.02, 0.08), stripe);
      p4.position.set(side * 2.2, sy, 2.85);
      pivot.add(p4);

      // Triebwerk an der Flügelwurzel
      const ex = side * 0.78;
      const ey = up * 0.46;
      const eng = new THREE.Group();
      eng.position.set(ex, ey, 0);
      pivot.add(eng);
      const body = cyl(0.42, 0.46, 3.1, 14, white);
      body.position.z = 1.15;
      eng.add(body);
      const intake = cyl(0.5, 0.48, 0.55, 14, white);
      intake.position.z = -0.6;
      eng.add(intake);
      const intakeDark = new THREE.Mesh(new THREE.CircleGeometry(0.42, 14), dark);
      intakeDark.position.z = -0.88;
      intakeDark.rotation.y = Math.PI;
      eng.add(intakeDark);
      const fan = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 8), noseM);
      fan.rotation.x = -Math.PI / 2;
      fan.position.z = -0.92;
      eng.add(fan);
      const band = cyl(0.475, 0.475, 0.22, 14, std(L.band, 0.3, 0.45));
      band.position.z = 0.1;
      eng.add(band);
      const band2 = cyl(0.47, 0.47, 0.5, 14, dark);
      band2.position.z = 1.5;
      eng.add(band2);
      const nozzle = cyl(0.36, 0.42, 0.5, 14, dark, true);
      nozzle.position.z = 2.95;
      eng.add(nozzle);
      const glow = new THREE.Mesh(new THREE.CircleGeometry(0.33, 14), glowMaterial(L.engine));
      glow.position.z = 3.1;
      eng.add(glow);
      const flame = glowSprite(L.flame, 1.6);
      flame.position.z = 3.6;
      eng.add(flame);
      engines.push(flame);

      // Kanone an der Flügelspitze
      const tx = side * 3.72;
      const gun = new THREE.Group();
      gun.position.set(tx, 0, 0);
      pivot.add(gun);
      const housing = cyl(0.13, 0.15, 3.6, 10, white);
      housing.position.z = 1.3;
      gun.add(housing);
      const hb = cyl(0.16, 0.16, 0.35, 10, dark);
      hb.position.z = 2.9;
      gun.add(hb);
      const barrel = cyl(0.06, 0.07, 3.6, 8, dark);
      barrel.position.z = -2.2;
      gun.add(barrel);
      const bb = cyl(0.08, 0.08, 0.7, 8, new THREE.MeshStandardMaterial({ color: L.barrelBand, emissive: L.barrelBand, emissiveIntensity: 0.6 }));
      bb.position.z = -1.0;
      gun.add(bb);
      const tip = cyl(0.11, 0.08, 0.3, 8, dark);
      tip.position.z = -4.05;
      gun.add(tip);
      for (let k = 0; k < 3; k++) {
        const prong = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.4), dark);
        const a = (k / 3) * Math.PI * 2;
        prong.position.set(Math.cos(a) * 0.11, Math.sin(a) * 0.11, -4.35);
        gun.add(prong);
      }
      const muzzle = new THREE.Object3D();
      muzzle.position.set(tx, 0, -4.6);
      pivot.add(muzzle);
      muzzleRefs.push(muzzle);
    }
  }

  // Flügelstellung setzen (0 = zu, 1 = offen) und Mündungspunkte nachführen
  const muzzles = muzzleRefs.map(() => new THREE.Vector3());
  let foil = -1;
  g.userData.setFoil = (t) => {
    if (Math.abs(t - foil) < 1e-4) return;
    foil = t;
    const ang = FOIL_CLOSED + (FOIL_OPEN - FOIL_CLOSED) * t;
    for (const p of pivots) {
      p.rotation.z = p.userData.sign * ang;
      p.updateMatrix();
    }
    muzzleRefs.forEach((m, i) => muzzles[i].copy(m.position).applyMatrix4(m.parent.matrix));
  };
  g.userData.setFoil(1);
  g.userData.foil = 1;

  g.userData.engines = engines;
  // Abwechselnd feuern: oben rechts, unten links, unten rechts, oben links
  g.userData.muzzles = [muzzles[0], muzzles[3], muzzles[1], muzzles[2]];
  g.userData.missileMuzzle = new THREE.Vector3(0, -0.7, -2.0);
  return g;
}

// ---------- Spielerjäger „Falke“ ----------
export function buildPlayerShip() {
  return buildFighter('player');
}

// ---------- Feindlicher Jäger „Krait“ ----------
// Gleiche Bauform, dunkle Lackierung mit roten Akzenten, Flügel immer im Kampfmodus.
export function buildEnemyFighter() {
  const g = buildFighter('enemy');
  // Gegner feuern aus der Rumpfnase
  g.userData.muzzles = [new THREE.Vector3(0, 0, -7)];
  return g;
}

// ---------- Glatte Rumpfflächen (Träger) ----------
// Superellipsen-Querschnitt: hw = halbe Breite, top/bot = Ober-/Unterkante, n = Rundheit (2 = Ellipse, größer = kantiger)
const SE_SEG = 48;
function seRing(r, t) {
  // t: 0..1 um den Umfang, Start unten (−Y), dann +X, oben, −X
  const a = -Math.PI / 2 + t * Math.PI * 2;
  const c = Math.cos(a), s = Math.sin(a);
  const e = 2 / r.n;
  const yc = (r.top + r.bot) / 2, hh = (r.top - r.bot) / 2;
  return [Math.sign(c) * Math.abs(c) ** e * r.hw, yc + Math.sign(s) * Math.abs(s) ** e * hh];
}
// Linear interpolierter Querschnitt an Position z
function ringAt(rings, z) {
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
function seSideX(r, y) {
  const yc = (r.top + r.bot) / 2, hh = (r.top - r.bot) / 2;
  const v = Math.min(1, Math.abs((y - yc) / hh));
  return r.hw * Math.pow(1 - Math.pow(v, r.n), 1 / r.n);
}
// Glatte, indizierte Hülle mit Umfangs-UVs (u = Umfang, v = z / vUnit)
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
// Kollisionsquader innerhalb einer glatten Hülle (zwei gestufte Quader je Scheibe)
function seColliders(rings, step, col, cavity = null) {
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

// Rumpftextur des Trägers: helle Platten, Fugen und Fensterbänder an den Seiten
// (u = Umfang ab Unterseite: 0.25 = rechte Seite, 0.75 = linke Seite; v = 50 Einheiten Länge)
// In den Bändern liegen echte Fenster: Rahmen, Glas mit Spiegelung, Sprossen, warmes/kühles Innenlicht.
const WINDOW_BANDS = [
  [0.205, 0.006], [0.228, 0.009], [0.262, 0.005], [0.292, 0.006],
];
function carrierTextures() {
  const W = 4096, H = 512;
  const r = rng(5);
  const bands = [];
  for (const [u, w] of WINDOW_BANDS) { bands.push([u, w]); bands.push([1 - u, w]); }
  const cv = () => {
    const el = document.createElement('canvas');
    el.width = W;
    el.height = H;
    return el;
  };
  const C = cv(), E = cv(), B = cv();
  const ch = { c: C.getContext('2d'), e: E.getContext('2d'), b: B.getContext('2d') };
  const { c, e, b } = ch;
  c.fillStyle = '#eceef0';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, W, H);
  // Platten
  for (let i = 0; i < 1800; i++) {
    const x = Math.floor(r() * W / 16) * 16, y = Math.floor(r() * H / 16) * 16;
    const w = 16 + Math.floor(r() * 6) * 16, h = 16 + Math.floor(r() * 3) * 16;
    const v = 222 + Math.floor(r() * 24);
    c.fillStyle = `rgb(${v},${v + 1},${v + 3})`;
    c.fillRect(x, y, w, h);
    const bv = 120 + Math.floor(r() * 16);
    b.fillStyle = `rgb(${bv},${bv},${bv})`;
    b.fillRect(x, y, w, h);
  }
  c.strokeStyle = 'rgba(120,126,136,0.45)';
  b.strokeStyle = '#404040';
  c.lineWidth = b.lineWidth = 1;
  for (const g of [c, b]) {
    for (let x = 0; x < W; x += 64) { g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, H); g.stroke(); }
    for (let y = 0; y < H; y += 128) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  }
  // Fensterbänder: dunkler Streifen mit hellem Rand, darin Fenster in Deckreihen
  for (const [u, w] of bands) {
    const x0 = Math.round(u * W - w * W), x1 = Math.round(u * W + w * W);
    c.fillStyle = '#3a414c';
    c.fillRect(x0, 0, x1 - x0, H);
    c.fillStyle = 'rgba(255,255,255,0.5)';
    c.fillRect(x0 - 1, 0, 1, H);
    c.fillRect(x1, 0, 1, H);
    b.fillStyle = '#5a5a5a';
    b.fillRect(x0, 0, x1 - x0, H);
    const rows = Math.max(1, Math.floor((x1 - x0 - 4) / 15));
    const wh = Math.floor((x1 - x0 - 4) / rows) - 4;
    let y = 3;
    while (y < H - 12) {
      const n = 3 + Math.floor(r() * 7);
      const runLit = r() < 0.85;
      for (let i = 0; i < n && y < H - 12; i++) {
        for (let k = 0; k < rows; k++) {
          // Fenster: in u-Richtung (Höhe am Rumpf) wh, in Längsrichtung 7 px
          drawWindow(ch, x0 + 3 + k * (wh + 4), y, wh, 7, runLit && r() < 0.85, r, { frame: '#8a929c', mullions: 0 });
        }
        y += 11;
      }
      y += 8 + Math.floor(r() * 10);
    }
  }
  const mk = (el, srgb) => {
    const t = new THREE.CanvasTexture(el);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  return { color: mk(C, true), emissive: mk(E, true), bump: mk(B, false) };
}

// Fensterreihe als Textur: cols × rows gerahmte Scheiben (Brücke, Gewächshaus, Cockpit)
function windowGridTextures(cols, rows, { pw = 64, ph = 48, frame = '#6a707a', litProb = 0.85, seed = 3, tint = null } = {}) {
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

// Material mit eigenen Wiederholungen der (geteilten) Texturen
function withRepeat(mat, ru, rv) {
  for (const k of ['map', 'emissiveMap', 'bumpMap', 'roughnessMap']) {
    if (!mat[k]) continue;
    mat[k] = mat[k].clone();
    mat[k].repeat.set(ru, rv);
  }
  return mat;
}

// ---------- Eigener Träger „Bastion“ (Vorlage „Big_Space_ship“) ----------
// Langgestreckter, weißer, glatt gerundeter Rumpf mit abgerundetem Bug (darin der Hangar, Öffnung −Z),
// feinen Fensterreihen, Gewächshaus-Verglasung auf dem Oberdeck, Glaskuppel, Gitter-Andockrahmen
// unter dem Rumpf und zwei großen Triebwerksgondeln an geschwungenen Auslegern.
export function buildCarrier() {
  const g = new THREE.Group();
  const tex = carrierTextures();
  const white = new THREE.MeshStandardMaterial({
    color: 0xd8dbe0, map: tex.color, emissive: 0xffffff, emissiveMap: tex.emissive, emissiveIntensity: 1.1,
    bumpMap: tex.bump, bumpScale: 1.0, metalness: 0.2, roughness: 0.5,
  });
  const plain = withRepeat(hullMaterial(0xd4d7dc, 0xffffff, 0.7, 'white'), 2, 1);
  plain.metalness = 0.2;
  const grey = withRepeat(hullMaterial(0x9aa2ac, 0xffffff, 0.8), 2, 1);
  const dark = new THREE.MeshStandardMaterial({ color: 0x2c3138, metalness: 0.7, roughness: 0.45 });
  const greenGlass = new THREE.MeshStandardMaterial({
    color: 0x16302a, metalness: 0.9, roughness: 0.05, emissive: 0x3c8a4c, emissiveIntensity: 0.5,
  });
  // Gewächshaus-Scheiben: gerahmte Glasfelder mit grünem Innenlicht
  const ghTex = windowGridTextures(3, 3, { pw: 48, ph: 48, frame: '#c8ccd2', litProb: 0.9, seed: 11, tint: '#a8ffb0' });
  const ghGlass = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: ghTex.map, emissive: 0xffffff, emissiveMap: ghTex.emissive, emissiveIntensity: 0.9,
    metalness: 0.6, roughness: 0.15,
  });
  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });

  const cavity = [[-35, -20, -258], [35, 16, -110]];

  // Rumpf: abgerundeter Bug (mit Hangar) → Mittelschiff → verjüngtes Heck
  const hull = [
    { z: -258, hw: 46, top: 30, bot: -32, n: 2.4 },
    { z: -250, hw: 52, top: 35, bot: -36, n: 2.4 },
    { z: -232, hw: 58, top: 40, bot: -39, n: 2.5 },
    { z: -200, hw: 62, top: 44, bot: -41, n: 2.6 },
    { z: -140, hw: 65, top: 47, bot: -43, n: 2.7 },
    { z: 0, hw: 68, top: 50, bot: -44, n: 2.7 },
    { z: 120, hw: 66, top: 49, bot: -43, n: 2.7 },
    { z: 175, hw: 58, top: 42, bot: -38, n: 2.6 },
    { z: 210, hw: 44, top: 32, bot: -29, n: 2.4 },
    { z: 232, hw: 28, top: 20, bot: -18, n: 2.2 },
    { z: 240, hw: 14, top: 10, bot: -9, n: 2.0 },
  ];
  g.add(new THREE.Mesh(smoothLoft(hull, { capStart: false, vUnit: 50 }), white));
  seColliders(hull.filter((r) => r.z <= -110).concat([ringAt(hull, -110)]), 37, col, cavity);
  seColliders([ringAt(hull, -110), ...hull.filter((r) => r.z > -110)], 30, col);

  // Bugfront: Ringfläche zwischen Rumpfkontur und Hangaröffnung
  const front = new THREE.Shape();
  for (let j = 0; j <= SE_SEG; j++) {
    const [x, y] = seRing(hull[0], j / SE_SEG);
    if (j === 0) front.moveTo(x, y);
    else front.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.moveTo(-36, -21); hole.lineTo(36, -21); hole.lineTo(36, 17); hole.lineTo(-36, 17); hole.closePath();
  front.holes.push(hole);
  const frontGeo = new THREE.ShapeGeometry(front, 4);
  frontGeo.rotateY(Math.PI);
  const frontM = new THREE.Mesh(frontGeo, plain);
  frontM.position.z = -258;
  g.add(frontM);
  // Hangartunnel-Verkleidung
  const hangarInner = new THREE.MeshStandardMaterial({ color: 0x6a7480, metalness: 0.5, roughness: 0.6, map: panelTexture() });
  g.add(boxMesh([-36, -21, -258], [36, -20, -110], hangarInner));
  g.add(boxMesh([-36, 16, -258], [36, 17, -110], hangarInner));
  g.add(boxMesh([-36, -21, -258], [-35, 17, -110], hangarInner));
  g.add(boxMesh([35, -21, -258], [36, 17, -110], hangarInner));
  g.add(boxMesh([-35, -20, -111], [35, 16, -110], hangarInner));

  // Oberdeck: lang geschwungener Aufbau mit Gewächshaus-Verglasung
  const deck = [
    { z: -232, hw: 10, top: 40, bot: 32, n: 2.2 },
    { z: -205, hw: 30, top: 58, bot: 34, n: 2.4 },
    { z: -160, hw: 42, top: 68, bot: 34, n: 2.6 },
    { z: 60, hw: 46, top: 74, bot: 36, n: 2.7 },
    { z: 140, hw: 38, top: 66, bot: 34, n: 2.6 },
    { z: 185, hw: 20, top: 50, bot: 32, n: 2.3 },
  ];
  g.add(new THREE.Mesh(smoothLoft(deck), plain));
  seColliders(deck, 40, col);
  // Glasbänder entlang der Deckseiten (Segmente folgen der Rumpfkurve)
  const yG = 55;
  for (const side of [1, -1]) {
    for (let z = -175; z < 125; z += 12) {
      const ra = ringAt(deck, z), rb = ringAt(deck, z + 11);
      const xa = seSideX(ra, yG), xb = seSideX(rb, yG);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.8, 11, 11.2), ghGlass);
      pane.position.set(side * ((xa + xb) / 2 + 0.25), yG, z + 5.5);
      pane.rotation.y = Math.atan2(side * (xb - xa), 11);
      g.add(pane);
      const strut = new THREE.Mesh(new THREE.BoxGeometry(1.1, 12, 0.8), plain);
      strut.position.set(side * (xa + 0.35), yG, z);
      g.add(strut);
    }
  }
  // Glaskuppel vorn auf dem Deck (Vorlage: Kuppel oben am Bug)
  const domeR = ringAt(deck, -150);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(18, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), greenGlass);
  dome.scale.set(1, 0.55, 1.5);
  dome.position.set(0, domeR.top - 3, -150);
  g.add(dome);
  const domeRing = new THREE.Mesh(new THREE.TorusGeometry(18, 1.4, 8, 40), plain);
  domeRing.rotation.x = Math.PI / 2;
  domeRing.scale.set(1, 1.5, 1);
  domeRing.position.set(0, domeR.top - 3, -150);
  g.add(domeRing);
  // Antennen auf dem Deck
  for (const [x, z, h] of [[-8, 90, 26], [0, 100, 38], [9, 110, 20]]) {
    const top = ringAt(deck, z).top - 1;
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.9, h, 6), grey);
    ant.position.set(x, top + h / 2, z);
    g.add(ant);
    const tipL = new THREE.Mesh(new THREE.SphereGeometry(1.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff4040 }));
    tipL.position.set(x, top + h, z);
    g.add(tipL);
  }

  // Bauchsektion (grau) mit dunkler Fensterreihe
  const belly = [
    { z: -110, hw: 20, top: -34, bot: -44, n: 2.2 },
    { z: -60, hw: 46, top: -34, bot: -60, n: 2.6 },
    { z: 120, hw: 46, top: -34, bot: -60, n: 2.6 },
    { z: 165, hw: 22, top: -34, bot: -46, n: 2.2 },
  ];
  g.add(new THREE.Mesh(smoothLoft(belly), grey));
  seColliders(belly, 40, col);

  // Gitter-Andockrahmen unter dem Rumpf (Vorlage: Fachwerk-Docks)
  const truss = new THREE.MeshStandardMaterial({ color: 0x5c636c, metalness: 0.8, roughness: 0.4 });
  const beam = (a, b, t = 2.2, m = truss) => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const len = va.distanceTo(vb);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(t, t, len), m);
    mesh.position.copy(va).add(vb).multiplyScalar(0.5);
    mesh.lookAt(vb);
    g.add(mesh);
  };
  for (const [zc, w] of [[-20, 36], [70, 32]]) {
    const y0 = -58, y1 = -104;
    for (const z of [zc - 24, zc + 24]) {
      beam([-w, y0, z], [-w, y1, z]);
      beam([w, y0, z], [w, y1, z]);
      beam([-w, y1, z], [w, y1, z]);
      beam([-w, y0, z], [w, y1, z], 1.4);
      beam([w, y0, z], [-w, y1, z], 1.4);
    }
    for (const x of [-w, w]) {
      for (const y of [y0, (y0 + y1) / 2, y1]) beam([x, y, zc - 24], [x, y, zc + 24]);
      beam([x, y0, zc - 24], [x, y1, zc + 24], 1.4);
    }
    const pod = new THREE.Mesh(new THREE.CapsuleGeometry(15, 28, 8, 20), plain);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(0, (y0 + y1) / 2, zc);
    g.add(pod);
    col([-w, y1, zc - 24], [w, y0, zc + 24]);
  }

  // Triebwerksgondeln (Vorlage: große, runde Gondeln mit dunklem Einlass an geschwungenen Auslegern)
  const prof = [[0, -54], [12, -53], [22, -47], [28, -36], [31, -18], [31, 18], [29, 34], [25, 44], [20, 50], [0, 51]];
  const naceGeo = new THREE.LatheGeometry(prof.map(([r, z]) => new THREE.Vector2(r, z)), 40);
  naceGeo.rotateX(Math.PI / 2);
  for (const side of [1, -1]) {
    const nx = side * 112, ny = side > 0 ? 26 : -22, nz = 262;
    const nac = new THREE.Mesh(naceGeo, plain);
    nac.position.set(nx, ny, nz);
    g.add(nac);
    const intake = new THREE.Mesh(new THREE.CircleGeometry(19, 32), dark);
    intake.position.set(nx, ny, nz - 50.2);
    intake.rotation.y = Math.PI;
    g.add(intake);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(21, 3, 10, 40), grey);
    lip.position.set(nx, ny, nz - 49);
    g.add(lip);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(31.6, 31.6, 6, 40, 1, true), dark);
    band.rotation.x = Math.PI / 2;
    band.position.set(nx, ny, nz + 6);
    g.add(band);
    // Geschwungene Ausleger (Röhren entlang Kurven)
    for (const [zs, r0] of [[168, 9], [205, 7]]) {
      const hx = seSideX(ringAt(hull, zs), ny * 0.5) - 4;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * hx, ny * 0.5, zs),
        new THREE.Vector3(side * (hx + 22), ny * 0.85, zs + 22),
        new THREE.Vector3(nx - side * 24, ny, nz - 18 + (zs - 168)),
      ]);
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r0, 12), plain);
      tube.scale.y = 1;
      g.add(tube);
    }
    // Abgasstrahl
    const glow = new THREE.Mesh(new THREE.CircleGeometry(19, 32), glowMaterial(0x8fd0ff));
    glow.position.set(nx, ny, nz + 51.2);
    g.add(glow);
    const sp = glowSprite(0x6ab8ff, 80);
    sp.position.set(nx, ny, nz + 64);
    g.add(sp);
    const sp2 = glowSprite(0xbfe6ff, 34);
    sp2.position.set(nx, ny, nz + 54);
    g.add(sp2);
    col([nx - 28, ny - 28, nz - 52], [nx + 28, ny + 28, nz + 50]);
  }
  // Kleines Heck-Triebwerk
  const tail = new THREE.Mesh(new THREE.CircleGeometry(9, 24), glowMaterial(0x8fd0ff));
  tail.position.set(0, 0.5, 240.3);
  g.add(tail);
  const tailSp = glowSprite(0x6ab8ff, 40);
  tailSp.position.set(0, 0, 248);
  g.add(tailSp);

  // Positionslichter
  const navR = new THREE.Mesh(new THREE.SphereGeometry(2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff3030 }));
  navR.position.set(-60, 0, -235);
  g.add(navR);
  const navG = new THREE.Mesh(new THREE.SphereGeometry(2, 8, 6), new THREE.MeshBasicMaterial({ color: 0x30ff60 }));
  navG.position.set(60, 0, -235);
  g.add(navG);

  // Hangar-Innenbeleuchtung und Landebahn-Lichter
  const hangarLight = new THREE.PointLight(0xbfdcff, 3, 260, 1.2);
  hangarLight.position.set(0, 10, -180);
  g.add(hangarLight);
  const runway = new THREE.MeshBasicMaterial({ color: 0x66ccff });
  for (let z = -252; z <= -115; z += 10) {
    for (const x of [-28, 28]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.3, 3), runway);
      l.position.set(x, -19.6, z);
      g.add(l);
    }
  }
  // Leuchtender Rahmen an der Hangaröffnung
  const frame = new THREE.MeshBasicMaterial({ color: 0x7fd4ff });
  const fr = [
    [[-37, 16.5, -258.8], [37, 18, -257.7]],
    [[-37, -22, -258.8], [37, -20.5, -257.7]],
    [[-37.5, -22, -258.8], [-36, 18, -257.7]],
    [[36, -22, -258.8], [37.5, 18, -257.7]],
  ];
  for (const [a, b] of fr) g.add(boxMesh(a, b, frame));

  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...cavity[0]), max: new THREE.Vector3(...cavity[1]) };
  g.userData.spawn = { pos: new THREE.Vector3(0, -12, -135), dir: new THREE.Vector3(0, 0, -1) };
  g.userData.radius = 360;
  return g;
}

// ---------- Feindlicher Kampfkreuzer „Dornwächter“ (Vorlage „Destroyer“) ----------
// Keilförmiger Rumpf mit Mittelgrat, gestufter Aufbau am Heck, Brückenturm mit zwei Kuppeln,
// drei große und vier kleine Triebwerke, Kuppel an der Unterseite.
// Hangarmodul unter dem Rumpf mit Öffnung zur Seite (+X), darin der Reaktorkern.
const CR = { nose: -330, stern: 250, hw: 150, top: 36, bot: 30, edge: 5, spine: 0.16 };
function crScale(z) {
  return Math.max(0, (z - CR.nose) / (CR.stern - CR.nose));
}
// Höhe der Ober-/Unterseite an (x, z)
function crTop(x, z) {
  const s = crScale(z);
  const hw = CR.hw * s;
  const ax = Math.abs(x);
  if (ax <= hw * CR.spine) return CR.top * s;
  if (ax >= hw) return CR.edge * s;
  return CR.edge * s + ((hw - ax) / (hw - hw * CR.spine)) * (CR.top - CR.edge) * s;
}
function crBot(x, z) {
  const s = crScale(z);
  const hw = CR.hw * s;
  const ax = Math.abs(x);
  if (ax <= hw * CR.spine) return -CR.bot * s;
  if (ax >= hw) return -CR.edge * s;
  return -(CR.edge * s + ((hw - ax) / (hw - hw * CR.spine)) * (CR.bot - CR.edge) * s);
}

export function buildCruiser() {
  const g = new THREE.Group();
  const mat = hullMaterial(0xb8bbc0, 0xffe6d0, 1.0);
  const darkMat = hullMaterial(0x7a7e86, 0xffd8c0, 0.9);
  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  const add = (a, b, m) => {
    g.add(boxMesh(a, b, m));
    col(a, b);
  };

  // Keilrumpf: Querschnitt Raute mit flachem Grat und schmalem Seitenband
  const ring = (s) => {
    const hw = CR.hw * s;
    const sp = hw * CR.spine;
    return [
      [hw, CR.edge * s], [sp, CR.top * s], [-sp, CR.top * s], [-hw, CR.edge * s],
      [-hw, -CR.edge * s], [-sp, -CR.bot * s], [sp, -CR.bot * s], [hw, -CR.edge * s],
    ];
  };
  const wedge = loftGeometry([
    { z: CR.nose, pts: ring(0.004) },
    { z: CR.stern, pts: ring(1) },
  ], { capStart: false, unit: 56 });
  g.add(new THREE.Mesh(wedge, mat));
  // Heckplatte
  const sternGeo = loftGeometry([
    { z: CR.stern, pts: ring(1) },
    { z: CR.stern + 8, pts: ring(0.96).map(([x, y]) => [x, y * 0.95]) },
  ], { unit: 56 });
  g.add(new THREE.Mesh(sternGeo, darkMat));

  // Erhöhte Mittelplatte auf der Oberseite (Vorlage: hellere innere Keilfläche)
  const plate = (s, lift) => {
    const hw = CR.hw * s * 0.42;
    return [[hw, CR.top * s * 0.62 + lift], [hw * 0.3, CR.top * s + lift], [-hw * 0.3, CR.top * s + lift], [-hw, CR.top * s * 0.62 + lift]];
  };
  const plateGeo = loftGeometry([
    { z: -230, pts: plate(crScale(-230), 0.2) },
    { z: 40, pts: plate(crScale(40), 2.5) },
  ], { unit: 56 });
  g.add(new THREE.Mesh(plateGeo, darkMat));

  // Kollisionsquader für den Keil: je Scheibe drei gestufte Quader (innen liegend)
  for (let z0 = CR.nose + 40; z0 < CR.stern; z0 += 30) {
    const z1 = Math.min(CR.stern, z0 + 30);
    const hw = CR.hw * crScale(z0);
    for (const f of [0.3, 0.62, 0.92]) {
      const x = hw * f;
      const t = crTop(x, z0);
      const b = crBot(x, z0);
      if (t - b < 2) continue;
      col([-x, b, z0], [x, t, z1]);
    }
  }

  // Gestufter Aufbau (Terrassen mit schräger Front)
  const terrace = (hwF, hwB, y0, y1, z0, z1, m) => {
    const geo = loftGeometry([
      { z: z0, pts: rectRing(hwF, y1, y0) },
      { z: z0 + (z1 - z0) * 0.25, pts: rectRing(hwB, y1, y0) },
      { z: z1, pts: rectRing(hwB, y1, y0) },
    ], { unit: 40 });
    g.add(new THREE.Mesh(geo, m));
    col([-hwF, y0, z0 + (z1 - z0) * 0.25], [hwB, y1, z1]);
  };
  terrace(46, 72, 4, 24, 30, 242, mat);
  terrace(36, 56, 24, 35, 70, 240, darkMat);
  terrace(26, 42, 35, 46, 110, 236, mat);
  terrace(18, 30, 46, 56, 150, 232, darkMat);
  // Seitliche Stufen-Details (Geschützbatterien-Optik)
  for (const side of [1, -1]) {
    for (let i = 0; i < 6; i++) {
      const z = 90 + i * 25;
      g.add(boxMesh([side > 0 ? 72 : -78, 8, z], [side > 0 ? 78 : -72, 16, z + 14], darkMat));
    }
  }
  // Brückenturm mit Hals, Brückendeck und zwei Kuppeln (Schildgeneratoren)
  add([-7, 56, 188], [7, 92, 214], darkMat);
  const bridge = loftGeometry([
    { z: 178, pts: rectRing(30, 101, 94) },
    { z: 186, pts: rectRing(44, 104, 92) },
    { z: 216, pts: rectRing(44, 104, 92) },
  ], { unit: 30 });
  g.add(new THREE.Mesh(bridge, mat));
  col([-44, 92, 186], [44, 104, 216]);
  // Brückenfenster: Reihe gerahmter Scheiben mit Innenlicht
  const bwTex = windowGridTextures(16, 1, { pw: 48, ph: 40, frame: '#3a3e46', litProb: 0.8, seed: 17 });
  const bridgeWin = new THREE.Mesh(
    new THREE.PlaneGeometry(56, 5),
    new THREE.MeshStandardMaterial({
      map: bwTex.map, emissive: 0xffffff, emissiveMap: bwTex.emissive, emissiveIntensity: 1.4, metalness: 0.7, roughness: 0.15,
    })
  );
  bridgeWin.position.set(0, 97.5, 177.8);
  bridgeWin.rotation.y = Math.PI;
  g.add(bridgeWin);
  const domeMat = new THREE.MeshStandardMaterial({ color: 0xc8cbd0, metalness: 0.5, roughness: 0.35 });
  for (const x of [-32, 32]) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 3.5, 6, 10), darkMat);
    stem.position.set(x, 107, 202);
    g.add(stem);
    const d = new THREE.Mesh(new THREE.SphereGeometry(8, 20, 14), domeMat);
    d.position.set(x, 116, 202);
    g.add(d);
  }
  // Antennen
  for (const x of [-8, 8]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 14, 5), darkMat);
    ant.position.set(x, 111, 196);
    g.add(ant);
  }

  // Bauchkuppel (Vorlage: große Kugel an der Unterseite)
  const belly = new THREE.Mesh(new THREE.SphereGeometry(26, 28, 16), domeMat);
  belly.scale.set(1, 0.55, 1);
  belly.position.set(0, crBot(0, 150) - 2, 150);
  g.add(belly);
  col([-18, crBot(0, 150) - 14, 132], [18, crBot(0, 150), 168]);

  // Hangarmodul (Öffnung +X) mit Reaktor
  const outer = [[-48, -62, -60], [48, -4, 80]];
  const cavity = [[-30, -56, -50], [48, -16, 70]];
  for (const [a, b] of subtractBox(outer, cavity)) add(a, b, darkMat);
  const hangarInner = new THREE.MeshStandardMaterial({ color: 0x4a4448, metalness: 0.5, roughness: 0.6, map: panelTexture() });
  g.add(boxMesh([-30, -56, -50], [-29, -16, 70], hangarInner));

  // Triebwerke: drei große, vier kleine
  const nozzleMat = new THREE.MeshStandardMaterial({ color: 0x3a3e44, metalness: 0.85, roughness: 0.35 });
  const engine = (x, y, r) => {
    const n = cyl(r * 1.08, r, 16, 24, nozzleMat, true);
    n.position.set(x, y, CR.stern + 14);
    g.add(n);
    const back = new THREE.Mesh(new THREE.CircleGeometry(r * 1.0, 24), glowMaterial(0x8fd8ff));
    back.position.set(x, y, CR.stern + 10);
    g.add(back);
    const sp = glowSprite(0x6ac8ff, r * 4.2);
    sp.position.set(x, y, CR.stern + 24);
    g.add(sp);
  };
  engine(0, 0, 21);
  engine(-62, 0, 18);
  engine(62, 0, 18);
  engine(-31, 0, 7);
  engine(31, 0, 7);
  engine(-100, 0, 6);
  engine(100, 0, 6);

  // Leuchtender roter Rahmen an der Hangaröffnung (gut sichtbares Ziel)
  const frame = new THREE.MeshBasicMaterial({ color: 0xff3a22 });
  const [c0, c1] = cavity;
  const fr = [
    [[47.5, c1[1] - 0.5, c0[2] - 1], [48.8, c1[1] + 1, c1[2] + 1]],
    [[47.5, c0[1] - 1, c0[2] - 1], [48.8, c0[1] + 0.5, c1[2] + 1]],
    [[47.5, c0[1] - 1, c0[2] - 1.5], [48.8, c1[1] + 1, c0[2]]],
    [[47.5, c0[1] - 1, c1[2]], [48.8, c1[1] + 1, c1[2] + 1.5]],
  ];
  for (const [a, b] of fr) g.add(boxMesh(a, b, frame));

  // Hangarbeleuchtung
  const hl = new THREE.PointLight(0xff7040, 3, 160, 1.2);
  hl.position.set(10, -30, 10);
  g.add(hl);

  // Reaktorkern an der Rückwand des Hangars
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(-17, -36, 10);
  const coreMat = new THREE.MeshStandardMaterial({ color: 0x331100, emissive: 0xff8a20, emissiveIntensity: 2.5 });
  const reactorCore = new THREE.Mesh(new THREE.IcosahedronGeometry(7, 1), coreMat);
  reactorGroup.add(reactorCore);
  const cage = new THREE.Mesh(
    new THREE.TorusGeometry(10, 0.9, 8, 24),
    new THREE.MeshStandardMaterial({ color: 0x555055, metalness: 0.9, roughness: 0.3 })
  );
  cage.rotation.y = Math.PI / 2;
  reactorGroup.add(cage);
  const cage2 = cage.clone();
  cage2.rotation.x = Math.PI / 2;
  reactorGroup.add(cage2);
  // Säulen zum Boden/Decke
  for (const y of [-14, 14]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 12, 8), darkMat);
    p.position.y = y;
    reactorGroup.add(p);
  }
  const rGlow = glowSprite(0xff7a20, 40);
  reactorGroup.add(rGlow);
  g.add(reactorGroup);

  // Turmpositionen (lokal) und Normale (Richtung, in die der Turm „steht“)
  const top = (x, z) => [x, crTop(x, z) - 0.5, z];
  const bot = (x, z) => [x, crBot(x, z) + 0.5, z];
  const turretMounts = [
    { pos: top(0, -250), up: [0, 1, 0] },
    { pos: top(0, -170), up: [0, 1, 0] },
    { pos: top(-38, -80), up: [0, 1, 0] },
    { pos: top(38, -80), up: [0, 1, 0] },
    { pos: top(-80, 20), up: [0, 1, 0] },
    { pos: top(80, 20), up: [0, 1, 0] },
    { pos: [-64, 24, 200], up: [0, 1, 0] },
    { pos: [64, 24, 200], up: [0, 1, 0] },
    { pos: [0, 56, 165], up: [0, 1, 0] },
    { pos: bot(0, -200), up: [0, -1, 0] },
    { pos: bot(0, -110), up: [0, -1, 0] },
    { pos: bot(-80, 160), up: [0, -1, 0] },
    { pos: bot(80, 160), up: [0, -1, 0] },
    { pos: [-48, -36, 10], up: [-1, 0, 0] },
  ];

  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...cavity[0]), max: new THREE.Vector3(...cavity[1]) };
  g.userData.reactor = { group: reactorGroup, core: reactorCore, mat: coreMat, glow: rGlow, radius: 9 };
  g.userData.turretMounts = turretMounts;
  g.userData.launch = { pos: new THREE.Vector3(10, -36, 10), dir: new THREE.Vector3(1, 0, 0) };
  g.userData.radius = 340;
  return g;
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
// Koordinaten im Schiffssystem (Blick −Z). Armaturenbrett mit drei Multifunktionsanzeigen (live),
// Seitenkonsolen mit beleuchteten Schaltern, Haubenrahmen und leicht spiegelndes Glas.
const EYE = new THREE.Vector3(0, 0.85, -0.45);

function consoleTexture() {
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
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x23272d, metalness: 0.4, roughness: 0.7, emissive: 0x06080a });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x3c4148, metalness: 0.7, roughness: 0.35 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x15181c, metalness: 0.5, roughness: 0.5 });
  const ct = consoleTexture();
  const consoleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: ct.map, emissive: 0xffffff, emissiveMap: ct.emissive, emissiveIntensity: 1.2, metalness: 0.3, roughness: 0.6,
  });

  // Wanne (verdeckt die Rumpfoberseite unter dem Piloten)
  const tub = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 1.25), panelMat);
  tub.position.set(0, 0.54, -0.175);
  g.add(tub);

  // Armaturenbrett, leicht zum Piloten geneigt
  const dash = new THREE.Group();
  dash.position.set(0, 0.63, -1.0);
  dash.rotation.x = -0.32;
  g.add(dash);
  const face = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.06), panelMat);
  dash.add(face);
  // Untere Verkleidung (verdeckt den Rumpf unter dem Armaturenbrett)
  const lower = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.24, 0.05), panelMat);
  lower.position.set(0, -0.2, -0.03);
  dash.add(lower);
  // Blendschutz oben
  const glare = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.025, 0.18), panelMat);
  glare.position.set(0, 0.115, -0.05);
  dash.add(glare);

  // Drei Multifunktionsanzeigen (Canvas, werden live gezeichnet)
  const screens = [];
  for (const x of [-0.29, 0, 0.29]) {
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 192;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.235, 0.18, 0.012), bezelMat);
    bezel.position.set(x, -0.005, 0.034);
    dash.add(bezel);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.1575), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    scr.position.set(x, -0.005, 0.0415);
    dash.add(scr);
    screens.push({ cv, ctx: cv.getContext('2d'), tex });
  }

  // Seitenkonsolen mit Schaltern
  for (const side of [-1, 1]) {
    const geo = new THREE.BoxGeometry(0.16, 0.08, 1.0);
    const cons = new THREE.Mesh(geo, [panelMat, panelMat, consoleMat, panelMat, panelMat, panelMat]);
    cons.position.set(side * 0.38, 0.6, -0.45);
    cons.rotation.z = side * 0.18;
    g.add(cons);
  }

  // Haubenrahmen: Windschutz-Rahmen vorn, Seitenholme, Bügel hinten
  const bar = (a, b, t = 0.022) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const m = new THREE.Mesh(new THREE.BoxGeometry(t, t, va.distanceTo(vb)), frameMat);
    m.position.copy(va).add(vb).multiplyScalar(0.5);
    m.lookAt(vb);
    g.add(m);
    return m;
  };
  const sill = 0.735;
  const FL = [-0.43, sill, -1.08], FR = [0.43, sill, -1.08];
  const TL = [-0.27, 1.02, -0.78], TR = [0.27, 1.02, -0.78];
  const BL = [-0.33, 1.04, 0.25], BR = [0.33, 1.04, 0.25];
  const SL = [-0.47, sill, 0.25], SR = [0.47, sill, 0.25];
  bar(FL, TL, 0.026);
  bar(FR, TR, 0.026);
  bar(TL, TR, 0.026);
  bar(TL, BL);
  bar(TR, BR);
  bar(FL, SL);
  bar(FR, SR);
  bar(BL, BR, 0.03);
  bar([-0.40, sill, 0.25], BL, 0.026);
  bar([0.40, sill, 0.25], BR, 0.026);

  // Glas: kaum sichtbar, spiegelt die Umgebung
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x9fb8d0, metalness: 1, roughness: 0.04, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide,
  });
  const quad = (a, b, c, d) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, glassMat);
    m.renderOrder = 5;
    g.add(m);
  };
  quad(FL, FR, TR, TL);
  quad(TL, TR, BR, BL);
  quad(FL, TL, BL, SL);
  quad(FR, SR, BR, TR);

  // Anzeigen zeichnen
  const bar2 = (ctx, x, y, w, label, v, col) => {
    ctx.fillStyle = '#7fe8c0';
    ctx.font = 'bold 15px monospace';
    ctx.fillText(label, x, y - 4);
    ctx.fillText(String(Math.round(v * 100)).padStart(3, ' ') + '%', x + w - 44, y - 4);
    ctx.strokeStyle = '#2f6a58';
    ctx.strokeRect(x + 0.5, y + 0.5, w, 12);
    ctx.fillStyle = col;
    ctx.fillRect(x + 2, y + 2, Math.max(0, (w - 3) * Math.min(1, v)), 9);
  };
  const clear = (ctx, title) => {
    ctx.fillStyle = '#041210';
    ctx.fillRect(0, 0, 256, 192);
    ctx.strokeStyle = '#1d4a40';
    ctx.lineWidth = 2;
    ctx.strokeRect(3, 3, 250, 186);
    ctx.lineWidth = 1;
    ctx.fillStyle = '#3fbf9a';
    ctx.font = 'bold 13px monospace';
    ctx.fillText(title, 10, 20);
  };
  const _q = new THREE.Quaternion();
  const _r = new THREE.Vector3();
  g.userData.update = (game, p) => {
    // Links: Schiffszustand
    let ctx = screens[0].ctx;
    clear(ctx, 'SYSTEME');
    bar2(ctx, 12, 52, 230, 'SCHILD', p.shield / 100, '#4ab0ff');
    bar2(ctx, 12, 96, 230, 'RUMPF', p.hull / 100, p.hull < 30 ? '#ff4030' : '#5ae08a');
    bar2(ctx, 12, 140, 230, 'BOOST', p.boost / 100, '#ffc040');
    ctx.fillStyle = p.overheated ? '#ff5040' : '#7fe8c0';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(p.overheated ? 'LASER ÜBERHITZT' : 'LASER ' + Math.round(p.heat) + '° ', 12, 178);
    screens[0].tex.needsUpdate = true;

    // Mitte: Radar und Höhe über der Atmosphäre
    ctx = screens[1].ctx;
    clear(ctx, 'RADAR');
    const cx = 128, cy = 104, R = 76, range = 4000;
    ctx.strokeStyle = '#1f6a55';
    for (const f of [1, 0.5]) {
      ctx.beginPath();
      ctx.arc(cx, cy, R * f, 0, Math.PI * 2);
      ctx.stroke();
    }
    _q.copy(p.quat).invert();
    const blip = (pos, col, sz) => {
      _r.subVectors(pos, p.pos).applyQuaternion(_q);
      let x = _r.x / range, y = _r.z / range;
      const l = Math.hypot(x, y);
      if (l > 1) { x /= l; y /= l; }
      ctx.fillStyle = col;
      ctx.fillRect(cx + x * R - sz / 2, cy + y * R - sz / 2, sz, sz);
    };
    blip(game.carrier.center, '#4ab0ff', 7);
    for (const c of game.cruisers) if (c.alive) blip(c.center, '#ff4030', 7);
    for (const f of game.fighters) if (f.alive) blip(f.pos, '#ff8080', 3);
    ctx.fillStyle = '#7fffb0';
    ctx.fillRect(cx - 2, cy - 2, 4, 4);
    const aa = p.atmoAlt ?? 0;
    ctx.fillStyle = aa < 0 ? '#ff5040' : aa < 1900 ? '#ffc040' : '#7fe8c0';
    ctx.font = 'bold 13px monospace';
    ctx.fillText('ATM ' + (aa < 0 ? 'EINTRITT' : '+' + Math.round(aa) + ' m'), 132, 20);
    screens[1].tex.needsUpdate = true;

    // Rechts: Schub, Waffen, Ziel
    ctx = screens[2].ctx;
    clear(ctx, 'FLUG / WAFFEN');
    ctx.fillStyle = '#7fe8c0';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(Math.round(p.speed) + ' m/s', 12, 52);
    bar2(ctx, 12, 80, 230, 'SCHUB', p.throttle, '#7fe8c0');
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#7fe8c0';
    ctx.fillText('RAKETEN', 12, 116);
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = i < p.missiles ? '#ffb040' : '#2a3a34';
      ctx.fillRect(92 + i * 15, 104, 10, 14);
    }
    const t = p.target;
    ctx.fillStyle = t ? '#ff8060' : '#3f7f6a';
    ctx.fillText(t ? t.name : 'KEIN ZIEL', 12, 150);
    if (t) {
      const d = t.getWorldPos(_r).distanceTo(p.pos);
      ctx.fillText(Math.round(d) + ' m', 12, 172);
      ctx.strokeStyle = '#7f3f30';
      ctx.strokeRect(120.5, 162.5, 120, 10);
      ctx.fillStyle = '#ff6040';
      ctx.fillRect(122, 164, 117 * Math.max(0, t.hp / t.maxHp), 7);
    }
    screens[2].tex.needsUpdate = true;
  };
  g.userData.eye = EYE.clone();
  return g;
}
