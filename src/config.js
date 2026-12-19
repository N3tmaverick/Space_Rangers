// Zentrale Spielkonfiguration – Werte hier anpassen, um das Balancing zu ändern.

export const CONFIG = {
  // Flugmodell für Kurvenkämpfe: moderate Geschwindigkeiten, enge Kurven. Am wendigsten ist der Jäger bei
  // mittlerem Schub (Kurvenbereich, im HUD grün markiert) – bei Vollschub und Boost werden die Kurven weiter.
  player: {
    maxSpeed: 95,
    boostSpeed: 175,
    accel: 48,
    pitchRate: 1.9,
    yawRate: 1.3,
    rollRate: 2.8,
    sweetSpot: [0.35, 0.65], // Schubbereich mit voller Wendigkeit
    turnAtFull: 0.72, // Wendigkeit bei Vollschub
    turnAtBoost: 0.5, // Wendigkeit im Boost
    radius: 4,
    shieldMax: 100,
    hullMax: 100,
    shieldRegenDelay: 3,
    shieldRegenRate: 12,
    lives: 3,
    boostMax: 100,
    boostDrain: 30,
    boostRegen: 15,
  },
  laser: {
    fireRate: 8, // Schuss pro Sekunde
    speed: 700,
    life: 1.4,
    damage: 10,
    heatPerShot: 4,
    coolRate: 28,
    overheatResume: 40,
  },
  // Energieverteilung: 6 Einheiten auf Antrieb / Waffen / Schilde (je 1–4). 2/2/2 = ausgeglichen.
  // Faktor je System = Einheiten / 2 (0,5 … 2).
  power: {
    presets: { balance: [2, 2, 2], engines: [4, 1, 1], weapons: [1, 4, 1], shields: [1, 1, 4] },
    blend: 3, // Umverteilung in Einheiten pro Sekunde
    speedPerFactor: 0.1, // Antrieb: Höchst-/Boosttempo × (0,9 + 0,1·Faktor), Boost lädt × Faktor
    damagePerFactor: 0.15, // Waffen: Laserschaden × (0,85 + 0,15·Faktor), Kühlung × Faktor
    shieldPerFactor: 0.15, // Schilde: Schildkapazität × (0,85 + 0,15·Faktor), Aufladung × Faktor
  },
  // Schildausrichtung: Der Schild besteht aus einer vorderen und einer hinteren Hälfte. Wird er nach vorn bzw.
  // hinten gebündelt (Tasten 5 / 6), bekommt diese Seite einen größeren Teil der Kapazität und die Energie fließt
  // von der anderen Seite herüber. Treffer gehen auf die Seite, von der sie kommen.
  shieldFocus: {
    frac: 0.8, // Anteil der Gesamtkapazität auf der gebündelten Seite (ausgeglichen 0,5)
    blend: 1.2, // so schnell (Anteil je Sekunde) verschiebt sich die Kapazität
    transfer: 30, // Schildpunkte je Sekunde, die zur gebündelten Seite fließen
  },
  // Drift: Boost + Bremse – die Flugrichtung bleibt, die Nase dreht schneller (Wenden im Vorbeiflug)
  drift: {
    minSpeed: 60,
    turnMul: 1.7,
    decel: 10,
    boostDrain: 22,
  },
  // Lenkraketen der Feindjäger: Zielerfassung dauert, man wird gewarnt und kann mit Täuschkörpern abschütteln
  enemyMissile: {
    lockRange: 1300,
    lockCone: 0.96, // Kosinus des Erfassungskegels
    lockTime: 2.5,
    cooldown: 16,
    maxActive: 2,
    speed: 150,
    turnRate: 1.5,
    life: 7,
    damage: 35,
  },
  countermeasure: {
    max: 6,
    cooldown: 1.0,
    jamTime: 3, // so lange stört ein Täuschkörper die Zielerfassung der Feindjäger
    flareLife: 4, // Leuchtkörper, dem abgelenkte Raketen folgen
  },
  missile: {
    max: 10,
    speed: 190,
    turnRate: 3.2,
    life: 6,
    damage: 60,
    cooldown: 0.45,
  },
  enemyFighter: {
    hp: 40,
    speed: 82, // Reisegeschwindigkeit; im Kurvenkampf passen sie sich dem Ziel an
    maxSpeed: 100,
    turnRate: 1.85, // rad/s – etwa so wendig wie der Spieler im Kurvenbereich
    fireRange: 480,
    fireCooldown: 0.5,
    laserSpeed: 520,
    laserDamage: 5,
    radius: 5.5,
    score: 100,
    bomberShare: 0.35, // Anteil der Jäger, die die Station angreifen
  },
  // Eigene Staffel: 4 Flügelmänner starten mit dem Spieler (Anführer) aus dem Träger
  wingman: {
    count: 4,
    shield: 90,
    hull: 100,
    speed: 88,
    maxSpeed: 115,
    turnRate: 1.9,
    fireRange: 450,
    fireCooldown: 0.42,
    laserDamage: 10,
    radius: 4.5,
    callsigns: ['Blue 2', 'Blue 3', 'Blue 4', 'Blue 5'],
  },
  // Schadensmodell der Jäger: Stöße (Wand, Boden, Rumpf) nach Aufprallgeschwindigkeit senkrecht zur Fläche,
  // Trefferzonen (vier Flügelviertel, Nase/Rumpf, Heck) mit eigener Struktur; Flügel brechen ab
  damage: {
    minImpact: 7, // m/s: darunter (Aufsetzen, Streifen, Rollen) kein Schaden
    hullPerSpeed: 1.3, // Rumpfschaden je m/s über minImpact
    hullMax: 48, // höchster Rumpfschaden eines einzelnen Stoßes
    wingBreakSpeed: 35, // m/s: ab dieser Aufprallgeschwindigkeit bricht ein angestoßener Flügel sofort ab
    wingHp: 45, // Struktur je Flügelviertel
    wingPerSpeed: 1.8, // Strukturschaden am Flügel je m/s über minImpact
    wingSpill: 0.3, // Anteil des Flügelschadens, der zusätzlich den Rumpf trifft
    floorImpact: 14, // m/s Sinkgeschwindigkeit, ab der Hallenboden/Decke Schaden machen
    cooldown: 0.35, // s zwischen zwei Stößen
    speedPerWing: 0.13, // Höchsttempo-Verlust je fehlendem Flügel (Triebwerk fehlt)
    pullRoll: 0.42, // rad/s Rollmoment zur beschädigten Seite je fehlendem Flügel (steuerbar)
    pullYaw: 0.1, // rad/s Gierzug zur beschädigten Seite je fehlendem Flügel
    sideLostMul: 0.45, // Wendigkeit und Tempo, wenn beide Flügel einer Seite fehlen (Trudeln)
    destroyAt: 3, // so viele fehlende Flügel zerstören den Jäger
    repairDelay: 2.5, // s Ruhe im Hangar nach dem letzten Stoß, bevor repariert wird
    repairStep: 1.2, // s je wiederhergestelltem Flügel im Hangar
  },
  // Start aus dem Hangar wie in templates/Jet_Starting_2.mp4 (Improvements 6): Jäger stehen auf dem Fahrwerk am Boden.
  // Gas → senkrecht auf Schwebehöhe abheben, Fahrwerk fährt dabei ein, dann Fahrt aufnehmen. Gas ganz weg knapp über dem
  // Boden → Fahrwerk fährt aus, der Jäger sinkt und setzt auf. Aufmunitioniert wird nur am Boden.
  taxi: {
    liftoffSpeed: 30, // bis zu diesem Tempo kann der Jäger aufsetzen (m/s)
    steer: 0.55, // Drehen auf der Stelle am Boden (Anteil der Gierrate)
    gearHeight: 6, // unter dieser Höhe über dem Boden fährt das Fahrwerk bei Gas 0 aus und der Jäger landet (m)
    hoverHeight: 4.5, // Schwebehöhe nach dem senkrechten Abheben (m über Fahrwerkshöhe)
    liftTime: 1.5, // Dauer des Abhebens (s), währenddessen wenig Vorwärtsfahrt
    liftRate: 5, // höchste Steigrate beim Abheben (m/s)
    liftCreep: 4, // Vorwärtstempo zu Beginn des Abhebens (m/s)
    sinkRate: 3, // Sinkrate beim Landen (m/s) – unter der Schwelle für Bodenschaden
    wingAccel: 26, // Beschleunigung der Flügelmänner beim Anrollen (m/s²)
    wingStagger: 0.9, // Abstand zwischen den Starts der Flügelmänner (s)
    rollTrigger: 6, // ab diesem Tempo des Anführers rollen die Flügelmänner los (m/s)
    hangarPitch: 0.45, // Nicken in der Halle nach dem Abheben gedämpft (kein Steilflug in die Decke)
    ceiling: 30, // Meter über Rollhöhe, ab denen in der Halle sanft abgefangen wird (Decke/Kräne bei ~40 m)
    fieldTriggerSpeed: 3, // ab diesem Tempo eines Jägers in der Startbahn öffnet sich das Kraftfeld
    fieldHold: 3, // so lange bleibt das Feld nach dem letzten Jäger noch offen (s)
  },
  // Träger: werden von den Hauptgeschützen der Zerstörer beschossen und können zerstört werden.
  // Der zweite Träger springt erst später aus dem Subraum und startet Staffel Red.
  carriers: {
    hp: 9000,
    second: {
      name: 'Träger Zitadelle',
      radioName: 'Citadel',
      arrival: 85, // Sekunden nach Einsatzbeginn
      position: [1700, 220, 500],
      squad: 'Red',
      launchCount: 5, // so viele Jäger starten sofort
    },
  },
  // Jägerreserve der Planet Alliance (Improvements 7): insgesamt 100 eigene Jäger (Spieler + Staffeln Blue und Red
  // eingerechnet). Ist eine Staffel ganz ausgelöscht, startet aus einem intakten Träger eine neue, solange die
  // Reserve reicht. Blue: 4 Flügelmänner (der Spieler ist Blue 1), Red: 5 Jäger. Die Leben des Spielers sind getrennt.
  friendlyPool: {
    total: 100,
    squadSize: { Blue: 4, Red: 5 },
    relaunchDelay: 10, // s nach dem Verlust des letzten Jägers einer Staffel
    launchGap: 0.8, // s zwischen zwei Starts innerhalb einer Staffel
  },
  // Fraktionen (Improvements 7): die eigene Seite und der Gegner
  factions: { own: 'Planet Alliance', enemy: 'Galactic Empire' },
  // Feindliche Rotten (für den Funk): je Zerstörer eine
  enemySquads: ['Charlie', 'Kilo', 'Sierra', 'Tango', 'Victor'],
  // Englische Funksprüche (Sprachausgabe des Browsers, Untertitel im HUD)
  radio: {
    minGap: 1.8, // Sekunden Pause zwischen zwei Sprüchen
    maxAge: 5, // ältere, noch nicht gesprochene Sprüche verfallen
    queueMax: 4,
    subtitleTime: 3.5,
  },
  // Raumstation, die verteidigt werden muss
  station: {
    hp: 6000,
    laserMul: 2, // Treffer feindlicher Laser auf die Station zählen doppelt
    position: [-1800, -300, -2000], // weiter draußen, weil ×3 größer (Ø ~1,7 km): Abstand zu Bastion bleibt
  },
  // Maßstab: 1 Einheit = 1 m. Jäger ~12,5 m, Träger ~950 m, Zerstörer ~2,6 km, Station ~1,7 km Ø (Ring 144 m hoch).
  scale: {
    cruiser: 4.0, // Zerstörer-Modell (~600 Einheiten lang) × 4
    carrier: 1.6, // Modell (~520 Einheiten lang) × 1,6
    station: 3.0, // Stationsmodell (Ø ~560 Einheiten, Ring 48 hoch) × 3 (Improvements 5: Station war neben den Schiffen zu klein)
  },
  // Planet unter dem Gefechtsfeld (Erdmaße)
  planet: {
    radius: 6371000, // m
    atmosphere: 100000, // Atmosphärenobergrenze über der Oberfläche (m)
    clearance: 3200, // Höhe des Gefechtsmittelpunkts über der Atmosphärenobergrenze (m)
    fallZone: 1900, // Manövrierunfähige Schiffe, die näher als dies über der Atmosphäre sind, stürzen ab
    gravity: 9.8, // m/s²
    heatDamage: 14, // Hitzeschaden je Sekunde für den Spieler in der Atmosphäre
  },
  arenaRadius: 9000,
  // Feindliche Zerstörer (Name im Code: cruiser)
  cruiser: {
    count: 3,
    // Ankunft aus dem Subraum: Zeitpunkte (s), Einsprungorte weit draußen und Vormarsch
    arrivals: [15, 60, 105],
    arrivalPositions: [
      [-3900, 600, -7600],
      [4300, -100, -7200],
      [700, -1150, -8200],
    ],
    jumpTime: 1.6, // Dauer des Austritts aus dem Subraum
    advanceSpeed: 45, // m/s beim Vormarsch
    turnRate: 0.05, // rad/s
    minAltitude: 2300, // m über der Atmosphäre, tiefer sinken sie beim Vormarsch nicht
    // Hauptgeschütze: schwere Geschosse auf Träger, danach auf die Station
    gunRange: 5000, // so nah rücken sie an ihr Ziel heran, dann halten sie und feuern
    gunCooldown: 3.2, // Sekunden zwischen zwei Salven je Zerstörer
    gunSalvo: 2,
    gunSpeed: 650,
    gunDamage: 40, // je Treffer auf einen Träger
    gunStationMul: 0.6, // Treffer auf die Station zählen 60 % (sie fällt sonst zu schnell)
    gunDamageFighter: 45, // falls ein Jäger in die Schussbahn gerät
    // Untergang nach Zerstörung des Reaktors, angelehnt an templates/Destroyer_Destroyed.mp4:
    // erst Explosionen und Rauch im All (Schiff bleibt gerade, Triebwerke leuchten), dann langsames
    // Sinken, in der Atmosphäre rot glühen und dort erst auseinanderbrechen.
    reactorDeath: {
      dieTime: 11, // Sekunden Explosionen, bevor das Wrack zu sinken beginnt
      chainInterval: [0.12, 0.28],
      chainReach: 2200,
      chainFireMax: 16, // höchstens so viele bleibende Brandherde aus der Kettenreaktion (Improvements 6c)
      listAngle: 0.14,
      listRate: 0.008,
      pitch: 0.05,
      pitchRate: 0.003,
      drift: 6,
      sinkAccel: 1.65,
      maxSink: 42,
      blastInterval: [0.32, 0.75],
      breakAltitude: -1200, prepAhead: 2400, // erst tief in der Atmosphäre brechen
      cutZ: 30,
    },
    hullHp: 2500,
    reactorHp: 100,
    turretHp: 30,
    turretRange: 1300,
    turretCooldown: 2.0,
    turretDamage: 7,
    // Staffeln (Improvements 7): Jeder Zerstörer schleust eine Staffel von 5 Jägern aus. Erst wenn alle 5
    // abgeschossen sind, startet nach kurzer Pause die nächste – solange Zerstörer und Hangar intakt sind.
    squadSize: 5,
    squadLaunchGap: 0.8, // s zwischen zwei Starts innerhalb einer Staffel
    squadPause: 8, // s Pause, nachdem eine Staffel ausgelöscht wurde
    score: 2500,
    turretScore: 150,
    // Angreifbare Teilsysteme
    shieldGenHp: 400,
    bridgeHp: 900,
    hangarHp: 600,
    shieldGenScore: 300,
    // So viele Raketentreffer zerstören ein Teilsystem (Improvements 7). Laser richten weiter nach HP Schaden an.
    missilesToKill: { shield: 5, bridge: 3 },
    hangarScore: 500,
  },
  // Hintergrundmusik: Pfade relativ zu index.html (Leerzeichen als %20).
  // Mehrere Titel werden nacheinander, ein einzelner Titel nahtlos in Schleife abgespielt.
  // Lautstärke (Musik getrennt von den Effekten) im Admin-Bereich einstellbar.
  music: ['music/Space%20Fight.mp3'],
};
