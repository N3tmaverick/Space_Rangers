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

// ---------- Normal-Maps aus dem Plattenrelief (Improvements 6b) ----------
// Die Rümpfe hatten nur Bump-Maps: three.js leitet daraus die Neigung erst im Bild über Pixelableitungen ab –
// flach, in der Ferne flimmernd und ohne Fasen an den Plattenkanten. Hier wird aus demselben Höhenbild eine
// echte Normal-Map gerechnet: Höhen leicht weichgezeichnet (Fase an jeder Fuge), Sobel-Gradient, mit Mipmaps.
const _normalCanvas = new WeakMap();
function heightToNormalCanvas(img, strength) {
  const W = img.width, H = img.height;
  const src = document.createElement('canvas');
  src.width = W;
  src.height = H;
  const sc = src.getContext('2d', { willReadFrequently: true });
  sc.drawImage(img, 0, 0);
  const d = sc.getImageData(0, 0, W, H).data;
  const h0 = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) h0[i] = d[i * 4] / 255;
  // 3×3-Weichzeichnung (Fase), kachelbar
  const h = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    const ym = ((y + H - 1) % H) * W, yy = y * W, yp = ((y + 1) % H) * W;
    for (let x = 0; x < W; x++) {
      const xm = (x + W - 1) % W, xp = (x + 1) % W;
      h[yy + x] = (h0[ym + xm] + 2 * h0[ym + x] + h0[ym + xp] + 2 * h0[yy + xm] + 4 * h0[yy + x] + 2 * h0[yy + xp] + h0[yp + xm] + 2 * h0[yp + x] + h0[yp + xp]) / 16;
    }
  }
  const out = document.createElement('canvas');
  out.width = W;
  out.height = H;
  const oc = out.getContext('2d');
  const od = oc.createImageData(W, H);
  const o = od.data;
  for (let y = 0; y < H; y++) {
    const ym = ((y + H - 1) % H) * W, yy = y * W, yp = ((y + 1) % H) * W;
    for (let x = 0; x < W; x++) {
      const xm = (x + W - 1) % W, xp = (x + 1) % W;
      const gx = (h[ym + xp] + 2 * h[yy + xp] + h[yp + xp]) - (h[ym + xm] + 2 * h[yy + xm] + h[yp + xm]);
      const gy = (h[yp + xm] + 2 * h[yp + x] + h[yp + xp]) - (h[ym + xm] + 2 * h[ym + x] + h[ym + xp]);
      // Bildzeilen laufen nach unten, Textur-v nach oben (flipY): Grün = +v
      let nx = -gx * strength, ny = gy * strength, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      const k = (yy + x) * 4;
      o[k] = (nx / l * 0.5 + 0.5) * 255;
      o[k + 1] = (ny / l * 0.5 + 0.5) * 255;
      o[k + 2] = (nz / l * 0.5 + 0.5) * 255;
      o[k + 3] = 255;
    }
  }
  oc.putImageData(od, 0, 0);
  return out;
}
function normalFromBump(tex, strength = 5) {
  const img = tex && tex.image;
  if (!img || !img.width || typeof img.getContext !== 'function' && !(img instanceof HTMLImageElement)) return null;
  let cv = _normalCanvas.get(img);
  if (!cv) {
    cv = heightToNormalCanvas(img, strength);
    _normalCanvas.set(img, cv);
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = tex.wrapS;
  t.wrapT = tex.wrapT;
  t.repeat.copy(tex.repeat);
  t.offset.copy(tex.offset);
  t.rotation = tex.rotation;
  t.center.copy(tex.center);
  t.channel = tex.channel;
  t.anisotropy = Math.max(4, tex.anisotropy || 1);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}
// Ersetzt in einem fertig gebauten Großschiff (Zerstörer, Träger, Station) alle Bump-Maps durch Normal-Maps.
// Jedes Material nur einmal (Materialien sind zwischen Schiffen geteilt).
const _upgraded = new WeakSet();
export function upgradeHullDetail(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!m || !m.isMeshStandardMaterial || !m.bumpMap || _upgraded.has(m)) continue;
      _upgraded.add(m);
      const n = normalFromBump(m.bumpMap);
      if (!n) continue;
      // bumpScale ~1 entsprach etwa einer Fasenneigung von 45°; Normal-Map etwas zurückhaltender
      const s = Math.min(1.4, 0.55 + 0.45 * m.bumpScale);
      m.normalMap = n;
      m.normalScale.set(s, s);
      m.bumpMap = null;
      m.needsUpdate = true;
    }
  });
  return root;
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
  // Verkleidungsplatten: glattes Metall mit wenigen Fugen und Nieten (statt kleinteiliger Rumpftextur)
  const plateTex = makeCanvas(256, 256, (c, w, h) => {
    const r = rng(7);
    c.fillStyle = '#9aa0a8';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      c.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)';
      c.fillRect(r() * w, r() * h, 2 + r() * 30, 1 + r() * 2);
    }
    c.strokeStyle = '#4a4f55';
    c.lineWidth = 3;
    c.strokeRect(1.5, 1.5, w - 3, h - 3);
    c.beginPath();
    c.moveTo(0, h * 0.55);
    c.lineTo(w, h * 0.55);
    c.stroke();
    c.fillStyle = '#5c6168';
    for (const [x, y] of [[10, 10], [w - 10, 10], [10, h - 10], [w - 10, h - 10], [10, h * 0.55 - 9], [w - 10, h * 0.55 - 9]]) {
      c.beginPath();
      c.arc(x, y, 3, 0, Math.PI * 2);
      c.fill();
    }
  });
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x5a6068, metalness: 0.5, roughness: 0.58, map: plateTex, side: THREE.DoubleSide });
  const panelDark = new THREE.MeshStandardMaterial({ color: 0x23272c, metalness: 0.5, roughness: 0.55, side: THREE.DoubleSide });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x2a2f35, metalness: 0.6, roughness: 0.45 });
  const lamp = (color) => new THREE.MeshStandardMaterial({ color: 0x111111, emissive: color, emissiveIntensity: 2.2 });
  const lampMats = [lamp(0xff3020), lamp(0xff9020), lamp(0x30ff70), lamp(0xffd040)];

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

  // ---------- Armaturen-Flügel links/rechts (Digitalanzeige, Mini-Instrument, Lampenreihen) ----------
  const btnMat = (col, glow = 0.45) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: glow, metalness: 0.1, roughness: 0.65 });
  const capMats = {
    red: btnMat(0xff3a2a), green: btnMat(0x5ae8a0, 0.35), yellow: btnMat(0xf0d890, 0.4), orange: btnMat(0xff8a30), blue: btnMat(0x3a90ff),
    grey: new THREE.MeshStandardMaterial({ color: 0x8a9098, metalness: 0.5, roughness: 0.45 }),
  };
  const housingMat = new THREE.MeshStandardMaterial({ color: 0x31363d, metalness: 0.45, roughness: 0.6 });
  const plateMat = new THREE.MeshStandardMaterial({ color: 0x2c3036, metalness: 0.45, roughness: 0.55 });
  const consoleBody = new THREE.MeshStandardMaterial({ color: 0x666d76, metalness: 0.4, roughness: 0.58 });
  const knobMat = new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.4, roughness: 0.45 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xdddddd, emissive: 0xffffff, emissiveIntensity: 0.4 });
  // Baugruppe an Bildschirmposition, zum Auge gedreht und um tilt nach hinten gekippt
  const unit = (sx, sy, dz, tilt = 0, yaw = 0) => {
    const u = new THREE.Group();
    u.position.copy(S(sx, sy, dz));
    u.lookAt(EYE);
    u.rotateX(tilt);
    u.rotateY(yaw);
    g.add(u);
    return u;
  };
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const bolts = (parent, w, h, z, r = 0.0022) => {
    for (const bx of [-1, 1]) for (const by of [-1, 1]) add(parent, boltGeo, boltMat, bx * w / 2, by * h / 2, z).scale.set(r, r, r * 1.2);
  };
  // Beleuchtete Quadrattaste mit Rahmen
  const button = (parent, x, y, z, col, w = 0.02, h = 0.017) => {
    add(parent, softBox(w + 0.007, h + 0.007, 0.007, 0.002), knobMat, x, y, z);
    add(parent, softBox(w, h, 0.008, 0.0025), capMats[col], x, y, z + 0.003);
  };
  // Drehknopf mit Zeiger und Skalenring
  const cylZ = (r1, r2, h, n = 16) => new THREE.CylinderGeometry(r1, r2, h, n).rotateX(Math.PI / 2);
  const knob = (parent, x, y, z, r = 0.011, rot = 0.6) => {
    add(parent, cylZ(r * 1.5, r * 1.5, 0.002, 20), plateMat, x, y, z);
    const ring = add(parent, new THREE.RingGeometry(r * 1.55, r * 1.75, 20, 1, Math.PI * 0.75, Math.PI * 1.5), whiteMat, x, y, z + 0.0015);
    ring.rotation.z = -Math.PI * 0.25 + 0.0;
    add(parent, cylZ(r, r * 1.08, r * 1.2, 16), knobMat, x, y, z + r * 0.6);
    const ptr = add(parent, new THREE.BoxGeometry(r * 0.2, r * 0.8, 0.001), whiteMat, x, y, z + r * 1.21);
    ptr.geometry.translate(0, r * 0.45, 0);
    ptr.rotation.z = rot;
  };

  // ---------- Armaturenbrett (nach Vorlage tief und breit: dunkle Grundplatte, drei wuchtige Anzeigegehäuse) ----------
  const DZ = 0.6;
  const KX = (dz) => 2 * TX * dz, KY = (dz) => 2 * TY * dz; // Meter je Bildschirmeinheit in der Tiefe dz
  // Prismatischer Block aus einem 2D-Umriss (Meter, lokal) mit gerundeter Fase; Vorderseite bei z = 0
  const extr = (pts, depth, bev, faceMat, sideMat) => {
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 2 });
    geo.translate(0, 0, -depth - bev);
    return new THREE.Mesh(geo, [faceMat, sideMat]);
  };
  // Umriss in Bildschirmkoordinaten → lokale Meter relativ zur Mitte (cx, cy) in der Tiefe dz
  const scr2 = (pts, cx, cy, dz) => pts.map(([sx, sy]) => [(sx - cx) * KX(dz), (cy - sy) * KY(dz)]);
  // Rechteck mit abgeschrägten Ecken (Breite, Höhe, Fase)
  const chamf = (w, h, c) => [[-w / 2 + c, h / 2], [w / 2 - c, h / 2], [w / 2, h / 2 - c], [w / 2, -h / 2 + c], [w / 2 - c, -h / 2], [-w / 2 + c, -h / 2], [-w / 2, -h / 2 + c], [-w / 2, h / 2 - c]];
  const housingFace = new THREE.MeshStandardMaterial({ color: 0x4a5058, metalness: 0.45, roughness: 0.55 });
  const housingEdge = new THREE.MeshStandardMaterial({ color: 0x858c95, metalness: 0.45, roughness: 0.5 });
  const dashBack = new THREE.MeshStandardMaterial({ color: 0x2e3238, metalness: 0.4, roughness: 0.62 });
  const dashMat = panelMat.clone();
  dashMat.color.setHex(0x3e444b);
  // Grundplatte: oben schmal, an den Flügeln breit bis zu den Seitenkonsolen, unten offen zum Fußraum
  const plate = extr(scr2([[0.335, 0.712], [0.4, 0.7], [0.6, 0.7], [0.665, 0.712], [0.705, 0.77], [0.712, 0.872], [0.288, 0.872], [0.295, 0.77]], 0.5, 0.79, DZ), 0.05, 0.008, dashBack, housingEdge);
  plate.position.copy(S(0.5, 0.79, DZ));
  g.add(plate);
  // Schräge Abdeckung zur Nase hin mit zwei Lüftungsgittern
  poly([[0.335, 0.708, DZ + 0.004], [0.4, 0.696, DZ + 0.004], [0.6, 0.696, DZ + 0.004], [0.665, 0.708, DZ + 0.004], [0.64, 0.664, 0.66], [0.36, 0.664, 0.66]], dashMat);
  for (const sx of [0.405, 0.595]) {
    const vent = boxAt(sx, 0.694, DZ + 0.01, 0.05, 0.012, 0.03, bezelMat);
    vent.rotateX(-0.9);
    for (let k = 0; k < 5; k++) {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.0015, 0.002), panelDark);
      slot.position.set(0, -0.005 + k * 0.0025, 0.016);
      vent.add(slot);
    }
  }

  // Drei Multifunktionsanzeigen (Canvas, live gezeichnet): links Ziel, Mitte Radar-Globus, rechts Systeme
  const screens = [];
  const lampDim = new THREE.MeshStandardMaterial({ color: 0x2a0c08, emissive: 0xa01a10, emissiveIntensity: 0.9 });
  const tealGlow = new THREE.MeshBasicMaterial({ color: 0x2fa8b4, toneMapped: false });
  const darkKey = new THREE.MeshStandardMaterial({ color: 0x3a3f46, metalness: 0.5, roughness: 0.5 });
  const addGlass = (grp, x, y, w, h, cw, chh) => {
    add(grp, softBox(w + 0.012, h + 0.012, 0.008, 0.003), bezelMat, x, y, 0);
    const cv = document.createElement('canvas');
    cv.width = cw;
    cv.height = chh;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    add(grp, new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), x, y, 0.0045);
    screens.push({ cv, ctx: cv.getContext('2d'), tex });
  };
  // Seitliche Gehäuse (zur Mitte gedreht): Lampenspalte außen, Tastenreihe unten
  const sideHousing = (s) => {
    const u = unit(s < 0 ? 0.3905 : 0.6095, 0.7885, 0.585, 0, -s * 0.12);
    u.add(extr(chamf(0.133, 0.121, 0.012), 0.035, 0.006, housingFace, housingEdge));
    return { u, gx: -s * 0.0047 };
  };
  const sh = [sideHousing(-1), sideHousing(1)];
  // Mittelgehäuse: sechseckig, reicht tief hinunter (kleine Anzeige und Drehknöpfe unter dem Radar)
  const ctr = unit(0.5, 0.8015, 0.575);
  ctr.add(extr([[-0.082, 0.102], [0.082, 0.102], [0.0945, 0.089], [0.0945, -0.059], [0.0647, -0.102], [-0.0647, -0.102], [-0.0945, -0.059], [-0.0945, 0.089]], 0.04, 0.007, housingFace, housingEdge));
  addGlass(sh[0].u, sh[0].gx, 0.0062, 0.113, 0.0855, 256, 192);
  addGlass(ctr, 0.0005, -0.002, 0.143, 0.116, 256, 208);
  addGlass(sh[1].u, sh[1].gx, 0.0062, 0.113, 0.0855, 256, 192);
  for (const [i, s] of [[0, -1], [1, 1]]) {
    const { u } = sh[i];
    // Lampen außen: links grün/rot, rechts grün
    const cols = s < 0 ? [2, 2, 2, 0, 0, 0] : [2, 2, 2];
    cols.forEach((c, k) => add(u, softBox(0.009, 0.0065, 0.005, 0.0015), lampMats[c], s * 0.06, 0.032 - k * 0.0092, 0.001));
    for (let k = 0; k < 5; k++) add(u, softBox(0.012, 0.009, 0.006, 0.002), darkKey, -s * (0.029 - k * 0.0172), -0.0454, 0.001);
    add(u, cylZ(0.004, 0.004, 0.005, 10), darkKey, s * 0.048, -0.0454, 0.001);
  }
  // Mittelgehäuse: Lampenleiste oben (rot an den Enden), Tastenspalten links/rechts, kleine Anzeige unten
  add(ctr, softBox(0.14, 0.014, 0.006, 0.002), bezelMat, 0, 0.0854, 0.0);
  [0, 6, 7, 7, 7, 6, 0].forEach((c, k) => add(ctr, softBox(0.012, 0.008, 0.004, 0.0015), c === 0 ? lampMats[0] : c === 6 ? lampDim : darkKey, -0.066 + k * 0.022, 0.0854, 0.003));
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) add(ctr, softBox(0.011, 0.011, 0.006, 0.002), darkKey, s * 0.0815, 0.036 - k * 0.015, 0.001);
  add(ctr, softBox(0.064, 0.026, 0.008, 0.003), bezelMat, 0, -0.083, 0);
  add(ctr, new THREE.PlaneGeometry(0.052, 0.012), tealGlow, 0, -0.083, 0.0045);
  for (const s of [-1, 1]) {
    add(ctr, cylZ(0.011, 0.012, 0.004, 16), plateMat, s * 0.051, -0.083, 0.001);
    add(ctr, cylZ(0.0075, 0.0085, 0.012, 16), knobMat, s * 0.051, -0.083, 0.005);
  }
  // Mittelsockel unter dem Mittelgehäuse (zwischen den Knien)
  const ped = boxAt(0.5, 1.02, 0.52, 0.1, 0.14, 0.04, panelMat);
  // Mittelsockel: Reihen beleuchteter Tasten und Kippschalter
  ['red', 'yellow', 'red', 'red'].forEach((col, k) => button(ped, -0.024 + k * 0.016, 0.055, 0.021, col, 0.011, 0.016));
  ['grey', 'blue', 'grey', 'green'].forEach((col, k) => button(ped, -0.024 + k * 0.016, 0.028, 0.021, col, 0.011, 0.012));
  for (let k = 0; k < 4; k++) {
    add(ped, cylZ(0.004, 0.004, 0.004, 10), boltMat, -0.024 + k * 0.016, 0.002, 0.021);
    add(ped, new THREE.CylinderGeometry(0.0013, 0.0018, 0.014, 6), boltMat, -0.024 + k * 0.016, 0.007, 0.026).rotation.x = -0.6;
  }
  add(ped, softBox(0.06, 0.03, 0.006, 0.002), housingMat, 0, -0.035, 0.021);

  // Linker Flügel: rote Digitalanzeige, kleines Rundinstrument, rote Taste
  const ampTex = makeCanvas(128, 40, (c, w, h) => {
    c.fillStyle = '#140604';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ff5a20';
    c.font = 'bold 26px monospace';
    c.fillText('1:0 8.80', 6, 30);
  });
  const lw = unit(0.322, 0.817, DZ - 0.04, 0, 0.35);
  add(lw, softBox(0.07, 0.026, 0.02, 0.004), housingMat, 0, 0, -0.008);
  add(lw, new THREE.PlaneGeometry(0.056, 0.016), new THREE.MeshBasicMaterial({ map: ampTex, toneMapped: false }), 0, 0, 0.0025);
  const lw2 = unit(0.328, 0.772, DZ - 0.03, 0, 0.35);
  add(lw2, softBox(0.05, 0.04, 0.014, 0.005), housingMat, 0, 0, -0.006);
  add(lw2, cylZ(0.013, 0.014, 0.006, 20), frameDark, 0.006, 0, 0.002);
  add(lw2, new THREE.CircleGeometry(0.011, 20), new THREE.MeshStandardMaterial({ color: 0x101010, emissive: 0xffffff, emissiveIntensity: 0.5, emissiveMap: gaugeTexture() }), 0.006, 0, 0.0055);
  add(lw2, cylZ(0.004, 0.004, 0.006, 12), capMats.red, -0.016, -0.01, 0.002);
  // Rechter Flügel: grüne Lampenreihe und Kippschalter
  const rw = unit(0.678, 0.78, DZ - 0.04, 0, -0.35);
  add(rw, softBox(0.03, 0.07, 0.016, 0.004), housingMat, 0, 0, -0.007);
  for (let k = 0; k < 4; k++) add(rw, softBox(0.01, 0.008, 0.006, 0.002), k < 3 ? capMats.green : capMats.orange, -0.006, 0.024 - k * 0.014, 0.002);
  for (let k = 0; k < 3; k++) {
    add(rw, cylZ(0.003, 0.003, 0.004, 10), boltMat, 0.008, 0.02 - k * 0.018, 0.002);
    const tog = add(rw, new THREE.CylinderGeometry(0.0012, 0.0016, 0.012, 6), boltMat, 0.008, 0.02 - k * 0.018 + 0.004, 0.006);
    tog.rotation.x = -0.7;
  }

  // ---------- Seitenkonsolen (wuchtige Gehäuse mit Tastenfeldern, Drehknöpfen, Instrument und Lüftung) ----------
  for (const s of [-1, 1]) {
    const X = (x) => (s < 0 ? x : 1 - x);
    // Konsolenoberfläche (schräge Ablage bis zur Bordwand)
    poly([[X(0.297), 0.765, DZ - 0.02], [X(0.29), 0.872, DZ - 0.03], [X(0.2), 0.98, 0.42], [X(0.05), 1.05, 0.3], [X(0.0), 0.9, 0.32], [X(0.12), 0.78, 0.46]], panelMat);
    // Hauptgehäuse: dicker Block mit erhabener Tastenplatte
    const cu = unit(X(s < 0 ? 0.236 : 0.24), 0.895, 0.43, -0.55, -s * 0.28);
    add(cu, softBox(0.2, 0.13, 0.07, 0.01), consoleBody, s * 0.012, 0, -0.035);
    add(cu, softBox(0.205, 0.012, 0.075, 0.005), frameBevel, s * 0.012, 0.068, -0.033);
    add(cu, softBox(0.125, 0.09, 0.01, 0.004), plateMat, 0, -0.003, 0.002);
    bolts(cu, 0.11, 0.075, 0.0075);
    // Tastenanordnung wie in der Vorlage (links: grün/rot/orange/gelb, rechts: grün/rot/gelb/gelb)
    const keys = s < 0
      ? [[-0.008, 0.012, 'green'], [0.022, 0.026, 'red'], [0.032, -0.004, 'orange'], [0.004, -0.02, 'yellow']]
      : [[0.008, 0.026, 'green'], [-0.026, 0.006, 'red'], [0.03, 0.008, 'yellow'], [0.002, -0.012, 'yellow']];
    for (const [x, y, col] of keys) button(cu, x, y, 0.008, col, 0.021, 0.018);
    knob(cu, s < 0 ? -0.04 : 0.034, s < 0 ? -0.006 : -0.026, 0.007, 0.011, s * 0.8);
    // Beschriftungsstreifen
    for (let k = 0; k < 2; k++) add(cu, new THREE.PlaneGeometry(0.03, 0.002), whiteMat, s < 0 ? -0.004 : 0.034, -0.036 + k * 0.004, 0.0075);

    // Lüftungskasten an der Bordwand mit gerippter Leitung nach unten
    const vb = unit(X(0.16), 0.875, 0.34, 0, s * 0.7);
    add(vb, softBox(0.04, 0.044, 0.035, 0.005), frameBevel, 0, 0, -0.012);
    add(vb, softBox(0.028, 0.03, 0.01, 0.002), frameGroove, 0, 0, 0.004);
    for (let k = 0; k < 5; k++) add(vb, new THREE.BoxGeometry(0.0022, 0.026, 0.008), frameBevel, -0.0112 + k * 0.0056, 0, 0.006);
    hose([[X(0.155), 0.9, 0.33], [X(0.12), 0.94, 0.33], [X(0.06), 0.98, 0.32], [X(-0.02), 1.02, 0.3]], 0, 0, 0.011);
  }
  // Links unten: Rundinstrument in eigener verschraubter Platte (Zeiger folgt dem Tempo)
  const gU = unit(0.183, 0.962, 0.37, -0.45, 0.3);
  add(gU, softBox(0.085, 0.075, 0.04, 0.008), consoleBody, 0, 0, -0.02);
  add(gU, softBox(0.072, 0.062, 0.008, 0.003), plateMat, 0, 0, 0.001);
  bolts(gU, 0.06, 0.05, 0.0055);
  const gauge = new THREE.Group();
  gauge.position.set(0, 0, 0.004);
  gU.add(gauge);
  const gBez = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.028, 0.008, 24), frameDark);
  gBez.rotation.x = Math.PI / 2;
  gauge.add(gBez);
  const gFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.022, 24),
    new THREE.MeshStandardMaterial({ color: 0x101010, emissive: 0xffffff, emissiveIntensity: 0.8, emissiveMap: gaugeTexture() })
  );
  gFace.position.z = 0.0045;
  gauge.add(gFace);
  const needle = new THREE.Mesh(new THREE.BoxGeometry(0.002, 0.019, 0.001), lampMats[1]);
  needle.geometry.translate(0, 0.008, 0);
  needle.position.z = 0.005;
  gauge.add(needle);
  // Rechts unten: zweites Schaltfeld mit Drehknopf und kleinen Tasten
  const r2 = unit(0.812, 0.955, 0.38, -0.5, -0.3);
  add(r2, softBox(0.1, 0.075, 0.045, 0.008), consoleBody, 0, 0, -0.022);
  add(r2, softBox(0.088, 0.062, 0.008, 0.003), plateMat, 0, 0, 0.001);
  bolts(r2, 0.078, 0.052, 0.0055);
  knob(r2, -0.02, 0.008, 0.005, 0.01, -0.5);
  const smallKeys = ['orange', 'grey', 'yellow', 'grey', 'orange', 'grey'];
  for (let k = 0; k < 6; k++) button(r2, 0.006 + (k % 3) * 0.014, 0.012 - Math.floor(k / 3) * 0.014 - (k % 3) * 0.004, 0.004, smallKeys[k], 0.009, 0.007);

  // ---------- Schubhebel (links) und Steuerknüppel (rechts) mit Händen ----------
  // Handschuhe dunkel graubraun/oliv, Knöchelplatten fast schwarz; leichte Eigenhelligkeit, damit sie im Schatten nicht absaufen
  const cloth = (col, glow, rough = 0.85, metal = 0.05) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: glow, metalness: metal, roughness: rough });
  const handMats = {
    glove: cloth(0x4a4538, 0.12),
    gloveLight: cloth(0x5a5240, 0.12),
    guard: cloth(0x1b1b1c, 0.15, 0.45, 0.35),
    skin: cloth(0xb88a6c, 0.12, 0.7, 0),
    sleeve: cloth(0x534e3c, 0.12, 0.95, 0.02),
    cuff: cloth(0x29271f, 0.15, 0.7, 0.15),
  };
  const RH_ROT = -0.2, LH_ROT = -0.8; // Drehung der Hände um die Griffachse
  const HS = 1.35; // Handgröße (Hände und Griffe wirken so groß wie in der Vorlage)
  const GR = 0.019; // Griffradius (Vorlage: schlanke Griffe, ~4 cm)
  const throttle = new THREE.Group();
  throttle.position.copy(S(0.31, 0.97, 0.46));
  g.add(throttle);
  add(throttle, softBox(0.075, 0.04, 0.15, 0.008), housingMat, 0, -0.01, 0);
  add(throttle, new THREE.BoxGeometry(0.014, 0.004, 0.12), panelDark, 0, 0.011, 0);
  const lever = new THREE.Group();
  throttle.add(lever);
  add(lever, new THREE.CylinderGeometry(0.008, 0.011, 0.07, 8), frameMat, 0, 0.035, 0);
  // Griff schräg nach innen, oben und zum Piloten (Knaufende mit rotem Deckel rechts neben den Fingern, wie in der Vorlage)
  const tGrip = new THREE.Group();
  tGrip.position.set(0.012, 0.075, 0);
  tGrip.rotation.set(0, -0.6, -Math.PI / 2 + 0.5);
  lever.add(tGrip);
  add(tGrip, new THREE.CylinderGeometry(GR * 0.95, GR, 0.12, 14), handMats.guard, 0, 0.0, 0);
  add(tGrip, new THREE.CylinderGeometry(GR * 0.9, GR * 0.94, 0.022, 18), knobMat, 0, 0.068, 0);
  add(tGrip, new THREE.CylinderGeometry(GR * 0.68, GR * 0.88, 0.005, 18), frameDark, 0, 0.081, 0);
  add(tGrip, new THREE.CylinderGeometry(GR * 0.4, GR * 0.4, 0.007, 16), capMats.red, 0, 0.083, 0);
  // Linke Hand = gespiegelte rechte Hand, um die Griffachse gedreht: Knöchel oben links, Handrücken zum Piloten, Fingerkuppen unten rechts
  const lhWrap = new THREE.Group();
  lhWrap.scale.set(-HS, HS, HS);
  lhWrap.position.y = 0.02;
  tGrip.add(lhWrap);
  const lhRot = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), LH_ROT);
  const armL = new THREE.Vector3(-0.6, -0.7, 0.8).normalize().applyQuaternion(tGrip.quaternion.clone().invert());
  armL.x = -armL.x;
  armL.applyQuaternion(lhRot.clone().invert());
  // Daumen eingeschlagen über Zeige- und Mittelfinger (in der Vorlage verdeckt)
  const lThumb = [[0.024, 0.004, 0.034], [0.01, 0.012, 0.034], [-0.006, 0.016, 0.03], [-0.016, 0.017, 0.021]];
  const lh = hand(handMats, GR / HS, armL, null, { thumb: lThumb.map((v) => new THREE.Vector3(...v)), thumbSkin: 0.55 });
  lh.quaternion.copy(lhRot);
  lhWrap.add(lh);

  const stick = new THREE.Group();
  stick.position.copy(S(0.663, 1.12, 0.44));
  g.add(stick);
  add(stick, softBox(0.09, 0.03, 0.09, 0.008), housingMat, 0, -0.012, 0);
  add(stick, new THREE.CylinderGeometry(0.024, 0.042, 0.04, 12), knobMat, 0, 0.012, 0);
  const sGrp = new THREE.Group();
  stick.add(sGrp);
  add(sGrp, new THREE.CylinderGeometry(0.009, 0.011, 0.08, 8), frameMat, 0, 0.05, 0);
  add(sGrp, new THREE.CapsuleGeometry(GR, 0.085, 4, 14), handMats.guard, 0, 0.13, 0);
  // Knüppelkopf: nach vorn geneigt, Tasten zum Piloten (rote Taste, Coolie-Hat, gerippte Daumentaste)
  const head = new THREE.Group();
  head.position.set(0, 0.195, -0.004);
  head.rotation.x = 0.25;
  head.scale.setScalar(1.15);
  sGrp.add(head);
  add(head, softBox(0.046, 0.05, 0.044, 0.014), handMats.guard, 0, 0, 0);
  add(head, softBox(0.05, 0.016, 0.03, 0.006), knobMat, 0, -0.026, 0.004);
  const btnUp = (x, y, geo, mat) => {
    const b = add(head, geo, mat, x, 0.025 + y, 0.008 - y * 0.3);
    b.rotation.x = 0.3;
    return b;
  };
  btnUp(-0.011, 0, new THREE.CylinderGeometry(0.0065, 0.0065, 0.006, 14), capMats.red);
  btnUp(0.011, 0.001, new THREE.CylinderGeometry(0.0075, 0.0085, 0.006, 14), boltMat);
  btnUp(0.011, 0.005, new THREE.SphereGeometry(0.005, 10, 6), frameMat);
  for (const [x, y, k] of [[-0.011, -0.012, 0], [0.011, -0.014, 1]]) {
    const b = add(head, cylZ(0.0065, 0.0065, 0.006, 14), k ? frameDark : knobMat, x, y, 0.023);
    if (k) for (let r = 0; r < 3; r++) add(head, new THREE.BoxGeometry(0.009, 0.0012, 0.002), boltMat, x, y - 0.003 + r * 0.003, 0.0265);
    void b;
  }
  add(sGrp, softBox(0.012, 0.022, 0.012, 0.004), capMats.red, 0, 0.17, -GR - 0.004);
  // Handrücken zum Piloten gedreht, Knöchel rechts am Griff (wie in der Vorlage)
  const rhRot = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), RH_ROT);
  const rhInv = rhRot.clone().invert();
  // Handgelenk hinten rechts unten: Handrücken zeigt zum Piloten, Unterarm kommt von rechts unten
  const rThumb = [[0.024, 0.02, 0.034], [0.006, 0.032, 0.032], [-0.013, 0.037, 0.025], [-0.024, 0.039, 0.012]].map((v) => new THREE.Vector3(...v));
  const rh = hand(handMats, GR / HS, new THREE.Vector3(0.55, -1, 0.5).normalize().applyQuaternion(rhInv), null, { thumb: rThumb, thumbSkin: 0.45 });
  rh.position.y = 0.12;
  rh.scale.setScalar(HS);
  rh.quaternion.copy(rhRot);
  sGrp.add(rh);

  // Oberschenkel und Knie des Piloten (unten in der Mitte, Fliegerhose khaki-oliv): runde Kniekappen mit Polster,
  // dahinter im dunklen Fußraum die Stiefelspitzen (wie in der Vorlage)
  const trousers = cloth(0x666046, 0.1, 0.95, 0);
  const trousersDark = cloth(0x423e2f, 0.1, 0.95, 0);
  const trousersLight = cloth(0x857b5c, 0.1, 0.9, 0);
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x2e2922, metalness: 0.15, roughness: 0.55 });
  const egg = (mat, pos, rx, ry, rz) => {
    const m = new THREE.Mesh(HAND_SPHERE, mat);
    m.position.copy(pos);
    m.scale.set(rx, ry, rz);
    g.add(m);
    return m;
  };
  for (const sx of [0.41, 0.598]) {
    const s = sx < 0.5 ? -1 : 1;
    const knee = S(sx, 0.985, 0.56);
    const hip = new THREE.Vector3(knee.x * 1.2, knee.y - 0.1, EYE.z + 0.15);
    const dir = new THREE.Vector3().subVectors(knee, hip);
    const len = dir.length();
    dir.normalize();
    const qT = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, len, 6, 18), trousers);
    thigh.quaternion.copy(qT);
    thigh.position.copy(hip).addScaledVector(dir, len * 0.5);
    g.add(thigh);
    // Kniekappe etwas kräftiger als der Oberschenkel
    egg(trousers, knee, 0.066, 0.064, 0.066).quaternion.copy(qT);
    // Kniepolster (dunkler, zum Piloten gewandt) mit hellem Rand
    const top = knee.clone().add(new THREE.Vector3(0, 0.05, 0)).addScaledVector(dir, -0.03);
    const rim = egg(trousersLight, top.clone().addScaledVector(dir, 0.003), 0.048, 0.042, 0.011);
    rim.lookAt(EYE);
    rim.rotateZ(s * 0.3);
    const pad = egg(trousersDark, top, 0.044, 0.038, 0.013);
    pad.lookAt(EYE);
    pad.rotateZ(s * 0.3);
    // Falten der Fliegerhose am Oberschenkel
    for (let k = 0; k < 2; k++) {
      const fold = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.006, 6, 18, Math.PI), trousersDark);
      fold.quaternion.copy(qT);
      fold.rotateX(Math.PI / 2);
      fold.position.copy(knee).addScaledVector(dir, -0.11 - k * 0.07);
      g.add(fold);
    }
    // Stiefelspitze im dunklen Fußraum unter dem Armaturenbrett (Unterschenkel verdeckt das Knie)
    const bootPos = S(sx - s * 0.02, 0.9, 0.64);
    const boot = egg(bootMat, bootPos.clone().add(new THREE.Vector3(0, 0.01, -0.02)), 0.042, 0.03, 0.07);
    void boot;
    egg(bootMat, bootPos.clone().add(new THREE.Vector3(0, 0.035, 0.01)), 0.045, 0.04, 0.045);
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
    clear(ctx, 256, 192, 'ZIEL');
    scope(ctx, 128, 96, 64);
    _q.copy(p.quat).invert();
    const t = p.target;
    if (t && t.alive) {
      _r.copy(t.getWorldPos(_r2)).sub(p.pos);
      const d = _r.length();
      _r.applyQuaternion(_q).normalize();
      // Winkelablage (vorn = Mitte, hinten = Rand)
      const ang = Math.acos(THREE.MathUtils.clamp(-_r.z, -1, 1)) / Math.PI;
      const l = Math.hypot(_r.x, _r.y) || 1;
      const x = 128 + (_r.x / l) * ang * 64, y = 96 - (_r.y / l) * ang * 64;
      ctx.strokeStyle = '#ff5040';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 7, y - 7, 14, 14);
      ctx.lineWidth = 1;
      ctx.fillStyle = '#ff8060';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(t.name.slice(0, 26), 9, 182);
      ctx.fillText(Math.round(d) + ' m', 190, 17);
      ctx.strokeStyle = '#7f3f30';
      ctx.strokeRect(150.5, 174.5, 96, 7);
      ctx.fillStyle = '#ff6040';
      ctx.fillRect(152, 176, 93 * Math.max(0, t.hp / t.maxHp), 4);
    } else {
      ctx.fillStyle = CYD;
      ctx.font = 'bold 12px monospace';
      ctx.fillText('KEIN ZIEL', 9, 182);
    }
    screens[0].tex.needsUpdate = true;

    // Mitte: Radar-Globus
    ctx = screens[1].ctx;
    clear(ctx, 256, 208, 'RADAR');
    const cx = 128, cy = 106, R = 74, range = 4500;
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
    ctx.fillText('TEMPO ' + Math.round(p.speed) + ' m/s', 9, 200);
    screens[1].tex.needsUpdate = true;

    // Rechts: Systeme und Waffen
    ctx = screens[2].ctx;
    clear(ctx, 256, 192, 'SYSTEME');
    bar2(ctx, 10, 38, 236, 'SCHILD', p.shield / 100, '#4ab0ff');
    bar2(ctx, 10, 68, 236, 'RUMPF', p.hull / 100, p.hull < 30 ? '#ff4030' : '#5ae08a');
    bar2(ctx, 10, 98, 236, 'BOOST', p.boost / 100, '#ffc040');
    bar2(ctx, 10, 128, 236, 'SCHUB', p.throttle, '#7fe8c0');
    ctx.strokeStyle = '#6aff9a';
    ctx.strokeRect(10 + 236 * 0.35, 127, 236 * 0.3, 12);
    ctx.font = 'bold 12px monospace';
    ctx.fillStyle = p.overheated ? '#ff5040' : CY;
    ctx.fillText(p.overheated ? 'LASER ÜBERHITZT' : 'LASER ' + Math.round(p.heat) + '°', 10, 164);
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = i < p.missiles ? '#ffb040' : '#1f3a40';
      ctx.fillRect(130 + i * 11, 154, 8, 12);
    }
    const sq = game.wingmen.filter((w) => w.alive).length;
    ctx.fillStyle = '#7fffb0';
    ctx.fillText('STAFFEL ' + sq + '/4', 10, 184);
    screens[2].tex.needsUpdate = true;

    // Hebel folgen der Eingabe: Schub nach vorn = mehr Schub; Knüppel ziehen = Nase hoch, nach links = Rollen/Gieren links
    lever.rotation.x = 0.2 - p.throttle * 0.5;
    const inp = p.input || { pitch: 0, roll: 0, yaw: 0 };
    sGrp.rotation.x = THREE.MathUtils.clamp(inp.pitch, -1, 1) * 0.25;
    sGrp.rotation.z = THREE.MathUtils.clamp(inp.roll + inp.yaw * 0.5, -1, 1) * 0.25;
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

// Quader mit abgerundeten Kanten (Radius r); die Kantennormalen werden geglättet. Ist r größer als die halbe Kante, entsteht ein Polster.
function softBox(w, h, d, r, seg = 4) {
  const geo = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const p = geo.attributes.position, n = geo.attributes.normal;
  const hx = Math.max(0, w / 2 - r), hy = Math.max(0, h / 2 - r), hz = Math.max(0, d / 2 - r);
  const v = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    c.set(THREE.MathUtils.clamp(v.x, -hx, hx), THREE.MathUtils.clamp(v.y, -hy, hy), THREE.MathUtils.clamp(v.z, -hz, hz));
    v.sub(c);
    if (v.lengthSq() < 1e-14) continue;
    v.normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    p.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r);
  }
  return geo;
}

// Behandschuhte rechte Hand (Maße in Metern) um einen senkrechten Griff (Achse Y durch den Ursprung, Radius R):
// Handrücken außen rechts, Finger einzeln aus drei Gliedern um die Vorderseite, offene Fingerkuppen, Knöchelpolster,
// Daumen hinten herum, Stulpe und Unterarm entlang armDir (lokal). wristDir (optional, lokal) legt die Richtung Knöchel→Handgelenk fest.
// Alle Formen sind gerundet (Ellipsoide und Kapseln, maßvolle Segmentzahl); zum Schluss werden die Teile je Material
// zu einem Netz zusammengefasst (wenige Draw-Calls). Die linke Hand entsteht durch Spiegeln (scale.x = −1).
const HAND_SPHERE = new THREE.SphereGeometry(1, 16, 12);
function hand(m, R, armDir, wristDir = null, opt = {}) {
  const h = new THREE.Group();
  const up = new THREE.Vector3(0, 1, 0);
  const tmp = new THREE.Vector3();
  // Glied als Kapsel zwischen zwei Gelenkpunkten
  const limb = (a, b, r, mat) => {
    tmp.subVectors(b, a);
    const len = tmp.length();
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 12), mat);
    mesh.quaternion.setFromUnitVectors(up, tmp.normalize());
    mesh.position.addVectors(a, b).multiplyScalar(0.5);
    h.add(mesh);
    return mesh;
  };
  // Ellipsoid mit Halbachsen (rx, ry, rz) entlang der Achsen xAxis, yAxis (orthogonalisiert) und deren Kreuzprodukt
  const ell = (pos, rx, ry, rz, xAxis, yAxis, mat) => {
    const mesh = new THREE.Mesh(HAND_SPHERE, mat);
    const x = xAxis.clone().normalize();
    const z = new THREE.Vector3().crossVectors(x, yAxis).normalize();
    const y = new THREE.Vector3().crossVectors(z, x);
    mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    mesh.scale.set(rx, ry, rz);
    mesh.position.copy(pos);
    h.add(mesh);
    return mesh;
  };
  const P = (a, rad, y) => new THREE.Vector3(rad * Math.cos(a), y, rad * Math.sin(a));
  const radial = (a) => new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
  const tangent = (a) => new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
  // Finger: Zeige-, Mittel-, Ring-, kleiner Finger (Höhe am Griff, Dicke, Gliedlängen)
  const fingers = opt.fingers || [
    [0.025, 0.0078, [0.035, 0.022, 0.017]],
    [0.0085, 0.0082, [0.038, 0.024, 0.018]],
    [-0.0085, 0.0078, [0.036, 0.023, 0.017]],
    [-0.0245, 0.007, [0.029, 0.018, 0.015]],
  ];
  const ak = opt.ak ?? -0.25, rk = R + 0.016; // Knöchellinie vorn rechts am Griff
  fingers.forEach(([y, r, L], fi) => {
    const rc = R + r * 0.75; // Glieder liegen am Griff an, Finger umschließen ihn weit
    const a0 = ak + (fi - 1.5) * (opt.fan ?? 0.04); // Knöchellinie leicht schräg
    const pts = [P(a0, rk, y)];
    let a = a0;
    for (const l of L) {
      a -= 2 * Math.asin(Math.min(0.98, l / (2 * rc)));
      pts.push(P(a, rc, y - 0.0012 * pts.length));
    }
    limb(pts[0], pts[1], r, m.glove);
    limb(pts[1], pts[2], r * 0.94, m.glove);
    // offene Fingerkuppe (Haut) mit Saum des Handschuhs
    limb(pts[2].clone().lerp(pts[3], 0.15), pts[3], r * 0.84, m.skin);
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.0, r * 1.0, 0.004, 12), m.gloveLight);
    hem.quaternion.setFromUnitVectors(up, tmp.subVectors(pts[3], pts[2]).normalize());
    hem.position.copy(pts[2]).lerp(pts[3], 0.1);
    h.add(hem);
    // gerundetes Knöchelpolster über dem Grundgelenk
    ell(P(a0, rk + 0.0065, y), 0.0095, 0.0078, 0.005, tangent(a0), up, m.guard);
  });
  // Knöchelband unter den Polstern (durchgehender gepolsterter Steg)
  ell(P(ak, rk + 0.002, 0.0005), 0.0095, 0.037, 0.0062, tangent(ak), up, m.guard);
  // Handrücken/Mittelhand: gewölbtes Polster von der Knöchellinie zum Handgelenk
  const K = P(ak, rk - 0.006, 0.0);
  const W = wristDir ? K.clone().addScaledVector(wristDir.clone().normalize(), 0.086) : new THREE.Vector3(0.042, -0.026, 0.078);
  const dirKW = new THREE.Vector3().subVectors(W, K).normalize();
  const out = radial(ak).addScaledVector(dirKW, -radial(ak).dot(dirKW)).normalize(); // nach außen (Handrücken)
  const side = new THREE.Vector3().crossVectors(dirKW, out).normalize(); // quer über den Handrücken
  // Mittelhand: Breite quer, Länge Richtung Handgelenk, flach nach außen
  const backC = K.clone().addScaledVector(dirKW, 0.036).addScaledVector(out, -0.003);
  const back = ell(backC, 0.04, 0.04, 0.017, dirKW, side, m.glove);
  void back;
  // helleres Polster auf dem Handrücken (Vorlage: abgesetzte Platte mit Naht)
  ell(backC.clone().addScaledVector(out, 0.0125).addScaledVector(dirKW, 0.004), 0.026, 0.026, 0.0065, dirKW, side, m.gloveLight);
  // Handfläche zum Griff hin (füllt die Lücke zwischen Handrücken und Griff)
  ell(backC.clone().addScaledVector(out, -0.017), 0.036, 0.036, 0.013, dirKW, side, m.glove);
  // Daumen: oberhalb des Zeigefingers hinten um den Griff herum, offene Kuppe; Daumenballen zum Handgelenk
  const T = opt.thumb || [new THREE.Vector3(0.024, 0.02, 0.034), new THREE.Vector3(0.006, 0.038, 0.031), new THREE.Vector3(-0.014, 0.047, 0.024), new THREE.Vector3(-0.026, 0.051, 0.01)];
  const thC = T[0].clone().lerp(W, 0.45);
  ell(thC, 0.03, 0.017, 0.015, new THREE.Vector3().subVectors(W, T[0]), up, m.glove);
  limb(T[0], T[1], 0.0102, m.glove);
  limb(T[1], T[2], 0.0092, m.glove);
  limb(T[2].clone().lerp(T[3], opt.thumbSkin ?? 0.3), T[3], 0.0082, m.skin);
  // Stulpe mit Klettriemen und Unterarm (Ärmel der Fliegerkombi); Gelenkkugel glättet den Übergang
  const d = armDir.clone().normalize();
  ell(W.clone().addScaledVector(dirKW, -0.006), 0.032, 0.03, 0.03, dirKW, side, m.glove);
  const cyl = (r1, r2, len, mat, at) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, len, 16, 1, true), mat);
    mesh.quaternion.setFromUnitVectors(up, d);
    mesh.position.copy(W).addScaledVector(d, at);
    h.add(mesh);
    return mesh;
  };
  cyl(0.03, 0.033, 0.055, m.glove, 0.008);
  cyl(0.0345, 0.0345, 0.016, m.cuff, 0.022);
  cyl(0.037, 0.046, 0.3, m.sleeve, 0.185);
  for (let k = 0; k < 3; k++) cyl(0.04 + k * 0.002, 0.041 + k * 0.002, 0.01, m.sleeve, 0.07 + k * 0.07);
  return mergeByMaterial(h);
}

// Fasst die direkten Kind-Netze einer Gruppe je Material zu einem Netz zusammen (Transformation eingebacken)
function mergeByMaterial(grp) {
  const out = new THREE.Group();
  const byMat = new Map();
  grp.updateMatrixWorld(true);
  for (const c of grp.children) {
    if (!c.isMesh) continue;
    if (!byMat.has(c.material)) byMat.set(c.material, []);
    byMat.get(c.material).push(c);
  }
  for (const [mat, list] of byMat) {
    let nv = 0, ni = 0;
    const parts = list.map((c) => {
      const geo = c.geometry.clone().applyMatrix4(c.matrix);
      if (!geo.index) geo.setIndex([...Array(geo.attributes.position.count).keys()]);
      nv += geo.attributes.position.count;
      ni += geo.index.count;
      return geo;
    });
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), idx = new Uint32Array(ni);
    let ov = 0, oi = 0;
    for (const geo of parts) {
      pos.set(geo.attributes.position.array, ov * 3);
      nor.set(geo.attributes.normal.array, ov * 3);
      const ia = geo.index.array;
      for (let i = 0; i < ia.length; i++) idx[oi + i] = ia[i] + ov;
      ov += geo.attributes.position.count;
      oi += ia.length;
      geo.dispose();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    out.add(new THREE.Mesh(geo, mat));
  }
  return out;
}
