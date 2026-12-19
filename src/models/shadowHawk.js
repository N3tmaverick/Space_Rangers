// Shadow Hawk Stealth Fighter (Vorlage templates/Shadow_Hawk_Fighter.jpg).
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m.
// Länge ≈14.6 m (Nase z=−7.3 … Heck z=+7.3), Spannweite ≈11.2 m, Höhe ≈3.8 m.
// Aufbau: spitzer Keilrumpf (Loft), stark gepfeilte Flügel mit blauen Akzentlinien,
// Twin-Triebwerke mit Plasma-Nachbrenner, vordere Laser-Pods, transparente Haube.
// Oberflächen mit Canvas-Atlas für Plattenfugen, blaue Markierungen und Leuchten.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, glowSprite, loftGeometry, hullMaterial, glowMaterial } from '../models.js';

const PAL = {
  hull: '#2a2e35',
  hullDark: '#1a1e25',
  panel: '#3a4048',
  blue: '#00aaff',
  blueDark: '#0066aa',
  dark: '#12161c',
  darker: '#0a0e14',
  metal: '#5a626a',
  glass: 0x0a1820,
  glassEm: 0x051014,
  plasma: 0x44ccff,
  plasmaEm: 0x1188cc,
};

const LEN = 14.6;
const HALF = LEN / 2;
const SPAN = 11.2;
const HALF_SPAN = SPAN / 2;

// ---------- Rumpf-Querschnitte (spitzer Stealth-Interceptor) ----------
const HULL_RINGS = [
  [-7.3, 0.05, 0.1, 0.08],
  [-6.0, 0.4, 0.2, 0.25],
  [-4.5, 0.75, 0.35, 0.5],
  [-2.8, 1.0, 0.45, 0.7],
  [-1.2, 1.1, 0.4, 0.75],
  [0.5, 1.05, 0.35, 0.7],
  [2.2, 0.95, 0.25, 0.6],
  [4.0, 0.8, 0.15, 0.5],
  [5.6, 0.6, 0.05, 0.35],
  [6.8, 0.4, -0.05, 0.25],
  [7.3, 0.3, -0.1, 0.18],
];

function makeHullRings() {
  return HULL_RINGS.map(([z, hw, yc, hh]) => {
    const pts = [
      [0, yc + hh],
      [hw * 0.65, yc + hh * 0.55],
      [hw, yc + 0.05],
      [hw * 0.8, yc - hh * 0.65],
      [hw * 0.35, yc - hh],
      [0, yc - hh * 0.85],
    ];
    return { z, pts: [...pts, ...pts.slice().reverse().map(([x, y]) => [-x, y])] };
  });
}

let _hullGeo = null;
function hullGeometry() {
  if (_hullGeo) return _hullGeo;
  const rings = makeHullRings();
  _hullGeo = loftGeometry(rings, { unit: 0.5 });
  return _hullGeo;
}

// ---------- Flügel (stark gepfeilt, mit blauen Akzenten) ----------
function wingGeometry(side = 1) {
  const tipX = HALF_SPAN * side;
  const rootX = 0.7 * side;
  const leRootZ = -4.8;
  const leTipZ = -0.8;
  const teRootZ = 1.5;
  const teTipZ = 2.0;
  const thick = 0.16;

  const shape = new THREE.Shape();
  shape.moveTo(rootX, leRootZ);
  shape.lineTo(tipX, leTipZ);
  shape.lineTo(tipX * 0.9, teTipZ);
  shape.lineTo(rootX, teRootZ);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.1, 0);
  return geo;
}

// ---------- Twin-Triebwerke ----------
function engineGeometry(side = 1) {
  const group = new THREE.Group();
  const x = 0.85 * side;
  const nozzle = new THREE.CylinderGeometry(0.42, 0.55, 1.4, 20);
  nozzle.rotateX(Math.PI / 2);
  const nozzleMesh = new THREE.Mesh(nozzle, new THREE.MeshStandardMaterial({ color: PAL.dark, metalness: 0.75, roughness: 0.35 }));
  nozzleMesh.position.set(x, -0.05, 6.4);
  group.add(nozzleMesh);

  const inner = new THREE.CylinderGeometry(0.28, 0.28, 0.25, 16);
  inner.rotateX(Math.PI / 2);
  const innerMesh = new THREE.Mesh(inner, glowMaterial(PAL.plasma, 0.95));
  innerMesh.position.set(x, -0.05, 7.05);
  group.add(innerMesh);

  const flame = glowSprite(PAL.plasma, 1.4);
  flame.position.set(x, -0.05, 7.35);
  group.add(flame);
  return group;
}

// ---------- Laser-Pods ----------
function laserPod(side = 1) {
  const g = new THREE.Group();
  const body = new THREE.CylinderGeometry(0.1, 0.14, 1.6, 8);
  body.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(body, new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.65, roughness: 0.3 }));
  m.position.set(1.1 * side, -0.4, -3.8);
  g.add(m);
  const tip = new THREE.ConeGeometry(0.08, 0.3, 8);
  tip.rotateX(-Math.PI / 2);
  const tipMesh = new THREE.Mesh(tip, new THREE.MeshStandardMaterial({ color: PAL.blueDark }));
  tipMesh.position.set(1.1 * side, -0.4, -4.65);
  g.add(tipMesh);
  return g;
}

// ---------- Haube ----------
function canopy() {
  const rings = [
    { z: -3.5, pts: [[0.3, 0.5], [0.5, 0.3], [0.45, 0.02], [0.15, -0.08], [0, 0.0]] },
    { z: -2.4, pts: [[0.4, 0.65], [0.58, 0.35], [0.5, -0.02], [0.12, -0.12], [0, 0.02]] },
    { z: -1.5, pts: [[0.25, 0.45], [0.35, 0.2], [0.2, -0.02], [0.05, -0.05], [0, 0.0]] },
  ];
  rings.forEach((r) => {
    r.pts = [...r.pts, ...r.pts.slice().reverse().map(([x, y]) => [-x, y])];
  });
  const geo = loftGeometry(rings);
  const mat = new THREE.MeshStandardMaterial({
    color: PAL.glass,
    emissive: PAL.glassEm,
    metalness: 0.05,
    roughness: 0.02,
    transparent: true,
    opacity: 0.5,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.55;
  return mesh;
}

// ---------- Oberflächen-Textur (Platten + blaue Akzente) ----------
function makeHullTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = PAL.hull;
  ctx.fillRect(0, 0, 512, 256);
  // Plattenlinien
  ctx.strokeStyle = PAL.panel;
  ctx.lineWidth = 1;
  for (let x = 32; x < 512; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 20; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  // Blaue Akzentlinien / Markierungen
  ctx.strokeStyle = PAL.blue;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(60, 80);
  ctx.lineTo(200, 80);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(300, 160);
  ctx.lineTo(420, 160);
  ctx.stroke();
  ctx.fillStyle = PAL.blue;
  ctx.fillRect(150, 50, 30, 12);
  ctx.fillRect(320, 190, 40, 10);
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
export function buildShadowHawk() {
  const g = new THREE.Group();
  g.name = 'ShadowHawkFighter';

  // Rumpf
  const hullMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xffffff,
    metalness: 0.45,
    roughness: 0.4,
  });
  const hull = new THREE.Mesh(hullGeometry(), hullMat);
  g.add(hull);

  // Flügel
  const wingMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xe0e4e8,
    metalness: 0.35,
    roughness: 0.45,
  });
  const wingL = new THREE.Mesh(wingGeometry(1), wingMat);
  const wingR = new THREE.Mesh(wingGeometry(-1), wingMat);
  g.add(wingL, wingR);

  // Blaue Flügelspitzen-Akzente
  const tipMat = new THREE.MeshStandardMaterial({ color: PAL.blue, emissive: PAL.blue, emissiveIntensity: 0.6, metalness: 0.3, roughness: 0.3 });
  for (const s of [1, -1]) {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.9), tipMat);
    tip.position.set(HALF_SPAN * s * 0.88, 0.14, 0.4);
    g.add(tip);
  }

  // Twin-Triebwerke
  g.add(engineGeometry(1), engineGeometry(-1));

  // Laser
  g.add(laserPod(1), laserPod(-1));

  // Haube
  g.add(canopy());

  // Sensor auf dem Rücken
  const sensor = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 12, 8),
    new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.85, roughness: 0.15 })
  );
  sensor.position.set(0, 0.75, -0.3);
  g.add(sensor);

  // Einfaches Fahrwerk
  for (const [x, z] of [[1.2, -1.8], [-1.2, -1.8], [0, 3.2]]) {
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.6, 6),
      new THREE.MeshStandardMaterial({ color: PAL.darker })
    );
    strut.position.set(x, -0.65, z);
    g.add(strut);
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: PAL.dark })
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, -0.95, z);
    g.add(wheel);
  }

  // UserData für Gameplay
  g.userData.radius = 7.3;
  g.userData.length = LEN;
  g.userData.wingspan = SPAN;

  return g;
}

export const SHADOWHAWK_LENGTH = LEN;
export const SHADOWHAWK_SPAN = SPAN;
