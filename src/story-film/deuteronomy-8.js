// 《申命记》第 8 章故事版的画面：四十年的路、吗哪、没有穿破的衣服、流着水的好地、心高傲起来的时候。
// 摩西 金加一根杖，以色列人 蓝白，父亲 大一点的蓝白，儿子 小的蓝白，别国的城 暗着。上帝没有样子，只有从上面来的光、云柱和火柱。
// 衣服叠好平放在席子上，旁边一双平放的皮凉鞋，人的光离得远远的。布景从 deuteronomy-1.js 的 moab(K) 来。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { MUD, SAND, STRAW, WOOD, moab } from './legacy/deuteronomy-1.js';
import { lawProps } from './legacy/exodus-20.js';

const RND = (() => { const r = seeded(5808); return Array.from({ length: 1200 }, () => r()); })();
const WARM = '255,226,158';

export const BEATS = [
  { at: '你要记住这四十年', set: 'road', dur: 8, p: {} },
  { at: '他让你吃苦，让你挨饿', set: 'hunger', dur: 7, p: {} },
  { at: '后来早晨地上落了一层吗哪', set: 'manna', dur: 8, p: {} },
  { at: '你身上的衣服没有穿破', set: 'clothes', dur: 8, p: {} },
  { at: '就像一个人管教自己的儿子', set: 'son', dur: 7.5, p: {} },
  { at: '现在他正领你进一片好地', set: 'water', dur: 8, p: {} },
  { at: '那里有「小麦、大麦', set: 'fruits', dur: 8, p: {} },
  { at: '那地的石头是铁', set: 'ore', dur: 7.5, p: {} },
  { at: '你吃饱了，就要称颂上帝', set: 'thanks', dur: 7, p: {} },
  { at: '等你盖了好房子住下', set: 'proud', dur: 8.5, p: {} },
  { at: '那里有火蛇和蝎子', set: 'snakes', dur: 7.5, p: {} },
  { at: '那里干渴没有水', set: 'flint', dur: 8, p: {} },
  { at: '免得你心里说', set: 'mine', dur: 7.5, p: {} },
  { at: '是他给你力气去挣财富', set: 'given', dur: 7.5, p: {} },
  { at: '如果真的忘记上帝', set: 'perish', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K;
  const M = moab(K), S = lawProps(K), { J, X, curve, day, earth, fade, glow, hamlet, haze, longTent, mass, moses, one, prints, quad, shape, town } = M;
  const dark = (c = '#17162a') => { g.fillStyle = c; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  /** 上半边慢慢暗下来，到 y 处化开 */
  const shade = (a, y) => { const q = g.createLinearGradient(0, y - 90, 0, y); q.addColorStop(0, `rgba(6,8,18,${a})`); q.addColorStop(1, 'rgba(6,8,18,0)'); g.fillStyle = q; g.fillRect(L - 300, -400, R - L + 600, y + 400); };
  /** 一条水：沿 P 弯下来，宽从 w0 到 w1 */
  const stream = (P, w0, w1, now, k = 1) => { const N = 40, m = Math.max(1, Math.floor(N * cl(k))); for (let n = 0; n < m; n++) { const a = P(n / N), b = P((n + 1) / N), w = lerp(w0, w1, n / N); seg(...a, ...b, LAMP, 0.95, w + 2.4); } for (let n = 0; n < m; n++) { const a = P(n / N), b = P((n + 1) / N), w = lerp(w0, w1, n / N); seg(...a, ...b, '58,122,190', 1, w); } for (let n = 0; n < 16; n++) { const t = (now * 0.16 + n / 16) % 1; if (t < k) { const [x, y] = P(t), w = lerp(w0, w1, t); ell(x + (RND[n] - 0.5) * w * 0.6, y, 2.4 * (0.4 + t), 1); fill(`rgba(${LAMP},0.8)`); } } };
  /** 叠好平放的一件衣服：上面看得见领口的折边、一道红边和穗子；中间在 (x, y) */
  const folded = (x, y, k, c) => at(x, y, 0, () => { g.scale(k, k); const E = '255,244,214'; for (let n = 0; n < 4; n++) { shape([[-46, 13 - n * 5], [-49, 10 - n * 5, -46, 8 - n * 5], [46, 8 - n * 5], [50, 10 - n * 5, 46, 13 - n * 5]]); g.closePath(); fill(n % 2 ? '#8e7650' : '#a38a60'); ink(E, 0.8, 1); } path([[-46, -7], [-32, -30], [36, -30], [47, -7]]); g.closePath(); fill(c); ink(E, 1, 1.5); path([[-39, -19], [41.5, -19]]); ink(E, 0.35, 1); path([[20, -7], [15, -30]]); ink('170,70,60', 1, 4); path([[27, -7], [21, -30]]); ink('170,70,60', 1, 1.6); shape([[-32, -30], [-20, -20, 2, -30]]); ink(E, 0.8, 1.3); for (let n = 0; n < 17; n++) seg(-44 + n * 5.4, 13, -44 + n * 5.4, 18, E, 0.8, 1); });

  return {
    road({ s, now }) {
      // 夜里的旷野，一长串脚印绕来绕去亮起来，一直连到眼前的队伍；前面一直有云柱火光领着
      const k = ramp(s, -2.4, 6.8); sky(1); J.ridge(120, 60, { c: '#2c2638', seed: 4 }); earth(122, '#3a2f38', SAND, 0.5); const P = (t) => { const u = cl(t); return [200 + Math.sin(u * 15) * lerp(120, 60, u) + lerp(-40, 40, u), lerp(130, 238, u)]; }; for (const q of [-1.4, 0, 1.4]) prints((t) => { const [x, y] = P(t); return [x + q * 4, y + q * 2.4]; }, k, GOLD, 1.1, 0.012); for (const [t, z] of [[0.1, 0.22], [0.32, 0.3], [0.52, 0.4], [0.74, 0.5]]) { const [x, y] = P(t); longTent(x + 26, y + 2, z, 0.8, ramp(k, t, t + 0.06)); } const [x, y] = P(k); X.pillar(x + 14, y + 4, lerp(34, 120, k), lerp(9, 24, k), now, 0.8, 1); M.mass(x - 14, y + 8, lerp(12, 44, k), lerp(3, 9, k), 26, { r: lerp(1.8, 4.4, k), seed: 10, now }); moses(x - 4, y + 4, lerp(0.7, 1.8, k));
    },
    hunger({ s, now }) {
      // 帐篷前一口锅，火快灭了，罐子倒着空着；围着的光暗暗的
      const k = ramp(s, 0.3, 5); M.wild(150, now, { k: 0.3 }); longTent(330, 206, 1.4, 0.3); longTent(-90, 204, 1.3, 0.3); X.cauldron(190, 170, 1.05, now, { steam: 0, heat: 1 - 0.75 * k }); for (const [x, y, h] of [[92, 244, 34], [128, 252, 28]]) at(x, y - 10, 1.5 * ramp(k, 0, 0.4), () => X.pot(0, 10, h)); X.bowl(270, 250, 0.5, 0); X.bowl(306, 244, 0.4, 0); for (const [x, y] of [[50, 218], [84, 208], [252, 214], [286, 220], [240, 244], [150, 214]]) one(x, y, LAMP, 7, lerp(0.9, 0.42, k), now);
    },
    manna({ s, now }) {
      // 天亮了，露水退去，地上一层细白的吗哪；人都出来拾，罐子筐子慢慢满了，光也亮了
      const k = ramp(s, 0.2, 2.8), b = ramp(s, 2.8, 6.8); sky(1 - k); fade(Math.max(0.02, k), () => day(0.8)); haze(200, 140, 420, 50, 0.6 * k); X.far(142, 0.7); earth(146, '#4a3e48', SAND, 0.6); for (const [x, y, z] of [[40, 178, 0.8], [150, 172, 0.75], [270, 172, 0.75], [370, 178, 0.8], [-80, 176, 0.8], [490, 176, 0.8]]) longTent(x, y, z, 0.5); for (let n = 0; n < 380; n++) { const x = L + RND[n] * (R - L), y = 188 + RND[(n + 400) % 1200] * 76, h = ramp(k * 1.4 - RND[(n + 800) % 1200] * 0.4, 0, 1), y0 = lerp(y - 90, y, h), left = 1 - 0.75 * ramp(b * 1.3 - RND[(n + 200) % 1200] * 0.5, 0, 0.5); if (h > 0) X.flake(x, y0, lerp(2.2, 4, RND[(n + 100) % 1200]), RND[n] * 3, h * left); } const T = [[70, 226], [148, 240], [236, 228], [318, 242], [-60, 236], [450, 236]]; T.forEach(([x, y], n) => { if (n % 2) { X.basket(x, y + 6, 1.15, `rgba(244,246,255,${0.15 + 0.85 * b})`); } else X.bowl(x, y, 0.42, b); for (const e of [-1, 1]) { const u = x + e * (28 + Math.sin(now * 1.3 + n + e) * 6), v = y + Math.cos(now * 1.1 + n * 2 + e) * 4; one(u, v, LAMP, 6, lerp(0.5, 1, b), now); } });
    },
    clothes({ s, now }) {
      // 席子上平放着一件叠好的衣服，旁边一双皮凉鞋；头上太阳一个接一个划过去，衣服和鞋还是好好的
      const k = cl(s / 7.4); dark('#1c1a2c'); g.fillStyle = `rgba(110,92,112,${0.28 + 0.12 * Math.sin(s * 5)})`; g.fillRect(L - 300, -400, R - L + 600, 550); for (let n = 0; n < 5; n++) { const t = (k * 5 + n) - 4; if (t <= 0 || t >= 1) continue; const a = Math.PI * (1 - t); X.sun(200 + Math.cos(a) * 230, 140 - Math.sin(a) * 108, 14, now, Math.sin(Math.PI * t) ** 0.4); } for (let n = 0; n < 5; n++) { const x = 60 + n * 70, t = ramp(k, 0.12 + n * 0.16, 0.24 + n * 0.16); ell(x, 26, 6, 6); fill(`rgba(240,206,130,${0.75 * t})`); } X.far(148, 0.4); earth(150, '#40343c', SAND, 0.6); J.mat(196, 262, 176); glow(196, 270, 230, 0.35 + 0.3 * k, WARM); folded(136, 236, 1.3, '#b59c74'); for (const e of [0, 1]) at(290 + e * 6, 224 + e * 18, -0.06, () => { shape([[-24, 0], [-22, -6, -10, -5], [6, -4, 16, -7], [28, -5, 26, 1], [24, 7, 12, 6], [-4, 4, -14, 5], [-24, 6, -24, 0]]); g.closePath(); fill('#8a5a36'); ink('255,220,160', 1, 1.4); shape([[18, 0], [10, -9, 2, -5]]); ink('255,226,170', 1, 1.8); shape([[18, 0], [10, 9, 2, 5]]); ink('255,226,170', 1, 1.8); shape([[-14, -5], [-20, 0, -14, 5]]); ink('255,226,170', 1, 1.8); }); one(368, 196, LAMP, 8, 1, now);
    },
    son({ s, now }) {
      // 山路边一道深沟；小的光往沟边跑，大的光赶上去拦住，带他走回路上
      const a = ramp(s, 0.2, 2.2), c = ramp(s, 1.4, 3), b = ramp(s, 3.4, 6.8); J.day(0.4); X.far(130, 0.6); earth(134, '#40363c', SAND, 0.6); path([[286, 134], [272, 150], [280, 166], [254, 184], [262, 204], [236, 222], [244, 244], [214, 268], [206, 330], [560, 330], [500, 262], [470, 240], [476, 214], [430, 192], [424, 166], [390, 152], [382, 134]]); g.closePath(); fill('#0b0c1a'); ink(SAND, 1, 1.8); for (let n = 0; n < 12; n++) { const x = 276 - n * 5, y = 158 + n * 9; seg(x, y, x + 16, y + 26, SAND, 0.4, 1); } shape([[-420, 244], [20, 252, 110, 226], [190, 200, 176, 134]]); ink('190,154,112', 0.5, 18); const Q = curve([214, 206], [150, 214], [170, 180], [178, 146]), x0 = lerp(70, 226, a), y0 = lerp(238, 202, a), bx = lerp(50, 206, c), by = lerp(244, 212, c), [qx, qy] = Q(b), z = lerp(1, 0.72, b); one(b > 0 ? qx : bx, b > 0 ? qy + 4 : by, LAMP, 11 * z, 1, now); one(b > 0 ? qx + 17 * z : x0, b > 0 ? qy - 2 : y0, b > 0.3 ? WARM : LAMP, 6.4 * z, 1, now); glow(qx, qy, 50, 0.6 * b, GOLD); prints((t) => { const [u, v] = Q(t); return [u + 4, v + 12]; }, b, GOLD, 1, 0.09); J.olive(60, 180, 1, now); 
    },
    water({ s, now }) {
      // 青山上泉眼一个个冒水，水顺着山坡流下来，在山谷里合成一条河，两边都绿了
      const k = ramp(s, 0.2, 5.6); J.day(0.6); haze(200, 80, 320, 70, 0.9 * k); X.far(120, 0.5); J.knoll(20, 62, 230, 180, { c: k > 0.5 ? '#2f5a42' : '#2c4a40' }); J.knoll(390, 58, 230, 180, { c: '#2f5a42' }); J.knoll(-240, 74, 220, 180, { c: '#2a4a3c' }); J.knoll(640, 74, 220, 180, { c: '#2a4a3c' }); earth(180, '#33483a', SAND, 0.4); const A = curve([44, 96], [60, 130], [150, 150], [186, 196]), B = curve([356, 90], [330, 130], [260, 146], [210, 196]), C = curve([106, 128], [126, 150], [150, 170], [186, 196]); stream(A, 2, 9, now, k * 1.5); stream(C, 2, 7, now, k * 1.5); stream(B, 2, 9, now, k * 1.5); const D = curve([198, 194], [176, 216], [240, 238], [190, 330]); stream(D, 13, 46, now, ramp(k, 0.55, 1)); J.spring(44, 100, 0.55, now, ramp(k, 0, 0.2)); J.spring(356, 94, 0.55, now, ramp(k, 0, 0.2)); for (const [x, y, z] of [[70, 214, 1.1], [130, 226, 0.9], [300, 214, 1.1], [360, 228, 1.2], [-70, 220, 1.1], [480, 220, 1.1]]) J.olive(x, y, z * lerp(0.6, 1, k), now); for (const [x, y] of [[34, 250], [100, 254], [286, 252]]) J.sheep(x, y, 0.8, now, 1);
    },
    fruits({ s, now }) {
      // 一张长桌，七样东西一样样摆出来：小麦、大麦、葡萄、无花果、石榴、一罐橄榄油、一碗蜜
      const f = (n) => ramp(s, 0.2 + n * 0.85, 0.9 + n * 0.85), k = ramp(s, 0.2, 6.6); J.day(0.55); haze(200, 110, 340, 60, 0.9 * k); J.knoll(30, 74, 240, 146, { c: '#2f5a42' }); J.knoll(390, 78, 240, 146, { c: '#2f5a42' }); earth(146, '#33483a', SAND, 0.5); J.olive(20, 178, 1, now); J.olive(384, 178, 1, now); quad([[-120, 262], [-90, 196], [490, 196], [520, 262]], '#6a4a30', WOOD, 1, 1.8); for (let n = 1; n < 4; n++) seg(-90 - n * 8, 196 + n * 16, 490 + n * 8, 196 + n * 16, WOOD, 0.3, 1); const up = (n, d) => fade(f(n), () => at(0, (1 - f(n)) * -16, 0, d)), sheaf = (x, y, c, beard) => { for (let n = 0; n < 9; n++) { const e = (n - 4) / 4, tx = x + e * 19, ty = y - 48 + Math.abs(e) * 7; shape([[x + e * 5, y], [x - e * 3, y - 22, tx, ty]]); ink(c, 1, 1.5); for (let m = 0; m < 4; m++) { ell(tx + e * m * 1.4 + (m % 2 ? 1.8 : -1.8), ty - m * 3.6, 1.8, 3, e * 0.4); fill(`rgb(${c})`); } if (beard) for (const q of [-3, 0, 3]) seg(tx + e * 5, ty - 13, tx + e * 7 + q, ty - 25, c, 0.8, 0.8); } seg(x - 7, y - 20, x + 7, y - 20, '150,96,50', 1, 3); }; up(0, () => sheaf(46, 246, '246,206,112', 0)); up(1, () => sheaf(98, 246, '226,190,130', 1)); up(2, () => M.cluster(152, 216, 0.72)); up(3, () => { M.fig(196, 238, 1.25); M.fig(216, 244, 1.25); }); up(4, () => { M.pome(252, 236, 1.4); M.pome(272, 244, 1.2); }); up(5, () => { X.pot(314, 248, 48); shape([[300, 212], [322, 200, 336, 206]]); ink('136,170,110', 1, 2); for (const [x, y] of [[308, 206], [318, 202], [328, 203]]) { ell(x, y - 4, 3, 5, 0.6); fill('#5a7a48'); ink('190,220,150', 1, 0.9); } }); up(6, () => { X.bowl(364, 240, 0.5, 1, '240,176,64'); });
    },
    ore({ s, now }) {
      // 山脚一个洞口，两点光往外搬石头；火上的坩埚化开，红铜流进沙模里，旁边一堆黑沉沉的铁石
      const k = ramp(s, 0.4, 5.8); J.day(0.3); X.far(120, 0.5); J.knoll(70, 60, 200, 190, { c: '#4a3c40', terr: 3 }); J.knoll(-250, 80, 220, 190, { c: '#40363c', terr: 3 }); J.knoll(480, 84, 220, 190, { c: '#40363c', terr: 3 }); earth(188, '#3a3036', SAND, 0.6); shape([[62, 192], [60, 160, 76, 146], [96, 138, 116, 148], [130, 162, 128, 192]]); g.closePath(); fill('#0b0a16'); ink(SAND, 1, 1.8); for (const [x, y, a] of [[52, 130, 0.4], [140, 120, -0.5], [92, 112, 0.2], [24, 160, 0.9], [156, 160, -0.8]]) { seg(x - 12, y - a * 8, x + 12, y + a * 8, '120,206,170', 0.9, 2.6); } for (let n = 0; n < 11; n++) J.boulder(34 + (n % 5) * 17, 232 - Math.floor(n / 5) * 12, 0.72, n, ramp(k, n * 0.05, n * 0.05 + 0.1)); for (let n = 0; n < 2; n++) { const t = (s * 0.16 + n * 0.5) % 1, u = Math.abs(t * 2 - 1); one(lerp(96, 72, u), lerp(182, 214, u), LAMP, 5.6, 1, now); } X.fire(262, 232, 1.6, now); shape([[234, 186], [238, 210, 262, 212], [286, 210, 290, 186], [262, 194, 234, 186]]); g.closePath(); fill('#5a4038'); ink(SAND, 1, 1.6); ell(262, 187, 28, 6); fill(`rgb(${Math.round(lerp(120, 255, k))},${Math.round(lerp(80, 150, k))},70)`); ink('255,210,150', 1, 1.2); const f = ramp(k, 0.55, 1); if (f > 0) { shape([[289, 187], [312, 190, 318, lerp(190, 240, f)]]); ink('255,150,70', 1, 4); } X.box(296, 240, 84, 18, '#6a5a48', SAND, 1, 1.4); X.box(304, 241, 68 * f + 0.1, 7, '#ff9a50', null); one(338, 206, LAMP, 7, 1, now);
    },
    thanks({ s, now }) {
      // 屋外一桌饭，围着的光把话往上送，田和山都在金光里
      const k = ramp(s, 0.4, 5.4); J.day(0.5); haze(200, 60, 340, 120, 1.1 * k); J.knoll(40, 84, 240, 146, { c: '#2f5a42' }); J.knoll(380, 80, 240, 146, { c: '#2f5a42' }); earth(146, '#33483a', SAND, 0.5); M.wheat(-90, 186, 160, now); M.wheat(490, 186, 160, now); hamlet(60, 176, 0.9, WARM, 0.9); hamlet(344, 176, 0.9, WARM, 0.9); quad([[120, 246], [138, 218], [262, 218], [280, 246]], '#6a4a30', WOOD, 1, 1.6); for (let n = 0; n < 4; n++) J.loaf(158 + n * 16, 238 - (n % 2) * 6, 10); M.cluster(236, 214, 0.42); X.pot(256, 240, 22); const T = [[96, 222], [116, 204], [160, 198], [206, 196], [250, 200], [290, 208], [308, 230]]; T.forEach(([x, y], n) => { one(x, y, k > 0.3 ? WARM : LAMP, 7, 1, now); X.words(x, y - 8, lerp(x, 200, 0.6), -60, now, GOLD, k, 9, 10); });
    },
    proud({ s, now }) {
      // 房子越盖越高，牛羊越来越多，银子金子堆起来；屋顶那点光越升越大，上面来的光却被挡住、暗下去
      const f = (n) => ramp(s, 0.2 + n * 0.9, 1.4 + n * 0.9), k = ramp(s, 3.6, 7.4); J.day(0.45); haze(200, 0, 340, 110, 1.3 * (1 - k)); X.far(140, 0.6); earth(144, '#3c3a38', SAND, 0.5); X.home(196, 206, 1.7, { lit: 1, stair: 0 }); fade(f(0), () => { X.home(252, 206, 1.2, { lit: 1, stair: 0 }); X.box(118, 74, 100, 38, '#372f3e', SAND, 1, 1.6); X.box(112, 68, 112, 8, '#4a3a42', SAND, 1, 1.3); for (const [x, y] of [[138, 88], [186, 84]]) X.box(x, y, 8, 13, '#ffc878', MUD, 1, 1.1); }); fade(f(1), () => { X.ox(48, 230, 0.72, 0); X.ox(18, 250, 0.8, 0); J.sheep(86, 248, 0.8, 0, 0.5); J.sheep(112, 256, 0.8, 0, 0); }); fade(f(2), () => { S.silver(312, 252, 40, 1.7, 30); for (let n = 0; n < 9; n++) { const x = 348 + (n % 4) * 11, y = 250 - Math.floor(n / 4) * 8; ell(x, y, 7, 4.4, RND[n]); ink(GOLD, 1, 2.6); } }); const y = lerp(222, 60, k); one(lerp(286, 236, k), y, k > 0.5 ? '255,200,110' : LAMP, lerp(8, 12, k), 1, now); one(140, 196, LAMP, 6, 1 - 0.6 * k, now); shade(0.5 * k, 90);
    },
    snakes({ s, now }) {
      // 荒地上几条蛇吐着火一样的信子，石头边一只蝎子；云火领着一队光从中间走过去
      const k = ramp(s, 0, 7); M.wild(148, now, { k: 0.3, c: '#40302f' }); const x0 = lerp(-20, 300, k); X.pillar(x0 + 56, 214, 150, 26, now, 0.85, 1); M.mass(x0 - 60, 206, 86, 10, 46, { r: 4.4, seed: 60, now }); moses(x0 + 22, 206, 1.8); for (const [x, y, z, d] of [[70, 246, 1, 1], [300, 250, 1.1, -1], [196, 172, 0.7, 1], [-90, 240, 1, 1], [490, 236, 1, -1]]) at(x, y, 0, () => { g.scale(z * d, z); const P = []; for (let n = 0; n <= 26; n++) { const t = n / 26; P.push([-44 + t * 70, Math.sin(t * 9 - now * 2.4) * 6 * (1 - t * 0.5) - (t > 0.75 ? (t - 0.75) * 70 : 0)]); } path(P); ink('240,120,60', 1, 7.4); path(P); ink('90,34,30', 1, 4.8); for (let n = 2; n < 24; n += 3) ell(...P[n], 1.5, 1.1), fill('rgb(246,176,90)'); const [hx, hy] = P[26]; ell(hx + 3, hy, 7, 4.4, 0.1); fill('#7a2e26'); ink('246,150,80', 1, 1.4); const q = 0.5 + 0.5 * Math.sin(now * 7 + x); seg(hx + 10, hy, hx + 14 + 6 * q, hy - 2, '255,150,60', 1, 1.6); seg(hx + 14 + 6 * q, hy - 2, hx + 19 + 6 * q, hy - 6, '255,150,60', 1, 1.2); seg(hx + 14 + 6 * q, hy - 2, hx + 20 + 6 * q, hy + 1, '255,150,60', 1, 1.2); }); at(196, 256, 0, () => { const c = '222,160,96'; for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { path([[-6 + n * 5, e * 2], [-9 + n * 6, e * 8], [-12 + n * 7, e * 10]]); ink(c, 1, 1.3); } ell(0, 0, 13, 5.4); fill('#5a3a28'); ink(c, 1, 1.4); shape([[-12, 0], [-26, 0, -28, -12], [-28, -24, -17, -25]]); ink(c, 1, 4); seg(-17, -25, -11, -21, c, 1, 2); for (const e of [-1, 1]) { shape([[11, e * 2], [20, e * 9, 27, e * 5]]); ink(c, 1, 2.6); ell(30, e * 4, 5, 3, e * 0.3); fill('#5a3a28'); ink(c, 1, 1.3); } });
    },
    flint({ s, now }) {
      // 黑亮的燧石崖裂开一道，水从里头冲出来；地上又落了一层细白的吗哪，人围过来，都亮了
      const k = ramp(s, 1, 3.4), b = ramp(s, 3, 6.6); M.wild(150, now, { k: 0.45 }); path([[232, 212], [226, 150], [246, 118], [262, 74], [296, 86], [322, 66], [366, 104], [398, 150], [410, 212]]); g.closePath(); fill('#23222f'); ink(PALE, 1, 1.8); for (const Q of [[[262, 74], [276, 132], [262, 212]], [[322, 66], [316, 128], [340, 212]], [[246, 118], [276, 132], [316, 128], [366, 104]], [[366, 104], [364, 160], [380, 212]]]) { path(Q); ink(PALE, 0.55, 1.1); } path([[296, 92], [290, 120], [300, 146], [292, 168]]); ink('4,6,16', k, 7); for (const [e, w, c] of [[0, 11, '72,140,208'], [-7, 4, LAMP], [5, 2.6, LAMP], [11, 6, '72,140,208'], [-13, 5, '72,140,208']]) { const P = []; for (let q = 0; q <= 18; q++) { const t = (q / 18) * k; P.push([294 - t * 40 + e * (0.3 + t) + Math.sin(q * 0.9 + now * 5 + e) * 1.8, 146 + t * t * 92]); } path(P); ink(c, 0.9 * ramp(k, 0, 0.2), w); } ell(206, 246, 112 * k, 15 * k); fill('#2f6cae'); ink(LAMP, 1, 1.5); ell(206, 246, 72 * k, 8 * k); ink(LAMP, 0.4, 1); for (let n = 0; n < 220; n++) { const x = L + RND[n] * (R - L), y = 168 + RND[n + 300] * 96, h = ramp(b * 1.4 - RND[n + 600] * 0.4, 0, 1); if (h <= 0 || Math.hypot((x - 206) / 118, (y - 246) / 18) < 1 || (x > 222 && x < 416 && y < 216)) continue; X.flake(x, lerp(y - 80, y, h), 3.2, RND[n] * 3, h); } for (let n = 0; n < 40; n++) { const x = n < 28 ? -60 + RND[n + 40] * 240 : 340 + RND[n + 40] * 160, y = n < 28 ? 190 + RND[n + 90] * 36 : 230 + RND[n + 90] * 30; one(x, y, b > RND[n + 140] ? WARM : LAMP, 4.8, lerp(0.55, 1, k), now); } moses(196, 200, 2);
    },
    mine({ s, now }) {
      // 仓里堆满银子、罐子、口袋；一点光站在中间，话只在自己身边打转，影子把整间屋罩住
      const k = ramp(s, 0.4, 5.6); dark(); for (let r = 0; r < 18; r++) for (let q = L + (r % 2) * 16; q < R; q += 32) if (RND[(r * 31 + Math.round(q + 420)) % 1000] < 0.34) seg(q, 188 - r * 11, q + 26, 188 - r * 11, MUD, 0.24, 0.9); g.fillStyle = '#2f2735'; g.fillRect(L - 300, 196, R - L + 600, 800); seg(L, 196, R, 196, SAND, 0.7, 1.3); for (let n = 0; n < 7; n++) X.pot(20 + n * 24, 214 + (n % 2) * 5, 40); for (let n = 0; n < 5; n++) J.sack(286 + n * 27, 214 + (n % 2) * 5, 1.3); for (const x of [-60, -30, 440, 470]) X.pot(x, 216, 40); S.silver(76, 254, 46, 1.6, 10); S.silver(328, 254, 46, 1.6, 90); glow(200, 208, lerp(50, 120, k), 0.8, '255,190,100'); one(200, 214, '255,206,130', lerp(9, 15, k), 1, now); for (let n = 0; n < 60; n++) { const t = now * 0.7 + (n / 60) * 6.283 * 3, r = 30 + n * 0.95; if (n / 60 > k) break; ell(200 + Math.cos(t) * r, 206 + Math.sin(t) * r * 0.5, 2, 2); fill(`rgba(${GOLD},${0.9 - n / 90})`); } shade(0.6 * k, 190);
    },
    given({ s, now }) {
      // 天亮的田里，光从上面照在扶犁的人身上，他一路犁过去，麦子跟着长起来，罐子口袋在田边
      const k = ramp(s, 0.2, 6.8); J.day(0.65); haze(200, 20, 320, 120, 1.2); J.motes(lerp(110, 300, k), 90, 16, 120, 1.1, 2, now, 1); J.knoll(20, 92, 240, 146, { c: '#2f5a42' }); J.knoll(400, 88, 240, 146, { c: '#2f5a42' }); earth(146, '#4a3a34', SAND, 0.5); for (let n = 0; n < 7; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, 178 + n * 13 + Math.sin(x * 0.02 + n) * 1.6); ink('30,22,26', 0.7, 2); } const X0 = lerp(80, 300, k); for (let n = 0; n < 11; n++) { const x = -300 + n * 58, a = ramp(X0 - 100 - x, 0, 60); if (a > 0.02) { M.wheat(x, 192, 50, now, a); M.wheat(x + 12, 246, 50, now, a); } } X.ox(X0 + 34, 226, 0.95, s * 6); path([[X0, 200], [X0 - 40, 216], [X0 - 54, 232]]); ink(WOOD, 1, 3.2); seg(X0 - 40, 216, X0 - 58, 196, WOOD, 1, 2.8); quad([[X0 - 56, 226], [X0 - 44, 230], [X0 - 60, 240]], '#b98650', STRAW, 1, 1.1); glow(X0 - 70, 194, 60, 0.8, WARM); one(X0 - 70, 196, WARM, 8, 1, now);
    },
    perish({ s, now }) {
      // 远处几座城已经黑了；近处这一座，灯也一盏盏暗下去，旁边立着木像
      const k = ramp(s, 0.4, 6); sky(0.7); X.far(120, 0.5); earth(124, '#2a2632', SAND, 0.5); for (const [x, y, z] of [[36, 142, 0.42], [128, 136, 0.38], [272, 136, 0.38], [364, 142, 0.42], [-90, 146, 0.46], [490, 146, 0.46]]) town(x, y, z, now, 1); glow(200, 190, 170, 0.6 * (1 - k), '255,200,120'); town(200, 220, 1.12, now, k); J.asherah(56, 236, 0.9); J.baal(350, 236, 0.6, now, { fire: 1 - k }); for (let n = 0; n < 24; n++) { const x = 90 + RND[n] * 220, y = 234 + RND[n + 40] * 24, o = 1 - ramp(k, RND[n + 80] * 0.7, RND[n + 80] * 0.7 + 0.3); if (o > 0.05) light(x, y, 4.4, LAMP, o); if (o < 0.8) M.gone(x, y, 4, 1 - o); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
