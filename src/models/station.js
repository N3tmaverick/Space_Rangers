// Raumstation „Kronos-IX“ (Vorlage templates/Space_Station.jpg): gestapelte Habitat-Station.
// Sechs übereinanderliegende, klar getrennte Habitatringe als gerundete Röhren (Superellipsen-Querschnitt)
// mit Fensterbändern (beleuchtete Fenster, Gewächshausstreifen), je Ring acht Manschetten-Module,
// acht Fachwerk-Speichen und ein innerer Ring; Stützpfeiler in den Lücken zwischen den Ringen.
// Breite zentrale Turmsäule mit Naben je Ebene, oben Kuppel mit Antennen, unten Fusionsreaktor.
// Am 3. und 5. Ring Andockkapseln mit angedockten kleinen Schiffen. Keine Solarpaneele.
// Lokale Achsen: Achse (Spine) entlang +Y, 1 Einheit = 1 m.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeCanvas, rng, planarUV } from '../models.js';

// ---------- Maße ----------
const RM = 254; // Mittenradius der Ringröhre
const TA = 26, TB = 24, TN = 2.4; // Röhre: halbe Breite (radial), halbe Höhe, Superellipsen-Exponent
const RI = RM - TA, RO = RM + TA; // 228 / 280
const SP = 90; // Ringabstand → echte Lücke von 42 m zwischen den Röhren (auch in der Schrägansicht offen)
const LEVELS = [2.5, 1.5, 0.5, -0.5, -1.5, -2.5].map((k) => k * SP); // Ringebenen (y) von oben nach unten
const DOCK_LEVELS = [2, 4]; // 3. und 5. Ring von oben
// Andockringe drehen sich nicht (Andocken an rotierenden Habitaten ist unpraktisch): so bleiben die
// achsparallelen Kollisionsquader von Gitterarmen, Kapseln und Schiffen deckungsgleich mit dem sichtbaren Teil.
// Die übrigen vier Ringe rotieren unverändert gegenläufig (userData.rotors behält seine sechs Einträge,
// an den Andockebenen stehen unsichtbare Platzhalter). false → alle Ringe rotieren wieder.
const DOCK_STATIC = true;
// Eingebrannter Schatten der Nachbarringe: Oberseite (außer oberster Ring) und Unterseite (außer unterstem Ring)
// liegen im Schatten des darüber/darunter liegenden Rings → die Lücken wirken auch in steiler Schrägansicht dunkel.
const GAP_TOP = 0.2, GAP_BOT = 0.4;
const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
// Helligkeit je Normalen-y für die Ebene li (Röhre, Manschetten)
function gapShade(li) {
  const top = li === 0 ? 1 : GAP_TOP, bot = li === LEVELS.length - 1 ? 1 : GAP_BOT;
  return (ny) => 1 - (1 - top) * smooth(0.3, 0.92, ny) - (1 - bot) * smooth(0.3, 0.92, -ny);
}
const HUB_R = 78, HUB_H = 35; // Turmnabe je Ebene (Radius, halbe Höhe)
const IR0 = 128, IR1 = 176; // innerer Ring (Innen-/Außenradius)
const PROF_N = 40; // Punkte des Röhrenquerschnitts
const TH0 = -0.75 * Math.PI; // Startwinkel des Querschnitts (Naht an der unteren Innenkante)
const CARD_SPAN = (9.5 * Math.PI) / 180, DIAG_SPAN = (7 * Math.PI) / 180; // halbe Winkelbreite der Manschetten

// ---------- Querschnitt ----------
// Superellipse um (RM, 0): θ = 0 außen, π/2 oben, π innen, −π/2 unten (gegen den Uhrzeigersinn).
function sePt(a, b, th, n = TN) {
  const c = Math.cos(th), s = Math.sin(th);
  return [RM + a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)];
}
function seProfile(a, b, n = TN) {
  const pts = [];
  for (let i = 0; i <= PROF_N; i++) pts.push(sePt(a, b, TH0 + (i / PROF_N) * Math.PI * 2, n));
  return pts;
}
// Ringprofil mit Bogenlängen-Tabelle: vAt(θ) liefert die Texturkoordinate v eines Querschnittswinkels
function ringProfile() {
  const pts = seProfile(TA, TB);
  const s = [0];
  for (let j = 1; j < pts.length; j++) s.push(s[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
  const P = s[s.length - 1];
  const vAt = (th) => {
    let t = ((th - TH0) / (Math.PI * 2)) % 1;
    if (t < 0) t += 1;
    const f = t * PROF_N, i = Math.min(PROF_N - 1, Math.floor(f));
    return (s[i] + (s[i + 1] - s[i]) * (f - i)) / P;
  };
  return { pts, P, vAt };
}

// ---------- Rotationskörper ----------
// prof: [[r, y], …] gegen den Uhrzeigersinn in der (r, y)-Ebene → Normalen zeigen nach außen.
// u = Winkel (uRep Wiederholungen je Umlauf), v = Bogenlänge / Profillänge.
function lathe(prof, seg, uRep = 1) {
  const n = prof.length;
  const s = [0];
  for (let j = 1; j < n; j++) s.push(s[j - 1] + Math.hypot(prof[j][0] - prof[j - 1][0], prof[j][1] - prof[j - 1][1]));
  const P = s[n - 1] || 1;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const phi = (i / seg) * Math.PI * 2;
    const sn = Math.sin(phi), cs = Math.cos(phi);
    for (let j = 0; j < n; j++) {
      pos.push(prof[j][0] * sn, prof[j][1], prof[j][0] * cs);
      uv.push((i / seg) * uRep, s[j] / P);
    }
  }
  for (let i = 0; i < seg; i++) {
    for (let j = 0; j < n - 1; j++) {
      const a = i * n + j, b = a + n, c = a + n + 1, d = a + 1;
      idx.push(a, b, d, c, d, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}
// Jeden Profilpunkt doppeln → harte Kanten zwischen den Profilabschnitten (Hard-Surface-Look)
function hard(prof) {
  const out = [];
  for (const p of prof) out.push(p, p);
  return out;
}

// Manschette: Abschnitt der Röhre mit aufgedicktem Querschnitt und angefasten Enden (Winkel a0..a1).
// da/db: Aufdickung radial/vertikal, ein: Aufdickung an den Stirnseiten, ch: Fasenwinkel.
function collarGeo(a0, a1, da, db, ein, ch) {
  const st = [[a0, ein], [a0 + ch, 1], [a1 - ch, 1], [a1, ein]];
  // Zwischenstationen für eine glatte Krümmung
  const samples = [st[0], st[1]];
  const nMid = Math.max(2, Math.ceil((a1 - a0 - 2 * ch) / 0.034));
  for (let i = 1; i < nMid; i++) samples.push([st[1][0] + ((st[2][0] - st[1][0]) * i) / nMid, 1]);
  samples.push(st[2], st[3]);
  const n = PROF_N + 1;
  const pos = [], idx = [];
  for (const [a, k] of samples) {
    const prof = seProfile(TA + da * k, TB + db * k);
    const sn = Math.sin(a), cs = Math.cos(a);
    for (const p of prof) pos.push(p[0] * sn, p[1], p[0] * cs);
  }
  for (let i = 0; i < samples.length - 1; i++) {
    for (let j = 0; j < n - 1; j++) {
      const a = i * n + j, b = a + n, c = a + n + 1, d = a + 1;
      idx.push(a, b, d, c, d, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // Stirnflächen (Fächer um die Röhrenmitte), Orientierung nach außen
  const caps = [];
  for (const [ai, dir] of [[0, -1], [samples.length - 1, 1]]) {
    const a = samples[ai][0];
    const cx = RM * Math.sin(a), cz = RM * Math.cos(a);
    const tx = Math.cos(a) * dir, tz = -Math.sin(a) * dir; // Tangente in Richtung außen
    for (let j = 0; j < n - 1; j++) {
      const p = (ai * n + j) * 3, q = (ai * n + j + 1) * 3;
      const A = [cx, 0, cz], B = [pos[p], pos[p + 1], pos[p + 2]], C = [pos[q], pos[q + 1], pos[q + 2]];
      const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2];
      const vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
      const nx = uy * vz - uz * vy, nz = ux * vy - uy * vx;
      if (nx * tx + nz * tz >= 0) caps.push(...A, ...B, ...C);
      else caps.push(...A, ...C, ...B);
    }
  }
  const cg = new THREE.BufferGeometry();
  cg.setAttribute('position', new THREE.Float32BufferAttribute(caps, 3));
  cg.computeVertexNormals();
  return [geo, cg];
}

// ---------- Ringtextur ----------
// Eine Textur deckt 45° ab (u 0..1, zwischen zwei Manschetten), v folgt dem Röhrenquerschnitt.
function drawPlants(c, e, x, y, w, h, r, k) {
  c.fillStyle = '#284a2a';
  c.fillRect(x, y, w, h);
  const cols = ['#3c6a33', '#4f8a3c', '#68a046', '#82b656', '#477a39', '#9ccb68', '#2f5a2c'];
  const n = Math.max(8, Math.floor((w * h) / 9));
  for (let i = 0; i < n; i++) {
    c.fillStyle = cols[Math.floor(r() * cols.length)];
    const rr = 0.7 + r() * 1.8;
    c.beginPath();
    c.ellipse(x + r() * w, y + h * (0.2 + r() * 0.85), rr * k, rr, 0, 0, Math.PI * 2);
    c.fill();
  }
  // Glasreflex oben
  const g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(200,225,240,0.5)');
  g.addColorStop(0.28, 'rgba(200,225,240,0.04)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  e.fillStyle = '#183014';
  e.fillRect(x, y, w, h);
}
function drawGlass(c, e, x, y, w, h, lit, r) {
  if (lit) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#d2eeff');
    g.addColorStop(1, '#5aa8e0');
    c.fillStyle = g;
    c.fillRect(x, y, w, h);
    e.fillStyle = '#4a9ae0';
    e.fillRect(x, y, w, h);
    return;
  }
  const g = c.createLinearGradient(x, y, x + w * 0.25, y + h);
  g.addColorStop(0, '#c4d4e0');
  g.addColorStop(0.35, '#8399ad');
  g.addColorStop(1, '#5d7186');
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  // Innenleben: angedeutete Räume (Möbel, Personen) mit schwachem Licht
  for (let i = 0; i < w / 16; i++) {
    if (r() < 0.4) continue;
    const xx = x + r() * (w - 10), hh = h * (0.2 + r() * 0.4), ww = 6 + r() * 16;
    c.fillStyle = r() < 0.5 ? 'rgba(220,232,242,0.25)' : 'rgba(52,66,84,0.3)';
    c.fillRect(xx, y + h - hh - 1, ww, hh);
    e.fillStyle = 'rgba(40,64,92,0.6)';
    e.fillRect(xx, y + h - hh - 1, ww, hh);
  }
  // schräger Glanzstreifen
  c.fillStyle = 'rgba(235,244,250,0.25)';
  c.beginPath();
  c.moveTo(x + w * 0.1, y); c.lineTo(x + w * 0.22, y); c.lineTo(x + w * 0.12, y + h); c.lineTo(x, y + h);
  c.fill();
}
function ringTextures(seed, greenOuter, greenTop, litOuter) {
  const W = 2048, H = 768;
  const { P, vAt } = ringProfile();
  const r = rng(seed);
  const cv = () => {
    const el = document.createElement('canvas');
    el.width = W;
    el.height = H;
    return el;
  };
  const C = cv(), E = cv(), B = cv();
  const c = C.getContext('2d'), e = E.getContext('2d'), b = B.getContext('2d');
  const X = (u) => u * W;
  const Y = (th) => H * (1 - vAt(th)); // Querschnittswinkel → Pixelzeile
  const K = (W / ((RO * Math.PI) / 4)) / (H / P); // Pixel-Seitenverhältnis (u gegen v) außen
  // Rechteck zwischen zwei Querschnittswinkeln (th0 < th1, ohne Naht)
  const band = (ctx, u0, u1, th0, th1, col) => {
    ctx.fillStyle = col;
    const ya = Y(th1), yb = Y(th0);
    ctx.fillRect(X(u0), Math.min(ya, yb), X(u1) - X(u0), Math.abs(yb - ya));
  };
  c.fillStyle = '#a4abb4';
  c.fillRect(0, 0, W, H);
  e.fillStyle = '#000';
  e.fillRect(0, 0, W, H);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, W, H);
  // Platten mit leichter Tönung
  for (let i = 0; i < 520; i++) {
    const x = Math.floor(r() * 64) * 32, y = Math.floor(r() * 48) * 16;
    const w = 32 * (1 + Math.floor(r() * 4)), h = 16 * (1 + Math.floor(r() * 3));
    const v = 156 + Math.floor(r() * 18);
    c.fillStyle = `rgb(${v},${v + 5},${v + 11})`;
    c.fillRect(x, y, w, h);
    const bv = 118 + Math.floor(r() * 20);
    b.fillStyle = `rgb(${bv},${bv},${bv})`;
    b.fillRect(x, y, w, h);
  }
  // Eingebrannte Verschattung: Innenseite (zur Nabe) dunkel, Unterseite leicht dunkler
  band(c, 0, 1, 0.75 * Math.PI, 1.249 * Math.PI, 'rgba(28,38,54,0.5)');
  // Innere Oberkante zunehmend dunkler (Schatten zur Lücke hin → Ringe wirken in der Schrägansicht getrennt)
  for (let t = 0; t < 6; t++) band(c, 0, 1, Math.PI / 2 + 0.5 + t * 0.045, 0.75 * Math.PI, 'rgba(22,30,44,0.07)');
  band(c, 0, 1, -0.75 * Math.PI, -0.25 * Math.PI, 'rgba(28,38,54,0.28)');
  band(c, 0, 1, -0.25 * Math.PI, -0.56, 'rgba(28,38,54,0.12)');
  // Untere Außenkante zunehmend dunkler (Eigenschatten wie in der Vorlage → klare Trennung zur Lücke darunter)
  for (let t = 0; t < 6; t++) band(c, 0, 1, -1.12, -0.42 - t * 0.09, 'rgba(22,30,44,0.07)');
  // Abgerundete Kanten der Röhre etwas abdunkeln (Rundungseindruck auch bei Licht von oben)
  for (const tc of [Math.PI / 4, 0.75 * Math.PI, -Math.PI / 4]) band(c, 0, 1, tc - 0.2, tc + 0.2, 'rgba(28,38,54,0.16)');
  // Längsfugen (dunkle Linie + Lichtkante) an den Flächengrenzen der Röhre
  const lline = (th, wpx = 5) => {
    const y = Y(th);
    c.fillStyle = 'rgba(26,31,40,0.95)';
    c.fillRect(0, y - wpx / 2, W, wpx);
    c.fillStyle = 'rgba(236,240,245,0.7)';
    c.fillRect(0, y + wpx / 2, W, 1.5);
    b.fillStyle = '#383838';
    b.fillRect(0, y - wpx / 2, W, wpx);
  };
  for (const th of [-0.56, 0.56, Math.PI / 2 - 0.5, Math.PI / 2 + 0.5, -Math.PI / 2 - 0.46, -Math.PI / 2 + 0.46, 0.92 * Math.PI, 1.08 * Math.PI]) lline(th);
  // Querfugen (doppelt) an den Feldgrenzen und in der Feldmitte
  const vjoint = (u, dbl = true) => {
    for (const d of dbl ? [-4, 4] : [0]) {
      c.fillStyle = 'rgba(26,31,40,0.95)';
      c.fillRect(X(u) + d - 2, 0, 4, H);
      c.fillStyle = 'rgba(236,240,245,0.55)';
      c.fillRect(X(u) + d + 1.5, 0, 1.5, H);
      b.fillStyle = '#383838';
      b.fillRect(X(u) + d - 1.5, 0, 3, H);
    }
  };
  for (const u of [0.228, 0.772]) vjoint(u);
  vjoint(0.5, false);
  // Fensterfeld: heller Rahmen, dunkle Kontur, mehrere Scheiben mit Sprossen
  const panel = (u0, u1, th0, th1, nWin, greenP, litP, frame = 6) => {
    const x0 = X(u0), x1 = X(u1), y0 = Y(th1), y1 = Y(th0);
    c.fillStyle = '#181d24';
    c.fillRect(x0 - frame - 5, y0 - frame - 5, x1 - x0 + 2 * frame + 10, y1 - y0 + 2 * frame + 10);
    c.fillStyle = '#d5dade';
    c.fillRect(x0 - frame, y0 - frame, x1 - x0 + 2 * frame, y1 - y0 + 2 * frame);
    c.fillStyle = '#1e242c';
    c.fillRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6);
    b.fillStyle = '#d0d0d0';
    b.fillRect(x0 - frame, y0 - frame, x1 - x0 + 2 * frame, y1 - y0 + 2 * frame);
    b.fillStyle = '#303030';
    b.fillRect(x0, y0, x1 - x0, y1 - y0);
    const gap = 8;
    const ww = (x1 - x0 - gap * (nWin - 1)) / nWin;
    const greenRow = greenP >= 1 || r() < greenP;
    for (let i = 0; i < nWin; i++) {
      const x = x0 + i * (ww + gap);
      const t = r();
      if (greenRow && t > (greenP >= 1 ? 2 - greenP : 0.3)) drawPlants(c, e, x, y0, ww, y1 - y0, r, K);
      else drawGlass(c, e, x, y0, ww, y1 - y0, t > 1 - litP, r);
      // Sprossen
      c.fillStyle = '#9aa3ad';
      for (let m = 1; m < 3; m++) c.fillRect(x + (ww * m) / 3 - 1, y0, 2, y1 - y0);
      e.fillStyle = '#000';
      for (let m = 1; m < 3; m++) e.fillRect(x + (ww * m) / 3 - 1, y0, 2, y1 - y0);
      if (i < nWin - 1) {
        c.fillStyle = '#c9ced3';
        c.fillRect(x + ww, y0, gap, y1 - y0);
        c.fillStyle = '#2c333c';
        c.fillRect(x + ww, y0, 2, y1 - y0);
        c.fillRect(x + ww + gap - 2, y0, 2, y1 - y0);
      }
    }
  };
  // Vertiefter Kanal auf der Oberseite (Gewächshausband) und der Unterseite
  for (const [t0, t1] of [[Math.PI / 2 - 0.4, Math.PI / 2 + 0.4], [-Math.PI / 2 - 0.36, -Math.PI / 2 + 0.36]]) {
    band(c, 0, 1, t0, t1, '#8a939d');
    band(b, 0, 1, t0, t1, '#5a5a5a');
  }
  // Außenseite (Fensterband der Front-/Profilansicht)
  panel(0.255, 0.745, -0.36, 0.36, 5 + Math.floor(r() * 2), greenOuter, litOuter);
  // Oberseite: Gewächshausstreifen (Draufsicht), Unterseite: Fensterreihe
  panel(0.245, 0.755, Math.PI / 2 - 0.24, Math.PI / 2 + 0.24, 7, 1 + greenTop, 0.05, 4);
  panel(0.25, 0.75, -Math.PI / 2 - 0.26, -Math.PI / 2 + 0.26, 6, 0, 0.12, 4);
  // Innenseite: kleine Fensterreihe
  for (let u = 0.26; u < 0.74; u += 0.03) {
    const y0 = Y(Math.PI + 0.1), y1 = Y(Math.PI - 0.1);
    c.fillStyle = '#2c333c';
    c.fillRect(X(u) - 2, y0 - 2, 26, y1 - y0 + 4);
    drawGlass(c, e, X(u), y0, 22, y1 - y0, r() < 0.35, r);
  }
  const mk = (el, srgb) => {
    const t = new THREE.CanvasTexture(el);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  return { map: mk(C, true), emissive: mk(E, true), bump: mk(B, false) };
}

// Plattentextur für Manschetten, Speichen, Turm (Fugen, Klappen, keine Fenster)
function plateTextures() {
  const r = rng(77);
  const map = makeCanvas(512, 512, (c, W, H) => {
    c.fillStyle = '#aeb5bd';
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 170; i++) {
      const x = Math.floor(r() * 16) * 32, y = Math.floor(r() * 16) * 32;
      const v = 170 + Math.floor(r() * 16);
      c.fillStyle = `rgb(${v},${v + 4},${v + 9})`;
      c.fillRect(x, y, 32 * (1 + Math.floor(r() * 3)), 32 * (1 + Math.floor(r() * 2)));
    }
    c.strokeStyle = 'rgba(30,36,46,0.92)';
    c.lineWidth = 3.5;
    for (let k = 0; k <= W; k += 128) {
      c.beginPath(); c.moveTo(k, 0); c.lineTo(k, H); c.moveTo(0, k); c.lineTo(W, k); c.stroke();
    }
    c.strokeStyle = 'rgba(40,46,58,0.55)';
    c.lineWidth = 1.5;
    for (let k = 64; k <= W; k += 128) {
      c.beginPath(); c.moveTo(k, 0); c.lineTo(k, H); c.stroke();
    }
    for (let i = 0; i < 30; i++) {
      c.fillStyle = 'rgba(120,128,140,0.85)';
      c.fillRect(Math.floor(r() * 30) * 16 + 4, Math.floor(r() * 30) * 16 + 4, 10 + Math.floor(r() * 20), 6 + Math.floor(r() * 8));
    }
  });
  const bump = makeCanvas(512, 512, (c, W, H) => {
    c.fillStyle = '#808080';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = '#303030';
    c.lineWidth = 2.5;
    for (let k = 0; k <= W; k += 128) {
      c.beginPath(); c.moveTo(k, 0); c.lineTo(k, H); c.moveTo(0, k); c.lineTo(W, k); c.stroke();
    }
  }, false);
  return { map, bump };
}
// Leuchtender Reaktorkern: helle Fenster zwischen dunklen Rippen
function reactorTexture() {
  return makeCanvas(256, 64, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#2f78c0');
    g.addColorStop(0.25, '#8fd2ff');
    g.addColorStop(0.5, '#e8f8ff');
    g.addColorStop(0.75, '#8fd2ff');
    g.addColorStop(1, '#2f78c0');
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(20,60,110,0.45)';
    for (let y = 8; y < H; y += 14) c.fillRect(0, y, W, 2);
  });
}

// ---------- Geometrie-Sammler ----------
// Teile je Material sammeln und am Ende zu je einem Mesh zusammenführen (Position, Normale, Farbe).
// shade = [oben, Seite, unten] oder Funktion (Normale.y → Helligkeit): eingebrannte Verschattung des
// Stationsinneren, damit die Lücken zwischen den Ringen dunkel wirken wie in der Vorlage; ohne shade weiß.
function collector() {
  const list = [];
  const add = (geo, m, shade) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (m) g.applyMatrix4(m);
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    const nrm = g.attributes.normal, col = new Float32Array(nrm.count * 3);
    for (let i = 0; i < nrm.count; i++) {
      let f = 1;
      const ny = nrm.getY(i);
      if (typeof shade === 'function') f = shade(ny);
      else if (shade) f = shade[1] + (shade[0] - shade[1]) * Math.max(0, ny) + (shade[2] - shade[1]) * Math.max(0, -ny);
      col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = f;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    list.push(g);
    return g;
  };
  return { list, add };
}
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
// Matrix: Drehung um Y (Winkel a), dann Verschiebung; lokale +Z-Achse zeigt radial nach außen
function radialMatrix(a, y) {
  _e.set(0, a, 0);
  _q.setFromEuler(_e);
  return new THREE.Matrix4().compose(new THREE.Vector3(0, y, 0), _q, new THREE.Vector3(1, 1, 1));
}
// Quader in lokalen Radialkoordinaten (x tangential, y Höhe, z radial), um Y gedreht
function rbox(col, a, y, cx, cy, cz, sx, sy, sz, shade) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  g.translate(cx, cy, cz);
  col.add(g, radialMatrix(a, y), shade);
}
// Vierkantstab zwischen zwei Punkten in Radialkoordinaten ([x, y, z]), Kantenlänge t (Fachwerk)
const _p0 = new THREE.Vector3(), _p1 = new THREE.Vector3(), _ax = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
function rbeam(col, a, y, p0, p1, t, shade) {
  _p0.set(...p0);
  _p1.set(...p1);
  _ax.subVectors(_p1, _p0);
  const len = _ax.length();
  const g = new THREE.BoxGeometry(t, len, t);
  const q = new THREE.Quaternion().setFromUnitVectors(_up, _ax.normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(_p0.add(_p1).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  col.add(g, radialMatrix(a, y), shade);
}
// Zylinder entlang lokal X (tangential) in Radialkoordinaten
function rcylX(col, a, y, cx, cy, cz, rad, len, seg = 16) {
  const g = new THREE.CylinderGeometry(rad, rad, len, seg);
  g.rotateZ(Math.PI / 2);
  g.translate(cx, cy, cz);
  col.add(g, radialMatrix(a, y));
}

// Andockausleger vor einer Hauptmanschette (wie in der 3/4-Ansicht der Vorlage): Kopplungsflansch am Ring,
// Gitterarm (Fachwerk aus vier Gurten mit Diagonalen) radial nach außen, an dessen Ende eine tangential
// liegende Andockkapsel. Unter dem Arm hängt ein kleines Schiff (addShip).
const ARM_Y = 14; // Höhe der Armmitte über der Ringebene
const ARM_Z0 = 287, ARM_Z1 = 338; // Arm vom Flansch bis zur Kapsel
const POD_Z = 347, POD_Y = 4; // Kapselmitte (fast mittig vor der Manschette wie in der Frontansicht der Vorlage)
function addPod(hull, dark, mid, glow, line, a, y) {
  // Dunkle, vertiefte Andockfläche auf der Manschette: Hintergrund, vor dem sich die Kapsel in der
  // Frontansicht klar abhebt (Vorlage: Kapsel mit dunkler Kontur vor der Mittelmanschette)
  rbox(dark, a, y, 0, POD_Y, RO + 5.1, 58, 30, 2);
  rbox(mid, a, y, 0, POD_Y, RO + 5.3, 50, 24, 2);
  rbox(dark, a, y, 0, POD_Y, RO + 5.6, 44, 20, 2);
  rbox(hull, a, y, 0, 4, 288, 22, 30, 6); // Kopplungsflansch auf der Manschette
  rbox(dark, a, y, 0, 4, 288, 24, 32, 4.5);
  rbox(dark, a, y, 0, ARM_Y, 291, 14, 12, 6); // Armwurzel
  // Fachwerk: vier Gurte (Querschnitt 9 × 8), Querrahmen und Diagonalen je Feld
  const hx = 4.5, hy = 4, nb = 6, dz = (ARM_Z1 - ARM_Z0) / nb;
  for (const sx of [-hx, hx]) {
    for (const sy of [-hy, hy]) rbox(mid, a, y, sx, ARM_Y + sy, (ARM_Z0 + ARM_Z1) / 2, 1.8, 1.8, ARM_Z1 - ARM_Z0);
  }
  for (let i = 0; i <= nb; i++) {
    const z = ARM_Z0 + i * dz;
    rbox(hull, a, y, 0, ARM_Y, z, 2 * hx + 1.8, 2 * hy + 1.8, 1.4); // Querrahmen (als Scheibe mit dunklem Fenster)
    rbox(dark, a, y, 0, ARM_Y, z, 2 * hx - 1.6, 2 * hy - 1.6, 1.6);
    if (i === nb) break;
    const z1 = z + dz, s = i % 2 ? 1 : -1;
    for (const sx of [-hx, hx]) rbeam(dark, a, y, [sx, ARM_Y - hy * s, z], [sx, ARM_Y + hy * s, z1], 1.2); // Seiten
    rbeam(dark, a, y, [-hx * s, ARM_Y + hy, z], [hx * s, ARM_Y + hy, z1], 1.2); // oben
    rbeam(dark, a, y, [hx * s, ARM_Y - hy, z], [-hx * s, ARM_Y - hy, z1], 1.2); // unten
  }
  // Kapsel (tangential) mit dunklen Ringfugen, Endstutzen mit Positionslichtern und Mittelmodul
  const pod = new THREE.CapsuleGeometry(9.5, 48, 4, 14);
  pod.rotateZ(Math.PI / 2);
  pod.translate(0, POD_Y, POD_Z);
  hull.add(pod, radialMatrix(a, y), [1.18, 1.12, 0.9]); // etwas heller als die Manschette dahinter
  // Kontur (Rückseiten-Hülle, Comic-/Blaupausenstil): nur der Rand um die Silhouette bleibt sichtbar
  const rim = new THREE.CapsuleGeometry(11.2, 48, 3, 12);
  rim.rotateZ(Math.PI / 2);
  rim.translate(0, POD_Y, POD_Z);
  line.add(rim, radialMatrix(a, y));
  rbox(line, a, y, 0, POD_Y, POD_Z - 1, 25.5, 31.5, 16.5);
  for (const x of [-11, 11]) rcylX(dark, a, y, x, POD_Y, POD_Z, 10.1, 1.6, 14); // zusätzliche Ringfugen
  for (const x of [-21, 21]) rcylX(dark, a, y, x, POD_Y, POD_Z, 10.1, 2.4, 14);
  for (const x of [-33.5, 33.5]) rcylX(dark, a, y, x, POD_Y, POD_Z, 4.6, 3, 10);
  for (const x of [-35.5, 35.5]) rcylX(glow, a, y, x, POD_Y, POD_Z, 3.2, 1.4, 10);
  rbox(hull, a, y, 0, POD_Y, POD_Z - 1, 22, 28, 14); // Mittelmodul (nimmt den Arm auf)
  rbox(dark, a, y, 0, POD_Y, POD_Z + 6.2, 15, 12, 0.6);
  rbox(glow, a, y, 0, POD_Y, POD_Z + 6.5, 10, 6, 0.6);
}

// Kleines angedocktes Schiff (Pfeilform) unter dem Gitterarm, Heck am Ring, Bug radial nach außen
const SHIP_Y = -5, SHIP_Z = 290; // Höhe der Schiffsachse, Heck
function addShip(hull, dark, glow, a, y) {
  const z0 = SHIP_Z, yy = y + SHIP_Y;
  // Rumpf als Rotationskörper entlang lokal +Y, dann auf +Z gekippt
  const body = lathe([[0, 0], [5.5, 0], [7.8, 5], [9.4, 14], [9, 27], [6.2, 38], [2.4, 46], [0, 49]].map(([r, z]) => [r, z0 + z]), 14);
  body.rotateX(Math.PI / 2);
  hull.add(body, radialMatrix(a, yy));
  // Gepfeiltes Leitwerk unten (oben nur kurz, damit es unter dem Arm bleibt)
  for (const [sg, hgt] of [[1, 6], [-1, 14]]) {
    const sh = new THREE.Shape();
    const p = [[z0 + 1, 5.5], [z0 + 22, 5.5], [z0 + 7, 5.5 + hgt], [z0 + 1, 5.5 + hgt]];
    sh.moveTo(p[0][0], p[0][1] * sg);
    for (let i = 1; i < p.length; i++) sh.lineTo(p[i][0], p[i][1] * sg);
    const fin = new THREE.ExtrudeGeometry(sh, { depth: 2, bevelEnabled: false });
    fin.translate(0, 0, -1);
    fin.rotateY(-Math.PI / 2);
    hull.add(fin, radialMatrix(a, yy));
  }
  // Gepfeilte Stummelflügel mit dunklen Endkanten (Draufsicht/Schrägansicht)
  rbox(hull, a, yy, 0, 0, z0 + 12, 36, 1.8, 13);
  for (const sx of [-18, 18]) rbox(dark, a, yy, sx, 0, z0 + 12, 1.6, 2.4, 13);
  // Cockpit-/Fensterstreifen seitlich und oben
  rbox(dark, a, yy, 0, 1, z0 + 28, 18.4, 3.2, 13);
  rbox(dark, a, yy, 0, 0, z0 + 27, 4, 18.4, 9);
  rbox(glow, a, yy, 0, 4, z0 + 34, 4.6, 2.4, 7);
}

// ---------- Station ----------
export function buildStation() {
  const g = new THREE.Group();
  g.name = 'station';
  const { pts: ringPts } = ringProfile();

  // Materialien (geteilt)
  const texA = ringTextures(31, 0, 0.85, 0.14);
  const texB = ringTextures(57, 1.7, 0.85, 0.08);
  const ringMat = (t) => new THREE.MeshStandardMaterial({
    color: 0xffffff, map: t.map, emissive: 0xffffff, emissiveMap: t.emissive, emissiveIntensity: 1,
    bumpMap: t.bump, bumpScale: 1.4, metalness: 0.22, roughness: 0.58, vertexColors: true,
  });
  const ringMats = [ringMat(texA), ringMat(texB)];
  const plates = plateTextures();
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0xdde1e5, map: plates.map, bumpMap: plates.bump, bumpScale: 1.2, metalness: 0.22, roughness: 0.6, vertexColors: true,
  });
  // Fugen/Konturen bewusst sehr dunkel (Blaupausen-/Comicstil der Vorlage)
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1f252e, metalness: 0.35, roughness: 0.6, vertexColors: true });
  const midMat = new THREE.MeshStandardMaterial({ color: 0x75808c, metalness: 0.3, roughness: 0.62, vertexColors: true });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x66c0f4 });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0x0b0f15, side: THREE.BackSide }); // Konturhülle
  const coreMat = new THREE.MeshBasicMaterial({ map: reactorTexture() });
  const lights = [];

  const finish = (parent, col, mat, uvUnit = 0) => {
    if (!col.list.length) return null;
    const geo = mergeGeometries(col.list, false);
    if (uvUnit) planarUV(geo, uvUnit);
    const mesh = new THREE.Mesh(geo, mat);
    parent.add(mesh);
    return mesh;
  };

  // Röhren-Geometrie (für alle Ringe gleich, nur verschoben)
  const ringGeo = lathe(ringPts, 144, 8);
  // Je Ebene eine Kopie mit eingebrannter Lückenverschattung (Vertexfarben; oben/Mitte/unten verschieden)
  const ringGeos = new Map();
  const ringGeoFor = (li) => {
    const key = li === 0 ? 'o' : li === LEVELS.length - 1 ? 'u' : 'm';
    if (!ringGeos.has(key)) {
      const geo = ringGeo.clone(), nrm = geo.attributes.normal, sh = gapShade(li);
      const c = new Float32Array(nrm.count * 3);
      for (let i = 0; i < nrm.count; i++) c[i * 3] = c[i * 3 + 1] = c[i * 3 + 2] = sh(nrm.getY(i));
      geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
      ringGeos.set(key, geo);
    }
    return ringGeos.get(key);
  };
  const innerProf = hard([[IR0, 2.5], [IR0, -2.5], [IR0 + 3, -4], [IR1 - 3, -4], [IR1, -2.5], [IR1, 2.5], [IR1 - 3, 4], [IR0 + 3, 4], [IR0, 2.5]]);
  // Manschetten (für alle Ringe gleich)
  const cardCollar = collarGeo(-CARD_SPAN, CARD_SPAN, 5.5, 4.5, 0.3, 0.03);
  const diagCollar = collarGeo(-DIAG_SPAN, DIAG_SPAN, 4.5, 3.5, 0.3, 0.028);
  // Oberseite der Manschette (Superellipse) bei radialem Versatz dr
  const collarTop = (dr, da, db) => (TB + db) * (1 - Math.abs(dr / (TA + da)) ** TN) ** (1 / TN);

  // ---------- Rotoren: je Ring eine Gruppe ----------
  const rotors = [];
  LEVELS.forEach((y, li) => {
    const rot = new THREE.Group();
    rot.name = 'ring' + li;
    const hull = collector(), dark = collector(), glow = collector(), mid = collector(), line = collector();
    // Verschattung des Inneren (Speichen, innerer Ring): nur die Oberseite der obersten und die Unterseite
    // der untersten Ebene bleiben hell (Drauf-/Untersicht); dazwischen liegt alles im Schatten der Ringe.
    const IN = [li === 0 ? 1 : 0.2, li === 0 ? 0.75 : 0.3, li === LEVELS.length - 1 ? 1 : 0.26];

    // Habitatröhre
    const OUT = gapShade(li); // Röhre und Manschetten: Ober-/Unterseite im Schatten der Nachbarringe
    const ring = new THREE.Mesh(ringGeoFor(li), ringMats[li === 1 || li === 3 ? 1 : 0]); // 2. und 4. Ring: Gewächshausfenster außen
    ring.position.y = y;
    rot.add(ring);

    // Innerer Ring (flach, auf Speichenebene) mit dunklen Feldern oben und unten
    mid.add(lathe(innerProf, 64), new THREE.Matrix4().makeTranslation(0, y - 4, 0), IN);
    for (let k = 0; k < 16; k++) {
      const a = ((k + 0.5) / 16) * Math.PI * 2;
      rbox(dark, a, y - 4, 0, 0, (IR0 + IR1) / 2, 38, 8.6, 34);
      rbox(hull, a, y - 4, 0, 0, (IR0 + IR1) / 2, 34, 9, 30, IN);
    }

    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const card = k % 2 === 0;
      const M = radialMatrix(a, y);
      // Manschetten-Modul auf der Röhre
      const [cGeo, cCap] = card ? cardCollar : diagCollar;
      hull.add(cGeo.clone(), M, OUT);
      dark.add(cCap.clone(), M); // dunkle Stirnfugen der Manschette
      const da = card ? 5.5 : 4.5, db = card ? 4.5 : 3.5;
      const zo = RO + da; // Außenfläche der Manschette
      // Fachwerk-Speiche: zwei Seitenholme, dunkler Mittelsteg, Querrippen
      const z0 = HUB_R - 3, z1 = RI + 3, zl = z1 - z0, zc = (z0 + z1) / 2;
      rbox(hull, a, y, 0, 0, zc, 22, 9, zl, IN);
      rbox(dark, a, y, 0, 0, zc, 12, 9.8, zl - 16);
      rbox(mid, a, y, 0, 0, zc, 9, 10.2, zl - 18, IN);
      for (let z = z0 + 16; z < z1 - 10; z += 13) rbox(hull, a, y, 0, 0, z, 9, 10.6, 2.2, IN);
      rbox(hull, a, y, 0, 0, z0 + 6, 28, 15, 12, IN); // Fuß an der Nabe
      rbox(hull, a, y, 0, 0, z1 - 6, 28, 15, 12, IN); // Fuß am Ring
      // Obere und untere Deckfelder der Manschette (Draufsicht)
      for (const sg of [1, -1]) {
        const T0 = TB + db; // Scheitel der Manschette
        if (card) {
          rbox(dark, a, y, 0, sg * (T0 - 2), RM - 1, 44, 4.2, 30);
          rbox(hull, a, y, 0, sg * (T0 - 1.3), RM - 1, 38, 4.2, 25, OUT);
          rbox(dark, a, y, 0, sg * (T0 - 0.9), RM - 1, 24, 4.2, 3);
        } else {
          rbox(dark, a, y, 0, sg * (T0 - 2), RM - 1, 22, 4.2, 22);
          rbox(hull, a, y, 0, sg * (T0 - 1.2), RM - 1, 14, 4.2, 14, OUT);
        }
      }
      if (card) {
        // Außenfläche: seitliche Schlitzfenster, je nach Ebene Leuchtfenster, Luke, Kapsel oder Gitter
        for (const sx of [-36, 36]) {
          rbox(dark, a, y, sx, 0, zo - 0.6, 8, 18, 2);
          rbox(hull, a, y, sx, 0, zo - 0.2, 4.5, 13, 2);
        }
        if (li === 0) {
          rbox(dark, a, y, 0, 0, zo - 0.4, 34, 17, 2);
          rbox(glow, a, y, 0, 0, zo, 27, 11, 2);
        } else if (li === 5) {
          rbox(dark, a, y, 0, 0, zo - 0.4, 34, 19, 2);
          for (let gy = -6; gy <= 6; gy += 3) rbox(hull, a, y, 0, gy, zo, 28, 1.2, 2);
        } else if (DOCK_LEVELS.includes(li)) {
          addPod(hull, dark, mid, glow, line, a, y);
          addShip(hull, dark, glow, a, y);
        } else {
          rbox(dark, a, y, 0, 0, zo - 0.4, 36, 24, 2);
          rbox(hull, a, y, 0, 0, zo, 29, 18, 2.4);
          rbox(dark, a, y, 0, 0, zo + 0.4, 20, 10, 2.4);
        }
      } else {
        // Diagonalmanschette: kleines Leuchtfenster außen
        rbox(dark, a, y, 0, 0, zo - 0.4, 17, 14, 2);
        rbox(glow, a, y, 0, 0, zo, 12, 9, 2);
        // Stützpfeiler zur nächsten Röhre (über die Lücke)
        if (li < LEVELS.length - 1) {
          const top = -(collarTop(RI + 8 - RM, da, db)) + 3; // Unterkante Manschette
          const bot = -SP + collarTop(RI + 8 - RM, 0, 0) - 3; // Oberkante nächste Röhre
          const len = top - bot, cy = (top + bot) / 2;
          rbox(hull, a, y, 0, cy, RI + 8, 13, len, 11, [0.6, 0.8, 0.6]);
          for (const sx of [-3.5, 3.5]) rbox(dark, a, y, sx, cy, RI + 8, 1.6, len, 11.6);
          for (let t = 0.25; t < 1; t += 0.25) rbox(mid, a, y, 0, bot + len * t, RI + 8, 22, 2.5, 12);
        }
      }
    }
    finish(rot, hull, hullMat, 90);
    finish(rot, dark, darkMat);
    finish(rot, mid, midMat);
    finish(rot, line, lineMat);
    const gm = finish(rot, glow, glowMat);
    if (gm) lights.push(gm);
    g.add(rot);
    if (DOCK_STATIC && DOCK_LEVELS.includes(li)) {
      // Andockring steht still; Platzhalter hält Index und Drehsinn der übrigen Ringe unverändert
      const fix = new THREE.Object3D();
      fix.name = 'ring' + li + '_fest';
      rotors.push(fix);
    } else rotors.push(rot);
  });

  // ---------- Statischer Kern: Turmachse, Naben, Kuppel, Reaktor ----------
  const core = collector(), coreDark = collector(), coreGlow = collector();
  const y0 = LEVELS[0], yN = LEVELS[LEVELS.length - 1];
  // Transit-Achse mit vier dunklen Schienen
  const spine = new THREE.CylinderGeometry(24, 24, y0 - yN, 32, 1, true);
  spine.translate(0, (y0 + yN) / 2, 0);
  core.add(spine);
  for (let k = 0; k < 4; k++) rbox(coreDark, (k / 4) * Math.PI * 2 + Math.PI / 4, (y0 + yN) / 2, 0, 0, 24, 6, y0 - yN, 3);
  // Nabenprofil (gefast); die oberste Nabe trägt Kuppel und Turm
  const hubProf = (y) => [[0, y - HUB_H], [60, y - HUB_H], [70, y - HUB_H + 3], [76, y - HUB_H + 9], [HUB_R, y - HUB_H + 16],
    [HUB_R, y + HUB_H - 16], [76, y + HUB_H - 9], [70, y + HUB_H - 3], [60, y + HUB_H], [0, y + HUB_H]];
  // Naben unterhalb der Kuppel: Deckflächen und Mantel liegen im Schatten der Ringe (der Mantel ist in den
  // Seitenansichten von der Röhre verdeckt); die Fasen bleiben hell (Turm in Front-/Seitenansicht).
  // Die unterste Nabe bleibt unten hell (Untersicht).
  for (let li = 1; li < LEVELS.length; li++) {
    const last = li === LEVELS.length - 1;
    core.add(lathe(hard(hubProf(LEVELS[li])), 48), null, (ny) => (ny > 0.97 ? 0.3 : ny < -0.97 ? (last ? 1 : 0.4) : Math.abs(ny) < 0.1 ? 0.38 : 0.95));
  }
  core.add(lathe(hard([
    ...hubProf(y0).slice(0, 5), [HUB_R, y0 + 26], [74, y0 + 34], [64, y0 + 40], [60, y0 + 41], [56, y0 + 47],
    [44, y0 + 56], [36, y0 + 59], [30, y0 + 60], [24, y0 + 62], [14, y0 + 64], [12, y0 + 80], [8, y0 + 82], [0, y0 + 82],
  ]), 56));
  // Dunkle Ringfugen und Fensterreihen an den Naben (zwischen den Speichen)
  const groove = (rr, y, t = 0.9) => {
    const tg = new THREE.TorusGeometry(rr, t, 4, 72);
    tg.rotateX(Math.PI / 2);
    tg.translate(0, y, 0);
    coreDark.add(tg);
  };
  LEVELS.forEach((y, li) => {
    groove(HUB_R, y - HUB_H + 16, 1.1);
    if (li > 0) groove(HUB_R, y + HUB_H - 16, 1.1);
    for (let k = 0; k < 8; k++) {
      const a = ((k + 0.5) / 8) * Math.PI * 2;
      for (const sy of li === 0 ? [-24, 16] : [-24, 24]) {
        rbox(coreDark, a, y + sy, 0, 0, sy > 0 ? 69 : 69, 18, 6, 10);
      }
      if (li === 0) {
        rbox(coreDark, a, y + 14, 0, 0, HUB_R, 24, 14, 2);
        rbox(coreGlow, a, y + 14, 0, 0, HUB_R + 0.4, 18, 9, 2);
      }
    }
  });
  // Antennenmast (Mitte) und zwei Seitenantennen
  const mast = new THREE.CylinderGeometry(1.5, 2.6, 50, 8);
  mast.translate(0, y0 + 107, 0);
  core.add(mast);
  const tip = new THREE.SphereGeometry(2.8, 10, 8);
  tip.translate(0, y0 + 133, 0);
  core.add(tip);
  for (const x of [-20, 20]) {
    const ant = new THREE.CylinderGeometry(1.1, 1.7, 44, 6);
    ant.translate(x, y0 + 82, 0);
    core.add(ant);
    const base = new THREE.CylinderGeometry(3.4, 4, 4, 8);
    base.translate(x, y0 + 61, 0);
    core.add(base);
  }
  // Dunkle Luken auf dem Kuppeldach
  for (let k = 0; k < 4; k++) rbox(coreDark, (k / 4) * Math.PI * 2, y0 + 50, 0, 0, 50, 16, 6, 7);
  for (const [rr, dy] of [[64, 40.5], [56, 47], [44, 56], [36, 59], [24, 62], [14, 64]]) groove(rr, y0 + dy);
  // Fusionsreaktor unter dem untersten Ring: Kragen, leuchtender Kern mit Rippen, verjüngter Boden
  core.add(lathe(hard([
    [0, yN - 100], [24, yN - 100], [32, yN - 96], [44, yN - 88], [56, yN - 76], [58, yN - 74], [58, yN - 46], [62, yN - 44],
    [70, yN - 42], [72, yN - 36], [64, yN - HUB_H], [0, yN - HUB_H],
  ]), 56));
  const coreGlowGeo = new THREE.CylinderGeometry(59.5, 59.5, 24, 48, 1, true);
  coreGlowGeo.translate(0, yN - 60, 0);
  const reactorGlow = new THREE.Mesh(coreGlowGeo, coreMat);
  g.add(reactorGlow);
  lights.push(reactorGlow);
  for (let k = 0; k < 12; k++) {
    const a = ((k + 0.5) / 12) * Math.PI * 2;
    rbox(core, a, yN - 60, 0, 0, 60, 11, 30, 6);
    rbox(coreDark, a, yN - 60, 0, 0, 60.4, 13.5, 28, 4.6);
  }
  groove(59, yN - 73, 1.6);
  groove(59, yN - 47, 1.6);
  groove(71, yN - 39, 1.4);
  for (const [rr, dy] of [[56, -76], [44, -88], [32, -96]]) groove(rr, yN + dy);
  const plug = new THREE.CylinderGeometry(14, 14, 2, 24);
  plug.translate(0, yN - 100.5, 0);
  core.add(plug);
  groove(14, yN - 101.5, 1.2);
  groove(6, yN - 101.5, 1);
  for (let k = 0; k < 8; k++) rbox(coreDark, (k / 8) * Math.PI * 2 + Math.PI / 8, yN - 92, 0, 0, 38, 7, 3, 10);
  finish(g, core, hullMat, 90);
  finish(g, coreDark, darkMat);
  const cg = finish(g, coreGlow, glowMat);
  if (cg) lights.push(cg);

  // ---------- Kollisionsquader (lokal, achsparallel) ----------
  // Nur Röhren, Manschetten, Speichen, innere Ringe und Turm; die 28-m-Lücken zwischen den Röhren bleiben frei.
  const colliders = [];
  const col = (a, b) => colliders.push({ min: new THREE.Vector3(...a), max: new THREE.Vector3(...b) });
  // Achsparalleler Quader um einen Ringsektor (Winkel a0..a1, Radien r0..r1, Höhe ya..yb)
  const sector = (a0, a1, r0, r1, ya, yb) => {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (let t = 0; t <= 4; t++) {
      const a = a0 + ((a1 - a0) * t) / 4;
      for (const rr of [r0, r1]) {
        const x = Math.sin(a) * rr, z = Math.cos(a) * rr;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x);
        z0 = Math.min(z0, z); z1 = Math.max(z1, z);
      }
    }
    col([x0, ya, z0], [x1, yb, z1]);
  };
  const TAU = Math.PI * 2;
  for (const y of LEVELS) {
    for (let k = 0; k < 32; k++) sector((k / 32) * TAU, ((k + 1) / 32) * TAU, RI, RO, y - TB, y + TB);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * TAU, s = k % 2 ? DIAG_SPAN : CARD_SPAN, d = k % 2 ? 4.5 : 5.5;
      // Manschette: 3 Winkelabschnitte, diagonal zusätzlich 2 radiale Abschnitte (enge Quader)
      const nr = k % 2 ? 2 : 1;
      for (let t = 0; t < 3; t++) {
        for (let q = 0; q < nr; q++) {
          const r0 = RI - d + ((RO - RI + 2 * d) * q) / nr, r1 = RI - d + ((RO - RI + 2 * d) * (q + 1)) / nr;
          sector(a - s + (2 * s * t) / 3, a - s + (2 * s * (t + 1)) / 3, r0, r1, y - TB - d + 1, y + TB + d - 1);
        }
      }
      // Speiche in drei Abschnitten
      for (let t = 0; t < 3; t++) {
        const r0 = HUB_R + ((RI - HUB_R) * t) / 3, r1 = HUB_R + ((RI - HUB_R) * (t + 1)) / 3;
        const w = 12 / ((r0 + r1) / 2);
        sector(a - w, a + w, r0, r1, y - 6, y + 6);
      }
    }
    for (let k = 0; k < 16; k++) sector((k / 16) * TAU, ((k + 1) / 16) * TAU, IR0, IR1, y - 9, y + 1);
    // Nabe
    col([-72, y - HUB_H, -32], [72, y + HUB_H, 32]);
    col([-32, y - HUB_H, -72], [32, y + HUB_H, 72]);
    col([-56, y - HUB_H, -56], [56, y + HUB_H, 56]);
  }
  // Andockausleger (Kopplungsflansch, Gitterarm, Kapsel, angedocktes Schiff) an den Hauptmanschetten der
  // Andockringe. Lokale Radialkoordinaten (x tangential, y Höhe, z radial) → achsparalleler Quader; die
  // Manschetten liegen bei Vielfachen von 90°, daher sind die Quader exakt. Die Andockringe stehen still
  // (DOCK_STATIC), die Quader passen also dauerhaft zum sichtbaren Teil.
  const rcol = (a, y, x0, x1, ya, yb, z0, z1) => {
    const s = Math.round(Math.sin(a)), c = Math.round(Math.cos(a));
    const xs = [x0 * c + z0 * s, x1 * c + z0 * s, x0 * c + z1 * s, x1 * c + z1 * s];
    const zs = [-x0 * s + z0 * c, -x1 * s + z0 * c, -x0 * s + z1 * c, -x1 * s + z1 * c];
    col([Math.min(...xs), y + ya, Math.min(...zs)], [Math.max(...xs), y + yb, Math.max(...zs)]);
  };
  for (const li of DOCK_LEVELS) {
    const y = LEVELS[li];
    for (let k = 0; k < 8; k += 2) {
      const a = (k / 8) * TAU;
      rcol(a, y, -12, 12, -12, 20, RO + 4, 292); // Flansch und Armwurzel
      rcol(a, y, -5.5, 5.5, ARM_Y - 5, ARM_Y + 5, 292, ARM_Z1); // Gitterarm
      rcol(a, y, -25, 25, POD_Y - 9.5, POD_Y + 9.5, ARM_Z1, POD_Z + 9.5); // Kapsel (Mitte)
      for (const sg of [-1, 1]) rcol(a, y, sg > 0 ? 25 : -36.5, sg > 0 ? 36.5 : -25, POD_Y - 6.5, POD_Y + 6.5, POD_Z - 6.5, POD_Z + 6.5); // Kapselenden
      rcol(a, y, -11, 11, POD_Y - 14, POD_Y + 14, ARM_Z1, POD_Z + 7); // Mittelmodul
      rcol(a, y, -9.4, 9.4, SHIP_Y - 9.4, SHIP_Y + 9.4, SHIP_Z, SHIP_Z + 30); // Schiffsrumpf
      rcol(a, y, -6.5, 6.5, SHIP_Y - 6.5, SHIP_Y + 6.5, SHIP_Z + 30, SHIP_Z + 46); // Bug
      rcol(a, y, -18.8, 18.8, SHIP_Y - 1.4, SHIP_Y + 1.4, SHIP_Z + 5.5, SHIP_Z + 18.5); // Stummelflügel
      rcol(a, y, -1.2, 1.2, SHIP_Y - 19.5, SHIP_Y - 9.4, SHIP_Z + 1, SHIP_Z + 16); // unteres Leitwerk
    }
  }
  col([-22, yN, -22], [22, y0, 22]);
  col([-60, y0 + HUB_H, -60], [60, y0 + 47, 60]);
  col([-36, y0 + 47, -36], [36, y0 + 64, 36]);
  col([-10, y0 + 64, -10], [10, y0 + 82, 10]);
  col([-58, yN - 76, -58], [58, yN - HUB_H, 58]);
  col([-34, yN - 100, -34], [34, yN - 76, 34]);

  // Bounding-Sphäre um den Ursprung aus allen Vertices
  let r2 = 0;
  const v = new THREE.Vector3();
  g.updateMatrixWorld(true);
  g.traverse((o) => {
    if (!o.isMesh) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
      r2 = Math.max(r2, v.lengthSq());
    }
  });

  g.userData.rotors = rotors;
  g.userData.colliders = colliders;
  g.userData.hangar = { min: new THREE.Vector3(), max: new THREE.Vector3() };
  g.userData.radius = Math.ceil(Math.sqrt(r2)) + 2;
  g.userData.lights = lights;
  return g;
}
