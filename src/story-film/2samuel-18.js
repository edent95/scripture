// 《撒母耳记下》第 18 章故事版的画面：以法莲的树林、大橡树、两个跑来报信的人。
// 光照第 13 到 17 章：大卫 金加窄金带，约押 紫红，亚比筛 嫩绿，以太 珊瑚红，押沙龙 橙红，亚希玛斯 浅黄绿；另有古示人 = 棕金。跟随押沙龙的兵 = 浅橙。
// 打仗只画光点散开、变成空圈；押沙龙的死只画骡子自己走掉、树叶里一点光灭了、后来一堆石头。上帝不画样子。方位：玛哈念城在右（东），树林在左。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABISHAI } from './1samuel-26.js';
import { ABSALOM, EARTH, JOAB, STONE, WOOD } from './2samuel-13.js';
import { AHIMAAZ, ITTAI, flight } from './2samuel-15.js';

export const CUSHITE = '206,156,96';
const REBEL = '240,170,130', SILVER = '222,230,244', LEAF = '96,150,110';
const RND = (() => { const r = seeded(2218); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '大卫把军队分成三份', set: 'three', dur: 7.5, p: {} },
  { at: '现在你抵得上我们一万人', set: 'stay', dur: 7.5, p: {} },
  { at: '王就站在城门旁边', set: 'march', dur: 8, p: {} },
  { at: '他吩咐三位将领', set: 'gently', dur: 7.5, p: {} },
  { at: '两边在以法莲的树林里打了起来', set: 'battle', dur: 7.5, p: {} },
  { at: '那一天树林吞吃的人', set: 'forest', dur: 8, p: {} },
  { at: '押沙龙骑着骡子', set: 'mule', dur: 8.5, p: {} },
  { at: '十舍客勒银子和一条腰带', set: 'silver', dur: 7, p: {} },
  { at: '就是我手掌上称着一千银子', set: 'thousand', dur: 7.5, p: {} },
  { at: '约押不肯再等', set: 'dark', dur: 8, p: {} },
  { at: '约押吹响角号', set: 'horn', dur: 7.5, p: {} },
  { at: '在上面堆起一大堆石头', set: 'stones', dur: 8, p: {} },
  { at: '在王谷里为自己立过一根石柱', set: 'pillar', dur: 7.5, p: {} },
  { at: '今天你不是报信的人', set: 'nottoday', dur: 7, p: {} },
  { at: '亚希玛斯走平原那条路', set: 'race', dur: 8.5, p: {} },
  { at: '大卫坐在里外两道城门之间', set: 'gates', dur: 7.5, p: {} },
  { at: '看，又有一个人独自在跑', set: 'watch', dur: 7.5, p: {} },
  { at: '亚希玛斯喊着说', set: 'peace', dur: 7, p: {} },
  { at: '王叫他站到一边', set: 'aside', dur: 7.5, p: {} },
  { at: '古示人也到了', set: 'answer', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = flight(K), { box, curve, david, dots, drop, fade, haze, hill, joab, land, man, oak, olive, one, out, prints, road, rock, say, shape, shofar, tufts, wisp } = S;
  const who = (c) => (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, c); one(x, y, c, r, a, now); };
  const abishai = who(ABISHAI), ittai = who(ITTAI), ahimaaz = who(AHIMAAZ), cushite = who(CUSHITE), absalom = who(ABSALOM);
  /** 石头堆（照 1samuel-31） */
  const cairn = (x, y, n = 1) => { const Q = [[-34, 0, 11, 8], [-15, 2, 12, 9], [6, 1, 12, 8], [27, 1, 12, 9], [43, 3, 7, 5], [-46, 3, 6, 4], [-25, -12, 11, 8], [-4, -13, 12, 8], [17, -12, 11, 8], [-14, -24, 10, 7], [7, -25, 11, 7], [-2, -35, 8, 6]]; Q.forEach(([u, v, w, h], m) => { const k = cl(n * Q.length - m); if (k <= 0.05) return; at(x + u, y + v - (1 - k) * 12, (RND[m] - 0.5) * 0.5, () => fade(k, () => { shape([[-w, h * 0.5], [-w, -h * 0.6], [-w * 0.4, -h], [w * 0.5, -h * 0.9], [w, -h * 0.2], [w * 0.9, h * 0.6], [w * 0.2, h], [-w * 0.6, h * 0.9]]); g.closePath(); fill(m % 3 ? '#46506c' : '#565e78'); ink(STONE, 0.95, 1.1); seg(-w * 0.5, -h * 0.4, w * 0.2, -h * 0.6, STONE, 0.4, 0.8); })); }); };
  const spear = (x, y) => seg(x + 5, y + 8, x + 6, y - 24, '206,150,96', 0.95, 1.4);
  /** 跑的时候一上一下 */
  const hop = (now, on = 1) => Math.abs(Math.sin(now * 7)) * 5 * on;
  /** 一片叶子 */
  const leaf = (x, y, r, a = 1) => at(x, y, r, () => { shape([[-5, 0], [0, -4, 5, 0], [0, 4, -5, 0]]); g.closePath(); fill(`rgba(60,104,82,${a})`); ink(LEAF, a, 0.9); });
  /** 大橡树：k = 1 时约 230 高，叶子一团一团；底在 (x, y)。front 画挡在光前面的几团 */
  const CROWN = [[-92, -150, 44, 32], [-50, -182, 50, 36], [6, -196, 56, 36], [62, -180, 50, 36], [98, -146, 42, 30], [-58, -134, 46, 28], [58, -132, 46, 28], [0, -156, 60, 34]];
  const clump = ([a, b, w, h], m) => { shape([[a - w, b + h * 0.3], [a - w * 1.05, b - h * 0.7, a - w * 0.4, b - h * 0.8], [a, b - h * 1.25, a + w * 0.45, b - h * 0.78], [a + w * 1.08, b - h * 0.6, a + w, b + h * 0.3], [a + w * 0.7, b + h, a + w * 0.2, b + h * 0.7], [a - w * 0.3, b + h * 1.1, a - w * 0.6, b + h * 0.66], [a - w, b + h * 0.7, a - w, b + h * 0.3]]); g.closePath(); fill(m % 2 ? '#1f4238' : '#254c3e'); ink(LEAF, 0.85, 1.3); for (let n = 0; n < 12; n++) { const u = a + (RND[n + m * 17] - 0.5) * w * 1.4, v = b + (RND[n + m * 17 + 200] - 0.5) * h; shape([[u - 4, v], [u, v - 4, u + 4, v]]); ink(LEAF, 0.55, 0.9); } };
  const great = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-30, 0], [-12, -20, -16, -70], [-20, -104, -76, -130], [-70, -138], [-20, -122, -6, -104], [-4, -140, -10, -170], [8, -170], [8, -130, 12, -104], [30, -124, 74, -136], [78, -128], [26, -104, 18, -68], [14, -20, 34, 0]]); g.closePath(); fill('#4a3a30'); ink(WOOD, 1, 1.6); for (const e of [-7, 1, 8]) { shape([[e, -8], [e - 4, -44, e + 2, -90]]); ink(WOOD, 0.5, 1); } CROWN.forEach((c, m) => clump([c[0] + Math.sin(now * 0.7 + m) * 1.4, c[1], c[2], c[3]], m)); });
  /** 树林：许多棵橡树，远的在前面画 */
  const woods = (now, L0, dim = 1) => L0.forEach(([x, y, k]) => fade(dim, () => oak(x, y, k, now)));
  /** 城门近看：里外两道门，中间一段过道；城墙顶是平的 */
  const wall = (x0, x1, y, rows, seed = 0) => { for (let r = 0; r < rows; r++) for (let q = x0, n = 0; q < x1; n++) { const w = Math.min(x1 - q, 18 + RND[(n * 13 + r * 29 + seed) % 900] * 16); if (w < 4) break; g.beginPath(); g.roundRect(q, y - (r + 1) * 14, w - 1, 13.2, 4.5); fill((n + r) % 2 ? '#39425f' : '#434d6c'); ink(STONE, 0.7, 0.9); q += w; } };
  const portal = (x, y, w, h, lit) => { box(x - w / 2, y - h, w, h, '#0a1022'); const q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, `rgba(196,140,76,${0.7 * lit})`); q.addColorStop(1, `rgba(255,226,158,${lit})`); box(x - w / 2, y - h, w, h, q); for (const e of [-1, 1]) box(x + e * w / 2 - 6, y - h - 2, 12, h + 2, '#6a4a30', WOOD, 1, 1.5); box(x - w / 2 - 16, y - h - 13, w + 32, 13, '#7a5838', WOOD, 1, 1.6); };
  const bits = (x, y, n, k) => { for (let m = 0; m < n; m++) at(x + (m % 5) * 13 - 26 + (Math.floor(m / 5) % 2) * 5, y - Math.floor(m / 5) * 9, RND[m] * 2, () => { path([[-6 * k, 1], [-3 * k, -4 * k], [4 * k, -3.4 * k], [6 * k, 2 * k], [0, 4.4 * k]]); g.closePath(); fill('#a8b2c8'); ink(SILVER, 1, 1.1); }); };
  return {
    three({ now, s }) {
      S.day(0.4); land(156); S.town(340, 170, 0.74, now, 0.8); david(306, 200, 11.5, now); const t = ramp(s, 1.4, 6.4); [[JOAB, 178, -1], [ABISHAI, 222, 0], [ITTAI, 266, 1]].forEach(([c, y, e], m) => { const Y = lerp(222, y + 8, t); for (let n = 0; n < 24; n++) { const x = lerp(236, 200, t) - (n % 8) * 20, v = Y + (Math.floor(n / 8) - 1) * 10; man(x, v, 4.6, now); if (n % 4 === 0) spear(x, v); } haze(lerp(256, 226, t), Y, 46, 30, 0.5, c); one(lerp(256, 226, t), Y, c, 9, ramp(s, 0.2 + m * 0.4, 1 + m * 0.4), now); });
    },
    stay({ now, s }) {
      S.day(0.4); land(156); S.town(300, 184, 1.05, now, 0.8); const t = ramp(s, 0.2, 2.2), k = ramp(s, 2.6, 5.6), x = lerp(lerp(290, 176, t), 288, k); prints((q) => [lerp(290, 178, q), 238], t * (1 - k), GOLD, 1, 0.12); for (let n = 0; n < 40; n++) { const a = RND[n] * TAU, X = lerp(76, 132, k) + Math.cos(a) * (30 + RND[n + 50] * 60), Y = 236 + Math.sin(a) * (10 + RND[n + 90] * 26); man(X, Y, 5, now); } haze(x, 214, 130 * k + 20, 80 * k + 20, 1.1 * k); david(x, 214, lerp(11.5, 15, k), now); say(130, 230, 0, now, LAMP, t * (1 - k), 50, 14, 0.5); // 大家请他退回城门里去；他一点光抵得上一大片
    },
    march({ now, s }) {
      S.day(0.4); land(170); wall(L, 256, 212, 7); wall(322, R, 212, 7, 5); portal(288, 212, 60, 100, 0.8); g.fillStyle = '#232642'; g.fillRect(L, 212, R - L, 200); seg(L, 212, R, 212, STONE, 0.9, 1.2); david(350, 208, 12, now); const t = s * 0.105; for (let c = 0; c < 6; c++) for (let n = 0; n < 15; n++) { const q = t - c * 0.155 - (n % 5) * 0.022; if (q < 0 || q > 1.1) continue; const x = lerp(288, -160, q), y = lerp(208, 240, cl(q * 4)) + (Math.floor(n / 3) % 3 - 1) * 11 * cl(q * 5); man(x, y, 4.8, now); if (n % 5 === 0) spear(x, y); } // 一队走完又一队
    },
    gently({ now, s }) {
      S.day(0.4); land(170); wall(R - 300, R, 206, 7); david(300, 212, 12.5, now); const k = ramp(s, 0.6, 3), t = ramp(s, 2.6, 6.6); [[JOAB, 128, 196, joab], [ABISHAI, 96, 226, abishai], [ITTAI, 128, 256, ittai]].forEach(([, x, y, f], m) => { f(x, y, 9.5, now); dots(curve([284, 214], [240, lerp(190, 214, m / 2)], [190, y], [x + 16, y]), cl(t * 1.4 - m * 0.15), GOLD, 15, 2); }); haze(300, 172, 60, 40, 1.1 * k); one(300, 168, ABSALOM, 5.6 * k, 0.95 * k, now); for (let n = 0; n < 24; n++) man(10 + (n % 12) * 26 - 60, 274 + Math.floor(n / 12) * 9, 4.4, now, 0.8); // 他心里护着一点橙红色的光
    },
    battle({ now, s }) {
      S.day(0.2); land(150); woods(now, [[30, 176, 0.7], [98, 170, 0.62], [168, 174, 0.7], [240, 170, 0.62], [312, 176, 0.7], [378, 172, 0.66], [-40, 180, 0.8], [450, 180, 0.8]]); const t = ramp(s, 0, 3), k = ramp(s, 3, 7.2); for (let n = 0; n < 32; n++) { const x = lerp(420, 236, t) + (n % 8) * 15 - k * 70 + RND[n] * 8, y = 200 + Math.floor(n / 8) * 19 + (n % 2) * 6; man(x, y, 5, now); if (n % 4 === 0) seg(x + 4, y + 6, x - 14, y - 16, '206,150,96', 0.95, 1.4); } for (let n = 0; n < 32; n++) { const x0 = lerp(-60, 196, t) - (n % 8) * 15 - RND[n + 40] * 8, y = 200 + Math.floor(n / 8) * 19 + (n % 2) * 6, d = RND[n + 80] < 0.5, q = ramp(k, RND[n + 120] * 0.6, RND[n + 120] * 0.6 + 0.3), x = d ? x0 : x0 - q * 130; if (d && q > 0.5) out(x, y, 4, REBEL, (q - 0.5) * 1.6); else man(x, y, 5, now, d ? 1 - q : 1, REBEL); }
    },
    forest({ now, s }) {
      sky(0.8); land(130); const T = [[-60, 176, 1.1], [16, 168, 1], [92, 176, 1.1], [170, 166, 1], [246, 176, 1.1], [324, 168, 1], [400, 176, 1.1], [470, 170, 1]], F = [[-20, 262, 1.7], [104, 276, 1.8], [236, 266, 1.7], [356, 278, 1.8], [470, 266, 1.7]]; woods(now, T); for (let n = 0; n < 34; n++) { const q = ramp(s, RND[n] * 2.6, 4.4 + RND[n] * 2.6), x = lerp(-120 + RND[n + 40] * 560, 20 + RND[n + 80] * 370, q), y = lerp(292, 176 + RND[n + 120] * 36, q); if (q > 0.86) out(x, y, 3.6, REBEL, (q - 0.86) * 4); else man(x, y, lerp(5.4, 4, q), now, 1 - q * 0.6, REBEL); } woods(now, F); // 一点点光走进树林深处，就没有再出来
    },
    mule({ now, s }) {
      sky(0.9); land(196); const t = ramp(s, 0, 3.2), k = ramp(s, 3.6, 8); great(196, 262, 1.02, now); const x = lerp(-60, 196, t); if (t < 1) S.onMule(x, 266, 1, 1, ABSALOM, now, { run: 1 }); else { S.mule(lerp(196, 372, k), 266, lerp(1, 0.8, k), 1, now, { walk: k < 1 ? 1 : 0 }); } if (t >= 1) { const q = ramp(s, 3.2, 4), y = lerp(192, 138, q), X = lerp(196, 146, q); haze(X, y, 60, 46, 0.9, ABSALOM); one(X + Math.sin(now * 1.6) * 3, y, ABSALOM, 7.5, 1, now); at(196, 262, 0, () => { clump([-72, -112, 22, 11], 1); clump([-26, -116, 20, 11], 0); }); } for (let n = 0; n < 8; n++) { const q = cl((s - 3.2 - n * 0.24) / 2.6); if (q > 0 && q < 1) leaf(150 + n * 14 + Math.sin(q * 7 + n) * 9, lerp(130, 262, q), q * 5 + n, 1 - q * 0.4); } // 光卡在枝叶里，骡子自己往前走了
    },
    silver({ now, s }) {
      sky(0.9); land(150); great(10, 206, 0.62, now); haze(10, 124, 34, 26, 0.9, ABSALOM); one(10, 124, ABSALOM, 4.6, 1, now); woods(now, [[104, 162, 0.7], [374, 166, 0.8], [440, 176, 1]]); const t = ramp(s, 0.2, 2), k = ramp(s, 2.4, 5); prints((q) => [lerp(40, 124, q), lerp(210, 238, q)], t, LAMP, 1, 0.14); man(lerp(40, 132, t), lerp(196, 222, t), 8.5, now); joab(292, 214, 11, now); fade(k, () => { bits(216, 262, 10, 1.1); for (const y of [246, 259]) { box(288, y, 92, 9, '#6a4630', '236,190,130', 1, 1.3); for (let n = 0; n < 7; n++) { ell(297 + n * 12.4, y + 4.5, 1.6, 1.6); fill('#e6bd6c'); } } path([[288, 246], [279, 250], [279, 264], [288, 268]]); g.closePath(); fill('#6a4630'); ink('236,190,130', 1, 1.3); for (const y of [250, 263]) for (const d of [-3, 3]) seg(380, y, 392, y + d, '236,190,130', 1, 1.5); }); // 十块银子和一条皮腰带
    },
    thousand({ now, s }) {
      sky(0.9); land(206); const t = ramp(s, 1.4, 5.4), tilt = lerp(-0.2, 0.24, t), X = 200, Y = 92; for (const x of [44, 356]) shape([[x, 262], [x + 5, 150, x - 2, 40]]), ink(WOOD, 1, 8), shape([[x, 262], [x + 5, 150, x - 2, 40]]), ink('106,74,48', 1, 5.4); shape([[28, 44], [200, 34, 372, 42]]); ink(WOOD, 1, 9); shape([[28, 44], [200, 34, 372, 42]]); ink('106,74,48', 1, 6.4); seg(X, 38, X, Y, '236,206,160', 1, 2); at(X, Y, tilt, () => box(-104, -4, 208, 8, '#8a6238', WOOD, 1, 1.5)); ell(X, Y, 6, 6); fill('#c9963e'); ink(GOLD, 1, 1.2); const pan = (e, f) => { const x = X + e * 100 * Math.cos(tilt), y = Y + e * 100 * Math.sin(tilt); for (const d of [-32, 0, 32]) seg(x, y, x + d, y + 66, '236,206,160', 0.9, 1.1); f(x, y + 66); shape([[x - 40, y + 64], [x - 24, y + 86, x, y + 86], [x + 24, y + 86, x + 40, y + 64]]); g.closePath(); fill('#7a5030'); ink('240,196,130', 1, 1.5); }; pan(-1, (x, y) => { for (let r = 0; r < 5; r++) for (let n = 0; n < 6 - r; n++) at(x - 27 + n * 11 + r * 5.5, y - r * 8, RND[n + r * 7] * 2, () => { path([[-6, 1], [-3, -5], [4, -4], [7, 2], [0, 5]]); g.closePath(); fill('#a8b2c8'); ink(SILVER, 1, 1.1); }); }); pan(1, (x, y) => { haze(x, y - 12, 70, 50, 1.2 * t); one(x, y - 10, GOLD, lerp(5, 11, t), 1, now); }); man(112, 252, 9, now); // 一大堆银子，抵不过王的一句吩咐
    },
    dark({ now, s }) {
      sky(1); land(196); great(200, 262, 1.02, now); const t = ramp(s, 0.4, 3), k = ramp(s, 3.4, 5); if (k < 1) { haze(150, 138, 60, 46, 0.9 * (1 - k), ABSALOM); one(150, 138, ABSALOM, 7.5 * (1 - 0.4 * k), 1 - k, now); } if (k > 0.5) out(150, 138, 7, ABSALOM, (k - 0.5) * 2 * (1 - 0.4 * ramp(s, 6, 8))); at(200, 262, 0, () => { clump([-72, -112, 22, 11], 1); clump([-26, -116, 20, 11], 0); }); joab(lerp(400, 300, t), 246, 11, now, lerp(1, 0.6, k)); for (let n = 0; n < 10; n++) man(lerp(430 + n * 12, 326 + (n % 5) * 16, t), 236 + Math.floor(n / 5) * 22 + (n % 2) * 5, 5.4, now, lerp(1, 0.5, k)); for (let n = 0; n < 16; n++) { const q = cl((s - 3.8 - RND[n] * 2) / 3); if (q > 0) leaf(120 + RND[n + 20] * 160 + Math.sin(q * 6 + n) * 10, lerp(140, 252 + RND[n + 40] * 22, q), q * 4 + n, 0.95); } // 树叶里的光灭了，叶子落下来
    },
    horn({ now, s }) {
      S.day(0.25); land(156); woods(now, [[-20, 188, 1], [50, 180, 0.9], [120, 188, 1], [430, 188, 1]]); shofar(262, 236, 0.86, now, ramp(s, 1.4, 2.4)); joab(246, 232, 11, now); const t = ramp(s, 0, 2), k = ramp(s, 2.6, 7.2); for (let n = 0; n < 24; n++) { const x0 = 250 - (n % 8) * 20 - t * 100, x = lerp(x0, 150 + (n % 8) * 24, k), y = 210 + Math.floor(n / 8) * 26 + (n % 2) * 8; man(x, y, 5.2, now); if (n % 6 === 0) spear(x, y); } for (let n = 0; n < 10; n++) man(lerp(40, -90, ramp(s, 0, 6)) - (n % 5) * 18, 214 + Math.floor(n / 5) * 26, 4.6, now, 0.85, REBEL);
    },
    stones({ now, s }) {
      sky(1); land(180); woods(now, [[20, 200, 1.1], [90, 190, 0.9], [318, 192, 0.95], [388, 204, 1.2]]); ell(200, 256, 74, 17); fill('#0a0e1c'); ink(EARTH, 0.9, 1.4); const c = ramp(s, 0.4, 5.6); at(200, 256, 0, () => { g.scale(1.35, 1.35); cairn(0, 0, c); }); for (let n = 0; n < 7; n++) man(90 + n * 9 - (n > 3 ? 40 : 0), 250 + (n % 2) * 14, 5, now, 0.8); for (let n = 0; n < 12; n++) { const k = ramp(s, 1 + n * 0.15, 6 + n * 0.15), e = n % 2 ? 1 : -1; man(200 + e * lerp(64 + n * 11, 300 + n * 8, k), lerp(212, 184, k) + (n % 4) * 7, lerp(4.8, 3, k), now, 1 - 0.6 * k, REBEL); }
    },
    pillar({ now, s }) {
      S.day(0.7); land(176); hill(330, 118, 230, 184, '#2a3560'); const t = ramp(s, 0.4, 3.6); at(200, 256, 0.3 * (1 - t), () => { path([[-27, 0], [-30, -40], [-25, -78], [-26, -118], [-18, -130], [4, -139], [18, -134], [25, -116], [22, -74], [29, -36], [26, 0]]); g.closePath(); fill('#6c6060'); ink('232,216,196', 1, 1.8); for (const [a, b, c, d] of [[-10, -20, -7, -62], [6, -40, 9, -96], [-6, -84, -3, -112]]) seg(a, b, c, d, '226,222,238', 0.45, 1); }); for (const [x, r] of [[164, 10], [180, 8], [222, 8], [238, 10]]) { shape([[x - r, 262], [x - r, 252, x, 251], [x + r, 252, x + r, 262]]); g.closePath(); fill('#565e78'); ink(STONE, 1, 1.1); } absalom(126, 236, 10.5, now, lerp(1, 0.35, ramp(s, 5, 7.4))); tufts(200, 40, now, 160); const k = ramp(s, 3.6, 7); path([[174, 262], [226, 262], [lerp(222, 330, k), 280], [lerp(190, 290, k), 284]]); g.closePath(); fill('rgba(8,12,28,0.42)'); // 一根石柱，影子越来越长
    },
    nottoday({ now, s }) {
      S.day(0.3); land(170); woods(now, [[24, 190, 1], [90, 182, 0.85]]); at(66, 240, 0, () => { g.scale(0.7, 0.7); cairn(0, 0, 1); }); road((q) => [lerp(170, 470, q), lerp(262, 200, q)], 50, 12); joab(212, 224, 11, now); const f = (s * 0.5) % 1, u = s < 6 ? Math.sin(f * Math.PI) : 0; ahimaaz(150 + u * 34, 246 - hop(now, u > 0.1 ? 1 : 0), 9, now); say(212, 224, 2.6, now, JOAB, 0.9, 40, 16, 0.45); // 想跑，又被拦回来；那边是石头堆
    },
    race({ now, s }) {
      S.day(0.45); land(120); rock([[L, 214], [L, 150], [20, 146], [90, 122], [150, 142], [214, 116], [280, 140], [330, 150], [330, 176], [200, 190], [60, 206]], { c: '#2b2c4c', n: 16 }); S.town(366, 172, 0.55, now, 0.8); const A = curve([40, 190], [130, 120], [220, 190], [330, 172]), B = curve([40, 230], [120, 300], [260, 280], [336, 186]); for (const [P, a] of [[A, 0.7], [B, 0.9]]) { const Q = Array.from({ length: 41 }, (_, n) => P(n / 40)); path(Q); ink('74,66,82', 1, 15); path(Q.map(([x, y]) => [x, y - 7])); ink(EARTH, a * 0.8, 1); path(Q.map(([x, y]) => [x, y + 7])); ink(EARTH, a * 0.8, 1); } tufts(180, 60, now, 150); const u = lerp(0.1, 0.66, ramp(s, 0, 8.4)), v = lerp(-0.04, 0.88, ramp(s, 1.4, 8.4)), [ax, ay] = A(u), [bx, by] = B(Math.max(0, v)); prints((q) => { const [x, y] = B(q * Math.max(0, v)); return [x, y + 9]; }, 1, AHIMAAZ, 1, 0.045); prints((q) => { const [x, y] = A(q * u); return [x, y + 8]; }, 1, CUSHITE, 0.9, 0.05); cushite(ax, ay - 8 - hop(now + 0.3), 8, now); ahimaaz(bx, by - 8 - hop(now), 8.5, now); // 一个翻山，一个绕平原；绕路的先到前面
    },
    gates({ now, s }) {
      S.day(0.5); land(190); wall(150, 262, 226, 9); wall(322, R, 226, 9, 5); box(150, 88, R, 12, '#59607c', STONE, 1, 1.3); portal(206, 226, 48, 88, 0.55); portal(352, 226, 48, 88, 0.75); box(252, 126, 78, 100, '#141a30', STONE, 0.9, 1.3); haze(290, 206, 60, 44, 0.9); david(290, 204, 11, now); const t = ramp(s, 0.2, 2); one(lerp(300, 178, t), 78, LAMP, 7.5, 1, now); const x = lerp(-50, 76, ramp(s, 1.6, 7)); prints((q) => [lerp(-60, x - 6, q), 240], 1, AHIMAAZ, 0.9, 0.1); ahimaaz(x, 224 - hop(now), 7, now); say(178, 78, 2.5, now, LAMP, ramp(s, 3, 4), 40, 12, 0.35);
    },
    watch({ now, s }) {
      S.day(0.6); land(122); const P = curve([200, 130], [150, 160], [250, 190], [200, 250]); { const A = [], B = []; for (let n = 0; n <= 30; n++) { const [x, y] = P(n / 30), w = lerp(3, 34, n / 30); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#3a3a52'); path(A); ink(EARTH, 0.7, 1.1); path(B); ink(EARTH, 0.7, 1.1); } for (const [x, y, k] of [[60, 160, 0.5], [340, 156, 0.5], [24, 200, 0.7], [380, 196, 0.7]]) olive(x, y, k, now); const a = lerp(0.3, 0.72, ramp(s, 0, 7.4)), b = lerp(0.02, 0.42, ramp(s, 1.6, 7.4)), k = ramp(s, 1.4, 2.4), [bx, by] = P(b), [ax, ay] = P(a); haze(bx, by, 24, 20, 0.6 * k, CUSHITE); one(bx, by - hop(now + 0.4) * 0.5, CUSHITE, lerp(3.4, 6, b * 2), k, now); ahimaaz(ax, ay - hop(now) * 0.8, lerp(5, 9, a), now); box(L, 252, R - L, 60, '#434d6c'); wall(L, R, 312, 4); box(L, 246, R - L, 10, '#59607c', STONE, 1, 1.4); man(318, 230, 10.5, now); say(318, 230, 0.5, now, LAMP, k, 50, 16, 0.4); // 从城墙顶上往外看
    },
    peace({ now, s }) {
      S.day(0.6); land(176); wall(250, R, 214, 8, 5); portal(318, 214, 56, 96, 0.8); david(318, 208, 12.5, now); const t = ramp(s, 0, 2), k = ramp(s, 3.2, 4.8), x = lerp(-20, 196, t); prints((q) => [lerp(-40, x - 8, q), 262], t, AHIMAAZ, 1.1, 0.08); say(x, 226, -0.1, now, AHIMAAZ, t * (1 - 0.6 * k), 90, 16, 0.4); ahimaaz(x, lerp(230, 256, k) - hop(now, t < 1 ? 1 : 0), 9.5, now); haze(318, 208, 90, 60, 0.9 * ramp(s, 2, 4)); for (let n = 0; n < 5; n++) man(368 + n * 15, 236 + (n % 2) * 10, 5.4, now, 0.8);
    },
    aside({ now, s }) {
      S.day(0.5); land(176); wall(250, R, 214, 8, 5); portal(318, 214, 56, 96, 0.8); david(300, 220, 12.5, now); const k = ramp(s, 0.2, 2), t = ramp(s, 4, 6.8); wisp(292, 208, 226, 128, k, GOLD, 10); haze(212, 112, 60, 44, 0.8 * k, ABSALOM); one(212, 112, ABSALOM, 8, k * (0.72 + 0.22 * Math.sin(now * 2.2)), now); const x = lerp(196, 92, t), y = lerp(250, 256, t); prints((q) => [lerp(200, x + 8, q), 274], t, AHIMAAZ, 1, 0.12); ahimaaz(x, y, 9.5, now, lerp(1, 0.7, t)); for (let n = 0; n < 12; n++) { const a = RND[n] * TAU + now * 1.4, d = 8 + RND[n + 20] * 20; ell(x - 6 + Math.cos(a) * d, y - 42 + Math.sin(a) * d * 0.6, 2, 2); fill(`rgba(200,206,226,${0.7 * ramp(s, 2, 3.4) * (1 - ramp(s, 6, 7.4))})`); } // 王心里悬着的那点光，一闪一闪；他只说看见一团乱
    },
    answer({ now, s }) {
      S.day(0.4 * (1 - ramp(s, 5, 8.6))); land(176); wall(250, R, 214, 8, 5); portal(318, 214, 56, 96, lerp(0.8, 0.35, ramp(s, 5, 8))); const t = ramp(s, 0, 2.2), k = ramp(s, 4, 5.8), d = ramp(s, 5.6, 8.4); if (k < 1) { haze(212, 112, 60, 44, 0.8 * (1 - k), ABSALOM); one(212, 112, ABSALOM, 8, 0.95 * (1 - k), now); } if (k > 0.4) out(212, 112, 7.5, ABSALOM, (k - 0.4) * 1.6); const x = lerp(-20, 180, t); prints((q) => [lerp(-40, x - 8, q), 266], t, CUSHITE, 1.1, 0.08); cushite(x, 244 - hop(now, t < 1 ? 1 : 0), 9.5, now); say(x, 244, -0.2, now, CUSHITE, ramp(s, 2.4, 3.2) * (1 - k), 76, 16, 0.4); ahimaaz(84, 256, 8.5, now, 0.7); david(300, lerp(220, 230, d), lerp(12.5, 11, d), now, { a: lerp(1, 0.5, d) }); drop(308, 240, 268, now, d); drop(292, 240, 264, now + 1, d); // 那点光灭了，只剩一个空圈；王也暗下来
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
