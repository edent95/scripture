// 《申命记》第 23 章故事版的画面：谁可以进会众、路上的旧账、营地干净、逃来的奴隶、利息、许愿、邻舍的葡萄园和麦田。
//
// ── 第 23–34 章公用 ──  从本文件引入 { late }；const W = late(K);
//   W.M = moab(K)（第 1 章），W.J / W.X 同第 1 章。律例只加了几样日用的东西：
//   W.field(now, { gy, k, c, hill })  白天的田野；W.dusk(now, k, gy, c) 傍晚的平地，k 天黑几成；W.bend(P) 经过几个点的弯路
//   W.front(x, y, w, h, { lit, open, leaf }) 泥砖平顶屋的正面，门在中间；W.sheet(x, y, w, h, { done }) 摊开的皮卷（没有木轴，左边一头还卷着）
//   W.sheaf 麦捆、W.basket 编的大筐、W.quern 磨（下面长长的一块，上面一块短的）、W.sandal 平放的一只鞋、W.cloak 叠好的外衣、W.spread 摊平的外衣、W.scale 天平、W.weight 圆顶的石砝码、W.sickle 镰刀、W.silver 碎银块
//   W.eagle 展翅的鹰；W.beam 从天上落下来的光；W.go(P, list, t) 沿路走的几点光
// 光色照第 1 章：摩西 金加杖，百姓 蓝白，外族与敌人 暗红，祭司 米白 PRIEST；寄居的人 浅陶色 GUEST。上帝没有样子，只有光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, JOSHUA, MUD, SAND, STRAW, TRIBE, WOOD, moab } from './deuteronomy-1.js';

export { FOE, JOSHUA, MUD, SAND, STRAW, TRIBE, WOOD, moab };
export const PRIEST = '250,238,216', GUEST = '232,168,132', LEAF = '150,206,160', CREAM = '250,226,180';
const RND = (() => { const r = seeded(2311); return Array.from({ length: 1200 }, () => r()); })();

export function late(K) {
  const { at, ell, fill, g, ink, light, path, seg } = K, M = moab(K), { J } = M, { fade, glow, one, quad, shape } = M;
  // 帐棚一律用低平的黑山羊毛帐；太阳是一个素圆，没有尖刺
  const sun = (x, y, r, now, a = 1) => { if (a <= 0.01) return; glow(x, y, r * 5, 0.7 * a, GOLD); ell(x, y, r, r); fill(`rgba(255,222,146,${a})`); }, X = { ...M.X, longTent: J.T.longTent, sun, meet: (x, y, k) => { glow(x, y - 14, 80 * k, 0.4, GOLD); J.T.longTent(x, y, 1.5 * k, 1); } };
  const bend = (P) => (t) => { const m = cl(t) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)), f = m - i, c = (k) => { const [a, b, d, e] = [P[Math.max(0, i - 1)][k], P[i][k], P[i + 1][k], P[Math.min(P.length - 1, i + 2)][k]]; return 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); }; return [c(0), c(1)]; };
  const field = (now, { gy = 150, k = 0.5, c = '#2b4438', hill = 1, seed = 3, n = 60 } = {}) => { J.day(k); if (hill) J.ridge(gy, 44, { c: '#2a3c4c', seed }); J.ground(gy, c); J.tufts(gy + 8, 100, now, n, LEAF); };
  const dusk = (now, k = 0.3, gy = 160, c = '#332c3a', seed = 2) => { J.day(k); J.ridge(gy, 46, { seed }); X.earth(gy, c, SAND, 0.5); };
  const beam = (x, y, now, a = 1, w = 34) => { if (a <= 0.01) return; const was = g.globalAlpha; const q = g.createLinearGradient(0, -120, 0, y); q.addColorStop(0, `rgba(${GOLD},${0.3 * a})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; for (let e = 1; e > 0.1; e -= 0.075) { g.globalAlpha = was * 0.2; path([[x - w * 0.55 * e, -400], [x + w * 0.55 * e, -400], [x + w * 1.3 * e, y], [x - w * 1.3 * e, y]]); g.closePath(); g.fill(); g.globalAlpha = was; } for (let n = 0; n < 30; n++) { const t = (now * 0.1 + RND[n]) % 1; ell(x + (RND[n + 40] - 0.5) * w * 2.4, lerp(-60, y, t), 1.6, 1.6); fill(`rgba(255,232,170,${a * Math.sin(Math.PI * t)})`); } };
  const go = (P, list, t, now = 0) => { for (const [d, r = 5, c = LAMP, a = 1] of list) { const [x, y] = P(cl(t - d)); one(x, y, c, r, a, now); } };

  /** 泥砖屋的正面：底边中间在 (x, y)；门在中间，open 门开几成 */
  const front = (x, y, w, h, { lit = 0.8, open = 1, dw = 34, dh = 60, dx = 0, c = '#40364a', a = 1 } = {}) => fade(a, () => {
    X.box(x - w / 2, y - h, w, h, c, SAND, 1, 1.4); for (let r = 1; r < h / 13; r++) for (let n = 0; n < w / 26; n++) { const u = x - w / 2 + 5 + n * 26 + (r % 2) * 11 + RND[n + r * 17] * 5, l = 10 + RND[n + r * 17 + 200] * 7; if (u + l < x + w / 2 - 3 && !(u + l > x + dx - dw / 2 - 6 && u < x + dx + dw / 2 + 6 && r * 13 > h - dh - 9)) seg(u, y - h + r * 13, u + l, y - h + r * 13, MUD, 0.4, 1); }
    seg(x - w / 2 - 6, y - h, x + w / 2 + 6, y - h, SAND, 1, 4); for (let n = 0; n < w / 30; n++) { ell(x - w / 2 + 15 + n * 30, y - h + 9, 3, 3); fill('#6a4a38'); ink(SAND, 0.9, 1); }
    const X0 = x + dx - dw / 2; X.box(X0, y - dh, dw, dh, '#0c0f1e', SAND, 1, 1.2); X.box(X0, y - dh, dw * open, dh, `rgba(255,206,126,${0.85 * lit})`, SAND, 0.4, 0.6); if (lit * open > 0.05) glow(x + dx, y - dh * 0.4, dh * 1.1, 0.4 * lit * open, '255,206,126');
    if (open < 0.99) quad([[X0 + dw * open, y - dh], [X0 + dw, y - dh], [X0 + dw, y], [X0 + dw * open, y]], '#5c4132', SAND, 1, 1.1); for (const u of [X0 - 4, X0 + dw + 4]) seg(u, y, u, y - dh - 2, WOOD, 1, 4); seg(X0 - 9, y - dh - 4, X0 + dw + 9, y - dh - 4, WOOD, 1, 6);
  });
  /** 摊开的一张皮卷，中间在 (x, y)；done 写了几成；没有木轴 */
  const sheet = (x, y, w, h, { done = 1, cols = 3, rows = 7, a = 1, curl = 1 } = {}) => fade(a, () => { const D = () => { shape([[x - w / 2, y - h / 2 + 2], [x - w * 0.2, y - h / 2 - 2, x, y - h / 2 + 1], [x + w * 0.3, y - h / 2 + 3, x + w / 2, y - h / 2], [x + w / 2 + 1, y, x + w / 2, y + h / 2 + 1], [x + w * 0.1, y + h / 2 - 2, x - w * 0.1, y + h / 2 + 1], [x - w * 0.3, y + h / 2 + 3, x - w / 2, y + h / 2], [x - w / 2 - 1, y, x - w / 2, y - h / 2 + 2]]); g.closePath(); }; D(); fill('#bfa06c'); ink('255,236,190', 1, 1.3); const cw = (w - 16) / cols, n = rows * cols; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const q = cl(done * n - (c * rows + r)); if (q <= 0) continue; const X1 = x + w / 2 - 9 - c * cw, Y = y - h / 2 + 10 + r * ((h - 18) / (rows - 1 || 1)), len = (cw - 8) * (0.78 + 0.22 * RND[c * 9 + r]) * q; let u = 0, m = 0; while (u < len) { const l = Math.min(len - u, 4 + RND[c * 31 + r * 7 + m] * 6); seg(X1 - u, Y + RND[m + r * 5] * 1.2, X1 - u - l, Y + RND[m + r * 5 + 1] * 1.2, '66,42,28', 0.95, 1.5); u += l + 3; m++; } } if (curl) for (const e of [-1]) { const Q = x + e * (w / 2); shape([[Q, y - h / 2 - 1], [Q + e * 9, y - h / 2 - 3, Q + e * 8, y - h / 2 + 3], [Q + e * 8, y + h / 2 + 3], [Q + e * 3, y + h / 2 + 5, Q, y + h / 2]]); g.closePath(); fill('#8e7146'); ink('255,236,190', 1, 1.2); } });

  // ── 日用的东西 ──
  /** 捆好的一把麦子，底在 (x, y)，约 60 高 */
  const sheaf = (x, y, k = 1, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); for (let n = 0; n < 17; n++) { const u = (n - 8) / 8, b = u * 13, w = u * 6, t = u * 25 + (RND[n] - 0.5) * 3, h = -56 + Math.abs(u) * 9 - RND[n + 20] * 5; shape([[b, 0], [w, -14, w, -24], [w * 1.6, -40, t, h]]); ink(n % 3 ? '204,166,92' : '232,198,120', 1, 1.7); ell(t + u * 2, h - 4, 2.2, 5.6, u * 0.6); fill('rgb(244,212,130)'); } shape([[-8, -20], [0, -16, 8, -20], [8, -27], [0, -23, -8, -27]]); g.closePath(); fill('#8a5f3a'); ink(STRAW, 1, 1.1); }));
  /** 编的大筐，底边中间在 (x, y)，口约 84 宽，44 高。what 画在筐口里的东西 */
  const basket = (x, y, k = 1, what) => at(x, y, 0, () => { g.scale(k, k); ell(0, -42, 42, 9); fill('#3a261e'); ink(STRAW, 1, 1.3); if (what) { g.save(); path([[-41, -42], [-60, -120], [60, -120], [41, -42], [32, -30], [-32, -30]]); g.closePath(); g.clip(); what(); g.restore(); } const D = () => { shape([[-42, -42], [-38, -16, -28, 0], [28, 0], [38, -16, 42, -42], [30, -33, 0, -33], [-30, -33, -42, -42]]); g.closePath(); }; D(); fill('#7a5636'); g.save(); D(); g.clip(); for (let r = 0; r < 6; r++) for (let n = -8; n <= 8; n++) if ((n + r) % 2) { ell(n * 5.4, -4 - r * 7, 4.6, 2.6, 0.1); fill('#a47a48'); } g.restore(); D(); ink(STRAW, 1, 1.4); shape([[-42, -42], [-30, -33, 0, -33], [30, -33, 42, -42]]); ink(STRAW, 1, 3); });
  /** 家里磨面的磨：下面长长一块凹面的石头，上面一块短的，来回推。off 上面那块离开几成 */
  const quern = (x, y, k = 1, push = 0, top = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-62, 0], [-66, -12, -58, -22], [-20, -12, 20, -12], [48, -13, 60, -19], [66, -8, 60, 0]]); g.closePath(); fill('#5b566c'); ink(PALE, 1, 1.4); for (let n = 0; n < 11; n++) seg(-48 + n * 10, -4 - RND[n] * 3, -44 + n * 10, -5 - RND[n + 9] * 3, PALE, 0.4, 1); if (top) { shape([[-20 + push, -14], [-24 + push, -26, -8 + push, -29], [10 + push, -31, 20 + push, -25], [24 + push, -18, 19 + push, -13]]); g.closePath(); fill('#7d7690'); ink('226,228,244', 1, 1.4); } });
  /** 平放在地上的一只鞋，从上往下看：鞋底和两道带子 */
  const sandal = (x, y, k = 1, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); shape([[-34, 0], [-36, -11, -22, -11], [-4, -10, 10, -13], [32, -15, 34, 0], [32, 13, 10, 12], [-4, 8, -22, 10], [-36, 11, -34, 0]]); g.closePath(); fill('#6e4a34'); ink(CREAM, 1, 1.5); shape([[-29, 0], [-30, -7, -20, -7], [-2, -6, 10, -9], [27, -10, 29, 0], [27, 9, 10, 8], [-2, 4, -20, 6], [-30, 7, -29, 0]]); ink(CREAM, 0.4, 0.9); shape([[24, 0], [14, -6, 4, -12]]); ink('214,160,104', 1, 3); shape([[24, 0], [14, 6, 4, 11]]); ink('214,160,104', 1, 3); shape([[-14, -11], [-10, 0, -14, 10]]); ink('214,160,104', 1, 3); }));
  /** 叠好的外衣：四四方方一叠，两道彩边 */
  const cloak = (x, y, w = 60, a = 1, c = '#7a5a42') => fade(a, () => { for (const [d, e] of [[0, 0], [9, 2], [18, -1]]) { shape([[x - w / 2 + e, y - d], [x - w / 2 - 5 + e, y - d - 5, x - w / 2 + e, y - d - 9], [x + w / 2 + e, y - d - 9], [x + w / 2 + 3 + e, y - d - 5, x + w / 2 + e, y - d]]); g.closePath(); fill(c); ink(CREAM, 1, 1.2); for (const u of [0.2, 0.27, 0.74]) seg(x - w / 2 + w * u + e, y - d - 1, x - w / 2 + w * u + e, y - d - 8, STRAW, 0.9, 1.6); } });
  /** 平铺的一块长布，四边有穗子 */
  const spread = (x, y, w, h, a = 1, c = '#7a5a42') => fade(a, () => { quad([[x - w / 2, y], [x + w / 2, y], [x + w * 0.4, y - h], [x - w * 0.4, y - h]], c, CREAM, 1, 1.3); for (const u of [0.12, 0.17, 0.83, 0.88]) seg(x - w / 2 + w * u, y - 1, x - w * 0.4 + w * 0.8 * u, y - h + 1, STRAW, 0.9, 1.8); for (let n = 0; n <= 16; n++) seg(x - w / 2 + (n / 16) * w, y, x - w / 2 + (n / 16) * w + 1, y + 5, CREAM, 0.8, 1); });
  const weight = (x, y, r, c = '#8a7f9a') => { shape([[x - r * 0.7, y], [x - r * 1.5, y - r * 0.4, x - r * 0.7, y - r * 0.95], [x, y - r * 1.2, x + r * 0.7, y - r * 0.95], [x + r * 1.5, y - r * 0.4, x + r * 0.7, y]]); g.closePath(); fill(c); ink('236,232,246', 1, 1.3); };
  /** 天平：一根横梁用绳子吊着，两头挂浅盘。(x, y) 是横梁中间；tilt 正 = 右边沉 */
  const scale = (x, y, k, tilt, left, right) => at(x, y, 0, () => { g.scale(k, k); seg(0, -46, 0, 0, STRAW, 1, 1.4); const c = Math.cos(tilt), s = Math.sin(tilt); seg(-78 * c, -78 * s, 78 * c, 78 * s, WOOD, 1, 5); ell(0, 0, 4, 4); fill('#c8983e'); for (const [e, f] of [[-1, left], [1, right]]) { const u = e * 78 * c, v = e * 78 * s; for (const d of [-24, 24]) seg(u, v, u + d, v + 58, STRAW, 0.9, 1.1); f?.(u, v + 60); shape([[u - 28, v + 58], [u - 18, v + 72, u, v + 72], [u + 18, v + 72, u + 28, v + 58]]); g.closePath(); fill('#8a6236'); ink(CREAM, 1, 1.3); } });
  const sickle = (x, y, k = 1, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); seg(-6, 0, -34, 6, WOOD, 1, 6); shape([[-6, -3], [8, -44, 48, -30], [16, -30, 4, 3]]); g.closePath(); fill('#8a92ac'); ink('226,232,248', 1, 1.3); }));
  const silver = (x, y, n = 6, k = 1, a = 1) => fade(a, () => { for (let m = 0; m < n; m++) { const u = x + ((m % 4) - 1.5) * 11 * k + (RND[m] - 0.5) * 5, v = y - Math.floor(m / 4) * 6 * k - RND[m + 9] * 3; at(u, v, RND[m + 5] - 0.5, () => { path([[-5 * k, 3 * k], [-4 * k, -3 * k], [3 * k, -4 * k], [6 * k, 1 * k], [2 * k, 4 * k]]); g.closePath(); fill('#a9b2c8'); ink('246,250,255', 1, 1); }); } });
  /** 展翅的鹰，迎面看：身子在 (x, y)，k=1 时翼展约 190；f 翅膀抬起(1)到压下(-1)；look 头朝哪边 */
  const eagle = (x, y, k = 1, f = 0, { look = 1, a = 1, rot = 0 } = {}) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); const D = '#5a3f30', E = '#7a583c';
    path([[-7, 14], [-17, 38], [-9, 42], [0, 44], [9, 42], [17, 38], [7, 14]]); g.closePath(); fill(D); ink(CREAM, 1, 1.2); for (const u of [-8, -3, 3, 8]) seg(u * 0.6, 20, u * 1.5, 40, CREAM, 0.6, 0.9);
    for (const e of [-1, 1]) { const w = [e * 38, -14 - f * 20], t = [e * 78, -4 - f * 34]; for (let n = 0; n < 6; n++) { const q = n / 5, bx = lerp(w[0] + e * 8, t[0], 1 - q * 0.5), by = lerp(w[1], t[1], 1 - q * 0.5), ex = t[0] + e * (17 - n * 8), ey = t[1] + 3 + n * 6.4 + f * n * 1.4; shape([[bx, by - 3], [(bx + ex) / 2 + e * 3, (by + ey) / 2 - 4, ex, ey], [(bx + ex) / 2 - e * 3, (by + ey) / 2 + 4, bx - e * 6, by + 6]]); g.closePath(); fill(D); ink(CREAM, 1, 1); }
      const W1 = () => { shape([[e * 4, -10], [e * 20, -24 - f * 12, ...w], [e * 58, -16 - f * 30, e * 76, -5 - f * 33], [e * 62, 8 - f * 24, e * 50, 20 - f * 14], [e * 38, 16 - f * 8, e * 32, 24 - f * 6], [e * 22, 17 - f * 3, e * 16, 23], [e * 10, 18, e * 5, 14]]); g.closePath(); }; W1(); fill(D); ink(CREAM, 1, 1.3); shape([[e * 5, -7], [e * 20, -18 - f * 12, e * 38, -9 - f * 19], [e * 56, -9 - f * 28, e * 68, -1 - f * 30], [e * 50, 6 - f * 20, e * 34, 7 - f * 10], [e * 18, 8 - f * 4, e * 5, 6]]); g.closePath(); fill(E); for (let n = 0; n < 6; n++) { const u = 12 + n * 9; seg(e * u, 7 - f * u * 0.24, e * (u + 2), 17 - f * u * 0.24, CREAM, 0.55, 0.9); } }
    shape([[-9, -10], [-11, 6, -6, 20], [0, 25, 6, 20], [11, 6, 9, -10], [0, -17, -9, -10]]); g.closePath(); fill(E); ink(CREAM, 1, 1.2); for (let r = 0; r < 4; r++) for (const u of [-4, 0, 4]) { shape([[u - 2, -2 + r * 5], [u, 1 + r * 5, u + 2, -2 + r * 5]]); ink(CREAM, 0.5, 0.8); }
    const h = look; shape([[h * -7, -8], [h * -9, -20, h * -3, -26], [h * 3, -30, h * 9, -26], [h * 12, -23, h * 11, -19], [h * 7, -14, h * 7, -8], [0, -3, h * -7, -8]]); g.closePath(); fill('#b08a5c'); ink(CREAM, 1, 1.2); for (const u of [-4, 0, 4]) seg(h * u, -12, h * u * 1.2, -7, CREAM, 0.6, 0.9); shape([[h * 10, -26], [h * 20, -26, h * 19, -15], [h * 15, -19, h * 10, -19], [h * 8, -22, h * 10, -26]]); g.closePath(); fill('#e6b04a'); ink('255,232,170', 1, 0.9); ell(h * 6, -23.4, 1.3, 1.3); fill('#20140e');
  }));
  return { M, J, X, eagle, basket, beam, bend, cloak, dusk, fade, field, front, glow, go, one, quad, quern, sandal, scale, shape, sheaf, sheet, sickle, silver, spread, weight };
}

export const BEATS = [
  { at: '先是家里的一条', set: 'door', dur: 7, p: {} },
  { at: '再来是会众', set: 'assembly', dur: 7.5, p: {} },
  { at: '亚扪人和摩押人也不可以进来', set: 'nobread', dur: 7.5, p: {} },
  { at: '他们还出钱雇了巴兰', set: 'curse', dur: 8, p: {} },
  { at: '可是以东人不可憎恶', set: 'third', dur: 7.5, p: {} },
  { at: '有人夜里遗精', set: 'wash', dur: 8, p: {} },
  { at: '随身带一把小铲', set: 'trowel', dur: 7.5, p: {} },
  { at: '为什么连这样的小事都要管', set: 'walks', dur: 8, p: {} },
  { at: '有奴隶从主人那里逃出来', set: 'flee', dur: 8, p: {} },
  { at: '住哪一座城，由他自己选', set: 'settle', dur: 7.5, p: {} },
  { at: '也不可以带进上帝的殿里还愿', set: 'silver', dur: 7.5, p: {} },
  { at: '借给自己的弟兄，不可收利息', set: 'lend', dur: 8, p: {} },
  { at: '向上帝许了愿，就不可拖着不还', set: 'vow', dur: 8, p: {} },
  { at: '走进邻舍的葡萄园', set: 'grapes', dur: 7.5, p: {} },
  { at: '可以用手摘几个麦穗', set: 'ears', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, ring, seg, sky } = K, W = late(K), { M, J, X, basket, beam, bend, cloak, dusk, fade, field, front, glow, go, one, quad, shape, sickle, silver } = W;
  return {
    door({ s, now }) {
      // 里屋的门口挂着一幅垂到地的帘子；一点光走近，停住，转身走开
      const k = Math.sin(Math.PI * 0.5 * ramp(s, 0, 1.4)), b = ramp(s, 3.2, 6); dusk(now, 0.25, 160); front(200, 206, 270, 152, { lit: 0.5, dw: 76, dh: 124 }); const D = () => { path([[162, 82], [238, 82], [238, 205], [162, 205]]); g.closePath(); }; D(); fill('#4a332a'); g.save(); D(); g.clip(); for (let n = 0; n < 9; n++) { const u = 166 + n * 9, w = Math.sin(now * 0.8 + n) * 1.2; shape([[u, 82], [u + w * 2, 140, u + w, 206]]); ink(MUD, 0.7, 1.2); } for (const v of [178, 184, 190]) seg(160, v, 240, v, STRAW, 0.6, 1.4); g.restore(); D(); ink(SAND, 1, 1.2);
      one(lerp(lerp(60, 138, k), 20, b), 236, LAMP, 8, 1, now); K.jar(292, 222, 38); K.jar(316, 226, 30);
    },
    assembly({ s, now }) {
      // 众人往会幕前面聚拢；一圈界石外面，几点光停住，没有进去
      const k = ramp(s, 0.2, 4.5); dusk(now, 0.25, 140); glow(200, 130, 120, 0.4, GOLD); X.meet(200, 158, 1.25); M.marks((t) => { const q = Math.PI * (0.04 + t * 0.92); return [200 - Math.cos(q) * 158, 176 + Math.sin(q) * 66]; }, 17, 1, 0.8); for (let n = 0; n < 60; n++) { const q = RND[n] * Math.PI, d = Math.sqrt(RND[n + 60]), x = 200 + Math.cos(q) * 126 * d, y = 180 + Math.sin(q) * 42 * d; light(x, lerp(y - 0, y, k), lerp(2, 4.4, k), LAMP, lerp(0.4, 1, k)); } for (const [x, y, d] of [[22, 214, 0], [380, 206, 0.4], [40, 240, 0.8]]) { const q = ramp(s, d, d + 3), e = x < 200 ? -1 : 1; one(x + e * 60 * (1 - q), y, LAMP, 5.6, 0.75, now); }
    },
    nobread({ s, now }) {
      // 一队人在旷野里走过去；路边那几户人家有饼有水，门一扇扇关着，没有人出来
      const k = ramp(s, 0, 6.5), o = 1 - ramp(s, 1.2, 4); M.wild(150, now, { k: 0.4 }); for (const [x, w] of [[262, 78], [350, 84]]) front(x, 186, w, 62, { lit: 0.8 * o, open: o, dw: 20, dh: 38 }); K.jar(296, 206, 30); K.jar(318, 208, 26); for (const x of [366, 386, 376]) J.loaf(x, 207 - (x === 376 ? 6 : 0), 9); M.queue(bend([[-120, 250], [40, 236], [170, 246], [330, 262], [480, 250]]), 34, now, { r: 4.2, t0: k * 0.12, t1: 0.72 + k * 0.28 }); M.queue(bend([[-120, 262], [80, 254], [220, 268]]), 12, now, { r: 3.4, t1: 0.6 + k * 0.4 });
    },
    curse({ s, now }) {
      // 山头上一点暗红，咒诅的话往营地飞；飞到一半变成金的，落下来把帐棚一顶顶照亮
      const k = ramp(s, 0.5, 6.5); J.day(0.12); J.knoll(40, 78, 210, 184, { c: '#2c2638' }); X.earth(180, '#332c3a', SAND, 0.5); for (const [x, y, z] of [[190, 214, 0.8], [276, 206, 0.76], [358, 216, 0.82], [236, 246, 0.95], [330, 250, 0.95], [450, 214, 0.8], [540, 236, 0.9], [130, 250, 0.9]]) X.longTent(x, y, z, 0.25 + 0.75 * ramp(k * 460, x - 90, x + 60)); one(36, 66, FOE, 7, 1, now);
      for (let n = 0; n < 120; n++) { const t = (now * 0.13 + RND[n]) % 1; if (t > k * 1.3) continue; const x = lerp(44, 90 + RND[n + 130] * 380, t), y = lerp(62, 208, t * t) - Math.sin(Math.PI * t) * (40 + RND[n + 260] * 44), f = ramp(t, 0.34, 0.5), a = Math.min(1, t * 8, (1 - t) * 8); const x2 = lerp(44, 90 + RND[n + 130] * 380, t + 0.035), y2 = lerp(62, 208, (t + 0.035) ** 2) - Math.sin(Math.PI * (t + 0.035)) * (40 + RND[n + 260] * 44); seg(x, y, x2, y2, f > 0.5 ? '255,220,140' : '232,84,72', a, 2.2); if (f > 0.5 && n % 4 === 0) glow(x, y, 9, 0.6 * a, GOLD); }
    },
    third({ s, now }) {
      // 祖父、父亲、孩子三点光一前一后走来；前两点停在界石外，第三点走进众人里
      const P = bend([[-30, 236], [80, 232], [200, 226], [296, 206]]); dusk(now, 0.35, 146, '#2f3440'); X.meet(306, 176, 1.05); glow(306, 160, 90, 0.4, GOLD); M.marks((t) => [214 - Math.sin(t * Math.PI) * 14, 184 + t * 72], 7, 1, 0.8); M.mass(318, 214, 80, 24, 40, { r: 4, now, seed: 40 }); M.prints(P, 0.5 + 0.5 * ramp(s, 2.6, 6), GUEST, 1, 0.045); const a = ramp(s, 0, 2.6); one(lerp(-60, 58, a), 234, GUEST, 8, 1, now); one(lerp(-80, 124, a), 231, GUEST, 6.6, 1, now); const [x, y] = P(lerp(0.1, 1, ramp(s, 0.6, 6))); one(x, y, GUEST, 5.6, 1, now);
    },
    wash({ s, now }) {
      // 太阳落到山后；营外那点光在水盆旁边洗，天一黑就沿着脚印走回帐棚中间
      const d = ramp(s, 0.4, 4), b = ramp(s, 4, 7.6); J.day(0.75 * (1 - d) + 0.06); X.sun(330, lerp(84, 178, d), 15, now, 1 - ramp(s, 3, 4.2)); J.ridge(156, 40, { seed: 5 }); X.earth(154, '#332c3a', SAND, 0.5); for (const [x, y, z] of [[24, 188, 0.7], [108, 182, 0.68], [60, 218, 0.86], [160, 212, 0.8], [-60, 214, 0.85], [-140, 190, 0.8]]) X.longTent(x, y, z, 0.3 + 0.7 * d); M.marks((t) => [212 + t * 26, 176 + t * 76], 7, 1, 0.8); ell(336, 226, 34, 9); fill('#5a4038'); ink(SAND, 1, 1.4); ell(336, 224, 28, 6); fill('#3f7cc0'); ink(LAMP, 0.9, 1); for (let n = 0; n < 7; n++) { const t = (now * 0.7 + n / 7) % 1; if (b < 0.05) { ell(300 + n * 5, 224 - Math.sin(Math.PI * t) * 18, 1.6, 2.2); fill(`rgba(${LAMP},${0.9 * (1 - t)})`); } } const P = bend([[290, 234], [230, 244], [170, 236], [110, 232]]); M.prints(P, b, LAMP, 1, 0.09); const [x, y] = P(b); one(x, y, LAMP, 7, 1, now);
    },
    trowel({ s, now }) {
      // 营外的空地：小铲挖出一个浅坑，然后把土推回去，地又平了
      const a = ramp(s, 0.4, 2.4), b = ramp(s, 3.6, 6.2), t = Math.sin(s * 5) * (s < 2.4 || (s > 3.6 && s < 6.2) ? 1 : 0); dusk(now, 0.4, 130, '#3d3238', 6); for (const [x, y, z] of [[60, 144, 0.42], [120, 142, 0.4], [180, 145, 0.44], [0, 146, 0.44], [240, 143, 0.4], [-60, 143, 0.4]]) X.longTent(x, y, z, 0.8); M.marks((q) => [-60 + q * 400, 158], 14, 1, 0.5); ell(206, 224, 44 * a, 13 * a); fill('#17121c'); ink(SAND, a, 1.4); ell(206, 224, 44 * b, 13 * b); fill('#54433f'); if (b > 0.9) for (let n = 0; n < 14; n++) ell(176 + RND[n] * 60, 216 + RND[n + 20] * 15, 2, 1.1), fill('rgba(222,190,140,0.7)');
      for (let n = 0; n < 34; n++) { const q = a * (1 - b * 0.96), u = 272 + (RND[n] - 0.5) * 66, v = 232 - RND[n + 40] * 12 * q; if (RND[n + 80] < q) { ell(u, v, 5, 3.4); fill('#6d564a'); ink(SAND, 0.7, 0.8); } } const x = lerp(lerp(206, 268, 0), 160, ramp(s, 6, 7)), y = lerp(212, 214, 0) + t * 5; at(x + (b > 0 && b < 1 ? 34 * (1 - b) : 0), lerp(y, 230, ramp(s, 6, 7)), lerp(0.35 + t * 0.12, 1.35, ramp(s, 6, 7)), () => { seg(0, -14, 0, -74, WOOD, 1, 5); path([[-10, -20], [10, -20], [8, 2], [0, 11], [-8, 2]]); g.closePath(); fill('#8a6236'); ink(CREAM, 1, 1.4); });
    },
    walks({ s, now }) {
      // 夜里，一团没有形状的光在帐棚中间慢慢走过去，走到哪里，哪里的帐棚就亮
      const k = ramp(s, 0, 7.6), P = bend([[-60, 206], [80, 196], [180, 224], [290, 200], [330, 216]]), [x, y] = P(k); J.day(0.04); J.ridge(140, 44, { seed: 3 }); X.earth(140, '#2c2636', SAND, 0.5); const T = [[40, 172, 0.62], [126, 166, 0.6], [212, 172, 0.62], [300, 166, 0.6], [384, 173, 0.64], [-40, 168, 0.62], [470, 168, 0.62], [-20, 250, 1], [106, 256, 1.05], [242, 258, 1.05], [388, 254, 1]]; beam(x, y, now, 0.9, 30); glow(x, y - 10, 120, 0.7, GOLD); glow(x, y - 4, 50, 0.9, '255,236,196'); for (let n = 0; n < 40; n++) { const t = RND[n] * TAU + now * 0.3, d = 10 + RND[n + 40] * 40; ell(x + Math.cos(t) * d, y - 12 + Math.sin(t) * d * 0.6, 1.7, 1.7); fill('rgba(255,234,180,0.85)'); } M.prints(P, k, GOLD, 0, 0.05); for (const [a, b, z] of T) X.longTent(a, b, z, 0.15 + 0.85 * cl(1.5 - Math.abs(a - x) / 130) + (a < x ? 0.4 : 0));
    },
    flee({ s, now }) {
      // 半夜，一点光从右边的大宅院里跑出来，断了的绳子丢在地上；左边小村子的门开着，把它接进去，再关上
      const k = ramp(s, 0.4, 5.4), c = ramp(s, 5.6, 7.4), P = bend([[330, 218], [270, 238], [180, 242], [96, 226], [56, 212]]); sky(1); J.ridge(150, 40, { seed: 8 }); X.earth(150, '#2c2636', SAND, 0.5); front(344, 204, 120, 84, { lit: 0.25, open: 0.6, dw: 26, dh: 46, c: '#38303f' }); front(44, 206, 104, 66, { lit: 1, open: 1 - c, dw: 30, dh: 46 }); one(384, 226, FOE, 8, 1, now); X.say?.(384, 226, Math.PI, now, FOE, ramp(s, 2.6, 3.6), 44, 12, 0.6); K.coil(338, 250, 14); shape([[324, 250], [312, 254, 304, 248]]); ink(PALE, 0.8, 2); M.prints(P, k, LAMP, 1, 0.055); const [x, y] = P(k); one(x, y, LAMP, 6.6, 1 - c * 0.75, now); one(112, 232, LAMP, 5.4, ramp(s, 3, 4), now);
    },
    settle({ s, now }) {
      // 山坡上几座小城；那点光一座座看过去，挑中一座，那里多亮了一盏灯
      const k = ramp(s, 0.2, 5.4), z = ramp(s, 5, 6.6); field(now, { gy: 150, k: 0.35 }); J.knoll(330, 96, 170, 190, { c: '#2c5040' }); const P = bend([[30, 252], [70, 226], [146, 236], [220, 232], [262, 214], [302, 196]]); M.hamlet(70, 196, 0.9, '255,206,122', 0.6); M.hamlet(190, 206, 0.9, '255,206,122', 0.6); M.hamlet(322, 176, 1.15, '255,206,122', 0.5 + 0.5 * z); if (z > 0) glow(322, 162, 80, 0.7 * z, GOLD); M.prints(P, k, LAMP, 1, 0.05); const [x, y] = P(k); one(x, y, LAMP, 7, 1, now); for (const [a, b] of [[336, 200], [356, 206], [372, 194]]) one(a, b, LAMP, 5, z, now);
    },
    silver({ s, now }) {
      // 会幕的门开着；地上一小堆碎银推到门槛前，又被推回来，留在外面
      const a = ramp(s, 0.3, 2.6), b = ramp(s, 3.2, 5.8); J.gate(now, { dx: 200, open: 0.55 * (1 - b) + 0.12 }); const y = lerp(lerp(262, 222, a), 252, b), x = lerp(200, 292, b); J.sack(x - 26, y + 4, 1.3); silver(x + 8, y + 4, 5, 1.1); one(lerp(264, 350, b), y + 2, LAMP, 7, a * 0 + 1, now);
    },
    lend({ s, now }) {
      // 三袋粮食从左边搬到右边；等右边的庄稼熟了，还是三袋搬回来，一袋不多
      const a = ramp(s, 0.2, 2.6), gr = ramp(s, 2.2, 4.4), b = ramp(s, 4.6, 7.2); field(now, { gy: 150, k: 0.5 }); front(52, 194, 100, 60, { lit: 0.6, dw: 24, dh: 42 }); front(352, 194, 96, 58, { lit: 0.6, dw: 24, dh: 42 }); M.wheat(262, 204, 86, now, Math.max(0.15, gr)); one(56, 226, LAMP, 7, 1, now); one(350, 226, LAMP, 7, 1, now); for (let n = 0; n < 3; n++) { const k = a * (1 - b), x = lerp(92 + n * 27, 266 + n * 26, k); J.sack(x, 250 - Math.sin(Math.PI * k) * 18, 1.35); }
    },
    vow({ s, now }) {
      // 话从光里出来，一粒粒金光飘到坛那边，挂在空中；接着羊顺着这条线牵过去
      const a = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 7); dusk(now, 0.3, 150); J.stoneAltar(322, 214, 1.1, now, { fire: 1 }); glow(322, 170, 90, 0.35, GOLD); const P = bend([[56, 214], [120, 176], [210, 168], [306, 176]]); for (let n = 0; n < 40; n++) { const t = n / 40; if (t > a) break; const [x, y] = P(t); const q = 1.4 + RND[n] * 2; ell(x + (RND[n + 50] - 0.5) * 12, y + (RND[n + 90] - 0.5) * 30 + Math.sin(now * 1.4 + n) * 1.6, q, q); fill('rgba(255,222,140,0.95)'); } glow(180, 172, 70, 0.3 * a, GOLD); J.sheep(lerp(84, 252, k), 250, 1.15, now * (k > 0 && k < 1 ? 5 : 0)); one(lerp(44, 200, k), 232, LAMP, 7.6, 1, now);
    },
    grapes({ s, now }) {
      // 葡萄架下，一点光吃着葡萄，手边的一串少了；园子外面的筐空空的
      const k = ramp(s, 1, 6); field(now, { gy: 146, k: 0.55 }); for (const [x, y, z] of [[-90, 186, 1.6], [10, 184, 1.55], [390, 184, 1.55], [490, 186, 1.6]]) M.trellis(x, y, z, now); for (const [x, y] of [[104, 216], [226, 216]]) M.trellis(x, y, 2.3, now); fade(1, () => M.cluster(165, 122, 0.95)); for (let n = 0; n < 16; n++) { const t = cl(k * 1.5 - n * 0.045), x = lerp(150 + (n % 4) * 10, 172, t), y = lerp(136 + Math.floor(n / 4) * 11, 236, t); if (t > 0 && t < 1) { ell(x, y, 4.4, 4.4); fill('#8a56a8'); ink('232,200,246', 1, 1); } } one(172, 240, LAMP, 8 + 1.4 * k, 1, now); basket(330, 252, 0.95); 
    },
    ears({ s, now }) {
      // 一大片麦子，光站在麦田边，摘下几个穗子；镰刀平放在田埂上没有动
      const k = ramp(s, 0.8, 5.5); field(now, { gy: 140, k: 0.6 }); for (const [y, x] of [[170, 200], [190, 190], [212, 200]]) at(x, y, 0, () => { g.scale(1.25, 1.35); M.wheat(0, 0, 700, now); }); for (let n = 0; n < 6; n++) { const t = cl(k * 1.7 - n * 0.14), x = lerp(150 + n * 18, 196 + n * 3, t), y = lerp(176, 238, t) - Math.sin(Math.PI * t) * 26; if (t > 0) at(x, y, 0.4 + t * 1.2, () => { seg(0, 14, 0, 0, '204,170,96', 1, 1.6); for (const e of [-1, 1]) for (let m = 0; m < 4; m++) { ell(e * 2.4, -m * 4.4, 2.2, 3.2, e * 0.5); fill('rgb(246,214,132)'); } }); } one(166, 246, LAMP, 8, 1, now); sickle(304, 254, 0.9, 0.1);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
