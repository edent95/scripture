// 《民数记》第 25 章故事版的画面：什亭的事，会幕前的哭声，非尼哈的长矛，瘟疫止住。
// 摩西 金加一根杖，非尼哈 米白大一点 PHINEHAS（同 joshua 的 PRIEST），以色列人 蓝白，摩押人 青，米甸人 沙褐，西缅人 梅红。死 = 光灭了只剩一圈。
// 处死与刺死都只画灯灭、立着的矛，不画身体。上帝没有样子，只有光；发怒 = 天边压过来的暗红云。
import { L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, SAND, STRAW, WOOD } from './exodus-1.js';
import { TRIBES } from './numbers-1.js';
import { MOAB } from './numbers-21.js';
import { MIDIAN, heightProps } from './numbers-22.js';

export const PHINEHAS = '250,238,216';
const SIMEON = TRIBES[1].c, ANGER = '200,60,50';
const RND = (() => { const r = seeded(2525); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  ['以色列住在什亭', 'shittim', 7.5], ['叫百姓去参加她们神明的献祭', 'feast', 7.5], ['以色列就这样和巴力毗珥', 'yoke', 7.5],
  ['耶和华吩咐摩西', 'chiefs', 7.5], ['摩西对审判官说', 'judges', 7.5],
  ['一个以色列人当着摩西', 'weep', 8], ['祭司亚伦的孙子非尼哈', 'spear', 7], ['他跟着那个人进了内帐', 'tent', 7.5], ['瘟疫就在以色列人当中止住了', 'stop', 8],
  ['使我的怒气从以色列人身上转开了', 'turned', 7.5], ['我把我平安的约赐给他', 'peace', 8],
  ['那个被杀的以色列人名叫心利', 'names', 7.5],
  ['你们要与米甸人为敌', 'wiles', 7.5], ['然后，瘟疫过去了', 'over', 8],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, light, path, seg, sky } = K, H = heightProps(K), { camps, earth, fade, far, fire, frontView, glow, graves, longTent, mass, mount, moses, one, plant, pot, rock, shape, shrine, shrub, spark, spent, stones, tongue } = H;
  const crags = (y, n = 5, seed = 0, c = '#26253f') => { for (let m = 0; m < n; m++) mount(L + ((m + 0.5 + (RND[m + seed] - 0.5) * 0.5) / n) * (R - L), y + 2, 90 + RND[m + seed + 9] * 60, 34 + RND[m + seed + 18] * 34, c); };
  const phin = (x, y, r = 10, now = 0) => one(x, y, PHINEHAS, r, 1, now);
  /** 拜巴力的石柱：一块粗糙的高石头 */
  const pillar = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); path([[-29, 2], [-30, -20], [-24, -44], [-23, -66], [-13, -84], [2, -88], [14, -79], [19, -60], [25, -36], [27, -14], [32, 2]]); g.closePath(); fill('#54485e'); ink(PALE, 0.95, 1.5); path([[-6, -76], [-2, -48], [-9, -20]]); ink(PALE, 0.4, 1); path([[6, -70], [3, -40], [9, -12]]); ink(PALE, 0.35, 0.9); path([[-20, -30], [-12, -22], [-16, -8]]); ink(PALE, 0.35, 0.9); path([[14, -66], [18, -44]]); ink(PALE, 0.35, 0.9); });
  /** 长矛，(x, y) 矛尾落地处 */
  const lance = (x, y, h, tilt = 0, k = 1) => at(x, y, tilt, () => { seg(0, 0, 0, -h, '50,32,28', 1, 5.4 * k); seg(0, 0, 0, -h, '176,128,84', 1, 3.4 * k); shape([[-1.6 * k, -h], [-7 * k, -h - 9 * k, 0, -h - 26 * k], [7 * k, -h - 9 * k, 1.6 * k, -h]]); g.closePath(); fill('#c08a4c'); ink('255,232,190', 1, 1.3); seg(0, -h - 2, 0, -h - 20 * k, '255,240,210', 0.8, 1); for (const v of [2, 5, 8]) seg(-2.4 * k, -h + v, 2.4 * k, -h + v, STRAW, 1, 1.2); });
  /** 压过来的怒气：一片暗红的云 */
  const wrath = (x, y, a, now, w = 1) => { if (a <= 0) return; for (let n = 0; n < 26; n++) at(x + (RND[n + 20] - 0.5) * 760 * w + Math.sin(now * 0.4 + n) * 8, y + (RND[n + 50] - 0.5) * 76, 0, () => { g.scale(2.4, 0.62); glow(0, 0, 54 + RND[n + 80] * 40, 0.4 * a, n % 3 ? ANGER : '60,18,32'); }); };
  return {
    shittim: ({ s, now }) => {
      // 傍晚，一些蓝白的光离开营帐，走到摩押人的火堆那边去
      const q = ramp(s, 0.4, 6.8); sky(0.7); dawn(0.7); crags(118, 6, 4); earth(122, '#3a2f3a', SAND, 0.6); for (const [x, y] of [[196, 140], [214, 134], [40, 134], [380, 138], [-90, 140], [520, 138]]) plant('fig', x, y, 0.56, now); camps(60, 156, 260, 44, 3, { k: 0.42, n: 5, lit: 0.8 }); for (const [x, y, k] of [[352, 158, 0.5], [452, 150, 0.5], [530, 162, 0.6]]) { glow(x, y - 6, 30, 0.5, MOAB); longTent(x, y, k, 0.9, 1); } fire(312, 224, 1.1, now); for (let n = 0; n < 9; n++) { const z = (n / 9) * TAU + RND[n]; light(312 + Math.cos(z) * 58, 226 + Math.sin(z) * 24, 5, MOAB, 1); } for (let n = 0; n < 50; n++) { const go = n % 5 < 2, x0 = 10 + RND[n + 100] * 170, y0 = 196 + RND[n + 160] * 66, z = RND[n] * TAU, k = go ? ramp(q, RND[n + 30] * 0.4, 0.6 + RND[n + 30] * 0.4) : 0; spark(lerp(x0, 312 + Math.cos(z) * (40 + RND[n + 60] * 34), k), lerp(y0, 226 + Math.sin(z) * 30, k), 3.8, LAMP); }
    },
    feast: ({ s, now }) => {
      // 石柱前摆着肉和饼；蓝白的光一圈圈低下去，伏在石柱跟前
      const q = ramp(s, 1.6, 6); sky(1); dawn(0.16); far(120, 0.4); earth(126, '#2f2433', SAND, 0.6); glow(200, 150, 150, 0.5, '255,120,70'); pillar(200, 196, 1.36); for (const [x, y] of [[128, 196], [274, 198]]) fire(x, y, 0.8, now); for (const [n, [x, y]] of [[166, 216], [200, 222], [236, 216]].entries()) { shape([[x - 17, y - 5], [x - 12, y + 6, x, y + 6], [x + 12, y + 6, x + 17, y - 5]]); g.closePath(); fill('#7a4f3c'); ink(STRAW, 1, 1.2); if (n === 1) for (let m = 0; m < 3; m++) { ell(x - 7 + m * 7, y - 7 - (m === 1 ? 3 : 0), 7, 3.4); fill('#c89a5a'); ink('255,226,170', 1, 0.9); } else { shape([[x - 12, y - 5], [x - 8, y - 14, x + 1, y - 12], [x + 12, y - 13, x + 12, y - 5]]); g.closePath(); fill('#9a5a46'); ink('240,190,160', 1, 1); } } for (let n = 0; n < 60; n++) { const u = 20 + RND[n + 200] * 360, y1 = 240 + RND[n + 270] * 30; spark(u, lerp(y1 - 16, y1, q), 3.8, n % 6 === 0 ? MOAB : LAMP, n % 6 === 0 ? 1 : 1 - 0.35 * q); }
    },
    yoke: ({ s, now }) => {
      // 一副木轭把光和石柱拴在一起；天边暗红的云压了过来
      const a = ramp(s, 0.4, 3), b = ramp(s, 2.8, 6.6); sky(1); wrath(200, 40, b, now); far(136, 0.4); earth(142, '#2c2232', SAND, 0.6); pillar(306, 212, 1.3); const y = lerp(120, 196, a); for (let n = 0; n < 26; n++) spark(96 + (RND[n + 10] - 0.5) * 90, 222 + (RND[n + 40] - 0.5) * 44, 4, LAMP, 1 - 0.3 * b); fade(0.2 + 0.8 * a, () => { shape([[28, y + 6], [60, y - 16, 96, y - 2], [140, y + 14, 176, y - 2], [214, y - 18, 250, y - 2], [290, y + 10, 330, y - 6]]); ink('50,32,28', 1, 13); shape([[28, y + 6], [60, y - 16, 96, y - 2], [140, y + 14, 176, y - 2], [214, y - 18, 250, y - 2], [290, y + 10, 330, y - 6]]); ink('150,104,70', 1, 9); shape([[30, y + 3], [60, y - 19, 96, y - 5], [140, y + 11, 176, y - 5]]); ink('224,184,140', 0.8, 1.4); for (const u of [66, 126]) { seg(u, y - 4, u - 2, y + 48, '50,32,28', 1, 6); seg(u, y - 4, u - 2, y + 48, '176,128,84', 1, 3.6); } for (const u of [288, 322]) { shape([[u, y - 8], [u + 7, y + 6, u - 3, y + 18]]); ink(STRAW, 1, 2.4); } });
    },
    chiefs: ({ s, now }) => {
      // 正午的日头底下，几点大一些的首领的光，一个个灭成了圈
      const f = ramp(s, 1.4, 6); sky(0); g.fillStyle = 'rgba(120,70,60,0.55)'; g.fillRect(L, -400, R - L, 560); glow(200, 46, 170, 0.9, '255,220,160'); ell(200, 46, 15, 15); fill('#fff0cc'); crags(140, 6, 30, '#3a2c3c'); earth(144, '#4a3a3a', SAND, 0.8); for (const [n, [x, y]] of [[118, 190], [160, 180], [206, 194], [250, 182], [292, 192], [182, 212], [236, 214]].entries()) { const a = 1 - ramp(f, n * 0.11, n * 0.11 + 0.3); one(x, y, LAMP, 8.4, a, now); if (a < 1) spent(x, y, 7.6, 1 - a); } mass(200, 256, 210, 16, 80, { r: 3.2, seed: 80, a: 0.7 }); moses(56, 214, 1.8);
    },
    judges: ({ s, now }) => {
      // 夜里，拿着火把的审判官走进一排排帐篷，有些帐里的灯灭了
      const q = ramp(s, 0.2, 6.8); sky(1); dawn(0.06); far(112, 0.4); earth(116, '#241e2e', SAND, 0.5); const T = [[40, 150, 0.62], [130, 142, 0.56], [222, 150, 0.62], [320, 144, 0.58], [84, 194, 0.84], [198, 200, 0.88], [320, 196, 0.86], [-70, 170, 0.7], [440, 170, 0.72], [560, 190, 0.8], [-180, 190, 0.8]]; for (const [n, [x, y, k]] of T.entries()) { const out = [1, 4, 6, 8, 10].includes(n) ? ramp(q, 0.12 + (n % 7) * 0.1, 0.3 + (n % 7) * 0.1) : 0; glow(x, y - 8, 54 * k, 0.5 * (1 - out), '255,190,110'); longTent(x, y, k, 1 - out, 1 - 0.4 * out); if (out > 0) { spent(x + (n % 2 ? -14 : 9), y + 13, 4.6, out); } } for (let n = 0; n < 5; n++) { const x = lerp(30 + n * 34, 70 + n * 72, q), y = lerp(262, 224 + (n % 2) * 20, q); at(x + 6, y, 0.42, () => { seg(0, 4, 0, -15, WOOD, 1, 2.6); }); tongue(x + 13, y - 12, 12, 6, now * 3 + n * 2, 1); glow(x + 13, y - 16, 30, 0.6, '255,180,100'); light(x, y, 6, PALE, 1); }
    },
    weep: ({ s, now }) => {
      // 会幕门口一片低低的光在流泪；两点光从他们眼前走过去，往一顶帐篷去了
      const q = ramp(s, 1.2, 7); sky(1); dawn(0.16); far(108, 0.4); earth(114, '#2a2333', SAND, 0.5); const V = frontView({ x: 118, y: 190, k: 10 }); glow(118, 130, 120, 0.3, CORE); shrine(V, now, { screen: 1 }); longTent(360, 190, 1.1, 0.8, 1); mass(130, 246, 120, 20, 60, { r: 3.8, seed: 130, a: 0.75 }); moses(196, 222, 1.7); for (let n = 0; n < 40; n++) { const t = (now * 0.4 + RND[n]) % 1, x = 20 + RND[n + 40] * 230, y = 228 + RND[n + 90] * 32; ell(x, y + t * 13, 1.2, 2.3); fill(`rgba(150,206,255,${1 - t})`); } const X = lerp(-20, 350, q), Y = 208 - Math.sin(q * 3) * 4; light(X, Y + (q > 0.9 ? -4 : 0), 7.4, SIMEON, 1); light(X - 20, Y + 5, 6.8, MIDIAN, 1);
    },
    spear: ({ s, now }) => {
      // 哭着的人里，一点米白的光站了起来；旁边一根长矛离了架子立直了
      const a = ramp(s, 0.4, 2.8), b = ramp(s, 2.2, 5.4); sky(1); dawn(0.14); far(130, 0.4); earth(136, '#2a2333', SAND, 0.5); mass(200, 246, 230, 18, 110, { r: 3.8, seed: 230, a: 0.55 }); const y = lerp(244, 184, a); glow(178, y, 70 + 30 * a, 0.7 * a, PHINEHAS); phin(178, y, lerp(5, 12, a), now); lance(lerp(264, 222, b), lerp(230, 236, b), 112, lerp(1.15, 0, b), 1.35); for (const e of [0, 1]) if (b < 0.4) fade(1 - b * 2.5, () => { seg(290 + e * 54, 232, 290 + e * 54, 196, '70,48,40', 1, 4); });
    },
    tent: ({ s, now }) => {
      // 帐帘合着，里头两点光；矛立到帐前，里头的光灭了
      const q = ramp(s, 0, 2.6), f = ramp(s, 3, 4.6); sky(1); far(150, 0.3); earth(156, '#1f1a28', SAND, 0.4); glow(214, 196, 130, 0.6 * (1 - f), '255,170,100'); longTent(214, 232, 2.7, 1 - f, 1); if (f < 1) { light(200, 214, 7, SIMEON, 0.8 * (1 - f)); light(228, 217, 6.6, MIDIAN, 0.8 * (1 - f)); } lance(lerp(-20, 78, q), 256, 124, lerp(0.3, 0, q), 1.5); phin(lerp(-60, 44, q), 246, 10, now); if (f > 0.5) { spent(166, 252, 6, f * 2 - 1); spent(252, 268, 6, f * 2 - 1); }
    },
    stop: ({ s, now }) => {
      // 光一片片灭过来，灭到立着矛的地方，停住了；另一半都还亮着
      const q = ramp(s, 0, 4), b = ramp(s, 4, 7.2); sky(1); dawn(0.1 + 0.3 * b); far(116, 0.4); earth(120, '#262030', SAND, 0.5); const X = lerp(-420, 196, q); for (let n = 0; n < 190; n++) { const x = L + ((n * 0.618034) % 1) * (R - L), y = 138 + RND[n + 300] * 132, r = 2.6 + (y - 130) * 0.014, d = cl((X - x) / 40); if (d < 1) spark(x, y, r, LAMP, 1 - d); if (d > 0) spent(x, y, r, d); } glow(200, 180, 60 + 60 * b, 0.7 * b, CORE); glow(X - 30, 200, 110, 0.4 * (1 - b), ANGER); lance(204, 246, 120, 0, 1.4);
    },
    turned: ({ s, now }) => {
      // 营上那片暗红的云转了开去，露出星星，帐篷又暖起来
      const q = ramp(s, 0.6, 6.6); sky(1); wrath(lerp(200, 760, q), lerp(60, 30, q), 1 - 0.8 * q, now, 0.9); far(130, 0.4); earth(136, '#2a2433', SAND, 0.5); glow(200, 190, 190, 0.45 * q, '255,226,160'); camps(200, 158, 900, 76, 4, { k: 0.5, n: 13, lit: 0.25 + 0.75 * q }); mass(200, 256, 180, 12, 50, { r: 3.4, seed: 60 });
    },
    peace: ({ s, now }) => {
      // 光落在非尼哈身上；他身后一点接一点，一代接一代，都守在坛边
      const a = ramp(s, 0.2, 2.6), b = ramp(s, 2, 7.2); sky(1); dawn(0.2 + 0.3 * b); glow(98, 20, 170, 0.6 * a, CORE); far(140, 0.4); earth(146, '#2d2737', SAND, 0.6); stones(58, 238, 1, 1); for (let n = 0; n < 4; n++) tongue(44 + n * 9, 204, 24 - Math.abs(n - 1.5) * 6, 8, now * 3 + n * 2, 1); glow(58, 196, 60, 0.6, '255,180,100'); for (let n = 13; n >= 1; n--) { const t = n / 13, k = cl(b * 14 - n), x = lerp(120, 400, t ** 0.72) + Math.sin(n * 1.3) * 5, y = lerp(222, 152, t ** 0.72); if (k > 0) light(x, y + (RND[n + 77] - 0.5) * 22 * (1 - t), lerp(9, 2.6, t ** 0.7), PHINEHAS, k); } for (let n = 0; n < 26; n++) { const t = (now * 0.17 + RND[n]) % 1; ell(112 + (RND[n + 30] - 0.5) * 60, lerp(-6, 214, t), 1.9, 1.9); fill(`rgba(${CORE},${a * Math.sin(Math.PI * t)})`); } glow(112, 224, 60, 0.7 * a, CORE); phin(112, 224, 11, now);
    },
    names: ({ s, now }) => {
      // 两族各有一顶帐篷，各熄了一盏灯，剩下一圈，族里的人围在旁边
      const f = ramp(s, 1, 4.6); sky(1); dawn(0.12); far(124, 0.4); earth(130, '#28212f', SAND, 0.5); for (const [x, c, m] of [[100, SIMEON, 0], [300, MIDIAN, 1]]) at(0, m ? 14 : -10, 0, () => { glow(x, 176, 90, 0.4 * (1 - 0.6 * f), c); longTent(x, 190, 1.16, 1 - f, 1); one(x, 226, c, 8.4, 1 - f, now); spent(x, 226, 7.6, f); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1; light(x + e * (24 + (n >> 1) * 8 + RND[n + 20 + m * 9] * 5), 224 + RND[n + m * 12] * 28, 4.2, c, 0.75); } });
    },
    wiles: ({ s, now }) => {
      // 铺着好看的毯子和果子，掀开来，底下是一张网
      const q = ramp(s, 1.2, 5.4); sky(1); dawn(0.24); crags(124, 6, 60); earth(128, '#33283a', SAND, 0.6); for (const [x, y, k] of [[300, 154, 0.6], [368, 162, 0.66], [452, 158, 0.66], [560, 166, 0.7]]) { glow(x, y - 6, 40, 0.4, MIDIAN); longTent(x, y, k, 0.8, 1); } for (let n = 0; n < 9; n++) light(286 + n * 15, 178 + RND[n] * 10, 4.4, MIDIAN, 1); const N = [[60, 206], [318, 200], [356, 258], [30, 264]], P = (u, v) => { const a = [lerp(N[0][0], N[1][0], u), lerp(N[0][1], N[1][1], u)], b = [lerp(N[3][0], N[2][0], u), lerp(N[3][1], N[2][1], u)]; return [lerp(a[0], b[0], v), lerp(a[1], b[1], v) + Math.sin(u * 9 + v * 5) * 3]; }; path([...N]); g.closePath(); fill('#17121f'); for (const d of [0.26, -0.26]) for (let n = -4; n <= 17; n++) { const u0 = n / 13, V = Array.from({ length: 13 }, (_, m) => [u0 + d * (m / 12), m / 12]).filter(([u]) => u >= 0 && u <= 1); if (V.length > 1) { path(V.map(([u, v]) => P(u, v))); ink(STRAW, 0.9, 1.2); } } for (let n = 0; n < 90; n++) { const v = (n % 6) / 5, u = Math.floor(n / 6) / 14; ell(...P(u, v), 1.3, 1.1); fill('#e8c890'); } path([...N]); g.closePath(); ink(STRAW, 1, 2.2); const e = lerp(0, 0.82, q); const A = P(e, 0), B = P(1, 0), C = P(1, 1), D = P(e, 1); shape([A, [(A[0] + B[0]) / 2, A[1] - 3 - 10 * q, ...B], C, [(C[0] + D[0]) / 2, C[1] + 3, ...D], [A[0] - 14 * q, (A[1] + D[1]) / 2, ...A]]); g.closePath(); fill('#7a3344'); ink('240,190,140', 1, 1.8); for (const u of [0.18, 0.4, 0.62, 0.84]) { const x = lerp(e, 1, u); seg(...P(x, 0.04), ...P(x, 0.96), u === 0.4 ? '120,170,200' : '236,190,110', 0.9, 3 - 1.6 * q); } if (q < 0.5) fade(1 - q * 2, () => { for (let n = 0; n < 7; n++) { const x = 176 + (n % 4) * 13, y = 232 - Math.floor(n / 4) * 9; ell(x, y, 6.4, 6.4); fill('#a63a34'); ink('255,170,140', 1, 1); } }); for (let n = 0; n < 8; n++) light(20 + n * 13 + RND[n] * 8, 188 + RND[n + 9] * 8, 4.4, LAMP, 1);
    },
    over: ({ s, now }) => {
      // 清早，石头堆一座座静静地在营外；营里的光慢慢聚到一处
      const q = ramp(s, 0.4, 7); sky(0.4); dawn(0.3 + 0.7 * q); far(112, 0.5); glow(300, 116, 150, 0.6 * q, '255,206,140'); earth(118, '#3a303c', SAND, 0.7); camps(250, 146, 360, 44, 3, { k: 0.4, n: 7, lit: 0.3 }); for (const [x, y, k] of [[46, 180, 0.5], [104, 206, 0.6], [24, 232, 0.7], [128, 252, 0.74], [-60, 200, 0.6], [-120, 240, 0.7], [-200, 210, 0.6]]) graves(x, y, k); for (let n = 0; n < 60; n++) { const x0 = 180 + RND[n + 700] * 260, y0 = 200 + RND[n + 760] * 70, z = RND[n + 40] * TAU; spark(lerp(x0, 290 + Math.cos(z) * 66 * RND[n + 90] ** 0.5, q), lerp(y0, 232 + Math.sin(z) * 24 * RND[n + 90] ** 0.5, q), 3.8, LAMP); } moses(lerp(170, 206, q), 214, 1.7);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
