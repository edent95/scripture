// 《民数记》第 28 章故事版的画面：一整年的祭。每天早晚、安息日、每月初一、逾越节和无酵饼、七七节，靠天色、月亮的圆缺和地里的庄稼走过去。
// 摩西 金加一根杖，祭司 橙，以色列人 蓝白。上帝没有样子，只有会幕里的光。宰杀不画：只画牵来的牲畜、空绳子、坛上的火和烟。酒是紫的，不会看成血。
//
// ── 第 28–36 章共用的零件在这里 ──  从本文件 import { yearProps }；const Y = yearProps(K);  // 连同 numbers-10 trekProps(K) 和 leviticus-1 offering(K) 全部
//   Y.air(what, a)  天色：'dawn' 清早 | 'noon' 白天 | 'dusk' 黄昏 | 'rain' 阴天；a 0–1 盖在夜空上
//   Y.scene(y, what, a, { c, line, hills })  天、远山、从 y 起的地
//   Y.disc(x, y, r, now, h, a)  太阳，低于地平线 h 的部分不画
//   Y.herd(x, y, k, now, { bulls, rams, lambs, goat, q, from, w })  一群牲畜排开：公牛在后排，绵羊在前；q 走到几成，from 从左边 -1 或右边 1 进来
//   Y.camels / Y.crops 见第 31、32 章；Y.corn(x0, x1, y0, y1, now, { cut, c, h })  一片麦子，cut 从左割到右几成；Y.sheaf(x, y, k, rot)  躺着的一捆麦子
//   Y.flask(x, y, k, rot, c)  细口的陶瓶（倒油倒酒）；Y.lit(x, y, r, c, a)  一点光
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { OIL } from './exodus-29.js';
import { offering } from './leviticus-1.js';
import { trekProps } from './legacy/numbers-10.js';

export const WINE = '176,108,206', GRAIN = '236,200,116';
const RND = (() => { const r = seeded(2811); return Array.from({ length: 1800 }, () => r()); })();
const AIRS = { dawn: ['24,34,74', '92,78,112', '224,160,112'], noon: ['28,48,92', '58,88,132', '142,164,176'], dusk: ['22,22,54', '84,52,84', '212,112,74'], rain: ['24,30,48', '50,60,82', '92,104,122'] };

export function yearProps(K) {
  const { g, at, ell, fill, ink, light, path, seg, sky } = K, Q = trekProps(K), O = offering(K), { earth, fade, far, glow, shape, sun } = O;
  const air = (what, a = 1) => { if (a <= 0.01) return; const C = AIRS[what], q = g.createLinearGradient(0, -100, 0, 190); C.forEach((c, n) => q.addColorStop(n / 2, `rgba(${c},${cl(a) * 0.92})`)); g.fillStyle = q; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  const scene = (y, what = 'dawn', a = 1, { c = '#33293a', line = SAND, hills = 0.7 } = {}) => { sky(1 - a * 0.85); air(what, a); if (hills) far(y - 4, hills); earth(y, c, line, 0.5); };
  const disc = (x, y, r, now, h = 400, a = 1) => { if (a <= 0.01) return; g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 400 + h); g.clip(); glow(x, y, r * 9, 0.4 * a, '246,190,120'); sun(x, y, r, now, a); g.restore(); };
  const herd = (x, y, k, now, { bulls = 0, rams = 0, lambs = 0, goat = 0, q = 1, from = 1, w = 0, wide = 34 } = {}) => {
    const all = [], row = (n, f, z, dy, gap, off = 0) => { for (let m = 0; m < n; m++) all.push([(m - (n - 1) / 2) * gap + off + (RND[m * 5 + n] - 0.5) * gap * 0.16, dy + (m % 2) * 5, f, z]); };
    row(bulls, O.bull, 0.92, -26, 88); row(rams, O.ram, 0.98, 6, 58, bulls ? -108 : -74); row(lambs, O.sheep, 0.72, 20, wide, rams ? 28 : 0); row(goat, O.goat, 0.95, 6, 40, 134);
    all.sort((a, b) => a[1] - b[1]).forEach(([dx, dy, f, z], n) => { const e = ramp(q, n / all.length * 0.35, 0.65 + n / all.length * 0.35), X = lerp(x + dx * k + from * 430, x + dx * k, e); f(X, y + dy * k, z * k, e < 0.99 && e > 0 ? now * 4 + n : n); });
  };
  /** 一片麦子：一行行秆子，穗垂着；割过的只剩短茬 */
  const corn = (x0, x1, y0, y1, now, { cut = -9999, c = GRAIN, h = 26, gap = 9, rows = 7, green = 0 } = {}) => { for (let r = 0; r < rows; r++) { const y = lerp(y0, y1, r / Math.max(1, rows - 1)), z = lerp(0.6, 1.25, r / Math.max(1, rows - 1)); g.beginPath(); const tips = []; for (let x = x0 + (r % 2) * gap * 0.5, m = 0; x < x1; x += gap * z, m++) { const i = (m * 7 + r * 131) % 1700, X = x + (RND[i] - 0.5) * gap, H = h * z * (0.8 + RND[i + 40] * 0.4), d = Math.sin(now * 1.1 + X * 0.03) * 2.6 * z; if (X < cut + (RND[i + 20] - 0.5) * 24) { g.moveTo(X, y); g.lineTo(X + 1, y - 4 * z); continue; } g.moveTo(X, y); g.quadraticCurveTo(X, y - H * 0.6, X + d, y - H); if (!green) tips.push([X + d, y - H, z]); else { g.moveTo(X, y); g.lineTo(X - 5 * z, y - H * 0.7); g.moveTo(X, y); g.lineTo(X + 5 * z, y - H * 0.6); } } ink(c, 0.75, 1); g.beginPath(); for (const [a, b, u] of tips) { g.moveTo(a, b); g.quadraticCurveTo(a + 3 * u, b - 4 * u, a + 5.4 * u, b + 2 * u); } ink('255,226,150', 0.95, 2.4 * z); } };
  /** 躺着的一捆麦子，中间扎一道，穗朝右 */
  const sheaf = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (let n = 0; n < 17; n++) { const v = (n - 8) / 8, e = RND[n + 60]; shape([[-44 - e * 6, v * 5], [-14, v * 3.4, 20 + e * 8, v * 13]]); ink(n % 2 ? '180,136,66' : '214,172,92', 1, 1.8); at(20 + e * 8, v * 13, v * 0.42, () => { for (let m = 0; m < 5; m++) for (const q of [-1, 1]) { ell(3 + m * 4, q * 1.7, 2.7, 1.5, q * 0.5); fill(m % 2 ? '#f0cf82' : '#e2b85e'); } for (const q of [-0.16, 0, 0.16]) seg(18, 0, 31, q * 30, '255,232,168', 0.8, 0.6); }); } for (const e of [-17, -13]) seg(e, -5.6, e + 1.4, 5.6, '110,74,46', 1, 2.4); });
  const flask = (x, y, k, rot = 0, c = '#6a4a3c') => at(x, y, rot, () => { g.scale(k, k); shape([[-4, -34], [-4, -26], [-17, -20, -15, -7], [-12, 3, 0, 3], [12, 3, 15, -7], [17, -20, 4, -26], [4, -34]]); g.closePath(); fill(c); ink(SAND, 1, 1.4); seg(-5.4, -34, 5.4, -34, SAND, 1, 2); for (const v of [-15, -11]) seg(-14.6, v, 14.6, v, SAND, 0.5, 0.9); shape([[4, -30], [14, -30, 12, -20]]); ink(SAND, 1, 2); });
  /** 一株葡萄：弯的老藤、几片叶子、垂着的一两串。根在 (x, y)，约 40 宽 34 高 */
  const vine = (x, y, k, now = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[0, 0], [-5, -10, 1, -18], [6, -24, 16, -25]]); ink('128,92,64', 1, 3); shape([[1, -18], [-6, -26, -17, -25]]); ink('128,92,64', 1, 2.2); for (const [a, b] of [[-17, -26], [-8, -28], [2, -25], [11, -29], [18, -25]]) { const d = Math.sin(now + a) * 0.6; path([[a - 6, b + d], [a - 3, b - 5 + d], [a, b - 3 + d], [a + 3, b - 6 + d], [a + 6, b + d], [a + 2, b + 5 + d], [a - 3, b + 4 + d]]); g.closePath(); fill(a % 2 ? '#a8602e' : '#8a7a34'); ink('240,184,104', 0.9, 0.8); } for (const u of [-10, 9]) for (let r = 0; r < 4; r++) for (let m = 0; m < 4 - r; m++) { ell(u + (m - (3 - r) / 2) * 3.4, -19 + r * 3.2, 2.1, 2.1); fill('#8a4a9c'); ink('220,170,236', 0.8, 0.5); } });
  const lit = (x, y, r = 5, c = LAMP, a = 1) => light(x, y, r, c, a);
  /** 月亮从右到左走过去，中间照样圆缺。t 一个月走了几成 */
  const phase = (t) => (t < 0.5 ? lerp(0.05, 1, t * 2) : lerp(1, 0.05, t * 2 - 1));
  return { ...O, ...Q, air, corn, disc, flask, herd, lit, phase, scene, sheaf, vine };
}

export const BEATS = [
  ['耶和华对摩西说话', 'speak', 7], ['你们要留心在规定的时候献给我', 'time', 8], ['一整年的日程', 'year', 9],
  ['一只羊羔你要在早晨献', 'morn', 7.5], ['用捣出来的油调和', 'flour', 7], ['在西奈山就这样献了', 'sinai', 8], ['大约一升烈酒', 'wine', 7], ['第二只羊羔你要在黄昏献', 'dusk', 7.5],
  ['大家放下手里的工', 'rest', 8], ['另外再加两只公羊羔', 'four', 7.5],
  ['一线细细的新月', 'new', 7], ['公牛犊两只、公绵羊一只', 'ten', 7.5], ['牲畜越大，配的面粉和酒越多', 'bowls', 7.5], ['一年里每个月都要这样献', 'months', 8.5], ['还要献一只公山羊', 'goat', 7.5],
  ['耶和华的逾越节', 'door', 8], ['要吃无酵饼七天', 'bread', 8], ['头一天和第七天都有圣会', 'meet', 8], ['每天都要照这样献', 'seven', 8.5],
  ['从开镰收割算起', 'reap', 8], ['献新粮素祭', 'first', 7.5], ['献的牲畜和月初一样', 'field', 7.5], ['每天早晚的那两只羊羔都照旧', 'still', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, seg, sky } = K, Y = yearProps(K), { air, away, banner, bull, corn, disc, earth, fade, far, flask, flour, folk, fume, glow, goat, handful, herd, longTent, mat, moonAt, moses, one, phase, pyre, quad, ram, rope, scene, shade, shape, sheaf, sheep, shrine, sons, spark, stream, vine } = Y;
  /** 坛前牵来一只羊羔。side 1 从右边来、-1 从左边来 */
  const lamb = (x, y, k, s, now, q, from) => { const X = lerp(from, x, q), d = from > x ? -1 : 1; at(X, 0, 0, () => { g.scale(d, 1); sheep(0, y, k, q < 0.985 ? s * 4.4 : 0); }); Y.giver(X - d * 44 * k, y - 12 * k, now, 6.6); };
  return {
    speak: ({ s, now }) => {
      // 会幕门口，摩西从右边走来，会幕里的光亮起来
      const q = ramp(s, 0.2, 4), k = ramp(s, 1.4, 5.4); scene(104, 'dusk', 0.34); for (const [x, y, z] of [[-310, 126, 0.5], [-210, 122, 0.46], [420, 124, 0.5], [520, 128, 0.54], [620, 122, 0.5], [330, 122, 0.42]]) longTent(x, y, z, 0.7); const V = O2(), [px, py] = V(31, 5, 4); glow(px, py, 130, 0.2 + 0.5 * k, CORE); shrine(V, now, { screen: 1 }); for (let n = 0; n < 24; n++) { const t = (now * 0.15 + RND[n]) % 1; ell(lerp(px, 290, t) + (RND[n + 30] - 0.5) * 40, lerp(py, 216, t) + (RND[n + 60] - 0.5) * 30, 1.8, 1.8); fill(`rgba(255,240,206,${k * Math.sin(Math.PI * t)})`); } moses(lerp(440, 300, q), 222, 2.1);
    },
    time: ({ s, now }) => {
      // 太阳从东（右）走到西（左），坛一直在中间，烟一直往上
      const t = lerp(0.06, 0.86, ramp(s, 0, 7.4)), a = Math.PI * t, x = 200 + Math.cos(a) * 170, y = 150 - Math.sin(a) * 118; scene(150, t < 0.3 ? 'dawn' : t < 0.7 ? 'noon' : 'dusk', 0.6); if (t >= 0.2 && t < 0.3) air('noon', (t - 0.2) * 3); disc(x, y, 13, now, 146); for (let n = 0; n < 11; n++) { const b = Math.PI * (0.06 + n * 0.08); if (b < a - 0.1) spark(200 + Math.cos(b) * 170, 150 - Math.sin(b) * 118, 2.2, GOLD, 0.7); } pyre(200, 236, 17, now, { fire: 0.9, smoke: 190, thick: 0.8 }); sons([[126, 236], [280, 238, 0.8]], now, 6);
    },
    year: ({ s, now }) => {
      // 一片地从春天的青苗、夏天的熟麦、秋天的葡萄，到冬天的雨；一堆火顺着走过去，走到哪里亮到哪里
      const q = ramp(s, 0, 8.4), xx = lerp(-10, 392, q), on = (n) => 0.28 + 0.72 * ramp(xx, [-60, 74, 176, 280][n], [0, 124, 226, 330][n]); sky(1); air('dusk', 0.3); far(132, 0.7); earth(136, '#2a2636', SAND, 0.5);
      { const G = g.createLinearGradient(-20, 0, 420, 0); [[0, '38,82,58'], [0.22, '44,88,58'], [0.33, '108,84,46'], [0.5, '112,84,46'], [0.6, '92,54,48'], [0.72, '84,50,50'], [0.84, '42,56,82'], [1, '40,54,82']].forEach(([u, c], n) => G.addColorStop(u, `rgba(${c},${on(Math.min(3, n >> 1))})`)); g.fillStyle = G; g.fillRect(L - 300, 137, R - L + 600, 600); }
      fade(on(0), () => corn(-420, 88, 150, 270, now, { c: '132,204,140', h: 12, gap: 12, green: 1 })); fade(on(1), () => corn(112, 192, 154, 270, now, { h: 27, gap: 9, rows: 6 }));
      fade(on(2), () => { for (const [x, y, k] of [[222, 176, 0.8], [268, 184, 0.85], [232, 222, 1], [284, 232, 1.05], [240, 272, 1.2]]) vine(x, y, k, now); });
      fade(on(3), () => { for (let n = 0; n < 17; n++) { const x = 322 + n * 30 + RND[n] * 20; glow(x, 40 + RND[n + 20] * 16, 40, 0.42, '92,106,140'); } for (let n = 0; n < 120; n++) { const x = 312 + RND[n] * 500, t = (now * 0.8 + RND[n + 100]) % 1, y = 56 + t * 210; seg(x, y, x - 3, y + 11, '160,192,240', 0.75 * Math.sin(Math.PI * t), 1); } });
      const y = 240 - Math.sin(q * Math.PI) * 10; glow(xx, y, 80, 0.5); O3(xx, y, 0.8, now); moonAt(lerp(20, 300, q), 62 - Math.sin(q * Math.PI) * 34, 13, phase((q * 3.4) % 1), 1);
    },
    morn: ({ s, now }) => { const q = ramp(s, 0.2, 4.6), k = ramp(s, 0, 6); scene(126, 'dawn', lerp(0.3, 0.85, k)); disc(338, lerp(140, 84, k), 14, now, 122); pyre(138, 222, 21, now, { fire: 0.8, smoke: 170 * ramp(s, 4, 7), thick: 0.8 }); sons([[62, 224], [48, 200, 0.8]], now, 6); lamb(262, 238, 1.5, s, now, q, 450); },
    flour: ({ s, now }) => { scene(92, 'dawn', 0.5, { hills: 0.5 }); const q = ramp(s, 0.6, 3), o = ramp(s, 2.4, 5.6); glow(190, 190, 170, 0.25); mat(200, 232, 150, 34); flour(180, 178, 1.7, now, { oil: o, full: lerp(0.3, 1, q) }); if (q > 0.02 && q < 0.96) for (let n = 0; n < 26; n++) { const t = (now * 1.1 + RND[n]) % 1; ell(172 + (RND[n + 40] - 0.5) * 34, lerp(70, 160, t), 1.8, 1.8); fill(`rgba(255,248,226,${0.9 * Math.sin(Math.PI * t)})`); } const p = ramp(s, 2, 2.8) * (1 - ramp(s, 5.6, 6.3)); if (p > 0.6) stream(276, 100, 226, 152, OIL, 3.4, now, p); flask(lerp(330, 312, p), lerp(222, 92, p), 1.35, -1.5 * p); one(lerp(362, 350, p), lerp(166, 86, p), AARON, 7.5, 1, now); },
    sinai: ({ s, now }) => {
      // 从远处的西奈山一路到这里，每站一缕烟
      const q = ramp(s, 0.2, 6.6); scene(142, 'dusk', 0.4); Y.mountain(40, 150, 120, 96, now, {}); const P0 = (t) => [lerp(62, 316, t) + Math.sin(t * 5) * 24, lerp(158, 236, t ** 1.2)]; Y.prints(P0, q, STRAW, 1, 0.05); for (let n = 0; n < 6; n++) { const t = n / 5, a = ramp(q, t - 0.12, t + 0.02), [x, y] = P0(t), z = lerp(3.2, 13, t ** 1.4); if (a > 0) fade(a, () => pyre(x, y - z * 0.6, z, now + n, { fire: 0.9, smoke: z * 9 * a, thick: 0.8, haze: 0.7 })); }
    },
    wine: ({ s, now }) => { scene(110, 'dawn', 0.45); const p = ramp(s, 0.8, 2.6), o = ramp(s, 2.4, 6.4); pyre(134, 216, 23, now, { fire: 0.7, smoke: 150, thick: 0.7 }); glow(226, 226, 100, 0.2, WINE); shape([[204 - 34 * o, 246], [214, 246 - 9 * o, 244, 246 - 7 * o], [282 + 10 * o, 250, 252 + 12 * o, 256 + 6 * o], [220, 264, 204 - 34 * o, 246]]); g.closePath(); if (o > 0.02) { fill('rgba(112,60,144,0.95)'); ink(WINE, 1, 1.3); } if (p > 0.7) stream(272, 128, 234, 246, WINE, 4.4, now, 1 - ramp(s, 6.2, 6.8) * 0.4); flask(lerp(340, 312, p), lerp(238, 124, p), 1.5, -1.62 * p, '#6b4436'); one(356, lerp(170, 112, p), AARON, 8, 1, now); sheep(330, 262, 0.95, 0); },
    dusk: ({ s, now }) => { const q = ramp(s, 0.3, 4.8), k = ramp(s, 0, 6.6); scene(126, 'dusk', lerp(0.9, 0.6, k)); disc(60, lerp(82, 134, k), 14, now, 122); pyre(262, 222, 21, now, { fire: 0.9, smoke: 190 * ramp(s, 4, 7), thick: 0.8 }); sons([[340, 224], [354, 200, 0.8]], now, 6); lamb(140, 240, 1.5, s, now, q, -50); },
    rest: ({ s, now }) => {
      // 工具一件件放下，驴卸了货，人回到帐篷边坐下来不动了
      const q = ramp(s, 0.2, 5); scene(112, 'noon', 0.34); for (const [x, y, k] of [[-300, 140, 0.8], [-170, 136, 0.76], [40, 150, 0.98], [190, 140, 0.86], [334, 150, 0.98], [470, 140, 0.84], [600, 148, 0.9]]) longTent(x, y, k, 0.7); Y.shrub(118, 176, 1); Y.donkey(92, 226, 1.05, s < 2 ? s : 0, 1 - ramp(s, 0.8, 2) > 0.5 ? 1 : 0); [[214, 220, () => Y.basket(0, 0, 1.4)], [262, 236, () => Y.straw(0, 0, 0.9)], [312, 222, () => { flask(0, 4, 0.8); }], [172, 246, () => { for (let n = 0; n < 4; n++) seg(-22, -n * 4, 24, -n * 4 - 3, n % 2 ? WOOD : '150,108,74', 1, 4.6); }]].forEach(([x, y, f], n) => { const a = ramp(s, 0.3 + n * 0.7, 1.7 + n * 0.7); at(x, y - (1 - a) * 34, 0, f); }); [[16, 182], [60, 188], [168, 172], [212, 178], [306, 184], [360, 190], [-150, 172], [-280, 178], [460, 174], [610, 184]].forEach(([x, y], n) => { const a = ramp(s, 1.4 + (n % 4) * 0.5, 4.4 + (n % 4) * 0.5); folk(lerp(x + (n % 2 ? 90 : -80), x, a), lerp(y + 60, y, a), 1, 4.6); }); glow(200, 180, 240, 0.16 * q, GOLD);
    },
    four: ({ s, now }) => { scene(116, 'noon', 0.5); pyre(200, 178, 14, now, { fire: 0.9, smoke: 150, thick: 0.9 }); const q = ramp(s, 1, 5.4); sheep(66, 222, 1.22, 0); sheep(38, 256, 1.3, 0); [[318, 222, 1.22], [348, 256, 1.3]].forEach(([x, y, k], n) => at(lerp(x + 230, x, q), 0, 0, () => { g.scale(-1, 1); sheep(0, y, k, q < 0.98 ? s * 4 + n : 0); })); glow(334, 224, 80, 0.4 * ramp(s, 4, 6), GOLD); [[158, 0], [242, 1]].forEach(([x, m]) => fade(m ? ramp(s, 3.6, 5.4) : 1, () => flour(x, 238, 0.62, now, { oil: 1 }))); sons([[136, 176], [266, 176, 0.85]], now, 6); },
    new: ({ s, now }) => { sky(1); air('dusk', lerp(0.62, 0.12, ramp(s, 0, 5))); far(150, 0.8); earth(154, '#241f34', SAND, 0.5); moonAt(116, lerp(70, 92, ramp(s, 0, 7)), 21, 0.075, ramp(s, 0.8, 4)); for (const [x, y, k] of [[-320, 182, 0.72], [-200, 178, 0.66], [-70, 184, 0.7], [250, 180, 0.66], [370, 186, 0.74], [500, 180, 0.68], [640, 186, 0.74]]) longTent(x, y, k, 0.8); for (let n = 0; n < 15; n++) { const x = 40 + RND[n + 200] * 220, a = ramp(s, 1.6 + RND[n] * 2, 4 + RND[n] * 2); folk(lerp(x + 130, x, a), 214 + RND[n + 230] * 40, a, 3.8); } },
    ten: ({ s, now }) => { scene(118, 'dawn', 0.5); disc(330, lerp(118, 84, ramp(s, 0, 6)), 11, now, 114); pyre(40, 158, 9.5, now, { fire: 0.9, smoke: 90, thick: 0.9 }); herd(204, 226, 1.06, now, { bulls: 2, rams: 1, lambs: 7, q: ramp(s, 0, 6), from: 1 }); },
    bowls: ({ s, now }) => {
      // 三份：公牛配的最多，绵羊居中，羊羔最少
      scene(98, 'dawn', 0.36, { hills: 0.5 }); [[92, 1.22, 1.3, bull, 1.02], [228, 0.9, 0.96, ram, 0.94], [332, 0.6, 0.66, sheep, 0.76]].forEach(([x, k, f, beast, z], n) => { const a = ramp(s, 0.2 + n * 1.5, 2 + n * 1.5), b = ramp(s, 1.2 + n * 1.5, 3 + n * 1.5); fade(cl(a * 2), () => beast(x - 4, 158, z, a < 1 ? s * 3 : 0)); fade(cl(b * 2), () => { flour(x - 12 * k, 226 - (1 - b) * 20, k * 0.98, now, { oil: 1, full: 0.5 + 0.5 * b }); flask(x + 50 * k, 246, f * 0.94, 0, '#6b4436'); }); });
    },
    months: ({ s, now }) => {
      // 月亮圆了又缺，坛火一次次又点起来
      const u = ramp(s, 0, 8) * 2.5, t = u % 1; sky(1); air('dusk', 0.14); far(140, 0.8); earth(144, '#241f34', SAND, 0.5); moonAt(200 + Math.cos(Math.PI * (0.1 + t * 0.8)) * 164, 116 - Math.sin(Math.PI * (0.1 + t * 0.8)) * 78, 19, phase(t), Math.min(1, t * 12, (1 - t) * 12)); const V = Y.courtView({ x: 200, y: 214, k: 2.5 }); Y.court(V, now, { inner: () => { shrine(V.shift(18, 20), now, { screen: 1 }); const f = t < 0.24 ? 1.3 : 0.6, [x, y] = V(76, 25, 4); fume(x, y - 4, t < 0.3 ? 150 : 56, t < 0.3 ? 46 : 18, now, 1); Y.altar(V, 76, 25, now, { fire: f, poles: 0 }); } });
    },
    goat: ({ s, now }) => { scene(112, 'dawn', 0.4); const q = ramp(s, 0, 3.6), c = ramp(s, 3.4, 6.6); pyre(110, 220, 21, now, { fire: 0.8, smoke: 160 * c, thick: 0.8, horns: 4 * ramp(s, 2.8, 5) }); goat(lerp(440, 234, q), 246, 1.75, q < 0.98 ? s * 4 : 0, { he: 1, dir: -1 }); sons([[40, 224], [184, 176, 0.9]], now, 6); for (let n = 0; n < 9; n++) { const x = 296 + (n % 3) * 34 + (RND[n + 7] - 0.5) * 24, y = 170 + Math.floor(n / 3) * 34 + (RND[n + 17] - 0.5) * 22; Y.giver(x, y, now, 5.6, 1 - c); } },
    door: ({ s, now }) => {
      // 当年在埃及：泥砖墙上一道门，门框和门楣上的红，满月，屋里亮着灯
      const q = ramp(s, 0.4, 3.6); sky(1); far(196, 0.4); earth(208, '#2a2230', SAND, 0.5); const box = Y.box; box(-300, 58, 1000, 152, '#3a303e', SAND, 0.9, 1.4); for (let y = 68, m = 0; y < 208; y += 11, m++) for (let x = -300 + (m % 2) * 13; x < 700; x += 26) if (x < 128 || x > 250) if (RND[(m * 41 + Math.round(x)) % 1700 < 0 ? 0 : (m * 41 + Math.round(x + 300)) % 1700] > 0.35) seg(x, y, x + 20, y, SAND, 0.16, 0.8); seg(-300, 58, 700, 58, SAND, 1, 3); box(148, 104, 104, 104, '#120e18'); const G = g.createLinearGradient(0, 104, 0, 208); G.addColorStop(0, 'rgba(240,176,96,0.35)'); G.addColorStop(1, 'rgba(255,206,130,0.9)'); g.fillStyle = G; g.fillRect(148, 104, 104, 104); for (const [x, y, r] of [[178, 184, 5], [206, 178, 6], [228, 188, 4]]) folk(x, y, 1, r); for (const [a, b, w, h] of [[134, 94, 14, 116], [252, 94, 14, 116], [128, 84, 144, 14]]) box(a, b, w, h, '#6b4a34', WOOD, 1, 1.4); for (let n = 0; n < 34; n++) { const p = n < 12 ? [139 + (RND[n] - 0.5) * 7, 108 + n * 5] : n < 24 ? [259 + (RND[n] - 0.5) * 7, 108 + (n - 12) * 5] : [140 + (n - 24) * 13, 91 + (RND[n] - 0.5) * 6], a = cl(q * 34 - n); ell(p[0], p[1], 2.6 + RND[n + 50] * 2, 3 + RND[n + 90] * 2.4, RND[n]); fill(`rgba(170,44,48,${0.95 * a})`); } moonAt(338, 26, 15, 1, 1); for (let n = 0; n < 12; n++) { const a = ramp(s, 4, 7); folk(lerp(200, 280 + n * 46, a * RND[n + 9]) , 226 + RND[n] * 30, a, 4); }
    },
    bread: ({ s, now }) => {
      // 火上一块烤热的圆石板，一张张扁饼：七天七张
      sky(1); air('dusk', 0.3); far(116, 0.7); earth(120, '#2b2433', SAND, 0.5); moonAt(330, 40, 15, lerp(1, 0.62, ramp(s, 0, 7.4)), 1); for (const [x, y, k] of [[-250, 146, 0.7], [-110, 142, 0.62], [30, 142, 0.62], [380, 144, 0.66], [520, 148, 0.7]]) longTent(x, y, k, 0.8); Y.fire(98, 222, 1.7, now, 1); for (const e of [-34, 34]) Y.rock(98 + e, 228, 26, 26, '#5a4a44'); shape([[46, 196], [98, 176, 150, 196], [98, 206, 46, 196]]); g.closePath(); fill('#3c3038'); ink('206,150,110', 1, 1.6); const cur = Math.min(6, Math.floor(cl(s / 7.2) * 7)), f = (cl(s / 7.2) * 7) % 1; if (s < 7.2) Y.wafer(98, 184, 26); mat(268, 238, 96, 26); for (let n = 0; n < 7; n++) { const a = n < cur ? 1 : n === cur ? ease(cl(f * 2 - 0.6)) : 0; if (s >= 7.2 || a > 0) { const A = s >= 7.2 ? 1 : a, X = 206 + (n % 4) * 40 + (n > 3 ? 20 : 0), Y0 = 226 + (n > 3 ? 18 : 0); Y.wafer(lerp(98, X, A), lerp(184, Y0, A) - Math.sin(A * Math.PI) * 46, lerp(26, 21, A)); } } folk(40, 170, 1, 5.4); folk(176, 176, 1, 6); folk(330, 188, 1, 4.6);
    },
    meet: ({ s, now }) => { const q = ramp(s, 0, 6); scene(84, 'dawn', 0.55); disc(326, 58, 12, now, 80); const V = Y.courtView({ x: 196, y: 164, k: 2.55 }); Y.court(V, now, { inner: () => { shrine(V.shift(18, 20), now, { screen: 1 }); Y.altar(V, 76, 25, now, { fire: 1, poles: 0 }); } }); Y.mass(200, 252, 190, 24, 84, { q, from: [200, 340], r: 3.4, seed: 40, now }); Y.mass(-160, 230, 130, 26, 40, { q, from: [-400, 260], r: 3.2, seed: 80, now }); Y.mass(560, 230, 130, 26, 40, { q, from: [800, 260], r: 3.2, seed: 120, now }); sons([[262, 196], [278, 206, 0.8]], now, 4.6); },
    seven: ({ s, now }) => {
      // 七天：七个早晨一个接一个，每天一缕烟、一群牲畜
      sky(1); air('dawn', 0.5); far(104, 0.6); earth(108, '#33293a', SAND, 0.5); disc(60 + 280 * ((s * 0.98) % 1), 96 - Math.sin(Math.PI * ((s * 0.98) % 1)) * 60, 10, now, 104, s < 7.1 ? 1 : 0); [[52, 126, 0.5], [112, 134, 0.6], [178, 138, 0.68], [250, 148, 0.8], [330, 166, 1], [226, 206, 1.15], [92, 214, 1.3]].forEach(([x, y, k], n) => { const a = ramp(s, 0.1 + n * 1.02, 1.1 + n * 1.02); if (a <= 0) return; fade(a, () => { glow(x, y - 20 * k, 40 * k, 0.3); pyre(x, y, 6.6 * k, now + n, { fire: 1, smoke: 76 * a * k, thick: 0.9, haze: 0.5 }); const w = a < 1 ? now * 4 : n, X = x + 44 * k + (1 - a) * 40; bull(X, y - 2 * k, 0.42 * k, w); bull(X + 8 * k, y + 9 * k, 0.42 * k, w + 1); for (let m = 0; m < 4; m++) sheep(x - 8 * k + m * 15 * k, y + 21 * k + (m % 2) * 3, 0.27 * k, m); }); });
    },
    reap: ({ s, now }) => { const q = ramp(s, 0.2, 7); scene(112, 'noon', 0.62, { c: '#4a3c30' }); const cut = lerp(-30, 250, q); corn(-420, 820, 132, 262, now, { cut, h: 34, gap: 8 }); for (let n = 0; n < 6; n++) { const x = -14 + n * 50, a = ramp(cut, x + 26, x + 60); fade(a, () => sheaf(x, 176 + (n * 37 % 62), 0.8, (RND[n] - 0.5) * 0.3)); } for (let n = 0; n < 2; n++) { const y = 176 + n * 58, x = cut - 6 - n * 26 + Math.sin(now * 2 + n * 2) * 6; folk(x - 26, y - 26, 1, 6.4); at(x, y, 0.5 + Math.sin(now * 3 + n) * 0.35, () => { shape([[-12, 14], [-2, 0], [2, -14, 18, -20], [34, -22, 42, -8], [30, -15, 20, -13], [8, -10, 2, 3]]); g.closePath(); fill('#c08a4c'); ink('255,226,170', 1, 1.3); seg(-14, 17, -2, 1, WOOD, 1, 5); }); } },
    first: ({ s, now }) => { const q = ramp(s, 0.2, 5.2); Y.gate(now, { x: 216, y: 148, k: 6.2, horizon: 98, light: 0.5 }); const B = [[156, 238, 1.05, 0], [236, 244, 0.95, 1], [66, 246, 1, 1]]; B.forEach(([x, y, k, kind], n) => { const X = lerp(x + 330, x, ramp(s, n * 0.6, 4 + n * 0.6)); if (kind) sheaf(X, y - 8, 1.1, -0.06); else { Y.basket(X, y, 1.9 * k, '#d8b25e'); } folk(X + 40, y - 22, 1, 6); }); flour(330, 232, 0.86, now, { oil: ramp(s, 4, 6) }); glow(180, 210, 160, 0.2 * q, GOLD); },
    field: ({ s, now }) => { scene(108, 'noon', 0.5, { c: '#4a3c30' }); corn(-420, 820, 128, 150, now, { cut: 900, rows: 2 }); [[20, 140], [128, 134], [300, 136], [392, 142], [-120, 138], [500, 138]].forEach(([x, y], n) => sheaf(x, y, 0.62, (n % 2 - 0.5) * 0.2)); const q = ramp(s, 0, 5.6); herd(186, 220, 1.08, now, { bulls: 2, rams: 1, lambs: 7, goat: 1, q, from: -1 }); },
    still: ({ s, now }) => {
      // 入夜，从整座营地慢慢移近院子：坛上一缕烟，坛的两边各一只羊羔
      const k = ramp(s, 0, 6.6); sky(1); air('dusk', 0.3 * (1 - k)); far(lerp(80, 60, k), 0.7); earth(lerp(84, 64, k), '#241f34', SAND, 0.5); const V = Y.ground({ y: lerp(172, 176, k), k: lerp(1.05, 3, k), fx: lerp(0, 12, k) }); moonAt(330, 30, 11, 0.6, 1); Y.whole(V, now, { lit: 0.8, fire: 1.2, flag: 0, a: 1 - ramp(k, 0.15, 0.7), inner: (v) => { const [x, y] = Y.V(v, 26, 0, 4); glow(x, y, 90 * k + 20, 0.3); fume(x, y, 130, lerp(20, 44, k), now, 1); fade(k, () => { const [a, b] = Y.V(v, 40, -10, 0), [c, d] = Y.V(v, 8, -14, 0); at(a, b, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.56 * k, 0); }); sheep(c, d, 0.56 * k, 0); }); } });
    },
  };
  function O2() { return Y.view({ x: 150, y: 176, k: 7.4, ox: 23, ax: 0.84 }); }
  function O3(x, y, k, now) { for (let n = -2; n <= 2; n++) Y.tongue(x + n * 6 * k, y + 8, (30 - Math.abs(n) * 8) * k, 8 * k, now * 3 + n * 2, 0.95); seg(x - 16 * k, y + 10, x + 16 * k, y + 7, WOOD, 1, 4 * k); seg(x - 14 * k, y + 6, x + 15 * k, y + 11, '150,108,74', 1, 4 * k); }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
