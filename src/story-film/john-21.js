// 《约翰福音》第 21 章故事版的画面：空了一夜的网、岸上的光、一百五十三条鱼、炭火边的早饭、问了三次、跟在后面的那个门徒。
// 布景和光色照第 18–20 章；拿但业照第 1 章。炭火和第 18 章院子里那一堆是同一个画法：那里说了三次「我不是」，这里问了三次「你爱我吗」。
// 网里的鱼真的画了一百五十三条，数得出来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, JOHN, NATH, RND, STONE, WOOD } from './john-1.js';
import { COAL } from './john-18.js';
import { LEAF, LINEN, passionProps } from './john-19.js';
import { THOMAS } from './john-20.js';

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('提比哩亚海边', 'sea', 7),
  b('另外两个门徒，都在一起', 'seven', 7),
  b('我们也跟你一起去', 'launch', 7),
  b('什么也没有打到', 'night', 8),
  b('耶稣站在岸上', 'dawn', 7),
  b('你们有吃的吗', 'dawn', 6.5, { ask: 1, z: 1 }),
  b('把网撒在船的右边', 'cast', 7),
  b('鱼多得网都拉不上来了', 'cast', 7.5, { full: 1 }),
  b('是主！', 'lord', 6.5),
  b('跳进了湖里', 'swim', 6.5),
  b('拖着那一网鱼', 'tow', 7),
  b('那里有一堆炭火', 'fire', 7),
  b('一共一百五十三条', 'haul', 9),
  b('来吃早饭吧', 'meal', 6.5),
  b('拿起饼给他们', 'meal', 7.5, { give: 1, z: 1 }),
  b('这已经是第三次了', 'third', 7.5),
  b('你爱我比这些更深吗', 'love', 7, { n: 1 }),
  b('你喂养我的小羊', 'lambs', 7),
  b('耶稣第二次问他', 'love', 6, { n: 2 }),
  b('你牧养我的羊', 'flock', 7),
  b('耶稣第三次问他', 'love', 6, { n: 3 }),
  b('彼得心里难过', 'echo', 8),
  b('「你喂养我的羊。」', 'feed', 6.5),
  b('但到你老了', 'gird', 8.5),
  b('使上帝得荣耀', 'follow', 7),
  b('那个门徒跟在后面', 'behind', 6.5),
  b('这个人将来怎样呢', 'behind', 6, { ask: 1, z: 1 }),
  b('跟你有什么相干？你跟从我吧', 'behind', 7, { ask: 1, own: 1 }),
  b('在一同信的弟兄中间传开了', 'rumour', 7),
  b('并且写下这些事的', 'write', 7.5),
  b('就连这世界也装不下', 'world', 9),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { dawn: { ask: 0, z: 0 }, cast: { full: 0 }, meal: { give: 0, z: 0 }, love: { n: 0 }, behind: { ask: 0, own: 0, z: 0 } });

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const T = passionProps(K), { beams, bend, boat, box, coals, cross, curve, dis, fade, far, fish, flowers, ground, haze, house, jerusalem, lake, lamb, lamp, loaf, loved, net, night, olive, one, prints, quad, road, room, rooster, rope, say, scroll, shape, sheep, stone, sun, tomb, tufts, village, wall } = T;
  const gold = (x, y, now, r = 11, a = 1) => { haze(x, y, r * 11, r * 8, a); one(x, y, GOLD, r, a, now); for (const q of [7, 15]) ring(x, y, r + q, GOLD, 0.55 * a, 1.1); };
  const pet = (x, y, now, a = 1, r = 6) => one(x, y, JOHN, r, a, now);
  /** 船上那七个人：彼得、多马、拿但业、那个门徒、另外三个 */
  const who = (n, x, y, now, a = 1, r = 5) => (n === 0 ? pet(x, y, now, a, r + 0.8) : n === 1 ? one(x, y, THOMAS, r, a, now) : n === 2 ? one(x, y, NATH, r, a, now) : n === 3 ? loved(x, y, now, a, r) : dis(x, y, now, a, r - 0.2));
  /** 一条小鱼 */
  const fishlet = (x, y, k, a = 0, n = 0, w = 0) => at(x, y, a, () => { g.scale(k, k); shape([[-8, 0], [-2, -5, 6, -1.4], [9, 0, 6, 1.4], [-2, 5, -8, 0]]); g.closePath(); fill(['#8fa6cc', '#b7c4de', '#7f95bd', '#a9b7cf'][n % 4]); ink('236,242,255', 0.95, 0.8); path([[-7, 0], [-12, -4 + w], [-11, 0], [-12, 4 + w]]); g.closePath(); fill('#8fa6cc'); ink('236,242,255', 0.9, 0.7); ell(5, -0.8, 0.8, 0.8); fill('#10162c'); });
  /** 清早的湖：天色 d 0 夜 … 1 亮；湖面从 y0 起 */
  const water = (y0, now, d) => { sky(1 - d * 0.7); K.dawn(0.1 + 0.8 * d); if (d < 0.6) K.moon(64, 42, 1 - d * 1.6); lake(y0, 330, now); };
  /** 岸：左边或右边的一片沙石滩 */
  const beach = (x, e = -1, top = 188) => { shape([[x, 330], [x - e * 10, 262, x + e * 40, 226], [x + e * 84, top + 4, x + e * 180, top], [x + e * 640, top - 8], [x + e * 640, 330]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.9, 1.6); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 40], X = x + e * (70 + a * 460), Y = top + 24 + c * 60; ell(X, Y, 3 + c * 4, 1.6 + a * 1.4); fill('#5c566a'); ink(STONE, 0.4, 0.7); } };
  /** 炭火上烤着几条鱼，旁边放着饼 */
  const breakfast = (x, y, k, now, lo = 1) => { coals(x, y, k, now, lo); at(x, y, 0, () => { g.scale(k, k); for (const q of [-9, 9]) seg(-34, q - 13, 34, q - 13, '120,88,56', 1, 2.4); for (const [a, c, r] of [[-18, -18, 0.05], [2, -14, -0.06], [21, -18, 0.04]]) fish(a, c, 0.62, 0, r); for (const [a, c] of [[56, 6], [72, 8], [64, -1]]) loaf(a, c, 12); for (let n = 0; n < 3; n++) { const pts = []; for (let v = 0; v <= 1.001; v += 0.1) pts.push([-14 + n * 14 + Math.sin(v * 6 + now + n) * (1 + v * 6), -26 - v * 40]); path(pts); ink('226,214,200', 0.4, 1.4); } }); };
  /** 一百五十三个位置：椭圆里错开排，再各自挪一点 */
  const SPOT = (() => { const P = []; for (let r = -9; r <= 9; r++) for (let c = -16; c <= 16; c++) { const n = P.length, [a, d, e] = RND[(n * 3) % 290]; P.push([(c + (r % 2 ? 0.5 : 0)) * 17 + (a - 0.5) * 6, r * 10.4 + (d - 0.5) * 4, (e - 0.5) * 0.7 + (n % 2 ? Math.PI : 0)]); } return P.sort((p, q) => (p[0] / 150) ** 2 + (p[1] / 52) ** 2 - (q[0] / 150) ** 2 - (q[1] / 52) ** 2).slice(0, 153); })();
  /** 船里伸手的那几个人 */
  const crew = (x, y, k, now, skip = -1) => { for (let n = 0; n < 7; n++) if (n !== skip) who(n, x + (n - 3) * 12 * k, y - 24 * k + (n % 2) * 4 * k, now, 1, 4.6); };

  return {
    sea({ s, now }) {
      const k = ramp(s, 0.2, 6.4); sky(0.8 - 0.3 * k); K.dawn(0.25 + 0.6 * k); T.wild(142, '#1b2546'); lake(142, 330, now); for (const [x, y, z] of [[60, 128, 0.42], [330, 124, 0.38], [-180, 130, 0.42], [560, 128, 0.42]]) village(x, y, z, 1, now); beach(150, -1, 208); for (const [x, y, z] of [[270, 176, 0.5], [352, 196, 0.62], [470, 184, 0.6]]) boat(x, y, z, now); boat(66, 236, 1, now, { dry: 1 }); net(130, 262, 0.9); haze(lerp(-160, 34, k), 200, 150, 90, k); one(lerp(-160, 34, k), 200, GOLD, 9, k, now); prints((u) => [lerp(-190, lerp(-160, 26, k), u), 212], 1, GOLD, 1.1 * k + 0.01, 0.07);
    },
    seven({ s, now }) {
      water(150, now, 0.05); beach(300, -1, 186); boat(240, 208, 1.1, now, { dry: 1 }); net(74, 262, 1.1); [[70, 214], [104, 226], [138, 214], [168, 228], [120, 246], [156, 250], [44, 234]].forEach(([x, y], n) => { const q = ramp(s, n * 0.55, 2 + n * 0.55), X = lerp(x - 170 - n * 10, x, q); if (q > 0) { haze(X, y, 30, 26, 0.7 * q); who(n, X, y, now, q, 6.2); if (q < 1) prints((u) => [lerp(X - 50, X - 8, u), y + 10], 1, LAMP, 0.8, 0.2); } });
    },
    launch({ s, now }) {
      const t = ramp(s, 0, 2.4), out = ramp(s, 3.2, 7); water(150, now, 0); beach(170, -1, 186); const bx = lerp(176, 316, out), by = lerp(226, 204, out), z = lerp(1.25, 0.95, out); if (out > 0.02) for (const e of [-1, 1]) { shape([[bx - 40 * z, by + 6], [bx - 90 * out - 40, by + 10 + e * 5, lerp(bx, 176, out), by + 16 + e * 9]]); ink(LAMP, 0.6 * out, 1.2); } for (let n = 0; n < 7; n++) { const q = n === 0 ? ramp(s, 0, 1.8) : ramp(s, 0.9 + n * 0.25, 3 + n * 0.1), X = lerp(20 + (n % 4) * 22, bx + (n - 3) * 13 * z, q), Y = lerp(216 + (n % 3) * 14, by - 24 * z + (n % 2) * 4, q); who(n, X, Y, now, 1, 5.2); } boat(bx, by, z, now, { dry: out < 0.02 ? 1 : 0 }); if (t < 0) net(60, 250, 1);
    },
    night({ s, now }) {
      // 一整夜：月亮从这头走到那头，网一次次拉上来都是空的
      const k = ramp(s, 0, 7.6), c = (s * 0.42) % 1, up = s > 7.2 ? 1 : Math.sin(Math.PI * c); sky(1); K.moon(lerp(40, 366, k), 84 - Math.sin(Math.PI * k) * 52, 1); lake(150, 330, now); boat(168, 212, 1.5, now); crew(168, 208, 1.4, now); const nx = 296, y0 = 186, y1 = lerp(292, 226, up); for (const e of [-1, 1]) { shape([[236, 184], [264, 172, nx + e * 30, y0 + 6]]); ink(LINEN, 0.9, 1.4); } g.save(); shape([[nx - 32, y0 + 6], [nx, y0 - 2, nx + 32, y0 + 6], [nx + 40, (y0 + y1) / 2, nx + 14, y1], [nx, y1 + 8, nx - 14, y1], [nx - 40, (y0 + y1) / 2, nx - 32, y0 + 6]]); g.closePath(); ink('236,216,170', 1, 1.6); g.clip(); for (let n = -8; n < 12; n++) { seg(nx - 70 + n * 11, y0 - 10, nx - 20 + n * 11, y1 + 10, '236,216,170', 0.7, 0.9); seg(nx + 70 - n * 11, y0 - 10, nx + 20 - n * 11, y1 + 10, '236,216,170', 0.7, 0.9); } g.restore(); for (let n = 0; n < 5; n++) { const q = (now * 0.8 + n / 5) % 1; ell(nx - 12 + n * 6, y1 + 8 + q * 14, 1.4, 2.2); fill(`rgba(170,210,250,${(1 - q) * up})`); }
    },
    dawn({ s, now, p, B }) {
      push(p.z, 286, 190, 1.85); const k = B.p.ask ? 1 : ramp(s, 0.2, 5.6), q = p.ask; water(150, now, 0.35 + 0.4 * k); beach(170, -1, 184); const jx = 74, jy = 200; haze(jx, jy, 130 * k, 80 * k, 0.9 * k); one(jx, jy, GOLD, 9, k * 0.85, now); haze(jx, jy, 40, 34, (1 - q) * k * 0.7, '170,190,226'); ring(jx, jy, 17, '190,206,236', 0.5 * k, 1.2); boat(308, 208, 1.05, now); crew(308, 205, 1, now); if (q > 0.01) { for (let n = 0; n < 16; n++) { const u = (now * 0.16 + n / 16) % 1; ell(lerp(jx + 16, 250, u), lerp(jy - 4, 184, u) - Math.sin(Math.PI * u) * 22, 2.2, 2.2); fill(`rgba(${GOLD},${q * Math.sin(Math.PI * u)})`); } const w = ramp(s, 2.6, 4.6); fade(q * w, () => { haze(262, 176, 46, 34, 0.8); at(242, 190, -0.75, () => { g.scale(0.62, 0.62); shape([[-32, -14], [-28, 14, 0, 16], [28, 14, 32, -14]]); g.closePath(); fill('#6e5232'); ink('236,196,140', 1, 1.6); for (const y of [-6, 1, 8]) seg(-30 + (y + 6) * 0.3, y, 30 - (y + 6) * 0.3, y, '236,196,140', 0.5, 1); ell(0, -14, 32, 8); fill('#1a120c'); ink('236,196,140', 1, 1.6); }); }); } // 空空的鱼篓
    },
    cast({ s, now, p, B }) {
      const f = B.p.full ? ramp(s, 0.2, 5.4) : 0, k = B.p.full ? 1 : ramp(s, 0.8, 3.2), tilt = f * 0.1, dp = B.p.full ? 1 : ramp(s, 3, 5.4); water(136, now, 0.7); const bx = 120, by = 196; haze(-20, 150, 90, 50, 0.8); one(-14, 146, GOLD, 5, 0.9, now);
      const nx = lerp(170, 286, k), ny = 176 - Math.sin(Math.PI * k) * 50 * (1 - dp) + dp * 14; // 网从船的右边撒出去，沉下去，鱼从四面八方游进来
      if (dp > 0) { g.fillStyle = `rgba(16,40,76,${0.5 * dp})`; g.fillRect(L, 196, R - L, 500); } const W = lerp(24, 82, k), D = lerp(10, 74, dp), S = () => { shape([[nx - W, ny], [nx, ny - 9, nx + W, ny], [nx + W * 1.05, ny + D * 0.7, nx + W * 0.4, ny + D], [nx, ny + D + 9, nx - W * 0.4, ny + D], [nx - W * 1.05, ny + D * 0.7, nx - W, ny]]); g.closePath(); }; S(); fill('rgba(60,52,44,0.45)'); for (let n = 0; n < 84; n++) { const [a, c, d] = RND[n + 60], q = cl(f * 1.5 - d * 0.5), tx = nx + (a - 0.5) * W * 1.6 * (1 - Math.abs(c - 0.4) * 0.5), ty = ny + 8 + c * (D - 8), sx = nx + (a < 0.5 ? -1 : 1) * (170 + a * 160), sy = 226 + c * 60, w = 2.4 * Math.sin(now * 5 + n); if (!B.p.full) { if (n < 16) fishlet(sx + Math.sin(now * 0.5 + n) * 20, sy, 0.8, a < 0.5 ? 0 : Math.PI, n, w); continue; } fishlet(lerp(sx, tx, q), lerp(sy, ty, q) + Math.sin(now * 3 + n) * 1.4 * q, 0.95, (a < 0.5 ? 0 : Math.PI) + (d - 0.5) * 0.9 * q, n, w); } g.save(); S(); ink('236,216,170', 1, 1.8); g.clip(); for (let n = -14; n < 15; n++) { seg(nx + n * 13 - 40, ny - 14, nx + n * 13 + 40, ny + D + 14, '236,216,170', 0.55, 0.8); seg(nx + n * 13 + 40, ny - 14, nx + n * 13 - 40, ny + D + 14, '236,216,170', 0.55, 0.8); } g.restore(); g.save(); g.translate(bx, by); g.rotate(tilt); g.translate(-bx, -by); boat(bx, by, 1.45, now); crew(bx, by - 4, 1.4, now); g.restore(); for (const e of [0, 1]) rope(bend([bx + 74, by - 22 + tilt * 60 + e * 8], [lerp(bx + 90, nx - W * 0.7, 0.5), lerp(by, ny, 0.5) + 10 * (1 - f)], [nx - W + e * 26, ny]), 2.6, k);
    },
    lord({ s, now }) {
      const k = ramp(s, 0.4, 2.8), w = ramp(s, 2.4, 5.6); water(166, now, 0.8); shape([[L, 186], [-60, 178, -6, 184], [40, 188, 70, 206], [40, 214, L, 220]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.8, 1.3); gold(18, 176, now, 6 + 4 * w); boat(262, 246, 2.5, now); const X = 232, Y = 178; loved(X, Y, now, 1, 10); pet(312, 184, now, 1, 10 + w * 2); for (const [x, y, n] of [[270, 196, 1], [352, 194, 2], [196, 196, 4], [372, 178, 5], [182, 178, 6]]) who(n, x, y, now, 0.8, 5); say(X, Y, 0.06, now, '255,222,150', k, 54, 17, 0.4); haze(312, 184, 70 * w, 54 * w, w); for (let n = 0; n < 13; n++) { const u = n / 13; if (u < w) { ell(lerp(X - 20, 38, u), lerp(Y - 4, 174, u) - Math.sin(Math.PI * u) * 20, 2.2, 2.2); fill(`rgba(${GOLD},0.9)`); } }
    },
    swim({ s, now }) {
      // 他把外衣束紧，跳下去，往岸上游
      const j = ramp(s, 0.6, 1.8), t = ramp(s, 1.7, 6.2); water(150, now, 0.85); beach(76, -1, 186); gold(10, 194, now, 10); boat(332, 204, 1.15, now); crew(332, 201, 1.1, now, 0); const x = j < 1 ? lerp(300, 262, j) : lerp(262, 112, t), y = j < 1 ? lerp(172, 232, j) - Math.sin(Math.PI * j) * 44 : 232 - Math.abs(Math.sin(now * 4)) * 3; if (j >= 1) { for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { shape([[x - 2 + n * 12, y + 4], [x + 24 + n * 14, y + e * (6 + n * 2), x + 30 + n * 12, y + e * (11 + n * 3)]]); ink(LAMP, 0.7 - n * 0.2, 1.3); } for (let n = 0; n < 12; n++) { const [a, c] = RND[n], q = (now * 1.1 + a) % 1; ell(x - 8 + a * 26, y - Math.sin(Math.PI * q) * (12 + c * 14), 1.7, 2.1); fill(`rgba(200,226,255,${1 - q})`); } const sp = 1 - ramp(s, 1.8, 3.4); for (let n = 0; n < 11; n++) { const e = (n - 5) / 5; shape([[262 + e * 10, 234], [262 + e * 24, 234 - 42 * sp * (1 - Math.abs(e) * 0.4), 262 + e * 40, 232 - 8 * sp]]); ink('200,226,255', sp, 2); } } haze(x, y, 54, 40, 0.9, JOHN); pet(x, y, now, 1, 9); for (const q of [0, 1]) { g.beginPath(); g.ellipse(x, y + 1 + q * 3, 10.5 - q, 4, 0, 0, Math.PI); ink(q ? '110,80,60' : '226,190,140', 1, 2.4); } // 束在身上的外衣，一道带子
    },
    tow({ s, now }) {
      const t = ramp(s, 0, 6.6), bx = lerp(262, 172, t), by = 206; water(150, now, 0.9); beach(70, -1, 186); gold(4, 196, now, 9); pet(44, 208, now, 1, 7); const nx = bx + 126, ny = 232; for (let n = 0; n < 4; n++) { shape([[nx + 50 + n * 12, ny - 16 + n * 2], [nx + 80 + n * 16, ny, nx + 54 + n * 14, ny + 24]]); ink(LAMP, 0.7 - n * 0.15, 1.3); } const S = () => { shape([[nx - 56, ny - 6], [nx - 20, ny - 26, nx + 30, ny - 22], [nx + 70, ny - 8, nx + 56, ny + 16], [nx + 20, ny + 34, nx - 24, ny + 22], [nx - 46, ny + 14, nx - 56, ny - 6]]); g.closePath(); }; S(); fill('rgba(60,52,44,0.6)'); g.save(); S(); g.clip(); for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 30]; fishlet(nx - 52 + a * 116, ny - 20 + c * 46 + Math.sin(now * 4 + n), 0.95, d * 6, n, Math.sin(now * 5 + n) * 2); } for (let n = -9; n < 10; n++) { seg(nx + n * 13 - 26, ny - 32, nx + n * 13 + 26, ny + 36, '236,216,170', 0.65, 0.8); seg(nx + n * 13 + 26, ny - 32, nx + n * 13 - 26, ny + 36, '236,216,170', 0.65, 0.8); } g.restore(); S(); ink('236,216,170', 1, 1.8); rope(bend([bx + 62, by - 20], [bx + 72, by + 14], [nx - 52, ny - 4]), 3.4); boat(bx, by, 1.15, now); crew(bx, by - 3, 1.1, now, 0);
    },
    fire({ s, now }) {
      water(130, now, 0.95); shape([[L, 176], [60, 166, 220, 172], [340, 176, R, 168], [R, 700], [L, 700]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.9, 1.5); boat(352, 170, 0.9, now, { dry: 1 }); const k = ramp(s, 0, 3.6); haze(180, 226, 200, 90, 0.5 + 0.4 * k, COAL); breakfast(180, 230, 1.5, now, 1); gold(80, 200, now, 11); for (let n = 0; n < 7; n++) { const q = ramp(s, 0.3 + n * 0.45, 2.8 + n * 0.45), x = lerp(360, 226 + n * 23, q), y = lerp(166, 190 + (n % 3) * 9 + (n > 4 ? 18 : 0), q); if (q > 0) { who(n, x + 26, y, now, q, 5.8); if (q < 1) prints((u) => [lerp(x + 80, x + 34, u), y + 9], 1, LAMP, 0.8, 0.2); } }
    },
    haul({ s, now }) {
      // 一百五十三条，一条一条看得见；网是好好的
      const t = ramp(s, 0, 2.6), k = ramp(s, 1.6, 7.8) * 153; water(84, now, 1); shape([[L, 122], [60, 112, 220, 118], [340, 122, R, 114], [R, 700], [L, 700]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.9, 1.5); boat(330, 116, 0.8, now, { dry: 1 }); const x = 208, y = lerp(150, 200, t), z = lerp(0.6, 1, t); haze(x, y, 230, 110, 0.5); const S = () => { shape([[x - 176 * z, y + 4], [x - 160 * z, y - 58 * z, x - 20, y - 62 * z], [x + 150 * z, y - 62 * z, x + 176 * z, y - 6], [x + 176 * z, y + 52 * z, x + 40, y + 62 * z], [x - 150 * z, y + 66 * z, x - 176 * z, y + 4]]); g.closePath(); }; S(); fill('rgba(34,30,40,0.85)'); SPOT.forEach(([a, c, r], n) => { const lit = n < k; fishlet(x + a * z, y + c * z, 1.04 * z, r, n, Math.sin(now * 2 + n) * 0.8); if (lit && k < 153) { ell(x + a * z, y + c * z, 3, 2); fill('rgba(255,226,150,0.55)'); } if (lit && k >= 153) { ell(x + a * z, y + c * z, 2, 1.3); fill('rgba(255,236,180,0.35)'); } }); g.save(); S(); g.clip(); for (let n = -14; n < 15; n++) { seg(x + n * 27 - 50, y - 70, x + n * 27 + 50, y + 70, '236,216,170', 0.42, 0.9); seg(x + n * 27 + 50, y - 70, x + n * 27 - 50, y + 70, '236,216,170', 0.42, 0.9); } g.restore(); S(); ink('236,216,170', 1, 1.8); for (let n = 0; n < 34; n++) { const q = (n / 34) * TAU; ell(x + Math.cos(q) * 174 * z, y - 1 + Math.sin(q) * 61 * z, 4 + (n % 3), 3.2); fill('#8a8478'); ink(STONE, 0.9, 0.8); } rope(bend([x - 174 * z, y + 4], [x - 190, y + 14], [x - 192, y - 18]), 3.4); pet(x - 186, y - 30, now, 1, 8.4); for (let n = 1; n < 7; n++) who(n, 60 + n * 42, 128 + (n % 2) * 7, now, 1, 5); // 彼得拉着网绳
    },
    meal({ s, now, p, B }) {
      push(p.z, 204, 218, 1.4); sky(0.25); K.dawn(0.9); far(112, 0.8); lake(112, 160, now); shape([[L, 156], [60, 146, 220, 152], [340, 156, R, 148], [R, 700], [L, 700]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.9, 1.5); boat(368, 148, 0.7, now, { dry: 1 }); breakfast(200, 228, 1.1, now, 0.9); const C = [[92, 206], [70, 234], [108, 260], [160, 274], [262, 272], [318, 252], [330, 218]]; const gx = 206, gy = 176; gold(gx, gy, now, 12); C.forEach(([x, y], n) => { const q = B.p.give ? 1 : ramp(s, 0.4 + n * 0.3, 2.8 + n * 0.3), X = lerp(x < 200 ? x - 120 : x + 120, x, q), g1 = B.p.give ? ramp(s, 0.4 + n * 0.7, 1.9 + n * 0.7) : 0; haze(X, y, 34, 28, 0.6 + g1 * 0.4, g1 > 0.5 ? GOLD : COAL); who(n, X, y, now, 1, 6.4); if (g1 > 0) { const a = lerp(gx, X + (x < 200 ? 28 : -28), g1), c = lerp(gy + 14, y + 9, g1) - Math.sin(Math.PI * g1) * 26; loaf(a, c + 4, 10); fish(a - 1, c - 1, 0.27, now); } }); if (!B.p.give) for (const d of [Math.PI * 0.8, Math.PI * 0.2]) say(gx, gy, d, now, GOLD, ramp(s, 0.2, 2), 80, 20, 0.4);
    },
    third({ s, now }) {
      // 三次：关着门的屋子；八天以后，多马也在；湖边
      const P = [[72, 0.2], [200, 2], [328, 3.8]]; sky(0.5); K.dawn(0.7); far(104, 0.8); lake(106, 170, now); shape([[L, 156], [60, 146, 200, 152], [340, 158, R, 150], [R, 700], [L, 700]]); g.closePath(); fill('#3c3a4e'); ink('236,206,160', 0.8, 1.4); P.forEach(([x, d], n) => { const k = ramp(s, d, d + 1.8); if (k < 0.01) return; fade(k, () => { if (n < 2) { haze(x, 184, 60, 50, 0.8); box(x - 50, 128, 100, 84, '#1d2644', STONE, 1, 1.6); box(x - 56, 120, 112, 9, '#5a4430', WOOD, 1, 1.4); box(x - 42, 142, 22, 40, '#5a4430', WOOD, 1, 1.3); box(x - 46, 159, 30, 6, '#8a6440', '236,196,140', 1, 1.1); g.fillStyle = '#2f2c44'; g.fillRect(x - 49, 184, 98, 27); lamp(x + 24, 148, now, 1, 0.7); } else { boat(x + 34, 186, 0.6, now, { dry: 1 }); coals(x - 14, 226, 0.6, now, 1); for (const q of [-1, 0, 1]) fish(x - 14 + q * 11, 214, 0.34, now); } const y = n < 2 ? 190 : 196; gold(x + (n < 2 ? 8 : -34), y, now, 7.6); for (let m = 0; m < 5; m++) { const X = x + (n < 2 ? -30 : -46) + m * 18, Y = (n < 2 ? 203 : 240) + (m % 2) * 4; n === 1 && m === 4 ? one(X, Y, THOMAS, 4.6, 1, now) : m === 0 ? pet(X, Y, now, 1, 4.2) : dis(X, Y, now, 1, 3.7); } }); const q = ramp(s, d + 1, d + 2.4); haze(x, 254, 26 * q, 20 * q, q); light(x, 254, 5.6 * q + 0.1, GOLD, q); });
    },
    love({ s, now, p, B }) {
      // 同样的炭火边，同样的一句；问一次，炭火旁就多亮一处
      const n = B.p.n, k = ramp(s, 0.4, 2.8), a = ramp(s, 3, 5.4); sky(0.25); K.dawn(0.9); far(110, 0.7); lake(112, 158, now); shape([[L, 154], [60, 146, 220, 150], [340, 154, R, 146], [R, 700], [L, 700]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.9, 1.5); coals(200, 234, 1.25, now, 1); const z = [0, 0.1, 0.05, 0][n], jx = 112 + (n - 1) * 8, px = 292 - (n - 1) * 8; gold(jx, 196, now, 14); haze(px, 200, 60 + a * 20, 46 + a * 16, 0.8, JOHN); pet(px, 200 + z, now, 1, 11); say(jx, 196, 0.02, now, GOLD, k * (1 - a * 0.7), 140, 24, 0.22); say(px, 200, Math.PI, now, JOHN, a, 120, 18, 0.24); for (let m = 0; m < 3; m++) { const on = m < n - 1 ? 1 : m === n - 1 ? a : 0, X = 164 + m * 36, Y = 268; if (on < 1) { g.setLineDash([4, 3]); ring(X, Y - 5, 8, JOHN, 0.85 * (1 - on), 1.4); g.setLineDash([]); } if (on > 0) { haze(X, Y - 6, 30 * on, 24 * on, on); light(X, Y - 5, 5.6 * on + 0.1, GOLD, on); } } if (n === 1) { fade(0.85, () => { boat(352, 146, 0.6, now, { dry: 1 }); }); for (let m = 1; m < 7; m++) who(m, 336 + ((m * 0.618) % 1) * 62, 164 + m * 6, now, 0.8, 4.4); }
    },
    lambs({ s, now }) {
      const k = ramp(s, 0.2, 4); sky(0.2); K.dawn(0.8); far(136); ground(146, '#2a4444'); tufts(156, 100, now, 90); olive(372, 190, 1.4, now); olive(30, 172, 0.9, now); const px = lerp(-30, 160, k); prints((u) => [lerp(-60, px - 12, u), 240], 1, JOHN, 1.2, 0.08); haze(px, 226, 60, 46, 0.8, JOHN); pet(px, 226, now, 1, 9.4); haze(230, 220, 190, 70, 0.6); [[232, 250, 0.52], [270, 226, 0.46], [214, 208, 0.42], [312, 252, 0.52], [350, 232, 0.44], [300, 206, 0.4], [110, 256, 0.46]].forEach(([x, y, z], n) => { const q = ramp(s, 1.4 + n * 0.3, 4.4 + n * 0.3), X = lerp(x + 60, x, q); lamb(X, y - Math.abs(Math.sin(now * 3 + n)) * 3 * (1 - q), z, now, 1); for (let m = -2; m < 3; m++) seg(X + 32 * z + m * 1.2, y + 2, X + 32 * z + m * 4, y + 2 - (11 - Math.abs(m) * 2.4) * q, LEAF, q, 1); }); gold(60, 176, now, 8);
    },
    flock({ s, now }) {
      // 牧养：走在前头带路，一根牧杖，羊跟着
      const t = ramp(s, 0, 6.8), P = curve([-40, 256], [90, 190], [200, 272], [326, 204]), [x, y] = P(0.18 + t * 0.8); sky(0.2); K.dawn(0.75); T.wild(148, '#23364a'); ground(152, '#2a4444'); tufts(166, 90, now, 70); road(P, 28, 14); shape([[330, 214], [352, 198, 400, 202], [470, 206, 480, 216], [420, 232, 330, 214]]); g.closePath(); fill('#2f6a9a'); ink(LAMP, 1, 1.3); for (let n = 11; n >= 1; n--) { const [a, c] = P(Math.max(-0.02, 0.18 + t * 0.8 - 0.07 - n * 0.036)), e = (n % 3 - 1) * 15; sheep(a, c + e + 4, 0.56, now * 2 + n); } haze(x, y - 8, 60, 46, 0.8, JOHN); pet(x, y - 8, now, 1, 9); at(x + 15, y + 8, 0.06, () => { seg(0, 0, 1, -58, '40,28,20', 1, 5.4); seg(0, 0, 1, -58, '196,150,96', 1, 3.4); for (const q of [-18, -40]) seg(-1.6, q, 2.4, q - 2, '110,78,48', 1, 1.2); });
    },
    echo({ s, now }) {
      // 第三次问，他难过：那一夜院子里的炭火，也有三次。三个暗的圈，一个一个亮成金的
      const k = ramp(s, 0.2, 2.4); sky(1 - 0.6 * (1 - k)); K.dawn(0.2 * (1 - k)); K.moon(70, 44, 0.8 * k); g.fillStyle = '#231f34'; g.fillRect(L, 158, R - L, 500); fade(k, () => { wall(L, 74, 1300, 84, '#26304e', 13); box(L, 66, 1300, 9, '#39425f', STONE, 1, 1.3); box(70, 92, 48, 66, '#0a0f1f', STONE, 1, 1.5); box(62, 84, 64, 9, '#5a4430', WOOD, 1, 1.2); rooster(330, 66, 1, 0.02, now); }); seg(L, 158, R, 158, STONE, 0.8, 1.2); coals(200, 208, 1.2, now, 0.9); pet(318, 214, now, lerp(1, 0.75, k), 11); for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1; ell(311 + n * 5, 228 + q * 16, 1.6, 2.6); fill(`rgba(170,210,250,${k * Math.sin(Math.PI * q)})`); } for (let m = 0; m < 3; m++) { const X = 142 + m * 58, Y = 258, on = ramp(s, 3.2 + m * 1.3, 4.6 + m * 1.3); g.setLineDash([4, 3]); ring(X, Y, 12, JOHN, k * 0.9 * (1 - on), 1.6); g.setLineDash([]); if (on > 0) { haze(X, Y, 44 * on, 34 * on, on); light(X, Y, 8 * on + 0.1, GOLD, on); } } gold(82, 206, now, 14); say(318, 214, Math.PI, now, JOHN, ramp(s, 5.6, 7.4), 160, 18, 0.2);
    },
    feed({ s, now }) {
      const k = ramp(s, 0.4, 5.4); sky(0.1); K.dawn(0.7); sun(320, 46, 12, now, 1); far(130); ground(140, '#2c4c48'); shape([[L, 226], [60, 210, 180, 214], [300, 220, 420, 206], [R, 200], [R, 232], [300, 250, 160, 240], [40, 236, L, 252]]); g.closePath(); fill('#2f6a9a'); ink(LAMP, 1, 1.4); for (let n = 0; n < 9; n++) seg(-60 + n * 58 + Math.sin(now + n) * 4, 228 + (n % 3) * 4, -30 + n * 58 + Math.sin(now + n) * 4, 228 + (n % 3) * 4, LAMP, 0.6, 1); olive(20, 172, 1.2, now); olive(392, 186, 1.3, now); tufts(150, 46, now, 90); haze(130, 178, 50, 40, 0.8, JOHN); pet(130, 178, now, 1, 9); gold(74, 166, now, 9); [[180, 198], [222, 184], [262, 200], [304, 188], [342, 206], [238, 168], [296, 166]].forEach(([x, y], n) => { const q = ramp(s, n * 0.4, 2.6 + n * 0.4); sheep(lerp(x + 130, x, q), y, 0.72, now * (q < 1 ? 2.4 : 0.5) + n, q); }); flowers(-160, 560, 256, 22, now, k, 60);
    },
    gird({ s, now }) {
      // 年轻时自己束带子，想去哪里就去哪里；老了，伸出手，别人束上带子，带他去不愿意去的地方
      const a = ramp(s, 0.2, 3), k = ramp(s, 3.8, 5.2), t = ramp(s, 5, 8.2); sky(lerp(0.2, 0.9, k)); K.dawn(lerp(0.8, 0.3, k)); far(140); ground(150, '#26304a'); lake(142, 158, now); const belt = (x, y, r) => { rope([-1, -0.5, 0, 0.5, 1].map((u) => [x + u * r * 1.05, y + r * 0.2 + (1 - u * u) * r * 0.3]), 2.4); rope([[x + r * 0.4, y + r * 0.5], [x + r * 0.7, y + r * 1.2], [x + r * 0.5, y + r * 1.8]], 2); }, W = [curve([40, 262], [60, 190], [10, 190], [-20, 172]), curve([40, 262], [70, 210], [110, 200], [104, 166]), curve([40, 262], [90, 250], [140, 240], [178, 196])]; fade(1 - k, () => { for (const Q of W) road(Q, 14, 6); const hop = ramp(s, 0.1, 3.8) * 3, m = Math.min(2, Math.floor(hop)), u = hop >= 3 ? 0.86 : Math.sin(Math.PI * (hop - m) * (m === 2 ? 0.5 : 1)) * 0.86; W.forEach((Q, n) => { if (n < m) prints(Q, 0.86, JOHN, 1.1); }); prints(W[m], u, JOHN, 1.1); const [x, y] = W[m](u); haze(x, y - 8, 60, 46, 0.8 * (1 - k * 0.5), JOHN); pet(x, y - 8, now, lerp(1, 0.6, k), 10); belt(x, y - 8, 10); }); if (k > 0.01) fade(k, () => { shape([[338, 158], [372, 126, 404, 124], [440, 128, 480, 158]]); g.closePath(); fill('#151b34'); ink(PALE, 0.7, 1.2); cross(376, 128, 60); const px = lerp(96, 300, t), py = lerp(236, 204, t); haze(px, py, 44, 34, 0.8, JOHN); pet(px, py, now, 0.85, 10); ell(px + 4, py + 21, 15, 4); ink('226,190,140', 1, 2.6); ell(px + 7, py + 22, 10, 2.6); ink('226,190,140', 0.85, 1.7); rope(bend([px + 19, py + 21], [px + 28, py + 28], [px + 37, py + 14]), 2.6); one(px + 38, py, T.FOE || '226,96,84', 6.4, 1, now); one(px + 30, py - 18, '226,96,84', 5.4, 1, now); prints((u) => [lerp(50, px - 10, u), lerp(252, py + 13, u)], 1, JOHN, 0.9, 0.14); });
    },
    follow({ s, now }) {
      const t = ramp(s, 0, 6.6), P = curve([-30, 262], [120, 196], [210, 270], [372, 168]), [x, y] = P(0.22 + t * 0.62), [u, v] = P(0.02 + t * 0.64); sky(0.15); K.dawn(1); haze(372, 120, 260, 150, 0.6 + 0.5 * t); far(120, 0.8); lake(120, 160, now); shape([[L, 158], [60, 148, 220, 154], [340, 158, R, 150], [R, 700], [L, 700]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.9, 1.5); road(P, 26, 10); coals(56, 200, 0.7, now, 0.7); net(-20, 214, 0.8); prints(P, 0.22 + t * 0.62, GOLD, 1.4); gold(x, y - 9, now, 12); haze(u, v - 7, 50, 40, 0.8, JOHN); pet(u, v - 7, now, 1, 9);
    },
    behind({ s, now, p, B }) {
      push(p.z, 168, 218, 1.55); const a = B.p.ask ? 1 : ramp(s, 0.4, 5), w = p.own, P = curve([-80, 262], [90, 210], [210, 262], [400, 176]); sky(0.15); K.dawn(1); far(120, 0.8); lake(120, 160, now); shape([[L, 158], [60, 148, 220, 154], [340, 158, R, 150], [R, 700], [L, 700]]); g.closePath(); fill('#4a4454'); ink('236,206,160', 0.9, 1.5); road(P, 26, 10); const m = w * ramp(s, 1.6, 6.4), J = P(0.76 + m * 0.12), E = P(0.52 + m * 0.2), D = P(lerp(0.05, 0.3, a)); prints(P, 0.76 + m * 0.12, GOLD, 1.3); gold(J[0], J[1] - 9, now, 11); haze(E[0], E[1] - 8, 50, 40, 0.8, JOHN); pet(E[0], E[1] - 8, now, 1, 9); loved(D[0], D[1] - 8, now, 1, 8); prints((u) => P(u * lerp(0.05, 0.28, a)), 1, LAMP, 1.1, 0.12); if (!B.p.ask && a > 0.7) { g.beginPath(); g.arc(E[0], E[1] - 8, 17, Math.PI - 0.6, Math.PI + 0.7); ink(JOHN, (a - 0.7) * 3, 2.2); } const q = p.ask * (1 - w); if (q > 0.01) { say(E[0], E[1] - 8, -0.35, now, JOHN, q, 80, 14, 0.36); for (let n = 0; n < 12; n++) { const u = (n + ((now * 0.6) % 1)) / 12; ell(lerp(E[0] - 14, D[0] + 14, u), lerp(E[1] - 12, D[1] - 14, u) - Math.sin(Math.PI * u) * 24, 1.9, 1.9); fill(`rgba(${JOHN},${q * Math.sin(Math.PI * u)})`); } } if (w > 0.01) { haze(D[0], D[1] - 8, 60 * w, 46 * w, w); for (let n = 0; n < 12; n++) { const u = (n + ((now * 0.6) % 1)) / 12; ell(lerp(J[0] - 16, E[0] + 14, u), lerp(J[1] - 14, E[1] - 14, u) - Math.sin(Math.PI * u) * 26, 2.2, 2.2); fill(`rgba(${GOLD},${w * Math.sin(Math.PI * u)})`); } }
    },
    rumour({ s, now }) {
      // 一句话从一处传到一处，越传越远
      const H = [[60, 212, 0.9], [170, 176, 0.62], [268, 206, 0.8], [360, 176, 0.6], [350, 250, 0.95], [150, 254, 1], [-90, 210, 0.9], [500, 214, 0.9]], E = [[0, 1], [1, 2], [2, 3], [2, 4], [0, 5], [5, 4], [0, 6], [3, 7]]; night(now, 330, 40); far(146, 0.7); ground(152, '#18203c'); E.forEach(([a, c], n) => { const [x0, y0] = H[a], [x1, y1] = H[c], k = ramp(s, 0.2 + n * 0.62, 1.8 + n * 0.62); for (let m = 0; m < 16; m++) { const u = (m + ((now * 0.5) % 1)) / 16; if (u < k) { ell(lerp(x0, x1, u), lerp(y0 - 30, y1 - 24, u) - Math.sin(Math.PI * u) * 34, 2, 2); fill(`rgba(255,222,170,${0.95 * Math.sin(Math.PI * cl(u + 0.06))})`); } } }); H.forEach(([x, y, z], n) => { const q = n ? ramp(s, 1 + n * 0.55, 2.4 + n * 0.55) : 1; house(x, y, z, now, { lit: q, stair: n % 2 ? 1 : -1 }); for (let m = 0; m < 3; m++) light(x - 12 + m * 13, y + 8, 3.6, LAMP, 0.4 + 0.6 * q); });
    },
    write({ s, now }) {
      const k = ramp(s, 0.4, 7); room(now, { FY: 178, win: 330, view: () => { sky(0.7); K.dawn(0.5); } }); lamp(66, 128, now, 1, 1.5); quad([[84, 194], [316, 194], [344, 226], [56, 226]], '#5a4430', WOOD, 1, 1.6); quad([[56, 226], [344, 226], [344, 236], [56, 236]], '#46321f', WOOD, 1, 1.2); box(48, 137, 38, 6, '#5a4430', WOOD, 1, 1.1); haze(200, 150, 190, 100, 0.9); scroll(200, 150, 176, 88, k, 1, 4); const N = 48 * k, c = Math.min(3, Math.floor(N / 13)), r = (N % 13) / 13, tx = 200 + 88 - 8 - (c + 0.5) * 40, ty = 112 + r * 76; at(tx, ty, -0.85 + Math.sin(now * 9) * 0.05 * (k < 1 ? 1 : 0), () => { path([[0, 0], [7, -2.2], [7, 2.2]]); g.closePath(); fill('#3a2a1c'); seg(6, 0, 48, 0, '60,44,28', 1, 5); seg(6, 0, 48, 0, '196,176,110', 1, 3.2); for (const q of [20, 34]) seg(q, -1.8, q, 1.8, '110,90,50', 1, 1.2); }); at(300, 206, 0, () => { shape([[-11, -14], [-14, 2, 0, 4], [14, 2, 11, -14]]); g.closePath(); fill('#7a5236'); ink('236,176,120', 1, 1.4); ell(0, -14, 11, 3.6); fill('#0a0a12'); ink('236,176,120', 1, 1.2); }); loved(200, 252, now, 1, 9); haze(200, 252, 60, 34, 0.8, LAMP);
    },
    world({ s, now }) {
      // 地上摆满了书卷，还装不下，往天上去
      const k = ramp(s, -1.6, 7.8); sky(1 - 0.4 * k); K.dawn(0.3 + 0.6 * k); haze(200, 90, 420, 200, 0.4 + 0.8 * k); far(150, 0.9); ground(156, '#1f2c46'); const rolls = (x, y, z, n) => at(x, y, (RND[n % 290][2] - 0.5) * 0.3, () => { g.scale(z, z); box(-20, -6, 40, 12, ['#cbb98f', '#d8c8a4', '#bda97c'][n % 3], '255,240,204', 1, 1.2); for (const q of [-2, 2]) seg(-18, q, 18, q, '120,96,60', 0.4, 0.8); ell(20, 0, 3.4, 6); fill('#efe2c0'); ink('255,240,204', 1, 1); ell(20, 0, 1.6, 3); ink('120,96,60', 1, 0.8); seg(-3, -6, -3, 6, '150,60,56', 1, 2); }); let n = 0; const N = 250 * k; for (let r = 0; r < 9; r++) { const y0 = 172 + r * 13; for (let m = 0; m < 26; m++, n++) { const [a, c, d] = RND[(n * 3) % 290], X = L + ((m + a) / 26) * 1240, q = ramp(N, 235 - r * 24 - 28 + d * 20, 235 - r * 24 + d * 20); if (q > 0) fade(q, () => rolls(X, y0 + c * 7 - (1 - q) * 30, 0.62 + r * 0.075, n)); } } for (let m = 0; m < 34; m++) { const [a, c, d] = RND[m + 200], q = ramp(s, 4 + d * 2.4, 6 + d * 2.8); if (q > 0) fade(q, () => { const X = L + ((a * 1240 + m * 173) % 1240), Y = lerp(170, 20 + c * 122, q) + Math.sin(now * 0.8 + m) * 2; haze(X, Y, 34, 22, 0.7); rolls(X, Y, 0.8, m); }); } gold(200, 92, now, 10 + 5 * k); beams(200, 92, ramp(s, 5, 8), 26, 74, 30);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
