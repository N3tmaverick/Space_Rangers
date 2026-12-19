// Dark Shadow Kampfschiff (Vorlage templates/Dark_Shadow_Hostile_Ship.jpg).
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m.
// Ungefähr halbe Größe des Zerstörers: Länge ≈ 300 m, Breite ≈ 180 m, Höhe ≈ 45 m (mit Turm).
// Aufbau: breiter Keilrumpf (Loft), massiver Kommandoturm, viele Turbolaser-Türme,
// 3 große Hecktriebwerke mit Plasma-Glow, dunkle Panzerplatten mit Canvas-Textur.
// Stil und Technik wie destroyer.js / fighter.js, aber kompakter und dunkler.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, glowSprite, loftGeometry, hullMaterial, glowMaterial } from '../models.js';

const PAL = {
  hull: '#1a1e25',
  hullDark: '#0e1218',
  panel: '#2a3038',
  blue: '#00aaff',
  blueDark: '#0066aa',
  dark: '#12161c',
  darker: '#080c10',
  metal: '#4a525a',
  glass: 0x0a1018,
  plasma: 0x44ccff,
  plasmaEm: 0x1188cc,
};

const LEN = 300;
const HALF = LEN / 2;
const WIDTH = 180;
const HALF_W = WIDTH / 2;

// ---------- Rumpf-Querschnitte (breiter, flacher Keil) ----------
const HULL_RINGS = [
  [-150, 2, 0, 2],
  [-120, 25, 2, 6],
  [-80, 55, 4, 10],
  [-40, 75, 5, 12],
  [0, 85, 4, 11],
  [40, 80, 3, 10],
  [80, 65, 2, 8],
  [120, 45, 1, 6],
  [150, 25, 0, 4],
];

function makeHullRings() {
  return HULL_RINGS.map(([z, hw, yc, hh]) => {
    const pts = [
      [0, yc + hh],
      [hw * 0.6, yc + hh * 0.5],
      [hw, yc + 1],
      [hw * 0.85, yc - hh * 0.6],
      [hw * 0.4, yc - hh],
      [0, yc - hh * 0.8],
    ];
    return { z, pts: [...pts, ...pts.slice().reverse().map(([x, y]) => [-x, y])] };
  });
}

let _hullGeo = null;
function hullGeometry() {
  if (_hullGeo) return _hullGeo;
  const rings = makeHullRings();
  _hullGeo = loftGeometry(rings, { unit: 2 });
  return _hullGeo;
}

// ---------- Kommandoturm ----------
function commandTower() {
  const g = new THREE.Group();
  // Basis
  const base = new THREE.BoxGeometry(28, 8, 18);
  const bm = new THREE.Mesh(base, new THREE.MeshStandardMaterial({ color: PAL.hullDark, metalness: 0.5, roughness: 0.5 }));
  bm.position.set(0, 12, -20);
  g.add(bm);
  // Turm
  const tower = new THREE.BoxGeometry(18, 22, 12);
  const tm = new THREE.Mesh(tower, new THREE.MeshStandardMaterial({ color: PAL.hull, metalness: 0.45, roughness: 0.45 }));
  tm.position.set(0, 26, -20);
  g.add(tm);
  // Brücke / Fenster
  const bridge = new THREE.BoxGeometry(14, 4, 6);
  const brMat = new THREE.MeshStandardMaterial({
    color: PAL.glass,
    emissive: 0x001122,
    transparent: true,
    opacity: 0.6,
  });
  const br = new THREE.Mesh(bridge, brMat);
  br.position.set(0, 36, -18);
  g.add(br);
  // Antennen / Masten
  for (const x of [-6, 6]) {
    const mast = new THREE.CylinderGeometry(0.3, 0.3, 8, 6);
    const mm = new THREE.Mesh(mast, new THREE.MeshStandardMaterial({ color: PAL.metal }));
    mm.position.set(x, 42, -20);
    g.add(mm);
  }
  return g;
}

// ---------- Turbolaser-Türme (vereinfacht) ----------
function turret(x, z, scale = 1) {
  const g = new THREE.Group();
  const base = new THREE.CylinderGeometry(2.5 * scale, 3 * scale, 2, 12);
  const bm = new THREE.Mesh(base, new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.6, roughness: 0.4 }));
  bm.position.set(x, 6, z);
  g.add(bm);
  const gun = new THREE.CylinderGeometry(0.6 * scale, 0.6 * scale, 6 * scale, 8);
  gun.rotateX(Math.PI / 2);
  const gm = new THREE.Mesh(gun, new THREE.MeshStandardMaterial({ color: PAL.dark }));
  gm.position.set(x, 7.5, z - 2);
  g.add(gm);
  return g;
}

// ---------- 3 große Hecktriebwerke ----------
function mainEngines() {
  const g = new THREE.Group();
  const positions = [-28, 0, 28];
  for (const x of positions) {
    const nozzle = new THREE.CylinderGeometry(8, 10, 12, 24);
    nozzle.rotateX(Math.PI / 2);
    const nm = new THREE.Mesh(nozzle, new THREE.MeshStandardMaterial({ color: PAL.darker, metalness: 0.7, roughness: 0.3 }));
    nm.position.set(x, 2, 145);
    g.add(nm);
    const core = new THREE.CylinderGeometry(5, 5, 2, 20);
    core.rotateX(Math.PI / 2);
    const cm = new THREE.Mesh(core, glowMaterial(PAL.plasma, 1.0));
    cm.position.set(x, 2, 152);
    g.add(cm);
    const flame = glowSprite(PAL.plasma, 6);
    flame.position.set(x, 2, 158);
    g.add(flame);
  }
  return g;
}

// ---------- Oberflächen-Textur (dunkle Platten) ----------
function makeHullTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = PAL.hull;
  ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = PAL.panel;
  ctx.lineWidth = 2;
  for (let x = 64; x < 1024; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 40; y < 512; y += 60) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  // Dunkle Luken
  ctx.fillStyle = PAL.darker;
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 900;
    const y = Math.random() * 450;
    ctx.fillRect(x, y, 20 + Math.random() * 40, 10 + Math.random() * 20);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

let _hullTex = null;
function hullTex() {
  if (!_hullTex) _hullTex = makeHullTexture();
  return _hullTex;
}

// ---------- Hauptfunktion ----------
export function buildDarkShadow() {
  const g = new THREE.Group();
  g.name = 'DarkShadowShip';

  // Rumpf
  const hullMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xffffff,
    metalness: 0.5,
    roughness: 0.45,
  });
  const hull = new THREE.Mesh(hullGeometry(), hullMat);
  g.add(hull);

  // Kommandoturm
  g.add(commandTower());

  // Türme (mehrere auf dem Rumpf)
  const turretPositions = [
    [-40, -60], [40, -60],
    [-55, -20], [55, -20],
    [-30, 20], [30, 20],
    [-45, 60], [45, 60],
    [-20, 90], [20, 90],
  ];
  for (const [x, z] of turretPositions) {
    g.add(turret(x, z, 1.2));
  }

  // Hecktriebwerke
  g.add(mainEngines());

  // UserData
  g.userData.radius = 150;
  g.userData.length = LEN;
  g.userData.width = WIDTH;

  return g;
}

export const DARKSHADOW_LENGTH = LEN;
export const DARKSHADOW_WIDTH = WIDTH;
