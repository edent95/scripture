// 《使徒行传》第 22 章故事版的画面：营房石阶上的申辩、大马士革路上中午的大光、圣殿里听见的话、皮鞭和罗马公民的身份。
// 光照第 1 章：保罗 橙加一粒跟着走的小金光，信主以前（扫罗）暗橙，耶稣 只有金光，亚拿尼亚 沙黄，迦玛列 大一点的淡紫，罗马兵 红（百夫长身边一根葡萄藤棍，千夫长大一号、身边一把短剑），总督 紫。
// 第 9、22、26 章三次讲大马士革路上的事：这一章照保罗自己说的，同行的人看见光、没听见声音。
//
// ── romeProps(K)：第 22–28 章公用的零件（底边中间都在 (x, y)）──
//   fortress(now, { d, open }) 圣殿院子一角的营房：高墙、两座塔、正中一道宽石阶；台阶顶上的平台在 y=150，FS(t) 给出上台阶的路（0 院子 → 1 门口）
//   barrack(now) 营房里面：大石墙、挂着的盾、靠墙的矛，地在 y=196；guard(x, y, now, k) 罗马兵：红光，身边一根矛一面盾；centurion(x, y, now)、tribune(x, y, now)
//   whip(x, y, k, now, sw) 木架上挂着的皮鞭；post(x, y, h, tie) 拴人的石柱和皮带；plate(x, y, k, lit) 刻着公民身份的两片铜牌；wax(x, y, k, lit) 两片涂蜡的木板
//   chained(x, y, now, x0, y0, o) 保罗和他的锁链：链子从 (x0, y0) 垂下来，末端的铁箍放在光旁边的地上；cuff(x, y, k, open) 铁箍
//   noon(now, k) 正午的天；gate2(x, y, k, now) 大马士革：城墙、城门、椰枣树；bag(x, y, k, rot, open) 行囊；bench(x, y, w, h) 木桌
//   seatStage(x, y, k) 审判台：石头台子、三级台阶、上面一把折凳；hall(now, { cloth }) 总督府的大厅，地在 y=190；stand(x, y, h, now) 铜灯架
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ANANIAS, BRONZE, FOE, HOLY, KING, PAUL, PHAR, RND, SAUL, STEPHEN, STONE, WOMAN, WOOD, actsProps } from './acts-1.js';

const FS = (t) => [200 + Math.sin(t * 5) * 6, lerp(262, 146, t)];
export function romeProps(K) {
  const { g, at, ell, fill, ink, light, palm, path, ring, seg } = K;
  const A = actsProps(K), { W, box, colonnade, day, fade, far, ground, haze, house, one, paul, quad, shape, wall, sword, stool, cityGate, village } = A;
  const guard = (x, y, now, k = 1, a = 1) => fade(a, () => { haze(x, y - 22 * k, 30 * k, 26 * k, 0.5, FOE); W.guard(x, y, k, { c: FOE }); });
  const pike = (x, y, now, k = 1, e = 1) => { A.spear(x + e * 11 * k, y, 62 * k, 0); haze(x, y - 20 * k, 26 * k, 20 * k, 0.6, FOE); one(x, y - 20 * k, FOE, 6.2 * k, 1, now); };
  const centurion = (x, y, now, r = 6.2, a = 1) => fade(a, () => { one(x, y, FOE, r, 1, now); path([[x + 13, y + 14], [x + 14, y - 2], [x + 12, y - 12], [x + 15, y - 22]]); ink(WOOD, 1, 2.6); ell(x + 15, y - 23, 2.2, 2.2); fill(`rgb(${WOOD})`); });
  const tribune = (x, y, now, r = 7.6, a = 1) => fade(a, () => { haze(x, y, 40, 30, 0.6, FOE); one(x, y, FOE, r, 1, now); sword(x + 17, y + 6, Math.PI / 2, 0.62); });
  const fortress = (now, { d = 0.5, open = 0.3 } = {}) => {
    day(d); wall(L, -30, 1240, 210, '#29335a', 17); for (const x of [-250, -20, 420, 650]) { wall(x - 34, -70, 68, 250, '#323d62', 17); for (let e = -34; e < 30; e += 15) box(x + e, -80, 9, 10, '#323d62', STONE, 0.9, 1); for (const v of [10, 70]) box(x - 4, v, 8, 18, '#0a1022', GOLD, 0.7, 1); }
    for (const [a, c] of [[L, -54], [14, 118], [284, 386], [454, R]]) colonnade(a, c, 182, 44, 26, 0.9);
    W.door(200, 146, 46, 78, { open, glow: 0.35 + open * 0.6 }); g.fillStyle = '#262d4a'; g.fillRect(L * 2, 180, 2500, 500); seg(L, 180, 90, 180, STONE, 0.8, 1.2); seg(310, 180, R, 180, STONE, 0.8, 1.2); for (let n = 1; n < 6; n++) seg(L, 180 + n * (8 + n * 3), R, 180 + n * (8 + n * 3), STONE, 0.15, 0.8);
    box(132, 144, 136, 9, '#59607c', STONE, 1, 1.3); for (let n = 0; n < 9; n++) box(128 - n * 5, 153 + n * 9, 144 + n * 10, 9.4, n % 2 ? '#3c4666' : '#434d6e', STONE, 0.95, 1.1);
  };
  const shield = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); ell(0, 0, 15, 26); fill('#5c2a2c'); ink(BRONZE, 1, 1.8); ell(0, 0, 10.5, 20); ink(BRONZE, 0.55, 1); ell(0, 0, 4, 5); fill('#b07a3e'); ink('255,226,170', 0.9, 1); });
  const barrack = (now, { torch = 1 } = {}) => { g.fillStyle = '#171e38'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 356, '#242d4c', 20); for (const x of [-330, -250, -170, -90, 490, 570, 650, 730]) shield(x, 96, 1); for (const x of [-290, -210, -130, 530, 610, 690]) A.spear(x, 196, 118, 0.05); g.fillStyle = '#2a2c44'; g.fillRect(L * 2, 196, 2500, 500); seg(L, 196, R, 196, STONE, 0.9, 1.4); for (let n = 1; n < 6; n++) seg(L, 196 + n * (7 + n * 2.4), R, 196 + n * (7 + n * 2.4), STONE, 0.16, 0.8); if (torch) for (const x of [-48, 448]) { box(x - 5, 92, 10, 5, '#4a5170', STONE, 1, 1); A.torch(x, 88, 0.95, now); } };
  const whip = (x, y, k, now, sw = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-26, 26]) { seg(e, 0, e, -92, '90,64,42', 1, 5); seg(e - 1, 0, e - 1, -92, WOOD, 0.9, 1.1); seg(e - 9, 0, e + 9, 0, WOOD, 1, 3.4); } seg(-34, -88, 34, -88, '90,64,42', 1, 6); seg(-34, -90, 34, -90, WOOD, 0.9, 1.2); seg(0, -88, 0, -80, '176,186,212', 1, 2); at(0, -80, Math.sin(now * 1.5) * 0.05 * (1 + sw * 3), () => { box(-2.6, 0, 5.2, 25, '#6a4a30', WOOD, 1, 1.2); for (const v of [5, 11, 17]) seg(-2.6, v, 2.6, v, '236,196,150', 0.9, 1); for (let n = 0; n < 5; n++) { const e = (n - 2) * 5; g.beginPath(); g.moveTo(0, 25); g.quadraticCurveTo(e * 0.5, 42, e + Math.sin(now * 1.5 + n) * 1.4, 64 + (n % 2) * 5); ink('206,150,104', 1, 1.7); for (const q of [0.6, 0.98]) { ell(e * q, 25 + (39 + (n % 2) * 5) * q, 1.5, 1.5); fill('rgb(214,204,190)'); } } }); });
  const post = (x, y, h, tie = 1) => { quad([[x - 12, y], [x - 10, y - h], [x - 4, y - h - 4], [x + 9, y - h - 1], [x + 12, y]], '#5a4028', WOOD, 1, 1.6); for (const [e, a, c] of [[-6, 0.05, 0.9], [0, 0.12, 0.7], [5, 0.02, 0.95]]) seg(x + e, y - h * a - 2, x + e * 0.8, y - h * c, WOOD, 0.45, 1); for (const e of [-20, -9, 13, 22]) { ell(x + e, y + 1, 7, 4.4); fill('#454d68'); ink(STONE, 1, 1); } for (let n = 0; n < 4; n++) { const k = cl(tie * 4 - n); if (k <= 0) continue; const v = y - h * 0.62 + n * 8; g.beginPath(); g.moveTo(x - 11, v); g.quadraticCurveTo(x, v + 6, x - 11 + 22 * k, v + 1); ink('70,44,28', 1, 5); g.beginPath(); g.moveTo(x - 11, v); g.quadraticCurveTo(x, v + 6, x - 11 + 22 * k, v + 1); ink('206,150,104', 1, 2.4); } };
  const glyphs = (x, y, w, rows, gap, c, a, lw = 1.2, done = 1, sd = 0) => { g.beginPath(); for (let r = 0; r < rows; r++) { let u = 0, m = r * 13 + sd; const q = cl(done * rows - r); while (u < w * q - 3) { const [p, z] = RND[(m * 7 + 5) % 230], d = 2.2 + p * 2.6, X = x + u, Y = y + r * gap, h = gap * 0.44, t = Math.floor(z * 5); if (z > 0.14) { if (t === 0) { g.moveTo(X, Y); g.lineTo(X, Y - h); } else if (t === 1) { g.moveTo(X, Y); g.lineTo(X + d / 2, Y - h); g.lineTo(X + d, Y); } else if (t === 2) { g.moveTo(X, Y - h); g.lineTo(X + d / 2, Y); g.lineTo(X + d, Y - h); } else if (t === 3) { g.moveTo(X, Y - h); g.lineTo(X, Y); g.lineTo(X + d, Y); } else { g.moveTo(X, Y - h); g.lineTo(X + d, Y - h); g.moveTo(X + d / 2, Y - h); g.lineTo(X + d / 2, Y); } } u += d + 1.8; m++; } } ink(c, a, lw); };
  const plate = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -30, 80, 56, 0.7 * lit, BRONZE); for (const e of [-1, 1]) { const X = e < 0 ? -42 : 3; box(X, -58, 39, 58, '#7a4e2c', '255,206,140', 1, 1.5); box(X + 3, -55, 33, 52, '#8f6034', '255,206,140', 0.5, 0.8); glyphs(X + 6, -46, 27, 7, 6.6, lit > 0.5 ? '255,236,190' : '236,190,130', 0.95, 1, 1, e < 0 ? 0 : 40); } for (const v of [-46, -12]) { ring(0, v, 4.4, '255,206,140', 1, 1.6); } });
  const wax = (x, y, k, lit = 1, done = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -20, 60, 40, 0.6 * lit); for (const e of [-1, 1]) { const X = e < 0 ? -36 : 2; box(X, -46, 34, 46, '#6a4a30', '236,196,150', 1, 1.5); box(X + 4, -42, 26, 38, '#2a1c1c', '236,196,150', 0.6, 0.9); glyphs(X + 7, -36, 20, 7, 5, '255,232,176', 0.95, 1, done, e < 0 ? 70 : 110); } for (const v of [-36, -10]) seg(-3, v, 3, v, '206,150,104', 1, 2); });
  const cuff = (x, y, k = 1, open = 0) => { g.beginPath(); g.ellipse(x, y, 9 * k, 4.6 * k, 0, 0.35 + open * 0.9, TAU + 0.1); ink('70,78,104', 1, 5 * k); g.beginPath(); g.ellipse(x, y, 9 * k, 4.6 * k, 0, 0.35 + open * 0.9, TAU + 0.1); ink('196,206,230', 1, 2.6 * k); };
  const chained = (x, y, now, x0, y0, { r = 7.6, sag = 12, w = 1, side = -1, dy = 14 } = {}) => { const X = x + side * 20; W.chain(x0, y0, X + side * 8, y + dy, sag, { w }); cuff(X, y + dy, w); paul(x, y, now, r); };
  /** 正午：天是亮的 */
  const noon = (now, k = 1) => { K.sky(1 - k); const q = g.createLinearGradient(0, -80, 0, 190); q.addColorStop(0, `rgba(52,84,142,${k})`); q.addColorStop(0.7, `rgba(108,130,168,${k})`); q.addColorStop(1, `rgba(196,176,140,${k})`); g.fillStyle = q; g.fillRect(L * 2, -500, 2500, 760); };
  const gate2 = (x, y, k, now, lit = 0.6) => at(x, y, 0, () => { g.scale(k, k); village(-96, -26, 0.62, lit, now, 0.3); village(96, -26, 0.62, lit, now, 0.7); for (const e of [-130, -64, 70, 126, 158]) palm(e, -24, 62, 0.9); wall(-190, -38, 380, 38, '#4a4a60', 10); for (let e = -188; e < 186; e += 15) box(e, -46, 9, 9, '#4a4a60', STONE, 0.95, 1); cityGate(0, 0, 0.72, now, { lit }); });
  /** 行囊：皮口袋，束口，带一根背绳 */
  const bag = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-9, -24); g.quadraticCurveTo(-30, -20, -24, 2); ink('214,170,120', 1, 2); shape([[-15, 0], [-20, -15, -7, -23], [7, -23], [20, -15, 15, 0], [0, 3, -15, 0]]); g.closePath(); fill('#6e4a2e'); ink('240,196,140', 1, 1.5); shape([[-7, -23], [-11, -31, -3, -30], [0, -33, 4, -30], [11, -31, 7, -23]]); g.closePath(); fill('#7e5836'); ink('240,196,140', 1, 1.2); seg(-7, -23, 7, -23, '255,226,170', 1, 2); seg(-10, -12, 9, -13, '240,196,140', 0.5, 1); });
  /** 叠好放在地上的外衣：几层软布，一边是圆的折边 */
  const cloth = (x, y, k = 1, c = 0) => at(x, y, 0, () => { g.scale(k, k); const [a, b] = [['#5f4f74', '214,196,240'], ['#744f3c', '240,204,160'], ['#44646a', '184,226,220'], ['#6a6240', '236,222,164']][c % 4]; for (let n = 0; n < 3; n++) { const v = -n * 5.4, w = 23 - n * 1.6; shape([[w, v], [-w + 3, v], [-w - 4, v - 1, -w - 3, v - 5.4, -w + 4, v - 5.6], [w - 2, v - 5.2 - n * 0.3], [w + 1, v - 3, w, v]]); g.closePath(); fill(a); ink(b, 1, 1.1); seg(-w + 5, v - 2.8, w - 6, v - 2.6, b, 0.45, 0.8); } });
  const bench = (x, y, w, h) => { for (const e of [-1, 1]) box(x + e * (w / 2 - 12) - 3, y, 6, h, '#4a3428', WOOD, 1, 1.1); box(x - w / 2, y - 6, w, 8, '#6a4a30', WOOD, 1, 1.4); };
  /** 审判台：石头台子、台阶，上面罗马官员坐的折凳 */
  const seatStage = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); box(-66, -34, 132, 34, '#4a5272', STONE, 1, 1.5); box(-72, -40, 144, 8, '#6a718c', STONE, 1, 1.3); for (let n = 1; n < 6; n++) seg(-66 + n * 22, -32, -66 + n * 22, 0, STONE, 0.35, 0.8); for (let n = 0; n < 3; n++) box(-30 - n * 5, -24 + n * 8, 60 + n * 10, 8.3, '#59607c', STONE, 1, 1.1); A.stool(0, -40, 1.15); });
  /** 立着的铜灯架，顶上一盏油灯 */
  const stand = (x, y, h, now, lit = 1) => { seg(x, y - 4, x, y - h, '176,120,62', 1, 3.4); seg(x - 1, y - 4, x - 1, y - h, '255,214,150', 0.8, 1); for (const e of [-1, 0, 1]) seg(x, y - 6, x + e * 11, y + (e ? 2 : 4), '222,160,96', 1, 2.4); for (const q of [0.35, 0.7]) { ell(x, y - h * q, 4, 2); fill('#b07a3e'); ink('255,214,150', 1, 0.9); } ell(x, y - h, 11, 3); fill('#7a5230'); ink('255,214,150', 1, 1.1); A.lamp(x, y - h - 5, now, lit, 0.8); };
  /** 总督府的大厅：柱子、墙上的石板，cloth 1 时挂起紫红的长帷 */
  const hall = (now, { cloth = 0 } = {}) => { g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 350, '#232c50', 24); box(L * 2, 20, 2500, 10, '#59607c', GOLD, 0.8, 1.2); g.fillStyle = '#2c2c4a'; g.fillRect(L * 2, 190, 2500, 500); seg(L, 190, R, 190, STONE, 1, 1.5); for (let n = -10; n < 22; n++) seg(200 + n * 40, 190, 200 + n * 80, 300, STONE, 0.18, 0.9); for (let n = 1; n < 4; n++) seg(L, 190 + n * n * 9, R, 190 + n * n * 9, STONE, 0.18, 0.9); for (const x of [-300, -170, -40, 440, 570, 700]) { box(x - 13, 30, 26, 160, '#46506e', STONE, 1, 1.5); for (const e of [-6, 0, 6]) seg(x + e, 44, x + e, 178, STONE, 0.35, 1); box(x - 19, 30, 38, 11, '#6a718c', GOLD, 0.9, 1.2); box(x - 18, 179, 36, 11, '#59607c', STONE, 1, 1.2); } if (cloth > 0.01) for (const x of [-105, 24, 376, 505]) { const w = 34, h = 118 * cloth; box(x - w - 5, 34, w * 2 + 10, 5, '#8a6c38', GOLD, 1, 1); shape([[x - w, 38], [x + w, 38], [x + w + 3, 38 + h * 0.6, x + w - 2, 38 + h], [x + w * 0.5, 42 + h, x, 38 + h], [x - w * 0.5, 42 + h, x - w + 2, 38 + h], [x - w - 3, 38 + h * 0.6, x - w, 38]]); g.closePath(); fill('#5a2a56'); ink('226,170,220', 1, 1.2); for (let n = 1; n < 6; n++) seg(x - w + (n * w) / 3, 40, x - w + (n * w) / 3 + Math.sin(n) * 2, 36 + h, '226,170,220', 0.4, 1.2); seg(x - w + 1, 32 + h, x + w - 1, 32 + h, GOLD, 1, 2); } };
  return { ...A, FS, bag, barrack, bench, centurion, chained, cloth, cuff, fortress, gate2, glyphs, guard, hall, noon, pike, plate, post, seatStage, shield, stand, tribune, wax, whip };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('身上锁着两条铁链', 'steps', 7),
  b('更安静了', 'hush', 6.5),
  b('在迦玛列门下，按着', 'school', 7.5),
  b('他迫害过这道路', 'hunt', 8),
  b('他还从他们那里领了信', 'letters', 7),
  b('忽然有大光从天上', 'light', 7),
  b('我倒在地上', 'fall', 7.5),
  b('就是你迫害的那一位', 'who', 7),
  b('和他一起赶路的人', 'others', 6.5),
  b('起来，进大马士革去', 'rise', 7),
  b('同行的人牵着他的手', 'led', 7.5),
  b('都称赞他', 'street', 7),
  b('就在那一刻，他抬起头', 'see', 7),
  b('把你的罪洗去', 'wash', 7),
  b('赶快，立刻离开耶路撒冷', 'temple', 7),
  b('替杀他的人看守衣服', 'cloaks', 7),
  b('派你到远方的外族人那里去', 'faraway', 8),
  b('把尘土扬向空中', 'dust', 7),
  b('吩咐用鞭子拷问他', 'whip', 7),
  b('士兵刚用皮带把他绑好', 'strap', 7),
  b('你要做什么', 'report', 7),
  b('花了一大笔钱', 'bought', 7),
  b('我生来就是', 'born', 7),
  b('立刻离开了他', 'leave', 7),
  b('就给他松了绑', 'free', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const MOB = Array.from({ length: 64 }, (_, n) => { const [a, c, d] = RND[n + 60]; return [L + 20 + ((n * 0.618 + a * 0.1) % 1) * 1200, 238 + c * 26, d * 9]; });
const NEARMOB = [[70, 246], [96, 258], [122, 248], [142, 262], [258, 262], [282, 250], [306, 260], [330, 246], [350, 262], [46, 260], [20, 248], [376, 252], [170, 268], [232, 268], [108, 236], [296, 238], [60, 232], [340, 234]];

const sets = (K) => {
  const A = romeProps(K), { g, at, coil, ell, fill, hills, ink, light, moon, path, ring, seg, sky, water } = K;
  const { W, angel, bag, barrack, bench, beams, box, centurion, chained, cloth, council, crowd, cuff, pike, curve, day, fade, far, fold, fortress, gate2, ground, guard, haze, hollow, house, jerusalem, lamp, mat, noon, olive, one, paul, pile, plate, pool = A.pool, post, prints, quad, road, rope, scroll, shape, snuff, stand, stones, temple, tribune, village, wall, wax, whip } = A;
  const saul = (x, y, now, r = 6.8, a = 1) => one(x, y, SAUL, r, a, now);
  const mob = (now, heat = 0, still = 1) => { [...MOB.filter(([x]) => x < 10 || x > 390), ...NEARMOB].forEach(([x, y], n) => { const j = (1 - still) * 4, dx = Math.sin(now * 6 + n * 2) * j, dy = Math.cos(now * 5 + n) * j; if (heat > 0.02) haze(x, y, 18, 14, 0.5 * heat, FOE); light(x + dx, y + dy, 4.6, n % 6 === 2 ? PHAR : LAMP, 1); }); };
  /** 大马士革路：正午，路从左边过来，城在右边远处 */
  const dam = (now, k = 1) => { noon(now, 0.9 * k); hills(150, L, R, 0.7); g.fillStyle = '#5c5648'; g.fillRect(L * 2, 149, 2500, 500); for (let n = 1; n < 9; n++) seg(L, 150 + n * n * 1.7, R, 150 + n * n * 1.7, '236,214,170', 0.16, 0.8); gate2(330, 162, 0.5, now, 0.5); road(DR, 34, 9, 1); for (const [x, y, q] of [[60, 178, 1], [20, 252, 1.4], [270, 212, 1], [370, 236, 1.5], [-80, 200, 1.2], [470, 214, 1.4], [560, 190, 1]]) A.stone(x, y, q, Math.round(x + 90)); };
  const DR = curve([-120, 262], [90, 262], [210, 208], [328, 163]);
  const blaze = (x, y, now, k) => { if (k <= 0.01) return; const q = g.createRadialGradient(x, y - 120, 0, x, y - 60, 300); q.addColorStop(0, `rgba(255,250,232,${0.98 * k})`); q.addColorStop(0.35, `rgba(255,240,196,${0.72 * k})`); q.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = q; g.fillRect(L * 2, -500, 2500, 1200); };
  const voiceTo = (x, y, now, k, c = '255,250,226') => { for (let n = 0; n < 16; n++) { const t = (now * 0.2 + n / 16) % 1; if (t > k) continue; ell(x + Math.sin(t * 9 + n) * 7 * (1 - t), lerp(-30, y - 12, t), 2.4, 2.4); fill(`rgba(${c},${Math.sin(Math.PI * t)})`); } };
  return {
    steps({ s, now }) {
      // 他站在台阶上，两边各一条铁链；摆摆手，底下的人慢慢静下来
      const q = ramp(s, 2, 6); const c = ramp(s, 0, 2.6), dy = -30 * (1 - c); fortress(now, { open: 0.9 - 0.6 * c }); g.save(); g.translate(0, dy); pike(132, 214, now, 0.95, -1); guard(268, 214, now, 0.95); const [x, y] = [200, 186]; W.chain(146, 196, 176, 203, 9); W.chain(254, 196, 224, 203, 9); cuff(182, 203); cuff(218, 203); haze(x, y, 60, 40, 0.8, PAUL); paul(x, y, now, 8.6); g.restore(); mob(now, 1 - q, q);
      for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 20]; ell(40 + a * 320, 246 - ((now * 0.1 + c) % 1) * 60, 14, 6); fill(`rgba(190,166,130,${0.14 * (1 - q)})`); }
    },
    hush({ s, now }) {
      // 近看：台阶一级级下去，话落到每一个人那里，他们一个个亮起来不动了
      const k = ramp(s, 0.4, 5); day(0.45); wall(L, -160, 1240, 260, '#29335a', 24); W.door(60, 100, 80, 140, { open: 0.3, glow: 0.6 }); for (let n = 0; n < 8; n++) box(L * 2, 100 + n * 21 - n * 0.5, 2500, 22, n % 2 ? '#38425f' : '#414b6c', STONE, 0.9, 1.3); haze(90, 112, 90, 60, 0.8, PAUL); W.chain(-40, 70, 62, 130, 14, { w: 1.3 }); cuff(74, 130, 1.3); paul(90, 108, now, 11); 
      const P = [[150, 172], [188, 194], [222, 168], [256, 196], [290, 174], [326, 200], [360, 178], [170, 226], [214, 236], [260, 230], [304, 238], [348, 228], [130, 214], [390, 216], [96, 240], [440, 190], [500, 214], [560, 186], [620, 220], [700, 200], [20, 228], [-60, 214], [-140, 236], [-240, 216], [-340, 230]];
      P.forEach(([x, y], n) => { const d = cl(Math.hypot(x - 90, y - 108) / 330), q = ramp(k, d * 0.75, d * 0.75 + 0.25); for (let m = 0; m < 4; m++) { const t = (now * 0.24 + m / 4 + n * 0.13) % 1; if (t < k * 1.4 - d * 0.4) { ell(lerp(98, x, t), lerp(106, y, t) - Math.sin(Math.PI * t) * 26, 1.9, 1.9); fill(`rgba(255,220,160,${0.85 * Math.sin(Math.PI * t)})`); } } haze(x, y, 34, 24, 0.7 * q, LAMP); light(x + Math.sin(now * 7 + n) * 3 * (1 - q), y, lerp(5, 7, q), n % 6 === 2 ? PHAR : LAMP, lerp(0.6, 1, q)); });
    },
    school({ s, now }) {
      // 从海边的大数，到耶路撒冷，坐在老师面前的书卷旁边
      const k = ramp(s, 0.2, 4.2), r = ramp(s, 3.6, 7); sky(1); g.save(); g.beginPath(); g.rect(L * 2, 140, L * -2 + 96, 400); g.clip(); water(0, 7, 0.04, 158); g.restore(); far(150, 0.7); shape([[L, 178], [40, 172, 96, 186], [150, 200, 150, 320], [L, 320]]); g.closePath(); fill('#1b2644'); ink(PALE, 0.7, 1.2); g.save(); g.beginPath(); g.rect(-60, 80, 150, 70); g.restore(); g.fillStyle = '#17203c'; W.voyage(-20, 160, 0.4, now, 0.6); village(44, 186, 0.44, 1, now, 0.1);
      box(158, 56, 236, 150, '#262f52', STONE, 1, 2); box(150, 46, 252, 12, '#59607c', STONE, 1, 1.4); for (const x of [168, 376]) box(x, 58, 12, 148, '#46506e', STONE, 1, 1.2); box(150, 204, 252, 100, '#2c2c46', STONE, 1, 1.4); lamp(214, 92, now, 1, 1.1); box(196, 98, 46, 5, '#5a4430', WOOD, 1, 1); mat(262, 248, 96); scroll(296, 150, 118, 62, r, 1, 4); haze(328, 208, 46, 34, 0.8, PHAR); one(328, 208, PHAR, 9.4, 1, now); for (const [x, y] of [[214, 222], [238, 236], [274, 240], [304, 234]]) one(x, y, LAMP, 5, 1, now);
      const P = curve([48, 198], [70, 262], [140, 262], [262, 220]); prints(P, k, SAUL, 1.3, 0.05); const [x, y] = P(k); saul(x, y - 8, now, lerp(4.6, 7.4, k));
    },
    hunt({ s, now }) {
      // 一家家的灯灭了，男的女的都被带走，关进监牢
      sky(1); far(150, 0.7); ground(158, '#171e3a'); const X = [30, 112, 194]; X.forEach((x, n) => house(x, 206, 0.78, now, { stair: 0, lit: 1 - ramp(s, 0.4 + n * 1.3, 1.4 + n * 1.3) })); for (const x of [-120, -220, -330]) house(x, 206, 0.8, now, { stair: 0, lit: 0 });
      box(276, 96, 560, 130, '#2b3458', STONE, 1, 1.8); box(268, 86, 580, 12, '#4a5170', STONE, 1, 1.4); for (let v = 112; v < 220; v += 16) seg(276, v, R, v, STONE, 0.18, 0.8); W.door(300, 226, 32, 78, { open: 0.5 }); box(330, 128, 60, 52, '#070b18', STONE, 1, 2); 
      const G = [[30, 0], [112, 1], [194, 2]]; G.forEach(([x, n]) => [0, 1].forEach((m) => { const t = ramp(s, 0.8 + n * 1.3 + m * 0.4, 3.6 + n * 1.25 + m * 0.4), c = m ? WOMAN : LAMP; if (t <= 0) return; const q = cl(t / 0.8), tx = 342 + n * 18, ty = 146 + m * 18; const px = t < 0.8 ? lerp(x, 300, q) : lerp(300, tx, (t - 0.8) / 0.2), py = t < 0.8 ? 226 + Math.sin(q * Math.PI) * 14 : lerp(226, ty, (t - 0.8) / 0.2); light(px, py, t < 1 ? 5.2 : 4.4, c, t < 1 ? 1 : 0.8); if (t < 0.8 && m === 0) { rope([[px - 16, py + 9], [px - 4, py + 12], [px + 14, py + 8]], 2); } })); for (const e of [342, 354, 366, 378]) seg(e, 128, e, 180, '196,206,230', 1, 2);
      const u = lerp(60, 262, ramp(s, 0.4, 6)); haze(u, 244, 50, 30, 0.6, SAUL); saul(u, 244, now, 7.8); coil(u + 22, 256, 9, 1);
    },
    letters({ s, now }) {
      // 大祭司那里递下来的信，装进行囊；囊边还有一捆绳子
      const k = ramp(s, 0.6, 3.4), t = ramp(s, 4, 7); A.colonnade(L, R, 0, 1); g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 336, '#20294a', 20); for (const x of [-220, -90, 470, 600]) { box(x - 11, -200, 22, 376, '#39425f', STONE, 1, 1.4); box(x - 16, 166, 32, 10, '#4a5170', STONE, 1, 1.2); } g.fillStyle = '#2a2a48'; g.fillRect(L * 2, 176, 2500, 500); seg(L, 176, R, 176, STONE, 0.9, 1.3);
      box(26, 150, 170, 34, '#434d6e', STONE, 1, 1.5); box(18, 142, 186, 9, '#59607c', STONE, 1, 1.2); one(70, 128, PHAR, 7, 1, now); one(112, 122, PHAR, 9, 1, now); one(154, 128, PHAR, 7, 1, now); A.stand?.(8, 226, 100, now); 
      W.door(362, 214, 50, 112, { open: 0.2 + 0.7 * t, glow: 0.3 + 0.6 * t }); const bx = lerp(268, 330, t), by = 246; saul(bx + 30, by - 14, now, 8.4); coil(bx + 4 - 36, by + 4, 12, 1); bag(bx, by, 1.15); for (const n of [0, 1]) { const q = ramp(s, 0.6 + n * 1.2, 2.6 + n * 1.2); const x = lerp(128 + n * 18, bx + (n ? 3 : -3), q), y = lerp(126, by - 40 + n * 3, q) - Math.sin(Math.PI * q) * 30; W.letter(x, y, 40, lerp(0, -1.35 + n * 0.4, q), 0.95); } bag(bx, by, 1.15);
    },
    light({ s, now }) {
      const k = ramp(s, 2.8, 4.6), t = 0.18 + 0.36 * ramp(s, 0, 3.4); dam(now); { const x = 200, y = 26; haze(x, y, 60, 50, 0.9, '255,244,210'); ell(x, y, 11, 11); fill('#fff2c8'); } blaze(208, 150, now, k); beams(208, 20, k, 34, 120, 26, '255,250,226');
      const [x, y] = DR(t); prints(DR, t, '255,226,170', 1.3, 0.03, 0.05); [[-26, 10], [-44, -4], [-62, 12]].forEach(([dx, dy], n) => one(x + dx, y + dy - 8, LAMP, 5.4, 1, now)); bag(x - 34, y + 22, 0.62); haze(x, y - 8, 40, 30, 0.7, SAUL); saul(x, y - 8, now, 8);
    },
    fall({ s, now }) {
      // 他倒在地上；行囊翻了，信和绳子滚在路边；声音从光里下来
      const k = ramp(s, 0.2, 1.8), v = ramp(s, 1.6, 4.6); dam(now); blaze(230, 160, now, 0.85); beams(230, 4, 1, 20, 90 + Math.sin(now) * 6, 26, '255,252,236');  at(150, 244, 0, () => bag(0, 0, 1.3, -1.35 * k)); W.letter(lerp(140, 118, k), lerp(230, 262, k), 36, 0.3 + k * 3, 1); W.letter(lerp(140, 182, k), lerp(230, 262, k), 36, -0.2 - k * 2.8, 1); coil(82, 248, 13, 1); voiceTo(230, 236, now, v); saul(230, lerp(206, 240, k), now, lerp(8, 6.4, k), lerp(1, 0.75, k)); for (let n = 0; n < 6; n++) { const q = ramp(s, 0.4, 2.4), [a, c] = RND[n + 11]; ell(230 + (a - 0.5) * 100 * q, 246 - c * 16 * q, 12 * q, 5 * q); fill(`rgba(226,200,150,${0.3 * (1 - q)})`); }
    },
    who({ s, now }) {
      // 光走近：整个是金色，照着他要去抓的那些灯
      const k = ramp(s, 0.4, 4.4); dam(now, 0.55); blaze(200, 170, now, 0.45); haze(200, 70, 260, 170, 1); beams(200, 78, 1, 26, lerp(44, 110, k), 34, '255,240,196'); light(200, 78, lerp(9, 19, k), GOLD, 1);
       saul(200, 236, now, 6.6); W.letter(148, 254, 36, 0.25, 1); coil(258, 252, 13, 1); voiceTo(200, 230, now, 1, '255,226,150');
      [[44, 206], [70, 190], [96, 206], [306, 206], [332, 190], [358, 206]].forEach(([x, y], n) => { const q = ramp(s, 2 + n * 0.3, 3.6 + n * 0.3); if (q <= 0) return; for (let m = 0; m < 11; m++) { const t = m / 11; if (t < q) { ell(lerp(200, x, 0.16 + t * 0.78), lerp(78, y - 4, 0.16 + t * 0.78), 1.7, 1.7); fill('rgba(255,232,170,0.95)'); } } A.lamp(x - 5, y + 4, now, q, 0.95); });
    },
    others({ s, now }) {
      // 光照着所有人；声音只落在一个人那里
      const v = ramp(s, 0.4, 3); dam(now); blaze(230, 140, now, 0.8); beams(230, 6, 1, 20, 84, 24, '255,252,236'); voiceTo(290, 236, now, v); haze(290, 236, 34 * v, 22 * v, v, '255,240,196'); saul(290, 240, now, 6.6);
      const K0 = [[96, 214], [124, 228], [66, 232], [106, 246], [150, 244]]; K0.forEach(([x, y], n) => { const d = Math.sin(cl(s / 5) * Math.PI) * 5 * (n % 2 ? 1 : -1); haze(x, y, 26, 20, 0.8, '255,244,210');  one(x + d, y, LAMP, 6.2, 1, now); }); bag(34, 252, 1.05); bag(160, 266, 0.9, -1.3); quad([[196, 262], [204, 262], [205, 214], [199, 214]], null);
    },
    rise({ s, now }) {
      // 他起来了；通到城门的路一段一段亮
      const k = ramp(s, 0.2, 1.8), t = ramp(s, 1.4, 6.6); dam(now, 0.8); blaze(150, 160, now, 0.35); haze(330, 140, 90, 60, t, GOLD); for (let q = 0.4; q < 0.4 + 0.6 * t; q += 0.028) { const [x, y] = DR(q), w = lerp(13, 3, q); ell(x, y, w, w * 0.32); fill('rgba(255,232,170,0.9)'); } const [x, y] = DR(0.36); saul(x, lerp(y + 6, y - 12, k), now, lerp(6.4, 8, k)); haze(x, y - 12, 50 * k, 34 * k, 0.8 * k); voiceTo(x, y - 14, now, 1); [[54, 224], [30, 240], [74, 246]].forEach(([u, v]) => one(u, v, LAMP, 5.4, 1, now)); W.letter(104, 262, 32, 0.2, 0.9); coil(134, 266, 10, 1);
    },
    led({ s, now }) {
      // 他什么也看不见：他周围一圈是黑的；前后的人挨着他，带他进城门
      const t = ramp(s, 0.2, 6.8), P = curve([-30, 256], [70, 268], [130, 250], [246, 206]); noon(now, 0.5); hills(150, L, R, 0.6); g.fillStyle = '#3f3e44'; g.fillRect(L * 2, 149, 2500, 500); at(250, 204, 0, () => gate2(0, 0, 1.3, now, 0.8)); road(P, 30, 26, 1); const [x, y] = P(0.12 + t * 0.8); prints(P, 0.12 + t * 0.8, LAMP, 1.3, 0.04); 
      for (let n = 5; n > 0; n--) { ell(x, y - 10, n * 7, n * 5.4); fill('rgba(8,12,28,0.16)'); } saul(x, y - 10, now, 6.6, 0.8); one(x + 26, y - 14 - t * 4, LAMP, 6.4, 1, now); one(x - 26, y - 4, LAMP, 5.8, 1, now); one(x - 48, y - 8, LAMP, 5.4, 1, now); for (let n = 0; n < 5; n++) { ell(x + 9 + n * 2.6, y - 11 - n * 0.6, 1.2, 1.2); fill(`rgba(${LAMP},0.95)`); }
    },
    street({ s, now }) {
      // 大马士革的街，每家门口都有人向他问好
      const t = ramp(s, 0.2, 6.6); sky(1); A.K; day(0.4); for (const [x, k] of [[-330, 1], [-210, 1.1], [-90, 1], [30, 1.1], [150, 1], [272, 1.15], [392, 1], [510, 1.1], [630, 1], [750, 1.1]]) house(x, 190, k, now, { stair: x % 4 ? -1 : 0, lit: 0.8, up: x % 3 === 0 }); K.palm(92, 196, 74, 0.9); K.palm(332, 196, 82, 0.9); A.paving?.(190, '#282c46'); const x = lerp(20, 306, t), y = 238; prints((q) => [lerp(-10, 330, q), y + 10 + Math.sin(q * 8) * 2], (x + 10) / 340, ANANIAS, 1.3, 0.04); haze(x, y, 60, 40, 0.8, ANANIAS); one(x, y, ANANIAS, 8.6, 1, now);
      [30, 90, 150, 212, 272, 336, 392].forEach((u, n) => { const q = cl((x - u + 40) / 50), c = 208 + (n % 2) * 6; one(u, c, n % 3 === 1 ? WOMAN : LAMP, lerp(4.6, 6.4, q), lerp(0.55, 1, q), now); for (let m = 0; m < 3; m++) { const w = (now * 0.4 + m / 3) % 1; ell(lerp(u, x, w * 0.8), lerp(c, y - 6, w * 0.8) - Math.sin(Math.PI * w) * 8, 1.7, 1.7); fill(`rgba(${LAMP},${q * (Math.abs(u - x) < 90 ? 1 : 0) * Math.sin(Math.PI * w)})`); } });
    },
    see({ s, now }) {
      // 一屋子都是黑的；忽然看得见：灯、罐子、站在旁边的人
      const k = ramp(s, 1.4, 4); A.room(now, { FY: 200, door: 346, open: 0.8, win: 60, view: () => day(0.9) }); K.jar(24, 212, 38, 1); K.jar(-6, 214, 30, 1); mat(170, 248, 92); box(168, 120, 46, 5, '#5a4430', WOOD, 1, 1.1); lamp(190, 114, now, 1, 1.2); one(246, 222, ANANIAS, 9, 1, now); haze(246, 222, 60, 40, 0.7, ANANIAS);
      { const r = lerp(64, 460, k), q = g.createRadialGradient(168, 226, r * 0.75, 168, 226, r); q.addColorStop(0, 'rgba(5,8,20,0)'); q.addColorStop(1, `rgba(5,8,20,${0.9 * (1 - ramp(s, 3.2, 4.6))})`); g.fillStyle = q; g.fillRect(L * 2, -500, 2500, 1300); } haze(168, 226, 60 * k, 40 * k, k, PAUL); one(168, 226, k > 0.4 ? PAUL : SAUL, lerp(6, 8.6, k), 1, now); if (k > 0.5) light(182, 217, 2, GOLD, ramp(k, 0.5, 1));
    },
    wash({ s, now }) {
      // 石阶下到水里，他下去，暗色从身上散进水里，上来是干净的
      const d = ramp(s, 0.4, 2.8), u = ramp(s, 4, 6.6); g.fillStyle = '#1b2341'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 310, '#242e50', 20); box(270, 56, 40, 30, 'rgba(255,226,158,0.8)', GOLD, 1, 1.5); haze(290, 74, 110, 80, 0.6); for (let n = 0; n < 7; n++) box(L * 2, 150 + n * 9, 850 + 100 + n * 24, 9.4, n % 2 ? '#3c4666' : '#454f70', STONE, 0.95, 1.1); g.save(); g.beginPath(); shape([[114, 172], [R * 2, 172], [R * 2, 500], [114, 500]]); g.closePath(); g.clip(); A.pool(176, now, '#275089', 0.6); g.restore(); seg(114, 150, 114, 176, STONE, 0.8, 1.2); 
      const x = lerp(lerp(60, 200, d), 118, u), y = lerp(lerp(140, 214, d), 156, u); for (let n = 0; n < 14; n++) { const q = ramp(s, 2.2 + n * 0.08, 5.4 + n * 0.08), [a, c] = RND[n + 9]; if (q > 0 && q < 1) { ell(200 + (a - 0.5) * 190 * q, 214 + (c - 0.3) * 60 * q, 13 * q + 3, 4 * q + 1.4); fill(`rgba(70,30,30,${0.6 * (1 - q)})`); } } for (let n = 0; n < 4; n++) { const q = (now * 0.25 + n / 4) % 1; ell(200, 216, 14 + q * 74, 4 + q * 16); ink(LAMP, 0.7 * (1 - q) * d, 1.2); } haze(x, y, 70 * u, 50 * u, u); one(x, y, u > 0.05 ? PAUL : SAUL, 8.4, 1, now); if (u > 0.3) light(x + 14, y - 9, 2.1, GOLD, u); one(44, 134, ANANIAS, 8, 1, now);
    },
    temple({ s, now }) {
      // 圣殿里祷告，光来了；殿门外那条出城的路亮起来
      const k = ramp(s, 0.2, 2.6), t = ramp(s, 3, 7); A.court(now, { day: 0.2 }); haze(150, 60, 150, 130, k); beams(150, 70, k, 16, 60, 26); light(150, 70, 12 * k + 0.1, GOLD, k); for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1; ell(150 + Math.sin(q * 8 + n) * 4, lerp(90, 216, q), 2, 2); fill(`rgba(255,232,170,${k * Math.sin(Math.PI * q)})`); } mat(146, 246, 46); paul(150, 228, now, 8.2);
      const P = curve([170, 246], [240, 270], [310, 250], [470, 262]); for (let q = 0; q < t; q += 0.045) { const [x, y] = P(q); ell(x, y, 7, 2.8); fill('rgba(255,226,158,0.85)'); } [[60, 226], [84, 240], [38, 246], [262, 222], [290, 232]].forEach(([x, y], n) => one(x, y, n % 2 ? PHAR : LAMP, 5, 0.9, now));
    },
    cloaks({ s, now }) {
      // 叠在他跟前的外衣；那边石头落下，一点薄荷绿的光灭了
      const k = ramp(s, 1.4, 4.6); day(0.35); A.outside(now, { day: 0.4 }); 
      [[66, 250, 1.5, 0], [122, 256, 1.5, 1], [96, 236, 1.4, 2], [60, 232, 1.4, 3], [94, 220, 1.3, 1]].forEach(([x, y, q, c], n) => { const t = ramp(s, n * 0.35, 0.8 + n * 0.35); fade(t, () => cloth(x + (1 - t) * 40, y, q, c)); }); haze(168, 236, 50, 34, 0.7, SAUL); saul(168, 236, now, 8);
      snuff(326, 226, STEPHEN, 8, k, now); [[272, 206], [262, 236], [300, 252], [358, 250], [384, 226], [362, 204], [312, 196]].forEach(([x, y], n) => { one(x, y, LAMP, 5, 1, now); const q = cl(s / 3 - n * 0.16), u = lerp(x, 326 + (n - 3) * 9, q), v = lerp(y, 240 + (n % 3) * 4, q) - Math.sin(Math.PI * q) * 24; if (q > 0) A.stone(u, v, 0.55, n + 3); });
    },
    faraway({ s, now }) {
      const k = ramp(s, 0.2, 7); sky(1); hills(110, L, R, 0.6); haze(300, 92, 200, 60, 0.6 * k); water(0, 8, 0.05, 124); for (const [x, y, q, d] of [[356, 122, 0.34, 0.9], [262, 118, 0.26, 0.75], [170, 118, 0.22, 0.95], [470, 122, 0.36, 0.95], [70, 120, 0.22, 0.98], [600, 122, 0.36, 1], [-60, 120, 0.25, 0.98]]) { shape([[x - 60 * q * 3, y + 4], [x, y - 40 * q, x + 60 * q * 3, y + 4]]); g.closePath(); fill('#17223f'); const l = ramp(k, d - 0.35, d); haze(x, y - 12, 50 * q * 2, 26, l); for (let n = 0; n < 4; n++) W.tileHouse(x - 48 * q * 1.4 + n * 34 * q * 1.4, y + 2 - (n % 2) * 4, 32 * q * 1.3, 24 * q * 1.3, l); }
      quad([[L * 2, 214], [40, 214], [92, 236], [110, 330], [L * 2, 330]], '#2c3654', STONE, 0.95, 1.4); jerusalem(-6, 220, 0.42, now); const P = curve([70, 214], [150, 212], [230, 180], [340, 132]); for (let q = 0; q < k; q += 0.03) { const [x, y] = P(q); ell(x, y + 6, 2.2, 1.2); fill('rgba(255,232,176,0.85)'); } const [x, y] = P(k); W.voyage(x, y, lerp(0.95, 0.4, k), now, 1); light(x, y - 18 * lerp(1, 0.45, k), lerp(7, 4, k), PAUL, 1); light(x + 10, y - 28 * lerp(1, 0.45, k), 1.8, GOLD, 1);
    },
    dust({ s, now }) {
      // 外衣甩在地上，尘土一捧捧扬起来
      const k = ramp(s, 0.2, 2.4); fortress(now, { open: 0.3 }); haze(200, 230, 330, 70, 0.8 * k, FOE); const u = ramp(s, 2.4, 6.4), v = lerp(214, 158, u); pike(lerp(140, 164, u), v + 22, now, 0.8, -1); guard(lerp(260, 236, u), v + 22, now, 0.8); paul(200, v, now, 7.6); mob(now, k, 1 - k); [[84, 262, 0], [130, 254, 1], [276, 262, 3], [322, 254, 2], [40, 252, 1], [366, 260, 0]].forEach(([x, y, c], n) => { const q = ramp(s, 0.3 + n * 0.3, 1.2 + n * 0.3); fade(q, () => at(x, y, (n % 2 ? 0.2 : -0.2), () => cloth(0, 0, 0.9, c))); });
      for (let n = 0; n < 120; n++) { const [a, c, d] = RND[n % 240], q = (now * (0.28 + d * 0.2) + c) % 1, x0 = -160 + a * 720, x = x0 + (d - 0.5) * 70 * q, y = 250 - Math.sin(Math.PI * q * 0.9) * (70 + c * 90); ell(x, y, 1.6 + d * 2, 1.4 + d * 1.6); fill(`rgba(222,194,146,${0.75 * k * (1 - q * 0.6)})`); } for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 77]; haze(-140 + a * 680 + Math.sin(now * 0.7 + n) * 10, 200 - c * 60, 60, 26, 0.7 * k, '206,176,130'); }
    },
    whip({ s, now }) {
      // 从亮着的门口带进来；屋里等着的是架子上的皮鞭
      const t = ramp(s, 0.2, 5); barrack(now); W.door(60, 196, 66, 122, { open: 0.75, glow: 0.8 }); whip(306, 236, 1.55, now, 1); haze(306, 160, 90, 80, 0.5, FOE); post(204, 224, 92, 0); const x = lerp(64, 150, t); guard(x - 34, 246, now, 0.9); paul(x, 226, now, 8.4); one(352, 246, FOE, 6, 1, now);
    },
    strap({ s, now }) {
      // 皮带一道道绑上去；他说了一句话，手里举着的停住了
      const k = ramp(s, 0.2, 2.8), v = ramp(s, 3.2, 5); barrack(now); post(140, 236, 150, k); haze(140, 150, 80, 80, 0.5, PAUL); paul(176, 216, now, 9.6); A.say(180, 214, -0.12, now, PAUL, v, 96, 16, 0.35); centurion(306, 210, now, 9); haze(306, 210, 60, 44, 0.6 * v, '255,232,176'); one(66, 226, FOE, 6.6, 1, now); one(44, 246, FOE, 6, 1, now); coil(94, 254, 13, 1);
    },
    report({ s, now }) {
      // 百夫长跑上楼，去千夫长那里
      const t = ramp(s, 0.2, 4.4), v = ramp(s, 4.2, 6); barrack(now, { torch: 0 }); box(214, 106, 700, 9, '#59607c', STONE, 1, 1.5); box(214, 115, 700, 82, '#1b2340'); for (let n = 0; n < 9; n++) box(120 + n * 11, 196 - (n + 1) * 10, 12 + (8 - n) * 0 + 94 - n * 11 + 6, 10.4, n % 2 ? '#3c4666' : '#454f70', STONE, 1, 1.1); box(236, 72, 0.1, 0.1); bench(330, 82, 84, 22); lamp(300, 74, now, 1, 0.9); W.letter(334, 70, 30, 0, 0.9); W.letter(352, 68, 26, 0.2, 0.9); A.torch(30, 100, 1, now); 
      const P = (q) => q < 0.35 ? [lerp(40, 116, q / 0.35), 226 - 30 * cl(q / 0.35 - 0.6)] : [lerp(116, 262, (q - 0.35) / 0.65), lerp(214, 90, cl((q - 0.35) / 0.5))]; prints(P, t, FOE, 1.4, 0.05); const [x, y] = P(t); centurion(x, y - 2, now, 7); tribune(390, 88, now, 9); A.say(272, 88, -0.05, now, FOE, v, 92, 12, 0.3); post(330, 262, 62, 1); paul(356, 240, now, 6.8);
    },
    bought({ s, now }) {
      // 一枚枚银钱堆上去，换来刻着公民身份的铜牌
      const k = ramp(s, 0.3, 4.4), p = ramp(s, 3.8, 6); barrack(now); bench(200, 210, 300, 40); haze(130, 196, 70, 40, 0.7 * k); const N = 34; for (let n = 0; n < N; n++) { const q = ramp(k * N, n, n + 3), [a, c] = RND[n + 33], row = n < 13 ? 0 : n < 23 ? 1 : n < 30 ? 2 : 3; if (q > 0) A.coin(120 + (a - 0.5) * (92 - row * 24), 200 - row * 6 - c * 5 - (1 - q) * 70, 8); } fade(p, () => plate(266, 204, 1.35, p)); tribune(200, 240, now, 9.4); paul(330, 240, now, 7.6);
    },
    born({ s, now }) {
      // 他的不用钱买：出生的时候，蜡板上就写上了
      const k = ramp(s, 0.6, 4.6); g.fillStyle = '#1b2341'; A.room(now, { FY: 186, win: 70, view: () => { sky(1); light(70, 92, 2, LAMP, 1); } }); K.jar(24, 200, 40, 1); mat(118, 240, 84); haze(118, 226, 80, 50, 0.8, PAUL); one(118, 226, PAUL, lerp(3, 4.2, k), 1, now); one(76, 214, WOMAN, 6.4, 1, now); one(160, 212, LAMP, 6.8, 1, now); lamp(196, 104, now, 1, 1.1); box(176, 110, 46, 5, '#5a4430', WOOD, 1, 1.1); cloth(66, 250, 0.9, 3);
      bench(286, 206, 130, 40); wax(286, 200, 1.7, 1, k); { const y0 = 200 - 1.7 * lerp(38, 8, k); seg(330, y0, 346, y0 - 24, WOOD, 1, 3); }
    },
    leave({ s, now }) {
      // 皮带松开掉在地上；拿鞭子的人一个个往门外退，鞭子留在架上
      const k = ramp(s, 0.2, 2.6), t = ramp(s, 1, 5.6); barrack(now); W.door(352, 196, 58, 116, { open: 0.7, glow: 0.7 }); post(150, 232, 118, 1 - k); fade(k, () => { for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(112 + n * 8, 246 + n * 4); g.bezierCurveTo(130, 236 + n * 5, 160, 262, 190 - n * 6, 246 + n * 5); ink('206,150,104', 1, 2.8); } }); whip(256, 226, 1.15, now, 0.4); haze(186, 212, 70, 46, 0.8, PAUL); paul(186, 212, now, 9.2); [[92, 226], [112, 246], [226, 244]].forEach(([x, y], n) => { const q = ramp(t, n * 0.12, 0.76 + n * 0.12); one(lerp(x, 350 - n * 7, q), lerp(y, 206 + n * 7, q), FOE, 6, lerp(1, 0.8, q), now); }); tribune(lerp(222, 304, t), 250, now, 8.2);
    },
    free({ s, now }) {
      // 铁箍打开留在后面，他走到半圆石座的当中
      const t = ramp(s, 0.4, 5.6), P = curve([40, 262], [90, 262], [150, 262], [200, 236]); council(now, { come: 1 }); W.chain(-60, 236, 30, 254, 10, { w: 1.2 }); cuff(44, 254, 1.3, ramp(s, 0, 1.4)); prints(P, t, PAUL, 1.3, 0.05); const [x, y] = P(t); haze(x, y - 8, 60, 40, 0.8, PAUL); paul(x, y - 8, now, 8.6); tribune(340, 246, now, 7.6);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
