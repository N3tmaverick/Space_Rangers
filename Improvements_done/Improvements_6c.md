Offene Punkte aus Improvements_6b.md (abgearbeitet am 19.12.2026, Bericht dort unter „Umsetzungsbericht“).

Fuehre folgende Verbesserungen am Spiel durch:

1. (war 1) Verbessere die Grafik - die Qualität soll analog den Videos Jet_Starting_2 und Destroyer Destroyed sein.
   **Stand:** Explosionen, Feuer, Brandherde (Improvements 6), weicher Nahrauch und Normal-Maps mit Plattenfasen für Zerstörer, Träger und Station (6b) sind erledigt. Noch offen: Bildqualität auf echter GPU nicht geprüft (nur Software-Renderer). Nahrauch wirkt jetzt weich, aber etwas flach (mehr Binnenstruktur und Licht von der Sonnenseite). Die Rümpfe erreichen die Detailtiefe der Vorlage nicht (die Normal-Maps wirken aus der Ferne nur dezent, es gibt keine zusätzlichen modellierten Aufbauten).
2. (war 2) Der Hangar soll zu 90% wie auf dem Jet Starting 2 Video aussehen. also Jets stehen auf dem Boden.
   **Stand:** ca. 85 %. Erledigt: Jäger am Boden, Fahrwerk, echte Bodenspiegelung (inkl. Spieler und Flügelmänner), Lichtkegel, modellierte Wanddetails, zurückgenommenes Kraftfeld. Es fehlen: echte Schatten und Lichtabfall (Beleuchtung gebacken), der Boden ist etwas dunkler und spiegelnder als in der Vorlage (heller, matter Stahlton), die geparkten Jäger sind weniger detailliert, das Kraftfeld wirkt wegen des kurzen Korridors (feste Korridormaße) weiterhin groß.
3. Wenn man vom Träger startet sieht man nur schwarz - behebe den Bug
4. Wenn man schießt wird der Bildschirm schwarz

---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** feature/improvements-6c-5b · **Sicherungspunkt:** `f2e2f0a`

Erstmals auf der echten Grafikkarte geprüft (GTX 1660 Ti, Direct3D 11 über ANGLE, Headless-Chrome), nicht nur im Software-Renderer.

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | **Echte GPU geprüft:** Dabei sind die beiden Schwarzbild-Fehler (Punkte 3 und 4) aufgefallen. **Zerstörer-Untergang nach Destroyer_Destroyed.mp4:** Die Kettenexplosionen schleudern nicht mehr je 3–6 große, glühende Trümmer (vorher rund 250 Teile, das wirkte wie ein Feuerwerk). Jetzt gibt es nur noch vereinzelte kleine Trümmer. An jeder dritten Explosionsstelle bleibt ein Brandherd mit Glut, Funken und Rauch (höchstens 16, `chainFireMax`), das gilt auch in der Wrack-Phase. **Rauch:** Brandherde liefern Rauch dichter nach, er steigt schneller und quillt schmaler auf. So entstehen Rauchsäulen statt runder Haufen, und die Rauchballen der Kettenexplosionen sind kleiner. Mit diesen Brandherden läuft die Szene auf der GPU mit 113–121 Bildern/s. **Offen:** Die Rümpfe haben keine zusätzlichen modellierten Aufbauten (Detailtiefe der Vorlage nicht erreicht). Der Nahrauch hat keine eigene Binnenstruktur und kein Sonnenlicht von der Seite bekommen. |
| 2 | ⚠️ teilweise (geschätzt ~85–90 %) | **Korridor wie in der Vorlage:** schmal und lang, 34 × 24 Einheiten = 54 × 38 m statt 109 × 51 m. Damit sind die Spanten dicht gestaffelt und das Kraftfeld klein am Ende. In der Außenbucht sitzt ein zurückgesetztes Schott mit Warnstreifen, damit der Buchtrahmen so groß bleibt wie die übrigen Buchten. **Stirnwand** mit Stützen, Querträger mit Lampenreihe, Rohrleitungen und Leitstand-Fenstern. **Boden** heller und matter (Gloss 1,5 → 0,85, keine Kontakt-Verdunkelung mehr auf der Bodenfläche selbst): mittlere Bodenhelligkeit 53 → 71 in der Halle und 53 → 92 im Korridor (Vorlage 90–120). **Farben** neutraler. Der Blaustich (B−R ≈ 15–20) liegt jetzt im Bereich der Vorlage. **Lichtkegel** auf ~55 %. **Korridor-Deckenlampen** hängen unter den Spanten und sind dadurch sichtbar. Die Streuung der Deckenzone stieg von 15 auf 33–37 (Vorlage 42). **Offen zu 90 %:** echte Schatten und Lichtabfall (die Beleuchtung bleibt gebacken). Die geparkten Jäger sind dasselbe Modell wie der eigene Jäger. In der Halle ist der Boden mit 71 noch dunkler als in der Vorlage. |
| 3 | ✅ erfüllt | Ursache: `pow(1.0 - vT, 1.6)` im Lichtkegel-Shader (6b). Durch die Interpolation wird die Basis minimal negativ, auf Direct3D liefert das NaN, und der Bloom verschmiert ein einzelnes NaN-Pixel über das ganze Bild. Behoben mit `max(…, 0.0)`. Zusätzlich verwirft der Bloom-Hellpass ungültige Pixel (NaN/Inf) und kappt bei 64. Messung: mittlere Bildhelligkeit in der Halle 10,8 → 91,2. Auch ohne den Schutz bleiben 0 NaN-Pixel. |
| 4 | ✅ erfüllt | Ursache wie bei Punkt 3: `pow(vEdge, softness)` im Laser-Shader, an den Spitzen war `vEdge` minimal negativ. Behoben (und mit dem neuen Laser aus 5b ohnehin ersetzt). Weitere `pow()`-Stellen mit Lebensalter-Argument sind ebenfalls abgesichert. Messung beim Dauerfeuer: Bildhelligkeit 6,3 → 64,1. In Halle, Ausflug mit Dauerfeuer und Zerstörer-Untergang ohne Schutz gemessen jeweils 0 NaN-Pixel. |
| – | ✅ | README, Cache-Buster `impr6c`, Bundle. Kollisionen und Ausflug geprüft: Alle 4 Flügelmänner und der Spieler kommen ohne Schaden durch den schmaleren Korridor, der Rückflug durch die Bucht in die Halle geht ohne Schaden. |

**Nicht durchgeführt / offen:** Punkt 1 (Rest), Punkt 2 (Rest bis 90 %) → weiter in `Improvements_6d.md`
