Offene Punkte aus Improvements_5b.md (abgearbeitet am 19.12.2026, Bericht dort unter „Umsetzungsbericht“).

Fre folgende Verbesserungen am Spiel durch:

1. (war 2) Der Start aus dem Hangar soll aussehen wie in Jet_Starting_2 unter Templates. Man soll also aus dem Hangar erst durch einen Korridor und dann durch ein Schild nach draußen fliegen. Versuche das zu 90% zu erreichen. Auch der Hanger sollte so realisitsch wie im Video wirken - also mehrere andere Jäger.
   **Stand:** geschätzt ~85–90 %. Erledigt in 5b/6c: Korridor schmal und lang wie in der Vorlage (54 × 38 m), Kraftfeld in Korridorgröße in einem Schott der Außenbucht, Stirnwand gegliedert, heller matter Boden, mehr Kontrast, Kollisionsquader für Hallenwände, Decke, Korridor, den Bereich über dem Korridor, das Schott und die geparkten Jäger. Es fehlen: Volumenlicht und echte Schatten (die Beleuchtung ist gebacken), eine weichere Kante des Kraftfelds und detailliertere geparkte Jäger.

---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** feature/improvements-5c-6d · **Sicherungspunkt:** `f668f36`

Auf der echten Grafikkarte geprüft (GTX 1660 Ti, Direct3D 11 über ANGLE, Headless-Chrome), Bilder aus festen Kameraansichten neben die Vorlage gelegt.

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise (geschätzt ~88–90 %) | **Boden** heller durch Lichtbahnen unter den Lampenreihen und Lichtflecken unter den Querträgerlampen (Lichtabfall zur Wand hin): Bodenhelligkeit Halle 84 → 111, Korridor 74 → 114 (Vorlage 110–115). **Decke** dunkel mit hellen Einzellampen wie in der Vorlage: 111 → 66 (Vorlage 51), Lampenraster halb so dicht, kleinere Lichthöfe. **Fachwerk** mit Ober- und Untergurten, dickeren Stäben und eigenem, hellerem Material, aus der Startposition erkennbar. **Schatten:** einmal beim Aufbau von oben gerechnete Schattenkarte in der Silhouette des Jägers mit Halbschatten (statt runder Flecken), weiter ein Draw-Call. **Volumenlicht:** vorhandene Lichtkegel nur noch von der Seite sichtbar und schwächer (von unten bildeten sie einen grauen Schleier), kein echtes Volumenlicht. **Kraftfeldkante** weich auslaufend, Emitterleiste schmaler. **Geparkte Jäger:** Bremsklötze, abwechselnd Bodenstromwagen mit Kabel, Werkzeugwagen oder Arbeitspodest, gelbe Schlepper, alles mit Kollisionsquadern. Prüfung: 291 Bilder/s in der Halle, 81 Shader-Programme (unverändert), kein Schwarzbild, 0 Konsolenfehler, Spieler und alle 4 Flügelmänner kommen mit 100 % Rumpf durch Halle, Korridor und Kraftfeld. **Offen zu 90 %:** Decke noch heller als in der Vorlage (66 statt 51), kein echtes Volumenlicht und keine dynamischen Schatten, die geparkten Jäger sind weiter das Grundmodell des eigenen Jägers (nur Gerät daneben), Räder der geparkten Jäger wirken zu hell, das Kraftfeld der Vorlage hat dichtere, hellere Blitzadern. |

**Nicht durchgeführt / offen:** Punkt 1 (Rest bis 90 %) → weiter in `Improvements_5d.md`
