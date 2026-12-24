// 《薄伽梵歌》第 16 章故事版的画面：两种性情，三道门。神性 = SATTVA 白；魔性 = RAJAS 橙，带 TAMAS 灰紫的烟；
// 阿周那 = 金，黑天 = 青蓝加细环（不画样子）。魔性的人不用红光：红是俱卢一方，经文没有说他们就是魔性的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RAJAS, RED, RND, SATTVA, SELF, TAMAS, gita } from './bhagavad-gita-kit.js';

export const BEATS = [
  { at: '人的性情有两种', set: 'car', dur: 5.5, p: { two: 1 } },
  { at: '他一口气数了二十六样', set: 'lamps', dur: 7, p: { on: 1 } },
  { at: '另一种只数了六样', set: 'chests', dur: 6, p: { on: 1 } },
  { at: '两份家当，把人带到两个地方', set: 'apart', dur: 6, p: { go: 1 } },
  { at: '你生来就具有神性禀赋', set: 'car', dur: 5.5, p: { gift: 1 } },
  { at: '没有根基，没有主宰', set: 'world', dur: 6, p: { base: 0, ruin: 0 } },
  { at: '起来毁灭世界', set: 'world', dur: 6, p: { base: 0, ruin: 1 } },
  { at: '永远填不满的欲望', set: 'jar', dur: 6, p: { on: 1 } },
  { at: '成百条希望的绳索', set: 'ropes', dur: 6.5, p: { tie: 1 } },
  { at: '今天我得到了这个', set: 'mine', dur: 6.5, p: { on: 1 } },
  { at: '那个敌人已经被我杀了', set: 'lord', dur: 6.5, p: { up: 1 } },
  { at: '被迷惑之网罩住', set: 'net', dur: 6.5, p: { fall: 1 } },
  { at: '憎恨住在自己和他人身体里的我', set: 'within', dur: 6, p: { hate: 1 } },
  { at: '一世又一世都达不到我', set: 'births', dur: 7.5, p: { down: 1 } },
  { at: '门有三道', set: 'gates', dur: 6, p: { open: 1 } },
  { at: '人摆脱了这三道黑暗之门', set: 'gates', dur: 6, p: { open: 0, away: 1 } },
  { at: '随着欲望任意而行', set: 'adrift', dur: 6.5, p: { on: 1 } },
  { at: '应当以经典为准则', set: 'cord', dur: 6.5, p: { on: 1 } },
];
const START = {
  car: { two: 0, gift: 0 }, lamps: { on: 0 }, chests: { on: 0 }, apart: { go: 0 }, world: { base: 1, ruin: 0 }, jar: { on: 0 }, ropes: { tie: 0 }, mine: { on: 0 },
  lord: { up: 0 }, net: { fall: 0 }, within: { hate: 0 }, births: { down: 0 }, gates: { open: 0, away: 0 }, adrift: { on: 0 }, cord: { on: 0 },
};

/** 第 16、17 章共用：小火苗、箱子、铜钱、一点光走过的虚线、停在两军之间的车上 */
export function parts(K) {
  const { g, at, dawn, ell, fill, ink, light, path, ring, seg, sky } = K, G = gita(K);
  /** 一朵火苗，底在 (x, y)，高 h；wild 摇得多厉害 */
  const flame = (x, y, h, c, a = 1, now = 0, wild = 0.4) => { if (a <= 0.01 || h <= 0.5) return; const w = Math.sin(now * 2.6 + x) * h * 0.12 * wild, m = h * (1 + 0.1 * wild * Math.sin(now * 5.1 + x * 2)); light(x, y - h * 0.42, h * 0.24, c, 0.8 * a); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - h * 0.42, y - h * 0.2, x - h * 0.2, y - h * 0.62, x + w, y - m); g.bezierCurveTo(x + h * 0.2, y - h * 0.62, x + h * 0.42, y - h * 0.2, x, y); fill(`rgba(${c},${0.42 * a})`); ink(c, a, 1.1); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - h * 0.2, y - h * 0.24, x + w * 0.5, y - m * 0.56); g.quadraticCurveTo(x + h * 0.2, y - h * 0.24, x, y); fill(`rgba(255,244,214,${0.85 * a})`); };
  const coin = (x, y, r, a = 1) => { ell(x, y, r, r * 0.46); fill(`rgba(138,98,44,${a})`); ink(GOLD, a, 0.9); ell(x, y, r * 0.55, r * 0.22); ink(GOLD, 0.6 * a, 0.6); };
  /** 只有光晕、没有中间那个圆点的一团光 */
  const glow = (x, y, r, c, a) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 一条走过的路：f(k) 给出点，画到 k */
  const trail = (f, k, c, a = 1, n = 60, w = 1.3) => { if (k <= 0.01) return; const pts = []; for (let i = 0; i <= n * k; i++) pts.push(f(i / n)); if (pts.length > 1) { path(pts); g.setLineDash?.([1.5, 5]); ink(c, a, w); g.setLineDash?.([]); } };
  /** 车上近景的底：天、远山、两军、车板、放在车板上的弓、两点光 */
  const aboard = (now, { a = 0.92, k = 1 } = {}) => { sky(0.6); dawn(0.4); G.hills(120, L, R, 0.8); G.ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.65); G.cockpit(); G.gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) G.arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9); G.arjuna(150, 222, a, 8.5); G.krishna(276, 178, 1, 9 * k); for (let n = 0; n < 3; n++) ring(276, 178, 20 + n * 11 + ((now * 5) % 11), KRISHNA, 0.5 - n * 0.14, 1.1); };
  const sparks = (now, x, y, w, h, n, c, a = 1) => { for (let i = 0; i < n; i++) { const t = (now * (0.25 + RND[i] * 0.3) + RND[i + 40]) % 1; ell(x + (RND[i + 80] - 0.5) * w + Math.sin(now * 2 + i) * 4, y - t * h, 1.3 * (1 - t * 0.5), 1.3 * (1 - t * 0.5)); fill(`rgba(${c},${a * (1 - t)})`); } };
  /** 箱子，底在 (x, y)，宽 w；open 盖子掀开多少 */
  /** 藤编的箱子（以前包角带锁扣，像后代的宝箱）：方身，编纹，两边绳耳，盖子掀在后面 */
  const chest = (x, y, w, open, lid = '#5e4028') => at(x, y, 0, () => { const h = w * 0.5, b = w * 0.45, X = (u, v) => lerp(b, w / 2, v) * u; if (open > 0.05) { path([[-w / 2, -h], [-w / 2 + 5, -h - h * 0.5 * open], [w / 2 - 5, -h - h * 0.5 * open], [w / 2, -h]]); g.closePath(); fill('#241a2c'); ink('214,170,112', 0.9, 1.2); for (let n = 1; n < 9; n++) seg(-w / 2 + (n * w) / 9, -h, -w / 2 + 5 + (n * (w - 10)) / 9, -h - h * 0.5 * open, '214,170,112', 0.3, 0.7); }
    path([[-b, 0], [-w / 2, -h], [w / 2, -h], [b, 0]]); g.closePath(); fill(lid); ink('214,170,112', 1, 1.5); const R0 = 6, C0 = 12; for (let r = 0; r < R0; r++) for (let n = 0; n < C0; n++) if ((r + n) % 2) seg(X(-1 + (2 * (n + 0.1)) / C0, (r + 0.5) / R0), (-h * (r + 0.5)) / R0, X(-1 + (2 * (n + 0.9)) / C0, (r + 0.5) / R0), (-h * (r + 0.5)) / R0, '214,170,112', 0.6, h * 0.05); g.beginPath(); g.rect(-w / 2 - 2, -h - 2, w + 4, 5); fill('#7a5634'); ink('214,170,112', 1, 1.1); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * w * 0.48, -h * 0.78); g.quadraticCurveTo(e * w * 0.6, -h * 0.5, e * w * 0.47, -h * 0.42); ink('214,170,112', 1, 1.8); } });
  return { ...G, flame, glow, coin, trail, aboard, sparks, chest };
}

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, jar, light, path, rage, ring, seg, sky, dawn } = K;
  const { hills, ground, arjuna, krishna, dots, arrow, flag, flame, glow, coin, trail, aboard, sparks, chest } = parts(K);
  /** 一团灰紫的烟，绕着橙色的芯 */
  /** 一团打结的粗绳：乱绕，露一截绳头 */
  const knot = (x, y, r, seed, a = 1) => { if (a <= 0.02 || r < 1) return; const t = seed * 1.3; glow(x, y, r * 1.9, RAJAS, 0.35 * a); g.save(); g.globalAlpha = a; g.beginPath(); g.moveTo(x + r * 0.7, y + r * 0.6); g.bezierCurveTo(x + r * 1.5, y + r * 0.7, x + r * 1.1, y + r * 1.5, x + r * 2, y + r * 1.35); ink('206,128,72', 1, 2.2); ell(x, y, r, r * 0.92); fill('#7a4426'); ink('206,128,72', 1, 1.4); ell(x, y, r, r * 0.92); g.clip(); for (const [d, m, off] of [[t, 6, -1], [t + 1.25, 4, 0.1], [t + 2.5, 3, 0.25]]) at(x, y, d, () => { for (let n = 0; n < m; n++) { const v = r * (off + n * 0.3); g.beginPath(); g.moveTo(-r * 1.1, v - r * 0.1); g.quadraticCurveTo(0, v + r * 0.45, r * 1.1, v - r * 0.1); ink('52,28,24', 1, r * 0.3); g.beginPath(); g.moveTo(-r * 1.1, v - r * 0.1); g.quadraticCurveTo(0, v + r * 0.45, r * 1.1, v - r * 0.1); ink('214,140,80', 1, r * 0.17); } }); g.restore(); };
  const smoke = (x, y, r, now, a = 1, core = 1) => { for (let n = 0; n < 4; n++) { g.beginPath(); for (let q = 0; q <= 26; q++) { const t = (q / 26) * TAU, m = r * (0.55 + n * 0.17) * (1 + 0.16 * Math.sin(t * 3 + now * 1.4 + n * 2)); q ? g.lineTo(x + Math.cos(t) * m, y + Math.sin(t) * m) : g.moveTo(x + Math.cos(t) * m, y + Math.sin(t) * m); } g.closePath(); if (!n) fill(`rgba(50,42,72,${0.8 * a})`); ink(TAMAS, a * (1 - n * 0.2), 1.1); } if (core) light(x, y, r * 0.2, RAJAS, a); };

  return {
    // 车上：黑天开口，两种性情在他说的话里分开
    car({ s, now, p }) {
      aboard(now, { a: 1 });
      if (p.two > 0.02) { const t = ramp(s, 0.6, 3); for (const e of [-1, 1]) { const x = 200 + e * 62 * t, y = lerp(140, 62, t), c = e < 0 ? SATTVA : RAJAS; dots(276, 172, x, y, t, KRISHNA, 20); if (e < 0) { light(x, y, 7 * t, c, t); for (let n = 0; n < 3; n++) ring(x, y, 14 + n * 7, c, t * (0.7 - n * 0.2), 1); } else { smoke(x, y, 26 * t, now, t, 0); light(x, y, 6 * t, c, t); } } }
      if (p.gift > 0.02) { dots(262, 176, 164, 214, ramp(s, 0.2, 1.6), KRISHNA, 24); for (let n = 0; n < 26; n++) { const t = ramp(s, 0.9 + n * 0.08, 2.6 + n * 0.08), q = (n / 26) * TAU + now * 0.12, r = 25 + (n % 3) * 9; light(lerp(150 + (RND[n] - 0.5) * 420, 150 + Math.cos(q) * r, t), lerp(-30, 220 + Math.sin(q) * r * 0.72, t), 2.1, SATTVA, 0.95 * t); } }
    },
    // 二十六盏灯，照经文三节排成九、十一、六；地上的众生跟着亮
    lamps({ s, now, p }) {
      sky(0.8); hills(206, L, R, 0.6); ground(214); const N = [[9, 38], [11, 68], [6, 97]], lit = ramp(s, 0.2, 5.8) * 30; let i = 0;
      const wash = g.createRadialGradient(200, 112, 8, 200, 112, 170); wash.addColorStop(0, `rgba(${SATTVA},${0.24 * p.on})`); wash.addColorStop(1, `rgba(${SATTVA},0)`); g.fillStyle = wash; g.fillRect(20, -70, 360, 340);
      for (const [m, r] of N) { ell(200, 116, r, r * 0.86); ink(PALE, 0.28, 0.7); for (let n = 0; n < m; n++, i++) { const t = cl(lit - i), q = -Math.PI / 2 + (n / m) * TAU + r * 0.01, x = 200 + Math.cos(q) * r, y = 116 + Math.sin(q) * r * 0.86; g.beginPath(); g.moveTo(x - 6.4, y + 1); g.quadraticCurveTo(x, y + 8, x + 6.4, y + 1); g.closePath(); fill('#5a3428'); ink(GOLD, 0.95, 0.9); flame(x, y + 1.5, 13 * t, SATTVA, t, now, 0.25); } }
      light(200, 116, 8, SATTVA, 1); ring(200, 116, 15, SATTVA, 0.6, 1);
      for (let n = 0; n < 60; n++) { const x = -330 + n * 18 + RND[n] * 12, y = 224 + RND[n + 60] * 28, d = Math.abs(x - 200) / 420, t = cl(p.on * 2.2 - d * 2 - 0.2); light(x, y, 1.6 + RND[n + 9] * 1.5, t > 0.3 ? SATTVA : PALE, 0.3 + 0.65 * t); }
    },
    // 两份家当：左边一箱清亮的灯火，右边六团带烟的
    chests({ s, now, p }) {
      sky(0.6); hills(196, L, R, 0.6); ground(206); const t = p.on;
      glow(98, 160, 120, SATTVA, 0.3); chest(98, 238, 104, 1); chest(302, 238, 104, 1);
      for (let n = 0; n < 26; n++) { const k = cl(t * 1.6 - n * 0.02), r = n * 0.0385, x = 98 + (RND[n] - 0.5) * 100 * (0.35 + r * 0.65), y = lerp(184, 176 - r * 120, k); light(x, y + Math.sin(now + n) * 1.4, 2.7, SATTVA, 0.95); }
      for (let n = 0; n < 6; n++) { const k = ramp(s, 0.3 + n * 0.55, 1.6 + n * 0.55), x = 302 + [-34, 6, 40, -22, 22, 0][n], y = lerp(190, [160, 146, 164, 116, 104, 66][n], k); knot(x + Math.sin(now * 0.8 + n) * 1.4, y, 14 * k, n + 1, k); }
    },
    // 一边绳圈松开、往上走；一边越捆越紧
    apart({ s, now }) {
      sky(0.9); hills(206, L, R, 0.7); ground(214); const t = ramp(s, 0.4, 4.6);
      { const x = 112, y = lerp(188, 34, t); trail((k) => [x + Math.sin(k * 5) * 12 * k, 188 - 154 * k], t, SATTVA, 0.8); for (const [dx, dy] of [[-56, 226], [56, 226], [-34, 238], [34, 238]]) { seg(x + dx, dy + 6, x + dx * 0.98, dy - 9, GOLD, 1, 3); g.beginPath(); g.moveTo(x + dx, dy - 5); for (let q = 1; q <= 20; q++) { const k = q / 20; g.lineTo(x + dx * (1 - k * 0.8), lerp(lerp(dy - 5, 190, k), dy + 7 + Math.sin(k * 11 + dx) * 3.4 * k, t)); } ink(GOLD, 0.95, 1.7); } const lx = x + Math.sin(t * 5) * 12 * t; light(lx, y, 7.5, SATTVA, 1); glow(lx, y, 30 + 40 * t, SATTVA, 0.4); for (let n = 0; n < 12; n++) { const q = (n / 12) * TAU; seg(lx + Math.cos(q) * 15, y + Math.sin(q) * 15, lx + Math.cos(q) * (15 + (13 + (n % 2) * 12) * t), y + Math.sin(q) * (15 + (13 + (n % 2) * 12) * t), SATTVA, 0.75 * t, 1.1); } }
      // 右边：四根桩的绳子贴着地收紧，把他圈在当中，一道比一道紧（以前绳子绕在光外面，像灯笼）
      { const x = 288, y = 228, P = [[-56, 218], [56, 218], [-40, 246], [40, 246]]; glow(x, y, 60, RAJAS, 0.4); for (let n = 0; n < 4; n++) { const k = ramp(s, 0.3 + n * 0.8, 1.9 + n * 0.8), r = lerp(62, 17 + n * 5, k); g.beginPath(); for (let q = 0; q <= 40; q++) { const a = (q / 40) * TAU + n; g.lineTo(x + Math.cos(a) * (r + Math.sin(a * 3 + n) * 2.4), y + Math.sin(a) * (r + Math.sin(a * 2 + n) * 3) * 0.36); } ink('40,26,28', k, 4); ink(n % 2 ? '214,166,96' : '176,132,84', k, 2.2); }
        P.forEach(([dx, py], n) => { const e = Math.sign(dx), d = py < y ? -1 : 1, ex = x + e * lerp(46, 25, t), ey = y + d * lerp(10, 5, t); g.beginPath(); g.moveTo(x + dx, py - 5); g.quadraticCurveTo((x + dx + ex) / 2, (py + ey) / 2 + 9 * (1 - t), ex, ey); ink(GOLD, 1, 2); seg(x + dx, py + 6, x + dx * 0.98, py - 9, GOLD, 1, 3); }); light(x, y - 3, 9, RAJAS, 1 - 0.2 * t); }
    },
    // 他们眼里的世界：上面没有主宰，下面没有根基（看不见的用虚线留着）
    world({ s, now, p, B }) {
      const b = p.base, q = B.p.ruin ? ramp(s, 0.6, 5.4) : 0; sky(0.75 - 0.3 * q); hills(224, L, R, 0.5); ground(230);
      light(200, 14, 9, SATTVA, b); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; seg(200 + Math.cos(t) * 16, 14 + Math.sin(t) * 16, 200 + Math.cos(t) * 25, 14 + Math.sin(t) * 25, SATTVA, 0.8 * b, 1.1); } g.setLineDash?.([2, 4]); ring(200, 14, 11, PALE, 0.55 * (1 - b) * (1 - q), 1); for (const e of [-1, 1]) { seg(200 + e * 9, 26, 200 + e * 78, 104, b > 0.5 ? SATTVA : PALE, 0.4 * (1 - q), 0.9); }
      const post = () => { path([[176, 172], [182, 214], [160, 232], [240, 232], [218, 214], [224, 172]]); g.closePath(); }; post(); ink(PALE, 0.6 * (1 - b) * (1 - q), 1.1); g.setLineDash?.([]); g.globalAlpha = b; post(); fill('#22304f'); ink(GOLD, 1, 1.5); for (let n = 1; n < 5; n++) seg(178 + n * 8, 178, 176 + n * 9, 214, GOLD, 0.4, 0.7); g.globalAlpha = 1;
      const tilt = (1 - b) * (0.05 + 0.035 * Math.sin(now * 0.9)) * (1 - q), bob = (1 - b) * Math.sin(now * 1.1) * 4;
      at(200, 134 + bob, tilt, () => { for (let n = 0; n < 5; n++) { const x = -88 + n * 44, d = n - 2, fall = q * (14 + RND[n + 3] * 42 + Math.abs(d) * 6), under = [16, 34, 44, 32, 14]; at(x + d * 17 * q, fall, d * 0.16 * q + (n % 2 ? 0.12 : -0.1) * q, () => { const jag = [-22, 0, 22].map((u, m) => [u, 8 + under[cl(n + (m - 1) * 0.5, 0, 4) | 0] + (m === 1 ? 8 : 0)]); path([[-22, 0], [22, 0], ...jag.reverse()]); g.closePath(); fill('#2a2c48'); ink(GOLD, 1, 1.3); for (let m = 0; m < 5; m++) seg(-18 + m * 9, 5, -15 + m * 8, 6 + under[n] * 0.7, PALE, 0.32, 0.7);
          const dim = cl(1 - q * 1.5 + RND[n] * 0.3); if (n === 2) { for (const [mx, h, w] of [[-7, 40, 19], [9, 30, 16]]) { path([[mx - w, 0], [mx, -h], [mx + w, 0]]); g.closePath(); fill('#25355f'); ink(PALE, 0.95, 1.2); path([[mx - w * 0.28, -h * 0.72], [mx, -h], [mx + w * 0.28, -h * 0.72]]); ink(SATTVA, 1, 1.6); } } else if (n % 2) for (const u of [-11, 7]) { g.beginPath(); g.rect(u - 7, -13, 14, 13); fill('#1d2848'); ink(GOLD, 0.95, 1); path([[u - 9, -13], [u, -22], [u + 9, -13]]); g.closePath(); fill('#5a3140'); ink(GOLD, 0.95, 1); g.beginPath(); g.rect(u - 2.4, -9, 4.8, 5.4); fill(`rgba(255,214,130,${dim})`); } else for (const u of [-10, 4, 13]) { seg(u, 0, u, -11, PALE, 0.9, 1.2); ell(u, -15, 5, 7); fill('#24483f'); ink('142,200,170', 0.9 * (0.4 + 0.6 * dim), 1); } }); } });
      if (q > 0.01) { for (let n = 0; n < 26; n++) { const k = ramp(s, 0.1 + RND[n] * 1.6, 2 + RND[n] * 1.8), e = n % 2 ? 1 : -1, x = lerp(200 + e * (250 + RND[n + 5] * 160), 200 + e * (14 + RND[n + 30] * 128), k), y = lerp(236, 52 + RND[n + 60] * 140, k) + Math.sin(now * 3 + n) * 3; light(x, y, 3.2, RAJAS, 0.95); } sparks(now, 200, 190, 220, 130, 26, RAJAS, q); for (let n = 0; n < 5; n++) { g.beginPath(); for (let h = 0; h < 120; h += 8) g.lineTo(130 + n * 36 + Math.sin(h * 0.05 + now * 0.8 + n) * (3 + h * 0.09), 150 - h); ink(TAMAS, 0.7 * q, 1.8); } }
    },
    // 罐底是空的：倒进去多少，漏掉多少
    jar({ s, now, p }) {
      sky(0.55); hills(176, L, R, 0.6); ground(186); const body = (k = 1) => { g.beginPath(); g.moveTo(176, 66); g.lineTo(224, 66); g.lineTo(218, 82); g.bezierCurveTo(268 * k + 200 * (1 - k), 100, 262, 158, 222, 190); g.lineTo(178, 190); g.bezierCurveTo(138, 158, 132, 100, 182, 82); g.closePath(); };
      // 罐子吊着，底下是一个看不见底的坑
      for (const e of [-1, 1]) { seg(200 + e * 25, 68, 200 + e * 150, -420, '138,90,42', 1, 3); seg(200 + e * 25, 68, 200 + e * 150, -420, GOLD, 1, 1); } ell(200, 234, 112, 27); fill('#3a2f3c'); ink(GOLD, 1, 1.8); ell(200, 237, 102, 22); fill('#020308'); for (let n = 1; n < 6; n++) { ell(200, 236 + n * 2.4, 102 - n * 15, 21 - n * 3.4); ink(TAMAS, 0.7 - n * 0.11, 0.9); } for (let n = 0; n < 22; n++) { const q = (n / 22) * TAU; seg(200 + Math.cos(q) * 104, 235 + Math.sin(q) * 23, 200 + Math.cos(q) * 111, 234 + Math.sin(q) * 26.4, GOLD, 0.6, 0.9); }
      body(); fill('#2a1f34'); ink(GOLD, 1, 2.2); g.save(); body(); g.clip(); const w = g.createRadialGradient(200, 130, 4, 200, 130, 74); w.addColorStop(0, `rgba(${RAJAS},${0.4 * p.on})`); w.addColorStop(1, `rgba(${RAJAS},0)`); g.fillStyle = w; g.fillRect(120, 60, 160, 140); g.restore(); for (const y of [100, 106, 150]) { g.beginPath(); g.moveTo(y === 150 ? 146 : 150 - (y - 100), y); g.quadraticCurveTo(200, y + 13, y === 150 ? 254 : 250 + (y - 100), y); ink(GOLD, 0.5, 0.9); } ell(200, 66, 26, 6); fill('#120d1c'); ink(GOLD, 1, 1.8); g.beginPath(); g.moveTo(178, 190); g.lineTo(186, 184); g.lineTo(194, 191); g.moveTo(222, 190); g.lineTo(213, 184); g.lineTo(207, 191); ink(GOLD, 0.95, 1.4);
      for (let n = 0; n < 54; n++) { const t = (now * 0.24 + RND[n]) % 1, a = cl(ramp(s, 0, 1.6) * 2 - RND[n + 8]), y = lerp(-60, 270, t * (0.62 + 0.38 * t)), inn = cl((66 - y) / 90), x = 200 + (RND[n + 20] - 0.5) * (y < 66 ? 28 + inn * 260 : y < 184 ? 46 + 30 * Math.sin(((y - 66) / 118) * Math.PI) : 30); a > 0.05 && (n % 4 ? coin(x, y, 4.2, a * (y > 212 ? cl((250 - y) / 38) : 1)) : light(x, y, 2.6, n % 8 ? RAJAS : GOLD, a * (y > 212 ? cl((250 - y) / 38) : 1))); }
      const lx = 82; light(lx, 176, 7, RAJAS, 1); for (let n = 0; n < 8; n++) { const t = (now * 0.4 + n / 8) % 1; ell(lerp(lx, 186, t), 176 - 128 * Math.sin(t * Math.PI * 0.62), 1.8, 1.8); fill(`rgba(${RAJAS},${p.on * Math.sin(Math.PI * t)})`); } bale(44, 206, 34, 24); jar(322, 204, 30); jar(344, 208, 22); bale(372, 206, 32, 22);
    },
    // 上百条绳子，每一条那头是一个指望
    ropes({ s, now }) {
      sky(0.6); hills(214, L, R, 0.5); ground(222); const c = [200, 128];
      for (let n = 0; n < 100; n++) { const q = -Math.PI * 1.08 + (n / 99) * Math.PI * 1.16 + (RND[n] - 0.5) * 0.05, r = 104 + RND[n + 100] * 150, x = c[0] + Math.cos(q) * r * 1.35, y = c[1] + Math.sin(q) * r * 0.92, t = ramp(s, 0.1 + RND[n + 200] * 2.8, 1.5 + RND[n + 200] * 2.8), ex = c[0] + Math.cos(q) * 17, ey = c[1] + Math.sin(q) * 17, sag = (1 - t) * 26 + 4 + Math.sin(now * 1.4 + n) * 1.4; light(x, y, 1.9 + RND[n + 40] * 1.4, GOLD, 0.95); if (t > 0.02) { const px = lerp(x, ex, t), py = lerp(y, ey, t); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + px) / 2, (y + py) / 2 + sag, px, py); ink(n % 3 ? '176,132,84' : GOLD, 0.8, n % 3 ? 0.9 : 1.3); } }
      const k = ramp(s, 1.6, 5); light(c[0], c[1], 9.5, RAJAS, 1); for (let n = 0; n < 8; n++) { ell(c[0], c[1], 19 + (n % 3) * 1.5, 8 + n * 1.3, n * 0.8, 0, TAU * cl(k * 2 - n * 0.12)); ink(GOLD, 0.95, 1.7); }
      for (let row = 0; row < 7; row++) for (let n = 0; n < 13 - row * 1.8; n++) { const a = cl(k * 9 - row); coin(200 + (n - (12 - row * 1.8) / 2) * 11 + (RND[row * 13 + n] - 0.5) * 4, 250 - row * 6 - (1 - a) * 30, 6.4, a); }
    },
    // 已经到手的圈起来，还没到手的也先画上圈
    mine({ s, now }) {
      sky(0.6); hills(178, L, R, 0.7); ground(188); chest(84, 238, 62, 1); jar(38, 236, 40); bale(130, 240, 30, 24); bale(136, 218, 22, 18); for (let n = 0; n < 16; n++) coin(84 + (RND[n] - 0.5) * 46, 206 - RND[n + 20] * 12, 5); { const t = ramp(s, 0.1, 1.6); ell(88, 220, 78, 42, 0, 0, TAU * t); ink(RAJAS, 1, 2); }
      const x = 156, y = 176; light(x, y, 9, RAJAS, 1); for (let n = 0; n < 3; n++) ring(x, y, 16 + n * 7 + Math.sin(now * 3 + n) * 1.3, RAJAS, 0.55 - n * 0.14, 1);
      const far = [[236, 212, () => { jar(236, 226, 32); }], [292, 224, () => { chest(292, 238, 42, 0.8); }], [350, 210, () => { bale(350, 224, 34, 26); }], [262, 158, () => { g.beginPath(); g.rect(246, 150, 32, 20); fill('#1d2848'); ink(GOLD, 0.9, 1.1); path([[241, 150], [262, 133], [283, 150]]); g.closePath(); fill('#5a3140'); ink(GOLD, 0.9, 1.1); g.beginPath(); g.rect(258, 158, 8, 12); fill('rgba(255,214,130,0.9)'); }], [334, 152, () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(312 + n * 12, 142 - (n % 2) * 14, 11, 28 + (n % 2) * 14); fill('#1d2848'); ink(GOLD, 0.85, 1); g.beginPath(); g.rect(315 + n * 12, 150, 3.4, 4.6); fill('rgba(255,214,130,0.9)'); } }]];
      far.forEach(([a, b, draw], n) => { draw(); const t = ramp(s, 1.2 + n * 0.8, 2.6 + n * 0.8); if (t > 0) { const r = n > 2 ? 32 : 26; dots(x + 8, y, lerp(x, a, t), lerp(y, b, t), t, RAJAS, 30); g.setLineDash?.([4, 4]); g.lineDashOffset = -now * 9; ell(a, b, r, r * 0.86, 0, 0, TAU * cl(t * 1.6 - 0.6)); ink(RAJAS, 0.95, 1.6); g.setLineDash?.([]); } });
    },
    // 他越升越高，旁边的光一盏一盏只剩空圈
    lord({ s, now }) {
      sky(0.55); hills(188, L, R, 0.6); ground(198, '#1c1b2c'); const t = ramp(s, 0.4, 5), top = lerp(196, 82, t);
      const w = g.createRadialGradient(200, top - 14, 6, 200, top - 14, 60 + 110 * t); w.addColorStop(0, `rgba(${RAJAS},${0.5})`); w.addColorStop(1, `rgba(${RAJAS},0)`); g.fillStyle = w; g.fillRect(L, -200, R - L, 470);
      for (let n = 0; n < 7; n++) { const u = 26 + n * 9, y0 = lerp(238 - 0, top + 8 + n * 21, t); g.beginPath(); g.rect(200 - u, y0, u * 2, 400); fill(n % 2 ? '#33243c' : '#3d2a40'); ink(GOLD, 0.95, 1.3); for (let m = -u + 7; m < u; m += 11) seg(200 + m, y0 + 4, 200 + m, y0 + 17, GOLD, 0.3, 0.7); }
      light(200, top - 12, 7 + 9 * t, RAJAS, 1); at(200, top - 36 - 9 * t, 0, () => { g.scale(0.5 + 0.2 * t, 0.5 + 0.2 * t); g.beginPath(); g.ellipse(0, -3.5, 40, 9, 0, Math.PI, TAU); ink(GOLD, 0.8, 3); g.beginPath(); g.ellipse(0, -3.5, 40, 9, 0, 0, Math.PI); g.ellipse(0, 3.5, 40, 9, 0, Math.PI, 0, true); g.closePath(); fill('#a87c34'); ink(GOLD, 1, 1.8); for (let n = 1; n < 10; n++) { const q = (n / 10) * Math.PI; ell(Math.cos(q) * 40, Math.sin(q) * 9, 1.4, 1.4); fill('#ffe9b8'); } });
      for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (98 + Math.floor(n / 2) * 15 + RND[n] * 12), y = 212 + RND[n + 34] * 34, out = ramp(s, 0.3 + RND[n + 70] * 3.6, 0.9 + RND[n + 70] * 3.6), live = n % 9 === 4 ? 1 : 1 - out; light(x, y, 3.4, LAMP, live); if (out > 0.05 && live < 1) { ring(x, y, 4.4, PALE, 0.7 * out, 1); arrow(x + e * 9, y - 9, e > 0 ? 2.4 : 0.74, 0.42, out, RAJAS); } else if (n % 9 === 4) arrow(x + e * lerp(60, 26, out), y - lerp(50, 22, out), e > 0 ? 2.4 : 0.74, 0.5, out, RAJAS); }
    },
    // 网从上面罩下来，连人一起往泥里沉
    net({ s, now }) {
      sky(0.35); hills(150, L, R, 0.4); const mud = g.createLinearGradient(0, 160, 0, 270); mud.addColorStop(0, '#2a2338'); mud.addColorStop(1, '#0d0a14'); g.fillStyle = mud; g.fillRect(L - 300, 160, R - L + 600, 600); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = L; x <= R; x += 16) g.lineTo(x, 164 + n * 11 + Math.sin(x * 0.03 + now * 0.5 + n * 1.7) * (2 + n * 0.4)); ink(n % 2 ? TAMAS : '96,72,60', 0.7 - n * 0.05, 1); }
      const f = ramp(s, 0, 2.2), k = ramp(s, 2, 6), sink = 62 * k, P = [[-62, 14], [-30, -12], [4, 10], [36, -16], [66, 12]];
      for (const [dx, dy] of P) light(200 + dx * (1 - 0.25 * k) + Math.sin(now * 5 + dx) * 2 * (1 - k), 132 + dy + sink, 6.2, RAJAS, 1 - 0.35 * k);
      const pt = (u, v) => { const a = (u - 0.5) * 2, x0 = 200 + a * 190, y0 = -110 + v * 90, y1 = 92 + sink + v * 98 + a * a * 40 * (1 - v * 0.5) + Math.sin(u * 14 + now) * 1.6, x1 = 200 + a * lerp(66, 132, Math.sin(v * 1.9)) * (1 - 0.14 * k); return [lerp(x0, x1, f), lerp(y0, y1, f)]; };
      for (let n = 0; n <= 14; n++) { const a = [], b = []; for (let m = 0; m <= 14; m++) { a.push(pt(n / 14, m / 14)); b.push(pt(m / 14, n / 14)); } path(a); ink(GOLD, 0.8, 1.1); path(b); ink(GOLD, 0.8, 1.1); } for (let n = 0; n <= 14; n += 2) for (let m = 0; m <= 14; m += 2) { const [x, y] = pt(n / 14, m / 14); ell(x, y, 1.6, 1.6); fill(`rgba(${GOLD},0.95)`); } for (let n = 0; n <= 14; n += 2) { const [x, y] = pt(n / 14, 1); ell(x, y + 4, 2.6, 3.8); fill('#8a5a2a'); ink(GOLD, 1, 0.9); }
      const front = g.createLinearGradient(0, 214, 0, 262); front.addColorStop(0, 'rgba(22,17,32,0)'); front.addColorStop(1, `rgba(22,17,32,${0.92 * k})`); g.fillStyle = front; g.fillRect(L - 300, 214, R - L + 600, 400); for (let n = 0; n < 12; n++) { const t = (now * 0.22 + RND[n]) % 1; ring(80 + RND[n + 12] * 240, 256 - t * 44, 2 + RND[n + 30] * 4, TAMAS, 0.9 * (1 - t) * k, 1); }
    },
    // 每一个身体里都住着同一点青蓝；刺往外扎，也往自己里面扎
    within({ s, now, half }) {
      sky(0.55); hills(214, L, R, 0.5); ground(222, '#1c1b2c'); const O = [[200, 124, 40], [82, 78, 25], [322, 82, 25], [66, 182, 23], [336, 186, 23], ...(half > 285 ? [[-60, 120, 22], [460, 130, 22]] : [])], t = ramp(s, 1, 4.6);
      const body = ([x, y, r], hot) => { const w = g.createRadialGradient(x, y, r * 0.2, x, y, r); w.addColorStop(0, `rgba(${RAJAS},0.1)`); w.addColorStop(1, `rgba(${RAJAS},${hot ? 0.62 : 0.34})`); g.beginPath(); g.moveTo(x - r * 0.4, y - r * 0.94); g.bezierCurveTo(x - r * 1.35, y - r * 0.5, x - r * 1.2, y + r * 0.8, x - r * 0.42, y + r * 1.02); g.lineTo(x + r * 0.42, y + r * 1.02); g.bezierCurveTo(x + r * 1.2, y + r * 0.8, x + r * 1.35, y - r * 0.5, x + r * 0.4, y - r * 0.94); g.closePath(); g.fillStyle = w; g.fill(); ink(RAJAS, 1, hot ? 2 : 1.3); path([[x - r * 0.4, y - r * 0.94], [x - r * 0.34, y - r * 1.16], [x - r * 0.52, y - r * 1.32], [x + r * 0.52, y - r * 1.32], [x + r * 0.34, y - r * 1.16], [x + r * 0.4, y - r * 0.94]]); g.closePath(); fill('#3a2430'); ink(RAJAS, 1, hot ? 1.8 : 1.2); }; // 身体 = 陶罐，里面一点青蓝（以前是圈套圈，像眼睛）
      O.forEach((o, n) => body(o, !n)); const [cx, cy, cr] = O[0];
      for (const [x, y, r] of O.slice(1)) { const q = Math.atan2(y - cy, x - cx), d = Math.hypot(x - cx, y - cy); for (const u of [-1, 0, 1]) { const a0 = q + u * 0.2, far = d - r * (u ? 0.7 : 0.5), k = t, tx = cx + Math.cos(q) * far - Math.sin(q) * u * r * 0.62, ty = cy + Math.sin(q) * far + Math.cos(q) * u * r * 0.62, sx = cx + Math.cos(a0) * cr, sy = cy + Math.sin(a0) * cr, j = Math.sin(now * 7 + u * 3) * 1.4; path([[cx + Math.cos(a0 - 0.1) * cr, cy + Math.sin(a0 - 0.1) * cr], [lerp(sx, tx, k) + j, lerp(sy, ty, k)], [cx + Math.cos(a0 + 0.1) * cr, cy + Math.sin(a0 + 0.1) * cr]]); g.closePath(); fill(`rgba(${RAJAS},0.6)`); ink(RAJAS, 1, 1.1); } }
      for (const n of [0.3, 1.3, 2.6, 5.2, 6.6, 8.1, 9.4, 12.7]) { const q = (n / 14) * TAU, i = lerp(cr, 20 + (n * 7) % 9, t) + Math.sin(now * 6 + n) * 1.2; path([[cx + Math.cos(q - 0.09) * cr, cy + Math.sin(q - 0.09) * cr], [cx + Math.cos(q) * i, cy + Math.sin(q) * i], [cx + Math.cos(q + 0.09) * cr, cy + Math.sin(q + 0.09) * cr]]); g.closePath(); fill(`rgba(${RAJAS},0.7)`); ink(RAJAS, 1, 0.9); }
      for (const [x, y, r] of O) { glow(x, y + r * 0.3, r * 0.8, KRISHNA, 0.5); light(x, y + r * 0.3, r > 30 ? 6.4 : 4.6, KRISHNA, 1); }
    },
    // 一个胎接一个胎往下掉，离上面那点光越来越远
    births({ s, now }) {
      sky(0.85 ); hills(236, L, R, 0.5); ground(242, '#141224'); const M = 7, at0 = (n) => [200 + (n % 2 ? 1 : -1) * (30 + n * 9), 62 + n * 28], u = ramp(s, 0.3, 6.6) * (M - 1), i = Math.min(M - 2, Math.floor(u)), k = ease(u - i), [ax, ay] = at0(i), [bx, by] = at0(i + 1); const c = u > 3.6 ? TAMAS : RAJAS;
      krishna(200, lerp(22, 6, u / M), lerp(1, 0.75, u / M), lerp(8.4, 5, u / M)); for (let n = 0; n < 3; n++) ring(200, lerp(22, 6, u / M), 20 + n * 8, KRISHNA, 0.45 - n * 0.13, 0.9);
      for (let n = 0; n < M; n++) { const [x, y] = at0(n), a = cl(u - n + 1.2), here = Math.abs(u - n) < 0.4, r = 19 - n * 0.5; if (a <= 0) continue; for (let q = 0; q < 4; q++) { ell(x, y, r - q * 3.4, (r - q * 3.4) * 1.22, 0.25 * Math.sin(n * 2)); if (!q) fill('rgba(42,30,56,0.92)'); ink(n > 3 ? TAMAS : RAJAS, a * (here ? 1 : 0.62) * (1 - q * 0.2), q ? 0.8 : 1.6); } if (n) { const [px, py] = at0(n - 1); g.beginPath(); const d = x > px ? 1 : -1; g.moveTo(px + d * 20, py + 4); g.quadraticCurveTo(lerp(px, x, 0.5), py + 4, x - d * 18, y - 8); g.setLineDash?.([2, 4]); ink(PALE, a * 0.7, 1.1); g.setLineDash?.([]); } }
      light(lerp(ax, bx, k), lerp(ay, by, k) - Math.sin(k * Math.PI) * 5, lerp(6.4, 4.4, u / M), c === TAMAS ? '176,150,190' : RAJAS, lerp(1, 0.8, u / M));
    },
    // 三道门：缠人的欲望、带刺的愤怒、堆着钱的贪婪，门里都往下陷
    gates({ s, now, p }) {
      sky(0.55 + 0.35 * p.away); hills(188, L, R, 0.5); ground(200, '#1c1b2c'); const o = p.open, C = [RAJAS, RED, '176,140,92'];
      [72, 200, 328].forEach((x, n) => { const c = C[n], w = 40, h = 106; at(x, 214, 0, () => {
        const arch = (r, u = 0) => { g.beginPath(); g.moveTo(-r, u); g.lineTo(-r, -h + 40 - r); g.lineTo(r, -h + 40 - r); g.lineTo(r, u); g.closePath(); }; arch(w + 11, 6); fill('#2b2440'); ink(GOLD, 1, 1.6); g.beginPath(); g.rect(-w - 17, -h - 20, w * 2 + 34, 13); fill('#3a3052'); ink(GOLD, 1, 1.6); for (let m = -2; m <= 2; m++) seg(m * 20, -h - 20, m * 20, -h - 7, GOLD, 0.5, 0.9); for (const e of [-1, 1]) for (let m = 0; m < 5; m++) seg(e * w, -8 - m * 13, e * (w + 11), -8 - m * 13, GOLD, 0.6, 0.9);
        arch(w - 1); fill('#05040c'); g.save(); arch(w - 1); g.clip(); glow(0, -26, 90, c, 0.5 * o); for (let m = 0; m < 8; m++) { const t = (m / 8 + now * 0.05) % 1; ell(0, -6 - 44 * t, (w - 2) * (1 - t * 0.78), 17 * (1 - t * 0.7)); ink(c, (0.9 - t * 0.5) * o, 1.3); } if (n === 2) { for (let r = 0; r < 5; r++) for (let m = 0; m < 8 - r; m++) coin((m - (7 - r) / 2) * 10, -4 - r * 6, 6, cl(o * 1.4)); } g.restore();
        if (n === 0) for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q <= 50 * o; q++) { const y = 4 - q * 2.3; g.lineTo(e * (w + 5 + Math.sin(q * 0.42 + now * 0.7) * 8), y); } ink(c, 0.95, 1.8); for (let m = 0; m < 6 * o; m++) flame(e * (w + 6 + Math.sin(m * 3.4) * 8), -8 - m * 17, 11, c, o, now, 0.8); }
        if (n === 1) for (const e of [-1, 1]) { const X = (q) => e * (w + 5 + Math.sin(q * 0.36 + 1) * 5); g.beginPath(); for (let q = 0; q <= 50 * o; q++) g.lineTo(X(q), 4 - q * 2.2); ink(c, 0.95, 2.2); for (let m = 1; m < 12 * o; m++) { const q = m * 4.2, y = 4 - q * 2.2, d = m % 2 ? 1 : -1, l = 8 + 2 * Math.sin(now * 3 + m); path([[X(q), y + 3], [X(q) + d * l, y - 5], [X(q), y - 3]]); g.closePath(); fill(`rgba(${c},0.9)`); } } // 带刺的藤缠着门柱
        if (p.away > 0.02) { const t = p.away; g.save(); arch(w - 1); g.clip(); for (const e of [-1, 1]) { g.beginPath(); g.rect(e > 0 ? lerp(w, 0, t) : -w - lerp(0, 0, t) - w * (1 - t) , -h, w, h + 2); fill('#1a1a30'); ink(PALE, 0.8, 1.2); for (let m = 1; m < 5; m++) { const u = (e > 0 ? lerp(w, 0, t) : -w - w * (1 - t)) + m * 8; seg(u, -h, u, 0, PALE, 0.28, 0.7); } } g.restore(); }
      }); if (o > 0.5) for (let m = 0; m < 6; m++) { const t = (now * 0.3 + m / 6) % 1; ell(lerp(200, x, t), lerp(236, 206, t), 1.6, 1.6); fill(`rgba(${c},${Math.sin(Math.PI * t) * o})`); } });
      const u = p.away, f = (k) => [200 + 64 * Math.max(0, Math.sin(Math.min(1, k) * Math.PI)) ** 0.25, 238 - 218 * k]; trail(f, u, SATTVA, 0.95, 70, 1.6); const [x, y] = f(u); light(x, y, 6.4, LAMP, 1); if (u > 0.02) { const [tx, ty] = [200, 20]; light(tx, ty, 7.5 * u, SATTVA, u); for (let n = 0; n < 12; n++) { const q = (n / 12) * TAU; seg(tx + Math.cos(q) * 14, ty + Math.sin(q) * 14, tx + Math.cos(q) * (22 + (n % 2) * 8), ty + Math.sin(q) * (22 + (n % 2) * 8), SATTVA, 0.8 * u, 1.1); } }
    },
    // 圆满、快乐、至高的归宿都在前头；他绕来绕去，一个也没走到
    adrift({ s, now }) {
      sky(0.8); hills(128, L, R, 0.8); ground(138); const t = ramp(s, 0.2, 5.8);
      for (const [x, y, r] of [[128, 44, 6], [208, 18, 8], [290, 50, 6]]) { light(x, y, r, SATTVA, 0.95); for (let n = 0; n < 8; n++) { const q = (n / 8) * TAU; seg(x + Math.cos(q) * r * 1.9, y + Math.sin(q) * r * 1.9, x + Math.cos(q) * r * 3, y + Math.sin(q) * r * 3, SATTVA, 0.65, 1); } }
      const f = (k) => [200 + Math.sin(k * 13) * (112 - k * 20) + Math.sin(k * 29) * 22, 200 + Math.cos(k * 17 + 0.4) * 34 + Math.sin(k * 7) * 14]; const pts = []; for (let n = 0; n <= 240 * t; n++) pts.push(f(n / 240)); if (pts.length > 1) { path(pts); ink(RAJAS, 0.28, 7); path(pts); ink(RAJAS, 0.95, 1.5); }
      const [x, y] = f(t); light(x, y, 7, RAJAS, 1); for (let n = 0; n < 7; n++) { const q = (n / 7) * TAU + now * 0.5; seg(x + Math.cos(q) * 12, y + Math.sin(q) * 12, x + Math.cos(q) * 17, y + Math.sin(q) * 17, RAJAS, 0.7, 1.1); }
      for (let n = 0; n < 40; n++) { const gx = L + n * 32 + RND[n] * 20, gy = 152 + RND[n + 40] * 100; for (const d of [-3, 0, 3]) seg(gx, gy, gx + d, gy - 5 - RND[n + 9] * 4, PALE, 0.35, 0.7); }
    },
    // 一把铺在两军之间的尺，一格一格量过去，从脚下一直到天边
    cord({ s, now }) {
      sky(0.6); dawn(0.5); const V = [200, 118]; hills(V[1] + 2, L, R, 0.8); g.fillStyle = '#231f2e'; g.fillRect(L - 300, V[1], R - L + 600, 600); for (let n = 1; n < 14; n++) seg(L - 300, V[1] + n * n * 0.9, R + 300, V[1] + n * n * 0.9, PALE, 0.16, 0.7);
      for (const e of [-1, 1]) for (let r = 0; r < 6; r++) for (let n = 0; n < 22; n++) { const y = 132 + r * 13, x = 200 + e * (44 + r * 17 + n * (15 + r * 3)); if (r % 2 === 0 && n % 5 === 1) flag(x, y, 15 + r * 3, e < 0 ? LAMP : RED, now + n, 0, 0.6 + r * 0.08); else light(x, y, 1.6 + r * 0.28, e < 0 ? LAMP : RED, 0.75); }
      const t = ramp(s, 0.2, 2.8), Y = (k) => V[1] + 142 * (1 - k) ** 2.1, y1 = Y(t); const W = (y) => lerp(1.6, 34, cl((y - V[1]) / 172)); path([[200 - W(290), 290], [200 - W(y1), y1], [200 + W(y1), y1], [200 + W(290), 290]]); g.closePath(); fill('#5a4630'); ink(GOLD, 1, 1.7);
      for (let n = 0; n <= 26; n++) { const k = n / 24 - 0.08; if (k > t) break; const y = V[1] + 142 * Math.max(0, 1 - k) ** 2.1, w = W(y), big = n % 5 === 0; seg(200 - w, y, 200 + w * (big ? 1 : -0.25), y, big ? SELF : GOLD, 1, lerp(2, 0.6, cl(k))); }
      light(200, 96, 9 * t, SATTVA, t); for (let n = 0; n < 16; n++) { const q = Math.PI * (1 + n / 15); seg(200 + Math.cos(q) * 18, 100 + Math.sin(q) * 18, 200 + Math.cos(q) * (28 + (n % 2) * 14) * t, 100 + Math.sin(q) * (28 + (n % 2) * 14) * t, SATTVA, 0.7 * t, 1.1); }
      const w = ramp(s, 2.4, 6), k = lerp(0.1, 0.46, w), z = lerp(1, 0.62, w); arjuna(200, Y(k) - 10 * z, 1, 9 * z); for (let n = 0; n < 2; n++) ring(200, Y(k) - 10 * z, (17 + n * 8) * z, GOLD, 0.6 - n * 0.2, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
