// 《但以理书》第 5 章故事版的画面：殿里的金器皿、墙上写字的手、数过称过分开的国。
// 光的说法：但以理 = 金；伯沙撒王和他父亲尼布甲尼撒王 = 紫，上面一顶小冠（全书的王都是紫）；王后 = 粉；智者 = 青；别的人 = 蓝白。
// 玛代 = 紫（同第 6 章的大利乌），波斯 = 青蓝（同第 6 章的古列）。墙上的字只画成一笔一笔的光，不是真的字。上帝只画光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, LEAF, NEB, RND, SAGE, SAND, court } from './daniel-4.js';

const BEL = '190,150,232', QUEEN = '244,176,204', MEDE = '190,150,232', PERS = '136,200,206', BAD = '232,112,88', WINE = '150,36,62';

export const BEATS = [
  { at: '摆了一场大宴席', set: 'feast', dur: 5.5, p: {} },
  { at: '把一批金器皿和银器皿拿来', set: 'fetch', dur: 7, p: {} },
  { at: '都用它们喝酒', set: 'pour', dur: 6, p: {} },
  { at: '金、银、铜、铁、木、石做的神', set: 'idols', dur: 6.5, p: {} },
  { at: '人手的指头出现了', set: 'wall', dur: 8, p: {} },
  { at: '两个膝盖互相碰撞', set: 'shake', dur: 6, p: {} },
  { at: '王大声喊，叫人把智者带进来', set: 'offer', dur: 7, p: {} },
  { at: '却没有一个读得出', set: 'baffled', dur: 7, p: {} },
  { at: '走进了宴会的屋子', set: 'queen', dur: 6, p: {} },
  { at: '解谜语、解开难题', set: 'knots', dur: 7.5, p: {} },
  { at: '但以理被带到王面前', set: 'before', dur: 6, p: { come: 1 } },
  { at: '你的礼物你自己留着', set: 'before', dur: 6.5, p: { come: 1, back: 1 } },
  { at: '他先讲王的父亲', set: 'father', dur: 7, p: {} },
  { at: '住在野驴中间', set: 'donkeys', dur: 7, p: {} },
  { at: '你的心却没有谦卑下来', set: 'proud', dur: 7, p: {} },
  { at: '手里握着你的气息', set: 'breath', dur: 7.5, p: {} },
  { at: '墙上写的是', set: 'read', dur: 6.5, p: {} },
  { at: '数算了你的国', set: 'count', dur: 7.5, p: {} },
  { at: '放在天平上称了', set: 'scale', dur: 7, p: {} },
  { at: '你的国被分开', set: 'split', dur: 7.5, p: {} },
  { at: '给但以理穿上紫袍', set: 'robe', dur: 6.5, p: {} },
  { at: '就在那一夜，伯沙撒王被杀了', set: 'night', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}])); START.before = { come: 0, back: 0 };

// 墙上的四组笔画：一个个弯钩，从右往左排（当时这一带的字是从右往左写的），不是真的字。每一笔 [x0, y0, 弯点 x, y, x1, y1]，单位是一个字宽
const HOOK = [[[0.02, 0.1, 0.5, -0.04, 0.96, 0.14], [0.9, 0.16, 1.02, 0.6, 0.72, 0.96]], [[0.1, 0.06, 0.5, 0.2, 0.9, 0.04], [0.5, 0.14, 0.34, 0.5, 0.56, 0.62]], [[0.96, 0.02, 0.5, 0.3, 0.12, 0.98], [0.1, 0.12, 0.3, 0.34, 0.5, 0.44]], [[0.9, 0.08, 1, 0.9, 0.5, 0.9], [0.5, 0.9, 0.06, 0.88, 0.04, 0.5]], [[0.3, 0.02, 0.7, 0.1, 0.6, 0.4], [0.6, 0.4, 0.5, 0.86, 0.02, 1.1]]];
const MARKS = [[0, 2, 1], [3, 4, 0], [2, 3, 1], [4, 1, 2]].map((G) => G.flatMap((h, m) => HOOK[h].map((q) => q.map((v, n) => (n % 2 ? v : 0.7 - m * 0.345 + v * 0.27)))));
const mark = ([x0, y0, cx, cy, x1, y1], t) => { const P = []; for (let q = 0; q <= 1.001; q += 0.125) { const v = q * t, u = 1 - v; P.push([u * u * x0 + 2 * u * v * cx + v * v * x1, u * u * y0 + 2 * u * v * cy + v * v * y1]); } return P; };

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K, C = court(K);
  const { column, crown, day, dew, far, folk, gold, grass, ground, haze, king, lamp, palace, prints, rays, rings, shaft, shape, sheep, throne, wave } = C;
  const RED = ['#3a2c52', '#4b3768'], bel = (x, y, a = 1, r = 6.5, c = BEL) => king(x, y, c, a, r), sage = (x, y, a = 1) => folk(x, y, a, 3.4, SAGE);
  const metal = { gold: ['#8a6430', '255,226,158'], silver: ['#5d6a8c', '226,236,255'] };
  /** 碗：口在 (x, y)，宽 2w；边上一圈花瓣纹。wine 里面的酒满到几成 */
  const bowl = (x, y, w, m = 'gold', wine = 0) => { const [c, l] = metal[m]; shape([[x - w, y], [x - w * 0.86, y + w * 0.86, x, y + w * 0.9], [x + w * 0.86, y + w * 0.86, x + w, y]]); g.closePath(); fill(c); ink(l, 1, Math.max(1, w * 0.045)); for (let n = -3; n <= 3; n++) shape([[x + n * w * 0.25, y + w * 0.16], [x + n * w * 0.24, y + w * 0.5, x + n * w * 0.09, y + w * 0.84]]), ink(l, 0.65, Math.max(0.7, w * 0.022)); ell(x, y, w, w * 0.24); fill('#2a1c22'); if (wine > 0.02) { g.save(); ell(x, y, w * 0.95, w * 0.22); g.clip(); ell(x, y + w * 0.2 * (1 - wine), w * 0.95, w * 0.22); fill(`rgb(${WINE})`); g.restore(); } ell(x, y, w, w * 0.24); ink(l, 1, Math.max(1, w * 0.05)); };
  /** 带把手的长颈壶，底在 (x, y)，高 h */
  const ewer = (x, y, h, m = 'gold') => at(x, y, 0, () => { const [c, l] = metal[m]; g.scale(h / 60, h / 60); shape([[8, -46], [26, -50, 22, -28], [20, -20, 13, -18]]); ink(l, 1, 3); shape([[-10, 0], [-26, -14, -14, -32], [-6, -40, -7, -50], [-14, -60], [8, -56], [6, -44], [6, -38, 14, -30], [26, -14, 10, 0]]); g.closePath(); fill(c); ink(l, 1, 1.8); for (const q of [-30, -16]) shape([[-17, q], [0, q + 6, 17, q]]), ink(l, 0.7, 1.1); for (let n = -1; n <= 1; n++) { ell(n * 9, -20, 2.4, 3.4); ink(l, 0.9, 1); } });
  /** 直身的杯子 */
  const cup = (x, y, h, m = 'gold') => { const [c, l] = metal[m]; path([[x - h * 0.36, y - h], [x + h * 0.36, y - h], [x + h * 0.26, y], [x - h * 0.26, y]]); g.closePath(); fill(c); ink(l, 1, 1.1); ell(x, y - h, h * 0.36, h * 0.11); fill(`rgb(${WINE})`); ink(l, 1, 1); seg(x - h * 0.31, y - h * 0.55, x + h * 0.31, y - h * 0.55, l, 0.7, 0.8); };
  const TEMPLE = [(x, y, k) => bowl(x, y - 16 * k, 17 * k), (x, y, k) => ewer(x, y, 36 * k), (x, y, k) => cup(x, y, 24 * k), (x, y, k) => bowl(x, y - 13 * k, 14 * k, 'silver'), (x, y, k) => ewer(x, y, 31 * k, 'silver')];
  /** 长桌：桌面在 y，从 x0 到 x1 */
  const table = (x0, x1, y, h = 24) => { g.fillStyle = '#4b3226'; g.fillRect(x0, y, x1 - x0, 9); g.beginPath(); g.rect(x0, y, x1 - x0, 9); ink(GOLD, 1, 1.4); for (let x = x0 + 14; x < x1; x += 62) seg(x, y + 9, x, y + 9 + h, GOLD, 0.9, 3); };
  const food = (x, y, n) => { ell(x, y - 3, 15, 4); fill('#28325c'); ink(GOLD, 1, 1.1); for (let m = 0; m < 5; m++) { ell(x - 8 + m * 4, y - 7 - (m % 2) * 4, 3.6, 3.4); fill(n % 2 ? '#8a4470' : '#d8a765'); ink('255,232,190', 1, 0.7); } };
  /** 王宫的灰泥墙：一大块浅色的墙面，边上一道花边 */
  const plaster = (lit = 0) => { g.fillStyle = '#10172f'; g.fillRect(L, -400, R - L, 1100); palace(0, []); g.fillStyle = '#4a4c68'; g.fillRect(L, 38, R - L, 160); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n]; ell(L + a * (R - L), 44 + b * 146, 14 + c * 30, 3 + c * 6); fill(`rgba(226,220,236,${0.035 + c * 0.03})`); } if (lit) haze(200, 112, 300, 130, lit, HOLY); seg(L, 38, R, 38, GOLD, 0.8, 1.2); seg(L, 198, R, 198, GOLD, 0.9, 1.6); };
  /** 墙上的字：四组。part(k) 第 k 组写了几成；glow(k) 有多亮 */
  const X0 = 74, GW = 60, GAP = 9, WY = 82;
  const words = (part, glow = () => 0.6, dy = 0, z = 1) => { for (let k = 0; k < 4; k++) { const q = part(k) * 6, b = glow(k), ox = X0 + (3 - k) * (GW + GAP); if (q <= 0) continue; haze(ox + GW / 2, WY + 30 + dy, 52, 52, b, HOLY); MARKS[k].forEach((m, n) => { const t = cl(q - n); if (t <= 0) return; const P = mark(m, t).map(([u, v]) => [ox + u * GW, WY + dy + v * 58]); path(P); ink('60,34,30', 0.8, 7 * z); path(P); ink(HOLY, 0.35 + 0.65 * b, 3.6 * z); }); } };
  const all = () => 1;
  /** 写字的手：只有手指和一截手掌，往后就淡成光。指尖在 (x, y) */
  /** 写字的指头：不画手，画五点光并着，最前一点走在笔画上 */
  const hand = (x, y, k, a, now) => { if (a <= 0.01) return; haze(x + 14, y + 14, 60 * k, 56 * k, a, HOLY); [[0, 0, 5], [13, 4, 4.4], [23, 12, 4.4], [30, 23, 4], [6, 20, 4.4]].forEach(([u, v, r], n) => { const X = x + u * k + Math.sin(now * 5 + n) * 0.8, Y = y + v * k; for (let m = 1; m < 5; m++) { ell(X + m * 5, Y + m * 6, r * (1 - m * 0.18), r * (1 - m * 0.18)); fill(`rgba(${HOLY},${a * (0.34 - m * 0.07)})`); } light(X, Y, r, HOLY, a); }); };
  /** 灯台 */
  const stand = (x, now, a = 1) => { lamp(x, 230, 88, now, a, 1.35); for (const e of [-1, 1]) { shape([[x, 178], [x + e * 22, 176, x + e * 22, 154]]); ink(GOLD, 1, 2); ell(x + e * 22, 152, 6, 3); fill('#5a4526'); ink(GOLD, 1, 1); const f = 12 + Math.sin(now * 8 + e) * 1.5; shape([[x + e * 22 - 4, 151], [x + e * 22, 151 - f * 1.7, x + e * 22 + 4, 151]]); g.closePath(); fill(`rgba(255,214,140,${0.95 * a})`); } };
  const crowd = (n0, y0, y1, a = 1, c = LAMP, x0 = -140, x1 = 540) => { for (let n = 0; n < n0; n++) { const [p, q] = RND[(n * 3 + 11) % 320]; folk(lerp(x0, x1, p), lerp(y0, y1, q), a, 2.8, c); } };
  /** 紫袍：一整块布搭在架子上，垂着褶子和穗子 */
  const cloak = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; seg(-30, -40, 30, -40, GOLD, 1, 3); seg(0, -40, 0, 40, GOLD, 0.9, 2.4); seg(-12, 40, 12, 40, GOLD, 1, 2.6); shape([[-26, -42], [-30, 0, -24, 30], [-10, 34, 0, 29], [12, 35, 24, 30], [30, 0, 26, -42]]); g.closePath(); fill('#6a2c8c'); ink('224,180,255', 1, 1.5); for (let n = -2; n <= 2; n++) shape([[n * 9, -38], [n * 11, 0, n * 9.4, 28]]), ink('224,180,255', 0.55, 1); shape([[-26, 24], [-10, 28, 0, 23], [12, 29, 26, 24]]); ink(GOLD, 1, 2); for (let n = -5; n <= 5; n++) seg(n * 4.6, 31, n * 4.6, 37, GOLD, 0.9, 1); g.globalAlpha = 1; });
  const chain = (x, y, r, a = 1, c = GOLD) => { for (let n = 0; n < 17; n++) { const t = -0.35 + (n / 16) * (Math.PI + 0.7); ell(x + Math.cos(t) * r, y + Math.sin(t) * r * 1.15, r * 0.13, r * 0.08, t + (n % 2 ? 0 : 1.57)); ink(c, a, Math.max(1.2, r * 0.05)); } ell(x, y + r * 1.32, r * 0.2, r * 0.2); g.globalAlpha = a; fill('#8a6430'); g.globalAlpha = 1; ink('255,226,158', a, 1.4); };
  /** 三个位子，从高到低；第三个亮着 */
  const seats = (x, y, k, lit = 1) => { [[0, 26], [-33, 14], [33, 4]].forEach(([dx, h], n) => { const X = x + dx * k; g.beginPath(); g.rect(X - 16 * k, y - h * k, 32 * k, h * k); fill('#2d3762'); ink(GOLD, 1, 1.2); throne(X, y - (h + 21) * k, 0.34 * k, n === 2 && lit ? ['#6a2c8c', '#8a44b0'] : ['#28325c', '#33406e']); if (n === 2) haze(X, y - (h + 24) * k, 40 * k, 40 * k, lit * 1.3); }); };
  /** 六尊神像：没有脸的立像，用料不一样 */
  const IDOL = [['#b98a36', '255,226,158'], ['#8593b8', '236,242,255'], ['#96592e', '250,186,122'], ['#3d4356', '176,188,214'], ['#5c4028', '206,160,108'], ['#6b6a78', '214,212,224']];
  const idols = (y, k, gap, a = 1, now = 0) => IDOL.forEach(([c, l], n) => at(200 + (n - 2.5) * gap, y, 0, () => { g.scale(k, k); g.globalAlpha = a; g.beginPath(); g.rect(-20, -10, 40, 10); fill('#2d3762'); ink(GOLD, 1, 1.2); path([[-15, -10], [-13, -80], [-9, -80], [-9, -88], [-4, -88], [-4, -95], [4, -95], [4, -88], [9, -88], [9, -80], [13, -80], [15, -10]]); g.closePath(); fill(c); ink(l, 1, 1.6); seg(-13, -76, 13, -76, l, 0.8, 1.2); /* 立着的石碑样子的神像，碑面刻一个记号：日、月、星、矛头、枝、圈 */ if (n === 0) { ell(0, -62, 4.4, 4.4); ink(l, 1, 1.6); for (let m = 0; m < 8; m++) { const t = m * Math.PI / 4; seg(Math.cos(t) * 6, -62 + Math.sin(t) * 6, Math.cos(t) * 9, -62 + Math.sin(t) * 9, l, 1, 1.4); } } else if (n === 1) { g.beginPath(); g.arc(0, -65, 8, 0.15, Math.PI - 0.15); ink(l, 1, 2.6); } else if (n === 2) for (let m = 0; m < 4; m++) { const t = m * Math.PI / 4; seg(-Math.cos(t) * 8.5, -62 - Math.sin(t) * 8.5, Math.cos(t) * 8.5, -62 + Math.sin(t) * 8.5, l, 1, 1.5); } else if (n === 3) { path([[0, -72], [7, -58], [-7, -58]]); g.closePath(); ink(l, 1, 1.6); seg(0, -58, 0, -50, l, 1, 1.8); } else if (n === 4) { seg(0, -50, 0, -72, l, 1, 1.6); for (const e of [-1, 1]) for (const v of [-54, -61]) seg(0, v, e * 7, v - 7, l, 1, 1.4); } else { ell(0, -62, 7, 8.4); ink(l, 1, 1.8); } if (n === 4) for (let m = -2; m <= 2; m++) shape([[m * 5, -13], [m * 4 + 2, -28, m * 5, -44]]), ink(l, 0.5, 0.8); else if (n === 5) for (let m = 0; m < 9; m++) { const [p, q] = RND[m + 40]; ell(-10 + p * 20, -48 + q * 34, 1.2, 1); fill(`rgba(${l},0.7)`); } else for (let m = 0; m < 4; m++) seg(-13, -16 - m * 6, 13, -16 - m * 6, l, 0.5, 0.9); g.globalAlpha = 1; }));
  /** 野驴，头朝右，蹄在 y=0。eat 低头吃草 */
  const donkey = (x, y, k, t, eat = 0) => at(x, y, 0, () => { g.scale(k, k); const C = '#7d7484', E = '240,232,236'; for (const [lx, ph] of [[-22, 0], [-15, 2.2], [14, 1.1], [21, 3.3]]) { const w = Math.sin(t + ph) * 4; path([[lx, -26], [lx - 1 + w * 0.4, -13], [lx + w, 0]]); ink(E, 1, 4.8); path([[lx, -26], [lx - 1 + w * 0.4, -13], [lx + w, -1]]); ink('112,104,122', 1, 2.4); } shape([[-28, -42], [-37, -34, -35, -20]]); ink(E, 1, 1.8); ell(-35, -17, 2.4, 5); fill('#3a3340'); ink(E, 0.9, 0.9);
    at(20, -42, eat * 1.5, () => { for (const d of [0, 6]) { shape([[9 + d, -26], [1 + d, -44, 8 + d, -52], [16 + d, -42, 15 + d, -26]]); g.closePath(); fill(C); ink(E, 1, 1.3); } shape([[-8, 6], [-2, -14, 6, -26], [14, -32, 22, -26], [30, -18, 37, -10], [38, -3, 30, -3], [22, -6, 17, -10], [12, 0, 6, 12]]); g.closePath(); fill(C); ink(E, 1, 1.5); shape([[-7, 0], [-3, -16, 6, -26]]); ink('58,50,64', 1, 4); ell(20, -20, 1.5, 1.5); fill('#1a1420'); ell(34, -7, 1, 0.8); fill('#1a1420'); });
    shape([[-30, -28], [-34, -44, -20, -46], [0, -46, 20, -48], [32, -42, 26, -28], [8, -18, -12, -22], [-24, -18, -30, -28]]); g.closePath(); fill(C); ink(E, 1, 1.5); shape([[-26, -44], [0, -43, 22, -46]]); ink('58,50,64', 1, 2.6); shape([[12, -46], [14, -36, 10, -28]]); ink('58,50,64', 1, 2.2); });

  const before = ({ s, now, p, B }) => {
    plaster(0.35); words(all, () => 0.65, -28); throne(326, 186, 0.92, RED); bel(326, 176, 1, 7.6, '212,186,238'); crowd(16, 268, 282, 0.7); lamp(24, 230, 74, now, 1, 1.1);
    const x = lerp(-60, 86, p.come), t = B.p.back ? ramp(s, 0.2, 2) : 0; prints((q) => [lerp(-60, 86, q), 248], p.come, GOLD, 1.1, 0.07); haze(x, 230, 70, 60, 0.9); gold(x, 230, 1, 11); rings(x, 230, p.come, GOLD, 3, 20, now);
    if (B.p.back) { const b = ramp(s, 3, 5.6), X = lerp(lerp(300, 168, t), 214, b); g.globalAlpha = t; cloak(X, 216, 1.05); chain(X + 58, 206, 19); g.globalAlpha = 1; wave(x, 228, 0, now, GOLD, ramp(s, 2.2, 3.2), 5, 90, 0.6); } else wave(312, 178, Math.PI * 0.93, now, BEL, p.come, 5, 190, 0.3);
  };

  return {
    feast({ s, now }) {
      palace(0, [-340, -240, -140, -40, 26, 374, 440, 540, 640, 740]); const k = ramp(s, 0.2, 3.4); haze(200, 120, 220, 130, 0.6, BEL); throne(200, 138, 0.86, RED); bel(200, 128, 1, 7.4); for (const x of [110, 290]) lamp(x, 200, 58, now);
      for (const [y, m] of [[204, 0], [236, 1]]) { for (let x = -400 + m * 24; x < 800; x += 27) folk(x, y - 11, k, 3); table(L, R, y, 16); for (let x = -396 + m * 30, n = 0; x < 800; x += 60, n++) { food(x, y, n); cup(x + 30, y, 13, 'silver'); } } for (let x = -400; x < 800; x += 24) folk(x + 6, 272, k, 3.2); { const t = Math.sin(now * 1.4) * 4; cup(200, 160 + t, 17, 'silver'); }
    },
    fetch({ s, now }) {
      plaster(0.1); const x0 = 356; g.beginPath(); g.rect(322, 96, 74, 134); fill('#0a0f20'); ink(GOLD, 1, 2.4); g.beginPath(); g.rect(314, 84, 90, 12); fill('#2b3762'); ink(GOLD, 1, 1.5); haze(360, 160, 60, 80, 0.8); for (let n = 0; n < 5; n++) { seg(328, 128 + n * 24, 390, 128 + n * 24, GOLD, 0.7, 1.2); } // 库房的门：架子上一件件
      for (const [x, y, m, k] of [[338, 128, 2, 0.6], [360, 128, 1, 0.5], [382, 128, 0, 0.5], [340, 152, 3, 0.5], [366, 152, 4, 0.5], [384, 152, 2, 0.6], [342, 176, 0, 0.5], [370, 176, 1, 0.5]]) TEMPLE[m](x, y, k);
      table(L, 236, 206, 30); bel(64, 182, 1, 7.4); haze(64, 182, 60, 50, 0.6, BEL); for (let n = 0; n < 8; n++) folk(96 + n * 17, 194 - (n % 2) * 3, 1, 2.8); wave(74, 182, 0, now, BEL, 1 - ramp(s, 1.6, 3), 4, 130, 0.35);
      for (let n = 0; n < 7; n++) { const t = ramp(s, 0.4 + n * 0.55, 3 + n * 0.55), X = lerp(352, 34 + n * 31, t), land = ramp(t, 0.9, 1), Y = lerp(236, 206, land); if (t <= 0) continue; if (t < 0.98) for (const e of [-9, 9]) folk(X + e, Y + 11, 1 - land, 2.8); haze(X, Y - 14, 30, 30, 0.7); TEMPLE[n % 5](X, Y, 1.05); }
    },
    pour({ s, now }) {
      palace(0, [-340, -240, -140, -40, 440, 540, 640, 740]); const k = ramp(s, 1.4, 5); bel(200, 58, 1, 9); haze(200, 58, 90, 70, 0.8, BEL); table(L, R, 236, 60); haze(200, 180, 190, 110, 0.9);
      at(286, 118, -0.95, () => jar(0, 30, 70, 1)); { const q = ramp(s, 0.4, 1.4) * (1 - ramp(s, 5.2, 5.9) * 0.0); shape([[241, 121], [214, 124, 206, 172 * q + 124 * (1 - q)]]); ink(WINE, 1, 6); shape([[241, 121], [214, 124, 206, 172 * q + 124 * (1 - q)]]); ink('236,120,146', 0.8, 1.6); } bowl(200, 174, 62, 'gold', k); for (const [x, m, z] of [[62, 1, 1.9], [340, 4, 1.8], [104, 2, 1.5], [308, 0, 1.2], [-60, 0, 1.8], [460, 2, 1.8]]) TEMPLE[m](x, 236, z);
      for (let n = 0; n < 24; n++) { const x = -80 + n * 24; folk(x, 264 + (n % 2) * 9, 1, 3.2, n % 4 === 1 ? QUEEN : LAMP); } // 一张张嘴凑过来
      for (const x of [62, 104, 308, 340]) { const a = ramp(s, 2, 4); folk(x, 176 + (x > 320 || x < 90 ? 0 : 18), a, 3.4); }
    },
    idols({ s, now }) {
      palace(0, []); const k = ramp(s, 0.3, 3); for (let n = 0; n < 6; n++) haze(200 + (n - 2.5) * 62, 120, 40, 90, 0.5 * k, IDOL[n][1]); idols(206, 1.35, 62, 1, now); for (const x of [-60, 460]) lamp(x, 206, 60, now); bel(200, 236, 1, 8); cup(222, 244, 16);
      for (let n = 0; n < 26; n++) { const x = -100 + n * 24, y = 256 + (n % 2) * 12; if (Math.abs(x - 200) < 24) continue; folk(x, y, 1, 3); if (n % 3 === 0) cup(x + 10, y - 2 - 4 * Math.abs(Math.sin(now * 2 + n)), 11); } for (let n = 0; n < 6; n++) wave(200 + (n - 2.5) * 62, 238, -Math.PI / 2, now + n * 0.3, BEL, k, 3, 44, 0.5);
    },
    wall({ s, now }) {
      plaster(0.3 + 0.3 * ramp(s, 0, 3)); stand(34, now); const T = cl((s - 0.7) / 6.6) * 24, part = (k) => cl((T - k * 6) / 6); words(part, () => 0.7); const n = Math.min(23, Math.floor(T)), u = T - n, [ux, uy] = mark(MARKS[Math.floor(n / 6)][n % 6], cl(u)).at(-1), ox = X0 + (3 - Math.floor(n / 6)) * (GW + GAP); const hx = ox + ux * GW, hy = WY + uy * 58; hand(hx, hy, 0.95, ramp(s, 0, 0.8), now);
      table(L, R, 240, 40); for (let x = -396, m = 0; x < 800; x += 58, m++) TEMPLE[m % 5](x, 240, 0.72); for (let x = -390; x < 800; x += 58) folk(x + 26, 226, 1, 3);
    },
    shake({ s, now }) {
      const k = ramp(s, 0.4, 3), q = Math.sin(now * 23) * 2.2 * k; plaster(0.3); words(all, () => 0.6, -26); const c = [190, 150, 232].map((v, n) => Math.round(lerp(v, [226, 226, 236][n], k))).join(); table(L, R, 236, 40); haze(200, 194, 70, 60, 0.7, c); throne(200, 192, 0.86, RED); king(200 + q, 184, c, 1, 10);
      for (const e of [-1, 1]) for (let m = 1; m < 4; m++) light(200 + q + e * m * (7 + Math.sin(now * 19 + m) * 3) * k, 184, 9 - m, c, 0.42 - m * 0.1); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) { const x = 200 + e * (44 + m * 9) + Math.sin(now * 17 + m) * 2, S = []; for (let n = 0; n <= 6; n++) S.push([x + (n % 2 ? 4 : -4), 160 + n * 8]); path(S); ink(BAD, (0.9 - m * 0.25) * k, 1.5); }
      for (const [x, m] of [[52, 1], [96, 3], [310, 0], [354, 4], [-60, 0], [-130, 1], [470, 2], [540, 3]]) TEMPLE[m](x, 236 + Math.abs(Math.sin(now * 17 + x)) * -1.6 * k, 0.95); // 打翻的杯子，酒流了一桌
      at(256, 233, 1.5 * ramp(s, 0.8, 1.6), () => cup(0, 2, 22)); { const w = ramp(s, 1.4, 4); if (w > 0) { shape([[268, 236], [268 + 30 * w, 233, 270 + 44 * w, 238], [268 + 30 * w, 242, 262, 240]]); g.closePath(); fill(`rgb(${WINE})`); seg(284, 240, 284, 240 + 40 * w, WINE, 1, 4); } } for (let n = 0; n < 24; n++) folk(-80 + n * 25 + (n % 2) * 6, 268 + (n % 3) * 4, Math.abs(-80 + n * 25 - 200) < 20 ? 0 : 0.9, 3);
    },
    offer({ s, now }) {
      palace(0, [-340, -240, -140, -40, 440, 540, 640, 740]); throne(200, 178, 0.8, RED); bel(200, 168, 1, 8, '212,186,238'); wave(200, 168, 0, now, BEL, 1, 5, 150, 0.6); wave(200, 168, Math.PI, now, BEL, 1, 5, 150, 0.6);
      [[84, 0], [200, 1], [316, 2]].forEach(([x, n]) => { const a = ramp(s, 0.8 + n * 1.4, 2 + n * 1.4); if (a <= 0) return; const y = 88 + (n === 1 ? -10 : 0) - (1 - a) * 14; haze(x, y, 70, 70, 0.8 * a); g.globalAlpha = a; ell(x, y, 52, 50); fill('#1b2348'); ink(GOLD, a, 1.8); g.globalAlpha = 1; if (n === 0) cloak(x, y, 0.92, a); else if (n === 1) chain(x, y - 14, 22, a); else { g.globalAlpha = a; seats(x, y + 32, 0.88, a); g.globalAlpha = 1; } });
      for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, t = ramp(s, 3 + (n % 5) * 0.3, 6 + (n % 5) * 0.2); sage(200 + e * lerp(260, 30 + (n >> 1) * 19, t), 244 + (n % 3) * 9); }
    },
    baffled({ s, now }) {
      plaster(0.35); words(all, () => 0.75, -8); stand(20, now); for (let n = 0; n < 18; n++) { const x = 76 + n * 15.4, y = 222 + (n % 3) * 13; sage(x, y); if (n % 2 === 0) { const k = n / 2 % 4, tx = X0 + k * (GW + GAP) + GW / 2 + (n % 5) * 5 - 10, t = ramp(s, 0.4 + (n % 5) * 0.4, 2.2 + (n % 5) * 0.4), b = ramp(s, 2.6 + (n % 5) * 0.3, 3.6 + (n % 5) * 0.3); g.setLineDash([lerp(9, 3, b), 5 * b]); seg(x, y - 6, lerp(x, tx, t), lerp(y - 6, 152, t), SAGE, lerp(0.95, 0.45, b), 1.4); g.setLineDash([]); for (const d of [-1, 1]) seg(tx - 5, 146 - 5 * d, tx + 5, 146 + 5 * d, BAD, b, 2.4); } }
      const q = Math.sin(now * 23) * 1.8; bel(368 + q, 236, 1, 8, '212,186,238'); for (let m = 0; m < 3; m++) ring(368 + q, 236, 16 + m * 8 + Math.sin(now * 11 + m * 2) * 2, BAD, 0.9 - m * 0.22, 1.4); for (let n = 0; n < 20; n++) folk(-120 + n * 34 + Math.sin(now * 2 + n * 3) * 7, 274, 0.8, 2.8);
    },
    queen({ s, now }) {
      plaster(0.2); words(all, () => 0.5, -30); const k = ramp(s, 0.3, 4); g.beginPath(); g.rect(322, 116, 62, 114); { const q = g.createLinearGradient(322, 0, 384, 0); q.addColorStop(0, '#f6d998'); q.addColorStop(1, '#8a6238'); fill(q); } ink(GOLD, 1, 2.6); path([[384, 116], [366, 128], [366, 222], [384, 230]]); g.closePath(); fill('#4b3226'); ink(GOLD, 1, 1.4); for (const y of [146, 176, 206]) seg(367, y, 383, y - 3, GOLD, 0.8, 1); g.beginPath(); g.rect(313, 104, 80, 12); fill('#2b3762'); ink(GOLD, 1, 1.6); path([[322, 230], [384, 230], [lerp(384, 330, 1), 284], [210, 284]]); g.closePath(); fill('rgba(255,214,140,0.22)'); haze(352, 170, 90, 90, 0.8);
      throne(112, 184, 0.88, RED); const q = Math.sin(now * 23) * 1.8 * (1 - k); bel(112 + q, 174, 1, 8, '212,186,238'); for (let m = 0; m < 3; m++) { g.beginPath(); for (let n = 0; n <= 46; n++) { const t = (n / 46) * TAU, r = 20 + m * 9 + Math.sin(n * 2.4 + now * 10 + m) * 3.6 * (1 - k); g.lineTo(112 + q + Math.cos(t) * r, 174 + Math.sin(t) * r); } ink(k > 0.6 ? QUEEN : BAD, 0.85 - m * 0.2, 1.4); }
      const x = lerp(352, 214, k); prints((u) => [lerp(352, 214, u), 246], k, QUEEN, 1.1, 0.07); haze(x, 226, 62, 54, 0.9, QUEEN); light(x, 226, 10, QUEEN, 1); at(x, 212, 0, () => { shape([[-9, 0], [0, -7, 9, 0]]); ink(GOLD, 1, 2.6); for (const e of [-5, 0, 5]) { ell(e, -4 - (e ? 0 : 2), 1.8, 1.8); fill('rgb(255,226,158)'); } }); wave(x, 224, Math.PI * 1.1, now, QUEEN, k, 4, 90, 0.5); crowd(20, 264, 280, 0.8);
    },
    knots({ s, now }) {
      sky(1); const k = ramp(s, 0, 1.2); haze(200, 130, 260, 150, 0.35); // 三团乱线：金光走过去，一团团解开，变成直的
      [58, 128, 198].forEach((y, n) => { const t = cl((s - 0.8 - n * 1.9) / 1.9), gx = lerp(20, 340, t), pts = []; for (let i = 0; i <= 300; i++) { const u = i / 300, x = lerp(L, R, 0) + lerp(0, R - L, u), mid = Math.exp(-(((x - 200) / 96) ** 2)), tie = cl((x - gx + 60) / 110), w = x < gx ? 0 : tie; const a = u * 150 + n; pts.push([x + Math.sin(a) * 58 * mid * w + Math.sin(a * 0.37) * 24 * mid * w, y + Math.cos(a * 0.83) * 27 * mid * w]); } path(pts); ink('40,30,60', 0.9, 5); path(pts); ink([QUEEN, SAGE, '244,178,120'][n], 1, 2.2); if (t > 0) { seg(L, y, gx, y, GOLD, 0.95, 2.6); } if (t > 0 && t < 1 || (n === 2 && t >= 1)) { haze(gx, y, 50, 44, 1); gold(gx, y, 1, 8.5); rings(gx, y, 0.9, GOLD, 2, 15, now); } });
      light(200, 252, 8, QUEEN, k); at(200, 240, 0, () => { shape([[-8, 0], [0, -6, 8, 0]]); ink(GOLD, 1, 2.2); }); wave(200, 250, -Math.PI / 2, now, QUEEN, k, 3, 36, 0.8); for (const e of [-1, 1]) for (let n = 0; n < 8; n++) folk(200 + e * (40 + n * 20), 262 + (n % 2) * 8, 0.8, 2.8);
    },
    before,
    father({ s, now }) {
      sky(1); far(212, 0.7, '#141e3a'); g.fillStyle = '#18223f'; g.fillRect(L, 216, R - L, 400); const k = ramp(s, 0.2, 2); shaft(200, 60, 34, 0.7 * k, now); for (let n = 0; n < 5; n++) { g.beginPath(); g.rect(200 - 30 - n * 13, 128 + n * 20, 60 + n * 26, 20); fill(n % 2 ? '#28325c' : '#2d3762'); ink(GOLD, 0.95, 1.3); } throne(200, 94, 0.72); king(200, 86, NEB, 1, 9); rays(200, 86, 48, 74, 24, NEB, 0.7 * k, 1.3);
      for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (88 + (n >> 1) * 17), up = (n >> 1) % 2 === 0, t = ramp(s, 1.4 + (n >> 1) * 0.4, 4.2 + (n >> 1) * 0.4), y = lerp(196, up ? 84 + (n >> 1) * 7 : 262, t); g.setLineDash([2, 5]); seg(x, 196, x, y, up ? LAMP : BAD, 0.8, 1.2); g.setLineDash([]); if (t > 0.5) path([[x - 5, y + (up ? -9 : 9)], [x, y + (up ? -16 : 16)], [x + 5, y + (up ? -9 : 9)]]), ink(up ? LAMP : BAD, 0.95, 2); folk(x + Math.sin(now * 14 + n * 2) * 0.9, y, up ? 1 : lerp(1, 0.55, t), up ? lerp(3.2, 5.6, t) : 3.2); }
      for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 60]; folk(-120 + a * 640 + Math.sin(now * 15 + n) * 0.9, 240 + b * 40, 0.8, 2.4); }
    },
    donkeys({ s, now }) {
      sky(1); moon(322, 52, 1); far(158, 0.8, '#14233a'); g.fillStyle = '#17293d'; g.fillRect(L, 162, R - L, 500); for (let n = 0; n < 3; n++) grass(L, R, 180 + n * 16, 12 + n * 2, now, n * 40, 15, 0.45); const k = ramp(s, 0.4, 3), eat = 0.6 + 0.4 * Math.sin(now * 1.3); at(74, 162, 0, () => { throne(0, -20, 0.5); }); g.globalAlpha = 1; { const q = ramp(s, 0, 2.4); crown(74, 134, 0.7, GOLD, 1); prints((u) => [lerp(84, 206, u), lerp(172, 238, u)], q, NEB, 1, 0.07); }
      donkey(130, 236, 0.98, 0, eat); at(300, 228, 0, () => { g.scale(-1, 1); donkey(0, 0, 1.02, 0, 0); }); donkey(252, 186, 0.62, 0, 1); at(372, 196, 0, () => { g.scale(-1, 1); donkey(0, 0, 0.6, 0, 1); }); const x = lerp(84, 210, k), y = lerp(166, 232, k); haze(x, y, 56, 46, 1, NEB); light(x, y, 9, NEB, 1); dew(s, now, 20, 390, 60, 250, 30); grass(L, R, 284, 24, now, 11, 11); donkey(56, 288, 0.9, 0, 0); // 露水、野驴、一样吃草
    },
    proud({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 4); g.fillStyle = '#17293d'; g.fillRect(L, 214, 200 - L, 500); g.fillStyle = '#1a2242'; g.fillRect(200, -400, R, 1100); for (let y = -120, m = 0; y < 214; y += 16, m++) { seg(200, y, R, y, PALE, 0.13, 0.6); for (let x = 200 + (m % 2) * 20; x < R; x += 40) seg(x, y, x, y + 16, PALE, 0.1, 0.6); } g.fillStyle = '#26305a'; g.fillRect(200, 8, R, 22); seg(200, 30, R, 30, GOLD, 0.9, 1.6); seg(200, -400, 200, 700, GOLD, 1, 2.4); seg(L, 214, 200, 214, LEAF, 0.7, 1.2); g.fillStyle = '#232c56'; g.fillRect(200, 214, R, 500); seg(200, 214, R, 214, GOLD, 0.9, 1.4);
      // 左：父亲伏在草里，光朝上；右：儿子一层层往上垫，把自己抬高
      for (let x = L; x < 190; x += 11) grass(x, Math.min(x + 9, 192), 246 + ((x * 7) % 3), 20, now, Math.abs(x) % 90, 9); shaft(100, 236, 30, 0.8 * k, now); haze(100, 230, 54, 44, 1, NEB); light(100, 230, 8, NEB, 1); wave(100, 228, -Math.PI / 2, now, NEB, 1, 3, 60, 0.5); crown(150, 256, 0.8, GOLD, 0.7);
      const N = 6; for (let n = 0; n < N; n++) { const t = ramp(s, 0.4 + n * 0.55, 1.4 + n * 0.55); if (t <= 0) continue; const w = 104 - n * 13, y = 232 - n * 19 - (1 - t) * 26; g.globalAlpha = t; g.beginPath(); g.rect(300 - w / 2, y - 19, w, 19); fill(n % 2 ? '#3a2c52' : '#4b3768'); ink(GOLD, 1, 1.4); for (let q = 10; q < w; q += 13) ell(300 - w / 2 + q, y - 9.5, 2.4, 2.4), ink(GOLD, 0.7, 0.9); g.globalAlpha = 1; } const h = ramp(s, 0.4, 4.2), y = lerp(214, 103, h); haze(300, y, 90 * (0.6 + h * 0.6), 80, 1, BEL); bel(300, y, 1, lerp(7, 13, h)); rays(300, y, 22, lerp(26, 62, h), 24, BEL, 0.9 * h, 1.6); for (const e of [-1, 1]) TEMPLE[e < 0 ? 1 : 0](300 + e * 74, 240, 1.05);
    },
    breath({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 3), br = 0.5 + 0.5 * Math.sin(now * 1.5); haze(200, -10, 330, 150, 1.3 * k, HOLY); rays(200, -10, 40, 330, 40, HOLY, 0.24 * k, 1.1); ground(222, '#141b34');
      // 王的气息：一缕从上面来、又回到上面去的光，托着他
      { for (let n = -6; n <= 6; n++) { shape([[200 + n * 62, -220], [200 + n * (15 + br * 4), 96, 200 + n * 1.3, 172]]); ink(HOLY, 0.75 * k, n % 2 ? 1 : 1.7); } const q = g.createLinearGradient(0, 0, 0, 178); q.addColorStop(0, `rgba(${HOLY},${0.55 * k})`); q.addColorStop(1, `rgba(${HOLY},${0.14 * k})`); shape([[-150, -220], [140 - br * 14, 100, 192, 176], [208, 176], [260 + br * 14, 100, 550, -220]]); g.closePath(); fill(q); for (let n = 0; n < 18; n++) { const u = (now * 0.13 + n / 18) % 1, up = n % 2; ell(200 + Math.sin(u * 9 + n) * lerp(50, 7, up ? 1 - u : u), up ? lerp(176, 24, u) : lerp(24, 176, u), 1.9, 1.9); fill(`rgba(255,250,230,${Math.sin(Math.PI * u) * k})`); } } haze(200, 178, 40 + br * 20, 36 + br * 16, 0.9, BEL); bel(200, 178, 1, 8 + br * 1.6);
      idols(284, 0.62, 40, 0.85, now); for (let n = 0; n < 6; n++) { const x = 200 + (n - 2.5) * 40; const t = (now * 0.3 + n * 0.17) % 1; if (t < 0.7) ell(lerp(200, x, t / 0.7), lerp(188, 214, t / 0.7), 1.7, 1.7), fill(`rgba(${BEL},0.9)`); } // 他求那几尊像，那边一点动静也没有
    },
    read({ s, now }) {
      plaster(0.5); const g0 = (k) => ramp(s, 0.4 + k * 1.3, 1.4 + k * 1.3); words(all, (k) => lerp(0.15, 1, g0(k)), -8); for (let k = 0; k < 4; k++) { const a = g0(k), x = X0 + (3 - k) * (GW + GAP) + GW / 2; g.beginPath(); g.roundRect(x - GW / 2 - 2, WY - 16, GW + 4, 78, 6); ink(GOLD, a, 1.8); seg(x, 156, lerp(x, 200, 0.55), 192, GOLD, 0.8 * a, 1.3); }
      stand(24, now); haze(200, 226, 80, 60, 1); gold(200, 226, 1, 11); rings(200, 226, 1, GOLD, 3, 20, now); wave(200, 224, -Math.PI / 2, now, GOLD, 1, 4, 60, 0.7); bel(352, 246, 1, 7, '212,186,238'); for (let n = 0; n < 16; n++) folk(-20 + n * 11, 262 + (n % 3) * 7, 0.85, 2.8); for (let n = 0; n < 8; n++) folk(262 + n * 10, 268 + (n % 2) * 8, 0.85, 2.8);
    },
    count({ s, now }) {
      g.fillStyle = '#161427'; g.fillRect(L, -400, R - L, 1100); for (let n = -8; n < 14; n++) seg(L, n * 26, R, n * 26 + 2, SAND, 0.1, 0.8); haze(200, 120, 250, 150, 0.6); // 泥筹码：古时候数东西用的。一颗颗数过去，数到最后一颗
      const N = 40, T = cl((s - 0.3) / 5.2) * N; for (let n = 0; n < N; n++) { const c = n % 10, r = Math.floor(n / 10), x = 56 + c * 32, y = 48 + r * 40, on = cl(T - n); ell(x, y, 12, 12); fill(on > 0.5 ? '#c08a4a' : '#3a3042'); ink(on > 0.5 ? '255,226,158' : SAND, on > 0.5 ? 1 : 0.55, 1.5); ell(x, y, 5, 5); ink(on > 0.5 ? '110,70,40' : SAND, 0.7, 1.1); if (on > 0.02 && on < 1) { haze(x, y, 38, 38, 1, HOLY); ring(x, y, 17, HOLY, 1, 2); } if (on >= 1) seg(x - 8, y + 8, x + 8, y - 8, '110,40,40', 0.9, 2); }
      const e = ramp(s, 5.7, 6.9); if (e > 0) { seg(200 - 164 * e, 206, 200 + 164 * e, 206, BAD, 1, 6); } crown(200, 252, 1.5, GOLD, 1 - 0.55 * e); light(200, 262, 8, BEL, 1 - 0.55 * e);
    },
    scale({ s, now }) {
      sky(1); haze(200, -10, 280, 120, 1.1, HOLY); const osc = Math.exp(-s * 0.7) * Math.sin(s * 3.4), a = (0.2 * ramp(s, 0.8, 3.6) + 0.12 * osc * ramp(s, 0.8, 1.4)), P = [200, 58]; seg(200, -60, 200, 58, HOLY, 1, 2.4); ground(248, '#141b34'); at(...P, a, () => { shape([[-122, 0], [0, -11, 122, 0], [0, 7, -122, 0]]); g.closePath(); fill('#8a6430'); ink('255,226,158', 1, 1.7); for (const e of [-122, 122]) ell(e, 0, 5, 5), ink('255,226,158', 1, 2); }); ell(...P, 8, 8); fill('#5a4526'); ink('255,226,158', 1, 2);
      const E = (e) => [200 + e * 122 * Math.cos(a), 58 + e * 122 * Math.sin(a)]; for (const e of [-1, 1]) { const [x, y] = E(e), py = y + 104; for (const d of [-40, 0, 40]) seg(x, y, x + d, py, GOLD, 0.95, 1.2); shape([[x - 46, py], [x, py + 26, x + 46, py]]); g.closePath(); fill('#5a4526'); ink('255,226,158', 1, 1.7);
        if (e > 0) { at(x, py + 2, 0, () => { shape([[-27, 0], [-34, -18, -16, -25], [6, -29, 22, -18], [34, -8, 27, 0]]); g.closePath(); fill('#6b6a78'); ink('226,226,240', 1, 1.6); shape([[-16, -24], [-30, -34, -20, -42], [-8, -46, -6, -36], [-8, -30, 4, -27]]); g.closePath(); fill('#6b6a78'); ink('226,226,240', 1, 1.5); shape([[2, -22], [16, -18, 22, -8]]); ink('226,226,240', 0.7, 1.2); }); } else { haze(x, py - 14, 50, 44, 0.9, BEL); bel(x, py - 12, 1, 9); } } // 鸭子形的石砝码：巴比伦人真用过这种
      for (let n = 0; n < 20; n++) folk(-80 + n * 29, 266 + (n % 2) * 9, 0.8, 2.6);
    },
    split({ s, now }) {
      sky(1); const k = ramp(s, 1.6, 5), cr = ramp(s, 0.4, 1.8), CUT = [[206, 62], [194, 92], [212, 118], [196, 146], [210, 172], [200, 214]]; haze(200, 130, 230, 130, 0.5);
      const half = (e, c, l) => { at(e * 26 * k, 0, 0, () => { g.beginPath(); g.moveTo(206, 62); if (e < 0) { g.bezierCurveTo(130, 44, 58, 70, 44, 124); g.bezierCurveTo(36, 180, 110, 222, 200, 214); } else { g.bezierCurveTo(280, 48, 346, 78, 356, 128); g.bezierCurveTo(360, 190, 280, 220, 200, 214); } for (const p of [...CUT].reverse()) g.lineTo(...p); g.closePath(); fill(k > 0.5 ? c : '#2b3358'); ink(k > 0.5 ? l : SAND, 1, 2); const H = e < 0 ? [[96, 122], [138, 100], [150, 160], [104, 172]] : [[262, 104], [306, 126], [250, 160], [300, 178]]; for (const [x, y] of H) for (const [d, h] of [[-13, 13], [0, 21], [12, 15]]) { g.beginPath(); g.rect(x + d - 6, y - h, 12, h); fill('#20284c'); ink(SAND, 1, 1.1); } }); };
      half(-1, '#46345f', MEDE); half(1, '#24505c', PERS); if (cr > 0) { path(CUT.map(([x, y], n) => [x, y]).slice(0, 1 + Math.ceil(cr * 5))); ink(HOLY, 1 - k * 0.9, 3.4); } // 裂成两半
      const t = ramp(s, 2.4, 5.8), A = [lerp(520, 92, t), 36 + Math.sin(t * Math.PI) * -24], B = [lerp(560, 316, t), 40]; for (const [[x, y], c] of [[A, MEDE], [B, PERS]]) { haze(x, y, 60, 50, 0.9 * t, c); king(x, y, c, 1, 9); wave(x, y, Math.PI / 2, now, c, ramp(s, 5, 6), 3, 50, 0.8); } bel(200, 252, 1 - 0.65 * k, 7);
    },
    robe({ s, now }) {
      palace(0, [-340, -240, -140, -40, 440, 540, 640, 740]); throne(74, 176, 0.72, RED); bel(74, 168, 1, 6.6, '212,186,238'); const k = ramp(s, 0.4, 2.6), c = ramp(s, 2.2, 4), z = ramp(s, 4, 6); haze(170, 186, 130, 100, 0.9);
      at(200, 0, 0, () => { g.globalAlpha = k; const w = lerp(90, 46, k); shape([[-20, 146], [-w - 8, 190, -w, 238], [-20, 248, 0, 240], [22, 249, w, 238], [w + 8, 190, 20, 146], [10, 166, 0, 176], [-10, 166, -20, 146]]); g.closePath(); fill('#6a2c8c'); ink('224,180,255', 1, 1.8); for (let n = -3; n <= 3; n++) shape([[n * 6, 172], [n * 11, 200, n * w * 0.27, 238]]), ink('224,180,255', 0.55, 1.1); shape([[-w, 230], [-20, 240, 0, 232], [22, 241, w, 230]]); ink(GOLD, 1, 2.4); g.globalAlpha = 1; }); seg(176, 145, 224, 145, SAND, k, 3.4); gold(128, 222, 1, 11); if (c > 0) chain(200, 152 - (1 - c) * 40, 22, c); rays(128, 222, 18, 32, 20, GOLD, 0.7, 1.2); /* 袍子挂在横杆上，他的光在旁边 */ seats(326, 222, 0.95, z); wave(128, 222, 0, now, GOLD, z, 4, 90, 0.5); for (let n = 0; n < 26; n++) folk(-60 + n * 21, 264 + (n % 2) * 9, 1, 2.9);
    },
    night({ s, now }) {
      const k = ramp(s, 1, 4); plaster(0.1); words(all, () => lerp(0.75, 0.5, k), -26); g.fillStyle = `rgba(5,7,16,${0.62 * k})`; g.fillRect(L, -400, R - L, 1100); words(all, () => lerp(0.2, 0.55, k), -26); throne(200, 190, 0.86, RED);
      for (const x of [70, 330]) { lamp(x, 228, 62, now, 1 - k); if (k > 0.2) { for (let m = 0; m < 2; m++) { const S = []; for (let q = 0; q <= 1; q += 0.1) S.push([x + Math.sin(q * 6 + now + m * 2) * (3 + q * 7), 164 - q * 60]); path(S); ink(PALE, 0.55 * k, 1.3); } } } // 灯灭了，只剩一缕烟
      bel(200, 180, 0, 7); light(200, 180, 9, BEL, 1 - k); ring(200, 180, 10, PALE, 0.8 * k, 1.5); ring(200, 180, 17, PALE, 0.3 * k, 1); const f = ramp(s, 2, 4.4); at(lerp(200, 262, f), lerp(168, 252, f * f), f * 0.42, () => crown(0, 6, 1.05, GOLD, 1)); at(140, 256, 1.5, () => cup(0, 6, 22)); at(120, 262, -1.4, () => ewer(0, 6, 36)); shape([[150, 262], [176, 258, 196, 264], [176, 270, 150, 266]]); g.closePath(); fill(`rgba(${WINE},0.9)`);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
