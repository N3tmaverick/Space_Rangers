// Spielobjekte: Rumpf-Kollision, Spieler, feindliche Jäger, Kreuzer, Türme, Raketen.

import * as THREE from 'three';
import { CONFIG } from './config.js';
import { buildPlayerShip, buildEnemyFighter, buildTurret, buildMissile, glowSprite } from './models.js';
import { atmoAltitude, downDir } from './planet.js';

const FWD = new THREE.Vector3(0, 0, -1);
const UP = new THREE.Vector3(0, 1, 0);
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _e1 = new THREE.Euler();
const _m1 = new THREE.Matrix4();

// Kürzester Abstand Punkt–Segment (für schnelle Projektile)
export function segmentSphere(a, b, c, r) {
  _v1.subVectors(b, a);
  const len2 = _v1.lengthSq();
  let t = 0;
  if (len2 > 0) t = Math.max(0, Math.min(1, _v2.subVectors(c, a).dot(_v1) / len2));
  _v3.copy(a).addScaledVector(_v1, t);
  return _v3.distanceToSquared(c) <= r * r;
}

// ---------- Statischer Rumpf aus Quadern (Träger, Kreuzer) ----------
export class StaticHull {
  constructor(group) {
    this.group = group;
    this.colliders = group.userData.colliders;
    this.hangarBox = group.userData.hangar;
    // Gleichmäßige Skalierung der Gruppe (große Schiffe): Kollisionsquader liegen in lokalen Einheiten
    this.scale = group.scale.x;
    this.radius = group.userData.radius * this.scale;
    this.center = new THREE.Vector3();
    this.inv = new THREE.Matrix4();
    this.normalMat = new THREE.Matrix3();
    this.refresh();
  }

  refresh() {
    this.group.updateMatrixWorld(true);
    this.inv.copy(this.group.matrixWorld).invert();
    this.normalMat.setFromMatrix4(this.group.matrixWorld);
    this.group.getWorldPosition(this.center);
  }

  near(p, extra = 0) {
    const r = this.radius + extra;
    return p.distanceToSquared(this.center) < r * r;
  }

  toLocal(p, out) {
    return out.copy(p).applyMatrix4(this.inv);
  }

  // Liegt der Punkt in einem Rumpfquader (erweitert um r)?
  pointInside(p, r = 0) {
    if (!this.near(p, r)) return false;
    const l = this.toLocal(p, _v1);
    r /= this.scale;
    for (const c of this.colliders) {
      if (l.x > c.min.x - r && l.x < c.max.x + r && l.y > c.min.y - r && l.y < c.max.y + r && l.z > c.min.z - r && l.z < c.max.z + r) return true;
    }
    return false;
  }

  // Schiebt eine Kugel aus dem Rumpf heraus. Gibt Welt-Normale zurück oder null.
  pushOut(p, r) {
    if (!this.near(p, r + 5)) return null;
    const l = this.toLocal(p, _v2);
    r /= this.scale;
    let hitNormal = null;
    for (let iter = 0; iter < 3; iter++) {
      let best = null;
      for (const c of this.colliders) {
        if (l.x <= c.min.x - r || l.x >= c.max.x + r || l.y <= c.min.y - r || l.y >= c.max.y + r || l.z <= c.min.z - r || l.z >= c.max.z + r) continue;
        const pens = [
          [l.x - (c.min.x - r), -1, 0, 0],
          [c.max.x + r - l.x, 1, 0, 0],
          [l.y - (c.min.y - r), 0, -1, 0],
          [c.max.y + r - l.y, 0, 1, 0],
          [l.z - (c.min.z - r), 0, 0, -1],
          [c.max.z + r - l.z, 0, 0, 1],
        ];
        let m = pens[0];
        for (const pe of pens) if (pe[0] < m[0]) m = pe;
        best = m;
        break;
      }
      if (!best) break;
      l.x += best[1] * best[0];
      l.y += best[2] * best[0];
      l.z += best[3] * best[0];
      hitNormal = new THREE.Vector3(best[1], best[2], best[3]);
    }
    if (!hitNormal) return null;
    p.copy(l).applyMatrix4(this.group.matrixWorld);
    return hitNormal.applyMatrix3(this.normalMat).normalize();
  }

  inHangar(p) {
    if (!this.near(p)) return false;
    const l = this.toLocal(p, _v1);
    const h = this.hangarBox;
    return l.x > h.min.x && l.x < h.max.x && l.y > h.min.y && l.y < h.max.y && l.z > h.min.z && l.z < h.max.z;
  }
}

// ---------- Spieler ----------
export class Player {
  constructor(scene) {
    this.mesh = buildPlayerShip();
    scene.add(this.mesh);
    this.radius = CONFIG.player.radius;
    this.vel = new THREE.Vector3();
    this.angVel = new THREE.Vector3();
    this.lives = CONFIG.player.lives;
    this.score = 0;
    this.reset();
  }

  get pos() {
    return this.mesh.position;
  }

  get quat() {
    return this.mesh.quaternion;
  }

  forward(out = new THREE.Vector3()) {
    return out.copy(FWD).applyQuaternion(this.mesh.quaternion);
  }

  reset() {
    this.alive = true;
    this.shield = CONFIG.player.shieldMax;
    this.hull = CONFIG.player.hullMax;
    this.missiles = CONFIG.missile.max;
    this.heat = 0;
    this.overheated = false;
    this.laserCd = 0;
    this.missileCd = 0;
    this.muzzleIdx = 0;
    this.speed = 0;
    this.throttle = 0;
    this.boost = CONFIG.player.boostMax;
    this.boosting = false;
    this.inHangar = false;
    this.lastDamage = -99;
    this.target = null;
    this.vel.set(0, 0, 0);
    this.angVel.set(0, 0, 0);
    this.mesh.visible = true;
  }

  spawnAt(pos, dir) {
    this.reset();
    this.mesh.position.copy(pos);
    this.mesh.quaternion.setFromUnitVectors(FWD, dir.clone().normalize());
  }

  updateFlight(dt, input, settings) {
    const P = CONFIG.player;
    const sens = settings.sensitivity;
    const inv = settings.invertPitch ? -1 : 1;
    const tPitch = input.axis('pitchUp', 'pitchDown') * P.pitchRate * sens * inv;
    const tYaw = input.axis('yawLeft', 'yawRight') * P.yawRate * sens;
    const tRoll = input.axis('rollLeft', 'rollRight') * P.rollRate * sens;
    const k = 1 - Math.exp(-8 * dt);
    this.angVel.x += (tPitch - this.angVel.x) * k;
    this.angVel.y += (tYaw - this.angVel.y) * k;
    this.angVel.z += (tRoll - this.angVel.z) * k;
    _q1.setFromEuler(_e1.set(this.angVel.x * dt, this.angVel.y * dt, this.angVel.z * dt, 'XYZ'));
    this.mesh.quaternion.multiply(_q1).normalize();

    // Schub
    this.throttle += input.axis('throttleUp', 'throttleDown') * 0.7 * dt;
    const braking = input.value('brake') > 0.3;
    if (braking) this.throttle -= 1.2 * dt;
    this.throttle = Math.max(0, Math.min(1, this.throttle));
    let target = this.throttle * P.maxSpeed;
    this.boosting = false;
    if (input.value('boost') > 0.3 && this.boost > 0) {
      target = P.boostSpeed;
      this.boosting = true;
      this.boost = Math.max(0, this.boost - P.boostDrain * dt);
    } else {
      this.boost = Math.min(P.boostMax, this.boost + P.boostRegen * dt);
    }
    if (braking) target = 0;
    const acc = (this.boosting ? P.accel * 1.8 : P.accel) * (braking ? 1.5 : 1);
    if (this.speed < target) this.speed = Math.min(target, this.speed + acc * dt);
    else this.speed = Math.max(target, this.speed - acc * dt);

    this.forward(this.vel).multiplyScalar(this.speed);
    this.mesh.position.addScaledVector(this.vel, dt);

    // Triebwerksflammen
    const f = 0.5 + (this.speed / P.boostSpeed) * 1.6 + (this.boosting ? 0.9 : 0);
    for (const e of this.mesh.userData.engines) e.scale.setScalar(f * (0.9 + Math.random() * 0.2));

    // Flügel: im Boost (Reiseflug) und im eigenen Hangar zusammengeklappt, sonst Kampfstellung
    const foilTarget = this.boosting || this.inHangar ? 0 : 1;
    const ud = this.mesh.userData;
    if (ud.setFoil) {
      const step = 1.6 * dt;
      ud.foil += Math.max(-step, Math.min(step, foilTarget - ud.foil));
      ud.setFoil(ud.foil * ud.foil * (3 - 2 * ud.foil));
    }
  }

  muzzleWorld(i, out) {
    return out.copy(this.mesh.userData.muzzles[i]).applyMatrix4(this.mesh.matrixWorld);
  }
}

// ---------- Feindlicher Jäger ----------
let fighterId = 0;
export class EnemyFighter {
  constructor(scene, cruiser) {
    this.id = ++fighterId;
    this.mesh = buildEnemyFighter();
    scene.add(this.mesh);
    this.scene = scene;
    this.cruiser = cruiser;
    this.type = 'fighter';
    this.name = 'Krait-Jäger';
    this.radius = CONFIG.enemyFighter.radius;
    this.hp = CONFIG.enemyFighter.hp;
    this.maxHp = this.hp;
    this.alive = true;
    this.speed = 60;
    this.fwd = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.state = 'launch';
    this.timer = 2.2;
    this.fireCd = 1 + Math.random();
    this.evadeDir = new THREE.Vector3();
    this.skill = 0.7 + Math.random() * 0.6;

    const L = cruiser.group.userData.launch;
    const p = L.pos.clone().add(new THREE.Vector3(0, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 60));
    p.applyMatrix4(cruiser.group.matrixWorld);
    this.mesh.position.copy(p);
    this.fwd.copy(L.dir).transformDirection(cruiser.group.matrixWorld);
    this.mesh.quaternion.setFromUnitVectors(FWD, this.fwd);
  }

  get pos() {
    return this.mesh.position;
  }

  getWorldPos(out) {
    return out.copy(this.mesh.position);
  }

  damage(n, game) {
    if (!this.alive) return;
    this.hp -= n;
    if (this.hp <= 0) {
      this.alive = false;
      game.onFighterDestroyed(this);
    } else if (this.state === 'attack' && Math.random() < 0.5) {
      this.startEvade();
    }
  }

  startEvade() {
    this.state = 'evade';
    this.timer = 1.2 + Math.random() * 1.5;
    this.evadeDir.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize();
  }

  steer(desired, rate, dt) {
    // Richtung begrenzt drehen
    const angle = this.fwd.angleTo(desired);
    if (angle < 1e-4) return;
    const maxA = rate * dt;
    const t = Math.min(1, maxA / angle);
    _v1.copy(this.fwd).lerp(desired, t).normalize();
    this.fwd.copy(_v1);
  }

  update(dt, game) {
    const E = CONFIG.enemyFighter;
    const player = game.player;
    const desired = _v2;
    this.timer -= dt;
    this.fireCd -= dt;

    const playerTargetable = player.alive && !game.playerInOwnHangar;

    if (this.state === 'launch') {
      desired.copy(this.fwd);
      this.speed = Math.min(E.speed, this.speed + 30 * dt);
      if (this.timer <= 0) this.state = 'attack';
    } else if (this.state === 'evade') {
      desired.copy(this.evadeDir);
      if (this.timer <= 0) this.state = 'attack';
      this.speed += (E.speed * 1.15 - this.speed) * dt;
    } else if (!playerTargetable) {
      // Patrouille um den Kreuzer bzw. Abstand zum Träger halten
      _v3.subVectors(this.cruiser.center, this.mesh.position);
      const d = _v3.length();
      desired.copy(_v3).normalize();
      if (d < this.cruiser.hull.radius + 120) desired.cross(UP).normalize();
      this.speed += (E.speed * 0.8 - this.speed) * dt;
    } else {
      // Angriff mit Vorhalt
      _v3.subVectors(player.pos, this.mesh.position);
      const dist = _v3.length();
      const tLead = dist / CONFIG.laser.speed;
      desired.copy(player.pos).addScaledVector(player.vel, tLead * this.skill).sub(this.mesh.position).normalize();
      this.speed += (E.speed - this.speed) * dt;
      if (dist < 55 && this.fwd.dot(desired) > 0.3) this.startEvade();
      // Feuern
      if (dist < E.fireRange && this.fwd.dot(desired) > 0.975 && this.fireCd <= 0) {
        this.fireCd = E.fireCooldown * (0.8 + Math.random() * 0.6);
        _v1.copy(desired);
        _v1.x += (Math.random() - 0.5) * 0.04;
        _v1.y += (Math.random() - 0.5) * 0.04;
        _v1.z += (Math.random() - 0.5) * 0.04;
        _v1.normalize();
        const muzzle = this.mesh.userData.muzzles[0].clone().applyMatrix4(this.mesh.matrixWorld);
        game.fireEnemyLaser(muzzle, _v1, E.laserDamage);
      }
    }

    // Hindernisvermeidung (große Schiffe)
    for (const h of game.hulls) {
      if (!h.near(this.mesh.position, 120)) continue;
      _v1.copy(this.mesh.position).addScaledVector(this.fwd, 60);
      if (h.pointInside(_v1, 15) && !(this.state === 'launch' && h === this.cruiser.hull)) {
        _v3.subVectors(this.mesh.position, h.center).normalize();
        desired.addScaledVector(_v3, 2.5).normalize();
      }
    }

    // Nicht in die Atmosphäre fliegen
    const aa = atmoAltitude(this.mesh.position);
    if (aa < 700) desired.addScaledVector(downDir(this.mesh.position, _v1), -3 * (1 - aa / 700)).normalize();

    // Spielfeldgrenze
    if (this.mesh.position.length() > CONFIG.arenaRadius - 300) desired.copy(this.mesh.position).negate().normalize();

    this.steer(desired, E.turnRate * (this.state === 'evade' ? 1.3 : 1), dt);
    this.vel.copy(this.fwd).multiplyScalar(this.speed);
    this.mesh.position.addScaledVector(this.vel, dt);
    for (const h of game.hulls) h.pushOut(this.mesh.position, this.radius);

    // Ausrichtung inkl. leichter Querneigung
    _v3.copy(UP).applyQuaternion(this.mesh.quaternion);
    _m1.lookAt(_v1.set(0, 0, 0), this.fwd, _v3);
    _q1.setFromRotationMatrix(_m1);
    this.mesh.quaternion.slerp(_q1, Math.min(1, 6 * dt));
    this.mesh.updateMatrixWorld();
  }

  dispose() {
    // Als Wrack übernommen? Dann entfernt das Wrack das Modell
    if (!this.wrecked) this.scene.remove(this.mesh);
  }
}

// ---------- Geschützturm ----------
export class Turret {
  constructor(cruiser, mount) {
    this.cruiser = cruiser;
    this.type = 'turret';
    this.name = 'Geschützturm';
    this.mesh = buildTurret();
    this.mesh.position.set(...mount.pos);
    this.mesh.quaternion.setFromUnitVectors(UP, new THREE.Vector3(...mount.up));
    // Türme 1,5-mal so groß wie das Modell – unabhängig von der Skalierung des Kreuzers
    const k = 1.5;
    this.mesh.scale.setScalar(k / cruiser.group.scale.x);
    cruiser.group.add(this.mesh);
    this.radius = 6 * k;
    this.hp = CONFIG.cruiser.turretHp;
    this.maxHp = this.hp;
    this.alive = true;
    this.cd = Math.random() * CONFIG.cruiser.turretCooldown;
    this.worldPos = new THREE.Vector3();
    this.inv = new THREE.Matrix4();
  }

  refresh() {
    this.mesh.updateMatrixWorld(true);
    this.mesh.localToWorld(this.worldPos.set(0, 5, 0));
    this.inv.copy(this.mesh.matrixWorld).invert();
  }

  getWorldPos(out) {
    return out.copy(this.worldPos);
  }

  damage(n, game) {
    if (!this.alive) return;
    this.hp -= n;
    if (this.hp <= 0) {
      this.alive = false;
      this.mesh.userData.head.visible = false;
      game.onTurretDestroyed(this);
    }
  }

  update(dt, game) {
    if (!this.alive) return;
    const player = game.player;
    this.cd -= dt;
    if (!player.alive || game.playerInOwnHangar) return;
    const dist = this.worldPos.distanceTo(player.pos);
    if (dist > CONFIG.cruiser.turretRange) return;
    // Vorhaltepunkt
    const tLead = dist / 420;
    const aim = _v1.copy(player.pos).addScaledVector(player.vel, tLead * 0.85);
    const local = _v2.copy(aim).applyMatrix4(this.inv);
    local.y -= 5;
    const head = this.mesh.userData.head;
    const barrels = this.mesh.userData.barrels;
    head.rotation.y = Math.atan2(-local.x, -local.z);
    const horiz = Math.hypot(local.x, local.z);
    const elev = Math.atan2(local.y, horiz);
    barrels.rotation.x = Math.max(-0.05, elev);
    // Nur über dem eigenen Horizont schießen (nicht durch den Rumpf)
    if (elev < 0.04) return;
    if (this.cd <= 0) {
      this.cd = CONFIG.cruiser.turretCooldown * (0.7 + Math.random() * 0.6);
      const dir = _v3.subVectors(aim, this.worldPos).normalize();
      dir.x += (Math.random() - 0.5) * 0.03;
      dir.y += (Math.random() - 0.5) * 0.03;
      dir.z += (Math.random() - 0.5) * 0.03;
      dir.normalize();
      const start = this.worldPos.clone().addScaledVector(dir, 9);
      game.fireTurretLaser(start, dir, CONFIG.cruiser.turretDamage);
    }
  }
}

// ---------- Reaktor (Ziel im feindlichen Hangar) ----------
export class Reactor {
  constructor(cruiser) {
    this.cruiser = cruiser;
    this.type = 'reactor';
    this.name = 'Reaktorkern';
    const r = cruiser.group.userData.reactor;
    this.data = r;
    this.radius = r.radius * cruiser.group.scale.x;
    this.hp = CONFIG.cruiser.reactorHp;
    this.maxHp = this.hp;
    this.alive = true;
    this.worldPos = new THREE.Vector3();
  }

  refresh() {
    this.data.group.getWorldPosition(this.worldPos);
  }

  getWorldPos(out) {
    return out.copy(this.worldPos);
  }

  damage(n, game) {
    if (!this.alive) return;
    this.hp -= n;
    if (this.hp <= 0) {
      this.alive = false;
      this.cruiser.startDying(game, 'reactor');
    }
  }

  update(dt, time) {
    const pulse = 2 + Math.sin(time * (this.hp < this.maxHp ? 12 : 3)) * 0.8;
    this.data.mat.emissiveIntensity = pulse;
    this.data.core.rotation.y += dt * 0.6;
    this.data.core.rotation.x += dt * 0.3;
  }
}

// ---------- Kampfkreuzer ----------
export class Cruiser {
  constructor(scene, group, index) {
    this.scene = scene;
    this.group = group;
    this.index = index;
    this.type = 'cruiser';
    this.name = 'Kampfkreuzer ' + ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'][index % 5];
    scene.add(group);
    this.hull = new StaticHull(group);
    this.center = this.hull.center;
    this.radius = 60 * group.scale.x;
    this.wreck = false;
    this.hp = CONFIG.cruiser.hullHp;
    this.maxHp = this.hp;
    this.alive = true;
    this.dying = false;
    this.dieTimer = 0;
    this.spawnTimer = 3 + index * 2.5;
    this.fighters = new Set();
    this.turrets = group.userData.turretMounts.map((m) => new Turret(this, m));
    this.reactor = new Reactor(this);
    group.updateMatrixWorld(true);
    for (const t of this.turrets) t.refresh();
    this.reactor.refresh();
  }

  getWorldPos(out) {
    return out.copy(this.center);
  }

  damage(n, game) {
    if (!this.alive || this.dying) return;
    this.hp -= n;
    if (this.hp <= 0) this.startDying(game, 'hull');
  }

  startDying(game, cause) {
    if (this.dying || !this.alive) return;
    this.dying = true;
    this.dieTimer = 3.2;
    game.onCruiserDying(this, cause);
  }

  randomHullPoint(out) {
    const c = this.hull.colliders[Math.floor(Math.random() * this.hull.colliders.length)];
    out.set(
      c.min.x + Math.random() * (c.max.x - c.min.x),
      c.max.y,
      c.min.z + Math.random() * (c.max.z - c.min.z)
    );
    if (Math.random() < 0.5) out.y = c.min.y;
    return out.applyMatrix4(this.group.matrixWorld);
  }

  update(dt, game, time) {
    if (this.wreck) {
      this.updateWreck(dt, game);
      return;
    }
    if (!this.alive) return;
    this.reactor.update(dt, time);
    if (this.dying) {
      this.dieTimer -= dt;
      if (Math.random() < dt * 10) {
        const p = this.randomHullPoint(new THREE.Vector3());
        game.effects.explosion(p, 2 + Math.random() * 2);
        game.audio.explosion(1.5, p.distanceTo(game.camera.position));
      }
      if (this.dieTimer <= 0) game.onCruiserDestroyed(this);
      return;
    }
    for (const t of this.turrets) t.update(dt, game);

    // Jäger ausschleusen
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = CONFIG.cruiser.spawnInterval * (0.8 + Math.random() * 0.4);
      if (this.fighters.size < CONFIG.cruiser.maxFightersPerCruiser && game.fighters.length < CONFIG.cruiser.maxFightersTotal) {
        game.spawnFighter(this);
      }
    }
  }
}

// Manövrierunfähiges Wrack eines Kreuzers (nach Zerstörung des Reaktors): treibt, brennt, und stürzt in
// die Atmosphäre, wenn es zu nah am Planeten ist. Sonst bricht es nach einiger Zeit auseinander.
Cruiser.prototype.becomeWreck = function (game) {
  this.alive = false;
  this.dying = false;
  this.wreck = true;
  this.wreckTime = 0;
  this.falling = false;
  this.burnedUp = false;
  this.vel = new THREE.Vector3((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 4);
  this.tumble = new THREE.Vector3((Math.random() - 0.5) * 0.012, (Math.random() - 0.5) * 0.006, (Math.random() - 0.5) * 0.01);
  for (const t of this.turrets) t.alive = false;
  // Lichter aus: Triebwerke, Hangarrahmen, Fenster
  this.materials = new Set();
  this.group.traverse((o) => {
    if (o.isPointLight) o.visible = false;
    if (o.isSprite) o.visible = false;
    if (o.material && o.material.blending === THREE.AdditiveBlending) o.visible = false;
    if (o.isMesh && o.material) this.materials.add(o.material);
  });
  for (const m of this.materials) {
    if (m.isMeshBasicMaterial) m.color.multiplyScalar(0.15);
    if (m.isMeshStandardMaterial) {
      m.color.multiplyScalar(0.6);
      m.emissiveIntensity = 0;
    }
  }
  // Brandherde
  this.fires = [];
  const inv = new THREE.Matrix4().copy(this.group.matrixWorld).invert();
  for (let i = 0; i < 7; i++) {
    const sp = glowSprite(0xff7a2a, 40 + Math.random() * 50);
    sp.position.copy(this.randomHullPoint(new THREE.Vector3()).applyMatrix4(inv));
    this.group.add(sp);
    this.fires.push(sp);
  }
  // Glühen beim Eintritt in die Atmosphäre (Plasmahülle)
  this.heatGlow = glowSprite(0xff6a20, 1);
  this.heatGlow.visible = false;
  this.group.add(this.heatGlow);
  this.heat = 0;
  void game;
};

Cruiser.prototype.updateWreck = function (dt, game) {
  const PL = CONFIG.planet;
  this.wreckTime += dt;
  const aa = atmoAltitude(this.center);
  if (!this.falling && aa < PL.fallZone) {
    this.falling = true;
    game.hud.message(this.name + ' ist manövrierunfähig und stürzt auf den Planeten!', 3.5, 'alert');
  }
  if (this.falling) {
    // Schwerkraft; in der Atmosphäre zusätzlich Bremswirkung, aber stetiges Absinken
    const g = PL.gravity * (aa < 0 ? 2.2 : 1);
    this.vel.addScaledVector(downDir(this.center, _v1), g * dt);
    if (aa < 0) this.vel.multiplyScalar(1 - 0.08 * dt);
    // Bug kippt Richtung Planet
    this.tumble.x += (0.015 - this.tumble.x) * dt * 0.2;
  }
  this.group.position.addScaledVector(this.vel, dt);
  this.group.rotateX(this.tumble.x * dt);
  this.group.rotateY(this.tumble.y * dt);
  this.group.rotateZ(this.tumble.z * dt);
  this.hull.refresh();

  // Brände flackern, Folgeexplosionen
  for (const f of this.fires) f.material.opacity = 0.55 + Math.random() * 0.45;
  if (Math.random() < dt * (this.falling && aa < 0 ? 4 : 1.4)) {
    const p = this.randomHullPoint(new THREE.Vector3());
    game.effects.explosion(p, 1.5 + Math.random() * 2);
    game.audio.explosion(1.2, p.distanceTo(game.camera.position));
  }

  if (aa < 0) {
    // Wiedereintritt: Plasmaglühen, Feuerschweif, Hülle glüht
    this.heat = Math.min(1, -aa / 1500);
    const s = this.group.scale.x;
    this.heatGlow.visible = true;
    this.heatGlow.scale.setScalar((300 + this.heat * 500) / s);
    this.heatGlow.material.opacity = 0.35 + this.heat * 0.6;
    this.heatGlow.position.copy(this.group.worldToLocal(_v1.copy(this.center).addScaledVector(downDir(this.center, _v2), 120)));
    for (const m of this.materials) {
      if (!m.isMeshStandardMaterial) continue;
      if (m.emissiveMap) {
        m.emissiveMap = null;
        m.needsUpdate = true;
      }
      m.emissive.setRGB(1, 0.35, 0.08);
      m.emissiveIntensity = this.heat * 1.4;
    }
    if (Math.random() < dt * 12) {
      const p = this.randomHullPoint(new THREE.Vector3());
      game.effects.explosion(p, 1 + this.heat * 1.5);
    }
    // Ausblenden, je tiefer es sinkt (verglüht / im Dunst verschwunden)
    const fade = Math.max(0, Math.min(1, (-aa - 2200) / 1500));
    if (fade > 0) {
      for (const m of this.materials) {
        m.transparent = true;
        m.opacity = 1 - fade;
      }
      for (const f of this.fires) f.material.opacity *= 1 - fade;
      this.heatGlow.material.opacity *= 1 - fade * 0.7;
    }
    if (fade >= 1) {
      this.burnedUp = true;
      game.onWreckGone(this, 'burned');
    }
  } else if (!this.falling && this.wreckTime > 30) {
    this.burnedUp = true;
    game.onWreckGone(this, 'breakup');
  }
};

// Manövrierunfähiges Jäger-Wrack: trudelt, brennt und explodiert – oder stürzt nahe am Planeten ab und verglüht.
export class Wreck {
  constructor(scene, mesh, vel) {
    this.scene = scene;
    this.mesh = mesh;
    this.vel = vel.clone();
    this.spin = new THREE.Vector3((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 6);
    this.alive = true;
    this.life = 2.5 + Math.random() * 2.5;
    this.falling = false;
    this.heat = 0;
    for (const e of mesh.userData.engines || []) e.visible = false;
    this.mats = new Set();
    mesh.traverse((o) => {
      if (o.isMesh && o.material && o.material.isMeshStandardMaterial) this.mats.add(o.material);
    });
    for (const m of this.mats) m.color.multiplyScalar(0.5);
    this.fire = glowSprite(0xff7020, 6);
    mesh.add(this.fire);
    this.plasma = glowSprite(0xff7a30, 1);
    this.plasma.visible = false;
    mesh.add(this.plasma);
  }

  get pos() {
    return this.mesh.position;
  }

  update(dt, game) {
    const PL = CONFIG.planet;
    const aa = atmoAltitude(this.mesh.position);
    if (!this.falling && aa < PL.fallZone) this.falling = true;
    if (this.falling) {
      this.vel.addScaledVector(downDir(this.mesh.position, _v1), PL.gravity * (aa < 0 ? 3 : 1.5) * dt);
    } else {
      this.life -= dt;
    }
    this.mesh.position.addScaledVector(this.vel, dt);
    _q1.setFromEuler(_e1.set(this.spin.x * dt, this.spin.y * dt, this.spin.z * dt));
    this.mesh.quaternion.multiply(_q1);
    this.fire.material.opacity = 0.5 + Math.random() * 0.5;
    if (Math.random() < 0.7) game.effects.trail(this.mesh.position, aa < 0 ? 0xffb060 : 0x8a8a8a, aa < 0 ? 1.4 : 1.0);

    if (aa < 0) {
      this.heat = Math.min(1, -aa / 600);
      this.plasma.visible = true;
      this.plasma.scale.setScalar(8 + this.heat * 22);
      this.plasma.material.opacity = 0.5 + this.heat * 0.5;
      for (const m of this.mats) {
        m.emissive.setRGB(1, 0.4, 0.1);
        m.emissiveIntensity = this.heat * 1.5;
      }
      game.effects.trail(this.mesh.position, 0xff6020, 1.8);
      if (aa < -1400) {
        // verglüht
        game.effects.explosion(this.mesh.position.clone(), 0.8);
        this.alive = false;
      }
    } else if (!this.falling && this.life <= 0) {
      game.effects.explosion(this.mesh.position.clone(), 1.4);
      game.audio.explosion(1.1, this.mesh.position.distanceTo(game.camera.position));
      this.alive = false;
    }
    // Aufprall auf große Schiffe
    for (const h of game.hulls) {
      if (h.pointInside(this.mesh.position, 2)) {
        game.effects.explosion(this.mesh.position.clone(), 1.4);
        this.alive = false;
        break;
      }
    }
  }

  dispose() {
    this.scene.remove(this.mesh);
  }
}

// ---------- Rakete ----------
export class Missile {
  constructor(scene, pos, dir, target, baseSpeed) {
    this.mesh = buildMissile();
    this.scene = scene;
    scene.add(this.mesh);
    this.mesh.position.copy(pos);
    this.prev = pos.clone();
    this.dir = dir.clone().normalize();
    this.target = target;
    this.speed = Math.max(60, baseSpeed);
    this.life = CONFIG.missile.life;
    this.alive = true;
    this.mesh.quaternion.setFromUnitVectors(FWD, this.dir);
    this.arm = 0.15; // kurze Zeit ohne Lenkung
  }

  update(dt, game) {
    const M = CONFIG.missile;
    this.life -= dt;
    this.arm -= dt;
    this.speed = Math.min(M.speed, this.speed + 260 * dt);
    if (this.target && this.target.alive && this.arm <= 0) {
      const tp = this.target.getWorldPos(_v1);
      const desired = _v2.subVectors(tp, this.mesh.position).normalize();
      const angle = this.dir.angleTo(desired);
      if (angle > 1e-4) {
        const t = Math.min(1, (M.turnRate * dt) / angle);
        this.dir.lerp(desired, t).normalize();
      }
    }
    this.prev.copy(this.mesh.position);
    this.mesh.position.addScaledVector(this.dir, this.speed * dt);
    this.mesh.quaternion.setFromUnitVectors(FWD, this.dir);
    if (Math.random() < 0.9) game.effects.trail(this.mesh.position, 0xffa050, 0.6);
    if (this.life <= 0) game.explodeMissile(this, null);
  }

  dispose() {
    this.scene.remove(this.mesh);
  }
}
