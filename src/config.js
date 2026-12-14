// Zentrale Spielkonfiguration – Werte hier anpassen, um das Balancing zu ändern.

export const CONFIG = {
  player: {
    maxSpeed: 120,
    boostSpeed: 210,
    accel: 70,
    pitchRate: 1.5,
    yawRate: 1.0,
    rollRate: 2.6,
    radius: 3,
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
    speed: 650,
    life: 1.3,
    damage: 10,
    heatPerShot: 4,
    coolRate: 28,
    overheatResume: 40,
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
    speed: 95,
    turnRate: 1.7,
    fireRange: 320,
    fireCooldown: 0.55,
    laserDamage: 5,
    radius: 3.5,
    score: 100,
  },
  // Maßstab: 1 Einheit = 1 m. Jäger ~13 m, Kreuzer ~1,45 km, Träger ~800 m.
  scale: {
    cruiser: 2.5, // Modell (580 Einheiten lang) × 2,5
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
  arenaRadius: 5500,
  cruiser: {
    count: 3,
    hullHp: 2500,
    reactorHp: 100,
    turretHp: 30,
    turretRange: 900,
    turretCooldown: 1.6,
    turretDamage: 7,
    spawnInterval: 9,
    maxFightersPerCruiser: 3,
    maxFightersTotal: 9,
    score: 2500,
    turretScore: 150,
  },
  // Hintergrundmusik: Pfade relativ zu index.html (Leerzeichen als %20).
  // Mehrere Titel werden nacheinander, ein einzelner Titel nahtlos in Schleife abgespielt.
  // Lautstärke (Musik getrennt von den Effekten) im Admin-Bereich einstellbar.
  music: ['music/Space%20Fight.mp3'],
};
