// Hangarhalle der Träger nach der Vorlage templates/Jet_Starting.mp4: breite, hohe Halle mit grauen
// Plattenwänden, Stützpfeilern, großen Seitentoren und Galerie, gelbem Portalkran unter einer Decke aus
// Fachwerkträgern mit vielen kleinen Deckenlichtern, Boden aus Stahlplatten mit Gitterrinnen und gelben Linien,
// einer Reihe abgestellter Jäger auf Fahrwerken und dem Ausgang mit Kraftfeld (schmaler als die Halle).
// Koordinaten in lokalen Einheiten des Trägers (vor der Skalierung, Bug −Z, oben +Y).

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CONFIG } from '../config.js';
import { rng } from '../models.js';
import { buildPlayerShip, GEAR_HEIGHT } from './fighter.js';

// Halle: Boden y0, Decke y1, Stirnwand mit Ausgang bei z0, Rückwand bei z1
export const HALL = { x: 56, y0: -24, y1: 6, z0: -262, z1: -70 };
// Ausgang in der Stirnwand (der Bugring des Trägers liegt davor bei z = −268)
export const DOOR = { x: 44, y1: 2, zFront: -268 };

// ---------- Texturen ----------
function canvasTex(w, h, draw, srgb = true) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  draw(el.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Wandplatten: große, leicht unterschiedlich graue Tafeln mit dunklen Fugen, Nieten und Lüftungsschlitzen
const _tex = {};
function wallTexture() {
  if (_tex.wall) return _tex.wall;
  const r = rng(41);
  _tex.wall = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#7d858e';
    c.fillRect(0, 0, w, h);
    const cols = 4, rows = 4, pw = w / cols, ph = h / rows;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const v = 92 + Math.floor(r() * 24);
        c.fillStyle = `rgb(${v},${v + 6},${v + 13})`;
        c.fillRect(i * pw + 3, j * ph + 3, pw - 6, ph - 6);
        // Kante oben hell, unten dunkel (Plattenrelief)
        c.fillStyle = 'rgba(255,255,255,0.18)';
        c.fillRect(i * pw + 3, j * ph + 3, pw - 6, 3);
        c.fillStyle = 'rgba(0,0,0,0.25)';
        c.fillRect(i * pw + 3, j * ph + ph - 6, pw - 6, 3);
        c.fillStyle = 'rgba(40,44,50,0.8)';
        for (const [x, y] of [[8, 8], [pw - 12, 8], [8, ph - 12], [pw - 12, ph - 12]]) c.fillRect(i * pw + x, j * ph + y, 4, 4);
        if (r() < 0.3) {
          // Lüftungsgitter
          c.fillStyle = 'rgba(30,34,40,0.75)';
          for (let k = 0; k < 6; k++) c.fillRect(i * pw + pw * 0.25, j * ph + ph * 0.35 + k * 7, pw * 0.5, 3);
        }
        if (r() < 0.35) {
          // Waagerechte Sicke
          c.fillStyle = 'rgba(0,0,0,0.18)';
          c.fillRect(i * pw + 10, j * ph + ph * 0.5, pw - 20, 4);
        }
      }
    }
    c.fillStyle = '#3c4249';
    for (let i = 0; i <= cols; i++) c.fillRect(i * pw - 3, 0, 6, h);
    for (let j = 0; j <= rows; j++) c.fillRect(0, j * ph - 3, w, 6);
  });
  return _tex.wall;
}

// Boden: dunkelgraue Stahlplatten mit feinem Riffelmuster und Fugen
function floorTexture() {
  if (_tex.floor) return _tex.floor;
  const r = rng(7);
  _tex.floor = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#4c535b';
    c.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const v = 84 + Math.floor(r() * 18);
        c.fillStyle = `rgb(${v},${v + 5},${v + 11})`;
        c.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
        // Riffelblech
        c.fillStyle = 'rgba(255,255,255,0.05)';
        for (let y = 6; y < s - 6; y += 10) for (let x = 6 + ((y / 10) % 2) * 5; x < s - 6; x += 10) c.fillRect(i * s + x, j * s + y, 5, 2);
        c.fillStyle = 'rgba(0,0,0,0.25)';
        c.fillRect(i * s + 2, j * s + s - 5, s - 4, 3);
      }
    }
    // Verschleißspuren
    for (let k = 0; k < 90; k++) {
      c.fillStyle = `rgba(20,22,26,${0.05 + r() * 0.1})`;
      c.fillRect(r() * w, r() * h, 20 + r() * 60, 2 + r() * 3);
    }
  });
  return _tex.floor;
}

// Gitterrinne: dunkle Querschlitze in einem Stahlrahmen
function grateTexture() {
  if (_tex.grate) return _tex.grate;
  _tex.grate = canvasTex(64, 256, (c, w, h) => {
    c.fillStyle = '#5d646c';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#16191d';
    for (let y = 3; y < h; y += 8) c.fillRect(6, y, w - 12, 4);
    c.fillStyle = 'rgba(255,255,255,0.12)';
    for (let y = 7; y < h; y += 8) c.fillRect(6, y, w - 12, 1);
  });
  return _tex.grate;
}

// Warnstreifen gelb/schwarz (Torkanten)
function hazardTexture() {
  if (_tex.hazard) return _tex.hazard;
  _tex.hazard = canvasTex(128, 32, (c, w, h) => {
    c.fillStyle = '#e2a91c';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d1d1f';
    for (let x = -h; x < w + h; x += 32) {
      c.beginPath();
      c.moveTo(x, h);
      c.lineTo(x + 16, h);
      c.lineTo(x + 16 + h, 0);
      c.lineTo(x + h, 0);
      c.closePath();
      c.fill();
    }
  });
  return _tex.hazard;
}

// ---------- Kraftfeld am Ausgang ----------
// Blau schimmernde Wand aus feinen Sechseckzellen mit wandernden Wellen. level 1 = aktiv, 0 = abgeschaltet;
// flicker bringt beim Ab- und Einschalten unruhiges Aufblitzen.
function forceFieldMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, level: { value: 1 }, flicker: { value: 0 }, size: { value: new THREE.Vector2(88, 26) } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float time, level, flicker;
      uniform vec2 size;
      varying vec2 vUv;
      float hexEdge(vec2 p) {
        p = abs(fract(p * vec2(1.0, 0.57735) + vec2(0.0, 0.5)) - 0.5);
        vec2 q = p * vec2(1.0, 1.0);
        float d = max(q.x * 0.866 + q.y * 0.5, q.y);
        return smoothstep(0.42, 0.5, d);
      }
      void main() {
        vec2 p = vUv * size;
        float cells = hexEdge(p * 0.55) * 0.55;
        // Wellen, die von der Mitte aus über das Feld laufen
        float r = length((vUv - 0.5) * size);
        float wave = 0.5 + 0.5 * sin(r * 0.45 - time * 3.0);
        float scan = smoothstep(0.96, 1.0, sin(vUv.y * 40.0 - time * 6.0)) * 0.25;
        // Ränder leuchten stärker (Feldprojektoren in der Torlaibung)
        float edge = pow(max(abs(vUv.x - 0.5) * 2.0, abs(vUv.y - 0.5) * 2.0), 6.0);
        float a = 0.03 + cells * (0.09 + 0.14 * wave) + scan * 0.4 + edge * 0.3;
        float l = level * (1.0 - flicker * step(0.5, fract(sin(floor(time * 30.0)) * 43758.5)));
        vec3 col = mix(vec3(0.25, 0.6, 1.0), vec3(0.75, 0.95, 1.0), cells * wave + edge * 0.5);
        gl_FragColor = vec4(col * a * l, 1.0);
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

// Die Sonne (Richtungslicht ohne Schatten) schiene sonst durch den Rumpf auf Boden und Wände der Halle:
// für Hallenmaterialien wird ihr direkter Anteil im Shader ausgeblendet.
function noSun(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <lights_fragment_begin>',
      THREE.ShaderChunk.lights_fragment_begin.replace(
        'getDirectionalLightInfo( directionalLight, directLight );',
        'getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= 0.0;',
      ),
    );
  };
  mat.customProgramCacheKey = () => 'hangarNoSun';
  return mat;
}

// ---------- Aufbau ----------
export function buildHangar() {
  const g = new THREE.Group();
  g.name = 'hangar';
  const { x: HX, y0, y1, z0, z1 } = HALL;

  const wall = new THREE.MeshStandardMaterial({ color: 0xc4cad1, map: wallTexture(), metalness: 0.5, roughness: 0.55 });
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xd0d5da, map: floorTexture(), metalness: 0.55, roughness: 0.55 });
  const grate = new THREE.MeshStandardMaterial({ color: 0xffffff, map: grateTexture(), metalness: 0.6, roughness: 0.5 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x59616b, metalness: 0.7, roughness: 0.4 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: 0x343a42, metalness: 0.7, roughness: 0.45 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xd9a020, emissive: 0x2a1c00, metalness: 0.35, roughness: 0.45 });
  const lineMat = new THREE.MeshStandardMaterial({ color: 0xe8b02a, emissive: 0x3a2800, metalness: 0.1, roughness: 0.6 });
  const hazard = new THREE.MeshStandardMaterial({ color: 0xffffff, map: hazardTexture(), metalness: 0.2, roughness: 0.6 });
  const lamp = new THREE.MeshBasicMaterial({ color: 0xf6f9ff });
  const guide = new THREE.MeshBasicMaterial({ color: 0x8fd8ff });
  const windowMat = new THREE.MeshBasicMaterial({ color: 0x9fc4e0 });
  const emitter = new THREE.MeshBasicMaterial({ color: 0x9fe2ff });

  const buckets = new Map();
  const put = (mat, geo) => {
    if (!buckets.has(mat)) buckets.set(mat, []);
    const ng = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(ng.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ng.deleteAttribute(k);
    buckets.get(mat).push(ng);
  };
  // Quader von a nach b; UVs nach Weltmaß (unit Einheiten je Texturwiederholung)
  const box = (mat, a, b, unit = 0) => {
    const w = b[0] - a[0], h = b[1] - a[1], d = b[2] - a[2];
    const geo = new THREE.BoxGeometry(w, h, d);
    if (unit) {
      const uv = geo.attributes.uv;
      const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
        const i = f * 4 + k;
        uv.setXY(i, (uv.getX(i) * dims[f][0]) / unit, (uv.getY(i) * dims[f][1]) / unit);
      }
    }
    geo.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    put(mat, geo);
  };

  // ----- Hülle der Halle -----
  box(floorMat, [-HX, y0 - 1, z0], [HX, y0, z1], 24);
  box(wall, [-HX, y1, z0], [HX, y1 + 1, z1], 20);
  for (const s of [-1, 1]) box(wall, [s > 0 ? HX : -HX - 1, y0, z0], [s > 0 ? HX + 1 : -HX, y1, z1], 15);
  box(wall, [-HX, y0, z1], [HX, y1, z1 + 1], 15);
  // Stirnwand innen neben und über dem Ausgang
  for (const s of [-1, 1]) box(wall, [s > 0 ? DOOR.x : -HX, y0, z0 - 1], [s > 0 ? HX : -DOOR.x, y1, z0], 15);
  box(wall, [-DOOR.x, DOOR.y1, z0 - 1], [DOOR.x, y1, z0], 15);
  // Torlaibung (Tunnel durch die Stirnwand bis zum Bugring) mit schwerem Rahmen
  for (const s of [-1, 1]) {
    box(darkSteel, [s > 0 ? DOOR.x : -DOOR.x - 1.5, y0, DOOR.zFront], [s > 0 ? DOOR.x + 1.5 : -DOOR.x, DOOR.y1, z0]);
    box(steel, [s > 0 ? DOOR.x - 0.6 : -DOOR.x - 2.6, y0, z0 - 0.4], [s > 0 ? DOOR.x + 2.6 : -DOOR.x + 0.6, DOOR.y1 + 2, z0 + 1.2]);
    box(hazard, [s > 0 ? DOOR.x - 0.62 : -DOOR.x - 2.62, y0, z0 + 1.2], [s > 0 ? DOOR.x + 2.62 : -DOOR.x + 0.62, y0 + 3, z0 + 1.3], 3);
    // Feldprojektoren: leuchtende Leisten in der Laibung
    box(emitter, [s > 0 ? DOOR.x - 0.1 : -DOOR.x, y0 + 0.5, -266.5], [s > 0 ? DOOR.x : -DOOR.x + 0.1, DOOR.y1 - 0.5, -265.5]);
  }
  box(darkSteel, [-DOOR.x - 1.5, DOOR.y1, DOOR.zFront], [DOOR.x + 1.5, DOOR.y1 + 1.5, z0]);
  box(steel, [-DOOR.x - 2.6, DOOR.y1, z0 - 0.4], [DOOR.x + 2.6, DOOR.y1 + 2, z0 + 1.2]);
  box(emitter, [-DOOR.x, DOOR.y1 - 0.1, -266.5], [DOOR.x, DOOR.y1, -265.5]);
  box(floorMat, [-DOOR.x, y0 - 1, DOOR.zFront - 0.5], [DOOR.x, y0, z0], 24);
  // Lichtkante am Boden des Ausgangs (in der Vorlage ein heller Streifen an der Schwelle)
  box(guide, [-DOOR.x, y0, -266.9], [DOOR.x, y0 + 0.08, -266.5]);

  // ----- Boden: Rollbahnen mit Gitterrinnen, gelbe Linien, Leitlichter -----
  const laneZ0 = z0 - 4, laneZ1 = -100;
  for (const x of [0, -12, 12, -24, 24]) {
    box(grate, [x - 1.3, y0, laneZ0], [x + 1.3, y0 + 0.06, laneZ1], 2.6);
  }
  // Breite Gitterrinnen am Rand der Hauptbahn wie in der Vorlage
  for (const s of [-1, 1]) box(grate, [s * 6.6 - 1.6, y0, laneZ0], [s * 6.6 + 1.6, y0 + 0.06, laneZ1], 3.2);
  // Gelbe Begrenzungslinien der Rollbahnen
  for (const x of [-30, -18, -9, 9, 18, 30]) box(lineMat, [x - 0.22, y0, laneZ0], [x + 0.22, y0 + 0.07, laneZ1]);
  // Gestrichelte Mittellinien zwischen den Bahnen
  for (const x of [-6, 6]) {
    for (let z = laneZ0 + 2; z < laneZ1; z += 9) box(lineMat, [x * 3.5 - 0.16, y0, z], [x * 3.5 + 0.16, y0 + 0.07, z + 4.5]);
  }
  // Leitlichter der Hauptbahn
  for (let z = laneZ0; z <= laneZ1; z += 8) box(guide, [-0.35, y0 + 0.06, z - 1.2], [0.35, y0 + 0.12, z + 1.2]);
  // Querlinie (Haltelinie) vor dem Ausgang
  box(lineMat, [-DOOR.x + 2, y0, z0 + 5], [DOOR.x - 2, y0 + 0.07, z0 + 5.6]);

  // ----- Abstellplätze: Rechtecke in gelb -----
  const parked = [];
  for (const x of [-48, -37, 37, 48]) for (const z of [-240, -205, -170, -135, -100]) parked.push([x, z]);
  for (const [x, z] of parked) {
    const hw = 5, hl = 6.5;
    box(lineMat, [x - hw, y0, z - hl], [x + hw, y0 + 0.07, z - hl + 0.35]);
    box(lineMat, [x - hw, y0, z + hl - 0.35], [x + hw, y0 + 0.07, z + hl]);
    box(lineMat, [x - hw, y0, z - hl], [x - hw + 0.35, y0 + 0.07, z + hl]);
    box(lineMat, [x + hw - 0.35, y0, z - hl], [x + hw, y0 + 0.07, z + hl]);
  }

  // ----- Seitenwände: Stützpfeiler, Tore, Galerie -----
  const bay = 18;
  for (const s of [-1, 1]) {
    const xw = s * HX;
    for (let z = z0 + 6; z <= z1 - 4; z += bay) {
      // I-Profil-Pfeiler mit Fuß und Kopfstrebe
      box(darkSteel, [Math.min(xw, xw - s * 3.2), y0, z - 0.35], [Math.max(xw, xw - s * 3.2), y1, z + 0.35]);
      box(steel, [Math.min(xw, xw - s * 3.2), y0, z - 1.4], [Math.max(xw, xw - s * 3.2), y1, z - 0.9]);
      box(steel, [Math.min(xw, xw - s * 3.2), y0, z + 0.9], [Math.max(xw, xw - s * 3.2), y1, z + 1.4]);
      box(darkSteel, [Math.min(xw, xw - s * 4), y0, z - 1.8], [Math.max(xw, xw - s * 4), y0 + 1.2, z + 1.8]);
    }
    // Große Seitentore (jedes zweite Feld) mit Rahmen und Warnstreifen
    for (let z = z0 + 6 + bay / 2; z < z1 - bay / 2; z += bay * 2) {
      const xi = xw - s * 0.5;
      box(darkSteel, [Math.min(xi, xi - s * 0.6), y0, z - 6], [Math.max(xi, xi - s * 0.6), y0 + 14, z + 6]);
      box(wall, [Math.min(xi - s * 0.6, xi - s * 0.9), y0, z - 5.2], [Math.max(xi - s * 0.6, xi - s * 0.9), y0 + 13.2, z + 5.2], 6);
      box(steel, [Math.min(xi - s * 0.9, xi - s * 1.1), y0, z - 0.15], [Math.max(xi - s * 0.9, xi - s * 1.1), y0 + 13.2, z + 0.15]);
      box(hazard, [Math.min(xi - s * 0.9, xi - s * 1.2), y0, z - 5.2], [Math.max(xi - s * 0.9, xi - s * 1.2), y0 + 1.2, z + 5.2], 2.4);
      box(lamp, [Math.min(xi - s * 0.6, xi - s * 1.0), y0 + 14.4, z - 0.8], [Math.max(xi - s * 0.6, xi - s * 1.0), y0 + 15, z + 0.8]);
    }
    // Galerie mit Geländer auf halber Höhe
    const gy = y0 + 17;
    const xi = xw - s * 4.5;
    box(darkSteel, [Math.min(xw, xi), gy - 0.6, z0 + 2], [Math.max(xw, xi), gy, z1 - 2]);
    box(steel, [Math.min(xi, xi + s * 0.2), gy + 2.1, z0 + 2], [Math.max(xi, xi + s * 0.2), gy + 2.35, z1 - 2]);
    box(steel, [Math.min(xi, xi + s * 0.2), gy + 1.1, z0 + 2], [Math.max(xi, xi + s * 0.2), gy + 1.25, z1 - 2]);
    for (let z = z0 + 3; z < z1 - 2; z += 3) box(steel, [Math.min(xi, xi + s * 0.2), gy, z], [Math.max(xi, xi + s * 0.2), gy + 2.35, z + 0.2]);
    // Fensterband der Leitstände über der Galerie
    for (let z = z0 + 24; z < z1 - 10; z += 36) box(windowMat, [Math.min(xw, xw - s * 0.3), gy + 3.5, z - 5], [Math.max(xw, xw - s * 0.3), gy + 5.5, z + 5]);
  }

  // ----- Rückwand: großes Schott mit Warnstreifen und Leitstand -----
  box(darkSteel, [-26, y0, z1 - 0.6], [26, y0 + 20, z1]);
  box(wall, [-24, y0, z1 - 1], [-0.2, y0 + 18, z1 - 0.6], 6);
  box(wall, [0.2, y0, z1 - 1], [24, y0 + 18, z1 - 0.6], 6);
  box(hazard, [-24, y0 + 18, z1 - 1.05], [24, y0 + 19.2, z1 - 0.6], 2.4);
  box(windowMat, [-16, y0 + 22, z1 - 0.4], [16, y0 + 25, z1 - 0.1]);

  // ----- Decke: Fachwerkträger, Längsträger, Lichtraster -----
  for (let z = z0 + 6; z <= z1 - 4; z += bay) {
    box(darkSteel, [-HX, y1 - 1.8, z - 0.7], [HX, y1, z + 0.7]);
    box(steel, [-HX, y1 - 2.4, z - 0.9], [HX, y1 - 1.8, z + 0.9]);
  }
  for (const x of [-30, 0, 30]) box(darkSteel, [x - 0.8, y1 - 1.6, z0], [x + 0.8, y1, z1]);
  for (const x of [-46, -38, -22, -14, -6, 6, 14, 22, 38, 46]) {
    for (let z = z0 + 10; z < z1 - 4; z += 9) box(lamp, [x - 1.3, y1 - 0.35, z - 0.45], [x + 1.3, y1 - 0.05, z + 0.45]);
  }

  // ----- Gelber Portalkran (Laufschienen an den Wänden, Brückenträger quer durch die Halle) -----
  for (const s of [-1, 1]) box(darkSteel, [s > 0 ? HX - 3 : -HX, y1 - 4.4, z0 + 2], [s > 0 ? HX : -HX + 3, y1 - 3.6, z1 - 2]);
  for (const zc of [-215, -128]) {
    box(yellow, [-HX + 0.5, y1 - 6.2, zc - 1.4], [HX - 0.5, y1 - 4.4, zc + 1.4]);
    box(yellow, [-HX + 0.5, y1 - 6.6, zc - 1.6], [HX - 0.5, y1 - 6.2, zc + 1.6]);
    for (const s of [-1, 1]) box(yellow, [s > 0 ? HX - 3.5 : -HX + 0.5, y1 - 5.6, zc - 3.5], [s > 0 ? HX - 0.5 : -HX + 3.5, y1 - 3.6, zc + 3.5]);
    // Laufkatze mit Seilen
    const tx = zc === -215 ? -18 : 22;
    box(yellow, [tx - 2.5, y1 - 7.8, zc - 2], [tx + 2.5, y1 - 6.6, zc + 2]);
    box(darkSteel, [tx - 0.08, y1 - 14, zc - 0.5], [tx + 0.08, y1 - 7.8, zc - 0.34]);
    box(darkSteel, [tx - 0.08, y1 - 14, zc + 0.34], [tx + 0.08, y1 - 7.8, zc + 0.5]);
    box(darkSteel, [tx - 1, y1 - 14.6, zc - 0.8], [tx + 1, y1 - 14, zc + 0.8]);
  }

  // ----- Kisten und Gerät am Rand (wie die gelbe Kiste am Ausgang der Vorlage) -----
  for (const [x, z, w, d, h] of [[52, -252, 2.4, 2.4, 1.8], [50.5, -252.5, 1.6, 1.6, 1.2], [-52, -112, 2.6, 2.2, 1.6], [53, -150, 1.8, 4, 1.4], [-53, -188, 2, 2, 2.2]]) {
    box(yellow, [x - w / 2, y0, z - d / 2], [x + w / 2, y0 + h, z + d / 2]);
    box(darkSteel, [x - w / 2 - 0.05, y0 + h * 0.45, z - d / 2 - 0.05], [x + w / 2 + 0.05, y0 + h * 0.55, z + d / 2 + 0.05]);
  }

  for (const [mat, geos] of buckets) {
    if (mat.isMeshStandardMaterial) noSun(mat);
    g.add(new THREE.Mesh(mergeGeometries(geos, false), mat));
  }

  // ----- Abgestellte Jäger (Instanzen: wenige Zeichenaufrufe) -----
  const sc = 1 / CONFIG.scale.carrier;
  const gy = y0 + GEAR_HEIGHT * sc;
  const tpl = buildPlayerShip('wing');
  tpl.userData.setFoil(0);
  tpl.userData.setGear(1);
  tpl.updateMatrixWorld(true);
  const parts = [];
  tpl.traverse((o) => {
    if (!o.isMesh) return;
    let vis = true;
    for (let p = o; p; p = p.parent) if (!p.visible) vis = false;
    if (vis) parts.push(o);
  });
  const slot = new THREE.Matrix4();
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const r = rng(19);
  for (const o of parts) {
    if (o.material.isMeshStandardMaterial) noSun(o.material);
    const im = new THREE.InstancedMesh(o.geometry, o.material, parked.length);
    parked.forEach(([x, z], i) => {
      // leicht unterschiedliche Ausrichtung, Nase zum Ausgang (−Z)
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (r() - 0.5) * 0.06);
      slot.compose(new THREE.Vector3(x, gy, z), q, new THREE.Vector3(sc, sc, sc));
      im.setMatrixAt(i, m.multiplyMatrices(slot, o.matrixWorld));
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    g.add(im);
  }

  // ----- Kraftfeld -----
  const ffMat = forceFieldMaterial();
  const ff = new THREE.Mesh(new THREE.PlaneGeometry(DOOR.x * 2, DOOR.y1 - y0), ffMat);
  ff.position.set(0, (DOOR.y1 + y0) / 2, -266);
  ff.renderOrder = 5;
  g.add(ff);
  const emitterBase = emitter.color.clone();

  // Hallenlicht
  const light = new THREE.PointLight(0xdfeaff, 1.7, 320, 0.7);
  light.position.set(0, y1 - 3, -170);
  g.add(light);

  g.userData = {
    parkedCount: parked.length,
    floorY: y0,
    forceField: {
      mesh: ff,
      // Zustand setzen: level 0 … 1, flicker 0 … 1, t = Zeit
      set(level, flicker, t) {
        ffMat.uniforms.level.value = level;
        ffMat.uniforms.flicker.value = flicker;
        ffMat.uniforms.time.value = t;
        ff.visible = level > 0.01;
        emitter.color.copy(emitterBase).multiplyScalar(0.25 + 0.75 * level);
      },
    },
  };
  return g;
}

