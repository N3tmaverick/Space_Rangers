// Feindlicher Zerstörer „Dornwächter“ (Vorlage templates/Destroyer.jpg). Lokale Achsen: Bug −Z, oben +Y.
// Keilrumpf mit Plattenmuster und umlaufendem Seitengraben, flache, unregelmäßig gestaffelte Terrassen-Aufbauten, Brückenturm auf
// kurzem Hals mit tiefer T-förmiger Brücke (dunklere, hell gerahmte Deckplatte), zwei Schildgenerator-Kuppeln und Rückenfinne zum Heck,
// 2 × 4 runde Turbolaser-Zwillingstürme neben den Aufbauten (buildDestroyerTurret für die beweglichen Türme), Heck mit 3 großen und 4 kleinen
// Triebwerken. Haupthangar IM Rumpf (Vorlage Frontansicht: rechteckige Öffnung unten mittig): Tunnel im Kielmodul, Tor in der
// Stirnfläche des Kiels (z = ZF) nach vorn (−Z), dahinter die Halle mit Reaktor. Kraftfeld im Tor, solange die
// Schildgeneratoren arbeiten. Nichts davon ragt über die Rumpfhaut hinaus.
// Länge ≈ 600 Einheiten (Bug z = −340, Heckspitze z = +260); das Spiel skaliert ×4.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  makeCanvas, rng, hullMaterial, glowMaterial, glowSprite, planarUV, loftGeometry, windowGridTextures,
} from '../models.js';
import { forceFieldMaterial } from './hangar.js';

// ---------- Rumpfmaße ----------
const NOSE = -340; // Bugspitze
const CORNER = 200; // hintere Rumpfecken (größte Breite)
const STERN = 260; // Heckspitze in der Mitte (Heck in Draufsicht leicht pfeilförmig)
const HW = 160; // halbe Breite an den Ecken (ohne Kantenstufen)
const KEEL_Y = -36; // flache Kielplatte im Hangarbereich
const KEEL_Y2 = -42; // tieferer Bauch hinter der Stufe (Bauchkuppel)
const KEEL_W = 46; // halbe Breite des flachen Kiels
const ZF = -185; // Stirnfläche des Kielmoduls (Vorlage Frontansicht: Bauchblock mit dunklem Schlitz)
const KINK = -150; // ab hier ist die Kielplatte waagrecht
const STEP0 = -38, STEP1 = -34; // Stufe zum tieferen Bauch (Vorlage Seitenansicht)
const FLAT1 = 100, KEEL_END = 140; // Ende der Kielplatte, danach Übergang in die V-Form
// Haupthangar im Kielmodul: Tor in der Stirnfläche bei z = ZF, Tunnel bis ZT, dahinter breitere, höhere Halle bis HZ1
const HX = 22; // halbe Torbreite / Tunnelbreite
const HXH = 34; // halbe Hallenbreite
const FL = -34.2; // Hallenboden (knapp über der Kielplatte)
const CE = -19.2; // Tunneldecke (unter der Rumpfunterseite am Tor)
const CEH = 2; // Hallendecke (unter der Rumpfhaut)
const ZT = -150; // Übergang Tunnel → Halle
const HZ1 = -84; // Rückwand der Halle
const Z_DOME = 60; // Bauchkuppel etwa in Schiffsmitte, direkt hinter dem Hangar
// Tiefe (positiv) und halbe Breite der Kielplatte an Position z
const keelDepth = (z) => (z < STEP0 ? -KEEL_Y : z < STEP1 ? lerp(-KEEL_Y, -KEEL_Y2, (z - STEP0) / (STEP1 - STEP0)) : -KEEL_Y2);
const keelW = (z) => lerp(28, KEEL_W, clamp((z - ZF) / (KINK - ZF), 0, 1));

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
function params(z, notch = notchAt(z), tForce) {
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
  // Kielmodul beginnt mit senkrechter Stirnfläche bei ZF (tForce = 0 für den Ring unmittelbar davor)
  if (tForce !== undefined) t = tForce;
  else if (z >= ZF && z < KEEL_END) t = z > FLAT1 ? (KEEL_END - z) / (KEEL_END - FLAT1) : 1;
  let kw = keelW(z) * t;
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
// Deckplatten (Vorlage: helles Grau, viele klar umrandete Platten, kleine dunkle Luken und Gitter, keine Fenster)
let _deckTex = null;
function deckTextures() {
  if (_deckTex) return _deckTex;
  const S = 1024;
  const r = rng(41);
  const plates = [];
  for (let i = 0; i < 340; i++) {
    const w = [64, 96, 128, 128, 160, 192, 256][Math.floor(r() * 7)];
    const h = [32, 48, 64, 64, 96, 128][Math.floor(r() * 6)];
    plates.push([Math.floor(r() * 32) * 32, Math.floor(r() * 64) * 16, w, h, r(), r()]);
  }
  const hatches = [];
  for (let i = 0; i < 170; i++) hatches.push([Math.floor(r() * S), Math.floor(r() * S), 6 + Math.floor(r() * 22), 4 + Math.floor(r() * 12), r(), r()]);
  const lines = [];
  for (let i = 0; i < 520; i++) lines.push([Math.floor(r() * 64) * 16, Math.floor(r() * 64) * 16, r() < 0.5, 16 + Math.floor(r() * 10) * 16]);
  const draw = (bump) => (g, w, h) => {
    g.fillStyle = bump ? '#808080' : '#c6cacf';
    g.fillRect(0, 0, w, h);
    for (const [x, y, pw, ph, a, b] of plates) {
      if (bump) {
        const v = 122 + Math.floor(a * 16);
        g.fillStyle = `rgb(${v},${v},${v})`;
      } else {
        const v = 184 + Math.floor(a * 30);
        g.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      }
      g.fillRect(x, y, pw, ph);
      g.strokeStyle = bump ? '#3a3a3a' : `rgba(52,56,64,${0.7 + b * 0.25})`;
      g.lineWidth = 3;
      g.strokeRect(x + 1.5, y + 1.5, pw - 1, ph - 1);
    }
    // feine Unterteilung
    g.strokeStyle = bump ? '#626262' : 'rgba(64,68,76,0.5)';
    g.lineWidth = 1.5;
    for (const [x, y, hor, len] of lines) {
      g.beginPath();
      g.moveTo(x + 0.5, y + 0.5);
      if (hor) g.lineTo(x + len + 0.5, y + 0.5);
      else g.lineTo(x + 0.5, y + len + 0.5);
      g.stroke();
    }
    // Hauptfugen
    g.strokeStyle = bump ? '#2e2e2e' : 'rgba(40,44,50,0.75)';
    g.lineWidth = 4;
    for (let k = 0; k <= S; k += 256) {
      g.beginPath();
      g.moveTo(k, 0);
      g.lineTo(k, S);
      g.moveTo(0, k);
      g.lineTo(S, k);
      g.stroke();
    }
    // Luken und Lüftungsgitter (dunkel, umrandet)
    for (const [x, y, gw, gh, a, b] of hatches) {
      const light = a > 0.78;
      g.fillStyle = bump ? (light ? '#b4b4b4' : '#585858') : light ? 'rgba(226,229,233,0.95)' : 'rgba(96,100,108,0.9)';
      g.fillRect(x, y, gw, gh);
      g.strokeStyle = bump ? '#303030' : 'rgba(40,44,50,0.9)';
      g.lineWidth = 2;
      g.strokeRect(x + 1, y + 1, gw - 2, gh - 2);
      if (b < 0.4) {
        g.fillStyle = bump ? '#404040' : 'rgba(30,32,36,0.65)';
        for (let yy = y + 3; yy < y + gh - 2; yy += 3) g.fillRect(x + 3, yy, gw - 6, 1);
      }
    }
  };
  const map = makeCanvas(S, S, draw(false));
  const bump = makeCanvas(S, S, draw(true), false);
  _deckTex = { map, bump };
  return _deckTex;
}

// Wände der Terrassen: Fensterbänder (mehrere Decks), senkrechte Rippen, Luken und Aufbauten
let _twTex = null;
function terraceWallTextures() {
  if (_twTex) return _twTex;
  const S = 1024;
  const r = rng(57);
  const cv = () => { const el = document.createElement('canvas'); el.width = el.height = S; return el; };
  const C = cv(), E = cv(), Bm = cv();
  const c = C.getContext('2d'), e = E.getContext('2d'), b = Bm.getContext('2d');
  c.fillStyle = '#b0b4ba'; c.fillRect(0, 0, S, S);
  e.fillStyle = '#000'; e.fillRect(0, 0, S, S);
  b.fillStyle = '#808080'; b.fillRect(0, 0, S, S);
  // senkrechte Plattenstreifen
  for (let x = 0; x < S; x += 32) {
    const v = 160 + Math.floor(r() * 36);
    c.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
    c.fillRect(x, 0, 32, S);
  }
  // Fensterbänder: 8 Decks je Kachel (ein Deck ≈ 5,5 Einheiten)
  const ROW = S / 8;
  for (let k = 0; k < 8; k++) {
    const y = k * ROW + 30;
    const hh = 18 + Math.floor(r() * 8);
    c.fillStyle = '#4a4e56'; c.fillRect(0, y, S, hh);
    b.fillStyle = '#404040'; b.fillRect(0, y, S, hh);
    // Gesimse
    c.fillStyle = '#d4d7dc'; c.fillRect(0, y - 6, S, 4); c.fillRect(0, y + hh + 2, S, 4);
    b.fillStyle = '#c0c0c0'; b.fillRect(0, y - 6, S, 4); b.fillRect(0, y + hh + 2, S, 4);
    let x = Math.floor(r() * 20);
    while (x < S - 12) {
      const n = 3 + Math.floor(r() * 14);
      const lit = r() < 0.6;
      for (let i = 0; i < n && x < S - 12; i++) {
        const on = lit && r() < 0.85;
        c.fillStyle = on ? '#cfd2d6' : '#20242a';
        c.fillRect(x, y + 5, 7, hh - 10);
        if (on) { e.fillStyle = r() < 0.2 ? '#bcd8ff' : '#ffe0b0'; e.fillRect(x, y + 5, 7, hh - 10); }
        x += 12;
      }
      x += 16 + Math.floor(r() * 60);
    }
    // senkrechte Stützen im Band
    c.fillStyle = '#7c8088';
    for (let xx = Math.floor(r() * 64); xx < S; xx += 64 + Math.floor(r() * 64)) c.fillRect(xx, y, 5, hh);
  }
  // Luken, Gitter und Kästen zwischen den Bändern
  for (let i = 0; i < 150; i++) {
    const w = 8 + Math.floor(r() * 40), h = 6 + Math.floor(r() * 18);
    const x = Math.floor(r() * (S - w));
    const k = Math.floor(r() * 8);
    const y = k * ROW + 30 + 40 + Math.floor(r() * Math.max(1, ROW - 60 - h));
    const dark = r() < 0.35;
    c.fillStyle = dark ? 'rgba(70,74,82,0.9)' : 'rgba(214,217,222,0.9)';
    c.fillRect(x, y, w, h);
    b.fillStyle = dark ? '#5a5a5a' : '#b0b0b0';
    b.fillRect(x, y, w, h);
    if (r() < 0.4) {
      c.fillStyle = 'rgba(30,32,36,0.7)';
      for (let yy = y + 1; yy < y + h - 1; yy += 3) c.fillRect(x + 1, yy, w - 2, 1);
    }
  }
  // Plattenfugen
  c.strokeStyle = 'rgba(40,44,50,0.7)'; c.lineWidth = 2;
  for (let x = 0; x <= S; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, S); c.stroke(); }
  const mk = (el, srgb) => {
    const t = new THREE.CanvasTexture(el);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  _twTex = { map: mk(C, true), emissive: mk(E, true), bump: mk(Bm, false) };
  return _twTex;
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
  const w = 1.5;
  const big = { z0: outline.z0 - w, z1: outline.z1 + w, xr: (z) => { const [a, b] = outline.xr(z); return [a - w, b + w]; } };
  surfacePatch(B, 'edge', null, fn, big, h * 0.6, nz, nx);
  surfacePatch(B, key, 'edge', fn, outline, h, nz, nx);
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

// ---------- Runder Zwillingsturm (Vorlage: Turbolaser-Batterien, runde Türme mit Doppelrohren) ----------
// Teile in Turmeinheiten, Sockel ab y = 0, Kopf-Drehpunkt bei y = HEAD_Y, Rohrdrehpunkt HEAD_Y + 1,2, Rohre zeigen nach −Z.
// Rückgabe je Gruppe (base / head / barrels) und Werkstoff (hell, dunkel, Rohr) eine Liste von Geometrien.
const HEAD_Y = 4.5, BARREL_Y = 1.2;
function twinTurretParts(seg = 16, detail = true) {
  const P = { base: { light: [], dark: [] }, head: { light: [], dark: [] }, barrels: { dark: [], barrel: [] } };
  const cyl = (list, rt, rb, h, y, n, open = true, rot = 0) => {
    const c = new THREE.CylinderGeometry(rt, rb, h, n, 1, open);
    if (rot) c.rotateY(rot);
    c.translate(0, y + h / 2, 0);
    list.push(c);
    return c;
  };
  const disk = (list, r, y, n, rot = 0) => {
    const c = new THREE.CircleGeometry(r, n);
    c.rotateX(-Math.PI / 2);
    if (rot) c.rotateY(rot);
    c.translate(0, y, 0);
    list.push(c);
  };
  // Sockel: breiter Ring auf dem Deck und Drehkranz (Oberkante y = 3 = Unterkante des Kopfes)
  const bs = Math.max(8, Math.round(seg * 0.75));
  cyl(P.base.dark, 4.7, 5.3, 1.5, 0, bs, true);
  disk(P.base.dark, 4.7, 1.5, bs);
  cyl(P.base.light, 4.0, 4.1, 1.5, 1.5, bs, true);
  disk(P.base.dark, 4.0, 3.0, bs);
  // Kopf: runde Trommel mit abgeschrägtem Deckel (lokal ab y = −1,5)
  cyl(P.head.light, 3.6, 3.75, 2.9, -1.5, seg, true);
  cyl(P.head.dark, 3.0, 3.6, 0.6, 1.4, seg, true);
  disk(P.head.light, 3.0, 2.0, seg);
  // dunkles Band um die Trommel (Vorlage Draufsicht: dunkler Ring um das helle Turmdach)
  cyl(P.head.dark, 3.8, 3.8, 0.5, -1.0, seg, true);
  // Rohrwiege (Blende vorn), Rohre mit Mantel und Mündung
  const box = (list, w, h, d, x, y, z) => {
    const b = new THREE.BoxGeometry(w, h, d);
    b.translate(x, y, z);
    list.push(b);
  };
  box(P.barrels.dark, 4.4, 2.0, 1.6, 0, 0, -3.1);
  const tube = (list, r, z0, z1, x, n, open) => {
    const c = new THREE.CylinderGeometry(r, r, z1 - z0, n, 1, open);
    c.rotateX(Math.PI / 2);
    c.translate(x, 0, (z0 + z1) / 2);
    list.push(c);
  };
  const ts = detail ? 8 : 6;
  for (const x of [-1.15, 1.15]) {
    tube(P.barrels.dark, 0.72, -5.4, -3.6, x, ts, false);
    tube(P.barrels.barrel, 0.42, -8.8, -5.4, x, 6, true);
    if (detail) tube(P.barrels.barrel, 0.58, -9.3, -8.6, x, 6, false);
  }
  return P;
}
// Farben der Turmteile (Vertexfarben: ein Mesh je Drehgruppe statt je Werkstoff, spart Zeichenaufrufe)
const TURRET_COLORS = { light: 0xa8adb4, dark: 0x464a52, barrel: 0x222428 };
const _turretGeo = {};
function turretGeometries(seg, detail) {
  const key = seg + (detail ? 'd' : 's');
  if (_turretGeo[key]) return _turretGeo[key];
  const P = twinTurretParts(seg, detail);
  const out = {};
  const c = new THREE.Color();
  for (const [grp, parts] of Object.entries(P)) {
    const list = [];
    for (const [m, geos] of Object.entries(parts)) {
      c.setHex(TURRET_COLORS[m]);
      for (const q of geos) {
        const n = q.index ? q.toNonIndexed() : q;
        const col = new Float32Array(n.attributes.position.count * 3);
        for (let i = 0; i < col.length; i += 3) { col[i] = c.r; col[i + 1] = c.g; col[i + 2] = c.b; }
        n.setAttribute('color', new THREE.BufferAttribute(col, 3));
        list.push(n);
      }
    }
    out[grp] = mergeGeometries(list);
  }
  _turretGeo[key] = out;
  return out;
}

// Geschützturm des Zerstörers – Schnittstelle wie der frühere buildTurret() (userData.head/barrels, Mündung bei (0,5,0)):
// userData.head (Drehung um y, wird beim Zerstören ausgeblendet) bei y = 4,5, userData.barrels (Neigung um x) 1,2 darüber,
// Rohre nach −Z, Mündungs-/Zielpunkt der Spiellogik bei (0, 5, 0). Geometrien geteilt, Werkstoffe je Turm (das Wrack färbt sie ab).
export function buildDestroyerTurret() {
  const G = turretGeometries(16, true);
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.6, roughness: 0.5 });
  g.add(new THREE.Mesh(G.base, mat));
  const head = new THREE.Group();
  head.position.y = HEAD_Y;
  head.add(new THREE.Mesh(G.head, mat));
  const barrels = new THREE.Group();
  barrels.position.y = BARREL_Y;
  barrels.add(new THREE.Mesh(G.barrels, mat));
  head.add(barrels);
  // rote Zielleuchte auf dem Dach (feindlich)
  const light = new THREE.Mesh(
    _turretGeo.lamp || (_turretGeo.lamp = new THREE.SphereGeometry(0.6, 6, 4)),
    new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2010, emissiveIntensity: 2 })
  );
  light.position.set(0, 2.1, 1.4);
  head.add(light);
  g.add(head);
  g.userData.head = head;
  g.userData.barrels = barrels;
  return g;
}

// ---------- Aufbau ----------
export function buildDestroyer() {
  const g = new THREE.Group();
  g.name = 'destroyer';
  const deck = deckTextures();
  const tw = terraceWallTextures();
  const mats = {
    deck: new THREE.MeshStandardMaterial({ color: 0xd0d3d8, map: deck.map, bumpMap: deck.bump, bumpScale: 1.1, metalness: 0.35, roughness: 0.78 }),
    // Unterseite etwas heller (Streulicht), damit die Plattenzeichnung wie in der Vorlage lesbar bleibt
    deckLo: new THREE.MeshStandardMaterial({ color: 0xe8eaee, map: deck.map, bumpMap: deck.bump, bumpScale: 1.1, metalness: 0.3, roughness: 0.8, emissive: 0xffffff, emissiveMap: deck.map, emissiveIntensity: 0.16 }),
    deckHi: new THREE.MeshStandardMaterial({ color: 0xf4f5f7, map: deck.map, bumpMap: deck.bump, bumpScale: 1.1, metalness: 0.3, roughness: 0.75 }),
    wall: hullMaterial(0xc2c6cc, 0xffe2b8, 1.1),
    trench: hullMaterial(0x5c6068, 0xffd6a4, 1.5),
    dark: hullMaterial(0x7c8088, 0xffd0a0, 0.35),
    nozzle: new THREE.MeshStandardMaterial({ color: 0x4a4f58, metalness: 0.85, roughness: 0.35, side: THREE.DoubleSide }),
    hangar: new THREE.MeshStandardMaterial({ color: 0x8c8488, map: deck.map, bumpMap: deck.bump, bumpScale: 0.8, metalness: 0.4, roughness: 0.7, emissive: 0x2a0a04, emissiveIntensity: 1 }),
    hangarDark: new THREE.MeshStandardMaterial({ color: 0x4a4448, map: deck.map, metalness: 0.6, roughness: 0.55 }),
    hangarLight: glowMaterial(0xff5a26, 0.95),
    frame: new THREE.MeshBasicMaterial({ color: 0xff3020 }),
    edge: new THREE.MeshStandardMaterial({ color: 0x3c4048, metalness: 0.3, roughness: 0.85 }),
    void: new THREE.MeshStandardMaterial({ color: 0x16181c, metalness: 0.2, roughness: 0.95 }),
    // dunklere Deckplatte der Brücke (hebt sich in der Draufsicht von den hellen Terrassen ab)
    bridgeDeck: new THREE.MeshStandardMaterial({ color: 0x6e737c, map: deck.map, bumpMap: deck.bump, bumpScale: 1.0, metalness: 0.45, roughness: 0.7 }),
    tWall: new THREE.MeshStandardMaterial({ color: 0xd2d5da, map: tw.map, emissive: 0xffe2b8, emissiveMap: tw.emissive, emissiveIntensity: 0.55, bumpMap: tw.bump, bumpScale: 1.0, metalness: 0.4, roughness: 0.8 }),
  };
  const units = { bridgeDeck: 64, edge: 40, tWall: 44, void: 40, deck: 96, deckLo: 96, deckHi: 96, wall: 34, trench: 30, dark: 40, hangar: 50, hangarDark: 40, hangarLight: 40, frame: 40 };
  const B = new Buckets(units);
  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });

  // ---------- Keilrumpf als Loft über Querschnitte ----------
  const RINGS = [
    [-340, 0], [-310, 0], [-280, 0], [-250, 0], [-235, 0], [-210, 0], [ZF, 0, 0], [ZF, 0], [-180, 0], [-180, 2.5], [-165, 2.5],
    [KINK, 2.5], [-125, 2.5], [-100, 2.5], [-75, 2.5], [-56, 2.5], [STEP0, 2.5], [STEP1, 2.5], [-20, 2.5], [5, 2.5], [5, 5], [30, 5],
    [60, 5], [80, 5], [FLAT1, 5], [120, 5], [KEEL_END, 5], [170, 5], [200, 5],
  ];
  // Materialien der Profilabschnitte (rechte Hälfte, von oben Mitte nach unten Mitte)
  const SEG = ['deck', 'dark', 'deck', 'deck', 'dark', 'trench', 'dark', 'deck', 'deckLo', 'deckLo', 'flat'];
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
  const rings = RINGS.map(([z, n, tf]) => ({ z, prm: params(z, n, tf), pts: fullRing(params(z, n, tf), () => z) }));
  const pEnd = params(CORNER, 5);
  rings.push({ z: STERN, prm: pEnd, chev: true, pts: fullRing(pEnd, (x) => chevZ(x)) });
  for (let i = 0; i < rings.length - 1; i++) {
    const A = rings[i], Bn = rings[i + 1];
    const n = A.pts.length;
    const flatZone = A.z >= ZF && Bn.z <= FLAT1;
    if (A.z === ZF && Bn.z === ZF) continue; // Stirnfläche des Kiels (mit Torloch) unten gesondert
    for (let j = 0; j < n; j++) {
      const a = A.pts[j], a2 = A.pts[(j + 1) % n], b = Bn.pts[j], b2 = Bn.pts[(j + 1) % n];
      let key = a.seg;
      if (key === 'flat') {
        if (flatZone) continue;
        key = 'deckLo';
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
    for (let j = 0; j < R.length; j++) B.tri('edge', c, R[j].p, R[(j + 1) % R.length].p, [0, 0, 1]);
  }
  // Zellen der Heckfläche (Vorlage Heckansicht): Randleisten, radiale Rippen mit Feldern außen,
  // trapezförmige Blöcke um die kleinen Triebwerke, Mittelsäule über und unter dem Haupttriebwerk
  {
    const nx = (STERN - CORNER) / HW_END, nL = Math.hypot(nx, 1);
    const SP = (sx, x, y, off) => [sx * (x + (nx / nL) * off), y, chevZ(x) + off / nL];
    const top = (x) => topY(x, CORNER, pEnd), bot = (x) => botY(x, CORNER, pEnd);
    const plate = (key, wallKey, x0, x1, ya, yb, off) => {
      for (const sx of [1, -1]) {
        const pts = [[x0, ya(x0)], [x1, ya(x1)], [x1, yb(x1)], [x0, yb(x0)]];
        B.quad(key, ...pts.map(([x, y]) => SP(sx, x, y, off)), [sx * nx, 0, 1]);
        if (!wallKey) continue;
        const cx = (x0 + x1) / 2, cy = (ya(cx) + yb(cx)) / 2;
        for (let i = 0; i < 4; i++) {
          const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % 4];
          B.quad(wallKey, SP(sx, ax, ay, 0), SP(sx, bx, by, 0), SP(sx, bx, by, off), SP(sx, ax, ay, off), [sx * ((ax + bx) / 2 - cx), (ay + by) / 2 - cy, 0]);
        }
      }
    };
    const k = (v) => () => v;
    // Randleisten oben und unten
    plate('wall', 'dark', 0.4, 158, (x) => top(x) - 3.2, (x) => top(x) - 0.2, 1.2);
    plate('wall', 'dark', 0.4, 158, (x) => bot(x) + 0.2, (x) => bot(x) + 3.2, 1.2);
    // äußere Zone: Rippen und Felder
    const ribs = [101, 113, 125, 137, 149];
    for (const x of ribs) plate('wall', 'dark', x - 0.9, x + 0.9, (xx) => bot(xx) + 3.2, (xx) => top(xx) - 3.2, 2.2);
    plate('trench', 'trench', 100, 157, k(-0.9), k(0.9), 1.8);
    for (let i = 0; i < ribs.length; i++) {
      const xa = ribs[i] + 1.6, xb = (ribs[i + 1] || 158) - 1.6;
      plate('dark', 'edge', xa, xb, k(1.8), (x) => top(x) - 4, 0.8);
      plate('dark', 'edge', xa, xb, (x) => bot(x) + 4, k(-1.8), 0.8);
      // Querrippen in den Feldern
      plate('dark', null, xa, xb, (x) => top(x) * 0.5 - 0.4, (x) => top(x) * 0.5 + 0.4, 1.1);
      plate('dark', null, xa, xb, (x) => bot(x) * 0.5 - 0.4, (x) => bot(x) * 0.5 + 0.4, 1.1);
    }
    // Trapezblöcke um die kleinen Triebwerke
    plate('dark', 'trench', 23, 55, k(1.5), (x) => Math.min(26.5, top(x) - 3.2), 2.4);
    plate('dark', 'trench', 23, 55, (x) => Math.max(-33.5, bot(x) + 3.2), k(-3.5), 2.4);
    // Mittelsäule über und unter dem Haupttriebwerk
    plate('dark', 'trench', 0.4, 9, k(17.5), (x) => top(x) - 3.2, 2.6);
    plate('dark', 'trench', 0.4, 9, (x) => bot(x) + 3.2, k(-25.5), 2.6);
    for (const y of [22, 27, 32]) plate('dark', null, 1.5, 8, k(y), k(y + 1.6), 2.9);
    // senkrechte Trennstege zwischen den Triebwerksgruppen
    for (const x of [14, 60]) plate('trench', 'trench', x - 0.8, x + 0.8, (xx) => bot(xx) + 2.6, (xx) => top(xx) - 2.6, 1.6);
  }

  // Flache Kielplatte (Boden des Haupthangars darüber)
  {
    // Ebene Teilplatten: vorne/Mitte waagrecht (Haupthangar darüber), Stufe, hinten tiefer (Kuppel)
    const v2 = (a) => a.map(([x, z]) => new THREE.Vector2(x, z));
    const plate = (outer, hole) => {
      const tris = THREE.ShapeUtils.triangulateShape(v2(outer), hole ? [v2(hole)] : []);
      const all = hole ? [...outer, ...hole] : outer;
      for (const [i, j, k] of tris) {
        const P = (q) => [all[q][0], -keelDepth(all[q][1]), all[q][1]];
        B.tri('deckLo', P(i), P(j), P(k), [0, -1, 0]);
      }
    };
    const rect = (z0, z1) => [[-keelW(z0), z0], [keelW(z0), z0], [keelW(z1), z1], [-keelW(z1), z1]];
    plate(rect(ZF, KINK), null);
    plate(rect(KINK, STEP0), null);
    plate(rect(STEP0, STEP1), null);
    plate(rect(STEP1, FLAT1), null);
  }

  // Bänder sternförmig von der Bauchkuppel (Vorlage Unteransicht): schräg nach vorn zur Kante,
  // schräg nach hinten zu den Heckecken und zwei Linien entlang der Mittelachse zum Heck
  for (const sx of [1, -1]) {
    surfaceRibbon(B, 'dark', botY, [sx * 28, Z_DOME + 18], [sx * 150, 197], 4, -1.1, 28);
    surfaceRibbon(B, 'dark', botY, [sx * 30, Z_DOME - 8], [sx * 99, Z_DOME - 52], 4, -1.1, 20);
    surfaceRibbon(B, 'dark', botY, [sx * 7, Z_DOME + 31], [sx * 7, 252], 3, -1.0, 24);
    // Mulden mit Geschützen an der Unterseite (Vorlage: je drei Rohre)
    surfacePatch(B, 'dark', 'dark', botY, { z0: 70, z1: 102, xr: (z) => (sx > 0 ? [64 + (102 - z) * 0.2, 94 - (102 - z) * 0.2] : [-94 + (102 - z) * 0.2, -64 - (102 - z) * 0.2]) }, -0.6, 3, 4);
    for (const k of [-1, 0, 1]) {
      const x = sx * (79 + k * 8), z = 88;
      const y = botY(x, z) - 0.6;
      B.box('wall', [x - 2.2, y - 2.2, z - 3], [x + 2.2, y + 1, z + 3]);
      B.box('dark', [x - 1.2, y - 1.6, z - 9], [x - 0.4, y - 0.8, z - 3]);
      B.box('dark', [x + 0.4, y - 1.6, z - 9], [x + 1.2, y - 0.8, z - 3]);
    }
    // Wartungsplatten hinten und große Felder neben dem Kiel
    outlinedPatch(B, 'deckHi', botY, { z0: 134, z1: 168, xr: () => (sx > 0 ? [88, 114] : [-114, -88]) }, -0.8, 3, 3);
    outlinedPatch(B, 'deckHi', botY, { z0: -30, z1: 22, xr: (z) => (sx > 0 ? [62 + (22 - z) * 0.1, 84 - (22 - z) * 0.25] : [-84 + (22 - z) * 0.25, -62 - (22 - z) * 0.1]) }, -0.7, 3, 3);
    outlinedPatch(B, 'deckHi', botY, { z0: -128, z1: -80, xr: (z) => { const w = params(z).hw; return sx > 0 ? [w * 0.62, w * 0.82] : [-w * 0.82, -w * 0.62]; } }, -0.7, 3, 3);
    outlinedPatch(B, 'deckHi', botY, { z0: -250, z1: -205, xr: (z) => { const w = params(z).hw; return sx > 0 ? [w * 0.3, w * 0.7] : [-w * 0.7, -w * 0.3]; } }, -0.6, 3, 3);
    outlinedPatch(B, 'deckHi', botY, { z0: 120, z1: 186, xr: () => (sx > 0 ? [40, 66] : [-66, -40]) }, -0.7, 3, 3);
    // Lüftungsgitter zwischen Hangar und Kuppel (Vorlage: geriffelte Felder neben dem Kielsteg)
    for (const [xa, xb] of [[6, 18], [21, 31]]) {
      const x0 = sx > 0 ? xa : -xb, x1 = sx > 0 ? xb : -xa;
      B.box('dark', [x0, KEEL_Y2 - 0.8, -26], [x1, KEEL_Y2 + 0.2, Z_DOME - 31]);
      for (let z = -24; z < Z_DOME - 32; z += 3) B.box('wall', [x0 + 0.6, KEEL_Y2 - 1.5, z], [x1 - 0.6, KEEL_Y2 - 0.6, z + 1.2]);
    }
    // Leisten entlang der Kielkanten
    B.box('dark', [sx > 0 ? 40 : -44, KEEL_Y2 - 1, STEP1], [sx > 0 ? 44 : -40, KEEL_Y2 + 0.2, FLAT1 - 4]);
    B.box('dark', [sx > 0 ? 40 : -44, KEEL_Y - 1, KINK + 4], [sx > 0 ? 44 : -40, KEEL_Y + 0.2, STEP0]);
  }
  // Stirnfläche des Kielmoduls mit dem Hangartor (Vorlage Frontansicht: rechteckige Öffnung unten mittig im Rumpf)
  {
    const pf = params(ZF);
    const outline = [[-pf.kw, pf.yk], [pf.kw, pf.yk], [pf.xj, pf.yj], [0, -pf.K], [-pf.xj, pf.yj]];
    const hole = [[-HX, FL - 0.4], [HX, FL - 0.4], [HX, CE], [-HX, CE]];
    const v2 = (a) => a.map(([x, y]) => new THREE.Vector2(x, y));
    const all = [...outline, ...hole];
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(v2(outline), [v2(hole)])) {
      B.tri('deckLo', [all[i][0], all[i][1], ZF], [all[j][0], all[j][1], ZF], [all[k][0], all[k][1], ZF], [0, 0, -1]);
    }
    // Torrahmen: dünn, bündig in der Haut
    B.box('frame', [-HX - 1.6, FL - 2, ZF - 0.5], [-HX, CE + 1, ZF + 0.3]);
    B.box('frame', [HX, FL - 2, ZF - 0.5], [HX + 1.6, CE + 1, ZF + 0.3]);
    B.box('frame', [-HX, CE, ZF - 0.5], [HX, CE + 1, ZF + 0.3]);
    B.box('frame', [-HX, FL - 2, ZF - 0.5], [HX, FL - 0.4, ZF + 0.3]);
  }

  // Zierplatten auf der Oberseite (Vorlage: erhöhte Felder entlang des Grats und große Seitenfelder)
  outlinedPatch(B, 'deckHi', topY, { z0: -292, z1: -240, xr: (z) => [-6 - (z + 292) * 0.08, 6 + (z + 292) * 0.08] }, 0.9, 4, 4);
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
  // Vorlage: flacher, langer Stufenbau. Niedrige Decks mit Fensterbändern, unregelmäßig versetzt, Fronten
  // pfeilförmig, Oberkanten abgeschrägt (hell), darunter ein dunkler Sims. Vorne der flache Keil über dem
  // Hangar, dahinter zwei dicht gestaffelte Decks, erst weit hinten das oberste Deck.
  const backZ = (x, zMax, m) => Math.min(zMax, chevZ(x) - m);
  // Konvexes Polygon um d nach außen (d < 0: nach innen) versetzen
  const offsetPoly = (plan, d) => {
    const P = plan.filter(([x, z], i) => { const [px, pz] = plan[(i + plan.length - 1) % plan.length]; return Math.hypot(x - px, z - pz) > 1e-6; });
    const n = P.length;
    let cx = 0, cz = 0;
    for (const [x, z] of P) { cx += x; cz += z; }
    cx /= n;
    cz /= n;
    const L = P.map(([ax, az], i) => {
      const [bx, bz] = P[(i + 1) % n];
      const l = Math.hypot(bx - ax, bz - az);
      const dx = (bx - ax) / l, dz = (bz - az) / l;
      let nx = dz, nz = -dx;
      if (nx * ((ax + bx) / 2 - cx) + nz * ((az + bz) / 2 - cz) < 0) { nx = -nx; nz = -nz; }
      return { px: ax + nx * d, pz: az + nz * d, dx, dz };
    });
    return P.map(([x, z], i) => {
      const a = L[(i + n - 1) % n], b = L[i];
      const den = a.dx * b.dz - a.dz * b.dx;
      if (Math.abs(den) < 1e-6) return [b.px, b.pz];
      const t = ((b.px - a.px) * b.dz - (b.pz - a.pz) * b.dx) / den;
      return [a.px + a.dx * t, a.pz + a.dz * t];
    });
  };
  // Schräge Kante zwischen zwei gleich langen Polygonen (unten lo auf ya, oben hi auf yb)
  const chamfer = (key, lo, ya, hi, yb) => {
    let cx = 0, cz = 0;
    for (const [x, z] of lo) { cx += x; cz += z; }
    cx /= lo.length;
    cz /= lo.length;
    for (let i = 0; i < lo.length; i++) {
      const j = (i + 1) % lo.length;
      const nr = [(lo[i][0] + lo[j][0]) / 2 - cx, 0, (lo[i][1] + lo[j][1]) / 2 - cz];
      const l = Math.hypot(nr[0], nr[2]) || 1;
      B.quad(key, [lo[i][0], ya, lo[i][1]], [lo[j][0], ya, lo[j][1]], [hi[j][0], yb, hi[j][1]], [hi[i][0], yb, hi[i][1]], [nr[0] / l, 1, nr[2] / l]);
    }
  };
  const terrace = (hw, y0, y1, front, zMax, m, ch = 2.4) => {
    // front: [[x, z], …] für x ≥ 0 von der Mitte nach außen (letzter Punkt bei x = hw)
    const plan = [];
    for (const [x, z] of front) plan.push([x, z]);
    for (const x of [hw, hw * 0.5, 0, -hw * 0.5, -hw]) plan.push([x, backZ(x, zMax, m)]);
    for (let i = front.length - 1; i >= 1; i--) plan.push([-front[i][0], front[i][1]]);
    // Wand mit Fensterbändern, dunkler Sims, helle Schräge, Deckplatte
    const yl = y1 - ch - 1.3;
    B.prism(plan, y0, yl, 'tWall', null);
    B.prism(offsetPoly(plan, 2.6), yl, y1 - ch, 'edge', 'edge');
    const lo = offsetPoly(plan, 1.0), hi = offsetPoly(plan, -ch * 1.3);
    chamfer('wall', lo, y1 - ch, hi, y1);
    B.prism(hi, y1 - 0.05, y1, null, 'deck');
    // Improvements 6d: umlaufende Simsstufen in der Wand (Vorlage: jede Terrasse fein in mehrere Decks gestuft,
    // die Pyramide wirkt dadurch vielstufig statt aus wenigen glatten Wänden)
    for (const f of yl - y0 > 12 ? [0.3, 0.62] : yl - y0 > 6 ? [0.45] : []) {
      const ym = yl - (yl - y0) * f;
      B.prism(offsetPoly(plan, 1.3), ym, ym + 0.8, 'edge', 'wall');
    }
    // Kollision: Vollbreite ab dem Frontpunkt, davor Streifen entlang der Bugspitze, hinten schmaler bis zur Heckkante
    const zf = front[front.length - 1][1];
    col([-hw, y0, zf], [hw, y1 - 0.2, backZ(hw, zMax, m)]);
    const zFront = (x) => {
      for (let i = 0; i < front.length - 1; i++) {
        const [xa, za] = front[i], [xb, zb] = front[i + 1];
        if (x <= xb) return lerp(za, zb, clamp((x - xa) / Math.max(xb - xa, 1e-6), 0, 1));
      }
      return zf;
    };
    for (const f of [0.1, 0.25, 0.5, 0.75, 1]) {
      const x = hw * f, zx = zFront(x);
      if (zf - zx > 2) col([-x, y0, zx], [x, y1 - 0.2, zf]);
    }
    for (const f of [0.3, 0.6, 0.85]) {
      const x = hw * f;
      if (backZ(x, zMax, m) - backZ(hw, zMax, m) > 2) col([-x, y0, backZ(hw, zMax, m)], [x, y1 - 0.2, backZ(x, zMax, m)]);
    }
    return plan;
  };
  // Höhen der Decks (Oberkante)
  const TY = [27, 39, 50, 60, 68];
  const BY = 84, BT = BY + 26; // Unter- und Oberkante des Brückenkörpers
  terrace(104, 6, TY[0], [[0, 30], [60, 36], [104, 48]], 236, 6);
  terrace(70, 8, TY[1], [[0, -34], [50, 14], [70, 18]], 240, 5);
  terrace(62, 16, TY[2], [[0, 16], [62, 19]], 204, 5);
  terrace(52, 24, TY[3], [[0, 25], [52, 29]], 224, 5);
  terrace(44, 32, TY[4], [[0, 62], [44, 66]], 208, 5);

  // Seitliche Module (Vorlage: vorspringende Blöcke mit schrägen Enden, in verschiedenen Höhen und Längen)
  // [x Wand, Vorsprung, y0, y1, z0, z1]
  for (const [xw, w, y0, y1, z0, z1] of [
    [70, 11, TY[0], TY[0] + 8, 62, 148],
    [70, 9, TY[0], TY[0] + 9.5, 154, 214],
    [62, 7, TY[1], TY[1] + 6, 108, 204],
    [52, 6, TY[2], TY[2] + 5, 38, 94],
    [44, 5, TY[3], TY[3] + 4.5, 120, 196],
  ]) {
    for (const sx of [1, -1]) {
      const pl = [[0, z0], [w, z0 + w * 0.8], [w, z1 - w * 0.5], [0, z1]].map(([x, z]) => [sx * (xw - 1 + x), z]);
      if (sx < 0) pl.reverse();
      B.prism(pl, y0, y1 - 1.2, 'tWall', null);
      B.prism(offsetPoly(pl, 0.8), y1 - 1.2, y1, 'edge', 'deck');
      col([Math.min(sx * (xw - 1), sx * (xw - 1 + w)), y0, z0], [Math.max(sx * (xw - 1), sx * (xw - 1 + w)), y1, z1]);
    }
  }

  // Turbolaser-Batterien neben den Aufbauten (Vorlage Draufsicht 2 × 4): achteckige Grundplatte mit dunklem Rand,
  // runder Zwillingsturm, Doppelrohre nach außen
  const batGeo = [];
  {
    const TG = turretGeometries(12, false);
    const S = 1.45; // Turmeinheiten → Modelleinheiten
    const oct = (r, h, x, y, z) => { const c = new THREE.CylinderGeometry(r, r, h, 8, 1, false); c.rotateY(Math.PI / 8); c.translate(x, y + h / 2, z); return c; };
    for (const sx of [1, -1]) {
      for (const z of [78, 102, 126, 150]) {
        const x = sx * 89, y = TY[0] + 0.3;
        B.geo('edge', oct(8.4, 0.7, x, y - 0.3, z));
        B.geo('wall', oct(7.4, 0.5, x, y + 0.4, z));
        const base = new THREE.Matrix4().makeTranslation(x, y + 0.9 - 3.0 * S, z)
          .multiply(new THREE.Matrix4().makeRotationY(-sx * Math.PI / 2))
          .multiply(new THREE.Matrix4().makeScale(S, S, S));
        const head = base.clone().multiply(new THREE.Matrix4().makeTranslation(0, HEAD_Y, 0));
        const brl = head.clone().multiply(new THREE.Matrix4().makeTranslation(0, BARREL_Y, 0)).multiply(new THREE.Matrix4().makeRotationX(0.06));
        for (const [grp, mtx] of [['head', head], ['barrels', brl]]) batGeo.push(TG[grp].clone().applyMatrix4(mtx));
      }
    }
  }

  // ---------- Oberflächendetails der Aufbauten (Vorlage: Terrassen mit Zusatzblöcken, Kästen und Fensterreihen) ----------
  const mirrorPlan = (pl) => pl.map(([x, z]) => [-x, z]).reverse();
  const pad = (plan, y, h, top = 'deckHi', side = 'dark') => {
    B.prism(plan, y, y + h, side, top);
    B.prism(mirrorPlan(plan), y, y + h, side, top);
  };
  // Erker an den Terrassenwänden (unterbrechen die Fensterbänder): [x Wand, y0, y1, [[z0, z1], …]]
  for (const [xw, y0, y1, spans] of [
    [104, 17, 24, [[64, 92], [166, 190]]],
    [70, 26, 34, [[168, 196]]],
    [62, 37, 43, [[30, 58], [200, 222]]],
    [52, 45, 51, [[60, 86], [204, 226]]],
    [44, 53, 58, [[90, 112], [150, 176]]],
  ]) {
    for (const [z0, z1] of spans) {
      for (const sx of [1, -1]) {
        const xa = sx > 0 ? xw - 1 : -xw - 3.2, xb = sx > 0 ? xw + 3.2 : -xw + 1;
        B.box('tWall', [xa, y0, z0], [xb, y1 - 1.2, z1], 'py');
        B.box('dark', [xa - 0.4, y1 - 1.2, z0 - 0.4], [xb + 0.4, y1, z1 + 0.4]);
        // senkrechte Rippen am Erker
        for (let z = z0 + 5; z < z1 - 2; z += 7) B.box('dark', [sx > 0 ? xb : xa - 0.6, y0 + 0.5, z], [sx > 0 ? xb + 0.6 : xa, y1 - 1.4, z + 1.2]);
        col([Math.min(xa, xb), y0, z0], [Math.max(xa, xb), y1, z1]);
      }
    }
  }
  // Keil über dem Hangar: erhöhte Felder und Kästen
  pad([[4, -18], [22, 0], [22, 10], [4, 10]], TY[1], 1.0);
  pad([[30, 4], [46, 12], [46, 16], [30, 16]], TY[1], 1.4, 'wall');
  pad([[56, 24], [66, 24], [66, 44], [56, 44]], TY[1], 2.0, 'wall');
  pad([[56, 150], [64, 150], [64, 210], [56, 210]], TY[1], 1.2);
  // Deck 3
  pad([[14, 21], [30, 21], [30, 24], [14, 24]], TY[2], 0.8);
  for (const z of [104, 136, 214]) pad([[48, z], [56, z], [56, z + 14], [48, z + 14]], TY[2], 2.0, 'wall');
  // Deck 4
  pad([[8, 34], [22, 36], [22, 46], [8, 46]], TY[3], 1.2);
  for (const z of [80, 108, 200]) pad([[34, z], [42, z], [42, z + 12], [34, z + 12]], TY[3], 1.8, 'wall');
  // Deck 5: flacher Dachaufsatz mit Schrägen und Aufbauten
  {
    const yr = TY[4];
    const roof = loftGeometry([
      { z: 80, pts: [[12, yr + 3.6], [22, yr], [-22, yr], [-12, yr + 3.6]] },
      { z: 164, pts: [[12, yr + 3.6], [22, yr], [-22, yr], [-12, yr + 3.6]] },
    ], {});
    B.geo('wall', roof);
    col([-17, yr, 80], [17, yr + 3.4, 164]);
    for (const [x, z, w, d, h] of [[0, 92, 10, 8, 1.4], [0, 116, 6, 16, 2.0], [-7, 142, 4, 8, 1.4], [7, 142, 4, 8, 1.4]]) B.box('dark', [x - w / 2, yr + 3.4, z - d / 2], [x + w / 2, yr + 3.4 + h, z + d / 2]);
    pad([[26, 82], [34, 84], [34, 102], [26, 102]], yr, 1.2);
    pad([[26, 170], [34, 170], [34, 200], [26, 200]], yr, 1.4, 'wall');
  }
  for (const [x, z, w, d, h, y] of [[0, 22.5, 12, 3, 1.4, TY[2]], [-38, 52, 7, 7, 2, TY[3]], [38, 52, 7, 7, 2, TY[3]]]) {
    B.box('wall', [x - w / 2, y, z - d / 2], [x + w / 2, y + h, z + d / 2]);
  }
  // Deck 1 außen (neben den Geschützbatterien)
  for (const sx of [1, -1]) B.box('wall', [sx > 0 ? 84 : -92, TY[0] + 0.3, 170], [sx > 0 ? 92 : -84, TY[0] + 2.5, 184]);
  // Improvements 6d: Antennenmasten mit Querträgern und kleine Schüsseln auf den oberen Decks (Vorlage: feine Spitzen
  // an der Pyramide), Kastenreihen und Leitungen an den Deckkanten
  for (const [x, y, z, h] of [[20, TY[3], 212, 11], [58, TY[2], 126, 8], [46, TY[1], 226, 9], [84, TY[0], 206, 7], [8, TY[4] + 3.4, 150, 9]]) {
    for (const sx of [1, -1]) {
      const xx = sx * x;
      B.box('dark', [xx - 0.6, y, z - 0.6], [xx + 0.6, y + 1.2, z + 0.6]);
      B.box('dark', [xx - 0.25, y + 1.2, z - 0.25], [xx + 0.25, y + h, z + 0.25]);
      for (const t of [0.55, 0.8]) B.box('dark', [xx - 2.2 * (1 - t * 0.5), y + h * t, z - 0.2], [xx + 2.2 * (1 - t * 0.5), y + h * t + 0.35, z + 0.2]);
    }
  }
  for (const [x, y, z, r] of [[58, TY[2], 170, 2.6], [34, TY[3], 216, 2.0], [86, TY[0], 218, 2.2]]) {
    const dish = new THREE.CylinderGeometry(r, r * 0.25, r * 0.55, 10, 1, false);
    for (const sx of [1, -1]) {
      B.box('dark', [sx * x - 0.4, y, z - 0.4], [sx * x + 0.4, y + 1.8, z + 0.4]);
      B.geo('wall', dish, new THREE.Matrix4().makeTranslation(sx * x, y + 2.2, z).multiply(new THREE.Matrix4().makeRotationZ(sx * 0.5)));
    }
  }
  // Kastenreihen entlang der Vorderkanten der Decks (über den Simsen, zwischen den Fensterbändern)
  for (const [hw, y, zf, zb] of [[62, TY[2], 22, 200], [52, TY[3], 31, 212], [44, TY[4], 70, 200]]) {
    for (let z = zf + 6; z < zb; z += 9) {
      if (Math.abs(z + 2.5 - 126) < 7 || Math.abs(z + 2.5 - 170) < 7) continue; // Mast und Schüssel auf Deck 3
      for (const sx of [1, -1]) B.box(z % 2 ? 'wall' : 'dark', [sx > 0 ? hw - 6.5 : -hw + 3, y, z], [sx > 0 ? hw - 3 : -hw + 6.5, y + 0.9 + ((z * 7) % 5) * 0.25, z + 5]);
    }
  }

  // ---------- Oberflächendetails des Keilrumpfs ----------
  // Kasten auf der Oberseite, folgt der Schräge (Unterkante knapp unter der tiefsten Ecke)
  const topBox = (key, x0, x1, z0, z1, h) => {
    const ys = [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].map(([x, z]) => topY(x, z));
    B.box(key, [x0, Math.min(...ys) - 0.3, z0], [x1, Math.max(...ys) + h, z1]);
  };
  // Plattenfelder entlang der Kanten (Vorlage Draufsicht: segmentiertes Band innerhalb des Randstreifens)
  for (let z = -290; z < 190; z += 30) {
    const z1 = z + 23;
    if (z1 > -100 && z < 34) continue; // dort liegen die großen Seitenfelder
    for (const sx of [1, -1]) {
      outlinedPatch(B, 'deckHi', topY, {
        z0: z, z1,
        xr: (zz) => {
          const p = params(zz);
          const a = Math.max(p.xi - 17, zz > 26 ? 104 : 4), b = p.xi - 3;
          return sx > 0 ? [a, Math.max(a + 1, b)] : [-Math.max(a + 1, b), -a];
        },
      }, 1.0, 2, 2);
    }
  }
  // Verstreute Kästen, Luken und Lüfter (symmetrisch)
  {
    const rr = rng(913);
    const mounts = [];
    for (const z of [-250, -160, -75, 30, 110, 170]) { const p = params(z); mounts.push([p.xi + p.ins * 0.5, z]); }
    const inSuper = (x, z) => (z > 26 && x < 108) || (x < 74 && z > -38 + (48 / 50) * x) || (x < 8 && z > -134 && z < -106);
    let placed = 0;
    for (let i = 0; i < 600 && placed < 46; i++) {
      const z = -300 + rr() * 490;
      const p = params(z);
      const w = 1.6 + rr() * 4, d = 2 + rr() * 6, h = 0.5 + rr() * 1.0;
      const x = 3 + rr() * Math.max(1, p.xi - 6 - w);
      if (x + w > p.xi - 1.5) continue;
      if (inSuper(x, z) || inSuper(x + w, z + d) || inSuper(x, z + d) || inSuper(x + w, z)) continue;
      if (mounts.some(([mx, mz]) => Math.abs(mx - x - w / 2) < 10 && Math.abs(mz - z - d / 2) < 10)) continue;
      const key = rr() < 0.5 ? 'dark' : 'wall';
      topBox(key, x, x + w, z, z + d, h);
      topBox(key, -x - w, -x, z, z + d, h);
      placed++;
    }
    // Unterseite: flache Kästen auf den V-Flächen
    const bBox = (key, x0, x1, z0, z1, h) => {
      const ys = [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].map(([x, z]) => botY(x, z));
      B.box(key, [x0, Math.min(...ys) - h, z0], [x1, Math.max(...ys) + 0.3, z1]);
    };
    placed = 0;
    for (let i = 0; i < 600 && placed < 26; i++) {
      const z = -300 + rr() * 480;
      const p = params(z);
      const w = 2 + rr() * 6, d = 2 + rr() * 8, h = 0.6 + rr() * 1.0;
      const xmin = (p.keel > 0 ? p.xj : 4) + 2;
      const x = xmin + rr() * Math.max(1, p.hw - p.d - 3 - w - xmin);
      if (x + w > p.hw - p.d - 2) continue;
      if (Math.hypot(x, z - Z_DOME) < 36) continue;
      if (z > 60 && z < 110 && x > 58 && x < 100) continue; // Geschützmulden
      if ([-200, -45, 85, 170].some((mz) => Math.abs(mz - z - d / 2) < 12 && Math.abs(x + w / 2 - (p.xj + (p.hw - p.xj) * 0.45)) < 16)) continue;
      const bk = rr() < 0.4 ? 'dark' : 'wall';
      bBox(bk, x, x + w, z, z + d, h);
      bBox(bk, -x - w, -x, z, z + d, h);
      placed++;
    }

    // Improvements 6d (Vorlage templates/Destroyer_Destroyed.mp4): Die Vorlage zeigt auf der ganzen Rumpfoberseite
    // dichte, kleinteilige Aufbauten – gestufte Kastengruppen, Rohrleitungen, eingelassene Gräben und Kanten. Bisher lagen
    // dort nur ~46 einzelne flache Kästen; die Fläche wirkte aus der Übersicht glatt. Alles läuft in die vorhandenen
    // Werkstoff-Eimer (keine zusätzlichen Zeichenaufrufe), ohne eigene Kollider (alles < 4 Einheiten hoch).
    const rg = rng(6401);
    const freeAt = (x, z, w, d, m = 10) =>
      !(inSuper(x, z) || inSuper(x + w, z + d) || inSuper(x, z + d) || inSuper(x + w, z)) &&
      !mounts.some(([mx, mz]) => Math.abs(mx - x - w / 2) < m && Math.abs(mz - z - d / 2) < m);
    const mBox = (key, x0, x1, z0, z1, h) => {
      topBox(key, x0, x1, z0, z1, h);
      topBox(key, -x1, -x0, z0, z1, h);
    };
    // 1) Kastengruppen: Grundkasten mit 1–3 höheren Aufsätzen und Lüfterrippen (wirken wie kleine Stufenbauten)
    let groups = 0;
    for (let i = 0; i < 3000 && groups < 100; i++) {
      const z = -318 + rg() * 505;
      const p = params(z);
      const w = 3 + rg() * 9, d = 3 + rg() * 12;
      const x = 2 + rg() * Math.max(1, p.xi - 4 - w);
      if (x + w > p.xi - 1 || !freeAt(x, z, w, d)) continue;
      const h = 1.1 + rg() * 0.8;
      // überwiegend hell (Vorlage: helle, plastisch schattierte Aufbauten, dunkel nur einzelne Kästen)
      const key = rg() < 0.75 ? 'wall' : 'dark';
      mBox(key, x, x + w, z, z + d, h);
      const k = 1 + Math.floor(rg() * 3);
      for (let j = 0; j < k; j++) {
        const w2 = w * (0.2 + rg() * 0.45), d2 = d * (0.2 + rg() * 0.45);
        const x2 = x + rg() * (w - w2), z2 = z + rg() * (d - d2);
        mBox(rg() < 0.6 ? 'deckHi' : 'dark', x2, x2 + w2, z2, z2 + d2, h + 0.6 + rg() * 1.8);
      }
      if (rg() < 0.35) for (let zz = z + 1; zz < z + d - 1; zz += 1.6) mBox('edge', x + 0.5, x + w - 0.5, zz, zz + 0.6, h + 0.25);
      groups++;
    }
    // 2) Rohrleitungen längs der Oberseite mit Schellen (Vorlage: dunkle Leitungen zwischen den Kastengruppen)
    const pipe = (x, za, zb, r) => {
      for (let z = za; z < zb; z += 16) {
        const z1 = Math.min(zb, z + 16);
        if (!freeAt(x - r, z, 2 * r, z1 - z, 6)) continue;
        const y0 = topY(x, z) + r + 0.2, y1 = topY(x, z1) + r + 0.2;
        const L = Math.hypot(z1 - z, y1 - y0);
        const c = new THREE.CylinderGeometry(r, r, L, 6, 1, true);
        c.rotateX(Math.PI / 2 - Math.atan2(y1 - y0, z1 - z));
        for (const sx of [1, -1]) {
          B.geo('dark', c, new THREE.Matrix4().makeTranslation(sx * x, (y0 + y1) / 2, (z + z1) / 2));
          B.box('wall', [sx * x - r - 0.4, Math.min(y0, y1) - r - 0.3, z + 7.4], [sx * x + r + 0.4, Math.max(y0, y1) + r * 0.5, z + 8.6]);
        }
      }
    };
    for (const [x, za, zb, r] of [[11, -300, -140, 0.8], [13.2, -300, -140, 0.55], [40, -200, -110, 0.7], [70, -60, 20, 0.7], [72, -60, 20, 0.5], [118, 40, 186, 0.8], [121, 40, 186, 0.55]]) pipe(x, za, zb, r);
    // 3) Gräben und Kanten: dunkle Fugenlinien parallel zu den Vorderkanten und quer über die Decks
    for (const f of [0.42, 0.6, 0.8]) {
      const pts = [];
      for (let z = -320; z <= 190; z += 34) pts.push([params(z).hw * f, z]);
      for (let i = 0; i < pts.length - 1; i++) {
        const [xa, za] = pts[i], [xb, zb] = pts[i + 1];
        if (!freeAt(Math.min(xa, xb), za, Math.abs(xb - xa) + 0.1, zb - za, 0)) continue;
        for (const sx of [1, -1]) surfaceRibbon(B, 'edge', topY, [sx * xa, za], [sx * xb, zb], 1.3, 0.18, 4);
      }
    }
    for (let z = -296; z < 190; z += 38) {
      const p = params(z);
      let x1 = 4;
      while (x1 < p.xi - 4 && !inSuper(x1 + 4, z)) x1 += 4;
      if (x1 - 4 < 12) continue;
      for (const sx of [1, -1]) surfaceRibbon(B, 'edge', topY, [sx * 4, z], [sx * (x1 - 2), z], 1.1, 0.18, Math.max(2, Math.round(x1 / 12)));
    }
  }
  // Erhöhte Abschnitte im Seitengraben (Vorlage Seitenansicht: hellere Blöcke im Fensterband)
  for (const [z0, z1] of [[-176, -112], [-60, -30], [8, 26], [120, 150]]) {
    for (const sx of [1, -1]) {
      const n = 6;
      for (let i = 0; i < n; i++) {
        const za = lerp(z0, z1, i / n), zb = lerp(z0, z1, (i + 1) / n);
        const pa = params(za), pb = params(zb);
        const e = Math.min(pa.E, pb.E) - Math.max(pa.lip, pb.lip) - 0.4;
        const xa = sx * (pa.hw - 1.4), xb = sx * (pb.hw - 1.4);
        const xa0 = sx * (pa.hw - pa.d), xb0 = sx * (pb.hw - pb.d);
        B.quad('wall', [xa, -e, za], [xb, -e, zb], [xb, e, zb], [xa, e, za], [sx, 0, 0]);
        B.quad('dark', [xa0, e, za], [xb0, e, zb], [xb, e, zb], [xa, e, za], [0, 1, 0]);
        B.quad('dark', [xa0, -e, za], [xb0, -e, zb], [xb, -e, zb], [xa, -e, za], [0, -1, 0]);
        if (i === 0) B.quad('dark', [xa0, -e, za], [xa, -e, za], [xa, e, za], [xa0, e, za], [0, 0, -1]);
        if (i === n - 1) B.quad('dark', [xb0, -e, zb], [xb, -e, zb], [xb, e, zb], [xb0, e, zb], [0, 0, 1]);
      }
    }
  }
  // Spitze des Bugs: kleiner Aufbau auf dem Grat
  B.box('wall', [-2.5, topY(0, -120) - 0.5, -130], [2.5, topY(0, -120) + 2.2, -110]);

  // Hals des Brückenturms und Rückenfinne (Vorlage Seitenansicht: lange Schräge von der Brückenoberkante zum Heck)
  B.prism([[-12, 156], [12, 156], [14, 190], [-14, 190]], TY[4] - 2, BY + 4, 'tWall', null);
  col([-12, TY[4] - 2, 158], [12, BY + 2, 188]);
  {
    const R0 = 188, R1 = 259, top = (z) => lerp(BT - 1, 40, (z - R0) / (R1 - R0));
    const ramp = loftGeometry([
      { z: R0, pts: [[14, BT - 1], [14, TY[4] - 8], [-14, TY[4] - 8], [-14, BT - 1]] },
      { z: R1, pts: [[24, 40], [24, 28], [-24, 28], [-24, 40]] },
    ], {});
    B.geo('wall', ramp);
    // dunkle Leiste auf dem Grat der Finne
    const rib = loftGeometry([
      { z: R0 + 10, pts: [[3, top(R0 + 10) + 1.2], [3, top(R0 + 10) - 1], [-3, top(R0 + 10) - 1], [-3, top(R0 + 10) + 1.2]] },
      { z: R1 - 4, pts: [[3, top(R1 - 4) + 1.2], [3, top(R1 - 4) - 1], [-3, top(R1 - 4) - 1], [-3, top(R1 - 4) + 1.2]] },
    ], {});
    B.geo('dark', rib);
    for (let z = R0 + 10; z < R1 - 4; z += 10) {
      const t = (z - R0) / (R1 - R0);
      col([-lerp(14, 24, t) + 1, lerp(TY[4] - 8, 28, t), z - 10], [lerp(14, 24, t) - 1, top(z + 10), z]);
    }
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
    B.box('edge', [x - r - 4, y - r - 4, z0], [x + r + 4, y + r + 4, zFace + 2]);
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
  {
    // Kragen (flache Halbkugel) mit radialen Rippen, darunter die eigentliche Kuppel
    const collar = new THREE.SphereGeometry(30, 32, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    B.geo('dark', collar, new THREE.Matrix4().makeTranslation(0, KEEL_Y2, Z_DOME).multiply(new THREE.Matrix4().makeScale(1, 0.3, 1)));
    const ySh = (r) => KEEL_Y2 - 9 * Math.sqrt(Math.max(0, 1 - (r / 30) ** 2)) - 0.35;
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * Math.PI * 2, c = Math.cos(a0), sn = Math.sin(a0);
      const w = 0.8;
      for (let k = 0; k < 4; k++) {
        const r0 = 20 + k * 2.5, r1 = r0 + 2.5;
        const P = (r, o) => [c * r - sn * o, ySh(r), Z_DOME + sn * r + c * o];
        B.quad('wall', P(r0, -w), P(r0, w), P(r1, w), P(r1, -w), [0, -1, 0]);
      }
    }
    const ring = new THREE.TorusGeometry(20.5, 0.9, 6, 32);
    ring.rotateX(Math.PI / 2);
    B.geo('wall', ring, new THREE.Matrix4().makeTranslation(0, ySh(20.5) + 0.2, Z_DOME));
    const inner = new THREE.Mesh(new THREE.SphereGeometry(19, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), domeMat);
    inner.scale.set(1, 0.62, 1);
    inner.position.set(0, KEEL_Y2 - 2.5, Z_DOME);
    g.add(inner);
    col([-13, KEEL_Y2 - 14, Z_DOME - 13], [13, KEEL_Y2 - 4, Z_DOME + 13]);
    col([-21, KEEL_Y2 - 7, Z_DOME - 21], [21, KEEL_Y2, Z_DOME + 21]);
  }

  // ---------- Haupthangar im Rumpf: Tunnel im Kielmodul, Tor vorn (−Z), dahinter die Halle ----------
  // Der Rumpf ist innen hohl; Boden, Wände und Decke liegen vollständig unter der Rumpfhaut.
  const T = 1.4; // Wandstärke der Innenverkleidung
  {
    // Tunnel (ZF … ZT): Boden, Decke, Wände
    B.box('hangar', [-HX, FL - T, ZF], [HX, FL, ZT]);
    B.box('hangarDark', [-HX, CE, ZF], [HX, CE + T, ZT]);
    // Halle (ZT … HZ1): Boden, Decke, Wände, Rückwand
    B.box('hangar', [-HXH, FL - T, ZT], [HXH, FL, HZ1]);
    B.box('hangarDark', [-HXH, CEH, ZT], [HXH, CEH + T, HZ1]);
    B.box('hangarDark', [-HXH, FL, HZ1], [HXH, CEH + T, HZ1 + 2.6]);
    // Stirnwand der Halle neben und über dem Tunnel
    for (const sx of [-1, 1]) B.box('hangarDark', [sx < 0 ? -HXH : HX, FL, ZT - T], [sx < 0 ? -HX : HXH, CEH + T, ZT]);
    B.box('hangarDark', [-HX, CE + T, ZT - T], [HX, CEH + T, ZT]);
    for (const sx of [-1, 1]) {
      const xi = HX * sx, xo = (HX + T) * sx;
      B.box('hangarDark', [Math.min(xi, xo), FL, ZF], [Math.max(xi, xo), CE + T, ZT]);
      const hi = HXH * sx, ho = (HXH + T) * sx;
      B.box('hangarDark', [Math.min(hi, ho), FL, ZT], [Math.max(hi, ho), CEH + T, HZ1]);
      // Lichtbänder an den Wänden
      const lx = sx * (HX - 0.05);
      B.box('hangarLight', [Math.min(lx, lx - sx * 0.4), FL + 3, ZF + 2], [Math.max(lx, lx - sx * 0.4), FL + 4.4, ZT - 2]);
      const hx = sx * (HXH - 0.05);
      B.box('hangarLight', [Math.min(hx, hx - sx * 0.4), FL + 4, ZT + 2], [Math.max(hx, hx - sx * 0.4), FL + 5.6, HZ1 - 4]);
      B.box('hangarLight', [Math.min(hx, hx - sx * 0.4), CEH - 6, ZT + 2], [Math.max(hx, hx - sx * 0.4), CEH - 4.6, HZ1 - 4]);
    }
  }
  // Kollider der Innenverkleidung (der Rumpf ist innen hohl, daher nicht nur über die ausgesparten Rumpfquader)
  col([-HX - 3, FL - 1.8, ZF], [HX + 3, FL, ZT]);
  col([-HX - 3, CE, ZF], [HX + 3, CE + 3, ZT]);
  col([HX, FL, ZF], [HX + 3, CE, ZT]);
  col([-HX - 3, FL, ZF], [-HX, CE, ZT]);
  col([-HXH - 3, FL - 1.8, ZT], [HXH + 3, FL, HZ1 + 3]);
  col([-HXH - 3, CEH, ZT], [HXH + 3, CEH + 3, HZ1 + 3]);
  col([HXH, FL, ZT], [HXH + 3, CEH, HZ1 + 3]);
  col([-HXH - 3, FL, ZT], [-HXH, CEH, HZ1 + 3]);
  col([-HXH, FL, HZ1], [HXH, CEH, HZ1 + 3]);
  col([HX, FL, ZT - 3], [HXH, CEH, ZT]);
  col([-HXH, FL, ZT - 3], [-HX, CEH, ZT]);
  col([-HX, CE, ZT - 3], [HX, CEH, ZT]);
  for (let z = ZF + 14; z < HZ1 - 10; z += 24) {
    const y = FL + 0.2;
    B.box('hangarLight', [-7, y, z - 2.2], [7, y + 0.4, z + 2.2]);
    const xs = z < ZT ? 14 : 24;
    for (const x of [-xs, xs]) B.box('hangarDark', [x - 2.2, y, z - 3], [x + 2.2, y + 3.2, z + 3]);
  }
  // Hangarlicht: nur Markierungen. Das Spiel hält eine feste Zahl Punktlichter in der Szene und setzt sie an die
  // Marker des nächsten Zerstörers – sonst ändert jeder eintreffende Zerstörer die Lichtzahl, und three.js übersetzt
  // alle beleuchteten Shader neu (das waren die großen Ruckler im Gefecht, Improvements 6).
  const lightMarker = (intensity, distance, x, y, z) => {
    const m = new THREE.Object3D();
    m.position.set(x, y, z);
    m.userData.lightSpec = { color: 0xff6a30, intensity, distance, decay: 1.2 };
    m.userData.level = 1;
    g.add(m);
    return m;
  };
  lightMarker(5, 220, 0, FL + 14, (ZT + HZ1) / 2);
  lightMarker(3.5, 120, 0, FL + 9, ZF + 20);

  // Kraftfeld im Tor, wie am Ausgang der eigenen Träger (blaues Wabenfeld)
  const mouthZ = ZF - 0.2;
  const mouthY0 = FL + 0.3;
  const mouthY1 = CE - 0.2;
  const mouthX = HX - 1.7;
  const ffMat = forceFieldMaterial();
  ffMat.uniforms.size.value.set(mouthX * 1.3, (mouthY1 - mouthY0) * 1.1);
  const ff = new THREE.Mesh(new THREE.PlaneGeometry(mouthX * 2, mouthY1 - mouthY0), ffMat);
  ff.position.set(0, (mouthY0 + mouthY1) / 2, mouthZ);
  ff.renderOrder = 5;
  g.add(ff);
  const hangarShield = {
    mesh: ff,
    set(level, flicker, t) {
      ffMat.uniforms.level.value = level;
      ffMat.uniforms.flicker.value = flicker;
      ffMat.uniforms.time.value = t;
      ff.visible = level > 0.02;
    },
  };

  // Reaktor steht im hinteren Teil der Halle
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, FL + 11, HZ1 - 16);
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
  pyl.translate(0, -8.2, 0);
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
  // Batterietürme (glatte Rundungen, Vertexfarben ohne Fenstertextur, ein Mesh)
  g.add(new THREE.Mesh(mergeGeometries(batGeo), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.55, roughness: 0.55 })));

  // ---------- Teilsysteme ----------
  // Brücke (T-förmiger Querbalken auf kurzem Hals) mit Fensterband und Sensorträger
  const bridgeGroup = new THREE.Group();
  bridgeGroup.name = 'bridge';
  {
    // Querschnitt (Vorlage Frontansicht): oben breit, unten stark abgeschrägt
    const hex = (hw, yb, yt) => {
      const ym = yb + (yt - yb) * 0.62;
      return [[hw - 6, yt], [hw, ym], [hw - 20, yb], [-hw + 20, yb], [-hw, ym], [-hw + 6, yt]];
    };
    // Vorlage Seitenansicht: tiefer, flacher Brückenkörper mit schräger Front- und Heckfläche
    const body = loftGeometry([
      { z: 140, pts: hex(48, BY + 12, BT - 0.5) },
      { z: 148, pts: hex(56, BY, BT) },
      { z: 190, pts: hex(56, BY, BT) },
      { z: 200, pts: hex(46, BY + 8, BT - 2) },
    ], { unit: 34 });
    bridgeGroup.add(new THREE.Mesh(body, mats.wall));
    const BB = new Buckets(units);
    // Deckplatte, Sensorträger, Antennen
    // Vorlage Draufsicht: Brücke als klar abgesetzte, dunklere Deckplatte mit hellem Rahmen und dunkler Außenkante
    const yd = BT + 1.4;
    const brPlan = [[-43, 143], [43, 143], [50, 151], [50, 189], [43, 197], [-43, 197], [-50, 189], [-50, 151]];
    BB.prism(offsetPoly(brPlan, 1.6), BT - 0.1, BT + 0.5, 'edge', 'edge');
    BB.prism(brPlan, BT + 0.5, BT + 0.9, 'dark', 'deckHi');
    BB.prism(offsetPoly(brPlan, -3.2), BT + 0.9, yd, 'edge', 'bridgeDeck');
    // Sensorbalken quer über die Platte (Vorlage: langer Steg mit Querrippen) und Lukenreihe
    BB.box('wall', [-31, yd, 169.5], [31, yd + 1.3, 173.5]);
    for (let x = -29; x <= 29; x += 4) BB.box('edge', [x - 0.6, yd + 1.3, 169.9], [x + 0.6, yd + 1.7, 173.1]);
    for (const x of [-24, -12, 12, 24]) BB.box('edge', [x - 3, yd, 150], [x + 3, yd + 0.5, 155]);
    BB.box('wall', [-14, yd, 164], [14, yd + 3, 184]);
    BB.box('dark', [-9, yd + 3, 168], [9, yd + 4.6, 180]);
    for (const x of [-10, -4, 4, 10]) BB.box('dark', [x - 0.4, yd + 3, 174], [x + 0.4, yd + 11.6, 174.8]);
    BB.box('dark', [-16, yd + 11.2, 173.8], [16, yd + 12, 175]);
    // Kästen auf der Deckplatte (Vorlage Draufsicht)
    for (const sx of [1, -1]) {
      BB.box('wall', [sx * 20 - 5, yd, 182], [sx * 20 + 5, yd + 1.7, 192]);
      BB.box('dark', [sx * 30 - 3, yd, 174], [sx * 30 + 3, yd + 1.3, 188]);
    }
    // Seitliche Fensterbänder der Brückenflügel
    BB.box('trench', [-56.4, BY + 10.5, 152], [-55.6, BY + 15.5, 186]);
    BB.box('trench', [55.6, BY + 10.5, 152], [56.4, BY + 15.5, 186]);
    BB.build(bridgeGroup, mats);
    const bw = windowGridTextures(28, 1, { pw: 40, ph: 44, frame: '#3a3e46', litProb: 0.8, seed: 23 });
    const win = new THREE.Mesh(
      new THREE.PlaneGeometry(84, 7),
      new THREE.MeshStandardMaterial({ map: bw.map, emissive: 0xffffff, emissiveMap: bw.emissive, emissiveIntensity: 1.5, metalness: 0.7, roughness: 0.15 })
    );
    win.position.set(0, BY + 19.2, 139.8);
    win.rotation.y = Math.PI;
    bridgeGroup.add(win);
  }
  g.add(bridgeGroup);
  col([-54, BY + 1, 150], [54, BT - 0.5, 188]);
  col([-46, BY + 13, 141], [46, BT - 1, 150]);
  col([-46, BY + 9, 188], [46, BT - 3, 199]);

  // Schildgeneratoren: zwei Kuppeln auf Sockeln an den Brückenflügeln
  const shieldGens = [];
  const domeGeo = new THREE.IcosahedronGeometry(8.5, 2);
  for (const sx of [-1, 1]) {
    const dg = new THREE.Group();
    dg.name = 'shieldGen';
    const x = sx * 42, z = 162;
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 5.6, 6, 12), mats.dark);
    ped.position.set(x, BT + 3.5, z);
    dg.add(ped);
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.set(x, BT + 12.4, z);
    dg.add(dome);
    g.add(dg);
    shieldGens.push({ object: dg, center: new THREE.Vector3(x, BT + 10.5, z), radius: 11.5 });
    col([x - 5.8, BT + 1, z - 5.8], [x + 5.8, BT + 18, z + 5.8]);
  }

  // Schildprojektoren am Sturz des vorderen Tors (angreifbar, sobald das Kraftfeld fällt)
  const hangarGroup = new THREE.Group();
  hangarGroup.name = 'hangarSystem';
  {
    const HB = new Buckets(units);
    // Projektoren hängen unter der Tunneldecke direkt hinter dem Tor
    const zc = ZF + 3.5;
    HB.box('dark', [-18, CE - 1.6, zc - 2.4], [18, CE, zc + 2.4]);
    HB.box('wall', [-13, CE - 2.8, zc - 1.8], [13, CE - 1.6, zc + 1.8]);
    HB.box('frame', [-15, CE - 3.2, zc - 2.5], [15, CE - 2.8, zc - 2.0]);
    HB.build(hangarGroup, mats);
    const projGeo = [];
    for (const x of [-10, 0, 10]) {
      const c = new THREE.CylinderGeometry(1.2, 1.7, 1.8, 12);
      c.translate(x, CE - 3.7, zc);
      projGeo.push(c);
    }
    hangarGroup.add(new THREE.Mesh(mergeGeometries(fixAttrs(projGeo)), mats.nozzle));
    const sp = glowSprite(0x7ec8ff, 14);
    sp.position.set(0, CE - 5, zc - 1);
    hangarGroup.add(sp);
  }
  g.add(hangarGroup);

  // ---------- Kollisionsquader des Keilrumpfs ----------
  // Hangar (Tunnel + Halle) ist aus dem Rumpfkollider ausgespart; Boden bleibt als 1,8 dicke Platte
  const cavities = [
    [[-HX, FL, ZF], [HX, CE, ZT]],
    [[-HXH, FL, ZT], [HXH, CEH, HZ1]],
  ];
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
  const SL = [-310, -270, -235, -210, ZF, -170, KINK, -125, -100, -78, -56, STEP0, STEP1, -10, 15, 45, 75, FLAT1, 120, KEEL_END, 170, 200];
  for (let i = 0; i < SL.length - 1; i++) {
    const za = SL[i], zb = SL[i + 1];
    const pa = params(za, notchAt(za, false)), pb = params(zb, notchAt(zb, false));
    const hw = Math.min(pa.hw, pb.hw);
    const tY = (x) => Math.min(topY(x, za, pa), topY(x, zb, pb));
    const bY = (x) => Math.max(botY(x, za, pa), botY(x, zb, pb));
    // Seitengraben-Band
    const e = Math.min(pa.E - pa.lip, pb.E - pb.lip);
    if (hw > 8) pushCut([-(hw - Math.max(pa.d, pb.d)), -e, za], [hw - Math.max(pa.d, pb.d), e, zb]);
    for (const f of hw > 30 ? [0.16, 0.32, 0.48, 0.63, 0.77, 0.88, 0.96] : [0.4, 0.8]) {
      const x = hw * f;
      const t = tY(x), b = bY(x);
      if (t - b > 1) pushCut([-x, b, za], [x, t, zb]);
    }
  }
  // Pfeilförmiges Heckstück
  for (const [za, zb] of [[200, 208], [208, 216], [216, 224], [224, 232], [232, 240], [240, 248], [248, 256]]) {
    const L = HW_END * (1 - (zb - CORNER) / (STERN - CORNER)) * 0.98;
    for (const f of [0.3, 0.6, 0.82, 0.97]) {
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
  turretMounts.push({ pos: [-96, TY[0] + 0.3, 196], up: [0, 1, 0] }, { pos: [96, TY[0] + 0.3, 196], up: [0, 1, 0] });
  turretMounts.push({ pos: [-57, TY[2] + 0.3, 62], up: [0, 1, 0] }, { pos: [57, TY[2] + 0.3, 62], up: [0, 1, 0] });
  // Seitengraben (Wand des Grabens)
  for (const z of [-90, -20, 100]) {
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
  g.userData.hangar = { min: new THREE.Vector3(-HXH + 2, FL + 0.3, ZF), max: new THREE.Vector3(HXH - 2, CEH - 2, HZ1) };
  g.userData.hangarDoor = { z: mouthZ, minX: -mouthX, maxX: mouthX, minY: mouthY0, maxY: mouthY1 };
  g.userData.forceField = hangarShield;
  g.userData.reactor = { group: reactorGroup, core: reactorCore, mat: coreMat, glow: rGlow, radius: 9 };
  g.userData.launch = {
    pos: new THREE.Vector3(0, FL + 5, ZT + 10),
    dir: new THREE.Vector3(0, 0, -1),
    spread: new THREE.Vector3(10, 1.2, 8),
  };
  g.userData.turretMounts = turretMounts;
  g.userData.subsystems = {
    bridge: { object: bridgeGroup, center: new THREE.Vector3(0, BY + 13, 170), radius: 32 },
    shieldGens,
    hangarSystem: { object: hangarGroup, center: new THREE.Vector3(0, CE - 3, ZF + 3.5), radius: 14 },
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
