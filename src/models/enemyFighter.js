// Feindlicher Jäger „Blutfalke“ (Vorlage templates/Jaeger_feindlich.jpg).
// Abfangjäger mit geschwungenem, ins Rumpfprofil übergehendem Deltaflügel (Flügelspitzen nach hinten gezogen),
// rote Lackierung mit dunklen Partien und rot leuchtenden Linien, zwei Triebwerksgondeln mit Rücken-Lufteinlässen,
// je zwei schräg gestellte Rücken- und Bauchfinnen, Wabenheck mit 2 großen + 2 kleinen Düsen, vier Plasmakanonen.
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m. Länge ≈12 m (Nase z = −6 … Düsen z = +6), Spannweite ≈12,2 m.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeCanvas, rng, glowSprite, smoothLoft, ringAt, seSideX, seRing } from '../models.js';

// ---------- Grundriss (rechte Hälfte, x ≥ 0) ----------
// Vorderkante: von der Nasenspitze über die Rumpfkante (Chine) in den geschwungenen Flügel bis zur Spitze
const LE_PTS = [
  [0, -6.0], [0.3, -5.72], [0.55, -5.25], [0.76, -4.8], [0.92, -4.3], [1.03, -3.75], [1.14, -3.2], [1.26, -2.6],
  [1.4, -2.1], [1.62, -1.8], [1.96, -1.52], [2.36, -0.98], [2.89, -0.2], [3.42, 0.36], [3.98, 0.88], [4.54, 1.38],
  [5.07, 1.86], [5.45, 2.12], [5.75, 2.42], [5.95, 2.78], [6.07, 3.15], [6.12, 3.45],
];
// Hinterkante: Spitze nach hinten gezogen, V-Einschnitt vor der Klappe
const TE_PTS = [
  [0, 5.0], [1.0, 4.85], [2.3, 4.5], [2.6, 4.42], [3.2, 3.72], [3.76, 3.16], [4.4, 3.5], [5.0, 3.95], [5.5, 4.3],
  [5.85, 4.52], [6.04, 4.62], [6.1, 4.45], [6.12, 4.1],
];
// Mittelebene des Flügels (Möwenknick: an der Wurzel leicht angehoben, zur Spitze hängend) und halbe Dicke
const YMID_PTS = [[0, -0.14], [0.8, -0.06], [1.5, 0.12], [2.2, 0.24], [3.0, 0.2], [3.8, 0.08], [4.6, -0.08], [5.4, -0.28], [6.12, -0.48]];
const THICK_PTS = [[0, 0.07], [1.0, 0.08], [1.5, 0.22], [2.2, 0.32], [3.0, 0.3], [4.0, 0.22], [5.0, 0.14], [5.8, 0.08], [6.12, 0.04]];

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
    _leDense = c.getPoints(400).map((v) => [v.x, v.y]);
    for (let i = 1; i < _leDense.length; i++) _leDense[i][0] = Math.max(_leDense[i][0], _leDense[i - 1][0] + 1e-5);
  }
  return interp(_leDense, x);
}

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
  // Vorderkanten-Polylinie und nach innen versetzte Linie (für dunkles Kantenband und Leuchtlinien)
  const lePoly = [];
  for (let x = 0.5; x <= 6.1; x += 0.05) lePoly.push([x, leZ(x)]);
  const inset = (d0, d1, xa = 0.5, xb = 6.1) => {
    const out = [];
    for (let i = 0; i < lePoly.length; i++) {
      const p = lePoly[i];
      if (p[0] < xa || p[0] > xb) continue;
      const q = lePoly[Math.min(lePoly.length - 1, i + 1)], o = lePoly[Math.max(0, i - 1)];
      let tx = q[0] - o[0], tz = q[1] - o[1];
      const l = Math.hypot(tx, tz) || 1;
      tx /= l; tz /= l;
      const t = (p[0] - 0.5) / 5.6;
      const d = d0 + (d1 - d0) * t;
      out.push([p[0] - tz * d, p[1] + tx * d]);
    }
    return out;
  };

  const paint = (g, glow) => {
    const R = rng(7);
    if (!glow) {
      g.fillStyle = '#561b19';
      g.fillRect(0, 0, AT, AT);
      // Unterseite heller angelegt (wird im Spiel kaum direkt beleuchtet)
      g.fillStyle = '#a24a47';
      g.fillRect(HALF, 0, HALF, HALF);
      // Seitenfeld etwas heller (Flanken liegen oft im Streiflicht)
      g.fillStyle = '#6c2523';
      g.fillRect(0, HALF, HALF, HALF);
      // Lack-Patina: feine Flecken hell/dunkel
      for (let i = 0; i < 9000; i++) {
        const x = R() * AT, y = R() * AT, w = 2 + R() * 26, h = 2 + R() * 10;
        g.fillStyle = R() < 0.5 ? 'rgba(40,6,6,0.07)' : 'rgba(255,140,120,0.05)';
        g.fillRect(x, y, w, h);
      }
    } else {
      g.fillStyle = '#000';
      g.fillRect(0, 0, AT, AT);
    }
    const panel = (pr, pts, close = false, w = 2) => {
      if (glow) return;
      path(g, pr, pts, close);
      g.strokeStyle = 'rgba(55,10,10,0.85)';
      g.lineWidth = w;
      g.stroke();
      // Lichtkante neben der Fuge
      g.save();
      g.translate(1.5, 1.5);
      path(g, pr, pts, close);
      g.strokeStyle = 'rgba(255,150,130,0.18)';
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
        g.stroke();
      }
    };
    const both = (fn) => { fn((p) => p); fn(mir); };

    // ===== Oberseite =====
    const T = P.top;
    both((m) => {
      // dunkles Vorderkantenband (Rumpfkante + Flügel)
      const outer = inset(-0.03, -0.03, 0.5, 6.05), inner = inset(0.22, 0.42, 0.5, 6.0);
      fill(T, m([...outer, ...inner.reverse()]), '#38383d', 'rgba(20,20,24,0.9)');
      if (!glow) {
        path(g, T, m(inset(0.2, 0.4, 0.5, 5.95)), false);
        g.strokeStyle = 'rgba(120,120,130,0.5)';
        g.lineWidth = 2;
        g.stroke();
      }
      // Flügelplatten: Längsfuge parallel zur Vorderkante, Klappen an der Hinterkante, Querfugen
      panel(T, m(inset(1.25, 1.05, 2.2, 5.6)));
      panel(T, m([[2.35, 4.05], [3.3, 3.25], [3.76, 2.75], [4.5, 3.05], [5.2, 3.6], [5.75, 4.0]]));
      panel(T, m([[3.3, 3.25], [3.55, 3.7]]));
      panel(T, m([[4.5, 3.05], [4.4, 3.5]]));
      panel(T, m([[3.0, 0.9], [3.05, 3.5]]));
      panel(T, m([[4.55, 1.85], [4.6, 3.1]]));
      panel(T, m([[5.55, 2.6], [5.7, 4.0]]));
      panel(T, m([[2.25, -0.4], [2.3, 4.0]]));
      // Rumpfrücken: Mittelplatten, Gondel-Wartungsklappen
      panel(T, m([[0.3, -0.9], [0.3, 4.9]]));
      panel(T, m([[0.62, -4.6], [0.78, -1.2]]));
      panel(T, m([[0.0, 0.6], [0.3, 0.6]]));
      panel(T, m([[0.0, 2.6], [0.3, 2.6]]));
      panel(T, m([[0.0, 4.2], [0.3, 4.2]]));
      panel(T, m([[1.15, 1.7], [1.8, 1.7], [1.8, 2.75], [1.15, 2.75]]), true);
      panel(T, m([[1.1, 3.2], [1.9, 3.2]]));
      panel(T, m([[0.78, 4.35], [2.2, 4.35]]));
      // dunkler Düsenkragen am Gondelende und dunkle Lamellenleiste außen an der Gondel
      fill(T, m([[0.75, 4.72], [2.25, 4.72], [2.25, 5.1], [0.75, 5.1]]), '#3a3a40');
      fill(T, m([[2.1, 1.0], [2.28, 1.1], [2.28, 2.5], [2.1, 2.6]]), '#36363c');
      // Leuchtlinien
      lit(T, m([[0.62, -1.35], [0.5, -0.2], [0.42, 0.9], [0.38, 1.5]]));
      lit(T, m([[2.02, -1.1], [2.25, -0.6], [2.5, -0.15], [2.66, 0.12]]));
      lit(T, m([[2.73, 0.22], [3.4, 0.75], [4.08, 1.27]]));
      lit(T, m([[2.78, 0.3], [2.88, 0.9], [2.94, 1.43]]));
      lit(T, m([[0.7, -4.95], [0.8, -4.3]]), 4);
      lit(T, m([[6.08, 2.95], [6.12, 3.5]]), 6);
      lit(T, m([[2.12, 1.6], [2.12, 2.15]]), 3);
      lit(T, m([[0.3, 3.3], [0.3, 3.65]]), 3);
    });

    // ===== Unterseite =====
    const B = P.bot;
    both((m) => {
      const outer = inset(-0.03, -0.03, 0.5, 6.05), inner = inset(0.22, 0.42, 0.5, 6.0);
      fill(B, m([...outer, ...inner.reverse()]), '#38383d', 'rgba(20,20,24,0.9)');
      panel(B, m(inset(1.25, 1.05, 2.2, 5.6)));
      panel(B, m([[2.35, 4.05], [3.3, 3.25], [3.76, 2.75], [4.5, 3.05], [5.2, 3.6], [5.75, 4.0]]));
      panel(B, m([[3.0, 0.9], [3.05, 3.5]]));
      panel(B, m([[4.55, 1.85], [4.6, 3.1]]));
      panel(B, m([[0.45, -4.4], [0.45, 4.9]]));
      panel(B, m([[0.0, -3.0], [0.45, -3.0]]));
      panel(B, m([[0.0, -1.0], [0.45, -1.0]]));
      panel(B, m([[0.0, 1.2], [0.45, 1.2]]));
      panel(B, m([[0.0, 3.4], [0.45, 3.4]]));
      panel(B, m([[1.1, 1.6], [1.95, 1.6], [1.95, 3.0], [1.1, 3.0]]), true);
      // Bauch-Lufteinlässe der Gondeln (dunkler Rahmen, schwarze Öffnung)
      fill(B, m([[1.0, -0.6], [1.75, -0.75], [2.15, -0.3], [2.1, 0.9], [1.1, 1.05], [0.95, 0.4]]), '#3c3c42', '#202024');
      fill(B, m([[1.15, -0.4], [1.7, -0.5], [1.98, -0.2], [1.95, 0.75], [1.2, 0.85], [1.1, 0.3]]), '#0e0e10');
      fill(B, m([[0.75, 4.72], [2.25, 4.72], [2.25, 5.1], [0.75, 5.1]]), '#3a3a40');
      // Leuchtlinien entlang der Vorderkante, Positionslichter
      lit(B, m(inset(0.45, 0.5, 2.2, 3.05)));
      lit(B, m(inset(0.45, 0.5, 3.75, 5.75)));
      lit(B, m([[0.74, -4.8], [0.74, -4.35]]), 5);
      lit(B, m([[1.68, 3.45], [1.68, 3.7]]), 5);
      lit(B, m([[6.08, 2.85], [6.12, 3.4]]), 6);
    });

    // ===== Seite (z nach rechts, y nach oben) =====
    const S = P.side;
    // dunkles Schwungband vom Kinn an der Rumpfseite entlang nach hinten oben
    fill(S, [[-5.6, -0.12], [-3.5, -0.05], [-1.0, -0.02], [1.0, 0.1], [2.8, 0.45], [3.6, 0.55], [3.6, 0.3], [2.6, 0.15], [0.8, -0.2], [-1.2, -0.3], [-3.6, -0.32], [-5.4, -0.3]], '#3a3a40', 'rgba(20,20,24,0.9)');
    // dunkle Leitkante der Rückenfinne, Düsenkragen
    fill(S, [[2.95, 1.2], [3.25, 1.2], [4.95, 2.45], [4.75, 2.55]], '#3a3a40');
    fill(S, [[4.72, -0.7], [5.1, -0.7], [5.1, 1.0], [4.72, 1.0]], '#3a3a40');
    fill(S, [[3.1, -0.65], [3.35, -0.65], [4.4, -1.6], [4.15, -1.7]], '#3a3a40');
    panel(S, [[-4.4, 0.55], [-4.2, 0.05], [-1.4, 0.0], [-1.0, 0.75]]);
    panel(S, [[-0.6, 0.5], [3.4, 0.55]]);
    panel(S, [[0.5, -0.5], [0.5, 0.4]]);
    panel(S, [[2.0, -0.5], [2.0, 0.6]]);
    panel(S, [[3.6, -0.5], [3.6, 0.9]]);
    panel(S, [[1.0, 0.8], [2.4, 0.8], [2.4, 1.05], [1.0, 1.05]], true);
    lit(S, [[-1.05, 1.28], [0.2, 1.3], [1.1, 1.26]]);
    lit(S, [[-1.0, 0.56], [0.5, 0.55]]);
    lit(S, [[0.7, 0.16], [2.0, 0.08], [3.4, -0.08]]);
    lit(S, [[-4.75, -0.12], [-4.4, -0.12]], 7);
    lit(S, [[3.95, -0.75], [4.2, -0.75]], 6);
    lit(S, [[1.5, 0.95], [1.9, 0.95]], 4);

    // ===== Front / Heck (x nach rechts, y nach oben) =====
    const F = P.front;
    both((m) => {
      panel(F, m([[0.35, 0.6], [0.35, -0.7]]));
      lit(F, m([[0.5, -0.25], [0.62, -0.25]]), 7);
      lit(F, m([[0.98, 0.2], [1.1, 0.16]]), 6);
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
    grd.addColorStop(0.22, '#ffa080');
    grd.addColorStop(0.55, '#ff3a20');
    grd.addColorStop(0.85, '#a01008');
    grd.addColorStop(1, '#300404');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
  });
  // Haubenglas: rötlich, innen Sitz/Kopfstütze schemenhaft, Konsolen-Leuchtpunkte
  _tex.canopy = makeCanvas(256, 512, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, w, 0);
    grd.addColorStop(0, '#300808');
    grd.addColorStop(0.3, '#7a201e');
    grd.addColorStop(0.5, '#963430');
    grd.addColorStop(0.7, '#7a201e');
    grd.addColorStop(1, '#300808');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(40,6,6,0.75)';
    g.beginPath();
    g.ellipse(w / 2, h * 0.6, w * 0.17, h * 0.13, 0, 0, Math.PI * 2);
    g.fill();
    g.fillRect(w * 0.36, h * 0.66, w * 0.28, h * 0.12);
    g.fillStyle = 'rgba(30,4,4,0.8)';
    g.fillRect(w * 0.3, h * 0.3, w * 0.4, h * 0.07);
    g.fillStyle = '#ff6040';
    for (const x of [0.38, 0.5, 0.62]) g.fillRect(w * x - 4, h * 0.32, 8, 6);
    g.fillStyle = 'rgba(255,200,190,0.25)';
    g.fillRect(w * 0.62, h * 0.08, w * 0.05, h * 0.5);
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
const loft = (rings, cx = 0, opts = {}) => smoothLoft(rings, opts).translate(cx, 0, 0);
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
  const g = new THREE.ExtrudeGeometry(sh, { depth: thick, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 });
  g.translate(0, 0, -thick / 2);
  const ex = new THREE.Vector3(0, 0, 1), ey = new THREE.Vector3(dir[0], dir[1], 0).normalize();
  const ez = new THREE.Vector3().crossVectors(ex, ey);
  g.applyMatrix4(new THREE.Matrix4().makeBasis(ex, ey, ez).setPosition(root[0], root[1], 0));
  return g;
}

// Flügel als durchgehende Platte (beide Hälften), Profil mit runder Nase und spitzer Hinterkante
let _wingGeo = null;
function wingGeometry() {
  if (_wingGeo) return _wingGeo;
  const xs = [];
  for (let x = 0; x < 5.95; x += 0.15) xs.push(x);
  xs.push(6.0, 6.05, 6.09, 6.12);
  const st = [...xs.slice(1).reverse().map((x) => -x), ...xs];
  const NU = 12;
  const pos = [], idx = [];
  const prof = (u) => (Math.sqrt(u) * (1 - u)) / 0.385;
  const rowTop = [], rowBot = [];
  for (const sx of st) {
    const x = Math.abs(sx);
    const zl = leZ(x), zt = interp(TE_PTS, x), ym = interp(YMID_PTS, x), th = interp(THICK_PTS, x);
    const t0 = pos.length / 3;
    for (let k = 0; k <= NU; k++) {
      const u = (1 - Math.cos((Math.PI * k) / NU)) / 2;
      pos.push(sx, ym + th * prof(u), zl + u * (zt - zl));
    }
    const b0 = pos.length / 3;
    for (let k = 0; k <= NU; k++) {
      const u = (1 - Math.cos((Math.PI * k) / NU)) / 2;
      pos.push(sx, ym - th * 0.85 * prof(u), zl + u * (zt - zl));
    }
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
  atlasUV(g, true);
  _wingGeo = g;
  return g;
}

// ---------- Rumpf-Querschnitte ----------
const NOSE_RINGS = [
  { z: -6.0, hw: 0.03, top: -0.07, bot: -0.13, n: 2 },
  { z: -5.75, hw: 0.24, top: 0.1, bot: -0.27, n: 2.2 },
  { z: -5.3, hw: 0.44, top: 0.34, bot: -0.42, n: 2.3 },
];
const BODY_RINGS = [
  { z: -5.3, hw: 0.44, top: 0.34, bot: -0.42, n: 2.3 },
  { z: -4.6, hw: 0.64, top: 0.58, bot: -0.55, n: 2.4 },
  { z: -3.6, hw: 0.84, top: 0.78, bot: -0.66, n: 2.5 },
  { z: -2.4, hw: 0.95, top: 0.88, bot: -0.78, n: 2.6 },
  { z: -1.0, hw: 0.95, top: 1.12, bot: -0.84, n: 2.6 },
  { z: 0.5, hw: 0.85, top: 1.12, bot: -0.84, n: 2.6 },
  { z: 2.5, hw: 0.75, top: 1.04, bot: -0.76, n: 2.6 },
  { z: 4.4, hw: 0.7, top: 0.9, bot: -0.64, n: 2.6 },
  { z: 5.0, hw: 0.62, top: 0.72, bot: -0.55, n: 2.6 },
  { z: 5.12, hw: 0.52, top: 0.64, bot: -0.5, n: 2.6 },
];
const CANOPY_RINGS = [
  { z: -4.85, hw: 0.1, top: 0.6, bot: 0.38, n: 2 },
  { z: -4.35, hw: 0.52, top: 0.98, bot: 0.38, n: 2.2 },
  { z: -3.5, hw: 0.74, top: 1.36, bot: 0.42, n: 2.3 },
  { z: -2.6, hw: 0.78, top: 1.5, bot: 0.48, n: 2.3 },
  { z: -1.8, hw: 0.72, top: 1.47, bot: 0.55, n: 2.3 },
  { z: -1.25, hw: 0.52, top: 1.32, bot: 0.6, n: 2.2 },
  { z: -0.95, hw: 0.18, top: 1.16, bot: 0.7, n: 2 },
];
const NAC_X = 1.5; // Mitte der Triebwerksgondeln
const NAC_RINGS = [
  { z: -0.45, hw: 0.56, top: 0.45, bot: -0.5, n: 2.6 },
  { z: 0.2, hw: 0.7, top: 1.0, bot: -0.72, n: 2.6 },
  { z: 1.2, hw: 0.74, top: 1.22, bot: -0.8, n: 2.6 },
  { z: 3.8, hw: 0.74, top: 1.2, bot: -0.76, n: 2.6 },
  { z: 4.8, hw: 0.7, top: 0.98, bot: -0.64, n: 2.6 },
  { z: 5.05, hw: 0.66, top: 0.85, bot: -0.55, n: 2.6 },
];
const NOZ_Y = 0.15;

// Kanonen (rechte Seite; links gespiegelt): innen unter der Rumpfkante, außen als Plasma-Pod unter dem Flügel
const GUN_IN = { x: 1.57, y: -0.02, muzzle: -3.5 };
const GUN_OUT = { x: 3.55, y: -0.56, muzzle: -0.42 };

let _geos = null;
function enemyGeometries() {
  if (_geos) return _geos;
  const hull = [], dark = [], plate = [], black = [], glass = [], glow = [], nozzle = [];

  // Rumpf, Nase, Haube
  hull.push(prep(loft(BODY_RINGS, 0, { capStart: false })));
  dark.push(prep(loft(NOSE_RINGS, 0, { capEnd: false })));
  {
    const cg = loft(CANOPY_RINGS);
    const p = cg.attributes.position, uv = cg.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.8) / 1.6, 1 - (p.getZ(i) + 4.9) / 4.0);
    glass.push(prep(cg));
  }

  // Hauben-Rahmen: Bügel, obere Längsholme, Fußrahmen
  const tube = (pts, r, closed = false) =>
    prep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), Math.max(8, pts.length * 4), r, 5, closed));
  const cpt = (z, t, s = 1.03) => {
    const r = ringAt(CANOPY_RINGS, z);
    const [x, y] = seRing(r, t);
    const yc = (r.top + r.bot) / 2;
    return new THREE.Vector3(x * s, yc + (y - yc) * s, z);
  };
  for (const z of [-3.75, -2.45, -1.4]) {
    const pts = [];
    for (let t = 0.2; t <= 0.801; t += 0.05) pts.push(cpt(z, t));
    dark.push(tube(pts, 0.08));
  }
  for (const t of [0.38, 0.62]) {
    const pts = [];
    for (let z = -4.15; z <= -1.05; z += 0.25) pts.push(cpt(z, t));
    dark.push(tube(pts, 0.04));
  }
  {
    const rim = [];
    const zs = [];
    for (let z = -4.6; z <= -1.0; z += 0.2) zs.push(z);
    const at = (z, sgn) => {
      const r = ringAt(CANOPY_RINGS, z);
      const y = r.bot + (r.top - r.bot) * 0.22;
      return new THREE.Vector3(sgn * seSideX(r, y) * 1.02, y, z);
    };
    for (const z of zs) rim.push(at(z, 1));
    rim.push(new THREE.Vector3(0, 0.86, -0.86));
    for (const z of zs.slice().reverse()) rim.push(at(z, -1));
    rim.push(new THREE.Vector3(0, 0.55, -4.8));
    dark.push(tube(rim, 0.12, true));
  }

  // Flügel (beide Hälften in einer Platte)
  const wing = wingGeometry();

  // Triebwerksgondeln mit Bauch-Einlass vorn und Rücken-Hutzen
  hull.push(...both(loft(NAC_RINGS, NAC_X)));
  // dunkler Einlass-Kragen vorn an der Gondel
  const lip = [
    { z: -0.62, hw: 0.6, top: 0.38, bot: -0.56, n: 2.4 },
    { z: -0.4, hw: 0.6, top: 0.42, bot: -0.56, n: 2.4 },
  ];
  dark.push(...both(loft(lip, NAC_X, { capStart: false, capEnd: false })));
  black.push(...both(seDisc(0.48, 0.27, 2.2, NAC_X, -0.3, -0.5)));
  const scoop = [
    { z: -0.1, hw: 0.6, top: 1.34, bot: 0.66, n: 2.4 },
    { z: 0.5, hw: 0.64, top: 1.32, bot: 0.7, n: 2.4 },
    { z: 1.05, hw: 0.6, top: 1.26, bot: 0.75, n: 2.4 },
    { z: 1.4, hw: 0.5, top: 1.2, bot: 0.8, n: 2.4 },
  ];
  dark.push(...both(loft(scoop, NAC_X, { capStart: false })));
  black.push(...both(seDisc(0.5, 0.27, 2.4, NAC_X, 1.0, -0.08)));

  // Finnen: zwei Rückenfinnen schräg nach außen (~24°), zwei Bauchfinnen (~49°)
  hull.push(...both(fin([1.72, 1.0], [0.4, 0.92], [[2.75, 0], [4.6, 1.85], [5.3, 1.85], [5.15, 0]], 0.22)));
  hull.push(...both(fin([1.3, -0.68], [0.75, -0.66], [[3.15, 0], [4.2, 1.45], [4.6, 1.45], [4.95, 0]], 0.18)));

  // Heck: dunkle Wabenplatte mit schwarzen Sechseckzellen, 2 große + 2 kleine Düsen
  {
    const half = [[0, 0.92], [0.5, 0.92], [0.85, 0.86], [1.95, 0.88], [2.45, 0.42], [2.5, -0.05], [2.0, -0.6], [0.95, -0.62], [0.5, -0.8], [0, -0.8]];
    const sh = new THREE.Shape();
    const ring = [...half, ...half.slice(1, -1).reverse().map((p) => [-p[0], p[1]])];
    ring.forEach((p, i) => (i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1])));
    sh.closePath();
    const plateGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.05, bevelSegments: 1 });
    plateGeo.translate(0, 0, 4.96);
    plate.push(prep(plateGeo));
  }
  for (const [x, y, r] of [[NAC_X, NOZ_Y, 0.74], [0, 0.5, 0.36], [0, -0.3, 0.36]]) {
    const hex = new THREE.CircleGeometry(r, 6);
    hex.rotateZ(x ? Math.PI / 6 : 0);
    hex.translate(x, y, 5.23);
    // hellerer Sechseck-Rahmen je Zelle
    const fr = new THREE.RingGeometry(r * 0.94, r * 1.1, 6);
    fr.rotateZ(x ? Math.PI / 6 : 0);
    fr.translate(x, y, 5.235);
    if (x) {
      black.push(...both(hex));
      dark.push(...both(fr));
    } else {
      black.push(prep(hex));
      dark.push(prep(fr));
    }
  }
  const bigNoz = lathe([[0.6, 5.15], [0.64, 5.25], [0.65, 5.4], [0.6, 5.42], [0.62, 5.6], [0.57, 5.62], [0.57, 5.9], [0.5, 5.95], [0.44, 5.9], [0.42, 5.6]], 20);
  dark.push(...both(bigNoz.clone().translate(NAC_X, NOZ_Y, 0)));
  black.push(...both(seDisc(0.44, 0.44, 2, NAC_X, NOZ_Y, 5.58, true)));
  nozzle.push(...both(new THREE.CircleGeometry(0.38, 20).translate(NAC_X, NOZ_Y, 5.62)));
  const smallNoz = lathe([[0.3, 5.2], [0.31, 5.45], [0.25, 5.48], [0.21, 5.35]], 14);
  for (const y of [0.5, -0.3]) {
    dark.push(prep(smallNoz.clone().translate(0, y, 0)));
    nozzle.push(prep(new THREE.CircleGeometry(0.22, 16).translate(0, y, 5.38)));
  }
  // kleine Leuchtpunkte seitlich an der Wabenplatte
  for (const s of [1, -1]) {
    const tri = new THREE.CircleGeometry(0.09, 3);
    tri.rotateZ(s > 0 ? 0 : Math.PI);
    glow.push(prep(tri.translate(s * 2.42, NOZ_Y + 0.16, 5.25)));
  }

  // Kanonen
  // innen: Lauf + Pod-Körper unter der Rumpfkante
  const gi = GUN_IN;
  dark.push(...both(lathe([[0.02, -2.62], [0.16, -2.5], [0.22, -2.25], [0.23, -1.5], [0.17, -1.1], [0.02, -1.0]], 12).translate(gi.x, gi.y, 0)));
  dark.push(...both(lathe([[0.11, -2.62], [0.12, -2.4], [0.0, -2.38]], 10).translate(gi.x, gi.y, 0)));
  dark.push(...both(lathe([[0.065, gi.muzzle], [0.075, gi.muzzle + 0.15], [0.075, -2.5]], 8).translate(gi.x, gi.y, 0)));
  dark.push(...both(lathe([[0.1, gi.muzzle - 0.02], [0.1, gi.muzzle + 0.14]], 8).translate(gi.x, gi.y, 0)));
  glow.push(...both(lathe([[0.09, gi.muzzle + 0.32], [0.09, gi.muzzle + 0.44]], 8).translate(gi.x, gi.y, 0)));
  // außen: Plasma-Pod mit Pylon
  const go = GUN_OUT;
  hull.push(...both(lathe([[0.2, 0.62], [0.3, 0.95], [0.31, 2.5], [0.26, 2.8], [0.02, 2.85]], 14).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.02, 0.5], [0.22, 0.55], [0.31, 0.8], [0.32, 1.05], [0.29, 1.08]], 14).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.25, 2.55], [0.27, 2.8], [0.2, 3.05], [0.02, 3.1]], 12).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.08, go.muzzle], [0.085, go.muzzle + 0.2], [0.085, 0.6]], 8).translate(go.x, go.y, 0)));
  dark.push(...both(lathe([[0.11, go.muzzle - 0.02], [0.11, go.muzzle + 0.14]], 8).translate(go.x, go.y, 0)));
  glow.push(...both(lathe([[0.1, go.muzzle + 0.32], [0.1, go.muzzle + 0.44]], 8).translate(go.x, go.y, 0)));
  glow.push(...both(new THREE.TorusGeometry(0.24, 0.04, 6, 18).translate(go.x, go.y, 0.52)));
  nozzle.push(...both(new THREE.CircleGeometry(0.18, 16).rotateY(Math.PI).translate(go.x, go.y, 0.48)));
  nozzle.push(...both(new THREE.CircleGeometry(0.2, 16).translate(go.x, go.y, 3.11)));
  const pylon = new THREE.BoxGeometry(0.12, 0.5, 1.6);
  pylon.translate(go.x, go.y + 0.36, 1.75);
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
    metalness: 0.15, roughness: 0.62,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x3a3a40, metalness: 0.55, roughness: 0.5, side: THREE.DoubleSide });
  const plate = new THREE.MeshStandardMaterial({ color: 0x2a2a30, metalness: 0.5, roughness: 0.6 });
  const black = new THREE.MeshStandardMaterial({ color: 0x101013, metalness: 0.2, roughness: 0.8, side: THREE.DoubleSide });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: tex.canopy, metalness: 0.35, roughness: 0.12,
    emissive: 0xffffff, emissiveMap: tex.canopy, emissiveIntensity: 0.12,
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
    flame.position.set(s * NAC_X, NOZ_Y, 6.15);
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
  g.userData.missileMuzzle = new THREE.Vector3(0, -0.9, -2.0);
  return g;
}
