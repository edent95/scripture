// 《历代志上》第 5 章故事版的画面：约旦河东的两个半支派，和祭司的一条线。这一章的家谱是山头上的火堆：一座山看见前一座山的火，就把自己的点起来。
// 光：流便 桃色，迦得 草绿，玛拿西 紫粉（照约书亚记的 TRIBE），约瑟 金，犹大 橙；夏甲人 橙褐，亚述人、巴比伦人 红；亚伦 橙、摩西 金加一根杖、米利暗 淡粉（照出埃及记）；祭司 米白。上帝没有样子，只有从上面来的金光。
// 第 6、9 章共用：hilltops(K).solomon(x, y, k, now, o) 所罗门的殿（平顶长方的石头房子，门前两根铜柱，两边三层小屋），底边中间在 (x, y)。
import { GOLD, L, LAMP, PALE, R as RR, cl, lerp, makeFilm, ramp } from './kit.js';
import { TRIBE } from './legacy/joshua-1.js';
import { tongues } from './genesis-10.js';
import { BARK, FOE, LEAF, PINK, RND, roots } from './1chronicles-1.js';
import { JUDAH, TWELVE } from './1chronicles-2.js';

export const PRIEST = '250,238,216', AARON = '246,152,84', MIRIAM = '244,172,196';
const REU = TRIBE.reuben, GAD = TRIBE.gad, MAN = TRIBE.manasseh, HAG = '206,150,110', STONE = '222,204,170';

export function hilltops(K) {
  const R = roots(K), { g, at, ell, fill, ink, seg } = K, { box, fade, haze } = R;
  /** 山头上的火堆：几块石头围着，on 点着几成；底在 (x, y) */
  const beacon = (x, y, k, now, on = 1) => { if (on > 0.02) R.fire(x, y - 1, 0.6 * k * (0.5 + 0.5 * on), now, on); for (let n = 0; n < 5; n++) { ell(x + (n - 2) * 6 * k, y + (n % 2 ? 1.6 : 0) * k, 4 * k, 2.8 * k); fill(n % 2 ? '#4c5674' : '#3c4664'); ink(STONE, 0.9, 0.9); } if (on > 0.02) haze(x, y - 8 * k, 40 * k, 30 * k, 0.6 * on, '255,190,110'); };
  /** 一层层山，y 近大远小；返回第 n 座山顶 */
  const range = (list, c = ['#1c2946', '#213049', '#26374c', '#2b3e4e']) => list.forEach(([x, y, w], n) => { R.shape([[x - w, y + w * 0.62], [x - w * 0.5, y + w * 0.04, x, y], [x + w * 0.5, y + w * 0.04, x + w, y + w * 0.62]]); fill(c[Math.min(c.length - 1, Math.floor(n / Math.ceil(list.length / c.length)))]); ink(PALE, 0.55, 1); for (let m = 1; m < 4; m++) { R.shape([[x - w * 0.5 + m * 4, y + w * 0.1 + m * w * 0.09], [x, y + m * w * 0.12, x + w * 0.5 - m * 4, y + w * 0.1 + m * w * 0.09]]); ink(PALE, 0.14, 0.8); } });
  const solomon = (x, y, k, now, { lit = 0.8, smoke = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 130, 90, 0.5 * lit);
    for (const e of [-1, 1]) for (let r = 0; r < 3; r++) { const w = 34 - r * 4; box(e > 0 ? 44 : -44 - w, -24 - r * 20, w, 24 + (r ? -4 : 0), '#323c5a', STONE, 0.8, 1); box((e > 0 ? 44 + w / 2 : -44 - w / 2) - 3, -17 - r * 20, 6, 8, `rgba(255,206,122,${0.7 * lit})`); }
    box(-46, -92, 92, 92, '#424c6a', STONE, 1, 1.6); R.courses(-46, 46, 0, 9, 10.2, 21); box(-50, -98, 100, 7, '#7a4e30', '232,172,112', 1, 1.2); seg(-52, -99, 52, -99, STONE, 1, 2.4); R.doorway(0, 0, 30, 58, 0.25 + 0.75 * lit);
    for (const e of [-1, 1]) { box(e * 31 - 5, -62, 10, 62, '#8a5230', '236,176,112', 1, 1.2); seg(e * 31 - 1.6, -60, e * 31 - 1.6, 0, '255,226,170', 0.5, 1.2); R.shape([[e * 31 - 7, -62], [e * 31 - 11, -72, e * 31 - 5, -79], [e * 31 + 5, -79], [e * 31 + 11, -72, e * 31 + 7, -62]]); g.closePath(); fill('#a0643a'); ink('255,214,150', 1, 1.2); for (let q = -1; q < 2; q++) { ell(e * 31 + q * 5, -70, 1.7, 1.7); fill('#d99a5a'); } }
    for (let r = 0; r < 3; r++) box(-54 - r * 6, r * 4, 108 + r * 12, 4, '#4c5674', STONE, 0.9, 1); if (smoke) R.smoke(76, -12, 80, now, smoke); });
  const troop = (n, cx, cy, rx, ry, c, now, seed = 0, a = 1) => R.pts(n, cx, cy, rx, ry, seed).forEach(([x, y], i) => { if (i % 6 === 0) R.spear(x + 5, y + 5, 24, 0.95 * a); if (i % 9 === 4) fade(a, () => R.shield(x - 5, y + 2, 0.55)); one(x, y, c, 2.9, a, now); });
  const one = R.one;
  return { ...R, beacon, range, solomon, troop };
}

export const BEATS = [
  { at: '流便是以色列的长子', set: 'first', dur: 7.5, p: { on: 1 } },
  { at: '长子的名分给了约瑟的子孙', set: 'first', dur: 8, p: { on: 1, given: 1 } },
  { at: '其中一条线数到备拉', set: 'fires', dur: 8.5, p: { on: 1 } },
  { at: '他们住在约旦河东', set: 'herds', dur: 8, p: { on: 1 } },
  { at: '在扫罗的日子', set: 'hagar', dur: 8, p: { on: 1 } },
  { at: '迦得人住在他们对面', set: 'bashan', dur: 8, p: { on: 1 } },
  { at: '这些人都登记在家谱上', set: 'write', dur: 8, p: { on: 1 } },
  { at: '河东有两个半支派', set: 'army', dur: 8, p: { on: 1 } },
  { at: '在战场上向上帝呼求', set: 'cry', dur: 8, p: { on: 1 } },
  { at: '他们夺来骆驼五万', set: 'spoil', dur: 8, p: { on: 1 } },
  { at: '玛拿西的那半个支派住在北边', set: 'hermon', dur: 8, p: { on: 1 } },
  { at: '对他们祖先的上帝不忠', set: 'gods', dur: 7.5, p: { on: 1 } },
  { at: '上帝就激动亚述王的心', set: 'exile', dur: 8.5, p: { on: 1 } },
  { at: '最后开始数利未', set: 'three', dur: 7.5, p: { on: 1 } },
  { at: '数了二十二个名字', set: 'priests', dur: 9.5, p: { on: 1 } },
  { at: '名字旁边多写了一句', set: 'house', dur: 8, p: { on: 1 } },
  { at: '最后一个是约萨答', set: 'gone', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.first = { on: 0, given: 0 };

const EIGHT = [[362, 146, 54], [276, 152, 60], [190, 148, 56], [96, 156, 64], [40, 186, 70], [142, 198, 74], [262, 200, 76], [356, 222, 84]];
const P22 = Array.from({ length: 22 }, (_, n) => { const r = Math.floor(n / 6), c = r % 2 ? 5 - (n % 6) : n % 6; return [[46, 34, 40, 74][r] + c * [54, 62, 64, 74][r] + (RND[n] - 0.5) * 12, [142, 166, 196, 236][r] + (RND[n + 40] - 0.5) * 8, [36, 44, 54, 66][r]]; });

const SETS = (K) => {
  const R = hilltops(K), T = tongues(K), { g, at, ell, fill, ink, path, seg } = K, { above, beacon, booth, box, day, fade, flock, haze, one, out, range, sheep, solomon, thru, troop, tufts } = R;
  return {
    first({ s, now, p }) { // 十二座山头十二堆火，排头那一堆低下去；两样东西分给两个弟弟
      const q = p.given, k = q > 0.001 ? 1 : ramp(s, 1.4, 6); K.sky(1); K.hills(146, L, RR, 0.8); R.ground(160, '#262c40'); const Z = [[50, 196, 74], [118, 178, 56], [178, 172, 52], [240, 190, 70], [308, 172, 54], [370, 180, 58], [20, 250, 60], [92, 254, 56], [168, 246, 66], [250, 256, 56], [320, 250, 60], [388, 254, 56]]; range(Z);
      Z.forEach(([x, y], n) => { const me = n === 0, on = me ? 1 - 0.85 * k : n === 3 || n === 8 ? 0.55 + 0.45 * q : 0.55; beacon(x, y, me ? lerp(1.5, 0.7, k) : n === 3 || n === 8 ? lerp(0.8, 1.4, q) : 0.75, now, on); const c = me ? REU : n === 3 ? JUDAH : n === 8 ? GOLD : TWELVE[n]; haze(x + 18, y + 6, 24, 20, 0.5, c); one(x + 18, y + 6, c, me ? lerp(7, 4.5, k) : n === 3 || n === 8 ? lerp(4.4, 7.5, q) : 4.2, 1, now); });
      if (q > 0.01) for (const [a, b] of [[240, 184], [168, 240]]) for (let n = 0; n < 5; n++) { const u = q * 1.25 - n * 0.06; if (u > 0 && u < 1) one(lerp(56, a, u), lerp(186, b, u) - 40 * Math.sin(Math.PI * u), '255,226,170', 3 - n * 0.4, 1, now); } if (q > 0.6) { const m = ramp(q, 0.6, 1); fade(m, () => { K.jar(196, 254, 24); K.jar(210, 256, 24); at(272, 194, 0, () => { seg(0, 4, 0, -34, BARK, 1, 2.6); }); }); }
    },
    fires({ s, now }) { // 山头的火一堆接一堆，到第八堆，红的一队来了，火灭人走
      const k = ramp(s, 0.2, 5), q = ramp(s, 5, 8); K.sky(1); R.ground(176, '#262c40'); range(EIGHT); EIGHT.forEach(([x, y], n) => { const on = ramp(k, n * 0.12, n * 0.12 + 0.1), last = n === 7; beacon(x, y, 0.7 + n * 0.08, now, last ? on * (1 - q) : on); if (on > 0) { const m = last ? q : 0, u = lerp(x + 20, 170, m), v = lerp(y + 8, 266, m); haze(u, v, 24, 20, 0.6 * on, REU); one(u, v, REU, 4.4 + n * 0.3, on, now); } }); if (q > 0) for (let n = 0; n < 8; n++) { const x = lerp(440, 190 + (n % 4) * 18, cl(q * 1.5)) - (q > 0.67 ? (q - 0.67) * 60 : 0), y = 254 + Math.floor(n / 4) * 14; one(x, y, FOE, 4, 1, now); if (n % 2) R.spear(x + 6, y + 6, 32); }
    },
    herds({ s, now }) { // 河在左；羊群、帐篷往右铺开，铺到草没了的地方
      const k = ramp(s, 0.3, 7); day(0.45); K.hills(144, L, RR, 0.9); R.ground(150, '#4c4038'); g.fillStyle = '#2a463e'; { const e = lerp(150, 330, k); path([[L, 150], [e + 14, 150], [e - 10, 190], [e + 8, 230], [e - 16, 300], [L, 300]]); } g.closePath(); g.fill(); tufts(156, 116, now, 60); T.river(T.bend([[52, 150, 6], [38, 186, 10], [58, 226, 14], [40, 300, 20]]), now); [[104, 180], [166, 172], [226, 182], [282, 174], [140, 220]].forEach(([x, y], n) => { const q = ramp(k, n * 0.17, n * 0.17 + 0.2); fade(q, () => booth(x, y, 0.95, 0.8)); haze(x - 26, y + 6, 20, 16, 0.6 * q, REU); one(x - 26, y + 6, REU, 5, q, now); }); for (let n = 0; n < 17; n++) { const q = ramp(k, n * 0.05, n * 0.05 + 0.14), x = 96 + n * 13.5 + RND[n] * 12, y = 214 + ((n * 7) % 5) * 11; fade(q, () => (n % 5 === 3 ? R.camel(x, y, 0.5, now * 0.5 + n, 0, 1) : sheep(x, y, 0.58, now * 0.5 + n, n % 2))); }
    },
    hagar({ s, now }) { // 两边对着；橙褐的灭成空圈，帐篷里换了人
      const k = ramp(s, 0.4, 3.6), q = ramp(s, 3, 5.6), z = ramp(s, 5.6, 7.4); day(0.2); K.hills(148, L, RR, 0.8); R.ground(152, '#43382f'); [[262, 178], [330, 170], [366, 196], [296, 204]].forEach(([x, y], n) => { booth(x, y, 1, 0.7 * Math.max(1 - q, z)); if (z > 0) { haze(x - 24, y + 8, 22, 18, 0.7 * z, REU); one(x - 24, y + 8, REU, 5, z, now); } }); troop(26, lerp(60, 150, k), 236, 66, 26, REU, now, 3, 1 - 0.4 * z); R.pts(18, 300, 238, 58, 24, 9).forEach(([x, y], n) => { const u = ramp(q, n / 24, n / 24 + 0.25); if (u < 0.97) one(x, y, HAG, 3.2, 1 - u, now); if (u > 0.2) out(x, y, 3, HAG, u * (1 - 0.6 * z)); });
    },
    bashan({ s, now }) { // 隔着一道山谷，对面亮起草绿的火和牛群
      const k = ramp(s, 0.4, 6.4); day(0.4); K.hills(140, L, RR, 1); R.ground(146, '#2b4840'); tufts(152, 60, now, 130); [[250, 168], [320, 162], [372, 178], [200, 160], [290, 194]].forEach(([x, y], n) => { const q = ramp(k, n * 0.13, n * 0.13 + 0.2); fade(q, () => T.village(x, y, 0.62, 4, n * 6)); haze(x - 20, y + 8, 24, 18, 0.7 * q, GAD); one(x - 20, y + 8, GAD, 5, q, now); }); for (const [x, y, z] of [[120, 184, 0.5], [172, 196, 0.55], [232, 206, 0.55]]) fade(ramp(k, 0.3, 0.6), () => R.ox(x, y, z, now * 0.4)); path([[L, 214], [80, 212], [180, 224], [300, 218], [RR, 222], [RR, 400], [L, 400]]); g.closePath(); fill('#1c2c3a'); ink(LEAF, 0.6, 1.2); path([[L, 234], [100, 238], [220, 248], [330, 240], [RR, 244], [RR, 400], [L, 400]]); g.closePath(); fill('#3a3a3c'); ink(PALE, 0.6, 1.2); for (const [x, y] of [[60, 262], [130, 266]]) booth(x, y, 0.95, 0.8); for (const [x, y] of [[32, 270], [100, 274], [170, 270]]) one(x, y, REU, 5.4, 1, now);
    },
    write({ s, now }) { // 灯下一张皮，一行行登记；左右两座城各有一位王
      const k = ramp(s, 0.4, 7); K.sky(1); K.hills(148, L, RR, 0.8); R.ground(184, '#2a2c40'); R.zion(66, 186, 0.36, now, { lit: 0.8 }); R.hebron(338, 186, 0.34, now, { lit: 0.8 }); for (const [x, y, c] of [[66, 206, JUDAH], [338, 206, LAMP]]) { haze(x, y, 34, 26, 0.7, c); one(x, y, c, 6.5, 1, now); R.crown(x, y - 7.8, 0.76, 1); } R.hideRoll(202, 206, 128, 84, 0.08 + 0.92 * k); const r = Math.floor(k * 5.99), u = (k * 6) % 1; at(160 + 84 * u, 178 + r * 11, 0.5, () => { seg(0, 0, 6, -28, '226,194,112', 1, 2.3); seg(0, 0, 1.4, -6, '30,20,20', 1, 2); }); box(278, 238, 36, 22, '#4a3a32', BARK, 1, 1.1); R.lamp(294, 232, now, 1, 1.1); flock(18, 96, 252, 62, 12, GAD, now, { k, r: 3, seed: 2 });
    },
    army({ s, now }) { // 四万四千七百六十：三大片灯，各一种颜色，一片片亮
      const k = ramp(s, 0.3, 6.6); day(0.1); K.hills(140, L, RR, 0.8); R.ground(146, '#2a3040'); T.river(T.bend([[24, 146, 4], [12, 180, 8], [26, 230, 12], [10, 300, 18]]), now); [[104, 196, REU, 2, 0], [218, 188, GAD, 5, 0.25], [324, 204, MAN, 8, 0.5]].forEach(([x, y, c, sd, t]) => { const q = ramp(k, t, t + 0.4); if (q < 0.01) return; haze(x, y, 100, 60, 0.5 * q, c); const P = R.pts(118, x, y, 60, 46, sd); P.forEach(([a, b], n) => { if (n / 118 > q) return; one(a, b, c, 2.3, 1, now); if (n % 17 === 0) R.spear(a + 4, b + 5, 26); }); });
      fade(ramp(k, 0.75, 1), () => { R.shield(150, 262, 1.4); R.sword(200, 272, 0.75, 0.3); R.bow(250, 246, 0.8, 0.1); });
    },
    cry({ s, now }) { // 被围在中间的一群，光往上升，上面的金光落下来
      const k = ramp(s, 0.6, 3.6), q = ramp(s, 3.2, 6.8); day(0.06); K.hills(150, L, RR, 0.8); R.ground(156, '#3a322f'); above(200, 1.1 * q, now); R.dust(80, 232, 60, now, 0.6); R.dust(320, 232, 60, now, 0.6); for (const e of [-1, 1]) R.pts(16, 200 + e * lerp(108, 158, q), 222, 40, 38, e + 6).forEach(([x, y], n) => { one(x, y, HAG, 3.2, 1, now); if (n % 4 === 0) R.spear(x + 4, y + 5, 28); }); troop(24, 200, 226, 52, 26, REU, now, 4); R.pts(10, 200, 226, 48, 24, 14).forEach(([x, y], n) => one(x, y, n % 2 ? GAD : MAN, 3.2, 1, now)); for (let n = 0; n < 16; n++) { const u = (now * 0.2 + n / 16) % 1; one(200 + (RND[n + 70] - 0.5) * 80 * (1 - u), lerp(204, 50, u), GOLD, 2, k * Math.sin(Math.PI * u), now); } haze(200, 224, 90, 50, 0.7 * q);
    },
    spoil({ s, now }) { // 牲畜一大群一大群赶回来，后面跟着一长队暗着的人
      const k = ramp(s, 0.3, 7), d = lerp(260, 0, k); day(0.4); K.hills(140, L, RR, 0.9); R.ground(148, '#4a3f36'); for (let n = 0; n < 9; n++) R.camel(36 + n * 44 + d, 172 + (n % 2) * 12, 0.62, now * 4 * (1 - k) + n, 0, -1); for (let n = 0; n < 24; n++) sheep(20 + n * 16.5 + RND[n] * 10 + d * 1.1, 200 + ((n * 3) % 4) * 10, 0.5, now * 3 * (1 - k) + n, 1); for (let n = 0; n < 3; n++) R.donkey(120 + n * 90 + d * 1.2, 246, 0.42, -1, now, { walk: k < 0.98 ? 1 : 0 }); for (let n = 0; n < 36; n++) one(14 + n * 11 + d * 1.3, 258 + (n % 3) * 7 + RND[n + 20] * 4, HAG, 2.6, 0.55, now); for (let n = 0; n < 6; n++) { const x = 30 + n * 70 + d; one(x, 250, [REU, GAD, MAN][n % 3], 4.6, 1, now); R.spear(x + 6, 256, 30); }
    },
    hermon({ s, now }) { // 高高的雪山脚下，灯一片片铺开
      const k = ramp(s, 0.3, 6.6); K.sky(1); K.hills(150, L, RR, 0.8); path([[-60, 170], [20, 132], [84, 104], [120, 88], [150, 92], [186, 70], [214, 62], [240, 72], [272, 66], [304, 88], [336, 96], [380, 122], [440, 134], [540, 170]]); g.closePath(); fill('#25365c'); ink(PALE, 0.9, 1.4); path([[84, 104], [120, 88], [150, 92], [186, 70], [214, 62], [240, 72], [272, 66], [304, 88], [336, 96], [318, 100], [300, 98], [286, 110], [262, 92], [244, 104], [222, 90], [200, 108], [180, 94], [156, 106], [132, 98], [108, 108]]); g.closePath(); fill('#dfe8fa'); ink(LAMP, 1, 1.2); for (let n = 0; n < 7; n++) seg(110 + n * 34, 116 + (n % 3) * 8, 90 + n * 40, 162, PALE, 0.2, 1); R.ground(168, '#2a443f'); [[60, 194], [130, 184], [208, 190], [286, 184], [352, 196], [90, 236], [176, 228], [262, 234], [336, 240]].forEach(([x, y], n) => { const q = ramp(k, n * 0.09, n * 0.09 + 0.14); T.village(x, y, 0.72, 4, n * 5, 0.3 + 0.7 * q); haze(x, y, 34, 22, 0.6 * q, MAN); one(x - 4, y + 11, MAN, 4.8, q, now); one(x + 14, y + 13, MAN, 3, q, now); });
    },
    gods({ s, now }) { // 坡上立着石头和木柱，灯火一点点往那边走，原来的火堆没人管，低下去
      const k = ramp(s, 0.4, 6.4); K.sky(1); K.hills(150, L, RR, 0.8); R.ground(156, '#2c3338'); R.hill(312, 148, 190, 236, '#26343c'); for (const P of [[[262, 160], [258, 132], [272, 120], [286, 128], [288, 160]], [[300, 160], [304, 112], [322, 106], [330, 124], [328, 160]], [[340, 160], [342, 136], [356, 130], [364, 142], [362, 160]]]) { path(P); g.closePath(); fill('#565e78'); ink(STONE, 1, 1.4); seg(P[1][0] + 5, P[1][1] + 12, P[3][0] - 4, P[3][1] + 18, STONE, 0.4, 1); } box(290, 162, 50, 12, '#4c5674', STONE, 1, 1.1); K.jar(280, 174, 16); beacon(84, 222, 1.4, now, 1 - 0.85 * k); K.jar(116, 232, 22); R.pts(26, 0, 0, 1, 1, 6).forEach((_, n) => { const u = ramp(k, RND[n] * 0.45, 0.55 + RND[n] * 0.45), a = 54 + RND[n + 10] * 80, b = 238 + RND[n + 30] * 26, x = lerp(a, 264 + RND[n + 50] * 100, u), y = lerp(b, 176 + RND[n + 70] * 30, u); one(x, y, [REU, GAD, MAN][n % 3], 3.4, 1, now); }); haze(312, 140, 60, 40, 0.6 * k, FOE);
    },
    exile({ s, now }) { // 山头的火全灭，一长队人往右上走，去两条河那边的大城
      const k = ramp(s, 0.4, 7.6); K.sky(1); K.hills(140, L, RR, 0.6); R.ground(150, '#30303c'); range([[40, 190, 64], [110, 180, 56], [30, 240, 60], [128, 236, 62]]); [[40, 190], [110, 180], [30, 240], [128, 236]].forEach(([x, y], n) => { beacon(x, y, 0.8, now, 1 - ramp(k, n * 0.1, n * 0.1 + 0.2)); if (k > n * 0.1 + 0.15) R.smoke(x, y - 6, 34, now, 0.6); }); T.river(T.bend([[300, 150, 4], [286, 180, 8], [312, 226, 13], [290, 300, 18]]), now); T.town(352, 164, 0.62, 1, 0.8); const F = thru([[60, 262], [140, 262], [214, 240], [262, 206], [330, 186], [372, 184]]); for (let n = 0; n < 66; n++) { const u = k * 1.25 - RND[n] * 0.6; if (u < 0.01 || u > 1.02) continue; const [x, y] = F(u), z = lerp(1.15, 0.6, u); one(x, y + (RND[n + 90] - 0.5) * 20 * z, [REU, GAD, MAN][n % 3], 2.9 * z, 0.75, now); } for (let n = 0; n < 6; n++) { const u = k * 1.1 - n * 0.13; if (u < 0.02) continue; const [x, y] = F(Math.min(0.98, u)); one(x, y - 14, FOE, 3.8, 1, now); R.spear(x + 5, y - 8, 26); }
    },
    three({ s, now }) { // 一堆火边三个孩子：拿杖的，米利暗，亚伦
      const k = ramp(s, 0.5, 5); K.sky(1); K.hills(150, L, RR, 0.8); R.ground(160, '#33302f'); booth(70, 196, 1.3, 0.7); booth(338, 192, 1.2, 0.7); beacon(200, 214, 1.7, now, 1); [[130, 236, AARON, 0], [272, 232, GOLD, 0.25], [206, 256, MIRIAM, 0.5]].forEach(([x, y, c, t]) => { const q = ramp(k, t, t + 0.35); haze(x, y, 44, 36, 0.8 * q, c); one(x, y, c, 8.5, q, now); }); fade(ramp(k, 0.4, 0.7), () => seg(290, 246, 290, 200, BARK, 1, 2.8)); one(200, 174, LAMP, 0.1, 0, now);
    },
    priests({ s, now }) { // 二十二个山头，从远到近一个接一个点起来
      const k = ramp(s, 0.2, 8.8) * 22; K.sky(1); R.ground(150, '#232a40'); P22.forEach(([x, y, w]) => range([[x, y, w]], [y < 156 ? '#1b2744' : y < 180 ? '#203048' : y < 215 ? '#25374c' : '#2b3e50'])); P22.forEach(([x, y, w], n) => { const on = cl((k - n) * 2), z = w / 60; beacon(x, y, 0.72 * z + 0.12, now, on); if (on > 0) one(x + 13 * z + 3, y + 4, PRIEST, 3.4 * z + 0.6, on, now); });
    },
    house({ s, now }) { // 殿在山上亮起来，门前一位祭司，坛上的火
      const k = ramp(s, 0.5, 5.8); day(0.15); K.hills(160, L, RR, 0.8); R.ground(206, '#2c2e42'); solomon(200, 206, 1.24, now, { lit: k }); R.stoneAltar(88, 250, 0.9, now, { fire: ramp(k, 0.4, 0.8), smoke: ramp(k, 0.6, 1) }); const x = lerp(290, 212, k); haze(x, 246, 50, 40, 0.9, PRIEST); one(x, 246, PRIEST, 9, 1, now); flock(18, 330, 252, 54, 16, LAMP, now, { r: 3.2, seed: 7 });
    },
    gone({ s, now }) { // 殿的灯灭，火光；一点米白跟着队伍往外走
      const k = ramp(s, 0.4, 7); K.sky(1); K.hills(160, L, RR, 0.8); haze(130, 110, 170, 90, 0.9 * k, '206,80,60'); R.ground(200, '#2a2a3c'); solomon(130, 200, 0.92, now, { lit: 0.8 * (1 - k) }); for (const [x, y, t] of [[104, 112, 0.15], [140, 106, 0.3], [170, 118, 0.45]]) { const q = ramp(k, t, t + 0.25); if (q > 0) { R.fire(x, y, 0.75 * q, now, q); R.smoke(x, y - 14, 80 * q, now, 0.8 * q, 1.3); } } const F = thru([[150, 216], [200, 240], [270, 236], [330, 250], [420, 244]]); for (let n = 0; n < 30; n++) { const u = 0.1 + k * 0.92 - n * 0.026; if (u < 0) continue; const [x, y] = F(Math.min(1, u)); if (n === 9) { haze(x, y, 40, 32, 0.9, PRIEST); one(x, y, PRIEST, 8, 1, now); } else one(x, y + (RND[n] - 0.5) * 18, LAMP, 3, 0.75, now); } for (let n = 0; n < 4; n++) { const [x, y] = F(cl(0.1 + k * 0.85 - n * 0.2)); one(x, y - 22, FOE, 4.2, 1, now); R.spear(x + 6, y - 14, 30); }
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
