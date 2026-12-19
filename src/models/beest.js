// Beest Drone-Carrier Space Fighter (Vorlage templates/Beest_Fighter.jpg).
// Lokale Achsen: Blick −Z, oben +Y. 1 Einheit = 1 m.
// Länge ≈16.4 m, Spannweite ≈13.2 m, Höhe ≈4.6 m.
// Aufbau: kompakter robuster Rumpf (Loft), breite Flügel mit Drohnen-Bays,
// Quad-Thruster-Array (4 Düsen), Sensor-Array auf dem Rücken, transparente Haube.
// Oberflächen mit Canvas-Atlas für Plattenfugen und grüne Markierungen.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng, glowSprite, loftGeometry, hullMaterial, glowMaterial } from '../models.js';

const PAL = {
  hull: '#4a5a3a',
  hullDark: '#2a3a22',
  panel: '#5a6a48',
  green: '#6a8a4a',
  greenDark: '#3a5a2a',
  dark: '#1e2a18',
  darker: '#121a10',
  metal: '#6a7268',
  glass: 0x152018,
  glassEm: 0x081410,
  plasma: 0x66ff44,
  plasmaEm: 0x33aa22,
};

const LEN = 16.4;
const HALF = LEN / 2;
const SPAN = 13.2;
const HALF_SPAN = SPAN / 2;

// ---------- Rumpf-Querschnitte (kompakter Drone-Carrier) ----------
const HULL_RINGS = [
  [-8.2, 0.1, 0.15, 0.12],
  [-6.5, 0.7, 0.35, 0.45],
  [-4.5, 1.15, 0.5, 0.75],
  [-2.0, 1.3, 0.55, 0.85],
  [0.5, 1.25, 0.45, 0.8],
  [3.0, 1.15, 0.3, 0.7],
  [5.5, 0.95, 0.15, 0.55],
  [7.5, 0.7, 0.0, 0.4],
  [8.2, 0.5, -0.05, 0.28],
];

function makeHullRings() {
  return HULL_RINGS.map(([z, hw, yc, hh]) => {
    const pts = [
      [0, yc + hh],
      [hw * 0.7, yc + hh * 0.55],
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

// ---------- Flügel mit Drohnen-Bays ----------
function wingGeometry(side = 1) {
  const tipX = HALF_SPAN * side;
  const rootX = 0.9 * side;
  const leRootZ = -5.5;
  const leTipZ = -1.0;
  const teRootZ = 2.0;
  const teTipZ = 2.8;
  const thick = 0.22;

  const shape = new THREE.Shape();
  shape.moveTo(rootX, leRootZ);
  shape.lineTo(tipX, leTipZ);
  shape.lineTo(tipX * 0.9, teTipZ);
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

// ---------- Drohnen-Bays (Boxen an den Flügeln) ----------
function droneBay(side = 1, zOffset = 0) {
  const g = new THREE.Group();
  const bay = new THREE.BoxGeometry(0.9, 0.6, 1.2);
  const m = new THREE.Mesh(bay, new THREE.MeshStandardMaterial({ color: PAL.hullDark, metalness: 0.4, roughness: 0.5 }));
  m.position.set(2.4 * side, 0.05, zOffset);
  g.add(m);
  // Kleine Drohnen-Andeutung
  const drone = new THREE.BoxGeometry(0.25, 0.15, 0.35);
  const dm = new THREE.Mesh(drone, new THREE.MeshStandardMaterial({ color: PAL.metal }));
  dm.position.set(2.4 * side, 0.35, zOffset + 0.2);
  g.add(dm);
  return g;
}

// ---------- Quad-Thruster-Array (4 Düsen) ----------
function thrusterArray() {
  const group = new THREE.Group();
  const positions = [
    [0.55, 0.25],
    [-0.55, 0.25],
    [0.55, -0.25],
    [-0.55, -0.25],
  ];
  for (const [x, y] of positions) {
    const nozzle = new THREE.CylinderGeometry(0.28, 0.38, 1.2, 16);
    nozzle.rotateX(Math.PI / 2);
    const nozzleMesh = new THREE.Mesh(nozzle, new THREE.MeshStandardMaterial({ color: PAL.dark, metalness: 0.75, roughness: 0.3 }));
    nozzleMesh.position.set(x, y, 7.6);
    group.add(nozzleMesh);

    const inner = new THREE.CylinderGeometry(0.18, 0.18, 0.2, 12);
    inner.rotateX(Math.PI / 2);
    const innerMesh = new THREE.Mesh(inner, glowMaterial(PAL.plasma, 0.9));
    innerMesh.position.set(x, y, 8.15);
    group.add(innerMesh);

    const flame = glowSprite(PAL.plasma, 0.9);
    flame.position.set(x, y, 8.4);
    group.add(flame);
  }
  return group;
}

// ---------- Sensor-Array auf dem Rücken ----------
function sensorArray() {
  const g = new THREE.Group();
  const base = new THREE.BoxGeometry(0.8, 0.3, 0.6);
  const bm = new THREE.Mesh(base, new THREE.MeshStandardMaterial({ color: PAL.metal, metalness: 0.7, roughness: 0.25 }));
  bm.position.set(0, 1.0, -1.2);
  g.add(bm);
  const dome = new THREE.SphereGeometry(0.25, 12, 8);
  const dm = new THREE.Mesh(dome, new THREE.MeshStandardMaterial({ color: PAL.green, metalness: 0.5, roughness: 0.3 }));
  dm.position.set(0, 1.25, -1.2);
  g.add(dm);
  return g;
}

// ---------- Haube ----------
function canopy() {
  const rings = [
    { z: -4.5, pts: [[0.4, 0.6], [0.6, 0.35], [0.5, 0.0], [0.2, -0.1], [0, 0.0]] },
    { z: -3.0, pts: [[0.5, 0.75], [0.7, 0.4], [0.55, -0.02], [0.15, -0.12], [0, 0.02]] },
    { z: -1.8, pts: [[0.3, 0.5], [0.4, 0.25], [0.25, -0.02], [0.05, -0.05], [0, 0.0]] },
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
  mesh.position.y = 0.65;
  return mesh;
}

// ---------- Oberflächen-Textur ----------
function makeHullTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = PAL.hull;
  ctx.fillRect(0, 0, 512, 256);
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
  ctx.fillStyle = PAL.greenDark;
  ctx.fillRect(160, 45, 40, 14);
  ctx.fillRect(310, 175, 50, 12);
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
export function buildBeest() {
  const g = new THREE.Group();
  g.name = 'BeestFighter';

  const hullMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xffffff,
    metalness: 0.4,
    roughness: 0.45,
  });
  const hull = new THREE.Mesh(hullGeometry(), hullMat);
  g.add(hull);

  const wingMat = new THREE.MeshStandardMaterial({
    map: hullTex(),
    color: 0xe8f0e0,
    metalness: 0.35,
    roughness: 0.5,
  });
  const wingL = new THREE.Mesh(wingGeometry(1), wingMat);
  const wingR = new THREE.Mesh(wingGeometry(-1), wingMat);
  g.add(wingL, wingR);

  // Drohnen-Bays (4 Stück)
  g.add(droneBay(1, -1.5), droneBay(-1, -1.5), droneBay(1, 1.5), droneBay(-1, 1.5));

  // Quad-Thrusters
  g.add(thrusterArray());

  // Sensor-Array
  g.add(sensorArray());

  // Haube
  g.add(canopy());

  // Fahrwerk
  for (const [x, z] of [[1.4, -2.5], [-1.4, -2.5], [0, 3.8]]) {
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.7, 6),
      new THREE.MeshStandardMaterial({ color: PAL.darker })
    );
    strut.position.set(x, -0.7, z);
    g.add(strut);
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.09, 12),
      new THREE.MeshStandardMaterial({ color: PAL.dark })
    );
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, -1.05, z);
    g.add(wheel);
  }

  g.userData.radius = 8.2;
  g.userData.length = LEN;
  g.userData.wingspan = SPAN;

  return g;
}

export const BEEST_LENGTH = LEN;
export const BEEST_SPAN = SPAN;
