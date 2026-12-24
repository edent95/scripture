// 《道德经》第 15 章的画面：深不见底的人，七样拿来形容他的东西（冬天的河、四周的邻国、做客、快化的冰、原木、山谷、浑水），浑水静下来变清，种子慢慢长出来，不装满的罐子，住得安稳的旧屋。没有情节，只画经文说的东西。
// 和第 1 到 14 章同一套说法：照着道做事的人是金光，别人是蓝白光；看得见的东西 = 蓝白线；空着的地方 = 金光。
// 这一章自己的说法：虚线 = 没有去做、也不去追的东西（原木没有做成的碗和车轮，不去盖的新屋子）；浑水 = 土黄色的细点，静下来就沉到底。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '古时候善于做士', set: 'deep', dur: 7, p: {} },
  { at: '只能勉强来形容他', set: 'seven', dur: 8, p: {} },
  { at: '像冬天蹚水过河', set: 'ford', dur: 8, p: {} },
  { at: '像害怕四周的邻国', set: 'near', dur: 8, p: {} },
  { at: '像在做客', set: 'guest', dur: 7, p: {} },
  { at: '像冰块快要融化', set: 'thaw', dur: 7.5, p: {} },
  { at: '他敦厚实在', set: 'log', dur: 8, p: {} },
  { at: '他心胸开阔', set: 'vale', dur: 7, p: {} },
  { at: '他浑然一体', set: 'mud', dur: 6.5, p: {} },
  { at: '谁能在浑浊中静下来', set: 'mud', dur: 8, p: {}, clear: 1 },
  { at: '谁能在安定中长久地动起来', set: 'sprout', dur: 8, p: {} },
  { at: '不求满', set: 'jars', dur: 8, p: {} },
  { at: '所以能安于破旧', set: 'old', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const LAND = '#111a33', LEAF = '150,206,186', MUD = '206,168,118', WOOD = '#4d3d38', GRAIN = '232,200,160', ICE = '214,232,255';

const TUFTS = (() => { const q = seeded(1511); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const SILT = (() => { const q = seeded(1523); return Array.from({ length: 620 }, () => [q() * 2 - 1, q(), q() * TAU, q()]); })();
const STONES = (() => { const q = seeded(1531); return Array.from({ length: 70 }, () => [L + q() * (R - L), q(), 3 + q() * 6]); })();
// 冰面：不整齐的格子，四个角共用，合着的时候没有缝
const SHEET = (() => {
  const q = seeded(1543), rows = [118, 136, 160, 194, 240, 306], P = [];
  rows.forEach((y, r) => { const w = 34 + r * 9, row = []; for (let c = 0; c <= 40; c++) row.push([200 + (c - 20 + (r % 2) * 0.5) * w + (q() - 0.5) * w * 0.55, y + (r && r < 5 ? (q() - 0.5) * 13 : 0)]); P.push(row); });
  const out = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 40; c++) { const a = P[r][c], b = P[r][c + 1], d = P[r + 1][c + 1], e = P[r + 1][c]; const cx = (a[0] + b[0] + d[0] + e[0]) / 4; if (cx > L - 60 && cx < R + 60) out.push({ pts: [a, b, d, e], cx, cy: (a[1] + b[1] + d[1] + e[1]) / 4, t: q() * TAU, r }); }
  return out;
})();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.32 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const wide = (x, y, r, a, w, c) => { g.save(); g.translate(x, y); g.scale(w, 1); haze(0, 0, r, a, c); g.restore(); };
  const shade = (y0, y1, a, b) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; };
  const ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const folk = (x, y, r = 6, a = 1) => light(x, y, r, LAMP, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.5 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, a); };
  const dashes = (pts, a, c = LAMP, w = 1.5) => { if (a <= 0.01) return; g.save(); g.setLineDash?.([5, 5]); path(pts); ink(c, a, w); g.restore(); };
  const arcPts = (x, y, rx, ry, a = 0, b = TAU) => Array.from({ length: 41 }, (_, n) => { const t = lerp(a, b, n / 40); return [x + Math.cos(t) * rx, y + Math.sin(t) * ry]; });
  /** 冬天的树：只有枝，枝上一道霜 */
  const bare = (x, y, z, a = 0.85) => at(x, y, 0, () => { g.scale(z, z); const limb = (x0, y0, t, len, w, d) => { const x1 = x0 + Math.cos(t) * len, y1 = y0 + Math.sin(t) * len; seg(x0, y0, x1, y1, PALE, a, w); if (d) for (const e of [-0.5, 0.42]) limb(x1, y1, t + e, len * 0.7, w * 0.62, d - 1); }; limb(0, 0, -Math.PI / 2 + 0.05, 24, 3, 4); });

  // ── 七样东西的小图，画在 ±22 里 ──
  const ICON = [
    (now) => { for (let n = 0; n < 5; n++) { const y = -14 + n * 7; path(Array.from({ length: 15 }, (_, k) => [-28 + k * 4, y + Math.sin(k * 0.9 + now * 1.4 + n) * 1.8])); ink(LAMP, 0.85, 1.1); } for (const [x, y, w] of [[-12, -8, 9], [10, 1, 10], [-7, 12, 8]]) { path([[x - w, y], [x - w * 0.4, y - 4], [x + w * 0.7, y - 3], [x + w, y + 1], [x, y + 4]]); g.closePath(); fill('#a9c0e4'); ink(ICE, 1, 0.9); } },
    () => { for (const [x, y] of [[0, -17], [18, 2], [0, 18], [-18, 2]]) { path([[x - 6, y + 4], [x - 6, y - 2], [x, y - 7], [x + 6, y - 2], [x + 6, y + 4]]); g.closePath(); fill('#26345a'); ink(LAMP, 0.95, 1.1); } light(0, 1, 2.6, GOLD, 1); },
    () => { path([[-19, 1], [19, 1], [15, 6], [-15, 6]]); g.closePath(); fill(WOOD); ink(GRAIN, 1, 1.1); for (const e of [-1, 1]) { seg(e * 12, 6, e * 12, 14, GRAIN, 1, 1.4); path([[e * 8 - 4, -7], [e * 8 + 4, -7], [e * 8 + 2.6, 1], [e * 8 - 2.6, 1]]); g.closePath(); fill('#26345a'); ink(LAMP, 1, 1); } },
    () => { for (const P of [[[-20, -8], [-4, -17], [-1, -2], [-17, 6]], [[1, -17], [18, -10], [19, 4], [3, -1]], [[-16, 10], [0, 2], [17, 8], [6, 18], [-9, 18]]]) { path(P); g.closePath(); fill('#8eaad8'); ink(ICE, 1, 1.2); } },
    () => { g.beginPath(); g.rect(-20, -10, 30, 20); fill(WOOD); seg(-20, -10, 10, -10, GRAIN, 1, 1.2); seg(-20, 10, 10, 10, GRAIN, 1, 1.2); g.beginPath(); g.ellipse(-20, 0, 5, 10, 0, Math.PI / 2, Math.PI * 1.5); ink(GRAIN, 1, 1.2); for (const r of [1, 0.65, 0.3]) { ell(10, 0, 6 * r, 10 * r); fill('#8a6b54'); ink(GRAIN, 1, 0.9); } },
    () => { wide(0, 0, 22, 0.8, 0.7); for (const e of [-1, 1]) { path([[e * 30, 24], [e * 30, -10], [e * 20, -17], [e * 12, -4], [e * 6, 10], [e * 3, 24]]); g.closePath(); fill('#1f2d52'); ink(LAMP, 0.95, 1.2); } },
    (now) => { for (let n = 0; n < 46; n++) { const [a, b, t, d] = SILT[n], q = t + now * 0.25; ell(Math.cos(q) * 23 * Math.sqrt(b), Math.sin(q) * 23 * Math.sqrt(b), 1 + d, 1 + d); fill(`rgba(${MUD},${0.5 + 0.4 * Math.abs(a)})`); } },
  ];

  /** 一座围着墙的小城，从斜上方看 */
  const town = (x, y, z, c, lit) => at(x, y, 0, () => {
    g.scale(z, z);
    ell(0, -4, 42, 21); fill('#1a2648'); ink(c, 0.5 + 0.4 * lit, 1.3);
    for (const [a, b, k] of [[-20, -3, 0.95], [20, -3, 0.95], [0, -8, 1.35]]) { path([[a - 9 * k, b + 9 * k], [a - 9 * k, b - 4 * k], [a + 9 * k, b - 4 * k], [a + 9 * k, b + 9 * k]]); g.closePath(); fill('#4a3b3d'); ink('226,182,140', 0.6 + 0.4 * lit, 1); path([[a - 13 * k, b - 3 * k], [a, b - 13 * k], [a + 13 * k, b - 3 * k]]); g.closePath(); fill('#5a4a30'); ink('222,190,120', 0.55 + 0.35 * lit, 1.1); for (const m of [-2, -1, 0, 1, 2]) seg(a + m * 1.2 * k, b - 11 * k, a + m * 4.4 * k, b - 3.6 * k, '222,190,120', 0.45, 0.7); g.beginPath(); g.rect(a - 2.4 * k, b, 4.8 * k, 6 * k); fill(`rgba(255,220,146,${0.25 + 0.7 * lit})`); }
    // 前面一道城墙：垛口、一层层的夯土、城门
    const top = []; for (let n = 0; n <= 20; n++) { const x = -42 + n * 4.2, y = -4 + 21 * Math.sqrt(Math.max(0, 1 - (x / 42) ** 2)) - 7; top.push([x, y - (n % 2 ? 4 : 0)], [Math.min(42, x + 4.2), y - (n % 2 ? 4 : 0)]); }
    path(top); g.lineTo(42, 4); g.quadraticCurveTo(38, 27, 0, 28); g.quadraticCurveTo(-38, 27, -42, 4); g.closePath(); fill('#4a3b3d'); ink(c, 0.6 + 0.4 * lit, 1.4);
    for (const h of [15, 20]) seg(-24, h, 24, h, c, 0.25, 0.7); g.beginPath(); g.moveTo(-6, 28); g.lineTo(-6, 14); g.lineTo(6, 14); g.lineTo(6, 28); g.closePath(); fill('#070c1a'); ink(c, 0.9, 1.1);
  });

  /** 大罐子的外形，底在 (0, 0)，高 112，口宽 44 */
  const vat = () => { g.beginPath(); g.moveTo(-22, -112); g.bezierCurveTo(-20, -98, -48, -92, -48, -60); g.bezierCurveTo(-48, -28, -32, -8, -24, 0); g.lineTo(24, 0); g.bezierCurveTo(32, -8, 48, -28, 48, -60); g.bezierCurveTo(48, -92, 20, -98, 22, -112); g.closePath(); };

  return {
    // 站在水边往下看：目光照下去，照不到底
    deep({ s, now }) {
      const H = 118; sky(1); hills(H, L, R, 0.8);
      shade(H, 290, '#2a4c80', '#04070f'); g.fillRect(L, H, R - L, 600);
      const shaft = ramp(s, 0.4, 3); g.save(); path([[186, H], [214, H], [250, 330], [150, 330]]); g.closePath(); shade(H, 226, `rgba(${GOLD},${0.62 * shaft})`, `rgba(${GOLD},0)`); g.fill(); g.restore();
      for (let n = 0; n < 12; n++) { const y = H + 3 + n * 5 + n * n * 1.1; path(Array.from({ length: 125 }, (_, k) => { const x = L + k * 10; return [x, y + Math.sin(x * 0.045 + now * 0.9 + n * 1.7) * 1.4]; })); ink(LAMP, 0.5 - n * 0.036, 0.8); }
      // 一层比一层深
      for (let n = 0; n < 6; n++) { const k = ramp(s, 0.8 + n * 0.5, 2 + n * 0.5), y = 142 + n * 25; ell(200, y, 26 + n * 5, 6 + n); ink(GOLD, k * (0.8 - n * 0.15), 1.2); }
      for (const e of [-1, 1]) { const X = (d) => 200 + e * d; const cliff = Array.from({ length: 36 }, (_, n) => { const y = H + n * 6; return [X(120 - n * 1.5 + Math.sin(n * 0.55 + e) * 5 * Math.min(1, n / 4) + Math.sin(n * 1.7) * 2 * Math.min(1, n / 4)), y]; }); path([...cliff, [X(660), 330], [X(660), H]]); g.closePath(); fill('#131d39'); path([[X(660), H], ...cliff]); ink(PALE, 0.9, 1.4); for (let n = 1; n < 9; n++) { const pts = []; for (let d = 134 - n * 5; d <= 640; d += 12) pts.push([X(d), H + n * 21 + Math.sin(d * 0.04 + n) * 4]); path(pts); ink(PALE, 0.2, 0.7); } }
      tufts(H, H + 1, 600, 0.6);
      const look = ramp(s, 1.6, 5);
      [[-1, 122, 40], [-1, 146, 22], [1, 124, 38], [1, 150, 20]].forEach(([e, d, to], n) => {
        const x0 = 200 + e * d, y0 = H - 9, x1 = 200 + e * to * 0.6, y1 = 216 + (n % 2) * 18, xe = lerp(x0, x1, look), ye = lerp(y0, y1, look);
        const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, `rgba(${LAMP},0.62)`); q.addColorStop(1, `rgba(${LAMP},0)`); const w = -17 * e * look; path([[x0, y0], [xe + w, ye - 8 * look], [xe - w, ye + 8 * look]]); g.closePath(); g.fillStyle = q; g.fill();
        folk(x0, y0, 5.5);
      });
      sage(200, H - 12, 8.5, now);
    },
    // 说不清楚他，只好拿七样东西来比
    seven({ s, now }) {
      sky(0.8); hills(262, L, R, 0.5); ground(262, 0.4);
      const C = [200, 140];
      for (let n = 0; n < 7; n++) {
        const k = ramp(s, 0.4 + n * 0.85, 1.4 + n * 0.85), t = -Math.PI / 2 + (n / 7) * TAU, x = C[0] + Math.cos(t) * 97, y = C[1] + Math.sin(t) * 97; if (k <= 0.01) continue;
        dashes([[C[0] + Math.cos(t) * 18, C[1] + Math.sin(t) * 18], [C[0] + Math.cos(t) * lerp(18, 60, k), C[1] + Math.sin(t) * lerp(18, 60, k)]], 0.8 * k, GOLD, 1.2);
        g.globalAlpha = k; g.save(); ell(x, y, 32, 32); fill('#0f1933'); g.clip(); at(x, y, 0, () => ICON[n](now)); g.restore(); ring(x, y, 32, GOLD, 0.95, 1.5); ring(x, y, 35.5, GOLD, 0.35, 0.7); g.globalAlpha = 1;
      }
      sage(...C, 8.5, now);
    },
    // 冬天蹚水过河：先探一探，再走一步
    ford({ s, now, half }) {
      const W = 186; sky(1); hills(150, L, R, 1); g.fillStyle = LAND; g.fillRect(L, 150, R - L, 600);
      const bed = (x) => 236 - 60 * Math.max(0, (Math.abs(x - 200) - 70) / 60) ** 2;
      shade(W, 270, '#2b4f82', '#0e1a36'); g.fillRect(70, W, 260, 130);
      for (let n = 0; n < 7; n++) { path(Array.from({ length: 46 }, (_, k) => { const x = 64 + k * 6; return [x, W + 2 + n * 7 + Math.sin(x * 0.08 + now * 2 + n * 1.4) * 1.6]; })); ink(LAMP, 0.75 - n * 0.09, n ? 0.8 : 1.4); }
      // 河床和两岸，岸上盖着雪
      const floor = []; for (let x = 70; x <= 330; x += 5) floor.push([x, Math.max(bed(x), 176)]); path([[L, 176], ...floor, [R, 176], [R, 700], [L, 700]]); g.closePath(); fill('#151f3c'); path(floor); ink(PALE, 0.8, 1.2);
      for (let n = 1; n < 5; n++) { path(floor.map(([x, y]) => [x, y + n * 8])); ink(PALE, 0.22 - n * 0.03, 0.6); }
      for (const e of [-1, 1]) { const X = (d) => 200 + e * d; path([[X(640), 164], [X(300), 168], [X(180), 164], [X(118), 169], [X(103), 179], [X(112), 185], [X(150), 180], [X(300), 182], [X(640), 180]]); g.closePath(); fill('#c3d3ee'); ink('240,246,255', 1, 1.2); for (let d = 135; d < 620; d += 18) seg(X(d), 174, X(d + 9), 173, '120,142,186', 0.7, 0.8);
        // 靠岸的薄冰
        path([[X(112), W - 3], [X(76), W - 3], [X(64), W], [X(80), W + 4], [X(112), W + 5]]); g.closePath(); fill('#a9c0e4'); ink(ICE, 1, 1); }
      for (const [x, z] of [[34, 0.95], [-34, 0.8], [368, 0.9], [440, 1.05], [-130, 1], [540, 0.8], [-230, 0.9], [640, 1]]) if (Math.abs(x - 200) < half + 50) bare(x, 168, z);
      for (let n = 0; n < 3; n++) { const x = 140 + ((now * 5 + n * 47) % 130), a = Math.sin(((x - 140) / 130) * Math.PI); g.globalAlpha = cl(a * 1.6); path([[x - 10, W], [x - 5, W - 4], [x + 7, W - 3.5], [x + 10, W], [x + 2, W + 4]]); g.closePath(); fill('#a9c0e4'); ink(ICE, 1, 0.9); g.globalAlpha = 1; }
      // 走走停停：站到、退一点、再往前
      const KEY = [[0, 58], [0.8, 84], [1.9, 84], [2.7, 116], [3.3, 108], [4.1, 108], [4.9, 146], [5.7, 146], [6.7, 184], [8, 184]]; let m = 1; while (m < KEY.length - 1 && s > KEY[m][0]) m++;
      const [a, b] = [KEY[m - 1], KEY[m]], x = lerp(a[1], b[1], ramp(s, a[0], b[0])), y = x < 100 ? lerp(156, 178, ramp(x, 82, 100)) : 178;
      for (const fx of [84, 116, 146, 184]) if (x >= fx - 3) { const fy = fx < 100 ? 172 : bed(fx) - 3; for (const d of [-3, 3]) { ell(fx + d * 1.7, fy - 1 + d * 0.5, 4.6, 2.4); fill(`rgba(${GOLD},0.95)`); } if (fx > 100) seg(fx, 188, fx, fy - 4, GOLD, 0.35, 0.8); }
      // 伸出去探水的那一下
      const poke = 0.5 + 0.5 * Math.sin(now * 2.2), tx = x + 30, ty = tx > 100 ? bed(tx) - 4 : 172; if (x > 80) { dashes([[x + 5, y + 5], [lerp(x + 5, tx, 0.7 + 0.3 * poke), lerp(y + 5, ty, 0.7 + 0.3 * poke)]], 1, GOLD, 2.4); ell(tx, ty, 11, 4); ink(GOLD, 0.4 + 0.5 * poke, 1.1); }
      if (x > 100) for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; ell(x, W, 8 + t * 24, 2 + t * 4); ink(GOLD, 0.7 * (1 - t), 1); }
      sage(x, y, 7.5, now);
    },
    // 四面都有邻国，一面一面看过去
    near({ s, now }) {
      sky(0.7); hills(44, L, R, 0.8); shade(44, 300, '#16213f', '#0e1730'); g.fillRect(L, 44, R - L, 700); seg(L, 44, R, 44, PALE, 0.5, 1); tufts(56, 290, 620, 0.22);
      const C = [200, 158], N = [[200, 246], [64, 158], [200, 76], [336, 158]], A = [Math.PI / 2, Math.PI, Math.PI * 1.5, TAU], FAR = [122, 175, 122, 175];
      // 国界
      for (const [x, y] of [[-420, -190], [820, -190], [-420, 506], [820, 506]]) { const t = Math.atan2(y - C[1], (x - C[0])); dashes([[C[0] + Math.cos(t) * 74, C[1] + Math.sin(t) * 62], [C[0] + Math.cos(t) * 640, C[1] + Math.sin(t) * 640]], 0.4, PALE, 1); }
      const step = cl(s / 1.9, 0, 3.999), i = Math.floor(step), f = ramp(step - i, 0, 0.45), ang = (i ? lerp(A[i - 1], A[i], f) : lerp(0.2, A[0], f)) + Math.sin(now * 1.4) * 0.05;
      const q = g.createRadialGradient(...C, 10, ...C, FAR[i]); q.addColorStop(0, `rgba(${GOLD},0.75)`); q.addColorStop(1, `rgba(${GOLD},0.03)`); g.save(); g.beginPath(); g.moveTo(...C); g.arc(...C, FAR[i], ang - 0.25, ang + 0.25); g.closePath(); g.fillStyle = q; g.fill(); g.restore();
      N.forEach(([x, y], n) => { const lit = n < i ? 1 : n === i ? f : 0; town(x, y, 0.88, LAMP, lit);  if (lit > 0.02) { ell(x, y, 45, 30); ink(GOLD, 0.85 * lit, 1.2); } });
      town(...C, 1.05, GOLD, 1); for (let n = 0; n < 2; n++) { const t = (now * 0.5 + n / 2) % 1; ell(...C, 14 + t * 26, 8 + t * 15); ink(GOLD, 0.8 * (1 - t), 1.1); } sage(C[0], C[1] - 34, 7, now);
    },
    // 到别人家做客：在门口停一停，行礼，坐端正
    guest({ s, now, half }) {
      const F = 206; shade(-60, F, '#0d1630', '#25345c'); g.fillRect(L, -400, R - L, 700);
      for (let x = 200 - 124 * 5; x <= 820; x += 124) { if (Math.abs(x - 200) > half + 80) continue; // 垂下来的竹帘
        g.beginPath(); g.rect(x - 38, 66, 76, 84); fill('#6b5836'); ink('226,204,146', 0.8, 1.3); for (let n = 1; n < 17; n++) seg(x - 37, 66 + n * 4.9, x + 37, 66 + n * 4.9, '226,204,146', 0.42, 0.8); for (const d of [-22, 22]) seg(x + d, 66, x + d, 150, '122,66,52', 0.9, 1.4); seg(x - 41, 65, x + 41, 65, '226,204,146', 1, 3);
        g.beginPath(); g.rect(x + 55, 30, 14, F - 30); fill('#5a4038'); ink(GRAIN, 0.8, 1.2); g.beginPath(); g.rect(x + 51, F - 7, 22, 8); fill('#33446f'); ink(PALE, 0.8, 1); }
      g.fillStyle = '#4a3632'; g.fillRect(L, 26, R - L, 18); seg(L, 26, R, 26, GRAIN, 0.8, 1.2); seg(L, 44, R, 44, GRAIN, 0.8, 1.2); for (let x = L; x < R; x += 31) { ell(x, 35, 4, 4); ink(GRAIN, 0.6, 0.9); }
      g.fillStyle = '#1a2545'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, PALE, 0.9, 1.3); for (let n = 1; n < 7; n++) seg(L, F + n * n * 2.6, R, F + n * n * 2.6, PALE, 0.2, 0.7);
      // 两张席子，中间一张矮桌，桌上有杯和罐
      for (const x of [104, 296]) { path([[x - 38, 224], [x + 38, 224], [x + 46, 242], [x - 46, 242]]); g.closePath(); fill('#5a5644'); ink('226,214,160', 0.95, 1.3); for (let n = 1; n < 9; n++) seg(x - 38 + n * 8.4, 224, x - 46 + n * 10.2, 242, '226,214,160', 0.35, 0.7); }
      for (const x of [166, 234]) seg(x, 214, x, 240, GRAIN, 1, 3); path([[152, 208], [248, 208], [254, 216], [146, 216]]); g.closePath(); fill('#6a4d3e'); ink(GRAIN, 1, 1.4); jar(200, 209, 30, 1); for (const x of [168, 232]) { path([[x - 6, 198], [x + 6, 198], [x + 4, 209], [x - 4, 209]]); g.closePath(); fill('#26345a'); ink(LAMP, 1, 1.2); }
      const walk = ramp(s, 0.2, 2), sit = ramp(s, 4, 5.2), bow = Math.sin(Math.PI * cl((s - 2.3) / 1.5)) * 22, x = lerp(lerp(-20, 62, walk), 104, sit), y = lerp(176, 204, sit) + bow;
      haze(296, 200, 46, 0.5, LAMP); folk(296, 204 + bow * 0.6, 7.5);
      // 坐端正了：席子上的光圈停稳了，一点也不晃
      const still = ramp(s, 5.2, 6.2); if (still > 0.02) for (const k of [1, 0.6]) { ell(104, 233, 32 * k * still, 6.5 * k * still); ink(GOLD, 0.95 * still, 1.3); }
      sage(x, y, 8.5, now);
    },
    // 冰快化了：一整块松开成一片一片，缝里透出光
    thaw({ s, now, half }) {
      sky(1); K.dawn(0.32 * ramp(s, 0, 4)); hills(118, L, R, 1); shade(118, 290, '#2d5488', '#16305c'); g.fillRect(L, 118, R - L, 600);
      wide(200, 196, 110, 0.95 * ramp(s, 1, 5), 1.7);
      for (let n = 0; n < 9; n++) seg(L, 124 + n * n * 2.6, R, 124 + n * n * 2.6, LAMP, 0.28, 0.8);
      for (const { pts, cx, cy, t, r } of SHEET) {
        if (Math.abs(cx - 200) > half + 60) continue;
        const k = ramp(s, 0.8 + Math.min(3, Math.hypot((cx - 200) / 2, cy - 196) / 45), 3.8 + Math.min(3, Math.hypot((cx - 200) / 2, cy - 196) / 45)), z = 1 - 0.27 * k, dx = Math.sin(now * 0.5 + t) * 2.4 * k, dy = Math.sin(now * 0.9 + t * 2) * 1.2 * k;
        const Q = pts.map(([x, y]) => [cx + (x - cx) * z + dx, cy + (y - cy) * z + dy]), mid = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], u = 0.02 + 0.3 * k;
        const shape = (o) => { g.beginPath(); Q.forEach((v, n) => { const a = mid(v, Q[(n + 3) % 4], u), b = mid(v, Q[(n + 1) % 4], u); n ? g.lineTo(a[0], a[1] + o) : g.moveTo(a[0], a[1] + o); g.quadraticCurveTo(v[0], v[1] + o, b[0], b[1] + o); }); g.closePath(); };
        if (k > 0.02) { shape((2 + r) * k); fill('#5c7cb4'); }
        shape(0); fill(r % 2 ? '#a3bbe2' : '#adc4e8'); ink(k > 0.3 ? '240,247,255' : '58,92,150', k > 0.3 ? 0.95 : 0.8, 1.2);
        const [a, b, , e] = Q; for (const v of [0.3, 0.45]) { const m0 = mid(mid(a, e, v), mid(b, Q[2], v), 0.22), m1 = mid(mid(a, e, v), mid(b, Q[2], v), 0.6); seg(...m0, ...m1, '255,255,255', 0.5, 0.8); }
      }
      sage(200, 168, 8.5, now);
    },
    // 没雕过的原木：可以做成碗、做成车轮，都没有做，整块木头还在
    log({ s, now, half }) {
      const H = 218; sky(1); hills(H, L, R, 0.9); ground(H); tufts(H + 4, 288, half, 0.4);
      const y = 168, r = 50, x0 = 84, x1 = 276; ell(182, H + 2, 128, 9); fill('rgba(5,9,20,0.6)');
      const body = () => { g.beginPath(); g.moveTo(x0, y - r); g.lineTo(x1, y - r); g.lineTo(x1, y + r); g.lineTo(x0, y + r); g.ellipse(x0, y, 20, r, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); };
      body(); shade(y - r, y + r, '#7a5d4c', '#33282c'); g.fill(); g.save(); g.clip();
      for (let n = 0; n < 17; n++) { const u = -1 + (n + 0.5) / 8.5, yy = y + Math.sin(u * 1.5) * r; const pts = []; for (let x = x0 - 22; x <= x1; x += 6) pts.push([x, yy + Math.sin(x * 0.07 + n * 2.1) * 2.2 + Math.sin(x * 0.19 + n) * 0.9]); path(pts); ink(GRAIN, n % 3 ? 0.35 : 0.6, 0.9); }
      for (const [kx, ky] of [[130, 152], [214, 186]]) for (let n = 1; n < 5; n++) { ell(kx, ky, n * 4.6, n * 2.7, 0.1); if (n === 1) fill('#2a2024'); ink(GRAIN, 0.75, 0.9); }
      g.restore(); body(); ink(GRAIN, 1, 1.7);
      at(150, y - r + 2, -0.35, () => { path([[-8, 2], [-7, -17], [7, -18], [8, 2]]); g.closePath(); fill('#6a5044'); ink(GRAIN, 0.95, 1.3); ell(0, -17.5, 7, 3); fill('#a2806a'); ink(GRAIN, 1, 1); }); // 一截短枝
      const whole = ramp(s, 5.6, 7.4); if (whole > 0.02) { wide(180, y, 100, 0.5 * whole, 1.5); body(); ink(GOLD, whole, 2.4); }
      ell(x1, y, 24, r); fill('#a2806a'); ink('250,224,186', 1, 1.8); for (let n = 1; n < 8; n++) { ell(x1 + n * 0.3, y + n * 0.4, 24 * (1 - n / 8), r * (1 - n / 8)); ink('90,62,48', 0.75, 1); }
      // 没有去做的东西，只有虚线，出现一下就淡了
      const b = Math.sin(Math.PI * cl((s - 0.8) / 2.4)), w = Math.sin(Math.PI * cl((s - 3.3) / 2.4)), P = '255,246,224';
      if (b > 0) { g.globalAlpha = 1; dashes([...arcPts(172, 146, 46, 9, 0, TAU)], b, P, 2.2); dashes([...arcPts(172, 146, 46, 50, 0, Math.PI)], b, P, 2.2); dashes([[156, 194], [152, 204], [192, 204], [188, 194]], b, P, 2.2); }
      if (w > 0) { dashes(arcPts(172, y, 44, 44), w, P, 2.2); dashes(arcPts(172, y, 9, 9), w, P, 2); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.2; dashes([[172 + Math.cos(t) * 10, y + Math.sin(t) * 10], [172 + Math.cos(t) * 43, y + Math.sin(t) * 43]], w, P, 1.8); } }
      
      sage(x1, y, 8, now);
    },
    // 山谷：两边让开，云从中间过去
    vale({ s, now }) {
      const o = ramp(s, 0.4, 5); sky(1); wide(200, 186, 170, 0.35 + 0.3 * o, lerp(0.3, 1.1, o));
      const side = (e, near, top, c, seed) => {
        const X = (d) => 200 + e * d, foot = near, pts = [[X(foot), 262], [X(foot + 12), 226], [X(foot + 20), 196], [X(foot + 40), 168], [X(foot + 48), 138], [X(foot + 72), top + 18], [X(foot + 92), top], [X(foot + 118), top + 22], [X(foot + 150), top + 10], [X(foot + 190), top - 16], [X(foot + 235), top + 14], [X(foot + 290), top - 6], [X(660), top + 10]];
        const ridge = () => { g.beginPath(); g.moveTo(...pts[0]); for (let n = 1; n < pts.length - 1; n++) { const [a, b] = pts[n], [u, v] = pts[n + 1]; g.quadraticCurveTo(a, b, (a + u) / 2, (b + v) / 2); } g.lineTo(...pts.at(-1)); };
        ridge(); g.lineTo(X(660), 400); g.lineTo(X(foot), 400); g.closePath(); fill(c); g.save(); g.clip();
        for (let n = 0; n < 34; n++) { const d = foot + 14 + n * 15, y0 = top + 4 + ((n * 37 + seed) % 40); path([[X(d + 60), y0 - 24], [X(d + 34), y0 + 26], [X(d + 30), y0 + 62], [X(d + 6), y0 + 118]]); ink(PALE, 0.26, 0.8); } g.restore();
        ridge(); ink(LAMP, 0.9, 1.5);
      };
      const puff = (n, y, z, a) => { const x = -260 + ((now * 9 + n * 197 + 200) % 920); for (const [dx, dy, q] of [[-20, 4, 0.7], [20, 5, 0.65], [0, 0, 1]]) { ell(x + dx * z, y + dy * z, 24 * q * z, 9 * q * z); fill(`rgba(196,212,242,${a})`); } };
      for (const e of [-1, 1]) side(e, lerp(6, 62, o), 66, '#1d2b50', 3);
      for (let n = 0; n < 5; n++) puff(n, 112 + (n * 41) % 70, 1, 0.24);
      for (const e of [-1, 1]) side(e, lerp(10, 104, o), 104, '#16223f', 17);
      shade(256, 300, '#12203e', '#0c1530'); g.fillRect(L, 256, R - L, 500); seg(L, 256, R, 256, PALE, 0.6, 1);
      const w = lerp(5, 26, o); const brook = (u, v) => [200 + Math.sin(u * 5) * 9 * u + v * w * lerp(0.25, 2.2, u * u), 256 + u * 54], bank = (v) => Array.from({ length: 19 }, (_, n) => brook(n / 18, v)); path([...bank(-1), ...bank(1).reverse()]); g.closePath(); fill('#3a639c'); for (const v of [-1, -0.5, 0, 0.5, 1]) { path(bank(v)); ink(LAMP, Math.abs(v) === 1 ? 0.95 : 0.45, Math.abs(v) === 1 ? 1.3 : 0.8); }
      sage(200, 214, 9, now);
    },
    // 浑水：光进去，和水混在一起，分不出边；静下来，泥沉到底，水就清了
    mud({ s, now, B }) {
      const H = 104, c = B.clear ? ramp(s, 0, 6) : 0, mix = B.clear ? 1 : ramp(s, 1.6, 5), stir = 1 - c; sky(1); hills(H, L, R, 0.9);
      const bot = (x) => 252 - 7 * Math.sin((x + 60) * 0.013), col = (a, b) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], c))).join(',')})`;
      shade(H, 260, col([128, 103, 78], [62, 116, 172]), col([72, 56, 48], [22, 46, 88])); g.fillRect(L, H, R - L, 600);
      // 水底的石头和水草，浑的时候看不见
      for (const [x, v, r] of STONES) { const y = bot(x) + v * 18; ell(x, y, r * 1.5, r); g.globalAlpha = c; fill('#40598c'); ink(LAMP, 0.9, 1); g.globalAlpha = 1; }
      for (const x of [58, 76, 318, 338, -70, -120, 470, 530]) for (let n = -1; n <= 1; n++) { const w = Math.sin(now * 0.7 + x + n) * 4; g.beginPath(); g.moveTo(x + n * 3, bot(x) + 4); g.bezierCurveTo(x + n * 6 - 5, 226, x + n * 8 + 6, 206, x + n * 10 + w, 186 + Math.abs(n) * 12); ink(LEAF, 0.9 * c, 1.8); }
      const sx = 200, sy = B.clear ? 172 : lerp(70, 172, ramp(s, 0.3, 2.6)), sharp = B.clear ? ramp(s, 3, 6) : 1 - mix;
      wide(sx, sy, 105, 0.95 * mix * (1 - c * 0.45), 1.35);
      for (const [a, b, t, d] of SILT) {
        const k = cl(c * 1.7 - d * 0.7), q = t + now * (0.25 + 0.35 * d) * stir, x = 200 + a * 620 + Math.cos(q) * 20 * stir, y0 = H + 10 + b * 136 + Math.sin(q * 1.2) * 9 * stir, y = lerp(y0, bot(x) + 1 + d * 9, ease(k)), near = Math.exp(-(((x - sx) / 80) ** 2) - ((y - sy) / 52) ** 2) * mix * stir;
        ell(x, Math.max(H + 3, y), 1.1 + d * 1.5, 0.9 + d * 1.1); fill(`rgba(${near > 0.35 ? '255,222,150' : MUD},${0.5 + 0.4 * d})`);
      }
      // 浑的时候一圈圈的旋流
      for (let n = 0; n < 7; n++) { const t0 = now * 0.22 + n * 0.9; g.beginPath(); g.ellipse(200, 176, 34 + n * 27, 15 + n * 9, 0, t0, t0 + 2.1); ink(MUD, 0.5 * stir, 1.2); }
      path(Array.from({ length: 125 }, (_, k) => { const x = L + k * 10; return [x, H + Math.sin(x * 0.06 + now * 1.8) * 2.4 * stir]; })); ink(c > 0.5 ? LAMP : MUD, 1, 1.6);
      if (c > 0.02) for (const [x, w] of [[120, 10], [168, 14], [226, 16], [276, 10], [-40, 14], [430, 16]]) { path([[x, H], [x + w, H], [x + w * 1.6 - 14, 250], [x - 22, 250]]); g.closePath(); shade(H, 250, `rgba(${LAMP},${0.24 * c})`, `rgba(${LAMP},0)`); g.fill(); }
      if (sharp > 0.01) sage(sx, sy, 9, now, sharp);
    },
    // 安安静静的土里，一粒种子慢慢动起来
    sprout({ s, now, half }) {
      const H = 176; sky(1); hills(H, L, R, 0.9); shade(H, 300, '#2c2a3c', '#151428'); g.fillRect(L, H, R - L, 600); seg(L, H, R, H, GRAIN, 0.9, 1.5);
      for (let n = 1; n < 6; n++) { path(Array.from({ length: 125 }, (_, k) => [L + k * 10, H + n * 20 + Math.sin(k * 0.5 + n * 2) * 3])); ink(GRAIN, 0.2, 0.8); }
      for (const [x, v, r] of STONES) { ell(x, H + 14 + v * 100, r, r * 0.65); fill('#3b3a52'); ink(GRAIN, 0.4, 0.8); }
      tufts(H, H, half, 0.35);
      const grow = (x, z, d0, main) => at(x, H, 0, () => {
        g.scale(z, z); const q = cl((s - d0) / 6), root = ramp(q, 0.12, 0.6), up = ramp(q, 0.25, 1), D = 36, top = lerp(D - 3, -96, up), bend = (y) => Math.sin(y * 0.035) * 6 + Math.sin(now * 0.8 + x) * (Math.min(0, y) / -96) * 1.6;
        if (main) haze(0, D, 48, 0.7 + 0.2 * Math.sin(now * 1.5));
        for (const [tx, ty] of [[0, 50], [-22, 38], [21, 40], [-34, 22], [32, 24]]) { const pts = []; for (let u = 0; u <= root + 0.001; u += 0.1) pts.push([tx * u + Math.sin(u * 9 + tx) * 1.6, D + 4 + ty * u]); if (pts.length > 1) { path(pts); ink(GRAIN, 0.95, tx ? 1.2 : 1.9); } }
        const stem = []; for (let y = D - 3; y > top; y -= 3) stem.push([bend(y), y]); stem.push([bend(top), top]); if (stem.length > 1) { path(stem); ink(LEAF, 1, 3); if (main) { path(stem); ink(GOLD, 0.8, 1); } }
        for (const [ly, e, len] of [[-26, -1, 26], [-40, 1, 28], [-58, -1, 24], [-72, 1, 21], [-86, -1, 15]]) { const k = ramp(-top, -ly, -ly + 22) * (-ly > 85 ? ramp(up, 0.9, 1) : 1); if (k > 0.02) at(bend(ly), ly, e > 0 ? -0.5 : 0.5, () => { const l = e * len * k; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.45, -12 * k, l, 0); g.quadraticCurveTo(l * 0.5, 7 * k, 0, 0); fill('#28605c'); ink(LEAF, 1, 1.3); seg(0, 0, l * 0.85, -0.5, LEAF, 0.6, 0.7); }); }
        if (up > 0.03) { const [a, b] = [bend(top), top]; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + e * 9, b - 5, a + e * 7, b - 15); g.quadraticCurveTo(a, b - 8, a, b); fill('#357a70'); ink(LEAF, 1, 1.2); } }
        ell(0, D, 9, 6.5, 0.2); fill('#8a6b54'); ink('255,226,176', 1, 1.5); if (main) light(0, D, 4.5, GOLD, 1);
      });
      for (const [x, z, d] of [[84, 0.5, 1.6], [322, 0.56, 1.9], [-30, 0.5, 1.4], [436, 0.5, 2.1], [-150, 0.55, 1.8], [560, 0.6, 1.5]]) grow(x, z, d, false);
      grow(200, 1, 0.8, true);
    },
    // 一个装到漫出来，一个留着空
    jars({ s, now }) {
      const H = 228; sky(1); hills(H, L, R, 0.9); ground(H); for (let n = 1; n < 6; n++) seg(L, H + n * n * 2.6, R, H + n * n * 2.6, PALE, 0.18, 0.6);
      const over = ramp(s, 2.8, 4.2), stop = ramp(s, 1.3, 2), TOP = -112;
      ell(118, H + 5, 70 * over, 9 * over); fill('#3a639c'); if (over > 0.02) ink(LAMP, 0.9 * over, 1.2);
      [[118, ramp(s, 0.2, 2.8), 1], [282, 0.64 * ramp(s, 0.1, 1.5), 0]].forEach(([x, level, full]) => at(x, H, 0, () => {
        const y = lerp(-4, TOP + 1, level), pour = full ? 1 : 1 - stop;
        vat(); fill('#1c2848'); g.save(); vat(); g.clip();
        g.fillStyle = '#3f6cab'; g.fillRect(-60, y, 120, 140); for (let n = 0; n < 11; n++) seg(-60, y + 5 + n * 10, 60, y + 5 + n * 10, LAMP, 0.25, 0.8); path(Array.from({ length: 25 }, (_, k) => [-60 + k * 5, y + Math.sin(k * 0.8 + now * 3) * 1.4 * pour])); ink(LAMP, 1, 1.6);
        if (!full && stop > 0.01) { g.beginPath(); g.rect(-60, TOP, 120, y - TOP); g.clip(); wide(0, (y + TOP) / 2 + 6, 46, 1.25 * stop * (0.92 + 0.08 * Math.sin(now * 1.6)), 1.3); }
        g.restore(); if (pour > 0.02) for (const d of [-2, 0, 2]) seg(d - 1, -153, d, y, LAMP, 0.95 * pour * ramp(s, 0, 0.3), 1.6);
        vat(); ink(PALE, 1, 2); seg(-25, TOP, 25, TOP, PALE, full && over > 0.5 ? 0.3 : 1, 3);
        // 满了还在倒，从罐口两边漫下来
        if (full && over > 0.01) for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(e * 20, TOP - 2); g.bezierCurveTo(e * (30 + n * 3), TOP - 3, e * (47 + n * 3), -92, e * (50 + n * 2.6), lerp(-92, -50, over)); g.quadraticCurveTo(e * (50 + n * 2.6), lerp(-92, -25, over), e * lerp(50 + n * 2.6, 34 + n * 8, over), lerp(-92, 2, over)); ink(LAMP, 0.9 - n * 0.14, 1.7); const t = (now * 0.8 + n * 0.27) % 1; ell(e * (51 + n * 3), lerp(-80, 0, t), 1.7, 2.6); fill(`rgba(${LAMP},${over * (1 - t * 0.5)})`); }
        // 上面倒水的小罐；右边那只够了就扶正
        const tilt = full ? 2.05 : lerp(2.05, 0.05, stop); at(-27, -166, tilt, () => { g.scale(1.25, 1.25); jar(0, 14, 40, 1); jar(0, 14, 40, 1); });
      }));
      folk(38, H - 12, 7.5); sage(362, H - 12, 8.5, now);
    },
    // 旧屋子：不去盖新的，破了补一补，照样住得安稳
    old({ s, now, half }) {
      const H = 214; sky(1); hills(H, L, R, 1); ground(H); tufts(H + 4, 288, half, 0.4);
      const ghost = Math.sin(Math.PI * cl((s - 0.5) / 3.2)), p1 = ramp(s, 3.8, 4.8), p2 = ramp(s, 4.9, 5.9), warm = ramp(s, 5.8, 7.4), P = '232,240,255';
      if (ghost > 0) { dashes([[52, 94], [52, H], [348, H], [348, 94]], ghost, P, 1.9); dashes([[28, 94], [84, 44], [316, 44], [372, 94], [28, 94]], ghost, P, 1.9); dashes([[104, 44], [140, 10], [260, 10], [296, 44]], ghost, P, 1.9); for (const x of [92, 308]) dashes([[x, 94], [x, H]], ghost * 0.8, P, 1.6); }
      wide(196, 176, 110, 0.35 + 0.45 * warm, 1.4);
      // 墙有点歪，土坯露了出来
      path([[120, H], [124, 138], [272, 134], [270, H]]); g.closePath(); fill('#4a3b3d'); ink(GRAIN, 1, 1.6); g.save(); g.clip(); for (let n = 0; n < 10; n++) { seg(110, 142 + n * 9, 280, 140 + n * 9, GRAIN, 0.24, 0.8); } g.restore();
      path([[252, 136], [245, 150], [251, 160], [243, 174]]); ink('14,18,34', 1, 2.4); path([[142, 206], [148, 194], [143, 184]]); ink('14,18,34', 1, 2.2);
      // 茅草顶，缺了一块
      path([[98, 144], [140, 92], [168, 88], [214, 91], [252, 87], [296, 141], [250, 146], [198, 142], [150, 147]]); g.closePath(); fill('#5c5140'); ink('226,204,146', 1, 1.7); g.save(); g.clip(); for (let n = 0; n < 60; n++) { const x = 92 + n * 3.5, t = (x - 196) * 0.38; seg(196 + (x - 196) * 0.62, 88, x + t * 0.2, 148, '226,204,146', n % 3 ? 0.35 : 0.6, 0.9); } for (const y of [104, 122]) { path(Array.from({ length: 22 }, (_, k) => [95 + k * 10, y + Math.sin(k * 1.9) * 2.5])); ink('66,54,40', 0.8, 1.2); } g.restore();
      for (let n = 0; n < 34; n++) seg(100 + n * 5.8, 142, 98 + n * 5.9, 150 + (n * 7) % 5, '226,204,146', 0.8, 1);
      path([[222, 104], [246, 106], [250, 124], [228, 127], [217, 116]]); g.closePath(); fill('#0a1020'); ink('226,204,146', 0.9, 1.2);
      // 门和窗，里面亮着
      g.beginPath(); g.rect(178, 158, 34, H - 158); fill(`rgba(255,214,136,${0.5 + 0.25 * warm})`); ink(GRAIN, 1, 1.6); path([[141, 177], [140, 165], [148, 160], [157, 163], [160, 173], [153, 179]]); g.closePath(); fill(`rgba(255,214,136,${0.45 + 0.45 * warm})`); ink(GRAIN, 1, 1.4);
      const patch = (x, y, w, h, r, k, c) => { if (k > 0.01) at(x, y - 22 * (1 - k), r, () => { g.globalAlpha = k; g.beginPath(); g.rect(-w / 2, -h / 2, w, h); fill(c); ink(GOLD, 1, 1.5); for (let n = 0; n <= 4; n++) { const u = -w / 2 + (n * w) / 4; for (const e of [-1, 1]) seg(u, e * (h / 2 - 3), u, e * (h / 2 + 3), GOLD, 1, 1.2); } g.globalAlpha = 1; }); };
      patch(234, 115, 42, 28, 0.08, p1, '#8a7650'); patch(247, 163, 22, 30, -0.05, p2, '#59547a');
      seg(290, H, 268, 146, GRAIN, 1, 3.4); // 撑着墙的木头
      // 缺了口的旧罐子，照样用
      at(82, H + 6, 0, () => { jar(0, 0, 46, 1); path([[-4, -47], [1, -41], [6, -47]]); g.closePath(); fill('#0a1020'); ink(GOLD, 1, 1); path([[-8, -30], [-2, -23], [-7, -16], [-1, -8]]); ink(GOLD, 1, 1.4); for (const [x, y] of [[-5, -27], [-5, -19], [-4, -12]]) seg(x - 4, y + 2, x + 4, y - 2, GOLD, 1, 1.2); });
      bare(338, H + 2, 1.05, 0.8); bare(-60, H + 2, 1.1, 0.7); bare(470, H + 2, 1.2, 0.7);
      sage(195, 190, 8.5, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
