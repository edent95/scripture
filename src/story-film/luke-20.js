// 《路加福音》第 20 章故事版的画面：凭什么权柄、葡萄园的佃户、一个银币、七兄弟、大卫称他为主。
// 光的说法照第 15、19 章：耶稣 金，众人 蓝白，祭司长、文士、长老、撒都该人 淡紫，施洗约翰 橙，王（凯撒、大卫）紫加冠。探子外面蓝白、里面淡紫。
// 比喻里：园主 橙，仆人 蓝白，爱子 金，佃户 红。七兄弟 蓝白，那个女人 淡粉。死了的光只剩一圈。上帝只是从高处来的光，没有样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, GRAIN, HOLY, KING, LEAF, PHAR, RND, STONE, WOOD, lukeProps } from './luke-19.js';

const JOHN = '244,156,88', OWNER = '236,158,96', PINK = '244,172,196';

export const BEATS = [
  { at: '来到他跟前', set: 'come', dur: 6.5, p: {} },
  { at: '你凭什么权柄做这些事', set: 'ask', dur: 6, p: { q: 1 } },
  { at: '是从天上来的，还是从人来的', set: 'fork', dur: 7, p: { up: 1 } },
  { at: '在约旦河给人施洗', set: 'river', dur: 6.5, p: {} },
  { at: '拿石头砸死我们', set: 'fear', dur: 6.5, p: {} },
  { at: '不知道是从哪里来的', set: 'fork', dur: 6, p: { up: 1, dim: 1 } },
  { at: '那我也不告诉你们', set: 'ask', dur: 6, p: { q: 0, back: 1 } },
  { at: '栽了一个葡萄园', set: 'plant', dur: 7.5, p: {} },
  { at: '派一个仆人到佃户那里', set: 'serve', dur: 8, p: {} },
  { at: '又派第三个去', set: 'more', dur: 8, p: {} },
  { at: '我要派我亲爱的儿子去', set: 'son', dur: 6.5, p: {} },
  { at: '这是继承人', set: 'heir', dur: 6.5, p: {} },
  { at: '扔到葡萄园外面', set: 'cast', dur: 6.5, p: {} },
  { at: '把葡萄园交给别人', set: 'others', dur: 7, p: {} },
  { at: '盖房子的人丢掉的那块石头', set: 'corner', dur: 8, p: {} },
  { at: '摔在那块石头上', set: 'shatter', dur: 7, p: {} },
  { at: '却又怕百姓', set: 'grab', dur: 6.5, p: {} },
  { at: '派了几个探子', set: 'spies', dur: 7, p: {} },
  { at: '我们向凯撒交税', set: 'tribute', dur: 7, p: {} },
  { at: '拿一个银币给我看', set: 'coin', dur: 6.5, p: {} },
  { at: '凯撒的东西还给凯撒', set: 'give', dur: 7.5, p: {} },
  { at: '就不作声了', set: 'hush', dur: 6, p: {} },
  { at: '没有复活这回事', set: 'tomb', dur: 6.5, p: {} },
  { at: '摩西给我们写下规定', set: 'law', dur: 7, p: {} },
  { at: '从前有兄弟七个', set: 'seven', dur: 9, p: {} },
  { at: '哪一个的妻子', set: 'whose', dur: 6, p: {} },
  { at: '不娶也不嫁', set: 'risen', dur: 7.5, p: {} },
  { at: '在荆棘那一段里', set: 'bush', dur: 7, p: {} },
  { at: '早已去世的祖先', set: 'three', dur: 7, p: {} },
  { at: '不敢再问他什么了', set: 'silent', dur: 6, p: {} },
  { at: '古代以色列的王', set: 'david', dur: 6.5, p: {} },
  { at: '你坐在我的右边', set: 'seat', dur: 7.5, p: {} },
  { at: '穿着长袍走来走去', set: 'robes', dur: 7.5, p: {} },
  { at: '吞掉寡妇的家产', set: 'widow', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { ask: { q: 0, back: 0 }, fork: { up: 0, dim: 0 } });

const sets = (K) => {
  const { g, ell, fill, hills, ink, jar, path, ring, seg, sky, at } = K;
  const { block, box, coin, colonnade, court, curve, day, fade, far, ground, haze, house, king, named, one, prints, purse, quad, rings, road, room, say, scroll, shape, stone, throne, throng, tufts } = lukeProps(K);
  const gold = (x, y, r = 6, a = 1) => one(x, y, GOLD, r, a), folk = (x, y, r = 3, a = 1) => one(x, y, LAMP, r, a), pr = (x, y, r = 5, a = 1) => one(x, y, PHAR, r, a);
  const gone = (x, y, r, c, a = 1) => ring(x, y, r, c, a * 0.85, 1.5);
  const zoom = (z, cx, cy, f) => { g.save(); g.translate(200, 200); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 圣殿里听他讲的人：围成大半圈 */
  const listeners = (x, y, from = 0, a = 1) => { for (let n = 0; n < 34; n++) { const [u, v, , d] = RND[n + from], row = n % 2, t = Math.PI * (0.02 + (Math.floor(n / 2) / 16) * 0.96) + u * 0.06; folk(x + Math.cos(t) * (112 + row * 34 + v * 8), y + 4 + Math.sin(t) * (40 + row * 15), 3.3 + d, a); } };
  /** 探子：外面一层蓝白，里面淡紫 */
  const spy = (x, y, k = 1) => { haze(x, y, 26, 20, k, LAMP); ell(x, y, 10.5, 10.5); fill(`rgba(226,236,255,${0.92 * k})`); ink(LAMP, k, 1.4); pr(x, y, 5); };

  // ── 葡萄园 ──
  const vine = (x, y, k, now, grow = 1, fruit = 1, dark = 0) => { if (grow <= 0.02) return; at(x, y, 0, () => { g.scale(k * grow, k * grow); const w = Math.sin(now * 0.8 + x) * 0.8; seg(12, 0, 12, -34, WOOD, 0.8, 1.6); shape([[-2, 0], [-6, -10, 1, -16], [6, -24, 0, -32]]); ink(WOOD, 1, 3); shape([[0, -32], [12, -38, 26, -31]]); ink(WOOD, 1, 1.8); shape([[0, -30], [-10, -37, -20, -30]]); ink(WOOD, 1, 1.8); for (const [a, b, r] of [[-18, -31, 7], [-8, -38, 8], [4, -40, 8], [16, -38, 8], [27, -30, 7]]) { ell(a + w, b, r, r * 0.74); fill(dark ? '#1e3038' : '#2f5a4e'); ink(LEAF, dark ? 0.35 : 0.95, 1); } if (fruit > 0.02) for (const [a, b] of [[-14, -22], [3, -26], [20, -21]]) for (const [u, v] of [[-3, 0], [0, 0], [3, 0], [-1.6, 3.4], [1.6, 3.4], [0, 6.6]]) { ell(a + u, b + v, 2.1 * fruit, 2.1 * fruit); fill(dark ? '#3a2a48' : '#9a62b4'); ink('224,186,240', dark ? 0.3 : 0.9, 0.5); } }); };
  const V = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 13; c++) V.push([168 + c * 50 + r * 8, 174 + r * 21, 0.62 + r * 0.14, c + r * 0.6]);
  const GATE = 152; // 园门在矮石墙的缺口
  const wallRow = (x0, x1, y) => { for (let r = 0; r < 2; r++) for (let x = x0, n = 0; x < x1; n++) { const w = 12 + RND[(n + r * 50) % 300][0] * 9; g.beginPath(); g.roundRect(x, y - 9 - r * 8.6, Math.min(w, x1 - x), 8.6, 3); fill(n % 2 ? '#4a5270' : '#3d4562'); ink(STONE, 0.85, 0.9); x += w; } };
  const yard = (now, { grow = () => 1, fruit = 1, dark = 0, dusk = 0.45 } = {}) => {
    day(dusk); far(146); ground(152, '#1f2843'); at(352, 172, 0, () => { box(-17, -52, 34, 52, '#3a4362', STONE, 1, 1.4); for (let y = -44; y < 0; y += 9) seg(-17, y, 17, y, STONE, 0.35, 0.7); box(-6, -22, 12, 22, '#0a0f1f', STONE, 0.9, 1); for (const e of [-15, 15]) seg(e, -52, e, -70, WOOD, 1, 2); box(-21, -76, 42, 7, '#4a5a3e', LEAF, 0.9, 1.1); }); // 看园子的矮塔，顶上搭着枝叶
    for (const [x, y, k, t] of V) vine(x, y, k, now, grow(t), fruit, dark); wallRow(GATE + 24, R, 240); wallRow(L, GATE - 22, 240); for (const e of [-24, 24]) box(GATE + e - 6, 214, 12, 28, '#5a6280', STONE, 1, 1.3); };
  const basket = (x, y, k, full) => at(x, y, 0, () => { g.scale(k, k); if (full) for (const [a, b] of [[-6, -11], [0, -13], [6, -11], [-3, -9], [3, -9]]) { ell(a, b, 3.4, 3.4); fill('#9a62b4'); ink('224,186,240', 0.9, 0.7); } shape([[-11, -9], [-8, 4, 0, 4], [8, 4, 11, -9]]); g.closePath(); fill('#6a4e30'); ink(GRAIN, 1, 1.2); for (const y1 of [-5, -1]) seg(-9, y1, 9, y1, GRAIN, 0.6, 0.8); if (!full) { ell(0, -9, 11, 3); fill('#140f18'); ink(GRAIN, 1, 1.2); } });
  const hitAt = (x, y, a) => { for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.3; seg(x + Math.cos(t) * 9, y + Math.sin(t) * 9, x + Math.cos(t) * 19, y + Math.sin(t) * 19, FOE, a, 2); } };
  const tenants = (list, now, a = 1) => { for (const [x, y] of list) one(x, y, FOE, 5, a, now); };

  /** 大的银币：外圈一道道短线是字，中间是桂冠 */
  const denarius = (x, y, r) => { ell(x, y + r * 0.05, r, r); fill('#5d6a8c'); ell(x, y, r, r); fill('#97a5c8'); ink('240,245,255', 1, 2); ring(x, y, r * 0.93, '240,245,255', 0.6, 0.9); for (let n = 0; n < 34; n++) { if (n % 9 === 8) continue; const t = (n / 34) * TAU, u = n % 3; at(x + Math.cos(t) * r * 0.82, y + Math.sin(t) * r * 0.82, t + Math.PI / 2, () => { seg(-r * 0.025, -r * 0.06, u ? -r * 0.025 : r * 0.025, r * 0.06, '44,54,86', 1, r * 0.022); if (u === 1) seg(-r * 0.025, 0, r * 0.03, r * 0.05, '44,54,86', 1, r * 0.02); }); }
    ring(x, y, r * 0.7, '44,54,86', 0.6, 1); for (const e of [-1, 1]) { g.beginPath(); g.arc(x, y, r * 0.44, Math.PI / 2 - e * 0.1, Math.PI / 2 - e * 2.6, e > 0); ink('44,54,86', 1, r * 0.025); for (let n = 0; n < 8; n++) { const t = Math.PI / 2 - e * (0.3 + n * 0.3); for (const d of [-1, 1]) at(x + Math.cos(t) * r * (0.44 + d * 0.075), y + Math.sin(t) * r * (0.44 + d * 0.075), t - e * (Math.PI / 2 - d * 0.55), () => { ell(0, 0, r * 0.1, r * 0.042); fill('#e6ecf8'); ink('44,54,86', 0.9, r * 0.012); }); } seg(x, y + r * 0.44, x + e * r * 0.12, y + r * 0.6, '44,54,86', 1, r * 0.03); } ell(x, y + r * 0.1, r * 0.13, r * 0.13); fill('#dfe6f6'); ink('44,54,86', 1, r * 0.025); path([[-0.17, -0.08], [-0.19, -0.27], [-0.09, -0.17], [0, -0.32], [0.09, -0.17], [0.19, -0.27], [0.17, -0.08]].map(([u, v]) => [x + u * r, y + v * r])); g.closePath(); fill('#dfe6f6'); ink('44,54,86', 1, r * 0.025); };
  const lyre = (x, y, k) => at(x, y, -0.12, () => { g.scale(k, k); shape([[-14, 0], [-24, -26, -16, -48]]); ink(WOOD, 1, 4); shape([[14, 0], [24, -26, 18, -44]]); ink(WOOD, 1, 4); seg(-20, -44, 22, -40, GOLD, 1, 3); shape([[-17, 0], [-18, 14, 0, 15], [18, 14, 17, 0]]); g.closePath(); fill('#6a4a2c'); ink(WOOD, 1, 1.5); for (let n = -3; n <= 3; n++) seg(n * 3.6, 6, n * 4.6, -42, HOLY, 0.95, 0.9); });
  const tent = (x, y, k, lit) => at(x, y, 0, () => { g.scale(k, k); shape([[-44, 0], [-24, -22, -16, -36], [0, -30, 16, -37], [26, -20, 44, 0]]); g.closePath(); fill('#3a2f30'); ink(WOOD, 1, 1.5); for (const e of [-26, -10, 10, 26]) seg(e * 0.45, -32, e, 0, WOOD, 0.45, 0.8); shape([[-8, 0], [-4, -16, 0, -24], [4, -16, 8, 0]]); g.closePath(); fill(`rgba(246,206,128,${lit})`); });
  /** 石板的院子，远处一排柱子 */
  const yardStone = (y = 84) => { day(0.3); g.fillStyle = '#1f2846'; g.fillRect(L, y - 6, R - L, 700); colonnade(L, R, y, 52, 50); for (let n = 0; n < 11; n++) seg(L, y + 6 + n * (9 + n), R, y + 6 + n * (9 + n), STONE, 0.14, 0.7); for (let n = -20; n < 28; n++) seg(200 + n * 26, y, 200 + n * 66, 300, STONE, 0.12, 0.7); };

  return {
    come({ s, now }) {
      court(now, { k: 0.86, y: 164 }); gold(170, 206, 8); haze(170, 206, 80, 54, 0.9); rings(170, 206, 0.9, GOLD, 3, 15, now); listeners(170, 206); const k = ramp(s, 0.6, 5); const P = (t) => [lerp(440, 214, t), lerp(192, 212, t)]; for (const [dx, dy] of [[0, 0], [14, -12], [16, 11], [32, -2], [34, 16], [48, 4], [46, -13]]) { const [x, y] = P(k); pr(x + dx, y + dy, 5.4); } prints((t) => { const [x, y] = P(t); return [x + 40, y + 18]; }, k * 0.86, PHAR, 1, 0.05);
    },
    ask({ s, now, p }) {
      yardStone(76); for (let n = 0; n < 20; n++) { const [u, v, , d] = RND[n + 24]; folk(18 + n * 19 + u * 8, 254 + v * 14, 3.8 + d); } const x = 140, y = 200; haze(x, y, 110, 80, 0.9); gold(x, y, 10); rings(x, y, 0.9, GOLD, 2, 18, now);
      // 「权柄」：一根杖。问的是：谁交到他手里的？虚线从杖头往上，没有着落
      const q = p.q; if (q > 0.01) fade(q, () => { seg(x, 178, x, 104, GOLD, 1, 5); seg(x, 178, x, 104, '90,62,32', 1, 2.4); ell(x, 95, 9.5, 9.5); fill('#c79a4e'); ink(HOLY, 1, 1.5); for (const e of [-5, 0, 5]) seg(x, 87, x + e, 79, GOLD, 1, 2); ell(x - 3, 92, 2.4, 2.4); fill('rgba(255,248,226,0.7)'); for (const w of [116, 122, 160]) seg(x - 4, w, x + 4, w, GOLD, 1, 2); g.setLineDash([4, 6]); for (const [ex, ey] of [[140, 0]]) { path([[x + (ex - x) * 0.1, 72], [lerp(x, ex, ramp(s, 2, 4)), lerp(72, ey - 20, ramp(s, 2, 4))]]); ink(HOLY, 0.8, 1.4); } g.setLineDash([]); });
      const b = p.back * 60; for (const [dx, dy] of [[0, 0], [20, -20], [22, 18], [46, -4], [50, 24], [44, -28]]) pr(256 + dx + b, 200 + dy, 7); if (q > 0.3) { say(256, 200, Math.PI + 0.1, now, PHAR, q, 60, 14, 0.4); say(272, 180, Math.PI + 0.6, now + 1, PHAR, q, 80, 14, 0.25); } if (p.back > 0.3) { for (let m = 1; m < 5; m++) for (const dy of [0, -20, 18]) { ell(256 + b - m * 10, 209 + dy, 2, 1.2); fill(`rgba(${PHAR},${p.back * (0.8 - m * 0.15)})`); } say(x, y, 0, now, GOLD, p.back, 34, 30, 0.4); }
    },
    fork({ s, now, p, B }) {
      sky(1); far(168, 0.6); ground(174, '#17203d'); const a = 1 - p.dim * 0.86, l = B.p.dim ? 1 : ramp(s, 0.6, 2.8), r = B.p.dim ? 1 : ramp(s, 3, 5.4); // 左：光从高处落下来；右：从一群人那里来
      for (let n = 0; n < 5; n++) { const pts = [], h = 62 - n * 7; for (let q = -h; q <= h; q += 4) pts.push([200 + q + n * 5, 220 + n * 6 + Math.sin(q * 0.12 + now * 1.2 + n * 1.6) * 1.8]); path(pts); ink(n % 2 ? '96,140,206' : LAMP, 0.85 - n * 0.1, 1.5); } one(200, 212, JOHN, 7.6); ring(200, 212, 15, JOHN, 0.7, 1.2);
      fade(l * a, () => { haze(84, -10, 170, 150, 1.3, HOLY); for (let n = 0; n < 26; n++) { const q = (now * 0.13 + n * 0.382) % 1, X = 40 + ((n * 7) % 26) * 4, at1 = (v) => [lerp(X, 188, v), lerp(0, 202, v)]; seg(...at1(q), ...at1(Math.min(1, q + 0.07)), HOLY, Math.sin(q * Math.PI), 1.8); } });
      fade(r * a, () => { throng(338, 214, 52, 28, 20, 40, { r: 3.8, now }); for (let n = 0; n < 7; n++) { const y = 194 + n * 7; g.beginPath(); g.moveTo(288, y); g.quadraticCurveTo(254, lerp(y, 212, 0.4) - 8, 220, 212); ink(LAMP, 0.6, 1.1); } for (let n = 0; n < 6; n++) { const q = (now * 0.24 + n / 6) % 1; ell(lerp(284, 220, q), 208 + Math.sin(n * 2) * 8 * (1 - q), 2.4, 2.4); fill(`rgba(${LAMP},${Math.sin(q * Math.PI)})`); } });
      if (p.dim > 0.01) for (const [x, y] of [[92, 246], [112, 236], [116, 256], [72, 236], [74, 258], [136, 248]]) pr(x, y, 6.4, p.dim);
    },
    river({ s, now }) {
      day(0.5); far(140); ground(148, '#202a44'); g.save(); path([[L, 186], [120, 176], [300, 184], [R, 172], [R, 262], [300, 256], [100, 266], [L, 258]]); g.closePath(); fill('#1d3a66'); ink(LAMP, 0.8, 1.2); g.clip(); for (let n = 0; n < 9; n++) { const y = 184 + n * 9, pts = []; for (let x = L; x <= R; x += 9) pts.push([x, y + Math.sin(x * 0.04 + now + n * 1.7) * 2]); path(pts); ink(LAMP, 0.3, 0.8); } g.restore();
      for (const [x, y, k] of [[14, 180, 1.2], [36, 180, 1], [372, 182, 1.2], [394, 180, 1], [-90, 180, 1.2], [500, 178, 1.2]]) for (let n = -3; n <= 3; n++) { const h = (26 + ((n * n * 5) % 11)) * k, w = Math.sin(now * 0.9 + n + x) * 1.6 + n * 2; g.beginPath(); g.moveTo(x + n * 3, y); g.quadraticCurveTo(x + n * 3, y - h * 0.6, x + n * 3 + w, y - h); ink(LEAF, 0.9, 1.1); if (n % 2) { ell(x + n * 3 + w, y - h, 1.6, 5); fill('#8a6a44'); } }
      one(184, 212, JOHN, 8); ring(184, 212, 16, JOHN, 0.8, 1.2); const q = (s % 3.25) / 3.25, dip = s < 6.4 ? Math.sin(Math.min(1, q * 1.2) * Math.PI) : 0; for (let n = 0; n < 3; n++) { const u = (now * 0.3 + n / 3) % 1; ell(218, 226, 6 + u * 26, 2 + u * 8); ink(LAMP, 0.8 * (1 - u), 1.1); } folk(218, 210 + dip * 14, 5.4, 1 - 0.5 * dip); for (let n = 0; n < 7; n++) { const [a, , , d] = RND[n + 77]; folk(262 + n * 15, 174 - (n % 2) * 6 + a * 4, 3.8 + d * 0.6); } for (let n = 0; n < 6; n++) { const [a, , , d] = RND[n + 97], X = 142 - n * 16, Y = 170 - (n % 2) * 6 + a * 4; folk(X, Y, 3.8 + d * 0.6); }
    },
    fear({ s, now }) {
      day(0.2); far(120, 0.6); ground(128, '#1c2441'); const k = ramp(s, 0.8, 3.6); for (const [dx, dy] of [[0, 0], [15, -9], [-15, -7], [9, 12], [-10, 11]]) pr(200 + dx + Math.sin(now * 9 + dx) * 0.7 * k, 236 + dy, 6.4);
      // 心里怕的：百姓从三面逼过来，人人手里一块石头
      for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 55], row = n % 3, a = Math.PI * (1.02 + (Math.floor(n / 3) / 9) * 0.96) + (u - 0.5) * 0.1, m = lerp(1.7, 1, k), x = 200 + Math.cos(a) * (92 + row * 40) * m, y = 232 + Math.sin(a) * (50 + row * 23) * m; folk(x, y, 4.6 - row * 0.4); const X = x + 7, Y = y - 7 - k * 3 + Math.sin(now * 2.4 + n) * 1.2; at(X, Y, u * 6, () => { path([[-5, -2], [-1, -5], [5, -3], [4, 3], [-2, 5], [-5.4, 2]]); g.closePath(); fill('#7d8096'); ink(STONE, 1, 1); }); }
    },
    plant({ s, now }) {
      yard(now, { grow: (t) => ramp(s, 0.2 + t * 0.26, 1.6 + t * 0.26), fruit: ramp(s, 4, 6) }); const k = ramp(s, 3.6, 7.2) * 0.72, P = curve([152, 238], [146, 276], [70, 272], [-10, 262]); road(P, 22, 14); prints(P, k, OWNER, 1, 0.06); const [x, y] = P(k); one(x, y - 9, OWNER, 7.6); rings(x, y - 9, 0.8, OWNER, 2, 13, now); tenants([[190, 204], [232, 222], [272, 202]], now, ramp(s, 2, 3.2));
    },
    serve({ s, now }) {
      yard(now); const go = ramp(s, 0, 2.4), out = ramp(s, 4, 7.4), x = lerp(lerp(-30, 140, go), 30, out), y = lerp(lerp(256, 230, go), 254, out), hit = ramp(s, 2.4, 2.9) * (1 - ramp(s, 3.9, 4.7)); tenants([[170, 214], [188, 224], [160, 200], [206, 208]], now); if (out > 0) for (let q = 132, n = 0; q > x + 26; q -= 13, n++) { ell(q, 268 + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${LAMP},0.6)`); } folk(x, y, 6, lerp(1, 0.6, out)); basket(x + 17, y + 12, 1.25, false); hitAt(x, y, hit); if (hit > 0.02) for (const [a, b] of [[170, 214], [160, 200]]) seg(a - 6, b + 2, x + 10, y - 4, FOE, hit, 2);
    },
    more({ s, now }) { zoom(1.22, 164, 206, () => {
      yard(now); tenants([[168, 212], [188, 224], [158, 198], [208, 208], [178, 198]], now); // 第一个走远了；第二个也空手走；第三个被扔出来
      folk(22, 250, 4.4, 0.5); basket(34, 257, 0.85, false); const a = ramp(s, 0.4, 2), b = ramp(s, 2.4, 4.4), x = lerp(144, 76, b), y = lerp(230, 252, b); if (a > 0) { folk(x, y, 5.4, a * lerp(1, 0.6, b)); basket(x + 14, y + 11, 1, false); hitAt(x, y, a * (1 - b)); }
      const c = ramp(s, 4.4, 5.4), d = ramp(s, 5.4, 7), X = lerp(146, 122, d), Y = lerp(230, 260, d) - Math.sin(d * Math.PI) * 32; if (c > 0) { one(X, Y, LAMP, 5.6, c * lerp(1, 0.45, d)); ring(X, Y, 7, FOE, d * 0.95, 1.8); hitAt(X, Y, c * (1 - d)); }
    }); },
    son({ s, now }) {
      day(0.4); far(146); ground(154, '#1d2643'); house(96, 208, 1.5, now, { stair: 0, up: 1 }); const P = curve([100, 232], [180, 268], [260, 242], [410, 184]); road(P, 26, 8); for (let n = 0; n < 24; n++) vine(338 + n * 20, 172 + (n % 2) * 9, 0.4, now); for (let x = 326, n = 0; x < R; x += 9, n++) { g.beginPath(); g.roundRect(x, 180 + (n % 2), 8.4, 6, 2); fill('#4a5270'); ink(STONE, 0.8, 0.8); }
      one(92, 224, OWNER, 8.4); const t = ramp(s, 2.2, 6.4) * 0.52, [x, y] = P(t); prints(P, t, GOLD, 1, 0.05); const X = lerp(114, x, cl(t * 8)), Y = lerp(226, y - 10, cl(t * 8)); if (s < 2.6) { ell(103, 225, 28, 17); ink(OWNER, 1 - ramp(s, 1.8, 2.6), 1.5); } haze(X, Y, 60, 44, 1); gold(X, Y, 8); rings(X, Y, 0.9, GOLD, 2, 14, now); for (let n = 0; n < 2; n++) { const q = (now * 0.24 + n / 2) % 1; g.beginPath(); g.arc(92, 224, 14 + q * 40, -0.4, 0.5); ink(OWNER, 0.9 * (1 - q), 1.4); }
    },
    heir({ s, now }) { zoom(1.3, 164, 206, () => {
      yard(now, { dusk: 0.3 }); const k = ramp(s, 0, 2.4), Q = [[190, 202], [208, 212], [192, 222], [218, 198], [228, 220]], T = [[176, 186], [240, 198], [180, 228], [262, 194], [280, 222]];
      // 他们想的是：这一园都归我们。藤一棵棵圈上红
      const w = ramp(s, 2.6, 5.6); for (const [x, y, v, t] of V) if (x < 480) { ell(x + 2, y - 17 * v / 0.7, 21 * v, 15 * v); ink(FOE, cl(w * 8 - t) * 0.75, 1.2); } Q.forEach(([x, y], n) => one(lerp(T[n][0], x, k), lerp(T[n][1], y, k), FOE, 5.6, 1, now)); for (let n = 0; n < 4; n++) say(Q[n][0], Q[n][1], [0.5, 2.6, -0.8, 2.4][n], now + n, FOE, ramp(s, 2, 3), 14, 7, 0.6);
      const x = lerp(60, 108, ramp(s, 0, 6)); gold(x, 253, 7); haze(x, 253, 50, 34, 1); rings(x, 253, 0.9, GOLD, 2, 12, now); prints((t) => [lerp(10, x - 8, t), 264], 1, GOLD, 0.9, 0.12);
    }); },
    cast({ s, now }) { zoom(1.3, 134, 206, () => {
      yard(now, { dusk: 0.12, dark: 1 }); const t = ramp(s, 0.2, 2), d = ramp(s, 2.6, 5), x = lerp(150, 78, t), y = lerp(228, 256, t) - Math.sin(t * Math.PI) * 24; tenants([[146, 226], [162, 216], [170, 228], [184, 212], [148, 204]], now); haze(x, y, 60 * (1 - d) + 1, 44 * (1 - d) + 1, 1); gold(x, y, 7.6, 1 - d); ring(x, y, 9, GOLD, d, 2); hitAt(x, y, t * (1 - d)); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 8]; ell(x - 34 + a * 68, 268 + b * 6, 2, 1.2); fill(`rgba(${GOLD},${0.6 * d})`); }
    }); },
    others({ s, now }) {
      const k = ramp(s, 0, 2.4), n0 = ramp(s, 2, 3.4), f = ramp(s, 3.6, 6.4); yard(now, { dusk: 0.2 + 0.4 * f }); haze(152, 216, 190 * k + 1, 110 * k + 1, 0.9, OWNER); const Q = [[190, 200], [232, 220], [272, 198], [300, 220], [212, 184]]; Q.forEach(([x, y]) => { one(x, y, FOE, 5, 1 - n0, now); ring(x, y, 5.6, FOE, n0 * (1 - f) * 0.9, 1.4); });
      one(lerp(20, 152, k), lerp(262, 230, k), OWNER, 9.4); rings(152, 230, k, OWNER, 3, 17, now); for (let n = 0; n < 9; n++) { const q = cl(f * 3 - n * 0.22), x = 186 + n * 26, y = [202, 220, 184][n % 3]; if (q > 0) { folk(lerp(152, x, q), lerp(250, y, q), 4.8, q); if (n % 3 === 1) basket(x + 12, y + 8, 0.95, true); } }
    },
    corner({ s, now }) {
      day(0.4); far(150); ground(158, '#1d2643'); const k = ramp(s, 2.6, 6), W = 38; // 一段正在砌的墙，墙角空着；丢在草里的那一块自己亮起来，补上墙角
      for (let r = 0; r < 4; r++) for (let n = 0; n < 15; n++) { const x = 206 + n * W + (r % 2) * 19, y = 238 - r * 24; if (r === 0 && n === 0) continue; if (r === 3 && n < 2) continue; block(x, y, W - 1.5, 22.5, (n + r) % 3 ? '#39425f' : '#434c6b'); } for (const r of [1]) block(206, 238 - r * 24, 17.5, 22.5, '#39425f');
      for (const [x, y, c] of [[104, 256, 0], [70, 230, 1]]) block(x, y, 30, 18, '#343c58', 1, 0.15 * (c ? -1 : 1)); tufts(214, 60, now, 60); if (k < 0.02) { g.setLineDash([4, 4]); box(206, 215.5, 36.5, 22.5, null, GOLD, 0.8, 1.2); g.setLineDash([]); }
      const x = lerp(40, 206, k), y = lerp(262, 238, k) - Math.sin(k * Math.PI) * 52, u = ramp(s, 1.4, 3); haze(x + 18, y - 11, 70, 50, 0.3 + 0.9 * ramp(s, 1.4, 5)); block(x, y, 36.5, 22.5, `rgb(${Math.round(lerp(80, 206, u))},${Math.round(lerp(84, 166, u))},${Math.round(lerp(104, 96, u))})`, 1, lerp(0.3, 0, k)); const q = ramp(s, 6, 7.4); for (const [a, b, c, d] of [[196, 214, 182, 204], [196, 228, 180, 228], [196, 242, 182, 252], [224, 244, 224, 258], [246, 244, 258, 256]]) seg(a, b, c, d, GOLD, q * 0.95, 1.8); for (const [a, b] of [[146, 186], [164, 198], [134, 202]]) folk(a, b, 4.6);
    },
    shatter({ s, now }) {
      day(0.25); far(150, 0.6); ground(158, '#1b2441'); const CLAY = '244,190,150', SH = (x, y, n, t, wide) => { const [a, b, c] = RND[n + 210], X = x + (a - 0.5) * wide * t, Y = y - Math.sin(t * Math.PI) * (16 + b * 26) + t * (34 + 14 * c), q = 5 + b * 6; at(X, Y, a * 6 + t * 3, () => { path([[-q, -q * 0.4], [q * 0.5, -q * 0.7], [q, q * 0.4], [-q * 0.4, q * 0.7]]); g.closePath(); fill('#7a5040'); ink(CLAY, 1, 1.1); }); };
      const urn = (x, y, h) => { shape([[x - h * 0.16, y - h], [x + h * 0.16, y - h], [x + h * 0.12, y - h * 0.82], [x + h * 0.5, y - h * 0.66, x + h * 0.34, y - h * 0.2, x + h * 0.12, y], [x - h * 0.12, y], [x - h * 0.34, y - h * 0.2, x - h * 0.5, y - h * 0.66, x - h * 0.12, y - h * 0.82]]); g.closePath(); fill('#7a5040'); ink(CLAY, 1, 1.4); seg(x - h * 0.3, y - h * 0.6, x + h * 0.3, y - h * 0.6, CLAY, 0.7, 1); };
      // 左：罐子摔在石头上，碎了
      haze(104, 226, 80, 50, 0.7); stone(104, 250, 3.4, 5, 0.3); const t = s < 1.4 ? cl(s / 1.4) ** 2 : 1, br = cl((s - 1.4) / 1.3); if (br <= 0) urn(104, lerp(110, 208, t), 50); else for (let n = 0; n < 17; n++) SH(104, 206, n, br, 170);
      // 右：石头掉下来，把罐子压成粉
      const f = s < 3.4 ? 0 : cl((s - 3.4) / 0.8) ** 2, y = lerp(120, 246, f); haze(296, y - 20, 80, 50, 0.7); if (f < 0.6) urn(296, 246, 50); stone(296, y + 4, 3.4, 5, 0.3); if (f > 0.7) { const d = ramp(s, 4, 6.4); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 120], e = a < 0.5 ? -1 : 1; ell(296 + e * (34 + d * (6 + b * 50)), 250 - c * 16 * Math.sin(d * 2.2) + b * 5, 1.4 + c * 1.6, 1.1 + c); fill(`rgba(${CLAY},${0.95 - b * 0.4})`); } }
    },
    grab({ s, now }) {
      court(now, { k: 0.7, y: 148, light: 0.3 }); const k = ramp(s, 0.4, 2.6), b = ramp(s, 3.4, 5.4); gold(104, 206, 9); haze(104, 206, 80, 60, 0.9); rings(104, 206, 0.8, GOLD, 2, 17, now); throng(200, 212, 46, 48, 34, 64, { r: 4.4 }); // 百姓站在中间
      const X = lerp(420, 268, k) + b * 40; for (const [n, dx, dy] of [[0, 0, 0], [1, 6, -26], [2, 8, 24], [3, 30, -12], [4, 32, 14], [5, 28, 38]]) { pr(X + dx, 206 + dy, 6.4); if (n < 3) { const r = lerp(26 * k, 9, b); for (const e of [-4, 0, 4]) seg(X + dx - 10, 206 + dy + e, X + dx - 10 - r, 206 + dy + e * 2, PHAR, 0.95 * k, 1.7); } }
    },
    spies({ s, now }) {
      day(0.2); far(146); ground(154, '#1b2441'); colonnade(230, R, 176, 96, 52); const k = ramp(s, 0.8, 3), go = ramp(s, 3.4, 6.6); for (const [x, y] of [[330, 198], [350, 212], [372, 196], [362, 230], [390, 218]]) pr(x, y, 6); say(334, 204, Math.PI - 0.1, now, PHAR, 1 - go, 30, 12, 0.5);
      for (const [dx, dy] of [[0, 0], [24, -14], [26, 16]]) { const x = lerp(272, 138, go) + dx, y = lerp(206, 214, go) + dy; if (go > 0.05) for (let q = x + 18, m = 0; q < 280 + dx; q += 13, m++) { ell(q, y + 13 + (m % 2) * 3, 2.3, 1.4); fill(`rgba(${LAMP},0.55)`); } spy(x, y, k); } gold(48, 200, 8); haze(48, 200, 80, 56, 0.9); throng(40, 240, 48, 15, 13, 90, { r: 4 });
    },
    tribute({ s, now }) {
      day(0.35); far(158, 0.8); hills(172, L, R, 0.8); ground(178, '#1c2542'); haze(318, 100, 140, 100, 0.8, KING); shape([[190, 178], [250, 150, 268, 140], [370, 140], [392, 150, 460, 178]]); g.closePath(); fill('#26304e'); ink(STONE, 0.7, 1.1); throne(318, 142, 1.05); king(318, 90, 8, 1, now);
      const P = curve([40, 246], [120, 262], [230, 230], [306, 142]); road(P, 26, 8); for (let n = 0; n < 11; n++) { const q = (n / 11 + s * 0.05) % 1, [x, y] = P(q); coin(x, y - 3, lerp(7.4, 4, q)); } throng(50, 226, 50, 28, 18, 142, { r: 4 }); for (const [x, y] of [[62, 264], [108, 230]]) purse(x, y, 0.8, 0.35);
    },
    coin({ s, now }) {
      court(now, { k: 0.9, y: 168, light: 0.25, glow: 0.4, smoke: 0 }); g.fillStyle = 'rgba(10,15,32,0.6)'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.2, 3), r = lerp(8, 76, k), y = lerp(214, 114, k); haze(200, y, 150 * k + 20, 130 * k + 20, 0.7, LAMP); denarius(200, y, r); gold(170, 226, 9); haze(170, 226, 60, 40, 0.9); for (const [x, q] of [[236, 232], [262, 220], [264, 244]]) spy(x, q); say(170, 226, -1.2, now, GOLD, ramp(s, 3.4, 4.4), 22, 13, 0.45);
    },
    give({ s, now }) {
      sky(1); far(196, 0.6); ground(202, '#17203d'); const k = ramp(s, 0.4, 3), u = ramp(s, 3.2, 6.6); // 左：银币回到凯撒那里。右：人的光往高处的光去
      haze(92, 136, 90, 80, 0.6, KING); throne(92, 214, 1.2); king(92, 155, 8.6, 1, now); denarius(lerp(200, 92, k), lerp(200, 240, k) - Math.sin(k * Math.PI) * 40, 21); haze(308, -6, 190, 150, 0.6 + 0.8 * u, HOLY); 
      for (let n = 0; n < 9; n++) { const a = (n - 4) / 4, x0 = 308 + a * 70, y0 = 246 - Math.abs(a) * 8, q = cl(u * 1.5 - (n % 4) * 0.14), y = lerp(y0, 82 + Math.abs(a) * 12 + (n % 3) * 18, q), w = lerp(x0, 308 + a * 60, q); if (q > 0) for (let m = 1; m < 5; m++) { ell(lerp(w, x0, m * 0.035 + 0.05), y + 8 + m * 8, 1.8, 2.6); fill(`rgba(${GOLD},${q * (0.85 - m * 0.17)})`); } folk(w, y, 4.8); ring(w, y, 9, GOLD, q * 0.8, 1.1); } gold(200, 236, 8.4); rings(200, 236, 0.9, GOLD, 2, 15, now);
    },
    hush({ s, now }) {
      court(now, { k: 0.92, y: 178, light: 0.45 }); const k = ramp(s, 0.6, 3.6); gold(130, 222, 9); haze(130, 222, 90, 56, 0.9); rings(130, 222, 1, GOLD, 3, 16, now); for (const [n, x, y] of [[0, 226, 222], [1, 252, 208], [2, 256, 236]]) { const X = x + k * 40; say(X, y, Math.PI, now + n, PHAR, 1 - k, 40, 14, 0.5); spy(X, y, lerp(1, 0.25, k)); if (k > 0) for (let m = 1; m < 5; m++) { ell(X - 8 - m * 9, y + 14, 2, 1.2); fill(`rgba(${PHAR},${k * (0.8 - m * 0.15)})`); } } for (let n = 0; n < 24; n++) { const [u, v, , d] = RND[n + 12]; folk(24 + n * 15 + u * 8, 254 + v * 16, 3.8 + d); }
    },
    tomb({ s, now }) {
      day(0.15); shape([[L, 150], [-60, 120, 60, 96], [200, 36, 330, 92], [520, 140, R, 120], [R, 700], [L, 700]]); g.closePath(); fill('#232c48'); ink(STONE, 0.8, 1.4); for (let n = 0; n < 50; n++) { const [a, b, c] = RND[n + 40], x = L + a * (R - L), y = 124 + b * 86; path([[x, y], [x + 9 + c * 8, y - 7], [x + 24, y - 1]]); ink(STONE, 0.22, 0.9); } ground(216, '#1b2340');
      box(126, 128, 82, 88, '#05070f', STONE, 1, 2); box(118, 118, 98, 12, '#4a5270', STONE, 1, 1.4); seg(60, 219, 350, 219, STONE, 0.8, 2); const k = ramp(s, 0.6, 3.6), x = lerp(292, 196, k), r = 45; for (const [a, b] of [[142, 200], [156, 192]]) gone(a, b, 7, LAMP); at(x, 174, -(k * 100) / r, () => { shape([[r, 0], [r, r * 0.5, r * 0.6, r * 0.82], [0, r * 1.05], [-r * 0.6, r * 0.95, -r * 0.9, r * 0.5], [-r * 1.04, 0], [-r * 0.9, -r * 0.7, -r * 0.4, -r * 0.92], [r * 0.2, -r * 1.05], [r * 0.9, -r * 0.8, r, 0]]); g.closePath(); fill('#59617e'); ink(STONE, 1, 2); for (const [a, b, c, d] of [[-26, -10, -8, -20], [10, -26, 24, -8], [-18, 18, 4, 28], [14, 12, 30, 16], [-4, 2, 10, 4]]) seg(a, b, c, d, STONE, 0.6, 1.2); }); for (const [a, b] of [[266, 244], [288, 234], [294, 254], [314, 244], [334, 236]]) pr(a, b, 6); say(266, 244, Math.PI + 0.3, now, PHAR, ramp(s, 3.6, 4.6), 34, 12, 0.5);
    },
    law({ s, now }) {
      room(now, {}); haze(200, 100, 170, 90, 0.6); scroll(200, 104, 210, 96, ramp(s, 0, 3.6), 1, 4); const k = ramp(s, 3, 4.4), m = ramp(s, 4.6, 6.4), y = 232; // 哥哥没了，弟弟来到他妻子身边
      one(156, y, LAMP, 6.6, 1 - k); gone(156, y, 7.6, LAMP, k); one(186, y, PINK, 6.6); folk(lerp(300, 216, m), y, 6.6); if (m > 0.02) for (let q = 296, n = 0; q > lerp(300, 226, m); q -= 11, n++) { ell(q, y + 14 + (n % 2) * 3, 2.2, 1.3); fill(`rgba(${LAMP},0.6)`); } seg(194, y, 208, y, GOLD, ramp(s, 6, 6.8), 2.4); seg(164, y, 178, y, GOLD, 1 - k, 2.4);
    },
    seven({ s, now }) {
      day(0.3); far(150); ground(158, '#1b2441'); house(200, 178, 1.15, now, { stair: 0, lit: 1 - ramp(s, 6, 8.4) * 0.7 }); const X = (n) => 44 + n * 52, t = Math.min(6.999, Math.max(0, (s - 0.5) / 0.98)), i = Math.floor(t), f = t - i, all = ramp(s, 7.6, 8.6); for (let n = 0; n < 7; n++) { const d = n < i ? 1 : n === i ? ramp(f, 0.55, 1) : 0; folk(X(n), 212, 7, 1 - d); gone(X(n), 212, 8, LAMP, d); if (d < 1 && n === i) { ell(X(n), 224, 18, 27); ink(GOLD, 0.8 * (1 - d), 1.3); } } const x = lerp(X(Math.max(0, i - 1)), X(i), ramp(f, 0, 0.35)); one(x, 238, PINK, 7, 1 - all); gone(x, 238, 8, PINK, all); for (let q = X(0); q < x - 10; q += 13) { ell(q, 252, 2.2, 1.3); fill(`rgba(${PINK},0.6)`); }
    },
    whose({ s, now }) {
      sky(1); far(196, 0.5); ground(202, '#17203d'); const x = 200, y = 214; one(x, y, PINK, 9.4); rings(x, y, 0.8, PINK, 2, 15, now); for (let n = 0; n < 7; n++) { const a = Math.PI * (1.02 + (n / 6) * 0.96), h = 104 + (n % 2) * 26, X = x + Math.cos(a) * (h + 26), Y = y + Math.sin(a) * h, k = ramp(s, 0.4 + n * 0.5, 1.4 + n * 0.5); folk(X, Y, 7.4); g.setLineDash([5, 6]); path([[lerp(X, x, 0.12), lerp(Y, y, 0.12)], [lerp(X, x, 0.12 + 0.72 * k), lerp(Y, y, 0.12 + 0.72 * k)]]); ink(GOLD, k * 0.85, 1.5); g.setLineDash([]); } for (const [a, b] of [[92, 250], [72, 238], [70, 260], [112, 262]]) pr(a, b, 6); say(96, 248, -0.4, now, PHAR, 1, 40, 12, 0.4);
    },
    risen({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 5), u = ramp(s, 0, 1.4); haze(200, -30, 380, 230, 0.5 + 0.8 * k, HOLY); ground(238, '#17203d'); for (let r = 0; r < 3; r++) for (let n = 0; n <= 14 + r * 4; n++) { const a = Math.PI * (0.08 + (n / (14 + r * 4)) * 0.84), rad = 150 - r * 28; one(200 + Math.cos(a) * rad * 1.5, -40 + Math.sin(a) * rad, HOLY, 2.6, (0.35 + 0.6 * k) * (0.8 + 0.2 * Math.sin(now * 1.6 + n))); } // 高处一排排的，是天使
      for (let n = 0; n < 8; n++) { const x0 = 60 + n * 40, y = lerp(238, 166 + (n % 2) * 26, k), c = n === 3 ? PINK : LAMP; ring(x0, 242, 7.4, c, 0.9 * (1 - k * 0.6), 1.4); if (n !== 3) { g.setLineDash([4, 5]); seg(x0, 242, 180, 242, GOLD, 0.6 * (1 - u), 1); g.setLineDash([]); } if (k > 0.01) { haze(x0, y, 30, 28, k, HOLY); one(x0, y, c, 6.8, k); ring(x0, y, 13, HOLY, 0.85 * k, 1.4); } }
    },
    bush({ s, now }) {
      sky(1); hills(176, L, R, 0.9); ground(182, '#231f34'); const x = 210, y = 238, f = ramp(s, 0.4, 2.6); haze(x, y - 50, 150 * f + 1, 120 * f + 1, 1.2); const fl = (a, h, w, c) => { shape([[a - w, y - 8], [a - w * 1.5, y - h * 0.5, a + Math.sin(now * 5 + a) * 4, y - h], [a + w * 1.5, y - h * 0.5, a + w, y - 8]]); g.closePath(); fill(c); }; if (f > 0.02) for (let n = 0; n < 9; n++) fl(x - 48 + n * 12, (54 + ((n * 37) % 5) * 11) * f * (1 + 0.08 * Math.sin(now * 6 + n * 2)), 8, n % 2 ? 'rgba(255,206,122,0.75)' : 'rgba(236,140,72,0.7)');
      for (let n = 0; n < 9; n++) { const a = (n - 4) * 0.24, h = 58 + (n % 3) * 11, ex = x + Math.sin(a) * h, ey = y - Math.cos(a) * h * 0.95; g.beginPath(); g.moveTo(x + (n - 4) * 2, y); g.quadraticCurveTo(x + Math.sin(a) * h * 0.4, y - h * 0.5, ex, ey); ink('124,98,72', 1, 2.2); for (let m = 0; m < 5; m++) { const q = 0.4 + m * 0.14, bx = x + Math.sin(a) * h * q, by = y - Math.cos(a) * h * 0.95 * q; for (const e of [-1, 1]) { ell(bx + e * 5, by - 3, 4.6, 2.2, e * -0.6); fill('#4a8264'); ink(LEAF, 1, 0.8); } } } // 着火，却没有烧掉
      named(84, 232, 7, 1, '236,196,120'); seg(68, 252, 68, 200, WOOD, 1, 2.6); say(x, 184, Math.PI * 0.86, now, HOLY, ramp(s, 3, 4), 50, 60, 0.35); tufts(214, 60, now, 30);
    },
    three({ s, now }) {
      sky(1); far(170, 0.6); ground(178, '#17203d'); haze(200, 0, 330, 190, 0.9 * ramp(s, 1, 6), HOLY); [70, 200, 330].forEach((x, n) => { const k = ramp(s, 0.8 + n * 1.5, 2.6 + n * 1.5), c = ['236,158,96', LAMP, '255,206,130'][n], y = 230; tent(x, 196, 1, 0.1 + 0.35 * k); gone(x, y, 9, c, 1 - k); if (k > 0) { haze(x, y, 60 * k + 1, 44 * k + 1, 1, c); one(x, y, c, 9, k); rings(x, y, 0.8 * k, HOLY, 2, 15, now); } });
    },
    silent({ s, now }) {
      yardStone(); const k = ramp(s, 0.4, 4.6), x = 120; for (let n = 0; n < 3; n++) box(x - 40 - n * 9, 184 + n * 9, 80 + n * 18, 9, '#39425f', STONE, 0.9, 1); gold(x, 176, 10); haze(x, 176, 110, 76, 1); rings(x, 176, 0.9, GOLD, 2, 18, now);
      for (let n = 0; n < 11; n++) { const [u, v] = RND[n + 3], x0 = 176 + (n % 4) * 19 + u * 8, y0 = 158 + Math.floor(n / 4) * 30 + v * 12, x1 = x0 + 84 + u * 36, X = lerp(x0, x1, k), Y = y0 + (n % 3 - 1) * 8 * k; pr(X, Y, 6.2, lerp(1, 0.72, k)); if (k > 0.05) for (let m = 1; m < 6; m++) { const q = X - m * 11; if (q > x0) { ell(q, Y + 9, 2, 1.2); fill(`rgba(${PHAR},${0.8 - m * 0.13})`); } } } // 一个个退开，不再说话
    },
    david({ s, now }) {
      room(now, {  }); haze(150, 170, 170, 100, 0.7, KING); throne(130, 226, 1.4); king(130, 158, 9.4, 1, now); lyre(248, 226, 1.45); haze(248, 200, 70, 60, 0.6); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; g.beginPath(); g.arc(248, 196, 40 + q * 34, (e < 0 ? Math.PI : 0) - 0.35, (e < 0 ? Math.PI : 0) + 0.35); ink(GOLD, 0.85 * (1 - q) * ramp(s, 0.6, 2), 1.5); } fade(ramp(s, 1.6, 3), () => scroll(338, 240, 78, 40, ramp(s, 2, 6), 1, 2));
    },
    seat({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 2.8), t = ramp(s, 2.6, 5), d = ramp(s, 5, 7); ground(250, '#17203d'); // 高处的光，没有样子；它的右边放着一个座位，给大卫称作主的那一位；仇敌成了脚凳
      haze(284, 60, 210, 150, 1.2, HOLY); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU, q = n % 2 ? 54 : 66; seg(284 + Math.cos(a) * 40, 84 + Math.sin(a) * 40, 284 + Math.cos(a) * q, 84 + Math.sin(a) * q, HOLY, 0.85, 1.4); } haze(284, 84, 46, 46, 1.6, HOLY); fade(k, () => throne(136, 164, 1.35)); if (t > 0) { const x = lerp(210, 136, t), y = lerp(150, 102, t); haze(x, y, 80, 60, t); gold(x, y, 9.4, t); rings(x, y, t, GOLD, 2, 16, now); }
      if (d > 0) fade(d, () => { for (let n = 0; n < 6; n++) one(106 + n * 12, 186, FOE, 4); box(100, 166, 72, 9, '#7a3a34', FOE, 1, 1.4); for (const e of [-32, 26]) box(136 + e, 175, 6, 14, '#7a3a34', FOE, 1, 1.1); }); king(216, 238, 7, 1, now); say(216, 230, -Math.PI / 2 - 0.45, now, KING, 1, 44, 24, 0.4);
    },
    robes({ s, now }) {
      day(0.45); far(140); ground(148, '#1f2844'); house(60, 180, 1.1, now, { stair: 0 }); house(340, 180, 1.1, now, { stair: 0 }); colonnade(118, 282, 176, 56, 32); for (const [x, y] of [[24, 214], [380, 212]]) { quad([[x - 22, y], [x - 16, y - 12], [x + 16, y - 12], [x + 22, y]], '#5a4430', WOOD, 1, 1.2); for (let n = 0; n < 5; n++) { ell(x - 12 + n * 6, y - 13, 3.4, 3); fill(['#d08a5a', '#9a62b4', '#c9a44e'][n % 3]); } }
      // 长袍：贴着光披下来，下摆拖在地上，边上有长穗子
      const m = s * 5; for (const [n, x0, y, z] of [[0, 104, 210, 1.1], [1, 226, 236, 1.35], [2, 326, 206, 1.05]]) { const x = x0 + m, w = (q) => Math.sin(q * 7 - s * 2.4 + n) * 2 * q; at(x, y, 0, () => { g.scale(z, z); const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.05) { A.push([-q * 78, -5 + q * 3 + w(q)]); B.push([-q * 84, 5 + q * 14 + w(q)]); } path([...A, ...B.reverse()]); g.closePath(); fill('#cfc6e0'); ink('255,255,255', 1, 1.4); for (const d of [0.35, 0.68]) { path(A.map(([a, b], i) => [a, lerp(b, B[20 - i][1], d)])); ink('118,98,150', 0.8, 1.2); } for (let d = 0; d <= 1.001; d += 0.125) { const X = lerp(-78, -84, d), Y = lerp(A[20][1], B[0][1], d); seg(X, Y, X - 8, Y + 2, '255,255,255', 0.9, 1.4); } for (const e of [16, 18]) seg(...A[e], ...B[20 - e], '96,120,200', 1, 2); }); pr(x, y, 9 * z); }
      for (const [n, x, y] of [[0, 46, 262], [1, 122, 266], [2, 176, 272], [3, 272, 270], [4, 324, 264], [5, 362, 258]]) { folk(x, y + Math.max(0, Math.sin(now * 1.6 + n)) * 4, 4.6); if (n % 2 === 0) say(x, y, -Math.PI / 2 + 0.3, now + n, LAMP, 0.9, 18, 8, 0.5); }
    },
    widow({ s, now }) {
      sky(0.9); far(150, 0.6); ground(158, '#1a2240'); const k = ramp(s, 0.6, 5); house(88, 208, 1.2, now, { stair: 0, lit: 1 - k * 0.9 }); // 左：寡妇的家一样样被搬走；右：站着祷告，话拖得很长
      one(50, 230, PINK, 6.4, lerp(1, 0.7, k)); [[96, 236, 0], [120, 240, 1], [78, 252, 2], [142, 236, 3]].forEach(([x, y, n]) => { const q = ramp(s, 0.8 + n * 1, 2.8 + n * 1), X = lerp(x, 258 + n * 25, q), Y = lerp(y, 256 - (n % 2) * 4, q) - Math.sin(q * Math.PI) * 26; if (q > 0.05) { g.setLineDash([3, 3]); ell(x, y - 6, 8, 5); ink(PALE, q * 0.9, 1); g.setLineDash([]); } if (n % 2) purse(X, Y, 1, 1); else jar(X, Y, 28, 1); });
      pr(296, 206, 10); haze(296, 206, 60, 46, 0.6, PHAR); for (let n = 0; n < 46; n++) { const q = n / 45, on = cl(s * 9 - n); ell(296 + Math.sin(q * 15 + now * 0.3) * (6 + 16 * q), 190 - q * 172, 2.5 - q * 0.7, 1.7 - q * 0.4); fill(`rgba(${PHAR},${on * (1 - q * 0.45) * (0.75 + 0.25 * Math.sin(now * 2 - n * 0.5))})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
