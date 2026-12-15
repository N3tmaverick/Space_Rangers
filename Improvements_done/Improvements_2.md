Fuehre folgende Verbesserungen durch:
1. Schaue dir folgendes Video an und bringe das Gemplay von Star Rangers mehr an das Yourube Video heran: https://www.youtube.com/watch?v=mZ4J4LeMAIQ . Vor allem die Dogfights in Star Rangers sind aktuell nicht möglich weil die Jäger sich viel zu schnell begegnen.
2. Die Cockpit Ansicht des Jägers sieht auch nicht allzu gut aus - bitte checke die Vorlage in Tamplates und versuche sie zu 90% umzusetzen.
3. Auch der Jäger sieht nicht so detailliert wie in der Vorlage aus - bitte verbessere das, so dass 95% erreicht werden.
4. Die Zerstörer muesssen größer werden und eher der Vorlage entsprechen. Auch sollen sie wie in der Vorlage gezeigt Hangars und eine Brke haben die man attakieren kann. Aktuell ist das nicht gegeben. Versuche die Zerstörer zu 95% zu akkurat umzuseten. Alle Zerstörer sind feindliche Schiffe.
5. Man selber soll vom TRägerschiff starten (siehe Vorlage), zusammen mit weiteren 4 Schiffen in der eigenen Squadron. Man selbst ist der Team Leader.
Das TRägerschiff soll mit 95% Ähnlichkeit umgesetzt werden.
6. Außerdem findest du die Vorlage einer Weltraum Satation (Space Station), welche die Gegner angreigfen und die man verteidigen muss. Setze auch diese mit 95% Genauigkeit um.

---

## Umsetzungsbericht

**Durchgeführt:** 15.12.2026 · **Branch:** claude/clever-cray-1lxrxt · **Sicherungspunkt:** `06dadc7`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | Dogfights neu: Jäger fliegen 80–115 m/s (Laser 700 m/s), beste Wendigkeit bei 35–65 % Schub, KI mit Nachlaufkurve, Geschwindigkeitsanpassung (~170 m Abstand), seitlichem Abdrehen bei Frontalbegegnungen und Ausbrechen bei Verfolgung. Gemessen (60-s-Simulation, Spieler im Kurvenflug): Gegner 55,6 s innerhalb 600 m, maximale Annäherung 131 m/s, 8 Abdreh-Manöver statt Durchflügen. **Das YouTube-Video konnte nicht angesehen werden** (in der Umgebung nicht erreichbar) – Umsetzung nach der Problembeschreibung. |
| 2 | ⚠️ teilweise | Cockpit nach `templates/Cockpit View.jpg` neu: gewölbte Haubenstreben, Armaturenbrett mit 3 Live-Anzeigen (Ziel, Radar-Globus, Systeme), Warnleuchten, Seitenkonsolen, Rundinstrument, Schubhebel und Steuerknüppel mit Handschuh-Händen (bewegen sich mit), Knie, Hologramm-HUD (Schild/Rumpf-Bögen, Tempo, Plasmakanonen, S-Flügel), rote Zielklammern. Ähnlichkeit geschätzt ~70–80 % statt 90 %: Hände und Haubenrahmen einfacher, Nase des Jägers hell. |
| 3 | ⚠️ teilweise | Eigener Jäger komplett neu und deutlich detaillierter (Lackierung, Triebwerke, Kanonen, Heck, Unterseite, Klappflügel); ~88 % in Seiten-/3/4-Ansicht, Draufsicht ~80 % (Spannweite 9 m statt ~12,5 m der Vorlage). Feindjäger *Blutfalke* neu nach `Jaeger_feindlich.jpg` (~75–85 %). |
| 4 | ⚠️ teilweise | Zerstörer neu nach `Destroyer.jpg`, ~2,6 km lang (vorher 1,45 km), alle feindlich. Angreifbar: 2 Schildgeneratoren (Kuppeln) → danach Brücke (Zerstörung lässt den Zerstörer untergehen), Hangarsystem (danach keine Jägerstarts mehr), weiterhin Reaktor im Hangar. In der Simulation geprüft. Modell-Ähnlichkeit ~85 % (3/4-Ansicht ~90 %, weniger Oberflächendetail als die Vorlage). |
| 5 | ⚠️ teilweise | Start aus dem Hangar des Trägers mit 4 Flügelmännern (Falke 2–5), Spieler ist Anführer; Staffel startet hinter dem Spieler und hält V-Formation (24–106 m bei Kurvenflug gemessen). Befehle G (mein Ziel / freie Jagd), H (Formation/Deckung), R (Station verteidigen). Träger nach `Big_Space_ship.jpg` neu (Schichtrumpf, Fensterbänder, Gewächshaus, Docks, Gondeln), Ähnlichkeit ~75–85 % statt 95 %. |
| 6 | ⚠️ teilweise | Raumstation nach `Space_Station.jpg` (6 rotierende Ringe, Turm, Andockarme, Lichter). Bomber greifen sie an, Anzeige STATION oben, Fall der Station = Mission gescheitert (geprüft). Ähnlichkeit ~75–90 %: Ringe wirken zu einem Zylinder verschmolzen, Mittelmodul schmaler. |

**Nicht durchgeführt / offen:** Video-Abgleich (1); Ähnlichkeitsziele 90 % / 95 % bei Cockpit, Jägern, Zerstörer, Träger und Station (2–6) → weiter in `Improvements_2b.md`
