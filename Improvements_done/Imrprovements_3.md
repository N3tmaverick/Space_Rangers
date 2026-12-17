Improvements 3:
Verbesser das Spiel wie folgt:
1. Fuege ein weiteres Trägerschiff hinzu, so dass mehr befreundete Jaeger starten können. Das zweite Trägerschiff kommt erst später.
2. Fuege f mehr Action auch Voice Kommentare auf Englisch hinzu -  z.b: "Blue 1 - under attack please help" oder "Red 2 - seeing Charlie Squadron ahead" etc.
3. Beim Stat des Spiels sind noch keine Zerstörer da - sie kommen erst langsam nacheinander aus dem Subraum und bewegen sich von weiter weg auf die Station zu (aktuell stehen die Zerstörer nur rum). Außerdem feuern die Zerstörer mit großen Kanonen auf die Trägerschiffe und können diese auch zerstören. Sobald alle Trägerschiffe zerstört sind, feuern die Zerstörer auf die Raumstation.
4. Sobald alle Zerstörer zerstört sind endet das Spiel noch nicht - erst wenn alle feindlichen Jäger zerstört sind endet das Spiel.

---

## Umsetzungsbericht

**Durchgeführt:** 17.12.2026 · **Branch:** feature/improvements-3 · **Sicherungspunkt:** `08933f6`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ✅ erfüllt | Zweiter Träger *Zitadelle* springt nach ca. 85 s aus dem Subraum und startet Staffel **Red** (5 Jäger, danach Nachschub aus einer Reserve von 6, alle 18 s). Red jagt selbstständig Feindjäger. Sein Hangar dient zum Aufmunitionieren und als Neustartort. Im Zeitraffer gemessen: bei t=88 da, bei t=108 fliegen Red 1–5; Nachschub nach Verlusten geprüft |
| 2 | ✅ erfüllt | Englische Funksprüche über die Sprachausgabe des Browsers (neu `src/radio.js`) mit Funk-Klicken und Untertiteln links oben. Über 20 Anlässe, z. B. „Red 5: Seeing Charlie Squadron ahead!“, „Red 3: Under attack, please help!“, Abschüsse, Verluste, Raketenwarnung, Verfolger im Nacken, Befehlsbestätigungen, Zerstörer/Träger springen ein, Träger unter Beschuss, Station angegriffen, Sieg. Sprüche haben Vorrang, eine Mindestpause je Anlass und verfallen nach einer Weile; Wichtiges unterbricht Geplauder. Lautstärke im Admin-Bereich (*Funksprüche*, 0 = aus). Rufzeichen auf deine Wahl: Staffel Blue (du = Blue 1), Red, Feindrotten Charlie/Kilo/Sierra |
| 3 | ✅ erfüllt | Zu Beginn ist kein Zerstörer da. Sie springen nach 15 / 60 / 105 s weit draußen aus dem Subraum (gestreckter Anflug, Blitz, Schockring, Donnern) und rücken mit 45 m/s vor, bis ihre Hauptgeschütze in 5 km Reichweite sind (Alpha: 8,6 km → 4,8 km, dann Halt). Rumpf-Kollision, Türme, Teilsysteme, Reaktor und Hangar bewegen sich mit (0 m Abweichung gemessen). Die Hauptgeschütze feuern schwere, orange leuchtende Geschosse auf den nächsten Träger, Anzeige *TRÄGER* oben. Ein zerstörter Träger explodiert und bleibt als dunkles Wrack stehen, sein Hangar ist verloren (wer dort steht, geht mit unter). Sind alle Träger zerstört, feuern die Zerstörer auf die Raumstation (Treffer dort zählen 60 %) |
| 4 | ✅ erfüllt | Sieg erst, wenn alle Zerstörer (auch die noch im Subraum) **und** alle Feindjäger vernichtet sind. Sind alle Zerstörer zerstört und noch Jäger übrig, kommt die Meldung „Alle Zerstörer vernichtet – erledige die restlichen N Feindjäger!“; erst nach dem letzten Jäger kommt der Sieg (geprüft) |

Zusätzlich: README und Menütext beschreiben den neuen Ablauf. Ein unabhängiger Prüfer (Opus) hat alle Punkte durch Ausführen bestätigt. Seine fünf kleineren Funde sind behoben und nachgeprüft: Statusleiste bei 1280 px, Startmeldung ohne Staffel, Warnung beim erneuten Wechsel auf die Station, Vorrang im Funk, Sprachausgabe nach Pause.

**Nicht durchgeführt / offen:** nichts
