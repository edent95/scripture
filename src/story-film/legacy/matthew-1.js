// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《马太福音》第 1 章故事版的画面：三组十四代的家谱（一条很长的光的线，里面有四位女子）、约瑟的梦、上帝与我们同在。
//
// 全卷（第 1–28 章）谁是哪种光，后面各章照这里：
//   和路加、马可完全一样：耶稣 金(GOLD)，马利亚 淡粉(MARY)，约瑟 天蓝(JOSEPH)，施洗约翰 橙(JOHN)，西门彼得 橙(JOHN)，别的门徒 稍大的蓝白(LAMP)，
//     来听的众人、税吏、罪人 蓝白(LAMP)，法利赛人与文士 淡紫(PHAR)，祭司长、祭司与撒都该人 米白(PRIEST)，彼拉多 紫加冠(KING)，兵丁 红(FOE)，
//     病人 灰的光带斑(SICK)，污灵与魔鬼 一团红黑的影，圣灵照经文画成鸽子，天使 一团暖白带细光(HOLY)，上帝只有高处来的光和声音。
//   马太另加：东方来的博士 青绿(MAGI，不画三个、不戴冠，经文没说几个人)；大希律 暗红紫加冠(HEROD)，他的儿子亚基老与分封王希律 紫加冠(KING)；
//     博士看见的星 青白的一点，四长四短的细芒，没有尾巴(STAR，用 star())；家谱里的四位女子 他玛 藕荷、喇合 杏黄、路得 麦绿、乌利亚的妻子 浅水蓝(WOMEN)。
//   「天国」画成马可第 1 章那扇敞开的大木门(gate)。
// matthewProps(K) 是全卷共用的布景：马可的 markProps 全部，再加星 star、梦 dream、塔城 babel、王宫 palace（外面）与 court（里面）、帐篷 tent、琴 lyre。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { JOSEPH, lukeProps as houses } from './luke-1.js';
import { FOE, HOLY, JOHN, KING, MARY, PHAR, PRIEST, RND, STONE, WOOD } from './luke-3.js';
import { SICK, markProps } from './mark-1.js';

export { FOE, HOLY, JOHN, JOSEPH, KING, MARY, PHAR, PRIEST, RND, SICK, STONE, WOOD };
export const MAGI = '112,222,206', HEROD = '196,84,128', STAR = '226,244,255', WOMEN = ['226,168,206', '250,190,132', '196,226,140', '150,216,238'];

export function matthewProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const X = markProps(K), { box, fade, haze, one, quad, shape } = X, { jerusalem, withChild } = houses(K);
  /** 博士看见的星：青白的一点，四长四短的细芒，没有尾巴 */
  const star = (x, y, now, k = 1, a = 1) => { if (a <= 0.01) return; haze(x, y, 90 * k, 90 * k, 0.8 * a, STAR); haze(x, y, 34 * k, 34 * k, 1 * a, STAR); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU - Math.PI / 2, q = (n % 2 ? 12 : 24 + 2 * Math.sin(now * 2 + n)) * k, w = (n % 2 ? 1.3 : 2) * k; path([[x + Math.cos(t + 1.57) * w, y + Math.sin(t + 1.57) * w], [x + Math.cos(t) * q, y + Math.sin(t) * q], [x - Math.cos(t + 1.57) * w, y - Math.sin(t + 1.57) * w]]); g.closePath(); fill(`rgba(${STAR},${0.95 * a})`); } light(x, y, 4.6 * k, STAR, a); };
  /** 梦：睡着的人上方一团云边的光景，里面画 f()。(x, y) 是中间，(sx, sy) 是睡着的人，k 梦有多清楚 */
  const dream = (x, y, rx, ry, k, now, sx, sy, f, c = '#26345e') => { if (k <= 0.02) return; const S = (m = 1) => { g.beginPath(); for (let n = 0; n <= 72; n++) { const t = (n / 72) * TAU, w = m * (1 + 0.035 * Math.sin(t * 3 + now * 0.5) + 0.03 * Math.sin(t * 5 - now * 0.4)); g.lineTo(x + Math.cos(t) * rx * w, y + Math.sin(t) * ry * w); } g.closePath(); };
    for (let n = 0; n < 5; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.08) pts.push([lerp(sx, x, q) + (n - 2) * lerp(2, 15, q) + Math.sin(q * 5 + now * 0.8 + n) * 5 * q, lerp(sy - 9, y + ry * 0.94, q)]); path(pts); ink(PALE, 0.5 * k, 1); }
    fade(k, () => { haze(x, y, rx * 1.5, ry * 1.6, 0.6, PALE); S(); fill(c); g.save(); S(); g.clip(); f(); g.restore(); for (let n = 0; n < 7; n++) { S(1.03 - n * 0.022); ink('30,38,74', 0.5 - n * 0.06, 6); } for (let n = 0; n < 4; n++) { S(1.02 + n * 0.035); ink('206,216,244', 0.55 - n * 0.13, 1.2); } }); };
  /** 塔城：巴比伦一带的方城墙，中间一层层往上收的塔。底边中间 (x, y) */
  const babel = (x, y, k, now, lit = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 150, 90, 0.5 * lit); for (let n = 0; n < 6; n++) { const w = 104 - n * 16, b = -26 - n * 15; box(-w / 2, b - 15, w, 15, n % 2 ? '#3a3350' : '#443a56', STONE, 0.95, 1.2); for (let e = -w / 2 + 6; e < w / 2 - 2; e += 8) seg(e, b - 12, e, b - 2, STONE, 0.25, 0.8); } path([[-7, -26], [-3, -104], [3, -104], [7, -26]]); g.closePath(); fill('#5a4c62'); ink(STONE, 0.8, 0.9); for (let n = 0; n < 14; n++) seg(-6.4 + n * 0.25, -30 - n * 5.2, 6.4 - n * 0.25, -30 - n * 5.2, STONE, 0.5, 0.7); box(-9, -128, 18, 12, '#5a6a9a', GOLD, 1, 1.1); box(-3, -124, 6, 8, `rgba(255,214,140,${lit})`);
    for (const [q, w, h] of [[-104, 26, 34], [-78, 22, 44], [74, 24, 42], [100, 24, 32]]) { box(q - w / 2, -h - 14, w, h, '#26305a', PALE, 0.7, 1); box(q - 3, -h - 6, 6, 8, `rgba(255,206,122,${0.85 * lit})`); } box(-128, -30, 256, 30, '#2f2c4a', STONE, 1, 1.5); for (const q of [-20, -10]) seg(-128, q, 128, q, STONE, 0.2, 0.6); for (let e = -126; e < 124; e += 12) box(e, -36, 7, 6, '#2f2c4a', STONE, 0.9, 0.9); for (const e of [-26, 26]) { box(e - 9, -46, 18, 46, '#34508a', GOLD, 0.95, 1.2); for (const q of [-36, -24, -12]) seg(e - 7, q, e + 7, q, GOLD, 0.5, 0.8); } box(-16, -30, 32, 30, '#0a1022', GOLD, 1, 1.3); box(-14, -28, 28, 28, `rgba(255,206,130,${0.75 * lit})`); });
  /** 半埋在地里的黑帐篷：老祖宗住的。底边中间 (x, y) */
  const tent = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, -10, 80, 50, 0.7); shape([[-56, 0], [-46.3, -16.8, -34.3, -33.6], [-16.1, -34.4, 1, -41], [18.1, -34.4, 36.3, -33.6], [48.3, -16.8, 58, 0]]); g.closePath(); fill('#3a2f3a'); ink(STONE, 1, 1.8); path([[-10, 0], [0, -36], [12, 0]]); g.closePath(); fill(`rgba(${GOLD},0.75)`); ink(STONE, 0.9, 1.2); for (const e of [-24, 26]) { const d = Math.sign(e); seg(d * 39, -29, e * 3, 2, STONE, 0.8, 0.9); seg(e * 3 - d, -3, e * 3 + d * 0.5, 4, WOOD, 1, 2); } for (const e of [-34, -20, 22, 38]) seg(e, -18, e * 1.16, 0, STONE, 0.35, 0.9); });
  /** 大卫的琴 */
  const lyre = (x, y, k, a = 1) => fade(a, () => at(x, y, 0.15, () => { g.scale(k, k); shape([[-14, -38], [-22, -18, -15, 0, 0, 2], [15, 0, 22, -18, 14, -38]]); ink(GOLD, 1, 3.2); seg(-17, -34, 17, -34, GOLD, 1, 2.6); for (let n = -3; n <= 3; n++) seg(n * 3.3, -34, n * 2.2, -2 - Math.abs(n), '255,244,214', 0.9, 0.8); }));
  /** 王宫外面：高台上几座平顶的方楼，底边中间 (x, y)，k=1 时宽 236、高约 124；lit 窗里的灯 */
  const palace = (x, y, k, now, { lit = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); quad([[-118, 0], [-104, -34], [104, -34], [118, 0]], '#2a2c4c', STONE, 1, 1.5); for (const q of [-24, -12]) seg(-114 - q * 0.4, q, 114 + q * 0.4, q, STONE, 0.22, 0.7); for (const [q, w, h] of [[-72, 48, 58], [66, 60, 48], [0, 62, 84]]) { box(q - w / 2, -34 - h, w, h, '#34345a', STONE, 1, 1.4); for (let m = 9; m < h; m += 9) seg(q - w / 2, -34 - h + m, q + w / 2, -34 - h + m, STONE, 0.15, 0.6); box(q - w / 2 - 4, -38 - h, w + 8, 6, '#4a4468', STONE, 1, 1.2); for (const e of [-0.3, 0.3]) box(q + e * w - 4, -34 - h + 14, 8, 14, `rgba(${HEROD},${0.25 + 0.6 * lit})`, GOLD, 0.8, 1); } box(-11, -62, 22, 28, `rgba(255,196,130,${0.3 + 0.6 * lit})`, GOLD, 1, 1.4); for (let n = 0; n < 5; n++) box(-14 - n * 4, -34 + n * 6.8, 28 + n * 8, 7, '#434c6a', STONE, 0.9, 0.9); });
  /** 王宫里面：方柱、台阶上的王座（坐着的光在 (tx, 136)）；dim 暗下去多少 */
  const court = (now, tx = 300, dim = 0) => { g.fillStyle = '#1f1a38'; g.fillRect(L, -400, R - L, 1100); box(L, 10, R - L, 14, '#3a2f52', GOLD, 0.8, 1.3); for (let x = L + 20; x < R; x += 92) { if (Math.abs(x + 9 - tx) < 44) continue; box(x, 38, 18, 158, '#3f3a62', STONE, 0.85, 1.2); for (const e of [5, 12]) seg(x + e, 44, x + e, 190, STONE, 0.25, 0.8); box(x - 6, 26, 30, 12, '#8a6c38', GOLD, 0.95, 1); box(x - 5, 192, 28, 9, '#59607c', STONE, 0.9, 1); } g.fillStyle = '#29213c'; g.fillRect(L, 200, R - L, 500); seg(L, 200, R, 200, GOLD, 0.8, 1.3); for (let n = 1; n < 7; n++) seg(L, 200 + n * (6 + n), R, 200 + n * (6 + n), STONE, 0.18, 0.7); for (let n = -14; n < 20; n++) seg(200 + n * 40, 200, 200 + n * 74, 300, STONE, 0.13, 0.7); haze(tx, 130, 130, 100, 0.8 * (1 - dim), HEROD); for (let n = 0; n < 3; n++) box(tx - 62 + n * 12, 206 - n * 11, 124 - n * 24, 11.4, '#4a4468', STONE, 1, 1.2); box(tx - 26, 96, 52, 88, '#5a2f4c', GOLD, 1, 1.8); box(tx - 19, 104, 38, 48, '#76405e', GOLD, 0.7, 1); for (const e of [-30, 22]) box(tx + e, 142, 8, 42, '#8a6c38', GOLD, 1, 1.1); box(tx - 31, 156, 62, 10, '#8a6c38', GOLD, 1, 1.2); if (dim > 0) { g.fillStyle = `rgba(6,8,20,${0.5 * dim})`; g.fillRect(L, -400, R - L, 1100); } };
  const { crown } = X, king = (x, y, c, now, r = 7, a = 1) => { one(x, y, c, r, a, now); crown(x, y - r - 3, r / 8.5, a); };
  /** 从天上降下来的光：上头一片柔光，光点散着往下落、越落越聚；不画从天上打下来的光线 */
  const descend = (x, y, k, now, c = HOLY, top = -140, wide = 118) => { if (k <= 0.01) return; haze(x, top + 60, 280, 210, 0.9 * k); haze(x, y - 40, wide * 0.9, 120, 0.6 * k); for (let n = 0; n < 46; n++) { const t = (now * 0.1 + n * 0.618) % 1, u = ((n * 0.755) % 1) - 0.5; if (t > k) continue; ell(x + u * lerp(wide * 2, 26, t) + Math.sin(now * 0.8 + n) * 3, lerp(top, y - 12, t), 1.7, 2.2); fill(`rgba(${n % 3 ? c : GOLD},${0.95 * k * Math.sin(Math.PI * t)})`); } };
  return { ...X, babel, court, descend, dream, jerusalem, king, lyre, palace, star, tent, withChild };
}

export const BEATS = [
  { at: '是耶稣基督的家谱', set: 'open', dur: 7, p: {} },
  { at: '接下来是一长串名字', set: 'line', dur: 7.5, p: {} },
  { at: '第一段从亚伯拉罕起', set: 'first', dur: 7.5, p: {} },
  { at: '第二段从大卫起', set: 'second', dur: 7.5, p: {} },
  { at: '那正是百姓被迁到巴比伦的时候', set: 'exile', dur: 7.5, p: {} },
  { at: '第三段从迁到巴比伦以后算起', set: 'third', dur: 7.5, p: {} },
  { at: '那称为基督的耶稣', set: 'joined', dur: 7, p: {} },
  { at: '中间也提到了几位女子', set: 'women', dur: 7.5, p: {} },
  { at: '从他玛生法勒斯和谢拉', set: 'tamar', dur: 6.5, p: {} },
  { at: '从喇合生波阿斯', set: 'rahab', dur: 6.5, p: {} },
  { at: '从路得生俄备得', set: 'ruth', dur: 7, p: {} },
  { at: '从乌利亚的妻子生所罗门', set: 'uriah', dur: 7, p: {} },
  { at: '家谱末了自己算了一笔', set: 'count', dur: 8, p: {} },
  { at: '两个人还没有同住', set: 'apart', dur: 7, p: {} },
  { at: '悄悄地解除婚约', set: 'cord', dur: 7, p: {} },
  { at: '不要怕把你的妻子马利亚娶过来', set: 'sleep', dur: 7, p: {} },
  { at: '因为他要把自己的百姓', set: 'save', dur: 7.5, p: {} },
  { at: '童女要怀孕生子', set: 'prophet', dur: 7, p: {} },
  { at: '上帝与我们同在', set: 'with', dur: 7.5, p: {} },
  { at: '把妻子娶了过来', set: 'fetch', dur: 7.5, p: {} },
  { at: '直到她生了儿子', set: 'wait', dur: 8, p: {} },
  { at: '约瑟给孩子取名叫耶稣', set: 'named', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { X, babel, box, crown, curve, day, descend, dream, angel, fade, far, G, gold, ground, haze, house, jerusalem, king, lamp, lyre, mat, olive, one, prints, quad, rings, road, room, say, scroll, shape, stone, star, tent, tufts, village, walk, wild, withChild } = matthewProps(K);
  /** 光一个传一个：P 路，N 个人，t 传到第几个；col(n) 颜色 */
  const chain = (P, N, t, now, { r = 4.2, col = () => LAMP, size = () => 1, line = 1.4 } = {}) => { const pts = []; for (let q = 0; q <= 1.0001; q += 1 / (N * 5)) { const u = q * (N - 1); if (u > t) break; pts.push(P(q)); } if (pts.length > 1) { path(pts); ink(GOLD, 0.85, line); } for (let n = 0; n < N; n++) { const [x, y] = P(n / (N - 1)), k = cl(t - n + 1); ell(x, y, 1.5, 1.5); fill(`rgba(${PALE},0.45)`); if (k > 0) { one(x, y, col(n), r * size(n) * (1 + 0.5 * Math.max(0, 1 - Math.abs(t - n))), k, now); } } };
  const poly = (T) => (t) => { const u = cl(t) * (T.length - 1), n = Math.min(T.length - 2, Math.floor(u)), f = u - n; return [lerp(T[n][0], T[n + 1][0], f), lerp(T[n][1], T[n + 1][1], f)]; };

  return {
    open({ s, now }) {
      sky(1); ground(212, '#161f3b'); const k = ramp(s, 0.2, 5), w = lerp(40, 250, k); haze(200, 180, 210, 100, 0.8);
      const a = [66, 112], b = [306, 104], c = [200, 178];
      tent(a[0], a[1] + 14, 0.72, now); one(a[0], a[1] + 24, '255,236,196', 6, 1, now); { const [x, y] = b; box(x - 13, y - 18, 26, 34, '#5a3a62', GOLD, 1, 1.4); box(x - 18, y + 8, 36, 8, '#8a6c38', GOLD, 1, 1.1); box(x - 24, y + 16, 48, 6, '#434c6a', STONE, 1, 1); king(x, y, KING, now, 6.5); lyre(x + 42, y + 20, 0.7); }
      const P = curve([80, 134], [150, 70], [220, 62], [286, 104]), Q = curve([318, 122], [330, 160], [268, 158], [212, 166]), t = ramp(s, 1, 6.4) * 2; for (const [F, q] of [[P, cl(t)], [Q, cl(t - 1)]]) { const pts = []; for (let u = 0; u <= q + 0.001; u += 0.04) pts.push(F(u)); if (pts.length > 1) { path(pts); ink(GOLD, 0.95, 1.6); } for (let n = 1; n < 9; n++) if (n / 9 < q) { const [x, y] = F(n / 9); light(x, y, 2.2, LAMP, 1); } }
      scroll(200, 222, w, 58, k, 1, 4); const z = ramp(s, 5, 6.6); gold(200, 172, now, 8 * z + 0.01, z > 0.5 ? 3 : 0, z);
    },
    line({ s, now }) {
      // 一条弯弯曲曲的路从山那边下来，一点光传给下一点光
      sky(1); hills(92, L, R, 0.9); g.fillStyle = '#121b36'; g.fillRect(L, 91, R - L, 500); ground(96, '#152040', 0.3); tufts(120, 150, now, 46); const T = Array.from({ length: 61 }, (_, n) => { const u = n / 60, d = 0.12 + 0.88 * u ** 1.15; return [200 + Math.sin(u * 13.2) * 190 * d, lerp(94, 274, u ** 1.1)]; }), P = poly(T), t = ramp(s, 0.2, 7) * 41; for (let q = 0; q < 60; q++) { const u = q / 60; path([T[q], T[q + 1]]); ink('90,82,104', 0.7, 3 + u * 13); } const pts = T.slice(0, Math.floor((t / 41) * 60) + 1); if (pts.length > 1) { path(pts); ink(GOLD, 0.9, 1.6); }
      for (let n = 0; n < 42; n++) { const [x, y] = P(n / 41), k = cl(t - n + 1), r = 1.7 + (n / 41) * 4.2; if (k > 0) { one(x, y - r, LAMP, r * (1 + 0.6 * Math.max(0, 1 - Math.abs(t - n))), k, now); if (n % 3 === 1 && n > 8 && t - n < 2.5 && t > n) say(x, y - r, 0.6, now, GOLD, 1, 22, 7, 0.6); } } haze(200, 90, 180, 50, 0.6);
    },
    first({ s, now }) {
      sky(1); far(150, 0.7); shape([[L, 214], [-60, 222, 60, 214], [200, 204, 300, 158], [340, 140, 420, 138], [R, 132], [R, 700], [L, 700]]); g.closePath(); fill('#18223f'); ink(PALE, 0.8, 1.2); tufts(236, 40, now, 24); tent(52, 212, 1.05, now); tent(-50, 216, 0.7, now); for (const [x, y, k] of [[-150, 214, 0.6], [118, 206, 0.46]]) tent(x, y, k, now);
      const t = ramp(s, 0.3, 6.4) * 13, P = curve([50, 234], [150, 262], [250, 222], [344, 162]); chain(P, 14, t, now, { r: 5, col: (n) => (n === 0 ? '255,236,196' : n === 13 ? KING : LAMP), size: (n) => (n === 0 || n === 13 ? 1.5 : 1) });
      const k = ramp(s, 5.4, 7); village(356, 142, 0.42, 0.9, now); fade(k, () => { crown(344, 150, 1.3); lyre(378, 178, 0.75); }); haze(344, 160, 70 * k + 1, 50 * k + 1, k, KING);
    },
    second({ s, now }) {
      sky(1); far(150, 0.6); ground(156, '#161f3c'); jerusalem(96, 176, 0.56, now); const t = ramp(s, 0.3, 6.6) * 13, P = curve([96, 192], [150, 270], [250, 236], [372, 250]); chain(P, 14, t, now, { r: 5.2, col: () => KING }); for (let n = 0; n < 13; n++) { const [x, y] = P(n / 13), k = cl(t - n + 1); fade(k, () => crown(x, y - 8, 0.62)); } // 这一段都是王
      const k = ramp(s, 4.6, 7.2); haze(410, 150, 190, 90, 0.8 * k, FOE); haze(380, 80, 260, 70, 1.2 * k, '6,4,12'); K.clouds(0.75 * k, 60 * (1 - k)); // 往后天色暗下来
    },
    exile({ s, now }) {
      sky(0.7); haze(40, 130, 170, 90, 0.8, '226,110,70'); far(142, 0.7); ground(148, '#1b2140'); // 左边：倒了的城墙，冒着烟；右边：巴比伦
      for (let n = 0; n < 6; n++) { const x = -40 + n * 26, pts = []; for (let q = 0; q <= 1.001; q += 0.06) pts.push([x + Math.sin(q * 6 + now * 0.7 + n) * (4 + q * 14) + q * 16, 124 - q * 100]); path(pts); ink('150,140,156', 0.45, 3.4); }
      { const W = [[-420, 178], [-420, 128], [-70, 128], [-70, 134], [-46, 134], [-40, 146], [-18, 150], [-10, 162], [6, 158], [14, 172], [36, 170], [44, 178]], V = [[78, 178], [82, 154], [96, 150], [104, 132], [124, 130], [130, 146], [140, 152], [146, 178]]; for (const S of [W, V]) { path(S); g.closePath(); fill('#2c3654'); ink(STONE, 1, 1.4); } for (let n = 0; n < 18; n++) { const [a, b] = RND[n + 200]; stone(20 + a * 110, 182 + b * 12, 0.6 + b * 0.5, n); } } for (const [x, h] of [[-20, 18], [112, 22], [-90, 22]]) G ? X.sun && fade(0.95, () => { shape([[x - 7, 150], [x - 10, 138, x, 150 - h], [x + 9, 138, x + 7, 150]]); g.closePath(); fill('rgba(240,140,70,0.9)'); }) : 0;
      babel(350, 170, 0.5, now); const P = curve([62, 186], [120, 262], [250, 262], [348, 178]); road(P, 26, 10); const t = ramp(s, 0, 7); for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 60], q = t * 1.05 - 0.02 - n * 0.022, u = cl(q); if (q > 1) continue; const [x, y] = P(u); if (q > 0) one(x + (a - 0.5) * 16, y - 4 + (b - 0.5) * 9, n === 3 ? KING : LAMP, n === 3 ? 4.8 : 3.4, 1, now); } for (const q of [0.18, 0.42, 0.66]) { const u = cl(t * 1.05 - q * 0.9), [x, y] = P(u); if (u > 0 && u < 0.98) { one(x, y - 20, FOE, 4.6, 1, now); seg(x + 8, y - 6, x + 11, y - 42, STONE, 1, 1.4); path([[x + 9, y - 41], [x + 11.4, y - 50], [x + 14, y - 41]]); g.closePath(); fill('rgb(214,222,240)'); } }
    },
    third({ s, now }) {
      sky(1); far(134, 0.7); ground(140, '#17203d'); babel(344, 160, 0.5, now, 0.8); tufts(160, 100, now, 40); village(60, 236, 0.42, 0.8, now, 0.3); const t = ramp(s, 0.2, 6.6) * 12, P = curve([344, 172], [300, 250], [180, 176], [84, 246]); road((q) => { const [x, y] = P(q); return [x, y + 4]; }, 8, 16, 0.7); chain(P, 13, t, now, { r: 5, col: (n) => (n === 12 ? JOSEPH : LAMP), size: (n) => (n === 12 ? 1.5 : 1) }); const k = ramp(s, 6, 7.4); rings(...P(1), k, JOSEPH, 2, 13, now); // 从巴比伦一路传回来，最后是约瑟
    },
    joined({ s, now }) {
      sky(1); ground(220, '#161f3b'); const k = ramp(s, 0.4, 2.6), u = ramp(s, 2.6, 5.6); const P = (t) => [lerp(-90, 116, t), 168 + Math.sin(t * 9) * 10]; { const pts = []; for (let q = 0; q <= 1; q += 0.02) pts.push(P(q)); path(pts); ink(GOLD, 0.9, 1.6); path(pts.map(([x, y]) => [x - 300, y])); ink(GOLD, 0.5, 1.6); } for (let n = 0; n < 7; n++) { const [x, y] = P(n / 7); one(x, y, LAMP, 4.6, 1, now); } one(116, 168, JOSEPH, 9, 1, now); rings(116, 168, 0.8, JOSEPH, 2, 15, now);
      // 父传子的线到约瑟为止；孩子的金光从马利亚那里亮出来
      const mx = 252, my = 158; g.setLineDash([2, 5]); g.beginPath(); g.moveTo(132, 168); g.quadraticCurveTo(190, 190, mx - 16, my + 4); ink('240,214,226', 0.9 * k, 1.5); g.setLineDash([]); one(mx, my, MARY, 9 * k + 0.01, k, now); descend(mx, my + 32, u, now, HOLY, -140, 80); haze(mx, my + 30, 120 * u + 1, 90 * u + 1, u); light(mx + 1, my + 32, 8 * u, GOLD, u); g.beginPath(); g.arc(mx + 1, my + 28, 22, -0.35, Math.PI + 0.35); ink(MARY, u, 2); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; seg(mx + 1 + Math.cos(t) * 13, my + 32 + Math.sin(t) * 13, mx + 1 + Math.cos(t) * 17, my + 32 + Math.sin(t) * 17, GOLD, u, 1.3); }
    },
    women({ s, now }) {
      sky(1); far(132, 0.7); ground(138, '#17203d'); tufts(236, 40, now, 30); haze(200, 200, 300, 70, 0.6); // 一条线走过四个地方，每到一处，一位女子的光走进来
      tent(56, 172, 0.72, now); box(118, 116, 72, 56, '#2b3554', STONE, 1, 1.3); for (let y = 126; y < 172; y += 9) seg(118, y, 190, y, STONE, 0.2, 0.6); box(114, 111, 80, 6, '#3a4666', STONE, 1, 1); box(146, 130, 16, 14, 'rgba(255,214,150,0.95)', WOOD, 1, 1.6); path([[158, 145], [160, 154], [157, 164]]); ink('232,70,62', 1, 2.4); for (let n = 0; n < 15; n++) G.stalk(214 + n * 5.4, 172 + (n % 3) * 3, 34 + RND[n][0] * 7, { now, w: 1.3 }); house(346, 174, 0.66, now, { stair: 0 });
      const P = (u) => [lerp(-20, 420, u), 214 + 9 * Math.sin(u * 7.3) + 5 * Math.sin(u * 17 + 1)], pts = Array.from({ length: 81 }, (_, n) => P(n / 80)); path([[L, 220], ...pts, [R, 216]]); ink(GOLD, 0.9, 1.7); for (let n = 0; n < 27; n++) { const [x, y] = P(n / 26); one(x, y, LAMP, 3.8, 0.9, now); } for (let n = 0; n < 16; n++) for (const [a, b] of [[-32, -24], [432, 24]]) one(a + b * n, 219 + Math.sin(n) * 3, LAMP, 3.6, 0.8, now);
      [56, 154, 252, 346].forEach((x0, n) => { const k = ramp(s, 0.4 + n * 1.35, 2.2 + n * 1.35), y1 = P((x0 + 20) / 440)[1], y = lerp(178, y1, k); haze(x0, y, 40, 34, k, WOMEN[n]); one(x0, y, WOMEN[n], lerp(5, 9, k), lerp(0.35, 1, k), now); rings(x0, y, k, WOMEN[n], 2, 14, now); });
    },
    tamar({ s, now }) {
      sky(1); far(150, 0.7); ground(156, '#17203d'); tent(300, 184, 1.5, now); tent(54, 172, 0.7, now); const c = WOMEN[0], x = 170, y = 196; haze(x, y, 130, 80, 0.8, c); mat(x, 246, 78); one(x, y, c, 10, 1, now); rings(x, y, 0.7, c, 2, 17, now); [[96, 200, 7, 0.8], [122, 220, 5.2, 2.6]].forEach(([u, v, z, t0]) => { const k = ramp(s, t0, t0 + 1.8), px = lerp(x, u, k), py = lerp(y, v, k); haze(px, py, 36 * k + 1, 28 * k + 1, k, LAMP); one(px, py, LAMP, z * k + 0.01, k, now); }); // 先出来一个，又出来一个
      jar(368, 250, 44, 1); seg(248, 254, 338, 244, WOOD, 1, 4); ell(339, 244, 4, 4); fill('#8a6a44'); ink(WOOD, 1, 1); const u = ramp(s, 4.4, 6.2), pts = []; for (let q = 0; q <= u; q += 0.05) pts.push([lerp(88, -60, q), 202 + Math.sin(q * 8) * 8]); if (pts.length > 1) { path(pts); ink(GOLD, 0.95, 1.6); for (let n = 1; n < 6; n++) if (n / 6 < u) light(lerp(88, -60, n / 6), 202 + Math.sin((n / 6) * 8) * 8, 3.4, LAMP, 1); }
    },
    rahab({ s, now }) {
      sky(1); far(196, 0.6); ground(204, '#17203d'); // 城墙上的一扇窗，朱红的绳子垂下来
      box(70, 44, R, 164, '#2b3554', STONE, 1, 1.6); for (let y = 58, m = 0; y < 206; y += 14, m++) { seg(70, y, R, y, STONE, 0.2, 0.7); for (let x = 70 + (m % 2) * 16; x < R; x += 32) seg(x, y, x, Math.min(206, y + 14), STONE, 0.16, 0.6); } box(62, 36, R, 10, '#3a4666', STONE, 1, 1.4); for (const x of [96, 300, 352]) box(x, 62, 12, 16, '#0a1022', STONE, 0.8, 1); box(176, 82, 58, 48, '#0a1022'); { const q = g.createRadialGradient(205, 110, 4, 205, 110, 44); q.addColorStop(0, 'rgba(255,214,150,0.95)'); q.addColorStop(1, 'rgba(160,104,70,0.8)'); g.fillStyle = q; g.fillRect(178, 84, 54, 44); } box(176, 82, 58, 48, null, WOOD, 1, 3); box(170, 130, 70, 6, '#6a4e34', WOOD, 1, 1.2); one(205, 110, WOMEN[1], 9, 1, now); rings(205, 110, 0.6, WOMEN[1], 1, 15, now);
      const k = ramp(s, 0.4, 3), pts = []; for (let q = 0; q <= k + 0.001; q += 0.04) pts.push([222 + Math.sin(q * 5 + now * 0.7) * 5 * q, 132 + q * 82]); path(pts); ink('120,24,28', 1, 6); path(pts); ink('232,70,62', 1, 3.6); for (let n = 1; n < pts.length; n += 1) seg(pts[n][0] - 1.6, pts[n][1] - 1, pts[n][0] + 1.6, pts[n][1] - 2.6, '255,170,150', 0.9, 0.9); const z = ramp(s, 3, 5.4), bx = lerp(205, 128, z), by = lerp(116, 236, z); haze(bx, by, 40 * z + 1, 30 * z + 1, z, LAMP); one(bx, by, LAMP, 6.4 * z + 0.01, z, now); ring(bx, by, 11, WOMEN[1], z, 1.4); if (z > 0.8) { path(Array.from({ length: 21 }, (_, n) => [128 - n * 14, 236 + Math.sin(n * 0.5) * 7])); ink(GOLD, (z - 0.8) * 5, 1.6); }
    },
    ruth({ s, now }) {
      day(0.7); far(128, 0.9); ground(134, '#33304a'); village(74, 150, 0.4, 0.5, now); for (let n = 0; n < 300; n++) { const [a, b, c] = RND[n], x = L + ((n * 0.618 + a * 0.02) % 1) * 1240, u = Math.floor(n / 60) / 5, y = 158 + u * 52; if (x > 20 && x < 370 && u > 0.35) continue; G.stalk(x, y, 26 + u * 22 + c * 6, { now, w: 1.2 + u * 0.5 }); } const cut = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = -5; n <= 5; n++) { shape([[n * 2.4, 0], [n * 0.6, -14, n * 3.4, -34]]); ink('222,190,112', 1, 1.6); ell(n * 3.7, -38, 2, 5, n * 0.1); fill('rgb(250,216,140)'); } seg(-6, -14, 6, -15, WOOD, 1, 2.6); }); cut(214, 218, 1.1); cut(252, 250, 1.3); cut(-60, 214, 1); cut(330, 236, 1.2);
      const t = ramp(s, 0, 5.6), P = curve([300, 268], [240, 272], [160, 268], [92, 236]); for (let n = 0; n < 9; n++) { const q = 0.08 + n * 0.1, [x, y] = P(q); if (q > t) { seg(x - 8, y + 5, x + 8, y + 1, '250,216,140', 1, 1.8); ell(x + 10, y + 0.6, 4, 2, -0.2); fill('rgb(250,216,140)'); } } const [x, y] = P(t); prints(P, t, WOMEN[2], 1, 0.06); one(x, y - 8, WOMEN[2], 9, 1, now); rings(x, y - 8, 0.8, WOMEN[2], 2, 15, now); at(x + 18, y + 2, 0, () => { g.scale(0.5 + t * 0.5, 0.5 + t * 0.5); for (let n = -3; n <= 3; n++) { seg(n * 1.6, 4, n * 4, -20, '222,190,112', 1, 1.6); ell(n * 4.2, -23, 1.8, 4, n * 0.1); fill('rgb(250,216,140)'); } }); // 一路拾麦穗
      const z = ramp(s, 5.4, 6.8); one(x - 22, y + 2, LAMP, 5.6 * z + 0.01, z, now); ring(x - 22, y + 2, 10, WOMEN[2], z, 1.3);
    },
    uriah({ s, now }) {
      sky(1); far(158, 0.6); ground(164, '#17203d'); box(-180, 74, 290, 98, '#2b3458', STONE, 1, 1.5); for (let y = 86, m = 0; y < 172; y += 12, m++) { seg(-180, y, 110, y, STONE, 0.17, 0.6); for (let x = -180 + (m % 2) * 13; x < 110; x += 26) seg(x, y, x, Math.min(172, y + 12), STONE, 0.13, 0.6); } box(-186, 68, 302, 8, '#3a4470', STONE, 1, 1.3); for (const x of [-120, -50, 30, 74]) box(x - 6, 104, 12, 20, `rgba(${GOLD},0.75)`, GOLD, 0.8, 1); king(62, 54, KING, now, 8); // 王在宫顶上
      house(286, 196, 1.35, now, { lit: 1 - ramp(s, 0.4, 2.4) * 0.8, stair: 1 }); at(224, 206, 0, () => { seg(16, 4, 26, -72, WOOD, 1, 2.4); path([[23, -70], [28, -88], [31, -69]]); g.closePath(); fill('#aab4cc'); ink(LAMP, 1, 1); ell(0, -18, 19, 23, 0.12); fill('#6a4a36'); ink(GOLD, 1, 2); ell(0, -18, 12, 15, 0.12); ink(GOLD, 0.6, 1); ell(0, -18, 4, 4); fill('#a5813f'); ink(GOLD, 1, 1); }); // 乌利亚的盾和枪靠在门外，人没有回来
      const k = ramp(s, 0.6, 2.6), z = ramp(s, 4, 6), P = curve([292, 218], [250, 262], [170, 268], [116, 234]), t = ramp(s, 1.4, 4.4); if (k < 1) ring(258, 238, 8, PALE, 1 - k, 1.6); g.setLineDash([3, 4]); ring(258, 238, 8, PALE, 0.8 * k, 1.4); g.setLineDash([]); prints(P, t, WOMEN[3], 1, 0.07); const [x, y] = P(t); one(x, y - 8, WOMEN[3], 9, 1, now); rings(x, y - 8, 0.7, WOMEN[3], 2, 15, now); fade(z, () => king(x - 36, y + 8, LAMP, now, 5.6)); 
    },
    count({ s, now }) {
      sky(1); const Y = [70, 142, 214]; Y.forEach((y, r) => { const t = ramp(s, 0.2 + r * 2.1, 2.3 + r * 2.1) * 14, P = (q) => [lerp(66, 334, q), y + Math.sin(q * 6.28 + r) * 3]; haze(200, y, 220, 30, 0.5 * cl(t / 14)); chain(P, 14, t, now, { r: 5.6, col: (n) => (r === 0 && n === 0 ? '255,236,196' : (r === 0 && n === 13) || r === 1 ? KING : r === 2 && n === 13 ? GOLD : r === 2 && n === 12 ? JOSEPH : LAMP), size: (n) => (n === 13 && r === 2 ? 1.6 : 1) }); for (let n = 0; n < 14; n++) if (n < t) seg(P(n / 13)[0], y + 15, P(n / 13)[0], y + 24, GOLD, cl(t - n), 2); }); // 每一个人下面划一道，一行正好十四道
      tent(30, 80, 0.44, now); { const k = ramp(s, 1.8, 2.6); fade(0.3 + 0.7 * k, () => { crown(368, 66, 1.4); lyre(368, 96, 0.55); crown(32, 138, 1.4); lyre(32, 168, 0.55); }); } babel(368, 158, 0.23, now); babel(32, 230, 0.23, now); const k = ramp(s, 6.4, 7.8); rings(334, 214, k, GOLD, 3, 14, now); haze(334, 214, 70 * k + 1, 60 * k + 1, k);
    },
    apart({ s, now }) {
      sky(1); far(150, 0.8); ground(156, '#17203d'); village(200, 170, 0.6, 0.35, now, 0.4); tufts(180, 80, now, 40); house(82, 216, 1.15, now, { stair: -1, c: '#2a3a62' }); house(320, 216, 1.15, now, { stair: 1, c: '#3a3158' }); olive(200, 214, 1, now); const mx = 300, my = 232, jx = 104, jy = 238; one(jx, jy, JOSEPH, 8.4, 1, now); rings(jx, jy, 0.6, JOSEPH, 1, 14, now); g.beginPath(); g.moveTo(jx + 16, jy + 4); g.quadraticCurveTo(200, 276, mx - 16, my + 6); ink(GOLD, 0.8, 1.6);
      const k = ramp(s, 1.2, 5.6); descend(mx, my + 8, ramp(s, 0.4, 3.4), now, HOLY, -140, 70); withChild(mx, my, MARY, GOLD, now, k * 1.5, 9); haze(mx, my + 14, 60 * k + 1, 44 * k + 1, 0.9 * k); 
    },
    cord({ s, now }) {
      room(now, { win: 312, FY: 214, view: () => { sky(1); at(312, 124, 0, () => house(0, 0, 0.52, now, { stair: 0, c: '#3a3158' })); light(312, 119, 2.6, MARY, 1); } }); lamp(66, 118, now, 1, 1.4); box(46, 126, 46, 6, '#5a4430', WOOD, 1, 1); jar(34, 220, 40, 0.9); haze(170, 214, 170, 70, 0.6); mat(150, 254, 70); const jx = lerp(176, 118, ramp(s, 3.4, 6.4)), jy = 220; one(jx, jy, JOSEPH, 10, 1, now); rings(jx, jy, 0.5, JOSEPH, 2, 17, now);
      // 系着两个人的那条绳，结被他一点一点轻轻解开
      const k = ramp(s, 0.6, 5), kx = 236, ky = 184, off = 34 * k; shape([[jx + 14, jy - 4], [lerp(200, 180, k), 216, kx - off, ky + off * 0.6]]); ink(GOLD, 1, 2.6); shape([[312, 128], [288, 150, kx + off, ky - off * 0.3]]); ink(GOLD, 1, 2.6); if (k < 0.97) at(kx, ky, -0.45, () => { const w = lerp(1, 2.1, k); g.globalAlpha = 1 - k * 0.5; for (let n = 0; n < 3; n++) { ell((n - 1) * 6.5 * w, 0, 4.6 * w, 11 * w, 0.35); fill(n % 2 ? '#a5813f' : '#8a6c38'); ink('255,232,176', 1, 1.8); } g.globalAlpha = 1; });
    },
    sleep({ s, now }) {
      const k = ramp(s, 0.4, 2.6); room(now, { FY: 224 }); jar(22, 230, 42, 0.9); lamp(368, 214, now, 0.5, 1); mat(200, 268, 96); one(200, 252, JOSEPH, 9, 0.9, now); for (let n = 0; n < 2; n++) { const q = (now * 0.16 + n / 2) % 1; ell(200, 252, 14 + q * 22, 8 + q * 9); ink(JOSEPH, 0.7 * (1 - q), 1.2); }
      dream(200, 116, 158, 82, k, now, 200, 250, () => { const u = ramp(s, 3, 6.2); for (const [a, b, r] of RND.slice(0, 26)) { ell(40 + a * 320, 40 + b * 150, 0.6 + r, 0.6 + r); fill('rgba(214,224,248,0.7)'); } g.fillStyle = '#1c2850'; g.fillRect(0, 164, 400, 60); house(148, 166, 0.85, now, { stair: 0, c: '#2a3a62' }); angel(214, 78, now, 1, 0.68); say(214, 78, 1.3, now, HOLY, 1, 46, 24, 0.4); withChild(lerp(322, 206, u), 154, MARY, GOLD, now, 0.9, 6.8); one(174, 160, JOSEPH, 6.4, 1, now); ring(174, 160, 11, JOSEPH, 0.7, 1.1); });
    },
    save({ s, now }) {
      day(0.3); far(112, 0.8); g.fillStyle = '#1c2646'; g.fillRect(L, 138, R - L, 700); // 一个又深又黑的大坑：金光下去，把坑底的人一个个领上来
      const E = [[12, 138], [26, 176], [20, 214], [34, 256], [56, 272], [130, 270], [156, 242], [178, 214], [200, 176], [226, 138]]; path(E); g.closePath(); fill('#0a0812'); g.save(); path(E); g.closePath(); g.clip(); haze(90, 262, 120, 80, 1.3, '170,34,44'); for (let n = 0; n < 6; n++) { const pts = []; for (let x = 10; x <= 230; x += 12) pts.push([x, 232 + n * 7 + Math.sin(x * 0.05 + now * 0.7 + n) * 3]); path(pts); ink(FOE, 0.4, 1.1); } g.restore(); path([[L, 138], ...E, [R, 138]]); ink(STONE, 0.95, 1.6);
      const P = curve([86, 254], [150, 262], [180, 190], [232, 130]), t = ramp(s, 1.6, 7.2), down = ramp(s, 0, 1.6), gx = lerp(lerp(190, 90, down), 300, t), gy = t > 0 ? lerp(248, 104, cl(t * 1.7)) : lerp(-20, 248, down); haze(gx, gy, 130, 90, 1);
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 90], q = t * 1.95 - 0.05 - n * 0.05, u = cl(q), x0 = 46 + ((n * 0.618) % 1) * 92, y0 = 250 + b * 12; let [x, y] = P(u); const m = cl(u * 6), z = cl((q - 1) * 2.4); x = lerp(x0, x, m); y = lerp(y0, y, m); if (z > 0) { const e = [240 + n * 9.8, 131 - (n % 2) * 9]; x = lerp(232, e[0], z); y = lerp(130, e[1], z); } const up = cl(u * 1.4); one(x, y, up > 0.3 ? LAMP : '150,140,166', lerp(4, 5.4, up), lerp(0.6, 1, up), now); if (up > 0.5) ring(x, y, 10, GOLD, up, 1.2); } gold(gx, gy, now, 10, 3);
    },
    prophet({ s, now }) {
      sky(1); ground(206, '#161f3b'); const k = ramp(s, 0.6, 4.4); scroll(200, 236, 280, 62, 1, 1, 4); haze(200, 214, 190, 60, 0.8); one(44, 226, '104,214,198', 7, 1, now); say(44, 226, -0.8, now, '104,214,198', 1, 40, 12, 0.5); // 从前那位先知
      for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n + 10], q = (now * (0.08 + c * 0.06) + b) % 1; light(200 + (a - 0.5) * lerp(230, 40, q), lerp(210, 116, q), 1.5, GOLD, Math.sin(Math.PI * q) * ramp(s, 0, 1.5)); } const y = lerp(180, 88, k); haze(200, y, 110 * k + 1, 90 * k + 1, k, MARY); withChild(200, y, MARY, GOLD, now, ramp(s, 2.6, 5.4) * 1.5, 12 * k + 0.5, k); const u = ramp(s, 4, 6); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; seg(200 + Math.cos(t) * 50, y + 10 + Math.sin(t) * 50, 200 + Math.cos(t) * (n % 2 ? 58 : 66), y + 10 + Math.sin(t) * (n % 2 ? 58 : 66), HOLY, 0.9 * u, 1.4); }
    },
    with({ s, now }) {
      sky(1); far(128, 0.6); ground(134, '#17203d'); const k = ramp(s, 0.2, 3.8), x = 200, y = lerp(-60, 212, k), lit = ramp(s, 3, 6); for (const [a, b, z] of [[-150, 190, 1], [-20, 176, 0.8], [76, 166, 0.66], [324, 166, 0.66], [424, 178, 0.8], [560, 192, 1]]) house(a, b, z, now, { lit: 0.12 + 0.88 * lit, stair: a < 200 ? -1 : 1 }); haze(x, y, 230, lerp(120, 130, k), 1); haze(200, -80, 240, 120, 1 - k * 0.6, HOLY);
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 10], q = (now * (0.1 + c * 0.05) + b) % 1; if (lerp(-80, 200, q) < y) light(x + (a - 0.5) * 120 * (1 - q * 0.6), lerp(-80, 200, q), 1.3, HOLY, Math.sin(Math.PI * q) * 0.9); } gold(x, y, now, 11, 4); // 高处的光下来，住在大家当中
      for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 120], t = Math.PI * 2 * (n / 30), far0 = lerp(1.9, 1, lit), X1 = x + Math.cos(t) * (112 + a * 34) * far0, Y1 = 224 + Math.sin(t) * (28 + b * 10) * lerp(1.15, 1, lit); if (Y1 > 276) continue; one(X1, Y1, LAMP, 4, lerp(0.4, 1, lit), now); ring(X1, Y1, 8, GOLD, 0.8 * lit, 1.1); }
    },
    fetch({ s, now }) {
      sky(0.3); const d = ramp(s, 0, 4); K.dawn(0.35 + 0.5 * d); X.sun(214, lerp(140, 96, d), 13, now, 1); far(142, 0.9); ground(148, '#26304f'); tufts(170, 90, now, 40); house(62, 204, 1.2, now, { stair: -1, c: '#2a3a62' }); house(342, 200, 1.05, now, { stair: 1, c: '#3a3158', lit: 1 - ramp(s, 1.6, 3) * 0.8 }); olive(214, 196, 0.9, now); const P = curve([334, 214], [300, 266], [160, 274], [70, 214]); road(P, 16, 20); const t = ramp(s, 0.8, 6.8) * 0.9, Q = (q) => P(Math.min(1, q + 0.11)), [jx, jy] = Q(t), [mx, my] = P(t); prints(P, t, MARY, 1, 0.045); one(jx, jy - 9, JOSEPH, 8, 1, now); withChild(mx + 4, my - 14, MARY, GOLD, now, 1, 7.4); // 天亮了，他把她从她家接到自己家
    },
    wait({ s, now }) {
      const k = cl(s / 7.4); room(now, { win: 316, FY: 210, view: () => { sky(1); const f = (k * 5 + 0.5) % 1; ell(316, 99, 15, 15); fill('#e9d7a6'); g.save(); ell(316, 99, 15.4, 15.4); g.clip(); ell(316 + (f < 0.5 ? -1 : 1) * 31 * (f < 0.5 ? f * 2 : 2 - f * 2), 99, 15.6, 15.6); if (Math.abs(f - 0.5) > 0.001 && k < 0.999) fill('#1c2748'); g.restore(); haze(316, 99, 34, 30, 0.6 * (1 - Math.min(1, f * 2, 2 - f * 2))); } }); lamp(38, 206, now, 1, 1.1); jar(372, 216, 32, 0.9);
      for (let n = 0; n < 6; n++) { const e = 170 + n * 9, w = Math.sin(now * 0.7 + n) * 1.8; shape([[e, 38], [e + 10, 38], [e + 10 + w, 150, e + 10, 266 - (n % 2) * 3], [e, 266 - (n % 2) * 3], [e - 1 + w, 150, e, 38]]); g.closePath(); fill(n % 2 ? '#4a3a54' : '#5a4664'); ink('214,196,220', 0.7, 1); } seg(158, 38, 238, 38, WOOD, 1, 4); // 中间挂着一道帘子
      mat(86, 254, 58); mat(306, 254, 58); one(86, 226, JOSEPH, 9, 1, now); rings(86, 226, 0.5, JOSEPH, 1, 16, now); withChild(306, 212, MARY, GOLD, now, 0.5 + k * 1.3, 10); haze(306, 230, 40 + 50 * k, 30 + 34 * k, 0.5 + 0.5 * k);
    },
    named({ s, now }) {
      room(now, { FY: 212, door: 66, open: 0.5 }); lamp(330, 116, now, 1, 1.4); box(310, 124, 46, 6, '#5a4430', WOOD, 1, 1); jar(372, 218, 40, 0.9); const k = ramp(s, 1.2, 4.6), x = 206, y = 228; haze(x, y, 80 + 120 * k, 60 + 70 * k, 0.9); mat(x, 256, 76);
      light(x, y, 6 + 2 * k, GOLD, 1); for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU, r = 14 + 26 * k * (n % 2 ? 0.7 : 1); seg(x + Math.cos(t) * 13, y + Math.sin(t) * 13, x + Math.cos(t) * r, y + Math.sin(t) * r * 0.9, GOLD, 0.95, 1.5); } one(282, 214, MARY, 9.4, 1, now); rings(282, 214, 0.5, MARY, 1, 16, now); one(128, 206, JOSEPH, 10, 1, now); say(128, 206, 0.3, now, JOSEPH, ramp(s, 0.6, 1.4), 54, 16, 0.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
