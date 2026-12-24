// 《马太福音》第 10 章故事版的画面：十二个名字、上路以前的吩咐、羊进到狼群当中、两只麻雀、刀剑和一杯凉水。
// 整章几乎都是耶稣的吩咐，所以每一刻只画这一句说到的东西：钱、行囊、门、尘土、狼、蛇和鸽子、麻雀、头发、一杯水。
// 光的说法照第 8 章：耶稣 金，门徒 稍大的蓝白，彼得与约翰 橙，议会里的人 淡紫，总督和君王 紫加冠，抓人的 红，鬼 红黑的影；上帝只画成光；天国是同一扇敞开的门。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, JOHN, KING, MARY, PHAR, RND, STONE, WOOD } from './luke-3.js';
import { LEAF, SICK } from './mark-1.js';
import { CHILD, DISC, EARTH, GRAIN, PEACH, TEAL } from './luke-8.js';
import { SOIL, mattProps } from './matthew-8.js';

export const BEATS = [
  { at: '他给他们权柄', set: 'power', dur: 7, p: {} },
  { at: '头一个是西门', set: 'first', dur: 7, p: {} },
  { at: '接着是腓力和巴多罗买', set: 'second', dur: 6.5, p: {} },
  { at: '最后是加略人犹大', set: 'third', dur: 7, p: {} },
  { at: '耶稣派这十二个人出去', set: 'sent', dur: 7, p: {} },
  { at: '外族人的路，你们不要走', set: 'notthere', dur: 7, p: {} },
  { at: '以色列家迷失的羊', set: 'lost', dur: 7, p: {} },
  { at: '一路宣讲天国近了', set: 'near', dur: 7, p: {} },
  { at: '也要白白给人', set: 'give', dur: 8, p: {} },
  { at: '不要置办金子、银子、铜钱', set: 'belt', dur: 6.5, p: {} },
  { at: '也不要置办路上用的行囊', set: 'pack', dur: 7, p: {} },
  { at: '先打听那里谁配接待他们', set: 'ask', dur: 7.5, p: {} },
  { at: '他们问安时求的平安', set: 'greet', dur: 6.5, p: {} },
  { at: '那平安就归回他们自己', set: 'back', dur: 6.5, p: {} },
  { at: '就把脚上的尘土跺掉', set: 'dust', dur: 7, p: {} },
  { at: '所多玛和蛾摩拉那地方所受的', set: 'sodom', dur: 7.5, p: {} },
  { at: '就像羊进到狼群当中', set: 'wolves', dur: 7, p: {} },
  { at: '像鸽子一样纯真', set: 'snake', dur: 7, p: {} },
  { at: '有人要把他们交给议会', set: 'council', dur: 7, p: {} },
  { at: '被带到总督和君王面前', set: 'kings', dur: 7, p: {} },
  { at: '而是他们父的灵在他们里面说话', set: 'spirit', dur: 7.5, p: {} },
  { at: '兄弟要把兄弟交出去处死', set: 'kin', dur: 7, p: {} },
  { at: '坚持到底的人必定得救', set: 'endure', dur: 8, p: {} },
  { at: '他们就逃到另一座城去', set: 'flee', dur: 7, p: {} },
  { at: '学生能和老师一样', set: 'teacher', dur: 7, p: {} },
  { at: '把家主叫作别西卜', set: 'names', dur: 6.5, p: {} },
  { at: '遮盖的事没有不被揭开的', set: 'cover', dur: 7, p: {} },
  { at: '要在屋顶上宣扬', set: 'roof', dur: 8, p: {} },
  { at: '却杀不了灵魂的', set: 'soul', dur: 8, p: {} },
  { at: '一只也不会掉在地上', set: 'sparrow', dur: 8, p: {} },
  { at: '也都一根根数过了', set: 'hair', dur: 7.5, p: {} },
  { at: '你们比许多麻雀贵重得多', set: 'worth', dur: 7, p: {} },
  { at: '凡是在人面前承认我的', set: 'own', dur: 7, p: { yes: 1 } },
  { at: '凡是在人面前不认我的', set: 'deny', dur: 7, p: { no: 1 } },
  { at: '而是带来刀剑', set: 'sword', dur: 6.5, p: {} },
  { at: '叫人和父亲对立', set: 'split', dur: 7.5, p: {} },
  { at: '爱父亲或母亲胜过爱我的', set: 'more', dur: 7.5, p: {} },
  { at: '不背起自己的十字架', set: 'beam', dur: 7.5, p: {} },
  { at: '找到自己性命的', set: 'life', dur: 8.5, p: {} },
  { at: '接待你们的，就是接待我', set: 'receive', dur: 7.5, p: {} },
  { at: '会得到先知的报酬', set: 'guests', dur: 7.5, p: {} },
  { at: '一杯凉水喝', set: 'cup', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { own: { yes: 0 }, deny: { no: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, path, ring, seg, sky } = K, M = mattProps(K);
  const { S, X, altar, boat, box, coin, colonnade, crown, curve, day, dove, fade, far, fire, gate, gold, haze, house, ill, lamp, loaf, mat, mob, olive, one, plain, prints, purse, quad, rings, road, rolled, room, say, shade, shape, slope, spread, stones, stream, town, tufts, village, wolf, word } = M;
  const two = (x, y, r, now, c1 = LAMP, c2 = LAMP) => { one(x - r * 1.1, y - r * 0.4, c1, r, 1, now); one(x + r * 1.1, y + r * 0.5, c2, r, 1, now); };
  const king = (x, y, r, now) => { haze(x, y, r * 4, r * 3, 0.5, KING); one(x, y, KING, r, 1, now); crown(x, y - r - 3, r / 9); };
  const out = (x, y, r, a = 1) => { ring(x, y, r, SICK, a, 1.6); ring(x, y, r * 0.5, SICK, 0.35 * a, 1); };
  /** 麻雀：小圆身、短尖嘴、翘尾巴，头朝 dir */
  const sparrow = (x, y, k, dir = 1, rot = 0, flap = 0) => at(x, y, rot, () => { g.scale(k * dir, k); const E = '250,222,184'; path([[-10, -1], [-24, -7], [-23, -1], [-11, 5]]); g.closePath(); fill('#6a4a34'); ink(E, 1, 1.1); shape([[-12, 1], [-10, -9, 2, -10], [6, -17, 14, -14], [20, -11, 18, -5], [16, 8, 3, 10], [-8, 10, -12, 1]]); g.closePath(); fill('#a57a54'); ink(E, 1, 1.3); shape([[2, 9], [10, 6, 16, -4], [12, 7, 2, 9]]); g.closePath(); fill('#e8d6bc'); path([[17.5, -11], [24, -8], [17, -7]]); g.closePath(); fill('#e0b060'); ell(13.4, -10, 1.3, 1.3); fill('#140e12'); if (flap) { for (const e of [0, 1]) { shape([[-6 + e * 3, -5], [-14, -20 - flap * 6, -4 + e * 5, -26 - flap * 8], [6, -16, 5, -5]]); g.closePath(); fill('#7d573c'); ink(E, 1, 1.1); } } else { shape([[-9, -3], [0, -7, 6, -2], [2, 6, -8, 4], [-14, 3, -9, -3]]); g.closePath(); fill('#7d573c'); ink(E, 0.9, 1); for (let n = 0; n < 3; n++) seg(-7 + n * 3, 2.6, -2 + n * 3, -1, E, 0.7, 0.8); for (const e of [2, 6]) seg(e, 10, e, 15, E, 1, 1.2); } });
  const cloak = (x, y, k, c = '#7d5a45') => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { quad([[-30 + n * 2, -n * 6], [-28 + n * 2, -7 - n * 6], [28 - n * 2, -7 - n * 6], [30 - n * 2, -n * 6]], c, '236,206,160', 1, 1.2); } for (const e of [-14, 14]) seg(e, -20, e, 0, '236,206,160', 0.9, 2.4); });
  /** 一根手杖，靠着或躺着 */
  const staff = (x0, y0, x1, y1) => { seg(x0, y0, x1, y1, '60,42,30', 1, 6); seg(x0, y0, x1, y1, '206,160,108', 1, 3.6); };
  const satchel = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(17, -19); g.bezierCurveTo(44, -26, 50, 2, 26, 6); ink(GRAIN, 1, 2.4); shape([[-19, -21], [0, -25, 19, -21], [23, -6, 18, 1], [0, 5, -18, 1], [-23, -6, -19, -21]]); g.closePath(); fill('#5c4230'); ink('236,190,130', 1, 1.5); shape([[-19, -21], [0, -2, 19, -21]]); ink('236,190,130', 1, 1.5); seg(-3, -11, 3, -7, GOLD, 1, 2); });
  /** 从上头落下来的光：一片柔光和散开的光粒，不画成光柱 */
  const fall = (x, y, k, now, wide = 70) => { if (k <= 0.01) return; for (let n = 0; n < 5; n++) haze(x + Math.sin(n * 2.1) * wide * 0.3, lerp(-60, y, n / 4), wide * (1.7 - n * 0.24), 70, 0.55 * k, HOLY); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 140], q = (now * (0.1 + c * 0.08) + b) % 1, w = lerp(wide * 1.5, 16, q); ell(x + (a - 0.5) * 2 * w, lerp(-50, y, q), 1.3 + c * 1.2, 1.8 + c * 1.6); fill(`rgba(${HOLY},${0.95 * k * Math.sin(Math.PI * q)})`); } };
  /** 十二盏门徒的灯 */
  const D12 = (f) => { for (let n = 0; n < 12; n++) f(n, n === 0 || n === 3 ? JOHN : LAMP); };
  /** 木头十字架：长木和横木，斜着拖 */
  const cross = (x, y, rot, k) => at(x, y, rot, () => { g.scale(k, k); box(-6, -104, 12, 128, '#5a422c', '226,184,132', 1, 1.5); box(-38, -82, 76, 12, '#6a4e34', '226,184,132', 1, 1.5); for (let n = 0; n < 4; n++) seg(-2 + n * 1.6, -98 + n * 26, -2 + n * 1.6, -80 + n * 28, '40,28,20', 0.6, 1); for (const e of [-1, 1]) seg(-7, -84, 7, -68, '236,214,170', e > 0 ? 1 : 0, 2.4); seg(7, -84, -7, -68, '236,214,170', 1, 2.4); });

  return {
    power({ s, now }) {
      day(0.35); far(112, 0.7); plain(136); haze(200, 212, 150, 90, 0.9); gold(200, 212, now, 14, 4); const c = ramp(s, 0, 2); D12((n, col) => { const a = (n / 12) * TAU + 0.26, z = lerp(1.5, 1, c), x = 200 + Math.cos(a) * 92 * z, y = 214 + Math.sin(a) * 44 * z, q = ramp(s, 2 + n * 0.2, 3.4 + n * 0.2); if (q > 0 && q < 1) { ell(lerp(200, x, q), lerp(212, y, q), 4, 4); fill(`rgba(${GOLD},1)`); } haze(x, y, 30 * q + 1, 24 * q + 1, q); one(x, y, col, 7.4, lerp(0.75, 1, q), now); if (q > 0.6) ring(x, y, 12, GOLD, q, 1.5); }); const f = ramp(s, 3.8, 6.8); for (const [x, y, d] of [[18, 176, -1], [382, 180, 1], [50, 262, -1], [356, 262, 1]]) shade(x + d * f * 70, y - f * 24, 0.72, now + x, 1 - f); // 影退开
    },
    first({ s, now }) {
      day(0.5); far(104, 0.8); stream(110, 200, now); plain(200); boat(86, 206, 0.72, 0.02, { sail: 0 }); boat(322, 206, 0.72, -0.02, { sail: 0 }); M.pile(44, 236, 26); M.pile(368, 238, 26); const P = [[112, 224, JOHN], [140, 238, LAMP], [262, 224, LAMP], [290, 238, JOHN]]; P.forEach(([x, y, c], n) => { const q = ramp(s, 0.4 + n * 1.2, 1.8 + n * 1.2), tx = 146 + n * 34, ty = 262 + (n % 2) * 8; haze(lerp(x, tx, q), lerp(y, ty, q), 40 * q + 1, 30 * q + 1, q); one(lerp(x, tx, q), lerp(y, ty, q), c, lerp(6, 9.5, q), lerp(0.6, 1, q), now); if (q > 0.5) rings(tx, ty, q, c, 1, 15, now); }); haze(200, 226, 70, 40, 0.9); gold(200, 226, now, 11, 2); // 四个打鱼的，两对兄弟
    },
    second({ s, now }) {
      day(0.45); far(110, 0.7); plain(134); house(-70, 180, 1, now, { lit: 0.6 }); olive(66, 192, 1.4, now); box(272, 196, 96, 8, '#6a4e34', WOOD, 1, 1.4); for (const e of [280, 354]) box(e, 204, 7, 28, '#5a422c', WOOD, 1, 1); for (let m = 0; m < 3; m++) for (let n = 0; n < 4 - m; n++) coin(292 + n * 13 + m * 6, 193 - m * 5, 6); const P = [[60, 212, 0], [104, 206, 0], [180, 190, 0], [320, 176, 0]]; P.forEach(([x, y], n) => { const q = ramp(s, 0.3 + n * 1.1, 1.8 + n * 1.1), tx = 128 + n * 40, ty = 258 + (n % 2) * 9; if (q > 0.05) prints((u) => [lerp(x, tx, u), lerp(y, ty, u) + 12], q, LAMP, 1, 0.16); haze(lerp(x, tx, q), lerp(y, ty, q), 40 * q + 1, 30 * q + 1, q); one(lerp(x, tx, q), lerp(y, ty, q), LAMP, lerp(6.4, 9.5, q), lerp(0.6, 1, q), now); if (q > 0.5) rings(tx, ty, q, LAMP, 1, 15, now); }); gold(190, 222, now, 11, 2);
    },
    third({ s, now }) {
      day(0.3); far(110, 0.7); plain(134); gold(150, 216, now, 11, 3); haze(150, 216, 90, 56, 0.9); for (let n = 0; n < 3; n++) { const q = ramp(s, 0.3 + n, 1.6 + n), tx = 108 + n * 40, ty = 256 + (n % 2) * 9; one(lerp(330, tx, q), lerp(170, ty, q), LAMP, 9, lerp(0.4, 1, q), now); if (q > 0.6) rings(tx, ty, q, LAMP, 1, 15, now); } // 最后一个站得远一点；他脚边一袋钱，光暗下去
      const j = ramp(s, 3.2, 4.8), d = ramp(s, 4.8, 6.6), x = lerp(360, 274, j); one(x, 246, LAMP, 9, lerp(1, 0.42, d), now); purse(x + 28, 266, 0.8, 1); for (let n = 0; n < 3; n++) coin(x + 48 + n * 11, 266 + (n % 2) * 4, 5, 0.42, d); fade(d * 0.8, () => { haze(x + 14, 250, 74, 40, 1.2, '20,8,18'); }); one(x, 246, LAMP, 8, lerp(1, 0.4, d) * 0.8, now);
    },
    sent({ s, now }) {
      day(0.55); far(92, 0.9); plain(100, '#262d44'); const E = [[-20, 150], [96, 118], [300, 118], [420, 152], [410, 268], [-8, 262]]; for (const [x, y] of E) road(curve([200, 206], [lerp(200, x, 0.3), 206 + (y - 206) * 0.1], [lerp(200, x, 0.7), lerp(206, y, 0.8)], [x, y]), 20, y < 160 ? 7 : 22, 0.8); for (const [x, y, k] of [[88, 120, 0.3], [308, 120, 0.3], [30, 146, 0.4], [372, 150, 0.4]]) house(x, y, k, now, { lit: 0.7 }); haze(200, 200, 110, 64, 0.9); gold(200, 200, now, 13, 3); E.forEach(([x, y], n) => { const P = curve([200, 206], [lerp(200, x, 0.3), 206 + (y - 206) * 0.1], [lerp(200, x, 0.7), lerp(206, y, 0.8)], [x, y]), t = lerp(0.12, 0.84, ramp(s, 0.2 + n * 0.25, 5 + n * 0.25)), z = lerp(1, y < 160 ? 0.5 : 1.1, t), [a, b] = P(t); prints(P, t, LAMP, z, 0.08); two(a, b - 6, 6 * z, now, n === 0 || n === 2 ? JOHN : LAMP); });
    },
    notthere({ s, now }) {
      day(0.4); far(108, 0.7); plain(124); S.town(66, 160, 0.95, 0.7, now, { wall: 1, seed: 30, c: TEAL }); village(336, 162, 0.5, 0.7, now, 3); const A = curve([200, 286], [170, 240], [80, 230], [66, 166]), B = curve([200, 286], [230, 240], [330, 220], [336, 166]), t = ramp(s, 0, 2.8), u = ramp(s, 3, 6.4); road(A, 26, 12, 0.7); road(B, 26, 12, 0.7); road(curve([200, 292], [200, 250], [210, 200], [200, 126]), 34, 12, 0.95); for (const [P, d, n] of [[A, -1, 0], [B, 1, 1]]) { const [x, y] = P(0.52 * t), tx = 200 + d * 14, ty = lerp(230, 180, 0.7) + n * 8, W = (q) => [lerp(P(0.52)[0], tx, q), lerp(P(0.52)[1], ty, q)]; prints(P, 0.52 * t, LAMP, 1, 0.07); if (u > 0) prints(W, u, GOLD, 1, 0.12); two(u > 0 ? W(u)[0] : x, (u > 0 ? W(u)[1] : y) - 6, 6.4, now); } haze(200, 130, 70 * u + 1, 50 * u + 1, u); // 走到半路，转回中间这条
    },
    lost({ s, now }) {
      day(0.3); far(100, 0.7); slope([[L, 120], [-150, 100], [30, 128], [110, 150], [180, 206], [230, 208], [300, 150], [400, 118], [520, 100], [R, 126]], '#2d3448', STONE, 70, 130, 120); tufts(220, 60, now, 30); stones(214, 60, 40, 16, 0.8); X.sheep(206, 238, 0.62, 0); X.sheep(330, 196, 0.5, 0); at(268, 268, 0, () => { g.scale(-1, 1); X.sheep(0, 0, 0.7, 0); }); X.sheep(380, 250, 0.62, 0); const t = ramp(s, 0.2, 6); for (const [P, c] of [[curve([-20, 170], [60, 170], [130, 226], [174, 232]), JOHN], [curve([-20, 230], [60, 260], [160, 288], [226, 270]), LAMP], [curve([420, 90], [400, 120], [360, 150], [350, 180]), LAMP]]) { const [x, y] = P(t); prints(P, t, LAMP, 1, 0.07); haze(x, y - 5, 60, 40, 0.7 * t); two(x, y - 6, 6.4, now, c); }
    },
    near({ s, now }) {
      sky(0.8); K.dawn(0.4); far(116, 0.8); plain(128); const k = ramp(s, 0.4, 6.6), z = lerp(0.34, 1.02, k); road(curve([-40, 280], [90, 280], [160, 230], [250, 190]), 32, 16, 0.85); gate(286, lerp(140, 214, k), z, 1, now); for (const [x, y, q] of [[40, 176, 0.56], [110, 166, 0.46]]) house(x, y, q, now, { lit: 0.7 }); mob(76, 196, 60, 10, 12, now, { r: 4.6 }); const x = lerp(20, 130, k), y = lerp(272, 250, k); two(x, y, 7.4, now, JOHN); say(x, y, -0.9, now, LAMP, 1, 50, 16, 0.6); // 他们一边走一边说，门一步一步近了
    },
    give({ s, now }) {
      day(0.3); far(108, 0.6); plain(136); const Q = (n) => ramp(s, 0.8 + n * 1.5, 2.2 + n * 1.5); // 病的、死的、长斑的、被鬼附的，一个挨一个；给的人什么都没收
      [[70, 216], [158, 216], [246, 216], [334, 216]].forEach(([x, y], n) => { const q = Q(n); if (n < 2) mat(x, y + 14, 32); if (n === 0) one(x, y, LAMP, 8, lerp(0.35, 1, q), now); if (n === 1) { out(x, y, 8, 1 - q); one(x, y, LAMP, 8, q, now); } if (n === 2) ill(x, y, 10, now, q); if (n === 3) { one(x, y, LAMP, 8, lerp(0.7, 1, q), now); shade(x + 6 + q * 60, y - 16 - q * 70, 0.7, now, 1 - q); } if (q > 0.5) rings(x, y, q, GOLD, 2, 15, now); }); const u = Math.min(3, Math.floor(Math.max(0, s - 0.3) / 1.5)), f = ramp(Math.max(0, s - 0.3) - u * 1.5, 0, 0.9), gx = lerp(u ? 70 + (u - 1) * 88 : 20, 70 + u * 88, f); two(gx, 260, 7, now, JOHN); haze(gx, 258, 50, 32, 0.9); word(gx, 252, 70 + u * 88, 222, now, 1, GOLD, 0, 5);
    },
    belt({ s, now }) {
      room(now, { FY: 150 }); haze(200, 214, 220, 80, 0.5); const S1 = () => shape([[24, 204], [90, 184, 170, 200], [270, 220, 376, 196], [378, 232], [270, 256, 170, 238], [90, 220, 26, 242]]); for (const [x, y0, y1, d] of [[25, 206, 240, -1], [377, 198, 230, 1]]) for (let n = 0; n < 8; n++) seg(x, lerp(y0, y1, n / 7), x + d * (22 + (n % 2) * 4), lerp(y0, y1, n / 7) + 4, '236,206,160', 1, 2); S1(); g.closePath(); fill('#7a5c44'); ink('236,206,160', 1, 2); g.save(); S1(); g.closePath(); g.clip(); for (let n = 0; n < 40; n++) seg(24 + n * 9, 170, 28 + n * 9, 270, '40,28,24', 0.3, 1); for (const x of [58, 338]) for (const e of [0, 8]) seg(x + e, 170, x + e, 270, '196,90,80', 1, 3.4); g.restore(); shape([[64, 208], [120, 194, 180, 209], [270, 226, 332, 210]]); ink('20,14,16', 1, 6); shape([[64, 205], [120, 191, 180, 206], [270, 223, 332, 207]]); ink('250,226,180', 1, 1.6); // 解开的布腰带，折层里本来塞钱；三堆钱都滑走了
      const C = [['#e0b050', '255,236,170', 92, 0], ['#b8c4dc', '244,248,255', 200, 1], ['#a8623c', '240,176,130', 308, 2]]; for (const [c, e, x, n] of C) { const q = ramp(s, 0.8 + n * 1.5, 3 + n * 1.5), ox = -(q ** 2) * (x + 220); for (let m = 0; m < 9; m++) { const [a, b] = RND[m + n * 9], X0 = x + (m % 3 - 1) * 18 + a * 6 + ox * (1 + b * 0.3), Y0 = 216 - Math.floor(m / 3) * 5 + (n - 1) * 3 + (m % 3) * 3 + q * 40 * b; ell(X0, Y0 + 2, 9, 4.4); fill('#4a3424'); ell(X0, Y0, 9, 4.4); fill(c); ink(e, 1, 1.1); ell(X0, Y0, 5.4, 2.5); ink(e, 0.6, 0.8); } }
    },
    pack({ s, now }) {
      day(0.45); far(106, 0.7); plain(130); house(84, 214, 1.5, now, { lit: 0.8, stair: -1 }); const P = curve([92, 224], [140, 286], [250, 280], [400, 190]), t = ramp(s, 1, 6.6); road(P, 24, 14, 0.85); satchel(44, 252, 1); cloak(108, 262, 0.62); staff(150, 220, 176, 160); for (const x of [150, 170]) { shape([[x - 8, 262], [x - 6, 256, x + 4, 257], [x + 10, 259, x + 9, 263], [x, 266, x - 8, 262]]); g.closePath(); fill('#6a4a2c'); ink('236,196,140', 1, 1.2); seg(x - 5, 258, x + 3, 251, '236,196,140', 1, 1.4); seg(x + 3, 251, x + 6, 260, '236,196,140', 1, 1.4); } prints(P, t, LAMP, 1.1, 0.06); const [x, y] = P(t); two(x, y - 8, lerp(7.6, 5.6, t), now, JOHN); // 东西都留在门口，两个人空着手上路
      house(372, 164, 0.5, now, { lit: 1 }); if (t > 0.6) { const q = ramp(s, 4.6, 6.6); for (let n = 0; n < 2; n++) loaf(344 + n * 14, 172, 6 * q); }
    },
    ask({ s, now }) {
      const k = ramp(s, 3.8, 6.4); day(0.45 - 0.35 * k); if (k > 0.1) moon(60, 50, k); far(100, 0.8); plain(120); const H = [[70, 176, 0.8], [200, 168, 0.72], [326, 186, 0.92]]; H.forEach(([x, y, q], n) => house(x, y, q, now, { lit: n === 2 ? 0.4 + 0.6 * k : 0.25, stair: n === 2 ? -1 : 1 })); mob(196, 262, 40, 12, 7, now, { r: 5 }); const W = [[10, 250], [72, 200], [196, 196], [326, 208]], u = Math.min(2.999, s / 1.5), n = Math.floor(u), f = Math.min(1, (u - n) * 1.6), x = lerp(W[n][0], W[n + 1][0], f), y = lerp(W[n][1], W[n + 1][1], f) + Math.sin(f * Math.PI) * 22, gone = ramp(s, 4.8, 5.8); path([...W.slice(0, n + 1), [x, y]].map(([a, b]) => [a, b + 10])); g.setLineDash([3, 7]); ink(LAMP, 0.7, 1.8); g.setLineDash([]); if (gone < 1) fade(1 - gone, () => two(x, y, 7, now, JOHN)); haze(326, 176, 110 * k + 1, 80 * k + 1, k); if (gone > 0.3) { one(324, 178, JOHN, 4.4, gone, now); one(331, 180, LAMP, 4.4, gone, now); }
    },
    greet({ s, now }) {
      sky(0.8); K.dawn(0.2); far(110, 0.6); plain(140); const k = ramp(s, 1.4, 5.6); house(262, 226, 1.7, now, { lit: 0.3 + 0.7 * k, up: 1 }); haze(262, 180, 180 * k + 1, 120 * k + 1, 1.1 * k); two(76, 236, 9, now, JOHN); word(92, 230, 256, 206, now, 1, HOLY, 34, 14); for (const [x, y, c] of [[236, 246, PEACH], [282, 248, LAMP], [300, 240, CHILD]]) one(x, y, c, c === CHILD ? 5 : 7, ramp(s, 2.6, 4.4), now); if (k > 0.5) for (const [x, y] of [[236, 246], [282, 248]]) ring(x, y, 13, GOLD, k, 1.4);
    },
    back({ s, now }) {
      sky(0.9); far(110, 0.6); plain(140); house(262, 226, 1.7, now, { lit: 0.04, up: 1 }); quad([[246, 226], [246, 172], [278, 172], [278, 226]], '#5a4230', '196,150,98', 1, 1.4); for (const e of [254, 262, 270]) seg(e, 173, e, 225, '30,20,18', 0.8, 1.1); seg(246, 200, 278, 200, '196,150,98', 1, 4); const k = ramp(s, 2.2, 5.6); for (let n = 0; n < 16; n++) { const q = cl(s / 2.4 - n * 0.05), b = ramp(s, 2.2 + n * 0.12, 4.4 + n * 0.12), y = 206 + Math.sin(n * 2.4) * 16; ell(b > 0 ? lerp(238, 78 + Math.cos(n) * 16, b) : lerp(92, 238, q), (b > 0 ? lerp(y, 236 + Math.sin(n * 1.9) * 12, b) : lerp(232, y, q)) - Math.sin((b > 0 ? b : q) * Math.PI) * 24, 3, 3); fill(`rgba(${HOLY},0.95)`); } haze(78, 236, 100 * k + 10, 64 * k + 8, k); two(78, 236, 9, now, JOHN); if (k > 0.3) rings(78, 236, k, HOLY, 2, 26, now);
    },
    dust({ s, now }) {
      day(0.35); far(104, 0.7); plain(126); S.town(94, 176, 1.15, 0.2, now, { wall: 1 }); const P = curve([96, 184], [130, 236], [230, 250], [400, 232]); road(P, 18, 36, 0.9); const t = lerp(0.3, 0.86, ramp(s, 2.6, 6.8)), [x, y] = P(t), sh = s < 2.8 ? Math.abs(Math.sin(s * 7)) * 7 : 0; if (t > 0.31) prints((q) => P(0.34 + q * 0.6), (t - 0.34) / 0.6, LAMP, 1.2, 0.1); const [dx, dy] = P(0.3); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 9], q = cl((s - a * 2.4) / 3.2); if (q <= 0) continue; ell(dx + (b - 0.5) * 70 * q, dy + 6 - Math.sin(Math.min(0.72, q * 0.9) * Math.PI) * (16 + c * 34), 3.4 + c * 4.4, 2.8 + c * 3); fill(`rgba(206,176,128,${0.8 * (1 - 0.45 * q)})`); } two(x, y - 10 - sh, 8, now, JOHN);
    },
    sodom({ s, now }) {
      sky(1); g.fillStyle = 'rgba(40,14,16,0.4)'; g.fillRect(L, -400, R - L, 1100); far(116, 0.5); plain(140, '#241d28'); const k = ramp(s, 1.2, 6.4); // 左边早就烧掉的那两座城，只剩断墙和一点余火；右边那一座，天上压得更重
      for (const [x, w, h] of [[20, 26, 22], [52, 18, 36], [80, 30, 14], [122, 20, 28], [-60, 30, 26], [-110, 24, 18], [150, 16, 12]]) { path([[x - w / 2, 214], [x - w / 2, 214 - h], [x - w / 6, 214 - h * 0.7], [x + w / 8, 214 - h * 1.1], [x + w / 2, 214 - h * 0.5], [x + w / 2, 214]]); g.closePath(); fill('#2c2430'); ink('190,130,110', 0.9, 1.2); } for (const x of [36, 104, -84]) fire(x, 216, 9, 16, now, 0.9); for (let n = 0; n < 3; n++) for (let m = 0; m < 9; m++) { const q = (now * 0.08 + m / 9 + n * 0.3) % 1; ell(36 + n * 40 + Math.sin(q * 5 + n) * 10, 194 - q * 110, 5 + q * 12, 4 + q * 8); fill(`rgba(120,110,124,${0.28 * Math.sin(Math.PI * q)})`); }
      S.town(300, 220, 1.1, 0.8 * (1 - k), now, { wall: 1 }); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 40]; ell(300 + (a - 0.5) * 260, lerp(-40, 118, k) + (b - 0.5) * 60, 34 + c * 30, 18 + c * 12); fill(`rgba(22,10,18,${0.55 * k})`); } haze(300, lerp(20, 150, k), 170, 70, 1.1 * k, '216,64,44'); for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 80], q = (now * 0.35 + b) % 1; ell(210 + a * 180, 130 + q * 86, 1.8, 3); fill(`rgba(246,140,80,${k * Math.sin(Math.PI * q)})`); }
    },
    wolves({ s, now }) {
      sky(0.95); far(112, 0.7); plain(134, '#22283a'); tufts(150, 130, now, 60); const k = ramp(s, 0.4, 6.4), W = [[-10, 178, 0.9, 1], [404, 176, 0.9, -1], [-26, 262, 1.2, 1], [420, 264, 1.2, -1], [120, 158, 0.6, 1], [300, 156, 0.6, -1]]; W.slice(4).forEach(([x, y, z, d]) => wolf(x + d * 26 * k, y, z, d, now)); for (const [x, y, z] of [[176, 214, 0.66], [226, 206, 0.6], [200, 240, 0.74], [250, 234, 0.7]]) X.sheep(lerp(x, 206 + (x - 206) * 0.72, k), y, z, 0); W.slice(0, 4).forEach(([x, y, z, d]) => wolf(x + d * 62 * k, y, z, d, now)); two(210, 184, 6, now, JOHN);
    },
    snake({ s, now }) {
      day(0.45); far(112, 0.7); plain(150, '#2b3140'); stones(170, 110, 70, 14, 1.1); M.stone(150, 248, 2.6, 4); M.stone(262, 262, 2.2, 6); const t = ramp(s, 0, 5.8), x = lerp(-60, 170, t); X.snake(x, x + 118, 232, s < 5.8 ? now : 2, 1); dove(lerp(380, 292, t), lerp(40, 138, t), 0.86, s < 5.8 ? now * 1.6 : now * 0.5, 1); M.stone(20, 262, 2.4, 9);
    },
    council({ s, now }) {
      M.hall(now, 0.4, 0); for (const [x, y] of [[90, 148], [128, 144], [168, 148], [212, 144], [254, 148], [108, 166], [150, 163], [192, 166], [234, 163]]) one(x, y, PHAR, 7, 1, now); const t = ramp(s, 0.2, 4), x = lerp(400, 196, t); for (const [a, b] of [[-24, 4], [24, -4]]) { one(x + a, 236 + b, FOE, 7.4, 1, now); } one(x, 236, LAMP, 9.5, 1, now); prints((q) => [lerp(410, 196, q), 254], t, LAMP, 1.1, 0.08); if (t > 0.9) for (const [a, b] of [[128, 144], [212, 144]]) say(a, b, Math.PI / 2, now + a, PHAR, 1, 44, 12, 0.4); const w = ramp(s, 4, 6); fade(w, () => { box(300, 232, 60, 7, '#5a422c', WOOD, 1, 1.2); seg(306, 239, 306, 262, WOOD, 1, 4); seg(354, 239, 354, 262, WOOD, 1, 4); seg(310, 229, 330, 229, '226,176,120', 1, 5); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(330, 229); g.bezierCurveTo(350, 222 + n * 5, 356, 236 + n * 4, 344 + n * 12, 256 + n * 3); ink('176,110,84', 1, 2.4); } });
    },
    kings({ s, now }) {
      sky(1); g.fillStyle = '#1a2038'; g.fillRect(L, -400, R - L, 1100); colonnade(L, R, 200, 132, 58, 1); plain(200, '#2c2a40', 0); for (let n = 0; n < 3; n++) box(230 - n * 10, 176 + n * 10, 150 + n * 24, 10, '#4a4462', STONE, 0.9, 1.1); haze(300, 150, 110, 70, 0.6, KING); king(286, 156, 11, now); one(332, 160, FOE, 10, 1, now); ring(332, 160, 15, GOLD, 0.9, 1.5); for (const x of [222, 392]) { seg(x, 214, x, 130, STONE, 1, 2.4); path([[x - 4, 134], [x, 120], [x + 4, 134]]); g.closePath(); fill('#a8b2cc'); one(x - 9, 190, FOE, 7, 1, now); } const t = ramp(s, 0, 4), x = lerp(-20, 150, t); prints((q) => [lerp(-30, 150, q), 250], t, LAMP, 1.2, 0.08); two(x, 236, 8.4, now, JOHN); if (t > 0.85) { say(x + 10, 232, -0.5, now, LAMP, 1, 90, 18, 0.45); say(x + 10, 236, 0.35, now, LAMP, 1, 70, 18, 0.45); } mob(300, 262, 90, 14, 13, now, { r: 5, c: TEAL }); mob(-190, 240, 170, 30, 16, now, { r: 5, c: TEAL });
    },
    spirit({ s, now }) {
      sky(1); g.fillStyle = '#171d36'; g.fillRect(L, -400, R - L, 1100); plain(196, '#262640', 0); const k = ramp(s, 0.6, 4), v = ramp(s, 3.6, 5.4); for (const [x, y] of [[326, 172], [352, 186], [334, 206], [368, 208]]) one(x, y, PHAR, 7.4, 1, now); haze(140, 212, 100 * k + 10, 80 * k + 8, k, HOLY); fall(140, 212, k, now, 70); M.G.chain(108, 236, 172, 236, 6, 7, 1); one(140, 214, LAMP, 11, lerp(0.6, 1, k), now); if (k > 0.3) { ell(140, 214, 5.4, 5.4); fill(`rgba(255,250,226,${k})`); } if (v > 0.02) for (let n = 0; n < 3; n++) say(146, 214, (n - 1) * 0.24, now + n * 0.3, HOLY, v, 150, 18, 0.24);
    },
    kin({ s, now }) {
      room(now, { FY: 194, door: 330, open: 0.15 }); lamp(60, 176, now, 0.8, 1); box(38, 182, 48, 6, '#5a422c', WOOD, 1, 1.2); for (const e of [44, 78]) seg(e, 188, e, 204, WOOD, 1, 3); spread(120, 250, 64, 9); one(74, 222, LAMP, 8.4, 1, now); one(112, 220, TEAL, 8.4, 1, now); one(158, 226, MARY, 7.6, 1, now); const t = ramp(s, 0.8, 5.6), x = lerp(190, 336, t), y = lerp(238, 210, t); for (const [a, b] of [[-20, -6], [20, 6]]) one(lerp(330, x, ramp(s, 0, 1.4)) + a, lerp(196, y, ramp(s, 0, 1.4)) + b, FOE, 7.4, 1, now); one(x, y, LAMP, 8, lerp(1, 0.5, t), now); M.G.chain(x - 10, y + 10, x + 10, y + 10, 4, 4, ramp(s, 1.4, 2.4)); prints((q) => [lerp(190, 336, q), lerp(256, 224, q)], t, LAMP, 1.1, 0.1); say(112, 220, 0.1, now, TEAL, 1, 60, 14, 0.4); say(74, 222, 0.1, now + 0.5, LAMP, 0.8, 20, 12, 0.4); // 桌边的人自己开口，把他交了出去
    },
    endure({ s, now }) {
      const k = ramp(s, 4.6, 7.6); sky(1 - 0.3 * k); K.dawn(0.6 * k); K.clouds(0.9 * (1 - k)); if (k < 0.9) K.wind(0.8 * (1 - k)); far(120, 0.7); plain(142); const P = curve([-10, 272], [120, 290], [190, 226], [324, 216]); road(P, 30, 18, 0.85); gate(334, 216, 0.56, 0.15 + 0.85 * k, now); const t = ramp(s, 0, 7.4) * 0.92, [x, y] = P(t), j = (1 - k) * Math.sin(now * 8) * 2; for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 22], q = n % 2 ? 1 : -1, z = P(0.1 + n * 0.055); const X0 = z[0] + (a - 0.5) * 20, Y0 = z[1] + q * (34 + b * 18); if (Y0 > 288 || Y0 < 160) continue; one(X0, Y0, FOE, 6, 0.95, now); if (n % 3 === 0) say(X0, Y0, Math.atan2(y - Y0, x - X0), now + n, FOE, 1 - k, 28, 10, 0.4); } prints(P, t, LAMP, 1.1, 0.05); haze(x, y - 8, 40 + 40 * k, 30 + 24 * k, 0.8); one(x + j, y - 8, LAMP, 8.6, lerp(0.75, 1, k), now);
    },
    flee({ s, now }) {
      day(0.3); far(92, 0.8); plain(102, '#262c42'); const C = [[48, 236, 0.74], [206, 190, 0.56], [352, 240, 0.66], [330, 140, 0.38], [110, 134, 0.36]]; const P = curve([60, 246], [120, 266], [160, 214], [204, 204]), Q = curve([204, 204], [270, 196], [280, 262], [340, 252]), W = (t) => (t < 0.5 ? P(t * 2) : Q(t * 2 - 1)); road(P, 20, 16, 0.85); road(Q, 16, 20, 0.85); road(curve([352, 236], [420, 210], [380, 160], [334, 146]), 12, 7, 0.6); road(curve([330, 146], [260, 120], [190, 150], [116, 140]), 7, 6, 0.6); C.forEach(([x, y, k], n) => S.town(x, y, k, n ? 0.7 : 0.4, now, { wall: 1, seed: n * 17 })); const t = ramp(s, 0, 6.6), [x, y] = W(t); prints(W, t, LAMP, 1, 0.045); two(x, y - 7, 6.6, now, JOHN); for (let n = 0; n < 5; n++) { const q = Math.min(0.34, t - 0.16 - n * 0.03); const [a, b] = W(Math.max(0, q)); one(a + (n % 2) * 9, b - 8 + (n % 3) * 7, FOE, 5.6, q > -0.1 ? 1 : 0.4, now); } haze(338, 236, 60, 40, ramp(s, 5, 6.6));
    },
    teacher({ s, now }) {
      day(0.45); far(110, 0.7); plain(134); seg(200, 156, 200, 284, STONE, 0.3, 1); const k = ramp(s, 0.4, 5.6); // 左：学生坐到老师旁边，同一卷书；右：奴仆和主人，同样扛着一只罐子
      mat(96, 262, 74); M.scroll(98, 244, 70, 24, 1, 1, 3); gold(44, 232, now, 11, 3); one(lerp(176, 152, k), lerp(262, 232, k), LAMP, lerp(7, 10, k), 1, now); road((q) => [lerp(214, R, q), 262], 22, 22, 0.8); const x = lerp(250, 316, k); prints((q) => [lerp(230, x + 20, q), 262], 1, STONE, 1, 0.12); one(x + 36, 222, TEAL, 10, 1, now); jar(x + 56, 246, 34, 1); const sx = lerp(214, x - 16, k); one(sx, lerp(236, 222, k), LAMP, lerp(7, 10, k), 1, now); jar(sx + 20, 246, 34, 1);
    },
    names({ s, now }) {
      sky(0.8); far(110, 0.6); plain(140); house(262, 228, 1.6, now, { lit: 0.9 }); const k = ramp(s, 0.4, 2.4), m = ramp(s, 3, 5.4); gold(262, 244, now, 13, 3); haze(262, 236, 110, 70, 0.9); for (const [x, y] of [[212, 246], [230, 266], [296, 266], [316, 246]]) one(x, y, x === 212 ? JOHN : LAMP, 8, 1, now); for (const [x, y] of [[40, 200], [30, 232], [66, 252], [70, 214]]) { one(x, y, PHAR, 7.4, 1, now); say(x, y, 0, now + y * 0.1, FOE, 0.9, 50, 13, 0.42); } // 外面的人把脏名字扔过来：先扔给家主，再扔给全家
      for (let n = 0; n < 9; n++) { const q = (now * 0.24 + n / 9) % 1, to = n % 3 === 0 ? [262, 236] : [[212, 240], [230, 260], [296, 256]][n % 3]; const a = n % 3 === 0 ? k : m; shade(lerp(84, to[0] - 22, q), lerp(224, to[1], q) - Math.sin(q * Math.PI) * 34, 0.34, now + n, a * Math.min(1, Math.sin(Math.PI * q) * 2)); }
    },
    cover({ s, now }) {
      room(now, { FY: 206 }); const k = ramp(s, 1, 5), d = ramp(s, 2.6, 6.4); g.fillStyle = `rgba(4,6,14,${0.5 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100); haze(116, 216, 170 * k + 1, 120 * k + 1, 1.2 * k); lamp(112, 236, now, 0.3 + 0.7 * k, 1.5); at(lerp(118, 204, k), lerp(244, 214, k) - Math.sin(k * Math.PI) * 46, k * 1.9, () => { path([[-44, 0], [-34, -50], [34, -50], [44, 0]]); g.closePath(); fill('#7a5038'); ink('236,184,130', 1, 1.8); for (const y of [-14, -36]) seg(-41 + (-14 - y) * -0.16, y, 41 - (-14 - y) * -0.16, y, '236,184,130', 0.6, 1.2); seg(-46, 0, 46, 0, '236,184,130', 1, 4); }); // 扣着的陶盆翻开，里面是灯；关着的箱子打开，里面是书卷
      const x = 308, y = 248; if (d > 0.1) { haze(x, y - 40, 80 * d, 50 * d, d); rolled(x - 14, y - 38 - d * 8, 1, 0.1); rolled(x + 12, y - 42 - d * 8, 1, -0.14); } box(x - 50, y - 36, 100, 38, '#5a4028', WOOD, 1, 1.8); for (const e of [-34, 34]) box(x + e - 3, y - 36, 6, 38, '#8a6a3c', GOLD, 0.8, 1); at(x + 50, y - 36, d * 1.2, () => box(-102, -11, 104, 11, '#6a4e34', WOOD, 1, 1.8));
    },
    roof({ s, now }) {
      const k = ramp(s, 3, 6); sky(1 - 0.5 * k); K.dawn(0.8 * k); far(110, 0.8); plain(150); const X0 = 96, X1 = 304, T = 150, B = 266; box(X0, T, X1 - X0, B - T, '#0d1224', STONE, 1, 2.4); box(X0 - 8, T - 10, X1 - X0 + 16, 11, '#4a5170', STONE, 1, 1.4); for (let n = 0; n < 9; n++) box(X0 - 12 - n * 8, T + 12 * n, 12 + n * 8, 12, '#2a3856', PALE, 0.7, 0.8); mat(200, 258, 60); // 夜里在屋里，贴得很近说的一句
      gold(178, 232, now, 10, 1); haze(178, 232, 50, 34, 0.9); const P = [[206, 236], [110, 252], [40, 262], [60, 160], [104, 132], [212, 126]], u = k * 4.999, n = Math.min(4, Math.floor(u)), f = u - n, x = k > 0 ? lerp(P[n][0], P[n + 1][0], f) : 206, y = k > 0 ? lerp(P[n][1], P[n + 1][1], f) : 236; if (k < 0.02) for (let m = 0; m < 3; m++) { const q = (now * 0.5 + m / 3) % 1; ell(lerp(188, 200, q), 233, 1.8, 1.8); fill(`rgba(${GOLD},${Math.sin(Math.PI * q)})`); } one(x, y, JOHN, 9, 1, now); const v = ramp(s, 6, 7); if (v > 0) { say(212, 126, 0.15, now, JOHN, v, 130, 16, 0.5); say(212, 126, Math.PI - 0.15, now + 0.4, JOHN, v, 130, 16, 0.5); } mob(352, 262, 44, 18, 12, now, { a: 0.3 + 0.7 * k, r: 5 }); mob(26, 280, 40, 8, 6, now, { a: 0.3 + 0.7 * k, r: 5 });
    },
    soul({ s, now }) {
      const k = ramp(s, 0.8, 3.6), h = ramp(s, 4, 7.2); sky(1); far(104, 0.5); plain(128, '#201d2c'); // 矛围上来，外面那圈光灭了，里面的一点还亮着；谷底是另一种火
      for (const [x, y, d] of [[78, 158, 0.72], [58, 200, 0.02], [82, 246, -0.7]]) { const dx = Math.cos(d), dy = Math.sin(d), r0 = lerp(26, 0, k); const a = x - dx * r0, b = y - dy * r0; seg(a - dx * 10, b - dy * 10, a + dx * 42, b + dy * 42, WOOD, 1, 2.6); at(a + dx * 46, b + dy * 46, d, () => { path([[-6, -4.4], [10, 0], [-6, 4.4]]); g.closePath(); fill('#b8c2da'); }); one(a - dx * 14, b - dy * 14, FOE, 7.6, 1, now); } one(140, 196, LAMP, 18, lerp(0.9, 0.12, k), now); if (k > 0.5) out(140, 196, 18, k); haze(140, 196, 46, 38, 0.6 + 0.6 * k, HOLY); one(140, 196, HOLY, 6.4, 1, now);
      path([[L, 292], [180, 284], [240, 250], [290, 236], [352, 240], [420, 226], [R, 220], [R, 700], [L, 700]]); g.closePath(); fill('#191320'); path([[216, 262], [240, 250], [290, 236], [352, 240], [420, 226], [R, 220]]); ink('200,110,90', 0.9, 1.5); path([[262, 292], [286, 250], [330, 252], [396, 246], [430, 292]]); g.closePath(); fill('#080509'); haze(342, 272, 120, 50, 1.2 * h, '232,80,44'); for (let n = 0; n < 4; n++) fire(296 + n * 30, 296, 14, 34 * h + 2, now + n, h);
    },
    sparrow({ s, now }) {
      day(0.55); far(108, 0.7); plain(130); box(26, 210, 134, 9, '#6a4e34', WOOD, 1, 1.4); for (const e of [36, 142]) box(e, 219, 7, 36, '#5a422c', WOOD, 1, 1); sparrow(62, 192, 1.15, 1); sparrow(104, 192, 1.15, -1); coin(140, 205, 9, 0.45, 1); one(140, 176, LAMP, 7.4, 1, now); // 摊子上：两只麻雀，一个小铜钱。树上：一只掉下来，有光托着
      const T = 330; seg(T, 262, T - 4, 120, '120,88,60', 1, 12); path([[T - 4, 170], [T - 60, 140], [T - 104, 136]]); ink('120,88,60', 1, 6); path([[T - 4, 146], [T + 40, 116], [T + 80, 110]]); ink('120,88,60', 1, 5); path([[T - 4, 126], [T - 20, 92], [T - 44, 72]]); ink('120,88,60', 1, 5); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 8], q = [[T - 84, 128], [T - 38, 74], [T + 30, 104], [T - 6, 92]][n % 4]; ell(q[0] + (a - 0.5) * 56, q[1] + (b - 0.5) * 34, 7 + c * 3, 3.6, a * 3); fill('#3c5c4c'); ink(LEAF, 0.8, 0.9); } sparrow(T + 26, 106, 0.8, -1); const f = ramp(s, 1.4, 7.4), x = 246 + Math.sin(f * 5) * 9, y = lerp(122, 236, f); haze(x, y, 66, 74, 1.1 * cl(f * 6), HOLY); for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1; ell(x + (RND[n][0] - 0.5) * 60, lerp(20, y, q), 1.8, 2.4); fill(`rgba(${HOLY},${cl(f * 6) * Math.sin(Math.PI * q)})`); } sparrow(x, y, 1, 1, f * 0.7 * (1 - ramp(f, 0.8, 1)), f > 0.02 && f < 0.97 ? 0.5 + 0.5 * Math.sin(now * 9) : 0);
    },
    hair({ s, now }) {
      room(now, { FY: 150 }); lamp(330, 128, now, 1, 1); path([[70, 176], [330, 176], [366, 268], [34, 268]]); g.closePath(); fill('#4a3c30'); ink('214,180,130', 1, 1.4); for (let n = 1; n < 11; n++) seg(lerp(70, 34, n / 11), 176 + n * 8.36, lerp(330, 366, n / 11), 176 + n * 8.36, '214,180,130', 0.22, 0.9); // 席上散着几根长头发，光一根一根照过去数
      haze(200, 214, 190, 80, 0.8, HOLY); const N = 9, k = (s / 6.4) * N; for (let n = 0; n < N; n++) { const [a, b, c] = RND[n + 30], y0 = 188 + n * 8.4, x0 = 74 + a * 60 - n * 2, w = 150 + b * 70, on = cl(k - n), hot = cl(1 - Math.abs(k - n - 0.6) / 1.1), P = []; for (let q = 0; q <= 1.001; q += 0.04) P.push([x0 + q * w, y0 + Math.sin(q * (3 + c * 3) + a * 6) * (7 + b * 5) - q * 6 * (c - 0.5)]); path(P); ink('30,18,20', 0.8, 3); path(P); ink(on > 0.5 ? '232,184,132' : '128,88,70', 1, 1.5 + hot); if (on > 0.02) { const m = Math.min(P.length - 1, Math.floor(on * (P.length - 1))), [u, v] = P[m]; haze(u, v, 30, 22, 0.5 + hot, HOLY); ell(u, v, 2 + hot * 1.6, 2 + hot * 1.6); fill(`rgba(${HOLY},1)`); } }
    },
    worth({ s, now }) {
      sky(0.7); K.dawn(0.4); far(116, 0.7); plain(142); const k = ramp(s, 1, 5.6); for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 60], e = n % 2 ? 1 : -1, x = 200 + e * (76 + a * 130), y = 186 + b * 88, q = ramp(s, a * 1.2, 1.4 + a * 1.6); sparrow(x, lerp(y - 160, y, q), 0.42 + c * 0.16 + (y - 186) * 0.002, e > 0 ? -1 : 1, 0, q < 0.98 ? 0.5 + 0.5 * Math.sin(now * 12 + n) : 0); } haze(200, 214, 60 + 110 * k, 50 + 80 * k, 0.6 + 0.6 * k, HOLY); fall(200, 212, k, now, 80); for (const [x, y, c] of [[178, 214, JOHN], [204, 230, LAMP], [226, 212, LAMP]]) { one(x, y, c, lerp(7, 11.5, k), 1, now); } if (k > 0.4) ring(202, 218, 44, GOLD, 0.8 * k, 1.5);
    },
    own({ s, now }) {
      sky(0.8); far(156, 0.6); plain(176); const a = ramp(s, 0.4, 2.6), b = ramp(s, 3.2, 6); haze(200, 20, 280, 120, 1.1 * b, HOLY); mob(66, 240, 60, 28, 12, now, { r: 5 }); mob(336, 240, 60, 28, 12, now, { r: 5, off: 30 }); one(200, 238, LAMP, 11, 1, now); for (const d of [-0.05, Math.PI + 0.05]) say(200, 238, d, now, LAMP, a, 90, 18, 0.45); haze(200, 112, 90, 60, 1); gold(200, 112, now, 13, 3); if (a > 0) for (let n = 0; n < 6; n++) { const q = (now * 0.35 + n / 6) % 1; ell(200 + Math.sin(n * 2) * 5, lerp(224, 130, q), 2.6, 2.6); fill(`rgba(${LAMP},${a * Math.sin(Math.PI * q)})`); } if (b > 0) { for (let n = 0; n < 10; n++) { const q = (now * 0.35 + n / 10) % 1, dn = n % 2; ell(200 + (dn ? 18 : -18) + Math.sin(n) * 4, dn ? lerp(128, 224, q) : lerp(98, 8, q), 2.8, 2.8); fill(`rgba(${GOLD},${b * Math.sin(Math.PI * q)})`); } haze(200, 238, 80 * b, 50 * b, b); rings(200, 238, b, GOLD, 3, 19, now); } // 在人面前说；天上也替他说
    },
    deny({ s, now }) {
      sky(1); far(156, 0.6); plain(176); const a = ramp(s, 0.2, 2.6), b = ramp(s, 2.4, 6); haze(200, 20, 280, 120, 1 - 0.7 * b, HOLY); mob(66, 240, 60, 28, 12, now, { r: 5 }); mob(336, 240, 60, 28, 12, now, { r: 5, off: 30 }); const x = lerp(200, 312, a), gx = lerp(200, 128, b), gy = lerp(112, 92, b); prints((q) => [lerp(200, 312, q), 262], a, LAMP, 1.1, 0.14); haze(gx, gy, 90, 60, 1 - 0.4 * b); gold(gx, gy, now, 13, 3); one(x, 242, LAMP, 11, lerp(1, 0.32, b), now); for (let n = 0; n < 6; n++) { const q = (now * 0.35 + n / 6) % 1; ell(200 + Math.sin(n * 2) * 5, lerp(130, 224, q), 2.6, 2.6); fill(`rgba(${GOLD},${(1 - b) * Math.sin(Math.PI * q)})`); }
    },
    sword({ s, now }) {
      sky(0.9); far(112, 0.6); const k = ramp(s, 0.6, 3), d = ramp(s, 2.8, 6), w = 26 * d; plain(150, '#2c2a3a'); path([[200 - w * 0.4, 150], [200 - w * 0.8 - 4 * d, 196], [200 - w * 0.6, 236], [200 - w * 1.4, 300], [200 + w * 1.4, 300], [200 + w * 0.7, 240], [200 + w * 0.9 + 5 * d, 200], [200 + w * 0.4, 150]]); g.closePath(); fill('#06080f'); ink('226,150,120', d, 1.4); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const [a, b] = RND[n + (e > 0 ? 20 : 50)]; one(200 + e * (20 + a * 90 + d * 38), 196 + b * 76, n % 3 === 1 ? TEAL : LAMP, 6.4, 1, now); } at(200, lerp(-110, 52, k), 0, () => { haze(0, 40, 60, 110, 0.7); shape([[-7, 0], [-5, 24, -10, 50], [-14, 72, 0, 100], [14, 72, 10, 50], [5, 24, 7, 0]]); g.closePath(); fill('#a8b4d0'); ink('250,252,255', 1, 1.6); seg(0, 4, 0, 88, '90,104,140', 0.9, 1.6); box(-5, -30, 10, 32, '#5a3c28', GOLD, 1, 1.2); for (let n = 0; n < 4; n++) seg(-5, -30 + n * 6, 5, -28 + n * 6, GOLD, 0.8, 1); box(-7, -34, 14, 5, '#8a6236', GOLD, 1, 1.2); });
    },
    split({ s, now }) {
      room(now, { FY: 178 }); lamp(200, 128, now, 0.8, 1); box(180, 134, 44, 5, '#5a422c', WOOD, 1, 1); const P = [[JOHN, LAMP, 0.4], [MARY, PEACH, 2.4], ['214,150,186', '250,232,180', 4.4]]; // 三对：父与子，母与女，婆与媳；一对一对分开
      P.forEach(([a, b, t0], n) => { const q = ramp(s, t0, t0 + 1.8), y = 204 + n * 31, d = 15 + q * 108; mat(200, y + 10, 40, 1 - q * 0.45); one(200 - d, y, a, 9.4, 1, now); one(200 + d, y, b, 8, 1, now); if (q > 0.05) { prints((u) => [200 - 15 - u * 108, y + 12], q, a, 1, 0.14); prints((u) => [200 + 15 + u * 108, y + 12], q, b, 1, 0.14); } if (q > 0.4) { say(200 - d, y, 0, now + n, FOE, q, 34, 13, 0.45); say(200 + d, y, Math.PI, now + n + 0.4, FOE, q, 34, 13, 0.45); } });
    },
    more({ s, now }) {
      day(0.35); far(106, 0.7); plain(128); house(74, 196, 1.1, now, { lit: 0.9, stair: -1 }); for (const [x, y, c, r] of [[56, 216, TEAL, 8], [82, 220, MARY, 8], [104, 214, CHILD, 5.4]]) one(x, y, c, r, 1, now); const P = curve([170, 226], [220, 250], [270, 236], [330, 190]); road(curve([90, 232], [190, 262], [270, 236], [R, 100]), 22, 14, 0.85); haze(350, 176, 90, 60, 1); gold(lerp(330, 352, ramp(s, 0, 7)), lerp(192, 180, ramp(s, 0, 7)), now, 11, 3); const a = Math.sin(Math.min(s, 3) * 2.1) * 14, k = ramp(s, 3, 6.8), [x, y] = P(k * 0.86); one(k > 0 ? x : 170 + a, (k > 0 ? y : 226) - 6, LAMP, 9.4, 1, now); if (k > 0) prints(P, k * 0.86, LAMP, 1.1, 0.09); if (k < 0.5) { word(104, 212, 160, 220, now, 1 - k * 2, PEACH, 8, 5); word(334, 186, 182, 220, now, 1 - k * 2, GOLD, 20, 9); }
    },
    beam({ s, now }) {
      sky(0.85); K.dawn(0.25); far(130, 0.6); slope([[L, 268], [-60, 262], [60, 250], [170, 222], [270, 184], [350, 160], [440, 154], [R, 170]], '#2c2a3c', STONE, 60, 190, 90); const P = (q) => [lerp(-10, 360, q), 262 - 100 * (q ** 1.35)], t = ramp(s, 0, 7) * 0.4 + 0.14, [gx, gy] = P(t + 0.38), [x, y] = P(t); prints(P, t + 0.38, GOLD, 1.1, 0.06); prints(P, t, LAMP, 1.1, 0.05); haze(gx, gy - 12, 90, 60, 1); gold(gx, gy - 12, now, 11, 3); cross(x - 30, y - 4, 0.98, 0.72); one(x + 42, y - 32, LAMP, 10, 1, now); // 木头比他长，拖着走，跟在后面
    },
    life({ s, now }) {
      sky(1); far(112, 0.6); plain(136); seg(200, 158, 200, 286, STONE, 0.3, 1); const k = ramp(s, 0.6, 4), a = ramp(s, 0.6, 3.6), b = ramp(s, 4.6, 7.6); // 左：把自己紧紧守在屋里，慢慢灭了；右：跟着走进黑里，灭了，又亮起来
      house(96, 234, 1.3, now, { lit: 0.7 * (1 - k) }); quad([[83, 234], [83, 192], [109, 192], [109, 234]], '#5a4230', '196,150,98', 1, 1.2); for (const [x, y] of [[40, 256], [154, 258]]) M.G.sack(x, y, 0.9); one(96, 256, LAMP, 9, lerp(1, 0, k), now); if (k > 0.5) out(96, 256, 9, k); const x = lerp(230, 322, a), y = lerp(262, 226, a); for (let n = 0; n < 5; n++) haze(332 + (n - 2) * 13, 212, 96, 66, 1.2 * (1 - b), '3,5,12'); gold(lerp(262, 356, a), lerp(248, 206, a), now, 9, a < 0.7 || b > 0.2 ? 2 : 0, Math.max(1 - a * 0.85, b)); prints((q) => [lerp(230, 322, q), lerp(274, 238, q)], a, LAMP, 1.1, 0.12); if (a > 0.6) out(x, y, 9, ramp(s, 3, 4) * (1 - b)); one(x, y, LAMP, lerp(9, 12, b), Math.max(1 - ramp(s, 2.2, 3.8), b), now); if (b > 0) { haze(326, 218, 120 * b, 80 * b, 1.2 * b, HOLY); rings(x, y, b, GOLD, 3, 19, now); }
    },
    receive({ s, now }) {
      sky(0.8); K.dawn(0.2); const a = ramp(s, 0.2, 2.6), b = ramp(s, 2.4, 4.6), c = ramp(s, 4.4, 6.8); haze(330, 60, 260, 170, 1.2 * c, HOLY); far(120, 0.6); plain(142); house(70, 236, 1.5, now, { lit: 1 }); one(70, 250, PEACH, 9, 1, now); one(42, 256, LAMP, 8, 1, now); road(curve([96, 252], [180, 270], [260, 226], [R, 170]), 30, 14, 0.85); const F = (q) => curve([96, 252], [180, 270], [260, 226], [420, 190])(q); // 开门接进来的是门徒；后面还有他，再后面是差他来的那一位
      { const [x, y] = F(lerp(0.6, 0.1, a)); two(x + 14, y - 8, 7.6, now, JOHN); } if (b > 0) { const [x, y] = F(lerp(0.95, 0.42, b)); haze(x, y - 10, 90 * b, 60 * b, b); fade(b, () => gold(x, y - 10, now, 12, 3)); } if (c > 0) fall(310, 200, c, now, 110); if (c > 0.3) word(300, 196, 90, 236, now, c, HOLY, 20, 14); haze(70, 240, 70 * c + 1, 50 * c + 1, c);
    },
    guests({ s, now }) {
      sky(0.85); K.dawn(0.2); far(108, 0.6); plain(136); seg(200, 158, 200, 286, STONE, 0.3, 1); const k = ramp(s, 0.2, 3.4), b = ramp(s, 3.8, 6.8); house(74, 214, 1.05, now, { lit: 0.8 }); house(326, 214, 1.05, now, { lit: 0.8, stair: 1 }); one(74, 230, PEACH, 8.4, 1, now); one(326, 230, LAMP, 8.4, 1, now); const px = lerp(-30, 118, k), qx = lerp(432, 282, k); at(px + 20, 262, 0, () => staff(0, 0, 2, -46)); one(px, 246, '255,176,104', 9.4, 1, now); say(px, 246, -1, now, '255,176,104', 0.9, 22, 13, 0.4); one(qx, 246, '196,236,206', 9.4, 1, now); M.scroll(qx - 22, 252, 22, 14, 1, 0.9, 2); loaf(82, 256, 8); jar(58, 262, 22, 1); loaf(318, 256, 8); jar(342, 262, 22, 1); for (const [x, c] of [[74, '255,176,104'], [326, '196,236,206']]) if (b > 0) { haze(x, 226, 80 * b, 60 * b, 1.1 * b, c); for (let n = 0; n < 7; n++) { const q = (now * 0.24 + n / 7) % 1; ell(x + (RND[n][0] - 0.5) * 50, lerp(90, 226, q), 2.4, 3); fill(`rgba(${c},${b * Math.sin(Math.PI * q)})`); } ring(x, 230, 14, c, b, 1.8); }
    },
    cup({ s, now }) {
      day(0.5); far(104, 0.7); plain(130); const X0 = 78; box(X0 - 40, 196, 80, 40, '#4a5170', STONE, 1, 1.5); for (let n = 0; n < 3; n++) for (let m = 0; m < 4; m++) box(X0 - 40 + m * 20 + (n % 2) * 6, 198 + n * 13, 18, 11, null, STONE, 0.45, 0.8); ell(X0, 196, 40, 9); fill('#0a1a34'); ink(STONE, 1, 1.6); jar(24, 250, 40, 1); const a = ramp(s, 0.4, 3.6), b = ramp(s, 4, 5.6), c = ramp(s, 5.4, 7.6), cx = lerp(110, 268, a), cy = lerp(206, 220, a); // 水井边舀来的一杯，端给一个小小的人
      one(cx - 27, 226, PEACH, 11, 1, now); prints((q) => [lerp(80, 230, q), 252], a, PEACH, 1.1, 0.1); at(cx, cy, b * 0.5, () => { g.scale(0.8, 0.8); shape([[-15, -22], [-14, 12, 0, 13], [14, 12, 15, -22]]); g.closePath(); fill('#8a5c44'); ink('250,206,160', 1, 1.8); ell(0, -22, 15, 4.6); fill('#5aa0e0'); ink('230,244,255', 1, 1.6); seg(-12, -4, 12, -4, '250,206,160', 0.7, 1.4); }); for (let n = 0; n < 5; n++) { const q = (now * 0.6 + n / 5) % 1; ell(cx - 10 + n * 5, cy + 16 + q * 14, 1.4, 2.4); fill(`rgba(170,214,255,${0.8 * (1 - q)})`); } if (b > 0) { g.beginPath(); g.moveTo(cx + 18, cy - 14); g.quadraticCurveTo(cx + 28, cy - 12, 304, 236); ink('130,190,244', b * (1 - ramp(s, 5.4, 6.4)), 3); } one(308, 240, LAMP, lerp(6, 8, b), lerp(0.6, 1, b), now); if (b > 0.4) rings(308, 240, b, '130,190,244', 2, 14, now); haze(cx - 38, 226, 130 * c + 1, 90 * c + 1, 1.1 * c); if (c > 0.2) rings(cx - 38, 232, c, GOLD, 3, 19, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
