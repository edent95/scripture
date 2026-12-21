// 《犀牛角经》全经 41 首偈的画面。没有情节：只画偈里自己举的东西（犀牛、竹子、鹿、手镯、大象、鱼、狮子……），不加人、不加事。
// 从头到尾同一套说法：独自走的那个人 = 金光；别人（亲人、朋友、同伴）= 蓝白光；好同伴 = 青光；国王 = 紫光；
// 依恋、捆绑、享受里的害处 = 红线；佛的话（太阳的亲族）不画样子。放下了、走得开 = 红线断掉，金光往右走。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80', TEAL = '140,214,196', KING = '190,150,232', LEAF = '142,200,170', HIDE = '#24335a', FAR = '#1b2748';
export const BEATS = [
  { at: '都放下棍棒', set: 'rod', dur: 5.5, p: { down: 1 } },
  { at: '连儿子都不要想着生', set: 'rhino', dur: 6, p: {} },
  { at: '跟人来往密了', set: 'bond', dur: 7, p: {} },
  { at: '就像一大丛竹子', set: 'bamboo', dur: 6.5, p: {} },
  { at: '没有被拴住的鹿', set: 'deer', dur: 6.5, p: {} },
  { at: '有玩耍，有乐趣', set: 'part', dur: 7, p: {} },
  { at: '四面八方哪里都能去', set: 'four', dur: 6, p: {} },
  { at: '像叶子落光的羊蹄甲树', set: 'bare', dur: 7, p: {} },
  { at: '能找到一个聪明的同伴', set: 'pair', dur: 6.5, p: {} },
  { at: '国王舍得放弃', set: 'king', dur: 6.5, p: {} },
  { at: '亮闪闪的金镯子', set: 'bangles', dur: 6, p: {} },
  { at: '又甜又迷人', set: 'five', dur: 6, p: { mix: 1 } },
  { at: '是灾难，是脓疮', set: 'five', dur: 5, p: { mix: 1, dart: 1 } },
  { at: '风吹和日晒', set: 'endure', dur: 6, p: {} },
  { at: '身上有莲花似的斑点', set: 'elephant', dur: 7, p: {} },
  { at: '各种主张的争执', set: 'views', dur: 6.5, p: {} },
  { at: '一头扎在歪路上', set: 'fork', dur: 7, p: {} },
  { at: '钱财、粮食和亲戚', set: 'goods', dur: 7, p: {} },
  { at: '这是鱼钩', set: 'hook', dur: 6, p: {} },
  { at: '像水里的鱼冲破了网', set: 'net', dur: 6, p: {} },
  { at: '烧过的地方就不再回去', set: 'fire', dur: 7, p: {} },
  { at: '像波利质多树', set: 'robe', dur: 6.5, p: {} },
  { at: '挨家挨户去讨饭', set: 'alms', dur: 8, p: {} },
  { at: '把遮住心的五样东西丢掉', set: 'cover', dur: 7, p: {} },
  { at: '为了达到最高的目标', set: 'climb', dur: 7, p: {} },
  { at: '像狮子，听到声响', set: 'lion', dur: 5.5, p: {} },
  { at: '像风，网兜不住', set: 'wind', dur: 5, p: {} },
  { at: '像莲花，水沾不湿', set: 'lotus', dur: 5.5, p: {} },
  { at: '跟整个世界都不作对', set: 'world', dur: 7, p: {} },
  { at: '人们来亲近、来往', set: 'walk', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.rod = { down: 0 }; START.five = { mix: 0, dart: 0 };

const FOLK = (() => { const r = seeded(83); return Array.from({ length: 11 }, (_, n) => [(n / 11) * TAU + r() * 0.35, 0.8 + r() * 0.35, 2.8 + r() * 1.4, r()]); })();
const RND = (() => { const r = seeded(29); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();
/** 一棵大树：枝条一段段分叉，叶子长在末端。根在原点，高约 150 */
const TREE = (() => {
  const r = seeded(61), arms = [], leaves = [];
  const grow = (x, y, a, len, w) => {
    const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len;
    arms.push([x, y, x + Math.cos(a - 0.12) * len * 0.5, y + Math.sin(a - 0.12) * len * 0.5, x1, y1, w]);
    if (w <= 2.1) for (let n = 0; n < 3; n++) leaves.push([x1 + (r() - 0.5) * 24, y1 + (r() - 0.5) * 20, r() * TAU, r(), r()]);
    if (w < 1.2) return;
    const m = w > 6 ? 3 : 2;
    for (let n = 0; n < m; n++) grow(x1, y1, a + (n - (m - 1) / 2) * (0.62 + r() * 0.3) + (r() - 0.5) * 0.18, len * (0.7 + r() * 0.12), w * 0.62);
  };
  grow(0, 0, -Math.PI / 2, 44, 9);
  return { arms, leaves };
})();

const sets = (K) => {
  const { g, at, bale, dawn, ell, fill, hills: ridge, ink, jar, light, path, ring, seg, shout, sky, voice, water } = K;
  const hills = (y, a = 0.8) => { ridge(y, L, R, a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  const ground = (y, c = '#101a35') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 9; n++) seg(L, y + n * (4 + n), R, y + n * (4 + n), PALE, n ? 0.15 : 0.75, n ? 0.6 : 1.1); };
  const me = (x, y, now, a = 1, r = 4.8) => { light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a); };
  const halo = (x, y, now, a = 1, k = 1) => { for (let n = 0; n < 3; n++) ring(x, y, (12 + n * 7 + Math.sin(now * 1.3 + n)) * k, GOLD, a * (0.65 - n * 0.18), 1); };
  /** 走过的脚印：从 x0 到 x1 */
  const steps = (x0, x1, y, c = GOLD, a = 0.8) => { const d = Math.sign(x1 - x0) || 1; for (let x = x0, n = 0; d * (x1 - x) > 8; x += d * 11, n++) { ell(x, y + (n % 2) * 4, 2.6, 1.4); fill(`rgba(${c},${a * lerp(0.35, 1, Math.abs(x - x0) / Math.abs(x1 - x0))})`); } };
  /** 一条一条接起来的外形：[x,y] 直线，[a,b,x,y] 弯，[a,b,c,d,x,y] 更弯 */
  const shape = (pts) => { g.beginPath(); pts.forEach((q, n) => { if (!n) g.moveTo(...q); else if (q.length === 2) g.lineTo(...q); else if (q.length === 4) g.quadraticCurveTo(...q); else g.bezierCurveTo(...q); }); };
  /** 身子里的排线，像版画的暗面 */
  const hatch = (pts, x0, x1, y0, y1, a = 0.2, gap = 5) => { g.save(); shape(pts); g.closePath(); g.clip(); for (let x = x0; x < x1; x += gap) seg(x, y1, x + (y1 - y0) * 0.35, y0, PALE, a, 0.6); g.restore(); };
  /** 一条粗腿，从 (x, y) 垂到地上 y=0，w 宽 */
  const leg = (x, y, w, swing, c = HIDE, toes = 3, a = 1) => at(x, y, swing, () => { shape([[-w * 0.6, 0], [-w * 0.55, -y * 0.5, -w * 0.42, -y * 0.86], [-w * 0.6, -y], [w * 0.6, -y], [w * 0.42, -y * 0.86], [w * 0.55, -y * 0.5, w * 0.6, 0]]); fill(c); ink(LAMP, a, 1.2); for (let n = 0; n < toes; n++) { g.beginPath(); g.arc(-w * 0.38 + (n * w * 0.76) / Math.max(1, toes - 1), -y, w * 0.15, Math.PI, TAU); ink(GOLD, 0.8 * a, 0.8); } });

  const RHINO = [[-74, -34], [-84, -62, -66, -84], [-50, -94, -22, -88], [-2, -84, 14, -92], [34, -98, 46, -84], [56, -78, 66, -80], [74, -76, 80, -66], [86, -58, 96, -58], [108, -56, 110, -46], [111, -38, 104, -36], [96, -34, 88, -32], [72, -28, 60, -36], [50, -30, 40, -24], [4, -14, -40, -22], [-62, -24, -74, -34]];
  /** 印度犀牛，头朝右，蹄在 y=0：一只角，一块块像盔甲的皮。t 走路的步子 */
  const rhino = (x, y, k, t, glow = 1, now = 0) => at(x, y, 0, () => {
    g.scale(k, k); const w = (n) => Math.sin(t + n) * 0.2;
    leg(-46, -34, 19, w(0), FAR); leg(34, -34, 18, w(3.3), FAR);
    shape([[-76, -66], [-88, -58, -84, -36]]); ink(LAMP, 0.9, 1.6); for (const d of [-3, 0, 3]) seg(-84, -37, -84 + d, -29, LAMP, 0.8, 0.8);
    shape([[50, -84], [46, -98, 54, -102], [62, -94, 60, -82]]); g.closePath(); fill(FAR); ink(LAMP, 0.8, 1);
    leg(-58, -36, 21, w(2.6)); leg(20, -36, 20, w(5.6));
    shape(RHINO); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.6); hatch(RHINO, -110, 110, -52, -14, 0.24);
    // 皮褶：肩、腰、脖子
    for (const [d, a] of [[0, 0.95], [3, 0.4]]) { shape([[-34 + d, -90], [-24 + d, -58, -36 + d, -22]]); ink(LAMP, a, 1.2); shape([[10 + d, -91], [22 + d, -60, 6 + d, -19]]); ink(LAMP, a, 1.2); shape([[40 + d, -87], [34 + d, -60, 52 + d, -34]]); ink(LAMP, a, 1.1); }
    shape([[-76, -52], [-56, -46, -33, -44]]); ink(LAMP, 0.6, 1); shape([[14, -48], [28, -42, 42, -48]]); ink(LAMP, 0.6, 1);
    for (let n = 0; n < 34; n++) { const [a, b] = RND[n], q = n % 3; ell([-72, -22, 18][q] + a * [34, 28, 16][q] + (q ? 0 : 4), [-78, -78, -80][q] + b * 28, 1.1, 1.1); ink(LAMP, 0.55, 0.7); }
    shape([[40, -82], [34, -98, 44, -102], [52, -94, 50, -80]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.2); seg(44, -96, 46, -84, LAMP, 0.5, 0.8);
    ell(74, -62, 1.8, 1.5); fill(`rgba(${GOLD},1)`); shape([[69, -65], [74, -68, 79, -63]]); ink(LAMP, 0.8, 0.9); ell(104, -50, 1.4, 1.8); ink(LAMP, 0.9, 0.9); shape([[110, -43], [100, -40, 92, -43]]); ink(LAMP, 0.8, 1);
    // 那一根角
    light(100, -76, 6 * glow, GOLD, 0.65 * glow); shape([[84, -61], [92, -72, 93, -97], [107, -80, 106, -56], [94, -62, 84, -61]]); g.closePath(); fill('#c99a45'); ink('255,226,158', 1, 1.5); for (const [a, b, c, d] of [[88, -66, 106, -64], [91, -74, 105, -72], [92, -82, 102, -80]]) seg(a, b, c, d, '90,62,24', 0.7, 0.8);
    if (glow > 0.6) for (let n = 0; n < 3; n++) ring(97, -78, 26 + n * 9 + Math.sin(now * 1.4 + n) * 1.5, GOLD, (glow - 0.6) * (1.3 - n * 0.36), 1 / k);
  });

  /** 大象，头朝右，脚在 y=0。mark：额头和肩背上莲花似的斑点 */
  const flower = (x, y, r, a = 1, c = GOLD) => { for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62, r * 0.42, r * 0.22, t); ink(c, a, 0.8); } ell(x, y, r * 0.18, r * 0.18); fill(`rgba(${c},${a})`); };
  const EL = [[-54, -34], [-66, -66, -46, -86], [-22, -100, 6, -88], [18, -82, 26, -92], [38, -106, 54, -92], [64, -82, 64, -64], [66, -42, 68, -26], [70, -12, 80, -12], [86, -14, 84, -20], [92, -14, 84, -5], [66, 2, 58, -18], [54, -32, 50, -44], [44, -40, 38, -44], [32, -30, 18, -28], [-10, -20, -34, -26], [-48, -26, -54, -34]];
  const elephant = (x, y, k, t, { mark = 0, a = 1, now = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const was = g.globalAlpha; g.globalAlpha = was * a; const w = (n) => Math.sin(t + n) * 0.17;
    leg(-30, -36, 19, w(0), FAR); leg(24, -36, 18, w(3.3), FAR); shape([[-56, -70], [-68, -56, -64, -36]]); ink(LAMP, 0.9, 1.5); seg(-64, -37, -66, -29, LAMP, 0.8, 2);
    leg(-42, -38, 21, w(2.7)); leg(10, -38, 20, w(5.7));
    shape(EL); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.6); hatch(EL, -80, 90, -54, -18, 0.22);
    for (let n = 0; n < 8; n++) { const q = n / 8; seg(lerp(57, 59, q), lerp(-52, -14, q), lerp(65, 67, q), lerp(-54, -16, q), LAMP, 0.45, 0.8); }
    shape([[50, -48], [62, -34, 76, -42], [64, -42, 56, -54]]); g.closePath(); fill('#d9cfae'); ink('255,244,214', 1, 1);
    const f = Math.sin(now * 1.1) * 2; shape([[32, -84], [10 - f, -92, 2 - f, -66], [2 - f, -44, 18, -36], [32, -44, 36, -64], [38, -76, 32, -84]]); g.closePath(); fill('#2c3d69'); ink(LAMP, 1, 1.3); for (let n = 1; n < 4; n++) { shape([[30 - n * 2, -78 + n * 3], [14 - f + n * 3, -76 + n * 3, 13 + n * 2, -46 + n]]); ink(LAMP, 0.3, 0.7); }
    ell(50, -70, 1.7, 1.7); fill(`rgba(${GOLD},1)`); shape([[45, -73], [50, -77, 55, -72]]); ink(LAMP, 0.8, 0.9);
    if (mark > 0.01) for (const [fx, fy, r] of [[-38, -72, 7], [-20, -80, 6], [-24, -58, 7.5], [-6, -70, 7], [-44, -50, 6], [44, -88, 5], [57, -80, 4]]) flower(fx, fy, r, mark);
    g.globalAlpha = was;
  });

  /** 鹿，头朝右，蹄在 y=0。eat 低头吃草 */
  const deer = (x, y, k, t, eat = 0) => at(x, y, 0, () => {
    g.scale(k, k); for (const [lx, ph, c] of [[-20, 0, 0.6], [16, 3.1, 0.6], [-25, 2.4, 1], [21, 5.4, 1]]) { const w = Math.sin(t + ph) * 5; shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink(LAMP, c, 3.2); shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink('36,51,90', 1, 1.3); }
    const D = [[-30, -34], [-36, -46, -26, -52], [-4, -56, 20, -52], [30, -46, 26, -32], [8, -26, -10, -30], [-22, -26, -30, -34]]; shape([[-29, -50], [-38, -50, -36, -40]]); ink(LAMP, 1, 2.4);
    at(21, -46, eat * 1.72, () => { shape([[-6, 6], [-2, -14, 6, -32], [12, -40, 20, -36], [30, -31, 33, -27], [31, -23, 22, -24], [15, -22, 14, -14], [10, 4, 6, 10]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); shape([[7, -34], [-4, -40, -6, -36], [0, -30, 8, -31]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1); ell(18, -31, 1.3, 1.3); fill(`rgba(${GOLD},1)`); for (const d of [0, 6]) { shape([[9 + d, -37], [2 + d, -52, 10 + d, -66]]); ink(GOLD, 0.95, 1.3); seg(5.5 + d, -49, 14 + d, -56, GOLD, 0.95, 1.1); seg(6 + d, -56, -1 + d, -64, GOLD, 0.95, 1.1); } });
    shape(D); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); for (let n = 0; n < 15; n++) { ell(-23 + (n % 8) * 5.4, -47 + (n > 7 ? 6 : 0) + (n % 2) * 2, 1.2, 1); fill(`rgba(${LAMP},0.85)`); }
  });

  /** 狮子，头朝右 */
  const lion = (x, y, k, now) => at(x, y, 0, () => {
    g.scale(k, k); shape([[-42, -48], [-66, -46, -62, -70], [-60, -82, -68, -88 + Math.sin(now * 1.4) * 3]]); ink(LAMP, 1, 2); ell(-69, -90 + Math.sin(now * 1.4) * 3, 4.5, 6, 0.5); fill('#8a6430'); ink(GOLD, 1, 1);
    leg(-24, -34, 11, 0.12, FAR, 2); leg(22, -36, 11, -0.08, FAR, 2); leg(-36, -36, 13, -0.06, HIDE, 3); leg(13, -38, 13, 0.05, HIDE, 3);
    const B = [[-46, -36], [-50, -54, -32, -58], [-4, -56, 26, -66], [40, -50, 26, -28], [0, -24, -18, -34], [-34, -26, -46, -36]]; shape(B); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.5); hatch(B, -60, 40, -46, -24, 0.24);
    // 鬃毛：一圈圈往外的火苗形
    for (const [r, c, m] of [[30, '#5e4424', 22], [23, '#76552b', 18]]) for (let n = 0; n < m; n++) { const t = (n / m) * TAU + 0.1, q = r + Math.sin(now * 1.2 + n) * 1.2; shape([[36 + Math.cos(t - 0.2) * 10, -66 + Math.sin(t - 0.2) * 10], [36 + Math.cos(t - 0.16) * q * 0.8, -66 + Math.sin(t - 0.16) * q * 0.8, 36 + Math.cos(t + 0.12) * q, -66 + Math.sin(t + 0.12) * q], [36 + Math.cos(t + 0.26) * q * 0.7, -66 + Math.sin(t + 0.26) * q * 0.7, 36 + Math.cos(t + 0.3) * 10, -66 + Math.sin(t + 0.3) * 10]]); g.closePath(); fill(c); ink(GOLD, 0.85, 0.9); }
    shape([[28, -76], [38, -84, 50, -78], [54, -72, 64, -68], [68, -62, 62, -57], [54, -52, 42, -52], [28, -56, 28, -76]]); g.closePath(); fill('#2f4170'); ink(LAMP, 1, 1.4); ell(33, -79, 4, 4); fill('#2f4170'); ink(LAMP, 1, 1.1); ell(50, -71, 1.6, 1.4); fill(`rgba(${GOLD},1)`); shape([[60, -69], [66, -68, 64, -64]]); g.closePath(); fill('#0a1022'); ink(LAMP, 1, 0.9); shape([[63, -62], [56, -58, 50, -60]]); ink(LAMP, 0.9, 1.1); for (const d of [0, 2.5]) seg(57, -63 + d, 49, -65 + d * 1.8, LAMP, 0.5, 0.5);
  });

  /** 鱼，头朝右 */
  const fish = (x, y, k, now, a = 0) => at(x, y, a, () => {
    g.scale(k, k); const w = Math.sin(now * 4) * 4, F = [[34, 0], [18, -16, -8, -13], [-22, -8, -30, -2], [-30, 2], [-22, 8, -8, 13], [18, 16, 34, 0]];
    shape([[-28, 0], [-42, -14 + w, -50, -14 + w], [-44, w * 0.5, -50, 14 + w], [-42, 12 + w, -28, 0]]); g.closePath(); fill('#3a3222'); ink(GOLD, 1, 1.2); for (const d of [-7, 0, 7]) seg(-31, d * 0.2, -46, d + w, GOLD, 0.5, 0.6);
    shape([[-10, -13], [0, -25, 12, -14]]); fill('#3a3222'); ink(GOLD, 1, 1.1); shape([[-4, 12], [-6, 22, 6, 13]]); fill('#3a3222'); ink(GOLD, 1, 1.1);
    shape(F); g.closePath(); fill('#5d4a28'); ink('255,226,158', 1, 1.6); g.save(); shape(F); g.closePath(); g.clip(); for (let m = 0; m < 7; m++) for (let n = -3; n < 4; n++) { g.beginPath(); g.arc(-24 + m * 6.5, n * 6 + (m % 2) * 3, 4, -1.4, 1.4); ink(GOLD, 0.6, 0.7); } g.restore();
    shape([[20, -11], [14, 0, 20, 11]]); ink(GOLD, 0.95, 1.1); ell(26, -3, 2, 2); fill('#0a1022'); ink('255,240,200', 1, 0.9);
  });

  const leafAt = (x, y, r, a, fall = 0) => at(x, y, r, () => { for (const e of [-1, 1]) { ell(e * 2.5, 0, 3.1, 4.4, e * 0.35); fill(fall ? '#5a4a2c' : '#25503f'); ink(fall ? '222,180,110' : LEAF, a, 0.8); } }); // 羊蹄甲的叶子分成两瓣
  /** 大树：full 有多少叶子还在枝上。lost 落下来的演不演 */
  const tree = (x, y, k, full, now, lost = 0) => at(x, y, 0, () => {
    g.scale(k, k); for (const [a, b, c, d, e, f, w] of TREE.arms) { shape([[a, b], [c, d, e, f]]); ink(PALE, 0.95, w + 1.2); shape([[a, b], [c, d, e, f]]); ink('34,48,79', 1, Math.max(0.3, w - 0.9)); }
    for (let n = 0; n < 5; n++) shape([[-3 + n * 1.5, 0], [-2 + n * 1.2, -20, -3 + n * 1.5, -42]]), ink(PALE, 0.3, 0.6);
    for (const e of [-1, 1]) { shape([[e * 3, -6], [e * 7, -1, e * 17, 2]]); ink(PALE, 0.9, 2.4); }
    TREE.leaves.forEach(([lx, ly, r, u, v], n) => { const o = n / TREE.leaves.length, u2 = (o * 7.77) % 1, on = cl((full - u2 * 0.9) * 10); if (on > 0.01) { const sw = Math.sin(now * 1.1 + r) * 1.2; g.save(); g.translate(lx + sw, ly); g.scale(on, on); leafAt(0, 0, r, 0.9); g.restore(); } else if (lost && n % 4 < 1) { const t = cl((u2 * 0.9 - full) * 3.4), gx = lx + Math.sin(t * 7 + r) * 12 * t + v * 24 * t; leafAt(lerp(lx, gx, t), lerp(ly, 3 + u * 22, t * t), r + t * 5, 0.85, 1); } });
  });

  const hut = (x, y, k = 1, lit = 1, now = 0) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-30, -34, 60, 34); fill('#1b2748'); ink(PALE, 0.9, 1.2); for (let n = 1; n < 6; n++) seg(-29, -n * 6, 29, -n * 6, PALE, 0.15, 0.5); shape([[-40, -31], [-18, -44, 0, -62], [18, -44, 40, -31]]); g.closePath(); fill('#2a2a36'); ink(GOLD, 0.9, 1.3); for (let n = -7; n <= 7; n++) seg(n * 0.8, -59, n * 5, -32, GOLD, 0.35, 0.7); g.beginPath(); g.rect(-9, -24, 18, 24); fill(`rgba(${GOLD},${lit * (0.5 + 0.08 * Math.sin(now * 2 + x))})`); ink(GOLD, 0.95, 1.1); });
  const crown = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; path([[-13, 0], [-16, -15], [-7, -7], [0, -20], [7, -7], [16, -15], [13, 0]]); g.closePath(); fill('#6b5123'); ink(GOLD, 1, 1.4); seg(-12, -3.5, 12, -3.5, GOLD, 0.8, 0.8); for (const [a1, b1] of [[-16, -16], [0, -21], [16, -16]]) { ell(a1, b1, 1.9, 1.9); fill(`rgba(255,226,158,1)`); } g.globalAlpha = 1; });
  const bowl = (x, y, k = 1, full = 0) => at(x, y, 0, () => { g.scale(k, k); if (full > 0) { shape([[-11, -9], [0, -9 - 9 * full, 11, -9]]); g.closePath(); fill('#d9cfae'); ink('255,244,214', 0.9, 0.8); } shape([[-13, -9], [-14, 4, -5, 6], [5, 6], [14, 4, 13, -9]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.4); ell(0, -9, 13, 2.8); ink(GOLD, 1, 1); });
  /** 一根线：k 画到哪，cut 断开多少（往两头缩） */
  const thread = (x0, y0, x1, y1, k, c, a, w = 1.2, sag = 14, cut = 0) => { const q = (t) => [lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(Math.PI * t) * sag], part = (m, n) => { const pts = []; for (let i = 0; i <= 12; i++) pts.push(q(lerp(m, n, i / 12))); path(pts); ink(c, a, w); }; if (k <= 0.01) return; if (cut <= 0.01) part(0, k); else { part(0, 0.5 - cut * 0.42); part(0.5 + cut * 0.42, 1); } };
  const underwater = (now) => { const q = g.createLinearGradient(0, -80, 0, 290); q.addColorStop(0, '#1d3a63'); q.addColorStop(1, '#0a1428'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 9; n++) { const x = L + 60 + n * 140; path([[x, -300], [x + 46, -300], [x - 70, 300], [x - 150, 300]]); g.closePath(); fill('rgba(160,196,240,0.045)'); } for (let k = 0; k < 9; k++) { const pts = [], y = -70 + k * 42; for (let x = L; x <= R; x += 14) pts.push([x, y + Math.sin(x * 0.03 + now * 0.7 + k * 1.7) * 3]); path(pts); ink(PALE, 0.13, 0.8); } for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n], y = 290 - ((now * (7 + c * 9) + b * 380) % 380); ring(L + a * (R - L), y, 1 + c * 2.2, LAMP, 0.4, 0.8); } };
  /** 水底的沙和水草 */
  const bed = (now) => { ell(200, 330, 900, 78); fill('#0d1830'); ink(PALE, 0.5, 1); for (let n = 0; n < 46; n++) { const x = L + 14 + n * 27 + RND[n][0] * 14, h = 18 + RND[n][1] * 34; if (x > 130 && x < 285) continue; shape([[x, 262], [x + 7 * Math.sin(now + n), 262 - h * 0.6, x + 9 * Math.sin(now * 0.9 + n), 262 - h]]); ink('110,170,150', 0.55, 1.4); } };

  return {
    rod({ s, now, p }) {
      sky(1); hills(204); ground(206); const d = ease(p.down), near = ramp(s, 1.8, 5);
      deer(lerp(-60, 74, near), 226, 0.95, s * 4 * (1 - near) + 0.6, 0.15);
      for (let n = 0; n < 2; n++) at(lerp(470, 306 + n * 42, near), lerp(60 + n * 20, 218 + n * 7, near), 0, () => { g.scale(1.75, 1.75); const x = 0, y = 0, w = near > 0.97 ? 1 : 3 + Math.sin(now * 12 + n) * 5; ell(x, y, 7, 4, -0.2); fill(HIDE); ink(LAMP, 1, 1.1); ell(x - 7, y - 4, 2.8, 2.8); fill(HIDE); ink(LAMP, 1, 1); seg(x - 9.5, y - 4, x - 13, y - 3, GOLD, 1, 1.3); seg(x + 6, y, x + 14, y + 2, LAMP, 1, 1.4); shape([[x - 2, y - 2], [x + 3, y - 2 - w, x + 7, y - w]]); ink(LAMP, 1, 1.2); if (near > 0.97) for (const e of [-1, 2]) seg(x + e, y + 4, x + e, y + 8, GOLD, 0.8, 0.8); });
      for (const [a, b, r, u] of FOLK) { const k = lerp(2.6, 1, near), x = 200 + Math.cos(a) * 118 * b * k, y = 222 + Math.sin(a) * 26 * b; light(x, y, r * 0.85, LAMP, 0.45 + 0.5 * near); }
      me(200, 200, now, 1, 5.6); halo(200, 200, now, near);
      // 棍棒：从举着到平放在地上
      at(lerp(226, 200, d), lerp(150, 234, d), lerp(-1.15, 0.03, d), () => { shape([[-64, -3], [0, -5, 66, -6], [71, 0], [66, 6], [0, 5, -64, 3]]); g.closePath(); fill('#5a4028'); ink(d < 0.5 ? RED : GOLD, 1, 1.5); for (let n = 0; n < 6; n++) seg(-54 + n * 20, -1 + (n % 2) * 2, -40 + n * 20, -1 + (n % 2) * 2, GOLD, 0.6, 0.7); for (const q of [-22, 30]) { ell(q, 0, 3, 1.6); ink(GOLD, 0.8, 0.7); } });
    },
    rhino({ s, now }) {
      sky(1); hills(208); ground(214); const k = ramp(s, 0, 4.6), x = lerp(70, 176, k); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n], gx = L + a * (R - L), gy = 220 + b * 40; for (const d of [-1, 0, 1]) seg(gx, gy, gx + d * 3 + Math.sin(now + n), gy - 5 - c * 6, LEAF, 0.4, 0.8); }
      ell(x, 238, 128, 6); fill('rgba(4,7,16,0.5)'); rhino(x, 236, 1.42, k * 13, 0.4 + 0.6 * ramp(s, 3.6, 5.6), now);
    },
    bond({ s, now }) {
      sky(0.9); hills(196, 0.6); ground(200); const near = ramp(s, 0, 2.2), tie = ramp(s, 1.8, 3.8), red = ramp(s, 3.8, 6), jx = Math.sin(now * 5.2) * 2.4 * red, x = 200 + jx, y = 196 - red * 2;
      FOLK.forEach(([a, b, r, u], n) => { const k = lerp(2.4, 1, near), fx = 200 + Math.cos(a) * 128 * b * k, fy = 196 + Math.sin(a) * 40 * b, c = red > 0.5 ? RED : GOLD, t = cl(tie * 1.6 - u * 0.6); thread(fx, fy, x, y, t, red > 0.02 ? `226,${Math.round(lerp(191, 104, red))},${Math.round(lerp(106, 80, red))}` : GOLD, 0.95, 1.5 + red * 0.7, (1 - red) * (12 + u * 10) + red * 3 * Math.sin(now * 6 + n)); if (t > 0.9) for (let q = 1; q < 4; q++) { const m = q / 4; ell(lerp(fx, x, m), lerp(fy, y, m) + Math.sin(Math.PI * m) * (1 - red) * (12 + u * 10) + 2, 1.7, 2.5); fill(`rgba(${c},0.95)`); } light(fx, fy, r, LAMP, 1); });
      if (red > 0.02) K.rage(x, y, red); me(x, y, now, lerp(1, 0.75, red), 6);
    },
    bamboo({ s, now }) {
      sky(1); hills(220, 0.6); ground(224); const grow = ramp(s, 1.6, 5.4);
      // 左边：一大丛老竹子，枝杈互相勾住
      for (let n = 0; n < 11; n++) { const [a, b, c, d] = RND[n + 60], x0 = 50 + n * 13, lean = (a - 0.5) * 90, h = 190 + b * 90, sw = Math.sin(now * 0.8 + n) * 2, P = (t) => [x0 + lean * t * t + sw * t, 228 - h * t]; const pts = []; for (let q = 0; q <= 14; q++) pts.push(P(q / 14)); path(pts); ink(LEAF, 0.95, 6); path(pts); ink('22,46,44', 1, 3.8); for (let q = 1; q < 11; q++) { const [x, y] = P(q / 11); seg(x - 4, y, x + 4, y, LEAF, 1, 1.3); if (q > 2) { const e = (q + n) % 2 ? 1 : -1, tx = x + e * (30 + c * 26), ty = y - 14 - d * 18; shape([[x, y], [x + e * 16, y - 20, tx, ty]]); ink(LEAF, 0.8, 1.2); for (let m = 0; m < 3; m++) { const la = (e > 0 ? 0 : Math.PI) + (m - 1) * 0.6 + 0.3 * e; ell(tx + Math.cos(la) * 6, ty + Math.sin(la) * 6, 7.5, 1.7, la); fill('#1f4a3e'); ink(LEAF, 0.75, 0.7); } } } }
      for (let n = 0; n < 7; n++) { const [a, b, c] = RND[n + 80], x = 66 + a * 96, y = 60 + b * 110, r = 9 + c * 9; g.beginPath(); for (let q = 0; q <= 40; q++) { const t = (q / 40) * TAU * 1.6; g.lineTo(x + Math.cos(t) * r * (1 + 0.5 * Math.sin(t * 0.6)) * 1.9, y + Math.sin(t) * r); } ink(RED, 0.75, 1.3); }
      // 右边：一根笋，直直往上，什么也不碰
      const H = lerp(8, 84, grow), bx = 312; shape([[bx - 17, 228], [bx - 21, 228 - H * 0.55, bx, 228 - H], [bx + 21, 228 - H * 0.55, bx + 17, 228]]); g.closePath(); fill('#3c4a34'); ink('214,220,150', 1, 1.6); for (let n = 0; n < 6; n++) { const t = n / 6, y = 228 - H * t, w = 17 * Math.sqrt(1 - t * 0.95); shape([[bx - w, y], [bx + (n % 2 ? 6 : -6), y - H * 0.1, bx + (n % 2 ? w : -w) * 0.4, y - H * 0.25], [bx + (n % 2 ? 4 : -4), y - H * 0.06, bx + w, y]]); ink('214,220,150', 0.8, 0.9); } me(bx, 228 - H - 8, now, 1, 5); halo(bx, 228 - H - 8, now, grow); for (const e of [-1, 1]) shape([[bx + e * 11, 229], [bx + e * 20, 222, bx + e * 28, 230]]), ink(PALE, 0.8, 1.2);
    },
    deer({ s, now }) {
      sky(1); hills(200); ground(204, '#10203a'); const trunk = (x, w, a) => { shape([[x - w, 214], [x - w * 0.6, 100, x - w * 0.7, -120], [x + w * 0.7, -120], [x + w * 0.6, 100, x + w, 214]]); g.closePath(); fill('#152140'); ink(PALE, a, 1.1); for (let y = -90; y < 206; y += 17) shape([[x - w * 0.4, y], [x, y + 6, x + w * 0.3, y - 2]]), ink(PALE, a * 0.35, 0.6); };
      for (let n = 0; n < 16; n++) { const x = L + n * 82 + RND[n][0] * 30; if (Math.abs(x - 205) > 70) trunk(x, 7 + RND[n][1] * 6, 0.6); } for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = -80 + b * 62; for (let q = 0; q < 3; q++) { g.beginPath(); g.arc(x + q * 13, y + (q % 2) * 8, 14 + c * 7, Math.PI * 0.05, Math.PI * 0.95); ink(LEAF, 0.4, 0.9); } }
      for (let n = 0; n < 130; n++) { const [a, b, c] = RND[n], gx = L + a * (R - L), gy = 214 + b * 46; for (const d of [-1, 0, 1]) seg(gx, gy, gx + d * 3 + Math.sin(now + n), gy - 6 - c * 7, LEAF, 0.55, 0.9); }
      const k = ramp(s, 0, 4.2), x = lerp(-30, 180, k); for (let n = 0; n < 15; n++) { const t = n / 15; if (t < k) { ell(lerp(-30, 180, t) - 26, 240 + (n % 2) * 4, 2.6, 1.5); fill(`rgba(${GOLD},${0.3 + 0.5 * t})`); } } ell(x + 4, 237, 44, 4); fill('rgba(4,7,16,0.45)'); deer(x, 236, 1.55, k * 15 + 0.5, ramp(s, 4.2, 5.6)); for (const [gx, gy] of [[300, 236], [316, 230], [276, 244]]) for (let d = -3; d < 4; d++) seg(gx, gy, gx + d * 4, gy - 13 + Math.abs(d) * 2, LEAF, 0.95, 1.2);
    },
    part({ s, now }) {
      sky(1); hills(190, 0.7); ground(194); const inn = ramp(s, 0, 1.2), go = ramp(s, 2.8, 6.4), turn = Math.min(s, 3.4) * 0.8;
      FOLK.forEach(([a, b, r, u], n) => { const t = a + turn, k = lerp(1, 2.35, go), x = 200 + Math.cos(t) * 72 * k, y = 206 + Math.sin(t) * 24 * k - Math.abs(Math.sin(now * 4 + n)) * 7 * (1 - go); if (go < 0.6) thread(x, y, 200, 204, inn, GOLD, 0.7 * (1 - go), 1, 6); else thread(200 + Math.cos(t) * 72, 206 + Math.sin(t) * 24, x, y, 1, RED, 0.0, 1, 0); if (go > 0.02) for (let q = 0; q < 7; q++) { const m = lerp(0.95, k - 0.12, q / 7); if (m < k - 0.1) { ell(200 + Math.cos(t) * 72 * m, 206 + Math.sin(t) * 24 * m, 1.7, 1.1); fill(`rgba(${n % 3 ? LAMP : RED},${0.7 * go})`); } } light(x, y, r, LAMP, lerp(1, 0.7, go)); });
      for (let n = 0; n < 3; n++) ring(200, 204, 30 + ((now * 22 + n * 24) % 72), GOLD, 0.4 * (1 - go), 1); me(200, 204, now, 1, 6); halo(200, 204, now, go * 0.8);
      if (go > 0.02) { ell(200, 206, 72, 24); g.setLineDash([3, 6]); ink(PALE, 0.55 * go, 1); g.setLineDash([]); }
    },
    four({ s, now }) {
      // 四条路从脚下伸出去：远、近、左、右
      sky(1); hills(150); g.fillStyle = '#111c38'; g.fillRect(L, 150, R - L, 500); for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n], y = 158 + b * b * 120, gx = L + a * (R - L), z = 0.4 + (y - 150) / 90; for (const d of [-1, 0, 1]) seg(gx, y, gx + d * 3 * z, y - 7 * z, LEAF, 0.3, 0.8); }
      const road = (pts, a, b) => { path(pts); g.closePath(); fill('#26345a'); seg(...a, PALE, 0.9, 1.3); seg(...b, PALE, 0.9, 1.3); };
      road([[L, 186], [R, 186], [R, 212], [L, 212]], [L, 186, R, 186], [L, 212, R, 212]); path([[193, 150], [207, 150], [222, 186], [178, 186]]); g.closePath(); fill('#26345a'); path([[166, 212], [234, 212], [290, 330], [110, 330]]); g.closePath(); fill('#26345a'); for (const e of [-1, 1]) { seg(200 + e * 7, 150, 200 + e * 22, 186, PALE, 0.9, 1.2); seg(200 + e * 34, 212, 200 + e * 90, 330, PALE, 0.9, 1.4); } g.fillStyle = '#26345a'; g.fillRect(180, 185, 40, 3); g.fillRect(167, 210, 66, 4);
      const k = ramp(s, 1.2, 5); for (let n = 0; n < 24; n++) { const t = n / 24; if (t > k) break; const a = 1 - t * 0.55, f = (now * 0.4) % 1; for (const e of [-1, 1]) { ell(200 + e * (22 + (n + f) * 15), 199, 3.4, 2); fill(`rgba(${GOLD},${a})`); } if (n < 11) { const u = (n + f) / 11; ell(200, lerp(186, 152, u), lerp(2.6, 0.8, u), lerp(1.7, 0.6, u)); fill(`rgba(${GOLD},${a})`); ell(200, 214 + u * 80, 3.4 + u * 3, 2 + u * 2); fill(`rgba(${GOLD},${a})`); } }
      for (let n = 0; n < 4; n++) { const t = (now * 0.16 + n / 4) % 1; ell(200, 199, 20 + t * 190, 7 + t * 62); ink(GOLD, 0.5 * k * Math.sin(Math.PI * t), 1); } me(200, 194, now, 1, 7); halo(200, 194, now, 1, 1.1);
    },
    bare({ s, now }) {
      sky(1); hills(212); ground(216); hut(52, 224, 1.2, 1, now); const fall = ramp(s, 0.2, 5.2), go = ramp(s, 2.4, 6.4), x = lerp(96, 338, go), cut = ramp(s, 2.4, 3.4);
      for (const [a, b] of [[60, 190], [66, 206], [58, 220]]) thread(a, b, lerp(96, 150, 0), 222, 1, RED, 0.95 * (1 - 0.35 * cut), 1.6, 6, cut); tree(206, 224, 1.32, 1 - fall * 1.36, now, 1); steps(100, x, 236); me(x, 226, now, 1, 5.4); halo(x, 226, now, ramp(s, 5.4, 6.8));
    },
    pair({ s, now }) {
      sky(1); hills(170); ground(176); // 一条过山的路：有断崖、有乱石
      const Y = (x) => 196 - 26 * Math.sin((x - 60) * 0.0145) - 9 * Math.sin(x * 0.041), pts = []; for (let x = L; x <= R; x += 8) pts.push([x, Y(x) + 12]); path([...pts, [R, 400], [L, 400]]); g.closePath(); fill('#17233f'); path(pts); ink(GOLD, 1, 1.8); for (let n = 1; n < 7; n++) { path(pts.map(([x, y]) => [x, y + n * n * 2.4])); ink(PALE, 0.26 - n * 0.03, 0.7); }
      for (let n = 0; n < 15; n++) { const x = L + n * 84 + 20, y = Y(x) + 24 + (n % 3) * 9, r = 9 + (n % 4) * 3; shape([[x - r, y], [x - r * 0.7, y - r], [x + r * 0.2, y - r * 1.3], [x + r, y - r * 0.4], [x + r * 0.9, y]]); g.closePath(); fill('#22304f'); ink(PALE, 0.8, 1); seg(x + r * 0.2, y - r * 1.3, x, y - 2, PALE, 0.4, 0.7); }
      const x = lerp(20, 232, ramp(s, 0, 5.2)); for (let n = 0, q = 20; q < x - 24; q += 12, n++) { ell(q, Y(q) + 9 + (n % 2) * 3, 2.4, 1.4); fill(`rgba(${GOLD},0.75)`); ell(q + 6, Y(q + 6) + 14, 2.4, 1.4); fill(`rgba(${TEAL},0.75)`); }
      const a = [x - 15, Y(x - 15)], b = [x + 15, Y(x + 15)]; me(...a, now, 1, 6); light(...b, 6, TEAL, 1); const j = ramp(s, 3, 5.6); for (let n = 0; n < 4; n++) { ell(x, (a[1] + b[1]) / 2, 34 + n * 10 + Math.sin(now * 1.3 + n) * 1.5, 24 + n * 9); ink(n % 2 ? TEAL : GOLD, j * (0.75 - n * 0.15), 1.1); }
    },
    king({ s, now }) {
      sky(1); hills(206); ground(210); at(112, 212, 0, () => { // 打下来的国土：城墙、城门、旗
        for (const [x, w, h] of [[-52, 34, 74], [-14, 40, 98], [30, 34, 82], [62, 26, 66]]) { g.beginPath(); g.rect(x - w / 2, -h, w, h); fill('#1b2748'); ink(PALE, 0.85, 1.1); shape([[x - w / 2 - 4, -h], [x - w / 2 - 5, -h - 22, x, -h - 24], [x + w / 2 + 5, -h - 22, x + w / 2 + 4, -h]]); g.closePath(); fill('#26345a'); ink(GOLD, 0.9, 1.1); for (let n = -1; n <= 1; n++) { g.beginPath(); g.rect(x + n * w * 0.28 - 2, -h + 10, 4, 7); fill(`rgba(${GOLD},0.85)`); } seg(x, -h - 24, x, -h - 44, PALE, 0.95, 1.2); const f = Math.sin(now * 3 + x) * 2; shape([[x, -h - 44], [x + 10, -h - 46 + f, x + 19, -h - 39 + f], [x, -h - 33]]); g.closePath(); fill('#4a3766'); ink(KING, 1, 1); }
        g.beginPath(); g.rect(-84, -40, 168, 42); fill('#152040'); ink(GOLD, 0.95, 1.3); for (let y = -34; y < 0; y += 7) seg(-83, y, 83, y, GOLD, 0.22, 0.5); for (let x = -84; x < 80; x += 14) { g.beginPath(); g.rect(x, -47, 8, 7); fill('#152040'); ink(GOLD, 0.85, 0.9); } g.beginPath(); g.moveTo(24, 2); g.lineTo(24, -18); g.arc(39, -18, 15, Math.PI, TAU); g.lineTo(54, 2); g.closePath(); fill('#060a16'); ink(GOLD, 1, 1.4); });
      g.beginPath(); g.rect(206, 214, 26, 14); fill('#26345a'); ink(PALE, 0.95, 1.2); const t = ramp(s, 1.1, 2.5), x = lerp(219, 338, ramp(s, 2.7, 6.2)), y = lerp(205, 226, ramp(s, 2.6, 3.6)); crown(219, lerp(178, 213, t), 1, 1); steps(236, x, 238, KING); light(x, y - (1 - t) * 14 + (1 - t) * 10, 6, KING, 1); for (let n = 0; n < 2; n++) ring(x, y, 13 + n * 8, KING, 0.6 * ramp(s, 5, 6.3) * (1 - n * 0.3), 1);
    },
    bangles({ s, now }) {
      sky(0.75); const beat = now * 2.6, u = Math.abs(Math.sin(beat)), hit = cl(1 - u * 5), X = 11 + 34 * u; // 每隔一会撞一下
      const q = g.createLinearGradient(0, 84, 0, 208); q.addColorStop(0, '#2a3a63'); q.addColorStop(0.5, '#1b2748'); q.addColorStop(1, '#0d1630');
      const ringAt = (x, front) => { for (const [w, c, a] of [[13, GOLD, 1], [10, '110,78,30', 1], [2, '255,236,180', 0.9]]) { g.beginPath(); g.ellipse(x, 146, 25, 74, 0.05, front ? -Math.PI / 2 : Math.PI / 2, front ? Math.PI / 2 : Math.PI * 1.5); g.strokeStyle = `rgba(${c},${front ? a : a * 0.6})`; g.lineWidth = w; g.lineCap = 'butt'; g.stroke(); } if (front) for (let n = 0; n < 13; n++) { const t = -Math.PI / 2 + ((n + 0.5) / 13) * Math.PI; ell(x + Math.cos(t) * 25, 146 + Math.sin(t) * 74, 2.7, 2.7); fill('rgba(255,236,180,1)'); } };
      for (const e of [-1, 1]) ringAt(200 + e * X, false);
      // 手臂：只有一道圆筒形的影子
      path([[L, 98], [R, 98], [R, 194], [L, 194]]); g.closePath(); g.fillStyle = q; g.fill(); seg(L, 98, R, 98, PALE, 0.8, 1.3); seg(L, 194, R, 194, PALE, 0.8, 1.3); for (let n = 1; n < 6; n++) seg(L, 194 - n * n * 1.8, R, 194 - n * n * 1.8, PALE, 0.22 - n * 0.03, 0.7);
      for (const e of [-1, 1]) ringAt(200 + e * X, true);
      for (let n = 0; n < 4; n++) { const t = ((beat / Math.PI) % 1) * 1 + n * 0.12; if (t < 1) for (const e of [-1, 1]) { g.beginPath(); g.arc(226, 146, 30 + t * 120, e > 0 ? -0.55 : Math.PI - 0.55, e > 0 ? 0.55 : Math.PI + 0.55); ink(LAMP, 0.7 * (1 - t), 1.2); } }
      const z = Math.max(0.55, hit); for (const [cy, k] of [[72, 1], [220, 0.8], [146, 0.9]]) for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + 0.2, cx = cy === 146 ? 225 : 200; seg(cx + Math.cos(t) * 7, cy + Math.sin(t) * 7, cx + Math.cos(t) * (12 + 13 * z * (n % 2 ? 1 : 0.5)) * k, cy + Math.sin(t) * (12 + 13 * z * (n % 2 ? 1 : 0.5)) * k, '255,236,180', z, 1.4); }
    },
    five({ s, now, p }) {
      sky(0.8); const m = p.mix, d = ease(p.dart), cx = 200, cy = 140;
      for (let k = 0; k < 5; k++) { const pts = []; for (let n = 0; n <= 46; n++) { const t = n / 46, a = (k / 5) * TAU + t * 4.4 - now * 0.75 * (1 - d * 0.75), r = 14 + t * 118; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.86]); } path(pts); ink(d > 0.5 ? RED : ['240,170,200', '236,200,120', '170,220,180', '160,190,250', '220,170,240'][k], m * lerp(0.6, 0.28, d), 1.6); }
      const ICON = [
        () => { for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(Math.cos(t) * 9, Math.sin(t) * 9, 8.5, 5, t); fill('#7a3c5a'); ink('250,180,210', 1, 1.2); } ell(0, 0, 4, 4); fill('rgba(255,226,158,1)'); }, // 花：好闻的
        () => { shape([[-3, -17], [3, -17], [5, -10, 12, -4], [15, 6, 17, 10], [-17, 10], [-15, 6, -12, -4], [-5, -10, -3, -17]]); g.closePath(); fill('#6b5123'); ink('255,226,158', 1, 1.4); seg(-15, 5, 15, 5, GOLD, 1, 1); ell(0, 13, 3.4, 3.4); fill('rgba(255,226,158,1)'); for (const e of [-1, 1]) for (const r of [22, 28]) { g.beginPath(); g.arc(0, 0, r, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(GOLD, 0.8, 1.1); } }, // 铃：好听的
        () => { shape([[-4, -14], [14, -16, 16, 2], [12, 18, -5, 15], [-18, 8, -13, -6], [-10, -13, -4, -14]]); g.closePath(); fill('#8a5a26'); ink('250,206,130', 1, 1.4); shape([[-4, -14], [-3, -20, 2, -23]]); ink(LEAF, 1, 1.6); ell(9, -21, 8, 3, 0.3); fill('#25503f'); ink(LEAF, 1, 1); }, // 芒果：好吃的
        () => { shape([[0, 26], [-3, 10, 0, 0]]); ink(LEAF, 1, 1.5); for (const [a, b, c, e] of [[13, 18, '#1f5a4a', LEAF], [9, 12, '#7a5a26', '255,210,130'], [5.5, 7, '#24449a', '170,200,255']]) { ell(0, -4, a, b); fill(c); ink(e, 1, 1.1); } for (let n = -4; n <= 4; n++) seg(n * 1, 14, n * 4.6, 5 + Math.abs(n), LEAF, 0.8, 0.8); }, // 孔雀翎：好看的
        () => { for (let k = 0; k < 4; k++) { const y = -10 + k * 7; shape([[-19, y], [-8, y - 12, 0, y], [8, y + 12, 19, y]]); ink(k % 2 ? '236,200,250' : '180,130,220', 1, 4.4 - k * 0.4); } }, // 绸带：摸着舒服的
      ];
      ICON.forEach((f, n) => { const a = (n / 5) * TAU - Math.PI / 2 + Math.min(now, 1e6) * 0.22 * (1 - d), base = (n / 5) * TAU - Math.PI / 2, a2 = lerp(((a % TAU) + TAU) % TAU, ((base % TAU) + TAU) % TAU, 0), x = cx + Math.cos(a2) * 98, y = cy + Math.sin(a2) * 90; if (d < 0.98) at(x, y, Math.sin(now * 1.2 + n) * 0.14, () => { g.globalAlpha = m * (1 - d); g.scale(1.25 * (1 - d * 0.5), 1.25 * (1 - d * 0.5)); f(); g.globalAlpha = 1; });
        if (d > 0.02) { const r = lerp(98, 13, ramp(s, 1, 2.6 + n * 0.25)); at(cx + Math.cos(a2) * r, cy + Math.sin(a2) * r, a2, () => { g.globalAlpha = d; seg(0, 0, 74, 0, '240,170,130', 1, 2.6); path([[-9, 0], [7, -6.5], [4, 0], [7, 6.5]]); g.closePath(); fill('#a83c2c'); ink('255,170,140', 1, 1.2); for (let q = 0; q < 4; q++) for (const e of [-1, 1]) seg(56 + q * 5, 0, 64 + q * 5, e * 8, RED, 1, 1.4); g.globalAlpha = 1; }); } });
      if (d > 0.02) { const h = ramp(s, 2, 3.6) * d; light(cx, cy, 9, RED, 0.75 * h); for (let n = 0; n < 3; n++) ring(cx, cy, 18 + n * 9 + Math.sin(now * 4 + n) * 2, RED, h * (0.8 - n * 0.2), 1.4); } const sh = m * (1 - d) * 5; me(cx + Math.sin(now * 2.6) * sh, cy + Math.cos(now * 3.1) * sh, now, 1, 6);
    },
    endure({ s, now }) {
      sky(0.5); const w = g.createLinearGradient(60, 0, 400, 0); w.addColorStop(0, 'rgba(96,130,190,0.32)'); w.addColorStop(0.45, 'rgba(96,130,190,0)'); w.addColorStop(0.62, 'rgba(206,130,70,0)'); w.addColorStop(1, 'rgba(206,130,70,0.5)'); g.fillStyle = w; g.fillRect(L, -400, R - L, 700); hills(206); ground(210);
      light(322, 58, 17, GOLD, 0.95); ell(322, 58, 21, 21); fill('#f3c978'); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.05, r = n % 2 ? 40 : 52 + Math.sin(now * 3 + n) * 4; seg(322 + Math.cos(t) * 27, 58 + Math.sin(t) * 27, 322 + Math.cos(t) * r, 58 + Math.sin(t) * r, '250,190,110', 0.95, 1.6); }
      for (let n = 0; n < 5; n++) { const pts = []; for (let y = 0; y <= 60; y += 5) pts.push([262 + n * 27 + Math.sin(y * 0.14 + now * 2.2 + n) * 4, 204 - y]); path(pts); ink('240,160,100', 0.5, 1.2); } // 地上的热气
      for (let n = 0; n < 17; n++) { const t = (now * 0.42 + RND[n][0]) % 1, y = 40 + n * 10.5, x = lerp(-130, 230, t), pts = []; for (let q = 0; q <= 60; q += 6) pts.push([x + q, y + Math.sin(q * 0.07 + n) * 4]); path(pts); ink(LAMP, 0.85 * Math.sin(Math.PI * t), 1.3); } // 冷风从左边来
      for (let n = 0; n < 12; n++) { const x = -160 + n * 22 + 12, y = 206 + (n % 3) * 7; path([[x - 4, y], [x, y - 12 - (n % 4) * 3], [x + 4, y]]); ink(LAMP, 0.75, 1); }
      for (let n = 0; n < 6; n++) { const t = now * (1.6 + n * 0.17) + n * 1.9, x = 200 + Math.cos(t) * (48 + n * 6), y = 172 + Math.sin(t * 1.7) * 34; ell(x, y, 3.6, 2); fill('#3a2a2a'); ink('250,190,140', 1, 1); for (const e of [-1, 1]) { ell(x + e * 2, y - 3.4, 3.2, 1.4, e * -0.7); ink(LAMP, 0.95, 0.8); } } // 牛虻
      { const pts = []; for (let q = 0; q <= 84; q += 4) pts.push([262 + q, 240 + Math.sin(q * 0.15 + now * 2) * 6 * (0.3 + q / 110)]); path(pts); ink(LEAF, 1, 6); path(pts); ink('24,60,50', 1, 3.2); const [hx, hy] = pts[0]; ell(hx - 4, hy, 7, 4.4); fill('#255040'); ink(LEAF, 1, 1.2); ell(hx - 6, hy - 1.4, 1, 1); fill('rgba(255,226,158,1)'); path([[hx - 11, hy], [hx - 17, hy], [hx - 21, hy - 3]]); ink(RED, 1, 1); } // 蛇
      const x = lerp(120, 200, ramp(s, 0, 5)); steps(60, x, 236); me(x, 222, now, 1, 6.6); halo(x, 222, now, ramp(s, 2, 5));
    },
    elephant({ s, now }) {
      sky(1); hills(196); ground(200, '#10203a'); const go = ramp(s, 0.2, 5.4);
      for (let n = 0; n < 15; n++) { const x = L + n * 86 + RND[n + 20][0] * 26, h = 120 + RND[n][1] * 60; if (x > 150 && x < 330) continue; shape([[x - 6, 206], [x - 4, 206 - h * 0.6, x - 4, 206 - h], [x + 4, 206 - h], [x + 4, 206 - h * 0.6, x + 6, 206]]); g.closePath(); fill('#152140'); ink(PALE, 0.55, 1); for (let q = 0; q < 6; q++) { const a = RND[n * 6 + q]; ell(x + (a[0] - 0.5) * 60, 206 - h + (a[1] - 0.5) * 44, 23, 15); fill('#163034'); g.beginPath(); g.arc(x + (a[0] - 0.5) * 60, 206 - h + (a[1] - 0.5) * 44, 16, 3.4, 6); ink(LEAF, 0.5, 0.9); } }
      for (const [x, y, k, t] of [[-62, 206, 0.52, 0], [8, 208, 0.5, 1], [62, 213, 0.42, 2.2], [-20, 219, 0.38, 3]]) elephant(x, y, k, t + 0.4, { a: lerp(1, 0.75, go), now: now + t });
      const x = lerp(96, 238, go); for (let n = 0; n < 9; n++) { const q = 96 + n * 18; if (q < x - 40) { ell(q, 244 + (n % 2) * 5, 5.5, 2.4); ink(GOLD, 0.85, 1.1); } } ell(x, 240, 92, 6); fill('rgba(4,7,16,0.5)'); elephant(x, 238, 1.42, go * 12 + 0.4, { mark: 0.45 + 0.55 * ramp(s, 3.6, 6), now }); 
    },
    views({ s, now }) {
      sky(1); hills(190, 0.7); ground(194); path([[96, 200], [R, 200], [R, 230], [76, 230]]); g.closePath(); fill('#26345a'); seg(96, 200, R, 200, GOLD, 0.9, 1.4); seg(76, 230, R, 230, GOLD, 0.9, 1.6);
      // 各种主张：几条不同颜色的线互相扭在一起
      ['226,104,80', '160,190,250', '196,170,226', '150,200,170', '236,180,110'].forEach((c, k) => { g.beginPath(); for (let n = 0; n <= 150; n++) { const t = (n / 150) * TAU, q = now * 0.25 * (k % 2 ? 1 : -1); g.lineTo(96 + 78 * Math.sin(t * (2 + (k % 3)) + k * 1.3 + q) * Math.cos(t + k) , 150 + 74 * Math.sin(t * (3 - (k % 2)) + k * 0.8) * Math.cos(t * 0.5 + q + k * 0.4)); } ink(c, 0.85, 1.7); });
      const t = ramp(s, 0.4, 3), u = ramp(s, 2.6, 6), x = u > 0 ? lerp(184, 312, u) : lerp(92, 184, t) + Math.sin(t * 9) * 16 * (1 - t), y = u > 0 ? 214 : lerp(140, 214, t) + Math.cos(t * 11) * 18 * (1 - t); steps(190, x, 214); me(x, y, now, 1, 6.6); halo(x, y, now, u);
    },
    fork({ s, now }) {
      sky(1); hills(140); g.fillStyle = '#111c38'; g.fillRect(L, 140, R - L, 500);
      const strip = (Q, c, w0, w1, a) => { const A = [], B = []; for (let n = 0; n <= 40; n++) { const t = n / 40, [x, y] = Q(t), w = lerp(w0, w1, t); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#26345a'); path(A); ink(c, a, 1.4); path(B); ink(c, a, 1.4); };
      const bad = (t) => [lerp(196, 62, t) + Math.sin(t * 15) * 34 * (0.35 + 0.65 * Math.sin(Math.PI * t)), lerp(262, 146, t)], good = (t) => [lerp(204, 330, t), lerp(262, 142, t)];
      strip((t) => [200, lerp(340, 258, t)], PALE, 40, 26, 0.7); strip(bad, RED, 24, 4, 0.8); strip(good, GOLD, 24, 4, 1);
      for (let n = 0; n < 11; n++) { const [x, y] = bad((n + 0.5) / 11), e = n % 2 ? 1 : -1, z = lerp(1.2, 0.4, n / 11); for (const m of [0, 1]) { const bx = x + e * (30 + m * 9) * z, tip = [bx + e * (20 - m * 26) * z, y - (20 + m * 8) * z]; shape([[bx, y], [bx - e * 3 * z, y - 18 * z, ...tip]]); ink(RED, 0.75, 1.3); for (let q = 1; q < 4; q++) { const tx = lerp(bx, tip[0], (q / 4) ** 1.6), ty = lerp(y, tip[1], q / 4) - 3 * z; seg(tx, ty, tx + (q % 2 ? 5 : -5) * z, ty - 4 * z, RED, 0.75, 1); } } } // 歪路边的荆棘
      { const t = 0.12 + 0.55 * ramp(s, 0, 4.5), [x, y] = bad(t); light(x, y - 5, 7.5, RED, 1); for (let q = 0.08; q < t - 0.05; q += 0.055) { const [a, b] = bad(q); ell(a, b, 2.4, 1.4); fill(`rgba(${RED},0.75)`); } }
      const [fx, fy] = good(0.62), k = ramp(s, 2.2, 6), [x, y] = good(lerp(-0.14, 0.4, k)); light(fx, fy - 6, 7, TEAL, 1); for (let n = 0; n < 4; n++) ring(fx, fy - 6, 14 + n * 9 + Math.sin(now * 1.4 + n), TEAL, 0.75 - n * 0.16, 1.1); for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU; seg(fx + Math.cos(a) * 46, fy - 6 + Math.sin(a) * 46, fx + Math.cos(a) * (n % 2 ? 53 : 60), fy - 6 + Math.sin(a) * (n % 2 ? 53 : 60), TEAL, 0.5, 1); }
      thread(x, y - 5, fx, fy - 6, k, TEAL, 0.6, 1, 0); me(x, y - 5, now, 1, 6);
    },
    goods({ s, now }) {
      sky(1); hills(200); ground(204); hut(54, 210, 1.25, 1, now); const go = ramp(s, 1.4, 6.2), x = lerp(166, 344, go), y = 222;
      // 粮食一堆、罐子、货包、一箱钱
      shape([[-8, 238], [14, 214, 28, 208], [42, 214, 64, 238]]); g.closePath(); fill('#4a3d24'); ink('222,190,112', 1, 1.3); for (let n = 0; n < 34; n++) { const [a, b] = RND[n], h = b * 0.85, wx = 28 + (a - 0.5) * 62 * (1 - h); ell(wx, 236 - h * 26, 1.7, 1, 0.5); fill('rgba(222,190,112,0.8)'); } jar(82, 238, 32, 1); jar(104, 240, 25, 1); g.beginPath(); g.rect(116, 222, 34, 19); fill('#5a4028'); ink(GOLD, 1, 1.3); seg(116, 229, 150, 229, GOLD, 0.8, 1); for (let n = 0; n < 7; n++) { ell(121 + n * 4, 220 - (n % 2) * 3, 3.6, 2.4); fill('#c99a45'); ink('255,226,158', 1, 0.8); }
      const kin = [[116, 196, 5], [134, 190, 5], [152, 197, 4.4], [128, 209, 3.2], [146, 211, 3], [168, 207, 3.6]], src = [...kin.map(([a, b]) => [a, b]), [28, 212], [93, 212], [133, 220]]; src.forEach(([a, b], n) => { const cut = ramp(s, 1.4 + n * 0.32, 2.2 + n * 0.32); thread(a, b, x, y, 1, RED, cut >= 1 ? 0 : 0.85, 1.4, 8, cut * 0.98); if (cut > 0) { shape([[a, b], [a + 10, b + 8, a + 16, b + 14 + (n % 3) * 3]]); ink(RED, 0.8 * cut, 1.4); } }); kin.forEach(([a, b, r]) => light(a, b, r, LAMP, 1));
      steps(172, x, 236); me(x, y, now, 1, 6.4); halo(x, y, now, ramp(s, 5, 6.6));
    },
    hook({ s, now }) {
      underwater(now); bed(now); const see = ramp(s, 2, 4.4), hx = 262, hy = 150 + Math.sin(now * 0.9) * 3; seg(hx, -400, hx, hy - 44, LAMP, 0.9, 1.1); ring(hx, hy - 40, 4.5, LAMP, 1, 1.8);
      shape([[hx, hy - 36], [hx, hy + 14], [hx - 1, hy + 44, hx - 25, hy + 42], [hx - 44, hy + 38, hx - 42, hy + 14]]); ink(see > 0.4 ? '250,150,120' : LAMP, 1, 5); shape([[hx, hy - 36], [hx, hy + 14], [hx - 1, hy + 44, hx - 25, hy + 42], [hx - 44, hy + 38, hx - 42, hy + 14]]); ink('255,232,214', 0.9, 1.4); path([[hx - 42, hy + 2], [hx - 48, hy + 20], [hx - 41, hy + 17], [hx - 33, hy + 24]]); g.closePath(); fill('#d8705a'); ink('255,220,200', 1, 1.2);
      // 饵：看着又甜又亮，看清以后只剩薄薄一层
      const a = lerp(1, 0, see); light(hx - 37, hy + 18, 12, '250,190,120', 0.8 * a); g.globalAlpha = a; ell(hx - 37, hy + 18, 17, 14, 0.3); fill('#9a5a36'); ink('255,214,150', 1, 1.6); g.globalAlpha = 1; ell(hx - 37, hy + 18, 17, 14, 0.3); g.setLineDash([2, 4]); ink('255,214,150', 0.6, 1); g.setLineDash([]); for (let n = 0; n < 3; n++) ring(hx - 37, hy + 18, 24 + n * 8 + Math.sin(now * 2 + n) * 2, see > 0.5 ? RED : '255,214,150', 0.7 - n * 0.18, 1.1);
      const x = lerp(20, 128, ramp(s, 0, 2.6)) - 22 * ramp(s, 3.4, 5.4); fish(x, hy + 20 + Math.sin(now * 1.2) * 2, 1.3, now, 0);
    },
    net({ s, now }) {
      underwater(now); bed(now); const go = ramp(s, 0.2, 4.6), x = lerp(30, 300, go), y = 140, burst = ramp(s, 1.5, 2.9), nx = 176; // 一张竖着的网，中间冲开一个大洞
      const P = (i, j) => { let px = nx + (i - 4) * 15 + Math.sin(now * 0.8 + j * 0.6) * 3, py = -90 + j * 17; const bulge = Math.exp(-(((py - y) / 50) ** 2)) * 26 * ramp(s, 0.8, 1.8) * (1 - burst * 0.6); return [px + bulge, py]; }, hole = (px, py) => burst > 0.02 && Math.hypot((px - nx - 14) / 1.7, py - y) < 40 * burst;
      for (let i = 0; i < 9; i++) for (let j = 0; j < 23; j++) for (const [di, dj] of [[1, 1], [-1, 1]]) { if ((i + j) % 2 || i + di < 0 || i + di > 8) continue; const a = P(i, j), b = P(i + di, j + dj), ha = hole(...a), hb = hole(...b); if (ha && hb) continue; if (ha !== hb) { const [o, q] = ha ? [b, a] : [a, b]; seg(...o, lerp(o[0], q[0], 0.55) + 5, lerp(o[1], q[1], 0.55) + Math.sin(now * 2 + i) * 2, RED, 1, 1.7); } else seg(...a, ...b, LAMP, 0.8, 1.2); if (!ha) { ell(...a, 1.8, 1.8); fill(`rgba(${LAMP},0.95)`); } }
      if (burst > 0.02) for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + 0.3, r = 30 + burst * (18 + RND[n][0] * 26); seg(nx + 14 + Math.cos(a) * r * 1.3, y + Math.sin(a) * r, nx + 14 + Math.cos(a) * r * 1.3 + 7, y + Math.sin(a) * r + 4, RED, 0.8 * (1 - ramp(s, 4, 6) * 0.5), 1.4); }
      for (let n = 0; n < 5; n++) seg(x - 74 - n * 14, y - 14 + n * 7, x - 96 - n * 16, y - 14 + n * 7, LAMP, 0.55, 1.1); fish(x, y, 1.35, now * 1.3, -0.05); if (go > 0.9) halo(x, y, now, (go - 0.9) * 6, 3.6);
    },
    fire({ s, now }) {
      sky(0.9); hills(196); ground(200, '#141c30'); const fx = lerp(20, 262, ramp(s, 0, 6.4)); g.fillStyle = '#080b14'; path([[L, 201], [fx + 60, 201], [fx - 148, 300], [L, 300]]); g.closePath(); g.fill(); const F = (y) => fx + 60 - (y - 201) * 2.1;
      for (let n = 0; n < 230; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = 206 + b * 52, z = 0.8 + b * 0.8; if (x > F(y) + 4) for (const d of [-1, 0, 1]) shape([[x, y], [x + d * 2, y - 9 * z, x + d * 5 + Math.sin(now * 1.4 + n) * 2, y - (15 + c * 12) * z]]), ink('190,196,120', 0.75, 1); else { seg(x, y, x + 1, y - 3 * z, PALE, 0.4, 1); if (n % 3 === 0) { ell(x + 4, y, 1.5, 1); fill(`rgba(${RED},${cl(1.1 - (F(y) - x) / 130) * (0.6 + 0.4 * Math.sin(now * 3 + n))})`); } } }
      for (let n = 0; n < 9; n++) { const x = fx - 60 - n * 34, pts = []; for (let y = 0; y <= 74; y += 5) pts.push([x + Math.sin(y * 0.08 + now * 0.9 + n) * (2 + y * 0.09), 216 + (n % 3) * 10 - y]); path(pts); ink(PALE, 0.34 - n * 0.02, 1); }
      const gl = g.createRadialGradient(fx, 214, 0, fx, 214, 150); gl.addColorStop(0, 'rgba(240,130,70,0.42)'); gl.addColorStop(1, 'rgba(240,130,70,0)'); g.fillStyle = gl; g.fillRect(fx - 150, 64, 300, 300);
      for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 40], y = 202 + (n / 23) * 58, x = F(y) - 20 + ((n * 0.618) % 1) * 40, h = (12 + b * 34 + n * 0.5) * (0.85 + 0.15 * Math.sin(now * 7 + n * 2)), lean = 10 + Math.sin(now * 5 + n) * 5; for (const [k, f, e] of [[1, 'rgba(200,70,44,0.75)', '255,150,96'], [0.58, 'rgba(250,190,100,0.95)', '255,232,170']]) { const w = h * 0.24 * k; shape([[x - w, y], [x - w * 1.5, y - h * 0.45 * k, x + lean * k, y - h * k], [x + w * 1.7, y - h * 0.4 * k, x + w, y]]); g.closePath(); fill(f); ink(e, 0.9, 1); } }
      for (let n = 0; n < 16; n++) { const t = (now * 0.5 + RND[n][2]) % 1; ell(fx + RND[n][0] * 40 + t * 26, 196 - t * 96, 1.3, 1.3); fill(`rgba(255,190,110,${1 - t})`); }
    },
    robe({ s, now }) {
      sky(1); hills(212); ground(216); hut(48, 222, 1.05, 1, now); const k = ramp(s, 0.3, 4.4), x = lerp(76, 326, ramp(s, 1.6, 6)); tree(206, 224, 1.36, k * 1.1, now); // 传说中的天上的树：满树都是叶子，还透着光
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n], q = cl(k * 2 - 1); ell(206 + (a - 0.5) * 190, 56 + b * 86, 1.6, 1.6); fill(`rgba(255,226,158,${q * (0.45 + 0.4 * Math.sin(now * 2 + c * 9))})`); }
      steps(82, x, 238); light(x, 227, 11, '232,140,60', 0.85 * k); me(x, 227, now, 1, 5); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(x, 227, 10 + n * 3.4, 0.5 + n * 0.2, 0.5 + n * 0.2 + TAU * 0.82 * k); ink(n % 2 ? '250,180,100' : '224,124,48', 0.95, 2.4); } // 袈裟：一层层裹上来的赭黄色
    },
    alms({ s, now }) {
      sky(1); hills(186); ground(196); const xs = [40, 120, 200, 280, 360], walk = cl(s / 7.4) * 4, i = Math.min(3, Math.floor(walk)), f = ease(cl(((walk - i) - 0.35) / 0.65)), x = lerp(xs[i], xs[i + 1], f);
      for (let n = -8; n < 14; n++) { const hx = 40 + n * 80, been = n >= 0 && n < 5 && walk >= n - 0.05; hut(hx, 200, 0.98, been ? 1.25 : 0.6, now); if (been) { light(hx, 210, 2.6, LAMP, 0.95); } } steps(-60, x, 247); // 一家接一家，一家也不跳过
      const full = cl(0.15 + walk * 0.21); for (let n = 0; n <= Math.min(4, walk); n++) { const t = cl((walk - n) * 3.4); if (t < 1 && n < 5) for (let q = 0; q < 4; q++) { ell(lerp(xs[n], x, t) + q * 3 - 5, lerp(212, 232, t) - Math.sin(Math.PI * t) * 7 + (q % 2) * 2, 1.5, 1.1); fill('rgba(240,230,196,1)'); } }
      me(x, 222, now, 1, 5.6); bowl(x, 243, 1.05, full);
    },
    cover({ s, now }) {
      sky(1); hills(222); ground(226); const cx = 200, cy = 126; let left = 0;
      const C = ['190,96,96', '206,120,70', '120,132,170', '170,130,196', '130,160,150'], open = [0, 1, 2, 3, 4].map((n) => ramp(s, 0.6 + (4 - n) * 1.05, 2 + (4 - n) * 1.05)); open.forEach((o) => { left += 1 - o; }); const k = 1 - left / 5;
      if (k > 0.01) { for (let n = 0; n < 32; n++) { const a = (n / 32) * TAU + now * 0.03, r = 22 + k * (n % 2 ? 40 : 66); seg(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18, cx + Math.cos(a) * r, cy + Math.sin(a) * r, GOLD, 0.7 * k, 1.1); } light(cx, cy, 15, GOLD, 0.55 * k); } me(cx, cy, now, lerp(0.35, 1, k), lerp(5, 9, k));
      for (let n = 4; n >= 0; n--) { const o = open[n], r = 20 + n * 12; for (const e of [-1, 1]) { const lx = 200 + e * (44 + n * 25), ly = 240 + (n % 2) * 7; at(lerp(cx, lx, o), lerp(cy, ly, o * o), e * o * 1.35, () => { const z = lerp(1, 0.52, o); g.scale(z, z); g.beginPath(); g.arc(0, 0, r, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); ink(C[n], 1, 8.5); g.beginPath(); g.arc(0, 0, r, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); ink('20,26,46', 0.8, 4.6); }); } }
    },
    climb({ s, now }) {
      sky(1); hills(228, 0.7); ground(232); const M = [[L, 250], [-160, 214], [-60, 220], [30, 186], [78, 150], [120, 132], [170, 86], [212, 62], [250, 10], [272, 34], [306, 72], [352, 108], [400, 160], [500, 196], [640, 214], [R, 250]]; path(M); g.closePath(); fill('#1a2648'); path(M); ink(PALE, 0.95, 1.6);
      g.save(); path(M); g.closePath(); g.clip(); for (let n = 0; n < 46; n++) { const x = L + n * 28; seg(x + 90, -20, x - 60, 260, PALE, 0.12, 0.7); } path([[250, 10], [268, 70], [252, 118], [286, 176], [270, 250], [520, 250], [400, 160]]); g.closePath(); fill('rgba(6,10,24,0.42)'); g.restore();
      const S = [[20, 238], [118, 222], [198, 206], [128, 184], [204, 162], [150, 138], [216, 118], [190, 96], [234, 72], [232, 46], [250, 12]], at_ = (t) => { const q = cl(t) * (S.length - 1), n = Math.min(S.length - 2, Math.floor(q)); return [lerp(S[n][0], S[n + 1][0], q - n), lerp(S[n][1], S[n + 1][1], q - n)]; }; path(S); ink(PALE, 0.55, 3.4); path(S); ink('26,38,72', 1, 1.6);
      const k = 0.86 * ramp(s, 0, 6.6); for (let t = 0; t < k - 0.02; t += 0.021) { const [x, y] = at_(t); ell(x, y, 2.5, 1.5); fill(`rgba(${GOLD},0.9)`); } const [x, y] = at_(k); light(250, -4, 9, '255,240,200', 0.75); for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU + now * 0.04; seg(250 + Math.cos(a) * 14, -4 + Math.sin(a) * 14, 250 + Math.cos(a) * (n % 2 ? 24 : 34), -4 + Math.sin(a) * (n % 2 ? 24 : 34), GOLD, 0.8, 1.1); } me(x, y - 5, now, 1, 6);
    },
    lion({ s, now }) {
      sky(1); hills(206); ground(210); const rock = [[56, 246], [64, 214], [92, 200], [250, 198], [286, 212], [300, 246]]; path(rock); g.closePath(); fill('#22304f'); ink(PALE, 0.95, 1.4); for (let n = 0; n < 9; n++) seg(76 + n * 24, 204 + (n % 3) * 5, 70 + n * 25, 236, PALE, 0.25, 0.7);
      // 声响从右边一阵阵过来；鸟吓飞了，狮子不动
      for (let n = 0; n < 7; n++) { const t = (now * 0.3 + n / 7) % 1; g.beginPath(); g.arc(440, 110, 30 + t * 330, Math.PI * 0.78, Math.PI * 1.2); ink(LAMP, 0.85 * Math.sin(Math.PI * t), 1.7); }
      const fly = ramp(s, 0.6, 4.6); for (let n = 0; n < 6; n++) { const x = lerp(290, 20 + n * 22, fly) + n * 9, y = lerp(196, -6 + (n % 3) * 17, fly), w = Math.sin(now * 9 + n) * 5; shape([[x - 9, y - 4 - w], [x - 4, y - 5, x, y], [x + 4, y - 5, x + 9, y - 4 - w]]); ink(LAMP, 1, 1.6); } lion(166, 200, 1.5, now); 
    },
    wind({ s, now }) {
      sky(1); hills(214); ground(218); for (const x of [150, 262]) { shape([[x - 3, 232], [x - 2, 20], [x + 3, 20], [x + 4, 232]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.4); }
      const P = (i, j) => { const u = i / 8, v = j / 12, b = Math.sin(Math.PI * u) * Math.sin(Math.PI * v); return [lerp(152, 262, u) + b * (16 + Math.sin(now * 2 + v * 5) * 5), lerp(30, 206, v) + b * Math.sin(now * 2.4 + u * 6) * 4]; };
      for (let i = 0; i <= 8; i++) { path(Array.from({ length: 13 }, (_, j) => P(i, j))); ink(LAMP, 0.75, 1.1); } for (let j = 0; j <= 12; j++) { path(Array.from({ length: 9 }, (_, i) => P(i, j))); ink(LAMP, 0.75, 1.1); }
      const k = ramp(s, 0, 1.6); for (let n = 0; n < 22; n++) { const t = (now * 0.2 + n * 0.618) % 1, y = 26 + n * 8.6, x = lerp(-260, 560, t), pts = []; for (let q = 0; q <= 130; q += 6) pts.push([x + q, y + Math.sin((x + q) * 0.022 + n) * 9]); path(pts); ink(n % 3 ? GOLD : '255,236,190', 0.95 * k * Math.sin(Math.PI * t) ** 0.5, n % 3 ? 1.4 : 2); if (n % 4 === 0) { const [ex, ey] = pts.at(-1); g.beginPath(); for (let q = 0; q < 5.2; q += 0.3) g.lineTo(ex + Math.sin(q) * (11 - q * 1.7), ey - 11 + Math.cos(q) * (11 - q * 1.7)); ink(GOLD, 0.95 * k * Math.sin(Math.PI * t), 1.5); } }
    },
    lotus({ s, now }) {
      sky(1); hills(172, 0.8); water(0, 7, 0.02, 176); const open = ramp(s, 0, 2.8), cx = 200, cy = 164;
      for (const [x, y, w] of [[92, 226, 52], [316, 220, 58], [-60, 214, 44], [470, 230, 50], [216, 246, 40]]) { ell(x, y, w, w * 0.27); fill('#1d4038'); ink(LEAF, 1, 1.4); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; seg(x, y, x + Math.cos(a) * w * 0.93, y + Math.sin(a) * w * 0.25, LEAF, 0.4, 0.8); } }
      shape([[cx, 232], [cx - 5, 200, cx, cy]]); ink(LEAF, 1, 5); shape([[cx, 232], [cx - 5, 200, cx, cy]]); ink('29,64,56', 1, 2.6);
      light(cx, cy - 26, 11, GOLD, 0.8 * open); const petal = (a, len, w, c) => at(cx, cy, a, () => { shape([[0, 0], [-w, -len * 0.45, 0, -len], [w, -len * 0.45, 0, 0]]); g.closePath(); fill(c); ink('250,206,222', 1, 1.4); for (const d of [-0.35, 0, 0.35]) shape([[0, -4], [w * d, -len * 0.5, 0, -len * 0.92]]), ink('250,206,222', 0.4, 0.7); });
      for (const [m, len, w, spread, c] of [[7, 74, 22, 1.42, '#4c2c4a'], [6, 80, 21, 0.98, '#6a3c5c'], [5, 78, 20, 0.58, '#87506f'], [3, 70, 19, 0.24, '#a5668a']]) for (let n = 0; n < m; n++) petal(((n / (m - 1)) * 2 - 1) * spread * lerp(0.3, 1, open), len, w, c);
      // 落在花瓣和叶子上的水：一颗颗滚走，不留痕迹
      for (let n = 0; n < 9; n++) { const t = (now * 0.2 + n / 9) % 1, e = n % 2 ? 1 : -1, x = cx + e * (16 + t * 66 + (n % 3) * 6), y = lerp(96, 214, t * t) + (n % 3) * 3; ell(x, y, 3.7, 4.4); fill('rgba(190,216,255,0.75)'); ink('240,248,255', 1, 1); ell(x - 1.2, y - 1.4, 1, 1); fill('#ffffff'); } for (const [x, y] of [[76, 224], [104, 229], [300, 218], [330, 223], [210, 245]]) { ell(x, y - 2, 4.6, 3.4); fill('rgba(190,216,255,0.75)'); ink('240,248,255', 1, 1); }
    },
    world({ s, now }) {
      sky(1); hills(182); ground(186); const w = 30 + 420 * ramp(s, 0.6, 6), on = (x, y) => cl((w - Math.hypot(x - 200, (y - 214) * 2.6)) / 26);
      for (let n = 0; n < 6; n++) { const r = ((now * 26 + n * 70) % 420); if (r < w) { ell(200, 214, r, r / 2.6); ink(GOLD, 0.75 * (1 - r / 430), 1.4); } }
      tree(356, 194, 0.5, 1, now); hut(66, 196, 0.8, 1, now); elephant(264, 206, 0.52, 0.5, { now }); deer(100, 240, 0.72, 0.5, 0.1); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 90], x = L + 30 + a * (R - L - 60), y = 198 + b * 56, k = on(x, y); if (Math.hypot(x - 200, (y - 214) * 2) < 34) continue; light(x, y, 2.4 + c * 1.6, k > 0.5 ? GOLD : LAMP, lerp(0.55, 0.9, k)); if (k > 0.5) ring(x, y, 7 + c * 3, GOLD, 0.6 * k, 0.9); }
      me(200, 212, now, 1, 7.5); halo(200, 212, now, 1, 1.2);
    },
    walk({ s, now }) {
      sky(1); dawn(0.75 * ramp(s, 0, 7)); hills(150); g.fillStyle = '#141f3d'; g.fillRect(L, 150, R - L, 500); // 一条长路通到天边，天快亮了
      const Q = (t) => { const u = 1 - (1 - t) ** 2.1; return [276 + 26 * u + Math.sin(u * 5) * 7 * (1 - u), lerp(330, 150, u)]; }, A = [], B = []; for (let n = 0; n <= 44; n++) { const t = n / 44, [x, y] = Q(t), w = 1.5 + ((y - 150) / 180) * 62; A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#33406a'); path(A); ink(GOLD, 0.85, 1.4); path(B); ink(GOLD, 0.85, 1.4);
      for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n], y = 156 + b * b * 110, gx = L + a * (R - L), z = 0.4 + (y - 150) / 90, [rx] = Q(1 - (1 - (330 - y) / 180) ** (1 / 2.1)); if (Math.abs(gx - rx) < 12 + (y - 150) * 0.5) continue; for (const d of [-1, 0, 1]) seg(gx, y, gx + d * 3 * z, y - 8 * z, LEAF, 0.4, 0.9); }
      const k = lerp(0.12, 0.5, ramp(s, 0, 7.4)); for (let t = 0.02; t < k - 0.02; t += 0.022) { const [x, y] = Q(t); ell(x + (Math.round(t * 100) % 4 ? 2 : -2), y, 1 + (y - 150) * 0.022, 0.7 + (y - 150) * 0.011); fill(`rgba(${GOLD},0.9)`); } const [x, y] = Q(k); me(x, y - 6, now, 1, 6); halo(x, y - 6, now, 0.9, 0.9);
      // 路边的人：你拉我、我拉你，都想从对方那里得到什么；金光从中间走过去，谁也没拉住
      for (const c of [[[22, 246], [58, 238], [92, 250], [128, 240], [166, 251]], [[352, 240], [378, 252], [392, 234], [440, 246], [486, 238]]]) { c.forEach(([a, b], n) => { for (const m of [n + 1, n + 2]) if (c[m]) { const [e, f] = c[m]; thread(a, b, e, f, 1, RED, 0.85, 1.3, 6 + Math.sin(now * 2.4 + n + m) * 4); } }); c.forEach(([a, b], n) => light(a + Math.sin(now * 2.4 + n) * 1.6, b, 4, LAMP, 1)); }
      const go = ramp(s, 0, 7); rhino(lerp(46, 98, go), 212, 0.86, go * 12 + 0.4, 0.95, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
