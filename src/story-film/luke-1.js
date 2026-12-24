// 《路加福音》第 1 章故事版的画面：写书的人、老祭司与哑巴、拿撒勒的姑娘、两个还没出生的孩子。
// 光的说法（全书一致）：耶稣 金，马利亚 淡粉，施洗约翰 橙，门徒 稍大的蓝白，众人 蓝白，法利赛人与文士 淡紫，希律与掌权的 紫加冠，兵丁与敌人 红。
// 这两章另加：撒迦利亚 青绿，以利沙伯 嫩绿，约瑟 天蓝。天使只有光，没有样子：一团暖白，四面有长短不一的细光。上帝只是从高处来的光。
// 后面几章共用的布景也在这里：lukeProps(K) 给出山村、房子、屋里、圣殿、殿里、柱廊、路、书卷……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';

export const MARY = '244,172,196', JOSEPH = '112,176,240', JOHN = '244,156,88', ZECH = '104,214,198', ELIZ = '196,230,146', KING = '184,140,236', FOE = '226,110,88', HOLY = '255,242,212', STONE = '222,204,170', WOOD = '196,150,100';
const RND = (() => { const r = seeded(4117); return Array.from({ length: 320 }, () => [r(), r(), r(), r()]); })();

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
  /** 路；起点或终点已经出了画面的，一直接到最边上（宽屏不断线） */
  const road = (P, w0, w1, a = 1) => { const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = P(t), w = lerp(w0, w1, t); A.push([x, y - w * 0.4]); B.push([x, y + w * 0.4]); } for (const D of [A, B]) { if (D[0][0] < 0) D.unshift([L - 20, D[0][1]]); if (D.at(-1)[0] > 400) D.push([R + 20, D.at(-1)[1]]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(78,72,88,${0.8 * a})`); path(A); ink(GOLD, 0.45 * a, 0.9); path(B); ink(GOLD, 0.6 * a, 1); };
  const tufts = (y0, deep, now, n = 70, c = '150,206,186') => { for (const [p, q, r] of RND.slice(0, n)) { const x = L + p * (R - L), y = y0 + q * deep, h = 4 + r * 5; for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.45 + Math.sin(now + x) * 0.8, y - h, c, 0.55, 0.8); } };
  /** 一个人 */
  const one = (x, y, c, r = 5, a = 1, now = 0) => light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), c, a);
  const rings = (x, y, a, c, n = 3, r0 = 11, now = 0) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  /** 说话：朝 dir 传出去的弧线 */
  const say = (x, y, dir, now, c, a = 1, reach = 34, r0 = 9, wide = 0.5) => { for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1, r = r0 + q * reach; g.beginPath(); for (let m = -8; m <= 8; m++) { const t = dir + (m / 8) * wide * (0.75 + 0.25 * Math.sin(n * 2 + 1)), w = r + Math.sin(m * 0.62 + n * 2 + now * 2) * (0.6 + r * 0.03); g.lineTo(x + Math.cos(t) * w, y + Math.sin(t) * w); } ink(c, 0.95 * Math.sin(Math.PI * q) * a, 1.5); } };
  /** 天使：没有样子，一团暖白的光，四面有长短不一的细光 */
  const angel = (x, y, now, a = 1, k = 1) => { if (a <= 0.01) return; haze(x, y, 150 * k, 130 * k, 0.85 * a); haze(x, y, 60 * k, 60 * k, 0.9 * a, HOLY); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU + 0.06, q = (n % 2 ? 26 : 38) + 5 * Math.sin(now * 1.3 + n * 2.1) + (n % 5) * 2; seg(x + Math.cos(t) * 17 * k, y + Math.sin(t) * 17 * k, x + Math.cos(t) * q * k, y + Math.sin(t) * q * k, HOLY, 0.75 * a, 1.1); } light(x, y, 10.5 * k, HOLY, a); };
  /** 怀着孩子的人：自己的光下面，一小点孩子的光，外面一道弧抱着 */
  const withChild = (x, y, c, child, now, grow = 1, r = 6, a = 1) => { one(x, y, c, r, a, now); if (grow > 0.02) { const k = r / 6; light(x + 1 * k, y + 13 * k, 2.8 * grow * k, child, a); g.beginPath(); g.arc(x + 1 * k, y + 12 * k, 8.5 * k * (0.7 + 0.3 * grow), -0.35, Math.PI + 0.35); ink(c, 0.95 * a, 1.3); } };
  /** 刚出生的孩子：裹在布里的一点光，(x, y) 是中间 */
  const swaddled = (x, y, k, c, now, a = 1) => fade(a, () => at(x, y, -0.1, () => { g.scale(k, k); haze(-10, 0, 60, 42, 0.9, c); shape([[-36, 7], [-20, 15, 14, 13], [36, 12, 42, 5], [40, 15, 20, 17], [-16, 20, -36, 7]]); g.closePath(); fill('#5a4a34'); ink('226,190,132', 0.9, 1);
    const B = () => { shape([[-14, -10], [2, -14, 20, -8], [36, -4, 38, 1], [37, 6, 20, 9], [2, 14, -14, 10], [-19, 0, -14, -10]]); g.closePath(); }; B(); fill('#d5cdb8'); ink('255,248,232', 1, 1.3); g.save(); B(); g.clip(); shape([[-14, 4], [8, 12, 38, 3], [38, 14], [-14, 14]]); g.closePath(); fill('rgba(120,100,80,0.35)'); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-8 + n * 12, -13); g.quadraticCurveTo(2 + n * 12, -1, -7 + n * 12, 13); ink('146,126,100', 0.95, 1.5); } g.restore();
    ell(-19, 0, 11, 11.5); fill('#efe8d6'); ink('255,248,232', 1, 1.2); light(-20, 0, 7.2 * (1 + 0.04 * Math.sin(now * 2.4)), c, 1); }));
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
  const VIL = [[-118, -2, 34, 22], [-72, -6, 30, 26], [-26, -4, 38, 22], [22, -5, 30, 27], [66, -3, 36, 21], [108, 0, 28, 20], [-88, -26, 32, 23], [-44, -30, 30, 20], [2, -31, 36, 24], [48, -28, 30, 22], [84, -22, 24, 18], [-54, -52, 32, 20], [-8, -57, 30, 24], [34, -53, 28, 19], [-24, -78, 28, 20], [12, -79, 26, 17]]; // [左右, 上下, 宽, 高]，越后面越高越远
  const village = (x, y, k, lit, now, seed = 0) => at(x, y, 0, () => {
    g.scale(k, k); const lw = Math.max(1, 0.62 / k); shape([[-190, 6], [-130, -8, -98, -44], [-50, -98, 2, -98], [56, -96, 92, -46], [120, -8, 190, 6]]); g.closePath(); fill('#17223f'); ink(PALE, 0.6, lw);
    for (let n = VIL.length - 1; n >= 0; n--) { const [q, b, w, h] = VIL[n], d = RND[n + 40][0], on = (d * 7 + seed) % 1 < lit; box(q - w / 2, b - h, w, h, n % 3 ? '#26345a' : '#1f2b4c', PALE, 0.55, lw * 0.8); seg(q - w / 2 - 2, b - h, q + w / 2 + 2, b - h, STONE, 0.95, lw * 1.5); for (const [e, u, hh] of n % 2 ? [[-w * 0.3, 7, 13], [w * 0.16, 6, 7]] : [[w * 0.1, 7, 13], [-w * 0.3, 6, 7]]) box(q + e, b - (hh > 9 ? hh : 16), u, hh, on ? `rgba(255,206,122,${0.85 + 0.12 * Math.sin(now * 1.4 + d * 20)})` : '#0a1022'); if (on) haze(q, b - 9, 22, 17, 0.55); }
  });
  /** 橄榄树 */
  const olive = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-5, 0], [-2, -12, -6, -22], [0, -18], [7, -26], [3, -12, 6, 0]]); g.closePath(); fill('#4a4038'); ink(STONE, 0.8, 1); for (const [a, b, r] of [[-12, -30, 11], [10, -33, 12], [-2, -42, 13]]) { ell(a + Math.sin(now * 0.8 + a) * 0.8, b, r, r * 0.78); fill('#2c4a4a'); ink('168,206,178', 0.85, 1); for (let n = 0; n < 5; n++) seg(a - 6 + n * 3, b - 3 + (n % 2) * 5, a - 3 + n * 3, b - 5 + (n % 2) * 5, '190,222,196', 0.5, 0.8); } });
  /** 一排柱子的长廊：柱脚在 y，高 h；x0..x1 */
  const colonnade = (x0, x1, y, h, gap = 34, a = 1) => { const w = gap * 0.24; box(x0, y - h, x1 - x0, h, `rgba(12,19,38,${0.9 * a})`); for (let x = x0 + gap / 2; x < x1; x += gap) { box(x - w / 2, y - h * 0.86, w, h * 0.8, '#39425f', STONE, 0.75 * a, 0.9); seg(x - w * 0.1, y - h * 0.82, x - w * 0.1, y - h * 0.1, STONE, 0.3 * a, 0.7); box(x - w * 0.85, y - h * 0.92, w * 1.7, h * 0.07, '#4a5170', STONE, 0.85 * a, 0.8); box(x - w * 0.75, y - h * 0.06, w * 1.5, h * 0.06, '#4a5170', STONE, 0.85 * a, 0.8); } box(x0, y - h * 1.06, x1 - x0, h * 0.14, '#333c5a', STONE, 0.95 * a, 1.2); };
  const crown = (x, y, k = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); path([[-9, 0], [-10, -9], [-5, -4], [0, -12], [5, -4], [10, -9], [9, 0]]); g.closePath(); fill(`rgba(120,86,30,${a})`); ink(GOLD, a, 1.4); });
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
  /** 从远处看的耶路撒冷：城墙、城门、一层层房子，圣殿在最高的台上。城门脚下的中间在 (x, y)，k=1 时宽 400、高约 190 */
  const jerusalem = (x, y, k, now, { lit = 1, gate = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -100, 230, 130, 0.7 * lit); shape([[-240, 2], [-190, -30, -130, -66], [130, -66], [190, -30, 240, 2]]); g.closePath(); fill('#17223f');
    box(-104, -84, 208, 40, '#2b3554', STONE, 0.95, 1.3); for (let q = -76; q < -46; q += 9) seg(-104, q, 104, q, STONE, 0.16, 0.5); colonnade(-102, -48, -83, 22, 13); colonnade(48, 102, -83, 22, 13); temple(0, -83, 0.56, now, { door: 0.5, glow: lit });
    for (let n = 0; n < 26; n++) { const [a, b, c, d] = RND[n + 250], q = -182 + n * 14.4, h = 17 + a * 13 + Math.max(0, 20 - Math.abs(q) * 0.13), w = 16 + b * 7, on = c < 0.7 * lit; box(q - w / 2, -30 - h, w, h + 4, n % 2 ? '#26345a' : '#1f2b4c', PALE, 0.55, 0.9); seg(q - w / 2 - 1.5, -30 - h, q + w / 2 + 1.5, -30 - h, STONE, 0.95, 1.5); box(q - 3, -24 - h, 5, 7, on ? `rgba(255,206,122,${0.85 + 0.12 * Math.sin(now * 1.3 + d * 20)})` : '#0a1022'); }
    box(-200, -34, 400, 36, '#2f3a5a', STONE, 1, 1.5); for (let q = -26, m = 0; q < 0; q += 8, m++) { seg(-200, q, 200, q, STONE, 0.18, 0.6); for (let e = -200 + (m % 2) * 9; e < 200; e += 18) seg(e, q, e, q + 8, STONE, 0.13, 0.5); } for (let e = -198; e < 196; e += 12) box(e, -40, 7, 6, '#2f3a5a', STONE, 0.9, 0.9);
    for (const e of [-200, -92, 92, 200]) { box(e - 13, -52, 26, 54, '#364264', STONE, 1, 1.3); for (const d of [-13, -3, 7]) box(e + d, -58, 6, 6, '#364264', STONE, 0.9, 0.9); box(e - 2, -42, 4, 8, '#0a1022', GOLD, 0.6, 0.7); }
    box(-24, -48, 48, 50, '#364264', STONE, 1, 1.4); box(-13, -32, 26, 34, '#0a1022'); { const q = g.createLinearGradient(0, -32, 0, 2); q.addColorStop(0, `rgba(196,140,76,${gate})`); q.addColorStop(1, `rgba(255,226,158,${gate})`); box(-13, -32, 26, 34, q, GOLD, 1, 1.6); }
  });
  /** 殿外献祭的大坛：石头砌的方坛，四角有角，上面有火 */
  const altar = (x, y, k, now, fire = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -44, 60, 50, 0.7 * fire); quad([[-34, 0], [-30, -30], [30, -30], [34, 0]], '#39425f', STONE, 1, 1.3); for (const q of [-10, -20]) seg(-33 - q * 0.1, q, 33 + q * 0.1, q, STONE, 0.4, 0.7); for (const e of [-1, 1]) { path([[e * 30, -30], [e * 33, -40], [e * 23, -30]]); g.closePath(); fill('#4a5170'); ink(STONE, 1, 1); } if (fire) for (let n = 0; n < 7; n++) { const e = -18 + n * 6, h = (14 + (n % 3) * 5) * fire * (1 + 0.15 * Math.sin(now * 7 + n * 2)); shape([[e - 4, -30], [e - 5, -30 - h * 0.5, e, -30 - h], [e + 5, -30 - h * 0.5, e + 4, -30]]); fill(n % 2 ? 'rgba(255,214,130,0.95)' : 'rgba(236,140,72,0.95)'); } });
  /** 一只展开的书卷，中间在 (x, y)。done 写到几成；字只是一道道短线 */
  const scroll = (x, y, w, h, done = 1, k = 1, cols = 4) => at(x, y, 0, () => { g.scale(k, k); box(-w / 2, -h / 2, w, h, '#cbb98f', '255,240,204', 1, 1.2); const rows = Math.max(3, Math.floor((h - 10) / 6)), cw = (w - 16) / cols, N = rows * cols; for (let n = 0; n < N; n++) { const c = Math.floor(n / rows), r = n % rows, q = cl(done * N - n); if (q <= 0) break; const x0 = w / 2 - 8 - c * cw, yy = -h / 2 + 8 + r * 6; for (let m = 0; m < 5; m++) { const a = m / 5, b = a + 0.12 + RND[(n * 5 + m) % 300][0] * 0.05; if (b < q) seg(x0 - cw * (1 - 0.12) + cw * 0.88 * a, yy, x0 - cw * 0.88 + cw * 0.88 * b, yy, '82,58,36', 0.95, 1.5); } } for (const e of [-1, 1]) { g.beginPath(); g.roundRect(e * (w / 2) - 5, -h / 2 - 5, 10, h + 10, 4); fill('#a88f60'); ink('255,240,204', 1, 1.2); for (const d of [-1, 1]) { g.beginPath(); g.roundRect(e * (w / 2) - 2.5, d * (h / 2 + 8) - 4, 5, 8, 2); fill('#6a4a2c'); ink(GOLD, 1, 0.9); } } });
  /** 卷起来的书卷 */
  const rolled = (x, y, k = 1, a = 0) => at(x, y, a, () => { g.scale(k, k); g.beginPath(); g.roundRect(-20, -5, 40, 10, 5); fill('#c0ab7c'); ink('255,240,204', 1, 1.1); ell(20, 0, 2.6, 5); fill('#e4d3a4'); ink('120,90,56', 1, 0.9); seg(-3, -5, -3, 5, FOE, 1, 1.8); });
  const loaf = (x, y, w = 8) => { ell(x, y, w, w * 0.48); fill('#b98a4c'); ink('250,222,168', 1, 1); for (const d of [-0.4, 0, 0.4]) seg(x + d * w - 1.4, y - w * 0.28, x + d * w + 1.4, y + w * 0.2, '250,222,168', 0.7, 0.8); };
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
  return { altar, angel, box, colonnade, crown, curve, day, fade, far, ground, haze, house, jerusalem, lamp, loaf, mat, olive, one, prints, quad, ring, rings, road, rolled, room, say, scroll, shape, swaddled, temple, tufts, village, withChild };
}

export const BEATS = [
  { at: '一位提阿非罗', set: 'desk', dur: 6.5, p: {} },
  { at: '已经有许多人动手', set: 'many', dur: 6.5, p: {} },
  { at: '从头仔细查考过了', set: 'order', dur: 7.5, p: {} },
  { at: '从希律作犹太王的时候', set: 'roster', dur: 6, p: {} },
  { at: '两个人在上帝面前都是义人', set: 'couple', dur: 6.5, p: {} },
  { at: '祭司照规矩抽签', set: 'lots', dur: 5.5, p: {} },
  { at: '所有的百姓都在外面祷告', set: 'court', dur: 7, p: { in: 1 } },
  { at: '就站在香坛的右边', set: 'holy', dur: 6, p: { angel: 1 } },
  { at: '因为你的祈求已经被听见了', set: 'holy', dur: 6.5, p: { angel: 1, news: 1, z: 1 } },
  { at: '淡酒烈酒他都不喝', set: 'great', dur: 6.5, p: {} },
  { at: '使许多以色列人回转', set: 'turn', dur: 7.5, p: {} },
  { at: '我凭什么知道这事', set: 'holy', dur: 5, p: { angel: 1, ask: 1, z: 1 } },
  { at: '你要变成哑巴', set: 'holy', dur: 6.5, p: { angel: 1, mute: 1, z: 1 } },
  { at: '百姓还在等撒迦利亚', set: 'court', dur: 6, p: { in: 1, wait: 1 } },
  { at: '一直向他们打手势', set: 'sign', dur: 7, p: {} },
  { at: '撒迦利亚回家去了', set: 'home', dur: 6, p: {} },
  { at: '躲在家里五个月', set: 'hide', dur: 8, p: {} },
  { at: '一座叫拿撒勒的城', set: 'naz', dur: 7, p: {} },
  { at: '主与你同在', set: 'mary', dur: 6, p: { angel: 1 } },
  { at: '十分慌乱', set: 'mary', dur: 5.5, p: { angel: 1, shake: 1 } },
  { at: '给他起名叫耶稣', set: 'mary', dur: 6, p: { angel: 1, son: 1, z: 1 } },
  { at: '祖先大卫的王位', set: 'throne', dur: 7, p: {} },
  { at: '怎么会有这事呢', set: 'mary', dur: 5.5, p: { angel: 1, how: 1, z: 1 } },
  { at: '至高者的能力要荫庇你', set: 'shade', dur: 6.5, p: {} },
  { at: '没有一件事是做不到的', set: 'kin', dur: 6.5, p: {} },
  { at: '我是主的婢女', set: 'mary', dur: 5.5, p: { angel: 1, yes: 1, z: 1 } },
  { at: '天使就离开她走了', set: 'mary', dur: 5, p: { angel: 0, yes: 1 } },
  { at: '急忙往山区去', set: 'trek', dur: 7, p: {} },
  { at: '一听见马利亚问安', set: 'greet', dur: 6, p: { near: 1 } },
  { at: '高声喊着说', set: 'greet', dur: 6, p: { near: 1, cry: 1 } },
  { at: '我的心尊主为大', set: 'song', dur: 7, p: {} },
  { at: '狂妄自大的人驱散', set: 'scatter', dur: 7, p: {} },
  { at: '从宝座上拉下来', set: 'topple', dur: 7, p: {} },
  { at: '饥饿的人饱得美物', set: 'feed', dur: 7, p: {} },
  { at: '怜悯亚伯拉罕和他的后代', set: 'fathers', dur: 7, p: {} },
  { at: '同住了大约三个月', set: 'trek', dur: 7, p: {}, back: 1 },
  { at: '和她一同欢喜', set: 'birth', dur: 6, p: {} },
  { at: '叫他撒迦利亚', set: 'birth', dur: 5.5, p: { name: 1 } },
  { at: '要叫他约翰', set: 'birth', dur: 5, p: { name: 1, no: 1 } },
  { at: '没有人叫这个名字', set: 'line', dur: 6, p: {} },
  { at: '要了一块写字板', set: 'tablet', dur: 7, p: {} },
  { at: '舌头也松开了', set: 'speak', dur: 6, p: {} },
  { at: '传遍了犹太的整个山区', set: 'spread', dur: 7, p: {} },
  { at: '一只拯救的角', set: 'horn', dur: 6.5, p: {} },
  { at: '脱离仇敌', set: 'free', dur: 7.5, p: {} },
  { at: '预备他的道路', set: 'way', dur: 7.5, p: {} },
  { at: '清晨的日光', set: 'dawn', dur: 8, p: {} },
  { at: '他住在荒野里', set: 'wild', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { court: { in: 0, wait: 0 }, holy: { angel: 0, news: 0, ask: 0, mute: 0, z: 0 }, mary: { angel: 0, shake: 0, son: 0, how: 0, yes: 0, z: 0 }, greet: { near: 0, cry: 0 }, birth: { name: 0, no: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const { altar, angel, box, colonnade, crown, curve, day, fade, far, ground, haze, house, lamp, loaf, mat, olive, one, prints, quad, rings, road, rolled, room, say, scroll, shape, swaddled, temple, tufts, village, withChild } = lukeProps(K);
  const folk = (x, y, a = 1, r = 2.9) => light(x, y, r, LAMP, a);
  /** 镜头推近：k 从 0 到 1，对准 (x, y)，放大到 z 倍；用完 g.restore() */
  const zoom = (k, x, y, z) => { const q = lerp(1, z, k); g.save(); g.translate(lerp(0, 200 - x * q, k), lerp(0, 150 - y * q, k)); g.scale(q, q); };
  /** 写字的桌子 */
  const table = (y) => { g.fillStyle = '#3a2c26'; g.fillRect(L, y, R - L, 400); seg(L, y, R, y, WOOD, 1, 2.2); for (let n = 1; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 20) pts.push([x, y + n * (5 + n * 0.8) + Math.sin(x * 0.02 + n * 2) * 1.6]); path(pts); ink(WOOD, 0.24, 0.8); } };
  /** 圣所里：两边墙、幔子、灯台、饼桌、香坛 */
  const sanctuary = (now) => {
    g.fillStyle = '#1b2140'; g.fillRect(L, -400, R - L, 1100);
    for (let x = L; x < R; x += 38) { seg(x, -100, x, 200, GOLD, 0.28, 0.9); for (let y = -60; y < 190; y += 52) { ell(x + 19, y, 6, 9); ink(GOLD, 0.2, 0.8); seg(x + 19, y - 14, x + 19, y + 14, GOLD, 0.16, 0.7); } } // 包金的板墙，刻着花
    for (const y of [-6, 200]) seg(L, y, R, y, GOLD, 0.9, 2);
    // 幔子
    box(104, 0, 192, 200, '#2f3a6c', GOLD, 0.9, 1.6); for (let n = 0; n < 11; n++) { g.beginPath(); g.rect(104, 10 + n * 18, 192, 5); fill(['#5e4488', '#8a3a4a', '#3c62a8'][n % 3]); } for (let n = 1; n < 16; n++) { const x = 104 + n * 12; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + Math.sin(now * 0.5 + n) * 1.4, 100, x, 200); ink(n % 2 ? '10,14,32' : PALE, n % 2 ? 0.5 : 0.22, n % 2 ? 2.4 : 0.9); }
    g.fillStyle = '#262a44'; g.fillRect(L, 200, R - L, 500); for (let n = 1; n < 8; n++) seg(L, 200 + n * (6 + n), R, 200 + n * (6 + n), GOLD, 0.2, 0.7); for (let n = -14; n < 20; n++) seg(200 + n * 34, 200, 200 + n * 64, 300, GOLD, 0.18, 0.7);
    // 灯台：七盏灯，在左手边
    at(46, 218, 0, () => { haze(0, -84, 90, 60, 0.8); for (let n = 1; n < 4; n++) { ell(0, -72, n * 13, n * 13 + 6, 0, 0, Math.PI); ink(GOLD, 1, 2.6); } seg(0, -78, 0, -6, GOLD, 1, 3.4); quad([[-15, 0], [-9, -8], [9, -8], [15, 0]], '#8a6c38', GOLD, 1, 1.2); for (let n = -3; n <= 3; n++) { ell(n * 13, -74, 4.4, 2.6); fill('#8a6c38'); ink(GOLD, 1, 1); const h = 11 + Math.sin(now * 7 + n * 2); shape([[n * 13 - 2.6, -76], [n * 13 - 3, -80, n * 13, -76 - h], [n * 13 + 3, -80, n * 13 + 2.6, -76]]); fill('rgba(255,232,170,1)'); } });
    // 饼桌：两摞各六个饼，在右手边
    at(356, 216, 0, () => { for (const e of [-24, 24]) seg(e, -30, e, 0, GOLD, 1, 3); box(-32, -36, 64, 8, '#8a6c38', GOLD, 1, 1.3); for (const e of [-14, 14]) for (let n = 0; n < 6; n++) { ell(e, -40 - n * 5, 11, 3); fill('#b98a4c'); ink('250,222,168', 1, 0.9); } });
    // 香坛
    at(200, 226, 0, () => { box(-17, -50, 34, 50, '#8a6c38', GOLD, 1, 1.6); box(-21, -56, 42, 7, '#a5813f', GOLD, 1, 1.3); for (const e of [-1, 1]) { path([[e * 21, -56], [e * 22, -65], [e * 14, -56]]); g.closePath(); fill('#a5813f'); ink(GOLD, 1, 1.1); seg(e * 11, -44, e * 11, -6, GOLD, 0.5, 0.8); } haze(0, -58, 26, 14, 1, JOHN); for (let n = 0; n < 7; n++) { ell(-9 + n * 3, -58 - (n % 2) * 2, 2.6, 2); fill(n % 2 ? '#f0a050' : '#b8502e'); } });
    for (let n = 0; n < 6; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push([193 + n * 3 + Math.sin(q * 6 + now * 0.9 + n * 0.8) * (2 + q * 17), 166 - q * 150]); for (let m = 0; m < 20; m++) seg(...pts[m], ...pts[m + 1], '222,228,246', 0.62 * (1 - m / 21), 1.5); }
  };

  return {
    desk({ s, now }) {
      g.fillStyle = '#171f3a'; g.fillRect(L, -400, R - L, 1100); for (let n = -3; n < 6; n++) { const x = n * 130 + 14; box(x, 34, 104, 56, '#10172e', WOOD, 0.8, 1.3); for (let m = 0; m < 7; m++) { const e = x + 14 + (m % 4) * 24 + (m > 3 ? 12 : 0), y = 82 - (m > 3 ? 12 : 0); ell(e, y, 7, 7); fill('#8f7c54'); ink('240,220,170', 0.7, 0.9); ell(e, y, 3.4, 3.4); ink('90,66,40', 1, 0.9); } } // 架上一卷卷的书
      table(164); haze(90, 150, 190, 120, 0.7); lamp(52, 180, now, 1, 1.7); const d = lerp(0.12, 0.62, cl(s / 6.5)); scroll(212, 214, 226, 76, d, 1, 4);
      const rows = 11, N = rows * 4, q = d * N, c = Math.floor(q / rows), r = Math.floor(q % rows), cw = 210 / 4, x = 212 + 113 - 8 - c * cw - cw * 0.88 * (1 - (q % 1)), y = 214 - 38 + 8 + r * 6;
      seg(x, y, x + 26, y - 44, '226,206,150', 1, 3.2); seg(x, y, x + 5, y - 8, '60,40,28', 1, 2.4); light(x + 22, y - 36, 6.5, LAMP, 1); // 拿着芦苇笔的那个人
      at(356, 236, 0, () => { ell(0, 0, 15, 7); fill('#3a4462'); ink(STONE, 1, 1.2); ell(0, -3, 9, 3.4); fill('#05070e'); });
    },
    many({ s, now }) {
      sky(0.9); ground(150, '#17203c'); const cx = 200, cy = 88; haze(cx, cy, 120, 60, 0.9); for (let n = 0; n < 12; n++) { const [a, b] = RND[n]; folk(cx - 52 + n * 9.4, cy - 9 + b * 22, 1, 3.6); } // 亲眼看见的人
      const T = [[44, 176], [108, 214], [200, 232], [292, 214], [356, 176], [-50, 200], [450, 200]]; T.forEach(([x, y], n) => { const k = ramp(s, 0.2 + n * 0.3, 2 + n * 0.3), P = curve([cx + (x - cx) * 0.2, cy + 14], [cx + (x - cx) * 0.4, cy + 50], [x, y - 80], [x, y - 30]); const pts = []; for (let q = 0; q <= k + 0.001; q += 0.05) pts.push(P(q)); if (pts.length > 1) { path(pts); ink(GOLD, 0.65, 1.2); } for (let m = 0; m < 3; m++) { const q = (now * 0.3 + m / 3 + n * 0.13) % 1; if (q < k) { const [a, b] = P(q); light(a, b, 1.8, GOLD, 1); } } scroll(x, y, 66, 30, ramp(s, 1.4 + n * 0.3, 6), 1, 3); one(x, y - 24, LAMP, 4.4, 1, now); });
    },
    order({ s, now }) {
      g.fillStyle = '#171f3a'; g.fillRect(L, -400, R - L, 1100); table(156); lamp(20, 172, now, 1, 1.5); haze(200, 190, 230, 100, 0.55);
      // 散着的一条条纸草，按先后排进同一卷书
      const w = 300; box(200 - w / 2, 186, w, 48, '#cbb98f', '255,240,204', 1, 1.3); for (const e of [-1, 1]) { g.beginPath(); g.roundRect(200 + e * (w / 2) - 6, 179, 12, 62, 5); fill('#a88f60'); ink('255,240,204', 1, 1.2); }
      for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 70], k = ramp(s, 0.6 + n * 0.55, 2.2 + n * 0.55), x = lerp(60 + ((n * 5) % 9) * 35, 336 - n * 34, k), y = lerp(66 + b * 62, 210, k) - Math.sin(Math.PI * k) * 14; at(x, y, (a - 0.5) * 2 * (1 - k), () => { quad([[-14, -16], [-8, -18], [-2, -16], [5, -18], [13, -16], [15, -6], [13, 4], [15, 15], [7, 17], [0, 15], [-7, 18], [-14, 15], [-12, 4], [-15, -5]], '#e2d2a6', '120,90,56', 0.8, 0.8); for (let m = 0; m < 4; m++) seg(-9, -10 + m * 6.4, 5 + RND[n * 4 + m][2] * 5, -10 + m * 6.4, '82,58,36', 1, 1.5); for (let m = 0; m <= n; m++) { ell(-10 + (m % 5) * 5, m > 4 ? 25 : 21.5, 1.5, 1.5); fill(`rgba(${FOE},${k})`); } }); }
      one(200, 262 - 6, LAMP, 6, 1, now);
    },
    roster({ s, now }) {
      day(0.4); far(150); ground(156, '#1a2340'); colonnade(L, 118, 160, 46); colonnade(282, R, 160, 46); temple(200, 166, 0.72, now, { glow: 0.8 });
      at(66, 116, 0, () => { box(-56, -44, 100, 46, '#2a2c50', STONE, 0.9, 1.2); box(-40, -66, 26, 68, '#2f3158', STONE, 0.9, 1.2); for (let e = -40; e < -16; e += 8) box(e, -71, 4.6, 5, '#2f3158', STONE, 0.9, 0.8); for (const e of [-6, 14, 32]) box(e - 4, -32, 8, 12, `rgba(${GOLD},0.75)`, GOLD, 0.7, 0.8); light(8, -58, 6, KING, 1); crown(8, -67, 0.9); }); // 希律在他的宫里
      // 二十四班祭司，亮着的是亚比雅那一班
      for (let n = 0; n < 24; n++) { const row = Math.floor(n / 8), x = 200 + ((n % 8) - 3.5) * (42 + row * 6), y = 190 + row * 27, me = n === 11, k = me ? ramp(s, 1.2, 3.2) : 0; if (me) { haze(x, y, 44 * k, 26 * k, 1, ZECH); ell(x, y, 21, 12.5); ink(ZECH, k, 1.4); } for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU + n, mine = me && m === 1; if (mine) continue; light(x + Math.cos(t) * 11, y + Math.sin(t) * 5.6, me ? 2.4 : 2, LAMP, me ? 1 : lerp(0.9, 0.5, ramp(s, 1.2, 3.2))); } if (me) light(x, y - 1, lerp(2.4, 5.4, k), ZECH, 1); }
    },
    couple({ s, now }) {
      room(now, { win: 326, view: () => { sky(1); village(326, 124, 0.24, 0.6, now); } }); lamp(72, 112, now, 1, 1.3); box(52, 118, 46, 6, '#5a4430', WOOD, 1, 1); jar(24, 214, 42, 0.95); jar(48, 218, 28, 0.9); haze(200, 200, 190, 80, 0.45);
      const k = ramp(s, 0.4, 2.6); mat(200, 250, 48); g.setLineDash([3.4, 3.6]); ell(200, 242, 17, 7.5); ink(LAMP, 0.95, 1.4); g.setLineDash([]); // 小小的铺位，一直空着
      for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.18 + n / 3) % 1); ell(200, 242, 17 + q * 20, 7.5 + q * 9); ink(LAMP, 0.35 * (1 - q) * k, 1); }
      one(134, 226, ZECH, 7.4, 1, now); one(266, 226, ELIZ, 7.4, 1, now); rings(134, 226, k, ZECH, 2, 13, now); rings(266, 226, k, ELIZ, 2, 13, now);
    },
    lots({ s, now }) {
      day(0.3); colonnade(L, R, 128, 66, 40); ground(130, '#1d2542'); const k = ramp(s, 2, 4), sh = 1 - ramp(s, 1.6, 2.2); haze(200, 210, 170, 70, 0.6);
      for (let n = 0; n < 22; n++) { const t = Math.PI * (0.98 + (n / 21) * 1.04), x = 200 + Math.cos(t) * 150, y = 204 + Math.sin(t) * 52; if (n === 15) continue; one(x, y, LAMP, 3.8, 1, now); } const zx = 200 + Math.cos(Math.PI * 1.723) * 150, zy = 204 + Math.sin(Math.PI * 1.723) * 52; one(zx, zy, ZECH, lerp(4.4, 6.4, k), 1, now); rings(zx, zy, k, ZECH, 3, 12, now);
      const w = Math.sin(s * 15) * 0.08 * sh; at(176, 232, w, () => { shape([[-44, -26], [-42, 8, 0, 10], [42, 8, 44, -26]]); g.closePath(); fill('#5a4030'); ink(GOLD, 1, 1.6); ell(0, -26, 44, 13); fill('#1a1420'); ink(GOLD, 1, 1.6); for (let n = 0; n < 17; n++) { const [a, b] = RND[n + 20], t = a * TAU, q = Math.sqrt(b) * 0.82; ell(Math.cos(t) * 42 * q, -27 + Math.sin(t) * 10 * q - Math.abs(Math.sin(s * 11 + n)) * 5 * sh, 5, 3.8); fill(n % 3 ? '#8a94b0' : '#6c7490'); ink(LAMP, 0.9, 0.8); } seg(-38, -8, 38, -8, GOLD, 0.5, 0.8); });
      const q = ramp(s, 2, 3.2), P = (t) => [lerp(186, 276, t), lerp(200, 248, t) - Math.sin(Math.PI * t) * 34], [px, py] = P(q); if (s > 1.9) { for (let n = 0; n < 9; n++) { const t = n / 9; if (t < q) { const [a, b] = P(t); ell(a, b, 1.7, 1.7); fill(`rgba(${ZECH},0.75)`); } } haze(px, py, 40 * k, 24 * k, k, ZECH); quad([[px - 11, py + 3], [px - 8, py - 7], [px + 3, py - 9], [px + 12, py - 3], [px + 10, py + 7], [px - 4, py + 8]], '#8a94b0', ZECH, 1, 2.2); seg(px - 4, py - 2, px + 4, py + 2, ZECH, 1, 1.8); seg(px + 4, py - 4, px - 1, py + 4, ZECH, 1, 1.8); }
    },
    court({ s, now, p }) {
      const w = p.wait; day(lerp(0.5, 0.22, w)); far(150); ground(156, '#1d2643'); colonnade(L, 96, 166, 58); colonnade(304, R, 166, 58); temple(200, 186, 0.98, now, { door: lerp(0.15, 0.4, p.in) * (1 - w * 0.6), smoke: lerp(1, 0.25, w), glow: 0.9 });
      altar(96, 214, 0.62, now, lerp(1, 0.55, w)); const t = ramp(s, 0.2, 4); if (w < 0.05) { const x = 200, y = lerp(214, 160, t); if (t < 0.99) one(x, y, ZECH, lerp(5.6, 3.6, t), 1 - ramp(s, 3.4, 4), now); }
      for (let n = 0; n < 56; n++) { const [a, b, c, d] = RND[n + 100], x = 200 + (a - 0.5) * 560, y = 214 + b * 58, r = 2.4 + b * 1.6, sway = w * Math.sin(now * (1 + c) + n) * 5; if (Math.abs(x - 96) < 28 && y < 222) continue; folk(x + sway, y, 0.95, r); if (w < 0.5 && n % 3 === 0) { const q = (now * 0.2 + c) % 1; seg(x, y - 8 - q * 22, x, y - 13 - q * 22, LAMP, 0.7 * Math.sin(Math.PI * q) * (1 - w * 2), 1.2); } if (w > 0.3 && n % 5 === 0) { const e = (n % 2 ? 1 : -1); say(x + sway, y, e > 0 ? 0 : Math.PI, now + c * 3, LAMP, (w - 0.3), 15, 6, 0.6); } } // 先是祷告往上升，后来互相嘀咕
    },
    holy({ s, now, p }) {
      zoom(p.z, lerp(214, 176, cl(p.ask + p.mute)), lerp(178, 206, cl(p.ask + p.mute)), 1 + 0.45 * p.news + 0.75 * p.ask + 1.35 * p.mute + 1e-3); sanctuary(now); const ax = 282, ay = 128, zx = lerp(158, 128, Math.max(p.mute * 0.6, p.angel * 0.3)), zy = 240; angel(ax, ay, now, p.angel, 1.15);
      if (p.angel > 0.4 && p.ask < 0.5) say(ax, ay, 2.42, now, HOLY, p.angel * (1 - p.ask) * 0.9, 80, 30, 0.35);
      if (p.news > 0.02) { const k = p.news, x = lerp(ax, 176, k), y = lerp(ay, 196, k); haze(x - 0, y, 44, 34, 0.9 * k, JOHN); light(x, y, 4.6 * k, JOHN, k); rings(x, y, k, JOHN, 2, 9, now); one(zx + 4, zy + 22, ELIZ, 0.1, 0); }
      if (p.ask > 0.02) say(zx, zy - 4, -0.62, now, ZECH, p.ask, 74, 13, 0.42);
      if (p.mute > 0.02) { const k = p.mute; for (let n = 0; n < 3; n++) { g.setLineDash([4, 6]); g.beginPath(); g.arc(zx, zy - 4, 22 + n * 11, -1.05, -0.2); ink(ZECH, k * (0.75 - n * 0.2), 1.5); g.setLineDash([]); } for (let n = 0; n < 14; n++) { const q = cl((s - 1 - n * 0.16) / 1.4), a = -1.05 + (n % 7) * 0.14, r = 22 + Math.floor(n / 7) * 14, x = zx + Math.cos(a) * r, y0 = zy - 4 + Math.sin(a) * r; ell(x, lerp(y0, zy + 14 + (n % 3) * 3, q * q), 1.7, 1.7); fill(`rgba(${ZECH},${k * 0.9 * (1 - q)})`); } ring(zx, zy - 4, 13, '20,30,50', k, 4); ring(zx, zy - 4, 13, ZECH, k, 1.3); }
      one(zx, zy - 4, ZECH, lerp(6.6, 7.4, p.news), lerp(1, 0.8, p.mute), now);
      if (p.angel > 0.3 && !p.news && !p.ask && !p.mute) for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU, k = 12 + Math.abs(Math.sin(now * 4 + n)) * 5; seg(zx + Math.cos(t) * 11, zy - 4 + Math.sin(t) * 11, zx + Math.cos(t) * k, zy - 4 + Math.sin(t) * k, ZECH, 0.8 * p.angel, 1.2); } g.restore();
    },
    great({ s, now }) {
      sky(1); ground(212, '#151e3a'); const k = ramp(s, 0.6, 4.4); haze(236, 150, 200, 170, 0.45 + 0.4 * k);
      // 从高处来的光，一点一点往下落，落到还没出生的那一点里
      for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n], q = (now * (0.1 + c * 0.08) + b) % 1, w = lerp(130, 26, q ** 0.8); light(236 + (a - 0.5) * 2 * w, lerp(-80, 150, q), 1.1 + c * 1.3, n % 3 ? HOLY : GOLD, ramp(s, 0, 1.6) * Math.sin(Math.PI * q)); }
      const r = lerp(4, 12, k); ell(236, 172, 44, 40); fill('rgba(196,230,146,0.10)'); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(236, 168, 42 + n * 6, 0.1 - n * 0.05, Math.PI - 0.1 + n * 0.05); ink(ELIZ, 0.95 - n * 0.28, 1.6); } one(236, 106 - 0, ELIZ, 9, 1, now); haze(236, 172, 60, 50, k, JOHN); light(236, 172, r, JOHN, 1);
      // 酒坛和酒杯：推在一边
      const d = ramp(s, 1.2, 3.4), x = lerp(108, 62, d); fade(lerp(1, 0.62, d), () => { jar(x, 236, 62, 1); jar(x - 40, 240, 46, 1); at(x + 36, 238, 0, () => { shape([[-11, -20], [-11, -3, -5, 0], [5, 0], [11, -3, 11, -20]]); g.closePath(); fill('#6a4632'); ink(GOLD, 1, 1.3); ell(0, -20, 11, 3.4); fill('#a03c50'); ink(GOLD, 1, 1.1); }); }); for (let n = 0; n < 5; n++) seg(x + 52 + n * 6, 232 + (n % 2) * 6, x + 58 + n * 6, 232 + (n % 2) * 6, PALE, 0.5 * d, 1.2);
    },
    turn({ s, now }) {
      sky(0.95); { const q = g.createRadialGradient(410, 130, 5, 410, 130, 330); q.addColorStop(0, 'rgba(255,226,158,0.75)'); q.addColorStop(0.4, 'rgba(231,191,106,0.26)'); q.addColorStop(1, 'rgba(231,191,106,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } far(166, 0.7); ground(172, '#17203c'); const P = curve([-60, 270], [150, 262], [250, 212], [420, 172]); road(P, 40, 8); tufts(186, 80, now, 40);
      // 众人本来往左边走；约翰走在前面，他们一个个掉头跟上
      const t = 0.5 + 0.3 * ramp(s, 1, 7), [jx, jy] = P(t); for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 30], k = ramp(s, 1.4 + n * 0.13, 3.4 + n * 0.13), [x1, y1] = P(0.14 + (n / 20) * (t - 0.24)), x0 = lerp(40, 300, a), out = Math.sin(Math.PI * k) * 26, x = lerp(x0 - s * 6 * (1 - k), x1, k) - out * 0.6, y = lerp(198 + b * 66, y1 + (c - 0.5) * 16, k); const dir = k < 0.5 ? 1 : -1; for (let m = 1; m < 4; m++) { ell(x + dir * m * 8, y + 5 + (m % 2) * 2.4, 2, 1.2); fill(`rgba(${LAMP},${0.7 - m * 0.16})`); } folk(x, y, 1, n % 3 ? 3.4 : 2.2); }
      prints(P, t, JOHN, 1.2, 0.035, 0.42); one(jx, jy - 5, JOHN, 6.6, 1, now); rings(jx, jy - 5, 0.8, JOHN, 2, 12, now);
      // 父亲和孩子靠到一起
      for (const [x, y, n] of [[84, 238, 0], [330, 246, 1]]) { const k = ramp(s, 3, 6), d = lerp(26, 6.5, k); haze(x, y, 40 * k, 24 * k, k); one(x - d, y, LAMP, 5.2, 1, now); one(x + d, y + 3, LAMP, 2.8, 1, now); g.beginPath(); g.arc(x, y + 1, 17, 0.3, Math.PI - 0.3); ink(GOLD, k, 1.4); }
    },
    sign({ s, now }) {
      day(0.35); g.fillStyle = '#2b3554'; g.fillRect(L, -400, R - L, 600); for (let q = -70, m = 0; q < 180; q += 19, m++) { seg(L, q, R, q, STONE, 0.16, 0.7); for (let e = L + (m % 2) * 20; e < R; e += 40) seg(e, q, e, q + 19, STONE, 0.12, 0.7); }
      for (const e of [60, 340, -80, 480]) { box(e - 15, -120, 30, 298, '#46506e', STONE, 0.95, 1.4); for (const d of [-6, 1, 7]) seg(e + d, -120, e + d, 172, STONE, 0.3, 0.8); box(e - 20, 166, 40, 12, '#59607c', STONE, 0.95, 1.1); }
      { const q = g.createLinearGradient(0, 20, 0, 178); q.addColorStop(0, '#8a6844'); q.addColorStop(1, '#f2cf8c'); box(146, 14, 108, 164, q, GOLD, 1, 3); } box(134, 0, 132, 14, '#8a6c38', GOLD, 1, 1.5); for (const e of [148, 230]) { box(e, 16, 22, 162, '#34406e', PALE, 0.4, 0.8); for (let m = 0; m < 9; m++) { g.beginPath(); g.rect(e, 24 + m * 17, 22, 5); fill(['#6a4a8e', '#8e3a48', '#3a5a9a'][m % 3]); } }
      for (let n = 0; n < 6; n++) box(L, 178 + n * 9, R - L, 9.4, n % 2 ? '#323b58' : '#3a4462', STONE, 0.6, 0.9);
      const x = 200, y = lerp(150, 172, ramp(s, 0, 1.6)); one(x, y, ZECH, 9.5, 1, now); ring(x, y, 16, '16,24,44', 1, 4); ring(x, y, 16, ZECH, 1, 1.3); // 出不来声音
      // 两只手一下一下比划：两点小光拖着尾巴
      const H = (e, t) => { const q = t * 2.4 + (e > 0 ? 1.1 : 0); return [x + e * (62 + 22 * Math.sin(q * 0.5)), y - 26 + 26 * Math.sin(q)]; }; for (const e of [-1, 1]) { for (let m = 9; m >= 1; m--) { const [a, b] = H(e, now + 4 - m * 0.13); ell(a, b, 3.4 - m * 0.28, 3.4 - m * 0.28); fill(`rgba(${ZECH},${0.75 - m * 0.07})`); } const [a, b] = H(e, now + 4); light(a, b, 5, ZECH, 1); for (const d of [0, 6]) { g.beginPath(); g.arc(a - e * 4, b, 12 + d, e > 0 ? -0.7 : Math.PI - 0.7, e > 0 ? 0.7 : Math.PI + 0.7); ink('214,250,244', 0.9 - d * 0.07, 1.6); } }
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 60], fx = 200 + ((n + 0.5) / 34 - 0.5) * 520 + (a - 0.5) * 16, fy = 234 + b * 34; folk(fx, fy, 1, 3 + b * 1.6); const k = ramp(s, 3 + c * 1.6, 4.6 + c * 1.6); ring(fx, fy, 7 + b * 2, GOLD, 0.75 * k, 1.1); } // 众人明白了
    },
    home({ s, now }) {
      day(0.6); far(140, 0.9); ground(146, '#1c2542'); village(30, 168, 0.5, 0.4, now); tufts(164, 100, now); const P = curve([-30, 268], [90, 276], [170, 212], [286, 214]); road(P, 28, 16); olive(100, 196, 0.9, now); olive(370, 268, 1.1, now); house(326, 212, 1.15, now, { stair: 1 }); const t = ramp(s, 0, 5.6) * 0.86, [x, y] = P(t); prints(P, t, ZECH, 1.15); one(x, y - 6, ZECH, 6.2, 1, now); ring(x, y - 6, 11, ZECH, 0.8, 1.1); one(320, 222, ELIZ, 6.2, 1, now); rings(320, 222, ramp(s, 3, 5), ELIZ, 2, 11, now);
    },
    hide({ s, now }) {
      // 门帘放下了；窗外的月亮圆了缺、缺了圆，一共五回
      const T = cl(s / 7.4) * 5, ph = T % 1, full = 0.5 - 0.5 * Math.cos(ph * TAU), last = T >= 4.98; room(now, { win: 84, view: () => { sky(1); const x = 84, y = 97, r = 14, f = last ? 0 : full; haze(x, y, 30, 30, 0.3 + f * 0.5); ell(x, y, r, r); fill('#2a3350'); ink(PALE, 0.7, 0.8); g.save(); ell(x, y, r, r); g.clip(); if (last) { ell(x, y, r, r); fill('#e9d7a6'); ell(x - 8, y, r, r); fill('#2a3350'); } else { ell(x + (ph < 0.5 ? -1 : 1) * 2 * r * f, y, r, r); ell(x, y, r, r); fill('#e9d7a6'); ell(x + (ph < 0.5 ? -1 : 1) * 2.1 * r * f, y, r, r); fill('#2a3350'); } g.restore(); }, door: 322 });
      for (let n = 0; n < 5; n++) { const e = 300 + n * 11; shape([[e, 115], [e + 10, 115], [e + 9 + Math.sin(now * 0.8 + n) * 1.5, 160, e + 10, 204], [e, 204], [e - 1, 160, e, 115]]); g.closePath(); fill(n % 2 ? '#5a3a52' : '#6a4660'); ink('226,180,210', 0.7, 0.9); } // 门帘
      for (let n = 0; n < 5; n++) { const k = ramp(T, n + 0.75, n + 1); seg(52 + n * 13, 150, 50 + n * 13, lerp(150, 172, k), STONE, k > 0 ? 1 : 0, 2.4); } // 墙上一道一道的记号
      haze(200, 214, 130, 60, 0.7); lamp(250, 196, now, 1, 1.1); mat(196, 252, 62); withChild(196, 214, ELIZ, JOHN, now, cl(T / 5) * 1.25 + 0.12, 9); rings(196, 214, 0.5 + 0.5 * cl(T / 5), ELIZ, 2, 30, now);
    },
    naz({ s, now }) {
      sky(1); far(186, 0.8); ground(192, '#151f3a'); village(200, 208, 1.12, 0.3, now, 0.4); olive(30, 232, 1.1, now); olive(376, 238, 1.2, now); olive(62, 250, 0.9, now); const k = ramp(s, 0.2, 4.6), x = lerp(320, 176, k), y = lerp(-40, 148, k);
      for (let m = 0; m < 26; m++) { const q = cl(k - m * 0.02), a = lerp(320, 176, q), b = lerp(-40, 148, q); ell(a, b, 3.4 - m * 0.12, 3.4 - m * 0.12); fill(`rgba(${HOLY},${0.4 - m * 0.015})`); } angel(x, y, now, 1, lerp(0.5, 0.72, k));
      const hx = 176, hy = 212; house(hx, 226, 0.8, now, { lit: 1, stair: 1, c: '#2c3a5e' }); one(hx, 236, MARY, 5.6, 1, now); rings(hx, 236, ramp(s, 3.4, 5.4), MARY, 2, 10, now); house(292, 232, 0.62, now, { lit: 0.7 }); one(292, 240, JOSEPH, 4.6, 1, now); g.setLineDash([1.6, 5]); g.beginPath(); g.moveTo(hx + 14, 240); g.quadraticCurveTo(236, 256, 282, 243); ink(GOLD, 0.8, 1.4); g.setLineDash([]); // 已经许配
    },
    mary({ s, now, p }) {
      const A = p.angel; zoom(p.z, lerp(lerp(190, 128, p.how), 170, p.yes), lerp(lerp(196, 164, p.how), 216, p.yes), 1 + 0.5 * p.son + 0.45 * p.how + 0.6 * p.yes + 1e-3); room(now, { door: 322, open: 0.12 + 0.88 * A, win: p.how > 0.01 || p.yes > 0.01 ? 84 : 84, view: () => { sky(1); at(84, 122, 0, () => house(0, 0, 0.46, now, { lit: 0.5 + 0.5 * p.how, stair: 0 })); light(84, 119, lerp(1.4, 3.2, p.how), JOSEPH, p.how); } });
      jar(24, 214, 46, 0.95); jar(52, 218, 32, 0.9); at(238, 218, 0, () => { ell(0, 0, 22, 8); fill('#39425f'); ink(STONE, 1, 1.2); ell(0, -7, 15, 5.6); fill('#4a5170'); ink(STONE, 1, 1.2); seg(9, -9, 11, -20, WOOD, 1, 2.6); }); // 手磨
      mat(140, 256, 56); const ax = lerp(322, 296, A), ay = 142; angel(ax, ay, now, A, 1.05); if (A > 0.3 && p.how < 0.5 && p.yes < 0.5) say(ax, ay, 2.6, now, HOLY, A * 0.9, 84, 30, 0.33);
      const j = p.shake * (Math.sin(now * 9) * 2.2), x = lerp(150, 122, p.shake) + j, y = lerp(214, 234, p.yes); one(x, y, MARY, lerp(8, 8.6, p.yes), 1, now);
      if (p.shake > 0.02) for (let n = 0; n < 22; n++) { const [a, b] = RND[n + Math.floor(now * 3) % 40], t = (n / 22) * TAU + a * 0.4, r = 15 + b * 22; path([[x + Math.cos(t) * r, y + Math.sin(t) * r], [x + Math.cos(t + 0.16) * (r + 6), y + Math.sin(t + 0.16) * (r + 6)], [x + Math.cos(t + 0.3) * (r - 2), y + Math.sin(t + 0.3) * (r - 2)]]); ink(MARY, p.shake * (1 - b * 0.4), 1.5); } else rings(x, y, 0.4 + 0.6 * p.yes, MARY, 2, 15, now);
      if (p.son > 0.02) { const k = p.son, sx = lerp(ax, 212, k), sy = lerp(ay, 186, k); haze(sx, sy, 60 * k, 46 * k, k); light(sx, sy, 6 * k, GOLD, k); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; seg(sx + Math.cos(t) * 11, sy + Math.sin(t) * 11, sx + Math.cos(t) * (n % 2 ? 16 : 21), sy + Math.sin(t) * (n % 2 ? 16 : 21), GOLD, k, 1.3); } }
      if (p.how > 0.02) { say(x, y, -0.45, now, MARY, p.how, 60, 14, 0.45); box(60, 76, 48, 46, null, JOSEPH, p.how, 1.8); }
      if (p.yes > 0.02) { haze(x, y, 70, 40, 0.8 * p.yes, MARY); if (A > 0.5) say(x, y, -0.45, now, MARY, p.yes * A, 70, 14, 0.35); } g.restore();
    },
    throne({ s, now }) {
      sky(1); ground(222, '#161f3a'); const k = ramp(s, 0.4, 3); haze(200, 130, 190, 130, 0.35 + 0.6 * k);
      // 大卫的王位：石阶上的椅子，靠着他的琴
      for (let n = 0; n < 4; n++) box(200 - 92 + n * 13, 226 - n * 10, 184 - n * 26, 10.4, n % 2 ? '#39425f' : '#434c6a', STONE, 0.95, 1.1); box(168, 106, 64, 90, '#5a3a62', GOLD, 1, 1.8); box(176, 114, 48, 60, '#7a4a70', GOLD, 0.7, 1); for (const e of [164, 236]) { box(e - 5, 98, 10, 98, '#8a6c38', GOLD, 1, 1.3); ell(e, 96, 7, 7); fill('#a5813f'); ink(GOLD, 1, 1.2); } box(160, 166, 80, 12, '#8a6c38', GOLD, 1, 1.4); at(284, 224, 0.2, () => { g.beginPath(); g.moveTo(-14, -38); g.bezierCurveTo(-22, -18, -15, 0, 0, 2); g.bezierCurveTo(15, 0, 22, -18, 14, -38); ink(GOLD, 1, 3.2); seg(-17, -34, 17, -34, GOLD, 1, 2.6); for (let n = -3; n <= 3; n++) seg(n * 3.3, -34, n * 2.2, -2 - Math.abs(n), '255,244,214', 0.9, 0.8); });
      const y = lerp(10, 150, k); light(200, y, 11, GOLD, 1); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU; seg(200 + Math.cos(t) * 18, y + Math.sin(t) * 18, 200 + Math.cos(t) * (n % 2 ? 26 : 34), y + Math.sin(t) * (n % 2 ? 26 : 34), GOLD, 0.95 * k, 1.4); } crown(200, 90, 1.5, k);
      // 没有穷尽：一圈圈铺出去，走出画面
      for (let n = 0; n < 7; n++) { const q = (now * 0.13 + n / 7) % 1; ell(200, 230, 90 + q * 520, 9 + q * 60); ink(GOLD, 0.8 * (1 - q) * ramp(s, 2.6, 4.4), 1.4); } for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 120], x = L + a * (R - L), yy = 238 + b * 34; if (Math.abs(x - 200) < 100 && yy < 246) continue; const w = ramp(s, 2.4 + Math.abs(x - 200) / 160, 3.4 + Math.abs(x - 200) / 160); folk(x, yy, lerp(0.3, 1, w), 2.6 + b); }
    },
    shade({ s, now }) {
      room(now, {}); const k = ramp(s, 0.2, 4), x = 200, y = 214; mat(x, 252, 62); jar(40, 216, 44, 0.9);
      // 一层层的光，像云一样罩下来，把她拢在中间
      haze(x, lerp(40, 130, k), 230, lerp(110, 170, k), 1); for (let m = 0; m < 7; m++) { const top = lerp(-60, 60 + m * 17, k), w = 176 - m * 19, bot = lerp(40, 226 - m * 2, k); g.beginPath(); for (let n = 0; n <= 40; n++) { const t = Math.PI * (1 + n / 40), wob = Math.sin(t * 9 + now * 1.1 + m) * 3; g.lineTo(x + Math.cos(t) * (w + wob), lerp(bot, top, Math.sin((n / 40) * Math.PI)) + wob); } ink(m % 2 ? HOLY : GOLD, (0.3 + m * 0.09) * k * k, 1.6); }
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 10], q = (now * 0.12 + c) % 1, r = Math.sqrt(a) * 140; light(x + Math.cos(b * Math.PI + Math.PI) * r, lerp(30, 210, q), 1.3, HOLY, 0.9 * k * Math.sin(Math.PI * q)); }
      withChild(x, y - 4, MARY, GOLD, now, ramp(s, 3, 5.6) * 1.1, 9); 
    },
    kin({ s, now }) {
      sky(1); hills(150, L, R, 0.9); hills(176, L - 60, R + 90, 1); g.fillStyle = '#121c38'; g.fillRect(L, 175, R - L, 400); tufts(196, 70, now); olive(58, 226, 1.1, now); olive(22, 240, 0.9, now); const k = ramp(s, 1.4, 4.4);
      // 山区那一家：老了的以利沙伯，肚子里已经六个月
      at(238, 226, 0, () => { g.scale(1.9, 1.9); box(-54, -50, 108, 50, '#22304f', PALE, 0.95, 0.8); for (let q = -42, m = 0; q < 0; q += 8, m++) { seg(-54, q, 54, q, PALE, 0.16, 0.4); for (let e = -54 + (m % 2) * 9; e < 54; e += 18) seg(e, q, e, Math.min(0, q + 8), PALE, 0.13, 0.4); } for (let e = -48; e < 52; e += 12) { ell(e, -44, 2.2, 2.2); fill('#7a5a3a'); } seg(-57, -50, 57, -50, STONE, 1, 1.6); box(-38, -38, 76, 38, '#3a3040', GOLD, 1, 0.9); haze(0, -16, 46, 24, 1); }); // 剖开看见屋里
      withChild(238, 180, ELIZ, JOHN, now, 1.5, 11); rings(238, 184, k, JOHN, 3, 36, now); for (let n = 0; n < 6; n++) { const q = ramp(s, 0.6 + n * 0.45, 1.2 + n * 0.45); seg(180 + n * 9, 164, 179 + n * 9, lerp(164, 178, q), GOLD, q, 2); }
      const mx = 82, my = 262 - 18; one(mx, my, MARY, 6, 1, now); for (let n = 0; n < 9; n++) { const q = n / 8; if (q < k) light(lerp(mx + 14, 180, q), lerp(my - 2, 208, q), 1.7, GOLD, 0.95); }
    },
    trek({ s, now, B }) {
      const b = B.back; day(b ? 0.28 : 0.62); for (const [y, a, m] of [[128, 0.8, 0], [158, 0.9, 90], [186, 1, -70]]) { hills(y, L - 200 + m, R + 200 + m, a); g.fillStyle = '#141e3a'; g.fillRect(L, y - 0.5, R - L, 60); } ground(190, '#1a2340', 0.4); village(b ? 40 : 356, 150, 0.52, b ? 0.8 : 0.6, now, b ? 0.4 : 0); tufts(204, 66, now); olive(b ? 250 : 92, b ? 208 : 214, 0.9, now); olive(b ? 380 : 58, b ? 262 : 226, 1.1, now);
      const P = b ? curve([330, 256], [230, 280], [190, 190], [66, 154]) : curve([-10, 262], [130, 286], [214, 196], [330, 154]); road(P, 26, 6); const t = ramp(s, 0, b ? 7 : 5.6) * (b ? 0.6 : 0.9), [x, y] = P(t), k = lerp(1.05, 0.72, t); prints(P, t, MARY, k, b ? 0.036 : 0.05);
      if (b) { withChild(x, y - 14 * k, MARY, GOLD, now, 1, 6.4 * k); house(338, 238, 0.95, now, { stair: 0 }); one(322, 250, ELIZ, 5.4, 1, now); light(323, 262, 3.4, JOHN, 1); } else { withChild(x, y - 14 * k, MARY, GOLD, now, 0.7, 6.4 * k); for (let n = 0; n < 5; n++) seg(x - 13 - n * 4, y - 18 + n * 5, x - 27 - n * 5, y - 14 + n * 5, MARY, 0.75 * (1 - ramp(s, 5, 5.8)), 1.2); }
    },
    greet({ s, now, p }) {
      room(now, { door: 78, open: 0.8 }); jar(372, 214, 44, 0.95); jar(346, 220, 30, 0.9); lamp(330, 118, now, 1, 1.2); box(312, 124, 42, 6, '#5a4430', WOOD, 1, 1); const c = p.cry, mx = lerp(78, 132, p.near), y = 206, ex = lerp(300, 262, c * 0.5 + p.near * 0.3); haze(200, 214, 190, 80, 0.5 + 0.5 * c);
      if (c > 0.02) for (let n = 0; n < 6; n++) { const q = (now * 0.26 + n / 6) % 1; ring(ex, y, 26 + q * 190, n % 2 ? ELIZ : GOLD, 0.85 * (1 - q) * c, 1.6); } else say(mx, y, 0, now, MARY, ramp(s, 0.6, 1.6), 100, 15, 0.42);
      withChild(mx, y, MARY, GOLD, now, 0.8, 9); const h = ramp(s, 1.8, 2.8) * Math.abs(Math.sin(now * 4.2)) * 9 * (1 - c * 0.4); // 胎儿跳动
      one(ex, y, ELIZ, 9 + c * 2, 1, now); g.beginPath(); g.arc(ex, y + 21, 17, -0.4, Math.PI + 0.4); ink(ELIZ, 1, 1.6); haze(ex, y + 22 - h, 24, 20, 0.9, JOHN); light(ex, y + 26 - h, 5, JOHN, 1); for (const e of [-1, 1]) for (const d of [0, 5]) { g.beginPath(); g.arc(ex, y + 24, 23 + d, e > 0 ? -0.35 : Math.PI - 0.25, e > 0 ? 0.25 : Math.PI + 0.35); ink(JOHN, ramp(s, 1.8, 2.8) * (0.9 - d * 0.09), 1.5); }
    },
    song({ s, now }) {
      sky(1); ground(230, '#141d38'); const k = ramp(s, 0.4, 4), x = 200, y = 232; haze(200, lerp(-80, -10, k), 340, lerp(140, 240, k), 0.7 + 0.4 * k);
      for (let n = 0; n < 5; n++) { const r = lerp(120, 262 - n * 26, k); g.beginPath(); g.arc(200, -110, r, 0.18, Math.PI - 0.18); ink(n % 2 ? GOLD : HOLY, (0.85 - n * 0.13) * k, 2 - n * 0.2); } // 高处的光俯下来看顾
      for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 90], q = (now * (0.07 + c * 0.05) + b) % 1; light(x + (a - 0.5) * lerp(16, 190, q) + Math.sin(q * 7 + n) * 6, y - 14 - q * 150, lerp(3, 1.4, q), n % 4 ? MARY : GOLD, Math.sin(Math.PI * Math.min(1, q * 1.05)) * ramp(s, 0, 1.4)); } // 她的歌往上去
      withChild(x, y - 6, MARY, GOLD, now, 0.9, lerp(5, 8, k)); one(262, 236, ELIZ, 5.4, 0.95, now); light(263, 248, 3, JOHN, 1);
      for (let n = 0; n < 70; n++) { const u = n / 70, e = n % 2 ? 1 : -1, a = ramp(s, 2 + u * 3, 3 + u * 3), X = 200 + e * (96 + u * 420), Y = 250 - u * 16 + RND[n][1] * 14; folk(X, Y, a * lerp(1, 0.5, u), 2.6); } // 世世代代
    },
    scatter({ s, now }) {
      sky(0.95); ground(214, '#161f3a'); const k = ramp(s, 1, 4.4);
      // 膀臂：一道弧形的大光扫过去
      { const a0 = Math.PI * 1.02, a1 = Math.PI * lerp(1.08, 1.74, k), A = [], C = []; for (let n = 0; n <= 40; n++) { const t = lerp(a0, a1, n / 40), w = 2 + 24 * (n / 40) ** 1.6; A.push([196 + Math.cos(t) * (146 + w), 238 + Math.sin(t) * (146 + w)]); C.push([196 + Math.cos(t) * (146 - w * 0.6), 238 + Math.sin(t) * (146 - w * 0.6)]); } path([...A, ...[...C].reverse()]); g.closePath(); fill('rgba(255,226,158,0.42)'); path(A); ink(HOLY, 0.95, 1.8); path(C); ink(GOLD, 0.9, 1.3); const [hx, hy] = A.at(-1); haze(hx, hy, 90, 80, 1); for (let n = 0; n < 9; n++) { const t = a1 + 0.06 + (n % 3) * 0.09, r = 128 + n * 6; g.beginPath(); g.arc(196, 238, r, t, t + 0.13); ink(HOLY, 0.85 * k, 1.6); } }
      // 自高自大的：站得高、胀得大，扫过就散
      for (let n = 0; n < 7; n++) { const [a, b, c] = RND[n + 200], x0 = 122 + n * 27, y0 = 176 - (n % 3) * 20, q = ramp(s, 1.4 + n * 0.32, 3.6 + n * 0.32), x = lerp(x0, 306 + (n % 4) * 32 + a * 20, q), y = lerp(y0, 40 + n * 21 + b * 12, q); quad([[x0 - 13, 214], [x0 - 8, y0 + 14], [x0 + 8, y0 + 14], [x0 + 13, 214]], '#3a2c44', FOE, lerp(0.75, 0.3, q), 1); light(x, y, lerp(9, 4, q), FOE, 1); for (let m = 1; m < 7 && q > 0.03; m++) { ell(x - m * 7, y + m * 3.4, 1.6, 1.6); fill(`rgba(${FOE},${0.7 - m * 0.1})`); } }
      // 敬畏他的人：低低的，一代接一代，都在光里
      haze(150, 246, 230, 40, 0.9 * k + 0.2); for (let n = 0; n < 26; n++) { const x = -40 + n * 18, y = 246 + Math.sin(n * 1.7) * 9; folk(x, y, 1, 3.4); ring(x, y, 7, GOLD, 0.8 * k, 1); }
    },
    topple({ s, now }) {
      sky(1); ground(228, '#161f3a'); const k = ramp(s, 0.6, 3.2), u = ramp(s, 2.6, 6);
      for (let n = 0; n < 6; n++) box(110 + n * 15, 228 - (n + 1) * 14, 180 - n * 30, 14.4, n % 2 ? '#39425f' : '#434c6a', STONE, 0.95, 1.1);
      at(200, 144, 0, () => { haze(0, -20, 110, 80, 0.25 + u * 0.75); box(-19, -50, 38, 50, '#5a3a62', GOLD, 1, 1.6); for (const e of [-22, 22]) { box(e - 3, -56, 6, 56, '#8a6c38', GOLD, 1, 1.1); } box(-24, -18, 48, 7, '#8a6c38', GOLD, 1, 1.1); });
      // 掌权的滚下台阶，冠掉了
      const x = lerp(200, 336, k), st = cl(k * 1.02), y = lerp(118, 240, st) + Math.abs(Math.sin(k * 16)) * -9 * (1 - k); light(x, y, 8, KING, lerp(1, 0.7, k)); at(lerp(200, 292, k), lerp(106, 247, k) - Math.sin(Math.PI * k) * 34, k * 8.1, () => crown(0, 0, 1.8)); for (let n = 1; n < 6; n++) { const q = k - n * 0.05; if (q > 0 && k < 0.98) { ell(lerp(200, 336, q), lerp(118, 240, q), 3 - n * 0.4, 3 - n * 0.4); fill(`rgba(${KING},${0.6 - n * 0.1})`); } }
      // 卑微的一步步被抬上去
      for (let n = 0; n < 7; n++) { const q = ramp(u, n * 0.06, 0.62 + n * 0.06), top = n < 3 ? [180 + n * 20, 132] : [146 + (n - 3) * 36, [176, 162, 162, 176][n - 3]], x0 = 20 + n * 15, y0 = 252 + (n % 2) * 8; const X = lerp(x0, top[0], q), Y = lerp(y0, top[1], q); one(X, Y - 4, LAMP, lerp(3, 5.4, q), 1, now); ring(X, Y - 4, 10, GOLD, q, 1.2); } for (let n = 0; n < 5; n++) { const q = (now * 0.4 + n / 5) % 1; seg(66 + n * 12, 224 - q * 40, 66 + n * 12, 212 - q * 40, GOLD, Math.sin(Math.PI * q) * 0.9 * cl(1.2 - u) * ramp(s, 2, 3), 1.5); }
    },
    feed({ s, now }) {
      day(0.35); far(160, 0.7); ground(166, '#1b2340'); const k = ramp(s, 0.4, 4); haze(150, 214, 190, 70, 0.9 * k);
      // 左：一席好东西，饿的人围着。右：富足的人提着空袋子走开
      ell(146, 222, 92, 25); fill('#5a4a34'); ink('226,190,132', 1, 1.4); ell(146, 222, 82, 21); ink('226,190,132', 0.5, 0.8); const it = [[-54, 0], [-30, -8], [-8, 6], [18, -7], [44, 2], [-38, 9], [30, 9], [2, -11]]; it.forEach(([a, b], n) => { const q = ramp(s, 0.3 + n * 0.32, 1.7 + n * 0.32), y = lerp(110, 222 + b, q); fade(q, () => { if (n % 4 === 1) { ell(146 + a, y, 11, 4); fill('#7a4a30'); ink(GOLD, 1, 1); for (const [c, d] of [[-5, -4], [0, -6], [5, -4], [0, -2]]) { ell(146 + a + c, y + d, 3.4, 3.4); fill(d % 4 ? '#c0563e' : '#7a5aa0'); } } else if (n % 4 === 3) jar(146 + a, y + 5, 24, 1); else loaf(146 + a, y, 10); }); });
      for (let n = 0; n < 17; n++) { const t = (n / 17) * TAU, x = 146 + Math.cos(t) * 112, y = 224 + Math.sin(t) * 35; one(x, y, LAMP, lerp(2.4, 4.2, ramp(s, 1.6 + (n % 5) * 0.4, 4)), lerp(0.55, 1, k), now); }
      for (let n = 0; n < 3; n++) { const t = ramp(s, 1, 7), x = lerp(262, [318, 366, 338][n], t), y = [196, 220, 248][n]; for (let m = 1; m < 7; m++) { ell(x - m * 9, y + 9 + (m % 2) * 2.6, 2.2, 1.3); fill(`rgba(${KING},${(0.75 - m * 0.1) * t})`); } light(x, y, 6, KING, 0.95); at(x + 13, y + 5, 0, () => { const e = 1 - ramp(s, 0.4, 2.6), h = lerp(8, 20, e); shape([[-8, 2], [-11, -h * 0.4 + 2, -3, -h], [-6, -h - 5], [6, -h - 5], [3, -h], [11, -h * 0.4 + 2, 8, 2]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 1, 1.3); seg(-4, -h, 4, -h, GOLD, 1, 1.4); }); }
    },
    fathers({ s, now }) {
      sky(1); hills(142, L, R, 0.8); g.fillStyle = '#121c38'; g.fillRect(L, 141, R - L, 400); ground(150, '#17203c', 0.3); const P = curve([-40, 164], [130, 150], [330, 186], [212, 240]), k = ramp(s, 0.4, 5.4);
      // 帐篷：老祖宗亚伯拉罕住的
      for (const [x, y, q] of [[66, 164, 0.74], [10, 160, 0.5]]) at(x, y, 0, () => { g.scale(q, q); haze(0, -10, 80, 50, 0.7); shape([[-56, 0], [-34, -30, -24, -40], [-8, -34, 0, -48], [10, -34, 26, -40], [36, -28, 58, 0]]); g.closePath(); fill('#3a2f3a'); ink(STONE, 1, 1.8); path([[-10, 0], [0, -36], [12, 0]]); g.closePath(); fill(`rgba(${GOLD},0.75)`); ink(STONE, 0.9, 1.2); for (const e of [-24, 26]) seg(e, -40, e * 3, 2, STONE, 0.8, 0.9); for (const e of [-34, -20, 22, 38]) seg(e, -18, e * 1.16, 0, STONE, 0.35, 0.9); });
      const A = [84, 174]; one(A[0], A[1], '255,236,196', 8, 1, now); rings(...A, 1, '255,236,196', 2, 13, now); const Q = curve([92, 176], [220, 160], [420, 196], [214, 236]), N = 30; for (let n = 0; n < N; n++) { const q = (n + 1) / N; if (q > k) break; const [x, y] = Q(q); haze(x, y, 16, 12, 0.7); folk(x, y, 1, lerp(2.4, 4, q)); if (n) { const [a, b] = Q(q - 1 / N); seg(a, b, x, y, GOLD, 0.8, 1.2); } }
      withChild(196, 236, MARY, GOLD, now, 0.9, 8); one(150, 240, ELIZ, 6, 1, now); light(151, 252, 3.2, JOHN, 1); haze(180, 244, 100, 34, k); for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 230]; folk(230 + a * 420, 246 + b * 24, ramp(s, 5 + a * 1.4, 6 + a * 1.4) * 0.9, 2.4); }
    },
    birth({ s, now, p, B }) {
      room(now, { door: 42, open: 0.8 }); lamp(330, 118, now, 1, 1.2); box(312, 124, 42, 6, '#5a4430', WOOD, 1, 1); jar(376, 212, 44, 0.95); mat(214, 244, 62); haze(208, 220, 130, 60, 0.9, JOHN); swaddled(212, 224, 1.25, JOHN, now);
      one(282, 214, ELIZ, 8.4, 1, now); one(312, 236, ZECH, 7.4, 1, now); ring(312, 236, 13, '16,24,44', 1, 3.4); ring(312, 236, 13, ZECH, 1, 1.3);
      const first = !p.name && B.at.includes('欢喜'); for (let n = 0; n < 14; n++) { const t = Math.PI * (0.62 + (n / 13) * 0.86), k = first ? ramp(s, 0.4 + n * 0.17, 2.2 + n * 0.17) : 1, x = lerp(42, 196 + Math.cos(t) * 128, k), y = lerp(196, 224 - Math.sin(t) * 2 + Math.sin(t) * 38, k); one(x, y - (first ? Math.abs(Math.sin(now * 3 + n)) * 4 * k : 0), LAMP, 4, 1, now); if (p.name > 0.1 && n % 3 === 1) say(x, y, Math.atan2(214 - y, 206 - x), now + n, LAMP, p.name * (1 - p.no), 22, 7, 0.5); }
      // 照父亲的名字叫：父亲那边一串青光往孩子身上去；母亲开口，青光散了，孩子亮出自己的橙光
      if (p.name > 0.02) { const k = p.name * (1 - p.no); haze(206, 220, 76, 46, 1.3 * k, ZECH); for (let n = 0; n < 9; n++) { const q = (now * 0.22 + n / 9) % 1, u = 1 - q; light(u * u * 306 + 2 * u * q * 262 + q * q * 206, u * u * 246 + 2 * u * q * 284 + q * q * 230, 2.6, ZECH, k * Math.sin(Math.PI * q)); } for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; light(206 + Math.cos(t) * lerp(46, 96, p.no), 222 + Math.sin(t) * lerp(23, 52, p.no), 2.2, ZECH, p.name * (1 - p.no) * 0.9); } }
      if (p.no > 0.02) { say(274, 212, Math.PI * 1.06, now, ELIZ, p.no, 46, 14, 0.5); haze(206, 220, 110, 66, p.no, JOHN); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU, r = n % 2 ? 1.2 : 1.42; seg(206 + Math.cos(t) * 54, 222 + Math.sin(t) * 29, 206 + Math.cos(t) * 54 * r, 222 + Math.sin(t) * 29 * r, JOHN, p.no, 1.6); } }
    },
    line({ s, now }) {
      // 亲族一个个站出来，各有各的颜色；橙光挨个问过去，没有一个亮成橙的
      room(now, { door: 42, open: 0.7 }); mat(208, 254, 64); swaddled(212, 234, 1.25, JOHN, now); one(292, 236, ELIZ, 8, 1, now); one(322, 250, ZECH, 7, 1, now); const C = ['150,190,240', '214,180,240', LAMP, '240,226,160', '150,214,230', '226,190,200', '180,200,250', '236,236,220', '170,220,200'], N = C.length, T = cl(s / 5) * N;
      for (let n = 0; n < N; n++) { const x = 72 + n * 33, y = 182 - Math.sin((n / (N - 1)) * Math.PI) * 34, d = Math.max(0, 1 - Math.abs(T - n - 0.5) * 1.4); one(x, y, C[n], 6 + d * 1.6, 1, now); if (d > 0) { haze(x, y, 40 * d, 34 * d, d, JOHN); ring(x, y, 14, JOHN, d, 2); } } const q = Math.min(N - 1, Math.max(0, T - 0.5)), ox = 72 + q * 33, oy = 182 - Math.sin((q / (N - 1)) * Math.PI) * 34; if (T < N) for (let n = 0; n < 8; n++) light(lerp(200, ox, n / 8), lerp(222, oy, n / 8), 1.6, JOHN, 0.8);
    },
    tablet({ s, now }) {
      room(now, {}); g.fillStyle = 'rgba(8,12,26,0.45)'; g.fillRect(L, -400, R - L, 1100); haze(200, 140, 230, 140, 0.8); const k = cl((s - 0.8) / 5);
      // 写字板：木框里一层蜡，用尖笔划
      at(200, 134, -0.03, () => { for (const e of [-1, 1]) { quad([[e * 5, -58], [e * 112, -52], [e * 110, 56], [e * 5, 60]], '#6a4a2e', '240,196,136', 1, 2.2); quad([[e * 15, -46], [e * 101, -41], [e * 99, 45], [e * 15, 48]], '#7c5a26', GOLD, 0.8, 1.2); seg(e * 24, -56, e * 92, -53, '240,196,136', 0.4, 0.8); } for (const y of [-38, 0, 38]) { ell(0, y, 8, 5); ink('190,130,84', 1, 2.4); ell(-9, y, 1.8, 1.8); fill('#1a1210'); ell(9, y, 1.8, 1.8); fill('#1a1210'); }
        // 几笔划痕（不写成真的字）
        const M = [[88, -26, 74, -4], [74, -26, 84, -12], [62, -26, 62, -6], [62, -26, 50, -26], [38, -26, 28, -26], [28, -26, 26, -4], [88, 8, 76, 8], [76, 8, 76, 28], [62, 6, 62, 20], [50, 8, 36, 8], [36, 8, 34, 28], [50, 15, 49, 28], [-24, -26, -34, -6], [-40, -26, -28, -14], [-52, -26, -52, -6], [-64, -26, -78, -26], [-78, -26, -78, -6], [-26, 8, -26, 28], [-26, 8, -38, 9], [-52, 8, -66, 8], [-66, 8, -56, 28]], T = k * M.length; let tip = [88, -26]; M.forEach(([a, b, c, d], n) => { const q = cl(T - n); if (q <= 0) return; tip = [lerp(a, c, q), lerp(b, d, q)]; seg(a, b, ...tip, '46,26,14', 1, 3.4); seg(a + 1, b + 1.2, tip[0] + 1, tip[1] + 1.2, '255,226,170', 0.7, 1); }); const [x, y] = tip; if (k < 1 || true) { const px = k < 1 ? x : 84, py = k < 1 ? y : 62; seg(px, py, px + 26, py + 42, '226,206,170', 1, 3.6); seg(px, py, px + 4, py + 7, '255,248,226', 1, 2); light(px + 24, py + 40, 8, ZECH, 1); } });
      for (const [x, y] of [[40, 236], [66, 250], [98, 240], [130, 252], [290, 250], [322, 238], [350, 250], [376, 236]]) one(x, y, LAMP, 4.6, 1, now);
    },
    speak({ s, now }) {
      room(now, { door: 42, open: 0.7 }); const k = ramp(s, 0.5, 2), x = 214, y = 204; haze(x, y - 10, lerp(50, 220, k), lerp(40, 140, k), 1, ZECH); mat(300, 252, 50); swaddled(300, 234, 1, JOHN, now); one(336, 212, ELIZ, 7, 1, now);
      // 箍着的那一圈断开、掉下来；声音一圈圈出来，往上
      for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, q = ramp(s, 0.5, 2.4), r = lerp(14, 36, q), X = x + Math.cos(a) * r, Y = lerp(y + Math.sin(a) * r, 250 - Math.abs(Math.cos(a)) * 6, q * q); at(X, Y, a + q * 4, () => { g.beginPath(); g.arc(0, 0, 9, -0.3, 0.3); ink('150,190,196', 0.95, 2.6); }); }
      for (let n = 0; n < 6; n++) { const q = (now * 0.24 + n / 6) % 1; g.beginPath(); g.arc(x, y, 18 + q * 190, Math.PI * 1.12, Math.PI * 1.88); ink(n % 2 ? GOLD : ZECH, 0.95 * Math.sin(Math.PI * Math.sqrt(q)) * k, 1.9); } one(x, y, ZECH, lerp(7, 11, k), 1, now); for (let n = 0; n < 9; n++) { const t = Math.PI * (0.2 + (n / 8) * 0.62), X = 176 + Math.cos(t) * 128, Y = 216 + Math.sin(t) * 38; if (X < 252) one(X, Y, LAMP, 4.4, 1, now); }
    },
    spread({ s, now }) {
      sky(1); const T = [[62, 146, 0.4], [330, 142, 0.38], [196, 124, 0.32], [-60, 140, 0.4], [470, 140, 0.42], [110, 196, 0.5], [312, 200, 0.52], [-40, 214, 0.5], [450, 214, 0.5]]; const w = (x, y) => ramp(s, 0.8 + Math.hypot(x - 206, (y - 246) * 1.5) / 60, 1.8 + Math.hypot(x - 206, (y - 246) * 1.5) / 60);
      T.slice(0, 5).forEach(([x, y, k], n) => { hills(y + 4, x - 130, x + 130, 0.8); }); for (const [x, y, k] of T.slice(0, 5)) village(x, y, k, 0.05 + w(x, y), now, 0.2); g.fillStyle = '#121c38'; g.fillRect(L, 143, R - L, 400); hills(206, L, R, 1); g.fillStyle = '#121c38'; g.fillRect(L, 205, R - L, 400); for (const [x, y, k] of T.slice(5)) village(x, y, k, 0.05 + w(x, y), now, 0.6); tufts(222, 50, now, 40);
      for (const [x, y] of T) { const k = w(x, y), pts = []; for (let q = 0; q <= k; q += 0.05) pts.push([lerp(206, x, q), lerp(238, y - 6, q) - Math.sin(Math.PI * q) * 16]); if (pts.length > 1) { path(pts); ink(GOLD, 0.6, 1.1); } haze(x, y - 16, 70 * k, 36 * k, 0.8 * k); const q = (now * 0.25 + x * 0.01 + 3) % 1; if (k > 0.98) light(lerp(206, x, q), lerp(238, y - 6, q) - Math.sin(Math.PI * q) * 16, 2, LAMP, 1); }
      house(206, 246, 0.78, now); haze(206, 244, 60, 34, 1, JOHN); light(206, 243, 5, JOHN, 1); 
    },
    horn({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 3.6); ground(224, '#151e3a'); village(60, 226, 0.5, 0.7, now); village(350, 226, 0.5, 0.7, now, 0.3); haze(200, 120, 200, 150, 0.4 + 0.6 * k);
      // 一只角，从地上兴起来：底下粗，往上弯，有一道道的棱
      const N = 30, A = [], C = [], O = curve([168, 268], [146, 180], [168, 92], [272, 72]); const pts = Array.from({ length: N + 1 }, (_, n) => { const [x, y] = O(n / N); return [x, y + (1 - k) * 210]; }); pts.forEach(([x, y], n) => { const [a, b] = pts[Math.max(0, n - 1)], [c, d] = pts[Math.min(N, n + 1)], q = Math.hypot(c - a, d - b) || 1, w = 38 * (1 - n / N) ** 0.92 + 0.8; A.push([x - ((d - b) / q) * w, y + ((c - a) / q) * w]); C.push([x + ((d - b) / q) * w, y - ((c - a) / q) * w]); }); g.save(); g.beginPath(); g.rect(L, -400, R - L, 626); g.clip(); path([...A, ...[...C].reverse()]); g.closePath(); fill('#8f7444'); ink('255,232,176', 1, 2.2); for (let n = 3; n < 12; n += 1.5) { const m = Math.floor(n); g.beginPath(); g.moveTo(...A[m]); g.quadraticCurveTo(pts[m][0], pts[m][1] + 10, ...C[m]); ink('90,66,34', 0.9, 2); } for (const u of [-0.55, -0.15, 0.25, 0.6]) { path(pts.slice(2, 27).map(([x, y], n) => [x + (A[n + 2][0] - x) * u, y + (A[n + 2][1] - y) * u])); ink('255,232,176', 0.32, 1.1); } path([...A.slice(23), ...C.slice(23).reverse()]); g.closePath(); fill('rgba(50,34,22,0.75)'); g.restore(); seg(L, 226, R, 226, PALE, 0.6, 1);
      for (let n = 0; n < 24; n++) { const t = Math.PI * (1 + n / 23); seg(204 + Math.cos(t) * 122, 150 + Math.sin(t) * 122, 204 + Math.cos(t) * (n % 2 ? 138 : 152), 150 + Math.sin(t) * (n % 2 ? 138 : 152), GOLD, 0.9 * k, 1.5); } one(110, 250, ZECH, 7.4, 1, now); say(110, 250, -0.7, now, ZECH, 1, 44, 13, 0.45); light(146, 256, 3.8, JOHN, 1); for (let n = 0; n < 12; n++) folk(200 + n * 17 + RND[n][0] * 8, 246 + RND[n][1] * 20, 1, 3.2);
    },
    free({ s, now }) {
      sky(0.95); far(156, 0.7); ground(162, '#1a1f38'); const k = ramp(s, 1.2, 3.6), t = ramp(s, 2.4, 7), cx = 128, cy = 220;
      { const q = g.createRadialGradient(400, 176, 10, 400, 176, 260); q.addColorStop(0, `rgba(255,226,158,${0.8 * k})`); q.addColorStop(1, 'rgba(231,191,106,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); }
      // 仇敌：一圈红光，矛尖都朝里；一道光劈开一个口
      for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU, gap = Math.abs(((a + Math.PI) % TAU) - Math.PI) < 0.62, q = gap ? k : 0, r = 1 + q * 0.12 + k * 0.1, off = gap ? (a < Math.PI ? 1 : -1) * 26 * k : 0, x = cx + Math.cos(a) * 96 * r, y = cy + Math.sin(a) * 42 * r + off; light(x, y, 4.4, FOE, lerp(1, 0.55, k)); const f = lerp(1, -0.7, k); seg(x - Math.cos(a) * 4, y - 4, x - Math.cos(a) * 26 * f, y - 6 - Math.sin(a) * 12 * f, '236,170,150', 0.95, 1.5); path([[x - Math.cos(a) * 24 * f, y - 9 - Math.sin(a) * 11 * f], [x - Math.cos(a) * 32 * f, y - 6 - Math.sin(a) * 15 * f], [x - Math.cos(a) * 24 * f, y - 2 - Math.sin(a) * 11 * f]]); g.closePath(); fill(`rgba(236,170,150,1)`); }
      const P = curve([128, 222], [220, 230], [270, 216], [336, 196]); for (let n = 0; n < 18; n++) { const [a, b, c] = RND[n + 80], q = cl(t * 1.25 - n * 0.018), [x1, y1] = P(q), x = x1 + (a - 0.5) * lerp(70, 100, q), y = y1 + (b - 0.5) * lerp(34, 62, q); one(x, y, LAMP, lerp(2.8, 3.8, q), lerp(0.65, 1, q), now); if (q > 0.1 && q < 1.01) for (let m = 1; m < 4; m++) { ell(x - m * 8, y + 5 + (m % 2) * 2, 1.7, 1); fill(`rgba(${LAMP},${0.5 - m * 0.12})`); } } haze(cx, cy, 60, 26, 0.4 * (1 - t), FOE);
    },
    way({ s, now }) {
      day(0.55); far(146, 0.9); ground(152, '#1c2542'); tufts(170, 90, now, 60); const P = curve([20, 266], [150, 270], [220, 196], [420, 164]), t = 0.2 + 0.5 * cl(s / 7), [x, y] = P(t);
      // 他走在前面，石头让开，弯的地方变成路
      { const A = [[L, 268]], C = [[L, 300]]; for (let q = 0; q <= t + 0.02; q += 0.03) { const [a, b] = P(q), w = lerp(30, 9, q); A.push([a, b - w * 0.42]); C.push([a, b + w * 0.42]); } path([...A, ...[...C].reverse()]); g.closePath(); fill('rgba(150,120,80,0.75)'); path(A); ink(GOLD, 0.95, 1.3); path(C); ink(GOLD, 1, 1.5); }
      for (let n = 0; n < 26; n++) { const q = 0.06 + (n / 26) * 0.92, [a, b] = P(q), [u, v, w] = RND[n + 140], k = ramp(t, q - 0.09, q + 0.02), e = u < 0.5 ? -1 : 1, z = lerp(1, 0.45, q), X = a + (v - 0.5) * 20 * z, Y = b + lerp((w - 0.5) * 16 * z, e * (24 + w * 10) * z, k); quad([[X - 9 * z, Y + 4 * z], [X - 7 * z, Y - 5 * z], [X, Y - 9 * z], [X + 8 * z, Y - 4 * z], [X + 10 * z, Y + 4 * z]], '#4a5170', STONE, 0.95, 1); }
      prints(P, t, JOHN, 1.2, 0.03, 0.02); one(x, y - 6, JOHN, 7.4, 1, now); rings(x, y - 6, 0.9, JOHN, 2, 13, now); const [bx, by] = P(0.03); haze(bx + 6, by - 8, 90, 60, 1); light(bx + 10, by - 8, 7.6, GOLD, ramp(s, 1.6, 3.6)); // 主走在后面来
      for (let n = 0; n < 9; n++) { const [, b] = RND[n + 160], a = n / 8, q = 0.14 + a * (t - 0.24), [X, Y] = P(q), k = ramp(s, 2 + a * 3, 3.6 + a * 3), yy = lerp(Y + 40 + b * 8, Y + 19, k); if (yy < 272) { folk(X, yy, 1, 3); ring(X, yy, 6.5, GOLD, 0.8 * k, 1); } }
    },
    dawn({ s, now }) {
      const k = ramp(s, 0.6, 5.4); sky(1 - k * 0.7); K.dawn(k * 0.95); { const q = g.createRadialGradient(200, 128, 6, 200, 128, 250); q.addColorStop(0, `rgba(255,236,186,${0.95 * k})`); q.addColorStop(0.35, `rgba(240,184,104,${0.45 * k})`); q.addColorStop(1, 'rgba(231,170,96,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); }
      const y0 = lerp(178, 118, k); light(200, y0, 17, '255,226,158', k); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; seg(200 + Math.cos(t) * 24, y0 + Math.sin(t) * 24, 200 + Math.cos(t) * (n % 2 ? 34 : 44), y0 + Math.sin(t) * (n % 2 ? 34 : 44), '255,232,176', k * 0.95, 1.5); }
      // 两边是黑沉沉的深谷，人坐在里面
      const col = (a, b) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], k * 0.8))).join()})`; path([[L, 90], [-60, 96], [60, 120], [150, 172], [200, 178], [250, 172], [340, 118], [470, 92], [R, 86], [R, 400], [L, 400]]); g.closePath(); fill(col([9, 13, 28], [62, 58, 78])); ink(GOLD, 0.35 + 0.6 * k, 1.4); for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n + 60], x = L + a * (R - L), y = 130 + b * 130 + Math.max(0, 60 - Math.abs(x - 200) * 0.4); path([[x, y], [x + 10 + c * 14, y - 8 - c * 8], [x + 28 + c * 14, y + 3]]); ink(STONE, 0.1 + 0.22 * k, 0.9); }
      const P = curve([200, 178], [236, 206], [150, 226], [200, 300]); fade(k, () => { road(P, 7, 60); }); { for (const [e, m] of [[-1, 0], [1, 1]]) for (let n = 0; n < 13; n++) { const [a, b, c] = RND[n + 13 * m + 180], x = 200 + e * (46 + a * 170), y = 204 + b * 54, w = ramp(s, 2.4 + a * 2.4, 4 + a * 2.4); folk(x, y, lerp(0.22, 1, w), 3.6); ring(x, y, 7.4, GOLD, 0.8 * w, 1); } }
      const w = ramp(s, 3.8, 8); for (let n = 0; n < 7; n++) { const q = lerp(0.95, 0.35 + n * 0.08, w), [x, y] = P(q); if (y < 286) folk(x, y, k, lerp(2.6, 4.4, q)); }
    },
    wild({ s, now }) {
      sky(1); const k = cl(s / 7.4);
      // 荒野：一层层光秃的石山，一点光从小长到大
      for (const [y, a, c, m] of [[150, 46, '#1c2648', 0], [182, 34, '#202b4c', 3], [212, 20, '#263052', 5]]) { const pts = []; for (let x = L; x <= R; x += 14) { const n = Math.round((x - L) / 14); pts.push([x, y - a * (0.35 + 0.65 * Math.abs(Math.sin(n * 0.31 + m))) - RND[(n * 7 + m * 31) % 300][0] * a * 0.4]); } path([...pts, [R, 500], [L, 500]]); g.closePath(); fill(c); path(pts); ink(STONE, 0.75, 1.2); for (let n = 0; n < pts.length; n += 2) { const [x, q] = pts[n]; path([[x, q + 3], [x + 5, q + 13], [x + 1, q + 24]]); ink(STONE, 0.2, 0.8); } } ground(216, '#252b46', 0.3);
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = 226 + b * 44, z = 0.5 + c * 0.8; quad([[x - 9 * z, y + 4], [x - 6 * z, y - 5 * z], [x + 2 * z, y - 8 * z], [x + 9 * z, y - 2 * z], [x + 11 * z, y + 4]], '#39425f', STONE, 0.65, 0.9); } for (const [x, y] of [[70, 238], [330, 232], [352, 252], [-60, 240], [480, 246]]) for (let n = 0; n < 7; n++) { const t = Math.PI * (1.08 + n * 0.14); seg(x, y, x + Math.cos(t) * 14, y + Math.sin(t) * 15, '150,170,130', 0.9, 1.1); }
      const P = curve([20, 264], [140, 224], [190, 280], [286, 234]), [x, y] = P(k * 0.94); prints(P, k * 0.94, JOHN, lerp(0.8, 1.2, k), 0.035); const r = lerp(2.6, 9.5, k); haze(x, y - 8, 40 + 80 * k, 30 + 54 * k, 0.9, JOHN); light(x, y - 8, r, JOHN, 1); rings(x, y - 8, 0.4 + 0.6 * k, JOHN, 3, r + 7, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
