// 《慈经》全经十首偈的画面。没有情节：只画偈里数到的生命、母亲和孩子、心往外展开的样子，不加人、不加事。
// 从头到尾同一套说法：守着这份善意的人 = 金光；别的众生 = 蓝白光和蓝白线；母亲 = 橙光；恼怒、欺骗、贪求 = 红线。
// 善意到了哪里，哪里就多一层金色。最后不再投生：一圈一圈的线到头，回到第一刻那片静水。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';

const RED = '226,104,80', MOM = '244,164,96', LEAF = '142,200,170', HIDE = '#24335a', FAR = '#1b2748';
export const BEATS = [
  { at: '通达那寂静的境地', set: 'goal', dur: 5.5, p: { lit: 1 } },
  { at: '做人要正直', set: 'goal', dur: 5.5, p: { lit: 1, straight: 1, go: 1 } },
  { at: '还要肯听人劝', set: 'level', dur: 6.5, p: {} },
  { at: '事情少，过得简单轻便', set: 'bag', dur: 6.5, p: {} },
  { at: '也不贪恋施主', set: 'alms', dur: 8, p: {} },
  { at: '哪怕是一件小事', set: 'small', dur: 7, p: {} },
  { at: '愿一切众生快乐、安稳', set: 'wish', dur: 7, p: {} },
  { at: '会害怕逃走的也好', set: 'flee', dur: 6, p: {} },
  { at: '长的、大的', set: 'sizes', dur: 7.5, p: {} },
  { at: '看不见的', set: 'unseen', dur: 7, p: {} },
  { at: '住在远处的', set: 'far', dur: 7, p: {} },
  { at: '还在寻求出生的', set: 'eggs', dur: 6, p: {} },
  { at: '欺骗别人', set: 'lie', dur: 7, p: {} },
  { at: '看不起任何人', set: 'low', dur: 6, p: { flat: 1 } },
  { at: '因为敌对的念头', set: 'anger', dur: 7, p: {} },
  { at: '母亲会拼了性命', set: 'mother', dur: 6.5, p: {} },
  { at: '无边无量的心', set: 'dome', dur: 7.5, p: {} },
  { at: '向上，向下，向四方', set: 'six', dur: 7.5, p: {} },
  { at: '没有阻碍', set: 'walls', dur: 7, p: {} },
  { at: '站着、走着、坐着', set: 'four', dur: 8, p: {} },
  { at: '这就是在这里的', set: 'four', dur: 6, p: { home: 1 } },
  { at: '去掉对欲乐的贪求', set: 'clear', dur: 7.5, p: {} },
  { at: '不会再进入母胎', set: 'coil', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.goal = { lit: 0, straight: 0, go: 0 }; START.low = { flat: 0 }; START.four = { home: 0 };

const RND = (() => { const r = seeded(31); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的众生：[x, 深浅 0 远 1 近] */
const FOLK = (() => { const r = seeded(97), out = []; for (let n = 0; n < 900 && out.length < 74; n++) { const u = r() ** 1.1, x = L + r() * (R - L); if (Math.abs(x - 200) < 34 && u > 0.3) continue; if (out.some(([a, b]) => Math.hypot(a - x, (b - u) * 120) < 26)) continue; out.push([x, u, r()]); } return out; })();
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
  const { g, at, bale, coil, ell, fill, hills: ridge, ink, jar, light, moon, path, rage, ring, seg, sky } = K;
  const shape = (pts) => { g.beginPath(); pts.forEach((q, n) => { if (!n) g.moveTo(...q); else if (q.length === 2) g.lineTo(...q); else if (q.length === 4) g.quadraticCurveTo(...q); else g.bezierCurveTo(...q); }); };
  const hatch = (pts, x0, x1, y0, y1, a = 0.2, gap = 5) => { g.save(); shape(pts); g.closePath(); g.clip(); for (let x = x0; x < x1; x += gap) seg(x, y1, x + (y1 - y0) * 0.35, y0, PALE, a, 0.6); g.restore(); };
  const leg = (x, y, w, swing, c = HIDE, toes = 3, a = 1) => at(x, y, swing, () => { shape([[-w * 0.6, 0], [-w * 0.55, -y * 0.5, -w * 0.42, -y * 0.86], [-w * 0.6, -y], [w * 0.6, -y], [w * 0.42, -y * 0.86], [w * 0.55, -y * 0.5, w * 0.6, 0]]); fill(c); ink(LAMP, a, 1.2); for (let n = 0; n < toes; n++) { g.beginPath(); g.arc(-w * 0.38 + (n * w * 0.76) / Math.max(1, toes - 1), -y, w * 0.15, Math.PI, TAU); ink(GOLD, 0.8 * a, 0.8); } });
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
  const deer = (x, y, k, t, eat = 0) => at(x, y, 0, () => {
    g.scale(k, k); for (const [lx, ph, c] of [[-20, 0, 0.6], [16, 3.1, 0.6], [-25, 2.4, 1], [21, 5.4, 1]]) { const w = Math.sin(t + ph) * 5; shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink(LAMP, c, 3.2); shape([[lx, -32], [lx - 2 + w * 0.4, -17], [lx + w, 0]]); ink('36,51,90', 1, 1.3); }
    const D = [[-30, -34], [-36, -46, -26, -52], [-4, -56, 20, -52], [30, -46, 26, -32], [8, -26, -10, -30], [-22, -26, -30, -34]]; shape([[-29, -50], [-38, -50, -36, -40]]); ink(LAMP, 1, 2.4);
    at(21, -46, eat * 1.72, () => { shape([[-6, 6], [-2, -14, 6, -32], [12, -40, 20, -36], [30, -31, 33, -27], [31, -23, 22, -24], [15, -22, 14, -14], [10, 4, 6, 10]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); shape([[7, -34], [-4, -40, -6, -36], [0, -30, 8, -31]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1); ell(18, -31, 1.3, 1.3); fill(`rgba(${GOLD},1)`); for (const d of [0, 6]) { shape([[9 + d, -37], [2 + d, -52, 10 + d, -66]]); ink(GOLD, 0.95, 1.3); seg(5.5 + d, -49, 14 + d, -56, GOLD, 0.95, 1.1); seg(6 + d, -56, -1 + d, -64, GOLD, 0.95, 1.1); } });
    shape(D); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); for (let n = 0; n < 15; n++) { ell(-23 + (n % 8) * 5.4, -47 + (n > 7 ? 6 : 0) + (n % 2) * 2, 1.2, 1); fill(`rgba(${LAMP},0.85)`); }
  });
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
  const bowl = (x, y, k = 1, full = 0) => at(x, y, 0, () => { g.scale(k, k); if (full > 0) { shape([[-11, -9], [0, -9 - 9 * full, 11, -9]]); g.closePath(); fill('#d9cfae'); ink('255,244,214', 0.9, 0.8); } shape([[-13, -9], [-14, 4, -5, 6], [5, 6], [14, 4, 13, -9]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.4); ell(0, -9, 13, 2.8); ink(GOLD, 1, 1); });
  const thread = (x0, y0, x1, y1, k, c, a, w = 1.2, sag = 14, cut = 0) => { const q = (t) => [lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(Math.PI * t) * sag], part = (m, n) => { const pts = []; for (let i = 0; i <= 12; i++) pts.push(q(lerp(m, n, i / 12))); path(pts); ink(c, a, w); }; if (k <= 0.01) return; if (cut <= 0.01) part(0, k); else { part(0, 0.5 - cut * 0.42); part(0.5 + cut * 0.42, 1); } };

  const hills = (y, a = 0.8) => { ridge(y, L, R, a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  const ground = (y, c = '#101a35') => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 9; n++) seg(L, y + n * (4 + n), R, y + n * (4 + n), PALE, n ? 0.15 : 0.75, n ? 0.6 : 1.1); };
  const me = (x, y, now, a = 1, r = 5.4) => light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a);
  const halo = (x, y, now, a = 1, k = 1, c = GOLD) => { for (let n = 0; n < 3; n++) ring(x, y, (13 + n * 7 + Math.sin(now * 1.3 + n)) * k, c, a * (0.65 - n * 0.18), 1); };
  const haze = (x, y, rx, ry, a, c = GOLD) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(0.5, `rgba(${c},${0.2 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const steps = (x0, x1, y, a = 0.8) => { for (let x = x0, n = 0; x < x1 - 8; x += 11, n++) { ell(x, y + (n % 2) * 4, 2.6, 1.4); fill(`rgba(${GOLD},${a * lerp(0.35, 1, (x - x0) / (x1 - x0))})`); } };
  const grass = (y0, y1, m = 60) => { for (let n = 0; n < m; n++) { const [a, b, c] = RND[n + 60], x = L + a * (R - L), y = lerp(y0, y1, b), h = 5 + c * 5; for (const d of [-1, 0, 1]) { shape([[x + d, y], [x + d * 2, y - h * 0.6, x + d * 4, y - h + Math.abs(d) * 2]]); ink(LEAF, 0.45, 0.8); } } };
  const bird = (x, y, k, t, a = 1, c = LAMP) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(t) * 7; shape([[-13, 2], [-6, -4, 4, -3], [10, -6, 17, -1], [8, 3, 0, 5], [-7, 6, -13, 2]]); g.closePath(); fill(HIDE); ink(c, a, 1.2); seg(-12, 2, -21, 5, c, a, 1.2); seg(-12, 2, -21, 0, c, a, 1.2); for (const e of [0, 5]) { shape([[-1 + e, -3], [-6 + e, -11 - w, -13 + e, -13 - w * 1.3]]); ink(c, a * (e ? 0.6 : 1), 1.4); shape([[5 + e, -3], [0 + e, -9 - w, -13 + e, -13 - w * 1.3]]); ink(c, a * (e ? 0.6 : 1), 1); } ell(11, -2, 0.9, 0.9); fill(`rgba(${GOLD},${a})`); });
  const tortoise = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, 9]) { g.beginPath(); g.roundRect(e, -7, 7, 7, 2); fill(FAR); ink(LAMP, 1, 1); } shape([[17, -9], [27, -18, 32, -11], [32, -5, 17, -4]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.1); ell(28, -11, 0.9, 0.9); fill(`rgba(${GOLD},1)`); shape([[-20, -5], [-17, -25, 1, -25], [18, -24, 21, -5]]); g.closePath(); fill(HIDE); ink(LAMP, 1, 1.4); shape([[-9, -5], [-9, -17, 1, -18], [11, -17, 11, -5]]); ink(LAMP, 0.7, 0.9); seg(1, -18, 1, -25, LAMP, 0.7, 0.9); seg(-9, -13, -17, -15, LAMP, 0.7, 0.9); seg(11, -13, 18, -15, LAMP, 0.7, 0.9); });
  /** 蛇：从 x0 游到 x1 */
  const snake = (x0, x1, y, now, a = 1) => { const f = (x) => y + Math.sin(x * 0.075 - now * 1.2) * 6, pts = []; for (let x = x0; x <= x1; x += 3) pts.push([x, f(x)]); path(pts); ink(LAMP, a, 7); path(pts); ink('44,66,110', a, 4.6); for (let x = x0 + 10; x < x1 - 8; x += 9) { ell(x, f(x), 1.5, 1.1); fill(`rgba(${GOLD},${0.9 * a})`); } ell(x1 + 3, f(x1), 7.5, 4.6); fill('#2c426e'); ink(LAMP, a, 1.3); ell(x1 + 5, f(x1) - 1.5, 1, 1); fill(`rgba(${GOLD},${a})`); seg(x1 + 10, f(x1), x1 + 17, f(x1) - 2, RED, a, 1); seg(x1 + 10, f(x1), x1 + 17, f(x1) + 2, RED, a, 1); };
  const lake = (x, y, rx, ry, a, now) => { haze(x, y, rx * 1.9, ry * 7, 0.7 * a); ell(x, y, rx, ry); fill('#27477a'); ell(x, y, rx, ry); ink(lit(a), 0.95, 1.3); g.save(); ell(x, y, rx, ry); g.clip(); haze(x, y, rx, ry * 1.4, 1.5 * a); for (let n = -3; n <= 3; n++) seg(x - rx, y + n * ry * 0.27, x + rx, y + n * ry * 0.27, LAMP, 0.35, 0.6); g.restore(); };
  const lit = (a) => (a > 0.5 ? GOLD : LAMP);

  return {
    goal({ s, now, p }) {
      const H = 128, wind = 1 - p.straight; sky(1); hills(H, 0.9); ground(H); grass(150, 262, 70);
      lake(200, 134, 66, 7, p.lit, now); halo(200, 134, now, 0.6 * p.lit, 1.5);
      // 从脚下通到静水的路：先是弯的，正直了就是一条直路
      const px = (u) => 200 + wind * Math.sin(u * 8.6 + 0.4) * 78 * u, py = (u) => 141 + 175 * u ** 1.35, w = (u) => 3 + 34 * u ** 1.35, a = [], b = []; for (let u = 0; u <= 1.001; u += 0.02) { a.push([px(u) - w(u), py(u)]); b.push([px(u) + w(u), py(u)]); }
      path([...a, ...[...b].reverse()]); g.closePath(); fill('#2b3c69'); for (const e of [a, b]) { path(e); ink(PALE, 0.7, 1.1); const lead = e.slice(Math.min(49, Math.round((1 - p.lit) * 50))); path(lead); ink(GOLD, p.lit, 1.7); }
      const at0 = lerp(0.72, 0.36, p.go); for (let u = 0.74; u > at0 + 0.03; u -= 0.035) { ell(px(u), py(u), 1 + 3 * u, 0.6 + 1.4 * u); fill(`rgba(${GOLD},0.75)`); }
      me(px(at0), py(at0) - 6, now, 1, lerp(7, 5.4, p.go)); halo(px(at0), py(at0) - 6, now, 0.7);
    },
    level({ s, now }) {
      // 原来站在高处；有人开口劝，他就走下来，到跟对方一样高的地方听
      const h = (x) => 218 - 104 * ease((210 - x) / 130) * ease((x + 260) / 200), k = ramp(s, 1.6, 5), x = lerp(76, 226, k); sky(1); hills(206, 0.7); ground(217); grass(226, 262, 50);
      const pts = []; for (let q = L; q <= R; q += 5) pts.push([q, h(q)]); path([...pts, [R, 222], [L, 222]]); g.closePath(); fill('#1a2747'); path(pts); ink(PALE, 0.95, 1.4); g.save(); path([...pts, [R, 222], [L, 222]]); g.closePath(); g.clip(); for (let n = 1; n < 12; n++) { path(pts.map(([a, b]) => [a, b + n * 8])); ink(PALE, 0.2, 0.6); } g.restore();
      for (let q = 76, n = 0; q < x - 9; q += 11, n++) { ell(q, h(q) - 1, 2.6, 1.4); fill(`rgba(${GOLD},0.8)`); }
      const sy = 206; for (let n = 0; n < 4; n++) { const t = (now * 0.32 + n / 4) % 1; const aim = Math.atan2(h(x) - 10 - sy, x - 306); g.beginPath(); g.arc(306, sy, 12 + t * lerp(170, 58, k), aim - 0.42, aim + 0.42); ink(LAMP, 0.85 * Math.sin(Math.PI * Math.min(1, t + 0.12)), 1.4); }
      light(306, sy, 6, LAMP, 1); me(x, h(x) - 11, now, 1, 6.5); halo(x, h(x) - 11, now, ramp(s, 4.6, 6));
    },
    bag({ s, now }) {
      const k = ramp(s, 1.4, 4.8), x = lerp(92, 288, k), y = 222, a = lerp(1, 0.8, k); sky(1); hills(200, 0.8); ground(y - 6); grass(236, 262, 40);
      // 一大堆东西留在路边，只带走一只碗
      g.globalAlpha = a; bale(40, y, 46, 30, 1); bale(88, y, 40, 26, 1); bale(62, y - 29, 42, 26, 1); jar(120, y, 48, 1); jar(146, y + 1, 36, 1); coil(16, y, 13, 1); jar(98, y - 25, 24, 1); bale(60, y - 55, 26, 18, 1); g.globalAlpha = 1;
      const full = ramp(s, 4.6, 6) * 0.9; steps(170, x - 20, y + 5);
      const up = lerp(-62, 0, ramp(k, 0, 0.3)); me(x, y - 48 + up * 0.5, now, 1, 7); halo(x, y - 48 + up * 0.5, now, ramp(s, 4.6, 6), 1.2);
      if (k > 0.12) { g.globalAlpha = ramp(k, 0.12, 0.3); bowl(x, y - 10, 1.7, full); g.globalAlpha = 1; }
    },
    alms({ s, now }) {
      const H = 200; sky(1); hills(H - 6, 0.6); ground(H); const x = lerp(-20, 350, ramp(s, 0.2, 7.2)), y = 226;
      for (const q of [-340, -200, -75, 50, 170, 290, 415, 540, 680]) hut(q, H + 1, 1.25, 1, now);
      // 每家给一点饭，说声谢就走；想缠住他的红线一根根断掉
      [50, 170, 290].forEach((q, n) => { const near = ramp(x, q - 34, q - 6), gone = ramp(x, q + 4, q + 40); light(q, H + 6, 4, LAMP, 1); thread(q, H + 6, Math.min(x, q + 46), y - 15, near, RED, 1, 2.6, 13, gone * 0.42); });
      steps(-20, x - 14, y + 13); me(x, y - 15, now, 1, 6); bowl(x, y + 5, 1.25, 0.85 * ramp(x, 60, 330)); halo(x, y - 15, now, 1);
    },
    small({ s, now }) {
      const H = 178; sky(1); hills(H, 0.8); ground(H); grass(196, 262, 50);
      const SPOT = [196, 226], k = ramp(s, 0.2, 2.4), k2 = ramp(s, 3.4, 6.4);
      // 路上一点小小的红：明白人都在看着它
      path([[L, 208], [R, 208], [R, 246], [L, 246]]); g.closePath(); fill('#22305a'); seg(L, 208, R, 208, PALE, 0.8, 1.1); seg(L, 246, R, 246, PALE, 0.8, 1.1);
      const WISE = [[136, 146], [200, 134], [264, 146]], look = ramp(s, 1.6, 3); for (const [x, y] of WISE) { for (let t = 0; t < look; t += 0.09) { const m = t + 0.045; seg(lerp(x, SPOT[0], t), lerp(y, SPOT[1], t), lerp(x, SPOT[0], m), lerp(y, SPOT[1], m), LAMP, 0.65, 1); } light(x, y, 5, LAMP, 1); ring(x, y, 11, LAMP, 0.6, 0.9); }
      haze(...SPOT, 26, 18, 0.9, RED); for (let n = 0; n < 7; n++) { const t = Math.PI + (n / 6) * Math.PI; seg(SPOT[0], SPOT[1] + 4, SPOT[0] + Math.cos(t) * 9, SPOT[1] + 4 + Math.sin(t) * 11, RED, 1, 1.7); }
      const way = (t) => [lerp(140, 330, t), 227 + 30 * Math.sin(Math.PI * cl(t * 1.45))], done = []; for (let x = 20; x <= lerp(20, 140, k); x += 4) done.push([x, 227]); for (let t = 0; t <= k2 + 0.001 && k2 > 0; t += 0.03) done.push(way(t)); if (done.length > 1) { path(done); ink(GOLD, 0.9, 1.8); }
      const [x, y] = k2 > 0 ? way(k2) : [lerp(20, 140, k), 227]; me(x, y, now, 1, 6.5); halo(x, y, now, k2 > 0 ? k2 : ramp(s, 2.2, 3) * 0.5);
    },
    wish({ s, now }) {
      const H = 146, C = [200, 208], r = ramp(s, 0.6, 6) * 760; sky(1); hills(H, 1); ground(H);
      for (const [x, y, k] of [[74, 172, 0.62], [330, 178, 0.7], [-90, 180, 0.7], [-240, 172, 0.6], [500, 172, 0.6], [650, 182, 0.7]]) hut(x, y, k, 0.25 + 0.75 * ramp(r, Math.abs(x - 200) - 10, Math.abs(x - 200) + 50), now);
      // 他心里的愿一圈圈传开，传到谁，谁就亮起来
      for (let n = 0; n < 6; n++) { const q = r > 700 ? ((now * 0.09 + n / 6) % 1) * 420 : r - n * 30; if (q > 6) { ell(C[0], C[1], q, q * 0.3); ink(GOLD, 0.7 * (1 - Math.min(0.85, q / 480)) * (n ? 0.7 : 1), 1.2); } }
      for (const [x, u, v] of FOLK) { const y = lerp(H + 5, 262, u), on = ramp(r, Math.hypot(x - C[0], (y - C[1]) * 3) - 8, Math.hypot(x - C[0], (y - C[1]) * 3) + 45); light(x, y, lerp(1.6, 3.6, u) * lerp(0.75, 1.15, on), LAMP, lerp(0.35, 1, on)); ring(x, y, lerp(5, 10, u), GOLD, 0.8 * on, 0.9); }
      haze(C[0], C[1], 90, 40, 1); me(C[0], C[1], now, 1, 8); 
    },
    flee({ s, now }) {
      const H = 212, k = ramp(s, 0.2, 4), on = ramp(s, 3.6, 5.6), run = (1 - ramp(s, 3.4, 5.4)) * now * 9; sky(1); hills(H - 14, 0.8); ground(H); grass(H + 6, 262, 60);
      haze(104, 150, 120, 92, 0.75 * on); haze(300, 185, 92, 60, 0.85 * on);
      tree(104, H + 4, 1.16, 1, now); for (const e of [-1, 0, 1]) { shape([[104 + e * 4, H + 4], [104 + e * 14, H + 18, 104 + e * 34, H + 24 + (e ? 0 : 6)]]); ink(PALE, 0.7, 2); }
      deer(lerp(190, 332, k), H + 2 - Math.abs(Math.sin(run)) * 7, 0.92, run); deer(lerp(140, 226, k), H + 22 - Math.abs(Math.sin(run + 1)) * 7, 0.92, run + 1);
      [[236, 70], [282, 48], [326, 78]].forEach(([x, y], n) => bird(lerp(130 + n * 12, x, k), lerp(112, y, k), 0.95, now * 7 + n));
    },
    sizes({ s, now }) {
      const H = 200; sky(1); hills(H - 8, 0.7); ground(H); grass(H + 4, 215, 40); const on = (n) => ramp(s, 0.2 + n * 1.05, 1.3 + n * 1.05), show = (n, f) => { const k = on(n); g.globalAlpha = lerp(0.16, 1, k); f(); g.globalAlpha = 1; };
      haze(200, 240, 200, 16, 0.6 * on(0)); show(0, () => snake(26, 356, 240, now));
      haze(112, 160, 100, 66, 0.7 * on(1)); elephant(110, H + 4, 1.12, 0, { a: lerp(0.16, 1, on(1)), now });
      haze(254, 170, 60, 50, 0.7 * on(2)); show(2, () => deer(252, H + 4, 0.82, 0));
      haze(342, 192, 44, 26, 0.8 * on(3)); show(3, () => tortoise(338, H + 5, 1.15));
      // 细小的：一队蚂蚁
      show(4, () => { for (let n = 0; n < 9; n++) { const x = 196 + n * 20 + ((now * 5) % 20), y = 219 + Math.sin(x * 0.12) * 1.5; for (const d of [-4, 0, 4]) { ell(x + d, y, 2.3 - (d ? 0 : 0.7), 1.9 - (d ? 0 : 0.5)); fill(`rgba(${GOLD},1)`); } for (const d of [-2, 0, 2]) seg(x + d, y, x + d * 2, y + 5, GOLD, 0.9, 0.8); } });
    },
    unseen({ s, now }) {
      const H = 134, k = ramp(s, 1.8, 6); sky(1); hills(H, 0.9);
      const q = g.createLinearGradient(0, H, 0, 290); q.addColorStop(0, '#1d3a68'); q.addColorStop(1, '#081022'); g.fillStyle = q; g.fillRect(L - 300, H, R - L + 600, 500);
      [[122, 66], [196, 44], [270, 74], [-60, 60], [470, 52], [600, 80], [-220, 74]].forEach(([x, y], n) => bird(x + Math.sin(now * 0.4 + n) * 6, y, 1.25, now * 4 + n * 2));
      // 水面底下的，平时看不见；金光照下去，才知道都在
      haze(200, 200, 60 + 420 * k, 30 + 80 * k, 0.85 * k); g.save(); path([[200 - 30 - 330 * k, 134], [200 + 30 + 330 * k, 134], [200 + 80 + 560 * k, 300], [200 - 80 - 560 * k, 300]]); g.closePath(); g.globalAlpha = 0.16 * k; fill(`rgba(${GOLD},1)`); g.globalAlpha = 1; g.restore();
      [[104, 172, 0.72, 1], [214, 200, 1.05, 1], [318, 168, 0.66, -1], [82, 232, 0.8, 1], [322, 234, 0.85, -1], [-60, 190, 0.8, 1], [-200, 226, 0.9, 1], [470, 196, 0.85, -1], [610, 228, 0.9, -1]].forEach(([x, y, z, d], n) => { const a = ramp(k, Math.abs(x - 200) / 620, Math.abs(x - 200) / 620 + 0.35); if (a < 0.01) return; g.save(); g.globalAlpha = a; g.translate(x + Math.sin(now * 0.5 + n * 2) * 7, y); g.scale(d, 1); fish(0, 0, z, now + n); g.restore(); });
      for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 7) pts.push([x, H + n * 4 + Math.sin(x * 0.05 + now * 1.3 + n) * 1.6]); path(pts); ink(LAMP, n ? 0.35 - n * 0.06 : 1, n ? 0.7 : 1.5); }
    },
    far({ s, now }) {
      // 一层一层往远处去：脚边、田野、山脚、最远的山上
      const LAY = [[92, 34, '#141f3e', 1.7, 5.2], [126, 24, '#16234a', 2.2, 3.9], [160, 17, '#1a2a55', 3, 2.6], [200, 11, '#1e3060', 4.2, 1.3]]; sky(1);
      LAY.forEach(([y0, h, c, r, t0], m) => {
        const f = (x) => y0 - h * (0.6 + 0.42 * Math.sin(x * (0.016 - m * 0.002) + m * 2.1) + 0.24 * Math.sin(x * 0.034 + m * 4)), pts = []; for (let x = L; x <= R; x += 5) pts.push([x, f(x)]); const on = ramp(s, t0, t0 + 1.1);
        path([...pts, [R, 700], [L, 700]]); g.closePath(); fill(c); path(pts); ink(on > 0.02 ? GOLD : PALE, lerp(0.6, 0.95, on), 1.3); for (let n = 1; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 5])); ink(PALE, 0.17, 0.6); }
        for (let n = 0; n < 13 - m * 2; n++) { const x = L + ((n + 0.5) / (13 - m * 2)) * (R - L) + (RND[n + m * 17][0] - 0.5) * 50; if (m === 3 && Math.abs(x - 200) < 50) continue; const y = f(x) + 7 + m * 3; light(x, y, r, LAMP, lerp(0.3, 1, on)); ring(x, y, r * 2.6, GOLD, 0.85 * on, 0.9); }
        if (m === 1) for (const x of [96, 292, -120, 520]) hut(x, f(x) + 9, 0.36, on, now); if (m === 2) for (const x of [150, 330, -40, 600]) hut(x, f(x) + 12, 0.6, on, now); if (m === 3) { hut(78, f(78) + 28, 1.1, on, now); tortoise(312, f(312) + 32, 1.1); }
      });
      haze(200, 226, 120, 46, 1); me(200, 226, now, 1, 8); halo(200, 226, now, 1, 1.2);
    },
    eggs({ s, now }) {
      const on = ramp(s, 1.4, 5); sky(1); hills(262, 0.7);
      shape([[L, 262], [-100, 232, 60, 226], [220, 218, 420, 190], [620, 160, R, 150]]); ink(PALE, 0.95, 15); shape([[L, 262], [-100, 232, 60, 226], [220, 218, 420, 190], [620, 160, R, 150]]); ink('30,43,74', 1, 12);
      [[-300, 236], [-150, 228], [-30, 220], [22, 214], [378, 184], [440, 176], [560, 164], [690, 152]].forEach(([x, y], n) => { for (let m = 0; m < 3; m++) leafAt(x + m * 13 - 8, y - 8 - (m % 2) * 9, 0.4 + m * 0.6 + Math.sin(now + n) * 0.1, 0.95); });
      haze(200, 160, 160, 90, 0.4 + 0.6 * on);
      const nest = (a, b) => { ell(200, 188, 104, 26, 0, a, b); };
      nest(0, TAU); fill('#241f26'); nest(Math.PI, TAU); ink(GOLD, 0.7, 1.4);
      // 左边两只已经出壳，右边三个蛋里的正要出来
      [[134, 172, 0], [172, 178, 1.7]].forEach(([x, y, t]) => at(x, y, 0, () => { const b = Math.sin(now * 2 + t) * 1.5, open = 3 + 1.6 * Math.sin(now * 3.2 + t); shape([[-17, 16], [-22, -8, -4, -14], [16, -14, 17, 16]]); g.closePath(); fill('#2c3d69'); ink(LAMP, 1, 1.4); shape([[-12, 2], [-6, -8, 5, -3], [2, 8, -13, 9]]); g.closePath(); fill(FAR); ink(LAMP, 0.8, 1); for (let n = 0; n < 3; n++) seg(-9 + n * 4, 2, -11 + n * 4, 7, LAMP, 0.5, 0.7); g.translate(4, -22 + b); path([[7, -5], [20, -9 - open], [10, 0]]); g.closePath(); fill('#c99a45'); ink('255,226,158', 1, 1.1); path([[9, 1], [19, 1 + open * 0.6], [6, 6]]); g.closePath(); fill('#c99a45'); ink('255,226,158', 1, 1.1); ell(0, 0, 11.5, 11); fill('#2c3d69'); ink(LAMP, 1, 1.4); ell(4, -3, 1.7, 1.7); fill(`rgba(${GOLD},1)`); for (const d of [-1, 0, 1]) { shape([[-2 + d * 2, -11], [-4 + d * 3, -15, -8 + d * 3, -17]]); ink(LAMP, 1, 1); } }));
      [[214, 172, -0.14], [246, 170, 0.06], [277, 176, 0.24]].forEach(([x, y, r], n) => at(x, y, r + Math.sin(now * 5 + n) * 0.03 * on, () => { const E = [[0, -27], [15, -25, 19, 2], [18, 20, 0, 21], [-18, 20, -19, 2], [-15, -25, 0, -27]]; shape(E); g.closePath(); fill('#34466f'); g.save(); shape(E); g.closePath(); g.clip(); haze(0, 0, 26, 30, 2 * on * (0.85 + 0.15 * Math.sin(now * 2 + n))); g.restore(); shape(E); g.closePath(); ink(LAMP, 1, 1.5); for (let m = 0; m < 9; m++) { const [a, b] = RND[m + n * 9]; ell((a - 0.5) * 24, (b - 0.5) * 32, 0.9, 0.9); fill(`rgba(${LAMP},0.6)`); } light(0, 2, 4 * on, GOLD, on); if (n === 1) { const c = [[-17, -9], [-10, -13], [-5, -6], [1, -13], [7, -7], [12, -13], [17, -9]]; path(c.slice(0, 1 + Math.ceil(on * 6))); ink('255,240,200', on, 1.5); } }));
      ell(200, 190, 104, 30, 0, 0, Math.PI); g.lineTo(96, 190); ell(200, 190, 104, 34, 0, 0, Math.PI); fill('#3a2f2a'); for (let n = 0; n < 74; n++) { const [a, b, c] = RND[n + 100], t = 0.1 + a * (Math.PI - 0.2), e = 0.35 + b * 0.68, x = 200 + Math.cos(t) * 104 * (0.55 + e * 0.45), y = 190 + Math.sin(t) * 34 * e, d = (c - 0.5) * 0.7; seg(x - 15, y - 15 * d, x + 15, y + 15 * d, n % 3 ? '176,140,96' : GOLD, 0.8, 1.1); }
    },
    lie({ s, now }) {
      const H = 214, X = 200, say = ramp(s, 0.1, 1), see = ramp(s, 1.2, 2.6), out = ramp(s, 4, 5.8); sky(1); hills(H - 12, 0.8); ground(H); grass(H + 12, 262, 40);
      light(62, H - 14, 8, LAMP, 1); light(338, H - 14, 8, LAMP, 1); halo(62, H - 14, now, out); halo(338, H - 14, now, out);
      // 递给别人的罐子外面金光闪闪，里面藏着刺；刺倒干净了，里外才一样
      haze(X, 144, 110, 90, 0.75 * say); jar(X, H + 6, 134, 1);
      g.save(); ell(X, 154, 33, 35); g.clip(); g.globalAlpha = see; g.fillStyle = '#070b18'; g.fillRect(150, 100, 100, 110); g.globalAlpha = 1; haze(X, 154, 60, 60, 1.7 * out); g.restore(); if (see > 0.01) { ell(X, 154, 33, 35); ink(GOLD, see, 1.6); }
      light(X, 154, 8, GOLD, out);
      for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU + 0.2, [a, b] = RND[n + 30], x0 = X + Math.cos(t) * 13, y0 = 154 + Math.sin(t) * 13, gx = X + (n % 2 ? 1 : -1) * (46 + a * 52), k = ramp(out, 0, 0.9), x = lerp(x0, gx, k), y = lerp(y0, H + 9 + b * 14, k) - Math.sin(Math.PI * k) * 40; at(x, y, lerp(t, (n % 2 ? 0.2 : 2.9) + b * 0.4, k), () => { path([[-8 * see, -3], [15 * see, 0], [-8 * see, 3]]); g.closePath(); fill(`rgba(${RED},${see * lerp(1, 0.7, k)})`); }); }
    },
    low({ now, p }) {
      const k = 1 - p.flat, W = 46, HS = [30, -24, 92, -38, 58, -14, 74, -34, 20, 66, -28]; sky(1); hills(200, 0.8); ground(238);
      // 原来有高有低；高的下来，低的上来，大家一样高、一样亮
      for (let n = -9; n <= 13; n++) { const h = HS[((n % 11) + 11) % 11] * k, x = 200 + (n - 2) * W - W / 2, top = 206 - h, c = 0.7; g.beginPath(); g.rect(x, top, W, 330 - top); fill('#1a2747'); ink(PALE, 0.9, 1.2); for (let y = top + 7, m = 0; y < 270; y += 9, m++) { seg(x + 2, y, x + W - 2, y, PALE, 0.22, 0.6); seg(x + 9 + (m % 2) * 14, y, x + 9 + (m % 2) * 14, y + 9, PALE, 0.2, 0.6); seg(x + 33 - (m % 2) * 8, y, x + 33 - (m % 2) * 8, y + 9, PALE, 0.2, 0.6); } const r = 6 + h * 0.035, a = lerp(1, 0.55, cl(-h / 40)); light(x + W / 2, top - 13, r, LAMP, a); ring(x + W / 2, top - 13, 13, GOLD, p.flat, 1.2); }
      if (p.flat > 0.02) seg(L, 193, R, 193, GOLD, 0.4 * p.flat, 1);
    },
    anger({ s, now }) {
      const H = 208, A = [96, 188], B = [312, 188], mad = ramp(s, 0.1, 1.2) * (1 - ramp(s, 3.6, 5.2)), stop = ramp(s, 3.2, 5.6); sky(1); hills(H, 0.8); ground(H); grass(H + 8, 262, 40);
      haze(A[0], A[1], 90, 70, mad, RED); if (mad > 0.02) for (const [dx, w, h] of [[-15, 9, 30], [14, 9, 36], [-1, 13, 56]]) { const X = A[0] + dx, y = A[1] + 18, H1 = h * mad * (1 + 0.08 * Math.sin(now * 7 + dx)), sway = Math.sin(now * 4 + dx) * 3; g.beginPath(); g.moveTo(X, y); g.bezierCurveTo(X - w * 1.5, y - H1 * 0.2, X - w * 0.7, y - H1 * 0.6, X + sway, y - H1); g.bezierCurveTo(X + w * 0.5, y - H1 * 0.6, X + w * 1.5, y - H1 * 0.25, X, y); g.closePath(); fill(`rgba(${RED},${0.3 * mad})`); ink(RED, mad, 1.6); }
      // 想要对方受苦的念头像箭一样飞出去；念头放下了，箭落在半路上
      for (let n = 0; n < 7; n++) { const go = ramp(s, 0.7 + n * 0.22, 3.3 + n * 0.1), x = lerp(120, 208 + (n % 4) * 16, go), y0 = 150 + n * 11, fall = stop ** 2, y = lerp(lerp(188, y0, go), H + 8 + (n % 3) * 11, fall), r = lerp((y0 - 184) * 0.003, 0.35 + (n % 3) * 0.24 - (n % 2) * 0.6, fall); if (go > 0.02) at(x - fall * 20 + n * 5 * fall, y, r, () => { const a = lerp(1, 0.55, stop); seg(-17, 0, 14, 0, RED, a, 1.8); path([[21, 0], [11, -4.5], [11, 4.5]]); g.closePath(); fill(`rgba(${RED},${a})`); for (const d of [0, 4]) { seg(-17 + d, 0, -22 + d, -4, RED, a, 1.1); seg(-17 + d, 0, -22 + d, 4, RED, a, 1.1); } }); }
      light(A[0], A[1], 8, mad > 0.4 ? RED : LAMP, 1); halo(A[0], A[1], now, stop, 1.2); light(B[0], B[1], 8 * lerp(0.7, 1, Math.max(stop, 1 - ramp(s, 0.6, 2))), LAMP, 1); halo(B[0], B[1], now, stop, 1.2);
    },
    mother({ s, now }) {
      const H = 226, C = [84, 208], M = [218, 186], up = ramp(s, 1, 3.4); sky(1); hills(H - 8, 0.8); ground(H); hut(84, H + 2, 2.5, 0.5, now); for (const x of [-215, -350]) tree(x, H + 2, 0.9, 1, now);
      // 害处从右边逼过来（红线），母亲挡在门口，后面的孩子一点没碰着
      for (let n = 0; n < 17; n++) { const y = 84 + n * 9.4, end = M[0] + 26 + Math.sqrt(Math.max(0, 1 - ((y - M[1]) / 112) ** 2)) * 26, x = lerp(R, end, ramp(s, 0.2 + (n % 5) * 0.12, 2.2)) + Math.sin(now * 7 + n * 2.3) * 4, pts = []; for (let q = 0; q <= 90; q++) pts.push([x + q * 6, y + Math.sin(q * 0.42 + n * 1.7) * 3.4 * Math.min(1, q / 4)]); path(pts); ink(RED, 0.75, 1.6); path([[x, y], [x + 10, y - 4], [x + 10, y + 4]]); g.closePath(); fill(`rgba(${RED},0.9)`); }
      haze(M[0], M[1], 130, 120, 0.9 * up, MOM); for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(M[0] - 78, M[1], 96 + n * 5, -0.86 * up - 0.02, 0.4 * up); ink(MOM, up * (1 - n * 0.14), n ? 1 : 2.6); }
      light(M[0], M[1], 10 * (1 + 0.05 * Math.sin(now * 3)), MOM, 1); { const pts = []; for (let t = 0; t <= up; t += 0.05) pts.push([lerp(M[0], C[0], t), lerp(M[1], C[1], t) - Math.sin(Math.PI * t) * 16]); if (pts.length > 1) { path(pts); ink(MOM, 0.95, 1.6); } }
      haze(C[0], C[1], 34, 34, 0.5 + 0.5 * up, MOM); light(C[0], C[1], 5, LAMP, 1); ring(C[0], C[1], 11, MOM, up, 1.1);
    },
    dome({ s, now }) {
      const H = 214, C = [200, 196], r = 34 + 760 * ramp(s, 1.2, 7) ** 1.7; sky(1); hills(H - 10, 0.9); ground(H); grass(H + 8, 262, 50);
      const on = (x, y = H) => ramp(r, Math.hypot(x - C[0], y - C[1]) - 20, Math.hypot(x - C[0], y - C[1]) + 30), dim = (x, f) => { g.globalAlpha = lerp(0.3, 1, on(x)); f(); g.globalAlpha = 1; };
      haze(C[0], C[1], r * 1.15, r * 1.1, 0.75);
      dim(60, () => tree(48, H + 2, 0.8, 1, now)); dim(120, () => deer(120, H + 6, 0.66, 0)); elephant(286, H + 4, 0.7, 0, { a: lerp(0.3, 1, on(286)), now }); dim(376, () => hut(392, H + 2, 0.9, 1, now)); [[96, 70], [268, 58], [320, 96]].forEach(([x, y], n) => { g.globalAlpha = lerp(0.3, 1, on(x, y)); bird(x, y, 0.95, now * 4 + n); g.globalAlpha = 1; });
      for (const x of [-60, -330, 520, 690]) dim(x, () => hut(x, H + 2, 0.9, 1, now)); for (const x of [-180, 610]) dim(x, () => tree(x, H + 2, 0.8, 1, now)); dim(450, () => deer(450, H + 6, 0.66, 0)); dim(-250, () => deer(-250, H + 6, 0.66, 0));
      [[84, 236], [150, 246], [246, 240], [318, 246], [360, 234], [30, 242], [-30, 240], [-120, 246], [-220, 238], [430, 244], [500, 236], [580, 246], [660, 238], [-300, 244]].forEach(([x, y]) => { light(x, y, 3.4, LAMP, lerp(0.35, 1, on(x, y))); ring(x, y, 8.5, GOLD, 0.8 * on(x, y), 0.9); });
      // 护着一个的那圈光，一直大到看不见边
      const free = ramp(s, 6, 7.4); for (let n = 0; n < 4; n++) ring(C[0], C[1], r - n * 6, n ? GOLD : '255,226,158', (1 - n * 0.24), n ? 1 : 2.2); for (let n = 0; n < 5; n++) { const t = (now * 0.1 + n / 5) % 1; ring(C[0], C[1], 24 + t * 330, GOLD, free * 0.55 * (1 - t), 1.1); }
      me(C[0], C[1], now, 1, 8);
    },
    six({ s, now }) {
      const H = 172, C = [200, 132], up = ramp(s, 0.3, 2.2), dn = ramp(s, 2.4, 4.3), sd = ramp(s, 4.5, 6.6); sky(1); hills(H, 0.6);
      const q = g.createLinearGradient(0, H, 0, 290); q.addColorStop(0, '#1d3a68'); q.addColorStop(1, '#0b1630'); g.fillStyle = q; g.fillRect(L - 300, H, R - L + 600, 500);
      const isle = (x, w, h) => { shape([[x - w, H + 2], [x - w * 0.6, H - h, x, H - h], [x + w * 0.6, H - h, x + w, H + 2]]); g.closePath(); fill('#1c2a50'); ink(PALE, 0.95, 1.3); for (let n = 1; n < 4; n++) { shape([[x - w * (1 - n * 0.17), H], [x - w * 0.5, H - h + n * 6, x, H - h + n * 6], [x + w * 0.5, H - h + n * 6, x + w * (1 - n * 0.17), H]]); ink(PALE, 0.25, 0.6); } };
      const beam = (a0, a1, k, far, m) => { for (let n = 0; n < m; n++) { const a = lerp(a0, a1, (n + 0.5) / m), e = 18 + far * k; if (k < 0.02) continue; seg(C[0] + Math.cos(a) * 18, C[1] + Math.sin(a) * 18, C[0] + Math.cos(a) * e, C[1] + Math.sin(a) * e, GOLD, 0.6, 1.2); const t = (now * 0.35 + n * 0.37) % 1; ell(C[0] + Math.cos(a) * lerp(18, e, t), C[1] + Math.sin(a) * lerp(18, e, t), 1.8, 1.8); fill(`rgba(255,226,158,${1 - t})`); } };
      haze(200, 60, 90, 90, 0.7 * up); haze(200, 225, 110, 60, 0.8 * dn); haze(200, 150, 420, 34, 0.8 * sd);
      isle(200, 58, 26); isle(48, 62, 16); isle(352, 62, 16); isle(-160, 76, 20); isle(560, 76, 20); hut(46, H - 13, 0.72, 0.3 + 0.7 * sd, now); hut(354, H - 13, 0.72, 0.3 + 0.7 * sd, now); hut(-160, H - 16, 0.8, 0.3 + 0.7 * sd, now); hut(560, H - 16, 0.8, 0.3 + 0.7 * sd, now);
      beam(-2.15, -0.99, up, 118, 7); beam(1.05, 2.09, dn, 112, 7); beam(-0.17, 0.17, sd, 560, 3); beam(Math.PI - 0.17, Math.PI + 0.17, sd, 560, 3);
      [[128, 34], [200, 8], [272, 36]].forEach(([x, y], n) => { g.globalAlpha = lerp(0.3, 1, up); bird(x, y, 1.05, now * 4 + n * 2); g.globalAlpha = 1; });
      [[136, 226, 1, 0.68], [262, 222, -1, 0.68], [206, 250, 1, 0.6]].forEach(([x, y, d, z], n) => { g.save(); g.globalAlpha = lerp(0.2, 1, dn); g.translate(x + Math.sin(now * 0.6 + n) * 4, y); g.scale(d, 1); fish(0, 0, z, now + n); g.restore(); });
      for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 7) pts.push([x, H + 2 + n * 5 + Math.sin(x * 0.05 + now * 1.2 + n) * 1.3]); path(pts); ink(LAMP, n ? 0.28 : 0.9, n ? 0.6 : 1.3); }
      me(C[0], C[1], now, 1, 8); halo(C[0], C[1], now, 1, 1.05);
    },
    walls({ s, now }) {
      const H = 218; sky(1); hills(H - 12, 0.8); ground(H); const fall = (x) => ramp(s, 0.9 + Math.abs(x - 200) / 95, 2.6 + Math.abs(x - 200) / 95), far = 30 + 700 * ramp(s, 1.6, 6.4);
      haze(200, 190, far, 60, 1); { const e = Math.min(far, 700); for (const d of [0, 8, 16]) seg(200 - e, 200 - d, 200 + e, 200 - d, GOLD, 0.55 - d * 0.02, 1.3); }
      // 一道道墙倒下来，光就通过去了
      const WX = [-370, -290, -210, -130, -50, 28, 86, 144, 256, 314, 372, 450, 530, 610, 690, 770];
      for (const wx of WX) { const f = fall(wx); for (let r = 0; r < 11; r++) for (let c = 0; c < 2; c++) { const n = ((wx + 400) * 3 + r * 7 + c * 13) % 250, [a, b, d] = RND[Math.floor(n)], k = ease(f * 2 - (1 - r / 11) * 0.9), x0 = wx - 9 + c * 9 + (r % 2) * 2, y0 = H - 9 - r * 9.6, x = lerp(x0, wx - 4 + (a - 0.5) * 42, k), y = lerp(y0, H + 1 + b * 13, k * k), rot = k * (d - 0.5) * 3; at(x + 4.5, y + 4, rot, () => { g.beginPath(); g.rect(-4.3, -4.2, 8.6, 8.6); fill('#2a3558'); ink(k > 0.5 ? PALE : RED, lerp(0.95, 0.6, k), 1); }); } }
      [-330, -250, -170, -90, -10, 57, 115, 285, 343, 411, 490, 570, 650, 730].forEach((x) => { const on = ramp(far, Math.abs(x - 200) - 10, Math.abs(x - 200) + 40); light(x, 192, 5.4, LAMP, lerp(0.5, 1, on)); ring(x, 192, 12, GOLD, on, 1.1); });
      me(200, 192, now, 1, 8); halo(200, 192, now, 1);
    },
    four({ s, now, p, B }) {
      const H = 220, t = B.p.home ? 9 : s, h = p.home; sky(1); hills(H - 10, 0.8);
      const m = cl(t / 7.6); if (!h) moon(lerp(60, 340, m), 78 - Math.sin(Math.PI * m) * 40, 1); else moon(340, 78, 1 - h);
      // 守住了，这块地方本身就成了一座光的住处
      if (h > 0.01) { haze(200, 160, 260, 170, 1.1 * h); for (let n = 0; n < 5; n++) { ell(200, 118, (206 - n * 9) * lerp(0.6, 1, h), (96 - n * 8) * h, 0, Math.PI, TAU); ink(n ? GOLD : '255,226,158', h * (1 - n * 0.17), n ? 1 : 2.4); } for (let n = 0; n < 17; n++) { const a = Math.PI * (1 + (n + 0.5) / 17); seg(200 + Math.cos(a) * 172, 118 + Math.sin(a) * 66 * h, 200 + Math.cos(a) * 204, 118 + Math.sin(a) * 94 * h, GOLD, 0.6 * h, 0.9); } seg(-10, 118, 410, 118, GOLD, h, 2.2); seg(-6, 125, 406, 125, GOLD, 0.6 * h, 1); for (const x of [2, 108, 212, 300, 398]) { const y = lerp(H, 125, h); for (const d of [-5, 0, 5]) seg(x + d, H, x + d, y, GOLD, d ? 0.95 : 0.4, d ? 1.4 : 0.8); seg(x - 9, H, x + 9, H, GOLD, h, 2); if (h > 0.9) seg(x - 9, 130, x + 9, 130, GOLD, 1, 2); } light(200, 20, 4, GOLD, h); }
      ground(H); grass(H + 12, 262, 36); if (h > 0.01) for (let n = 0; n < 3; n++) seg(-14 - n * 8, H + 3 + n * 5, 414 + n * 8, H + 3 + n * 5, GOLD, h * (0.9 - n * 0.2), 1.4);
      const POSE = [[52, 176, 11, 30], [152, 184, 13, 25], [254, 200, 17, 17], [350, 209, 34, 9]], T = [[0.2, 1.2], [1.9, 3.4], [3.9, 5], [5.5, 6.8]];
      // 坐的草席、躺的草席
      for (const [x, w] of [[254, 30], [350, 44]]) { ell(x, H + 7, w, 6); fill('#4a3b28'); ink(GOLD, 0.95, 1.2); for (let n = -3; n <= 3; n++) seg(x + n * w * 0.24 - 3, H + 3, x + n * w * 0.24 + 3, H + 11, GOLD, 0.35, 0.7); }
      { const k = ramp(t, 1.7, 3.6); for (let n = 0; n < 11; n++) if (n / 11 < k) { ell(84 + n * 13, H + 8 + (n % 2) * 4, 3, 1.5); fill(`rgba(${GOLD},0.85)`); } }
      POSE.forEach(([x, y, rx, ry], n) => { const on = ramp(t, ...T[n]); if (on < 0.01) return; haze(x, y, rx * 3, ry * 2.4, on); for (let q = 0; q < 3; q++) { ell(x + (n === 1 ? Math.sin(now * 2) * 2 * (1 - h) : 0), y, rx + q * 5, ry + q * 5, n === 1 ? 0.16 : 0); ink(GOLD, on * (0.95 - q * 0.27), q ? 1 : 1.7); } light(x + (n === 1 ? Math.sin(now * 2) * 2 * (1 - h) : 0), y, 5.6, GOLD, on); });
    },
    clear({ s, now }) {
      const H = 176, k = ramp(s, 0.4, 6.4), x = lerp(74, 306, k), y = 206; sky(1); hills(H, 0.4 + 0.6 * k); lake(300, H + 6, 78, 6, k, now); g.fillStyle = 'rgba(0,0,0,0)'; g.fillStyle = '#101a35'; g.fillRect(L - 300, H + 13, R - L + 600, 600); for (let n = 1; n < 8; n++) seg(L, H + 13 + n * (4 + n), R, H + 13 + n * (4 + n), PALE, 0.15, 0.6);
      // 各种固执的看法 = 一团缠在一起的线；光从里面直直走出来，前面的静水就看清楚了
      const C = [LAMP, '190,150,232', '140,214,196', PALE]; for (let n = 0; n < 15; n++) { const [a, b, c, d] = RND[n + 200]; at(74 + (a - 0.5) * 34, 172 + (b - 0.5) * 26, c * 3, () => { const pts = []; for (let q = 0; q <= 60; q++) { const u = (q / 60) * TAU; pts.push([Math.cos(u * 2 + d * 6) * (56 + a * 26), Math.sin(u * 3 + b * 6) * (34 + c * 26)]); } path(pts); ink(C[n % 4], 0.6, 1); }); }
      // 想抓住他的享受：香果、花、满满的罐子
      const PULL = [[140, 246, 3.6], [202, 248, 4.7], [264, 246, 5.7]]; for (const [n, [px, py, t]] of PULL.entries()) { const got = ramp(s, t - 1.3, t - 0.4), cut = ramp(s, t, t + 0.9); thread(px, py - 12, Math.min(x, px + 44), y, got, RED, 0.95, 2, 9, cut * 0.55); haze(px, py - 6, 34, 26, 0.9, '226,150,120'); if (n === 1) { flower(px, py - 8, 20, 1, '232,150,190'); flower(px, py - 8, 11, 1, '255,214,230'); } else if (n === 2) jar(px, py + 8, 42, 1); else for (const [a, b] of [[-10, 0], [10, 0], [0, -14]]) { ell(px + a, py + b - 3, 10, 9.5); fill('#a8642e'); ink('255,206,150', 1, 1.1); seg(px + a, py + b - 12, px + a + 3, py + b - 17, LEAF, 1, 1.2); } }
      seg(74, y, x, y, GOLD, 0.95, 2); haze(x, y, 90, 60, 0.4 + 0.6 * k); me(x, y, now, 1, 7.5); halo(x, y, now, k, 1.15);
    },
    coil({ s, now }) {
      const H = 186, r = 27, c = 9.2, X = 236, Y = 122, k = ramp(s, 0.2, 7.2), END = 344; sky(1); hills(H, 0.9);
      const q = g.createLinearGradient(0, H, 0, 290); q.addColorStop(0, '#27477a'); q.addColorStop(1, '#0d1832'); g.fillStyle = q; g.fillRect(L - 300, H, R - L + 600, 500); for (let n = 0; n < 8; n++) seg(L, H + n * (5 + n), R, H + n * (5 + n), LAMP, n ? 0.2 : 0.95, n ? 0.6 : 1.3);
      // 一世一世，一圈又一圈，每一圈是一个暖橙色的母胎，里面一点小光；到这里线不再绕回去，平平地停在静水上
      const f0 = -12 * TAU + Math.PI, total = Math.PI - f0, seen = lerp(total - 2.9 * TAU, total + 3.2, k) , P = (d) => { const f = Math.min(Math.PI, f0 + d), over = Math.max(0, d - total); return [X + c * (f - Math.PI) + -r * Math.sin(f) + (over / 3.2) * (END - X), Y + r * Math.cos(f) * 1.0]; };
      const pts = []; for (let d = 0; d < seen; d += 0.12) pts.push(P(d)); pts.push(P(seen)); path(pts); ink(PALE, 0.4, 5); path(pts); ink(GOLD, 1, 1.9);
      for (let n = 0; n < 12; n++) { const d = n * TAU + Math.PI; if (d > seen) continue; const x = X + c * (f0 + d - Math.PI); ell(x, Y + 5, 12.5, 20); fill(`rgba(${MOM},0.3)`); haze(x, Y + 5, 20, 28, 1, MOM); light(x, Y + 6, 4, LAMP, 1); }
      const [x, y] = P(seen), done = ramp(s, 6, 7.8); haze(x, y, 100, 80, 0.3 + 0.7 * done); me(x, y, now, 1, 7.5); halo(x, y, now, done, 1.25); if (done > 0.01) { haze(x, H + 40, 60, 40, 0.8 * done); light(x, H + (H - y) * 0.55, 6, GOLD, 0.6 * done); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
