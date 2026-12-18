// Einstiegspunkt: Module verbinden und die Spielschleife starten.

import { Input, loadSettings } from './input.js';
import { AudioSystem } from './audio.js';
import { UI } from './hud.js';
import { AdminPanel } from './admin.js';
import { Game } from './game.js';

function boot() {
  // Erst den schwarzen Ladebildschirm zeichnen, dann die schwere Welt aufbauen.
  // Sonst blockiert der Aufbau den ersten Paint und der Start bleibt weiß.
  requestAnimationFrame(() => {
    const settings = loadSettings();
    const input = new Input(settings);
    const audio = new AudioSystem(settings);
    const ui = new UI(settings, input, audio);
    const game = new Game(document.getElementById('game-canvas'), settings, input, audio, ui);
    ui.game = game;
    ui.admin = new AdminPanel(settings, input, audio, ui);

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
    document.getElementById('loading').classList.add('hidden');
    requestAnimationFrame(frame);
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
