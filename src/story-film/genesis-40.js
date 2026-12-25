// 《创世记》第 40 章，「讲成故事」的写法：牢里来了两个王身边的人，同一夜两个梦；约瑟解了，求其中一个记得他，那个人忘了。
// 演员在 people.js，布景在 bible-stage.js；波提乏的家在 egyptHouse，第 39、40 章各抄一份；监牢、法老的大殿、彩衣在 egypt-stage.js，和后面几章共用。p 里的 cx、cy、z 是镜头。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { EGYPT_FOLK, HALL, egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

// ── 第 39、40 章一样的一段：埃及的人和房子（两章各抄一份，改一边记得改另一边）──
const E1 = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: null, edge: '#f0b451', cloth, shade, sash, gown: 1, ...more });
/** josephp 是没有外衣的约瑟：里面还是那件青绿的，下身是粗麻布 */
const EGYPTIANS = {
  josephp: EGYPT_FOLK.josephp, trader: E1('#a56b45', '#1d1518', '#b5562f', '#8f4022', '#e9c98a', { top: '#b5562f', beard: '#1d1518', turban: '#e6d3a6' }),
  guard: EGYPT_FOLK.guard, maid: E1('#a26a44', '#17131a', '#e3cfa4', '#c2ab7c', '#b5533c', { top: '#e3cfa4' }), cook: E1('#94603d', '#17131a', '#e9dfc8', '#c9bd9f', '#5f8f7a', { gown: 0 }), old: E1('#a56d47', '#d8d0c4', '#8f8474', '#726857', '#5a4c3e', { top: '#8f8474', beard: '#d8d0c4', edge: '#a89a84' }), jail: E1('#96603c', '#4a4048', '#8c6a4a', '#6c5038', '#d9b060', { top: '#8c6a4a', beard: '#4a4048' }),
  con: E1('#a26a44', '#2a1c1a', '#94866c', '#776a53', '#5a4636', { top: '#94866c', edge: '#a89a84' }), con2: E1('#9a623f', '#1d1518', '#7d8478', '#626a5e', '#4a4a3e', { gown: 0, top: '#7d8478', edge: '#9aa090' }),
  cup: EGYPT_FOLK.cupman, baker: EGYPT_FOLK.baker,
};
const egyptHouse = (K, S, E) => {
  const { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, jar } = S;
  /** 砌的石墙缝：一条路径画完 */
  const bricks = (x0, x1, y0, y1, w, h, c, lw = 1.6) => { g.beginPath(); for (let y = y0, r = 0; y <= y1; y += h, r++) { g.moveTo(x0, y); g.lineTo(x1, y); for (let x = x0 + (r % 2) * w * 0.5; x < x1; x += w) { g.moveTo(x, y); g.lineTo(x, Math.min(y1, y + h)); } } g.strokeStyle = c; g.lineWidth = lw; g.stroke(); };
  /** 墙上的一条花边：三角一个挨一个，上下两道线 */
  const frieze = (y, h, base, c1, c2, x0 = -720, x1 = 1120) => { box(x0 - 900, y, x1 - x0 + 1800, h, base); for (const [c, o] of [[c1, 0], [c2, 1]]) { g.beginPath(); for (let x = x0, n = 0; x < x1; x += h, n++) if (n % 2 === o) { g.moveTo(x, y + h - 3); g.lineTo(x + h / 2, y + 4); g.lineTo(x + h, y + h - 3); g.closePath(); } g.fillStyle = c; g.fill(); } box(x0 - 900, y - 3, x1 - x0 + 1800, 3, c1); box(x0 - 900, y + h, x1 - x0 + 1800, 3, c1); };
  /** 柱子：柱头像一朵张开的纸莎草 */
  const column = (x, y0, y1, c = '#c9563f', d = '#a8432f') => { poly([[x - 13, y0], [x + 13, y0], [x + 15, y1], [x - 15, y1]], c); poly([[x + 3, y0], [x + 13, y0], [x + 15, y1], [x + 4, y1]], d); box(x - 19, y1 - 9, 38, 9, '#e8d9b4'); for (const [y, q] of [[y0 + 4, '#e8b65a'], [y0 + 11, '#2f7f8a'], [y0 + 18, '#e8b65a']]) box(x - 13.5, y, 27, 5, q); g.beginPath(); g.moveTo(x - 13, y0); g.quadraticCurveTo(x - 16, y0 - 22, x - 30, y0 - 32); g.lineTo(x + 30, y0 - 32); g.quadraticCurveTo(x + 16, y0 - 22, x + 13, y0); g.closePath(); g.fillStyle = '#3f8f8a'; g.fill(); for (const u of [-18, -7, 7, 18]) limb([[x + u * 0.5, y0 - 3], [x + u, y0 - 30]], '#e8d08a', 2); box(x - 22, y0 - 42, 44, 11, '#e8d9b4'); };
  /** 椅子：坐面离地 30，靠背在后面；face 朝哪边 */
  const chair = (x, y, k = 1, face = 1, c = '#8a5a34') => put(x, y, k, () => { for (const u of [-19, 15]) limb([[u, -28], [u + 2, -12], [u - 2, 0]], '#6b4226', 5); box(-23, -31, 44, 6, c, 2); poly([[-23, -29], [-31, -78], [-24, -80], [-15, -29]], c); limb([[-28, -76], [-20, -34]], '#f0b451', 2); box(-20, -36, 38, 6, '#c9563f', 3); }, 0, face);
  const table = (x, y, k = 1) => put(x, y, k, () => { box(-30, -34, 60, 5, '#a8743f', 2); limb([[-24, -30], [-27, 0]], '#7d5330', 4); limb([[24, -30], [27, 0]], '#7d5330', 4); limb([[-25, -14], [25, -14]], '#7d5330', 3); });
  const loaf = (x, y, k = 1, c = '#d99a4e') => put(x, y, k, () => { g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(-11, -11, 0, -11); g.quadraticCurveTo(11, -11, 11, 0); g.closePath(); g.fillStyle = c; g.fill(); for (const u of [-5, 0, 5]) limb([[u - 1, -7], [u + 1, -3]], '#a8672c', 1.4); });
  /** 约瑟那件管家的衣服：提在手里，从 (x, y) 垂下来 */
  const drape = (x, y, k = 1, now = 0, blow = 0) => put(x, y, k, () => { const w = Math.sin(now * 2) * 1.6 + blow * 16; g.beginPath(); g.moveTo(-5, -3); g.lineTo(6, -3); g.quadraticCurveTo(20, 18, 21 + w, 58); g.lineTo(-15 + w, 62); g.quadraticCurveTo(-14, 22, -5, -3); g.fillStyle = '#e9b44c'; g.fill(); poly([[-1, 4], [4 + w, 60], [-8 + w, 61], [-4, 6]], '#c79231'); poly([[5, 4], [16 + w, 58], [10 + w, 59]], '#c79231'); limb([[-15 + w, 61], [21 + w, 57]], '#fbe6b0', 3); limb([[-9, 20], [13, 19]], '#c2413c', 4); });
  /** 同一件衣服，叠着放，底在 (x, y) */
  const folded = (x, y, k = 1) => put(x, y, k, () => { poly([[-24, 0], [-26, -7], [-18, -14], [16, -15], [26, -8], [24, 0]], '#e9b44c'); poly([[-24, 0], [-26, -7], [26, -8], [24, 0]], '#c79231'); limb([[-25, -7], [25, -8]], '#fbe6b0', 2.4); poly([[10, -1], [16, 13], [24, 11], [21, -2]], '#e9b44c'); limb([[16, 13], [24, 11]], '#fbe6b0', 2.4); limb([[-14, -14], [-12, -1]], '#c2413c', 4); });
  const spear = (x, y, h = 128) => { limb([[x, y], [x, y - h]], '#a8743f', 3); poly([[x - 5, y - h], [x, y - h - 17], [x + 5, y - h]], '#d9a45a'); };
  /** 大房子的外面：白墙，彩门，平顶，两根柱子的门廊 */
  const villa = (x, y, k = 1, lit = 0) => put(x, y, k, () => { box(-120, -92, 240, 92, '#f3e8d0'); box(40, -92, 80, 92, '#dccdac'); box(-126, -100, 252, 9, '#c9563f'); box(-60, -128, 110, 30, '#f3e8d0'); box(-64, -134, 118, 7, '#c9563f'); for (let n = 0; n < 12; n++) poly([[-118 + n * 20, -80], [-108 + n * 20, -88], [-98 + n * 20, -80]], n % 2 ? '#2f7f8a' : '#e0a040'); for (const u of [-96, -70, 70, 96]) box(u - 7, -62, 14, 16, lit ? '#ffcf82' : '#5a4436', 1); for (const u of [-34, 8]) box(u, -118, 13, 14, lit ? '#ffcf82' : '#5a4436', 1); box(-36, -72, 72, 7, '#c9563f'); for (const u of [-30, 30]) box(u - 4, -66, 8, 66, '#3f8f8a'); box(-15, -54, 30, 54, lit ? '#ffcf82' : '#6b4226', 1); limb([[-15, -27], [15, -27]], '#e0a040', 2); if (lit) glow(0, -26, 70, 0.5 * lit); });
  const lotus = (x, y, k = 1) => put(x, y, k, () => { for (const [u, c] of [[-0.8, '#e7a0b4'], [0.8, '#e7a0b4'], [-0.4, '#f3c3cf'], [0.4, '#f3c3cf'], [0, '#fbdfe5']]) put(0, 0, 1, () => poly([[0, 0], [-4, -9], [0, -17], [4, -9]], c), u); });
  /** 门的木板，从 (x, y0) 到 y1 */
  const planks = (x, y0, w, h) => { box(x, y0, w, h, '#6b4530'); for (let n = 1; n < 4; n++) limb([[x + (w * n) / 4, y0 + 1], [x + (w * n) / 4, y0 + h - 1]], '#4a2f22', 2); for (const u of [0.2, 0.75]) box(x, y0 + h * u, w, 7, '#8a7a5a'); };
  /** 监牢在 egypt-stage.js；day 0 夜 1 日，open 门开几成，feet 门外有人，marks 墙上划了几道 */
  const { STEP, prison } = E, cell = (now, { day = 1, open = 0, feet = 0, marks = 0 } = {}) => prison(now, { sun: day, door: open, feet, marks });
  /** 夜色或昏暗盖一层 */
  const dim = (a, c = '12,8,30') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 3900, 2300); } };
  const mat = (x, y, w = 92) => { oval(x, y, w * 0.55, 6, '#a88a58'); for (let n = -3; n <= 3; n++) limb([[x + n * w * 0.13, y - 4], [x + n * w * 0.13 + 4, y + 4]], '#86693f', 1.6); };
  return { bricks, frieze, column, chair, table, loaf, drape, folded, spear, villa, lotus, planks, STEP, cell, dim, mat, jar };
};
// ── 一样的一段到这里 ──

const NIGHT = { cx: 150, cy: 160, z: 1.2 };
const START = {
  enter: { cx: 330, cy: 130, z: 1, x: 440, shut: 0 }, king: { cx: 300, cy: 150, z: 1 }, cell: { cx: 170, cy: 160, z: 1.2 }, tally: { cx: 110, cy: 128, z: 1.7, n: 4 },
  tally2: { cx: 110, cy: 128, z: 1.7, n: 11 }, night: NIGHT, morning: { cx: 230, cy: 150, z: 1, x: 380 }, sheaves: { cx: 200, cy: 140, z: 1.1, bow: 0 }, talk: { cx: 170, cy: 170, z: 1.5 },
  vine: { cx: 200, cy: 150, z: 1.2, grow: 0 }, press: { cx: 200, cy: 160, z: 1.6, fill: 0 }, give: { cx: 180, cy: 160, z: 1.3, on: 0 },
  basket: { cx: 200, cy: 150, z: 1, bird: 0 }, stairs: { cx: 330, cy: 130, z: 1, u: 0 }, feast: { cx: 340, cy: 150, z: 1 }, post: { cx: 200, cy: 130, z: 1, walk: 0 },
  home: { cx: 160, cy: 150, z: 1 }, postday: { cx: 100, cy: 150, z: 1, walk: 0 }, party: { cx: 90, cy: 150, z: 1 },
  wait: { cx: 260, cy: 150, z: 1.2 }, late: { cx: 260, cy: 150, z: 1.2, n: 13 }, palace: { cx: 200, cy: 140, z: 1.2 },
};
export const BEATS = chain(START, [
  ['门开了，推进来两个人', 'enter', 7, { x: 330, shut: 0, cx: 330, cy: 138, z: 1.15 }],
  ['一个是酒政', 'king', 8, { cx: 342, cy: 150, z: 1.3 }],
  ['不久以前，他们还站在王的左右', 'king', 6, { cx: 230, cy: 138, z: 0.95 }],
  ['派他照应他们', 'cell', 7, { cx: 190, cy: 150, z: 1 }],
  ['他早上送水，晚上送饼', 'cell', 6, { cx: 128, cy: 156, z: 1.75 }],
  ['划了好多道', 'tally', 6, { n: 11, cx: 108, cy: 134, z: 2.2 }],
  ['有一天夜里，两个人都做了梦', 'night', 7, { cx: 130, cy: 170, z: 1.5 }],
  ['天还没有亮，两个人都醒了', 'night', 5, { cx: 118, cy: 188, z: 2.4 }],
  ['约瑟提着水走下台阶', 'morning', 7, { x: 236, cx: 224, cy: 150, z: 1 }],
  ['你们今天为什么脸色', 'morning', 6, { cx: 172, cy: 166, z: 1.75 }],
  ['很久没有人问过他们', 'talk', 6, { cx: 104, cy: 178, z: 2 }],
  ['梦。约瑟把水罐放下了', 'talk', 5, { cx: 236, cy: 196, z: 2.6 }],
  ['他在家里也做过梦', 'sheaves', 9, { bow: 1, cx: 200, cy: 132, z: 0.92 }],
  ['他还是在两个人面前坐了下来', 'talk', 6, { cx: 170, cy: 170, z: 1.5 }],
  ['酒政先讲', 'vine', 7, { grow: 0.42, cx: 200, cy: 140, z: 0.95 }],
  ['它一发芽就开了花', 'vine', 7, { grow: 1, cx: 214, cy: 112, z: 1.3 }],
  ['我就摘下葡萄', 'press', 7, { fill: 1, cx: 210, cy: 160, z: 2.1 }],
  ['「把杯递到法老手上。」', 'give', 7, { on: 0, cx: 150, cy: 176, z: 2.3 }],
  ['约瑟看着那只手', 'talk', 6, { cx: 190, cy: 176, z: 2.2 }],
  ['你要照从前的规矩', 'king', 6, { cx: 292, cy: 168, z: 1.9 }],
  ['酒政看了看台阶', 'talk', 7, { cx: 250, cy: 128, z: 0.86 }],
  ['约瑟没有站起来走开', 'talk', 6, { cx: 226, cy: 176, z: 2 }],
  ['只是你日子好过的时候', 'talk', 6, { cx: 190, cy: 180, z: 2.6 }],
  ['把我从这房子里救出去', 'talk', 6, { cx: 280, cy: 136, z: 1.1 }],
  ['因为我确实是从希伯来人的地方', 'home', 7, { cx: 214, cy: 150, z: 1.15 }],
  ['在这里我也没有做过什么事', 'talk', 6, { cx: 236, cy: 170, z: 2.5 }],
  ['酒政还在看那扇门', 'talk', 6, { cx: 122, cy: 170, z: 2.1 }],
  ['膳长一直在旁边听', 'talk', 6, { cx: 92, cy: 172, z: 1.7 }],
  ['头上顶着三筐白面饼', 'basket', 7, { cx: 200, cy: 150, z: 0.95 }],
  ['最上面的筐里', 'basket', 7, { bird: 1, cx: 206, cy: 74, z: 1.6 }],
  ['讲完了。他往约瑟', 'talk', 5, { cx: 150, cy: 168, z: 1.6 }],
  ['约瑟没有马上开口', 'talk', 5, { cx: 238, cy: 172, z: 3 }],
  ['膳长的背挺直了', 'talk', 5, { cx: 84, cy: 172, z: 2.4 }],
  ['把你挂在木头上', 'post', 7, { cx: 200, cy: 126, z: 0.9 }],
  ['鸟要来吃你身上的肉', 'post', 6, { cx: 210, cy: 74, z: 1.6 }],
  ['约瑟把水端过去', 'talk', 7, { cx: 130, cy: 176, z: 1.9 }],
  ['墙上多了一道', 'tally2', 6, { n: 13, cx: 122, cy: 134, z: 2.5 }],
  ['第三天是法老的生日', 'feast', 8, { cx: 220, cy: 146, z: 0.82 }],
  ['牢门开了。两个人都被叫了出去', 'stairs', 8, { u: 1, cx: 330, cy: 128, z: 1 }],
  ['在臣仆当中抬起了酒政的头', 'feast', 7, { cx: 236, cy: 158, z: 1.3 }],
  ['一个回到了王的身边', 'feast', 7, { cx: 288, cy: 172, z: 2.1 }],
  ['另一个，法老叫人带到城外', 'postday', 8, { walk: 1, cx: 190, cy: 134, z: 0.85 }],
  ['那天晚上，约瑟坐在台阶下面', 'wait', 7, { cx: 330, cy: 140, z: 1.25 }],
  ['他捡起酒政留下的石子', 'late', 7, { n: 14, cx: 140, cy: 142, z: 1.9 }],
  ['宫里灯火通明', 'party', 8, { cx: 204, cy: 156, z: 1.15 }],
  ['酒政却没有记得约瑟', 'party', 6, { cx: 236, cy: 172, z: 2.2 }],
  ['墙上的道道满了一排', 'late', 8, { n: 84, cx: 190, cy: 134, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, EGYPTIANS), E = egyptStage(S, K), H = egyptHouse(K, S, E);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, cam, ridge, flat, sky, house, palm, jar, tent, sheep, stars, blaze } = S, { table, loaf, villa, lotus, cell, dim, mat, STEP } = H;
  const is = (B, ...t) => t.some((x) => B.at.startsWith(x));
  /** 法老坐在宝座上，朝左；大殿在 egypt-stage.js */
  const king = (o) => person('pharaoh', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, ...o });
  /** 法老的杯，杯底在 (x, y)；wine 装了几成 */
  const goblet = (x, y, k = 1, wine = 1) => put(x, y, k, () => { limb([[-6, 0], [6, 0]], '#c98a2c', 3); limb([[0, 0], [0, -7]], '#f0b451', 3.4); g.beginPath(); g.moveTo(-10, -20); g.quadraticCurveTo(-9, -6, 0, -6); g.quadraticCurveTo(9, -6, 10, -20); g.closePath(); g.fillStyle = '#f0b451'; g.fill(); oval(0, -20, 10, 3, '#c98a2c'); if (wine > 0.05) oval(0, -20, 8.4 * wine, 2.3 * wine, '#8a2348'); limb([[-8, -14], [8, -14]], '#2f7f8a', 2); });
  const bird = (x, y, k, now, face = 1, fly = 1, c = '#3a3440') => put(x, y, k, () => { const w = fly ? Math.sin(now * 8) * 9 : 0; oval(0, 0, 11, 5.4, c, -0.15); oval(10, -4, 4.6, 4.2, c); poly([[13, -5], [20, -3], [13, -1]], '#d9a040'); poly([[-9, 0], [-21, -3], [-20, 4]], c); if (fly) { poly([[-5, -2], [5, -2], [-6, -17 - w]], c); poly([[-2, -1], [6, -1], [4, -14 - w]], '#57505e'); } else { poly([[-10, -2], [4, -4], [-4, 3]], '#57505e'); limb([[-1, 5], [-1, 10]], '#d9a040', 1.6); limb([[3, 5], [3, 10]], '#d9a040', 1.6); } }, 0, face);
  /** 梦里：深蓝底，一团淡光 */
  const dream = (v, now, c = '150,170,255') => { wash(['#141a44', '#2a2a66', '#54478a']); lens(v, 0.2, () => stars(0.8, now)); lens(v, 0.6, () => glow(200, 130, 260, 0.35, c)); };
  const mist = (y, now, c = '190,190,255') => { for (let n = 0; n < 9; n++) oval(-220 + ((n * 117 + now * 9) % 860), y + (n % 3) * 9, 100, 11, `rgba(${c},.14)`); };
  const grapes = (x, y, k) => { if (k > 0.05) put(x, y, k, () => { limb([[0, -4], [0, 3]], '#6d8a3e', 2.4); for (const [u, w] of [[-8, 5], [0, 4], [8, 5], [-4, 12], [4, 12], [-8, 13], [8, 13], [0, 19], [-4, 20], [4, 20], [0, 27]]) { oval(u, w, 5, 5, '#7a2a62'); oval(u - 1.4, w - 1.6, 1.5, 1.5, '#c07ab0'); } }); };
  const leaf = (x, y, k, r, c = '#5f9a4a') => { if (k > 0.05) put(x, y, k, () => poly([[0, 0], [-9, -4], [-13, -14], [-5, -14], [0, -23], [5, -14], [13, -14], [9, -4]], c), r); };
  const LIMBS = [[[200, 150], [168, 118], [126, 116], [84, 92]], [[200, 150], [204, 112], [190, 74], [204, 30]], [[200, 150], [234, 120], [274, 118], [316, 92]]];
  const on = (q, t) => { const u = 1 - t, f = (n) => u * u * u * q[0][n] + 3 * u * u * t * q[1][n] + 3 * u * t * t * q[2][n] + t * t * t * q[3][n]; return [f(0), f(1)]; };
  /** 葡萄树：grow 0–0.4 长枝，0.4–0.65 叶和花，0.65–1 葡萄熟了 */
  const vine = (gr, now) => { const a = ramp(gr, 0, 0.42), fl = ramp(gr, 0.45, 0.62), ripe = ramp(gr, 0.68, 1); poly([[190, 240], [194, 196], [193, 150], [207, 150], [208, 196], [214, 240]], '#7a5238'); poly([[203, 240], [203, 150], [207, 150], [208, 196], [214, 240]], '#5f3e2c'); LIMBS.forEach((q, i) => { const pts = []; for (let n = 0; n <= 12; n++) pts.push(on(q, (n / 12) * Math.max(0.05, a))); limb(pts, '#7a5238', 7); limb(pts, '#94694a', 2.4); for (let n = 1; n < 7; n++) { const t = n / 6.4, [x, y] = on(q, t), o = ramp(gr, 0.12 + n * 0.05, 0.3 + n * 0.05); leaf(x, y + 2, o * 1.05, (n % 2 ? 0.5 : -0.6) + Math.sin(now + n + i) * 0.05, n % 2 ? '#5f9a4a' : '#7cb35a'); if (n % 2 === 0) { const f = fl * (1 - ripe); if (f > 0.03) for (let m = 0; m < 5; m++) oval(x + Math.cos(m * 1.26) * 6 * f, y + 12 + Math.sin(m * 1.26) * 6 * f, 3.6 * f, 3.6 * f, '#fbeecb'); grapes(x, y + 8, ripe * 1.05); } } }); };
  /** 两个人靠墙坐着的地方 */
  const CUP = 134, BAKE = 66;
  /** 筐，底在 (x, y) */
  const basket = (x, y, k = 1, top = 0) => put(x, y, k, () => { for (const [u, c] of top ? [[-22, '#f6ecd4'], [-8, '#d99a4e'], [7, '#f0d9a0'], [21, '#c98040'], [0, '#e8b868']] : [[-22, '#f6ecd4'], [-8, '#fbf4e2'], [7, '#f3e6c8'], [21, '#fbf4e2']]) loaf(u, u === 0 && top ? -29 : -21, 1, c); poly([[-38, -23], [38, -23], [30, 0], [-30, 0]], '#c9984e'); for (let r = 0; r < 3; r++) limb([[-36 + r * 2.6, -19 + r * 7], [36 - r * 2.6, -19 + r * 7]], '#9a6f34', 2); for (let n = -3; n <= 3; n++) limb([[n * 10.4, -22], [n * 8.6, -1]], '#a87c3e', 1.6); limb([[-39, -23], [39, -23]], '#e6bd74', 4); });

  /** 光秃秃的木头立在土坡上；walk 有人被带着走过来 */
  const stake = (day) => ({ now, p }) => {
    const v = cam(p, now); if (day) sky('dusk', v, now, { sun: [90, 110, 18], hills: ['#a8705a', '#8a5a50'] }); else { wash(['#2a2444', '#5a3f5e', '#a8685a']); lens(v, 0.4, () => ridge(206, 24, '#3f3048', 0.012, 2)); }
    lens(v, 1, () => { poly([[-1500, 1100], [-1500, 236], [40, 232], [210, 206], [380, 230], [1900, 238], [1900, 1100]], day ? '#9a6a4e' : '#33283a'); const c = day ? '#4a2f26' : '#1f1826'; limb([[214, 214], [214, 58]], c, 9); poly([[196, 216], [206, 200], [224, 200], [234, 216]], day ? '#7d5340' : '#2a2130');
      for (let n = 0; n < 4; n++) { const t = now * (0.5 + n * 0.06) + n * 1.6, x = 214 + Math.cos(t) * (66 + n * 18), y = 36 + n * 5 + Math.sin(t) * 20; bird(x, y, 0.85, now + n, Math.sin(t) > 0 ? -1 : 1, 1, day ? '#33262c' : '#1a1420'); } if (!day) bird(214, 44, 0.95, now, -1, 0, '#1a1420');
      if (day) { const u = p.walk; const x = lerp(-60, 96, u), st = u < 0.98 ? now * 4 : null; person('guard', x - 44, 250, { step: st }); person('baker', x, 250, { step: st, nod: 0.4, h1: [15, -47], h2: [12, -45] }); person('guard', x + 44, 249, { step: st, h1: [20, -58] }); H.spear(x + 64, 249); villa(-190, 232, 0.6); palm(-80, 234, 0.7, now); }
    });
  };
  /** 宴席：王座在右，臣仆坐在左边 */
  const banquet = ({ s, now, p, B }) => {
    const v = cam(p, now), night = B.set === 'party', served = is(B, '一个回到'), lift = is(B, '在臣仆'); E.hall(v, now, { royal: 1, night: night ? 1 : 0 }); if (night) dim(0.34, '20,10,50'); lens(v, 1, () => {
      const b = Math.sin(now * 1.4); if (night) for (const x of [-60, 88, 462]) { limb([[x, 240], [x, 150]], '#8a5a34', 4); box(x - 11, 146, 22, 5, '#e0a040', 2); glow(x, 126, 130, 0.5, '255,186,100'); blaze(x, 147, 15, 24, now + x, 1); }
      king(night ? { h1: [30, -58], nod: 0.05 } : served ? { h1: [36, -58], nod: 0.1 } : { h1: lift ? [32, -72] : [24, -44] }); if (night) goblet(297, 169, 0.9, 1);
      for (const [x, w, d] of [[22, 'maid', 0], [-88, 'cook', 1], [-198, 'maid', 2]]) { table(x + 44, 250, 1); for (const u of [-14, 6]) loaf(x + 44 + u, 215, 0.7); jar(x + 62, 216, 0.5, '#2f7f8a'); person(w, x, 250, { sit: 1, seat: 16, h1: [24, -36 - Math.max(0, Math.sin(now * 2 + d)) * 18], nod: 0.04 }); person(d % 2 ? 'maid' : 'cook', x + 88, 250, { face: -1, sit: 1, seat: 16, h1: [22, -34 - Math.max(0, Math.sin(now * 2.2 + d + 2)) * 16] }); }
      if (!night && !lift && !served) { for (const x of [190, 228]) person(x < 210 ? 'maid' : 'cook', x, 252, { step: now * 3, h1: [24, -60], h2: [20, -56] }); for (const x of [214, 252]) loaf(x, 190, 0.8); person('guard', 446, 244, { face: -1, h1: [16, -58] }); H.spear(430, 244); }
      if (lift) { person('cup', 236, 252, { nod: 0.02, h1: [14, -46] }); person('baker', 192, 252, { nod: 0.02, h1: [14, -46] }); person('guard', 150, 248, { h1: [18, -58] }); H.spear(168, 248); }
      if (served) { person('cup', 254, 248, { h1: [32, -80], h2: [28, -72], lean: 0.12, nod: 0.18 }); goblet(289, 172, 1, 1); }
      if (night) { const x = is(B, '宫里') ? lerp(110, 226, ramp(s, 0.2, 6)) : 234; person('maid', 178, 246, { face: -1, h1: [20, -76 + b * 4], nod: -0.12 }); person('cook', 142, 246, { h1: [18, -66 - b * 4], nod: -0.1 }); person('cup', x, 262, { k: 1.06, step: is(B, '宫里') ? now * 4 : null, h1: [30, -66], h2: [24, -60], nod: 0.04 }); goblet(x + 34, 194, 1.05, 1); }
    });
  };

  const tallyWall = ({ now, p, B }) => {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0.8, marks: p.n }); const n = Math.min(13, p.n), x = 34 + n * 8; person('cup', x + 14, 236, { face: -1, h1: [20, -115 + Math.sin(now * 5) * 3], nod: -0.24 }); });
    };

  return {
    enter({ s, now, p }) {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0.6, open: 1 }); const st = Math.abs(p.x - 330) > 1.5 ? now * 4 : null; person('guard', 462, 138, { k: 0.98, face: -1, h1: [30, -62], lean: 0.12 }); person('baker', p.x + 56, STEP(p.x + 56), { face: -1, step: st, lean: 0.14, h1: [22, -66] }); person('cup', p.x, STEP(p.x) + (p.x < 334 ? 4 : 0), { face: -1, step: st === null ? null : st + 2, lean: 0.12, nod: 0.1, h1: [24, -60] }); person('josephp', 226, 250, { face: 1, h1: [16, -46] }); });
    },
    /** 从前：一左一右站在王身边 */
    king({ now, p, B }) {
      const v = cam(p, now), mad = is(B, '不久'); E.hall(v, now, { royal: 1 }); lens(v, 1, () => {
        if (mad) { person('pharaoh', HALL.seat - 16, HALL.dais, { face: -1, h1: [36, -84], h2: [10, -50], lean: 0.08 }); for (const [w, x] of [['cup', 206], ['baker', 160]]) person(w, x, 248, { face: -1, step: now * 4 + x, nod: 0.45, lean: 0.12 }); person('guard', 248, 248, { face: -1, step: now * 4, h1: [22, -60] }); H.spear(226, 248); person('guard', 108, 248, { face: -1, step: now * 4 + 1, h1: [20, -58] }); }
        else { king({ h1: [36, -58] }); person('cup', 252, 248, { h1: [34, -78], h2: [28, -72], nod: 0.12 }); goblet(289, 172, 1, 1); person('baker', 440, 246, { face: -1, h1: [28, -60], h2: [24, -54], nod: 0.1 }); basket(406, 190, 0.7); }
      }); if (mad) dim(0.2, '60,10,30');
    },
    /** 平常的日子：送水送饼，划道道 */
    cell({ now, p, B }) {
      const v = cam(p, now), eve = is(B, '他早上'); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: eve ? 0.35 : 1, marks: eve ? 6 : 1 }); mat(CUP, 246, 72); mat(BAKE, 246, 72); person('baker', BAKE, 246, { sit: 1, seat: 12, h1: eve ? [22, -50] : [26, -30], nod: 0.2 }); if (eve) loaf(BAKE + 24, 198, 0.7);
        if (eve) { const w = Math.sin(now * 5) * 4; person('cup', 98, 236, { face: -1, h1: [20, -114 + w * 0.7], nod: -0.3 }); person('josephp', 176, 252, { face: -1, h1: [28, -56], h2: [24, -52] }); loaf(147, 194, 1); } else { person('cup', CUP, 246, { sit: 1, seat: 12, h1: [28, -36], nod: 0.1 }); person('josephp', 204, 250, { face: -1, lean: 0.3, nod: 0.2, h1: [32, -46], h2: [28, -40] }); jar(170, 218, 0.8); } });
      dim(eve ? 0.14 : 0);
    },
    tally: tallyWall, tally2: tallyWall,
    night({ s, now, p, B }) {
      const v = cam(p, now), up = is(B, '天还') ? 1 : 0; wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0, marks: 11 }); mat(CUP + 12, 246, 110); mat(BAKE - 34, 246, 110);
        if (up) { person('cup', CUP, 246, { sit: 1, seat: 12, face: 1, h1: [26, -30], nod: 0.2 }); person('baker', BAKE + 14, 246, { sit: 1, seat: 12, face: -1, h1: [26, -30], nod: 0.2 }); }
        else for (const [w, x, c, d] of [['cup', CUP + 56, '170,110,190', 0], ['baker', BAKE + 12, '240,190,110', 1]]) { put(x, 238, 0.94, () => person(w, 0, 0, { breath: 1.4 + Math.sin(now * 1.3 + d) * 1.4, h1: [10, -50] }), -Math.PI / 2); const hx = x - 92; for (let n = 0; n < 4; n++) { const u = ramp(s, 0.6 + n * 0.5, 1.8 + n * 0.5); oval(hx + n * 5, 212 - n * 17 + Math.sin(now + n) * 2, (4 + n * 5) * u, (3 + n * 3.4) * u, `rgba(${c},${0.28 + n * 0.08})`); } glow(hx + 15, 158, 60, 0.45, c); }
      }); dim(up ? 0.16 : 0.1);
    },
    morning({ now, p }) {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 1, marks: 11 }); mat(CUP, 246, 76); mat(BAKE, 246, 76); person('baker', BAKE, 246, { sit: 1, seat: 12, lean: 0.36, nod: 0.5, h1: [24, -28] }); person('cup', CUP, 246, { sit: 1, seat: 12, lean: 0.3, nod: 0.5, h1: [24, -28] }); const st = Math.abs(p.x - 236) > 1.5 ? now * 5 : null; person('josephp', p.x, STEP(p.x) + (p.x < 326 ? 10 : 0), { face: -1, step: st, h1: [24, -50], h2: [20, -46], nod: st ? 0.1 : 0.22, lean: st ? 0 : 0.14 }); jar(p.x - 25, STEP(p.x) + (p.x < 326 ? 10 : 0) - 34, 0.8); });
    },
    /** 三个人坐在地上说话 */
    talk({ s, now, p, B }) {
      const v = cam(p, now), t = B.at, C = { nod: 0.2, h1: [26, -30] }, Q = { nod: 0.2, h1: [26, -30], lean: 0.1 }, J = { nod: 0.06, h1: [26, -32] }; let up = 0, down = 0;
      if (t.startsWith('很久')) { C.nod = 0; C.h1 = [30, -44]; Q.nod = 0.05; up = 1; } if (t.startsWith('梦。')) { up = 2; } if (t.startsWith('他还是')) { J.h1 = [34, -44]; C.nod = 0; Q.nod = 0; }
      if (t.startsWith('约瑟看着')) { C.h1 = [38, -56]; C.nod = 0; J.nod = 0.16; J.h1 = [33, -44]; } if (t.startsWith('再过')) { C.nod = -0.18; C.lean = -0.04; Q.nod = 0; J.h1 = [26, -78]; } if (t.startsWith('酒政看了')) { C.nod = -0.42; C.lean = -0.08; Q.nod = -0.1; }
      if (t.startsWith('约瑟没有站')) { J.nod = 0.42; J.h1 = [24, -28]; C.nod = -0.36; } if (t.startsWith('只是你')) { J.h1 = [40, -40]; J.lean = 0.28; J.nod = -0.04; C.nod = -0.1; C.h1 = [24, -26]; } if (t.startsWith('把我从')) { J.h1 = [-8, -74]; J.nod = -0.1; C.nod = -0.36; }
      if (t.startsWith('在这里我')) { J.h1 = [13, -52]; J.nod = 0.14; C.nod = -0.3; } if (t.startsWith('酒政还')) { C.nod = -0.4; C.lean = -0.06; Q.nod = 0; } if (t.startsWith('膳长一')) { Q.lean = 0.3; Q.nod = -0.05; Q.h1 = [34, -48]; C.nod = -0.36; } if (t.startsWith('讲完')) { Q.nod = -0.04; Q.lean = 0.24; Q.h1 = [30, -40]; C.nod = 0; } if (t.startsWith('约瑟没有马')) { J.nod = 0.5; J.h1 = [22, -28]; }
      if (t.startsWith('膳长的')) { const u = ramp(s, 0.6, 1.8); Q.lean = lerp(0.24, -0.06, u); Q.nod = lerp(0.1, -0.2, u); Q.h1 = [24, -34]; } if (t.startsWith('约瑟把水')) { Q.lean = 0.42; Q.nod = 0.6; Q.h1 = [20, -26]; C.face = 1; C.nod = 0.4; down = 1; }
      wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0.9, marks: 11 }); const bx = down ? BAKE + 20 : BAKE + (is(B, '膳长', '讲完') ? 12 : 0); mat(CUP, 246, 76); mat(BAKE, 246, 76); const br = Math.sin(now * 1.2) * 0.5; person('baker', bx, 246, { sit: 1, seat: 12, breath: br, ...Q }); person('cup', down ? 24 : CUP, 246, { sit: 1, seat: 12, breath: -br, ...C });
        if (up === 1) { person('josephp', 236, 248, { face: -1, h1: [24, -50], h2: [20, -46], nod: 0.22, lean: 0.14 }); jar(211, 214, 0.8); } else if (up === 2) { const u = ramp(s, 0.4, 1.8); person('josephp', 238, 250, { face: -1, sit: 0.45 * u, seat: 30, lean: lerp(0.14, 0.4, u), nod: 0.3, h1: [lerp(24, 34, u), lerp(-50, -26, u)], h2: [lerp(20, 30, u), lerp(-46, -20, u)] }); jar(238 - lerp(25, 36, u), lerp(216, 250, u), 0.8); } else if (down) { person('josephp', 160, 250, { face: -1, sit: 0.45, seat: 30, lean: 0.32, nod: 0.2, h1: [36, -42], h2: [32, -36] }); jar(122, 224, 0.8); } else { mat(236, 248, 76); person('josephp', 236, 248, { face: -1, sit: 1, seat: 12, breath: br, ...J }); jar(276, 246, 0.8); }
      });
    },
    /** 从前的梦：哥哥们的麦捆围着他那一捆下拜，天上是日月和十一颗星 */
    sheaves({ now, p }) {
      const v = cam(p, now); dream(v, now, '255,220,150'); const b = p.bow; lens(v, 0.5, () => { glow(110, 40, 70, 0.7, '255,220,140'); oval(110, 40, 15, 15, '#ffe6a6'); oval(300, 44, 13, 13, '#eef0ff'); oval(306, 40, 11.5, 11.5, '#30306c'); for (let n = 0; n < 11; n++) { const x = 60 + n * 28, y = -4 + Math.sin(n * 1.7) * 12; for (const t of [0, 0.785]) { limb([[x - 6 * Math.cos(t), y - 6 * Math.sin(t)], [x + 6 * Math.cos(t), y + 6 * Math.sin(t)]], '#ffeebd', 1.6); limb([[x + 6 * Math.sin(t), y - 6 * Math.cos(t)], [x - 6 * Math.sin(t), y + 6 * Math.cos(t)]], '#ffeebd', 1.6); } } });
      lens(v, 1, () => { flat(222, '#6a5a6e'); mist(224, now, '255,220,170'); const sheaf = (x, y, k, r) => put(x, y, k, () => { for (let n = -4; n <= 4; n++) { limb([[n * 3.4, 0], [n * 1.6, -30], [n * 5.2, -62]], n % 2 ? '#d8a83e' : '#e6bd58', 4); oval(n * 5.4, -68, 3, 7.4, '#f0cf74', n * 0.08); } limb([[-8, -30], [8, -30]], '#b8433a', 5); }, r);
        for (let n = 0; n < 5; n++) { sheaf(150 - n * 40, 236 + (n % 2) * 10, 0.95, 0.95 * b); sheaf(250 + n * 40, 236 + (n % 2) * 10, 0.95, -0.95 * b); } glow(200, 180, 100, 0.55 * b, '255,226,150'); sheaf(200, 244, 1.5, 0); });
    },
    vine({ now, p }) {
      const v = cam(p, now); dream(v, now, '190,220,170'); lens(v, 1, () => { flat(236, '#33365e'); mist(238, now); vine(p.grow, now); person('cup', 92, 254, { h1: [18, -70], nod: -0.2 }); });
    },
    /** 近看：葡萄挤进杯里 */
    press({ s, now, p }) {
      const v = cam(p, now), sq = Math.sin(now * 2.4) * 1.5; dream(v, now, '220,150,200'); lens(v, 1, () => {
        limb([[90, 20], [170, 44], [330, 30]], '#7a5238', 7); for (const [x, r] of [[110, 0.4], [150, -0.4], [250, 0.5], [300, -0.3]]) leaf(x, 42, 1.4, r + Math.PI, x > 200 ? '#5f9a4a' : '#7cb35a'); grapes(262, 42, 1.3); grapes(126, 46, 1.2);
        limb([[330, 250], [286, 196], [222, 206]], '#f6f0e0', 24); limb([[270, 199], [222, 206]], '#a56b45', 15); limb([[258, 201], [250, 202]], '#f0b451', 16); goblet(208, 226, 2.5, cl(p.fill * 1.1)); oval(226, 208, 9, 13, '#a56b45', 0.2);
        limb([[90, 250], [118, 150], [184, 118]], '#f6f0e0', 24); limb([[134, 142], [190, 116]], '#a56b45', 15); limb([[146, 136], [154, 132]], '#f0b451', 16); grapes(207, 104 + sq * 0.4, 1.25 - 0.1 * Math.abs(sq)); oval(198, 122, 12, 10, '#a56b45', -0.3); for (const u of [0, 8, 16]) limb([[198 + u * 0.7, 112 + u], [212 + u * 0.3, 113 + u]], '#a56b45', 6);
        for (let n = 0; n < 5; n++) { const u = (((now * 0.9 + n / 5) % 1) + 1) % 1; oval(208 + Math.sin(n * 2) * 3, lerp(142, 172, u * u), 2.4, 3.8, `rgba(170,50,100,${1 - u * 0.4})`); }
      });
    },
    /** 讲到递杯，回到牢里：手伸着，是空的 */
    give({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 2.2, 4.4); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0.9, marks: 11 }); mat(CUP, 246, 76); mat(BAKE, 246, 76); person('baker', BAKE, 246, { sit: 1, seat: 12, nod: 0.1, h1: [26, -30] }); person('cup', CUP, 246, { sit: 1, seat: 12, h1: [36, -54], h2: [32, -48], nod: 0.02 }); const hx = CUP + 36, hy = 192; glow(hx + 6, hy - 10, 50, 0.7 * (1 - u), '255,210,130'); if (u < 0.98) fade(1 - u, () => goblet(hx + 6, hy - 1, 1, 1)); mat(236, 248, 76); person('josephp', 236, 248, { face: -1, sit: 1, seat: 12, h1: [26, -32], nod: 0.12 }); jar(276, 246, 0.8); });
    },
    /** 希伯来人的地方：帐篷、羊，一个空着的位置 */
    home({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 118, 15] }); lens(v, 1, () => { flat(222, '#8f8a5a'); tent(96, 236, 1.3, 0.8); for (const [x, y, k, f] of [[250, 238, 1, 1], [292, 246, 1.1, -1], [338, 236, 0.95, 1], [222, 256, 1.1, 1]]) sheep(x, y, k, now, '#f2ead9', f, 0.7); person('jacobold', 178, 246, { h1: [18, -62], nod: 0.06 }); S.staff(196, 246, 76, 1); S.bush(420, 236, 1.2, '#5f7a52'); }); dim(0.08);
    },
    basket({ now, p }) {
      const v = cam(p, now), b = p.bird; dream(v, now, '255,210,150'); lens(v, 1, () => {
        flat(236, '#33365e'); mist(238, now); person('baker', 200, 258, { step: now * 2.4, h1: [16, -118], h2: [-8, -114] }); const w = Math.sin(now * 2.4) * 1.4; basket(203, 156 + 1, 1); basket(203 + w * 0.5, 126, 0.95); basket(203 + w, 97, 0.9, 1);
        for (const [dx, dy, f, d] of [[-40, 62, 1, 0], [34, 58, -1, 0.25], [4, 46, 1, 0.5], [70, 76, -1, 0.7]]) { const u = ramp(b, d * 0.6, 0.45 + d * 0.55), tx = 203 + dx, ty = dy + (u > 0.96 ? Math.abs(Math.sin(now * 5 + d * 9)) * 3 : 0); bird(lerp(tx - f * 260, tx, u), lerp(ty - 90, ty, u), 0.95, now + d, f, u < 0.96 || d === 0.7 ? 1 : 0); }
      });
    },
    post: stake(0), postday: stake(1),
    /** 牢门开了，两个人走上去 */
    stairs({ now, p }) {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 1, open: 1, marks: 13 }); const a = lerp(250, 424, p.u), b = a - 52, st = p.u < 0.98 ? now * 4 : null; person('cup', a, STEP(a) + (a < 324 ? 6 : 0), { step: st, nod: -0.08 }); person('baker', b, STEP(b) + (b < 324 ? 6 : 0), { step: st === null ? null : st + 2, nod: 0.05 }); person('guard', 468, 139, { face: -1, k: 0.98, h1: [16, -58] }); person('josephp', 262, 252, { nod: -0.28, h1: [15, -46] }); });
    },
    feast: banquet, party: banquet,
    wait({ now, p }) {
      const v = cam(p, now); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: 0.12, marks: 13 }); person('josephp', 296, 248, { sit: 1, seat: 16, nod: -0.42, lean: -0.02, h1: [24, -32], breath: Math.sin(now * 1.2) * 0.6 }); }); dim(0.16);
    },
    late({ now, p, B }) {
      const v = cam(p, now), full = is(B, '墙上'); wash(['#3a2f40', '#3a2f40']); lens(v, 1, () => { cell(now, { day: full ? 0.5 + 0.5 * Math.sin(now * 1.6) : 0.3, marks: p.n }); if (full) person('josephp', 250, 248, { sit: 1, seat: 12, face: -1, h1: [24, -30], nod: 0.1 }); else person('josephp', 160, 236, { face: -1, h1: [18, -115 + Math.sin(now * 5) * 3], nod: -0.24 }); }); dim(full ? 0.08 : 0.14);
    },
    /** 河边的王宫，夜里只有一扇窗亮着 */
    palace({ s, now, p }) {
      const v = cam(p, now), on = ramp(s, 2, 4.5); sky('night', v, now, { sun: [330, 10, 14], hills: ['#262c58', '#1e2448'], y: 190 }); lens(v, 1, () => {
        flat(204, '#2a2f56'); box(60, 74, 300, 134, '#4a4a78'); box(52, 64, 316, 12, '#6a5a80'); box(130, 14, 150, 62, '#52527f'); box(122, 5, 166, 11, '#6a5a80'); for (let n = 0; n < 15; n++) poly([[62 + n * 20, 92], [72 + n * 20, 80], [82 + n * 20, 92]], n % 2 ? '#3f6f8a' : '#8a6a5a'); for (const x of [84, 124, 286, 326]) box(x, 116, 20, 26, '#23244a', 1); for (const x of [150, 246]) box(x, 34, 16, 22, '#23244a', 1); box(182, 126, 56, 82, '#23244a'); for (const x of [174, 238]) box(x, 118, 10, 90, '#3f6f8a');
        box(196, 32, 22, 26, `rgb(${Math.round(lerp(35, 255, on))},${Math.round(lerp(36, 207, on))},${Math.round(lerp(74, 130, on))})`, 1); glow(207, 45, 90, 0.75 * on, '255,200,120'); palm(20, 212, 1.2, now); palm(410, 212, 1.3, now); palm(446, 214, 1, now);
        box(-1600, 214, 3600, 900, '#1f3a63'); for (let n = 0; n < 22; n++) limb([[-420 + n * 58, 226 + (n % 4) * 12], [-390 + n * 58, 226 + (n % 4) * 12]], 'rgba(140,170,220,.35)', 2); for (let n = 0; n < 7; n++) limb([[207 - 9 + Math.sin(now * 1.6 + n) * 5, 222 + n * 8], [207 + 9 + Math.sin(now * 1.6 + n) * 5, 222 + n * 8]], `rgba(255,206,130,${0.6 * on})`, 2.4); limb([[327, 220], [335, 220]], 'rgba(230,236,255,.5)', 2);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
