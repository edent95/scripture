// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《民数记》第 20 章故事版的画面：米利暗死，没有水，摩西用杖打磐石两下，以东不肯借路，亚伦死在何珥山顶。
// 摩西 金加一根杖，亚伦 橙，米利暗 淡粉，以利亚撒 珊瑚橙，以色列人 蓝白；以东人 赤陶色 EDOM，王大一点，金额带另放在地上。死 = 光灭了只剩一圈。上帝没有样子，只有光。
//
// ── 第 21–27 章也用的零件：import { landProps }；const H = landProps(K);  // 连同 numbers-19 的 cleanProps(K) 全部 ──
//   H.mount(x, y, w, h, c)  顶上宽平的石山，脚下中间在 (x, y)，半宽 w；H.up(x, y, w, h)(t)  上山的路，t 0 山脚 → 1 山顶
//   H.cliff(x, y, k)  大磐石，约 200 宽 130 高；H.pool(x, y, rx, ry, now, a)  一片水；H.plant(kind, x, y, k, now)  树：fig 无花果 | vine 葡萄 | pome 石榴 | wheat 麦子
//   H.mass(x, y, rx, ry, n, { r, c, seed, a })  一群散开的人；H.circlet(x, y, k)  平放着的金额带；H.spears(x, y, w, n, now, c, a)  一排拿矛的人；H.vineyard(x, y, w, rows, now)  一片葡萄园；H.well(x, y, k, 水多满, now)  石头垒的井
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, MIRIAM, MUD, RED, SAND, STRAW, WOOD, woodStaff } from './exodus-1.js';
import { BLUE, BRONZE, LINEN, PURPLE, SCARLET } from '../exodus-26.js';
import { ELEAZAR, cleanProps } from '../numbers-19.js';

export const EDOM = '236,150,116';
const WET = '150,206,255';
const RND = (() => { const r = seeded(2027); return Array.from({ length: 1200 }, () => r()); })();
const RIDGE = [[-1, 0], [-0.86, 0.2], [-0.74, 0.24], [-0.6, 0.52], [-0.5, 0.56], [-0.4, 0.84], [-0.3, 0.95], [-0.1, 0.92], [0.06, 1], [0.24, 0.96], [0.36, 0.8], [0.46, 0.6], [0.6, 0.55], [0.72, 0.3], [0.86, 0.22], [1, 0]];
const WAY = [[-0.62, -0.02], [-0.2, 0.13], [-0.46, 0.3], [0.06, 0.42], [-0.26, 0.6], [0.12, 0.74], [-0.02, 0.9]];

export function landProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, P = cleanProps(K), { fade, glow, quad, shape, spark } = P;
  const mount = (x, y, w, h, c = '#2c2a44') => { path(RIDGE.map(([u, v]) => [x + u * w, y - v * h])); g.closePath(); fill(c); ink(SAND, 0.9, 1.4); g.save(); path(RIDGE.map(([u, v]) => [x + u * w, y - v * h])); g.closePath(); g.clip(); for (let n = 0; n < 15; n++) { const u = -0.9 + n * 0.128, v = 0.3 + RND[n] * 0.6; path([[x + u * w, y - v * h], [x + (u * 1.06 + 0.02) * w, y - v * h * 0.6], [x + (u * 1.12 - 0.01) * w, y - v * h * 0.25], [x + u * 1.2 * w, y]]); ink(n % 2 ? SAND : PALE, 0.32, 1); } for (let n = 1; n < 6; n++) { const v = n / 6; path(Array.from({ length: 25 }, (_, i) => { const u = -1 + i / 12; return [x + u * w, y - (v + Math.sin(i * 1.7 + n * 2) * 0.025) * h]; })); ink(SAND, 0.14, 0.9); } g.restore(); };
  const up = (x, y, w, h) => (t) => { const m = cl(t) * (WAY.length - 1), i = Math.min(WAY.length - 2, Math.floor(m)), f = m - i; const at4 = (j) => WAY[Math.max(0, Math.min(WAY.length - 1, j))], cr = (d) => { const [a, b, c, e] = [at4(i - 1)[d], at4(i)[d], at4(i + 1)[d], at4(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - e) * f * f + (3 * b - a - 3 * c + e) * f ** 3); }; return [x + cr(0) * w, y - cr(1) * h]; };
  const trail = (x, y, w, h) => { const Q = up(x, y, w, h); path(Array.from({ length: 49 }, (_, n) => Q(n / 48))); ink(SAND, 0.5, 2); };
  const cliff = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const D = () => { path([[-104, 0], [-98, -40], [-84, -58], [-80, -92], [-56, -114], [-24, -120], [10, -130], [40, -122], [66, -108], [84, -66], [104, -44], [112, 0]]); g.closePath(); }; D(); const q = g.createLinearGradient(0, -130, 0, 0); q.addColorStop(0, '#5c4b54'); q.addColorStop(1, '#2d2840'); g.fillStyle = q; g.fill(); ink(SAND, 1, 1.8); g.save(); D(); g.clip(); for (const p of [[[-56, -114], [-44, -84], [-54, -48], [-44, 0]], [[-24, -120], [-16, -92], [-26, -62]], [[40, -122], [34, -90], [48, -56], [40, -8]], [[66, -108], [62, -72], [74, -44]], [[-84, -58], [-62, -50], [-54, -48]], [[48, -56], [74, -44], [104, -44]]]) { path(p); ink(SAND, 0.5, 1.1); } for (let n = 0; n < 32; n++) { const a = -88 + RND[n + 200] * 186, b = -112 + RND[n + 240] * 104; seg(a, b, a + 9, b + 10, PALE, 0.26, 0.7); } g.restore(); });
  const pool = (x, y, rx, ry, now, a = 1) => fade(a, () => { const S = () => { g.beginPath(); for (let n = 0; n <= 40; n++) { const t = (n / 40) * TAU, r = 1 + Math.sin(t * 3 + 1) * 0.07 + Math.sin(t * 5) * 0.04; g.lineTo(x + Math.cos(t) * rx * r, y + Math.sin(t) * ry * r); } g.closePath(); }; S(); fill('#2f6296'); ink(WET, 0.95, 1.4); g.save(); S(); g.clip(); for (let n = 0; n < 9; n++) { const yy = y - ry + (n + 0.6) * ry * 0.23, u = Math.sin(now * 0.7 + n * 2) * rx * 0.14; path(Array.from({ length: 13 }, (_, i) => [x + u + (i / 6 - 1) * rx * (0.35 + (n % 3) * 0.16), yy + Math.sin(i * 1.1 + now + n) * 1.1])); ink(LAMP, 0.55, 1); } g.restore(); });
  const leafy = (r, list, c, l) => { for (const [a, b, z] of list) { shape(Array.from({ length: 10 }, (_, n) => { const t = (n / 9) * TAU, q = z * r * (n % 2 ? 1.08 : 0.9); return n ? [a + Math.cos(t - 0.35) * q * 1.2, b + Math.sin(t - 0.35) * q, a + Math.cos(t) * q, b + Math.sin(t) * q * 0.86] : [a + q, b]; })); g.closePath(); fill(c); ink(l, 0.95, 1.1); } };
  const PLANT = {
    fig: () => { shape([[-5, 0], [-2, -14, -4, -28]]); ink('150,120,96', 1, 5); shape([[-4, -26], [-14, -36, -20, -44]]); ink('150,120,96', 1, 3); shape([[-3, -26], [8, -36, 16, -46]]); ink('150,120,96', 1, 3); leafy(1, [[-20, -48, 13], [17, -50, 14], [-2, -60, 16], [-6, -42, 10]], '#26483c', '150,206,150'); for (const [a, b] of [[-24, -40], [-12, -50], [6, -44], [22, -44], [2, -62], [12, -58]]) { shape([[a, b - 4], [a + 5, b + 2, a, b + 5], [a - 5, b + 2, a, b - 4]]); g.closePath(); fill('#7a4a80'); ink('226,176,220', 1, 0.8); } },
    pome: () => { shape([[0, 0], [-4, -14, 1, -28]]); ink('150,120,96', 1, 4); leafy(1, [[-13, -40, 11], [13, -40, 12], [0, -52, 13], [0, -34, 9]], '#254440', '140,204,160'); for (const [a, b] of [[-16, -34], [-5, -46], [9, -34], [17, -46], [2, -58]]) { ell(a, b, 4.4, 4.4); fill('#a63a34'); ink('255,170,140', 1, 0.9); for (const e of [-1.6, 0, 1.6]) seg(a + e * 0.6, b + 4, a + e, b + 6.6, '255,170,140', 1, 0.9); } },
    vine: () => { seg(-34, 0, -34, -34, WOOD, 1, 2.4); seg(34, 0, 34, -34, WOOD, 1, 2.4); seg(-38, -34, 38, -34, WOOD, 1, 2); shape([[-22, 0], [-26, -20, -10, -34], [6, -42, 30, -34]]); ink('150,120,96', 1, 2.8); for (const a of [-28, -16, -4, 8, 20, 31]) leafy(1, [[a, -37 + (a % 3), 6.4]], '#2a4c3a', '160,214,150'); for (const a of [-20, 2, 24]) for (const [u, v] of [[-3, 0], [0, 0], [3, 0], [-1.6, 3.4], [1.6, 3.4], [0, 6.8]]) { ell(a + u, -27 + v, 2.1, 2.1); fill('#6a4a9a'); ink('206,180,246', 1, 0.6); } },
    wheat: (now) => { for (let n = -4; n <= 4; n++) { const w = Math.sin(now * 1.1 + n) * 1.6, tx = n * 4 + w, h = 26 + (n % 2) * 4; shape([[n * 2.6, 0], [n * 3, -h * 0.6, tx, -h]]); ink('214,190,110', 1, 1.2); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(tx + e * 1.7, -h - 2 + m * 3, 1.2, 2, e * 0.5); fill('rgba(240,210,130,1)'); } } },
  };
  const plant = (kind, x, y, k, now = 0, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); PLANT[kind](now); }));
  const vineyard = (x, y, w, rows, now) => { for (let r = 0; r < rows; r++) { const k = 0.42 + r * 0.12, yy = y + r * (15 + r * 4), n = Math.ceil(w / (76 * k)); for (let m = 0; m < n; m++) plant('vine', x + (m + 0.5) * 76 * k + r * 4, yy, k, now); } };
  const mass = (x, y, rx, ry, n, { r = 3.2, c = LAMP, seed = 0, a = 1 } = {}) => { for (let m = 0; m < n; m++) { const t = RND[(m + seed) % 1200] * TAU, d = Math.sqrt(RND[(m * 7 + seed + 311) % 1200]); spark(x + Math.cos(t) * rx * d, y + Math.sin(t) * ry * d, r * (0.85 + RND[(m + seed + 90) % 1200] * 0.35), c, a); } };
  const circlet = (x, y, k = 1, a = 1) => fade(a, () => { g.beginPath(); g.ellipse(x, y, 14 * k, 6 * k, 0, Math.PI, TAU); ink('150,108,48', 1, 3.6 * k); g.beginPath(); g.ellipse(x, y, 14 * k, 6 * k, 0, 0, Math.PI); ink('255,232,170', 1, 5 * k); g.beginPath(); g.ellipse(x, y, 14 * k, 6 * k, 0, 0, Math.PI); ink('200,150,62', 1, 3 * k); });
  const spears = (x, y, w, n, now, c = EDOM, a = 1, tilt = 0.12) => fade(a, () => { for (let m = 0; m < n; m++) { const X = x + ((m + 0.5) / n - 0.5) * w + (RND[m + 40] - 0.5) * 10, Y = y + (RND[m + 70] - 0.5) * 26, h = 38 + RND[m + 100] * 8; at(X + 5, Y + 7, tilt + (RND[m + 130] - 0.5) * 0.1, () => { seg(0, 0, 0, -h, WOOD, 1, 1.6); quad([[0, -h - 9], [2.8, -h - 2], [0, -h + 1], [-2.8, -h - 2]], '#c08a4c', STRAW, 1, 0.8); }); K.light(X, Y, 4.2, c, 1); } });
  /** 大祭司的衣服，叠好平放在一块平石上：(x, y) 石面中间 */
  const robes = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k);
    const cloth = (pts, c, l, w = 1.3) => { shape(pts); g.closePath(); fill(c); ink(l, 1, w); };
    cloth([[-50, 10], [-54, 17, -46, 19], [-20, 25, 6, 21], [30, 24, 46, 18], [52, 14, 47, 9], [0, 14, -50, 10]], '#a59d90', LINEN);
    cloth([[-48, 9], [-52, -2, -40, -9], [-30, -18, -8, -15], [16, -20, 40, -15], [58, -10, 52, 3], [54, 12, 40, 14], [18, 18, -4, 14], [-30, 19, -48, 9]], '#28448c', '170,196,255', 1.5);
    for (const [a, b, c, d, e, f] of [[-40, -8, -26, 0, -34, 12], [-22, -15, -10, -2, -18, 14], [22, -16, 32, -4, 24, 14], [42, -13, 46, -2, 38, 13]]) { shape([[a, b], [c, d, e, f]]); ink('120,154,240', 0.8, 1.2); }
    for (let n = 0; n < 10; n++) { const u = -44 + n * 9.4, v = 15 + Math.sin(n * 0.9) * 2; cloth([[u - 2, v], [u - 3, v + 6, u, v + 7], [u + 3, v + 6, u + 2, v]], n % 2 ? '#e8c06a' : '#a3414a', n % 2 ? '255,232,180' : '240,130,120', 0.8); }
    cloth([[-22, 4], [-20, -10, -6, -14], [10, -17, 26, -13], [32, -4, 24, 5], [4, 10, -22, 4]], '#7a5a26', '255,226,150', 1.2); for (const [n, c] of [[0, PURPLE], [1, SCARLET], [2, LINEN], [3, BLUE]]) { shape([[-20 + n * 1.6, 1 - n * 4], [4, 6 - n * 4.4, 25, 1.6 - n * 4]]); ink(c, 1, 2); }
    shape([[-30, 2], [-44, 14, -36, 26], [-28, 36, -38, 46]]); ink('60,30,40', 1, 7); shape([[-30, 2], [-44, 14, -36, 26], [-28, 36, -38, 46]]); ink(SCARLET, 1, 4.6); shape([[-30, 2], [-44, 14, -36, 26], [-28, 36, -38, 46]]); ink(LINEN, 0.8, 1.2); for (const e of [-3, 0, 3]) seg(-38 + e * 0.6, 46, -40 + e, 53, SCARLET, 1, 1.2); }));
  /** 井：一圈大小不齐的石头垒的矮沿，井口暗；full 水有多满 */
  const well = (x, y, k, full = 0.3, now = 0) => at(x, y, 0, () => { g.scale(k, k); const st = (t, up) => { const X = Math.cos(t) * 34, Y = Math.sin(t) * 11, w = 7 + RND[Math.round(t * 9) + 30] * 3, h = 8 + RND[Math.round(t * 7) + 60] * 4; path([[X - w, Y + 1], [X - w * 0.9, Y - h * 0.8 - up], [X - w * 0.1, Y - h - up], [X + w * 0.8, Y - h * 0.8 - up], [X + w, Y + 1]]); g.closePath(); fill(Math.round(t * 5) % 2 ? '#5a5168' : '#4b4460'); ink('214,204,216', 1, 1.1); }; for (let n = 0; n < 7; n++) st(Math.PI * (1.04 + n * 0.153), 0); ell(0, -2, 29, 8.4); fill('#0c1122'); if (full > 0) { ell(0, lerp(4, -4, full), lerp(18, 28, full), lerp(3.6, 8, full)); fill('#2f6296'); for (let n = 0; n < 3; n++) seg(-14 + n * 9 + Math.sin(now + n) * 2, lerp(4, -4, full) - 2 + n * 2, -4 + n * 9 + Math.sin(now + n) * 2, lerp(4, -4, full) - 2 + n * 2, LAMP, 0.8, 1); } for (let n = 0; n < 8; n++) st(Math.PI * (0.98 - n * 0.137), 0); });
  return { ...P, circlet, cliff, mass, mount, plant, pool, robes, spears, trail, up, vineyard, well };
}

export const BEATS = [
  ['在加低斯住下来', 'arrive', 7.5], ['米利暗死在那里', 'miriam', 8],
  ['会众聚起来', 'crowd', 7], ['我们的弟兄死在耶和华面前', 'wish', 7], ['为什么把他们从埃及领到', 'barren', 7.5],
  ['脸伏在地上', 'bow', 7], ['当着他们的面对那块磐石说话', 'speak', 7], ['从耶和华面前拿了那根杖', 'take', 7.5],
  ['会众都聚到磐石前面', 'gather', 7], ['用他的杖打了磐石两下', 'strike', 7.5], ['就有很多水流出来', 'drink', 8], ['因为你们不信我', 'shut', 8], ['这水就叫米利巴', 'meribah', 7],
  ['派使者去见以东王', 'send', 7.5], ['使者把往事讲了一遍', 'egypt', 8], ['他们只求借路', 'road', 7.5],
  ['你不可从我这里过', 'no', 7], ['以色列人再求', 'pay', 7], ['带着大队人马', 'army', 8],
  ['就在以东地的边界上', 'hor', 7.5], ['亚伦要归到他本族的人那里去了', 'told', 7.5],
  ['当着全会众的面上了', 'climb', 8], ['把亚伦的衣服脱下来', 'robe', 8], ['亚伦就死在山顶上', 'death', 7.5], ['摩西和以利亚撒下了山', 'down', 7.5], ['哭了三十天', 'weep', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, light, path, seg, sky } = K, H = landProps(K), { circlet, cliff, dull, earth, far, fade, folk, foe, frontView, glow, graves, holy, land, longTent, mass, moonAt, moses, mount, one, plant, pool, pot, prints, quad, robes, rock, shape, sheep, shrine, shrub, spark, spears, spent, stack, straw, stream, tents, trail, up, view, vineyard, words } = H;
  const { donkey, ox, well } = H;
  const crags = (y, n = 5, seed = 0) => { for (let m = 0; m < n; m++) mount(L + ((m + 0.5 + (RND[m + seed] - 0.5) * 0.5) / n) * (R - L), y + 2, 90 + RND[m + seed + 9] * 60, 34 + RND[m + seed + 18] * 34, '#26253f'); };
  const dry = (y0, y1, n = 24) => { for (let m = 0; m < n; m++) { const x = L + ((m + RND[m]) / n) * (R - L), v = RND[m + 40], y = lerp(y0, y1, v), z = 0.5 + v * 0.7; path([[x, y], [x + 14 * z, y + 4 * z], [x + 25 * z, y - 2 * z], [x + 42 * z, y + 4 * z]]); ink('18,14,24', 0.8, 1.5); path([[x + 14 * z, y + 4 * z], [x + 9 * z, y + 13 * z]]); ink('18,14,24', 0.8, 1.3); } };
  const aaron = (x, y, r = 8, now = 0) => one(x, y, AARON, r, 1, now);
  const hitStaff = (x, y, len, t) => at(x, y, t, () => woodStaff(K, 0, -len, 3.2));
  const CROWD = (x, y) => mass(x, y, 150, 20, 70, { r: 3.2, seed: 40 });
  return {
    arrive: ({ s, now }) => {
      // 长长的一队人从远处弯弯地走来，帐篷一顶顶支起
      const q = 0.5 + 0.5 * ramp(s, 0, 6.6); sky(0.6); dawn(0.5); crags(132, 6); far(130, 0.3); earth(134, '#35293a', SAND, 0.6); dry(180, 276, 18); const P = (t) => [lerp(470, 120, t) + Math.sin(t * 6) * 60, lerp(138, 216, t)]; for (let n = 0; n < 90; n++) { const t = q * 1.15 - n * 0.011; if (t < 0) continue; const [x, y] = P(Math.min(t, 1)), e = t > 0.9 ? 1 : 0.4; spark(x + (RND[n] - 0.5) * 100 * e, y + (RND[n + 100] - 0.5) * 44 * e, lerp(1.8, 3.2, Math.min(1, t)), LAMP); } [[40, 176, 0.7], [128, 168, 0.62], [214, 180, 0.72], [70, 232, 0.95], [-60, 200, 0.85], [-170, 190, 0.8]].forEach(([x, y, k], n) => { const a = ramp(s, 3 + n * 0.5, 4 + n * 0.5); longTent(x, y, k * (0.5 + 0.5 * a), 0.6, a); }); const [mx, my] = P(Math.min(1, q * 1.15)); moses(mx + 50 * q, my + 24 * q, lerp(1, 1.7, q)); one(mx + 50 * q + 24, my + 26 * q, AARON, lerp(4, 7, q), 1, now); one(mx + 50 * q + 42, my + 20 * q, MIRIAM, lerp(4, 7, q), 1, now);
    },
    miriam: ({ s, now }) => {
      // 淡粉的光暗下去，熄成一圈；石头合上；两个兄弟守在旁边
      const a = ramp(s, 0.8, 3), b = ramp(s, 3.6, 6.4); sky(1); dawn(0.12); crags(138, 6, 20); far(136, 0.3); earth(140, '#28223a', SAND, 0.5); tents([[-60, 172, 0.7], [440, 168, 0.66], [520, 180, 0.7]], 0.4); if (b < 0.98) { one(210, 226, MIRIAM, 9, 1 - a, now); spent(210, 226, 8, a * (1 - b)); } if (b > 0) fade(Math.min(1, b * 1.6), () => graves(204, 234, 1.5 * (0.7 + 0.3 * b))); glow(204, 220, 90, 0.18 * (1 - a), MIRIAM); moses(98, 220, 1.9); aaron(326, 224, 8, now);
    },
    crowd: ({ s, now }) => {
      // 罐子空了倒在地上；人从四面压过来，把两个人围在中间
      const q = ramp(s, 0, 5); land(120, 0.55); dry(150, 276); tents([[30, 146, 0.56], [330, 144, 0.54], [-70, 150, 0.6], [440, 148, 0.56]], 0.2); for (let n = 0; n < 90; n++) { const t = RND[n + 300] * TAU, d = lerp(250, 74 + RND[n + 420] * 90, ramp(q, RND[n] * 0.4, 0.6 + RND[n] * 0.4)); spark(200 + Math.cos(t) * d, 208 + Math.sin(t) * d * 0.36, 3.4, LAMP); } moses(186, 206, 1.9); aaron(222, 212, 8, now); for (const [x, y, r, h] of [[86, 262, 1.5, 34], [312, 260, -1.4, 38]]) at(x, y, r, () => pot(0, 0, h, 1));
    },
    wish: ({ s, now }) => {
      // 他们身后，一圈圈灭了的光：从前死在路上的弟兄
      sky(1); dawn(0.1); far(106, 0.5); earth(110, '#211e33', SAND, 0.4); const q = ramp(s, 0.2, 5.4); for (let n = 0; n < 34; n++) { const x = 20 + ((n * 0.618) % 1) * 360, y = 126 + RND[n + 500] * 58; spent(x + (RND[n] - 0.5) * 20, y, 3.6 + (y - 120) * 0.03, ramp(q, RND[n + 60] * 0.7, 0.3 + RND[n + 60] * 0.7)); } mass(200, 238, 150, 22, 60, { r: 3.8, seed: 80 }); for (let n = 0; n < 16; n++) { const t = (now * 0.13 + RND[n]) % 1; ell(70 + RND[n + 20] * 260, lerp(226, 170, t), 1.8, 1.8); fill(`rgba(${LAMP},${0.8 * Math.sin(t * Math.PI)})`); }
    },
    barren: ({ s, now }) => {
      // 想着的无花果、葡萄、石榴和麦子，一样样化成沙吹走，只剩干裂的地
      land(150, 0.6); dry(168, 280, 30); [['fig', 66, 232, 1.5], ['vine', 162, 240, 1.25], ['pome', 262, 234, 1.5], ['wheat', 344, 242, 1.5]].forEach(([k, x, y, z], n) => { const b = ramp(s, 1.6 + n * 1.05, 2.9 + n * 1.05); plant(k, x, y, z, now, 1 - b * 0.9); if (b > 0) for (let m = 0; m < 34; m++) { const t = b * (0.4 + RND[m + n * 40]); ell(x + (RND[m + 200 + n * 9] - 0.5) * 70 + t * 70, y - RND[m + 260] * 70 * (1 - t * 0.7), 1.5, 1.1); fill(`rgba(${SAND},${0.8 * Math.sin(Math.PI * cl(t * 0.8))})`); } }); at(212, 270, 1.45, () => pot(0, 0, 32, 1));
    },
    bow: ({ s, now }) => {
      // 两点光来到会幕门口，低低地贴到地上；门上的光亮起来
      const q = ramp(s, 0, 2.4), b = ramp(s, 2.4, 3.4), a = ramp(s, 3.2, 6); land(108, 0.22); const V = frontView({ x: 222, y: 200, k: 13 }); glow(222, 130, 190, 0.2 + 0.4 * a); shrine(V, now, { screen: 1 }); glow(...V(30, 5, 9), 70 + 40 * a, 0.95 * a, CORE); const y = lerp(lerp(290, 232, q), 250, b); at(lerp(120, 178, q) + 16, 256, 1.45 * b, () => woodStaff(K, 0, -52, 3.2)); light(lerp(120, 178, q), y, 7.6, GOLD, 1); aaron(lerp(330, 274, q), y, 7.6, now); mass(20, 250, 60, 18, 18, { seed: 10 }); mass(390, 250, 50, 18, 16, { seed: 60 });
    },
    speak: ({ s, now }) => {
      // 吩咐的是说话：话一颗颗落在磐石上，石头里透出水光
      const a = ramp(s, 1.4, 6); sky(1); dawn(0.14); far(122, 0.5); earth(126, '#2a243a', SAND, 0.5); cliff(272, 218, 1.12); glow(268, 160, 80, 0.5 * a, WET); shape([[262, 122], [280, 146, 266, 168], [252, 192, 268, 218]]); ink(WET, a, 4); shape([[262, 122], [280, 146, 266, 168], [252, 192, 268, 218]]); ink('240,250,255', a, 1.4); words(98, 214, 252, 164, now, CORE, 1, 26, 22); moses(78, 226, 2); aaron(116, 238, 8, now); glow(78, 40, 170, 0.2, CORE);
    },
    take: ({ s, now }) => {
      // 杖放在帐幕里、柜子前面；摩西进去，拿了出来
      const a = ramp(s, 0, 2.6), b = ramp(s, 3.4, 6.6); sky(1); dawn(0.1); far(108, 0.5); earth(116, '#241f34', SAND, 0.4); const V = view({ x: 204, y: 214, k: 10.4 }); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 0.35, table: 1, lamps: 7, incense: 1 }); glow(...V(5, 5, 3), 80, 0.6, CORE); const [sx, sy] = V(12, 2, 0), [mx, my] = V(lerp(lerp(38, 14.5, a), 36, b), 2, 0); if (s < 3) hitStaff(sx, sy + 2, 56, 0.1); if (s < 3) light(mx, my - 8, 7.6, GOLD, 1); else moses(mx, my - 8, 1.8);
    },
    gather: ({ s, now }) => {
      // 人都到磐石前面来；摩西大声责备他们
      const q = ramp(s, 0, 3.6); land(118, 0.5); cliff(252, 176, 0.92); for (let n = 0; n < 100; n++) { const u = RND[n + 600], v = RND[n + 720], x1 = 20 + u * 360, y1 = 226 + v * 44; spark(lerp(x1 + (x1 - 200) * 1.4, x1, q), lerp(y1 + 30, y1, q), 3.4, LAMP); } const a = ramp(s, 2.6, 4); moses(168, 190, 1.9); aaron(204, 196, 7.6, now); if (a > 0) for (let n = 0; n < 40; n++) { const t = (now * 0.4 + RND[n + 30]) % 1, z = 0.3 + RND[n + 90] * 2.5, d = 16 + t * 90; ell(168 + Math.cos(z) * d, 196 + Math.sin(z) * d * 0.6, 2, 2); fill(`rgba(255,190,130,${a * (1 - t)})`); }
    },
    strike: ({ s, now }) => {
      // 杖打在磐石上：一下，再一下；石缝裂开，水冒出来
      const h = (t0) => Math.max(0, 1 - Math.abs(s - t0) / 0.7), sw = s < 1.5 ? lerp(-0.75, 0.62, ramp(s, 0.7, 1.4)) : s < 2.6 ? lerp(0.62, -0.75, ramp(s, 1.6, 2.6)) : s < 3.6 ? lerp(-0.75, 0.62, ramp(s, 3, 3.6)) : 0.62; land(140, 0.4); cliff(268, 234, 1.45); const one1 = ramp(s, 1.3, 1.6), two = ramp(s, 3.5, 3.9), w = ramp(s, 3.8, 6.6); if (one1 > 0) { path([[178, 158], [192, 150], [204, 160], [218, 152]]); ink('255,226,170', one1, 2); } if (two > 0) { path([[180, 168], [194, 178], [206, 170], [224, 186], [236, 180]]); ink('255,226,170', two, 2.4); } glow(182, 162, 60, 0.9 * Math.max(h(1.45), h(3.6)), CORE); for (let n = 0; n < 16; n++) for (const t0 of [1.4, 3.6]) { const t = (s - t0) / 0.9; if (t < 0 || t > 1) continue; const z = 2.2 + RND[n] * 2.4; ell(182 + Math.cos(z) * t * 60, 162 + Math.sin(z) * t * 46 + t * t * 30, 2, 2); fill(`rgba(${CORE},${1 - t})`); } if (w > 0) { shape([[186, 170], [176, 196, 182, 214], [170, 236, 158, 250 + 6 * w], [200, 262, 216, 250], [198, 232, 202, 208], [206, 188, 200, 172]]); g.closePath(); g.globalAlpha = w; fill('#3a76b4'); ink(WET, 1, 1.4); g.globalAlpha = 1; for (let n = 0; n < 9; n++) { const t = (now * 0.8 + n / 9) % 1; seg(188 + (n % 3) * 4 - t * 6, 172 + t * 74, 187 + (n % 3) * 4 - t * 8, 182 + t * 74, '230,244,255', 0.9 * w, 1.3); } } hitStaff(126, 224, 82, sw); light(116, 218, 9.6, GOLD, 1); aaron(66, 232, 8.4, now);
    },
    drink: ({ s, now }) => {
      // 水大股流出来，积成一片；人和牛、羊、驴都来喝
      const q = ramp(s, 0, 3.4), b = ramp(s, 1, 5.4); land(112, 0.5); cliff(206, 164, 0.88); shape([[190, 92], [178, 128, 186, 164], [170, 180, 168, 200], [246, 200], [240, 180, 224, 164], [214, 130, 218, 92], [204, 86, 190, 92]]); g.closePath(); fill('#3a76b4'); ink(WET, 1, 1.4); for (let n = 0; n < 16; n++) { const t = (now * 0.7 + RND[n]) % 1, x = 192 + RND[n + 20] * 24; seg(x, 94 + t * 80, x - 1, 106 + t * 80, '230,244,255', 0.9, 1.4); } pool(204, 212, 122 * (0.4 + 0.6 * q), 25 * (0.4 + 0.6 * q), now); ox(lerp(-70, 44, b), 226, 0.86, b < 1 ? now * 4 : 0.5); sheep(lerp(-40, 66, b), 256, 0.95, b < 1 ? now * 5 : 1, b); sheep(lerp(-90, 24, b), 262, 0.9, b < 1 ? now * 5 : 2, b); donkey(lerp(480, 346, b), 226, 0.74, b < 1 ? now * 4 : 0, 0, -1); for (let n = 0; n < 46; n++) { const x1 = 110 + RND[n + 40] * 230, y1 = 244 + RND[n + 90] * 26; spark(lerp(x1 + (x1 - 200) * 0.6, x1, b), lerp(y1 + 50, y1, b), 3.6, LAMP); }
    },
    shut: ({ s, now }) => {
      // 众人往远处那片亮着的绿地走去；摩西和亚伦停在山这边
      const q = ramp(s, 0, 6.4); sky(0.8); dawn(0.3); glow(330, 118, 170, 0.5, '180,226,150'); K.hills(120, L - 100, R + 100, 0.7); g.fillStyle = '#2c4638'; g.fillRect(L, 118, R - L, 60); for (let n = 0; n < 15; n++) plant(['fig', 'pome', 'wheat', 'vine'][n % 4], 150 + n * 44 + RND[n] * 14, 134 + (n % 3) * 8, 0.42, now); path([[L, 168], [-100, 150], [40, 158], [140, 178], [260, 160], [420, 176], [600, 156], [R, 170], [R, 700], [L, 700]]); g.closePath(); fill('#30283c'); ink(SAND, 0.9, 1.3); dry(200, 280, 12); const P = (t) => [lerp(60, 318, t) + Math.sin(t * 5) * 20, lerp(258, 132, t)]; for (let n = 0; n < 80; n++) { const t = q * 1.25 - n * 0.0098; if (t < 0) { const [x, y] = P(0); spark(x + (RND[n] - 0.5) * 70, y + (RND[n + 9] - 0.5) * 20, 3.4, LAMP); continue; } const [x, y] = P(Math.min(1, t)); spark(x + (RND[n] - 0.5) * 40 * (1 - Math.min(1, t) * 0.6) + Math.min(1, t) ** 6 * (RND[n + 40] - 0.5) * 130, y + (RND[n + 100] - 0.5) * 12, lerp(3.4, 2, Math.min(1, t)), LAMP); } moses(228, 232, 1.9); aaron(268, 238, 8, now);
    },
    meribah: ({ s, now }) => {
      // 吵闹停了，水还在；光落在水面上
      const a = ramp(s, 0.2, 5); sky(1); dawn(0.1); far(112, 0.5); earth(116, '#241f35', SAND, 0.4); cliff(200, 158, 0.72); pool(200, 212, 150, 32, now); glow(200, 196, 170, 0.75 * a, CORE); for (let n = 0; n < 34; n++) { const t = (now * 0.12 + RND[n]) % 1; ell(70 + RND[n + 40] * 260, lerp(20, 212, t), 1.8, 1.8); fill(`rgba(${CORE},${a * Math.sin(Math.PI * t)})`); } for (const [x, y, n, d] of [[60, 250, 22, 0], [150, 262, 24, 90], [262, 260, 24, 180], [346, 248, 20, 270]]) mass(lerp(x + (x - 200) * 0.5, x, a), y, 40, 10, n, { r: 3.4, seed: 300 + d });
    },
    send: ({ s, now }) => {
      // 几个使者从营地上路，走向石山里的以东王
      const q = ramp(s, 0, 6.2), P = (t) => [lerp(84, 286, t), lerp(244, 196, t) + Math.sin(t * 5) * 8]; land(130, 0.55); mount(392, 178, 190, 112, '#4a2f38'); mount(520, 170, 170, 130, '#432b36'); for (const [x, y] of [[330, 150], [358, 126], [392, 112], [412, 142], [372, 156]]) { quad([[x - 9, y], [x - 8, y - 12], [x + 9, y - 12], [x + 10, y]], '#6a4238', EDOM, 1, 1); ell(x, y - 5, 2, 3); fill('#ffd08a'); } tents([[-40, 180, 0.8], [40, 172, 0.7], [-100, 210, 0.9], [20, 222, 0.95]], 0.6); moses(62, 250, 1.7); prints(P, q, LAMP, 1.1, 0.05); for (let n = 0; n < 3; n++) { const [x, y] = P(cl(q - n * 0.05)); light(x - n * 5, y - 6 + (n % 2) * 9, 5.4, LAMP, 1); } one(334, 196, EDOM, 9.4, 1, now); circlet(366, 212, 1); for (const [x, y] of [[312, 176], [372, 184]]) light(x, y, 4.4, EDOM, 1);
    },
    egypt: ({ s, now }) => {
      // 往事：在埃及搬砖受苦；呼求升上去；一位使者的光领他们出来
      const a = ramp(s, 1.4, 3.4), b = ramp(s, 3.6, 7.2); sky(1); dawn(0.35); far(136, 0.5); earth(140, '#33293a', SAND, 0.6); H.pyramid(40, 142, 0.62); H.pyramid(-90, 142, 0.8); stack(20, 236, 7, 5, 15, 8); straw(140, 244, 0.7); H.boss(28, 176, 1.1, now, 1, 0.5 * (1 - b)); H.boss(164, 192, 1.1, now, -1, 0.5 * (1 - b)); for (let n = 0; n < 24; n++) { const t = (now * 0.2 + RND[n]) % 1; ell(60 + RND[n + 20] * 100, lerp(200, 20, t), 1.8, 1.8); fill(`rgba(${LAMP},${a * (1 - b) * Math.sin(Math.PI * t)})`); } for (let n = 0; n < 44; n++) { const x0 = 44 + RND[n + 200] * 110, y0 = 214 + RND[n + 260] * 46, k = ramp(b, RND[n] * 0.4, 0.6 + RND[n] * 0.4); spark(lerp(x0, 210 + RND[n + 300] * 120, k), lerp(y0, 214 + RND[n + 330] * 44, k), 3.4, LAMP); } const lx = lerp(200, 356, b), ly = lerp(80, 196, a); glow(lx, ly, 100, 0.8 * a, '255,250,236'); light(lx, ly, 10, '255,250,236', a);
    },
    road: ({ s, now }) => {
      // 一条大路笔直往前；两边的麦田、葡萄园、井，谁也不踩、不碰
      const q = ramp(s, 0, 6.8); land(112, 0.6); K.hills(112, L, R, 0.5); g.fillStyle = '#34462f'; g.fillRect(L, 114, R - L, 600); for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) plant('wheat', 150 - n * 40 - r * 14 + RND[n + r * 9] * 12, 134 + r * 28, 0.55 + r * 0.16, now); vineyard(262, 142, 330, 4, now); path([[186, 114], [206, 114], [290, 320], [96, 320]]); g.closePath(); fill('#8a6c54'); ink(STRAW, 0.9, 1.4); for (let n = 0; n < 24; n++) { const v = RND[n], y = 118 + v * 160; ell(196 + (RND[n + 30] - 0.5) * (18 + v * 130), y, 2 + v * 3, 1 + v); fill('rgba(60,44,40,0.5)'); } well(322, 252, 0.8, 0.4, now); for (let n = 0; n < 70; n++) { const t = q * 1.3 - n * 0.012 + 0.05; if (t < 0) continue; const u = Math.min(1, t), y = lerp(276, 122, u ** 0.7), w = lerp(80, 8, u ** 0.7); spark(196 + (RND[n + 500] - 0.5) * w * 1.1, y, lerp(4, 1.6, u), LAMP); } const u = Math.min(1, q * 0.55), yy = lerp(270, 150, u); moses(194, yy, lerp(1.9, 1, u));
    },
    no: ({ s, now }) => {
      // 以东王拦在界上，刀横在使者面前
      const q = ramp(s, 0, 2.2), b = ramp(s, 1.6, 3), c = ramp(s, 4, 6.4); land(128, 0.32); mount(386, 172, 200, 120, '#4a2f38'); one(316, 212, EDOM, 11, 1, now); circlet(362, 236, 1.2); spears(384, 186, 120, 6, now, EDOM, 1, -0.05); for (const [x, y, n] of [[108, 214, 0], [84, 230, 1], [124, 238, 2]]) light(lerp(lerp(x - 90, x + 50, q), x, c), y, 6.4, LAMP, 1); at(lerp(292, 236, b), 262, -1.12, () => fade(b, () => { path([[-6.4, 0], [-5.4, -16], [-6.6, -38], [-5, -54], [0, -68], [5, -54], [6.6, -38], [5.4, -16], [6.4, 0]]); g.closePath(); fill('#8c6a48'); ink('255,226,180', 1, 1.6); seg(0, -6, 0, -56, '255,240,206', 0.8, 1.2); seg(0, 0, 0, 16, '104,68,44', 1, 6.4); ell(0, 18, 5, 3); fill('#6a4830'); ink('255,226,180', 1, 1); })); glow(212, 244, 60, 0.35 * b, EDOM);
    },
    pay: ({ s, now }) => {
      // 使者回来，把称好的碎银放在井边：喝了水就付钱
      const q = ramp(s, 0, 2.6), b = ramp(s, 2.4, 5.6); land(126, 0.42); mount(420, 170, 190, 110, '#4a2f38'); one(352, 190, EDOM, 10, 1, now); circlet(382, 212, 1); well(210, 230, 1.15, 0.4, now); pot(286, 246, 34, 1); for (let n = 0; n < 11; n++) { const t = ramp(b, n / 14, n / 14 + 0.25); if (t <= 0) continue; const x = lerp(96, 124 + (n % 5) * 9 + RND[n] * 5, t), y = lerp(220, 262 - Math.floor(n / 5) * 5 + RND[n + 9] * 4, t) - Math.sin(t * Math.PI) * 20; path([[x - 6, y], [x - 4, y - 5], [x + 2, y - 6], [x + 6, y - 2], [x + 4, y + 2]]); g.closePath(); fill('#8c9ab6'); ink('236,244,255', 1, 1.1); } for (const [x, y] of [[88, 214], [62, 228], [106, 236]]) light(lerp(x - 110, x, q), y, 6.4, LAMP, 1); sheep(lerp(-90, 26, q), 262, 0.8, q < 1 ? now * 5 : 1);
    },
    army: ({ s, now }) => {
      // 大队人马从石山里涌出来；以色列的长队掉头，绕开走了
      const q = ramp(s, 0, 3), b = ramp(s, 2.6, 7.4); land(120, 0.34); mount(400, 164, 210, 120, '#4a2f38'); const X = lerp(460, 318, q); for (const [y, n, d] of [[168, 9, 20], [196, 10, 0], [226, 11, -14]]) spears(X + d, y, 190, n, now, EDOM, 1, -0.16); for (let n = 0; n < 80; n++) { const k = ramp(b, (n % 20) / 40, 0.5 + (n % 20) / 40), x0 = 40 + RND[n + 200] * 130, y0 = 176 + RND[n + 260] * 70; const x = lerp(x0, 10 + RND[n] * 110, k), y = lerp(y0, 256 + (RND[n + 80] - 0.5) * 26, k) + Math.sin(k * Math.PI) * 0; spark(x - k * (n / 80) * 120, y, 3.4, LAMP); } moses(lerp(180, 60, b), lerp(206, 246, b), 1.7);
    },
    hor: ({ s, now }) => {
      // 营地来到一座大石山脚下
      const q = ramp(s, 0, 5.6); sky(0.7); dawn(0.4); far(150, 0.5); mount(210, 184, 230, 146, '#332c46'); trail(210, 184, 230, 146); earth(182, '#33293a', SAND, 0.6); [[20, 208, 0.72], [100, 202, 0.66], [296, 206, 0.7], [380, 212, 0.76], [-70, 214, 0.8], [470, 214, 0.8]].forEach(([x, y, k], n) => { const a = ramp(s, 2.4 + n * 0.4, 3.6 + n * 0.4); longTent(x, y, k * (0.5 + 0.5 * a), 0.7, a); }); for (let n = 0; n < 80; n++) { const x1 = 30 + RND[n + 300] * 340, y1 = 226 + RND[n + 380] * 40, k = ramp(q, RND[n] * 0.4, 0.6 + RND[n] * 0.4); spark(lerp(x1 - 330, x1, k), y1, 3.2, LAMP); } moses(lerp(-60, 190, q), 224, 1.6); aaron(lerp(-30, 220, q), 228, 6.8, now);
    },
    told: ({ s, now }) => {
      // 一道光落在亚伦身上；身后那条上山的路亮起来
      const a = ramp(s, 0.2, 3), b = ramp(s, 2.6, 6.6); sky(1); dawn(0.15); mount(300, 200, 280, 190, '#2b2842'); const Q = up(300, 200, 280, 190); path(Array.from({ length: 49 }, (_, n) => Q((n / 48) * b))); ink('255,226,170', 0.9 * b, 2.6); earth(198, '#28223a', SAND, 0.5); glow(150, 60, 160, 0.4 * a, CORE); glow(150, 218, 80, 0.8 * a, CORE); for (let n = 0; n < 26; n++) { const t = (now * 0.16 + RND[n]) % 1; ell(150 + (RND[n + 30] - 0.5) * 90, lerp(-10, 214, t), 1.8, 1.8); fill(`rgba(${CORE},${a * Math.sin(Math.PI * t)})`); } aaron(150, 222, 10, now); moses(84, 226, 2); one(206, 234, ELEAZAR, 7.2, 1, now);
    },
    climb: ({ s, now }) => {
      // 三点光顺着弯路上山，全体都在下面看着
      const q = ramp(s, 0, 7.4); sky(0.8); dawn(0.35); far(170, 0.4); mount(200, 226, 250, 196, '#332c46'); trail(200, 226, 250, 196); earth(224, '#2f2738', SAND, 0.6); const Q = up(200, 226, 250, 196), T = 0.06 + q * 0.8; [[0, GOLD], [-0.035, AARON], [-0.07, ELEAZAR]].forEach(([d, c], n) => { const [x, y] = Q(Math.max(0, T + d)); if (n) one(x, y - 5, c, 6, 1, now); else moses(x, y - 5, 1.3); }); mass(200, 256, 210, 18, 110, { r: 3.4, seed: 200 });
    },
    robe: ({ s, now }) => {
      // 山顶：礼服叠好放在两点光中间的平石上，从亚伦这边移到以利亚撒那边
      const q = ramp(s, 1.6, 6); sky(1); dawn(0.18); for (const [x, w, h] of [[-160, 200, 40], [90, 160, 26], [420, 220, 44], [680, 200, 34]]) mount(x, 190, w, h, '#1f2342'); path([[L, 206], [-140, 190], [0, 196], [90, 184], [250, 188], [380, 182], [520, 196], [R, 190], [R, 700], [L, 700]]); g.closePath(); fill('#3a3148'); ink(SAND, 0.9, 1.4); path([[84, 244], [88, 226], [112, 210], [168, 206], [232, 209], [284, 204], [312, 216], [320, 238], [316, 262], [282, 272], [196, 268], [118, 274], [88, 262]]); g.closePath(); fill('#423a50'); ink('196,186,200', 1, 1.3); path([[84, 244], [88, 226], [112, 210], [168, 206], [232, 209], [284, 204], [312, 216], [320, 238], [270, 248], [190, 244], [120, 250]]); g.closePath(); fill('#5c5164'); ink('214,204,216', 1, 1.3); const x = lerp(156, 240, q); glow(x, 222, 80, 0.4, GOLD); robes(x, 222, 1.05); one(48, 218, AARON, lerp(10, 7.4, q), 1, now); one(356, 218, ELEAZAR, lerp(7, 10.4, q), 1, now); moses(200, 176, 1.8);
    },
    death: ({ s, now }) => {
      // 橙色的光一点点暗下去，熄成一圈
      const a = ramp(s, 1, 5); sky(1); dawn(0.24 * (1 - a)); for (const [x, w, h] of [[-160, 200, 40], [90, 160, 26], [420, 220, 44], [680, 200, 34]]) mount(x, 190, w, h, '#1f2342'); path([[L, 206], [-140, 190], [0, 196], [90, 184], [250, 188], [380, 182], [520, 196], [R, 190], [R, 700], [L, 700]]); g.closePath(); fill('#322b42'); ink(SAND, 0.8, 1.4); glow(124, 226, 90, 0.4 * (1 - a), AARON); one(124, 228, AARON, 10, 1 - a, now); spent(124, 228, 9, a); for (let n = 0; n < 18; n++) { const t = cl(a * 1.6 - RND[n] * 0.6); if (t > 0 && t < 1) { ell(124 + (RND[n + 20] - 0.5) * 40, lerp(222, 90, t), 1.8, 1.8); fill(`rgba(${AARON},${Math.sin(Math.PI * t)})`); } } moses(250, 226, 1.9); one(300, 236, ELEAZAR, 9.4, 1, now); moonAt(330, 60, 12, 0.6, a);
    },
    down: ({ s, now }) => {
      // 上去三个，下来两个
      const q = ramp(s, 0, 6.8); sky(1); dawn(0.12); far(170, 0.4); mount(200, 226, 250, 196, '#2a2640'); trail(200, 226, 250, 196); earth(224, '#251f33', SAND, 0.5); const Q = up(200, 226, 250, 196), T = 0.86 - q * 0.74; [[0, 0], [0.06, 1]].forEach(([d, e]) => { const [x, y] = Q(Math.min(0.92, T + d)); if (e) one(x, y - 5, ELEAZAR, 7, 1, now); else moses(x, y - 5, 1.3); }); mass(200, 256, 210, 18, 110, { r: 3.4, seed: 200 });
    },
    weep: ({ s, now }) => {
      // 月亮从圆到缺又到圆，走过三十天；整个营地低着头
      const d = cl(s / 8), u = d * 1.0; sky(1); dawn(0.06); mount(200, 158, 180, 84, '#25233c'); spent(196, 72, 0, 0); earth(156, '#211d31', SAND, 0.4); const lit = Math.abs(Math.cos(u * Math.PI)) * 0.9 + 0.06; for (let n = 0; n <= 5; n++) { const v = n / 5; if (v < u - 0.02) moonAt(36 + v * 328, 50 - Math.sin(v * Math.PI) * 26, 5, Math.abs(Math.cos(v * Math.PI)) * 0.9 + 0.07, 0.3); } moonAt(36 + u * 328, 50 - Math.sin(u * Math.PI) * 26, 13, lit, 1); if (lit < 0) return; tents([[20, 186, 0.7], [108, 180, 0.64], [298, 184, 0.68], [384, 190, 0.72], [-70, 192, 0.74], [480, 190, 0.74]], 0.12); mass(200, 236, 200, 32, 120, { r: 3, seed: 200, a: 0.62 }); for (let n = 0; n < 26; n++) { const t = (now * 0.3 + RND[n]) % 1, x = 30 + RND[n + 70] * 340, y = 214 + RND[n + 110] * 40; ell(x, y + t * 12, 1, 2); fill(`rgba(${WET},${1 - t})`); } moses(178, 218, 1.5); one(214, 222, ELEAZAR, 7.4, 1, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
