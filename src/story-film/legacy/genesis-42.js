// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 42 章故事版的画面：十个哥哥到埃及买粮，约瑟认出他们、说他们是奸细、扣下西缅、把银子放回粮袋；父亲不肯让便雅悯去。
// 光的说法（第 37 章起到书末一致）：约瑟 金，做了宰相以后下面挂一条金链；雅各 大一点的橙金；众兄弟 蓝白，流便、西缅稍大；犹大 橙；便雅悯 淡绿；埃及人 青。不在了的 = 只剩一圈。
// 约瑟在哥哥们面前总隔着一道埃及的细麻帘子，光是暗的；帘子拉开、或他独自在屋里，光才完全亮。
// 方向：埃及在左（西南），迦南在右（东北）；去埃及往左走，回家往右走。
// 第 43、44 章共用的零件在 joseph42(K)：人、帘子和座位、粮袋、银子、银杯、雅各的营地。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { MUD, SAND, STRAW, WOOD } from './exodus-1.js';
import { RND } from './genesis-9.js';
import { house12 } from './genesis-12.js';
import { josephProps } from './genesis-39.js';

export const JACOB = '255,176,84', JUDAH = '246,132,66', BENJ = '168,238,150', EGY = '112,212,216', LINEN = '244,240,226', SILVER = '214,228,248';
const TEAL = '110,190,190';
/** 十个哥哥站的位置：不排成直线。0 流便、1 西缅、3 犹大 */
export const TEN = [[0, 2], [19, -8], [33, 9], [52, -2], [68, 10], [83, -9], [101, 3], [117, -7], [132, 9], [150, 0]];

export function joseph42(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K, H = house12(K), { lord, manor, leaf, storeCity } = josephProps(K), { box, column, earth, glow, haze, longTent, oak, palm, quad, see, shape, silo, straw } = H;

  // ── 人：一点光，脚下一小片影子。up 离地多高：站着 13，跪伏在地 2 ──
  const man = (x, y, c, r, now, up = 13, a = 1) => { see(a * 0.5, () => { ell(x, y + 2, r * 2, r * 0.6); fill('#05070f'); }); light(x, y - up, r * (1 + 0.04 * Math.sin(now * 2 + x)), c, a); };
  // 约瑟、王宫、存粮的城都用第 39 章那一套（lord、storeCity、manor）
  const jacob = (x, y, now, k = 1, a = 1) => { man(x, y, JACOB, 7.6 * k, now, 14, a); ring(x, y - 14, 14 * k, JACOB, 0.75 * a, 1.2); see(a, () => { seg(x + 14 * k, y + 2, x + 13 * k, y - 26 * k, WOOD, 1, 2); }); };
  const benj = (x, y, now, k = 1, up = 11, a = 1) => man(x, y, BENJ, 4.6 * k, now, up, a);
  /** 十个哥哥。o：up 离地（数或函数），skip 少了哪几个，dir 朝哪边排，z 排得多开，walk 走路时一颠一颠，shake 发抖 */
  const ten = (x, y, now, { up = 13, skip = [], dir = 1, z = 1, r = 4.6, a = 1, walk = 0, shake = 0 } = {}) => TEN.forEach(([dx, dy], n) => { if (skip.includes(n)) return; const u = typeof up === 'function' ? up(n) : up; man(x + dir * dx * z + (shake ? Math.sin(now * 23 + n * 2.1) * shake : 0), y + dy, n === 3 ? JUDAH : LAMP, r * (n < 2 ? 1.18 : 1), now, u + (walk ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0), a); });
  const egy = (x, y, r = 4, a = 1, up = 13, now = 0) => man(x, y, EGY, r, now, up, a);
  const spear = (x, y, h, a = 1, tilt = 0) => see(a, () => at(x, y, tilt, () => { seg(0, 0, 0, -h, '170,130,90', 1, 2.2); path([[-3.6, -h], [0, -h - 13], [3.6, -h]]); g.closePath(); fill('#c9864e'); ink('250,206,150', 1, 1); }));

  // ── 约瑟的座位：台阶、两根细柱、平顶，前面一道细麻帘子 ──
  /** 细麻帘子：从 x0 到 x1，挂在 y0，垂到 y1。shut 1 遮满，0 收到两边 */
  const curtain = (x0, x1, y0, y1, shut, now, a = 1) => see(a, () => { const w = (x1 - x0) / 2; for (const e of [-1, 1]) { const p = e < 0 ? x0 : x1, q = w * lerp(0.2, 1, shut), P = (u, v) => p - e * q * u * (shut > 0.6 ? 1 : 1 - 0.45 * Math.sin(Math.PI * v) * (1 - shut)) + Math.sin(v * 5 + now * 0.9 + u * 7) * 1.1 * v, up = [], lo = []; for (let n = 0; n <= 10; n++) { up.push([P(n / 10, 0), y0]); lo.push([P(n / 10, 1), y1 + (n % 2) * 2]); } const sd = [], st = []; for (let v = 0; v <= 1.01; v += 0.1) { sd.push([P(1, v), lerp(y0, y1, v)]); st.unshift([P(0, v), lerp(y0, y1, v)]); } path([...up, ...sd, ...lo.reverse(), ...st]); g.closePath(); fill(`rgba(222,228,240,${lerp(0.5, 0.24, shut)})`); ink(LINEN, 0.8, 1); for (let n = 1; n < 10; n++) { g.beginPath(); for (let v = 0; v <= 1.01; v += 0.1) g.lineTo(P(n / 10, v), lerp(y0, y1, v)); ink(LINEN, n % 2 ? 0.5 : 0.26, n % 2 ? 1.1 : 0.7); } for (const [v, c] of [[0.93, TEAL], [0.965, GOLD]]) { g.beginPath(); for (let n = 0; n <= 10; n++) g.lineTo(P(n / 10, v), lerp(y0, y1, v)); ink(c, 0.85, 1.6); } } });
  /** 底边中间在 (x, y)，约 120 宽 128 高。shut 帘子关几成；a 约瑟的光多亮；who 有没有约瑟 */
  const kiosk = (x, y, k, now, { shut = 1, a = 0.6, who = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k);
    box(-62, -8, 124, 8, '#33385c', GOLD, 1, 1.2); box(-54, -16, 108, 8, '#2b3154', GOLD, 1, 1.2); g.fillStyle = '#161a33'; g.fillRect(-42, -104, 84, 88); for (let n = 1; n < 7; n++) seg(-42, -104 + n * 13, 42, -104 + n * 13, GOLD, 0.12, 0.7);
    box(-17, -62, 34, 28, '#5a4426', GOLD, 1, 1.3); box(-22, -38, 44, 22, '#6a5028', GOLD, 1, 1.3); for (let n = -2; n <= 2; n++) box(n * 8.4 - 2.6, -33, 5.2, 12, null, GOLD, 0.8, 0.8);
    if (who) lord(0, -54, now, 1.05, a); curtain(-41, 41, -102, -17, shut, now); for (const e of [-1, 1]) column(e * 48, -16, 90, 11);
    quad([[-64, -106], [-68, -120], [68, -120], [64, -106]], '#33385c', GOLD, 1, 1.4); for (let n = -14; n <= 14; n++) seg(n * 4.5, -107, n * 4.75, -119, n % 3 ? GOLD : TEAL, 0.6, 1.2); });

  // ── 粮食、银子、杯子 ──
  /** 粗羊毛布的粮袋，软塌塌的，两个底角尖出来，底在 (x, y)，约 36 宽 44 高。open 袋口张开多少；full 装了多少；lean 歪多少 */
  const sack = (x, y, k, { open = 0, full = 1, lean = 0, a = 1 } = {}) => see(a, () => at(x, y, lean, () => { g.scale(k, k); const w = lerp(4, 11.5, open), f = lerp(0.72, 1, full), T = -38 * lerp(0.86, 1, full), B = () => { shape([[-15, -1], [-20, 2], [-19 * f, -7], [-23 * f, -17, -15 * f, -25], [-w - 1, -31, -w, T + 1], [-w * 0.3, T - 1.6, w, T], [w + 0.5, -31, 14 * f, -24], [21 * f, -15, 19 * f, -6], [21, 2], [15, 0], [3, 3, -15, -1]]); g.closePath(); }; B(); fill('#8f7a5e'); g.save(); B(); g.clip(); g.fillStyle = 'rgba(40,26,24,0.35)'; g.fillRect(4, -50, 30, 60); for (const [u, v, q, r] of [[-w * 0.7, T, -11, -20], [-w * 0.2, T, -5, -13], [w * 0.35, T, 3, -18], [w * 0.8, T, 10, -22], [-15, -3, -9, -11], [14, -3, 9, -12], [-2, -1, 1, -7]]) { shape([[u, v], [(u + q) / 2 + 2, (v + r) / 2, q, r]]); ink('66,48,40', 0.5, 0.9); } for (let n = 0; n < 15; n++) { shape([[-24, -n * 2.4], [0, 2.6 - n * 2.4, 24, -n * 2.4]]); ink(LINEN, 0.13, 0.5); } for (const d of [0, 3.4]) { shape([[-24, -15 - d], [0, -10.5 - d, 24, -15 - d]]); ink('176,82,56', 0.85, 1.3); } g.restore(); B(); ink(SAND, 1, 1.3);
    if (open > 0.05) { ell(0, T, w, 3.2, 0.04); fill('#241915'); if (full > 0.5) { g.beginPath(); g.ellipse(0, T, w - 1.6, 5 * open, 0, Math.PI, TAU); g.closePath(); fill('#c99a4a'); for (let n = 0; n < 9; n++) { ell(-w * 0.7 + (n * w * 1.4) / 8, T - 1 - (n % 3) * 1.3 * open, 1.3, 0.8, n); fill('rgba(255,226,158,0.95)'); } } shape([[-w - 1.6, T - 1], [-w - 3, T + 4, -w + 1, T + 4.6], [-w * 0.3, T + 8, w * 0.3, T + 5], [w * 0.8, T + 6.6, w + 2, T + 2.6], [w + 2.6, T - 1, w, T - 0.6], [w * 0.3, T + 4, -w * 0.4, T + 3], [-w * 0.9, T + 2.4, -w - 1.6, T - 1]]); g.closePath(); fill('#a68c6a'); ink(SAND, 1, 1); } else { shape([[-4, T + 1], [-10, T - 5, -8, T - 9], [-3, T - 5, 0, T - 10], [3, T - 5, 9, T - 8], [9, T - 4, 4, T + 1]]); g.closePath(); fill('#a68c6a'); ink(SAND, 1, 1.1); seg(-5, T + 2, 5, T + 1.4, '176,82,56', 1, 2.6); seg(4, T + 2, 9, T + 7, '176,82,56', 1, 1.3); } }));
  /** 一块碎银：不圆，有棱面 */
  const chip = (x, y, k, t = 0) => at(x, y, t, () => { g.scale(k, k); path([[-5, 2], [-4, -3], [1, -4.4], [5.4, -1], [3.6, 3.4], [-2, 4]]); g.closePath(); fill('#a5b3cb'); ink('240,246,255', 1, 0.9); path([[-3, 2.4], [1, 1.6], [3, 2.6]]); ink('88,102,134', 0.9, 0.8); });
  const gleam = (x, y, r, now, a = 1) => { haze(x, y, r * 3.4, r * 2.6, 0.7 * a, SILVER); for (const [t, q] of [[0, 1], [TAU / 4, 0.8]]) { const d = r * q * (0.85 + 0.15 * Math.sin(now * 3)); seg(x - Math.cos(t) * d, y - Math.sin(t) * d, x + Math.cos(t) * d, y + Math.sin(t) * d, '250,252,255', 0.9 * a, 1); } };
  /** 银包：一小块布包着碎银，底在 (x, y)。open 布摊开，露出银子 */
  const purse = (x, y, k, now, open = 1, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(k, k); if (open > 0.5) { shape([[-15, -1], [-10, -7, -3, -5], [6, -8, 15, -3], [12, 3, 3, 3], [-8, 5, -15, -1]]); g.closePath(); fill('#8a4438'); ink('244,196,160', 1, 1.1); gleam(0, -7, 9, now, 0.9); for (const [u, v, t] of [[-7, -3, 0.2], [6, -2.4, 1.3], [0, -1.4, 0.8], [-2, -7, 1.9]]) chip(u, v, 0.86, t); for (const [u, v, r] of [[4, -6, 0.3], [-4, -5, -0.4], [1.5, -3.6, 0.1]]) { ell(u, v, 4, 2.7, r, 0.5, TAU + 0.1); ink('96,112,146', 1, 2.6); ell(u, v, 4, 2.7, r, 0.5, TAU + 0.1); ink('240,246,255', 1, 1.5); } } else { shape([[-7, 0], [-11, -7, -3, -12], [-7, -17, -5, -18], [0, -15, 5, -18], [7, -17, 3, -12], [11, -7, 7, 0], [0, 2, -7, 0]]); g.closePath(); fill('#8a4438'); ink('244,196,160', 1, 1.2); seg(-3.4, -12, 3.4, -12, STRAW, 1, 2); } }));
  /** 银杯：古埃及的样子，没有脚也没有把手，口微微外翻、肚子圆、圆底，外面刻一圈莲花瓣。底在 (x, y)，约 30 宽 30 高 */
  const cup = (x, y, k, now, a = 1, rot = 0, wine = 0) => see(a, () => at(x, y, rot, () => { g.scale(k, k); const B = () => { shape([[-15, -30], [-13, -25, -14.6, -18], [-16, -5, -7, -1.4], [0, 1, 7, -1.4], [16, -5, 14.6, -18], [13, -25, 15, -30]]); g.closePath(); }; const q = g.createLinearGradient(-15, 0, 15, 0); q.addColorStop(0, '#7d8cab'); q.addColorStop(0.35, '#eaf1fc'); q.addColorStop(0.6, '#a9b8d2'); q.addColorStop(1, '#6b7a9b'); B(); g.fillStyle = q; g.fill(); g.save(); B(); g.clip(); for (let n = -3; n <= 3; n++) { shape([[n * 1.4, 1], [n * 3 - 3.2, -9, n * 3.4, -17], [n * 3 + 3.2, -9, n * 1.4, 1]]); ink('56,70,104', 0.85, 0.9); } for (const v of [-20, -22.4]) { shape([[-16, v], [0, v + 4.4, 16, v]]); ink('56,70,104', 0.9, 0.9); } g.restore(); B(); ink('250,252,255', 1, 1.3); ell(0, -30, 15, 3.8); fill(wine ? '#6a2440' : '#3b4866'); ink('250,252,255', 1, 1.4); }));
  /** 谷堆 */
  const heap = (x, y, w, h) => { shape([[x - w / 2, y], [x - w * 0.2, y - h * 0.9, x, y - h], [x + w * 0.22, y - h * 0.88, x + w / 2, y]]); g.closePath(); fill('#8a6a2e'); ink(STRAW, 1, 1.3); for (let n = 0; n < w * 0.7; n++) { const u = RND[n + 60] * 2 - 1, v = RND[n + 200] * (1 - Math.abs(u)) * 0.88; ell(x + (u * w) / 2, y - v * h - 1, 1.5, 0.9, n); fill('rgba(255,226,158,0.8)'); } };

  // ── 地方 ──
  /** 埃及的粮仓大院：一座座有围墙的存粮的城，几棵椰枣树。clear 右边那座不画，留给说到的事 */
  const yard = (dayK = 0.55, clear = 0) => { H.day(dayK); hills(138, L, R, 0.4); for (const [x, h] of [[-330, 56], [-90, 50], [388, 54], [420, 42], [640, 56]]) palm(x, 150, h, 0.9); earth(148, '#3d3138', SAND, 0.7); for (const x of [-330, -110, 96, 306, 520, 740]) if (!clear || x !== 306) storeCity(x, 156, 0.84, 1, 0.9); };
  /** 旱了的迦南：山、橡树、裂开的地 */
  const canaan = (dayK = 0.5, dry = 1) => { H.day(dayK); hills(146, L, R, 0.9); earth(150, '#453631', SAND, 0.65); for (let r = 0; r < 4; r++) for (let n = -9; n < 19; n++) { const y = 176 + r * r * 5 + r * 14, w = 46 + r * 9, x = 200 + (n - 5) * w + (r % 2) * 20, j = (m) => (RND[(r * 31 + (n + 10) * 3 + m) % 900] - 0.5) * 12; path([[x + j(0), y + j(5) * 0.3], [x + w * 0.45, y + 4 + j(1) * 0.4], [x + w + j(2), y + j(3) * 0.4]]); ink('30,18,16', 0.75 * dry, 1.3); } };
  /** 记忆、说到的事：上半边一团软边的暗蓝，里面再画东西 */
  const memory = (x, y, rx, ry, a, f, c = '96,120,190') => see(a, () => { haze(x, y, rx, ry, 1.7, c); haze(x, y, rx * 0.8, ry * 0.8, 1, '20,26,56'); f(); });
  /** 坑：地里凿的蓄水坑，切开来看，壁是粗的，坑底是干的。(x, y) 坑口中间，d 深 */
  const pit = (x, y, k, d = 66) => at(x, y, 0, () => { g.scale(k, k); path([[-24, 0], [-21, 10], [-27, 19], [-31, 30], [-29, 42], [-36, d - 8], [-32, d], [-10, d + 3], [14, d], [34, d + 2], [37, d - 12], [31, 38], [34, 26], [25, 16], [27, 7], [23, 0]]); g.closePath(); fill('#070913'); ink(SAND, 1, 1.4); for (const [a, b, c] of [[-27, 19, -10], [-31, 32, 9], [-33, 48, -12], [32, 26, 10], [31, 40, -9], [36, 54, 12]]) seg(a, b, a + (a < 0 ? -Math.abs(c) : Math.abs(c)), b + c * 0.3, SAND, 0.55, 1); for (let n = 0; n < 16; n++) H.rock((RND[n + 20] - 0.5) * 62, d + 1 - RND[n + 50] * 3, 7 + RND[n] * 6, 4, '#3a3440'); for (const [q, w] of [[-34, 15], [-48, 10], [33, 13], [46, 16], [60, 9]]) H.rock(q, 1, w, w * 0.6, '#5a4c50'); });
  /** 镜头：把 (cx, cy) 放到画面中间 (200, 170)，放大 z 倍 */
  const zoom = (cx, cy, z, f) => { g.save(); g.translate(200 - cx * z, 170 - cy * z); g.scale(z, z); f(); g.restore(); };
  /** 埃及的饼：圆锥形的和圆扁的，底在 (x, y) */
  const loaves = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [a, h] of [[-9, 17], [3, 20]]) { shape([[a - 6.4, 0], [a - 4.6, -h * 0.7, a, -h], [a + 4.6, -h * 0.7, a + 6.4, 0], [a, 2.6, a - 6.4, 0]]); g.closePath(); fill('#a9753c'); ink('250,214,150', 1, 1); seg(a - 1.6, -h * 0.55, a + 1.4, -h * 0.3, '250,214,150', 0.7, 0.8); } for (const [a, b] of [[14, -1], [17, -5]]) { shape([[a - 9, b], [a - 8, b - 5, a, b - 5.6], [a + 8, b - 5, a + 9, b], [a, b + 2.6, a - 9, b]]); g.closePath(); fill('#b9803f'); ink('250,214,150', 1, 1); for (const e of [-3, 0, 3]) seg(a + e, b - 4, a + e + 1.4, b - 2, '110,70,36', 0.9, 0.9); } });
  /** 被捆住的人：光下面两道绳，绳头牵在两边 */
  const tied = (x, y, c, r, now, k) => { man(x, y, c, r, now, 16); for (let n = 0; n < 2; n++) if (k > n * 0.4) { g.beginPath(); g.ellipse(x, y - 12 + n * 4, r * 1.9, 3, 0, 0, TAU * cl((k - n * 0.4) * 2)); ink(STRAW, 1, 2.2); } };
  const trail = (P, t, c, n = 16, r = 1.6) => H.trail(P, t, c, 0.9, n, r);
  return { ...H, leaf, manor, storeCity, benj, canaan, chip, cup, curtain, egy, gleam, heap, jacob, kiosk, lord, man, memory, pit, purse, sack, spear, ten, trail, yard, zoom, loaves, tied };
}

export const BEATS = [
  { at: '你们为什么你看我', set: 'look', dur: 7 },
  { at: '我听说埃及有粮食卖', set: 'heard', dur: 7 },
  { at: '就动身下埃及去了', set: 'go', dur: 7.5 },
  { at: '只有便雅悯没有去', set: 'stay', dur: 7 },
  { at: '来埃及买粮的人很多', set: 'crowd', dur: 7.5 },
  { at: '管埃及全地的人', set: 'ruler', dur: 7.5 },
  { at: '脸伏在地上向他下拜', set: 'bow', dur: 7 },
  { at: '就认出了哥哥们', set: 'know', dur: 7.5 },
  { at: '约瑟装作陌生人', set: 'harsh', dur: 7 },
  { at: '约瑟想起自己从前', set: 'dream', dur: 7.5 },
  { at: '你们是来察看这地', set: 'spies', dur: 7 },
  { at: '我们都是同一个人的儿子', set: 'honest', dur: 7 },
  { at: '还有一个不在了', set: 'missing', dur: 7.5 },
  { at: '除非你们最小的弟弟', set: 'shut', dur: 7 },
  { at: '一起拘押了三天', set: 'jail', dur: 8 },
  { at: '第三天，约瑟对他们说', set: 'third', dur: 7.5 },
  { at: '我们在弟弟的事上真是有罪', set: 'guilt', dur: 8 },
  { at: '大哥流便说', set: 'reuben', dur: 7.5 },
  { at: '他们不知道约瑟听得懂', set: 'hears', dur: 7.5 },
  { at: '约瑟转身离开他们', set: 'weep', dur: 7.5 },
  { at: '从他们中间把西缅', set: 'simeon', dur: 7.5 },
  { at: '约瑟下令把他们的器具装满', set: 'fill', dur: 8 },
  { at: '回去只有九个', set: 'depart', dur: 7.5 },
  { at: '到了过夜的地方', set: 'lodge', dur: 7 },
  { at: '他们的心一沉', set: 'tremble', dur: 7 },
  { at: '他们回到迦南', set: 'report', dur: 7.5 },
  { at: '后来他们倒口袋', set: 'pour', dur: 7.5 },
  { at: '你们让我没了儿子', set: 'bereft', dur: 7.5 },
  { at: '你可以杀死我的两个儿子', set: 'pledge', dur: 7 },
  { at: '雅各还是不肯', set: 'refuse', dur: 7.5 },
].map((b) => ({ ...b, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, moon, path, ring, seg, sky } = K, J = joseph42(K);
  const { along, benj, box, canaan, chip, day, donkey, earth, egy, far, fort, glow, gone, haze, heap, jacob, kiosk, lamp, longTent, lord, man, memory, oak, palm, pit, pot, purse, pylon, quad, reedBoat, rock, sack, see, shape, shrub, smoke, spear, straw, sun, talk, zoom, loaves, ten, tongue, trail, nile, basket, gleam } = J;
  const X = (a, b, k) => lerp(a, b, k);
  /** 捆起来的一个人：绳子斜着绕光点几圈，绳头只牵在一个埃及人那里（两边都牵会像张开的手臂） */
  const roped = (x, y, r, now, k, hx, hy) => { man(x, y, LAMP, r, now, 16); const cy = y - 16; for (let n = 0; n < 3; n++) { const u = cl(k * 3 - n), t0 = -2.4 + n * 0.9; if (u <= 0) continue; g.beginPath(); for (let m = 0; m <= 26; m++) { const t = t0 + (m / 26) * TAU * u, q = r * (1.5 + n * 0.22) + Math.sin(m * 0.9 + n) * 0.5; g.lineTo(x + Math.cos(t) * q, cy + Math.sin(t) * q * 0.94); } ink(STRAW, 1, r * 0.26); } if (k > 0.3) { const a = cl(k * 3 - 0.9), sx = x - r * 1.5, sy = cy + r * 1.1; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + hx) / 2, Math.max(sy, hy) + r * 1.6, hx, hy); ink(STRAW, a, r * 0.32); } };

  return {
    look({ s, now }) {
      // 帐篷前倒着空的粮罐。儿子们站着不动，只是两两转过来又转过去；雅各从帐篷里走出来
      canaan(0.55); sun(336, 44, 13, now); oak(356, 206, 0.8, now); longTent(92, 206, 1.35, 0.6); at(216, 252, 1.5, () => pot(0, 12, 30)); pot(252, 256, 24); at(236, 262, -1.45, () => pot(0, 9, 20)); for (let n = 0; n < 7; n++) { ell(238 + n * 5 + RND[n] * 4, 262 + (n % 3) * 3, 1.5, 0.9, n); fill(`rgba(${STRAW},0.9)`); }
      const sw = Math.sin(s * 1.5); J.ten(170, 226, now, { r: 4.4, z: 1.12, up: 13 }); for (let n = 0; n < 5; n++) { const x = 180 + n * 38, a = Math.max(0, n % 2 ? sw : -sw); talk(x, 212 + (n % 2) * 4, 0, now + n, LAMP, a * 0.8, 14, n % 2 ? 0 : Math.PI, 0.4); } const k = ramp(s, 0.6, 4.6); jacob(X(92, 138, k), X(212, 244, k), now, 1.05); talk(X(92, 138, k) + 14, 224, 0, now, JACOB, ramp(s, 4, 5.2), 46, -0.2, 0.4);
    },
    heard({ s, now }) {
      // 雅各说着，左边天边亮起他听说的地方：河边一排装满的粮仓；一条路从脚下亮到那里
      const k = ramp(s, 0.4, 5.6); sky(1); K.dawn(0.35); hills(146, 150, R + 200, 0.8); earth(150, '#3b3036', SAND, 0.6); haze(64, 138, 150 * k, 74 * k, 1.1 * k, STRAW); see(k, () => { for (const [x, h] of [[-60, 40], [10, 38], [136, 34]]) palm(x, 152, h, 1); J.storeCity(40, 152, 0.86, 1, 1); heap(136, 156, 30, 13); g.fillStyle = '#28508a'; g.fillRect(L, 156, 590, 9); seg(L, 156, 170, 156, LAMP, 0.9, 1.2); });
      oak(362, 214, 0.86, now); trail(along([[262, 246], [214, 250], [150, 226], [120, 196], [90, 172]]), ramp(s, 1.2, 6), GOLD, 22, 1.9); ten(236, 236, now, { z: 0.98, r: 4.3 }); jacob(212, 262, now, 1.1); talk(204, 246, 0, now, JACOB, 1, 80, Math.PI + 0.55, 0.34);
    },
    go({ s, now }) {
      // 十点光牵着空驴往左走，翻过一道道干山；影子拉得长
      const c = ramp(s, 0, 7.3), m = c < 0.99 ? now * 5 : 0; day(0.8); sun(72, 70, 15, now); g.save(); g.translate(c * 60, 0); hills(150, L - 100, R, 1); g.restore(); earth(156, '#4a3a33', SAND, 0.7); for (const [x, y, z] of [[40, 176, 0.9], [170, 170, 0.7], [310, 180, 1], [-130, 184, 1], [470, 176, 0.9], [240, 268, 1.2], [90, 272, 1.1]]) (Math.round(x) % 20 ? shrub(x + c * 70, y, z) : rock(x + c * 70, y, 24 * z, 11 * z));
      const x = X(330, 116, c); for (const [d, y] of [[196, 214], [248, 220], [40, 262], [104, 266], [172, 262]]) donkey(x + d, y, 0.6, m + d, 0, -1); trail((u) => [X(470, x + 12, u), 246], 1, LAMP, 26, 1.1); ten(x, 236, now, { walk: m ? 1 : 0, z: 1.1 }); for (const [d, e] of [[40, 262], [104, 266]]) see(1, () => sack(x + d + 3, e - 25, 0.34, { full: 0 }));
    },
    stay({ s, now }) {
      // 便雅悯跟出去几步；雅各走到他前面，把他领回帐篷。远处左边十点小光越走越远
      const a = ramp(s, 0, 2.4), b = ramp(s, 3, 6.4); canaan(0.45); oak(196, 176, 0.62, now); longTent(300, 216, 1.7, 0.95); const w = ramp(s, 0, 7); for (let n = 0; n < 10; n++) K.light(X(82, 14, w) + n * X(12, 8.5, w), X(198, 164, w) + (n % 3) * 4, X(3.2, 2, w), n === 3 ? JUDAH : LAMP, 0.95);
      const bx = X(X(286, 196, a), 290, b), jx = X(X(318, 170, ramp(s, 1, 3.2)), 256, b), y = X(244, 226, b); trail((u) => [X(282, 200, u), 250], a, BENJ, 9, 1.4); haze(bx, y - 10, 46, 30, 0.8 * b, BENJ); benj(bx, X(248, 224, b), now, 1.15); jacob(jx, X(250, 232, b), now, 1.1);
    },
    crowd({ s, now }) {
      // 埃及城门口。四面八方来买粮的人和驴排成长队往里走；十个哥哥夹在中间
      const k = ramp(s, 0, 7); day(0.75); hills(150, L, R, 0.4); J.pyramid(-130, 156, 0.5); for (const [x, h] of [[-40, 54], [178, 46], [200, 36], [330, 50]]) palm(x, 166, h, 1); J.storeCity(262, 160, 0.62, 1, 1); earth(160, '#4a3a38', SAND, 0.7); pylon(80, 196, 0.72, 1.85); for (const x of [36, 124]) { spear(x + 8, 214, 34); egy(x, 214, 4.4); }
      const C = ['240,190,150', '206,196,232', '232,214,160', '190,150,120'], P = along([[620, 262], [400, 250], [250, 232], [130, 222], [82, 200]]), Q = along([[-330, 262], [-60, 250], [40, 232], [80, 204]]);
      for (let n = 0; n < 34; n++) { const u = (n / 34 + k * 0.12) % 1, [x, y] = P(u); if (u > 0.97) continue; man(x + (RND[n] - 0.5) * 14, y + (RND[n + 40] - 0.5) * 26, C[n % 4], 2.9 - u * 0.7, now, 9, 0.85); } for (let n = 0; n < 14; n++) { const [x, y] = Q((n / 14 + k * 0.1) % 1); man(x, y + (RND[n + 70] - 0.5) * 20, C[(n + 1) % 4], 2.6, now, 9, 0.85); } for (const [u, y] of [[0.1, 8], [0.3, -16], [0.46, 14]]) { const [x, q] = P(u + k * 0.1); donkey(x, q + y, 0.46, now * 4, 1, -1); }
      ten(X(330, 168, k), X(252, 236, k), now, { walk: k < 0.99 ? 1 : 0, r: 4.6, z: 0.92 });
    },
    ruler({ s, now }) {
      // 粮仓大院。约瑟坐在高台上，帘子开着，光是全亮的；青色的埃及人从粮仓舀粮，一袋袋装好，买粮的人背走
      const k = ramp(s, 0, 7); yard2(); kiosk(108, 214, 1.05, now, { shut: 0, a: 1 }); heap(232, 200, 76, 34); heap(312, 196, 60, 26); for (const [x, y] of [[196, 212], [272, 206]]) { egy(x, y, 4.4, 1, 13, now); } basket(208, 212, 1, '#c99a4a');
      for (let n = 0; n < 5; n++) { const a = ramp(s, 0.4 + n * 0.9, 1.2 + n * 0.9); sack(196 + n * 40, 244 + (n % 2) * 5, 0.8, { open: 1 - ramp(s, 1.4 + n * 0.9, 1.9 + n * 0.9), a }); } const C = ['240,190,150', '206,196,232', '232,214,160', '190,150,120']; for (let n = 0; n < 9; n++) man(X(200, 236, k) + n * 25 + RND[n] * 9, 262 + (n % 3) * 5, C[n % 4], 3.6, now, 12); lineTo(k, now);
      function yard2() { J.yard(0.65); } function lineTo(q, t) { for (let n = 0; n < 2; n++) donkey(X(330, 420, q) + n * 62, 236, 0.6, t * 4 * (q < 0.99 ? 1 : 0), 1, 1); }
    },
    bow({ s, now }) {
      // 帘子合上，约瑟的光暗下去。十点光走到台前，一个个伏到地上
      const k = ramp(s, 0, 2.6); J.yard(0.55); kiosk(96, 216, 1.12, now, { shut: ramp(s, 0.2, 2.4), a: X(1, 0.55, k) }); for (const e of [0, 1]) { spear(178 + e * 14, 214, 36); egy(171 + e * 14, 216, 4.2); } ten(X(320, 222, k), 252, now, { z: 1.08, r: 5, up: (n) => X(14, 1.5, ramp(s, 2.6 + n * 0.22, 3.8 + n * 0.22)) + (k < 0.98 ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0) });
    },
    know({ s, now }) {
      // 近看：一道大帘子把画面分成两边。左边约瑟的光大而亮，照到帘子上；右边哥哥们跪着，那一边是冷的，只看得见一道布
      const k = ramp(s, 0.8, 6); g.fillStyle = '#12152b'; g.fillRect(L - 300, -400, R - L + 600, 1100); g.fillStyle = '#262338'; g.fillRect(L - 300, 216, R - L + 600, 600); seg(L, 216, R, 216, GOLD, 0.7, 1.2); for (let n = 1; n < 6; n++) seg(L, 216 + n * n * 3.2, R, 216 + n * n * 3.2, GOLD, 0.18, 0.7); for (const x of [-250, -130, -10, 400, 520, 640]) J.column(x, 216, 190, 24); g.save(); g.beginPath(); g.rect(L - 300, 24, 204 - L + 300, 198); g.clip(); glow(96, 150, 60 + 170 * k, 0.2 + 0.5 * k, GOLD); g.restore();
      box(40, 176, 62, 40, '#6a5028', GOLD, 1, 1.4); box(36, 118, 20, 98, '#5a4426', GOLD, 1, 1.4); lord(X(74, 112, k), 150, now, X(1.3, 1.85, k), X(0.7, 1, k)); J.curtain(172, 232, 24, 224, 1, now); box(L - 300, 8, R - L + 600, 16, '#33385c', GOLD, 0.9, 1.3); g.fillStyle = '#0a0e1e'; g.fillRect(L - 300, -400, R - L + 600, 408); ten(262, 252, now, { z: 0.82, r: 5, up: 3 });
      for (let n = 0; n < 10; n++) { const a = ramp(s, 1.6 + n * 0.3, 2.6 + n * 0.3); if (a > 0) { const u = -0.6 + n * 0.125; seg(134, 152 + n * 2, X(134, 190, a), X(152 + n * 2, 152 + u * 74 + 30, a), GOLD, 0.75 * a, 1.2); } }
    },
    harsh({ s, now }) { zoom(196, 186, 1.16, () => {
      // 帘子后面传出很硬的折线声，一道道压过来；十点光往后缩，挤成一团；然后犹大的光这边低低地回答，指着右边的来路
      const k = ramp(s, 0.4, 3.4), b = ramp(s, 4, 5.4); J.yard(0.4); kiosk(92, 216, 1.12, now, { shut: 1, a: 0.6 }); for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1, r = 40 + q * 120; g.beginPath(); for (let m = -7; m <= 7; m++) { const t = 0.34 + m * 0.05, w = r + Math.sin(m * 1.9 + n * 2) * 1.6; g.lineTo(96 + Math.cos(t) * w, 150 + Math.sin(t) * w); } ink('240,150,80', (1 - b * 0.75) * Math.sin(Math.PI * q), 3.6); } egy(174, 226, 4.6, 1, 13, now); ten(X(224, 262, k), 250, now, { z: X(1.05, 0.78, k), r: 4.8, up: X(13, 6, k), shake: 0.5 * k * (1 - b) }); talk(X(224, 262, k) + 10, 236, 0, now, LAMP, b, 60, Math.PI + 0.2, 0.34); trail(along([[372, 236], [420, 214], [520, 196]]), b, LAMP, 12, 1.4); trail(along([[330, 214], [356, 188], [396, 168]]), b, LAMP, 10, 1.6); });
    },
    dream({ s, now }) {
      // 从前的梦：麦田里中间一捆金的禾捆立着，四围十一捆一捆捆弯下来；天上太阳、月亮和十一颗星也往下低
      const k = ramp(s, 0.6, 6.4); sky(1); haze(200, 176, 260, 120, 0.7, '96,120,190'); hills(176, L, R, 0.6); earth(180, '#2f3040', STRAW, 0.6); for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = 192 + RND[n + 70] * 80; seg(x, y, x + 1, y - 5, STRAW, 0.6, 1); }
      const D = ramp(s, 2, 6.8) * 30; K.moon(296, 22 + D, 0.95); sun(136, 44 + D, 14, now); for (let n = 0; n < 11; n++) { const t = Math.PI * (1.08 + n * 0.084), x = 200 + Math.cos(t) * 176, y = 118 + Math.sin(t) * 92 + D * 0.8, q = 5; for (const e of [0, 1]) seg(x - (e ? 0 : q), y - (e ? q : 0), x + (e ? 0 : q), y + (e ? q : 0), '232,240,255', 1, 1.1); ell(x, y, 1.9, 1.9); fill('#eef4ff'); }
      glow(200, 214, 90, 0.5 * k, GOLD); straw(200, 238, 1.9); [[-150, 236], [-112, 222], [-84, 252], [-62, 232], [-40, 258], [36, 258], [60, 230], [84, 254], [112, 224], [140, 246], [166, 230]].forEach(([d, y], n) => straw(200 + d, y, 1.12, 1, (d < 0 ? 1 : -1) * 1.05 * ramp(s, 0.8 + n * 0.3, 2.2 + n * 0.3)));
    },
    spies({ s, now }) {
      // 他说的是这样一件事：国境的砖墙有一处缺口，没有兵守；十点光夜里顺着墙根摸过来，望着那个缺口
      const k = ramp(s, 0.4, 6); sky(1); K.moon(330, 40, 0.8); hills(134, L, R, 0.5); earth(150, '#2c2834', SAND, 0.6); far(150, 0.3); J.storeCity(202, 162, 0.42, 1, 1);
      // 砖墙：缺口两边是一级级塌下来的砖
      const wall = (e) => { const P = e < 0 ? [[L - 60, 206], [L - 60, 128]] : [[R + 60, 206], [R + 60, 128]], c = (d) => 200 + e * d; [[92, 128], [92, 142], [78, 142], [78, 150], [70, 150], [70, 164], [52, 164], [52, 172], [58, 172], [58, 182], [40, 182], [40, 194], [30, 194], [30, 206]].forEach(([d, y]) => P.push([c(d), y])); quad(P, '#4a3a40', SAND, 1, 1.5); g.save(); path(P); g.closePath(); g.clip(); for (let r = 0; r < 10; r++) { seg(L - 60, 128 + r * 8, R + 60, 128 + r * 8, MUD, 0.45, 0.7); for (let x = L - 60 + (r % 2) * 9; x < R + 60; x += 18) seg(x, 128 + r * 8, x, 136 + r * 8, MUD, 0.36, 0.7); } g.restore(); }; wall(-1); wall(1);
      for (let n = 0; n < 11; n++) at(166 + n * 7 + RND[n] * 6, 206 + (n % 3) * 4, RND[n + 9] * 1.4 - 0.7, () => box(-6, -5, 12, 6, '#5d464a', SAND, 0.9, 1)); for (const x of [-60, 54, 346, 470]) { box(x - 15, 112, 30, 94, '#56444a', SAND, 1, 1.4); }
      TEN.forEach(([dx, dy], n) => { const t = ramp(s, 0.2 + n * 0.32, 4 + n * 0.32), F = along([[430 + n * 6, 262], [300, 258], [204 + (n % 3) * 7, 230], [196 + (n % 4) * 7, 196 - (n % 3) * 7]]), [x, y] = F(t * (1 - n * 0.055)); trail(F, t * (1 - n * 0.055), LAMP, 26, 0.8); man(x, y + dy * 0.6, n === 3 ? JUDAH : LAMP, 4.2, now, 6); });
    },
    honest({ s, now }) {
      // 他们把空口袋一只只摊在地上，说自己是同一个父亲的儿子：上面是一顶帐篷，一点大的橙金光，十点光一个个从帐篷里出来
      const a = ramp(s, 0.4, 1.6); J.yard(0.3, 1); kiosk(76, 218, 1.02, now, { shut: 1, a: 0.55 }); egy(146, 232, 4.4, 1, 13, now); memory(268, 98, 150, 92, a, () => { longTent(268, 112, 1.35, 0.95); jacob(268, 122, now, 0.85); for (let n = 0; n < 10; n++) { const t = ramp(s, 1.2 + n * 0.34, 2.2 + n * 0.34), e = n % 2 ? 1 : -1; if (t > 0.02) K.light(268 + e * t * (24 + Math.floor(n / 2) * 15), 118 + t * (6 + (n % 3) * 5), 3.6, n === 3 ? JUDAH : LAMP, t); } });
      ten(200, 238, now, { z: 1.1, r: 4.6, up: 9 }); for (let n = 0; n < 5; n++) { const t = ramp(s, 1 + n * 0.5, 1.8 + n * 0.5), x = 196 + n * 38; sack(x, 264, 0.72, { open: 1, full: 0, lean: -1.35 * t, a: ramp(s, 0.2, 0.8) }); } talk(206, 222, 0, now, LAMP, 1, 46, Math.PI + 0.3, 0.36);
    },
    missing({ s, now }) {
      // 十二个兄弟排开：十点在这里，一点淡绿的在远处父亲的帐篷边，还有一个是空的一圈。空圈正好在帘子前；帘子后面的金光这时亮了一下
      const a = ramp(s, 0.6, 2.2), b = ramp(s, 2.6, 4), c = ramp(s, 4.4, 6.4); J.yard(0.25, 1); g.fillStyle = 'rgba(8,10,24,0.35)'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(96, 150, 130 * c, 0.6 * c, GOLD); kiosk(96, 220, 1.2, now, { shut: 1, a: X(0.5, 1, c) }); ten(220, 250, now, { z: 1.08, r: 4.8 }); memory(306, 116, 96, 56, a, () => { longTent(312, 130, 1, 0.9); jacob(330, 138, now, 0.7); benj(294, 140, now, 0.95); });
      see(b, () => { gone(186, 238, 8, 1); ring(186, 238, 8, GOLD, 0.8 * c, 1.4); ell(186, 254, 11, 3.4); fill('#05070f'); }); talk(216, 232, 0, now, LAMP, b, 16, Math.PI, 0.4); trail((u) => [X(184, 118, u), X(230, 170, u)], c, GOLD, 9, 1.5);
    },
    shut({ s, now }) {
      // 大门合上，两支长矛交叉挡住；十点光在门里。门外的路一直通到右边远处，那里一顶小帐篷、一点淡绿的光
      const k = ramp(s, 0.4, 3.4), b = ramp(s, 3.4, 6); sky(0.9); K.dawn(0.25); hills(150, L, R, 0.8); earth(156, '#3a3138', SAND, 0.7); { const F = along([[150, 252], [240, 246], [300, 214], [338, 180]]); for (const d of [-6, 6]) { g.beginPath(); for (let u = 0; u <= 1; u += 0.05) { const [x, y] = F(u); g.lineTo(x, y + d * (1 - u * 0.7)); } ink(SAND, 0.6, 1.1); } trail(F, b, BENJ, 20, 1.7); } haze(346, 166, 60, 34, 0.9 * b, BENJ); longTent(352, 168, 0.8, 0.8); benj(338, 178, now, 0.85); oak(388, 168, 0.4, now);
      g.fillStyle = `rgba(${GOLD},${0.2 * (1 - k)})`; pylon(104, 250, 1.12, X(1.95, 1, k)); if (k < 0.97) see(1 - k, () => { for (let n = 0; n < 6; n++) K.light(88 + n * 7, 226 + (n % 2) * 8, 3, n === 3 ? JUDAH : LAMP, 1); }); for (const e of [-1, 1]) { egy(104 + e * 40, 264, 5, 1, 14, now); spear(104 + e * X(34, 26, b), 262, 62, 1, -e * X(0, 0.62, b)); }
    },
    jail({ s, now }) {
      // 地底下的牢房，切开来看：十点光挤在草席上。外面的太阳从东到西走了三回，每走完一回留下一个
      const N = 3, d = cl(s / 7.4) * N, i = Math.min(N - 1, Math.floor(d)), u = cl(d - i), dayK = Math.sin(Math.PI * cl(u)) * 0.9; day(0.1 + 0.6 * dayK); hills(116, L, R, 0.6); earth(120, '#3a3038', SAND, 0.8); for (const [x, w, h] of [[-190, 60, 34], [-90, 50, 30], [470, 60, 36], [580, 50, 30]]) J.house(x, 121, w, h, 0.6); { const [x, y] = [X(372, 28, u), 134 - Math.sin(Math.PI * u) * 104]; g.save(); g.beginPath(); g.rect(L, -300, R - L, 418); g.clip(); sun(x, y, 12, now); g.restore(); } for (let n = 0; n < N; n++) { const a = d >= n + 0.98 ? 1 : 0; if (a) { sun(172 + n * 28, 30, 5, 0, 0.8); } }
      quad([[66, 146], [334, 146], [334, 262], [66, 262]], '#0c0e1c', SAND, 1, 1.8); for (let r = 1; r < 7; r++) { seg(66, 146 + r * 16, 334, 146 + r * 16, MUD, 0.3, 0.8); for (let x = 66 + (r % 2) * 17 + 17; x < 334; x += 34) seg(x, 146 + r * 16, x, Math.min(262, 162 + r * 16), MUD, 0.26, 0.8); } quad([[270, 120], [292, 120], [292, 146], [270, 146]], '#1a1c30', SAND, 1, 1.2); { const q = X(-60, 60, 1 - u); g.save(); g.beginPath(); g.rect(67, 147, 266, 114); g.clip(); quad([[270, 146], [292, 146], [296 - q * 1.4, 262], [256 - q * 1.4, 262]], `rgba(${GOLD},${0.3 * dayK})`); g.restore(); }
      for (let n = 0; n < 6; n++) quad([[84 + n * 40, 252], [114 + n * 40, 252], [108 + n * 40, 260], [78 + n * 40, 260]], '#5a4830', STRAW, 0.8, 1); ten(96, 242, now, { z: 1.32, r: 4.8, up: (n) => 6 + Math.sin(now * 0.8 + n) * 1.2, a: 0.9 });
    },
    third({ s, now }) {
      // 牢门开了，光照下来。九点光沿着石阶上去，到地面上各自的粮袋旁；一点留在底下的草席上
      const k = ramp(s, 0.2, 1.8); day(0.7); hills(116, L, R, 0.6); earth(120, '#40353a', SAND, 0.8); kiosk(58, 121, 0.62, now, { shut: 1, a: 0.75 }); quad([[66, 146], [226, 146], [226, 120], [286, 120], [286, 262], [66, 262]], '#0c0e1c', SAND, 1, 1.8); g.save(); g.beginPath(); g.rect(67, 122, 266, 139); g.clip(); quad([[228, 120], [284, 120], [214, 262], [72, 262]], `rgba(${GOLD},${0.34 * k})`); g.restore(); { const P = [[286, 261], [286, 122]]; for (let n = 0; n < 8; n++) P.push([274 - n * 14, 122 + n * 17.4], [274 - n * 14, 139.4 + n * 17.4]); quad(P, '#4a4048', SAND, 1, 1.4); for (let n = 1; n < 8; n++) seg(275 - n * 14, 122 + n * 17.4, 286, 122 + n * 17.4, MUD, 0.45, 0.8); }
      const F = along([[120, 246], [158, 244], [276, 112], [288, 108]]); quad([[84, 252], [116, 252], [110, 260], [78, 260]], '#5a4830', STRAW, 0.9, 1); let m = 0; TEN.forEach((_, n) => { if (n === 1) return; const t = ramp(s, 0.8 + m * 0.42, 3.4 + m * 0.42), [x, y] = F(t), tx = 292 + (m % 5) * 23, ty = 118 + Math.floor(m / 5) * 14, w = cl(t * 8 - 7); sack(tx + 9, ty + 9, 0.44, { a: ramp(s, 0.6, 1.8) }); man(X(x, tx, w), X(y + 11, ty + 10, w), n === 3 ? JUDAH : LAMP, 4.4, now, 11); m++; }); man(98, 252, LAMP, 5.4, now, 7);
    },
    guilt({ s, now }) {
      // 他们低着头挤在一起说话。上面是二十多年前：坑底一点小小的金光往上喊（往坑口升的细光点），坑口十点蓝白的光背过身，走开了
      const a = ramp(s, 0.2, 1.6), k = ramp(s, 3, 7.4); sky(0.7); earth(252, '#2a2632', SAND, 0.5); haze(200, 120, 250, 130, 1.3 * a, '96,120,190'); see(a, () => { earth(96, '#2b2a3c', PALE, 0.5); pit(176, 96, 1.2, 74); for (let n = 0; n < 12; n++) { const q = (now * 0.14 + n / 12) % 1; ell(176 + Math.sin(q * 7 + n) * 5, 160 - q * 74, 1.7, 1.7); fill(`rgba(${GOLD},${Math.min(1, 6 * q, 4 * (1 - q)) * ramp(s, 1.8, 2.4)})`); } glow(176, 168, 60, 0.6 * ramp(s, 1.6, 2.4), GOLD); K.light(176, X(78, 170, ramp(s, 0.7, 2) ** 2), 5.6, GOLD, 1); TEN.forEach(([dx, dy], n) => { const x0 = 176 + (n < 5 ? -1 : 1) * (26 + (n % 5) * 11), x1 = 236 + dx * 1.25 + 14; K.light(X(x0, x1, k), 84 + dy * 0.5 - Math.abs(Math.sin(now * 5 + n)) * (k > 0.02 && k < 0.98 ? 2 : 0), 3.5, n === 3 ? JUDAH : LAMP, 1); }); });
      ten(130, 256, now, { z: 0.94, r: 5.2, up: X(11, 4, ramp(s, 1, 5)) });
    },
    reuben({ s, now }) {
      // 流便说起的那一天：小小的金光在右边，流便挡在前面；九点光绕过他，压上去，金光不见了，只剩坑口
      const k = ramp(s, 2.6, 5.4), z = ramp(s, 5, 6.6); sky(1); haze(200, 160, 280, 150, 0.9, '96,120,190'); hills(150, L, R, 0.7); earth(156, '#2d2c3e', PALE, 0.6); for (const x of [30, 90, 380]) shrub(x, 186, 1.2); ell(318, 236, 34, 10); fill('#05070f'); ink(SAND, 1, 1.8); for (let n = 0; n < 9; n++) { const t = n * 0.7; rock(318 + Math.cos(t) * 40, 240 + Math.sin(t) * 13, 14, 8, '#4a4058'); }
      K.light(X(262, 316, z), X(212, 234, z), 6.4 * (1 - z * 0.7), GOLD, 1 - z); see(z, () => gone(318, 212, 6, 1)); const rx = X(X(150, 214, ramp(s, 0.4, 2)), 178, k); TEN.forEach(([dx, dy], n) => { if (!n) return; const e = n % 2 ? -1 : 1, x = X(20 + dx * 0.72, 212 + RND[n + 25] * 66, k), y = 226 + dy * 1.3 + Math.sin(Math.PI * k) * e * 26 + k * (RND[n + 5] - 0.5) * 34; man(x, y, n === 3 ? JUDAH : LAMP, 4.6, now); }); man(rx, 230, LAMP, 6.8, now, 16); talk(rx - 6, 214, 0, now, LAMP, 1 - k * 0.7, 40, Math.PI, 0.34); 
    },
    hears({ s, now }) {
      // 平时的话要绕过翻译那一点青光；他们自己说的悄悄话是一阵阵圆弧，直接穿过帘子，落到约瑟那里，他的光抖起来
      const k = ramp(s, 1, 6); J.yard(0.25); g.fillStyle = 'rgba(8,10,24,0.3)'; g.fillRect(L - 300, -400, R - L + 600, 1100); kiosk(98, 222, 1.34, now, { shut: 1, a: 0.55 + 0.35 * k * (0.6 + 0.4 * Math.sin(now * 5)) }); egy(214, 250, 6, 1, 15, now); trail(along([[256, 226], [226, 210]]), 1, EGY, 5, 1.3); trail(along([[202, 214], [172, 190]]), 1, EGY, 5, 1.3); ten(248, 254, now, { z: 0.9, r: 4.8, up: 9 });
      const F = along([[290, 236], [250, 186], [180, 142], [104, 148]]), t = k; for (let n = 0; n < 14; n++) { const u = n / 13; if (u > t) break; const [x, y] = F(u), [x2, y2] = F(Math.min(1, u + 0.03)), d = Math.atan2(y2 - y, x2 - x) || Math.PI; at(x, y, d, () => { g.beginPath(); g.arc(-10, 0, 13 + Math.sin(now * 3 - n) * 1.2, -0.62, 0.62); ink(LAMP, 0.35 + 0.6 * Math.abs(Math.sin(now * 2 - n * 0.6)), 1.7); }); }
    },
    weep({ s, now }) {
      // 他一个人进了里屋。没有帘子，光完全亮着；泪一滴滴落到地上，积成一小片
      const k = ramp(s, 0, 2.6), t = ramp(s, 2.4, 7); J.manor(now, { floor: 208, warm: 0.8 }); J.leaf(341, 209, 1, 1, 0.5); J.curtain(320, 362, 108, 210, 1, now, 0.9); see(0.6, () => { for (let n = 0; n < 4; n++) K.light(326 + n * 9, 186 + (n % 2) * 6, 2.6, LAMP, 0.6); }); lamp(60, 170, 1, now); box(40, 170, 44, 6, '#5a4030', WOOD, 1, 1.1); seg(48, 176, 48, 212, WOOD, 1, 3); seg(76, 176, 76, 212, WOOD, 1, 3); const x = X(330, 176, k), y = X(200, 176, k); trail((u) => [X(336, 190, u), X(222, 226, u)], k, GOLD, 13, 1.7);
      glow(x, y, 170, 0.5 + 0.2 * t, GOLD); lord(x, y - 8, now, 1.9, 1); ell(x + 2, 238, 25 * t, 5 * t); fill(`rgba(120,170,230,${0.55 * t})`); if (t > 0.02) { ink('220,236,255', 0.9 * t, 1.2); for (let n = 0; n < 6; n++) { const q = (now * 0.55 + n / 6) % 1, dx = (n % 2 ? 1 : -1) * (5 + (n % 3) * 2), yy = y + 4 + q * q * 56; shape([[x + dx, yy - 7], [x + dx - 4.4, yy, x + dx, yy + 2.6], [x + dx + 4.4, yy, x + dx, yy - 7]]); g.closePath(); fill(`rgba(190,220,255,${t * (1 - q * 0.3)})`); } }
    },
    simeon({ s, now }) { zoom(208, 214, 1.32, () => {
      // 帘子又合上。两个青色的埃及人把西缅从人群里带出来，绳子一道道绕在他外面，绳头牵在一个埃及人那里；其余九点光看着
      const k = ramp(s, 0.4, 3), r = ramp(s, 3, 6.4); J.yard(0.35); kiosk(66, 216, 1, now, { shut: 1, a: 0.55 }); const x = X(262, 170, k), y = 248; egy(x - X(18, 38, k), 262, 5, 1, 13, now); egy(x + X(18, 12, k), X(256, 226, k), 4.4, 1, 13, now); roped(x, y, 6, now, r, x - X(18, 38, k) + 5, 249);
      ten(X(238, 252, k), 250, now, { skip: [1], z: 0.98, r: 4.8, up: 11, shake: 0.4 * r }); J.gone(X(238, 252, k) + 19, 230, 5, k * 0.9); });
    },
    fill({ s, now }) {
      // 近看粮袋：青色的埃及人把一篮篮谷子倒进去，再在每个袋口上放回一小包银子；旁边是路上吃的饼和水罐
      J.yard(0.2); g.fillStyle = 'rgba(8,10,24,0.45)'; g.fillRect(L - 300, -400, R - L + 600, 1100); earth(206, '#33293a', SAND, 0.6); for (const x of [-180, -90, 470, 560, 650]) sack(x, 256, 1.7, {}); for (let n = 0; n < 4; n++) { const x = 70 + n * 78, a = ramp(s, 0.2 + n * 1.2, 1.3 + n * 1.2), b = ramp(s, 1.4 + n * 1.2, 2.3 + n * 1.2); sack(x, 250, X(1.66, 1.9, a), { open: 1, full: a > 0.5 ? 1 : 0 }); if (a > 0.01 && a < 0.99) { for (let m = 0; m < 16; m++) { const q = (now * 1.6 + m / 16) % 1; ell(x + (RND[m] - 0.5) * 9 + (1 - q) * 9, X(128, 180, q), 1.5, 2.2); fill(`rgb(${GOLD})`); } at(x + 14, 128, -1.9, () => basket(0, 8, 1.35, '#c99a4a')); } egy(x + 26, X(252, 130, 0.001) - 108, 5, a > 0.01 && b < 0.98 ? 1 : 0.001, 13, now); if (b > 0) purse(x, X(132, 181, b), 1.25, now, 1, cl(b * 3)); }
      see(ramp(s, 5.6, 6.8), () => { loaves(326, 272, 1.1); pot(368, 274, 27); });
    },
    depart({ s, now }) {
      // 驮着粮袋的驴往右走，九点光跟着；左边城里一间牢房的小窗，一点蓝白的光留在里面
      const c = ramp(s, 0, 7.3), m = c < 0.99 ? now * 5 : 0; day(0.7); sun(330, 60, 13, now); hills(150, L, R, 0.6); J.pyramid(-110, 156, 0.5); palm(148, 164, 46, 1); palm(164, 166, 34, 1); earth(158, '#4a3b36', SAND, 0.7); pylon(-6, 190, 0.6, 1); box(66, 134, 60, 58, '#3a3140', SAND, 1, 1.5); for (let r = 1; r < 7; r++) seg(67, 134 + r * 8, 125, 134 + r * 8, MUD, 0.35, 0.7); box(72, 144, 48, 24, '#0a0d1a', SAND, 1, 1.4); K.light(90, 159, 4.8, LAMP, 1); for (const x of [84, 104]) seg(x, 144, x + 1, 168, WOOD, 1, 4); seg(72, 155, 120, 157, WOOD, 1, 3.4);
      const x = X(60, 206, c); trail((u) => [X(40, x, u), 250], 1, LAMP, 20, 1.2); for (const [d, y] of [[8, 216], [66, 220], [124, 214], [38, 268], [98, 270]]) donkey(x + d, y, 0.66, m + d, 1, 1); ten(x, 244, now, { skip: [1], z: 1, r: 4.6, walk: m ? 1 : 0 });
    },
    lodge({ s, now }) {
      // 夜里歇脚。一个人打开袋子要喂驴，袋口上就是银子，一打开光就照出来
      const o = ramp(s, 1.4, 3), b = ramp(s, 3, 5.6); sky(1); K.moon(60, 42, 0.9); far(150, 0.7); earth(156, '#2a2634', SAND, 0.55); for (const x of [-190, -110, 470, 590]) shrub(x, 190, 1.5); for (let n = 0; n < 7; n++) man(20 + n * 17, 196 + (n % 3) * 6, n === 2 ? JUDAH : LAMP, 3.2, now, 6, 0.8); for (const e of [-6, 0, 6]) tongue(74 + e, 226, 20, 7, now * 4 + e, 1); glow(74, 214, 80, 0.5); donkey(322, 240, 1.55, 0, 0, -1); gleam(196, 158, 40 * b, now, b); sack(196, 262, 2.6, { open: Math.max(0.02, o), full: 1 }); if (o > 0.4) purse(196, X(172, 164, b), 1.7, now, 1, ramp(o, 0.4, 0.9)); man(X(132, 146, o), 256, LAMP, 7, now, X(26, 34, o));
    },
    tremble({ s, now }) {
      // 九点光围过来看，一个个发抖、矮下去；中间的银子冷冷地亮着，上面是很大很静的夜空
      const k = ramp(s, 0.2, 2.6), d = ramp(s, 2.6, 5.6); sky(1); far(168, 0.7); earth(174, '#22202e', SAND, 0.5); sack(200, 250, 1.5, { open: 1 }); purse(200, 196, 1.3, now, 1); gleam(200, 184, 26, now, 0.7 + 0.3 * d); let m = 0; TEN.forEach((_, n) => { if (n === 1) return; const t = Math.PI * (0.06 + m * 0.235), q = X(190, 78, k) + 34 * d + (m % 2) * 12, x = 200 + Math.cos(t + 0.2) * q, y = 226 + Math.sin(t + 0.2) * q * 0.36; man(x + Math.sin(now * 25 + n) * 1.5 * d, y, n === 3 ? JUDAH : LAMP, 4.8, now, X(14, 4, d)); m++; }); for (const [x, e] of [[50, 1], [350, -1]]) donkey(x, 200, 0.62, 0, 1, e);
    },
    report({ s, now }) {
      // 到家了。九点光在父亲面前说，缺的那个位置空着；说的事一件件浮上来：帘子后的人、矛、捆着的西缅、指着便雅悯
      const a = ramp(s, 0.8, 2), b = ramp(s, 2.4, 3.8), c = ramp(s, 4.4, 6.4); canaan(0.25); longTent(330, 214, 1.4, 0.8); oak(24, 214, 0.8, now); memory(150, 92, 170, 90, a, () => { kiosk(82, 138, 0.72, now, { shut: 1, a: 0.6 }); for (const e of [0, 1, 2]) spear(134 + e * 13, 134, 38, b); see(b, () => { K.light(217, 104, 3.4, EGY, 1); K.light(180, 130, 4, EGY, 1); roped(206, 138, 5, now, 1, 184, 130); }); });
      ten(110, 246, now, { skip: [1], z: 1, r: 4.6 }); J.gone(129, 226, 5, 0.9); talk(258, 230, 0, now, LAMP, 1, 26, 0, 0.5); jacob(300, 248, now, 1.1); benj(336, 246, now, 1.1); trail(along([[230, 112], [290, 150], [332, 216]]), c, GOLD, 14, 1.6);
    },
    pour({ s, now }) {
      // 他们倒口袋：谷子流出来，跟着掉出一包一包的银子。雅各和便雅悯往后退
      const k = ramp(s, 0.4, 5.6); canaan(0.2, 0.5); longTent(330, 206, 1.4, 0.8); g.fillStyle = '#5a4830'; quad([[30, 226], [282, 226], [300, 270], [10, 270]], '#4a3b2c', STRAW, 0.8, 1.2); for (let n = 0; n < 5; n++) { const x = 54 + n * 50, a = ramp(s, 0.3 + n * 0.8, 1.5 + n * 0.8), b = ramp(s, 1.2 + n * 0.8, 2.2 + n * 0.8); if (a > 0.02) heap(x + 14, 262, 40 * a, 16 * a); at(x - 14, 250, 1.75 * a, () => sack(0, 6, 1.05, { open: a > 0.2 ? 1 : 0, full: 1 - 0.8 * a })); if (b > 0) purse(x + 16, X(238, 257, b), 1.05, now, 1, cl(b * 3)); }
      let m = 0; TEN.forEach((_, n) => { if (n === 1) return; man(42 + m * 27, 216 - (m % 2) * 9, n === 3 ? JUDAH : LAMP, 4.6, now, X(13, 9, k)); m++; }); jacob(X(304, 334, ramp(s, 2.4, 5)), 250, now, 1.1); benj(X(330, 362, ramp(s, 2.4, 5)), 246, now, 1.05);
    },
    bereft({ s, now }) {
      // 雅各面前三个位置：约瑟的只剩一圈，西缅的也暗成一圈，第三个是还亮着的便雅悯。周围黑下来，他挪到便雅悯身边
      const a = ramp(s, 0.4, 2), b = ramp(s, 1.8, 3.6), c = ramp(s, 3.8, 6.6); sky(0.8 - 0.3 * c); hills(160, L, R, 0.5); earth(166, '#262330', SAND, 0.4); longTent(200, 206, 1.9, 0.55); g.fillStyle = `rgba(4,6,16,${0.45 * c})`; g.fillRect(L - 300, -400, R - L + 600, 1100); for (const [x, u, col, n] of [[88, a, GOLD, 0], [164, b, LAMP, 1]]) { shape([[x - 26, 248], [x, 240, x + 26, 247], [x + 24, 255, x, 254], [x - 22, 258, x - 26, 248]]); g.closePath(); fill('#4a3b34'); ink(SAND, 0.8, 1.1); man(x, 246, col, 5.4, now, 14, 1 - u); see(u, () => gone(x, 232, 6.5, 1)); } haze(268, 232, 60 * c + 24, 42 * c + 16, 0.9, BENJ); benj(268, 248, now, 1.3, 14); jacob(X(200, 296, c), X(222, 250, c), now, 1.2);
      ten(-20, 208, now, { skip: [1], z: 0.6, r: 3.2, up: 6, a: 0.7 - 0.4 * c });
    },
    pledge({ s, now }) {
      // 流便把自己两个小孩子的光领到父亲面前，又朝便雅悯伸过去；雅各把便雅悯护在后面，退开
      const k = ramp(s, 0.2, 2.8), b = ramp(s, 3.4, 6.2); canaan(0.15, 0.6); longTent(42, 214, 1.15, 0.9); longTent(338, 212, 1.5, 0.9); for (const e of [0, 1]) trail((u) => [X(36, X(30, 194 + e * 22, k), u), X(222, 254 + e * 10, u)], 1, LAMP, 14, 1.1); const x = X(76, 146, k); man(x, 246, LAMP, 8, now, 18); for (const e of [0, 1]) man(X(30 - e * 22, 194 + e * 22, k), 250 + e * 10, LAMP, 4.6, now, 8 + Math.abs(Math.sin(now * 4 + e)) * 1.5); talk(x + 8, 228, 0, now, LAMP, 1 - b * 0.4, 70, 0, 0.3); jacob(X(252, 288, b), 248, now, 1.15); benj(X(282, 330, b), 246, now, 1.15);
    },
    refuse({ s, now }) {
      // 天黑了。通往左边埃及的路一点点暗掉；雅各站在帐篷口，把便雅悯挡在里面，粗毛布的门帘放下来
      const k = ramp(s, 0.4, 5), f = ramp(s, 2.8, 6.4); sky(1); far(152, 0.6); earth(158, '#24212e', SAND, 0.45); const F = along([[196, 252], [120, 236], [60, 200], [6, 166]]); for (let i = 0; i < 24; i++) { const u = i / 23, a = 1 - ramp(k, 1 - u - 0.12, 1 - u + 0.05); const [x, y] = F(u); ell(x, y, 2, 1.6); fill(`rgba(${GOLD},${0.12 + 0.85 * a})`); } { const q = g.createLinearGradient(0, 0, 210, 0); q.addColorStop(0, `rgba(3,4,12,${0.75 * k})`); q.addColorStop(1, 'rgba(3,4,12,0)'); g.fillStyle = q; g.fillRect(L, -400, 210 - L, 1100); }
      longTent(282, 244, 2.4, 1 - 0.35 * f); benj(300, 240, now, 1.3, 13); quad([[204, 196], [X(214, 352, f), 196], [X(212, 356, f), 244], [198, 244]], 'rgba(58,42,52,0.72)', SAND, 0.9, 1.2); for (let n = 1; n < 9; n++) seg(X(204, X(214, 352, f), n / 9), 197, X(200, X(212, 356, f), n / 9), 243, MUD, 0.6, 0.9); jacob(X(292, 236, ramp(s, 0, 2.4)), 262, now, 1.35);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
