// Spielsteuerung: Welt aufbauen, Spielschleife, Kollisionen, Kamera, Spielzustand.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CONFIG } from './config.js';
import { buildCarrier, buildCruiser, buildCockpit } from './models.js';
import { Particles, LaserPool, buildSpace, SpeedLines, ZoomBlurShader, SUN_POS } from './effects.js';
import { StaticHull, Player, EnemyFighter, Cruiser, Missile, Wreck, segmentSphere } from './entities.js';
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
    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.5, 20000);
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
    this.enemyLasers = new LaserPool(this.scene, 0xff3020, 220);
    this.turretLasers = new LaserPool(this.scene, 0xff5a20, 120);
    for (const it of this.turretLasers.items) it.mesh.scale.set(2.2, 2.2, 1.6);

    this.player = new Player(this.scene);
    // Cockpit-Innenraum (nur in der Cockpit-Perspektive sichtbar)
    this.cockpit = buildCockpit();
    this.cockpit.visible = false;
    this.player.mesh.add(this.cockpit);
    this.cockpitTimer = 0;
    this.carrierGroup = null;
    this.cruisers = [];
    this.fighters = [];
    this.wrecks = [];
    this.missiles = [];
    this.hulls = [];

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
    for (const c of this.cruisers) this.scene.remove(c.group);
    for (const f of this.fighters) f.dispose();
    for (const m of this.missiles) m.dispose();
    for (const w of this.wrecks) w.dispose();
    this.cruisers = [];
    this.fighters = [];
    this.missiles = [];
    this.wrecks = [];
    this.hulls = [];
    this.playerLasers.clear();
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

    // Der Planet liegt unten (−Y). Gamma steht tief – nah an der Atmosphäre.
    const positions = [
      new THREE.Vector3(-2400, 250, -2100),
      new THREE.Vector3(2400, -250, -2500),
      new THREE.Vector3(200, -1900, -3600),
      new THREE.Vector3(-700, 600, 3400),
      new THREE.Vector3(3500, 300, 1300),
    ];
    const n = Math.min(CONFIG.cruiser.count, positions.length);
    for (let i = 0; i < n; i++) {
      const g = buildCruiser();
      const p = positions[i];
      g.position.copy(p);
      scaleShip(g, CONFIG.scale.cruiser);
      // Hangaröffnung (+X lokal) grob Richtung Träger drehen
      const d = _v1.copy(p).negate().setY(0).normalize();
      g.rotation.y = Math.atan2(-d.z, d.x) + (i % 2 ? 0.35 : -0.35);
      const c = new Cruiser(this.scene, g, i);
      this.cruisers.push(c);
      this.hulls.push(c.hull);
    }
  }

  newGame() {
    this.buildWorld();
    this.player.lives = CONFIG.player.lives;
    this.player.score = 0;
    this.kills = { fighters: 0, turrets: 0, cruisers: 0 };
    this.respawnPlayer();
    this.state = 'playing';
    this.endTimer = 0;
    this.time = 0;
    this.hud.message('Starte aus dem Hangar! Schub mit ' + this.hud.bindingHint('throttleUp'), 5);
    this.hud.message('Zerstöre die feindlichen Kampfkreuzer – fliege in ihren Hangar und vernichte den Reaktor mit Raketen!', 7);
  }

  respawnPlayer() {
    const s = this.carrierGroup.userData.spawn;
    const pos = s.pos.clone().applyMatrix4(this.carrierGroup.matrixWorld);
    const dir = s.dir.clone().transformDirection(this.carrierGroup.matrixWorld);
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
    this.playerLasers.fire(muzzle, dir, L.speed, L.life, L.damage, 'player', p.vel);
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
        const score = (1 - dot) * 3 + d / 1500 + (t.type === 'fighter' ? 0 : t.type === 'turret' ? 0.4 : 0.8);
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
    const f = new EnemyFighter(this.scene, cruiser);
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
    this.player.score += CONFIG.enemyFighter.score;
    this.kills.fighters++;
    this.hud.message('Jäger zerstört +' + CONFIG.enemyFighter.score, 1.2, 'good');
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
    // Spieler im Hangar des Kreuzers? → mit in die Luft gejagt
    if (this.player.alive && c.hull.inHangar(this.player.pos)) this.killPlayer('Mit dem Kreuzer explodiert');
    if (this.enemyHangar === c) this.enemyHangar = null;
    if (this.player.target === c || (this.player.target && this.player.target.cruiser === c)) this.player.target = null;
    if (this.cruisers.every((x) => !x.alive)) {
      this.endTimer = 7;
      this.pendingEnd = 'victory';
    }
  }

  // Wrack eines Kreuzers verschwindet: in der Atmosphäre verglüht oder im All auseinandergebrochen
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

  damagePlayer(n) {
    const p = this.player;
    if (!p.alive || this.playerInOwnHangar) return;
    p.lastDamage = this.time;
    this.hud.flashDamage();
    if (p.shield > 0) {
      p.shield -= n;
      this.audio.hit(true);
      if (p.shield < 0) {
        p.hull += p.shield;
        p.shield = 0;
      }
    } else {
      p.hull -= n;
      this.audio.hit(false);
    }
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
      this.pendingEnd = 'gameover';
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
      p.heat = Math.max(0, p.heat - CONFIG.laser.coolRate * dt * (input.value('fireLaser') > 0.3 ? 0.35 : 1));
      if (p.overheated && p.heat <= CONFIG.laser.overheatResume) p.overheated = false;
      if (p.alive && input.value('fireLaser') > 0.3) this.firePlayerLaser();
      if (p.alive && input.pressed('fireMissile')) this.firePlayerMissile();
      if (input.pressed('nextTarget')) this.cycleTarget();
      this.autoTarget();

      // Schild-Regeneration
      if (this.time - p.lastDamage > CONFIG.player.shieldRegenDelay) {
        p.shield = Math.min(CONFIG.player.shieldMax, p.shield + CONFIG.player.shieldRegenRate * dt);
      }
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

    // Gegner
    for (const c of this.cruisers) c.update(dt, this, this.time);
    for (const f of this.fighters) if (f.alive) f.update(dt, this);
    for (const m of this.missiles) if (m.alive) m.update(dt, this);
    for (const w of this.wrecks) if (w.alive) w.update(dt, this);

    this.playerLasers.update(dt);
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
    this.missiles = this.missiles.filter((m) => {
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
    p.shield = CONFIG.player.shieldMax;
    p.hull = Math.min(CONFIG.player.hullMax, p.hull + 30 * dt);
    p.heat = Math.max(0, p.heat - 60 * dt);
  }

  collisions() {
    const p = this.player;
    // Spielerlaser
    for (const l of this.playerLasers.items) {
      if (!l.active) continue;
      const a = l.prev;
      const b = l.mesh.position;
      let hit = false;
      for (const f of this.fighters) {
        if (f.alive && segmentSphere(a, b, f.pos, f.radius + 0.5)) {
          f.damage(l.damage, this);
          this.effects.sparks(b.clone(), 0x80e8ff, 8);
          this.audio.impact(b.distanceTo(this.camera.position));
          hit = true;
          break;
        }
      }
      if (!hit) {
        for (const c of this.cruisers) {
          if (!c.alive || !c.hull.near(b, 20)) continue;
          for (const t of c.turrets) {
            if (t.alive && segmentSphere(a, b, t.worldPos, t.radius)) {
              t.damage(l.damage, this);
              this.effects.sparks(b.clone(), 0x80e8ff, 8);
              hit = true;
              break;
            }
          }
          if (hit) break;
          if (c.reactor.alive && segmentSphere(a, b, c.reactor.worldPos, c.reactor.radius)) {
            this.effects.sparks(b.clone(), 0xffffff, 6);
            this.hud.message('Reaktor ist abgeschirmt – nur Raketen wirken!', 2, 'warn', 'reactorShield');
            hit = true;
            break;
          }
          if (c.hull.pointInside(b)) {
            c.damage(2, this);
            this.effects.sparks(b.clone(), 0xffaa60, 5);
            hit = true;
            break;
          }
        }
      }
      if (!hit) {
        for (const h of this.hulls) {
          if (h.pointInside(b)) {
            this.effects.sparks(b.clone(), 0x80c0ff, 4);
            hit = true;
            break;
          }
        }
      }
      if (hit) this.playerLasers.kill(l);
    }

    // Feindliche Laser
    for (const pool of [this.enemyLasers, this.turretLasers]) {
      for (const l of pool.items) {
        if (!l.active) continue;
        const b = l.mesh.position;
        if (p.alive && segmentSphere(l.prev, b, p.pos, p.radius + 0.8)) {
          this.damagePlayer(l.damage);
          this.effects.sparks(b.clone(), p.shield > 0 ? 0x60b0ff : 0xffa040, 10);
          pool.kill(l);
          continue;
        }
        for (const h of this.hulls) {
          if (h.pointInside(b)) {
            this.effects.sparks(b.clone(), 0xff6040, 3);
            pool.kill(l);
            break;
          }
        }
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

    // Spieler rammt Jäger
    if (p.alive) {
      for (const f of this.fighters) {
        if (f.alive && f.pos.distanceToSquared(p.pos) < (f.radius + p.radius) ** 2) {
          f.damage(999, this);
          this.damagePlayer(40);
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
      // Cockpit: Innenraum statt Haube, Nase und Flügel bleiben sichtbar
      const inCockpit = this.cameraMode === 'cockpit';
      p.mesh.visible = true;
      this.cockpit.visible = inCockpit;
      for (const o of p.mesh.userData.canopyParts) o.visible = !inCockpit;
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
      const fov = 68 + (p.speed / CONFIG.player.boostSpeed) * 10 + this.boostFx * 8;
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

  setCameraMode(mode) {
    this.cameraMode = mode;
    // Im Cockpit liegen Armaturen sehr nah vor dem Auge
    this.camera.near = mode === 'cockpit' ? 0.05 : 0.5;
    this.camera.updateProjectionMatrix();
  }

  updateMenuCamera(dt) {
    const t = this.time * 0.04;
    this.camera.position.set(Math.sin(t) * 2300, 350 + Math.sin(t * 0.7) * 200, -1500 + Math.cos(t) * 2300);
    this.camera.lookAt(0, -700, -2200);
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
