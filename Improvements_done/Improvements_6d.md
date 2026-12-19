Offene Punkte aus Improvements_6c.md (abgearbeitet am 19.12.2026, Bericht dort unter „Umsetzungsbericht“).

Fuehre folgende Verbesserungen am Spiel durch:

1. (war 1) Verbessere die Grafik - die Qualität soll analog den Videos Jet_Starting_2 und Destroyer Destroyed sein.
   **Stand:** Auf echter GPU (GTX 1660 Ti) geprüft. Der Zerstörer-Untergang ist nah an Destroyer_Destroyed: Der Rumpf bleibt ganz, es fliegen nur wenige Trümmer, Brandherde mit Glut und Rauchsäulen bleiben (6c). Noch offen: Die Rümpfe haben keine zusätzlichen modellierten Aufbauten (Detailtiefe der Vorlage). Der Nahrauch hat keine eigene Binnenstruktur und kein Sonnenlicht von der Seite. Die Brandherde der Kettenreaktion sammeln sich um den Reaktor, in der Vorlage verteilen sie sich über den ganzen Rumpf.
2. (war 2) Der Hangar soll zu 90% wie auf dem Jet Starting 2 Video aussehen. also Jets stehen auf dem Boden.
   **Stand:** geschätzt ~85–90 %. Erledigt in 6c: schmaler, langer Korridor mit kleinem Kraftfeld, gegliederte Stirnwand, heller matter Boden, neutrale Farben, mehr Kontrast, sichtbare Deckenlampen im Korridor. Es fehlen: echte Schatten und Lichtabfall (die Beleuchtung ist gebacken). Die geparkten Jäger sind dasselbe Modell wie der eigene Jäger. Der Hallenboden ist noch etwas dunkler als in der Vorlage (Helligkeit 71 statt 90–120). Ein Fachwerk unter der Hallendecke ist aus der Startposition kaum sichtbar.

---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** feature/improvements-5c-6d · **Sicherungspunkt:** `f668f36`

Auf der echten Grafikkarte geprüft (GTX 1660 Ti, Direct3D 11 über ANGLE, Headless-Chrome), Bilder aus festen Kameraansichten neben die Vorlage gelegt.

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | **Modellierte Aufbauten** am Zerstörer: 100 gespiegelte Kastengruppen mit Aufsätzen und Lüfterrippen, 7 Rohrstränge mit Schellen, Fugenlinien an den Vorderkanten und quer über die Decks, umlaufende Simsstufen an der Pyramide, Antennenmasten und Schüsseln – ohne zusätzliche Draw-Calls (194 → 194; 383 000 → 424 000 Dreiecke), Kollider und Teilsysteme unverändert. **Nahrauch** mit Binnenstruktur (zwei wandernde Rauschebenen, ausgefranster Rand) und Sonnenlicht von der Seite (Sonnenseite heller, Gegenseite dunkler, Selbstschatten zur Sonne hin), nur bei großen, nahen Puffs; Fernrauch rechnet exakt wie vorher. **Brandherde** der Kettenreaktion über den ganzen Rumpf verteilt (`spreadHullPoint`: Rumpflänge in 16 Abschnitte, die Kette wandert vom Ursprung nach außen, auch auf Aufbauten): Abdeckung der Rumpflänge 66–73 % → 81–96 % (robust 45 % → 63–73 %), Breite relativ zum Rumpf 74–92 %. Brandgröße jetzt in Metern (60–130 m). Untergang 228–321 Bilder/s, 0 Konsolenfehler, kein Schwarzbild. **Offen:** Der Rumpf wirkt kleinteilig wie eine gleichmäßige „Stadt“, die Vorlage hat größere, klar gegliederte Plattenfelder mit Kantengräben und tiefere Pyramidenstufen. Die Rauchsäulen sind kürzer und heller grau als in der Vorlage, es gibt mehr Explosionsblitze. Keine Brandstellen an Seitengräben und Unterseite. |
| 2 | ⚠️ teilweise (geschätzt ~88–90 %) | **Boden** heller durch Lichtbahnen unter den Lampenreihen und Lichtflecken unter den Querträgerlampen (Lichtabfall zur Wand hin): Bodenhelligkeit Halle 84 → 111, Korridor 74 → 114 (Vorlage 110–115). **Decke** dunkel mit hellen Einzellampen wie in der Vorlage: 111 → 66 (Vorlage 51), Lampenraster halb so dicht, kleinere Lichthöfe. **Fachwerk** mit Ober- und Untergurten, dickeren Stäben und eigenem, hellerem Material, aus der Startposition erkennbar. **Schatten:** einmal beim Aufbau von oben gerechnete Schattenkarte in der Silhouette des Jägers mit Halbschatten (statt runder Flecken), weiter ein Draw-Call. **Volumenlicht:** vorhandene Lichtkegel nur noch von der Seite sichtbar und schwächer (von unten bildeten sie einen grauen Schleier), kein echtes Volumenlicht. **Kraftfeldkante** weich auslaufend, Emitterleiste schmaler. **Geparkte Jäger:** Bremsklötze, abwechselnd Bodenstromwagen mit Kabel, Werkzeugwagen oder Arbeitspodest, gelbe Schlepper, alles mit Kollisionsquadern. Prüfung: 291 Bilder/s in der Halle, 81 Shader-Programme (unverändert), kein Schwarzbild, 0 Konsolenfehler, Spieler und alle 4 Flügelmänner kommen mit 100 % Rumpf durch Halle, Korridor und Kraftfeld. **Offen zu 90 %:** Decke noch heller als in der Vorlage (66 statt 51), kein echtes Volumenlicht und keine dynamischen Schatten, die geparkten Jäger sind weiter das Grundmodell des eigenen Jägers (nur Gerät daneben), Räder der geparkten Jäger wirken zu hell, das Kraftfeld der Vorlage hat dichtere, hellere Blitzadern. |
| – | ✅ | README, Cache-Buster `impr6d`, Bundle. |

**Nicht durchgeführt / offen:** Punkt 1 (Rest), Punkt 2 (Rest bis 90 %) → weiter in `Improvements_6e.md`
