// Startbereich der Träger nach templates/Jet_Starting_2.mp4 und templates/Carrier.jpg.
// Eine große, helle Halle mit vielen geparkten Jägern liegt quer im Rumpf (Flugrichtung +X), dahinter folgt
// ein langer achteckiger Korridor mit Spanten, der in die mittlere Startbucht an der Steuerbordflanke mündet.
// Am Ausgang liegt das Blitz-Kraftfeld. Koordinaten in lokalen Einheiten des Trägers (Bug −Z, oben +Y).

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CONFIG } from '../config.js';
import { rng } from '../models.js';
import { buildPlayerShip, GEAR_HEIGHT } from './fighter.js';

// Hüllquader von Halle und Korridor (Rumpfaussparung, inHangar-Box, Hallenboden y0).
// Die Halle (x0…xHall) ist höher als der Korridor (xHall…x1); beide liegen in einer Linie entlang +X.
// Der Korridor deckt sich mit der mittleren Steuerbord-Startbucht (Mitte z = −50, y = −4, Breite 68 wie die Buchten der Vorlage).
export const HALL = { x0: -52, x1: 100, y0: -20, y1: 18, z0: -92, z1: -8 };
export const HALL_MAIN = { x0: HALL.x0, x1: 22, y0: HALL.y0, y1: HALL.y1, z0: HALL.z0, z1: HALL.z1 };
export const CORRIDOR = { x0: 22, x1: HALL.x1, y0: HALL.y0, y1: 12, z0: -84, z1: -16 };
export const DOOR = { x: 74, y0: CORRIDOR.y0, y1: CORRIDOR.y1, z0: CORRIDOR.z0, z1: CORRIDOR.z1 };

// ---------- Texturen ----------
function canvasTex(w, h, draw, srgb = true) {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  draw(el.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const _tex = {};
// Wandplatten: viele kleine Tafeln mit dunklen Fugen, hellen Kanten, Innenschatten (Fake-Ambient-Occlusion),
// Nieten, Rillen, Rohren, Kabelsträngen und Lüftungsschlitzen; metallisch blaugrau
function wallTexture() {
  if (_tex.wall) return _tex.wall;
  const r = rng(41);
  _tex.wall = canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = '#6a737f';
    c.fillRect(0, 0, w, h);
    const cols = 6, rows = 6, pw = w / cols, ph = h / rows;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * pw, y = j * ph;
        const v = 88 + Math.floor(r() * 30);
        c.fillStyle = `rgb(${v},${v + 7},${v + 16})`;
        c.fillRect(x + 2, y + 2, pw - 4, ph - 4);
        // Innenschatten: Ränder dunkler, Mitte heller
        let gr = c.createLinearGradient(0, y, 0, y + ph);
        gr.addColorStop(0, 'rgba(0,0,0,0.30)'); gr.addColorStop(0.2, 'rgba(0,0,0,0)'); gr.addColorStop(0.8, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.38)');
        c.fillStyle = gr; c.fillRect(x + 2, y + 2, pw - 4, ph - 4);
        gr = c.createLinearGradient(x, 0, x + pw, 0);
        gr.addColorStop(0, 'rgba(0,0,0,0.28)'); gr.addColorStop(0.15, 'rgba(0,0,0,0)'); gr.addColorStop(0.85, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.28)');
        c.fillStyle = gr; c.fillRect(x + 2, y + 2, pw - 4, ph - 4);
        c.fillStyle = 'rgba(190,210,235,0.22)';
        c.fillRect(x + 3, y + 3, pw - 6, 1.5);
        c.fillRect(x + 3, y + 3, 1.5, ph - 6);
        // Nieten
        c.fillStyle = 'rgba(25,30,38,0.85)';
        for (let k = 0; k < 4; k++) for (const ox of [6, pw - 9]) c.fillRect(x + ox, y + 6 + k * (ph - 14) / 3, 3, 3);
        const t = r();
        if (t < 0.2) {
          c.fillStyle = 'rgba(14,18,24,0.85)';
          for (let k = 0; k < 7; k++) c.fillRect(x + pw * 0.2, y + ph * 0.3 + k * 6, pw * 0.6, 3);
        } else if (t < 0.4) {
          for (let k = 0; k < 2; k++) {
            const yy = y + ph * (0.3 + k * 0.28);
            c.fillStyle = 'rgba(20,24,30,0.9)'; c.fillRect(x + 2, yy, pw - 4, 7);
            c.fillStyle = 'rgba(150,170,195,0.55)'; c.fillRect(x + 2, yy + 1, pw - 4, 2);
          }
        } else if (t < 0.55) {
          c.strokeStyle = 'rgba(12,14,18,0.9)'; c.lineWidth = 3;
          for (let k = 0; k < 3; k++) {
            c.beginPath(); c.moveTo(x + 2, y + ph * (0.25 + k * 0.08));
            c.bezierCurveTo(x + pw * 0.3, y + ph * (0.5 + k * 0.1), x + pw * 0.7, y + ph * (0.1 + k * 0.1), x + pw - 2, y + ph * (0.4 + k * 0.08));
            c.stroke();
          }
        } else if (t < 0.7) {
          c.fillStyle = 'rgba(0,0,0,0.3)';
          for (let k = 0; k < 4; k++) c.fillRect(x + 8, y + ph * 0.2 + k * 10, pw - 16, 2);
          c.fillStyle = 'rgba(190,210,235,0.12)';
          for (let k = 0; k < 4; k++) c.fillRect(x + 8, y + ph * 0.2 + k * 10 + 2, pw - 16, 1);
        } else if (t < 0.75) {
          c.fillStyle = 'rgba(200,225,255,0.65)'; c.fillRect(x + pw * 0.25, y + ph * 0.5, pw * 0.4, 3);
          c.fillStyle = 'rgba(190,120,20,0.9)'; c.fillRect(x + pw * 0.65, y + ph * 0.5, 6, 3);
        }
      }
    }
    c.fillStyle = '#242a32';
    for (let i = 0; i <= cols; i++) c.fillRect(i * pw - 2, 0, 4, h);
    for (let j = 0; j <= rows; j++) c.fillRect(0, j * ph - 2, w, 4);
    for (let k = 0; k < 120; k++) { c.fillStyle = `rgba(10,12,16,${0.04 + r() * 0.08})`; c.fillRect(r() * w, r() * h, 10 + r() * 60, 2 + r() * 4); }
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

// ---------- Blitz-Kraftfeld am Ausgang ----------
// Hellblaues, knisterndes Feld: verzweigte Blitzadern (verzerrtes Rauschen), die über die Fläche wandern, mit
// hellem Rand. level 1 = aktiv, 0 = abgeschaltet; flicker bringt beim Ab- und Einschalten unruhiges Aufblitzen.
export function forceFieldMaterial() {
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
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float a = 0.5, s = 0.0;
        for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(7.1, 3.7); a *= 0.5; }
        return s;
      }
      // Eine Blitzschicht: dünne helle Linie dort, wo das (stark verzerrte) Rauschen 0,5 kreuzt
      float bolt(vec2 p, float t, float seed) {
        vec2 q = p + vec2(seed * 13.1, seed * 7.3);
        q += 1.3 * vec2(fbm(q * 0.6 + t * 0.25), fbm(q * 0.6 - t * 0.2 + 5.2));
        float d = abs(fbm(q + vec2(0.0, t * 0.4)) - 0.5);
        float core = smoothstep(0.009, 0.0, d);
        float glow = 0.0025 / (d + 0.0025) * smoothstep(0.08, 0.0, d);
        return core * 1.4 + glow * 0.7;
      }
      void main() {
        vec2 p = vUv * size * 0.11;
        // zuckende Zeitschritte: die Adern springen mehrmals pro Sekunde
        float t = time * 0.7 + 0.5 * floor(time * 7.0);
        float b = bolt(p, t, 0.0) + bolt(p * 1.6, t * 1.2, 1.0) * 0.7 + bolt(p * 0.7, -t, 2.0) * 0.6;
        float edge = pow(clamp(max(abs(vUv.x - 0.5) * 2.0, abs(vUv.y - 0.5) * 2.0), 0.0, 1.0), 6.0);
        float rim = smoothstep(0.82, 1.0, max(abs(vUv.x - 0.5) * 2.0, abs(vUv.y - 0.5) * 2.0));
        float cloud = fbm(p * 0.8 + vec2(t * 0.2, -t * 0.15));
        float fill = 0.05 + 0.13 * cloud * cloud;
        float flash = 0.75 + 0.25 * step(0.5, fract(sin(floor(time * 14.0)) * 43758.5));
        float a = fill + b * 0.6 * flash + edge * 0.5 + rim * 0.2;
        float l = level * (1.0 - flicker * step(0.5, fract(sin(floor(time * 30.0)) * 43758.5)));
        vec3 col = mix(vec3(0.12, 0.42, 0.95), vec3(0.85, 0.95, 1.0), clamp(b * 0.5 + edge * 0.7, 0.0, 1.0));
        gl_FragColor = vec4(min(col * a, vec3(0.95)) * l, 1.0);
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
  const { x0, y0, y1, z0, z1 } = HALL;
  const xH = HALL_MAIN.x1;
  const C = CORRIDOR;
  const zc = (z0 + z1) / 2;
  const yc = (C.y0 + C.y1) / 2;
  const hz = (C.z1 - C.z0) / 2;
  const hy = (C.y1 - C.y0) / 2;
  const cham = 0.38;
  const czC = hz * cham; // Abschrägung des Korridor-Achtecks (wie die Buchten der Vorlage)
  const cyC = hy * cham;
  const xIn = x0 + 1.2;
  const xOut = DOOR.x + 6;

  // Unbeleuchtet und beidseitig: von innen sind die Rückseiten der Kästen sonst unsichtbar
  // (schwarzes Loch), Punktlichter haben die Halle je nach GPU weiß oder schwarz gemacht.
  // Die Werte sind linear und bleiben unter der Bloom-Schwelle.
  const basic = (r, gg, b, map) => {
    const m = new THREE.MeshBasicMaterial({ map: map || null, side: THREE.DoubleSide });
    m.color.setRGB(r, gg, b);
    return m;
  };
  const wall = basic(0.52, 0.57, 0.68, wallTexture());
  const floorMat = basic(0.33, 0.36, 0.43, floorTexture());
  const grate = basic(0.5, 0.52, 0.56, grateTexture());
  const steel = basic(0.24, 0.26, 0.31);
  const darkSteel = basic(0.1, 0.11, 0.135);
  const midSteel = basic(0.2, 0.22, 0.27);
  const yellow = basic(0.55, 0.32, 0.05);
  const frameMat = basic(0.3, 0.33, 0.42, wallTexture());
  const lineMat = basic(0.72, 0.44, 0.07);
  const hazard = basic(1.05, 1.05, 1.05, hazardTexture());
  const lamp = basic(1.15, 1.2, 1.3);
  const lampBlue = basic(0.7, 0.9, 1.25);
  const guide = basic(0.14, 0.45, 0.62);
  const emitter = basic(0.28, 0.7, 0.9);
  const white = basic(0.55, 0.6, 0.66);

  const buckets = new Map();
  const put = (mat, geo) => {
    if (!buckets.has(mat)) buckets.set(mat, []);
    const ng = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(ng.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ng.deleteAttribute(k);
    buckets.get(mat).push(ng);
  };
  // Kasten w×h×d; mit unit werden die UVs auf Weltmaß (eine Textur je unit Einheiten) gerechnet
  const boxGeo = (w, h, d, unit = 0) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    if (unit) {
      const uv = geo.attributes.uv;
      const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
        const i = f * 4 + k;
        uv.setXY(i, (uv.getX(i) * dims[f][0]) / unit, (uv.getY(i) * dims[f][1]) / unit);
      }
    }
    return geo;
  };
  const box = (mat, a, b, unit = 0) => {
    const geo = boxGeo(b[0] - a[0], b[1] - a[1], b[2] - a[2], unit);
    geo.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    put(mat, geo);
  };
  // Leiste im Querschnitt (Punkte als [z, y]), Länge entlang X von xa bis xb. t = Dicke, off = Versatz zur Mitte hin
  // (negativ: nach außen), cen = Mittelpunkt für die Richtung des Versatzes.
  const bar = (mat, xa, xb, p, q, t, off = 0, unit = 0, cen = [zc, yc]) => {
    const dz = q[0] - p[0], dy = q[1] - p[1];
    const L = Math.hypot(dz, dy);
    if (L < 0.01) return;
    const nz = -dy / L, ny = dz / L;
    let mz = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    const s = Math.sign((cen[0] - mz) * nz + (cen[1] - my) * ny) || 1;
    mz += nz * s * off;
    my += ny * s * off;
    const geo = boxGeo(xb - xa, t, L + t * 0.4, unit);
    geo.rotateX(-Math.atan2(dy, dz));
    geo.translate((xa + xb) / 2, my, mz);
    put(mat, geo);
  };
  const poly = (mat, xa, xb, pts, t, off = 0, unit = 0, closed = false, cen = [zc, yc]) => {
    const n = closed ? pts.length : pts.length - 1;
    for (let i = 0; i < n; i++) bar(mat, xa, xb, pts[i], pts[(i + 1) % pts.length], t, off, unit, cen);
  };
  const octPts = (za, zb, ya, yb, cz, cy) => [
    [za + cz, yb], [zb - cz, yb], [zb, yb - cy], [zb, ya + cy], [zb - cz, ya], [za + cz, ya], [za, ya + cy], [za, yb - cy],
  ];
  const corrOct = octPts(C.z0, C.z1, C.y0, C.y1, czC, cyC);
  // Halle: unten rechteckig, oben abgeschrägt wie die Hallen der Vorlage
  const hc = 9;
  const hallPts = [[z0, y0], [z0, y1 - hc], [z0 + hc * 1.3, y1], [z1 - hc * 1.3, y1], [z1, y1 - hc], [z1, y0]];
  const hallCen = [zc, (y0 + y1) / 2];

  // =============== HALLE ===============
  // Boden, Decke, Seitenwände, Rückwand
  box(floorMat, [xIn, y0 - 1.1, z0], [xH, y0, z1], 18);
  box(wall, [xIn, y1, z0 + hc], [xH, y1 + 1.3, z1 - hc], 16);
  poly(wall, xIn, xH, [[z0, y0], [z0, y1 - hc], [z0 + hc * 1.3, y1]], 1.3, -0.65, 14, false, hallCen);
  poly(wall, xIn, xH, [[z1, y0], [z1, y1 - hc], [z1 - hc * 1.3, y1]], 1.3, -0.65, 14, false, hallCen);
  box(darkSteel, [x0, y0, z0], [x0 + 1.4, y1, z1]);
  box(wall, [x0 + 1.4, y0, z0 + 1], [x0 + 1.9, y1 - 2, z1 - 1], 14);
  // Rückwand: großes Schott mit gelbem Rahmen, Warnstreifen am Boden
  box(steel, [x0 + 1.9, y0 + 3, zc - 14], [x0 + 2.4, y0 + 22, zc + 14]);
  for (const [a, b] of [[zc - 14.3, zc - 14], [zc + 14, zc + 14.3]]) box(yellow, [x0 + 1.95, y0 + 3, a], [x0 + 2.5, y0 + 22.3, b]);
  box(yellow, [x0 + 1.95, y0 + 22, zc - 14.3], [x0 + 2.5, y0 + 22.3, zc + 14.3]);
  box(hazard, [x0 + 1.95, y0, zc - 14], [x0 + 2.5, y0 + 0.8, zc + 14], 1.6);
  box(midSteel, [x0 + 1.95, y0 + 3, zc - 0.3], [x0 + 2.6, y0 + 22, zc + 0.3]);
  // Rückseite der Halle bei x = xH: Stirnwand mit achteckigem Durchgang zum Korridor
  {
    // Shape-X wird durch rotateY zu −Z, deshalb mit negiertem z aufbauen
    const sh = new THREE.Shape();
    sh.moveTo(-z0, y0);
    sh.lineTo(-z1, y0);
    sh.lineTo(-z1, y1 + 1.3);
    sh.lineTo(-z0, y1 + 1.3);
    sh.closePath();
    const hole = new THREE.Path();
    corrOct.forEach(([z, y], i) => (i ? hole.lineTo(-z, y) : hole.moveTo(-z, y)));
    hole.closePath();
    sh.holes.push(hole);
    const geo = new THREE.ShapeGeometry(sh);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 14, uv.getY(i) / 14);
    geo.rotateY(Math.PI / 2);
    geo.translate(xH, 0, 0);
    put(wall, geo);
  }
  // Portalrahmen um den Durchgang (ragt in die Halle) mit gelber Kante und Warnstreifen in den oberen Ecken
  poly(frameMat, xH - 2.6, xH + 0.2, corrOct, 3.4, -1.7, 5, true);
  poly(darkSteel, xH - 3.2, xH - 2.5, corrOct, 1.2, -0.6, 0, true);
  poly(yellow, xH - 3.25, xH - 2.55, corrOct, 0.16, -0.1, 0, true);
  for (const s of [-1, 1]) {
    const zz = zc + s * (hz - czC * 0.5);
    box(hazard, [xH - 2.9, C.y1 + 0.3, zz - 2], [xH - 2.3, C.y1 + 1.1, zz + 2], 1.6);
  }

  // Spanten der Halle: Stützen und Dachbinder, innen gelbe Kante an jedem zweiten
  const frames = [];
  for (let x = x0 + 8; x < xH - 3; x += 11) frames.push(x);
  frames.forEach((x, k) => {
    poly(frameMat, x - 0.8, x + 0.8, hallPts, 2.6, 1.3, 9, false, hallCen);
    poly(darkSteel, x - 0.5, x + 0.5, hallPts, 1.0, 3.1, 0, false, hallCen);
    if (k % 3 === 0) poly(yellow, x - 0.9, x + 0.9, hallPts, 0.14, 2.65, 0, false, hallCen);
    // Diagonalstreben in den oberen Ecken
    for (const s of [-1, 1]) {
      const zw = s < 0 ? z0 : z1;
      bar(midSteel, x - 0.4, x + 0.4, [zw - s * 0.2, y1 - hc - 8], [zw - s * (hc * 1.3 + 0.5), y1 - 0.2], 0.9, 0, 0, hallCen);
    }
    // Querträger unter der Decke
    box(midSteel, [x - 0.5, y1 - 3.2, z0 + hc], [x + 0.5, y1 - 2.7, z1 - hc]);
    for (let z = z0 + hc + 3; z < z1 - hc - 2; z += 6) box(lamp, [x - 0.9, y1 - 3.5, z - 1.2], [x + 0.9, y1 - 3.2, z + 1.2]);
    // Lichtleisten an den Stützen
    for (const zw of [z0 + 2.7, z1 - 2.7]) box(lamp, [x - 0.25, y0 + 5, zw - 0.2], [x + 0.25, y0 + 11, zw + 0.2]);
  });

  // Deckenlampen-Raster: sechs Reihen kleiner heller Leuchten, dunkle Träger dazwischen
  for (const dz of [-37, -29, -21, -14, -7, 7, 14, 21, 29, 37]) {
    const z = zc + dz;
    const yl = y1 - (Math.abs(dz) > 32 ? 3.2 : 0);
    box(darkSteel, [xIn + 2, yl - 0.25, z - 1.3], [xH - 1, yl, z + 1.3]);
    for (let x = xIn + 3; x < xH - 2; x += 3.2) box(lamp, [x - 1.0, yl - 0.5, z - 0.5], [x + 1.0, yl - 0.2, z + 0.5]);
  }

  // Galerien an beiden Längswänden: Gitterboden, gelbes Geländer, Stützen an den Spanten, Schotts mit Warnstreifen
  const gy = y0 + 13;
  for (const s of [-1, 1]) {
    const zw = s < 0 ? z0 : z1;
    const zi = zw - s * 5.2;
    const za = Math.min(zw, zi), zb = Math.max(zw, zi);
    box(grate, [xIn + 3, gy - 0.5, za], [xH - 3, gy, zb], 3);
    box(yellow, [xIn + 3, gy + 3.3, zi - 0.1], [xH - 3, gy + 3.5, zi + 0.1]);
    box(midSteel, [xIn + 3, gy + 1.8, zi - 0.1], [xH - 3, gy + 2.0, zi + 0.1]);
    box(darkSteel, [xIn + 3, gy - 1.2, zi - 0.3], [xH - 3, gy - 0.5, zi + 0.3]);
    for (let x = xIn + 3; x <= xH - 3; x += 5) box(midSteel, [x - 0.12, gy, zi - 0.12], [x + 0.12, gy + 3.5, zi + 0.12]);
    for (const x of frames) {
      box(darkSteel, [x - 0.6, y0, zi - 0.4], [x + 0.6, gy, zi + 0.4]);
      box(darkSteel, [x - 0.5, gy - 1.4, za], [x + 0.5, gy - 0.5, zb]);
    }
    // Schotts, Luken und blau erleuchtete Nischen in der Wand zwischen den Spanten
    for (let k = 0; k < frames.length - 1; k++) {
      const xm = (frames[k] + frames[k + 1]) / 2;
      const zf = zw - s * 0.4;
      if (k % 2 === 0) {
        box(steel, [xm - 4, gy + 1, zf - 0.3], [xm + 4, gy + 9, zf + 0.3]);
        box(hazard, [xm - 4.2, gy + 9, zf - 0.4], [xm + 4.2, gy + 9.5, zf + 0.4], 1.2);
        box(yellow, [xm - 4.2, gy + 0.8, zf - 0.4], [xm + 4.2, gy + 1.0, zf + 0.4]);
      } else {
        box(guide, [xm - 3, gy + 2, zf - 0.2], [xm + 3, gy + 7, zf + 0.2]);
        box(darkSteel, [xm - 3.4, gy + 7, zf - 0.4], [xm + 3.4, gy + 7.7, zf + 0.4]);
        box(darkSteel, [xm - 3.4, gy + 1.3, zf - 0.4], [xm + 3.4, gy + 2, zf + 0.4]);
      }
      // Wandfeld unter der Galerie: Schalttafel mit blauem Licht
      box(midSteel, [xm - 3.5, y0, zf - 0.3], [xm + 3.5, y0 + 6, zf + 0.3]);
      if (k % 2) box(guide, [xm - 2.6, y0 + 1.2, zf - 0.5 * s - 0.1], [xm + 2.6, y0 + 4.8, zf - 0.5 * s + 0.1]);
    }
    // Lampenband über der Galerie
    for (let x = xIn + 5; x < xH - 4; x += 5.5) box(lamp, [x - 1.5, gy + 12.5, zw - s * 0.5 - 0.3], [x + 1.5, gy + 12.9, zw - s * 0.5 + 0.3]);
  }

  // Kran: Schienen an den Längswänden, Brücke quer über die Halle, Laufkatze
  for (const z of [z0 + 6, z1 - 6]) { box(frameMat, [xIn + 10, y1 - 6.8, z - 0.6], [xH - 4, y1 - 5.6, z + 0.6], 5); box(yellow, [xIn + 10, y1 - 5.6, z - 0.6], [xH - 4, y1 - 5.45, z + 0.6]); }
  box(frameMat, [-6, y1 - 7.4, z0 + 5], [-3, y1 - 5.8, z1 - 5], 5);
  box(yellow, [-6, y1 - 7.55, z0 + 5], [-3, y1 - 7.4, z1 - 5]);
  box(darkSteel, [-5.4, y1 - 10.4, zc - 2], [-3.6, y1 - 7.4, zc + 2]);
  box(lamp, [-5.4, y1 - 10.7, zc - 1.2], [-3.6, y1 - 10.4, zc + 1.2]);

  // Boden: Leitlinien, Warnstreifen, Gitterbahnen, Stellplatz-Markierungen
  const lane = 12;
  for (const dz of [-15, -10.5, -3, 3, 10.5, 15]) {
    for (let x = xIn + 3; x < xH - 3; x += 9) box(white, [x, y0, zc + dz - 0.1], [x + 4, y0 + 0.07, zc + dz + 0.1]);
  }
  for (const dz of [-lane, lane]) {
    box(lineMat, [xIn, y0, zc + dz - 0.14], [xH, y0 + 0.09, zc + dz + 0.14]);
    box(hazard, [xIn + 2, y0, zc + dz * 1.17 - 0.35], [xH - 2, y0 + 0.1, zc + dz * 1.17 + 0.35], 1.0);
  }
  for (const dz of [-6, 6]) box(grate, [xIn + 3, y0, zc + dz - 1.1], [xH + 8, y0 + 0.08, zc + dz + 1.1], 2.6);
  for (const dz of [-8.5, 8.5]) box(lineMat, [xIn, y0, zc + dz - 0.1], [xH, y0 + 0.09, zc + dz + 0.1]);
  for (let x = xIn + 3; x < xH; x += 10) box(lineMat, [x, y0, zc - 0.1], [x + 5, y0 + 0.1, zc + 0.1]);
  for (let x = xIn + 2; x < xH; x += 9) box(guide, [x, y0 + 0.08, zc - 0.45], [x + 2.2, y0 + 0.16, zc + 0.45]);
  for (let x = xIn + 6; x < xH; x += 14) box(lineMat, [x, y0, z0 + 1], [x + 0.3, y0 + 0.09, z1 - 1]);

  // Weicher Glanz auf dem Boden in der Mittelbahn (Spiegelung der Deckenlampen)
  {
    const sheenTex = canvasTex(64, 64, (c, w, h) => {
      const gr = c.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(0,0,0,1)');
      c.fillStyle = gr; c.fillRect(0, 0, w, h);
    }, false);
    sheenTex.wrapS = sheenTex.wrapT = THREE.ClampToEdgeWrapping;
    const sm = new THREE.MeshBasicMaterial({ map: sheenTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.2, color: new THREE.Color(0.55, 0.75, 1) });
    const sheen = (xa, xb, wd) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(xb - xa, wd), sm);
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = 0;
      m.position.set((xa + xb) / 2, y0 + 0.12, zc);
      m.renderOrder = 2;
      g.add(m);
    };
    // Plane: lokale x = Länge, y = Breite → nach der Drehung Länge entlang X, Gradient quer
    sheen(xIn + 2, xH, 24);
    sheen(xH, xOut - 4, 26);
  }

  // Geparkte Jäger: vier Reihen (zwei je Seite), Nase zum Korridor
  const rowZ = [zc - 28, zc - 17, zc + 17, zc + 28];
  const PLAT = 5; // äußere Reihe steht auf Wartungspodesten (Jäger auf Kamerahöhe)
  const slotX = [];
  for (let x = x0 + 11; x < xH - 5; x += 10.5) slotX.push(x);
  const rg = rng(23);
  const parked = [];
  for (const z of rowZ) for (const x of slotX) if (rg() > 0.08) parked.push([x + (rg() - 0.5) * 1.2, z + (rg() - 0.5) * 0.8, Math.abs(z - zc) > 22 ? PLAT : 0]);
  for (const z of rowZ) {
    const hi = Math.abs(z - zc) > 22;
    for (const x of slotX) {
      if (hi) {
        // Podest mit Stützen, Gitterfläche und schmaler Warnkante
        box(midSteel, [x - 5.4, y0 + PLAT - 0.6, z - 4.6], [x + 5.4, y0 + PLAT - 0.05, z + 4.6], 4);
        box(hazard, [x - 5.4, y0 + PLAT - 0.6, z - 4.7], [x + 5.4, y0 + PLAT - 0.2, z - 4.6], 0.8);
        box(hazard, [x - 5.4, y0 + PLAT - 0.6, z + 4.6], [x + 5.4, y0 + PLAT - 0.2, z + 4.7], 0.8);
        for (const [ox, oz] of [[-4.8, -4], [4.8, -4], [-4.8, 4], [4.8, 4]]) box(frameMat, [x + ox - 0.4, y0, z + oz - 0.4], [x + ox + 0.4, y0 + PLAT - 0.6, z + oz + 0.4], 4);
      } else {
        box(lineMat, [x - 5.3, y0, z - 4.9], [x + 5.3, y0 + 0.09, z - 4.8]);
        box(lineMat, [x - 5.3, y0, z + 4.8], [x + 5.3, y0 + 0.09, z + 4.9]);
      }
    }
  }
  // Wartungsgerät an der Außenwand (Kisten, Tanks, Wagen) im Streifen hinter den äußeren Reihen
  {
    const r = rng(5);
    for (const s of [-1, 1]) {
      let x = x0 + 6;
      while (x < xH - 8) {
        const len = 2.6 + r() * 3.4, wd = 2 + r() * 1.8, ht = 1.6 + r() * 2.4;
        const z = zc + s * (40.6 - wd / 2 + 1);
        const kind = r();
        box(kind < 0.55 ? steel : midSteel, [x, y0, z - wd / 2], [x + len, y0 + ht, z + wd / 2]);
        box(yellow, [x - 0.05, y0 + ht * 0.6, z - wd / 2 - 0.05], [x + len + 0.05, y0 + ht * 0.6 + 0.35, z + wd / 2 + 0.05]);
        if (kind > 0.75) box(lamp, [x + 0.3, y0 + ht, z - 0.3], [x + 0.9, y0 + ht + 0.4, z + 0.3]);
        x += len + 2.5 + r() * 9;
      }
    }
  }

  // =============== KORRIDOR ===============
  // Achteckiger Tunnel mit Plattenwänden, Spanten, gelben Streben, Deckenlichtern, Bodenlinien
  poly(wall, xH, xOut, corrOct, 1.3, -0.65, 14, true);
  box(floorMat, [xH, C.y0 - 1.1, C.z0 + czC], [xOut, C.y0, C.z1 - czC], 18);
  box(darkSteel, [xH, C.y1, C.z0 + czC], [xOut, C.y1 + 1.3, C.z1 - czC]);
  const ribs = [];
  for (let x = xH + 6; x < xOut - 3; x += 6) ribs.push(x);
  ribs.forEach((x, k) => {
    poly(frameMat, x - 0.7, x + 0.7, corrOct, 2.4, 1.2, 9, true);
    poly(darkSteel, x - 0.45, x + 0.45, corrOct, 1.4, 3.1, 0, true);
    poly(frameMat, x - 0.35, x + 0.35, corrOct, 1.0, 4.3, 9, true);
    if (k % 4 === 0) poly(yellow, x - 0.8, x + 0.8, corrOct, 0.14, 2.5, 0, true);
    // gelbe Querstreben: kurze Stangen aus der Seitenwand
    for (const s of [-1, 1]) {
      const zw = s < 0 ? C.z0 : C.z1;
      for (const y of [yc - 6, yc - 1.5, yc + 3]) {
        box(midSteel, [x - 2.2, y - 0.25, Math.min(zw, zw - s * 4)], [x + 2.2, y + 0.25, Math.max(zw, zw - s * 4)]);
        box(yellow, [x - 2.2, y - 0.3, Math.min(zw - s * 4, zw - s * 3.4)], [x + 2.2, y + 0.3, Math.max(zw - s * 4, zw - s * 3.4)]);
      }
    }
  });
  // Kabelkanäle in den Ecken, Lichter an Decke und Wand
  for (const [z, y, rot] of [[C.z0 + czC * 0.5, C.y1 - cyC * 0.5, 1], [C.z1 - czC * 0.5, C.y1 - cyC * 0.5, -1], [C.z0 + czC * 0.5, C.y0 + cyC * 0.5, -1], [C.z1 - czC * 0.5, C.y0 + cyC * 0.5, 1]]) {
    const geo = boxGeo(xOut - xH - 4, 0.9, 0.9);
    geo.rotateX(rot * Math.PI / 4);
    geo.translate((xH + xOut) / 2, y, z);
    put(midSteel, geo);
  }
  for (let x = xH + 3; x < xOut - 3; x += 4.25) {
    for (const dz of [-6, 6]) box(lamp, [x - 1, C.y1 - 0.5, zc + dz - 0.5], [x + 1, C.y1 - 0.1, zc + dz + 0.5]);
    for (const dz of [-13, 13]) {
      const geo = boxGeo(2, 0.35, 1);
      geo.rotateX(dz > 0 ? -0.65 : 0.65);
      geo.translate(x, C.y1 - cyC * 0.7, zc + dz);
      put(lamp, geo);
    }
  }
  // Lichtstreifen an den Seitenwänden (Strichreihen wie in der Vorlage) und helle Bodenstreifen in Flugrichtung
  for (let x = xH + 2; x < xOut - 3; x += 3.8) {
    for (const s of [-1, 1]) {
      const zw = s < 0 ? C.z0 + 0.8 : C.z1 - 0.8;
      for (const y of [yc + 7, yc + 2, yc - 4]) box(lampBlue, [x, y - 0.22, zw - 0.25], [x + 2.4, y + 0.22, zw + 0.25]);
    }
  }
  for (const dz of [-14, -9, -3, 3, 9, 14]) {
    for (let x = xH + 1; x < xOut - 4; x += 6.5 + Math.abs(dz) * 0.1) box(white, [x, C.y0, zc + dz - 0.1], [x + 3.2, C.y0 + 0.07, zc + dz + 0.1]);
  }
  for (const x of ribs) for (const s of [-1, 1]) box(lamp, [x + 1.1, yc + 5.6, zc + s * (hz - 0.9) - 0.3], [x + 3.4, yc + 6, zc + s * (hz - 0.9) + 0.3]);
  // Gelber Träger oben in der Mitte (Kran-/Trägerbalken der Vorlage) samt Laufkatze
  box(frameMat, [xH + 1, C.y1 - 3.4, zc - 2.4], [xOut - 8, C.y1 - 2.2, zc + 2.4], 5);
  for (const dz of [-2.4, 2.1]) box(yellow, [xH + 1, C.y1 - 3.5, zc + dz], [xOut - 8, C.y1 - 3.3, zc + dz + 0.3]);
  box(darkSteel, [xH + 1, C.y1 - 2.2, zc - 0.5], [xOut - 8, C.y1, zc + 0.5]);
  box(darkSteel, [xH + 20, C.y1 - 5.8, zc - 1.6], [xH + 24, C.y1 - 3.4, zc + 1.6]);
  // Boden: Linien in Flugrichtung, Gitter, Schwelle und Haltelinie vor dem Feld
  box(grate, [xH, C.y0, zc - 2.2], [xOut, C.y0 + 0.08, zc + 2.2], 2.6);
  for (const dz of [-6, 6, -17, 17]) box(lineMat, [xH, C.y0, zc + dz - 0.12], [xOut - 2, C.y0 + 0.09, zc + dz + 0.12]);
  for (const dz of [-11, 11]) box(grate, [xH, C.y0, zc + dz - 0.7], [xOut, C.y0 + 0.07, zc + dz + 0.7], 2.6);
  for (let x = xH + 3; x < xOut - 6; x += 10) box(lineMat, [x, C.y0, zc - 0.18], [x + 5, C.y0 + 0.1, zc + 0.18]);
  for (let x = xH + 2; x < xOut; x += 9) box(guide, [x, C.y0 + 0.08, zc - 0.45], [x + 2.2, C.y0 + 0.16, zc + 0.45]);
  box(lineMat, [DOOR.x - 6, C.y0, C.z0 + czC], [DOOR.x - 5.7, C.y0 + 0.1, C.z1 - czC]);
  box(hazard, [DOOR.x - 8, C.y0, C.z0 + czC], [DOOR.x - 7.2, C.y0 + 0.08, C.z1 - czC], 1.0);
  // Stirnwand um das Schild (Schild ist kleiner als der Korridor) mit heller Feldkante
  const ffPts = octPts(C.z0 + 5, C.z1 - 5, C.y0 + 3.5, C.y1 - 3.5, czC, cyC);
  {
    const sh = new THREE.Shape();
    corrOct.forEach(([z, y], i) => (i ? sh.lineTo(-z, y) : sh.moveTo(-z, y)));
    sh.closePath();
    const hole = new THREE.Path();
    ffPts.forEach(([z, y], i) => (i ? hole.lineTo(-z, y) : hole.moveTo(-z, y)));
    hole.closePath();
    sh.holes.push(hole);
    const geo = new THREE.ShapeGeometry(sh);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 14, uv.getY(i) / 14);
    geo.rotateY(Math.PI / 2);
    geo.translate(DOOR.x - 0.9, 0, 0);
    put(frameMat, geo);
  }
  poly(darkSteel, DOOR.x - 2.4, DOOR.x - 0.6, ffPts, 1.6, -0.5, 0, true);
  poly(emitter, DOOR.x - 1.0, DOOR.x - 0.3, ffPts, 0.7, 0.2, 0, true);
  poly(steel, DOOR.x - 1.8, DOOR.x + 1.2, corrOct, 1.8, 0.9, 0, true);

  // Geschlossene Innenhaut, von innen sichtbar. Die dünnen Kästen allein verschwinden
  // hinter dem Rumpf bzw. werden vom Nahclip geschluckt; diese Flächen füllen den Blick.
  const shellMat = basic(0.12, 0.135, 0.16);
  const shell = (w, h, x, y, z, rx, ry, rz) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), shellMat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.renderOrder = -1;
    g.add(m);
  };
  {
    const lh = xH - xIn, ch = xOut - xH;
    // liegen jeweils hinter bzw. in den Wandkästen, damit Texturen und Bodenlinien davor sichtbar bleiben
    shell(lh, z1 - z0, (xIn + xH) / 2, y0 - 0.4, zc, -Math.PI / 2, 0, 0);
    shell(lh, z1 - z0, (xIn + xH) / 2, y1 + 0.5, zc, Math.PI / 2, 0, 0);
    shell(lh, y1 - y0, (xIn + xH) / 2, (y0 + y1) / 2, z0 - 0.3, 0, 0, 0);
    shell(lh, y1 - y0, (xIn + xH) / 2, (y0 + y1) / 2, z1 + 0.3, 0, Math.PI, 0);
    shell(z1 - z0, y1 - y0, x0 + 0.7, (y0 + y1) / 2, zc, 0, Math.PI / 2, 0);
    shell(ch, C.z1 - C.z0, xH + ch / 2, C.y0 - 0.4, zc, -Math.PI / 2, 0, 0);
    shell(ch, C.z1 - C.z0, xH + ch / 2, C.y1 + 0.5, zc, Math.PI / 2, 0, 0);
    shell(ch, C.y1 - C.y0, xH + ch / 2, yc, C.z0 - 0.3, 0, 0, 0);
    shell(ch, C.y1 - C.y0, xH + ch / 2, yc, C.z1 + 0.3, 0, Math.PI, 0);
  }

  for (const [mat, geos] of buckets) {
    g.add(new THREE.Mesh(mergeGeometries(geos, false), mat));
  }

  // ----- Geparkte Jäger, Nase zum Korridor (+X) -----
  const sc = 1 / CONFIG.scale.carrier;
  const gyp = y0 + GEAR_HEIGHT * sc + 0.15;
  const tpl = buildPlayerShip('wing');
  tpl.userData.setFoil(0);
  tpl.userData.setGear(1);
  tpl.updateMatrixWorld(true);
  const parts = [];
  tpl.traverse((o) => {
    if (!o.isMesh) return;
    let vis = true;
    for (let n = o; n; n = n.parent) if (!n.visible) vis = false;
    if (vis) parts.push(o);
  });
  const slot = new THREE.Matrix4();
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0));
  const r = rng(19);
  const jitter = parked.map(() => (r() - 0.5) * 0.05);
  for (const o of parts) {
    const src = o.material;
    // Eigene Materialien des geparkten Musters: gleichmäßig sichtbar, ohne Sonnenlicht
    // durch den Rumpf und ohne die grelle Raum-Umgebung als Spiegel.
    if (src && src.isMeshStandardMaterial && !src.userData.hangarLit) {
      src.userData.hangarLit = true;
      noSun(src);
      if (src.map && !src.emissiveMap) src.emissiveMap = src.map;
      src.emissive.setRGB(0.55, 0.6, 0.66);
      const glow = src.emissiveIntensity || 1;
      src.emissiveIntensity = glow > 1.3 ? Math.min(glow, 1.15) : Math.max(glow, 0.85);
      src.envMapIntensity = 0.2;
    }
    const im = new THREE.InstancedMesh(o.geometry, o.material, parked.length);
    parked.forEach(([x, z, yo], i) => {
      const qq = q.clone();
      qq.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), jitter[i]));
      slot.compose(new THREE.Vector3(x, gyp + yo, z), qq, new THREE.Vector3(sc, sc, sc));
      im.setMatrixAt(i, m.multiplyMatrices(slot, o.matrixWorld));
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    g.add(im);
  }

  // ----- Blitz-Kraftfeld in der Startbucht (Y/Z-Ebene) -----
  const ffMat = forceFieldMaterial();
  ffMat.uniforms.size.value.set((C.z1 - C.z0 - 10) * 1.6, (C.y1 - C.y0 - 7) * 1.6);
  const ffShape = new THREE.Shape();
  octPts(C.z0 + 5, C.z1 - 5, C.y0 + 3.5, C.y1 - 3.5, czC, cyC).forEach(([z, y], i) => (i ? ffShape.lineTo(z - zc, y - yc) : ffShape.moveTo(z - zc, y - yc)));
  ffShape.closePath();
  const ff = new THREE.Mesh(new THREE.ShapeGeometry(ffShape), ffMat);
  // Shape liegt in XY; X der Form ist die Schiff-Z-Achse, Y bleibt Y. Drehen, damit die Fläche nach +X zeigt.
  ff.geometry.rotateY(Math.PI / 2);
  // ShapeGeometry-UVs sind Weltkoordinaten, das Kraftfeld erwartet 0..1: sonst steigt der Randterm auf
  // ~1e10, überläuft den HDR-Puffer (Inf) und Bloom macht daraus ein schwarzes bzw. weißes Bild.
  {
    const uv = ff.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (2 * hz - 10) + 0.5, uv.getY(i) / (2 * hy - 7) + 0.5);
    uv.needsUpdate = true;
  }
  ff.position.set(DOOR.x, yc, zc);
  ff.renderOrder = 5;
  g.add(ff);
  const emitterBase = emitter.color.clone();

  g.userData = {
    parkedCount: parked.length,
    floorY: y0,
    forceField: {
      mesh: ff,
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
