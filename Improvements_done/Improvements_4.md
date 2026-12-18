Fuehre folgende Verbesserungen durch:

1. Unter Templates findest du ein Video wie ein Jäger aus dem Hangar startet. Also mit mehreren anderen Jägern und dem Kraftfeld dass am Ausgang deaktiviert wird. Passe das Spiel entsprechend an, so dass es zu 90% der Vorlage entspricht. Also größerer Hangar aus dem mehrere Jäger staten können.
2. Die Pilotenstimmen im Spiel sind sehr Emotionslos. Mach sie emotionsvoller so dass es je nach Situation passt. Z.b. wenn jemand angegriffen wird dann soll er aufgeregt Hilfe anfordern.
3. Die Laserschuesse sollen satter klingen. Aktuell klingen sie sehr flach.

---

## Umsetzungsbericht

**Durchgeführt:** 18.12.2026 · **Branch:** claude/nifty-faraday-azf3y1 · **Sicherungspunkt:** `b215772`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ✅ erfüllt | Neuer, deutlich größerer Hangar nach `templates/Jet_Starting.mp4` (`src/models/hangar.js`): dunkelgraue Plattenhalle (~180 × 300 m) mit Galerie, Kontrollraumfenstern, Stützpfeilern, zwei gelben Portalkränen, Deckenlampen-Raster, Gitterbahnen mit gelben Linien und Leitlichtern, Kisten und **20 geparkten Jägern** links und rechts der Startbahn. Am Ausgang ein blau schimmerndes **Kraftfeld** (Waben, Wellen, Scanlinien) mit Emitterleisten: es schaltet mit Brummen und Knistern ab, sobald ein eigener Jäger anrollt, und nach 3 s freier Bahn wieder ein (Funk „Force field is down …“, HUD-Meldung). Die Jäger stehen auf einem neuen, einfahrbaren **Fahrwerk**, rollen mit Schub an (lenkbar), heben ab 30 m/s mit *Nase hoch* ab (spätestens bei 55 m/s von selbst), mit langen blauen Abgasstrahlen und Staubwolken am Ausgang. Die 4 Flügelmänner rollen versetzt hinter dir an; Staffel *Red* startet genauso aus dem zweiten Träger. Die Sonne beleuchtet die Halle nicht mehr (vorher heller Schleier). Geprüft im Zeitraffer und auf Bildschirmfotos: Kraftfeld 1 → 0 in 0,5 s und zurück auf 1, alle Jäger verlassen die Halle ohne Schaden, Neustart im Hangar, Neustart in *Zitadelle* nach Verlust von *Bastion*, Einflug in Rollhöhe und hoch durchs Tor |
| 2 | ✅ erfüllt | Acht Stimmungen (ruhig, Leitstelle, angespannt, dringend, Panik, Jubel, bedrückt, Alarm) für alle 35 Funksprüche. Je nach Lage sprechen die Piloten schneller und höher, Ausrufe werden in Satzstücke zerlegt, die sich steigern (Panik: Tonhöhe 1,37 → 1,59), mit Funk-Hintergrund (Rauschen, Cockpit-Warnton, Gefechtslärm mit hastigem Atmen, Alarmsirene). Die Texte sind emotionaler, z. B. „Under attack! Under attack! Please, help me!“, „I'm hit! I'm going down!“, „Splash one! Yeah!“, „We lost Blue 3… damn it!“. Grenze: Die Sprachausgabe des Browsers kann nur Tempo, Tonhöhe und Lautstärke ändern – echtes Schauspiel (Schreien, Zittern in der Stimme) ist ohne Audiodateien nicht möglich |
| 3 | ✅ erfüllt | Laser neu aus vier Schichten: tiefer Bass-Schlag, zwei verstimmte Sägezähne durch einen resonanten Filter-Sweep, Knack-Anschlag, Nachklang; dazu weiche Sättigung und ein kurzes Echo. Gemessen: 12× so viel Tiefton-Energie (Anteil unter 250 Hz 0,05 → 0,58) bei gleicher Lautheit und ohne Übersteuern. Feindlaser klingen tiefer und rauer. Schüsse der Flügelmänner werden gedrosselt, damit Luftkämpfe nicht zu viel Rechenzeit kosten |

Zusätzlich: README und Menütext beschreiben den neuen Start. Ein unabhängiger Prüfer (Opus) hat den Ablauf durch Ausführen bestätigt. Seine Funde sind behoben und nachgeprüft: Hängenbleiben an der Torschwelle beim flachen Einflug, Abgasstrahlen an Wracks, Funk-Hintergrund lief in der Pause weiter, Springen an der Hallendecke, zu kleiner Staub-Vorrat, Speicher-Verschwendung je Bild, Cockpit im Hangar von der Sonne beleuchtet. Außerdem behoben: steiler Steigflug nach dem Abheben endete an der Hallendecke.

Hinweis: Die geparkten Jäger, Kräne und Kisten in der Halle haben keine Kollision (man kann durch sie hindurchfliegen) – bewusst so gelassen, damit man beim Start nicht hängen bleibt. Die Halle kostet etwas Grafikleistung (im Hangar 113 statt 81 Zeichenaufrufe).

**Nicht durchgeführt / offen:** nichts
