// Partikel-Explosionen, Schockwellen, Laserbolzen und Weltraumkulisse.

import * as THREE from 'three';
import { glowTexture, glowSprite } from './models.js';
import { CONFIG } from './config.js';
import { atmoAltitude, downDir } from './planet.js';

// ---------- GPU-Effekte (Improvements 6) ----------
// Explosionen, Feuer, Rauch und Funken nach Vorlage templates/Destroyer_Destroyed.mp4: wallende Feuerbälle mit hellem
// Kern, die zu dunklem Ruß verglühen, dunkle, aufquellende und langsam aufsteigende Rauchwolken, flackernde Brandherde
// und Funkenregen mit Streifen. Alles läuft über drei vorab angelegte Instanz-Pools je Szene (je EIN Draw-Call):
//   Rauch  – Billboards, Normalmischung (vormultipliziertes Alpha), Licht von der Sonne, prozedurale Wolkenstruktur
//   Feuer  – Billboards (Feuerbälle, Flammen, Leuchtblitze, Schockringe), vormultipliziert: heiß = additiv, Ruß deckt
//   Funken – Streifen entlang der Flugbahn (Funken, Glut, Triebwerks-/Raketenspuren)
// Die Bewegung rechnet der Vertex-Shader analytisch aus Startwerten (Position, Geschwindigkeit, Dämpfung, Beschleunigung)
// und der gemeinsamen Effektuhr – die CPU schreibt nur beim Erzeugen eines Teilchens und lädt nur den geänderten
// Bereich hoch. Pro Aufruf entstehen keine Materialien, Sprites oder Meshes.

// Kachelbare Rausch-Textur (einmalig): R/G = fBm-Wertrauschen, B = „Blumenkohl“-Beulen (Kugelkappen aus Zellrauschen)
let _noiseTex = null;
function noiseTexture() {
  if (_noiseTex) return _noiseTex;
  const N = 256;
  const data = new Uint8Array(N * N * 4);
  let seed = 1234567;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  // Gitterwerte für Wertrauschen
  const lattice = (period) => {
    const g = new Float32Array(period * period);
    for (let i = 0; i < g.length; i++) g[i] = rnd();
    return g;
  };
  const value = (g, period, x, y) => {
    const fx = x * period, fy = y * period;
    const ix = Math.floor(fx), iy = Math.floor(fy);
    const tx = fx - ix, ty = fy - iy;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const x0 = ((ix % period) + period) % period, y0 = ((iy % period) + period) % period;
    const x1 = (x0 + 1) % period, y1 = (y0 + 1) % period;
    const a = g[y0 * period + x0], b = g[y0 * period + x1], c = g[y1 * period + x0], d = g[y1 * period + x1];
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
  const octR = [4, 8, 16, 32, 64].map((p) => [p, lattice(p)]);
  const octG = [4, 8, 16, 32, 64].map((p) => [p, lattice(p)]);
  // Zellpunkte für die Beulen (zwei Maßstäbe)
  const cells = (n) => {
    const pts = new Float32Array(n * n * 3);
    for (let i = 0; i < n * n; i++) {
      pts[i * 3] = rnd();
      pts[i * 3 + 1] = rnd();
      pts[i * 3 + 2] = 0.75 + rnd() * 0.5; // Radius-Faktor
    }
    return pts;
  };
  const scalesB = [
    [5, cells(5), 0.6],
    [11, cells(11), 0.4],
  ];
  const bump = (n, pts, x, y) => {
    const fx = x * n, fy = y * n;
    const ix = Math.floor(fx), iy = Math.floor(fy);
    let best = 0;
    for (let oy = -1; oy <= 1; oy++) {
      for (let ox = -1; ox <= 1; ox++) {
        const cx = ix + ox, cy = iy + oy;
        const wx = ((cx % n) + n) % n, wy = ((cy % n) + n) % n;
        const k = (wy * n + wx) * 3;
        const dx = cx + pts[k] - fx, dy = cy + pts[k + 1] - fy;
        const rr = 0.85 * pts[k + 2];
        const q = 1 - (dx * dx + dy * dy) / (rr * rr);
        if (q > 0) best = Math.max(best, Math.sqrt(q)); // Kugelkappe
      }
    }
    return best;
  };
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N;
      let r = 0, g = 0, amp = 0.5, tot = 0;
      for (let o = 0; o < octR.length; o++) {
        r += value(octR[o][1], octR[o][0], u, v) * amp;
        g += value(octG[o][1], octG[o][0], u, v) * amp;
        tot += amp;
        amp *= 0.55;
      }
      let b = 0;
      for (const [n, pts, w] of scalesB) b += bump(n, pts, u, v) * w;
      const i = (y * N + x) * 4;
      data[i] = Math.round((r / tot) * 255);
      data[i + 1] = Math.round((g / tot) * 255);
      data[i + 2] = Math.round(Math.min(1, b) * 255);
      data[i + 3] = 255;
    }
  }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  _noiseTex = t;
  return t;
}

// Billboards für Feuer und Rauch. aP Startposition; aV Geschwindigkeit + Dämpfung k; aA Beschleunigung + Drehrate
// (bei Ringen: Ringnormale); aT Startzeit, Lebensdauer, Radius Anfang/Ende; aC Farbe + Stärke/Deckkraft;
// aX Zufallswert, Art, Hitzedauer (Feuer) bzw. Glutschein (Rauch), Startwinkel.
const PUFF_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSun;
  attribute vec3 aP;
  attribute vec4 aV, aA, aT, aC, aX;
  varying vec2 vUv, vTex, vRot;
  varying vec4 vCol, vPar;
  varying vec3 vL;
  varying float vNear, vSoft;
  void main() {
    float age = uTime - aT.x;
    if (aT.y <= 0.0 || age < 0.0 || age >= aT.y) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float a = age / aT.y;
    float kind = aX.y;
    vec4 mv;
    float size;
    vRot = vec2(1.0, 0.0);
    vNear = 1.0;
    vSoft = 0.0;
    if (kind > 2.5) {
      // Schockring in der Ebene senkrecht zu aA.xyz
      size = mix(aT.z, aT.w, 1.0 - pow(1.0 - a, 3.0));
      vec3 n = normalize(aA.xyz);
      vec3 u = normalize(cross(n, abs(n.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
      vec3 w = cross(n, u);
      mv = viewMatrix * vec4(aP + (u * position.x + w * position.y) * size, 1.0);
    } else {
      float k = max(aV.w, 0.001);
      float e = (1.0 - exp(-k * age)) / k;
      vec3 p = aP + aV.xyz * e + aA.xyz * ((age - e) / k);
      size = mix(aT.z, aT.w, 1.0 - (1.0 - a) * (1.0 - a));
      mv = viewMatrix * vec4(p, 1.0);
      float d = -mv.z;
      vNear = clamp((d - size * 0.25) / (size * 0.9), 0.0, 1.0);
      // Zur Kamera hin vorziehen (gleich große Abbildung): weniger harte Schnittkanten mit dem Rumpf
      if (d > 0.0) {
        float pull = min(size * PULL, max(0.0, d - size * 0.5 - 1.0));
        float f = (d - pull) / d;
        mv.xyz *= f;
        size *= f;
      }
      // Improvements 6b: Bildschirmradius des Puffs (Pixel bei 720 Zeilen). Große, nahe Puffs werden weicher und
      // feiner gezeichnet, sonst zeigen sich die groben Rauschzellen als „Schuppen“.
      float px = size / max(-mv.z, 0.5) * projectionMatrix[1][1] * 360.0;
      vSoft = smoothstep(110.0, 420.0, px);
      float ang = aX.w + aA.w * age;
      vRot = vec2(cos(ang), sin(ang));
      vec2 c = position.xy;
      mv.xy += vec2(c.x * vRot.x - c.y * vRot.y, c.x * vRot.y + c.y * vRot.x) * size;
    }
    vUv = position.xy;
    vTex = vec2(fract(aX.x * 13.7), fract(aX.x * 7.31));
    float heat = kind < 1.5 ? pow(clamp(1.0 - a / max(aX.z, 0.01), 0.0, 1.0), 0.75) : aX.z;
    vPar = vec4(a, age, kind, heat);
    vCol = aC;
    vL = normalize((viewMatrix * vec4(uSun, 0.0)).xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const PUFF_FRAG = /* glsl */ `
  uniform sampler2D uNoise;
  varying vec2 vUv, vTex, vRot;
  varying vec4 vCol, vPar;
  varying vec3 vL;
  varying float vNear, vSoft;

  vec3 fireRamp(float t) {
    vec3 c = mix(vec3(0.10, 0.018, 0.004), vec3(0.95, 0.13, 0.02), smoothstep(0.08, 0.3, t));
    c = mix(c, vec3(2.7, 0.78, 0.12), smoothstep(0.28, 0.52, t));
    c = mix(c, vec3(4.2, 2.1, 0.45), smoothstep(0.5, 0.74, t));
    c = mix(c, vec3(6.5, 5.0, 2.6), smoothstep(0.74, 1.0, t));
    return c;
  }
  vec3 blueRamp(float t) {
    vec3 c = mix(vec3(0.0), vec3(0.08, 0.3, 1.6), smoothstep(0.08, 0.35, t));
    c = mix(c, vec3(0.7, 1.9, 4.2), smoothstep(0.35, 0.7, t));
    c = mix(c, vec3(4.0, 5.2, 6.5), smoothstep(0.7, 1.0, t));
    return c;
  }

  // Wolkenstruktur und Lichtrichtung (Sonne) eines Puffs; liefert Dichte und Beleuchtung
  float cloud(vec2 uv, float r2, float age, float edge, out float lit, out float n) {
    float sf = vSoft;
    vec2 tc = uv * 0.27 + vTex + vec2(age * 0.008, -age * 0.012);
    float b = texture2D(uNoise, tc).b;
    n = texture2D(uNoise, uv * 0.85 + vTex.yx - vec2(age * 0.035, age * 0.02)).r;
    // nah: grobe Zellen flacher, dafür eine feine, wandernde Ebene (weiche Schwaden statt Beulen)
    float fine = texture2D(uNoise, uv * 2.4 + vTex * 3.0 + vec2(age * 0.05, age * 0.03)).g;
    float bb = mix(b, 0.42 + 0.5 * b, sf * 0.6);
    float d = (1.0 - r2) * (0.32 + 1.3 * bb + 0.7 * (n - 0.5) * (1.0 - 0.45 * sf)) - 0.16 + (fine - 0.5) * 0.14 * sf;
    float eps = 2.0 / 256.0;
    float bx = texture2D(uNoise, tc + vec2(eps, 0.0)).b;
    float by = texture2D(uNoise, tc + vec2(0.0, eps)).b;
    vec2 gb = vec2(bx - b, by - b) * (0.27 / eps);
    // Kugelwölbung je Puff nah stark abgeflacht: sonst zeichnet jeder überlappende Puff eine eigene Lichtsichel
    vec2 dh = -uv * 0.75 * (1.0 - 0.7 * sf) / sqrt(max(1.0 - r2, 0.06)) + gb * 0.22 * (1.0 - 0.75 * sf);
    vec3 nl = normalize(vec3(-dh, 1.0));
    vec3 nv = vec3(nl.x * vRot.x - nl.y * vRot.y, nl.x * vRot.y + nl.y * vRot.x, nl.z);
    lit = clamp(dot(nv, vL), 0.0, 1.0) * (0.8 + 0.4 * n);
    float dens = smoothstep(0.0, edge * (1.0 + 1.3 * sf), d) * (0.7 + 0.3 * clamp(d * 2.0, 0.0, 1.0));
#ifdef SMOKE
    // Improvements 6d: Nahrauch mit eigener Binnenstruktur und Sonnenlicht von der Seite. Nah (sf → 1) war der Puff
    // bisher flach (Wölbung und Beulen abgeschwächt, damit keine Schuppen entstehen) und daher ohne Licht und Form.
    // Jetzt: (1) Dichte über zwei verschobene, feine Rauschebenen moduliert → Schwaden, dichtere Kerne und dünne Stellen;
    // (2) Licht aus der Sonnenrichtung in der Puff-Ebene: Sonnenseite des Puffs heller, Gegenseite dunkler;
    // (3) Selbstschatten: Dichte ein Stück zur Sonne hin abtasten – liegt dort mehr Rauch, ist die Stelle beschattet.
    // Fern (sf = 0) bleibt alles wie bisher. Ohne Verzweigung: Texturzugriffe mit Mip-Ableitungen in einer
    // pixelabhängigen Verzweigung meidet ANGLE/D3D besser ganz.
    {
      // Sonnenrichtung in die gedrehte Puff-Ebene (Umkehr der Billboard-Drehung vRot)
      vec2 Lp = vec2(vL.x * vRot.x + vL.y * vRot.y, -vL.x * vRot.y + vL.y * vRot.x);
      float lpl = length(Lp);
      vec2 Ld = lpl > 1e-4 ? Lp / lpl : vec2(0.0, 1.0);
      vec2 q = uv * 1.3 + vTex * 2.0 + vec2(age * 0.03, -age * 0.02);
      float f1 = texture2D(uNoise, q).r;
      float f2 = texture2D(uNoise, q * 2.1 + vec2(0.37, 0.11) + vec2(-age * 0.04, age * 0.025)).g;
      float inner = f1 * 0.65 + f2 * 0.35;
      float s1 = texture2D(uNoise, q + Ld * 0.09).r;
      float s2 = texture2D(uNoise, (q + Ld * 0.09) * 2.1 + vec2(0.37, 0.11) + vec2(-age * 0.04, age * 0.025)).g;
      float shadow = clamp((s1 * 0.65 + s2 * 0.35 - inner) * 9.0, -1.0, 1.0);
      // Dichte: Kerne dichter, Zwischenräume dünn (aber nie ganz leer – Rauch bleibt eine Säule)
      // Rand ausfransen: sonst zeichnet sich nah jeder Puff als runde Scheibe ab
      float ic = smoothstep(0.36, 0.64, inner); // fBm streut nur schwach um 0,5 – Kontrast spreizen
      float rim = smoothstep(0.05, 0.6, (1.0 - r2) * (0.3 + 1.4 * ic));
      dens *= mix(1.0, (0.3 + 1.0 * ic) * rim, sf);
      // Seitenlicht: Halbkugel-Gefälle über den Puff + Selbstschatten; vL.z (Sonne hinter/vor dem Puff) schwächt das
      // Gefälle, wenn die Sonne in Blickrichtung steht
      float side = dot(uv, Ld) * lpl;
      float litN = clamp(0.42 + 0.75 * side - 0.55 * shadow + 0.25 * max(vL.z, 0.0), 0.0, 1.0) * (0.7 + 0.6 * ic);
      lit = mix(lit, litN, sf);
      n = mix(n, inner, sf * 0.5);
    }
#endif
    return dens;
  }

  void main() {
    vec2 uv = vUv;
    float r2 = dot(uv, uv);
    if (r2 >= 1.0) discard;
    float a = vPar.x, age = vPar.y, kind = vPar.z;
#ifdef SMOKE
    float lit, n;
    float dens = cloud(uv, r2, age, 0.5, lit, n);
    float alpha = dens * vCol.w * min(1.0, a * 6.0) * (1.0 - smoothstep(0.35, 1.0, a)) * vNear * (1.0 - 0.22 * vSoft);
    if (alpha < 0.002) discard;
    float lum = dot(vCol.rgb, vec3(0.3, 0.59, 0.11));
    vec3 col = vCol.rgb * (0.5 + 0.95 * lit) + vec3(0.11, 0.105, 0.1) * lit * clamp(1.0 - lum * 3.0, 0.0, 1.0);
    // Improvements 6d: nah zusätzlich ein sonnenbeschienener Saum (Vorlage: Rauchsäulen auf der Sonnenseite grau-hell)
    col += vec3(0.10, 0.095, 0.088) * lit * lit * vSoft * clamp(1.0 - lum * 3.0, 0.0, 1.0);
    // Glutschein von unten (Brände, frische Explosion): warmes Licht auf der lichtabgewandten Seite
    float warm = vPar.w * (1.0 - lit) * pow(max(1.0 - a, 0.0), 4.0) * clamp(1.0 - r2 * 0.8, 0.0, 1.0);
    col += vec3(0.20, 0.05, 0.008) * warm * (0.4 + 1.2 * n);
    gl_FragColor = vec4(col * alpha, alpha);
#else
    if (kind > 2.5) {
      // Schockring: weicher, dünner Ring
      float r = sqrt(r2);
      float ring = exp(-pow((r - 0.88) / 0.05, 2.0)) + 0.15 * exp(-pow((r - 0.75) / 0.12, 2.0));
      gl_FragColor = vec4(vCol.rgb * vCol.w * ring * pow(max(1.0 - a, 0.0), 2.5), 0.0);
    } else if (kind > 1.5) {
      // Leuchtblitz (additiv)
      float g = exp(-r2 * 5.5) * (1.0 - r2);
      gl_FragColor = vec4(vCol.rgb * vCol.w * g * pow(max(1.0 - a, 0.0), 2.2) * min(1.0, a * 25.0 + 0.2), 0.0);
    } else {
      // Feuerball/Flamme: heißer Kern, wabernde Ränder, verglüht zu dunklem Ruß
      float lit, n;
      float dens = cloud(uv, r2, age, 0.28, lit, n);
      float heat = vPar.w;
      float core = clamp((1.0 - r2) * 0.6 + (n - 0.5) * 0.3 + 0.4 * dens, 0.0, 1.0);
      float temp = heat * (0.18 + 0.82 * core) * vCol.r;
      float hm = smoothstep(0.1, 0.42, temp);
      float alpha = dens * min(1.0, a * 14.0 + 0.15) * (1.0 - smoothstep(0.55, 1.0, a)) * vNear;
      if (alpha < 0.002) discard;
      vec3 col;
      float occ;
      if (kind > 0.5) {
        col = blueRamp(temp) * vCol.w;
        occ = 0.0;
        alpha *= hm;
      } else {
        vec3 soot = vCol.g * vec3(0.035, 0.031, 0.028) * (0.35 + 1.6 * lit);
        col = mix(soot, fireRamp(temp) * vCol.w, hm);
        occ = mix(0.92, 0.45, hm);
      }
      gl_FragColor = vec4(col * alpha, alpha * occ);
    }
#endif
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Streifen (Funken, Glut, Spuren): Kopf auf der aktuellen, Schwanz auf der Position vor aA.w Sekunden.
// aT: Startzeit, Lebensdauer, Halbbreite (m), Mindestbreite (Pixel); aC: Farbe (HDR) + Ausblend-Exponent.
const SPARK_VERT = /* glsl */ `
  uniform float uTime;
  attribute vec3 aP;
  attribute vec4 aV, aA, aT, aC;
  varying vec3 vCol;
  varying vec2 vQ;
  varying float vLen;
  vec3 posAt(float t) {
    float k = max(aV.w, 0.001);
    float e = (1.0 - exp(-k * t)) / k;
    return aP + aV.xyz * e + aA.xyz * ((t - e) / k);
  }
  void main() {
    float age = uTime - aT.x;
    if (aT.y <= 0.0 || age < 0.0 || age >= aT.y) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float a = age / aT.y;
    vec4 mh = viewMatrix * vec4(posAt(age), 1.0);
    vec4 mt = viewMatrix * vec4(posAt(max(0.0, age - aA.w)), 1.0);
    if (mh.z > -0.5 || mt.z > -0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    float dist = -mh.z;
    float W = max(aT.z, dist * aT.w * 2.0 / (projectionMatrix[1][1] * 720.0));
    float dim = aT.z / W;
    // Schwanz auf die Tiefe des Kopfes projiziert: Richtung und Länge am Bildschirm
    vec2 tp = mt.xy * (mh.z / mt.z);
    vec2 ax = mh.xy - tp;
    float L = length(ax);
    vec2 t = L > 1e-5 ? ax / L : vec2(0.0, 1.0);
    vec2 side = vec2(t.y, -t.x);
    float head = position.y;
    vec3 p = head > 0.5 ? mh.xyz : mt.xyz;
    float s = head > 0.5 ? 1.0 : mt.z / mh.z;
    p.xy += (t * (head > 0.5 ? 1.0 : -1.0) + side * position.x) * W * s;
    vLen = L / W;
    vQ = vec2(position.x, head > 0.5 ? vLen + 1.0 : -1.0);
    vCol = aC.rgb * pow(1.0 - a, aC.w) * mix(1.0, dim, 0.45);
    gl_Position = projectionMatrix * vec4(p, 1.0);
  }
`;
const SPARK_FRAG = /* glsl */ `
  varying vec3 vCol;
  varying vec2 vQ;
  varying float vLen;
  void main() {
    float dy = vQ.y - clamp(vQ.y, 0.0, vLen);
    float d = length(vec2(vQ.x, dy));
    if (d >= 1.0) discard;
    float g = (1.0 - d) * (1.0 - d);
    float tail = vLen > 0.01 ? mix(0.12, 1.0, clamp(vQ.y / vLen, 0.0, 1.0)) : 1.0;
    gl_FragColor = vec4(vCol * g * tail, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Ein Instanz-Pool: freie Plätze werden ab dem Ringzeiger gesucht (lange lebender Rauch wird nicht vorzeitig überschrieben)
class GpuPool {
  constructor(scene, max, material, quad, renderOrder) {
    this.max = max;
    const geo = new THREE.InstancedBufferGeometry();
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.setAttribute('position', new THREE.Float32BufferAttribute(quad, 3));
    this.attrs = [];
    this.arr = {};
    for (const [name, size] of [['aP', 3], ['aV', 4], ['aA', 4], ['aT', 4], ['aC', 4], ['aX', 4]]) {
      const at = new THREE.InstancedBufferAttribute(new Float32Array(max * size), size);
      at.setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute(name, at);
      this.attrs.push(at);
      this.arr[name] = at.array;
    }
    geo.instanceCount = max;
    this.geo = geo;
    this.end = new Float32Array(max); // Todeszeitpunkt je Platz (CPU)
    this.owner = new Uint8Array(max);
    this.next = 0;
    this.lo = max;
    this.hi = -1;
    this.maxEnd = 0;
    this.mesh = new THREE.Mesh(geo, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = renderOrder;
    // Anfangs sichtbar, damit renderer.compile (Game.precompile) die Shader vorab übersetzt; flush blendet aus
    this.mesh.visible = true;
    scene.add(this.mesh);
  }

  // Platz für ein Teilchen, das zur Zeit t0 startet und bis t0+life lebt
  alloc(now, t0, life, owner = 0) {
    let i = this.next;
    for (let n = 0; n < 48; n++) {
      const j = (this.next + n) % this.max;
      if (this.end[j] <= now) {
        i = j;
        break;
      }
    }
    this.next = (i + 1) % this.max;
    this.end[i] = t0 + life;
    this.owner[i] = owner;
    if (t0 + life > this.maxEnd) this.maxEnd = t0 + life;
    if (i < this.lo) this.lo = i;
    if (i > this.hi) this.hi = i;
    return i;
  }

  // Alle Plätze eines Besitzers sofort beenden
  kill(owner, now) {
    const T = this.arr.aT;
    for (let i = 0; i < this.max; i++) {
      if (this.end[i] > now && (owner < 0 || this.owner[i] === owner)) {
        T[i * 4 + 1] = 0;
        this.end[i] = 0;
        if (i < this.lo) this.lo = i;
        if (i > this.hi) this.hi = i;
      }
    }
  }

  flush(now) {
    if (this.hi >= this.lo) {
      // Bereiche sammeln sich bis zum nächsten Hochladen (three.js leert sie danach selbst)
      for (const at of this.attrs) {
        at.addUpdateRange(this.lo * at.itemSize, (this.hi - this.lo + 1) * at.itemSize);
        at.needsUpdate = true;
      }
      this.lo = this.max;
      this.hi = -1;
    }
    this.mesh.visible = now < this.maxEnd;
  }
}

function puffMaterial(smoke) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uNoise: { value: noiseTexture() },
      uSun: { value: SUN_POS.clone().normalize() },
    },
    defines: smoke ? { SMOKE: 1, PULL: '0.45' } : { PULL: '0.7' },
    vertexShader: PUFF_VERT,
    fragmentShader: PUFF_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    side: THREE.DoubleSide,
  });
}

const QUAD = [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0];
const STREAK = [-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0];

// Gemeinsame Effektwelt je Szene: Particles, Dust und HullFires schreiben in dieselben drei Pools (3 Draw-Calls gesamt)
const _worlds = new WeakMap();
function fxWorld(scene) {
  let w = _worlds.get(scene);
  if (w) return w;
  const smokeMat = puffMaterial(true);
  const fireMat = puffMaterial(false);
  const sparkMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: SPARK_VERT,
    fragmentShader: SPARK_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  // Nach den Laserbolzen (3)? Nein: davor, damit Bolzen vor einer Rauchwolke nicht abgedunkelt werden.
  w = {
    time: 0,
    primary: false,
    smoke: new GpuPool(scene, 3000, smokeMat, QUAD, 2),
    fire: new GpuPool(scene, 3000, fireMat, QUAD, 2.1),
    spark: new GpuPool(scene, 6000, sparkMat, STREAK, 2.2),
    mats: [smokeMat, fireMat, sparkMat],
  };
  _worlds.set(scene, w);
  return w;
}
function fxTick(w, dt) {
  w.time += dt;
  for (const m of w.mats) m.uniforms.uTime.value = w.time;
  w.smoke.flush(w.time);
  w.fire.flush(w.time);
  w.spark.flush(w.time);
}

const OWN_FX = 0;
const OWN_DUST = 1;
const OWN_HULL = 2;

// Rohes Schreiben eines Billboards (Feuer- oder Rauchpool)
function putPuff(pool, now, delay, owner, px, py, pz, vx, vy, vz, k, ax, ay, az, spin, life, s0, s1, r, g, b, w, kind, x2) {
  const t0 = now + delay;
  const i = pool.alloc(now, t0, life, owner);
  const A = pool.arr;
  A.aP[i * 3] = px;
  A.aP[i * 3 + 1] = py;
  A.aP[i * 3 + 2] = pz;
  const i4 = i * 4;
  A.aV[i4] = vx;
  A.aV[i4 + 1] = vy;
  A.aV[i4 + 2] = vz;
  A.aV[i4 + 3] = k;
  A.aA[i4] = ax;
  A.aA[i4 + 1] = ay;
  A.aA[i4 + 2] = az;
  A.aA[i4 + 3] = spin;
  A.aT[i4] = t0;
  A.aT[i4 + 1] = life;
  A.aT[i4 + 2] = s0;
  A.aT[i4 + 3] = s1;
  A.aC[i4] = r;
  A.aC[i4 + 1] = g;
  A.aC[i4 + 2] = b;
  A.aC[i4 + 3] = w;
  A.aX[i4] = Math.random();
  A.aX[i4 + 1] = kind;
  A.aX[i4 + 2] = x2;
  A.aX[i4 + 3] = Math.random() * Math.PI * 2;
}

// Rohes Schreiben eines Streifens
function putSpark(pool, now, px, py, pz, vx, vy, vz, k, ax, ay, az, streak, life, halfW, minPix, r, g, b, fadePow) {
  const i = pool.alloc(now, now, life);
  const A = pool.arr;
  A.aP[i * 3] = px;
  A.aP[i * 3 + 1] = py;
  A.aP[i * 3 + 2] = pz;
  const i4 = i * 4;
  A.aV[i4] = vx;
  A.aV[i4 + 1] = vy;
  A.aV[i4 + 2] = vz;
  A.aV[i4 + 3] = k;
  A.aA[i4] = ax;
  A.aA[i4 + 1] = ay;
  A.aA[i4 + 2] = az;
  A.aA[i4 + 3] = streak;
  A.aT[i4] = now;
  A.aT[i4 + 1] = life;
  A.aT[i4 + 2] = halfW;
  A.aT[i4 + 3] = minPix;
  A.aC[i4] = r;
  A.aC[i4 + 1] = g;
  A.aC[i4 + 2] = b;
  A.aC[i4 + 3] = fadePow;
}

const _up = new THREE.Vector3();
const _rd = new THREE.Vector3();
const _hp = new THREE.Vector3();
const _hc = new THREE.Color();
// Zufällige Richtung (gleichverteilt auf der Kugel) in out
function randDir(out) {
  const z = Math.random() * 2 - 1;
  const t = Math.random() * Math.PI * 2;
  const s = Math.sqrt(1 - z * z);
  return out.set(Math.cos(t) * s, Math.sin(t) * s, z);
}
// „Oben“ = vom Planeten weg
function upAt(p, out) {
  return downDir(p, out).multiplyScalar(-1);
}

// ---------- Partikel ----------
export class Particles {
  constructor(scene, max = 4000) {
    this.scene = scene;
    this.max = max;
    this.fx = fxWorld(scene);
    this.fx.primary = true; // Particles.update treibt die gemeinsame Effektuhr
    // Brandherde an Schiffsrümpfen (wird in update mitgeführt): effects.hullFires.add(obj, localPos, size)
    this.hullFires = new HullFires(scene);
  }

  get time() {
    return this.fx.time;
  }

  // Einzelnes leuchtendes Teilchen (Spur, Glut): p Position, v Geschwindigkeit, color THREE.Color, life Sekunden
  emit(p, v, color, life) {
    const w = this.fx;
    putSpark(w.spark, w.time, p.x, p.y, p.z, v.x, v.y, v.z, 1.2, 0, 0, 0, 0.0, life, 0.85, 1.1, color.r * 1.25, color.g * 1.25, color.b * 1.25, 1.0);
  }

  // Große Explosion: wallender Feuerball aus mehreren Puffs, dunkle Rauchwolke, Funkenregen, Glut und Blitz
  explosion(p, size = 1, palette = 'fire') {
    const w = this.fx;
    const now = w.time;
    const R = 18 * Math.pow(size, 0.8); // Radius des Feuerballs (m)
    const blue = palette === 'blue';
    const gray = !blue && palette !== 'fire';
    const kind = blue ? 1 : 0;
    const up = upAt(p, _up);
    // Feuerball: Puffs zuerst eng im Zentrum, dann nach außen quellend (leicht zeitversetzt = wallend)
    const nFire = Math.min(44, Math.round(6 + 3.2 * size));
    const lifeF = (0.9 + 0.25 * Math.sqrt(size)) * (blue ? 0.7 : 1);
    for (let k = 0; k < nFire; k++) {
      randDir(_rd);
      const off = R * 0.32 * Math.cbrt(Math.random());
      const sp = R * (0.5 + Math.random() * 1.5);
      const s0 = R * (0.28 + Math.random() * 0.28);
      const delay = k < 3 ? 0 : Math.random() * 0.22 * Math.sqrt(size) * (k / nFire);
      const inner = k < nFire * 0.35;
      putPuff(w.fire, now, delay, OWN_FX,
        p.x + _rd.x * off, p.y + _rd.y * off, p.z + _rd.z * off,
        _rd.x * sp, _rd.y * sp, _rd.z * sp, 2.6,
        up.x * R * 0.12, up.y * R * 0.12, up.z * R * 0.12, (Math.random() - 0.5) * 0.8,
        lifeF * (0.75 + Math.random() * 0.6), s0, s0 * (1.7 + Math.random() * 0.9),
        1, 1, 1, gray ? 0.5 : 0.85 + Math.random() * 0.35, kind, inner ? 0.62 : 0.38 + Math.random() * 0.2);
    }
    // Rauch: quillt nach dem Feuer auf, dunkel, steigt langsam auf und verweht
    if (!blue) {
      const nSmoke = size < 0.7 ? 1 : Math.min(26, Math.round(2 + 1.6 * size));
      const lifeS = 4 + 1.6 * Math.sqrt(size);
      for (let k = 0; k < nSmoke; k++) {
        randDir(_rd);
        const off = R * 0.4 * Math.random();
        const sp = R * (0.25 + Math.random() * 0.6);
        const s0 = R * (0.35 + Math.random() * 0.3);
        const gr = 0.010 + Math.random() * 0.012;
        putPuff(w.smoke, now, lifeF * (0.15 + Math.random() * 0.35), OWN_FX,
          p.x + _rd.x * off, p.y + _rd.y * off, p.z + _rd.z * off,
          _rd.x * sp + up.x * R * 0.1, _rd.y * sp + up.y * R * 0.1, _rd.z * sp + up.z * R * 0.1, 1.1,
          up.x * R * 0.05, up.y * R * 0.05, up.z * R * 0.05, (Math.random() - 0.5) * 0.25,
          lifeS * (0.75 + Math.random() * 0.5), s0, s0 * (2.2 + Math.random() * 1.4),
          gr, gr * 0.97, gr * 0.92, (gray ? 0.5 : 0.82) * (size < 1 ? 0.7 : 1), 0, gray ? 0.2 : 1.1);
      }
    }
    // Funkenregen: lange, dünne Streifen, die leicht zum Planeten hin abfallen
    const nSpark = Math.min(220, Math.round(18 + 16 * size));
    const sq = Math.sqrt(size);
    const g = 14 * sq;
    for (let k = 0; k < nSpark; k++) {
      randDir(_rd);
      const sp = (60 + Math.random() * 170) * sq;
      const hot = Math.random();
      let r, gg, b;
      if (blue) { r = 1.2; gg = 2.6; b = 4.5; }
      else { r = 4.5; gg = 2.2 + hot * 1.6; b = 0.6 + hot * 0.9; }
      putSpark(w.spark, now, p.x + _rd.x * R * 0.2, p.y + _rd.y * R * 0.2, p.z + _rd.z * R * 0.2,
        _rd.x * sp, _rd.y * sp, _rd.z * sp, 0.9, -up.x * g, -up.y * g, -up.z * g,
        0.05 + Math.random() * 0.06, 0.45 + Math.random() * (0.6 + 0.25 * sq), 0.16 * sq + 0.1, 1.25, r, gg, b, 1.4);
    }
    // Glutbrocken: langsamer, dicker, länger
    const nEmber = Math.min(30, Math.round(3 + 2 * size));
    for (let k = 0; k < nEmber; k++) {
      randDir(_rd);
      const sp = (25 + Math.random() * 60) * sq;
      putSpark(w.spark, now, p.x, p.y, p.z, _rd.x * sp, _rd.y * sp, _rd.z * sp, 0.6, -up.x * g * 0.5, -up.y * g * 0.5, -up.z * g * 0.5,
        0.12, 1.2 + Math.random() * 1.6, 0.35 * sq + 0.2, 1.4, blue ? 1.0 : 3.2, blue ? 2.2 : 1.2, blue ? 4.0 : 0.25, 1.2);
    }
    this.flash(p, size);
  }

  sparks(p, color = 0xffcc66, n = 10) {
    const w = this.fx;
    const c = _hc.set(color);
    for (let k = 0; k < n; k++) {
      randDir(_rd);
      const sp = 25 + Math.random() * 55;
      putSpark(w.spark, w.time, p.x, p.y, p.z, _rd.x * sp, _rd.y * sp, _rd.z * sp, 1.6, 0, 0, 0,
        0.04, 0.2 + Math.random() * 0.35, 0.09, 1.1, c.r * 3, c.g * 3, c.b * 3, 1.3);
    }
  }

  trail(p, color, life = 0.5) {
    _tmpC.set(color);
    _tmpV.set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2);
    this.emit(p, _tmpV, _tmpC, life);
  }

  // Austritt aus dem Subraum: grellweißblauer Blitz, Schockring und Funkenregen
  hyperspace(p, size = 40) {
    this.flash(p, size, 0xcfe6ff, 0x9fd0ff, 1.6, true);
    this.flash(p, size * 0.45, 0xffffff, 0xd8ecff, 1.0, true);
    const w = this.fx;
    for (let k = 0; k < 260; k++) {
      randDir(_rd);
      const sp = 80 + Math.random() * 260;
      _hc.setHSL(0.58 + Math.random() * 0.05, 0.8, 0.75);
      putSpark(w.spark, w.time, p.x, p.y, p.z, _rd.x * sp, _rd.y * sp, _rd.z * sp, 1.2, 0, 0, 0,
        0.07, 0.8 + Math.random() * 1.2, 0.5, 1.2, _hc.r * 2.2, _hc.g * 2.2, _hc.b * 2.2, 1.2);
    }
  }

  // Kurzer Lichtblitz (Leuchtkugel) mit dünnem Schockring. size wie bisher (alter Sprite: 10·size Durchmesser).
  // big = true (Subraumsprung): grelle, große Leuchtkugel ohne die Begrenzung für Explosionsblitze
  flash(p, size, color = 0xffd090, ringColor = 0xffb070, dur = null, big = false) {
    const w = this.fx;
    const d = dur || 0.5 + size * 0.25;
    const c = _hc.set(color);
    if (big) putPuff(w.fire, w.time, 0, OWN_FX, p.x, p.y, p.z, 0, 0, 0, 1, 0, 0, 0, 0, d * 0.8, 4 * size, 7 * size, c.r, c.g, c.b, 2.4, 2, 0);
    else putPuff(w.fire, w.time, 0, OWN_FX, p.x, p.y, p.z, 0, 0, 0, 1, 0, 0, 0, 0,
      Math.min(d * 0.5, 0.25 + size * 0.04, 0.6), Math.min(2.2 * size, 40 + size), Math.min(3.6 * size, 60 + 1.5 * size), c.r, c.g, c.b, 1.6, 2, 0);
    c.set(ringColor);
    _rd.set(Math.random() - 0.5, 4, Math.random() - 0.5).normalize();
    putPuff(w.fire, w.time, 0, OWN_FX, p.x, p.y, p.z, 0, 0, 0, 1, _rd.x, _rd.y, _rd.z, 0,
      d, 2 + size, 2 + 12 * size, c.r, c.g, c.b, big ? 0.6 : 0.28 * Math.min(1, Math.sqrt(15 / size)), 3, 0);
  }

  // Zusätzlich: einzelne Rauchwolke (Normalmischung). color THREE.Color-tauglich (Hex), warm = Glutschein 0–1.5
  smoke(pos, vel, size = 20, life = 6, color = 0x1c1d20, opacity = 0.7, warm = 0, delay = 0) {
    const w = this.fx;
    const c = _hc.set(color);
    putPuff(w.smoke, w.time, delay, OWN_FX, pos.x, pos.y, pos.z, vel.x, vel.y, vel.z, 0.9, 0, 0, 0, (Math.random() - 0.5) * 0.3,
      life, size * 0.6, size * (1.8 + Math.random()), c.r, c.g, c.b, opacity, 0, warm);
  }

  // Alle laufenden Effekte dieser Szene beenden
  clear() {
    const w = this.fx;
    w.smoke.kill(-1, w.time);
    w.fire.kill(-1, w.time);
    w.spark.kill(-1, w.time);
  }

  // camera (optional) nur für die Detailstufe weit entfernter Brandherde
  update(dt, camera = null) {
    this.hullFires.update(dt, camera);
    fxTick(this.fx, dt);
  }
}

// ---------- Dunst ----------
// Weiche Wolken (normale Mischung, nicht leuchtend): wirbeln am Hangarausgang auf, wenn ein Jäger tief über den Boden
// hinausschießt (wie der Dunst in templates/Jet_Starting.mp4), und dunkler Rauch der Wrackexplosionen.
// Läuft im gemeinsamen Rauch-Pool (kein eigenes Sprite je Wolke mehr).
export class Dust {
  constructor(scene, max = 180) {
    this.scene = scene;
    this.max = max;
    this.fx = fxWorld(scene);
  }

  puff(pos, vel, size = 8, life = 2.2, color = 0xa4b2c2, opacity = 0.32) {
    const w = this.fx;
    const c = _hc.set(color);
    const s0 = size * (0.7 + Math.random() * 0.6);
    const grow = 1.6 + Math.random() * 1.2;
    // Dunkle, große Wolken (Wrack) glühen anfangs von unten
    const dark = c.r + c.g + c.b < 0.15;
    putPuff(w.smoke, w.time, 0, OWN_DUST, pos.x, pos.y, pos.z, vel.x, vel.y, vel.z, 1.5, 0, 0, 0, (Math.random() - 0.5) * 0.3,
      life * (0.8 + Math.random() * 0.4), s0 * 0.5, s0 * 0.5 * (1 + grow), c.r, c.g, c.b, Math.min(1, opacity * 1.25), 0,
      dark && size > 30 ? 0.35 : 0);
  }

  update(dt) {
    // Die Uhr läuft normalerweise über Particles.update; ohne Particles-Instanz treibt Dust sie selbst
    if (!this.fx.primary) fxTick(this.fx, dt);
  }

  clear() {
    this.fx.smoke.kill(OWN_DUST, this.fx.time);
  }
}

// ---------- Brandherde am Rumpf ----------
// Dauerhafte, flackernde Feuer mit aufsteigender, dunkler Rauchfahne an einem bewegten Objekt (z. B. Zerstörerrumpf).
// Die Weltposition wird jedes Bild aus object3D.matrixWorld gelesen; was einmal ausgestoßen ist, bleibt im Raum stehen
// (die Rauchfahne zieht hinter einem fahrenden Schiff her).
// Stellvertreter für Brandherde und Rauchquellen (Improvements 6): Die Spiellogik legt weiter ein (unsichtbares)
// Sprite am Rumpf an, setzt dessen Deckkraft (Flackern, Ausblenden) und kopiert es beim Auseinanderbrechen mit.
// HullFires übernimmt jedes solche Sprite als Quelle für Flammen bzw. Rauch: Größe aus der Weltgröße des Sprites,
// Stärke aus seiner Deckkraft. Hängt das Sprite nicht mehr in der Szene, erlischt der Brand von selbst.
// Kennung im Namen, weil clone() den Namen mitnimmt, userData beim Kopieren des Wracks aber nicht.
const _proxyPending = [];
export function fireProxy(size, smoke = false) {
  const sp = glowSprite(smoke ? 0x16181c : 0xff7a2a, size);
  sp.visible = false;
  sp.name = smoke ? 'fireProxy:smoke' : 'fireProxy:fire';
  _proxyPending.push(sp);
  return sp;
}
// Kopierte Stellvertreter (z. B. im abgebrochenen Bug) nachträglich anmelden
export function adoptFireProxies(root) {
  root.traverse((o) => {
    if (o.isSprite && o.name && o.name.startsWith('fireProxy:') && !o.userData.fireHandle) _proxyPending.push(o);
  });
}
function inScene(o) {
  let q = o;
  while (q.parent) q = q.parent;
  return q.isScene;
}

export class HullFires {
  constructor(scene) {
    this.fx = fxWorld(scene);
    this.items = [];
  }

  // Wartende Stellvertreter übernehmen, verwaiste entfernen, Stärke aus der Deckkraft lesen
  syncProxies() {
    for (let i = _proxyPending.length - 1; i >= 0; i--) {
      const sp = _proxyPending[i];
      if (!sp.parent) continue;
      if (!inScene(sp)) continue;
      _proxyPending.splice(i, 1);
      sp.updateWorldMatrix(true, false);
      const world = sp.scale.x * new THREE.Vector3().setFromMatrixScale(sp.parent.matrixWorld).x;
      const smoke = sp.name === 'fireProxy:smoke';
      const h = smoke
        ? this.add(sp, new THREE.Vector3(), world * 0.32, { smoke: 1.2, flames: 0, sparks: 0 })
        : this.add(sp, new THREE.Vector3(), Math.min(70, world * 0.45), { smoke: 1, sparks: 1 });
      h.proxy = true;
      sp.userData.fireHandle = h;
    }
    for (let i = this.items.length - 1; i >= 0; i--) {
      const h = this.items[i];
      if (!h.proxy) continue;
      if (!inScene(h.obj)) {
        h.alive = false;
        h.obj.userData.fireHandle = null;
        this.items.splice(i, 1);
        continue;
      }
      h.intensity = Math.min(1, h.obj.material.opacity * 1.15);
    }
  }

  // object3D: Objekt, an dem das Feuer haftet; localPos: Punkt in dessen lokalen Koordinaten (vor matrixWorld);
  // size: Flammengröße in Weltmetern (Zerstörer: 15–60). opts: { smoke = 1, intensity = 1, sparks = 1 }
  add(object3D, localPos, size = 25, opts = {}) {
    const h = {
      obj: object3D,
      local: localPos.clone(),
      size,
      intensity: opts.intensity ?? 1,
      smoke: opts.smoke ?? 1,
      sparks: opts.sparks ?? 1,
      flames: opts.flames ?? 1,
      accF: Math.random(),
      accS: Math.random(),
      accG: Math.random(),
      accK: Math.random(),
      alive: true,
    };
    this.items.push(h);
    return h;
  }

  // Bequem: Weltpunkt angeben, wird in lokale Koordinaten von object3D umgerechnet
  addWorld(object3D, worldPos, size = 25, opts = {}) {
    object3D.updateWorldMatrix(true, false);
    const local = object3D.worldToLocal(_hp.copy(worldPos));
    return this.add(object3D, local, size, opts);
  }

  remove(h) {
    if (!h) return;
    h.alive = false;
    const i = this.items.indexOf(h);
    if (i >= 0) this.items.splice(i, 1);
  }

  // Entfernt alle Brandherde (bereits ausgestoßener Rauch verweht von selbst); mit object3D nur die dieses Objekts
  clear(object3D = null) {
    if (!object3D) {
      for (const h of this.items) h.alive = false;
      this.items.length = 0;
      return;
    }
    for (let i = this.items.length - 1; i >= 0; i--) {
      if (this.items[i].obj === object3D) {
        this.items[i].alive = false;
        this.items.splice(i, 1);
      }
    }
  }

  get count() {
    return this.items.length;
  }

  // camera (optional): weit entfernte Brände stoßen weniger Teilchen aus
  update(dt, camera = null) {
    const w = this.fx;
    const now = w.time;
    this.syncProxies();
    for (const h of this.items) {
      if (h.intensity <= 0) continue;
      const p = _hp.copy(h.local).applyMatrix4(h.obj.matrixWorld);
      const S = h.size;
      let lod = 1;
      if (camera) lod = Math.max(0.3, Math.min(1, (S * 160) / Math.max(1, camera.position.distanceTo(p))));
      const up = upAt(p, _up);
      const I = h.intensity;
      // Flammenzungen: kurzlebige, heiße Puffs, die aufsteigen und schrumpfen → Flackern
      h.accF += dt * 24 * I * (0.4 + 0.6 * lod) * h.flames;
      while (h.accF >= 1) {
        h.accF -= 1;
        randDir(_rd);
        const o = S * 0.45 * Math.sqrt(Math.random());
        const sp = S * (0.7 + Math.random() * 1.2);
        const s0 = S * (0.22 + Math.random() * 0.26);
        putPuff(w.fire, now, Math.random() * 0.03, OWN_HULL,
          p.x + _rd.x * o, p.y + _rd.y * o, p.z + _rd.z * o,
          up.x * sp + _rd.x * S * 0.35, up.y * sp + _rd.y * S * 0.35, up.z * sp + _rd.z * S * 0.35, 1.6,
          up.x * S * 0.6, up.y * S * 0.6, up.z * S * 0.6, (Math.random() - 0.5) * 2.0,
          0.35 + Math.random() * 0.45, s0, s0 * (0.4 + Math.random() * 0.35),
          0.62 + Math.random() * 0.3, 0.7, 1, 0.8 + Math.random() * 0.4, 0, 0.5 + Math.random() * 0.3);
      }
      // Flackernder Lichtschein am Brandherd
      h.accG += dt * 12 * h.flames;
      while (h.accG >= 1) {
        h.accG -= 1;
        putPuff(w.fire, now, 0, OWN_HULL, p.x + up.x * S * 0.3, p.y + up.y * S * 0.3, p.z + up.z * S * 0.3, 0, 0, 0, 1, 0, 0, 0, 0,
          0.18, S * 1.6, S * (1.9 + Math.random() * 0.6), 1.0, 0.3, 0.06, (0.22 + Math.random() * 0.3) * I, 2, 0);
      }
      // Rauchfahne: dunkel, quillt auf, steigt langsam, unten vom Feuer angestrahlt
      // Improvements 6c: dichter nachgeliefert, schneller steigend und schmaler aufquellend → Rauchsäulen wie in
      // templates/Destroyer_Destroyed.mp4 statt runder Haufen um den Brandherd
      h.accS += dt * 3.6 * h.smoke * I * lod;
      while (h.accS >= 1) {
        h.accS -= 1;
        randDir(_rd);
        const sp = S * (0.8 + Math.random() * 0.5);
        const s0 = S * (0.45 + Math.random() * 0.25);
        const gr = 0.011 + Math.random() * 0.01;
        putPuff(w.smoke, now, 0, OWN_HULL,
          p.x + up.x * S * 0.6, p.y + up.y * S * 0.6, p.z + up.z * S * 0.6,
          up.x * sp + _rd.x * S * 0.18, up.y * sp + _rd.y * S * 0.18, up.z * sp + _rd.z * S * 0.18, 0.5,
          up.x * S * 0.09 + _rd.x * S * 0.03, up.y * S * 0.09 + _rd.y * S * 0.03, up.z * S * 0.09 + _rd.z * S * 0.03, (Math.random() - 0.5) * 0.2,
          7 + Math.random() * 4, s0, s0 * (2.4 + Math.random() * 1.1),
          gr, gr * 0.97, gr * 0.93, 0.62 + Math.random() * 0.2, 0, 1.0);
      }
      // Gelegentlich ein paar Funken
      h.accK += dt * 1.2 * h.sparks * lod;
      while (h.accK >= 1) {
        h.accK -= 1;
        const n = 3 + Math.floor(Math.random() * 5);
        const sq = Math.sqrt(S / 20);
        for (let k = 0; k < n; k++) {
          randDir(_rd);
          const sp = S * (2 + Math.random() * 3);
          putSpark(w.spark, now, p.x, p.y, p.z, _rd.x * sp + up.x * S, _rd.y * sp + up.y * S, _rd.z * sp + up.z * S, 0.8,
            -up.x * S * 0.8, -up.y * S * 0.8, -up.z * S * 0.8, 0.06, 0.5 + Math.random() * 0.7, 0.1 * sq + 0.06, 1.1, 4.0, 2.0, 0.5, 1.5);
        }
      }
    }
  }
}

const _tmpC = new THREE.Color();
const _tmpV = new THREE.Vector3();
const _dV = new THREE.Vector3();
const _dQ = new THREE.Quaternion();
const _dE = new THREE.Euler();
const _zero = new THREE.Vector3();

// ---------- Trümmer (Pool) ----------
// Rumpfteile, die bei den Explosionen eines sterbenden Zerstörers ins All geschleudert werden: drehen sich,
// brennen mit Rauchspur, stürzen nahe am Planeten mit ab und verglühen in der Atmosphäre.
export class Debris {
  constructor(scene, particles, max = 220) {
    this.particles = particles;
    this.items = [];
    const geos = [
      new THREE.BoxGeometry(1, 0.32, 0.7),
      new THREE.BoxGeometry(1.5, 0.18, 0.45),
      new THREE.IcosahedronGeometry(0.6, 0),
      new THREE.TetrahedronGeometry(0.75, 0),
      new THREE.CylinderGeometry(0.25, 0.4, 1.3, 6),
    ];
    const cold = new THREE.MeshStandardMaterial({ color: 0x5a6068, metalness: 0.6, roughness: 0.55 });
    const hot = new THREE.MeshStandardMaterial({ color: 0x3a3430, metalness: 0.5, roughness: 0.6, emissive: 0xff5a18, emissiveIntensity: 1.3 });
    for (let i = 0; i < max; i++) {
      const m = new THREE.Mesh(geos[i % geos.length], i % 3 === 0 ? hot : cold);
      const glow = glowSprite(0xff7a2a, 2.6);
      m.add(glow);
      m.visible = false;
      scene.add(m);
      this.items.push({ mesh: m, glow, vel: new THREE.Vector3(), spin: new THREE.Vector3(), life: 0, maxLife: 1, size: 1, burning: false, active: false });
    }
    this.next = 0;
  }

  // n Teile vom Punkt pos aus wegschleudern (baseVel: Geschwindigkeit des Schiffs)
  spawn(pos, baseVel, n = 6, sizeMin = 6, sizeMax = 26, speed = 90) {
    for (let k = 0; k < n; k++) {
      const it = this.items[this.next];
      this.next = (this.next + 1) % this.items.length;
      it.active = true;
      it.size = sizeMin + Math.random() * (sizeMax - sizeMin);
      it.maxLife = it.life = 7 + Math.random() * 9;
      it.burning = Math.random() < 0.65;
      it.glow.visible = it.burning;
      it.glow.material.opacity = 0.9;
      it.mesh.position.copy(pos);
      it.mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      it.mesh.scale.set(it.size, it.size * (0.5 + Math.random()), it.size * (0.6 + Math.random() * 0.8));
      it.mesh.visible = true;
      it.vel.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(speed * (0.35 + Math.random() * 0.9));
      if (baseVel) it.vel.add(baseVel);
      it.spin.set((Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3);
    }
  }

  get activeCount() {
    let n = 0;
    for (const it of this.items) if (it.active) n++;
    return n;
  }

  update(dt) {
    const PL = CONFIG.planet;
    for (const it of this.items) {
      if (!it.active) continue;
      it.life -= dt;
      const p = it.mesh.position;
      const aa = atmoAltitude(p);
      if (aa < PL.fallZone) it.vel.addScaledVector(downDir(p, _dV), PL.gravity * 1.5 * dt);
      p.addScaledVector(it.vel, dt);
      _dQ.setFromEuler(_dE.set(it.spin.x * dt, it.spin.y * dt, it.spin.z * dt));
      it.mesh.quaternion.multiply(_dQ);
      const fade = Math.min(1, it.life / 1.5);
      if (it.burning) {
        it.glow.material.opacity = (0.55 + Math.random() * 0.4) * fade;
        if (Math.random() < 0.5) this.particles.trail(p, aa < 0 ? 0xffb060 : 0xff7a30, 0.9);
        // Dunkle Rauchspur (gemeinsamer Rauch-Pool)
        if (aa >= 0 && this.particles.smoke && Math.random() < dt * 5) this.particles.smoke(p, _zero, it.size * 0.9, 2.6 + Math.random() * 1.6, 0x1a1b1e, 0.45, 0.6);
      }
      if (aa < 0) {
        // Wiedereintritt: Teil glüht auf und verglüht schneller
        it.burning = true;
        it.glow.visible = true;
        it.life -= dt * 1.5;
      }
      if (it.life <= 0 || aa < -1500) {
        if (it.life <= 0 && Math.random() < 0.25) this.particles.explosion(p.clone(), 0.5 + it.size / 30);
        this.kill(it);
      }
    }
  }

  kill(it) {
    it.active = false;
    it.mesh.visible = false;
  }

  clear() {
    for (const it of this.items) this.kill(it);
  }
}

// ---------- Laserbolzen (Pool) ----------
// Wie in Star Wars: Squadrons (Improvements 5b, nach Einzelbildern von youtube.com/watch?v=mZ4J4LeMAIQ): scharfe, satt
// gefärbte „Neonröhren“ mit schmalem, fast weißem Kern, engem Lichthof und leicht abgerundeten Enden. Eigene Schüsse
// ziehen von den Flügelspitzen als lange Streifen zur Bildmitte, an der Kanone blitzt die Mündung weiß auf.
// Gezeichnet wird ein Band, das immer zur Kamera zeigt: Kopf und Schwanz werden projiziert, die Breite wird am
// Bildschirm gesetzt. Von hinten sieht der Bolzen dadurch nicht mehr wie eine leuchtende Kapsel aus (Improvements 5:
// drei Zylinder). Ferne Bolzen behalten eine Mindestbreite und werden dafür dunkler. Der Ursprung des Mesh ist der
// Kopf, der Schwanz liegt bei +Z (der Bolzen fliegt nach −Z). Nach dem Abschuss wächst die Länge aus der Mündung
// heraus. Geschütztürme und Zerstörer-Hauptgeschütze skalieren das Mesh (x/y dicker, z länger).
export const LASER_RES = { value: new THREE.Vector2(1280, 720) }; // Zeichenpuffer in Pixeln (setzt game.js)
const BOLT_VERT = /* glsl */ `
  uniform float len, radius, minPix, maxPix, halo;
  uniform vec2 uRes;
  attribute float aEnd, aSide;
  varying vec3 vQW;
  varying float vLw, vDim;
  void main() {
    float sx = length(modelMatrix[0].xyz);
    vec4 h = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec4 t = modelViewMatrix * vec4(0.0, 0.0, len, 1.0);
    float zn = -0.6;
    if (h.z > zn && t.z > zn) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    // ein Ende hinter der Kamera: auf die Nahebene ziehen
    if (h.z > zn) h = mix(t, h, (t.z - zn) / (t.z - h.z));
    if (t.z > zn) t = mix(h, t, (h.z - zn) / (h.z - t.z));
    vec4 ch = projectionMatrix * h, ct = projectionMatrix * t;
    vec2 hs = uRes * 0.5;
    vec2 ph = ch.xy / ch.w * hs, pt = ct.xy / ct.w * hs;
    vec2 ax = ph - pt;
    float L = length(ax);
    vec2 d = L > 1e-3 ? ax / L : vec2(0.0, 1.0);
    vec2 n = vec2(-d.y, d.x);
    float py = projectionMatrix[1][1] * hs.y;
    float rH = min(radius * sx * py / max(-h.z, 0.1), maxPix * sx), rT = min(radius * sx * py / max(-t.z, 0.1), maxPix * sx);
    float wH = max(rH, minPix), wT = max(rT, minPix);
    bool head = aEnd > 0.5;
    float w = head ? wH : wT;
    vec4 c = head ? ch : ct;
    c.xy += (n * aSide + d * (head ? 1.0 : -1.0)) * w * halo / hs * c.w;
    float wm = 0.5 * (wH + wT);
    vLw = L / wm;
    // Bildschirmlineare Koordinaten (Teilen durch w im Fragment-Shader): längs in Radien ab Schwanz, quer in Radien
    vQW = vec3(vec2(head ? vLw + halo : -halo, aSide * halo) * c.w, c.w);
    vDim = (head ? rH : rT) / w;
    gl_Position = c;
  }
`;
const BOLT_FRAG = /* glsl */ `
  uniform vec3 color, coreColor;
  uniform float opacity, glow;
  varying vec3 vQW;
  varying float vLw, vDim;
  void main() {
    vec2 q = vQW.xy / vQW.z;
    float dx = q.x < 0.0 ? -q.x : max(q.x - vLw, 0.0);
    float rr = length(vec2(dx, q.y));
    float core = exp(-rr * rr * 14.0);
    float body = 1.0 - smoothstep(0.55, 1.0, rr);
    float hof = exp(-rr * rr * 0.9) * glow;
    // zum Schwanz hin etwas schwächer
    float along = clamp(q.x / max(vLw, 1e-3), 0.0, 1.0);
    float fade = mix(0.5, 1.0, smoothstep(0.0, 0.45, along));
    vec3 col = (coreColor * core + color * body + color * hof) * fade;
    col *= mix(1.0, clamp(vDim, 0.0, 1.0), 0.55);
    gl_FragColor = vec4(col * opacity, 1.0);
  }
`;
function boltGeometry() {
  const geo = new THREE.BufferGeometry();
  // 4 Ecken: Schwanz/Kopf × links/rechts
  geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(12), 3));
  geo.setAttribute('aEnd', new THREE.Float32BufferAttribute([0, 0, 1, 1], 1));
  geo.setAttribute('aSide', new THREE.Float32BufferAttribute([-1, 1, -1, 1], 1));
  geo.setIndex([0, 2, 1, 1, 2, 3]);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  return geo;
}
export const BOLT = { len: 30, radius: 0.17, minPix: 1.1, maxPix: 9, halo: 2.6 };

export class LaserPool {
  constructor(scene, color, max = 300) {
    this.items = [];
    const c = new THREE.Color(color);
    // satter Mantel in Laserfarbe, Kern fast weiß (leicht getönt), schmaler Hof
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: c.clone().multiplyScalar(2.2) },
        coreColor: { value: c.clone().lerp(new THREE.Color(1, 1, 1), 0.5).multiplyScalar(2.6) },
        opacity: { value: 1.0 },
        glow: { value: 0.16 },
        len: { value: BOLT.len },
        radius: { value: BOLT.radius },
        minPix: { value: BOLT.minPix },
        maxPix: { value: BOLT.maxPix },
        halo: { value: BOLT.halo },
        uRes: LASER_RES,
      },
      vertexShader: BOLT_VERT,
      fragmentShader: BOLT_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const geo = boltGeometry();
    for (let i = 0; i < max; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.renderOrder = 3;
      m.visible = false;
      m.frustumCulled = false;
      scene.add(m);
      this.items.push({ mesh: m, vel: new THREE.Vector3(), prev: new THREE.Vector3(), life: 0, damage: 0, active: false, owner: null, speed: 0, run: 0, baseZ: 0 });
    }
    this.next = 0;
    // Mündungsblitz: kurzer, weißer Leuchtpunkt an der Kanone (fliegt mit dem Schützen mit)
    const fm = new THREE.SpriteMaterial({ map: glowTexture(), color: c.clone().lerp(new THREE.Color(1, 1, 1), 0.6).multiplyScalar(2.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    this.flashes = [];
    for (let i = 0; i < 8; i++) {
      const s = new THREE.Sprite(fm);
      s.visible = false;
      s.renderOrder = 3;
      scene.add(s);
      this.flashes.push({ s, t: 0, vel: new THREE.Vector3() });
    }
    this.nextFlash = 0;
  }

  fire(pos, dir, speed, life, damage, owner, baseVel, flashSize = 0) {
    const it = this.items[this.next];
    this.next = (this.next + 1) % this.items.length;
    it.active = true;
    it.life = life;
    it.damage = damage;
    it.owner = owner;
    it.speed = speed;
    it.run = 0;
    if (!it.baseZ) it.baseZ = it.mesh.scale.z;
    it.mesh.scale.z = it.baseZ * 0.02;
    it.vel.copy(dir).multiplyScalar(speed);
    if (baseVel) it.vel.add(baseVel);
    it.mesh.position.copy(pos);
    it.prev.copy(pos);
    it.mesh.visible = true;
    _q.setFromUnitVectors(_fwd, dir);
    it.mesh.quaternion.copy(_q);
    if (flashSize > 0) {
      const f = this.flashes[this.nextFlash];
      this.nextFlash = (this.nextFlash + 1) % this.flashes.length;
      f.t = 0.07;
      f.size = flashSize;
      f.s.position.copy(pos);
      f.s.scale.setScalar(flashSize);
      f.s.visible = true;
      if (baseVel) f.vel.copy(baseVel);
      else f.vel.set(0, 0, 0);
    }
    return it;
  }

  kill(it) {
    it.active = false;
    it.mesh.visible = false;
  }

  update(dt) {
    for (const it of this.items) {
      if (!it.active) continue;
      it.life -= dt;
      if (it.life <= 0) {
        this.kill(it);
        continue;
      }
      it.prev.copy(it.mesh.position);
      it.mesh.position.addScaledVector(it.vel, dt);
      // Länge wächst aus der Mündung heraus (Schwanz bleibt anfangs an der Kanone)
      if (it.run < 1) {
        it.run = Math.min(1, it.run + (it.speed * dt) / (BOLT.len * it.baseZ));
        it.mesh.scale.z = it.baseZ * Math.max(0.02, it.run);
      }
    }
    for (const f of this.flashes) {
      if (!f.s.visible) continue;
      f.t -= dt;
      if (f.t <= 0) {
        f.s.visible = false;
        continue;
      }
      f.s.position.addScaledVector(f.vel, dt);
      f.s.scale.setScalar(f.size * (0.6 + 0.4 * (f.t / 0.07)));
    }
  }

  clear() {
    for (const it of this.items) this.kill(it);
    for (const f of this.flashes) f.s.visible = false;
  }
}

const _q = new THREE.Quaternion();
const _fwd = new THREE.Vector3(0, 0, -1);

// ---------- Weltraumkulisse ----------
// Prozeduraler Nebel-Himmel (Shader), mehrlagiges Sternenfeld, Sonne. Der Planet steckt in planet.js.
const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * p;
  }
`;
const SKY_FRAG = /* glsl */ `
  varying vec3 vDir;
  float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float noise(vec3 x) {
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
  void main() {
    vec3 d = normalize(vDir);
    // Milchstraßen-Band
    float bd = dot(d, normalize(vec3(0.25, 1.0, 0.35))) * 3.2;
    float band = exp(-bd * bd);
    float n1 = fbm(d * 2.2 + vec3(3.1, 0.0, 1.7));
    float n2 = fbm(d * 4.5 + vec3(n1 * 2.0));
    float dust = smoothstep(0.45, 0.75, fbm(d * 7.0 + 11.0));
    vec3 col = vec3(0.004, 0.006, 0.016);
    vec3 neb1 = vec3(0.16, 0.06, 0.30);   // violett
    vec3 neb2 = vec3(0.04, 0.14, 0.30);   // blau
    vec3 neb3 = vec3(0.30, 0.08, 0.10);   // rötlich
    float m1 = smoothstep(0.5, 0.9, n2) * (0.2 + band * 0.8) * 0.6;
    float m2 = smoothstep(0.58, 0.92, n1) * 0.5;
    col += neb2 * m1 + neb1 * m2 * (0.4 + band * 0.6);
    col += neb3 * smoothstep(0.66, 0.95, fbm(d * 3.0 + 5.0)) * 0.45;
    col += vec3(0.07, 0.065, 0.085) * band * (0.3 + 0.7 * n2);
    col *= 1.0 - dust * 0.55 * band;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function starLayer(n, radius, size, brightMin, brightMax) {
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const c = new THREE.Color();
  const v = new THREE.Vector3();
  const bandN = new THREE.Vector3(0.25, 1.0, 0.35).normalize();
  for (let i = 0; i < n; i++) {
    // Häufung im Milchstraßen-Band
    do {
      v.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1);
    } while (v.lengthSq() > 1 || v.lengthSq() < 0.01);
    v.normalize();
    if (Math.random() < 0.45) v.addScaledVector(bandN, -v.dot(bandN) * 0.85).normalize();
    v.multiplyScalar(radius);
    pos.set([v.x, v.y, v.z], i * 3);
    const r = Math.random();
    c.setHSL(r < 0.6 ? 0.6 : r < 0.85 ? 0.1 : 0.0, 0.25 + Math.random() * 0.45, 0.65 + Math.random() * 0.3);
    const b = brightMin + Math.random() * (brightMax - brightMin);
    col.set([c.r * b, c.g * b, c.b * b], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      size, sizeAttenuation: false, vertexColors: true, depthWrite: false, fog: false,
      map: glowTexture(), transparent: true, blending: THREE.AdditiveBlending,
    })
  );
  pts.renderOrder = -9;
  return pts;
}

export const SUN_POS = new THREE.Vector3(5000, 2400, -4000);

export function buildSpace(scene) {
  const sky = new THREE.Group();

  // Himmelskugel mit Nebel
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(9500, 48, 32),
    new THREE.ShaderMaterial({ vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, fog: false })
  );
  dome.renderOrder = -10;
  sky.add(dome);

  // Sterne in drei Helligkeitsstufen
  sky.add(starLayer(9000, 9000, 2.2, 0.25, 0.7));
  sky.add(starLayer(2200, 9000, 3.6, 0.5, 1.0));
  sky.add(starLayer(160, 9000, 7.5, 0.8, 1.4));

  // Sonne
  const sun = glowSprite2(0xfff0d0, 1400);
  sun.position.copy(SUN_POS);
  sky.add(sun);
  const sunCore = glowSprite2(0xffffff, 380);
  sunCore.position.copy(sun.position);
  sky.add(sunCore);

  scene.add(sky);

  const hemi = new THREE.HemisphereLight(0x9ab8e8, 0x302028, 0.45);
  scene.add(hemi);
  const dir = new THREE.DirectionalLight(0xfff2dd, 1.15);
  dir.position.copy(SUN_POS);
  scene.add(dir);
  // Vom Planeten unten zurückgeworfenes, bläuliches Licht
  const fill = new THREE.DirectionalLight(0x6f94d0, 0.75);
  fill.position.set(0, -1, 0);
  scene.add(fill);
  const amb = new THREE.AmbientLight(0x303040, 0.4);
  scene.add(amb);
  return sky;
}

function glowSprite2(color, size) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(),
      color,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    })
  );
  s.scale.setScalar(size);
  return s;
}

// ---------- Geschwindigkeitsstreifen (Boost) ----------
// Staubteilchen rund um die Kamera, die mit der Geschwindigkeit zu Streifen gezogen werden.
export class SpeedLines {
  constructor(scene, count = 700, range = 220) {
    this.count = count;
    this.range = range;
    this.pts = new Float32Array(count * 3);
    this.pos = new Float32Array(count * 6);
    this.col = new Float32Array(count * 6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.geo = geo;
    this.mat = new THREE.LineBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.lines = new THREE.LineSegments(geo, this.mat);
    this.lines.frustumCulled = false;
    scene.add(this.lines);
    this.initialized = false;
  }

  respawn(i, center, fwd, ahead) {
    const R = this.range;
    let x, y, z;
    do {
      x = Math.random() * 2 - 1; y = Math.random() * 2 - 1; z = Math.random() * 2 - 1;
    } while (x * x + y * y + z * z > 1);
    const p = _sv.set(x * R, y * R, z * R).add(center);
    if (ahead) p.addScaledVector(fwd, R * (0.6 + Math.random() * 0.5));
    this.pts[i * 3] = p.x; this.pts[i * 3 + 1] = p.y; this.pts[i * 3 + 2] = p.z;
  }

  // vel: Weltgeschwindigkeit des Spielers, boost: 0..1 (geglättet)
  update(camPos, vel, boost) {
    const fwd = _sf.copy(vel).normalize();
    const speed = vel.length();
    if (!this.initialized) {
      for (let i = 0; i < this.count; i++) this.respawn(i, camPos, fwd, false);
      this.initialized = true;
    }
    const R2 = this.range * this.range;
    const len = 0.02 + speed * (0.012 + boost * 0.09);
    const vis = Math.min(1, speed / 150) * 0.1 + boost * 0.9;
    this.mat.opacity = vis;
    this.lines.visible = vis > 0.01;
    for (let i = 0; i < this.count; i++) {
      const k = i * 3;
      const dx = this.pts[k] - camPos.x, dy = this.pts[k + 1] - camPos.y, dz = this.pts[k + 2] - camPos.z;
      if (dx * dx + dy * dy + dz * dz > R2) this.respawn(i, camPos, fwd, speed > 1);
      const px = this.pts[k], py = this.pts[k + 1], pz = this.pts[k + 2];
      const o = i * 6;
      this.pos[o] = px; this.pos[o + 1] = py; this.pos[o + 2] = pz;
      this.pos[o + 3] = px - vel.x * len; this.pos[o + 4] = py - vel.y * len; this.pos[o + 5] = pz - vel.z * len;
      const b = 0.5 + ((i * 37) % 50) / 100;
      this.col[o] = 0.75 * b; this.col[o + 1] = 0.85 * b; this.col[o + 2] = 1.0 * b;
      this.col[o + 3] = 0; this.col[o + 4] = 0; this.col[o + 5] = 0;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
  }

  hide() {
    this.lines.visible = false;
  }
}
const _sv = new THREE.Vector3();
const _sf = new THREE.Vector3();

// Radiale Bewegungsunschärfe (Zoom-Blur): Bildmitte bleibt scharf, Ränder verschwimmen.
export const ZoomBlurShader = {
  uniforms: {
    tDiffuse: { value: null },
    strength: { value: 0 },
    center: { value: new THREE.Vector2(0.5, 0.5) },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform float strength; uniform vec2 center; varying vec2 vUv;
    void main() {
      vec2 d = vUv - center;
      float r = length(d);
      float amt = strength * smoothstep(0.08, 0.6, r);
      vec4 acc = vec4(0.0); float tot = 0.0;
      for (int i = 0; i < 16; i++) {
        float t = float(i) / 15.0;
        float w = 1.0 - t * 0.6;
        acc += texture2D(tDiffuse, vUv - d * t * amt) * w;
        tot += w;
      }
      gl_FragColor = acc / tot;
    }
  `,
};
