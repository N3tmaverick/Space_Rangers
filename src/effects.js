// Partikel-Explosionen, Schockwellen, Laserbolzen und Weltraumkulisse.

import * as THREE from 'three';
import { glowTexture } from './models.js';

// ---------- Partikel ----------
export class Particles {
  constructor(scene, max = 4000) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    this.base = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    this.next = 0;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.geo = geo;
    const mat = new THREE.PointsMaterial({
      size: 2.2,
      map: glowTexture(),
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    // Partikel weit weg parken
    for (let i = 0; i < max; i++) this.pos[i * 3 + 1] = -1e6;

    // Schockwellen-Ringe und Blitze
    this.flashes = [];
    this.scene = scene;
    this.ringGeo = new THREE.RingGeometry(0.85, 1, 40);
  }

  emit(p, v, color, life) {
    const i = this.next;
    this.next = (this.next + 1) % this.max;
    this.pos[i * 3] = p.x;
    this.pos[i * 3 + 1] = p.y;
    this.pos[i * 3 + 2] = p.z;
    this.vel[i * 3] = v.x;
    this.vel[i * 3 + 1] = v.y;
    this.vel[i * 3 + 2] = v.z;
    this.base[i * 3] = color.r;
    this.base[i * 3 + 1] = color.g;
    this.base[i * 3 + 2] = color.b;
    this.life[i] = life;
    this.maxLife[i] = life;
  }

  explosion(p, size = 1, palette = 'fire') {
    const n = Math.floor(60 * size + 20);
    const c = new THREE.Color();
    const v = new THREE.Vector3();
    for (let k = 0; k < n; k++) {
      v.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize();
      v.multiplyScalar((10 + Math.random() * 40) * Math.sqrt(size));
      if (palette === 'fire') c.setHSL(0.03 + Math.random() * 0.1, 1, 0.5 + Math.random() * 0.3);
      else if (palette === 'blue') c.setHSL(0.55 + Math.random() * 0.05, 1, 0.6);
      else c.setHSL(0.0, 0.0, 0.8);
      this.emit(p, v, c, 0.6 + Math.random() * 0.9 * Math.sqrt(size));
    }
    // Funken
    for (let k = 0; k < n / 2; k++) {
      v.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize();
      v.multiplyScalar((50 + Math.random() * 80) * Math.sqrt(size));
      c.setRGB(1, 0.9, 0.6);
      this.emit(p, v, c, 0.3 + Math.random() * 0.4);
    }
    this.flash(p, size);
  }

  sparks(p, color = 0xffcc66, n = 10) {
    const c = new THREE.Color(color);
    const v = new THREE.Vector3();
    for (let k = 0; k < n; k++) {
      v.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize().multiplyScalar(20 + Math.random() * 40);
      this.emit(p, v, c, 0.2 + Math.random() * 0.3);
    }
  }

  trail(p, color, life = 0.5) {
    _tmpC.set(color);
    _tmpV.set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2);
    this.emit(p, _tmpV, _tmpC, life);
  }

  flash(p, size) {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture(),
        color: 0xffd090,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
      })
    );
    s.position.copy(p);
    s.scale.setScalar(10 * size);
    this.scene.add(s);
    const ring = new THREE.Mesh(
      this.ringGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffb070,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    ring.position.copy(p);
    ring.lookAt(p.x + Math.random() - 0.5, p.y + 1, p.z + Math.random() - 0.5);
    this.scene.add(ring);
    this.flashes.push({ s, ring, t: 0, dur: 0.5 + size * 0.25, size });
  }

  update(dt) {
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      const i3 = i * 3;
      if (this.life[i] <= 0) {
        this.pos[i3 + 1] = -1e6;
        this.col[i3] = this.col[i3 + 1] = this.col[i3 + 2] = 0;
        continue;
      }
      const damp = 1 - 1.2 * dt;
      this.vel[i3] *= damp;
      this.vel[i3 + 1] *= damp;
      this.vel[i3 + 2] *= damp;
      this.pos[i3] += this.vel[i3] * dt;
      this.pos[i3 + 1] += this.vel[i3 + 1] * dt;
      this.pos[i3 + 2] += this.vel[i3 + 2] * dt;
      const f = this.life[i] / this.maxLife[i];
      this.col[i3] = this.base[i3] * f;
      this.col[i3 + 1] = this.base[i3 + 1] * f;
      this.col[i3 + 2] = this.base[i3 + 2] * f;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;

    for (let k = this.flashes.length - 1; k >= 0; k--) {
      const f = this.flashes[k];
      f.t += dt;
      const a = f.t / f.dur;
      if (a >= 1) {
        this.scene.remove(f.s);
        this.scene.remove(f.ring);
        f.s.material.dispose();
        f.ring.material.dispose();
        this.flashes.splice(k, 1);
        continue;
      }
      f.s.material.opacity = 1 - a;
      f.s.scale.setScalar(10 * f.size * (1 + a));
      f.ring.scale.setScalar(4 + a * 30 * f.size);
      f.ring.material.opacity = (1 - a) * 0.8;
    }
  }
}

const _tmpC = new THREE.Color();
const _tmpV = new THREE.Vector3();

// ---------- Laserbolzen (Pool) ----------
export class LaserPool {
  constructor(scene, color, max = 300) {
    this.items = [];
    const geo = new THREE.CylinderGeometry(0.18, 0.18, 7, 5);
    geo.rotateX(Math.PI / 2);
    const coreGeo = new THREE.CylinderGeometry(0.07, 0.07, 6, 4);
    coreGeo.rotateX(Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (let i = 0; i < max; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.add(new THREE.Mesh(coreGeo, coreMat));
      m.visible = false;
      scene.add(m);
      this.items.push({ mesh: m, vel: new THREE.Vector3(), prev: new THREE.Vector3(), life: 0, damage: 0, active: false, owner: null });
    }
    this.next = 0;
  }

  fire(pos, dir, speed, life, damage, owner, baseVel) {
    const it = this.items[this.next];
    this.next = (this.next + 1) % this.items.length;
    it.active = true;
    it.life = life;
    it.damage = damage;
    it.owner = owner;
    it.vel.copy(dir).multiplyScalar(speed);
    if (baseVel) it.vel.add(baseVel);
    it.mesh.position.copy(pos);
    it.prev.copy(pos);
    it.mesh.visible = true;
    _q.setFromUnitVectors(_fwd, dir);
    it.mesh.quaternion.copy(_q);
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
    }
  }

  clear() {
    for (const it of this.items) this.kill(it);
  }
}

const _q = new THREE.Quaternion();
const _fwd = new THREE.Vector3(0, 0, -1);

// ---------- Weltraumkulisse ----------
// Prozeduraler Nebel-Himmel (Shader), mehrlagiges Sternenfeld, Planet mit Wolken, Sonne.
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

// Einfaches Wert-Rauschen für Canvas-Texturen (horizontal kachelbar)
function valueNoise2D(w, h, cell, seed) {
  const gw = Math.ceil(w / cell), gh = Math.ceil(h / cell) + 1;
  let s = seed >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const grid = new Float32Array(gw * gh).map(() => rnd());
  return (x, y) => {
    const gx = x / cell, gy = y / cell;
    const x0 = Math.floor(gx), y0 = Math.floor(gy);
    const fx = gx - x0, fy = gy - y0;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const G = (i, j) => grid[(((j % gh) + gh) % gh) * gw + (((i % gw) + gw) % gw)];
    const a = G(x0, y0) + (G(x0 + 1, y0) - G(x0, y0)) * sx;
    const b = G(x0, y0 + 1) + (G(x0 + 1, y0 + 1) - G(x0, y0 + 1)) * sx;
    return a + (b - a) * sy;
  };
}

function planetTextures() {
  const W = 1024, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const img = g.createImageData(W, H);
  const octs = [64, 32, 16, 8, 4].map((c, i) => valueNoise2D(W, H, c, 11 + i * 7));
  const cloudOcts = [96, 48, 24, 12, 6].map((c, i) => valueNoise2D(W, H, c, 101 + i * 13));
  const fbm = (fns, x, y) => { let v = 0, a = 0.5, t = 0; for (const f of fns) { v += a * f(x, y); t += a; a *= 0.5; } return v / t; };
  for (let y = 0; y < H; y++) {
    const lat = Math.abs(y / H - 0.5) * 2;
    for (let x = 0; x < W; x++) {
      const e = fbm(octs, x, y);
      let r, gg, b;
      if (e < 0.52) { // Ozean
        const d = e / 0.52;
        r = 10 + d * 20; gg = 40 + d * 50; b = 90 + d * 70;
      } else if (e < 0.54) { r = 150; gg = 145; b = 110; }
      else { // Land
        const d = (e - 0.54) / 0.46;
        r = 60 + d * 90; gg = 90 + d * 50; b = 45 + d * 30;
      }
      if (lat > 0.82) { r = gg = b = 235; }
      const c = fbm(cloudOcts, x, y);
      const cl = Math.max(0, Math.min(1, (c - 0.5) * 3.2));
      r = r + (245 - r) * cl; gg = gg + (248 - gg) * cl; b = b + (255 - b) * cl;
      const k = (y * W + x) * 4;
      img.data[k] = r; img.data[k + 1] = gg; img.data[k + 2] = b; img.data[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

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

  // Planet mit Atmosphärensaum
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1100, 64, 48),
    new THREE.MeshStandardMaterial({ map: planetTextures(), roughness: 1, metalness: 0, envMapIntensity: 0, fog: false })
  );
  planet.position.set(-4200, -2400, -6400);
  planet.rotation.set(0.35, 1.2, 0.25);
  sky.add(planet);
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(1160, 64, 48),
    new THREE.ShaderMaterial({
      uniforms: { sunDir: { value: new THREE.Vector3(5000, 2400, -4000).normalize() } },
      vertexShader: /* glsl */ `
        varying vec3 vN; varying vec3 vV; varying vec3 vW;
        void main() {
          vN = normalize(mat3(modelMatrix) * normal);
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz; vV = normalize(cameraPosition - w.xyz);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 sunDir; varying vec3 vN; varying vec3 vV; varying vec3 vW;
        void main() {
          float rim = pow(1.0 - max(dot(vN, vV), 0.0), 3.0);
          float lit = smoothstep(-0.3, 0.6, dot(vN, sunDir));
          gl_FragColor = vec4(vec3(0.35, 0.6, 1.0) * rim * (0.25 + lit * 1.6), rim);
        }`,
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide, fog: false,
    })
  );
  atmo.position.copy(planet.position);
  sky.add(atmo);

  // Sonne
  const sun = glowSprite2(0xfff0d0, 1400);
  sun.position.set(5000, 2400, -4000);
  sky.add(sun);
  const sunCore = glowSprite2(0xffffff, 380);
  sunCore.position.copy(sun.position);
  sky.add(sunCore);

  scene.add(sky);

  const hemi = new THREE.HemisphereLight(0x9ab8e8, 0x302028, 0.7);
  scene.add(hemi);
  const dir = new THREE.DirectionalLight(0xfff2dd, 2.3);
  dir.position.set(5000, 2400, -4000);
  scene.add(dir);
  const fill = new THREE.DirectionalLight(0x6688cc, 0.6);
  fill.position.set(-4200, -2400, -6400);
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
