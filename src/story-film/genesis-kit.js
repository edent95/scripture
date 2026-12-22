// 《创世记》几章共用的布景：还没有日月星辰的天、扣在大地上的穹苍、草木、走兽、飞鸟、鱼。
// 光的说法（全书一致）：上帝只画成没有轮廓的金光，不画样子；人 = 金色的光点（照着他的形象造的，所以同一种颜色）；动物草木用蓝白线和绿线。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, seeded } from './kit.js';

export const HIDE = '#243257', FAR = '#182447', LEAF = '150,206,186', RED = '226,120,92', FRUIT = '240,150,96';
const mix = (a, b, k) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], cl(k)))).join()})`;

/** 地上的草木，固定的种子撒开；u 从远 0 到近 1，off 离中间多远（决定先后） */
export const PLANTS = (() => {
  const q = seeded(4021), out = [], kinds = ['round', 'grass', 'wheat', 'palm', 'flower', 'grass', 'fruit', 'wheat'];
  for (let n = 0; n < 1500 && out.length < 130; n++) {
    const u = 0.03 + q() * 0.95, x = L + q() * (R - L), z = 0.34 + 0.85 * u, kind = kinds[Math.floor(q() * 8)], big = kind === 'round' || kind === 'fruit' || kind === 'palm';
    if (big && u > 0.62) continue;
    if (out.some((o) => Math.hypot((o.x - x) / 1.7, (o.u - u) * 105) < (big ? 21 : 12) * z)) continue;
    out.push({ u, x, z, kind, t: q() * 9, off: Math.abs(x - 200) });
  }
  return out.sort((a, b) => a.u - b.u);
})();

export function props(K) {
  const { g, at, ell, fill, ink, light, palm, path, ring, seg } = K;
  const shape = (pts) => { g.beginPath(); pts.forEach((q, n) => { if (!n) g.moveTo(...q); else if (q.length === 2) g.lineTo(...q); else if (q.length === 4) g.quadraticCurveTo(...q); else g.bezierCurveTo(...q); }); };
  const hatch = (pts, x0, x1, y0, y1, a = 0.2, gap = 5) => { g.save(); shape(pts); g.closePath(); g.clip(); for (let x = x0; x < x1; x += gap) seg(x, y1, x + (y1 - y0) * 0.35, y0, PALE, a, 0.6); g.restore(); };
  const leg = (x, y, w, swing, c = HIDE, toes = 3, a = 1) => at(x, y, swing, () => { shape([[-w * 0.6, 0], [-w * 0.55, -y * 0.5, -w * 0.42, -y * 0.86], [-w * 0.6, -y], [w * 0.6, -y], [w * 0.42, -y * 0.86], [w * 0.55, -y * 0.5, w * 0.6, 0]]); fill(c); ink(LAMP, a, 1.2); for (let n = 0; n < toes; n++) { g.beginPath(); g.arc(-w * 0.38 + (n * w * 0.76) / Math.max(1, toes - 1), -y, w * 0.15, Math.PI, TAU); ink(GOLD, 0.8 * a, 0.8); } });
  const haze = (x, y, rx, ry, a, c = GOLD) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(0.5, `rgba(${c},${0.2 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };

  /** 天：day 从 0 夜到 1 白天。没有星星，也没有太阳（第四天才有） */
  const air = (day, y1 = 230) => { const q = g.createLinearGradient(0, -90, 0, y1); q.addColorStop(0, mix([6, 10, 24], [38, 66, 116], day)); q.addColorStop(0.6, mix([13, 21, 44], [92, 112, 150], day)); q.addColorStop(1, mix([24, 36, 66], [196, 164, 124], day)); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, 1300); };
  /** 平地，从 y 往下 */
  const ground = (y, c = '#121d39', a = 0.75) => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 9; n++) seg(L, y + n * (4 + n), R, y + n * (4 + n), PALE, n ? 0.15 : a, n ? 0.6 : 1.1); };
  /** 一条起伏的地：h(x) 是高低 */
  const land = (h, x0, x1, c = '#16223f', line = LAMP) => { const pts = []; for (let x = x0; x <= x1; x += 4) pts.push([x, h(x)]); path(pts); g.lineTo(x1, 700); g.lineTo(x0, 700); g.closePath(); fill(c); for (let n = 0; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * 5 + n * n])); ink(n ? PALE : line, n ? 0.24 - n * 0.035 : 0.95, n ? 0.6 : 1.4); } };
  /** 水：从 y 到底，横线慢慢地漂 */
  const pool = (y, now, c = '#1d3660', a = 0.5) => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 11; n++) { const pts = [], yy = y + n * (6 + n * 0.8); for (let x = L; x <= R; x += 8) pts.push([x, yy + Math.sin(x * 0.045 + now * 0.9 + n * 1.7) * (1.1 + n * 0.08)]); path(pts); ink(LAMP, n ? a * (0.75 - n * 0.055) : 0.95, n ? 0.7 : 1.3); } };

  const PLANT = {
    round: (now, t, dots = 0) => { seg(0, 0, 0, -26, PALE, 0.95, 2.4); seg(0, -14, 7, -24, PALE, 0.8, 1.3); const w = Math.sin(now * 0.8 + t) * 0.8; for (const [x, y, r] of [[-10, -29, 10], [10, -30, 10], [0, -40, 13]]) { ell(x + w, y, r, r * 0.92); fill('#1f4048'); ink(LEAF, 0.95, 1.1); g.beginPath(); g.arc(x + w, y, r * 0.62, 0.2, 1.9); ink(LEAF, 0.45, 0.7); } if (dots) for (const [x, y] of [[-12, -26], [-5, -36], [4, -45], [12, -33], [3, -29], [-6, -47], [15, -26]]) { ell(x + w, y, 2.7, 2.7); fill(`rgb(${FRUIT})`); } },
    fruit: (now, t) => PLANT.round(now, t, 1),
    palm: (now, t) => { palm(0, 0, 46, 0.95); for (const x of [-1, 3, 7]) { ell(4 + x * 0.8, -41 + Math.abs(x - 3), 1.7, 2.3); fill(`rgb(${FRUIT})`); } },
    grass: (now, t) => { for (let n = -3; n <= 3; n++) { const w = Math.sin(now * 1.2 + t + n * 0.4) * 1.5; g.beginPath(); g.moveTo(n * 1.4, 0); g.quadraticCurveTo(n * 2, -9, n * 4 + w, -17 + Math.abs(n) * 2.4); ink(LEAF, 0.9, 1.1); } },
    // 结种子的草：一根秆，两排籽，顶上有芒
    wheat: (now, t) => { for (const [x, h] of [[-7, 20], [0, 27], [7, 22]]) { const w = Math.sin(now * 1.1 + t + x) * 1.6, tx = x * 1.2 + w; g.beginPath(); g.moveTo(x * 0.4, 0); g.quadraticCurveTo(x * 0.6, -h * 0.6, tx, -h); ink(LEAF, 0.9, 1); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { ell(tx + e * 1.7, -h - 1 + n * 3, 1.2, 2, e * 0.5); fill(`rgba(${GOLD},0.95)`); } for (const e of [-1, 0, 1]) seg(tx + e, -h - 2, tx + e * 3, -h - 8, GOLD, 0.7, 0.6); } },
    flower: (now, t) => { const w = Math.sin(now + t) * 1.2; for (const [x, h] of [[-6, 13], [0, 20], [7, 15]]) { g.beginPath(); g.moveTo(x * 0.3, 0); g.quadraticCurveTo(x * 0.4, -h * 0.6, x + w, -h); ink(LEAF, 0.85, 0.9); for (let n = 0; n < 5; n++) { const a = (n / 5) * TAU + t; ell(x + w + Math.cos(a) * 2.3, -h + Math.sin(a) * 2.3, 1.7, 1.7); fill('rgba(232,240,255,0.95)'); } } },
  };
  const plant = (kind, x, y, k, now, t = 0) => { if (k > 0.02) at(x, y, 0, () => { g.scale(k, k); PLANT[kind](now, t); }); };
  /** 平地上长满草木：k 长到几成。y0 地平线，deep 往近处铺多深；skip(x, u) 留空的地方；bright 整体浓淡 */
  const garden = (y0, deep, k, now, skip, bright = 1) => { const was = g.globalAlpha; g.globalAlpha = was * bright; for (const o of PLANTS) { if (skip?.(o.x, o.u, o.kind)) continue; plant(o.kind, o.x, y0 + 3 + deep * o.u ** 1.2, o.z * ease(k * 2.6 - Math.min(1, o.off / 420) * 1.1 - (o.t / 9) * 0.5), now, o.t); } g.globalAlpha = was; };

  /** 太阳：圆面，外面一圈长短相间的光芒 */
  const sun = (x, y, r, now, a = 1) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * a; haze(x, y, r * 7, r * 7, 0.9); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.04, q = r * (n % 2 ? 1.5 : 1.9); seg(x + Math.cos(t) * r * 1.22, y + Math.sin(t) * r * 1.22, x + Math.cos(t) * q, y + Math.sin(t) * q, '255,226,158', 0.95, 1.4); } ell(x, y, r, r); fill('#ffe29e'); ink('255,244,214', 1, 1.4); ring(x, y, r * 0.72, '226,164,76', 0.55, 0.9); g.globalAlpha = was; };
  const deer = (x, y, k, t, eat = 0) => at(x, y, 0, () => {
    g.scale(k, k); for (const [lx, ph, c] of [[-20, 0, 0.6], [16, 3.1, 0.6], [-25, 2.4, 1], [21, 5.4, 1]]) { const w = Math.sin(t + ph) * 5; shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink(LAMP, c, 3.2); shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink('36,51,90', 1, 1.3); }
    const D = [[-30, -34], [-36, -46, -26, -52], [-4, -56, 20, -52], [30, -46, 26, -32], [8, -26, -10, -30], [-22, -26, -30, -34]]; shape([[-29, -50], [-38, -50, -36, -40]]); ink(LAMP, 1, 2.4);
    at(21, -46, eat * 1.72, () => { shape([[-6, 6], [-2, -14, 6, -32], [12, -40, 20, -36], [30, -31, 33, -27], [31, -23, 22, -24], [15, -22, 14, -14], [10, 4, 6, 10]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); shape([[7, -34], [-4, -40, -6, -36], [0, -30, 8, -31]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1); ell(18, -31, 1.3, 1.3); fill(`rgba(${GOLD},1)`); for (const d of [0, 6]) { shape([[9 + d, -37], [2 + d, -52, 10 + d, -66]]); ink(GOLD, 0.95, 1.3); seg(5.5 + d, -49, 14 + d, -56, GOLD, 0.95, 1.1); seg(6 + d, -56, -1 + d, -64, GOLD, 0.95, 1.1); } });
    shape(D); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); for (let n = 0; n < 15; n++) { ell(-23 + (n % 8) * 5.4, -47 + (n > 7 ? 6 : 0) + (n % 2) * 2, 1.2, 1); fill(`rgba(${LAMP},0.85)`); }
  });
  const lion = (x, y, k, now) => at(x, y, 0, () => {
    g.scale(k, k); shape([[-42, -48], [-66, -46, -62, -70], [-60, -82, -68, -88 + Math.sin(now * 1.4) * 3]]); ink(LAMP, 1, 2); ell(-69, -90 + Math.sin(now * 1.4) * 3, 4.5, 6, 0.5); fill('#8a6430'); ink(GOLD, 1, 1);
    leg(-24, -34, 11, 0.12, FAR, 2); leg(22, -36, 11, -0.08, FAR, 2); leg(-36, -36, 13, -0.06, HIDE, 3); leg(13, -38, 13, 0.05, HIDE, 3);
    const B = [[-46, -36], [-50, -54, -32, -58], [-4, -56, 26, -66], [40, -50, 26, -28], [0, -24, -18, -34], [-34, -26, -46, -36]]; shape(B); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.5); hatch(B, -60, 40, -46, -24, 0.24);
    // 鬃毛：一圈圈往外的火苗形
    for (const [r, c, m] of [[30, '#5e4424', 22], [23, '#76552b', 18]]) for (let n = 0; n < m; n++) { const t = (n / m) * TAU + 0.1, q = r + Math.sin(now * 1.2 + n) * 1.2; shape([[36 + Math.cos(t - 0.2) * 10, -66 + Math.sin(t - 0.2) * 10], [36 + Math.cos(t - 0.16) * q * 0.8, -66 + Math.sin(t - 0.16) * q * 0.8, 36 + Math.cos(t + 0.12) * q, -66 + Math.sin(t + 0.12) * q], [36 + Math.cos(t + 0.26) * q * 0.7, -66 + Math.sin(t + 0.26) * q * 0.7, 36 + Math.cos(t + 0.3) * 10, -66 + Math.sin(t + 0.3) * 10]]); g.closePath(); fill(c); ink(GOLD, 0.85, 0.9); }
    shape([[28, -76], [38, -84, 50, -78], [54, -72, 64, -68], [68, -62, 62, -57], [54, -52, 42, -52], [28, -56, 28, -76]]); g.closePath(); fill('#2f4170'); ink(LAMP, 1, 1.4); ell(33, -79, 4, 4); fill('#2f4170'); ink(LAMP, 1, 1.1); ell(50, -71, 1.6, 1.4); fill(`rgba(${GOLD},1)`); shape([[60, -69], [66, -68, 64, -64]]); g.closePath(); fill('#0a1022'); ink(LAMP, 1, 0.9); shape([[63, -62], [56, -58, 50, -60]]); ink(LAMP, 0.9, 1.1); for (const d of [0, 2.5]) seg(57, -63 + d, 49, -65 + d * 1.8, LAMP, 0.5, 0.5);
  });
  const fish = (x, y, k, now, a = 0) => at(x, y, a, () => {
    g.scale(k, k); const w = Math.sin(now * 4) * 4, F = [[34, 0], [18, -16, -8, -13], [-22, -8, -30, -2], [-30, 2], [-22, 8, -8, 13], [18, 16, 34, 0]];
    shape([[-28, 0], [-42, -14 + w, -50, -14 + w], [-44, w * 0.5, -50, 14 + w], [-42, 12 + w, -28, 0]]); g.closePath(); fill('#3a3222'); ink(GOLD, 1, 1.2); for (const d of [-7, 0, 7]) seg(-31, d * 0.2, -46, d + w, GOLD, 0.5, 0.6);
    shape([[-10, -13], [0, -25, 12, -14]]); fill('#3a3222'); ink(GOLD, 1, 1.1); shape([[-4, 12], [-6, 22, 6, 13]]); fill('#3a3222'); ink(GOLD, 1, 1.1);
    shape(F); g.closePath(); fill('#5d4a28'); ink('255,226,158', 1, 1.6); g.save(); shape(F); g.closePath(); g.clip(); for (let m = 0; m < 7; m++) for (let n = -3; n < 4; n++) { g.beginPath(); g.arc(-24 + m * 6.5, n * 6 + (m % 2) * 3, 4, -1.4, 1.4); ink(GOLD, 0.6, 0.7); } g.restore();
    shape([[20, -11], [14, 0, 20, 11]]); ink(GOLD, 0.95, 1.1); ell(26, -3, 2, 2); fill('#0a1022'); ink('255,240,200', 1, 0.9);
  });
  const bird = (x, y, k, t, a = 1, c = LAMP) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(t) * 7; shape([[-13, 2], [-6, -4, 4, -3], [10, -6, 17, -1], [8, 3, 0, 5], [-7, 6, -13, 2]]); g.closePath(); fill(HIDE); ink(c, a, 1.2); seg(-12, 2, -21, 5, c, a, 1.2); seg(-12, 2, -21, 0, c, a, 1.2); for (const e of [0, 5]) { shape([[-1 + e, -3], [-6 + e, -11 - w, -13 + e, -13 - w * 1.3]]); ink(c, a * (e ? 0.6 : 1), 1.4); shape([[5 + e, -3], [0 + e, -9 - w, -13 + e, -13 - w * 1.3]]); ink(c, a * (e ? 0.6 : 1), 1); } ell(11, -2, 0.9, 0.9); fill(`rgba(${GOLD},${a})`); });
  const snake = (x0, x1, y, now, a = 1) => { const f = (x) => y + Math.sin(x * 0.075 - now * 1.2) * 6, pts = []; for (let x = x0; x <= x1; x += 3) pts.push([x, f(x)]); path(pts); ink(LAMP, a, 7); path(pts); ink('44,66,110', a, 4.6); for (let x = x0 + 10; x < x1 - 8; x += 9) { ell(x, f(x), 1.5, 1.1); fill(`rgba(${GOLD},${0.9 * a})`); } ell(x1 + 3, f(x1), 7.5, 4.6); fill('#2c426e'); ink(LAMP, a, 1.3); ell(x1 + 5, f(x1) - 1.5, 1, 1); fill(`rgba(${GOLD},${a})`); seg(x1 + 10, f(x1), x1 + 17, f(x1) - 2, RED, a, 1); seg(x1 + 10, f(x1), x1 + 17, f(x1) + 2, RED, a, 1); };
  function ox(x, y, k, step) {
    at(x, y, 0, () => {
      g.scale(k, k);
      for (const [lx, ph] of [[-30, 0], [-22, 2.2], [16, 1.1], [24, 3.3]]) { const w = Math.sin(step + ph) * 7; g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, 0); ink(LAMP, 0.95, 5); g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, -2); ink('66,84,128', 1, 2.6); }
      g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-20, -54, 4, -52); g.quadraticCurveTo(14, -68, 26, -54); g.quadraticCurveTo(38, -56, 45, -62); g.quadraticCurveTo(55, -66, 60, -56); g.lineTo(65, -44); g.quadraticCurveTo(61, -38, 54, -41); g.quadraticCurveTo(46, -42, 42, -36); g.quadraticCurveTo(36, -21, 20, -22); g.quadraticCurveTo(-8, -16, -30, -24); g.quadraticCurveTo(-42, -30, -38, -46); g.closePath(); fill('#a9b8dc'); ink('236,242,255', 1, 1.5);
      for (let n = 0; n < 9; n++) { g.beginPath(); g.moveTo(-32 + n * 7, -47); g.quadraticCurveTo(-28 + n * 7, -34, -33 + n * 7, -25); ink('90,108,156', 0.16, 0.7); } g.beginPath(); g.moveTo(40, -38); g.quadraticCurveTo(38, -28, 30, -22); ink('90,108,156', 0.8, 1);
      g.beginPath(); g.moveTo(47, -62); g.quadraticCurveTo(42, -76, 53, -80); ink(GOLD, 1, 2.2); g.beginPath(); g.moveTo(52, -63); g.quadraticCurveTo(54, -76, 63, -76); ink(GOLD, 1, 2.2); ell(45, -58, 5, 2.2, 2.6); fill('#a9b8dc'); ink('236,242,255', 1, 1); ell(55, -54, 1.3, 1.3); fill('#1a2442'); ell(63, -44, 1, 0.8); fill('#1a2442');
      g.beginPath(); g.moveTo(-38, -44); g.quadraticCurveTo(-48, -32, -43 + Math.sin(step) * 2, -16); ink('236,242,255', 1, 1.4); ell(-43 + Math.sin(step) * 2, -14, 2.2, 4); fill('#a9b8dc'); seg(30, -55, 38, -30, GOLD, 1, 2.2); for (let n = 0; n < 4; n++) { ell(33 + n * 1.7, -47 + n * 5, 1.5, 1.5); fill(`rgba(${GOLD},1)`); }
    });
  }

  /** 绵羊，头朝右，蹄在 y=0 */
  const sheep = (x, y, k, t, eat = 0) => at(x, y, 0, () => {
    g.scale(k, k); for (const [lx, ph] of [[-13, 0], [-8, 2], [9, 1], [14, 3]]) seg(lx, -14, lx + Math.sin(t + ph) * 3, 0, LAMP, 1, 2.6);
    at(17, -27, eat * 1.1, () => { shape([[-3, -6], [8, -9, 15, 0], [17, 5, 11, 6], [2, 7, -3, 5]]); g.closePath(); fill('#33456f'); ink(LAMP, 1, 1.2); ell(1, -5, 5, 2, 2.7); fill('#33456f'); ink(LAMP, 1, 1); ell(8, -2, 1.1, 1.1); fill(`rgba(${GOLD},1)`); });
    for (const pass of [0, 1]) for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU; ell(Math.cos(a) * 16, -23 + Math.sin(a) * 9, 6.4, 6); if (pass) fill('#b4c1e0'); else ink('240,245,255', 1, 1.6); } ell(0, -23, 16, 9); fill('#b4c1e0'); for (const [cx, cy] of [[-10, -26], [-2, -29], [6, -25], [-5, -20], [3, -18], [12, -21]]) { g.beginPath(); g.arc(cx, cy, 3, 0.2, 3.6); ink('90,108,156', 0.75, 0.9); }
  });
  /** 蜥蜴，头朝右，趴着 */
  const lizard = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 1.4) * 3; for (const [lx, d] of [[-12, -1], [10, 1]]) for (const e of [-1, 1]) { path([[lx, e * 3], [lx + d * 7, e * 11], [lx + d * 13, e * 12]]); ink(LEAF, 1, 2.2); for (const q of [-3, 0, 3]) seg(lx + d * 13, e * 12, lx + d * 17, e * 12 + q, LEAF, 1, 0.9); } shape([[36, 0], [30, -7, 20, -4], [4, -9, -16, -4], [-40, -2 + w, -62, 8 + w * 2], [-38, 6 + w, -16, 4], [4, 9, 20, 4], [30, 7, 36, 0]]); g.closePath(); fill('#1f4048'); ink(LEAF, 1, 1.4); for (let n = 0; n < 9; n++) { ell(-22 + n * 5, Math.sin(n * 2) * 1.6, 1.3, 1.3); fill(`rgba(${GOLD},0.9)`); } for (const e of [-1, 1]) { ell(29, e * 3, 1.3, 1.3); fill(`rgba(${GOLD},1)`); } });
  /** 甲虫，从上面看，头朝右 */
  const beetle = (x, y, k, now, a = 0) => at(x, y, a, () => { g.scale(k, k); for (const e of [-1, 1]) for (const [lx, d] of [[-7, -5], [0, 0], [7, 5]]) { path([[lx, e * 6], [lx + d * 0.6, e * 13], [lx + d + Math.sin(now * 3 + lx) * 1.5, e * 17]]); ink(GOLD, 0.95, 1.3); } ell(14, 0, 5, 5); fill('#3a3222'); ink(GOLD, 1, 1.1); ell(0, 0, 13, 9); fill('#4a3b22'); ink(GOLD, 1, 1.4); seg(-13, 0, 11, 0, GOLD, 0.9, 1); for (const e of [-1, 1]) { g.beginPath(); g.ellipse(-1, e * 3, 9, 3, 0, 0, TAU); ink(GOLD, 0.4, 0.6); seg(18, e * 2, 24, e * 6, GOLD, 0.9, 1); } });
  /** 细长的小鱼，头朝右 */
  const slim = (x, y, k, now, c = LAMP) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 5 + x) * 3; shape([[20, 0], [6, -8, -14, 0], [6, 8, 20, 0]]); g.closePath(); fill('#35507f'); ink(c, 1, 1.4); path([[-13, 0], [-22, -6 + w], [-19, w * 0.6], [-22, 6 + w]]); g.closePath(); fill('#35507f'); ink(c, 1, 1.2); ell(13, -1, 1.2, 1.2); fill(`rgba(${GOLD},1)`); });
  /** 水母 */
  const jelly = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); const q = 1 + Math.sin(now * 1.8) * 0.08; for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(n * 4, 0); g.bezierCurveTo(n * 4 + Math.sin(now + n) * 5, 10, n * 4 - Math.sin(now + n) * 5, 20, n * 5, 30 - Math.abs(n) * 3); ink('206,190,236', 0.75, 1.1); } shape([[-16 * q, 1], [-16 * q, -20, 0, -20], [16 * q, -20, 16 * q, 1], [8, 5, 0, 1], [-8, 5, -16 * q, 1]]); g.closePath(); fill('#3b3f6e'); ink('216,202,244', 1, 1.4); });
  /** 展开两边翅膀滑翔的大鸟（从下面看），头朝上 */
  const eagle = (x, y, k, now, a = 0) => at(x, y, a, () => { g.scale(k, k); const f = Math.sin(now * 1.3) * 3; for (const e of [-1, 1]) { shape([[e * 4, -8], [e * 24, -22 + f, e * 46, -14 + f], [e * 62, -8 + f], [e * 57, -3 + f], [e * 60, 1 + f], [e * 52, 3 + f], [e * 53, 8 + f], [e * 44, 7 + f], [e * 26, 6, e * 5, 11]]); g.closePath(); fill('#5a452a'); ink(GOLD, 1, 1.4); for (let n = 1; n < 7; n++) seg(e * (6 + n * 6), 6 - n * 0.2, e * (10 + n * 7), -9 + f * 0.6, GOLD, 0.45, 0.7); } path([[-4, 14], [-10, 29], [-3, 27], [0, 30], [3, 27], [10, 29], [4, 14]]); g.closePath(); fill('#d9cfae'); ink(GOLD, 1, 1.1); ell(0, 2, 6.5, 14); fill('#5a452a'); ink(GOLD, 1, 1.3); ell(0, -14, 4.6, 5.4); fill('#d9cfae'); ink(GOLD, 1, 1.1); path([[-1.6, -18], [0, -23], [1.6, -18]]); g.closePath(); fill(`rgb(${GOLD})`); });
  /** 鹳：长脖子、长腿往后伸，头朝右 */
  const stork = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(t) * 9; shape([[12, -2], [24, -5, 34, -7]]); ink('236,242,255', 1, 3.2); path([[37, -9], [52, -6], [37, -5]]); g.closePath(); fill(`rgb(${RED})`); ell(36, -7, 3.4, 2.8); fill('#dfe7fb'); ell(37, -8, 0.8, 0.8); fill('#0a1022'); for (const d of [0, 2.5]) seg(-16, 1 + d, -42, 4 + d, RED, 1, 1.3); shape([[-20, 1], [-6, -9, 14, -3], [8, 7, -20, 1]]); g.closePath(); fill('#c9d5f2'); ink('240,245,255', 1, 1.2); shape([[8, -4], [2, -22 - w, -14, -34 - w * 1.5], [-26, -26 - w, -22, -20 - w], [-14, -10, -8, -3]]); g.closePath(); fill('#c9d5f2'); ink('240,245,255', 1, 1.2); shape([[-14, -34 - w * 1.5], [-26, -26 - w, -22, -20 - w], [-16, -20 - w, -13, -26 - w]]); g.closePath(); fill('#1b2748'); });
  /** 人：一点金光，外面几圈 */
  const person = (x, y, now, a = 1, r = 5, halo = 1) => { light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2 + x)), GOLD, a); for (let n = 0; n < 3; n++) ring(x, y, r * (2.3 + n * 1.3) + Math.sin(now * 1.3 + n), GOLD, a * halo * (0.65 - n * 0.18), 1); };

  return { air, beetle, bird, deer, eagle, fish, garden, ground, hatch, haze, jelly, land, lion, lizard, ox, person, plant, pool, shape, sheep, slim, snake, stork, sun };
}

// ── 造好了的方舟（第 7 章起共用；第 6 章造的过程在它自己的文件里）──
// 照经文：一只长方的箱子，没有船头、桨和舵；长宽高 300 : 50 : 30；里外涂了沥青所以是黑的；透光的口在最上面一条，门在侧面。
export const WOODC = '214,170,110';
const AX = 36, AW = 110, AY = 216, AH = 66, VP = [462, 118];
/** 近看那只方舟上的一点：t 沿着长的一面往后，u 沿着窄的一头，w 从底到顶 */
export const arkP = (t, u, w) => { const q = 1 - 1 / (1 + 2.2 * t); return [lerp(AX + AW * u, VP[0], q), lerp(AY - AH * w, VP[1], q)]; };
export function arks(K) {
  const { g, fill, ink, path, seg } = K, P = arkP;
  const quad = (pts, c) => { path(pts); g.closePath(); if (c) fill(c); };
  const line = (a, b, c, al, w) => seg(a[0], a[1], b[0], b[1], c, al, w);
  const glow = (x, y, rx, ry, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${GOLD},${0.5 * a})`); q.addColorStop(0.5, `rgba(${GOLD},${0.2 * a})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  /** 近看的方舟，立在地上（窄的一头朝着我们，占 x 36–363、y 128–216）。open 口里的光；door 0 不画、1 开着搭了跳板、2 关上；shadow 地上的影子 */
  const tevah = ({ open = 1, door = 0, shadow = 1 } = {}) => {
    const N = 12, side = [P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0)], end = [P(0, 0, 1), P(0, 1, 1), P(0, 1, 0), P(0, 0, 0)];
    if (shadow) { const was = g.globalAlpha; g.globalAlpha = was * 0.45; quad([P(0, -0.06, -0.02), P(0, 1.12, -0.08), P(1, 1.3, -0.12), P(1, 0, 0)], '#060a16'); g.globalAlpha = was; }
    quad(end, '#0b0f1a'); ink(GOLD, 0.95, 1.5); for (let k = 1; k < 9; k++) line(P(0, 0, k / 9), P(0, 1, k / 9), k % 3 ? PALE : LAMP, k % 3 ? 0.2 : 0.36, 0.7);
    quad([P(0, 0, 1), P(0, 1, 1), P(1, 1, 1), P(1, 0, 1)], '#141b2e'); quad(side, '#0b0f1a');
    for (let k = 1; k < 9; k++) line(P(0, 1, k / 9), P(1, 1, k / 9), k % 3 ? PALE : LAMP, k % 3 ? 0.2 : 0.36, 0.7);
    for (let i = 1; i < N; i++) line(P(i / N, 1, 0), P(i / N, 1, 1), PALE, 0.18, 0.6);
    path([P(0, 1, 0), P(1, 1, 0)]); ink(GOLD, 0.95, 1.5); path([P(0, 0, 1), P(0, 1, 1), P(1, 1, 1)]); ink(GOLD, 0.95, 1.5); path([P(0, 0, 1), P(1, 0, 1)]); ink(GOLD, 0.7, 1); path([P(1, 0, 1), P(1, 1, 1), P(1, 1, 0)]); ink(GOLD, 0.95, 1.3);
    if (open > 0.01) {
      const [hx, hy] = P(0.3, 1, 0.92); glow(hx, hy, 210, 30, 0.7 * open);
      for (let i = 0; i < N; i++) { const a = i / N + 0.014, b = (i + 1) / N - 0.014; quad([P(a, 1, 0.955), P(b, 1, 0.955), P(b, 1, 0.875), P(a, 1, 0.875)], `rgba(255,226,158,${0.95 * open})`); }
      for (let n = 0; n < 4; n++) { const a = 0.05 + n * 0.235, b = a + 0.2; quad([P(0, a, 0.955), P(0, b, 0.955), P(0, b, 0.875), P(0, a, 0.875)], `rgba(255,226,158,${0.95 * open})`); }
    }
    if (door) {
      const a = 0.115, b = 0.2, h = 0.44, A = P(a, 1, 0), B = P(b, 1, 0);
      if (door === 1) { quad([A, B, [B[0] + 30, B[1] + 27], [A[0] + 16, A[1] + 30]], '#4a3826'); ink(WOODC, 1, 1.2); for (let n = 1; n < 6; n++) { const q = n / 6; seg(lerp(A[0], A[0] + 16, q), lerp(A[1], A[1] + 30, q), lerp(B[0], B[0] + 30, q), lerp(B[1], B[1] + 27, q), WOODC, 0.6, 0.8); } }
      quad([P(a, 1, h), P(b, 1, h), B, A], door === 1 ? '#05070e' : '#0b0f1a'); ink(GOLD, door === 1 ? 1 : 0.8, door === 1 ? 1.6 : 1.1);
      if (door === 1) quad([P(a + 0.012, 1, h - 0.05), P(b - 0.012, 1, h - 0.05), P(b - 0.012, 1, 0.02), P(a + 0.012, 1, 0.02)], `rgba(${GOLD},0.42)`);
    }
  };
  /** 从侧面看的方舟（水上的几幕用）：x 中间，y 底，w 长；高是长的十分之一。lit 口里的光；door 0 不画、1 开着、2 关上 */
  const box = (x, y, w, { lit = 1, door = 2 } = {}) => {
    const h = w / 10, dx = w * 0.07, dy = -w * 0.045, x0 = x - w / 2, x1 = x + w / 2;
    glow(x, y - h, w * 0.62, h * 1.5, 0.55 * lit);
    quad([[x0, y - h], [x1, y - h], [x1 + dx, y - h + dy], [x0 + dx, y - h + dy]], '#141b2e'); ink(GOLD, 0.9, 1.1);
    quad([[x1, y], [x1 + dx, y + dy], [x1 + dx, y - h + dy], [x1, y - h]], '#070a14'); ink(GOLD, 0.9, 1.1);
    quad([[x0, y], [x1, y], [x1, y - h], [x0, y - h]], '#0b0f1a'); ink(GOLD, 1, 1.5);
    for (let n = 1; n < 4; n++) seg(x0 + 1, y - (h * n) / 4.6, x1 - 1, y - (h * n) / 4.6, n % 2 ? PALE : LAMP, 0.22, 0.6);
    for (let n = 1; n < 12; n++) seg(x0 + (w * n) / 12, y - h * 0.8, x0 + (w * n) / 12, y - 1, PALE, 0.14, 0.5);
    for (let n = 0; n < 15; n++) { g.beginPath(); g.rect(x0 + (w * (n + 0.14)) / 15, y - h * 0.95, (w * 0.72) / 15, h * 0.13); fill(`rgba(255,226,158,${0.95 * lit})`); }
    if (door) { g.beginPath(); g.rect(x0 + w * 0.16, y - h * 0.46, w * 0.042, h * 0.46); fill(door === 1 ? '#05070e' : '#0b0f1a'); ink(GOLD, door === 1 ? 1 : 0.75, 0.9); if (door === 1) { g.beginPath(); g.rect(x0 + w * 0.168, y - h * 0.4, w * 0.026, h * 0.4); fill(`rgba(${GOLD},0.45)`); } }
  };
  return { tevah, box, P };
}
