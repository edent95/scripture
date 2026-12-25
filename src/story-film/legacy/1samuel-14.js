// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 14 章故事版的画面：约拿单攻打驻军，树林里的蜜，抽签。
// 光：约拿单 = 青绿，替他拿武器的人 = 稍小的浅蓝白，扫罗 = 紫加王冠，祭司亚希亚 = 淡蓝加一件挂着的以弗得，以色列人 = 蓝白，非利士人 = 红，押尼珥 = 青。
// 方位：非利士人在左（西），以色列人在右（东）。死 = 光灭了，只剩一圈。上帝不画样子，只有从上面来的金光；没有回答就没有光。
// 第 15、16 章共用的件也在这里：war(K) 给出扫罗、撒母耳、人群、帐棚、兵器、火、签罐……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, SAMUEL, shiloh } from './1samuel-1.js';

export const SAUL = '190,166,232', JON = '122,220,184', ABNER = '96,196,206', PRIEST = '170,206,250', AID = '190,226,240';
const STONE = '222,204,170', WOOD = '196,150,100', IRON = '176,188,210', BRONZE = '222,160,92', EARTH = '214,176,130', HONEY = '244,178,70', LINEN = '226,232,246';
const RND = (() => { const r = seeded(1714); return Array.from({ length: 1400 }, () => r()); })();

export function war(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const S = shiloh(K), { crown, fade, haze, one, quad, shape } = S;
  const folk = (x, y, r = 3.6, a = 1) => light(x, y, r, LAMP, a), foe = (x, y, r = 3.6, a = 1) => light(x, y, r, FOE, a);
  const out = (x, y, r = 3.6, c = LAMP, a = 1) => { ring(x, y, r, c, 0.8 * a, 1); ring(x, y, r * 1.75, c, 0.24 * a, 0.7); };
  const dots = (P, k, c = GOLD, n = 18, r = 1.6) => { for (let m = 0; m <= n * k; m++) { const [x, y] = P(m / n); ell(x, y, r, r); fill(`rgba(${c},0.9)`); } };
  /** 扫罗：king 是王冠显出来几成 */
  const saul = (x, y, r = 10, now = 0, { a = 1, king = 1 } = {}) => { one(x, y, SAUL, r, a, now); if (king > 0.01) crown(x, y - r * 1.2, r / 8.5, king * a); };
  /** 撒母耳：暖白的光，外面一圈 */
  const sam = (x, y, r = 10, now = 0, a = 1) => { one(x, y, SAMUEL, r, a, now); ring(x, y, r * 1.75, SAMUEL, 0.45 * a, 1); };
  const jon = (x, y, r = 9, now = 0, a = 1) => one(x, y, JON, r, a, now);
  const tent = (x, y, k = 1, lit = 0.5, c = GOLD, rot = 0) => at(x, y, rot, () => { path([[-17 * k, 0], [0, -20 * k], [17 * k, 0]]); g.closePath(); fill('#1d2948'); ink(c, 0.9, 1.1); for (let n = 1; n < 6; n++) seg(0, -20 * k, -17 * k + n * 5.7 * k, 0, c, 0.3, 0.5); path([[-4 * k, 0], [0, -11 * k], [4 * k, 0]]); g.closePath(); fill(`rgba(${GOLD},${lit})`); });
  const spear = (x, y, h, a = 1, rot = 0, c = '206,150,96') => at(x, y, rot, () => { seg(0, 0, 0, -h, c, a, 1.7); path([[-2.6, -h], [0, -h - 9], [2.6, -h]]); g.closePath(); fill(`rgba(${IRON},${a})`); });
  const shield = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); ell(0, 0, 11, 13); fill('#5a3c22'); ink(BRONZE, 1, 1.5); ell(0, 0, 4, 4.8); fill('#8a5c30'); ink(BRONZE, 1, 1); });
  /** 短剑，柄在 (x, y)，尖朝上：柳叶形的刃，木柄缠皮条，没有横的护手 */
  const blade = (x, y, k, rot = 0, c = IRON) => at(x, y, rot, () => { g.scale(k, k); shape([[-3, 0], [-2.6, -14, -5, -30], [-5, -42, 0, -56], [5, -42, 5, -30], [2.6, -14, 3, 0]]); g.closePath(); fill('#5a6886'); ink(c, 1, 1.3); seg(0, -2, 0, -48, c, 0.7, 0.8); shape([[-3.6, 0], [-3, 6, -2.6, 13], [0, 16, 2.6, 13], [3, 6, 3.6, 0]]); g.closePath(); fill('#5c4028'); ink(WOOD, 1, 1.2); for (const v of [4, 7.5, 11]) seg(-2.6, v, 2.6, v, WOOD, 0.9, 1); });
  /** 旗：长杆上一条布。down 0 立着，1 倒下 */
  const banner = (x, y, h, c, now, down = 0, dir = 1) => at(x, y, dir * down * 1.42, () => { seg(0, 0, 0, -h, WOOD, 1, 2); const w = (n) => Math.sin(now * 3 + n * 1.2 + x) * 2.4 * (1 - down); g.beginPath(); g.moveTo(0, -h); for (let n = 1; n <= 5; n++) g.lineTo(n * h * 0.1, -h + n + w(n)); for (let n = 5; n >= 0; n--) g.lineTo(n * h * 0.1, -h + h * 0.26 + n + w(n)); g.closePath(); fill(`rgba(${c},0.75)`); ink(c, 1, 1); });
  /** 以弗得：挂着的一件麻布圣衣 */
  const ephod = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-26, -72], [-12, -80], [-7, -66, 0, -64], [7, -66, 12, -80], [26, -72], [22, -40], [30, 4], [0, 9, -30, 4], [-22, -40]]); g.closePath(); fill('#c3cbe4'); ink('255,255,255', 1, 1.4); for (const e of [-1, 1]) { quad([[e * 13, -79], [e * 23, -74], [e * 20, -44], [e * 12, -44]], '#6a4a8e', GOLD, 0.9, 1); } ['#8a3c4a', '#3f62a4', '#8a6c38'].forEach((c, n) => quad([[-23, -44 + n * 5], [23, -44 + n * 5], [23.6, -39 + n * 5], [-23.6, -39 + n * 5]], c, GOLD, 0.8, 0.8)); for (let n = -5; n <= 5; n++) seg(n * 4, -27, n * 5.2, 5, '90,104,150', 0.6, 0.9); for (let n = -5; n <= 5; n++) seg(n * 5.2, 5, n * 5.4, 12, ['190,110,130', '120,150,220', GOLD][(n + 6) % 3], 1, 1.6); }));
  /** 祭司：挂着的那件圣衣，光在衣服旁边，不穿在光上 */
  const priest = (x, y, k, now, a = 1) => { ephod(x, y + 38 * k, 0.6 * k, a); one(x + 27 * k, y + 32 * k, PRIEST, 6 * k, a, now); };
  const crowd = (cx, cy, rx, ry, n, { r = 3.6, gap = 0, seed = 0, a = 1, f = folk, shake = 0, now = 0 } = {}) => { for (let m = 0; m < n; m++) { const q = RND[(m + seed) % 1400] * TAU, d = gap + (1 - gap) * Math.sqrt(RND[(m + seed + 300) % 1400]); f(cx + Math.cos(q) * rx * d + shake * Math.sin(now * 23 + m * 2), cy + Math.sin(q) * ry * d + shake * Math.cos(now * 19 + m), r, a); } };
  const hill = (x, top, w, gy, c = '#1c2a50') => { g.beginPath(); g.moveTo(x - w, gy + 2); g.bezierCurveTo(x - w * 0.55, gy - 6, x - w * 0.42, top, x - w * 0.2, top); g.lineTo(x + w * 0.2, top); g.bezierCurveTo(x + w * 0.42, top, x + w * 0.55, gy - 6, x + w, gy + 2); g.closePath(); fill(c); ink(PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + e * w * (1 - n * 0.06), gy + 2); g.bezierCurveTo(x + e * w * 0.52, gy - 6 + n * 3, x + e * w * 0.4, top + n * 11, x + e * w * 0.18, top + n * 9); ink(PALE, 0.16, 0.7); } };
  /** 老橡树 */
  const oak = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-12, 0], [-5, -16, -8, -36], [-20, -50, -26, -56], [-21, -59], [-8, -52, -2, -46], [0, -66], [5, -66], [5, -46], [14, -56, 24, -60], [28, -56], [16, -44, 9, -34], [6, -14, 15, 0]]); g.closePath(); fill('#4a3a30'); ink(WOOD, 1, 1.3); for (const [a, b, r] of [[-34, -62, 19], [33, -64, 20], [-16, -82, 22], [18, -84, 22], [0, -68, 18], [-46, -50, 12], [47, -52, 13]]) { ell(a + Math.sin(now * 0.7 + a) * 0.9, b, r, r * 0.76); fill('#254a42'); ink('150,204,168', 0.9, 1.1); for (let n = 0; n < 9; n++) { const u = a + (RND[n + 40] - 0.5) * r * 1.4, v = b + (RND[n + 60] - 0.5) * r; g.beginPath(); g.arc(u, v, 2.6, Math.PI, TAU); ink('178,222,186', 0.6, 0.8); } } });
  /** 喧闹：从 (x, y) 朝 dir 一道道锯齿的弧 */
  const din = (x, y, dir, now, a, reach = 200, c = FOE, wide = 0.6) => { for (let n = 0; n < 5; n++) { const t = (now * 0.32 + n / 5) % 1, w = 20 + t * reach; g.beginPath(); for (let m = -12; m <= 12; m++) { const q = dir + (m / 12) * wide, v = w + (m % 2 ? 3 : -3); g.lineTo(x + Math.cos(q) * v, y + Math.sin(q) * v); } ink(c, a * 0.95 * Math.sin(Math.PI * t), 1.6); } };
  /** 装签的陶罐；tip 倒过来几成 */
  const lots = (x, y, k, tip = 0) => at(x, y - 24 * k, tip * 1.9, () => { g.scale(k, k); shape([[-9, -24], [-7, -15], [-23, -8, -19, 8], [-15, 21, -8, 24], [8, 24], [15, 21, 19, 8], [23, -8, 7, -15], [9, -24]]); g.closePath(); fill('#8a5a3a'); ink('244,196,146', 1, 1.5); ell(0, -24, 9, 2.6); fill('#1c1420'); ink('244,196,146', 1, 1.2); for (const v of [-4, 1]) { shape([[-19, v], [0, v + 5, 19, v]]); ink('244,196,146', 0.6, 1); } });
  const pebble = (x, y, r = 6, c = '236,214,170') => { ell(x, y, r, r * 0.72); fill('#8d8064'); ink(c, 1, 1.4); };
  return { ...S, banner, blade, crowd, din, dots, ephod, foe, folk, hill, jon, lots, oak, out, pebble, priest, sam, saul, shield, spear, tent };
}

export const BEATS = [
  { at: '到非利士人的驻军那里去', set: 'leave', dur: 7, p: {} },
  { at: '扫罗坐在基比亚边上的石榴树下', set: 'tree', dur: 7, p: {} },
  { at: '隘口两边各有一座尖岩', set: 'crags', dur: 7, p: {} },
  { at: '不受人多人少的拦阻', set: 'few', dur: 7.5, p: {} },
  { at: '约拿单定了一个记号', set: 'sign', dur: 8, p: {} },
  { at: '从他们躲藏的洞里出来了', set: 'seen', dur: 7, p: {} },
  { at: '我们要让你们知道一件事', set: 'call', dur: 7, p: {} },
  { at: '约拿单手脚并用地爬上去', set: 'climb', dur: 7.5, p: {} },
  { at: '他们头一回杀的约有二十个人', set: 'acre', dur: 7, p: {} },
  { at: '成了上帝所降的惊惶', set: 'quake', dur: 7, p: {} },
  { at: '你们查点一下', set: 'count', dur: 7.5, p: {} },
  { at: '把上帝的约柜拿来', set: 'arkv', dur: 7.5, p: {} },
  { at: '个个拿刀杀自己人', set: 'swords', dur: 6.5, p: {} },
  { at: '现在转过来加入以色列人', set: 'turn', dur: 7.5, p: {} },
  { at: '所以没有一个人尝过食物', set: 'oath', dur: 7, p: {} },
  { at: '蜜在往下流', set: 'honey', dur: 7, p: {} },
  { at: '他伸出手里杖的头', set: 'dip', dur: 7, p: {} },
  { at: '我父亲给这地方惹了祸', set: 'trouble', dur: 7, p: {} },
  { at: '他们就扑到战利品上', set: 'pounce', dur: 7, p: {} },
  { at: '今天给我滚一块大石头来', set: 'stone', dur: 7.5, p: {} },
  { at: '扫罗为耶和华筑了一座坛', set: 'build', dur: 7, p: {} },
  { at: '我们夜里下去追赶非利士人', set: 'night', dur: 7.5, p: {} },
  { at: '上帝没有回答他', set: 'silent', dur: 7.5, p: {} },
  { at: '百姓中没有一个人回答他', set: 'swear', dur: 7, p: {} },
  { at: '求你给出确实的答案', set: 'sides', dur: 7.5, p: {} },
  { at: '在我和我儿子约拿单之间抽签', set: 'two', dur: 7, p: {} },
  { at: '告诉我，你做了什么', set: 'confess', dur: 7.5, p: {} },
  { at: '百姓就赎回了约拿单', set: 'ransom', dur: 7.5, p: {} },
  { at: '扫罗不再追赶非利士人', set: 'part', dur: 7, p: {} },
  { at: '他无论转向哪里，都打败他们', set: 'around', dur: 8, p: {} },
  { at: '扫罗有三个儿子', set: 'family', dur: 7.5, p: {} },
  { at: '他只要看见勇士', set: 'gather', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, rage, ring, seg, sky } = K;
  const S = war(K), { above, ark, banner, blade, box, cam, crowd, crown, curve, day, din, dots, fade, foe, folk, haze, hill, jon, lamp, land, lots, mat, oak, one, out, ox, pebble, priest, prints, quad, rings, road, room, saul, say, shape, sheep, shield, spear, stoneAltar, tent, tufts, village } = S;
  const aid = (x, y, r, now, a = 1) => one(x, y, AID, r, a, now);
  // 隘口：左右两片高地，边上各立一座像牙齿的尖岩
  const LC = [[L, 134], [-120, 128], [-20, 131], [66, 128], [90, 106], [108, 72], [118, 62], [130, 88], [140, 124], [150, 160], [146, 192], [164, 222], [168, 248], [L, 248]], RC = [[R, 142], [480, 134], [372, 136], [330, 132], [314, 104], [296, 70], [286, 60], [272, 96], [264, 130], [252, 168], [258, 198], [240, 224], [236, 248], [R, 248]];
  const crag = (P, lit = 0) => { path(P); g.closePath(); fill('#2d2c48'); path(P.slice(0, -1)); ink(EARTH, 0.95, 1.6); const e = P === LC ? 1 : -1, x = P === LC ? 118 : 286; for (const [a, b, c] of [[-14, 92, 214], [4, 98, 236], [-34, 124, 230], [-70, 146, 226], [-120, 150, 232], [-190, 152, 230], [-270, 150, 232]]) path([[x + e * a, b], [x + e * (a + 7), (b + c) / 2], [x + e * (a + 1), c]]), ink(EARTH, 0.32, 1); if (lit) { path(P.slice(3, 9)); ink('255,226,170', lit, 2.8); haze(x, 92, 70, 60, 0.8 * lit); } };
  const pass = (now, a = 0, b = 0) => { sky(0.8); land(196); crag(LC, a); crag(RC, b); S.ground(247, '#1b2240'); tufts(256, 26, now, 24); };
  /** 左边岩顶上的驻军 */
  const garrison = (now, lean = 0) => { for (let n = 0; n < 4; n++) tent(-86 + n * 34, 132, 0.8, 0.6, FOE); for (let n = 0; n < 12; n++) { const x = -70 + n * 13 + lean * 6; spear(x + 5, 130, 26, 0.95); foe(x, 121 + (n % 2) * 4, 4); } };
  const trunk = (x, w, now, y = 214) => { shape([[x - w * 0.9, y + 8], [x - w * 0.5, y - 40, x - w * 0.5, 20], [x - w * 0.6, -200], [x + w * 0.6, -200], [x + w * 0.5, 20], [x + w * 0.5, y - 40, x + w, y + 8], [x, y + 2, x - w * 0.9, y + 8]]); g.closePath(); fill('#3d3036'); ink(WOOD, 0.95, 1.3); for (let n = -2; n <= 2; n++) { shape([[x + n * w * 0.2, -190], [x + n * w * 0.16 + 3, 90, x + n * w * 0.3, y - 4]]); ink(WOOD, 0.28, 0.9); } };
  const leaves = (now) => { for (let n = 0; n < 34; n++) { const x = L + n * 38, y = -8 + (RND[n] - 0.5) * 34 + 6 * Math.sin(now * 0.6 + n); ell(x, y, 34, 24); fill(n % 2 ? '#1f4038' : '#254a42'); g.beginPath(); g.ellipse(x, y, 34, 24, 0, 0.15, Math.PI - 0.15); ink('150,204,168', 0.7, 1); for (let m = 0; m < 6; m++) { g.beginPath(); g.arc(x + (RND[n * 6 + m] - 0.5) * 44, y + (RND[n * 6 + m + 90] - 0.5) * 24, 3, Math.PI, TAU); ink('178,222,186', 0.5, 0.8); } } g.fillStyle = '#1c3a34'; g.fillRect(L, -400, R - L, 385); };
  /** 蜂房：一层层垂下来的巢脾，格子是六角的 */
  const comb = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); ell(0, -4, 27, 33); fill('#17121c'); ink(WOOD, 1, 2); const B = () => { shape([[-20, -26], [0, -33, 20, -25], [25, -6, 18, 6], [13, 14, 9, 7], [10, 28, 1, 28], [-7, 26, -6, 11], [-12, 21, -17, 10], [-24, -4, -20, -26]]); g.closePath(); }; B(); fill('#a86c22'); ink('255,214,130', 1, 1.4); g.save(); B(); g.clip(); for (let r = 0; r < 9; r++) for (let n = -4; n <= 4; n++) { const a = n * 7 + (r % 2) * 3.5, b = -28 + r * 6.3; g.beginPath(); for (let q = 0; q < 6; q++) g.lineTo(a + Math.cos(q * TAU / 6 + TAU / 12) * 3.7, b + Math.sin(q * TAU / 6 + TAU / 12) * 3.7); g.closePath(); fill(RND[r * 9 + n + 8] > 0.45 ? '#f0b04a' : '#7a4a18'); ink('255,222,150', 0.75, 0.7); } g.restore(); });
  /** 蜜：一滴滴往下掉，地上一摊越来越大 */
  const honey = (x, y0, y1, now, k, w = 1) => { seg(x, y0, x, lerp(y0, y1, k), HONEY, 0.95, 3 * w); seg(x - 0.7, y0, x - 0.7, lerp(y0, y1, k), '255,232,170', 0.8, 1); for (let n = 0; n < 3; n++) { const t = (now * 0.5 + n / 3) % 1, y = lerp(y0, y1, t * t); if (t < k) { ell(x, y, 2.6 * w, 4 * w); fill(`rgba(${HONEY},1)`); } } if (k > 0.8) { ell(x, y1 + 3, 34 * w * (k - 0.6), 7 * w * (k - 0.6)); fill(`rgba(${HONEY},0.95)`); ink('255,232,170', 1, 1); } };
  /** 约拿单的杖：直的一根，头在 (x1, y1) */
  const rod = (x0, y0, x1, y1, tip = 0) => { seg(x0, y0, x1, y1, '120,86,54', 1, 5); seg(x0, y0, x1, y1, '236,196,140', 1, 1.6); if (tip > 0.02) { ell(x1, y1, 6 * tip, 6 * tip); fill(`rgba(${HONEY},1)`); ink('255,236,180', tip, 1.2); } };
  const loafs = (x, y) => { for (const [a, b] of [[-12, 0], [12, 1], [0, -8]]) S.loaf(x + a, y + b, 13); };
  const basket = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b] of [[-12, -22], [0, -25], [12, -22], [-6, -29], [7, -30]]) { ell(a, b, 6.4, 6); fill('#7a4a7a'); ink('214,170,226', 1, 1); } shape([[-22, -20], [-18, 2, -12, 2], [12, 2], [18, 2, 22, -20]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.3); for (let n = 1; n < 4; n++) seg(-21 + n * 1.6, -20 + n * 5.6, 21 - n * 1.6, -20 + n * 5.6, '236,190,130', 0.5, 0.9); for (let n = -3; n <= 3; n++) seg(n * 5.6, -20, n * 4, 1, '236,190,130', 0.4, 0.8); });
  return {
    leave({ now, s }) {
      sky(1); land(178); crag(LC); garrison(now); for (let n = 0; n < 9; n++) tent(262 + n * 38, 196 + (n % 2) * 14, 0.95, 0.35); crowd(350, 238, 90, 20, 34, { r: 3.4, a: 0.75 }); saul(366, 226, 9, now, { a: 0.85 }); const t = ramp(s, 0.4, 6.4), P = curve([318, 226], [280, 268], [230, 262], [184, 256]); prints(P, t, JON, 1.2, 0.07); const [x, y] = P(t), [u, v] = P(cl(t - 0.1)); aid(u + 10, v - 6, 6, now); jon(x, y - 6, 8.5, now);
    },
    tree({ now, s }) {
      day(0.35); land(170); village(330, 178, 0.4, 0.6, now, 0.2); at(150, 218, 0, () => { g.scale(1.5, 1.5); shape([[-7, 0], [-3, -18, -9, -36], [-4, -34], [0, -42], [4, -33], [12, -38], [4, -18, 8, 0]]); g.closePath(); fill('#5a4034'); ink(WOOD, 1, 1.1); for (const [a, b, r] of [[-24, -44, 15], [23, -46, 16], [0, -60, 19], [-12, -36, 12], [14, -34, 12]]) { ell(a, b, r, r * 0.8); fill('#275044'); ink('150,204,168', 0.95, 1); } for (const [a, b] of [[-30, -40], [-18, -50], [-9, -34], [2, -52], [10, -66], [18, -38], [28, -50], [-8, -66], [31, -38], [-21, -33]]) { ell(a, b, 4.2, 4.2); fill('#b8443c'); ink('255,176,150', 1, 0.9); path([[a - 2, b + 4], [a - 2.6, b + 7], [a, b + 5.4], [a + 2.6, b + 7], [a + 2, b + 4]]); ink('255,176,150', 1, 0.9); } }); // 石榴：红果子，底下一个小冠
      saul(150, 232, 11, now); priest(202, 222, 1.05, now); crowd(292, 238, 92, 24, 56, { seed: 30 }); const t = ramp(s, 0.8, 6), P = (q) => [lerp(226, 22, q), lerp(268, 250, q)]; prints(P, t, JON, 1.3, 0.07); const [x, y] = P(t); jon(x, y - 4, 7, now); aid(x + 15, y + 2, 5, now); // 两个人往左边走远了，树下的人没有一个转过来
    },
    crags({ now, s }) {
      pass(now, ramp(s, 1.4, 3) , ramp(s, 3.4, 5)); garrison(now); const t = ramp(s, 0, 5.6), x = lerp(236, 206, t); jon(x, lerp(276, 262, t), 7.5, now); aid(x + 16, lerp(280, 267, t), 5.6, now); prints((q) => [lerp(420, x + 24, q), lerp(280, 272, q)], 1, JON, 1, 0.08);
    },
    few({ now, s }) {
      sky(0.7); land(186); const t = ramp(s, 1, 5.6); for (let n = 0; n < 10; n++) tent(-170 + n * 36, 196, 0.8, 0.5, FOE); for (let n = 0; n < 130; n++) { const x = 176 - RND[n] ** 0.8 * 330, y = 210 + RND[n + 200] * 56; foe(x, y, 4); if (n % 6 === 0) spear(x + 5, y + 5, 30, 0.95); } above(292, t, now); const k = ramp(s, 0.4, 2); haze(296, 230, 110, 90, 1.2 * t); jon(284, 232, lerp(8, 13, t), now); aid(lerp(372, 316, k), 238, lerp(6, 9.5, t), now); prints((q) => [lerp(380, 322, q), 252], k, AID, 1, 0.16); rings(298, 234, t, GOLD, 3, 36, now);
    },
    sign({ now, s }) {
      sky(0.8); land(236); const A = ramp(s, 0.3, 1.2), B = ramp(s, 3.6, 4.5); jon(186, 262, 8, now); aid(210, 266, 6, now);
      const cliff = (x0) => { path([[x0, 214], [x0, 104], [x0 + 58, 104], [x0 + 66, 118], [x0 + 88, 150], [x0 + 94, 178], [x0 + 118, 200], [x0 + 166, 204], [x0 + 166, 214]]); g.closePath(); fill('#2d2c48'); ink(EARTH, 0.95, 1.5); };
      fade(A, () => { const t = ramp(s, 1.2, 3.2); haze(104, 150, 110, 80, 0.7, FOE); cliff(18); const P = curve([66, 98], [104, 110], [100, 170], [138, 190]); for (let n = 0; n < 3; n++) { const [x, y] = P(cl(t - n * 0.16)); foe(x, y - 2, 5); } dots(P, 1, FOE, 12); jon(160, 194, 6, now); aid(174, 197, 4.6, now); }); // 他们下来：两个人就站着不动
      fade(B, () => { const t = ramp(s, 4.6, 6.8); haze(312, 150, 110, 80, 0.8); cliff(222); for (let n = 0; n < 3; n++) foe(232 + n * 14, 96, 5); const P = curve([364, 190], [306, 176], [306, 110], [282, 96]); dots(P, 1, GOLD, 12); const [x, y] = P(t), [u, v] = P(cl(t - 0.18)); aid(u + 4, v, 4.6, now); jon(x, y - 2, 6, now); });
    },
    seen({ now, s }) {
      pass(now); garrison(now, ramp(s, 2, 4)); for (const [x, y, w, h] of [[292, 212, 17, 15], [344, 186, 13, 11], [336, 230, 14, 12], [392, 214, 15, 12]]) { shape([[x - w, y + h], [x - w * 1.1, y - h, x, y - h], [x + w * 1.1, y - h, x + w, y + h]]); g.closePath(); fill('#070a16'); ink(EARTH, 0.95, 1.4); } const t = ramp(s, 0.6, 3.6), P = curve([292, 218], [270, 226], [236, 262], [196, 260]); prints((q) => { const [x, y] = P(q); return [x, y + 9]; }, t, JON, 1, 0.1); const [x, y] = P(t), [u, v] = P(cl(t - 0.14)); aid(u, v, 5.6, now); jon(x, y, 7.5, now); const k = ramp(s, 3.2, 5.4); [[70, 119], [82, 108], [93, 95], [102, 78]].forEach(([a, b], n) => foe(lerp(20 + n * 13, a, k), lerp(121, b, k), 4.6)); dots((q) => [lerp(134, x - 10, q), lerp(92, y - 10, q)], k, FOE, 14, 1.5);
    },
    call({ now, s }) {
      sky(0.8); const t = ramp(s, 2.6, 5.6); land(250); path([[L, 96], [150, 96], [172, 104], [186, 134], [206, 164], [210, 200], [236, 226], [244, 252], [L, 252]]); g.closePath(); fill('#2d2c48'); path([[L, 96], [150, 96], [172, 104], [186, 134], [206, 164], [210, 200], [236, 226], [244, 252]]); ink(EARTH, 1, 1.8); for (let n = 0; n < 9; n++) seg(-150 + n * 36, 118 + (n % 3) * 9, -140 + n * 36, 220, EARTH, 0.24, 1); for (let n = 0; n < 11; n++) { const x = -20 + n * 16; spear(x + 6, 96, 40, 1); foe(x, 84 + (n % 2) * 4, 5.6); } tent(-60, 97, 1.3, 0.6, FOE); tent(-110, 97, 1.3, 0.6, FOE); say(164, 86, 0.85, now, FOE, 1 - 0.6 * t, 130, 14, 0.42);
      jon(292, 244, 10, now); aid(322, 250, 7.6, now); haze(292, 240, 90, 70, 1.1 * t); rings(292, 244, t, GOLD, 3, 17, now); dots(curve([276, 236], [222, 220], [214, 150], [178, 94]), t, GOLD, 16, 2);
    },
    climb({ now, s }) {
      // 近看的岩壁：手和脚的印子一对一对往上
      sky(0.8); const P = [[L, 60], [118, 60], [140, 70], [168, 112], [206, 142], [222, 182], [262, 210], [280, 250], [300, 300], [L, 300]]; land(262); path(P); g.closePath(); fill('#2d2c48'); path(P.slice(0, -1)); ink(EARTH, 1, 2); for (const [a, b] of [[40, 110], [84, 90], [0, 160], [96, 160], [150, 176], [60, 210], [190, 220], [-60, 130], [120, 236], [-120, 200]]) path([[a, b], [a + 14, b + 12], [a + 8, b + 34]]), ink(EARTH, 0.35, 1.1);
      const Q = curve([286, 246], [226, 196], [186, 124], [122, 50]), t = ramp(s, 0.2, 5), up = lerp(0.12, 1, t); for (let q = 0.06, n = 0; q < up - 0.05; q += 0.06, n++) { const [x, y] = Q(q), o = n % 2 ? 7 : -5; ell(x - 14 + o, y + 12 + o * 0.5, 4, 2.6, -0.8); fill(`rgba(${JON},0.8)`); for (let m = 0; m < 3; m++) seg(x - 18 + o + m * 3, y + 9 + o * 0.5, x - 21 + o + m * 3, y + 4 + o * 0.5, JON, 0.8, 1.3); } // 手印带指头
      const f = ramp(s, 4.4, 6.8); for (let n = 0; n < 7; n++) { const x = 104 - n * 21, d = cl(f * 2 - n * 0.16); spear(x + 7, 60, 44, 1, -1.45 * d); foe(x, 49 + 4 * d, 6.4, 1 - d); out(x, 53, 6.4, FOE, d); } const [x, y] = Q(up), [u, v] = Q(cl(up - 0.2)); aid(lerp(u, 138, f), lerp(v, 54, f), 7.4, now); jon(lerp(x, 84, f), lerp(y, 46, f), 10, now);
    },
    acre({ now, s }) {
      day(0.2); land(150); const q = (u, v) => [lerp(lerp(-10, 80, v), lerp(410, 330, v), u), lerp(268, 176, v)]; quad([q(0, 0), q(1, 0), q(1, 1), q(0, 1)], '#4a3a3a', EARTH, 1, 1.5); quad([q(0, 0), q(0.5, 0), q(0.5, 1), q(0, 1)], '#6a4c3c', EARTH, 1, 1.5); for (let n = 1; n < 20; n++) seg(...q(n / 20, 0), ...q(n / 20, 1), EARTH, n < 10 ? 0.6 : 0.28, 1.1); ox(366, 186, 0.52, 0.6); ox(410, 190, 0.56, 1.4); seg(366, 154, 424, 156, WOOD, 1, 2.4); // 一对牛一天耕的地；左边深色的是一半
      for (let n = 0; n < 20; n++) { const [x, y] = q(0.05 + (n % 5) * 0.09 + RND[n] * 0.03, 0.12 + Math.floor(n / 5) * 0.22 + RND[n + 20] * 0.06), d = ramp(s, 0.6 + n * 0.22, 1.2 + n * 0.22); foe(x, y, 5, 1 - d); out(x, y, 5, FOE, d); } const t = ramp(s, 0.4, 5.6), [x, y] = q(lerp(0.52, 0.02, t), 0.5 + 0.35 * Math.sin(t * 9)); jon(x, y, 8, now); const [u, v] = q(lerp(0.56, 0.08, t), 0.5 + 0.35 * Math.sin(t * 9 - 0.9)); aid(u, v, 6, now);
    },
    quake({ now, s }) {
      sky(0.6); const t = ramp(s, 0.4, 3), j = Math.sin(now * 38) * 2 * (0.4 + 0.6 * t); g.save(); g.translate(j, j * 0.6); land(170); above(200, 0.8 * t, now); for (let n = 0; n < 9; n++) tent(-130 + n * 72, 194 + (n % 2) * 16, 1.4, 0.6 * (1 - t), FOE, (n % 2 ? 1 : -1) * t * (0.35 + RND[n] * 0.6)); for (const [x, e] of [[200, 1], [120, -1], [300, 1], [30, -1]]) { const pts = [[x, 172]]; for (let m = 1; m < 9; m++) pts.push([x + e * m * 7 + (m % 2 ? 9 : -9), 172 + m * 14 * t]); path(pts); ink('6,9,20', 1, 6 * t); path(pts); ink(EARTH, 0.95 * t, 1.2); } for (let n = 0; n < 90; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 90]), k = 1 + 0.9 * t * RND[n + 180]; foe(200 + Math.cos(a) * d * 170 * k + Math.sin(now * 12 + n) * 4 * t, 230 + Math.sin(a) * d * 30 + Math.cos(now * 10 + n) * 3 * t, 4); if (n % 9 === 0) spear(200 + Math.cos(a) * d * 170 * k, 236 + Math.sin(a) * d * 26, 30, 0.95, (RND[n + 40] - 0.5) * 3 * t); } g.restore();
    },
    count({ now, s }) {
      day(0.4); land(150); hill(330, 104, 150, 176); for (const x of [312, 334]) one(x, 97, LAMP, 5.6, 1, now); spear(322, 103, 26, 1, 0, PALE); const f = ramp(s, 0.2, 3); for (let n = 0; n < 70; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 70]); foe(40 + Math.cos(a) * d * lerp(56, 210, f) - f * 40, 158 + Math.sin(a) * d * lerp(12, 20, f), 2.8, lerp(1, 0.7, f)); } dots((q) => [lerp(300, 120, q), lerp(98, 148, q)], ramp(s, 0.4, 1.6), LAMP, 16, 1.3);
      saul(52, 214, 12, now); const c = ramp(s, 2.4, 5.6) * 27; for (let n = 0; n < 27; n++) { const x = 104 + (n % 9) * 31, y = 204 + Math.floor(n / 9) * 27, miss = n === 13 || n === 14; if (miss) { ring(x, y, n === 13 ? 8 : 6.4, n === 13 ? JON : AID, lerp(0.35, 1, cl(c - n)), 1.8); if (c > n) haze(x, y, 24, 22, 0.8 * ramp(s, 4, 6), JON); } else one(x, y, LAMP, 5.6, c > n ? 1 : 0.45, now); } const m = Math.min(26, Math.floor(c)); if (c < 26.5 && c > 0) ring(104 + (m % 9) * 31, 204 + Math.floor(m / 9) * 27, 11, GOLD, 0.9, 1.6);
    },
    arkv({ now, s }) {
      sky(0.8); land(174); const t = ramp(s, 0.2, 2.6), b = ramp(s, 4.4, 6.6), n1 = ramp(s, 1.6, 5); haze(-30, 176, 190, 90, 1.1 * n1, FOE); din(-60, 176, -0.05, now, n1, 270, FOE, 0.5); const x = lerp(430, 292, t) + b * 26; ark(x, 230, 0.8, now, { glow: 1 - 0.5 * b }); for (const e of [-1, 1]) for (const d of [0, 1]) folk(x + e * (60 + d * 10), 222 + d * 9, 5.6); saul(150, 226, 13, now); priest(206, 212, 1.15, now); say(150, 226, 0.1, now, SAUL, ramp(s, 4, 5), 40, 18, 0.5); prints((q) => [lerp(440, x + 76, q), 250], t, LAMP, 1, 0.14);
    },
    swords({ now, s }) {
      sky(0.55); land(160); haze(200, 210, 230, 90, 0.8, FOE); for (let n = 0; n < 50; n++) { const x = -110 + RND[n] * 620, y = 184 + RND[n + 60] * 84, d = ramp(s, 1 + RND[n + 120] * 4.6, 1.8 + RND[n + 120] * 4.6) * (RND[n + 180] > 0.4 ? 1 : 0); foe(x + Math.sin(now * 7 + n) * 2 * (1 - d), y, 4, 1 - d); out(x, y, 4, FOE, d); } for (let n = 0; n < 8; n++) { const o = (RND[n + 700] - 0.5) * 0.9, x = [70, 200, 330, 130, 266, -40, 440, 200][n], y = [206, 200, 208, 252, 250, 230, 236, 262][n], q = Math.abs(Math.sin(now * 2.6 + n * 1.3)), a = lerp(0.2, 0.62, q); foe(x - 34, y - 6, 7); foe(x + 34, y - 6, 7); blade(x - 27, y, 0.78, a + 0.45 + o * 0.5); blade(x + 27, y - 4, 0.78, -a - 0.1 + o); if (q > 0.7) for (let m = 0; m < 5; m++) { const u = -Math.PI * (0.15 + m * 0.17); seg(x + Math.cos(u) * 5, y - 34 + Math.sin(u) * 5, x + Math.cos(u) * 13, y - 34 + Math.sin(u) * 13, '255,236,190', 1, 1.4); } } const t = ramp(s, 0.4, 3); saul(lerp(460, 384, t), 180, 10, now);
    },
    turn({ now, s }) {
      day(0.35); land(150); hill(330, 100, 170, 180); const t = ramp(s, 0.6, 5), f = ramp(s, 1.6, 7); above(210, ramp(s, 4, 6.4), now); for (const [x, y] of [[286, 132], [336, 124], [382, 138]]) { shape([[x - 11, y + 8], [x - 12, y - 9, x, y - 9], [x + 12, y - 9, x + 11, y + 8]]); g.closePath(); fill('#070a16'); ink(EARTH, 0.95, 1.3); } for (let n = 0; n < 21; n++) { const [x0, y0] = [[286, 134], [336, 126], [382, 140]][n % 3], k = ramp(s, 0.8 + (n / 21) * 3, 3 + (n / 21) * 3.4); folk(lerp(x0, 130 + RND[n] * 190, k), lerp(y0, 206 + RND[n + 30] * 46, k), 4.2, cl(k * 6)); }
      for (let n = 0; n < 60; n++) { const x = lerp(120, -110, f) - RND[n] * 150 + 40, y = 188 + RND[n + 60] * 74; foe(x, y, 4); if (n % 6 === 0) spear(x + 5, y + 5, 28, 0.95, -0.7 * t); } for (let n = 0; n < 9; n++) { const x0 = 20 + RND[n + 200] * 90, x1 = 196 + RND[n + 220] * 60, y = 196 + n * 7; light(lerp(x0, x1, ramp(s, 0.4 + n * 0.15, 3 + n * 0.2)), y, 5.4, LAMP, 1); prints((q) => [lerp(x0, x1, q), y + 6], ramp(s, 0.4 + n * 0.15, 3 + n * 0.2), LAMP, 0.7, 0.12); } saul(300, 222, 11, now); jon(262, 232, 8.5, now); crowd(350, 238, 60, 26, 34, { r: 4, seed: 400 });
    },
    oath({ now, s }) {
      day(0.55); land(166); const t = ramp(s, 1, 4.6); mat(200, 262, 150); loafs(140, 250); basket(208, 254, 1); jar(264, 254, 36); saul(200, 168, 13, now); say(200, 168, Math.PI / 2, now, SAUL, 1, 60, 20, 1.3); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, k = Math.sin(Math.min(1, s / 2.4) * Math.PI) * 26, x = 200 + e * (118 + RND[n] * 130 - k + t * 26), y = 188 + RND[n + 30] * 70; folk(x, y, 5, lerp(1, 0.4, t)); } quad([[62, 266], [82, 214], [318, 214], [338, 266]], null, SAUL, 0.85 * t, 1.6); // 伸过去，又退回来
    },
    honey({ now, s }) {
      g.fillStyle = '#101b2c'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 16; n++) trunk(-400 + n * 78 + RND[n] * 20, 10, now, 190); g.fillStyle = 'rgba(13,24,40,0.55)'; g.fillRect(L, -400, R - L, 1100); S.ground(200, '#182a30'); for (const [x, w] of [[-90, 30], [60, 26], [330, 30], [470, 28]]) trunk(x, w, now, 216); trunk(200, 38, now, 220); leaves(now); tufts(214, 60, now, 60); haze(200, 110, 90, 80, 0.8, HONEY); comb(200, 100, 1.05); const k = ramp(s, 0.2, 3.4); honey(200, 128, 230, now, k, 1.25); honey(190, 118, 226, now, k * 0.9, 0.8); for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1, q = ramp(s, 0.6 + RND[n] * 1.6, 3 + RND[n] * 1.6), x = 200 + e * lerp(230, 66 + (n >> 1) * 17, q), y = 238 + RND[n + 30] * 24; folk(x, y, 5.6, 0.85); } // 都停在外面一圈，没有一个靠过去
    },
    dip({ now, s }) {
      g.fillStyle = '#101b2c'; g.fillRect(L, -400, R - L, 1100); S.ground(216, '#182a30'); trunk(278, 74, now, 236); trunk(-60, 34, now, 222); trunk(470, 40, now, 222); leaves(now); haze(278, 120, 110, 90, 0.9, HONEY); comb(278, 118, 1.7); honey(278, 166, 246, now, 1, 1.2); const a = ramp(s, 0.4, 2.2), b = ramp(s, 3, 4.8), k = ramp(s, 4.6, 6.4), hx = 96, hy = 226; const x1 = lerp(lerp(150, 250, a), 118, b), y1 = lerp(lerp(150, 134, a), 206, b), x0 = lerp(60, 34, b), y0 = lerp(250, 262, b); haze(hx, hy, 130, 110, 1.3 * k, JON); rod(x0, y0, x1, y1, ramp(s, 2, 2.6)); jon(hx, hy, lerp(9, 15, k), now, lerp(0.6, 1, k)); light(hx, hy, lerp(4, 8, k), '236,255,246', k);
    },
    trouble({ now, s }) {
      day(0.35); land(170); for (const [x, k] of [[-60, 1.2], [20, 1], [380, 1.1], [470, 1.3]]) oak(x, 190, k, now); const k = ramp(s, 2.8, 5.4); haze(200, 236, 60, 50, 1, JON); jon(200, 226, 14, now); rod(226, 256, 236, 192, 0.7); one(lerp(96, 134, ramp(s, 0, 1)), 230, LAMP, 8, 0.75, now); say(134, 230, -0.05, now, LAMP, 1 - k, 40, 12); for (let n = 0; n < 22; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (92 + RND[n] * 130), 238 + RND[n + 40] * 28, 5, 0.45); } say(200, 226, -1.57, now, JON, k, 34, 20, 0.7); fade(k * 0.6, () => { haze(200, 98, 150, 74, 0.9); loafs(112, 112); basket(160, 118, 0.95); sheep(222, 118, 0.85, 1); sheep(276, 116, 0.85, 2.4); jar(312, 118, 32); }); // 要是能随意吃：浮在上面的一堆战利品
    },
    pounce({ now, s }) {
      day(0.6); land(160); const t = ramp(s, 0.2, 4); road((q) => [lerp(-60, 470, q), lerp(176, 182, q)], 8, 8); for (const [x, y, k, f] of [[90, 214, 0.62, 0], [300, 212, 0.6, 1], [196, 250, 0.72, 2]]) ox(x + t * 6 * (f - 1), y, k, now * 4 * (1 - t * 0.7)); for (const [x, y] of [[40, 250], [140, 216], [250, 222], [346, 250], [110, 262], [300, 262]]) sheep(x, y, 0.72, now * 5); for (const [x, y, r] of [[-20, 230, 0.3], [390, 226, -0.4]]) { basket(x, y, 0.7); jar(x + 28, y + 4, 26); } for (let n = 0; n < 54; n++) { const T = [[90, 196], [300, 194], [196, 230], [40, 238], [346, 238], [140, 206]][n % 6], a = RND[n] * TAU, x1 = T[0] + Math.cos(a) * 30, y1 = T[1] + Math.sin(a) * 15, k = ramp(s, 0.2 + RND[n + 60] * 2, 2.6 + RND[n + 60] * 2); folk(lerp(n % 2 ? 480 : 260 + RND[n + 90] * 260, x1, k), lerp(200 + RND[n + 120] * 60, y1, k), 4.6, lerp(0.55, 0.95, k)); } haze(200, 236, 230, 60, 0.7 * ramp(s, 3.4, 6), '176,66,60');
    },
    stone({ now, s }) {
      sky(1); moon(70, 62, 1, 0); land(170); const t = ramp(s, 0.2, 3), x = lerp(420, 262, t), rot = (x - 262) / 34; prints((q) => [lerp(430, x + 40, q), 250], t, LAMP, 0.9, 0.16); at(x, 216, rot, () => { shape([[-38, 6], [-42, -22, -18, -34], [8, -42, 30, -26], [46, -4, 36, 20], [16, 38, -12, 33], [-34, 28, -38, 6]]); g.closePath(); fill('#56607e'); ink(STONE, 1, 1.8); shape([[-20, -18], [-4, -8, -8, 14]]); ink(STONE, 0.5, 1.1); shape([[14, -24], [10, -4, 26, 8]]); ink(STONE, 0.5, 1.1); }); for (let n = 0; n < 5; n++) folk(x + 46 + (n % 2) * 12, 196 + n * 11, 5.6, 1 - 0.4 * ramp(s, 3.4, 4.4)); saul(130, 196, 12, now); say(130, 196, 0.2, now, SAUL, 1 - t, 50, 18); const k = ramp(s, 2.8, 7); for (const [n, x1, y, z] of [[0, 130, 266, 0.72], [1, 40, 262, 0.68], [2, -44, 264, 0.7], [3, -130, 262, 0.68]]) { const a = lerp(x1 - 330, x1, k); ox(a, y, z, k < 1 ? now * 5 + n : n); folk(a + 58, y - 28, 5); seg(a + 40, y - 34, a + 56, y - 28, GOLD, 0.8, 1.1); }
    },
    build({ now, s }) {
      sky(0.9); land(180); const t = s * 0.62, N = [6, 5, 5, 4]; let m = 0; N.forEach((c, r) => { for (let n = 0; n < c; n++, m++) { const k = ramp(t, m * 0.17, 0.55 + m * 0.17), w = 146 - r * 12, x1 = 214 - w / 2 + ((n + 0.5) * w) / c, y1 = 246 - r * 21, x = lerp(70, x1, k), y = lerp(254, y1, k) - Math.sin(Math.PI * k) * 54; if (k <= 0) continue; g.beginPath(); g.roundRect(x - w / c / 2 + 0.8, y - 20, w / c - 1.6, 20, 7); fill(RND[m] > 0.5 ? '#4a5472' : '#3c4664'); ink(STONE, 1, 1.3); } }); const e = ramp(s, 5, 6.8); haze(214, 200, 130, 80, 0.7 * e); for (let n = 0; n < 7; n++) { ell(30 + n * 9 + (n % 2) * 4, 262 - (n % 3) * 7, 9, 6); fill('#4a5472'); ink(STONE, 0.9, 1); } saul(104, 212, 13, now); crowd(360, 236, 54, 24, 22, { r: 4.6, seed: 77 });
    },
    night({ now, s }) {
      sky(1); land(170); const t = ramp(s, 0.2, 2.8), k = ramp(s, 3.6, 6.4); haze(-40, 176, 150, 70, 0.9, FOE); for (let n = 0; n < 22; n++) foe(-100 + RND[n] * 120, 180 + RND[n + 30] * 24, 3); road((q) => [lerp(230, -40, q), lerp(262, 196, q)], 40, 12); stoneAltar(322, 238, 0.95, now, { fire: 0 }); haze(322, 190, 100, 80, 0.4 + 0.8 * k); priest(272, 208, 1.1, now); say(272, 200, Math.PI, now, PRIEST, k, 50, 16); for (let n = 0; n < 24; n++) { const x0 = 170 + RND[n + 60] * 70, y0 = 222 + RND[n + 90] * 42, x = x0 - t * 64 + k * 74, y = y0 - t * 12 + k * 12; folk(x, y, 4.6); if (n % 3 === 0) spear(x + 5, y + 6, 32, 1, -0.5 * t * (1 - k), PALE); } const sx = 160 - t * 66 + k * 96; saul(sx, 206, 12, now); dots((q) => [lerp(84, -10, q), lerp(222, 196, q)], t * (1 - k), SAUL, 10, 1.8);
    },
    silent({ now, s }) {
      sky(0.9); land(206); stoneAltar(252, 250, 0.9, now, { fire: 0 }); saul(162, 236, 13, now); for (let n = 0; n < 9; n++) { const t = (now * 0.16 + n / 9) % 1, x = 172 + Math.sin(t * 5 + 1) * 12 + t * 22, y = lerp(216, 40, t), a = cl(s * 0.8 - t * 3) * Math.min(1, t * 8) * (1 - t) ** 1.3; ell(x, y, 5.4 - t * 3, 5.4 - t * 3); fill(`rgba(${SAUL},${a})`); } const d = ramp(s, 3.6, 6.8); { const q = g.createLinearGradient(0, -80, 0, 190); q.addColorStop(0, `rgba(3,5,13,${0.92 * d})`); q.addColorStop(1, 'rgba(3,5,13,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 600); } priest(306, 226, 0.95, now, 1 - 0.4 * d); // 问出去的话一声声往上，越来越淡；天上没有光下来
    },
    swear({ now, s }) {
      sky(0.8); land(176); const t = ramp(s, 1, 4.4); saul(136, 208, 15, now); g.save(); g.translate(0, 0); rage(136, 208, 0.9 * t); g.restore(); say(136, 208, 0.12, now, SAUL, 1, 90, 24, 0.7); jon(262, 226, 9, now); rings(262, 226, t, JON, 2, 15, now); for (let n = 0; n < 60; n++) { const a = RND[n] * TAU, d = 0.5 + 0.5 * Math.sqrt(RND[n + 70]), x = 262 + Math.cos(a) * d * 96 * (1 + 0.3 * t), y = 230 + Math.sin(a) * d * 34; if (x < 176) continue; folk(x, y + t * 5, 5, lerp(1, 0.32, t)); } // 大家都不出声，光低下去
    },
    sides({ now, s }) {
      sky(0.9); land(176); const t = ramp(s, 0, 2), k = ramp(s, 4.2, 5.8), d = ramp(s, 2.4, 3.4); lots(186, 236, 1.1, d); if (d > 0.9) pebble(206, lerp(218, 256, ramp(s, 3.3, 3.8)), 7); for (let n = 0; n < 44; n++) folk(lerp(180 + RND[n] * 90, 280 + RND[n] * 130, t), 200 + RND[n + 50] * 62, 4.8, lerp(1, 0.6, k)); saul(lerp(160, 60, t), 214, 12, now); jon(lerp(190, 100, t), 232, 9.5, now); const u = k < 0.02 ? 0.5 + 0.5 * Math.sin(now * 2.4) : 1 - k; g.beginPath(); g.ellipse(lerp(82, 340, u), 224, lerp(56, 76, u), lerp(38, 44, u), 0, 0, TAU); ink(GOLD, ramp(s, 1.6, 2.4), 2.4); haze(82, 224, 80, 60, 0.9 * k);
    },
    two({ now, s }) {
      sky(0.9); land(186); const d = ramp(s, 0.6, 1.6), k = ramp(s, 3.8, 5.4); lots(200, 250, 1.35, d); pebble(224, lerp(224, 266, ramp(s, 1.5, 2)), 8.5); saul(92, 226, 15, now); jon(308, 230, 13, now); const u = k < 0.02 ? 0.5 + 0.5 * Math.sin(now * 3) : lerp(0.5 + 0.5 * Math.sin(now * 3), 1, k); const x = lerp(92, 308, u); ring(x, 226, 32, GOLD, ramp(s, 1.6, 2.2), 2.6); haze(308, 230, 90, 80, 1.1 * k); dots((q) => [lerp(232, 280, q), lerp(262, 244, q)], k, GOLD, 7, 1.9);
    },
    confess({ now, s }) {
      sky(0.7); land(196); saul(110, 206, 18, now); jon(272, 226, 13, now); rod(300, 268, 316, 176, 1); const dr = (now * 0.4) % 1; ell(316, 182 + dr * dr * 70, 2.6, 4); fill(`rgba(${HONEY},${1 - dr * 0.4})`); const t = ramp(s, 0.4, 2); say(272, 226, Math.PI, now, JON, t * (1 - ramp(s, 3.6, 4.4)), 60, 20); const k = ramp(s, 4, 6.4); say(110, 206, 0.1, now, SAUL, k, 90, 26); blade(272, lerp(-20, 96, k), 1.7, Math.PI); haze(272, 150, 60, 90, 0.7 * k, FOE);
    },
    ransom({ now, s }) {
      sky(0.8); land(180); const t = ramp(s, 0.2, 3), u = ramp(s, 2.6, 5); above(236, u, now); haze(236, 224, 120, 90, 1.1 * u); saul(62, 206, 14, now); blade(lerp(236, 118, u), lerp(110, 262, u), 1.5, lerp(Math.PI, 1.5, u)); jon(236, 224, lerp(9, 13, u), now); for (let r = 0; r < 3; r++) for (let n = 0; n < 15 + r * 4; n++) { const a = (n / (15 + r * 4)) * TAU + r * 0.4, w = 44 + r * 23, k = ramp(t, RND[n + r * 20] * 0.4, 0.6 + RND[n + r * 20] * 0.4), x1 = 236 + Math.cos(a) * w * 1.15, y1 = 226 + Math.sin(a) * w * 0.44; folk(lerp(420 + RND[n + 40] * 60, x1, k), lerp(200 + RND[n + 70] * 60, y1, k), 5.4); }
    },
    part({ now, s }) {
      day(0.4); land(160); village(400, 176, 0.42, 0.7, now, 0.3); const t = ramp(s, 0.2, 6.4); road((q) => [lerp(-60, 460, q), 226 + Math.sin(q * 5) * 6], 34, 30); for (let n = 0; n < 34; n++) { foe(lerp(150, 6, t) - RND[n] * 110, 210 + RND[n + 40] * 34, 4); folk(lerp(236, 306, t) + RND[n + 80] * 70, 210 + RND[n + 120] * 34, 4.2); } saul(lerp(230, 296, t), 208, 11, now); jon(lerp(222, 282, t), 238, 8.5, now); prints((q) => [lerp(168, lerp(158, 20, t), q), 252], t, FOE, 1.1, 0.1); prints((q) => [lerp(214, lerp(222, 276, t), q), 254], t, LAMP, 1.1, 0.16); for (const [x, y, r] of [[190, 246, 1.4], [176, 232, -1.2]]) spear(x, y, 34, 0.9, r); shield(204, 262, 0.8, 1);
    },
    around({ now, s }) {
      sky(0.7); land(116); const Q = [[332, 206, '244,150,110'], [318, 140, '232,190,96'], [282, 262, '206,120,150'], [196, 128, '170,206,120'], [56, 190, FOE], [104, 258, '216,150,90']]; let dir = 0; Q.forEach(([x, y, c], n) => { const a = 0.5 + n * 1.05, d = ramp(s, a + 0.4, a + 1.1), on = ramp(s, a - 0.4, a); if (on > 0 && on * (1 - d) > 0.02) dots((q) => [lerp(200, x, 0.2 + q * 0.6), lerp(202, y, 0.2 + q * 0.6)], on, SAUL, 9, 2); tent(x - 14, y + 4, 0.95, 0.5 * (1 - d), c, d * 0.4); tent(x + 22, y + 8, 0.95, 0.5 * (1 - d), c, -d * 0.5); banner(x + 4, y + 10, 52, c, now, d, x > 200 ? 1 : -1); for (let m = 0; m < 6; m++) light(x - 22 + m * 11, y + 15 + (m % 2) * 5, 3.6, c, 1 - 0.7 * d); }); crowd(200, 208, 42, 17, 26, { r: 4.2, seed: 610, gap: 0.5 }); saul(200, 202, 14, now); // 六面的敌人，一面旗一面旗倒下
    },
    family({ now, s }) {
      room(now, { FY: 190, door: 350, open: 0.4 }); lamp(70, 128, now); box(58, 130, 28, 4, '#6a4e34', WOOD, 1, 1); mat(176, 268, 158); const A = (n) => ramp(s, 0.4 + n * 0.62, 1.3 + n * 0.62); saul(140, 206, 14, now); one(192, 208, '246,170,196', 10, A(5), now); [[84, 246, 9.5, JON], [122, 250, 7, '160,214,140'], [158, 252, 6.2, '160,214,140']].forEach(([x, y, r, c], n) => one(x, y, c, r, A(n), now)); [[206, 252, 6.6], [240, 250, 5.6]].forEach(([x, y, r], n) => one(x, y, '250,206,150', r, A(3 + n), now)); fade(A(6), () => { spear(326, 232, 84, 1); shield(296, 232, 0.9); }); one(312, 204, ABNER, 10, A(6), now); // 押尼珥站在门边，旁边是矛和盾
    },
    gather({ now, s }) {
      day(0.25); land(166); haze(-60, 190, 150, 80, 1, FOE); for (let n = 0; n < 26; n++) { const x = -110 + RND[n] * 170 + Math.sin(now * 2 + n) * 3, y = 190 + RND[n + 30] * 66; foe(x, y, 4.2); if (n % 3 === 0) spear(x + 5, y + 6, 34, 1, 0.25); } saul(214, 206, 14, now); for (let n = 0; n < 8; n++) { const k = ramp(s, 0.3 + n * 0.6, 2 + n * 0.6), x1 = 152 + (n % 4) * 17 + (n > 3 ? 100 : 0) * 1.0 + (n > 3 ? 6 : 0), y1 = 236 + (n % 2) * 15, x0 = [420, 460, 250, 440, 480, 330, 400, 470][n], y0 = [150, 270, 156, 200, 170, 280, 150, 240][n], x = lerp(x0, x1, k), y = lerp(y0, y1, k); spear(x + 9, y + 12, 50, 1, 0.04, PALE); one(x, y, LAMP, lerp(5.4, 7.6, k), 1, now); haze(x, y, 26, 24, 0.7 * k); if (k > 0 && k < 1) prints((q) => [lerp(x0, x, q), lerp(y0, y, q) + 10], 1, LAMP, 0.7, 0.14); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
