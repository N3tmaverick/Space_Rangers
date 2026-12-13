# Space Rangers

Weltraum-Kampfspiel im Browser, gebaut mit [three.js](https://threejs.org).
Du bist Space Ranger: Starte mit deinem Jäger *Falke* aus dem Hangar des Trägers *Bastion*,
vernichte die feindlichen *Krait*-Jäger und die drei Kampfkreuzer.

## Spielen

**Einfach:** `index.html` im Browser öffnen (Doppelklick genügt – das fertige Bundle liegt in `dist/`).

**Mit lokalem Server** (empfohlen, z.B. für Gamepads in manchen Browsern):

```bash
npm install
npm start          # baut das Spiel und startet http://localhost:8080
```

## Spielprinzip

- Du startest im Hangar des eigenen Trägers. Gib Schub und fliege aus der Öffnung.
- Rund um dich liegen feindliche Kampfkreuzer. Aus ihren Hangars (rot beleuchtete Öffnung) starten laufend Jäger.
- Die Kreuzer haben **Geschütztürme**, die mit Lasern auf dich schießen. Türme kannst du abschießen.
- **Waffen:** Laser (unbegrenzt, können überhitzen) und **Raketen (max. 10)**, die das erfasste Ziel verfolgen.
- **Aufmunitionieren:** Fliege zurück in den Hangar des Trägers. Dort werden Raketen auf 10 aufgefüllt, Schild und Rumpf repariert.
- **Kreuzer zerstören:** Fliege in den Hangar eines Kreuzers. Dort sind nur Raketen einsetzbar. Zwei Raketentreffer
  auf den Reaktorkern bringen den Kreuzer zur Explosion – verlasse den Hangar rechtzeitig!
  (Von außen ist der Rumpf nur extrem langsam zu beschädigen.)
- Sieg, wenn alle Kreuzer zerstört sind. Du hast 3 Leben.

## Steuerung (Standard)

| Aktion | Tastatur | Gamepad |
|---|---|---|
| Nicken (Nase hoch/runter) | ↓ / ↑ | Linker Stick Y |
| Gieren | ← / → oder A / D | Linker Stick X |
| Rollen | Q / E | LB / RB |
| Schub erhöhen / verringern | W / S | Rechter Stick Y |
| Boost (Nachbrenner) | Shift | A |
| Bremsen | C | LT |
| Laser | Leertaste oder J | RT |
| Rakete | F oder K | X |
| Nächstes Ziel | T | Y |
| Kamera (Verfolger/Cockpit) | V | B |
| Pause | Esc oder P | Start |

Alle Tasten und Gamepad-Tasten/-Achsen sind im **Admin-Bereich** (Hauptmenü oder Pause) frei belegbar:
auf eine Belegung klicken und die neue Taste drücken bzw. Gamepad-Taste/Stick bewegen. Rechtsklick löscht eine Belegung.
Dort gibt es außerdem Empfindlichkeit, Invertierung, Totzone, Lautstärken und Grafikeinstellungen.
Alles wird im Browser gespeichert (localStorage).

## Grafik

- **Schiffe nach den Vorlagen in `templates/`:** Der eigene Jäger *Falke* ist ein Jäger mit X-Flügeln, vier
  Triebwerken an den Flügelwurzeln und Kanonen an den Flügelspitzen (weiß mit orangen und blaugrauen Markierungen).
  Beim Boost und im Hangar klappen die Flügel zusammen (Reiseflug), sonst stehen sie in X-Stellung (Kampf).
  Die feindlichen *Krait*-Jäger haben dieselbe Bauform in dunkler Lackierung mit roten Akzenten.
  Die Kampfkreuzer haben einen Keilrumpf mit gestuftem Aufbau, einen Brückenturm mit zwei Kuppeln und
  drei große und vier kleine Triebwerke. Der Träger *Bastion* hat einen weißen, glatt gerundeten, langgestreckten
  Rumpf mit abgerundetem Bug (darin der Hangar), feinen Fensterreihen, Gewächshaus-Verglasung und Glaskuppel auf dem
  Oberdeck, Gitter-Andockrahmen und zwei großen Triebwerksgondeln an geschwungenen Auslegern.
- Umgebungsreflexionen, prozeduraler Nebel-Himmel, mehrlagiges Sternenfeld, Planet mit Wolken und Atmosphäre.
- **Boost:** Beim Boost (Shift) ziehen die Sterne zu Streifen und das Bild verschwimmt zum Rand hin
  (radiale Bewegungsunschärfe). Die Bildmitte bleibt scharf.

## Sound & Musik

Alle Soundeffekte (Triebwerk, Laser, Raketen, Explosionen, Treffer, Warnungen) werden live mit der
Web-Audio-API erzeugt – es werden keine Audiodateien benötigt.

**Hintergrundmusik:** Das Lied `music/Space Fight.mp3` läuft ab dem ersten Klick im Menü in Schleife.
Im **Admin-Bereich** (Hauptmenü oder Pause) lassen sich *Hintergrundmusik* und *Spielsounds (Effekte)*
getrennt regeln – so stellst du die Musik leiser oder lauter als die Spielsounds ein; *Gesamtlautstärke* wirkt auf beides.

Weitere Titel nach `music/` legen und in `src/config.js` eintragen (Leerzeichen als `%20`), dann `npm run build`:

```js
music: ['music/Space%20Fight.mp3', 'music/track2.mp3'],
```

Mehrere Titel laufen nacheinander in Schleife.

## Projektstruktur

| Datei | Inhalt |
|---|---|
| `index.html`, `style.css` | Seite, HUD, Menüs, Admin-Bereich |
| `src/main.js` | Einstiegspunkt, Spielschleife |
| `src/game.js` | Spielwelt, Kollisionen, Waffen, Kamera, Spielzustand |
| `src/entities.js` | Spieler, Jäger, Kreuzer, Geschütztürme, Reaktor, Raketen |
| `src/models.js` | Prozedurale Schiffsmodelle (nach `templates/`) |
| `src/effects.js` | Explosionen, Laser, Weltraumkulisse, Boost-Effekte |
| `src/hud.js` | HUD, Radar, Zielerfassung, Menüs |
| `src/admin.js` | Admin-Bereich (Tastenbelegung, Einstellungen) |
| `src/input.js` | Tastatur/Gamepad, Belegungen |
| `src/audio.js` | Soundeffekte, Musik |
| `src/config.js` | Balancing-Werte und Musikliste |

Nach Änderungen in `src/` neu bauen: `npm run build` (oder `npm run watch` während der Entwicklung).
