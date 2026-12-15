// Jäger der eigenen Staffel „X-90 Spearhead“ (Vorlagen templates/Jaeger_ausgeklappt.jpg, templates/Jaeger_zusammengeklappt.jpg).
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m. Länge ≈12,5 m (Nase z=−6,62 … Düsen z=+5,92), Spannweite offen ≈9 m.
// Aufbau: Rumpf als ein Mesh mit gemaltem Atlas (Ober-, Unter-, Seiten-, Front- und Heckprojektion), Haube (Glas + Rahmen)
// und je Flügelviertel EIN zusammengeführtes Mesh (Flügel, Wurzelblock, Triebwerk mit Lüfter und Düse, Kanone mit Mündungsdorn)
// mit eigenem Atlas. Geometrien und Texturen werden zwischen allen Instanzen geteilt; Materialien bekommt jede Instanz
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
  glass: 0x3f6a8a, glassEm: 0x0a1a28, frame: 0xd2d7dc, seatLight: '#ffb040',
};
const PALETTES = {
  leader: BASE,
  wing: { ...BASE, accent: '#d8402a' },
  enemy: {
    ...BASE, hull: '#5c6169', hull2: '#4c5158', panel: 'rgba(20,22,26,0.6)', panelLight: 'rgba(255,255,255,0.12)',
    nose: '#2c2f35', noseDark: '#1f2226', accent: '#d02a2a', blue: '#8a2a30', blueDark: '#6a2025',
    dark: '#24272c', darker: '#16181b', metal: '#4f545c', edge: '#454a52', engRear: '#33373d',
    lip: '#a04040', glowCol: '#ffb0a0', glowEm: '#ff5a40', flame: 0xff3a22,
    glass: 0x3a0c0c, glassEm: 0x300606, frame: 0x4a4f57, seatLight: '#ff4030',
  },
};

// ---------- Maße ----------
const FOIL_OPEN = 0.36; // rad je Flügel (~20,6°) – X-Stellung
const FOIL_CLOSED = 0.015; // flach (Reiseflug); obere und untere Flügel liegen knapp übereinander
const PIV = { x: 0.62, y: 0.1 }; // Drehachse der Flügel an der Rumpfseite
const ENG = { x: 0.86, y: 0.42 }; // Triebwerksachse im Flügelviertel (kanonisch: oben rechts)
const GUN = { x: 3.96, y: 0.11 }; // Kanonenachse an der Flügelspitze
const MUZZLE_Z = -2.47;
const WING_TIP = 3.82;
const zLE = 2.0;
const zTE = (x) => 4.8 - (0.9 * x) / WING_TIP;
const wingT = (x) => 0.09 - (0.055 * x) / WING_TIP; // halbe Flügeldicke

// Rumpfquerschnitte: [z, hw, yc, hs, tw, yt, sw, ys, bw, yb, ti, yw]
// hw/yc/hs = Seitenkante (halbe Breite, Mitte, halbe Höhe), tw/yt = Oberkante, sw/ys = Schulter,
// bw/yb = Unterseite, ti/yw = innerer Oberpunkt (im Cockpit: Wanne, sonst flach).
const HULL = [
  [-6.62, 0.13, 0.02, 0.025, 0.05, 0.075, 0.1, 0.055, 0.06, -0.06, 0.02, 0.075],
  [-6.35, 0.29, 0.02, 0.045, 0.13, 0.19, 0.24, 0.13, 0.16, -0.17, 0.05, 0.19],
  [-5.7, 0.45, 0.02, 0.06, 0.21, 0.31, 0.39, 0.21, 0.26, -0.32, 0.08, 0.31],
  [-4.82, 0.6, 0.02, 0.07, 0.29, 0.44, 0.52, 0.29, 0.35, -0.43, 0.1, 0.44],
  [-3.4, 0.71, 0.02, 0.08, 0.37, 0.6, 0.62, 0.37, 0.43, -0.47, 0.12, 0.6],
  [-2.2, 0.77, 0.025, 0.085, 0.45, 0.72, 0.68, 0.42, 0.49, -0.49, 0.15, 0.72],
  [-1.26, 0.8, 0.03, 0.09, 0.6, 0.735, 0.74, 0.44, 0.52, -0.5, 0.3, 0.735],
  [-1.18, 0.805, 0.03, 0.09, 0.6, 0.735, 0.745, 0.44, 0.525, -0.5, 0.5, 0.46],
  [0.4, 0.83, 0.03, 0.1, 0.6, 0.74, 0.76, 0.45, 0.55, -0.52, 0.5, 0.46],
  [0.48, 0.83, 0.03, 0.1, 0.5, 0.8, 0.76, 0.45, 0.55, -0.52, 0.2, 0.8],
  [4.55, 0.82, 0.03, 0.1, 0.5, 0.8, 0.75, 0.45, 0.54, -0.5, 0.2, 0.8],
  [5.0, 0.7, 0.03, 0.08, 0.42, 0.7, 0.63, 0.38, 0.45, -0.42, 0.17, 0.7],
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
  { z: -1.25, b: 0.615, by: 0.73, s: [0.52, 0.93], t: [0.28, 1.01] },
  { z: -0.3, b: 0.63, by: 0.735, s: [0.53, 0.975], t: [0.33, 1.055] },
  { z: 0.62, b: 0.61, by: 0.74, s: [0.51, 0.95], t: [0.31, 1.03] },
  { z: 0.85, b: 0.5, by: 0.79, s: [0.43, 0.88], t: [0.25, 0.93] },
];

// Triebwerk (kanonisch, Achse bei ENG): [z, r, Farbschlüssel des folgenden Abschnitts]
const ENG_PROF = [
  [1.42, 0.33, 'intake'], [1.29, 0.425, 'lip'], [1.27, 0.478, 'lip2'], [1.36, 0.483, 'band'], [1.98, 0.483, 'white'],
  [3.42, 0.48, 'white2'], [3.6, 0.4, 'step'], [3.62, 0.36, 'rear'], [5.18, 0.36, 'blue'], [5.32, 0.365, 'nozzle'],
  [5.92, 0.33, 'rim'], [5.92, 0.27, 'inner'], [5.8, 0.265, null],
];
// Kanone (kanonisch, Achse bei GUN)
const GUN_PROF = [
  [-1.97, 0, 'metal'], [-1.97, 0.042, 'metal'], [-0.62, 0.046, 'dark'], [-0.62, 0.078, 'collar'], [-0.4, 0.078, 'dark'],
  [-0.4, 0.056, 'glow'], [1.28, 0.062, 'dark'], [1.28, 0.105, 'cone'], [1.45, 0.17, 'rib'], [1.86, 0.17, 'white2'],
  [1.92, 0.195, 'white'], [3.22, 0.195, 'white2'], [3.3, 0.165, 'white'], [3.92, 0.165, 'ring'], [3.98, 0.185, 'white'],
  [4.08, 0.185, 'cap'], [4.32, 0.15, 'dark'], [4.34, 0, null],
];
const profileT = (prof) => {
  const t = [0];
  for (let i = 1; i < prof.length; i++) t.push(t[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
  return t.map((v) => v / t[t.length - 1]);
};

// ---------- Atlas-Layout ----------
// Rumpf: 2048×1280, 160 px/m. Oben/Unten: X = z, Y = x; Seite: X = z, Y = y; Front/Heck: X = x, Y = y.
const HA = { W: 2048, H: 1280, S: 160 };
const HSW = ['hull', 'hull2', 'dark', 'darker', 'metal', 'nose', 'edge', 'blue'];
const hullSwatch = (k) => [716 + HSW.indexOf(k) * 40, 976];
// Flügelviertel: 2048×1024. Flügel außen/innen (120 px/m), Triebwerks- und Kanonenabwicklung, Scheiben, Farbfelder.
const QA = { W: 2048, H: 1024, SW: 120 };
const Q_ENG = { x: 560, y: 0, w: 512, h: 1024 };
const Q_GUN = { x: 1100, y: 0, w: 256, h: 1024 };
const Q_FAN = { cx: 1520, cy: 140, r: 120 };
const Q_NOZ = { cx: 1520, cy: 410, r: 120 };
const QSW = ['hull', 'hull2', 'dark', 'darker', 'metal', 'edge'];
const qSwatch = (k) => [1416 + QSW.indexOf(k) * 40, 620];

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
  HSW.forEach((k) => fillR(g, P[k], 700 + HSW.indexOf(k) * 40, 960, 32, 32));
  const lw = 0.013; // Plattenfuge ≈2 px
  const region = (ox, oy, flip) => g.setTransform(S, 0, 0, flip ? -S : S, ox, oy);

  // ----- Oberseite (X = z, Y = x) -----
  g.save();
  g.beginPath();
  g.rect(0, 0, W, 320);
  g.clip();
  region(6.7 * S, S, false);
  grime(g, r, -6.7, -1, 11.8, 2, 260, 0.25);
  // Mittelband und Längsfugen
  fillR(g, P.hull2, -4.82, -0.2, 2.6, 0.4);
  for (const s of [1, -1]) {
    line(g, P.panel, lw, [[-4.82, s * 0.2], [-2.2, s * 0.2]]);
    line(g, P.panel, lw, [[-4.82, s * 0.33], [-2.25, s * 0.45], [-1.3, s * 0.6]]);
    line(g, P.panel, lw, [[0.5, s * 0.45], [4.9, s * 0.45]]);
    // Blaugraue Seitenstreifen und orange Marken neben der Haube
    fillP(g, P.blue, [[-3.35, s * 0.42], [-1.35, s * 0.6], [-1.35, s * 0.68], [-3.35, s * 0.5]]);
    fillR(g, P.accent, -0.22, s * 0.62, 0.7, s * 0.13);
  }
  for (const z of [-3.6, -2.9]) line(g, P.panel, lw, [[z, -0.33], [z, 0.33]]);
  // Nasenkegel (dunkel) mit Fasen und Sensorschlitz
  fillR(g, P.nose, -6.75, -1, 1.93, 2);
  line(g, P.noseDark, 0.03, [[-4.82, -0.7], [-4.82, 0.7]]);
  for (const s of [1, -1]) line(g, P.noseDark, lw, [[-4.85, s * 0.27], [-6.45, s * 0.08]]);
  fillR(g, P.noseDark, -5.9, -0.075, 0.7, 0.15);
  fillR(g, '#8a929b', -5.82, -0.035, 0.54, 0.07);
  // Orange Kennung hinter der Nase, blaugraues Feld vor der Haube
  fillR(g, P.accent, -4.72, -0.16, 0.74, 0.32);
  strokeR(g, 'rgba(120,60,10,0.5)', lw, -4.72, -0.16, 0.74, 0.32);
  fillR(g, P.blue, -2.45, -0.11, 0.3, 0.22);
  fillR(g, P.panel, -3.3, -0.04, 0.12, 0.08);
  // Cockpitwanne: Sitz, Konsolen mit Lichtern
  fillR(g, P.darker, -1.25, -0.6, 1.72, 1.2);
  fillR(g, '#3a3f46', -0.2, -0.22, 0.6, 0.44);
  fillR(g, '#4a5058', -0.15, -0.16, 0.45, 0.32);
  fillR(g, '#30343a', 0.3, -0.18, 0.12, 0.36);
  fillR(g, '#2f3338', -1.18, -0.46, 0.3, 0.92);
  for (let k = 0; k < 9; k++) fillR(g, k % 3 ? P.seatLight : '#60c0ff', -1.12 + (k % 3) * 0.08, -0.38 + Math.floor(k / 3) * 0.3, 0.05, 0.1);
  for (const s of [1, -1]) {
    fillR(g, '#30343a', -0.85, s * 0.3, 0.85, s * 0.17);
    for (let k = 0; k < 5; k++) fillR(g, k % 2 ? P.seatLight : '#d0d8e0', -0.8 + k * 0.16, s * 0.36, 0.06, s * 0.05);
  }
  // Rückenpartie hinter der Haube: dunkles, vertieftes Technikfeld
  fillR(g, P.dark, 0.9, -0.36, 4.05, 0.72);
  strokeR(g, P.darker, 0.02, 0.9, -0.36, 4.05, 0.72);
  for (const s of [1, -1]) {
    line(g, P.metal, 0.035, [[1.0, s * 0.29], [4.85, s * 0.29]]);
    for (const z of [1.7, 2.1, 3.3, 3.75, 4.2]) fillR(g, P.darker, z, s * 0.06, 0.28, s * 0.18);
  }
  fillR(g, '#5a6068', 1.75, -0.12, 0.5, 0.24);
  fillR(g, '#5a6068', 3.15, -0.14, 0.45, 0.28);
  for (let k = 0; k < 4; k++) fillR(g, P.darker, 3.95 + k * 0.22, -0.2, 0.14, 0.4);
  line(g, P.darker, 0.02, [[1.0, 0], [4.85, 0]]);
  // Platten neben dem Rücken
  for (const s of [1, -1]) {
    for (const z of [1.0, 2.2, 3.4]) strokeR(g, P.panel, lw, z, s * 0.4, 1.1, s * 0.45);
    fillR(g, P.hull2, 4.55, s * 0.36, 0.45, s * 0.55);
    fillR(g, P.panel, 1.4, s * 0.55, 0.3, s * 0.08);
  }
  line(g, P.panel, lw, [[4.55, -0.9], [4.55, 0.9]]);
  g.restore();

  // ----- Unterseite (X = z, Y = x) -----
  g.save();
  g.beginPath();
  g.rect(0, 320, W, 320);
  g.clip();
  g.setTransform(1, 0, 0, 1, 0, 0);
  fillR(g, P.hull2, 0, 320, W, 320);
  region(6.7 * S, 320 + S, false);
  grime(g, r, -6.7, -1, 11.8, 2, 260, 0.25);
  fillR(g, P.nose, -6.75, -1, 1.93, 2);
  line(g, P.noseDark, 0.03, [[-4.82, -0.7], [-4.82, 0.7]]);
  fillR(g, P.noseDark, -5.6, -0.05, 0.4, 0.1);
  for (const s of [1, -1]) {
    line(g, P.panel, lw, [[-4.75, s * 0.24], [4.95, s * 0.26]]);
    // lange Schlitze an den Seiten
    fillR(g, P.darker, -3.2, s * 0.37, 2.7, s * 0.07);
    line(g, P.panelLight, 0.01, [[-3.2, s * 0.36], [-0.5, s * 0.36]]);
    fillR(g, P.dark, 4.12, s * 0.07, 0.5, s * 0.17);
    strokeR(g, P.panel, lw, 2.6, s * 0.3, 1.5, s * 0.35);
  }
  for (const z of [-3.0, -1.0, 0.5, 2.3, 4.0]) line(g, P.panel, lw, [[z, -0.55], [z, 0.55]]);
  strokeR(g, P.panel, lw, 0.65, -0.24, 1.6, 0.48);
  line(g, P.panel, lw, [[0.65, 0], [2.25, 0]]);
  fillR(g, P.darker, -2.25, -0.09, 0.42, 0.18); // Raketenschacht
  fillR(g, P.dark, -1.75, -0.08, 0.22, 0.16);
  strokeR(g, P.panel, lw, -4.4, -0.14, 0.9, 0.28);
  fillR(g, P.panel, 3.0, -0.05, 0.3, 0.1);
  g.restore();

  // ----- Seite (X = z, Y = y) -----
  g.save();
  g.beginPath();
  g.rect(0, 640, W, 304);
  g.clip();
  region(6.7 * S, 640 + 1.15 * S, true);
  fillR(g, P.hull2, -6.75, -0.07, 12, -0.7);
  grime(g, r, -6.7, -0.75, 11.8, 1.9, 220, 0.25);
  // Nasenkegel mit schräger Fuge
  fillP(g, P.nose, [[-6.75, 1.15], [-5.08, 1.15], [-5.05, 0.5], [-4.66, -0.6], [-4.6, -0.8], [-6.75, -0.8]]);
  line(g, P.noseDark, 0.025, [[-5.05, 0.5], [-4.66, -0.6]]);
  line(g, P.noseDark, lw, [[-6.6, 0.02], [-4.86, 0.02]]);
  fillR(g, P.noseDark, -5.6, -0.2, 0.35, 0.06);
  // Orange Linie an der Oberkante, blaugraue Felder, orange Blöcke
  const yt = (z) => hullAt(z, 5);
  fillP(g, P.accent, [[-5.0, yt(-5.0) - 0.02], [-3.9, yt(-3.9) - 0.02], [-3.9, yt(-3.9) - 0.08], [-5.0, yt(-5.0) - 0.08]]);
  fillR(g, P.blue, -4.75, 0.04, 0.7, 0.21);
  fillR(g, P.blue, -3.4, 0.1, 2.16, 0.2);
  fillR(g, P.blueDark, -3.4, 0.1, 2.16, 0.03);
  fillR(g, P.accent, -0.25, 0.04, 0.4, 0.3);
  fillR(g, P.accent, -0.25, -0.08, 0.4, -0.18);
  fillR(g, P.accent, -4.5, -0.15, 0.4, -0.05);
  // Schräge Abdeckung und dunkler Ansaugschlitz unter der Kante
  fillP(g, P.edge, [[-2.65, 0.35], [-2.0, 0.35], [-2.1, 0.53], [-2.5, 0.53]]);
  g.fillStyle = P.darker;
  g.beginPath();
  g.roundRect(-3.4, -0.31, 1.75, 0.13, 0.06);
  g.fill();
  circle(g, '#6a7079', -1.86, -0.245, 0.04);
  circle(g, '#6a7079', -1.75, -0.245, 0.04);
  // Fugen
  for (const z of [-3.6, -1.52, -0.21, 1.14, 3.0, 4.55]) line(g, P.panel, lw, [[z, -0.7], [z, 1.1]]);
  line(g, P.panel, lw, [[-4.86, 0.11], [5.0, 0.13]]);
  line(g, P.panel, lw, [[-4.86, -0.07], [5.0, -0.07]]);
  line(g, P.panel, lw, [[-4.6, 0.36], [-1.3, 0.55]]);
  strokeR(g, P.panel, lw, -1.3, 0.2, 0.9, 0.22);
  fillR(g, P.panel, -1.0, 0.27, 0.1, 0.05);
  fillR(g, P.panel, -0.85, 0.27, 0.1, 0.05);
  // Heckpartie zwischen den Flügeln: Technikfeld mit Lüftungsschlitzen
  fillR(g, P.metal, 1.2, -0.42, 3.8, 0.78);
  for (let k = 0; k < 8; k++) fillR(g, P.dark, 1.5 + k * 0.42, -0.25, 0.26, 0.42);
  line(g, P.darker, 0.02, [[1.2, 0.36], [5.0, 0.36]]);
  line(g, P.darker, 0.02, [[1.2, -0.42], [5.0, -0.42]]);
  fillR(g, P.hull2, 4.55, -0.5, 0.45, 1.3);
  g.restore();

  // ----- Front (Nasenspitze) -----
  g.save();
  g.beginPath();
  g.rect(0, 944, 330, 304);
  g.clip();
  region(S, 944 + 1.15 * S, true);
  fillR(g, P.nose, -1, -0.8, 2, 2);
  line(g, P.noseDark, lw, [[-0.3, 0.02], [0.3, 0.02]]);
  g.restore();

  // ----- Heck: Sechseck-Wabenfeld -----
  g.save();
  g.beginPath();
  g.rect(340, 944, 330, 304);
  g.clip();
  region(340 + S, 944 + 1.15 * S, true);
  fillR(g, P.hull2, -1, -0.8, 2, 2);
  const cy = 0.14;
  fillP(g, P.dark, hexPts(0, cy, 0.52));
  for (let k = 0; k < 48; k++) {
    const a = (k / 48) * Math.PI * 2;
    line(g, k % 2 ? P.darker : '#5a6068', 0.018, [[Math.cos(a) * 0.24, cy + Math.sin(a) * 0.24], [Math.cos(a) * 0.47, cy + Math.sin(a) * 0.47]]);
  }
  line(g, '#6a7079', 0.02, hexPts(0, cy, 0.47), true);
  fillP(g, '#3a3f46', hexPts(0, cy, 0.25));
  line(g, '#6a7079', 0.02, hexPts(0, cy, 0.25), true);
  fillP(g, P.darker, hexPts(0, cy, 0.14));
  line(g, '#5a6068', 0.015, hexPts(0, cy, 0.14), true);
  fillR(g, P.edge, -0.16, 0.6, 0.32, 0.1);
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
  QSW.forEach((k) => fillR(g, P[k], 1400 + QSW.indexOf(k) * 40, 604, 32, 32));
  const lw = 0.014;

  // ----- Flügel außen (X = x, Y = z) -----
  const wingRegion = (oy) => g.setTransform(SW, 0, 0, SW, 16, oy - 1.9 * SW);
  wingRegion(16);
  grime(g, r, 0, 1.9, 4.1, 3.2, 160, 0.25);
  const te = (x) => zTE(x);
  // Wurzelbereich am Triebwerk etwas dunkler
  fillR(g, P.hull2, 0, 1.9, 1.3, 3.2);
  // Wurzelblock (weiß) mit drei Schlitzen, dunkles Lochgitter dahinter
  fillR(g, P.hull, 1.4, 2.1, 0.46, 1.15);
  strokeR(g, P.panel, lw, 1.4, 2.1, 0.46, 1.15);
  for (const x of [1.48, 1.6, 1.72]) fillR(g, P.dark, x, 2.75, 0.06, 0.4);
  fillR(g, P.dark, 1.38, 3.3, 0.5, 0.95);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 19; j++) circle(g, P.darker, 1.41 + i * 0.047, 3.33 + j * 0.047, 0.014);
  fillP(g, P.hull, [[1.38, 4.25], [1.88, 4.25], [1.88, 4.4], [1.38, 4.6]]);
  // Fugen
  line(g, P.panel, lw, [[1.9, 2.25], [1.9, te(1.9)]]);
  line(g, P.panel, lw, [[1.3, 2.25], [3.7, 2.25]]);
  line(g, P.panel, lw, [[3.7, 2.25], [3.7, te(3.7)]]);
  line(g, P.panel, lw, [[1.9, 3.55], [2.42, 3.55], [2.42, te(2.42)]]);
  line(g, P.panel, lw, [[2.42, 2.25], [2.42, 2.98]]);
  line(g, P.panel, lw, [[0.3, 3.0], [1.3, 3.0]]);
  // Vorderkante: graue Leiste
  fillR(g, P.edge, 0, 1.9, 4.1, 0.24);
  line(g, P.panel, lw, [[0, 2.14], [4.1, 2.14]]);
  // Blaugraues L-Feld
  fillR(g, P.blue, 2.9, 2.3, 0.55, 0.84);
  fillR(g, P.blue, 2.42, 2.98, 1.03, 0.16);
  line(g, P.blueDark, lw, [[2.9, 2.3], [3.45, 2.3], [3.45, 3.14], [2.42, 3.14], [2.42, 2.98], [2.9, 2.98]], true);
  // kleiner Pfeil
  line(g, 'rgba(255,255,255,0.8)', 0.02, [[3.02, 2.92], [3.22, 2.72]]);
  line(g, 'rgba(255,255,255,0.8)', 0.02, [[3.13, 2.72], [3.22, 2.72], [3.22, 2.81]]);
  // Streifen an der Hinterkante: drei blaugrau, einer in Akzentfarbe (wurzelseitig)
  const stripe = (x, col) => fillP(g, col, [[x, te(x) - 0.55], [x + 0.13, te(x + 0.13) - 0.55], [x + 0.13, te(x + 0.13) + 0.1], [x, te(x) + 0.1]]);
  stripe(2.5, P.accent);
  for (const x of [2.72, 2.94, 3.16]) stripe(x, P.blue);
  // Kleinteile
  strokeR(g, P.panel, lw, 2.55, 3.45, 0.22, 0.08);
  fillR(g, P.panel, 2.0, 2.5, 0.16, 0.06);
  fillR(g, P.hull2, 3.7, 1.9, 0.4, 3.2);
  // Hinterkante dunkler
  line(g, P.dark, 0.03, [[0, te(0) - 0.015], [4.1, te(4.1) - 0.015]]);
  g.setTransform(1, 0, 0, 1, 0, 0);

  // ----- Flügel innen (zur anderen Flügelfläche hin) -----
  g.save();
  g.beginPath();
  g.rect(0, 420, 530, 400);
  g.clip();
  fillR(g, P.hull2, 0, 420, 530, 400);
  wingRegion(436);
  grime(g, r, 0, 1.9, 4.1, 3.2, 160, 0.25);
  fillR(g, P.edge, 0, 1.9, 4.1, 0.24);
  for (const [x, z, w, h] of [[1.95, 3.0, 0.6, 0.6], [2.85, 3.15, 0.4, 0.4], [1.4, 2.4, 0.38, 0.5]]) {
    fillR(g, P.dark, x, z, w, h);
    line(g, P.metal, 0.02, [[x, z], [x + w, z]]);
    fillR(g, P.darker, x + 0.05, z + 0.08, w - 0.1, 0.06);
  }
  fillR(g, P.accent, 3.3, 2.28, 0.1, 0.24);
  line(g, P.panel, lw, [[1.3, 2.25], [3.7, 2.25]]);
  for (const x of [1.3, 2.7, 3.7]) line(g, P.panel, lw, [[x, 2.25], [x, te(x)]]);
  line(g, P.dark, 0.03, [[0, te(0) - 0.015], [4.1, te(4.1) - 0.015]]);
  g.restore();

  // ----- Triebwerks- und Kanonenabwicklung (u = Winkel, v = Profilweg) -----
  const lathePaint = (rect, prof, paint) => {
    const t = profileT(prof);
    for (let i = 0; i < prof.length - 1; i++) {
      const y0 = rect.y + t[i] * rect.h, y1 = rect.y + t[i + 1] * rect.h;
      paint(prof[i][2], rect.x, y0, rect.w, Math.max(1, y1 - y0));
    }
  };
  const PL = 'rgba(60,66,74,0.6)';
  lathePaint(Q_ENG, ENG_PROF, (k, x, y, w, h) => {
    const col = { intake: P.darker, lip: P.lip, lip2: '#6f98bb', band: P.blue, white: P.hull, white2: P.hull2, step: P.dark, rear: P.engRear, blue: '#6aa8d8', nozzle: '#2e3238', rim: '#4a4f56', inner: '#1c1f23' }[k];
    fillR(g, col, x, y - 0.5, w, h + 1);
    if (k === 'band') {
      fillR(g, P.accent, x, y + h * 0.62, w, h * 0.12);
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
    if (k === 'rear') {
      for (let j = 0; j < 12; j++) fillR(g, 'rgba(30,34,40,0.6)', x + (j / 12) * w, y, 2, h);
      for (const f of [0.2, 0.55, 0.85]) fillR(g, 'rgba(30,34,40,0.6)', x, y + f * h, w, 2);
      for (const u of [0.25, 0.75]) strokeR(g, 'rgba(160,170,180,0.5)', 2, x + (u - 0.06) * w, y + h * 0.28, 0.12 * w, h * 0.22);
    }
    if (k === 'blue') fillR(g, 'rgba(255,255,255,0.3)', x, y + h * 0.2, w, h * 0.2);
    if (k === 'nozzle') for (let j = 0; j < h; j += 7) fillR(g, '#454a51', x, y + j, w, 3);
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
      if (c.z > 4.7) return [340 + (p.x + 1) * S, 944 + (1.15 - p.y) * S];
      if (c.z < -4.6) return [(p.x + 1) * S, 944 + (1.15 - p.y) * S];
      return hullSwatch('hull2');
    }
    if (ay >= ax) return [(p.z + 6.7) * S, (n.y > 0 ? 0 : 320) + (p.x + 1) * S];
    return [(p.z + 6.7) * S, 640 + (1.15 - p.y) * S];
  });
  const parts = [body];
  // Zwei Kuppeln auf dem Rücken (Sensor/Astromech-Abdeckungen)
  for (const [z, rr] of [[1.35, 0.2], [2.72, 0.18]]) {
    parts.push(mapUV(flat(at(new THREE.CylinderGeometry(rr + 0.05, rr + 0.07, 0.08, 16), 0, 0.82, z)), W, H, sw('darker')));
    const dome = flat(new THREE.SphereGeometry(rr, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2));
    dome.scale(1, 0.75, 1);
    parts.push(mapUV(at(dome, 0, 0.86, z), W, H, sw('metal')));
    parts.push(mapUV(flat(at(new THREE.CylinderGeometry(rr * 0.45, rr * 0.45, 0.04, 12), 0, 0.86 + rr * 0.75, z)), W, H, sw('dark')));
  }
  // Leitungen neben den Kuppeln
  for (const s of [1, -1]) {
    const pipe = flat(new THREE.CylinderGeometry(0.035, 0.035, 3.8, 6));
    pipe.rotateX(Math.PI / 2);
    parts.push(mapUV(at(pipe, s * 0.29, 0.81, 2.9), W, H, sw('metal')));
  }
  // Erhabener Sechseckrahmen um das Heck-Wabenfeld
  const rim = lathe([[4.98, 0.56, 0], [5.07, 0.55, 0], [5.07, 0.47, 0], [4.99, 0.46, null]], 0, 0.14, 6, { x: 812, y: 966, w: 8, h: 20 }, W, H);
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

// ---------- Flügelviertel (kanonisch oben rechts; andere Viertel gespiegelt) ----------
let _quarterGeo = null;
function quarterGeometry() {
  if (_quarterGeo) return _quarterGeo;
  const { W, H, SW } = QA;
  const sw = (k) => () => qSwatch(k);
  const parts = [];
  // Flügelplatte: Loft entlang der Spannweite (Ringe in (−z, y), danach um y gedreht)
  const sec = (x) => {
    const t = wingT(x), le = zLE, tr = zTE(x);
    return { z: x, pts: [[-le, 0], [-(le + 0.16), t], [-(tr - 0.12), t * 0.65], [-tr, 0], [-(tr - 0.12), -t * 0.65], [-(le + 0.16), -t]] };
  };
  const wing = loftGeometry([sec(0), sec(WING_TIP)]);
  wing.rotateY(Math.PI / 2);
  const wingMap = (n, c, p) => {
    if (Math.abs(n.y) > 0.7) return [16 + p.x * SW, (n.y > 0 ? 16 : 436) + (p.z - 1.9) * SW];
    return qSwatch('edge');
  };
  parts.push(mapUV(wing, W, H, wingMap));
  // Wurzelblock neben dem Triebwerk
  const block = flat(new THREE.BoxGeometry(0.46, 0.13, 1.15));
  parts.push(mapUV(at(block, 1.63, wingT(1.55) + 0.05, 2.675), W, H, (n, c, p) => (n.y > 0.7 ? [16 + p.x * SW, 16 + (p.z - 1.9) * SW] : qSwatch('hull2'))));
  // Triebwerk mit Lüfter (Scheibe, Nabe, drei Schaufeln) und Düsenkern
  parts.push(lathe(ENG_PROF, ENG.x, ENG.y, 24, Q_ENG, W, H));
  const disc = (r, z, back, D) => {
    const geo = flat(new THREE.CircleGeometry(r, 24));
    if (back) geo.rotateY(Math.PI);
    at(geo, ENG.x, ENG.y, z);
    return mapUV(geo, W, H, (n, c, p) => [D.cx + ((p.x - ENG.x) / r) * D.r, D.cy - ((p.y - ENG.y) / r) * D.r]);
  };
  parts.push(disc(0.33, 1.42, true, Q_FAN));
  parts.push(disc(0.265, 5.8, false, Q_NOZ));
  const hub = flat(new THREE.ConeGeometry(0.085, 0.2, 12));
  hub.rotateX(-Math.PI / 2);
  parts.push(mapUV(at(hub, ENG.x, ENG.y, 1.32), W, H, sw('metal')));
  for (let k = 0; k < 3; k++) {
    const blade = flat(new THREE.BoxGeometry(0.26, 0.045, 0.025));
    blade.translate(0.16, 0, 0);
    blade.rotateZ(Math.PI / 2 + (k * Math.PI * 2) / 3);
    parts.push(mapUV(at(blade, ENG.x, ENG.y, 1.37), W, H, sw('metal')));
  }
  // Kanone mit Mündungsdorn (Mittelspitze, drei Zinken)
  parts.push(lathe(GUN_PROF, GUN.x, GUN.y, 14, Q_GUN, W, H));
  const spike = flat(new THREE.ConeGeometry(0.03, 0.5, 8));
  spike.rotateX(-Math.PI / 2);
  parts.push(mapUV(at(spike, GUN.x, GUN.y, -2.22), W, H, sw('metal')));
  for (let k = 0; k < 3; k++) {
    const a = Math.PI / 2 + (k * Math.PI * 2) / 3;
    const spoke = flat(new THREE.BoxGeometry(0.13, 0.03, 0.04));
    spoke.translate(0.065, 0, 0);
    spoke.rotateZ(a);
    parts.push(mapUV(at(spoke, GUN.x, GUN.y, -1.97), W, H, sw('metal')));
    const prong = flat(new THREE.BoxGeometry(0.026, 0.026, 0.34));
    prong.rotateX(0.0);
    prong.translate(0.125, 0, -0.15);
    prong.rotateZ(a);
    parts.push(mapUV(at(prong, GUN.x, GUN.y, -1.97), W, H, sw('metal')));
  }
  _quarterGeo = mergeGeometries(parts);
  return _quarterGeo;
}

// ---------- Texturen je Lackierung (geteilt) ----------
const _tex = {};
function liveryTextures(variant) {
  if (!_tex[variant]) {
    const P = PALETTES[variant];
    _tex[variant] = { hull: paintHull(P), quarter: paintQuarter(P) };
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
  const glassMat = new THREE.MeshStandardMaterial({
    color: P.glass, metalness: 0.6, roughness: 0.08, emissive: P.glassEm, transparent: true, opacity: 0.86, flatShading: true,
  });
  const frameMat = new THREE.MeshStandardMaterial({ color: P.frame, metalness: 0.35, roughness: 0.45 });

  g.add(new THREE.Mesh(hullGeometry(), hullMat));
  const [canopyGeo, frameGeo] = canopyGeometry();
  const glass = new THREE.Mesh(canopyGeo, glassMat);
  glass.renderOrder = 1;
  const frame = new THREE.Mesh(frameGeo, frameMat);
  g.add(glass, frame);
  // Teile, die in der Cockpit-Perspektive ausgeblendet werden (der Innenraum ersetzt sie)
  g.userData.canopyParts = [glass, frame];

  // Flügelviertel: Drehpunkt an der Rumpfseite, Inhalt kanonisch (oben rechts) und per Skalierung gespiegelt
  const qGeo = quarterGeometry();
  const pivots = [];
  const engines = [];
  const muzzleRefs = [];
  for (const side of [1, -1]) {
    for (const up of [1, -1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * PIV.x, up * PIV.y, 0);
      pivot.userData.sign = side * up;
      g.add(pivot);
      pivots.push(pivot);
      const q = new THREE.Mesh(qGeo, quarterMat);
      q.scale.set(side, up, 1);
      pivot.add(q);
      // Triebwerksflamme (Sprite direkt im Drehpunkt, nicht gespiegelt)
      const flame = glowSprite(P.flame, 1.6);
      flame.position.set(side * ENG.x, up * ENG.y, 6.3);
      pivot.add(flame);
      engines.push(flame);
      const muzzle = new THREE.Object3D();
      muzzle.position.set(side * GUN.x, up * GUN.y, MUZZLE_Z);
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
  // Abwechselnd feuern: oben rechts, unten links, unten rechts, oben links
  g.userData.muzzles = [muzzles[0], muzzles[3], muzzles[1], muzzles[2]];
  g.userData.missileMuzzle = new THREE.Vector3(0, -0.62, -2.0);
  return g;
}

// ---------- Spielerjäger „Falke“ ----------
// variant 'leader' = Lackierung wie Vorlage (orange + blaugrau), 'wing' = Flügelmann mit roter Akzentfarbe
export function buildPlayerShip(variant = 'leader') {
  return buildFighter(variant === 'wing' ? 'wing' : 'leader');
}

