// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 9 章故事版的画面：牲畜的瘟疫、疮、冰雹三场灾。
// 光的说法照第 1 章开头；法老的心变硬照第 7 章开头的画法（king），这一章起石头包三层，臣仆的心外面也有一小圈石头（crust）。
// 死去的牲畜只画伏在地上、颜色暗下去的样子和倒了的食槽；疮只画光点暗下去；冰雹是一块块有棱角的冰，当中的火是从云里落到地上的火。
// 各种牲畜（站着的、伏着的）、乌云、冰雹、落下的火、折断的树在 hailProps(K)，后面的章要用从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, MUD, REED, SAND, STRAW, WOOD } from './exodus-1.js';
import { plagueProps } from './exodus-7.js';
import { swarmProps } from './exodus-8.js';

const RND = (() => { const r = seeded(4219); return Array.from({ length: 1200 }, () => r()); })();
const EGY = '226,140,110', HIDE9 = '#4a4f70', HIDEL = '214,220,240', FLAX = '150,176,255';
// 乌云的一团团：横向错开，两排
const PUFFS = (() => { const r = seeded(911); return Array.from({ length: 34 }, (_, n) => [L - 40 + (n % 17) * 80 + r() * 40, (n < 17 ? -8 : 14) + r() * 16, 40 + r() * 26, r() * 9]); })();
// 臣仆心外面的小石头：底是平的，大小不一，中间留一道缝
const CRUST = [[[-1.3, 1], [-1.4, 0.1], [-0.7, -0.1], [-0.2, 0.3], [-0.3, 1]], [[-0.2, 1], [-0.1, 0.35], [0.7, 0.2], [1.3, 0.5], [1.4, 1]], [[-1.35, 0], [-1, -0.8], [-0.3, -1], [-0.15, -0.2], [-0.7, -0.2]], [[-0.2, -1.05], [0.6, -1.1], [0.95, -0.5], [0.2, -0.1], [-0.05, -0.2]], [[1, -0.45], [1.45, 0.3], [0.7, 0.1], [0.3, -0.02]]];
// 落在地上的冰：近大远小，彼此隔开
export const ICE = (() => { const r = seeded(377), out = []; for (let n = 0; n < 7000 && out.length < 230; n++) { const u = r() ** 0.8, x = L + r() * (R - L), y = 166 + u * 104, k = 1.6 + u * 3.6; if (out.every((o) => Math.hypot(o.x - x, (o.y - y) * 2) > 4.2 * k)) out.push({ x, y, k, u, t: r(), a: r() * 6 }); } return out.sort((a, b) => a.y - b.y); })();

export function hailProps(K) {
  const { g, at, ell, fill, ink, palm, path, seg, horse } = K;
  const P = plagueProps(K), { donkey, fade, glow, light, ox, quad, shape, sheep, tongue } = { ...K, ...P };
  const mir = (x, y, d, f) => at(x, y, 0, () => { g.scale(d, 1); f(); });

  // ── 牲畜 ──
  /** 单峰骆驼，头朝右，蹄在 y=0，约 100 高 */
  const camel = (x, y, k, t = 0) => at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph, c] of [[-20, 1, 0.7], [18, 2, 0.7], [-28, 0, 1], [26, 3, 1]]) { const w = Math.sin(t + ph) * 5; path([[lx, -42], [lx + w * 0.3, -21], [lx + w, 0]]); ink(HIDEL, c, 5); path([[lx, -42], [lx + w * 0.3, -21], [lx + w, -1]]); ink('74,79,112', 1, 2.8); ell(lx + w + 1, -1, 4, 2); fill(`rgb(${HIDEL})`); } shape([[-36, -48], [-46, -38, -43, -26]]); ink(HIDEL, 1, 1.5); shape([[-35, -42], [-40, -60, -26, -64], [-14, -66, -6, -84], [0, -92, 8, -82], [16, -66, 28, -62], [44, -56, 48, -74], [50, -92, 60, -101], [66, -107, 75, -104], [86, -100, 89, -94], [88, -88, 74, -89], [66, -88, 64, -76], [60, -50, 40, -42], [20, -32, -8, -36], [-28, -34, -35, -42]]); g.closePath(); fill(HIDE9); ink(HIDEL, 1, 1.5); shape([[62, -102], [59, -109, 64, -109], [68, -107, 67, -103]]); g.closePath(); fill(HIDE9); ink(HIDEL, 1, 1.1); ell(74, -98, 1.4, 1.4); fill('#0a1022'); for (let n = 0; n < 5; n++) seg(-8 + n * 4, -80 + Math.abs(n - 2) * 4, -10 + n * 5, -68 + Math.abs(n - 2) * 2, HIDEL, 0.4, 0.9); path([[70, -104], [73, -89]]); ink(STRAW, 1, 1.3); path([[73, -90], [58, -72], [50, -62]]); ink(STRAW, 0.9, 1.1); });
  /** 伏在地上不动的牲畜，头朝右、贴着地。kind: ox horse camel donkey sheep */
  const down = (kind, x, y, k, d = 1, a = 1) => fade(a, () => mir(x, y, d, () => {
    g.scale(k, k); const c = '150,158,186', f = '#3a4060'; ell(6, 1, 60, 5); fill('rgba(8,10,22,0.45)');
    if (kind === 'sheep') { for (const pass of [0, 1]) for (let n = 0; n < 11; n++) { const q = (n / 11) * TAU; ell(-4 + Math.cos(q) * 17, -11 + Math.sin(q) * 6, 6.4, 5.4); if (pass) fill('#7f88a6'); else ink('184,190,212', 1, 1.6); } ell(-4, -11, 17, 7); fill('#7f88a6'); shape([[14, -9], [24, -12, 32, -4], [33, 1, 26, 1], [16, 1, 13, -3]]); g.closePath(); fill('#2e3754'); ink(c, 1, 1.2); ell(17, -8, 5, 2, 0.9); fill('#2e3754'); ink(c, 1, 1); seg(23, -5, 27, -4, c, 0.9, 1); for (const u of [-16, 2]) seg(u, -3, u + 14, 0, c, 1, 2.4); return; }
    for (const [a1, b1, a2, b2] of [[-30, -8, -6, -1], [-24, -5, 4, 0], [22, -10, 44, -1], [16, -6, 36, 1]]) { seg(a1, b1, a2, b2, c, 1, 5); seg(a1, b1, a2 - 1, b2, '58,64,96', 1, 2.8); }
    shape([[-44, -46 * 0], [-52, -22, -30, -29], ...(kind === 'camel' ? [[-18, -32, -10, -45], [-2, -54, 6, -43], [12, -32, 22, -29]] : [[-4, -35, 22, -28]]), [36, -26, 48, -16], [58, -14, 68, -9], [76, -5, 72, 0], [62, 2, 50, 0], [38, -4, 30, -3], [0, 2, -44, 0]]); g.closePath(); fill(f); ink(c, 1, 1.4); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-32 + n * 9, -24); g.quadraticCurveTo(-28 + n * 9, -14, -33 + n * 9, -5); ink(c, 0.25, 0.8); } seg(62, -7, 66, -5.6, c, 1, 1.2); shape([[-44, -10], [-56, -8, -62, 0]]); ink(c, 1, 1.5);
    if (kind === 'ox') for (const e of [0, 5]) { g.beginPath(); g.moveTo(52 + e, -14); g.quadraticCurveTo(50 + e, -27, 60 + e, -29); ink(GOLD, 0.8, 2); } else if (kind === 'donkey') for (const e of [0, 6]) { shape([[48 + e, -14], [38 + e, -22, 35 + e, -28], [47 + e, -26, 53 + e, -13]]); g.closePath(); fill(f); ink(c, 1, 1.1); } else if (kind === 'horse') { for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(26 + n * 4, -25 + n * 1.6); g.quadraticCurveTo(24 + n * 4, -14, 30 + n * 4, -8); ink(c, 0.9, 1.1); } shape([[50, -15], [49, -21, 53, -22], [56, -18, 55, -13]]); g.closePath(); fill(f); ink(c, 1, 1); } else { shape([[50, -14], [47, -20, 52, -20], [55, -17, 54, -13]]); g.closePath(); fill(f); ink(c, 1, 1); }
  }));
  /** 站着的牲畜，d 1 头朝右；eat 低头 */
  const beast = (kind, x, y, k, d = 1, t = 0, a = 1) => fade(a, () => { if (kind === 'sheep') mir(x, y, d, () => sheep(0, 0, k, t, 0.35 + 0.3 * Math.sin(t * 0.3 + x))); else if (kind === 'ox') mir(x, y, d, () => ox(0, 0, k, t)); else if (kind === 'horse') mir(x, y, d, () => horse(0, 0, k, t, g.globalAlpha)); else if (kind === 'camel') mir(x, y, d, () => camel(0, 0, k, t)); else donkey(x, y, k, t, 0, d); });
  /** 泥砖砌的食槽，里面有草；tip 1 = 翻倒，草撒了 */
  const manger = (x, y, k, tip = 0) => { if (tip > 0.5) for (let n = 0; n < 16; n++) seg(x + (18 + RND[n] * 44) * k, y + (RND[n + 20] * 9 - 4) * k, x + (24 + RND[n] * 44) * k, y + (RND[n + 40] * 9 - 4) * k, STRAW, 0.9, 1.1); at(x + 24 * k * tip, y, tip * 1.75, () => { g.scale(k, k); if (tip < 0.5) for (let n = -8; n <= 8; n++) { g.beginPath(); g.moveTo(n * 3, -14); g.quadraticCurveTo(n * 3.4, -20, n * 4 + (n % 3) * 2, -23 - (n & 1) * 3); ink(STRAW, 0.95, 1.2); } quad([[-32, -17], [32, -17], [26, 0], [-26, 0]], '#6a4a3a', SAND, 1, 1.4); for (const v of [-11, -5.5]) seg(-29 - v * 0.2, v, 29 + v * 0.2, v, MUD, 0.8, 0.9); if (tip >= 0.5) { ell(0, -17, 30, 4); fill('#1d1420'); ink(SAND, 1, 1.1); } }); };
  /** 散开的缰绳 */
  const rope = (x, y, k, d = 1) => mir(x, y, d, () => { shape([[0, 0], [10 * k, -7 * k, 20 * k, 0], [28 * k, 6 * k, 36 * k, 0], [42 * k, -5 * k, 38 * k, -8 * k]]); ink(STRAW, 1, 1.8); ell(-5 * k, 0, 6 * k, 2.6 * k); ink(STRAW, 1, 1.6); });
  /** 臣仆：一点红光，外面一小圈石头。h 合拢几成 */
  const crust = (x, y, k, h, a = 1) => { light(x, y, 4.4 * k, '226,104,80', a); if (h > 0.02) CRUST.forEach((pts, n) => { const o = 1 - h, cx = pts.reduce((t, v) => t + v[0], 0) / pts.length, cy = pts.reduce((t, v) => t + v[1], 0) / pts.length; at(x + (cx + (cx || 0.4) * o * 1.5) * 9 * k, y + (cy + o * (1 - cy) * 0.8) * 9 * k, o * (n % 2 ? 1.1 : -0.9), () => { path(pts.map(([u, v]) => [(u - cx) * 8.5 * k, (v - cy) * 8.5 * k])); g.closePath(); g.globalAlpha *= a; fill(['#5a5668', '#4c495c', '#666072'][n % 3]); ink('150,146,166', 0.95, 1); }); }); };

  // ── 冰雹 ──
  /** 乌云：一团团压在天顶。part 往两边让开多远，y 整体往下多少 */
  const storm = (now, a = 1, part = 0, y = 0, warm = 0) => fade(a, () => { if (part < 20) { const q = g.createLinearGradient(0, -120, 0, 46 + y); q.addColorStop(0, 'rgba(14,16,32,1)'); q.addColorStop(0.75, 'rgba(18,21,42,0.95)'); q.addColorStop(1, 'rgba(18,21,42,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, 546 + y); } for (const [x0, y0, w, t] of PUFFS) { const x = x0 + Math.sin(now * 0.14 + t) * 9 + (x0 < 200 ? -part : part), yy = y0 + y; if (x < L - 90 || x > R + 90) continue; for (const [dx, dy, k] of [[-w * 0.8, 6, 0.6], [w * 0.8, 7, 0.56], [0, 0, 0.92]]) { ell(x + dx, yy + dy, w * k, w * k * 0.52); fill(warm ? `rgb(${Math.round(24 + warm * 34)},${Math.round(27 + warm * 16)},50)` : '#181b32'); for (let n = 0; n < 4; n++) { ell(x + dx, yy + dy - n * 1.5, w * k * (1 - n * 0.18), w * k * 0.52 * (1 - n * 0.18), 0, n ? 0.25 : 0.06, Math.PI - (n ? 0.5 : 0.06)); ink(PALE, n ? 0.2 : 0.55, n ? 0.7 : 1.1); } } } });
  /** 一块冰：有棱角 */
  const lump = (x, y, r, q = 0, a = 1) => at(x, y, q, () => { const v = (Math.abs(Math.round(q * 7)) + Math.round(r * 3)) % 3; path(v === 0 ? [[-r, r * 0.1], [-r * 0.5, -r * 0.8], [r * 0.5, -r], [r * 1.1, -r * 0.2], [r * 0.3, r * 0.8]] : v === 1 ? [[-r * 1.2, 0], [-r * 0.2, -r * 0.7], [r, -r * 0.5], [r * 0.8, r * 0.6], [-r * 0.5, r * 0.8]] : [[-r * 0.8, -r * 0.6], [r * 0.2, -r * 1.1], [r, 0], [r * 0.6, r * 0.7], [-r * 0.2, r], [-r, r * 0.4]]); g.closePath(); fill(`rgba(150,184,226,${0.9 * a})`); ink('240,248,255', a, Math.max(0.7, r * 0.2)); if (r > 2.6) { path([[-r * 0.5, -r * 0.2], [r * 0.1, -r * 0.5], [r * 0.5, r * 0.1]]); ink('240,248,255', 0.7 * a, 0.8); } });
  /** 正在下的冰雹：clip(x) 为假的不画；y0 地面最远，y1 最近 */
  const hail = (now, half, a = 1, { n = 130, y0 = 168, y1 = 262, clip, sd = 0 } = {}) => { if (a <= 0.02) return; for (let m = 0; m < n; m++) { const u = RND[(m + sd) % 1200], v = RND[(m * 3 + sd + 11) % 1200], x = 200 + (u - 0.5) * 2 * (half + 60), yg = lerp(y0, y1, v), r = 1.5 + v * 3, t = (now * (0.62 + v * 0.35) + RND[(m * 7 + sd + 5) % 1200]) % 1; if (clip && !clip(x)) continue; if (t < 0.82) { const f = t / 0.82, y = lerp(20, yg, f * f * 0.4 + f * 0.6), X = x + (yg - y) * 0.16; for (const w of [-0.5, 0.5]) seg(X + 2.4 + w * r, y - 9 - r * 2 - w * 5, X + w * r, y - r, '206,226,255', 0.26 * a, 0.8); lump(X, y, r, m + now * 3, a); } else { const h = (t - 0.82) / 0.18; lump(x - h * 9, yg - Math.sin(Math.PI * h) * 11, r, m + now * 3, a * (1 - h * 0.6)); } } };
  /** 积在地上的冰，k 积了几成 */
  const drift = (k, half, { y0 = 0, clip, a = 1 } = {}) => { for (const o of ICE) if (o.y > y0 && Math.abs(o.x - 200) < half + 20 && o.t < k * 1.02 && !(clip && !clip(o.x, o.y))) lump(o.x, o.y, o.k * Math.min(1, (k - o.t) * 6 + 0.3), o.a, a); };
  /** 从云里落到地上的火：一条曲折的火，落地处几朵火苗。t 0–1 是它的一生 */
  const bolt = (x, y0, y1, sd, t, now, k = 1) => { const a = Math.sin(Math.PI * cl(t)), run = cl(t * 3.2), pts = [[x, y0]]; if (a <= 0.02) return; const N = 9; for (let n = 1; n <= N * run; n++) pts.push([x + (RND[(sd * 13 + n) % 1200] - 0.5) * 34 * k, lerp(y0, y1, n / N)]); const [ex, ey] = pts.at(-1); glow(ex, ey, 70 * k, 0.6 * a, FIRE); path(pts); ink(FIRE, 0.35 * a, 9 * k); path(pts); ink(FIRE, a, 3.6 * k); path(pts); ink(CORE, a, 1.5 * k); if (pts.length > 5) { const [bx, by] = pts[4]; path([[bx, by], [bx + 16 * k, by + 15 * k], [bx + 13 * k, by + 25 * k], [bx + 25 * k, by + 38 * k]]); ink(FIRE, 0.9 * a, 1.8 * k); } if (run >= 1) for (let n = 0; n < 5; n++) tongue(ex + (n - 2) * 8 * k, ey + 3, (20 - Math.abs(n - 2) * 5) * k, 7 * k, now * 4 + n, a); };
  /** 几处轮流落下的火：S = [[x, 落地 y], …] */
  const fires = (S, now, y0 = 40, a = 1, k = 1) => S.forEach(([x, y], n) => { const t = (now * 0.34 + n * 0.37) % 1; if (t < 0.62) fade(a, () => { glow(x, y0, 130, 0.45 * Math.sin((Math.PI * t) / 0.62), FIRE); bolt(x, y0, y, n + 1, t / 0.62, now, k); }); });
  /** 椰枣树被打断：b 0 好的，1 断了、上半截倒在一边 */
  const snapPalm = (x, y, h, b, d = 1) => { if (b <= 0) { palm(x, y, h, 0.95); return; } seg(x, y, x + h * 0.03, y - h * 0.42, PALE, 0.95, 2); path([[x + h * 0.03 - 4, y - h * 0.4], [x + h * 0.03 - 1, y - h * 0.5], [x + h * 0.03 + 1, y - h * 0.43], [x + h * 0.03 + 4, y - h * 0.48]]); ink(SAND, 1, 1.4); const q = b * b; at(x + h * 0.03 * d, y - h * 0.42 * (1 - q * 0.86), d * q * 1.62, () => palm(0, 0, h * 0.62, 0.95)); };
  /** 西克莫无花果树：粗干、宽冠；b 1 = 枝子断落，叶子没了 */
  const fig = (x, y, k, b) => at(x, y, 0, () => { g.scale(k, k); const bough = [[-34, -58, -0.1], [-16, -76, 0.1], [12, -78, 0], [34, -60, 0.2]]; shape([[-9, 0], [-5, -14, -6, -34], [6, -34], [5, -14, 10, 0]]); g.closePath(); fill('#4a3a40'); ink(WOOD, 1, 1.4); for (let n = 0; n < 4; n++) { const [bx, by] = bough[n], u = ramp(b, n * 0.16, n * 0.16 + 0.5); seg(0, -32, bx * 0.45, -32 + (by + 32) * 0.45, WOOD, 1, 4); if (u < 1 || n % 2) at(lerp(bx * 0.45, bx * 1.1, u), lerp(-32 + (by + 32) * 0.45, -3, u), (bx < 0 ? -1 : 1) * u * 1.3, () => { const dx = bx * 0.55, dy = (by + 32) * 0.55; seg(0, 0, dx, dy, WOOD, 1, 3); for (const [ex, ey, er] of [[-12, 2, 14], [11, 3, 14], [0, -8, 15]]) { const r = er * (1 - u * 0.45); ell(dx + ex, dy + ey, r, r * 0.8); fill('#2a5648'); ink(REED, 0.95, 1.1); for (let m = 0; m < 4; m++) { g.beginPath(); g.arc(dx + ex - r * 0.4 + m * r * 0.28, dy + ey - 2 + (m % 2) * 5, 3, 3.4, 6); ink(REED, 0.6, 0.8); } } }); } });
  /** 一株大麦或亚麻。kind barley / flax；h 高；b 折断几成 */
  const crop = (kind, x, y, h, now, b = 0, d = 1, a = 1) => fade(a, () => at(x, y, Math.sin(now * 1.1 + x) * 0.03, () => { const m = -h * 0.46, c = kind === 'flax' ? REED : STRAW; seg(0, 0, 0, m, c, 0.95, 1.6); at(0, m, d * b * (1.5 + RND[Math.abs(Math.round(x * 3)) % 1200] * 1.1), () => { const t = -h * 0.54; seg(0, 0, 0, t, c, 0.95, 1.5); if (kind === 'flax') { for (const [dx, dy] of [[0, 0], [-7, 7], [7, 5]]) { seg(0, t + 14, dx, t + dy, c, 0.9, 1); ell(dx, t + dy - 2, 2.6, 3.4); fill(`rgb(${FLAX})`); ink('216,226,255', 1, 0.8); } } else { for (let n = 0; n < 6; n++) for (const e of [-1, 1]) { ell(e * 2.4, t + n * 4, 1.8, 3, e * 0.5); fill(`rgb(${STRAW})`); } for (let n = -2; n <= 2; n++) seg(n, t, n * 4, t - 15 + Math.abs(n) * 2, STRAW, 0.9, 0.8); } }); for (const e of [-1, 1]) { const v = kind === 'flax' ? 0.6 : 1; g.beginPath(); g.moveTo(0, m * 0.4); g.quadraticCurveTo(e * 5 * v, m * 0.9, e * 11 * v, m * (0.75 - b * 0.5)); ink(c, 0.8, 1.2); } }));
  return { ...P, beast, bolt, camel, crop, crust, down, drift, fig, fires, hail, lump, manger, mir, rope, snapPalm, storm };
}

export const BEATS = [
  { at: '再进去见法老', set: 'tell', dur: 6.5, p: { on: 1 } },
  { at: '耶和华的手要落在你田野里的牲畜身上', set: 'herds', dur: 7, p: { on: 1 } },
  { at: '埃及的牲畜要分别开', set: 'apart', dur: 7, p: { on: 1 } },
  { at: '耶和华定了时候', set: 'morrow', dur: 7.5, p: { on: 1 } },
  { at: '埃及人的牲畜全都死了', set: 'fallen', dur: 7.5, p: { on: 1 } },
  { at: '法老派人到以色列人那里去看', set: 'inspect', dur: 7.5, p: { on: 1 } },
  { at: '法老的心却固执', set: 'heart', dur: 7, p: { hard: 1 } },
  { at: '两手捧满窑里的炉灰', set: 'kiln', dur: 7, p: { on: 1 } },
  { at: '摩西把它朝天扬起来', set: 'fling', dur: 7, p: { on: 1 } },
  { at: '炉灰变成细尘', set: 'boils', dur: 7.5, p: { on: 1 } },
  { at: '没法在摩西面前站住', set: 'mages', dur: 7, p: { on: 1 } },
  { at: '把我一切的灾祸打发到你自己心上', set: 'aimed', dur: 7.5, p: { on: 1 } },
  { at: '让我的名传遍全地', set: 'name', dur: 7.5, p: { on: 1 } },
  { at: '你还在我的百姓面前抬高自己', set: 'lofty', dur: 7, p: { on: 1 } },
  { at: '我要降下极重的冰雹', set: 'gather', dur: 7, p: { on: 1 } },
  { at: '赶紧躲进屋里', set: 'shelter', dur: 7.5, p: { on: 1 } },
  { at: '不把耶和华的话放在心上', set: 'stay', dur: 7, p: { on: 1 } },
  { at: '摩西把手杖伸向天', set: 'lift', dur: 6.5, p: { on: 1 } },
  { at: '耶和华就打雷、降冰雹', set: 'hail', dur: 8, p: { on: 1 } },
  { at: '也打断了田野里的一切树木', set: 'smash', dur: 7.5, p: { on: 1 } },
  { at: '只有以色列人住的歌珊地没有冰雹', set: 'goshen', dur: 7, p: { on: 1 } },
  { at: '这一次我犯了罪', set: 'sorry', dur: 7.5, p: { on: 1 } },
  { at: '我会放你们走', set: 'allow', dur: 7, p: { on: 1 } },
  { at: '我知道你们还是不敬畏', set: 'know', dur: 7, p: { on: 1 } },
  { at: '亚麻和大麦被打坏了', set: 'flax', dur: 7.5, p: { on: 1 } },
  { at: '小麦和粗麦', set: 'wheat', dur: 7, p: { on: 1 } },
  { at: '摩西离开法老出了城', set: 'calm', dur: 8, p: { on: 1 } },
  { at: '又犯罪', set: 'again', dur: 7.5, p: { on: 1 } },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }])), heart: { hard: 0.3 } };
// 田野里的一群：[种类, x, y, 大小, 朝向]
const HERD = [['camel', 62, 206, 0.74, 1], ['horse', 168, 200, 0.86, 1], ['ox', 268, 206, 0.8, -1], ['donkey', 356, 208, 0.8, -1], ['sheep', 118, 246, 0.86, 1], ['sheep', 186, 254, 0.9, -1], ['ox', 290, 258, 0.92, 1], ['sheep', 30, 256, 0.9, 1], ['ox', -70, 214, 0.8, 1], ['donkey', -130, 250, 0.9, 1], ['camel', 470, 214, 0.76, -1], ['sheep', 440, 254, 0.9, -1], ['horse', 560, 226, 0.86, -1]];

const sets = (K) => {
  const { g, dawn, ell, fill, ink, moon, palm, path, seg, sky } = K;
  const P = hailProps(K), { gnats, fly } = swarmProps(K);
  const { aaron, beast, box, column, crop, crust, day, disc, down, drift, earth, fade, far, fig, fires, foe, folk, frog, glow, hail, hall, heart, holy, home, house, king, light = K.light, longTent, lump, manger, moses, nile, one, pot, prints, pylon, pyramid, quad, rod, rope, say, seated, shape, snapPalm, staff, stink, storm, throne, tongue } = P;
  const near = (x, half, m = 60) => Math.abs(x - 200) < half + m;
  const field = (k, c = '#2f3a34') => { day(k); far(128, 0.7); earth(138, c, SAND, 0.55); };
  const veil = (a, x0 = L - 300, x1 = R + 300, y0 = 60) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, y0 - 60, 0, 300); q.addColorStop(0, `rgba(30,18,44,${0.9 * a})`); q.addColorStop(0.55, `rgba(34,20,48,${0.6 * a})`); q.addColorStop(1, `rgba(34,20,48,${0.25 * a})`); g.fillStyle = q; g.fillRect(x0, -400, x1 - x0, 1100); };
  const bend = (E, y) => E + Math.sin(y * 0.016 + 0.6) * 13;
  /** 只画界线左边 */
  const west = (E, f) => { g.save(); g.beginPath(); g.moveTo(L - 300, -500); for (let y = -500; y <= 700; y += 10) g.lineTo(bend(E, y), y); g.lineTo(L - 300, 700); g.closePath(); g.clip(); f(); g.restore(); };
  /** 分开埃及与歌珊的那道光：顺着地势弯弯地升起来 */
  const edge = (E, k, now) => { if (k <= 0.01) return; for (let m = 0; m < 5; m++) { g.beginPath(); for (let y = 330; y >= lerp(330, -130, k); y -= 8) g.lineTo(bend(E, y) + Math.sin(y * 0.05 + now * 0.5 + m) * 1.5, y); ink(m > 2 ? CORE : GOLD, [0.07, 0.1, 0.14, 0.2, 0.42][m], [52, 36, 22, 11, 3][m]); } };
  /** 宫前的柱廊：柱子中间看得见外面的天 */
  const porch = (now, half, a, ice) => { sky(0.5); far(168, 0.7); earth(176, '#2a2636', PALE, 0.5); pyramid(330, 178, 0.5); house(70, 184, 46, 32, 0.5); house(196, 186, 46, 32, 0.4); storm(now, a, (1 - a) * 200); fires([[158, 182], [330, 184], [-60, 184], [520, 184]], now, 44, a, 0.8); hail(now, half, a, { n: 90, y0: 176, y1: 200 }); if (ice) drift(0.5, half, { clip: (x, y) => y < 200 }); g.fillStyle = '#25223a'; g.fillRect(L - 300, 202, R - L + 600, 600); seg(L, 202, R, 202, GOLD, 0.8, 1.4); for (let n = 1; n < 7; n++) seg(L, 202 + n * n * 3, R, 202 + n * n * 3, GOLD, 0.2, 0.7); for (let n = -20; n <= 20; n++) seg(200 + n * 26, 202, 200 + n * 60, 326, GOLD, 0.16, 0.7); for (let n = -4; n < 6; n++) column(-22 + n * 148 - (n > 0 ? 0 : 0), 206, 174, 30); box(L - 300, 14, R - L + 600, 18, '#33385c', GOLD, 0.95, 1.3); for (let x = L; x < R; x += 9) seg(x, 16, x, 30, Math.round((x - L) / 9) % 3 ? GOLD : '110,190,190', 0.5, 1.6); g.fillStyle = '#0a0e1e'; g.fillRect(L - 300, -400, R - L + 600, 414); };
  /** 牲口棚：泥砖墙，正面敞着，里面点了灯。底边中间在 (x, y)，约 190 宽 */
  const stable = (x, y, k, inside) => K.at(x, y, 0, () => { g.scale(k, k); box(-95, -84, 190, 84, '#4a3a44', SAND, 1, 1.6); for (let r = 0; r < 10; r++) { seg(-95, -78 + r * 8.4, 95, -78 + r * 8.4, MUD, 0.4, 0.7); for (let q = -88 + (r % 2) * 8; q < 95; q += 16) seg(q, -84 + r * 8.4, q, -78 + r * 8.4, MUD, 0.35, 0.7); } box(-101, -92, 202, 9, '#5a4a50', SAND, 1, 1.4); const q = g.createLinearGradient(0, -66, 0, 0); q.addColorStop(0, '#5a3c26'); q.addColorStop(1, '#a8743c'); box(-72, -66, 144, 66, q, GOLD, 1, 1.6); g.save(); g.beginPath(); g.rect(-72, -66, 144, 66); g.clip(); for (let n = 0; n < 40; n++) seg(-70 + n * 3.6, -1 - RND[n] * 5, -62 + n * 3.6, -1 - RND[n + 50] * 5, STRAW, 0.9, 1.1); shape([[-72, 0], [-66, -34, -44, -36], [-30, -30, -22, 0]]); g.closePath(); fill('#8a6a30'); ink(STRAW, 1, 1.2); for (let n = 0; n < 9; n++) seg(-62 + n * 4, -4, -60 + n * 3.4, -26 + Math.abs(n - 4) * 3, STRAW, 0.7, 1); inside?.(); g.restore(); box(-78, -73, 156, 8, '#6a4a30', WOOD, 1, 1.2); });

  return {
    tell({ s, now }) {
      // 法老坐在宫里，心外面的石头又厚了；摩西和亚伦从左边走进来说话
      const k = ramp(s, 0.2, 3.4); hall(now, { lit: 0.9 }); seated(312, 206, 1.15, 1.1, 1, now, 3); for (const x of [392, 412, 432]) foe(x, 214 + (x % 3) * 4, 1, 4); moses(lerp(-10, 134, k), 224, 2); aaron(lerp(-60, 82, k), 232, 1.7, now); prints((t) => [lerp(-40, lerp(-10, 128, k), t), 246], 1, GOLD, 1.2, 0.09); if (k > 0.9) say(148, 212, -0.42, now, GOLD, ramp(s, 3.2, 4.2), 74, 18, 0.4);
    },
    herds({ s, now, half }) {
      // 田野里马、驴、骆驼、牛、羊正在吃草；一片暗影从天上压下来，落到它们背上
      const k = ramp(s, 1.2, 6.2); field(0.65 - 0.3 * k); pylon(-60, 152, 0.5); palm(330, 150, 44, 0.85); palm(16, 152, 42, 0.8); palm(520, 154, 50, 0.8); for (const [x, y] of [[84, 150], [210, 148], [410, 152]]) house(x, y, 40, 28, 0.7); for (const [n, x, y, z, d] of HERD) if (near(x, half)) beast(n, x, y, z, d, n === 'horse' ? 0.2 : now * 0.6 + x); foe(222, 214, 1, 5); foe(8, 214, 1, 5); foe(392, 246, 1, 5);
      const Y = lerp(-60, 212, k); { const q = g.createLinearGradient(0, Y - 150, 0, Y + 26); q.addColorStop(0, 'rgba(24,12,36,0.7)'); q.addColorStop(0.7, 'rgba(38,18,50,0.66)'); q.addColorStop(1, 'rgba(38,18,50,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, Y + 526); } for (let n = 0; n < 34; n++) { const x = L + n * 37 + RND[n] * 20, h = 60 + RND[n + 40] * 60, w = Math.sin(now * 0.6 + n) * 6; if (!near(x, half)) continue; g.beginPath(); g.moveTo(x, Y - h); g.bezierCurveTo(x + w, Y - h * 0.6, x - w, Y - h * 0.3, x + w * 0.6, Y + 8 + RND[n + 80] * 20); ink('150,104,176', 0.42 * cl(k * 3), 1.6); }
    },
    apart({ s, now, half }) {
      // 左边埃及的牲畜在暗影里；右边歌珊的牲畜在亮处；一道光立在中间，暗影推到那里就停
      const k = ramp(s, 0.4, 4.6), E = 194; field(0.5); g.fillStyle = '#2c5244'; shape([[E, 138], [E + 14, 210, E - 6, 330], [E - 6, 700], [R + 300, 700], [R + 300, 138]]); g.closePath(); g.fill(); for (let n = 0; n < 12; n++) { g.beginPath(); for (let x = E + 12; x <= R; x += 14) g.lineTo(x, 143 + n * n + Math.sin(x * 0.03 + n) * 1.5); ink(REED, 0.4, 0.8); } pylon(56, 156, 0.54); house(120, 154, 40, 28, 0.4); for (const x of [228, 292, 350, 440, 520]) house(x, 152 + (x % 3) * 2, 40, 28, 1); palm(276, 152, 42, 0.95); palm(410, 154, 46, 0.95);
      for (const [n, x, y, z, d] of [['ox', 50, 196, 0.72, 1], ['donkey', 134, 200, 0.7, 1], ['sheep', 34, 244, 0.86, 1], ['camel', 104, 254, 0.66, 1], ['ox', -70, 230, 0.8, 1], ['horse', -160, 240, 0.8, 1], ['sheep', 160, 246, 0.8, -1]]) if (near(x, half)) beast(n, x, y, z, d, n === 'horse' ? 0.2 : now * 0.5 + x); west(E, () => veil(0.85 * k));
      for (const [n, x, y, z, d] of [['ox', 258, 200, 0.72, 1], ['donkey', 342, 198, 0.72, -1], ['sheep', 236, 246, 0.86, 1], ['sheep', 292, 254, 0.9, -1], ['ox', 366, 250, 0.84, -1], ['sheep', 440, 240, 0.86, 1], ['ox', 520, 236, 0.8, -1]]) if (near(x, half)) beast(n, x, y, z, d, now * 0.6 + x); for (const [x, y] of [[300, 204], [218, 214], [404, 210], [326, 236]]) folk(x, y, 1, 4.6); glow(330, 190, 200, 0.4 * k, GOLD); edge(E, k, now);
    },
    morrow({ s, now, half }) {
      // 今天的太阳从西边落下去，月亮走过，明天的太阳从东边升起；牲畜一直站在槽边
      const T = cl(s / 7.2), a = cl(T / 0.34), b = cl((T - 0.3) / 0.36), c = cl((T - 0.66) / 0.34), light0 = Math.max(1 - a, c); sky(1 - 0.7 * light0); dawn(0.75 * light0); fade(1 - ramp(a, 0.7, 1), () => disc(lerp(118, 44, a), lerp(74, 150, a))); if (b > 0 && b < 1) moon(lerp(90, 320, b), 104 - Math.sin(Math.PI * b) * 50, Math.sin(Math.PI * b), 0); fade(ramp(c, 0, 0.3), () => disc(lerp(362, 312, c), lerp(158, 72, c))); far(150, 0.9); earth(158, '#2f3a34', SAND, 0.6); for (const x of [-160, -80, 470, 560]) house(x, 176, 44, 32, 1 - light0 * 0.8); house(20, 174, 44, 32, 1 - light0 * 0.8); palm(84, 176, 50, 0.85); palm(400, 178, 50, 0.85);
      manger(200, 236, 1.2); for (const [n, x, y, z, d] of [['ox', 118, 226, 0.9, 1], ['donkey', 284, 226, 0.92, -1], ['sheep', 156, 262, 0.9, 1], ['sheep', 246, 262, 0.9, -1], ['camel', 356, 222, 0.7, -1], ['ox', -40, 232, 0.86, 1], ['horse', 470, 234, 0.86, -1]]) if (near(x, half)) beast(n, x, y, z, d, n === 'horse' ? 0.2 : now * 0.4 + x); g.fillStyle = `rgba(8,12,30,${0.42 * (1 - light0)})`; g.fillRect(L - 300, 158, R - L + 600, 600);
    },
    fallen({ s, now, half }) {
      // 天亮了：牲畜一头接一头伏倒在地，不动了；食槽翻了，缰绳散在一边
      field(0.6, '#39383a'); pylon(-60, 152, 0.5); palm(330, 150, 44, 0.8); for (const [x, y] of [[84, 150], [210, 148], [410, 152]]) house(x, y, 40, 28, 0.35); HERD.forEach(([n, x, y, z, d], m) => { if (!near(x, half)) return; const u = ramp(s, 0.4 + ((m * 5) % 13) * 0.36, 1.5 + ((m * 5) % 13) * 0.36), Z = n === 'camel' ? z * 1.06 : z; if (u < 1) K.at(x, y, 0, () => { g.scale(1, 1 - 0.5 * u); beast(n, 0, 0, z, d, n === 'horse' ? 0.2 : x, 1 - u); }); if (u > 0) down(n, x, y, Z, d, u); }); manger(224, 224, 0.9, ramp(s, 2, 3)); rope(116, 218, 0.9); rope(330, 226, 0.9, -1); rope(70, 262, 1); for (const [x, y] of [[222, 176], [20, 178], [390, 180]]) foe(x, y, 1, 4.6); veil(0.35);
    },
    inspect({ s, now, half }) {
      // 法老派的人沿着路走进歌珊，在牛、驴、羊中间一头一头地看：全都站着
      const k = ramp(s, 0.2, 6), Q = P.curve([-60, 212], [90, 260], [180, 196], [318, 232]); day(0.7); far(128, 0.8); earth(138, '#2c5244', REED, 0.7); for (const [x, y] of [[-150, 158], [-70, 156], [180, 154], [240, 158], [304, 154], [420, 158], [500, 156]]) house(x, y, 42, 30, 1); palm(156, 156, 46, 0.95); palm(364, 158, 50, 0.95); disc(98, 70);
      for (const [n, x, y, z, d] of [['ox', 92, 204, 0.84, 1], ['donkey', 200, 200, 0.82, 1], ['ox', 306, 202, 0.86, -1], ['sheep', 128, 256, 0.95, 1], ['sheep', 206, 262, 0.95, -1], ['sheep', 270, 256, 0.95, 1], ['ox', 372, 258, 0.9, -1], ['ox', -60, 256, 0.9, 1], ['donkey', 470, 214, 0.86, -1], ['sheep', 520, 256, 0.9, -1], ['sheep', 26, 250, 0.9, 1]]) if (near(x, half)) beast(n, x, y, z, d, now * 0.6 + x); for (const [x, y] of [[250, 176], [150, 178], [348, 180], [44, 182], [440, 182]]) folk(x, y, 1, 4.8); { g.beginPath(); for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = Q(t); g.lineTo(x, y); } ink(SAND, 0.3, 15); } prints(Q, k, '246,130,100', 1.7, 0.04); for (const t of [0.09, 0]) { const [x, y] = Q(cl(k - t)); foe(x, y - 4, 1, 9 - t * 25); }
    },
    heart({ s, now, p }) { heart(s, now, p.hard, 3); },
    kiln({ s, now }) {
      // 陶工的窑：炉口的火快灭了，底下一大堆灰；摩西和亚伦走过来，各捧起满满一捧
      const k = ramp(s, 0.2, 2.6), c = ramp(s, 2.8, 5.8); day(0.3); far(150, 0.7); earth(160, '#3a2f3a', SAND, 0.6); house(-140, 178, 46, 32, 0.6); house(470, 178, 46, 32, 0.6); palm(-40, 176, 50, 0.8); palm(410, 178, 50, 0.8); glow(236, 190, 170, 0.35);
      shape([[176, 226], [180, 150, 200, 84], [272, 84], [292, 150, 296, 226]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1.7); g.save(); g.clip(); for (let r = 0; r < 15; r++) { g.beginPath(); g.ellipse(236, 90 + r * 10, 62, 7, 0, 0, Math.PI); ink(MUD, 0.65, 0.9); } g.restore(); ell(236, 84, 36, 8); fill('#1c1016'); ink(SAND, 1, 1.5); for (let n = 0; n < 3; n++) tongue(222 + n * 14, 86, 14 + Math.sin(now * 5 + n) * 3, 7, now * 3 + n, 0.8); for (let n = 0; n < 5; n++) { const t = (now * 0.1 + n / 5) % 1; ell(238 + Math.sin(t * 5 + n) * 12 + t * 16, 72 - t * 80, 6 + t * 16, 4 + t * 9); fill(`rgba(150,146,166,${0.2 * Math.sin(Math.PI * t)})`); }
      shape([[210, 226], [214, 192], [230, 187, 246, 190], [258, 192, 262, 226]]); g.closePath(); fill('#140a0e'); ink(SAND, 1, 1.6); glow(236, 216, 40, 0.9, FIRE); for (let n = 0; n < 12; n++) { ell(218 + n * 3.4, 220 - RND[n] * 8, 3, 2.2); fill(`rgba(240,${110 + (n % 3) * 30},60,${0.6 + 0.3 * Math.sin(now * 2 + n)})`); }
      shape([[150, 252], [180, 246, 206, 226], [236, 212, 262, 228], [286, 246, 318, 252], [236, 262, 150, 252]]); g.closePath(); fill('#6c6a7c'); ink('190,188,206', 1, 1.3); for (let n = 0; n < 60; n++) { const u = RND[n + 60], x = 176 + u * 118, y = 250 - Math.sin(u * Math.PI) * 24 * RND[n + 130]; ell(x, y, 1.6, 1); fill(n % 3 ? 'rgba(206,204,220,0.8)' : 'rgba(40,38,52,0.9)'); } for (const [x, h] of [[330, 30], [352, 24], [342, 18]]) pot(x, 216 + (x % 5) * 3, h);
      const take = (x, y, r) => { if (c <= 0) return; shape([[x - r, y], [x - r * 0.7, y - r * c, x, y - r * 1.15 * c], [x + r * 0.7, y - r * c, x + r, y], [x, y + r * 0.6, x - r, y]]); g.closePath(); fill('#7c7a8e'); ink('214,212,228', 1, 1.2); for (let n = 0; n < 7; n++) { const t = (now * 0.5 + n / 7) % 1; ell(x - r + ((n * 0.618) % 1) * 2 * r, y + 4 + t * 26, 1.3, 1.3); fill(`rgba(200,198,214,${(1 - t) * c})`); } }; const mx = lerp(40, 148, k), ax = lerp(400, 316, k), up = c * 12; moses(mx - 14, 236 - up, 2); one(ax + 8, 240 - up, AARON, 8.4, 1, now); take(mx + 12, 232 - up, 15); take(ax - 16, 236 - up, 14);
    },
    fling({ s, now }) {
      // 在法老眼前，摩西把灰朝天扬起来：一股灰冲上去，在高处散开
      const k = ramp(s, 1, 6); day(0.4); far(150, 0.7); earth(160, '#33293a', SAND, 0.6); pylon(362, 186, 0.86); king(330, 200, 1.35, 1, now, 3); for (const x of [272, 286, 376, 392]) foe(x, 208 + (x % 5), 1, 4); palm(-60, 178, 54, 0.8); palm(40, 176, 46, 0.8); moses(130, 222, 2.2); aaron(78, 232, 1.8, now); if (k < 0.12) { shape([[142, 214], [148, 202, 156, 202], [166, 202, 172, 214], [156, 222, 142, 214]]); g.closePath(); fill('#7c7a8e'); ink('214,212,228', 1, 1.2); }
      for (let n = 0; n < 60; n++) { const t = cl(k * 1.3) * (0.04 + RND[n] ** 0.7 * 0.96), r = (5 + 24 * t) * cl(t * 5); if (r < 0.6) continue; const X = 156 + (RND[n + 80] - 0.42) * 300 * t * t, Y = 208 - Math.sin(t * Math.PI * 0.62) * (110 + RND[n + 160] * 70); ell(X, Y, r * 1.3, r * 0.8); fill(`rgba(168,166,186,${0.17 * (1 - t * 0.4)})`); } for (let n = 0; n < 240; n++) { const t = cl(k * 1.3) * RND[n + 200] ** 0.7; if (t <= 0) continue; const X = 156 + (RND[n + 440] - 0.42) * 330 * t * t + Math.sin(now + n) * 3, Y = 208 - Math.sin(t * Math.PI * 0.62) * (90 + RND[n + 680] * 110); ell(X, Y, 1.5, 1.2); fill(n % 4 ? 'rgba(214,212,228,0.85)' : 'rgba(246,170,110,0.9)'); }
    },
    boils({ s, now, half }) {
      // 细尘飘满全地，慢慢落下；落到谁身上，谁的光就暗下去，发灰、带斑
      const k = ramp(s, 0.3, 6); field(0.45 - 0.2 * k, '#3a3438'); nile(144, 160, now); pylon(60, 172, 0.6); for (const [x, y] of [[-160, 172], [-80, 174], [140, 170], [214, 172], [286, 170], [440, 172], [520, 170]]) house(x, y, 44, 32, 0.7); palm(350, 174, 48, 0.8);
      for (let n = 0; n < 34; n++) { const x = -250 + ((n * 0.618) % 1) * 900, y = 186 + RND[n] * 68, q = ramp(k, RND[n + 40] * 0.6 + 0.1, RND[n + 40] * 0.6 + 0.4); if (!near(x, half) || (x > 60 && x < 330 && y > 204 && y < 246)) continue; K.light(x, y, 5, q > 0.5 ? '146,96,96' : '226,104,80', 1 - 0.45 * q); if (q > 0.3) for (let m = 0; m < 4; m++) { ell(x + (RND[n + m * 9] - 0.5) * 7, y + (RND[n + m * 7 + 5] - 0.5) * 7, 1.1, 1.1); fill(`rgba(48,26,38,${q})`); } }
      const d = ramp(k, 0.35, 0.85); beast('ox', 128, 246, 0.95, 1, 0, 1 - 0.55 * d); beast('donkey', 262, 244, 0.95, -1, 0, 1 - 0.5 * d); g.fillStyle = `rgba(30,22,36,${0.3 * k})`; g.fillRect(L - 300, 160, R - L + 600, 600);
      for (let n = 0; n < 22; n++) { const x = L + ((n * 0.618) % 1) * (R - L) + Math.sin(now * 0.2 + n) * 20; ell(x, lerp(-30, 40 + (n % 5) * 34, k), 90, 16); fill('rgba(168,166,186,0.075)'); } for (let n = 0; n < 340; n++) { const x = L + RND[n + 500] * (R - L) + Math.sin(now * 0.7 + n) * 6, t = (now * 0.05 + RND[n + 850 - (n > 340 ? 400 : 0)]) % 1, y = -40 + t * 310; if (!near(x, half) || y > lerp(20, 280, k)) continue; ell(x, y, 1.7, 1.2, 0.5); fill('rgba(168,164,176,0.7)'); }
    },
    mages({ s, now }) {
      // 术士一个个往后缩、矮下去，手杖掉在地上，光又暗又有斑；摩西还站在那里
      hall(now, { base: 192, top: 20, w: 28, lit: 0.8 }); king(204, 166, 1.1, 1, now, 3); moses(92, 212, 2.4); one(44, 226, AARON, 8, 1, now); [[214, 214], [254, 226], [298, 212], [338, 228]].forEach(([x, y], n) => { const u = ramp(s, 0.6 + n * 0.8, 2.6 + n * 0.8), X = x + 34 * u, Y = y + 22 * u; rod(lerp(x - 9, x - 26, u), lerp(y - 12, y + 24, u), lerp(-1.35, 0.1 + n * 0.12, u), 46, EGY); K.light(X, Y, lerp(7.4, 6, u), u > 0.5 ? '150,96,96' : '226,104,80', 1 - 0.3 * u); for (let m = 0; m < 6; m++) { ell(X + (RND[n * 8 + m] - 0.5) * 11, Y + (RND[n * 8 + m + 50] - 0.5) * 10, 1.5, 1.4); fill(`rgba(48,26,38,${u})`); } }); for (let n = 0; n < 90; n++) { const t = (now * 0.06 + RND[n + 100]) % 1; ell(140 + RND[n + 200] * 270 + Math.sin(now + n) * 5, 40 + t * 210, 1.3, 1.1); fill(`rgba(214,212,228,${0.7 * Math.sin(Math.PI * t)})`); }
    },
    aimed({ s, now }) {
      // 清早：青蛙、苍蝇、蚊虫、冰块、火，从那团光里一齐飞出来，全朝法老的心冲过去
      const k = ramp(s, 0.6, 2.4); sky(0.6); dawn(0.45); far(156, 0.7); earth(166, '#33293a', SAND, 0.6); pylon(-60, 184, 0.8); palm(470, 182, 54, 0.8); disc(352, 142); king(284, 186, 2, 1, now, 3); moses(150, 232, 1.9); aaron(106, 240, 1.6, now); holy(52, 92, 1.1, now); for (const x of [364, 384, 404]) foe(x, 226, 1, 4.4);
      const Q = P.curve([62, 84], [130, 10], [230, 60], [282, 170]); for (let n = 0; n < 30; n++) { const t = s < 7.4 ? (s - 0.5 - n * 0.16) / 2.2 : ((n * 0.0331 + now * 0.16) % 1), u = s < 7.4 ? (t > 1 ? t % 1 : t) : t; if (u <= 0 || u >= 0.93) continue; const [x, y] = Q(u), X = x + (RND[n] - 0.5) * 44 * (1 - u * 0.6), Y = y + (RND[n + 40] - 0.5) * 44 * (1 - u * 0.6), a = Math.min(1, u * 8, (0.93 - u) * 9), m = n % 5; if (m === 0) frog(X, Y + 8, 0.72, 1, 1, 0, a); else if (m === 1) fly(X, Y, 1.25, 0.6, now, a); else if (m === 2) lump(X, Y, 6, n + now * 2, a); else if (m === 3) { glow(X, Y, 26, 0.6 * a, FIRE); for (const d of [-1, 0, 1]) tongue(X + d * 7, Y + 10, 24 - Math.abs(d) * 8, 8, now * 4 + n + d, a); } else gnats(X, Y, 14, 12, 12, now, a, n * 9); } glow(284, 176, 90, 0.35 * k * (0.7 + 0.3 * Math.sin(now * 2)), FIRE);
    },
    name({ s, now }) {
      // 从埃及往外，光一圈圈漫过平原和一道道山，远处的村子、帐篷一处处亮起来
      const k = ramp(s, 0.6, 6.8), far0 = (x, y) => cl((k * 560 - Math.hypot(x - 90, (y - 236) * 2.1)) / 70); sky(1); const ridge = (y, h, c, sd) => { const pts = [[L, y + 60]]; for (let x = L; x <= R; x += 10) pts.push([x, y - h * (0.5 + 0.3 * Math.sin(x * 0.013 + sd) + 0.2 * Math.sin(x * 0.031 + sd * 2))]); pts.push([R, y + 60]); path(pts); g.closePath(); fill(c); ink(PALE, 0.6, 1.1); }; ridge(116, 34, '#1b2648', 1); ridge(150, 28, '#1f2b4c', 3); ridge(184, 22, '#253050', 5); earth(202, '#2b2a40', SAND, 0.5); g.save(); g.globalCompositeOperation = 'lighter'; for (let m = 0; m < 2; m++) { const r = Math.max(4, k * 600 - m * 90); g.save(); g.translate(90, 226); g.scale(1, 0.48); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${GOLD},0.16)`); q.addColorStop(0.86, `rgba(${GOLD},0.1)`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); } g.restore();
      pyramid(20, 218, 0.4); pylon(90, 226, 0.62); king(90, 222, 0.62, 1, now, 3); moses(140, 232, 1.4); for (const [x, y, z, v] of [[196, 214, 0.8, 0], [250, 232, 0.95, 1], [330, 222, 0.9, 0], [212, 172, 0.55, 1], [290, 176, 0.6, 0], [370, 168, 0.55, 1], [160, 138, 0.4, 0], [246, 134, 0.42, 1], [330, 138, 0.42, 0], [200, 104, 0.3, 1], [290, 100, 0.3, 0], [376, 106, 0.32, 1], [-80, 214, 0.8, 0], [-180, 176, 0.6, 1], [450, 220, 0.9, 1], [540, 172, 0.6, 0], [610, 224, 0.9, 0]]) { const a = far0(x, y); if (v) longTent(x, y, z * 0.9, a, 0.55 + 0.45 * a); else for (const d of [-26, 0, 24]) house(x + d * z, y + (d ? 0 : 5) * z, 24 * z, 18 * z, a); glow(x, y - 8 * z, 46 * z, 0.75 * a, GOLD); }
    },
    lofty({ s, now }) {
      // 法老脚下的石台一级一级加高，他越升越高；底下的以色列人还背着砖
      const k = ramp(s, 0.4, 6); day(0.35); far(200, 0.6); earth(208, '#33293a', SAND, 0.6); palm(-70, 214, 60, 0.8); palm(480, 214, 60, 0.8); const N = 7, H = 17, top = 232 - H * N * k; g.save(); path([[L, -400], [R, -400], [R, 233], [L, 233]]); g.clip(); quad([[152, top], [248, top], [262, top + 124], [138, top + 124]], '#3f4467', GOLD, 1, 1.6); for (let r = 1; r < 8; r++) { const y = top + r * 15.5, w = 48 + r * 1.75; seg(200 - w, y, 200 + w, y, GOLD, 0.45, 0.8); for (let q = -3; q <= 3; q++) seg(200 + q * 15 + (r % 2) * 7, y - 15.5, 200 + q * 15 + (r % 2) * 7, y, GOLD, 0.25, 0.7); } quad([[150, top], [142, top - 12], [258, top - 12], [250, top]], '#515680', GOLD, 1, 1.5); for (let q = -9; q <= 9; q++) seg(200 + q * 5.6, top - 1, 200 + q * 6, top - 11, GOLD, 0.6, 0.8); g.restore(); king(200, top - 32, 1.05, 1, now, 3);
      for (let n = 0; n < 44; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (104 + RND[n] * 190), y = 224 + RND[n + 50] * 40; folk(x, y, 1, 3.8); if (n % 3 === 0) box(x - 6, y - 12, 13, 6.5, '#6a4a3a', SAND, 1, 0.9); } moses(120, 252, 1.8); say(130, 236, -0.95, now, GOLD, 1, 60, 16, 0.35);
    },
    gather({ s, now }) {
      // 太阳还照着金字塔和河；两边的乌云合过来，把它盖住
      const k = ramp(s, 0.4, 6); day(0.75 - 0.6 * k); disc(214, 66); far(158, 0.7); earth(166, '#3a2f3a', SAND, 0.6); pyramid(110, 180, 0.72); pyramid(222, 182, 0.96); pyramid(330, 178, 0.6); nile(196, 236, now); P.reedBoat(150, 218, 0.8, now); for (const [x, y] of [[-150, 188], [-70, 190], [26, 190], [430, 190], [520, 188]]) house(x, y, 42, 30, 0.7); for (let n = 0; n < 14; n++) foe(-60 + n * 40, 250 + (n % 3) * 6, 1, 3.8); storm(now, 1, lerp(560, 0, k), lerp(-10, 26, k)); g.fillStyle = `rgba(8,10,26,${0.35 * k})`; g.fillRect(L - 300, 80, R - L + 600, 700);
    },
    shelter({ s, now, half }) {
      // 牛、驴、羊和赶牲口的人快步往棚里走，棚里点着灯；乌云压在屋顶上
      day(0.2); far(166, 0.6); earth(176, '#3a343a', SAND, 0.6); palm(-90, 188, 56, 0.8); palm(30, 186, 50, 0.8); storm(now, 1, 0, 6); const go = (n) => cl((s - 0.2 - n * 0.55) / 3.6), T = [['ox', 0.66, 40], ['donkey', 0.7, -30], ['sheep', 0.75, 62], ['ox', 0.66, -4], ['sheep', 0.75, -50], ['sheep', 0.72, 18]]; const pos = (n) => [lerp(-90 - n * 14, 276 + T[n][2], go(n)), 238 + (n % 3) * 5]; stable(276, 246, 1.05); T.forEach(([kind, z], n) => { const [x, y] = pos(n); beast(kind, x, y, z, 1, go(n) < 1 ? s * 7 + n : now * 0.5 + n); }); [[0, 226], [1, 224], [3, 230]].forEach(([n, y], m) => foe(lerp(-120, 214 + m * 58, cl((s - 0.4 - m * 0.7) / 4)), y + 18, 1, 5.6)); foe(362, 250, 1, 6); for (const [x, y] of [[-200, 200], [470, 196], [560, 200]]) house(x, y, 50, 36, 1); glow(276, 220, 120, 0.25 * ramp(s, 2, 6), GOLD);
    },
    stay({ s, now, half }) {
      // 另一户：主人在门口待着不动，牛羊和奴仆还散在空旷的田里；风起来了，云的影子一路盖过去
      const k = ramp(s, 0.6, 6); day(0.3); far(136, 0.7); earth(146, '#3f4a34', SAND, 0.6); home(70, 178, 0.86, { lit: 0.8 }); foe(70, 170, 1, 6); palm(140, 170, 46, 0.8); palm(500, 172, 50, 0.8); for (let n = 0; n < 70; n++) { const x = L + n * 18 + RND[n] * 9, y = 180 + RND[n + 80] * 22; if (near(x, half)) crop('barley', x, y, 24, now * 2.5, 0, 1, 0.85); } for (const [n, x, y, z, d] of [['ox', 190, 226, 0.86, 1], ['sheep', 268, 222, 0.9, -1], ['donkey', 330, 234, 0.88, -1], ['sheep', 128, 254, 0.95, 1], ['sheep', 240, 262, 0.95, 1], ['ox', -60, 236, 0.86, 1], ['ox', 480, 236, 0.86, -1]]) if (near(x, half)) beast(n, x, y, z, d, now * 0.4 + x); for (const [x, y] of [[298, 206], [160, 206], [228, 236], [370, 252], [60, 236]]) foe(x, y, 1, 5); const X = lerp(-560, 160, k); g.fillStyle = 'rgba(8,10,26,0.5)'; ell(X, 214, 620, 90); g.fill(); storm(now, 1, lerp(420, 0, k), lerp(0, 24, k)); for (let n = 0; n < 12; n++) { const t = (now * 0.4 + n / 12) % 1, x = -200 + ((n * 0.618) % 1) * 700 + t * 130, y = 90 + (n % 6) * 24; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 34, y - 5, x + 68, y + 1); ink(LAMP, 0.4 * Math.sin(Math.PI * t) * k, 1.2); }
    },
    lift({ s, now }) {
      // 近看：摩西把手里的杖高高举向天，杖头对着的云亮了
      const k = ramp(s, 0.4, 3.4), b = ramp(s, 3, 6); day(0.15); far(216, 0.6); earth(224, '#33293a', SAND, 0.6); pylon(-20, 236, 0.9); palm(420, 234, 66, 0.8); storm(now, 1, 0, 14, b); glow(214, 40, 170, 0.8 * b, FIRE); glow(214, 40, 66, 0.7 * b, CORE); K.at(200, 204, 0, () => { const y = lerp(0, -34, k); staff(-7 * 3 * (1 - k) + 0, y - 4 * 3, 3.3, lerp(0.05, 0.04, k)); }); one(200, 214, GOLD, 13, 1, now); one(118, 236, AARON, 9, 1, now); for (let n = 0; n < 9; n++) { const t = (now * 0.35 + n / 9) % 1; tongue(214 + Math.sin(n * 2.4) * 15 * t, lerp(110, 52, t), 12, 5, now * 4 + n, b * Math.sin(Math.PI * t) * 0.8); }
    },
    hail({ s, now, half }) {
      // 冰雹砸在村子上，弹起来，越积越厚；冰雹当中，火一次次落到地上
      const k = ramp(s, 0.2, 1.6); day(0.1); far(150, 0.6); earth(160, '#2c2a3c', SAND, 0.5); pylon(66, 184, 0.78); for (const [x, y] of [[-190, 180], [-110, 184], [150, 180], [212, 186], [276, 180], [340, 188], [450, 184], [540, 180]]) house(x, y, 50, 36, 0.45); drift(ramp(s, 1, 8) * 0.95, half); storm(now, 1, 0, 8, 0.25); fires([[186, 214], [312, 206], [96, 232], [-90, 220], [470, 216], [250, 246], [600, 230]], now, 46, k, 1.1); hail(now, half, k, { n: 190 });
    },
    smash({ s, now, half }) {
      // 田里的树一棵棵被打断，倒下去；庄稼倒平了，牲畜伏在地上
      day(0.12); far(136, 0.6); earth(146, '#363c34', SAND, 0.5); storm(now, 1, 0, 4); for (let n = 0; n < 60; n++) { const x = L + n * 21 + RND[n] * 10; if (near(x, half)) crop('barley', x, 166 + RND[n + 70] * 14, 22, now, ramp(s, 0.6 + RND[n + 140] * 4, 1.4 + RND[n + 140] * 4), n % 2 ? 1 : -1, 0.85); } fig(262, 226, 1.35, ramp(s, 1, 5)); const B = (a) => ramp(s, a, a + 1.5); snapPalm(66, 206, 84, B(0.8), -1); snapPalm(158, 228, 96, B(2.6), 1); snapPalm(366, 212, 82, B(3.6), 1); snapPalm(-80, 216, 88, B(1.6), 1); snapPalm(480, 220, 90, B(2), -1); snapPalm(600, 212, 80, B(3), 1); if (near(-150, half)) down('ox', -170, 246, 0.9); down('sheep', 60, 252, 0.95); down('ox', 330, 262, 0.8, -1); drift(ramp(s, 0, 7) * 0.6, half); hail(now, half, 1, { n: 150 }); fires([[212, 188], [-20, 200], [420, 196]], now, 44, 0.9, 0.9);
    },
    goshen({ s, now, half }) {
      // 冰雹和火到歌珊的边上就停了：右边天是晴的，有星，家家点着灯，羊卧在门前
      const k = ramp(s, 0.2, 4), E = 168; sky(1); far(150, 0.7); earth(160, '#2b2a3a', SAND, 0.5); g.fillStyle = '#25483f'; shape([[E, 160], [E + 18, 220, E - 4, 320], [E - 4, 700], [R + 300, 700], [R + 300, 160]]); g.closePath(); g.fill(); for (let n = 0; n < 11; n++) { g.beginPath(); for (let x = E + 14; x <= R; x += 14) g.lineTo(x, 165 + n * n + Math.sin(x * 0.03 + n) * 1.5); ink(REED, 0.4, 0.8); } moon(318, 58, 1, 0);
      pylon(56, 182, 0.7); house(-120, 182, 46, 32, 0.3); house(116, 184, 40, 30, 0.3); west(E, () => storm(now, 1, 0, 10, 0.2)); drift(0.75, half, { clip: (x) => x < E - 8 }); fires([[88, 212], [20, 200], [-110, 216]], now, 46, 1, 1); hail(now, half, 1, { n: 170, clip: (x) => x < E - 14 });
      for (const [x, y] of [[214, 186], [272, 180], [332, 188], [430, 184], [510, 188]]) { glow(x + 24, y - 12, 60, 0.6 * k, GOLD); house(x, y, 50, 36, 1); } palm(386, 186, 52, 0.95); for (const [x, y, d] of [[232, 240, 1], [286, 256, -1], [344, 236, 1], [440, 246, -1]]) beast('sheep', x, y, 0.86, d, now * 0.4 + x); for (let n = 0; n < 16; n++) folk(204 + RND[n + 20] * 300, 200 + RND[n + 44] * 18, 1, 4); edge(E, k, now);
    },
    sorry({ s, now, half }) {
      // 宫前廊下，外面还在下冰雹；法老心外面的石头一块块松开，他低下来，朝摩西和亚伦说话
      const k = ramp(s, 1.2, 5); porch(now, half, 1, 1); king(282, lerp(186, 206, k), 1.8, lerp(1, 0.32, k), now, 3); for (const x of [312, 334]) foe(x, 252, 1, 4.6); const w = ramp(s, 0, 2.4); moses(lerp(-30, 116, w), 230, 2); aaron(lerp(-80, 66, w), 238, 1.7, now); say(256, 214, 2.96, now, EGY, ramp(s, 3, 4.4), 84, 18, 0.35);
    },
    allow({ s, now, half }) {
      // 塔门的两扇门慢慢打开，一条亮路从门里一直铺出来；法老松着石头站在门边
      const d = ramp(s, 0.6, 4.4), r = ramp(s, 2.6, 6.6); sky(0.6); far(176, 0.6); earth(184, '#2c2a3c', SAND, 0.5); storm(now, 1, 0, 0); drift(0.7, half, { y0: 196 }); pylon(200, 196, 1.02, 1 + d); glow(200, 150, 60, 0.7 * d, CORE); const w = 26 * d; quad([[200 - w * 0.8, 196], [200 + w * 0.8, 196], [200 + lerp(26, 104, r), lerp(198, 330, r)], [200 - lerp(26, 104, r), lerp(198, 330, r)]], `rgba(${GOLD},${0.3 * d})`); for (const e of [-1, 1]) seg(200 + e * w * 0.8, 196, 200 + e * lerp(26, 104, r), lerp(198, 330, r), GOLD, 0.7 * d, 1.4); king(318, 214, 1.4, 0.32, now, 3); say(296, 214, 2.9, now, EGY, 1, 60, 16, 0.35); moses(92, 224, 1.9); aaron(46, 232, 1.6, now); hail(now, half, 0.9, { n: 90, y0: 190 });
    },
    know({ s, now, half }) {
      // 近看：法老和臣仆的石头只是松了，没有掉，正一点点往回收；摩西看着他们
      const k = ramp(s, 1, 6.6); porch(now, half, 1, 0); king(262, 190, 2.5, lerp(0.3, 0.58, k), now, 3, 1, [358, 222]); [[160, 238], [196, 252], [334, 236], [372, 250], [420, 238], [470, 250]].forEach(([x, y], n) => crust(x, y, 1.5, lerp(0.2, 0.8, ramp(k, n * 0.1, 0.5 + n * 0.1)))); moses(62, 226, 2.2); aaron(20, 238, 1.7, now); say(78, 212, -0.2, now, GOLD, 1 - 0.4 * k, 66, 16, 0.36);
    },
    flax({ s, now, half }) {
      // 近看田里：左边抽了穗的大麦、右边结了蓝蕾的亚麻，被冰块一株株打折
      day(0.25); far(116, 0.6); earth(126, '#3c4634', SAND, 0.5); storm(now, 1, 0, -14); for (let r = 0; r < 4; r++) for (let n = 0; n < 44; n++) { const x = L + n * 29 + r * 9 + RND[n + r * 50] * 14, y = 162 + r * 32, z = 0.62 + r * 0.17, u = RND[n + r * 50 + 200]; if (!near(x, half, 20)) continue; const b = u < 0.9 ? ramp(s, 0.5 + u * 5, 1.1 + u * 5) : 0; if (Math.abs(x - 200) > 7) crop(x < 200 ? 'barley' : 'flax', x, y, 72 * z, now, b, RND[n + 300] < 0.5 ? 1 : -1); } drift(ramp(s, 0, 7) * 0.5, half, { y0: 176 }); hail(now, half, 1, { n: 110, y0: 176, y1: 268 });
    },
    wheat({ s, now, half }) {
      // 另一块地：小麦和粗麦才刚出土，矮矮的一层绿苗；地上的冰慢慢化掉，苗一棵也没有折
      const k = ramp(s, 0.6, 6); day(0.35 + 0.25 * k); far(124, 0.6); earth(134, '#4a3830', SAND, 0.5); storm(now, 1 - 0.6 * k, k * 160, -18); for (let r = 0; r < 6; r++) { const y = 154 + r * r * 3.1 + r * 6, z = 0.6 + r * 0.2; g.beginPath(); for (let x = L; x <= R; x += 20) g.lineTo(x, y + 3 * z + Math.sin(x * 0.03 + r) * 1.4); ink(MUD, 0.8, 2.4 * z); for (let n = 0; n < 60; n++) { const x = L + n * 21 * (0.8 + r * 0.08) + RND[n + r * 60] * 8; if (x > R || !near(x, half, 20)) continue; for (let m = -2; m <= 2; m++) { const w = Math.sin(now * 1.2 + n + m) * 1.2, h = (13 - Math.abs(m) * 2.4) * z * (0.7 + 0.6 * k); g.beginPath(); g.moveTo(x + m * 0.8, y); g.quadraticCurveTo(x + m * 1.6 * z, y - h * 0.7, x + (m * 3.4 + w) * z, y - h); ink('150,220,140', 1, 1.5 * z); } } } for (const o of ICE) if (o.t < 0.42 && near(o.x, half)) { const r = o.k * 1.7 * (1 - 0.85 * k); ell(o.x, o.y + 1, o.k * (1 + k * 1.4), o.k * 0.4); fill(`rgba(120,170,220,${0.35 * k})`); lump(o.x, o.y, r, o.a); }
    },
    calm({ s, now, half }) {
      // 摩西出了城，在城外向天祈求：冰雹停住，云往两边散开，光落在他身上
      const w = ramp(s, 0, 2.4), k = ramp(s, 3, 6.6); day(0.1 + 0.4 * k); far(160, 0.7); earth(170, '#33323c', SAND, 0.6); glow(250, 20, 330, 0.5 * k, GOLD); glow(250, 0, 190, 0.7 * k, CORE); pylon(8, 196, 0.98, 2); for (const x of [-170, -240]) house(x, 196, 50, 36, 0.6); palm(420, 190, 56, 0.8); drift(0.6, half, { y0: 196 }); prints((t) => [lerp(8, 236, t), lerp(198, 232, t)], w, GOLD, 1.4, 0.07); const mx = lerp(8, 250, w); moses(mx, lerp(190, 222, w), 2.2); if (w > 0.98) for (let m = 0; m < 9; m++) { const q = (now * 0.2 + m / 9) % 1; tongue(mx + 4 + (RND[m + 900] - 0.5) * 34 * (0.3 + q), 200 - q * 130, 13, 5, now * 4 + m, Math.sin(Math.PI * q) * ramp(s, 2.4, 3.2)); } storm(now, 1, k * 420, 0); hail(now, half, 1 - ramp(s, 3, 5), { n: 150, y0: 180 });
    },
    again({ s, now, half }) {
      // 天晴了，地上还留着没化的冰；法老和他身边臣仆的石头，一齐又合上了；门也关上
      const k = ramp(s, 0.8, 5.6), d = ramp(s, 4.4, 6.8); day(0.7); disc(70, 60); far(186, 0.5); earth(194, '#3a343c', SAND, 0.6); palm(-60, 200, 58, 0.8); palm(460, 200, 58, 0.8); drift(0.3, half, { y0: 206, a: 0.8 }); pylon(200, 200, 1.1, 2 - d); glow(200, 160, 40, 0.5 * (1 - d), CORE); king(200, 200, 1.75, lerp(0.3, 1, k), now, 3, 1, [374, 220]); [[96, 230], [128, 246], [270, 246], [306, 230], [342, 246], [60, 248], [-30, 234], [430, 238]].forEach(([x, y], n) => crust(x, y, 1.45, lerp(0.15, 1, ramp(k, n * 0.07, 0.45 + n * 0.07))));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
