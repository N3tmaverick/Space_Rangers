// Admin-Bereich: Tasten- und Gamepad-Belegung sowie Einstellungen.

import { ACTIONS, keyName, padName, saveSettings, resetSettings } from './input.js';

const $ = (id) => document.getElementById(id);

export class AdminPanel {
  constructor(settings, input, audio, ui) {
    this.settings = settings;
    this.input = input;
    this.audio = audio;
    this.ui = ui;
    this.activeBtn = null;
    this.tbody = $('bind-table-body');
    this.notice = $('admin-notice');
    this.padStatus = $('pad-status');

    $('btn-admin-back').onclick = () => {
      this.cancelCapture();
      ui.closeAdmin();
    };
    $('btn-admin-reset').onclick = () => {
      this.cancelCapture();
      const d = resetSettings();
      for (const k of Object.keys(d)) this.settings[k] = d[k];
      this.save();
      this.render();
      this.setNotice('Standardbelegung wiederhergestellt.');
    };

    this.bindSetting('opt-invert', 'invertPitch', 'checkbox');
    this.bindSetting('opt-bloom', 'bloom', 'checkbox');
    this.bindSetting('opt-msaa', 'msaa', 'checkbox');
    this.bindSetting('opt-autores', 'autoRes', 'checkbox');
    this.bindSetting('opt-reflect', 'reflections', 'checkbox');
    this.bindSetting('opt-sens', 'sensitivity', 'range');
    this.bindSetting('opt-deadzone', 'deadzone', 'range');
    this.bindSetting('opt-vol-master', 'volumeMaster', 'range');
    this.bindSetting('opt-vol-sfx', 'volumeSfx', 'range');
    this.bindSetting('opt-vol-music', 'volumeMusic', 'range');
    this.bindSetting('opt-vol-voice', 'volumeVoice', 'range');
    this.render();
  }

  bindSetting(id, key, kind) {
    const el = $(id);
    const out = $(id + '-val');
    const handler = () => {
      this.settings[key] = kind === 'checkbox' ? el.checked : parseFloat(el.value);
      if (out) out.textContent = Math.round(this.settings[key] * 100) + '%';
      this.save();
    };
    el.addEventListener('input', handler);
    el.addEventListener('change', handler);
    this.syncers = this.syncers || [];
    this.syncers.push(() => {
      if (kind === 'checkbox') el.checked = !!this.settings[key];
      else el.value = this.settings[key];
      if (out) out.textContent = Math.round(this.settings[key] * 100) + '%';
    });
  }

  save() {
    saveSettings(this.settings);
    this.audio.applyVolumes();
  }

  setNotice(text) {
    this.notice.textContent = text;
  }

  open() {
    this.render();
    this.setNotice('Klick auf eine Belegung und drücke dann die gewünschte Taste bzw. Gamepad-Taste/-Achse. Rechtsklick löscht eine Belegung.');
  }

  close() {
    this.cancelCapture();
  }

  cancelCapture() {
    this.input.cancelCapture();
    if (this.activeBtn) this.activeBtn.classList.remove('capturing');
    this.activeBtn = null;
    this.render();
  }

  render() {
    for (const s of this.syncers || []) s();
    this.tbody.innerHTML = '';
    for (const a of ACTIONS) {
      const tr = document.createElement('tr');
      const td0 = document.createElement('td');
      td0.textContent = a.label;
      tr.appendChild(td0);
      for (let slot = 0; slot < 2; slot++) {
        const td = document.createElement('td');
        const b = document.createElement('button');
        b.className = 'bind';
        b.textContent = keyName(this.settings.keys[a.id][slot]);
        b.onclick = () => this.captureKey(a, slot, b);
        b.oncontextmenu = (ev) => {
          ev.preventDefault();
          this.settings.keys[a.id][slot] = null;
          this.save();
          this.render();
        };
        td.appendChild(b);
        tr.appendChild(td);
      }
      const td = document.createElement('td');
      const b = document.createElement('button');
      b.className = 'bind pad';
      b.textContent = padName(this.settings.pad[a.id]);
      b.onclick = () => this.capturePad(a, b);
      b.oncontextmenu = (ev) => {
        ev.preventDefault();
        this.settings.pad[a.id] = null;
        this.save();
        this.render();
      };
      td.appendChild(b);
      tr.appendChild(td);
      this.tbody.appendChild(tr);
    }
  }

  beginCapture(btn) {
    if (this.activeBtn === btn) {
      this.cancelCapture();
      return false;
    }
    if (this.activeBtn) this.cancelCapture();
    this.activeBtn = btn;
    btn.classList.add('capturing');
    return true;
  }

  captureKey(action, slot, btn) {
    // Nach render() ist btn evtl. neu – Aktion & Slot merken
    if (!this.beginCapture(btn)) return;
    btn.textContent = 'Taste drücken…';
    this.input.startCapture('key', (code) => {
      this.activeBtn = null;
      // Doppelte Belegung bei anderen Aktionen entfernen
      let moved = null;
      for (const other of ACTIONS) {
        const keys = this.settings.keys[other.id];
        for (let i = 0; i < 2; i++) {
          if (keys[i] === code && !(other.id === action.id && i === slot)) {
            keys[i] = null;
            moved = other.label;
          }
        }
      }
      this.settings.keys[action.id][slot] = code;
      this.save();
      this.render();
      this.setNotice(
        `„${action.label}“ → ${keyName(code)}` + (moved ? ` (von „${moved}“ entfernt)` : '')
      );
    });
  }

  capturePad(action, btn) {
    if (!this.input.getPad()) {
      this.setNotice('Kein Gamepad erkannt. Gamepad verbinden und eine Taste darauf drücken.');
      return;
    }
    if (!this.beginCapture(btn)) return;
    btn.textContent = 'Gamepad-Taste/Achse…';
    this.input.startCapture('pad', (binding) => {
      this.activeBtn = null;
      let moved = null;
      for (const other of ACTIONS) {
        const b = this.settings.pad[other.id];
        if (other.id !== action.id && b && b.type === binding.type && b.index === binding.index && (b.type === 'button' || b.sign === binding.sign)) {
          this.settings.pad[other.id] = null;
          moved = other.label;
        }
      }
      this.settings.pad[action.id] = binding;
      this.save();
      this.render();
      this.setNotice(`„${action.label}“ → ${padName(binding)}` + (moved ? ` (von „${moved}“ entfernt)` : ''));
    });
  }

  // Wird jedes Frame aufgerufen, solange der Admin-Bereich offen ist
  tick() {
    const pad = this.input.getPad();
    this.padStatus.textContent = pad ? `🎮 Verbunden: ${pad.id}` : 'Kein Gamepad verbunden – Gamepad anschließen und eine Taste drücken.';
  }
}
