// Eingabe: Tastatur + Gamepad mit frei belegbaren Aktionen.
// Jede Aktion liefert einen Wert 0..1. Belegungen werden im localStorage gespeichert.

const STORAGE_KEY = 'spaceRangers.settings.v1';

export const ACTIONS = [
  { id: 'pitchUp', label: 'Nase hoch' },
  { id: 'pitchDown', label: 'Nase runter' },
  { id: 'yawLeft', label: 'Gieren links' },
  { id: 'yawRight', label: 'Gieren rechts' },
  { id: 'rollLeft', label: 'Rollen links' },
  { id: 'rollRight', label: 'Rollen rechts' },
  { id: 'throttleUp', label: 'Schub erhöhen' },
  { id: 'throttleDown', label: 'Schub verringern' },
  { id: 'boost', label: 'Boost (Nachbrenner)' },
  { id: 'brake', label: 'Bremsen' },
  { id: 'fireLaser', label: 'Laser feuern' },
  { id: 'fireMissile', label: 'Rakete abfeuern' },
  { id: 'nextTarget', label: 'Nächstes Ziel' },
  { id: 'camera', label: 'Kamera wechseln' },
  { id: 'cmdAttack', label: 'Staffel: Mein Ziel angreifen / freie Jagd' },
  { id: 'cmdCover', label: 'Staffel: Formation / Deckung' },
  { id: 'cmdDefend', label: 'Staffel: Station verteidigen' },
  { id: 'powerEngines', label: 'Energie: Antrieb' },
  { id: 'powerWeapons', label: 'Energie: Waffen' },
  { id: 'powerShields', label: 'Energie: Schilde' },
  { id: 'powerBalance', label: 'Energie: Ausgleich' },
  { id: 'shieldFront', label: 'Schild nach vorn bündeln' },
  { id: 'shieldRear', label: 'Schild nach hinten bündeln' },
  { id: 'countermeasure', label: 'Täuschkörper' },
  { id: 'pause', label: 'Pause / Menü' },
];

// Gamepad-Bindung: { type: 'button', index } oder { type: 'axis', index, sign: 1|-1 }
export const DEFAULT_SETTINGS = {
  keys: {
    pitchUp: ['ArrowDown', null],
    pitchDown: ['ArrowUp', null],
    yawLeft: ['ArrowLeft', 'KeyA'],
    yawRight: ['ArrowRight', 'KeyD'],
    rollLeft: ['KeyQ', null],
    rollRight: ['KeyE', null],
    throttleUp: ['KeyW', null],
    throttleDown: ['KeyS', null],
    boost: ['ShiftLeft', 'ShiftRight'],
    brake: ['KeyC', null],
    fireLaser: ['Space', 'KeyJ'],
    fireMissile: ['KeyF', 'KeyK'],
    nextTarget: ['KeyT', null],
    camera: ['KeyV', null],
    cmdAttack: ['KeyG', null],
    cmdCover: ['KeyH', null],
    cmdDefend: ['KeyR', null],
    powerEngines: ['Digit1', null],
    powerWeapons: ['Digit2', null],
    powerShields: ['Digit3', null],
    powerBalance: ['Digit4', null],
    shieldFront: ['Digit5', null],
    shieldRear: ['Digit6', null],
    countermeasure: ['KeyX', null],
    pause: ['Escape', 'KeyP'],
  },
  pad: {
    pitchUp: { type: 'axis', index: 1, sign: 1 },
    pitchDown: { type: 'axis', index: 1, sign: -1 },
    yawLeft: { type: 'axis', index: 0, sign: -1 },
    yawRight: { type: 'axis', index: 0, sign: 1 },
    rollLeft: { type: 'button', index: 4 },
    rollRight: { type: 'button', index: 5 },
    throttleUp: { type: 'axis', index: 3, sign: -1 },
    throttleDown: { type: 'axis', index: 3, sign: 1 },
    boost: { type: 'button', index: 0 },
    brake: { type: 'button', index: 6 },
    fireLaser: { type: 'button', index: 7 },
    fireMissile: { type: 'button', index: 2 },
    nextTarget: { type: 'button', index: 3 },
    camera: { type: 'button', index: 1 },
    cmdAttack: { type: 'button', index: 12 },
    cmdCover: { type: 'button', index: 13 },
    cmdDefend: { type: 'button', index: 14 },
    powerEngines: { type: 'button', index: 10 },
    powerWeapons: { type: 'button', index: 8 },
    powerShields: { type: 'button', index: 11 },
    powerBalance: null,
    shieldFront: null,
    shieldRear: null,
    countermeasure: { type: 'button', index: 15 },
    pause: { type: 'button', index: 9 },
  },
  invertPitch: false,
  sensitivity: 1.0,
  deadzone: 0.18,
  volumeMaster: 0.8,
  volumeSfx: 0.9,
  volumeMusic: 0.5,
  volumeVoice: 0.9,
  bloom: true,
  msaa: true, // Kantenglättung (wirkt nach Neuladen)
  autoRes: true, // Auflösung automatisch an die Bildrate anpassen
  reflections: true, // echte Bodenspiegelung im Hangar (Improvements 6b)
};

function clone(o) {
  return JSON.parse(JSON.stringify(o));
}

export function loadSettings() {
  const s = clone(DEFAULT_SETTINGS);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      for (const k of Object.keys(s)) {
        if (saved[k] === undefined) continue;
        if (k === 'keys' || k === 'pad') Object.assign(s[k], saved[k]);
        else s[k] = saved[k];
      }
    }
  } catch (e) {
    /* localStorage evtl. nicht verfügbar */
  }
  return s;
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    /* ignorieren */
  }
}

export function resetSettings() {
  return clone(DEFAULT_SETTINGS);
}

const KEY_NAMES = {
  Space: 'Leertaste', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→',
  ShiftLeft: 'Shift links', ShiftRight: 'Shift rechts', ControlLeft: 'Strg links',
  ControlRight: 'Strg rechts', AltLeft: 'Alt', AltRight: 'AltGr', Escape: 'Esc',
  Enter: 'Enter', Tab: 'Tab', Backspace: 'Rück',
};

export function keyName(code) {
  if (!code) return '—';
  if (KEY_NAMES[code]) return KEY_NAMES[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num ' + code.slice(6);
  return code;
}

const PAD_BUTTON_NAMES = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'Select', 'Start', 'L3', 'R3', 'D↑', 'D↓', 'D←', 'D→', 'Home'];
const PAD_AXIS_NAMES = ['Linker Stick X', 'Linker Stick Y', 'Rechter Stick X', 'Rechter Stick Y'];

export function padName(b) {
  if (!b) return '—';
  if (b.type === 'button') return 'Taste ' + (PAD_BUTTON_NAMES[b.index] || b.index);
  const n = PAD_AXIS_NAMES[b.index] || 'Achse ' + b.index;
  return n + (b.sign > 0 ? ' +' : ' −');
}

export class Input {
  constructor(settings) {
    this.settings = settings;
    this.keysDown = new Set();
    this.values = {};
    this.prev = {};
    this.pressedEdge = {};
    this.capture = null; // Callback für Neubelegung
    this.gamepadConnected = false;
    for (const a of ACTIONS) {
      this.values[a.id] = 0;
      this.prev[a.id] = 0;
      this.pressedEdge[a.id] = false;
    }
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.keysDown.delete(e.code));
    window.addEventListener('blur', () => this.keysDown.clear());
    window.addEventListener('gamepadconnected', () => (this.gamepadConnected = true));
    window.addEventListener('gamepaddisconnected', () => (this.gamepadConnected = !!this.getPad()));
  }

  onKeyDown(e) {
    if (this.capture && this.capture.kind === 'key') {
      e.preventDefault();
      const cb = this.capture.cb;
      this.capture = null;
      cb(e.code);
      return;
    }
    // Spieltasten sollen die Seite nicht scrollen
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
    this.keysDown.add(e.code);
  }

  getPad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) if (p && p.connected) return p;
    return null;
  }

  // Wartet auf eine Taste (kind = 'key') oder Gamepad-Eingabe (kind = 'pad').
  startCapture(kind, cb) {
    this.capture = { kind, cb, baseline: null };
  }

  cancelCapture() {
    this.capture = null;
  }

  pollCapture() {
    if (!this.capture || this.capture.kind !== 'pad') return;
    const pad = this.getPad();
    if (!pad) return;
    // Erst Ruhezustand merken, damit gedrückt gehaltene Tasten nicht sofort zählen
    if (!this.capture.baseline) {
      this.capture.baseline = {
        buttons: pad.buttons.map((b) => b.value > 0.5),
        axes: pad.axes.slice(),
      };
      return;
    }
    const base = this.capture.baseline;
    for (let i = 0; i < pad.buttons.length; i++) {
      if (pad.buttons[i].value > 0.5 && !base.buttons[i]) {
        const cb = this.capture.cb;
        this.capture = null;
        cb({ type: 'button', index: i });
        return;
      }
    }
    for (let i = 0; i < pad.axes.length; i++) {
      const v = pad.axes[i];
      if (Math.abs(v) > 0.65 && Math.abs(v - base.axes[i]) > 0.5) {
        const cb = this.capture.cb;
        this.capture = null;
        cb({ type: 'axis', index: i, sign: v > 0 ? 1 : -1 });
        return;
      }
    }
  }

  padValue(pad, b) {
    if (!pad || !b) return 0;
    if (b.type === 'button') {
      const btn = pad.buttons[b.index];
      return btn ? btn.value : 0;
    }
    const raw = pad.axes[b.index] || 0;
    const v = raw * b.sign;
    const dz = this.settings.deadzone;
    if (v <= dz) return 0;
    return Math.min(1, (v - dz) / (1 - dz));
  }

  update() {
    this.pollCapture();
    const pad = this.getPad();
    this.gamepadConnected = !!pad;
    const s = this.settings;
    for (const a of ACTIONS) {
      let v = 0;
      const keys = s.keys[a.id] || [];
      for (const k of keys) if (k && this.keysDown.has(k)) v = 1;
      if (pad) v = Math.max(v, this.padValue(pad, s.pad[a.id]));
      // Während einer Neubelegung keine Spielaktionen auslösen
      if (this.capture) v = 0;
      this.pressedEdge[a.id] = v > 0.5 && this.prev[a.id] <= 0.5;
      this.prev[a.id] = v;
      this.values[a.id] = v;
    }
  }

  value(id) {
    return this.values[id] || 0;
  }

  pressed(id) {
    return !!this.pressedEdge[id];
  }

  // Achse aus zwei Aktionen (positiv − negativ)
  axis(pos, neg) {
    return this.value(pos) - this.value(neg);
  }
}
