Offene Punkte aus Improvements_2c.md (abgearbeitet am 15.12.2026, Bericht dort unter „Umsetzungsbericht").

Fuehre folgende Verbesserungen durch:

1. Schaue dir folgendes Video an und bringe das Gemplay von Star Rangers mehr an das Yourube Video heran: https://www.youtube.com/watch?v=mZ4J4LeMAIQ . Vor allem die Dogfights in Star Rangers sind aktuell nicht möglich weil die Jäger sich viel zu schnell begegnen. (war 1)
   **Stand:** Das Video ist in der Arbeitsumgebung nicht abrufbar (youtube.com im Netzwerk gesperrt). Bereits umgesetzt (frühere Runden): Dogfights mit angepasstem Tempo, Energieverteilung, Drift-Kurve, feindliche Lenkraketen mit Warnung, Täuschkörper, Vorhaltemarke. Offen: Abgleich mit dem Video. Tipp: die wichtigsten Spielelemente aus dem Video, die noch fehlen, hier aufschreiben – oder youtube.com für die Umgebung freigeben (dann sind zumindest Titel und Beschreibung lesbar).
2. Die Cockpit Ansicht des Jägers sieht auch nicht allzu gut aus - bitte checke die Vorlage in Tamplates und versuche sie zu 90% umzusetzen. (war 2)
   **Stand:** ~82–85 %. Hände mit einzelnen Fingern, Knöchelplatten, dunklen Handschuhen in Vorlagengröße und wuchtige Seitenkonsolen sind umgesetzt. Es fehlen: feiner gerundete Hände (wirken aus der Nähe kantig), Armaturenbrett tiefer und breiter wie in der Vorlage, Knie deutlicher sichtbar.
3. Auch der Jäger sieht nicht so detailliert wie in der Vorlage aus - bitte verbessere das, so dass 95% erreicht werden. (war 3)
   **Stand:** Eigener Jäger ~91–93 % (trapezförmige, dicke Flügel, breite Nase, gerippter Rücken umgesetzt; offen: Haube dunkel getönt statt blau, Nase in der Draufsicht noch etwas schlank, Vorderkante der unteren Flügel mit Knick). Feindjäger ~88–90 % (fließende Gondeln und eingelassene Einlässe umgesetzt; offen: Bauch-Einlässe nur aufgemalt, Öffnung der Rücken-Einlässe in der Vorlage asymmetrisch, Rumpf-Flügel-Übergang in Draufsicht noch weicher).
4. Die Zerstörer muesssen größer werden und eher der Vorlage entsprechen. Auch sollen sie wie in der Vorlage gezeigt Hangars und eine Brke haben die man attakieren kann. Aktuell ist das nicht gegeben. Versuche die Zerstörer zu 95% zu akkurat umzuseten. Alle Zerstörer sind feindliche Schiffe. (war 4)
   **Stand:** ~90–92 %. Flache, gestaffelte Terrassen, tieferer Brückenkörper und Rückenfinne sind umgesetzt. Offen: Brücke in der Draufsicht stärker absetzen (dunklere Deckplatte), Turbolaser-Batterien als runde Türme mit Doppelrohren.
5. Man selber soll vom TRägerschiff starten (siehe Vorlage), zusammen mit weiteren 4 Schiffen in der eigenen Squadron. Man selbst ist der Team Leader.
Das TRägerschiff soll mit 95% Ähnlichkeit umgesetzt werden. (war 5)
   **Stand:** ~90–92 %. Schlankes Heck, kantiger Bug, langes Gewächshausfenster mit weißer Einfassung, Andock-Aussparung, glatte Unterschale und eiförmige Gondeln sind umgesetzt. Offen: stärker spiegelnde Glasflächen, realistischere Bäume, größere nach außen versetzte Heckkappe der Gondeln.
6. Außerdem findest du die Vorlage einer Weltraum Satation (Space Station), welche die Gegner angreigfen und die man verteidigen muss. Setze auch diese mit 95% Genauigkeit um. (war 6)
   **Stand:** ~91–93 %. Größerer Ringabstand mit dunklen Lücken, kräftigere Fugen/Konturen und Gitterarme zu den Andockkapseln sind umgesetzt. Offen: in steiler Schrägansicht sind die Lücken nur schmal; Kapsel hebt sich in der Frontansicht schwach ab; Ausleger ohne Kollision.


---

## Umsetzungsbericht

**Durchgeführt:** 16.12.2026 · **Branch:** feature/improvements-2d · **Sicherungspunkt:** `0f2ce2f`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ✅ erfüllt | Das Video ist lokal abrufbar: GameStar-Test zu *Star Wars: Squadrons* (14:43 min). Das deutsche Transkript wurde ausgewertet. Schon vorhanden waren: Energieverteilung, Staffelbefehle, angreifbare Teilsysteme der Großkampfschiffe (Schildgeneratoren vor der Brücke), Raketen/Täuschkörper und Aufmunitionieren im Hangar. Aus den fehlenden Elementen hast du nur **Schild vorn/hinten bündeln** gewählt, das ist eingebaut: Taste 5/6 (erneut = ausgeglichen), die gebündelte Seite bekommt 80 % der Kapazität, Treffer gehen auf die Seite, aus der sie kommen, Anzeige oben rechts, belegbar im Admin-Bereich. Im Spiel gemessen: hinten gebündelt 20/80; Treffer von vorn mit 40 → 20 vom Schild, 20 auf den Rumpf; danach ausgeglichen 40/40 und Aufladen auf 50/50. Deflektorfeld, Schwierigkeitsgrade, Minimal-HUD, Funk, Reparatur und Asteroiden hast du abgewählt (gestrichen auf Wunsch) |
| 2 | ⚠️ teilweise | Armaturenbrett tiefer und breiter (sechseckiges Mittelgehäuse, größere Bildschirme, Lampenleiste, Seitengehäuse); Hände rund modelliert (Ellipsoide/Kapseln, je Material zusammengefasst, Draw-Calls 466 → 404); Knie tiefer mit Kniekappen und Stiefelspitzen. Hebel und Hände folgen weiter der Eingabe, keine Konsolenfehler. Geschätzt ~86–88 % statt 90 %: Handschuhe ohne Nähte/Muster, Zeigefinger nicht am Abzug gekrümmt, linker Unterarm schmaler, Seitenkonsolen etwas zu hoch |
| 3 | ⚠️ teilweise | Eigener Jäger ~94 %: Haube rauchgrau getönt, darunter leuchtende Anzeigen, Vorderrumpf in der Draufsicht verbreitert, Vorderkante der unteren Flügel gerade ohne Knick (Dreiecke +0,5 %). Feindjäger ~91–92 %: Bauch-Einlässe als echte, schräge Öffnungen mit Rahmen und Schacht, Rücken-Einlässe asymmetrisch geschert, weiche Kehle zwischen Rumpf und Flügel (Dreiecke +9,5 %). 95 % nicht erreicht |
| 4 | ⚠️ teilweise | Brücke mit dunkler, hell gerahmter Deckplatte, Sensorbalken und Luken (in der Draufsicht 65 % statt 86 % der Terrassenhelligkeit). Alle Geschütze sind runde Zwillingstürme mit Doppelrohren: die festen Batterien und die beweglichen Türme (`buildDestroyerTurret`; im Spiel geprüft: drehen, feuern, zerstörbar). Dreiecke +8,9 %. Geschätzt ~93–94 % |
| 5 | ⚠️ teilweise | Gewächshaus: echte, spiegelnde Glasscheibe vor einer tiefen Halle mit Rückwand, Pflanzbeet, Bäumen und Büschen; helle Metallpfosten. Gondeln: stumpfes Ende mit Düsenring und große, nach außen versetzte Heckkappe mit eigenem Kollisionsquader. Startweg frei (0 Quader im Korridor, Start im Spiel geprüft). Dreiecke +8,2 %. Geschätzt ~93–94 % |
| 6 | ⚠️ teilweise | Eingebrannte Verschattung zwischen den Ringen, dadurch breite dunkle Lücken auch in steiler Schrägansicht. Kapsel mit dunkler Andockfläche und schwarzer Kontur, setzt sich in der Frontansicht ab. Ausleger, Kapseln und angedockte Schiffe haben 80 neue Kollisionsquader. Damit die Quader passen, stehen die zwei Andockringe still (`DOCK_STATIC`); die anderen vier Ringe drehen sich weiter. Geschätzt ~94 % |

Zusätzlich: Der alte `buildTurret` ist aus `src/models.js` entfernt (nicht mehr benutzt), das README ist aktualisiert. Smoke-Test: Start aus dem Hangar (986 m in 12 s, Staffel vollständig), Cockpit- und Verfolgeransicht, keine Konsolenfehler. Ein unabhängiger Prüfer (Opus) hat alle Zeilen durch Ausführen bestätigt. Seine zwei Kleinigkeiten sind behoben: Balkenbreite aus der Konfiguration, Projektstruktur im README.

**Nicht durchgeführt / offen:** Punkte 2, 3, 4, 5, 6 (jeweils Rest bis zur Zielähnlichkeit) → weiter in `Improvements_2e.md`
