// 《历代志下》第 19 章故事版的画面：约沙法平安回家受了责备，走遍各地，一城一城设立审判官。
// 光：约沙法 = 蓝加窄金额带，先见耶户 = 杏黄，审判官 = 淡金绿，祭司 = 近白，利未人 = 亮蓝白，族长 = 淡橙，百姓 = 蓝白。上帝只有从上面来的金光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEVI, PRIEST, RND, WOOD, judah } from './2chronicles-10.js';
import { AHAB, JEHOSHAPHAT } from './1kings-17.js';

const JEHU = '255,206,140', JUDGE = '214,232,150', HEAD = '250,206,160';

export const BEATS = [
  { at: '约沙法平平安安回到', set: 'home', dur: 7.5, p: {} },
  { at: '先见耶户出来迎着他', set: 'rebuke', dur: 8, p: {} },
  { at: '在你身上也找到了好事', set: 'good', dur: 8, p: {} },
  { at: '从最南边的别是巴', set: 'out', dur: 8.5, p: {} },
  { at: '一城一城地设立了审判官', set: 'judges', dur: 8, p: {} },
  { at: '你们审判不是替人', set: 'gate', dur: 8, p: {} },
  { at: '也不收贿赂', set: 'bribe', dur: 8, p: {} },
  { at: '他也从利未人', set: 'chosen', dur: 7.5, p: {} },
  { at: '各城送来的案子', set: 'cases', dur: 8, p: {} },
  { at: '由大祭司亚玛利雅管', set: 'heads', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, fill, g, ink, seg } = K;
  const S = judah(K), { above, ashlar, box, chariot, curve, day, fade, fort, haze, jeru, king, land, mob, one, parch, pts, road, sack, seat, shape, solTemple, spear, tower, vision, who, words } = S;
  const jeho = (x, y, r, now, a = 1) => king(x, y, r, now, JEHOSHAPHAT, a);
  const green = (y, c = '#2a4a42') => { g.fillStyle = c; g.fillRect(L, y, R - L, 400); };
  /** 天平：木架、横杆、两个浅铜盘；tip = 往哪边沉（-1..1），w0 / w1 = 两边盘子上的银块 */
  const scales = (x, y, k, tip, w0 = 0, w1 = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-16, 0], [0, -5, 16, 0]]); g.closePath(); fill('#5c4028'); ink(WOOD, 1, 1.4); seg(0, -3, 0, -84, '40,26,18', 1, 6); seg(0, -3, 0, -84, WOOD, 1, 3.6); at(0, -82, tip * 0.24, () => { seg(-46, 0, 46, 0, '40,26,18', 1, 5.4); seg(-46, 0, 46, 0, WOOD, 1, 3.2); }); for (const [e, w] of [[-1, w0], [1, w1]]) { const a = tip * 0.24, X = e * 46 * Math.cos(a), Y = -82 + e * 46 * Math.sin(a); for (const d of [-13, 13]) seg(X, Y, X + d, Y + 40, GOLD, 0.9, 1); shape([[X - 16, Y + 40], [X, Y + 51, X + 16, Y + 40]]); g.closePath(); fill('#9a6438'); ink('255,222,160', 1, 1.4); for (let n = 0; n < w; n++) { S.shape([[X - 8 + n * 5, Y + 41], [X - 6 + n * 5, Y + 33], [X + n * 5, Y + 34], [X + 1 + n * 5, Y + 41]]); g.closePath(); fill('#aab4cc'); ink('244,248,255', 1, 0.9); } } });
  const cityGate = (now) => { day(0.55); land(150); ashlar(L, 240, 196, 9, 12, 2, 2.2); ashlar(352, R, 196, 9, 12, 5, 2.2); tower(240, 197, 42, 132); tower(352, 197, 42, 132); g.fillStyle = '#141a30'; g.fillRect(261, 104, 70, 92); box(255, 96, 82, 10, '#6a4a2e', WOOD, 1, 1.3); g.fillStyle = '#4a3f38'; g.fillRect(L, 197, R - L, 400); seg(L, 197, R, 197, '214,184,140', 0.9, 1.3); };
  return {
    home({ now, s }) {
      day(0.3); land(150); const t = ramp(s, 0, 6.4), k = ramp(s, 4, 7); jeru(270, 192, 0.9, now, { lit: lerp(0.4, 1, k) }); const P = curve([-60, 236], [60, 270], [180, 262], [268, 214]); road(P, 34, 16, 0.8); for (let n = 7; n >= 0; n--) { const q = cl(t * 1.12 - n * 0.045) * 0.97, [x, y] = P(q), z = lerp(1, 0.66, q); if (n) { one(x, y - 6 + (n % 2) * 6, LAMP, 5.6 * z, 1, now); if (n % 3 === 1) spear(x + 4, y, 30 * z, 1); } else jeho(x, y - 10, 13 * z, now); } S.olive(60, 180, 0.9, now); S.olive(110, 172, 0.7, now);
    },
    rebuke({ now, s }) {
      day(0.15); land(150); jeru(340, 184, 0.5, now, { lit: 0.8 }); who(lerp(330, 236, ramp(s, 0, 2)), 226, 12.5, now, JEHU); const k = ramp(s, 3.6, 6.6); haze(110, 226, 80, 60, k, '255,120,90'); jeho(110, 228, 14, now, 1 - 0.25 * k); words(228, 218, 126, 216, JEHU, now, ramp(s, 1.8, 2.8), 18, 26); vision(150, 92, 116, 50, ramp(s, 2.4, 3.8), () => { g.fillStyle = '#3a2434'; g.fillRect(20, 112, 270, 60); one(74, 90, AHAB, 6, 1, now); chariot(77, 118, 0.58, now, { run: 1, c: '#4a3a5c', line: '206,190,240' }); one(178, 90, JEHOSHAPHAT, 6, 1, now); chariot(181, 118, 0.58, now, { run: 1, c: '#2c4068', line: '170,200,255' }); }); // 他想起和亚哈并排上阵的那天
    },
    good({ now, s }) {
      day(0.4); land(150); green(152); const c = ramp(s, 0.6, 2.8), k = ramp(s, 3, 6.6); for (const [x, d] of [[44, 0], [84, 0.6]]) { const q = ramp(s, 0.6 + d, 2.4 + d); box(x - 4, 206, 8, 12, '#5c4028', WOOD, 1, 1.2); at(x, 206, 1.44 * q * q, () => { seg(0, 0, 0, -62, '40,26,18', 1, 9); seg(0, 0, 0, -62, WOOD, 1, 6); for (const v of [-20, -40]) seg(-4, v, 4, v - 3, '80,52,34', 1, 1.2); }); } above(236, k, now); haze(236, 216, 110, 80, k, JEHOSHAPHAT); jeho(236, 218, lerp(12, 17, k), now); haze(236, 218, 22, 20, k, '255,250,226'); who(330, 230, 11, now, JEHU); S.tufts(240, 30, now, Math.floor(30 + 110 * c));
    },
    out({ now, s }) {
      day(0.55); land(96); const q0 = g.createLinearGradient(0, 98, 0, 280); q0.addColorStop(0, '#2a4a42'); q0.addColorStop(0.55, '#3a4a3c'); q0.addColorStop(1, '#5a4a38'); g.fillStyle = q0; g.fillRect(L, 98, R - L, 500); for (const [x, w, top] of [[60, 80, 78], [180, 100, 66], [310, 90, 74]]) S.hill(x, top, w, 118, '#2c5046'); jeru(290, 178, 0.4, now, { lit: 1 }); const P = curve([90, 266], [330, 250], [40, 170], [176, 114]); road(P, 26, 8, 0.8); const V = [[60, 248, 0.05], [190, 236, 0.28], [104, 196, 0.55], [214, 160, 0.72], [96, 130, 0.92]], t = ramp(s, 0.2, 7.4); V.forEach(([x, y, u], n) => { const q = ramp(t, u, u + 0.12), z = lerp(0.44, 0.3, n / 4); S.house(x, y, z, now, { lit: 0.2 + 0.8 * q }); S.house(x + 24 * z * 2, y + 5, z * 0.9, now, { lit: 0.2 + 0.8 * q }); for (let m = 0; m < 6; m++) one(x + 8 + RND[n * 6 + m] * 40, y + 10 + RND[n * 6 + m + 40] * 8, LAMP, 3.8, 0.4 + 0.6 * q, now); haze(x + 20, y, 46, 26, 0.8 * q); }); const [x, y] = P(t), z = lerp(1, 0.6, t); jeho(x, y - 9, 12.5 * z, now); one(x - 14 * z, y - 2, LEVI, 5.4 * z, 1, now); one(x + 14 * z, y - 1, LAMP, 5.4 * z, 1, now); // 从南边的旷野一直走到北边的山
    },
    judges({ now, s }) {
      day(0.4); land(130); green(132, '#2a3048'); jeru(200, 176, 0.5, now, { lit: 1 }); const C = [[62, 190], [338, 186], [110, 246], [292, 244], [200, 266]]; C.forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 1.1, 1.8 + n * 1.1); fort(x, y, 0.62, 1, now, 0.35 + 0.65 * q); haze(x, y, 60, 34, q, JUDGE); if (q > 0) { const X = lerp(200, x - 26, q), Y = lerp(204, y + 4, q); one(X, Y, JUDGE, 7.4, 1, now); } one(x + 14, y + 8, LAMP, 4.8, 0.9, now); one(x + 26, y + 4, LAMP, 4.8, 0.9, now); }); jeho(200, 200, 12, now);
    },
    gate({ now, s }) {
      cityGate(now); const k = ramp(s, 2.6, 6); above(150, k, now, -60); haze(150, 206, 130, 76, k); seat(150, 240, 1.3); who(150, 192, 12.5, now, JUDGE); for (const [x, d, c] of [[78, 0, LAMP], [222, 0.6, '236,200,190']]) { who(lerp(x < 150 ? -30 : 430, x, ramp(s, d, 2.4 + d)), 240, 9, now, c); } mob([[36, 252], [56, 262], [254, 258], [276, 250], [300, 262]], now, { r: 5.4 }); S.motes(150, 70, 6, 120, 1.25, 1.9, now, k, { n: 26 });
    },
    bribe({ now, s }) {
      cityGate(now); const a = ramp(s, 0.4, 2.6), b = ramp(s, 3.4, 5.6), x = lerp(lerp(330, 214, a), 344, b); who(62, 212, 13, now, JUDGE); scales(150, 256, 1.05, 0.7 * a * (1 - b)); who(204, 250, 7, now, LAMP, 0.95); who(x + 24, 246, 10, now, '236,190,150', 1 - 0.3 * b); at(x, 260, 0, () => { sack(0, 0, 1.05); }); haze(62, 212, 70, 50, b, JUDGE); haze(204, 250, 40, 30, b); // 一袋银子推过来，又原样退回去，天平是平的
    },
    chosen({ now, s }) {
      S.courtyard(now, { y: 178, k: 1.08, lit: 1, dayK: 0.4 }); jeho(200, 206, 13.5, now); [[78, LEVI, 0], [200, PRIEST, 1], [322, HEAD, 2]].forEach(([cx, c, m]) => { for (let n = 0; n < 9; n++) { const q = ramp(s, 0.2 + m * 1.1 - 0.4 + n * 0.1, 1.2 + m * 1.2 + n * 0.1), x = cx - 42 + (n % 5) * 18 + (n > 4 ? 8 : 0) + RND[n + m * 9] * 16, y = (n > 4 ? 262 : 240) + RND[n + 20 + m * 9] * 14 + (m === 1 ? 4 : 0); if (q > 0) one(lerp(x + (m - 1 || 0) * 200, x, q), lerp(y + (m === 1 ? 50 : 0), y, q), c, 6.4, q, now); } haze(cx, 254, 70, 34, ramp(s, 2 + m * 1.3, 3.4 + m * 1.3), c); });
    },
    cases({ now, s }) {
      day(0.35); land(140); solTemple(200, 188, 0.82, now, 1); const D = [[60, 1], [340, -1]]; for (let n = 0; n < 8; n++) one(144 + n * 16, 206 + (n % 2) * 5, [LEVI, PRIEST, HEAD][n % 3], 6.4, 1, now); for (const [x0, e] of D) { road((q) => [lerp(e > 0 ? -60 : 460, 200 - e * 30, q), lerp(262, 226, q)], 26, 14, 0.7); const t = ramp(s, 0.2, 5); for (let n = 0; n < 6; n++) { const q = cl(t * 1.2 - n * 0.09); if (q <= 0) continue; one(lerp(e > 0 ? -60 : 460, x0 + e * 62 - e * n * 21, q), lerp(262, 236 + n * 4, q), n ? LAMP : '236,200,190', 5.8, 1, now); } } const k = ramp(s, 3.6, 5.4); fade(k, () => { S.sword(70, 268, 1.25, 1.5); parch(322, 266, 54, 20, -0.03, 1); }); haze(200, 212, 120, 40, ramp(s, 4.6, 7));
    },
    heads({ now, s }) {
      S.courtyard(now, { y: 176, k: 1.06, lit: 1, dayK: 0.35 }); const k = ramp(s, 3, 6.6), a = ramp(s, 0.2, 2.4); above(200, k, now); jeho(200, 200, 12.5, now); who(lerp(200, 104, a), lerp(200, 218, a), 12, now, PRIEST); who(lerp(200, 296, a), lerp(200, 226, a), 12, now, HEAD); S.altar(48, 242, 0.5, now, 1); box(326, 232, 44, 6, '#6a4a2e', WOOD, 1, 1.2); parch(348, 226, 34, 11, 0, 1); for (let n = 0; n < 20; n++) { const x = 36 + n * 17 + RND[n] * 6, y = 254 + RND[n + 30] * 16; one(x, y, LEVI, lerp(4.4, 6, k), lerp(0.6, 1, k), now); } haze(200, 240, 200, 50, 0.7 * k);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
