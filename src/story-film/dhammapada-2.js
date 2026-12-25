// 《法句经》第 2 章（不放逸品）十二首偈的画面。说法照第 1 章：一点光 = 一颗心，未定蓝白，恶与贪 红，清净、警醒 金；佛陀不画。
// 这一品的比喻：两条路、洪水淹不没的岛、财宝、高楼与山顶、快马与瘦马、一路烧过去的火。
// 后面几品（3 到 7）共用的器物也放在这里（shelf）：都是古印度有的东西，方柱、筒形草顶、圆肚陶罐、泥灯、独木舟。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

export const RED = '226,104,80', ORA = '244,164,96', LEAF = '142,200,170', PINK = '240,176,190', WALL = '#17233f', LAND = '#111a33', STRAW = '226,196,130';
export const RND = (() => { const r = seeded(211); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;
export const curve = (x0, y0, cx, cy, x1, y1, n = 24) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
export const part = (pts, q) => pts.slice(0, Math.max(2, Math.round(cl(q) * pts.length)));
/** 散开站的一群光：[x, y, 半径, 随机] */
export const spread = (seed, n, x0, x1, y0, y1, gap, skip = () => false) => { const r = seeded(seed), out = []; for (let t = 0; t < 9000 && out.length < n; t++) { const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()); if (skip(x, y) || out.some(([a, b]) => Math.hypot(a - x, (b - y) * 1.5) < gap)) continue; out.push([x, y, lerp(2.2, 4, (y - y0) / (y1 - y0 || 1)), r()]); } return out.sort((a, b) => a[1] - b[1]); };

/** 几品共用的器物。K 是 kit 的画笔 */
export function shelf(K) {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const G = props(K), { shape } = G;
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01 || rx <= 0 || ry <= 0) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const ground = (y, c = LAND, a = 0.7) => { g.fillStyle = c; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, a, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  /** 平地的夜景：天、远山、地 */
  const night = (y, { clear = 0.9, far = 0.7, c } = {}) => { sky(clear); hills(y - 2, L, R, far); ground(y, c); };
  const mind = (x, y, r, now, { red = 0, gold = 0, a = 1 } = {}) => { const q = r * (1 + 0.05 * Math.sin(now * 2.2)); light(x, y, q, LAMP, a * (1 - Math.max(red, gold))); light(x, y, q, RED, a * red); light(x, y, q, GOLD, a * gold); };
  const tuft = (x, y, k, c = LEAF) => { for (const e of [-1, -0.4, 0.3, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2 * k, y - 6 * k, x + e * 6 * k, y - 10 * k); ink(c, 0.7, 0.9); } };
  const tufts = (y0, y1, m = 26, k = 0.7) => { for (let n = 0; n < m; n++) { const [q, w, e] = RND[n + 60]; tuft(L + ((n + q) / m) * (R - L), lerp(y0, y1, w), k * (0.6 + e * 0.6)); } };
  /** 草顶小屋，底边中点在 (x, y)。lit 门里的灯 */
  const hut = (x, y, k, now, lit = 1, c = ORA) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-26, -30, 52, 30); fill(WALL); ink(PALE, 0.8, 1.1); g.beginPath(); g.moveTo(-36, -27); g.quadraticCurveTo(-20, -54, 0, -57); g.quadraticCurveTo(20, -54, 36, -27); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -5; n <= 5; n++) seg(n * 2.4, -55, n * 6.2, -28, PALE, 0.3, 0.6); g.beginPath(); g.rect(-6, -21, 12, 21); fill('#0b1226'); if (lit > 0.01) fill(`rgba(${c},${lit * (0.75 + 0.1 * Math.sin(now * 1.7 + x))})`); ink(lit > 0.3 ? c : PALE, 0.9, 1); });
  /** 古印度的木构楼：方柱、栏杆、筒形草顶，脊上一排小尖顶。底边中点 (x, y)，宽 w，fl 层，每层高 h */
  const hall = (x, y, w, h, fl = 1, { lit = 0, now = 0 } = {}) => at(x, y, 0, () => {
    for (let f = 0; f < fl; f++) { const W = w * (1 - f * 0.17), Y = -f * h;
      g.beginPath(); g.rect(-W / 2, Y - h, W, h); fill('#131d38'); if (lit) { const q = g.createLinearGradient(0, Y - h, 0, Y); q.addColorStop(0, `rgba(${ORA},${0.1 * lit})`); q.addColorStop(1, `rgba(${ORA},${0.38 * lit})`); g.fillStyle = q; g.fillRect(-W / 2, Y - h, W, h); }
      const m = Math.max(3, Math.round(W / 26)); for (let n = 0; n <= m; n++) { const px = -W / 2 + (n / m) * W; g.beginPath(); g.rect(px - 2.4, Y - h, 4.8, h); fill('#2a3658'); ink(PALE, 0.85, 1); }
      for (const d of [4, 8.5, 13]) seg(-W / 2, Y - d, W / 2, Y - d, STRAW, 0.6, 1); // 三道横栏
      g.beginPath(); g.rect(-W / 2 - 6, Y - h - 4, W + 12, 5); fill('#22304f'); ink(STRAW, 0.9, 1.1); }
    const W = w * (1 - (fl - 1) * 0.17) / 2 + 9, Y = -fl * h - 4, r = Math.min(30, h * 0.8);
    g.beginPath(); g.moveTo(-W, Y); g.quadraticCurveTo(-W + 1, Y - r, -W * 0.62, Y - r); g.lineTo(W * 0.62, Y - r); g.quadraticCurveTo(W - 1, Y - r, W, Y); g.closePath(); fill('#3c3626'); ink(STRAW, 1, 1.3);
    for (let n = -9; n <= 9; n++) seg((n / 9) * W * 0.62, Y - r, (n / 9) * W * 0.96, Y, STRAW, 0.35, 0.7); seg(-W * 0.86, Y - r * 0.5, W * 0.86, Y - r * 0.5, STRAW, 0.4, 0.8);
    for (let n = -2; n <= 2; n++) { const px = n * W * 0.27; seg(px, Y - r, px, Y - r - 7, STRAW, 1, 1.2); ell(px, Y - r - 4, 2, 2.4); fill(`rgb(${GOLD})`); }
  });
  /** 圆肚陶罐，底在 (x, y)，高 h：没有耳朵 */
  const pot = (x, y, h, a = 1, c = '#4a3428', line = ORA) => at(x, y, 0, () => { shape([[-h * 0.2, -h], [-h * 0.13, -h * 0.86], [-h * 0.62, -h * 0.72, -h * 0.58, -h * 0.2, -h * 0.16, 0], [h * 0.16, 0], [h * 0.58, -h * 0.2, h * 0.62, -h * 0.72, h * 0.13, -h * 0.86], [h * 0.2, -h]]); g.closePath(); fill(c); ink(line, a, 1.3); ell(0, -h, h * 0.2, h * 0.045); fill('#0c1428'); ink(line, a, 1.1); for (const k of [0.6, 0.53]) { g.beginPath(); g.ellipse(0, -h * k, h * 0.42, h * 0.07, 0, 0.12, Math.PI - 0.12); ink(line, 0.6 * a, 0.9); } });
  const bowl = (x, y, w, a = 1, c = '#2a2430', line = ORA) => at(x, y, 0, () => { g.beginPath(); g.moveTo(-w / 2, -w * 0.4); g.quadraticCurveTo(-w * 0.42, 0, 0, 0); g.quadraticCurveTo(w * 0.42, 0, w / 2, -w * 0.4); g.closePath(); fill(c); ink(line, a, 1.4); ell(0, -w * 0.4, w / 2, w * 0.09); fill('#0c1428'); ink(line, a, 1.2); });
  /** 一条火舌，根在 (x, y)，高 h */
  const flame = (x, y, h, now, a = 1, t = 0) => { if (a <= 0.01 || h <= 0.5) return; for (const [k, c, o] of [[1, '190,70,48', 0.75], [0.7, '240,140,70', 0.9], [0.4, '255,226,158', 1]]) { const H = h * k * (1 + 0.08 * Math.sin(now * 7 + t)), w = H * 0.3, sw = Math.sin(now * 4.2 + t) * h * 0.09 * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - w * 1.5, y - H * 0.12, x - w * 0.7, y - H * 0.55, x + sw, y - H); g.bezierCurveTo(x + w * 0.9, y - H * 0.5, x + w * 1.5, y - H * 0.12, x, y); fill(`rgba(${c},${a * o})`); } };
  const smoke = (x, y, h, now, a = 1, c = PALE) => { if (a <= 0.01) return; for (const e of [-1, 1]) { const pts = []; for (let q = 0; q <= 1.001; q += 0.08) pts.push([x + e * 2 + Math.sin(q * 6 - now * 1.6 + e) * (2 + q * 7), y - q * h]); path(pts); ink(c, 0.5 * a, 1.1); } };
  /** 浅口泥灯，嘴朝右，火头在嘴上 */
  const lamp = (x, y, k, now, on = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-12, -8], [-11, 0, 0, 0], [9, 0, 15, -9], [8, -7, -12, -8]]); g.closePath(); fill('#5a3a28'); ink(ORA, 1, 1.2); if (on > 0.01) { glow(13, -16, 34, 34, ORA, 0.5 * on); flame(13, -8, 17 * on, now, 1, x); } });
  /** 往前收的火：几条火舌连成一堆，底下可以有柴 */
  const fire = (x, y, w, h, now, a = 1, wood = true) => { glow(x, y - h * 0.4, w * 1.6, h * 1.5, RED, 0.5 * a); if (wood) for (const e of [-1, 1]) { seg(x - e * w * 0.6, y + 2, x + e * w * 0.45, y - 5, '120,82,60', 1, 5); seg(x - e * w * 0.6, y + 2, x + e * w * 0.45, y - 5, ORA, 0.6, 0.8); } for (const [d, k] of [[-0.38, 0.55], [0.38, 0.6], [-0.18, 0.8], [0.2, 0.86], [0, 1]]) flame(x + d * w, y, h * k, now, a, d * 9); };
  /** 大树：根在 (x, y)，全高约 120k */
  const tree = (x, y, k, now, { c = '#1f4048', line = LEAF, bare = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k);
    shape([[-9, 0], [-4, -10, -5, -46], [-18, -58, -30, -66], [-14, -62, -2, -58], [0, -70, -3, -88], [5, -74, 5, -58], [16, -64, 28, -72], [16, -56, 6, -46], [4, -12, 11, 0]]); g.closePath(); fill('#2c3557'); ink(PALE, 0.9, 1.2); for (const d of [-2, 1.5]) seg(d, -6, d, -42, PALE, 0.35, 0.7);
    if (bare < 1) dim(1 - bare, () => { const W = (cx) => Math.sin(now * 0.7 + cx) * 1.2, B = [[-46, -66, 17], [46, -68, 17], [-32, -84, 20], [34, -86, 20], [-12, -96, 21], [14, -98, 21], [0, -78, 26], [-22, -68, 17], [24, -70, 17], [2, -110, 15]]; for (const d of [-40, -31, 33, 43]) seg(d, -62, d + 1, -62 + 24 + (d % 7) * 2, PALE, 0.5, 0.9); for (const pass of [0, 1]) for (const [cx, cy, r] of B) { ell(cx + W(cx), cy, r + (pass ? 0 : 1.3), r * 0.7 + (pass ? 0 : 1.3)); fill(pass ? c : `rgb(${line})`); } for (const [cx, cy, r] of B) for (let n = 0; n < 5; n++) { const t = n * 2.4 + cx, q = r * 0.72 * Math.sqrt((n + 0.5) / 5); ell(cx + W(cx) + Math.cos(t) * q, cy + Math.sin(t) * q * 0.66, 3, 1.5, t); ink(line, 0.6, 0.8); } });
    else for (const [a, b, d, e] of [[-30, -66, -42, -84], [-30, -66, -44, -68], [28, -72, 40, -92], [28, -72, 44, -74], [-3, -88, -12, -106], [-3, -88, 6, -108]]) seg(a, b, d, e, PALE, 0.9, 1.1); });
  /** 远一点的一片树林，沿着地平线 */
  const woods = (y, x0, x1, k = 0.5, now = 0) => { for (let x = x0, n = 0; x <= x1; x += 58 * k, n++) tree(x + RND[n][0] * 18 * k, y, k * (0.8 + RND[n][1] * 0.45), now, { c: '#193440' }); };
  /** 一串脚印 */
  const prints = (pts, c = GOLD, a = 0.9, k = 1) => pts.forEach(([x, y], n) => { ell(x, y + (n % 2 ? 3.6 : -3.6) * k, 5 * k, 2.3 * k); fill(`rgba(${c},${a})`); });
  /** 箭：箭头在 (x, y)，朝 a */
  const arrow = (x, y, a, len, c = LAMP, al = 1, head = c) => at(x, y, a, () => dim(al, () => { seg(-len, 0, -4, 0, c, 1, 1.7); path([[1, 0], [-7, -2.6], [-10, 0], [-7, 2.6]]); g.closePath(); fill(`rgb(${head})`); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) seg(-len + 9 - n * 3, 0, -len + 5 - n * 3, e * 3, c, 0.9, 0.9); }));
  /** 花：从正面看 */
  const flower = (x, y, r, c = PINK, m = 6, rot = 0, a = 1) => dim(a, () => { for (let n = 0; n < m; n++) at(x, y, (n / m) * TAU + rot, () => { const w = Math.min(0.46, 2.6 / m) * r; g.beginPath(); g.moveTo(0, -r * 0.1); g.bezierCurveTo(-w * 1.1, -r * 0.4, -w * 0.7, -r * 0.82, 0, -r * 1.12); g.bezierCurveTo(w * 0.7, -r * 0.82, w * 1.1, -r * 0.4, 0, -r * 0.1); fill(`rgba(${c},0.42)`); ink(c, 0.95, 0.9); }); ell(x, y, r * 0.24, r * 0.24); fill(`rgb(${GOLD})`); });
  /** 带梗的花，根在 (x, y) */
  const stem = (x, y, h, r, c, now, t = 0, m = 6) => { const w = Math.sin(now * 0.9 + t) * h * 0.05; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - w, y - h * 0.5, x + w, y - h); ink(LEAF, 0.85, 1.2); if (h > 14) { ell(x + 3, y - h * 0.4, 5, 2, -0.5); fill('#2c5a54'); ink(LEAF, 0.8, 0.7); } flower(x + w, y - h, r, c, m, t); };
  /** 莲花，从侧面看：花托在 (x, y)。open 开了几成 */
  const lotus = (x, y, k, { open = 1, c = PINK, body = '#6b4358' } = {}) => at(x, y, 0, () => { g.scale(k, k); const petal = (a, len, w) => at(0, 0, a, () => { shape([[0, 0], [-w, -len * 0.45, 0, -len], [w, -len * 0.45, 0, 0]]); g.closePath(); fill(body); ink(c, 1, 1); seg(0, -3, 0, -len * 0.72, c, 0.35, 0.6); }); for (const [a, len, w] of [[-1.25, 20, 8], [1.25, 20, 8], [-0.86, 24, 9], [0.86, 24, 9], [-0.44, 27, 9.5], [0.44, 27, 9.5], [0, 28, 10]]) petal(a * lerp(0.22, 1, open), len, w); });
  const pad = (x, y, w) => { ell(x, y, w, w * 0.28); fill('#1f4a4c'); ink(LEAF, 0.9, 1.1); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU + 0.3; seg(x, y, x + Math.cos(t) * w * 0.85, y + Math.sin(t) * w * 0.23, LEAF, 0.4, 0.6); } };
  const bee = (x, y, k, now, flip = 1) => at(x, y, 0, () => { g.scale(k * flip, k); const w = Math.sin(now * 26) * 0.5; for (const [a, len] of [[-1.05, 12], [-0.7, 15]]) { ell(1 + Math.sin(a + w * 0.5) * len * 0.55, -3 - Math.cos(a + w * 0.5) * len * 0.55, 2.4, len * 0.55, a + w * 0.5); fill('rgba(206,222,255,0.32)'); ink(LAMP, 0.9, 0.7); } for (const d of [-2, 2, 5]) { path([[d, 3], [d - 2, 7], [d - 4, 9]]); ink('120,84,46', 1, 0.9); } g.beginPath(); g.moveTo(-14, 2); g.bezierCurveTo(-10, -5, -2, -5, 2, -2); g.bezierCurveTo(3, 2, -4, 5, -14, 2); fill('#9a6a30'); ink(GOLD, 1, 0.9); for (const d of [-9, -6.4, -3.8, -1.2]) seg(d, -2.6, d - 0.6, 3, '46,30,20', 0.95, 1); ell(4.6, -0.6, 3.8, 3.5); fill('#6a4a26'); ink(GOLD, 1, 0.9); ell(9.6, 0, 2.5, 2.3); fill('#3e2c1e'); ink(GOLD, 1, 0.9); path([[11, -1.6], [13.6, -4], [15.6, -3]]); ink(GOLD, 0.9, 0.7); });
  /** 云团，中心 (x, y)，宽 w */
  const cloud = (x, y, w, a = 1) => dim(a, () => { for (const [dx, dy, k] of [[-w * 0.36, 4, 0.3], [w * 0.36, 5, 0.28], [-w * 0.14, -3, 0.3], [w * 0.16, -2, 0.32], [0, 5, 0.42]]) { ell(x + dx, y + dy, w * k, w * k * 0.42); fill('#1a2748'); ink(PALE, 0.6, 1); } ell(x, y + 6, w * 0.56, w * 0.1); fill('#1a2748'); });
  /** 静水：从 y 到底 */
  const pond = (y, now, c = '#14284c', a = 0.5) => { g.fillStyle = c; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, LAMP, 0.7, 1.1); for (let n = 1; n < 40; n++) { const [q, w, e] = RND[n + 100], yy = y + 6 + w * 90, x = L + q * (R - L) + Math.sin(now * 0.4 + n) * 8, l = 16 + e * 44; seg(x - l, yy, x + l, yy, LAMP, a * (0.3 + 0.3 * Math.sin(now * 0.9 + n * 1.7)), 0.8); } };
  /** 从左往右的大风 */
  const gust = (now, a, { c = PALE, dir = 1, y0 = -30, y1 = 216, m = 30, lift = (x, y) => y } = {}) => { for (let n = 0; n < m; n++) { const [q, w, e] = RND[n], y = lerp(y0, y1, n / m), X = L - 160 + mod(q * 1400 + now * (130 + w * 90), 1400), len = 80 + e * 110, pts = []; for (let d = 0; d <= len; d += 8) { const x = X + d; pts.push([dir > 0 ? x : 400 - x, lift(dir > 0 ? x : 400 - x, y + Math.sin(x * 0.02 + n) * 5)]); } path(pts); ink(n % 4 ? c : LAMP, a * (0.3 + 0.35 * w), n % 3 ? 0.8 : 1.4); } };
  /** 话声：从 (x, y) 朝 a 方向散开的短弧 */
  const talk = (x, y, a, now, c = LAMP, al = 1, far = 26) => { for (let n = 0; n < 3; n++) { const t = mod(now * 0.55 + n / 3, 1); g.beginPath(); g.arc(x, y, 9 + t * far, a - 0.5, a + 0.5); ink(c, al * Math.sin(Math.PI * t) * 0.95, 1.4); } };
  /** 王的头巾：一圈圈缠好的布，前面一颗宝石、一条金带（古印度的王戴头巾，不戴尖冠） */
  const crown = (x, y, k, a = 1) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-11, 0], [-16, -8, -9, -15], [-2, -21, 7, -16], [16, -10, 11, 0]]); g.closePath(); fill('#7a4356'); ink('255,206,196', 1, 1.2); for (const d of [0, 4.5, 9]) { g.beginPath(); g.moveTo(-12 + d * 0.4, -4 - d); g.quadraticCurveTo(0, -9 - d, 12 - d * 0.5, -3 - d); ink('255,206,196', 0.7, 0.8); } ell(6, -17, 5, 4.4); fill('#7a4356'); ink('255,206,196', 1, 1); seg(-11, -0.5, 11, -0.5, GOLD, 1, 2.6); ell(0, -4, 2.4, 2.8); fill('#ffe29e'); }));
  const rope = (pts, c = '196,160,110', a = 1, w = 3.4) => { path(pts); ink(c, a, w); path(pts); ink('60,42,28', a * 0.8, w * 0.4); };
  /** 一瓮财宝：敞口大陶瓮，底在 (x, y)，宽 w。open 冒出来几成 */
  const hoard = (x, y, w, open, now) => at(x, y, 0, () => { const h = w * 0.86; if (open > 0.02) glow(0, -h, w * 1.2, w * 0.9, GOLD, 0.7 * open);
    if (open > 0.05) for (let r = 0; r < 3; r++) for (let n = 0; n < 7 - r * 2; n++) { const px = (n - (6 - r * 2) / 2) * w * 0.105, py = -h - r * w * 0.08 * open + 2; ell(px, py, w * 0.062, w * 0.05); fill((n + r) % 4 === 1 ? '#c56a5c' : '#e9b954'); ink('255,240,200', 0.9, 0.8); }
    shape([[-w * 0.38, -h], [-w * 0.31, -h * 0.88], [-w * 0.62, -h * 0.72, -w * 0.52, -h * 0.16, -w * 0.18, 0], [w * 0.18, 0], [w * 0.52, -h * 0.16, w * 0.62, -h * 0.72, w * 0.31, -h * 0.88], [w * 0.38, -h]]); g.closePath(); fill('#4a3428'); ink(ORA, 1, 1.6); seg(-w * 0.38, -h, w * 0.38, -h, ORA, 1, 2.4); for (const k of [0.7, 0.62, 0.34]) { g.beginPath(); g.ellipse(0, -h * k, w * (k > 0.5 ? 0.45 : 0.4), h * 0.06, 0, 0.1, Math.PI - 0.1); ink(ORA, 0.65, 1); } for (let n = -3; n <= 3; n++) { path([[n * w * 0.12 - 4, -h * 0.5], [n * w * 0.12, -h * 0.42], [n * w * 0.12 + 4, -h * 0.5]]); ink(ORA, 0.7, 1); } void now; });
  /** 太阳：圆面加一圈光晕 */
  const orb = (x, y, r, a = 1) => { glow(x, y, r * 6, r * 6, ORA, 0.55 * a); dim(a, () => { ell(x, y, r, r); fill('#ffe0a0'); ink('255,240,200', 1, 1.2); }); };
  /** 马，头朝右，蹄子在 y = 0，没有鞍具。thin 瘦马 */
  const steed = (x, y, k, t, { body = '#b9a98e', line = '255,240,214', a = 1, thin = 0 } = {}) => at(x, y - Math.abs(Math.sin(t)) * 3 * k, 0, () => dim(a, () => { g.scale(k, k);
    for (const [lx, ph, f, d] of [[-17, 0.7, 1, 0.6], [15, 2.6, -1, 0.6], [-21, 0, 1, 1], [20, 3.3, -1, 1]]) { const w = Math.sin(t + ph), kx = lx + w * 10, ky = -14 - Math.max(0, w) * 3, fx = kx + (f > 0 ? -3 : 3) + w * 10, fy = -Math.max(0, Math.cos(t + ph)) * 8; dim(d, () => { path([[lx, -27], [kx, ky], [fx, fy]]); ink(line, 1, 5.4 - thin * 1.6); path([[lx, -27], [kx, ky], [fx, fy]]); g.strokeStyle = body; g.lineWidth = 3.2 - thin; g.stroke(); seg(fx - 1.5, fy, fx + 4, fy, '70,52,40', 1, 2.4); }); }
    shape([[-26, -36], [-38, -46, -42, -30], [-46, -20, -52, -22 + Math.sin(t) * 3], [-44, -30, -40, -34], [-36, -38, -26, -32]]); g.closePath(); fill('#5a4634'); ink(line, 0.9, 1);
    const b = thin * 5; shape([[-27, -37], [-14, -45 + b * 0.4, 4, -40 + b * 0.4], [16, -42, 25, -58], [30, -67, 38, -65], [40, -71, 41, -64], [50, -57, 57, -48], [57, -42, 51, -43], [43, -45, 39, -48], [34, -38, 28, -29], [18, -21 - b, 4, -23 - b], [-10, -20 - b, -21, -24 - b * 0.4], [-32, -28, -27, -37]]); g.closePath(); fill(body); ink(line, 1, 1.5);
    if (thin) for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(-13 + n * 4.6, -36); g.quadraticCurveTo(-10 + n * 4.6, -31, -13 + n * 4.6, -27); ink('60,50,48', 0.9, 1.1); }
    shape([[36, -66], [26, -66, 18, -52], [10, -44, 4, -41], [2, -48, 12, -56 + Math.sin(t) * 2], [20, -72, 36, -66]]); g.closePath(); fill('#5a4634'); ink(line, 0.7, 0.9); ell(44, -57, 1.4, 1.4); fill('#1a1420'); ell(54.5, -46, 1, 0.8); fill('#1a1420'); }));
  /** 天鹅，头朝右。fly 0 浮在水上，1 展翅飞 */
  const swan = (x, y, k, now, fly = 0, t = 0) => at(x, y, 0, () => { g.scale(k, k); const w = Math.sin(now * 3.4 + t) * 14 * fly, W = '#c9d5f2', E = '240,245,255';
    if (fly > 0.5) { shape([[-6, -2], [-20, -20 - w, -44, -30 - w * 1.4], [-30, -14 - w * 0.7, -18, 6], [-10, 6, -6, -2]]); g.closePath(); fill('#8fa0cc'); ink(E, 0.9, 1.1); shape([[14, -4], [34, -10, 56, -9]]); ink(E, 1, 6); shape([[14, -4], [34, -10, 56, -9]]); ink('201,213,242', 1, 3.6); ell(58, -9.5, 4.6, 3.4); fill(W); ink(E, 1, 1); path([[62, -11], [70, -8.6], [62, -7.4]]); g.closePath(); fill(`rgb(${ORA})`); ell(59, -10.4, 0.9, 0.9); fill('#0a1022'); }
    else { shape([[16, -8], [30, -14, 22, -30], [18, -42, 28, -46]]); ink(E, 1, 6); shape([[16, -8], [30, -14, 22, -30], [18, -42, 28, -46]]); ink('201,213,242', 1, 3.6); ell(30, -46, 4.8, 3.8); fill(W); ink(E, 1, 1); path([[34, -47.5], [42, -44], [34, -43.4]]); g.closePath(); fill(`rgb(${ORA})`); ell(31, -47, 0.9, 0.9); fill('#0a1022'); }
    shape([[-26, -8], [-30, -14, -34, -14], [-22, -20, -2, -14], [14, -14, 20, -6], [16, 5, -2, 5], [-20, 5, -26, -8]]); g.closePath(); fill(W); ink(E, 1, 1.3);
    if (fly > 0.5) { shape([[8, -6], [-2, -26 - w, -26, -40 - w * 1.5], [-22, -24 - w, -14, -6], [-4, 2, 8, -6]]); g.closePath(); fill(W); ink(E, 1, 1.2); for (const d of [0, 6, 12]) seg(-2 - d * 0.4, -6, -14 - d * 0.7, -26 - w * 1.1 + d * 1.2, '120,138,186', 0.8, 0.8); } else for (const d of [0, 5]) { g.beginPath(); g.moveTo(-26, -9 + d); g.quadraticCurveTo(-8, -14 + d, 8, -4 + d * 0.6); ink('120,138,186', 0.85, 0.9); } });
  /** 独木舟，中点在水线 (x, y) */
  const boat = (x, y, k, tilt = 0) => at(x, y, tilt, () => { g.scale(k, k); shape([[-58, -12], [-44, 9, -22, 11], [22, 11], [44, 9, 58, -12], [30, -5, 0, -5], [-30, -5, -58, -12]]); g.closePath(); fill('#3a2c22'); ink(ORA, 1, 1.5); for (const d of [0, 5]) { g.beginPath(); g.moveTo(-46 + d * 2, -4 + d); g.quadraticCurveTo(0, 5 + d, 46 - d * 2, -4 + d); ink(ORA, 0.4, 0.8); } });
  /** 魔：一团红黑的影，没有样子 */
  const mara = (x, y, r, now, a = 1) => { if (a <= 0.01) return; glow(x, y, r * 2.2, r * 1.7, RED, 0.5 * a); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + now * 0.12, q = r * (0.45 + 0.12 * Math.sin(now * 1.3 + n)); glow(x + Math.cos(t) * q, y + Math.sin(t) * q * 0.8, r * 0.8, r * 0.7, '26,5,12', 0.8 * a); } for (let n = 0; n < 5; n++) { const x0 = x + (n - 2) * r * 0.36, y0 = y - r * (0.62 - Math.abs(n - 2) * 0.14), pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([x0 + Math.sin(q * 5 - now * 1.4 + n * 2) * (2 + q * 8), y0 - q * r * (0.75 + (n % 2) * 0.3)]); path(pts); ink(RED, 0.6 * a, 1.8); path(pts.slice(0, 6)); ink('90,20,24', 0.8 * a, 5); } };
  /** 叠好的长布，一头搭下来，边上有条纹和穗子。底边中点 (x, y)，宽 w，m 叠 */
  const cloth = (x, y, w, m = 3) => { const h = w * 0.15, W = w * 0.5, C = ['#7a4356', '#86583a', '#5f4a7c'], E = '255,206,196'; for (let n = 0; n < m; n++) { const y0 = y - n * h, d = (n % 2) * w * 0.05; path([[x - W + d, y0 - h], [x + W - d, y0 - h * 1.15], [x + W - d + 1, y0 - h * 0.1], [x - W + d - 1, y0]]); g.closePath(); fill(C[n % 3]); ink(E, 0.9, 1); } const y1 = y - m * h, a = x + W * 0.05, b = x + W * 0.72; path([[a, y1 - h * 0.1], [b, y1 - h * 0.2], [b + w * 0.05, y - h * 0.3], [a + w * 0.03, y + h * 0.1]]); g.closePath(); fill(C[m % 3]); ink(E, 1, 1); for (const q of [0.62, 0.76]) seg(lerp(a, a + w * 0.03, q), lerp(y1, y, q), lerp(b, b + w * 0.05, q), lerp(y1, y - h * 0.3, q), GOLD, 0.9, 0.9); for (let n = 0; n < 5; n++) { const q = n / 4, px = lerp(a + w * 0.03, b + w * 0.05, q), py = lerp(y + h * 0.1, y - h * 0.3, q); seg(px, py, px, py + h * 0.45, E, 0.9, 0.8); } };
  /** 往两边走的一圈圈光 */
  const calm = (x, y, now, a, far = 120, flat = 0.4, c = GOLD) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const q = mod(now * 0.12 + n / 4, 1); ell(x, y, 16 + q * far, (16 + q * far) * flat); ink(c, 0.65 * Math.sin(Math.PI * q) * a, 1.2); } };
  return { ...G, ground, arrow, bee, boat, bowl, calm, cloth, cloud, crown, dim, fire, flame, flower, glow, gust, hall, hoard, hut, lamp, lotus, mara, mind, night, orb, pad, pond, pot, prints, rope, smoke, steed, stem, swan, talk, tree, tuft, tufts, woods, moonAt: moon, ringAt: ring };
}

export const BEATS = [
  { at: '不放逸是通往不死的路', set: 'fork', dur: 6.5, p: { show: 1 } },
  { at: '不放逸的人不会死', set: 'alive', dur: 7, p: {} },
  { at: '智者清楚看到这个差别', set: 'fork', dur: 7, p: { show: 1, go: 1 } },
  { at: '他们禅修不断', set: 'sit', dur: 7.5, p: {} },
  { at: '名声会一天天增长', set: 'fame', dur: 7.5, p: {} },
  { at: '有智慧的人要给自己造一座岛', set: 'isle', dur: 6.5, p: { build: 1 } },
  { at: '洪水来了', set: 'isle', dur: 7, p: { build: 1, flood: 1 } },
  { at: '愚笨无知的人', set: 'mire', dur: 7, p: {} },
  { at: '有智慧的人守护不放逸', set: 'guard', dur: 7, p: {} },
  { at: '不要亲近感官欲乐', set: 'feast', dur: 7.5, p: {} },
  { at: '登上智慧的高楼', set: 'tower', dur: 7, p: {} },
  { at: '就像站在山顶的人', set: 'peak', dur: 7, p: {} },
  { at: '在睡着的人当中', set: 'asleep', dur: 7, p: {} },
  { at: '就像快马', set: 'race', dur: 7, p: {} },
  { at: '摩伽婆', set: 'gods', dur: 7, p: {} },
  { at: '人们称赞不放逸', set: 'praise', dur: 6.5, p: {} },
  { at: '像火一样往前走', set: 'burn', dur: 7.5, p: {} },
  { at: '不会退堕', set: 'steps', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { fork: { show: 0, go: 0 }, isle: { build: 0, flood: 0 } });

const PLAIN = spread(31, 80, L, R, 214, 262, 17);
/** 岛的石头：一层一层往上，越上越窄 */
const STONES = (() => { const out = []; for (let r = 0; r < 6; r++) { const m = 8 - r; for (let n = 0; n < m; n++) out.push([190 + (n - (m - 1) / 2) * 23 + (RND[out.length][0] - 0.5) * 5, 250 - r * 15, 12.5 + RND[out.length][1] * 2]); } return out; })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky, water } = K;
  const S = shelf(K), { bowl, calm, cloud, crown, dim, fire, flame, flower, glow, ground, hall, hoard, hut, lamp, mind, night, orb, pot, prints, rope, smoke, steed, talk, tree, tuft, tufts, woods } = S;

  return {
    // 侧面看：往左一条路越走越高，往右一条路一直下到黑处
    fork({ s, now, p }) {
      sky(1); const Y = (x) => (x < 200 ? 186 - 118 * ease((200 - x) / 170) : 186 + 74 * ease((x - 200) / 150));
      glow(20, 40, 260, 170, GOLD, 0.55 * p.show); glow(400, 262, 260, 120, '120,30,34', 0.6 * p.show);
      hills(200, L, R, 0.5); const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, Y(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND);
      for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + 6 + n * n * 3])); ink(PALE, 0.22 - n * 0.03, 0.6); }
      const left = pts.filter(([x]) => x <= 200).reverse(), right = pts.filter(([x]) => x >= 200);
      path(pts); ink(PALE, 0.7, 1.2); path(part(left, p.show)); ink(GOLD, 1, 3.4); path(part(right, p.show)); ink('150,60,56', 1, 3.4);
      for (const [x, k] of [[-20, 0.46], [-110, 0.52], [-230, 0.44], [-330, 0.52]]) tree(x, Y(x) + 1, k, now); for (const [x, k] of [[296, 0.5], [372, 0.62], [470, 0.5], [590, 0.65], [720, 0.5]]) tree(x, Y(x) + 2, k, now, { bare: 1 });
      for (let n = 0; n < 6; n++) smoke(330 + n * 76, 262, 46, now + n, 0.6 * p.show, '150,90,90');
      // 圣者走过的脚印，还在上面走的几位
      for (let n = 0; n < 12; n++) { const x = 176 - n * 15; ell(x, Y(x) + 9 + (n % 2) * 5, 4.4, 2.1, 0.5 * (x > 60 ? 1 : 0)); fill(`rgba(${GOLD},${0.85 * p.show})`); }
      for (const [x, k] of [[62, 0.2], [28, 0.5], [-30, 0.7]]) light(x, Y(x) - 10, 4.4, GOLD, ramp(p.show, k, 1) * 0.9);
      // 先有两个人各走一条：往上的一直亮着，往下的走着走着就灭了
      if (p.go < 0.02) { const k = ramp(s, 1.6, 6.2), a = lerp(186, 84, k), b = lerp(214, 322, k), o = ramp(k, 0.45, 0.9); light(a, Y(a) - 10, 5.6, GOLD, ramp(s, 1.4, 2)); light(b, Y(b) - 10, 5.6, LAMP, ramp(s, 1.4, 2) * (1 - o)); ring(b, Y(b) - 10, 6, '170,176,200', o, 1.5); if (o > 0.05) smoke(b, Y(b) - 16, 24, now, 1 - o * 0.5); }
      const x = lerp(200, 104, p.go); mind(x, Y(x) - 13, 8.5, now, { gold: p.go }); if (p.go > 0.5) ring(x, Y(x) - 13, 14, GOLD, 0.7 * p.go, 1);
    },
    // 两排人都在往前走：上面一排的光亮着，下面一排走着走着只剩空圈
    alive({ s, now }) {
      night(150, { clear: 1 }); moon(330, 52, 0.9); woods(152, L, R, 0.36, now);
      for (const [y, c] of [[186, GOLD], [244, '130,140,170']]) { g.beginPath(); g.rect(L, y, R - L, 20); fill(`rgba(${c},0.13)`); seg(L, y, R, y, c, 0.55, 1); seg(L, y + 20, R, y + 20, c, 0.55, 1); }
      const go = s * 13; for (let n = -4; n < 6; n++) { const x = 20 + n * 84 + go, a = Math.abs(Math.sin(now * 2.6 + n)); if (n % 2 === 0 || n < 0) { prints(Array.from({ length: 4 }, (_, m) => [x - 18 - m * 15, 197]), GOLD, 0.7, 0.8); mind(x, 178 - a * 4, 7, now + n, { gold: 1 }); ring(x, 178 - a * 4, 11.5, GOLD, 0.6, 1); } }
      for (let n = -5; n < 9; n++) { const x = 6 + n * 56 + go * 0.62, out = ramp(s, 0.8 + mod(n * 0.37, 1) * 2.4, 2.2 + mod(n * 0.37, 1) * 2.8), y = 239 - Math.abs(Math.sin(now * 1.5 + n)) * 2; ell(x, 256, 10, 3); fill('rgba(3,5,12,0.75)'); light(x, y, 6, LAMP, 1 - out); ell(x, y, 6.4, 6.4); fill(`rgba(8,12,26,${out})`); ink('140,150,182', 0.95 * out, 1.5); if (out > 0.1 && out < 0.95) smoke(x, y - 6, 22, now, 1); }
    },
    // 树下坐着的一点光，周围三团烧着的火一团一团熄掉
    sit({ s, now }) {
      night(206, { clear: 1 }); moon(326, 50, 0.9); tufts(222, 262); const open = ramp(s, 5, 7.3);
      glow(200, 200, 60 + 240 * open, 50 + 70 * open, GOLD, 0.35 + 0.3 * open); tree(200, 208, 1.32, now);
      calm(200, 214, now, open, 190, 0.26); g.beginPath(); g.ellipse(200, 218, 30, 7, 0, 0, TAU); fill('#3c3626'); ink(STRAW, 0.9, 1.2); for (let n = -4; n <= 4; n++) seg(n * 6 + 200, 212.5 + Math.abs(n) * 0.5, n * 6 + 200, 223 - Math.abs(n) * 0.5, STRAW, 0.45, 0.7);
      mind(200, 204, lerp(6.5, 9, open), now, { gold: 1 });
      for (const [n, x, y] of [[0, 88, 236], [1, 312, 236], [2, 200, 258]]) { const on = 1 - ramp(s, 1 + n * 1.3, 2.2 + n * 1.3); fire(x, y, 22, 40 * on, now + n * 2, on); if (on < 0.95) { ell(x, y + 1, 13, 4); fill('#1a2036'); ink(PALE, 0.6, 1); smoke(x, y - 2, 34, now + n, (1 - on) * 0.9); } }
    },
    // 一天又一天：太阳起落，他的名声一家传到一家
    fame({ s, now }) {
      const d = ramp(s, 0, 7.5) * 4, day = 0.5 - 0.5 * Math.cos(d * TAU * 0.5); sky(1 - day * 0.6); dawn(day * 0.5); hills(190, L, R, 0.9); ground(192);
      { const t = mod(d * 0.5 + 0.18, 1), a = Math.PI * (1 + t); orb(200 + Math.cos(a) * 185, 178 + Math.sin(a) * 140, 11, cl(Math.sin(Math.PI * t) * 2)); }
      const reach = ramp(s, 0.6, 7) * 430; for (const [n, x] of [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].map((q) => [q, 200 + q * 66]).entries()) { const on = ramp(reach, Math.abs(x[1] - 200) - 34, Math.abs(x[1] - 200)); hut(x[1], 192 + (n % 2) * 8, 0.72, now, on, GOLD); const e = x[1] > 200 ? 1 : -1, x0 = x[1] - e * 66 + (Math.abs(x[1] - e * 66 - 200) < 2 ? e * 14 : 0), q = part(curve(x0, 152, (x0 + x[1]) / 2, 122, x[1], 150), ramp(reach, Math.abs(x[1] - 200) - 60, Math.abs(x[1] - 200))); if (on > 0) { path(q); ink(GOLD, 0.8, 1.4); light(...q.at(-1), 2.6, GOLD, 1); light(x[1] + e * 20, 196 + (n % 2) * 8, 4, LAMP, on); } }
      // 中间这个人：打水、扫地，天天如此
      const x = 200 + Math.sin(now * 0.8) * 17; pot(236, 244, 30); for (let n = -6; n <= 6; n++) seg(152 + n * 2.4, 256, 158 + n * 0.8, 226, STRAW, 0.9, 1.1); for (const d of [0, 3]) seg(152, 230 + d, 164, 230 + d, ORA, 1, 1.2); seg(158, 228, 170, 186, STRAW, 1, 2.8);
      glow(x, 226, 90, 50, GOLD, 0.45); mind(x, 226, 8.5, now, { gold: 1 }); calm(200, 232, now, ramp(s, 1, 3), 250, 0.2);
    },
    // 一块一块石头垒起来，水涨上来也淹不到
    isle({ s, now, p }) {
      const up = p.flood; sky(0.9 - up * 0.3); hills(168, L, R, 0.7); const base = lerp(262, 196, up);
      if (up < 0.9) { g.fillStyle = LAND; g.fillRect(L, 168, R - L, 500); for (let n = 1; n < 7; n++) seg(L, 168 + n * n * 2.4, R, 168 + n * n * 2.4, PALE, 0.2, 0.6); }
      // 两边的房子：水来了就漂走
      for (const [n, x] of [66, 334, -40, 440, -150, 550].entries()) { const f = ramp(up, 0.45, 1); at(x + (x < 200 ? -1 : 1) * 14 * f, 232 - n * 2 + f * 2, (x < 200 ? -1 : 1) * 0.5 * f, () => hut(0, 0, 0.8, now, 1 - ramp(up, 0.3, 0.7))); }
      if (up > 0.02) water(0, 1, 0.16 * up, base - 14);
      // 岛的土坡：石头垒到哪里，土就填到哪里；最后长出草和一棵树
      { const k = ramp(p.build, 0.25, 1), H = 84 * k, pts = []; for (let x = 40; x <= 360; x += 8) { const d = Math.abs(x - 200) / 160; pts.push([x, 262 - H * (1 - ease(cl((d - 0.28) / 0.72))) + Math.sin(x * 0.21) * 2 * k]); } path(pts); g.closePath(); fill('#22402f'); ink(LEAF, 0.9 * k, 1.3); if (k > 0.6) for (let n = 0; n < 12; n++) { const [x, y] = pts[6 + n * 2]; tuft(x, y + 1, 0.7 * ramp(k, 0.6, 1)); } if (k > 0.7) tree(254, 184, 0.62 * ramp(k, 0.7, 1), now); }
      const m = p.build * STONES.length; STONES.forEach(([x, y, r], n) => { const k = cl(m - n); if (k <= 0) return; const yy = y - (1 - ease(k)) * 60; dim(k * 2, () => { path([[x - r, yy + 5], [x - r * 0.8, yy - 6], [x - 2, yy - 9], [x + r * 0.8, yy - 6], [x + r, yy + 4], [x + r * 0.6, yy + 9], [x - r * 0.7, yy + 9]]); g.closePath(); fill(n % 3 ? '#33426b' : '#3b4a72'); ink(LAMP, 0.9, 1.2); seg(x - r * 0.5, yy - 2, x + r * 0.3, yy - 4, PALE, 0.45, 0.7); }); });
      const top = 250 - 5 * 15 - 10, done = ramp(p.build, 0.92, 1); if (done) { for (const x of [168, 212]) tuft(x, top + 4, 0.8 * done); }
      const lv = Math.min(5, Math.floor((m / STONES.length) * 6)), px = lerp(118 + lv * 12, 190, done), py = lerp(240 - lv * 13, top - 13, done);
      if (up > 0.02) { water(2, 6, 0.2 * up, base - 14); for (let n = 0; n < 9; n++) { const x = L + mod(n * 141 + now * 34, R - L), y = base + 16 + (n % 3) * 9 + Math.sin(now * 1.4 + n) * 3; if (Math.abs(x - 200) < 90) continue; at(x, y, 0.2 * Math.sin(now + n), () => { seg(-18, 0, 18, 0, '150,112,84', up, 5); seg(-18, 0, 18, 0, ORA, 0.6 * up, 0.8); }); } }
      glow(px, py, 90, 70, GOLD, 0.5); if (done < 0.9) { path([[px - 9, py + 12], [px - 7, py + 5], [px + 7, py + 5], [px + 9, py + 12], [px, py + 15]]); g.closePath(); fill('#3b4a72'); ink(LAMP, 0.9, 1.1); } mind(px, py, 8.5, now, { gold: 1 }); if (up > 0.3) for (const r of [15, 23]) ring(px, py, r, GOLD, 0.6 * up, 1);
    },
    // 陷在泥塘里：周围是酒罐、吃的、花，越陷越深
    mire({ s, now }) {
      night(178, { clear: 0.7 }); tufts(190, 206, 22); const k = ramp(s, 0.6, 5.8), mud = (dy) => { const pts = []; for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU; pts.push([200 + Math.cos(t) * (178 + Math.sin(t * 3) * 14), 236 + dy + Math.sin(t) * (34 + Math.sin(t * 4 + 1) * 4)]); } return pts; };
      path(mud(0)); g.closePath(); fill('#33222c'); ink('170,112,100', 0.95, 1.6); for (let n = 0; n < 16; n++) { const [q, w] = RND[n + 14]; seg(60 + q * 250, 216 + w * 42, 74 + q * 250 + w * 16, 216 + w * 42, '190,130,116', 0.4, 0.9); }
      const sink = 16 * k; pot(84, 218 + sink * 0.6, 44); pot(120, 224 + sink * 0.7, 30); bowl(306, 224 + sink * 0.5, 44); for (let n = 0; n < 5; n++) { ell(290 + n * 8, 205 + sink * 0.5 - (n % 2) * 6, 6, 5.6); fill('#b8743c'); ink(ORA, 1, 0.9); } flower(262, 226, 11, PINK, 7, 0.2); flower(146, 246, 10, PINK, 6, 0.6);
      const y = lerp(196, 233, k); const top = 235, cover = ramp(y, 214, 228); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + lerp(300, top, cover)); g.clip(); glow(200, y, 90, 56, RED, 0.4); light(200, y, 14, LAMP, 1 - k * 0.55); light(200, y, 14, RED, 0.25 + 0.35 * k); g.restore();
      // 泥盖住下半截
      glow(200, top + 4, 90, 16, '120,60,56', 0.7 * cover); g.beginPath(); g.moveTo(166, top + 1); g.quadraticCurveTo(184, top - 5, 200, top + 1); g.quadraticCurveTo(216, top - 5, 234, top + 1); ink('210,140,124', ramp(y, 218, 230), 1.6); for (let n = 0; n < 6; n++) { const t = mod(now * 0.35 + n / 6, 1); ring(160 + n * 16, 252 - t * 6, 1.6 + t * 3, '210,140,124', (1 - t) * k, 1.1); }
    },
    // 夜里守着一箱财宝，点着灯绕着走；黑处的红光退开
    guard({ s, now }) {
      night(214, { clear: 0.8 }); const o = ramp(s, 0.6, 2.8); hut(372, 216, 0.8, now, 0.4); hut(20, 216, 0.8, now, 0.4);
      hoard(200, 236, 96, o, now); const t = lerp(-2.6, 0.9, ramp(s, 1.2, 6.8)) + Math.sin(now * 0.5) * 0.08, x = 200 + Math.cos(t) * 104, y = 218 + Math.sin(t) * 24;
      prints(Array.from({ length: 9 }, (_, n) => { const q = t - 0.24 - n * 0.24; return [200 + Math.cos(q) * 104, 232 + Math.sin(q) * 24]; }).filter(([a, b]) => b > 222 || Math.abs(a - 200) > 60), GOLD, 0.7, 0.8); glow(x, y, 60, 44, GOLD, 0.45); lamp(x - 4, y + 22, 0.9, now); mind(x, y, 9, now, { gold: 1 });
      // 黑处来偷的人，一个个退走
      for (const [n, a, yy] of [[0, 60, 190], [1, 342, 188], [2, 6, 236], [3, 398, 238]]) { const b = ramp(s, 2.4 + n * 0.5, 5 + n * 0.5), X = a + (a < 200 ? -1 : 1) * 46 * b; light(X, yy, 7, RED, 0.95 - b * 0.55); for (let m = 0; m < 3; m++) seg(X - (a < 200 ? -1 : 1) * (12 + m * 6), yy - 4 + m * 4, X - (a < 200 ? -1 : 1) * (20 + m * 6), yy - 4 + m * 4, RED, 0.7 * b, 1.2); }
    },
    // 从鼓声、酒菜、花那一边走开，坐到安静的树下，光越来越宽
    feast({ s, now }) {
      night(206, { clear: 0.9 }); tufts(224, 262, 20); const go = ramp(s, 0.8, 4), wide = ramp(s, 4, 7.2), x = lerp(112, 296, go), y = lerp(206, 200, go) - Math.sin(Math.PI * go) * 6;
      dim(1 - go * 0.45, () => { glow(80, 206, 120, 70, RED, 0.4); lamp(24, 214, 1, now); lamp(136, 216, 1, now + 1);
        at(58, 196, 0, () => { g.beginPath(); g.moveTo(-24, -12); g.quadraticCurveTo(0, -23, 24, -12); g.lineTo(24, 12); g.quadraticCurveTo(0, 23, -24, 12); g.closePath(); fill('#5a3a34'); ink(ORA, 1, 1.3); for (const e of [-1, 1]) { ell(e * 24, 0, 6, 12); fill('#c9b48c'); ink(GOLD, 1, 1.2); talk(e * 24, 0, e > 0 ? 0 : Math.PI, now, ORA, 0.8, 16); } for (let n = -3; n < 3; n++) { path([[n * 7, -17], [n * 7 + 3.5, 17], [n * 7 + 7, -17]]); ink(GOLD, 0.7, 0.9); } });
        pot(16, 250, 36); bowl(76, 252, 46); for (let n = 0; n < 6; n++) { ell(58 + n * 7.4, 231 - (n % 2) * 6, 6, 5.6); fill('#a34f3a'); ink(ORA, 1, 0.9); } for (const [a, b] of [[106, 246], [124, 240], [118, 256]]) flower(a, b, 9, PINK, 7, a); });
      glow(300, 200, 70 + 330 * wide, 50 + 110 * wide, GOLD, 0.12 + 0.5 * wide * go); tree(318, 208, 1.05, now);
      // 几根红线牵着他，走远了就断
      for (const [n, a, b] of [[0, 60, 196], [1, 76, 238], [2, 116, 246]]) if (go < 0.42) { path(curve(a, b, (a + x) / 2, b - 24, x, y)); ink(RED, 0.9 * (1 - go * 2.3), 1.8); } else rope(curve(a, b, a + 20, b + 6, a + 38, b + 9 + n), RED, 0.5, 1.4);
      calm(x, y + 12, now, wide, 230, 0.32); mind(x, y, lerp(6.5, 10, wide), now, { gold: go, red: 0.25 * (1 - go) });
    },
    // 一层一层登上去；底下那团灰雾被赶开
    tower({ s, now }) {
      night(246, { clear: 1 }); moon(52, 60, 0.9); for (const x of [-60, -170, 90, 330, 420, 540]) hut(x, 246, 0.55, now, 0.7);
      hall(214, 247, 150, 38, 4, { lit: 0.5 + 0.5 * ramp(s, 1, 6), now });
      const k = ramp(s, 0.5, 6.4), W = (f) => (150 * (1 - f * 0.17)) / 2, st = []; for (let f = 0; f < 4; f++) { const e = f % 2 ? 1 : -1; st.push([214 + e * (W(f) - 20), 247 - f * 38], [214 + e * (W(f) - 34), 247 - (f + 1) * 38]); }
      for (let f = 0; f < 4; f++) { const [a, b] = [st[f * 2], st[f * 2 + 1]]; for (const d of [-5, 5]) seg(a[0] + d, a[1], b[0] + d, b[1] - 3, STRAW, 1, 1.9); for (let q = 1; q < 6; q++) { const x = lerp(a[0], b[0], q / 6), y = lerp(a[1], b[1], q / 6); seg(x - 6, y, x + 6, y, STRAW, 1, 1.5); } }
      const q = k * 3.98, f = Math.min(3, Math.floor(q)), v = q - f, u = cl(v * 1.7), over = f < 3 ? st[f * 2 + 2][0] : 214, x = v < 0.59 ? lerp(st[f * 2][0], st[f * 2 + 1][0], u) : lerp(st[f * 2 + 1][0], over, (v - 0.59) / 0.41), y = lerp(st[f * 2][1], st[f * 2 + 1][1], u) - 9;
      for (let n = 0; n < 9; n++) { const o = ramp(s, 0.4, 3.4), cx = 214 + (n - 4) * 34 * (1 + o * 1.8); cloud(cx, 250 + (n % 2) * 8, 62, 0.75 * (1 - o * 0.85)); }
      glow(x, y, 70, 60, GOLD, 0.55); mind(x, y, 8, now, { gold: 1 }); ring(x, y, 13, GOLD, 0.7, 1);
    },
    // 站在山顶往下看：平地上的人满是忧愁
    peak({ s, now }) {
      sky(1); hills(206, L, R, 0.7); ground(208); for (const [x, k] of [[250, 0.5], [312, 0.6], [378, 0.5], [470, 0.6], [590, 0.5], [700, 0.6], [-190, 0.6], [-320, 0.5]]) hut(x, 214, k, now, 0.5);
      for (const [x, y, r, t] of PLAIN) { if (Math.abs(x - 116) < 118 && y < 240) continue; const X = x + Math.sin(now * 0.7 + t * 9) * 5; light(X, y, r * 0.9, LAMP, 0.6); for (let m = 0; m < 2; m++) { const q = mod(now * 0.5 + t + m / 2, 1); seg(X + (m ? 3 : -3), y + 3 + q * 7, X + (m ? 3 : -3), y + 6 + q * 7, LAMP, 0.7 * (1 - q), 1); } }
      const M = [[-40, 262], [10, 206], [30, 180], [58, 150], [70, 112], [90, 78], [108, 70], [136, 67], [154, 88], [166, 126], [188, 158], [206, 196], [262, 262]]; path(M); g.closePath(); fill('#1d2947'); ink(LAMP, 1, 1.7); g.save(); path(M); g.closePath(); g.clip(); for (const f of [[[120, 66], [112, 100], [126, 140], [104, 190], [118, 262]], [[74, 112], [82, 150], [62, 196], [74, 262]], [[160, 126], [152, 168], [172, 210], [164, 262]]]) { path(f); ink(PALE, 0.7, 1.1); } for (const [x, y, k] of [[40, 214, 0.3], [150, 200, 0.3], [178, 226, 0.34], [96, 240, 0.36], [16, 246, 0.34]]) tree(x, y, k, now); for (let n = 0; n < 40; n++) { const [q, w] = RND[n + 20], x = -30 + q * 280, y = 80 + w * 180; seg(x, y, x + 13, y + 9, PALE, 0.35, 0.8); } g.restore();
      cloud(210 + Math.sin(now * 0.2) * 8, 150, 90, 0.75); cloud(6 + Math.sin(now * 0.2 + 1) * 8, 128, 80, 0.7);
      const k = ramp(s, 0.3, 4.4), pts = [[30, 176], [58, 146], [74, 108], [98, 74], [120, 52]], q = k * 3.999, n = Math.floor(q), x = lerp(pts[n][0], pts[n + 1][0], q - n), y = lerp(pts[n][1], pts[n + 1][1], q - n);
      glow(x, y, 60 + 60 * k, 50 + 40 * k, GOLD, 0.55); mind(x, y, 9, now, { gold: 1 }); ring(x, y, 15, GOLD, 0.7 * k, 1);
    },
    // 火堆边一圈人睡着了，只有一个醒着，起身往前走
    asleep({ s, now }) {
      night(172, { clear: 1 }); moon(60, 50, 0.9); woods(174, L, R, 0.42, now); fire(150, 226, 26, 24, now, 0.9);
      g.beginPath(); g.moveTo(230, 240); g.bezierCurveTo(300, 236, 340, 214, R, 206); g.lineTo(R, 226); g.bezierCurveTo(360, 232, 320, 258, 240, 262); g.closePath(); fill('rgba(74,66,56,0.55)'); ink(GOLD, 0.5, 1);
      const mats = [[70, 206], [38, 236], [112, 252], [186, 256], [222, 232], [206, 200], [-40, 214], [-90, 246], [-170, 220], [128, 198]]; mats.forEach(([x, y], n) => { at(x, y, 0, () => { g.scale(1.12, 1.12); path([[-25, 5], [-17, -5], [27, -5], [19, 5]]); g.closePath(); fill('#3a3550'); ink(PALE, 0.7, 1); for (let m = 0; m < 4; m++) seg(-17 + m * 10, 4, -10 + m * 10, -4, PALE, 0.3, 0.7); }); const b = 0.5 + 0.5 * Math.sin(now * 0.9 + n); for (const m of [0, 1]) { path([[x + 11, y + 2 - m * 3], [x + 15, y - 4 - m * 3], [x + 26, y - 4 - m * 3], [x + 22, y + 2 - m * 3]]); g.closePath(); fill('#4a4468'); ink(PALE, 0.8, 0.9); } /* 叠好的布 */ light(x - 35, y + 3, 3.8, LAMP, 0.36 + 0.14 * b); });
      const k = ramp(s, 1.2, 6.4), pts = curve(168, 224, 262, 252, 330, 224), [x, y] = pts[Math.round(k * 24)], [X, Y] = [x, y - 10 - Math.abs(Math.sin(now * 3)) * (k < 1 ? 3 : 0)]; prints(pts.filter((_, n) => n % 3 === 0 && n / 24 < k - 0.06), GOLD, 0.85, 0.8); glow(X, Y, 80, 60, GOLD, 0.5); mind(X, Y, 9, now, { gold: 1 }); ring(X, Y, 14.5, GOLD, 0.7, 1);
    },
    // 快马往前冲，瘦马越落越远
    race({ s, now }) {
      night(178, { clear: 0.9 }); const k = ramp(s, 0, 5.6), v = 240; woods(180, L, R, 0.3, now);
      g.fillStyle = 'rgba(74,66,56,0.45)'; g.fillRect(L, 214, R - L, 44); seg(L, 214, R, 214, STRAW, 0.6, 1); seg(L, 258, R, 258, STRAW, 0.6, 1); for (let n = 0; n < 34; n++) { const [q, w, e] = RND[n], x = L + mod(q * 1240 - now * v, R - L); seg(x, 218 + w * 36, x + 24 + e * 40, 218 + w * 36, PALE, 0.35, 0.9); }
      const sx = lerp(150, 34, k), fx = lerp(176, 286, k);
      steed(sx, 240, 0.95, now * 5, { body: '#6d6a78', line: '176,184,212', thin: 1 }); light(sx - 4, 190, 6, LAMP, 0.7);
      for (let n = 0; n < 9; n++) { const t = mod(now * 1.6 + n / 9, 1); ell(fx - 44 - t * 60, 252 - t * 14 + (n % 3) * 3, 3 + t * 7, 2 + t * 4); fill(`rgba(${STRAW},${0.35 * (1 - t)})`); } for (let n = 0; n < 6; n++) seg(fx - 60 - n * 10, 184 + n * 10, fx - 110 - n * 16, 184 + n * 10, LAMP, 0.55, 1.2);
      glow(fx, 206, 100, 60, GOLD, 0.35); steed(fx, 252, 1.35, now * 12); mind(fx - 8, 186, 9, now, { gold: 1 });
    },
    // 从地上的一户人家升上去，坐到众天神中间最高的位子
    gods({ s, now }) {
      sky(1); hills(262, L, R, 0.7); ground(264); for (const x of [96, 200, 306, -30, -160, 440, 580]) hut(x, 264, 0.5, now, 0.7);
      const k = ramp(s, 0.5, 5.2), y = lerp(236, 86, k); glow(200, 96, 240, 100, GOLD, 0.4 * ramp(k, 0.6, 1)); for (const [x, yy, w] of [[-330, 172, 150], [-190, 160, 170], [-60, 170, 150], [66, 164, 160], [334, 164, 160], [460, 170, 150], [590, 160, 170], [730, 172, 150], [200, 156, 190]]) cloud(x + Math.sin(now * 0.2 + x) * 3, yy, w);
      hall(200, 152, 124, 42, 1, { lit: ramp(k, 0.7, 1), now });
      for (const [n, x] of [-300, -230, -160, -96, -44, 6, 54, 100, 300, 346, 394, 444, 498, 560, 630, 700].entries()) { const yy = 146 - (n % 2) * 13 - 14 * Math.max(0, 1 - Math.abs(x - 200) / 180); light(x, yy, 5, '240,244,255', 0.95); ring(x, yy, 9, LAMP, 0.55, 0.9); }
      if (k < 0.98) for (let n = 0; n < 5; n++) { const t = mod(now * 0.6 + n / 5, 1); seg(194 + n * 3, y + 14 + t * 34, 194 + n * 3, y + 22 + t * 34, GOLD, 0.8 * (1 - t) * (1 - k), 1.2); }
      glow(200, y + 28 * k, 70, 60, GOLD, 0.5); mind(200, y + 34 * k, 9.5, now, { gold: 1 }); crown(200, y + 34 * k - 13, 0.9, ramp(k, 0.8, 1));
    },
    // 左边那个被人称赞，右边那个人人摇头
    praise({ s, now }) {
      night(196, { clear: 0.9 }); woods(198, L, R, 0.34, now); const k = ramp(s, 0.4, 5), Y0 = lerp(222, 196, k);
      // 左边：大家围上来，把花撒给他；右边：那个人抱着酒罐躺着，大家转身走开
      ell(104, 236, 34, 8); fill('#33426b'); ink(LAMP, 0.9, 1.3); g.beginPath(); g.rect(70, 236, 68, 9); fill('#22304f'); ink(LAMP, 0.7, 1); glow(104, Y0, 100, 80, GOLD, 0.3 + 0.35 * k); mind(104, Y0, lerp(8, 12, k), now, { gold: 1 });
      for (const [n, a, b] of [[0, -1, 238], [1, -1.25, 214], [2, 1, 240], [3, 1.2, 216], [4, -0.45, 262], [5, 0.45, 262]]) light(104 + a * lerp(92, 58, k), b, 6, LAMP, 0.95 * (n < 9));
      for (let n = 0; n < 11; n++) { const [q, w] = RND[n + 70], t = mod(now * 0.2 + q, 1); flower(58 + w * 92 + Math.sin(now + n) * 3, 132 + t * 92, 6, n % 2 ? PINK : ORA, 5, n + now * 0.6, k * Math.min(1, t * 5, (1 - t) * 5)); }
      path([[254, 250], [268, 236], [340, 236], [330, 250]]); g.closePath(); fill('#3a3550'); ink(PALE, 0.8, 1.1); light(280, 238, 8, LAMP, lerp(0.9, 0.4, k)); g.beginPath(); g.moveTo(290, 242); g.quadraticCurveTo(308, 224, 328, 242); g.closePath(); fill('#4a4468'); ink(PALE, 0.9, 1.1); at(262, 254, -1.3, () => pot(0, 0, 26));
      for (const [n, a, b] of [[0, 0.2, 212], [1, 1, 222], [2, 0.7, 262], [3, -0.35, 262], [4, 1.4, 248]]) { const X = 296 + a * lerp(56, 98, k), Y = b - Math.abs(Math.sin(now * 2.4 + n)) * 2; light(X, Y, 6, LAMP, 0.95); for (let m = 0; m < 3; m++) { const f = 12 + m * 9; ell(X - Math.sign(a) * f, Y + 9 + (m % 2) * 4, 3.4, 1.6); fill(`rgba(${RED},${0.85 * k * (1 - m * 0.2)})`); } }
    },
    // 火往前走，粗的细的绳子一根根烧断
    burn({ s, now }) {
      // 粗绳细绳从身后的木桩上拉着他；他像火一样往前走，一根一根烧断
      night(224, { clear: 0.8 }); g.beginPath(); g.rect(L, 232, R - L, 26); fill('rgba(74,66,56,0.45)'); seg(L, 232, R, 232, STRAW, 0.5, 1); seg(L, 258, R, 258, STRAW, 0.5, 1); const x = lerp(150, 326, ramp(s, 0.2, 6.8)), y = 196;
      for (let n = 0; n < 34; n++) { const [q, w, e] = RND[n + 200], px = 60 + q * 340; if (px < x - 12) { ell(px, 235 + w * 20, 2 + e * 6, 1.6); fill(`rgba(${e > 0.5 ? RED : '110,104,112'},${0.6 + 0.3 * Math.sin(now * 2 + n)})`); } }
      const ties = [[34, 92, 9], [16, 122, 3], [44, 148, 6], [18, 172, 2], [40, 200, 7.5], [14, 222, 4]];
      for (const [px, py] of ties) { g.beginPath(); g.rect(px - 6, py - 16, 12, 244 - py + 8); fill('#22304f'); ink(LAMP, 0.95, 1.3); }
      ties.forEach(([px, py, w], n) => { const c = ramp(s, 0.9 + n * 0.8, 1.7 + n * 0.8); for (const d of [-4, 0, 4]) seg(px - 7, py + d, px + 7, py + d + 2, '208,172,120', 1, Math.min(3, w)); if (c < 0.5) { const p = curve(px, py, (px + x) / 2, (py + y) / 2 + 9, x, y); rope(p, '208,172,120', 1, w); light(...p[Math.round(lerp(22, 15, c * 2))], 2 + w * 0.6, ORA, ramp(c, 0, 0.3)); } else { const f = ease((c - 0.5) * 2), q = curve(px, py, lerp((px + x) / 2, px + 22, f), lerp((py + y) / 2, py + 20, f), lerp((px + x) / 2, px + 26 + w, f), lerp((py + y) / 2, Math.min(238, py + 46), f)); rope(q, '150,116,84', 1, w); const [a, b] = q.at(-1); light(a, b, 1.6 + w * 0.35, ORA, 0.8 + 0.2 * Math.sin(now * 3 + n)); smoke(a, b - 3, 24, now + n, 0.6); } });
      glow(x, 176, 130, 100, ORA, 0.45); fire(x, 240, 54, 112, now, 1, false); for (let n = 0; n < 12; n++) { const t = mod(now * 0.7 + n / 12, 1); ell(x - 26 + RND[n][0] * 52 - t * 26, 150 - t * 90, 1.4, 1.4); fill(`rgba(${ORA},${1 - t})`); } mind(x, 204, 11, now, { gold: 1 });
    },
    // 石阶只差最后一级：身后的不会塌，前面就是一片安静的亮光
    steps({ s, now }) {
      // 山坡上凿出来的石阶，只差最后一级；上面是一片安静的亮光
      sky(1); hills(244, L, R, 0.7); const k = ramp(s, 0.6, 5.2), X = (n) => 40 + n * 32 + (n > 0 && n < 8 ? (RND[n][0] - 0.5) * 9 : 0), H = (n) => 246 - n * 19 + (n > 0 && n < 8 ? (RND[n][1] - 0.5) * 5 : 0), top = H(8);
      glow(380, 74, 260, 130, GOLD, 0.35 + 0.35 * k); g.fillStyle = LAND; g.fillRect(L, 246, R - L, 300); seg(L, 246, 40, 246, PALE, 0.7, 1.1); const e = [[40, 700]]; for (let n = 0; n < 8; n++) e.push([X(n) + 2, H(n) + 1], [X(n + 1) + 1, H(n) - 1]); e.push([X(8) + 2, top], [R, top], [R, 700]); path(e); g.closePath(); fill('#22304f'); path(e.slice(1, -1)); ink(LAMP, 0.95, 1.6);
      g.save(); path(e); g.closePath(); g.clip(); for (let n = 0; n < 90; n++) { const [q, w, z] = RND[n + 90], x = 44 + q * 760, y = 96 + w * 176; path([[x, y], [x + 8 + z * 14, y + 4 + z * 6], [x + 12 + z * 14, y + 13]]); ink(PALE, 0.32, 0.8); } g.restore(); for (const [x, y] of [[92, 222], [186, 166], [250, 128]]) tuft(x, y + 2, 0.7);
      for (let x = X(8) + 60, n = 0; x < R; x += 88 + (n % 3) * 20, n++) tree(x, top + 1, 0.52 + (n % 2) * 0.12, now, { c: '#3a4a3a', line: STRAW }); glow(400, top, 200, 26, GOLD, 0.5 * k);
      const q = 2.6 + k * 4.6, n = Math.floor(q), u = q - n, x = 56 + (n + ease(u)) * 32, y = 246 - (n + ease(cl(u * 1.6))) * 19 - 13 - Math.sin(Math.PI * u) * 6; prints(Array.from({ length: n + 1 }, (_, m) => [56 + m * 32, H(m) + 4]), GOLD, 0.95, 0.7); glow(x, y, 90, 70, GOLD, 0.5); mind(x, y, 9.5, now, { gold: 1 }); ring(x, y, 15, GOLD, 0.7, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
