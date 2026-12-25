// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 8 章故事版的画面：教会四散、撒玛利亚的腓利与行巫术的西门、拿钱来的人、荒野路上的一辆车、路边的水。
// 光的说法照第 1 章。这一章另加：行巫术的西门 品红 SIMON，埃提阿伯的太监 嫩黄绿 ETH。扫罗信主以前是暗橙 SAUL。
//
// ── moreProps(K)：第 8–14 章另外共用的零件（已经并好 actsProps）──
//   carriage(x, y, k, now, { go, dir, riders }) 两匹马拉的双轮车；camel / goat / pig(x, y, k, dir, now, 走 0–1)；rope 用 A.rope
//   synagogue(now, { read }) 罗马时代的会堂：柱子、沿墙三级石凳、当中一张放书卷的矮桌；hall(now, { day }) 罗马式人家的厅：柱子、铺石地、当中一方接雨水的浅池
//   town(x, y, k, now, lit) 小亚细亚或叙利亚的瓦顶城，外面一圈石墙；ruin 用不到；tunic(x, y, k, c) 平放在地上的里衣（长方的宽布，没有袖子）
//   trail(P, k, c) 一路留下的小光点；spread(n, y0, y1, seed) 散开的人
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { ANANIAS, BARNABAS, CORNELIUS, FOE, HOLY, KING, MARY, PAUL, PETER, PHAR, PHILIP, RND, SAUL, STEPHEN, STONE, WOMAN, WOOD, actsProps, scatter } from './acts-1.js';
import { plain } from './acts-3.js';

export { ANANIAS, BARNABAS, CORNELIUS, FOE, HOLY, KING, MARY, PAUL, PETER, PHAR, PHILIP, RND, SAUL, STEPHEN, STONE, WOMAN, WOOD, scatter };
export const SIMON = '222,120,196', ETH = '206,232,120', DIM = '150,160,190';

export function moreProps(K) {
  const A = plain(K, actsProps(K)), { g, at, ell, fill, ink, light, path, ring, seg } = K, { box, fade, haze, quad, shape, wall, W, lamp, paving, day, far } = A;
  const S4 = (pts, c, line, w = 1.3) => { shape(pts); g.closePath(); if (c) fill(c); if (line) ink(line, 1, w); };
  const camel = (x, y, k, dir, now, walk = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '236,206,156'; for (const [lx, ph] of [[-20, 0], [-14, 2.4], [14, 3.4], [20, 0.9]]) { const w = Math.sin(now * 4 + ph) * 5 * walk; path([[lx, -30], [lx + w * 0.4, -15], [lx + w, 0]]); ink(E, 1, 4); path([[lx, -30], [lx + w * 0.4, -15], [lx + w, -1]]); ink('106,82,56', 1, 2); } S4([[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [20, -44, 25, -36], [32, -32, 36, -46], [38, -60, 44, -68], [50, -72, 60, -65], [62, -60, 56, -59], [48, -59, 46, -52], [45, -28, 28, -25], [0, -22, -20, -27], [-32, -30, -28, -40]], '#6a5238', E, 1.4); seg(-28, -38, -33, -22, E, 1, 1.4); ell(51, -65, 1.2, 1.2); fill('#0a1022'); });
  const goat = (x, y, k, dir, now, walk = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#5c5266', q = '226,206,196'; for (const [e, ph] of [[-13, 0], [-8, 2], [8, 1], [13, 3]]) seg(e, -13, e + Math.sin(now * 6 + ph + x) * 3 * walk, 0, q, 1, 2.6); S4([[-17, -27], [0, -31, 14, -28], [20, -20, 14, -13], [0, -9, -14, -13], [-20, -20, -17, -27]], c, q); shape([[-17, -27], [-22, -31, -21, -35]]); ink(q, 1, 1.8); S4([[10, -26], [13, -37, 19, -40], [27, -39, 32, -31], [29, -28, 23, -29], [20, -22, 16, -17]], c, q); shape([[19, -40], [15, -50, 8, -48]]); ink(GOLD, 1, 2); shape([[17, -37], [10, -37, 9, -33]]); ink(q, 1, 1.8); ell(25, -35, 1.1, 1.1); fill('#1a2442'); });
  const pig = (x, y, k, dir) => at(x, y, 0, () => { g.scale(k * dir, k); const P = '232,176,176'; for (const lx of [-20, -13, 11, 18]) { seg(lx, -12, lx, 0, P, 1, 4.4); seg(lx, -12, lx, -1.5, '92,66,84', 1, 2.2); } g.beginPath(); for (let q = 0; q < 9; q += 0.4) g.lineTo(-31 - q * 1.1, -24 + Math.sin(q * 1.5) * 3); ink(P, 1, 1.4); S4([[-30, -22], [-30, -38, -8, -38], [12, -39, 22, -32], [30, -22, 22, -13], [6, -7, -18, -10], [-30, -12, -30, -22]], '#5e4558', P, 1.5); at(19, -25, 0.12, () => { S4([[-6, -9], [8, -12, 15, -4], [23, -3], [24, 5], [15, 6], [8, 12, -5, 9]], '#6d5064', P, 1.4); ell(23.4, 1, 2.2, 4.2); fill('#8a6476'); ink(P, 1, 1); S4([[0, -8], [6, -18, 10, -5]], '#5e4558', P, 1.1); ell(12, -2, 1.1, 1.1); fill('#140c18'); }); });
  /** 旅行车：两个轮子、弯边的车厢，敞着顶，两匹马拉。riders [[左右, 颜色, 半径]…] 坐在车里 */
  const carriage = (x, y, k, now, { go = 1, dir = -1, riders = [] } = {}) => at(x, y, 0, () => { g.scale(k * dir, k); const t = now * 6 * go; for (const [dx, dy] of [[78, -5], [90, 0]]) K.horse(dx, dy, 0.86, go ? t + dx : 0.6, 1, ['#4a3630', '236,206,170', '46,38,58']); seg(28, -20, 74, -28, WOOD, 1, 3); for (const [u, c, r] of riders) { haze(u, -61, 30, 24, 0.6, c); light(u, -61, r ?? 6, c, 1); } shape([[-34, -46], [-40, -30, -26, -17], [16, -17], [30, -20, 31, -36], [32, -52, 24, -54], [20, -44, 6, -40], [-14, -38, -34, -46]]); g.closePath(); fill('#6a2f4a'); ink('250,214,150', 1, 1.8); shape([[-29, -39], [-10, -32, 6, -34], [18, -36, 24, -43]]); ink('250,214,150', 0.8, 1.2); for (let n = 0; n < 5; n++) { ell(-22 + n * 10, -25, 2.4, 2.4); ink('250,214,150', 0.9, 1); } seg(-30, -16, 34, -18, WOOD, 1, 3); K.spokes(-4, -17, 17, t * 0.4, '240,196,140'); });
  /** 会堂里面：沿墙石凳，两排柱子，当中一张矮桌 */
  const synagogue = (now, { read = 1 } = {}) => { g.fillStyle = '#19213e'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 316, '#222c4e', 20); for (let n = 0; n < 3; n++) box(L, 126 + n * 11, 1240, 12, ['#3a4564', '#33405f', '#2c3757'][n], STONE, 0.9, 1); for (const x of [-260, -140, -20, 72, 328, 420, 540, 660]) { box(x - 9, -200, 18, 364, '#434e70', STONE, 1, 1.3); for (const e of [-4, 1]) seg(x + e, 34, x + e, 150, STONE, 0.3, 0.8); box(x - 14, 156, 28, 10, '#59607c', STONE, 1, 1.1); box(x - 15, 18, 30, 10, '#59607c', STONE, 1, 1.1); } g.fillStyle = '#252d4e'; g.fillRect(L * 2, 164, 2500, 500); seg(L, 164, R, 164, STONE, 0.8, 1.2); for (let n = 1; n < 6; n++) seg(L, 164 + n * (7 + n * 2), R, 164 + n * (7 + n * 2), STONE, 0.15, 0.8); for (const x of [124]) { box(x - 16, 76, 32, 5, '#5a4430', WOOD, 1, 1); lamp(x, 70, now, 1, 0.9); } if (read) { box(158, 146, 84, 7, '#6a4c32', WOOD, 1, 1.3); for (const e of [166, 228]) box(e, 153, 6, 26, '#5a4430', WOOD, 1, 1.1); A.scroll(200, 128, 74, 32, 1, 1, 3); } };
  /** 罗马式人家的厅：四根柱子围着一方浅池，屋顶当中开着，看得见天 */
  const hall = (now, { day: d = 0.3, water = 1 } = {}) => { day(d); g.fillStyle = '#2b2440'; g.fillRect(L * 2, 46, 2500, 122); box(L * 2, 58, 2500, 76, '#4c2c3a'); for (const e of [-230, -115, 0, 112, 288, 395, 510, 630]) { seg(e, 58, e, 134, '236,196,130', 0.5, 1.6); } for (const e of [62, 128]) seg(L * 2, e, R * 2, e, '236,196,130', 0.45, 1); for (const e of [148, 340]) { box(e, 70, 40, 98, '#0c1024', '255,232,206', 1, 1.4); box(e - 4, 64, 48, 6, '#7a6a70', '255,232,206', 1, 1); } box(L * 2, 134, 2500, 34, '#3a2e44', '222,170,140', 0.6, 1); box(L * 2, 34, 2500, 14, '#5e382c', '240,196,140', 1, 1.3); for (let n = -30; n < 60; n++) { ell(n * 14, 48, 5, 4); fill('#7a4a38'); ink('240,196,140', 0.8, 0.8); } paving(168, '#2a2f4c'); if (water) { quad([[140, 186], [260, 186], [284, 214], [116, 214]], '#24457a', STONE, 1, 1.8); for (let n = 0; n < 3; n++) { const q = Math.sin(now + n) * 6; seg(150 + n * 24 + q, 194 + n * 6, 184 + n * 22 + q, 194 + n * 6, LAMP, 0.4, 1); } } for (const x of [-290, -170, -50, 60, 340, 450, 570, 690]) { box(x - 9, 46, 18, 132, '#6a5a62', '255,232,206', 1, 1.3); for (const e of [-4, 1]) seg(x + e, 60, x + e, 166, '255,232,206', 0.35, 0.9); box(x - 13, 172, 26, 9, '#7a6a70', '255,232,206', 1, 1.1); box(x - 13, 46, 26, 9, '#7a6a70', '255,232,206', 1, 1.1); } };
  /** 瓦顶的城：石墙围着，当中一座有柱子的庙可有可无 */
  const HOUSES = [[-116, -14, 34, 20], [-78, -18, 36, 22], [-40, -14, 34, 20], [40, -16, 36, 22], [80, -18, 34, 20], [118, -14, 34, 20], [-96, -40, 32, 19], [-58, -44, 34, 20], [-18, -46, 34, 20], [22, -44, 32, 20], [62, -42, 34, 20], [98, -38, 30, 18], [-36, -68, 30, 18], [4, -70, 32, 19], [44, -66, 30, 18]];
  const town = (x, y, k, now, lit = 1, { shrine = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); shape([[-190, 4], [-150, -20, -110, -56], [-40, -104, 10, -100], [80, -92, 124, -48], [150, -18, 190, 4]]); g.closePath(); fill('#18233f'); ink(PALE, 0.55, 1 / Math.max(0.5, k)); if (shrine) W.temple(4, -84, 54, 36, 1); for (let n = HOUSES.length - 1; n >= 0; n--) { const [a, b, w, h] = HOUSES[n]; W.tileHouse(a, b, w, h, lit * (0.6 + 0.4 * RND[n][0])); } wall(-146, -20, 292, 22, '#2f3a5a', 8); for (const e of [-146, -74, 74, 146]) { wall(e - 9, -32, 18, 34, '#38456a', 8); box(e - 11, -36, 22, 5, '#59607c', STONE, 1, 1); } box(-12, -24, 24, 26, '#0a1022', STONE, 1, 1.4); box(-10, -21, 20, 23, `rgba(255,214,140,${0.25 + 0.7 * lit})`); box(-16, -29, 32, 6, '#59607c', STONE, 1, 1); });
  /** 平放在地上的里衣或外衣：一块宽大的长方布，上边留一道领口的缝，两道竖色带，下边有穗子；没有袖子 */
  const tunic = (x, y, k, c = 0, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k * 0.9, k * 0.78); const [f, e, s] = [['#d8cfb8', '255,246,226', '#a8506a'], ['#6a86a8', '206,226,250', '#e2c27a'], ['#b8845a', '255,220,180', '#5a3a4a'], ['#7a9a72', '214,240,200', '#e8d8b0'], ['#9a6a8a', '244,208,232', '#e8d8b0']][c % 5]; quad([[-27, -34], [27, -34], [31, 38], [-31, 38]], f, e, 1, 1.4); for (const q of [-14, 10]) quad([[q, -34], [q + 4, -34], [q + 4 + q * 0.1, 38], [q + q * 0.1, 38]], s); shape([[-9, -34], [0, -24, 9, -34]]); g.closePath(); fill('#2a2230'); ink(e, 1, 1); for (const q of [-22, -3, 19]) seg(q * 0.9, -20, q, 36, '40,30,44', 0.3, 1.2); for (let m = -7; m <= 7; m++) seg(m * 4.2, 38, m * 4.3, 43, e, 0.9, 1); }));
  const trail = (P, k, c, r = 1.7, gap = 0.03, a = 0.85) => { for (let q = 0; q < k; q += gap) { const [x, y] = P(q); ell(x, y, r, r * 0.85); fill(`rgba(${c},${a * (0.4 + 0.6 * (q / Math.max(0.05, k)))})`); } };
  /** 一群人朝 (x, y) 靠拢：k 从散到聚 */
  const gather = (pts, k, x, y, m = 0.8) => pts.map(([u, v, t]) => [x + (u - x) * lerp(1.7, m, k), y + (v - y) * lerp(1.25, 1, k), t]);
  const sun2 = (x, y, r = 11) => { haze(x, y, 80, 70, 0.8); ell(x, y, r, r); fill('#ffe09a'); ink('255,244,214', 1, 1); };
  /** 荒地：黄褐的矮丘、石头、几丛干草 */
  const desert = (now, d = 0.55) => { day(d); far(150, 0.7); g.fillStyle = '#2c2a40'; g.fillRect(L * 2, 160, 2500, 500); for (const [x, y, w, h, c] of [[-260, 178, 150, 30, '#38334a'], [40, 176, 170, 26, '#3a3448'], [330, 178, 150, 34, '#37324a'], [600, 178, 170, 30, '#3a3448']]) { shape([[x - w, y], [x - w * 0.4, y - h, x, y - h], [x + w * 0.5, y - h * 0.9, x + w, y]]); g.closePath(); fill(c); ink('226,196,150', 0.55, 1); } seg(L, 177, R, 177, '226,196,150', 0.35, 1); A.stones(192, 80, 31, 26, 0.6); A.tufts(196, 76, now, 34, '196,176,120'); };
  const hut = (x, y, k, now, lit = 0.4, o = {}) => A.house(x, y, k, now, { lit, ...o });
  /** 街：一排平顶石屋，前面铺石 */
  const street = (now, d = 0.4, lit = 0.4) => { if (d > 0.01) day(d); else K.sky(1); far(140, 0.8); [[-330, 1.1, 0], [-200, 1, 1], [-76, 1.1, -1], [54, 1, 1], [178, 1.12, 0], [306, 1, -1], [432, 1.1, 1], [560, 1, 0], [690, 1.1, 1]].forEach(([x, k, st], n) => A.house(x, 184, k, now, { stair: st, lit: typeof lit === 'function' ? lit(n) : lit, up: n % 3 === 2 })); paving(186, '#232b49'); };
  /** 巷子：一排瓦顶屋；arcade：一条有顶的柱廊，前面铺石 */
  const lane = (now, d = 0.4, lit = 0.6) => { if (d > 0.01) day(d); else K.sky(1); far(130, 0.8); for (let n = -5; n < 10; n++) W.tileHouse(n * 84 - 6, 182 + (n % 2) * 3, 70, 46 + ((n * 5 + 25) % 4) * 6, lit); paving(186, '#232b49'); };
  const arcade = (now, d = 0.3) => { day(d); far(120, 0.7); A.colonnade(L, R, 182, 96, 52, 1); box(L * 2, 72, 2500, 10, '#5e382c', '240,196,140', 1, 1.2); paving(182, '#242c4a'); };
  return { ...A, arcade, lane, S4, camel, carriage, desert, gather, goat, hall, hut, pig, street, sun2, synagogue, town, trail, tunic };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('司提反死了', 'dead', 6.5),
  b('遭到大迫害', 'flee', 7),
  b('把司提反埋葬了', 'bury', 6.5),
  b('挨家挨户进去', 'drag', 7),
  b('走到哪里，就把', 'spread', 7),
  b('他下到犹太北边的撒玛利亚', 'down', 7),
  b('一心留意他说的话', 'heed', 6),
  b('许多人身上附着的污灵', 'heal', 7),
  b('城里原先有一个人', 'magic', 7),
  b('男男女女都受了洗', 'turn', 7),
  b('连西门自己也信了', 'simon', 6.5),
  b('就派彼得和约翰到那里去', 'sent', 7),
  b('两人下去以后', 'ask', 6),
  b('使徒把手按在他们身上', 'ask2', 7),
  b('便拿钱来给他们', 'money', 6.5),
  b('你的银子和你一同灭亡', 'perish', 6.5),
  b('泡在苦胆汁里', 'gall', 6.5),
  b('请你们替我祈求主', 'plead', 6),
  b('撒玛利亚人的许多村庄', 'villages', 7),
  b('从耶路撒冷下迦萨去的路', 'south', 6.5),
  b('从埃提阿伯来的人', 'nile', 7.5),
  b('坐在车上念先知以赛亚的书', 'read', 6.5),
  b('你上前去', 'run', 6.5),
  b('你明白吗', 'beside', 6),
  b('他请腓利上车', 'climb', 6),
  b('像一只羊被牵去宰杀', 'sheep', 6.5),
  b('得不到公平的审判', 'unjust', 6.5),
  b('先知这话是说谁', 'who', 6.5),
  b('从这段经文讲起', 'tell', 7.5),
  b('到了一处有水的地方', 'water', 6.5),
  b('两个人一同下到水里', 'dip', 7),
  b('把腓利提走了', 'taken', 7),
  b('在亚锁都看见腓利', 'coast', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const FOLK = scatter(26, -10, 410, 208, 262, 811, 24), WIDE = scatter(60, L, R, 206, 268, 433, 24);

const sets = (K) => {
  const A = moreProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky } = K;
  const { W, angel, box, breath, carriage, cityGate, coin, cross, crowd, curve, day, desert, fade, far, fold, gather, ground, haze, hollow, house, jail, jerusalem, john, lamp, olive, one, outside, paving, arcade, lane, peter, pile, prints, purse, quad, reeds, road, rope, say, scroll, shape, stone, street, sun2, town, trail, village, walkers, wet } = A;
  const PH = (x, y, now, r = 7, a = 1) => one(x, y, PHILIP, r, a, now);
  const SI = (x, y, now, r = 7, a = 1) => one(x, y, SIMON, r, a, now);
  const EU = (x, y, now, r = 7, a = 1) => one(x, y, ETH, r, a, now);
  /** 撒玛利亚：山上的城，城里的广场近看 */
  const square = (now, d = 0.45) => { day(d); far(140, 0.8); town(200, 176, 1.05, now, 0.5, { shrine: 1 }); paving(178, '#232b49'); };
  const RD = (t) => [lerp(R, L, t), 246 + Math.sin(t * 9) * 5];
  const track = (now, d) => { desert(now, d); road(RD, 26, 26); };
  return {
    dead({ s, now }) {
      // 城外：石头散着，那点薄荷绿的光已经灭了；扫罗站在一堆外衣旁边
      const k = ramp(s, 0.2, 2.8); outside(now, { day: 0.35 * (1 - k * 0.6) }); [[182, 246, 1], [262, 250, 1.2], [286, 232, 0.9], [170, 226, 0.8], [246, 262, 0.9], [204, 258, 1.1], [300, 254, 0.7]].forEach(([x, y, q], n) => stone(x, y, q, n + 3)); A.snuff(226, 220, STEPHEN, 8, k, now); const q = ramp(s, 2.4, 5); one(lerp(394, 366, q), 226, SAUL, 7.4, 1, now); haze(lerp(394, 366, q), 226, 50, 36, 0.6 * q, SAUL); A.tunic(306, 262, 0.62, 0); A.tunic(346, 266, 0.62, 1); A.tunic(326, 252, 0.6, 2);
    },
    flee({ s, now }) {
      // 从城里往四面散；十一个使徒留在城里
      const k = ramp(s, 0.2, 6.6); sky(1); far(140, 0.8); ground(146, '#1a2442'); jerusalem(200, 190, 0.62, now, { lit: 0.6 }); for (const [x, y, c] of [[20, 168, 0.3], [372, 164, 0.32]]) village(x, y, c, 0.4, now); const Q = [[-60, 176], [-30, 214], [30, 262], [104, 286], [300, 284], [372, 262], [436, 214], [470, 178], [-120, 250], [520, 250]]; Q.forEach(([x, y]) => road((t) => [lerp(200, x, t), lerp(194, y, t)], 5, 11, 0.7)); Q.forEach(([x, y], n) => { for (let m = 0; m < 3; m++) { const t = cl(k * (1.05 - m * 0.13) - (n % 3) * 0.04); if (t > 0.03) one(lerp(200, x, t) + (m - 1) * 4, lerp(194, y, t) - 4, m === 1 ? WOMAN : LAMP, lerp(3, 5, t), 1, now); } }); haze(200, 150, 90, 36, 0.8 * k, FOE); for (let n = 0; n < 11; n++) light(168 + n * 6.4, 176 + (n % 2) * 5, n ? 2.8 : 3.6, n ? LAMP : PETER, 1);
    },
    bury({ s, now }) {
      const k = ramp(s, 0.6, 4.4); sky(1); moon(330, 48, 0.8); far(150, 0.7); ground(196, '#1a2340'); shape([[36, 214], [40, 130, 120, 104], [200, 82, 270, 120], [312, 146, 316, 214]]); g.closePath(); fill('#2b3350'); ink(STONE, 1, 1.6); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 9]; seg(60 + a * 220, 134 + c * 60, 68 + a * 220, 132 + c * 60, STONE, 0.3, 0.9); } box(138, 144, 66, 70, '#3d4766', STONE, 1, 1.4); box(148, 154, 46, 60, '#060912', STONE, 1, 1.4); const X = lerp(256, 171, k); ell(X, 186, 33, 33); fill('#59607c'); ink(STONE, 1, 1.8); at(X, 186, (X - 171) / 33, () => { for (let n = 0; n < 7; n++) { const [a, c] = RND[n + 40]; seg(-18 + a * 34, -18 + c * 34, -12 + a * 34, -20 + c * 34, STONE, 0.6, 1.1); } }); seg(120, 219, 310, 219, STONE, 0.6, 1.4); [[70, 240], [100, 252], [134, 240], [226, 246], [262, 256], [296, 240], [180, 256]].forEach(([x, y], n) => { one(x, y, LAMP, 5.6, 1, now); for (let m = 0; m < 3; m++) { const q = (now * 0.24 + m / 3 + n * 0.17) % 1; ell(x + 5, y + 3 + q * 18, 1.3, 2); fill(`rgba(150,196,255,${0.9 * Math.sin(Math.PI * q)})`); } });
    },
    drag({ s, now }) {
      // 一家一家：扫罗走过哪扇门，哪家的灯就灭，里面的光被带走
      const k = cl(s / 6.6), X = lerp(-40, 300, k); street(now, 0, (n) => 1 - ramp(X, [-330, -200, -76, 54, 178, 306, 432, 560, 690][n] - 30, [-330, -200, -76, 54, 178, 306, 432, 560, 690][n] + 6)); [54, 178, 306].forEach((d, n) => { const q = ramp(X, d - 24, d + 10); if (q > 0) for (const e of [-1, 1]) { const u = lerp(d, X - 38 - n * 6 - e * 9 + (n - 1) * -12, ramp(q, 0.4, 1)), v = lerp(178, 228 + n * 12 + e * 4, q); one(u, v, e > 0 ? WOMAN : LAMP, 5, lerp(1, 0.75, q), now); } }); const v = 214; one(X, v, SAUL, 8, 1, now); haze(X, v, 60, 40, 0.8, SAUL); [[-20, 246], [14, 240], [28, 254], [-66, 214], [-74, 252]].forEach(([e, y]) => { one(X + e, y, FOE, 5, 1, now); A.spear(X + e + 7, y + 10, 40, 0.06); });
    },
    spread({ s, now }) {
      const k = ramp(s, 0.2, 6.4); sky(1); hills(120, L, R, 0.8); g.fillStyle = '#17213e'; g.fillRect(L, 119, R - L, 500); const V = [[52, 170, 0.36], [330, 164, 0.38], [196, 152, 0.3], [92, 236, 0.44], [320, 242, 0.46], [-110, 200, 0.44], [500, 200, 0.44], [-220, 250, 0.4], [620, 250, 0.4]]; V.forEach(([x, y, q], n) => { const t = ramp(k, 0.1 + n * 0.08, 0.45 + n * 0.08), P = (u) => [lerp(200, x, u), lerp(204, y, u) + Math.sin(u * Math.PI) * 10 * (n % 2 ? 1 : -1)]; trail(P, t, GOLD, 1.7, 0.05); haze(x, y - 14, 74 * t, 46 * t, 0.9 * t); village(x, y, q, 0.06 + 0.94 * ramp(t, 0.7, 1), now, n); if (t > 0.02) one(...P(t * 0.96), LAMP, 4.6, 1, now); });
    },
    down({ s, now }) {
      const t = 0.08 + 0.92 * ramp(s, 0, 6.4), P = curve([-20, 262], [120, 280], [150, 200], [236, 190]); day(0.5); far(146, 0.9); ground(152, '#1c2745'); town(262, 188, 0.96, now, 0.5 + 0.5 * ramp(s, 4, 6), { shrine: 1 }); road(P, 24, 9); for (const [x, y, k] of [[40, 212, 0.8], [330, 236, 1], [370, 222, 0.8], [90, 198, 0.6], [470, 232, 1.1], [-90, 220, 1]]) olive(x, y, k, now); prints(P, t, PHILIP, 1.3, 0.045); const [x, y] = P(t); PH(x, y - 8, now, lerp(8, 5.6, t)); [[212, 206], [230, 212], [256, 214], [282, 212], [304, 208]].forEach(([u, v]) => one(u, v, LAMP, 3.8, 1, now));
    },
    heed({ s, now }) {
      const k = ramp(s, 0.4, 4); square(now, 0.5); PH(200, 200, now, 8.6); for (const d of [0.2, 1.1, 2, 2.9]) say(200, 200, d, now + d, PHILIP, 1, 88, 14, 0.4); crowd(gather(FOLK.filter(([x, y]) => Math.hypot(x - 200, (y - 200) * 1.5) > 36), k, 200, 220, 0.62), now, { r: 5 }); crowd(WIDE.filter(([x]) => x < -20 || x > 420), now);
    },
    heal({ s, now }) {
      lane(now, 0.3 + 0.35 * ramp(s, 3, 6), 0.3 + 0.6 * ramp(s, 2.6, 5)); PH(200, 196, now, 8); [[76, 226], [132, 246], [274, 246]].forEach(([x, y], n) => { const k = ramp(s, 0.4 + n * 0.5, 3 + n * 0.5), u = x + (n < 2 ? -1 : 1) * 70 * k, v = y - 130 * k; haze(x, y, 44 * k, 30 * k, k); one(x, y, k > 0.4 ? '255,236,190' : '150,140,170', 6.4, 1, now); fade(1 - ramp(k, 0.75, 1), () => A.shade(u + 14 * (1 - k), v - 6, 0.7, now, 1)); }); A.pallet(326, 262, 0.52); const w = ramp(s, 2.6, 5); one(lerp(326, 346, w), lerp(244, 214, w), w > 0.4 ? '255,236,190' : '150,140,170', 6.4, 1, now); seg(30, 266, 84, 258, '200,160,110', ramp(s, 1.5, 3), 3.4); [[24, 236], [168, 262], [226, 258], [380, 240], [40, 214], [360, 262]].forEach(([x, y], n) => one(x, y - Math.abs(Math.sin(now * 3 + n)) * 7 * w, LAMP, 5, 1, now)); if (w > 0) for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1; ell(20 + RND[n][0] * 360, 240 - q * 90, 1.6, 1.6); fill(`rgba(255,232,176,${0.8 * w * Math.sin(Math.PI * q)})`); }
    },
    magic({ s, now }) {
      // 西门的一套：铜盆里升起彩色的烟，他看上去越来越大
      const k = ramp(s, 0.4, 5.4); sky(1); far(140, 0.8); town(200, 176, 1.05, now, 0.4, { shrine: 1 }); paving(178, '#1d2440'); haze(200, 120, 190 * k, 120 * k, 1.1 * k, SIMON); for (const [x, c] of [[136, '120,220,190'], [264, '240,176,90']]) { for (let n = 0; n < 14; n++) { const q = (now * 0.11 + n / 14) % 1; haze(x + Math.sin(q * 7 + n) * 16 * (0.3 + q), 206 - q * 150, 14 + q * 26, 12 + q * 20, 0.95 * k * Math.sin(Math.PI * q), c); } S(x); } SI(200, 200, now, lerp(6, 15, k)); crowd(gather(FOLK.filter(([x, y]) => y > 222 || Math.abs(x - 200) > 96), k, 200, 226, 0.92).map((q) => q), now, { r: 4.6 });
      function S(x) { shape([[x - 18, 206], [x - 15, 220, x - 5, 221], [x + 5, 221], [x + 15, 220, x + 18, 206]]); g.closePath(); fill('#7a5230'); ink('240,196,140', 1, 1.3); ell(x, 206, 18, 5); fill('#2a1a18'); ink('240,196,140', 1, 1.3); for (const e of [-9, 9]) seg(x + e, 220, x + e * 1.4, 234, '240,196,140', 1, 2); }
    },
    turn({ s, now }) {
      // 人从西门那边走开，到腓利这边下水
      const k = ramp(s, 0.2, 5); day(0.5); far(140, 0.8); town(70, 160, 0.62, now, 0.6, { shrine: 1 }); ground(162, '#1c2744'); g.save(); shape([[196, 300], [186, 220, 250, 200], [330, 184, R, 190], [R, 300]]); g.closePath(); g.clip(); A.pool(186, now, '#24457a'); g.restore(); shape([[196, 300], [186, 220, 250, 200], [330, 184, R, 190]]); ink(STONE, 0.7, 1.4); reeds(236, 204, 0.8, now); reeds(396, 188, 0.9, now); reeds(500, 192, 1, now); SI(48, 226, now, lerp(9, 6, k)); haze(48, 214, 70 * (1 - k), 50 * (1 - k), 0.9 * (1 - k), SIMON); PH(300, 216, now, 8); wet(300, 222, now, 1, PHILIP); for (let n = 0; n < 12; n++) { const q = ramp(k, n * 0.05, 0.42 + n * 0.05), a = RND[n + 60], x = lerp(76 + a[0] * 60, 214 + (n % 6) * 30 + a[2] * 10, q), y = lerp(214 + a[1] * 48, 228 + Math.floor(n / 6) * 26 + a[1] * 6, q); one(x, y, q > 0.85 ? (n % 2 ? '255,232,236' : '232,242,255') : n % 2 ? WOMAN : LAMP, 5.4, 1, now); if (q > 0.8) wet(x, y + 5, now + n, 0.9, LAMP); }
    },
    simon({ s, now }) {
      const k = ramp(s, 0.2, 5.6); lane(now, 0.5); quad([[L * 2, 236], [90, 236], [126, 300], [L * 2, 300]], '#24457a', STONE, 1, 1.6); for (let n = 0; n < 4; n++) seg(-200 + n * 70, 248 + n * 9, -140 + n * 70, 248 + n * 9, LAMP, 0.35, 1); const P = (t) => [lerp(40, 330, t), 236 - Math.sin(t * Math.PI) * 14]; prints(P, 0.3 + 0.68 * k, PHILIP, 1.3, 0.05, 0.2); const [x, y] = P(0.36 + 0.64 * k), [u, v] = P(0.02 + 0.8 * k); PH(x, y - 9, now, 7.6); SI(u, v - 8, now, 7); if (k < 0.3) wet(u, v, now, 1, LAMP); [[96, 218], [158, 208], [236, 206], [290, 262], [220, 262], [366, 250], [160, 262]].forEach(([a, c], n) => { const q = ramp(k, (a - 60) / 330, (a + 10) / 330); haze(a, c, 40 * q, 26 * q, q); one(a, c, q > 0.5 ? '255,236,190' : '150,160,190', 5.6, 1, now); });
    },
    sent({ s, now }) {
      const t = ramp(s, 0, 6.6); day(0.45); far(140, 0.9); ground(146, '#1b2643'); jerusalem(78, 254, 0.52, now, { lit: 0.7 }); town(328, 160, 0.52, now, 1, { shrine: 1 }); haze(328, 140, 110, 60, 0.9); const P = curve([90, 250], [220, 268], [180, 180], [322, 164]); road(P, 18, 6); for (const [x, y, k] of [[206, 190, 0.6], [286, 236, 0.9], [350, 226, 0.8], [30, 178, 0.6], [470, 220, 1]]) olive(x, y, k, now); prints(P, t * 0.94, GOLD, 1, 0.045); walkers(P, t, [[0.03, -8, PETER, lerp(7, 4.6, t)], [0.12, -8, LAMP, lerp(6, 4, t)]], now);
    },
    ask({ s, now }) {
      // 祷告往上；那地方的人还是平平的，没有风
      square(now, 0.25); const k = ramp(s, 0.2, 4.4); haze(200, 204, 100 * k, 60 * k, 0.8 * k); prints((t) => [lerp(200, 176, t), lerp(184, 224, t)], k, PETER, 1, 0.12); peter(lerp(198, 172, k), lerp(180, 222, k), now, lerp(4, 8, k)); john(lerp(204, 228, k), lerp(182, 222, k), now, lerp(3.4, 6.8, k)); crowd(gather(FOLK.filter(([x]) => Math.abs(x - 200) > 58), k, 200, 232, 0.9), now, { r: 4.6, a: 0.5 }); if (s > 2.6) for (const [x, y] of [[172, 212], [228, 212]]) for (let m = 0; m < 9; m++) { const q = (now * 0.14 + m / 9) % 1; if (q < k * 1.1) { ell(x + Math.sin(q * 6 + x) * 5, y - q * 190, 1.8, 1.8); fill(`rgba(255,236,190,${0.95 * ramp(s, 2.6, 4) * Math.sin(Math.PI * q)})`); } }
    },
    ask2({ s, now }) {
      square(now, 0.25); const k = ramp(s, 0.4, 5.6); breath(now, ramp(s, 0.4, 3.4), 200, 214, { w: 230, n: 22 }); const X = lerp(70, 330, k); FOLK.filter(([, y]) => y > 212).forEach(([x, y], n) => { const q = ramp(X, x - 24, x + 10); haze(x, y, 34 * q, 24 * q, q, HOLY); one(x, y, q > 0.5 ? '255,236,190' : LAMP, lerp(4.4, 5.8, q), lerp(0.62, 1, q), now); }); peter(X, 204, now, 7.4); john(400 - X, 206, now, 6.4);
    },
    money({ s, now }) {
      const k = ramp(s, 0.4, 3.6); arcade(now, 0.3); haze(252, 214, 90, 60, 0.7); peter(286, 206, now, 8.4); john(326, 216, now, 6.6); SI(lerp(70, 124, k), 214, now, 7.6); purse(154, 256, 1.3, 1 - 0.5 * k); for (let n = 0; n < 15; n++) { const q = ramp(s, 1 + n * 0.14, 1.9 + n * 0.14), [a, c] = RND[n + 70]; if (q > 0) { const x = lerp(158, 196 + a * 62, q), y = lerp(232, 246 + c * 20, q) - Math.sin(Math.PI * q) * 28; ell(x, y + 1.6, 7, 3.4); fill('#5d6a8c'); ell(x, y, 7, 3.4); fill('#aebadb'); ink('244,248,255', 1, 1.1); } } [[24, 236], [48, 256], [366, 244], [386, 222]].forEach(([x, y]) => one(x, y, '255,236,190', 5, 1, now)); if (k > 0.5) say(124, 214, 0, now, SIMON, k, 110, 14, 0.3);
    },
    perish({ s, now }) {
      // 银子一枚枚发黑，碎成一地灰
      const k = ramp(s, 0.6, 5); sky(1); far(140, 0.6); ground(178, '#161e38'); peter(306, 200, now, 9); john(346, 214, now, 6.4); say(306, 200, Math.PI - 0.2, now, PETER, 1, 110, 16, 0.4); one(70, 214, SIMON, 7, lerp(1, 0.6, k), now); for (let n = 0; n < 18; n++) { const q = ramp(k, n * 0.03, 0.3 + n * 0.03), z = ramp(k, 0.4 + n * 0.02, 0.62 + n * 0.02), [a, c] = RND[n + 70], x = 148 + a * 96, y = 232 + c * 28; if (z < 0.98) { ell(x, y, 8, 4); fill(q > 0.5 ? `rgba(48,46,56,${1 - z})` : '#aebadb'); ink(q > 0.5 ? '120,112,120' : '244,248,255', 1 - z, 1.1); } for (let m = 0; m < 7; m++) { const [u, v] = RND[n * 7 + m]; if (z > 0) { ell(x + (u - 0.5) * 26 + z * 8, y + (v - 0.5) * 9 + 2, 1.5, 1.1); fill(`rgba(132,124,132,${0.75 * z})`); } } }
    },
    gall({ s, now }) {
      // 一碗苦汁、乱成一团的绳子，都在西门这边；另一边天上有光，留着一条回头的路
      const k = ramp(s, 1.4, 5.4); sky(1); far(140, 0.6); ground(180, '#161e38'); haze(330, 40, 180 * k, 140 * k, k); one(124, 212, SIMON, 7.4, 1, now); at(46, 254, 0, () => { g.scale(1.5, 1.5); shape([[-18, -14], [-15, 0, -5, 0], [5, 0], [15, 0, 18, -14]]); g.closePath(); fill('#5a4634'); ink('226,176,120', 1, 1.3); ell(0, -14, 18, 5); fill('#2c3a16'); ink('150,176,70', 1, 1.6); for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1; ell(-9 + n * 6, -16 - q * 12, 1.4, 1.4); fill(`rgba(170,206,90,${1 - q})`); } }); const pts = []; for (let n = 0; n <= 60; n++) { const t = n / 60; pts.push([124 + Math.cos(t * 13.4 - 0.4) * (44 - t * 7), 236 + Math.sin(t * 13.4 - 0.4) * (15 - t * 3)]); } rope(pts, 4.4); const P = curve([146, 212], [210, 240], [260, 190], [330, 180]); if (k > 0.02) { trail(P, k, GOLD, 2.2, 0.045); } peter(362, 214, now, 7.4); john(388, 232, now, 5.8);
    },
    plead({ s, now }) {
      const k = ramp(s, 0.4, 3.6); arcade(now, 0.15); one(110, lerp(204, 236, k), SIMON, lerp(8, 5.4, k), 1, now); [[150, 256], [164, 262], [140, 264]].forEach(([x, y]) => { ell(x, y, 7, 3.4); fill('#3a3e50'); ink('150,156,180', 1, 1); }); peter(262, 208, now, 8); john(304, 214, now, 6.6); for (let n = 0; n < 8; n++) { const q = (now * 0.2 + n / 8) % 1; ell(lerp(120, 250, q), lerp(lerp(204, 236, k), 210, q) - Math.sin(Math.PI * q) * 12, 1.9, 1.9); fill(`rgba(${SIMON},${0.95 * k * Math.sin(Math.PI * q)})`); } for (const x of [262, 304]) for (let m = 0; m < 6; m++) { const q = (now * 0.16 + m / 6) % 1; ell(x + Math.sin(q * 5) * 4, 198 - q * 170, 1.8, 1.8); fill(`rgba(255,236,190,${0.9 * ramp(s, 3, 5) * Math.sin(Math.PI * q)})`); }
    },
    villages({ s, now }) {
      const t = ramp(s, 0, 6.8); day(0.35); far(130, 0.9); ground(136, '#1a2542'); const P = (u) => [lerp(380, 40, u), 176 + u * 60 + Math.sin(u * 13) * 26], V = [[330, 166, 0.36, 0.14], [262, 250, 0.44, 0.34], [180, 168, 0.38, 0.55], [104, 262, 0.44, 0.8]]; road(P, 9, 18); V.forEach(([x, y, k, u], n) => { const q = ramp(t, u - 0.06, u + 0.08); haze(x, y - 16, 78 * q, 46 * q, q); village(x, y, k, 0.05 + 0.95 * q, now, n); }); village(-120, 210, 0.44, 0.3, now); village(520, 200, 0.44, 1, now); jerusalem(-20, 262, 0.26, now); prints(P, t, GOLD, 1, 0.035); walkers(P, t, [[0, -8, PETER, 6.4], [0.06, -8, LAMP, 5.4]], now);
    },
    south({ s, now }) {
      const k = ramp(s, 0.6, 5.8); desert(now, 0.4); jerusalem(330, 176, 0.3, now, { lit: 0.7 }); const P = curve([326, 178], [250, 200], [240, 250], [40, 262]); road(P, 5, 30); road((t) => [lerp(40, -500, t), 262 + t * 20], 30, 40); trail(P, k, GOLD, 2.2, 0.035); angel(118, 96, now, 1, 0.9); PH(250, 232, now, 7.6); for (let n = 0; n < 6; n++) { const q = (now * 0.25 + n / 6) % 1; ell(lerp(136, 240, q), lerp(112, 222, q), 1.9, 1.9); fill(`rgba(${HOLY},${Math.sin(Math.PI * q)})`); }
    },
    nile({ s, now }) {
      // 埃提阿伯：尼罗河上游，一座座又尖又陡的小金字塔；女王、一箱箱财宝，由他管着；他的路一直往北
      const k = ramp(s, 1.4, 6.8); day(0.5); far(120, 0.6); g.fillStyle = '#3a3040'; g.fillRect(L * 2, 128, 2500, 500); seg(L, 128, R, 128, '236,196,140', 0.6, 1.1); const N = []; for (let q = 0; q <= 1.01; q += 0.04) N.push([lerp(430, 250, q) + Math.sin(q * 7) * 26, lerp(300, 128, q), lerp(26, 5, q)]); path([...N.map(([x, y, w]) => [x - w, y]), ...N.slice().reverse().map(([x, y, w]) => [x + w, y])]); g.closePath(); fill('#24457a'); ink('130,176,240', 0.8, 1.2); [[36, 176, 1], [82, 184, 1.25], [130, 172, 0.9], [-30, 184, 1.2], [-110, 178, 1], [470, 176, 1.1], [540, 184, 1.2]].forEach(([x, y, q]) => { path([[x - 20 * q, y], [x - 3 * q, y - 54 * q], [x + 3 * q, y - 54 * q], [x + 20 * q, y]]); g.closePath(); fill('#6a4a3e'); ink('244,200,140', 1, 1.2); for (let n = 1; n < 7; n++) { const w = lerp(20, 3, n / 7) * q; seg(x - w, y - 7.7 * n * q, x + w, y - 7.7 * n * q, '244,200,140', 0.4, 0.8); } quad([[x - 11 * q, y], [x - 9 * q, y - 17 * q], [x + 9 * q, y - 17 * q], [x + 11 * q, y]], '#7a5646', '244,200,140', 1, 1.1); box(x - 3.4 * q, y - 12 * q, 6.8 * q, 12 * q, '#2a1c24', '244,200,140', 1, 1); }); palm(210, 196, 46, 0.9); palm(188, 204, 34, 0.8); palm(338, 176, 30, 0.8); one(60, 226, KING, 8.4, 1, now); A.crown(60, 216, 1.05); for (const [x, y, h] of [[104, 262, 34], [132, 268, 40], [160, 262, 32]]) { haze(x, y - h, 28, 16, 0.9); jar(x, y, h, 1); for (let n = 0; n < 5; n++) coin(x - h * 0.16 + n * h * 0.08, y - h - (n % 2) * 2.4, 3.2); } pile(132, 276, 0.9, 11); const Q = (t) => [lerp(200, 300, ramp(t, 0, 0.4)) - 40 * ramp(t, 0.5, 1), lerp(250, 132, t)]; trail(Q, k, ETH, 1.8, 0.04); const [x, y] = Q(k); EU(x, y - 6, now, lerp(8.4, 4.4, k));
    },
    read({ s, now }) {
      track(now, 0.5); jerusalem(352, 176, 0.2, now, { lit: 0.6 }); const X = lerp(330, 226, ramp(s, 0, 6.2)); carriage(X, 244, 0.92, now, { riders: [[-10, ETH, 6.8]] }); fade(ramp(s, 1, 2.6), () => { haze(X + 4, 108, 90, 50, 0.7); scroll(X + 4, 112, 128, 54, 0.2 + 0.8 * cl((s - 1.4) / 4.6), 1, 3); for (let n = 0; n < 4; n++) { ell(X + 9, 178 - n * 10, 1.5, 1.5); fill(`rgba(${ETH},0.9)`); } });
    },
    run({ s, now }) {
      const k = ramp(s, 0.2, 5.6); track(now, 0.5); carriage(112, 244, 0.92, now, { riders: [[-10, ETH, 6.8]] }); const x = lerp(384, 204, k); breath(now, 0.8, x + 20, 214, { w: 80, n: 7 }); prints((t) => [lerp(400, 204, t), 262], k, PHILIP, 1.4, 0.06); PH(x, 250 - Math.abs(Math.sin(now * 7)) * 5 * (k < 1 ? 1 : 0), now, 7.8); for (let n = 1; n < 5; n++) if (k < 0.99) seg(x + 10 + n * 7, 246 + (n % 2) * 6, x + 18 + n * 8, 246 + (n % 2) * 6, PHILIP, 0.7 - n * 0.13, 1.3);
    },
    beside({ s, now }) {
      // 他念，他问：书上一行行，有一处暗着
      const k = ramp(s, 0.4, 3); track(now, 0.45); carriage(176, 244, 1.06, now, { go: 1, riders: [[-10, ETH, 7]] }); PH(262, 252, now, 8); say(262, 246, -2.2, now, PHILIP, k, 56, 13, 0.4); scroll(110, 92, 120, 54, 1, 1, 3); g.save(); g.beginPath(); g.rect(54, 66, 112, 52); g.clip(); for (const [a, c] of [[84, 88], [104, 98], [124, 86], [138, 100], [96, 78]]) haze(a, c, 34, 22, 1.5 * k, '70,78,112'); g.restore(); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; ell(lerp(122, 178, q), lerp(124, 176, q), 1.6, 1.6); fill(`rgba(255,240,204,${Math.sin(Math.PI * q)})`); }
    },
    climb({ s, now }) {
      const k = ramp(s, 0.6, 4); track(now, 0.45); const x = lerp(272, 224, k), y = lerp(250, 188, k) - Math.sin(Math.PI * k) * 22; carriage(200, 246, 1.1, now, { go: 0, riders: [[lerp(-10, 6, k), ETH, 7]] }); box(242, 236, 26, 6, '#6a4c32', WOOD, 1, 1.2); for (const e of [246, 262]) seg(e, 242, e, 254, WOOD, 1, 2); PH(x, y, now, 7.4); haze(204, 180, 90 * k, 50 * k, k);
    },
    sheep({ s, now }) {
      const k = ramp(s, 0.2, 5.6); day(0.3); far(150, 0.7); ground(168, '#1b2542'); A.wall(262, 160, 84, 54, '#3a4562', 13); box(254, 212, 100, 8, '#4a5170', STONE, 1, 1.3); box(256, 152, 96, 10, '#59607c', STONE, 1, 1.3); at(306, 148, 0.1, () => { quad([[-22, -3], [14, -4], [22, 0], [14, 4], [-22, 3]], '#8a94b4', LAMP, 1, 1.2); box(-34, -3, 13, 6, '#6a4a30', WOOD, 1, 1); }); const X = lerp(40, 184, k); A.sheep(X, 236, 1.7, now * 3 * (k < 1 ? 1 : 0)); rope([[X + 34, 210], [X + 46, 224], [X + 62, 226], [X + 78, 218]], 3.4); [[94, 262], [126, 268], [58, 266]].forEach(([x, y], n) => { for (let m = 0; m < 4; m++) { const t = m * 1.6 + n; ell(x + Math.cos(t) * 9, y + Math.sin(t) * 4, 8, 5.4); fill('#c9c4b8'); ink('255,250,236', 0.9, 1); } });
    },
    unjust({ s, now }) {
      // 审判官的座位空着、天平歪了；那点金光被带到一边，灭了
      const k = ramp(s, 0.4, 2.4), d = ramp(s, 2.8, 5.4); sky(1); g.fillStyle = '#1b2140'; g.fillRect(L * 2, 190, 2500, 500); seg(L, 190, R, 190, STONE, 0.6, 1.2); A.steps(230, 190, 120, 3); A.stool(290, 190, 1.6); const T = lerp(0, 0.34, k); box(96, 92, 5, 112, '#6a4c32', WOOD, 1, 1.2); box(78, 202, 41, 6, '#6a4c32', WOOD, 1, 1.2); at(98.5, 96, T, () => { seg(-52, 0, 52, 0, GOLD, 1, 3); }); for (const e of [-1, 1]) { const x = 98.5 + e * 52 * Math.cos(T), y = 96 + e * 52 * Math.sin(T); for (const q of [-13, 13]) seg(x, y, x + q, y + 34, GOLD, 0.8, 1); shape([[x - 16, y + 34], [x, y + 46, x + 16, y + 34]]); g.closePath(); fill('#8a6c38'); ink(GOLD, 1, 1.2); if (e > 0) stone(x, y + 35, 0.7, 4); } A.snuff(188, 246, GOLD, 9, d, now); [[136, 262], [246, 262], [118, 240], [268, 242]].forEach(([x, y]) => one(x, y, FOE, 4.8, 1, now));
    },
    who({ s, now }) {
      // 书卷在当中：说的是写书的先知自己，还是另一个人
      const k = ramp(s, 0.6, 4); track(now, 0.35); carriage(200, 262, 0.82, now, { riders: [[-22, ETH, 7], [8, PHILIP, 7]] }); scroll(200, 118, 112, 56, 1, 1, 3); one(70, 116, '236,226,196', 7.4, k, now); seg(52, 138, 64, 118, '226,206,150', k, 2.6); seg(52, 138, 55, 131, '60,40,28', k, 2.2); hollow(330, 116, 10, k); haze(330, 116, 60 * k, 46 * k, 0.6 * k); for (let n = 0; n < 6; n++) { const q = (now * 0.2 + n / 6) % 1; for (const e of [-1, 1]) if (q < k) { ell(200 + e * lerp(66, 112, q), 118, 2, 2); fill(`rgba(255,240,204,${Math.sin(Math.PI * q)})`); } }
    },
    tell({ s, now }) {
      // 从羊讲起，讲到十字架，讲到石头滚开的坟墓；最后一站最亮
      const k = cl(s / 6.8); track(now, 0.3); carriage(200, 264, 0.82, now, { riders: [[-22, ETH, 7], [8, PHILIP, 7]] }); const a = ramp(k, 0, 0.2), c = ramp(k, 0.28, 0.5), d = ramp(k, 0.58, 0.95); fade(a, () => { haze(66, 116, 60, 44, 0.6); A.sheep(66, 138, 1, 0); }); fade(c, () => { shape([[152, 142], [180, 126, 200, 126], [222, 126, 248, 142]]); g.closePath(); fill('#27314f'); ink(STONE, 0.9, 1.2); cross(200, 130, 74); }); fade(d, () => { haze(334, 108, 100, 80, 1.1); shape([[290, 142], [294, 92, 334, 88], [376, 92, 380, 142]]); g.closePath(); fill('#3a4562'); ink(STONE, 1, 1.4); box(320, 106, 28, 36, '#ffe6b0', GOLD, 1, 1.3); ell(366, 128, 15, 15); fill('#59607c'); ink(STONE, 1, 1.4); one(334, 122, GOLD, 7, 1, now); }); trail((t) => [lerp(66, 320, t), 158 + Math.sin(t * 6) * 3], k, GOLD, 1.8, 0.03);
    },
    water({ s, now }) {
      desert(now, 0.55); const k = ramp(s, 0.2, 5); road(RD, 26, 26); shape([[-30, 268], [-10, 232, 60, 226], [128, 222, 152, 246], [168, 276, 110, 300], [-10, 300]]); g.closePath(); fill('#24457a'); ink('150,196,255', 1, 1.5); for (let n = 0; n < 6; n++) { const q = Math.sin(now + n) * 5; seg(10 + n * 17 + q, 240 + (n % 4) * 9, 32 + n * 17 + q, 240 + (n % 4) * 9, LAMP, 0.6, 1.1); } reeds(4, 238, 1, now); reeds(18, 232, 0.8, now); reeds(146, 240, 0.9, now); palm(28, 226, 60, 1); palm(-26, 236, 48, 0.9); haze(70, 244, 100, 40, 0.7 * k, '150,196,255'); const X = lerp(390, 268, k); carriage(X, 240, 0.86, now, { go: k < 1 ? 1 : 0, riders: [[-22, ETH, 7], [8, PHILIP, 7]] });
    },
    dip({ s, now }) {
      const k = ramp(s, 0.2, 2.6), d = Math.sin(ramp(s, 3, 6) * Math.PI); desert(now, 0.6); carriage(330, 206, 0.6, now, { go: 0 }); g.save(); g.beginPath(); shape([[L, 230], [40, 214, 160, 216], [300, 218, 380, 236], [420, 262, 390, 300], [L, 300]]); g.closePath(); g.clip(); A.pool(214, now, '#24457a'); g.restore(); shape([[L, 230], [40, 214, 160, 216], [300, 218, 380, 236], [420, 262, 390, 300]]); ink(STONE, 0.8, 1.4); reeds(66, 220, 1, now); reeds(24, 222, 0.8, now); palm(36, 218, 64, 0.9); const x = lerp(330, 226, k), y = lerp(220, 242, k); haze(196, 240, 100, 44, 0.9 * k); PH(lerp(306, 172, k), lerp(222, 238, k), now, 7.6); if (k > 0.7) { wet(172, 244, now, 1.1, PHILIP); wet(226, 250, now + 1, 1.3, ETH); } EU(x, y + d * 9, now, 7.6, 1 - 0.45 * d);
    },
    taken({ s, now }) {
      const k = ramp(s, 0.4, 3.4), t = ramp(s, 3, 6.8); desert(now, 0.6); road(RD, 26, 26); shape([[210, 300], [220, 262, 290, 260], [370, 258, R, 270], [R, 300]]); g.closePath(); fill('#24457a'); ink('150,196,255', 1, 1.4); reeds(392, 266, 0.9, now); const P = curve([296, 214], [320, 120], [330, 60], [372, 18]); breath(now, Math.sin(cl(k) * Math.PI) * 0.8 + 0.12, 316, 160, { w: 90, n: 12 }); trail(P, k, PHILIP, 1.8, 0.05); if (k < 0.99) PH(...P(k), now, 7.6, 1); else light(...P(1), 3, PHILIP, 0.7); const X = lerp(204, 104, t); carriage(X, 244, 0.9, now, { go: t > 0 && t < 1 ? 1 : 0, riders: [[-10, ETH, 7.6]] }); haze(X + 9, 194, 70, 46, 0.9 * t); for (let n = 0; n < 10; n++) { const q = (now * 0.3 + n / 10) % 1; ell(X + 9 + (RND[n][0] - 0.5) * 70, 190 - q * 50, 1.7, 1.7); fill(`rgba(${ETH},${t * Math.sin(Math.PI * q)})`); }
    },
    coast({ s, now }) {
      // 海在西（左），岸从南往北：一座城一座城亮起来，最北是有石堤的海港
      const t = ramp(s, 0.2, 7); day(0.45); K.water(0, 9, 0.03, 60); const C = (u) => [lerp(196, 118, u) + Math.sin(u * 8) * 16, lerp(300, 64, u)], pts = []; for (let u = -0.05; u <= 1.06; u += 0.05) pts.push(C(u)); path([...pts, [R, 50], [R, 400], [196, 400]]); g.closePath(); fill('#223050'); path(pts); ink(STONE, 1, 1.8); const V = [[232, 262, 0.4, 0.06], [262, 206, 0.36, 0.34], [214, 162, 0.32, 0.6], [214, 100, 0.42, 0.96]]; V.forEach(([x, y, k, u], n) => { const q = ramp(t, u - 0.04, u + 0.06); haze(x, y - 10, 80 * q, 42 * q, q); town(x, y, k, now, 0.1 + 0.9 * q, { shrine: n === 3 }); }); for (const [w, c] of [[7, STONE], [4.4, '89,96,124']]) { path([[128, 72], [70, 68], [56, 80]]); ink(c, 1, w); path([[122, 104], [74, 104], [60, 96]]); ink(c, 1, w); } at(88, 88, 0, () => { g.scale(0.22, 0.22); K.ship({ sail: 0 }); }); W.voyage(40, 200, 0.42, now, 1); village(470, 150, 0.4, 0.4, now); village(520, 250, 0.44, 0.4, now); const P = (u) => [C(u)[0] + 18 + Math.sin(u * 6) * 8, C(u)[1]]; prints(P, t, PHILIP, 1.2, 0.03, 0.1); const [x, y] = P(Math.max(0.1, t * 0.95)); PH(x, y - 5, now, 7);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
