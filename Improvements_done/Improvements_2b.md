Offene Punkte aus Improvements_2.md (abgearbeitet am 15.12.2026, Bericht dort unter „Umsetzungsbericht").

Fuehre folgende Verbesserungen durch:

1. Schaue dir folgendes Video an und bringe das Gemplay von Star Rangers mehr an das Yourube Video heran: https://www.youtube.com/watch?v=mZ4J4LeMAIQ . Vor allem die Dogfights in Star Rangers sind aktuell nicht möglich weil die Jäger sich viel zu schnell begegnen. (war 1)
   **Stand:** Dogfights sind umgesetzt und gemessen (Gegner 55 s von 60 s innerhalb 600 m, Annäherung max. 131 m/s, Abdrehen statt Durchfliegen). Offen: Das Video konnte in der Arbeitsumgebung nicht abgerufen werden; der Abgleich mit dem Video fehlt. Tipp: Beschreibung der wichtigsten Spielelemente aus dem Video in diese Datei schreiben.
2. Die Cockpit Ansicht des Jägers sieht auch nicht allzu gut aus - bitte checke die Vorlage in Tamplates und versuche sie zu 90% umzusetzen. (war 2)
   **Stand:** Alle Elemente der Vorlage vorhanden (Haubenstreben, 3 Anzeigen, Konsolen, Instrument, Schubhebel/Knüppel mit Händen, Hologramm-HUD). Geschätzt ~70–80 %. Es fehlen: kräftigerer, mehrteiliger Haubenrahmen, detailliertere Hände/Handschuhe, sichtbarere Knie, dunklere Nase des eigenen Jägers im Sichtfeld.
3. Auch der Jäger sieht nicht so detailliert wie in der Vorlage aus - bitte verbessere das, so dass 95% erreicht werden. (war 3)
   **Stand:** Eigener Jäger neu, ~88 % (Seite/3/4), Draufsicht ~80 %, weil die Spannweite 9 m statt ~12,5 m beträgt. Feindjäger ~75–85 % (Haube zu kuppelförmig, Flügelschwung und Rumpfübergänge einfacher). Für 95 %: Spannweite vergrößern, Feindjäger-Haube und Flügelform nachbessern.
4. Die Zerstörer muesssen größer werden und eher der Vorlage entsprechen. Auch sollen sie wie in der Vorlage gezeigt Hangars und eine Brke haben die man attakieren kann. Aktuell ist das nicht gegeben. Versuche die Zerstörer zu 95% zu akkurat umzuseten. Alle Zerstörer sind feindliche Schiffe. (war 4)
   **Stand:** Größe (~2,6 km), angreifbare Brücke mit Schildgeneratoren und Hangarsystem sind fertig und geprüft. Offen: Modell ~85 % statt 95 % – mehr Oberflächendetail (Terrassen-Aufbauten, Plattenstruktur), Hangar an der Unterseite kleiner/weiter vorn wie in der Vorlage.
5. Man selber soll vom TRägerschiff starten (siehe Vorlage), zusammen mit weiteren 4 Schiffen in der eigenen Squadron. Man selbst ist der Team Leader.
Das TRägerschiff soll mit 95% Ähnlichkeit umgesetzt werden. (war 5)
   **Stand:** Start mit 4 Flügelmännern, Formation und Staffelbefehle (G/H/R) fertig und geprüft. Offen: Träger ~75–85 % statt 95 % – Rumpf wirkt zu glatt/pillenförmig; es fehlen die geschwungenen Schichtlinien, dichteres Plattendetail, größere Gewächshaus-Scheiben mit kräftigeren Rahmen.
6. Außerdem findest du die Vorlage einer Weltraum Satation (Space Station), welche die Gegner angreigfen und die man verteidigen muss. Setze auch diese mit 95% Genauigkeit um. (war 6)
   **Stand:** Verteidigung (Bomberangriffe, Stationsanzeige, Niederlage bei Verlust) fertig und geprüft. Offen: Modell ~75–90 % statt 95 % – Ringe müssen sichtbar getrennt sein (Lücken und Streben dazwischen), Mittelmodul breiter, mehr Kontrast.

---

## Umsetzungsbericht

**Durchgeführt:** 15.12.2026 · **Branch:** claude/clever-cray-1lxrxt · **Sicherungspunkt:** `3bb3292`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | Neu: Energieverteilung (1–4: Antrieb/Waffen/Schilde/ausgeglichen; gemessen: Tempo 95 → 104,5 m/s, Schildaufladung ×2, Kühlung ×2, Laserschaden 10 → 11,5), Drift-Kurve (Boost + Bremse: Nase dreht 176°, Flugrichtung bleibt bei 0°), feindliche Lenkraketen mit Warnung „ZIELERFASSUNG“ und „RAKETE … m“, Täuschkörper X (Rakete folgt dem Leuchtkörper und zündet dort, kein Treffer), Vorhaltemarke im README erklärt. Das Video selbst ist in der Arbeitsumgebung weiterhin nicht abrufbar; sein Thema wurde per Websuche bestimmt (Test/Review eines Weltraum-Dogfight-Spiels), die Mechaniken sind genre-typisch und eigenständig umgesetzt – ein direkter Abgleich mit dem Video fehlt |
| 2 | ⚠️ teilweise | Schwerer mehrteiliger Haubenrahmen (Stahlprofil mit Fase, Mittelnut, Bolzenreihen, gerippte Leitungen), eigene schmale dunkle Nase mit Markierungen (Außenmodell im Cockpit ausgeblendet), Knie sichtbar (Polster, Falten), dunkle geschlossene Handschuhe mit Knöchelschutz und Riemen. Geschätzt ~75–80 % statt 90 %: Hände wirken noch klobig, Finger kaum erkennbar |
| 3 | ⚠️ teilweise | Eigener Jäger: Spannweite 12,45 m bei 12,52 m Länge, größere Triebwerke, Flügelwurzel-Verkleidung, neue Markierungen – ~85–90 %. Feindjäger: lange flache Kanzel statt Kuppel, geschwungene Delta-Flügel mit hängenden Spitzen, kantige Einlässe, eingelassenes Waben-Heck – ~83–85 %. 95 % nicht erreicht (Draufsicht/Front des eigenen Jägers, Rumpfübergänge des Feindjägers) |
| 4 | ⚠️ teilweise | Hangar 1,4× kleiner und weit vorn vor der Bauchkuppel, deutlich mehr Oberflächendetail (Fensterreihen, Plattenkanten, Aufbauten, gegliedertes Heck), Schild-Kuppel-Trefferzonen vergrößert. ~82–87 %: Terrassen wirken in der Seitenansicht zu hoch und blockig |
| 5 | ⚠️ teilweise | Rumpf aus geschwungenen Schalen mit Stufenkanten und Fugen, dichtere Plattierung, Gewächshaus mit echten Rahmen, neue Triebwerksgondeln und Ausleger; Startweg frei (geprüft). ~78–85 %: Bug/Heck wirken noch zu rund und gleichmäßig dick, Gewächshausstreben zu dünn und hell |
| 6 | ⚠️ teilweise | Sechs getrennte Ringröhren mit 28 m Spalt und Streben, breiterer Turm mit Kuppel, Antennen und Reaktor, mehr Kontrast, Gewächshausfenster, Andockkapseln. ~87–90 %: in der Schrägansicht stehen die Ringe enger als in der Vorlage |

Zusätzlich: Kollisionsprüfung der großen Schiffe über ein Raster (2–15× schneller, 0 Abweichungen in 100 000 Stichproben), weil die neuen Modelle deutlich mehr Kollisionsquader haben.

**Nicht durchgeführt / offen:** Punkte 1 (Videoabgleich), 2, 3, 4, 5, 6 (jeweils Rest bis zur Zielähnlichkeit) → weiter in `Improvements_2c.md`
