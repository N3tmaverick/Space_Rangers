// Soundeffekte werden mit der Web-Audio-API synthetisiert (keine Dateien nötig).
// Hintergrundmusik: Dateiliste in CONFIG.music (HTML-Audio-Element, Lautstärke = Musik × Gesamt).

import { CONFIG } from './config.js';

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

  laser(enemy = false, dist) {
    if (!this.ready) return;
    const vol = this.distGain(dist) * (enemy ? 0.22 : 0.28);
    if (vol < 0.01) return;
    if (enemy && !this.throttle('elaser', 0.05)) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = enemy ? 'sawtooth' : 'square';
    const f0 = enemy ? 620 : 1300;
    const f1 = enemy ? 140 : 260;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + 0.16);
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = enemy ? 1800 : 3200;
    const g = this.envGain(vol, 0.005, 0.17);
    o.connect(filt).connect(g);
    o.start(t);
    o.stop(t + 0.2);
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
