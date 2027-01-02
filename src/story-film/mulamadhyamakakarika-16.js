// 《中论颂》第 16 品的画面：谁在流转、谁被绑着、谁得解脱。零件与光色照第 1 品（mula）。
// 这一品的说法：绳子和木桩 = 束缚（执取）；一站一站的路 = 流转；水对岸的金光 = 涅槃；金色的绳子 = 抓着涅槃不放；ghost 散开的一圈小点 = 找不到的那个人。
import { FIRE, GOLD, L, LAMP, OCHRE, PALE, R, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '也就是由条件造出来的身心活动', set: 'road', dur: 8, p: {} },
  { at: '在身心里里外外找了个遍', set: 'seek', dur: 8, p: {} },
  { at: '他在中间就成了不存在的', set: 'swing', dur: 8, p: {} },
  { at: '得到涅槃，无论如何', set: 'shore', dur: 7.5, p: {} },
  { at: '一边生一边灭的东西', set: 'flame', dur: 7.5, p: {} },
  { at: '不会再被束缚', set: 'posts', dur: 8, p: {} },
  { at: '可是没有这样的束缚', set: 'coil', dur: 7, p: {} },
  { at: '束缚和解脱就同时发生了', set: 'both', dur: 8, p: {} },
  { at: '他的执取就是最大的执取', set: 'grip', dur: 8, p: {} },
  { at: '轮回也不用另外除掉', set: 'dawn', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, path, seg, sky, water, dawn } = K;
  const M = mula(K), { T, motes, plain, rice, road, feet, who, bank, bough, lamp, smoke, house } = M;
  const { veil, hills, flood, glow, tree, hut } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]], trees = (y, xs = sides) => { for (const [x, k] of xs) tree(x, y, k); };
  const HEMP = '214,178,118';
  const ghost = (x, y, a, c = LAMP) => { if (a <= 0.02) return; for (let n = 0; n < 18; n++) { const q = n * 2.4 + T.now * 0.15, r = 8 + RND[n] * 22; ell(x + Math.cos(q) * r, y + Math.sin(q) * r, 1.8, 1.8); K.fill(`rgba(${c},${a * (0.4 + 0.5 * RND[n + 30])})`); } };
  /** 一根麻绳：沿 pts 走，粗，带斜的捻纹 */
  const rope = (pts, c = HEMP, w = 5, a = 1) => { path(pts); K.ink('22,18,20', a, w + 2.4); path(pts); K.ink(c, a, w); for (let n = 1; n < pts.length; n++) { const [x, y] = pts[n], [X, Y] = pts[n - 1], d = Math.atan2(y - Y, x - X), m = Math.max(1, Math.round(Math.hypot(x - X, y - Y) / 5)); for (let k = 0; k < m; k++) { const q = k / m, u = lerp(X, x, q), v = lerp(Y, y, q); seg(u - Math.cos(d + 0.9) * w * 0.42, v - Math.sin(d + 0.9) * w * 0.42, u + Math.cos(d + 0.9) * w * 0.42, v + Math.sin(d + 0.9) * w * 0.42, '70,48,30', 0.8 * a, 0.9); } } };
  const curve = (f, n = 24) => Array.from({ length: n + 1 }, (_, k) => f(k / n));
  /** 木桩，底在 (x, y) */
  const post = (x, y, h = 82) => { path([[x - 7, y], [x - 6, y - h], [x - 2, y - h - 5], [x + 5, y - h - 3], [x + 7, y - h + 4], [x + 8, y]]); g.closePath(); M.fill('#6a4c36'); K.ink(OCHRE, 1, 1.3); for (const [a, b, d] of [[-3, 10, 30], [2, 26, 60], [-1, 50, 74]]) seg(x + a, y - h + b, x + a + 1, y - h + d, '40,28,22', 0.8, 1); };
  /** 绳子一道道绕过木桩和旁边的人：只画前面那半圈，k 从 0 到 1 绕上去 */
  const wraps = (x, y, w, k, c = HEMP, n = 4, gap = 15) => { for (let m = 0; m < n; m++) { const q = cl(k * n - m); if (q > 0.02) rope(curve((u) => [x - w / 2 + w * u * q, y - m * gap + Math.sin(Math.PI * u * q) * 9 + (m % 2 ? 1 : -1) * (u * q - 0.5) * (13 + m * 3)], 12), c); } };
  /** 紧紧缠在木桩上的几圈，再拉出一截，拴住旁边的光（X, Y）。k 缠了多少 */
  const tie = (x, y, X, Y, k = 1) => { for (let m = 0; m < 6; m++) { const q = cl(k * 8 - m); if (q > 0.02) rope(curve((u) => [x - 11 + 23 * u * q, y - m * 7 + Math.sin(Math.PI * u) * 4 - u * 4], 8)); } const z = cl(k * 8 - 6) + cl(k * 8 - 7); if (z > 0.02) { rope(curve((u) => { const q = Math.min(1, u * z); return [lerp(x + 11, X - 15, q), lerp(y - 38, Y + 9, q) + Math.sin(Math.PI * q) * 9]; }, 14)); if (z > 1) for (const d of [-1, 1]) rope(curve((u) => [X - 16 + 32 * u * (z - 1), Y + d * 7 + 3 + Math.sin(Math.PI * u) * 6 - d * u * 5], 10), HEMP, 4); } };
  /** 盘在地上的一捆绳子 */
  const coil = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 5; n++) { const w = 44 - n * 2.5, v = -n * 7; rope(curve((u) => [Math.cos(u * 6.28 + 0.4 + n) * w, v + Math.sin(u * 6.28 + 0.4 + n) * w * 0.3], 30)); } rope(curve((u) => [38 + u * 52, 4 + Math.sin(u * 7) * 6 + u * 10], 16)); });
  const scenes = {
    // 一站一站的路：石头一直不动；一盏盏灯，亮一下就灭，谁也没走到下一站
    road: (t) => {
      plain(166, '#28302c'); trees(174); road(232, 26); const v = t(0.02, 1) * 5.2;
      path([[36, 236], [40, 210], [58, 190], [82, 186], [106, 200], [116, 236], [80, 242]]); g.closePath(); K.fill('#50546a'); K.ink(PALE, 1, 1.4); path([[82, 186], [76, 210], [40, 210], [76, 210], [84, 240], [76, 210], [104, 216]]); K.ink(PALE, 0.5, 1);
      for (let n = 0; n < 5; n++) { const x = 162 + n * 48, q = v - n, on = cl(q * 3) * (1 - cl((q - 0.75) * 3)); lamp(x, 244, 1.25, n === 4 && v > 4.6 ? 0.8 : on); smoke(x + 11, 230, 44, cl((q - 0.8) * 3) * (1 - cl((q - 2.6)))); }
    },
    // 屋子的六个门窗一个个亮起来，里里外外找过，没有那个人
    seek: (t) => {
      plain(190, '#28282a'); trees(198); const k = t(0.05, 0.75); house(214, 240, 1.55, [0, 1, 2, 3, 4, 5].map((n) => cl(k * 6.5 - n)), 1); const x = lerp(30, 372, k); feet(10, x - 12, 268, 0.7); lamp(x + 16, 262, 1.1, 1); who(x, 250, 1, 5.6); ghost(210, 112, t(0.75, 0.95)); motes(210, 112, 30, 40, t(0.8, 1), 14);
    },
    // 从一根垂下来的藤换到另一根：放开了这一根、还没抓到那一根，中间那一刻找不到他
    swing: (t) => {
      sky(1); hills(166); water(0, 5, 0.03, 190); bank([[L, 230], [20, 224], [70, 230], [92, 300]], '#26342e'); bank([[312, 300], [330, 232], [380, 224], [R, 230]], '#26342e'); trees(228, [[-240, 1], [-110, 0.8], [520, 0.9], [650, 1]]); bough(46); const a = t(0.02, 0.32), b = t(0.36, 0.6);
      const vineAt = (x, sw) => M.vine((q) => [x + sw * q * q + Math.sin(q * 7) * 3, 48 + q * 116], 1, { leaf: 11, w: 2.8 }); const s1 = lerp(-16, 34, a) * (1 - 0.8 * b); vineAt(112, s1); vineAt(292, -20 + Math.sin(T.now * 0.8) * 3);
      who(lerp(112 + s1, 196, b), lerp(166, 150, b), 1 - t(0.42, 0.6), 7); ghost(198, 146, t(0.45, 0.62)); 
    },
    // 水的对岸亮着；这边的灯和人一走上水面就散开了
    shore: (t) => {
      sky(1); hills(140); glow(306, 150, 120, GOLD, 0.55); water(0, 7, 0.02, 156); bank([[224, 178], [250, 158], [320, 150], [420, 152], [R, 150], [R, 180], [300, 186]], '#5a4e34');
      water(4, 9, 0.02, 136); bank([[L, 236], [40, 224], [110, 226], [150, 246], [156, 300]], '#26342e'); trees(228, [[-230, 1], [-110, 0.8]]); T.tree(300, 158, 0.5, { bloom: 0.5 }); T.tree(352, 158, 0.42, { bloom: 0.5 }); tree(520, 158, 0.5); tree(640, 158, 0.6);
      const u = t(0.05, 0.5), k = t(0.4, 0.7); lamp(lerp(52, 176, u), lerp(248, 236, u), 1.4, 1 - k); smoke(lerp(52, 176, u) + 12, 222, 40, k); who(lerp(96, 226, u), lerp(218, 208, u), 1 - k, 6.4); ghost(226, 206, k);
    },
    // 火苗一刻接一刻；绳圈套下来，从火里穿过去，落在地上
    flame: (t) => {
      plain(192, '#2a2826'); trees(200); lamp(200, 250, 3.1, 1); const u = t(0.15, 0.6), y = lerp(168, 262, u * u), w = lerp(66, 78, u), dx = 120 * (1 - t(0.02, 0.4)); const half = (d) => curve((q) => [214 + dx + Math.cos(Math.PI * q) * w, y + d * Math.sin(Math.PI * q) * w * 0.26], 18);
      rope(half(-1)); if (u < 0.9) { M.T.flame(228, 228, 62, 1, GOLD); } else lamp(200, 250, 3.1, 1); rope(half(1)); rope(curve((q) => [214 + dx + w + q * 260, y + Math.sin(q * 2.4) * 16 * q], 16));
    },
    // 左边：已经绑着的，又扔来一根，白绑；右边：没绑的走开了，绳子落在木桩脚下
    posts: (t) => {
      plain(186, '#28282a'); trees(194); const a = t(0.05, 0.4), b = t(0.45, 0.95); post(92, 250); who(150, 208, 1, 7); tie(92, 244, 150, 208); rope(curve((q) => [lerp(200, 116, a) + q * 74, lerp(120, 266, a * a) + Math.sin(q * 6) * 7], 16), '150,130,104');
      post(284, 250); for (let m = 0; m < 3; m++) rope(curve((q) => [268 + q * 56 + m * 3, 252 + m * 6 + Math.sin(q * 5 + m) * 4], 14)); feet(306, lerp(306, 372, b), 238, b); who(lerp(306, 380, b), 222, 1, 7);
    },
    // 一捆绳子，谁也没绑着；绳头伸出去，那边只有一圈散开的小点
    coil: (t) => {
      plain(190, '#2a2826'); trees(198); const k = t(0.1, 0.5); coil(200, 252, 1.3); rope(curve((q) => [250 + q * 96 * k, 262 - q * 40 * k * q + Math.sin(q * 8) * 7 * k], 20)); ghost(366, 196, 0.3 + 0.7 * k); motes(366, 196, 20, 40, t(0.6, 1), 12); M.ans(60, 252); 
    },
    // 同一根绳子：下面几道正在绕上去，上面几道正在松开
    both: (t) => {
      plain(190, '#28282a'); trees(198); const v = t(0.05, 0.95); post(150, 262, 124); who(240, 196, 1, 8); tie(150, 252, 240, 196, lerp(0.3, 1, v));
      for (let m = 0; m < 3; m++) { const o = cl(v * 1.5 - m * 0.25), s = m % 2 ? 1 : -1; rope(curve((q) => { const x0 = 139 + 23 * q, y0 = 186 - m * 9 + Math.sin(Math.PI * q) * 4; return [x0 + s * o * q * 92, y0 + o * (62 * q * q + Math.sin(q * 8) * 7)]; }, 18), '232,204,150'); }
    },
    // 丢开了麻绳，又伸出金色的绳子去够对岸的光：越抓越紧，一道道勒在自己身上
    grip: (t) => {
      sky(1); hills(150); glow(332, 132, 110, GOLD, 0.65); water(0, 6, 0.02, 166); bank([[L, 236], [60, 222], [170, 224], [214, 244], [218, 300]], '#26342e'); trees(228, [[-240, 1], [-120, 0.8]]); K.light(332, 132, 11, GOLD, 1);
      for (let m = 0; m < 3; m++) rope(curve((q) => [18 + q * 60 + m * 4, 262 + m * 6 + Math.sin(q * 5 + m) * 4], 14)); const a = t(0.03, 0.3), b = t(0.3, 0.95); const x = 128, y = 206; rope(curve((q) => [lerp(x + 20, lerp(x + 20, 322, a), q), lerp(y, lerp(y, 136, a), q) + Math.sin(Math.PI * q) * lerp(34, 2, b)], 24), '244,206,120', 4.4); who(x, y, 1, 8); wraps(x, y + 24, 74, b, '244,206,120', 5, 14);
    },
    // 还是那条路、那个村子：什么也没加、什么也没拿走，天亮了；绳子丢在草里
    dawn: (t) => {
      sky(1); dawn(0.85 * t(0.05, 1)); glow(210, 150, 150, FIRE, 0.25 * t(0.2, 1)); hills(160); flood('#2c3a32', 166); T.grass(176, 290, 110); trees(178, [[-260, 1], [-140, 0.8], [560, 0.9], [690, 1]]); road(236, 22); hut(60, 206, 1.2, 1, 1); hut(338, 204, 1.1, 1, 1); tree(200, 208, 1, { bloom: 0.5 * t(0.3, 0.95) }); for (let n = 0; n < 5; n++) rice(118 + n * 11, 214, 0.32, 9);
      const u = t(0, 1); feet(-60, lerp(100, 250, u) - 12, 238, 0.8); who(lerp(100, 250, u), 226, 1, 6); K.light(lerp(330, 372, u), 240, 5.4, LAMP, 1); rope(curve((q) => [60 + q * 70, 274 + Math.sin(q * 7) * 5], 16), HEMP, 4);
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
