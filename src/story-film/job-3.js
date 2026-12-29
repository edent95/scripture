// 《约伯记》第 3 章的画面，和第 3–7 章共用的画法（jobArt）。谁是哪种光见 job-kit.js。
// 共用的东西都是公元前西亚的：泥砖平顶屋、敞口陶灯、皮袋、骆驼、野驴、木犁。动物照《创世记》的线描画法。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props as genesis } from './genesis-kit.js';
import { ASH, ELIPHAZ, HOLY, RED, jobProps } from './job-kit.js';

export const CLAY = '226,182,140', LEAF = '150,206,186', WOOD = '206,164,116', MUD = '#2c2a3c', STONE = '#2b3654', DARK = '#070b18';
export const RND = (() => { const r = seeded(907); return Array.from({ length: 500 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;

export function jobArt(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K, J = jobProps(K), G = genesis(K);
  const { bez, dim, glow, ground, part, along } = J, { shape } = G;
  const poly = (P, c, q, a = 1, w = 1.2) => { path(P); g.closePath(); if (c) fill(c); if (q) ink(q, a, w); };
  const line = (P, k, c, a = 1, w = 1.4) => { if (k > 0.01 && a > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const box = (x, y, w, h, c, q, a = 1, z = 1.1) => { g.beginPath(); g.rect(x, y, w, h); if (c) fill(c); if (q) ink(q, a, z); };
  /** 夜里的荒野：天、远山、平地。day 天亮多少 */
  const land = (F, { clear = 1, day = 0, hill = 0.85, scrub: b = 1 } = {}) => { sky(clear); dawn(day); if (hill) hills(F, L, R, hill); ground(F); if (b) for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 40], x = L + u * (R - L), y = F + 8 + v * 74; for (const e of [-1, 0, 1]) seg(x, y, x + e * 4, y - 5 - w * 5, LEAF, 0.34 * b, 0.9); } };
  /** 有棱角的粗石，底边中点 (x, y) */
  const rock = (x, y, w, h, c = PALE, f = STONE) => { poly([[x - w, y], [x - w * 0.86, y - h * 0.62], [x - w * 0.34, y - h], [x + w * 0.42, y - h * 0.9], [x + w * 0.95, y - h * 0.45], [x + w, y]], f, c, 0.95, 1.3); path([[x - w * 0.34, y - h], [x - w * 0.1, y - h * 0.5], [x - w * 0.3, y]]); ink(c, 0.38, 0.8); path([[x - w * 0.1, y - h * 0.5], [x + w * 0.95, y - h * 0.45]]); ink(c, 0.38, 0.8); };
  /** 泥砖平顶屋：底边中点 (x, y)，宽 w 高 h；lit 灯多亮 */
  const house = (x, y, w, h, lit = 1, { a = 1, door = 1, c = PALE } = {}) => dim(a, () => {
    if (lit > 0.02) glow(x, y - h * 0.3, w * 0.9, h * 0.9, ELIPHAZ, 0.3 * lit); box(x - w / 2, y - h, w, h, MUD, c, 0.85, 1.2);
    for (let r = 0; r * 6 < h - 6; r++) for (let n = 0; n < w / 11 - 1; n++) { const q = x - w / 2 + 4 + n * 11 + (r % 2) * 5; if (q + 7 < x + w / 2) seg(q, y - h + 7 + r * 6, q + 7, y - h + 7 + r * 6, CLAY, 0.24, 0.6); }
    box(x - w / 2 - 3, y - h - 4, w + 6, 5, '#3a3448', c, 0.95, 1.1); for (let n = 0; n < w / 12; n++) { ell(x - w / 2 + 7 + n * 12, y - h + 4, 1.4, 1.4); fill(`rgba(${WOOD},0.8)`); }
    if (door) box(x - w * 0.32, y - h * 0.62, w * 0.24, h * 0.62, lit > 0.02 ? `rgba(255,206,128,${0.12 + 0.78 * lit})` : DARK, WOOD, 0.85, 1.1); box(x + w * 0.14, y - h * 0.68, w * 0.16, h * 0.2, lit > 0.02 ? `rgba(255,206,128,${0.12 + 0.78 * lit})` : DARK, WOOD, 0.7, 0.9);
  });
  /** 一座小镇：几间屋，中间留给主体。lit(n) 每一间多亮 */
  const TOWN = [[-380, 0, 60, 40], [-300, 5, 46, 32], [-222, 0, 54, 46], [-140, 6, 60, 36], [-62, 0, 48, 42], [460, 0, 54, 44], [534, 6, 46, 32], [612, 0, 60, 46], [700, 4, 52, 36], [780, 0, 56, 42]];
  const town = (F, lit = () => 0.8) => { for (const [n, [x, d, w, h]] of TOWN.entries()) house(x, F + d, w, h, lit(n)); };
  /** 敞口陶灯，底在 (x, y)：fire 火多大，bend 被风吹弯多少 */
  const lamp = (x, y, k, fire, now, bend = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-15, -7], [-12, 0, -5, 0], [6, 0], [12, 0, 19, -8], [8, -6, -15, -7]]); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.2); ell(-1, -7, 13, 2.6); fill('#241a18'); ink(CLAY, 0.8, 0.8); if (fire > 0.02) { const q = Math.sin(now * 7) * 0.8 * fire, h = 17 * fire; glow(17, -14, 62 * fire, 56 * fire, ELIPHAZ, 0.5 * fire); g.beginPath(); g.moveTo(14.5, -8); g.quadraticCurveTo(12 + bend * 3, -8 - h * 0.5, 17 + q + bend * 14, -8 - h * (1 - 0.35 * Math.abs(bend))); g.quadraticCurveTo(22 + bend * 4, -8 - h * 0.45, 19.5, -8); g.closePath(); fill('#ffe2a0'); ink(ELIPHAZ, 1, 1); } });
  /** 铺在地上的褥子：底边左端 (x, y)，长 w；光点不要放在上面 */
  const bed = (x, y, w) => { g.beginPath(); g.roundRect(x, y - 9, w, 9, 3); fill('#3a3650'); ink(CLAY, 0.95, 1.2); for (let q = 10; q < w - 4; q += 12) seg(x + q, y - 8, x + q - 4, y - 1, CLAY, 0.45, 0.8); g.beginPath(); g.roundRect(x + w - 26, y - 16, 24, 8, 3); fill('#51486a'); ink(CLAY, 0.95, 1.1); for (let q = 0; q < 6; q++) seg(x - 1, y - 8 + q * 1.4, x - 7, y - 8 + q * 1.6, CLAY, 0.6, 0.7); };
  /** 走路的杖，脚在 (x, y)，rot 往右倒 */
  const staff = (x, y, h, rot = 0, a = 1) => at(x, y, rot, () => { seg(0, 0, 0, -h, WOOD, a, 2.4); g.beginPath(); g.arc(3.4, -h, 3.4, Math.PI, TAU + 0.6); ink(WOOD, a, 2.2); });
  /** 一条细细的声音：从 (x0, y0) 到 (x1, y1) 的波线 */
  const wave = (x0, y0, x1, y1, now, c, a, k = 1, amp = 3.4) => { if (k <= 0.02 || a <= 0.01) return; const d = Math.hypot(x1 - x0, y1 - y0), m = Math.max(3, Math.ceil(d / 4)), nx = -(y1 - y0) / d, ny = (x1 - x0) / d, P = Array.from({ length: m + 1 }, (_, n) => { const u = n / m, q = Math.sin(u * d * 0.2 - now * 2.6) * amp * Math.min(1, u * 5, (1 - u) * 5 + 0.2); return [lerp(x0, x1, u) + nx * q, lerp(y0, y1, u) + ny * q]; }); path(part(P, k)); ink(c, a, 1.5); };
  /** 横着刮过的风：n 条，y0 到 y1；dir 1 往右 */
  const gust = (now, y0, y1, a, { n = 16, dir = 1, c = PALE, v = 0.4, len = 90 } = {}) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const [u, w, z] = RND[m + 90], t = mod(now * v * (0.7 + w * 0.6) + u, 1), x = dir > 0 ? lerp(L - 80, R + 80, t) : lerp(R + 80, L - 80, t), y = lerp(y0, y1, z), P = Array.from({ length: 12 }, (_, i) => [x - dir * i * len / 11, y + Math.sin(i * 0.55 + m + now) * 4]); path(P); ink(c, a * (0.35 + 0.5 * w), 0.9 + w); } };
  /** 一根大麦：k 长到多高，c 颜色 */
  const barley = (x, y, h, now, c = GOLD, a = 1, lean = 0) => { if (h < 1) return; const w = Math.sin(now * 1.1 + x * 0.3) * h * 0.05 + lean * h, tx = x + w, ty = y - h * (1 - Math.abs(lean) * 0.4); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(c, a * 0.9, 1.1); if (h > 9) for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { ell(tx + e * 1.6, ty + n * 3, 1.1, 2, e * 0.5); fill(`rgba(${c},${a})`); } if (h > 9) for (const e of [-1, 0, 1]) seg(tx, ty, tx + e * 3, ty - 7, c, 0.75 * a, 0.7); };
  /** 荆棘：一根弯枝带刺 */
  const thorn = (x, y, h, now, c = RED, a = 1, lean = 0.25, seed = 0) => { if (h < 1 || a <= 0.01) return; const P = bez(x, y, x - lean * h * 0.5, y - h * 0.6, x + lean * h + Math.sin(now + x) * 0.8, y - h, 8); path(P); ink(c, a, 1.5); for (let n = 1; n < 8; n++) { const [u, v] = P[n], e = (n + seed) % 2 ? 1 : -1; seg(u, v, u + e * 5, v - 3.5, c, a, 1); } };
  /** 捆好的一捆禾，底边中点 (x, y) */
  const sheaf = (x, y, k, rot = 0, a = 1) => dim(a, () => at(x, y, rot, () => { g.scale(k, k); for (let n = -5; n <= 5; n++) { g.beginPath(); g.moveTo(n * 2.4, 0); g.quadraticCurveTo(n * 0.7, -18, n * 3.4, -40 + n * n * 0.4); ink(GOLD, 0.95, 1.5); for (let m = 0; m < 3; m++) for (const e of [-1, 1]) { ell(n * 3.4 + e * 1.5 + n * 0.2, -40 + n * n * 0.4 - m * 3.2, 1.2, 2.2, e * 0.5); fill('#ffe2a0'); } } seg(-6, -18, 6, -18, WOOD, 1, 3.4); }));
  /** 狮子，头朝右；gape 嘴张多大，teeth 牙还剩多少，step 走路 */
  const lion = (x, y, k, now, { gape = 0, teeth = 1, step = 0, dir = 1, mane = 1, a = 1 } = {}) => dim(a, () => at(x, y, 0, () => {
    g.scale(k * dir, k); const D = '#4a3226', E = CLAY, leg = (u, b, p, c) => { const w = Math.sin(step + p) * 9 * (step ? 1 : 0); shape([[u - 7, b], [u - 9 + w * 0.3, b + 18, u - 5 + w, -3], [u - 4 + w, 0], [u + 9 + w, 0], [u + 11 + w, -4, u + 5 + w, -5], [u + 5 + w * 0.3, b + 20, u + 8, b]]); g.closePath(); fill(c); ink(E, 0.9, 1.2); };
    shape([[-50, -46], [-78, -40, -84, -62], [-88, -76, -98, -72 + Math.sin(now * 1.4) * 3]]); ink(E, 1, 2.6); ell(-101, -72 + Math.sin(now * 1.4) * 3, 7, 5, 0.3); fill('#6b4226'); ink(E, 1, 1);
    leg(-34, -34, 2.6, '#35231d'); leg(26, -36, 0.4, '#35231d'); leg(-44, -36, 0, D); leg(16, -36, 3.3, D);
    shape([[-54, -40], [-58, -60, -38, -60], [-10, -56, 10, -66], [40, -70, 46, -48], [40, -30, 18, -30], [-10, -24, -30, -32], [-48, -30, -54, -40]]); g.closePath(); fill(D); ink(E, 1, 1.5); for (const q of [-30, -16, -2]) { g.beginPath(); g.moveTo(q, -52); g.quadraticCurveTo(q - 4, -42, q + 2, -34); ink(E, 0.35, 1); }
    if (mane) for (const [m, l, c] of [[15, 34, '#5a3520'], [13, 25, '#74482a']]) for (let n = 0; n < m; n++) { const t = 1.25 + (n / (m - 1)) * 3.5, q = l * (0.82 + RND[n + m][0] * 0.36) + Math.sin(now * 2 + n) * 1.2, cx = 42, cy = -64; shape([[cx + Math.cos(t - 0.3) * 9, cy + Math.sin(t - 0.3) * 9], [cx + Math.cos(t - 0.1) * q * 0.7, cy + Math.sin(t - 0.1) * q * 0.7, cx + Math.cos(t + 0.1) * q, cy + Math.sin(t + 0.1) * q + 3], [cx + Math.cos(t + 0.25) * q * 0.6, cy + Math.sin(t + 0.25) * q * 0.6, cx + Math.cos(t + 0.35) * 9, cy + Math.sin(t + 0.35) * 9]]); g.closePath(); fill(c); ink(E, 0.7, 0.9); } else { shape([[26, -66], [34, -78, 44, -80], [44, -50], [30, -48, 26, -66]]); g.closePath(); fill(D); }
    const o = 4 + 11 * gape; ell(36, -82, 5, 5); fill(D); ink(E, 1, 1.2);
    if (gape > 0.1) { shape([[46, -62], [72, -64], [66, -56 + o], [46, -54]]); g.closePath(); fill('#7a2f2a'); }
    shape([[44, -60], [56, -58 + o * 0.5, 67, -60 + o], [69, -55 + o, 64, -53 + o], [54, -50 + o * 0.7, 42, -50]]); g.closePath(); fill(D); ink(E, 1, 1.3); shape([[34, -80], [48, -88, 58, -80], [70, -78, 74, -70], [74, -64, 68, -64], [56, -64, 46, -60], [34, -62, 34, -80]]); g.closePath(); fill(D); ink(E, 1, 1.4); shape([[68, -77], [75, -76, 73, -70]]); g.closePath(); fill('#120c14'); ink(E, 1, 0.8); seg(54, -76, 60, -74, '255,214,140', 1, 1.8);
    if (gape > 0.1) for (const [u, h, d] of [[69, 9, 1], [62, 5, 1], [56, 4, 1], [65, -8, 0], [58, -4, 0]]) { const y0 = d ? -64 : -59 + o * (u > 60 ? 0.95 : 0.7), z = h * teeth; poly([[u - 2.2, y0], [u - 0.6, y0 + z], [u + 0.4, y0 + z * (teeth < 0.9 ? 0.6 : 1)], [u + 2.2, y0]], '#f4ecd8', null); }
  }));
  /** 幼狮，头朝右 */
  const cub = (x, y, k, step, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); for (const [u, p] of [[-15, 0], [-10, 2.4], [9, 3.3], [14, 0.8]]) { const w = Math.sin(step + p) * 4; path([[u, -14], [u + w, -1]]); ink(CLAY, 1, 5.4); path([[u, -14], [u + w, -1]]); ink('90,62,44', 1, 3.2); } shape([[-19, -20], [-29, -20, -31, -30]]); ink(CLAY, 1, 1.8); shape([[-20, -16], [-22, -27, -8, -27], [6, -26, 13, -29], [20, -22, 14, -13], [0, -9, -20, -16]]); g.closePath(); fill('#5a3e2c'); ink(CLAY, 1, 1.3); for (const e of [16, 25]) { ell(e, -39, 3.2, 3.4); fill('#5a3e2c'); ink(CLAY, 1, 1); } shape([[13, -34], [16, -41, 25, -39], [33, -34, 32, -29], [25, -24, 16, -26], [12, -28, 13, -34]]); g.closePath(); fill('#5a3e2c'); ink(CLAY, 1, 1.2); ell(26, -34, 1, 1); fill('#120c14'); ell(32, -31, 1.4, 1.2); fill('#120c14'); });
  /** 野驴，头朝右：eat 低头吃草，bray 仰头叫 */
  const onager = (x, y, k, now, { step = 0, eat = 0, bray = 0, dir = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); const B = '#6a5a4c', E = '236,214,180', w2 = Math.sin(now * 1.7) * 2; for (const [u, ph] of [[-21, 0], [-15, 2.4], [15, 3.3], [21, 0.9]]) { const w = Math.sin(step + ph) * 5; path([[u, -26], [u + w * 0.4, -13], [u + w, 0]]); ink(E, 1, 4.8); path([[u, -26], [u + w * 0.4, -13], [u + w, -1]]); ink('112,94,78', 1, 2.6); }
    g.beginPath(); g.moveTo(-27, -40); g.quadraticCurveTo(-36, -30, -33 + w2, -14); ink(E, 1, 1.6); ell(-33 + w2, -12, 2.2, 4.4); fill(`rgb(${E})`);
    at(20, -38, eat * 1.5 - bray * 0.45, () => { shape([[-6, 8], [-4, -8, 7, -20], [12, -28, 19, -26], [27, -18, 33, -7], [34, -1, 27, -1], [19, -4, 15, -9], [11, 4, 4, 11]]); g.closePath(); fill(B); ink(E, 1, 1.4); for (const [p, q] of [[10, 6], [15, 11]]) { shape([[p, -24], [q - 3, -36, q + 1, -46], [q + 8, -38, p + 5, -25]]); g.closePath(); fill(B); ink(E, 1, 1.2); } for (let n = 0; n < 6; n++) seg(-3 + n * 2, -8 - n * 2.6, -7 + n * 2, -12 - n * 2.6, E, 0.9, 1.3); ell(21, -18, 1.4, 1.4); fill('#0a1022'); if (bray > 0.3) { shape([[26, -3], [30, 2 + bray * 4, 24, 4 + bray * 3], [18, 0, 16, -6]]); g.closePath(); fill(B); ink(E, 1, 1.2); } });
    shape([[-28, -40], [-14, -47, 6, -43], [18, -45, 26, -48], [32, -36, 26, -28], [6, -20, -18, -24], [-33, -26, -28, -40]]); g.closePath(); fill(B); ink(E, 1, 1.5); path([[-26, -43], [-8, -45], [14, -44]]); ink('60,46,40', 0.9, 2.2);
  });
  /** 骆驼，头朝右；load 驮不驮东西，low 头垂多低 */
  const camel = (x, y, k, t = 0, { load = 1, low = 0, dir = 1, a = 1 } = {}) => dim(a, () => at(x, y, 0, () => {
    g.scale(k * dir, k); const E = '236,206,156'; for (const [u, ph] of [[-20, 0], [-14, 2.4], [14, 3.4], [20, 0.9]]) { const w = Math.sin(t + ph) * 5; path([[u, -30], [u + w * 0.4, -15], [u + w, 0]]); ink(E, 1, 4); path([[u, -30], [u + w * 0.4, -15], [u + w, -1]]); ink('106,82,56', 1, 2); }
    at(25, -36, low * 0.9, () => { shape([[-8, -4], [7, 4, 11, -10], [13, -24, 19, -32], [25, -36, 35, -29], [37, -24, 31, -23], [23, -23, 21, -16], [20, 8, 3, 11]]); g.closePath(); fill('#6a5238'); ink(E, 1, 1.4); ell(26, -29, 1.2, 1.2); fill('#120e18'); });
    shape([[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [22, -45, 28, -34], [26, -26, 14, -24], [0, -22, -20, -27], [-32, -30, -28, -40]]); g.closePath(); fill('#6a5238'); ink(E, 1, 1.4); seg(-28, -38, -33, -22, E, 1, 1.4);
    if (load) { for (const e of [-13, 6]) { g.beginPath(); g.roundRect(e - 4, -47, 13, 17, 3); fill('#5a3f4a'); ink(CLAY, 1, 1.1); seg(e - 3, -40, e + 8, -40, CLAY, 0.6, 0.8); } path([[-14, -48], [0, -60], [12, -48]]); ink(CLAY, 0.9, 1.4); }
  }));
  /** 皮水袋，挂在 (x, y)；full 装了多少 */
  const skin = (x, y, k, full = 1) => at(x, y, 0, () => { g.scale(k, k); const w = lerp(4, 10, full); shape([[-2, 0], [-w, 6, -w, 16], [-w * 0.8, 24, 0, 24], [w * 0.8, 24, w, 16], [w, 6, 2, 0]]); g.closePath(); fill('#5a4234'); ink(CLAY, 1, 1.2); seg(-3, 1, 3, 1, WOOD, 1, 2.4); if (full < 0.4) for (const e of [-1, 1]) seg(e * 1.4, 5, e * 2, 20, CLAY, 0.6, 0.8); });
  /** 干裂的泥：多边形的裂纹铺在 (x0..x1, y0..y1) */
  const cracked = (x0, x1, y0, y1, a = 1, c = CLAY) => { if (a <= 0.01) return; const nx = Math.ceil((x1 - x0) / 26), ny = Math.max(2, Math.ceil((y1 - y0) / 13)), P = (i, j) => { const [u, v] = RND[mod(i * 7 + j * 31, 480)]; return [lerp(x0, x1, i / nx) + (u - 0.5) * 15 + (j % 2) * 12, lerp(y0, y1, j / ny) + (v - 0.5) * 7]; }; g.beginPath(); for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const p = P(i, j); if (i < nx) { g.moveTo(...p); g.lineTo(...P(i + 1, j)); } if (j < ny) { g.moveTo(...p); g.lineTo(...P(i, j + 1)); } } ink(c, 0.6 * a, 1.1); };
  /** 脚印，沿折线 P 从 0 到 k */
  const steps = (P, k, n = 14, c = PALE, a = 0.7) => { for (let m = 0; m < n; m++) { const u = m / n; if (u < k - 0.02) { const [x, y] = along(P, u); ell(x, y + (m % 2 ? 2.4 : -2.4), 2.4, 1.4); fill(`rgba(${c},${a})`); } } };
  /** 一支箭，箭头在 (x, y)，rot 0 是朝右飞 */
  const arrow = (x, y, w, rot = 0, a = 1, c = PALE) => at(x, y, rot, () => { seg(-w, 0, -5, 0, WOOD, a, 1.7); poly([[-8, -3.4], [1, 0], [-8, 3.4]], '#9a7a4c', c, a, 1); for (const q of [0, 4, 8]) for (const e of [-1, 1]) seg(-w + q, 0, -w + q - 5, e * 4.4, c, 0.9 * a, 1); });
  /** 一团火，底边中点 (x, y)，高 h */
  const flame = (x, y, h, now, a = 1, c = '244,150,84') => { if (h < 1 || a <= 0.01) return; glow(x, y - h * 0.4, h * 1.5, h * 1.3, c, 0.5 * a); for (let n = -3; n <= 3; n++) { const hh = h * (1 - Math.abs(n) * 0.2) * (0.8 + 0.2 * Math.sin(now * 5 + n * 1.9)), bx = x + n * h * 0.13, w = Math.sin(now * 3.7 + n) * h * 0.08; g.beginPath(); g.moveTo(bx - h * 0.1, y); g.quadraticCurveTo(bx - h * 0.12, y - hh * 0.5, bx + w, y - hh); g.quadraticCurveTo(bx + h * 0.12, y - hh * 0.4, bx + h * 0.1, y); g.closePath(); fill(`rgba(${c},${0.42 * a})`); ink(c, 0.95 * a, 1.1); } };
  return { ...G, ...J, poly, line, box, land, rock, house, town, lamp, bed, staff, wave, gust, barley, thorn, sheaf, lion, cub, onager, camel, skin, cracked, steps, arrow, flame, ring, light, HOLY, ASH };
}

export const BEATS = [
  { at: '约伯开了口，咒诅自己的日子', set: 'circle', dur: 7, p: {} },
  { at: '愿那一夜也消失', set: 'vanish', dur: 8, p: {} },
  { at: '愿上帝在上面不过问它', set: 'day', dur: 7.5, p: { dark: 1 } },
  { at: '愿黑暗和死亡的阴影把它认领回去', set: 'day', dur: 7.5, p: { dark: 1, claim: 1 } },
  { at: '不能算进月份的数目', set: 'lamps', dur: 8, p: {} },
  { at: '愿里面听不到一声欢呼', set: 'silent', dur: 7.5, p: {} },
  { at: '那些有本事惹动利维坦的人', set: 'rouse', dur: 8, p: {} },
  { at: '愿它等光，光却不来', set: 'nodawn', dur: 8, p: {} },
  { at: '它没有关上我母亲的胎门', set: 'door', dur: 7.5, p: {} },
  { at: '我为什么不一出母胎就死', set: 'wick', dur: 7.5, p: {} },
  { at: '为什么有一双膝盖接住我', set: 'held', dur: 7.5, p: {} },
  { at: '我现在早已躺下，安安静静', set: 'rest', dur: 8, p: {} },
  { at: '跟地上的君王和谋士在一起', set: 'kings', dur: 7.5, p: {} },
  { at: '像从来没有见过光的婴孩', set: 'seed', dur: 8, p: {} },
  { at: '恶人不再搅扰', set: 'cease', dur: 8, p: {} },
  { at: '再也听不见监工的吆喝', set: 'freed', dur: 8, p: {} },
  { at: '小的大的都在那里', set: 'level', dur: 8, p: {} },
  { at: '为什么有光赐给受苦的人', set: 'morning', dur: 7.5, p: {} },
  { at: '他们挖着找它', set: 'dig', dur: 8, p: {} },
  { at: '他的路被遮住了', set: 'hedge', dur: 8, p: {} },
  { at: '我的吼声像水一样涌出来', set: 'pour', dur: 8, p: {} },
  { at: '偏偏找上了我', set: 'found', dur: 8, p: {} },
  { at: '搅扰却来了', set: 'unrest', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.day = { dark: 0, claim: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, A = jobArt(K);
  const { barley, bez, box, circle, dim, glow, ground, house, land, part, poly, rock, shape, soul, thorn } = A, KINGLY = '190,150,240';
  const veil = (a, y0 = -400, y1 = 700, c = '4,5,12') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(L, y0, R - L, y1 - y0); } };
  /** 欢声：从 (x, y) 往上冒的一把小金点 */
  const cheer = (x, y, w, h, now, a, n = 9) => { if (a > 0.02) for (let i = 0; i < n; i++) { const [u, v] = RND[i + 30], t = mod(now * 0.32 + v + i / n, 1); light(x + (u - 0.5) * w * (0.5 + t), y - t * h, 2.1, GOLD, a * Math.min(1, t * 6) * (1 - t)); } };
  return {
    circle({ s, now }) { land(214); circle(now, { who: s > 2.4 ? 1 : 0, talk: ramp(s, 2.4, 4) }); }, // 先是静，然后约伯开口

    vanish({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 2), gone = ramp(s, 3.6, 7); land(F); // 夜里一家屋里报喜，灯亮、有小小的金光；然后整间屋、那一夜的灯都淡掉，地上空了
      dim(1 - gone, () => { house(200, F + 6, 124, 90, 1); light(216, F - 12, 6 * k, GOLD, k); cheer(200, F - 88, 130, 74, now, k, 18); jar(118, F + 14, 24, 1); jar(284, F + 16, 28, 1); }); if (gone > 0.2) { g.setLineDash([2, 8]); path([[138, F + 6], [138, F - 88], [262, F - 88], [262, F + 6]]); ink(ASH, 0.55 * gone, 1.2); g.setLineDash([]); } for (const [x, w] of [[14, 46], [386, 46], [-90, 56], [-220, 60], [-350, 54], [500, 58], [630, 54], [760, 60]]) house(x, F + 2, w, w * 0.62, 0.75);
    },

    day({ now, p }) {
      const F = 212, d = p.dark, c = p.claim; sky(1); dawn(1 - 0.9 * d); hills(F, L, R, 1); ground(F); // 太阳刚升上来，就黑掉；黑暗从地里伸上来，云从上面压下来，把那一天收回去
      const y = 118 + 46 * c; if (d < 0.98) A.sun(200, y, 24, now, 1 - d); ell(200, y, 24, 24); fill(`rgba(8,9,18,${d})`); ink('255,214,150', d * 0.9, 2); glow(200, y, 60 + 40 * c, 60 - 20 * c, ELIPHAZ, 0.35 * d); house(94, F + 4, 60, 44, 0.8 * (1 - d)); veil(0.35 * d);
      if (c > 0.01) { for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 60], x = 200 + (u - 0.5) * 700, yy = lerp(-110, 28 + v * 62, c) + Math.sin(now * 0.5 + n) * 4; ell(x, yy, 50 + w * 36, 24 + w * 16); fill('rgba(12,14,28,0.92)'); g.beginPath(); g.ellipse(x, yy, 50 + w * 36, 24 + w * 16, 0, 0.3, 2.6); ink(PALE, 0.22 * c, 0.9); } for (let r = 0; r < 4; r++) { const T = []; for (let x = L; x <= R; x += 8) T.push([x, F + 6 + r * 12 - c * (48 - r * 5 + 22 * Math.exp(-(((x - 200 + Math.sin(now * 0.3 + r) * 20) / 170) ** 2))) + Math.sin(x * 0.03 + now * (0.7 + r * 0.2) + r * 2) * 5 * c]); path(T); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#0d0f1c', '#0a0b16', '#070811', '#04050c'][r]); path(T); ink('140,122,176', (0.75 - r * 0.15) * c, 1.3); } }
    },

    lamps({ s, now }) {
      const F = 210, k = ramp(s, 2, 5.6); sky(0.5); g.fillStyle = '#1d1c2c'; g.fillRect(L, -400, R - L, 400 + F); for (let r = 0; r < 24; r++) for (let n = 0; n < 34; n++) { const y = -60 + r * 12; if (y < F - 3) seg(L + n * 37 + (r % 2) * 18, y, L + n * 37 + (r % 2) * 18 + 24, y, CLAY, 0.12, 0.7); } ground(F); // 墙龛里一排灯；浓黑伸过来，把其中一盏拿走，那里就空着
      for (const y of [96, 166]) { box(L, y, R - L, 7, '#4a3a34', WOOD, 1, 1.2); } for (let r = 0; r < 2; r++) for (let n = -8; n < 14; n++) { const x = 36 + n * 54, y = 96 + r * 70, me = r === 1 && n === 3; if (me) { dim(1 - k, () => A.lamp(x + 60 * k, y - 34 * k, 1.05, 1 - k, now)); } else A.lamp(x, y, 1.05, 0.85, now + n + r * 3); }
      if (k > 0.01) { const x = 198, a = Math.sin(Math.PI * k); for (let n = 0; n < 9; n++) { const P = bez(430 + n * 10, 120 + n * 14, 330, 110 + n * 11, lerp(400, x + 4, cl(k * 2)) + 40 * cl(k * 2 - 1), 150 + (n - 4) * 5, 20); path(P); ink('5,6,13', 0.95 * a, 15 - n); path(P); ink('120,104,150', 0.35 * a, 1); } ell(198, 160, 21, 4); ink(ASH, 0.8 * k, 1.2); }
    },

    silent({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 3); land(F); // 别家都有欢声，只有当中这一家，黑的，一点声音也没有；门口的摇篮是空的
      for (const [n, [x, w]] of [[34, 56], [104, 48], [298, 48], [368, 56], [-80, 60], [-200, 56], [-330, 60], [480, 60], [610, 56], [740, 60]].entries()) { house(x, F + 2, w, w * 0.7, 0.95); cheer(x, F - w * 0.7 - 4, w, 62, now + n * 0.7, k); } house(200, F + 14, 96, 76, 0); at(268, F + 40, Math.sin(now * 0.9) * 0.05, () => { shape([[-24, -12], [-20, 5, 0, 5], [20, 5, 24, -12]]); g.closePath(); fill('#4a3a30'); ink(WOOD, 1, 1.5); for (let n = -3; n <= 3; n++) seg(n * 6, -12, n * 5, 2, WOOD, 0.6, 1); ell(0, -12, 24, 5); fill('#0c0f1c'); ink(WOOD, 1, 1.3); });
    },

    rouse({ s, now }) {
      const W = 118, k = ramp(s, 1.4, 6), E = '126,196,190'; sky(0.8); hills(W - 6, L, R, 0.5); g.fillStyle = '#0c1c34'; g.fillRect(L, W, R - L, 600); for (let n = 0; n < 5; n++) { path(Array.from({ length: 80 }, (_, i) => [L + i * 16, W + n * 7 + Math.sin(i * 0.7 + now * (1 + k) + n) * (1.5 + 4 * k)])); ink(LAMP, n ? 0.3 : 0.9, n ? 0.8 : 1.4); }
      // 岸崖上几点暗红的光朝海里念；深处盘着的巨兽被念醒，身子一圈圈动起来
      poly([[L, W + 8], [L, 74], [30, 70], [78, 78], [92, W + 6], [84, 170], [60, 320], [L, 320]], '#26263a', PALE, 0.9, 1.4); for (let n = 0; n < 4; n++) { const x = 8 + n * 19, y = 62 - (n % 2) * 5 + n * 1.5; light(x, y, 6.4, RED, 0.95); A.wave(x + 6, y + 4, lerp(x, 190 + n * 8, 0.95), 176 + n * 7, now, RED, 0.75, ramp(s, 0.3 + n * 0.3, 2.4 + n * 0.3), 3); }
      const w = 0.35 + 0.65 * k, P = Array.from({ length: 74 }, (_, i) => { const u = i / 73, t = u * 11 - now * 0.35 * k, r = lerp(104, 26, u); return [250 + Math.cos(t) * r * 1.12, 222 + Math.sin(t) * r * 0.5 * w - 26 * k * (1 - u) + 4 * Math.sin(now + i * 0.3)]; }); path(P); ink(E, 1, 21); path(P); ink('30,68,78', 1, 18); for (let i = 1; i < 73; i += 2) { const [x, y] = P[i]; ell(x, y - 5, 2.4, 1.5); fill(`rgba(${E},0.75)`); }
      const [hx, hy] = P[73]; at(lerp(hx, 214, 0.6), lerp(hy, 206 - 30 * k, 0.8), -0.12 * k, () => { shape([[30, -16], [6, -26, -24, -13], [-48, -9, -54, 1], [-48, 9, -22, 9], [8, 22, 32, 14]]); g.closePath(); fill('#24525c'); ink(E, 1, 1.7); path([[-52, 3], [-30, 3], [-14, 0]]); ink(E, 1, 1.3); if (k > 0.4) { ell(-14, -8, 4.6, 3.4 * cl(k * 2 - 0.8)); fill('#ffe2a0'); } else seg(-19, -8, -9, -8, E, 1, 1.5); for (let n = 0; n < 4; n++) poly([[-4 + n * 9, -20 + n], [4 + n * 10, -34 + n * 2], [6 + n * 9, -18 + n]], '#2f6a6c', E, 1, 1); });
      for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 20], t = mod(now * 0.25 + v, 1); ring(170 + u * 170, 210 - t * 86, 1.6 + v * 2, LAMP, 0.7 * k * (1 - t), 1); }
    },

    nodawn({ s, now }) {
      const F = 196, k = cl(s / 7), glim = Math.sin(Math.PI * cl(s / 4.4)); sky(0); for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 110], x = lerp(L, R, (u + n * 0.618) % 1), y = -90 + v * 230, a = 1 - cl(k * 2.1 - w * 0.95); light(x, y, 1.4 + w * 1.3, LAMP, a); if (a < 0.5) ring(x, y, 1.8, ASH, 0.28, 0.8); } // 天边刚有一线亮，又没了；星一颗颗灭掉，他坐在那里等，光不来
      glow(300, F + 2, 260, 60, ELIPHAZ, 0.95 * glim); g.fillStyle = `rgba(255,214,150,${0.9 * glim})`; g.fillRect(140, F - 2, 320, 2.4); hills(F, L, R, 0.9); ground(F); veil(0.35 * k); soul(112, F + 24, 9, GOLD, now, { a: 1 - 0.35 * k }); g.setLineDash([3, 7]); seg(126, F + 20, lerp(126, 286, 1 - 0.6 * k), F + 4, GOLD, 0.6 * (1 - k * 0.7), 1.3); g.setLineDash([]);
    },

    door({ s, now }) {
      const F = 226, k = ramp(s, 1, 5.4); g.fillStyle = '#14131f'; g.fillRect(L, -400, R - L, 1100); for (let r = 0; r < 26; r++) for (let n = 0; n < 34; n++) { const x = L + n * 37 + (r % 2) * 18, y = -70 + r * 12; if (y < F - 3 && (x + 24 < 136 || x > 262)) seg(x, y, x + 24, y, CLAY, 0.16, 0.8); } // 从里往外看：门一直开着，小小的金光出去了，外面是刮着的红风
      g.save(); g.beginPath(); g.rect(142, 54, 116, F - 54); g.clip(); const q = g.createLinearGradient(0, 54, 0, F); q.addColorStop(0, '#3a1c26'); q.addColorStop(1, '#9a4a34'); g.fillStyle = q; g.fillRect(142, 54, 116, F); hills(F - 24, L, R, 0.9); g.fillStyle = '#2c2028'; g.fillRect(142, F - 24, 116, 60); A.gust(now, 70, F - 20, 0.95, { n: 40, c: RED, v: 0.7, dir: -1 }); for (let n = 0; n < 5; n++) rock(154 + n * 24, F - 12 + (n % 2) * 7, 7, 9, RED, '#4a2a30'); g.restore();
      for (const x of [134, 256]) box(x, 46, 10, F - 46, '#4a3a34', WOOD, 1, 1.5); box(122, 40, 156, 12, '#4a3a34', WOOD, 1, 1.5); poly([[134, 52], [134, F], [84, F + 22], [84, 34]], '#5a4438', WOOD, 1, 1.5); for (let n = 1; n < 4; n++) seg(134 - n * 12.5, 52 - n * 4.5, 134 - n * 12.5, F + n * 5.5, WOOD, 0.6, 1.1); ground(F); path([[144, F], [256, F], [292, 330], [108, 330]]); g.closePath(); fill('rgba(226,120,84,0.16)'); poly([[84, 34], [134, 52], [134, F], [84, F + 22]], '#5a4438', WOOD, 1, 1.5); for (let n = 1; n < 4; n++) seg(134 - n * 12.5, 52 - n * 4.5, 134 - n * 12.5, F + n * 5.5, WOOD, 0.6, 1.1); soul(lerp(212, 200, k), lerp(F + 34, F - 22, k), lerp(9.5, 6, k), GOLD, now);
    },

    wick({ s, now }) {
      const F = 212, lit = ramp(s, 0.4, 1.4), out = ramp(s, 3.4, 4.6); land(F, { scrub: 0 }); // 灯芯刚点着，一口气就灭了，只剩一缕烟
      at(180, F + 22, 0, () => { g.scale(5, 5); shape([[-15, -7], [-12, 0, -5, 0], [6, 0], [12, 0, 19, -8], [8, -6, -15, -7]]); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 0.45); ell(-1, -7, 13, 2.4); fill('#241a18'); ink(CLAY, 0.9, 0.35); seg(6, -6.4, 17.4, -8.6, '236,226,206', 1, 0.9); }); const x = 268, y = F - 22, f = lit * (1 - out), w = Math.sin(now * 7) * 2 + out * 24; if (f > 0.02) { glow(x, y - 20, 120 * f, 110 * f, GOLD, 0.75); g.beginPath(); g.moveTo(x - 9 * f, y); g.quadraticCurveTo(x - 13 * f, y - 26 * f, x + w, y - 66 * f); g.quadraticCurveTo(x + 14 * f, y - 24 * f, x + 9 * f, y); g.closePath(); fill('#ffe2a0'); ink(GOLD, 1, 1.6); } else light(x, y - 1, 2.4, '240,140,90', 0.4 + 0.3 * Math.sin(now * 2)); if (s > 3 && s < 5) A.gust(now, y - 50, y + 4, Math.sin(Math.PI * (s - 3) / 2), { n: 14, c: LAMP, v: 0.8 });
      if (out > 0.3) for (let n = 0; n < 3; n++) { path(Array.from({ length: 30 }, (_, i) => [x + Math.sin(i * 0.24 - now * 0.9 + n * 0.8) * (1 + i * 0.75) + n * 3, y - 4 - i * 5.4])); ink(LAMP, out * (0.7 - n * 0.2), 1.5); }
    },

    held({ s, now }) {
      const F = 208, k = ramp(s, 0.6, 4), M = '255,198,170'; sky(0.6); g.fillStyle = '#1f1b2a'; g.fillRect(L, -400, R - L, 400 + F); for (let r = 0; r < 24; r++) for (let n = 0; n < 34; n++) { const y = -60 + r * 12; if (y < F - 3) seg(L + n * 37 + (r % 2) * 18, y, L + n * 37 + (r % 2) * 18 + 24, y, CLAY, 0.12, 0.7); } ground(F); A.lamp(56, F + 8, 1.1, 1, now); // 铺着羊毛的浅筐接住刚生下来的小小金光，母亲的光挨过来；旁边一碗奶
      glow(200, F - 30, 150, 110, M, 0.35 * k); shape([[132, F - 12], [138, F + 32, 200, F + 32], [262, F + 32, 268, F - 12]]); g.closePath(); fill('#4a3a30'); ink(WOOD, 1, 1.6); for (let r = 0; r < 4; r++) for (let n = 0; n < 12; n++) { const x = 146 + n * 9.6; if (Math.abs(x - 200) < 62 - r * 9) seg(x, F - 6 + r * 9, x + 6, F - 2 + r * 9, WOOD, 0.6, 1.1); } for (let n = 0; n < 13; n++) { ell(140 + n * 10, F - 14 - 4 * Math.sin(n / 12 * Math.PI), 9.5, 8); fill('#c9cde0'); ink('244,246,255', 1, 1.2); }
      soul(200, lerp(F - 96, F - 36, k), 6.2, GOLD, now); light(lerp(330, 252, k), lerp(F - 60, F - 52, k), 15, M, 1); g.beginPath(); g.arc(214, F - 40, 34, 2.1, 2.1 + 3.9 * k); ink(M, 0.75 * k, 1.5); ell(320, F + 28, 24, 7); fill('#6a4c38'); ink(CLAY, 1, 1.4); shape([[296, F + 28], [300, F + 46, 320, F + 46], [340, F + 46, 344, F + 28]]); fill('#6a4c38'); ink(CLAY, 1, 1.4); ell(320, F + 28, 20, 5); fill('#eef0fa');
    },

    rest({ s, now }) {
      const F = 104, k = ramp(s, 0.8, 5); sky(0.7); hills(F, L, R, 0.7); A.below(F, now * 0.4, 1, 26); A.gust(now, -30, F - 14, 0.8, { n: 26, c: RED, v: 0.6 }); // 地面上风一直刮；底下没有声音，他本来早就可以睡在这里
      const y = lerp(F + 6, 198, k); g.fillStyle = 'rgba(28,30,48,.9)'; ell(200, 214, 66, 9); fill('#1a1e30'); ink(PALE, 0.5, 1); light(200, y, 9, GOLD, 1 - 0.75 * k); ring(200, y, 10, GOLD, 0.35 + 0.55 * k, 1.5);
    },

    kings({ s, now }) {
      const F = 108, k = ramp(s, 0.8, 5); sky(1); hills(F, L, R, 0.7); for (const [x, w, h] of [[96, 34, 40], [138, 28, 26], [262, 38, 34], [306, 24, 48], [-60, 40, 30], [-190, 30, 44], [440, 36, 30], [580, 30, 46], [700, 36, 30]]) { poly([[x - w / 2, F], [x - w / 2, F - h], [x - w * 0.2, F - h * 0.8], [x + w * 0.1, F - h * 0.92], [x + w * 0.3, F - h * 0.5], [x + w / 2, F - h * 0.4], [x + w / 2, F]], '#232c48', PALE, 0.8, 1.1); for (let r = 1; r < h / 9; r++) seg(x - w / 2 + 2, F - r * 7, x + w * 0.3, F - r * 7, PALE, 0.22, 0.7); } // 上面是荒废的城；底下，戴过冠的、有过金银的，都只剩一圈
      A.below(F, now * 0.4, 1, 14); box(48, 136, 304, 112, '#0e1220', CLAY, 0.8, 1.4); for (let n = 0; n < 17; n++) seg(52 + n * 18, 141, 63 + n * 18, 141, CLAY, 0.3, 1);
      for (const [n, [x, r]] of [[92, 11], [142, 9], [258, 9], [308, 11]].entries()) { ring(x, 200, r, KINGLY, 0.95, 1.6); if (n % 3 === 0) at(x + (n ? -24 : 24), 219, n ? -0.35 : 0.35, () => { poly([[-10, 0], [-11, -11], [-5, -5], [0, -13], [5, -5], [11, -11], [10, 0]], '#7a5a28', GOLD, 1, 1.3); }); } for (const [x, c, q] of [[74, '#c9a04a', GOLD], [326, '#9aa6c2', '236,242,255']]) for (let n = 0; n < 12; n++) { const r = Math.floor(n / 5); box(x - 24 + (n % 5) * 9.4 + r * 4, 236 - r * 6, 9, 5.4, c, q, 1, 0.9); } light(200, lerp(60, 202, k), 9, GOLD, 1 - 0.75 * k); ring(200, lerp(60, 202, k), 10, GOLD, 0.95 * k, 1.6);
    },

    seed({ s, now }) {
      const F = 146, k = ramp(s, 0.6, 5.4); land(F, { scrub: 0, day: 0.6 * k }); g.fillStyle = '#33272c'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, CLAY, 0.95, 1.6); for (let n = 0; n < 190; n++) { const [u, v, w] = RND[n]; ell(lerp(L, R, (u + n * 0.618) % 1), F + 8 + v * 130, 1.4 + w, 1 + w * 0.6); fill(`rgba(${CLAY},0.26)`); } // 别的种子都见了光；当中那一粒一直在土里，没有动过
      for (let n = 0; n < 23; n++) { const x = 200 + (n - 11) * 46, me = n === 11, y = F + 52; if (me) { glow(x, y, 40, 30, '6,8,18', 0.9); ell(x, y, 8.5, 5.4, 0.4); fill('#5a4a3c'); ink(ASH, 1, 1.4); seg(x - 4, y - 2, x + 5, y + 2, ASH, 0.7, 0.9); continue; } ell(x, y, 6.6, 4, 0.4); fill(`rgb(${GOLD})`); path(part(bez(x, y, x + 5, (y + F) / 2, x, F, 12), cl(k * 2.4))); ink('196,224,170', 1, 1.8); for (const d of [-11, 0, 10]) seg(x, y + 3, x + d * k, y + 3 + 26 * k, '236,222,200', 0.85, 1.1); barley(x, F + 1, 62 * cl(k * 1.7 - 0.7), now, GOLD); }
    },

    cease({ s, now }) {
      const F = 78, k = ramp(s, 1.4, 5.6); sky(0.8); hills(F, L, R, 0.7); A.below(F, now * 0.4, 1, 10); // 左：恶人的红光转来转去，慢慢停住；右：累坏的人把背上的重担放下
      for (let n = 0; n < 9; n++) { const t = n / 9 * TAU + 7 * k + now * 1.7 * (1 - k), r = 24 + (n % 3) * 15, x = 108 + Math.cos(t) * r, y = lerp(164 + Math.sin(t) * r * 0.8, 198 + (n % 3) * 15, k), X = lerp(x, 48 + n * 15, k); if (k < 0.9) { g.beginPath(); g.ellipse(108, 164, r, r * 0.8, 0, t - 1.3, t); ink(RED, 0.85 * (1 - k), 1.8); } light(X, y, 6, RED, 1 - k); ring(X, y, 6.4, RED, 0.25 + 0.5 * k, 1.4); }
      for (let n = 0; n < 4; n++) { const x = 232 + n * 36, u = cl(k * 1.6 - n * 0.16), y = 206 + (n % 2) * 16; rock(x + 15 * u, lerp(y - 12, y + 9, u), 13, 18, ASH, '#4a4a5e'); light(x - 7 * u, y, 7, LAMP, 0.9 - 0.65 * u); ring(x - 7 * u, y, 7.4, LAMP, 0.35 + 0.5 * u, 1.4); }
    },

    freed({ s, now }) {
      const F = 126, k = ramp(s, 1.6, 5.4); sky(1); dawn(0.35); hills(F, L, R, 0.7); A.below(F, now * 0.4, 1, 12); // 地上，监工还在吆喝，绑成一串的人背着砖；底下听不见，绳子都松开落在地上
      for (let n = 0; n < 7; n++) { const x = -34 + n * 34 + mod(now * 5, 34); light(x, F - 9, 5.6, LAMP, 0.9); box(x - 8, F - 26, 14, 8, '#6a4a3e', CLAY, 1, 1); if (n < 6) seg(x + 5, F - 9, x + 29, F - 9, WOOD, 0.95, 1.8); } soul(292, F - 16, 9.5, RED, now, { talk: 1 }); g.beginPath(); g.moveTo(286, F - 24); g.bezierCurveTo(262, F - 66, 246, F - 40, 232, F - 36 + Math.sin(now * 3) * 5); ink(RED, 1, 2.2); g.fillStyle = '#04060e'; g.fillRect(L, F + 1, R - L, 34); seg(L, F, R, F, PALE, 0.7, 1.4);
      for (let n = 0; n < 7; n++) { const x = 62 + n * 46, y = 198 + (n % 2) * 9; ring(x, y, 8, LAMP, 0.95, 1.6); glow(x, y, 26, 22, LAMP, 0.3 * k); if (n < 6) { const y2 = 198 + ((n + 1) % 2) * 9, m = lerp(6, 34, k); g.beginPath(); g.moveTo(lerp(x + 9, x + 14, k), lerp(y, 232, k)); g.quadraticCurveTo(x + 23, (y + y2) / 2 + m, lerp(x + 37, x + 31, k), lerp(y2, 233, k)); ink(WOOD, 0.95, 2.2); } }
    },

    level({ s, now }) {
      const F = 96, k = ramp(s, 1, 5.4); sky(1); hills(F, L, R, 0.7); A.below(F, now * 0.4, 1, 8); // 地上有高有低、有大有小，主人手里牵着奴隶；到了底下，一样高，绳子断了
      const H = [[58, 60, 13, KINGLY], [104, 6, 5.4, LAMP], [150, 34, 9.5, ELIPHAZ], [196, 4, 5, LAMP], [252, 48, 12, KINGLY], [304, 4, 5.4, LAMP], [350, 20, 7.6, LAMP]]; for (const [x, h, r] of H) if (h > 10) box(x - 18, F - h, 36, h, '#26304f', PALE, 0.8, 1.1); for (const [x, h, r, c] of H) { const y = lerp(F - h - r - 1, 202, k), q = lerp(r, 8.4, k); light(x, y, q, c, 1 - k); ring(x, y, q + 0.4, c, 0.3 + 0.65 * k, 1.5); } seg(L, 214, R, 214, PALE, 0.45 * k, 1.1);
      const y0 = lerp(F - 61, 214, k), y1 = lerp(F - 10, 214, k), c = cl((k - 0.35) * 3); if (c <= 0) { path(bez(252, y0, 288, y0 + 10, 304, y1, 12)); ink(WOOD, 1, 2.2); } else { path(bez(264, y0, 268, y0 + 7, 272 + 2 * c, 219, 8)); ink(WOOD, 1, 2.2); path(bez(294, y1, 290, y1 + 7, 285 - 2 * c, 219, 8)); ink(WOOD, 1, 2.2); }
    },

    morning({ s, now }) {
      const F = 206, k = cl(s / 6.4), a = ease(k); land(F, { day: a, scrub: 1 }); A.sun(316, lerp(F + 24, 76, a), 19, now, cl(a * 3)); ground(F); A.heap(150, F - 26, 96, 34); if (a > 0.1) { const q = g.createLinearGradient(316, 76, 150, F); q.addColorStop(0, `rgba(255,226,158,${0.5 * a})`); q.addColorStop(1, 'rgba(255,226,158,0)'); path([[310, lerp(F, 82, a)], [324, lerp(F, 94, a)], [212, F + 8], [70, F + 2]]); g.closePath(); g.fillStyle = q; g.fill(); } soul(lerp(150, 58, a), lerp(F - 38, F + 16, a), lerp(10, 7, a), GOLD, now, { a: 1 - 0.35 * a }); g.fillStyle = 'rgba(4,6,14,.55)'; path([[56, F + 8], [150, F + 8], [92, F + 34], [10, F + 34]]); g.closePath(); g.globalAlpha = a; g.fill(); g.globalAlpha = 1; soul(lerp(150, 58, a), lerp(F - 38, F + 16, a), lerp(10, 7, a), GOLD, now, { a: 0.6 }); // 太阳照样升起来照着他；他从灰堆上下来，躲进背光的影子里
    },

    dig({ s, now }) {
      const F = 104, k = cl(s / 5.6), hit = ramp(s, 5.4, 6.4); land(F, { scrub: 0 }); g.fillStyle = '#33272c'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, CLAY, 0.95, 1.6); for (let n = 0; n < 190; n++) { const [u, v, w] = RND[n]; ell(lerp(L, R, (u + n * 0.618) % 1), F + 8 + v * 170, 1.5 + w, 1 + w * 0.6); fill(`rgba(${CLAY},0.26)`); } // 一锹一锹往下挖，埋着的金银在旁边也不看；挖到一间黑的墓室，光就跳起来
      const D = lerp(14, 104, ease(k)); box(140, 208, 120, 52, '#05070e', PALE, 0.9, 1.5); box(140, 208, 120, 7, '#4a5272', PALE, 0.9, 1.1); poly([[172, F - 1], [176, F + D], [224, F + D], [230, F - 1]], '#0b0c16', null); path([[172, F], [176, F + D], [224, F + D], [230, F]]); ink(CLAY, 1, 1.5); if (hit > 0) box(178, 206, 44, 10, '#05070e', null); poly([[238, F], [262, F - 30 * k - 3], [290, F - 38 * k - 3], [326, F]], '#4a3a3c', CLAY, 1, 1.4); jar(118, 176, 28, 1); for (let n = 0; n < 7; n++) { ell(98 + n * 7, 178 + (n % 2) * 4, 4, 2.6); fill('#d9a94a'); ink('255,232,180', 1, 0.8); }
      const y = hit > 0 ? 236 - 15 * Math.abs(Math.sin(now * 3.2)) : F + D - 10; light(200, y, 7.4, LAMP, 1); if (hit > 0) { glow(200, y, 60 * hit, 34 * hit, GOLD, 0.7); cheer(200, 226, 40, 110, now, hit, 12); } else { const t = mod(now * 1.1, 1); at(207, y + 2, -0.5 + Math.sin(now * 7) * 0.4, () => { seg(0, 6, 0, -30, WOOD, 1, 2.6); poly([[-5, 6], [5, 6], [4, 17], [0, 21], [-4, 17]], '#8a7a6a', CLAY, 1, 1); }); for (let n = 0; n < 5; n++) { ell(lerp(210, 270, t) + n * 3, lerp(y, F - 24, t) - Math.sin(Math.PI * t) * 34 + n * 2, 2.6, 2); fill(`rgba(${CLAY},0.95)`); } }
    },

    hedge({ s, now }) {
      const F = 104, k = ramp(s, 0.6, 5.6); land(F, { scrub: 0, hill: 0.7 }); path([[150, 320], [186, 190], [196, F], [204, F], [216, 190], [250, 320]]); g.closePath(); fill('#3a3448'); ink(PALE, 0.6, 1.1); // 他走的路上长出一圈高篱，前后左右都围死了；前头的路盖进雾里
      const X = 200, Y = 196, N = 46, one = (back) => { for (let n = 0; n < N; n++) { const t = n / N * TAU, sn = Math.sin(t); if ((sn < 0) !== back) continue; const u = cl(k * 1.7 - Math.abs(((n + N / 4) % N) / N - 0.5) * 1.3), x = X + Math.cos(t) * 104, y = Y + sn * 42; if (u > 0.02) for (let m = 0; m < 3; m++) thorn(x + (m - 1) * 6, y + (m % 2) * 3, ((sn > 0 ? 20 : 44) + RND[n + m * 50][0] * 10) * u, now, m === 1 ? CLAY : '168,150,130', 1, (m - 1) * 0.25, n + m); } }; for (let n = 0; n < 14; n++) glow(130 + n * 12 + Math.sin(now * 0.4 + n) * 8, F + 8 + (n % 3) * 8, 60, 20, PALE, 0.3 * k); one(true); soul(X, Y + 2, 9.5, GOLD, now); one(false);
    },

    pour({ s, now }) {
      const F = 172, k = ramp(s, 1.4, 6); land(F, { scrub: 0 }); // 饼和碗还没动，他的吼声已经像水一样从高处冲下来，漫了一地
      poly([[L, F + 2], [L, 92], [60, 88], [112, 82], [136, 96], [150, F + 40], [L, F + 40]], '#2a3352', PALE, 0.9, 1.5); for (let n = 0; n < 8; n++) seg(20 + n * 14, 112 + (n % 3) * 18, 34 + n * 13, 108 + (n % 3) * 18, PALE, 0.28, 0.9); soul(108, 70, 11, GOLD, now, { talk: 1 });
      for (let n = 0; n < 22; n++) { const u = n / 21, P = Array.from({ length: 26 }, (_, i) => { const v = i / 25 * cl(k * 2.4); return [lerp(118, 142, Math.min(1, v * 5)) + u * 8 + v * (18 + u * 62) + Math.sin(i * 0.7 - now * 6 + n) * 1.6, lerp(78, 96, Math.min(1, v * 5)) + u * 3 + v * v * (F + 34 - 90)]; }); path(P); ink(n % 4 ? LAMP : HOLY, 0.75, 1.6); } if (k > 0.2) { g.fillStyle = `rgba(44,84,140,${0.85 * k})`; g.fillRect(L, F + 26, R - L, 400); for (let r = 0; r < 7; r++) { path(Array.from({ length: 80 }, (_, i) => [L + i * 16, F + 26 + r * 11 + Math.sin(i * 0.8 + now * 2.4 + r) * 2.6])); ink(LAMP, 0.65 - r * 0.06, 1.2); } for (let n = 0; n < 12; n++) { const t = mod(now * 0.8 + n / 12, 1); ring(196 + (RND[n][0] - 0.5) * 60, F + 28 - Math.sin(Math.PI * t) * 20, 2, LAMP, 1 - t, 1.2); } }
      box(286, F - 8, 88, 7, '#4a3a34', WOOD, 1, 1.3); for (const x of [294, 366]) seg(x, F - 1, x, F + 32, WOOD, 1, 3); ell(312, F - 13, 19, 5.4); fill('#c99a5a'); ink('255,226,170', 1, 1.2); ell(312, F - 18, 17, 5); fill('#d9ae6c'); ink('255,226,170', 1, 1.2); for (const d of [-7, 1, 8]) { ell(312 + d, F - 19, 1.6, 0.9); fill('#8a5a34'); } shape([[338, F - 22], [341, F - 8, 350, F - 8], [359, F - 8, 362, F - 22]]); g.closePath(); fill('#6a4c38'); ink(CLAY, 1, 1.3);
    },

    found({ s, now }) {
      const F = 204, k = cl(s / 5.2), X = lerp(-150, 268, ease(k)), d = ramp(s, 5, 6.8); land(F); for (const [x, w] of [[24, 50], [92, 46], [158, 52], [352, 50], [-70, 56], [-200, 60], [-330, 54], [470, 56], [600, 60], [740, 54]]) house(x, F + 2, w, w * 0.66, 0.9); // 一团黑红的灾祸从别家屋顶上过去，一家也没停，偏偏停在他头上，落下来
      const y = lerp(92, 134, d); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 70], t = now * (0.5 + w * 0.5) + n, px = X + (u - 0.5) * 120 + Math.cos(t) * 8, py = y + (v - 0.5) * 48 + Math.sin(t) * 5; ell(px, py, 22 + w * 16, 13 + w * 9); fill(n % 3 ? 'rgba(20,12,22,0.8)' : 'rgba(92,34,38,0.75)'); if (n % 2) { g.beginPath(); g.ellipse(px, py, 22 + w * 16, 13 + w * 9, 0, t, t + 2); ink(RED, 0.7, 1.2); } } for (let n = 0; n < 11; n++) { const t = mod(now * 1.2 + RND[n][0], 1); if (d > 0.05) { const x = 268 + (n - 5) * 10; seg(x, lerp(y + 20, F + 8, t), x - 2, lerp(y + 20, F + 8, t) + 12, RED, d * (1 - t * 0.5), 2); } } soul(268, F + 14 + Math.sin(now * 15) * d, 9.5, GOLD, now, { a: 1 - 0.3 * d });
    },

    unrest({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 3); land(F, { clear: 1 - 0.5 * k }); A.heap(200, F - 28, 96, 36); // 风绕着灰堆转，灰全飞起来，他一刻也停不住
      for (let n = 0; n < 24; n++) { const [u, v, w] = RND[n + 140], r = 40 + u * 130, y = F - 6 - v * 150, t = now * (1.4 + w) + n * 1.9; g.beginPath(); g.ellipse(200, y, r, r * 0.17, 0, t, t + 1.5 + w); ink(n % 3 ? ASH : RED, 0.85 * k, 1.3 + w); } for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 200], t = now * (1.2 + w) + n, r = 30 + u * 150; ell(200 + Math.cos(t) * r, F - 4 - v * 160 + Math.sin(t) * r * 0.17, 1.6, 1.3); fill(`rgba(${ASH},${0.85 * k})`); } soul(200 + Math.sin(now * 5.3) * 9 * k + Math.sin(now * 13) * 2 * k, F - 42 + Math.cos(now * 6.7) * 6 * k, 10, GOLD, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
