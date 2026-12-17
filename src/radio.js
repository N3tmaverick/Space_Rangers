// Englische Funksprüche: Sprachausgabe des Browsers (Web Speech API, ohne Audiodateien), Funk-Klicken über
// die Web-Audio-API und Untertitel im HUD. Sprüche werden nach Vorrang eingereiht, gedrosselt (je Anlass eine
// Mindestpause) und verfallen, wenn sie zu lange warten – so bleibt der Funk lebendig, aber kein Dauergeplapper.

import { CONFIG } from './config.js';

const synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;

// Einfacher Hash für eine feste Stimme je Sprecher
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export class Radio {
  constructor(settings, audio, hud) {
    this.settings = settings;
    this.audio = audio;
    this.hud = hud;
    this.queue = [];
    this.cool = new Map();
    this.t = 0;
    this.busyUntil = 0;
    this.log = []; // zuletzt gesprochene Sprüche (für Tests und Fehlersuche)
    this.voices = [];
    if (synth) {
      this.loadVoices();
      synth.addEventListener?.('voiceschanged', () => this.loadVoices());
    }
  }

  loadVoices() {
    const all = synth.getVoices();
    const en = all.filter((v) => /^en([-_]|$)/i.test(v.lang));
    // Lokale Stimmen zuerst (funktionieren offline und ohne Verzögerung)
    en.sort((a, b) => (b.localService ? 1 : 0) - (a.localService ? 1 : 0));
    this.voices = en;
  }

  reset() {
    this.queue = [];
    this.cool.clear();
    this.t = 0;
    this.busyUntil = 0;
    this.log = [];
    this.current = null;
    this.stop();
    // Nach einer Pause bliebe die Sprachausgabe in Chrome sonst angehalten (auch nach cancel)
    if (synth) synth.resume();
  }

  stop() {
    if (synth) synth.cancel();
  }

  // Pause im Spiel: laufenden Spruch anhalten bzw. fortsetzen
  pause() {
    if (synth && synth.speaking) synth.pause();
  }

  resume() {
    if (synth) synth.resume();
  }

  // Darf ein Anlass (key) wieder funken? Setzt die Sperre gleich mit.
  ready(key, cooldown) {
    if (!key) return true;
    const until = this.cool.get(key);
    if (until !== undefined && this.t < until) return false;
    this.cool.set(key, this.t + cooldown);
    return true;
  }

  // speaker: Rufzeichen (z. B. 'Blue 3'), lines: Text oder Liste von Varianten.
  // opts: prio 1 (Geplauder) … 3 (wichtig), key/cooldown (Drosselung je Anlass), group/groupCooldown (Drosselung
  // einer ganzen Gruppe von Anlässen), cls ('friend' | 'control' | 'alert')
  say(speaker, lines, opts = {}) {
    const { prio = 1, key = null, cooldown = 0, group = null, groupCooldown = 0, cls = 'friend' } = opts;
    if (!speaker) return false;
    // Erst prüfen, ohne zu sperren, dann beide Sperren setzen
    const free = (k) => !k || !(this.cool.has(k) && this.t < this.cool.get(k));
    if (!free(key) || !free(group)) return false;
    this.ready(key, cooldown);
    this.ready(group, groupCooldown);
    const text = Array.isArray(lines) ? lines[Math.floor(Math.random() * lines.length)] : lines;
    this.queue.push({ speaker, text, prio, cls, at: this.t });
    // Wichtiges unterbricht laufendes Geplauder
    if (prio >= 3 && this.current && this.current.prio <= 1 && this.t < this.busyUntil) {
      if (synth) synth.cancel();
      this.busyUntil = this.t + 0.3;
      this.current = null;
    }
    this.queue.sort((a, b) => b.prio - a.prio || a.at - b.at);
    while (this.queue.length > CONFIG.radio.queueMax) this.queue.pop();
    return true;
  }

  update(dt) {
    const R = CONFIG.radio;
    this.t += dt;
    // Veraltetes Geplauder verfällt (wichtige Sprüche bleiben länger)
    this.queue = this.queue.filter((m) => this.t - m.at < R.maxAge * (m.prio >= 3 ? 2 : 1));
    if (this.t < this.busyUntil) return;
    if (synth && synth.speaking) {
      // Hängt die Sprachausgabe (bekannter Browserfehler), nach einer Weile abbrechen
      if (this.t > this.busyUntil + 8) synth.cancel();
      else return;
    }
    const next = this.queue.shift();
    if (next) this.play(next);
  }

  voiceVolume() {
    const s = this.settings;
    return Math.max(0, Math.min(1, (s.volumeVoice ?? 0.9) * s.volumeMaster));
  }

  play(m) {
    const R = CONFIG.radio;
    this.current = m;
    this.hud.radioLine(m.speaker, m.text, m.cls);
    this.log.push({ t: Math.round(this.t * 10) / 10, speaker: m.speaker, text: m.text });
    if (this.log.length > 80) this.log.shift();
    // Geschätzte Sprechdauer (Sprechtempo ~1,15) – Mindestabstand auch ohne Sprachausgabe
    this.busyUntil = this.t + 0.5 + m.text.length * 0.06 + R.minGap;
    const vol = this.voiceVolume();
    if (!synth || vol < 0.01 || typeof SpeechSynthesisUtterance === 'undefined') return;
    this.audio.radioClick(true);
    const u = new SpeechSynthesisUtterance(m.text);
    u.lang = 'en-US';
    const h = hash(m.speaker);
    if (this.voices.length) u.voice = this.voices[h % this.voices.length];
    const control = m.cls === 'control';
    // Leitstelle ruhig und tiefer, Piloten schneller und je Rufzeichen etwas anders
    u.pitch = control ? 0.85 : 0.8 + (h % 9) * 0.06;
    u.rate = control ? 1.05 : 1.12 + (h % 5) * 0.04;
    u.volume = vol;
    u.onend = () => this.audio.radioClick(false);
    synth.speak(u);
  }
}
