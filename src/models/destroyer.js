// Feindlicher Zerstörer „Dornwächter“ (Vorlage templates/Destroyer.jpg). Lokale Achsen: Bug −Z, oben +Y.
// Keilrumpf mit Plattenmuster und umlaufendem Seitengraben, gestufte Terrassen-Aufbauten, Brückenturm auf
// schmalem Hals mit T-förmiger Brücke und zwei Schildgenerator-Kuppeln, Heck mit 3 großen und 4 kleinen
// Triebwerken, Unterseite mit Bauchkuppel und Haupthangar (Öffnung nach unten, Reaktorkern an der Decke).
// Länge ≈ 600 Einheiten (Bug z = −340, Heckspitze z = +260); das Spiel skaliert ×4.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  makeCanvas, rng, hullMaterial, glowMaterial, glowSprite, planarUV, loftGeometry, windowGridTextures,
} from '../models.js';

// ---------- Rumpfmaße ----------
const NOSE = -340; // Bugspitze
const CORNER = 200; // hintere Rumpfecken (größte Breite)
const STERN = 260; // Heckspitze in der Mitte (Heck in Draufsicht leicht pfeilförmig)
const HW = 160; // halbe Breite an den Ecken (ohne Kantenstufen)
const KEEL_Y = -36; // flacher Kiel im Hangarbereich
const KEEL_W = 46; // halbe Breite des flachen Kiels
const FLAT0 = -135, FLAT1 = 60; // z-Bereich der flachen Kielplatte (mit Hangaröffnungen)
// Haupthangar (Hohlraum, offen nach unten) und kleinere Zierluke davor
const CAV = { min: [-38, KEEL_Y, -75], max: [38, -13, 45] };
const CAV2 = { min: [-20, -33, -128], max: [20, -22, -96] };
const KINK = -80; // davor steigt die Kielplatte zum Bug hin leicht an
// Tiefe der Kielplatte (positiv) an Position z
const keelDepth = (z) => (z >= KINK ? -KEEL_Y : lerp(28, -KEEL_Y, clamp((z - FLAT0) / (KINK - FLAT0), 0, 1)));

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

// Kantenstufen in der Draufsicht (Vorlage: Umriss springt zweimal leicht nach außen)
function notchAt(z, hi = true) {
  let n = 0;
  if (z > -180 || (hi && z === -180)) n += 2.5;
  if (z > 5 || (hi && z === 5)) n += 2.5;
  return n;
}

// Querschnittsparameter an Position z
function params(z, notch = notchAt(z)) {
  const s = clamp((z - NOSE) / (CORNER - NOSE), 0, 1);
  const hw = HW * s + notch * Math.min(1, s * 4);
  const E = 8 * (0.55 + 0.45 * s); // halbe Höhe der Seitenwand (Seitengraben)
  const R = E + 32 * s; // Grat oben
  const K = E + 40 * s; // Kiel unten (V-Form)
  const ins = Math.min(16, hw * 0.12); // Breite des äußeren Randstreifens oben
  const st = 1.4 * Math.min(1, s * 3); // Stufe zur erhöhten Innenplatte
  const d = Math.min(5, hw * 0.05); // Tiefe des Seitengrabens
  const lip = E * 0.22;
  // Kielmodul (flacher Bauch für den Hangar), läuft vorne und hinten in die V-Form aus
  let t = 0;
  if (z > -200 && z < 110) t = z < FLAT0 ? (z + 200) / 65 : z > FLAT1 ? (110 - z) / 50 : 1;
  let kw = KEEL_W * t;
  let yk = Math.min(-K, lerp(-K, -keelDepth(z), t));
  const V = (x) => -K + ((K - E) * x) / Math.max(hw, 1e-6);
  let xj, yj;
  if (kw > 0.5 && yk < V(kw) - 0.05) {
    xj = Math.min(hw * 0.97, (-K - yk + 1.25 * kw) / (1.25 - (K - E) / Math.max(hw, 1e-6)));
    yj = V(xj);
  } else {
    // kein Kielmodul: die drei unteren Profilpunkte fallen auf den Kiel (stetiger Übergang)
    kw = 0;
    yk = -K;
    xj = 0;
    yj = -K;
    t = 0;
  }
  const xi = hw - ins;
  const yT = (x) => R - ((R - E) * x) / Math.max(hw, 1e-6);
  return { z, s, hw, E, R, K, ins, st, d, lip, kw, yk, xj, yj, xi, yT, V, keel: t };
}

// Oberseite/Unterseite an (x, z)
function topY(x, z, p = params(z)) {
  const ax = Math.min(Math.abs(x), p.hw);
  if (ax <= p.xi) return p.R - ((p.R - (p.yT(p.xi) + p.st)) * ax) / Math.max(p.xi, 1e-6);
  return p.yT(ax);
}
function botY(x, z, p = params(z)) {
  const ax = Math.min(Math.abs(x), p.hw);
  if (ax <= p.kw) return p.yk;
  if (ax <= p.xj) return p.kw === p.xj ? p.yk : lerp(p.yk, p.yj, (ax - p.kw) / (p.xj - p.kw));
  return p.V(ax);
}
// z der Heckkante (Pfeilform) bei |x|
const HW_END = HW + 5;
const chevZ = (x) => CORNER + (STERN - CORNER) * (1 - Math.min(1, Math.abs(x) / HW_END));

// ---------- Texturen ----------
// Deckplatten: große Platten mit Tönung, feine Unterteilung, Luken und Lüftungsgitter (keine Fenster)
let _deckTex = null;
function deckTextures() {
  if (_deckTex) return _deckTex;
  const S = 1024;
  const r = rng(41);
  const plates = [];
  for (let i = 0; i < 260; i++) {
    const w = [64, 96, 128, 128, 192, 256][Math.floor(r() * 6)];
    const h = [32, 64, 64, 96, 128][Math.floor(r() * 5)];
    plates.push([Math.floor(r() * 16) * 64, Math.floor(r() * 32) * 32, w, h, r(), r()]);
  }
  const greebles = [];
  for (let i = 0; i < 260; i++) greebles.push([Math.floor(r() * S), Math.floor(r() * S), 4 + Math.floor(r() * 18), 3 + Math.floor(r() * 9), r(), r()]);
  const lines = [];
  for (let i = 0; i < 420; i++) lines.push([Math.floor(r() * 64) * 16, Math.floor(r() * 64) * 16, r() < 0.5, 16 + Math.floor(r() * 8) * 16]);
  const draw = (bump) => (g, w, h) => {
    g.fillStyle = bump ? '#808080' : '#bfc3c8';
    g.fillRect(0, 0, w, h);
    for (const [x, y, pw, ph, a, b] of plates) {
      if (bump) {
        const v = 120 + Math.floor(a * 22);
        g.fillStyle = `rgb(${v},${v},${v})`;
      } else {
        const v = 158 + Math.floor(a * 58);
        g.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      }
      g.fillRect(x, y, pw, ph);
      g.strokeStyle = bump ? '#3c3c3c' : `rgba(44,48,56,${0.6 + b * 0.3})`;
      g.lineWidth = 2;
      g.strokeRect(x + 0.5, y + 0.5, pw, ph);
    }
    // feine Unterteilung
    g.strokeStyle = bump ? '#606060' : 'rgba(60,64,72,0.42)';
    g.lineWidth = 1;
    for (const [x, y, hor, len] of lines) {
      g.beginPath();
      g.moveTo(x + 0.5, y + 0.5);
      if (hor) g.lineTo(x + len + 0.5, y + 0.5);
      else g.lineTo(x + 0.5, y + len + 0.5);
      g.stroke();
    }
    // Hauptfugen
    g.strokeStyle = bump ? '#2e2e2e' : 'rgba(40,44,50,0.55)';
    g.lineWidth = 2;
    for (let k = 0; k <= S; k += 256) {
      g.beginPath();
      g.moveTo(k, 0);
      g.lineTo(k, S);
      g.moveTo(0, k);
      g.lineTo(S, k);
      g.stroke();
    }
    // Luken, Gitter, Aufbauten
    for (const [x, y, gw, gh, a, b] of greebles) {
      if (bump) g.fillStyle = a < 0.5 ? '#5a5a5a' : '#b4b4b4';
      else g.fillStyle = a < 0.5 ? 'rgba(84,88,96,0.85)' : 'rgba(222,225,230,0.9)';
      g.fillRect(x, y, gw, gh);
      if (b < 0.35) {
        g.fillStyle = bump ? '#404040' : 'rgba(30,32,36,0.6)';
        for (let yy = y + 1; yy < y + gh - 1; yy += 2) g.fillRect(x + 1, yy, gw - 2, 1);
      }
    }
  };
  const map = makeCanvas(S, S, draw(false));
  const bump = makeCanvas(S, S, draw(true), false);
  _deckTex = { map, bump };
  return _deckTex;
}

// Triebwerksglühen: heller Kern, Ringe, radiale Leitschaufeln
let _engTex = null;
function engineTexture() {
  if (_engTex) return _engTex;
  _engTex = makeCanvas(256, 256, (g, w) => {
    const c = w / 2;
    const gr = g.createRadialGradient(c, c, 0, c, c, c);
    gr.addColorStop(0, '#ffffff');
    gr.addColorStop(0.25, '#d8f4ff');
    gr.addColorStop(0.6, '#4fb4ff');
    gr.addColorStop(0.85, '#1a5aa8');
    gr.addColorStop(1, '#061a38');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, w);
    g.strokeStyle = 'rgba(0,10,30,0.55)';
    g.lineWidth = 3;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      g.beginPath();
      g.moveTo(c + Math.cos(a) * c * 0.32, c + Math.sin(a) * c * 0.32);
      g.lineTo(c + Math.cos(a) * c * 0.95, c + Math.sin(a) * c * 0.95);
      g.stroke();
    }
    for (const rr of [0.45, 0.7, 0.93]) {
      g.beginPath();
      g.arc(c, c, c * rr, 0, Math.PI * 2);
      g.stroke();
    }
  });
  return _engTex;
}

// ---------- Geometrie-Sammler: Dreiecke je Material, am Ende ein Mesh je Material ----------
const _e1 = new THREE.Vector3(), _e2 = new THREE.Vector3(), _nn = new THREE.Vector3();
class Buckets {
  constructor(units) {
    this.units = units;
    this.data = {};
  }
  tri(key, a, b, c, nRef) {
    const arr = this.data[key] || (this.data[key] = []);
    _e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    _e2.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
    _nn.crossVectors(_e1, _e2);
    if (_nn.lengthSq() < 1e-10) return;
    if (nRef && _nn.x * nRef[0] + _nn.y * nRef[1] + _nn.z * nRef[2] < 0) arr.push(...a, ...c, ...b);
    else arr.push(...a, ...b, ...c);
  }
  quad(key, a, b, c, d, nRef) {
    this.tri(key, a, b, c, nRef);
    this.tri(key, a, c, d, nRef);
  }
  // Quader (achsparallel)
  box(key, min, max, skip = '') {
    const [x0, y0, z0] = min, [x1, y1, z1] = max;
    if (!skip.includes('px')) this.quad(key, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0]);
    if (!skip.includes('nx')) this.quad(key, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0]);
    if (!skip.includes('py')) this.quad(key, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0]);
    if (!skip.includes('ny')) this.quad(key, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]);
    if (!skip.includes('pz')) this.quad(key, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]);
    if (!skip.includes('nz')) this.quad(key, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1]);
  }
  // Prisma mit konvexem Grundriss plan [[x,z],…] von y0 bis y1
  prism(plan, y0, y1, sideKey, topKey, botKey = null) {
    let cx = 0, cz = 0;
    for (const [x, z] of plan) { cx += x; cz += z; }
    cx /= plan.length;
    cz /= plan.length;
    const n = plan.length;
    for (let i = 0; i < n; i++) {
      const [ax, az] = plan[i], [bx, bz] = plan[(i + 1) % n];
      const nr = [(ax + bx) / 2 - cx, 0, (az + bz) / 2 - cz];
      if (sideKey) this.quad(sideKey, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], nr);
    }
    for (let i = 1; i < n - 1; i++) {
      const a = plan[0], b = plan[i], c = plan[i + 1];
      if (topKey) this.tri(topKey, [a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [0, 1, 0]);
      if (botKey) this.tri(botKey, [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [0, -1, 0]);
    }
  }
  // Fremde Geometrie (z.B. Zylinder) facettiert übernehmen
  geo(key, geometry, matrix) {
    const g = (geometry.index ? geometry.toNonIndexed() : geometry).clone();
    if (matrix) g.applyMatrix4(matrix);
    const p = g.attributes.position.array;
    const arr = this.data[key] || (this.data[key] = []);
    for (let i = 0; i < p.length; i++) arr.push(p[i]);
  }
  build(group, mats) {
    const meshes = {};
    for (const [key, arr] of Object.entries(this.data)) {
      if (!arr.length) continue;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      geo.computeVertexNormals();
      planarUV(geo, this.units[key] || 40);
      const m = new THREE.Mesh(geo, mats[key]);
      group.add(m);
      meshes[key] = m;
    }
    return meshes;
  }
}

// Fläche auf der Rumpfober-/unterseite (Zierplatten, Bänder): Gitter in x/z, um h versetzt, mit Randwänden
function surfacePatch(B, key, wallKey, fn, outline, h, nz = 6, nx = 6) {
  // outline: (t) => [x0, x1] für z = z0 + t (z1 − z0); z0, z1 in outline.z
  const { z0, z1, xr } = outline;
  const up = h >= 0 ? 1 : -1;
  const P = (x, z, off) => [x, fn(x, z) + off, z];
  for (let i = 0; i < nz; i++) {
    const za = lerp(z0, z1, i / nz), zb = lerp(z0, z1, (i + 1) / nz);
    const [a0, a1] = xr(za), [b0, b1] = xr(zb);
    // Spalten so wählen, dass x = 0 (Grat) getroffen wird
    const cols = (l, r) => {
      const xs = [];
      for (let k = 0; k <= nx; k++) xs.push(lerp(l, r, k / nx));
      if (l < 0 && r > 0) {
        xs.push(0);
        xs.sort((p, q) => p - q);
      }
      return xs;
    };
    const ca = cols(a0, a1), cb = cols(b0, b1);
    const m = Math.min(ca.length, cb.length);
    for (let k = 0; k < m - 1; k++) {
      B.quad(key, P(ca[k], za, h), P(ca[k + 1], za, h), P(cb[k + 1], zb, h), P(cb[k], zb, h), [0, up, 0]);
    }
    if (wallKey) {
      B.quad(wallKey, P(a0, za, -up * 0.6), P(b0, zb, -up * 0.6), P(b0, zb, h), P(a0, za, h), [-1, 0, 0]);
      B.quad(wallKey, P(a1, za, -up * 0.6), P(b1, zb, -up * 0.6), P(b1, zb, h), P(a1, za, h), [1, 0, 0]);
    }
  }
  if (wallKey) {
    for (const [z, nzr] of [[z0, -1], [z1, 1]]) {
      const [l, r] = xr(z);
      const xs = l < 0 && r > 0 ? [l, 0, r] : [l, r];
      for (let k = 0; k < xs.length - 1; k++) {
        B.quad(wallKey, P(xs[k], z, -up * 0.6), P(xs[k + 1], z, -up * 0.6), P(xs[k + 1], z, h), P(xs[k], z, h), [0, 0, nzr]);
      }
    }
  }
}

// Zierplatte mit dunklem Rand (in der Draufsicht klar abgesetzt wie in der Vorlage)
function outlinedPatch(B, key, fn, outline, h, nz, nx) {
  const w = 1.3;
  const big = { z0: outline.z0 - w, z1: outline.z1 + w, xr: (z) => { const [a, b] = outline.xr(z); return [a - w, b + w]; } };
  surfacePatch(B, 'dark', null, fn, big, h * 0.6, nz, nx);
  surfacePatch(B, key, 'dark', fn, outline, h, nz, nx);
}

// Schmales Band entlang einer Linie auf der Rumpffläche (Kanten der Unterseiten-Facetten)
function surfaceRibbon(B, key, fn, a, b, w, h, n = 16) {
  const dx = b[0] - a[0], dz = b[1] - a[1];
  const L = Math.hypot(dx, dz);
  const px = (-dz / L) * w * 0.5, pz = (dx / L) * w * 0.5;
  const up = h >= 0 ? 1 : -1;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const x0 = a[0] + dx * t0, z0 = a[1] + dz * t0, x1 = a[0] + dx * t1, z1 = a[1] + dz * t1;
    const P = (x, z) => [x, fn(x, z) + h, z];
    // steile Abschnitte (Flanke des Kielmoduls) auslassen
    if (Math.abs(fn(x0 + px, z0 + pz) - fn(x0 - px, z0 - pz)) > w * 0.7 || Math.abs(fn(x1, z1) - fn(x0, z0)) > L / n) continue;
    B.quad(key, P(x0 - px, z0 - pz), P(x0 + px, z0 + pz), P(x1 + px, z1 + pz), P(x1 - px, z1 - pz), [0, up, 0]);
  }
}

// ---------- Aufbau ----------
export function buildDestroyer() {
  const g = new THREE.Group();
  g.name = 'destroyer';
  const deck = deckTextures();
  const mats = {
    deck: new THREE.MeshStandardMaterial({ color: 0xe2e4e8, map: deck.map, bumpMap: deck.bump, bumpScale: 1.1, metalness: 0.35, roughness: 0.78 }),
    deckHi: new THREE.MeshStandardMaterial({ color: 0xf4f5f7, map: deck.map, bumpMap: deck.bump, bumpScale: 1.1, metalness: 0.3, roughness: 0.75 }),
    wall: hullMaterial(0xc2c6cc, 0xffe2b8, 1.1),
    trench: hullMaterial(0x5c6068, 0xffd6a4, 1.5),
    dark: hullMaterial(0x7c8088, 0xffd0a0, 0.35),
    nozzle: new THREE.MeshStandardMaterial({ color: 0x4a4f58, metalness: 0.85, roughness: 0.35, side: THREE.DoubleSide }),
    hangar: new THREE.MeshStandardMaterial({ color: 0x8c8488, map: deck.map, bumpMap: deck.bump, bumpScale: 0.8, metalness: 0.4, roughness: 0.7, emissive: 0x2a0a04, emissiveIntensity: 1 }),
    hangarDark: new THREE.MeshStandardMaterial({ color: 0x4a4448, map: deck.map, metalness: 0.6, roughness: 0.55 }),
    hangarLight: glowMaterial(0xff5a26, 0.95),
    frame: new THREE.MeshBasicMaterial({ color: 0xff3020 }),
  };
  const units = { deck: 110, deckHi: 110, wall: 34, trench: 30, dark: 40, hangar: 50, hangarDark: 40, hangarLight: 40, frame: 40 };
  const B = new Buckets(units);
  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });

  // ---------- Keilrumpf als Loft über Querschnitte ----------
  const RINGS = [
    [-340, 0], [-310, 0], [-280, 0], [-250, 0], [-235, 0], [-210, 0], [-180, 0], [-180, 2.5], [-160, 2.5], [-135, 2.5],
    [-105, 2.5], [-80, 2.5], [-75, 2.5], [-45, 2.5], [-20, 2.5], [5, 2.5], [5, 5], [30, 5], [60, 5], [85, 5], [110, 5], [140, 5],
    [170, 5], [200, 5],
  ];
  // Materialien der Profilabschnitte (rechte Hälfte, von oben Mitte nach unten Mitte)
  const SEG = ['deck', 'dark', 'deck', 'deck', 'dark', 'trench', 'dark', 'deck', 'deck', 'deck', 'flat'];
  const profile = (p) => [
    [0, p.R], [p.xi, p.yT(p.xi) + p.st], [p.xi + p.ins * 0.18, p.yT(p.xi + p.ins * 0.18)], [p.hw, p.E], [p.hw, p.E - p.lip], [p.hw - p.d, p.E - p.lip],
    [p.hw - p.d, -p.E + p.lip], [p.hw, -p.E + p.lip], [p.hw, -p.E], [p.xj, p.yj], [p.kw, p.yk], [0, p.yk],
  ];
  const fullRing = (p, zf) => {
    const r = profile(p);
    const out = [];
    for (let i = 0; i < r.length; i++) out.push({ p: [r[i][0], r[i][1], zf(r[i][0])], seg: SEG[Math.min(i, 10)] });
    for (let i = r.length - 2; i >= 1; i--) out.push({ p: [-r[i][0], r[i][1], zf(-r[i][0])], seg: SEG[i - 1] });
    return out;
  };
  const rings = RINGS.map(([z, n]) => ({ z, prm: params(z, n), pts: fullRing(params(z, n), () => z) }));
  const pEnd = params(CORNER, 5);
  rings.push({ z: STERN, prm: pEnd, chev: true, pts: fullRing(pEnd, (x) => chevZ(x)) });
  for (let i = 0; i < rings.length - 1; i++) {
    const A = rings[i], Bn = rings[i + 1];
    const n = A.pts.length;
    const flatZone = A.z >= FLAT0 && Bn.z <= FLAT1;
    for (let j = 0; j < n; j++) {
      const a = A.pts[j], a2 = A.pts[(j + 1) % n], b = Bn.pts[j], b2 = Bn.pts[(j + 1) % n];
      let key = a.seg;
      if (key === 'flat') {
        if (flatZone) continue;
        key = 'deck';
      }
      let nr;
      if (A.z === Bn.z && !Bn.chev) nr = [0, 0, -1];
      else {
        let dx = b2.p[0] - b.p[0], dy = b2.p[1] - b.p[1];
        if (Math.abs(dx) + Math.abs(dy) < 1e-6) { dx = a2.p[0] - a.p[0]; dy = a2.p[1] - a.p[1]; }
        nr = [-dy, dx, 0];
      }
      B.quad(key, a.p, a2.p, b2.p, b.p, nr);
    }
  }
  // Heckfläche (zwei Ebenen, Fächer von der Mittellinie)
  {
    const R = rings[rings.length - 1].pts;
    const c = [0, 0, STERN];
    for (let j = 0; j < R.length; j++) B.tri('dark', c, R[j].p, R[(j + 1) % R.length].p, [0, 0, 1]);
  }

  // Flache Kielplatte mit Hangaröffnung (achteckig) und kleinerer Zierluke
  const octo = (x0, x1, z0, z1, c) => [[x0 + c, z0], [x1 - c, z0], [x1, z0 + c], [x1, z1 - c], [x1 - c, z1], [x0 + c, z1], [x0, z1 - c], [x0, z0 + c]];
  const holeMain = octo(CAV.min[0], CAV.max[0], CAV.min[2], CAV.max[2], 9);
  const holeSmall = octo(CAV2.min[0], CAV2.max[0], CAV2.min[2], CAV2.max[2], 4);
  {
    // Zwei ebene Teilplatten: vorne leicht geneigt (mit Zierluke), hinten waagrecht (mit Haupthangar)
    const v2 = (a) => a.map(([x, z]) => new THREE.Vector2(x, z));
    const plate = (outer, hole) => {
      const tris = THREE.ShapeUtils.triangulateShape(v2(outer), [v2(hole)]);
      const all = [...outer, ...hole];
      for (const [i, j, k] of tris) {
        const P = (q) => [all[q][0], -keelDepth(all[q][1]), all[q][1]];
        B.tri('deck', P(i), P(j), P(k), [0, -1, 0]);
      }
    };
    plate([[-KEEL_W, FLAT0], [KEEL_W, FLAT0], [KEEL_W, KINK], [-KEEL_W, KINK]], holeSmall);
    plate([[-KEEL_W, KINK], [KEEL_W, KINK], [KEEL_W, FLAT1], [-KEEL_W, FLAT1]], holeMain);
    // Leuchtender Rahmen um beide Öffnungen
    const rim = (poly, w) => {
      for (let i = 0; i < poly.length; i++) {
        const [ax, az] = poly[i], [bx, bz] = poly[(i + 1) % poly.length];
        const L = Math.hypot(bx - ax, bz - az);
        const ox = ((bz - az) / L) * w, oz = (-(bx - ax) / L) * w; // nach außen (Uhrzeigersinn in x/z)
        const ya = -keelDepth(az) - 0.35, yb = -keelDepth(bz) - 0.35;
        B.quad('frame', [ax, ya, az], [bx, yb, bz], [bx + ox, yb, bz + oz], [ax + ox, ya, az + oz], [0, -1, 0]);
      }
    };
    rim(holeMain.slice().reverse(), -2.2);
    rim(holeSmall.slice().reverse(), -1.4);
  }

  // Schräge Kanten der Unterseiten-Facetten (Vorlage: Linien sternförmig von der Bauchkuppel)
  for (const sx of [1, -1]) {
    surfaceRibbon(B, 'dark', botY, [sx * 30, 140], [sx * 150, 196], 3, -1.1, 24);
    surfaceRibbon(B, 'dark', botY, [sx * 36, 105], [sx * 100, 10], 3, -1.1, 24);
    // Mulden mit Geschützen an der Unterseite (Vorlage: je drei Rohre)
    surfacePatch(B, 'dark', 'dark', botY, { z0: 92, z1: 124, xr: (z) => (sx > 0 ? [74 + (124 - z) * 0.2, 106 - (124 - z) * 0.2] : [-106 + (124 - z) * 0.2, -74 - (124 - z) * 0.2]) }, -0.6, 3, 4);
    for (const k of [-1, 0, 1]) {
      const x = sx * (90 + k * 8), z = 110;
      const y = botY(x, z) - 0.6;
      B.box('wall', [x - 2.2, y - 2.2, z - 3], [x + 2.2, y + 1, z + 3]);
      B.box('dark', [x - 1.2, y - 1.6, z - 9], [x - 0.4, y - 0.8, z - 3]);
      B.box('dark', [x + 0.4, y - 1.6, z - 9], [x + 1.2, y - 0.8, z - 3]);
    }
    // Wartungsplatten hinten an der Unterseite
    surfacePatch(B, 'deckHi', 'dark', botY, { z0: 150, z1: 178, xr: () => (sx > 0 ? [96, 120] : [-120, -96]) }, -0.8, 3, 3);
  }

  // Zierplatten auf der Oberseite (Vorlage: erhöhte Felder entlang des Grats und große Seitenfelder)
  outlinedPatch(B, 'deckHi', topY, { z0: -292, z1: -240, xr: (z) => [-6 - (z + 292) * 0.08, 6 + (z + 292) * 0.08] }, 0.9, 4, 4);
  outlinedPatch(B, 'deckHi', topY, { z0: -178, z1: -104, xr: () => [-24, 24] }, 0.9, 5, 6);
  for (const sx of [1, -1]) {
    outlinedPatch(B, 'deckHi', topY, {
      z0: -92, z1: 28,
      xr: (z) => {
        const hw = params(z).hw - 18;
        return sx > 0 ? [18, Math.min(86, hw)] : [-Math.min(86, hw), -18];
      },
    }, 0.9, 6, 6);
    outlinedPatch(B, 'deckHi', topY, { z0: -210, z1: -150, xr: () => (sx > 0 ? [20, 34] : [-34, -20]) }, 0.8, 3, 3);
  }

  // Trennstege im Seitengraben
  for (const sx of [1, -1]) {
    for (let z = -300; z < 196; z += 24) {
      const p = params(z);
      if (p.hw < 12) continue;
      const x0 = p.hw - p.d, x1 = p.hw - 0.4;
      const y = p.E - p.lip;
      B.box('dark', [sx > 0 ? x0 : -x1, -y, z - 0.8], [sx > 0 ? x1 : -x0, y, z + 0.8]);
    }
  }

  // ---------- Gestufte Aufbauten (Terrassen) ----------
  const backZ = (x, zMax, m) => Math.min(zMax, chevZ(x) - m);
  const terrace = (hw, y0, y1, front, zMax, m) => {
    // front: [[x, z], …] für x ≥ 0 von der Mitte nach außen (letzter Punkt bei x = hw)
    const plan = [];
    for (const [x, z] of front) plan.push([x, z]);
    for (const x of [hw, hw * 0.5, 0, -hw * 0.5, -hw]) plan.push([x, backZ(x, zMax, m)]);
    for (let i = front.length - 1; i >= 1; i--) plan.push([-front[i][0], front[i][1]]);
    // Wand bis knapp unter die Deckplatte, Deckplatte mit Überstand
    B.prism(plan, y0, y1 - 1.6, 'wall', null);
    let cx = 0, cz = 0;
    for (const [x, z] of plan) { cx += x; cz += z; }
    cx /= plan.length;
    cz /= plan.length;
    const off = plan.map(([x, z]) => {
      const dx = x - cx, dz = z - cz, L = Math.hypot(dx, dz) || 1;
      return [x + (dx / L) * 1.6, z + (dz / L) * 1.6];
    });
    B.prism(off, y1 - 1.6, y1, 'dark', 'dark');
    B.prism(plan, y1, y1 + 0.3, 'dark', 'deck');
    // Kollision: Vollbreite ab dem Frontpunkt
    const zf = front[front.length - 1][1];
    col([-hw, y0, zf], [hw, y1 - 0.2, backZ(hw, zMax, m)]);
    if (front.length > 1) {
      const zt = front[0][1];
      const x = hw * 0.4;
      const zx = lerp(zt, front[1][1], clamp(x / front[1][0], 0, 1));
      if (zf - zx > 4) col([-x, y0, zx], [x, y1 - 0.2, zf]);
    }
    return plan;
  };
  terrace(100, 6, 29, [[0, 32], [60, 40], [100, 52]], 236, 6);
  terrace(80, 10, 44, [[0, -36], [60, 14], [80, 14]], 240, 5);
  terrace(62, 14, 58, [[0, 12], [62, 24]], 238, 5);
  terrace(48, 20, 70, [[0, 40], [48, 46]], 232, 5);
  terrace(34, 30, 81, [[0, 70], [34, 74]], 222, 5);

  // Seitliche Module an den Terrassen (Vorlage: vorspringende Blöcke mit schrägen Enden)
  for (const sx of [1, -1]) {
    const pl = [[0, 60], [5, 64], [5, 160], [0, 166]].map(([x, z]) => [sx * (80 + x), z]);
    if (sx < 0) pl.reverse();
    B.prism(pl, 29, 39, 'wall', 'deck');
    const pl2 = [[0, 100], [4, 104], [4, 200], [0, 206]].map(([x, z]) => [sx * (62 + x), z]);
    if (sx < 0) pl2.reverse();
    B.prism(pl2, 44, 53, 'wall', 'deck');
  }

  // Geschützbatterien neben den Aufbauten (Draufsicht 2 × 4)
  for (const sx of [1, -1]) {
    for (const z of [78, 102, 126, 150]) {
      const x = sx * 89;
      B.box('dark', [x - 7, 29.3, z - 7], [x + 7, 30.6, z + 7]);
      B.box('trench', [x - 5.6, 30.6, z - 5], [x + 5.6, 34.6, z + 6]);
      B.box('wall', [x - 4, 34.6, z - 3.4], [x + 4, 35.8, z + 4.6]);
      for (const bx of [-2, 2]) B.box('dark', [x + bx - 0.55, 31.8, z - 13], [x + bx + 0.55, 32.9, z - 4.2]);
    }
  }

  // Kleine Aufbauten auf den Decks (Lüfter, Sensoren)
  for (const [x, z, w, d, h] of [[0, 120, 8, 14, 3], [-18, 150, 6, 10, 2.5], [18, 150, 6, 10, 2.5], [0, 30, 12, 8, 2.5], [-40, 70, 7, 7, 2], [40, 70, 7, 7, 2]]) {
    const y = (z < 60 ? 58 : z < 100 ? 70 : 81) + 0.3;
    B.box('wall', [x - w / 2, y, z - d / 2], [x + w / 2, y + h, z + d / 2]);
  }
  // Spitze des Bugs: kleiner Aufbau auf dem Grat
  B.box('wall', [-2.5, topY(0, -120) - 0.5, -130], [2.5, topY(0, -120) + 2.2, -110]);

  // Hals des Brückenturms und Rückenrampe zum Heck
  B.prism([[-11, 168], [11, 168], [13, 200], [-13, 200]], 76, 96, 'wall', null);
  col([-11, 78, 170], [11, 95, 198]);
  {
    const ramp = loftGeometry([
      { z: 196, pts: [[13, 106], [13, 76], [-13, 76], [-13, 106]] },
      { z: 259, pts: [[24, 38], [24, 28], [-24, 28], [-24, 38]] },
    ], {});
    B.geo('wall', ramp);
    col([-12, 78, 198], [12, 90, 212]);
    col([-14, 58, 212], [14, 72, 228]);
    col([-17, 44, 228], [17, 56, 244]);
  }

  // ---------- Triebwerke ----------
  const engNozzles = [], engCaps = [];
  const engGlow = new THREE.MeshBasicMaterial({ map: engineTexture(), color: 0xbfe6ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const engDisks = [];
  const engines = [];
  const engine = (x, y, r) => {
    // Gehäuse (dunkler Rahmen um das Triebwerk)
    const xi = Math.abs(x) + r + 4;
    const zFace = Math.min(chevZ(Math.max(0, Math.abs(x) - r - 4)), STERN);
    const z0 = chevZ(xi) - 8;
    B.box('dark', [x - r - 4, y - r - 4, z0], [x + r + 4, y + r + 4, zFace + 2]);
    const zn = zFace + 2;
    const L = r * 0.95;
    const cy = new THREE.CylinderGeometry(r * 1.0, r * 1.12, L, 32, 1, true);
    cy.rotateX(Math.PI / 2);
    cy.translate(x, y, zn + L / 2);
    engNozzles.push(cy);
    const ring = new THREE.TorusGeometry(r * 1.1, r * 0.08, 6, 32);
    ring.translate(x, y, zn + L);
    engNozzles.push(ring);
    const cap = new THREE.CircleGeometry(r, 32);
    cap.translate(x, y, zn + 1.5);
    engCaps.push(cap);
    const disk = new THREE.CircleGeometry(r * 0.96, 32);
    disk.translate(x, y, zn + 2);
    engDisks.push(disk);
    const sp = glowSprite(0x6cc6ff, r * 4.6);
    sp.position.set(x, y, zn + L + r * 0.4);
    g.add(sp);
    engines.push(sp);
    if (r > 10) col([x - r * 0.68, y - r * 0.68, zn - 4], [x + r * 0.68, y + r * 0.68, zn + L - 1]);
  };
  engine(0, -4, 19);
  engine(-76, -4, 19);
  engine(76, -4, 19);
  for (const sx of [-1, 1]) {
    engine(sx * 38, 12, 8);
    engine(sx * 38, -18, 8);
  }
  const fixAttrs = (list) => list.map((q) => {
    const n = q.index ? q.toNonIndexed() : q;
    for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'uv'].includes(k)) n.deleteAttribute(k);
    return n;
  });
  g.add(new THREE.Mesh(mergeGeometries(fixAttrs(engNozzles)), mats.nozzle));
  g.add(new THREE.Mesh(mergeGeometries(fixAttrs(engCaps)), new THREE.MeshBasicMaterial({ color: 0x0a1626 })));
  g.add(new THREE.Mesh(mergeGeometries(fixAttrs(engDisks)), engGlow));

  // ---------- Bauchkuppel ----------
  const domeMat = new THREE.MeshStandardMaterial({ color: 0xd4d7dc, map: deck.map, metalness: 0.45, roughness: 0.45, flatShading: true });
  const zDome = 125;
  {
    const collar = new THREE.Mesh(new THREE.SphereGeometry(36, 32, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mats.dark);
    collar.scale.set(1, 0.3, 1);
    collar.position.set(0, -40, zDome);
    g.add(collar);
    // Schürze bis in den Rumpf (kein Spalt zwischen Kuppelkragen und V-Unterseite)
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(35.5, 36, 13, 32, 1, true), mats.dark);
    skirt.position.set(0, -34.5, zDome);
    g.add(skirt);
    const inner = new THREE.Mesh(new THREE.SphereGeometry(23, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), domeMat);
    inner.scale.set(1, 0.6, 1);
    inner.position.set(0, -42, zDome);
    g.add(inner);
    col([-15, -54, zDome - 15], [15, -42, zDome + 15]);
    col([-24, -43.5, zDome - 24], [24, -37, zDome + 24]);
  }

  // ---------- Hangar (Hohlraum im Bauch, Öffnung nach unten) ----------
  const inner = (cav, light) => {
    const [x0, , z0] = cav.min, [x1, y1, z1] = cav.max;
    // Innenflächen zeigen nach innen; die Unterseite bleibt offen (Unterkante folgt der Kielplatte)
    const ya = -keelDepth(z0), yb = -keelDepth(z1);
    B.quad('hangar', [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, -1, 0]);
    B.quad('hangar', [x0, ya, z0], [x0, y1, z0], [x0, y1, z1], [x0, yb, z1], [1, 0, 0]);
    B.quad('hangar', [x1, ya, z0], [x1, y1, z0], [x1, y1, z1], [x1, yb, z1], [-1, 0, 0]);
    B.quad('hangar', [x0, ya, z0], [x1, ya, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, 1]);
    B.quad('hangar', [x0, yb, z1], [x1, yb, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, -1]);
    if (light) {
      B.box('hangarLight', [x0 + 0.2, y1 - 6, z0 + 2], [x0 + 0.7, y1 - 5, z1 - 2]);
      B.box('hangarLight', [x1 - 0.7, y1 - 6, z0 + 2], [x1 - 0.2, y1 - 5, z1 - 2]);
    }
  };
  inner(CAV, true);
  inner(CAV2, true);
  {
    const [x0, y0, z0] = CAV.min, [x1, y1, z1] = CAV.max;
    // Deckenträger quer und längs
    for (const z of [-66, -50, -34, -18, -2, 12]) B.box('hangarDark', [x0, y1 - 2.4, z - 1.4], [x1, y1, z + 1.4]);
    for (const x of [-22, 22]) B.box('hangarDark', [x - 1.4, y1 - 2.0, z0], [x + 1.4, y1, z1]);
    // Wandrippen
    for (let z = z0 + 8; z < z1 - 2; z += 12) {
      B.box('hangarDark', [x0, y0 + 1, z - 0.9], [x0 + 1.4, y1, z + 0.9]);
      B.box('hangarDark', [x1 - 1.4, y0 + 1, z - 0.9], [x1, y1, z + 0.9]);
    }
    // Laufstege an den Seitenwänden mit Lichtleisten
    for (const sx of [-1, 1]) {
      const xa = sx < 0 ? x0 : x1 - 3.2, xb = sx < 0 ? x0 + 3.2 : x1;
      B.box('hangarDark', [xa, y0 + 9, z0], [xb, y0 + 10, z1]);
      B.box('hangarLight', [sx < 0 ? x0 + 3.2 : x1 - 3.5, y0 + 9.2, z0 + 1], [sx < 0 ? x0 + 3.5 : x1 - 3.2, y0 + 9.8, z1 - 1]);
    }
    // Andockklammern für Jäger an der Decke (vorderer Bereich)
    for (const z of [-58, -42, -26, -10]) {
      for (const x of [-11, 11]) {
        B.box('hangarDark', [x - 3, y1 - 4.5, z - 2], [x + 3, y1 - 2.4, z + 2]);
        B.box('hangarLight', [x - 2, y1 - 4.8, z - 1], [x + 2, y1 - 4.5, z + 1]);
      }
    }
    // Lampenfelder an der Decke und Lichtband an der Rückwand
    for (const z of [-58, -26, 6]) B.box('hangarLight', [-4, y1 - 0.4, z - 5], [4, y1 - 0.1, z + 5]);
    B.box('hangarLight', [x0 + 4, y0 + 2, z1 - 0.6], [x1 - 4, y0 + 3, z1 - 0.2]);
    B.box('hangarLight', [x0 + 4, y0 + 2, z0 + 0.2], [x1 - 4, y0 + 3, z0 + 0.6]);
  }
  const hl = new THREE.PointLight(0xff6a30, 3, 150, 1.2);
  hl.position.set(0, -24, -20);
  g.add(hl);

  // Reaktorkern hängt an der Decke im hinteren Hangarteil
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, -23.5, 29);
  const coreMat = new THREE.MeshStandardMaterial({ color: 0x331100, emissive: 0xff8a20, emissiveIntensity: 2.5 });
  const reactorCore = new THREE.Mesh(new THREE.IcosahedronGeometry(6.5, 1), coreMat);
  reactorGroup.add(reactorCore);
  const cageMat = new THREE.MeshStandardMaterial({ color: 0x5a5458, metalness: 0.9, roughness: 0.3 });
  const cageGeos = [];
  for (const [rx, ry] of [[0, Math.PI / 2], [Math.PI / 2, 0], [Math.PI / 2, Math.PI / 4], [Math.PI / 2, -Math.PI / 4]]) {
    const t = new THREE.TorusGeometry(9.2, 0.6, 6, 28);
    t.rotateX(rx);
    t.rotateY(ry);
    cageGeos.push(t);
  }
  const pyl = new THREE.CylinderGeometry(2.2, 3.2, 5, 10);
  pyl.translate(0, 8.6, 0);
  cageGeos.push(pyl);
  const strut = new THREE.CylinderGeometry(1.2, 1.2, 7.5, 8);
  strut.rotateX(Math.PI / 2);
  strut.translate(0, 0, 12.5);
  cageGeos.push(strut);
  reactorGroup.add(new THREE.Mesh(mergeGeometries(fixAttrs(cageGeos)), cageMat));
  const rGlow = glowSprite(0xff7a20, 36);
  reactorGroup.add(rGlow);
  g.add(reactorGroup);

  // ---------- Hauptrumpf-Meshes ----------
  B.build(g, mats);

  // ---------- Teilsysteme ----------
  // Brücke (T-förmiger Querbalken auf dem Hals) mit Fensterband und Sensorträger
  const bridgeGroup = new THREE.Group();
  bridgeGroup.name = 'bridge';
  {
    const hex = (hw, yb, yt) => {
      const ym = (yb + yt) / 2;
      return [[hw - 7, yt], [hw, ym], [hw - 7, yb], [-hw + 7, yb], [-hw, ym], [-hw + 7, yt]];
    };
    const body = loftGeometry([
      { z: 156, pts: hex(50, 108, 121) },
      { z: 165, pts: hex(56, 92, 121.5) },
      { z: 199, pts: hex(56, 92, 121.5) },
      { z: 207, pts: hex(50, 99, 120) },
    ], { unit: 34 });
    bridgeGroup.add(new THREE.Mesh(body, mats.wall));
    const BB = new Buckets(units);
    // Deckplatte, Sensorträger, Antennen
    BB.prism([[-42, 160], [42, 160], [48, 168], [48, 198], [42, 204], [-42, 204], [-48, 198], [-48, 168]], 121.4, 122.4, 'dark', 'deck');
    BB.box('wall', [-14, 122.4, 176], [14, 125.4, 194]);
    BB.box('dark', [-9, 125.4, 180], [9, 127, 190]);
    for (const x of [-10, -4, 4, 10]) BB.box('dark', [x - 0.4, 125.4, 184], [x + 0.4, 134, 184.8]);
    BB.box('dark', [-16, 133.6, 183.8], [16, 134.4, 185]);
    // Seitliche Fensterbänder der Brückenflügel
    BB.box('trench', [-56.4, 103, 170], [-55.6, 109, 194]);
    BB.box('trench', [55.6, 103, 170], [56.4, 109, 194]);
    BB.build(bridgeGroup, mats);
    const bw = windowGridTextures(28, 1, { pw: 40, ph: 44, frame: '#3a3e46', litProb: 0.8, seed: 23 });
    const win = new THREE.Mesh(
      new THREE.PlaneGeometry(84, 8),
      new THREE.MeshStandardMaterial({ map: bw.map, emissive: 0xffffff, emissiveMap: bw.emissive, emissiveIntensity: 1.5, metalness: 0.7, roughness: 0.15 })
    );
    win.position.set(0, 114.6, 155.8);
    win.rotation.y = Math.PI;
    bridgeGroup.add(win);
  }
  g.add(bridgeGroup);
  col([-54, 93, 166], [54, 121, 198]);
  col([-44, 109, 158], [44, 120, 166]);

  // Schildgeneratoren: zwei Kuppeln auf Sockeln an den Brückenflügeln
  const shieldGens = [];
  const domeGeo = new THREE.IcosahedronGeometry(8.5, 2);
  for (const sx of [-1, 1]) {
    const dg = new THREE.Group();
    dg.name = 'shieldGen';
    const x = sx * 42, z = 174;
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5.6, 6, 12), mats.dark);
    ped.position.set(x, 125, z);
    dg.add(ped);
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.set(x, 134, z);
    dg.add(dome);
    g.add(dg);
    shieldGens.push({ object: dg, center: new THREE.Vector3(x, 132, z), radius: 10.5 });
    col([x - 5.8, 122.5, z - 5.8], [x + 5.8, 139.5, z + 5.8]);
  }

  // Hangar-Steuer-/Traktorstrahlarray an der Hinterkante der Hangaröffnung
  const hangarGroup = new THREE.Group();
  hangarGroup.name = 'hangarSystem';
  {
    const HB = new Buckets(units);
    HB.box('dark', [-26, KEEL_Y - 4, 48], [26, KEEL_Y, 58]);
    HB.box('wall', [-18, KEEL_Y - 6, 50], [18, KEEL_Y - 4, 56]);
    for (const x of [-20, 20]) HB.box('dark', [x - 2, KEEL_Y - 9, 51], [x + 2, KEEL_Y - 4, 55]);
    HB.box('frame', [-24, KEEL_Y - 4.3, 47.6], [24, KEEL_Y - 3.9, 48]);
    HB.build(hangarGroup, mats);
    const projGeo = [];
    for (const x of [-12, 0, 12]) {
      const c = new THREE.CylinderGeometry(2.6, 3.4, 3, 14);
      c.translate(x, KEEL_Y - 7.5, 53);
      projGeo.push(c);
    }
    hangarGroup.add(new THREE.Mesh(mergeGeometries(fixAttrs(projGeo)), mats.nozzle));
    const lensGeo = [];
    for (const x of [-12, 0, 12]) {
      const c = new THREE.CircleGeometry(2.3, 16);
      c.rotateX(Math.PI / 2);
      c.translate(x, KEEL_Y - 9.1, 53);
      lensGeo.push(c);
    }
    hangarGroup.add(new THREE.Mesh(mergeGeometries(fixAttrs(lensGeo)), glowMaterial(0xff7a30)));
    const sp = glowSprite(0xff6a28, 14);
    sp.position.set(0, KEEL_Y - 10, 53);
    hangarGroup.add(sp);
  }
  g.add(hangarGroup);
  col([-25, KEEL_Y - 3.8, 48.5], [25, KEEL_Y, 57.5]);

  // ---------- Kollisionsquader des Keilrumpfs ----------
  const cavities = [CAV, CAV2].map((c) => [c.min, c.max]);
  const pushCut = (a, b) => {
    let list = [[a, b]];
    for (const cv of cavities) {
      const next = [];
      for (const [p, q] of list) {
        const c0 = cv[0].map((v, k) => Math.max(v, p[k]));
        const c1 = cv[1].map((v, k) => Math.min(v, q[k]));
        if (c1[0] - c0[0] > 0 && c1[1] - c0[1] > 0 && c1[2] - c0[2] > 0) {
          const o0 = p, o1 = q;
          const add = (u, v) => { if (v[0] - u[0] > 0.01 && v[1] - u[1] > 0.01 && v[2] - u[2] > 0.01) next.push([u, v]); };
          add([o0[0], o0[1], o0[2]], [c0[0], o1[1], o1[2]]);
          add([c1[0], o0[1], o0[2]], [o1[0], o1[1], o1[2]]);
          add([c0[0], o0[1], o0[2]], [c1[0], c0[1], o1[2]]);
          add([c0[0], c1[1], o0[2]], [c1[0], o1[1], o1[2]]);
          add([c0[0], c0[1], o0[2]], [c1[0], c1[1], c0[2]]);
          add([c0[0], c0[1], c1[2]], [c1[0], c1[1], o1[2]]);
        } else next.push([p, q]);
      }
      list = next;
    }
    for (const [p, q] of list) col(p, q);
  };
  const SL = [-310, -270, -235, -200, -165, -135, -105, -75, -45, -15, 15, 45, 60, 85, 110, 140, 170, 200];
  for (let i = 0; i < SL.length - 1; i++) {
    const za = SL[i], zb = SL[i + 1];
    const pa = params(za, notchAt(za, false)), pb = params(zb, notchAt(zb, false));
    const hw = Math.min(pa.hw, pb.hw);
    const tY = (x) => Math.min(topY(x, za, pa), topY(x, zb, pb));
    const bY = (x) => Math.max(botY(x, za, pa), botY(x, zb, pb));
    // Seitengraben-Band
    const e = Math.min(pa.E - pa.lip, pb.E - pb.lip);
    if (hw > 8) pushCut([-(hw - Math.max(pa.d, pb.d)), -e, za], [hw - Math.max(pa.d, pb.d), e, zb]);
    for (const f of hw > 30 ? [0.22, 0.55, 0.85] : [0.4, 0.8]) {
      const x = hw * f;
      const t = tY(x), b = bY(x);
      if (t - b > 1) pushCut([-x, b, za], [x, t, zb]);
    }
  }
  // Pfeilförmiges Heckstück
  for (const [za, zb] of [[200, 222], [222, 242], [242, 256]]) {
    const L = HW_END * (1 - (zb - CORNER) / (STERN - CORNER)) * 0.98;
    for (const f of [0.3, 0.65, 0.95]) {
      const x = L * f;
      const t = topY(x, CORNER, pEnd), b = botY(x, CORNER, pEnd);
      if (x > pEnd.hw - pEnd.d) continue;
      col([-x, b, za], [x, t, zb]);
    }
  }

  // ---------- Geschütz-Montagepunkte (auf der Rumpfoberfläche, up = Außennormale) ----------
  const turretMounts = [];
  const normTop = (x, z) => {
    const h = 0.5;
    const dx = (topY(x + h, z) - topY(x - h, z)) / (2 * h);
    const dz = (topY(x, z + h) - topY(x, z - h)) / (2 * h);
    const n = new THREE.Vector3(-dx, 1, -dz).normalize();
    return n.toArray().map((v) => +v.toFixed(3));
  };
  const normBot = (x, z) => {
    const h = 0.5;
    const dx = (botY(x + h, z) - botY(x - h, z)) / (2 * h);
    const dz = (botY(x, z + h) - botY(x, z - h)) / (2 * h);
    const n = new THREE.Vector3(dx, -1, dz).normalize();
    return n.toArray().map((v) => +v.toFixed(3));
  };
  const r3 = (a) => a.map((v) => +v.toFixed(2));
  // Oberseite entlang der Kanten (äußerer Randstreifen)
  for (const z of [-250, -160, -75, 30, 110, 170]) {
    const p = params(z);
    for (const sx of [1, -1]) {
      const x = sx * (p.xi + p.ins * 0.5);
      turretMounts.push({ pos: r3([x, topY(x, z, p), z]), up: normTop(x, z) });
    }
  }
  // Grat vorne
  for (const z of [-310, -225]) turretMounts.push({ pos: r3([0, topY(0, z), z]), up: [0, 1, 0] });
  // Aufbauten
  turretMounts.push({ pos: [-96, 29.3, 196], up: [0, 1, 0] }, { pos: [96, 29.3, 196], up: [0, 1, 0] });
  turretMounts.push({ pos: [-55, 58.3, 60], up: [0, 1, 0] }, { pos: [55, 58.3, 60], up: [0, 1, 0] });
  // Seitengraben (Wand des Grabens)
  for (const z of [-140, -20, 110]) {
    const p = params(z);
    for (const sx of [1, -1]) turretMounts.push({ pos: r3([sx * (p.hw - p.d), 0, z]), up: [sx, 0, 0] });
  }
  // Unterseite (V-Flächen außerhalb des Kielmoduls)
  for (const z of [-200, -45, 85, 170]) {
    const p = params(z);
    for (const sx of [1, -1]) {
      const x = sx * (p.xj + (p.hw - p.xj) * 0.45);
      turretMounts.push({ pos: r3([x, botY(x, z, p), z]), up: normBot(x, z) });
    }
  }

  // ---------- Vertrag ----------
  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...CAV.min), max: new THREE.Vector3(...CAV.max) };
  g.userData.reactor = { group: reactorGroup, core: reactorCore, mat: coreMat, glow: rGlow, radius: 9 };
  g.userData.launch = { pos: new THREE.Vector3(0, -27, -30), dir: new THREE.Vector3(0, -1, -0.35).normalize() };
  g.userData.turretMounts = turretMounts;
  g.userData.subsystems = {
    bridge: { object: bridgeGroup, center: new THREE.Vector3(0, 107, 181), radius: 30 },
    shieldGens,
    hangarSystem: { object: hangarGroup, center: new THREE.Vector3(0, KEEL_Y - 5, 53), radius: 12 },
  };
  g.userData.engines = engines;
  // Radius der Hüllkugel um den Ursprung
  let rMax = 0;
  const v = new THREE.Vector3();
  g.updateMatrixWorld(true);
  g.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      rMax = Math.max(rMax, v.length());
    }
  });
  g.userData.radius = Math.ceil(rMax + 2);
  return g;
}
