Offene Punkte aus Improvements_5.md (abgearbeitet am 19.12.2026, Bericht dort unter „Umsetzungsbericht“).

Fre folgende Verbesserungen am Spiel durch:

1. (war 1) Die Laser sehen aktuell aus wie Kugeln. Sie sollen so aussehen (auch von der Dicke), wie in folgendem Video: https://www.youtube.com/watch?v=mZ4J4LeMAIQ
   **Stand:** In Improvements_5 wurden die Kugeln durch lange, dünne Strahlen ersetzt (src/effects.js, LaserPool: Kern 16 m × Ø 0,28 m, Mantel Ø 0,64 m, Hof Ø 1,9 m, spitz auslaufend, Mindestbreite auf dem Bildschirm). Nach Sichtung durch den Nutzer: sieht **nicht annähernd** wie im Video aus – Punkt gilt als nicht erfüllt. Nächster Schritt: Video Bild für Bild auswerten (Länge, Dicke, Farbe, Leuchten, Geschwindigkeit, Kadenz, Mündungsblitz, Einschlag) und Spielbilder aus gleicher Perspektive direkt daneben vergleichen.
2. (war 2) Der Start aus dem Hangar soll aussehen wie in Jet_Starting_2 unter Templates. Man soll also aus dem Hangar erst durch einen Korridor und dann durch ein Schild nach draußen fliegen. Versuche das zu 90% zu erreichen. Auch der Hanger sollte so realisitsch wie im Video wirken - also mehrere andere Jäger.
   **Stand:** Ablauf Halle → Korridor → Blitz-Kraftfeld → All umgesetzt und geprüft; Halle mit Reihen geparkter Jäger, Galerien, Lampenreihen. Optisch ca. 75 %. Es fehlen: Dunst/Volumenlicht in der Halle, Normal-/Bump-Maps und eine feinere, weniger gekachelte Wandtextur, mehr Licht- und Tiefenvariation (Schatten, Kontrast hell/dunkel), weichere Kante des Kraftfelds, detailliertere geparkte Jäger. Außerdem haben Hallenwände und geparkte Jäger keine Kollision, und über dem Korridor (y 12…18) fehlt ein Rumpf-Collider.


---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** feature/improvements-6c-5b · **Sicherungspunkt:** `f2e2f0a`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ✅ erfüllt (Sichtung durch dich offen) | Das Video wurde geladen und Bild für Bild ausgewertet (u. a. 8:01, 10:01–10:04, 10:41). In der Vorlage sind die Schüsse scharfe, satt gefärbte „Neonröhren“ mit schmalem hellem Kern und kaum Lichthof, die Enden sind nur leicht abgerundet. Eigene Schüsse ziehen als lange Streifen von den Flügelspitzen zur Bildmitte, nahe Schüsse sind ~8–10 px dick, ferne 2–3 px. An der Kanone sieht man einen weißen Mündungsblitz, beim Einschlag Funken. **Neu (`LaserPool`, src/effects.js):** Statt drei Zylindern gibt es ein Band, das immer zur Kamera zeigt. Von hinten wirkte der alte Bolzen wie eine leuchtende Kapsel, das war der Hauptgrund für den „Kugel“-Eindruck. Das neue Band ist 30 m lang, hat 0,17 m Radius, 1,1 px Mindest- und 9 px Höchstbreite, einen schmalen Kern, einen satten Mantel und einen engen Hof. Es wächst aus der Mündung heraus, an der Kanone blitzt es 0,07 s auf (Spieler, Flügelmänner, Feinde, Türme). Spielbilder aus Cockpit und Verfolgersicht wurden neben die Videobilder gelegt. **Annahme:** Die Teamfarben bleiben (eigene cyan, Feinde rot), das Video zeigt rot und grün. |
| 2 | ⚠️ teilweise (geschätzt ~85–90 %) | **Kollisionen:** Hallenwände, Decke, obere Schrägen, Stirnwand, Korridorwände samt Schrägen, der Bereich über und neben dem Korridor (vorher ohne Rumpf-Collider), das Buchtschott und alle geparkten Jäger sind jetzt Quader (`colliders` in hangar.js, 357 Quader am Träger). Geprüft: Ein Aufprall mit 30 m/s auf einen geparkten Jäger kostet 23 % Rumpf, die Flugbahnen von Spieler und Flügelmännern bleiben frei. **Optik:** wie Improvements_6c Punkt 2: schmaler, langer Korridor, kleineres Kraftfeld, gegliederte Stirnwand, heller matter Boden, mehr Kontrast, sichtbare Deckenlampen. **Offen:** Volumenlicht und echte Schatten (die Beleuchtung bleibt gebacken). Die geparkten Jäger sind dasselbe Modell wie der eigene Jäger, eine weichere Kraftfeldkante gibt es noch nicht. |

**Nicht durchgeführt / offen:** Punkt 2 (Rest bis 90 %) → weiter in `Improvements_5c.md`
