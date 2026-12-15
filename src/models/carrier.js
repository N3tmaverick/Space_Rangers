// Eigener Träger „Bastion“ (Vorlage templates/Big_Space_ship.jpg). Lokale Achsen: Bug −Z, oben +Y.
// Aufbau wie in der Vorlage: mehrere übereinanderliegende, glatt gerundete Rumpfschalen (oben, Mitte, unten),
// dazwischen tief liegende dunkle Fensterbänder, Gewächshaus-Verglasung im Oberdeck, dunkle Bauchnische,
// Fachwerk-Andockrahmen unter dem Rumpf und je Seite zwei übereinanderliegende Triebwerksgondeln am Heck.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  rng, glowMaterial, glowSprite, panelTexture, seRing, ringAt, seSideX, smoothLoft, seColliders,
} from '../models.js';

// ---------- Hilfen ----------
function canvas(w, h) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  return el;
}
function tex(el, srgb = true) {
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Dichte Querschnittsfolge aus Stützstellen [z, hw, top, bot, n] (Catmull-Rom je Größe, z linear)
function dense(keys, step = 6) {
  const K = keys.map(([z, hw, top, bot, n]) => ({ z, hw, top, bot, n }));
  const out = [];
  const cr = (a, b, c, d, t) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  for (let i = 0; i < K.length - 1; i++) {
    const p0 = K[Math.max(0, i - 1)], p1 = K[i], p2 = K[i + 1], p3 = K[Math.min(K.length - 1, i + 2)];
    const n = Math.max(1, Math.ceil((p2.z - p1.z) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const r = { z: p1.z + (p2.z - p1.z) * t };
      for (const p of ['hw', 'top', 'bot', 'n']) r[p] = cr(p0[p], p1[p], p2[p], p3[p], t);
      r.hw = Math.max(0.5, r.hw);
      r.n = Math.max(2, r.n);
      if (r.top - r.bot < 1) r.top = r.bot + 1;
      out.push(r);
    }
  }
  out.push({ ...K[K.length - 1] });
  return out;
}

// Seitliche Planar-UVs: u = z / uUnit, v = (y − y0) / vUnit (Fensterreihen liegen so waagerecht)
function sideUV(geo, uUnit, vUnit, y0 = 0) {
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i) / uUnit, (p.getY(i) - y0) / vUnit);
  uv.needsUpdate = true;
  return geo;
}

// ---------- Texturen ----------
// Rumpfplatten: helle, leicht unterschiedlich getönte Platten mit Fugen, Luken und Markierungen
function hullTextures() {
  const W = 1024, H = 1024;
  const r = rng(21);
  const C = canvas(W, H), B = canvas(W, H);
  const c = C.getContext('2d'), b = B.getContext('2d');
  c.fillStyle = '#e3e5e8';
  c.fillRect(0, 0, W, H);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, W, H);
  // Plattenraster (versetzt), jede Platte leicht anders getönt
  const pw = 128, ph = 512;
  for (let col = 0; col < W / pw; col++) {
    const off = (col % 2) * ph * 0.5;
    for (let row = -1; row < H / ph + 1; row++) {
      const x = col * pw, y = row * ph + off;
      const v = 229 + Math.floor(r() * 8) - (r() < 0.06 ? 6 : 0);
      c.fillStyle = `rgb(${v},${v + 2},${v + 4})`;
      c.fillRect(x, y, pw, ph);
      // Unterteilung mancher Platten
      if (r() < 0.45) {
        const sy = y + Math.floor(ph * (0.3 + r() * 0.4));
        const v2 = v - 3 + Math.floor(r() * 6);
        c.fillStyle = `rgb(${v2},${v2 + 2},${v2 + 4})`;
        c.fillRect(x, sy, pw, y + ph - sy);
        for (const g of [c, b]) {
          g.fillStyle = g === c ? 'rgba(96,104,116,0.3)' : '#505050';
          g.fillRect(x, sy, pw, 2);
        }
      }
      for (const g of [c, b]) {
        g.fillStyle = g === c ? 'rgba(84,92,104,0.5)' : '#3c3c3c';
        g.fillRect(x, y, pw, 2);
        g.fillRect(x, y, 2, ph);
      }
      c.fillStyle = 'rgba(255,255,255,0.5)';
      c.fillRect(x + 2, y + 2, pw - 2, 1);
      // Kleine Luken / Wartungsklappen
      if (r() < 0.35) {
        const hx = x + 14 + Math.floor(r() * (pw - 50)), hy = y + 20 + Math.floor(r() * (ph - 60));
        const hw = 14 + Math.floor(r() * 22), hh = 8 + Math.floor(r() * 18);
        c.strokeStyle = 'rgba(90,98,110,0.55)';
        c.lineWidth = 1.5;
        c.strokeRect(hx, hy, hw, hh);
        b.strokeStyle = '#555';
        b.strokeRect(hx, hy, hw, hh);
      }
      if (r() < 0.12) {
        c.fillStyle = 'rgba(70,76,86,0.7)';
        const mx = x + 10 + Math.floor(r() * (pw - 30)), my = y + 10 + Math.floor(r() * (ph - 30));
        for (let k = 0; k < 3; k++) c.fillRect(mx + k * 6, my, 4, 10);
      }
    }
  }
  // Leichte Verschmutzung
  for (let i = 0; i < 90; i++) {
    c.fillStyle = `rgba(120,126,136,${0.02 + r() * 0.03})`;
    c.beginPath();
    c.arc(r() * W, r() * H, 6 + r() * 40, 0, Math.PI * 2);
    c.fill();
  }
  return { map: tex(C), bump: tex(B, false) };
}

// Fensterband: dunkle Galerie mit Deckreihen voller kleiner, teils beleuchteter Fenster
// Kachel = 64 Einheiten Länge (u) × 32 Einheiten Höhe (v)
function bandTextures() {
  const W = 1024, H = 512;
  const r = rng(7);
  const C = canvas(W, H), E = canvas(W, H), B = canvas(W, H);
  const c = C.getContext('2d'), e = E.getContext('2d'), b = B.getContext('2d');
  c.fillStyle = '#232a33';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  b.fillStyle = '#606060';
  b.fillRect(0, 0, W, H);
  const deck = 64; // 4 Einheiten je Deck
  for (let y = 0; y < H; y += deck) {
    c.fillStyle = '#3b444f';
    c.fillRect(0, y, W, 8);
    b.fillStyle = '#a0a0a0';
    b.fillRect(0, y, W, 8);
    let x = 4;
    while (x < W - 16) {
      const run = 4 + Math.floor(r() * 14);
      const lit = r() < 0.78;
      for (let i = 0; i < run && x < W - 16; i++) {
        const on = lit && r() < 0.8;
        c.fillStyle = on ? '#cfd6dc' : '#2e3742';
        c.fillRect(x, y + 22, 12, 26);
        b.fillStyle = '#404040';
        b.fillRect(x, y + 22, 12, 26);
        if (on) {
          const warm = r() < 0.55;
          const k = 0.55 + r() * 0.45;
          const col = warm ? [255, 214, 150] : [190, 220, 255];
          e.fillStyle = `rgb(${Math.floor(col[0] * k)},${Math.floor(col[1] * k)},${Math.floor(col[2] * k)})`;
          e.fillRect(x, y + 22, 12, 26);
          c.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
          c.fillRect(x + 1, y + 23, 10, 24);
        }
        x += 18;
      }
      x += 10 + Math.floor(r() * 30);
    }
  }
  // Tragende Pfeiler und Technikblöcke
  for (let x = 0; x < W; x += 256) {
    c.fillStyle = '#151a20';
    c.fillRect(x, 0, 22, H);
    c.fillStyle = '#4a535e';
    c.fillRect(x + 22, 0, 3, H);
    e.fillStyle = '#000';
    e.fillRect(x, 0, 25, H);
  }
  for (let i = 0; i < 10; i++) {
    const x = Math.floor(r() * W), y = Math.floor(r() * H / deck) * deck + 10;
    c.fillStyle = '#5a636e';
    c.fillRect(x, y, 30 + r() * 50, 50);
    e.fillStyle = '#000';
    e.fillRect(x, y, 80, 50);
  }
  return { map: tex(C), emissive: tex(E), bump: tex(B, false) };
}

// Gewächshaus: gerahmte, gewölbte Scheiben mit Pflanzen und hellem Innenraum
// Kachel = 44 Einheiten Länge (u) × 48 Einheiten Höhe (v); v = (y − 20) / 48
// Untere Reihe y 25…38, Gurt 38…41.5, obere Reihe darüber
function greenhouseTextures() {
  const W = 512, H = 512;
  const r = rng(13);
  const C = canvas(W, H), E = canvas(W, H);
  const c = C.getContext('2d'), e = E.getContext('2d');
  const py = (y) => Math.round((1 - (y - 20) / 48) * H);
  c.fillStyle = '#d9dde1';
  c.fillRect(0, 0, W, H);
  const pane = (x0, x1, y0, y1, upper) => {
    const g = c.createLinearGradient(0, y1, 0, y0);
    g.addColorStop(0, '#d8e8ee');
    g.addColorStop(0.5, '#a9c6d0');
    g.addColorStop(1, '#7d9ca8');
    c.fillStyle = g;
    c.fillRect(x0, y1, x1 - x0, y0 - y1);
    // Innenraum: helle Decke mit Lichtpunkten (untere Reihe) bzw. Himmel (obere Reihe)
    if (!upper) {
      c.fillStyle = '#e8eef0';
      c.fillRect(x0, y1, x1 - x0, (y0 - y1) * 0.18);
      for (let x = x0 + 8; x < x1 - 4; x += 22) {
        c.fillStyle = '#ffffff';
        c.fillRect(x, y1 + (y0 - y1) * 0.08, 12, 3);
      }
    }
    // Pflanzen: Bäume und Büsche im unteren Teil
    const ph = (y0 - y1) * (upper ? 0.35 : 0.4);
    for (let i = 0; i < (upper ? 14 : 10); i++) {
      const bx = x0 + r() * (x1 - x0);
      const by = y0 - r() * ph * 0.7;
      const rad = (upper ? 8 : 6) + r() * (upper ? 14 : 8);
      const gv = 90 + Math.floor(r() * 70);
      c.fillStyle = `rgb(${40 + Math.floor(r() * 30)},${gv},${40 + Math.floor(r() * 25)})`;
      c.beginPath();
      c.arc(bx, by - rad * 0.5, rad, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = `rgba(160,220,120,0.35)`;
      c.beginPath();
      c.arc(bx - rad * 0.3, by - rad * 0.8, rad * 0.45, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = '#41623a';
    c.fillRect(x0, y0 - 6, x1 - x0, 6);
    // Spiegelungen
    c.save();
    c.beginPath();
    c.rect(x0, y1, x1 - x0, y0 - y1);
    c.clip();
    c.strokeStyle = 'rgba(255,255,255,0.35)';
    c.lineWidth = 10;
    for (let k = 0; k < 2; k++) {
      const sx = x0 + r() * (x1 - x0);
      c.beginPath();
      c.moveTo(sx, y1);
      c.lineTo(sx + 90, y0);
      c.stroke();
    }
    c.restore();
  };
  // Untere Reihe: zwei Felder je Kachel, obere Reihe: ein großes gewölbtes Feld
  pane(10, 250, py(25.5), py(37.5), false);
  pane(262, 502, py(25.5), py(37.5), false);
  pane(14, 498, py(42), py(68), true);
  // Emissiv: Innenraum leicht leuchtend, Rahmen dunkel
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  e.globalAlpha = 0.55;
  e.drawImage(C, 0, 0);
  e.globalAlpha = 1;
  e.fillStyle = '#000';
  e.fillRect(0, 0, 14, H);
  e.fillRect(250, py(37.5), 12, py(25.5) - py(37.5));
  e.fillRect(498, 0, 14, H);
  e.fillRect(0, py(42), W, py(37.5) - py(42));
  return { map: tex(C), emissive: tex(E) };
}

// Bauchnische: dunkle Technikflächen mit blauen Lichtern
function nicheTextures() {
  const W = 512, H = 512;
  const r = rng(9);
  const C = canvas(W, H), E = canvas(W, H);
  const c = C.getContext('2d'), e = E.getContext('2d');
  c.fillStyle = '#1e252e';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const v = 34 + Math.floor(r() * 20);
    c.fillStyle = `rgb(${v},${v + 6},${v + 14})`;
    c.fillRect(r() * W, r() * H, 20 + r() * 90, 10 + r() * 60);
  }
  c.strokeStyle = '#3a4552';
  for (let x = 0; x < W; x += 64) c.strokeRect(x, 0, 64, H);
  for (let i = 0; i < 26; i++) {
    const x = r() * W, y = r() * H;
    const blue = r() < 0.75;
    e.fillStyle = blue ? '#6ac8ff' : '#ffd9a0';
    c.fillStyle = blue ? '#9fdcff' : '#ffe6c0';
    const w = 8 + r() * 26;
    e.fillRect(x, y, w, 5);
    c.fillRect(x, y, w, 5);
  }
  return { map: tex(C), emissive: tex(E) };
}

// ---------- Rumpfprofile [z, hw, top, bot, n] ----------
// Obere Rumpfschale (mit Oberdeck); im Bereich des Gewächshauses hebt sich ihre Unterkante (Glasbogen)
const UPPER = [
  [-252, 48, 46, 22, 3], [-228, 60, 60, 26, 4.4], [-180, 67, 70, 28, 5.6], [-100, 70, 76, 30, 5.8],
  [-56, 70, 80, 34, 5.8], [-16, 70, 85, 52, 5.8], [30, 69, 89, 72, 5.8], [80, 67, 90, 76, 5.8], [120, 62, 85, 66, 5.6],
  [156, 52, 72, 48, 5], [182, 38, 57, 34, 4], [200, 20, 43, 28, 2.6], [208, 6, 37, 30, 2.2],
];
// Mittlere Rumpfschale (breiteste Schale, reicht weit nach unten; Unterkante hinten angehoben → unteres Fensterband)
const MIDDLE = [
  [-252, 55, 28, -30, 3.2], [-228, 67, 26, -31, 4.6], [-180, 74, 20, -34, 6.2], [-80, 78, 16, -36, 6.6],
  [-50, 78, 22, -34, 6.6], [-10, 78, 24, -26, 6.6], [100, 77, 25, -22, 6.6], [148, 68, 22, -22, 6],
  [185, 52, 17, -22, 4.6], [212, 30, 11, -16, 3], [226, 10, 5, -8, 2.4],
];
// Untere Rumpfschale (flacher Unterbau); vorn eingezogen für die Bauchnische
const LOWER = [
  [-252, 50, -24, -56, 3], [-228, 61, -24, -60, 4], [-180, 64, -24, -60, 4.8], [-132, 64, -24, -58, 4.8],
  [-104, 48, -24, -50, 4], [-66, 46, -26, -50, 4], [-34, 62, -34, -56, 4.6], [0, 65, -36, -60, 4.8], [70, 64, -37, -61, 4.8],
  [130, 59, -38, -59, 4.6], [170, 46, -37, -53, 4], [198, 29, -31, -44, 2.6], [214, 11, -26, -34, 2.2],
];
// Dunkler Kern: in den Lücken zwischen den Schalen sichtbar (Fensterbänder)
const CORE = [
  [-250, 46, 30, -28, 5], [-200, 59, 34, -32, 6], [-60, 61, 36, -38, 6], [0, 61, 36, -42, 6],
  [130, 58, 34, -43, 6], [172, 44, 28, -40, 5], [205, 26, 20, -30, 4], [222, 8, 10, -20, 3],
];
// Gewächshaus-Verglasung (unter der angehobenen Oberschale)
const GLASS = [
  [-84, 22, 34, 24, 4], [-60, 61, 52, 22, 5], [-10, 63, 80, 22, 5], [100, 62, 82, 22, 5],
  [140, 54, 64, 22, 5], [170, 40, 48, 22, 4], [186, 16, 34, 24, 3],
];
// Bauchnische (dunkel) unter der mittleren Schale und weiße Kielwulst darunter
const NICHE = [
  [-126, 18, -38, -52, 3], [-108, 52, -36, -60, 3.6], [-66, 56, -36, -62, 3.6], [-42, 50, -38, -62, 3.4], [-24, 18, -42, -58, 3],
];
const KEEL = [
  [-132, 18, -50, -60, 2.6], [-110, 56, -55, -69, 3.6], [-66, 60, -56, -71, 3.6], [-40, 52, -57, -69, 3.4], [-18, 16, -58, -64, 2.6],
];

// Triebwerksgondeln: Abstand zur Mittelachse, Längsposition, Höhe der oberen/unteren Gondel, Größe
const NAC = { x: 86, z: 238, yUp: 14, yLo: -76, k: 1.1 };

// ---------- Eigener Träger „Bastion“ ----------
export function buildCarrier() {
  const g = new THREE.Group();
  const ht = hullTextures();
  const bt = bandTextures();
  const gt = greenhouseTextures();
  const nt = nicheTextures();
  const rep = (t, u, v) => {
    const c = t.clone();
    c.repeat.set(u, v);
    return c;
  };

  // Materialien
  const white = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: rep(ht.map, 3, 0.8), bumpMap: rep(ht.bump, 3, 0.8), bumpScale: 0.6, metalness: 0.12, roughness: 0.55,
  });
  const plain = new THREE.MeshStandardMaterial({
    color: 0xeef0f2, map: ht.map, bumpMap: ht.bump, bumpScale: 0.5, metalness: 0.15, roughness: 0.5,
  });
  const band = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: bt.map, emissive: 0xffffff, emissiveMap: bt.emissive, emissiveIntensity: 1.25,
    bumpMap: bt.bump, bumpScale: 0.8, metalness: 0.4, roughness: 0.6,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: gt.map, emissive: 0xffffff, emissiveMap: gt.emissive, emissiveIntensity: 0.55,
    metalness: 0.35, roughness: 0.12,
  });
  const niche = new THREE.MeshStandardMaterial({
    color: 0xffffff, map: rep(nt.map, 3, 2), emissive: 0xffffff, emissiveMap: rep(nt.emissive, 3, 2), emissiveIntensity: 1.2,
    metalness: 0.6, roughness: 0.4,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x262b32, metalness: 0.7, roughness: 0.45 });
  const grey = new THREE.MeshStandardMaterial({ color: 0x8d949d, map: ht.map, metalness: 0.55, roughness: 0.45 });
  const truss = new THREE.MeshStandardMaterial({ color: 0x737a83, metalness: 0.75, roughness: 0.4 });
  const domeGlass = new THREE.MeshStandardMaterial({
    color: 0x8fb4c4, metalness: 0.9, roughness: 0.06, emissive: 0x2a5a6a, emissiveIntensity: 0.6,
  });
  const blue = new THREE.MeshBasicMaterial({ color: 0x8fd8ff });
  const red = new THREE.MeshBasicMaterial({ color: 0xff4040 });
  const green = new THREE.MeshBasicMaterial({ color: 0x40ff70 });
  const hangarInner = new THREE.MeshStandardMaterial({ color: 0x7a838e, metalness: 0.5, roughness: 0.6, map: panelTexture() });
  const frameGlow = new THREE.MeshBasicMaterial({ color: 0x7fd4ff });

  // Geometrien je Material sammeln und am Ende zusammenführen
  const buckets = new Map();
  const put = (mat, geo) => {
    if (!buckets.has(mat)) buckets.set(mat, []);
    const ng = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(ng.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ng.deleteAttribute(k);
    if (!ng.attributes.normal) ng.computeVertexNormals();
    buckets.get(mat).push(ng);
  };
  const _o = new THREE.Object3D();
  const place = (geo, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) => {
    _o.position.set(...pos);
    _o.rotation.set(...rot);
    _o.scale.set(...scale);
    _o.updateMatrix();
    return geo.applyMatrix4(_o.matrix);
  };
  const boxGeo = (a, b) => {
    const geo = new THREE.BoxGeometry(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    return place(geo, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
  };
  const beamGeo = (a, b, t = 2.2) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const geo = new THREE.BoxGeometry(t, t, va.distanceTo(vb));
    _o.position.copy(va).add(vb).multiplyScalar(0.5);
    _o.scale.set(1, 1, 1);
    _o.lookAt(vb);
    _o.updateMatrix();
    return geo.applyMatrix4(_o.matrix);
  };

  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  // Hangar-Hohlraum (Öffnung −Z)
  const cavity = [[-35, -20, -266], [35, 16, -110]];
  // Für die Kollisionsquader nach vorn verlängert, damit auch der Bugring vor der Öffnung ausgespart wird
  const cavityOpen = [[-35, -20, -400], [35, 16, -110]];

  // ----- Rumpfschalen -----
  const up = dense(UPPER), mid = dense(MIDDLE), low = dense(LOWER), core = dense(CORE);
  const gl = dense(GLASS), ni = dense(NICHE), ke = dense(KEEL);
  put(white, smoothLoft(up, { capStart: false, vUnit: 100 }));
  put(white, smoothLoft(mid, { capStart: false, vUnit: 100 }));
  put(white, smoothLoft(low, { capStart: false, vUnit: 100 }));
  put(white, smoothLoft(ke, { vUnit: 100 }));
  put(band, sideUV(smoothLoft(core, { capStart: false }), 64, 32));
  put(glass, sideUV(smoothLoft(gl), 44, 48, 20));
  put(niche, smoothLoft(ni, { vUnit: 100 }));
  for (const rings of [up, mid, low, core]) seColliders(rings, 46, col, cavityOpen);
  seColliders(ke, 56, col);

  // ----- Bugring mit Hangaröffnung -----
  const BOW = [[-268, 52, 40, -47, 2.8], [-264, 60, 47, -55, 3], [-256, 63, 50, -58, 3.2], [-244, 62, 50, -58, 3.2]];
  const bow = dense(BOW, 3);
  put(white, smoothLoft(bow, { capStart: false, capEnd: false, vUnit: 100 }));
  seColliders(bow, 12, col, cavityOpen);
  const front = new THREE.Shape();
  for (let j = 0; j <= 64; j++) {
    const [x, y] = seRing(bow[0], j / 64);
    if (j === 0) front.moveTo(x, y);
    else front.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.moveTo(-36, -21); hole.lineTo(36, -21); hole.lineTo(36, 17); hole.lineTo(-36, 17); hole.closePath();
  front.holes.push(hole);
  const frontGeo = new THREE.ShapeGeometry(front, 4);
  frontGeo.rotateY(Math.PI);
  put(plain, place(frontGeo, [0, 0, -268]));
  // Abgesetzte Rahmenplatten um die Öffnung (Schürze), dunkle Fugen
  put(grey, boxGeo([-44, 17, -269.5], [44, 23, -266]));
  put(grey, boxGeo([-44, -27, -269.5], [44, -21, -266]));
  put(grey, boxGeo([-44, -21, -269.5], [-36, 17, -266]));
  put(grey, boxGeo([36, -21, -269.5], [44, 17, -266]));
  for (const [a, b] of [
    [[-37, 16.5, -270.2], [37, 18, -269]], [[-37, -22, -270.2], [37, -20.5, -269]],
    [[-37.5, -22, -270.2], [-36, 18, -269]], [[36, -22, -270.2], [37.5, 18, -269]],
  ]) put(frameGlow, boxGeo(a, b));
  // Leitlichter (Chevrons) unter der Öffnung
  for (let k = 0; k < 5; k++) {
    for (const s of [-1, 1]) put(blue, beamGeo([s * (6 + k * 6), -31, -268.6], [s * (10 + k * 6), -35, -268.6], 1.2));
  }

  // ----- Hangar: Verkleidung, Rippen, Deckenlichter, Landebahn -----
  put(hangarInner, boxGeo([-36, -21, -266], [36, -20, -110]));
  put(hangarInner, boxGeo([-36, 16, -266], [36, 17, -110]));
  put(hangarInner, boxGeo([-36, -21, -266], [-35, 17, -110]));
  put(hangarInner, boxGeo([35, -21, -266], [36, 17, -110]));
  put(hangarInner, boxGeo([-35, -20, -111], [35, 16, -110]));
  for (let z = -250; z <= -122; z += 16) {
    put(grey, boxGeo([-35, -20, z], [-33.5, 16, z + 2]));
    put(grey, boxGeo([33.5, -20, z], [35, 16, z + 2]));
    put(grey, boxGeo([-35, 14.5, z], [35, 16, z + 2]));
    put(frameGlow, boxGeo([-20, 15.6, z + 6], [20, 15.9, z + 8]));
  }
  for (let z = -262; z <= -116; z += 8) {
    for (const x of [-28, 28]) put(blue, boxGeo([x - 0.8, -19.9, z - 1.5], [x + 0.8, -19.6, z + 1.5]));
    put(blue, boxGeo([-0.4, -19.9, z - 2.5], [0.4, -19.7, z + 2.5]));
  }
  // Leuchtendes Tor an der Rückwand
  for (const [a, b] of [[[-18, -20, -111.2], [-16, 8, -111]], [[16, -20, -111.2], [18, 8, -111]], [[-18, 6, -111.2], [18, 8, -111]]]) {
    put(frameGlow, boxGeo(a, b));
  }
  const hangarLight = new THREE.PointLight(0xbfdcff, 3, 260, 1.2);
  hangarLight.position.set(0, 10, -185);
  g.add(hangarLight);

  // ----- Oberdeck: flache Glaskuppel und Antennen -----
  const dz = 140, dTop = ringAt(up, dz).top;
  put(domeGlass, place(new THREE.SphereGeometry(16, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), [0, dTop - 3, dz], [0, 0, 0], [1, 0.6, 1.5]));
  put(plain, place(new THREE.TorusGeometry(16, 1.6, 8, 40), [0, dTop - 2.6, dz], [Math.PI / 2, 0, 0], [1, 1.5, 1]));
  put(plain, place(new THREE.SphereGeometry(20, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2), [0, dTop - 6, dz], [0, 0, 0], [1, 0.4, 1.7]));
  for (const [x, z, h] of [[-4, 170, 30], [3, 176, 42], [-1, 183, 24]]) {
    const top = ringAt(up, z).top - 1;
    put(grey, place(new THREE.CylinderGeometry(0.5, 1.1, h, 6), [x, top + h / 2, z]));
    put(red, place(new THREE.SphereGeometry(1.1, 8, 6), [x, top + h, z]));
  }

  // ----- Blaue Positionslichter (Strichreihen an den Schalenkanten) -----
  for (const s of [-1, 1]) {
    for (let z = -200; z < 170; z += 34) {
      for (let k = 0; k < 3; k++) {
        const zz = z + k * 4;
        const rm = ringAt(mid, zz);
        const y = rm.bot + (rm.top - rm.bot) * 0.12;
        const x = seSideX(rm, y) + 0.2;
        put(blue, boxGeo([s * x - 0.4, y - 0.5, zz], [s * x + 0.4, y + 0.5, zz + 2.4]));
      }
    }
    for (let z = -190; z < 150; z += 46) {
      const ru = ringAt(up, z);
      const y = ru.bot + 3;
      const x = seSideX(ru, y) + 0.2;
      put(blue, boxGeo([s * x - 0.4, y - 0.4, z], [s * x + 0.4, y + 0.4, z + 3]));
    }
  }

  // ----- Fachwerk-Andockrahmen unter dem Rumpf -----
  const octShape = (R, Ri) => {
    const s = new THREE.Shape(), h = new THREE.Path();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      if (i === 0) { s.moveTo(Math.cos(a) * R, Math.sin(a) * R); h.moveTo(Math.cos(a) * Ri, Math.sin(a) * Ri); }
      else { s.lineTo(Math.cos(a) * R, Math.sin(a) * R); h.lineTo(Math.cos(a) * Ri, Math.sin(a) * Ri); }
    }
    s.closePath();
    h.closePath();
    s.holes.push(h);
    return s;
  };
  const portal = (cx, cy, z, R) => {
    // Doppelter Achteckrahmen mit Querstreben (Fachwerk-Optik)
    for (const dzz of [-2.5, 2.5]) {
      const geo = new THREE.ExtrudeGeometry(octShape(R, R - 3.2), { depth: 2, bevelEnabled: false });
      put(truss, place(geo, [cx, cy, z + dzz - 1]));
    }
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      const x = cx + Math.cos(a) * (R - 1.6), y = cy + Math.sin(a) * (R - 1.6);
      put(truss, beamGeo([x, y, z - 3.5], [x, y, z + 3.5], 1.6));
      const b2 = Math.PI / 8 + ((i + 1) * Math.PI) / 4;
      put(truss, beamGeo([x, y, z - 2.5], [cx + Math.cos(b2) * (R - 1.6), cy + Math.sin(b2) * (R - 1.6), z + 2.5], 0.9));
    }
  };
  // Vorderes Dock: zwei leere Portalrahmen hinter der Bauchnische
  const fr = { cy: -78, R: 28, zs: [-68, -36] };
  for (const z of fr.zs) portal(0, fr.cy, z, fr.R);
  for (const a of [Math.PI / 8 + Math.PI, -Math.PI / 8, Math.PI + Math.PI * 3 / 8, -Math.PI * 3 / 8]) {
    const x = Math.cos(a) * (fr.R - 1.6), y = fr.cy + Math.sin(a) * (fr.R - 1.6);
    put(truss, beamGeo([x, y, fr.zs[0]], [x, y, fr.zs[1]], 1.8));
  }
  put(truss, beamGeo([-fr.R + 3, fr.cy - 6, fr.zs[0]], [fr.R - 3, fr.cy + 6, fr.zs[1]], 1.2));
  col([-fr.R, fr.cy - fr.R, fr.zs[0] - 4], [fr.R, -58, fr.zs[1] + 4]);
  // Hinteres Dock: vier Portalrahmen um eine lange Kapsel, vorn eine Kapselnase am Rumpf
  const ar = { cy: -86, R: 35, zs: [62, 90, 118, 146] };
  for (const z of ar.zs) portal(0, ar.cy, z, ar.R);
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + (i * Math.PI) / 4;
    const x = Math.cos(a) * (ar.R - 1.6), y = ar.cy + Math.sin(a) * (ar.R - 1.6);
    put(truss, beamGeo([x, y, ar.zs[0]], [x, y, ar.zs[3]], 1.8));
  }
  for (let k = 0; k < 3; k++) {
    for (const s of [-1, 1]) {
      put(truss, beamGeo([s * (ar.R - 2), ar.cy - 8, ar.zs[k]], [s * (ar.R - 2), ar.cy + 8, ar.zs[k + 1]], 1.1));
    }
  }
  // Mechanik-Gehäuse am Rumpfboden über dem Dock
  put(dark, boxGeo([-22, -66, 56], [22, -58, 152]));
  for (let z = 60; z < 150; z += 9) put(grey, boxGeo([-20, -69, z], [20, -64, z + 4]));
  // Lange Kapsel durch die Rahmen
  put(plain, place(new THREE.CapsuleGeometry(20, 74, 10, 24), [0, ar.cy - 4, 104], [Math.PI / 2, 0, 0], [1.1, 1, 1]));
  put(blue, boxGeo([-22.2, ar.cy - 5, 70], [-21.8, ar.cy - 3, 140]));
  put(blue, boxGeo([21.8, ar.cy - 5, 70], [22.2, ar.cy - 3, 140]));
  // Kapselnase vor dem Dock (am Rumpf)
  put(plain, place(new THREE.CapsuleGeometry(15, 20, 8, 20), [0, -64, 40], [Math.PI / 2, 0, 0], [1.4, 1, 1]));
  col([-ar.R, ar.cy - ar.R, ar.zs[0] - 4], [ar.R, -60, ar.zs[3] + 4]);

  // Geschwungene Ausleger vom Rumpf zu den Gondeln
  const boom = (pts, r0) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    put(plain, new THREE.TubeGeometry(curve, 32, r0, 16));
    for (let t = 0.1; t < 0.9; t += 0.2) {
      const p = curve.getPoint(t);
      col([p.x - r0 * 0.7, p.y - r0 * 0.7, p.z - r0 * 0.7], [p.x + r0 * 0.7, p.y + r0 * 0.7, p.z + r0 * 0.7]);
    }
  };
  // ----- Triebwerksgondeln: je Seite zwei übereinanderliegende Gondeln, verbunden durch einen Pylon -----
  // (Vorlage: von der Seite sieht man ein Paar; das zweite Paar liegt spiegelbildlich auf der anderen Seite)
  const prof = [
    [22, -54], [25.5, -55], [28.5, -51], [30.5, -42], [31, -30], [30.5, -6], [29.5, 12], [27, 26], [22, 38], [16, 46], [12, 52], [0, 53],
  ];
  const naceGeo = () => {
    const geo = new THREE.LatheGeometry(prof.map(([rr, z]) => new THREE.Vector2(rr, z)), 48);
    geo.rotateX(Math.PI / 2);
    return geo;
  };
  const NZ = NAC.z, NX = NAC.x, K = NAC.k;
  for (const side of [-1, 1]) {
    const nx = side * NX;
    for (const n of [{ y: NAC.yUp, s: 1 }, { y: NAC.yLo, s: -1 }]) {
      // Teile um den Gondelmittelpunkt aufbauen, dann gemeinsam skalieren und verschieben
      const putN = (mat, geo, pos = [0, 0, 0], rot = [0, 0, 0], sc = [1, 1, 1]) => {
        place(geo, pos, rot, sc);
        put(mat, place(geo, [nx, n.y, NZ], [0, 0, 0], [K, K, K]));
      };
      const S = [1.12, 0.94, 1];
      putN(plain, naceGeo(), [0, 0, 0], [0, 0, 0], S);
      // Dunkler Einlass vorn (vertieft) mit Ringlippe
      putN(dark, new THREE.CylinderGeometry(22, 22, 22, 40, 1, true), [0, 0, -45], [Math.PI / 2, 0, 0], S);
      putN(dark, new THREE.CircleGeometry(22.2, 40), [0, 0, -35], [0, Math.PI, 0], S);
      putN(dark, new THREE.CylinderGeometry(6, 9, 5, 24), [0, 0, -37], [-Math.PI / 2, 0, 0], S);
      putN(grey, new THREE.TorusGeometry(23.6, 2, 10, 48), [0, 0, -54.5], [0, 0, 0], S);
      // Dunkles Band und Haube außen
      putN(dark, new THREE.CylinderGeometry(30.9, 30.9, 5, 48, 1, true), [0, 0, 4], [Math.PI / 2, 0, 0], S);
      putN(plain, new THREE.SphereGeometry(14, 20, 12), [side * 20, n.s * 12, 4], [0, 0, 0], [0.7, 0.7, 2.7]);
      // Düse, Heckkegel und Positionslicht
      putN(grey, new THREE.CylinderGeometry(12, 9, 10, 32, 1, true), [0, 0, 56], [Math.PI / 2, 0, 0]);
      putN(plain, new THREE.ConeGeometry(7, 22, 20), [0, 0, 64], [Math.PI / 2, 0, 0]);
      putN(blue, new THREE.BoxGeometry(5, 3, 6), [-side * 2, -n.s * 27, -6]);
      const glow = new THREE.Mesh(new THREE.CircleGeometry(10 * K, 32), glowMaterial(0xa8dcff));
      glow.position.set(nx, n.y, NZ + 60.5 * K);
      g.add(glow);
      for (const [size, z, color] of [[120, 92, 0x5aa8ff], [50, 66, 0xcfeaff]]) {
        const sp = glowSprite(color, size * K);
        sp.position.set(nx, n.y, NZ + z * K);
        g.add(sp);
      }
      col([nx - 32 * K, n.y - 28 * K, NZ - 56 * K], [nx + 32 * K, n.y + 28 * K, NZ + 52 * K]);
    }
    // Verbindungspylon zwischen den Gondeln mit Gelenk
    const yA = NAC.yLo + 24 * K, yB = NAC.yUp - 24 * K, ym = (yA + yB) / 2;
    put(plain, boxGeo([nx - 8, yA, NZ - 4], [nx + 8, yB, NZ + 28]));
    put(grey, boxGeo([nx - 10, ym - 6, NZ - 2], [nx + 10, ym + 6, NZ + 26]));
    put(dark, boxGeo([nx - 8.4, ym - 11, NZ + 4], [nx + 8.4, ym - 9, NZ + 20]));
    col([nx - 8, yA, NZ - 4], [nx + 8, yB, NZ + 28]);
    // Geschwungene Ausleger vom Rumpf zu den Gondeln
    boom([[side * 38, 34, 110], [side * 52, NAC.yUp + 8, 168], [side * (NX - 36), NAC.yUp + 2, NZ - 22], [side * (NX - 20), NAC.yUp, NZ + 6]], 13);
    boom([[side * 38, -42, 110], [side * 52, NAC.yLo + 12, 168], [side * (NX - 36), NAC.yLo + 2, NZ - 22], [side * (NX - 20), NAC.yLo, NZ + 6]], 13);
  }

  // ----- Nach unten hängende Antennen vorn am Rumpfboden -----
  for (const [x, z, h] of [[-30, -214, 24], [-22, -206, 18], [-36, -160, 20], [30, -214, 24], [22, -206, 18], [36, -160, 20]]) {
    const r = ringAt(low, z);
    const y = r.bot + (r.top - r.bot) * 0.2;
    put(grey, place(new THREE.CylinderGeometry(0.8, 1.2, h, 6), [x, y - h / 2, z]));
    put(grey, place(new THREE.CylinderGeometry(1.6, 1.6, 2, 8), [x, y - h * 0.7, z]));
  }

  // ----- Navigationslichter am Bug -----
  put(red, place(new THREE.SphereGeometry(2, 8, 6), [-61, 0, -250]));
  put(green, place(new THREE.SphereGeometry(2, 8, 6), [61, 0, -250]));

  // Zusammenführen: ein Mesh je Material
  for (const [mat, geos] of buckets) {
    const merged = mergeGeometries(geos, false);
    const m = new THREE.Mesh(merged, mat);
    g.add(m);
  }

  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...cavity[0]), max: new THREE.Vector3(...cavity[1]) };
  // Startplätze: Anführer vorn Mitte, Flügelmänner in V-Formation dahinter
  const dir = () => new THREE.Vector3(0, 0, -1);
  const spawns = [
    [0, -8, -170], [-12, -8, -156], [12, -8, -156], [-24, -8, -142], [24, -8, -142],
  ].map((p) => ({ pos: new THREE.Vector3(...p), dir: dir() }));
  g.userData.spawns = spawns;
  g.userData.spawn = { pos: spawns[0].pos.clone(), dir: dir() };
  // Bounding-Sphäre um den lokalen Ursprung
  const box = new THREE.Box3();
  g.traverse((o) => {
    if (o.isMesh) {
      o.geometry.computeBoundingBox();
      box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrix));
    }
  });
  g.userData.radius = Math.ceil(Math.max(box.min.length(), box.max.length()) + 4);
  return g;
}
