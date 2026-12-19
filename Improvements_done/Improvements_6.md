Fuehre folgende Verbesserungen am Spiel durch:

1. Verbessere die Grafik - die Qualität soll analog den Videos Jet_Starting_2 und Destroyer Destroyed sein.
2. Der Hangar soll zu 90% wie auf dem Jet Starting 2 Video aussehen. also Jets stehen auf dem Boden. Der eigene Jet soll auch auf dem Boden stehen und bei Gas gabe automatisch das Fahrwerk einfahren. Wenn man Gas komplett wegnimmt und nah er dem Boden schwebt soll das Fahrwerk auch wieder ausfahren. Aufmonitionierung soll nur funktionieren wenn man auf dem Boden steht.
3. Verbssere die Performance- das Spiel laggt noch relativ viel

---

## Umsetzungsbericht

**Durchgeführt:** 19.12.2026 · **Branch:** claude/admiring-maxwell-yywozb · **Sicherungspunkt:** `7feff5f`

| Punkt | Status | Was umgesetzt wurde / warum nicht |
|---|---|---|
| 1 | ⚠️ teilweise | Explosionen neu (src/effects.js): wallende Feuerbälle mit hellem Kern, die zu dunklem, aufquellendem Rauch werden, Funkenregen mit Streifen, flackernde Brandherde mit Rauchfahnen an Zerstörern, Trägern und Station (`HullFires`, Stellvertreter-Sprites `fireProxy`). Alles aus drei Instanz-Pools, also keine neuen Materialien je Explosion. Render-Pipeline: 4× MSAA im HDR-Puffer, Bloom in halber Auflösung, Grading (Vignette, Kontrast). Deutlich näher an Destroyer_Destroyed, die Bildqualität der KI-Videos ist in Echtzeit aber nicht erreicht. |
| 2 | ⚠️ teilweise (Optik ~75 %) | **Fahrwerk und Munition ✅:** Spieler und Flügelmänner starten auf dem Fahrwerk am Boden. Gas lässt den Jäger senkrecht abheben, dabei fährt das Fahrwerk automatisch ein. Gas ganz weg unter 6 m über dem Boden fährt es aus, der Jäger setzt sanft auf. Aufmunitioniert (Raketen, Täuschkörper) wird nur am Boden, das HUD zeigt einen Hinweis zum Landen. Alles per Skript geprüft, auch der Respawn steht wieder am Boden. **Hangar-Optik ~75 %:** gebackene Beleuchtung im Shader, polierter Boden mit Spiegelungen von Lampen und Jägern, Fachwerkdecke, Hängeleuchten, gestaffelte Portale, gedämpftes Ocker. Alle geparkten Jäger stehen auf dem Boden (keine Podeste), mit Kontaktschatten, auch unter Spieler und Flügelmännern. Draw-Calls der Halle 41 → 45. |
| 3 | ✅ erfüllt | Ursache der Ruckler: Jede Änderung der Punktlichtzahl (eintreffende Zerstörer, Wracks, Cockpitlicht beim Abschuss) ließ three.js alle Shader neu übersetzen. Dazu kamen Objekte, die bei der Vorab-Übersetzung unsichtbar waren. Jetzt: feste Lichtzahl (Lichtpool mit Markern), vollständige Vorab-Übersetzung inklusive versteckter Pools und Muster der Feindjäger, immer derselbe Renderweg. Automatische Anpassung: unter ~45 Bildern/s erst ohne MSAA, dann geringere Auflösung. Gleiches 120-s-Gefecht im Software-Renderer: Shader-Übersetzungen im Spiel 99 → 0, Renderzeit 26,1 → 6,2 ms, längster Frame 4,3 s → 0,27 s. |
| – | ✅ | README, Menütext, Admin-Optionen (Kantenglättung, automatische Auflösung), Bundle (Cache-Buster `impr6`). Abnahmelauf über 120 s ohne Konsolenfehler. |

**Nicht durchgeführt / offen:** Punkt 1 (Rest), Punkt 2 (Hangar-Optik bis 90 %) → weiter in `Improvements_6b.md`
