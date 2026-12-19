// Lightning Fast Interceptor (Vorlage templates/Lightning_Fighter.jpg).
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m.
// Länge ≈14.8 m (Nase z=−7.4 … Heck z=+7.4), Spannweite ≈17.6 m, Höhe ≈4.2 m.
// Aufbau: spitzer Keilrumpf (Loft), stark gepfeilte Blattflügel mit orangen Spitzen,
// großes Hecktriebwerk mit Plasma-Nachbrenner, vordere Laser-Pods, kleine Haube.
// Oberflächen mit Canvas-Atlas für Plattenfugen, Markierungen und Leuchten.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, glowSprite, loftGeometry, hullMaterial, glowMaterial } from '../models.js';

const PAL = {
  hull: '#e6e9ed',
  hullDark: '#c5ccd4',
  panel: '#a8b0b8',
  orange: '#e07a2a',
  orangeDark: '#c05a1a',
  dark: '#3a4048',
  darker: '#1e2228',
  metal: '#8a929a',
  glass: 0x1a2830,
  glassEm: 0x0a1014,
  plasma: 0x44ccff,
  plasmaEm: 0x1188cc,
};

const LEN = 14.8;
const HALF = LEN / 2;
const SPAN = 17.6;
const HALF_SPAN = SPAN / 2;

// ---------- Rumpf-Querschnitte (spitzer Interceptor) ----------
// [z, halfWidth, centerY, halfHeight] – vereinfacht für Loft
const HULL_RINGS = [
  [-7.4, 0.05, 0.1, 0.08],
  [-6.2, 0.35, 0.15, 0.22],
  [-4.8, 0.7, 0.25, 0.45],
  [-3.2, 0.95, 0.35, 0.65],
  [-1.8, 1.05, 0.4, 0.75],
  [0.2, 1.1, 0.35, 0.7],
  [2.0, 1.05, 0.3, 0.65],
  [3.8, 0.9, 0.2, 0.55],
  [5.4, 0.7, 0.1, 0.4],
  [6.8, 0.45, 0.0, 0.28],
  [7.4, 0.35, -0.05, 0.2],
];

function makeHullRings() {
  return HULL_RINGS.map(([z, hw, yc, hh]) => {
    const pts = [
      [0, yc + hh],
      [hw * 0.7, yc + hh * 0.6],
      [hw, yc],
      [hw * 0.85, yc - hh * 0.7],
      [hw * 0.4, yc - hh],
      [0, yc - hh * 0.9],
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

// ---------- Flügel (stark gepfeilt, Blattform) ----------
function wingGeometry(side = 1) {
  const tipX = HALF_SPAN * side;
  const rootX = 0.8 * side;
  const leRootZ = -5.5;
  const leTipZ = -1.2;
  const teRootZ = 1.8;
  const teTipZ = 2.4;
  const thick = 0.18;

  const shape = new THREE.Shape();
  shape.moveTo(rootX, leRootZ);
  shape.lineTo(tipX, leTipZ);
  shape.lineTo(tipX * 0.92, teTipZ);
  shape.lineTo(rootX, teRootZ);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.15, 0);
  return geo;
}

// ---------- Triebwerk ----------
function engineGeometry() {
  const group = new THREE.Group();
  const nozzle = new THREE.CylinderGeometry(0.85, 1.05, 1.6, 24);
  nozzle.rotateX(Math.PI / 2);
  const nozzleMesh = new THREE.Mesh(nozzle, new THREE.MeshStandardMaterial({ color: PAL.dark, metalness: 0.7, roughness: 0.4 }));
  nozzleMesh.position.set(0, 0.1, 6.6);
  group.add(nozzleMesh);

  const inner = new THREE.CylinderGeometry(0.55, 0.55, 0.3, 16);
  inner.rotateX(Math.PI / 2);
  const innerMesh = new THREE.Mesh(inner, glowMaterial(PAL.plasma, 0.9));
  innerMesh.position.set(0, 0.1, 7.3);
  group.add(innerMesh);

  const flame = glowSprite(PAL.plasma, 1.8);
  flame.position.set(0, 0.1, 7.6);
  group.add(flame);
  return group;
}

// ---------- Laser-Pods ----------
function laserPod(side = 1) {
  const g = new THREE.Group();
  const body = new THREE.CylinderGeometry(0.12, 0.16, 1.8, 8);
  body.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(body, new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.6, roughness: 0.35 }));
  m.position.set(0.9 * side, -0.35, -4.2);
  g.add(m);
  const tip = new THREE.ConeGeometry(0.1, 0.35, 8);
  tip.rotateX(-Math.PI / 2);
  const tipMesh = new THREE.Mesh(tip, new THREE.MeshStandardMaterial({ color: PAL.orange }));
  tipMesh.position.set(0.9 * side, -0.35, -5.15);
  g.add(tipMesh);
  return g;
}

// ---------- Haube ----------
function canopy() {
  const rings = [
    { z: -3.8, pts: [[0.35, 0.55], [0.55, 0.35], [0.5, 0.05], [0.2, -0.05], [0, 0.0]] },
    { z: -2.6, pts: [[0.45, 0.7], [0.65, 0.4], [0.55, 0.0], [0.15, -0.1], [0, 0.05]] },
    { z: -1.6, pts: [[0.3, 0.5], [0.4, 0.25], [0.25, 0.0], [0.05, -0.05], [0, 0.0]] },
  ];
  rings.forEach((r) => {
    r.pts = [...r.pts, ...r.pts.slice().reverse().map(([x, y]) => [-x, y])];
  });
  const geo = loftGeometry(rings);
  const mat = new THREE.MeshStandardMaterial({
    color: PAL.glass,
    emissive: PAL.glassEm,
    metalness: 0.1,
    roughness: 0.05,
    transparent: true,
    opacity: 0.55,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.45;
  return mesh;
}

// ---------- Oberflächen-Textur (Platten + Orange) ----------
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
  for (let x = 32; x < 512; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 24; y < 256; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  // Orange Markierungen
  ctx.fillStyle = PAL.orange;
  ctx.fillRect(180, 40, 40, 18);
  ctx.fillRect(280, 180, 50, 16);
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
export function buildLightning() {
  const g = new THREE.Group();
  g.name = 'LightningInterceptor';

  // Rumpf
  const hullMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xffffff,
    metalness: 0.35,
    roughness: 0.45,
  });
  const hull = new THREE.Mesh(hullGeometry(), hullMat);
  g.add(hull);

  // Flügel
  const wingMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xf0f2f4,
    metalness: 0.3,
    roughness: 0.5,
  });
  const wingL = new THREE.Mesh(wingGeometry(1), wingMat);
  const wingR = new THREE.Mesh(wingGeometry(-1), wingMat);
  g.add(wingL, wingR);

  // Orange Spitzen
  const tipMat = new THREE.MeshStandardMaterial({ color: PAL.orange, metalness: 0.4, roughness: 0.4 });
  for (const s of [1, -1]) {
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 1.2), tipMat);
    tip.position.set(HALF_SPAN * s * 0.92, 0.18, 0.6);
    g.add(tip);
  }

  // Triebwerk
  g.add(engineGeometry());

  // Laser
  g.add(laserPod(1), laserPod(-1));

  // Haube
  g.add(canopy());

  // Kleine Sensoren / Details auf dem Rücken
  const sensor = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 12, 8),
    new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.8, roughness: 0.2 })
  );
  sensor.position.set(0, 0.85, -0.5);
  g.add(sensor);

  // Fahrwerk (einfach)
  for (const [x, z] of [[1.4, -2.2], [-1.4, -2.2], [0, 3.5]]) {
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.7, 6),
      new THREE.MeshStandardMaterial({ color: PAL.darker })
    );
    strut.position.set(x, -0.7, z);
    g.add(strut);
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.1, 12),
      new THREE.MeshStandardMaterial({ color: PAL.dark })
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, -1.05, z);
    g.add(wheel);
  }

  // Kollisionsradius-Hinweis (für späteres Gameplay)
  g.userData.radius = 7.5;
  g.userData.length = LEN;
  g.userData.wingspan = SPAN;

  return g;
}

export const LIGHTNING_LENGTH = LEN;
export const LIGHTNING_SPAN = SPAN;
