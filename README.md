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
- **Planet:** Das Gefecht findet knapp über der Atmosphäre eines erdgroßen Planeten statt (Radius 6371 km,
  Atmosphärenobergrenze 100 km). Wer in die Atmosphäre eintaucht, bekommt Hitzeschaden – steig wieder auf!
- **Manövrierunfähige Schiffe:** Ein Kreuzer ohne Reaktor bleibt als brennendes Wrack zurück. Abgeschossene Jäger
  trudeln teilweise brennend weiter. Ist ein Wrack zu nah am Planeten (weniger als 1,9 km über der Atmosphäre),
  stürzt es ab, glüht beim Wiedereintritt auf und verglüht. Weiter oben bricht es nach einiger Zeit auseinander.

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
| Kamera (Verfolger / Cockpit-Innenansicht) | V | B |
| Pause | Esc oder P | Start |

Alle Tasten und Gamepad-Tasten/-Achsen sind im **Admin-Bereich** (Hauptmenü oder Pause) frei belegbar:
auf eine Belegung klicken und die neue Taste drücken bzw. Gamepad-Taste/Stick bewegen. Rechtsklick löscht eine Belegung.
Dort gibt es außerdem Empfindlichkeit, Invertierung, Totzone, Lautstärken und Grafikeinstellungen.
Alles wird im Browser gespeichert (localStorage).

## Grafik

- **Maßstab (1 Einheit = 1 m):** Jäger ~13 m, Träger *Bastion* ~800 m, Kampfkreuzer ~1,45 km – ein Kreuzer ist
  über 100-mal so lang wie ein Jäger. Werte in `src/config.js` (`scale`).
- **Planet in Erdgröße** direkt unter dem Gefechtsfeld, als Shader per Strahlschnitt gerendert: Kontinente, Ozeane mit
  Sonnenglanz, Wolken, Polkappen, Städte auf der Nachtseite, Dunst und leuchtender Atmosphärensaum am gekrümmten Horizont.
- **Fenster:** Rumpftexturen mit echten Fenstern in Deckreihen – Rahmen, dunkles Glas mit Spiegelung, Sprossen und
  warmes oder kühles Innenlicht (manche Fenster dunkel). Dazu Relief (Plattenfugen, Nieten, Lüftungsgitter) und
  glatte Glasflächen. Brückenfenster der Kreuzer und Gewächshaus-Scheiben des Trägers als gerahmte Scheibenreihen.
- **Cockpit-Innenansicht** (Taste V): Armaturenbrett mit drei Live-Anzeigen (Systeme, Radar mit Höhe über der
  Atmosphäre, Flug/Waffen/Ziel), Seitenkonsolen mit beleuchteten Schaltern, Haubenrahmen und leicht spiegelndes Glas.
  Nase und Flügelkanonen des eigenen Jägers bleiben sichtbar.
- **Schiffe nach den Vorlagen in `templates/`:** Der eigene Jäger *Falke* ist ein Jäger mit X-Flügeln, vier
  Triebwerken an den Flügelwurzeln und Kanonen an den Flügelspitzen (weiß mit orangen und blaugrauen Markierungen).
  Beim Boost und im Hangar klappen die Flügel zusammen (Reiseflug), sonst stehen sie in X-Stellung (Kampf).
  Die feindlichen *Krait*-Jäger haben dieselbe Bauform in dunkler Lackierung mit roten Akzenten.
  Die Kampfkreuzer haben einen Keilrumpf mit gestuftem Aufbau, einen Brückenturm mit zwei Kuppeln und
  drei große und vier kleine Triebwerke. Der Träger *Bastion* hat einen weißen, glatt gerundeten, langgestreckten
  Rumpf mit abgerundetem Bug (darin der Hangar), feinen Fensterreihen, Gewächshaus-Verglasung und Glaskuppel auf dem
  Oberdeck, Gitter-Andockrahmen und zwei großen Triebwerksgondeln an geschwungenen Auslegern.
- Umgebungsreflexionen, prozeduraler Nebel-Himmel, mehrlagiges Sternenfeld.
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
| `src/entities.js` | Spieler, Jäger, Kreuzer, Geschütztürme, Reaktor, Raketen, Wracks |
| `src/models.js` | Prozedurale Schiffsmodelle (nach `templates/`), Texturen, Cockpit |
| `src/effects.js` | Explosionen, Laser, Weltraumkulisse, Boost-Effekte |
| `src/planet.js` | Planet (Shader), Höhe über der Atmosphäre |
| `src/hud.js` | HUD, Radar, Zielerfassung, Menüs |
| `src/admin.js` | Admin-Bereich (Tastenbelegung, Einstellungen) |
| `src/input.js` | Tastatur/Gamepad, Belegungen |
| `src/audio.js` | Soundeffekte, Musik |
| `src/config.js` | Balancing-Werte und Musikliste |

Nach Änderungen in `src/` neu bauen: `npm run build` (oder `npm run watch` während der Entwicklung).
