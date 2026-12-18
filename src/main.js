// Einstiegspunkt: Module verbinden und die Spielschleife starten.

import { Input, loadSettings } from './input.js';
import { AudioSystem } from './audio.js';
import { UI } from './hud.js';
import { AdminPanel } from './admin.js';
import { Game } from './game.js';

function boot() {
  const settings = loadSettings();
  const input = new Input(settings);
  const audio = new AudioSystem(settings);
  const ui = new UI(settings, input, audio);
  const game = new Game(document.getElementById('game-canvas'), settings, input, audio, ui);
  ui.game = game;
  ui.admin = new AdminPanel(settings, input, audio, ui);

  // Für Tests/Debugging erreichbar
  window.__spaceRangers = { game, ui, input, audio, settings };
  window.__controlsTest = {
    getYaw() {
      const f = game.player.forward();
      return Math.atan2(-f.x, -f.z);
    },
    getSpeed() {
      return game.player.speed || 0;
    },
    setKeys(codes) {
      input.keysDown.clear();
      for (const c of codes || []) input.keysDown.add(c);
    },
  };

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    try {
      game.update(dt);
      ui.updateMenus();
    } catch (err) {
      console.error(err);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.getElementById('loading').classList.add('hidden');
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
