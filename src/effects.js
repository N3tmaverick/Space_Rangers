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
export function buildSpace(scene) {
  // Sterne
  const n = 6000;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize().multiplyScalar(9000);
    pos.set([v.x, v.y, v.z], i * 3);
    c.setHSL(Math.random() < 0.7 ? 0.6 : 0.08, 0.3 + Math.random() * 0.4, 0.6 + Math.random() * 0.4);
    const b = 0.4 + Math.random() * 0.6;
    col.set([c.r * b, c.g * b, c.b * b], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, depthWrite: false, fog: false })
  );
  stars.renderOrder = -10;
  const sky = new THREE.Group();
  sky.add(stars);

  // Nebel
  const nebulaColors = [0x3a1a6a, 0x123a6a, 0x6a1a3a, 0x1a5a5a];
  for (let i = 0; i < 9; i++) {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture(),
        color: nebulaColors[i % nebulaColors.length],
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    const v = new THREE.Vector3(Math.random() * 2 - 1, (Math.random() * 2 - 1) * 0.5, Math.random() * 2 - 1).normalize().multiplyScalar(7000);
    s.position.copy(v);
    s.scale.setScalar(3500 + Math.random() * 4000);
    sky.add(s);
  }

  // Planet
  const planetTex = (() => {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 256;
    const g = cv.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, '#2a4a7a');
    grd.addColorStop(0.5, '#4a7aa0');
    grd.addColorStop(1, '#203858');
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = `rgba(${200 + Math.random() * 55},${200 + Math.random() * 55},255,${0.08 + Math.random() * 0.15})`;
      g.fillRect(0, Math.random() * 256, 512, 2 + Math.random() * 10);
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1400, 48, 32),
    new THREE.MeshStandardMaterial({ map: planetTex, roughness: 1, metalness: 0, fog: false })
  );
  planet.position.set(-3500, -1600, -5200);
  planet.rotation.z = 0.3;
  sky.add(planet);
  const atmo = glowSprite2(0x6aa8ff, 3600);
  atmo.position.copy(planet.position);
  sky.add(atmo);

  // Sonne
  const sun = glowSprite2(0xfff0d0, 1600);
  sun.position.set(5000, 2400, -4000);
  sky.add(sun);

  scene.add(sky);

  const hemi = new THREE.HemisphereLight(0x9ab8e8, 0x302028, 1.4);
  scene.add(hemi);
  const dir = new THREE.DirectionalLight(0xfff2dd, 2.4);
  dir.position.set(5000, 2400, -4000);
  scene.add(dir);
  const amb = new THREE.AmbientLight(0x303040, 0.6);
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
