Offene Punkte aus Improvements_1.md (abgearbeitet am 13.12.2026, Bericht dort unter „Umsetzungsbericht").

Fuehre folgende Verbesserungen durch:

1. Außerdem muss die Grafik massiv verbessert werden - unter templates findest du Vorlagen fuer die Jaeger und Schlachtschiffe. Versuche dass diese sich zu 90% ähneln. (war 2)
   **Stand:** nicht durchgeführt – im ersten Auftrag wurde nur Punkt 1 angefordert.
2. Man soll mit einer Taste einen Boost aktivieren können. Wenn man das macht dann verschwimmen die Sterne um einen herum weil man so schnell ist. (war 3)
   **Stand:** nicht durchgeführt – im ersten Auftrag wurde nur Punkt 1 angefordert.

---

## Umsetzungsbericht

**Durchgeführt:** 13.12.2026 · **Branch:** claude/determined-dijkstra-txdkkw · **Sicherungspunkt:** `e63eb38`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | Jäger (Spieler + Feind) und Kampfkreuzer sind eng nach den Vorlagen neu gebaut: X-Flügel, die sich auf- und zuklappen lassen, 4 Triebwerke, Flügelspitzen-Kanonen, Lackierung bzw. Keilrumpf, Terrassen, Brückenturm mit 2 Kuppeln, Triebwerke und Bauchkuppel. Dazu allgemein bessere Grafik: Reflexionen, Nebel-Himmel, Sternenfeld, Planet. Der Träger („Big_Space_ship“) hat jetzt einen weißen Rumpf, Fensterbänder, Gewächshaus-Fenster, Gitterdocks und 2 Gondeln, ist aber deutlich einfacher als die gemalte Vorlage und hat zusätzlich die vorn liegende Hangaröffnung, die das Spiel braucht. Die Ähnlichkeit liegt dort eher bei ~65 % als bei 90 % |
| 2 | ✅ erfüllt | Boost auf Shift (Gamepad A, frei belegbar, jetzt „Boost (Nachbrenner)“): Sterne ziehen zu Streifen, radiale Bewegungsunschärfe zum Bildrand, FOV-Zoom, leichtes Kamerazittern, Flügel klappen zusammen; im Browser geprüft |

**Nicht durchgeführt / offen:** Punkt 1 (Rest: Träger näher an die Vorlage) → weiter in `Improvements_1c.md`
