// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 27 章故事版的画面：以撒看不见了、利百加听见、哥哥的衣服和羊羔的皮、雅各冒充以扫得了祝福、以扫晚一步回来、逃往哈兰。
// 光的说法（第 27 章起，第 28–36 章从这里拿）：雅各 金带一圈光圈，以扫 红，以撒 蓝白带两道光圈（看不见以后光圈散开、发糊），利百加 淡粉，拉班 橙，利亚 淡紫，拉结 淡粉（偏玫红一点），使女和别的人 小的蓝白光。
// 谁在骗谁：雅各的光从头到尾是金的，只在旁边摊着一件红条纹的衣服、两张羊羔皮；衣服和皮不套在光上，免得像人。
// 祝福 = 一条蓝白的光带，从以撒出来。
//
// 公用布景 jacobHouse(K) 的用法：const J = jacobHouse(K)，里面有第 17、18 章 abraham、plain 的全部（长帐、小帐、橡树、羊、火、陶碗、饼、房子……），再加：
//   人   jac / esau / rebekah / laban / leah / rachel (x, y, now, 浓淡 = 1, 大小)；blind(x, y, now, 糊几成, 大小) 看不见的以撒
//   帐里 inside(now, { door 门缝的 x, gap 门缝宽, out 外面的光色, warm 里面多暖 })；地面从 y 206 开始；lamp(x, y, k, now, 亮) 陶碟油灯；mat(x, y, 半宽, 半高) 织席；hamper(x, y, k, 开几成) 编的箱笼
//   物件 urn(x, y, 高, 浓淡) 素陶罐（代替 kit 的双耳罐）；bread(x, y, 半宽, 几张) 薄饼；robe(x, y, k, 转角, 花色) 摊开的衣服；hide(x, y, k, 转角) 羊羔皮；kid(x, y, k, 脚步, 朝向) 山羊羔；bow(x, y, k, 转角) 弓；quiver(x, y, k, 转角) 箭袋；
//        pot(x, y, k, now, 热气) 三块石头上的锅；sheaf(x, y, k) 一捆麦子；sword(x, y, k, 转角) 青铜短剑；yoke(x, y, k, 断开几成) 轭
//   祝福 bless(折点, 走到几成, 宽, now, 浓淡)
//   走路 walk(x0, y0, x1, y1, k, 颜色) 脚印，走到几成；arcs(x, y, 朝哪边（弧度）, now, 颜色, 浓淡, 远近) 说话的声音；spring(x, y, now, 浓淡, 颜色) 哭
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from '../kit.js';
import { LEAF, WOODC } from '../genesis-kit.js';
import { CLAY, crackle } from './genesis-2.js';
import { FOLKC, ISAAC } from './genesis-17.js';
import { plain } from './genesis-18.js';

export const JACOB = GOLD, ESAU = '240,96,78', REBEKAH = '250,206,218', LABAN = '246,158,84', LEAH = '204,178,246', RACHEL = '255,184,206';
const WOOL = '232,214,186', BRONZE = '222,170,96', GLOOM = '7,8,18';
const RND = (() => { const q = seeded(2727); return Array.from({ length: 500 }, q); })();
/** 羊皮上的短毛：[x, y, 方向] */
const HAIR = (() => { const q = seeded(27), out = []; for (let n = 0; n < 900 && out.length < 120; n++) { const x = (q() - 0.5) * 72, y = (q() - 0.5) * 44; if ((x / 36) ** 2 + (y / 22) ** 2 < 0.92) out.push([x, y, Math.atan2(y, x) * 0.5 + 1.1 + (q() - 0.5) * 0.8]); } return out; })();

export function jacobHouse(K) {
  const P = plain(K), { g, at, ell, fill, ink, light, path, ring, seg } = K, { haze, shape, who, ground, steps } = P;
  const jac = (x, y, now, a = 1, r = 7) => who(JACOB, x, y, now, a, r, 1), esau = (x, y, now, a = 1, r = 7.4) => who(ESAU, x, y, now, a, r, 1), rebekah = (x, y, now, a = 1, r = 6.6) => who(REBEKAH, x, y, now, a, r, 1);
  const laban = (x, y, now, a = 1, r = 7.4) => who(LABAN, x, y, now, a, r, 1), leah = (x, y, now, a = 1, r = 6.6) => who(LEAH, x, y, now, a, r, 1), rachel = (x, y, now, a = 1, r = 6.6) => who(RACHEL, x, y, now, a, r, 1);
  /** 看不见的以撒：光圈散成几圈对不齐的虚影 */
  const blind = (x, y, now, k = 1, r = 8) => { haze(x, y, r * 8, r * 6, 0.8, ISAAC); light(x, y, r, ISAAC, lerp(1, 0.72, k)); for (let n = 0; n < 2; n++) ring(x, y, r * (1.95 + n * 0.75), ISAAC, (0.85 - n * 0.2) * (1 - k), 1.2); if (k > 0.01) for (let n = 0; n < 9; n++) { const t = n * 2.4 + now * 0.12, d = 4.5 * k; g.beginPath(); g.arc(x + Math.cos(t) * d, y + Math.sin(t) * d, r * (1.7 + (n % 3) * 0.55), t, t + 1.5); ink(ISAAC, 0.3 * k, 3.4); } };
  /** 帐篷里面：黑毛布的墙、柱子、一条绳、门缝透进外面的光 */
  const inside = (now, { door = 62, gap = 26, out = '150,176,220', warm = 0.5 } = {}) => {
    g.fillStyle = '#1b141c'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let q = L; q < R; q += 12) { shape([[q, -300], [q + Math.sin(q) * 5, 40, q + Math.sin(q * 2) * 3, 206]]); ink(CLAY, 0.17, 1); } for (const y of [78, 84, 90]) seg(L, y, R, y, '196,96,74', y === 84 ? 0.4 : 0.24, 1.5); if (warm > 0) haze(230, 150, 260, 130, 0.42 * warm, '255,190,110'); ground(206, '#33262a', 0.45);
    shape([[L, 26], [door + 40, 52, 200, 20], [360, 52, 540, 20], [680, 46, R, 24]]); ink(CLAY, 0.85, 2.2); for (const q of [-140, 200, 540]) seg(q, -300, q, 208, WOODC, 0.95, 4.4);
    if (gap > 0.5) { const w = gap * 1.25; shape([[door - w, 108], [door, 114, door + w, 106]]); g.lineTo(door + w, 208); g.lineTo(door - w, 208); g.closePath(); fill(`rgb(${out})`); haze(door, 164, w * 2.6, 70, 0.8, out); path([[door - w, 208], [door + w, 208], [door + w * 2, 300], [door - w * 1.4, 300]]); g.closePath(); fill(`rgba(${out},0.2)`); seg(door - w - 12, 107, door + w + 12, 105, WOODC, 1, 3.4); for (const e of [-1, 1]) { shape([[door + e * (w + 10), 106], [door + e * (w - 7), 108], [door + e * (w - 9), 160, door + e * (w - 1), 210]]); g.lineTo(door + e * (w + 13), 210); g.closePath(); fill('#3a2c33'); ink(CLAY, 0.95, 1.3); for (const q of [-2, 3, 8]) seg(door + e * (w + q), 109, door + e * (w + q + 1), 208, CLAY, 0.45, 0.8); } }
  };
  /** 陶碟油灯，碟沿捏出一个嘴，灯芯从嘴里出来 */
  const lamp = (x, y, k, now, lit = 1) => { if (lit > 0.01) haze(x + 11 * k, y - 14 * k, 60 * k, 46 * k, 1.1 * lit, '255,196,112'); at(x, y, 0, () => { g.scale(k, k); shape([[-13, -7], [-11, 1, 0, 1], [9, 1, 15, -7], [8, -4, 0, -4], [-8, -4, -13, -7]]); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.2); ell(-1, -7, 12, 2.6); fill('#2a1f1c'); ink(CLAY, 1, 0.9); if (lit > 0.01) { const w = Math.sin(now * 7) * 0.8; shape([[9, -7], [7, -13, 12 + w, -13 - 9 * lit], [17, -13, 14, -7]]); g.closePath(); fill(`rgba(255,214,130,${lit})`); } }); };
  /** 素陶的储物罐：圆肩、短口、没有把手，(x, y) 是底，h 高 */
  const urn = (x, y, h, a = 1) => { if (h > 0.5) at(x, y, 0, () => { g.scale(h, h); const w = 1 / h; shape([[-0.17, -0.97], [-0.13, -0.88], [-0.4, -0.78, -0.37, -0.48], [-0.33, -0.12, -0.12, 0], [0, 0.03, 0.12, 0], [0.33, -0.12, 0.37, -0.48], [0.4, -0.78, 0.13, -0.88], [0.17, -0.97]]); g.closePath(); fill(`rgba(138,92,62,${cl(a)})`); ink('226,180,136', a, 1.3 * w); ell(0, -0.97, 0.17, 0.045); fill(`rgba(42,28,22,${cl(a)})`); ink('226,180,136', a, 1.1 * w); for (const q of [-0.7, -0.64]) { shape([[-0.36, q], [0, q + 0.07, 0.36, q]]); ink('90,54,38', 0.8 * a, 1.2 * w); } }); };
  /** 薄饼：n 张，又大又薄、边不匀，斜斜地叠着摊开 */
  const bread = (x, y, w, n = 3) => { for (let m = 0; m < n; m++) { const X = x + (m - (n - 1) / 2) * w * 0.62, Y = y - m * 1.2; g.beginPath(); for (let q = 0; q <= 14; q++) { const t = (q / 14) * TAU, k = 1 + 0.09 * Math.sin(t * 3 + m * 2) + 0.05 * Math.sin(t * 5); g.lineTo(X + Math.cos(t) * w * k, Y + Math.sin(t) * w * 0.27 * k); } g.closePath(); fill('#b98a54'); ink('250,222,170', 1, 1.1); for (const [a, b] of [[-0.45, -0.04], [0.05, 0.09], [0.42, -0.06], [-0.08, -0.13]]) { ell(X + a * w, Y + b * w, w * 0.13, w * 0.04); fill('#7a4e2c'); } } };
  /** 织席 */
  const mat = (x, y, w, h) => { path([[x - w * 0.88, y - h], [x + w * 0.88, y - h], [x + w, y + h], [x - w, y + h]]); g.closePath(); fill('#54333a'); ink('226,186,136', 1, 1.2); for (let n = 1; n < 6; n++) { const u = n / 6, q = lerp(w * 0.88, w, u); seg(x - q, y - h + 2 * h * u, x + q, y - h + 2 * h * u, n % 2 ? '214,120,90' : GOLD, 0.6, 1.3); } for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const u = n / 6, q = lerp(w * 0.88, w, u), y1 = y - h + 2 * h * u; seg(x + e * q, y1, x + e * (q + 5), y1 + 1, '226,186,136', 0.8, 0.9); } };
  /** 编的箱笼，盖子靠在后面 */
  const hamper = (x, y, k, open = 0) => at(x, y, 0, () => { g.scale(k, k); at(-30 + 6 * open, -34, -1.15 * open, () => { shape([[0, 0], [2, -9, 30, -10], [58, -9, 60, 0]]); g.closePath(); fill('#6a4c30'); ink(WOODC, 1, 1.5); for (let n = 1; n < 6; n++) seg(n * 10, -8, n * 10 + 2, 0, GOLD, 0.6, 0.8); }); if (open > 0.05) { ell(0, -34, 29, 5); fill('#2c1d16'); } shape([[-30, -34], [-29, -8, -25, 0]]); g.lineTo(25, 0); g.quadraticCurveTo(29, -8, 30, -34); g.quadraticCurveTo(0, -27, -30, -34); g.closePath(); fill('#5e4229'); ink(WOODC, 1, 1.5); for (let r = 0; r < 5; r++) for (let n = -4; n <= 4; n++) seg(n * 5.4 - 2, -26 + r * 5.4 + (n & 1) * 1.6, n * 5.4 + 2, -26 + r * 5.4 - (n & 1) * 1.6, GOLD, 0.65, 0.9); });
  /** 摊开的衣服：那时候的长衣，一整幅织花羊毛布，从一边肩膀斜着搭下来，没有袖子；斜的领边和下摆有穗子 */
  const robe = (x, y, k, rot = 0, c = ['#8a3a34', '240,150,120']) => { if (k > 0.02) at(x, y, rot, () => { g.scale(k, k * 0.74); const B = () => { shape([[-36, -46], [-24, -51, -10, -48], [4, -26, 36, -20], [41, 14, 45, 46], [22, 53, 0, 50], [-24, 47, -46, 51], [-41, 0, -36, -46]]); g.closePath(); }; B(); fill(c[0]); g.save(); B(); g.clip(); for (const q of [-30, -6, 18]) { g.fillStyle = '#4a2a26'; g.fillRect(q, -60, 12, 120); for (const e of [-1.5, 13.5]) seg(q + e, -60, q + e, 60, '217,176,106', 1, 2); for (let n = 0; n < 9; n++) { seg(q + 2, -46 + n * 11.5, q + 10, -43 + n * 11.5, '226,190,138', 0.95, 2.2); } } for (const [a, b] of [[-33, -20], [-10, 0], [28, 38]]) { shape([[a, -46], [(a + b) / 2 - 3, 0, b, 52]]); ink('30,14,18', 0.4, 1.6); } g.restore(); B(); ink(c[1], 1, 1.5); for (let n = 0; n <= 18; n++) { const u = n / 18, X = -46 + 91 * u, Y = 50 - Math.sin(u * TAU) * 2; seg(X, Y, X + 0.6, Y + 10, c[1], 0.95, 1.3); } for (let n = 0; n <= 11; n++) { const u = n / 11, X = lerp(-10, 36, u), Y = -48 + 28 * Math.sin((u * Math.PI) / 2); seg(X, Y, X - 3, Y + 7, '250,232,190', 0.95, 1.2); } }); };
  /** 山羊羔的皮：四条腿的皮摊开，满是短毛 */
  const hide = (x, y, k, rot = 0) => { if (k > 0.02) at(x, y, rot, () => { g.scale(k, k); shape([[-30, -12], [-44, -20, -46, -28], [-36, -30, -24, -22], [0, -26, 22, -22], [36, -32, 45, -27], [42, -18, 32, -11], [46, -5, 52, 0], [44, 6, 32, 10], [42, 18, 44, 26], [34, 29, 22, 21], [0, 25, -24, 21], [-36, 30, -45, 26], [-42, 16, -31, 11], [-37, 0, -30, -12]]); g.closePath(); fill('#8a6a4c'); ink(WOOL, 1, 1.5); for (const [a, b, t] of HAIR) seg(a, b, a + Math.cos(t) * 5.5, b + Math.sin(t) * 5.5, WOOL, 0.75, 1); for (const [a, b, t] of HAIR.slice(0, 26)) { const e = Math.sqrt((a / 33) ** 2 + (b / 21) ** 2) || 1; seg(a / e, b / e, (a / e) * 1.17 + Math.cos(t), (b / e) * 1.2, WOOL, 0.9, 1); } }); };
  /** 小山羊，短角、竖着的短尾 */
  const kid = (x, y, k, t = 0, dir = 1, c = '#8a6a4c') => at(x, y, 0, () => { g.scale(k * dir, k); for (const [lx, ph] of [[-13, 0], [-8, 2.2], [9, 1.1], [14, 3.3]]) { const w = t ? Math.sin(t + ph) * 4 : 0; path([[lx, -15], [lx + w * 0.4, -7], [lx + w, 0]]); ink(WOOL, 1, 2.8); } shape([[-17, -24], [-22, -28, -21, -33], [-15, -30, -12, -26], [0, -28, 9, -25], [13, -30, 14, -37], [18, -42, 24, -39], [31, -35, 30, -32], [26, -29, 21, -30], [19, -20, 15, -15], [0, -11, -15, -14], [-21, -18, -17, -24]]); g.closePath(); fill(c); ink(WOOL, 1, 1.3); for (let n = 0; n < 8; n++) seg(-12 + n * 3.2, -23 + (n % 3) * 3, -13 + n * 3.2, -19 + (n % 3) * 3, WOOL, 0.55, 0.8); for (const d of [0, 3]) { shape([[17 + d, -40], [14 + d, -46, 10 + d, -47]]); ink(GOLD, 1, 1.5); } shape([[15, -37], [9, -37, 7, -33]]); ink(WOOL, 1, 1.7); ell(23, -36, 1, 1); fill('#1a1220'); });
  /** 弓，弦在左 */
  const bow = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); const B = () => shape([[-4, -40], [10, -34, 12, -14], [8, 0, 12, 14], [10, 34, -4, 40]]); B(); ink('255,226,158', 1, 5.4); B(); ink('122,78,44', 1, 3); seg(-4, -40, -4, 40, LAMP, 0.9, 0.9); for (let n = -2; n <= 2; n++) seg(7, n * 2.6, 12, n * 2.6 + 1, '255,226,158', 0.9, 0.9); });
  /** 皮箭袋，箭尾的羽毛露在上面 */
  const quiver = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (const e of [-6, -2, 2, 6]) { seg(e, -20, e * 1.4, -42, WOODC, 1, 1.5); for (const d of [-1, 1]) for (let n = 0; n < 3; n++) seg(e * 1.36, -36 - n * 2.4, e * 1.36 + d * 3, -39 - n * 2.4, LAMP, 0.95, 1); } shape([[-9, -22], [-10, 10, -6, 24], [0, 28, 6, 24], [10, 10, 9, -22]]); g.closePath(); fill('#6e4a30'); ink(WOODC, 1, 1.4); for (const q of [-16, 14]) seg(-9, q, 9, q, GOLD, 1, 1.8); for (let n = 0; n < 4; n++) seg(-5, -8 + n * 5, 5, -5 + n * 5, WOODC, 0.6, 0.8); shape([[9, -16], [20, 0, 8, 16]]); ink(WOODC, 1, 1.4); });
  /** 三块石头上的陶锅，底下是火 */
  const pot = (x, y, k, now, steam = 1) => { P.fire(x, y, 0.95 * k, now); for (const d of [-25, 25]) { shape([[x + (d - 9) * k, y + 3 * k], [x + (d - 9) * k, y - 13 * k, x + d * k, y - 13 * k], [x + (d + 9) * k, y - 13 * k, x + (d + 9) * k, y + 3 * k]]); g.closePath(); fill('#4a4458'); ink(LAMP, 0.8, 1.1); } const Y = y - 13 * k; shape([[x - 21 * k, Y - 34 * k], [x - 38 * k, Y - 22 * k, x - 28 * k, Y - 6 * k], [x - 18 * k, Y + 5 * k, x, Y + 5 * k], [x + 18 * k, Y + 5 * k, x + 28 * k, Y - 6 * k], [x + 38 * k, Y - 22 * k, x + 21 * k, Y - 34 * k]]); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.5); ell(x, Y - 34 * k, 21 * k, 5 * k); fill('#8a4a30'); ink(CLAY, 1, 1.4); for (const [a, b] of [[-9, 0], [2, 1], [10, -1]]) { ell(x + a * k, Y + (b - 35) * k, 5 * k, 2.6 * k); fill('#c07a4a'); } for (let n = -4; n <= 4; n++) seg(x + (n * 6.4 - 1.4) * k, Y - 18 * k, x + (n * 6.4 + 1.4) * k, Y - 15 * k, GOLD, 0.8, 1); for (let n = 0; n < 6; n++) { const t = (now * 0.26 + n / 6) % 1, X = x + (n - 2.5) * 7 * k; shape([[X, Y - (40 + t * 44) * k], [X + 6 * k, Y - (48 + t * 44) * k, X, Y - (56 + t * 44) * k], [X - 6 * k, Y - (64 + t * 44) * k, X, Y - (71 + t * 44) * k]]); ink('255,236,206', 0.75 * Math.sin(Math.PI * t) * steam, 1.4); } };
  /** 一捆麦子 */
  const sheaf = (x, y, k) => { if (k > 0.02) at(x, y, 0, () => { g.scale(k, k); for (let n = -6; n <= 6; n++) { const a = n * 0.085, tx = Math.sin(a) * 46, ty = -46 * Math.cos(a) - (n & 1) * 3; seg(n * 1.7, 0, n * 0.7, -19, '226,186,110', 1, 1.2); seg(n * 0.7, -19, tx, ty, '226,186,110', 1, 1.2); for (let m = 0; m < 4; m++) { ell(tx + Math.sin(a) * m * 3.4 + (m & 1 ? 1.3 : -1.3), ty - m * 3, 1.5, 2.4, a); fill('#f0cf86'); } seg(tx + Math.sin(a) * 12, ty - 11, tx + Math.sin(a) * 18, ty - 18, '240,207,134', 0.8, 0.7); } for (const d of [-21, -18.5, -16]) seg(-6, d, 6, d, WOODC, 1, 1.7); }); };
  /** 青铜短剑：三角形的刃，中间一道脊，两颗铆钉接在光木柄上。尖朝右 */
  const sword = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); path([[0, -10], [14, -8], [76, 0], [14, 8], [0, 10]]); g.closePath(); fill('#b07c3e'); ink('255,226,158', 1, 1.5); seg(2, 0, 70, 0, '255,240,200', 0.9, 1.6); shape([[2, -8], [-6, -5, -22, -4], [-30, -8, -31, 0], [-30, 8, -22, 4], [-6, 5, 2, 8]]); g.closePath(); fill('#5a3f28'); ink(WOODC, 1, 1.4); for (const q of [-5, 5]) { ell(-1, q, 1.5, 1.5); fill(`rgb(${BRONZE})`); } });
  /** 轭：一根横木，底下两副套脖子的木条和皮绳；gone 断开几成 */
  const yoke = (x, y, k, gone = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) at(e * 12 * gone, 12 * gone, e * 0.34 * gone, () => { shape([[0, -6], [e * 20, -5, e * 32, -13], [e * 46, -19, e * 60, -11], [e * 78, -6, e * 92, -9], [e * 95, -4, e * 92, 1], [e * 76, 5, e * 60, 0], [e * 46, -7, e * 34, -1], [e * 20, 7, 0, 6], [e * 5, 2, e * 1, 0], [e * 5, -3, 0, -6]]); g.closePath(); fill('#6a4a2e'); ink(WOODC, 1, 1.7); shape([[e * 6, 1], [e * 24, 1, e * 38, -7], [e * 48, -12, e * 60, -5], [e * 76, 0, e * 88, -4]]); ink(WOODC, 0.6, 0.9); for (const q of [31, 61]) seg(e * q, -4, e * (q + (q < 50 ? 2 : -2)), 38, WOODC, 1, 3.4); shape([[e * 33, 37], [e * 46, 45, e * 59, 37]]); ink('214,150,100', 1, 2.2); }); });
  const walk = (x0, y0, x1, y1, k, c = JACOB, a = 0.85) => { const st = [], N = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 11)); for (let n = 0; n < N; n++) st.push([lerp(x0, x1, n / N), lerp(y0, y1, n / N)]); steps(st, k, c, a); };
  const arcs = (x, y, dir, now, c, a = 1, far = 70) => { if (a > 0.01) for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(x, y, 16 + t * far, dir - 0.4, dir + 0.4); ink(c, 1.1 * (1 - t) * a, 1.8); } };
  /** 哭：泪珠落到地上，地上一小片湿 */
  const spring = (x, y, now, a = 1, c = LAMP) => { if (a <= 0.01) return; ell(x, y + 25, 30 * a, 5.5 * a); fill('rgba(70,110,176,0.55)'); ink(LAMP, 0.6 * a, 1); for (let n = 0; n < 6; n++) { const t = (now * 0.55 + n / 6) % 1, X = x + (n % 2 ? 1 : -1) * (6 + (n % 3) * 3), Y = y + 5 + t * t * 20; shape([[X, Y - 4], [X + 2.6, Y, X, Y + 1.6], [X - 2.6, Y, X, Y - 4]]); g.closePath(); fill(`rgba(${c},${a * (1 - t * 0.4)})`); } };
  /** 祝福：一束蓝白的细光沿 pts 流过去，走到 k */
  const bless = (pts, k, w, now, a = 1) => {
    if (k <= 0.01 || a <= 0.01) return; const N = 44, F = (u) => { const v = cl(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(v)), f = v - i, A = pts[Math.max(0, i - 1)], B = pts[i], C = pts[i + 1], D = pts[Math.min(pts.length - 1, i + 2)]; return [0, 1].map((e) => 0.5 * (2 * B[e] + (C[e] - A[e]) * f + (2 * A[e] - 5 * B[e] + 4 * C[e] - D[e]) * f * f + (3 * B[e] - A[e] - 3 * C[e] + D[e]) * f ** 3)); };
    for (let n = 0; n <= 12; n++) { const [x, y] = F((n / 12) * k); haze(x, y, w * 2.2, w * 2.2, 0.35 * a, ISAAC); } for (let m = 0; m < 5; m++) { const pl = []; for (let n = 0; n <= N; n++) { const u = (n / N) * k, [x, y] = F(u), o = Math.sin(u * 9 + m * 1.26 - now * 1.4) * w * 0.55; pl.push([x + o * 0.5, y + o]); } path(pl); ink(m % 2 ? '236,244,255' : ISAAC, 0.85 * a, m % 2 ? 1 : 1.7); }
    for (let n = 0; n < 7; n++) { const [x, y] = F(((now * 0.16 + n / 7) % 1) * k); light(x, y, 2, '236,244,255', 0.95 * a); }
  };
  return { ...P, urn, bread, arcs, bless, blind, bow, esau, hamper, hide, inside, jac, kid, laban, lamp, leah, mat, pot, quiver, rachel, rebekah, robe, sheaf, spring, sword, walk, yoke };
}

export const BEATS = [
  { at: '眼睛昏花，看不见了', set: 'dim', dur: 7, p: { on: 1 } },
  { at: '你的箭袋和弓', set: 'send', dur: 7, p: { take: 1 } },
  { at: '好让我在死以前亲自', set: 'send', dur: 7, p: { take: 1, wish: 1 } },
  { at: '妻子利百加听着', set: 'hear', dur: 7.5, p: { on: 1 } },
  { at: '给我拿两只好的山羊羔', set: 'flock', dur: 7.5, p: { on: 1 } },
  { at: '好让他在死以前给你祝福', set: 'race', dur: 7, p: { on: 1 } },
  { at: '浑身有毛的人', set: 'hairy', dur: 7, p: { on: 1 } },
  { at: '你招的咒诅归到我身上', set: 'curse', dur: 7, p: { on: 1 } },
  { at: '做成了好菜', set: 'cook', dur: 7, p: { on: 1 } },
  { at: '拿出以扫最好的衣服', set: 'robe', dur: 7, p: { on: 1 } },
  { at: '她把山羊羔的皮包在', set: 'skins', dur: 7.5, p: { on: 1 } },
  { at: '我是以扫，你的长子', set: 'enter', dur: 7.5, p: { on: 1 } },
  { at: '怎么这么快就找到了', set: 'still', dur: 7.5, p: { on: 1 } },
  { at: '手却是以扫的手', set: 'touch', dur: 7.5, p: { on: 1 } },
  { at: '你真是我儿子以扫吗', set: 'eat', dur: 7.5, p: { on: 1 } },
  { at: '赐福的田野的气味', set: 'smell', dur: 7.5, p: { on: 1 } },
  { at: '天上的露水、地上肥沃的出产，和丰盛', set: 'dew', dur: 7.5, p: { on: 1 } },
  { at: '各国向你下拜', set: 'lord', dur: 7, p: { on: 1 } },
  { at: '才从父亲面前出去', set: 'late', dur: 7.5, p: { on: 1 } },
  { at: '你的长子以扫。', set: 'again', dur: 6.5, p: { come: 1 } },
  { at: '抖得非常厉害', set: 'again', dur: 6.5, p: { come: 1, shake: 1, zoom: 1.5, zx: 245, zy: 212 } },
  { at: '哭得又响又苦', set: 'again', dur: 6.5, p: { come: 1, shake: 0.25, cry: 1 } },
  { at: '他已经算计了我两次', set: 'twice', dur: 8, p: { on: 1 } },
  { at: '我还能为你做什么呢', set: 'empty', dur: 7, p: { on: 1 } },
  { at: '你只有一个祝福吗', set: 'weep', dur: 7, p: { on: 1 } },
  { at: '远离天上降下的露水', set: 'dry', dur: 7.5, p: { on: 1 } },
  { at: '甩掉他的轭', set: 'yoke', dur: 7.5, p: { on: 1 } },
  { at: '我要杀我的弟弟雅各', set: 'grudge', dur: 7, p: { on: 1 } },
  { at: '逃到哈兰我哥哥拉班', set: 'flee', dur: 8, p: { on: 1 } },
  { at: '一天之内失去你们两个', set: 'both', dur: 7.5, p: { on: 1 } },
  { at: '我活得厌烦了', set: 'heth', dur: 7.5, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.send = { take: 0, wish: 0 }; START.again = { come: 0, shake: 0, cry: 0, ...FULL };
/** 四面来的众人，撒开，中间留空 */
const CROWD = (() => { const q = seeded(2917), out = []; for (let n = 0; n < 3000 && out.length < 74; n++) { const x = -160 + q() * 720, y = 162 + q() * 112; if (Math.hypot((x - 200) / 1.9, y - 212) < 38 || Math.hypot(x - 142, y - 244) < 28 || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.7) < 21)) continue; out.push([x, y]); } return out.sort((a, b) => a[1] - b[1]); })();
const CRACKS = crackle(2739, 46, 190, 292);

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, shout, sky } = K;
  const J = jacobHouse(K), { urn, bread, air, arcs, bless, blind, bow, bowed, bowl, camp, cracks, deer, esau, garden, ground, hamper, haze, hide, inside, jac, kid, lamp, longTent, mat, plant, pot, quiver, rebekah, robe, see, shape, sheaf, sheep, spring, sun, sword, tent, veil, walk, who, yoke } = J;
  /** 冒充以扫的雅各：金光，旁边摊着红条纹的衣服和两张羊羔皮，一起走 */
  const fake = (x, y, now, k = 1) => { robe(x - 50 * k, y + 20 * k, 0.62 * k, -0.08); hide(x + 42 * k, y + 22 * k, 0.4 * k, 0.1); hide(x + 30 * k, y + 36 * k, 0.4 * k, -0.15); jac(x - 4 * k, y + 14 * k, now, 1, 7.6 * k); };
  const stew = (x, y, w, full = 1, now = 0, steam = 1) => { bowl(x, y, w, '#a85a34', full); if (full > 0.3) { for (const [a, b] of [[-0.18, 0], [0.04, 0.03], [0.22, -0.01]]) { ell(x + a * w, y - w * (0.41 + b), w * 0.075, w * 0.035); fill('#dca06a'); } for (let n = 0; n < 3; n++) { const t = (now * 0.3 + n / 3) % 1, X = x + (n - 1) * w * 0.2, Y = y - w * 0.55 - t * 22; shape([[X, Y], [X + 4, Y - 5, X, Y - 10], [X - 4, Y - 15, X, Y - 20]]); ink('255,236,206', 0.7 * Math.sin(Math.PI * t) * steam, 1.2); } } };
  const isaacBed = (now, k = 1, x = 300, y = 222, r = 8) => { mat(x, 244, 62, 15); blind(x, y, now, k, r); };
  const drops = (now, x0, x1, y0, y1, n, a) => { for (let m = 0; m < n; m++) { const t = (now * 0.13 + RND[m + 9]) % 1, x = lerp(x0, x1, RND[m + 170]), y = lerp(y0, y1, t); shape([[x, y - 4.4], [x + 2.6, y, x, y + 2], [x - 2.6, y, x, y - 4.4]]); g.closePath(); fill(`rgba(206,228,255,${a * 0.95 * Math.sin(Math.PI * t)})`); } };

  return {
    dim({ now, p }) {
      // 帐里一盏灯。灯和东西的轮廓慢慢化开，四周暗下去，他自己的光圈也散了
      const k = p.on; inside(now, { gap: 20, warm: 1 - k }); mat(244, 246, 92, 17); urn(352, 236, 46, 1 - 0.55 * k); urn(326, 240, 34, 1 - 0.55 * k); lamp(134, 236, 1.7, now, 1 - 0.45 * k); veil(GLOOM, 0.6 * k); if (k > 0.02) for (let n = 0; n < 6; n++) { const t = n * 1.1 + now * 0.1; haze(150 + Math.cos(t) * 10 * k, 214 + Math.sin(t) * 7 * k, 40, 30, 0.5 * k, '255,206,140'); haze(338 + Math.cos(t) * 9, 210 + Math.sin(t) * 7, 34, 30, 0.28 * k, PALE); } blind(244, 218, now, k, 10);
    },
    send({ now, p }) {
      // 挂在柱子上的弓和箭袋到了以扫手边；以撒身边一只空碗，一条蓝白的光带要往以扫那里去，还没有给出去
      const t = ease(p.take), w = ease(p.wish); inside(now, { warm: 0.7 }); isaacBed(now); lamp(368, 232, 1, now, 0.7); esau(142, 224, now, 1, 8.4); quiver(lerp(188, 84, t), lerp(118, 222, t), 0.92, lerp(0, -0.18, t)); bow(lerp(214, 182, t), lerp(122, 214, t), 0.92, lerp(0, 0.12, t)); arcs(300, 222, Math.PI, now, ISAAC, 1 - w * 0.7, 60);
      see(w, () => bowl(238, 262, 40, '#2a1f1c', 0.02)); bless([[292, 214], [262, 176], [214, 158], [174, 176], [152, 206]], w * 0.72, 11, now, 0.95 * w);
    },
    hear({ now, p }) {
      // 帐外：里面传出说话声，利百加贴在帐边的毛布后面听；以扫背着弓往野外走远了
      const k = ease(p.on), x = lerp(214, 366, k); camp(now, { day: 0.55 }); const [dx, dy] = longTent(118, 226, 214, { door: -0.2 }); who(ISAAC, dx, dy, now, 1, 5, 2); arcs(dx, dy, -0.15, now, ISAAC, 1, 92); walk(196, 262, 356, 236, k, ESAU); esau(x, lerp(250, 226, k), now, 1, lerp(7.4, 5.4, k)); bow(x - 15, lerp(248, 224, k), lerp(0.46, 0.34, k)); rebekah(212, 208, now, 1, 7.4); for (const e of [0, 1, 2]) { shape([[226 + e * 5, 178 + e * 6], [223 + e * 6, 202, 229 + e * 6, 228]]); ink(CLAY, 0.9 - e * 0.2, 1.8); }
    },
    flock({ now, p }) {
      // 羊群边：雅各从羊群里牵出两只山羊羔，往利百加这边来
      const k = ease(p.on), go = k > 0.02 && k < 0.97 ? now * 7 : 0, d = lerp(0, 118, k); camp(now, { day: 0.55 }); longTent(352, 210, 150, { door: -0.4 }); sheep(34, 214, 0.8, 0, 1); sheep(92, 206, 0.7, 0); kid(18, 256, 1, 0, 1, '#5e4a44'); kid(66, 246, 1, 0, 1, '#a88a64'); sheep(-60, 232, 0.95, 0, 1); sheep(-130, 214, 0.8, 0); kid(-20, 268, 1, 0, -1); walk(126, 268, 246, 268, k); kid(104 + d, 262, 1.15, go); kid(142 + d, 254, 1.15, go && go + 1.4, 1, '#a88a64'); jac(178 + d * 0.86, 226, now, 1, 7.4); rebekah(336, 236, now, 1, 7.4); arcs(336, 236, Math.PI, now, REBEKAH, 1 - 0.7 * k, 54);
    },
    race({ now, p }) {
      // 一顶帐篷，两条路：近的这条雅各已经走到门口，远处山坡上以扫还在往外走
      const k = ease(p.on), x = lerp(338, 178, k); camp(now, { day: 0.5 }); const [dx, dy] = longTent(120, 214, 150, { door: 0.3 }); who(ISAAC, dx, dy, now, 1, 4.6, 2); walk(330, 258, 176, 242, k); stew(x - 20, 262 - 14 * k, 26, 1, now); jac(x + 6, lerp(238, 224, k), now, 1, 7.6); walk(250, 188, 372, 172, k, ESAU, 0.7); esau(lerp(246, 372, k), lerp(182, 164, k), now, 1, lerp(5, 3.8, k));
    },
    hairy({ now, p }) {
      // 同样形状的两块皮：左边以扫那块长满又粗又长的毛，右边雅各那块光光滑滑，一道亮光从上面滑过去
      const k = ease(p.on), skin = (x) => { shape([[x - 62, 196], [x - 60, 172, x - 20, 172], [x + 30, 168, x + 60, 178], [x + 72, 206, x + 60, 240], [x + 10, 252, x - 40, 246], [x - 68, 236, x - 62, 196]]); g.closePath(); }; camp(now, { day: 0.22, far: 0, soil: '#2b2a35' }); for (const [c, x] of [[ESAU, 104], [JACOB, 296]]) haze(x, 196, 120, 80, 0.45, c);
      skin(104); fill('#7a4a38'); ink('255,196,160', 0.9, 1.4); for (let r = 0; r < 7; r++) for (let n = 0; n < 20; n++) { const x = 48 + n * 5.9 + (r % 2) * 3, y = 172 + r * 10.5, len = (9 + RND[r * 20 + n] * 10) * (0.35 + 0.65 * k), sw = Math.sin(now * 0.9 + n * 0.6 + r) * 1.4; shape([[x, y], [x + 3, y + len * 0.5, x + (RND[n + r * 9] - 0.5) * 8 + sw, y + len]]); ink(n % 3 ? '232,128,90' : '255,190,150', 0.95, 1.7); }
      skin(296); fill('#c79a78'); ink('255,232,206', 1, 1.6); g.save(); skin(296); g.clip(); haze(280, 188, 60, 26, 0.7, '255,244,224'); haze(lerp(210, 390, (now * 0.24) % 1), 210, 26, 70, 1.1 * k, '255,255,255'); shape([[250, 240], [296, 252, 352, 232]]); ink('120,80,60', 0.5, 5); g.restore();
      esau(lerp(60, 22, k), lerp(226, 262, k), now, 1, 9); jac(lerp(340, 378, k), lerp(226, 262, k), now, 1, 9);
    },
    curse({ now, p }) {
      // 一团黑红的云往雅各压过来；利百加走到前面，云就停在她身上
      const k = p.on, m = ease(cl(k * 1.6)), cx = lerp(420, 206, ease(k)); camp(now, { day: 0.1, night: 1, soil: '#23242f' }); longTent(20, 218, 150, { door: 0.2 }); jac(112, 236, now, 1, 7.8); walk(90, 262, 178, 240, m, REBEKAH); rebekah(lerp(82, 186, m), lerp(250, 222, m), now, 1, 8.2);
      haze(cx + 60, 196, 170, 96, 1.7, '120,26,40'); for (let n = 0; n < 11; n++) { const x = cx + 8 + RND[n + 20] * 150, y = 146 + RND[n + 40] * 96, r = 13 + RND[n + 60] * 18, t = now * 0.35 + RND[n] * 9; ell(x, y, r * 1.3, r * 0.8); fill('rgba(26,8,18,0.72)'); g.beginPath(); for (let q = 0; q < 5.2; q += 0.3) g.lineTo(x + Math.cos(q + t) * (r - q * r * 0.17), y + Math.sin(q + t) * (r - q * r * 0.17) * 0.72); ink('232,92,82', 0.8, 1.3); } for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(186, 222, 22 + n * 3, -0.9 + n * 0.1, 0.9 - n * 0.1); ink(REBEKAH, cl(m * 2 - 1) * (0.9 - n * 0.17), 1.5); }
    },
    cook({ now, p }) {
      // 火上的锅冒着热气，石板上一张张饼，利百加守在旁边
      const k = p.on, s = ease(cl(k * 1.5)); inside(now, { door: 36, gap: 20, warm: 1 }); pot(206, 258, 1.35, now, s); ell(318, 254, 60, 11); fill('#4a3428'); ink(CLAY, 1, 1.4); [[292, 251], [322, 250], [345, 252]].forEach(([x, y], n) => { const a = ease(cl(k * 3 - 0.6 - n * 0.5)); if (a > 0.05) bread(x, y - (1 - a) * 12, 21 * a, 1); }); stew(104, 266, 52, ease(cl(k * 2.4 - 1.2)), now); rebekah(272, 206, now, 1, 8); urn(376, 246, 44, 1); jac(lerp(44, 92, ease(k)), 214, now, 1, 7);
    },
    robe({ now, p }) {
      // 箱笼打开，一件织花的好衣服从里面出来，摊在雅各旁边
      const k = ease(p.on), m = ease(cl(k * 1.7 - 0.4)); inside(now, { door: 24, gap: 16, warm: 0.9 }); hamper(94, 256, 1.35, ease(cl(k * 3))); mat(228, 252, 92, 17); robe(lerp(96, 226, m), lerp(206, 236, m) - Math.sin(Math.PI * m) * 26, lerp(0.35, 1.32, m)); jac(342, 214, now, 1, 8.6); rebekah(lerp(168, 150, m), lerp(212, 268, m), now, 1, 7.6);
    },
    skins({ now, p }) {
      // 两张羊羔皮从两边盖过来，衣服也在旁边；利百加把菜和饼递到他这边
      const k = p.on, m = ease(cl(k * 1.7)), f = ease(cl(k * 2.2 - 1.2)); inside(now, { door: 24, gap: 16, warm: 0.9 }); robe(84, 238, 1.02, -0.08); hide(lerp(96, 172, m), lerp(150, 232, m), 0.98, lerp(-0.7, -0.12, m)); hide(lerp(330, 240, m), lerp(150, 240, m), 0.98, lerp(0.8, 0.14, m)); jac(206, 274, now, 1, 8.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(206, 274, 24 + n * 5, Math.PI + 0.4, TAU - 0.4); ink(WOOL, m * (0.85 - n * 0.22), 1.6); } stew(lerp(352, 300, f), 264, 48, 1, now); bread(lerp(400, 352, f), 262, 17, 2); rebekah(lerp(358, 330, f), 206, now, 1, 8);
    },
    enter({ now, p }) {
      // 门缝外进来的是金光，旁边拖着红条纹的衣服和羊皮；以撒那边一片模糊，往门口问
      const k = ease(p.on), x = lerp(76, 186, k); inside(now, { warm: 0.4 }); veil(GLOOM, 0.2); isaacBed(now, 1, 312); walk(70, 268, 178, 268, k); fake(x, 218, now, 1.05); stew(x + 44, 262, 30, 1, now); arcs(312, 222, Math.PI, now, ISAAC, 1 - 0.75 * k, 60); arcs(x, 218, 0, now, JACOB, cl(k * 2 - 1), 64);
    },
    still({ now, p }) {
      // 这时候以扫还在野外追鹿，离帐篷远着；近处帐里坐着的是金光
      const k = ease(p.on), t = now * 7, run = k < 0.97, x = lerp(206, 282, k); camp(now, { day: 0.75, y: 176, soil: '#3f4038' }); sun(206, 44, 12, now); const [dx, dy] = longTent(88, 258, 172, { door: 0.1 }); who(ISAAC, dx + 12, dy, now, 1, 4.8, 2); jac(dx - 11, dy + 1, now, 1, 4.8); walk(200, 226, 278, 204, k, ESAU); deer(lerp(286, 344, k), lerp(208, 194, k) - (run ? Math.abs(Math.sin(t * 0.5)) * 4 : 0), 0.56, run ? t : 0.6); esau(x, lerp(216, 194, k), now, 1, 6.4); bow(x + 14, lerp(216, 194, k), 0.42);
    },
    touch({ now, p }) {
      // 近看：金色的声音从左边传到以撒那里；他摸到的是羊羔皮，一圈圈蓝白停在毛上
      const k = ease(p.on), hx = lerp(300, 222, k), hy = lerp(200, 224, k); inside(now, { door: -40, gap: 20, warm: 0.3 }); veil(GLOOM, 0.3); robe(58, 250, 0.95, -0.1); hide(206, lerp(258, 238, k), 1.45, -0.06); jac(94, 180, now, 1, 10); arcs(94, 180, 0, now, JACOB, 1, 130); blind(318, 186, now, 1, 11); for (let n = 0; n < 16; n++) { const u = n / 15; ell(lerp(314, hx, u), lerp(192, hy, u) + Math.sin(u * Math.PI) * 9, 5 - u * 1.6, 4 - u); fill(`rgba(${ISAAC},0.5)`); } light(hx, hy, 5, ISAAC, 1); for (let n = 0; n < 3; n++) { const t = (now * 0.32 + n / 3) % 1; ell(hx, hy + 6, 8 + t * 46, 3 + t * 18); ink(ISAAC, k * (1 - t) * 1.1, 1.8); }
    },
    eat({ now, p }) {
      // 碗里的菜少下去，酒从罐里倒进杯子；羊皮还在金光旁边
      const k = p.on, e = ease(cl(k * 1.6)), c = ease(cl(k * 2.2 - 0.8)); inside(now, { warm: 0.6 }); isaacBed(now, 1, 322, 214); fake(78, 212, now, 1); stew(206, 264, 66, lerp(1, 0.18, e), now, 1 - e); at(286, 196, lerp(-0.1, -1.2, ease(cl(k * 2.4 - 0.5))), () => urn(0, 22, 46, 1)); if (c > 0.02) { shape([[261, 202], [254, 214, 253, 240]]); ink('178,60,86', 1, 3.6); } bowl(253, 268, 26, '#a02c4c', c); bread(146, 266, 17, 2);
    },
    smell({ now, p }) {
      // 帐篷的墙淡下去，衣服上散出来的气味长成一片田野：麦子、草、花
      const k = ease(p.on); air(0.5, 200); hills(158, L, R, 0.9); ground(158, '#31453f'); garden(158, 134, 1, now, (x, u) => u > 0.3 && x > 40 && x < 360, 1); see(1 - k, () => { inside(now, { warm: 0.5 }); }); robe(196, 246, 1.2); hide(276, 262, 0.5, 0.2); jac(120, 214, now, 1, 8); blind(278, 206, now, 0.9, 9); for (let n = 0; n < 8; n++) { const t = (now * 0.14 + n / 8) % 1, x = 146 + n * 15, y = 226 - t * 96; shape([[x, y], [x + 11, y - 9, x, y - 18], [x - 11, y - 27, x, y - 36]]); ink(n % 2 ? LEAF : '255,232,176', 1.1 * Math.sin(Math.PI * t) * k, 1.8); } for (const [q, x] of [[0, 34], [0.12, 70], [0.24, 336], [0.36, 372]]) plant('wheat', x, 262, 1.7 * ease(cl(k * 2 - q)), now, x); plant('flower', 54, 270, 1.6 * k, now, 3); plant('flower', 352, 270, 1.6 * k, now, 5);
    },
    dew({ now, p }) {
      // 夜里露水落在田上；麦子一捆捆立起来，新酒一罐罐摆开，围着金光
      const k = p.on; sky(1); hills(166, L, R, 0.9); ground(166, '#2a4038'); garden(166, 126, 1, now, (x, u) => u > 0.2 && x > 16 && x < 384, 0.9); drops(now, -200, 600, 10, 232, 150, ease(cl(k * 2))); haze(200, 226, 190, 60, 0.8 * k); [[66, 236, 0], [104, 256, 1], [32, 262, 2], [140, 240, 3]].forEach(([x, y, n]) => sheaf(x, y, 1.05 * ease(cl(k * 3 - n * 0.4)))); [[266, 244, 0], [302, 258, 1], [338, 244, 2], [370, 262, 3]].forEach(([x, y, n]) => { const a = ease(cl(k * 3 - 0.3 - n * 0.4)); if (a > 0.02) urn(x, y, 50 * a, 1); }); jac(204, 222, now, 1, 9); bless([[318, 40], [262, 62], [226, 122], [208, 206]], ease(cl(k * 1.5)), 10, now, 0.9);
    },
    lord({ now, p }) {
      // 四面的光都朝中间的金光伏下去，以扫那点红光也在里面
      const k = ease(p.on); camp(now, { day: 0.2, y: 150, far: 0, soil: '#282d36', skip: () => true }); haze(200, 196, 220, 90, 0.9 * k); ell(200, 214, 52, 14); fill('#3a3842'); ink(GOLD, 0.7, 1.1); for (const [x, y] of CROWD) { const j = 3.4 + (y - 170) * 0.018; ell(x, y + 5, j * (1.6 + k * 1.3), j * lerp(1.4, 0.5, k)); ink(FOLKC, 0.6, 1); light(x, y + 8 * k - 4, j, FOLKC, 1); } if (k > 0.01) bowed(142, lerp(238, 248, k), now, k, ESAU, 7.6); else esau(142, 238, now, 1, 7.6); jac(200, 196, now, 1, 10); ring(200, 196, 27, GOLD, 0.6 * k, 1.1);
    },
    late({ now, p }) {
      // 同一顶帐篷：金光刚从左边出去，红光背着弓、带着猎物从右边走到门口
      const k = ease(p.on), a = lerp(168, 54, k), b = lerp(384, 246, k); camp(now, { day: 0.3 }); haze(330, 168, 260, 30, 0.8, '240,140,90'); const [dx, dy] = longTent(200, 224, 196, { door: 0 }); who(ISAAC, dx, dy, now, 1, 5, 2); walk(176, 258, 60, 262, k); robe(a - 26, 262, 0.42, -0.08); jac(a, 242, now, 1, 7.4); walk(384, 262, 250, 256, k, ESAU); at(b + 34, 262, 0, () => { shape([[-15, 0], [-14, -11, 0, -12], [13, -12, 15, 0]]); g.closePath(); fill('#7a5238'); ink(CLAY, 1, 1.3); path([[-5, -11], [-2, -18], [3, -18], [5, -11]]); ink(CLAY, 1, 1.4); seg(-12, -5, 12, -5, CLAY, 0.6, 0.9); }); bow(b + 14, 236, 0.5); esau(b, 240, now, 1, 7.8);
    },
    again({ now, p }) {
      // 帐里：空碗还在以撒身边，红光端着自己的那一碗站在面前。以撒的光抖起来；以扫的哭声震得毛布都在晃
      zoomIn(p);
      const s = p.shake, c = ease(p.cry), j = s * 3.4, x = lerp(74, 142, ease(p.come)), q = (f) => Math.sin(now * f) * j; inside(now, { gap: 26, out: '176,120,110', warm: 0.45 }); if (c > 0.01) { for (let n = 0; n < 14; n++) { const y0 = 30 + n * 12, pts = []; for (let X = L; X <= R; X += 8) pts.push([X, y0 + Math.sin(X * 0.05 - now * 5 + n) * 3.2 * c]); path(pts); ink(ESAU, 0.16 * c, 1); } shout(x, 220, c, 230, ESAU); haze(x, 220, 150, 100, 0.8 * c, ESAU); }
      mat(300, 244, 62, 15); if (s > 0.02) for (let n = 0; n < 5; n++) { const d = 20 + n * 6, pts = []; for (let a = 0; a <= TAU + 0.01; a += TAU / 44) { const r = d + Math.sin(a * 11 + now * 17 + n) * 2.6 * s; pts.push([300 + Math.cos(a) * r, 220 + Math.sin(a) * r * 0.86]); } path(pts); ink(ISAAC, s * (0.75 - n * 0.13), 1.4); } blind(300 + q(31), 220 + q(27) * 0.6, now, 1, 8.4); at(236 + q(23) * 0.5, 262, 0.05 * q(25), () => bowl(0, 0, 40, '#a85a34', 0.14)); urn(364, 252, 40, 1);
      stew(x + 34, 264, 38, 1, now, 1 - c); esau(x, 220, now, 1, 8.6 + 1.6 * c); if (c > 0.3) spring(x, 222, now, c, '255,196,184'); arcs(x, 220, 0, now, ESAU, ease(p.come) * (1 - Math.max(s, c)), 60);
      g.restore();
    },
    twice({ now, p }) {
      // 以扫身边原有两样：家产（帐篷和羊）、父亲的福（麦子和酒）。一样一样都到了雅各那边，原处只剩空圈
      const k = p.on, a = ease(cl(k * 2.3)), b = ease(cl(k * 2.3 - 1.2)); camp(now, { day: 0.12, night: 1, far: 0, soil: '#282a35', skip: (x) => x > -10 && x < 410 }); for (const [x, y, w] of [[122, 186, 62], [116, 258, 58]]) for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; ell(x, y, w, w * 0.3, 0, t, t + 0.2); ink(ESAU, 0.8, 1.4); }
      const X = lerp(112, 272, a), Y = 184 - Math.sin(Math.PI * a) * 22, U = lerp(116, 280, b), V = 256 - Math.sin(Math.PI * b) * 22; walk(150, 196, 250, 196, a, JACOB, 0.6); tent(X - 16, Y, 1.35); sheep(X + 34, Y + 8, 0.74, a > 0.02 && a < 0.98 ? now * 7 : 0); sheep(X + 56, Y - 2, 0.62, 0); walk(150, 262, 250, 262, b, JACOB, 0.6); sheaf(U - 30, V, 1.15); sheaf(U + 2, V + 4, 1); urn(U + 36, V + 3, 50, 1); esau(36, 222, now, 1, lerp(9, 6.4, k)); jac(364, 220, now, 1, lerp(7, 9.6, k));
    },
    empty({ now, p }) {
      // 以撒身边的罐子都倒空了；以扫伏在地上哭
      const k = ease(p.on), T = (x, y, h, d) => at(x, y, lerp(0, d * 1.45, k), () => urn(0, 0, h, 1)); inside(now, { gap: 22, out: '96,112,160', warm: 0.3 }); mat(286, 238, 60, 14); blind(286, 214, now, 1, lerp(8.4, 7, k)); T(196, 256, 42, -1); T(352, 262, 46, 1); bowl(238, 266, 44, '#2a1f1c', 0.02); for (let n = 0; n < 16; n++) { const t = cl(k * 2.4 - n * 0.09); if (t > 0 && t < 1) { ell(lerp(196 + (n % 5) * 8, 90 - n * 7, t), 250 - Math.sin(Math.PI * t) * 26, 2.2, 3, n); fill(`rgba(240,207,134,${1 - t})`); } }
      bless([[278, 206], [236, 178], [170, 168], [110, 180]], 1, 9, now, 0.8 * (1 - k)); esau(108, 220, now, 1, 8.6);
    },
    weep({ now, p }) {
      // 近看：以扫伏到地上，泪一滴滴落下去，地上湿了一大片；旁边只有一只倒空的罐子
      const k = ease(p.on), wet = cl(k * 1.3); g.fillStyle = '#17121b'; g.fillRect(L - 300, -500, R - L + 600, 1300); ground(170, '#33262a', 0.5); haze(170, 200, 210, 110, 0.9, ESAU); for (let n = 0; n < 40; n++) { ell(L + 30 * n + RND[n] * 20, 184 + RND[n + 40] * 100, 2.4, 1.3); fill(`rgba(${CLAY},0.4)`); } ell(170, 246, 30 + 86 * wet, 7 + 15 * wet); fill('rgba(64,104,172,0.7)'); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; ell(170 + (n % 2 ? 24 : -20), 246, 4 + t * 34 * wet, 1.2 + t * 8 * wet); ink(LAMP, (1 - t) * wet, 1.1); } for (let n = 0; n < 9; n++) { const t = (now * 0.5 + n / 9) % 1, x = 170 + (((n * 4) % 9) - 4) * 9, y = lerp(192, 244, t * t); shape([[x, y - 8], [x + 5, y, x, y + 3], [x - 5, y, x, y - 8]]); g.closePath(); fill(`rgba(255,206,196,${1 - 0.3 * t})`); } at(306, 252, 1.5, () => urn(0, 0, 74)); bowed(170, lerp(158, 176, k), now, k, ESAU, 13);
    },

    dry({ now, p }) {
      // 远处一片有露水的绿地越退越远；以扫站着的这一边全是裂开的石头地
      const k = ease(p.on), y = lerp(196, 150, k); air(0.34, 170); hills(138, L, R, 0.9); g.fillStyle = '#4e4038'; g.fillRect(L - 300, 138, R - L + 600, 700); ell(200, y - 4, lerp(330, 170, k), lerp(34, 9, k)); fill('#2f5a4a'); ink(LEAF, 0.9, 1.2); drops(now, 200 - lerp(300, 150, k), 200 + lerp(300, 150, k), y - 56, y - 2, 60, 0.9 - 0.3 * k); for (let n = 0; n < 15; n++) { const u = (n - 7) / 7, z = lerp(1, 0.42, k); plant(n % 3 ? 'wheat' : 'round', 200 + u * lerp(290, 146, k), y + (n % 3) * 3 * z - 2, z, now, n); }
      cracks(CRACKS, k, '30,22,24', 1.6); for (let n = 0; n < 26; n++) { const x = L + 24 + n * 48 + RND[n] * 20, Y = 206 + RND[n + 30] * 74, w = 9 + RND[n + 60] * 14; if (Math.abs(x - 200) < 40 && Math.abs(Y - 232) < 32) continue; shape([[x - w, Y], [x - w * 0.8, Y - w * 0.8, x - w * 0.1, Y - w * 0.75], [x + w * 0.8, Y - w * 0.6, x + w, Y]]); g.closePath(); fill('#6a584c'); ink(CLAY, 0.95, 1.1); } esau(200, 226, now, 1, 9);
    },
    yoke({ now, p }) {
      // 一副轭压在红光上头；断成两半掉下去，红光升起来。旁边一把青铜短剑
      const k = p.on, b = ease(cl(k * 2 - 0.75)), push = (1 - b) * Math.sin(now * 9) * 1.6 * cl(k * 3); camp(now, { day: 0.2, far: 0, soil: '#33302f' }); haze(200, 190, 130 + 60 * b, 80 + 30 * b, 0.5 + 0.8 * b, ESAU); esau(200, lerp(222, 170, b), now, 1, lerp(8, 11, b)); yoke(200, 196 + push + 6 * b, 1.3, b); sword(166, 278, 1); if (b > 0) for (let n = 0; n < 10; n++) { const t = cl(b * 1.4 - RND[n] * 0.3), a = -0.4 - RND[n + 9] * 2.3; if (t > 0 && t < 1) seg(200 + Math.cos(a) * t * 56, 192 + Math.sin(a) * t * 40, 200 + Math.cos(a) * (t * 56 + 7), 192 + Math.sin(a) * (t * 40 + 5), WOODC, 1 - t, 2); }
    },
    grudge({ now, p }) {
      // 夜里，暗处一点越烧越烈的红光，身边的剑映着红；远处帐里亮着金光
      const k = ease(p.on); camp(now, { night: 1, soil: '#1f212c', bright: 0.35 }); const [dx, dy] = longTent(300, 212, 150, { door: 0 }); who(ISAAC, dx + 12, dy, now, 0.8, 3.8, 1); jac(dx - 9, dy, now, 1, 4.8); veil('4,5,12', 0.25 * k); haze(96, 226, 150, 84, 0.5 + 1.2 * k, ESAU); for (let n = 0; n < 16; n++) { const t = (now * 0.3 + RND[n]) % 1, x = 96 + (RND[n + 20] - 0.5) * 44 + Math.sin(t * 7 + n) * 4; ell(x, 224 - t * 84, 1.7, 1.7); fill(`rgba(255,150,100,${k * (1 - t)})`); } esau(96, 224, now, 1, lerp(7, 11, k)); at(lerp(124, 136, k), lerp(258, 246, k), lerp(0, -0.34, k), () => { sword(0, 0, 1); haze(38, 0, 60, 16, 0.9 * k, ESAU); });
    },
    flee({ now, p }) {
      // 天没亮，一条小路翻过一道道山往东北去；雅各拿着一根杖走远，利百加留在帐前
      const k = ease(p.on), F = (u) => [lerp(118, 352, u) + Math.sin(u * 7.4) * 34 * (1 - u * 0.7), lerp(258, 144, u ** 0.8)], side = (e) => Array.from({ length: 41 }, (_, n) => { const u = n / 40, [x, y] = F(u); return [x + e * lerp(13, 1.6, u), y + e * 0.5]; }), u = lerp(0.02, 0.86, k), [x, y] = F(u), z = lerp(1, 0.42, u); sky(1); hills(140, L, R, 1); ground(140, '#1f2632'); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill('#5c4e40'); for (const e of [-1, 1]) { path(side(e)); ink(CLAY, 0.8, 1); } for (const [a, b, s] of [[270, 252, 1], [330, 214, 0.8], [36, 172, 0.6], [186, 164, 0.5]]) plant('round', a, b, s, now, a); longTent(38, 226, 150, { door: 0.45 }); seg(x + 11 * z, y - 24 * z, x + 13 * z, y + 4 * z, WOODC, 1, 2 * z); jac(x, y - 9 * z, now, 1, 8 * z); rebekah(84, 238, now, 1, 7.6); arcs(84, 238, -0.7, now, REBEKAH, 0.9, 64); haze(360, 132, 120, 24, 0.7 * k, '255,206,150');
    },
    both({ now, p }) {
      // 利百加在中间，两边一红一金两盏灯，两盏都快灭了
      const k = ease(p.on), f = lerp(1, 0.16, k) * (1 + 0.16 * Math.sin(now * 8) * k); inside(now, { gap: 0, warm: 0.8 * (1 - k) }); veil(GLOOM, 0.45 * k); for (const [x, c, y] of [[84, ESAU, 156], [316, JACOB, 188]]) { lamp(x - 8, 254, 2.2, now, 0.15 + 0.85 * f); who(c, x, y, now, cl(f + 0.1), 9, 0); ring(x, y, 17, c, 0.85, 1.4); for (let n = 0; n < 3; n++) { const t = (now * 0.2 + n / 3) % 1; shape([[x + 14, 222 - t * 24], [x + 20, 214 - t * 24, x + 14, 206 - t * 24], [x + 8, 198 - t * 24, x + 14, 190 - t * 24]]); ink(PALE, 0.7 * k * Math.sin(Math.PI * t), 1.3); } } mat(200, 256, 56, 13); rebekah(200, 222, now, 1, 9); if (k > 0.3) spring(200, 224, now, 0.8 * k, REBEKAH);
    },
    heth({ now, p }) {
      // 左边以撒和利百加的帐篷；右边以扫帐前两点青绿的光（赫人的妻子）吵吵嚷嚷，利百加的光暗下去
      const e = ease(p.on), H = '132,214,176', X = lerp(140, 118, e); camp(now, { day: 0.42 }); const [dx, dy] = longTent(104, 224, 178, { door: 0 }); who(ISAAC, dx - 13, dy, now, 0.9, 5, 2); longTent(326, 206, 126, { door: 0 }); esau(326, 198, now, 1, 4.8); for (const [x, y, d] of [[286, 238, Math.PI], [350, 244, Math.PI * 1.1]]) { who(H, x, y, now, 1, 6.6, 1); arcs(x, y, d, now, H, e, 74); } rebekah(X, 250, now, lerp(1, 0.62, e), lerp(8, 6, e)); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(X, 250, 19 + n * 4, 0.5, 2.6); ink('96,104,140', e * (0.85 - n * 0.2), 1.6); } arcs(X, 246, -2.2, now, REBEKAH, 0.7 * e, 30);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
