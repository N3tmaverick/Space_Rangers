// Startbereich der Träger nach templates/Jet_Starting_2.mp4 und templates/Carrier.jpg.
// Eine große, helle Halle mit vielen geparkten Jägern liegt quer im Rumpf (Flugrichtung +X), dahinter folgt
// ein langer achteckiger Korridor mit Spanten, der in die mittlere Startbucht an der Steuerbordflanke mündet.
// Am Ausgang liegt das Blitz-Kraftfeld. Koordinaten in lokalen Einheiten des Trägers (Bug −Z, oben +Y).

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CONFIG } from '../config.js';
import { rng, glowTexture } from '../models.js';
import { buildPlayerShip, GEAR_HEIGHT } from './fighter.js';

// Hüllquader von Halle und Korridor (Rumpfaussparung, inHangar-Box, Hallenboden y0).
// Die Halle (x0…xHall) ist höher als der Korridor (xHall…x1); beide liegen in einer Linie entlang +X.
// Der Korridor mündet in die mittlere Steuerbord-Startbucht (Mitte z = −50, y = −4). Improvements 6c/5b: Er ist so schmal
// wie in templates/Jet_Starting_2.mp4 (34 × 24 Einheiten = 54 × 38 m, gut vier Jägerspannweiten) statt so breit wie die
// Bucht (68 × 32 = 109 × 51 m). In der Bucht (BAY_OPEN, Rahmen 68 × 32 wie die übrigen Buchten der Vorlage) sitzt
// ein zurückgesetztes Schott mit dem Kraftfeld in Korridorgröße.
export const HALL = { x0: -52, x1: 100, y0: -20, y1: 18, z0: -92, z1: -8 };
export const HALL_MAIN = { x0: HALL.x0, x1: 22, y0: HALL.y0, y1: HALL.y1, z0: HALL.z0, z1: HALL.z1 };
export const CORRIDOR = { x0: 22, x1: HALL.x1, y0: HALL.y0, y1: 4, z0: -67, z1: -33 };
export const DOOR = { x: 74, y0: CORRIDOR.y0, y1: CORRIDOR.y1, z0: CORRIDOR.z0, z1: CORRIDOR.z1 };
// Offene Startbucht in der Außenhaut (Aussparung der Rumpfschalen vor dem Schott)
export const BAY_OPEN = { x0: DOOR.x + 0.6, x1: HALL.x1, y0: -20, y1: 12, z0: -84, z1: -16 };
// Rand des Kraftfelds zur Korridorwand (z, y)
const FF_MZ = 2.5, FF_MY = 2;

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
// Wandplatten: verschieden große Tafeln (rekursiv geteilt) mit dunklen Fugen, Lichtkante oben/links,
// Schattenkante unten/rechts, Innenschatten (Fake-Ambient-Occlusion), Nieten, Lüftungsschlitzen, Rohren,
// eingelassenen Kästen und kleinen Signallichtern; hell und kühl blaugrau wie in der Vorlage
function wallTexture() {
  if (_tex.wall) return _tex.wall;
  const r = rng(41);
  _tex.wall = canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = '#2a3038';
    c.fillRect(0, 0, w, h);
    const panel = (x, y, pw, ph) => {
      const v = 116 + Math.floor(r() * 24);
      c.fillStyle = `rgb(${v},${v + 8},${v + 19})`;
      c.fillRect(x + 2, y + 2, pw - 4, ph - 4);
      // Innenschatten: Ränder dunkler, Mitte heller
      let gr = c.createLinearGradient(0, y, 0, y + ph);
      gr.addColorStop(0, 'rgba(255,255,255,0.10)'); gr.addColorStop(0.25, 'rgba(0,0,0,0)'); gr.addColorStop(0.8, 'rgba(0,0,0,0.04)'); gr.addColorStop(1, 'rgba(0,0,0,0.34)');
      c.fillStyle = gr; c.fillRect(x + 2, y + 2, pw - 4, ph - 4);
      gr = c.createLinearGradient(x, 0, x + pw, 0);
      gr.addColorStop(0, 'rgba(0,0,0,0.18)'); gr.addColorStop(0.12, 'rgba(0,0,0,0)'); gr.addColorStop(0.88, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.24)');
      c.fillStyle = gr; c.fillRect(x + 2, y + 2, pw - 4, ph - 4);
      // Fase: Lichtkante oben/links, Schattenkante unten/rechts
      c.fillStyle = 'rgba(225,235,250,0.32)';
      c.fillRect(x + 2, y + 2, pw - 4, 2);
      c.fillRect(x + 2, y + 2, 2, ph - 4);
      c.fillStyle = 'rgba(8,10,14,0.45)';
      c.fillRect(x + 2, y + ph - 4, pw - 4, 2);
      c.fillRect(x + pw - 4, y + 2, 2, ph - 4);
      // Nieten in den Ecken
      c.fillStyle = 'rgba(30,36,46,0.8)';
      for (const ox of [6, pw - 9]) for (const oy of [6, ph - 9]) c.fillRect(x + ox, y + oy, 3, 3);
      const t = r();
      if (t < 0.16 && ph > 40) {
        // Lüftungsschlitze
        c.fillStyle = 'rgba(14,18,24,0.88)';
        const n = Math.floor((ph * 0.5) / 7);
        for (let k = 0; k < n; k++) c.fillRect(x + pw * 0.18, y + ph * 0.25 + k * 7, pw * 0.64, 3);
        c.fillStyle = 'rgba(200,215,235,0.18)';
        for (let k = 0; k < n; k++) c.fillRect(x + pw * 0.18, y + ph * 0.25 + k * 7 + 3, pw * 0.64, 1);
      } else if (t < 0.32) {
        // Rohre quer über die Tafel
        const n = 1 + Math.floor(r() * 3);
        for (let k = 0; k < n; k++) {
          const yy = y + ph * (0.25 + k * 0.2), d = 5 + r() * 5;
          const pg = c.createLinearGradient(0, yy, 0, yy + d);
          pg.addColorStop(0, 'rgba(210,222,240,0.75)'); pg.addColorStop(0.4, 'rgba(120,132,150,0.9)'); pg.addColorStop(1, 'rgba(20,24,30,0.95)');
          c.fillStyle = pg; c.fillRect(x + 2, yy, pw - 4, d);
          c.fillStyle = 'rgba(20,24,30,0.9)';
          for (let xx = x + 14; xx < x + pw - 6; xx += 40) c.fillRect(xx, yy - 1, 4, d + 2);
        }
      } else if (t < 0.46 && pw > 40 && ph > 40) {
        // eingelassener Kasten
        const bx = x + pw * 0.2, by = y + ph * 0.2, bw = pw * 0.6, bh = ph * 0.6;
        c.fillStyle = 'rgba(40,46,56,0.55)'; c.fillRect(bx, by, bw, bh);
        c.fillStyle = 'rgba(8,10,14,0.6)'; c.fillRect(bx, by, bw, 2); c.fillRect(bx, by, 2, bh);
        c.fillStyle = 'rgba(220,230,245,0.3)'; c.fillRect(bx, by + bh - 2, bw, 2); c.fillRect(bx + bw - 2, by, 2, bh);
      } else if (t < 0.58) {
        // feine Rillen
        c.fillStyle = 'rgba(0,0,0,0.26)';
        for (let k = 0; k < 4; k++) c.fillRect(x + 8, y + ph * 0.3 + k * 9, pw - 16, 2);
        c.fillStyle = 'rgba(210,225,245,0.14)';
        for (let k = 0; k < 4; k++) c.fillRect(x + 8, y + ph * 0.3 + k * 9 + 2, pw - 16, 1);
      } else if (t < 0.64) {
        // Signallichter
        c.fillStyle = 'rgba(205,228,255,0.8)'; c.fillRect(x + pw * 0.2, y + ph * 0.5, pw * 0.4, 3);
        c.fillStyle = 'rgba(200,130,20,0.95)'; c.fillRect(x + pw * 0.66, y + ph * 0.5, 6, 3);
      } else if (t < 0.7) {
        c.fillStyle = 'rgba(190,130,25,0.85)'; c.fillRect(x + 6, y + ph - 12, Math.min(40, pw - 12), 4);
      }
    };
    const split = (x, y, pw, ph, d) => {
      if (d < 3 && (pw > 90 || ph > 90) && (d < 1 || r() < 0.7)) {
        const f = 0.3 + r() * 0.4;
        if (pw >= ph) { const a = Math.round(pw * f / 8) * 8; split(x, y, a, ph, d + 1); split(x + a, y, pw - a, ph, d + 1); }
        else { const a = Math.round(ph * f / 8) * 8; split(x, y, pw, a, d + 1); split(x, y + a, pw, ph - a, d + 1); }
      } else panel(x, y, pw, ph);
    };
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) split(i * 256, j * 256, 256, 256, 0);
    for (let k = 0; k < 140; k++) { c.fillStyle = `rgba(10,12,16,${0.03 + r() * 0.07})`; c.fillRect(r() * w, r() * h, 10 + r() * 60, 2 + r() * 4); }
  });
  // größere Tafeln als die Weltmaß-UVs (eine Textur je 14 Einheiten) vorgeben
  _tex.wall.repeat.set(0.5, 0.5);
  return _tex.wall;
}

// Spanten und Träger: glatte Stahlbleche mit langen Fugen, Nietreihen und wenigen Aussparungen
function beamTexture() {
  if (_tex.beam) return _tex.beam;
  const r = rng(13);
  _tex.beam = canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = '#7d8693';
    c.fillRect(0, 0, w, h);
    for (let j = 0; j < 4; j++) {
      const y = j * 128;
      const v = 118 + Math.floor(r() * 16);
      c.fillStyle = `rgb(${v},${v + 8},${v + 18})`;
      c.fillRect(0, y + 3, w, 122);
      const gr = c.createLinearGradient(0, y, 0, y + 128);
      gr.addColorStop(0, 'rgba(255,255,255,0.14)'); gr.addColorStop(0.3, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.3)');
      c.fillStyle = gr; c.fillRect(0, y + 3, w, 122);
      c.fillStyle = 'rgba(30,34,42,0.85)';
      for (let x = 8; x < w; x += 24) { c.fillRect(x, y + 10, 3, 3); c.fillRect(x, y + 115, 3, 3); }
      for (let x = Math.floor(r() * 200); x < w; x += 160 + Math.floor(r() * 180)) {
        c.fillStyle = 'rgba(20,24,30,0.9)'; c.fillRect(x, y + 3, 3, 122);
        if (r() < 0.5) { c.fillStyle = 'rgba(40,46,56,0.7)'; c.fillRect(x + 20, y + 40, 50, 46); c.fillStyle = 'rgba(220,230,245,0.25)'; c.fillRect(x + 20, y + 84, 50, 2); }
      }
    }
    c.fillStyle = '#262b33';
    for (let j = 0; j <= 4; j++) c.fillRect(0, j * 128 - 2, w, 4);
  });
  return _tex.beam;
}

// Boden: große dunkelgraue Stahlplatten mit hellen Fugenkanten, Längsrillen, Bolzen und kleinen Luken
function floorTexture() {
  if (_tex.floor) return _tex.floor;
  const r = rng(7);
  _tex.floor = canvasTex(1024, 1024, (c, w, h) => {
    c.fillStyle = '#23272d';
    c.fillRect(0, 0, w, h);
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = i * s, y = j * s;
        const v = 96 + Math.floor(r() * 16);
        c.fillStyle = `rgb(${v},${v + 4},${v + 10})`;
        c.fillRect(x + 3, y + 3, s - 6, s - 6);
        // Unterteilung der Platte in zwei Felder
        if (r() < 0.6) {
          c.fillStyle = 'rgba(20,23,28,0.85)';
          if (r() < 0.5) c.fillRect(x + s / 2 - 1, y + 3, 2, s - 6); else c.fillRect(x + 3, y + s / 2 - 1, s - 6, 2);
        }
        // Längsrillen
        if (r() < 0.45) {
          c.fillStyle = 'rgba(16,18,22,0.55)';
          for (let k = 0; k < 6; k++) c.fillRect(x + 20, y + 40 + k * 12, s - 40, 2);
        }
        // kleine Luke
        if (r() < 0.35) {
          const hx = x + 30 + r() * (s - 110), hy = y + 30 + r() * (s - 90);
          c.fillStyle = 'rgba(18,20,24,0.8)'; c.fillRect(hx, hy, 60, 34);
          c.fillStyle = 'rgba(120,126,136,0.9)'; c.fillRect(hx + 3, hy + 3, 54, 28);
          c.fillStyle = 'rgba(18,20,24,0.8)'; for (let k = 0; k < 4; k++) c.fillRect(hx + 8, hy + 8 + k * 6, 44, 2);
        }
        // Bolzen
        c.fillStyle = 'rgba(30,33,38,0.9)';
        for (const ox of [10, s - 14]) for (const oy of [10, s - 14]) c.fillRect(x + ox, y + oy, 4, 4);
        // Fase der Plattenkante
        c.fillStyle = 'rgba(200,210,225,0.22)';
        c.fillRect(x + 3, y + 3, s - 6, 2); c.fillRect(x + 3, y + 3, 2, s - 6);
        c.fillStyle = 'rgba(0,0,0,0.3)';
        c.fillRect(x + 3, y + s - 6, s - 6, 3); c.fillRect(x + s - 6, y + 3, 3, s - 6);
      }
    }
    // Verschleißspuren und Reifenabrieb
    for (let k = 0; k < 160; k++) {
      c.fillStyle = `rgba(16,18,22,${0.04 + r() * 0.08})`;
      c.fillRect(r() * w, r() * h, 20 + r() * 90, 2 + r() * 4);
    }
    for (let k = 0; k < 60; k++) {
      c.fillStyle = `rgba(190,200,215,${0.03 + r() * 0.04})`;
      c.fillRect(r() * w, r() * h, 10 + r() * 40, 1 + r() * 2);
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
    c.fillStyle = '#c99a3a';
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
    uniforms: { time: { value: 0 }, level: { value: 1 }, flicker: { value: 0 }, size: { value: new THREE.Vector2(88, 26) }, cham: { value: new THREE.Vector2(0.999, 0.999) } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float time, level, flicker;
      uniform vec2 size;
      // Abschrägung des Achtecks in UV (Ecke bei (cham.x, 1) und (1, cham.y)); 0,999 = Rechteck
      uniform vec2 cham;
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
        float core = smoothstep(0.006, 0.0, d);
        float glow = 0.0018 / (d + 0.0018) * smoothstep(0.06, 0.0, d);
        return core * 1.3 + glow * 0.55;
      }
      void main() {
        vec2 p = vUv * size * 0.11;
        // zuckende Zeitschritte: die Adern springen mehrmals pro Sekunde
        float t = time * 0.7 + 0.5 * floor(time * 7.0);
        float b = bolt(p, t, 0.0) + bolt(p * 1.6, t * 1.2, 1.0) * 0.7 + bolt(p * 0.7, -t, 2.0) * 0.6;
        // Abstand zum Rand des Achtecks (1 = Kante), damit der Randschein auch den Schrägen folgt
        vec2 q = clamp(abs(vUv - 0.5) * 2.0, 0.0, 1.0);
        float d3 = (q.x * (1.0 - cham.y) + q.y * (1.0 - cham.x)) / (cham.x * (1.0 - cham.y) + (1.0 - cham.x));
        float m = clamp(max(max(q.x, q.y), d3), 0.0, 1.0);
        float edge = pow(m, 4.0);
        // Improvements 6d: weiche Kante wie in der Vorlage – breiter, langsam ansteigender Schein statt eines harten
        // hellen Saums; ganz außen leicht zurückgenommen, damit Feld und Rahmen ineinander übergehen
        float rim = smoothstep(0.78, 0.985, m) * smoothstep(0.78, 0.985, m) * (1.0 - 0.35 * smoothstep(0.97, 1.0, m));
        float cloud = fbm(p * 0.8 + vec2(t * 0.2, -t * 0.15));
        // Reif: helle, wolkige Eisfläche, zum Rand hin dichter (wie das Feld der Vorlage)
        float frost = fbm(p * 1.7 + vec2(-t * 0.1, t * 0.12));
        // Improvements 6b: Innenfläche deutlich zurückgenommen (das Feld beherrschte sonst den ganzen Hallenblick),
        // Reif und Schein sammeln sich zum Rand, die Mitte bleibt durchscheinend mit feinen Adern
        float fill = 0.012 + 0.06 * cloud * cloud + smoothstep(0.5, 1.0, m) * frost * 0.3;
        float flash = 0.75 + 0.25 * step(0.5, fract(sin(floor(time * 14.0)) * 43758.5));
        float inner = mix(0.28, 1.0, smoothstep(0.62, 0.96, m));
        float a = (fill + b * 0.4 * flash) * inner + edge * 0.24 + rim * 0.45;
        float l = level * (1.0 - flicker * step(0.5, fract(sin(floor(time * 30.0)) * 43758.5)));
        vec3 col = mix(vec3(0.12, 0.42, 0.95), vec3(0.85, 0.95, 1.0), clamp(b * 0.5 + edge * 0.6 + rim * 0.5 + frost * smoothstep(0.5, 1.0, m) * 0.4, 0.0, 1.0));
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

// ---------- Gebackene Hallenbeleuchtung ----------
// Alle Hallenmaterialien bleiben unbeleuchtet (MeshBasicMaterial: keine Punktlichter, keine Sonne durch den Rumpf),
// bekommen aber im Shader eine Lichtwirkung in Hallenkoordinaten: Kontakt-Verdunkelung am Boden und unter der
// Decke, Dunst in der Tiefe und für Boden/Bodenlinien eine Spiegelung des Lampenrasters (analytischer
// Strahl gegen die Deckenebene, unscharf mit wachsender Laufweite, Fresnel-gewichtet). Keine Zusatzlichter,
// keine Zusatz-Renderdurchgänge. Ergebnis bleibt außer bei echten Lampen unter der Bloom-Schwelle.
// Korridor-Maße, die Geometrie und Spiegelung teilen: Höhen der Wand-Lichtstreifen über der Mitte und z-Abstand der
// Leuchten in den oberen Schrägen (auf der Schräge in 70 % ihrer Höhe)
const C_HY = (CORRIDOR.y1 - CORRIDOR.y0) / 2, C_HZ = (CORRIDOR.z1 - CORRIDOR.z0) / 2;
const CW_Y = [C_HY * 0.44, C_HY * 0.12, -C_HY * 0.25];
const CH_LZ = C_HZ - C_HZ * 0.38 * 0.3 - 0.3;
const HALL_GLSL = (() => {
  const zc = (HALL.z0 + HALL.z1) / 2;
  const f = (v) => v.toFixed(3);
  const rows = [-37, -29, -21, -14, -7, 7, 14, 21, 29, 37].map((d) => f(zc + d)).join(', ');
  return /* glsl */ `
    uniform vec3 uCam;
    uniform float uGloss, uAO, uHaze, uField, uTop;
    // Echte Bodenspiegelung (Improvements 6b): Bild der gespiegelten Kamera, Projektionsmatrix, an/aus, Texelgröße
    uniform sampler2D uRefl;
    uniform mat4 uReflMat;
    uniform float uReflOn;
    uniform vec2 uReflTexel;
    varying vec3 vHP;
    varying vec3 vHN;
    varying vec3 vWP;
    const float H_XIN = ${f(HALL.x0 + 1.2)}, H_XH = ${f(HALL_MAIN.x1)}, H_Y0 = ${f(HALL.y0)}, H_Y1 = ${f(HALL.y1)};
    const float H_ZC = ${f(zc)}, H_CY1 = ${f(CORRIDOR.y1)}, H_DX = ${f(DOOR.x)};
    const float H_YC = ${f((CORRIDOR.y0 + CORRIDOR.y1) / 2)}, H_CHZ = ${f((CORRIDOR.z1 - CORRIDOR.z0) / 2)};
    const float H_XF0 = ${f(HALL.x0 + 8)}, H_ZB = ${f(HALL.z0 + 12)};
    const float H_ROWS[10] = float[10](${rows});
    // Quadrat ohne pow(): pow() mit negativer Basis ist auf Direct3D NaN (Improvements 6d)
    float hSq(float v) { return v * v; }
    // weiche Rechteck-Kante: 1 innerhalb von halbe Breite h, Übergang ±b
    float hBand(float d, float h, float b) { return 1.0 - smoothstep(h - b, h + b, d); }
    float hRows(float z, float b) {
      float s = 0.0;
      for (int i = 0; i < 10; i++) s += hBand(abs(z - H_ROWS[i]), 0.55, b);
      return min(s, 1.0);
    }
    // Lichtpfützen: helle Zonen um die Lichtleisten an den Spanten und unter dem Lampenband der Galerien
    float hLightField(vec3 P) {
      if (P.x < H_XH) {
        float df = abs(fract((P.x - H_XF0) / 11.0 + 0.5) - 0.5) * 11.0;
        float dz = abs(P.z - H_ZC);
        float wz = smoothstep(28.0, 39.0, dz);
        float a = exp(-df * df / 14.0) * exp(-hSq(P.y - H_Y0 - 8.0) / 50.0) * wz;
        float b = exp(-hSq(P.y - H_Y0 - 23.0) / 18.0) * smoothstep(34.0, 40.0, dz);
        float c = exp(-hSq(P.y - H_Y1 + 3.0) / 6.0) * exp(-df * df / 6.0);
        return clamp(a + 0.7 * b + 0.5 * c, 0.0, 1.0);
      }
      float dr = abs(fract((P.x - H_XH - 8.0) / 6.0 + 0.5) - 0.5) * 6.0;
      return 0.32 + 0.5 * exp(-dr * dr / 3.0);
    }
    // Lichtpfützen auf dem Hallenboden (Improvements 6d): helle Bahnen unter den Reihen der Hängeleuchten
    // (dz ±4, ±17, alle 5,5 Einheiten eine Leuchte) und unter den Querträgerlampen über den äußeren Stellplätzen,
    // dazwischen fällt das Licht ab – wie die hellen und dunkleren Zonen des Bodens in der Vorlage.
    float hFloorPool(vec3 P) {
      if (P.x > H_XH) {
        // Korridor: Pfützen unter den Deckenlampen (dz ±6, alle 4,25)
        float fr = abs(fract((P.x - H_XH - 3.0) / 4.25 + 0.5) - 0.5) * 4.25;
        return exp(-hSq(abs(P.z - H_ZC) - 6.0) / 30.0) * (0.55 + 0.45 * exp(-fr * fr / 3.0)) * step(P.x, H_DX);
      }
      float dz = abs(P.z - H_ZC);
      float fx = abs(fract((P.x - H_XIN - 6.0) / 5.5 + 0.5) - 0.5) * 5.5;
      float bx = 0.6 + 0.4 * exp(-fx * fx / 3.5);
      float a = (exp(-hSq(dz - 4.0) / 16.0) + 0.85 * exp(-hSq(dz - 17.0) / 12.0)) * bx;
      float df = abs(fract((P.x - H_XF0) / 11.0 + 0.5) - 0.5) * 11.0;
      float c = exp(-df * df / 9.0) * smoothstep(21.0, 25.0, dz) * (1.0 - smoothstep(32.0, 37.0, dz));
      return clamp(a + 0.55 * c, 0.0, 1.4);
    }
    // Spiegelung für eine waagrechte Fläche: Strahl gegen Decke, Spanten, Längswände und Stirnseite
    vec3 hFloorRefl(vec3 P, vec3 vd) {
      vec3 R = vec3(vd.x, max(-vd.y, 0.02), vd.z);
      bool corr = P.x > H_XH;
      float L = 0.0;
      // Deckenlampen (nur nahe und steile Blicke treffen die Decke innerhalb der Halle)
      float yL = corr ? H_CY1 - 2.85 : H_Y1 - 0.6;
      float t = (yL - P.y) / R.y;
      vec3 H = P + R * t;
      float bl = 0.12 + t * 0.04;
      if (!corr) {
        float fx = abs(fract((H.x - H_XIN - 3.0) / 6.4 + 0.5) - 0.5) * 6.4;
        L += hBand(fx, 1.2, bl * 2.6) * hRows(H.z, bl) * step(H_XIN + 1.0, H.x) * step(H.x, H_XH - 1.0) / (1.0 + bl * 2.2);
        // Spanten: Lichtleisten an den Stützen und Lampen am Querträger (streifige Spiegelbilder in der Tiefe)
        if (R.x > 0.02) {
          for (int k = 0; k < 6; k++) {
            float te = (H_XF0 + 11.0 * float(k) - P.x) / R.x;
            if (te <= 0.0) continue;
            vec3 E = P + R * te;
            float b = 0.08 + te * 0.025;
            float dzw = abs(E.z - H_ZC);
            float w = 1.0 / (1.0 + b * 2.5);
            L += hBand(abs(dzw - 39.3), 0.25, b) * hBand(abs(E.y - H_Y0 - 8.0), 3.0, b) * w;
            float fz = abs(fract((E.z - H_ZB) / 6.0 + 0.5) - 0.5) * 6.0;
            L += hBand(abs(E.y - H_Y1 + 3.35), 0.15, b) * hBand(fz, 1.2, b) * step(dzw, 30.0) * w;
          }
        }
        // Lampenband über den Galerien an den Längswänden
        if (abs(R.z) > 0.02) {
          float te = (H_ZC + sign(R.z) * 41.5 - P.z) / R.z;
          vec3 E = P + R * te;
          float b = 0.08 + te * 0.025;
          float fx2 = abs(fract((E.x - H_XIN - 5.0) / 5.5 + 0.5) - 0.5) * 5.5;
          L += hBand(abs(E.y - H_Y0 - 25.7), 0.2, b) * hBand(fx2, 1.5, b) * step(E.x, H_XH) / (1.0 + b * 2.5);
        }
      } else {
        float fx = abs(fract((H.x - H_XH - 3.0) / 4.25 + 0.5) - 0.5) * 4.25;
        float dz = abs(H.z - H_ZC);
        L += hBand(fx, 1.0, bl * 2.6) * (hBand(abs(dz - 6.0), 0.5, bl) + 0.8 * hBand(abs(dz - ${f(CH_LZ)}), 0.6, bl)) * step(H.x, H_DX - 2.0) / (1.0 + bl * 2.2);
        // blaue Strichleisten an den Korridorwänden
        if (abs(R.z) > 0.02) {
          float te = (H_ZC + sign(R.z) * (H_CHZ - 0.8) - P.z) / R.z;
          vec3 E = P + R * te;
          float b = 0.06 + te * 0.025;
          float fx2 = abs(fract((E.x - H_XH - 3.2) / 3.8 + 0.5) - 0.5) * 3.8;
          float ys = hBand(abs(E.y - H_YC - ${f(CW_Y[0])}), 0.22, b) + hBand(abs(E.y - H_YC - ${f(CW_Y[1])}), 0.22, b) + hBand(abs(E.y - H_YC - ${f(CW_Y[2])}), 0.22, b);
          L += 0.8 * ys * hBand(fx2, 1.2, b) * step(E.x, H_DX) / (1.0 + b * 2.5);
        }
      }
      // diffuse Umgebung: helle Wände, dunkle Decke
      vec3 col = mix(vec3(0.10, 0.12, 0.155), vec3(0.04, 0.05, 0.065), clamp(R.y * 1.6, 0.0, 1.0));
      col += vec3(0.92, 0.97, 1.05) * L;
      // Stirnseite: aus der Halle der helle Korridor, im Korridor das blaue Kraftfeld
      float xe = corr ? H_DX : H_XH;
      if (R.x > 0.02) {
        float te = (xe - P.x) / R.x;
        vec3 E = P + R * te;
        float be = 0.3 + te * 0.04;
        float hw = corr ? H_CHZ - ${f(FF_MZ)} : H_CHZ;
        float ht = corr ? H_CY1 - ${f(FF_MY)} : H_CY1;
        float inside = hBand(abs(E.z - H_ZC), hw, be) * hBand(E.y, ht, be);
        vec3 pc = corr ? vec3(0.25, 0.55, 0.95) * (0.25 + 0.75 * uField) : vec3(0.4, 0.48, 0.6);
        col += pc * inside / (1.0 + be * 0.5);
        // helle, dunstige Stirnwand der Halle rund um den Durchgang
        if (!corr) col += vec3(0.13, 0.155, 0.2) * (1.0 - inside) * hBand(abs(E.z - H_ZC), 42.0, be) * hBand(E.y - H_Y0, H_Y1 - H_Y0, be);
      }
      return col;
    }
  `;
})();

// Hängt die gebackene Beleuchtung an ein MeshBasicMaterial. U: gemeinsame Uniforms (Kamera in Hallenkoordinaten).
function hallShade(mat, U, { gloss = 0, ao = 1, haze = 1, top = 0.15 } = {}) {
  const own = { uGloss: { value: gloss }, uAO: { value: ao }, uHaze: { value: haze }, uTop: { value: top } };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, own, { uCam: U.uCam, uToHall: U.uToHall, uField: U.uField, uRefl: U.uRefl, uReflMat: U.uReflMat, uReflOn: U.uReflOn, uReflTexel: U.uReflTexel });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uToHall;\nvarying vec3 vHP;\nvarying vec3 vHN;\nvarying vec3 vWP;')
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        vec4 hwp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          hwp = instanceMatrix * hwp;
        #endif
        vWP = (modelMatrix * hwp).xyz;
        vHP = (uToHall * vec4(vWP, 1.0)).xyz;
        vec3 hn = normal;
        #ifdef USE_INSTANCING
          hn = mat3(instanceMatrix) * hn;
        #endif
        vHN = mat3(uToHall * modelMatrix) * hn;`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + HALL_GLSL)
      .replace(
        '#include <opaque_fragment>',
        `{
          vec3 V = vHP - uCam;
          float dist = length(V);
          vec3 vd = V / max(dist, 1e-3);
          // Kontakt-Verdunkelung: unten an Wänden/Aufbauten, Boden an den Längswänden, dunklere Deckenzone
          float hb = vHP.y - H_Y0;
          // Flächenschattierung wie unter einem hellen Lampenhimmel: Oberseiten hell, Flanken dunkler,
          // Unterseiten dunkel; zur Startposition (−X) gewandte Flächen etwas heller → plastische Kästen
          vec3 hn = normalize(vHN) * (gl_FrontFacing ? 1.0 : -1.0);
          // Kontakt-Verdunkelung nur für Wandfüße und Aufbauten, nicht für den Boden selbst (Improvements 6c:
          // der Boden war nur halb so hell wie in der Vorlage)
          float occ = mix(mix(0.55, 1.0, smoothstep(0.0, 3.5, hb)), 1.0, step(0.9, hn.y) * step(hb, 0.25)) * mix(0.8, 1.0, smoothstep(H_Y1 - 1.0, H_Y1 - 9.0, vHP.y));
          float edge = mix(0.8, 1.0, 1.0 - smoothstep(26.0, 41.0, abs(vHP.z - H_ZC)));
          float shade = clamp(0.72 + 0.28 * hn.y + 0.16 * max(-hn.x, 0.0) - 0.06 * max(hn.x, 0.0), 0.38, 1.0);
          float pool = 0.52 + 0.8 * hLightField(vHP);
          // Improvements 6d: dunkle Hallendecke wie in der Vorlage (dort Decke ~50 von 255 bei hellen Einzellampen):
          // alles oberhalb der Galerien läuft zur Decke hin auf uTop ab (Fachwerk mit höherem uTop bleibt als helles
          // Gerüst vor der dunklen Decke lesbar); Lampen (uAO = 0) bleiben voll hell → starker Hell-Dunkel-Kontrast
          float top = smoothstep(H_Y0 + 11.0, H_Y1 - 4.0, vHP.y) * step(vHP.x, H_XH + 0.5);
          float isFloor = step(0.9, hn.y) * step(hb, 0.25);
          outgoingLight *= mix(1.0, occ * shade * (hb < 0.25 ? edge : pool) * mix(1.0, uTop, top), uAO);
          if (uGloss > 0.0) {
            float c = clamp(-vd.y, 0.0, 1.0);
            float F = (0.12 + 0.88 * pow(1.0 - c, 5.0)) * uGloss;
            vec3 refl;
            if (uReflOn > 0.5) {
              // Echtes Spiegelbild: projektiv nachgeschlagen, mit vertikal verwischten Abgriffen wie auf
              // poliertem, leicht welligem Stahl (Lichter ziehen kurze Streifen nach unten). Leichte Wellung
              // aus den Hallenkoordinaten, damit der Boden nicht wie ein perfekter Spiegel wirkt.
              vec4 rc = uReflMat * vec4(vWP, 1.0);
              vec2 ruv = rc.xy / rc.w;
              ruv += vec2(sin(vHP.x * 1.7 + vHP.z * 0.6), sin(vHP.z * 1.3 - vHP.x * 0.4)) * uReflTexel * 1.4;
              float spread = 1.6 + min(dist * 0.05, 4.0);
              vec2 st = vec2(uReflTexel.x * 0.6, uReflTexel.y * spread);
              refl = texture2D(uRefl, ruv).rgb * 0.3
                + (texture2D(uRefl, ruv + st).rgb + texture2D(uRefl, ruv - st).rgb) * 0.2
                + (texture2D(uRefl, ruv + vec2(-st.x, 2.6 * st.y)).rgb + texture2D(uRefl, ruv - vec2(-st.x, 2.6 * st.y)).rgb) * 0.15;
              // etwas Grundhelligkeit (gestreutes Hallenlicht): polierter Stahl, kein schwarzer Spiegel
              refl = refl * vec3(0.82, 0.85, 0.88) + vec3(0.07, 0.075, 0.08);
            } else {
              refl = hFloorRefl(vHP, vd);
            }
            outgoingLight = outgoingLight * (1.0 - 0.45 * min(F, 1.0)) + refl * F;
            outgoingLight = min(outgoingLight, vec3(0.9));
          }
          // Lichtpfützen auf dem Boden (Improvements 6d): diffuses Lampenlicht kommt zum Spiegelbild hinzu, damit
          // der Boden unter den Leuchtenreihen hell wird und dazwischen sichtbar abfällt (die dunkle Decke im
          // Spiegelbild allein machte den Boden sonst dunkler)
          outgoingLight += vec3(0.12, 0.128, 0.143) * (1.45 * hFloorPool(vHP)) * isFloor * uAO;
          // Dunst in der Tiefe: kühles, helles Graublau
          float hz = (1.0 - exp(-max(dist - 18.0, 0.0) * 0.01)) * 0.34 * uHaze;
          outgoingLight = mix(outgoingLight, vec3(0.29, 0.31, 0.35) * mix(1.0, 0.4, top), hz * mix(1.0, 0.6, top));
        }
        #include <opaque_fragment>`,
      );
  };
  mat.customProgramCacheKey = () => 'hallShade';
  return mat;
}

// ---------- Echte Bodenspiegelung (Improvements 6b) ----------
// Ein gemeinsamer Puffer für alle Hallen (immer nur die Halle mit der Kamera wird gespiegelt). Die Szene wird aus
// einer an der Bodenebene gespiegelten Kamera in halber Auflösung gezeichnet; eine schräge Nahebene (wie
// three/examples Reflector) schneidet alles unter dem Boden ab. Der Boden schlägt das Bild projektiv nach.
const _R = {
  rt: null,
  dummy: null,
  cam: new THREE.PerspectiveCamera(),
  mat: new THREE.Matrix4(),
  n: new THREE.Vector3(),
  p: new THREE.Vector3(),
  c: new THREE.Vector3(),
  v: new THREE.Vector3(),
  la: new THREE.Vector3(),
  t: new THREE.Vector3(),
  rot: new THREE.Matrix4(),
  plane: new THREE.Plane(),
  clip: new THREE.Vector4(),
  q: new THREE.Vector4(),
  size: new THREE.Vector2(),
};
function reflDummy() {
  if (!_R.dummy) {
    _R.dummy = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    _R.dummy.needsUpdate = true;
  }
  return _R.dummy;
}
function reflTarget(renderer, scale) {
  renderer.getDrawingBufferSize(_R.size);
  const w = Math.max(16, Math.round(_R.size.x * scale)), h = Math.max(16, Math.round(_R.size.y * scale));
  if (!_R.rt) {
    _R.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: true });
    _R.rt.texture.generateMipmaps = false;
  } else if (_R.rt.width !== w || _R.rt.height !== h) _R.rt.setSize(w, h);
  return _R.rt;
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
  // Licht, Spiegelung und Dunst kommen aus hallShade (gebacken im Shader). Die Werte sind linear und
  // bleiben unter der Bloom-Schwelle.
  const HU = {
    uCam: { value: new THREE.Vector3() }, uToHall: { value: new THREE.Matrix4() }, uField: { value: 1 },
    uRefl: { value: reflDummy() }, uReflMat: { value: new THREE.Matrix4() }, uReflOn: { value: 0 }, uReflTexel: { value: new THREE.Vector2(1 / 640, 1 / 360) },
  };
  const basic = (r, gg, b, map, opt) => {
    const m = new THREE.MeshBasicMaterial({ map: map || null, side: THREE.DoubleSide });
    m.color.setRGB(r, gg, b);
    return hallShade(m, HU, opt);
  };
  const LAMP = { ao: 0, haze: 0.45 };
  const wall = basic(0.46, 0.485, 0.53, wallTexture());
  const ceil = basic(0.26, 0.28, 0.32, wallTexture());
  const floorMat = basic(0.6, 0.61, 0.64, floorTexture(), { gloss: 0.85 });
  const grate = basic(0.36, 0.38, 0.42, grateTexture(), { gloss: 0.9 });
  const steel = basic(0.3, 0.32, 0.36);
  const darkSteel = basic(0.08, 0.09, 0.115);
  const midSteel = basic(0.22, 0.235, 0.26);
  const yellow = basic(0.44, 0.31, 0.1);
  const frameMat = basic(0.5, 0.53, 0.58, beamTexture());
  const lineMat = basic(0.5, 0.35, 0.1, null, { gloss: 1.0 });
  const hazard = basic(0.72, 0.72, 0.74, hazardTexture());
  const hazardFloor = basic(0.62, 0.62, 0.65, hazardTexture(), { gloss: 1.0 });
  const lamp = basic(1.15, 1.2, 1.3, null, LAMP);
  const lampBlue = basic(0.7, 0.9, 1.25, null, LAMP);
  const guide = basic(0.2, 0.55, 0.85, null, LAMP);
  const emitter = basic(0.2, 0.5, 0.72, null, LAMP);
  const white = basic(0.5, 0.55, 0.6, null, { gloss: 1.0 });
  const pipeMat = basic(0.34, 0.36, 0.4);
  // Fachwerk unter der Decke (Improvements 6d): heller Stahl, der von der Deckenverdunkelung nur wenig abbekommt,
  // damit das Gerüst vor der dunklen Decke hell hervortritt wie in der Vorlage
  const truss = basic(0.46, 0.48, 0.53, beamTexture(), { top: 0.6 });
  const trussDark = basic(0.2, 0.215, 0.24, null, { top: 0.7 });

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
  // Träger zwischen zwei beliebigen Punkten (Fachwerkstäbe), quadratischer Querschnitt t
  const _bq = new THREE.Quaternion(), _bz = new THREE.Vector3(0, 0, 1), _bd = new THREE.Vector3();
  const beam3 = (mat, a, b, t) => {
    _bd.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const L = _bd.length();
    if (L < 0.01) return;
    const geo = boxGeo(t, t, L + t * 0.3);
    geo.applyQuaternion(_bq.setFromUnitVectors(_bz, _bd.normalize()));
    geo.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    put(mat, geo);
  };
  const octPts = (za, zb, ya, yb, cz, cy) => [
    [za + cz, yb], [zb - cz, yb], [zb, yb - cy], [zb, ya + cy], [zb - cz, ya], [za + cz, ya], [za, ya + cy], [za, yb - cy],
  ];
  const corrOct = octPts(C.z0, C.z1, C.y0, C.y1, czC, cyC);
  // Halle: unten rechteckig, oben abgeschrägt wie die Hallen der Vorlage
  const hc = 9;
  const hallPts = [[z0, y0], [z0, y1 - hc], [z0 + hc * 1.3, y1], [z1 - hc * 1.3, y1], [z1, y1 - hc], [z1, y0]];
  // Spanten der Halle achteckig wie in der Vorlage: zusätzlich ein Knie am Boden
  const kz = 3.2, ky = 4.2;
  const framePts = [[z0 + kz, y0], [z0, y0 + ky], ...hallPts.slice(1, 5), [z1, y0 + ky], [z1 - kz, y0]];
  const hallCen = [zc, (y0 + y1) / 2];

  // =============== HALLE ===============
  // Boden, Decke, Seitenwände, Rückwand
  box(floorMat, [xIn, y0 - 1.1, z0], [xH, y0, z1], 18);
  box(ceil, [xIn, y1, z0 + hc], [xH, y1 + 1.3, z1 - hc], 16);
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
  // Gliederung der Stirnwand (Improvements 6c): seit der Korridor schmal ist, blieb um den Durchgang eine große,
  // gleichförmige Wand. Wie in der Vorlage: Stützen mit Ocker-Kante, ein Querträger mit Lampen über dem Portal,
  // ein beleuchtetes Fensterband (Leitstand) darüber und dunkle Felder zwischen den Stützen.
  {
    const xw = xH - 0.2;
    const pz = [hz + 5, hz + 14, hz + 24];
    for (const s of [-1, 1]) {
      for (const [k, d] of pz.entries()) {
        const z = zc + s * d;
        box(steel, [xw - 2.2, y0, z - 1.4], [xw, y1, z + 1.4], 9);
        box(darkSteel, [xw - 2.6, y0, z - 0.5], [xw - 2.2, y1, z + 0.5]);
        if (k !== 1) box(yellow, [xw - 2.3, y0 + 2, z - s * 1.45 - 0.08], [xw - 0.3, y0 + 9, z - s * 1.45 + 0.08]);
        box(lamp, [xw - 2.5, y0 + 10, z - 0.25], [xw - 2.3, y0 + 15, z + 0.25]);
      }
      // dunkle Rücksprünge zwischen den Stützen
      for (let k = 0; k < pz.length - 1; k++) {
        const za = zc + s * (pz[k] + 1.4), zb = zc + s * (pz[k + 1] - 1.4);
        box(darkSteel, [xw - 0.6, y0 + 3, Math.min(za, zb)], [xw, C.y1 + 4, Math.max(za, zb)]);
        // Leitungen quer durch das dunkle Feld (wie die Rohrbündel der Vorlage)
        for (const yy of [y0 + 6, y0 + 9.5, y0 + 13]) box(pipeMat, [xw - 1.3, yy - 0.3, Math.min(za, zb)], [xw - 0.7, yy + 0.3, Math.max(za, zb)]);
        box(darkSteel, [xw - 0.9, C.y1 + 4, Math.min(za, zb)], [xw, C.y1 + 5, Math.max(za, zb)]);
      }
    }
    // Querträger über dem Portal mit Lampenreihe
    box(frameMat, [xw - 3, C.y1 + 5, zc - hz - 26], [xw, C.y1 + 7, zc + hz + 26], 9);
    box(yellow, [xw - 3.05, C.y1 + 4.85, zc - hz - 26], [xw - 2.9, C.y1 + 5.1, zc + hz + 26]);
    for (let z = zc - hz - 22; z <= zc + hz + 22; z += 5.5) box(lamp, [xw - 3.1, C.y1 + 4.6, z - 0.9], [xw - 2.6, C.y1 + 4.85, z + 0.9]);
    // Leitstand: Fensterband mit Sprossen über dem Querträger
    const yw0 = C.y1 + 8.5, yw1 = Math.min(y1 - 3, C.y1 + 11.5);
    box(darkSteel, [xw - 1.2, yw0 - 0.6, zc - 14], [xw, yw1 + 0.6, zc + 14]);
    box(lampBlue, [xw - 1.25, yw0, zc - 13.4], [xw - 1.15, yw1, zc + 13.4]);
    for (let z = zc - 13.4; z <= zc + 13.5; z += 3.35) box(darkSteel, [xw - 1.5, yw0, z - 0.18], [xw - 1.1, yw1, z + 0.18]);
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
    poly(frameMat, x - 0.8, x + 0.8, framePts, 2.6, 1.3, 9, false, hallCen);
    poly(darkSteel, x - 0.5, x + 0.5, framePts, 1.0, 3.1, 0, false, hallCen);
    poly(frameMat, x - 0.3, x + 0.3, framePts, 0.8, 3.9, 9, false, hallCen);
    // dezente Ocker-Akzente nur an den oberen Schrägen und den Bodenknien
    if (k % 2 === 0) for (const [i, j] of [[2, 3], [4, 5], [0, 1], [6, 7]]) bar(yellow, x - 0.9, x + 0.9, framePts[i], framePts[j], 0.14, 2.65, 0, hallCen);
    // Fußplatte mit Warnstreifen
    for (const s of [-1, 1]) {
      const zk = s < 0 ? z0 + kz + 0.3 : z1 - kz - 0.3;
      box(hazardFloor, [x - 1.1, y0, zk - 0.5], [x + 1.1, y0 + 0.12, zk + 0.5], 1.0);
    }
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

  // Fachwerk unter der Decke: an jedem Spant ein Binder (Ober-/Untergurt mit Diagonalen), dazwischen
  // Längsträger mit Diagonalen. Gibt der Decke die verschachtelte Tiefe der Vorlage.
  const yTop = y1 - 2.7, yBot = y1 - 6.2;
  const zA = z0 + hc * 1.3 + 1, zB = z1 - hc * 1.3 - 1;
  for (const x of frames) {
    box(truss, [x - 0.45, yBot - 0.45, zA], [x + 0.45, yBot + 0.45, zB], 5);
    box(truss, [x - 0.4, yTop - 0.4, zA], [x + 0.4, yTop + 0.4, zB], 5);
    const n = 10, dzs = (zB - zA) / n;
    for (let i = 0; i < n; i++) {
      const za = zA + i * dzs, zb = za + dzs;
      beam3(truss, [x, i % 2 ? yTop : yBot, za], [x, i % 2 ? yBot : yTop, zb], 0.42);
      beam3(trussDark, [x, yBot, za], [x, yTop, za], 0.3);
    }
  }
  for (const dz of [-24, -10.5, 10.5, 24]) {
    const z = zc + dz;
    box(trussDark, [xIn + 2, yTop - 0.35, z - 0.35], [xH - 2, yTop + 0.35, z + 0.35]);
    box(truss, [xIn + 2, yBot - 0.4, z - 0.4], [xH - 2, yBot + 0.4, z + 0.4], 5);
    for (let k = 0; k < frames.length - 1; k++) {
      const xa = frames[k], xb = frames[k + 1], xm = (xa + xb) / 2;
      beam3(truss, [xa, yBot, z], [xm, yTop, z], 0.36);
      beam3(truss, [xm, yTop, z], [xb, yBot, z], 0.36);
    }
  }
  // Hängeleuchten: Leuchtbalken unter dem Fachwerk (aus der tiefen Startposition sichtbar)
  for (const dz of [-17, -4, 4, 17]) {
    const z = zc + dz;
    for (let x = xIn + 6; x < xH - 3; x += 5.5) {
      const yl = yBot - 2.4;
      box(midSteel, [x - 0.05, yl + 0.3, z - 0.05], [x + 0.05, yBot, z + 0.05]);
      box(darkSteel, [x - 1.6, yl, z - 0.45], [x + 1.6, yl + 0.32, z + 0.45]);
      box(lamp, [x - 1.45, yl - 0.08, z - 0.3], [x + 1.45, yl, z + 0.3]);
    }
  }

  // Gestaffelte Portalrahmen vor dem Durchgang zum Korridor: mehrere achteckige Rahmen hintereinander,
  // jeder etwas größer und weiter in der Halle, mit dunklen Rücksprüngen dazwischen
  for (let k = 1; k <= 3; k++) {
    const xk = xH - 3.4 - k * 2.4;
    const ez = 2.4 * k, ey = 1.7 * k;
    const pts = octPts(C.z0 - ez, C.z1 + ez, y0, C.y1 + ey, czC + ez * 0.6, cyC + ey * 0.6);
    const open = [...pts.slice(5), ...pts.slice(0, 5)];
    poly(k % 2 ? frameMat : steel, xk - 0.8, xk + 0.8, open, 2.2, 1.1, 9);
    poly(darkSteel, xk + 0.8, xk + 2.2, open, 1.4, 1.6, 0);
    if (k === 2) for (const i of [2, 4]) bar(yellow, xk - 0.85, xk + 0.85, open[i], open[i + 1], 0.12, 2.25, 0);
  }

  // Deckenlampen-Raster: sechs Reihen kleiner heller Leuchten, dunkle Träger dazwischen
  for (const dz of [-37, -29, -21, -14, -7, 7, 14, 21, 29, 37]) {
    const z = zc + dz;
    const yl = y1 - (Math.abs(dz) > 32 ? 3.2 : 0);
    box(darkSteel, [xIn + 2, yl - 0.25, z - 1.3], [xH - 1, yl, z + 1.3]);
    // Improvements 6d: halb so dicht wie zuvor (6,4 statt 3,2) – die Vorlage hat einzelne helle Lampen vor dunkler Decke
    for (let x = xIn + 3; x < xH - 2; x += 6.4) box(lamp, [x - 1.2, yl - 0.5, z - 0.5], [x + 1.2, yl - 0.2, z + 0.5]);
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

  // Rohrleitungen an den Längswänden unter der Galerie, mit Schellen
  {
    const len = xH - xIn - 2;
    for (const s of [-1, 1]) {
      const zw = s < 0 ? z0 : z1;
      [[6.7, 0.32, 1.0], [7.5, 0.22, 1.1], [8.2, 0.42, 1.3]].forEach(([yy, rad, dz]) => {
        const geo = new THREE.CylinderGeometry(rad, rad, len, 10, 1, true);
        geo.rotateZ(Math.PI / 2);
        geo.translate(xIn + 1 + len / 2, y0 + yy, zw - s * dz);
        put(pipeMat, geo);
      });
      for (let x = xIn + 3; x < xH - 2; x += 4.4) box(darkSteel, [x - 0.15, y0 + 6.2, Math.min(zw, zw - s * 1.8)], [x + 0.15, y0 + 8.8, Math.max(zw, zw - s * 1.8)]);
    }
  }

  // Kran: Schienen an den Längswänden, Brücke quer über die Halle, Laufkatze
  for (const z of [z0 + 6, z1 - 6]) { box(frameMat, [xIn + 10, y1 - 6.8, z - 0.6], [xH - 4, y1 - 5.6, z + 0.6], 5); box(yellow, [xIn + 10, y1 - 5.6, z - 0.6], [xH - 4, y1 - 5.45, z + 0.6]); }
  box(frameMat, [-6, y1 - 7.4, z0 + 5], [-3, y1 - 5.8, z1 - 5], 5);
  box(yellow, [-6, y1 - 7.55, z0 + 5], [-3, y1 - 7.4, z1 - 5]);
  box(darkSteel, [-5.4, y1 - 10.4, zc - 2], [-3.6, y1 - 7.4, zc + 2]);
  box(lamp, [-5.4, y1 - 10.7, zc - 1.2], [-3.6, y1 - 10.4, zc + 1.2]);

  // Boden: Leitlinien, Warnstreifen, Gitterbahnen, Stellplatz-Markierungen
  const lane = 12;
  for (const dz of [-15, -10.5, 10.5, 15]) {
    for (let x = xIn + 3; x < xH - 3; x += 9) box(white, [x, y0, zc + dz - 0.1], [x + 4, y0 + 0.07, zc + dz + 0.1]);
  }
  for (const dz of [-lane, lane]) {
    box(lineMat, [xIn, y0, zc + dz - 0.14], [xH, y0 + 0.09, zc + dz + 0.14]);
    box(hazardFloor, [xIn + 2, y0, zc + dz * 1.17 - 0.6], [xH - 2, y0 + 0.1, zc + dz * 1.17 + 0.6], 1.2);
  }
  for (const dz of [-6, 6]) box(grate, [xIn + 3, y0, zc + dz - 1.1], [xH + 8, y0 + 0.08, zc + dz + 1.1], 2.6);
  // Lüftungsgitter in kurzen Feldern entlang der Mittelbahn (dunkle Gitterreihen der Vorlage)
  for (const dz of [-3.6, 3.6]) for (let x = xIn + 4; x < xH - 2; x += 4.2) box(grate, [x, y0, zc + dz - 0.7], [x + 2.6, y0 + 0.08, zc + dz + 0.7], 2.6);
  for (const dz of [-8.5, 8.5]) box(lineMat, [xIn, y0, zc + dz - 0.1], [xH, y0 + 0.09, zc + dz + 0.1]);
  for (let x = xIn + 3; x < xH; x += 10) box(lineMat, [x, y0, zc - 0.1], [x + 5, y0 + 0.1, zc + 0.1]);
  for (let x = xIn + 2; x < xH; x += 9) box(guide, [x, y0 + 0.08, zc - 0.45], [x + 2.2, y0 + 0.16, zc + 0.45]);

  // Geparkte Jäger: vier Reihen (zwei je Seite) direkt auf dem Boden, Nase zum Korridor. Die äußere Reihe
  // steht um einen halben Stellplatz versetzt, damit sie zwischen der inneren hindurch zu sehen ist.
  // Die Mittelbahn (zc ± 10) bleibt frei für Spieler und Flügelmänner.
  const rowZ = [zc - 28, zc - 17, zc + 17, zc + 28];
  const slotX = [];
  for (let x = x0 + 11; x < xH - 5; x += 10.5) slotX.push(x);
  const rg = rng(23);
  const parked = [];
  for (const z of rowZ) {
    const off = Math.abs(z - zc) > 22 ? 5.25 : 0;
    for (const x0s of slotX) {
      const x = x0s + off;
      if (x > xH - 6) continue;
      if (rg() > 0.08) parked.push([x + (rg() - 0.5) * 1.2, z + (rg() - 0.5) * 0.8]);
      // Stellplatz: gelbe Rahmenlinien, Warnstreifen an der Bugseite
      box(lineMat, [x - 5.1, y0, z - 4.9], [x + 5.1, y0 + 0.09, z - 4.75]);
      box(lineMat, [x - 5.1, y0, z + 4.75], [x + 5.1, y0 + 0.09, z + 4.9]);
      box(hazardFloor, [x + 4.4, y0, z - 4.75], [x + 5.1, y0 + 0.1, z + 4.75], 0.9);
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

  // Wartungsgerät an den Stellplätzen (Improvements 6d): wie in der Vorlage steht neben jedem Jäger Gerät –
  // Bremsklötze an den Rädern, abwechselnd ein Bodenstromwagen mit Kabel zum Rumpf oder ein Werkzeugwagen, dazu
  // einzelne Schlepper und Tankwagen in den Lücken. Alles statische Kästen in den vorhandenen Material-Gruppen
  // (keine zusätzlichen Draw-Calls); flach genug, dass die startende Staffel darüber hinweg steigt.
  const service = [];
  {
    const scP = 1 / CONFIG.scale.carrier;
    const r = rng(61);
    parked.forEach(([x, z], i) => {
      const so = z > zc ? 1 : -1; // Seite zur Außenwand
      // Bremsklötze vor/hinter Bug- und Haupträdern
      for (const [wx, wz] of [[3.55, 0], [-2.6, -1.4], [-2.6, 1.4]]) {
        const cx = x + wx * scP, cz = z + wz * scP;
        for (const d of [-0.42, 0.42]) box(yellow, [cx + d - 0.14, y0, cz - 0.22], [cx + d + 0.14, y0 + 0.2, cz + 0.22]);
      }
      // Gerät in der Lücke hinter dem Jäger (Richtung −X), zur Außenseite versetzt
      const gx = x - 4.9, gz = z + so * (1.2 + r() * 1.2);
      const kind = i % 3;
      if (kind === 0) {
        // Bodenstromwagen: Gehäuse mit Lüftergitter, gelbem Band, Rädern und Kabel zum Rumpf
        box(steel, [gx - 0.7, y0 + 0.25, gz - 0.55], [gx + 0.7, y0 + 1.25, gz + 0.55]);
        box(grate, [gx - 0.55, y0 + 0.45, gz - 0.58], [gx + 0.55, y0 + 1.05, gz - 0.55], 0.8);
        box(yellow, [gx - 0.72, y0 + 1.25, gz - 0.57], [gx + 0.72, y0 + 1.37, gz + 0.57]);
        box(darkSteel, [gx - 0.75, y0, gz - 0.6], [gx + 0.75, y0 + 0.25, gz + 0.6]);
        box(guide, [gx + 0.45, y0 + 1.37, gz - 0.12], [gx + 0.6, y0 + 1.45, gz + 0.12]);
        beam3(darkSteel, [gx + 0.7, y0 + 0.6, gz], [gx + 1.6, y0 + 0.05, z + so * 0.6], 0.09);
        beam3(darkSteel, [gx + 1.6, y0 + 0.05, z + so * 0.6], [x - 1.2, y0 + 0.05, z + so * 0.6], 0.09);
        beam3(darkSteel, [x - 1.2, y0 + 0.05, z + so * 0.6], [x - 0.9, y0 + GEAR_HEIGHT * scP - 0.3, z + so * 0.4], 0.09);
      } else if (kind === 1) {
        // Werkzeugwagen: Schubladenschrank mit Griffleisten und aufgesetzter Kiste
        box(midSteel, [gx - 0.45, y0 + 0.15, gz - 0.35], [gx + 0.45, y0 + 1.1, gz + 0.35]);
        for (let k = 0; k < 4; k++) box(darkSteel, [gx - 0.47, y0 + 0.3 + k * 0.2, gz - 0.3], [gx - 0.44, y0 + 0.33 + k * 0.2, gz + 0.3]);
        box(yellow, [gx - 0.3, y0 + 1.1, gz - 0.25], [gx + 0.3, y0 + 1.35, gz + 0.25]);
        box(darkSteel, [gx - 0.45, y0, gz - 0.35], [gx + 0.45, y0 + 0.15, gz + 0.35]);
      } else {
        // Leiter-/Arbeitspodest: niedriges Gestell mit Trittstufen und gelbem Geländer
        box(frameMat, [gx - 0.6, y0, gz - 0.45], [gx + 0.6, y0 + 0.9, gz + 0.45], 2);
        for (let k = 0; k < 3; k++) box(grate, [gx - 0.6 - (k + 1) * 0.3, y0, gz - 0.4], [gx - 0.6 - k * 0.3, y0 + 0.9 - (k + 1) * 0.28, gz + 0.4], 0.8);
        for (const d of [-0.42, 0.42]) box(yellow, [gx - 0.05, y0 + 0.9, gz + d - 0.04], [gx + 0.05, y0 + 1.7, gz + d + 0.04]);
        box(yellow, [gx - 0.58, y0 + 1.65, gz - 0.46], [gx + 0.58, y0 + 1.72, gz + 0.46]);
      }
      service.push([gx - 1.6, gz - 0.7, gx + 1.6, gz + 0.7, 1.8]);
    });
    // Schlepper und Tankwagen zwischen den inneren Reihen und der Mittelbahn (vor den Stellplätzen)
    for (const [x, z] of parked) {
      // erst hinter den Startplätzen der Staffel (x ≥ −42 … −20 belegt), damit beim Abheben nichts im Weg steht
      if (Math.abs(z - zc) > 22 || x < -14 || r() > 0.5) continue;
      const tx = x + 1, tz = zc + Math.sign(z - zc) * 12.4;
      box(yellow, [tx - 1.3, y0 + 0.3, tz - 0.7], [tx + 1.3, y0 + 0.95, tz + 0.7]);
      box(darkSteel, [tx - 1.35, y0, tz - 0.75], [tx + 1.35, y0 + 0.3, tz + 0.75]);
      box(midSteel, [tx - 1.1, y0 + 0.95, tz - 0.6], [tx - 0.2, y0 + 1.6, tz + 0.6]);
      box(hazard, [tx + 1.3, y0 + 0.35, tz - 0.7], [tx + 1.35, y0 + 0.75, tz + 0.7], 0.8);
      box(lamp, [tx + 1.32, y0 + 0.75, tz - 0.55], [tx + 1.37, y0 + 0.85, tz - 0.35]);
      box(lamp, [tx + 1.32, y0 + 0.75, tz + 0.35], [tx + 1.37, y0 + 0.85, tz + 0.55]);
      service.push([tx - 1.4, tz - 0.8, tx + 1.4, tz + 0.8, 1.7]);
    }
  }

  // Modellierte Wanddetails (Improvements 6b): Kästen, Schaltschränke, Lüftergitter und kleine Signallichter, die
  // aus den Wänden ragen, statt nur als Textur. Alles landet in den vorhandenen Material-Gruppen (keine
  // zusätzlichen Draw-Calls). Wand bei zw, s wie bei den Galerien (−1: Wand z0, +1: Wand z1), innen = −s.
  const gr = rng(77);
  const greebleMats = [steel, midSteel, darkSteel, frameMat, steel, midSteel];
  const greeble = (xa, xb, ya, yb, zw, s, maxD = 0.6) => {
    let x = xa;
    while (x < xb - 0.5) {
      const xe = Math.min(xb, x + 0.8 + gr() * 2.8);
      let y = ya;
      while (y < yb - 0.35) {
        const ye = Math.min(yb, y + 0.45 + gr() * Math.max(0.6, (yb - ya) * 0.55));
        const d = 0.12 + gr() * maxD;
        const r = gr();
        if (r > 0.14) {
          const za = zw - s * 0.02, zb = zw - s * d;
          const mt = greebleMats[Math.floor(gr() * greebleMats.length)];
          box(mt, [x + 0.05, y + 0.05, Math.min(za, zb)], [xe - 0.05, ye - 0.05, Math.max(za, zb)]);
          const zf = zw - s * (d + 0.04);
          const fw = xe - x, fh = ye - y;
          if (r > 0.8 && fw > 1 && fh > 0.6) {
            // Lüftergitter auf der Front
            box(grate, [x + 0.25, y + 0.2, Math.min(zf, zf + s * 0.06)], [xe - 0.25, ye - 0.2, Math.max(zf, zf + s * 0.06)], 1.2);
          } else if (r > 0.62 && fh > 0.5) {
            // zweite, kleinere Stufe (Deckel, Anschlusskasten)
            const d2 = d + 0.1 + gr() * 0.25;
            const zc2 = zw - s * d2;
            box(greebleMats[Math.floor(gr() * greebleMats.length)], [x + fw * 0.25, y + fh * 0.25, Math.min(zf, zc2)], [xe - fw * 0.25, ye - fh * 0.25, Math.max(zf, zc2)]);
          } else if (r > 0.5 && r < 0.56) {
            // Signallicht
            const ly = (y + ye) / 2;
            box(gr() < 0.6 ? guide : lamp, [x + 0.2, ly - 0.08, Math.min(zf, zf - s * 0.05)], [x + 0.45, ly + 0.08, Math.max(zf, zf - s * 0.05)]);
          }
        }
        y = ye;
      }
      x = xe;
    }
  };
  for (const s of [-1, 1]) {
    const zw = s < 0 ? z0 : z1;
    for (let k = 0; k < frames.length - 1; k++) {
      const xa = frames[k] + 1.4, xb = frames[k + 1] - 1.4, xm = (frames[k] + frames[k + 1]) / 2;
      // obere Wand über der Galerie, unter und über dem Lampenband
      greeble(xa, xb, gy + 9.7, gy + 12.3, zw, s, 0.5);
      greeble(xa, xb, gy + 13.2, y1 - hc - 0.3, zw, s, 0.6);
      // unter der Galerie zwischen Rohren und Galerieträger, und neben der Schalttafel
      greeble(xa, xb, y0 + 8.9, gy - 1.3, zw, s, 0.45);
      greeble(xa, xm - 3.7, y0 + 0.2, y0 + 6.2, zw, s, 0.9);
      greeble(xm + 3.7, xb, y0 + 0.2, y0 + 6.2, zw, s, 0.9);
    }
    // senkrechte Leitungsbündel an jedem Spant zwischen Boden und Galerie
    for (const x of frames) {
      for (const dx of [-1.15, 1.15]) {
        const geo = new THREE.CylinderGeometry(0.16, 0.16, gy - y0 - 1.3, 8, 1, true);
        geo.translate(x + dx, (y0 + gy - 1.3) / 2, zw - s * 0.45);
        put(pipeMat, geo);
      }
    }
  }
  // Rückwand neben dem großen Schott
  for (const [za, zb] of [[z0 + 3, zc - 15.5], [zc + 15.5, z1 - 3]]) {
    const geoX = x0 + 1.9;
    let z = za;
    while (z < zb - 0.6) {
      const ze = Math.min(zb, z + 1 + gr() * 3);
      let y = y0 + 0.4;
      while (y < y1 - 4) {
        const ye = Math.min(y1 - 4, y + 0.8 + gr() * 4);
        const d = 0.15 + gr() * 0.6;
        if (gr() > 0.18) box(greebleMats[Math.floor(gr() * greebleMats.length)], [geoX, y + 0.05, z + 0.05], [geoX + d, ye - 0.05, ze - 0.05]);
        y = ye;
      }
      z = ze;
    }
  }

  // =============== KORRIDOR ===============
  // Achteckiger Tunnel mit Plattenwänden, Spanten, gelben Streben, Deckenlichtern, Bodenlinien
  poly(wall, xH, xOut, corrOct, 1.3, -0.65, 14, true);
  box(floorMat, [xH, C.y0 - 1.1, C.z0 + czC], [xOut, C.y0, C.z1 - czC], 18);
  box(darkSteel, [xH, C.y1, C.z0 + czC], [xOut, C.y1 + 1.3, C.z1 - czC]);
  // Spanten ohne Bodenstück: der Korridorboden läuft glatt durch wie in der Vorlage
  const ribPts = [...corrOct.slice(5), ...corrOct.slice(0, 5)];
  const ribs = [];
  for (let x = xH + 6; x < xOut - 3; x += 6) ribs.push(x);
  ribs.forEach((x, k) => {
    poly(frameMat, x - 0.7, x + 0.7, ribPts, 2.4, 1.2, 9);
    poly(darkSteel, x - 0.45, x + 0.45, ribPts, 1.4, 3.1, 0);
    poly(frameMat, x - 0.35, x + 0.35, ribPts, 1.0, 4.3, 9);
    if (k % 3 === 0) for (const i of [0, 2, 4, 6]) bar(yellow, x - 0.8, x + 0.8, ribPts[i], ribPts[i + 1], 0.14, 2.5, 0);
    // gelbe Querstreben: kurze Stangen aus der Seitenwand
    for (const s of [-1, 1]) {
      const zw = s < 0 ? C.z0 : C.z1;
      for (const y of [yc - hy * 0.38, yc - hy * 0.09, yc + hy * 0.19]) {
        box(midSteel, [x - 2.2, y - 0.2, Math.min(zw, zw - s * 2)], [x + 2.2, y + 0.2, Math.max(zw, zw - s * 2)]);
        box(yellow, [x - 2.2, y - 0.22, Math.min(zw - s * 2, zw - s * 1.6)], [x + 2.2, y + 0.22, Math.max(zw - s * 2, zw - s * 1.6)]);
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
    for (const dz of [-6, 6]) {
      box(darkSteel, [x - 1.6, C.y1 - 2.6, zc + dz - 0.8], [x + 1.6, C.y1, zc + dz + 0.8]);
      box(lamp, [x - 1.4, C.y1 - 2.85, zc + dz - 0.55], [x + 1.4, C.y1 - 2.6, zc + dz + 0.55]);
    }
    for (const dz of [-CH_LZ, CH_LZ]) {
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
      for (const y of CW_Y.map((d) => yc + d)) box(lampBlue, [x, y - 0.22, zw - 0.25], [x + 2.4, y + 0.22, zw + 0.25]);
    }
  }
  const fk = (hz - czC) / 21.08; // flacher Boden jetzt schmaler als beim alten, 68 breiten Korridor
  for (const dz of [-14, -9, -3, 3, 9, 14].map((d) => d * fk)) {
    for (let x = xH + 1; x < xOut - 4; x += 6.5 + Math.abs(dz) * 0.1) box(white, [x, C.y0, zc + dz - 0.1], [x + 3.2, C.y0 + 0.07, zc + dz + 0.1]);
  }
  for (const x of ribs) for (const s of [-1, 1]) box(lamp, [x + 1.1, yc + hy * 0.35, zc + s * (hz - 0.9) - 0.3], [x + 3.4, yc + hy * 0.35 + 0.4, zc + s * (hz - 0.9) + 0.3]);
  // Modellierte Wanddetails im Korridor: unteres Band zwischen den Spanten (unter den gelben Streben)
  for (const s of [-1, 1]) {
    const zw = s < 0 ? C.z0 : C.z1;
    for (const x of ribs) {
      if (x + 6 > xOut - 3) continue;
      greeble(x + 0.95, x + 5.05, C.y0 + cyC + 0.3, yc - hy * 0.42, zw, s, 0.5);
    }
  }
  // Gelber Träger oben in der Mitte (Kran-/Trägerbalken der Vorlage) samt Laufkatze
  box(frameMat, [xH + 1, C.y1 - 3.4, zc - 2.4], [xOut - 8, C.y1 - 2.2, zc + 2.4], 5);
  for (const dz of [-2.4, 2.1]) box(yellow, [xH + 1, C.y1 - 3.5, zc + dz], [xOut - 8, C.y1 - 3.3, zc + dz + 0.3]);
  box(darkSteel, [xH + 1, C.y1 - 2.2, zc - 0.5], [xOut - 8, C.y1, zc + 0.5]);
  box(darkSteel, [xH + 20, C.y1 - 5.8, zc - 1.6], [xH + 24, C.y1 - 3.4, zc + 1.6]);
  // Boden: Linien in Flugrichtung, Gitter, Schwelle und Haltelinie vor dem Feld
  box(grate, [xH, C.y0, zc - 2.2], [xOut, C.y0 + 0.08, zc + 2.2], 2.6);
  for (const dz of [-6, 6, -17, 17].map((d) => d * fk)) box(lineMat, [xH, C.y0, zc + dz - 0.12], [xOut - 2, C.y0 + 0.09, zc + dz + 0.12]);
  for (const dz of [-11, 11].map((d) => d * fk)) box(grate, [xH, C.y0, zc + dz - 0.7], [xOut, C.y0 + 0.07, zc + dz + 0.7], 2.6);
  for (let x = xH + 3; x < xOut - 6; x += 10) box(lineMat, [x, C.y0, zc - 0.18], [x + 5, C.y0 + 0.1, zc + 0.18]);
  for (let x = xH + 2; x < xOut; x += 9) box(guide, [x, C.y0 + 0.08, zc - 0.45], [x + 2.2, C.y0 + 0.16, zc + 0.45]);
  box(lineMat, [DOOR.x - 6, C.y0, C.z0 + czC], [DOOR.x - 5.7, C.y0 + 0.1, C.z1 - czC]);
  box(hazardFloor, [DOOR.x - 8, C.y0, C.z0 + czC], [DOOR.x - 7.2, C.y0 + 0.08, C.z1 - czC], 1.0);
  // Stirnwand um das Schild (Schild ist kleiner als der Korridor) mit heller Feldkante
  const ffPts = octPts(C.z0 + FF_MZ, C.z1 - FF_MZ, C.y0 + FF_MY, C.y1 - FF_MY, czC, cyC);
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
  // Emitterleiste schmal und gedämpft (Improvements 6d): der breite, flächig helle Streifen war die harte Feldkante
  poly(emitter, DOOR.x - 1.0, DOOR.x - 0.3, ffPts, 0.32, 0.05, 0, true);
  poly(steel, DOOR.x - 1.8, DOOR.x + 1.2, corrOct, 1.8, 0.9, 0, true);
  // Schott in der offenen Außenbucht (Improvements 6c/5b): füllt den großen Buchtrahmen der Außenhaut bis auf die
  // Korridoröffnung mit dem Kraftfeld, leicht zurückgesetzt, mit dunkler Laibung und Warnstreifen um das Feld
  const B = BAY_OPEN;
  const bayPts = octPts(B.z0 - 0.5, B.z1 + 0.5, B.y0 - 0.5, B.y1 + 0.5, ((B.z1 - B.z0) / 2 + 0.5) * 0.38, ((B.y1 - B.y0) / 2 + 0.5) * 0.38);
  {
    const sh = new THREE.Shape();
    bayPts.forEach(([z, y], i) => (i ? sh.lineTo(-z, y) : sh.moveTo(-z, y)));
    sh.closePath();
    const hole = new THREE.Path();
    corrOct.forEach(([z, y], i) => (i ? hole.lineTo(-z, y) : hole.moveTo(-z, y)));
    hole.closePath();
    sh.holes.push(hole);
    const geo = new THREE.ShapeGeometry(sh);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 14, uv.getY(i) / 14);
    geo.rotateY(Math.PI / 2);
    geo.translate(DOOR.x + 1.25, 0, 0);
    put(frameMat, geo);
  }
  poly(darkSteel, DOOR.x + 1.25, DOOR.x + 3.8, bayPts, 0.6, -0.3, 0, true);
  poly(yellow, DOOR.x + 1.2, DOOR.x + 1.5, corrOct, 0.5, -1.6, 0, true);
  poly(hazard, DOOR.x + 1.2, DOOR.x + 1.45, corrOct, 1.4, -2.8, 1.6, true);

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

  // Kamera in Hallenkoordinaten für hallShade: einmal je Bild, vor dem ersten Hallenobjekt
  let huFrame = -1;
  const huCam = new THREE.Vector3();
  const updateHU = (renderer, scene, camera) => {
    const fr = renderer.info.render.frame;
    if (fr === huFrame) return;
    huFrame = fr;
    HU.uToHall.value.copy(g.matrixWorld).invert();
    HU.uCam.value.copy(huCam.setFromMatrixPosition(camera.matrixWorld)).applyMatrix4(HU.uToHall.value);
  };
  // Lichthöfe um alle Lampen: ein Punktwolken-Draw-Call, additiv, weich (Dunst um die Leuchten wie in der Vorlage)
  {
    const pos = [], col = [];
    const bb = new THREE.Box3(), cen = new THREE.Vector3();
    for (const [mat, tint] of [[lamp, [0.5, 0.54, 0.62]], [lampBlue, [0.3, 0.5, 0.85]], [guide, [0.12, 0.32, 0.55]]]) {
      for (const geo of buckets.get(mat) || []) {
        bb.setFromBufferAttribute(geo.attributes.position).getCenter(cen);
        // kleine Signallichter der Wanddetails ohne großen Lichthof
        if (Math.max(bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z) < 0.6) continue;
        pos.push(cen.x, cen.y - (mat === lamp ? 0.5 : 0), cen.z);
        col.push(...tint);
      }
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    pg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    // Improvements 6d: kleiner und schwächer, damit die Lampen als helle Einzelpunkte vor dunkler Decke stehen
    const pm = new THREE.PointsMaterial({ size: 5.5, map: glowTexture(), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const halos = new THREE.Points(pg, pm);
    halos.renderOrder = 3;
    g.add(halos);
  }
  // Volumenlicht (Improvements 6b): weiche Lichtkegel unter den Hängeleuchten und den Lampen an den Querträgern,
  // wie der Dunst im Licht der Vorlage. Alle Kegel in einer Geometrie (ein Draw-Call), additiv, unbeleuchtet.
  // Hell nur dort, wo man schräg durch viel „Luft“ im Kegel blickt (Kanten weich), nach unten auslaufend,
  // nahe der Kamera ausgeblendet, damit ein Kegel nie den Blick verstellt.
  {
    const cones = [];
    const cone = (x, y, z, rTop, rBot, len, str) => {
      const geo = new THREE.CylinderGeometry(rTop, rBot, len, 16, 1, true);
      geo.translate(x, y - len / 2, z);
      const n = geo.attributes.position.count;
      const st = new Float32Array(n);
      st.fill(str);
      geo.setAttribute('aStr', new THREE.BufferAttribute(st, 1));
      cones.push(geo);
    };
    for (const dz of [-17, -4, 4, 17]) for (let x = xIn + 6; x < xH - 3; x += 5.5) cone(x, yBot - 2.5, zc + dz, 1.5, 5.5, 17, 1);
    for (const x of frames) for (let z = z0 + hc + 3; z < z1 - hc - 2; z += 6) if (Math.abs(z - zc) > 22) cone(x, y1 - 3.5, z, 1.1, 4.2, 13, 0.7);
    // Korridor: schmalere Kegel unter den Deckenlampen
    for (let x = xH + 3; x < DOOR.x - 4; x += 8.5) for (const dz of [-6, 6]) cone(x, C.y1 - 2.9, zc + dz, 1.0, 4.0, 14, 0.75);
    const cg = mergeGeometries(cones, false);
    const coneMat = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        attribute float aStr;
        varying float vStr, vT, vFace, vDist, vSide;
        void main() {
          vStr = aStr;
          // Improvements 6d: Kegel nur von der Seite als Lichtschacht zeigen; von unten in die Kegel geblickt
          // (Blick zur Decke) überlagerten sich Dutzende Kegel zu grauem Schleier und hellten die dunkle Decke auf
          vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
          vec3 ax = normalize(mat3(modelMatrix) * vec3(0.0, 1.0, 0.0));
          vSide = 1.0 - smoothstep(0.35, 0.8, abs(dot(normalize(wp - cameraPosition), ax)));
          vT = 1.0 - uv.y;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          // Mantel senkrecht zum Blick (Kegelmitte) hell, Silhouette weich auslaufend
          vFace = abs(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        varying float vStr, vT, vFace, vDist, vSide;
        void main() {
          // max(): vT wird durch die Interpolation minimal > 1 – pow() einer negativen Zahl ist auf Direct3D NaN,
          // und der Bloom verschmierte das NaN über das ganze Bild (schwarzer Bildschirm beim Start, Improvements 6c)
          float fall = pow(max(1.0 - vT, 0.0), 1.6) * smoothstep(0.0, 0.25, vT);
          float nearF = smoothstep(6.0, 26.0, vDist);
          float farF = 1.0 - smoothstep(160.0, 260.0, vDist);
          float a = 0.034 * vStr * fall * vFace * vFace * nearF * farF * vSide;
          gl_FragColor = vec4(vec3(0.75, 0.83, 1.0) * a, 1.0);
        }`,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const cm = new THREE.Mesh(cg, coneMat);
    cm.renderOrder = 3;
    cm.name = 'hangarLightCones';
    g.add(cm);
  }
  for (const [mat, geos] of buckets) {
    const mesh = new THREE.Mesh(mergeGeometries(geos, false), mat);
    mesh.onBeforeRender = updateHU;
    g.add(mesh);
  }
  g.traverse((o) => { if (o.isMesh && o.material === shellMat) o.onBeforeRender = updateHU; });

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
  const slots = parked.map(([x, z], i) => {
    const qq = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), jitter[i]));
    return new THREE.Matrix4().compose(new THREE.Vector3(x, gyp, z), qq, new THREE.Vector3(sc, sc, sc));
  });

  // ----- Spiegelbild der geparkten Jäger im polierten Boden (Ersatz, wenn die echte Spiegelung aus ist) -----
  let fakeMirror = null;
  // Alle Teile des Musters zu einer Geometrie mit Farben verschmolzen (ein Draw-Call für alle Spiegelbilder),
  // an der Bodenebene gespiegelt (Objekt-Skalierung y = −1, three dreht dafür die Flächenorientierung um).
  // Die Tiefe jedes Fragments wird auf den Durchstoßpunkt des Sehstrahls durch eine Ebene knapp über dem
  // Boden gesetzt: so verdecken Boden und Rumpf unter der Halle das Spiegelbild nicht, alles was vor dem
  // Boden steht (Jäger, Wände, Spieler) verdeckt es dagegen richtig. Additiv, mit der Tiefe unter dem
  // Boden ausblendend, bläulich abgedunkelt.
  {
    const geos = [];
    const cc = new THREE.Color();
    for (const o of parts) {
      const mt = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!mt || mt.transparent || mt.blending === THREE.AdditiveBlending) continue;
      let gg = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      for (const k of Object.keys(gg.attributes)) if (k !== 'position') gg.deleteAttribute(k);
      gg.applyMatrix4(o.matrixWorld);
      cc.copy(mt.color || cc.setRGB(0.6, 0.6, 0.6));
      if (mt.map) cc.multiplyScalar(0.85);
      if (mt.emissive && (mt.emissiveIntensity || 0) > 1.3) cc.add(mt.emissive.clone().multiplyScalar(0.6));
      const n = gg.attributes.position.count;
      const col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { col[i * 3] = cc.r; col[i * 3 + 1] = cc.g; col[i * 3 + 2] = cc.b; }
      gg.setAttribute('color', new THREE.BufferAttribute(col, 3));
      geos.push(gg);
    }
    const mirGeo = mergeGeometries(geos, false);
    const mirMat = new THREE.ShaderMaterial({
      uniforms: { uPlane: { value: new THREE.Vector4() }, uStr: { value: 0.26 } },
      vertexColors: true,
      vertexShader: /* glsl */ `
        uniform vec4 uPlane;
        varying vec3 vCol;
        varying float vBelow;
        void main() {
          vec4 lp = vec4(position, 1.0);
          #ifdef USE_INSTANCING
            lp = instanceMatrix * lp;
          #endif
          vec4 mv = modelViewMatrix * lp;
          gl_Position = projectionMatrix * mv;
          float pn = dot(uPlane.xyz, mv.xyz);
          vBelow = uPlane.w - pn;
          vec4 fp = projectionMatrix * vec4(mv.xyz * clamp(uPlane.w / min(pn, -1e-4), 0.0, 1.0), 1.0);
          // winziger Zuschlag nach der echten Entfernung: je Pixel gewinnt die nächste gespiegelte Fläche
          gl_Position.z = clamp(fp.z / fp.w + 2e-7 * min(length(mv.xyz), 200.0), -1.0, 1.0) * gl_Position.w;
          vCol = color;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uStr;
        varying vec3 vCol;
        varying float vBelow;
        void main() {
          float f = exp(-max(vBelow, 0.0) * 0.45);
          gl_FragColor = vec4(min(vCol * vec3(0.78, 0.88, 1.05) * uStr * f, vec3(0.5)), 1.0);
        }`,
      transparent: true,
      depthWrite: true,
      blending: THREE.AdditiveBlending,
    });
    const mir = new THREE.InstancedMesh(mirGeo, mirMat, parked.length);
    slots.forEach((sl, i) => mir.setMatrixAt(i, sl));
    mir.instanceMatrix.needsUpdate = true;
    mir.position.y = 2 * y0;
    mir.scale.y = -1;
    mir.frustumCulled = false;
    mir.renderOrder = 1.5; // nach den Kontaktschatten (1), schreibt die Tiefe der Bodenebene
    const pl = new THREE.Plane();
    mir.onBeforeRender = (renderer, scene, camera) => {
      pl.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, y0 + 0.2, 0));
      pl.applyMatrix4(g.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
      mirMat.uniforms.uPlane.value.set(pl.normal.x, pl.normal.y, pl.normal.z, -pl.constant);
    };
    g.add(mir);
    fakeMirror = mir;
  }

  for (const o of parts) {
    const src = o.material;
    // Eigene Materialien des geparkten Musters: gleichmäßig sichtbar, ohne Sonnenlicht
    // durch den Rumpf und ohne die grelle Raum-Umgebung als Spiegel.
    if (src && src.isMeshStandardMaterial && !src.userData.hangarLit) {
      src.userData.hangarLit = true;
      noSun(src);
      if (src.map && !src.emissiveMap) src.emissiveMap = src.map;
      src.emissive.setRGB(0.55, 0.6, 0.66);
      // Improvements 6d: dunkle Teile ohne Textur (Reifen, dunkle Bleche) bleiben dunkel statt hellgrau zu leuchten
      if (!src.map && src.color.getHSL({ h: 0, s: 0, l: 0 }).l < 0.2) src.emissive.copy(src.color).multiplyScalar(1.6);
      const glow = src.emissiveIntensity || 1;
      src.emissiveIntensity = glow > 1.3 ? Math.min(glow, 1.15) : Math.max(glow, 0.85);
      src.envMapIntensity = 0.2;
    }
    const im = new THREE.InstancedMesh(o.geometry, o.material, parked.length);
    slots.forEach((sl, i) => im.setMatrixAt(i, m.multiplyMatrices(sl, o.matrixWorld)));
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    g.add(im);
  }

  // ----- Schatten der geparkten Jäger (Improvements 6d): statische Schattenkarte in der Silhouette des Jägers -----
  // Einmal beim Aufbau werden alle Dreiecke des Musters (wie auf dem Stellplatz gedreht und skaliert) von oben
  // in ein Canvas gezeichnet – eine Draufsicht wie eine Schattenkarte der Deckenlampen senkrecht darüber. Mehrfach
  // leicht versetzt und weichgezeichnet entsteht der Halbschatten vieler Lampen; hoch liegende Teile (Flügel)
  // werfen weichere Schatten als Rumpf und Fahrwerk, die Räder dunkle Kontaktpunkte. Eine Instanz je Jäger,
  // ein Draw-Call, keine Echtzeit-Schatten pro Bild.
  {
    const SW = 12.5, N = 256; // Kantenlänge des Schattenfelds in Hallen-Einheiten, Auflösung
    const rot = new THREE.Matrix4().compose(new THREE.Vector3(), q, new THREE.Vector3(sc, sc, sc));
    const tris = []; // [x1,z1,x2,z2,x3,z3,yMin] in Hallen-Einheiten relativ zur Jägermitte, y über dem Boden
    const mw = new THREE.Matrix4(), pa = new THREE.Vector3(), pb = new THREE.Vector3(), pc = new THREE.Vector3();
    for (const o of parts) {
      const mt = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!mt || mt.transparent || mt.blending === THREE.AdditiveBlending) continue;
      mw.multiplyMatrices(rot, o.matrixWorld);
      const pos = o.geometry.attributes.position, idx = o.geometry.index;
      const nT = (idx ? idx.count : pos.count) / 3;
      for (let t = 0; t < nT; t++) {
        const i0 = idx ? idx.getX(t * 3) : t * 3, i1 = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, i2 = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
        pa.fromBufferAttribute(pos, i0).applyMatrix4(mw);
        pb.fromBufferAttribute(pos, i1).applyMatrix4(mw);
        pc.fromBufferAttribute(pos, i2).applyMatrix4(mw);
        // einheitlicher Umlaufsinn in der Draufsicht: sonst heben sich Ober- und Unterseite eines geschlossenen
        // Körpers in der Nonzero-Füllregel auf und nur offene Teile werfen Schatten
        const cr = (pb.x - pa.x) * (pc.z - pa.z) - (pb.z - pa.z) * (pc.x - pa.x);
        if (Math.abs(cr) < 1e-7) continue;
        const ymin = Math.min(pa.y, pb.y, pc.y) + GEAR_HEIGHT * sc + 0.15;
        tris.push(cr > 0 ? [pa.x, pa.z, pb.x, pb.z, pc.x, pc.z, ymin] : [pa.x, pa.z, pc.x, pc.z, pb.x, pb.z, ymin]);
      }
    }
    const px = (v) => (v / SW + 0.5) * N;
    const layer = (c, sel, dx, dz) => {
      c.beginPath();
      for (const t of tris) {
        if (!sel(t[6])) continue;
        c.moveTo(px(t[0] + dx), px(t[1] + dz));
        c.lineTo(px(t[2] + dx), px(t[3] + dz));
        c.lineTo(px(t[4] + dx), px(t[5] + dz));
        c.closePath();
      }
      c.fill();
    };
    const shTex = canvasTex(N, N, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      // Umgebungsverdunkelung: großer, sehr weicher Fleck unter dem ganzen Jäger
      c.filter = 'blur(14px)';
      c.fillStyle = 'rgba(0,0,0,0.42)';
      layer(c, () => true, 0, 0);
      // Halbschatten der Lampenreihen: Silhouette mehrfach versetzt, hohe Teile weicher als tiefe
      c.filter = 'blur(5px)';
      c.fillStyle = 'rgba(0,0,0,0.24)';
      for (const [dx, dz] of [[0, 0], [0.35, 0], [-0.35, 0], [0, 0.45], [0, -0.45]]) layer(c, (y) => y > 1.2, dx, dz);
      c.filter = 'blur(2px)';
      c.fillStyle = 'rgba(0,0,0,0.7)';
      layer(c, (y) => y <= 1.2, 0, 0);
      c.filter = 'none';
    }, false);
    shTex.wrapS = shTex.wrapT = THREE.ClampToEdgeWrapping;
    // Canvas oben = Hallen-z negativ: passt zur Ebene (flipY: v = 1 oben, nach rotateX(−90°) bei −z)
    const shMat = new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, color: 0x000000, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const shGeo = new THREE.PlaneGeometry(SW, SW);
    shGeo.rotateX(-Math.PI / 2);
    const shadows = new THREE.InstancedMesh(shGeo, shMat, parked.length);
    parked.forEach(([x, z], i) => {
      slot.compose(new THREE.Vector3(x, y0 + 0.12, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), jitter[i]), new THREE.Vector3(1, 1, 1));
      shadows.setMatrixAt(i, slot);
    });
    shadows.instanceMatrix.needsUpdate = true;
    shadows.computeBoundingSphere();
    shadows.renderOrder = 1;
    g.add(shadows);
  }

  // ----- Blitz-Kraftfeld in der Startbucht (Y/Z-Ebene) -----
  const ffMat = forceFieldMaterial();
  ffMat.uniforms.size.value.set((C.z1 - C.z0 - 2 * FF_MZ) * 1.6, (C.y1 - C.y0 - 2 * FF_MY) * 1.6);
  ffMat.uniforms.cham.value.set(1 - czC / (hz - FF_MZ), 1 - cyC / (hy - FF_MY));
  const ffShape = new THREE.Shape();
  octPts(C.z0 + FF_MZ, C.z1 - FF_MZ, C.y0 + FF_MY, C.y1 - FF_MY, czC, cyC).forEach(([z, y], i) => (i ? ffShape.lineTo(z - zc, y - yc) : ffShape.moveTo(z - zc, y - yc)));
  ffShape.closePath();
  const ff = new THREE.Mesh(new THREE.ShapeGeometry(ffShape), ffMat);
  // Shape liegt in XY; X der Form ist die Schiff-Z-Achse, Y bleibt Y. Drehen, damit die Fläche nach +X zeigt.
  ff.geometry.rotateY(Math.PI / 2);
  // ShapeGeometry-UVs sind Weltkoordinaten, das Kraftfeld erwartet 0..1: sonst steigt der Randterm auf
  // ~1e10, überläuft den HDR-Puffer (Inf) und Bloom macht daraus ein schwarzes bzw. weißes Bild.
  {
    const uv = ff.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (2 * hz - 2 * FF_MZ) + 0.5, uv.getY(i) / (2 * hy - 2 * FF_MY) + 0.5);
    uv.needsUpdate = true;
  }
  ff.position.set(DOOR.x, yc, zc);
  ff.renderOrder = 5;
  g.add(ff);
  const emitterBase = emitter.color.clone();

  // Echte Spiegelung für diese Halle zeichnen (vor dem Hauptbild) bzw. abschalten.
  // hide: Objekte, die im Spiegelbild fehlen sollen (z.B. das Cockpit-Innere bei Cockpitsicht).
  const reflection = {
    off() {
      HU.uReflOn.value = 0;
      HU.uRefl.value = reflDummy();
      if (fakeMirror) fakeMirror.visible = true;
    },
    render(renderer, scene, camera, scale = 0.5, hide = []) {
      const R = _R;
      g.updateWorldMatrix(true, false);
      R.rot.extractRotation(g.matrixWorld);
      R.n.set(0, 1, 0).applyMatrix4(R.rot).normalize();
      R.p.set(0, y0 + 0.14, 0).applyMatrix4(g.matrixWorld);
      R.c.setFromMatrixPosition(camera.matrixWorld);
      R.v.subVectors(R.p, R.c);
      if (R.v.dot(R.n) > 0) { this.off(); return false; } // Kamera unter dem Boden
      R.v.reflect(R.n).negate().add(R.p);
      R.rot.extractRotation(camera.matrixWorld);
      R.la.set(0, 0, -1).applyMatrix4(R.rot).add(R.c);
      R.t.subVectors(R.p, R.la).reflect(R.n).negate().add(R.p);
      const vc = R.cam;
      vc.position.copy(R.v);
      vc.up.set(0, 1, 0).applyMatrix4(R.rot).reflect(R.n);
      vc.lookAt(R.t);
      vc.far = camera.far;
      vc.near = camera.near;
      vc.layers.mask = camera.layers.mask;
      vc.updateMatrixWorld();
      vc.projectionMatrix.copy(camera.projectionMatrix);
      R.mat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
      // schräge Nahebene = Bodenebene (alles darunter fällt weg)
      R.plane.setFromNormalAndCoplanarPoint(R.n, R.p).applyMatrix4(vc.matrixWorldInverse);
      R.clip.set(R.plane.normal.x, R.plane.normal.y, R.plane.normal.z, R.plane.constant);
      const pm = vc.projectionMatrix.elements;
      R.q.set((Math.sign(R.clip.x) + pm[8]) / pm[0], (Math.sign(R.clip.y) + pm[9]) / pm[5], -1, (1 + pm[10]) / pm[14]);
      R.clip.multiplyScalar(2 / R.clip.dot(R.q));
      pm[2] = R.clip.x; pm[6] = R.clip.y; pm[10] = R.clip.z + 1; pm[14] = R.clip.w;
      vc.projectionMatrixInverse.copy(vc.projectionMatrix).invert();

      const rt = reflTarget(renderer, scale);
      // Während des Spiegeldurchgangs darf kein Hallenmaterial den Puffer lesen, in den gerade gezeichnet wird
      HU.uReflOn.value = 0;
      HU.uRefl.value = reflDummy();
      if (fakeMirror) fakeMirror.visible = false;
      const vis = hide.map((o) => o.visible);
      hide.forEach((o) => (o.visible = false));
      const prevRT = renderer.getRenderTarget();
      const prevXr = renderer.xr.enabled;
      renderer.xr.enabled = false;
      renderer.setRenderTarget(rt);
      renderer.clear();
      renderer.render(scene, vc);
      renderer.setRenderTarget(prevRT);
      renderer.xr.enabled = prevXr;
      hide.forEach((o, i) => (o.visible = vis[i]));
      HU.uRefl.value = rt.texture;
      HU.uReflMat.value.copy(R.mat);
      HU.uReflTexel.value.set(1 / rt.width, 1 / rt.height);
      HU.uReflOn.value = 1;
      return true;
    },
  };

  // Kollisionsquader in Träger-Koordinaten (Improvements 5b): Hallenwände, Decke, obere Schrägen, Stirnwand, Korridor-
  // hülle samt Schrägen, Außenschott und geparkte Jäger. Die Rumpfschalen sind im ganzen Hallenquader ausgespart,
  // ohne diese Quader flog man durch Wände und über dem Korridor in den Rumpf. Den Boden fängt die Landelogik ab.
  const colliders = [];
  {
    const cb = (a, b) => colliders.push([a, b]);
    const e = 0.3;
    cb([x0 - 4, y0 - 3, z0 - 4], [xH, y1 + 4, z0 + e]);
    cb([x0 - 4, y0 - 3, z1 - e], [xH, y1 + 4, z1 + 4]);
    cb([x0 - 4, y0 - 3, z0], [x0 + 1.4, y1 + 4, z1]);
    cb([x0, y1 - e, z0], [xH, y1 + 4, z1]);
    // Ecke (za, ya) mit Schräge der Breite cz und Höhe cy, Innenrichtung sz/sy: drei Stufen
    const corner = (xa, xb, za, ya, cz, cy, sz, sy) => {
      for (const [fz, fy] of [[0.25, 0.75], [0.5, 0.5], [0.75, 0.25]]) {
        const zb = za + sz * cz * fz, yb = ya + sy * cy * fy;
        cb([xa, Math.min(ya, yb), Math.min(za, zb)], [xb, Math.max(ya, yb), Math.max(za, zb)]);
      }
    };
    corner(x0, xH, z0, y1, hc * 1.3, hc, 1, -1);
    corner(x0, xH, z1, y1, hc * 1.3, hc, -1, -1);
    const xs = xH - e, xe = DOOR.x + 3.8;
    cb([xs, y0 - 3, z0 - 4], [xe, y1 + 4, C.z0 + e]);
    cb([xs, y0 - 3, C.z1 - e], [xe, y1 + 4, z1 + 4]);
    cb([xs, C.y1 - e, C.z0], [xe, y1 + 4, C.z1]);
    corner(xs, xe, C.z0, C.y1, czC, cyC, 1, -1);
    corner(xs, xe, C.z1, C.y1, czC, cyC, -1, -1);
    corner(xs, xe, C.z0, C.y0, czC, cyC, 1, 1);
    corner(xs, xe, C.z1, C.y0, czC, cyC, -1, 1);
    // geparkte Jäger (Nase +X): 12,5 m lang und breit, mit Fahrwerk ~5,3 m hoch
    const L = 12.5 * sc, Hh = 5.3 * sc;
    for (const [x, z] of parked) cb([x - L * 0.55, y0, z - L * 0.5], [x + L * 0.45, y0 + Hh, z + L * 0.5]);
    // Wartungsgerät neben den Stellplätzen (Improvements 6d)
    for (const [xa, za, xb, zb, h] of service) cb([xa, y0, za], [xb, y0 + h, zb]);
  }

  g.userData = {
    colliders,
    parkedCount: parked.length,
    floorY: y0,
    reflection,
    forceField: {
      mesh: ff,
      set(level, flicker, t) {
        ffMat.uniforms.level.value = level;
        ffMat.uniforms.flicker.value = flicker;
        ffMat.uniforms.time.value = t;
        ff.visible = level > 0.01;
        emitter.color.copy(emitterBase).multiplyScalar(0.25 + 0.75 * level);
        HU.uField.value = level;
      },
    },
  };
  return g;
}
