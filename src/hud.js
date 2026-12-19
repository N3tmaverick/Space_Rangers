// HUD (Anzeigen im Flug), Radar, Zielmarkierung und Menü-Steuerung.

import * as THREE from 'three';
import { CONFIG } from './config.js';
import { keyName, padName } from './input.js';
import { WING_SHORT } from './entities.js';

const $ = (id) => document.getElementById(id);
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion();

// Farbe des Ziel-Zustandsbalkens: 1 = grün, 0,6 = gelb, 0,35 = orange, darunter rot
export function targetHpColor(frac) {
  const stops = [
    [0, [255, 40, 30]],
    [0.25, [255, 60, 30]],
    [0.45, [255, 150, 30]],
    [0.65, [240, 220, 50]],
    [1, [60, 220, 100]],
  ];
  let i = 1;
  while (i < stops.length - 1 && frac > stops[i][0]) i++;
  const [f0, c0] = stops[i - 1];
  const [f1, c1] = stops[i];
  const k = Math.max(0, Math.min(1, (frac - f0) / (f1 - f0)));
  const c = c0.map((v, j) => Math.round(v + (c1[j] - v) * k));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export class UI {
  constructor(settings, input, audio) {
    this.settings = settings;
    this.input = input;
    this.audio = audio;
    this.game = null;
    this.admin = null;
    this.messages = [];
    this.radioLines = [];
    this.damageFlash = 0;
    this.adminReturn = 'main';

    this.el = {
      hud: $('hud'),
      shield: $('bar-shield'),
      hull: $('bar-hull'),
      boost: $('bar-boost'),
      heat: $('bar-heat'),
      heatLabel: $('heat-label'),
      speed: $('speed'),
      throttle: $('bar-throttle'),
      missiles: $('missiles'),
      missileCount: $('missile-count'),
      score: $('score'),
      lives: $('lives'),
      cruisers: $('cruisers-left'),
      fightersCount: $('fighters-count'),
      status: $('status'),
      msgs: $('messages'),
      target: $('target-box'),
      targetName: $('target-name'),
      targetDist: $('target-dist'),
      targetHp: $('target-hp'),
      targetFaction: $('target-faction'),
      lead: $('lead-pip'),
      arrow: $('target-arrow'),
      lock: $('lock-indicator'),
      damage: $('damage-flash'),
      radar: $('radar'),
      mainMenu: $('main-menu'),
      pauseMenu: $('pause-menu'),
      endMenu: $('end-menu'),
      adminPanel: $('admin-panel'),
      endTitle: $('end-title'),
      endStats: $('end-stats'),
      padStatus: $('pad-status-menu'),
      crosshair: $('crosshair'),
      targetInfo: $('target-info'),
      squadCount: $('squad-count'),
      poolCount: $('pool-count'),
      squadOrder: $('squad-order'),
      stationHp: $('station-hp'),
      carrierHp: $('carrier-hp'),
      radio: $('radio'),
      brackets: $('brackets'),
      holoShield: $('holo-shield'),
      holoHull: $('holo-hull'),
      holoSpeed: $('holo-speed'),
      holoWeapons: $('holo-weapons-state'),
      holoFoils: $('holo-foils-state'),
      holoReticle: document.querySelector('#holo-svg .reticle'),
      missileWarn: $('missile-warn'),
      drift: $('drift-ind'),
      cmCount: $('cm-count'),
      shMode: $('sh-mode'),
      shFront: $('sh-front'),
      shRear: $('sh-rear'),
    };
    // Energie-Pips (je System max. 4)
    this.powerPips = ['pw-e', 'pw-w', 'pw-s'].map((id) => {
      const box = $(id);
      const list = [];
      for (let i = 0; i < 4; i++) {
        const d = document.createElement('span');
        d.className = 'pip';
        box.appendChild(d);
        list.push(d);
      }
      return list;
    });
    this.lockBeep = 0;
    this.bracketPool = [];
    this.radarCtx = this.el.radar.getContext('2d');

    // Raketen-Symbole
    for (let i = 0; i < CONFIG.missile.max; i++) {
      const d = document.createElement('div');
      d.className = 'missile-icon';
      this.el.missiles.appendChild(d);
    }
    this.missileIcons = [...this.el.missiles.children];

    $('btn-start').onclick = () => this.startGame();
    $('btn-admin-main').onclick = () => this.openAdmin('main');
    $('btn-resume').onclick = () => this.resume();
    $('btn-admin-pause').onclick = () => this.openAdmin('pause');
    $('btn-quit').onclick = () => this.toMainMenu();
    $('btn-restart').onclick = () => this.startGame();
    $('btn-end-menu').onclick = () => this.toMainMenu();
  }

  bindingHint(action) {
    const k = this.settings.keys[action];
    const parts = [];
    if (k && k[0]) parts.push(keyName(k[0]));
    if (this.input.gamepadConnected && this.settings.pad[action]) parts.push(padName(this.settings.pad[action]));
    return parts.join(' / ') || '—';
  }

  show(el, on) {
    el.classList.toggle('hidden', !on);
  }

  startGame() {
    this.audio.init();
    this.show(this.el.mainMenu, false);
    this.show(this.el.pauseMenu, false);
    this.show(this.el.endMenu, false);
    this.show(this.el.adminPanel, false);
    this.show(this.el.hud, true);
    this.clearMessages();
    this.game.newGame();
  }

  showPause() {
    this.game.state = 'paused';
    this.game.radio.pause();
    this.audio.setEngine(false, 0, false);
    this.show(this.el.pauseMenu, true);
  }

  resume() {
    this.audio.init();
    this.show(this.el.pauseMenu, false);
    this.show(this.el.adminPanel, false);
    this.game.state = 'playing';
    this.game.radio.resume();
  }

  toMainMenu() {
    this.show(this.el.pauseMenu, false);
    this.show(this.el.endMenu, false);
    this.show(this.el.adminPanel, false);
    this.show(this.el.hud, false);
    this.show(this.el.mainMenu, true);
    this.audio.setEngine(false, 0, false);
    this.game.state = 'menu';
    this.game.buildWorld();
    this.game.player.mesh.visible = false;
    this.clearMessages();
  }

  showEnd(victory, game) {
    this.show(this.el.hud, false);
    this.show(this.el.endMenu, true);
    this.el.endTitle.textContent = victory
      ? 'SIEG FÜR DIE ' + CONFIG.factions.own.toUpperCase() + '! Die Flotte des ' + CONFIG.factions.enemy + ' ist vernichtet'
      : game.endReason === 'station'
        ? 'MISSION GESCHEITERT – Station verloren'
        : 'MISSION GESCHEITERT';
    this.el.endTitle.className = victory ? 'good' : 'alert';
    const k = game.kills;
    this.el.endStats.innerHTML =
      `Punkte: <b>${game.player.score}</b><br>` +
      `Zerstörer: ${k.cruisers} · Jäger: ${k.fighters} · Geschütztürme: ${k.turrets} · Teilsysteme: ${k.subsystems}<br>` +
      `Abschüsse der Staffeln: ${k.squad} · Flügelmänner übrig: ${game.wingmen.filter((w) => w.alive && w.squad === 'Blue').length} / ${CONFIG.wingman.count}<br>` +
      (game.station ? `Station: ${Math.max(0, Math.round((100 * game.station.hp) / game.station.maxHp))} %<br>` : '') +
      `Träger: ${game.carriers.map((c) => c.name.replace('Träger ', '') + ' ' + (c.alive ? Math.round((100 * c.hp) / c.maxHp) + ' %' : 'zerstört')).join(' · ')}<br>` +
      `Einsatzzeit: ${Math.floor(game.time / 60)}:${String(Math.floor(game.time % 60)).padStart(2, '0')}`;
  }

  openAdmin(from) {
    this.adminReturn = from;
    this.audio.init();
    this.show(this.el.mainMenu, false);
    this.show(this.el.pauseMenu, false);
    this.admin.open();
    this.show(this.el.adminPanel, true);
  }

  closeAdmin() {
    this.admin.close();
    this.show(this.el.adminPanel, false);
    if (this.adminReturn === 'pause') this.show(this.el.pauseMenu, true);
    else this.show(this.el.mainMenu, true);
  }

  adminOpen() {
    return !this.el.adminPanel.classList.contains('hidden');
  }

  // Menü-Bedienung per Gamepad/Tastatur (Start-Taste)
  updateMenus() {
    const g = this.game;
    if (this.adminOpen()) {
      this.admin.tick();
      return;
    }
    if (g.state === 'menu') {
      this.el.padStatus.textContent = this.input.gamepadConnected
        ? '🎮 Gamepad verbunden – Start/Feuer-Taste zum Starten'
        : 'Kein Gamepad erkannt (Taste am Gamepad drücken, um es zu aktivieren)';
      if (this.input.pressed('pause') || this.input.pressed('fireMissile')) this.startGame();
    } else if (g.state === 'victory' || g.state === 'gameover') {
      if (this.input.pressed('fireMissile')) this.startGame();
      if (this.input.pressed('pause')) this.toMainMenu();
    }
  }

  // ---------- Meldungen ----------
  message(text, dur = 2.5, cls = '', key = null) {
    if (key) {
      const ex = this.messages.find((m) => m.key === key);
      if (ex) {
        ex.t = dur;
        return;
      }
    }
    const div = document.createElement('div');
    div.className = 'msg ' + cls;
    div.textContent = text;
    this.el.msgs.appendChild(div);
    this.messages.push({ div, t: dur, key });
    while (this.messages.length > 5) {
      const m = this.messages.shift();
      m.div.remove();
    }
  }

  clearMessages() {
    for (const m of this.messages) m.div.remove();
    this.messages = [];
    for (const r of this.radioLines) r.div.remove();
    this.radioLines = [];
  }

  // Untertitel eines Funkspruchs (englisch): Rufzeichen + Text, verblasst nach einigen Sekunden
  radioLine(speaker, text, cls = 'friend') {
    const div = document.createElement('div');
    div.className = 'radio-line ' + cls;
    const b = document.createElement('b');
    b.textContent = speaker.toUpperCase() + ': ';
    div.appendChild(b);
    div.appendChild(document.createTextNode(text));
    this.el.radio.appendChild(div);
    this.radioLines.push({ div, t: CONFIG.radio.subtitleTime + text.length * 0.03 });
    while (this.radioLines.length > 3) this.radioLines.shift().div.remove();
  }

  flashDamage() {
    this.damageFlash = 0.5;
  }

  // ---------- HUD ----------
  update(game, dt) {
    const p = game.player;
    const P = CONFIG.player;
    const e = this.el;

    for (let i = this.messages.length - 1; i >= 0; i--) {
      const m = this.messages[i];
      m.t -= dt;
      m.div.style.opacity = Math.min(1, m.t * 2);
      if (m.t <= 0) {
        m.div.remove();
        this.messages.splice(i, 1);
      }
    }

    for (let i = this.radioLines.length - 1; i >= 0; i--) {
      const r = this.radioLines[i];
      r.t -= dt;
      r.div.style.opacity = Math.min(1, r.t * 2);
      if (r.t <= 0) {
        r.div.remove();
        this.radioLines.splice(i, 1);
      }
    }

    this.damageFlash = Math.max(0, this.damageFlash - dt);
    e.damage.style.opacity = this.damageFlash;

    e.shield.style.width = (100 * Math.max(0, p.shield)) / p.maxShield + '%';
    e.hull.style.width = (100 * Math.max(0, p.hull)) / P.hullMax + '%';
    e.hull.classList.toggle('critical', p.hull < 30);
    e.boost.style.width = (100 * p.boost) / P.boostMax + '%';
    e.heat.style.width = p.heat + '%';
    e.heat.classList.toggle('overheat', p.overheated);
    e.heatLabel.textContent = p.overheated ? 'LASER ÜBERHITZT' : 'LASER-HITZE';
    e.speed.textContent = Math.round(p.speed);
    e.throttle.style.width = p.throttle * 100 + '%';
    e.missileCount.textContent = p.missiles + ' / ' + CONFIG.missile.max;
    this.missileIcons.forEach((ic, i) => ic.classList.toggle('empty', i >= p.missiles));
    e.score.textContent = p.score;
    e.lives.textContent = '▲'.repeat(Math.max(0, p.lives));
    // Zerstörer: im Gefecht / erwartet (noch im Subraum)
    const alive = game.cruisers.filter((c) => c.alive).length;
    const waiting = game.incoming.filter((it) => it.kind === 'cruiser').length + game.jumps.filter((j) => j.kind === 'cruiser').length;
    e.cruisers.textContent = alive + ' / ' + (game.cruisers.length + waiting) + (waiting ? ' · ' + waiting + ' erwartet' : '');
    e.fightersCount.textContent = game.fighters.length;
    e.carrierHp.innerHTML = game.carriers
      .map((c) => {
        const pct = Math.max(0, Math.round((100 * c.hp) / c.maxHp));
        const col = !c.alive ? '#777' : pct < 30 ? '#ff6a50' : pct < 60 ? '#ffd040' : '#7fffb0';
        return `<span style="color:${col}">${c.name.replace('Träger ', '').toUpperCase()} ${c.alive ? pct + ' %' : '✕'}</span>`;
      })
      .join(' · ');
    const squad = game.wingmen.filter((w) => w.alive && w.squad === 'Blue');
    e.squadCount.textContent = squad.length + ' / ' + CONFIG.wingman.count;
    if (e.poolCount) {
      const pool = game.poolLeft ?? 0;
      e.poolCount.textContent = pool + ' / ' + CONFIG.friendlyPool.total;
      e.poolCount.style.color = pool <= 0 ? '#ff6a50' : pool < 20 ? '#ffd040' : '';
    }
    const ORD = { free: 'FREI', attack: 'ANGRIFF', cover: 'DECKUNG', defend: 'STATION' };
    e.squadOrder.textContent = squad.length ? ORD[squad[0].order] || '' : '';
    if (game.station) {
      const sp = Math.max(0, Math.round((100 * game.station.hp) / game.station.maxHp));
      e.stationHp.textContent = sp + ' %';
      e.stationHp.style.color = sp < 30 ? '#ff6a50' : sp < 60 ? '#ffd040' : '#7fffb0';
    }

    let status = '';
    let statusCls = '';
    if (game.playerInOwnHangar && p.alive) {
      const needAmmo = p.missiles < CONFIG.missile.max || p.countermeasures < CONFIG.countermeasure.max;
      status = 'HANGAR · ' + (game.playerHangar ? game.playerHangar.name : 'Träger').toUpperCase() +
        (!p.onGround && needAmmo ? ' – zum Aufmunitionieren landen (Gas ganz weg)'
          : p.hull < CONFIG.player.hullMax && p.speed >= 6 ? ' – zum Reparieren anhalten'
          : p.onGround ? ' – gelandet · aufmunitioniert' : ' – Gas ganz weg zum Landen');
      statusCls = 'good';
    } else if (game.enemyHangar) {
      status = 'FEINDLICHER HANGAR · Schilde, dann die Brücke!';
      statusCls = 'alert';
    } else if (p.missiles === 0) {
      status = 'RAKETEN LEER – zurück zum Hangar des Trägers';
      statusCls = 'warn';
    }
    // Schadensmodell: fehlende Flügelviertel anzeigen
    if (p.alive && p.dmg && p.dmg.count > 0) {
      const lost = WING_SHORT.filter((_, i) => p.dmg.broken[i]);
      status = (status ? status + ' · ' : '') + 'FLÜGEL FEHLT: ' + lost.join(', ') + (p.dmg.sideLost ? ' – UNSTEUERBAR!' : '');
      if (statusCls !== 'alert') statusCls = p.dmg.sideLost ? 'alert' : 'warn';
    }
    e.status.textContent = status;
    e.status.className = statusCls;
    e.crosshair.classList.toggle('blocked', !!game.enemyHangar);
    this.updatePower(game, dt);
    // In der Cockpit-Perspektive zeigen die Bordinstrumente Zustand, Waffen und Radar
    document.getElementById('hud').classList.toggle('cockpit', game.cameraMode === 'cockpit');

    this.updateTarget(game);
    this.updateBrackets(game);
    this.drawRadar(game);
    if (game.cameraMode === 'cockpit') this.updateHolo(game);
  }

  // Energieverteilung, Täuschkörper, Zielerfassungs- und Raketenwarnung
  updatePower(game, dt) {
    const p = game.player;
    const e = this.el;
    this.powerPips.forEach((pips, i) => {
      const n = Math.round(p.power[i]);
      pips.forEach((d, j) => d.classList.toggle('on', j < n));
    });
    e.cmCount.textContent = p.countermeasures + ' / ' + CONFIG.countermeasure.max;
    // Schildhälften: Balkenbreite = Anteil der Kapazität, Füllung = Ladung der Hälfte
    e.shMode.textContent = p.shieldFocus === 'front' ? 'VORN' : p.shieldFocus === 'rear' ? 'HINTEN' : 'V = H';
    for (const [bar, front] of [[e.shFront, true], [e.shRear, false]]) {
      const cap = p.shieldCap(front);
      const fill = cap > 0 ? (front ? p.shieldF : p.shieldR) / cap : 0;
      bar.style.width = (100 * (front ? p.shieldFrac : 1 - p.shieldFrac)) / CONFIG.shieldFocus.frac + '%';
      bar.firstChild.style.width = 100 * Math.max(0, Math.min(1, fill)) + '%';
      bar.classList.toggle('low', fill < 0.25);
    }
    this.show(e.drift, p.alive && p.drifting);
    // Nächste anfliegende Rakete
    let nearest = Infinity;
    for (const m of game.enemyMissiles) {
      if (m.alive && m.target === p) nearest = Math.min(nearest, m.mesh.position.distanceTo(p.pos));
    }
    this.lockBeep -= dt;
    let text = '';
    let cls = '';
    if (p.alive && nearest < Infinity) {
      text = 'RAKETE ' + Math.round(nearest) + ' m · ' + this.bindingHint('countermeasure') + ': TÄUSCHKÖRPER';
      cls = 'incoming';
      if (this.lockBeep <= 0) {
        this.audio.beep(1700, 0.05, 0.14, 'square');
        this.lockBeep = Math.max(0.08, Math.min(0.5, nearest / 1500));
      }
    } else if (p.alive && p.lockWarn > 0.15) {
      text = 'ZIELERFASSUNG ' + Math.round(p.lockWarn * 100) + ' %';
      cls = 'lock';
      if (this.lockBeep <= 0) {
        this.audio.beep(1100, 0.04, 0.08, 'square');
        this.lockBeep = 0.55 - 0.4 * p.lockWarn;
      }
    }
    e.missileWarn.textContent = text;
    e.missileWarn.className = text ? cls : 'hidden';
  }

  project(worldPos, camera) {
    _v1.copy(worldPos).project(camera);
    const behind = _v2.copy(worldPos).applyMatrix4(camera.matrixWorldInverse).z > 0;
    return {
      x: (_v1.x * 0.5 + 0.5) * window.innerWidth,
      y: (-_v1.y * 0.5 + 0.5) * window.innerHeight,
      ndcX: _v1.x,
      ndcY: _v1.y,
      behind,
    };
  }

  updateTarget(game) {
    const e = this.el;
    const p = game.player;
    const t = p.target;
    this.show(this.el.targetInfo, !!(p.alive && t && t.alive));
    if (!p.alive || !t || !t.alive) {
      this.show(e.target, false);
      this.show(e.lead, false);
      this.show(e.arrow, false);
      this.show(e.lock, false);
      return;
    }
    const cam = game.camera;
    const tp = t.getWorldPos(new THREE.Vector3());
    const dist = tp.distanceTo(p.pos);
    const s = this.project(tp, cam);
    const onScreen = !s.behind && Math.abs(s.ndcX) < 0.95 && Math.abs(s.ndcY) < 0.95;
    if (onScreen) {
      this.show(e.target, true);
      this.show(e.arrow, false);
      const pxSize = Math.max(34, Math.min(220, (t.radius * 2 * window.innerHeight) / (dist * Math.tan((cam.fov * Math.PI) / 360) * 2) * 1.6));
      e.target.style.transform = `translate(${s.x - pxSize / 2}px, ${s.y - pxSize / 2}px)`;
      e.target.style.width = e.target.style.height = pxSize + 'px';
    } else {
      this.show(e.target, false);
      this.show(e.arrow, true);
      // Pfeil am Bildschirmrand
      let dx = s.ndcX;
      let dy = s.ndcY;
      if (s.behind) {
        dx = -dx;
        dy = -dy;
      }
      const ang = Math.atan2(dy, dx);
      const rx = window.innerWidth * 0.42;
      const ry = window.innerHeight * 0.4;
      const x = window.innerWidth / 2 + Math.cos(ang) * rx;
      const y = window.innerHeight / 2 - Math.sin(ang) * ry;
      e.arrow.style.transform = `translate(${x - 14}px, ${y - 14}px) rotate(${-ang}rad)`;
    }
    e.targetName.textContent = t.name;
    if (e.targetFaction) e.targetFaction.textContent = CONFIG.factions.enemy.toUpperCase();
    e.targetDist.textContent = Math.round(dist) + ' m';
    // Zustandsbalken (Improvements 7): voll und grün = unbeschädigt, über Gelb und Orange zu Rot
    const frac = Math.max(0, Math.min(1, t.hp / t.maxHp));
    e.targetHp.style.width = frac * 100 + '%';
    e.targetHp.style.background = targetHpColor(frac);

    // Vorhaltepunkt für Laser
    const lead = game.leadPoint(t);
    if (lead && t.vel && dist < 1000) {
      const ls = this.project(lead, cam);
      if (!ls.behind) {
        this.show(e.lead, true);
        e.lead.style.transform = `translate(${ls.x - 7}px, ${ls.y - 7}px)`;
      } else this.show(e.lead, false);
    } else this.show(e.lead, false);

    const lockable = game.isLockable(t);
    this.show(e.lock, lockable && p.missiles > 0);
    e.target.classList.toggle('locked', lockable);
  }

  // Holografische Anzeige im Cockpit (Schild-/Rumpfbogen, Tempo, Waffen, S-Flügel)
  updateHolo(game) {
    const p = game.player;
    const P = CONFIG.player;
    const e = this.el;
    e.holoShield.style.strokeDasharray = `${(100 * Math.max(0, p.shield)) / p.maxShield} 100`;
    e.holoHull.style.strokeDasharray = `${(100 * Math.max(0, p.hull)) / P.hullMax} 100`;
    e.holoHull.classList.toggle('critical', p.hull < 30);
    e.holoSpeed.textContent = Math.round(p.speed) + ' m/s';
    const blocked = !!game.enemyHangar;
    e.holoWeapons.textContent = blocked ? '[GESPERRT]' : p.overheated ? '[ÜBERHITZT]' : '[BEREIT]';
    e.holoWeapons.classList.toggle('hot', blocked || p.overheated);
    const foil = p.mesh.userData.foil ?? 1;
    e.holoFoils.textContent = (foil > 0.95 ? 'ANGRIFFSSTELLUNG' : foil < 0.05 ? 'REISESTELLUNG' : 'IN BEWEGUNG');
    e.holoReticle.classList.toggle('blocked', blocked);
  }

  // Rote Zielrahmen um feindliche Jäger (wie in der Cockpit-Vorlage), blaue um Flügelmänner
  updateBrackets(game) {
    const cam = game.camera;
    const p = game.player;
    const list = [];
    if (p.alive) {
      for (const f of game.fighters) if (f.alive && f !== p.target) list.push([f, false]);
      for (const w of game.wingmen) if (w.alive && w.mode !== 'docked' && w.mode !== 'launchWait') list.push([w, true]);
    }
    let n = 0;
    for (const [obj, friend] of list) {
      const d = obj.pos.distanceTo(p.pos);
      if (d > 2500) continue;
      const s = this.project(obj.pos, cam);
      if (s.behind || Math.abs(s.ndcX) > 1 || Math.abs(s.ndcY) > 1) continue;
      let b = this.bracketPool[n];
      if (!b) {
        b = document.createElement('div');
        b.innerHTML = '<span class="c tl"></span><span class="c tr"></span><span class="c bl"></span><span class="c br"></span><span class="tag"></span>';
        this.el.brackets.appendChild(b);
        this.bracketPool.push(b);
      }
      n++;
      const size = Math.max(18, Math.min(70, 2600 / Math.max(d, 1) + 14));
      b.className = 'bracket' + (friend ? ' friend' : '');
      b.style.display = 'block';
      b.style.width = b.style.height = size + 'px';
      b.style.transform = `translate(${s.x - size / 2}px, ${s.y - size / 2}px)`;
      b.lastChild.textContent = friend ? obj.name : '';
    }
    for (let i = n; i < this.bracketPool.length; i++) this.bracketPool[i].style.display = 'none';
  }

  drawRadar(game) {
    const ctx = this.radarCtx;
    const W = this.el.radar.width;
    const H = this.el.radar.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = W / 2 - 4;
    const range = 4000;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(10,30,50,0.55)';
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,200,255,0.5)';
    ctx.lineWidth = 1;
    for (const f of [1, 0.66, 0.33]) {
      ctx.beginPath();
      ctx.arc(cx, cy, R * f, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(cx, cy - R);
    ctx.lineTo(cx, cy + R);
    ctx.moveTo(cx - R, cy);
    ctx.lineTo(cx + R, cy);
    ctx.stroke();

    const p = game.player;
    _q.copy(p.quat).invert();
    const plot = (pos, color, size, shape = 'dot', highlight = false) => {
      const rel = _v1.subVectors(pos, p.pos).applyQuaternion(_q);
      let x = rel.x / range;
      let y = rel.z / range;
      const len = Math.hypot(x, y);
      if (len > 1) {
        x /= len;
        y /= len;
      }
      const px = cx + x * R;
      const py = cy + y * R;
      ctx.globalAlpha = rel.y < -40 ? 0.5 : 1;
      ctx.fillStyle = color;
      if (shape === 'square') ctx.fillRect(px - size, py - size, size * 2, size * 2);
      else {
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
      // Höhenstrich: über/unter dem Spieler
      if (Math.abs(rel.y) > 40) {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py + (rel.y > 0 ? -6 : 6));
        ctx.stroke();
      }
      if (highlight) {
        ctx.strokeStyle = '#fff';
        ctx.beginPath();
        ctx.arc(px, py, size + 3, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    for (const k of game.carriers) plot(k.center, k.alive ? '#4ab0ff' : '#777', 6, 'square');
    if (game.station) plot(game.station.center, game.station.alive ? '#7fd8ff' : '#777', 5, 'square');
    for (const w of game.wingmen) if (w.alive && w.mode !== 'docked') plot(w.pos, '#7fffb0', 2.5);
    for (const c of game.cruisers) {
      if (c.wreck) plot(c.center, '#777', 5, 'square');
      if (!c.alive) continue;
      plot(c.center, '#ff4030', 6, 'square', p.target === c);
      for (const t of c.turrets) if (t.alive && p.target === t) plot(t.worldPos, '#ffa040', 2.5, 'dot', true);
    }
    for (const f of game.fighters) if (f.alive) plot(f.pos, '#ff7070', 2.5, 'dot', p.target === f);
    for (const m of game.missiles) if (m.alive) plot(m.mesh.position, '#ffd070', 1.5);

    // Spieler
    ctx.fillStyle = '#7fffb0';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 6);
    ctx.lineTo(cx - 4, cy + 4);
    ctx.lineTo(cx + 4, cy + 4);
    ctx.closePath();
    ctx.fill();
  }
}
