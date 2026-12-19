Fre folgende Verbesserungen am Spiel durch:
1. Die Laser sehen aktuell aus wie Kugeln. Sie sollen so aussehen (auch von der Dicke), wie in folgendem Video: https://www.youtube.com/watch?v=mZ4J4LeMAIQ
2. Der Start aus dem Hangar soll aussehen wie in Jet_Starting_2 unter Templates. Man soll also aus dem Hangar erst durch einen Korridor und dann durch ein Schild nach draußen fliegen. Versuche das zu 90% zu erreichen. Auch der Hanger sollte so realisitsch wie im Video wirken - also mehrere andere Jäger.
3. Mach die Space Station größer. Sie ist relativ klein im Vergleich zu den anderen Schiffen. Die Höhe eines Rings sollte dem dreifachen eines Jäger entsprechen.
4. Die Schiffe sollen auch im Hangar beschädigt werden können. Wenn man seinen Flel anstößt, soll dieser ab einer bestimmten Geschwindigkeit auch abbrechen. Erstelle also ein Schadensmodell f die Jäger.

---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** feature/improvements-5 · **Sicherungspunkt:** `836bf51`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ❌ nicht erfüllt (Nutzerurteil) | Laser als lange, dünne Strahlen (Kern 16 m × Ø 0,28 m mit weißem Kern, Mantel und schwachem Hof, spitz auslaufend) statt Kugeln. Der 18-m-Leuchtsprite ist weg. Turm- und Schwerlaser sind dicker, aber gleich aufgebaut. Eine Mindestbreite auf dem Bildschirm hält sie auf Entfernung sichtbar. Im Spiel geprüft: Seitenansicht, 600 m Entfernung und Ansicht von hinten. Nach Sichtung durch den Nutzer: nicht annähernd wie im Video. |
| 2 | ⚠️ teilweise (~75 %) | Die Halle ist neu, mit Reihen geparkter Jäger (teils auf Plattformen), Galerien, Lampenreihen und Wandtextur. Neu sind auch der achteckige Startkorridor mit Spanten und Lichtleisten und ein Blitz-Kraftfeld am Ausgang. Die Flügelmänner starten hinter dem Spieler. Start und Rückflug sind geprüft: kein Schaden, alle 4 Flügelmänner fliegen aus, Raketen werden aufgefüllt. Der Eindruck bleibt deutlich Low-Poly gegenüber der Vorlage. Es fehlen Dunst, Bump-Maps, eine feinere Wandtextur und Lichtvielfalt. |
| 3 | ✅ erfüllt | Die Station ist gleichmäßig ×3 skaliert, der Ring 48 × 3 = 144 m hoch (wörtlich 3 × 12,5 m = 37,5 m hätte die Station verkleinert – nach Rückfrage „×3“ gewählt). Sie ist ~1,7 km breit und liegt jetzt bei (-1800,-300,-2000), ohne den Träger zu überlappen. Die KI-Abstände an der Station hängen jetzt von der Stationsgröße ab. |
| 4 | ✅ erfüllt | Schadensmodell für Jäger: Ein Stoß ab 7 m/s gegen Wände, Hangarboden oder Schiffe kostet Rumpf, je nach Zone. Ein Flügelstoß ab 35 m/s bricht den Flügel ab: Er fällt als Trümmerteil weg, die Kanone daran fällt aus, das Tempo sinkt, der Jäger zieht und rollt zur Seite. Ab 3 fehlenden Flügeln wird der Jäger zerstört. Nach 2,5 s Stillstand im Hangar wird repariert, das HUD zeigt die fehlenden Flügel. Das gilt für Spieler und Flügelmänner. Feindliche Jäger (Einzelmodell) bekommen nur Zonenschaden. |
| – | ✅ | README, Menütext und Bundle aktualisiert (Cache-Buster `impr5`). Unabhängige Abnahme durch Subagent ohne Konsolenfehler, auch im 60-s-Dauerlauf. |

**Nicht durchgeführt / offen:** Punkt 1 (Laser), Punkt 2 (Rest bis 90 %) → weiter in `Improvements_5b.md`
