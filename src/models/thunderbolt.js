// Thunderbolt Heavy Space Fighter (Vorlage templates/Thunderbolt_Fighter.jpg).
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m.
// Länge ≈19.6 m, Spannweite ≈17.2 m, Höhe ≈6.4 m.
// Aufbau: massiver Keilrumpf (Loft), breite gepfeilte Flügel mit schweren Kanonen,
// Twin-Ion-Triebwerke mit Plasma-Nachbrenner, verstärkte Panzerung, transparente Haube.
// Oberflächen mit Canvas-Atlas für Plattenfugen und rote Markierungen.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, glowSprite, loftGeometry, hullMaterial, glowMaterial } from '../models.js';

const PAL = {
  hull: '#8b2a2a',
  hullDark: '#5a1a1a',
  panel: '#6a3030',
  red: '#cc3333',
  redDark: '#991111',
  dark: '#2a2a2e',
  darker: '#1a1a1e',
  metal: '#7a7a82',
  glass: 0x1a2028,
  glassEm: 0x0a1018,
  plasma: 0x44ccff,
  plasmaEm: 0x1188cc,
};

const LEN = 19.6;
const HALF = LEN / 2;
const SPAN = 17.2;
const HALF_SPAN = SPAN / 2;

// ---------- Rumpf-Querschnitte (schwerer Assault-Fighter) ----------
const HULL_RINGS = [
  [-9.8, 0.08, 0.15, 0.1],
  [-8.0, 0.6, 0.3, 0.4],
  [-6.0, 1.1, 0.5, 0.8],
  [-3.5, 1.4, 0.6, 1.1],
  [-1.0, 1.5, 0.55, 1.15],
  [1.5, 1.45, 0.45, 1.05],
  [4.0, 1.3, 0.3, 0.9],
  [6.5, 1.1, 0.15, 0.7],
  [8.5, 0.85, 0.05, 0.5],
  [9.8, 0.6, -0.05, 0.35],
];

function makeHullRings() {
  return HULL_RINGS.map(([z, hw, yc, hh]) => {
    const pts = [
      [0, yc + hh],
      [hw * 0.7, yc + hh * 0.6],
      [hw, yc + 0.1],
      [hw * 0.85, yc - hh * 0.6],
      [hw * 0.4, yc - hh],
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

// ---------- Flügel (breit, gepfeilt, mit Kanonen) ----------
function wingGeometry(side = 1) {
  const tipX = HALF_SPAN * side;
  const rootX = 1.0 * side;
  const leRootZ = -6.5;
  const leTipZ = -1.5;
  const teRootZ = 2.5;
  const teTipZ = 3.2;
  const thick = 0.28;

  const shape = new THREE.Shape();
  shape.moveTo(rootX, leRootZ);
  shape.lineTo(tipX, leTipZ);
  shape.lineTo(tipX * 0.88, teTipZ);
  shape.lineTo(rootX, teRootZ);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thick,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.08,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.2, 0);
  return geo;
}

// ---------- Schwere Kanonen auf den Flügeln ----------
function heavyCannon(side = 1) {
  const g = new THREE.Group();
  const barrel = new THREE.CylinderGeometry(0.18, 0.22, 3.2, 10);
  barrel.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(barrel, new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.7, roughness: 0.3 }));
  m.position.set(2.8 * side, -0.15, -4.5);
  g.add(m);
  const tip = new THREE.CylinderGeometry(0.15, 0.15, 0.4, 8);
  tip.rotateX(Math.PI / 2);
  const tipMesh = new THREE.Mesh(tip, new THREE.MeshStandardMaterial({ color: PAL.dark }));
  tipMesh.position.set(2.8 * side, -0.15, -6.2);
  g.add(tipMesh);
  return g;
}

// ---------- Twin-Ion-Triebwerke ----------
function engineGeometry(side = 1) {
  const group = new THREE.Group();
  const x = 1.1 * side;
  const nozzle = new THREE.CylinderGeometry(0.55, 0.7, 2.0, 22);
  nozzle.rotateX(Math.PI / 2);
  const nozzleMesh = new THREE.Mesh(nozzle, new THREE.MeshStandardMaterial({ color: PAL.dark, metalness: 0.8, roughness: 0.3 }));
  nozzleMesh.position.set(x, 0.0, 8.8);
  group.add(nozzleMesh);

  const inner = new THREE.CylinderGeometry(0.38, 0.38, 0.35, 16);
  inner.rotateX(Math.PI / 2);
  const innerMesh = new THREE.Mesh(inner, glowMaterial(PAL.plasma, 0.95));
  innerMesh.position.set(x, 0.0, 9.7);
  group.add(innerMesh);

  const flame = glowSprite(PAL.plasma, 1.8);
  flame.position.set(x, 0.0, 10.1);
  group.add(flame);
  return group;
}

// ---------- Haube ----------
function canopy() {
  const rings = [
    { z: -5.5, pts: [[0.45, 0.7], [0.7, 0.4], [0.6, 0.05], [0.25, -0.1], [0, 0.0]] },
    { z: -3.8, pts: [[0.55, 0.9], [0.8, 0.5], [0.7, 0.0], [0.2, -0.15], [0, 0.05]] },
    { z: -2.2, pts: [[0.35, 0.6], [0.5, 0.3], [0.3, -0.05], [0.08, -0.08], [0, 0.0]] },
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
  mesh.position.y = 0.85;
  return mesh;
}

// ---------- Oberflächen-Textur (Platten + rote Akzente) ----------
function makeHullTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = PAL.hull;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = PAL.panel;
  ctx.lineWidth = 1;
  for (let x = 32; x < 512; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 20; y < 256; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  ctx.fillStyle = PAL.redDark;
  ctx.fillRect(140, 40, 50, 16);
  ctx.fillRect(300, 170, 60, 14);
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
export function buildThunderbolt() {
  const g = new THREE.Group();
  g.name = 'ThunderboltFighter';

  const hullMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xffffff,
    metalness: 0.4,
    roughness: 0.5,
  });
  const hull = new THREE.Mesh(hullGeometry(), hullMat);
  g.add(hull);

  const wingMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xf0e0e0,
    metalness: 0.35,
    roughness: 0.5,
  });
  const wingL = new THREE.Mesh(wingGeometry(1), wingMat);
  const wingR = new THREE.Mesh(wingGeometry(-1), wingMat);
  g.add(wingL, wingR);

  // Schwere Kanonen
  g.add(heavyCannon(1), heavyCannon(-1));

  // Twin-Engines
  g.add(engineGeometry(1), engineGeometry(-1));

  // Haube
  g.add(canopy());

  // Sensor
  const sensor = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 12, 8),
    new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.8, roughness: 0.2 })
  );
  sensor.position.set(0, 1.1, -1.0);
  g.add(sensor);

  // Fahrwerk
  for (const [x, z] of [[1.8, -3.0], [-1.8, -3.0], [0, 4.5]]) {
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.9, 6),
      new THREE.MeshStandardMaterial({ color: PAL.darker })
    );
    strut.position.set(x, -0.9, z);
    g.add(strut);
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.12, 12),
      new THREE.MeshStandardMaterial({ color: PAL.dark })
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, -1.35, z);
    g.add(wheel);
  }

  g.userData.radius = 9.8;
  g.userData.length = LEN;
  g.userData.wingspan = SPAN;

  return g;
}

export const THUNDERBOLT_LENGTH = LEN;
export const THUNDERBOLT_SPAN = SPAN;
