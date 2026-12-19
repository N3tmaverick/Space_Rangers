# Space Rangers

Weltraum-Kampfspiel im Browser, gebaut mit [three.js](https://threejs.org).
Zwei Fraktionen stehen sich gegenüber: die eigene **Planet Alliance** und das **Galactic Empire**.
Du bist Space Ranger der Planet Alliance und Anführer der Staffel *Blue*: Starte mit deinem Jäger und vier Flügelmännern aus dem
Hangar des Trägers *Bastion*. Die drei feindlichen Zerstörer springen nacheinander aus dem Subraum und nehmen die
Träger unter Feuer; später kommt der Träger *Zitadelle* mit Staffel *Red* zu Hilfe. Verteidige Träger und Raumstation
gegen Zerstörer, *Blutfalke*-Jäger und -Bomber und vernichte alle Feinde.

## Spielen

**Einfach:** `index.html` im Browser öffnen (Doppelklick genügt – das fertige Bundle liegt in `dist/`).

**Mit lokalem Server** (empfohlen, z.B. für Gamepads in manchen Browsern):

```bash
npm install
npm start          # baut das Spiel und startet http://localhost:8080
```

## Spielprinzip

- Du startest in der **Hangarhalle** des eigenen Trägers (wie in `templates/Jet_Starting_2.mp4`), zusammen mit **vier Flügelmännern**
  (Blue 2–5, du bist Blue 1), zwischen Reihen geparkter Jäger mit Bodenstromwagen, Werkzeugwagen, Arbeitspodesten und Schleppern. Alle Jäger **stehen auf ihrem Fahrwerk am Hallenboden** und werfen einen weichen Schatten in ihrer Silhouette (einmal beim Aufbau von oben gerechnet). Wie in der Vorlage ist die Decke dunkel mit hellen Einzellampen und sichtbarem Fachwerk, der helle Boden zeigt Lichtbahnen unter den Lampenreihen.
  Gib Schub (W): Dein Jäger hebt senkrecht ab, das **Fahrwerk fährt automatisch ein**, dann nimmt er Fahrt auf. Nimmst du in der
  Halle das Gas ganz weg (S), während du knapp über dem Boden (unter 6 m) schwebst, **fährt das Fahrwerk wieder aus** und der Jäger
  setzt sanft auf. Du fliegst durch die Halle, dann durch den langen, schmalen, achteckigen
  **Startkorridor** (54 × 38 m, gut vier Jägerspannweiten breit, wie in `templates/Jet_Starting_2.mp4`) und zuletzt durch das knisternde
  **Blitz-Kraftfeld** in der mittleren Steuerbordbucht ins All (die Startbuchten liegen
  **seitlich** im Rumpf wie in `templates/Carrier.jpg`: drei leuchtende Achtecke je Flanke; in der offenen Bucht sitzt ein zurückgesetztes
  Schott mit der kleineren Kraftfeld-Öffnung). Das Kraftfeld schaltet beim Anflug mit Brummen ab, die Staffel folgt versetzt und wirbelt am Ausgang Staub auf. Ist die Startbahn wieder
  frei, schaltet sich das Kraftfeld nach 3 s wieder ein. Du bist der Staffelführer:
  - **G** – Staffel greift dein erfasstes Ziel an (ohne Ziel: freie Jagd auf alle Gegner)
  - **H** – Formation / Deckung: die Staffel fliegt bei dir und bekämpft, wer dich angreift (Startbefehl)
  - **R** – Station verteidigen: die Staffel jagt die Angreifer der Station
  Ist der Anführer im Hangar oder abgeschossen, kämpft die Staffel frei.
- **Jägerreserve (100 Jäger):** Die Planet Alliance hat insgesamt 100 Jäger (Anzeige *RESERVE* oben; Spieler, Blue und Red
  eingerechnet, die 3 Leben des Spielers zählen extra). Ist eine Staffel – *Blue* (deine 4 Flügelmänner) oder *Red* (5 Jäger) – ganz
  ausgelöscht, startet nach 10 s aus einem intakten Träger eine neue Staffel, bis die Reserve aufgebraucht ist. Blue startet aus der
  *Bastion*, Red aus der *Zitadelle*; ist der eigene Träger verloren, aus dem anderen. Werte in `src/config.js` (`friendlyPool`).
- **Raumstation verteidigen:** Die feindlichen Bomber fliegen Angriffe auf die Raumstation (Anzeige *STATION* oben).
  Fällt die Station, ist die Mission gescheitert.
- **Zerstörer:** Zu Beginn ist noch kein Zerstörer da. Die drei feindlichen Zerstörer (~2,6 km lang) springen
  nacheinander (nach ca. 15, 60 und 105 s) weit draußen aus dem Subraum – mit Blitz, Schockring und Donnern – und
  rücken langsam vor, bis ihre **Hauptgeschütze** in Reichweite (5 km) des nächsten Trägers sind. Die schweren,
  orange leuchtenden Geschosse treffen die Träger (Anzeige *TRÄGER* oben). Sind alle Träger zerstört, feuern die
  Zerstörer auf die Raumstation. Aus ihrem Hangar im Rumpf (rot beleuchtetes Tor vorn im Kiel) starten **Staffeln von 5 Jägern** nach vorn hinaus –
  eine neue Staffel erst, wenn alle 5 der vorigen abgeschossen sind, und nur solange Zerstörer und Hangar stehen,
  ihre **Geschütztürme** schießen mit Lasern auf Jäger in der Nähe. Türme kannst du abschießen.
- **Träger:** *Bastion* ist von Anfang an da, *Zitadelle* springt nach ca. 85 s aus dem Subraum und startet
  Staffel **Red** (5 Jäger, Nachschub aus der Jägerreserve). Red jagt selbstständig Feindjäger.
  Beide Träger lassen sich zum Aufmunitionieren anfliegen. Ein zerstörter Träger bleibt als dunkles Wrack stehen –
  sein Hangar ist verloren. Neue Jäger starten aus einem intakten Träger, gibt es keinen mehr, bei der Station.
- **Waffen:** Laser (unbegrenzt, können überhitzen) und **Raketen (max. 10)**, die das erfasste Ziel verfolgen. Die Laser sehen aus wie in
  *Star Wars: Squadrons* (nach Einzelbildern aus youtube.com/watch?v=mZ4J4LeMAIQ): scharfe, satt gefärbte Streifen mit schmalem,
  hellem Kern und engem Lichthof, 30 m lang, an den Enden abgerundet. Eigene Schüsse ziehen von den Flügelspitzen zur Bildmitte,
  an der Kanone blitzt die Mündung kurz auf. Gezeichnet wird ein Band, das immer zur Kamera zeigt, daher wirkt ein Bolzen auch von
  hinten nicht wie eine Kugel (`LaserPool` in `src/effects.js`).
- **Aufmunitionieren:** Fliege zurück in den Hangar eines intakten Trägers – durch die mittlere Bucht an der Steuerbordflanke
  (von außen sieht man den beleuchteten Korridor, das Kraftfeld öffnet sich beim Anflug; bei wenig Raketen oder Rumpf zeigt das HUD
  den Weg). **Lande** dort (Gas ganz weg knapp über dem Boden): Nur ein Jäger, der auf dem Fahrwerk steht, wird aufmunitioniert
  (Raketen auf 10, Täuschkörper auf 6). Schild und Rumpf werden im Hangar repariert. Das HUD zeigt an, wenn du zum
  Aufmunitionieren noch landen musst.
- **Zerstörer vernichten – zwei Wege:**
  1. **Brücke:** Schieße zuerst die beiden **Schildgeneratoren** (Kuppeln neben der Brücke) ab – je Generator genügen
     **5 Raketen**; danach ist die **Brücke** angreifbar, sie fällt nach **3 Raketen**. Fällt die Brücke, ist der Zerstörer
     verloren. (Laser schaden beiden weiter nach Trefferpunkten; `missilesToKill` in `src/config.js`.)
  2. **Reaktor:** Fliege in den Hangar. Dort sind nur Raketen einsetzbar. Zwei Raketentreffer auf den Reaktorkern
     zerstören ihn – verlasse den Hangar rechtzeitig! Schon der erste Treffer löst Explosionen im Hangar aus.
     Danach reißen nach und nach immer mehr Explosionen über den noch intakten Rumpf (Triebwerke leuchten weiter blau). Wie in
     `templates/Destroyer_Destroyed.mp4` bleibt der Rumpf dabei ganz: Es fliegen nur wenige kleine Trümmer, an den Explosionsstellen
     bleiben Brandherde mit Glut, aus denen dunkle Rauchsäulen aufsteigen – verteilt über den ganzen Rumpf und die Aufbauten, nicht nur um den Reaktor. Naher Rauch hat eine quellende Binnenstruktur und wird von der Sonnenseite beleuchtet. Der Rumpf trägt modellierte Aufbauten (Kastengruppen, Rohrleitungen, Antennen, Stufen an der Pyramide). Erst danach sinkt der Zerstörer langsam, bleibt im All weitgehend gerade, taucht
     in die Atmosphäre ein, glüht dort rot auf und bricht **erst dort** in Bug und Heck auseinander. Beide Teile verglühen.
  - Zusätzlich lässt sich das **Hangarsystem** (Leitstrahl-Anlage an der Hangaröffnung) zerstören – dann starten
    dort keine Jäger mehr. Alle Teilsysteme lassen sich mit T als Ziel erfassen.
  (Der Rumpf selbst ist nur extrem langsam zu beschädigen.)
- Sieg, wenn alle Zerstörer **und alle feindlichen Jäger** vernichtet sind und die Station steht. Sind die
  Zerstörer gefallen, müssen noch die restlichen Jäger abgeschossen werden (Anzeige *FEINDJÄGER*). Du hast 3 Leben.
- **Zusammenstöße und Schadensmodell:** Jäger, die an einen Rumpf oder an einen anderen Jäger stoßen, nehmen Schaden – auch
  in der eigenen Halle und im Korridor (sanftes Aufsetzen und Streifen unter 7 m/s bleiben folgenlos, der gerade Start schadet nicht).
  Hallenwände, Decke, Schrägen, Korridorwände, das Schott der Startbucht und die geparkten Jäger haben eigene Kollisionsquader
  (`colliders` in `src/models/hangar.js`).
  Getroffen wird die Zone, die anstößt: Nase, Rumpf, Heck (weniger Höchsttempo) oder eines der vier Flügelviertel. Stößt ein Flügel mit
  **35 m/s oder mehr** an oder ist seine Struktur verbraucht, **bricht er ab** und trudelt als Trümmerteil davon: seine Kanone und sein
  Triebwerk fehlen, der Jäger wird langsamer und zieht zur beschädigten Seite. Fehlen beide Flügel einer Seite, ist er kaum noch steuerbar,
  bei drei fehlenden Flügeln ist er verloren. Im Hangar werden Rumpf und Flügel nach kurzer Ruhe wieder angebaut. Werte in `src/config.js` (`damage`).
  Flügelmänner haben dasselbe Modell, Feindjäger nur Zonenschaden. Während des Ausschleusens nehmen die Flügelmänner keinen Schaden.
- **Dogfights:** Jäger fliegen mit ~80–115 m/s statt aneinander vorbeizurasen. Am wendigsten ist dein Jäger im
  mittleren Schubbereich (35–65 %, auf der Schubanzeige markiert) – mit Vollschub oder Boost wird der Kurvenradius
  größer. Gegner setzen sich hinter dich, passen die Geschwindigkeit an, drehen bei Frontalbegegnungen seitlich ab
  und brechen aus, wenn du sie verfolgst.
- **Energieverteilung (1–4):** Leite Energie in **Antrieb** (bis +10 % Tempo, schnellere Boost-Ladung), **Waffen**
  (bis +15 % Laserschaden, doppelt so schnelle Kühlung) oder **Schilde** (bis +15 % Schildkapazität, doppelt so
  schnelles Aufladen) – die anderen Systeme werden dabei schwächer. 4 (oder erneutes Drücken) verteilt wieder gleichmäßig.
  Die Anzeige oben rechts zeigt die Energiebalken.
- **Schildausrichtung (5 / 6):** Der Schild hat eine vordere und eine hintere Hälfte. **5** bündelt ihn nach vorn
  (für Frontalangriffe und Anflüge auf Zerstörer), **6** nach hinten (gegen Verfolger): Die gebündelte Seite bekommt
  80 % der Kapazität, die Energie fließt von der anderen Seite herüber, die dann schwach ist. Treffer gehen auf die
  Seite, von der sie kommen; ist sie leer, trifft es den Rumpf. Erneutes Drücken verteilt wieder gleichmäßig. Die
  beiden Balken unter *SCHILD* (oben rechts) zeigen Kapazität (Breite) und Ladung (Füllung) beider Hälften.
- **Drift-Kurve:** Boost und Bremse zugleich halten – der Jäger gleitet in der bisherigen Flugrichtung weiter, während die
  Nase deutlich schneller dreht (kostet Boost-Energie). Ideal, um einem Verfolger die Front zuzuwenden.
- **Feindliche Lenkraketen:** Blutfalke-Jäger, die dich lange genug vor dem Bug haben, erfassen dich (Warnung
  *ZIELERFASSUNG* mit Piepton) und feuern dann eine Lenkrakete (*RAKETE IM ANFLUG* mit Entfernung). Ein
  **Täuschkörper (X)** lenkt alle anfliegenden Raketen ab und bricht laufende Erfassungen; 6 Stück, im Hangar aufgefüllt.
- **Vorhaltemarke:** Das gelbe Quadrat zeigt, wohin du für einen Treffer auf das erfasste Ziel zielen musst.
- **Zielerfassung (T):** Der erste Druck erfasst das Ziel, auf das du gerade zufliegst (auch einen Turm oder ein Teilsystem
  eines Zerstörers, wenn die Nase darauf zeigt), weitere Drücke gehen die übrigen Ziele der Umgebung durch. Nach 3 s ohne T
  beginnt die Reihe wieder beim Ziel voraus. Unter *ZIEL* zeigt ein **Zustandsbalken** den Schaden: voll und grün = intakt,
  über Gelb und Orange bis Rot, je stärker das Ziel beschädigt ist.
- **Planet:** Das Gefecht findet knapp über der Atmosphäre eines erdgroßen Planeten statt (Radius 6371 km,
  Atmosphärenobergrenze 100 km). Wer in die Atmosphäre eintaucht, bekommt Hitzeschaden – steig wieder auf!
- **Manövrierunfähige Schiffe:** Ein Zerstörer mit zerstörter Brücke bleibt als brennendes Wrack zurück; einer mit
  zerstörtem Reaktor stürzt ab (siehe oben). Abgeschossene Jäger
  trudeln teilweise brennend weiter. Ist ein Wrack zu nah am Planeten (weniger als 1,9 km über der Atmosphäre),
  stürzt es ab, glüht beim Wiedereintritt auf und verglüht. Weiter oben bricht es nach einiger Zeit auseinander.

## Funk (englische Sprachausgabe)

Piloten, Träger und Station funken auf Englisch, zum Beispiel *„Blue 3: Under attack, please help!“*,
*„Red 2: Seeing Charlie Squadron ahead!“*, *„Lead, you've got a bandit on your tail!“*, *„Splash one!“* oder
*„Warning! Enemy destroyer dropping out of subspace!“*. Anlässe sind unter anderem: Feindrotte gesichtet (die Rotten
heißen Charlie, Kilo, Sierra … nach ihrem Zerstörer), Flügelmann unter Beschuss oder ohne Schild, Abschüsse, Verluste,
Raketenwarnung, Verfolger im Nacken, Bestätigung der Staffelbefehle, Zerstörer und Träger springen ein, Träger unter
Beschuss (mit Rumpfstand), Station angegriffen, Brückenschild und Hangar zerstört, Sieg.

**Echte Sprachaufnahmen (Improvements 7):** 29 Funksprüche sind mit Higgsfield (ElevenLabs v4) emotional eingesprochen –
geschrien, panisch, jubelnd, gedrückt – mit vier Stimmen (Leitstelle und drei Piloten). Die Clips liegen in
`src/assets/voice/`, sind ins Bundle eingebettet (funktionieren auch per Doppelklick) und laufen durch einen Funkfilter
(Bandpass, leichte Verzerrung, Kompression). Hat ein Anlass mehrere Varianten, wird eine mit Clip bevorzugt; Pilotenclips
spricht nur ein Pilot, Leitstellenclips nur die Leitstelle. Alle übrigen Sprüche (u. a. Station, Träger, Staffel Red,
Sprüche mit Namen oder Zahlen) spricht weiter die Browser-Sprachausgabe (`src/voicelines.js`).

**Emotionen:** Jeder Funkspruch hat eine Stimmung (`MOODS` in `src/radio.js`): *ruhig*, *Leitstelle*, *angespannt*,
*dringend*, *Panik*, *Jubel*, *bedrückt* und *Alarm*. Je nach Stimmung sprechen die Piloten schneller und höher,
Ausrufe werden in einzelne Satzstücke zerlegt, die sich steigern (z. B. *„Under attack! Under attack! Please, help me!“*),
und im Hintergrund des Funks hört man Rauschen, Cockpit-Warntöne, Gefechtslärm samt hastigem Atmen oder die Alarmsirene.
Bei Abschüssen jubeln sie, bei Verlusten klingen sie gedrückt und langsam.

Sprüche ohne Clip kommen aus der Sprachausgabe des Browsers (unter Windows z. B. *Microsoft David/Zira*, in Chrome
zusätzlich *Google US/UK English*); die Stimmungen oben gelten für sie. Funk-Klicken und Untertitel (links oben)
kommen vom Spiel. Wichtige Sprüche haben Vorrang, jeder Anlass hat eine Mindestpause, und alte Sprüche verfallen.
Lautstärke im Admin-Bereich unter *Funksprüche* (0 = aus, die Untertitel bleiben). Werte in `src/config.js` (`radio`).

## Steuerung (Standard)

| Aktion | Tastatur | Gamepad |
|---|---|---|
| Nicken (Nase hoch/runter) | ↓ / ↑ | Linker Stick Y |
| Gieren | ← / → oder A / D | Linker Stick X |
| Rollen | Q / E | LB / RB |
| Schub erhöhen / verringern | W / S | Rechter Stick Y |
| Boost (Nachbrenner) | Shift | A |
| Bremsen | C | LT |
| Laser | Leertaste oder J | RT |
| Rakete | F oder K | X |
| Nächstes Ziel | T | Y |
| Kamera (Verfolger / Cockpit-Innenansicht) | V | B |
| Staffel: mein Ziel angreifen / freie Jagd | G | Steuerkreuz ↑ |
| Staffel: Formation / Deckung | H | Steuerkreuz ↓ |
| Staffel: Station verteidigen | R | Steuerkreuz ← |
| Energie: Antrieb / Waffen / Schilde | 1 / 2 / 3 | L3 / Select / R3 |
| Energie: ausgeglichen | 4 | – |
| Schild nach vorn / hinten bündeln | 5 / 6 | – (im Admin-Bereich belegbar) |
| Täuschkörper (gegen Lenkraketen) | X | Steuerkreuz → |
| Drift-Kurve | Boost + Bremsen halten (Shift + C) | A + LT |
| Pause | Esc oder P | Start |

Alle Tasten und Gamepad-Tasten/-Achsen sind im **Admin-Bereich** (Hauptmenü oder Pause) frei belegbar:
auf eine Belegung klicken und die neue Taste drücken bzw. Gamepad-Taste/Stick bewegen. Rechtsklick löscht eine Belegung.
Dort gibt es außerdem Empfindlichkeit, Invertierung, Totzone, Lautstärken und Grafikeinstellungen
(Bloom, Kantenglättung, echte Hangar-Spiegelungen, automatische Auflösung).
Alles wird im Browser gespeichert (localStorage).

## Grafik

- **Maßstab (1 Einheit = 1 m):** Jäger ~12,5 m, Träger *Bastion* ~950 m, Raumstation ~1,7 km Durchmesser (Ring 144 m hoch),
  Zerstörer ~2,6 km – ein Zerstörer ist rund 200-mal so lang wie ein Jäger. Werte in `src/config.js` (`scale`).
- **Planet in Erdgröße** direkt unter dem Gefechtsfeld, als Shader per Strahlschnitt gerendert: Kontinente, Ozeane mit
  Sonnenglanz, Wolken, Polkappen, Städte auf der Nachtseite, Dunst und leuchtender Atmosphärensaum am gekrümmten Horizont.
- **Fenster:** Rumpftexturen mit echten Fenstern in Deckreihen – Rahmen, dunkles Glas mit Spiegelung, Sprossen und
  warmes oder kühles Innenlicht (manche Fenster dunkel). Dazu Relief (Plattenfugen, Nieten, Lüftungsgitter) und
  glatte Glasflächen. Brückenfenster der Zerstörer und Gewächshaus-Scheiben des Trägers als gerahmte Scheibenreihen.
- **Cockpit-Innenansicht** (Taste V) nach `templates/Cockpit View.jpg`: schwerer, mehrteiliger Haubenrahmen aus
  Stahlprofilen (Fase, Mittelnut, Bolzenreihen, gerippte Leitungen an den Diagonalstreben), tief sitzendes, breites Armaturenbrett mit sechseckigem Mittelgehäuse und drei Live-Anzeigen (Ziel, Radar-Globus, Systeme), Lampenleisten, Warnleuchten, Seitenkonsolen mit beleuchteten
  Schaltern, wuchtige Seitenkonsolen links und rechts unten (beleuchtete Quadrattasten, Drehknöpfe, Lüftungskästen),
  Rundinstrument, Schubhebel mit rotem Knauf und Steuerknüppel mit Tasten und Abzug. Die Fliegerhandschuhe sind rund modelliert mit einzeln
  gegliederten Fingern mit offenen Kuppen, Knöchelplatten, Stulpe und Klettriemen; Hebel und Hände bewegen sich mit Schub und
  Steuereingaben (Knüppel ziehen = Nase hoch, Schub vor = Hebel nach vorn). Dazu die Knie des Piloten mit Kniekappen und Stiefelspitzen im Fußraum. Davor ein Hologramm-HUD: Bögen für Schild und Rumpf, Tempo, Plasmakanonen-Status und
  S-Flügel-Stellung. Vor der Frontscheibe liegt die dunkel lackierte Nase des Jägers mit Markierungen.
- **Zielmarkierungen:** rote Eckklammern um Feindjäger in der Nähe, blaue Klammern mit Rufzeichen um die Flügelmänner.
- **Schiffe nach den Vorlagen in `templates/`:**
  - Eigener Jäger *Falke* (`src/models/fighter.js`): X-Flügel (12,5 m Spannweite bei 12,5 m Länge) mit
    trapezförmigen, kräftigen Flügeln (obere und untere Flügel mit eigenem Grundriss), breiter stumpfer Nase und keilförmig breitem Vorderrumpf, rauchgrau getönter Haube (darunter leuchtende Anzeigen),
    geripptem Rücken, vier Triebwerken mit Lüfterschaufeln an keilförmigen Flügelwurzeln und Kanonen mit Leuchtring an den Flügelspitzen, weiß mit orangen und blaugrauen Markierungen; die Flügelmänner tragen rote Akzente. Beim Boost
    und im Hangar klappen die Flügel zusammen (Reiseflug), sonst stehen sie in X-Stellung (Kampf).
  - Feindjäger *Blutfalke* (`src/models/enemyFighter.js`): roter Delta-Flügler mit geschwungener Vorderkante und
    hängenden Flügelspitzen, langer flacher Kanzel, Leuchtlinien, stark gepfeiltem Doppelleitwerk, runden Triebwerksbuckeln,
    die fließend in den Flügel übergehen, asymmetrisch schräg eingelassenen Rücken-Einlässen und offenen Bauch-Einlässen mit dunklem Rahmen und Schacht, weichem
    Übergang vom Rumpf in den Flügel,
    eingelassenem Waben-Heck mit vier Düsen und vier Kanonen.
  - Zerstörer (`src/models/destroyer.js`): Keilrumpf mit Seitengraben, flachem, unregelmäßig gestaffeltem
    Terrassenaufbau (Pfeil-Keil über dem Hangar, versetzte Decks mit hellen Stufenkanten), tiefem Brückenkörper mit dunkler, hell gerahmter Deckplatte,
    Sensorbalken und zwei Schild-Kuppeln, runden Zwillingstürmen mit Doppelrohren (fest und als bewegliche Geschütztürme), Rückenfinne zum Heck, dichte Oberflächendetails (Fensterreihen, Plattenkanten, Aufbauten), Hangar im Kiel mit Tor vorn
    (Frontansicht der Vorlage), Tunnel, Halle mit Reaktor und Schildprojektoren am Tor, Bauchkuppel mit Rippen, gegliedertes Heck mit drei großen und
    vier kleinen Triebwerken.
  - Träger *Bastion* (`src/models/carrier.js`): weißer Rumpf aus geschwungenen Schalen mit Stufenkanten und
    Fensterbändern, der sich zum schlanken Heck verjüngt; kantiger Bug, große glatte Unterschale, ein langes Gewächshaus-
    Fensterband mit erhabener weißer Einfassung und hellen Metallpfosten – spiegelndes Glas vor einer tiefen Halle mit
    Bäumen und Büschen –, Glaskuppel, Gitter-Andockrahmen und Andock-Aussparung
    am Heck, Hangarhalle mit Startkorridor quer im Rumpf (`src/models/hangar.js`: Halle mit Galerien, Kran, Deckenlampen-Raster, Bodenlinien und Reihen geparkter Jäger, achteckiger Korridor mit Spanten, Blitz-Kraftfeld am Ausgang) mit fünf Startplätzen und glatte, eiförmige Triebwerksgondeln mit ovalem Einlass, Düsenring und großer, nach außen
    versetzter Heckkappe an gebogenen Auslegern mit Verbindungsstrebe.
  - Raumstation (`src/models/station.js`): breiter zentraler Turm mit Kuppel, Antennen und
    Fusionsreaktor; sechs getrennte Ringröhren mit Spalten und Streben dazwischen,
    Fensterbändern und Gewächshausfenstern, kräftigen dunklen Fugen und Konturen; Andockkapseln mit Schiffen an
    Gitterarmen an den Ringen 3 und 5. Diese beiden Andockringe stehen still (Ausleger, Kapseln und Schiffe haben
    Kollisionsquader), die übrigen vier Ringe rotieren gegenläufig (`DOCK_STATIC` in `station.js`).
- **Hangar nach `templates/Jet_Starting_2.mp4`** (Improvements 6c): schmaler, langer Korridor mit dicht gestaffelten Spanten und
  Lampenpaaren unter der Decke, Stirnwand der Halle mit Stützen, Querträger mit Lampen, Rohrleitungen und Leitstand-Fenstern über dem
  Portal, heller, matter Stahlboden, neutralere Farben und mehr Hell-Dunkel-Kontrast.
- **Hangar** (`src/models/hangar.js`, Improvements 6b): Der polierte Stahlboden zeigt ein **echtes Spiegelbild** der Halle –
  Wände, Lampen, Fachwerk, geparkte Jäger, dein Jäger und die Flügelmänner. Dafür wird die Szene, solange du in einer Halle
  bist, ein zweites Mal aus einer am Boden gespiegelten Kamera in halber Auflösung gezeichnet und im Bodenshader leicht
  wellig und senkrecht verwischt nachgeschlagen (abschaltbar im Admin-Bereich, sonst flache Ersatzspiegelung).
  Weiche **Lichtkegel** unter den Hängeleuchten und Deckenlampen (Volumenlicht, ein Draw-Call), **modellierte Wanddetails**
  (Kästen, Schaltschränke, Lüftergitter, Leitungsbündel, Signallichter) in Halle und Korridor ohne zusätzliche Draw-Calls und
  ein zurückgenommenes, in der Mitte durchscheinendes Kraftfeld, dessen Leuchten sich am Rand sammelt.
- **Rumpfdetails:** Zerstörer, Träger und Station bekommen beim Laden aus ihrem Plattenrelief echte **Normal-Maps**
  (weichgezeichnete Höhen = Fase an jeder Fuge, Sobel-Gradient, mit Mipmaps) statt Bump-Maps – Plattenkanten werfen Licht
  und Schatten und flimmern in der Ferne weniger (`upgradeHullDetail` in `src/models.js`).
- **Rauch:** Große, nahe Rauchpuffs werden weicher und feiner gezeichnet (flachere Wölbung je Puff, feine wandernde
  Rauschebene, weichere Ränder), damit dichter Rauch aus der Nähe nicht mehr „schuppig“ aus einzelnen Beulen besteht.
- Umgebungsreflexionen, prozeduraler Nebel-Himmel, mehrlagiges Sternenfeld.
- **Bildaufbereitung:** HDR-Puffer mit 4× Kantenglättung (MSAA), Bloom in halber Auflösung, ACES-Tonemapping und ein
  leichtes Grading (Vignette, Kontrast). Der Bloom-Hellpass verwirft ungültige Pixel (NaN/unendlich) und kappt extreme Helligkeit:
  Ein einziges NaN-Pixel hatte der Weichzeichner sonst über das ganze Bild verschmiert. Auf Direct3D-Grafikkarten war der Bildschirm
  dann beim Start aus dem Hangar und beim Schießen schwarz (Ursache: `pow()` mit minimal negativer Basis in den Lichtkegeln und Lasern,
  behoben in Improvements 6c).
- **Performance:** Alle Shader werden beim Laden übersetzt, auch die der später eintreffenden Schiffe, der Feindjäger und
  aller Effekt-Pools. Die Zahl der Punktlichter bleibt konstant: Die Hangarlichter der Zerstörer sind Marker, an die das
  Spiel zwei feste Lichter setzt. Jede Änderung der Lichtzahl ließ three.js früher alle beleuchteten Shader neu übersetzen,
  daher kamen die Ruckler im Gefecht. Die **automatische Anpassung** schaltet bei weniger als ~45 Bildern/s zuerst die
  Kantenglättung ab, im Hangar danach die echte Bodenspiegelung, und senkt dann die Renderauflösung (bis 55 %). Läuft es wieder flüssig, steigt die Auflösung zurück.
- **Boost:** Beim Boost (Shift) ziehen die Sterne zu Streifen und das Bild verschwimmt zum Rand hin
  (radiale Bewegungsunschärfe). Die Bildmitte bleibt scharf.

## Sound & Musik

Die meisten Soundeffekte (Triebwerk, Raketen, Explosionen, Treffer, Warnungen) werden live mit der Web-Audio-API erzeugt.
Die **Laser** sind seit Improvements 7 Aufnahmen von Higgsfield (Mirelo SFX), zu kurzen Schüssen zugeschnitten
(`src/assets/sfx/`): Jäger klingen **hoch** und hell (eigene und Flügelmänner, Klangschwerpunkt ~3,7 kHz; Feindjäger schärfer,
~4,8 kHz), die Geschütztürme der Zerstörer **tief** und schwer (~230 Hz, weiter hörbar). Sie laufen durch eine weiche
Sättigung und ein kurzes Echo. Bis die Clips dekodiert sind, klingt der frühere synthetische Laser.

**Hintergrundmusik:** Das Lied `music/Space Fight.mp3` läuft ab dem ersten Klick im Menü in Schleife.
Im **Admin-Bereich** (Hauptmenü oder Pause) lassen sich *Hintergrundmusik* und *Spielsounds (Effekte)*
getrennt regeln – so stellst du die Musik leiser oder lauter als die Spielsounds ein; *Gesamtlautstärke* wirkt auf beides.

Weitere Titel nach `music/` legen und in `src/config.js` eintragen (Leerzeichen als `%20`), dann `npm run build`:

```js
music: ['music/Space%20Fight.mp3', 'music/track2.mp3'],
```

Mehrere Titel laufen nacheinander in Schleife.

## Projektstruktur

| Datei | Inhalt |
|---|---|
| `index.html`, `style.css` | Seite, HUD, Menüs, Admin-Bereich |
| `src/main.js` | Einstiegspunkt, Spielschleife |
| `src/game.js` | Spielwelt, Kollisionen, Waffen, Kamera, Spielzustand |
| `src/entities.js` | Spieler, KI-Flug (Dogfight), Feindjäger, Flügelmänner (Staffeln Blue/Red), Zerstörer mit Vormarsch, Hauptgeschützen und Teilsystemen, Träger, Station, Türme, Reaktor, Raketen, Wracks |
| `src/models.js` | Gemeinsame Modell-Helfer, Texturen, Cockpit, Raketen |
| `src/models/*.js` | Prozedurale Modelle nach `templates/`: Jäger (mit Fahrwerk), Feindjäger, Zerstörer, Träger, Träger-Hangar, Raumstation |
| `src/effects.js` | Explosionen, Trümmerteile, Laser, Weltraumkulisse, Boost-Effekte, Staubwolken |
| `src/planet.js` | Planet (Shader), Höhe über der Atmosphäre |
| `src/hud.js` | HUD, Radar, Zielerfassung, Menüs |
| `src/admin.js` | Admin-Bereich (Tastenbelegung, Einstellungen) |
| `src/input.js` | Tastatur/Gamepad, Belegungen |
| `src/audio.js` | Soundeffekte, Musik |
| `src/radio.js` | Englische Funksprüche: Warteschlange, Sprachclips bzw. Sprachausgabe, Untertitel |
| `src/voicelines.js`, `src/assets/voice/` | Emotional eingesprochene Funksprüche (Higgsfield, ElevenLabs v4) |
| `src/assets/sfx/` | Laserschüsse (Higgsfield, Mirelo SFX): Jäger, Feindjäger, Zerstörer |
| `src/config.js` | Balancing-Werte (u. a. Ankunftszeiten, Hauptgeschütze, Träger, Funk) und Musikliste |

Nach Änderungen in `src/` neu bauen: `npm run build` (oder `npm run watch` während der Entwicklung). Audiodateien (`.mp3`, `.wav`)
bindet esbuild als Binärdaten ins Bundle ein (`--loader:.mp3=binary --loader:.wav=binary` in `package.json`).
