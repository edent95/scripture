// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《路加福音》第 3 章故事版的画面：约翰在约旦河施洗、该做什么、扬谷的木锨、天开了、一代一代往上数。
// 光的说法（全书一致）：耶稣 金，施洗约翰 橙，来受洗的众人和税吏 蓝白，兵丁 红，希律等掌权的 紫加冠，约瑟 天蓝。
// 上帝只是从高处来的光；圣灵照经文画成鸽子的样子。
// 第 4、5 章共用的布景也在这里：lukeProps(K)。房子、圣殿、书卷、屋里和第 1 章画成同一个样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

export const MARY = '244,172,196', JOSEPH = '112,176,240', JOHN = '244,156,88', KING = '184,140,236', FOE = '226,110,88', PHAR = '192,166,232', HOLY = '255,242,212', STONE = '222,204,170', WOOD = '196,150,100', PRIEST = '236,226,190';
export const RND = (() => { const r = seeded(4117); return Array.from({ length: 320 }, () => [r(), r(), r(), r()]); })();

export function lukeProps(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K;
  const { ground, haze, shape } = props(K);
  const box = (x, y, w, h, c, line, a = 1, lw = 1.2) => { g.beginPath(); g.rect(x, y, w, h); if (c) fill(c); if (line) ink(line, a, lw); };
  const quad = (pts, c, line, a = 1, lw = 1.2) => { path(pts); g.closePath(); if (c) fill(c); if (line) ink(line, a, lw); };
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 80); };
  const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  /** 脚印：沿着 P 从 t0 走到 t */
  const prints = (P, t, c, k = 1, gap = 0.045, t0 = 0) => { for (let q = t0, n = 0; q < t - 0.02; q += gap, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.4 * k, 1.4 * k); fill(`rgba(${c},${lerp(0.35, 0.85, (q - t0) / Math.max(0.05, t - t0))})`); } };
  const road = (P, w0, w1, a = 1) => { const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = P(t), w = lerp(w0, w1, t); A.push([x, y - w * 0.4]); B.push([x, y + w * 0.4]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(78,72,88,${0.8 * a})`); path(A); ink(GOLD, 0.45 * a, 0.9); path(B); ink(GOLD, 0.6 * a, 1); };
  const tufts = (y0, deep, now, n = 70, c = '150,206,186') => { for (const [p, q, r] of RND.slice(0, n)) { const x = L + p * (R - L), y = y0 + q * deep, h = 4 + r * 5; for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.45 + Math.sin(now + x) * 0.8, y - h, c, 0.55, 0.8); } };
  /** 一个人 */
  const one = (x, y, c, r = 5, a = 1, now = 0) => light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), c, a);
  const rings = (x, y, a, c, n = 3, r0 = 11, now = 0) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  /** 说话：朝 dir 传出去的弧线 */
  const say = (x, y, dir, now, c, a = 1, reach = 34, r0 = 9, wide = 0.5) => { for (let n = 0; n < 4; n++) { const q = (now * 0.34 + n / 4) % 1; g.beginPath(); g.arc(x, y, r0 + q * reach, dir - wide, dir + wide); ink(c, 0.95 * Math.sin(Math.PI * q) * a, 1.4); } };
  /** 天使：没有样子，一团暖白的光，四面有长短不一的细光 */
  const angel = (x, y, now, a = 1, k = 1) => { if (a <= 0.01) return; haze(x, y, 150 * k, 130 * k, 0.85 * a); haze(x, y, 60 * k, 60 * k, 0.9 * a, HOLY); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU + 0.06, q = (n % 2 ? 26 : 38) + 5 * Math.sin(now * 1.3 + n * 2.1) + (n % 5) * 2; seg(x + Math.cos(t) * 17 * k, y + Math.sin(t) * 17 * k, x + Math.cos(t) * q * k, y + Math.sin(t) * q * k, HOLY, 0.75 * a, 1.1); } light(x, y, 10.5 * k, HOLY, a); };
  /** 油灯，焰在 (x, y) 上面 */
  const lamp = (x, y, now, a = 1, k = 1) => at(x, y, 0, () => { g.scale(k, k); haze(5, -6, 70, 58, 0.75 * a); shape([[-9, -2], [-7, 5, 0, 5], [9, 4, 11, -2], [5, -4, -9, -2]]); g.closePath(); fill('#7a5634'); ink(GOLD, 1, 1.1); if (a > 0.02) { const h = 11 + Math.sin(now * 8) * 1; shape([[9, -3], [14, -8, 9.5, -3 - h], [5, -8, 9, -3]]); fill(`rgba(255,226,158,${a})`); } });
  /** 平顶的小石头房子，底边中间在 (x, y)：方门、小窗、屋外石阶 */
  const house = (x, y, k, now, { lit = 1, stair = -1, c = '#22304f', up = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const glow = (a) => `rgba(246,206,128,${a * lit})`;
    if (up) { box(-8, -78, 46, 28, '#1d2947', PALE, 0.9, 1.1); box(8, -70, 9, 11, glow(0.85), GOLD, 0.8, 0.9); seg(-11, -78, 41, -78, STONE, 1, 2); }
    box(-54, -50, 108, 50, c, PALE, 0.95, 1.3); for (let y = -42, m = 0; y < 0; y += 8, m++) { seg(-54, y, 54, y, PALE, 0.16, 0.5); for (let e = -54 + (m % 2) * 9; e < 54; e += 18) seg(e, y, e, Math.min(0, y + 8), PALE, 0.13, 0.5); }
    for (let e = -48; e < 52; e += 12) { ell(e, -44, 2.2, 2.2); fill('#7a5a3a'); ink(WOOD, 0.9, 0.7); } seg(-57, -50, 57, -50, STONE, 1, 2.4);
    if (stair) for (let n = 0; n < 6; n++) { const w = 5 * (6 - n) + 3; box(stair < 0 ? -54 - w : 54, -8.3 * (n + 1), w, 8.3, '#2a3856', PALE, 0.7, 0.8); }
    box(-10, -32, 20, 32, '#070b17'); { const q = g.createLinearGradient(0, -32, 0, 0); q.addColorStop(0, glow(0.55)); q.addColorStop(1, glow(1)); box(-10, -32, 20, 32, q, GOLD, 1, 1.3); } box(-14, -37, 28, 5, '#6a4e34', WOOD, 1, 1);
    for (const e of [-36, 28]) box(e, -34, 8, 8, lit > 0.02 ? glow(0.85) : '#0a1022', GOLD, 0.7, 0.9);
  });
  /** 山坡上的小村子：平顶房子一层一层。w 半宽 */
  const VIL = Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 - r }, (_, n) => [n, r, ...RND[r * 9 + n + 40]]));
  const village = (x, y, k, lit, now, seed = 0) => at(x, y, 0, () => {
    g.scale(k, k); shape([[-170, 4], [-110, -10, -80, -44], [-40, -88, 6, -88], [54, -86, 84, -44], [112, -8, 176, 4]]); g.closePath(); fill('#17223f'); ink(PALE, 0.6, 1.1); for (let n = 1; n < 6; n++) { shape([[-150 + n * 12, 3 - n * 3], [-60, -20 - n * 13, 0, -22 - n * 13], [60, -20 - n * 13, 150 - n * 12, 3 - n * 3]]); ink(PALE, 0.13, 0.7); }
    for (let r = 4; r >= 0; r--) for (const [n, , a, b, c, d] of VIL[r]) { const w = 20 + a * 9, h = 15 + b * 9, q = (n - (6 - r) / 2) * (27 - r) - w / 2 + (c - 0.5) * 6, yy = -r * 17 + Math.abs(q) * 0.05; box(q, yy - h, w, h, (n + r) % 2 ? '#22304f' : '#1c2845', PALE, 0.85, 0.9); seg(q - 1.5, yy - h, q + w + 1.5, yy - h, STONE, 0.95, 1.6); const on = (d * 9 + seed) % 1 < lit; box(q + w * 0.55, yy - 9, 5, 9, on ? `rgba(${GOLD},${0.75 + 0.15 * Math.sin(now * 1.4 + d * 20)})` : '#0a1022', STONE, 0.4, 0.6); if (w > 23) box(q + 4, yy - h + 4, 3.4, 4, on ? `rgba(${GOLD},0.8)` : '#0a1022'); }
  });
  /** 橄榄树 */
  const olive = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-5, 0], [-2, -12, -6, -22], [0, -18], [7, -26], [3, -12, 6, 0]]); g.closePath(); fill('#4a4038'); ink(STONE, 0.8, 1); for (const [a, b, r] of [[-12, -30, 11], [10, -33, 12], [-2, -42, 13]]) { ell(a + Math.sin(now * 0.8 + a) * 0.8, b, r, r * 0.78); fill('#2c4a4a'); ink('168,206,178', 0.85, 1); for (let n = 0; n < 5; n++) seg(a - 6 + n * 3, b - 3 + (n % 2) * 5, a - 3 + n * 3, b - 5 + (n % 2) * 5, '190,222,196', 0.5, 0.8); } });
  /** 一排柱子的长廊：柱脚在 y，高 h；x0..x1 */
  const colonnade = (x0, x1, y, h, gap = 34, a = 1) => { const w = gap * 0.24; box(x0, y - h, x1 - x0, h, `rgba(12,19,38,${0.9 * a})`); for (let x = x0 + gap / 2; x < x1; x += gap) { box(x - w / 2, y - h * 0.86, w, h * 0.8, '#39425f', STONE, 0.75 * a, 0.9); seg(x - w * 0.1, y - h * 0.82, x - w * 0.1, y - h * 0.1, STONE, 0.3 * a, 0.7); box(x - w * 0.85, y - h * 0.92, w * 1.7, h * 0.07, '#4a5170', STONE, 0.85 * a, 0.8); box(x - w * 0.75, y - h * 0.06, w * 1.5, h * 0.06, '#4a5170', STONE, 0.85 * a, 0.8); } box(x0, y - h * 1.06, x1 - x0, h * 0.14, '#333c5a', STONE, 0.95 * a, 1.2); };
  const crown = (x, y, k = 1, a = 1) => { if (a <= 0.01) return; at(x, y, 0, () => { const was = g.globalAlpha; g.globalAlpha = was * a; g.scale(k, k); ell(0, -7, 10, 3.6); fill('#4a3a1e'); ink('176,136,66', 1, 1); g.beginPath(); g.ellipse(0, -7, 10, 3.6, 0, Math.PI, 0, true); g.lineTo(10, -3.4); g.ellipse(0, -3.4, 10, 3.6, 0, 0, Math.PI); g.closePath(); fill('#d9ae5c'); ink('255,240,204', 1, 0.9); ell(0, -1.5, 1.6, 1.5); fill('rgb(255,248,226)'); g.globalAlpha = was; }); };
  /** 圣殿的正面，台阶脚下的中间在 (x, y)，k=1 时高约 168。door 门开多少（0 垂着幔子），smoke 殿里的香烟 */
  const temple = (x, y, k, now, { door = 0, smoke = 0, glow = 0.6 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -86, 170, 130, 0.5 * glow);
    if (smoke) for (let n = 0; n < 5; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push([-10 + n * 5 + Math.sin(q * 6 + now * 0.9 + n) * (3 + q * 16), -160 - q * 88]); for (let m = 0; m < pts.length - 1; m++) seg(...pts[m], ...pts[m + 1], '214,222,244', 0.5 * smoke * (1 - m / pts.length), 1.6); }
    box(-46, -150, 92, 60, '#1c2744', PALE, 0.5, 0.9); // 后面高起来的殿身
    box(-74, -144, 148, 124, '#2b3554', STONE, 1, 1.5); for (let q = -136, m = 0; q < -22; q += 9, m++) { seg(-74, q, 74, q, STONE, 0.14, 0.5); for (let e = -74 + (m % 2) * 9; e < 74; e += 18) seg(e, q, e, q + 9, STONE, 0.1, 0.5); }
    for (let e = -74; e < 72; e += 12.33) { path([[e, -148], [e, -155], [e + 3, -155], [e + 3, -160], [e + 8, -160], [e + 8, -155], [e + 11, -155], [e + 11, -148]]); fill('#3a4462'); ink(GOLD, 0.8, 0.8); } box(-78, -149, 156, 7, '#4a4a56', GOLD, 1, 1.3); box(-74, -126, 148, 5, '#8a6c38', GOLD, 0.9, 0.9);
    for (const e of [-62, -36, 36, 62]) { box(e - 6, -118, 12, 94, '#46506e', STONE, 0.95, 1.1); for (const d of [-2.4, 1.4]) seg(e + d, -112, e + d, -28, STONE, 0.35, 0.7); box(e - 9, -122, 18, 6, '#8a6c38', GOLD, 1, 1); box(e - 8, -26, 16, 6, '#59607c', STONE, 0.9, 0.9); }
    box(-20, -98, 40, 78, '#0a0f1f', GOLD, 1, 2.2); box(-25, -105, 50, 7, '#8a6c38', GOLD, 1, 1.2);
    // 门里：幔子（蓝、紫、朱红），开了就透出光
    { const q = g.createLinearGradient(0, -98, 0, -20); q.addColorStop(0, `rgba(196,140,76,${door})`); q.addColorStop(1, `rgba(255,226,158,${door})`); g.beginPath(); g.rect(-18, -96, 36, 76); fill(q); const w = lerp(18, 6, door); for (const e of [-1, 1]) { const x0 = e < 0 ? -18 : 18 - w; g.beginPath(); g.rect(x0, -96, w, 76); fill('#34406e'); for (let m = 0; m < 6; m++) { g.beginPath(); g.rect(x0, -92 + m * 12, w, 4); fill(['#6a4a8e', '#8e3a48', '#3a5a9a'][m % 3]); } for (let m = 1; m < 4; m++) seg(x0 + (w * m) / 4, -96, x0 + (w * m) / 4, -20, PALE, 0.25, 0.6); } }
    for (let n = 0; n < 9; n++) { const e = -24 + n * 6, q = -110 + Math.sin(n * 1.3) * 2.4; if (n) seg(e - 6, -110 + Math.sin((n - 1) * 1.3) * 2.4, e, q, GOLD, 0.9, 1); for (const [a, b] of [[-1.4, 3], [1.4, 3], [0, 5.4]]) if (n % 2) { ell(e + a, q + b - 1, 1.3, 1.3); fill(`rgb(${GOLD})`); } } // 门楣上的金葡萄
    for (let n = 0; n < 5; n++) box(-46 - n * 9, -20 + n * 4, 92 + n * 18, 4.2, '#39425f', STONE, 0.8, 0.8);
  });
  /** 殿外献祭的大坛：石头砌的方坛，四角有角，上面有火 */
  const altar = (x, y, k, now, fire = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -44, 60, 50, 0.7 * fire); quad([[-34, 0], [-30, -30], [30, -30], [34, 0]], '#39425f', STONE, 1, 1.3); for (const q of [-10, -20]) seg(-33 - q * 0.1, q, 33 + q * 0.1, q, STONE, 0.4, 0.7); for (const e of [-1, 1]) { path([[e * 30, -30], [e * 33, -40], [e * 23, -30]]); g.closePath(); fill('#4a5170'); ink(STONE, 1, 1); } if (fire) for (let n = 0; n < 7; n++) { const e = -18 + n * 6, h = (14 + (n % 3) * 5) * fire * (1 + 0.15 * Math.sin(now * 7 + n * 2)); shape([[e - 4, -30], [e - 5, -30 - h * 0.5, e, -30 - h], [e + 5, -30 - h * 0.5, e + 4, -30]]); fill(n % 2 ? 'rgba(255,214,130,0.95)' : 'rgba(236,140,72,0.95)'); } });
  /** 一只展开的书卷，中间在 (x, y)。done 写到几成；字只是一道道短线 */
  const scroll = (x, y, w, h, done = 1, k = 1, cols = 4) => at(x, y, 0, () => { g.scale(k, k); box(-w / 2, -h / 2, w, h, '#cbb98f', '255,240,204', 1, 1.2); const rows = Math.max(3, Math.floor((h - 10) / 6)), cw = (w - 16) / cols, N = rows * cols; for (let n = 0; n < N; n++) { const c = Math.floor(n / rows), r = n % rows, q = cl(done * N - n); if (q <= 0) break; const x0 = w / 2 - 8 - c * cw, yy = -h / 2 + 8 + r * 6; for (let m = 0; m < 5; m++) { const a = m / 5, b = a + 0.12 + RND[(n * 5 + m) % 300][0] * 0.05; if (b < q) seg(x0 - cw * (1 - 0.12) + cw * 0.88 * a, yy, x0 - cw * 0.88 + cw * 0.88 * b, yy, '82,58,36', 0.95, 1.5); } } for (const e of [-1, 1]) { g.beginPath(); g.roundRect(e * (w / 2) - 4.5, -h / 2 - 1.5, 9, h + 3, 4); fill('#a8946a'); ink('255,240,204', 1, 1.1); seg(e * (w / 2) - 1, -h / 2 + 2, e * (w / 2) - 1, h / 2 - 2, '90,66,40', 0.6, 0.8); } });
  /** 卷起来的书卷 */
  const rolled = (x, y, k = 1, a = 0) => at(x, y, a, () => { g.scale(k, k); g.beginPath(); g.roundRect(-20, -5, 40, 10, 5); fill('#c0ab7c'); ink('255,240,204', 1, 1.1); ell(20, 0, 2.6, 5); fill('#e4d3a4'); ink('120,90,56', 1, 0.9); seg(-3, -5, -3, 5, FOE, 1, 1.8); });
  const loaf = (x, y, w = 8) => { ell(x, y + w * 0.12, w, w * 0.48); fill('#7a5430'); ell(x, y, w, w * 0.46); fill('#bf9050'); ink('250,222,168', 1, 1); for (const [u, v, r] of [[-0.45, -0.04, 0.14], [0.08, -0.2, 0.11], [0.42, 0.07, 0.15], [-0.06, 0.17, 0.12]]) { ell(x + u * w, y + v * w, w * r, w * r * 0.55); fill('rgba(112,68,34,0.8)'); } };
  /** 屋里：石墙、梁、地。FY 地面高；door 门在哪（null 没有门）、open 门外的光；win 窗在哪 */
  const room = (now, { FY = 206, door = null, open = 0, win = null, view = null } = {}) => {
    g.fillStyle = '#1a2342'; g.fillRect(L, -400, R - L, 1100); for (let y = -89, m = 0; y < FY; y += 15, m++) { seg(L, y, R, y, STONE, 0.13, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, Math.min(FY, y + 15), STONE, 0.1, 0.6); }
    seg(L, 32, R, 32, WOOD, 0.9, 5); for (let n = -8; n < 16; n++) { ell(n * 52 + 10, 38, 6, 6); fill('#4a3826'); ink(WOOD, 0.9, 1); }
    g.fillStyle = '#2a2a40'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, FY + n * (5 + n), R, FY + n * (5 + n), STONE, 0.16, 0.7);
    if (win !== null) { g.save(); g.beginPath(); g.rect(win - 24, 76, 48, 46); fill('#0a1022'); g.clip(); view?.(); g.restore(); box(win - 24, 76, 48, 46, null, STONE, 1, 2.4); seg(win - 29, 123, win + 29, 123, STONE, 1, 3); }
    if (door !== null) { const q = g.createLinearGradient(0, FY - 92, 0, FY); q.addColorStop(0, `rgba(150,120,96,${open})`); q.addColorStop(1, `rgba(255,226,158,${open})`); box(door - 25, FY - 92, 50, 92, '#0a1022'); box(door - 25, FY - 92, 50, 92, q, STONE, 1, 2); box(door - 33, FY - 101, 66, 9, '#5a4430', WOOD, 1, 1.4); }
  };
  /** 地上铺的草席 */
  const mat = (x, y, w, a = 1) => fade(a, () => { quad([[x - w, y], [x - w * 0.84, y - w * 0.24], [x + w, y - w * 0.24], [x + w * 0.86, y]], '#5a4a34', '226,190,132', 1, 1.1); for (let n = 1; n < 12; n++) seg(x - w + (n * w * 1.86) / 12, y, x - w * 0.84 + (n * w * 1.84) / 12, y - w * 0.24, '226,190,132', 0.4, 0.7); });
  const folk = (x, y, a = 1, r = 2.9) => light(x, y, r, LAMP, a);
  /** 一堆火，火底中间在 (x, y)，w 半宽，h 高 */
  const fire = (x, y, w, h, now, a = 1) => { if (a <= 0.02) return; haze(x, y - h * 0.4, w * 2.6, h * 1.7, 0.8 * a, '240,150,72'); for (const [c, q, m] of [['214,92,52', 1, 0], ['240,150,72', 0.74, 2], ['255,222,146', 0.42, 4]]) { const N = Math.max(3, Math.round(w / 6)); for (let n = 0; n <= N; n++) { const e = (n / N) * 2 - 1, b = w * 0.34, hh = h * q * (1 - e * e * 0.55) * (0.78 + 0.22 * Math.sin(now * 6 + n * 2.3 + m)), sw = Math.sin(now * 3 + n * 1.7) * h * 0.06, cx = x + e * w * 0.84; shape([[cx - b * q, y], [cx - b * q * 1.1, y - hh * 0.5, cx + sw, y - hh], [cx + b * q * 1.1, y - hh * 0.5, cx + b * q, y]]); fill(`rgba(${c},${0.9 * a})`); } } };
  /** 横过画面的一段水，y0 到 y1 */
  const stream = (y0, y1, now, c = '#1d3a66') => { g.fillStyle = c; g.fillRect(L - 300, y0, R - L + 600, y1 - y0); const N = Math.floor((y1 - y0) / 8); for (let n = 0; n <= N; n++) { const pts = [], yy = y0 + (n / N) * (y1 - y0); for (let x = L; x <= R; x += 9) pts.push([x, yy + Math.sin(x * 0.05 + now * 0.9 + n * 1.7) * (n && n < N ? 1.5 : 0.5)]); path(pts); ink(LAMP, n && n < N ? 0.3 : 0.85, n && n < N ? 0.7 : 1.2); } };
  /** 水里的人：光下面一圈圈水纹 */
  const wet = (x, y, now, k = 1, c = LAMP, a = 1) => { for (let n = 0; n < 3; n++) { const q = (now * 0.24 + n / 3 + Math.abs(x) * 0.013) % 1; ell(x, y + 3 * k, (5 + q * 17) * k, (1.6 + q * 5) * k); ink(c, 0.8 * (1 - q) * a, 1); } };
  /** 芦苇 */
  const reeds = (x, y, k, now) => { for (let n = -3; n <= 3; n++) { const h = (20 + ((n * n * 5) % 11)) * k, w = Math.sin(now * 0.9 + n + x) * 1.6 + n * 2.2 * k; g.beginPath(); g.moveTo(x + n * 2.6 * k, y); g.quadraticCurveTo(x + n * 2.8 * k, y - h * 0.6, x + n * 2.6 * k + w, y - h); ink('150,206,186', 0.9, 1.1); if (n % 2) { ell(x + n * 2.6 * k + w, y - h, 1.4 * k, 4.4 * k, w * 0.03); fill('#8a6a44'); ink(WOOD, 0.9, 0.7); } } };
  /** 荒野：一道道嶙峋的山，底下是石头地 */
  const wild = (gy = 176, c = '#1a2344') => { for (let k = 0; k < 3; k++) { const pts = []; for (let x = L, n = 0; x <= R + 24; x += 24, n++) { const [a, b] = RND[(n * 3 + k * 61) % 300]; pts.push([x + a * 12, gy - (2 - k) * 27 - b * (30 - k * 7) - 4]); } path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(['#141d3a', '#182243', '#1d284c'][k]); path(pts); ink(STONE, 0.4 + k * 0.16, 1); pts.forEach(([x, y], n) => { if (n % 2) return; path([[x, y + 3], [x + 6, y + 13], [x + 2, y + 25]]); ink(PALE, 0.2, 0.7); }); } g.fillStyle = c; g.fillRect(L, gy, R - L, 500); seg(L, gy, R, gy, STONE, 0.45, 0.9); };
  /** 石头：n 决定样子，lit 亮起来多少 */
  const stone = (x, y, k, n = 0, lit = 0) => { const [a, b, c] = RND[(n * 7 + 11) % 300], w = (9 + a * 5) * k, h = (8 + b * 5) * k; quad([[x - w, y], [x - w * 0.8, y - h * 0.7], [x - w * 0.2, y - h], [x + w * (0.4 + c * 0.2), y - h * 0.86], [x + w, y - h * 0.3], [x + w * 0.9, y]], lit > 0.02 ? `rgb(${Math.round(lerp(52, 150, lit))},${Math.round(lerp(60, 128, lit))},${Math.round(lerp(88, 92, lit))})` : '#343c58', STONE, 0.85, 1); path([[x - w * 0.2, y - h], [x + w * 0.05, y - h * 0.5], [x - w * 0.1, y]]); ink(STONE, 0.35, 0.7); };
  const stones = (y0, deep, n0, m, k = 1) => { for (let n = 0; n < m; n++) { const [a, b, c] = RND[(n0 + n * 2) % 300]; stone(L + a * (R - L), y0 + b * deep, k * (0.35 + b * 0.6 + c * 0.3), n); } };
  /** 从高处来的光：一束弯着落下来的细线，和线上的光粒 */
  const descend = (x, y, k, now, c = HOLY, top = -140, wide = 118) => { if (k <= 0.01) return; haze(x, top, 260, 190, 0.8 * k); for (let n = 0; n < 19; n++) { const e = (n / 18) * 2 - 1, P = (t) => [x + e * lerp(wide, 7, Math.pow(t, 0.55)), lerp(top, y - 12, t)], pts = []; for (let t = 0; t <= k + 0.001; t += 0.05) pts.push(P(t)); if (pts.length > 1) { path(pts); ink(n % 3 ? GOLD : c, 0.42 * k, 1); } for (let m = 0; m < 2; m++) { const t = (now * 0.16 + m / 2 + n * 0.377) % 1; if (t < k) { const [a, b] = P(t); ell(a, b, 1.4, 1.8); fill(`rgba(${c},${0.95 * Math.sin(Math.PI * t)})`); } } } };
  /** 铜钱 */
  const coin = (x, y, r = 5, sq = 0.42, a = 1) => fade(a, () => { ell(x, y + r * 0.22, r, r * sq); fill('#7a5a2c'); ell(x, y, r, r * sq); fill('#c79a4e'); ink('255,230,170', 1, 0.9); ell(x, y, r * 0.6, r * 0.6 * sq); ink('122,88,42', 0.8, 0.8); });
  /** 一件内袍：整块长方的布对折缝成，没有袖子，两道竖纹 */
  const robe = (x, y, k, c = '#7d5a45', line = '236,206,160', a = 1, rot = 0) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); shape([[-31, -40], [0, -37, 31, -40], [33, 4, 30, 47], [0, 51, -30, 47], [-33, 4, -31, -40]]); g.closePath(); fill(c); ink(line, 1, 1.5); for (const e of [-13, 13]) seg(e, -38, e * 1.04, 48, line, 0.95, 3); shape([[-9, -38.6], [0, -33, 9, -38.6]]); ink('30,20,26', 1, 2.4); for (const e of [-24, -5, 4, 22]) { g.beginPath(); g.moveTo(e, -30); g.quadraticCurveTo(e + 3, 6, e, 45); ink(line, 0.28, 0.8); } for (const e of [-1, 1]) seg(e * 32, -14, e * 27, -13, '30,20,26', 0.9, 1.4); for (let n = -7; n <= 7; n++) seg(n * 4, 49 - Math.abs(n) * 0.2, n * 4, 55 - Math.abs(n) * 0.2, line, 0.9, 1); }));
  const purse = (x, y, k, full = 1) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(8, 22, full), w = lerp(15, 13, full); shape([[-w, 0], [-w * 1.1, -h * 0.7, -4, -h], [-7, -h - 6], [7, -h - 6], [4, -h], [w * 1.1, -h * 0.7, w, 0], [0, 3, -w, 0]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 1, 1.4); seg(-5, -h, 5, -h, GOLD, 1, 1.6); });
  /** 污鬼、魔鬼：没有样子，一团暗红黑的软烟，没有边 */
  const shade = (x, y, k, now, a = 1) => { if (a <= 0.02 || k <= 0.02) return; const w = 30 * k, h = 25 * k, v = y - 4 * k; haze(x, v, w * 2.1, h * 2.1, 1.5 * a, '150,34,40'); for (let n = 0; n < 5; n++) { const q = n * 1.26 + now * 0.25; haze(x + Math.cos(q) * w * 0.55, v + Math.sin(q) * h * 0.45, w, h * 0.85, 1.5 * a, '10,4,10'); } for (let n = 0; n < 3; n++) { const q = (now * 0.13 + n / 3) % 1; haze(x + Math.sin(q * 5 + n * 2.3) * w * 0.5, v - h * (0.3 + q * 1.3), w * (0.6 - q * 0.2), h * 0.42, 1.5 * a * Math.sin(Math.PI * q), '22,7,13'); } haze(x, v, w * 0.85, h * 0.75, 1.8 * a, '8,3,8'); };
  /** 鸽子：张着翅膀往下来 */
  const dove = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 70, 58, 0.9, HOLY); const f = Math.sin(now * 3.4) * 4, W = '255,250,236', C = '#d9dcea', D = '120,132,168';
    for (const e of [-1, 1]) { shape([[e * 4, -4], [e * 14, -22 - f, e * 34, -27 - f], [e * 48, -30 - f * 1.2, e * 55, -22 - f], [e * 50, -18 - f], [e * 51, -11 - f], [e * 44, -10 - f * 0.8], [e * 43, -3 - f * 0.6], [e * 35, -3 - f * 0.5], [e * 33, 3 - f * 0.3], [e * 25, 2], [e * 14, 9, e * 4, 9]]); g.closePath(); fill(C); ink(W, 1, 1.4); for (let n = 0; n < 5; n++) seg(e * (10 + n * 6), -2 - f * n * 0.1, e * (18 + n * 7.4), -17 - f * 0.8 + n * 0.8, D, 0.6, 0.8); }
    path([[-4, -10], [-10, -31], [-4, -33], [0, -29], [4, -33], [10, -31], [4, -10]]); g.closePath(); fill(C); ink(W, 1, 1.2); for (const e of [-4, 0, 4]) seg(e * 0.6, -14, e * 1.4, -29, D, 0.6, 0.8);
    shape([[0, -14], [9, -6, 6, 8], [3, 16, 0, 17], [-3, 16, -6, 8], [-9, -6, 0, -14]]); g.closePath(); fill('#eceef6'); ink(W, 1, 1.4); ell(-1, 19, 5, 6, 0.3); fill('#eceef6'); ink(W, 1, 1.2); path([[-4, 23], [-5, 30], [0.5, 24.5]]); g.closePath(); fill('#c98a5a'); ell(-3, 19, 0.9, 0.9); fill('#1a2442'); ell(3, 20, 0.9, 0.9); fill('#1a2442'); }));
  return { coin, descend, dove, fire, folk, purse, reeds, robe, shade, stone, stones, stream, wet, wild, altar, angel, box, colonnade, crown, curve, day, fade, far, ground, haze, house, lamp, loaf, mat, olive, one, prints, quad, ring, rings, road, rolled, room, say, scroll, shape, temple, tufts, village };
}

export const BEATS = [
  { at: '罗马皇帝提庇留在位', set: 'roster', dur: 7, p: {} },
  { at: '上帝的话在荒野里临到', set: 'word', dur: 6.5, p: {} },
  { at: '他走遍约旦河一带地方', set: 'walk', dur: 7, p: {} },
  { at: '要走的小路修直', set: 'way', dur: 7, p: {} },
  { at: '一切山谷都要填满', set: 'level', dur: 7.5, p: {} },
  { at: '毒蛇的后代', set: 'vipers', dur: 7, p: {} },
  { at: '上帝能从这些石头里', set: 'stones', dur: 7, p: {} },
  { at: '斧头已经放在树根上', set: 'axe', dur: 7, p: {} },
  { at: '群众问他', set: 'ask', dur: 5.5, p: {} },
  { at: '有两件衣服的', set: 'share', dur: 7, p: {} },
  { at: '来受洗的还有税吏', set: 'tax', dur: 6, p: { over: 1 } },
  { at: '除了规定的数目', set: 'tax', dur: 6, p: { over: 1, back: 1 } },
  { at: '当兵的也问他', set: 'troops', dur: 5.5, p: { near: 1 } },
  { at: '不要敲诈任何人', set: 'troops', dur: 6.5, p: { near: 1, down: 1 } },
  { at: '百姓都在盼望', set: 'wonder', dur: 6.5, p: {} },
  { at: '我连替他解鞋带都不配', set: 'sandal', dur: 6.5, p: {} },
  { at: '他要用圣灵和火给你们施洗', set: 'flame', dur: 6.5, p: {} },
  { at: '他手里拿着扬谷的木锨', set: 'winnow', dur: 8, p: {} },
  { at: '受了约翰的责备', set: 'herod', dur: 6.5, p: {} },
  { at: '把约翰关进了监牢', set: 'jail', dur: 6.5, p: {} },
  { at: '耶稣也受了洗', set: 'river', dur: 6, p: { in: 1 } },
  { at: '他正祷告的时候，天开了', set: 'river', dur: 7, p: { in: 1, open: 1 } },
  { at: '又有声音从天上传来', set: 'river', dur: 6.5, p: { in: 1, open: 1, voice: 1 } },
  { at: '大约三十岁', set: 'thirty', dur: 6.5, p: {} },
  { at: '约瑟是希里的儿子', set: 'names', dur: 8, p: { up: 0.555 } },
  { at: '再往上是犹大', set: 'names', dur: 8, p: { up: 0.94 } },
  { at: '最后数到第一个人亚当', set: 'names', dur: 7, p: { up: 1, top: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { tax: { over: 0, back: 0 }, troops: { near: 0, down: 0 }, river: { in: 0, open: 0, voice: 0 }, names: { up: 0, top: 0 } });

// 名单从约瑟到亚当，一共 76 个名字；第 42 个是大卫，56 个是亚伯拉罕，67 个是挪亚，76 个是亚当
const NAMES = 76, PER = 16;
const nameAt = (n) => { const r = Math.floor(n / PER), c = n % PER, t = c / (PER - 1), x = r % 2 ? lerp(352, 48, t) : lerp(48, 352, t); return [x, 262 - r * 44 - (c / PER) * 9 + Math.sin(c * 0.9 + r * 2) * 3]; };

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { box, coin, crown, curve, day, descend, dove, fade, far, fire, folk, ground, haze, house, loaf, mat, olive, one, prints, purse, quad, reeds, rings, road, robe, say, shade, shape, stone, stones, stream, temple, tufts, village, wet, wild } = lukeProps(K);
  const king = (x, y, r, now, k = 1, a = 1) => { one(x, y, KING, r, a, now); crown(x, y - r - 2, k, a); };
  /** 河边：远岸、水、近岸的芦苇 */
  const bank = (now, y0 = 172, y1 = 262) => { hills(y0 - 6, L - 200, R + 200, 0.8); g.fillStyle = '#1a2542'; g.fillRect(L, y0 - 7, R - L, 20); for (let n = 0; n < 24; n++) { const [a, , c] = RND[n + 200]; reeds(L + a * (R - L), y0 + 1, 0.55 + c * 0.35, now); } stream(y0, y1, now); g.fillStyle = '#202944'; g.fillRect(L, y1, R - L, 400); seg(L, y1, R, y1, STONE, 0.7, 1.1); };
  const front = (now, y = 270) => { for (const x of [-330, -230, -140, -46, 14, 392, 452, 540, 640, 760]) reeds(x, y, 1.15, now); };

  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    roster({ s, now }) {
      sky(0.8); hills(150, L, R, 0.7); ground(156, '#17203c');
      // 罗马的皇帝在最高处
      const k0 = ramp(s, 0, 1.4); haze(200, 60, 150, 80, 0.7 * k0, KING); for (let n = 0; n < 4; n++) box(200 - 40 - n * 14, 86 + n * 9, 80 + n * 28, 9, '#333c5a', STONE, 0.9, 1); for (const e of [-1, 1]) { box(200 + e * 34 - 5, 30, 10, 56, '#46506e', STONE, 0.95, 1.1); box(200 + e * 34 - 8, 25, 16, 6, '#8a6c38', GOLD, 1, 1); } king(200, 66, 10 * k0 + 0.1, now, 1.5, k0);
      // 底下四块地方，各有一个掌权的
      [[-22, 46], [70, 40], [262, 40], [354, 42]].forEach(([, ], n) => { const x = [46, 128, 272, 354][n], y = [196, 176, 176, 196][n], k = ramp(s, 1 + n * 0.55, 2.2 + n * 0.55); const pts = []; for (let q = 0; q <= k + 0.001; q += 0.05) pts.push([lerp(200 + (x < 200 ? -76 : 76), x, q), lerp(118, y - 58, q) + Math.sin(q * Math.PI) * -10]); if (pts.length > 1) { path(pts); ink(KING, 0.55, 1.2); } village(x, y, 0.3, 0.7 * k + 0.1, now, n); king(x, y - 42, 5, now, 0.7, k); });
      // 耶路撒冷的圣殿，两位大祭司
      const t = ramp(s, 3.6, 5); fade(0.35 + 0.65 * t, () => temple(200, 254, 0.5, now)); for (const e of [-1, 1]) one(200 + e * 52, 246, PRIEST, 5, t, now);
    },
    word({ s, now }) {
      sky(1); wild(190); stones(200, 80, 5, 30); tufts(204, 76, now, 26, '190,190,130'); const k = ramp(s, 0.4, 4); descend(204, 222, k, now); rings(204, 224, 0.4 + 0.6 * k, JOHN, 4, 13, now); one(204, 224, JOHN, lerp(5, 8, k), 1, now); stone(236, 236, 1.5, 3); stone(166, 240, 1.2, 5);
    },
    walk({ s, now }) {
      day(0.5); far(132); ground(138, '#1f2945'); tufts(148, 120, now, 60);
      const C = curve([286, 138], [150, 160], [330, 196], [150, 320]), A = [], B = []; for (let t = 0; t <= 1.001; t += 0.04) { const [x, y] = C(t), w = lerp(5, 66, t * t); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#1f4474'); path(A); ink(LAMP, 0.9, 1.3); path(B); ink(LAMP, 0.9, 1.3); for (let n = 1; n < 24; n++) { const t = n / 24, [x, y] = C(t), w = lerp(5, 66, t * t) * 0.7, q = Math.sin(now * 0.9 + n * 2) * 0.2; seg(x - w * (0.5 + q), y, x + w * (0.4 - q), y, LAMP, 0.4, 0.8); }
      village(66, 166, 0.36, 0.8, now, 1); village(376, 176, 0.42, 0.8, now, 4); for (const [x, y] of [[250, 176], [296, 214], [226, 252], [152, 210]]) reeds(x, y, 0.9, now);
      const P = curve([262, 142], [120, 160], [262, 196], [104, 262]), t = ramp(s, 0, 7) * 0.88 + 0.04, [x, y] = P(t); prints(P, t, JOHN, 1.1, 0.04);
      for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + 14], q = 0.25 + (n / 14) * 0.62, k = ramp(s, 1 + q * 4.4, 2.6 + q * 4.4), [rx, ry] = C(q), side = n % 2 ? 1 : -1, w = lerp(5, 66, q * q); const fx = lerp(rx + side * (w + 60 + a * 50), rx + side * w * 0.5 * b, k), fy = ry + (c - 0.5) * 12; if (k > 0.8) wet(fx, fy, now, 0.8, LAMP, (k - 0.8) * 5); folk(fx, fy, 1, 2.2 + q * 1.3); }
      one(x, y - 5, JOHN, lerp(4, 7, t), 1, now); say(x, y - 5, 0, now, JOHN, 1, 44, 10, 0.6);
    },
    way({ s, now }) {
      sky(0.9); wild(142, '#1b2546'); const k = ramp(s, 1.2, 5.6), H = 146, P = (t) => [200 + Math.sin(t * 9.5) * lerp(74, 0, k) * (1 - t * 0.55), lerp(296, H, Math.pow(t, 0.72))];
      haze(200, H - 6, 120 * (0.4 + k), 56, 0.4 + 0.6 * k); const A = [], B = [], W = (t) => lerp(40, 4, Math.pow(t, 0.62)); for (let t = 0; t <= 1.001; t += 0.02) { const [x, y] = P(t); A.push([x - W(t), y]); B.push([x + W(t), y]); }
      path([...A, ...[...B].reverse()]); g.closePath(); fill(`rgb(${lerp(66, 128, k)},${lerp(60, 106, k)},${lerp(78, 74, k)})`); path(A); ink(GOLD, 0.6 + 0.4 * k, 1.4); path(B); ink(GOLD, 0.6 + 0.4 * k, 1.4);
      for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 90], t = 0.04 + (n / 22) * 0.8, [x, y] = P(t), e = n % 2 ? 1 : -1, w = W(t); stone(x + lerp((a - 0.5) * 1.6 * w, e * (w * 1.35 + 5 + b * 7 * (1 - t)), k), y + 2, lerp(0.95, 0.3, t), n); }
      // 那个声音
      const x = 76, y = 214; one(x, y, JOHN, 7.4, 1, now); say(x, y, -0.5, now, JOHN, 1, 110, 13, 0.75);
    },
    level({ s, now }) {
      day(0.35 + 0.35 * ramp(s, 4, 7.5)); const k = ramp(s, 0.6, 5), h = (x) => 196 - (1 - k) * (46 * Math.sin(x * 0.027 + 0.4) + 19 * Math.sin(x * 0.071) + 7 * Math.sin(x * 0.19)); const q = ramp(s, 4.6, 7.2); haze(200, 150, 330 * q, 130 * q, 0.95 * q);
      const pts = [], old = []; for (let x = L; x <= R; x += 5) { pts.push([x, h(x)]); old.push([x, 196 - 46 * Math.sin(x * 0.027 + 0.4) - 19 * Math.sin(x * 0.071) - 7 * Math.sin(x * 0.19)]); }
      path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1e2948'); for (let n = 0; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 8 + n * n * 1.5])); ink(n ? STONE : GOLD, n ? 0.26 - n * 0.03 : 1, n ? 0.7 : 1.9); }
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 110], x = L + ((n + a) / 16) * (R - L), y = h(x) + 3; if (n % 3) stone(x, y, 0.8 + b * 0.5, n); else olive(x, y, 0.62 + b * 0.2, now); }
      if (k > 0.05) { g.setLineDash([3, 5]); path(old); ink(PALE, 0.5 * k, 1); g.setLineDash([]); } // 原来的高低
      for (let n = 0; n < 34; n++) { const [a] = RND[n + 30], x = L + ((n + a * 0.7) / 34) * (R - L); folk(x, h(x) - 6, 1, 3.1); if (q > 0.05) for (let m = -2; m <= 2; m++) { const t = -Math.PI / 2 + m * 0.42; seg(x + Math.cos(t) * 7, h(x) - 6 + Math.sin(t) * 7, x + Math.cos(t) * (7 + 6 * q), h(x) - 6 + Math.sin(t) * (7 + 6 * q), GOLD, 0.8 * q, 0.9); } }
    },
    vipers({ s, now }) {
      sky(0.75); far(140, 0.8); ground(146, '#262436'); // 庄稼茬地着了火，蛇从火前面逃出来
      const t = ramp(s, 0, 6.5), fx = lerp(-70, 78, t); for (let n = 0; n < 130; n++) { const [a, b, c] = RND[(n * 2 + 1) % 320], x = L + ((a * 97 + n * 0.61803) % 1) * (R - L), y = 186 + b * 90; if (x > fx) { seg(x, y, x + 1, y - 7 - c * 5, '214,180,110', 0.75, 1.2); } }
      { const e = []; for (let y = 176; y <= 300; y += 8) e.push([fx + (y - 186) * 0.2 + Math.sin(y * 0.9) * 7, y]); path([...e, [L, 300], [L, 176]]); g.closePath(); fill('#0d0b12'); for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 250], x = fx - 10 - a * 420, y = 184 + b * 84; ell(x, y, 2.2, 1.1); fill(`rgba(236,120,60,${0.45 + 0.4 * Math.sin(now * 2 + n)})`); } } // 烧过的地
      for (const [a, b, c] of RND.slice(20, 40).sort((p, q) => p[1] - q[1])) { const y = 184 + b * 92, k = 0.7 + b * 0.8; fire(fx + (y - 186) * 0.2 - 6 - a * a * 170, y, (9 + c * 9) * k, (20 + c * 22) * k, now + a * 9); }
      const V = (x0, y, len, k, ph) => { const f = (x) => y + Math.sin((x - x0) * 0.1 / k - now * 2.4 + ph) * 5 * k, pts = []; for (let x = x0; x <= x0 + len; x += 3) pts.push([x, f(x)]); path(pts); ink('206,186,130', 1, 7 * k); path(pts); ink('84,72,58', 1, 4.6 * k); for (let x = x0 + 8; x < x0 + len - 5; x += 9) { path([[x - 3, f(x) - 1.4 * k], [x, f(x) + 1.4 * k], [x + 3, f(x) - 1.4 * k]]); ink('226,196,130', 0.95, 1); } const [ex, ey] = pts.at(-1); shape([[ex - 2, ey - 3 * k], [ex + 6 * k, ey - 6.5 * k, ex + 14 * k, ey], [ex + 6 * k, ey + 6.5 * k, ex - 2, ey + 3 * k]]); g.closePath(); fill('#6a5a46'); ink('226,206,150', 1, 1.2); ell(ex + 7 * k, ey - 2 * k, 1, 1); fill('#ffdc90'); path([[ex + 14 * k, ey], [ex + 21 * k, ey - 2], [ex + 18 * k, ey], [ex + 21 * k, ey + 2.5]]); ink(FOE, 1, 1); };
      V(fx + 34, 194, 62, 0.8, 0); V(fx + 70, 216, 76, 1, 2); V(fx + 40, 238, 84, 1.15, 4); V(fx + 116, 254, 80, 1.1, 1);
      for (let n = 0; n < 20; n++) { const [a, b] = RND[n + 140]; folk(-60 + n * 18 + a * 9 + t * 40, 158 + b * 12, 1, 3); } one(352, 166, JOHN, 7, 1, now); say(352, 166, Math.PI - 0.15, now, JOHN, 1, 56, 11, 0.6);
    },
    stones({ s, now }) {
      day(0.42); bank(now, 150, 176); const N = 13; one(52, 206, JOHN, 7.4, 1, now); say(52, 206, 0.12, now, JOHN, 1, 46, 11, 0.6);
      for (let n = 0; n < N; n++) { const [a, b, c] = RND[n + 60], x = 112 + (n % 7) * 40 + (n > 6 ? 20 : 0) + (a - 0.5) * 12, y = 214 + (n > 6 ? 34 : 0) + (b - 0.5) * 9, k = ramp(s, 1 + n * 0.28, 2.6 + n * 0.28); if (k > 0) haze(x, y - 8, 34 * k, 28 * k, 0.8 * k); stone(x, y, 1.45 + c * 0.3, n + 30, k); if (k > 0.1) { light(x + 20 * k, y + 5 * k, 3.6 * k, LAMP, k); for (let m = 0; m < 3; m++) seg(x + 8 + m * 3, y - 2 + m * 2, x + 8 + m * 3 + 4 * k, y - 4 + m * 2, GOLD, 0.7 * k, 0.9); } }
      stones(196, 84, 40, 16, 0.5); front(now, 284);
    },
    axe({ s, now }) {
      sky(0.7); far(168, 0.8); ground(174, '#241f30'); tufts(190, 80, now, 26, '190,170,120'); fire(58, 236, 40, 54, now); for (const [a, b, c, d] of [[14, 240, 86, 232], [24, 230, 100, 242], [34, 246, 74, 226]]) { seg(a, b, c, d, '110,76,50', 1, 7); seg(a, b - 2, c, d - 2, WOOD, 0.9, 1); }
      // 不结果子的树
      const X = 220, Y = 222; shape([[X - 19, Y], [X - 9, Y - 30, X - 13, Y - 82], [X - 8, Y - 84], [X + 9, Y - 84], [X + 11, Y - 30, X + 22, Y]]); g.closePath(); fill('#4a3c38'); ink(STONE, 1, 1.5); for (const e of [-6, 0, 6]) { g.beginPath(); g.moveTo(X + e, Y - 4); g.quadraticCurveTo(X + e * 0.4, Y - 44, X + e * 0.8, Y - 80); ink(STONE, 0.35, 0.9); }
      const br = (x, y, a, len, d) => { const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len; seg(x, y, x1, y1, STONE, 0.95, d * 1.5 + 0.4); if (d > 0) for (const q of [-0.42, 0.36]) br(x1, y1, a + q + Math.sin(now * 0.7 + d) * 0.01, len * 0.72, d - 1); }; for (const a of [-2.5, -1.95, -1.35, -0.75]) br(X + Math.cos(a) * 8, Y - 84, a, 32, 3);
      for (const [a, b] of [[-54, 14], [-34, 24], [-12, 28], [16, 28], [38, 22], [58, 12]]) { g.beginPath(); g.moveTo(X + a * 0.22, Y - 3); g.quadraticCurveTo(X + a * 0.6, Y + 2, X + a, Y + b * 0.6); ink(STONE, 0.95, 3.2); g.beginPath(); g.moveTo(X + a * 0.22, Y - 3); g.quadraticCurveTo(X + a * 0.6, Y + 2, X + a, Y + b * 0.6); ink('74,60,56', 1, 1.6); }
      // 结果子的那一棵在旁边
      { const x = 356, y = 206; shape([[x - 6, y], [x - 3, y - 20, x - 5, y - 40], [x + 5, y - 40], [x + 4, y - 20, x + 7, y]]); g.closePath(); fill('#4a3c38'); ink(STONE, 0.9, 1.1); for (const [a, b, r] of [[-20, -52, 19], [18, -54, 20], [0, -72, 21], [2, -46, 17]]) { ell(x + a, y + b, r, r * 0.86); fill('#2a4a48'); ink('168,206,178', 0.9, 1.1); } for (const [a, b] of [[-24, -48], [-10, -60], [2, -76], [14, -62], [26, -52], [-14, -40], [8, -44], [-4, -54], [20, -40], [-8, -82]]) { ell(x + a, y + b, 3.6, 4); fill('#d9733e'); ink('255,206,150', 1, 0.9); } }
      // 斧头：铁的斧刃，木柄。落到树根上，停在那里
      const k = ramp(s, 1, 3), sw = lerp(-0.85, 0, k); at(X - 92, Y + 34, sw, () => { seg(0, 0, 72, -30, WOOD, 1, 5.4); seg(2, -2, 70, -31, '236,206,160', 0.8, 1); at(70, -29, -0.4, () => { shape([[-6, -9], [5, -9], [7, 4, 10, 21], [2, 24, -8, 22], [-6, 6, -6, -9]]); g.closePath(); fill('#6c7078'); ink('214,218,226', 1, 1.5); shape([[10, 21], [2, 24, -8, 22]]); ink('255,255,255', 1, 2.6); box(-7, -13, 12, 9, '#5a6480', LAMP, 0.9, 1); }); });
      if (k > 0.95) { const q = 0.6 + 0.4 * Math.sin(now * 3); for (let n = 0; n < 7; n++) { const a = -Math.PI * (0.05 + n * 0.15); seg(X - 24 + Math.cos(a) * 12, Y + 14 + Math.sin(a) * 12, X - 24 + Math.cos(a) * (18 + 4 * q), Y + 14 + Math.sin(a) * (18 + 4 * q), HOLY, 0.85, 1.2); } }
    },
    ask({ s, now }) {
      day(0.5); bank(now, 150, 188); ground(188, '#1f2945'); const x = 200, y = 202; quad([[x - 38, 222], [x - 28, 210], [x + 26, 208], [x + 40, 222]], '#39425f', STONE, 1, 1.2); haze(x, y, 110, 60, 0.7, JOHN); one(x, y - 3, JOHN, 7.6, 1, now);
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 10], t = Math.PI * (-0.06 + (n / 33) * 1.12), q = lerp(1.7 + c, 1, ramp(s, 0, 2.6 + a)), r = n % 2 ? 1 : 1.28; folk(x + Math.cos(t) * (108 + a * 24) * r * q, y + 14 + Math.sin(t) * (38 + b * 10) * r, 1, 3.1); }
      for (const [a, b] of [[84, 224], [128, 250], [272, 250], [316, 224]]) say(a, b, Math.atan2(y - b, x - a), now + a, LAMP, ramp(s, 1.4, 3), 40, 8, 0.45);
    },
    share({ s, now }) {
      day(0.4); far(170, 0.7); ground(176, '#1c2542'); const k = ramp(s, 1.2, 3.6), q = ramp(s, 3.4, 6); haze(200, 120, 230, 100, 0.45);
      seg(24, 66, 170, 66, WOOD, 1, 3.4); for (const x of [30, 164]) seg(x, 66, x, 196, WOOD, 1, 3.4); // 左边晾着两件，一件给了右边没有的人
      seg(244, 66, 376, 66, WOOD, 1, 3.4); for (const x of [250, 370]) seg(x, 66, x, 196, WOOD, 1, 3.4);
      robe(62, 112, 1.02, '#5a4a6e', '222,206,240'); g.setLineDash([3, 4]); if (k > 0.3) { ell(130, 112, 24, 40); ink(PALE, 0.5 * (k - 0.3), 1); } g.setLineDash([]); robe(lerp(130, 310, k), 112 - Math.sin(k * Math.PI) * 30, 1.02, '#8a5a44', '244,214,166', 1, Math.sin(k * Math.PI) * 0.12);
      one(84, 212, LAMP, 6, 1, now); one(312, 212, LAMP, 6, lerp(0.6, 1, k), now); if (k > 0.9) rings(312, 212, (k - 0.9) * 10, LAMP, 2, 11, now);
      mat(98, 252, 58); mat(302, 252, 58); for (let n = 0; n < 6; n++) { const t = n > 2 ? cl(q * 1.6 - (n - 3) * 0.2) : 0; loaf(lerp(70 + (n % 3) * 24 + (n > 2 ? 10 : 0), 278 + (n % 3) * 24, t), lerp(n > 2 ? 238 : 247, 245, t) - Math.sin(t * Math.PI) * 24, 11); }
    },
    tax({ s, now, p, B }) {
      day(0.35); far(158, 0.7); ground(164, '#1e2541'); // 收税的棚子：几根木柱，上面搭着布
      for (const x of [46, 238]) seg(x, 214, x, 84, WOOD, 1, 4); shape([[30, 82], [142, 76], [254, 82], [257, 92], [200, 97, 142, 92], [86, 99, 27, 92]]); g.closePath(); fill('#5c4a42'); ink('226,196,160', 1, 1.3); for (let n = 1; n < 12; n++) seg(28 + n * 19, 81 - Math.sin((n / 12) * Math.PI) * 4, 28 + n * 19, 93, '226,196,160', 0.4, 0.9);
      box(54, 200, 178, 9, '#6a4e34', WOOD, 1, 1.4); for (const x of [64, 214]) box(x, 209, 7, 38, '#5a422c', WOOD, 1, 1); one(142, 172, LAMP, 6.6, 1, now);
      // 规定的数目：五枚，摆在画好的格子里；多收的堆在一边
      box(66, 192, 74, 8, '#cbb98f', '255,240,204', 1, 1); for (let n = 0; n < 5; n++) { seg(74 + n * 14, 193, 74 + n * 14, 199, '90,66,40', 0.6, 0.8); coin(74 + n * 14, 189, 6); }
      for (let n = 0; n < 9; n++) { const b = cl(p.back * 1.7 - n * 0.07), o = cl(p.over * 1.8 - n * 0.09), sx = 178 + (n % 3) * 17, sy = 196 - Math.floor(n / 3) * 5, hx = 318 + (n % 3) * 9, hy = 214, t = o * (1 - b); if (t < 0.02 && !B.p.back) continue; const x = lerp(hx, sx, t), y = lerp(hy, sy, t) - Math.sin(t * Math.PI) * 46; if (t > 0.03) coin(x, y, 6); }
      purse(330, 238, 1.15, lerp(lerp(1, 0.1, p.over), 1, p.back)); one(330, 190, LAMP, 5.6, lerp(1, 0.6, p.over * (1 - p.back)), now); if (p.back > 0.8) rings(330, 190, (p.back - 0.8) * 5, LAMP, 2, 11, now);
      if (!B.p.back) say(142, 172, -0.6, now, LAMP, ramp(s, 3, 5), 34, 11, 0.5); one(376, 142, JOHN, 6, 1, now); if (B.p.back) say(376, 142, 2.9, now, JOHN, 1, 60, 10, 0.5);
    },
    troops({ s, now, p, B }) {
      day(0.4); far(166, 0.8); ground(172, '#1e2541'); tufts(186, 90, now, 40); const d = p.down, fx = 292;
      house(338, 190, 0.92, now); one(fx, 214, LAMP, 5.6, lerp(1, 0.6, p.near * (1 - d)), now); purse(lerp(fx + 4, lerp(232, fx + 4, d), p.near), 242, 1.1, 1);
      // 三个兵：长矛和椭圆的大盾。先逼到跟前，后来矛和盾都放倒了
      [0, 1, 2].forEach((n) => { const x = lerp(-40, 70 + n * 58, p.near) - (1 - p.near) * n * 20 - d * (10 + n * 4), y = 216 + (n % 2) * 14, r = lerp(0.12 + (n - 1) * 0.05 + p.near * 0.16, -1.42, d); at(x + 15, y + 18, r, () => { seg(0, 6, 0, -98, WOOD, 1, 2.8); path([[-4.6, -96], [0, -116], [4.6, -96]]); g.closePath(); fill('#8b98b8'); ink('236,242,255', 1, 1.2); });
        at(x - 14, y + lerp(6, 24, d), lerp(0, 0.1, d), () => { g.scale(1, lerp(1, 0.42, d)); ell(0, 0, 13, 23); fill('#6e2f30'); ink(GOLD, 1, 1.6); ell(0, 0, 9.4, 18.4); ink(GOLD, 0.5, 0.8); ell(0, 0, 4.4, 5); fill('#a5813f'); ink('255,230,170', 1, 1); seg(0, -17, 0, -6, GOLD, 0.8, 1); seg(0, 6, 0, 17, GOLD, 0.8, 1); }); one(x, y - 8, FOE, 6.6, 1, now); if (d > 0.4) loaf(x + 22, y + 22, 7 * d); });
      one(200, 176, JOHN, 6.4, 1, now); if (d > 0.02 || B.p.down) say(200, 176, 2.3, now, JOHN, 1, 44, 10, 0.6); else say(128, 208, -0.5, now, FOE, p.near, 40, 10, 0.5);
    },
    wonder({ s, now }) {
      day(0.55); bank(now, 164, 196); ground(196, '#1f2945'); const x = 200, y = 188; one(x, y, JOHN, 8, 1, now);
      // 人人心里都在琢磨：一点点盼望从每个人身上升起来，聚到他上面，聚成又散
      const N = 30, k = ramp(s, 1, 5), f = 0.5 + 0.5 * Math.sin(now * 1.1); haze(x, 90, 96 * k, 66 * k, 0.45 + 0.45 * f);
      for (let n = 0; n < N; n++) { const [a, b, c] = RND[n + 170], t = Math.PI * (-0.02 + (n / (N - 1)) * 1.04), r = n % 2 ? 1 : 1.3, px = x + Math.cos(t) * (104 + a * 20) * r, py = y + 30 + Math.sin(t) * (28 + b * 10) * r; folk(px, py, 1, 3); for (let m = 0; m < 3; m++) { const q = (now * 0.13 + m / 3 + c) % 1; if (q < k) { const e = q * q, cx = lerp(px, x + Math.cos(t * 2 + n) * 34 * (0.7 + 0.5 * f), e), cy = lerp(py - 6, 90 + Math.sin(t * 2 + n) * 26 * (0.7 + 0.5 * f), Math.sqrt(q)); ell(cx, cy, 1.7, 1.7); fill(`rgba(${GOLD},${0.95 * Math.sin(Math.PI * Math.min(1, q * 1.1 + 0.06))})`); } } }
    },
    sandal({ s, now }) {
      day(0.35); far(180, 0.6); ground(186, '#1d2542'); const X = 232, Y = 178, k = ramp(s, 0, 3); haze(X, Y - 40, 210, 130, 0.5 + 0.5 * k); one(X + 10, 40, GOLD, 13, ramp(s, 0.4, 2.6), now); rings(X + 10, 40, k, GOLD, 4, 22, now);
      // 一只皮凉鞋，侧着看：鞋底、脚趾上的皮条、绕着脚踝的带子
      at(X, Y, 0, () => { g.scale(1.25, 1.25); shape([[-74, 2], [-78, 14, -60, 16], [0, 20, 62, 15], [76, 13, 74, 1], [70, -4, 58, -3], [0, 6, -58, -3], [-72, -5, -74, 2]]); g.closePath(); fill('#6a4a2c'); ink('240,196,136', 1, 1.8); shape([[-73, 7], [0, 13, 73, 7]]); ink('240,196,136', 0.6, 1); for (let n = -9; n <= 9; n++) seg(n * 7.4, 12.6 - Math.abs(n) * 0.2, n * 7.4 + 2.5, 12.4 - Math.abs(n) * 0.2, GOLD, 0.8, 0.9);
        for (const [a, b, c, d, e, f] of [[-46, 0, -34, -30, -12, 2], [-12, 2, 0, -36, 16, 2], [44, -1, 32, -62, 58, -56], [66, -2, 82, -34, 58, -56]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); ink('240,196,136', 1, 6.4); g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); ink('122,84,50', 1, 4); }
        g.beginPath(); g.moveTo(2, -17); g.quadraticCurveTo(22, -30, 38, -42); ink('240,196,136', 1, 5); ell(48, -57, 17, 6, -0.06); ink('240,196,136', 1, 6); ell(48, -57, 17, 6, -0.06); ink('122,84,50', 1, 3.6);
        const w = Math.sin(now * 1.2) * 1.4; g.beginPath(); g.moveTo(31, -56); g.bezierCurveTo(12, -70, 6, -52, 26, -54); g.moveTo(31, -56); g.bezierCurveTo(18, -48, -4, -50 + w, -14, -34 + w); g.moveTo(31, -56); g.bezierCurveTo(24, -40, 12, -34 + w, 4, -26 + w); ink('255,226,170', 1, 2.2); });
      // 约翰伏在地上，离那根带子还有一段
      const a = ramp(s, 1.6, 4.6), x = lerp(56, 98, a), y = lerp(196, 216, a); for (let n = 0; n < 7; n++) { ell(18 + n * 7, 226 + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${JOHN},0.7)`); } one(x, y, JOHN, 7, 1, now); ell(x, y + 9, 16, 3); fill('rgba(6,10,22,0.6)'); g.setLineDash([2, 5]); g.beginPath(); g.moveTo(x + 14, y - 8); g.quadraticCurveTo(150, 176, 196, 146); ink(JOHN, 0.6 * a, 1.2); g.setLineDash([]);
    },
    flame({ s, now }) {
      sky(0.85); ground(178, '#1d2440'); const k = ramp(s, 1.2, 4); // 左边是水，右边是风与火
      g.save(); g.beginPath(); g.rect(L, 182, 158 - L, 400); g.clip(); stream(182, 262, now); g.restore(); shape([[158, 182], [146, 210, 160, 240], [150, 270, 158, 320]]); ink(STONE, 0.9, 1.6); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 44], x = 20 + a * 122, y = 200 + b * 46; wet(x, y, now, 0.9); folk(x, y, 1, 3); } one(92, 176, JOHN, 6.4, 1, now); reeds(12, 184, 0.9, now); reeds(148, 184, 0.8, now);
      descend(284, 146, k, now, HOLY, -140, 100); one(284, 140, GOLD, 9.5, 1, now); rings(284, 140, 1, GOLD, 3, 16, now);
      for (let n = 0; n < 11; n++) { const a = Math.PI * (0.04 + (n / 10) * 0.92), x = 284 + Math.cos(a) * 88, y = 210 + Math.sin(a) * 38, q = ramp(s, 1.6 + n * 0.16, 3.4 + n * 0.16); if (q > 0) fire(x, y + 5, 8 * q, 25 * q, now + n, 0.9 * q); light(x, y, 3.6, q > 0.5 ? HOLY : LAMP, 1); }
      for (let m = 0; m < 9; m++) { const q = (now * 0.16 + m / 9) % 1, x0 = 176 + q * 190, y0 = 152 + (m % 5) * 15; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 20, y0 - 9, x0 + 34, y0 + 8, x0 + 58, y0 - 1); ink(HOLY, 0.75 * k * Math.sin(Math.PI * q), 1.3); } // 圣灵：一阵风（希腊文里「灵」和「风」是同一个字）
    },
    winnow({ s, now }) {
      day(0.55); far(150, 0.8); ground(156, '#2a2a3e'); const X = 150, Y = 236; ell(X, Y - 4, 138, 34); fill('#4a4250'); ink(STONE, 1, 1.6); for (let n = 0; n < 30; n++) { const a = (n / 30) * TAU; stone(X + Math.cos(a) * 138, Y - 1 + Math.sin(a) * 34, 0.42, n); } ell(X, Y - 4, 118, 27); ink(STONE, 0.3, 0.8); // 石头围起来的打谷场
      // 谷仓：在后面
      at(74, 176, 0, () => { box(-40, -52, 80, 52, '#2b3554', STONE, 1, 1.4); for (let y = -44; y < 0; y += 9) seg(-40, y, 40, y, STONE, 0.18, 0.6); seg(-44, -52, 44, -52, WOOD, 1, 3.4); box(-13, -34, 26, 34, '#0c1226', WOOD, 1, 1.6); const h = 26 * ramp(s, 2, 8); shape([[-12, 0], [-9, -h, 0, -h], [9, -h, 12, 0]]); g.closePath(); fill('#d2a850'); ink('255,230,160', h > 1 ? 1 : 0, 1); for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 5]; if (h > 4) { ell(-8 + a * 16, -b * h * 0.6, 1.2, 0.9); fill('rgba(255,240,190,0.95)'); } } });
      const c = (s * 0.42) % 1, still = s >= 8, u = still ? 0.45 : c, up = Math.sin(Math.min(1, u * 2.2) * Math.PI), hx = 122, hy = 186; // 木锨往上一扬
      // 麦粒落回来，糠随着风飘进火里
      const heap = 10 + 22 * ramp(s, 1, 7); shape([[X - 40, Y], [X - 16, Y - heap * 1.5, X + 2, Y - heap], [X + 26, Y - heap * 0.9, X + 48, Y]]); g.closePath(); fill('#c79a4e'); ink('255,230,160', 1, 1.4); for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 200], e = (a * 2 - 1); ell(X + 2 + e * 38, Y - 1 - b * heap * 0.82 * (1 - e * e), 1.7, 1.1, a * 3); fill('rgba(255,236,180,0.95)'); }
      for (let n = 0; n < 70; n++) { const [a, b, d] = RND[n + 100], t = (now * 0.42 + a) % 1, v = 0.8 + b * 0.5; { const x = 156 + (d - 0.5) * 66 * (0.4 + t) + t * 8, y = 176 - Math.sin(t * Math.PI * 0.86) * 92 * v + t * t * 46; ell(x, y, 1.9, 1.3, t * 9 + n); fill(`rgba(255,226,150,${0.95 * Math.min(1, t * 8)})`); } if (n < 60) { const q = (now * 0.24 + b) % 1, x = lerp(160 + (d - 0.5) * 40, 346, Math.pow(q, 0.9)), y = lerp(118 - a * 44, 196, q * q) - Math.sin(q * Math.PI) * 26 + Math.sin(q * 9 + n) * 5; seg(x - 3, y, x + 3, y - 1.6 + Math.sin(n) * 2, '222,206,160', 0.8 * Math.sin(Math.PI * Math.min(1, q + 0.05)), 1.1); } }
      for (let m = 0; m < 5; m++) { const q = (now * 0.2 + m / 5) % 1, x0 = -20 + q * 300, y0 = 70 + m * 19; g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 30, y0 - 7, x0 + 50, y0 + 7, x0 + 84, y0); ink(PALE, 0.5 * Math.sin(Math.PI * q), 1.1); }
      fire(352, 240, 34, 62, now); one(96, 196, GOLD, 8.6, 1, now); at(104, 202, -0.5 - up * 0.5, () => { seg(-26, 0, 62, 0, WOOD, 1, 4); shape([[58, -9], [92, -11, 98, -8], [100, 0], [98, 8], [92, 11, 58, 9]]); g.closePath(); fill('#8a6844'); ink('250,222,168', 1, 1.5); for (const e of [-4, 1, 5]) seg(62, e, 95, e, '250,222,168', 0.4, 0.8); });
    },
    herod({ s, now }) {
      g.fillStyle = '#1c1b38'; g.fillRect(L, -400, R - L, 1100); for (let n = -9; n < 17; n++) { const x = n * 74 + 24; box(x - 9, 34, 18, 164, '#3a3a5e', STONE, 0.75, 1.1); box(x - 14, 26, 28, 9, '#8a6c38', GOLD, 0.9, 1); box(x - 13, 192, 26, 8, '#4a4a6c', STONE, 0.8, 1); for (const e of [-4, 1, 5]) seg(x + e, 40, x + e, 188, STONE, 0.22, 0.7); } box(L, 8, R - L, 18, '#33335a', GOLD, 0.8, 1.4);
      g.fillStyle = '#2a2744'; g.fillRect(L, 200, R - L, 500); for (let n = 0; n < 8; n++) seg(L, 200 + n * (6 + n), R, 200 + n * (6 + n), GOLD, n ? 0.18 : 0.9, n ? 0.7 : 1.4);
      for (let n = 0; n < 3; n++) box(244 - n * 12, 188 + n * 10, 132 + n * 24, 10, '#4a4468', STONE, 0.9, 1); box(262, 110, 48, 78, '#4e3560', GOLD, 1, 1.8); box(256, 150, 60, 38, '#5e4474', GOLD, 1, 1.6); // 王座
      one(286, 142, KING, 9.4, 1, now); crown(286, 131, 1.3); one(346, 172, MARY, 6.6, 1, now); haze(316, 160, 60, 40, 0.35, KING);
      // 责备一句一句过来；他做过的恶事在他身后，一团一团
      for (let n = 0; n < 6; n++) { const k = ramp(s, 1.6 + n * 0.5, 2.8 + n * 0.5), x = [262, 296, 330, 364, 246, 380][n], y = [88, 72, 86, 104, 112, 140][n]; shade(x, y, 0.5, now + n * 2, k); }
      const x = lerp(20, 100, ramp(s, 0, 1.6)); one(x, 214, JOHN, 8, 1, now); say(x, 210, -0.32, now, JOHN, ramp(s, 1.2, 2), 130, 13, 0.42);
    },
    jail({ s, now }) {
      g.fillStyle = '#12182e'; g.fillRect(L, -400, R - L, 1100); for (let y = -88, m = 0; y < 224; y += 24, m++) for (let x = L + (m % 2) * 24 - 24, n = 0; x < R; x += 48, n++) box(x, y, 48, 24, ['#1f2744', '#1b2340', '#232b48'][(n * 7 + m * 3) % 3], PALE, 0.3, 0.9); g.fillStyle = '#1a1c30'; g.fillRect(L, 224, R - L, 400); seg(L, 224, R, 224, STONE, 0.8, 1.3); for (let n = 1; n < 6; n++) seg(L, 224 + n * (7 + n), R, 224 + n * (7 + n), STONE, 0.14, 0.7);
      const k = ramp(s, 1.4, 3.4), X = 176; box(X - 44, 92, 88, 132, '#070a16', STONE, 1, 2.6); box(X - 56, 78, 112, 15, '#39425f', STONE, 1, 1.6); // 门洞
      const w = 1 - 0.32 * ramp(s, 3, 6); haze(X, 192, 60, 56, 0.8 * w, JOHN); one(X, 196, JOHN, 7.6, w, now);
      // 栅栏门从旁边推过来，再横上一根木杠
      g.save(); g.beginPath(); g.rect(X - 44, 92, 88 + 110, 132); g.clip(); const dx = lerp(94, 0, k); for (let n = 0; n < 7; n++) { const x = X - 39 + n * 13 + dx; seg(x, 92, x, 224, WOOD, 1, 4.6); seg(x - 1, 92, x - 1, 224, '240,206,150', 0.55, 1); } for (const y of [112, 158, 204]) { seg(X - 44 + dx, y, X + 44 + dx, y, '120,86,56', 1, 6.4); seg(X - 44 + dx, y - 2, X + 44 + dx, y - 2, '240,206,150', 0.6, 1); for (let n = 0; n < 7; n++) { ell(X - 39 + n * 13 + dx, y, 1.6, 1.6); fill('#c9d2ea'); } } g.restore();
      const b = ramp(s, 3.4, 4.4); if (b > 0) { const y = lerp(130, 180, b); fade(b, () => { box(X - 62, y - 6, 124, 12, '#5a422c', WOOD, 1, 1.6); for (const e of [-54, 54]) { path([[X + e - 6, y - 10], [X + e - 6, y + 10], [X + e + 6, y + 10], [X + e + 6, y - 10]]); ink('201,210,234', 1, 2.4); } }); }
      const h = lerp(270, 344, ramp(s, 3.8, 6.2)); for (let x = 268, n = 0; x < h - 8; x += 11, n++) { ell(x, 240 + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${KING},0.7)`); } one(h, 226, KING, 7.6, 1, now); crown(h, 217, 1.05); box(316, 104, 7, 30, '#5a422c', WOOD, 1, 1); fire(319.5, 106, 8, 24, now);
    },
    river({ s, now, p, B }) {
      near(p.voice, 200, 172, 1.55); const o = p.open; day(0.42); haze(200, -40, 330 * o, 190 * o, o); if (o > 0.02) descend(200, 200, o * 0.92, now, HOLY, -160, 130); clouds(0.95, o * 170); bank(now, 182, 262);
      const t = p.in, x = lerp(330, 200, t), y = lerp(176, 214, t); for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 230], fx = n % 2 ? 16 + a * 124 : 262 + a * 126, fy = 196 + b * 56; wet(fx, fy, now, 0.85, LAMP, 0.8); folk(fx, fy, 1, 2.8 + c * 0.6); }
      one(160, 206, JOHN, 7, 1, now); wet(160, 206, now, 1.1, JOHN); wet(x, y, now, 1.6, GOLD, t); one(x, y - 2, GOLD, 8.6, 1, now); rings(x, y - 2, 0.6 + 0.4 * o, GOLD, 3, 14, now);
      if (o > 0.02) dove(200, lerp(-60, 148, cl(o * 1.15)), lerp(0.5, 1.05, o), now, cl(o * 2)); if (p.voice > 0.02) for (let n = 0; n < 7; n++) { const q = (now * 0.17 + n / 7) % 1; g.beginPath(); g.arc(200, 196, 178 - q * 158, Math.PI * 1.16, Math.PI * 1.84); ink(HOLY, 0.9 * Math.sin(Math.PI * q) * p.voice, 1.9); }
      front(now, 284);
    },
    thirty({ s, now }) {
      day(0.5); far(150, 0.9); ground(156, '#1f2945'); tufts(166, 100, now, 50); village(74, 176, 0.62, 0.8, now, 2); olive(26, 206, 0.9, now); olive(150, 176, 0.6, now); house(66, 214, 0.86, now); one(104, 222, JOSEPH, 6.4, 1, now);
      // 从家门口到这里，三十年，一年一块石头
      const P = curve([104, 224], [200, 292], [206, 176], [348, 196]), t = ramp(s, 0.2, 6); road(P, 26, 15, 0.9); for (let n = 0; n < 30; n++) { const q = 0.05 + (n / 29) * 0.86, [x, y] = P(q), k = cl((t * 0.92 - q) * 14 + 0.6); stone(x, y - 13, 0.42, n, k); if (k > 0) light(x, y - 18, 1.5 * k, GOLD, 0.9 * k); }
      const [x, y] = P(0.03 + t * 0.92); prints(P, 0.03 + t * 0.92, GOLD, 1, 0.035); one(x, y - 2, GOLD, 7.6, 1, now); rings(x, y - 2, 0.9, GOLD, 3, 13, now);
    },
    names({ s, now, p }) {
      sky(1); const n1 = p.up * NAMES; haze(200, 20, 300, 130, 0.9 * p.top);
      const pts = []; for (let n = 0; n <= NAMES - 1; n += 0.25) { const a = nameAt(Math.floor(n)), b = nameAt(Math.min(NAMES - 1, Math.floor(n) + 1)), f = n % 1; let [x, y] = [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; if (Math.floor(n) % PER === PER - 1) x += Math.sin(f * Math.PI) * (Math.floor(n / PER) % 2 ? -15 : 15); pts.push([x, y]); } // 一行到头，转弯往上
      path(pts); ink(PALE, 0.3, 1); const on = pts.slice(0, Math.max(1, Math.floor(n1 * 4))); if (on.length > 1) { path(on); ink(GOLD, 0.75, 1.5); }
      for (let n = 0; n < NAMES; n++) { const [x, y] = nameAt(n), k = cl(n1 - n), big = n === 41 || n === 55 || n === 66 || n === 75; if (n === 0) { one(x, y, JOSEPH, 6.4, 1, now); continue; } if (k < 0.05) { ell(x, y, 1.7, 1.7); fill(`rgba(${PALE},0.55)`); } else light(x, y, (big ? 5 : 2.9) * k, n === 41 ? KING : big ? HOLY : LAMP, k); }
      const [jx, jy] = nameAt(0); one(jx - 22, jy + 8, GOLD, 8, 1, now); rings(jx - 22, jy + 8, 1, GOLD, 3, 13, now);
      // 路上认得出的几个人：大卫的琴，亚伯拉罕的帐篷，挪亚的方舟，亚当的树
      const mark = (n, f, dy = -9) => { const [x, y] = nameAt(n), k = cl((n1 - n) / 2 + 0.5); fade(k, () => at(x, y + dy, 0, () => { haze(0, -10, 34, 26, 0.7); f(); })); };
      mark(41, () => { crown(0, 1, 0.75); at(22, 3, 0.1, () => { shape([[-7, -21], [-11, -8, -7, 0], [7, 0], [11, -8, 7, -21]]); ink(GOLD, 1, 2); seg(-9, -19, 9, -19, GOLD, 1, 1.8); for (const e of [-4, -1.3, 1.3, 4]) seg(e, -19, e, -1, HOLY, 0.9, 0.7); }); });
      mark(55, () => { shape([[-32, 0], [-28, -9, -20, -13], [-10, -11], [0, -17], [10, -11], [20, -13], [28, -9, 32, 0]]); g.closePath(); fill('#3a2c28'); ink('244,214,166', 1, 1.3); for (const e of [-20, 0, 20]) seg(e, e ? -16 : -20, e, 0, WOOD, 1, 1.4); for (const e of [-10, 10]) box(e - 5, -7, 10, 7, '#140e16', GOLD, 0.7, 0.8); for (const e of [-1, 1]) seg(e * 20, -14, e * 39, 1, STONE, 0.8, 0.8); });
      mark(66, () => { box(-25, -10, 50, 10, '#0b0f1a', GOLD, 1, 1.4); box(-25, -14, 50, 4, '#141b2e', GOLD, 0.8, 0.9); for (let n = 0; n < 9; n++) box(-22 + n * 5, -9, 3, 2, '#ffe29e'); for (let m = 0; m < 2; m++) { const q = []; for (let x = -34; x <= 34; x += 4) q.push([x, 2 + m * 3 + Math.sin(x * 0.3 + now * 1.4 + m) * 1.2]); path(q); ink(LAMP, 0.85, 1); } });
      if (p.top > 0.02) { const [ax, ay] = nameAt(75), q = p.top; descend(ax, ay + 6, q, now, HOLY, -160, 110); fade(q, () => at(ax + 34, ay + 8, 0, () => { shape([[-3, 0], [-1, -12, -3, -22], [3, -22], [1, -12, 4, 0]]); g.closePath(); fill('#4a4038'); ink(STONE, 0.9, 1); for (const [a, b, r] of [[-9, -28, 9], [9, -29, 9], [0, -38, 10]]) { ell(a, b, r, r * 0.85); fill('#2c4a4a'); ink('168,206,178', 0.95, 1); } for (const [a, b] of [[-9, -26], [8, -31], [0, -39], [2, -25]]) { ell(a, b, 1.8, 1.8); fill('#e08a4e'); } })); light(ax, ay, 6.4 * q, HOLY, q); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
