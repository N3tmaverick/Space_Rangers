// Englische Funksprüche: Sprachausgabe des Browsers (Web Speech API, ohne Audiodateien), Funk-Klicken über
// die Web-Audio-API und Untertitel im HUD. Sprüche werden nach Vorrang eingereiht, gedrosselt (je Anlass eine
// Mindestpause) und verfallen, wenn sie zu lange warten – so bleibt der Funk lebendig, aber kein Dauergeplapper.

import { CONFIG } from './config.js';
import { VOICE_LINES } from './voicelines.js';

// Sprachclips nach Text (Kleinschreibung, nur Buchstaben/Ziffern) – so findet ein Spruch seinen Clip
const normText = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const CLIP_BY_TEXT = new Map(VOICE_LINES.map((l) => [normText(l.text), l]));
export function clipFor(text) {
  return CLIP_BY_TEXT.get(normText(text)) || null;
}

const synth = typeof window !== 'undefined' && window.speechSynthesis ? window.speechSynthesis : null;

// Stimmungen: Die Sprachausgabe kennt nur Tempo, Tonhöhe und Lautstärke. Gefühl entsteht deshalb aus dem
// Zusammenspiel: aufgeregte Sprüche werden in Satzstücke zerlegt, die schneller und mit steigender, zitternder
// Tonhöhe gesprochen werden (sich überschlagende Stimme); dazu kommt ein passender Hintergrund im Funk
// (Warnton im Cockpit, Laserfeuer, stärkeres Rauschen, hastiges Atmen). Ruhige Sprüche sind langsamer und tiefer.
//   rate/pitch: Faktoren auf die Grundstimme des Sprechers · split: in Satzstücke zerlegen
//   rise: Tonhöhenanstieg je Satzstück · shake: zufälliges Zittern der Tonhöhe je Stück
//   bed: Hintergrund im Funk (audio.radioBed) · breath: hastiges Einatmen vor dem Spruch
export const MOODS = {
  calm: { rate: 0.94, pitch: 0.96, volume: 0.85, split: false, rise: 0, shake: 0, bed: null },
  control: { rate: 0.98, pitch: 0.94, volume: 0.9, split: false, rise: 0, shake: 0, bed: null },
  tense: { rate: 1.06, pitch: 1.04, volume: 0.95, split: false, rise: 0, shake: 0.03, bed: 'static' },
  urgent: { rate: 1.14, pitch: 1.09, volume: 1, split: true, rise: 0.035, shake: 0.04, bed: 'alarm' },
  panic: { rate: 1.24, pitch: 1.16, volume: 1, split: true, rise: 0.05, shake: 0.06, bed: 'fight', breath: true },
  cheer: { rate: 1.1, pitch: 1.13, volume: 1, split: true, rise: -0.03, shake: 0.04, bed: null },
  grim: { rate: 0.86, pitch: 0.86, volume: 0.85, split: false, rise: 0, shake: 0, bed: 'static' },
  alarm: { rate: 1.08, pitch: 1.0, volume: 1, split: true, rise: 0.03, shake: 0.03, bed: 'klaxon' },
};
// Standardstimmung je Funkklasse, wenn ein Spruch keine eigene angibt
const DEFAULT_MOOD = { friend: 'calm', control: 'control', alert: 'alarm' };

// Text in Satzstücke zerlegen (an ! ? . , … und Gedankenstrichen), Satzzeichen bleiben am Stück
export function splitPhrases(text) {
  const parts = text.match(/[^!?.,;…—]+[!?.,;…—]*\s*/g) || [text];
  const out = [];
  for (const p of parts) {
    const t = p.trim();
    if (!t) continue;
    // Sehr kurze Stücke (ein Wort ohne Gewicht) an das vorige hängen, damit es nicht abgehackt klingt
    if (out.length && t.replace(/[^a-z]/gi, '').length < 3) out[out.length - 1] += ' ' + t;
    else out.push(t);
  }
  return out.length ? out : [text];
}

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
    if (this.audio && this.audio.stopVoice) this.audio.stopVoice();
    clearTimeout(this.clipEnd);
    if (this.audio && this.audio.stopRadioBed) this.audio.stopRadioBed();
  }

  // Pause im Spiel: laufenden Spruch anhalten bzw. fortsetzen
  pause() {
    if (synth && synth.speaking) synth.pause();
    if (this.audio && this.audio.stopVoice) this.audio.stopVoice();
    if (this.audio && this.audio.stopRadioBed) this.audio.stopRadioBed();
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
  // einer ganzen Gruppe von Anlässen), cls ('friend' | 'control' | 'alert'), mood (siehe MOODS)
  say(speaker, lines, opts = {}) {
    const { prio = 1, key = null, cooldown = 0, group = null, groupCooldown = 0, cls = 'friend' } = opts;
    const mood = MOODS[opts.mood] ? opts.mood : DEFAULT_MOOD[cls] || 'calm';
    if (!speaker) return false;
    // Erst prüfen, ohne zu sperren, dann beide Sperren setzen
    const free = (k) => !k || !(this.cool.has(k) && this.t < this.cool.get(k));
    if (!free(key) || !free(group)) return false;
    this.ready(key, cooldown);
    this.ready(group, groupCooldown);
    // Varianten mit Sprachclip (emotional eingesprochen) haben Vorrang vor der Sprachausgabe des Browsers
    let pool = Array.isArray(lines) ? lines : [lines];
    const role = cls === 'friend' ? 'pilot' : 'control';
    const withClip = pool.filter((t) => clipFor(t) && clipFor(t).role === role);
    if (withClip.length) pool = withClip;
    const text = pool[Math.floor(Math.random() * pool.length)];
    this.queue.push({ speaker, text, prio, cls, mood, at: this.t });
    // Wichtiges unterbricht laufendes Geplauder
    if (prio >= 3 && this.current && this.current.prio <= 1 && this.t < this.busyUntil) {
      this.stop();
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

  // Sprechweise eines Spruchs: Liste der Satzstücke mit Tempo, Tonhöhe und Lautstärke (auch für Tests)
  delivery(m) {
    const M = MOODS[m.mood] || MOODS.calm;
    const h = hash(m.speaker);
    const control = m.cls === 'control';
    // Grundstimme: Leitstelle ruhig und tiefer, Piloten schneller und je Rufzeichen etwas anders
    const basePitch = control ? 0.85 : 0.86 + (h % 9) * 0.035;
    const baseRate = control ? 1.02 : 1.05 + (h % 5) * 0.03;
    const pieces = M.split ? splitPhrases(m.text) : [m.text];
    return pieces.map((text, i) => {
      const shake = M.shake ? (Math.random() * 2 - 1) * M.shake : 0;
      // Ausrufe werden etwas höher und schneller herausgestoßen
      const excl = /!\s*$/.test(text) && M.split ? 0.04 : 0;
      return {
        text,
        pitch: Math.max(0.5, Math.min(1.7, basePitch * M.pitch * (1 + M.rise * i + shake + excl))),
        rate: Math.max(0.7, Math.min(1.6, baseRate * M.rate * (1 + excl * 0.5))),
        volume: M.volume,
      };
    });
  }

  play(m) {
    const R = CONFIG.radio;
    const M = MOODS[m.mood] || MOODS.calm;
    this.current = m;
    this.hud.radioLine(m.speaker, m.text, m.cls);
    // Sprachclip vorhanden und dekodiert: abspielen statt Sprachausgabe
    const clip0 = clipFor(m.text);
    const clip = clip0 && clip0.role === (m.cls === 'friend' ? 'pilot' : 'control') ? clip0 : null;
    const vol0 = this.voiceVolume();
    if (clip && this.audio && this.audio.hasVoice && this.audio.hasVoice(clip.id)) {
      this.log.push({ t: Math.round(this.t * 10) / 10, speaker: m.speaker, text: m.text, mood: m.mood, clip: clip.id });
      if (this.log.length > 80) this.log.shift();
      if (vol0 < 0.01) {
        this.busyUntil = this.t + 0.5 + m.text.length * 0.06 + R.minGap;
        return;
      }
      this.audio.radioClick(true);
      const dur = this.audio.playVoice(clip.id, Math.min(1, vol0 * 1.1));
      this.busyUntil = this.t + dur + R.minGap;
      if (M.bed) this.audio.radioBed(M.bed, dur, false);
      this.clipEnd = setTimeout(() => this.audio.radioClick(false), dur * 1000);
      return;
    }
    const parts = this.delivery(m);
    this.log.push({ t: Math.round(this.t * 10) / 10, speaker: m.speaker, text: m.text, mood: m.mood, parts: parts.map((p) => ({ text: p.text, pitch: +p.pitch.toFixed(3), rate: +p.rate.toFixed(3) })) });
    if (this.log.length > 80) this.log.shift();
    // Geschätzte Sprechdauer – Mindestabstand auch ohne Sprachausgabe; schnelleres Sprechen ist früher fertig
    const speakTime = 0.5 + (m.text.length * 0.06) / M.rate + (parts.length - 1) * 0.12;
    this.busyUntil = this.t + speakTime + R.minGap;
    const vol = this.voiceVolume();
    if (!synth || vol < 0.01 || typeof SpeechSynthesisUtterance === 'undefined') return;
    this.audio.radioClick(true);
    if (M.bed || M.breath) this.audio.radioBed(M.bed, speakTime, M.breath);
    const h = hash(m.speaker);
    const voice = this.voices.length ? this.voices[h % this.voices.length] : null;
    parts.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p.text);
      u.lang = 'en-US';
      if (voice) u.voice = voice;
      u.pitch = p.pitch;
      u.rate = p.rate;
      u.volume = Math.min(1, vol * p.volume);
      if (i === parts.length - 1) u.onend = () => this.audio.radioClick(false);
      synth.speak(u);
    });
  }
}
