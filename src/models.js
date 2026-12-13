// Prozedurale Schiffsmodelle. Alle Schiffe blicken entlang −Z (lokal).
// Eigene Designs – bewusst keine Nachbauten bekannter Filmschiffe.

import * as THREE from 'three';

// ---------- Texturen ----------
function makeCanvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

let _panelTex = null;
let _lightsTex = null;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Graue Panel-Struktur für große Schiffe (wird per Materialfarbe eingefärbt)
export function panelTexture() {
  if (_panelTex) return _panelTex;
  const r = rng(7);
  _panelTex = makeCanvas(256, 256, (g, w, h) => {
    g.fillStyle = '#b8b8b8';
    g.fillRect(0, 0, w, h);
    const sizes = [16, 32, 64];
    for (let i = 0; i < 220; i++) {
      const s = sizes[Math.floor(r() * 3)];
      const x = Math.floor(r() * (w / 16)) * 16;
      const y = Math.floor(r() * (h / 16)) * 16;
      const v = 150 + Math.floor(r() * 80);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, y, s, s / (r() < 0.5 ? 1 : 2));
    }
    g.strokeStyle = 'rgba(40,40,40,0.55)';
    g.lineWidth = 1;
    for (let x = 0; x <= w; x += 32) {
      g.beginPath();
      g.moveTo(x + 0.5, 0);
      g.lineTo(x + 0.5, h);
      g.stroke();
    }
    for (let y = 0; y <= h; y += 32) {
      g.beginPath();
      g.moveTo(0, y + 0.5);
      g.lineTo(w, y + 0.5);
      g.stroke();
    }
    for (let i = 0; i < 40; i++) {
      g.fillStyle = 'rgba(30,30,30,0.6)';
      g.fillRect(Math.floor(r() * w), Math.floor(r() * h), 6 + r() * 20, 2);
    }
  });
  return _panelTex;
}

// Kleine Fensterlichter als Emissive-Textur
export function lightsTexture() {
  if (_lightsTex) return _lightsTex;
  const r = rng(99);
  _lightsTex = makeCanvas(256, 256, (g, w, h) => {
    g.fillStyle = '#000';
    g.fillRect(0, 0, w, h);
    for (let row = 0; row < 14; row++) {
      if (r() < 0.45) continue;
      const y = Math.floor(r() * h);
      const x0 = Math.floor(r() * w);
      const n = 3 + Math.floor(r() * 12);
      for (let i = 0; i < n; i++) {
        const v = 180 + Math.floor(r() * 75);
        g.fillStyle = `rgb(${v},${v},${Math.floor(v * 0.85)})`;
        g.fillRect((x0 + i * 6) % w, y, 3, 2);
      }
    }
  });
  return _lightsTex;
}

// UVs einer Box so skalieren, dass das Panel-Muster weltweit gleich groß ist
function scaleBoxUV(geo, w, h, d, unit) {
  const uv = geo.attributes.uv;
  const dims = [
    [d, h], [d, h], // px, nx
    [w, d], [w, d], // py, ny
    [w, h], [w, h], // pz, nz
  ];
  for (let f = 0; f < 6; f++) {
    for (let i = 0; i < 4; i++) {
      const idx = f * 4 + i;
      uv.setXY(idx, (uv.getX(idx) * dims[f][0]) / unit, (uv.getY(idx) * dims[f][1]) / unit);
    }
  }
  uv.needsUpdate = true;
}

export function hullMaterial(color, lightsColor = 0xffe0a0, lightsIntensity = 0.8) {
  return new THREE.MeshStandardMaterial({
    color,
    map: panelTexture(),
    emissive: lightsColor,
    emissiveMap: lightsTexture(),
    emissiveIntensity: lightsIntensity,
    metalness: 0.55,
    roughness: 0.6,
  });
}

// Box aus min/max-Ecken erzeugen; gibt Mesh zurück
export function boxMesh(min, max, material, unit = 24) {
  const w = max[0] - min[0];
  const h = max[1] - min[1];
  const d = max[2] - min[2];
  const geo = new THREE.BoxGeometry(w, h, d);
  scaleBoxUV(geo, w, h, d, unit);
  const m = new THREE.Mesh(geo, material);
  m.position.set((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2);
  return m;
}

// Zerlegt einen Quader mit einer Aussparung (Hangar) in bis zu 6 Teilquader.
export function subtractBox(outer, cavity) {
  const [o0, o1] = outer;
  const [c0, c1] = cavity;
  const boxes = [];
  const push = (a, b) => {
    if (b[0] - a[0] > 0.01 && b[1] - a[1] > 0.01 && b[2] - a[2] > 0.01) boxes.push([a, b]);
  };
  push([o0[0], o0[1], o0[2]], [c0[0], o1[1], o1[2]]); // links
  push([c1[0], o0[1], o0[2]], [o1[0], o1[1], o1[2]]); // rechts
  push([c0[0], o0[1], o0[2]], [c1[0], c0[1], o1[2]]); // unten
  push([c0[0], c1[1], o0[2]], [c1[0], o1[1], o1[2]]); // oben
  push([c0[0], c0[1], o0[2]], [c1[0], c1[1], c0[2]]); // vorne (−Z)
  push([c0[0], c0[1], c1[2]], [c1[0], c1[1], o1[2]]); // hinten (+Z)
  return boxes;
}

function glowMaterial(color, opacity = 1) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}

let _glowTex = null;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.6)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  _glowTex = new THREE.CanvasTexture(c);
  _glowTex.colorSpace = THREE.SRGBColorSpace;
  return _glowTex;
}

export function glowSprite(color, size) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(),
      color,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
    })
  );
  s.scale.set(size, size, size);
  return s;
}

function extrudeShape(points, depth, bevel = 0.05) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// ---------- Spielerjäger „Falke“ ----------
// Vorwärts gepfeilte Tragflächen, Doppel-Triebwerksgondeln, weiß-orange Lackierung.
export function buildPlayerShip() {
  const g = new THREE.Group();
  const white = new THREE.MeshStandardMaterial({ color: 0xe8ecf0, metalness: 0.4, roughness: 0.35 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xff7a1a, metalness: 0.3, roughness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a3038, metalness: 0.7, roughness: 0.4 });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x0a2a4a, metalness: 0.9, roughness: 0.1, emissive: 0x0a3060, emissiveIntensity: 0.6,
  });

  // Rumpf
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.8, 5.2, 10), white);
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.55, 2.4, 10), white);
  nose.rotation.x = -Math.PI / 2;
  nose.position.z = -3.8;
  g.add(nose);
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.62, 0.5, 10), orange);
  stripe.rotation.x = Math.PI / 2;
  stripe.position.z = -1.6;
  g.add(stripe);

  // Cockpit
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), glass);
  canopy.scale.set(0.9, 0.75, 2.1);
  canopy.position.set(0, 0.48, -1.2);
  g.add(canopy);

  // Vorwärts gepfeilte Flügel (Form in XY, danach in die XZ-Ebene gedreht)
  const wingPts = [[0.5, 1.4], [4.4, -1.4], [4.9, -0.7], [4.6, -0.2], [0.6, 2.5]];
  const wingGeo = extrudeShape(wingPts, 0.14, 0.04);
  for (const side of [1, -1]) {
    const wing = new THREE.Mesh(wingGeo, white);
    wing.rotation.x = Math.PI / 2;
    wing.scale.x = side;
    wing.position.set(0, -0.1, 0.2);
    // leichte V-Stellung
    wing.rotation.z = side * 0.08;
    g.add(wing);
    // Orange Flügelspitze
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 1.0), orange);
    tip.position.set(side * 4.6, 0.25, -0.8);
    g.add(tip);
    // Kanone an der Flügelspitze
    const gun = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.2, 6), dark);
    gun.rotation.x = Math.PI / 2;
    gun.position.set(side * 4.6, 0.25, -2.2);
    g.add(gun);
  }

  // Triebwerksgondeln
  const engines = [];
  for (const side of [1, -1]) {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 3.0, 10), dark);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(side * 1.35, 0.05, 1.7);
    g.add(pod);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.08, 6, 14), orange);
    ring.position.set(side * 1.35, 0.05, 3.15);
    g.add(ring);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(0.42, 14), glowMaterial(0x66ccff));
    glow.position.set(side * 1.35, 0.05, 3.22);
    g.add(glow);
    const flame = glowSprite(0x55bbff, 2.4);
    flame.position.set(side * 1.35, 0.05, 3.9);
    g.add(flame);
    engines.push(flame);
  }

  // Seitenleitwerk
  const fin = new THREE.Mesh(extrudeShape([[0, 0], [0, 1.4], [0.6, 1.4], [1.6, 0]], 0.1, 0.02), orange);
  fin.rotation.y = Math.PI / 2;
  fin.position.set(0, 0.5, 2.2);
  g.add(fin);

  g.userData.engines = engines;
  g.userData.muzzles = [new THREE.Vector3(4.6, 0.25, -3.4), new THREE.Vector3(-4.6, 0.25, -3.4)];
  g.userData.missileMuzzle = new THREE.Vector3(0, -0.6, -1.5);
  return g;
}

// ---------- Feindlicher Jäger „Krait“ ----------
// Kristalliner Kern mit drei sichelförmigen, Y-förmig angeordneten Klingenflügeln.
export function buildEnemyFighter() {
  const g = new THREE.Group();
  const hull = new THREE.MeshStandardMaterial({ color: 0x8a8490, metalness: 0.6, roughness: 0.35, emissive: 0x1a1014 });
  const blade = new THREE.MeshStandardMaterial({ color: 0xa8323a, metalness: 0.5, roughness: 0.45, emissive: 0x200406, side: THREE.DoubleSide });
  const eye = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2a1a, emissiveIntensity: 2.2 });

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(1.3, 0), hull);
  core.scale.set(0.9, 0.9, 2.0);
  g.add(core);
  const eyeM = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), eye);
  eyeM.scale.set(1, 1, 0.6);
  eyeM.position.z = -1.9;
  g.add(eyeM);

  // Sichelklinge in XY: zeigt nach außen (+Y), nach hinten (+Z) gepfeilt
  const bladePts = [[-0.35, 0.6], [0.35, 0.6], [0.9, 2.6], [0.4, 4.1], [-0.2, 3.0]];
  const bladeGeo = extrudeShape(bladePts, 0.12, 0.03);
  for (let i = 0; i < 3; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.z = (i * Math.PI * 2) / 3;
    const b = new THREE.Mesh(bladeGeo, blade);
    // Klinge nach hinten pfeilen: Rotation um X
    b.rotation.x = 0.55;
    b.position.z = 0.6;
    pivot.add(b);
    // Glühende Klingenkante
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.6, 0.08), eye);
    edge.position.set(0.65, 3.0, 1.9);
    edge.rotation.x = 0.55;
    pivot.add(edge);
    g.add(pivot);
  }

  const engineGlow = glowSprite(0xff3322, 2.0);
  engineGlow.position.z = 2.6;
  g.add(engineGlow);
  g.userData.engines = [engineGlow];
  g.userData.muzzles = [new THREE.Vector3(0, 0, -2.4)];
  return g;
}

// ---------- Eigener Träger „Bastion“ ----------
// Kantiger Trägerrumpf, Hangar mit Öffnung nach vorn (−Z).
export function buildCarrier() {
  const g = new THREE.Group();
  const mat = hullMaterial(0x8a9bb0, 0xfff0c8, 0.9);
  const darkMat = hullMaterial(0x4b5868, 0xfff0c8, 0.5);
  const colliders = [];

  const outer = [[-60, -40, -250], [60, 40, 250]];
  const cavity = [[-35, -20, -250], [35, 16, -110]];
  for (const [a, b] of subtractBox(outer, cavity)) {
    g.add(boxMesh(a, b, mat));
    colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  }
  const extra = [
    // Seitliche Ausleger
    [[-85, -15, -140], [-60, 15, 180], darkMat],
    [[60, -15, -140], [85, 15, 180], darkMat],
    // Brückenturm
    [[-20, 40, 60], [20, 75, 130], mat],
    [[-30, 75, 80], [30, 88, 125], darkMat],
    // Triebwerksblock
    [[-50, -32, 250], [50, 32, 285], darkMat],
    // Bug-Verstärkung oben/unten
    [[-60, 40, -250], [60, 48, -150], darkMat],
    [[-60, -48, -250], [60, -40, -150], darkMat],
  ];
  for (const [a, b, m] of extra) {
    g.add(boxMesh(a, b, m));
    colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  }
  // Antennen (nur Optik)
  for (const x of [-15, 0, 15]) {
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 30, 6), darkMat);
    ant.position.set(x, 103, 100);
    g.add(ant);
  }

  // Triebwerke
  for (const x of [-30, 0, 30]) {
    for (const y of [-14, 14]) {
      const glow = new THREE.Mesh(new THREE.CircleGeometry(9, 20), glowMaterial(0x5fb8ff));
      glow.position.set(x, y, 285.5);
      g.add(glow);
      const sp = glowSprite(0x4aa8ff, 45);
      sp.position.set(x, y, 295);
      g.add(sp);
    }
  }

  // Hangar-Innenbeleuchtung und Landebahn-Lichter
  const hangarLight = new THREE.PointLight(0xbfdcff, 3, 260, 1.2);
  hangarLight.position.set(0, 10, -180);
  g.add(hangarLight);
  const runway = new THREE.MeshBasicMaterial({ color: 0x66ccff });
  for (let z = -245; z <= -115; z += 10) {
    for (const x of [-28, 28]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.3, 3), runway);
      l.position.set(x, -19.8, z);
      g.add(l);
    }
  }
  // Leuchtender Rahmen an der Hangaröffnung
  const frame = new THREE.MeshBasicMaterial({ color: 0x7fd4ff });
  const fr = [
    [[-36, 15.5, -250.6], [36, 17, -249.5]],
    [[-36, -21, -250.6], [36, -19.5, -249.5]],
    [[-36.5, -21, -250.6], [-35, 17, -249.5]],
    [[35, -21, -250.6], [36.5, 17, -249.5]],
  ];
  for (const [a, b] of fr) g.add(boxMesh(a, b, frame));

  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...cavity[0]), max: new THREE.Vector3(...cavity[1]) };
  g.userData.spawn = { pos: new THREE.Vector3(0, -12, -135), dir: new THREE.Vector3(0, 0, -1) };
  g.userData.radius = 300;
  return g;
}

// ---------- Feindlicher Kampfkreuzer „Dornwächter“ ----------
// Langer Rückgrat-Rumpf mit Rippen, Querbalken-Bug und seitlichem Hangar (+X).
export function buildCruiser() {
  const g = new THREE.Group();
  const mat = hullMaterial(0xa08a8e, 0xff6a3a, 0.8);
  const darkMat = hullMaterial(0x6a5458, 0xff5030, 0.6);
  const colliders = [];
  const add = (a, b, m) => {
    g.add(boxMesh(a, b, m));
    colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  };

  // Hangarsektion (Öffnung auf +X-Seite)
  const outer = [[-50, -32, -80], [50, 32, 80]];
  const cavity = [[-32, -20, -55], [50, 20, 55]];
  for (const [a, b] of subtractBox(outer, cavity)) add(a, b, mat);

  // Rückgrat nach vorn mit Verjüngung
  add([-26, -20, -200], [26, 20, -80], darkMat);
  add([-18, -14, -260], [18, 14, -200], mat);
  // Querbalken-Bug
  add([-80, -10, -290], [80, 10, -255], mat);
  add([-90, -16, -300], [-70, 16, -245], darkMat);
  add([70, -16, -300], [90, 16, -245], darkMat);
  // Rippen entlang des Rückgrats
  for (const z of [-185, -150, -115]) add([-38, -30, z], [38, 30, z + 10], mat);
  // Heck
  add([-30, -22, 80], [30, 22, 220], darkMat);
  for (const z of [110, 150, 190]) add([-42, -34, z], [42, 34, z + 10], mat);
  add([-48, -30, 220], [48, 30, 260], mat);
  // Kommandoturm
  add([-10, 32, -40], [10, 62, 10], darkMat);
  add([-24, 62, -30], [24, 70, 5], mat);

  // Triebwerke
  for (const x of [-26, 0, 26]) {
    for (const y of [-14, 14]) {
      const glow = new THREE.Mesh(new THREE.CircleGeometry(8, 18), glowMaterial(0xff4a20));
      glow.position.set(x, y, 260.5);
      g.add(glow);
      const sp = glowSprite(0xff5522, 40);
      sp.position.set(x, y, 270);
      g.add(sp);
    }
  }

  // Leuchtender roter Rahmen an der Hangaröffnung (gut sichtbares Ziel)
  const frame = new THREE.MeshBasicMaterial({ color: 0xff3a22 });
  const fr = [
    [[49.5, 19.5, -56], [50.8, 21, 56]],
    [[49.5, -21, -56], [50.8, -19.5, 56]],
    [[49.5, -21, -56.5], [50.8, 21, -55]],
    [[49.5, -21, 55], [50.8, 21, 56.5]],
  ];
  for (const [a, b] of fr) g.add(boxMesh(a, b, frame));

  // Hangarbeleuchtung
  const hl = new THREE.PointLight(0xff7040, 3, 160, 1.2);
  hl.position.set(10, 8, 0);
  g.add(hl);

  // Reaktorkern an der Rückwand des Hangars
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(-25, 0, 0);
  const coreMat = new THREE.MeshStandardMaterial({ color: 0x331100, emissive: 0xff8a20, emissiveIntensity: 2.5 });
  const reactorCore = new THREE.Mesh(new THREE.IcosahedronGeometry(7, 1), coreMat);
  reactorGroup.add(reactorCore);
  const cage = new THREE.Mesh(
    new THREE.TorusGeometry(10, 0.9, 8, 24),
    new THREE.MeshStandardMaterial({ color: 0x555055, metalness: 0.9, roughness: 0.3 })
  );
  cage.rotation.y = Math.PI / 2;
  reactorGroup.add(cage);
  const cage2 = cage.clone();
  cage2.rotation.x = Math.PI / 2;
  reactorGroup.add(cage2);
  // Säulen zum Boden/Decke
  for (const y of [-14, 14]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(2, 2, 12, 8), darkMat);
    p.position.y = y;
    reactorGroup.add(p);
  }
  const rGlow = glowSprite(0xff7a20, 40);
  reactorGroup.add(rGlow);
  g.add(reactorGroup);

  // Turmpositionen (lokal) und Normale (Richtung, in die der Turm „steht“)
  const turretMounts = [
    { pos: [0, 32, -60], up: [0, 1, 0] },
    { pos: [0, 32, 60], up: [0, 1, 0] },
    { pos: [0, 20, -170], up: [0, 1, 0] },
    { pos: [0, 22, 130], up: [0, 1, 0] },
    { pos: [0, -32, 0], up: [0, -1, 0] },
    { pos: [0, -20, -130], up: [0, -1, 0] },
    { pos: [0, -22, 170], up: [0, -1, 0] },
    { pos: [-50, 0, 40], up: [-1, 0, 0] },
    { pos: [-26, 0, -128], up: [-1, 0, 0] },
    { pos: [26, 0, -128], up: [1, 0, 0] },
    { pos: [30, 0, 135], up: [1, 0, 0] },
    { pos: [-55, 10, -272], up: [0, 1, 0] },
    { pos: [55, 10, -272], up: [0, 1, 0] },
  ];

  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(...cavity[0]), max: new THREE.Vector3(...cavity[1]) };
  g.userData.reactor = { group: reactorGroup, core: reactorCore, mat: coreMat, glow: rGlow, radius: 9 };
  g.userData.turretMounts = turretMounts;
  g.userData.launch = { pos: new THREE.Vector3(10, 0, 0), dir: new THREE.Vector3(1, 0, 0) };
  g.userData.radius = 310;
  return g;
}

// ---------- Geschützturm ----------
export function buildTurret() {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0x4a3c40, metalness: 0.8, roughness: 0.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(4, 5, 3, 10), mat);
  base.position.y = 1.5;
  g.add(base);
  const head = new THREE.Group();
  head.position.y = 4.5;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(3.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat);
  head.add(dome);
  const barrels = new THREE.Group();
  barrels.position.y = 1.2;
  const bMat = new THREE.MeshStandardMaterial({ color: 0x222022, metalness: 0.9, roughness: 0.3 });
  for (const x of [-1.1, 1.1]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 7, 6), bMat);
    b.rotation.x = Math.PI / 2;
    b.position.set(x, 0, -3.5);
    barrels.add(b);
  }
  const light = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff2010, emissiveIntensity: 2 })
  );
  light.position.set(0, 0.8, -1.5);
  head.add(light);
  head.add(barrels);
  g.add(head);
  g.userData.head = head;
  g.userData.barrels = barrels;
  return g;
}

// ---------- Rakete ----------
export function buildMissile() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 1.6, 6),
    new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.5, roughness: 0.4 })
  );
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.5, 6),
    new THREE.MeshStandardMaterial({ color: 0xff5a1a, emissive: 0x401000 })
  );
  tip.rotation.x = -Math.PI / 2;
  tip.position.z = -1.05;
  g.add(tip);
  const flame = glowSprite(0xffaa44, 2.4);
  flame.position.z = 1.1;
  g.add(flame);
  return g;
}
