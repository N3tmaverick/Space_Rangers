// Startkorridor der Träger nach templates/Jet_Starting_2.mp4 und templates/Carrier.jpg.
// Der Korridor liegt quer im Rumpf (Flugrichtung +X) und mündet in die mittlere Startbucht
// an der Steuerbordflanke: achteckiger Tunnel, Rippen, gelbe Bodenlinien, geparkte Jäger,
// Kraftfeld am Ausgang. Koordinaten in lokalen Einheiten des Trägers (Bug −Z, oben +Y).

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CONFIG } from '../config.js';
import { rng } from '../models.js';
import { buildPlayerShip, GEAR_HEIGHT } from './fighter.js';

// Korridor: Länge entlang +X (Innenwand → durch die Flanke hinaus), Querschnitt in Y/Z.
// Öffnung deckt sich mit der mittleren Steuerbord-Startbucht (Mitte z = −50, y = −4, Breite 68 wie die Buchten der Vorlage).
export const HALL = { x0: -48, x1: 100, y0: -20, y1: 12, z0: -84, z1: -16 };
export const DOOR = { x: 74, y0: HALL.y0, y1: HALL.y1, z0: HALL.z0, z1: HALL.z1 };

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
        float edge = pow(clamp(max(abs(vUv.x - 0.5) * 2.0, abs(vUv.y - 0.5) * 2.0), 0.0, 1.0), 6.0);
        float a = 0.03 + cells * (0.09 + 0.14 * wave) + scan * 0.4 + edge * 0.3;
        float l = level * (1.0 - flicker * step(0.5, fract(sin(floor(time * 30.0)) * 43758.5)));
        vec3 col = mix(vec3(0.2, 0.5, 0.85), vec3(0.55, 0.8, 1.0), cells * wave + edge * 0.5);
        gl_FragColor = vec4(col * a * l * 0.7, 1.0);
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
  const { x0, x1, y0, y1, z0, z1 } = HALL;
  const yc = (y0 + y1) / 2;
  const zc = (z0 + z1) / 2;
  const hy = (y1 - y0) / 2;
  const hz = (z1 - z0) / 2;
  const cham = 0.38;
  const xIn = x0 + 1.2;
  const xOut = DOOR.x + 6;

  // Unbeleuchtet und beidseitig: von innen sind die Rückseiten der Kästen sonst unsichtbar
  // (schwarzes Loch), Punktlichter haben die Halle je nach GPU weiß oder schwarz gemacht.
  // Die Werte sind linear und bleiben unter der Bloom-Schwelle.
  const basic = (r, g, b, map) => {
    const m = new THREE.MeshBasicMaterial({ map: map || null, side: THREE.DoubleSide });
    m.color.setRGB(r, g, b);
    return m;
  };
  const wall = basic(0.36, 0.39, 0.46, wallTexture());
  const floorMat = basic(0.28, 0.3, 0.36, floorTexture());
  const grate = basic(0.5, 0.52, 0.56, grateTexture());
  const steel = basic(0.2, 0.22, 0.26);
  const darkSteel = basic(0.09, 0.1, 0.12);
  const yellow = basic(0.78, 0.46, 0.08);
  const lineMat = basic(0.82, 0.52, 0.09);
  const hazard = basic(1.05, 1.05, 1.05, hazardTexture());
  const lamp = basic(0.62, 0.68, 0.74);
  const guide = basic(0.2, 0.62, 0.78);
  const emitter = basic(0.28, 0.7, 0.9);

  const buckets = new Map();
  const put = (mat, geo) => {
    if (!buckets.has(mat)) buckets.set(mat, []);
    const ng = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(ng.attributes)) if (!['position', 'normal', 'uv'].includes(k)) ng.deleteAttribute(k);
    buckets.get(mat).push(ng);
  };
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
  // Langer Kasten entlang der Flugrichtung, um die X-Achse gedreht (Ecken des Achtecks)
  const chamferWall = (mat, y, z, thick) => {
    const geo = new THREE.BoxGeometry(xOut - xIn, thick, thick);
    geo.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI / 4));
    geo.translate((xIn + xOut) / 2, y, z);
    put(mat, geo);
  };

  const zFlat = hz * (1 - cham);
  const yFlat = hy * (1 - cham);

  // ----- Achteckiger Tunnel -----
  // Boden und Decke (gerade Abschnitte)
  box(floorMat, [xIn, y0 - 1.1, zc - zFlat], [xOut, y0, zc + zFlat], 18);
  box(wall, [xIn, y1, zc - zFlat], [xOut, y1 + 1.3, zc + zFlat], 16);
  // Seitenwände
  box(wall, [xIn, yc - yFlat, z1], [xOut, yc + yFlat, z1 + 1.3], 14);
  box(wall, [xIn, yc - yFlat, z0 - 1.3], [xOut, yc + yFlat, z0], 14);
  // Abgeschrägte Ecken
  const cz = hz * (1 - cham * 0.45);
  const cy = hy * (1 - cham * 0.45);
  chamferWall(darkSteel, yc + cy, zc + cz, 7.2);
  chamferWall(darkSteel, yc + cy, zc - cz, 7.2);
  chamferWall(darkSteel, yc - cy, zc + cz, 7.2);
  chamferWall(darkSteel, yc - cy, zc - cz, 7.2);

  // Rückwand (Schott hinter der Staffel)
  box(darkSteel, [x0, y0, z0], [x0 + 1.4, y1, z1]);
  box(steel, [x0 + 1.4, yc - 6, zc - 10], [x0 + 1.7, yc + 8, zc + 10]);
  box(hazard, [x0 + 1.45, y0, zc - zFlat], [x0 + 1.7, y0 + 1.4, zc + zFlat], 2.4);

  // Rippen wie die Spanten im Korridor der Vorlage, alle paar Meter
  for (let x = xIn + 8; x < xOut - 4; x += 16) {
    box(darkSteel, [x - 0.7, y1 - 1.5, zc - zFlat], [x + 0.7, y1 + 0.3, zc + zFlat]);
    box(darkSteel, [x - 0.7, y0 - 0.2, zc - zFlat], [x + 0.7, y0 + 1.6, zc + zFlat]);
    box(darkSteel, [x - 0.55, yc - yFlat, z1 - 0.2], [x + 0.55, yc + yFlat, z1 + 0.5]);
    box(darkSteel, [x - 0.55, yc - yFlat, z0 - 0.5], [x + 0.55, yc + yFlat, z0 + 0.2]);
    box(yellow, [x - 1.5, y1 - 0.35, zc - 8], [x + 1.5, y1 - 0.05, zc + 8]);
  }

  // ----- Boden: Leitlinien in Flugrichtung, Gitter, Schwelle -----
  box(grate, [xIn, y0, zc - 2.2], [xOut, y0 + 0.08, zc + 2.2], 2.6);
  for (const z of [zc - 9, zc + 9]) box(lineMat, [xIn, y0, z - 0.22], [xOut - 2, y0 + 0.09, z + 0.22]);
  for (let x = xIn + 3; x < xOut - 6; x += 10) box(lineMat, [x, y0, zc - 0.18], [x + 5, y0 + 0.1, zc + 0.18]);
  for (let x = xIn + 2; x < xOut; x += 9) box(guide, [x, y0 + 0.08, zc - 0.45], [x + 2.2, y0 + 0.16, zc + 0.45]);
  // Haltelinie vor dem Kraftfeld
  box(lineMat, [DOOR.x - 6, y0, zc - zFlat + 1], [DOOR.x - 5.2, y0 + 0.1, zc + zFlat - 1]);
  box(hazard, [DOOR.x - 2.2, y0, z0 + 1], [DOOR.x - 1.2, y0 + 1.1, z1 - 1], 2.2);

  // Feldprojektoren in der Laibung
  box(emitter, [DOOR.x - 0.4, y0 + 0.4, z0 + 0.4], [DOOR.x + 0.3, y1 - 0.4, z0 + 1.1]);
  box(emitter, [DOOR.x - 0.4, y0 + 0.4, z1 - 1.1], [DOOR.x + 0.3, y1 - 0.4, z1 - 0.4]);
  box(emitter, [DOOR.x - 0.4, y1 - 0.7, zc - zFlat], [DOOR.x + 0.3, y1 - 0.15, zc + zFlat]);
  box(steel, [DOOR.x - 1.6, y0, z0], [DOOR.x + 1.2, y0 + 1.6, z1]);
  box(steel, [DOOR.x - 1.6, y1 - 1.6, z0], [DOOR.x + 1.2, y1, z1]);

  // Deckenlichter
  for (let x = xIn + 6; x < xOut - 2; x += 11) {
    box(lamp, [x - 1.4, y1 - 0.45, zc - 6], [x + 1.4, y1 - 0.08, zc - 3.2]);
    box(lamp, [x - 1.4, y1 - 0.45, zc + 3.2], [x + 1.4, y1 - 0.08, zc + 6]);
  }

  // Gelbe Laufkatze / Kranstück unter der Decke (wie die Traverse im Korridor)
  box(yellow, [xIn + 18, y1 - 3.2, zc - 1.3], [xOut - 10, y1 - 2.2, zc + 1.3]);
  box(darkSteel, [-12, y1 - 5.4, zc - 1.6], [-8, y1 - 3.2, zc + 1.6]);

  for (const [mat, geos] of buckets) {
    g.add(new THREE.Mesh(mergeGeometries(geos, false), mat));
  }

  // ----- Geparkte Jäger an beiden Wänden, Nase zum Ausgang (+X) -----
  const sc = 1 / CONFIG.scale.carrier;
  const gy = y0 + GEAR_HEIGHT * sc + 0.15;
  const parked = [];
  for (const z of [zc - hz + 8.5, zc + hz - 8.5]) {
    for (let x = xIn + 14; x < DOOR.x - 18; x += 22) parked.push([x, z]);
  }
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
    parked.forEach(([x, z], i) => {
      const qq = q.clone();
      qq.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (r() - 0.5) * 0.05));
      slot.compose(new THREE.Vector3(x, gy, z), qq, new THREE.Vector3(sc, sc, sc));
      im.setMatrixAt(i, m.multiplyMatrices(slot, o.matrixWorld));
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    g.add(im);
  }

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
  const midX = (xIn + xOut) / 2;
  const len = xOut - xIn;
  shell(len, z1 - z0, midX, y0 + 0.2, zc, -Math.PI / 2, 0, 0);
  shell(len, z1 - z0, midX, y1 - 0.2, zc, Math.PI / 2, 0, 0);
  shell(len, y1 - y0, midX, yc, z0 + 0.4, 0, 0, 0);
  shell(len, y1 - y0, midX, yc, z1 - 0.4, 0, Math.PI, 0);
  shell(y1 - y0, z1 - z0, x0 + 2, yc, zc, 0, 0, 0);

  // ----- Kraftfeld in der Startbucht (Y/Z-Ebene) -----
  const ffMat = forceFieldMaterial();
  ffMat.uniforms.size.value.set((z1 - z0) * 1.6, (y1 - y0) * 1.6);
  const ffShape = new THREE.Shape();
  const oct = [
    [-hz * (1 - cham), hy], [hz * (1 - cham), hy], [hz, hy * (1 - cham)], [hz, -hy * (1 - cham)],
    [hz * (1 - cham), -hy], [-hz * (1 - cham), -hy], [-hz, -hy * (1 - cham)], [-hz, hy * (1 - cham)],
  ];
  oct.forEach(([z, y], i) => (i ? ffShape.lineTo(z, y) : ffShape.moveTo(z, y)));
  ffShape.closePath();
  const ff = new THREE.Mesh(new THREE.ShapeGeometry(ffShape), ffMat);
  // Shape liegt in XY; X der Form ist die Schiff-Z-Achse, Y bleibt Y. Drehen, damit die Fläche nach +X zeigt.
  ff.geometry.rotateY(Math.PI / 2);
  // ShapeGeometry-UVs sind Weltkoordinaten (±26 m), das Kraftfeld erwartet 0..1: sonst steigt der Randterm auf
  // ~1e10, überläuft den HDR-Puffer (Inf) und Bloom macht daraus ein schwarzes bzw. weißes Bild.
  {
    const uv = ff.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (2 * hz) + 0.5, uv.getY(i) / (2 * hy) + 0.5);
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
