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
    callsigns: ['Falke 2', 'Falke 3', 'Falke 4', 'Falke 5'],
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
