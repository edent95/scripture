// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 17 章故事版的画面：上帝再说立约的事、改名亚伯拉罕、割礼作记号、撒莱改名撒拉、他笑了、以实玛利和以撒、就在那一天。
// 光的说法照前几章：上帝 = 没有轮廓的金光，不画样子；亚伯拉罕 金带光圈，撒拉 淡粉，夏甲与以实玛利 橙，罗得 青，以撒 蓝白带两道光圈，王 紫加一条窄额带，家里别的人 小的蓝白光。
// 约 = 一条从光里垂下来的光带；割礼只画一把火石刀（那时候用的）和光带经过，不画别的。
// 第 18–25 章共用的布景在 abraham(K)：长帐（黑山羊毛织的，低平长条）、幔利的橡树、帐里的灯、摇篮、光带、数日子的石子、火堆、各人的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { LEAF, WOODC } from '../genesis-kit.js';
import { CLAY, eden } from './genesis-2.js';

export const SARAH = '250,206,218', LOT = '112,214,214', HAGAR = '246,158,84', ISAAC = '176,206,255', KING = '190,158,246', FOLKC = '206,220,250';

// ── 共用的布景 ──
/** 橡树：树枝往两边平伸，树冠又宽又厚。高 1，画的时候再放大 */
const growOak = (seed) => {
  const q = seeded(seed), clumps = [], twigs = [];
  for (let n = 0; n < 600 && clumps.length < 24; n++) { const t = q() * TAU, r = Math.sqrt(q()), x = Math.cos(t) * r * 0.62, y = -0.72 + Math.sin(t) * r * 0.27 + Math.abs(x) * 0.2; if (clumps.some((c) => Math.hypot(c[0] - x, (c[1] - y) * 1.3) < 0.135)) continue; clumps.push([x, y, 0.115 + q() * 0.05, q() * 9]); }
  clumps.sort((a, b) => a[1] - b[1]);
  const limbs = [[-0.02, -0.3, -0.5, -0.56, 0.055, -0.1], [0.02, -0.32, 0.48, -0.55, 0.055, -0.1], [-0.01, -0.36, -0.24, -0.76, 0.048, -0.03], [0.01, -0.36, 0.22, -0.78, 0.048, -0.03], [0, -0.38, 0.01, -0.86, 0.045, 0]];
  for (const [x, y, r] of clumps) for (let n = 0; n < 9; n++) { const t = q() * TAU, s = Math.sqrt(q()) * r * 0.95; twigs.push([x + Math.cos(t) * s, y + Math.sin(t) * s * 0.8, q() * TAU, q()]); }
  return { clumps, limbs, twigs };
};
const OAKS = [growOak(181), growOak(1818), growOak(33)];
const WEAVE = (() => { const q = seeded(171), out = []; for (let n = 0; n < 90; n++) out.push([-96 + q() * 188, q(), 3 + q() * 7]); return out; })();

export function abraham(K) {
  const E = eden(K), { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, { air, garden, glory, ground, haze, plant, see, shape, sheep } = E;
  /** 一个人的光：c 颜色，r 大小，rings 几道光圈 */
  const who = (c, x, y, now, a = 1, r = 6, rings = 1) => { if (a <= 0.01 || r <= 0.05) return; haze(x, y, r * 6, r * 5, 0.75 * a, c); light(x, y, r * (1 + 0.05 * Math.sin(now * 2.1 + x)), c, a); for (let n = 0; n < rings; n++) ring(x, y, r * (1.95 + n * 0.75), c, (0.8 - n * 0.2) * a, 1.2); };
  const abe = (x, y, now, a = 1, r = 7) => who(GOLD, x, y, now, a, r, 2);
  const sarah = (x, y, now, a = 1, r = 6.4) => who(SARAH, x, y, now, a, r, 1);
  const lot = (x, y, now, a = 1, r = 6.4) => who(LOT, x, y, now, a, r, 1);
  const ishmael = (x, y, now, a = 1, r = 5) => who(HAGAR, x, y, now, a, r, 1);
  const isaac = (x, y, now, a = 1, r = 4.4) => who(ISAAC, x, y, now, a, r, 2);
  const folk = (x, y, now, a = 1, r = 3.4, c = FOLKC) => light(x, y, r * (1 + 0.05 * Math.sin(now * 2 + x)), c, a);
  /** 俯伏：光贴着地，下面一片压扁的光圈 */
  const bowed = (x, y, now, k, c = GOLD, r = 7) => { haze(x, y, r * 7, r * 4, 0.8, c); for (let n = 0; n < 2; n++) { ell(x, y + 5 * k, r * (1.95 + n * 0.8) * (1 + 0.5 * k), r * (1.95 + n * 0.8) * (1 - 0.68 * k)); ink(c, 0.8 - n * 0.25, 1.2); } light(x, y + 3 * k, r * (1 - 0.12 * k), c, 1); };
  /** 王：紫光，上面一道窄窄的金额带（不是后代那种尖角的王冠） */
  const king = (x, y, now, a = 1, r = 6) => { if (a <= 0.01) return; who(KING, x, y, now, a, r, 0); see(a, () => { for (const [w, c] of [[0.3, '132,88,38'], [0.2, '255,214,128']]) { g.beginPath(); g.arc(x, y, r * 1.5, -2.62, -0.52); ink(c, 1, r * w); } }); };

  /**
   * 长帐：黑山羊毛织的，低平长条，两头斜到地边，前面敞着一段。x、y 是正中的地面，w 有多长（高约是长的五分之一）。
   * door 敞口在哪（-1 到 1），lit 里面的灯，shut 门帘放下几成。返回敞口的中心 [x, y]
   */
  const longTent = (x, y, w, { door = 0.1, lit = 1, shut = 0, k = 1 } = {}) => {
    const s = w / 200, dx = door * 62; if (k <= 0.02) return [x + dx * s, y - 14 * s];
    at(x, y, 0, () => {
      g.scale(s, s * k);
      // 拉绳：从帐边斜着拉到地上的木桩
      for (const [px, py, e] of [[-92, -8, -1], [92, -8, 1]]) { seg(px, py, px + e * 26, 5, CLAY, 0.75, 1); seg(px + e * 25, 0, px + e * 28, 8, WOODC, 1, 2.4); } for (const px of [-66, -34, 34, 66]) { const e = Math.sign(px); seg(px, -21, px + e * 10, 11, CLAY, 0.6, 0.9); seg(px + e * 9.4, 6, px + e * 11.4, 13, WOODC, 1, 2); }
      // 前面敞着，里面看得见织毯和灯；两边挂着粗毛帘
      path([[-96, 0], [-78, -20], [78, -20], [96, 0]]); g.closePath(); fill('#30262c'); for (let q = -90; q <= 90; q += 5) { const h = Math.min(19, (96 - Math.abs(q)) * 1.05); shape([[q, -h], [q + Math.sin(q) * 1.4, -h * 0.5, q + Math.sin(q * 2) * 1.2, 0]]); ink(CLAY, 0.24, 0.7); } seg(-96, 0, 96, 0, CLAY, 0.8, 1.1);
      path([[dx - 27, 0], [dx - 25, -22], [dx + 25, -22], [dx + 27, 0]]); g.closePath(); fill(lit > 0.5 ? '#8a5c30' : '#1c141c'); if (lit > 0.01) haze(dx, -10, 32, 18, 1.3 * lit, '255,206,132'); path([[dx - 27, 0], [dx - 25, -4.6], [dx + 25, -4.6], [dx + 27, 0]]); g.closePath(); fill('#6a3630'); for (let q = -22; q <= 22; q += 8) seg(dx + q, -0.5, dx + q * 0.94, -4.2, GOLD, 0.7, 0.9);
      for (const e of [-1, 1]) { const m = lerp(6, 26, shut); path([[dx + e * 27, 0], [dx + e * 25, -22], [dx + e * (25 - m), -22], [dx + e * lerp(23, 1, shut), 0]]); g.closePath(); fill('#43343a'); ink(CLAY, 0.9, 1); if (shut > 0.3) for (let q = 1; q < 4; q++) seg(dx + e * (25 - m * q * 0.25), -21, dx + e * (26 - m * q * 0.25), -1, CLAY, 0.4, 0.7); seg(dx + e * 27, -25, dx + e * 27, 0, WOODC, 1, 2.2); }
      // 帐顶：一整幅黑毛布，被几根柱子顶起，中间垂下去，两头一直斜到地边
      const crest = () => { g.beginPath(); g.moveTo(-100, 0); g.quadraticCurveTo(-82, -17, -60, -38); g.quadraticCurveTo(-30, -35, 0, -43); g.quadraticCurveTo(30, -35, 60, -38); g.quadraticCurveTo(82, -17, 100, 0); }, roof = () => { crest(); g.lineTo(84, 0); g.quadraticCurveTo(80, -14, 70, -18); g.lineTo(dx + 27, -21); g.lineTo(dx - 27, -21); g.lineTo(-70, -18); g.quadraticCurveTo(-80, -14, -84, 0); g.closePath(); };
      roof(); fill('#1c161f'); ink(CLAY, 0.45, 0.8); crest(); ink(CLAY, 1, 1.6); g.save(); roof(); g.clip(); for (let n = 1; n < 4; n++) { shape([[-104, -3], [-82, -17 - n * 1.4, -62, -21 - n * 4.4], [-30, -19 - n * 3.6, 0, -23 - n * 5.2], [30, -19 - n * 3.6, 62, -21 - n * 4.4], [82, -17 - n * 1.4, 104, -3]]); ink(CLAY, 0.42, 0.8); } for (const [q, u, len] of WEAVE) { const v = -18 - u * 24; seg(q, v, q + len, v - 0.3, CLAY, 0.24, 0.6); } g.restore();
    });
    return [x + dx * s, y - 11 * s * k];
  };
  /** 小帐，远处的：一幅黑山羊毛布搭在几根柱子上，顶是平的、柱间往下垂，四边是直的帐壁，两头用绳子拉在地上。占地 80 宽、16 高 */
  const tent = (x, y, z, a = 1, lit = 1) => see(a, () => at(x, y, 0, () => { g.scale(z, z); for (const e of [-1, 1]) { seg(e * 29, -12.4, e * 40, 1, CLAY, 0.85, 0.8); seg(e * 39, -1.4, e * 41, 2, WOODC, 1, 1.5); }
    const B = () => { path([[-31, 1], [-30, -12]]); for (const [a0, b0, a1, b1] of [[-20, -10.6, -11, -15], [0, -12, 11, -15.4], [20, -10.8, 30, -12]]) g.quadraticCurveTo(a0, b0, a1, b1); g.lineTo(31, 1); g.closePath(); }; B(); fill('#231b24'); g.save(); B(); g.clip(); g.fillStyle = 'rgba(206,168,124,0.13)'; g.fillRect(-34, -17, 68, 8.4); for (const v of [-7.4, -5.6]) seg(-32, v, 32, v, CLAY, 0.45, 0.7); for (let q = -27; q <= 27; q += 4.5) if (Math.abs(q) > 8) seg(q, -8.6, q * 1.02, 1, CLAY, 0.3, 0.6); g.restore();
    path([[-7, 1], [-7, -8.6], [7, -8.6], [7, 1]]); g.closePath(); fill(lit ? '#d89a52' : '#120d14'); if (lit) haze(0, -4, 14, 8, 0.8, '255,206,132'); for (const e of [-1, 1]) seg(e * 7, -8.6, e * 7, 1, WOODC, 0.9, 1); B(); ink(CLAY, 1, 1.2); for (const [u, v] of [[-30, -12], [-11, -15], [11, -15.4], [30, -12]]) seg(u, v + 1, u, v - 2.4, WOODC, 1, 1.3); }));
  /** 幔利的橡树。x、y 树脚，h 高；v 用哪一棵 */
  const oak = (x, y, h, now, v = 0) => { const T = OAKS[v % 3]; at(x, y, 0, () => {
    g.scale(h, h); const sway = (ty) => Math.sin(now * 0.6 + ty * 5 + v) * 0.005 * -ty;
    shape([[-0.17, 0.015], [-0.085, -0.01, -0.07, -0.13], [-0.06, -0.27, -0.09, -0.4], [0.09, -0.4], [0.06, -0.26, 0.075, -0.13], [0.09, -0.01, 0.18, 0.015], [0.09, 0.03, 0.03, 0.012], [-0.05, 0.035, -0.17, 0.015]]); g.closePath(); fill('#3d2c26'); ink(WOODC, 1, 0.013); for (let n = 0; n < 7; n++) { const q = -0.05 + n * 0.0165; shape([[q * 1.3, -0.01 - (n % 3) * 0.02], [q * 0.8, -0.18, q * 1.15, -0.33 + (n % 2) * 0.05]]); ink(WOODC, 0.42, 0.006); } g.beginPath(); g.ellipse(0.018, -0.2, 0.018, 0.028, 0, 0, TAU); ink(WOODC, 0.7, 0.007);
    for (const [x0, y0, x1, y1, w, b] of T.limbs) for (const [c, ww] of [[WOODC, w], ['61,44,38', w * 0.68]]) { shape([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + b * 0.5 + 0.06, x1, y1]]); ink(c, 1, ww); }
    for (const [cx, cy, r, t] of T.clumps) { const X = cx + sway(cy); g.beginPath(); for (let n = 0; n < 9; n++) { const a0 = (n / 9) * TAU + t, a1 = ((n + 1) / 9) * TAU + t, am = (a0 + a1) / 2; if (!n) g.moveTo(X + Math.cos(a0) * r, cy + Math.sin(a0) * r * 0.78); g.quadraticCurveTo(X + Math.cos(am) * r * 1.32, cy + Math.sin(am) * r * 1.03, X + Math.cos(a1) * r, cy + Math.sin(a1) * r * 0.78); } g.closePath(); fill('#1c3f42'); ink(LEAF, 0.72, 0.009); }
    for (const [tx, ty, a, q] of T.twigs) { ell(tx + sway(ty), ty, 0.017, 0.0068, a); fill(`rgba(${LEAF},${0.25 + 0.5 * q})`); }
  }); };
  /** 编的摇篮；lit 里面有没有光 */
  const cradle = (x, y, k, lit = 0) => at(x, y, 0, () => { g.scale(k, k); if (lit > 0) haze(0, -14, 44, 34, 1.1 * lit, ISAAC); ell(0, -13, 27, 6.4); fill('#4a3524'); ink(WOODC, 1, 1.6); for (let n = -4; n <= 4; n++) { shape([[n * 4.6, -14], [n * 5 + 1, -18 - (n % 2), n * 5.6 + 2, -20 + Math.abs(n)]]); ink('230,206,150', 0.9, 1.1); } shape([[-27, -13], [-25, 3, -12, 4], [0, 6, 12, 4], [25, 3, 27, -13], [0, -1, -27, -13]]); g.closePath(); fill('#6a4c30'); ink(WOODC, 1, 1.6); for (let r = 0; r < 4; r++) for (let n = -5; n <= 5; n++) { const w = 1 - r * 0.09; seg((n * 4.6 - 1.9) * w, -5 + r * 2.7 - Math.abs(n) * 0.75 + (n & 1), (n * 4.6 + 1.9) * w, -5 + r * 2.7 - Math.abs(n) * 0.75 - (n & 1), GOLD, 0.7, 0.9); } seg(-20, 6, 20, 6, WOODC, 1, 2.6); });
  /** 光带：约。沿 pts（折点）平顺地走，画到 k；w 宽 */
  const ribbon = (pts, k, w, now, a = 1, c = GOLD) => {
    if (k <= 0.01 || a <= 0.01) return; const N = 40, P = []; for (let n = 0; n <= N; n++) { const u = (n / N) * Math.min(1, k) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(u)), f = u - i, A = pts[Math.max(0, i - 1)], B = pts[i], C = pts[i + 1], D = pts[Math.min(pts.length - 1, i + 2)]; P.push([0, 1].map((e) => 0.5 * (2 * B[e] + (C[e] - A[e]) * f + (2 * A[e] - 5 * B[e] + 4 * C[e] - D[e]) * f * f + (3 * B[e] - A[e] - 3 * C[e] + D[e]) * f ** 3))); }
    const side = (e) => P.map(([x, y], n) => { const p = P[Math.max(0, n - 1)], q = P[Math.min(N, n + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, b = w * e * (1 + 0.14 * Math.sin(n * 0.5 - now * 1.6)); return [x - ((q[1] - p[1]) / d) * b, y + ((q[0] - p[0]) / d) * b]; });
    path([...side(-0.5), ...side(0.5).reverse()]); g.closePath(); fill(`rgba(${c},${0.3 * a})`); for (const [e, al, ww] of [[-0.5, 0.95, 1.5], [0.5, 0.95, 1.5], [-0.17, 0.5, 0.8], [0.17, 0.5, 0.8]]) { path(side(e)); ink('255,226,158', al * a, ww); }
    for (let n = 0; n < 5; n++) { const [x, y] = P[Math.floor(((now * 0.14 + n / 5) % 1) * N)]; ell(x, y, 1.7, 1.7); fill(`rgba(255,248,224,${0.9 * a})`); }
  };
  /** 火石刀：打出一片片棱面的石刃，绑在木柄上。刀尖朝右 */
  const flint = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); const B = [[2, -9], [22, -17, 46, -11], [62, -7, 72, 1], [58, 9, 40, 11], [18, 13, 2, 9]]; shape(B); g.closePath(); fill('#5c6684'); ink('232,240,255', 1, 1.5); path([[4, 0], [18, -3], [34, 1], [50, -2], [70, 1]]); ink('232,240,255', 0.8, 1); for (const [a, b, c, d] of [[12, -13, 18, -3], [25, -14.5, 34, 1], [38, -13, 34, 1], [50, -10, 50, -2], [12, 10.5, 18, -3], [27, 11, 34, 1], [44, 10, 50, -2], [57, 6, 50, -2]]) seg(a, b, c, d, '232,240,255', 0.6, 0.9); g.beginPath(); g.roundRect(-44, -6, 50, 12, 5); fill('#5a3f28'); ink(WOODC, 1, 1.5); for (let q = -38; q < -12; q += 7) seg(q, -2, q + 5, -1, WOODC, 0.6, 0.8); for (let q = -8; q <= 4; q += 3) seg(q, -7.5, q + 1.6, 7.5, '226,204,160', 1, 1.7); });
  /** 平石头 */
  const slab = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-60, 4], [-66, -8, -52, -14], [-10, -20, 40, -16], [64, -14, 62, 0], [58, 10, 0, 11], [-52, 12, -60, 4]]); g.closePath(); fill('#4a3d38'); ink(CLAY, 0.8, 1.3); shape([[-52, -13], [-4, -7, 60, -9]]); ink(CLAY, 0.5, 0.9); for (const [a, b] of [[-40, 0], [-14, 3], [16, 0], [38, 3]]) seg(a, b, a + 10, b + 3, CLAY, 0.4, 0.8); });
  /** 数岁数的小石子：n 颗，二十颗一行；k 摆到几成 */
  const tally = (x, y, n, k, c, z = 1) => { for (let m = 0; m < Math.round(n * cl(k)); m++) { const cx = x + ((m % 20) - 9.5) * 6.4 * z + Math.sin(m * 7.3) * 1.1, cy = y + Math.floor(m / 20) * 8.4 * z + Math.cos(m * 5.1) * 1.3; ell(cx, cy, 2.5 * z, 1.9 * z, m); fill(`rgba(${c},0.92)`); } };
  /** 火堆 */
  const fire = (x, y, k, now) => { haze(x, y - 8 * k, 64 * k, 48 * k, 1.2, '255,170,90'); for (const [dx, h, c] of [[-6, 17, '240,120,60'], [6, 19, '240,120,60'], [0, 27, '255,176,80'], [0, 15, '255,232,160']]) { const w = Math.sin(now * 6 + dx * 2 + h) * 2.4, hh = h * (0.88 + 0.12 * Math.sin(now * 8 + h)); shape([[x + (dx - 6) * k, y], [x + (dx - 7) * k, y - hh * 0.5 * k, x + (dx + w) * k, y - hh * k], [x + (dx + 7) * k, y - hh * 0.5 * k, x + (dx + 6) * k, y]]); g.closePath(); fill(`rgba(${c},0.95)`); } for (const r of [-0.25, 0.25]) at(x, y + 1, r, () => { g.beginPath(); g.roundRect(-15 * k, -2.4 * k, 30 * k, 4.8 * k, 2); fill('#4a3524'); ink(WOODC, 1, 0.9); }); };
  /** 笑：光两边几道短弧，一颤一颤 */
  const chuckle = (x, y, now, a, c) => { if (a <= 0.01) return; const j = Math.abs(Math.sin(now * 7)); for (const e of [0, 1]) for (let n = 0; n < 3; n++) { const m = e ? Math.PI + 0.3 : -0.3; g.beginPath(); g.arc(x, y, 17 + n * 6.5 + j * 3, m - 0.42 + n * 0.05, m + 0.42 - n * 0.05); ink(c, a * (0.95 - n * 0.25), 2.1); } };
  /** 营地的底子：天、远山、草地，两边远处有小帐（宽屏也看得到）。night 夜里有星 */
  const camp = (now, { day = 0.35, y = 168, soil = '#2f3338', far = 1, skip, bright = 0.55, night = 0 } = {}) => { if (night) sky(1); else air(day, y + 40); hills(y, L, R, 0.9); ground(y, soil); garden(y, 292 - y, 1, now, skip ?? ((x, u) => u > 0.12 && x > -10 && x < 410), bright); if (far) for (const [tx, ty, z] of [[-70, 206, 1.25], [-190, 190, 1], [-300, 212, 1.3], [470, 204, 1.25], [590, 190, 1], [720, 214, 1.35]]) tent(tx, ty, z); };
  return { ...E, abe, bowed, camp, chuckle, cradle, fire, flint, folk, isaac, ishmael, king, longTent, lot, oak, ribbon, sarah, slab, tally, tent, who };
}

export const BEATS = [
  { at: '九十九岁的时候', set: 'appear', dur: 6.5, p: { on: 1 } },
  { at: '在我面前行走', set: 'appear', dur: 7, p: { on: 1, walk: 1 } },
  { at: '脸伏在地上。', set: 'appear', dur: 6, p: { on: 1, walk: 1, bow: 1, zoom: 1.75, zx: 286, zy: 212 } },
  { at: '我这一方', set: 'name', dur: 6.5, p: { down: 1 } },
  { at: '不再叫亚伯兰', set: 'name', dur: 7, p: { down: 1, many: 1 } },
  { at: '使你成为好些国，君王', set: 'nations', dur: 7.5, p: { on: 1 } },
  { at: '世世代代的后代立', set: 'ages', dur: 7.5, p: { on: 1 } },
  { at: '整个迦南地', set: 'canaan', dur: 8, p: { on: 1 } },
  { at: '你这一方', set: 'yours', dur: 7, p: { on: 1 } },
  { at: '立约的记号', set: 'sign', dur: 7, p: { on: 1 } },
  { at: '生下来第八天', set: 'eight', dur: 7.5, p: { on: 1 } },
  { at: '家里生的，和用银子', set: 'alike', dur: 7.5, p: { on: 1 } },
  { at: '从他的族人中剪除', set: 'cut', dur: 7, p: { on: 1 } },
  { at: '不要再叫她撒莱', set: 'sarai', dur: 6.5, p: { on: 1 } },
  { at: '各族的君王要从她出来', set: 'queens', dur: 7.5, p: { on: 1 } },
  { at: '脸伏在地上，笑了起来', set: 'laugh', dur: 6.5, p: { on: 1 } },
  { at: '一百岁的人', set: 'old', dur: 7.5, p: { on: 1 } },
  { at: '活在你面前', set: 'plea', dur: 6.5, p: { on: 1 } },
  { at: '起名叫以撒', set: 'isaac', dur: 7, p: { on: 1 } },
  { at: '十二个首领', set: 'twelve', dur: 7.5, p: { on: 1 } },
  { at: '明年这个时候', set: 'year', dur: 8, p: { on: 1 } },
  { at: '离开亚伯拉罕上去了', set: 'leave', dur: 7, p: { on: 1 } },
  { at: '家里所有的男子都带来', set: 'gather', dur: 7, p: { on: 1 } },
  { at: '就在那一天，照上帝', set: 'that', dur: 7.5, p: { on: 1 } },
  { at: '以实玛利十三岁', set: 'end', dur: 7, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.appear = { on: 0, walk: 0, bow: 0, ...FULL }; START.name = { down: 0, many: 0 };

const RND = (() => { const q = seeded(1717); return Array.from({ length: 400 }, q); })();
/** 从亚伯拉罕出去的许多点光：[角度, 远近, 大小] */
const MANY = Array.from({ length: 64 }, (_, n) => [n * 2.39996, 0.32 + 0.68 * Math.sqrt((n + 1) / 64), 2 + RND[n] * 1.4]);
const HOMES = [[58, 190], [122, 208], [92, 236], [306, 192], [350, 222], [288, 246], [26, 256], [380, 256], [-60, 222], [-150, 246], [470, 228], [560, 250]];

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky, voice } = K;
  const A = abraham(K), { abe, air, bowed, camp, chuckle, cradle, fire, flint, folk, garden, glory, ground, haze, isaac, ishmael, king, longTent, oak, ribbon, river, sarah, see, shape, sheep, slab, steps, sun, tally, tent, veil, who } = A;
  const beam = (x, y, w, a) => { if (a > 0.01) for (let n = 0; n < 9; n++) seg(x - w * 0.42 + (n * w * 0.84) / 8, 70 + ((n * 7) % 5) * 5, x - w / 2 + (n * w) / 8, y, '255,240,204', 0.36 * a, 1.2); };

  return {
    appear({ now, p }) {
      // 傍晚，长帐前面一点金光；上面亮起来；他在光底下往前走，留下脚印；然后伏到地上
      zoomIn(p);
      const k = ease(p.on), w = ease(p.walk), b = ease(p.bow), gx = lerp(214, 262, w); camp(now, { day: 0.3 }); longTent(92, 218, 176, { door: 0.35 }); glory(gx, 14, k, now, 82); haze(gx, 214, 130 * k, 40 * k, 0.8 * k);
      const X = lerp(186, 312, w), st = []; for (let x = 186; x < 306; x += 11) st.push([x, 250 + Math.sin(x * 0.05) * 2]); if (w > 0) steps(st, (X - 186) / 126, GOLD, 0.85); if (b > 0.01) bowed(X, lerp(238, 252, b), now, b); else abe(X, 238, now, 1); sheep(-60, 266, 0.9, 0, 1); sheep(420, 240, 0.8, 0, 1);
      g.restore();
    },
    name({ now, p }) {
      // 光带从上面垂到他身上；然后原来那一道光圈散了，许多小光从他四周亮出来，越来越多
      const d = p.down, m = p.many, x = 200, y = 214; camp(now, { day: 0.2, far: 0, soil: '#26303a' }); glory(x, 4, 1, now, 78); ribbon([[200, 40], [184, 96], [214, 156], [200, 204]], ease(d), 17, now, 1 - 0.5 * m); voice(200, 176, m);
      MANY.forEach(([t, q, r], n) => { const a = ease(cl(m * 3 - 0.3 - q * 1.6)); if (a > 0.01) folk(x + Math.cos(t) * q * 172 * lerp(0.3, 1, a), y + 10 + Math.sin(t) * q * 62 * lerp(0.3, 1, a), now, a, r, n % 3 ? '255,226,158' : FOLKC); });
      abe(x, y, now, 1, 7 + 1.6 * m); if (m > 0.02) for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + 0.2; g.beginPath(); g.arc(x, y, lerp(14, 40, ease(m)), t, t + 0.24); ink(PALE, (1 - m) * 1.2, 1.6); }
    },
    nations({ now, p }) {
      // 从他脚下分出几条路，每条路头上住下一群人，每一群里有一点带额带的紫光
      const k = p.on; camp(now, { day: 0.36, y: 146, far: 0, skip: (x, u) => (u > 0.1 && x > -10 && x < 410) || (u > 0.5), soil: '#2c343a' });
      [[44, 176, 1], [118, 164, 0.9], [200, 172, 1], [286, 162, 0.9], [360, 178, 1], [38, 236, 1.15], [364, 238, 1.15], [-90, 200, 1.1], [500, 204, 1.1]].forEach(([x, y, z], n) => { const a = ease(cl(k * 2 - (n % 5) * 0.16)); for (let q = 0.06; q < a; q += 0.05) { const t = q * 0.94; ell(lerp(200, x, t), lerp(266, y + 10, t), 1.6, 1.1); fill(`rgba(${GOLD},0.75)`); } const m = ease(cl(a * 3 - 2)); if (m <= 0.01) return; tent(x - 24 * z, y, 0.7 * z, m); tent(x + 26 * z, y - 2, 0.6 * z, m); for (let q = 0; q < 8; q++) folk(x + (q - 3.5) * 8.4 * z + RND[n * 9 + q] * 4, y + 9 + Math.cos((q - 3.5) * 0.45) * 7 * z + RND[n * 9 + q + 90] * 3, now, m, 2.1); king(x, y + 2, now, m, 6 * z); });
      abe(200, 262, now, 1, 7.6);
    },
    ages({ now, p }) {
      // 一代接一代：从他起，一点点光排到天边，同一条光带从他们中间穿过去
      const k = p.on, P = [[52, 250], [116, 240], [172, 250], [226, 232], [270, 216], [304, 200], [330, 187], [350, 177], [366, 170]]; camp(now, { day: 0.16, y: 162, far: 0, soil: '#262c36', skip: (x, u) => u > 0.08 && x > -10 && x < 410 }); glory(66, 24, 1, now, 74);
      ribbon([[62, 62], [40, 120], [70, 184], ...P.map(([x, y]) => [x, y])], ease(k), 11, now, 1); P.forEach(([x, y], n) => { const m = ease(cl(k * 2.6 - 0.35 - n * 0.2)), z = lerp(1, 0.28, n / 8); if (m <= 0.01) return; if (!n) abe(x, y, now, 1, 7.4); else { tent(x + 4 * z, y - 16 * z, 0.72 * z, m); who('255,232,176', x, y, now, m, 6 * z, 1); } });
    },
    canaan({ now, p }) {
      // 高处往下看：左边是大海，中间一道道山地，右边一条河流进盐海。光从近处一直铺到天边
      const k = p.on, G = '#33433f'; air(0.42, 130); g.fillStyle = G; g.fillRect(L - 300, 104, R - L + 600, 700); hills(105, L, R, 0.9); shape([[214, 105], [250, 90, 272, 91], [292, 84, 312, 88], [336, 92, 356, 105]]); g.closePath(); fill('#26365c'); ink(LAMP, 0.9, 1.2); for (const [x, y] of [[272, 92], [286, 89], [300, 88], [314, 90]]) seg(x, y, x + 7, y + 2.4, '223,231,251', 0.95, 2);
      const coast = [[128, 104], [112, 126], [120, 146], [92, 168], [86, 196], [52, 226], [34, 262], [-6, 310]]; path([[L - 300, 104], ...coast, [L - 300, 320]]); g.closePath(); fill('#24508c'); path(coast); ink('255,232,176', 0.95, 1.6); for (let n = 0; n < 16; n++) { const y = 110 + n * 11, i = coast.findIndex((c) => c[1] > y) - 1, [ax, ay] = coast[Math.max(0, i)], [bx, by] = coast[Math.max(0, i) + 1], e = lerp(ax, bx, (y - ay) / (by - ay)) - 6; for (let x = e; x > L; x -= 74) { const w = 26 + ((n * 13) % 22), o = Math.sin(now * 0.7 + n + x) * 3; seg(x - w + o, y, x + o - ((n * 17) % 14), y, LAMP, 0.4, 0.8); } }
      const mt = (x, y, w, h) => { shape([[x - w, y], [x - w * 0.4, y - h * 1.5, x, y - h], [x + w * 0.5, y - h * 0.9, x + w, y]]); g.closePath(); fill('#46524a'); ink(LEAF, 0.7, 1.1); for (let n = -1; n < 3; n++) seg(x + n * w * 0.22, y - h * 0.55, x + n * w * 0.22 + 5, y - 2, LEAF, 0.35, 0.7); }; [[176, 126, 22, 9], [214, 138, 26, 11], [164, 156, 28, 12], [212, 170, 30, 13], [150, 188, 32, 14], [206, 204, 36, 16], [138, 224, 38, 16], [372, 134, 30, 11], [394, 162, 34, 14], [424, 200, 44, 18], [520, 150, 50, 18], [600, 196, 60, 22], [700, 160, 56, 20], [540, 244, 60, 22], [690, 254, 66, 24]].forEach((m) => mt(...m));
      river([[292, 106], [286, 118], [294, 132], [284, 146], [296, 162], [288, 178], [298, 192]], 2.6, 5, 1, now); ell(287, 122, 9, 6); fill('#2f5f9e'); ink(LAMP, 1, 1.2); shape([[290, 192], [276, 204, 282, 224], [276, 244, 296, 256], [318, 246, 316, 222], [322, 200, 306, 192], [298, 188, 290, 192]]); g.closePath(); fill('#2f5f9e'); ink(LAMP, 1, 1.3); for (let n = 0; n < 5; n++) seg(288 + (n % 2) * 4, 204 + n * 10, 306 - (n % 3) * 3, 204 + n * 10, LAMP, 0.5, 0.8);
      for (const [x, y, s] of [[190, 150, 0.4], [236, 158, 0.4], [130, 172, 0.45], [246, 190, 0.5], [174, 214, 0.55], [110, 206, 0.5], [350, 176, 0.45], [370, 226, 0.6], [252, 228, 0.6], [470, 236, 0.7]]) oak(x, y, 34 * s + 8, now, Math.round(x)); // 从近到远亮起来
      const f = ease(k), edge = lerp(250, 60, f), q = g.createLinearGradient(0, edge - 40, 0, edge + 20); q.addColorStop(0, `rgba(6,10,24,${0.74 * (1 - f)})`); q.addColorStop(1, 'rgba(6,10,24,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, 1300); haze(200, edge, 420, 40, 1.3 * Math.sin(Math.PI * f), '255,232,176'); tent(174, 268, 1.05); abe(222, 260, now, 1, 7.2);
    },
    yours({ now, p }) {
      // 左边一条光带已经垂下来；地上后代的光一缕缕汇到他这里，合成另一条从右边升回去，两条接成一圈
      const k = p.on; camp(now, { day: 0.18, far: 0, soil: '#26303a' }); glory(200, 4, 1, now, 78); ribbon([[160, 26], [92, 74], [84, 160], [130, 224], [192, 238]], 1, 13, now, 0.9); const up = ease(cl(k * 1.8 - 0.8));
      const F = [[1, 158, 252], [2, 242, 252], [3, 120, 244], [4, 280, 244], [5, 84, 256], [6, 318, 256], [7, 44, 246], [8, 358, 246], [9, -30, 250], [10, 430, 250], [11, -100, 244], [12, 500, 244]]; for (const [n, x, y] of F) { const a = ease(cl(k * 2.6 - n * 0.08)); if (a > 0.01) { shape([[x, y], [lerp(x, 206, a * 0.5), y + 16 * a, lerp(x, 206, a), lerp(y, 236, a)]]); ink('255,196,120', 0.75 * a, 1.5); } folk(x, y, now, 1, 4.4 - (n > 4 ? 0.8 : 0), '255,232,176'); }
      ribbon([[208, 238], [270, 224], [316, 160], [308, 74], [240, 26]], up, 13, now, 1, '255,196,120'); abe(200, 236, now, 1, 7.6);
    },
    sign({ now, p }) {
      // 平石头上一把火石刀，光带从上面下来，落到石头上，顺着石头边铺开
      const k = p.on; sky(0.8); veil('5,8,19', 0.15); hills(196, L, R, 0.7); ground(196, '#25262f'); slab(200, 246, 2.35); haze(206, 218, 150, 60, 0.6 + 0.6 * k); const a = ease(cl(k * 1.7)); ribbon([[52, 262], [140, 270], [262, 268], [352, 256]], ease(cl(k * 2.2 - 1.2)), 13, now, 1); flint(178, 224, 1.35, -0.05); ribbon([[200, 20], [216, 70], [186, 122], [200, 172]], a, 17, now, 1); glory(200, -30, 0.8, now, 66);
    },
    eight({ now, p }) {
      // 帐前一只编的摇篮，里面一点刚生下来的小光；天上太阳一个接一个过去，到第八个最亮
      const k = p.on; camp(now, { day: 0.4, soil: '#31343a' }); for (let n = 0; n < 8; n++) { const m = ease(cl(k * 2.7 - n * 0.24)), x = 38 + n * 46.3, y = 98 - 44 * Math.sin((n + 0.5) / 8 * Math.PI); if (m <= 0.01) { ring(x, y, 9, PALE, 0.35, 0.9); continue; } if (n === 7) sun(x, y, 13 * m, now, 1); else { haze(x, y, 26, 26, 0.5 * m); ell(x, y, 9.5 * m, 9.5 * m); fill('rgba(214,170,96,0.75)'); ring(x, y, 9.5 * m, '255,226,158', 0.9, 1.2); } }
      longTent(200, 226, 250, { door: 0 }); cradle(200, 268, 1.25, 0.8); light(200, 238, 5, FOLKC, 1); const m = ease(cl(k * 3 - 2.1)); ring(200, 238, 10, GOLD, m, 2.2); haze(200, 238, 60 * m, 40 * m, m); sarah(132, 254, now, 1, 5.6);
    },
    alike({ now, p }) {
      // 左边帐里出来的光，右边从远处来的、颜色不同的光，中间石头上一堆银块；一条光带把两边一起围住
      const k = p.on; camp(now, { day: 0.34, y: 160, soil: '#2f3338' }); longTent(76, 196, 128, { door: 0.3 }); glory(200, -4, 0.85, now, 66); const e = ease(cl(k * 1.6)); for (let n = 0; n < 9; n++) folk(84 + (n * 0.618 % 1) * 84, 212 + n * 5 + RND[n + 9] * 5, now, 1, 4, '255,232,176');
      const C = ['150,214,190', '222,178,236', '236,150,120']; for (let n = 0; n < 9; n++) folk(lerp(430, 242, e) + ((n * 0.618 + 0.3) % 1) * 84, 212 + n * 5 + RND[n + 29] * 5, now, 1, 4, C[n % 3]); for (let n = 0; n < 14; n++) at(204 + (RND[n + 50] - 0.5) * 34, 226 + (RND[n + 70] - 0.5) * 15, RND[n] * 3, () => { g.beginPath(); g.rect(-3.6, -2, 7.2, 4); fill('#c2ccdf'); ink('240,245,255', 1, 0.8); });
      const o = ease(cl(k * 2 - 1)); ribbon([[200, 40], [186, 84], [212, 134], [200, 182]], ease(cl(k * 2.2)), 13, now, 1); if (o > 0.01) for (const [d, a, w] of [[0, 0.95, 1.8], [4, 0.5, 1], [8, 0.95, 1.8]]) { ell(204, 230, 158 + d, 46 + d * 0.8, 0, -Math.PI / 2 - Math.PI * o, -Math.PI / 2 + Math.PI * o); ink('255,226,158', a, w); }
    },
    cut({ now, p }) {
      // 火堆旁一圈人，光带把他们连着；有一处断了，那一点光独自走进暗处
      const k = p.on; camp(now, { night: 1, y: 170, far: 0, soil: '#272832', bright: 0.35 }); fire(150, 232, 1.05, now); const cx = 150, cy = 226, rx = 104, ry = 38, gap = 0.36 * ease(cl(k * 2)); for (const d of [-4, 0, 4]) { ell(cx, cy, rx + d, ry + d * 0.7, 0, gap, TAU - gap); ink('255,226,158', d ? 0.9 : 0.4, d ? 1.6 : 0.8); }
      for (let n = 1; n < 12; n++) { const t = (n / 12) * TAU; folk(cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, now, 1, 4.8, '255,232,176'); } for (const e of [-1, 1]) for (let q = 0; q < 3; q++) { const x = cx + Math.cos(gap) * rx, y = cy + e * Math.sin(gap) * ry; seg(x, y, x + 9 * gap * 3, y + e * (q - 1) * 5 * gap * 3, '255,226,158', 0.8 * cl(k * 2), 1.1); }
      const x = lerp(cx + rx, 372, ease(cl(k * 1.4 - 0.15))), st = []; for (let q = 270; q < 366; q += 12) st.push([q, 238]); veil('5,8,19', 0); steps(st, (x - 270) / 100, PALE, 0.55); light(x, 226, 4.8, lerp(0, 1, k) > 0.4 ? '176,186,214' : '255,232,176', 1); ring(x, 226, 10, PALE, 0.5 * k, 1);
    },
    sarai({ now, p }) {
      // 长帐门口一点淡粉的光；声音从上面落下来，她的光圈换成新的、更亮
      const k = p.on, a = ease(k); camp(now, { day: 0.26, y: 164 }); glory(214, 4, 1, now, 74); voice(214, 190, 1); const [dx] = longTent(200, 236, 292, { door: 0.1 }); haze(dx, 226, 110 * a, 66 * a, 1.2 * a, SARAH); sarah(dx, lerp(222, 226, a), now, 1, lerp(5.4, 9, a)); for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; seg(dx + Math.cos(t) * 24, 226 + Math.sin(t) * 24, dx + Math.cos(t) * (n % 2 ? 31 : 36), 226 + Math.sin(t) * (n % 2 ? 31 : 36), SARAH, a, 1.5); } abe(64, 262, now, 1, 6.6);
    },
    queens({ now, p }) {
      // 她身边先有了一点小光，然后一路往远处，隔一段一点带额带的紫光，每一点后面跟着一群人
      const k = p.on; camp(now, { day: 0.3, y: 152, far: 0, soil: '#33303a', skip: (x, u) => u > 0.1 && x > -10 && x < 410 }); longTent(34, 234, 128, { door: 0.5 }); const P = [[136, 250], [190, 230], [236, 244], [288, 222], [322, 196], [352, 176], [376, 164]], b = ease(cl(k * 4));
      for (let n = 0; n < P.length - 1; n++) for (let q = 0; q < 1; q += 0.16) if (n + q < k * 9 - 1.4) { ell(lerp(P[n][0], P[n + 1][0], q), lerp(P[n][1], P[n + 1][1], q) + 8, 1.7, 1.1); fill(`rgba(${SARAH},0.8)`); } isaac(P[0][0], P[0][1], now, b, 4.8); P.slice(1).forEach(([x, y], n) => { const m = ease(cl(k * 3 - 0.8 - n * 0.22)), z = lerp(1.25, 0.5, n / 5); for (let q = 0; q < 7; q++) folk(x + (q - 3) * 7.4 * z, y - 20 * z - Math.cos((q - 3) * 0.5) * 6 * z - RND[n * 8 + q] * 5 * z, now, 0.85 * m, 2.1 * z); king(x, y, now, m, 6.4 * z); }); sarah(88, 254, now, 1, 7.4);
    },
    laugh({ now, p }) {
      // 他伏在地上，光却一颤一颤，两边弹出短短的笑声
      const k = p.on; camp(now, { day: 0.24, soil: '#2d3038' }); glory(200, 4, 0.9, now, 76); longTent(330, 206, 120, { door: -0.2 }); const y = lerp(226, 250, ease(cl(k * 2))), b = ease(cl(k * 2)), h = ease(cl(k * 2.4 - 1)); bowed(190, y - Math.abs(Math.sin(now * 7)) * 3.5 * h, now, b, GOLD, 9.6); chuckle(190, y - 4, now, h, '255,232,176');
    },
    old({ now, p }) {
      // 夜里：两点老了的光，各自面前一堆数岁数的石子，一百颗、九十颗；中间的摇篮是空的
      const k = p.on; camp(now, { night: 1, y: 160, soil: '#2a2b34', bright: 0.3 }); longTent(200, 196, 190, { door: 0, lit: 0.7 }); tally(82, 238, 100, k * 1.3, '255,214,132'); tally(318, 238, 90, k * 1.3, SARAH); cradle(200, 262, 1.2, 0); who(GOLD, 64, 202, now, lerp(1, 0.72, k), 6, 1); who(SARAH, 318, 224, now, lerp(1, 0.72, k), 5.6, 1);
    },
    plea({ now, p }) {
      // 他把身边那一点橙光（以实玛利）往上面的光底下送
      const k = ease(p.on); camp(now, { day: 0.28 }); glory(262, 6, 1, now, 80); haze(262, 236, 96, 34, 1.2 * k); beam(262, 236, 92, 0.4 + 0.6 * k); longTent(52, 212, 128, { door: 0.4 }); const st = []; for (let x = 168; x < 256; x += 11) st.push([x, 250]); steps(st, k, HAGAR, 0.85); abe(140, 240, now, 1, 7.4); ishmael(lerp(168, 262, k), 236, now, 1, lerp(5, 6.4, k)); for (let n = 0; n < 4; n++) { const t = (now * 0.32 + n / 4) % 1; g.beginPath(); g.arc(140, 232, 16 + t * 62, -1.15, -0.45); ink(GOLD, 0.95 * (1 - t), 1.7); }
    },
    isaac({ now, p }) {
      // 光落进那只空摇篮，里面亮起一点小光；她和他在两边，都在笑
      const k = p.on, a = ease(cl(k * 1.8)), b = ease(cl(k * 2 - 1)); camp(now, { night: 1, y: 160, soil: '#2a2b34', bright: 0.3 }); glory(200, 0, 1, now, 72); longTent(200, 206, 230, { door: 0, lit: 0.7 }); beam(200, 246, 40, a); cradle(200, 266, 1.5, b); isaac(200, lerp(70, 240, a), now, cl(k * 5), lerp(3, 5.6, a)); sarah(296, 230, now, 1, 6.8); abe(120, 262, now, 1, 7.2); chuckle(296, 226, now, b, SARAH); chuckle(120, 258, now, b, '255,232,176');
    },
    twelve({ now, p }) {
      // 旷野里一点橙光，四周一圈支起十二顶帐篷，每顶前面一个首领，后面跟着人
      const k = p.on; air(0.4, 190); hills(150, L, R, 0.9); ground(150, '#4a3d38'); for (const [x, y] of [[-60, 210], [-180, 236], [480, 206], [620, 236]]) palm(x, y, 46, 0.8); haze(200, 220, 130 * k, 50 * k, 0.9 * k, HAGAR); const P = Array.from({ length: 12 }, (_, n) => { const t = -Math.PI / 2 + (n / 12) * TAU; return [200 + Math.cos(t) * 158, 214 + Math.sin(t) * 44, n]; }).sort((a, b) => a[1] - b[1]);
      for (const [x, y, n] of P) { const m = ease(cl(k * 2.3 - n * 0.1)), z = 0.62 + (y - 170) * 0.0042; for (let q = 0.14; q < m * 0.86; q += 0.1) { ell(lerp(200, x, q), lerp(218, y + 6, q), 1.5, 1.1); fill(`rgba(${HAGAR},0.8)`); } tent(x, y, z, m); if (m > 0.4) { who(HAGAR, x, y + 9 * z, now, (m - 0.4) / 0.6, 4.4 * z + 0.8, 0); for (const e of [-1, 1]) folk(x + e * 13 * z, y + 10 * z, now, m, 2, '250,206,160'); } } ishmael(200, 216, now, 1, 8.4);
    },
    year({ now, p }) {
      // 长帐上面，月亮圆了十二回；到最后，帐门口多了一点小光，光带落在它身上
      const k = p.on; sky(1); hills(160, L, R, 0.9); ground(160, '#292b35'); garden(160, 120, 1, now, (x, u) => u > 0.1 && x > -10 && x < 410, 0.35); for (const [x, y, z] of [[-90, 208, 1.2], [-230, 196, 1], [490, 208, 1.2], [630, 196, 1]]) tent(x, y, z); for (let n = 0; n < 12; n++) { const t = Math.PI + ((n + 0.5) / 12) * Math.PI, x = 200 + Math.cos(t) * 172, y = 150 + Math.sin(t) * 116, m = ease(cl(k * 2 - n * 0.11)); ring(x, y, 8.6, PALE, 0.4, 0.9); if (m > 0.01) { haze(x, y, 20, 20, 0.6 * m, '233,215,166'); ell(x, y, 8.6 * m, 8.6 * m); fill('#e9d7a6'); for (const [a, b, r] of [[2, -2, 1.9], [-3, 2, 1.5], [3, 3.4, 1.1]]) { ell(x + a, y + b, r * m, r * m); fill('rgba(150,128,84,0.45)'); } } }
      const [dx] = longTent(200, 236, 250, { door: 0 }), b = ease(cl(k * 3 - 2)); ribbon([[200, 56], [186, 104], [212, 160], [dx, 220]], b, 14, now, 1); haze(dx, 232, 60 * b, 40 * b, 1.2 * b, ISAAC); isaac(dx, 228, now, b, 5.8); sarah(dx + 48, 248, now, 1, 6); abe(dx - 52, 248, now, 1, 6.6);
    },
    leave({ now, p }) {
      // 光往上升，离开地面，越来越远；星星出来，他还在原地
      const k = ease(p.on); sky(1); veil('38,66,116', 0.2 * (1 - k)); hills(168, L, R, 0.9); ground(168, '#282a34'); garden(168, 118, 1, now, (x, u) => u > 0.1 && x > -10 && x < 410, 0.4); longTent(322, 212, 140, { door: -0.3 }); tent(-90, 206, 1.2); tent(500, 214, 1.2); glory(176, lerp(140, 16, k), lerp(1, 0.75, k), now, lerp(92, 34, k)); for (let n = 0; n < 10; n++) { const t = (now * 0.14 + n / 10) % 1; ell(176 + Math.sin(n * 2.4) * 16, lerp(226, lerp(150, 40, k), t), 1.7, 1.7); fill(`rgba(255,240,204,${0.8 * Math.sin(Math.PI * t)})`); } haze(176, 246, 70, 24, 0.7); abe(176, 244, now, 1, 7.4);
    },
    gather({ now, p }) {
      // 各顶帐篷里的男子都出来，往他和以实玛利这里聚
      const k = p.on; camp(now, { day: 0.42, y: 160, soil: '#33363a' }); HOMES.slice(0, 5).forEach(([x, y], n) => tent(x, y - 6, 0.95 + (y - 190) * 0.006)); longTent(200, 192, 138, { door: 0 }); for (let n = 0; n < 60; n++) { const [hx, hy] = HOMES[n % HOMES.length], t = n * 2.39996, q = 0.42 + 0.58 * Math.sqrt((n + 1) / 60), a = ease(cl(k * 1.9 - RND[n] * 0.75)); folk(lerp(hx + RND[n + 60] * 14 - 7, 200 + Math.cos(t) * q * 124, a), lerp(hy, 240 + Math.sin(t) * q * 31, a), now, 1, 3.2 + RND[n] * 0.8, n % 3 ? FOLKC : ['150,214,190', '222,178,236', '236,150,120'][n % 9 / 3 | 0]); } abe(186, 236, now, 1, 7.6); ishmael(216, 242, now, 1, 5.8);
    },
    that({ now, p }) {
      // 同一天里：光带从每一点光上经过，经过的都添上一圈金环；石头上放着那把火石刀
      const k = p.on; camp(now, { day: 0.34, y: 156, soil: '#30333a' }); sun(338, 66, 14, now); const row = []; for (let n = 0; n < 13; n++) row.push([-34 + n * 39, 190 + Math.sin(n * 0.9) * 9]); ribbon([[-140, 160], ...row, [540, 160]], ease(k), 14, now, 0.9); row.forEach(([x, y], n) => { const m = ease(cl(k * 1.35 * 15 - n - 2)); if (n === 5) abe(x, y, now, 1, 7.4); else if (n === 6) ishmael(x, y, now, 1, 5.8); else folk(x, y, now, 1, 4.4, n % 3 ? FOLKC : '255,232,176'); ring(x, y, n === 5 ? 19 : 12, '255,232,176', m, 2.6); }); slab(200, 258, 1.7); flint(186, 244, 1.12, -0.05);
    },
    end({ now, p }) {
      // 夜里的营地：他和以实玛利并排，面前九十九颗和十三颗石子；各顶帐篷前的光都带着金环
      const k = p.on; camp(now, { night: 1, y: 156, soil: '#292b35', bright: 0.35 }); moon(330, 54, 1); [[40, 184], [112, 176], [288, 176], [360, 186]].forEach(([x, y]) => { tent(x, y, 0.85); folk(x + 2, y + 9, now, 1, 3.4); ring(x + 2, y + 9, 8, '255,232,176', 0.9, 1.6); }); tally(136, 236, 99, k * 1.3, '255,214,132'); tally(272, 262, 13, k * 2.2 - 0.6, HAGAR); abe(136, 208, now, 1, 7.4); ishmael(250, 240, now, 1, 6); ring(136, 208, 24, '255,232,176', 0.95, 2.4); ring(250, 240, 15, '255,232,176', 0.95, 2); fire(336, 226, 0.75, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
