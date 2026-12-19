// Spielsteuerung: Welt aufbauen, Spielschleife, Kollisionen, Kamera, Spielzustand.

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CONFIG } from './config.js';
import { buildCockpit, buildMissile, upgradeHullDetail } from './models.js';
import { buildEnemyFighter } from './models/enemyFighter.js';
import { buildCarrier } from './models/carrier.js';
import { maskSun, buildPlayerShip, GEAR_HEIGHT } from './models/fighter.js';
import { buildDestroyer } from './models/destroyer.js';
import { buildStation } from './models/station.js';
import { Particles, LaserPool, LASER_RES, Debris, Dust, buildSpace, SpeedLines, ZoomBlurShader, SUN_POS, fireProxy } from './effects.js';

// Abschluss-Grading im linearen HDR-Bild: weiche Vignette, leicht angehobener Kontrast, kühle Tiefen
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, vignette: { value: 0.32 }, contrast: { value: 1.06 } },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse; uniform float vignette, contrast; varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      float v = 1.0 - vignette * smoothstep(0.25, 0.75, dot(d, d) * 2.2);
      vec3 col = c.rgb * v;
      // Kontrast um einen mittleren Grauwert (linear ~0,18), Lichter bleiben erhalten
      col = max(vec3(0.0), 0.18 * pow(col / 0.18, vec3(contrast)));
      col *= vec3(0.98, 1.0, 1.03);
      gl_FragColor = vec4(col, c.a);
    }`,
};
import { Player, EnemyFighter, Wingman, Station, Cruiser, Carrier, Missile, Wreck, segmentSphere, hullAimPoint, wingContacts, zoneFromNormal, WING_NAMES } from './entities.js';
import { PlanetView, atmoAltitude, downDir } from './planet.js';
import { Radio } from './radio.js';

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _e1 = new THREE.Euler();

const ARENA_RADIUS = CONFIG.arenaRadius;

// Vorwärtsrichtung eines Jägers (Spieler: forward(), KI: fwd)
function shipForwardYaw(s, out) {
  return s.forward ? s.forward(out) : out.copy(s.fwd || out.set(0, 0, -1));
}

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

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
      preserveDrawingBuffer: false,
    });
    // Volle Retina-Auflösung plus Bloom macht den Start ruckelig und überstrahlt die Halle.
    const fitRatio = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const edge = Math.max(window.innerWidth, window.innerHeight);
      return edge * dpr > 1440 ? 1440 / edge : dpr;
    };
    this._fitRatio = fitRatio;
    // Auflösungsfaktor der automatischen Anpassung (1 = volle Auflösung, sinkt bei zu langsamen Bildern)
    this.resScale = 1;
    this.frameMs = 16.7;
    this.slowFor = 0;
    this.fastFor = 0;
    this.renderer.setPixelRatio(fitRatio());
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x02030a, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x02030a);
    this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.5, 30000);
    this.sky = buildSpace(this.scene);
    this.planet = new PlanetView(this.scene, SUN_POS);

    // Weiche Umgebungsreflexionen für metallische/lackierte Oberflächen
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.22;
    pmrem.dispose();

    // HDR-Puffer mit Kantenglättung (4× MSAA, WebGL2). Ohne sie flimmern die feinen Kanten von Spanten,
    // Rumpfplatten und Linien (Improvements 6). Bei schwacher Grafik schaltet die automatische Anpassung sie ab.
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: settings.msaa === false ? 0 : 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.16, 0.28, 0.92);
    // Schutz (Improvements 6c): Ein einziges NaN- oder Inf-Pixel im HDR-Puffer wurde vom Bloom-Weichzeichner über das
    // ganze Bild verschmiert. Der Bildschirm war dann schwarz, im Hangar und beim Schießen auf echter Grafikkarte.
    // Der Hellpass verwirft deshalb ungültige Werte und kappt extreme Helligkeit.
    const hp = this.bloom.materialHighPassFilter;
    hp.fragmentShader = hp.fragmentShader.replace(
      'vec4 texel = texture2D( tDiffuse, vUv );',
      'vec4 texel = texture2D( tDiffuse, vUv );\n\t\t\tif ( any( isnan( texel ) ) || any( isinf( texel ) ) ) texel = vec4( 0.0 );\n\t\t\ttexel = clamp( texel, 0.0, 64.0 );'
    );
    hp.needsUpdate = true;
    // Bloom in halber Auflösung: weicherer Lichthof und deutlich weniger Füllrate
    const bloomSize = this.bloom.setSize.bind(this.bloom);
    this.bloom.setSize = (w, h) => bloomSize(Math.max(1, Math.round(w * 0.5)), Math.max(1, Math.round(h * 0.5)));
    this.composer.addPass(this.bloom);
    // Filmischer Abschluss: leichte Vignette und etwas mehr Kontrast in den Mitteltönen (vor dem Tonemapping)
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    // Boost: radiale Bewegungsunschärfe – die Sterne um einen herum verschwimmen
    this.zoomBlur = new ShaderPass(ZoomBlurShader);
    this.composer.addPass(this.zoomBlur);
    this.composer.addPass(new OutputPass());
    // Mit eigenem Puffer übernimmt der Composer weder Größe noch Pixeldichte vom Renderer
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.speedLines = new SpeedLines(this.scene);
    this.boostFx = 0;

    this.effects = new Particles(this.scene);
    this.debris = new Debris(this.scene, this.effects);
    this.wingPieces = [];
    this.stumpTimer = 0;
    this.dust = new Dust(this.scene);
    this.playerLasers = new LaserPool(this.scene, 0x40e0ff, 160);
    this.wingLasers = new LaserPool(this.scene, 0x50d8ff, 200);
    this.enemyLasers = new LaserPool(this.scene, 0xff3020, 220);
    this.turretLasers = new LaserPool(this.scene, 0xff5a20, 120);
    // Geschütztürme: etwa doppelt so dicke und etwas längere Strahlen wie die Jägerlaser (Improvements 5).
    for (const it of this.turretLasers.items) it.mesh.scale.set(2.2, 2.2, 1.5);
    // Schwere Geschosse der Zerstörer-Hauptgeschütze: dicke, lange Turbolaser-Strahlen, auf Kilometer sichtbar
    // (Mindestbreite am Bildschirm im Shader), ohne runden Leuchtfleck.
    this.heavyShots = new LaserPool(this.scene, 0xff6a20, 60);
    for (const it of this.heavyShots.items) it.mesh.scale.set(7, 7, 3.2);
    this.radio = new Radio(settings, audio, hud);

    this.player = new Player(this.scene);
    // Cockpit-Innenraum (nur in der Cockpit-Perspektive sichtbar)
    this.cockpit = buildCockpit();
    // Cockpit im dunklen Hangar wie der Jäger selbst: Sonnenlicht abgeschirmt (gemeinsamer Regler)
    maskSun(this.cockpit, this.player.mesh.userData.sun);
    this.cockpit.visible = false;
    this.player.mesh.add(this.cockpit);
    this.cockpitLight = this.cockpit.userData.light;
    // Im Cockpit wird der Rumpf des eigenen Jägers innerhalb der Cockpitwanne ausgeschnitten (sonst ragt er hinein)
    this.renderer.localClippingEnabled = true;
    this.cockpitClip = [0, 1, 2, 3, 4, 5].map(() => new THREE.Plane());
    this.applyCockpitClip();
    // Feste Lichtzahl (Improvements 6): Cockpitlicht hängt an der Szene und folgt dem Jäger. Hinge es am Jäger,
    // würde es mit ihm unsichtbar (Abschuss, Menü) – jede Änderung der Lichtzahl übersetzt alle Shader neu.
    this.cockpitLightLocal = this.cockpitLight.position.clone();
    this.scene.add(this.cockpitLight);
    // Zwei Punktlichter für die Hangars der Zerstörer: werden je Bild an die Marker des nächsten Zerstörers gesetzt
    // Weiche Kontaktschatten unter Spieler und Flügelmännern im Hangar (wie unter den geparkten Jägern)
    {
      const c = document.createElement('canvas');
      c.width = c.height = 64;
      const x = c.getContext('2d');
      const gr = x.createRadialGradient(32, 32, 2, 32, 32, 31);
      gr.addColorStop(0, 'rgba(0,0,0,0.85)');
      gr.addColorStop(0.5, 'rgba(0,0,0,0.45)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = gr;
      x.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(c);
      const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
      this.groundShadows = [0, 1, 2, 3, 4, 5].map(() => {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: 0x000000, opacity: 0 }));
        m.renderOrder = 3;
        m.visible = false;
        this.scene.add(m);
        return m;
      });
    }
    this.hangarLights = [0, 1].map(() => {
      const l = new THREE.PointLight(0xff6a30, 0, 100, 1.2);
      this.scene.add(l);
      return l;
    });
    this.cockpitTimer = 0;
    this.carrierGroup = null;
    this.carriers = [];
    this.incoming = []; // noch nicht eingetroffene Zerstörer/Träger: { kind, obj, at }
    this.jumps = []; // laufende Austritte aus dem Subraum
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
    const pr = this._fitRatio() * this.resScale;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(pr);
    this.composer.setSize(w, h);
  }

  // Automatische Anpassung (Improvements 6): misst den echten Bildabstand. Bleibt er länger über ~22 ms (< 45 Bilder/s),
  // fällt zuerst die Kantenglättung weg, danach sinkt die Renderauflösung schrittweise (bis 55 %); läuft es wieder
  // flüssig, steigt die Auflösung langsam zurück. Abschaltbar im Admin-Bereich.
  adaptQuality(now) {
    const last = this._lastFrameAt;
    this._lastFrameAt = now;
    if (last === undefined) return;
    const d = now - last;
    if (d > 120) return; // Tab im Hintergrund, Pause des Browsers
    this.frameMs += (d - this.frameMs) * 0.05;
    if (this.settings.autoRes === false) {
      this.reflAutoOff = false;
      if (this.resScale !== 1) {
        this.resScale = 1;
        this.onResize();
      }
      return;
    }
    const sec = d / 1000;
    if (this.frameMs > 22) {
      this.slowFor += sec;
      this.fastFor = 0;
    } else if (this.frameMs < 17.6) {
      this.fastFor += sec;
      this.slowFor = 0;
    } else {
      this.slowFor = Math.max(0, this.slowFor - sec);
      this.fastFor = Math.max(0, this.fastFor - sec);
    }
    if (this.slowFor > 1.5) {
      this.slowFor = 0;
      if (this.composer.renderTarget1.samples > 0) {
        // Zuerst die Kantenglättung (kostet auf schwachen Grafikchips am meisten), dann die Auflösung
        this.composer.renderTarget1.samples = this.composer.renderTarget2.samples = 0;
        this.composer.renderTarget1.dispose();
        this.composer.renderTarget2.dispose();
      } else if (this._reflCarrier && !this.reflAutoOff) {
        // als Zweites die Bodenspiegelung der Halle (ein zusätzlicher Szenendurchgang)
        this.reflAutoOff = true;
      } else if (this.resScale > 0.56) {
        this.resScale = Math.max(0.55, this.resScale * 0.87);
        this.onResize();
      }
    } else if (this.fastFor > 5 && this.resScale < 1) {
      this.fastFor = 0;
      this.resScale = Math.min(1, this.resScale * 1.08);
      this.onResize();
    } else if (this.fastFor > 8 && this.reflAutoOff) {
      this.fastFor = 0;
      this.reflAutoOff = false;
    }
  }

  // ---------- Welt ----------
  clearWorld() {
    for (const k of this.carriers) this.scene.remove(k.group);
    for (const it of this.incoming) this.scene.remove(it.obj.group);
    for (const j of this.jumps) this.scene.remove(j.obj.group);
    this.carriers = [];
    this.incoming = [];
    this.jumps = [];
    if (this.station) this.scene.remove(this.station.group);
    this.station = null;
    for (const c of this.cruisers) {
      this.scene.remove(c.group);
      c.removeBow();
    }
    this.debris.clear();
    if (this.effects.clear) this.effects.clear();
    if (this.effects.hullFires) this.effects.hullFires.clear();
    this.clearWingPieces();
    this.dust.clear();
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
    this.heavyShots.clear();
    this.radio.reset();
  }

  buildWorld() {
    this.clearWorld();
    this.carrierGroup = upgradeHullDetail(buildCarrier());
    scaleShip(this.carrierGroup, CONFIG.scale.carrier);
    this.scene.add(this.carrierGroup);
    this.carrier = new Carrier(this.scene, this.carrierGroup, 'Träger Bastion', 'Bastion');
    this.carrier.squad = 'Blue';
    this.carriers.push(this.carrier);
    this.hulls.push(this.carrier.hull);

    // Zweiter Träger: springt später aus dem Subraum und startet Staffel Red
    const S = CONFIG.carriers.second;
    const g2 = upgradeHullDetail(buildCarrier());
    g2.position.set(...S.position);
    scaleShip(g2, CONFIG.scale.carrier);
    const c2 = new Carrier(this.scene, g2, S.name, S.radioName);
    c2.arrived = false;
    c2.squad = S.squad;
    this.incoming.push({ kind: 'carrier', obj: c2, at: S.arrival });

    // Raumstation, die verteidigt werden muss (zwischen Träger und Feind)
    const sg = upgradeHullDetail(buildStation());
    sg.position.set(...CONFIG.station.position);
    scaleShip(sg, CONFIG.scale.station);
    this.station = new Station(this.scene, sg);
    this.hulls.push(this.station.hull);

    // Feindliche Zerstörer: zu Beginn noch nicht da – sie springen nacheinander weit draußen aus dem Subraum
    // und rücken dann auf die Träger (später die Station) vor. Der Planet liegt unten (−Y).
    const C = CONFIG.cruiser;
    const n = Math.min(C.count, C.arrivalPositions.length);
    for (let i = 0; i < n; i++) {
      const g = upgradeHullDetail(buildDestroyer());
      const p = new THREE.Vector3(...C.arrivalPositions[i]);
      g.position.copy(p);
      // Bug Richtung Träger (Bug = −Z lokal)
      const d = _v1.copy(this.carrier.center).sub(p).setY(0).normalize();
      g.rotation.y = Math.atan2(-d.x, -d.z);
      scaleShip(g, CONFIG.scale.cruiser);
      const c = new Cruiser(this.scene, g, i);
      this.scene.remove(g);
      this.incoming.push({ kind: 'cruiser', obj: c, at: C.arrivals[i] ?? 15 + 45 * i });
    }
    this.precompile();
    this.pristine = true;
  }

  // Alle Shader beim Laden übersetzen (Improvements 6): auch die der später eintreffenden Schiffe und aller
  // versteckten Pools (Laser, Trümmer, Rauch, Feuer, Cockpit). compile() übersetzt sonst nur Sichtbares – der Rest
  // wurde erst mitten im Gefecht beim ersten Erscheinen übersetzt und ließ das Spiel kurz hängen.
  // Übersetzt wird für das Ziel, in das die Szene wirklich gezeichnet wird (HDR-Puffer des Composers).
  precompile() {
    const groups = this.incoming.map((it) => it.obj.group);
    // Muster der erst im Gefecht erzeugten Schiffe (Feindjäger, Flügelmänner, Raketen) mit übersetzen
    if (!this._probes) this._probes = [buildEnemyFighter(), buildPlayerShip('wing'), buildMissile()];
    groups.push(...this._probes);
    for (const g of groups) this.scene.add(g);
    const hidden = [];
    this.scene.traverse((o) => {
      if (!o.visible) {
        hidden.push(o);
        o.visible = true;
      }
    });
    const r = this.renderer;
    const prev = r.getRenderTarget();
    try {
      r.setRenderTarget(this.composer.renderTarget1);
      r.compile(this.scene, this.camera);
    } catch (e) {
      console.warn('Vorab-Übersetzung der Shader fehlgeschlagen', e);
    }
    r.setRenderTarget(prev);
    for (const o of hidden) o.visible = false;
    for (const g of groups) this.scene.remove(g);
  }

  controlName() {
    const k = this.carriers.find((c) => c.alive && c.arrived);
    if (k) return k.radioName + ' Control';
    return this.station && this.station.alive ? 'Kranich Station' : 'Command';
  }

  // Ein Pilot der eigenen Staffel (Blue) im Flug – für Zurufe an den Anführer
  bluePilot(near = null) {
    const list = this.wingmen.filter((w) => w.alive && w.squad === 'Blue' && w.mode === 'fly');
    if (!list.length) return null;
    if (!near) return list[Math.floor(Math.random() * list.length)];
    let best = list[0];
    for (const w of list) if (w.pos.distanceToSquared(near) < best.pos.distanceToSquared(near)) best = w;
    return best;
  }

  // Ziel der Zerstörer-Hauptgeschütze: nächster eingetroffener Träger, sonst die Station
  cruiserTarget(c) {
    let best = null;
    let bd = Infinity;
    for (const k of this.carriers) {
      if (!k.alive || !k.arrived) continue;
      const d = k.center.distanceToSquared(c.center);
      if (d < bd) {
        bd = d;
        best = k;
      }
    }
    if (best) return best;
    if (this.station && this.station.alive) {
      if (!this.stationTargetAnnounced) {
        this.stationTargetAnnounced = true;
        const allLost = !this.incoming.some((it) => it.kind === 'carrier');
        this.hud.message((allLost ? 'Alle Träger zerstört' : 'Kein Träger mehr im Gefecht') + ' – die Zerstörer feuern jetzt auf die Raumstation!', 5, 'alert');
        this.radio.say(this.controlName(), allLost ? ['All carriers lost! The destroyers are targeting the station!', 'We have lost all carriers! Destroyers are turning their guns on the station!'] : 'The destroyers are turning their guns on the station! Protect Kranich!', { prio: 3, cls: 'alert', mood: 'alarm' });
      }
      return this.station;
    }
    return null;
  }

  // Startplätze im Hangar eines Trägers (0 = Anführer, 1–4 = Flügelmänner)
  carrierSpawn(i, carrier = this.carrier) {
    const g = carrier.group;
    const ud = g.userData;
    const s = (ud.spawns && ud.spawns[i]) || ud.spawn;
    const pos = s.pos.clone().applyMatrix4(g.matrixWorld);
    const dir = s.dir.clone().transformDirection(g.matrixWorld);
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
    // Die Welt steht nach dem Laden schon. Ein zweiter Aufbau beim Klick auf Start hat den
    // Bildschirm eingefroren (und dabei weiß aufblitzen lassen). Nur nach einem Einsatz neu bauen.
    if (!this.pristine) {
      const el = document.getElementById('loading');
      if (el) {
        el.textContent = 'Neuer Einsatz…';
        el.classList.remove('hidden');
      }
      this.buildWorld();
      if (el) el.classList.add('hidden');
    }
    this.pristine = false;
    this.player.lives = CONFIG.player.lives;
    this.player.score = 0;
    this.kills = { fighters: 0, turrets: 0, cruisers: 0, subsystems: 0, squad: 0, carriersLost: 0 };
    this.endReason = '';
    this.stationTargetAnnounced = false;
    this.destroyersDownAnnounced = false;
    this.tailCheck = 0;
    // Jägerreserve: Spieler (Blue 1) und seine 4 Flügelmänner sind schon im Einsatz
    this.poolLeft = CONFIG.friendlyPool.total - 1 - CONFIG.wingman.count;
    this.squadWave = { Blue: 1, Red: 0 };
    this.squadRelaunch = { Blue: 0, Red: 0 };
    // Staffel: 4 Flügelmänner im Korridor hinter dem Anführer, alle mit der Nase zur seitlichen Startbucht
    for (let i = 0; i < CONFIG.wingman.count; i++) {
      const w = new Wingman(this.scene, i, 'Blue', this.carrier);
      const s = this.carrierSpawn(i + 1);
      w.dock(s.pos, s.dir, s.dir.clone());
      this.wingmen.push(w);
    }
    this.squadLaunched = false;
    this.fieldAnnounced = false;
    this.respawnPlayer();
    this.state = 'playing';
    this.endTimer = 0;
    this.pendingEnd = null;
    this.time = 0;
    this.hud.message('Staffel Blue: Gib Schub (' + this.hud.bindingHint('throttleUp') + ') – dein Jäger hebt ab und fährt das Fahrwerk ein, du fliegst durch die Halle, den Startkorridor und das Kraftfeld in der seitlichen Bucht ins All, deine 4 Flügelmänner folgen. Vorsicht: Anstoßen beschädigt den Jäger, schnell angestoßene Flügel brechen ab.', 7);
    this.hud.message('Planet Alliance an alle Piloten: Zerstörer des Galactic Empire werden aus dem Subraum erwartet. Schütze Träger und Raumstation und vernichte Zerstörer und Jäger!', 8);
    this.radio.say('Bastion Control', ['Blue Squadron, Bastion Control. Cleared for launch. Good hunting.', 'Blue Squadron, this is Bastion Control. You are cleared for launch. Enemy destroyers are expected out of subspace any moment.'], { prio: 2, cls: 'control', mood: 'control' });
  }

  // Neuer Jäger: im Hangar eines intakten Trägers – gibt es keinen mehr, im freien Raum bei der Station
  respawnPlayer() {
    const home = this.carriers.find((c) => c.alive && c.arrived);
    const ud = this.player.mesh.userData;
    if (home) {
      const { pos, dir } = this.carrierSpawn(0, home);
      this.player.spawnAt(pos, dir);
      this.playerInOwnHangar = true;
      this.playerHangar = home;
      // Auf dem Fahrwerk am Hallenboden, Flügel eingeklappt, Triebwerke im Leerlauf (Gas → senkrecht abheben)
      this.player.onGround = true;
      this.player.groundY = home.groundY();
      this.player.mesh.position.y = this.player.groundY;
      this.player.inHangar = true;
      ud.foil = 0;
      ud.setFoil(0);
      ud.gear = 1;
      ud.setGear(1);
      if (ud.setThrust) ud.setThrust(0);
    } else {
      const st = this.station;
      const base = st ? st.center.clone() : new THREE.Vector3();
      const pos = base.add(new THREE.Vector3(0, 150, -((st ? st.hull.radius : 0) + 350)));
      this.player.spawnAt(pos, new THREE.Vector3(0, 0, -1));
      this.playerInOwnHangar = false;
      this.playerHangar = null;
      this.player.onGround = false;
      this.player.groundY = null;
      ud.gear = 0;
      ud.setGear(0);
    }
    this.player.mesh.updateMatrixWorld(true);
    this.enemyHangar = null;
    this.respawnTimer = 0;
    this.setInsideHangarView(this.playerInOwnHangar ? this.playerHangar : null);
    this.snapCamera();
  }

  // Im Korridor den schweren Rumpf ausblenden. Er liegt vor der Kamera, füllt das Bild
  // und wirft die Pixel erst im Shader weg – das war der weiße/schwarze Start und der Ruckler.
  setInsideHangarView(carrier) {
    if (this._insideCarrier === carrier) return;
    const apply = (k, inside) => {
      if (!k || !k.group) return;
      k.group.traverse((o) => {
        if (!o.isMesh) return;
        let p = o.parent;
        let inHangar = false;
        while (p) {
          if (p.name === 'hangar') { inHangar = true; break; }
          p = p.parent;
        }
        if (inHangar) {
          if (!(o.material && o.material.transparent)) o.renderOrder = inside ? -1 : 0;
          return;
        }
        if (inside) {
          if (o.userData.visBeforeInterior === undefined) o.userData.visBeforeInterior = o.visible;
          o.visible = false;
        } else if (o.userData.visBeforeInterior !== undefined) {
          o.visible = o.userData.visBeforeInterior;
          delete o.userData.visBeforeInterior;
        }
      });
    };
    apply(this._insideCarrier, false);
    this._insideCarrier = carrier || null;
    apply(this._insideCarrier, true);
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
    const mi = p.dmg.pickMuzzle(p.muzzleIdx);
    if (mi < 0) {
      this.audio.denied();
      this.hud.message('Alle Kanonen-Flügel abgebrochen – keine Laser mehr!', 1.5, 'warn', 'noGuns');
      p.laserCd = 0.4;
      return;
    }
    p.muzzleIdx = mi;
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
    this.playerLasers.fire(muzzle, dir, L.speed, L.life, L.damage * p.weaponMul, 'player', p.vel, 1.5);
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
    if (p.target && p.target.alive && p.target.type !== 'reactor' && this.isLockable(p.target)) target = p.target;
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
    const w = this.bluePilot(p.pos);
    this.radio.say(w ? w.name : this.controlName(), ['Lead, missile on your six! Break, break, break!', 'Blue 1, missile on your six! Break, break, break!', 'Lead, incoming missile! Pop a decoy, now!', 'Missile inbound on you, lead! Shake it! Shake it!'], { prio: 2, key: 'missile', cooldown: 15, cls: w ? 'friend' : 'control', mood: 'urgent' });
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
    this.enemyLasers.fire(pos, dir, 420, 1.6, dmg, 'enemy', null, 1.6);
    this.audio.laser(true, pos.distanceTo(this.camera.position));
  }

  fireTurretLaser(pos, dir, dmg) {
    this.turretLasers.fire(pos, dir, 420, 2.0, dmg, 'turret', null, 4);
    this.audio.laser(true, pos.distanceTo(this.camera.position), 'destroyer');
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

  // Raketenschaden: Schildgeneratoren fallen nach 5, die Brücke nach 3 Treffern (CONFIG.cruiser.missilesToKill)
  missileDamage(t) {
    const n = t.type === 'subsystem' ? CONFIG.cruiser.missilesToKill[t.kind] : 0;
    return n ? t.maxHp / n + 0.01 : CONFIG.missile.damage;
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

  // Zielwechsel (Improvements 7): Der erste Druck auf T erfasst das Ziel, auf das der Spieler gerade zufliegt
  // (kleinster Winkel zur Flugrichtung, die sichtbare Größe eingerechnet – fliegt er auf einen Zerstörer zu, gewinnt
  // das anvisierte Teilsystem bzw. der Turm vor dem ganzen Schiff). Weitere Drücke gehen die übrigen Ziele der
  // Umgebung durch (nach Winkel und Entfernung). Nach 3 s ohne T beginnt die Reihe neu beim Ziel voraus.
  cycleTarget() {
    const p = this.player;
    const fwd = p.forward(new THREE.Vector3());
    const now = this.time;
    const fresh = !this.targetCycle || now - this.targetCycleAt > 3 || !p.target || !p.target.alive;
    this.targetCycleAt = now;
    if (fresh) {
      const cands = this.allTargets().map((t) => {
        const to = t.getWorldPos(new THREE.Vector3()).sub(p.pos);
        const d = Math.max(1, to.length());
        const ang = Math.acos(Math.max(-1, Math.min(1, to.dot(fwd) / d)));
        // Winkel bis zum Rand des Ziels (0 = Flugrichtung zeigt mitten hinein)
        const edge = Math.max(0, ang - Math.atan(t.radius / d));
        return { t, d, ang, edge };
      });
      if (!cands.length) {
        p.target = null;
        this.targetCycle = null;
        return;
      }
      // Ziel voraus: liegt die Flugrichtung innerhalb von ~12° um ein Ziel, kommt es zuerst. Bei mehreren zählt
      // vor allem der Randwinkel, dann der Mittenwinkel – zielt die Nase auf ein Teilsystem eines Zerstörers,
      // liegt dessen Mitte näher an der Flugrichtung als die Schiffsmitte, und das Teilsystem gewinnt.
      const key = (c) => c.edge + 0.15 * c.ang;
      const ahead = cands.filter((c) => c.edge < 0.21).sort((a, b) => key(a) - key(b));
      const first = ahead.length ? ahead[0] : null;
      // Übrige Ziele der Umgebung: Jäger bevorzugen, dann Winkel und Entfernung
      const rest = cands
        .filter((c) => c !== first)
        .map((c) => ({ t: c.t, score: (1 - Math.cos(c.ang)) * 3 + c.d / 1500 + (c.t.type === 'fighter' ? 0 : c.t.type === 'subsystem' ? 0.3 : c.t.type === 'turret' ? 0.5 : 0.8) }))
        .sort((a, b) => a.score - b.score)
        .slice(0, 8)
        .map((c) => c.t);
      this.targetCycle = first ? [first.t, ...rest] : rest;
      this.targetCycleIdx = 0;
      p.target = this.targetCycle[0];
    } else {
      const list = this.targetCycle;
      let k = 0;
      do {
        this.targetCycleIdx = (this.targetCycleIdx + 1) % list.length;
        k++;
      } while (k <= list.length && !(list[this.targetCycleIdx].alive && !list[this.targetCycleIdx].dying));
      p.target = list[this.targetCycleIdx].alive ? list[this.targetCycleIdx] : null;
    }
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
      const k = f.killedBy;
      if (k && k.alive) this.radio.say(k.name, ['Splash one! Yeah! Got him!', 'Splash one! Yeah!', 'Got him! Got him!', 'Scratch one bandit! Woohoo!', "Ha! He's toast!", 'Kill confirmed! Yes!', "Yeah! That one's not coming back!"], { key: 'wingKill', cooldown: 7, mood: 'cheer' });
      return;
    }
    this.player.score += CONFIG.enemyFighter.score;
    this.kills.fighters++;
    this.hud.message('Jäger zerstört +' + CONFIG.enemyFighter.score, 1.2, 'good');
    if (Math.random() < 0.6) {
      const w = this.bluePilot();
      if (w) this.radio.say(w.name, ['Whoa! Nice shot, lead!', 'Great kill, Blue 1!', "Yes! That's how it's done, lead!", 'Beautiful! Good hit, lead!'], { key: 'playerKill', cooldown: 14, mood: 'cheer' });
    }
  }

  onWingmanDestroyed(w) {
    if (Math.random() < 0.5) {
      w.wrecked = true;
      this.wrecks.push(new Wreck(this.scene, w.mesh, w.vel));
      this.effects.explosion(w.pos.clone(), 0.7, 'blue');
    } else this.effects.explosion(w.pos.clone(), 1.4, 'blue');
    this.audio.explosion(1.2, w.pos.distanceTo(this.camera.position));
    const left = this.wingmen.filter((x) => x.alive && x.squad === w.squad).length;
    if (w.squad === 'Blue') this.hud.message(w.name + ' abgeschossen! Staffel: ' + left + ' Flügelmänner übrig', 3, 'alert');
    else this.hud.message(w.name + ' (Staffel ' + w.squad + ') abgeschossen!', 2.5, 'alert');
    this.radio.say(w.name, ["I'm hit! I'm hit! I'm going down!",  "I can't hold her! I can't hold her! Ejecting!", 'No, no, no! Losing power! I\'m going down!', 'Mayday! Mayday! I\'m going in!'], { prio: 3, key: 'down' + w.name, cooldown: 30, mood: 'panic' });
    const mate = this.wingmen.find((x) => x.alive && x !== w && x.squad === w.squad && x.mode === 'fly');
    if (mate) this.radio.say(mate.name, ['No... we lost one. Damn it.', 'No! ' + w.name + ' is down!', 'We lost ' + w.name + '... damn it!', w.name + "'s gone... Watch yourselves out there."], { prio: 3, key: 'mateDown', cooldown: 4, mood: 'grim' });
  }

  // Flügelmann getroffen: Hilferuf, wenn ein Gegner hinter ihm sitzt, oder Meldung, dass der Schild weg ist
  onWingmanHit(w) {
    if (w.mode !== 'fly') return;
    if (w.shield <= 0 && !w.shieldWarned) {
      w.shieldWarned = true;
      this.radio.say(w.name, ['My shields are down! I need help here!', 'Shields gone! Shields gone! Taking hull damage!', "Shields are gone! I can't take much more of this!"], { prio: 2, key: 'shield' + w.name, cooldown: 30, group: 'hit', groupCooldown: 5, mood: 'urgent' });
      return;
    }
    if (w.shield > CONFIG.wingman.shield * 0.6) w.shieldWarned = false;
    const chaser = this.fighters.find((f) => f.alive && f.target === w && f.pos.distanceTo(w.pos) < 650);
    if (!chaser) return;
    this.radio.say(w.name, ['Taking fire! Taking fire! Somebody get this guy off me!', 'Under attack! Under attack! Please, help me!', "I've got one on my tail! I can't shake him! Help!", 'Taking fire! Taking fire! Somebody get this guy off me!', "He's all over me! Help! Somebody, help!"], { prio: 2, key: 'ua' + w.name, cooldown: 25, group: 'hit', groupCooldown: 7, mood: 'panic' });
  }

  // Kraftfeld am Ausgang eines Trägers schaltet ab bzw. wieder ein
  onForceField(k, open) {
    const d = k.center.distanceTo(this.camera.position);
    this.audio.forceField(open, d);
    if (open && this.player.alive && this.playerHangar === k && !this.fieldAnnounced) {
      this.fieldAnnounced = true;
      this.hud.message('Kraftfeld deaktiviert – Startbahn frei!', 2.5, 'good');
      this.radio.say(k.radioName + ' Control', ['Force field is down. Blue Squadron, you are clear to launch.', 'Shield door open. Good luck out there, Blue Squadron.'], { prio: 3, cls: 'control', mood: 'control', key: 'ffOpen', cooldown: 20 });
    }
  }

  // Ein Zerstörer schleust eine neue Staffel aus (Improvements 7)
  onEnemySquadLaunch(c) {
    if (c.squadCount > 1) this.hud.message('Galactic Empire: ' + c.name + ' schleust eine neue Staffel ' + c.squadName + ' aus (5 Jäger)', 3, 'warn');
  }

  // Ein Feindjäger hat den Hangar verlassen: der nächste eigene Pilot meldet die Rotte
  onEnemyLaunched(f) {
    const sq = f.squadName || 'Enemy';
    let rep = null;
    let bd = 4500;
    for (const w of this.wingmen) {
      if (!w.alive || w.mode !== 'fly') continue;
      const d = w.pos.distanceTo(f.pos);
      if (d < bd) {
        bd = d;
        rep = w;
      }
    }
    const lines = rep
      ? ["Bandits! Twelve o'clock, coming in hot!", 'Contact! Enemy squadron launching from the destroyer!', 'Seeing ' + sq + ' Squadron ahead!', 'Bandits! ' + sq + ' Squadron, coming in hot!', 'Contact! ' + sq + ' Squadron launching from the destroyer!', 'Heads up, ' + sq + ' Squadron inbound!']
      : [sq + ' Squadron launching from ' + f.cruiser.name.replace('Zerstörer', 'destroyer') + '.'];
    this.radio.say(rep ? rep.name : this.controlName(), lines, { key: 'spot' + sq, cooldown: 35, group: 'spot', groupCooldown: 8, cls: rep ? 'friend' : 'control', mood: rep ? 'tense' : 'control' });
  }

  onStationAttacked() {
    this.radio.say('Kranich Station', ['This is Kranich Station! We are under attack! Requesting immediate assistance!', 'Kranich Station to all Alliance fighters! Imperial bombers on our hull! We need help, now!'], { prio: 2, key: 'station', cooldown: 35, cls: 'control', mood: 'alarm' });
  }

  // ---------- Träger ----------
  onCarrierDamaged(k, level) {
    const pct = Math.max(0, Math.round((100 * k.hp) / k.maxHp));
    this.hud.message(k.name + ' unter Beschuss der Zerstörer! Rumpf ' + pct + ' %', 3, 'alert', 'carrierHit' + k.name);
    if (level === 0) {
      this.radio.say(k.radioName, ["We're taking heavy fire from the destroyers!", k.radioName + ' here, we are under heavy bombardment!', 'Direct hit on our hull! Get those destroyers off us!'], { prio: 2, key: 'carrierHit' + k.name, cooldown: 25, cls: 'control', mood: 'alarm' });
    } else {
      const word = ['', 'seventy-five', 'fifty', 'twenty-five'][level];
      this.radio.say(k.radioName, ['Hull integrity at ' + word + ' percent! We cannot take much more of this!', k.radioName + ' hull at ' + word + ' percent! Take out those destroyers!'], { prio: 3, cls: 'alert', mood: 'urgent' });
    }
  }

  onCarrierDestroyed(k) {
    this.kills.carriersLost++;
    for (let i = 0; i < 6; i++) this.effects.explosion(k.randomHullPoint(new THREE.Vector3()), 6);
    this.effects.explosion(k.center.clone(), 10);
    this.audio.explosion(5, k.center.distanceTo(this.camera.position) * 0.5);
    k.darken();
    this.hud.message(k.name.toUpperCase() + ' ZERSTÖRT! Der Hangar ist verloren.', 5, 'alert');
    this.radio.say(k.radioName, ["This is " + k.radioName + "... we're breaking up! Abandon ship!", k.radioName + ' is going down! All hands, abandon ship! Abandon ship!'], { prio: 3, cls: 'alert', mood: 'panic' });
    const w = this.wingmen.find((x) => x.alive && x.mode === 'fly');
    if (w) this.radio.say(w.name, ['Oh no... We lost the ' + k.radioName + '.', 'No! No... The ' + k.radioName + ' is gone.'], { prio: 3, mood: 'grim' });
    // Wer im Hangar steht, geht mit unter
    if (this.player.alive && this.playerHangar === k && k.hull.inHangar(this.player.pos)) this.killPlayer('Mit dem Träger zerstört');
    const lost = [];
    for (const x of this.wingmen) {
      if (x.alive && x.home === k && (x.mode === 'docked' || x.mode === 'launchWait' || x.mode === 'launch')) {
        x.alive = false;
        lost.push(x.name);
        this.effects.explosion(x.pos.clone(), 1, 'blue');
      }
    }
    if (lost.length) this.hud.message('Im Hangar verloren: ' + lost.join(', '), 4, 'alert');
  }

  // Staffeljäger aus dem Hangar eines Trägers starten (Blue: Rufzeichen ab Blue 2, der Spieler ist Blue 1)
  spawnSquadFighter(k, slot, delay, squad = k.squad) {
    const used = new Set(this.wingmen.filter((w) => w.alive && w.squad === squad).map((w) => w.name));
    let n = squad === 'Blue' ? 2 : 1;
    while (used.has(squad + ' ' + n)) n++;
    const w = new Wingman(this.scene, squad === 'Blue' ? n - 2 : n - 1, squad, k, squad + ' ' + n);
    const s = this.carrierSpawn(slot % 5, k);
    w.dock(s.pos, s.dir, s.dir.clone());
    w.launch(delay);
    this.wingmen.push(w);
    return w;
  }

  // Heimatträger einer Staffel: der eigene, sonst irgendein intakter Träger
  squadHome(squad) {
    const own = this.carriers.find((c) => c.squad === squad && c.alive && c.arrived);
    return own || this.carriers.find((c) => c.alive && c.arrived) || null;
  }

  // Nachschub (Improvements 7): Ist eine Staffel ganz ausgelöscht, startet nach kurzer Pause eine neue
  // aus der Jägerreserve (insgesamt CONFIG.friendlyPool.total eigene Jäger)
  updateSquadReserve(dt) {
    const P = CONFIG.friendlyPool;
    for (const squad of ['Blue', 'Red']) {
      if (!this.squadWave[squad]) continue; // Red erst, wenn die Zitadelle eingetroffen ist
      if (squad === 'Blue' && !this.squadLaunched) continue; // erste Blue-Staffel steht noch im Hangar
      const active = this.wingmen.some((w) => w.alive && w.squad === squad);
      if (active) {
        this.squadRelaunch[squad] = P.relaunchDelay;
        continue;
      }
      if (this.poolLeft <= 0) continue;
      const k = this.squadHome(squad);
      if (!k) continue;
      this.squadRelaunch[squad] -= dt;
      if (this.squadRelaunch[squad] > 0) continue;
      const n = Math.min(P.squadSize[squad], this.poolLeft);
      this.poolLeft -= n;
      this.squadWave[squad]++;
      const names = [];
      for (let i = 0; i < n; i++) names.push(this.spawnSquadFighter(k, squad === 'Blue' ? i + 1 : i, 0.5 + i * P.launchGap, squad).name);
      this.hud.message(k.name + ': neue Staffel ' + squad + ' startet (' + names.length + ' Jäger) – Reserve: ' + this.poolLeft, 3.5, 'good');
      this.radio.say(k.radioName + ' Control', ['Replacement squadron launching. Get out there!', squad + ' Squadron, replacements are away. Good luck.'], { prio: 2, key: 'relaunch' + squad, cooldown: 10, cls: 'control', mood: 'control' });
    }
  }

  // ---------- Austritt aus dem Subraum ----------
  updateArrivals(dt) {
    for (const it of this.incoming) {
      if (this.time >= it.at) {
        it.started = true;
        this.startJump(it.obj, it.kind);
      }
    }
    this.incoming = this.incoming.filter((it) => !it.started);
    const T = CONFIG.cruiser.jumpTime;
    for (const j of this.jumps) {
      j.t += dt;
      const e = Math.min(1, j.t / T);
      const k = 1 - e;
      const g = j.obj.group;
      // Schießt aus dem Subraum heran, gestreckt, und bremst auf den letzten Metern hart ab
      g.position.copy(j.final).addScaledVector(j.fwd, -j.L * k * k * k);
      g.scale.set(j.s, j.s, j.s * (1 + 12 * k * k));
      g.updateMatrixWorld(true);
      if (e >= 1) {
        g.scale.setScalar(j.s);
        g.position.copy(j.final);
        j.done = true;
        this.finishJump(j.obj, j.kind);
      }
    }
    this.jumps = this.jumps.filter((j) => !j.done);
  }

  startJump(obj, kind) {
    const g = obj.group;
    const final = g.position.clone();
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(g.quaternion);
    this.scene.add(g);
    this.jumps.push({ obj, kind, t: 0, final, fwd, s: g.scale.x, L: kind === 'cruiser' ? 6000 : 4000 });
    // Blitz vor dem Bug (in der Rumpfmitte würde ihn das Schiff selbst verdecken)
    this.effects.hyperspace(final.clone().addScaledVector(fwd, g.userData.radius * g.scale.x * 0.55), kind === 'cruiser' ? 60 : 45);
    this.audio.hyperspace(final.distanceTo(this.camera.position));
    if (kind === 'cruiser') {
      const left = this.incoming.filter((it) => it.kind === 'cruiser' && !it.started).length;
      const first = !this.cruisers.length && !this.jumps.some((j) => j.kind === 'cruiser' && j.obj !== obj);
      this.hud.message(CONFIG.factions.enemy + ': ' + obj.name + ' springt aus dem Subraum!' + (left ? ' (' + left + ' weitere erwartet)' : ''), 4, 'alert');
      this.radio.say(this.controlName(), first ? 'Warning! Enemy destroyer dropping out of subspace! Here they come!' : ['Contact! ' + obj.name.replace('Zerstörer', 'Destroyer') + ' coming out of subspace!', 'Heads up! Another destroyer just jumped in!'], { prio: 3, cls: 'alert', mood: 'alarm' });
    } else {
      this.hud.message(obj.name + ' springt aus dem Subraum – Staffel ' + obj.squad + ' startet!', 4, 'good');
      this.radio.say(obj.radioName, 'This is Alliance carrier ' + obj.radioName + ', out of subspace. ' + obj.squad + ' Squadron, launch!', { prio: 3, cls: 'control', mood: 'control' });
    }
  }

  finishJump(obj, kind) {
    if (kind === 'cruiser') {
      obj.syncTransform();
      obj.spawnTimer = 4 + Math.random() * 2;
      this.cruisers.push(obj);
      this.hulls.push(obj.hull);
    } else {
      obj.arrived = true;
      obj.hull.refresh();
      // Die Zerstörer nehmen wieder einen Träger ins Visier – fällt auch er, kommt die Warnung erneut
      this.stationTargetAnnounced = false;
      this.carriers.push(obj);
      this.hulls.push(obj.hull);
      const S = CONFIG.carriers.second;
      const n = Math.min(S.launchCount, this.poolLeft);
      this.poolLeft -= n;
      this.squadWave[obj.squad] = 1;
      for (let i = 0; i < n; i++) this.spawnSquadFighter(obj, i, 1 + i * 0.7);
      this.radio.say(obj.squad + ' 1', obj.squad + " Squadron launching! Hang on, Blue, we've got your back!", { prio: 2, mood: 'tense' });
    }
  }

  // ---------- Hauptgeschütze der Zerstörer ----------
  fireHeavySalvo(c, tgt) {
    const C = CONFIG.cruiser;
    let muzzle = null;
    for (let i = 0; i < C.gunSalvo; i++) {
      muzzle = c.gunWorld(Math.floor(Math.random() * c.gunMounts.length), new THREE.Vector3());
      const aim = tgt.type === 'carrier' ? tgt.randomHullPoint(_v2) : hullAimPoint(tgt.hull, _v2);
      const dist = aim.distanceTo(muzzle);
      const dir = aim.sub(muzzle).normalize();
      dir.x += (Math.random() - 0.5) * 0.006;
      dir.y += (Math.random() - 0.5) * 0.006;
      dir.z += (Math.random() - 0.5) * 0.006;
      dir.normalize();
      const it = this.heavyShots.fire(muzzle, dir, C.gunSpeed, dist / C.gunSpeed + 1.5, C.gunDamage, 'heavy');
      it.shooter = c;
      this.effects.flash(muzzle, 6, 0xffb070, 0xff9050);
    }
    this.audio.heavyCannon(muzzle.distanceTo(this.camera.position));
  }

  heavyImpact(b) {
    this.effects.explosion(b.clone(), 2.4);
    this.audio.explosion(2, b.distanceTo(this.camera.position));
  }

  heavyCollisions() {
    const p = this.player;
    const C = CONFIG.cruiser;
    const mid = _v3;
    const hits = (h, a, b) => h.pointInside(b, 3) || h.pointInside(mid.addVectors(a, b).multiplyScalar(0.5), 3);
    for (const l of this.heavyShots.items) {
      if (!l.active) continue;
      const a = l.prev;
      const b = l.mesh.position;
      if (p.alive && !this.playerInOwnHangar && segmentSphere(a, b, p.pos, p.radius + 3)) {
        this.damagePlayer(C.gunDamageFighter, a);
        this.heavyImpact(b);
        this.heavyShots.kill(l);
        continue;
      }
      let hit = false;
      for (const w of this.wingmen) {
        if (w.alive && w.mode === 'fly' && segmentSphere(a, b, w.pos, w.radius + 3)) {
          w.damage(C.gunDamageFighter, this);
          hit = true;
          break;
        }
      }
      if (!hit) {
        for (const k of this.carriers) {
          if (k.arrived && hits(k.hull, a, b)) {
            if (k.alive) k.damage(l.damage, this, b);
            hit = true;
            break;
          }
        }
      }
      if (!hit && this.station && this.station.hull.near(b, 50) && hits(this.station.hull, a, b)) {
        if (this.station.alive) this.station.damage(l.damage * C.gunStationMul, this, b);
        hit = true;
      }
      if (!hit) {
        const own = l.shooter && l.shooter.hull;
        for (const h of this.hulls) {
          if (h !== own && hits(h, a, b)) {
            hit = true;
            break;
          }
        }
      }
      if (hit) {
        this.heavyImpact(b);
        this.heavyShots.kill(l);
      }
    }
  }

  // Sitzt ein Feindjäger dem Spieler im Nacken? Dann warnt ein Flügelmann
  checkTail(dt) {
    this.tailCheck -= dt;
    if (this.tailCheck > 0) return;
    this.tailCheck = 1.5;
    const p = this.player;
    if (!p.alive || this.playerInOwnHangar) return;
    const fwd = p.forward(_v1);
    for (const f of this.fighters) {
      if (!f.alive || f.target !== p) continue;
      const to = _v2.subVectors(f.pos, p.pos);
      const d = to.length();
      if (d < 650 && to.dot(fwd) / d < -0.7) {
        const w = this.bluePilot(p.pos);
        if (w) this.radio.say(w.name, ["Lead! You've got a bandit on your tail!", 'Lead, check six! Check six! Bandit behind you!', 'Lead, break left! Break left! One on your six!'], { prio: 2, key: 'tail', cooldown: 22, mood: 'urgent' });
        return;
      }
    }
  }

  onSubsystemDestroyed(s) {
    const c = s.cruiser;
    const C = CONFIG.cruiser;
    this.kills.subsystems++;
    this.effects.explosion(s.worldPos.clone(), s.kind === 'bridge' ? 6 : 3.5);
    this.audio.explosion(2.5, s.worldPos.distanceTo(this.camera.position));
    if (this.player.target === s) this.player.target = null;
    const w = this.bluePilot();
    if (s.kind === 'shield') {
      if (s.object) s.object.visible = false;
      this.player.score += C.shieldGenScore;
      if (c.shieldGens.every((g) => !g.alive)) {
        this.hud.message('Schilde von ' + c.name + ' sind unten – Brücke und Hangar sind jetzt angreifbar!', 3.5, 'good');
        this.radio.say(w ? w.name : this.controlName(), ['Shields are down! Bridge and hangar are exposed!', 'Their shields just failed! Hit the bridge!'], { prio: 2, cls: w ? 'friend' : 'control', mood: 'tense' });
        if (c.bridge && c.bridge.alive) {
          const t = this.player.target;
          if (!t || !t.alive || t === c || (t.cruiser === c && (t.kind === 'shield' || t.type === 'reactor'))) this.player.target = c.bridge;
        }
      } else this.hud.message('Schildgenerator zerstört +' + C.shieldGenScore + ' – noch einer!', 2.5, 'good');
    } else if (s.kind === 'hangar') {
      c.hangarDestroyed = true;
      this.player.score += C.hangarScore;
      this.hud.message('Hangar von ' + c.name + ' zerstört +' + C.hangarScore + ' – dort starten keine Jäger mehr!', 3.5, 'good');
      if (w) this.radio.say(w.name, ['Ha! Their hangar is out! No more launches from that one!', 'Yes! That hangar is finished!'], { prio: 1, mood: 'cheer' });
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
      const sp = fireProxy((20 + Math.random() * 30) / c.group.scale.x);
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
    const w = this.bluePilot();
    if (cause === 'reactor') {
      this.hud.message('REAKTOR ZERSTÖRT! ' + c.name + ' explodiert – raus aus dem Hangar!', 3.5, 'alert');
      this.radio.say(w ? w.name : this.controlName(), ["Reactor's going critical! Get out of there, lead! Go, go, go!", "She's going to blow! Get out of that hangar! Now!"], { prio: 3, cls: w ? 'friend' : 'control', mood: 'urgent' });
    } else if (cause === 'bridge') {
      this.hud.message('BRÜCKE ZERSTÖRT! ' + c.name + ' ist führungslos und bricht auseinander!', 3.5, 'good');
      this.radio.say(w ? w.name : this.controlName(), ["Yes! Bridge is gone! She's breaking up!", 'Direct hit on the bridge! That destroyer is finished!'], { prio: 3, cls: w ? 'friend' : 'control', mood: 'cheer' });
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
    this.radio.say(this.controlName(), ['Confirmed kill on ' + c.name.replace('Zerstörer', 'destroyer') + '! Outstanding work!', 'Destroyer down! Great work, Blue Squadron!'], { prio: 2, cls: 'control', mood: 'cheer' });
    // Spieler im Hangar des Zerstörers? → mit in die Luft gejagt
    if (this.player.alive && c.hull.inHangar(this.player.pos)) this.killPlayer('Mit dem Zerstörer explodiert');
    if (this.enemyHangar === c) this.enemyHangar = null;
    if (this.player.target === c || (this.player.target && this.player.target.cruiser === c)) this.player.target = null;
    // Sieg erst, wenn auch alle Feindjäger vernichtet sind (siehe checkVictory)
  }

  // Sieg: alle Zerstörer (auch die noch nicht eingetroffenen) und alle Feindjäger vernichtet
  checkVictory() {
    if (this.pendingEnd) return;
    const destroyersLeft = this.incoming.some((it) => it.kind === 'cruiser') || this.jumps.some((j) => j.kind === 'cruiser') || this.cruisers.some((c) => c.alive);
    if (destroyersLeft) return;
    const n = this.fighters.filter((f) => f.alive).length;
    if (n === 0) {
      this.endTimer = 6;
      this.pendingEnd = 'victory';
      this.hud.message('Alle feindlichen Schiffe vernichtet – Mission erfüllt!', 5, 'good');
      this.radio.say(this.controlName(), ['All hostiles eliminated! Outstanding work, Blue Squadron!'], { prio: 3, cls: 'control', mood: 'cheer' });
    } else if (!this.destroyersDownAnnounced) {
      this.destroyersDownAnnounced = true;
      this.hud.message('Alle Zerstörer vernichtet – erledige die restlichen ' + n + ' Feindjäger!', 5, 'good');
      this.radio.say(this.controlName(), 'All destroyers are down! Clean up the remaining fighters!', { prio: 3, cls: 'control', mood: 'tense' });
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
    c.removeBow();
    this.hulls = this.hulls.filter((h) => h !== c.hull);
  }

  // Shader für das Auseinanderbrechen vorab im Hintergrund übersetzen (sonst ~0,8 s Standbild beim Bruch):
  // eine Probekopie des Bugs mit Schnittebene, für beide Renderwege (direkt und über den Composer)
  // Die Programme hängen an der Zahl der Punktlichter – je neuer Zahl einmal übersetzen.
  prepareBreakShaders(c) {
    const probe = c.makeBreakProbe();
    let lights = 0;
    this.scene.traverseVisible((o) => {
      if (o.isPointLight) lights++;
    });
    if (c.probeLightCounts.has(lights)) return;
    c.probeLightCounts.add(lights);
    const r = this.renderer;
    const prev = r.getRenderTarget();
    try {
      // Zustände nach dem Bruch: Glühen ohne Leuchttextur, später beim Ausblenden transparent
      for (const m of c.probeMaterials) if (m.isMeshStandardMaterial) m.emissiveMap = null;
      for (const transparent of [false, true]) {
        for (const m of c.probeMaterials) {
          m.transparent = transparent;
          m.needsUpdate = true;
        }
        for (const target of [this.composer.renderTarget1]) {
          r.setRenderTarget(target);
          r.compileAsync(probe, this.camera, this.scene).catch(() => {});
        }
      }
    } catch (e) {
      console.warn('Vorab-Übersetzung für den Bruch fehlgeschlagen', e);
    }
    r.setRenderTarget(prev);
  }

  // Explosion am Rumpf eines sterbenden Zerstörers mit Trümmern, die ins All fliegen
  wreckBlast(c, p, size, nDebris, small = false) {
    this.effects.explosion(p, Math.min(size, 5));
    this.effects.flash(p, Math.max(22, size * 14), 0xffe6b0, 0x3a2418, 1.7);
    this.effects.flash(p, Math.max(12, size * 7), 0xff4a14, 0x2a1408, 1.05);
    this.audio.explosion(Math.min(4.2, 1.2 + size * 0.35), p.distanceTo(this.camera.position) * 0.5);
    if (nDebris > 0) {
      if (small) this.debris.spawn(p, c.vel || null, nDebris, 4, 10 + size * 2, 30 + size * 6);
      else this.debris.spawn(p, c.vel || null, nDebris, 8, 30 + size * 8, 70 + size * 18);
    }
    const up = downDir(p, _v2).multiplyScalar(-1);
    up.x += (Math.random() - 0.5) * 0.4;
    up.z += (Math.random() - 0.5) * 0.4;
    const k = small ? 0.6 : 1; // Kettenreaktion: kleinere Rauchballen, die Säulen kommen von den Brandherden
    this.dust.puff(p, up.multiplyScalar(16 + Math.random() * 22), (70 + size * 18) * k, 8, 0x121418, 0.72);
    this.dust.puff(p, up.clone().multiplyScalar(6), (36 + size * 8) * k, 5.5, 0x3a3028, 0.4);
  }

  // Erster Treffer auf den Reaktor: Folgeexplosionen im Hangar
  onReactorHit(c) {
    for (let i = 0; i < 2; i++) this.wreckBlast(c, c.hullPointNear(c.reactor.worldPos, 160, new THREE.Vector3()), 2.5, 3);
  }

  // Reaktor zerstört, Wrack bekommt Schlagseite und sinkt
  onCruiserSinking(c) {
    this.hud.message(c.name + ' ist manövrierunfähig und sinkt langsam auf den Planeten!', 4, 'alert');
    this.radio.say(this.controlName(), ["She's dead in space! " + c.name.replace('Zerstörer', 'Destroyer') + ' is falling toward the planet!', 'Destroyer is losing altitude — she is going down into the atmosphere!'], { prio: 2, cls: 'control', mood: 'tense' });
  }

  // Glühendes Wrack bricht in der Atmosphäre auseinander
  onCruiserBreakup(c) {
    const R = CONFIG.cruiser.reactorDeath;
    // Explosionen entlang der Bruchstelle, Trümmerregen
    const inv = c.group.matrixWorld;
    for (let i = 0; i < 9; i++) {
      const p = new THREE.Vector3((Math.random() - 0.5) * 150, (Math.random() - 0.5) * 50, R.cutZ + (Math.random() - 0.5) * 30).applyMatrix4(inv);
      this.effects.explosion(p, 7 + Math.random() * 5);
    }
    const mid = new THREE.Vector3(0, 0, R.cutZ).applyMatrix4(inv);
    this.effects.explosion(mid, 14);
    this.debris.spawn(mid, c.vel, 30, 10, 45, 140);
    this.audio.explosion(5, mid.distanceTo(this.camera.position) * 0.4);
    this.hulls = this.hulls.filter((h) => h !== c.hull);
    this.hud.message(c.name + ' bricht glühend auseinander!', 3.5, 'good');
    const w = this.bluePilot();
    this.radio.say(w ? w.name : this.controlName(), ["Whoa! Look at that! She's breaking apart!", 'Woohoo! She just broke in half! What a sight!'], { prio: 2, cls: w ? 'friend' : 'control', mood: 'cheer' });
  }

  // ---------- Schadensmodell der Jäger (Spieler, Flügelmänner, Feinde) ----------
  // zone: 0–3 Flügelviertel, 'nose' | 'body' | 'tail'; impact: Aufprallgeschwindigkeit in m/s senkrecht zur Fläche
  jetImpact(ship, zone, impact, point, normal = null) {
    const D = CONFIG.damage;
    const dm = ship.dmg;
    if (!dm || !ship.alive || impact < D.minImpact || dm.lastImpact + D.cooldown > this.time) return false;
    if (ship.mode === 'docked') return false;
    dm.lastImpact = this.time;
    const over = impact - D.minImpact;
    let hull = Math.min(D.hullMax, over * D.hullPerSpeed);
    let breaks = false;
    if (typeof zone === 'number') {
      dm.wingHp[zone] -= over * D.wingPerSpeed;
      hull *= D.wingSpill;
      breaks = dm.hasWings && !dm.broken[zone] && (impact >= D.wingBreakSpeed || dm.wingHp[zone] <= 0);
    } else {
      dm.zoneDmg[zone] += hull;
      if (zone === 'tail') dm.recompute();
    }
    this.effects.sparks(point.clone(), 0xffd080, 10 + Math.min(20, Math.round(over)));
    const isPlayer = ship === this.player;
    if (isPlayer) {
      this.structDamagePlayer(hull);
    } else if (ship.damage) {
      ship.damage(ship.team === 'enemy' ? Math.min(34, hull) : hull, this);
    }
    if (ship.alive !== false && breaks) this.breakWing(ship, zone, point, normal);
    return true;
  }

  // Strukturschaden durch Stöße: im eigenen Hangar direkt auf den Rumpf (der Schild ist dort ohnehin aus)
  structDamagePlayer(n) {
    const p = this.player;
    if (!p.alive || n <= 0) return;
    if (!this.playerInOwnHangar) {
      this.damagePlayer(n, p.pos);
      return;
    }
    p.lastDamage = this.time;
    this.hud.flashDamage();
    this.audio.hit(false);
    p.hull -= n;
    if (p.hull <= 0) this.killPlayer('Im Hangar zerschellt');
  }

  // Ein Flügelviertel bricht ab: Trümmerteil, Explosion, Meldung, Folgen (Kanone, Triebwerk, Zug) über ship.dmg
  breakWing(ship, i, point, normal = null) {
    const dm = ship.dmg;
    if (!dm || !dm.hasWings || dm.broken[i]) return;
    const D = CONFIG.damage;
    ship.mesh.updateMatrixWorld(true);
    this.spawnWingPiece(ship, i, normal);
    dm.breakWing(i);
    const at = point.clone();
    this.effects.explosion(at, 0.55);
    this.effects.sparks(at, 0xffe0a0, 30);
    this.debris.spawn(at, ship.vel || null, 3, 0.6, 1.6, 30);
    this.audio.explosion(0.9, at.distanceTo(this.camera.position) * 0.5);
    const isPlayer = ship === this.player;
    if (isPlayer) {
      this.hud.message(WING_NAMES[i] + ' abgebrochen!', 3.2, 'alert');
      const w = this.bluePilot(ship.pos);
      this.radio.say(w ? w.name : this.controlName(), ['Lead, your wing is gone! Easy on the stick!', 'Blue 1, you just lost a wing! Easy on the stick!', 'Lead, your wing is gone! You are pulling to one side!'], { prio: 3, key: 'wingLost', cooldown: 6, cls: w ? 'friend' : 'control', mood: 'urgent' });
    } else {
      this.hud.message(ship.name + ': ' + WING_NAMES[i] + ' abgebrochen!', 2.6, 'warn');
      this.radio.say(ship.name, ["I lost a wing! She's pulling hard!", 'My wing is gone! I can barely hold her!'], { prio: 2, key: 'wingLost' + ship.name, cooldown: 12, mood: 'panic' });
    }
    if (dm.count >= D.destroyAt) {
      if (isPlayer) this.killPlayer('Tragflächen abgerissen');
      else {
        ship.hull = 0;
        ship.hp = 0;
        ship.alive = false;
        if (this.onWingmanDestroyed) this.onWingmanDestroyed(ship);
      }
    }
  }

  spawnWingPiece(ship, i, normal = null) {
    const pv = ship.mesh.userData.wingPivots[i];
    const holder = new THREE.Group();
    holder.position.copy(ship.mesh.position);
    holder.quaternion.copy(ship.mesh.quaternion);
    holder.scale.copy(ship.mesh.scale);
    const part = pv.clone(true);
    part.visible = true;
    if (part.children[2]) part.children[2].visible = false; // Abgasstrahl
    holder.add(part);
    this.scene.add(holder);
    const side = pv.position.x > 0 ? 1 : -1;
    const out = new THREE.Vector3(side, 0, 0).applyQuaternion(ship.mesh.quaternion);
    if (normal && out.dot(normal) < 0) out.addScaledVector(normal, -out.dot(normal)).addScaledVector(normal, 0.5);
    const vel = ship.vel ? ship.vel.clone() : new THREE.Vector3();
    // an der Wand zurückprallen statt hindurchzufliegen
    if (normal) vel.addScaledVector(normal, -1.35 * vel.dot(normal));
    vel.multiplyScalar(0.7).addScaledVector(out, 9 + Math.random() * 6);
    vel.y += (pv.position.y > 0 ? 1 : -1) * (3 + Math.random() * 4);
    const spin = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(4).add(new THREE.Vector3(0, 0, -side * 2));
    this.wingPieces.push({ obj: holder, vel, spin, life: 9, smoke: 0 });
  }

  updateWingPieces(dt) {
    for (let k = this.wingPieces.length - 1; k >= 0; k--) {
      const w = this.wingPieces[k];
      w.life -= dt;
      w.obj.position.addScaledVector(w.vel, dt);
      w.vel.multiplyScalar(Math.max(0, 1 - 0.12 * dt));
      _q1.setFromEuler(_e1.set(w.spin.x * dt, w.spin.y * dt, w.spin.z * dt));
      w.obj.quaternion.multiply(_q1);
      w.smoke -= dt;
      if (w.smoke <= 0 && w.life > 1) {
        w.smoke = 0.05;
        this.effects.trail(w.obj.position, Math.random() < 0.4 ? 0xff9a40 : 0x6a6a70, 0.7);
      }
      if (w.life < 1) w.obj.scale.setScalar(Math.max(0.01, w.life));
      if (w.life <= 0) {
        this.scene.remove(w.obj);
        this.wingPieces.splice(k, 1);
      }
    }
    // Rauch/Funken an den Stümpfen beschädigter Jäger (Spieler und Flügelmänner)
    this.stumpTimer -= dt;
    if (this.stumpTimer <= 0) {
      this.stumpTimer = 0.09;
      const ships = [this.player, ...this.wingmen];
      for (const s of ships) {
        if (!s.alive || !s.dmg || s.dmg.count === 0 || s.mode === 'docked') continue;
        const pivs = s.mesh.userData.wingPivots;
        for (let i = 0; i < 4; i++) {
          if (!s.dmg.broken[i]) continue;
          _v2.copy(pivs[i].position);
          s.mesh.localToWorld(_v2);
          this.effects.trail(_v2, Math.random() < 0.3 ? 0xff9a40 : 0x707078, 0.6);
          if (Math.random() < 0.12) this.effects.sparks(_v2.clone(), 0xffd080, 3);
        }
      }
    }
  }

  clearWingPieces() {
    for (const w of this.wingPieces) this.scene.remove(w.obj);
    this.wingPieces.length = 0;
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
    if (p.hull < 35 && p.hull > 0) {
      const w = this.bluePilot(p.pos);
      this.radio.say(w ? w.name : this.controlName(), ["Lead, you're trailing smoke! Get back to the hangar!", 'Lead, your hull is in bad shape! Head home for repairs!'], { prio: 2, key: 'lowHull', cooldown: 45, cls: w ? 'friend' : 'control', mood: 'urgent' });
    }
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
    const w = this.bluePilot(p.pos);
    if (w) this.radio.say(w.name, ['Lead is down! Lead is down!', 'Blue 1 is hit! No! Lead is gone!'], { prio: 3, key: 'leadDown', cooldown: 5, mood: 'panic' });
    if (p.lives > 0) {
      this.respawnTimer = 3.5;
      const home = this.carriers.some((c) => c.alive && c.arrived);
      this.hud.message('Neuer Jäger startet ' + (home ? 'aus dem Hangar' : 'bei der Station') + '… (' + p.lives + ' übrig)', 3.5);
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
      this.effects.update(dt, this.camera);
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
      p.groundY = this.playerInOwnHangar && this.playerHangar ? this.playerHangar.groundY() : null;
      p.updateFlight(dt, input, this.settings);
      // Kollision mit Rümpfen (im eigenen Hangar und in der Schneise vor dem Ausgang mit kleinerem Radius:
      // der Jäger rollt bzw. fliegt knapp über dem Boden und darf nicht an der Schwelle hängen bleiben)
      const low = this.playerInOwnHangar || this.carriers.some((k) => k.alive && k.nearDoor(p.pos));
      const pr = low ? Math.min(p.radius, 2.6) : p.radius;
      // Schadensmodell: Flügel gegen Wände, danach die Rumpfkugel (Zone aus der Wandnormalen); Aufprall = Tempo
      // senkrecht zur Fläche, sanftes Rollen/Streifen bleibt unter der Schwelle
      p.mesh.updateMatrixWorld();
      wingContacts(p, this, p.vel);
      for (const h of this.hulls) {
        const n = h.pushOut(p.pos, pr);
        if (n) {
          const impact = Math.max(0, -p.vel.dot(n));
          if (impact >= CONFIG.damage.minImpact) {
            this.jetImpact(p, zoneFromNormal(p, n), impact, _v1.copy(p.pos).addScaledVector(n, -pr), n);
          } else if (impact > 5) {
            this.effects.sparks(p.pos.clone(), 0xffd080, 4);
          }
          if (impact > 4) p.speed *= 0.55;
        }
      }
      // Hallenboden/-decke: hartes Aufsetzen oder Anstoßen
      if (p.groundHit > 0) {
        if (p.groundHit >= CONFIG.damage.floorImpact) this.jetImpact(p, 'body', p.groundHit, p.pos.clone());
        p.groundHit = 0;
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
      this.playerHangar = this.carriers.find((k) => k.arrived && k.inHangar(p.pos)) || null;
      this.playerInOwnHangar = !!this.playerHangar;
      if (this.playerInOwnHangar) this.serviceInHangar(dt, !wasInOwn);
      for (const c of this.cruisers) {
        if (!c.alive || !c.blocksHangar(p.pos)) continue;
        if (p.speed > 10) {
          this.effects.sparks(p.pos.clone(), 0x60b0ff, 12);
          this.hud.message('Hangarschild hält – erst beide Schildgeneratoren!', 1.8, 'warn', 'hangarShield');
        }
        p.speed *= 0.45;
        p.vel.multiplyScalar(0.45);
      }
      const prevBay = this._bayHint;
      this._bayHint = null;
      for (const c of this.cruisers) {
        if (c.alive && c.hull.inHangar(p.pos)) this._bayHint = c;
      }
      // Tunnel mit Ausflug nach vorn. Hinein nur, wenn das Kraftfeld gefallen ist.
      if (this._bayHint && this._bayHint !== prevBay) {
        this.hud.message('Hangar von ' + this._bayHint.name + ' – die Jäger starten nach vorn hinaus. Die Brücke zerstört den Zerstörer!', 3.4, 'alert');
      }
      this.enemyHangar = null;
      this.setInsideHangarView(this.playerInOwnHangar ? this.playerHangar : null);
      this.updateReturnHint(dt);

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
          this.radio.say(this.controlName(), ['New fighter is ready, Blue 1. Good hunting.', 'Blue One, your replacement fighter is ready. Get back out there!'], { key: 'respawn', cooldown: 10, cls: 'control', mood: 'control' });
        }
      }
    }

    // Staffel rollt los, sobald der Anführer anrollt (oder den Hangar verlässt) – versetzt nacheinander
    if (!this.squadLaunched && p.alive && (!this.playerInOwnHangar || !p.onGround)) {
      this.squadLaunched = true;
      const docked = this.wingmen.filter((w) => w.alive && w.squad === 'Blue' && w.mode === 'docked');
      docked.forEach((w, i) => w.launch(0.8 + i * CONFIG.taxi.wingStagger));
      if (docked.length) {
        this.hud.message(docked.map((w) => w.name).join(', ') + ': Starten – wir folgen dir, Anführer!', 3, 'good');
        this.radio.say(docked[0].name, [docked[0].name + ', launching. Right behind you, lead.', 'Blue Squadron, all wings launching. Form up on lead!'], { prio: 1, mood: 'calm' });
      }
    }
    for (const w of this.wingmen) if (w.alive) w.update(dt, this);
    if (this.station) this.station.update(dt);
    for (const k of this.carriers) k.update(dt, this);
    this.updateArrivals(dt);
    this.updateSquadReserve(dt);
    this.checkTail(dt);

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
    this.heavyShots.update(dt);
    this.collisions();
    this.heavyCollisions();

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

    this.checkVictory();
    this.radio.update(dt);
    this.effects.update(dt, this.camera);
    this.debris.update(dt);
    this.updateWingPieces(dt);
    this.dust.update(dt);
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
    const squad = this.wingmen.filter((w) => w.alive && w.squad === 'Blue');
    const ACK = {
      attack: ['Copy, engaging your target.', 'Roger, moving on your target!', 'On it, lead!'],
      free: ['Copy that, weapons free!', 'Roger, breaking off. Hunting bandits!'],
      cover: ["Copy, I'm on your wing.", 'Forming up on you, lead.', 'Copy, covering you.', "Roger, I'm on your wing."],
      defend: ['Copy, moving to defend the station.', 'Roger, heading for Kranich Station.'],
    };
    const give = (order, target, text) => {
      for (const w of squad) {
        w.order = order;
        w.orderTarget = target;
        w.retarget = 0;
        if (order !== 'attack') w.target = null;
      }
      this.hud.message(text, 2.5, 'good', 'squadCmd');
      this.audio.lock();
      const w = squad.find((x) => x.mode === 'fly');
      if (w) this.radio.say(w.name, ACK[order], { prio: 2, key: 'ack', cooldown: 1.5, mood: 'calm' });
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

  // Rückflug-Hinweis: wenig Munition oder angeschlagen und ein eigener Träger in der Nähe → Weg zur offenen Bucht zeigen
  updateReturnHint(dt) {
    const p = this.player;
    this._returnHintCd = (this._returnHintCd || 0) - dt;
    if (this.playerInOwnHangar || this._returnHintCd > 0 || this.time < 20) return;
    const weak = p.missiles <= 2 || p.hull < 45;
    if (!weak) return;
    let best = null;
    for (const k of this.carriers) {
      if (!k.alive || !k.arrived) continue;
      const d = k.center.distanceTo(p.pos);
      if (!best || d < best.d) best = { k, d };
    }
    if (!best || best.d > 2500) return;
    this._returnHintCd = 30;
    this.hud.message('Rückflug: Steuerbordflanke von ' + best.k.name + ', mittlere Bucht – das Kraftfeld öffnet sich beim Anflug (Aufmunitionieren & Reparatur).', 5, 'good');
    this.radio.say(best.k.radioName + ' Control', ['Blue Leader, the middle starboard bay is open for you. Come on in to rearm.', 'Bay is clear. Bring her in for resupply, Blue Leader.'], { prio: 2, cls: 'control', mood: 'control', key: 'returnHint', cooldown: 60 });
  }

  serviceInHangar(dt, entered) {
    const p = this.player;
    // Aufmunitionieren nur, wenn der Jäger auf dem Fahrwerk am Hallenboden steht (Improvements 6)
    const needAmmo = p.missiles < CONFIG.missile.max || p.countermeasures < CONFIG.countermeasure.max;
    if (p.onGround && needAmmo) {
      p.missiles = CONFIG.missile.max;
      p.countermeasures = CONFIG.countermeasure.max;
      this.audio.refill();
      this.hud.message('Hangar: Raketen und Täuschkörper aufmunitioniert (' + CONFIG.missile.max + '/' + CONFIG.missile.max + ')', 2.5, 'good');
    } else if (entered && this.time > 3) {
      this.hud.message(needAmmo ? 'Im Hangar – Gas ganz weg und knapp über dem Boden landen, um aufzumunitionieren' : 'Im Hangar des Trägers – Schiff wird gewartet', 3);
    }
    p.shield = p.maxShield;
    // Reparatur erst nach kurzer Ruhe nach dem letzten Stoß: Rumpf und fehlende Flügel (einer nach dem anderen)
    const D = CONFIG.damage;
    if (this.time - p.dmg.lastImpact > D.repairDelay && p.speed < 6) {
      p.hull = Math.min(CONFIG.player.hullMax, p.hull + 30 * dt);
      if (p.dmg.count > 0) {
        p.dmg.repairTimer -= dt;
        if (p.dmg.repairTimer <= 0) {
          const i = p.dmg.repairOne();
          p.dmg.repairTimer = D.repairStep;
          if (i >= 0) {
            this.hud.message(WING_NAMES[i] + ' angebaut' + (p.dmg.count ? '' : ' – Jäger vollständig repariert'), 2.2, 'good');
            this.audio.refill();
          }
        }
      } else p.dmg.zoneDmg.nose = p.dmg.zoneDmg.body = p.dmg.zoneDmg.tail = 0;
    }
    p.heat = Math.max(0, p.heat - 60 * dt);
  }

  // Treffer eines eigenen Lasers (Spieler oder Flügelmann). Gibt true zurück, wenn der Bolzen verbraucht ist.
  friendlyLaserHit(l, fromPlayer) {
    const a = l.prev;
    const b = l.mesh.position;
    for (const f of this.fighters) {
      if (f.alive && segmentSphere(a, b, f.pos, f.radius + 0.5)) {
        if (!fromPlayer && f.hp <= l.damage) {
          f.killedByWing = true;
          f.killedBy = l.shooter || null;
        }
        f.damage(l.damage, this);
        this.effects.sparks(b.clone(), 0x80e8ff, 8);
        this.audio.impact(b.distanceTo(this.camera.position));
        return true;
      }
    }
    for (const c of this.cruisers) {
      if (!c.alive || !c.hull.near(b, 40)) continue;
      const doorHit = c.shieldStopsShot(a, b);
      if (doorHit) {
        this.effects.sparks(doorHit, 0x60b0ff, 10);
        if (fromPlayer) this.hud.message('Hangarschild hält – zerstöre zuerst beide Schildgeneratoren!', 2, 'warn', 'hangarShield');
        return true;
      }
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
        if (fromPlayer) this.hud.message('Der Reaktor hält – erst beide Schildgeneratoren, dann die Brücke!', 2, 'warn', 'reactorHold');
        return true;
      }
      if (c.hull.pointInside(b)) {
        c.damage(fromPlayer ? 2 : 1, this, fromPlayer);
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
          for (const c of this.cruisers) {
            if (!c.alive) continue;
            const sh = c.shieldStopsShot(l.prev, b);
            if (sh) {
              this.effects.sparks(sh, 0x60b0ff, 6);
              hit = true;
              break;
            }
          }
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
      let door = false;
      for (const c of this.cruisers) {
        if (!c.alive) continue;
        const hit = c.shieldStopsShot(a, b);
        if (hit) {
          this.hud.message('Hangarschild hält – zerstöre zuerst beide Schildgeneratoren!', 2, 'warn', 'hangarShield');
          this.effects.sparks(hit, 0x60b0ff, 14);
          this.explodeMissile(m, hit);
          door = true;
          break;
        }
      }
      if (door || !m.alive) continue;
      // Reaktor: Treffer, aber kein Untergang. Der Zerstörer fällt nur über Schilde und Brücke.
      for (const c of this.cruisers) {
        if (!c.alive || !c.reactor.alive) continue;
        if (segmentSphere(a, b, c.reactor.worldPos, c.reactor.radius + 1)) {
          c.reactor.damage(CONFIG.missile.damage, this);
          this.explodeMissile(m, b);
          break;
        }
      }
      if (!m.alive) continue;
      for (const t of this.allTargets()) {
        if (t.type === 'cruiser') continue;
        const tp = t.getWorldPos(_v1);
        if (segmentSphere(a, b, tp, t.radius + 1.5)) {
          t.damage(this.missileDamage(t), this);
          this.explodeMissile(m, b);
          break;
        }
      }
      if (!m.alive) continue;
      for (const c of this.cruisers) {
        if (c.alive && c.hull.pointInside(b)) {
          c.damage(CONFIG.missile.damage * 0.8, this, true);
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

    // Jäger gegen Jäger und gegen den Spieler: jedes Anstoßen kostet Hülle
    const bumpers = [];
    if (p.alive && !this.playerInOwnHangar) bumpers.push(p);
    for (const w of this.wingmen) if (w.alive && w.mode !== 'docked' && w.mode !== 'launchWait' && w.mode !== 'launch') bumpers.push(w);
    for (const f of this.fighters) if (f.alive && f.mode !== 'launch') bumpers.push(f);
    for (let i = 0; i < bumpers.length; i++) {
      for (let j = i + 1; j < bumpers.length; j++) this.ramShips(bumpers[i], bumpers[j]);
    }
  }

  ramShips(a, b) {
    const ra = a.radius || 4.5;
    const rb = b.radius || 4.5;
    const d = a.pos.distanceTo(b.pos);
    const min = ra + rb;
    if (d >= min || d < 0.05) return;
    const n = _v1.subVectors(a.pos, b.pos).multiplyScalar(1 / d);
    const push = (min - d) * 0.55;
    a.pos.addScaledVector(n, push);
    b.pos.addScaledVector(n, -push);
    const rel = Math.abs((a.speed || 0) - (b.speed || 0));
    if ((a._bumpAt || 0) + 0.45 > this.time || (b._bumpAt || 0) + 0.45 > this.time) {
      a.speed *= 0.92;
      b.speed *= 0.92;
      return;
    }
    a._bumpAt = b._bumpAt = this.time;
    const dmg = Math.min(42, 7 + rel * 0.22);
    const hurt = (s, from) => {
      if (s === this.player) this.damagePlayer(dmg, from);
      else if (s.damage) s.damage(dmg, this);
      s.speed *= 0.65;
    };
    hurt(a, b.pos);
    hurt(b, a.pos);
    this.effects.sparks(a.pos.clone().add(b.pos).multiplyScalar(0.5), 0xffe0a0, 16);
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
    this.keepCameraInHall();
  }

  // Im Hangar die Verfolgerkamera innerhalb der Halle halten (am Heckschott läge sie sonst hinter der Wand)
  keepCameraInHall() {
    const k = this.playerInOwnHangar ? this.playerHangar : null;
    if (!k || this.cameraMode === 'cockpit') return;
    const box = k.group.userData.hangar;
    if (!box) return;
    const l = k.hull.toLocal(this.camera.position, _v3);
    const m = 2.5;
    const minX = box.min.x + m;
    const y = Math.max(box.min.y + m, Math.min(box.max.y - m, l.y)), z = Math.max(box.min.z + m, Math.min(box.max.z - m, l.z));
    if (l.x >= minX && y === l.y && z === l.z) return;
    // Am Heckschott: Abstand zum Jäger verkürzen und die Kamera über ihn heben, sie bleibt im Hallenraum und sieht ihn ganz
    const pl = k.hull.toLocal(this.player.pos, new THREE.Vector3());
    const avail = Math.max(0, pl.x - minX);
    const full = Math.max(0.001, pl.x - l.x);
    const t = Math.min(1, avail / full);
    const cam = pl.clone().lerp(l, t);
    cam.y = Math.min(box.max.y - m, Math.max(l.y, pl.y) + 12 * (1 - t));
    cam.z = Math.max(box.min.z + m, Math.min(box.max.z - m, cam.z));
    cam.x = Math.max(minX, cam.x);
    this.camera.position.copy(cam).applyMatrix4(k.group.matrixWorld);
    if (t < 1) this.camera.lookAt(this.player.pos);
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
        this.keepCameraInHall();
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

  // Feste Punktlichter an die aktuellen Stellen setzen (Zahl der Lichter bleibt immer gleich)
  updateLightPool() {
    const p = this.player;
    this.cockpitLight.position.copy(this.cockpitLightLocal).applyMatrix4(p.mesh.matrixWorld);
    if (!p.mesh.visible || this.state !== 'playing') this.cockpitLight.intensity = 0;
    let best = null;
    let bd = Infinity;
    const cam = this.camera.position;
    for (const c of this.cruisers) {
      if (!c.group.parent) continue;
      const d = c.center.distanceToSquared(cam);
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    let marks = [];
    if (best) {
      if (!best.lightMarks) {
        best.lightMarks = [];
        best.group.traverse((o) => o.userData.lightSpec && best.lightMarks.push(o));
      }
      marks = best.lightMarks;
    }
    this.hangarLights.forEach((l, i) => {
      const m = marks[i];
      if (!m || bd > 6000 * 6000) {
        l.intensity = 0;
        return;
      }
      const sp = m.userData.lightSpec;
      m.getWorldPosition(l.position);
      l.color.setHex(sp.color);
      l.distance = sp.distance * best.group.scale.x;
      l.decay = sp.decay;
      l.intensity = sp.intensity * (m.userData.level ?? 1);
    });
  }

  // Kontaktschatten: unter jedem eigenen Jäger in einer Trägerhalle, schwächer und größer mit der Höhe
  updateGroundShadows() {
    const ships = [this.player, ...this.wingmen];
    let n = 0;
    for (const sh of ships) {
      if (n >= this.groundShadows.length) break;
      if (!sh.alive || !sh.mesh.visible || this.state !== 'playing') continue;
      const k = this.carriers.find((c) => c.arrived && c.alive && c.inHangar(sh.pos));
      if (!k) continue;
      const floor = k.groundY() - GEAR_HEIGHT;
      const h = Math.max(0, sh.pos.y - k.groundY());
      if (h > 14) continue;
      const m = this.groundShadows[n++];
      m.visible = true;
      m.position.set(sh.pos.x, floor + 0.08, sh.pos.z);
      const f = shipForwardYaw(sh, _v1);
      m.rotation.y = Math.atan2(-f.x, -f.z);
      const grow = 1 + h * 0.06;
      m.scale.set(11 * grow, 1, 11.5 * grow);
      m.material.opacity = 0.75 * Math.max(0, 1 - h / 14);
    }
    for (; n < this.groundShadows.length; n++) this.groundShadows[n].visible = false;
  }

  // Echte Bodenspiegelung (Improvements 6b): nur für die Halle, in der der Spieler gerade ist, in halber Auflösung.
  // Abschaltbar im Admin-Bereich; die automatische Anpassung schaltet sie nach der Kantenglättung als Zweites ab.
  updateHangarReflection() {
    const k = this.state === 'playing' && this.settings.reflections !== false && !this.reflAutoOff ? this._insideCarrier : null;
    const refl = k && k.group.userData.hangarReflection;
    if (this._reflCarrier && this._reflCarrier !== k) {
      const old = this._reflCarrier.group.userData.hangarReflection;
      if (old) old.off();
    }
    this._reflCarrier = refl ? k : null;
    if (!refl) return;
    this.camera.updateMatrixWorld();
    refl.render(this.renderer, this.scene, this.camera, 0.5, this.cameraMode === 'cockpit' ? [this.cockpit] : []);
  }

  render() {
    this.updateLightPool();
    this.updateGroundShadows();
    this.sky.position.copy(this.camera.position);
    this.planet.update(this.camera, this.time);
    const blur = this.state === 'playing' ? this.boostFx * 0.11 : 0;
    this.zoomBlur.uniforms.strength.value = blur;
    this.zoomBlur.enabled = blur > 0.002;
    if (this.state !== 'playing') this.speedLines.hide();
    this.bloom.enabled = !!this.settings.bloom;
    this.adaptQuality(performance.now());
    this.updateHangarReflection();
    // Laserbänder setzen ihre Breite in Pixeln des HDR-Puffers
    LASER_RES.value.set(this.composer.renderTarget1.width, this.composer.renderTarget1.height);
    // Immer über den Composer: gleiche Shader-Varianten wie bei der Vorab-Übersetzung (kein Nachübersetzen)
    this.composer.render();
  }
}
