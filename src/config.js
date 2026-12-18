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
  // Start aus dem Hangar wie in templates/Jet_Starting.mp4: Jäger stehen auf dem Fahrwerk, rollen mit Schub an
  // und heben ab; das Kraftfeld am Ausgang schaltet ab, sobald ein eigener Jäger startet oder anfliegt.
  taxi: {
    liftoffSpeed: 30, // ab hier lässt sich die Nase hochziehen (m/s)
    accel: 20, // Beschleunigung beim Rollen auf dem Fahrwerk (m/s²)
    autoLiftSpeed: 55, // ab hier hebt der Jäger von selbst ab
    steer: 0.55, // Lenkung am Boden (Anteil der Gierrate)
    gearHeight: 6, // so hoch über dem Boden bleibt das Fahrwerk ausgefahren (m)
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
      reserve: 6, // Nachschub: so viele Jäger können danach noch starten
      relaunchDelay: 18, // Sekunden zwischen zwei Nachschubstarts
    },
  },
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
    position: [-1300, -260, -1500],
  },
  // Maßstab: 1 Einheit = 1 m. Jäger ~12,5 m, Träger ~950 m, Zerstörer ~2,6 km, Station ~700 m.
  scale: {
    cruiser: 4.0, // Zerstörer-Modell (~600 Einheiten lang) × 4
    carrier: 1.6, // Modell (~520 Einheiten lang) × 1,6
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
    // Untergang nach Zerstörung des Reaktors: Kettenexplosionen mit Trümmern, Schlagseite, Sinken in die
    // Atmosphäre, Verglühen und Auseinanderbrechen in Bug- und Heckteil
    reactorDeath: {
      dieTime: 4, // Sekunden vom Reaktortreffer bis zum Wrack (Zeit, um aus dem Hangar zu fliehen)
      chainInterval: [0.18, 0.4], // Abstand der Kettenexplosionen während des Sterbens
      chainReach: 1500, // so weit (m) wandern die Explosionen vom Reaktor über den Rumpf
      listAngle: 0.52, // Schlagseite (rad, ~30°)
      listRate: 0.035, // rad/s
      pitch: 0.22, // Bug senkt sich (rad)
      pitchRate: 0.012,
      drift: 14, // m/s Restfahrt nach vorn
      sinkAccel: 3.5, // m/s² Richtung Planet
      maxSink: 150, // m/s
      blastInterval: [0.6, 1.8], // Folgeexplosionen beim Sinken
      breakAltitude: -700, prepAhead: 2500, // m in der Atmosphäre: hier bricht das glühende Wrack auseinander
      cutZ: 30, // Bruchstelle im Modell (lokale z-Koordinate)
    },
    hullHp: 2500,
    reactorHp: 100,
    turretHp: 30,
    turretRange: 1300,
    turretCooldown: 2.0,
    turretDamage: 7,
    spawnInterval: 8,
    maxFightersPerCruiser: 4,
    maxFightersTotal: 12,
    score: 2500,
    turretScore: 150,
    // Angreifbare Teilsysteme
    shieldGenHp: 400,
    bridgeHp: 900,
    hangarHp: 600,
    shieldGenScore: 300,
    hangarScore: 500,
  },
  // Hintergrundmusik: Pfade relativ zu index.html (Leerzeichen als %20).
  // Mehrere Titel werden nacheinander, ein einzelner Titel nahtlos in Schleife abgespielt.
  // Lautstärke (Musik getrennt von den Effekten) im Admin-Bereich einstellbar.
  music: ['music/Space%20Fight.mp3'],
};
