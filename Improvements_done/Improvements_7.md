Folgende Verbesserungen sollen durchgefrt werden:
1. Die Sprachkommandos klingen nicht sehr realistisch. Erstelle realistischeren und vor allem emotionaleren Funkverkehr mit dem Higsfield MCP
2. Auch die Sounds der Laserkanonen sollen besser klingen - erzeuge auch hier besser sounds mit dem Higsfield MCP. Die LAserkanonen der Zerstörer sollen tiefer klingen und die der Jäger höher.
3. Um einen Schildgenerator zu zerstören sollen 5 Raketen nötig sein.
4. Um die Bruecke eines Zerstöreres zu zerstören reichen 3 Raketen.
5. Wenn man auf ein Ziel zufliegt und dann die Zielerfassungstaste drkt dann soll erstmal dieses Zeil und dann erst andere Ziele in der Umgebung angepeilt werden.
6. Wenn man ein Ziel anpeilt sieht man dessen Schaden mittels eines Balken (Gruen und voll -> alles ok, der Balken geht dann ueber orange zu rot)
7. Aus den Zerstörern starten jeweils Staffeln von 5 Jägern. Sobald die 5 zerstört sind kommen neue, solange der Zerstörer nicht zerstört ist.
8. Aus den Trägerschiffen kommen 2 Staffeln Blue und Red. Wenn diese Zerstört sind kommen neue bis alle eigenen Jäger zerstört sind. Man hat insgesamt 100 Jäger zur Verfung.
9. Es gibt beim Spiel zwei Fraktionen - die eigene "Planet Alliance" und das "Galactic Empire"

---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** feature/improvements-7 · **Sicherungspunkt:** `159801f`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | 29 Funksprüche mit Higgsfield (ElevenLabs v4, Emotions-Tags wie [screaming], [panicked], [excited]) in 4 Stimmen eingesprochen (Leitstelle + 3 Piloten), an den Sprecherpausen geschnitten und per Spracherkennung (Whisper) gegen den Text geprüft (Ähnlichkeit 0,9–1,0; „Lead is down“ geschrien 0,79). Ins Bundle eingebettet, laufen durch einen Funkfilter, haben Vorrang vor der Browser-Sprachausgabe; Pilotenclips nur für Piloten, Leitstellenclips nur für die Leitstelle. **Offen:** Station, Träger, Staffel Red, vierte Pilotenstimme und Sprüche mit Namen/Zahlen sprechen weiter per Browser – die Higgsfield-Credits (Free-Plan, 10) sind aufgebraucht. |
| 2 | ✅ erfüllt | Drei Laserclips mit Higgsfield (Mirelo SFX) erzeugt und zu kurzen Schüssen zugeschnitten: Jäger hoch (~3,7 kHz Klangschwerpunkt), Feindjäger schärfer (~4,8 kHz), Zerstörer-Türme tief (~230 Hz, 81 % unter 200 Hz) und weiter hörbar. Gemessen, nicht per Gehör abgenommen. |
| 3 | ✅ erfüllt | Schildgenerator fällt nach genau 5 Raketen (Test: 4 → steht, 5 → zerstört), `missilesToKill` in config.js |
| 4 | ✅ erfüllt | Brücke fällt nach 3 Raketen (Test: 2 → steht, 3 → zerstört) |
| 5 | ✅ erfüllt | Erster T-Druck erfasst das Ziel voraus (Test: auf Turm ausgerichtet → Turm), weitere Drücke gehen die Umgebung durch; nach 3 s ohne T neu |
| 6 | ✅ erfüllt | Zustandsbalken unter ZIEL: 100 % grün, 50 % orange, 15 % rot (im Browser gemessen) |
| 7 | ✅ erfüllt | Zerstörer schleusen Staffeln von 5 aus; nach 4 Abschüssen kein Nachschub, nach dem 5. startet nach 8 s die nächste Staffel (Test) |
| 8 | ✅ erfüllt | Jägerreserve 100 (HUD „RESERVE“): Blue ausgelöscht → 4 neue aus der Bastion (95 → 91), Red startet mit der Zitadelle (→ 86), bei leerer Reserve nur noch der Rest (Test: 2), dann keiner mehr. Leben des Spielers zählen extra. |
| 9 | ✅ erfüllt | Fraktionen „Planet Alliance“ und „Galactic Empire“ im Hauptmenü, in der Zielanzeige, in Meldungen, im Siegtitel, in Funksprüchen ohne Clip und im README |

**Nicht durchgeführt / offen:** Punkt 1 (Rest) → weiter in `Improvements_7b.md`
