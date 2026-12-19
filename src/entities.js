// Spielobjekte: Rumpf-Kollision, Spieler, feindliche Jäger, Zerstörer, Flügelmänner, Station, Türme, Raketen.

import * as THREE from 'three';
import { CONFIG } from './config.js';
import { buildMissile, glowSprite } from './models.js';
import { buildDestroyerTurret } from './models/destroyer.js';
import { buildPlayerShip, GEAR_HEIGHT } from './models/fighter.js';
import { buildEnemyFighter } from './models/enemyFighter.js';
import { atmoAltitude, downDir } from './planet.js';
import { fireProxy, adoptFireProxies } from './effects.js';

const FWD = new THREE.Vector3(0, 0, -1);
const UP = new THREE.Vector3(0, 1, 0);
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _v4 = new THREE.Vector3();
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

// ---------- Schadensmodell der Jäger ----------
// Trefferzonen: vier Flügelviertel (0 rechts oben, 1 rechts unten, 2 links oben, 3 links unten – wie das Modell),
// 'nose' (Nase/Cockpit), 'body' (Rumpf, Unterseite) und 'tail' (Heck/Triebwerke). Nur Modelle mit wingPivots
// (eigener Jäger, Flügelmänner) können Flügel verlieren; Feindjäger haben nur die Zonen ohne Abbrechen.
export const WING_NAMES = ['Rechter oberer Flügel', 'Rechter unterer Flügel', 'Linker oberer Flügel', 'Linker unterer Flügel'];
export const WING_SHORT = ['re. oben', 're. unten', 'li. oben', 'li. unten'];
const WING_SIDE = [1, 1, -1, -1];

export class JetDamage {
  constructor(mesh) {
    this.mesh = mesh;
    this.hasWings = !!(mesh.userData && mesh.userData.setWingBroken);
    this.wingHp = [0, 0, 0, 0];
    this.broken = [false, false, false, false];
    this.zoneDmg = { nose: 0, body: 0, tail: 0 };
    this.lastImpact = -99;
    this.repairTimer = 0;
    this.repair();
  }

  get count() {
    return this.broken.filter(Boolean).length;
  }

  // Alles wiederherstellen (Neustart, Hangar-Abstellplatz); hängt die Flügel am Modell wieder ein
  repair() {
    for (let i = 0; i < 4; i++) this.restoreWing(i);
    this.zoneDmg.nose = this.zoneDmg.body = this.zoneDmg.tail = 0;
    this.lastImpact = -99;
    this.recompute();
  }

  restoreWing(i) {
    this.wingHp[i] = CONFIG.damage.wingHp;
    this.broken[i] = false;
    if (this.hasWings) this.mesh.userData.setWingBroken(i, false);
  }

  // Einen fehlenden Flügel wieder anbauen; gibt den Index oder −1 zurück
  repairOne() {
    const i = this.broken.indexOf(true);
    if (i < 0) return -1;
    this.restoreWing(i);
    this.recompute();
    return i;
  }

  breakWing(i) {
    if (!this.hasWings || this.broken[i]) return false;
    this.broken[i] = true;
    this.wingHp[i] = 0;
    this.mesh.userData.setWingBroken(i, true);
    this.recompute();
    return true;
  }

  // Folgen der fehlenden Teile: Höchsttempo, Zug zur beschädigten Seite, Wendigkeit
  recompute() {
    const D = CONFIG.damage;
    let n = 0;
    let side = 0;
    const perSide = { 1: 0, '-1': 0 };
    for (let i = 0; i < 4; i++) {
      if (!this.broken[i]) continue;
      n++;
      side += WING_SIDE[i];
      perSide[WING_SIDE[i]]++;
    }
    this.sideLost = perSide[1] >= 2 || perSide[-1] >= 2;
    const tail = 1 - Math.min(0.25, this.zoneDmg.tail * 0.004);
    this.speedMul = Math.max(0.3, 1 - D.speedPerWing * n) * (this.sideLost ? D.sideLostMul : 1) * tail;
    this.controlMul = this.sideLost ? D.sideLostMul : 1;
    // Fehlt rechts (side > 0), sinkt und gierrt der Jäger nach rechts: Roll/Gier negativ (positiv = links)
    const boost = this.sideLost ? 1.8 : 1;
    this.rollBias = -side * D.pullRoll * boost;
    this.yawBias = this.rollBias * (D.pullYaw / D.pullRoll);
    // Gleich viele links wie rechts: kein Seitenzug, aber Schubverlust
  }

  // Nächste Kanonen-Mündung ab idx, deren Flügel noch dran ist; −1 = keine Waffe mehr
  pickMuzzle(idx) {
    const wm = this.mesh.userData.wingMuzzle;
    const total = this.mesh.userData.muzzles.length;
    if (!wm) return idx % total;
    for (let k = 0; k < total; k++) {
      const j = (idx + k) % total;
      if (!this.broken[wm[j]]) return j;
    }
    return -1;
  }
}

const _zq = new THREE.Quaternion();
const _zd = new THREE.Vector3();
const _wp = new THREE.Vector3();
const _wq = new THREE.Vector3();
const _wd = new THREE.Vector3();
const _wc = new THREE.Vector3();
const _wn = new THREE.Vector3();

// Trefferzone aus der Wandnormalen n (zeigt von der Wand weg): Richtung zur Wand in Schiffskoordinaten
export function zoneFromNormal(ship, n) {
  _zq.copy(ship.mesh.quaternion).invert();
  _zd.copy(n).negate().applyQuaternion(_zq);
  const dm = ship.dmg;
  if (dm && dm.hasWings && Math.abs(_zd.x) > 0.55) {
    const base = _zd.x > 0 ? 0 : 2;
    const i = base + (_zd.y < 0 ? 1 : 0);
    return dm.broken[i] ? (base + (_zd.y < 0 ? 0 : 1)) : i;
  }
  if (_zd.z < -0.45) return 'nose';
  if (_zd.z > 0.45) return 'tail';
  return 'body';
}

// Flügel gegen Wände/Rümpfe prüfen (die Kugel des Jägers ist kleiner als die Spannweite). Nur spürbare Stöße
// (senkrechte Geschwindigkeit ≥ minImpact) zählen und schieben den Jäger zurück; sanftes Streifen bleibt folgenlos.
export function wingContacts(ship, game, vel) {
  const dm = ship.dmg;
  if (!dm || !dm.hasWings) return false;
  const ud = ship.mesh.userData;
  const min = CONFIG.damage.minImpact;
  let fresh = false;
  for (const h of game.hulls) {
    if (!h.near(ship.pos, 12)) continue;
    if (!fresh) {
      ship.mesh.updateMatrixWorld(true);
      fresh = true;
    }
    // der tiefste Kontakt aller Flügel entscheidet, welcher Flügel getroffen wird
    let best = -1;
    let bestDepth = 0;
    let bestImpact = 0;
    for (let i = 0; i < 4; i++) {
      if (dm.broken[i]) continue;
      const pv = ud.wingPivots[i];
      for (const s of ud.wingSamples[i]) {
        _wp.copy(s);
        pv.localToWorld(_wp);
        _wq.copy(_wp);
        const n = h.pushOut(_wq, 0.5);
        if (!n) continue;
        const impact = Math.max(0, -vel.dot(n));
        if (impact < min) continue;
        const depth = _wq.distanceTo(_wp);
        if (depth > bestDepth) {
          bestDepth = depth;
          best = i;
          bestImpact = impact;
          _wd.subVectors(_wq, _wp);
          _wc.copy(_wp);
          _wn.copy(n);
        }
      }
    }
    if (best >= 0 && game.jetImpact(ship, best, bestImpact, _wc.clone(), _wn.clone())) {
      ship.pos.add(_wd);
      ship.speed *= 0.55;
      return true;
    }
  }
  return false;
}

// ---------- Statischer Rumpf aus Quadern (Träger, Zerstörer, Station) ----------
const GRID_MARGIN = 20;
const EMPTY = [];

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
    this.buildGrid();
    this.refresh();
  }

  // Raster über die Kollisionsquader: jede Zelle kennt die Quader, die sie (um GRID_MARGIN erweitert) berühren.
  // Abfragen mit kleinem Radius prüfen so nur wenige Quader statt aller (Station/Zerstörer haben Hunderte).
  buildGrid() {
    const cs = this.colliders;
    if (!cs || cs.length < 24) {
      this.grid = null;
      return;
    }
    const M = GRID_MARGIN;
    const min = new THREE.Vector3(Infinity, Infinity, Infinity);
    const max = new THREE.Vector3(-Infinity, -Infinity, -Infinity);
    for (const c of cs) {
      min.min(c.min);
      max.max(c.max);
    }
    min.subScalar(M);
    max.addScalar(M);
    const n = [12, 12, 12];
    const size = new THREE.Vector3().subVectors(max, min);
    const cell = [size.x / n[0], size.y / n[1], size.z / n[2]];
    const cells = new Array(n[0] * n[1] * n[2]);
    for (let i = 0; i < cells.length; i++) cells[i] = [];
    const idx = (v, a) => Math.max(0, Math.min(n[a] - 1, Math.floor((v - min.getComponent(a)) / cell[a])));
    for (const c of cs) {
      const i0 = idx(c.min.x - M, 0), i1 = idx(c.max.x + M, 0);
      const j0 = idx(c.min.y - M, 1), j1 = idx(c.max.y + M, 1);
      const k0 = idx(c.min.z - M, 2), k1 = idx(c.max.z + M, 2);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (let k = k0; k <= k1; k++) cells[(i * n[1] + j) * n[2] + k].push(c);
    }
    this.grid = { min, max, n, cell, cells };
  }

  // Kandidaten-Quader für einen lokalen Punkt mit Radius r (lokale Einheiten)
  candidates(l, r) {
    const G = this.grid;
    if (!G || r > GRID_MARGIN) return this.colliders;
    if (l.x < G.min.x || l.y < G.min.y || l.z < G.min.z || l.x >= G.max.x || l.y >= G.max.y || l.z >= G.max.z) return EMPTY;
    const i = Math.min(G.n[0] - 1, Math.floor((l.x - G.min.x) / G.cell[0]));
    const j = Math.min(G.n[1] - 1, Math.floor((l.y - G.min.y) / G.cell[1]));
    const k = Math.min(G.n[2] - 1, Math.floor((l.z - G.min.z) / G.cell[2]));
    return G.cells[(i * G.n[1] + j) * G.n[2] + k];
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
    for (const c of this.candidates(l, r)) {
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
      for (const c of this.candidates(l, r)) {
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
    this.mesh = buildPlayerShip('leader');
    this.type = 'player';
    this.name = 'Blue 1';
    scene.add(this.mesh);
    this.radius = CONFIG.player.radius;
    this.vel = new THREE.Vector3();
    this.angVel = new THREE.Vector3();
    this.dmg = new JetDamage(this.mesh);
    this.groundHit = 0;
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
    // Schild aus vorderer und hinterer Hälfte; this.shield ist die Summe (Getter/Setter unten)
    this.shieldFocus = 'even';
    this.shieldFrac = 0.5; // Anteil der Kapazität vorn
    this.shieldF = CONFIG.player.shieldMax / 2;
    this.shieldR = CONFIG.player.shieldMax / 2;
    this.hull = CONFIG.player.hullMax;
    this.missiles = CONFIG.missile.max;
    this.heat = 0;
    this.overheated = false;
    this.laserCd = 0;
    this.missileCd = 0;
    this.muzzleIdx = 0;
    this.speed = 0;
    this.throttle = 0;
    this.input = { pitch: 0, yaw: 0, roll: 0 };
    this.boost = CONFIG.player.boostMax;
    this.boosting = false;
    this.drifting = false;
    this.driftAfter = 0;
    this.moveDir = this.moveDir || new THREE.Vector3();
    this.moveDir.set(0, 0, 0);
    // Energieverteilung [Antrieb, Waffen, Schilde]
    this.power = [2, 2, 2];
    this.powerTarget = [2, 2, 2];
    this.powerMode = 'balance';
    this.countermeasures = CONFIG.countermeasure.max;
    this.cmCd = 0;
    this.lockWarn = 0; // 0..1: Fortschritt der stärksten feindlichen Zielerfassung
    this.jamUntil = 0; // bis zu dieser Spielzeit stört der letzte Täuschkörper die Zielerfassung
    this.inHangar = false;
    // Rollen im Hangar: onGround = steht/rollt auf dem Fahrwerk; groundY = Höhe des Jägers über dem Hallenboden
    // (Weltkoordinate, vom Spiel je Bild gesetzt, null außerhalb des eigenen Hangars)
    this.onGround = false;
    this.groundY = null;
    this.liftT = 1; // 0..1 Fortschritt des senkrechten Abhebens (1 = frei fliegend)
    this.landing = false;
    this.lastDamage = -99;
    this.groundHit = 0;
    if (this.dmg) this.dmg.repair();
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

  // Energie: Faktor je System (Einheiten / 2)
  powerFactor(i) {
    return this.power[i] / 2;
  }

  setPower(mode) {
    const pr = CONFIG.power.presets[mode];
    if (!pr) return;
    this.powerMode = mode;
    this.powerTarget = pr.slice();
  }

  get engineMul() {
    return 1 - CONFIG.power.speedPerFactor + CONFIG.power.speedPerFactor * this.powerFactor(0);
  }

  get weaponMul() {
    return 1 - CONFIG.power.damagePerFactor + CONFIG.power.damagePerFactor * this.powerFactor(1);
  }

  get maxShield() {
    return CONFIG.player.shieldMax * (1 - CONFIG.power.shieldPerFactor + CONFIG.power.shieldPerFactor * this.powerFactor(2));
  }

  // ---- Schildausrichtung (vorn / hinten) ----
  get shield() {
    return (this.shieldF || 0) + (this.shieldR || 0);
  }

  // Setzen der Summe (Aufladen, Hangar, Hitze): Zuwachs nach fehlender Kapazität, Verlust anteilig verteilen
  set shield(v) {
    const f = this.shieldF || 0, r = this.shieldR || 0, cur = f + r;
    v = Math.max(0, v);
    if (v >= cur) {
      const capF = this.shieldCap(true), capR = this.shieldCap(false);
      const mf = Math.max(0, capF - f), mr = Math.max(0, capR - r), miss = mf + mr;
      const add = v - cur;
      if (miss <= 1e-9) {
        this.shieldF = f + add / 2;
        this.shieldR = r + add / 2;
      } else {
        this.shieldF = f + (add * mf) / miss;
        this.shieldR = r + (add * mr) / miss;
      }
    } else if (cur > 0) {
      this.shieldF = (f * v) / cur;
      this.shieldR = (r * v) / cur;
    }
  }

  shieldCap(front) {
    return this.maxShield * (front ? this.shieldFrac : 1 - this.shieldFrac);
  }

  // mode: 'front' | 'rear' | 'even'
  setShieldFocus(mode) {
    this.shieldFocus = mode;
  }

  // Kapazität verschieben, Überschuss umleiten, Energie zur gebündelten Seite fließen lassen
  updateShields(dt) {
    const S = CONFIG.shieldFocus;
    const target = this.shieldFocus === 'front' ? S.frac : this.shieldFocus === 'rear' ? 1 - S.frac : 0.5;
    const d = target - this.shieldFrac;
    this.shieldFrac += Math.sign(d) * Math.min(Math.abs(d), S.blend * dt);
    const capF = this.shieldCap(true), capR = this.shieldCap(false);
    if (this.shieldF > capF) {
      this.shieldR = Math.min(capR, this.shieldR + this.shieldF - capF);
      this.shieldF = capF;
    }
    if (this.shieldR > capR) {
      this.shieldF = Math.min(capF, this.shieldF + this.shieldR - capR);
      this.shieldR = capR;
    }
    // Ausgleich: Energie fließt zur Seite mit dem geringeren Füllstand (gebündelt: zur gebündelten Seite)
    let move = S.transfer * dt;
    if (this.shieldFocus === 'front') move = Math.min(move, capF - this.shieldF, this.shieldR);
    else if (this.shieldFocus === 'rear') move = -Math.min(move, capR - this.shieldR, this.shieldF);
    else {
      const fillF = capF > 0 ? this.shieldF / capF : 0, fillR = capR > 0 ? this.shieldR / capR : 0;
      const eq = ((fillF - fillR) * capF * capR) / Math.max(1e-6, capF + capR); // Menge bis zum gleichen Füllstand
      move = -Math.sign(eq) * Math.min(move, Math.abs(eq));
    }
    move = Math.max(-this.shieldF, Math.min(this.shieldR, move));
    this.shieldF += move;
    this.shieldR -= move;
  }

  // Treffer aus Richtung from (Weltposition) auf die passende Schildhälfte; liefert den Rest für den Rumpf
  absorbShield(n, from) {
    if (!from) {
      const s = this.shield;
      this.shield = s - n;
      return Math.max(0, n - s);
    }
    const front = _v1.subVectors(from, this.pos).dot(this.forward(_v2)) >= 0;
    const key = front ? 'shieldF' : 'shieldR';
    const left = this[key] - n;
    this[key] = Math.max(0, left);
    return Math.max(0, -left);
  }

  getWorldPos(out) {
    return out.copy(this.mesh.position);
  }

  // Wendigkeit 0..1 je nach Geschwindigkeit (Kurvenbereich = 1)
  maneuver() {
    const P = CONFIG.player;
    if (this.boosting) return P.turnAtBoost;
    const s = this.speed / P.maxSpeed;
    const [a, b] = P.sweetSpot;
    if (s < a) return 0.85 + 0.15 * (s / a);
    if (s <= b) return 1;
    return 1 - (1 - P.turnAtFull) * Math.min(1, (s - b) / (1 - b));
  }

  updateFlight(dt, input, settings) {
    const P = CONFIG.player;
    const D = CONFIG.drift;
    const sens = settings.sensitivity;
    const inv = settings.invertPitch ? -1 : 1;
    // Energie langsam umverteilen
    for (let i = 0; i < 3; i++) {
      const d = this.powerTarget[i] - this.power[i];
      this.power[i] += Math.sign(d) * Math.min(Math.abs(d), CONFIG.power.blend * dt);
    }
    const braking = input.value('brake') > 0.3;
    // Drift: Boost + Bremse bei Tempo – Flugrichtung bleibt, die Nase dreht frei
    const wantDrift = input.value('boost') > 0.3 && braking && this.boost > 0 && !this.inHangar;
    if (wantDrift && (this.drifting || this.speed > D.minSpeed)) {
      if (!this.drifting) this.forward(this.moveDir);
      this.drifting = true;
    } else {
      if (this.drifting) this.driftAfter = 0.7;
      this.drifting = false;
    }
    // Wendigkeit hängt vom Tempo ab: im Kurvenbereich (mittlerer Schub) am engsten
    const dm = this.dmg;
    const man = (this.drifting ? D.turnMul : this.maneuver()) * dm.controlMul;
    let tPitch = input.axis('pitchUp', 'pitchDown') * P.pitchRate * sens * inv * man;
    let tYaw = input.axis('yawLeft', 'yawRight') * P.yawRate * sens * man;
    let tRoll = input.axis('rollLeft', 'rollRight') * P.rollRate * sens;
    // Fehlende Flügel: der Jäger zieht und rollt zur beschädigten Seite (steuerbar gegenzulenken)
    if (dm.count > 0 && !this.onGround) {
      tRoll += dm.rollBias;
      tYaw += dm.yawBias;
    }
    const G = CONFIG.taxi;
    // Landeanflug in der Halle: Gas ganz weg und knapp über dem Boden → Fahrwerk aus, sanft aufsetzen
    const gasOff = this.throttle < 0.01 && input.value('throttleUp') < 0.3 && input.value('boost') < 0.3;
    const hgt = this.groundY !== null ? this.mesh.position.y - this.groundY : Infinity;
    this.landing = !this.onGround && this.groundY !== null && gasOff && hgt < G.gearHeight;
    if (this.onGround || this.liftT < 1) {
      // Auf dem Fahrwerk bzw. beim senkrechten Abheben: auf der Stelle drehen (Gieren), kein Rollen/Nicken
      tYaw *= G.steer;
      tRoll = 0;
      tPitch = 0;
    } else if (this.groundY !== null) {
      // In der Halle in der Luft: Nase nur gedämpft heben, unter der Hallendecke sanft abfangen
      tPitch *= G.hangarPitch;
      const room = this.groundY + G.ceiling - this.mesh.position.y;
      const up = _v1.copy(FWD).applyQuaternion(this.mesh.quaternion).y;
      if (room < 12 && up > 0) tPitch = Math.min(tPitch, -P.pitchRate * 0.7 * (1 - Math.max(0, room) / 12));
    }
    this.input = { pitch: tPitch / P.pitchRate, yaw: tYaw / P.yawRate, roll: tRoll / P.rollRate };
    const k = 1 - Math.exp(-8 * dt);
    this.angVel.x += (tPitch - this.angVel.x) * k;
    this.angVel.y += (tYaw - this.angVel.y) * k;
    this.angVel.z += (tRoll - this.angVel.z) * k;
    _q1.setFromEuler(_e1.set(this.angVel.x * dt, this.angVel.y * dt, this.angVel.z * dt, 'XYZ'));
    this.mesh.quaternion.multiply(_q1).normalize();

    // Schub (Antriebsenergie erhöht Höchst- und Boosttempo)
    const em = this.engineMul;
    this.throttle += input.axis('throttleUp', 'throttleDown') * 0.7 * dt;
    if (braking && !this.drifting) this.throttle -= 1.2 * dt;
    this.throttle = Math.max(0, Math.min(1, this.throttle));
    let target = this.throttle * P.maxSpeed * em * dm.speedMul;
    this.boosting = false;
    if (this.drifting) {
      // Im Drift gleitet der Jäger mit leicht sinkendem Tempo weiter
      this.boost = Math.max(0, this.boost - D.boostDrain * dt);
      this.speed = Math.max(0, this.speed - D.decel * dt);
    } else {
      if (input.value('boost') > 0.3 && this.boost > 0) {
        target = P.boostSpeed * em * dm.speedMul;
        this.boosting = true;
        this.boost = Math.max(0, this.boost - P.boostDrain * dt);
      } else {
        this.boost = Math.min(P.boostMax, this.boost + P.boostRegen * this.powerFactor(0) * dt);
      }
      if (braking) target = 0;
      let acc = (this.boosting ? P.accel * 1.8 : P.accel) * (braking ? 1.5 : 1);
      // Am Boden steht der Jäger; beim senkrechten Abheben nimmt er erst langsam Fahrt auf (wie in der Startvorlage)
      if (this.onGround) target = 0;
      else if (this.liftT < 1) target = Math.min(target, G.liftCreep + (P.maxSpeed - G.liftCreep) * this.liftT * this.liftT);
      if (this.speed < target) this.speed = Math.min(target, this.speed + acc * dt);
      else this.speed = Math.max(target, this.speed - acc * dt);
    }

    // Flugrichtung: normal die Nase; im Drift bleibt sie stehen und folgt danach weich nach
    const fwd = this.forward(_v4);
    if (!this.drifting) {
      if (this.driftAfter > 0 && this.moveDir.lengthSq() > 0.5) {
        this.driftAfter -= dt;
        this.moveDir.lerp(fwd, 1 - Math.exp(-5 * dt));
        // Fast entgegengesetzte Richtungen heben sich beim Mischen auf – dann direkt der Nase folgen
        if (this.moveDir.lengthSq() < 0.01) this.moveDir.copy(fwd);
        else this.moveDir.normalize();
      } else this.moveDir.copy(fwd);
    }
    // Am Boden und beim Abheben: waagerecht (Nase nur um die Hochachse gedreht)
    if (this.onGround && !gasOff) {
      // Gas am Boden: senkrecht abheben, das Fahrwerk fährt dabei selbsttätig ein
      this.onGround = false;
      this.liftT = 0;
    }
    if (this.onGround || this.liftT < 1 || this.landing) {
      fwd.y = 0;
      if (fwd.lengthSq() < 1e-4) fwd.set(0, 0, -1);
      fwd.normalize();
      _q1.setFromUnitVectors(FWD, fwd);
      // Beim Landen weich in die Waagerechte, sonst sofort
      if (this.landing && !this.onGround) this.mesh.quaternion.slerp(_q1, 1 - Math.exp(-3 * dt));
      else this.mesh.quaternion.copy(_q1);
      this.moveDir.copy(this.landing && !this.onGround ? this.forward(_v1) : fwd);
      this.angVel.x = 0;
      this.angVel.z = 0;
    }
    this.vel.copy(this.moveDir).multiplyScalar(this.speed);
    if (this.groundY !== null && !this.onGround) {
      if (this.liftT < 1) {
        // Senkrechter Steigflug auf Schwebehöhe
        this.liftT = Math.min(1, this.liftT + dt / G.liftTime);
        const want = this.groundY + G.hoverHeight;
        this.vel.y += Math.max(0, Math.min(G.liftRate, (want - this.mesh.position.y) * 2.5));
      } else if (this.landing) {
        // Sinkflug zum Boden, langsam genug für ein weiches Aufsetzen
        this.vel.y = Math.min(this.vel.y, -G.sinkRate * Math.min(1, 0.35 + hgt / 3));
      }
    }
    if (this.groundY === null) this.liftT = 1;
    const yPrev = this.mesh.position.y;
    this.mesh.position.addScaledVector(this.vel, dt);
    if (this.groundY !== null && this.mesh.position.y < this.groundY) {
      // Hallenboden: nicht tiefer als das Fahrwerk; langsam aufgesetzt → steht wieder
      this.mesh.position.y = this.groundY;
      if (this.vel.y < 0) {
        this.groundHit = Math.max(this.groundHit, -this.vel.y);
        this.vel.y = 0;
      }
      if (!this.onGround && this.landing && this.speed < G.liftoffSpeed) {
        this.onGround = true;
        this.speed = Math.min(this.speed, 4);
      }
    }
    // Hallendecke: von unten fest begrenzt (kein Steigflug ins Tor-Oberteil); wer hoch durchs Tor
    // hereinkommt, wird sanft abgesenkt statt zu springen
    const ceilY = this.groundY !== null ? this.groundY + G.ceiling + 3 : Infinity;
    if (this.mesh.position.y > ceilY) {
      if (this.vel.y > 0) this.groundHit = Math.max(this.groundHit, this.vel.y);
      this.mesh.position.y = yPrev <= ceilY + 0.01 ? ceilY : Math.max(ceilY, Math.min(yPrev, this.mesh.position.y) - 14 * dt);
    }
    if (this.groundY === null) this.onGround = false;

    // Triebwerksflammen: im Hangar folgt die Zündung dem Schubhebel (im Stand nur Leerlaufglühen)
    const ud0 = this.mesh.userData;
    const thrust = this.inHangar ? Math.max(this.throttle, this.speed / P.maxSpeed) * 1.1 + (this.boosting ? 0.4 : 0) : 0.25 + (this.speed / P.boostSpeed) * 0.5 + (this.boosting ? 0.6 : 0);
    const f = this.inHangar && this.throttle < 0.02 && this.speed < 1 ? 0.25 : 0.5 + (this.speed / P.boostSpeed) * 1.6 + (this.boosting ? 0.9 : 0) + (this.inHangar ? this.throttle * 0.8 : 0);
    for (const e of ud0.engines) e.scale.setScalar(f * (0.9 + Math.random() * 0.2));
    if (ud0.setThrust) ud0.setThrust(this.inHangar && this.throttle < 0.02 && this.speed < 1 ? 0 : thrust * (0.94 + Math.random() * 0.12));
    // Kein Sonnenlicht in der Halle (weich überblendet beim Hinausfliegen)
    if (ud0.setSun) ud0.setSun(ud0.sun.value + ((this.inHangar ? 0.15 : 1) - ud0.sun.value) * Math.min(1, 4 * dt));
    // Fahrwerk: im eigenen Hangar knapp über dem Boden ausgefahren, sonst eingefahren
    if (ud0.setGear) {
      // Fahrwerk: am Boden und im Landeanflug (Gas weg, knapp über dem Boden) aus, bei Gas automatisch ein
      const want = this.groundY !== null && (this.onGround || this.landing) ? 1 : 0;
      const step = (want ? 1.6 : 1.2) * dt;
      ud0.gear += Math.max(-step, Math.min(step, want - ud0.gear));
      ud0.setGear(ud0.gear);
    }

    // Flügel: im Boost (Reiseflug) und beim Rollen zusammengeklappt, im Korridor und im Kampf offen
    const foilTarget = this.boosting || (this.inHangar && this.onGround) ? 0 : 1;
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

// ---------- KI-Jäger (Grundklasse für Gegner und Flügelmänner) ----------
// Kurvenkampf statt Frontal-Begegnungen: Die Piloten setzen sich hinter ihr Ziel (Verfolgungskurve mit Vorhalt),
// passen die Geschwindigkeit an, wenn sie dran sind, ziehen bei Frontal-Begegnungen seitlich versetzt vorbei
// und drehen dann wieder ein. Werden sie verfolgt oder getroffen, fliegen sie Ausweichkurven.
const _ai1 = new THREE.Vector3();
const _ai2 = new THREE.Vector3();
const _ai3 = new THREE.Vector3();
const _ai4 = new THREE.Vector3();

// Vorwärtsrichtung eines beliebigen Schiffs (Spieler: forward(), KI: fwd)
export function shipForward(t, out) {
  if (t.fwd) return out.copy(t.fwd);
  if (t.forward) return t.forward(out);
  return out.set(0, 0, -1);
}

export class AIShip {
  constructor(scene, mesh, opts) {
    this.scene = scene;
    this.mesh = mesh;
    scene.add(mesh);
    this.radius = opts.radius;
    this.turnRate = opts.turnRate;
    this.cruise = opts.speed;
    this.maxSpeed = opts.maxSpeed;
    this.fireRange = opts.fireRange;
    this.laserSpeed = opts.laserSpeed;
    this.alive = true;
    this.speed = 40;
    this.fwd = new THREE.Vector3(0, 0, -1);
    this.prevFwd = new THREE.Vector3(0, 0, -1);
    this.vel = new THREE.Vector3();
    this.target = null;
    this.mode = 'idle';
    this.timer = 0;
    this.evadeTimer = 0;
    this.evadeCd = 1 + Math.random() * 2;
    this.evadeDir = new THREE.Vector3();
    this.mergeTimer = 0;
    this.mergeSide = new THREE.Vector3();
    this.fireCd = 1 + Math.random();
    this.skill = 0.75 + Math.random() * 0.4;
    this.lastHit = -99;
    this.dmg = new JetDamage(mesh);
  }

  get pos() {
    return this.mesh.position;
  }

  getWorldPos(out) {
    return out.copy(this.mesh.position);
  }

  forward(out = new THREE.Vector3()) {
    return out.copy(this.fwd);
  }

  // Richtung begrenzt drehen
  steer(desired, rate, dt) {
    const angle = this.fwd.angleTo(desired);
    if (angle < 1e-4) return;
    const t = Math.min(1, (rate * dt) / angle);
    this.fwd.lerp(desired, t).normalize();
  }

  // Ausweichkurve: harte Kurve quer zur Flugrichtung, gelegentlich mit Richtungswechsel
  startEvade(dur = 1.4 + Math.random() * 1.2) {
    if (this.evadeCd > 0) return;
    this.evadeTimer = dur;
    this.evadeCd = dur + 2.5 + Math.random() * 2.5;
    _ai1.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
    _ai1.addScaledVector(this.fwd, -_ai1.dot(this.fwd)).normalize();
    this.evadeDir.copy(this.fwd).multiplyScalar(0.25).add(_ai1).normalize();
  }

  // Wird das Schiff von einem Gegner verfolgt und anvisiert?
  threatenedBy(enemies) {
    for (const e of enemies) {
      if (!e || !e.alive) continue;
      _ai1.subVectors(this.pos, e.pos);
      const d = _ai1.length();
      if (d > 520 || d < 1) continue;
      if (shipForward(e, _ai2).dot(_ai1.divideScalar(d)) > 0.96) return e;
    }
    return null;
  }

  // Verfolgungskurve gegen ein bewegliches Ziel. Setzt desired (Richtung) und gibt Sollgeschwindigkeit zurück.
  // this.canFire wird gesetzt, wenn das Ziel im Feuerkegel liegt.
  pursue(t, desired, dt) {
    const rel = _ai1.subVectors(t.pos, this.pos);
    const dist = rel.length();
    const toT = _ai2.copy(rel).divideScalar(dist || 1);
    const tF = shipForward(t, _ai3);
    const tVel = t.vel || _ai4.set(0, 0, 0);
    const tSpeed = t.speed !== undefined ? t.speed : tVel.length();
    // Vorhaltepunkt
    const lead = _ai4.copy(t.pos).addScaledVector(tVel, (dist / this.laserSpeed) * this.skill);
    const toLead = lead.sub(this.pos);
    const leadDist = toLead.length();
    toLead.divideScalar(leadDist || 1);
    const myAim = this.fwd.dot(toLead);
    const headOn = -tF.dot(toT); // > 0: Ziel fliegt auf uns zu
    let speed = this.cruise;
    this.canFire = dist < this.fireRange && myAim > 0.993;

    if (this.mergeTimer > 0) {
      // Seitlich versetzt am Gegner vorbei, danach wieder eindrehen
      desired.copy(this.mergeSide);
      speed = this.cruise;
      this.canFire = false;
      return speed;
    }
    if (dist < 320 && headOn > 0.55 && this.fwd.dot(toT) > 0.4) {
      // Frontal-Begegnung: kurz vor dem Zusammentreffen abdrehen (kein Rammen, kein Durchrasen)
      this.mergeTimer = 1.6 + Math.random() * 0.8;
      _ai3.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
      _ai3.addScaledVector(toT, -_ai3.dot(toT)).normalize();
      this.mergeSide.copy(toT).multiplyScalar(0.35).add(_ai3).normalize();
      desired.copy(this.mergeSide);
      return speed;
    }
    if (dist > 900) {
      // Annäherung: direkt auf den Abfangpunkt
      desired.copy(toLead);
      speed = this.maxSpeed;
    } else {
      // Kurvenkampf: hinter das Ziel setzen (Nachlaufkurve), zum Schießen auf den Vorhaltepunkt
      const behind = _ai3.copy(t.pos).addScaledVector(tF, -110).sub(this.pos).normalize();
      const k = myAim > 0.95 ? 1 : 0.55;
      desired.copy(behind).multiplyScalar(1 - k).addScaledVector(toLead, k).normalize();
      if (myAim > 0.7 && dist < 420) {
        // Dran bleiben: Geschwindigkeit an das Ziel anpassen (Abstand ~170 m halten)
        speed = THREE.MathUtils.clamp(tSpeed + (dist - 170) * 0.25, 35, this.maxSpeed);
      } else if (headOn < -0.3) {
        speed = this.maxSpeed * 0.95;
      } else {
        // Im Kurvenbereich wenden (enger Radius)
        speed = this.cruise * 0.85;
      }
    }
    return speed;
  }

  // Anflug auf ein großes, unbewegliches Ziel (Station, Turm, Teilsystem) mit Abflug und erneutem Anflug
  strafe(point, desired, size) {
    const rel = _ai1.subVectors(point, this.pos);
    const dist = rel.length();
    rel.divideScalar(dist || 1);
    if (this.mode === 'egress') {
      desired.copy(this.evadeDir);
      this.canFire = false;
      if (this.timer <= 0) this.mode = 'attack';
      return this.maxSpeed;
    }
    desired.copy(rel);
    this.canFire = dist < size + this.fireRange && this.fwd.dot(rel) > 0.985;
    if (dist < size + 160) {
      // Abdrehen und Abstand gewinnen
      this.mode = 'egress';
      this.timer = 4 + Math.random() * 2;
      _ai2.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
      _ai2.addScaledVector(rel, -_ai2.dot(rel)).normalize();
      this.evadeDir.copy(rel).multiplyScalar(-0.6).add(_ai2).normalize();
    }
    return dist > 1200 ? this.maxSpeed : this.cruise;
  }

  // Hindernisse, Atmosphäre, Spielfeldgrenze, Abstand zu Kameraden
  avoid(desired, game, ownHull, friends) {
    const look = 50 + this.speed * 0.9;
    for (const h of game.hulls) {
      if (!h.near(this.pos, 200)) continue;
      _ai1.copy(this.pos).addScaledVector(this.fwd, look);
      if (h.pointInside(_ai1, 18) && h !== ownHull) {
        _ai2.subVectors(this.pos, h.center).normalize();
        desired.addScaledVector(_ai2, 2.5).normalize();
        this.mergeTimer = 0;
      }
    }
    if (friends) {
      for (const f of friends) {
        if (f === this || !f.alive) continue;
        _ai1.subVectors(this.pos, f.pos);
        const d = _ai1.length();
        if (d < 30 && d > 0.01) desired.addScaledVector(_ai1, (30 - d) / (30 * d)).normalize();
      }
    }
    const aa = atmoAltitude(this.pos);
    if (aa < 700) desired.addScaledVector(downDir(this.pos, _ai1), -3 * (1 - aa / 700)).normalize();
    if (this.pos.length() > CONFIG.arenaRadius - 300) desired.copy(this.pos).negate().normalize();
  }

  // Bewegen und Ausrichten mit Querneigung in die Kurve
  move(desired, speedTarget, dt, game, rateMul = 1) {
    const dm = this.dmg;
    this.steer(desired, this.turnRate * rateMul * dm.controlMul, dt);
    // Fehlende Flügel: weniger Höchsttempo, Zug zur beschädigten Seite (links = UP × Blickrichtung)
    if (dm.count > 0) {
      speedTarget *= dm.speedMul;
      _ai1.crossVectors(UP, this.fwd);
      this.fwd.addScaledVector(_ai1, dm.yawBias * dt * 3).normalize();
    }
    this.speed += (speedTarget - this.speed) * Math.min(1, 1.2 * dt);
    this.vel.copy(this.fwd).multiplyScalar(this.speed);
    this.pos.addScaledVector(this.vel, dt);
    const bumping = this.mode !== 'launch' && this.mode !== 'launchWait' && this.mode !== 'docked';
    if (bumping && wingContacts(this, game, this.vel)) this.vel.copy(this.fwd).multiplyScalar(this.speed);
    for (const h of game.hulls) {
      const n = h.pushOut(this.pos, this.radius);
      if (!n || !bumping) continue;
      const impact = Math.max(0, -this.vel.dot(n));
      this.speed *= 0.62;
      if (impact >= CONFIG.damage.minImpact && this.damage) game.jetImpact(this, zoneFromNormal(this, n), impact, _ai2.copy(this.pos).addScaledVector(n, -this.radius), n);
    }
    // Kurve → Hochachse zeigt zum Kurvenmittelpunkt (wie ein Flugzeug in der Schräglage)
    const turn = _ai1.subVectors(this.fwd, this.prevFwd).divideScalar(Math.max(dt, 1e-3));
    this.prevFwd.copy(this.fwd);
    const up = _ai2.set(0, 1, 0).applyQuaternion(this.mesh.quaternion);
    up.addScaledVector(turn, 0.8).addScaledVector(this.fwd, -up.dot(this.fwd)).normalize();
    // lookAt(Auge 0, Ziel fwd): −Z des Modells zeigt in Flugrichtung
    _m1.lookAt(_ai3.set(0, 0, 0), this.fwd, up);
    _q1.setFromRotationMatrix(_m1);
    this.mesh.quaternion.slerp(_q1, Math.min(1, 7 * dt));
    this.mesh.updateMatrixWorld();
  }

  fireAt(game, dirTarget, pool, dmg, laserSpeed) {
    const ud = this.mesh.userData;
    const muzzles = ud.muzzles;
    const mi = this.dmg.pickMuzzle(((this.muzzleIdx || 0) + 1) % muzzles.length);
    if (mi < 0) return; // alle Kanonen-Flügel abgebrochen
    this.muzzleIdx = mi;
    const muzzle = muzzles[this.muzzleIdx].clone().applyMatrix4(this.mesh.matrixWorld);
    _ai1.copy(dirTarget);
    const spread = 0.03 / this.skill;
    _ai1.x += (Math.random() - 0.5) * spread;
    _ai1.y += (Math.random() - 0.5) * spread;
    _ai1.z += (Math.random() - 0.5) * spread;
    _ai1.normalize();
    const shot = pool.fire(muzzle, _ai1, laserSpeed, 1.5, dmg, this.team, null, 1.6);
    shot.shooter = this;
    game.audio.laser(this.team === 'enemy', muzzle.distanceTo(game.camera.position));
  }

  updateEngines() {
    const ud = this.mesh.userData;
    // Eigene Jäger im Hangar: kein Sonnenlicht (gestartet: wieder voll)
    if (ud.setSun) ud.setSun(this.mode === 'docked' || this.mode === 'launchWait' || (this.mode === 'launch' && ud.gear > 0.5) ? 0.15 : 1);
    const idle = this.mode === 'docked' || this.mode === 'launchWait';
    const f = idle ? 0.3 : 0.5 + (this.speed / this.maxSpeed) * 1.4;
    for (const e of ud.engines || []) e.scale.setScalar(f * 1.6 * (0.9 + Math.random() * 0.2));
    if (ud.setThrust) {
      const t = idle ? 0 : this.mode === 'launch' ? 1.2 : 0.25 + (this.speed / this.maxSpeed) * 0.4;
      ud.setThrust(t * (0.94 + Math.random() * 0.12));
    }
  }
}

// ---------- Feindlicher Jäger ----------
let fighterId = 0;
export class EnemyFighter extends AIShip {
  constructor(scene, cruiser, game) {
    const E = CONFIG.enemyFighter;
    super(scene, buildEnemyFighter(), { radius: E.radius, turnRate: E.turnRate, speed: E.speed, maxSpeed: E.maxSpeed, fireRange: E.fireRange, laserSpeed: E.laserSpeed });
    this.id = ++fighterId;
    this.team = 'enemy';
    this.cruiser = cruiser;
    this.type = 'fighter';
    this.bomber = !!(game && game.station && game.station.alive && Math.random() < E.bomberShare);
    this.name = this.bomber ? 'Blutfalke-Bomber' : 'Blutfalke-Jäger';
    this.squadName = cruiser.squadName;
    this.hp = E.hp;
    this.maxHp = this.hp;
    this.mode = 'launch';
    this.timer = 2.2;
    this.retarget = 0;
    this.lock = 0; // Zielerfassung des Spielers für Lenkraketen (Sekunden)
    this.missileCd = 6 + Math.random() * 8;

    const L = cruiser.group.userData.launch;
    const spread = L.spread || new THREE.Vector3(20, 0, 40);
    const p = L.pos.clone().add(new THREE.Vector3(
      (Math.random() - 0.5) * spread.x,
      (Math.random() - 0.5) * spread.y,
      (Math.random() - 0.5) * spread.z
    ));
    p.applyMatrix4(cruiser.group.matrixWorld);
    this.mesh.position.copy(p);
    this.fwd.copy(L.dir).transformDirection(cruiser.group.matrixWorld);
    this.prevFwd.copy(this.fwd);
    this.mesh.quaternion.setFromUnitVectors(FWD, this.fwd);
    this.speed = 60;
  }

  damage(n, game) {
    if (!this.alive) return;
    this.hp -= n;
    this.lastHit = game.time;
    if (this.hp <= 0) {
      this.alive = false;
      game.onFighterDestroyed(this);
    } else if (Math.random() < 0.6) this.startEvade();
  }

  chooseTarget(game) {
    if (this.bomber && game.station && game.station.alive) return game.station;
    // Nächstes Ziel aus Spieler und Flügelmännern (Spieler leicht bevorzugt)
    let best = null;
    let bestD = Infinity;
    for (const f of game.friendlies()) {
      const d = f.pos.distanceTo(this.pos) * (f === game.player ? 0.75 : 1);
      if (d < bestD) {
        bestD = d;
        best = f;
      }
    }
    return best;
  }

  update(dt, game) {
    const E = CONFIG.enemyFighter;
    const desired = _v2;
    this.timer -= dt;
    this.fireCd -= dt;
    this.evadeCd -= dt;
    this.evadeTimer -= dt;
    this.mergeTimer -= dt;
    this.retarget -= dt;
    this.missileCd -= dt;
    let speed = this.cruise;
    this.canFire = false;
    let locking = false;

    if (this.mode === 'launch') {
      desired.copy(this.fwd);
      speed = E.speed;
      // erst ausscheren, wenn der Jäger den Hangartunnel weit genug verlassen hat (lange Halle im Rumpf, Tor in der Kielstirn)
      const door = this.cruiser.group.userData.hangarDoor;
      const outZ = door ? this.cruiser.hull.toLocal(this.pos, _v3).z < door.z - 45 : true;
      if (this.timer <= 0 && (this.timer < -12 || outZ)) {
        this.mode = 'attack';
        if (game.onEnemyLaunched) game.onEnemyLaunched(this);
      }
    } else {
      if (this.retarget <= 0 || !this.target || !this.target.alive || (this.target === game.player && game.playerInOwnHangar)) {
        this.target = this.chooseTarget(game);
        this.retarget = 4 + Math.random() * 3;
      }
      // Verfolger im Nacken? → ausweichen
      if (this.evadeTimer <= 0 && Math.random() < dt * 1.5 && this.threatenedBy(game.friendlies())) this.startEvade();
      const t = this.target;
      if (this.evadeTimer > 0) {
        desired.copy(this.evadeDir);
        speed = this.maxSpeed;
        if (Math.random() < dt * 0.8) this.evadeDir.applyAxisAngle(this.fwd, Math.PI * (0.5 + Math.random()));
      } else if (!t) {
        // Patrouille um den eigenen Zerstörer
        _v3.subVectors(this.cruiser.center, this.pos);
        const d = _v3.length();
        desired.copy(_v3).normalize();
        if (d < this.cruiser.hull.radius + 300) desired.cross(UP).normalize();
        speed = this.cruise * 0.8;
      } else if (t.type === 'station') {
        speed = this.strafe(t.center, desired, t.size);
        if (this.canFire && this.fireCd <= 0) {
          this.fireCd = E.fireCooldown * (0.7 + Math.random() * 0.5);
          this.fireAt(game, _v3.subVectors(t.center, this.pos).normalize(), game.enemyLasers, E.laserDamage, E.laserSpeed);
        }
      } else {
        speed = this.pursue(t, desired, dt);
        if (this.canFire && this.fireCd <= 0) {
          this.fireCd = E.fireCooldown * (0.8 + Math.random() * 0.6);
          const dist = t.pos.distanceTo(this.pos);
          _v3.copy(t.pos).addScaledVector(t.vel, (dist / E.laserSpeed) * this.skill).sub(this.pos).normalize();
          this.fireAt(game, _v3, game.enemyLasers, E.laserDamage, E.laserSpeed);
        }
        // Jäger (keine Bomber) erfassen den Spieler und feuern Lenkraketen
        if (t === game.player && !this.bomber && game.player.alive && !game.player.inHangar) {
          const M = CONFIG.enemyMissile;
          _v3.subVectors(t.pos, this.pos);
          const dist = _v3.length();
          const jammed = game.time < (game.player.jamUntil || 0);
          if (!jammed && dist < M.lockRange && this.fwd.dot(_v3.divideScalar(dist || 1)) > M.lockCone) {
            locking = true;
            this.lock += dt;
            if (this.lock >= M.lockTime && this.missileCd <= 0 && game.fireEnemyMissile(this)) {
              this.lock = 0;
              this.missileCd = M.cooldown * (0.8 + Math.random() * 0.5);
            }
          }
        }
      }
    }
    if (!locking) this.lock = Math.max(0, this.lock - dt * 2);
    else if (game.player) game.player.lockWarn = Math.max(game.player.lockWarn, Math.min(1, this.lock / CONFIG.enemyMissile.lockTime));
    this.avoid(desired, game, this.mode === 'launch' ? this.cruiser.hull : null, game.fighters);
    this.move(desired, speed, dt, game, this.evadeTimer > 0 ? 1.25 : 1);
    this.updateEngines();
  }

  dispose() {
    // Als Wrack übernommen? Dann entfernt das Wrack das Modell
    if (!this.wrecked) this.scene.remove(this.mesh);
  }
}

// ---------- Flügelmann der eigenen Staffel ----------
// Befehle des Anführers: 'free' (frei angreifen), 'attack' (Ziel des Anführers), 'cover' (Formation, Anführer decken),
// 'defend' (Station verteidigen). Start aus dem Hangar des Trägers zusammen mit dem Anführer.
const FORMATION = [
  [-26, 2, 22],
  [26, 2, 22],
  [-52, 4, 44],
  [52, 4, 44],
];
// squad: 'Blue' (Staffel des Spielers, folgt dem Anführer) oder 'Red' (Staffel des zweiten Trägers, jagt frei).
// home: Träger, aus dessen Hangar der Jäger startet.
export class Wingman extends AIShip {
  constructor(scene, index, squad = 'Blue', home = null, callsign = null) {
    const W = CONFIG.wingman;
    super(scene, buildPlayerShip('wing'), { radius: W.radius, turnRate: W.turnRate, speed: W.speed, maxSpeed: W.maxSpeed, fireRange: W.fireRange, laserSpeed: CONFIG.laser.speed });
    this.index = index;
    this.team = 'friend';
    this.type = 'wingman';
    this.squad = squad;
    this.home = home;
    this.followsLeader = squad === 'Blue';
    this.name = callsign || (squad === 'Blue' ? W.callsigns[index] || 'Blue ' + (index + 2) : squad + ' ' + (index + 1));
    this.shieldWarned = false;
    this.shield = W.shield;
    this.hull = W.hull;
    this.hp = W.shield + W.hull;
    this.maxHp = this.hp;
    this.order = this.followsLeader ? 'cover' : 'free'; // Blue: Start in Formation beim Anführer
    this.orderTarget = null;
    this.kills = 0;
    this.skill = 0.85 + Math.random() * 0.25;
  }

  // Im Hangar abstellen (Startposition aus dem Träger)
  dock(pos, dir, launchDir) {
    this.mesh.position.copy(pos);
    this.fwd.copy(dir);
    this.prevFwd.copy(dir);
    this.launchDir = launchDir.clone();
    this.mesh.quaternion.setFromUnitVectors(FWD, dir);
    this.mode = 'docked';
    // Steht auf dem Fahrwerk am Boden; beim Start erst senkrecht auf Schwebehöhe (Improvements 6)
    this.liftY = pos.y + CONFIG.taxi.hoverHeight + 1.5;
    this.dmg.repair();
    this.speed = 0;
    this.vel.set(0, 0, 0);
    if (this.mesh.userData.setFoil) {
      this.mesh.userData.foil = 0;
      this.mesh.userData.setFoil(0);
    }
    if (this.mesh.userData.setGear) {
      this.mesh.userData.gear = 1;
      this.mesh.userData.setGear(1);
    }
    this.mesh.updateMatrixWorld();
  }

  launch(delay) {
    this.mode = 'launchWait';
    this.timer = delay;
  }

  damage(n, game) {
    if (!this.alive || this.mode === 'docked') return;
    this.lastHit = game.time;
    if (this.shield > 0) {
      this.shield -= n;
      if (this.shield < 0) {
        this.hull += this.shield;
        this.shield = 0;
      }
    } else this.hull -= n;
    this.hp = Math.max(0, this.shield) + Math.max(0, this.hull);
    if (this.hull <= 0) {
      this.alive = false;
      game.onWingmanDestroyed(this);
      return;
    }
    if (Math.random() < 0.5) this.startEvade();
    if (game.onWingmanHit) game.onWingmanHit(this);
  }

  // Ziel nach Befehl wählen
  chooseTarget(game) {
    const enemies = game.fighters.filter((f) => f.alive);
    const leader = this.followsLeader ? game.player : null;
    const nearestTo = (p, maxD, filter = null) => {
      let best = null;
      let bd = maxD;
      for (const e of enemies) {
        if (filter && !filter(e)) continue;
        const d = e.pos.distanceTo(p);
        if (d < bd) {
          bd = d;
          best = e;
        }
      }
      return best;
    };
    if (this.order === 'attack' && this.orderTarget && this.orderTarget.alive) return this.orderTarget;
    if (this.order === 'attack') this.order = 'free';
    const leaderActive = !!leader && leader.alive && !game.playerInOwnHangar;
    if (this.order === 'cover' && leaderActive) {
      // Gegner, die den Anführer bedrohen – sonst nur, wer diesen Flügelmann selbst angreift
      return nearestTo(leader.pos, 900, (e) => e.target === leader) || nearestTo(this.pos, 600, (e) => e.target === this);
    }
    if (this.order === 'defend' && game.station && game.station.alive) {
      return nearestTo(game.station.center, game.station.hull.radius + 1400) || nearestTo(this.pos, 1200);
    }
    // Frei angreifen: Angreifer der Station und Verfolger des Anführers zuerst, sonst nächster Gegner
    const threatToStation = game.station && game.station.alive ? nearestTo(game.station.center, game.station.hull.radius + 400) : null; // Stationsgröße (×3) eingerechnet
    const threatToLeader = leader && leader.alive ? nearestTo(leader.pos, 700, (e) => e.target === leader) : null;
    // Gegner in unmittelbarer Nähe zuerst (nicht quer über das Schlachtfeld jagen)
    const close = nearestTo(this.pos, 900);
    if (close) return close;
    const near = nearestTo(this.pos, 3200);
    const cands = [threatToLeader, threatToStation, near].filter(Boolean);
    // Nicht alle auf dasselbe Ziel: nach Index verteilen
    return cands.length ? cands[this.index % cands.length] : null;
  }

  update(dt, game) {
    const W = CONFIG.wingman;
    const desired = _v2;
    const leader = this.followsLeader ? game.player : null;
    const leaderFlying = !!leader && leader.alive && !game.playerInOwnHangar;
    const leaderBoost = !!leader && leader.boosting;
    this.timer -= dt;
    this.fireCd -= dt;
    this.evadeCd -= dt;
    this.evadeTimer -= dt;
    this.mergeTimer -= dt;
    this.retarget = (this.retarget || 0) - dt;
    this.canFire = false;
    let speed = this.cruise;

    if (this.mode === 'docked') {
      this.updateEngines();
      return;
    }
    if (this.mode === 'launchWait') {
      if (this.timer <= 0) {
        this.mode = 'launch';
        this.timer = 5;
      }
      this.updateEngines();
      return;
    }
    if (this.mode === 'launch') {
      // Durch den Korridor fliegen (nicht rollen): Nase auf den Ausgang, Flügel in Kampfstellung
      desired.copy(this.launchDir);
      speed = W.speed;
      // Erst senkrecht abheben, dann beschleunigen
      const climb = this.liftY !== undefined ? this.liftY - this.pos.y : 0;
      if (climb > 0.05) this.pos.y += Math.min(climb, Math.max(1.2, climb * 2.5) * dt);
      if (climb < 1.5) this.speed = Math.min(this.speed + CONFIG.taxi.wingAccel * 1.35 * dt, W.speed);
      else this.speed = Math.min(this.speed + 3 * dt, CONFIG.taxi.liftCreep);
      const ud = this.mesh.userData;
      if (ud.setGear && ud.gear > 0) {
        ud.gear = Math.max(0, ud.gear - 1.8 * dt);
        ud.setGear(ud.gear);
      }
      if (this.timer <= 0 && !(this.home || game.carrier).hull.inHangar(this.pos)) this.mode = 'fly';
      this.fwd.copy(this.launchDir);
      this.vel.copy(this.fwd).multiplyScalar(this.speed);
      this.pos.addScaledVector(this.vel, dt);
      for (const h of game.hulls) h.pushOut(this.pos, Math.min(this.radius, 2.4));
      this.mesh.updateMatrixWorld();
      this.updateEngines();
      this.updateFoil(dt, 1);
      return;
    }

    // Ausweichen, wenn verfolgt
    if (this.evadeTimer <= 0 && Math.random() < dt * 1.2 && this.threatenedBy(game.fighters)) this.startEvade();
    if (this.retarget <= 0 || !this.target || !this.target.alive) {
      // Ein Jäger im Kurvenkampf wird gehalten, statt ständig das Ziel zu wechseln
      const cur = this.target;
      const keep = cur && cur.alive && cur.type === 'fighter' && cur.pos.distanceTo(this.pos) < 1000 && (this.order !== 'attack' || cur === this.orderTarget);
      if (!keep) this.target = this.chooseTarget(game);
      this.retarget = 2 + Math.random() * 1.5;
    }
    const t = this.target;
    if (this.evadeTimer > 0) {
      desired.copy(this.evadeDir);
      speed = this.maxSpeed;
    } else if (t && t.type === 'fighter') {
      speed = this.pursue(t, desired, dt);
      if (this.canFire && this.fireCd <= 0) {
        this.fireCd = W.fireCooldown * (0.8 + Math.random() * 0.5);
        const dist = t.pos.distanceTo(this.pos);
        _v3.copy(t.pos).addScaledVector(t.vel, dist / CONFIG.laser.speed).sub(this.pos).normalize();
        this.fireAt(game, _v3, game.wingLasers, W.laserDamage, CONFIG.laser.speed);
      }
    } else if (t) {
      // Großes Ziel (Turm, Teilsystem): Anflug, Feuer, Abflug
      const p = t.getWorldPos(_v4);
      speed = this.strafe(p, desired, (t.radius || 10) + 40);
      if (this.canFire && this.fireCd <= 0) {
        this.fireCd = W.fireCooldown;
        this.fireAt(game, _v3.subVectors(p, this.pos).normalize(), game.wingLasers, W.laserDamage, CONFIG.laser.speed);
      }
    } else if (leaderFlying) {
      // Formation halten
      const off = FORMATION[this.index % FORMATION.length];
      const slot = _v3.set(off[0], off[1], off[2]).applyQuaternion(leader.quat).add(leader.pos);
      const lf = leader.forward(_v4);
      slot.addScaledVector(lf, 40); // etwas vorausschauen
      const to = slot.sub(this.pos);
      const d = to.length();
      desired.copy(to).divideScalar(d || 1);
      if (d < 60) desired.lerp(lf, 1 - d / 60).normalize();
      const along = to.dot(lf);
      // Weit zurück: mit Nachbrenner aufschließen
      this.catchUp = d > 250;
      speed = THREE.MathUtils.clamp(leader.speed + along * 0.6, 20, this.catchUp ? CONFIG.player.boostSpeed : this.maxSpeed);
      if (leader.boosting) speed = Math.max(speed, leader.speed);
    } else {
      // Kein Anführer: Station oder Heimatträger umkreisen
      const st = game.station && game.station.alive ? game.station : this.home || game.carrier;
      _v3.subVectors(st.center, this.pos);
      desired.copy(_v3).normalize();
      if (_v3.length() < Math.max(900, st.hull.radius + 300)) desired.cross(UP).normalize();
    }
    this.avoid(desired, game, null, game.wingmen);
    // Nicht zu dicht an den Spieler
    if (game.player.alive) {
      _v3.subVectors(this.pos, game.player.pos);
      const d = _v3.length();
      if (d < 18 && d > 0.01) desired.addScaledVector(_v3, 1 / d).normalize();
    }
    const fast = leaderBoost || (this.catchUp && !t && this.evadeTimer <= 0);
    if (t || this.evadeTimer > 0) this.catchUp = false;
    this.move(desired, Math.min(speed, fast ? CONFIG.player.boostSpeed : this.maxSpeed), dt, game, this.evadeTimer > 0 ? 1.25 : 1);
    this.updateEngines();
    // Flügel: im Kampf offen, bei schnellem Formationsflug geschlossen
    this.updateFoil(dt, t || this.evadeTimer > 0 ? 1 : leaderBoost ? 0 : 1);
    // Schild regeneriert
    if (game.time - this.lastHit > 3) this.shield = Math.min(W.shield, this.shield + 10 * dt);
    this.hp = Math.max(0, this.shield) + Math.max(0, this.hull);
  }

  updateFoil(dt, target) {
    const ud = this.mesh.userData;
    if (!ud.setFoil) return;
    const step = 1.6 * dt;
    ud.foil += Math.max(-step, Math.min(step, target - ud.foil));
    ud.setFoil(ud.foil * ud.foil * (3 - 2 * ud.foil));
  }

  dispose() {
    if (!this.wrecked) this.scene.remove(this.mesh);
  }
}

// ---------- Geschützturm ----------
export class Turret {
  constructor(cruiser, mount) {
    this.cruiser = cruiser;
    this.type = 'turret';
    this.name = 'Geschützturm';
    this.mesh = buildDestroyerTurret();
    this.mesh.position.set(...mount.pos);
    this.mesh.quaternion.setFromUnitVectors(UP, new THREE.Vector3(...mount.up));
    // Türme 1,5-mal so groß wie das Modell – unabhängig von der Skalierung des Zerstörers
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
    this.cd -= dt;
    // Ziel: nächster eigener Jäger (Spieler oder Flügelmann) in Reichweite
    let tgt = null;
    let dist = CONFIG.cruiser.turretRange;
    for (const f of game.friendlies()) {
      const d = this.worldPos.distanceTo(f.pos);
      if (d < dist) {
        dist = d;
        tgt = f;
      }
    }
    if (!tgt) return;
    // Vorhaltepunkt
    const tLead = dist / 420;
    const aim = _v1.copy(tgt.pos).addScaledVector(tgt.vel, tLead * 0.85);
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
    if (!this.alive || !this.cruiser.alive || this.cruiser.dying) return;
    // Der Reaktor zerstört den Zerstörer nicht. Nur beide Schildgeneratoren, dann die Brücke.
    if (game && game.hud) {
      game.hud.message('Der Reaktor hält – erst beide Schildgeneratoren, dann die Brücke!', 2.4, 'warn', 'reactorHold');
    }
    void n;
  }

  update(dt, time) {
    const pulse = 2 + Math.sin(time * (this.hp < this.maxHp ? 12 : 3)) * 0.8;
    this.data.mat.emissiveIntensity = pulse;
    this.data.core.rotation.y += dt * 0.6;
    this.data.core.rotation.x += dt * 0.3;
  }
}

// ---------- Angreifbare Teilsysteme der Zerstörer (Schildgeneratoren, Brücke, Hangar) ----------
const SUB_INFO = {
  shield: { name: 'Schildgenerator', hp: () => CONFIG.cruiser.shieldGenHp },
  bridge: { name: 'Brücke', hp: () => CONFIG.cruiser.bridgeHp },
  hangar: { name: 'Hangar', hp: () => CONFIG.cruiser.hangarHp },
};
export class Subsystem {
  constructor(cruiser, kind, data) {
    this.cruiser = cruiser;
    this.type = 'subsystem';
    this.kind = kind;
    this.name = SUB_INFO[kind].name + ' · ' + cruiser.name;
    this.object = data.object || null;
    this.local = (data.center && data.center.isVector3 ? data.center.clone() : new THREE.Vector3(...(data.center || [0, 0, 0])));
    this.radius = (data.radius || 10) * cruiser.group.scale.x;
    this.hp = SUB_INFO[kind].hp();
    this.maxHp = this.hp;
    this.alive = true;
    this.worldPos = new THREE.Vector3();
    this.refresh();
  }

  refresh() {
    this.worldPos.copy(this.local).applyMatrix4(this.cruiser.group.matrixWorld);
  }

  getWorldPos(out) {
    return out.copy(this.worldPos);
  }

  // Brücke und Hangar sind geschützt, solange ein Schildgenerator arbeitet
  get shielded() {
    if (!this.cruiser.shieldGens.some((s) => s.alive)) return false;
    return this.kind === 'bridge' || this.kind === 'hangar';
  }

  damage(n, game, fromPlayer = true) {
    if (!this.alive || !this.cruiser.alive || this.cruiser.dying) return;
    if (this.shielded) {
      if (fromPlayer) {
        game.hud.message(
          this.kind === 'hangar'
            ? 'Hangar ist abgeschirmt – zerstöre zuerst beide Schildgeneratoren!'
            : 'Brücke ist abgeschirmt – zerstöre zuerst beide Schildgeneratoren (Kuppeln)!',
          2,
          'warn',
          this.kind === 'hangar' ? 'hangarShield' : 'bridgeShield'
        );
      }
      return;
    }
    this.hp -= n;
    if (this.hp <= 0) {
      this.hp = 0;
      this.alive = false;
      game.onSubsystemDestroyed(this);
    }
  }
}

// ---------- Zerstörer ----------
export class Cruiser {
  constructor(scene, group, index) {
    this.scene = scene;
    this.group = group;
    this.index = index;
    this.type = 'cruiser';
    this.name = 'Zerstörer ' + ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'][index % 5];
    scene.add(group);
    this.hull = new StaticHull(group);
    this.center = this.hull.center;
    this.radius = group.userData.radius * group.scale.x * 0.35;
    this.wreck = false;
    this.hp = CONFIG.cruiser.hullHp;
    this.maxHp = this.hp;
    this.alive = true;
    this.dying = false;
    this.dieTimer = 0;
    this.spawnTimer = 3 + index * 2.5;
    this.squadLeft = 0; // noch zu startende Jäger der laufenden Staffel
    this.squadCount = 0;
    this.fighters = new Set();
    this.turrets = group.userData.turretMounts.map((m) => new Turret(this, m));
    this.reactor = new Reactor(this);
    group.updateMatrixWorld(true);
    // Teilsysteme (Brücke nur angreifbar, wenn beide Schildgeneratoren zerstört sind)
    const ss = group.userData.subsystems || {};
    this.shieldGens = (ss.shieldGens || []).map((d) => new Subsystem(this, 'shield', d));
    this.bridge = ss.bridge ? new Subsystem(this, 'bridge', ss.bridge) : null;
    this.hangarSys = ss.hangarSystem ? new Subsystem(this, 'hangar', ss.hangarSystem) : null;
    this.subsystems = [...this.shieldGens, this.bridge, this.hangarSys].filter(Boolean);
    this.hangarDestroyed = false;
    this.ffLevel = 1;
    this._ffTime = 0;
    for (const t of this.turrets) t.refresh();
    this.reactor.refresh();
    // Feindliche Rotte dieses Zerstörers (Funk: „Charlie Squadron“ …)
    this.squadName = CONFIG.enemySquads[index % CONFIG.enemySquads.length];
    // Vormarsch und Hauptgeschütze (Rohre auf den oberen Geschützplätzen)
    this.speed = 0;
    this.gunCd = 5 + index * 0.8;
    this.gunTarget = null;
    this.targetDist = Infinity;
    this.gunMounts = group.userData.turretMounts
      .filter((m) => m.up[1] > 0.99)
      .map((m) => new THREE.Vector3(...m.pos).add(new THREE.Vector3(0, 7, 0)));
    if (!this.gunMounts.length) this.gunMounts.push(new THREE.Vector3(0, 30, -200));
  }

  // Rumpf, Türme, Teilsysteme und Reaktor an die aktuelle Lage der Gruppe anpassen (nach Bewegung)
  syncTransform() {
    this.hull.refresh();
    for (const t of this.turrets) t.refresh();
    for (const s of this.subsystems) s.refresh();
    this.reactor.refresh();
  }

  // Weltposition eines Hauptgeschützes
  gunWorld(i, out) {
    return out.copy(this.gunMounts[i % this.gunMounts.length]).applyMatrix4(this.group.matrixWorld);
  }

  // Vormarsch auf das Ziel (Träger, später die Station): Bug drehen, bis zur Geschützreichweite heranfahren, halten
  advance(dt, game) {
    const C = CONFIG.cruiser;
    const tgt = game.cruiserTarget(this);
    this.gunTarget = tgt;
    let want = 0;
    let turned = false;
    if (tgt) {
      const to = _v1.subVectors(tgt.center, this.center);
      const dist = to.length();
      this.targetDist = dist;
      let d = Math.atan2(-to.x, -to.z) - this.group.rotation.y;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      if (Math.abs(d) > 1e-4) {
        const step = C.turnRate * dt;
        this.group.rotation.y += Math.max(-step, Math.min(step, d));
        turned = true;
      }
      if (dist > C.gunRange) want = C.advanceSpeed * (Math.abs(d) < 0.6 ? 1 : 0.4);
    } else this.targetDist = Infinity;
    this.speed += Math.max(-6 * dt, Math.min(6 * dt, want - this.speed));
    if (this.speed > 0.01 || turned) {
      const fwd = _v2.set(0, 0, -1).applyQuaternion(this.group.quaternion);
      fwd.y = 0;
      fwd.normalize();
      this.group.position.addScaledVector(fwd, this.speed * dt);
      // Nicht zu tief in Richtung Atmosphäre geraten
      if (atmoAltitude(this.group.position) < C.minAltitude) this.group.position.addScaledVector(downDir(this.group.position, _v3), -12 * dt);
      this.syncTransform();
    }
  }

  getWorldPos(out) {
    return out.copy(this.center);
  }

  // Kraftfeld am vorderen Hangartor: steht, solange ein Schildgenerator arbeitet
  updateHangarShield(dt, game) {
    const ff = this.group.userData.forceField;
    if (!ff) return;
    this._ffTime += dt;
    const up = this.alive && !this.dying && this.shieldGens.some((s) => s.alive);
    const target = up ? 1 : 0;
    const prev = this.ffLevel;
    const rate = target < this.ffLevel ? 1.7 : 0.9;
    this.ffLevel += Math.max(-rate * dt, Math.min(rate * dt, target - this.ffLevel));
    if (prev > 0.55 && this.ffLevel <= 0.55 && game && game.audio) {
      game.audio.forceField(true, this.center.distanceTo(game.camera.position));
    }
    ff.set(this.ffLevel, this.ffLevel > 0.02 && this.ffLevel < 0.98 ? 0.75 : 0, this._ffTime);
  }

  // Schiebt eine Position vor das Tor zurück. true, wenn das Schild hält.
  blocksHangar(worldPos) {
    if (this.ffLevel < 0.35 || !this.alive || this.dying) return false;
    const door = this.group.userData.hangarDoor;
    if (!door || !this.hull) return false;
    const l = this.hull.toLocal(worldPos, _v1);
    if (l.x < door.minX || l.x > door.maxX || l.y < door.minY || l.y > door.maxY) return false;
    if (l.z < door.z - 2 || l.z > door.z + 8) return false;
    l.z = door.z - 4;
    worldPos.copy(l).applyMatrix4(this.group.matrixWorld);
    return true;
  }

  // Schneidet die Schusslinie das Hangartor? Dann Weltpunkt, sonst null.
  shieldStopsShot(a, b) {
    if (this.ffLevel < 0.35 || !this.alive || this.dying) return null;
    const door = this.group.userData.hangarDoor;
    if (!door || !this.hull) return null;
    const la = this.hull.toLocal(a, _v1);
    const ax = la.x, ay = la.y, az = la.z;
    const lb = this.hull.toLocal(b, _v2);
    if ((az - door.z) * (lb.z - door.z) > 0) return null;
    const denom = lb.z - az;
    if (Math.abs(denom) < 1e-4) return null;
    const t = (door.z - az) / denom;
    if (t < 0 || t > 1) return null;
    const x = ax + (lb.x - ax) * t;
    const y = ay + (lb.y - ay) * t;
    if (x < door.minX || x > door.maxX || y < door.minY || y > door.maxY) return null;
    return _v3.set(x, y, door.z).applyMatrix4(this.group.matrixWorld).clone();
  }

  damage(n, game, fromPlayer = false) {
    if (!this.alive || this.dying) return;
    // Der Rumpf hält. Der Zerstörer fällt nur, wenn beide Schildgeneratoren aus sind und die Brücke zerstört wird.
    if (!fromPlayer || !game || !game.hud) return;
    const open = this.shieldGens.every((s) => !s.alive);
    game.hud.message(
      open
        ? 'Der Rumpf hält – zerstöre die Brücke!'
        : 'Der Rumpf hält – zuerst beide Schildgeneratoren, dann die Brücke!',
      2.2,
      'warn',
      open ? 'hullHoldBridge' : 'hullHoldShield'
    );
    void n;
  }

  startDying(game, cause) {
    if (this.dying || !this.alive) return;
    this.dying = true;
    this.deathCause = cause;
    // Brücke (und der alte Reaktorweg) lösen den langen Untergang aus
    const fatal = cause === 'bridge' || cause === 'reactor';
    this.dieTimer = fatal ? CONFIG.cruiser.reactorDeath.dieTime : 3.2;
    this.dieTime = this.dieTimer;
    this.chainT = 0;
    // Rauch schon während der Explosionen im All (Schiff noch intakt, Triebwerke bleiben an)
    if (fatal && !this.deathSmoke) {
      this.deathSmoke = [];
      const inv = new THREE.Matrix4().copy(this.group.matrixWorld).invert();
      for (let i = 0; i < 8; i++) {
        // Rauchquelle (unsichtbar, HullFires stößt die eigentlichen Rauchwolken aus)
        const sp = fireProxy((70 + Math.random() * 90) / this.group.scale.x, true);
        sp.material.opacity = 0.5;
        sp.position.copy(this.randomHullPoint(new THREE.Vector3()).applyMatrix4(inv));
        sp.position.y += (12 + Math.random() * 20) / this.group.scale.x;
        sp.userData.rise = 0; // Rauch steigt in HullFires auf, die Quelle bleibt am Rumpf
        sp.userData.smoke = true;
        this.group.add(sp);
        this.deathSmoke.push(sp);
      }
      this.deathDrift = new THREE.Vector3(0, 0, -1).applyQuaternion(this.group.quaternion);
      this.deathDrift.y = 0;
      if (this.deathDrift.lengthSq() < 1e-4) this.deathDrift.set(0, 0, -1);
      this.deathDrift.normalize().multiplyScalar(6);
    }
    game.onCruiserDying(this, cause);
  }

  // Zufälliger Rumpfpunkt höchstens reach (m) von p entfernt (Kettenexplosionen wandern vom Reaktor aus)
  hullPointNear(p, reach, out) {
    let best = null;
    for (let i = 0; i < 10; i++) {
      this.randomHullPoint(out);
      if (out.distanceTo(p) <= reach) return out;
      if (!best || out.distanceTo(p) < best.distanceTo(p)) best = (best || new THREE.Vector3()).copy(out);
    }
    return out.copy(best);
  }

  // Improvements 6d: Brandherde der Kettenreaktion über den ganzen Rumpf verteilen (Vorlage Destroyer_Destroyed.mp4:
  // Feuer auf Bug, Flanken und Aufbauten). Vorher lagen sie an Explosionen nahe dem Ursprung, und randomHullPoint
  // bevorzugt die vielen kleinen Kollider der Aufbauten – die Brände sammelten sich um Reaktor bzw. Brücke.
  // Jetzt: Rumpflänge in n Abschnitte teilen; der k-te Brand bekommt den k-nächsten Abschnitt zum Ursprung (die Kette
  // wandert weiter nach außen), darin ein zufälliger Punkt quer über die Breite, auf der obersten Fläche an dieser Stelle.
  spreadHullPoint(k, n, origin, out) {
    const cols = this.hull.colliders;
    if (!this._spread) {
      let z0 = Infinity, z1 = -Infinity;
      for (const c of cols) { z0 = Math.min(z0, c.min.z); z1 = Math.max(z1, c.max.z); }
      // Abschnittsfolge nach Abstand zum Ursprung (lokal), leicht verwürfelt; Seiten abwechselnd
      const lo = this.group.worldToLocal(origin.clone()).z;
      const bins = [];
      for (let i = 0; i < n; i++) {
        const zc = z0 + ((i + 0.5) / n) * (z1 - z0);
        bins.push({ zc, d: Math.abs(zc - lo) + Math.random() * (z1 - z0) * 0.12 });
      }
      bins.sort((a, b) => a.d - b.d);
      this._spread = { bins, dz: (z1 - z0) / n, side: Math.random() < 0.5 ? 1 : -1 };
    }
    const S = this._spread;
    const bin = S.bins[k % S.bins.length];
    const z = bin.zc + (Math.random() - 0.5) * S.dz * 0.9;
    // Breite des Rumpfs an dieser Stelle aus den Kollidern
    let xMax = 0;
    for (const c of cols) if (c.min.z <= z && c.max.z >= z) xMax = Math.max(xMax, c.max.x, -c.min.x);
    S.side = -S.side;
    // Querlage geschichtet (goldener Schnitt), damit auch die Breite bis an die Kanten abgedeckt wird
    const f = (k * 0.618034 + 0.3 + Math.random() * 0.15) % 1;
    const x = S.side * xMax * (0.06 + 0.88 * f);
    // oberste Fläche über (x, z): höchster Kollider, der den Punkt überdeckt
    let y = -Infinity;
    for (const c of cols) if (c.min.x <= x && c.max.x >= x && c.min.z <= z && c.max.z >= z) y = Math.max(y, c.max.y);
    if (!isFinite(y)) return this.randomHullPoint(out);
    out.set(x, y, z);
    if (this.bow && z < CONFIG.cruiser.reactorDeath.cutZ) return out.applyMatrix4(this.bow.matrixWorld);
    return out.applyMatrix4(this.group.matrixWorld);
  }

  randomHullPoint(out) {
    const c = this.hull.colliders[Math.floor(Math.random() * this.hull.colliders.length)];
    out.set(
      c.min.x + Math.random() * (c.max.x - c.min.x),
      c.max.y,
      c.min.z + Math.random() * (c.max.z - c.min.z)
    );
    if (Math.random() < 0.5) out.y = c.min.y;
    // Nach dem Auseinanderbrechen gehört der Bug zum zweiten Teil
    if (this.bow && out.z < CONFIG.cruiser.reactorDeath.cutZ) return out.applyMatrix4(this.bow.matrixWorld);
    return out.applyMatrix4(this.group.matrixWorld);
  }

  update(dt, game, time) {
    if (this.wreck) {
      this.updateWreck(dt, game);
      return;
    }
    if (!this.alive) return;
    this.reactor.update(dt, time);
    this.updateHangarShield(dt, game);
    if (this.dying) {
      this.dieTimer -= dt;
      if (this.deathCause === 'bridge' || this.deathCause === 'reactor') {
        // Kettenreaktion: Explosionen wandern von der getroffenen Brücke über den noch intakten Rumpf
        const R = CONFIG.cruiser.reactorDeath;
        this.chainT -= dt;
        if (this.chainT <= 0) {
          this.chainT = R.chainInterval[0] + Math.random() * (R.chainInterval[1] - R.chainInterval[0]);
          const prog = 1 - this.dieTimer / this.dieTime;
          const origin = this.deathCause === 'bridge' && this.bridge ? this.bridge.worldPos : this.reactor.worldPos;
          if (!this.fires) this.fires = [];
          const fireSlot = ((this.chainFires || 0) + 1) % 3 === 1 && this.fires.length < R.chainFireMax;
          // Improvements 6d: Explosionen mit Brandherd liegen in über den Rumpf verteilten Abschnitten (spreadHullPoint)
          const p = fireSlot
            ? this.spreadHullPoint(this.fires.length, R.chainFireMax, origin, new THREE.Vector3())
            : this.hullPointNear(origin, 150 + prog * R.chainReach, new THREE.Vector3());
          // Improvements 6c (nach templates/Destroyer_Destroyed.mp4): Der Rumpf bleibt ganz – nur wenige, kleine
          // Trümmer, dafür bleibt an jeder dritten Explosionsstelle ein Brandherd mit Glut und Rauchsäule
          // (vorher 3–6 große, glühende Trümmer je Explosion: ein Feuerwerk aus ~250 Teilen).
          game.wreckBlast(this, p, 3 + Math.random() * 4, Math.random() < 0.35 ? 1 : 0, true);
          this.chainFires = (this.chainFires || 0) + 1;
          if (fireSlot) {
            // Improvements 6d: Größe in Weltmetern (vorher 36–76 Sprite-Einheiten × Rumpfmaßstab 4 – jeder Brand lief
            // an die Obergrenze 70 m). Über den ganzen Rumpf verteilt deckten die Riesenbrände das Schiff zu; in der
            // Vorlage sind es viele schlanke Säulen, zwischen denen der Rumpf sichtbar bleibt.
            const sp = fireProxy((60 + Math.random() * 70) / this.group.scale.x);
            sp.position.copy(this.group.worldToLocal(p.clone()));
            this.group.add(sp);
            this.fires.push(sp);
          }
        }
        if (this.deathDrift) {
          this.group.position.addScaledVector(this.deathDrift, dt);
          this.syncTransform();
        }
        if (this.deathSmoke) {
          const s = this.group.scale.x;
          for (const sp of this.deathSmoke) {
            sp.position.y += sp.userData.rise * dt * (14 / s);
            sp.scale.setScalar(Math.min(200 / s, sp.scale.x * (1 + 0.12 * dt)));
            sp.material.opacity = 0.32 + Math.random() * 0.3;
          }
        }
      }
      if (Math.random() < dt * 10) {
        const p = this.randomHullPoint(new THREE.Vector3());
        game.effects.explosion(p, 2 + Math.random() * 2);
        game.audio.explosion(1.5, p.distanceTo(game.camera.position));
      }
      if (this.dieTimer <= 0) game.onCruiserDestroyed(this);
      return;
    }
    this.advance(dt, game);
    for (const t of this.turrets) t.update(dt, game);

    // Hauptgeschütze: Salven auf Träger bzw. Station, sobald in Reichweite
    this.gunCd -= dt;
    const C = CONFIG.cruiser;
    if (this.gunTarget && this.targetDist < C.gunRange * 1.15 && this.gunCd <= 0) {
      this.gunCd = C.gunCooldown * (0.85 + Math.random() * 0.3);
      game.fireHeavySalvo(this, this.gunTarget);
    }

    // Jäger staffelweise ausschleusen (Improvements 7): eine Staffel von squadSize Jägern startet nacheinander;
    // die nächste erst, wenn alle Jäger der vorigen abgeschossen sind (plus kurze Pause)
    this.updateSquadLaunch(dt, game);
  }
}

Cruiser.prototype.updateSquadLaunch = function (dt, game) {
  const C = CONFIG.cruiser;
  if (this.hangarDestroyed) return;
  if (this.squadLeft > 0) {
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = C.squadLaunchGap;
      this.squadLeft--;
      game.spawnFighter(this);
    }
    return;
  }
  // Staffel vollständig gestartet: warten, bis keiner ihrer Jäger mehr lebt
  let alive = 0;
  for (const f of this.fighters) if (f.alive) alive++;
  if (alive > 0) {
    this.spawnTimer = Math.max(this.spawnTimer, C.squadPause);
    return;
  }
  this.spawnTimer -= dt;
  if (this.spawnTimer <= 0) {
    this.squadLeft = C.squadSize;
    this.squadCount = (this.squadCount || 0) + 1;
    this.spawnTimer = 0;
    if (game.onEnemySquadLaunch) game.onEnemySquadLaunch(this);
  }
};

// Manövrierunfähiges Wrack eines Zerstörers (nach Zerstörung des Reaktors): treibt, brennt, und stürzt in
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
  // Brücke zerstört: Schlagseite, Bug senkt sich, das Wrack sinkt aus jeder Höhe in die Atmosphäre
  this.sinking = this.deathCause === 'bridge' || this.deathCause === 'reactor';
  if (this.sinking) {
    const R = CONFIG.cruiser.reactorDeath;
    this.listTarget = (Math.random() < 0.5 ? -1 : 1) * R.listAngle;
    this.listed = 0;
    this.pitched = 0;
    this.blastT = 0.8;
    this.vel.copy(new THREE.Vector3(0, 0, -1).applyQuaternion(this.group.quaternion)).setY(0).normalize().multiplyScalar(R.drift);
  }
  for (const t of this.turrets) t.alive = false;
  for (const s of this.subsystems) s.alive = false;
  // Triebwerke bleiben zunächst an (wie in der Vorlage): blaues Glühen während der Explosionen im All
  this.materials = new Set();
  this.engineGlows = [];
  this.engineLights = [];
  this.group.traverse((o) => {
    if (o.userData.lightSpec) this.engineLights.push(o);
    if (o.isSprite && o.material && o.material.blending === THREE.AdditiveBlending) this.engineGlows.push(o);
    if (o.isMesh && o.material) this.materials.add(o.material);
  });
  // Brandherde auf dem Rumpf (die aus der Kettenreaktion bleiben erhalten)
  this.fires = this.fires || [];
  const inv = new THREE.Matrix4().copy(this.group.matrixWorld).invert();
  // Improvements 6d: ebenfalls über den Rumpf verteilt (gestreute Abschnitte der Kettenreaktion) und in Weltmetern
  // bemessen wie die Brände der Kettenreaktion – vorher randomHullPoint (Häufung an den Aufbauten) und stets 70 m groß
  const nSpread = CONFIG.cruiser.reactorDeath.chainFireMax;
  for (let i = 0; i < 9; i++) {
    const sp = fireProxy((60 + Math.random() * 70) / this.group.scale.x);
    sp.position.copy(this.spreadHullPoint((i * 7 + 3) % nSpread, nSpread, this.reactor.worldPos, new THREE.Vector3()).applyMatrix4(inv));
    this.group.add(sp);
    this.fires.push(sp);
  }
  // Dunkle Rauchsäulen, die mit dem Wrack sinken (die aus der Explosionsphase bleiben)
  this.smokes = this.deathSmoke ? this.deathSmoke.slice() : [];
  for (let i = 0; i < 12; i++) {
    const sp = fireProxy((90 + Math.random() * 110) / this.group.scale.x, true);
    sp.material.opacity = 0.55;
    sp.position.copy(this.randomHullPoint(new THREE.Vector3()).applyMatrix4(inv));
    sp.userData.rise = 0;
    sp.userData.smoke = true;
    this.group.add(sp);
    this.smokes.push(sp);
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
  if (this.sinking) {
    this.updateSinking(dt, game, aa);
  } else {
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
  }
  this.hull.refresh();

  // Rauch steigt und quillt auf
  if (this.smokes) {
    const sc = this.group.scale.x;
    for (const sp of this.smokes) {
      if (!sp.parent) continue;
      sp.position.y += (sp.userData.rise ?? 1) * dt * (16 / sc);
      sp.scale.setScalar(Math.min(240 / sc, sp.scale.x * (1 + 0.08 * dt)));
      sp.material.opacity = 0.28 + Math.random() * 0.38;
    }
  }

  // Brände flackern, Folgeexplosionen
  for (const f of this.fires) f.material.opacity = 0.55 + Math.random() * 0.45;
  if (Math.random() < dt * (this.falling && aa < 0 ? 4 : 1.4)) {
    const p = this.randomHullPoint(new THREE.Vector3());
    game.effects.explosion(p, 1.5 + Math.random() * 2);
    game.audio.explosion(1.2, p.distanceTo(game.camera.position));
  }

  const heatStart = 500;
  if (aa < heatStart) {
    // Wiedereintritt beginnt schon knapp über der Atmosphäre: Plasmaglühen, Hülle wird rot
    this.heat = Math.min(1, (heatStart - aa) / 1600);
    const s = this.group.scale.x;
    this.heatGlow.visible = true;
    this.heatGlow.scale.setScalar((300 + this.heat * 500) / s);
    this.heatGlow.material.opacity = 0.25 + this.heat * 0.65;
    this.heatGlow.position.copy(this.group.worldToLocal(_v1.copy(this.center).addScaledVector(downDir(this.center, _v2), 120)));
    for (const m of this.materials) {
      if (!m.isMeshStandardMaterial) continue;
      if (m.emissiveMap) {
        m.emissiveMap = null;
        m.needsUpdate = true;
      }
      m.emissive.setRGB(1, 0.32, 0.06);
      m.emissiveIntensity = this.heat * 0.7;
    }
    // Blaue Triebwerke erlöschen erst mit der Hitze
    const dim = 1 - this.heat;
    for (const sp of this.engineGlows || []) {
      if (sp.userData.baseOp == null) sp.userData.baseOp = sp.material.opacity || 0.85;
      sp.material.opacity = sp.userData.baseOp * dim;
    }
    for (const l of this.engineLights || []) l.userData.level = dim;
    if (Math.random() < dt * (6 + this.heat * 10)) {
      const p = this.randomHullPoint(new THREE.Vector3());
      game.effects.explosion(p, 1 + this.heat * 1.5);
    }
    // Ausblenden, je tiefer es sinkt (verglüht / im Dunst verschwunden) – erst nach dem Auseinanderbrechen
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

// Sinkendes Wrack nach Reaktortreffer: Schlagseite, Bug nach unten, beschleunigtes Sinken, Folgeexplosionen mit
// Trümmern, in der Atmosphäre Auseinanderbrechen in zwei Teile
Cruiser.prototype.updateSinking = function (dt, game, aa) {
  const R = CONFIG.cruiser.reactorDeath;
  if (!this.falling) {
    this.falling = true;
    game.onCruiserSinking(this);
  }
  // Im All bleibt das Wrack gerade (blaue Triebwerke, Rauch, Explosionen). Schlagseite und Bug-nick
  // erst knapp über der Atmosphäre, das Auseinanderbrechen erst tief darin.
  const nearAtmo = aa < 1400;
  let step = 0;
  if (nearAtmo) {
    const dl = this.listTarget - this.listed;
    step = Math.sign(dl) * Math.min(Math.abs(dl), R.listRate * dt);
    this.listed += step;
    if (this.pitched < R.pitch) {
      const s = Math.min(R.pitch - this.pitched, R.pitchRate * dt);
      this.pitched += s;
      this.group.rotateX(-s);
    }
    this.group.rotateZ(step);
  }
  // Sinken: beschleunigt bis zur Höchstgeschwindigkeit Richtung Planet
  const down = downDir(this.center, _v1);
  if (this.vel.dot(down) < R.maxSink) this.vel.addScaledVector(down, R.sinkAccel * (aa < 0 ? 1.6 : 1) * dt);
  this.group.position.addScaledVector(this.vel, dt);
  if (this.bow) {
    this.bow.position.addScaledVector(this.bowVel, dt);
    this.bowVel.addScaledVector(down, R.sinkAccel * 1.8 * dt);
    this.bow.rotateX(this.bowSpin.x * dt);
    this.bow.rotateZ(this.bowSpin.z * dt);
    this.group.rotateX(this.sternSpin.x * dt);
    this.group.rotateZ(this.sternSpin.z * dt);
    this.updateCut();
  }
  // Folgeexplosionen über den ganzen Rumpf, Trümmer fliegen davon, neue Brandherde
  this.blastT -= dt;
  if (this.blastT <= 0) {
    this.blastT = R.blastInterval[0] + Math.random() * (R.blastInterval[1] - R.blastInterval[0]);
    const p = this.randomHullPoint(new THREE.Vector3());
    game.wreckBlast(this, p, 3 + Math.random() * 4, Math.random() < 0.4 ? 1 : 0, true);
    if (this.fires.length < 18 && !this.bow) {
      const sp = fireProxy(40 + Math.random() * 50);
      sp.position.copy(this.group.worldToLocal(p.clone()));
      this.group.add(sp);
      this.fires.push(sp);
    }
  }
  // Shader für den Bruch vorbereiten – erneut, wenn sich die Lichtzahl der Szene seitdem geändert hat
  if (!this.bow && aa < R.breakAltitude + R.prepAhead) {
    this.prepT = (this.prepT || 0) - dt;
    if (this.prepT <= 0) {
      this.prepT = 0.5;
      game.prepareBreakShaders(this);
    }
  }
  if (!this.bow && aa < R.breakAltitude) this.breakApart(game);
};

// Das glühende Wrack bricht an der Stelle cutZ in Bug- und Heckteil: der Bug wird als Kopie mit eigenen Materialien
// abgetrennt, beide Teile werden per Schnittebene beschnitten und treiben auseinander
Cruiser.prototype.breakApart = function (game) {
  const R = CONFIG.cruiser.reactorDeath;
  // Hitzeglühen bleibt beim Heck (nicht mitkopieren, nicht wegfiltern)
  this.group.remove(this.heatGlow);
  const { bow, mats: bowMats } = this.cloneBow();
  // Brandherde je Teil nur auf seiner Seite der Bruchstelle
  const keepSide = (g, bowSide) => {
    const drop = [];
    for (const o of g.children) if (o.isSprite && (o.position.z < R.cutZ) !== bowSide) drop.push(o);
    for (const o of drop) g.remove(o);
  };
  keepSide(bow, true);
  keepSide(this.group, false);
  this.group.add(this.heatGlow);
  this.fires = this.fires.filter((f) => f.parent === this.group);
  this.smokes = (this.smokes || []).filter((s) => s.parent === this.group);
  bow.traverse((o) => {
    if (!o.isSprite || o === bow) return;
    if (o.userData.smoke) this.smokes.push(o);
    else this.fires.push(o);
  });
  this.scene.add(bow);
  adoptFireProxies(bow);
  this.bow = bow;
  // Schnittebenen im Modellraum: Heck behält z ≥ cutZ, Bug z ≤ cutZ
  this.cutLocalStern = new THREE.Plane(new THREE.Vector3(0, 0, 1), -R.cutZ);
  this.cutLocalBow = new THREE.Plane(new THREE.Vector3(0, 0, -1), R.cutZ);
  this.cutStern = this.cutLocalStern.clone();
  this.cutBow = this.cutLocalBow.clone();
  for (const m of this.materials) {
    m.clippingPlanes = [this.cutStern];
    m.side = THREE.DoubleSide;
    m.needsUpdate = true;
  }
  for (const m of bowMats) {
    m.clippingPlanes = [this.cutBow];
    m.side = THREE.DoubleSide;
    m.needsUpdate = true;
    this.materials.add(m);
  }
  this.bowMaterials = bowMats;
  this.updateCut();
  // Auseinandertreiben: Bug taucht nach vorn weg, Heck bleibt zurück und kippt
  const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.group.quaternion);
  this.bowVel = this.vel.clone().addScaledVector(fwd, 12);
  this.vel.addScaledVector(fwd, -6);
  this.bowSpin = new THREE.Vector3(-0.025, 0, (Math.random() - 0.5) * 0.02);
  this.sternSpin = new THREE.Vector3(0.015, 0, (Math.random() - 0.5) * 0.015);
  game.onCruiserBreakup(this);
};

// Kopie des ganzen Schiffs mit eigenen Materialien (wird zum Bug-Teil oder zur Probe fürs Vorab-Übersetzen)
Cruiser.prototype.cloneBow = function () {
  // userData verweist auf Teilgruppen samt Geometrie – clone() würde sie per JSON kopieren (Ruckler > 0,5 s)
  const saved = [];
  this.group.traverse((o) => {
    saved.push([o, o.userData]);
    o.userData = {};
  });
  const bow = this.group.clone(true);
  for (const [o, u] of saved) o.userData = u;
  // keine Lichter in der Kopie: sie würden die Lichtzahl der Szene ändern (alle Shader neu übersetzen)
  const lights = [];
  bow.traverse((o) => o.isLight && lights.push(o));
  for (const l of lights) l.removeFromParent();
  const matMap = new Map();
  const cloneMat = (m) => {
    if (!matMap.has(m)) matMap.set(m, m.clone());
    return matMap.get(m);
  };
  bow.traverse((o) => {
    if (o.material) o.material = Array.isArray(o.material) ? o.material.map(cloneMat) : cloneMat(o.material);
  });
  return { bow, mats: [...matMap.values()] };
};

// Probe mit denselben Shader-Einstellungen wie die beiden Teile nach dem Bruch (Schnittebene, beidseitig)
Cruiser.prototype.makeBreakProbe = function () {
  if (this.breakProbe) return this.breakProbe;
  // (Hitzeglühen bleibt drin: auch sein Material bekommt beim Bruch die Schnittebene)
  const { bow, mats } = this.cloneBow();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 1e7);
  for (const m of mats) {
    m.clippingPlanes = [plane];
    m.side = THREE.DoubleSide;
    m.needsUpdate = true;
  }
  // Materialien bleiben bis zum Verschwinden des Wracks erhalten, sonst gibt three.js die Programme wieder frei
  this.probeMaterials = mats;
  this.breakProbe = bow;
  this.probeLightCounts = new Set();
  return bow;
};

// Bug-Teil aus der Szene nehmen und die geklonten Materialien (Bug, Probe) freigeben
Cruiser.prototype.removeBow = function () {
  if (this.bow) this.scene.remove(this.bow);
  for (const m of this.bowMaterials || []) {
    m.dispose();
    if (this.materials) this.materials.delete(m);
  }
  for (const m of this.probeMaterials || []) m.dispose();
  this.bowMaterials = null;
  this.probeMaterials = null;
  this.breakProbe = null;
};

// Schnittebenen in Weltkoordinaten nachführen
Cruiser.prototype.updateCut = function () {
  this.group.updateMatrixWorld(true);
  this.bow.updateMatrixWorld(true);
  this.cutStern.copy(this.cutLocalStern).applyMatrix4(this.group.matrixWorld);
  this.cutBow.copy(this.cutLocalBow).applyMatrix4(this.bow.matrixWorld);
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
    if (mesh.userData.setThrust) mesh.userData.setThrust(0);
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
  constructor(scene, pos, dir, target, baseSpeed, cfg = CONFIG.missile, color = 0xffa050) {
    this.cfg = cfg;
    this.color = color;
    this.mesh = buildMissile();
    this.scene = scene;
    scene.add(this.mesh);
    this.mesh.position.copy(pos);
    this.prev = pos.clone();
    this.dir = dir.clone().normalize();
    this.target = target;
    this.speed = Math.max(60, baseSpeed);
    this.life = cfg.life;
    this.alive = true;
    this.mesh.quaternion.setFromUnitVectors(FWD, this.dir);
    this.arm = 0.15; // kurze Zeit ohne Lenkung
  }

  update(dt, game) {
    const M = this.cfg;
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
    if (Math.random() < 0.9) game.effects.trail(this.mesh.position, this.color, 0.6);
    if (this.life <= 0) game.explodeMissile(this, null);
  }

  dispose() {
    this.scene.remove(this.mesh);
  }
}

// ---------- Träger (eigene Basis: Hangar, Aufmunitionieren, Start der Staffeln) ----------
// Wird von den Hauptgeschützen der Zerstörer beschossen. Zerstört bleibt der Rumpf als dunkles Wrack stehen
// (Kollision bleibt), der Hangar ist dann nicht mehr nutzbar.
export class Carrier {
  constructor(scene, group, name, radioName) {
    this.scene = scene;
    this.group = group;
    this.type = 'carrier';
    this.name = name;
    this.radioName = radioName;
    this.hull = new StaticHull(group);
    this.center = this.hull.center;
    this.radius = this.hull.radius * 0.6;
    this.hp = CONFIG.carriers.hp;
    this.maxHp = this.hp;
    this.alive = true;
    this.arrived = true;
    this.vel = new THREE.Vector3();
    this.fires = [];
    this.lastWarn = -99;
    this.warnLevel = 0; // erreichte Schadensstufe (1 = 75 %, 2 = 50 %, 3 = 25 %)
    this.dying = 0;
    // Kraftfeld am Ausgang: 1 = aktiv; schaltet ab, sobald ein eigener Jäger startet oder anfliegt
    this.ff = group.userData.forceField || null;
    this.ffLevel = 1;
    this.ffOpen = false;
    this.ffHold = 0;
    this.ffTime = 0;
  }

  get pos() {
    return this.center;
  }

  getWorldPos(out) {
    return out.copy(this.center);
  }

  inHangar(p) {
    return this.alive && this.hull.inHangar(p);
  }

  // Höhe des Jägers auf dem Fahrwerk über dem Hallenboden (Weltkoordinate; Träger stehen aufrecht)
  groundY() {
    const g = this.group;
    return g.position.y + g.userData.hangarFloor * g.scale.y + GEAR_HEIGHT;
  }

  // Liegt p im Korridor oder in der Schneise vor der seitlichen Startbucht?
  nearDoor(p) {
    const d = this.group.userData.door;
    if (!d || !d.apron || !this.hull.near(p, 400)) return false;
    const l = this.hull.toLocal(p, _v1);
    const a = d.apron;
    return l.x > a.min.x && l.x < a.max.x && l.y > a.min.y && l.y < a.max.y && l.z > a.min.z && l.z < a.max.z;
  }

  // Dunst am Ausgang: schnelle eigene Jäger in der Bucht wirbeln Wolken auf
  exitDust(dt, game) {
    const d = this.group.userData.door;
    if (!d || !d.apron) return;
    const a = d.apron;
    for (let i = -1; i < game.wingmen.length; i++) {
      const s = i < 0 ? game.player : game.wingmen[i];
      if (!s.alive || s.speed < 25 || !this.hull.near(s.pos, 400)) continue;
      const l = this.hull.toLocal(s.pos, _v1);
      if (l.x < a.max.x - 90 || l.x > a.max.x - 10 || l.y < a.min.y || l.y > a.min.y + 22 || l.z < a.min.z || l.z > a.max.z) continue;
      if (Math.random() > dt * 9) continue;
      const p = s.pos.clone();
      p.y -= 2;
      const v = _v3.copy(s.vel).multiplyScalar(0.15);
      v.y += 2 + Math.random() * 4;
      game.dust.puff(p, v, 7, 2.4);
    }
  }

  updateForceField(dt, game) {
    if (!this.ff) return;
    const F = CONFIG.taxi;
    this.ffTime += dt;
    let want = false;
    if (this.alive && this.arrived) {
      for (let i = -1; i < game.wingmen.length; i++) {
        const s = i < 0 ? game.player : game.wingmen[i];
        if (!s.alive || s.mode === 'docked' || s.mode === 'launchWait') continue;
        if (s.speed > F.fieldTriggerSpeed && this.nearDoor(s.pos)) {
          want = true;
          break;
        }
      }
    }
    if (this.alive && this.arrived && game.dust) this.exitDust(dt, game);
    if (want) this.ffHold = F.fieldHold;
    else this.ffHold -= dt;
    const open = this.alive && this.ffHold > 0;
    if (open !== this.ffOpen) {
      this.ffOpen = open;
      if (this.alive && game.onForceField) game.onForceField(this, open);
    }
    // Ab- und Einschalten mit Flackern; ein zerstörter Träger hat kein Feld mehr
    const target = !this.alive ? 0 : open ? 0 : 1;
    const rate = open ? 1.8 : 0.9;
    this.ffLevel += Math.max(-rate * dt, Math.min(rate * dt, target - this.ffLevel));
    const flicker = this.ffLevel > 0.02 && this.ffLevel < 0.98 ? 0.85 : 0;
    this.ff.set(this.ffLevel, flicker, this.ffTime);
  }

  damage(n, game, at) {
    if (!this.alive) return;
    this.hp -= n;
    if (at && this.fires.length < 16 && Math.random() < 0.25) {
      const sp = fireProxy((25 + Math.random() * 30) / this.group.scale.x);
      sp.position.copy(this.group.worldToLocal(at.clone()));
      this.group.add(sp);
      this.fires.push(sp);
    }
    const frac = this.hp / this.maxHp;
    const level = frac <= 0.25 ? 3 : frac <= 0.5 ? 2 : frac <= 0.75 ? 1 : 0;
    if (level > this.warnLevel && this.hp > 0) {
      this.warnLevel = level;
      game.onCarrierDamaged(this, level);
    } else if (game.time - this.lastWarn > 20 && this.hp > 0) {
      this.lastWarn = game.time;
      game.onCarrierDamaged(this, 0);
    }
    if (this.hp <= 0) {
      this.hp = 0;
      this.alive = false;
      this.dying = 4;
      game.onCarrierDestroyed(this);
    }
  }

  update(dt, game) {
    for (const f of this.fires) f.material.opacity = 0.5 + Math.random() * 0.5;
    this.updateForceField(dt, game);
    if (this.dying > 0) {
      // Folgeexplosionen über den ganzen Rumpf
      this.dying -= dt;
      if (Math.random() < dt * 8) {
        const p = this.randomHullPoint(new THREE.Vector3());
        game.effects.explosion(p, 2 + Math.random() * 3);
        game.audio.explosion(1.5, p.distanceTo(game.camera.position) * 0.6);
      }
    }
  }

  // Zufälliger Punkt auf einem Kollisionsquader (Zielpunkt für Geschütze, Explosionen)
  randomHullPoint(out) {
    const cs = this.hull.colliders;
    const c = cs[Math.floor(Math.random() * cs.length)];
    out.set(c.min.x + Math.random() * (c.max.x - c.min.x), c.min.y + Math.random() * (c.max.y - c.min.y), c.min.z + Math.random() * (c.max.z - c.min.z));
    return out.applyMatrix4(this.group.matrixWorld);
  }

  // Wrack: Lichter aus, Rumpf abgedunkelt
  darken() {
    this.group.userData.baysDark = true;
    for (const f of this.group.userData.bayFields || []) f.visible = false;
    this.group.traverse((o) => {
      if (o.userData.lightSpec) o.userData.level = 0;
      if (o.isMesh && o.material) {
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (m.isMeshStandardMaterial) {
            m.color.multiplyScalar(0.35);
            m.emissiveIntensity = 0;
          } else if (m.isMeshBasicMaterial) m.color.multiplyScalar(0.2);
        }
      }
    });
  }
}

// Zufälliger Zielpunkt auf einem statischen Rumpf (Station)
export function hullAimPoint(hull, out) {
  const cs = hull.colliders;
  const c = cs[Math.floor(Math.random() * cs.length)];
  out.set((c.min.x + c.max.x) / 2, (c.min.y + c.max.y) / 2, (c.min.z + c.max.z) / 2);
  return out.applyMatrix4(hull.group.matrixWorld);
}

// ---------- Raumstation (muss verteidigt werden) ----------
export class Station {
  constructor(scene, group) {
    this.scene = scene;
    this.group = group;
    scene.add(group);
    group.updateMatrixWorld(true);
    this.hull = new StaticHull(group);
    this.center = this.hull.center;
    this.type = 'station';
    this.name = 'Raumstation Kranich';
    this.size = group.userData.radius * group.scale.x * 0.75;
    this.radius = this.size;
    this.hp = CONFIG.station.hp;
    this.maxHp = this.hp;
    this.alive = true;
    this.vel = new THREE.Vector3();
    this.rotors = group.userData.rotors || [];
    this.fires = [];
    this.lastWarn = -99;
  }

  get pos() {
    return this.center;
  }

  getWorldPos(out) {
    return out.copy(this.center);
  }

  damage(n, game, at) {
    if (!this.alive) return;
    this.hp -= n;
    // Brandherde an Trefferstellen
    if (at && this.fires.length < 14 && Math.random() < 0.04) {
      const sp = fireProxy(25 + Math.random() * 25);
      sp.position.copy(this.group.worldToLocal(at.clone()));
      this.group.add(sp);
      this.fires.push(sp);
    }
    if (game.time - this.lastWarn > 12) {
      this.lastWarn = game.time;
      game.hud.message('Die Station wird angegriffen! (' + Math.max(0, Math.round((100 * this.hp) / this.maxHp)) + ' %)', 2.5, 'alert');
      game.audio.alarm();
      if (game.onStationAttacked) game.onStationAttacked(this);
    }
    if (this.hp <= 0) {
      this.hp = 0;
      this.alive = false;
      game.onStationDestroyed(this);
    }
  }

  update(dt) {
    this.rotors.forEach((r, i) => {
      r.rotation.y += dt * (i % 2 ? -0.02 : 0.025);
    });
    for (const f of this.fires) f.material.opacity = 0.5 + Math.random() * 0.5;
  }
}
