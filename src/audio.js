// Soundeffekte werden mit der Web-Audio-API synthetisiert (keine Dateien nötig).
// Hintergrundmusik: Dateiliste in CONFIG.music (HTML-Audio-Element, Lautstärke = Musik × Gesamt).

import { CONFIG } from './config.js';
import { VOICE_LINES } from './voicelines.js';
// Laserschüsse von Higgsfield (Mirelo SFX, Improvements 7), zu kurzen Schüssen zugeschnitten und ins Bundle eingebettet
// (esbuild-Loader „binary“), damit sie auch beim Öffnen per Doppelklick (file://) dekodiert werden können
import laserFighterWav from './assets/sfx/laser_fighter.wav';
import laserEnemyWav from './assets/sfx/laser_enemy.wav';
import laserDestroyerWav from './assets/sfx/laser_destroyer.wav';

const LASER_SAMPLES = { fighter: laserFighterWav, enemy: laserEnemyWav, destroyer: laserDestroyerWav };

export class AudioSystem {
  constructor(settings) {
    this.settings = settings;
    this.ctx = null;
    this.ready = false;
    this.lastPlay = {};
    this.music = null;
    this.musicIndex = 0;
  }

  // Muss nach einer Nutzeraktion aufgerufen werden (Browser-Autoplay-Regel)
  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.connect(ctx.destination);
    this.sfx = ctx.createGain();
    this.sfx.connect(this.master);
    this.musicGain = ctx.createGain();
    this.musicGain.connect(this.master);

    // Weißes Rauschen als Quelle für Explosionen, Triebwerk, Raketen
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    this.buildEngine();
    this.applyVolumes();
    this.ready = true;
    this.startMusic();
    this.decodeSamples();
  }

  // Eingebettete Clips (Laser, Funksprüche) einmalig dekodieren; bis dahin gelten die synthetischen Klänge bzw. die
  // Sprachausgabe des Browsers als Rückfall
  decodeSamples() {
    this.samples = {};
    this.voice = {};
    const dec = (bytes) => this.ctx.decodeAudioData(bytes.slice().buffer);
    for (const [k, b] of Object.entries(LASER_SAMPLES)) dec(b).then((buf) => (this.samples[k] = buf)).catch(() => {});
    for (const l of VOICE_LINES) dec(l.data).then((buf) => (this.voice[l.id] = buf)).catch(() => {});
  }

  hasVoice(id) {
    return !!(this.ready && this.voice && this.voice[id]);
  }

  // Funkspruch als Clip abspielen: Funkband (Hoch-/Tiefpass), leichte Verzerrung und Kompression wie über
  // Helmfunk. Gibt die Dauer in Sekunden zurück (0, wenn der Clip noch nicht bereit ist).
  playVoice(id, vol = 1) {
    const buf = this.hasVoice(id) && this.voice[id];
    if (!buf) return 0;
    const ctx = this.ctx;
    const t = ctx.currentTime + 0.06; // nach dem Klick des Kanals
    if (!this.voiceBus) {
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 320;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 3600;
      const peak = ctx.createBiquadFilter();
      peak.type = 'peaking';
      peak.frequency.value = 1800;
      peak.gain.value = 5;
      const shaper = ctx.createWaveShaper();
      const N = 512, curve = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const x = (i / (N - 1)) * 2 - 1;
        curve[i] = Math.tanh(1.8 * x) / Math.tanh(1.8);
      }
      shaper.curve = curve;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -22;
      comp.ratio.value = 6;
      const out = ctx.createGain();
      hp.connect(lp).connect(peak).connect(shaper).connect(comp).connect(out).connect(this.master);
      this.voiceBus = hp;
      this.voiceOut = out;
    }
    this.voiceOut.gain.value = 1.4;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.value = vol;
    src.connect(g).connect(this.voiceBus);
    src.start(t);
    this.voiceSrc = src;
    return buf.duration + 0.06;
  }

  stopVoice() {
    if (this.voiceSrc) {
      try {
        this.voiceSrc.stop();
      } catch (e) {
        /* schon beendet */
      }
      this.voiceSrc = null;
    }
  }

  applyVolumes() {
    if (!this.ctx) return;
    const s = this.settings;
    this.master.gain.value = s.volumeMaster;
    this.sfx.gain.value = s.volumeSfx;
    this.musicGain.gain.value = s.volumeMusic;
    if (this.music) {
      this.music.volume = Math.max(0, Math.min(1, s.volumeMusic * s.volumeMaster));
      // Falls der Browser den Start blockiert hat: beim nächsten Regeln erneut versuchen
      if (this.music.paused && this.music.volume > 0) this.music.play().catch(() => {});
    }
  }

  buildEngine() {
    const ctx = this.ctx;
    // Tiefes Brummen (Oszillatoren) + gefiltertes Rauschen
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineGain.connect(this.sfx);

    this.engineOsc = ctx.createOscillator();
    this.engineOsc.type = 'sawtooth';
    this.engineOsc.frequency.value = 55;
    const oscFilter = ctx.createBiquadFilter();
    oscFilter.type = 'lowpass';
    oscFilter.frequency.value = 300;
    const oscGain = ctx.createGain();
    oscGain.gain.value = 0.35;
    this.engineOsc.connect(oscFilter).connect(oscGain).connect(this.engineGain);
    this.engineOsc.start();

    this.engineOsc2 = ctx.createOscillator();
    this.engineOsc2.type = 'triangle';
    this.engineOsc2.frequency.value = 82;
    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    this.engineOsc2.connect(g2).connect(this.engineGain);
    this.engineOsc2.start();

    const n = ctx.createBufferSource();
    n.buffer = this.noise;
    n.loop = true;
    this.engineNoiseFilter = ctx.createBiquadFilter();
    this.engineNoiseFilter.type = 'bandpass';
    this.engineNoiseFilter.frequency.value = 400;
    this.engineNoiseFilter.Q.value = 0.7;
    const ng = ctx.createGain();
    ng.gain.value = 0.6;
    n.connect(this.engineNoiseFilter).connect(ng).connect(this.engineGain);
    n.start();
  }

  // speed01: 0..1 normierte Geschwindigkeit, boosting: Nachbrenner aktiv
  setEngine(active, speed01, boosting) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const target = active ? 0.06 + speed01 * 0.16 + (boosting ? 0.1 : 0) : 0;
    this.engineGain.gain.setTargetAtTime(target, t, 0.15);
    this.engineOsc.frequency.setTargetAtTime(45 + speed01 * 70 + (boosting ? 30 : 0), t, 0.2);
    this.engineOsc2.frequency.setTargetAtTime(70 + speed01 * 110 + (boosting ? 50 : 0), t, 0.2);
    this.engineNoiseFilter.frequency.setTargetAtTime(250 + speed01 * 900 + (boosting ? 900 : 0), t, 0.2);
  }

  // Lautstärke nach Entfernung zum Hörer
  distGain(dist) {
    if (dist === undefined) return 1;
    return Math.max(0, Math.min(1, 1 - dist / 900)) ** 1.5;
  }

  throttle(name, minGap) {
    const now = this.ctx.currentTime;
    if (this.lastPlay[name] && now - this.lastPlay[name] < minGap) return false;
    this.lastPlay[name] = now;
    return true;
  }

  envGain(peak, attack, decay) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(this.sfx);
    return g;
  }

  // Gemeinsamer Laser-Bus: weiche Sättigung (mehr Obertöne, „satter") und ein kurzes, dumpfes Echo
  laserBus() {
    if (this._laserBus) return this._laserBus;
    const ctx = this.ctx;
    const input = ctx.createGain();
    const shaper = ctx.createWaveShaper();
    const N = 1024, curve = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const x = (i / (N - 1)) * 2 - 1;
      curve[i] = Math.tanh(2.2 * x) / Math.tanh(2.2);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    const out = ctx.createGain();
    out.gain.value = 0.6;
    input.connect(shaper).connect(out).connect(this.sfx);
    // Echo: 75 ms, Rückkopplung tiefpassgefiltert – gibt dem Schuss Raum und Nachklang
    const delay = ctx.createDelay(0.5);
    delay.delayTime.value = 0.075;
    const fb = ctx.createGain();
    fb.gain.value = 0.28;
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.value = 1400;
    const wet = ctx.createGain();
    wet.gain.value = 0.32;
    out.connect(delay);
    delay.connect(damp).connect(fb).connect(delay);
    damp.connect(wet).connect(this.sfx);
    this._laserBus = input;
    return input;
  }

  // Laserschuss aus vier Schichten: tiefer Schlag (Körper), zwei verstimmte Sägezähne mit resonantem
  // Filter-Sweep (der eigentliche „Pew"), kurzer Rauschknall (Anschlag) und ein leiser Nachklingel-Ton.
  // kind (Improvements 7): 'destroyer' = Geschütztürme der Zerstörer (tiefer, schwerer Schuss, weiter hörbar),
  // sonst Jäger (eigene/Flügelmänner hoch und hell, Feindjäger hoch und schärfer). Gespielt werden die
  // Higgsfield-Clips; solange sie nicht dekodiert sind, der synthetische Schuss darunter.
  laser(enemy = false, dist, kind = null) {
    if (!this.ready) return;
    const heavy = kind === 'destroyer';
    const vol = heavy
      ? (dist === undefined ? 1 : Math.max(0, Math.min(1, 1 - dist / 1800)) ** 1.4) * 0.5
      : this.distGain(dist) * (enemy ? 0.1 : 0.16);
    if (vol < 0.01) return;
    if (heavy && !this.throttle('dlaser', 0.09)) return;
    if (!heavy && enemy && !this.throttle('elaser', 0.05)) return;
    // Laser der Flügelmänner (mit Entfernung) ebenfalls drosseln; der eigene Schuss klingt immer
    if (!enemy && dist !== undefined && !this.throttle('flaser', 0.04)) return;
    const sample = this.samples && this.samples[heavy ? 'destroyer' : enemy ? 'enemy' : 'fighter'];
    if (sample) {
      const src = this.ctx.createBufferSource();
      src.buffer = sample;
      // Jeder Schuss minimal anders (Tonhöhe ±4 %)
      src.playbackRate.value = 0.96 + Math.random() * 0.08;
      const g = this.ctx.createGain();
      g.gain.value = vol * (heavy ? 1.6 : enemy ? 3.2 : 2.6);
      src.connect(g).connect(this.laserBus());
      src.start();
      return;
    }
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const bus = this.laserBus();
    const env = (peak, attack, decay) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
      g.connect(bus);
      return g;
    };
    const jitter = 1 + (Math.random() - 0.5) * 0.06; // jeder Schuss klingt minimal anders
    // 1) Körper: Sinus-Schlag von oben nach tief
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime((enemy ? 130 : 170) * jitter, t);
    sub.frequency.exponentialRampToValueAtTime(enemy ? 38 : 48, t + 0.14);
    sub.connect(env(vol * (enemy ? 1.3 : 1.2), 0.004, 0.17));
    sub.start(t);
    sub.stop(t + 0.22);
    // 2) Hauptton: zwei verstimmte Sägezähne durch einen resonanten Tiefpass, der mit der Tonhöhe fällt
    const f0 = (enemy ? 560 : 1150) * jitter, f1 = enemy ? 95 : 170;
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.Q.value = enemy ? 7 : 5;
    filt.frequency.setValueAtTime(enemy ? 3200 : 5200, t);
    filt.frequency.exponentialRampToValueAtTime(enemy ? 380 : 650, t + 0.2);
    filt.connect(env(vol * 0.75, 0.003, 0.2));
    for (const det of [-9, 11]) {
      const o = ctx.createOscillator();
      o.type = enemy && det > 0 ? 'square' : 'sawtooth';
      o.detune.value = det;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + 0.18);
      o.connect(filt);
      o.start(t);
      o.stop(t + 0.24);
    }
    // 3) Anschlag: sehr kurzer, gefilterter Rauschknall
    const n = ctx.createBufferSource();
    n.buffer = this.noise;
    n.playbackRate.value = 0.8 + Math.random() * 0.4;
    const nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = enemy ? 1800 : 3200;
    nf.Q.value = 0.9;
    n.connect(nf).connect(env(vol * 0.55, 0.001, 0.035));
    n.start(t, Math.random() * 1.5);
    n.stop(t + 0.05);
    // 4) Nachklingeln: leiser Dreieckston, der die Energie des Schusses ausklingen lässt
    const ring = ctx.createOscillator();
    ring.type = 'triangle';
    ring.frequency.setValueAtTime((enemy ? 300 : 620) * jitter, t + 0.02);
    ring.frequency.exponentialRampToValueAtTime(enemy ? 150 : 260, t + 0.3);
    ring.connect(env(vol * 0.18, 0.02, 0.28));
    ring.start(t);
    ring.stop(t + 0.34);
  }

  missile() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const n = ctx.createBufferSource();
    n.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.5;
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(2500, t + 0.35);
    f.frequency.exponentialRampToValueAtTime(600, t + 0.9);
    const g = this.envGain(0.7, 0.02, 0.9);
    n.connect(f).connect(g);
    n.start(t);
    n.stop(t + 1);
    // kurzer Abschuss-Klick
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(180, t);
    o.frequency.exponentialRampToValueAtTime(60, t + 0.15);
    const g2 = this.envGain(0.4, 0.003, 0.15);
    o.connect(g2);
    o.start(t);
    o.stop(t + 0.2);
  }

  explosion(size = 1, dist) {
    if (!this.ready) return;
    const vol = this.distGain(dist * 0.6) * Math.min(1, 0.35 + size * 0.25);
    if (vol < 0.01) return;
    if (!this.throttle('expl', 0.04)) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const dur = 0.6 + size * 0.6;
    const n = ctx.createBufferSource();
    n.buffer = this.noise;
    n.playbackRate.value = 0.6;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1800, t);
    f.frequency.exponentialRampToValueAtTime(80, t + dur);
    const g = this.envGain(vol, 0.01, dur);
    n.connect(f).connect(g);
    n.start(t);
    n.stop(t + dur + 0.1);
    // Tiefer Wumms
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(30, t + dur * 0.8);
    const g2 = this.envGain(vol * 0.9, 0.01, dur * 0.8);
    o.connect(g2);
    o.start(t);
    o.stop(t + dur);
  }

  hit(shield) {
    if (!this.ready || !this.throttle('hit', 0.08)) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    if (shield) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(900, t);
      o.frequency.exponentialRampToValueAtTime(300, t + 0.2);
      const g = this.envGain(0.25, 0.005, 0.22);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.25);
    } else {
      const n = ctx.createBufferSource();
      n.buffer = this.noise;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 600;
      const g = this.envGain(0.6, 0.003, 0.25);
      n.connect(f).connect(g);
      n.start(t);
      n.stop(t + 0.3);
    }
  }

  // Treffer-Feedback für eigene Schüsse
  impact(dist) {
    if (!this.ready || !this.throttle('impact', 0.05)) return;
    const vol = this.distGain(dist) * 0.18;
    if (vol < 0.01) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(220, t);
    o.frequency.exponentialRampToValueAtTime(90, t + 0.08);
    const g = this.envGain(vol, 0.002, 0.09);
    o.connect(g);
    o.start(t);
    o.stop(t + 0.12);
  }

  beep(freq = 880, dur = 0.08, vol = 0.15, type = 'sine') {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = this.envGain(vol, 0.005, dur);
    o.connect(g);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  lock() {
    if (!this.ready || !this.throttle('lock', 0.1)) return;
    this.beep(1400, 0.06, 0.12);
    setTimeout(() => this.beep(1800, 0.06, 0.12), 70);
  }

  refill() {
    if (!this.ready) return;
    [660, 880, 1100].forEach((f, i) => setTimeout(() => this.beep(f, 0.12, 0.15, 'triangle'), i * 110));
  }

  alarm() {
    if (!this.ready || !this.throttle('alarm', 1.2)) return;
    this.beep(440, 0.25, 0.12, 'square');
    setTimeout(() => this.beep(330, 0.25, 0.12, 'square'), 300);
  }

  // Austritt aus dem Subraum: tiefes Anschwellen, dann ein dumpfer Schlag (hörbar auch auf große Entfernung)
  hyperspace(dist) {
    if (!this.ready) return;
    const vol = Math.max(0.12, this.distGain(dist * 0.08)) * 0.8;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(900, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 1.1);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(120, t + 1.1);
    const g = this.envGain(vol * 0.5, 0.05, 1.1);
    o.connect(f).connect(g);
    o.start(t);
    o.stop(t + 1.25);
    setTimeout(() => this.explosion(3, 0), 650);
  }

  // Schwere Kanone der Zerstörer: tiefer Knall, weit hörbar
  heavyCannon(dist) {
    if (!this.ready || !this.throttle('heavy', 0.12)) return;
    const vol = this.distGain(dist * 0.25) * 0.55;
    if (vol < 0.01) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(35, t + 0.5);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 500;
    const g = this.envGain(vol, 0.005, 0.55);
    o.connect(f).connect(g);
    o.start(t);
    o.stop(t + 0.6);
  }

  // Funk: kurzes Rauschen mit Klick beim Öffnen/Schließen des Kanals
  radioClick(open = true) {
    if (!this.ready) return;
    const vol = (this.settings.volumeVoice ?? 0.9) * 0.35;
    if (vol < 0.01) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const n = ctx.createBufferSource();
    n.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 2200;
    f.Q.value = 0.8;
    const g = this.envGain(vol, 0.004, open ? 0.12 : 0.18);
    n.connect(f).connect(g);
    n.start(t);
    n.stop(t + 0.25);
    this.beep(open ? 1250 : 950, 0.04, vol * 0.5, 'square');
  }

  // Hintergrund im Funk passend zur Stimmung des Spruchs (läuft so lange, wie gesprochen wird).
  // kind: 'static' (unruhiges Rauschen), 'alarm' (Warnton im Cockpit), 'fight' (Laserfeuer und Einschläge im
  // Hintergrund, Warnton), 'klaxon' (Schiffsalarm der Leitstelle). breath: hastiges Einatmen vor dem Spruch.
  // Laufenden Funk-Hintergrund schnell ausblenden (Pause, Unterbrechung, neues Spiel)
  stopRadioBed() {
    const out = this.bedOut;
    this.bedOut = null;
    if (!out || !this.ctx) return;
    const t = this.ctx.currentTime;
    out.gain.cancelScheduledValues(t);
    out.gain.setValueAtTime(Math.max(0.0001, out.gain.value), t);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  }

  radioBed(kind, dur = 2, breath = false) {
    if (!this.ready) return;
    const vol = (this.settings.volumeVoice ?? 0.9) * 0.5;
    if (vol < 0.01) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime;
    dur = Math.min(8, Math.max(0.8, dur));
    // Funkband: alles läuft durch einen Bandpass (klingt nach Kopfhörer im Helm, nicht nach Raum)
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = 1500;
    band.Q.value = 0.6;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(vol, t0 + 0.05);
    out.gain.setValueAtTime(vol, t0 + dur);
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.25);
    band.connect(out).connect(this.sfx);
    this.stopRadioBed();
    this.bedOut = out;
    const stopAt = t0 + dur + 0.3;
    const tone = (f, at, len, peak, type = 'square') => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(peak, at + 0.01);
      g.gain.setValueAtTime(peak, at + len - 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, at + len);
      o.connect(g).connect(band);
      o.start(at);
      o.stop(at + len + 0.02);
    };
    if (kind) {
      // Rauschen mit unruhiger Lautstärke (je aufgeregter, desto kräftiger)
      const n = ctx.createBufferSource();
      n.buffer = this.noise;
      n.loop = true;
      const ng = ctx.createGain();
      const base = kind === 'fight' ? 0.22 : kind === 'static' ? 0.12 : 0.14;
      ng.gain.value = base;
      const lfo = ctx.createOscillator();
      lfo.type = 'sawtooth';
      lfo.frequency.value = 5 + Math.random() * 6;
      const lg = ctx.createGain();
      lg.gain.value = base * 0.7;
      lfo.connect(lg).connect(ng.gain);
      n.connect(ng).connect(band);
      n.start(t0, Math.random());
      n.stop(stopAt);
      lfo.start(t0);
      lfo.stop(stopAt);
    }
    if (kind === 'alarm' || kind === 'fight') {
      // Zweiton-Warnung im Cockpit des Sprechers
      for (let at = t0 + 0.1; at < t0 + dur; at += 0.42) {
        tone(1320, at, 0.12, 0.07);
        tone(990, at + 0.15, 0.12, 0.07);
      }
    }
    if (kind === 'klaxon') {
      for (let at = t0 + 0.05; at < t0 + dur; at += 0.9) tone(420, at, 0.55, 0.06, 'sawtooth');
    }
    if (kind === 'fight') {
      // Eigenes Feuer und Einschläge im Hintergrund
      let at = t0 + 0.15;
      while (at < t0 + dur) {
        const burst = 2 + Math.floor(Math.random() * 3);
        for (let k = 0; k < burst; k++, at += 0.11) {
          const o = ctx.createOscillator();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(1300, at);
          o.frequency.exponentialRampToValueAtTime(220, at + 0.09);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime(0.12, at + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, at + 0.1);
          o.connect(g).connect(band);
          o.start(at);
          o.stop(at + 0.12);
        }
        // dumpfer Einschlag
        const n = ctx.createBufferSource();
        n.buffer = this.noise;
        n.playbackRate.value = 0.5;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(0.5, at + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.35);
        n.connect(g).connect(band);
        n.start(at, Math.random());
        n.stop(at + 0.4);
        at += 0.35 + Math.random() * 0.5;
      }
    }
    if (breath) {
      // Hastiges Einatmen: gefiltertes Rauschen, das an- und abschwillt
      const n = ctx.createBufferSource();
      n.buffer = this.noise;
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(700, t0);
      f.frequency.linearRampToValueAtTime(1400, t0 + 0.28);
      f.Q.value = 1.2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
      n.connect(f).connect(g).connect(band);
      n.start(t0, Math.random());
      n.stop(t0 + 0.35);
    }
  }

  // Kraftfeld am Hangarausgang: beim Abschalten fallendes Brummen mit Knistern, beim Einschalten steigendes Summen
  forceField(open, dist) {
    if (!this.ready) return;
    const vol = this.distGain(dist * 0.5) * 0.35;
    if (vol < 0.01) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const dur = open ? 1.1 : 1.4;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(open ? 220 : 55, t);
    o.frequency.exponentialRampToValueAtTime(open ? 40 : 180, t + dur);
    const o2 = ctx.createOscillator();
    o2.type = 'square';
    o2.frequency.setValueAtTime(open ? 223 : 56, t);
    o2.frequency.exponentialRampToValueAtTime(open ? 41 : 183, t + dur);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 900;
    f.Q.value = 4;
    const g = this.envGain(vol, open ? 0.02 : 0.5, dur);
    o.connect(f);
    o2.connect(f);
    f.connect(g);
    o.start(t);
    o2.start(t);
    o.stop(t + dur + 0.6);
    o2.stop(t + dur + 0.6);
    // Knistern (Entladung)
    const n = ctx.createBufferSource();
    n.buffer = this.noise;
    const nf = ctx.createBiquadFilter();
    nf.type = 'highpass';
    nf.frequency.value = 2500;
    const ng = this.envGain(vol * 0.6, 0.01, open ? 0.6 : 0.3);
    n.connect(nf).connect(ng);
    n.start(t, Math.random());
    n.stop(t + 0.8);
  }

  denied() {
    if (!this.ready || !this.throttle('denied', 0.3)) return;
    this.beep(160, 0.15, 0.18, 'square');
  }

  // ---------- Musik ----------
  startMusic() {
    if (!CONFIG.music || CONFIG.music.length === 0 || this.music) return;
    this.music = new Audio();
    this.music.preload = 'auto';
    // Ein einzelner Titel läuft nahtlos in Schleife
    this.music.loop = CONFIG.music.length === 1;
    this.music.addEventListener('ended', () => this.nextTrack());
    this.music.addEventListener('error', () => this.nextTrack());
    this.musicIndex = 0;
    this.playTrack();
  }

  playTrack() {
    if (!this.music) return;
    this.music.src = CONFIG.music[this.musicIndex % CONFIG.music.length];
    this.applyVolumes();
    this.music.play().catch(() => {});
  }

  nextTrack() {
    this.musicIndex++;
    // Bei durchgehenden Fehlern nicht endlos schleifen
    if (this.musicIndex > CONFIG.music.length * 3) return;
    this.playTrack();
  }
}
