// 《中论颂》第 14 品的画面：看的人、看、被看的东西，会不会结合。零件与光色照第 1 品（mula）。
// 这一品的说法：看的人 = 蓝白光，被看的 = 一朵荷花，「看」 = 中间那一小团青白的光；想吃的人、果子也这样画，「贪」 = 中间的红光。两股线 = 两样不同的东西。
import { GOLD, L, PALE, R, RED, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '不论两两之间，还是三者全部', set: 'three', dur: 8, p: {} },
  { at: '被贪的对象也该这样看', set: 'mango', dur: 7.5, p: {} },
  { at: '不同的东西才能和不同的东西结合', set: 'cord', dur: 7, p: {} },
  { at: '不只是它们', set: 'any', dur: 8, p: {} },
  { at: '是依靠另一个不同的东西', set: 'big', dur: 7.5, p: {} },
  { at: '所以这种独立的', set: 'lone', dur: 7.5, p: {} },
  { at: '到并不是不同的东西里去找', set: 'search', dur: 8, p: {} },
  { at: '不能和它自己结合', set: 'strand', dur: 7.5, p: {} },
  { at: '正在结合的、已经结合了的', set: 'pond', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, light, moon, path, seg, sky, water, dawn } = K;
  const M = mula(K), { T, faint, lean, motes, plain, feet, who, ans, bank, bough, boulder, mango, pot, lamp, waterlily, house } = M;
  const { veil, hills, flood, glow, tree, hut } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]], trees = (y, xs = sides) => { for (const [x, k] of xs) tree(x, y, k); };
  const SIGHT = '150,226,236', BLUE = '120,170,236', ORANGE = '236,164,92';
  /** 「看」：一小团拖着细尾的光 */
  const look = (x, y, a = 1, r = 4.4, c = SIGHT) => { for (let n = 1; n < 6; n++) { ell(x - n * 5, y + Math.sin(T.now * 2 + n) * 1.4, 2.4 - n * 0.35, 2.4 - n * 0.35); K.fill(`rgba(${c},${a * (0.7 - n * 0.11)})`); } light(x, y, r, c, a); };
  const shore = () => { sky(1); hills(156); water(0, 6, 0.02, 166); bank([[L, 226], [30, 214], [120, 212], [140, 236], [134, 300]], '#263430'); };
  /** 一团线，和从线团拉出来的一股线（沿 f 走） */
  const ball = (x, y, r, c) => { ell(x, y + r * 0.8, r * 1.4, r * 0.3); K.fill('rgba(8,10,18,0.5)'); const o = () => ell(x, y, r * 1.28, r * 0.86, -0.12); o(); K.fill('#2c3044'); g.save(); o(); g.clip(); for (let n = -6; n <= 6; n++) { g.beginPath(); g.moveTo(x + n * r * 0.22 - 5, y - r); g.quadraticCurveTo(x + n * r * 0.22 + 7, y, x + n * r * 0.22 - 3, y + r); K.ink(c, 0.85, 2.6); } for (let n = -1; n <= 2; n++) { g.beginPath(); g.moveTo(x - r * 1.4, y + n * 5 + 8); g.quadraticCurveTo(x, y + n * 5 - 4, x + r * 1.4, y + n * 5 - 7); K.ink('20,22,34', 0.9, 4.6); g.beginPath(); g.moveTo(x - r * 1.4, y + n * 5 + 8); g.quadraticCurveTo(x, y + n * 5 - 4, x + r * 1.4, y + n * 5 - 7); K.ink(c, 1, 2.6); } g.restore(); o(); K.ink(c, 1, 1.8); };
  const yarn = (f, c, a = 1) => { const P = Array.from({ length: 41 }, (_, n) => f(n / 40)); path(P); K.ink('16,16,24', a, 7); path(P); K.ink(c, a, 4.6); };
  /** 捻好的绳：两种颜色一节一节斜着咬在一起，从 y0 到 y1 */
  const rope = (x, y0, y1) => { const n = Math.floor((y1 - y0) / 7); for (let k = 0; k <= n; k++) { const y = y0 + k * 7; seg(x - 4.6, y + 5, x + 4.6, y - 3, '16,16,24', 1, 8.4); seg(x - 4.2, y + 4.4, x + 4.2, y - 2.6, k % 2 ? BLUE : ORANGE, 1, 5.6); } };
  /** 一棵树的虚线轮廓 */
  const noTree = (x, y, k, a) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); g.setLineDash([3, 5]); path([[-5, 0], [-4, -34], [-16, -62]]); K.ink('190,220,200', 1, 1.6); path([[5, 0], [4, -34], [16, -62]]); K.ink('190,220,200', 1, 1.6); g.beginPath(); for (let n = 0; n <= 72; n++) { const q = Math.PI * 0.86 + (n / 72) * Math.PI * 1.28, r = 1 + 0.1 * Math.abs(Math.sin(q * 3.2)); g.lineTo(Math.cos(q) * 56 * r, -92 + Math.sin(q) * 44 * r); } g.closePath(); K.ink('190,220,200', 1, 1.6); g.setLineDash([]); }));
  const scenes = {
    // 看的人、看、花：看走过去又停下，三样中间总空着
    three: (t) => {
      shore(); const a = t(0.02, 0.22), c = t(0.45, 0.95), X = lerp(lerp(92, 236, a), 196, c), Y = lerp(160, 104, c); M.mat(74, 214, 18); waterlily(326, 226, lerp(70, 92, a), lerp(1.2, 1.8, a));
      who(74, 200, 1, 7); lean(86, 194, X - 8, Y + 2, a * (1 - t(0.4, 0.6)), 14, 12); lean(X + 8, Y, 310, 132, a * (1 - t(0.4, 0.6)), 9, 10); look(X, Y, a, 6); for (const [x, y] of [[140, 186], [270, 144]]) motes(x, y, 26, 40, c, 26);
    },
    // 想吃的人、想吃的念头、树上的果子
    mango: (t) => {
      plain(192, '#24302a'); trees(200); hut(24, 208, 1); tree(288, 238, 1.6, { fruit: 0.12 }); const u = t(0.02, 0.4), k = t(0.5, 0.95); mango(238, 156, 15); mango(330, 162, 13); feet(20, lerp(20, 106, u), 252, 0.7);
      who(lerp(40, 118, u), 238, 1, 6.6); glow(176, 196, 52, RED, 0.6 * u); for (let n = 0; n < 22; n++) { const v = (T.now * 0.2 + n / 22) % 1, q = Math.sin(Math.PI * v); ell(lerp(132, 226, v), lerp(230, 166, v) + Math.sin(n * 2.6) * 13 * q, 2.1, 2.1); K.fill(`rgba(${RED},${0.95 * u * q * (Math.abs(v - 0.5) < 0.26 ? 1 : 1 - k)})`); } lean(126, 230, 172, 200, u * (1 - k), 7, 6); lean(184, 190, 228, 164, u * (1 - k), 7, 6); motes(150, 214, 12, 24, k, 12); motes(206, 178, 12, 24, k, 12);
    },
    // 两团线，各拉出一股，挂在横枝上捻成一根绳
    cord: (t) => {
      sky(1); hills(196); flood('#22282c', 200); seg(L, 200, R, 200, PALE, 0.5, 1); T.grass(210, 292, 80); trees(208, [[-290, 0.9], [650, 0.9]]); bough(44); const u = t(0.05, 0.95), y = lerp(66, 176, u);
      for (const [d, c] of [[-1, BLUE], [1, ORANGE]]) { yarn((q) => [200 + d * (3 + 112 * Math.pow(q, 1.25)), lerp(y, 236, q) + Math.sin(Math.PI * q) * 12], c); ball(200 + d * 122, 246, 25 - 5 * u, c); } rope(200, 46, y);
    },
    // 山、月亮、树、房子、罐子：一样样亮起来，每两样中间都连着金点
    any: (t) => {
      sky(1); moon(318, 60, t(0.02, 0.15)); hills(166); flood('#28302e', 172); T.grass(182, 290, 90); trees(180, [[-260, 1], [-120, 0.8], [560, 0.9], [690, 1]]); const q = (n) => t(0.1 + n * 0.14, 0.25 + n * 0.14);
      veil(q(0), () => tree(74, 230, 1.1)); veil(q(1), () => house(210, 222, 0.85, [1, 1, 1, 1, 1, 1], 0.9)); veil(q(2), () => pot(330, 256, 60)); veil(q(3), () => boulder(120, 268, 0.9)); lean(92, 170, 160, 190, q(2), 10, 16); lean(258, 200, 318, 216, q(3), 10, 14); lean(250, 150, 306, 80, q(3), 12, 12); lean(98, 232, 116, 246, t(0.65, 0.8), 6, 4); lean(148, 262, 304, 250, t(0.75, 0.9), 16, -10);
    },
    // 一大一小两只罐子；小的抱走以后，大的也说不上大
    big: (t) => {
      plain(186, '#2a282c'); trees(196); const k = t(0.35, 0.8), e = t(0.75, 0.97); pot(136, 242, 116); lean(188, 196, 246, 214, 1 - t(0.3, 0.45), 10, 18); const x = lerp(272, 396, k); feet(290, lerp(290, 420, k), 262, 0.7); pot(x, 244 - 14 * Math.sin(Math.PI * cl(k * 4)), 50); who(x + 34, 226, 1, 5.6); veil(e, () => faint(1, () => pot(272, 244, 50), 0.8)); motes(272, 230, 24, 40, e * 0.8, 14);
    },
    // 一片空地，旁边那棵树成了虚线，只剩一棵
    lone: (t) => {
      plain(196, '#24302a'); const k = t(0.15, 0.7); tree(124, 236, 1.35); veil(1 - k, () => tree(290, 236, 1.05)); noTree(290, 236, 1.05, k * (1 - 0.35 * t(0.8, 1))); lean(168, 150, 252, 160, 1 - t(0.1, 0.4), 12, 18); motes(290, 180, 40, 80, k * (1 - t(0.8, 1) * 0.5), 30); who(lerp(206, 212, k), 252, 1, 5.6);
    },
    // 提着灯去找：先看罐子和石头，再看两只一样的罐子
    search: (t) => {
      sky(1); hills(166); flood('#28262a', 172); seg(L, 172, R, 172, PALE, 0.5, 1); T.grass(182, 290, 80); trees(182); const u = t(0.03, 0.3), v = t(0.45, 0.72), x = lerp(lerp(20, 104, u), 306, v);
      boulder(66, 226, 0.95); pot(142, 228, 58); pot(268, 228, 58); pot(344, 228, 58); feet(10, x - 14, 268, 0.7); lamp(x + 18, 262, 1.2, 1); glow(x, 210, 80, GOLD, 0.22); who(x, 250, 1, 5.8); motes(104, 206, 12, 36, t(0.28, 0.42), 14); motes(306, 206, 12, 36, t(0.75, 0.92), 14);
    },
    // 只有一股线：绕来绕去还是一股，另一股只有虚线
    strand: (t) => {
      sky(1); hills(196); flood('#22282c', 200); seg(L, 200, R, 200, PALE, 0.5, 1); T.grass(210, 292, 80); trees(208, [[-290, 0.9], [650, 0.9]]); bough(44); const u = t(0.05, 0.75), k = t(0.45, 0.9);
      yarn((q) => { const e = Math.sin(Math.PI * q); return [lerp(200, 84, q * q) + Math.sin(q * 15) * 26 * e * u, lerp(48, 236, q) - Math.cos(q * 15) * 14 * e * u + 14 * e * u]; }, BLUE); ball(78, 246, 25, BLUE);
      veil(k, () => { g.setLineDash([3, 6]); path(Array.from({ length: 40 }, (_, n) => [lerp(206, 312, (n / 39) ** 2), lerp(48, 236, n / 39)])); K.ink(ORANGE, 1, 2.2); ell(322, 246, 32, 21.5, -0.12); K.ink(ORANGE, 1, 2.2); g.setLineDash([]); }); motes(322, 246, 26, 40, k, 16);
    },
    // 还是那个水边：天亮了，花开着，看的人在，三样分不出谁先谁后
    pond: (t) => {
      sky(1); dawn(0.5 * t(0.1, 1)); hills(156); water(0, 6, 0.02, 166); bank([[L, 226], [30, 214], [120, 212], [140, 236], [134, 300]], '#263430'); trees(214, [[-240, 1], [-120, 0.8]]); const k = t(0.05, 0.7); M.mat(74, 214, 18); 
      for (const [x, y, h, z] of [[520, 200, 40, 1], [620, 230, 60, 1.3], [380, 196, 30, 0.8], [226, 250, 26, 0.9]]) waterlily(x, y, h, z * lerp(0.5, 1, k)); waterlily(310, 226, 92, lerp(0.7, 1.8, k)); who(74, 200, 1, 7); lean(88, 192, 296, 124, t(0.35, 0.8), 26, 22); glow(200, 160, 130, GOLD, 0.16 * k); ans(26, 236);
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
