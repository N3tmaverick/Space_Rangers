Offene Punkte aus Improvements_6.md (abgearbeitet am 19.12.2026, Bericht dort unter „Umsetzungsbericht“).

Fuehre folgende Verbesserungen am Spiel durch:

1. (war 1) Verbessere die Grafik - die Qualität soll analog den Videos Jet_Starting_2 und Destroyer Destroyed sein.
   **Stand:** Explosionen, Feuer, Rauch, Brandherde und Funken sind neu und deutlich näher an templates/Destroyer_Destroyed.mp4. Dazu MSAA, Bloom und Grading. Noch offen: Rauch wirkt aus der Nähe etwas „schuppig“, Schiffsrümpfe ohne Normal-Maps und Detailtiefe der Vorlage, Bildqualität auf echter GPU nicht geprüft (nur Software-Renderer).
2. (war 2) Der Hangar soll zu 90% wie auf dem Jet Starting 2 Video aussehen. also Jets stehen auf dem Boden.
   **Stand:** ca. 75 % (Augenhöhe ~80 %). Jäger am Boden, Fahrwerk, Landen und Aufmunitionieren am Boden sind erledigt. Es fehlen: echte, detaillierte Spiegelbilder (bisher flach eingefärbt), keine Spiegelung von Wänden sowie von Spieler und Flügelmännern, kein Volumenlicht, Wanddetails nur als Textur statt modellierter Greebles, Kraftfeld wegen fester Korridormaße sehr dominant.

---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** claude/optimistic-shannon-qoobsm · **Sicherungspunkt:** `41eb4dc`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | **Rauch:** Große, nahe Puffs werden abhängig von ihrer Bildschirmgröße weicher gezeichnet (flachere Wölbung je Puff, feine wandernde Rauschebene, weichere Ränder). Die „Schuppen“ aus hellen Lichtsicheln sind weg, ferner Rauch ist unverändert dicht. Aus der Nähe wirkt er dafür etwas flacher. **Rümpfe:** Zerstörer, Träger und Station bekommen aus ihrem Plattenrelief echte Normal-Maps mit Fase an jeder Fuge (`upgradeHullDetail`), ohne zusätzliche Shader-Übersetzungen. Aus der Nähe ist das deutlich, aus der Ferne nur dezent sichtbar. **Offen:** Prüfung auf echter GPU (hier nur Software-Renderer). Die Detailtiefe der KI-Vorlage ist in Echtzeit nicht erreicht. |
| 2 | ⚠️ teilweise (Optik ~85 %) | **Echte Bodenspiegelung:** Halle, Wände, Lampen, geparkte Jäger, Spieler und Flügelmänner werden aus einer gespiegelten Kamera in halber Auflösung gezeichnet und leicht wellig und senkrecht verwischt nachgeschlagen. Das gilt nur in der Halle, in der der Spieler ist, ist im Admin-Bereich abschaltbar und wird von der automatischen Anpassung nach der Kantenglättung als Zweites abgeschaltet. **Volumenlicht:** weiche Lichtkegel unter Hänge- und Deckenlampen sowie im Korridor, 1 Draw-Call. **Modellierte Wanddetails** (Kästen, Schaltschränke, Lüftergitter, Leitungsbündel, Signallichter) in Halle und Korridor, ohne zusätzliche Draw-Calls. **Kraftfeld** weniger dominant: Helligkeit der Feldfläche −42,5 % (112 → 65), Mitte durchscheinend. **Leistung** im Software-Renderer: Halle +12 bis +18 % Bildzeit, im All unverändert, 0 neue Shader-Programme, keine Konsolenfehler. **Es fehlt zu 90 %:** echte Schatten und Lichtabfall (die Beleuchtung bleibt gebacken), der Boden ist etwas dunkler und spiegelnder als in der Vorlage, die geparkten Jäger sind weniger detailliert als in der Vorlage, das Kraftfeld wirkt wegen des kurzen Korridors weiterhin groß. |
| – | ✅ | README, Admin-Schalter „Echte Spiegelungen im Hangarboden“, Bundle, Cache-Buster `impr6b`. Unabhängige Abnahme durch einen Subagenten. |

**Nicht durchgeführt / offen:** Punkt 1 (Rest), Punkt 2 (Rest bis 90 %) → weiter in `Improvements_6c.md`
