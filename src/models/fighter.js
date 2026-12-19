// Jäger der eigenen Staffel „X-90 Spearhead“ (Vorlagen templates/Jaeger_ausgeklappt.jpg, templates/Jaeger_zusammengeklappt.jpg).
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m. Länge ≈12,5 m (Nase z=−6,62 … Düsen z=+5,9), Spannweite offen ≈12,7 m, zu ≈13,2 m.
// Aufbau: Rumpf als ein Mesh mit gemaltem Atlas (Ober-, Unter-, Seiten-, Front- und Heckprojektion; stumpfe, facettierte Nase,
// gerippter Rücken), getönte Rauchglas-Haube (Glas + Rahmen, darunter Instrumentenbrett mit Leuchtanzeigen und Sitz) und je Flügelviertel EIN zusammengeführtes Mesh (trapezförmiger Flügel, Wurzelverkleidung,
// Triebwerk mit Lüfterschaufeln und Sechseckdüse, Kanone mit Mündungsdorn) mit gemeinsamem Atlas; obere und untere Flügel haben
// je eine eigene (geteilte) Geometrie mit unterschiedlichem Grundriss. Geometrien und Texturen werden zwischen allen Instanzen geteilt; Materialien bekommt jede Instanz
// selbst, weil Wracks ihre Materialfarbe verändern.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, glowSprite, loftGeometry } from '../models.js';

// ---------- Lackierungen ----------
const BASE = {
  hull: '#e8eaec', hull2: '#cfd4d9', panel: 'rgba(70,78,88,0.55)', panelLight: 'rgba(255,255,255,0.55)',
  nose: '#6a7179', noseDark: '#4a5058', accent: '#ec8a2e', blue: '#5f87a3', blueDark: '#4b6d86',
  dark: '#41464d', darker: '#272b30', metal: '#9097a0', edge: '#aab1b9', engRear: '#555b63',
  lip: '#8fb6d6', glowCol: '#7cc8f0', glowEm: '#1d6fb8', flame: 0x55bbff,
  glass: 0x232c33, glassEm: 0x040607, frame: 0x9da4ab, dash: '#ff7c1a', seatLight: '#ffb040',
};
const PALETTES = {
  leader: BASE,
  wing: { ...BASE, accent: '#d8402a' },
  // Blaugraue Reiseflug-Lackierung wie templates/Jaeger_zusammengeklappt.jpg (optional, Variante 'grau')
  grau: {
    ...BASE, hull: '#e1e4e7', hull2: '#ccd1d6', nose: '#c3c8cd', noseDark: '#9ba2a9', accent: '#8ea6be',
    blue: '#93a9c0', blueDark: '#7a91a9', engRear: '#80878f', lip: '#a9b8c6',
  },
  enemy: {
    ...BASE, hull: '#5c6169', hull2: '#4c5158', panel: 'rgba(20,22,26,0.6)', panelLight: 'rgba(255,255,255,0.12)',
    nose: '#2c2f35', noseDark: '#1f2226', accent: '#d02a2a', blue: '#8a2a30', blueDark: '#6a2025',
    dark: '#24272c', darker: '#16181b', metal: '#4f545c', edge: '#454a52', engRear: '#33373d',
    lip: '#a04040', glowCol: '#ffb0a0', glowEm: '#ff5a40', flame: 0xff3a22,
    glass: 0x3a0c0c, glassEm: 0x300606, frame: 0x4a4f57, seatLight: '#ff4030', dash: '#ff4030',
  },
};

// ---------- Maße ----------
const FOIL_OPEN = 0.32; // rad je Flügel (~18,3°) – X-Stellung
const FOIL_CLOSED = 0.015; // flach (Reiseflug); obere und untere Flügel liegen knapp übereinander
const PIV = { x: 0.8, y: 0.12 }; // Drehachse der Flügel im Rumpf
const QOFF = 0.45; // Versatz des Flügelviertels zur Drehachse (Viertel-Koordinaten x − QOFF = Drehpunkt-Koordinaten)
const ENG = { x: 1.58, y: 0.55 }; // Triebwerksachse im Flügelviertel (kanonisch: oben rechts)
const GUN = { x: 6.0, y: 0.22 }; // Kanonenachse an der Flügelspitze
const MUZZLE_Z = -2.47;
const WING_TIP = 5.88;
// Trapezförmiger Grundriss je Flügelpaar: Vorder- und Hinterkante als Polylinie [x, z] von der Wurzel zur Spitze.
// Obere Flügel schlanker mit stark vorgezogener Hinterkante, untere Flügel tiefer – von oben ragt der untere
// Flügel vor dem oberen hervor, von unten zeigt sich die breite Fläche (Vorlage Drauf- und Unteransicht).
// Die Vorderkante des unteren Flügels läuft gerade (ohne Knick) von der Wurzel zur Spitze und bleibt am Triebwerk hinter dem Lüfter.
const PLAN = {
  upper: { le: [[0, 1.45], [WING_TIP, 2.22]], te: [[0, 4.95], [WING_TIP, 3.36]] },
  lower: { le: [[0, 1.55], [WING_TIP, 1.02]], te: [[0, 4.9], [WING_TIP, 3.32]] },
};
const lerpX = (pts, x) => {
  let i = 0;
  while (i < pts.length - 2 && x > pts[i + 1][0]) i++;
  const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
  return z0 + ((z1 - z0) * (x - x0)) / (x1 - x0);
};
const wingT = (x) => 0.19 - (0.05 * x) / WING_TIP; // halbe Flügeldicke (Wurzel 38 cm, Spitze 28 cm)
const WING_FLOOR = -0.105; // Unterseite der Flügelplatte (kanonisch): zugeklappt bleibt Luft zum Gegenflügel
const WING_ROOT = 0.48; // Flügelwurzel (knapp außerhalb der Drehachse, im Rumpf verborgen)
const wingTop = (x) => WING_FLOOR + 2 * wingT(x);
// Wurzelverkleidung zwischen Triebwerk und Flügel: [x, Vorderkante, Hinterkante, Höhe]
const fairing = (pl) => [
  [1.45, lerpX(pl.le, 1.45) + 0.1, lerpX(pl.te, 1.45) - 0.08, 0.6],
  [3.05, lerpX(pl.le, 3.05) + 0.2, lerpX(pl.te, 3.05) - 0.06, wingTop(3.05) + 0.03],
];

// Rumpfquerschnitte: [z, hw, yc, hs, tw, yt, sw, ys, bw, yb, ti, yw]
// hw/yc/hs = Seitenkante (halbe Breite, Mitte, halbe Höhe), tw/yt = Oberkante, sw/ys = Schulter,
// bw/yb = Unterseite, ti/yw = innerer Oberpunkt (im Cockpit: Wanne, dahinter: erhabener Rücken).
const HULL = [
  [-6.62, 0.27, 0, 0.03, 0.14, 0.07, 0.235, 0.05, 0.16, -0.05, 0.05, 0.075],
  [-6.42, 0.39, 0, 0.05, 0.21, 0.16, 0.35, 0.11, 0.25, -0.15, 0.07, 0.165],
  [-5.7, 0.55, 0, 0.07, 0.3, 0.3, 0.495, 0.2, 0.34, -0.31, 0.09, 0.3],
  [-4.75, 0.685, 0, 0.09, 0.35, 0.44, 0.62, 0.29, 0.42, -0.46, 0.11, 0.44],
  [-3.5, 0.79, 0, 0.1, 0.37, 0.56, 0.69, 0.37, 0.46, -0.53, 0.12, 0.56],
  [-2.2, 0.89, 0, 0.11, 0.47, 0.7, 0.79, 0.45, 0.55, -0.58, 0.15, 0.7],
  [-1.26, 0.99, 0, 0.12, 0.67, 0.735, 0.9, 0.5, 0.61, -0.62, 0.3, 0.735],
  [-1.18, 0.995, 0, 0.12, 0.67, 0.735, 0.905, 0.5, 0.61, -0.625, 0.5, 0.46],
  [0.4, 1.12, 0, 0.14, 0.67, 0.76, 1.03, 0.52, 0.68, -0.72, 0.5, 0.46],
  [0.48, 1.12, 0, 0.15, 0.58, 0.86, 1.03, 0.53, 0.68, -0.73, 0.3, 0.88],
  [1.25, 1.12, 0, 0.2, 0.58, 1.02, 1.02, 0.62, 0.68, -0.98, 0.42, 1.1],
  [4.45, 1.12, 0, 0.2, 0.58, 1.0, 1.02, 0.6, 0.68, -0.96, 0.42, 1.08],
  [5.05, 0.95, 0, 0.16, 0.5, 0.84, 0.86, 0.52, 0.56, -0.8, 0.36, 0.9],
];
const hullAt = (z, k) => {
  for (let i = 0; i < HULL.length - 1; i++) {
    const a = HULL[i], b = HULL[i + 1];
    if (z <= b[0]) {
      const t = Math.max(0, (z - a[0]) / (b[0] - a[0]));
      return a[k] + (b[k] - a[k]) * t;
    }
  }
  return HULL[HULL.length - 1][k];
};

// Haube: z, Sockel (halbe Breite, Höhe), Schulter [x, y], Scheitel [x, y]
const CANOPY = [
  { z: -2.05, b: 0.3, by: 0.715, s: [0.2, 0.76], t: [0.07, 0.775] },
  { z: -1.25, b: 0.665, by: 0.73, s: [0.575, 0.97], t: [0.31, 1.08] },
  { z: -0.3, b: 0.69, by: 0.735, s: [0.605, 1.03], t: [0.37, 1.15] },
  { z: 0.62, b: 0.66, by: 0.76, s: [0.575, 1.01], t: [0.35, 1.12] },
  { z: 0.92, b: 0.52, by: 0.88, s: [0.455, 0.98], t: [0.27, 1.03] },
];

// Triebwerk (kanonisch, Achse bei ENG): [z, r, Farbschlüssel des folgenden Abschnitts]
const ENG_PROF = [
  [1.36, 0.5, 'intake'], [1.2, 0.61, 'lip'], [1.18, 0.65, 'lip2'], [1.27, 0.66, 'band'], [1.9, 0.66, 'white'],
  [3.4, 0.65, 'white2'], [3.58, 0.53, 'step'], [3.6, 0.5, 'rear'], [5.16, 0.5, 'blue'], [5.32, 0.5, null],
];
// Sechseckige Düse am Ende (6 Segmente, Ecken links/rechts, flache Ober- und Unterseite)
const NOZ_PROF = [[5.3, 0.46, 'collar'], [5.3, 0.585, 'nozzle'], [5.9, 0.55, 'rim'], [5.9, 0.43, 'inner'], [5.8, 0.42, null]];
// Kanone (kanonisch, Achse bei GUN)
const GUN_PROF = [
  [-1.97, 0, 'metal'], [-1.97, 0.042, 'metal'], [0.3, 0.046, 'dark'], [0.3, 0.082, 'collar'], [0.52, 0.082, 'dark'],
  [0.52, 0.066, 'dark'], [0.95, 0.066, 'glow'], [1.7, 0.066, 'dark'], [1.7, 0.125, 'cone'], [1.84, 0.21, 'rib'],
  [2.12, 0.21, 'white2'], [2.18, 0.26, 'white'], [3.32, 0.26, 'white2'], [3.4, 0.22, 'white'], [3.95, 0.22, 'ring'],
  [4.0, 0.245, 'white'], [4.1, 0.245, 'cap'], [4.34, 0.19, 'dark'], [4.36, 0, null],
];
const profileT = (prof) => {
  const t = [0];
  for (let i = 1; i < prof.length; i++) t.push(t[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
  return t.map((v) => v / t[t.length - 1]);
};

// ---------- Atlas-Layout ----------
// Rumpf: 2048×1536, 160 px/m. Oben/Unten: X = z, Y = x (±1,2 m); Seite: X = z, Y = y (1,2 … −1,0 m); Front/Heck: X = x, Y = y.
const HA = { W: 2048, H: 1536, S: 160 };
const HSW = ['hull', 'hull2', 'dark', 'darker', 'metal', 'nose', 'edge', 'blue'];
const hullSwatch = (k) => [916 + HSW.indexOf(k) * 40, 1166];
// Flügelviertel: 2048×1536. Vier Flügelflächen (obere/untere Flügel, je außen und innen; 94 px/m, X = x, Y = z ab WZ0),
// Triebwerks-, Düsen- und Kanonenabwicklung, Scheiben, Farbfelder.
const QA = { W: 2048, H: 1536, SW: 94 };
const WZ0 = 0.98;
const WREG = { upper: { out: 4, in: 388 }, lower: { out: 772, in: 1156 } };
const wingPx = (oy, x, z) => [16 + x * QA.SW, oy + (z - WZ0) * QA.SW];
const Q_ENG = { x: 760, y: 0, w: 400, h: 1024 };
const Q_HEX = { x: 1170, y: 0, w: 108, h: 400 };
const Q_GUN = { x: 1290, y: 0, w: 256, h: 1024 };
const Q_FAN = { cx: 1720, cy: 140, r: 120 };
const Q_NOZ = { cx: 1720, cy: 410, r: 120 };
const Q_FF = { x: 1580, y: 700, S: 120 }; // Stirnseite der Wurzelverkleidung: X = (x − 1,4)·S, Y = (0,64 − y)·S
const QSW = ['hull', 'hull2', 'dark', 'darker', 'metal', 'edge'];
const qSwatch = (k) => [1616 + QSW.indexOf(k) * 40, 620];

// ---------- Zeichenhilfen (Koordinaten in Metern, Transformation je Region) ----------
const fillR = (g, col, x, y, w, h) => {
  g.fillStyle = col;
  g.fillRect(x, y, w, h);
};
const fillP = (g, col, pts) => {
  g.fillStyle = col;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
};
const line = (g, col, lw, pts, close = false) => {
  g.strokeStyle = col;
  g.lineWidth = lw;
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  if (close) g.closePath();
  g.stroke();
};
const strokeR = (g, col, lw, x, y, w, h) => {
  g.strokeStyle = col;
  g.lineWidth = lw;
  g.strokeRect(x, y, w, h);
};
const circle = (g, col, x, y, r, stroke = 0) => {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  if (stroke) {
    g.strokeStyle = col;
    g.lineWidth = stroke;
    g.stroke();
  } else {
    g.fillStyle = col;
    g.fill();
  }
};
const hexPts = (cx, cy, r, rot = 0) => Array.from({ length: 6 }, (_, k) => [cx + r * Math.cos(rot + (k * Math.PI) / 3), cy + r * Math.sin(rot + (k * Math.PI) / 3)]);
// Leichte Gebrauchsspuren
function grime(g, r, x0, y0, w, h, n, size) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = r() < 0.5 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.05)';
    const sw = size * (0.3 + r()), sh = size * (0.2 + r() * 0.6);
    g.fillRect(x0 + r() * w, y0 + r() * h, sw, sh);
  }
}
function newCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function canvasTex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---------- Rumpf-Atlas ----------
function paintHull(P) {
  const { W, H, S } = HA;
  const c = newCanvas(W, H);
  const g = c.getContext('2d');
  const r = rng(11);
  fillR(g, P.hull, 0, 0, W, H);
  HSW.forEach((k) => fillR(g, P[k], 900 + HSW.indexOf(k) * 40, 1150, 32, 32));
  const lw = 0.013; // Plattenfuge ≈2 px
  const EL = 'rgba(52,58,66,0.75)'; // Kantenlinie (Zeichenstil der Vorlage)
  const region = (ox, oy, flip) => g.setTransform(S, 0, 0, flip ? -S : S, ox, oy);
  const clip = (x, y, w, h) => {
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
  };
  const zs = (z0, z1, n = 40) => Array.from({ length: n + 1 }, (_, i) => z0 + ((z1 - z0) * i) / n);
  const edgeLine = (k, sgn, z0, z1, col = EL, w = 0.016) => line(g, col, w, zs(z0, z1).map((z) => [z, sgn * hullAt(z, k)]));

  // ----- Oberseite (X = z, Y = x) -----
  clip(0, 0, W, 384);
  region(6.7 * S, 192, false);
  grime(g, r, -6.7, -1.2, 11.8, 2.4, 320, 0.25);
  // Mittelband und Längsfugen
  fillR(g, P.hull2, -4.7, -0.2, 2.45, 0.4);
  for (const s of [1, -1]) {
    line(g, P.panel, lw, [[-4.7, s * 0.2], [-2.25, s * 0.2]]);
    line(g, P.panel, lw, [[-4.7, s * 0.36], [-2.25, s * 0.5], [-1.3, s * 0.62]]);
    // Blaugraue Streifen entlang der Oberkante bis zur Haube und breite Bänder auf der Schulterfase (Vorlage Drauf-/Frontansicht)
    fillP(g, P.blue, zs(-3.9, -1.35, 12).map((z) => [z, s * (hullAt(z, 4) - 0.02)]).concat(zs(-1.35, -3.9, 12).map((z) => [z, s * (hullAt(z, 4) - 0.13)])));
    const sh = (z, f) => s * (hullAt(z, 4) + (hullAt(z, 6) - hullAt(z, 4)) * f);
    fillP(g, P.blue, zs(-4.5, -2.4, 12).map((z) => [z, sh(z, 0.22)]).concat(zs(-2.4, -4.5, 12).map((z) => [z, sh(z, 0.62)])));
    line(g, P.blueDark, lw, zs(-4.5, -2.4, 12).map((z) => [z, sh(z, 0.62)]));
    // Platten neben dem Rücken
    for (const [z, w] of [[0.55, 0.65], [1.25, 1.2], [2.5, 1.0], [3.55, 0.88]]) strokeR(g, P.panel, lw, z, s * 0.6, w, s * 0.4);
    fillR(g, P.accent, 1.45, s * 0.66, 0.42, s * 0.1);
    fillR(g, P.panel, 2.7, s * 0.7, 0.3, s * 0.07);
    fillR(g, P.hull2, 4.45, s * 0.58, 0.6, s * 0.5);
    // Kanten (Oberkante, Schulter)
    edgeLine(4, s, -4.9, 5.05);
    edgeLine(6, s, -4.9, 5.05);
  }
  for (const z of [-3.6, -2.9]) line(g, P.panel, lw, [[z, -0.36], [z, 0.36]]);
  // Nasenkappe (dunkel, stumpf) mit gerader Grenze und abgeschrägten Ecken, Facettenkanten und Sensorschlitz
  fillP(g, P.nose, [[-6.8, -1.2], [-4.92, -1.2], [-4.74, -0.42], [-4.74, 0.42], [-4.92, 1.2], [-6.8, 1.2]]);
  line(g, P.noseDark, 0.03, [[-4.92, -1.2], [-4.74, -0.42], [-4.74, 0.42], [-4.92, 1.2]]);
  for (const s of [1, -1]) line(g, P.noseDark, lw, [[-4.76, s * 0.3], [-6.6, s * 0.1]]);
  fillR(g, P.noseDark, -5.95, -0.15, 0.78, 0.3);
  fillR(g, '#7d858e', -5.88, -0.09, 0.62, 0.18);
  fillR(g, P.noseDark, -5.8, -0.05, 0.22, 0.1);
  // Orange Kennung hinter der Nase, blaugraues Feld vor der Haube
  fillR(g, P.accent, -4.5, -0.16, 0.46, 0.32);
  strokeR(g, 'rgba(120,60,10,0.5)', lw, -4.5, -0.16, 0.46, 0.32);
  fillR(g, P.blue, -2.45, -0.11, 0.3, 0.22);
  fillR(g, P.panel, -3.3, -0.04, 0.12, 0.08);
  // Cockpitwanne: Sitz, Konsolen mit Lichtern
  fillR(g, P.darker, -1.25, -0.6, 1.75, 1.2);
  fillR(g, '#3a3f46', -0.2, -0.22, 0.6, 0.44);
  fillR(g, '#4a5058', -0.15, -0.16, 0.45, 0.32);
  fillR(g, '#30343a', 0.3, -0.18, 0.12, 0.36);
  fillR(g, '#2f3338', -1.18, -0.46, 0.3, 0.92);
  for (let k = 0; k < 9; k++) fillR(g, k % 3 ? P.seatLight : '#60c0ff', -1.12 + (k % 3) * 0.08, -0.38 + Math.floor(k / 3) * 0.3, 0.05, 0.1);
  for (const s of [1, -1]) {
    fillR(g, '#30343a', -0.85, s * 0.3, 0.85, s * 0.17);
    for (let k = 0; k < 5; k++) fillR(g, k % 2 ? P.seatLight : '#d0d8e0', -0.8 + k * 0.16, s * 0.36, 0.06, s * 0.05);
  }
  // Erhabener Rücken hinter der Haube: dunkles Technikfeld mit Rahmen, Klappen und Gittern
  fillR(g, P.metal, 0.5, -0.6, 4.6, 1.2);
  fillR(g, P.dark, 0.62, -0.4, 4.4, 0.8);
  strokeR(g, P.darker, 0.02, 0.62, -0.4, 4.4, 0.8);
  for (const s of [1, -1]) {
    line(g, '#7a828b', 0.03, [[0.7, s * 0.33], [4.95, s * 0.33]]);
    for (const z of [1.75, 3.0, 3.6, 4.15]) fillR(g, P.darker, z, s * 0.08, 0.3, s * 0.18);
    for (let k = 0; k < 6; k++) fillR(g, '#5a6068', 0.64 + k * 0.075, s * 0.12, 0.045, s * 0.16);
  }
  fillR(g, '#5a6068', 3.2, -0.14, 0.5, 0.28);
  for (let k = 0; k < 4; k++) fillR(g, P.darker, 3.95 + k * 0.24, -0.22, 0.15, 0.44);
  line(g, P.darker, 0.02, [[0.7, 0], [1.3, 0]]);
  line(g, P.darker, 0.02, [[3.1, 0], [3.8, 0]]);
  line(g, P.panel, lw, [[4.45, -1.2], [4.45, 1.2]]);
  g.restore();

  // ----- Unterseite (X = z, Y = x) -----
  clip(0, 384, W, 384);
  g.setTransform(1, 0, 0, 1, 0, 0);
  fillR(g, P.hull2, 0, 384, W, 384);
  region(6.7 * S, 384 + 192, false);
  grime(g, r, -6.7, -1.2, 11.8, 2.4, 320, 0.25);
  // Helle Mittelbahn mit Platten
  fillR(g, P.hull, -4.6, -0.27, 9.6, 0.54);
  fillP(g, P.nose, [[-6.8, -1.2], [-4.92, -1.2], [-4.72, -0.4], [-4.72, 0.4], [-4.92, 1.2], [-6.8, 1.2]]);
  line(g, P.noseDark, 0.03, [[-4.92, -1.2], [-4.72, -0.4], [-4.72, 0.4], [-4.92, 1.2]]);
  for (const s of [1, -1]) line(g, P.noseDark, lw, [[-4.74, s * 0.3], [-6.6, s * 0.1]]);
  fillR(g, P.noseDark, -5.6, -0.05, 0.4, 0.1);
  for (const s of [1, -1]) {
    line(g, P.panel, lw, [[-4.6, s * 0.27], [5.0, s * 0.27]]);
    // lange Schlitze an den Seiten
    fillR(g, P.darker, -3.7, s * 0.4, 3.4, s * 0.06);
    line(g, P.panelLight, 0.01, [[-3.7, s * 0.39], [-0.3, s * 0.39]]);
    // abgerundete Klappen im Heck
    g.fillStyle = P.dark;
    g.beginPath();
    g.roundRect(4.4, s > 0 ? 0.08 : -0.3, 0.45, 0.22, 0.06);
    g.fill();
    g.strokeStyle = P.panel;
    g.lineWidth = lw;
    g.beginPath();
    g.roundRect(1.9, s > 0 ? 0.05 : -0.3, 1.4, 0.25, 0.08);
    g.stroke();
    strokeR(g, P.panel, lw, 0.55, s * 0.3, 1.2, s * 0.32);
    fillR(g, P.panel, 2.3, s * 0.5, 0.3, s * 0.06);
    edgeLine(8, s, -4.6, 5.05);
  }
  for (const z of [-3.0, -1.0, 0.5, 1.6, 3.5, 4.4]) line(g, P.panel, lw, [[z, -0.62], [z, 0.62]]);
  strokeR(g, P.panel, lw, -3.7, -0.13, 1.1, 0.26);
  strokeR(g, P.panel, lw, -3.62, -0.08, 0.94, 0.16);
  strokeR(g, P.panel, lw, -1.7, -0.1, 0.35, 0.2);
  line(g, P.panel, lw, [[1.6, 0], [4.4, 0]]);
  fillR(g, P.darker, -2.25, -0.09, 0.42, 0.18); // Raketenschacht
  fillR(g, P.dark, -1.75, -0.08, 0.22, 0.16);
  g.restore();

  // ----- Seite (X = z, Y = y) -----
  clip(0, 768, W, 352);
  region(6.7 * S, 768 + 1.2 * S, true);
  fillR(g, P.hull2, -6.75, -0.12, 12, -0.9);
  grime(g, r, -6.7, -1.0, 11.8, 2.2, 260, 0.25);
  // Nasenkegel mit schräger Fuge
  fillP(g, P.nose, [[-6.8, 1.2], [-5.0, 1.2], [-5.0, 0.42], [-4.58, -0.55], [-4.52, -1.0], [-6.8, -1.0]]);
  line(g, P.noseDark, 0.025, [[-5.0, 0.42], [-4.58, -0.55]]);
  line(g, P.noseDark, lw, [[-6.6, 0.0], [-4.8, 0.0]]);
  fillR(g, P.noseDark, -5.6, -0.2, 0.35, 0.06);
  // Orange Linie unter der Schulter, blaugraue Felder, orange Blöcke
  const ys = (z) => hullAt(z, 7);
  fillP(g, P.accent, [[-4.98, ys(-4.98) - 0.03], [-3.9, ys(-3.9) - 0.03], [-3.9, ys(-3.9) - 0.09], [-4.98, ys(-4.98) - 0.09]]);
  fillR(g, P.blue, -4.88, 0.0, 0.78, 0.2);
  fillR(g, P.blue, -3.4, 0.02, 1.9, 0.24);
  fillR(g, P.blueDark, -3.4, 0.23, 1.9, 0.03);
  fillR(g, P.accent, -4.55, -0.14, 0.42, -0.06);
  fillR(g, P.accent, -0.22, 0.05, 0.5, 0.38);
  fillR(g, P.accent, -0.22, -0.08, 0.5, -0.18);
  fillR(g, P.accent, 0.62, ys(0.62) - 0.12, 0.3, 0.08);
  // Schräge Fuge, Klappe und dunkler Ansaugschlitz unter der Kante
  line(g, P.panel, lw, [[-4.6, 0.28], [-1.3, 0.46]]);
  strokeR(g, P.panel, lw, -1.3, 0.18, 0.95, 0.24);
  fillR(g, P.panel, -1.0, 0.26, 0.1, 0.05);
  fillR(g, P.panel, -0.85, 0.26, 0.1, 0.05);
  g.fillStyle = P.darker;
  g.beginPath();
  g.roundRect(-3.4, -0.35, 1.85, 0.12, 0.06);
  g.fill();
  circle(g, '#6a7079', -1.82, -0.29, 0.04);
  circle(g, '#6a7079', -1.7, -0.29, 0.04);
  // Fugen
  for (const z of [-3.6, -1.45, -0.28, 0.48, 1.2]) line(g, P.panel, lw, [[z, -1.0], [z, 1.2]]);
  line(g, P.panel, lw, [[-4.8, 0.0], [5.05, 0.0]]);
  line(g, P.panel, lw, [[-4.8, -0.12], [5.05, -0.12]]);
  // Heckpartie zwischen den Flügeln: dunkles Technikfeld mit Rippen
  fillR(g, P.edge, 1.2, -0.66, 3.85, 1.32);
  fillR(g, P.metal, 1.3, -0.42, 3.65, 0.84);
  for (let k = 0; k < 9; k++) fillR(g, P.dark, 1.45 + k * 0.39, -0.3, 0.22, 0.6);
  line(g, P.darker, 0.02, [[1.2, 0.62], [5.05, 0.62]]);
  line(g, P.darker, 0.02, [[1.2, -0.62], [5.05, -0.62]]);
  fillR(g, '#7a828b', 1.3, -0.04, 3.65, 0.08);
  fillR(g, P.hull2, 4.45, -0.9, 0.6, 2.1);
  // Kanten
  for (const s of [1, -1]) line(g, EL, 0.016, zs(-4.9, 5.05).map((z) => [z, s * hullAt(z, 3)]));
  line(g, EL, 0.016, zs(-4.9, 5.05).map((z) => [z, ys(z)]));
  line(g, P.darker, 0.02, [[-1.26, 0.735], [0.48, 0.76]]);
  g.restore();

  // ----- Front (Nasenspitze) -----
  clip(0, 1136, 384, 352);
  region(192, 1136 + 1.2 * S, true);
  fillR(g, P.noseDark, -1.2, -1.0, 2.4, 2.2);
  line(g, P.darker, lw, [[-0.3, 0.0], [0.3, 0.0]]);
  g.restore();

  // ----- Heck: Sechseck-Wabenfeld -----
  clip(400, 1136, 384, 352);
  region(400 + 192, 1136 + 1.2 * S, true);
  fillR(g, P.edge, -1.2, -1.0, 2.4, 2.2);
  line(g, EL, 0.02, hexPts(0, 0.06, 0.86), true);
  const cy = 0.06;
  fillP(g, P.dark, hexPts(0, cy, 0.74));
  for (let k = 0; k < 72; k++) {
    const a = (k / 72) * Math.PI * 2;
    line(g, k % 2 ? P.darker : '#5a6068', 0.018, [[Math.cos(a) * 0.38, cy + Math.sin(a) * 0.38], [Math.cos(a) * 0.66, cy + Math.sin(a) * 0.66]]);
  }
  line(g, '#6a7079', 0.022, hexPts(0, cy, 0.67), true);
  fillP(g, '#3a3f46', hexPts(0, cy, 0.38));
  line(g, '#6a7079', 0.02, hexPts(0, cy, 0.38), true);
  fillP(g, '#2c3035', hexPts(0, cy, 0.26));
  line(g, '#5a6068', 0.015, hexPts(0, cy, 0.26), true);
  fillP(g, P.darker, hexPts(0, cy, 0.14));
  fillR(g, P.edge, -0.22, 0.7, 0.44, 0.12);
  fillR(g, P.dark, -0.3, -0.66, 0.6, 0.06);
  g.restore();
  return canvasTex(c);
}

// ---------- Atlas der Flügelviertel ----------
function paintQuarter(P) {
  const { W, H, SW } = QA;
  const c = newCanvas(W, H), e = newCanvas(W, H);
  const g = c.getContext('2d'), ge = e.getContext('2d');
  const r = rng(23);
  fillR(g, P.hull, 0, 0, W, H);
  fillR(ge, '#000', 0, 0, W, H);
  QSW.forEach((k) => fillR(g, P[k], 1600 + QSW.indexOf(k) * 40, 604, 32, 32));
  const lw = 0.014;
  const EL = 'rgba(52,58,66,0.75)';
  const X1 = 6.1;
  const wingRegion = (oy) => g.setTransform(QA.SW, 0, 0, QA.SW, 16, oy - WZ0 * QA.SW);
  const clipRegion = (oy, col) => {
    g.save();
    g.beginPath();
    g.rect(0, oy - 4, 760, 384);
    g.clip();
    fillR(g, col, 0, oy - 4, 760, 384);
  };

  for (const kind of ['upper', 'lower']) {
    const pl = PLAN[kind];
    const le = (x) => lerpX(pl.le, x), te = (x) => lerpX(pl.te, x);
    const F = fairing(pl);
    const fz = F[0][1] + 0.32; // Beginn des weißen Verkleidungsblocks

    // ----- Flügel außen (Oberseite der oberen, Unterseite der unteren Flügel) -----
    clipRegion(WREG[kind].out, P.hull);
    wingRegion(WREG[kind].out);
    grime(g, r, 0, WZ0, X1, 4.0, 240, 0.25);
    // Wurzel (im Rumpf und unter dem Triebwerk) etwas dunkler
    fillR(g, P.hull2, 0, WZ0, 1.45, 4.0);
    // Vorderkante: graue Leiste, Hinterkante: helle Kante mit dunkler Fuge
    fillP(g, P.edge, [[0, le(0) - 0.05], [X1, le(X1) - 0.05], [X1, le(X1) + 0.2], [0, le(0) + 0.2]]);
    line(g, P.panel, lw, [[0, le(0) + 0.2], [X1, le(X1) + 0.2]]);
    fillP(g, P.hull2, [[0, te(0) - 0.16], [X1, te(X1) - 0.16], [X1, te(X1) + 0.05], [0, te(0) + 0.05]]);
    line(g, P.panel, lw, [[0, te(0) - 0.16], [X1, te(X1) - 0.16]]);
    // Wurzelverkleidung neben dem Triebwerk (wie Vorlage): vorn glatt, Mitte dunkles Lochgitter mit schräger
    // Vorderkante, hinten weißer Block mit drei Längsschlitzen
    const bz0 = te(2.2) - 0.86, bz1 = te(3.0) - 0.1;
    const mz0 = fz + 0.35;
    fillP(g, P.dark, [[1.5, mz0 + 0.5], [2.2, mz0], [3.0, mz0], [3.0, bz0 - 0.06], [1.5, bz0 - 0.06]]);
    for (let i = 0; i < 32; i++) for (let j = 0; j < 40; j++) {
      const x = 1.53 + i * 0.047, z = mz0 + 0.03 + j * 0.047;
      if (z < bz0 - 0.09 && z > mz0 + 0.03 + Math.max(0, (2.2 - x) * 0.72)) circle(g, P.darker, x, z, 0.014);
    }
    line(g, P.metal, 0.02, [[1.5, mz0 + 0.5], [2.2, mz0], [3.0, mz0]]);
    fillR(g, P.hull, 1.5, bz0, 1.5, bz1 - bz0);
    strokeR(g, P.panel, lw, 1.5, bz0, 1.5, bz1 - bz0);
    for (const x of [2.36, 2.54, 2.72]) fillR(g, P.dark, x, bz0 + 0.1, 0.09, bz1 - bz0 - 0.2);
    line(g, EL, 0.02, [[3.05, le(3.05)], [3.05, te(3.05)]]);
    line(g, P.panel, lw, [[2.53, fz], [3.05, fz + 0.06]]);
    // Plattenfugen und abgesetzte Felder
    for (const x of [3.85, 5.15, 5.72]) line(g, P.panel, lw, [[x, le(x) + 0.2], [x, te(x) - 0.16]]);
    line(g, P.panel, lw, [[3.05, le(3.05) + 1.0], [3.85, le(3.85) + 1.0], [3.85, le(3.85) + 1.25], [5.15, le(5.15) + 1.1]]);
    line(g, P.panel, lw, [[3.4, le(3.4) + 0.2], [3.4, le(3.4) + 0.75]]);
    strokeR(g, P.panel, lw, 3.15, te(3.15) - 0.62, 0.4, 0.2);
    fillR(g, 'rgba(0,0,0,0.05)', 5.15, le(5.15) + 0.2, 0.57, te(5.15) - le(5.15) - 0.36);
    if (kind === 'upper') {
      // Blaugraues L-Feld: Querbalken zur Hinterkante, Längsbalken außen bis zur Vorderkante (wie Vorlage)
      const L = [[4.5, le(4.5) + 0.22], [5.08, le(5.08) + 0.22], [5.08, te(5.08) - 0.62], [3.7, te(3.7) - 0.7], [3.7, te(3.7) - 0.98], [4.5, te(4.5) - 0.92]];
      fillP(g, P.blue, L);
      line(g, P.blueDark, lw, L, true);
      line(g, 'rgba(255,255,255,0.8)', 0.02, [[4.62, le(4.62) + 0.78], [4.86, le(4.86) + 0.55]]);
      line(g, 'rgba(255,255,255,0.8)', 0.02, [[4.76, le(4.76) + 0.54], [4.86, le(4.86) + 0.55], [4.86, le(4.86) + 0.65]]);
    } else {
      // Unterseite: blaues Feld nahe der Vorderkante, schmales Feld außen
      const B = [[3.15, le(3.15) + 0.24], [3.8, le(3.8) + 0.24], [3.8, le(3.8) + 0.72], [3.15, le(3.15) + 0.72]];
      fillP(g, P.blue, B);
      line(g, P.blueDark, lw, B, true);
      fillP(g, P.blue, [[5.2, le(5.2) + 0.24], [5.62, le(5.62) + 0.24], [5.62, le(5.62) + 1.25], [5.2, le(5.2) + 1.25]]);
      line(g, 'rgba(255,255,255,0.8)', 0.02, [[4.55, le(4.55) + 0.75], [4.75, le(4.75) + 0.55]]);
    }
    // Streifen an der Hinterkante: einer in Akzentfarbe (wurzelseitig), drei blaugrau
    const stripe = (x, col) => fillP(g, col, [[x, te(x) - 0.62], [x + 0.14, te(x + 0.14) - 0.62], [x + 0.14, te(x + 0.14) - 0.02], [x, te(x) - 0.02]]);
    stripe(3.62, P.accent);
    for (const x of [3.9, 4.18, 4.46]) stripe(x, P.blue);
    // Kleinteile
    fillR(g, P.panel, 3.25, le(3.25) + 0.45, 0.18, 0.06);
    fillR(g, P.accent, 5.3, te(5.3) - 0.42, 0.22, 0.08);
    fillR(g, P.hull2, 5.72, WZ0, 0.4, 4.0);
    line(g, P.dark, 0.035, [[0, te(0) - 0.02], [X1, te(X1) - 0.02]]);
    g.restore();

    // ----- Flügel innen (zur anderen Flügelfläche hin; beim unteren Flügel von oben sichtbar) -----
    clipRegion(WREG[kind].in, P.hull2);
    fillR(g, 'rgba(40,50,60,0.28)', 0, WREG[kind].in - 4, 760, 384);
    wingRegion(WREG[kind].in);
    grime(g, r, 0, WZ0, X1, 4.0, 240, 0.25);
    fillP(g, P.edge, [[0, le(0) - 0.05], [X1, le(X1) - 0.05], [X1, le(X1) + 0.2], [0, le(0) + 0.2]]);
    const ch = (x) => te(x) - le(x);
    // abgesetztes, dunkleres Innenfeld (Trapez) mit Rahmen
    const IP = [[3.15, le(3.15) + 0.36], [5.5, le(5.5) + 0.3], [5.5, te(5.5) - 0.22], [3.15, te(3.15) - 0.3]];
    fillP(g, 'rgba(40,46,54,0.16)', IP);
    line(g, EL, 0.02, IP, true);
    // Kästen und Längsschlitze in Flugrichtung
    for (const [x, f, w, h] of [[3.35, 0.2, 0.6, 0.42], [4.3, 0.18, 0.5, 0.36], [1.6, 0.2, 0.5, 0.5], [1.6, 0.55, 0.9, 0.5]]) {
      const z = le(x) + f * ch(x);
      fillR(g, P.dark, x, z, w, h);
      line(g, P.metal, 0.02, [[x, z], [x + w, z]]);
      fillR(g, P.darker, x + 0.05, z + 0.08, w - 0.1, 0.06);
    }
    for (const x of [3.5, 3.95, 4.4, 4.85]) {
      const z = le(x) + 0.5 * ch(x);
      fillR(g, P.darker, x, z, 0.13, Math.min(0.85, te(x) - 0.45 - z));
    }
    fillR(g, P.accent, 5.05, le(5.05) + 0.3, 0.1, 0.26);
    fillR(g, P.accent, 3.9, te(3.9) - 0.25, 0.25, 0.08);
    line(g, P.panel, lw, [[1.3, le(1.3) + 0.2], [X1, le(X1) + 0.2]]);
    for (const x of [1.45, 3.05, 3.85, 5.15, 5.72]) line(g, P.panel, lw, [[x, le(x) + 0.2], [x, te(x)]]);
    line(g, P.dark, 0.035, [[0, te(0) - 0.02], [X1, te(X1) - 0.02]]);
    g.restore();
  }
  g.setTransform(1, 0, 0, 1, 0, 0);

  // ----- Stirnseite der Wurzelverkleidung (X = x, Y = y) -----
  g.save();
  g.beginPath();
  g.rect(Q_FF.x, Q_FF.y, 220, 90);
  g.clip();
  g.setTransform(Q_FF.S, 0, 0, -Q_FF.S, Q_FF.x - 1.4 * Q_FF.S, Q_FF.y + 0.64 * Q_FF.S);
  fillR(g, P.hull2, 1.4, -0.2, 1.7, 0.9);
  fillP(g, P.dark, [[2.12, 0.44], [2.95, 0.3], [2.12, 0.18]]);
  line(g, P.metal, 0.014, [[2.12, 0.44], [2.95, 0.3], [2.12, 0.18]], true);
  line(g, EL, 0.012, [[1.4, 0.08], [3.0, 0.08]]);
  g.restore();
  g.setTransform(1, 0, 0, 1, 0, 0);

  // ----- Triebwerks-, Düsen- und Kanonenabwicklung (u = Winkel, v = Profilweg) -----
  const lathePaint = (rect, prof, paint) => {
    const t = profileT(prof);
    for (let i = 0; i < prof.length - 1; i++) {
      const y0 = rect.y + t[i] * rect.h, y1 = rect.y + t[i + 1] * rect.h;
      paint(prof[i][2], rect.x, y0, rect.w, Math.max(1, y1 - y0));
    }
  };
  const PL = 'rgba(60,66,74,0.6)';
  lathePaint(Q_ENG, ENG_PROF, (k, x, y, w, h) => {
    const col = { intake: '#34495c', lip: P.lip, lip2: '#7fa6c6', band: P.blue, white: P.hull, white2: P.hull2, step: P.dark, rear: P.engRear, blue: '#6aa8d8' }[k];
    fillR(g, col, x, y - 0.5, w, h + 1);
    if (k === 'band') {
      fillR(g, P.accent, x, y + h * 0.6, w, h * 0.14);
      fillR(g, 'rgba(255,255,255,0.18)', x, y, w, h * 0.08);
      fillR(g, 'rgba(0,0,0,0.25)', x, y + h * 0.96, w, h * 0.04);
    }
    if (k === 'white') {
      for (let j = 0; j < 8; j++) fillR(g, PL, x + (j / 8) * w, y, 2, h);
      fillR(g, PL, x, y + h * 0.45, w, 2);
      // dunkle Platten oben (u≈0,25) und unten (u≈0,75)
      for (const u of [0.25, 0.75]) {
        fillR(g, P.dark, x + (u - 0.035) * w, y + h * 0.08, 0.07 * w, h * 0.12);
        strokeR(g, PL, 2, x + (u - 0.07) * w, y + h * 0.55, 0.14 * w, h * 0.3);
        fillR(g, P.dark, x + (u - 0.025) * w, y + h * 0.82, 0.05 * w, h * 0.1);
      }
      fillR(g, P.dark, x + 0.47 * w, y + h * 0.2, 0.06 * w, h * 0.5);
      grime(g, r, x, y, w, h, 60, 18);
    }
    if (k === 'white2') fillR(g, 'rgba(0,0,0,0.25)', x, y + h * 0.9, w, h * 0.1);
    if (k === 'rear') {
      for (let j = 0; j < 4; j++) fillR(g, 'rgba(30,34,40,0.45)', x + ((j + 0.5) / 4) * w, y, 2, h);
      for (const f of [0.12, 0.3, 0.33, 0.55, 0.58, 0.8, 0.83]) fillR(g, 'rgba(30,34,40,0.7)', x, y + f * h, w, 3);
      for (const u of [0.25, 0.75]) strokeR(g, 'rgba(160,170,180,0.5)', 2, x + (u - 0.06) * w, y + h * 0.24, 0.12 * w, h * 0.12);
    }
    if (k === 'blue') fillR(g, 'rgba(255,255,255,0.3)', x, y + h * 0.2, w, h * 0.2);
  });
  lathePaint(Q_HEX, NOZ_PROF, (k, x, y, w, h) => {
    const col = { collar: '#30343a', nozzle: '#3a3f46', rim: '#4f555d', inner: '#1c1f23' }[k];
    fillR(g, col, x, y - 0.5, w, h + 1);
    if (k === 'nozzle') for (let j = 0; j < h; j += 9) fillR(g, '#50565e', x, y + j, w, 3);
    if (k === 'inner') fillR(ge, '#103050', x, y, w, h);
  });
  lathePaint(Q_GUN, GUN_PROF, (k, x, y, w, h) => {
    const col = { metal: '#a3aab2', dark: '#3a3f46', collar: '#5c636c', glow: P.glowCol, cone: '#4a5058', rib: '#3a3f46', white: P.hull, white2: P.hull2, ring: '#3a3f46', cap: P.hull2 }[k];
    fillR(g, col, x, y - 0.5, w, h + 1);
    if (k === 'glow') {
      fillR(ge, P.glowEm, x, y, w, h);
      for (const u of [0.2, 0.7]) {
        fillR(g, '#e8f8ff', x + u * w, y, 0.1 * w, h);
        fillR(ge, '#8ad4ff', x + u * w, y, 0.1 * w, h);
      }
    }
    if (k === 'rib') for (let j = 0; j < h; j += 8) fillR(g, '#8a929b', x, y + j, w, 3);
    if (k === 'white') {
      for (const u of [0.0, 0.25, 0.5, 0.75]) fillR(g, PL, x + u * w, y, 2, h);
      fillR(g, PL, x, y + h * 0.5, w, 2);
      for (const u of [0.25, 0.75]) {
        strokeR(g, PL, 2, x + (u - 0.08) * w, y + h * 0.12, 0.16 * w, h * 0.3);
        fillR(g, P.dark, x + (u - 0.03) * w, y + h * 0.62, 0.06 * w, h * 0.2);
      }
      for (let j = 0; j < 6; j++) fillR(g, '#6a7079', x, y + h * (0.86 + j * 0.02), w, 1);
    }
  });

  // ----- Lüfterscheibe (Einlass) -----
  const F = Q_FAN;
  circle(g, '#24282d', F.cx, F.cy, F.r + 4);
  for (let k = 0; k < 40; k++) {
    const a = (k / 40) * Math.PI * 2;
    g.strokeStyle = k % 2 ? '#3c4248' : '#4c535b';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(F.cx + Math.cos(a) * 28, F.cy + Math.sin(a) * 28);
    g.lineTo(F.cx + Math.cos(a + 0.25) * F.r, F.cy + Math.sin(a + 0.25) * F.r);
    g.stroke();
  }
  circle(g, '#5a6068', F.cx, F.cy, F.r * 0.98, 6);
  circle(g, '#6a7079', F.cx, F.cy, 30);
  // ----- Düsenscheibe: leuchtender Sechseckkern -----
  const N = Q_NOZ;
  g.setTransform(1, 0, 0, 1, 0, 0);
  circle(g, '#1c2a3a', N.cx, N.cy, N.r + 4);
  const grd = (ctx, a, b, cc) => {
    const gr = ctx.createRadialGradient(N.cx, N.cy, 0, N.cx, N.cy, N.r);
    gr.addColorStop(0, a);
    gr.addColorStop(0.55, b);
    gr.addColorStop(1, cc);
    return gr;
  };
  g.fillStyle = grd(g, '#ffffff', P.glowCol, '#3a7fc0');
  g.beginPath();
  hexPts(N.cx, N.cy, N.r * 0.92).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
  line(g, 'rgba(20,40,70,0.6)', 3, hexPts(N.cx, N.cy, N.r * 0.62), true);
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    line(g, 'rgba(30,60,100,0.35)', 2, [[N.cx + Math.cos(a) * N.r * 0.62, N.cy + Math.sin(a) * N.r * 0.62], [N.cx + Math.cos(a) * N.r * 0.88, N.cy + Math.sin(a) * N.r * 0.88]]);
  }
  ge.fillStyle = grd(ge, '#ffffff', P.glowEm, '#0a2a50');
  ge.beginPath();
  hexPts(N.cx, N.cy, N.r * 0.92).forEach(([x, y], i) => (i ? ge.lineTo(x, y) : ge.moveTo(x, y)));
  ge.closePath();
  ge.fill();
  return { map: canvasTex(c), emissiveMap: canvasTex(e) };
}

// ---------- Geometrie-Helfer ----------
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
const _n = new THREE.Vector3(), _m = new THREE.Vector3(), _e = new THREE.Vector3();

// UVs je Dreieck über eine Abbildungsfunktion fn(normale, schwerpunkt, punkt) → [px, py] im Atlas
function mapUV(geo, W, H, fn) {
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i += 3) {
    _a.fromBufferAttribute(pos, i);
    _b.fromBufferAttribute(pos, i + 1);
    _c.fromBufferAttribute(pos, i + 2);
    _n.subVectors(_b, _a).cross(_e.subVectors(_c, _a)).normalize();
    _m.copy(_a).add(_b).add(_c).multiplyScalar(1 / 3);
    for (let k = 0; k < 3; k++) {
      const [px, py] = fn(_n, _m, k === 0 ? _a : k === 1 ? _b : _c);
      uv[(i + k) * 2] = px / W;
      uv[(i + k) * 2 + 1] = 1 - py / H;
    }
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}
// Nicht-indizierte Geometrie (für mergeGeometries mit eigenen UVs)
const flat = (geo) => {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute('uv');
  return g;
};
const at = (geo, x, y, z) => geo.translate(x, y, z);

// Loft über im Uhrzeigersinn (Blick von +z) geordnete Querschnitte; erlaubt nicht-konvexe Ringe (Cockpitwanne)
function loftCW(rings, capStart = true, capEnd = true) {
  const v = [];
  const P = (i, j) => {
    const rr = rings[i], p = rr.pts[(j + rr.pts.length) % rr.pts.length];
    return [p[0], p[1], rr.z];
  };
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < rings[i].pts.length; j++) {
      const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
      v.push(...a, ...b, ...d, ...b, ...c, ...d);
    }
  }
  const cap = (i, back) => {
    const n = rings[i].pts.length;
    let cx = 0, cy = 0;
    for (const p of rings[i].pts) {
      cx += p[0] / n;
      cy += p[1] / n;
    }
    const c = [cx, cy, rings[i].z];
    for (let j = 0; j < n; j++) v.push(...c, ...(back ? P(i, j + 1) : P(i, j)), ...(back ? P(i, j) : P(i, j + 1)));
  };
  if (capStart) cap(0, false);
  if (capEnd) cap(rings.length - 1, true);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  geo.computeVertexNormals();
  return geo;
}

// Drehkörper entlang z um (cx, cy); Normalen rund um den Umfang glatt, zwischen Profilabschnitten hart.
// UVs: u = Winkel, v = Profilweg im Atlas-Rechteck rect.
function lathe(prof, cx, cy, seg, rect, W, H) {
  const t = profileT(prof);
  const pos = [], nor = [], uv = [];
  for (let i = 0; i < prof.length - 1; i++) {
    const [z0, r0] = prof[i], [z1, r1] = prof[i + 1];
    const L = Math.hypot(z1 - z0, r1 - r0) || 1;
    const nr = (z1 - z0) / L, nz = -(r1 - r0) / L;
    const v0 = 1 - (rect.y + t[i] * rect.h) / H, v1 = 1 - (rect.y + t[i + 1] * rect.h) / H;
    for (let j = 0; j < seg; j++) {
      const a0 = (j / seg) * Math.PI * 2, a1 = ((j + 1) / seg) * Math.PI * 2;
      const u0 = (rect.x + (j / seg) * rect.w) / W, u1 = (rect.x + ((j + 1) / seg) * rect.w) / W;
      const A = [cx + r0 * Math.cos(a0), cy + r0 * Math.sin(a0), z0, a0, u0, v0];
      const B = [cx + r0 * Math.cos(a1), cy + r0 * Math.sin(a1), z0, a1, u1, v0];
      const C = [cx + r1 * Math.cos(a1), cy + r1 * Math.sin(a1), z1, a1, u1, v1];
      const D = [cx + r1 * Math.cos(a0), cy + r1 * Math.sin(a0), z1, a0, u0, v1];
      for (const p of [A, B, D, B, C, D]) {
        pos.push(p[0], p[1], p[2]);
        nor.push(nr * Math.cos(p[3]), nr * Math.sin(p[3]), nz);
        uv.push(p[4], p[5]);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return geo;
}

// ---------- Rumpf-Geometrie (einmal für alle Instanzen) ----------
let _hullGeo = null;
function hullGeometry() {
  if (_hullGeo) return _hullGeo;
  const { W, H, S } = HA;
  const rings = HULL.map(([z, hw, yc, hs, tw, yt, sw, ys, bw, yb, ti, yw]) => {
    const R = [[ti, yw], [tw, yt], [sw, ys], [hw, yc + hs], [hw, yc - hs], [bw, yb]];
    return { z, pts: [...R, ...R.slice().reverse().map(([x, y]) => [-x, y])] };
  });
  const body = loftCW(rings);
  const sw = (k) => () => hullSwatch(k);
  mapUV(body, W, H, (n, c, p) => {
    const ax = Math.abs(n.x), ay = Math.abs(n.y), az = Math.abs(n.z);
    // Wände der Cockpitwanne
    if (Math.abs(c.x) < 0.59 && c.y > 0.42 && c.y < 0.85 && c.z > -1.32 && c.z < 0.52 && ay < 0.9) return hullSwatch('darker');
    if (az > ax && az > ay) {
      if (c.z > 4.95) return [400 + 192 + p.x * S, 1136 + (1.2 - p.y) * S];
      if (c.z < -4.6) return [192 + p.x * S, 1136 + (1.2 - p.y) * S];
      return hullSwatch('hull2');
    }
    if (ay >= ax) return [(p.z + 6.7) * S, (n.y > 0 ? 0 : 384) + 192 + p.x * S];
    return [(p.z + 6.7) * S, 768 + (1.2 - p.y) * S];
  });
  const parts = [body];
  // Zwei Kuppeln auf dem Rücken (Sensor-/Bordroboter-Abdeckungen)
  const spine = (z) => hullAt(z, 11);
  for (const [z, rr] of [[1.35, 0.21], [2.55, 0.19]]) {
    const y0 = spine(z);
    parts.push(mapUV(flat(at(new THREE.CylinderGeometry(rr + 0.05, rr + 0.08, 0.1, 16), 0, y0 + 0.03, z)), W, H, sw('darker')));
    const dome = flat(new THREE.SphereGeometry(rr, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2));
    dome.scale(1, 0.75, 1);
    parts.push(mapUV(at(dome, 0, y0 + 0.07, z), W, H, sw('metal')));
    parts.push(mapUV(flat(at(new THREE.CylinderGeometry(rr * 0.45, rr * 0.45, 0.04, 12), 0, y0 + 0.07 + rr * 0.75, z)), W, H, sw('dark')));
  }
  // Gerippter Rücken: Querspanten hinter der Haube und vor dem Heck
  for (const z of [1.72, 1.9, 2.08, 3.3, 3.54, 3.78, 4.02, 4.26, 4.5, 4.74]) {
    parts.push(mapUV(flat(at(new THREE.BoxGeometry(0.56, 0.07, 0.08), 0, spine(z) + 0.02, z)), W, H, sw('dark')));
  }
  // Leitungen neben den Kuppeln
  for (const s of [1, -1]) {
    const pipe = flat(new THREE.CylinderGeometry(0.035, 0.035, 3.7, 6));
    pipe.rotateX(Math.PI / 2);
    parts.push(mapUV(at(pipe, s * 0.33, 1.115, 3.0), W, H, sw('metal')));
  }
  // Erhabener Sechseckrahmen um das Heck-Wabenfeld
  const rim = lathe([[4.98, 0.8, 0], [5.1, 0.79, 0], [5.1, 0.69, 0], [5.0, 0.68, null]], 0, 0.06, 6, { x: 1068, y: 1156, w: 8, h: 20 }, W, H);
  rim.deleteAttribute('normal');
  rim.computeVertexNormals();
  parts.push(rim);
  _hullGeo = mergeGeometries(parts.map((p) => (p.attributes.normal ? p : (p.computeVertexNormals(), p))));
  return _hullGeo;
}

// ---------- Haube ----------
let _canopyGeo = null, _frameGeo = null;
function canopyGeometry() {
  if (_canopyGeo) return [_canopyGeo, _frameGeo];
  const rings = CANOPY.map((k) => ({ z: k.z, pts: [[k.b, k.by], k.s, k.t, [-k.t[0], k.t[1]], [-k.s[0], k.s[1]], [-k.b, k.by]] }));
  _canopyGeo = loftGeometry(rings);
  // Rahmen: Bögen, Längsholme, Seitenschienen
  const bars = [];
  const out = (x, y, z) => [x * 1.025, 0.6 + (y - 0.6) * 1.03, z];
  const dummy = new THREE.Object3D();
  const bar = (a, b, t) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const geo = new THREE.BoxGeometry(t, t, va.distanceTo(vb) + t * 0.6);
    dummy.position.copy(va).add(vb).multiplyScalar(0.5);
    dummy.lookAt(vb);
    dummy.updateMatrix();
    geo.applyMatrix4(dummy.matrix);
    bars.push(geo);
  };
  const pts = CANOPY.map((k) => [
    out(k.b, k.by, k.z), out(k.s[0], k.s[1], k.z), out(k.t[0], k.t[1], k.z),
    out(-k.t[0], k.t[1], k.z), out(-k.s[0], k.s[1], k.z), out(-k.b, k.by, k.z),
  ]);
  for (const i of [1, 2, 3, 4]) for (let j = 0; j < 5; j++) bar(pts[i][j], pts[i][j + 1], i === 1 ? 0.055 : 0.045);
  for (let i = 0; i < CANOPY.length - 1; i++) {
    for (let j = 0; j < 6; j++) bar(pts[i][j], pts[i + 1][j], j === 0 || j === 5 ? 0.06 : 0.04);
  }
  _frameGeo = mergeGeometries(bars);
  return [_canopyGeo, _frameGeo];
}

// ---------- Cockpit-Einbauten unter der Haube (Instrumentenbrett mit Leuchtanzeigen, Sitz) ----------
// Die getönte Haube der Vorlage lässt orange Anzeigen durchscheinen; Atlas 256×128: links Anzeigen, rechts dunkle Felder.
function paintDash(P) {
  const c = newCanvas(256, 128), e = newCanvas(256, 128);
  const g = c.getContext('2d'), ge = e.getContext('2d');
  fillR(g, '#2b2f35', 0, 0, 256, 128);
  fillR(ge, '#000', 0, 0, 256, 128);
  fillR(g, '#1d2024', 136, 0, 120, 128);
  fillR(g, '#3a3f46', 196, 0, 60, 128);
  const r = rng(31);
  for (let k = 0; k < 22; k++) {
    const x = 6 + (k % 11) * 11, y = 10 + Math.floor(k / 11) * 26 + (r() * 6) | 0;
    const col = k % 5 === 2 ? '#7fd0ff' : P.dash;
    fillR(g, col, x, y, 7, 10);
    fillR(ge, col, x, y, 7, 10);
  }
  for (const [x, w] of [[12, 40], [70, 46]]) {
    fillR(g, '#3d2a14', x, 70, w, 40);
    strokeR(g, P.dash, 2, x, 70, w, 40);
    strokeR(ge, P.dash, 2, x, 70, w, 40);
    for (let j = 0; j < 4; j++) {
      fillR(g, P.dash, x + 4, 76 + j * 9, w * (0.3 + r() * 0.6), 3);
      fillR(ge, P.dash, x + 4, 76 + j * 9, w * (0.3 + r() * 0.6), 3);
    }
  }
  return { map: canvasTex(c), emissiveMap: canvasTex(e) };
}
let _dashGeo = null;
function dashGeometry() {
  if (_dashGeo) return _dashGeo;
  const dark = () => [226, 64];
  // Instrumentenbrett: schräg zum Piloten geneigt, Anzeigen auf der Ober-/Rückseite
  const dash = flat(new THREE.BoxGeometry(0.92, 0.12, 0.34));
  dash.rotateX(0.75);
  at(dash, 0, 0.74, -1.02);
  mapUV(dash, 256, 128, (n, c, p) => (n.z > 0.3 && n.y > 0.3 ? [(0.5 + p.x / 0.92) * 128, 64 + (p.z + 1.02) * 300] : dark()));
  // Sitz mit Kopfstütze
  const seat = flat(new THREE.BoxGeometry(0.5, 0.6, 0.12));
  seat.rotateX(-0.2);
  at(seat, 0, 0.78, 0.32);
  mapUV(seat, 256, 128, () => [166, 64]);
  const head = flat(new THREE.BoxGeometry(0.3, 0.14, 0.12));
  at(head, 0, 0.99, 0.36);
  mapUV(head, 256, 128, () => [166, 64]);
  _dashGeo = mergeGeometries([dash, seat, head].map((p) => (p.computeVertexNormals(), p)));
  return _dashGeo;
}

// ---------- Flügelviertel (kanonisch oben rechts; andere Viertel gespiegelt) ----------
// kind 'upper' = obere Flügel, 'lower' = untere Flügel (eigener Grundriss, sonst gleich)
const _quarterGeo = {};
function quarterGeometry(kind) {
  if (_quarterGeo[kind]) return _quarterGeo[kind];
  const { W, H } = QA;
  const pl = PLAN[kind], reg = WREG[kind];
  const sw = (k) => () => qSwatch(k);
  const parts = [];
  const wingMap = (n, c, p) => {
    if (Math.abs(n.y) > 0.7) return wingPx(n.y > 0 ? reg.out : reg.in, p.x, p.z);
    return qSwatch('edge');
  };
  // Flügelplatte: Loft entlang der Spannweite (Ringe in (−z, y), danach um y gedreht).
  // Unterseite auf WING_FLOOR, die Platte wächst nach außen (oben); kräftige Fase an Vorder- und Hinterkante.
  const sec = (x, tt = wingT(x)) => {
    const t = tt, y = WING_FLOOR + t, l = lerpX(pl.le, x), tr = lerpX(pl.te, x);
    return { z: x, pts: [[-l, y], [-(l + 0.22), y + t], [-(tr - 0.18), y + t * 0.7], [-tr, y], [-(tr - 0.18), y - t * 0.85], [-(l + 0.22), y - t]] };
  };
  // im Rumpf verborgene Wurzel dünner, damit sich oberer und unterer Flügel auch zugeklappt nicht berühren
  const wing = loftGeometry([sec(WING_ROOT, 0.085), sec(0.8), sec(2.3), sec(WING_TIP)]);
  wing.rotateY(Math.PI / 2);
  parts.push(mapUV(wing, W, H, wingMap));
  // Wurzelverkleidung: Keil vom Triebwerk nach außen, Oberseite im Flügelatlas, Stirnseite mit dunklem Dreieck
  const fsec = ([x, a, b, h]) => ({ z: x, pts: [[-a, 0.0], [-(a + 0.3), h], [-(b - 0.25), h], [-b, 0.03], [-(b - 0.1), -0.04], [-(a + 0.1), -0.04]] });
  const fair = loftGeometry(fairing(pl).map(fsec));
  fair.rotateY(Math.PI / 2);
  parts.push(mapUV(fair, W, H, (n, c, p) => {
    if (n.y > 0.6) return wingPx(reg.out, p.x, p.z);
    if (n.z < -0.4) return [Q_FF.x + (p.x - 1.4) * Q_FF.S, Q_FF.y + (0.64 - p.y) * Q_FF.S];
    return qSwatch('hull2');
  }));
  // Triebwerk mit Lüfter (Scheibe, Nabe, sieben angestellte Schaufeln), sechseckiger Düse und Düsenkern
  parts.push(lathe(ENG_PROF, ENG.x, ENG.y, 24, Q_ENG, W, H));
  const hex = lathe(NOZ_PROF, ENG.x, ENG.y, 6, Q_HEX, W, H);
  hex.deleteAttribute('normal');
  hex.computeVertexNormals();
  parts.push(hex);
  const disc = (r, z, back, D, seg) => {
    const geo = flat(new THREE.CircleGeometry(r, seg));
    if (back) geo.rotateY(Math.PI);
    at(geo, ENG.x, ENG.y, z);
    return mapUV(geo, W, H, (n, c, p) => [D.cx + ((p.x - ENG.x) / r) * D.r, D.cy - ((p.y - ENG.y) / r) * D.r]);
  };
  parts.push(disc(0.5, 1.36, true, Q_FAN, 24));
  parts.push(disc(0.42, 5.8, false, Q_NOZ, 6));
  const hub = flat(new THREE.ConeGeometry(0.13, 0.24, 12));
  hub.rotateX(-Math.PI / 2);
  parts.push(mapUV(at(hub, ENG.x, ENG.y, 1.22), W, H, sw('metal')));
  for (let k = 0; k < 7; k++) {
    const blade = flat(new THREE.BoxGeometry(0.38, 0.1, 0.02));
    blade.rotateX(0.55);
    blade.translate(0.27, 0, 0);
    blade.rotateZ(Math.PI / 2 + (k * Math.PI * 2) / 7);
    parts.push(mapUV(at(blade, ENG.x, ENG.y, 1.3), W, H, sw('metal')));
  }
  // Kanone mit Mündungsdorn (Mittelspitze, drei Zinken)
  parts.push(lathe(GUN_PROF, GUN.x, GUN.y, 14, Q_GUN, W, H));
  const spike = flat(new THREE.ConeGeometry(0.03, 0.5, 8));
  spike.rotateX(-Math.PI / 2);
  parts.push(mapUV(at(spike, GUN.x, GUN.y, -2.22), W, H, sw('metal')));
  for (let k = 0; k < 3; k++) {
    const a = Math.PI / 2 + (k * Math.PI * 2) / 3;
    const spoke = flat(new THREE.BoxGeometry(0.16, 0.035, 0.045));
    spoke.translate(0.08, 0, 0);
    spoke.rotateZ(a);
    parts.push(mapUV(at(spoke, GUN.x, GUN.y, -1.97), W, H, sw('metal')));
    const prong = flat(new THREE.BoxGeometry(0.03, 0.03, 0.4));
    prong.translate(0.155, 0, -0.17);
    prong.rotateZ(a);
    parts.push(mapUV(at(prong, GUN.x, GUN.y, -1.97), W, H, sw('metal')));
  }
  _quarterGeo[kind] = mergeGeometries(parts).translate(-QOFF, 0, 0);
  return _quarterGeo[kind];
}

// ---------- Texturen je Lackierung (geteilt) ----------
const _tex = {};
function liveryTextures(variant) {
  if (!_tex[variant]) {
    const P = PALETTES[variant];
    _tex[variant] = { hull: paintHull(P), quarter: paintQuarter(P), dash: paintDash(P) };
  }
  return _tex[variant];
}

// ---------- Jäger ----------
function buildFighter(variant) {
  const P = PALETTES[variant];
  const T = liveryTextures(variant);
  const g = new THREE.Group();

  // Materialien je Instanz (Wracks dunkeln ihre Materialien ab), Texturen und Geometrien geteilt
  const hullMat = new THREE.MeshStandardMaterial({ map: T.hull, metalness: 0.25, roughness: 0.5 });
  const quarterMat = new THREE.MeshStandardMaterial({
    map: T.quarter.map, emissiveMap: T.quarter.emissiveMap, emissive: 0xffffff, emissiveIntensity: 1.2, metalness: 0.3, roughness: 0.48,
  });
  // Rauchglas wie Vorlage: dunkel getönt (grau mit leichtem Grünblaustich), Anzeigen darunter scheinen durch
  const glassMat = new THREE.MeshStandardMaterial({
    color: P.glass, metalness: 0.4, roughness: 0.08, emissive: P.glassEm, transparent: true, opacity: 0.5, flatShading: true,
  });
  const dashMat = new THREE.MeshStandardMaterial({
    map: T.dash.map, emissiveMap: T.dash.emissiveMap, emissive: 0xffffff, emissiveIntensity: 4, metalness: 0.2, roughness: 0.6,
  });
  const frameMat = new THREE.MeshStandardMaterial({ color: P.frame, metalness: 0.35, roughness: 0.45 });

  g.add(new THREE.Mesh(hullGeometry(), hullMat));
  const [canopyGeo, frameGeo] = canopyGeometry();
  const glass = new THREE.Mesh(canopyGeo, glassMat);
  glass.renderOrder = 1;
  const frame = new THREE.Mesh(frameGeo, frameMat);
  const dash = new THREE.Mesh(dashGeometry(), dashMat);
  g.add(dash, glass, frame);
  // Teile, die in der Cockpit-Perspektive ausgeblendet werden (der Innenraum ersetzt sie)
  g.userData.canopyParts = [glass, frame, dash];

  // Flügelviertel: Drehpunkt an der Rumpfseite, Inhalt kanonisch (oben rechts) und per Skalierung gespiegelt;
  // die unteren Viertel nutzen die Geometrie der unteren Flügel (tieferer Grundriss)
  const pivots = [];
  const engines = [];
  const plumes = [];
  const plumeMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const muzzleRefs = [];
  for (const side of [1, -1]) {
    for (const up of [1, -1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * PIV.x, up * PIV.y, 0);
      pivot.userData.sign = side * up;
      g.add(pivot);
      pivots.push(pivot);
      const q = new THREE.Mesh(quarterGeometry(up > 0 ? 'upper' : 'lower'), quarterMat);
      q.scale.set(side, up, 1);
      pivot.add(q);
      // Triebwerksflamme (Sprite direkt im Drehpunkt, nicht gespiegelt)
      const flame = glowSprite(P.flame, 1.5);
      flame.position.set(side * (ENG.x - QOFF), up * ENG.y, 6.3);
      pivot.add(flame);
      engines.push(flame);
      // Abgasstrahl: zwei ineinanderliegende, zum Ende verblassende Kegel (Länge folgt dem Schub)
      const plume = new THREE.Group();
      plume.position.set(side * (ENG.x - QOFF), up * ENG.y, 6.1);
      plume.add(new THREE.Mesh(plumeGeometry(P.flame), plumeMat));
      plume.visible = false;
      pivot.add(plume);
      plumes.push(plume);
      const muzzle = new THREE.Object3D();
      muzzle.position.set(side * (GUN.x - QOFF), up * GUN.y, MUZZLE_Z);
      pivot.add(muzzle);
      muzzleRefs.push(muzzle);
    }
  }

  // Flügelstellung setzen (0 = zu/flach, 1 = offen/X-Stellung) und Mündungspunkte nachführen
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
  // Schadensmodell: Flügelviertel 0 = rechts oben, 1 = rechts unten, 2 = links oben, 3 = links unten.
  // Ein abgebrochener Flügel wird nur ausgeblendet (Drehpunkt bleibt, setFoil bleibt gefahrlos); Kanone,
  // Triebwerk und Abgasstrahl hängen im Drehpunkt und verschwinden mit. wingMuzzle: Flügel je Mündung.
  g.userData.wingPivots = pivots;
  g.userData.wingMuzzle = [0, 3, 1, 2];
  g.userData.wingBroken = [false, false, false, false];
  // Stützpunkte für Wandkontakt je Flügel (Drehpunkt-Koordinaten): Spitze vorn/hinten und Flügelmitte
  g.userData.wingSamples = pivots.map((pv) => {
    const sd = pv.position.x > 0 ? 1 : -1;
    const up = pv.position.y > 0 ? 1 : -1;
    return [new THREE.Vector3(sd * 5.7, up * 0.25, -1.6), new THREE.Vector3(sd * 5.7, up * 0.25, 2.2), new THREE.Vector3(sd * 3.2, up * 0.25, 0.2)];
  });
  g.userData.setWingBroken = (i, broken) => {
    g.userData.wingBroken[i] = broken;
    pivots[i].visible = !broken;
  };
  // Schub 0 … ~1,5 → Länge und Dicke der Abgasstrahlen (0 = aus)
  let thrust = -1;
  g.userData.setThrust = (t) => {
    if (Math.abs(t - thrust) < 0.01) return;
    thrust = t;
    for (const pl of plumes) {
      pl.visible = t > 0.03;
      const r = 0.75 + 0.35 * Math.min(1, t);
      pl.scale.set(r, r, 0.4 + t * 6.5);
    }
  };
  g.userData.setThrust(0);
  // Abwechselnd feuern: oben rechts, unten links, unten rechts, oben links
  g.userData.muzzles = [muzzles[0], muzzles[3], muzzles[1], muzzles[2]];
  g.userData.missileMuzzle = new THREE.Vector3(0, -0.68, -2.0);
  addLandingGear(g);
  const sun = { value: 1 };
  maskSun(g, sun);
  g.userData.setSun = (v) => {
    sun.value = v;
  };
  g.userData.sun = sun;
  return g;
}

// ---------- Fahrwerk (Start und Rollen im Hangar wie in templates/Jet_Starting.mp4) ----------
// Bugfahrwerk unter der Nase, zwei leicht gespreizte Hauptfahrwerke unter dem hinteren Rumpf. Die Räder stehen
// GEAR_HEIGHT unter dem Ursprung des Jägers (Bodenfreiheit: Unterkante der zugeklappten Flügel ~1,45 m darüber).
export const GEAR_HEIGHT = 2.85;
let _gearGeo = null;
function gearGeometries() {
  if (_gearGeo) return _gearGeo;
  const parts = (list) => mergeGeometries(list.map((x) => (x.index ? x.toNonIndexed() : x)), false);
  const cyl = (r0, r1, len, seg, pos, rot = [0, 0, 0]) => {
    const c = new THREE.CylinderGeometry(r0, r1, len, seg);
    c.rotateX(rot[0]); c.rotateY(rot[1]); c.rotateZ(rot[2]);
    c.translate(...pos);
    return c;
  };
  const box = (w, h, d, pos) => new THREE.BoxGeometry(w, h, d).translate(...pos);
  const R = GEAR_HEIGHT;
  // Bugbein: Drehpunkt am Rumpfboden (y = −0,5), Beinlänge bis zur Radachse
  const noseLen = R - 0.5 - 0.3;
  const nose = parts([
    cyl(0.1, 0.08, noseLen, 8, [0, -noseLen / 2, 0]),
    cyl(0.14, 0.14, 0.5, 8, [0, -noseLen * 0.62, 0]), // Federbein-Hülse
    box(0.36, 0.08, 0.16, [0, -noseLen, 0]), // Gabel
    box(0.05, 0.4, 0.12, [-0.16, -noseLen - 0.06, 0]),
    box(0.05, 0.4, 0.12, [0.16, -noseLen - 0.06, 0]),
    cyl(0.04, 0.04, 0.9, 6, [0, -noseLen * 0.45, 0.32], [0.62, 0, 0]), // Strebe nach hinten
  ]);
  const noseWheel = parts([cyl(0.3, 0.3, 0.2, 16, [0, -noseLen, 0], [0, 0, Math.PI / 2])]);
  // Hauptbein: Drehpunkt am hinteren Rumpfboden (y = −0,95), schräg nach außen gespreizt
  const mainDrop = R - 0.95 - 0.452; // senkrechter Abstand Drehpunkt → Radachse (gespreiztes Doppelrad: äußeres Rad setzt auf)
  const mainSplay = Math.atan2(0.45, mainDrop);
  const mainLen = Math.hypot(0.45, mainDrop);
  const main = parts([
    cyl(0.13, 0.1, mainLen, 8, [0, -mainLen / 2, 0]),
    cyl(0.18, 0.18, 0.55, 8, [0, -mainLen * 0.6, 0]),
    box(0.22, 0.12, 0.5, [0, -mainLen, 0]), // Achsträger
    cyl(0.05, 0.05, 1.2, 6, [-0.32, -mainLen * 0.5, 0], [0, 0, -0.5]), // Knickstrebe zur Rumpfmitte
    box(0.04, 0.9, 0.7, [0.17, -0.45, 0]), // Fahrwerksklappe
  ]);
  const mainWheel = parts([
    cyl(0.4, 0.4, 0.24, 18, [0.16, -mainLen, 0], [0, 0, Math.PI / 2]),
    cyl(0.4, 0.4, 0.24, 18, [-0.14, -mainLen, 0], [0, 0, Math.PI / 2]),
  ]);
  _gearGeo = { nose, noseWheel, main, mainWheel, mainLen, noseLen, mainSplay };
  return _gearGeo;
}

// Sonnenlicht je Jäger dämpfbar (im Hangar fällt keine Sonne auf den Jäger): uniform sunMul skaliert den
// direkten Anteil der Richtungslichter. Alle Jäger teilen sich das Shaderprogramm, jeder hat eigene Werte.
// Alle Standard-Materialien unter root an den Sonnen-Regler uni hängen (je Material nur einmal)
export function maskSun(root, uni) {
  root.traverse((o) => {
    if (o.isMesh && o.material.isMeshStandardMaterial && !o.material.userData.sunMasked) {
      o.material.userData.sunMasked = true;
      sunMask(o.material, uni);
    }
  });
}

function sunMask(mat, uni) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.sunMul = uni;
    sh.fragmentShader = 'uniform float sunMul;\n' + sh.fragmentShader.replace(
      '#include <lights_fragment_begin>',
      THREE.ShaderChunk.lights_fragment_begin.replace(
        'getDirectionalLightInfo( directionalLight, directLight );',
        'getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= sunMul;',
      ),
    );
  };
  mat.customProgramCacheKey = () => 'fighterSun';
}

// Abgaskegel: Spitze nach hinten (+Z), Grundfläche an der Düse; Vertexfarbe verblasst zur Spitze (additiv).
// Ein Mesh je Düse: äußerer Kegel in der Flammenfarbe, innerer, kürzerer Kern fast weiß.
const _plumeGeo = new Map();
function plumeGeometry(flame) {
  if (_plumeGeo.has(flame)) return _plumeGeo.get(flame);
  const fc = new THREE.Color(flame);
  const core = new THREE.Color(0xdff4ff);
  const cone = (r, len, c) => {
    const cg = new THREE.ConeGeometry(r, len, 14, 6, true);
    cg.rotateX(Math.PI / 2); // Spitze von +Y nach +Z
    cg.translate(0, 0, len / 2);
    const pos = cg.attributes.position;
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const k = Math.pow(Math.max(0, 1 - pos.getZ(i) / len), 1.6);
      col[i * 3] = c.r * k;
      col[i * 3 + 1] = c.g * k;
      col[i * 3 + 2] = c.b * k;
    }
    cg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return cg.toNonIndexed();
  };
  const geo = mergeGeometries([cone(0.55, 1, fc), cone(0.28, 0.7, core)], false);
  _plumeGeo.set(flame, geo);
  return geo;
}

function addLandingGear(g) {
  const G = gearGeometries();
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa1a9, metalness: 0.7, roughness: 0.35 });
  const tire = new THREE.MeshStandardMaterial({ color: 0x202326, metalness: 0.1, roughness: 0.85 });
  const legs = [];
  const make = (geo, wheel, pos, splay, fold) => {
    const pivot = new THREE.Group();
    pivot.position.set(...pos);
    pivot.add(new THREE.Mesh(geo, metal), new THREE.Mesh(wheel, tire));
    pivot.userData.splay = splay;
    pivot.userData.fold = fold;
    g.add(pivot);
    legs.push(pivot);
  };
  make(G.nose, G.noseWheel, [0, -0.5, -3.55], 0, 1); // klappt nach vorn in den Rumpf
  // Hauptfahrwerke: leicht gespreizt (Radachse bei x ≈ ±1,4), Rad genau auf Bodenhöhe
  const spl = G.mainSplay;
  for (const s of [-1, 1]) {
    make(G.main, G.mainWheel, [s * 0.95, -0.95, 2.6], s * spl, -1);
    legs[legs.length - 1].scale.x = s; // Klappe und Strebe gespiegelt
  }
  let cur = -1;
  // t: 0 = eingefahren (unsichtbar), 1 = ausgefahren
  g.userData.setGear = (t) => {
    t = Math.max(0, Math.min(1, t));
    if (Math.abs(t - cur) < 1e-4) return;
    cur = t;
    const k = 1 - t;
    for (const p of legs) {
      p.visible = t > 0.02;
      // ausgefahren: Spreizung; beim Einfahren um die Querachse in den Rumpf klappen und kleiner werden
      p.rotation.set(p.userData.fold * k * 1.45, 0, p.userData.splay * t);
      const sc = 0.35 + 0.65 * t;
      p.scale.set(Math.sign(p.scale.x || 1) * sc, sc, sc);
    }
  };
  g.userData.gear = 0;
  g.userData.setGear(0);
}

// ---------- Spielerjäger „Falke“ ----------
// variant 'leader' = Lackierung wie Vorlage (orange + blaugrau), 'wing' = Flügelmann mit roter Akzentfarbe,
// 'grau' = blaugraue Reiseflug-Lackierung der Vorlage mit zugeklappten Flügeln (optional)
export function buildPlayerShip(variant = 'leader') {
  return buildFighter(variant === 'wing' || variant === 'grau' ? variant : 'leader');
}

