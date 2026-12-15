// Raumstation „Kronos-IX“ (Vorlage templates/Space_Station.jpg): gestapelte Habitat-Station.
// Sechs übereinanderliegende Habitatringe (abgerundet-rechteckiger Querschnitt, Fensterbänder mit
// beleuchteten und Gewächshaus-Fenstern), je Ring acht Speichen, kantige Verbindungsblöcke und ein
// innerer Ring; zentrale Transit-Achse mit Naben, oben Kuppel mit Antennen, unten Fusionsreaktor.
// An der 3. und 5. Ringebene Andockarme mit angedockten kleinen Schiffen. Keine Solarpaneele.
// Lokale Achsen: Achse (Spine) entlang +Y, 1 Einheit = 1 m.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeCanvas, rng, loftGeometry, octRing, planarUV } from '../models.js';

// ---------- Maße ----------
const RI = 232, RO = 280, HH = 23, RC = 11; // Ringquerschnitt: Innen-/Außenradius, halbe Höhe, Eckenradius
const SP = 76; // Ringabstand
const LEVELS = [2.5, 1.5, 0.5, -0.5, -1.5, -2.5].map((k) => k * SP); // Ringebenen (y) von oben nach unten
const DOCK_LEVELS = [2, 4]; // 3. und 5. Ring von oben
const HUB_R = 66, HUB_H = 30; // Nabe je Ebene (Radius, halbe Höhe)

// ---------- Rotationskörper ----------
// prof: [[r, y], …] gegen den Uhrzeigersinn in der (r, y)-Ebene → Normalen zeigen nach außen.
// u = Winkel (uRep Wiederholungen je Umlauf), v = Bogenlänge / Profillänge.
function lathe(prof, seg, uRep = 1) {
  const n = prof.length;
  const s = [0];
  for (let j = 1; j < n; j++) s.push(s[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]));
  const P = s[n - 1] || 1;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const phi = (i / seg) * Math.PI * 2;
    const sn = Math.sin(phi), cs = Math.cos(phi);
    for (let j = 0; j < n; j++) {
      pos.push(prof[j][0] * sn, prof[j][1], prof[j][0] * cs);
      uv.push((i / seg) * uRep, s[j] / P);
    }
  }
  for (let i = 0; i < seg; i++) {
    for (let j = 0; j < n - 1; j++) {
      const a = i * n + j, b = a + n, c = a + n + 1, d = a + 1;
      idx.push(a, b, d, c, d, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
// Jeden Profilpunkt doppeln → harte Kanten zwischen den Profilabschnitten (Hard-Surface-Look)
function hard(prof) {
  const out = [];
  for (const p of prof) out.push(p, p);
  return out;
}

// Ringprofil: abgerundetes Rechteck, Start auf der Innenseite oben, dann Innenseite ↓, Unterseite →,
// Außenseite ↑, Oberseite ←. Liefert Punkte und die Bogenlängen der Flächengrenzen (für die Textur).
function ringProfile() {
  const pts = [], tags = {};
  const add = (r, y, tag) => {
    pts.push([r, y]);
    if (tag) tags[tag] = pts.length - 1;
  };
  const arc = (cx, cy, a0) => {
    for (let k = 1; k <= 6; k++) {
      const a = a0 + (k / 6) * (Math.PI / 2);
      add(cx + RC * Math.cos(a), cy + RC * Math.sin(a));
    }
  };
  add(RI, HH - RC, 'in0');
  add(RI, -HH + RC, 'in1');
  arc(RI + RC, -HH + RC, Math.PI);
  tags.bot0 = pts.length - 1;
  add(RO - RC, -HH, 'bot1');
  arc(RO - RC, -HH + RC, Math.PI * 1.5);
  tags.out0 = pts.length - 1;
  add(RO, HH - RC, 'out1');
  arc(RO - RC, HH - RC, 0);
  tags.top0 = pts.length - 1;
  add(RI + RC, HH, 'top1');
  arc(RI + RC, HH - RC, Math.PI * 0.5);
  const s = [0];
  for (let j = 1; j < pts.length; j++) s.push(s[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
  const key = {};
  for (const k in tags) key[k] = s[tags[k]];
  return { pts, key, P: s[s.length - 1] };
}

// ---------- Ringtextur ----------
// Eine Textur deckt einen Viertelkreis ab (u 0..1 = 90°): Verbindungsblöcke bei u = 0, 0.5, 1,
// dazwischen je ein Fensterfeld auf Außen-, Ober- und Unterseite. v folgt dem Ringprofil.
const PANEL_C = [0.264, 0.736];
function drawPlants(c, e, x, y, w, h, r) {
  c.fillStyle = '#2b4a2e';
  c.fillRect(x, y, w, h);
  const cols = ['#3f6b35', '#57873f', '#6e9e4c', '#86b35a', '#4d7a3c', '#9cc46a'];
  const n = Math.max(6, Math.floor((w * h) / 18));
  for (let i = 0; i < n; i++) {
    c.fillStyle = cols[Math.floor(r() * cols.length)];
    const rr = 1 + r() * 3.2;
    c.beginPath();
    c.arc(x + r() * w, y + h * (0.25 + r() * 0.8), rr, 0, Math.PI * 2);
    c.fill();
  }
  // Glasreflex oben
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(190,220,235,0.45)');
  g.addColorStop(0.3, 'rgba(190,220,235,0.05)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  e.fillStyle = '#1c3416';
  e.fillRect(x, y, w, h);
}
function drawGlass(c, e, x, y, w, h, lit, r) {
  if (lit) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#c4e8ff');
    g.addColorStop(1, '#5aa6dc');
    c.fillStyle = g;
    c.fillRect(x, y, w, h);
    e.fillStyle = '#3f90d4';
    e.fillRect(x, y, w, h);
    return;
  }
  const g = c.createLinearGradient(x, y, x + w * 0.3, y + h);
  g.addColorStop(0, '#aebdcb');
  g.addColorStop(0.35, '#66788b');
  g.addColorStop(1, '#4a5b6d');
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  // Innenleben: angedeutete Räume mit schwachem Licht
  for (let i = 0; i < w / 6; i++) {
    if (r() < 0.5) continue;
    const xx = x + r() * (w - 4), hh = h * (0.2 + r() * 0.4);
    c.fillStyle = r() < 0.5 ? 'rgba(200,220,240,0.45)' : 'rgba(70,86,104,0.55)';
    c.fillRect(xx, y + h - hh - 1, 2 + r() * 5, hh);
    e.fillStyle = 'rgba(60,90,120,0.6)';
    e.fillRect(xx, y + h - hh - 1, 2, hh);
  }
}
function ringTextures(seed, greenOuter, greenTop) {
  const W = 2048, H = 512;
  const { key, P } = ringProfile();
  const r = rng(seed);
  const cv = () => {
    const el = document.createElement('canvas');
    el.width = W;
    el.height = H;
    return el;
  };
  const C = cv(), E = cv(), B = cv();
  const c = C.getContext('2d'), e = E.getContext('2d'), b = B.getContext('2d');
  const X = (u) => u * W;
  const Y = (s) => H * (1 - s / P);
  c.fillStyle = '#cfd3d8';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, W, H);
  // Platten mit leichter Tönung
  for (let i = 0; i < 500; i++) {
    const x = Math.floor(r() * 64) * 32, y = Math.floor(r() * 32) * 16;
    const w = 32 * (1 + Math.floor(r() * 4)), h = 16 * (1 + Math.floor(r() * 3));
    const v = 196 + Math.floor(r() * 30);
    c.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    c.fillRect(x, y, w, h);
    const bv = 120 + Math.floor(r() * 18);
    b.fillStyle = `rgb(${bv},${bv},${bv})`;
    b.fillRect(x, y, w, h);
  }
  // Kantenschattierung an den Flächengrenzen
  const hline = (s, col, bc, wpx = 2) => {
    c.fillStyle = col;
    c.fillRect(0, Y(s) - wpx / 2, W, wpx);
    b.fillStyle = bc;
    b.fillRect(0, Y(s) - wpx / 2, W, wpx);
  };
  for (const k of ['in0', 'in1', 'bot0', 'bot1', 'out0', 'out1', 'top0', 'top1']) hline(key[k], 'rgba(110,118,130,0.7)', '#505050');
  // Segmentfugen (doppelt) an Feldgrenzen und unter den Blöcken
  const vjoint = (u) => {
    for (const d of [-3, 3]) {
      c.fillStyle = 'rgba(80,88,100,0.85)';
      c.fillRect(X(u) + d - 1, 0, 2, H);
      b.fillStyle = '#404040';
      b.fillRect(X(u) + d - 1, 0, 2, H);
    }
  };
  for (const u of [0, 0.118, 0.41, 0.5, 0.59, 0.882, 1]) vjoint(u);
  // Fensterfeld: dunkler, abgerundeter Rahmen mit mehreren Scheiben
  const panel = (u0, u1, s0, s1, nWin, greenP, litP) => {
    const x0 = X(u0), x1 = X(u1), y0 = Y(s1), y1 = Y(s0);
    c.fillStyle = '#8f98a3';
    c.fillRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8);
    c.fillStyle = '#56606b';
    c.fillRect(x0, y0, x1 - x0, y1 - y0);
    b.fillStyle = '#c0c0c0';
    b.fillRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8);
    b.fillStyle = '#383838';
    b.fillRect(x0, y0, x1 - x0, y1 - y0);
    const gap = 6, fw = 3;
    const ww = (x1 - x0 - gap * (nWin + 1)) / nWin;
    for (let i = 0; i < nWin; i++) {
      const x = x0 + gap + i * (ww + gap);
      const y = y0 + fw, h = y1 - y0 - 2 * fw;
      const t = r();
      if (t < greenP) drawPlants(c, e, x, y, ww, h, r);
      else drawGlass(c, e, x, y, ww, h, t > 1 - litP, r);
      // Sprossen
      c.fillStyle = '#c3cad2';
      for (let m = 1; m < 3; m++) c.fillRect(x + (ww * m) / 3, y, 1.5, h);
      e.fillStyle = '#000';
      for (let m = 1; m < 3; m++) e.fillRect(x + (ww * m) / 3, y, 1.5, h);
    }
  };
  // Vertiefter Kanal auf Ober- und Unterseite, in dem die Fensterbänder liegen
  for (const [s0, s1] of [[key.top0 + 3.5, key.top1 - 3.5], [key.bot0 + 3.5, key.bot1 - 3.5]]) {
    c.fillStyle = '#98a0aa';
    c.fillRect(0, Y(s1), W, Y(s0) - Y(s1));
    c.fillStyle = 'rgba(90,98,110,0.8)';
    c.fillRect(0, Y(s1) - 1, W, 2);
    c.fillStyle = 'rgba(240,244,248,0.9)';
    c.fillRect(0, Y(s0) - 1, W, 2);
    b.fillStyle = '#606060';
    b.fillRect(0, Y(s1), W, Y(s0) - Y(s1));
  }
  for (const pc of PANEL_C) {
    // Außenseite (Fensterband der Front-/Profilansicht)
    panel(pc - 0.13, pc + 0.13, key.out0 + 2.5, key.out1 - 2.5, 3 + Math.floor(r() * 2), greenOuter, 0.08);
    // Oberseite (Gewächshausband der Draufsicht) und Unterseite
    panel(pc - 0.14, pc + 0.14, key.top0 + 6, key.top1 - 6, 4 + Math.floor(r() * 2), greenTop, 0.06);
    panel(pc - 0.14, pc + 0.14, key.bot0 + 6, key.bot1 - 6, 4 + Math.floor(r() * 2), greenTop * 0.5, 0.08);
    // Innenseite: kleine Fensterreihe
    const sm = (key.in0 + key.in1) / 2;
    for (let u = pc - 0.11; u < pc + 0.11; u += 0.012) {
      c.fillStyle = '#5d6670';
      c.fillRect(X(u) - 1, Y(sm + 3) - 1, 12, Y(sm - 3) - Y(sm + 3) + 2);
      drawGlass(c, e, X(u), Y(sm + 3), 10, Y(sm - 3) - Y(sm + 3), r() < 0.4, r);
    }
  }
  const mk = (el, srgb) => {
    const t = new THREE.CanvasTexture(el);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  return { map: mk(C, true), emissive: mk(E, true), bump: mk(B, false) };
}

// Schlichte Plattentextur für Blöcke, Speichen, Naben (Fugen, Klappen, keine Fenster)
function plateTextures() {
  const r = rng(77);
  const map = makeCanvas(512, 512, (c, W, H) => {
    c.fillStyle = '#dfe2e6';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) {
      const x = Math.floor(r() * 16) * 32, y = Math.floor(r() * 16) * 32;
      const v = 212 + Math.floor(r() * 30);
      c.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
      c.fillRect(x, y, 32 * (1 + Math.floor(r() * 3)), 32 * (1 + Math.floor(r() * 2)));
    }
    c.strokeStyle = 'rgba(110,118,130,0.55)';
    c.lineWidth = 1.5;
    for (let k = 0; k <= W; k += 128) {
      c.beginPath(); c.moveTo(k, 0); c.lineTo(k, H); c.moveTo(0, k); c.lineTo(W, k); c.stroke();
    }
    for (let i = 0; i < 30; i++) {
      c.fillStyle = 'rgba(150,158,168,0.8)';
      c.fillRect(Math.floor(r() * 30) * 16 + 4, Math.floor(r() * 30) * 16 + 4, 10 + Math.floor(r() * 20), 6 + Math.floor(r() * 8));
    }
  });
  const bump = makeCanvas(512, 512, (c, W, H) => {
    c.fillStyle = '#808080';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#303030';
    c.lineWidth = 2;
    for (let k = 0; k <= W; k += 128) {
      c.beginPath(); c.moveTo(k, 0); c.lineTo(k, H); c.moveTo(0, k); c.lineTo(W, k); c.stroke();
    }
  }, false);
  return { map, bump };
}
// Leuchtender Reaktorkern: helle Mitte, dunklere Ränder, feine Querlinien
function reactorTexture() {
  return makeCanvas(64, 128, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#3a8ad0');
    g.addColorStop(0.2, '#8fd2ff');
    g.addColorStop(0.5, '#e4f6ff');
    g.addColorStop(0.8, '#8fd2ff');
    g.addColorStop(1, '#3a8ad0');
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(20,60,110,0.35)';
    for (let y = 6; y < H; y += 12) c.fillRect(0, y, W, 2);
  });
}

// ---------- Geometrie-Sammler ----------
// Teile je Material sammeln und am Ende zu je einem Mesh zusammenführen (nur Position + Normale).
function collector() {
  const list = [];
  const add = (geo, m) => {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (m) g.applyMatrix4(m);
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    list.push(g);
    return g;
  };
  return { list, add };
}
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
// Matrix: Drehung um Y (Winkel a), dann Verschiebung; lokale +Z-Achse zeigt radial nach außen
function radialMatrix(a, y, extraRot = null) {
  _e.set(0, a, 0);
  _q.setFromEuler(_e);
  const m = new THREE.Matrix4().compose(new THREE.Vector3(0, y, 0), _q, new THREE.Vector3(1, 1, 1));
  if (extraRot) m.multiply(extraRot);
  return m;
}
// Quader in lokalen Radialkoordinaten (x tangential, y Höhe, z radial), um Y gedreht
function rbox(col, a, y, cx, cy, cz, sx, sy, sz) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  g.translate(cx, cy, cz);
  col.add(g, radialMatrix(a, y));
}

// Kantiger Verbindungsblock (achteckiger Querschnitt, nach außen breiter), lokal entlang +Z
function blockGeo(z0, z1, hwIn, hwOut, hh, ch) {
  return loftGeometry([
    { z: z0, pts: octRing(hwIn, hh * 0.9, -hh * 0.9, ch) },
    { z: z1 - 5, pts: octRing(hwOut, hh, -hh, ch) },
    { z: z1, pts: octRing(hwOut - 4, hh - 4, -hh + 4, ch) },
  ]);
}

// Kleines angedocktes Schiff (Pfeilform), Bug radial nach außen
function addShip(hull, dark, a, y) {
  // Rumpf als Rotationskörper entlang lokal +Y, dann auf +Z gekippt
  const body = lathe([[0, 304], [5, 304], [7, 308], [8.5, 316], [8.2, 328], [5.6, 338], [2.2, 344.5], [0, 346.5]], 16);
  body.rotateX(Math.PI / 2);
  hull.add(body, radialMatrix(a, y));
  // Gepfeilte Leitwerke oben und unten
  for (const sg of [1, -1]) {
    const sh = new THREE.Shape();
    const p = [[303, 5], [322, 5], [309, 18], [303, 18]];
    sh.moveTo(p[0][0], p[0][1] * sg);
    for (let i = 1; i < p.length; i++) sh.lineTo(p[i][0], p[i][1] * sg);
    const fin = new THREE.ExtrudeGeometry(sh, { depth: 2.2, bevelEnabled: false });
    fin.translate(0, 0, -1.1);
    fin.rotateY(-Math.PI / 2);
    hull.add(fin, radialMatrix(a, y));
  }
  // Kleine Stummelflügel
  rbox(hull, a, y, 0, 0, 312, 30, 1.6, 9);
  // Dunkle Cockpit-/Fensterstreifen seitlich und oben
  rbox(dark, a, y, 0, 1, 326, 16.8, 3, 13);
  rbox(dark, a, y, 0, 0, 324, 4, 17.2, 9);
}

// ---------- Station ----------
export function buildStation() {
  const g = new THREE.Group();
  g.name = 'station';
  const { pts: ringPts } = ringProfile();

  // Materialien (geteilt)
  const texA = ringTextures(31, 0.2, 0.55);
  const texB = ringTextures(57, 0.42, 0.75);
  const ringMat = (t) => new THREE.MeshStandardMaterial({
    color: 0xe0e3e7, map: t.map, emissive: 0xffffff, emissiveMap: t.emissive, emissiveIntensity: 1,
    bumpMap: t.bump, bumpScale: 1.2, metalness: 0.45, roughness: 0.45,
  });
  const ringMats = [ringMat(texA), ringMat(texB)];
  const plates = plateTextures();
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0xd2d6db, map: plates.map, bumpMap: plates.bump, bumpScale: 1, metalness: 0.45, roughness: 0.5,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x46505b, metalness: 0.5, roughness: 0.5 });
  const midMat = new THREE.MeshStandardMaterial({ color: 0xa4acb6, metalness: 0.4, roughness: 0.6 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x5ab4ee });
  const coreMat = new THREE.MeshBasicMaterial({ map: reactorTexture() });
  const lights = [];

  const finish = (parent, col, mat, uvUnit = 0) => {
    if (!col.list.length) return null;
    const geo = mergeGeometries(col.list, false);
    if (uvUnit) planarUV(geo, uvUnit);
    const mesh = new THREE.Mesh(geo, mat);
    parent.add(mesh);
    return mesh;
  };

  // Ringprofil-Geometrie (für alle Ringe gleich, nur verschoben)
  const ringGeo = lathe(ringPts, 160, 4);
  const innerProf = hard([[142, 6], [142, -6], [184, -6], [184, 6], [142, 6]]);

  // ---------- Rotoren: je Ring eine Gruppe ----------
  const rotors = [];
  LEVELS.forEach((y, li) => {
    const rot = new THREE.Group();
    rot.name = 'ring' + li;
    const hull = collector(), dark = collector(), glow = collector(), mid = collector();

    // Habitatring
    const ring = new THREE.Mesh(ringGeo, ringMats[li % 2]);
    ring.position.y = y;
    rot.add(ring);

    // Innerer Ring (flach, etwas unter der Speichenebene) mit dunklen Feldern
    hull.add(lathe(innerProf, 96), new THREE.Matrix4().makeTranslation(0, y - 3, 0));
    for (let k = 0; k < 16; k++) rbox(mid, ((k + 0.5) / 16) * Math.PI * 2, y - 3, 0, 0, 163, 30, 12.6, 32);

    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const card = k % 2 === 0;
      // Verbindungsblock auf dem Ring
      if (card) hull.add(blockGeo(222, 287, 40, 47, 30, 0.4), radialMatrix(a, y));
      else hull.add(blockGeo(226, 285, 24, 28, 26, 0.38), radialMatrix(a, y));
      // Speiche von der Nabe zum Ring, mit Rippen und dunkler Mittelnut
      const w = card ? 24 : 16;
      rbox(hull, a, y, 0, 0, (HUB_R - 4 + 224) / 2, w, 10, 224 - HUB_R + 4);
      rbox(mid, a, y, 0, 0, (HUB_R + 224) / 2, w * 0.6, 10.6, 224 - HUB_R - 8);
      for (let z = HUB_R + 14; z < 222; z += 26) rbox(hull, a, y, 0, 0, z, w + 3, 12, 3);
      if (card) {
        // Außenfläche: Rahmen, seitliche Schlitze, je nach Ebene Fenster, Luke oder Gitter
        rbox(dark, a, y, 0, 0, 286.6, 36, 20, 1.2);
        rbox(dark, a, y, -29, 0, 284.4, 4, 16, 1.4);
        rbox(dark, a, y, 29, 0, 284.4, 4, 16, 1.4);
        if (li === 0) rbox(glow, a, y, 0, 0, 287, 28, 12, 1.4);
        else if (li === 5) for (let gy = -6; gy <= 6; gy += 3) rbox(hull, a, y, 0, gy, 287, 30, 1.2, 1.4);
        else if (!DOCK_LEVELS.includes(li)) {
          rbox(hull, a, y, 0, 0, 287, 24, 13, 1.6);
          rbox(dark, a, y, 0, 0, 287.6, 18, 8, 0.8);
        }
        // Erhöhtes Deckfeld oben und unten (Draufsicht/Unterseite)
        rbox(hull, a, y, 0, 0, 252, 48, 62, 34);
        rbox(dark, a, y, 0, 0, 252, 28, 62.6, 3);
      } else {
        // Diagonalblock: kleines Leuchtfenster außen, quadratische Luke oben und unten
        rbox(dark, a, y, 0, 0, 285.4, 15, 12, 1.2);
        rbox(glow, a, y, 0, 0, 285.8, 11, 8, 1.2);
        rbox(dark, a, y, 0, 0, 256, 16, 52.8, 16);
        rbox(hull, a, y, 0, 0, 256, 10, 53.4, 10);
        // Stützen zum nächsten Ring
        if (li < LEVELS.length - 1) rbox(hull, a, y, 0, -SP / 2, 250, 7, SP - 50, 7);
      }
      // Andockarm mit Kopplungsmodul und angedocktem Schiff
      if (card && DOCK_LEVELS.includes(li)) {
        rbox(dark, a, y, 0, 0, 286.6, 20, 14, 1.6);
        rbox(hull, a, y, 0, 0, 292, 10, 10, 12);
        const pod = new THREE.CapsuleGeometry(9.5, 44, 4, 14);
        pod.rotateZ(Math.PI / 2);
        pod.translate(0, 0, 297);
        hull.add(pod, radialMatrix(a, y));
        rbox(dark, a, y, 0, 0, 297, 60, 3, 19.6);
        rbox(dark, a, y, -26, 0, 297, 2, 20, 20);
        rbox(dark, a, y, 26, 0, 297, 2, 20, 20);
        addShip(hull, dark, a, y);
      }
    }
    finish(rot, hull, hullMat, 90);
    finish(rot, dark, darkMat);
    finish(rot, mid, midMat);
    const gm = finish(rot, glow, glowMat);
    if (gm) lights.push(gm);
    g.add(rot);
    rotors.push(rot);
  });

  // ---------- Statischer Kern: Achse, Naben, Kuppel, Reaktor ----------
  const core = collector(), coreDark = collector(), coreGlow = collector();
  const y0 = LEVELS[0], yN = LEVELS[LEVELS.length - 1];
  // Transit-Achse mit zwei Schienen
  const spine = new THREE.CylinderGeometry(13, 13, y0 - yN, 24, 1, true);
  spine.translate(0, (y0 + yN) / 2, 0);
  core.add(spine);
  for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) rbox(coreDark, a, (y0 + yN) / 2, 0, 0, 13, 4, y0 - yN, 3);
  // Naben je Ebene (die oberste trägt die Kuppel)
  for (let li = 1; li < LEVELS.length; li++) {
    const y = LEVELS[li];
    core.add(lathe(hard([[0, y - HUB_H], [54, y - HUB_H], [HUB_R, y - HUB_H + 7], [HUB_R, y + HUB_H - 7], [54, y + HUB_H], [0, y + HUB_H]]), 40));
  }
  // Oberste Nabe mit gestufter Kuppel und Turm
  core.add(lathe(hard([
    [0, y0 - HUB_H], [54, y0 - HUB_H], [HUB_R, y0 - HUB_H + 7], [HUB_R, y0 + 27], [52, y0 + 37], [48, y0 + 38],
    [46, y0 + 44], [34, y0 + 49], [30, y0 + 49], [24, y0 + 51], [13, y0 + 53], [9, y0 + 72], [6, y0 + 73], [0, y0 + 73],
  ]), 48));
  // Antennenmast (Mitte) und zwei Seitenantennen
  const mast = new THREE.CylinderGeometry(1.4, 2.4, 46, 8);
  mast.translate(0, y0 + 95, 0);
  core.add(mast);
  const tip = new THREE.SphereGeometry(2.6, 10, 8);
  tip.translate(0, y0 + 119, 0);
  core.add(tip);
  for (const x of [-21, 21]) {
    const ant = new THREE.CylinderGeometry(1.1, 1.6, 40, 6);
    ant.translate(x, y0 + 66, 0);
    core.add(ant);
    const base = new THREE.CylinderGeometry(3, 3.5, 3, 8);
    base.translate(x, y0 + 49, 0);
    core.add(base);
  }
  // Beleuchtete Fenster an der Kuppelnabe (zwischen den Speichen)
  for (let k = 0; k < 4; k++) {
    const a = ((k + 0.5) / 4) * Math.PI * 2;
    rbox(coreDark, a, y0 + 14, 0, 0, HUB_R, 22, 13, 1.6);
    rbox(coreGlow, a, y0 + 14, 0, 0, HUB_R + 0.3, 16, 8, 1.6);
  }
  // Dunkle Luke auf dem Kuppeldach
  rbox(coreDark, 0, y0 + 43, 0, 0, 40, 20, 4, 6);
  // Fusionsreaktor unter dem untersten Ring: Kragen, leuchtender Kern mit Rippen, verjüngter Boden
  core.add(lathe(hard([
    [0, yN - 88], [26, yN - 88], [31, yN - 85], [40, yN - 77], [46, yN - 75], [46, yN - 46], [56, yN - 45],
    [60, yN - 42], [76, yN - 42], [84, yN - 32], [84, yN - 26], [70, yN - 24], [0, yN - 24],
  ]), 48));
  const coreGlowGeo = new THREE.CylinderGeometry(48, 48, 26, 40, 1, true);
  coreGlowGeo.translate(0, yN - 60, 0);
  const reactorGlow = new THREE.Mesh(coreGlowGeo, coreMat);
  g.add(reactorGlow);
  lights.push(reactorGlow);
  for (let k = 0; k < 12; k++) {
    const a = ((k + 0.5) / 12) * Math.PI * 2;
    rbox(core, a, yN - 60, 0, 0, 50, 6, 32, 8);
  }
  const plug = new THREE.CylinderGeometry(12, 12, 2, 24);
  plug.translate(0, yN - 88.5, 0);
  coreDark.add(plug);
  // Dunkle Ringfugen an den Stufen von Kuppel und Reaktor (konzentrische Kreise in Drauf-/Untersicht)
  const groove = (rr, y) => {
    const t = new THREE.TorusGeometry(rr, 0.9, 4, 64);
    t.rotateX(Math.PI / 2);
    t.translate(0, y, 0);
    coreDark.add(t);
  };
  for (const [rr, dy] of [[HUB_R, 27], [48, 38], [40, 46], [30, 49], [20, 52]]) groove(rr, y0 + dy);
  for (const [rr, dy] of [[84, -26], [76, -42], [56, -45], [44, -76], [31, -85], [20, -88]]) groove(rr, yN + dy);
  finish(g, core, hullMat, 90);
  finish(g, coreDark, darkMat);
  const cg = finish(g, coreGlow, glowMat);
  if (cg) lights.push(cg);

  // ---------- Kollisionsquader (lokal, achsparallel) ----------
  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  const arcBoxes = (n, rm, e, ya, yb) => {
    for (let k = 0; k < n; k++) {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let t = 0; t <= 4; t++) {
        const a = ((k + t / 4) / n) * Math.PI * 2;
        const x = Math.sin(a) * rm, z = Math.cos(a) * rm;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x);
        z0 = Math.min(z0, z); z1 = Math.max(z1, z);
      }
      col([x0 - e, ya, z0 - e], [x1 + e, yb, z1 + e]);
    }
  };
  for (const y of LEVELS) {
    arcBoxes(32, (RI + RO) / 2, 19, y - HH, y + HH);
    arcBoxes(16, 163, 15, y - 9, y + 3);
    col([-56, y - HUB_H, -26], [56, y + HUB_H, 26]);
    col([-26, y - HUB_H, -56], [26, y + HUB_H, 56]);
    col([-44, y - HUB_H, -44], [44, y + HUB_H, 44]);
  }
  col([-12, yN, -12], [12, y0, 12]);
  col([-44, y0 + HUB_H, -44], [44, y0 + 44, 44]);
  col([-24, y0 + 44, -24], [24, y0 + 52, 24]);
  col([-8, y0 + 52, -8], [8, y0 + 73, 8]);
  col([-60, yN - 42, -60], [60, yN - HUB_H, 60]);
  col([-34, yN - 75, -34], [34, yN - 42, 34]);
  col([-24, yN - 88, -24], [24, yN - 75, 24]);

  // Bounding-Sphäre um den Ursprung aus allen Vertices
  let r2 = 0;
  const v = new THREE.Vector3();
  g.updateMatrixWorld(true);
  g.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      r2 = Math.max(r2, v.lengthSq());
    }
  });

  g.userData.rotors = rotors;
  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(), max: new THREE.Vector3() };
  g.userData.radius = Math.ceil(Math.sqrt(r2)) + 2;
  g.userData.lights = lights;
  return g;
}
