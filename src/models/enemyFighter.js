// Feindlicher Jäger „Blutfalke“ (Vorlage templates/Jaeger_feindlich.jpg).
// Abfangjäger mit geschwungenem, ins Rumpfprofil übergehendem Deltaflügel (Flügelspitzen nach hinten gezogen),
// rote Lackierung mit dunklen Partien und rot leuchtenden Linien, zwei gerundete, über Kehlen in den Flügel
// übergehende Triebwerksgondeln mit eingelassenen, schräg nach hinten gezogenen Rücken-Hutzen und Bauch-Einlässen,
// schlanke facettierte Haube mit dunklem Rahmen, je zwei schräg gestellte, gepfeilte Rücken- und Bauchfinnen,
// gerundetes Wabenheck mit 2 großen + 2 kleinen Düsen, vier Plasmakanonen.
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m. Länge ≈12,1 m (Nase z = −6 … Düsen z = +6,1), Spannweite ≈12,5 m.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeCanvas, rng, glowSprite, smoothLoft, ringAt, seRing, seSideX } from '../models.js';

// ---------- Grundriss (rechte Hälfte, x ≥ 0) ----------
// Vorderkante: Nasenspitze → Rumpfkante (Chine) → geschwungener Flügel → abgerundete Spitze
const LE_PTS = [
  [0, -6.0], [0.3, -5.62], [0.6, -5.05], [0.88, -4.5], [1.1, -4.0], [1.28, -3.5], [1.45, -3.0], [1.65, -2.5],
  [1.9, -2.0], [2.2, -1.5], [2.56, -1.0], [3.05, -0.5], [3.55, 0.0], [4.05, 0.5], [4.55, 1.0], [5.0, 1.5],
  [5.42, 2.0], [5.76, 2.46], [6.0, 2.86], [6.14, 3.16], [6.21, 3.42], [6.25, 3.64], [6.27, 3.86],
];
// Hinterkante: flaches umgekehrtes V (Spitze bei x≈3,9), Flügelspitze als nach hinten gezogener Haken
const TE_PTS = [
  [0, 5.0], [0.8, 5.0], [2.3, 4.95], [2.8, 4.74], [3.3, 4.42], [3.9, 4.13], [4.6, 4.24], [5.2, 4.34], [5.75, 4.47],
  [6.0, 4.64], [6.12, 4.76], [6.18, 4.86], [6.21, 4.74], [6.24, 4.4], [6.26, 4.1], [6.27, 3.86],
];
// Mittelebene (Möwenflügel: an der Wurzel angehoben, zur Spitze hängend) und halbe Dicke
const YMID_PTS = [[0, -0.12], [0.3, -0.08], [0.6, 0.0], [1.0, 0.14], [1.45, 0.27], [2.2, 0.4], [2.8, 0.4], [3.5, 0.3], [4.3, 0.12], [5.0, -0.06], [5.6, -0.21], [6.0, -0.3], [6.27, -0.33]];
const THICK_PTS = [[0, 0.06], [0.5, 0.09], [1.0, 0.16], [1.6, 0.27], [2.2, 0.33], [3.0, 0.3], [4.0, 0.24], [5.0, 0.17], [5.8, 0.11], [6.27, 0.06]];

function interp(tab, x) {
  if (x <= tab[0][0]) return tab[0][1];
  for (let i = 0; i < tab.length - 1; i++) {
    const a = tab[i], b = tab[i + 1];
    if (x <= b[0]) return a[1] + (b[1] - a[1]) * ((x - a[0]) / (b[0] - a[0]));
  }
  return tab[tab.length - 1][1];
}
// Vorderkante geglättet (Catmull-Rom), dann als dichte Tabelle x → z
let _leDense = null;
function leZ(x) {
  if (!_leDense) {
    const c = new THREE.SplineCurve(LE_PTS.map((p) => new THREE.Vector2(p[0], p[1])));
    _leDense = c.getPoints(500).map((v) => [v.x, v.y]);
    for (let i = 1; i < _leDense.length; i++) _leDense[i][0] = Math.max(_leDense[i][0], _leDense[i - 1][0] + 1e-5);
  }
  return interp(_leDense, x);
}
const teZ = (x) => interp(TE_PTS, x);
// Profil der Flügeloberseite (Anteil der halben Dicke über der Mittelebene, u = 0 Vorderkante … 1 Hinterkante)
const W_A0 = 0.42;
const wingFTop = (u) => (u < 0.55 ? 1 - (1 - u / 0.55) ** 2 : 1 - 0.72 * ((u - 0.55) / 0.45) ** 2);
// Höhe der Flügeloberseite an (x, z) – für Bauteile, die bündig auf dem Flügel aufsetzen
function wingTopY(x, z) {
  const zl = leZ(x), zt = Math.max(zl + 0.01, teZ(x));
  const u = Math.min(1, Math.max(0, (z - zl) / (zt - zl)));
  return interp(YMID_PTS, x) + interp(THICK_PTS, x) * (W_A0 + (1 - W_A0) * wingFTop(u));
}

// ---------- Rumpf-Querschnitte ----------
const NOSE_RINGS = [
  { z: -6.0, hw: 0.03, top: -0.13, bot: -0.23, n: 2 },
  { z: -5.75, hw: 0.24, top: 0.04, bot: -0.36, n: 2.2 },
  { z: -5.45, hw: 0.4, top: 0.22, bot: -0.44, n: 2.3 },
  { z: -5.2, hw: 0.5, top: 0.36, bot: -0.5, n: 2.3 },
];
const BODY_RINGS = [
  { z: -5.2, hw: 0.5, top: 0.36, bot: -0.5, n: 2.3 },
  { z: -4.6, hw: 0.66, top: 0.55, bot: -0.56, n: 2.4 },
  { z: -3.8, hw: 0.82, top: 0.72, bot: -0.62, n: 2.5 },
  { z: -3.0, hw: 0.92, top: 0.83, bot: -0.68, n: 2.5 },
  { z: -2.2, hw: 0.95, top: 0.93, bot: -0.75, n: 2.6 },
  { z: -1.5, hw: 0.94, top: 1.28, bot: -0.8, n: 2.6 },
  { z: -0.9, hw: 0.9, top: 1.6, bot: -0.86, n: 2.6 },
  { z: -0.3, hw: 0.86, top: 1.7, bot: -0.9, n: 2.6 },
  { z: 0.6, hw: 0.82, top: 1.7, bot: -0.92, n: 2.6 },
  { z: 2.0, hw: 0.78, top: 1.72, bot: -0.9, n: 2.6 },
  { z: 3.5, hw: 0.68, top: 1.64, bot: -0.82, n: 2.6 },
  { z: 4.6, hw: 0.58, top: 1.52, bot: -0.74, n: 2.6 },
  { z: 5.3, hw: 0.5, top: 1.4, bot: -0.66, n: 2.6 },
];
// Haube: schlank, flach ansteigend, höchster Punkt hinten; facettiert (siehe canopyGeometry)
const CANOPY_RINGS = [
  { z: -4.55, hw: 0.1, top: 0.64, bot: 0.5 },
  { z: -4.25, hw: 0.36, top: 0.86, bot: 0.5 },
  { z: -3.8, hw: 0.55, top: 1.15, bot: 0.52 },
  { z: -3.3, hw: 0.66, top: 1.4, bot: 0.58 },
  { z: -2.8, hw: 0.71, top: 1.58, bot: 0.62 },
  { z: -2.3, hw: 0.71, top: 1.7, bot: 0.68 },
  { z: -1.8, hw: 0.65, top: 1.77, bot: 0.78 },
  { z: -1.45, hw: 0.53, top: 1.78, bot: 0.9 },
  { z: -1.2, hw: 0.33, top: 1.73, bot: 1.0 },
  { z: -1.02, hw: 0.06, top: 1.66, bot: 1.1 },
];
// halbes Haubenprofil (x-Faktor, Höhenanteil) von der Brüstung bis zum First
const CANOPY_PROF = [[1, 0], [1, 0.32], [0.92, 0.58], [0.74, 0.8], [0.45, 0.95], [0, 1]];

const NAC_X = 1.5; // Mitte der Triebwerksgondeln
// Gondel in zwei Lofts: Unterteil (unter dem Flügel, mit Bauch-Einlass) und
// Oberteil (gerundeter Buckel über dem Flügel, dessen schräg gestellte Vorderkante die Rücken-Hutze bildet).
// Beide schneiden sich innerhalb der Flügelplatte, so dass die Gondel ohne Kante aus dem Flügel wächst.
// Das Unterteil beginnt mit gleichbleibendem Querschnitt; seine Vorderkante wird geschert (siehe BELLY), so dass
// die Öffnung als langer, schräger Bauch-Einlass nach vorn-unten zeigt.
const NAC_LOW = [
  { z: -0.6, hw: 0.64, top: 0.36, bot: -0.8, n: 3.0 },
  { z: 0.4, hw: 0.66, top: 0.56, bot: -0.82, n: 2.45 },
  { z: 3.5, hw: 0.66, top: 0.56, bot: -0.78, n: 2.45 },
  { z: 4.5, hw: 0.66, top: 0.56, bot: -0.64, n: 2.45 },
  { z: 4.95, hw: 0.64, top: 0.56, bot: -0.52, n: 2.5 },
];
// Stützstellen des Unterteils (dicht im gescherten Bereich, damit die Bauchlinie gleichmäßig bleibt)
const NAC_LOW_Z = [-0.6, -0.25, 0.15, 0.6, 1.1, 1.7, 2.4, 2.95, 3.5, 4.0, 4.5, 4.95];
const NAC_UP = [
  { z: 0.35, hw: 0.62, top: 1.5, bot: 0.25, n: 3.0 },
  { z: 0.5, hw: 0.64, top: 1.54, bot: 0.25, n: 2.9 },
  { z: 1.3, hw: 0.66, top: 1.61, bot: -0.1, n: 2.5 },
  { z: 3.5, hw: 0.66, top: 1.62, bot: -0.1, n: 2.5 },
  { z: 4.5, hw: 0.66, top: 1.58, bot: -0.1, n: 2.5 },
  { z: 4.95, hw: 0.64, top: 1.52, bot: 0.0, n: 2.5 },
];
// Schrägstellung der Hutzen-Öffnung: Oberlippe nach hinten gezogen, Unterlippe läuft spitz nach vorn auf den
// Flügel aus – die Öffnung zeigt schräg nach vorn-oben (z += RAKE·(y − RAKE_Y))
const RAKE = 1.0, RAKE_Y = 1.0;
// Asymmetrie der Hutzen-Öffnung (Vorlage): innen (zum Rumpf) läuft die Wange als Spitze weiter nach vorn,
// außen ist die Öffnung zurückgesetzt (z += SKEW·(x − NAC_X))
const SKEW_UP = 0.32;
// Bauch-Einlass: Unterlippe weit nach hinten gezogen (z += ky·(y0 − y)), Vorderkante innen vorn / außen hinten
const BELLY = { z0: -0.6, fade: 3.2, ky: 1.5, y0: 0.56, kx: 0.8, yLo: -0.8, yHi: 0.1, below: true };
const NOZ_X = 1.45, NOZ_Y = 0.42;

// Kanonen (rechte Seite; links gespiegelt): innen unter der Rumpfkante, außen als Plasma-Pod unter dem Flügel
const GUN_IN = { x: 1.64, y: -0.06, muzzle: -3.4 };
const GUN_OUT = { x: 3.68, y: -0.55, muzzle: -0.5 };

// ---------- Textur-Atlas ----------
// 2048² in vier Feldern zu je 1024² (80 px/m, ±6,4 m): oben (x,z) | unten (x,z) / Seite (z,y) | Front/Heck (x,y).
// Jedes Dreieck bekommt seine UVs per Projektion nach Hauptrichtung der Flächennormale.
const AT = 2048, HALF = 1024, PXM = 80, EXT = 6.4;
const REG = [[0, 0], [HALF, 0], [0, HALF], [HALF, HALF]];
function regionPx(reg, x, y, z) {
  let a, b;
  if (reg === 0 || reg === 1) { a = x; b = z; }
  else if (reg === 2) { a = z; b = -y; }
  else { a = x; b = -y; }
  const px = Math.min(HALF - 2, Math.max(2, (a + EXT) * PXM));
  const py = Math.min(HALF - 2, Math.max(2, (b + EXT) * PXM));
  return [REG[reg][0] + px, REG[reg][1] + py];
}
const _va = new THREE.Vector3(), _vb = new THREE.Vector3(), _vc = new THREE.Vector3(), _vn = new THREE.Vector3(), _vt = new THREE.Vector3();
function atlasUV(geo, forceTB = false) {
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i += 3) {
    _va.fromBufferAttribute(pos, i);
    _vb.fromBufferAttribute(pos, i + 1);
    _vc.fromBufferAttribute(pos, i + 2);
    _vn.subVectors(_vb, _va).cross(_vt.subVectors(_vc, _va));
    const ax = Math.abs(_vn.x), ay = Math.abs(_vn.y), az = Math.abs(_vn.z);
    let reg;
    if (forceTB || ay >= Math.max(ax, az) * 0.9) reg = _vn.y >= 0 ? 0 : 1;
    else reg = ax >= az ? 2 : 3;
    for (let k = 0; k < 3; k++) {
      const v = k === 0 ? _va : k === 1 ? _vb : _vc;
      const [px, py] = regionPx(reg, v.x, v.y, v.z);
      uv[(i + k) * 2] = px / AT;
      uv[(i + k) * 2 + 1] = 1 - py / AT;
    }
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

let _tex = null;
function enemyTextures() {
  if (_tex) return _tex;
  // Projektionen Welt → Canvas je Feld
  const P = {
    top: (x, z) => regionPx(0, x, 0, z),
    bot: (x, z) => regionPx(1, x, 0, z),
    side: (z, y) => regionPx(2, 0, y, z),
    front: (x, y) => regionPx(3, x, y, 0),
  };
  const path = (g, pr, pts, close) => {
    g.beginPath();
    pts.forEach((p, i) => {
      const [u, v] = pr(p[0], p[1]);
      if (i) g.lineTo(u, v);
      else g.moveTo(u, v);
    });
    if (close) g.closePath();
  };
  const mir = (pts) => pts.map((p) => [-p[0], p[1]]);
  // Vorderkanten-Polylinie und nach innen versetzte Linien (dunkles Kantenband, Leuchtlinien, Fugen)
  const lePoly = [];
  for (let x = 0.45; x <= 6.27; x += 0.03) lePoly.push([x, leZ(x)]);
  const inset = (d0, d1, xa = 0.45, xb = 6.27) => {
    const out = [];
    for (let i = 0; i < lePoly.length; i++) {
      const p = lePoly[i];
      if (p[0] < xa || p[0] > xb) continue;
      const q = lePoly[Math.min(lePoly.length - 1, i + 1)], o = lePoly[Math.max(0, i - 1)];
      let tx = q[0] - o[0], tz = q[1] - o[1];
      const l = Math.hypot(tx, tz) || 1;
      tx /= l; tz /= l;
      const t = (p[0] - 0.45) / 5.8;
      const d = d0 + (d1 - d0) * t;
      out.push([p[0] - tz * d, p[1] + tx * d]);
    }
    return out;
  };
  // Haubenumriss im Grundriss (für den dunklen Rahmen auf dem Rumpf)
  const canopyOutline = (s, dz = 0) => {
    const pts = [];
    for (const r of CANOPY_RINGS) pts.push([r.hw * s + dz, r.z]);
    const back = CANOPY_RINGS.slice().reverse().map((r) => [-(r.hw * s + dz), r.z]);
    return [[0, CANOPY_RINGS[0].z - dz * 1.5], ...pts, [0, CANOPY_RINGS[CANOPY_RINGS.length - 1].z + dz * 1.2], ...back];
  };

  const paint = (g, glow) => {
    const R = rng(7);
    if (!glow) {
      g.fillStyle = '#6a2220';
      g.fillRect(0, 0, AT, AT);
      // Unterseite heller angelegt (wird im Spiel kaum direkt beleuchtet)
      g.fillStyle = '#a8443f';
      g.fillRect(HALF, 0, HALF, HALF);
      // Seitenfeld etwas heller (Flanken liegen oft im Streiflicht)
      g.fillStyle = '#7e2a27';
      g.fillRect(0, HALF, HALF, HALF);
      g.fillStyle = '#8a2e2a';
      g.fillRect(HALF, HALF, HALF, HALF);
      // Lack-Patina: feine Flecken hell/dunkel
      for (let i = 0; i < 9000; i++) {
        const x = R() * AT, y = R() * AT, w = 2 + R() * 26, h = 2 + R() * 10;
        g.fillStyle = R() < 0.5 ? 'rgba(40,6,6,0.06)' : 'rgba(255,140,120,0.045)';
        g.fillRect(x, y, w, h);
      }
    } else {
      g.fillStyle = '#000';
      g.fillRect(0, 0, AT, AT);
    }
    const panel = (pr, pts, close = false, w = 2) => {
      if (glow) return;
      path(g, pr, pts, close);
      g.strokeStyle = 'rgba(38,6,6,0.95)';
      g.lineWidth = w + 1;
      g.stroke();
      // Lichtkante neben der Fuge
      g.save();
      g.translate(1.5, 1.5);
      path(g, pr, pts, close);
      g.strokeStyle = 'rgba(255,150,130,0.2)';
      g.lineWidth = 1;
      g.stroke();
      g.restore();
    };
    const fill = (pr, pts, color, edge = null) => {
      if (glow) return;
      path(g, pr, pts, true);
      g.fillStyle = color;
      g.fill();
      if (edge) {
        g.strokeStyle = edge;
        g.lineWidth = 2;
        g.stroke();
      }
    };
    // Leuchtlinie: in der Farbtextur hellrot, in der Leuchttextur mit Halo
    const lit = (pr, pts, w = 5) => {
      if (glow) {
        g.save();
        g.shadowColor = '#ff2010';
        g.shadowBlur = 14;
        path(g, pr, pts, false);
        g.strokeStyle = '#ff2a12';
        g.lineWidth = w + 2;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.stroke();
        g.restore();
        path(g, pr, pts, false);
        g.strokeStyle = '#ffb49a';
        g.lineWidth = Math.max(1.5, w * 0.4);
        g.stroke();
      } else {
        path(g, pr, pts, false);
        g.strokeStyle = '#ff6a50';
        g.lineWidth = w;
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.stroke();
      }
    };
    // kleine Wartungsklappe (Rechteck mit Fuge)
    const hatch = (pr, x0, z0, x1, z1) => panel(pr, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], true);
    const both = (fn) => { fn((p) => p); fn(mir); };

    // ===== Oberseite =====
    const T = P.top;
    // dunkler Haubenrahmen auf dem Rumpf und dunkler Nasenrücken vor der Haube
    fill(T, canopyOutline(1.0, 0.1), '#323238', 'rgba(15,15,18,0.95)');
    fill(T, [[-0.16, -5.25], [0.16, -5.25], [0.12, -4.5], [-0.12, -4.5]], '#38383e');
    both((m) => {
      // dunkles Vorderkantenband (Rumpfkante + Flügel)
      const outer = inset(-0.03, -0.03), inner = inset(0.24, 0.42, 0.45, 6.2);
      fill(T, m([...outer, ...inner.reverse()]), '#303036', 'rgba(15,15,18,0.95)');
      if (!glow) {
        path(g, T, m(inset(0.22, 0.4, 0.5, 6.15)), false);
        g.strokeStyle = 'rgba(130,130,140,0.55)';
        g.lineWidth = 2;
        g.stroke();
      }
      // Flügelplatten: Längsfuge parallel zur Vorderkante, Klappen an der Hinterkante, Querfugen
      panel(T, m(inset(1.15, 1.0, 2.4, 5.9)));
      panel(T, m([[2.44, 3.36], [3.93, 2.87], [5.8, 3.68]]));
      panel(T, m([[2.62, 3.95], [3.93, 3.42], [5.6, 4.08], [5.7, 4.4]]));
      panel(T, m([[3.0, 3.25], [3.0, 1.6]]));
      panel(T, m([[4.3, 3.0], [4.35, 1.7]]));
      panel(T, m([[5.8, 2.75], [5.82, 4.45]]));
      panel(T, m([[3.38, 3.05], [3.45, 3.3]]));
      panel(T, m([[4.65, 3.15], [4.7, 3.42]]));
      hatch(T, 3.2, 1.9, 3.35, 2.1);
      hatch(T, 4.8, 2.6, 4.95, 2.85);
      // Rumpf neben der Haube: Fugen, kleine Ovale (Belüftung)
      panel(T, m([[0.95, -4.3], [1.15, -2.6], [1.4, -1.4], [2.2, -0.35]]));
      panel(T, m([[0.62, -4.5], [0.78, -1.0]]));
      panel(T, m([[0.78, -1.0], [0.62, 0.4], [0.5, 2.0], [0.42, 5.2]]));
      panel(T, m([[0.0, -0.75], [0.3, -0.75]]));
      panel(T, m([[0.0, 0.4], [0.36, 0.4]]));
      panel(T, m([[0.0, 2.1], [0.4, 2.1]]));
      panel(T, m([[0.0, 3.7], [0.4, 3.7]]));
      hatch(T, 0.12, -0.55, 0.34, -0.25);
      hatch(T, 0.06, 4.2, 0.2, 4.45);
      for (const [x, z] of [[1.02, -0.7], [1.3, -0.62]]) {
        fill(T, m([[x - 0.05, z - 0.18], [x + 0.05, z - 0.18], [x + 0.06, z + 0.18], [x - 0.06, z + 0.18]]), '#4a1614');
      }
      // Gondel-Wartungsklappen, Düsenkragen-Übergang
      panel(T, m([[1.15, 1.55], [1.85, 1.55], [1.85, 2.9], [1.15, 2.9]]), true);
      panel(T, m([[1.05, 3.2], [1.95, 3.2]]));
      panel(T, m([[0.8, 4.4], [2.2, 4.4]]));
      panel(T, m([[0.8, 4.7], [2.2, 4.7]]));
      // dunkle Lamellenstreifen: im Tal zwischen Rumpf und Gondel sowie außen an der Gondel
      fill(T, m([[0.5, 2.1], [0.72, 2.1], [0.72, 3.8], [0.5, 3.8]]), '#38383e');
      fill(T, m([[2.08, 1.35], [2.24, 1.4], [2.24, 2.95], [2.08, 2.95]]), '#38383e');
      if (!glow) {
        g.strokeStyle = 'rgba(15,15,18,0.8)';
        g.lineWidth = 2;
        for (let z = 2.2; z < 3.75; z += 0.12) { path(g, T, m([[0.52, z], [0.7, z]]), false); g.stroke(); }
        for (let z = 1.45; z < 2.9; z += 0.12) { path(g, T, m([[2.1, z], [2.22, z]]), false); g.stroke(); }
      }
      // Leuchtlinien: Rumpfrücken, Chine-Linie mit Abzweig („Klammer“), Nase, Flügelspitze
      lit(T, m([[0.64, -1.35], [0.52, -0.3], [0.4, 0.7], [0.32, 1.6]]));
      lit(T, m([[0.26, 1.9], [0.22, 2.6]]), 3);
      lit(T, m(inset(0.5, 0.52, 2.0, 4.25)));
      {
        const j = inset(0.5, 0.52, 2.0, 4.25).reduce((a, p) => (Math.abs(p[0] - 2.85) < Math.abs(a[0] - 2.85) ? p : a));
        lit(T, m([j, [j[0] + 0.08, j[1] + 0.5], [j[0] + 0.12, j[1] + 1.15], [j[0] + 0.28, j[1] + 1.38]]));
      }
      lit(T, m([[0.62, -4.45], [0.7, -4.1]]), 5);
      lit(T, m([[6.12, 3.05], [6.22, 3.4], [6.26, 3.7]]), 6);
      lit(T, m([[2.02, 1.75], [2.02, 2.3]]), 3);
    });

    // ===== Unterseite =====
    const B = P.bot;
    both((m) => {
      const outer = inset(-0.03, -0.03), inner = inset(0.24, 0.42, 0.45, 6.2);
      fill(B, m([...outer, ...inner.reverse()]), '#3a3a40', 'rgba(20,20,24,0.9)');
      panel(B, m(inset(1.15, 1.0, 2.4, 5.9)));
      panel(B, m([[2.44, 3.36], [3.93, 2.87], [5.8, 3.68]]));
      panel(B, m([[3.0, 3.25], [3.0, 1.6]]));
      panel(B, m([[4.5, 3.05], [4.55, 1.85]]));
      // Bauchplatten: Mittelstreifen, Querfugen, Klappen
      panel(B, m([[0.42, -4.2], [0.5, -2.0], [0.5, 5.2]]));
      panel(B, m([[0.78, -3.0], [0.82, -0.6]]));
      for (const z of [-3.6, -2.0, -0.8, 1.2, 3.0, 4.3]) panel(B, m([[0.0, z], [0.5, z]]));
      hatch(B, 0.1, -3.2, 0.36, -2.3);
      hatch(B, 0.12, 1.5, 0.4, 2.6);
      panel(B, m([[1.1, 1.6], [1.95, 1.6], [1.95, 3.0], [1.1, 3.0]]), true);
      panel(B, m([[1.0, 3.5], [2.1, 3.5]]));
      // (Bauch-Lufteinlässe sind Geometrie, siehe enemyGeometries)
      fill(B,m([[0.78, 4.6], [2.2, 4.6], [2.2, 5.0], [0.78, 5.0]]), '#3a3a40');
      // Leuchtlinien entlang der Vorderkante (Lücke am Kanonen-Pylon), Positionslichter
      lit(B, m(inset(0.42, 0.48, 2.1, 3.35)));
      lit(B, m(inset(0.42, 0.48, 3.95, 5.95)));
      lit(B, m([[0.83, -4.55], [0.86, -4.15]]), 6);
      lit(B, m([[1.8, 3.95], [1.8, 4.2]]), 5);
      lit(B, m([[6.12, 3.05], [6.22, 3.4], [6.26, 3.7]]), 6);
    });

    // ===== Seite (z nach rechts, y nach oben) =====
    const S = P.side;
    // dunkles Schwungband an der Nase entlang der Rumpfkante
    fill(S, [[-5.6, -0.16], [-4.4, -0.02], [-3.0, 0.16], [-1.6, 0.26], [-1.6, 0.06], [-3.0, -0.06], [-4.4, -0.24], [-5.5, -0.34]], '#3a3a40', 'rgba(20,20,24,0.9)');
    // dunkle Leitkante der Rückenfinne, Düsenkragen, Leitkante Bauchfinne
    fill(S, [[2.68, 1.3], [3.05, 1.3], [5.2, 2.78], [4.83, 2.78]], '#3a3a40');
    fill(S, [[3.55, 1.3], [3.8, 1.3], [5.65, 2.75], [5.4, 2.78]], '#45454c');
    fill(S, [[2.95, -0.65], [3.3, -0.65], [4.6, -1.6], [4.35, -1.65]], '#3a3a40');
    // Fugen an Rumpf und Gondel
    panel(S, [[-4.5, 0.5], [-4.3, 0.05], [-1.6, 0.0]]);
    panel(S, [[-0.5, 1.15], [3.0, 1.15], [4.9, 1.05]]);
    panel(S, [[-0.4, 0.2], [4.9, 0.25]]);
    panel(S, [[0.6, -0.7], [0.6, 1.3]]);
    panel(S, [[2.2, -0.7], [2.2, 1.35]]);
    panel(S, [[3.8, -0.6], [3.8, 1.3]]);
    panel(S, [[4.55, -0.5], [4.55, 1.3]]);
    panel(S, [[1.0, 0.55], [2.0, 0.55], [2.0, 0.9], [1.0, 0.9]], true);
    panel(S, [[2.5, -0.45], [3.5, -0.45], [3.5, -0.1], [2.5, -0.1]], true);
    // Lamellen außen an der Gondel
    fill(S, [[1.4, 0.6], [2.95, 0.6], [2.95, 0.95], [1.4, 0.95]], '#38383e');
    if (!glow) {
      g.strokeStyle = 'rgba(15,15,18,0.8)';
      g.lineWidth = 2;
      for (let z = 1.5; z < 2.95; z += 0.11) { path(g, S, [[z, 0.62], [z, 0.93]], false); g.stroke(); }
    }
    lit(S, [[-1.0, 1.32], [0.2, 1.36], [0.9, 1.3]]);
    lit(S, [[-0.6, 0.42], [0.8, 0.44], [2.0, 0.4]]);
    lit(S, [[2.4, 0.42], [3.6, 0.34], [4.4, 0.2]]);
    lit(S, [[-4.65, -0.1], [-4.3, -0.08]], 7);
    lit(S, [[1.6, 1.2], [2.2, 1.2]], 4);
    lit(S, [[3.95, -0.6], [4.25, -0.6]], 6);

    // ===== Front / Heck (x nach rechts, y nach oben) =====
    const F = P.front;
    both((m) => {
      panel(F, m([[0.3, 0.6], [0.36, -0.3], [0.2, -0.55]]));
      fill(F, m([[0.64, 0.2], [0.76, 0.2], [0.78, 0.36], [0.66, 0.36]]), '#2e0c0b');
      lit(F, m([[0.46, -0.12], [0.64, -0.06]]), 7);
      lit(F, m([[1.0, 0.24], [1.12, 0.2]]), 6);
    });
  };
  _tex = {
    map: makeCanvas(AT, AT, (g) => paint(g, false)),
    emissive: makeCanvas(AT, AT, (g) => paint(g, true)),
  };
  for (const t of [_tex.map, _tex.emissive]) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  // Düsenglut: radialer Verlauf (heller Kern, roter Rand)
  _tex.nozzle = makeCanvas(128, 128, (g) => {
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, '#fff2e0');
    grd.addColorStop(0.25, '#ffa888');
    grd.addColorStop(0.55, '#ff4428');
    grd.addColorStop(0.8, '#a81208');
    grd.addColorStop(1, '#3a0404');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
  });
  // Haubenglas: u = Umfang (Brüstung rechts … First … Brüstung links), v = Länge (oben = vorn).
  // Dunkler Rahmen: Brüstung, drei schräge Spriegel, zwei Längsholme im hinteren Teil.
  _tex.canopy = makeCanvas(256, 512, (g, w, h) => {
    const z0 = CANOPY_RINGS[0].z, z1 = CANOPY_RINGS[CANOPY_RINGS.length - 1].z;
    const Y = (z) => ((z - z0) / (z1 - z0)) * h;
    const grd = g.createLinearGradient(0, 0, w, 0);
    grd.addColorStop(0, '#2a0606');
    grd.addColorStop(0.3, '#6e1a18');
    grd.addColorStop(0.5, '#8e2c28');
    grd.addColorStop(0.7, '#6e1a18');
    grd.addColorStop(1, '#2a0606');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    // Cockpit-Inneres schemenhaft: Sitz, Kopfstütze, Konsole
    g.fillStyle = 'rgba(40,6,6,0.5)';
    g.beginPath();
    g.ellipse(w / 2, Y(-2.0), w * 0.12, h * 0.07, 0, 0, Math.PI * 2);
    g.fill();
    g.fillRect(w * 0.38, Y(-2.6), w * 0.24, Y(-1.95) - Y(-2.6));
    g.fillStyle = 'rgba(30,4,4,0.8)';
    g.fillRect(w * 0.32, Y(-3.4), w * 0.36, Y(-3.15) - Y(-3.4));
    g.fillStyle = '#ff6040';
    for (const x of [0.4, 0.5, 0.6]) g.fillRect(w * x - 3, Y(-3.32), 6, 5);
    // Glanzstreifen
    g.fillStyle = 'rgba(255,200,190,0.18)';
    g.fillRect(w * 0.6, Y(-4.2), w * 0.04, Y(-1.8) - Y(-4.2));
    // Rahmen
    g.fillStyle = '#2c2c32';
    g.fillRect(0, 0, w * 0.11, h);
    g.fillRect(w * 0.89, 0, w * 0.11, h);
    g.fillRect(0, 0, w, Y(-4.4));
    g.fillRect(0, Y(-1.12), w, h);
    const bar = (zs, zt, bw) => {
      g.beginPath();
      for (let k = 0; k <= 20; k++) {
        const u = k / 20, a = 1 - Math.abs(2 * u - 1);
        g.lineTo(u * w, Y(zs + (zt - zs) * a));
      }
      g.strokeStyle = '#2c2c32';
      g.lineWidth = bw;
      g.stroke();
    };
    bar(-3.42, -3.72, 13);
    bar(-2.3, -2.42, 12);
    bar(-1.62, -1.45, 11);
    g.fillRect(w * 0.37, Y(-2.42), w * 0.05, h);
    g.fillRect(w * 0.58, Y(-2.42), w * 0.05, h);
    // helle Kante am Rahmen
    g.strokeStyle = 'rgba(160,160,170,0.5)';
    g.lineWidth = 2;
    g.strokeRect(w * 0.11, Y(-4.4), w * 0.78, Y(-1.12) - Y(-4.4));
  });
  return _tex;
}

// ---------- Geometrie-Helfer ----------
// Einheitliche Attribute (position, normal, uv), nicht indiziert – Voraussetzung fürs Zusammenführen
function prep(geo) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
  g.clearGroups();
  return g;
}
// Spiegelung an der Symmetrieebene x = 0 (mit Umkehr der Dreiecks-Umlaufrichtung)
function mirrorX(geo) {
  const g = prep(geo.clone());
  g.applyMatrix4(new THREE.Matrix4().makeScale(-1, 1, 1));
  for (const name of ['position', 'normal', 'uv']) {
    const a = g.attributes[name], s = a.itemSize, arr = a.array;
    for (let i = 0; i < a.count; i += 3) {
      for (let k = 0; k < s; k++) {
        const t = arr[(i + 1) * s + k];
        arr[(i + 1) * s + k] = arr[(i + 2) * s + k];
        arr[(i + 2) * s + k] = t;
      }
    }
  }
  return g;
}
const both = (geo) => [prep(geo), mirrorX(geo)];
// Ringe verfeinern (lineare Zwischenringe), damit die Lofts weicher verlaufen
function refine(rings, k = 3) {
  const out = [];
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < k; j++) out.push(ringAt(rings, rings[i].z + ((rings[i + 1].z - rings[i].z) * j) / k));
  }
  out.push(rings[rings.length - 1]);
  // weiche Übergänge: Höhen/Breiten leicht glätten (Endringe bleiben)
  const sm = out.map((r) => ({ ...r }));
  for (let i = 1; i < out.length - 1; i++) {
    for (const key of ['hw', 'top', 'bot']) sm[i][key] = (out[i - 1][key] + 2 * out[i][key] + out[i + 1][key]) / 4;
  }
  return sm;
}
const loft = (rings, cx = 0, opts = {}) => smoothLoft(rings, opts).translate(cx, 0, 0);
// Öffnung schräg stellen: bis z0 volle Scherung, danach über `fade` m auslaufend.
// Höhenscherung z += ky·(y0 − y) (mit below nur unterhalb von y0); Seitenscherung z += kx·(x − NAC_X)·w(y), w blendet zwischen yLo und yHi von 0 auf 1
// (vor dem Spiegeln angewandt: innen = Richtung Rumpf liegt vorn)
function shear(geo, z0, fade, { ky, y0, kx = 0, yLo = -99, yHi = -98, below = false }) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const f = Math.min(1, Math.max(0, 1 - (z - z0) / fade));
    let w = Math.min(1, Math.max(0, (y - yLo) / (yHi - yLo)));
    w = w * w * (3 - 2 * w);
    const dy = below ? Math.max(0, y0 - y) : y0 - y;
    p.setZ(i, z + (ky * dy + kx * (x - NAC_X) * w) * f);
  }
  geo.computeVertexNormals();
  return geo;
}
// Rücken-Hutze: Oberlippe nach hinten, Unterlippe nach vorn, innen weiter vorn als außen
const rake = (geo, z0, fade) => shear(geo, z0, fade, { ky: -RAKE, y0: RAKE_Y, kx: SKEW_UP });
// Bauch-Einlass (gleiche Scherung für Hülle, Rahmen und Schacht)
const belly = (geo) => shear(geo, BELLY.z0, BELLY.fade, BELLY);
// Rotationskörper entlang z: Profil [[r, z], ...]
function lathe(profile, seg = 16) {
  const g = new THREE.LatheGeometry(profile.map((p) => new THREE.Vector2(p[0], p[1])).reverse(), seg);
  g.rotateX(Math.PI / 2);
  return g;
}
// Superellipsen-Scheibe (Öffnungen), Blick nach −Z oder +Z
function seDisc(hw, hh, n, cx, cy, z, back = false) {
  const sh = new THREE.Shape();
  for (let j = 0; j <= 32; j++) {
    const [x, y] = seRing({ hw, top: hh, bot: -hh, n }, j / 32);
    if (j) sh.lineTo(x, y);
    else sh.moveTo(x, y);
  }
  const g = new THREE.ShapeGeometry(sh);
  if (!back) g.rotateY(Math.PI);
  g.translate(cx, cy, z);
  return g;
}
// Schräg gestellte Finne: Wurzelpunkt, Spannrichtung (x,y), Umriss [[z, s], ...], Dicke
function fin(root, dir, outline, thick) {
  const sh = new THREE.Shape();
  outline.forEach((p, i) => (i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1])));
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.03, bevelSegments: 1 });
  g.translate(0, 0, -thick / 2);
  const ex = new THREE.Vector3(0, 0, 1), ey = new THREE.Vector3(dir[0], dir[1], 0).normalize();
  const ez = new THREE.Vector3().crossVectors(ex, ey);
  g.applyMatrix4(new THREE.Matrix4().makeBasis(ex, ey, ez).setPosition(root[0], root[1], 0));
  return g;
}
// Dreieck mit nach außen (weg von ref) zeigender Normale anhängen
function triOut(out, p1, p2, p3, ref) {
  _va.set(...p1); _vb.set(...p2); _vc.set(...p3);
  _vn.subVectors(_vb, _va).cross(_vt.subVectors(_vc, _va));
  _vt.copy(_va).add(_vb).add(_vc).multiplyScalar(1 / 3).sub(ref);
  if (_vn.dot(_vt) < 0) out.push(p1, p3, p2);
  else out.push(p1, p2, p3);
}

// Flügel als durchgehende Platte (beide Hälften). Profil: Oberseite steigt bis 42 % der Tiefe fast linear an
// (dadurch zeigt die Frontansicht das dunkle Kantenband unter der roten Oberseite), spitze Hinterkante.
let _wingGeo = null;
function wingGeometry() {
  if (_wingGeo) return _wingGeo;
  const xs = [];
  for (let x = 0; x < 5.9; x += 0.14) xs.push(x);
  xs.push(5.9, 6.0, 6.08, 6.14, 6.18, 6.21, 6.24, 6.26, 6.27);
  const st = [...xs.slice(1).reverse().map((x) => -x), ...xs];
  const NU = 14;
  const pos = [], idx = [];
  const fTop = wingFTop;
  const fBot = (u) => (u < 0.3 ? 1 - (1 - u / 0.3) ** 2.4 : 1 - 0.72 * ((u - 0.3) / 0.7) ** 2);
  const rowTop = [], rowBot = [];
  // stumpfe Vorderkante: Ober-/Unterseite beginnen versetzt, dazwischen ein dunkles Kantenband (eigene Geometrie)
  const A0 = W_A0, B0 = 0.4;
  const lePos = [], leIdx = [];
  for (const sx of st) {
    const x = Math.abs(sx);
    const zl = leZ(x), zt = Math.max(zl, teZ(x)), ym = interp(YMID_PTS, x), th = interp(THICK_PTS, x);
    const t0 = pos.length / 3;
    for (let k = 0; k <= NU; k++) {
      const u = (1 - Math.cos((Math.PI * k) / NU)) / 2;
      pos.push(sx, ym + th * (A0 + (1 - A0) * fTop(u)), zl + u * (zt - zl));
    }
    const b0 = pos.length / 3;
    for (let k = 0; k <= NU; k++) {
      const u = (1 - Math.cos((Math.PI * k) / NU)) / 2;
      pos.push(sx, ym - th * 0.75 * (B0 + (1 - B0) * fBot(u)), zl + u * (zt - zl));
    }
    const yt = ym + th * A0, yb = ym - th * 0.75 * B0, h = yt - yb;
    lePos.push(sx, yt + 0.004, zl - 0.004, sx, (yt + yb) / 2, zl - h * 0.32, sx, yb - 0.004, zl - 0.004);
    rowTop.push(t0);
    rowBot.push(b0);
  }
  for (let i = 0; i < st.length - 1; i++) {
    for (let k = 0; k < NU; k++) {
      let a = rowTop[i] + k, b = rowTop[i + 1] + k, c = b + 1, d = a + 1;
      idx.push(a, d, b, b, d, c);
      a = rowBot[i] + k; b = rowBot[i + 1] + k; c = b + 1; d = a + 1;
      idx.push(a, b, d, b, c, d);
    }
    // Hinterkanten-Streifen (schließt die stumpfe Endkante)
    const a = rowTop[i] + NU, b = rowTop[i + 1] + NU, c = rowBot[i + 1] + NU, d = rowBot[i] + NU;
    idx.push(a, d, b, b, d, c);
  }
  for (let i = 0; i < st.length - 1; i++) {
    for (let k = 0; k < 2; k++) {
      const a = i * 3 + k, b = (i + 1) * 3 + k;
      leIdx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  // Abschlussflächen an beiden Flügelspitzen
  const last = st.length - 1;
  for (let k = 0; k < NU; k++) {
    let T0 = rowTop[last] + k, B0 = rowBot[last] + k;
    idx.push(T0, T0 + 1, B0, T0 + 1, B0 + 1, B0);
    T0 = rowTop[0] + k; B0 = rowBot[0] + k;
    idx.push(T0, B0, T0 + 1, T0 + 1, B0, B0 + 1);
  }
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  g = prep(g);
  // Spannweite auf ≈12,5 m begrenzen (Textur bleibt praktisch deckungsgleich)
  g.scale(0.995, 1, 1);
  atlasUV(g, true);
  const le = new THREE.BufferGeometry();
  le.setAttribute('position', new THREE.Float32BufferAttribute(lePos, 3));
  le.setIndex(leIdx);
  le.scale(0.995, 1, 1);
  le.computeVertexNormals();
  _wingGeo = { wing: g, le: prep(le) };
  return _wingGeo;
}

// Haube: Ringe aus CANOPY_RINGS mit kantigem Profil CANOPY_PROF (Facettenkanten im Umriss, weich schattiert),
// UV = (Umfang, Länge) für den aufgemalten Rahmen
function canopyGeometry() {
  const R = CANOPY_RINGS;
  const full = [...CANOPY_PROF, ...CANOPY_PROF.slice(0, -1).reverse().map((p) => [-p[0], p[1]])];
  const K = full.length - 1;
  const z0 = R[0].z, z1 = R[R.length - 1].z;
  const pos = [], uv = [], idx = [];
  for (const r of R) {
    for (let k = 0; k <= K; k++) {
      pos.push(full[k][0] * r.hw, r.bot + full[k][1] * (r.top - r.bot), r.z);
      uv.push(k / K, 1 - (r.z - z0) / (z1 - z0));
    }
  }
  const row = K + 1;
  for (let i = 0; i < R.length - 1; i++) {
    for (let k = 0; k < K; k++) {
      const a = i * row + k, b = a + 1, d = a + row, c = d + 1;
      idx.push(a, b, c, a, c, d);
    }
  }
  // Abschluss vorn und hinten (Fächer zur Brüstungsmitte)
  for (const [ri, back] of [[0, false], [R.length - 1, true]]) {
    const base = ri * row, r = R[ri];
    const cIdx = pos.length / 3;
    pos.push(0, r.bot, r.z);
    uv.push(0.5, back ? 0 : 1);
    for (let k = 0; k < K; k++) idx.push(...(back ? [cIdx, base + k, base + k + 1] : [cIdx, base + k + 1, base + k]));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Kehle Rumpf → Flügel (rechte Hälfte): Fläche, die an der Rumpfflanke steil ansetzt und tangential in die
// Flügeloberseite ausläuft (y = Flügelhaut + h·(1 − t)^2.4) – nimmt der Draufsicht die harte Rumpfkante.
// Läuft vorn hinter der Nase und hinten vor den Einlässen flach in den Flügel aus.
const FILLET_H = [[-4.2, 0], [-3.6, 0.18], [-2.9, 0.36], [-2.2, 0.46], [-1.6, 0.4], [-1.15, 0.2], [-0.8, 0]];
function filletGeometry() {
  const bodyR = refine(BODY_RINGS, 2);
  const NZ = 26, NX = 9;
  const z0 = FILLET_H[0][0], z1 = FILLET_H[FILLET_H.length - 1][0];
  const pos = [], idx = [];
  for (let i = 0; i <= NZ; i++) {
    const z = z0 + ((z1 - z0) * i) / NZ;
    const h = interp(FILLET_H, z);
    const r = ringAt(bodyR, z);
    // Ansatz an der Rumpfflanke (knapp innerhalb), Auslauf vor dem dunklen Vorderkantenband
    const yS = wingTopY(r.hw, z) + h;
    const xs = seSideX(r, yS) - 0.02;
    let xe = 6.0;
    for (let x = xs; x < 6; x += 0.01) if (leZ(x + 0.34) > z) { xe = x; break; }
    xe = Math.max(xs + 0.05, Math.min(xe, xs + 1.3));
    for (let k = 0; k <= NX; k++) {
      const t = k / NX, x = xs + (xe - xs) * t;
      pos.push(x, wingTopY(x, z) + h * (1 - t) ** 2.4 - 0.008, z);
    }
  }
  const row = NX + 1;
  for (let i = 0; i < NZ; i++) {
    for (let k = 0; k < NX; k++) {
      const a = i * row + k, b = a + 1, d = a + row, c = d + 1;
      idx.push(a, d, b, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

let _geos = null;
function enemyGeometries() {
  if (_geos) return _geos;
  const hull = [], dark = [], plate = [], black = [], glass = [], glow = [], nozzle = [];

  // Rumpf, Nase, Haube
  hull.push(prep(loft(refine(BODY_RINGS, 2), 0, { capStart: false })));
  dark.push(prep(loft(refine(NOSE_RINGS, 2), 0, { capEnd: false })));
  // Bauchwulst unter der Wabenplatte (zieht die Rumpfunterseite bis hinter die untere Düse)
  hull.push(prep(loft([
    { z: 3.8, hw: 0.64, top: -0.1, bot: -0.86, n: 2.6 },
    { z: 4.6, hw: 0.6, top: -0.3, bot: -0.8, n: 2.6 },
    { z: 5.3, hw: 0.52, top: -0.58, bot: -0.76, n: 2.6 },
    { z: 5.6, hw: 0.4, top: -0.6, bot: -0.72, n: 2.4 },
    { z: 5.85, hw: 0.16, top: -0.62, bot: -0.68, n: 2.2 },
  ], 0, { capStart: false })));
  glass.push(prep(canopyGeometry()));
  // Hauben-Rahmen als flache Leisten auf dem Glas: vorderer Bügel und Brüstung (Rest ist aufgemalt)
  {
    const full = [...CANOPY_PROF, ...CANOPY_PROF.slice(0, -1).reverse().map((p) => [-p[0], p[1]])];
    const onGlass = (z, f, s = 1.03) => {
      const r = ringAt(CANOPY_RINGS, z);
      const k = f * (full.length - 1), k0 = Math.min(full.length - 2, Math.floor(k)), t = k - k0;
      const px = full[k0][0] + (full[k0 + 1][0] - full[k0][0]) * t, py = full[k0][1] + (full[k0 + 1][1] - full[k0][1]) * t;
      const yc = r.bot + (r.top - r.bot) * 0.35;
      const y = r.bot + py * (r.top - r.bot);
      return new THREE.Vector3(px * r.hw * s, yc + (y - yc) * s, z);
    };
    const arch = [];
    for (let i = 0; i <= 16; i++) {
      const f = 0.08 + (0.84 * i) / 16, a = 1 - Math.abs(2 * f - 1);
      arch.push(onGlass(-3.42 - 0.3 * a, f));
    }
    dark.push(prep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arch), 24, 0.045, 5, false)));
  }

  // Flügel (beide Hälften in einer Platte)
  const { wing, le: wingLE } = wingGeometry();
  dark.push(wingLE);
  // Kehle zwischen Rumpf und Flügel
  hull.push(...both(filletGeometry()));

  // Triebwerksgondeln: gerundetes Unterteil mit Bauch-Einlass, darüber der Buckel mit eingelassener Hutze
  hull.push(...both(belly(loft(NAC_LOW_Z.map((z) => ringAt(NAC_LOW, z)), NAC_X, { capStart: false }))));
  hull.push(...both(rake(loft(refine(NAC_UP, 2), NAC_X, { capStart: false }), 0.5, 1.0)));
  // Bauch-Einlass: dunkler Rahmen (Außenband + Stirnfläche), dahinter schwarzer Schacht mit Boden –
  // alles mit derselben Scherung wie die Hülle, die Öffnung ist also echte Geometrie
  {
    const o = NAC_LOW[0], ins = 0.12;
    const inner = { hw: o.hw - ins, top: 0.0, bot: o.bot + ins, n: 2.8 }; // Decke unter der Flügelhaut
    const band = (dz, d) => ({ ...ringAt(NAC_LOW, o.z + dz), z: o.z + dz, hw: o.hw + d, top: o.top, bot: o.bot - d });
    dark.push(...both(belly(loft([band(-0.005, 0.014), band(0.25, 0.016), band(0.5, 0.008)], NAC_X, { capStart: false, capEnd: false }))));
    dark.push(...both(belly(loft([{ ...o, z: o.z - 0.004 }, { ...inner, z: o.z - 0.004 }], NAC_X, { capStart: false, capEnd: false }))));
    black.push(...both(belly(loft([
      { ...inner, z: o.z },
      { ...inner, z: o.z + 0.7, hw: inner.hw - 0.06, bot: inner.bot + 0.12 },
      { ...inner, z: o.z + 1.3, hw: inner.hw - 0.14, top: inner.top - 0.1, bot: inner.bot + 0.3 },
    ], NAC_X, { capStart: false }))));
  }
  // Rücken-Hutze: dunkler, gerundeter Rahmen (Außenband + Stirnfläche), dahinter schwarzer Schacht, dessen Boden
  // knapp über der Flügelhaut liegt (von oben sieht man in die Öffnung hinein)
  {
    const o = NAC_UP[0], ins = 0.13;
    const inner = { hw: o.hw - ins, top: o.top - ins, bot: 0.66, n: 2.8 };
    const upR = refine(NAC_UP, 2);
    const band = (dz, d) => {
      const r = ringAt(upR, o.z + dz);
      return { ...r, hw: r.hw + d, top: r.top + d, bot: r.bot - d };
    };
    dark.push(...both(rake(loft([band(-0.005, 0.012), band(0.2, 0.014), band(0.42, 0.008)], NAC_X, { capStart: false, capEnd: false }), 2, 1)));
    dark.push(...both(rake(loft([{ ...o, z: o.z - 0.004 }, { ...inner, z: o.z - 0.004 }], NAC_X, { capStart: false, capEnd: false }), 2, 1)));
    black.push(...both(rake(loft([{ ...inner, z: o.z }, { ...inner, z: o.z + 0.9, top: inner.top - 0.12, bot: inner.bot + 0.05 }], NAC_X, { capStart: false }), 2, 1)));
  }
  // Übergang Gondel → Flügel: rautenförmige Verkleidung mit leicht eingezogenen Flanken, die oben und unten als
  // Kehle aus der Gondelflanke in die Flügelhaut läuft (Innenseite steckt in der Gondel); unten mitgeschert,
  // damit sie hinter der Außenwange des Bauch-Einlasses bleibt
  hull.push(...both(belly(loft([
    { z: 0.1, hw: 0.1, top: 0.55, bot: 0.35, n: 0.8 },
    { z: 0.6, hw: 0.6, top: 1.0, bot: -0.15, n: 0.8 },
    { z: 1.3, hw: 0.8, top: 1.15, bot: -0.3, n: 0.8 },
    { z: 3.6, hw: 0.8, top: 1.15, bot: -0.3, n: 0.8 },
    { z: 4.4, hw: 0.56, top: 1.08, bot: -0.26, n: 0.8 },
    { z: 4.9, hw: 0.36, top: 0.95, bot: -0.15, n: 0.8 },
  ], NAC_X + 0.5))));

  // Finnen: zwei Rückenfinnen schräg nach außen (~23°), zwei Bauchfinnen (~37°)
  // Umriss stark gepfeilt; Hinterkante ebenfalls nach hinten gezogen (Spitze ragt über die Düsen hinaus)
  hull.push(...both(fin([1.8, 1.3], [0.4, 0.92], [[2.7, 0], [4.85, 1.62], [6.0, 1.66], [5.95, 1.3], [5.2, 0]], 0.2)));
  hull.push(...both(fin([1.75, -0.6], [0.6, -0.8], [[2.95, 0], [4.55, 1.22], [5.15, 1.24], [4.95, 0]], 0.17)));

  // Heck: dunkle Wabenplatte (in den roten Rumpf eingelassen), 2 große + 2 kleine Düsen in Waben-Zellen
  {
    // Umriss: Kreisbögen um die großen Düsen, außen zur Spitze ausgezogen (dreieckige Leuchtpunkte), in der Mitte
    // oben und unten eingezogen
    const half = [[0, 1.04], [0.42, 1.04], [0.66, 0.98]];
    for (let a = 140; a >= -140; a -= 14) {
      const r = 0.86 + 0.24 * Math.max(0, 1 - Math.abs(a) / 30);
      half.push([NOZ_X + Math.cos((a * Math.PI) / 180) * r, NOZ_Y + Math.sin((a * Math.PI) / 180) * r]);
    }
    half.push([0.66, -0.16], [0.45, -0.5], [0, -0.5]);
    const sh = new THREE.Shape();
    const ring = [...half, ...half.slice(1, -1).reverse().map((p) => [-p[0], p[1]])];
    ring.forEach((p, i) => (i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1])));
    sh.closePath();
    const plateGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 1 });
    plateGeo.translate(0, 0, 5.08);
    plate.push(prep(plateGeo));
  }
  // Zellen: Sechsecke in der Mitte, runde Rahmen um die großen Düsen
  for (const [x, y, r, seg, rot] of [[NOZ_X, NOZ_Y, 0.8, 20, 0], [0, 0.66, 0.44, 6, 0], [0, -0.1, 0.44, 6, 0]]) {
    const cell = new THREE.CircleGeometry(r * 0.92, seg).rotateZ(rot).translate(x, y, 5.31);
    const fr = new THREE.RingGeometry(r * 0.92, r * 1.04, seg).rotateZ(rot).translate(x, y, 5.315);
    if (x) {
      black.push(...both(cell));
      dark.push(...both(fr));
    } else {
      black.push(prep(cell));
      dark.push(prep(fr));
    }
  }
  // Gitterlamellen in den kleinen Zellen
  for (const yc of [0.66, -0.1]) {
    for (let k = -3; k <= 3; k++) {
      if (Math.abs(k) <= 1) continue;
      const bar = new THREE.BoxGeometry(0.62 - Math.abs(k) * 0.06, 0.025, 0.02).translate(0, yc + k * 0.1, 5.33);
      dark.push(prep(bar));
    }
  }
  // Düsenkragen der Gondel (dunkel) und große Düse mit Rippen (facettiert)
  dark.push(...both(loft([
    { z: 4.9, hw: 0.68, top: 1.18, bot: -0.36, n: 2.8 },
    { z: 5.32, hw: 0.68, top: 1.16, bot: -0.34, n: 2.8 },
  ], NOZ_X, { capStart: false, capEnd: false }).translate(0, 0, 0)));
  const bigNoz = lathe([[0.66, 5.3], [0.66, 5.42], [0.62, 5.44], [0.62, 5.6], [0.6, 5.62], [0.58, 6.0], [0.54, 6.08], [0.47, 6.06], [0.47, 5.7]], 16);
  plate.push(...both(bigNoz.clone().translate(NOZ_X, NOZ_Y, 0)));
  black.push(...both(seDisc(0.47, 0.47, 2, NOZ_X, NOZ_Y, 5.66, true)));
  nozzle.push(...both(new THREE.CircleGeometry(0.44, 20).translate(NOZ_X, NOZ_Y, 5.74)));
  // dunkler Ring mit Segmenten um die Glut
  glow.push(...both(new THREE.RingGeometry(0.44, 0.47, 20).translate(NOZ_X, NOZ_Y, 5.75)));
  const smallNoz = lathe([[0.31, 5.28], [0.32, 5.48], [0.27, 5.5], [0.24, 5.38]], 14);
  for (const y of [0.66, -0.1]) {
    plate.push(prep(smallNoz.clone().translate(0, y, 0)));
    nozzle.push(prep(new THREE.CircleGeometry(0.25, 16).translate(0, y, 5.42)));
  }
  // kleine dreieckige Leuchtpunkte seitlich an der Wabenplatte
  for (const s of [1, -1]) {
    const tri = new THREE.CircleGeometry(0.1, 3);
    tri.rotateZ(s > 0 ? 0 : Math.PI);
    glow.push(prep(tri.translate(s * 2.36, NOZ_Y + 0.02, 5.33)));
  }

  // Kanonen
  // innen: Lauf + Pod-Körper unter der Rumpfkante
  const gi = GUN_IN;
  dark.push(...both(lathe([[0.02, -2.85], [0.18, -2.72], [0.26, -2.4], [0.27, -1.6], [0.22, -1.2], [0.02, -1.05]], 14).translate(gi.x, gi.y, 0)));
  glow.push(...both(lathe([[0.275, -2.05], [0.275, -1.95]], 14).translate(gi.x, gi.y, 0)));
  dark.push(...both(lathe([[0.065, gi.muzzle], [0.075, gi.muzzle + 0.15], [0.075, -2.6]], 8).translate(gi.x, gi.y, 0)));
  dark.push(...both(lathe([[0.1, gi.muzzle - 0.02], [0.1, gi.muzzle + 0.14]], 8).translate(gi.x, gi.y, 0)));
  dark.push(...both(lathe([[0.1, gi.muzzle + 0.5], [0.1, gi.muzzle + 0.62]], 8).translate(gi.x, gi.y, 0)));
  glow.push(...both(lathe([[0.09, gi.muzzle + 0.3], [0.09, gi.muzzle + 0.42]], 8).translate(gi.x, gi.y, 0)));
  glow.push(...both(new THREE.CircleGeometry(0.05, 8).rotateY(Math.PI).translate(gi.x, gi.y, gi.muzzle - 0.025)));
  // außen: Plasma-Pod mit Pylon
  const go = GUN_OUT;
  hull.push(...both(lathe([[0.2, 0.62], [0.3, 0.95], [0.31, 2.5], [0.26, 2.8], [0.02, 2.85]], 14).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.02, 0.5], [0.22, 0.55], [0.31, 0.8], [0.32, 1.05], [0.29, 1.08]], 14).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.25, 2.55], [0.27, 2.8], [0.2, 3.05], [0.02, 3.1]], 12).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.08, go.muzzle], [0.085, go.muzzle + 0.2], [0.085, 0.6]], 8).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.11, go.muzzle - 0.02], [0.11, go.muzzle + 0.14]], 8).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.12, go.muzzle + 0.48], [0.12, go.muzzle + 0.6]], 8).translate(go.x, go.y, 0)));
  glow.push(...both(lathe([[0.1, go.muzzle + 0.3], [0.1, go.muzzle + 0.42]], 8).translate(go.x, go.y, 0)));
  glow.push(...both(new THREE.CircleGeometry(0.06, 8).rotateY(Math.PI).translate(go.x, go.y, go.muzzle - 0.025)));
  glow.push(...both(new THREE.TorusGeometry(0.24, 0.04, 6, 18).translate(go.x, go.y, 0.52)));
  nozzle.push(...both(new THREE.CircleGeometry(0.18, 16).rotateY(Math.PI).translate(go.x, go.y, 0.48)));
  nozzle.push(...both(new THREE.CircleGeometry(0.2, 16).translate(go.x, go.y, 3.11)));
  const pylon = new THREE.BoxGeometry(0.12, 0.62, 1.6);
  pylon.translate(go.x, go.y + 0.44, 1.75);
  hull.push(...both(pylon));

  // Rumpf-Atlas-UVs und Zusammenführen je Material
  const hullGeo = mergeGeometries([atlasUV(mergeGeometries(hull)), wing]);
  _geos = {
    hull: hullGeo,
    dark: mergeGeometries(dark),
    plate: mergeGeometries(plate),
    black: mergeGeometries(black),
    glass: mergeGeometries(glass),
    glow: mergeGeometries(glow),
    nozzle: mergeGeometries(nozzle),
  };
  return _geos;
}

export function buildEnemyFighter() {
  const tex = enemyTextures();
  const G = enemyGeometries();
  const g = new THREE.Group();
  // Materialien je Aufruf neu (Wracks verändern Farbe/Leuchten ihrer Materialien)
  const hull = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: tex.map, emissive: 0xffffff, emissiveMap: tex.emissive, emissiveIntensity: 1.6,
    metalness: 0.15, roughness: 0.6, envMapIntensity: 0.6,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x3e3e45, metalness: 0.55, roughness: 0.5, side: THREE.DoubleSide });
  const plate = new THREE.MeshStandardMaterial({ color: 0x34343a, metalness: 0.5, roughness: 0.55, flatShading: true });
  const black = new THREE.MeshStandardMaterial({ color: 0x0e0e11, metalness: 0.2, roughness: 0.85, side: THREE.DoubleSide });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: tex.canopy, metalness: 0.1, roughness: 0.24, envMapIntensity: 0.45,
    emissive: 0xffffff, emissiveMap: tex.canopy, emissiveIntensity: 0.2,
  });
  const glow = new THREE.MeshStandardMaterial({ color: 0x401010, emissive: 0xff3018, emissiveIntensity: 2.2 });
  const nozzle = new THREE.MeshStandardMaterial({
    color: 0x200606, emissive: 0xffffff, emissiveMap: tex.nozzle, emissiveIntensity: 1.8, side: THREE.DoubleSide,
  });
  for (const [k, m] of [['hull', hull], ['dark', dark], ['plate', plate], ['black', black], ['glass', glass], ['glow', glow], ['nozzle', nozzle]]) {
    g.add(new THREE.Mesh(G[k], m));
  }

  // Triebwerksflammen (große Düsen)
  const engines = [];
  for (const s of [1, -1]) {
    const flame = glowSprite(0xff4020, 1.6);
    flame.position.set(s * NOZ_X, NOZ_Y, 6.3);
    g.add(flame);
    engines.push(flame);
  }
  g.userData.engines = engines;
  // Mündungen: innen rechts, innen links, außen rechts, außen links
  g.userData.muzzles = [
    new THREE.Vector3(GUN_IN.x, GUN_IN.y, GUN_IN.muzzle - 0.05),
    new THREE.Vector3(-GUN_IN.x, GUN_IN.y, GUN_IN.muzzle - 0.05),
    new THREE.Vector3(GUN_OUT.x, GUN_OUT.y, GUN_OUT.muzzle - 0.05),
    new THREE.Vector3(-GUN_OUT.x, GUN_OUT.y, GUN_OUT.muzzle - 0.05),
  ];
  g.userData.missileMuzzle = new THREE.Vector3(0, -1.0, -2.0);
  return g;
}
