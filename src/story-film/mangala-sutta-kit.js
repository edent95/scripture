// 《吉祥经》《转法轮经》共用的画笔：佛的光、树、鹿、草屋、火、红钩……都在 kit.js 的画笔上再搭一层。
// 佛 = 带一圈光芒的金光，和《卡拉玛经》同一种画法；天神 = 白光；草屋、鹿的画法跟巴利文别的几章一致。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, seeded } from './kit.js';

export const RED = '226,104,80', ORA = '244,164,96', PINK = '236,196,216', SAGE = '236,214,164', WHITE = '246,248,255', LEAF = '142,200,170', DARK = '#17233f', HIDE = '#24335a';
const GRASS = (() => { const r = seeded(31); return Array.from({ length: 220 }, () => [L + r() * (R - L), r(), 5 + r() * 5]); })();

export function brushes(K) {
  const { g, at, ell, fill, hills: ridge, ink, light, path, ring, seg } = K;
  const shape = (pts) => { g.beginPath(); pts.forEach((q, n) => { if (!n) g.moveTo(...q); else if (q.length === 2) g.lineTo(...q); else if (q.length === 4) g.quadraticCurveTo(...q); else g.bezierCurveTo(...q); }); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const dash = (f, d = [3, 4]) => { g.save(); g.setLineDash(d); f(); g.setLineDash([]); g.restore(); };
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const ground = (y, c = '#111a33') => { g.fillStyle = c; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const hills = (y, a = 0.8) => ridge(y, L, R, a);
  const grass = (y0, y1, m = 60) => { for (let n = 0; n < m; n++) { const [x, b, h] = GRASS[n], y = lerp(y0, y1, b); for (const d of [-1, 0, 1]) { shape([[x + d, y], [x + d * 2, y - h * 0.6, x + d * 4, y - h + Math.abs(d) * 2]]); ink(LEAF, 0.4, 0.8); } } };
  /** 一条线画到 q（0–1）为止 */
  const part = (pts, q) => { if (q <= 0) return pts.slice(0, 1); const n = cl(q) * (pts.length - 1), m = Math.floor(n), out = pts.slice(0, m + 1); if (m < pts.length - 1) out.push([lerp(pts[m][0], pts[m + 1][0], n - m), lerp(pts[m][1], pts[m + 1][1], n - m)]); return out; };
  const curve = (x0, y0, cx, cy, x1, y1, n = 30) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const along = (pts, q) => part(pts, q).at(-1);
  /** 走过的脚印：沿着一条线，画到 q */
  const steps = (pts, q, c = GOLD, a = 0.8, gap = 11) => { if (pts.length < 8) pts = pts.slice(1).flatMap((b, n) => Array.from({ length: 41 }, (_, m) => [lerp(pts[n][0], b[0], m / 40), lerp(pts[n][1], b[1], m / 40)])); let d = gap, last = pts[0], k = 0; for (const p of part(pts, q)) { d += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; if (d >= gap) { d = 0; k++; ell(p[0], p[1] + (k % 2 ? 1.6 : -1.6), 2.5, 1.4); fill(`rgba(${c},${a})`); } } };

  /** 佛：金光加一圈光芒，不画样子 */
  const buddha = (x, y, now, k = 1, a = 1) => dim(a, () => { glow(x, y, 80 * k, 70 * k, GOLD, 0.24); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + now * 0.03, q = (n % 2 ? 25 : 32) * k; seg(x + Math.cos(t) * 18 * k, y + Math.sin(t) * 18 * k, x + Math.cos(t) * q, y + Math.sin(t) * q, GOLD, 0.7, 0.9); } ring(x, y, 14 * k, GOLD, 0.85, 1.1); light(x, y, 6.6 * k * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, 1); });
  /** 坐的地方：一块矮石座 */
  const seat = (x, y, w = 34) => { ell(x, y, w, w * 0.2); fill('#22304f'); ink(GOLD, 0.8, 1); };
  /** 天神：白光，四周一圈柔的长线 */
  const deva = (x, y, now, k = 1, a = 1) => dim(a, () => { glow(x, y, 90 * k, 80 * k, WHITE, 0.3); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU - now * 0.04, q = (n % 2 ? 19 : 27) * k * (0.95 + 0.05 * Math.sin(now * 1.7 + n)); seg(x + Math.cos(t) * 11 * k, y + Math.sin(t) * 11 * k, x + Math.cos(t) * q, y + Math.sin(t) * q, WHITE, 0.7, 0.8); } light(x, y, 6 * k, WHITE, 1); });
  /** 一个人往 a0 方向说话：一道道弧 */
  const say = (x, y, a0, a = 1, far = 80, c = LAMP, now = 0, w = 0.5) => { for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(x, y, 13 + t * far, a0 - w, a0 + w); ink(c, 0.9 * Math.sin(Math.PI * cl(t + 0.12)) * a, 1.3); } };

  /** 树：根在 (x, y)，高约 100k。lit 被照亮多少 */
  const tree = (x, y, k, now, lit = 1, m = 0) => at(x, y, 0, () => {
    g.scale(m % 2 ? -k : k, k); const c = lit > 0.5 ? LEAF : '96,132,140', a = lerp(0.5, 1, lit);
    shape([[-8, 0], [-3, -20, -4, -52], [4, -52], [3, -20, 9, 0]]); g.closePath(); fill(DARK); ink(PALE, 0.85 * a, 1.2); for (let n = 0; n < 4; n++) seg(-2 + n * 1.4, -6 - n * 8, -1.6 + n * 1.2, -18 - n * 8, PALE, 0.35 * a, 0.6);
    for (const [bx, by, rx, ry] of [[-27, -64, 23, 17], [28, -67, 24, 18], [-12, -88, 25, 18], [16, -92, 23, 17], [1, -68, 24, 16]]) {
      const sx = bx + Math.sin(now * 0.8 + bx + m) * 1.2; ell(sx, by, rx, ry); fill(lit > 0.5 ? '#1c3340' : '#17243c'); ink(c, 0.75 * a, 1);
      for (let n = 0; n < 9; n++) { const t = n * 2.4, q = Math.sqrt((n + 0.4) / 9) * 0.82, lx = sx + Math.cos(t) * rx * q, ly = by + Math.sin(t) * ry * q; g.beginPath(); g.arc(lx, ly, 3.4, 0.5 + n, 3.4 + n); ink(c, 0.6 * a, 0.8); }
    }
    for (const [bx, by] of [[-22, -66], [22, -70], [-6, -84]]) { shape([[0, -50], [bx * 0.4, by * 0.9, bx, by]]); ink(PALE, 0.55 * a, 1); }
  });
  /** 鹿，和《慈经》同一头 */
  const deer = (x, y, k, t, eat = 0, flip = 1) => at(x, y, 0, () => {
    g.scale(k * flip, k); for (const [lx, ph, c] of [[-20, 0, 0.6], [16, 3.1, 0.6], [-25, 2.4, 1], [21, 5.4, 1]]) { const w = Math.sin(t + ph) * 5; shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink(LAMP, c, 3.2); shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink('36,51,90', 1, 1.3); }
    shape([[-29, -50], [-38, -50, -36, -40]]); ink(LAMP, 1, 2.4);
    at(21, -46, eat * 1.72, () => { shape([[-6, 6], [-2, -14, 6, -32], [12, -40, 20, -36], [30, -31, 33, -27], [31, -23, 22, -24], [15, -22, 14, -14], [10, 4, 6, 10]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); shape([[7, -34], [-4, -40, -6, -36], [0, -30, 8, -31]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1); ell(18, -31, 1.3, 1.3); fill(`rgba(${GOLD},1)`); for (const d of [0, 6]) { shape([[9 + d, -37], [2 + d, -52, 10 + d, -66]]); ink(GOLD, 0.95, 1.3); seg(5.5 + d, -49, 14 + d, -56, GOLD, 0.95, 1.1); seg(6 + d, -56, -1 + d, -64, GOLD, 0.95, 1.1); } });
    shape([[-30, -34], [-36, -46, -26, -52], [-4, -56, 20, -52], [30, -46, 26, -32], [8, -26, -10, -30], [-22, -26, -30, -34]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); for (let n = 0; n < 15; n++) { ell(-23 + (n % 8) * 5.4, -47 + (n > 7 ? 6 : 0) + (n % 2) * 2, 1.2, 1); fill(`rgba(${LAMP},0.85)`); }
  });
  /** 草顶屋子，底边中点在 (x, y)。lit 窗里的灯 */
  const hut = (x, y, w, h, lit, now, n = 0) => at(x, y, 0, () => {
    const e = h * 0.52; g.beginPath(); g.rect(-w / 2, -e, w, e); fill(DARK); ink(PALE, 0.75, 1); for (let q = 1; q < 4; q++) seg(-w / 2 + 2, -e + (e * q) / 4, w / 2 - 2, -e + (e * q) / 4, PALE, 0.18, 0.5);
    shape([[-w * 0.64, -e + 3], [-w * 0.42, -h * 1.02, 0, -h], [w * 0.42, -h * 1.02, w * 0.64, -e + 3]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let q = -5; q <= 5; q++) { shape([[q * w * 0.05, -h + Math.abs(q) * 0.5], [q * w * 0.1, -h * 0.8, q * w * 0.118, -e + 2]]); ink(PALE, 0.32, 0.6); }
    const c = `rgba(255,214,140,${lit * (0.88 + 0.12 * Math.sin(now * 1.7 + n))})`; for (const [rx, ry, rw, rh] of [[-w * 0.1, -e * 0.74, w * 0.2, e * 0.74], [w * 0.24, -e * 0.7, w * 0.13, e * 0.3]]) { g.beginPath(); g.rect(rx, ry, rw, rh); fill('#0a1022'); g.beginPath(); g.rect(rx, ry, rw, rh); fill(c); ink(GOLD, 0.6 + 0.3 * lit, 0.8); }
    if (lit > 0.02) glow(0, -e * 0.4, w * 0.9, e, GOLD, 0.28 * lit);
  });
  const bowl = (x, y, k = 1, full = 0) => at(x, y, 0, () => { g.scale(k, k); if (full > 0.02) { shape([[-11, -9], [0, -9 - 11 * full, 11, -9]]); g.closePath(); fill('#d9cfae'); ink('255,244,214', 0.9, 0.8); } shape([[-13, -9], [-14, 4, -5, 6], [5, 6], [14, 4, 13, -9]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.3); if (full <= 0.02) { ell(0, -9, 13, 2.8); ink(GOLD, 1, 1); } });
  const flower = (x, y, r, c = PINK, a = 1) => { for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(x + Math.cos(t) * r * 0.6, y + Math.sin(t) * r * 0.6, r * 0.42, r * 0.24, t); fill(`rgba(${c},${0.35 * a})`); ink(c, a, 0.9); } ell(x, y, r * 0.22, r * 0.22); fill(`rgba(${GOLD},${a})`); };
  const bird = (x, y, k, now, flap = 0, flip = 1, c = LAMP) => at(x, y, 0, () => { g.scale(k * flip, k); if (flap) { const w = Math.sin(now * 7) * 7; for (const e of [0, 5]) { shape([[-1 + e, -3], [-6 + e, -11 - w, -13 + e, -13 - w * 1.3]]); ink(c, e ? 0.6 : 1, 1.4); shape([[5 + e, -3], [e, -9 - w, -13 + e, -13 - w * 1.3]]); ink(c, e ? 0.6 : 1, 1); } } seg(-12, 2, -22, 5, c, 1, 1.3); seg(-12, 2, -22, 1, c, 1, 1.3); shape([[-13, 2], [-6, -5, 4, -4], [10, -8, 17, -2], [8, 4, 0, 6], [-7, 6, -13, 2]]); g.closePath(); fill(HIDE); ink(c, 1, 1.3); if (!flap) { shape([[3, -1], [-4, 5, -12, 3]]); ink(c, 0.8, 0.9); seg(-1, 6, -1, 11, GOLD, 1, 1); seg(3, 5, 3, 11, GOLD, 1, 1); } ell(11, -2.6, 1, 1); fill(`rgba(${GOLD},1)`); });

  /** 火：外红、中橙、里金，底在 (x, y) */
  const tongue = (x, y, w, h, sw) => { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - w * 1.15, y - h * 0.06, x - w * 0.95, y - h * 0.42, x - w * 0.2 + sw * 0.4, y - h * 0.62); g.quadraticCurveTo(x + sw * 0.5, y - h * 0.8, x + sw, y - h); g.bezierCurveTo(x + w * 0.35 + sw * 0.6, y - h * 0.66, x + w * 1.2, y - h * 0.42, x + w * 0.85, y - h * 0.16); g.quadraticCurveTo(x + w * 0.5, y, x, y); g.closePath(); };
  const flame = (x, y, h, now, n = 0, a = 1, c = RED, c2 = ORA) => { if (h < 1.5 || a <= 0.02) return; const H = h * (0.93 + 0.07 * Math.sin(now * 4.3 + n * 1.9)), sw = Math.sin(now * 3.4 + n * 2.1) * h * 0.08; tongue(x, y, h * 0.26, H, sw); fill(`rgba(${c},${0.3 * a})`); ink(c, a, h > 26 ? 1.3 : 0.9); if (h > 9) { tongue(x, y, h * 0.17, H * 0.66, sw * 0.6); fill(`rgba(${c2},${0.34 * a})`); ink(c2, 0.85 * a, 0.8); } if (h > 20) { tongue(x, y, h * 0.08, H * 0.36, sw * 0.3); fill(`rgba(255,226,158,${0.6 * a})`); } };
  const smoke = (x, y, a, now, n = 0, h = 34) => { if (a <= 0.02) return; const pts = []; for (let q = 0; q <= h; q += 2) pts.push([x + Math.sin(q * 0.2 + now * 1.2 + n) * (1 + q * 0.12), y - q]); path(pts); ink(PALE, 0.42 * a, 0.9); };
  /** 油灯：碟子和一点火，底在 (x, y) */
  const lamp = (x, y, k, now, lit = 1) => { glow(x, y - 10 * k, 46 * k, 40 * k, GOLD, 0.32 * lit); shape([[x - 11 * k, y - 6 * k], [x - 8 * k, y, x, y], [x + 8 * k, y, x + 13 * k, y - 7 * k]]); g.closePath(); fill('#1a2747'); ink(GOLD, 0.95, 1.1); flame(x + 9 * k, y - 6 * k, 20 * k * lit, now, x, 1, ORA, GOLD); };

  /** 渴求：一根根带钩的红藤，从 (x, y) 往外长 */
  const hooks = (x, y, r, a, now, m = 11) => { if (a <= 0.01) return; glow(x, y, r, r, RED, 0.45 * a); for (let n = 0; n < m; n++) { const t = (n / m) * TAU + 0.2, len = r * (n % 2 ? 0.92 : 0.72) * a, pts = []; for (let i = 0; i <= 14; i++) { const q = i / 14, w = t + Math.sin(q * 4 + now * 1.1 + n) * 0.16 * q; pts.push([x + Math.cos(w) * len * q, y + Math.sin(w) * len * q]); } path(pts); ink(RED, 0.95, 1.5); const [ex, ey] = pts.at(-1), z = r * 0.09; g.beginPath(); g.arc(ex + Math.cos(t + 1.57) * z, ey + Math.sin(t + 1.57) * z, z, t - 1.57, t + 2.2); ink(RED, 0.95 * a, 1.4); } };
  /** 一根长满刺的枝条 */
  const thorns = (pts, c = RED, a = 1, k = 1) => { path(pts); ink(c, a, 1.6 * k); for (let n = 1; n < pts.length - 1; n += 2) { const [x, y] = pts[n], [x1, y1] = pts[n + 1], t = Math.atan2(y1 - y, x1 - x) + (n % 4 === 1 ? 1.2 : -1.2); path([[x - Math.cos(t + 1.57) * 1.8 * k, y - Math.sin(t + 1.57) * 1.8 * k], [x + Math.cos(t) * 7 * k, y + Math.sin(t) * 7 * k], [x + Math.cos(t + 1.57) * 1.8 * k, y + Math.sin(t + 1.57) * 1.8 * k]]); fill(`rgba(${c},${0.7 * a})`); ink(c, a, 0.8); } };
  /** 苦：一点暗下去的光，被一团红绳缠住。loose 松开多少 */
  const tangle = (x, y, r, a, now, loose = 0) => { if (a <= 0.01) return; glow(x, y, r * 1.2, r * 1.2, RED, 0.4 * a); light(x, y, r * 0.15, LAMP, 0.65 * a); for (let m = 0; m < 3; m++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.008) { const t = q * TAU; pts.push([x + r * (1 + loose) * (0.62 * Math.sin(t * (2 + m) + m * 1.3 + Math.sin(now * 0.6) * 0.05) + 0.34 * Math.sin(t * 5 + m)), y + r * (1 + loose) * (0.6 * Math.cos(t * 3 + m * 0.8) + 0.34 * Math.sin(t * (4 - m) + m * 2))]); } path(pts); ink(RED, a * (1 - loose), 1.5 - m * 0.2); } };
  /** 一池静水 */
  const pool = (x, y, rx, ry, lit = 1) => { glow(x, y, rx * 1.8, ry * 6, GOLD, 0.3 * lit); ell(x, y, rx, ry); fill('#27477a'); ink(lit > 0.5 ? GOLD : LAMP, 0.95, 1.2); g.save(); ell(x, y, rx, ry); g.clip(); for (let n = -3; n <= 3; n++) seg(x - rx, y + n * ry * 0.27, x + rx, y + n * ry * 0.27, LAMP, 0.35, 0.6); g.restore(); };
  /** 从近处通到远处的路：u 从 0（远）到 1（近） */
  const road = (x0, y0, x1, y1, w0, w1, { bend = 0, c = '#2b3c69', edge = PALE, a = 0.8 } = {}) => { const A = [], B = [], p = (u) => { const v = u ** 1.35; return [lerp(x0, x1, v) + Math.sin(u * Math.PI) * bend, lerp(y0, y1, v), lerp(w0, w1, v)]; }; for (let u = 0; u <= 1.001; u += 0.04) { const [x, y, w] = p(u); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill(c); for (const e of [A, B]) { path(e); ink(edge, a, 1.1); } return p; };

  return { ...K, along, bird, bowl, buddha, curve, dash, deer, deva, dim, flame, flower, glow, grass, ground, hills, hooks, hut, lamp, part, pool, road, say, seat, shape, smoke, steps, tangle, thorns, tree, ease };
}
