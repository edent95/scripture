// 《创世记》第 38 章故事版的画面：犹大离家、三个儿子、守寡的他玛、路口蒙着面纱的人、印与绳子与杖、小山羊、三样信物、双胞胎手上的红线。
// 光的说法：犹大 橙（与第 37 章同色）；他的三个儿子 浅橙；他玛 玫瑰红；犹大的妻子 浅粉；朋友希拉 沙灰；别的人 米灰。
// 这一章的事只用光和物件带过：守寡的深色布、面纱、印、绳子、杖、小山羊、红线。生产那几刻只画一道布帘和两点新的光。
import { L, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { RND } from './genesis-36.js';
import { JUDAH, TEN, house37 } from './genesis-37.js';

const SON = '255,196,150', TAMAR = '248,120,160', WIFE = '250,214,226', FRIEND = '206,196,178', MIDWIFE = '196,226,206', RED = '232,52,58', LINEN = '236,226,206';

export const BEATS = [
  { at: '犹大离开兄弟们', set: 'leave', dur: 7, p: { on: 1 } },
  { at: '生了三个儿子', set: 'three', dur: 6.5, p: { on: 1 } },
  { at: '犹大给长子珥娶了妻子', set: 'er', dur: 7.5, p: { on: 1 } },
  { at: '给你哥哥留个后代', set: 'custom', dur: 7, p: { on: 1 } },
  { at: '俄南知道孩子不算自己的', set: 'onan', dur: 7, p: { on: 1 } },
  { at: '你回你父亲家里去守寡', set: 'widow', dur: 7.5, p: { on: 1 } },
  { at: '到给他剪羊毛的人那里', set: 'shear', dur: 7.5, p: { on: 1 } },
  { at: '她看见示拉已经长大了', set: 'grown', dur: 7, p: { on: 1 } },
  { at: '她脱下守寡穿的衣服', set: 'veiled', dur: 7.5, p: { on: 1 } },
  { at: '他不知道她是自己的儿媳', set: 'road', dur: 7.5, p: { on: 1 } },
  { at: '你的印、你系印的绳子', set: 'pledge', dur: 8, p: { on: 1 } },
  { at: '她起来走了，摘下面纱', set: 'gone', dur: 7.5, p: { on: 1 } },
  { at: '犹大托希拉送小山羊去', set: 'goat', dur: 7.5, p: { on: 1 } },
  { at: '东西就让她留着吧', set: 'keep', dur: 6.5, p: { on: 1 } },
  { at: '把她拉出来，烧死她', set: 'burn', dur: 7, p: { on: 1 } },
  { at: '派人把东西送到公公那里', set: 'whose', dur: 8, p: { on: 1 } },
  { at: '犹大认出来了', set: 'right', dur: 7.5, p: { on: 1 } },
  { at: '原来她肚子里是一对双胞胎', set: 'twins', dur: 6.5, p: { on: 1 } },
  { at: '拿一根红线系在他手上', set: 'thread', dur: 7.5, p: { on: 1 } },
  { at: '他刚把手缩回去', set: 'breach', dur: 7.5, p: { on: 1 } },
  { at: '手上系着红线的那个也出来了', set: 'both', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg } = K;
  const H = house37(K), { J, bro, camp, fire, garden, gone, haze, house, inside, longTent, mat, oak, see, shape, sheep, stone, sun, tent, walk, who, words } = H;
  const judah = (x, y, now, a = 1, r = 8) => who(JUDAH, x, y, now, a, r, 1), tamar = (x, y, now, a = 1, r = 7) => who(TAMAR, x, y, now, a, r, 1);
  const lad = (x, y, now, a = 1, r = 5) => { if (a <= 0.01) return; light(x, y, r, SON, a); ring(x, y, r * 1.7, SON, 0.6 * a, 1); };
  const wife = (x, y, now, a = 1) => { if (a > 0.01) { light(x, y, 5.6, WIFE, a); ring(x, y, 9.6, WIFE, 0.6 * a, 1); } };
  const friend = (x, y, now, a = 1) => { if (a > 0.01) { light(x, y, 5.6, FRIEND, a); ring(x, y, 9.6, FRIEND, 0.6 * a, 1); } };
  const disc = (x, y, r, a = 1) => { haze(x, y, r * 3.4, r * 3.4, 0.7 * a, '220,226,250'); ell(x, y, r, r); fill(`rgba(232,226,200,${a})`); for (const [u, v, w] of [[-0.3, -0.2, 0.2], [0.3, 0.25, 0.26], [0.1, -0.5, 0.12]]) { ell(x + u * r, y + v * r, w * r, w * r * 0.8); fill(`rgba(178,170,146,${0.6 * a})`); } };
  /** 山坡野地 */
  const land = (now, { y = 156, day = 0.6, soil = '#3f4438', skip = () => false } = {}) => { H.air(day, y + 40); hills(y, L, R, 0.9); H.ground(y, soil); garden(y, 286 - y, 1, now, skip, 0.7 + day * 0.2); };
  /** 搭在矮木架上的一块布。c 布色，edge 边色；守寡的深色布、别的布都用它 */
  const hung = (x, y, w, h, c, edge, a = 1, thin = 1) => see(a, () => { for (const e of [-1, 1]) seg(x + e * (w / 2 + 6), y - h - 6, x + e * (w / 2 + 8), y + 8, WOODC, 1, 2.6); seg(x - w / 2 - 11, y - h - 2, x + w / 2 + 11, y - h - 2, WOODC, 1, 2.8); const Q = () => { path([[x - w / 2, y - h - 3], ...Array.from({ length: 9 }, (_, n) => [x - w / 2 + (n * w) / 8, y - h - 3 + (n % 2)]), ...Array.from({ length: 9 }, (_, n) => [x + w / 2 - (n * w) / 8, y - (n % 2) * 4])]); g.closePath(); }; g.save(); g.globalAlpha *= thin; Q(); fill(c); g.restore(); for (let n = 1; n < 8; n++) { const u = x - w / 2 + (n * w) / 8; shape([[u, y - h], [u + 3 * Math.sin(n * 2), y - h / 2, u, y - (n % 2) * 4]]); ink(edge, 0.45, 1.1); } Q(); ink(edge, 1, 1.4); seg(x - w / 2, y - 9, x + w / 2, y - 9, edge, 0.7, 1.2); });
  /** 叠好的布：三层软软的折，前面看得见圆的折边 */
  const foldedCloth = (x, y, k, c, edge, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(k, k); ell(2, 1, 38, 6); fill('rgba(5,7,15,0.45)'); for (let n = 0; n < 3; n++) { const v = -n * 6, d = Math.sin(n * 2.3) * 3; shape([[-32 + d, v], [-39 + d, v - 3, -32 + d, v - 7], [-10, v - 9, 2 + d, v - 7], [18, v - 6, 32 + d, v - 8], [37 + d, v - 4, 31 + d, v + 1], [4, v + 3, -32 + d, v]]); g.closePath(); fill(c); ink(edge, 1, 1.2); for (const u of [14, 19]) seg(u + d, v - 7, u + d + 1.5, v + 1, c === '#2e2e39' ? edge : '158,84,62', 0.9, 2.2); for (let m = 0; m < 5; m++) seg(33 + d, v - 1 - m * 1.5, 41 + d, v - m * 1.7, edge, 0.9, 1); } shape([[-30, -20], [-24, -29, -4, -28], [18, -30, 30, -21], [10, -18, -30, -20]]); g.closePath(); fill(c); ink(edge, 1, 1.2); for (const u of [-14, 0, 14]) { shape([[u - 4, -20], [u, -24, u + 3, -28]]); ink(edge, 0.45, 1); } }));
  /** 面纱：一幅厚实的亚麻披布，横着展开挡在前面，光从布后面微微透出来。顶边中点在 (x, y)，w 宽 h 高，q 垂下来几成 */
  const gauze = (x, y, w, h, q, now, a = 1) => see(a, () => { if (q < 0.02) return; for (const e of [-1, 1]) seg(x + e * (w / 2 + 9), y - 12, x + e * (w / 2 + 11), y + h + 10, WOODC, 1, 2.8); seg(x - w / 2 - 15, y - 5, x + w / 2 + 15, y - 5, WOODC, 1, 2.8); for (let n = 0; n <= 6; n++) { const u = n / 6; seg(x + (u - 0.5) * w * 0.98, y - 5, x + (u - 0.5) * w * 0.98, y + Math.sin(u * Math.PI) * 8 + 2, '236,222,190', 0.9, 1.2); } const b = h * q, N = 10, sw = Math.sin(now * 0.9) * 1.5, top = (u) => y + Math.sin(u * Math.PI) * 8 + Math.abs(Math.sin(u * Math.PI * 3)) * 2, bot = (u) => y + b * (0.94 + 0.06 * Math.sin(u * 5 + 1)) + (Math.round(u * N) % 2 ? -3 : 2), X = (u, e = 0) => x + (u - 0.5) * w * (1 + e * 0.1) + e * sw;
    const Q = () => { g.beginPath(); g.moveTo(X(0), top(0)); for (let n = 1; n <= 12; n++) g.lineTo(X(n / 12), top(n / 12)); g.quadraticCurveTo(X(1) + 7, y + b * 0.5, X(1, 1), bot(1)); for (let n = N - 1; n >= 0; n--) g.quadraticCurveTo(X((n + 0.5) / N, 1), bot((n + 0.5) / N) + 3, X(n / N, 1), bot(n / N)); g.quadraticCurveTo(X(0) - 7, y + b * 0.5, X(0), top(0)); g.closePath(); };
    g.save(); g.translate(2, 4); Q(); fill('rgba(5,7,15,0.3)'); g.restore(); Q(); fill('rgba(206,190,160,0.88)'); g.save(); Q(); g.clip(); haze(x, y + h * 0.5, w * 0.42, h * 0.44, 1.1, '255,110,150'); for (let n = 1; n < 15; n++) { const u = n / 15 + Math.sin(n * 3) * 0.012; shape([[X(u), top(u) - 2], [X(u) + Math.sin(n * 2) * 4, y + b * 0.5, X(u, 1), bot(u) + 5]]); ink(n % 2 ? '96,78,60' : '255,246,224', n % 2 ? 0.5 : 0.45, n % 2 ? 2.2 : 1.2); } for (const [d, z] of [[11, 4], [18, 1.6]]) { path(Array.from({ length: N + 1 }, (_, n) => [X(n / N, 1), bot(n / N) - d])); ink('158,84,62', 0.95, z); } g.restore(); Q(); ink('255,246,224', 1, 1.5); for (let n = 0; n <= 20; n++) { const u = n / 20; seg(X(u, 1), bot(u), X(u, 1) + Math.sin(now + n) * 0.7, bot(u) + 6, '232,216,186', 0.95, 1.2); } });
  /** 伊拿印的入口：两座泥砖墩子夹着门洞，两边是矮墙，后面露出屋顶 */
  const gate = (x, y, z, lit = 0.4) => at(x, y, 0, () => { g.scale(z, z); for (const [u, w, h] of [[-128, 46, 48], [-70, 40, 58], [74, 44, 56], [132, 50, 46]]) house(u, -24, w, h, lit); const B = (x0, y0, w, h, c) => { g.beginPath(); g.rect(x0, y0, w, h); fill(c); g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); for (let r = 0; r * 7 < h; r++) { seg(x0, y0 + r * 7, x0 + w, y0 + r * 7, CLAY, 0.32, 0.8); for (let m = 0; m < w / 14 + 1; m++) seg(x0 + m * 14 + (r % 2) * 7, y0 + r * 7, x0 + m * 14 + (r % 2) * 7, y0 + r * 7 + 7, CLAY, 0.32, 0.8); } g.restore(); g.beginPath(); g.rect(x0, y0, w, h); ink(CLAY, 1, 1.4); }; B(-190, -36, 144, 36, '#5a4738'); B(46, -36, 144, 36, '#5a4738'); g.beginPath(); g.rect(-24, -66, 48, 66); fill('#15121a'); B(-50, -80, 28, 80, '#6b5442'); B(22, -80, 28, 80, '#6b5442'); g.beginPath(); g.rect(-54, -88, 108, 12); fill('#4a3526'); ink(WOODC, 1, 1.4); });
  /** 路：从左下往右上 */
  const road = (P) => { for (const d of [-1, 1]) { shape(P.map((q) => q.map((v, n) => (n % 2 ? v + d * 9 : v)))); ink(CLAY, 0.75, 1.4); } };
  /** 小山羊：短直角、垂耳、翘尾巴，头朝左。脚在 y */
  const kid = (x, y, k, t = 0, dir = -1) => at(x, y, 0, () => { g.scale(k * -dir, k); const sw = Math.sin(t) * 3; for (const [u, s] of [[-9, 1], [-6, -1], [8, -1], [11, 1]]) { path([[u, -14], [u + sw * s * 0.5, -7], [u + sw * s, 0]]); ink('122,92,70', 1, 2.8); } shape([[-13, -24], [0, -27, 12, -24], [18, -20, 14, -12], [2, -9, -11, -12], [-17, -18, -13, -24]]); g.closePath(); fill('#8a6a50'); ink('244,214,176', 1, 1.4); shape([[13, -23], [19, -27, 17, -32], [14, -29, 11, -25]]); g.closePath(); fill('#8a6a50'); ink('244,214,176', 1, 1.1); shape([[-11, -25], [-15, -31, -15, -36], [-21, -40, -27, -32], [-31, -28, -28, -26], [-22, -26, -18, -21], [-14, -20, -11, -25]]); g.closePath(); fill('#8a6a50'); ink('244,214,176', 1, 1.4); for (const u of [0, 4]) { shape([[-19 + u, -37], [-18 + u, -43, -14 + u, -46]]); ink('232,216,190', 1, 2); } shape([[-15, -35], [-9, -34, -9, -28], [-14, -29, -16, -33]]); g.closePath(); fill('#6a4e3a'); ink('244,214,176', 0.9, 1); ell(-23, -33, 1.1, 1.1); fill('#14100f'); });
  /** 印：刻了花纹的小石柱，横放，中间穿着绳子。中心在 (x, y)，约 52 长 24 粗 */
  const seal = (x, y, k, a = 1) => see(a, () => at(x, y, -0.12, () => { g.scale(k * 0.8, k * 1.04); const Q = () => { path([[-26, -12], [26, -12]]); g.quadraticCurveTo(33, 0, 26, 12); g.quadraticCurveTo(0, 17, -26, 12); g.quadraticCurveTo(-33, 0, -26, -12); g.quadraticCurveTo(0, -17, 26, -12); g.closePath(); }; ell(2, 15, 32, 5); fill('rgba(5,7,15,0.45)'); Q(); fill('#3a5876'); g.save(); Q(); g.clip();  const N = '224,238,255'; shape([[-14, 7], [-13, -2, -8, -3], [-2, -4, 2, -3], [5, -8, 9, -6], [6, -2, 3, 1], [2, 4, 3, 7]]); ink(N, 1, 1.4); seg(-9, 0, -10, 7, N, 1, 1.2); seg(-1, 0, -1, 7, N, 1, 1.2); shape([[8, -7], [13, -10, 12, -4]]); ink(N, 1, 1.1); seg(14, 8, 14, -4, N, 1, 1.2); for (const e of [-1, 1]) for (const v of [-4, 0]) seg(14, v + 2, 14 + e * 3.4, v - 2, N, 0.9, 1); g.restore(); Q(); ink('214,232,255', 1, 1.6); ell(27, 0, 4, 10); fill('#27486c'); ink('214,232,255', 1, 1.1); ell(27, 0, 1.6, 2.6); fill('#0c1020'); }));
  /** 系印的绳子：搓成的两股，打一个结，散在印旁边 */
  const cordPath = (x, y, k) => [[x, y], [x + 26 * k, y - 26 * k, x + 58 * k, y - 8 * k], [x + 78 * k, y + 6 * k, x + 58 * k, y + 18 * k], [x + 34 * k, y + 28 * k, x + 8 * k, y + 22 * k], [x - 24 * k, y + 16 * k, x - 48 * k, y + 24 * k]];
  const cord = (x, y, k, a = 1) => see(a, () => { shape(cordPath(x, y, k)); ink('88,40,30', 1, 5.4 * k); shape(cordPath(x, y, k)); ink('214,128,76', 1, 3.6 * k); g.save(); g.setLineDash?.([2.4 * k, 3.4 * k]); shape(cordPath(x, y, k)); ink('255,220,170', 1, 1.5 * k); g.setLineDash?.([]); g.restore(); for (let n = -1; n <= 1; n++) seg(x - 48 * k, y + 24 * k, x - 60 * k, y + (26 + n * 5) * k, '214,128,76', 1, 1.6 * k); });
  /** 杖：长木杖，杖头刻成一朵石榴花，杆上缠几圈皮条。杖脚在 (x, y)，长约 150，t 倾斜 */
  const rod = (x, y, k, t = 0, a = 1) => see(a, () => at(x, y, t, () => { g.scale(k, k); seg(0, 0, 1, -132, '58,38,24', 1, 8); seg(0, 0, 1, -132, '184,132,82', 1, 5); seg(-1, -2, 0, -130, '240,200,146', 0.8, 1.3); for (let n = 0; n < 5; n++) seg(-3.4, -88 - n * 4.6, 4.4, -91 - n * 4.6, '92,48,34', 1, 2.2); ell(1, -141, 9.4, 10); fill('#a87444'); ink('246,212,160', 1, 1.6); for (const e of [-1, 0, 1]) { path([[1 + e * 4 - 2.4, -149], [1 + e * 6.4, -158], [1 + e * 4 + 2.4, -149]]); g.closePath(); fill('#a87444'); ink('246,212,160', 1, 1.2); } for (const v of [-145, -138]) seg(-7, v, 9, v + 1, '92,48,34', 0.9, 1.2); }));
  /** 三样信物摆在一起。q 三样各到了几成 */
  const three = (x, y, k, q = [1, 1, 1]) => { rod(x - 58 * k, y + 34 * k, k * 0.98, 1.36, q[2]); cord(x - 32 * k, y + 4 * k, k, q[1]); seal(x - 60 * k, y + 2 * k, k, q[0]); };
  /** 生产那几刻：帐篷里横着一根木杆，挂一幅厚布，把里面隔开。x 到 x+w；right / left 两边各被掀开几成（布边往里收、往上卷） */
  const curtain = (x, y, w, h, right = 0, left = 0) => { for (const [c, z] of [['60,42,28', 3.6], ['214,176,120', 1.8]]) seg(L - 20, y - h - 1, R + 20, y - h - 1, c, 1, z); const X0 = x + w * 0.3 * left, X1 = x + w - w * 0.3 * right, Y0 = y - h * 0.32 * left, Y1 = y - h * 0.32 * right; const Q = () => { g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + 2, y - h * 0.5, X0, Y0); const M = 10; for (let n = 1; n <= M; n++) { const u = n / M, v = (n - 0.5) / M, Y = (t) => y - h * 0.32 * (left * (1 - cl(t * 2.4)) ** 2 + right * cl(t * 2.4 - 1.4) ** 2); g.quadraticCurveTo(lerp(X0, X1, v), Y(v) + 5, lerp(X0, X1, u), n === M ? Y1 : Y(u)); } g.quadraticCurveTo(x + w - 2, y - h * 0.5, x + w, y - h); g.closePath(); }; Q(); fill('#4a4038'); g.save(); Q(); g.clip(); for (let n = 1; n < 22; n++) { const u = n / 22 + Math.sin(n * 2.7) * 0.02; shape([[x + w * u, y - h], [lerp(x + w * u, lerp(X0, X1, u), 0.3), y - h * 0.5, lerp(X0, X1, u), y + 6]]); ink(n % 2 ? '16,12,14' : '214,186,146', n % 2 ? 0.5 : 0.32, n % 2 ? 3 : 1.1); } seg(x, y - h * 0.12, x + w, y - h * 0.12, '168,96,66', 0.8, 2.4); g.restore(); Q(); ink('224,196,156', 1, 1.6); const F = Array.from({ length: 9 }, (_, n) => [x - 2 + (n * (w + 4)) / 8, y - h + 24 + Math.sin(n * 1.9) * 3 + n]); path([[x - 2, y - h - 2], [x + w + 2, y - h - 2], ...F.reverse()]); g.closePath(); fill('#5a4e44'); ink('224,196,156', 1, 1.4); for (let n = 0; n < 26; n++) seg(x + (n * w) / 25, y - h + 23 + Math.sin(n * 0.6) * 3 + n * 0.3, x + (n * w) / 25 + Math.sin(n) * 1.5, y - h + 29 + Math.sin(n * 0.6) * 3 + n * 0.3, '224,196,156', 0.8, 1); };
  /** 红线：绕着一点光系了一圈，打一个结，两头垂着 */
  const tied = (x, y, r, a = 1, q = 1) => see(a, () => { for (const [c, w] of [['80,10,18', 3.4], [RED, 2]]) { shape([[x - r * 0.75, y + r * 0.1], [x - r * 0.4, y + r * 0.85, x + r * 0.5, y + r * 0.8], [x + r * (0.5 + q * 0.9), y + r * 0.72, x + r * (0.5 + q * 1.5), y + r * 1.25], [x + r * (0.5 + q * 2.1), y + r * 1.75, x + r * (0.5 + q * 2.9), y + r * 1.2]]); ink(c, 1, w); } });
  const crib = (x, y, k, lit) => { H.cradle(x, y, k, lit); shape([[x - 20 * k, y - 15 * k], [x - 6 * k, y - 20 * k, x + 8 * k, y - 15 * k], [x + 10 * k, y - 6 * k, x + 7 * k, y - 2 * k], [x - 4 * k, y + 1 * k, x - 15 * k, y - 3 * k], [x - 19 * k, y - 8 * k, x - 20 * k, y - 15 * k]]); g.closePath(); fill('#d9c9a6'); ink('255,246,224', 1, 1.2); for (const v of [6, 9]) seg(x - 17 * k, y - v * k, x + 8 * k, y - v * k, '158,84,62', 0.8, 1.2); for (const e of [-1, 1]) { shape([[x + e * 25 * k, y - 12 * k], [x + e * 30 * k, y - 34 * k, x, y - 36 * k]]); ink(WOODC, 1, 2); } };
  const child = (x, y, now, a = 1, r = 6) => { haze(x, y, r * 5, r * 4.4, 0.9 * a, '255,226,170'); light(x, y, r * (1 + 0.06 * Math.sin(now * 3)), '255,232,184', a); };

  const all = {
    leave({ now, p }) {
      // 傍晚的高地上，哥哥们围着火；橙光独自沿坡往左下走，走到谷里一座小城旁边，希拉的光出来迎他
      const k = p.on, q = ease(cl(k * 1.25)); land(now, { y: 132, day: 0.4, skip: (x, u) => x > 210 || u > 0.3 }); shape([[R + 40, 128], [360, 126, 300, 146], [262, 172, 214, 178]]); g.lineTo(214, 190); g.lineTo(R + 40, 200); g.closePath(); fill('#4a443a'); ink(CLAY, 0.9, 1.4); tent(382, 142, 0.9); fire(322, 156, 0.6, now); TEN.forEach(([dx, dy], n) => { if (n !== 3) bro(n, 276 + dx * 0.62, 160 + dy * 0.8, now, 0.9, 0.7); }); for (const [u, w, h] of [[-96, 50, 40], [-44, 44, 48], [10, 46, 42], [64, 44, 36]]) house(u, 214, w, h, 0.7); house(24, 240, 60, 42, 0.8); friend(80, 244, now); const x = lerp(270, 112, q), y = lerp(174, 236, q ** 1.2); walk(270, 178, x, y, 1, CLAY, 1); judah(x, y, now);
    },
    three({ now, p }) {
      // 大帐前，橙光和浅粉的光靠在一起；三个孩子的光一个接一个亮起，先大后小
      const k = p.on; camp(now, { day: 0.55, y: 150 }); oak(48, 188, 104, now, 0); longTent(218, 206, 230, { door: 0 }); wife(lerp(330, 232, ease(cl(k * 2.4))), 216, now); judah(202, 214, now); [[132, 246, 6.4], [212, 256, 5.4], [288, 246, 4.4]].forEach(([x, y, r], n) => { const a = ease(cl(k * 3.4 - 1 - n * 0.7)); lad(lerp(216, x, a), lerp(218, y, a), now, cl(a * 2), r); });
    },
    er({ now, p }) {
      // 玫瑰色的光走来，站到长子身边；然后长子那点光慢慢灭了，只剩一圈灰，她一个人留在帐前
      const k = p.on, a = ease(cl(k * 2.2)), d = ramp(k, 0.5, 0.85); camp(now, { day: 0.4 * (1 - d) + 0.1, y: 156, night: d > 0.5 ? 0 : 0 }); longTent(200, 212, 220, { door: 0, lit: 1 - 0.6 * d }); walk(400, 246, lerp(400, 236, a), 244, 1, CLAY); judah(56, 220, now, 1, 7.4); lad(84, 238, now, 1, 5.4); lad(64, 252, now, 1, 4.4); if (d < 1) lad(172, 240, now, 1 - d, 6.6); if (d > 0) { ring(172, 240, 9, '150,150,164', d, 1.4); for (let n = 0; n < 6; n++) { const t = (now * 0.12 + n / 6) % 1; ell(172 + Math.sin(n * 2 + t * 4) * 6, 236 - t * 46, 2 + t * 3, 2 + t * 3); fill(`rgba(170,170,186,${0.3 * d * (1 - t)})`); } } tamar(lerp(396, 206, a), 240, now);
    },
    custom({ now, p }) {
      // 犹大把二儿子的光送到她身边；她跟前一只空摇篮，微微亮着，等一个算在哥哥名下的孩子
      const k = p.on, a = ease(cl(k * 1.5)); camp(now, { day: 0.5, y: 142, far: 0 }); longTent(306, 192, 170, { door: 0 }); ring(lerp(318, 300, ramp(k, 0.4, 0.9)), 236, 8.6, '190,190,206', 1, 1.6); crib(352, 268, 1.2, 0.7 * ramp(k, 0.4, 0.9)); tamar(250, 212, now); judah(lerp(60, 82, a), 218, now); words(100, 218, 170, 220, now, JUDAH, ramp(k, 0.05, 0.2) * (1 - ramp(k, 0.6, 0.9)), 12); lad(lerp(110, 206, a), lerp(234, 220, a), now, 1, 6.2); lad(48, 248, now, 1, 4.4);
    },
    onan({ now, p }) {
      // 夜里。二儿子转身走开，把摇篮晾在一边，摇篮里的亮熄掉；走出几步，他那点光也灭了
      const k = p.on, a = ease(cl(k * 1.7)), d = ramp(k, 0.6, 0.92); camp(now, { night: 1, y: 150, far: 0 }); disc(74, 60, 13); longTent(292, 206, 190, { door: 0, lit: 0.7 - 0.5 * k }); ring(352, 226, 8, '150,150,164', 1, 1.4); crib(238, 262, 1.3, 0.7 * (1 - a)); tamar(280, 224, now, 1, lerp(7, 6, k)); const x = lerp(240, 124, a); walk(236, 236, x, 238, 1, CLAY); if (d < 1) lad(x, 236, now, 1 - d, 6.2); if (d > 0) ring(124, 236, 8.6, '150,150,164', d, 1.4);
    },
    widow({ now, p }) {
      // 她沿路走回父亲家；门边的木架上，一幅深色的布垂下来。左边远处，犹大把最小的一点光留在自己身边
      const k = p.on, a = ease(cl(k * 1.5)), h = ramp(k, 0.55, 0.9); land(now, { y: 150, day: 0.32, skip: (x, u) => u > 0.55 && x < 330 }); tent(20, 184, 1.1); judah(34, 204, now, 1, 6.6); lad(56, 212, now, 1, 3.8); for (const x of [2, 14]) ring(x, 220, 5, '150,150,164', 0.9, 1.1); road([[60, 236], [140, 252, 210, 238], [260, 226, 296, 230]]); house(330, 214, 104, 76, 0.75); house(424, 214, 70, 58, 0.6); hung(262, 246, 44, 46 * Math.max(0.05, h), '#23232c', '150,152,176', h); const x = lerp(90, 312, a); walk(78, 238, x, 232, 1, CLAY); tamar(x, 230, now, 1, lerp(7, 6, h));
    },
    shear({ now, p }) {
      // 亭拿的羊圈：羊一只只剪过，毛堆越来越高；犹大和希拉从左边走来
      const k = p.on, a = ease(cl(k * 1.4)); land(now, { y: 142, day: 0.85, skip: (x, u) => u > 0.25 }); sun(56, 62, 13, now); path([[196, 176], [420, 170]]); ink(WOODC, 0, 0); for (let n = 0; n < 24; n++) stone(196 + n * 13, 174 + Math.sin(n) * 1.5, 1.05); const S = [[214, 206], [252, 196], [292, 208], [332, 196], [374, 206], [240, 232], [420, 220], [460, 204]]; S.forEach(([x, y], n) => { const cut = cl(k * 1.3 * S.length - n); if (cut < 0.5) sheep(x, y, 0.95, n, 0); else { at(x, y, 0, () => { g.scale(0.84, 0.84); sheep(0, 0, 0.72, n, 0); }); } }); const F = 16 * cl(k * 1.2); for (let n = 0; n < F; n++) { const r = n < 7 ? 0 : n < 12 ? 1 : n < 15 ? 2 : 3, i = n - [0, 7, 12, 15][r], m = [7, 5, 3, 1][r], x = 318 + (i - (m - 1) / 2) * 17, y = 262 - r * 11; shape([[x - 11, y + 3], [x - 14, y - 6, x - 5, y - 8], [x, y - 13, x + 6, y - 8], [x + 14, y - 6, x + 11, y + 3], [x, y + 8, x - 11, y + 3]]); g.closePath(); fill('#e6e4da'); ink('150,156,180', 1, 1.1); shape([[x - 5, y - 1], [x - 1, y - 6, x + 3, y - 2], [x + 4, y + 2, x, y + 2]]); ink('150,156,180', 0.8, 0.9); } for (const [x, y] of [[272, 222], [350, 222], [394, 236]]) light(x, y, 4.8, FRIEND, 1); const x = lerp(-30, 128, a); walk(-60, 252, x, 246, 1, CLAY); friend(x - 34, 252, now); judah(x, 242, now);
    },
    grown({ now, p }) {
      // 她在父亲家门口望过去：路那头，最小的那点光已经长得和哥哥们当年一样大，旁边却空着
      const k = p.on, a = ease(k); land(now, { y: 148, day: 0.5, skip: (x, u) => u > 0.4 }); house(58, 214, 110, 78, 0.6); hung(140, 236, 40, 46, '#23232c', '150,152,176'); tamar(84, 232, now, 1, 6.4); tent(330, 196, 1.7); haze(322, 224, 60 * a, 40 * a, a, SON); lad(322, 224, now, 1, lerp(2.8, 9, a)); see(ramp(k, 0.45, 0.8), () => { g.setLineDash?.([4, 4]); ring(286, 230, 11, TAMAR, 1, 1.6); g.setLineDash?.([]); }); for (let n = 0; n < 13; n++) { const u = n / 12; ell(lerp(106, 268, u), 238 - Math.sin(u * Math.PI) * 10, 1.8, 1.3); fill(`rgba(${TAMAR},${0.8 * cl(k * 2.4 - u)})`); }
    },
    veiled({ now, p }) {
      // 近处：守寡的深色布叠好放在地上；一幅薄薄的亚麻从上面垂下来，把玫瑰色的光遮在后面。身后是伊拿印的入口
      const k = p.on, a = ramp(k, 0.02, 0.3), q = ease(ramp(k, 0.3, 0.92)); land(now, { y: 150, day: 0.6, skip: (x, u) => u > 0.2 && x > 60 }); gate(292, 214, 1.12); road([[-120, 262], [60, 276, 200, 264], [330, 250, R, 262]]); foldedCloth(76, 254, 1.15, '#2e2e39', '160,162,188', a); hung(76, 238, 54, 60 * (1 - a) + 2, '#23232c', '150,152,176', 1 - a); for (const [x, y, w] of [[150, 246, 1.5], [178, 248, 1.7], [205, 246, 1.4]]) stone(x, y, w); haze(178, 212, 54, 46, 0.8, TAMAR); tamar(178, 214, now, 1, 8.6); gauze(178, 176, 104, 68, q, now);
    },
    road({ now, p }) {
      // 橙光从左边路上走来，拐到路边，停在面纱前；两边的话一来一往。她的光在纱后面，他认不出
      const k = p.on, a = ease(cl(k * 1.7)); land(now, { y: 148, day: 0.75, skip: (x, u) => u > 0.2 }); gate(322, 212, 0.96); road([[-120, 256], [40, 270, 160, 262], [300, 250, R, 262]]); for (const [x, y, w] of [[232, 246, 1.4], [258, 248, 1.6], [284, 246, 1.4]]) stone(x, y, w); tamar(258, 214, now, 0.8, 7.6); gauze(258, 180, 98, 64, 1, now); friend(lerp(-60, 20, a), 252, now); const x = lerp(-30, 160, a); walk(-60, 268, x, 244, 1, CLAY); judah(x, 232, now, 1, 8.4); words(178, 228, 222, 218, now, JUDAH, ramp(k, 0.45, 0.6), 9); words(222, 204, 178, 212, now + 1, TAMAR, ramp(k, 0.6, 0.75), 9);
    },
    pledge({ now, p }) {
      // 近看：地上一张草席，印、绳子、杖一样一样从橙光那边移过来，放到面纱这边
      const k = p.on; land(now, { y: 104, day: 0.3, soil: '#33342f', skip: () => true }); mat([[84, 148], [320, 148], [366, 274], [38, 274]]); haze(206, 214, 150, 62, 0.7 * k, '255,214,150'); const q = [0, 1, 2].map((n) => ease(cl(k * 3.1 - n * 0.95))); for (const [n, f] of [[2, (d) => rod(116 - d, 262, 1.18, 1.32, cl(q[2] * 3))], [1, (d) => cord(212 - d, 196, 1.24, cl(q[1] * 3))], [0, (d) => seal(178 - d, 194, 1.35, cl(q[0] * 3))]]) f((1 - q[n]) * 190); judah(14, 190, now, 1, 9); tamar(372, 172, now, 0.8, 7.6); gauze(368, 138, 84, 64, 1, now);
    },
    gone({ now, p }) {
      // 夜过去，天亮。路口空了，石头上搭着摘下的面纱；她又披上深色，带着三样东西走远，光里多了很小的一点亮
      const k = p.on, a = ease(k); H.air(0.1 + 0.55 * a, 190); K.stars?.(); hills(148, L, R, 0.9); H.ground(148, '#383d36'); garden(148, 138, 1, now, (x, u) => u > 0.2, 0.7); disc(lerp(90, 30, a), lerp(50, 120, a), 13, 1 - a); gate(96, 208, 0.86, 0.3); road([[-120, 262], [80, 272, 200, 258], [320, 242, R, 236]]); for (const [x, y, w] of [[60, 246, 1.4], [86, 248, 1.6], [112, 246, 1.4]]) stone(x, y, w); { const u = ramp(k, 0.1, 0.45); if (u < 1) gauze(86, lerp(184, 222, u), 92 - 20 * u, lerp(62, 18, u), 1, now, 1 - ramp(u, 0.7, 1)); foldedCloth(86, 246, 0.95, '#c4b494', '255,246,224', ramp(u, 0.7, 1)); } const x = lerp(128, 330, a); walk(112, 256, x, 246, 1, CLAY); haze(x, 230, 30, 26, 1, '18,18,26'); tamar(x, 230, now, 1, 8.4); const b = ramp(k, 0.45, 0.8); light(x, 230, 3, '255,240,200', b); rod(x + 24, 250, 0.36, 0.16); seal(x + 12, 250, 0.3); hung(382, 236, 40, 46, '#23232c', '150,152,176', ramp(k, 0.5, 0.8));
    },
    goat({ now, p }) {
      // 希拉牵着一只小山羊走到路口。石头上没有人；他在门前来回问，门里的几点光都说没有
      const k = p.on, a = ease(cl(k * 1.1)); land(now, { y: 148, day: 0.9, skip: (x, u) => u > 0.2 }); gate(300, 212, 1.05); road([[-120, 262], [80, 274, 200, 262], [320, 250, R, 262]]); for (const [x, y, w] of [[200, 246, 1.4], [226, 248, 1.6], [252, 246, 1.4]]) stone(x, y, w); see(0.9, () => { g.setLineDash?.([4, 5]); ring(226, 226, 12, TAMAR, 0.8 * ramp(k, 0.4, 0.7), 1.4); g.setLineDash?.([]); }); for (const [x, y] of [[292, 226], [312, 232], [332, 224]]) light(x, y, 4.6, '222,210,190', 1); const x = lerp(-10, 164, a) + 0; walk(-60, 262, x, 250, 1, CLAY); kid(x - 52, 262, 1.35, a < 0.98 ? now * 5 : 0, 1); H.rope(x - 20, 226, x - 4, 234, 6); friend(x, 236, now); words(186, 232, 274, 228, now, FRIEND, ramp(k, 0.8, 0.92), 12);
    },
    keep({ now, p }) {
      // 羊圈边，小山羊原样牵回来了，挨到橙光跟前。上头想着那三样东西，越飘越远、越淡
      const k = p.on, a = ease(cl(k * 1.6)); land(now, { y: 160, day: 0.45, skip: (x, u) => u > 0.2 }); for (let n = 0; n < 12; n++) stone(-60 + n * 13, 184 + Math.sin(n), 1.05); sheep(10, 214, 0.9, 1); sheep(56, 206, 0.9, 2); sheep(-60, 210, 0.9, 4); const x = lerp(400, 254, a); walk(400, 256, x, 254, 1, CLAY); kid(x - 40, 262, 1.35, a < 0.98 ? now * 5 : 0, -1); H.rope(x - 58, 236, x + 2, 240, 8); friend(x + 6, 238, now); judah(134, 234, now, 1, 8.4); H.memory(lerp(196, 262, k), lerp(96, 78, k), 118, 60, 1 - 0.6 * k, () => three(lerp(216, 282, k), lerp(98, 80, k), lerp(0.95, 0.66, k)));
    },
    burn({ now, p }) {
      // 三个月过去：月亮圆缺三回。左边柴堆点着了火；她从家门里被一群人带出来，往火那边走
      const k = p.on, a = ease(ramp(k, 0.3, 1)); camp(now, { night: 1, y: 152, far: 0 }); for (let n = 0; n < 3; n++) { const a = cl(k * 5 - n), x = 118 + n * 82, y = 66 - (n === 1 ? 18 : 0); disc(x, y, 12, a * (k * 5 > n + 1.6 && n < 2 ? 0.45 : 1)); if (n < 2) { const u = x + 41, v = 50, c = cl(k * 5 - n - 0.5); g.beginPath(); for (let m = 0; m <= 14; m++) { const t = Math.PI * (0.5 + m / 14); g.lineTo(u + Math.cos(t) * 11, v + Math.sin(t) * 11); } for (let m = 14; m >= 0; m--) { const t = Math.PI * (0.5 + m / 14); g.lineTo(u + Math.cos(t) * 5, v + Math.sin(t) * 11); } g.closePath(); fill(`rgba(232,226,200,${0.5 * c})`); } } house(362, 212, 104, 76, 0.7); hung(292, 214, 34, 40, '#23232c', '150,152,176'); for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - r; n++) { const x = 76 + (n - (4 - r) / 2) * 25, y = 252 - r * 9; seg(x - 16, y, x + 16, y - 3, '52,32,22', 1, 8); seg(x - 16, y, x + 16, y - 3, '150,104,64', 1, 5); } fire(76, 226, 0.4 + 1.5 * ease(cl(k * 1.4)), now); haze(76, 210, 120 * k, 90 * k, k, '255,130,60'); judah(24, 206, now, 1, 9); words(42, 206, 210, 226, now, JUDAH, 1 - ramp(k, 0.55, 0.8), 18); const x = lerp(346, 214, a); walk(346, 246, x, 246, 1, CLAY); tamar(x, 232, now, 1, 7.6); light(x, 232, 2.8, '255,240,200', 1); for (const [dx, dy] of [[24, -6], [44, 4], [66, -8], [88, 2], [110, -5]]) light(x + dx, 232 + dy, 4.4, '222,210,190', 1);
    },
    whose({ now, p }) {
      // 印、绳子、杖送到犹大面前，一样一样在火光里看清楚；她远远站在后面
      const k = p.on, a = ease(cl(k * 1.5)); land(now, { y: 106, day: 0.06, soil: '#2d2b2b', skip: () => true }); K.sky?.(0.7); hills(106, L, R, 0.5); H.ground(106, '#2d2b2b'); fire(20, 136, 1, now); tamar(360, 132, now, 1, 5.4); light(360, 132, 2, '255,240,200', 1); for (const [x, y] of [[380, 128], [394, 134], [410, 127], [426, 133]]) light(x, y, 3.4, '222,210,190', 0.9); for (let n = 0; n < 12; n++) { const u = n / 11; ell(lerp(344, 270, u), lerp(146, 184, u), 1.6 + u, 1 + u * 0.6); fill(`rgba(${TAMAR},${0.8 * cl(a * 1.4 - u * 0.4)})`); } haze(230, 218, 170 * a, 76 * a, 1.2 * a, '255,206,140'); const q = [0, 0.22, 0.44].map((d) => ease(cl(k * 1.9 - d))); rod(136 + (1 - q[2]) * 150, 268 - (1 - q[2]) * 60, 1.3 * lerp(0.4, 1, q[2]), 1.34, cl(q[2] * 3)); cord(238 + (1 - q[1]) * 80, 200 - (1 - q[1]) * 40, 1.4 * lerp(0.4, 1, q[1]), cl(q[1] * 3)); seal(200 + (1 - q[0]) * 110, 198 - (1 - q[0]) * 44, 1.55 * lerp(0.4, 1, q[0]), cl(q[0] * 3)); judah(56, 214, now, 1, 9);
    },
    right({ now, p }) {
      // 三样东西摆在两人中间。橙光低下去、变小；火熄成一缕烟，围着她的人散开，她的光亮起来
      const k = p.on, a = ease(cl(k * 1.3)); camp(now, { day: 0.05 + 0.5 * a, y: 146, far: 0 }); house(384, 206, 90, 70, 0.7); for (let n = 0; n < 5; n++) { const x = 40 + (n - 2) * 17; seg(x - 12, 204 - (n % 2) * 6, x + 12, 201 - (n % 2) * 6, '96,66,46', 1, 4.6); } if (a < 0.96) fire(40, 194, 1.2 * (1 - a), now); for (let n = 0; n < 9; n++) { const t = (now * 0.1 + n / 9) % 1; ell(40 + Math.sin(t * 6 + n) * 9 * t, 190 - t * 78, 4 + t * 10, 3 + t * 7); fill(`rgba(180,184,200,${0.24 * a * (1 - t)})`); } three(214, 236, 0.86); judah(lerp(112, 96, a), lerp(214, 246, a), now, 1, lerp(9, 5.6, a)); haze(306, 218, 84 * a, 58 * a, 1.2 * a, TAMAR); tamar(306, 220, now, 1, lerp(6, 10, a)); light(306, 220, 3, '255,240,200', 1); for (const [dx, dy] of [[24, -6], [44, 4], [66, -8], [88, 2], [110, -5]]) light(306 + dx * (1 + 1.6 * a), 220 + dy, 4.2, '222,210,190', 1 - 0.8 * a);
    },
    twins({ now, p }) {
      // 帐篷里，灯下，挂布收在一边。玫瑰色的光中间，那一点小亮分成了两点
      const k = p.on, a = ease(ramp(k, 0.3, 0.9)); inside(now, 0.8); curtain(-60, 214, 130, 160); J.lamp(330, 176, 0.9, now, 1); haze(200, 186, 130, 74, 0.9, TAMAR); tamar(200, 158, now, 1, 9); child(200 - 46 * a, 206 + 6 * a, now, 1, 6.4); child(200 + 42 * a, 206 - 3 * a, now, 1, 6.4); foldedCloth(110, 252, 0.8, '#c4b494', '255,246,224'); H.bowl(292, 256, 40, '#5a86a8', 1); const m = lerp(370, 330, ease(cl(k * 2))); light(m, 232, 6, MIDWIFE, 1); ring(m, 232, 10, MIDWIFE, 0.7, 1);
    },
    thread({ now, p }) {
      // 挂布垂下来了，母亲的光在后面。布的右边先探出一点小光；接生妇人的浅绿光靠过来，一根红线绕上去、系住
      const k = p.on, o = ease(cl(k * 2.6)), q = ease(ramp(k, 0.45, 0.92)), X = lerp(196, 262, o), Y = 214; inside(now, 0.8); J.lamp(372, 176, 0.9, now, 1); haze(130, 160, 130, 100, 1, TAMAR); child(X, Y, now, o, 8.4); curtain(20, 246, 210, 196); haze(125, 170, 70, 56, 0.6, TAMAR); const t = Math.PI * (0.5 + 2 * q), T = () => shape([[X + Math.cos(t) * 14, Y + Math.sin(t) * 7], [310, 240 - 14 * q, 342, 222]]), v = cl(k * 4 - 1.2); if (q < 0.98) { T(); ink('80,10,18', v, 3.6); T(); ink(RED, v, 2.2); } tied(X, Y, 14, q > 0.01 ? 1 : 0, q); const m = lerp(390, 346, o); light(m, 222, 7, MIDWIFE, 1); ring(m, 222, 12, MIDWIFE, 0.7, 1);
    },
    breach({ now, p }) {
      // 系着红线的那点光缩回挂布后面；另一点光从左边一头冲出来，把布整个掀开了一边
      const k = p.on, b = ease(ramp(k, 0, 0.34)), o = ease(ramp(k, 0.36, 0.8)); inside(now, 0.8); J.lamp(372, 176, 0.9, now, 1); haze(130, 160, 130, 100, 1 + 0.4 * o, TAMAR); child(lerp(262, 190, b), 214, now, 1 - b, 8.4); tied(lerp(262, 190, b), 214, 14, 1 - ramp(b, 0.8, 1)); curtain(20, 246, 210, 196, 0, o * 1.15); haze(125, 170, 70, 56, 0.6, TAMAR); if (o > 0) { const x = lerp(96, 40, o), y = lerp(196, 240, o); for (let n = 0; n < 9; n++) { const t = -Math.PI * (0.0 + n * 0.11), z = Math.sin(o * Math.PI); seg(x + Math.cos(t) * 22, y + Math.sin(t) * 22, x + Math.cos(t) * (22 + 26 * z), y + Math.sin(t) * (22 + 26 * z), '255,232,184', z, 1.8); } child(x, y, now, cl(o * 4), 10); } light(lerp(346, 300, o), 228, 7, MIDWIFE, 1); ring(lerp(346, 300, o), 228, 12, MIDWIFE, 0.7, 1);
    },
    both({ now, p }) {
      // 挂布收到一边。系红线的那点光也出来了，两个孩子并排在母亲跟前，红线在其中一个上头
      const k = p.on, o = ease(cl(k * 1.4)); inside(now, 1); J.lamp(352, 176, 0.9, now, 1); haze(210, 190, 130, 90, 1.1 + 0.4 * k, TAMAR); tamar(210, 184, now, 1, 10); child(268, 238, now, 1, 9.4); const x = lerp(56, 158, o), y = lerp(204, 236, o) + Math.sin(o * Math.PI) * 20; child(x, y, now, cl(o * 5), 9.4); tied(x, y, 15, cl(o * 5)); curtain(-60, 214, 130, 160); light(330, 222, 6.4, MIDWIFE, 1); ring(330, 222, 11, MIDWIFE, 0.7, 1);
    },
  };
  // 每一刻按自己的秒数慢慢演，不在头三秒就演完
  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (o) => f({ ...o, p: { on: 1 - (1 - cl(o.s / (o.B.dur * 0.86))) ** 1.7 } })]));
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
