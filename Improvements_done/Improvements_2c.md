Offene Punkte aus Improvements_2b.md (abgearbeitet am 15.12.2026, Bericht dort unter „Umsetzungsbericht").

Fuehre folgende Verbesserungen durch:

1. Schaue dir folgendes Video an und bringe das Gemplay von Star Rangers mehr an das Yourube Video heran: https://www.youtube.com/watch?v=mZ4J4LeMAIQ . Vor allem die Dogfights in Star Rangers sind aktuell nicht möglich weil die Jäger sich viel zu schnell begegnen. (war 1)
   **Stand:** Energieverteilung, Drift-Kurve, feindliche Lenkraketen mit Zielerfassungs-Warnung, Täuschkörper und erklärte Vorhaltemarke sind umgesetzt und gemessen (siehe Bericht in Improvements_done/Improvements_2b.md). Offen: Das Video ist in der Arbeitsumgebung nicht abrufbar, ein direkter Abgleich fehlt weiterhin. Tipp: die wichtigsten Spielelemente aus dem Video, die noch fehlen, hier aufschreiben.
2. Die Cockpit Ansicht des Jägers sieht auch nicht allzu gut aus - bitte checke die Vorlage in Tamplates und versuche sie zu 90% umzusetzen. (war 2)
   **Stand:** Schwerer mehrteiliger Haubenrahmen, dunkle Nase, sichtbare Knie und geschlossene Handschuhe sind umgesetzt; geschätzt ~75–80 %. Es fehlen: feiner modellierte Hände (einzelne Finger, Knöchelplatten wie in der Vorlage), wuchtigere Seitenkonsolen links/rechts unten.
3. Auch der Jäger sieht nicht so detailliert wie in der Vorlage aus - bitte verbessere das, so dass 95% erreicht werden. (war 3)
   **Stand:** Eigener Jäger: Spannweite 12,45 m, ~85–90 % (Draufsicht: Flügel zu gerade, Nase zu schmal; Front: Flügel dünn). Feindjäger ~83–85 % (Kanzel jetzt flach; Rumpfübergänge und Lufteinlässe noch kantiger/einfacher als in der Vorlage). Für 95 %: diese Ansichten nachbessern.
4. Die Zerstörer muesssen größer werden und eher der Vorlage entsprechen. Auch sollen sie wie in der Vorlage gezeigt Hangars und eine Brke haben die man attakieren kann. Aktuell ist das nicht gegeben. Versuche die Zerstörer zu 95% zu akkurat umzuseten. Alle Zerstörer sind feindliche Schiffe. (war 4)
   **Stand:** Hangar kleiner und vorn, deutlich mehr Oberflächendetail; ~82–87 %. Offen: Terrassen-Aufbauten flacher und unregelmäßiger gestaffelt (Seitenansicht wirkt zu hoch/blockig), Brückenkörper tiefer.
5. Man selber soll vom TRägerschiff starten (siehe Vorlage), zusammen mit weiteren 4 Schiffen in der eigenen Squadron. Man selbst ist der Team Leader.
Das TRägerschiff soll mit 95% Ähnlichkeit umgesetzt werden. (war 5)
   **Stand:** Geschwungene Schalen mit Stufenkanten, dichtere Plattierung, gerahmtes Gewächshaus; ~78–85 %. Offen: Heck schlanker als der vordere Rumpf (Perspektive der Vorlage), Bug weniger rund, Gewächshaus als ein langes Fenster mit erhabener weißer Einfassung und kräftigeren grauen Streben, Andock-Aussparung am Heck.
6. Außerdem findest du die Vorlage einer Weltraum Satation (Space Station), welche die Gegner angreigfen und die man verteidigen muss. Setze auch diese mit 95% Genauigkeit um. (war 6)
   **Stand:** Getrennte Ringe mit Spalten und Streben, breiterer Turm, mehr Kontrast; ~87–90 %. Offen: Ringabstand in der Schrägansicht größer, Kontrast/Linienwirkung weiter erhöhen, Andockkapseln wie in der 3/4-Ansicht der Vorlage (Gitterarm zur Kapsel).

---

## Umsetzungsbericht

**Durchgeführt:** 15.12.2026 · **Branch:** claude/festive-hamilton-6g2vyl · **Sicherungspunkt:** `7580cb4`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ❌ nicht durchgeführt | Blockiert: youtube.com ist im Netzwerk der Arbeitsumgebung gesperrt (DNS-Fehler beim Abruf von Video und oEmbed), ein Abgleich mit dem Video war nicht möglich. Ohne Beschreibung der fehlenden Spielelemente wurden keine neuen Mechaniken geraten |
| 2 | ⚠️ teilweise | Hände neu: echte Größe, einzeln gegliederte Finger mit offenen Kuppen, fast schwarze Knöchelplatten, dunkel graubraune Handschuhe, Stulpe, Klettriemen, kräftige Unterarme; Schubhebel mit rotem Knauf, Steuerknüppel mit Tasten und Abzug; wuchtige Seitenkonsolen links/rechts unten (Quadrattasten, Drehknöpfe, Lüftungskästen); Anzeigen mit dicken Rahmen, ruhigeres Armaturenbrett; Fehler behoben: Knüppel und Schubhebel bewegten sich spiegelverkehrt. Im Spiel geprüft, ~82–85 % statt 90 %: Hände aus der Nähe noch kantig, Armaturenbrett etwas höher/schmaler als in der Vorlage, Knie weniger sichtbar |
| 3 | ⚠️ teilweise | Eigener Jäger: trapezförmige, fast doppelt so dicke Flügel (obere/untere mit eigenem Grundriss), neue Flügelbemalung, breite stumpfe Nase mit Facettenkappe, gerippter Rücken, größere Triebwerke mit 7 Lüfterschaufeln – ~91–93 %. Feindjäger: runde Triebwerksbuckel, die fließend in den Flügel übergehen, schräg eingelassene Lufteinlässe mit Rahmen und Schacht, stärker gepfeilte Leitwerke, gerundeter Wabenblock – ~88–90 %. 95 % nicht erreicht |
| 4 | ⚠️ teilweise | Terrassen flach und unregelmäßig gestaffelt (Pfeil-Keil über dem Hangar, versetzte Decks mit hellen Stufenkanten, Decks enden versetzt), Brückenkörper 60 statt 51 lang und niedriger, Rückenfinne zum Heck; Subsysteme sitzen im Spiel auf ihren Objekten (geprüft), Dreiecke unverändert. ~90–92 %: Brücke hebt sich in der Draufsicht kaum ab, Türme nur einfache Kästen |
| 5 | ⚠️ teilweise | Heck verjüngt sich, kantiger Bug, ein langes Gewächshausfenster mit erhabener weißer Einfassung und grauen Streben, Andock-Aussparung am Heck, große glatte Unterschale mit Fensterband, glatte eiförmige Gondeln mit ovalem Einlass an gebogenen Auslegern mit Strebe; Startweg frei (Skript + Spieltest). ~90–92 %: Glas spiegelt weniger, Bäume comichaft, Gondel-Heckkappe kleiner als in der Vorlage |
| 6 | ⚠️ teilweise | Lücke zwischen den Ringen 28 → 42 m mit eingebrannter Verschattung, kräftige dunkle Fugen und Konturen, Andockkapseln an Gitterarmen mit größeren Schiffen, 11 % weniger Dreiecke. ~91–93 %: in steiler Schrägansicht sind die Lücken nur schmal, Ringabstand in der Frontansicht etwas größer als in der Vorlage |

Zusätzlich: README beschreibt die neuen Modelle. Smoke-Test (Start, Ausflug aus dem Hangar, Cockpit) ohne Fehler, Verhalten wie am Sicherungspunkt. Die unabhängige Abnahme durch einen Prüf-Subagenten brach wegen des API-Limits ab; Schnittstellen und Subsysteme wurden stattdessen selbst geprüft.

**Nicht durchgeführt / offen:** Punkte 1 (Videoabgleich), 2, 3, 4, 5, 6 (jeweils Rest bis zur Zielähnlichkeit) → weiter in `Improvements_2d.md`
