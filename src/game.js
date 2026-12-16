// Spielsteuerung: Welt aufbauen, Spielschleife, Kollisionen, Kamera, Spielzustand.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CONFIG } from './config.js';
import { buildCockpit, glowSprite } from './models.js';
import { buildCarrier } from './models/carrier.js';
import { buildDestroyer } from './models/destroyer.js';
import { buildStation } from './models/station.js';
import { Particles, LaserPool, buildSpace, SpeedLines, ZoomBlurShader, SUN_POS } from './effects.js';
import { StaticHull, Player, EnemyFighter, Wingman, Station, Cruiser, Missile, Wreck, segmentSphere } from './entities.js';
import { PlanetView, atmoAltitude } from './planet.js';

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();

const ARENA_RADIUS = CONFIG.arenaRadius;

// Großes Schiff gleichmäßig skalieren (Lichtreichweiten mitziehen)
function scaleShip(g, s) {
  g.scale.setScalar(s);
  g.traverse((o) => {
    if (o.isPointLight) o.distance *= s;
  });
  g.updateMatrixWorld(true);
}

export class Game {
  constructor(canvas, settings, input, audio, hud) {
    this.settings = settings;
    this.input = input;
    this.audio = audio;
    this.hud = hud;
    this.state = 'menu';
    this.time = 0;
    this.cameraMode = 'chase';

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02030a);
    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.5, 30000);
    this.sky = buildSpace(this.scene);
    this.planet = new PlanetView(this.scene, SUN_POS);

    // Weiche Umgebungsreflexionen für metallische/lackierte Oberflächen
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.35;
    pmrem.dispose();

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.7, 0.45, 0.92);
    this.composer.addPass(this.bloom);
    // Boost: radiale Bewegungsunschärfe – die Sterne um einen herum verschwimmen
    this.zoomBlur = new ShaderPass(ZoomBlurShader);
    this.composer.addPass(this.zoomBlur);
    this.composer.addPass(new OutputPass());
    this.speedLines = new SpeedLines(this.scene);
    this.boostFx = 0;

    this.effects = new Particles(this.scene);
    this.playerLasers = new LaserPool(this.scene, 0x40e0ff, 160);
    this.wingLasers = new LaserPool(this.scene, 0x50d8ff, 200);
    this.enemyLasers = new LaserPool(this.scene, 0xff3020, 220);
    this.turretLasers = new LaserPool(this.scene, 0xff5a20, 120);
    for (const it of this.turretLasers.items) it.mesh.scale.set(2.2, 2.2, 1.6);

    this.player = new Player(this.scene);
    // Cockpit-Innenraum (nur in der Cockpit-Perspektive sichtbar)
    this.cockpit = buildCockpit();
    this.cockpit.visible = false;
    this.player.mesh.add(this.cockpit);
    this.cockpitLight = this.cockpit.userData.light;
    // Im Cockpit wird der Rumpf des eigenen Jägers innerhalb der Cockpitwanne ausgeschnitten (sonst ragt er hinein)
    this.renderer.localClippingEnabled = true;
    this.cockpitClip = [0, 1, 2, 3, 4, 5].map(() => new THREE.Plane());
    this.applyCockpitClip();
    this.player.mesh.add(this.cockpitLight);
    this.cockpitTimer = 0;
    this.carrierGroup = null;
    this.cruisers = [];
    this.fighters = [];
    this.wingmen = [];
    this.station = null;
    this.wrecks = [];
    this.missiles = [];
    this.enemyMissiles = [];
    this.flares = [];
    this.hulls = [];
    this.endReason = '';

    window.addEventListener('resize', () => this.onResize());
    this.buildWorld();
    this.player.mesh.visible = false;
  }

  onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
  }

  // ---------- Welt ----------
  clearWorld() {
    if (this.carrierGroup) this.scene.remove(this.carrierGroup);
    if (this.station) this.scene.remove(this.station.group);
    this.station = null;
    for (const c of this.cruisers) this.scene.remove(c.group);
    for (const f of this.fighters) f.dispose();
    for (const w of this.wingmen) w.dispose();
    this.wingmen = [];
    for (const m of this.missiles) m.dispose();
    for (const m of this.enemyMissiles) m.dispose();
    for (const w of this.wrecks) w.dispose();
    this.cruisers = [];
    this.fighters = [];
    this.missiles = [];
    this.enemyMissiles = [];
    this.flares = [];
    this.wrecks = [];
    this.hulls = [];
    this.playerLasers.clear();
    this.wingLasers.clear();
    this.enemyLasers.clear();
    this.turretLasers.clear();
  }

  buildWorld() {
    this.clearWorld();
    this.carrierGroup = buildCarrier();
    scaleShip(this.carrierGroup, CONFIG.scale.carrier);
    this.scene.add(this.carrierGroup);
    this.carrier = new StaticHull(this.carrierGroup);
    this.carrier.name = 'Träger Bastion';
    this.hulls.push(this.carrier);

    // Raumstation, die verteidigt werden muss (zwischen Träger und Feind)
    const sg = buildStation();
    sg.position.set(...CONFIG.station.position);
    this.station = new Station(this.scene, sg);
    this.hulls.push(this.station.hull);

    // Feindliche Zerstörer weiter draußen. Der Planet liegt unten (−Y). Gamma steht tief – nah an der Atmosphäre.
    const positions = [
      new THREE.Vector3(-2900, 450, -5200),
      new THREE.Vector3(2900, -150, -5600),
      new THREE.Vector3(300, -1500, -6900),
      new THREE.Vector3(-4200, 300, -1800),
      new THREE.Vector3(4500, 200, -2500),
    ];
    const n = Math.min(CONFIG.cruiser.count, positions.length);
    for (let i = 0; i < n; i++) {
      const g = buildDestroyer();
      const p = positions[i];
      g.position.copy(p);
      scaleShip(g, CONFIG.scale.cruiser);
      // Bug grob Richtung Station drehen (Bug = −Z lokal)
      const d = _v1.copy(this.station.center).sub(p).setY(0).normalize();
      g.rotation.y = Math.atan2(-d.x, -d.z) + (i % 2 ? 0.3 : -0.3);
      const c = new Cruiser(this.scene, g, i);
      this.cruisers.push(c);
      this.hulls.push(c.hull);
    }
  }

  // Startplätze im Hangar des Trägers (0 = Anführer, 1–4 = Flügelmänner)
  carrierSpawn(i) {
    const ud = this.carrierGroup.userData;
    const s = (ud.spawns && ud.spawns[i]) || ud.spawn;
    const pos = s.pos.clone().applyMatrix4(this.carrierGroup.matrixWorld);
    const dir = s.dir.clone().transformDirection(this.carrierGroup.matrixWorld);
    if (!ud.spawns) pos.x += (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 16;
    return { pos, dir };
  }

  // Eigene Jäger, die Gegner angreifen können (Spieler außerhalb des Hangars, gestartete Flügelmänner)
  friendlies() {
    // Einmal pro Spielschritt berechnen (wird von jedem Feindjäger und Turm abgefragt)
    if (this._friendliesTime === this.time && this._friendlies) return this._friendlies;
    const list = [];
    this._friendliesTime = this.time;
    this._friendlies = list;
    if (this.player.alive && !this.playerInOwnHangar) list.push(this.player);
    for (const w of this.wingmen) if (w.alive && w.mode !== 'docked' && w.mode !== 'launchWait') list.push(w);
    return list;
  }

  newGame() {
    this.buildWorld();
    this.player.lives = CONFIG.player.lives;
    this.player.score = 0;
    this.kills = { fighters: 0, turrets: 0, cruisers: 0, subsystems: 0, squad: 0 };
    this.endReason = '';
    // Staffel: 4 Flügelmänner im Hangar neben dem Anführer
    const launchDir = new THREE.Vector3(0, 0, -1).transformDirection(this.carrierGroup.matrixWorld);
    for (let i = 0; i < CONFIG.wingman.count; i++) {
      const w = new Wingman(this.scene, i);
      const s = this.carrierSpawn(i + 1);
      w.dock(s.pos, s.dir, launchDir);
      this.wingmen.push(w);
    }
    this.squadLaunched = false;
    this.respawnPlayer();
    this.state = 'playing';
    this.endTimer = 0;
    this.pendingEnd = null;
    this.time = 0;
    this.hud.message('Staffel Falke: Starte aus dem Hangar! Schub mit ' + this.hud.bindingHint('throttleUp') + ' – deine 4 Flügelmänner folgen dir.', 6);
    this.hud.message('Verteidige die Raumstation und vernichte die feindlichen Zerstörer (Reaktor im Hangar oder Brücke nach den Schildgeneratoren)!', 8);
  }

  respawnPlayer() {
    const { pos, dir } = this.carrierSpawn(0);
    this.player.spawnAt(pos, dir);
    this.player.mesh.updateMatrixWorld(true);
    this.playerInOwnHangar = true;
    this.enemyHangar = null;
    this.respawnTimer = 0;
    this.snapCamera();
  }

  // ---------- Waffen ----------
  firePlayerLaser() {
    const p = this.player;
    const L = CONFIG.laser;
    if (p.laserCd > 0) return;
    if (this.enemyHangar) {
      this.audio.denied();
      this.hud.message('Im feindlichen Hangar: nur Raketen einsetzbar!', 1.5, 'warn', 'onlyMissiles');
      p.laserCd = 0.4;
      return;
    }
    if (p.overheated) {
      this.audio.denied();
      p.laserCd = 0.3;
      return;
    }
    p.laserCd = 1 / L.fireRate;
    p.heat += L.heatPerShot;
    if (p.heat >= 100) {
      p.heat = 100;
      p.overheated = true;
      this.hud.message('Laser überhitzt!', 1.5, 'warn', 'overheat');
    }
    const muzzle = p.muzzleWorld(p.muzzleIdx, _v1);
    p.muzzleIdx = (p.muzzleIdx + 1) % p.mesh.userData.muzzles.length;
    // Konvergenzpunkt: Ziel-Vorhaltepunkt, falls nah am Fadenkreuz, sonst 350 Einheiten voraus
    const fwd = p.forward(_v2);
    let aim = _v3.copy(p.pos).addScaledVector(fwd, 350);
    const lead = this.leadPoint(p.target);
    if (lead) {
      const toLead = lead.clone().sub(p.pos);
      const dist = toLead.length();
      if (dist < 900 && toLead.normalize().dot(fwd) > 0.985) aim = lead;
    }
    const dir = aim.clone().sub(muzzle).normalize();
    // Waffenenergie erhöht den Schaden
    this.playerLasers.fire(muzzle, dir, L.speed, L.life, L.damage * p.weaponMul, 'player', p.vel);
    this.audio.laser(false);
  }

  firePlayerMissile() {
    const p = this.player;
    if (p.missileCd > 0) return;
    if (p.missiles <= 0) {
      this.audio.denied();
      this.hud.message('Keine Raketen mehr – fliege zum Hangar des Trägers zum Aufmunitionieren!', 3, 'warn', 'noMissiles');
      p.missileCd = 0.5;
      return;
    }
    p.missileCd = CONFIG.missile.cooldown;
    p.missiles--;
    let target = null;
    if (this.enemyHangar && this.enemyHangar.reactor.alive) target = this.enemyHangar.reactor;
    else if (p.target && p.target.alive && this.isLockable(p.target)) target = p.target;
    const start = p.mesh.userData.missileMuzzle.clone().applyMatrix4(p.mesh.matrixWorld);
    const m = new Missile(this.scene, start, p.forward(_v1), target, p.speed + 40);
    this.missiles.push(m);
    this.audio.missile();
    if (p.missiles === 0) this.hud.message('Letzte Rakete abgefeuert!', 2, 'warn');
  }

  // Feindlicher Jäger feuert eine Lenkrakete auf den Spieler (false, wenn schon genug unterwegs)
  fireEnemyMissile(f) {
    const M = CONFIG.enemyMissile;
    const p = this.player;
    if (!p.alive || this.playerInOwnHangar) return false;
    if (this.enemyMissiles.filter((m) => m.alive).length >= M.maxActive) return false;
    const start = f.mesh.userData.missileMuzzle ? f.mesh.userData.missileMuzzle.clone().applyMatrix4(f.mesh.matrixWorld) : f.pos.clone();
    const m = new Missile(this.scene, start, f.fwd, p, f.speed + 30, M, 0xff5040);
    m.shooter = f;
    this.enemyMissiles.push(m);
    this.audio.missile();
    this.hud.message('RAKETE IM ANFLUG! Täuschkörper mit ' + this.hud.bindingHint('countermeasure') + '!', 2.5, 'alert', 'incoming');
    return true;
  }

  // Täuschkörper: lenkt alle anfliegenden Raketen ab und bricht feindliche Zielerfassungen
  fireCountermeasure() {
    const p = this.player;
    if (p.cmCd > 0) return;
    if (p.countermeasures <= 0) {
      this.audio.denied();
      this.hud.message('Keine Täuschkörper mehr – Hangar des Trägers füllt auf', 2, 'warn', 'cm');
      p.cmCd = 0.5;
      return;
    }
    p.countermeasures--;
    p.cmCd = CONFIG.countermeasure.cooldown;
    // Leuchtkörper: treibt langsam hinter dem Jäger zurück und zieht die Raketen auf sich
    const flare = {
      alive: true,
      pos: p.forward(new THREE.Vector3()).multiplyScalar(-10).add(p.pos),
      vel: p.vel.clone().multiplyScalar(0.25),
      life: CONFIG.countermeasure.flareLife,
      getWorldPos(out) {
        return out.copy(this.pos);
      },
    };
    this.flares.push(flare);
    let broken = 0;
    for (const m of this.enemyMissiles) {
      if (m.alive && m.target === p) {
        m.target = flare;
        m.decoyed = true;
        broken++;
      }
    }
    for (const f of this.fighters) f.lock = 0;
    p.jamUntil = this.time + CONFIG.countermeasure.jamTime;
    const back = flare.pos;
    for (let i = 0; i < 4; i++) {
      _v2.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(10).add(back);
      this.effects.flash(_v2.clone(), 6);
      this.effects.sparks(_v2.clone(), 0xffe0a0, 14);
    }
    this.audio.beep(1500, 0.12, 0.25, 'square');
    this.hud.message(broken ? 'Täuschkörper – ' + broken + (broken > 1 ? ' Raketen' : ' Rakete') + ' abgelenkt!' : 'Täuschkörper ausgestoßen (' + p.countermeasures + ' übrig)', 2, 'good', 'cm');
  }

  // Energieverteilung umschalten
  powerControls(input) {
    const p = this.player;
    // Schild bündeln: 5 vorn, 6 hinten, erneutes Drücken = ausgeglichen
    for (const [action, mode, text] of [
      ['shieldFront', 'front', 'Schild nach VORN gebündelt – Angriff'],
      ['shieldRear', 'rear', 'Schild nach HINTEN gebündelt – gegen Verfolger'],
    ]) {
      if (input.pressed(action)) {
        const next = p.shieldFocus === mode ? 'even' : mode;
        p.setShieldFocus(next);
        this.hud.message(next === mode ? text : 'Schild: AUSGEGLICHEN', 1.8, 'good', 'shieldFocus');
        this.audio.beep(next === 'even' ? 520 : 780, 0.08, 0.2, 'triangle');
      }
    }
    const modes = [
      ['powerEngines', 'engines', 'Energie: ANTRIEB – mehr Tempo und Boost'],
      ['powerWeapons', 'weapons', 'Energie: WAFFEN – mehr Laserschaden, schnellere Kühlung'],
      ['powerShields', 'shields', 'Energie: SCHILDE – stärkere Schilde, schnelleres Aufladen'],
      ['powerBalance', 'balance', 'Energie: AUSGEGLICHEN'],
    ];
    for (const [action, mode, text] of modes) {
      if (input.pressed(action)) {
        // Erneutes Drücken des aktiven Systems schaltet zurück auf ausgeglichen
        const next = p.powerMode === mode && mode !== 'balance' ? 'balance' : mode;
        p.setPower(next);
        this.hud.message(next === mode ? text : 'Energie: AUSGEGLICHEN', 1.8, 'good', 'power');
        this.audio.beep(next === 'balance' ? 660 : 880, 0.08, 0.2, 'triangle');
      }
    }
  }

  isLockable(t) {
    const p = this.player;
    const tp = t.getWorldPos(_v1);
    const to = _v2.subVectors(tp, p.pos);
    const d = to.length();
    if (d > 2500) return false;
    return to.normalize().dot(p.forward(_v3)) > 0.5;
  }

  fireEnemyLaser(pos, dir, dmg) {
    this.enemyLasers.fire(pos, dir, 420, 1.6, dmg, 'enemy');
    this.audio.laser(true, pos.distanceTo(this.camera.position));
  }

  fireTurretLaser(pos, dir, dmg) {
    this.turretLasers.fire(pos, dir, 420, 2.0, dmg, 'turret');
    this.audio.laser(true, pos.distanceTo(this.camera.position) * 0.8);
  }

  leadPoint(target) {
    if (!target || !target.alive) return null;
    const tp = target.getWorldPos(new THREE.Vector3());
    if (target.vel) {
      const dist = tp.distanceTo(this.player.pos);
      tp.addScaledVector(target.vel, dist / CONFIG.laser.speed);
    }
    return tp;
  }

  explodeMissile(m, hitPos) {
    const p = hitPos || m.mesh.position;
    this.effects.explosion(p.clone(), 1.2);
    this.audio.explosion(1, p.distanceTo(this.camera.position));
    m.alive = false;
  }

  // ---------- Ziele ----------
  allTargets() {
    const list = [];
    for (const f of this.fighters) if (f.alive) list.push(f);
    for (const c of this.cruisers) {
      if (!c.alive || c.dying) continue;
      list.push(c);
      for (const s of c.subsystems) if (s.alive) list.push(s);
      for (const t of c.turrets) if (t.alive) list.push(t);
    }
    return list;
  }

  cycleTarget() {
    const p = this.player;
    const fwd = p.forward(new THREE.Vector3());
    const cands = this.allTargets()
      .map((t) => {
        const to = t.getWorldPos(new THREE.Vector3()).sub(p.pos);
        const d = to.length();
        const dot = to.normalize().dot(fwd);
        // Jäger bevorzugen, dann Winkel und Entfernung
        const score = (1 - dot) * 3 + d / 1500 + (t.type === 'fighter' ? 0 : t.type === 'subsystem' ? 0.3 : t.type === 'turret' ? 0.5 : 0.8);
        return { t, score };
      })
      .sort((a, b) => a.score - b.score);
    if (!cands.length) {
      p.target = null;
      return;
    }
    const idx = cands.findIndex((c) => c.t === p.target);
    p.target = cands[(idx + 1) % Math.min(cands.length, 8)].t;
    this.audio.lock();
  }

  autoTarget() {
    const p = this.player;
    if (p.target && p.target.alive && !(p.target.dying)) return;
    p.target = null;
    const fwd = p.forward(new THREE.Vector3());
    let best = null;
    let bestScore = Infinity;
    for (const f of this.fighters) {
      if (!f.alive) continue;
      const to = f.pos.clone().sub(p.pos);
      const d = to.length();
      const dot = to.normalize().dot(fwd);
      if (dot < 0.8 || d > 1200) continue;
      const s = (1 - dot) * 5 + d / 1200;
      if (s < bestScore) {
        bestScore = s;
        best = f;
      }
    }
    p.target = best;
  }

  // ---------- Spawns & Ereignisse ----------
  spawnFighter(cruiser) {
    const f = new EnemyFighter(this.scene, cruiser, this);
    this.fighters.push(f);
    cruiser.fighters.add(f);
  }

  onFighterDestroyed(f) {
    // Manövrierunfähig: ein Teil der Jäger zerbricht nicht sofort, sondern trudelt brennend weiter –
    // nahe am Planeten stürzen die Wracks in die Atmosphäre
    const nearPlanet = atmoAltitude(f.pos) < CONFIG.planet.fallZone + 400;
    if (Math.random() < (nearPlanet ? 0.8 : 0.45)) {
      f.wrecked = true;
      this.wrecks.push(new Wreck(this.scene, f.mesh, f.vel));
      this.effects.explosion(f.pos.clone(), 0.6);
    } else {
      this.effects.explosion(f.pos.clone(), 1.4);
    }
    this.audio.explosion(1.2, f.pos.distanceTo(this.camera.position));
    if (f.killedByWing) {
      this.kills.squad++;
      return;
    }
    this.player.score += CONFIG.enemyFighter.score;
    this.kills.fighters++;
    this.hud.message('Jäger zerstört +' + CONFIG.enemyFighter.score, 1.2, 'good');
  }

  onWingmanDestroyed(w) {
    if (Math.random() < 0.5) {
      w.wrecked = true;
      this.wrecks.push(new Wreck(this.scene, w.mesh, w.vel));
      this.effects.explosion(w.pos.clone(), 0.7, 'blue');
    } else this.effects.explosion(w.pos.clone(), 1.4, 'blue');
    this.audio.explosion(1.2, w.pos.distanceTo(this.camera.position));
    const left = this.wingmen.filter((x) => x.alive).length;
    this.hud.message(w.name + ' abgeschossen! Staffel: ' + left + ' Flügelmänner übrig', 3, 'alert');
  }

  onSubsystemDestroyed(s) {
    const c = s.cruiser;
    const C = CONFIG.cruiser;
    this.kills.subsystems++;
    this.effects.explosion(s.worldPos.clone(), s.kind === 'bridge' ? 6 : 3.5);
    this.audio.explosion(2.5, s.worldPos.distanceTo(this.camera.position));
    if (this.player.target === s) this.player.target = null;
    if (s.kind === 'shield') {
      if (s.object) s.object.visible = false;
      this.player.score += C.shieldGenScore;
      if (c.shieldGens.every((g) => !g.alive)) this.hud.message('Schild der Brücke von ' + c.name + ' ausgefallen – die Brücke ist jetzt angreifbar!', 3.5, 'good');
      else this.hud.message('Schildgenerator zerstört +' + C.shieldGenScore + ' – noch einer!', 2.5, 'good');
    } else if (s.kind === 'hangar') {
      c.hangarDestroyed = true;
      this.player.score += C.hangarScore;
      this.hud.message('Hangar von ' + c.name + ' zerstört +' + C.hangarScore + ' – dort starten keine Jäger mehr!', 3.5, 'good');
      this.addFires(c, s, 5);
    } else if (s.kind === 'bridge') {
      this.addFires(c, s, 6);
      c.startDying(this, 'bridge');
    }
  }

  // Brandherde an einem zerstörten Teilsystem
  addFires(c, s, n) {
    const inv = new THREE.Matrix4().copy(c.group.matrixWorld).invert();
    for (let i = 0; i < n; i++) {
      const sp = glowSprite(0xff7a2a, (20 + Math.random() * 30) / c.group.scale.x);
      const p = s.worldPos.clone().add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(s.radius * 1.2));
      sp.position.copy(p.applyMatrix4(inv));
      c.group.add(sp);
    }
  }

  onStationDestroyed(st) {
    for (let i = 0; i < 8; i++) {
      const p = st.center.clone().add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(st.size * 1.4));
      this.effects.explosion(p, 6);
    }
    this.effects.explosion(st.center.clone(), 12);
    this.audio.explosion(5, st.center.distanceTo(this.camera.position) * 0.5);
    this.hud.message('DIE RAUMSTATION IST ZERSTÖRT!', 5, 'alert');
    st.group.traverse((o) => {
      if (o.isMesh && o.material && o.material.isMeshStandardMaterial) {
        o.material.color.multiplyScalar(0.35);
        o.material.emissiveIntensity = 0;
      }
    });
    if (!this.pendingEnd) {
      this.endReason = 'station';
      this.endTimer = 5;
      this.pendingEnd = 'gameover';
    }
  }

  onTurretDestroyed(t) {
    this.effects.explosion(t.worldPos.clone(), 1.6);
    this.audio.explosion(1.3, t.worldPos.distanceTo(this.camera.position));
    this.player.score += CONFIG.cruiser.turretScore;
    this.kills.turrets++;
    this.hud.message('Geschützturm zerstört +' + CONFIG.cruiser.turretScore, 1.2, 'good');
  }

  onCruiserDying(c, cause) {
    if (cause === 'reactor') {
      this.hud.message('REAKTOR ZERSTÖRT! ' + c.name + ' explodiert – raus aus dem Hangar!', 3.5, 'alert');
    } else if (cause === 'bridge') {
      this.hud.message('BRÜCKE ZERSTÖRT! ' + c.name + ' ist führungslos und bricht auseinander!', 3.5, 'good');
    } else {
      this.hud.message(c.name + ' bricht auseinander!', 3, 'alert');
    }
    this.effects.explosion(c.reactor.worldPos.clone(), 4);
    this.audio.explosion(3, c.reactor.worldPos.distanceTo(this.camera.position));
    c.reactor.data.group.visible = false;
  }

  onCruiserDestroyed(c) {
    c.alive = false;
    c.dying = false;
    for (let i = 0; i < 6; i++) {
      const p = c.randomHullPoint(new THREE.Vector3());
      this.effects.explosion(p, 5);
    }
    this.effects.explosion(c.reactor.worldPos.clone(), 10);
    this.audio.explosion(5, c.center.distanceTo(this.camera.position) * 0.5);
    // Der Rumpf bleibt als manövrierunfähiges Wrack zurück (Kollision bleibt aktiv)
    c.becomeWreck(this);
    this.player.score += CONFIG.cruiser.score;
    this.kills.cruisers++;
    this.hud.message(c.name + ' vernichtet! +' + CONFIG.cruiser.score, 3, 'good');
    // Spieler im Hangar des Zerstörers? → mit in die Luft gejagt
    if (this.player.alive && c.hull.inHangar(this.player.pos)) this.killPlayer('Mit dem Zerstörer explodiert');
    if (this.enemyHangar === c) this.enemyHangar = null;
    if (this.player.target === c || (this.player.target && this.player.target.cruiser === c)) this.player.target = null;
    if (this.cruisers.every((x) => !x.alive) && this.pendingEnd !== 'gameover') {
      this.endTimer = 7;
      this.pendingEnd = 'victory';
    }
  }

  // Wrack eines Zerstörers verschwindet: in der Atmosphäre verglüht oder im All auseinandergebrochen
  onWreckGone(c, how) {
    if (how === 'breakup') {
      for (let i = 0; i < 6; i++) this.effects.explosion(c.randomHullPoint(new THREE.Vector3()), 5);
      this.audio.explosion(4, c.center.distanceTo(this.camera.position) * 0.5);
    } else {
      this.hud.message('Wrack von ' + c.name + ' ist in der Atmosphäre verglüht', 3);
    }
    c.wreck = false;
    this.scene.remove(c.group);
    this.hulls = this.hulls.filter((h) => h !== c.hull);
  }

  // from: Weltposition, aus der der Treffer kommt (für die Schildhälfte vorn/hinten); ohne Angabe trifft er beide
  damagePlayer(n, from = null) {
    const p = this.player;
    if (!p.alive || this.playerInOwnHangar) return;
    p.lastDamage = this.time;
    this.hud.flashDamage();
    const rest = p.absorbShield(n, from);
    this.audio.hit(rest < n);
    p.hull -= rest;
    if (p.hull < 30) this.audio.alarm();
    if (p.hull <= 0) this.killPlayer('Abgeschossen');
  }

  killPlayer(reason) {
    const p = this.player;
    if (!p.alive) return;
    p.alive = false;
    p.hull = 0;
    p.mesh.visible = false;
    this.effects.explosion(p.pos.clone(), 2.5, 'blue');
    this.audio.explosion(2.5, 0);
    p.lives--;
    this.hud.message(reason + '!', 3, 'alert');
    if (p.lives > 0) {
      this.respawnTimer = 3.5;
      this.hud.message('Neuer Jäger startet aus dem Hangar… (' + p.lives + ' übrig)', 3.5);
    } else {
      this.endTimer = 3;
      // Ein bereits feststehendes Ende (Station verloren) nicht überschreiben
      if (!this.pendingEnd) {
        this.pendingEnd = 'gameover';
        this.endReason = 'lives';
      }
    }
  }

  // ---------- Spielschleife ----------
  update(dt) {
    this.input.update();
    if (this.state === 'playing') {
      if (this.input.pressed('pause')) {
        this.hud.showPause();
        return;
      }
      this.time += dt;
      this.updatePlaying(dt);
    } else if (this.state === 'menu') {
      this.time += dt;
      this.updateMenuCamera(dt);
      this.effects.update(dt);
    } else if (this.state === 'paused') {
      if (this.input.pressed('pause') && !this.hud.adminOpen()) this.hud.resume();
    }
    this.render();
  }

  updatePlaying(dt) {
    const p = this.player;
    const input = this.input;

    if (input.pressed('camera')) this.setCameraMode(this.cameraMode === 'chase' ? 'cockpit' : 'chase');

    if (p.alive) {
      p.inHangar = this.playerInOwnHangar;
      p.updateFlight(dt, input, this.settings);
      // Kollision mit Rümpfen
      for (const h of this.hulls) {
        const n = h.pushOut(p.pos, p.radius);
        if (n) {
          const impact = -p.vel.dot(n);
          if (impact > 25 && !this.playerInOwnHangar) {
            this.damagePlayer(impact * 0.35);
            this.effects.sparks(p.pos.clone(), 0xffd080, 20);
          } else if (impact > 25) {
            this.effects.sparks(p.pos.clone(), 0xffd080, 8);
          }
          if (impact > 5) p.speed *= 0.5;
        }
      }
      // Spielfeldgrenze
      const r = p.pos.length();
      if (r > ARENA_RADIUS) {
        this.hud.message('Einsatzgebiet verlassen – kehre um!', 1.5, 'warn', 'arena');
        if (r > ARENA_RADIUS + 300) p.pos.setLength(ARENA_RADIUS + 300);
      }
      // Planetennähe: Warnung, in der Atmosphäre Hitzeschaden
      this.updateAtmosphere(dt);
      p.mesh.updateMatrixWorld();

      // Hangar-Status
      const wasInOwn = this.playerInOwnHangar;
      this.playerInOwnHangar = this.carrier.inHangar(p.pos);
      if (this.playerInOwnHangar) this.serviceInHangar(dt, !wasInOwn);
      const prevEnemy = this.enemyHangar;
      this.enemyHangar = null;
      for (const c of this.cruisers) {
        if (c.alive && c.hull.inHangar(p.pos)) this.enemyHangar = c;
      }
      if (this.enemyHangar && this.enemyHangar !== prevEnemy) {
        this.hud.message('Feindlicher Hangar! Nur Raketen – ziele auf den Reaktorkern!', 3, 'alert');
        if (this.enemyHangar.reactor.alive) p.target = this.enemyHangar.reactor;
      }
      if (!this.enemyHangar && p.target && p.target.type === 'reactor') p.target = null;

      // Waffen
      p.laserCd -= dt;
      p.missileCd -= dt;
      p.cmCd -= dt;
      this.powerControls(input);
      // Waffenenergie beschleunigt die Kühlung
      p.heat = Math.max(0, p.heat - CONFIG.laser.coolRate * p.powerFactor(1) * dt * (input.value('fireLaser') > 0.3 ? 0.35 : 1));
      if (p.overheated && p.heat <= CONFIG.laser.overheatResume) p.overheated = false;
      if (p.alive && input.value('fireLaser') > 0.3) this.firePlayerLaser();
      if (p.alive && input.pressed('fireMissile')) this.firePlayerMissile();
      if (p.alive && input.pressed('countermeasure')) this.fireCountermeasure();
      if (input.pressed('nextTarget')) this.cycleTarget();
      this.autoTarget();
      this.squadCommands(input);

      // Schild-Regeneration und Ausrichtung vorn/hinten
      p.updateShields(dt);
      if (this.time - p.lastDamage > CONFIG.player.shieldRegenDelay) {
        p.shield = Math.min(p.maxShield, p.shield + CONFIG.player.shieldRegenRate * p.powerFactor(2) * dt);
      }
      if (p.shield > p.maxShield) p.shield = p.maxShield;
      this.audio.setEngine(true, p.speed / CONFIG.player.boostSpeed, p.boosting);
    } else {
      this.audio.setEngine(false, 0, false);
      if (this.respawnTimer > 0) {
        this.respawnTimer -= dt;
        if (this.respawnTimer <= 0) {
          this.respawnPlayer();
          this.hud.message('Bereit zum Start!', 2, 'good');
        }
      }
    }

    // Staffel startet, sobald der Anführer den Hangar verlässt
    if (!this.squadLaunched && p.alive && !this.playerInOwnHangar) {
      this.squadLaunched = true;
      this.wingmen.forEach((w, i) => w.launch(0.6 + i * 0.55));
      this.hud.message('Falke 2 bis 5: Starten – wir folgen dir, Anführer!', 3, 'good');
    }
    for (const w of this.wingmen) if (w.alive) w.update(dt, this);
    if (this.station) this.station.update(dt);

    // Gegner
    for (const c of this.cruisers) c.update(dt, this, this.time);
    p.lockWarn = 0;
    for (const f of this.fighters) if (f.alive) f.update(dt, this);
    for (const m of this.missiles) if (m.alive) m.update(dt, this);
    for (const fl of this.flares) {
      fl.life -= dt;
      fl.pos.addScaledVector(fl.vel, dt);
      if (fl.life <= 0) fl.alive = false;
      else if (Math.random() < 0.7) this.effects.trail(fl.pos, 0xffe0a0, 0.5);
    }
    this.flares = this.flares.filter((fl) => fl.alive);
    for (const m of this.enemyMissiles) if (m.alive) m.update(dt, this);
    for (const w of this.wrecks) if (w.alive) w.update(dt, this);

    this.playerLasers.update(dt);
    this.wingLasers.update(dt);
    this.enemyLasers.update(dt);
    this.turretLasers.update(dt);
    this.collisions();

    // Aufräumen
    this.fighters = this.fighters.filter((f) => {
      if (f.alive) return true;
      f.dispose();
      f.cruiser.fighters.delete(f);
      return false;
    });
    this.wingmen = this.wingmen.filter((w) => {
      if (w.alive) return true;
      w.dispose();
      return false;
    });
    this.missiles = this.missiles.filter((m) => {
      if (m.alive) return true;
      m.dispose();
      return false;
    });
    this.enemyMissiles = this.enemyMissiles.filter((m) => {
      if (m.alive) return true;
      m.dispose();
      return false;
    });
    this.wrecks = this.wrecks.filter((w) => {
      if (w.alive) return true;
      w.dispose();
      return false;
    });

    this.effects.update(dt);
    this.updateCamera(dt);

    if (this.endTimer > 0) {
      this.endTimer -= dt;
      if (this.endTimer <= 0) {
        this.state = this.pendingEnd;
        this.audio.setEngine(false, 0, false);
        this.hud.showEnd(this.pendingEnd === 'victory', this);
      }
    }
    this.hud.update(this, dt);
  }

  // Befehle an die Staffel
  squadCommands(input) {
    const p = this.player;
    const squad = this.wingmen.filter((w) => w.alive);
    const give = (order, target, text) => {
      for (const w of squad) {
        w.order = order;
        w.orderTarget = target;
        w.retarget = 0;
        if (order !== 'attack') w.target = null;
      }
      this.hud.message(text, 2.5, 'good', 'squadCmd');
      this.audio.lock();
    };
    if (!squad.length) {
      if (input.pressed('cmdAttack') || input.pressed('cmdCover') || input.pressed('cmdDefend')) this.hud.message('Keine Flügelmänner mehr', 2, 'warn', 'squadCmd');
      return;
    }
    if (input.pressed('cmdAttack')) {
      if (p.target && p.target.alive) give('attack', p.target, 'Staffel: Greift mein Ziel an – ' + p.target.name + '!');
      else give('free', null, 'Staffel: Freie Jagd – greift jeden Gegner an!');
    }
    if (input.pressed('cmdCover')) give('cover', null, 'Staffel: Formation – gebt mir Deckung!');
    if (input.pressed('cmdDefend')) give('defend', null, 'Staffel: Verteidigt die Station!');
  }

  updateAtmosphere(dt) {
    const p = this.player;
    const PL = CONFIG.planet;
    const aa = atmoAltitude(p.pos);
    p.atmoAlt = aa;
    if (aa < 0) {
      this.hud.message('ATMOSPHÄRE! Hülle überhitzt – steig auf!', 1.2, 'alert', 'atmo');
      const heat = PL.heatDamage * (1 + Math.min(3, -aa / 500)) * dt;
      p.lastDamage = this.time;
      if (p.shield > 0) p.shield = Math.max(0, p.shield - heat * 2);
      else p.hull -= heat;
      if (Math.random() < 0.8) this.effects.trail(p.pos, 0xff7a30, 0.6);
      if (Math.random() < dt * 3) this.audio.hit(p.shield > 0);
      if (p.hull < 30) this.audio.alarm();
      if (p.hull <= 0) this.killPlayer('In der Atmosphäre verglüht');
    } else if (aa < PL.fallZone) {
      this.hud.message('Planetennähe – Atmosphäre ' + Math.round(aa) + ' m unter dir', 1.2, 'warn', 'atmo');
    }
  }

  serviceInHangar(dt, entered) {
    const p = this.player;
    if (p.missiles < CONFIG.missile.max) {
      p.missiles = CONFIG.missile.max;
      this.audio.refill();
      this.hud.message('Hangar: Raketen aufmunitioniert (' + CONFIG.missile.max + '/' + CONFIG.missile.max + ')', 2.5, 'good');
    } else if (entered && this.time > 3) {
      this.hud.message('Im Hangar des Trägers – Schiff wird gewartet', 2);
    }
    p.shield = p.maxShield;
    if (p.countermeasures < CONFIG.countermeasure.max) p.countermeasures = CONFIG.countermeasure.max;
    p.hull = Math.min(CONFIG.player.hullMax, p.hull + 30 * dt);
    p.heat = Math.max(0, p.heat - 60 * dt);
  }

  // Treffer eines eigenen Lasers (Spieler oder Flügelmann). Gibt true zurück, wenn der Bolzen verbraucht ist.
  friendlyLaserHit(l, fromPlayer) {
    const a = l.prev;
    const b = l.mesh.position;
    for (const f of this.fighters) {
      if (f.alive && segmentSphere(a, b, f.pos, f.radius + 0.5)) {
        if (!fromPlayer && f.hp <= l.damage) f.killedByWing = true;
        f.damage(l.damage, this);
        this.effects.sparks(b.clone(), 0x80e8ff, 8);
        this.audio.impact(b.distanceTo(this.camera.position));
        return true;
      }
    }
    for (const c of this.cruisers) {
      if (!c.alive || !c.hull.near(b, 40)) continue;
      for (const t of c.turrets) {
        if (t.alive && segmentSphere(a, b, t.worldPos, t.radius)) {
          t.damage(l.damage, this);
          this.effects.sparks(b.clone(), 0x80e8ff, 8);
          return true;
        }
      }
      for (const s of c.subsystems) {
        if (s.alive && segmentSphere(a, b, s.worldPos, s.radius)) {
          s.damage(l.damage, this, fromPlayer);
          this.effects.sparks(b.clone(), s.shielded ? 0x60b0ff : 0xffaa60, s.shielded ? 6 : 10);
          return true;
        }
      }
      if (c.reactor.alive && segmentSphere(a, b, c.reactor.worldPos, c.reactor.radius)) {
        this.effects.sparks(b.clone(), 0xffffff, 6);
        if (fromPlayer) this.hud.message('Reaktor ist abgeschirmt – nur Raketen wirken!', 2, 'warn', 'reactorShield');
        return true;
      }
      if (c.hull.pointInside(b)) {
        c.damage(fromPlayer ? 2 : 1, this);
        this.effects.sparks(b.clone(), 0xffaa60, 5);
        return true;
      }
    }
    for (const h of this.hulls) {
      if (h.pointInside(b)) {
        this.effects.sparks(b.clone(), 0x80c0ff, 4);
        return true;
      }
    }
    return false;
  }

  collisions() {
    const p = this.player;
    // Laser des Spielers und der Flügelmänner
    for (const l of this.playerLasers.items) if (l.active && this.friendlyLaserHit(l, true)) this.playerLasers.kill(l);
    for (const l of this.wingLasers.items) if (l.active && this.friendlyLaserHit(l, false)) this.wingLasers.kill(l);

    // Feindliche Laser: Spieler, Flügelmänner, Station, Rümpfe
    for (const pool of [this.enemyLasers, this.turretLasers]) {
      for (const l of pool.items) {
        if (!l.active) continue;
        const b = l.mesh.position;
        if (p.alive && segmentSphere(l.prev, b, p.pos, p.radius + 0.8)) {
          this.damagePlayer(l.damage, l.prev);
          this.effects.sparks(b.clone(), p.shield > 0 ? 0x60b0ff : 0xffa040, 10);
          pool.kill(l);
          continue;
        }
        let hit = false;
        for (const w of this.wingmen) {
          if (w.alive && w.mode !== 'docked' && segmentSphere(l.prev, b, w.pos, w.radius + 0.8)) {
            w.damage(l.damage, this);
            this.effects.sparks(b.clone(), w.shield > 0 ? 0x60b0ff : 0xffa040, 8);
            hit = true;
            break;
          }
        }
        if (!hit && this.station && this.station.alive && this.station.hull.pointInside(b)) {
          this.station.damage(l.damage * CONFIG.station.laserMul, this, b);
          this.effects.sparks(b.clone(), 0xff8040, 6);
          hit = true;
        }
        if (!hit) {
          for (const h of this.hulls) {
            if (h.pointInside(b)) {
              this.effects.sparks(b.clone(), 0xff6040, 3);
              hit = true;
              break;
            }
          }
        }
        if (hit) pool.kill(l);
      }
    }

    // Raketen
    for (const m of this.missiles) {
      if (!m.alive) continue;
      const a = m.prev;
      const b = m.mesh.position;
      // Reaktoren
      for (const c of this.cruisers) {
        if (!c.alive || !c.reactor.alive) continue;
        if (segmentSphere(a, b, c.reactor.worldPos, c.reactor.radius + 1)) {
          c.reactor.damage(CONFIG.missile.damage * (5 / 6), this);
          if (c.reactor.alive) this.hud.message('Reaktor getroffen! Noch ein Treffer!', 2, 'good');
          this.explodeMissile(m, b);
          break;
        }
      }
      if (!m.alive) continue;
      for (const t of this.allTargets()) {
        if (t.type === 'cruiser') continue;
        const tp = t.getWorldPos(_v1);
        if (segmentSphere(a, b, tp, t.radius + 1.5)) {
          t.damage(CONFIG.missile.damage, this);
          this.explodeMissile(m, b);
          break;
        }
      }
      if (!m.alive) continue;
      for (const c of this.cruisers) {
        if (c.alive && c.hull.pointInside(b)) {
          c.damage(CONFIG.missile.damage * 0.8, this);
          this.explodeMissile(m, b);
          break;
        }
      }
      if (m.alive && this.hulls.some((h) => h.pointInside(b))) this.explodeMissile(m, b);
    }

    // Feindliche Lenkraketen
    for (const m of this.enemyMissiles) {
      if (!m.alive) continue;
      // Im eigenen Hangar oder abgeschossen: Rakete verliert das Ziel
      if (m.target === p && (!p.alive || this.playerInOwnHangar)) {
        // Ziel verloren: Rakete fliegt aus und kann den Spieler nicht mehr treffen (auch nicht nach dem Respawn)
        m.target = null;
        m.decoyed = true;
      }
      const a = m.prev;
      const b = m.mesh.position;
      // Abgelenkte Rakete zündet am Leuchtkörper
      if (m.decoyed) {
        if (m.target && m.target.alive && segmentSphere(a, b, m.target.pos, 8)) this.explodeMissile(m, b);
        else if (m.target && !m.target.alive) m.target = null;
        if (!m.alive) continue;
      } else if (p.alive && !this.playerInOwnHangar && segmentSphere(a, b, p.pos, p.radius + 3)) {
        this.explodeMissile(m, b);
        this.damagePlayer(CONFIG.enemyMissile.damage, a);
        this.hud.message('Raketentreffer!', 1.5, 'alert', 'incoming');
        continue;
      }
      if (this.hulls.some((h) => h.pointInside(b))) this.explodeMissile(m, b);
    }

    // Spieler rammt Jäger
    if (p.alive) {
      for (const f of this.fighters) {
        if (f.alive && f.pos.distanceToSquared(p.pos) < (f.radius + p.radius) ** 2) {
          f.damage(999, this);
          this.damagePlayer(40, f.pos);
        }
      }
    }
  }

  // ---------- Kamera ----------
  chaseTarget(posOut, quatOut) {
    const p = this.player;
    if (this.cameraMode === 'cockpit') {
      posOut.copy(this.cockpit.userData.eye).applyQuaternion(p.quat).add(p.pos);
      quatOut.copy(p.quat);
    } else {
      const back = 13 + (p.speed / CONFIG.player.boostSpeed) * 4;
      posOut.set(0, 3.6, back).applyQuaternion(p.quat).add(p.pos);
      // leicht nach unten auf das Schiff blicken
      _q1.setFromAxisAngle(_v3.set(1, 0, 0), -0.06);
      quatOut.copy(p.quat).multiply(_q1);
    }
  }

  snapCamera() {
    this.chaseTarget(this.camera.position, this.camera.quaternion);
  }

  updateCamera(dt) {
    const p = this.player;
    if (p.alive) {
      const tp = _v1;
      const tq = _q1.clone();
      this.chaseTarget(tp, tq);
      if (this.cameraMode === 'cockpit') {
        this.camera.position.copy(tp);
        this.camera.quaternion.copy(tq);
      } else {
        this.camera.position.lerp(tp, 1 - Math.exp(-10 * dt));
        this.camera.quaternion.slerp(tq, 1 - Math.exp(-8 * dt));
      }
      // Cockpit: Innenraum (mit eigener Nase) statt Außenmodell; Rumpf, Haube und Flügel werden ausgeblendet
      const inCockpit = this.cameraMode === 'cockpit';
      p.mesh.visible = true;
      this.cockpit.visible = inCockpit;
      for (const o of p.mesh.userData.canopyParts) o.visible = !inCockpit;
      this.setHullHidden(inCockpit);
      p.mesh.updateMatrixWorld();
      this.updateCockpitClip(inCockpit);
      if (inCockpit) {
        this.cockpitTimer -= dt;
        if (this.cockpitTimer <= 0) {
          this.cockpitTimer = 0.1;
          this.cockpit.userData.update(this, p);
        }
      }
      // Boost-Effekt weich ein-/ausblenden, leichtes Kamerazittern
      this.boostFx += ((p.boosting ? 1 : 0) - this.boostFx) * Math.min(1, (p.boosting ? 3 : 2) * dt);
      if (this.boostFx > 0.05) {
        const sh = this.boostFx * 0.06;
        this.camera.position.x += (Math.random() - 0.5) * sh;
        this.camera.position.y += (Math.random() - 0.5) * sh;
      }
      this.speedLines.update(this.camera.position, p.vel, this.boostFx);
      this.cockpitLight.intensity = inCockpit ? 0.6 : 0;
      const fov = (inCockpit ? this.cockpit.userData.fov : 68) + (p.speed / CONFIG.player.boostSpeed) * (inCockpit ? 4 : 10) + this.boostFx * 8;
      if (Math.abs(this.camera.fov - fov) > 0.05) {
        this.camera.fov += (fov - this.camera.fov) * Math.min(1, 3 * dt);
        this.camera.updateProjectionMatrix();
      }
    } else {
      this.boostFx = 0;
      this.speedLines.hide();
      // Langsam zurückweichen und auf Explosionsort schauen
      this.camera.position.addScaledVector(_v1.subVectors(this.camera.position, p.pos).normalize(), 8 * dt);
      this.camera.lookAt(p.pos);
    }
  }

  // Außenmodell des eigenen Jägers in der Cockpit-Perspektive aus- bzw. wieder einblenden
  setHullHidden(hide) {
    const p = this.player;
    if (hide === !!this.hullHidden) return;
    this.hullHidden = hide;
    for (const o of p.mesh.children) {
      if (o === this.cockpit || o === this.cockpitLight) continue;
      if (hide) {
        o.userData.visBeforeCockpit = o.visible;
        o.visible = false;
      } else if (o.userData.visBeforeCockpit !== undefined) {
        o.visible = o.userData.visBeforeCockpit;
        delete o.userData.visBeforeCockpit;
      }
    }
  }

  // Schnittebenen für alle Materialien des eigenen Jägers (ohne Cockpit-Innenraum) setzen
  applyCockpitClip() {
    const mats = new Set();
    this.player.mesh.traverse((o) => {
      if (o === this.cockpit) return;
      let p = o;
      while (p) {
        if (p === this.cockpit) return;
        p = p.parent;
      }
      if (o.isMesh && o.material) for (const m of Array.isArray(o.material) ? o.material : [o.material]) mats.add(m);
    });
    for (const m of mats) {
      m.clippingPlanes = this.cockpitClip;
      m.clipIntersection = true;
    }
  }

  // Quader der Cockpitwanne als 6 Ebenen (Schnittmenge wird ausgeschnitten); außerhalb des Cockpits weit weg
  updateCockpitClip(active) {
    const b = this.cockpit.userData.clipBox;
    const P = this.cockpitClip;
    if (!active) {
      // Alle Punkte liegen auf der positiven Seite → nichts wird ausgeschnitten
      for (let i = 0; i < 6; i++) P[i].set(_v1.set(0, 1, 0), 1e9);
      return;
    }
    const m = this.player.mesh.matrixWorld;
    const defs = [
      [[1, 0, 0], b.min.x], [[-1, 0, 0], -b.max.x], [[0, 1, 0], b.min.y], [[0, -1, 0], -b.max.y], [[0, 0, 1], b.min.z], [[0, 0, -1], -b.max.z],
    ];
    // Ebene im lokalen System: n·x − d ≥ 0 innerhalb → three.js schneidet weg, wo n·x + c < 0; mit clipIntersection
    // wird nur weggeschnitten, was hinter ALLEN Ebenen liegt → Ebenen nach innen negieren
    defs.forEach(([n, d], i) => {
      P[i].set(_v1.set(-n[0], -n[1], -n[2]), d).applyMatrix4(m);
    });
  }

  setCameraMode(mode) {
    this.cameraMode = mode;
    // Im Cockpit liegen Armaturen sehr nah vor dem Auge
    this.camera.near = mode === 'cockpit' ? 0.05 : 0.5;
    this.camera.updateProjectionMatrix();
  }

  updateMenuCamera(dt) {
    const t = this.time * 0.04;
    this.camera.position.set(-600 + Math.sin(t) * 2600, 300 + Math.sin(t * 0.7) * 250, -900 + Math.cos(t) * 2600);
    this.camera.lookAt(-650, -250, -900);
    if (this.station) this.station.update(dt);
    for (const c of this.cruisers) c.reactor.update(dt, this.time);
  }

  render() {
    this.sky.position.copy(this.camera.position);
    this.planet.update(this.camera, this.time);
    const blur = this.state === 'playing' ? this.boostFx * 0.11 : 0;
    this.zoomBlur.uniforms.strength.value = blur;
    this.zoomBlur.enabled = blur > 0.002;
    if (this.state !== 'playing') this.speedLines.hide();
    this.bloom.enabled = !!this.settings.bloom;
    if (this.settings.bloom || this.zoomBlur.enabled) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }
}
