// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 40 章故事版的画面：酒政和膳长下监、同一夜的两个梦、三根葡萄枝、三筐饼、第三天、约瑟被忘了。
// 光的说法照第 39 章开头：约瑟 金，埃及人 青，法老 紫加蓝冠，上帝 = 没有轮廓的金光。酒政身边总有那只金杯，膳长身边总有一筐饼，靠这个分开。
// 约瑟求酒政「请记得我」时，一小点金火跟着酒政走；最后一刻它在王宫门口灭了，就是「把他忘了」。
// 膳长的结局只画鸟、空筐和一个灭了的光圈，不画挂起来的样子。酒政的梦在天亮的颜色里，三个太阳升起来；膳长的梦在天黑的颜色里，三个太阳落下去。
// dreamProps(K) 给第 41 章也用：酒政、膳长、顶在头上的筐、啄食的鸟、葡萄树。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { RED, SAND, STRAW, WOOD } from './exodus-1.js';
import { EGYPT, WINE, WINELINE, josephProps } from './genesis-39.js';

const RND = (() => { const r = seeded(4013); return Array.from({ length: 900 }, () => r()); })();
const VINE = '132,190,128';

export const BEATS = [
  { at: '得罪了他们的主人埃及王', set: 'offend', dur: 6.5, p: { on: 1 } },
  { at: '拘押在护卫长的府里', set: 'taken', dur: 7, p: { on: 1 } },
  { at: '护卫长派约瑟照应他们', set: 'tend', dur: 7.5, p: { on: 1 } },
  { at: '各人的梦有各自的意思', set: 'night', dur: 7, p: { on: 1 } },
  { at: '见他们愁眉苦脸的', set: 'morning', dur: 6.5, p: { on: 1 } },
  { at: '却没有人能解', set: 'fog', dur: 6, p: { fog: 1, clear: 0 } },
  { at: '解梦不是上帝的事吗', set: 'fog', dur: 7, p: { fog: 1, clear: 1 } },
  { at: '树上有三根枝子', set: 'vine', dur: 6.5, p: { grow: 1 } },
  { at: '一发芽就开了花', set: 'vine', dur: 7.5, p: { grow: 1, ripe: 1 } },
  { at: '挤进法老的杯里', set: 'press', dur: 7.5, p: { on: 1 } },
  { at: '三根枝子就是三天', set: 'vine', dur: 7, p: { grow: 1, ripe: 1, days: 1 } },
  { at: '让你官复原职', set: 'raise', dur: 7, p: { on: 1 } },
  { at: '请记得我', set: 'remember', dur: 7.5, p: { on: 1 } },
  { at: '从希伯来人的地方被拐来的', set: 'stolen', dur: 7.5, p: { on: 1 } },
  { at: '头上顶着三筐白面饼', set: 'baskets', dur: 6.5, p: { pile: 1, birds: 0 } },
  { at: '从我头上的筐里啄来吃', set: 'baskets', dur: 7, p: { pile: 1, birds: 1 } },
  { at: '三个筐就是三天', set: 'dusk', dur: 7, p: { on: 1 } },
  { at: '把你的头从你身上抬起来', set: 'out', dur: 7, p: { on: 1 } },
  { at: '为所有的臣仆摆了宴席', set: 'feast', dur: 7, p: { feast: 1, lift: 0 } },
  { at: '他抬起了酒政的头', set: 'feast', dur: 6.5, p: { feast: 1, lift: 1 } },
  { at: '酒政又把杯递到法老手上', set: 'serve', dur: 6.5, p: { on: 1 } },
  { at: '膳长却被挂了起来', set: 'birds', dur: 7, p: { on: 1 } },
  { at: '酒政却没有记得约瑟', set: 'forgot', dur: 8, p: { on: 1 } },
];
const START = {
  offend: { on: 0 }, taken: { on: 0 }, tend: { on: 0 }, night: { on: 0 }, morning: { on: 0 }, fog: { fog: 0, clear: 0 }, vine: { grow: 0, ripe: 0, days: 0 }, press: { on: 0 }, raise: { on: 0 }, remember: { on: 0 }, stolen: { on: 0 },
  baskets: { pile: 0, birds: 0 }, dusk: { on: 0 }, out: { on: 0 }, feast: { feast: 0, lift: 0 }, serve: { on: 0 }, birds: { on: 0 }, forgot: { on: 0 },
};

// 三根枝子：从树顶分开，弯出去再往上翘
const ARMS = [[[200, 160], [150, 142], [92, 150], [66, 92]], [[200, 160], [192, 130], [212, 96], [200, 52]], [[200, 160], [250, 142], [308, 150], [334, 92]]];
const bez = ([a, b, c, d], t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };

export function dreamProps(K) {
  const { at, ell, fill, g, ink, path, seg } = K;
  const J = josephProps(K), { cup, egy, fade, loaves, shape } = J;
  /** 酒政：青光加一只金杯（wine 满几成，负数不画杯）。膳长：青光加一筐饼 */
  const butler = (x, y, now, k = 1, a = 1, wine = 1, side = 1) => { egy(x, y, 5.4 * k, a); if (wine >= 0) cup(x + side * 17 * k, y + 9 * k, 0.62 * k, wine, a); };
  /** 顶在头上的筐：又宽又浅，草编的。底在 (x, y)，约 104 宽。kind 0 空的，1 白面饼，2 各样烤的；left 剩几成 */
  const tray = (x, y, k, kind = 1, left = 1, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); ell(0, -17, 50, 7); fill('#33261c'); ink(STRAW, 1, 1.4);
    if (kind === 1) [[-34, 0], [-17, 1], [1, 0], [19, 1], [35, 0], [-25, 2], [-8, 3], [10, 2], [27, 3], [1, 4]].forEach(([u, r], n) => { if (n / 10 >= left) return; const v = -19 - (r >= 2 ? 8 : r) - (r === 4 ? 6 : 0); if (n % 3 === 1) { shape([[u - 7, v + 5], [u - 5, v - 12, u, v - 15], [u + 5, v - 12, u + 7, v + 5]]); g.closePath(); fill('#f1e6c8'); ink('255,252,238', 1, 1.1); seg(u - 2, v - 7, u - 3, v + 1, '176,150,108', 0.9, 0.9); } else { ell(u, v, 11, 4.4, n % 2 ? 0.12 : -0.1); fill('#f1e6c8'); ink('255,252,238', 1, 1.1); for (const q of [-5, 0, 5]) seg(u + q - 1, v - 2, u + q + 1.4, v + 1.8, '176,150,108', 0.9, 0.9); } });
    if (kind === 2) { at(-22, -17, 0, () => { g.scale(0.94, 1); loaves(0, 0, 1, Math.min(6, Math.ceil(6 * left))); }); if (left > 0.4) at(24, -17, 0, () => loaves(0, 0, 0.88, Math.min(6, Math.ceil(9 * left - 3)))); }
    shape([[-50, -17], [-44, 0, -26, 1], [0, 5, 26, 1], [44, 0, 50, -17], [28, -9, 0, -9], [-28, -9, -50, -17]]); g.closePath(); fill('#6a5028'); ink(STRAW, 1, 1.5); for (let n = -8; n <= 8; n++) seg(n * 5.6, -10 - n * n * 0.07, n * 3.7, 1.8 - n * n * 0.02, STRAW, 0.6, 0.9); for (const v of [-5, -0.6]) { shape([[-46 - v * 1.4, v - 6], [0, v + 4, 46 + v * 1.4, v - 6]]); ink('150,110,50', 1, 1.3); }
  }));
  const baker = (x, y, now, k = 1, a = 1, side = 1) => { egy(x, y, 5.4 * k, a); tray(x + side * 27 * k, y + 9 * k, 0.4 * k, 1, 1, a); };
  /** 停着啄食的鸟，脚在 (x, y)，头朝 dir */
  const pecker = (x, y, k, dir, now, n = 0, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); const q = Math.max(0, Math.sin(now * 3.4 + n * 2.1)) * 0.75; for (const u of [-2, 3]) seg(u, -7, u + 1, 0, '214,170,110', 1, 1.3); at(0, -11, q * 0.6, () => { shape([[-15, 5], [-25, 4], [-26, 8], [-13, 8]]); g.closePath(); fill('#141a30'); ink(LAMP, 1, 1.1); shape([[-15, 6], [-10, -5, 2, -6], [9, -10, 14, -7], [17, -4, 13, 0], [10, 7, 0, 7], [-9, 9, -15, 6]]); g.closePath(); fill('#26304e'); ink(LAMP, 1, 1.3); shape([[-17, 7], [-6, -3, 6, 0], [0, 6, -17, 7]]); g.closePath(); fill('#141a30'); ink(LAMP, 0.9, 1); path([[15.4, -6.4], [22, -2.4], [14.6, -3]]); g.closePath(); fill('#e0b060'); ell(11.6, -5.4, 1.2, 1.2); fill('#ffe29e'); }); }));
  /** 葡萄叶：五个角 */
  const vineLeaf = (x, y, k, rot, a = 1) => { if (a > 0.02) at(x, y, rot, () => { g.scale(k * a, k * a); path([[0, 0], [-5, 1.6], [-10, -1.5], [-7.4, -5.4], [-9.4, -11], [-4, -10.4], [0, -16], [4, -10.4], [9.4, -11], [7.4, -5.4], [10, -1.5], [5, 1.6]]); g.closePath(); fill('#2f6148'); ink(VINE, 1, 1.2); for (const [u, v] of [[0, -12], [-6, -8.4], [6, -8.4]]) seg(0, 0, u, v, VINE, 0.6, 0.8); }); };
  /** 一串葡萄，挂在 (x, y) 下面。size 长到多大，ripe 0 青 → 1 紫 */
  const grapes = (x, y, k, size = 1, ripe = 1) => { if (size > 0.03) at(x, y, 0, () => { g.scale(k * size, k * size); seg(0, -3, 0, 5, WOOD, 1, 1.6); [[-9, 6], [0, 5], [9, 6], [-12, 13], [-4, 13], [5, 13], [12, 12], [-8, 20], [0, 20], [8, 20], [-4, 27], [4, 27], [0, 34]].forEach(([u, v]) => { ell(u, v, 4.9, 4.9); fill(`rgb(104,${Math.round(lerp(150, 44, ripe))},${Math.round(lerp(84, 116, ripe))})`); ink(ripe > 0.5 ? '224,176,240' : '196,230,160', 1, 1); ell(u - 1.5, v - 1.6, 1.2, 1.2); fill('rgba(255,244,255,0.85)'); }); }); };
  const blossom = (x, y, k, a) => { if (a > 0.02) for (let n = 0; n < 11; n++) { const r = Math.floor(n / 3), u = ((n % 3) - 1) * (6 - r * 1.3), v = 5 + r * 6; ell(x + u * k, y + v * k, 2 * k * a, 2 * k * a); fill('#f6f2c8'); ell(x + u * k, y + v * k, 0.8 * k * a, 0.8 * k * a); fill('#c8b04c'); } };
  /** 一棵葡萄树，根在 (200, 250)，三根枝子。grow 长起来，leaf 发芽，bloom 开花，size 葡萄多大，ripe 多熟 */
  const vineTree = (grow, leaf, bloom, ripe, size, now) => {
    const bark = (pts, w) => { path(pts); ink('70,48,34', 1, w + 2.6); path(pts); ink('176,134,92', 1, w); }; const t0 = cl(grow * 2.4);
    { const pts = []; for (let q = 0; q <= t0 + 0.001; q += 0.1) pts.push([200 + Math.sin(q * 7) * 5, lerp(250, 160, q)]); if (pts.length > 1) bark(pts, 7); for (let n = 1; n < pts.length - 1; n++) seg(pts[n][0] - 2.4, pts[n][1], pts[n][0] + 1.6, pts[n][1] - 5, '92,64,44', 1, 1.1); if (t0 > 0.1) for (const e of [-1, 1]) bark([[200, 244], [200 + e * 12, 251], [200 + e * 22, 253]], 3); }
    ARMS.forEach((A, m) => { const k = ramp(grow, 0.34 + m * 0.12, 0.72 + m * 0.12); if (k <= 0.01) return; const pts = []; for (let q = 0; q <= k + 0.001; q += 0.05) pts.push(bez(A, q)); if (pts.length > 1) bark(pts, 4.4); const [ex, ey] = bez(A, k); g.beginPath(); for (let q = 0; q < 7; q += 0.4) g.lineTo(ex + Math.sin(q) * (1 + q * 0.9), ey - q * 2.2 + Math.cos(q) * 2); ink(VINE, 0.9 * k, 1.1);
      for (let n = 0; n < 9; n++) { const t = 0.16 + n * 0.1, e = n % 2 ? 1 : -1, a = ramp(leaf, t * 0.6, t * 0.6 + 0.35); if (t > k) continue; const [x, y] = bez(A, t); vineLeaf(x + e * 5, y + (e > 0 ? 3 : -4), 1.02, e * 0.75 + Math.sin(now * 0.9 + n) * 0.06, a); }
      for (let n = 0; n < 3; n++) { const t = 0.34 + n * 0.27, [x, y] = bez(A, t), u = x + (m === 1 ? (n % 2 ? 17 : -17) : 0); if (m === 1 && size + bloom > 0.02) seg(x, y, u, y + 5, '176,134,92', 1, 1.6); blossom(u, y + 6, 1.1, bloom * (1 - size)); grapes(u, y + 8, 0.94, size, ripe); } });
  };
  return { ...J, baker, blossom, butler, grapes, pecker, tray, vineLeaf, vineTree };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const D = dreamProps(K), { baker, bird, board, box, butler, cup, curve, day, earth, egy, fade, far, glory, glow, gone, grapes, hall, joseph, king, lamp, loaves, longTent, mat, palm, pecker, pot, prints, prison, pylon, rock, say, shape, sheep, shrub, STEP, sun, throne, tongue, tray, villa, vineLeaf, vineTree } = D;
  const dim = (a) => { g.fillStyle = `rgba(10,10,22,${a})`; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  /** 地底下的牢房剖面：约瑟就关在护卫长宅子底下。(x, y) 是地面上、台阶口的左边 */
  const cellar = (x, y, now, warm = 0.4) => { const X = x - 84, Y = y + 30; box(X, Y, 128, 74, '#211b25'); g.save(); g.beginPath(); g.rect(X, Y, 128, 74); g.clip(); for (let yy = Y, m = 0; yy < Y + 58; yy += 10, m++) for (let xx = X - 20 + (m % 2) * 13; xx < X + 130; xx += 26) box(xx, yy, 26, 10, null, '190,142,100', 0.28, 0.8); g.fillStyle = '#28222c'; g.fillRect(X, Y + 58, 128, 20); seg(X, Y + 58, X + 128, Y + 58, SAND, 0.8, 1.2); glow(X + 50, Y + 44, 90, warm, GOLD); g.restore(); box(X, Y, 128, 74, null, PALE, 1, 1.7); box(x + 6, y, 24, 32, '#211b25'); seg(x + 6, y, x + 6, Y, PALE, 1, 1.5); seg(x + 30, y, x + 30, Y, PALE, 1, 1.5); for (let n = 0; n < 7; n++) { const sx = x + 30 - n * 8.5, sy = y + 3 + n * 12.3; path([[sx, sy], [sx - 8.5, sy], [sx - 8.5, sy + 12.3]]); ink(PALE, 0.95, 1.5); } };

  return {
    offend({ s, now }) {
      // 王座前：一个捧着杯，一个捧着饼；王的光发了红，两个人一步步往后退，光也暗了
      const k = ramp(s, 1.2, 5.2); hall(now); throne(290, 206, 1.25); if (k > 0) glow(290, 160, 120, 0.8 * k, RED); king(290, 160, 1.6); for (let n = 0; n < 4; n++) egy(356 + n * 22, 222 + (n % 2) * 9, 3.6); if (k > 0.05) say(276, 164, 2.95, now, RED, k, 76, 20, 0.4); const x = lerp(196, 100, k); prints((t) => [lerp(210, x, t), 252], k, EGYPT, 1, 0.09); butler(x, 226, now, 1.35, 1 - k * 0.3); baker(x - 34, 246, now, 1.35, 1 - k * 0.3, -1);
    },
    taken({ s, now }) {
      // 剖面：左边是王宫的塔门，右边是护卫长的宅子，地底下的牢房里已经有一点金光；两个人被押过去，下了台阶
      const k = ramp(s, 0.2, 6.6); sky(0.9); far(140, 0.6); earth(150, '#3a3040', SAND, 0.7); pylon(52, 152, 0.62); villa(312, 152, 0.62, { lit: 0.7 }); palm(170, 152, 54, 0.8); palm(400, 152, 50, 0.8); cellar(252, 152, now, 0.5); joseph(186, 230, now, 1.2);
      const Q = (t) => { const q = cl(t); return q < 0.62 ? [lerp(70, 268, q / 0.62), 143] : [lerp(268, 222, (q - 0.62) / 0.38), lerp(143, 230, (q - 0.62) / 0.38)]; }, P0 = Q(k), P1 = Q(k * 0.93 - 0.03); prints((t) => [lerp(60, 262, t), 158], cl(k / 0.62), EGYPT, 0.9, 0.05); const g1 = Q(Math.min(0.6, k + 0.08)); lamp(g1[0] + 12, g1[1] + 1, 0.6, now, 1); egy(g1[0], g1[1], 4); egy(P0[0], P0[1], 5); cup(P0[0] + 9, P0[1] + 8, 0.4, 0); egy(P1[0], P1[1], 5); tray(P1[0] - 11, P1[1] + 8, 0.24, 1);
    },
    tend({ s, now }) {
      // 窗外黑了又亮、亮了又黑；约瑟一趟趟端饼、端水给他们两个
      const end = s >= 7.4, t = end ? 3.2 : (s / 7.5) * 3.2, on = Math.sin(t * Math.PI * 2 - 0.6) > 0 ? 1 : 0, u = end ? 0.42 : (t * 1.5) % 1, X = 168 + Math.sin(Math.min(1, u * 1.2) * Math.PI) * 66; prison(now, { day: on, warm: 0.4 }); mat(268, 240, 1.2); mat(344, 262, 1.2); butler(268, 228, now, 1.2, 0.9, 0); baker(344, 250, now, 1.2, 0.9); for (const [x, y] of [[246, 252], [312, 272]]) { loaves(x, y, 0.62, 3); pot(x + 22, y + 1, 15); } prints((q) => [lerp(130, 234, q), 252 + Math.sin(q * 5) * 3], cl(t * 1.4), GOLD, 1, 0.08); joseph(X, 238, now, 1.5); if (u < 0.5) loaves(X + 18, 244, 0.6, 4); else pot(X + 17, 248, 18);
    },
    night({ s, now }) {
      // 夜里，两个人睡在席子上；一个上方浮出一棵葡萄树，另一个上方浮出三个叠起来的筐
      const a = ramp(s, 0.6, 3), b = ramp(s, 2.6, 5.4); prison(now, { warm: 0.12 }); dim(0.45); mat(130, 254, 1.5); mat(292, 254, 1.5); egy(130, 246, 6); egy(292, 246, 6);
      for (const [x, k] of [[130, a], [292, b]]) for (let n = 0; n < 4; n++) glow(x + Math.sin(now * 0.6 + n) * 5, 226 - n * 14, 12 + n * 6, 0.4 * k, LAMP);
      fade(a, () => { glow(130, 128, 96, 0.55, '120,170,140'); at(130, 192, 0, () => { g.scale(0.54, 0.54); g.translate(-200, -250); vineTree(1, 1, 0, 1, 1, now); }); }); fade(b, () => { glow(292, 134, 96, 0.55, '190,120,96'); for (let n = 0; n < 3; n++) tray(292, 188 - n * 30, 0.98, n === 2 ? 2 : 1); });
    },
    morning({ s, now }) {
      // 天亮了，牢门开着；约瑟提着水下来，那两点光却暗暗的，低着，不动
      const k = ramp(s, 0.4, 4.4), [x, y] = STEP(k); prison(now, { day: 1, open: 0.95, warm: 0.3 }); mat(270, 254, 1.3); mat(346, 262, 1.2); for (const [u, v] of [[270, 250], [346, 258]]) { ell(u, v + 5, 26, 8); fill('rgba(6,7,16,0.6)'); egy(u, v, 5.6, 0.42); } cup(292, 260, 0.6, 0, 0.8); tray(374, 268, 0.4, 0, 0, 0.8); prints((t) => { const q = STEP(t); return [q[0], q[1] + 8]; }, k, GOLD, 1, 0.08); joseph(x, y, now, 1.5); pot(x + 18, y + 9, 20); if (s > 4) say(x + 6, y - 2, 0.1, now, GOLD, ramp(s, 4, 5), 48, 14, 0.36);
    },
    fog({ s, now, p }) {
      // 两个人头上各有一团雾，雾里有东西，看不清；说到上帝，一团金光照下来，雾散开，看得见是葡萄和筐
      const c = p.clear, f = p.fog * (1 - c); prison(now, { day: 1, warm: 0.2 + 0.3 * c }); dim(0.35); glory(200, 60, c, now, 74);
      fade(0.12 + 0.88 * c, () => { at(98, 208, 0, () => { g.scale(0.5, 0.5); g.translate(-200, -250); vineTree(1, 1, 0, 1, 1, now); }); for (let n = 0; n < 3; n++) tray(306, 206 - n * 27, 0.86, n === 2 ? 2 : 1); }); for (const x0 of [98, 306]) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + now * 0.16, r = 18 + RND[n] * 34 + c * 70, x = x0 + Math.cos(a) * r * 1.3, y = 156 + Math.sin(a) * r * 0.8, z = 20 + RND[n + 20] * 16; ell(x, y, z, z * 0.62); fill(`rgba(86,94,122,${0.34 * f})`); ell(x, y, z, z * 0.62, 0, 2.4 + n, 5 + n); ink(PALE, 0.5 * f, 1); }
      egy(98, 244, 6.4, 0.55 + 0.45 * c); egy(306, 244, 6.4, 0.55 + 0.45 * c); joseph(200, 236, now, 1.7);
    },
    vine({ s, now, p, B }) {
      // 一棵葡萄树：先是树干，再分出三根枝子；发芽、开花、一串串熟了；三根枝子上头，太阳一个一个升起来
      const d = p.days, r = B.p.ripe ? (B.p.days ? 1 : cl(s / 6.8)) : 0; sky(0.9); K.dawn(0.3 + 0.35 * d); far(228, 0.5); if (B.p.days) [66, 200, 334].forEach((x, n) => { const q = ramp(s, 0.4 + n * 1.9, 2.4 + n * 1.9); if (q > 0.01) sun(x, lerp(130, n === 1 ? 22 : 50, q), 11, now, q); }); earth(238, '#2b3036', '170,190,140', 0.5); glow(200, 130, 220, 0.24, '150,200,150');
      at(0, B.p.days ? 14 * d : 0, 0, () => vineTree(B.p.ripe ? 1 : p.grow, B.p.ripe ? ramp(r, 0, 0.35) : 0, B.p.ripe ? ramp(r, 0.28, 0.5) : 0, ramp(r, 0.72, 0.98), ramp(r, 0.5, 0.86), now)); egy(116, 246, 6.4);
    },
    press({ s, now }) {
      // 杯在手里：葡萄挤下来，一滴滴进杯；杯满了，递到法老那边
      const q = ramp(s, 0, 3.8), m = ramp(s, 4, 6.8); sky(0.9); K.dawn(0.35); far(200, 0.5); earth(210, '#2b3036', '170,190,140', 0.5); throne(312, 226, 1.35); king(312, 178, 1.8); shape([[-60, 40], [40, 20, 110, 44], [150, 56, 176, 44]]); ink('70,48,34', 1, 8); shape([[-60, 40], [40, 20, 110, 44], [150, 56, 176, 44]]); ink('176,134,92', 1, 5); [[30, 32, -0.6], [62, 30, 0.7], [92, 38, -0.7], [150, 52, 0.6], [172, 46, -0.3], [-20, 34, 0.5]].forEach(([x, y, r]) => vineLeaf(x, y, 1.6, r)); grapes(40, 40, 1.15, 1, 1); grapes(154, 58, 0.95, 1, 1); const sq = m > 0 ? 0 : Math.sin(now * 4) * 0.06; grapes(108, 62, 1.7 * (1 - q * 0.16 + sq), 1, 1);
      if (m < 0.02) for (let n = 0; n < 6; n++) { const t = (now * 0.9 + n / 6) % 1; ell(108 + Math.sin(n * 4) * 4, lerp(118, 190, t * t), 2.4, 4); fill(WINE); ink(WINELINE, 1, 1); } const x = lerp(108, 262, m), y = lerp(228, 200, m) - Math.sin(Math.PI * m) * 10; glow(x, y - 20, 50, 0.45, GOLD); cup(x, y, 1.7, cl(0.1 + q)); egy(lerp(72, 222, m), y - 4, 6.6);
    },
    raise({ s, now }) {
      // 低低的一点光被提起来，一直提到王座边上，杯也回到手里
      const k = ramp(s, 0.6, 5.4); hall(now, { lit: 1.2 }); throne(270, 206, 1.35); king(270, 158, 1.75); const Q = curve([70, 262], [90, 200], [140, 150], [196, 164]), [x, y] = Q(k); for (let n = 1; n < 12; n++) { const [u, v] = Q((k * n) / 12); light(u, v, 1.6 + n * 0.12, EGYPT, 0.16 + n * 0.035); } glow(x, y, 60, 0.6 * k, EGYPT); butler(x, y, now, 1.45, 0.45 + 0.55 * k, ramp(k, 0.5, 1)); for (let n = 0; n < 4; n++) egy(336 + n * 22, 226 + (n % 2) * 9, 3.6); prints((t) => [lerp(-40, 66, t), 272], 1, EGYPT, 1, 0.12);
    },
    remember({ s, now }) {
      // 约瑟身上分出一小点金火，跟着酒政上了台阶，走到牢门口
      const a = ramp(s, 0.4, 2.4), k = ramp(s, 2.6, 6.8); prison(now, { day: 1, open: 0.95, warm: 0.3 }); mat(306, 262, 1.3); const [bx, by] = STEP(1 - k); prints((t) => { const q = STEP(1 - t); return [q[0], q[1] + 8]; }, k, EGYPT, 1, 0.08); butler(bx, by, now, 1.3, 1, 0, -1); const fx = lerp(276, bx + 16, a), fy = lerp(232, by + 4, a) - Math.sin(Math.PI * a) * 22; glow(fx, fy - 6, 34, 0.8, GOLD); tongue(fx, fy + 3, 15, 7, now * 5, 1); joseph(286, 238, now, 1.8); if (k < 0.9) say(270, 230, 3.2, now, GOLD, 1 - k, 60, 16, 0.36);
    },
    stolen({ s, now }) {
      // 远处右边是希伯来人的帐篷；一串脚印从帐篷走过旷野，走到埃及，下到地底的牢房
      const k = ramp(s, 0.2, 6.2); day(0.5); far(120, 0.8); earth(128, '#3a2f3a', SAND, 0.6); for (let n = 0; n < 22; n++) { const x = 226 + RND[n] * 620, y = 140 + RND[n + 30] * 118; n % 2 ? shrub(x, y, 1) : rock(x, y, 18, 8); } for (const [x, y, z] of [[318, 158, 0.8], [372, 174, 0.95], [440, 160, 0.8], [510, 176, 0.9]]) { glow(x, y - 10, 44, 0.4, GOLD); longTent(x, y, z, 0.8); } for (const [x, y] of [[290, 180], [330, 192], [400, 194]]) sheep(x, y, 0.55, now, 1); villa(96, 154, 0.62, { lit: 0.5 }); palm(18, 154, 46, 0.8); cellar(166, 154, now, 0.3 + 0.3 * k);
      const Q = curve([334, 168], [320, 226], [250, 236], [186, 160]), Q2 = (t) => [lerp(186, 130, t), lerp(160, 232, t)], W = (t) => (t < 0.72 ? Q(t / 0.72) : Q2((t - 0.72) / 0.28)); prints(W, k, GOLD, 1.25, 0.034); joseph(...W(k), now, 1.4);
    },
    baskets({ s, now, B }) {
      // 膳长那点光头上，一个一个叠上三个大筐，装着白面饼；最上面那筐是各样烤的；后来鸟飞下来啄
      const b = B.p.birds ? ramp(s, 0.4, 3) : 0, w = Math.sin(now * 1.2) * 0.02; sky(0.7); K.dawn(0.22); far(232, 0.5); earth(242, '#33293a', SAND, 0.5); glow(200, 150, 210, 0.3, '214,140,96'); egy(200, 250, 8.4); at(200, 238, w, () => { for (let n = 0; n < 3; n++) { const a = B.p.birds ? 1 : ramp(s, 0.3 + n * 1.6, 1.7 + n * 1.6); tray(0, -4 - n * 50 - (1 - a) * 60, 1.5, n === 2 ? 2 : 1, n === 2 && B.p.birds ? 1 - 0.62 * ramp(s, 2, 6.6) : 1, a); } });
      if (b > 0) { [[-1, 146, 102, 1], [1, 254, 104, -1], [1, 206, 88, -1]].forEach(([e, x, y, dir], n) => { const t = ramp(s, 0.3 + n * 0.7, 2.4 + n * 0.7), X = lerp(x + e * 190, x, t), Y = lerp(-20, y, t); if (t < 0.98) at(X, Y - 8, 0, () => { g.scale(dir, 1); bird(0, 0, 1.2, now * 9 + n); }); else pecker(X, Y, 1.15, dir, now, n); }); for (const [n, x, y] of [[4, 70, 60], [5, 334, 48], [6, 356, 96]]) at(x + Math.sin(now * 0.7 + n) * 16, y + Math.cos(now + n) * 6, 0, () => { g.scale(n % 2 ? -1 : 1, 1); fade(b, () => bird(0, 0, 1.05, now * 8 + n)); }); for (let n = 0; n < 7; n++) { const t = (now * 0.5 + RND[n]) % 1; ell(140 + RND[n + 9] * 120, lerp(100, 236, t), 1.7, 1.3); fill(`rgba(240,214,160,${b * (1 - t)})`); } }
    },
    dusk({ s, now }) {
      // 三个筐从叠着的样子分开，一字摆开；每个筐后面一个太阳落下去，天一层层黑了
      const k = ramp(s, 0, 1.8), done = ramp(s, 1.6, 6.8), X = [74, 200, 326]; sky(1 - 0.5 * (1 - done)); K.dawn(0.85 * (1 - done)); X.forEach((x, n) => sun(x, lerp(96, 218, ramp(s, 1.4 + n * 1.7, 3.4 + n * 1.7)), 13, now, 1)); far(196, 1); earth(200, '#231f33', SAND, 0.6); X.forEach((x, n) => { const q = ramp(s, 1.4 + n * 1.7, 3.4 + n * 1.7); tray(lerp(200, x, k), lerp(244 - n * 36, 246, k), 1.08, 1, 1, 1 - q * 0.45); });
    },
    out({ s, now }) {
      // 一点青光被提上去，越高越暗，灭成一个空圈；鸟在周围绕，不再有别的
      const k = ramp(s, 0.5, 4.6), y = lerp(216, 112, k), off = ramp(s, 2.6, 5); sky(1); K.dawn(0.25 * (1 - k)); far(214, 0.8); earth(222, '#1d1a2c', SAND, 0.5); moon(340, 36, 0.7, 0); tray(108, 252, 0.9, 0); tray(172, 262, 0.8, 0); for (let n = 1; n < 9; n++) light(200, lerp(216, y, n / 9), 1.4, EGYPT, 0.3 * (1 - off * 0.7)); egy(200, y, 7.4, 1 - off); gone(200, y, 8, off); for (let n = 0; n < 7; n++) { const t = now * 0.42 + n * 0.9, e = Math.sin(t) > 0 ? 1 : -1; fade(ramp(s, 1.4 + n * 0.4, 2.8 + n * 0.4), () => at(200 + Math.cos(t) * (74 + n * 13), y + Math.sin(t) * (26 + n * 5) - 4, 0, () => { g.scale(-e, 1); bird(0, 0, 1.15, now * 7 + n * 2); })); }
    },
    feast({ s, now, p, B }) {
      // 王宫里灯火通明，一桌桌饭食，坐满了臣仆；然后人群里有两点光一起被提到前面高处
      const l = p.lift, f = B.p.lift ? 1 : cl(s / 5.6); hall(now, { lit: 1.2 }); throne(200, 200, 1.2); king(200, 156, 1.6); for (const x of [32, 116, 284, 368, -52, -136, 452, 536]) lamp(x + 42, 128, 0.8, now + x, ramp(f, 0.05, 0.3) * (Math.abs(x + 42 - 200) < 50 ? 0 : 1));
      [[62, 244, 0.72], [338, 244, 0.72], [128, 274, 0.8], [272, 274, 0.8], [-60, 250, 0.78], [470, 250, 0.78]].forEach(([x, y, z], n) => { const a = ramp(f, 0.1 + n * 0.1, 0.32 + n * 0.1); if (a > 0.01) fade(a, () => board(x, y, z)); for (let m = 0; m < 6; m++) { const b = ramp(f, 0.2 + n * 0.08 + m * 0.03, 0.42 + n * 0.08 + m * 0.03); egy(x + (m - 2.5) * 15, y - 32 * z - 8 - (m % 2) * 5, 3.4, b * (1 - 0.45 * l)); } });
      if (l > 0.005) for (const [e, x0] of [[-1, 134], [1, 266]]) { const x = lerp(x0, 200 + e * 86, l), y = lerp(252, 128, l); glow(x, y, 54, 0.6 * l, EGYPT); for (let n = 1; n < 9; n++) light(lerp(x0, x, n / 9), lerp(252, y, n / 9), 1.6, EGYPT, 0.3); e < 0 ? butler(x, y, now, 1.3, 1, 1, -1) : baker(x, y, now, 1.3, 1, 1); }
    },
    serve({ s, now }) {
      // 近看：酒政走到王座边，把满满的一杯递过去
      const k = ramp(s, 0.4, 3.6), h = ramp(s, 3, 5.6); g.save(); g.translate(200, 200); g.scale(1.3, 1.3); g.translate(-214, -186); hall(now, { lit: 1.3 }); throne(270, 206, 1.35); king(270, 158, 1.75); const x = lerp(90, 176, k); prints((t) => [lerp(60, x - 6, t), 222], 1, EGYPT, 1, 0.12); egy(x, 206, 6.6); const cx = lerp(x + 20, 240, h), cy = lerp(214, 182, h); glow(cx, cy - 12, 44, 0.6, GOLD); cup(cx, cy, 1.05, 1); g.restore();
    },
    birds({ s, now }) {
      // 天快黑了，三个空筐丢在地上，饼散落着；鸟一只只飞下来；空中只剩一个灭了的光圈
      const k = ramp(s, 0.2, 6); sky(1); K.dawn(0.5 * (1 - k * 0.7)); far(176, 0.8); earth(188, '#2a2433', SAND, 0.5); pylon(-70, 186, 0.6); palm(350, 194, 66, 0.7); tray(150, 246, 1.1, 0); at(250, 226, 2.7, () => tray(0, 0, 1, 0)); tray(300, 268, 1, 0); for (const [x, y] of [[196, 252], [216, 264], [108, 264], [246, 262], [88, 250]]) { ell(x, y, 8, 4.4); fill('#e8dcbc'); ink('255,252,238', 1, 1); }
      [[206, 246, -1], [126, 230, 1], [230, 258, 1], [292, 240, -1], [94, 262, 1], [336, 262, -1], [176, 268, 1]].forEach(([x, y, d], n) => { const t = ramp(s, 0.2 + n * 0.6, 2 + n * 0.6), X = lerp(x - d * 170, x, t), Y = lerp(-10 + n * 12, y, t); if (t < 0.98) at(X, Y - 10, 0, () => { g.scale(d, 1); bird(0, 0, 1.25, now * 9 + n); }); else pecker(X, Y, 1.05, d, now, n); }); for (let n = 0; n < 4; n++) at(90 + n * 70 + Math.sin(now * 0.5 + n) * 24, 66 + (n % 2) * 26, 0, () => { g.scale(n % 2 ? 1 : -1, 1); bird(0, 0, 1, now * 7 + n); }); gone(200, 142, 7, 0.9);
    },
    forgot({ s, now }) {
      // 夜里：王宫门口灯火通明，酒政又端着杯；他身边那一小点金火灭了。地底下的牢房里，约瑟的光还在等
      const k = ramp(s, 2, 5.6); sky(1); moon(214, 40, 0.8, 0); far(140, 0.6); earth(150, '#2a2536', SAND, 0.7); pylon(76, 152, 0.84); glow(76, 112, 110, 0.55, GOLD); box(56, 64, 40, 88, 'rgba(246,206,128,0.5)'); for (const x of [26, 126]) lamp(x, 136, 0.8, now, 1); villa(332, 152, 0.62, { lit: 0.12 }); palm(190, 152, 56, 0.7); cellar(272, 152, now, 0.42); king(76, 128, 1.05); for (const x of [100, 114, 54, 42]) egy(x, 144, 3.2); const x = lerp(172, 112, ramp(s, 0, 2)); butler(x, 178, now, 1.5, 1, 1, -1); const fx = x + 20, a = 1 - k; if (a > 0.02) { glow(fx, 174, 30, 0.8 * a, GOLD); tongue(fx, 184, 15 * a + 1, 7, now * 5, 1); } if (k > 0) for (let n = 0; n < 3; n++) { g.beginPath(); for (let q = 0; q < 26 * k; q += 3) g.lineTo(fx + n * 3 - 3 + Math.sin(q * 0.3 + now + n) * (1 + q * 0.12), 180 - q); ink(PALE, 0.55 * k, 1.1); } joseph(222, 230, now, 1.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
