// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《路加福音》第 19 章故事版的画面：野无花果树上的税吏长、十锭银子、骑驴驹进耶路撒冷、为城哭、圣殿。
// 光的说法（全书一致）：耶稣 金，门徒 稍大的蓝白，众人与税吏 蓝白，法利赛人、文士、祭司长 淡紫，王 紫加冠，兵丁与仇敌 红。撒该是外面带一圈的蓝白。
// 比喻里：接受王位的贵族 紫（得了王位才有冠），仆人 蓝白，不要他作王的人 红。
// 第 20、21 章共用的布景也在这里：lukeProps(K)。圣殿、城、房子、柱廊和第 1 章画成同一个样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

export const KING = '184,140,236', FOE = '226,110,88', PHAR = '192,166,232', HOLY = '255,242,212', STONE = '222,204,170', WOOD = '196,150,100', LEAF = '150,206,186', GRAIN = '222,190,112';
export const RND = (() => { const r = seeded(4117); return Array.from({ length: 320 }, () => [r(), r(), r(), r()]); })();

export function lukeProps(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K;
  const { bird, ground, haze, ox, shape, sheep } = props(K);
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
  const say = (x, y, dir, now, c, a = 1, reach = 34, r0 = 9, wide = 0.5) => { for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1, r = r0 + q * reach; g.beginPath(); for (let m = -8; m <= 8; m++) { const t = dir + (m / 8) * wide * (0.75 + 0.25 * Math.sin(n * 2 + 1)), w = r + Math.sin(m * 0.62 + n * 2 + now * 2) * (0.6 + r * 0.03); g.lineTo(x + Math.cos(t) * w, y + Math.sin(t) * w); } ink(c, 0.95 * Math.sin(Math.PI * q) * a, 1.5); } };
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
  const scroll = (x, y, w, h, done = 1, k = 1, cols = 4) => at(x, y, 0, () => { g.scale(k, k); box(-w / 2, -h / 2, w, h, '#cbb98f', '255,240,204', 1, 1.2); const rows = Math.max(3, Math.floor((h - 10) / 6)), cw = (w - 16) / cols, N = rows * cols; for (let n = 0; n < N; n++) { const c = Math.floor(n / rows), r = n % rows, q = cl(done * N - n); if (q <= 0) break; const x0 = w / 2 - 8 - c * cw, yy = -h / 2 + 8 + r * 6; for (let m = 0; m < 5; m++) { const a = m / 5, b = a + 0.12 + RND[(n * 5 + m) % 300][0] * 0.05; if (b < q) seg(x0 - cw * (1 - 0.12) + cw * 0.88 * a, yy, x0 - cw * 0.88 + cw * 0.88 * b, yy, '82,58,36', 0.95, 1.5); } } for (const e of [-1, 1]) { g.beginPath(); g.roundRect(e * (w / 2) - 4.5, -h / 2 - 1.5, 9, h + 3, 4); fill('#a8946a'); ink('255,240,204', 1, 1.1); seg(e * (w / 2) - 1, -h / 2 + 2, e * (w / 2) - 1, h / 2 - 2, '90,66,40', 0.6, 0.8); } });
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
  /** 石头：n 决定样子，lit 亮起来多少 */
  const stone = (x, y, k, n = 0, lit = 0) => { const [a, b, c] = RND[(n * 7 + 11) % 300], w = (9 + a * 5) * k, h = (8 + b * 5) * k; quad([[x - w, y], [x - w * 0.8, y - h * 0.7], [x - w * 0.2, y - h], [x + w * (0.4 + c * 0.2), y - h * 0.86], [x + w, y - h * 0.3], [x + w * 0.9, y]], lit > 0.02 ? `rgb(${Math.round(lerp(52, 150, lit))},${Math.round(lerp(60, 128, lit))},${Math.round(lerp(88, 92, lit))})` : '#343c58', STONE, 0.85, 1); path([[x - w * 0.2, y - h], [x + w * 0.05, y - h * 0.5], [x - w * 0.1, y]]); ink(STONE, 0.35, 0.7); };
  /** 铜钱 */
  const coin = (x, y, r = 5, sq = 0.42, a = 1) => fade(a, () => { ell(x, y + r * 0.22, r, r * sq); fill('#7a5a2c'); ell(x, y, r, r * sq); fill('#c79a4e'); ink('255,230,170', 1, 0.9); ell(x, y, r * 0.6, r * 0.6 * sq); ink('122,88,42', 0.8, 0.8); });
  const purse = (x, y, k, full = 1) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(8, 22, full), w = lerp(15, 13, full); shape([[-w, 0], [-w * 1.1, -h * 0.7, -4, -h], [-7, -h - 6], [7, -h - 6], [4, -h], [w * 1.1, -h * 0.7, w, 0], [0, 3, -w, 0]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 1, 1.4); seg(-5, -h, 5, -h, GOLD, 1, 1.6); });
  /** 绵羊，头朝 dir，蹄在 y=0。画得省：身子一笔 */
  const lamb = (x, y, k, dir = 1, lost = 0) => at(x, y, 0, () => {
    g.scale(k * dir, k); g.beginPath(); for (const lx of [-11, -6, 7, 12]) { g.moveTo(lx, -12); g.lineTo(lx, 0); } ink(lost ? GOLD : LAMP, 1, 2.6);
    g.beginPath(); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, cx = Math.cos(a) * 13, cy = -20 + Math.sin(a) * 7.5; g.moveTo(cx + 6, cy); g.arc(cx, cy, 6, 0, TAU); } ink(lost ? '255,226,158' : '236,242,255', 1, 2.4); fill(lost ? '#e6cf98' : '#a9b8dc'); ell(0, -20, 13, 8); fill(lost ? '#e6cf98' : '#a9b8dc');
    ell(18, -24, 7, 5, 0.35); fill('#33456f'); ink(lost ? GOLD : LAMP, 1, 1.1); ell(12.5, -28, 4.4, 1.9, 2.7); fill('#33456f'); ink(lost ? GOLD : LAMP, 1, 0.9);
    if (k > 0.55) for (const [cx, cy] of [[-9, -23], [-1, -25], [6, -21], [-4, -17], [3, -15]]) { g.beginPath(); g.arc(cx, cy, 3, 0.2, 3.6); ink('90,108,156', 0.7, 0.9); }
  });
  const cup = (x, y, k = 1) => { shape([[x - 4 * k, y - 7 * k], [x - 4 * k, y, x, y], [x + 4 * k, y, x + 4 * k, y - 7 * k]]); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1); };
  /** 矮桌：圆的，上面有饼和杯 */
  const table = (x, y, w, a = 1, food = 1) => { g.save(); g.globalAlpha *= a; for (const e of [-0.7, 0.7]) seg(x + e * w, y, x + e * w, y + w * 0.26, PALE, 0.9, 2); ell(x, y + 3, w, w * 0.27); fill('#141d38'); ell(x, y, w, w * 0.27); fill('#2b3558'); ink(GOLD, 1, 1.4); ell(x, y, w * 0.86, w * 0.21); ink(GOLD, 0.35, 0.7); if (food) { for (const [dx, dy] of [[-0.5, -0.05], [-0.28, 0.06], [0.14, 0.08], [0.46, 0.01], [0.02, -0.09]]) loaf(x + dx * w, y + dy * w, w * 0.13); cup(x + w * 0.3, y - w * 0.05, w / 60); cup(x - w * 0.14, y - w * 0.06, w / 60); } g.restore(); };
  /** 驴驹：长耳朵，头朝右，蹄在 y=0。step 走到哪一步；cloak 背上搭了几件衣服 */
  const colt = (x, y, k, now, { step = 0, cloak = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const C = '#66637c', E = '232,226,236';
    for (const [lx, ph] of [[-22, 0], [-15, 2.4], [15, 1.2], [22, 3.6]]) { const w = Math.sin(step + ph) * 6; shape([[lx, -27], [lx + w * 0.3 - 1, -14], [lx + w, 0]]); ink(E, 1, 5.4); shape([[lx, -27], [lx + w * 0.3 - 1, -14], [lx + w, -2]]); ink('88,84,108', 1, 3); seg(lx + w - 1.4, -0.6, lx + w + 2, -0.6, '40,38,56', 1, 2.4); }
    shape([[-27, -40], [-37, -34, -35 + Math.sin(now * 1.6) * 2, -20]]); ink(E, 1, 1.8); ell(-35 + Math.sin(now * 1.6) * 2, -17, 2.4, 4.4); fill('#3a3850');
    for (const e of [0, 6]) at(33 + e, -64, -0.3 + e * 0.05 + Math.sin(now * 1.1 + e) * 0.05, () => { shape([[-3.6, 0], [-6, -13, 0, -25], [6, -13, 3.6, 0]]); g.closePath(); fill(e ? C : '#54526a'); ink(E, 1, 1.3); shape([[-1.2, -2], [-2.4, -12, 0, -19], [2.4, -12, 1.2, -2]]); fill('#a08a94'); });
    shape([[-28, -34], [-27, -47, -8, -45], [8, -43, 18, -48], [26, -56, 30, -65], [36, -71, 43, -66], [52, -58, 57, -53], [59, -46, 52, -45], [45, -46, 39, -50], [35, -38, 28, -30], [12, -21, -8, -24], [-25, -22, -28, -34]]); g.closePath(); fill(C); ink(E, 1, 1.6);
    shape([[50, -57], [57, -53], [59, -46, 52, -45], [47, -46, 46, -51]]); g.closePath(); fill('#d8d2dc'); ell(41, -60, 1.5, 1.5); fill('#1a1a2c'); ell(55, -50, 0.9, 1.1); fill('#3a3850');
    for (let n = 0; n < 7; n++) seg(16 + n * 2.2, -47 - n * 2.7, 12 + n * 2.2, -51 - n * 2.8, '40,38,56', 1, 1.8); seg(38, -68, 45, -52, WOOD, 1, 1.6); seg(36, -55, 48, -47, WOOD, 1, 1.4);
    if (cloak > 0.01) [['#8a4a4e', -20, 12, 0], ['#3f6a84', -11, 20, 4]].forEach(([c, a, b, d], n) => { const q = cl(cloak * 2 - n); if (q <= 0) return; g.save(); g.globalAlpha *= q; g.translate(0, (1 - q) * -26); shape([[a, -47], [(a + b) / 2, -44, b, -47], [b + 3, -30 + d, b + 1, -20 + d], [(a + b) / 2, -17 + d, a - 1, -20 + d], [a - 3, -32, a, -47]]); g.closePath(); fill(c); ink('255,226,170', 1, 1.2); seg(a - 1, -24 + d, b + 1, -24 + d, GOLD, 0.9, 1.2); g.restore(); });
  });
  /** 野无花果树：树干短而粗，枝子低低地伸开。front 0 只画后面，1 只画前面一点叶子（人藏在中间） */
  const sycamore = (x, y, k, now, front = 0) => at(x, y, 0, () => {
    g.scale(k, k); const blob = (a, b, r) => { const w = Math.sin(now * 0.7 + a) * 0.9; ell(a + w, b, r, r * 0.74); fill('#28504e'); ink('160,206,178', 0.9, 1.1); for (let n = 0; n < 7; n++) { const t = n * 2.4, q = r * 0.62 * Math.sqrt((n + 0.5) / 7); ell(a + w + Math.cos(t) * q, b + Math.sin(t) * q * 0.7, 2.6, 1.7, t); fill('rgba(170,214,184,0.55)'); } for (let n = 0; n < 2; n++) { ell(a + w - r * 0.4 + n * r * 0.7, b + r * 0.3, 1.9, 2.1); fill('#d08a5a'); } };
    if (front) { blob(-58, -66, 15); return; }
    for (const q of [[-44, -96, 22], [-12, -110, 25], [24, -108, 24], [54, -92, 21]]) blob(...q);
    shape([[-20, 0], [-8, -8, -9, -30], [-14, -46, -52, -56], [-54, -61], [-18, -57, -6, -48], [-6, -70, -22, -86], [-17, -88], [-2, -74, 3, -52], [12, -66, 46, -72], [48, -67], [20, -60, 11, -38], [8, -10, 22, 0]]); g.closePath(); fill('#5c4636'); ink(WOOD, 1, 1.5); for (const e of [-4, 1, 6]) { g.beginPath(); g.moveTo(e, -36); g.quadraticCurveTo(e - 1, -16, e + (e - 1) * 1.2, -3); ink(WOOD, 0.55, 0.9); }
    for (const q of [[-70, -76, 19], [70, -84, 17]]) blob(...q);
  });
  /** 王座：三级台阶，方的靠背。台阶脚下的中间在 (x, y) */
  const throne = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) box(-58 + n * 11, -8 * (n + 1), 116 - n * 22, 8, '#3a4362', STONE, 0.95, 1.1); box(-25, -74, 50, 50, '#4a2f5e', GOLD, 1, 1.8); for (let n = 0; n < 4; n++) seg(-25, -66 + n * 7, 25, -66 + n * 7, GOLD, 0.3, 0.8); box(-29, -80, 58, 7, '#7a5a30', GOLD, 1, 1.2); for (const e of [-25, 25]) { box(e - 3.5, -74, 7, 50, '#7a5a30', GOLD, 1, 1.1); box(e - 5 + (e < 0 ? 0 : -6), -46, 16, 6, '#7a5a30', GOLD, 1, 1.1); } box(-28, -44, 56, 14, '#6a4a86', GOLD, 0.9, 1.1); }));
  /** 一群人：在椭圆里撒开，不排整齐。from 从第几个随机数起 */
  const throng = (x, y, rx, ry, n, from, { c = LAMP, r = 2.7, a = 1, now = 0, hop = 0, gap = 1 } = {}) => { const P = []; for (let m = 0; P.length < n && m < 300; m++) { const [u, v, w, d] = RND[(from + m) % 320], t = u * TAU, q = Math.sqrt(v), X = x + Math.cos(t) * q * rx, Y = y + Math.sin(t) * q * ry; if (P.some(([e, f]) => Math.hypot(e - X, (f - Y) * 1.5) < 8.5 * gap)) continue; P.push([X, Y, w, d]); } for (const [X, Y, w, d] of P.sort((p, q) => p[1] - q[1])) light(X, Y - Math.abs(Math.sin(now * 3 + w * 9)) * hop, r * (0.85 + d * 0.35), c, a); };
  /** 带一圈的蓝白：这一段里说到名字的那个人 */
  const named = (x, y, r = 5, a = 1, c = LAMP) => { light(x, y, r, c, a); ring(x, y, r * 2, c, 0.85 * a, 1.2); };
  const king = (x, y, r, a, now, cr = 1) => { one(x, y, KING, r, a, now); if (cr > 0.01) crown(x, y - r * 1.5 - (1 - cr) * 26, r / 6.5, a * cr); };
  /** 殿前的祭坛，一缕烟往上 */
  const incense = (x, y, k, now, a = 1) => { for (let n = 0; n < 4; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.06) pts.push([x + (n - 1.5) * 4 + Math.sin(q * 6 + now * 0.9 + n) * (2 + q * 9), y - 40 * k - q * 84]); for (let m = 0; m < pts.length - 1; m++) seg(...pts[m], ...pts[m + 1], '214,222,244', 0.5 * a * (1 - m / pts.length), 1.4); } altar(x, y, k, now); };
  /** 圣殿的外院：柱廊、殿、石板地 */
  const court = (now, { k = 0.86, y = 176, light: lit = 0.45, glow = 0.8, x = 200, smoke = 0.6 } = {}) => { day(lit); far(y - 14); ground(y - 8, '#1f2846'); const h = 62 * k, w = 100 * k; colonnade(L, x - w, y - 4, h, 40 * k); colonnade(x + w, R, y - 4, h, 40 * k); temple(x, y, k, now, { glow, door: 0.3 }); if (smoke) incense(x - 84 * k, y + 5 * k, 0.55 * k, now, smoke); for (let n = -16; n < 24; n++) seg(x + n * 34, y, x + n * 70, 300, STONE, 0.12, 0.7); };
  /** 一块凿好的石头，左下角在 (x, y) */
  const block = (x, y, w, h, c = '#4a5270', a = 1, rot = 0) => fade(a, () => at(x + w / 2, y - h / 2, rot, () => { box(-w / 2, -h / 2, w, h, c, STONE, 1, 1.3); box(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, null, STONE, 0.35, 0.8); }));
  /** 羊圈的木栏 */
  const rail = (x0, x1, y, h = 16) => { for (const d of [0.35, 0.8]) seg(x0, y - h * d, x1, y - h * d, WOOD, 1, 1.8); for (let x = x0; x <= x1 + 1; x += 18) seg(x, y, x, y - h, WOOD, 1, 2.4); };
  /** 长矛：立着，尖朝上 */
  const spear = (x, y, h = 30, a = 1) => { seg(x, y, x, y - h, WOOD, a, 1.5); path([[x - 2.6, y - h], [x, y - h - 8], [x + 2.6, y - h]]); g.closePath(); fill(`rgba(222,226,240,${a})`); };
  /** 铺在地上的一件外衣 */
  const cloth = (x, y, w, c, a = 1) => fade(a, () => { shape([[x - w, y - w * 0.16], [x - w * 0.4, y - w * 0.36, x + w * 0.7, y - w * 0.3], [x + w * 1.05, y - w * 0.02], [x + w * 0.4, y + w * 0.3, x - w * 0.7, y + w * 0.24]]); g.closePath(); fill(c); ink('255,226,170', 0.95, 1.1); for (const d of [-0.5, 0.45]) seg(x + d * w - 2, y - w * 0.26, x + d * w, y + w * 0.22, '255,226,170', 0.8, 1.4); });
  return { altar, bird, block, box, cloth, coin, colonnade, colt, court, crown, cup, curve, day, fade, far, ground, haze, house, incense, jerusalem, king, lamb, lamp, loaf, mat, named, olive, one, ox, prints, purse, quad, rail, rings, road, room, say, scroll, shape, sheep, spear, stone, sycamore, table, temple, throne, throng, tufts, village };
}

export const BEATS = [
  { at: '耶稣进了耶利哥', set: 'jericho', dur: 6, p: {} },
  { at: '管着一批税吏', set: 'tax', dur: 7, p: {} },
  { at: '爬上了一棵野无花果树', set: 'tree', dur: 7.5, p: { climb: 1 }, climb: 1 },
  { at: '撒该，快下来', set: 'tree', dur: 6.5, p: { climb: 1, near: 1, jes: 1 }, come: 1 },
  { at: '高高兴兴地接待', set: 'host', dur: 6, p: {} },
  { at: '纷纷埋怨', set: 'grumble', dur: 5.5, p: {} },
  { at: '一半分给穷人', set: 'half', dur: 8, p: {} },
  { at: '今天救恩到了这一家', set: 'saved', dur: 6.5, p: {} },
  { at: '犹太人的始祖', set: 'line', dur: 7, p: {} },
  { at: '上帝的国马上就要显现', set: 'expect', dur: 6.5, p: {} },
  { at: '交给他们十锭银子', set: 'minas', dur: 7, p: {} },
  { at: '大约是一百天的工钱', set: 'hundred', dur: 8, p: {} },
  { at: '派使者跟在他后面', set: 'envoy', dur: 7, p: {} },
  { at: '接受了王位，回来了', set: 'back', dur: 7, p: {} },
  { at: '已经赚了十锭', set: 'gain', dur: 6.5, p: {} },
  { at: '去掌管十座城', set: 'cities', dur: 7, p: {} },
  { at: '你的一锭银子赚了五锭', set: 'five', dur: 6, p: {} },
  { at: '你也去管五座城', set: 'five', dur: 6, p: { town: 1 } },
  { at: '把它包在手巾里收着', set: 'napkin', dur: 7, p: {} },
  { at: '存到钱庄里去', set: 'bank', dur: 7, p: {} },
  { at: '把他那一锭拿过来', set: 'take', dur: 6, p: { go: 1 } },
  { at: '凡是有的，还要给他', set: 'take', dur: 6, p: { go: 1, more: 1 } },
  { at: '至于我那些仇敌', set: 'foes', dur: 6.5, p: {} },
  { at: '上耶路撒冷去', set: 'climb', dur: 6.5, p: {} },
  { at: '一匹拴着的驴驹', set: 'tied', dur: 7, p: {} },
  { at: '你们为什么解这驴驹', set: 'tied', dur: 6, p: { near: 1, loose: 1 } },
  { at: '把自己的衣服铺在路上', set: 'ride', dur: 7.5, p: {} },
  { at: '大声赞美上帝', set: 'praise', dur: 7.5, p: {} },
  { at: '责备你的门徒吧', set: 'praise', dur: 6, p: { ph: 1 } },
  { at: '石头也要喊起来', set: 'stones', dur: 7, p: {} },
  { at: '他为这座城哭了', set: 'weep', dur: 7, p: {} },
  { at: '这些事在你眼前是隐藏的', set: 'hidden', dur: 7, p: {} },
  { at: '在你周围筑起土垒', set: 'siege', dur: 8, p: {} },
  { at: '把做买卖的人赶出去', set: 'market', dur: 7, p: {} },
  { at: '强盗窝', set: 'den', dur: 6.5, p: {} },
  { at: '耶稣天天在圣殿里教导人', set: 'daily', dur: 7.5, p: {} },
  { at: '却找不出该怎么下手', set: 'block', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { tree: { climb: 0, near: 0, jes: 0 }, five: { town: 0 }, take: { go: 0, more: 0 }, tied: { near: 0, loose: 0 }, praise: { ph: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, ink, palm, path, ring, seg, sky } = K;
  const { block, box, cloth, coin, colt, court, curve, day, fade, far, ground, haze, house, incense, jerusalem, king, lamb, named, one, ox, bird, prints, purse, quad, rail, rings, road, room, say, shape, spear, stone, sycamore, table, temple, throne, throng, tufts, village } = lukeProps(K);
  const gold = (x, y, r = 6, a = 1) => one(x, y, GOLD, r, a), folk = (x, y, r = 3, a = 1) => one(x, y, LAMP, r, a);
  /** 推近：以 (cx, cy) 为中心放大 z 倍，这一点移到 (200, ty) */
  const zoom = (z, cx, cy, ty, f) => { g.save(); g.translate(200, ty); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  const bowl = (x, y, k = 1) => { shape([[x - 7 * k, y - 4 * k], [x - 5 * k, y + 3 * k, x, y + 3 * k], [x + 5 * k, y + 3 * k, x + 7 * k, y - 4 * k]]); g.closePath(); fill('#6a4a34'); ink(WOOD, 1, 1.1); ell(x, y - 4 * k, 7 * k, 2.2 * k); fill('#1c1420'); ink(WOOD, 1, 1); };
  const hillsUp = (h, c, a = 0.7) => { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, h(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(STONE, a, 1.2); for (let n = 1; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 7])); ink(PALE, 0.16, 0.7); } };

  return {
    jericho({ s, now }) {
      day(0.55); far(140); ground(148, '#1d2745'); village(296, 184, 0.86, 0.6, now); village(560, 178, 0.6, 0.5, now, 0.3); for (const [x, y, h] of [[176, 176, 52], [196, 182, 40], [222, 190, 46], [382, 194, 56], [404, 190, 44], [28, 170, 44], [-60, 176, 50], [470, 192, 50], [650, 186, 46]]) palm(x, y, h, 0.95);
      tufts(200, 80, now); const P = curve([-60, 262], [80, 262], [180, 232], [290, 190]); road(P, 32, 12); const t = lerp(0.2, 0.6, ramp(s, 0, 6)), [x, y] = P(t); prints(P, t, GOLD, 1, 0.03);
      for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 5], [fx, fy] = P(Math.max(0, t - 0.06 - a * 0.26)); folk(fx + (c - 0.5) * 12, fy + (b - 0.5) * 34, 2.8); } gold(x, y); rings(x, y, 0.9, GOLD, 3, 12, now);
    },
    tax({ s, now }) {
      day(0.3); far(150); ground(158, '#1c2542'); village(330, 176, 0.5, 0.6, now); house(66, 190, 1.25, now, { stair: 0 }); palm(394, 180, 50, 0.9);
      const N = 9, t = s * 1.1; // 排队的人一个个来交钱，交完走开；桌上的钱越堆越高
      for (let n = 0; n < N; n++) { const q = 300 + n * 22 - t * 22, w = Math.max(238, q); folk(w, 236 + Math.sin(n * 2.3) * 5, 3.2); if (q > 238) purse(w + 1, 250 + Math.sin(n * 2.3) * 5, 0.32, 1); }
      quad([[108, 206], [122, 190], [250, 190], [262, 206]], '#5a4430', WOOD, 1, 1.4); box(108, 206, 154, 9, '#46342a', WOOD, 1, 1.2); for (const x of [116, 246]) box(x, 215, 8, 34, '#46342a', WOOD, 1, 1.1);
      const H = [4, 7, 5, 9, 6]; H.forEach((h, n) => { const m = 1 + Math.floor(h * ramp(s, n * 0.5, 4 + n * 0.5)); for (let q = 0; q < m; q++) coin(134 + n * 23, 201 - q * 4.4, 8.4); });
      for (let n = 0; n < 2; n++) { const q = (s * 0.9 + n / 2) % 1; if (s < 6.9) coin(lerp(236, 200, q), lerp(228, 178, q) - Math.sin(q * Math.PI) * 16, 5); } for (const x of [150, 184]) purse(x, 252, 1, 1);
      haze(182, 172, 90, 50, 0.5, LAMP); named(182, 146, 6.4); for (const [x, y] of [[132, 158], [150, 146], [222, 152], [240, 164]]) folk(x, y, 3.6);
    },
    tree({ s, now, p, B }) {
      const draw = () => {
        day(0.5); far(146); ground(154, '#1c2643'); village(76, 170, 0.5, 0.5, now, 0.4); tufts(166, 36, now, 40); road((t) => [lerp(L, R, t), 244], 40, 40);
        const TX = 300, TY = 222; sycamore(TX, TY, 1.32, now);
        // 路边挤满了人，他在人后面，什么也看不见；绕到前面，上树
        const c = B.climb ? s : 9, run = ramp(c, 1.6, 3.8), up = ramp(c, 3.8, 6.4), down = B.come ? ramp(s, 4, 6.2) : 0;
        let x = lerp(118, 292, run), y = lerp(196, 218, run); if (up > 0) { x = lerp(292, 352, ramp(up, 0.45, 1)); y = lerp(218, 119, ramp(up, 0, 0.75)); } if (down > 0) { x = lerp(352, 326, down); y = lerp(119, 226, down); }
        if (run > 0) prints((t) => [lerp(118, 292, t), lerp(200, 222, t)], run, LAMP, 0.9, 0.07); named(x, y, 4.6);
        for (let n = 0; n < 34; n++) { const [a, b, d, e] = RND[n + 40], q = -150 + n * 12 + a * 5; if (q > 256) continue; folk(q, 212 + b * 14, 3.5 + e); } for (let n = 0; n < 15; n++) { const [a, b, , e] = RND[n + 90]; folk(-60 + n * 26 + a * 8, 266 + b * 8, 3.2 + e); }
        sycamore(TX, TY, 1.32, now, 1); if (up > 0) { haze(x, y, 34, 26, 1, LAMP); named(x, y, 5); }
        const j = B.come ? ramp(s, 0, 2.2) : ramp(c, 0, 7.5) * 0.001, jx = B.climb ? lerp(-60, 60, ramp(s, 0, 7)) : lerp(60, 268, j); prints((t) => [lerp(-80, jx, t), 247], 1, GOLD, 1, 0.05); gold(jx, 243, 6.6); rings(jx, 243, 0.9, GOLD, 2, 13, now); for (let n = 1; n < 6; n++) one(jx - n * 15, 243 + (n % 2 ? 6 : -5), LAMP, 4);
        if (B.come && s > 2.2 && down < 0.4) say(jx, 243, Math.atan2(-105, 86), now, GOLD, ramp(s, 2.2, 2.8), 84, 13, 0.4);
      };
      const z = lerp(1, 1.42, p.near); zoom(z, lerp(200, 292, p.near), lerp(200, 196, p.near), lerp(200, 184, p.near), draw);
    },
    host({ s, now }) {
      room(now, { door: 92, open: 0.95, win: 326, view: () => { sky(1); village(326, 120, 0.2, 1, now); } }); const t = ramp(s, 0, 2.8), k = ramp(s, 1.8, 3.6); haze(214, 200, 180, 90, 0.8);
      table(226, 230, 74); const zx = lerp(100, 296, t), zy = lerp(214, 214, t) - Math.abs(Math.sin(s * 4)) * 5 * (1 - ramp(s, 4, 5)), jx = lerp(82, 226, ramp(s, 0.6, 3.2)), jy = lerp(210, 196, ramp(s, 0.6, 3.2)); prints((q) => [lerp(92, 200, q), lerp(218, 216, q)], ramp(s, 0.6, 3), GOLD, 1, 0.09); gold(jx, jy, 7.4); rings(jx, jy, 0.9, GOLD, 3, 14, now); named(zx, zy, 5.4);
      if (k > 0) for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU + 0.2; seg(zx + Math.cos(a) * 14, zy + Math.sin(a) * 14, zx + Math.cos(a) * (18 + 4 * Math.sin(now * 3 + n)), zy + Math.sin(a) * (18 + 4 * Math.sin(now * 3 + n)), GOLD, 0.9 * k, 1.4); }
      for (const [n, x, y] of [[0, 160, 214], [1, 168, 246], [2, 200, 262], [3, 254, 262], [4, 286, 246]]) folk(lerp(80, x, ramp(s, 1.6 + n * 0.3, 3.8 + n * 0.3)), lerp(214, y, ramp(s, 1.6 + n * 0.3, 3.8 + n * 0.3)), 4, ramp(s, 1.4 + n * 0.3, 2 + n * 0.3));
    },
    grumble({ s, now }) {
      day(0.3); far(150); ground(158, '#1b2441'); house(200, 200, 2.05, now, { stair: 0 }); gold(194, 178, 5); named(207, 186, 3.4); sycamore(388, 200, 0.7, now);
      const k = ramp(s, 0, 2); throng(84, 240, 74, 24, 13, 130, { r: 4 }); throng(312, 242, 78, 24, 13, 60, { r: 4 });
      const C = '214,150,146'; for (const [x, y, d] of [[50, 226, 0], [96, 252, -0.4], [128, 230, -0.6], [262, 240, 3.9], [306, 254, 3.5], [350, 230, 3.2]]) say(x, y, d, now + x, C, ramp(s, 1.2, 2.4), 24, 8, 0.6);
    },
    half({ s, now }) {
      room(now, {}); named(200, 178, 6.4); haze(200, 200, 110, 60, 0.4, LAMP);
      // 左：一堆钱，一半搬到穷人的碗里。右：讹来的一枚，还成四枚
      const P = [[24, 236], [46, 252], [30, 214], [68, 266]]; for (const [x, y] of P) { bowl(x, y, 1.6); folk(x - 19, y - 7, 4); }
      for (let n = 0; n < 32; n++) { const col = Math.floor(n / 4), row = n % 4, x = 100 + col * 11.4, y = 222 - row * 4.8, go = col < 4 ? ramp(s, 0.8 + n * 0.14, 1.9 + n * 0.14) : 0, [a, b] = P[n % 4]; coin(lerp(x, a, go) , lerp(y, b - 6 - Math.floor(n / 4) * 3, go) - Math.sin(go * Math.PI) * 40, lerp(6.4, 4.8, go)); }
      for (let n = 0; n < 4; n++) { g.setLineDash([3, 3]); ell(100 + n * 11.4, 222, 6.4, 2.8); ink(PALE, ramp(s, 2 + n * 0.5, 3.4 + n * 0.5) * 0.9, 1); g.setLineDash([]); }
      const X = 290; coin(X - 30, 226, 11); for (let n = 0; n < 3; n++) { ell(X - 13 + n * 6, 226, 1.5, 1.2); fill(`rgba(${GOLD},${ramp(s, 3.4 + n * 0.2, 3.8 + n * 0.2)})`); } for (let n = 0; n < 4; n++) { const q = ramp(s, 4 + n * 0.6, 4.8 + n * 0.6); if (q > 0) fade(q, () => coin(X + 20 + (n % 2) * 26, 216 + Math.floor(n / 2) * 18 - (1 - q) * 26, 11)); } folk(X + 76, 222, 5);
    },
    saved({ s, now }) {
      sky(1); far(160, 0.6); ground(168, '#17203d'); const k = ramp(s, 0.4, 4), n0 = 16; haze(200, 130, 260 * k, 190 * k, 1.2); for (let n = 0; n < n0; n++) { const a = Math.PI * (1.04 + (n / (n0 - 1)) * 0.92), r0 = 112, r1 = r0 + (n % 2 ? 34 : 54) * k; seg(200 + Math.cos(a) * r0, 190 + Math.sin(a) * r0, 200 + Math.cos(a) * r1, 190 + Math.sin(a) * r1, GOLD, 0.8 * k, 1.5); }
      house(200, 208, 1.8, now, { lit: 0.25 + 0.75 * k, up: 1 }); for (const [x, y] of [[-420, 200], [-260, 196], [560, 198], [720, 200]]) house(x, y, 0.8, now, { lit: 0.35 });
      gold(170, 232, 7); rings(170, 232, 1, GOLD, 3, 13, now); named(226, 233, 6); ring(226, 233, 17, GOLD, k, 1.6); haze(226, 233, 44, 34, k); for (const [x, y, q] of [[262, 238, 3.6], [282, 230, 3], [276, 250, 3.2], [298, 242, 2.8]]) { folk(x, y, q); ring(x, y, q * 2.2, GOLD, 0.7 * k, 1); }
    },
    line({ s, now }) {
      sky(1); far(150, 0.7); ground(158, '#17203d'); // 左边远处的帐篷是始祖的家；一代一代的光连到这一家
      for (const [x, y, k] of [[44, 176, 1], [86, 170, 0.8], [-20, 172, 0.8]]) at(x, y, 0, () => { g.scale(k, k); shape([[-38, 0], [-31.5, -11.1, -23.6, -22.1], [-11.4, -22.7, 0, -27], [11.4, -22.7, 23.6, -22.1], [31.5, -11.1, 38, 0]]); g.closePath(); fill('#3a2f30'); ink(WOOD, 1, 1.5); for (const e of [-22, -8, 8, 22]) seg(e * 0.85, -22, e, 0, WOOD, 0.45, 0.8); shape([[-7, 0], [-3, -14, 0, -20], [3, -14, 7, 0]]); g.closePath(); fill('rgba(246,206,128,0.95)'); for (const e of [-1, 1]) { seg(e * 26, -19, e * 46, 3, WOOD, 0.7, 0.9); seg(e * 45.2, -1, e * 46.5, 4.5, WOOD, 1, 1.6); } });
      const P = curve([58, 186], [10, 262], [250, 196], [282, 238]), t = ramp(s, 0.4, 5.6), N = 26; one(44, 190, '236,158,96', 6.4); rings(44, 190, 0.8, '236,158,96', 2, 12, now); for (let n = 1; n < N; n++) { const q = n / N; if (q > t) break; const [x, y] = P(q); folk(x, y, 3 + q * 1.4); ring(x, y, 6 + q * 2, '236,158,96', 0.55, 0.9); } { const pts = []; for (let q = 0; q <= t; q += 0.02) pts.push(P(q)); if (pts.length > 1) { path(pts); ink('236,158,96', 0.55, 1.4); } }
      house(326, 228, 1.15, now, { stair: 0, lit: 0.4 + 0.6 * t }); const k = ramp(s, 5, 6.4); named(284, 240, 5.4); ring(284, 240, 16, '236,158,96', k, 1.6); haze(284, 240, 50, 36, k, '236,158,96');
    },
    expect({ s, now }) {
      sky(1); const k = ramp(s, 0.8, 5.5); haze(262, 120, 300, 200, 1.1 * k); for (let n = 0; n < 21; n++) { const a = Math.PI * (1.03 + (n / 20) * 0.94), r = (n % 2 ? 128 : 160) * (0.4 + 0.6 * k); seg(262 + Math.cos(a) * 60, 150 + Math.sin(a) * 60, 262 + Math.cos(a) * r, 150 + Math.sin(a) * r, GOLD, 0.7 * k, 1.4); }
      far(158, 0.7); hillsUp((x) => 176 - 20 * Math.exp(-(((x - 262) / 150) ** 2)), '#18223f'); jerusalem(262, 164, 0.46, now, { lit: 0.8 }); const P = curve([-40, 270], [70, 262], [180, 226], [256, 170]); road(P, 28, 5);
      gold(104, 238, 6.6); rings(104, 238, 0.8, GOLD, 2, 12, now); const Q = [[136, 226], [146, 240], [138, 254], [120, 262], [98, 264], [76, 258], [64, 244], [66, 228], [160, 252], [44, 254], [158, 228]]; Q.forEach(([x, y], n) => { folk(x, y - Math.abs(Math.sin(now * 2.4 + n)) * 3 * k, 3.6); if (n % 3 === 0) seg(x + 6, y - 5, x + 6 + 14 * k, y - 5 - 11 * k, LAMP, 0.7 * k, 1.1); });
    },
    minas({ s, now }) {
      day(0.4); far(140); ground(148, '#1d2643'); house(200, 164, 1.35, now, { stair: 0, up: 1 }); one(200, 182, KING, 7.4); rings(200, 182, 0.9, KING, 2, 14, now);
      for (let n = 0; n < 10; n++) { const a = Math.PI * (0.03 + (n / 9) * 0.94), x = 200 - Math.cos(a) * 158, y = 196 + Math.sin(a) * 48, q = ramp(s, 0.5 + n * 0.42, 1.7 + n * 0.42), bx = 200 - Math.cos(a) * 16; folk(x, y, 4.4); if (q > 0) purse(lerp(bx, x, q), lerp(198, y - 9, q) - Math.sin(q * Math.PI) * 22, 0.72, 1); }
    },
    hundred({ s, now }) {
      const day1 = (s * 1.6) % 1; day(0.45); far(118); if (s < 7.8) { const a = Math.PI * (1 + day1); one(200 + Math.cos(a) * 210, 118 + Math.sin(a) * 92, '255,214,140', 8, Math.sin(day1 * Math.PI)); } else one(200, 30, '255,214,140', 8); ground(124, '#1f2744');
      // 一天一枚，十行十列，一百天
      const m = Math.floor(100 * ramp(s, 0.2, 6.6)); for (let n = 0; n < 100; n++) { const r = Math.floor(n / 10), c = n % 10, w = 17 + r * 0.9, x = 226 + (c - 4.5) * w, y = 146 + r * 11.4; if (n < m) coin(x, y, 6.4 + r * 0.24); else { ell(x, y, 6.4 + r * 0.24, 2.7 + r * 0.1); ink(PALE, 0.35, 0.8); } }
      haze(66, 206, 80, 70, 0.7); purse(66, 236, 2.3, 0.35 + 0.65 * (m / 100)); folk(124, 214, 4.6); haze(124, 214, 26, 22, 0.8, LAMP);
    },
    envoy({ s, now }) {
      day(0.4); far(134); ground(142, '#1d2643'); village(44, 196, 0.62, 0.6, now, 0.2); palm(330, 160, 40, 0.8); palm(348, 162, 32, 0.7); const P = curve([60, 206], [150, 262], [250, 236], [430, 158]); road(P, 28, 8); const t = lerp(0.5, 0.74, ramp(s, 0, 6)), u = lerp(0.06, 0.46, ramp(s, 0.6, 5)), [x, y] = P(t); prints(P, t, KING, 1, 0.05); one(x, y - 4, KING, 6.4); for (const [dx, dy] of [[-14, 8], [-19, -3]]) folk(x + dx, y + dy, 3);
      for (let n = 0; n < 4; n++) { const [a, b] = P(Math.max(0, u - n * 0.045)); one(a + (n % 2) * 3, b + (n % 2 ? 7 : -6), FOE, 4.6); } const [a, b] = P(u); say(a, b, Math.atan2(y - b, x - a), now, FOE, ramp(s, 2.5, 4), 60, 12, 0.45); for (let n = 0; n < 12; n++) { const [q, r, , d] = RND[n + 60]; one(6 + q * 96, 204 + r * 22, FOE, 2.6 + d); }
    },
    back({ s, now }) {
      hall(now); throne(200, 214, 1.35); const t = ramp(s, 0, 2.6); haze(200, 132, 130, 100, 0.7 * t, KING); king(lerp(-20, 200, t), lerp(200, 146, t), 8.4, 1, now, ramp(s, 2, 3.4));
      for (let n = 0; n < 10; n++) { const e = n < 5 ? -1 : 1, m = n % 5, k = ramp(s, 2.8 + m * 0.4, 4.6 + m * 0.4), x = 200 + e * lerp(330, 88 + m * 25, k), y = 232 + m * 5; folk(x, y, 4.2); }
    },
    gain({ s, now }) {
      hall(now); fade(0.55, () => throne(200, 176, 1)); king(200, 126, 7, 1, now);
      purse(66, 236, 1.5, 1); folk(118, 224, 5.4); ring(118, 224, 11, LAMP, 0.8, 1.2); for (let n = 0; n < 3; n++) coin(140 + n * 13, 230 - n * 2, 4.4, 0.42, ramp(s, 0.3 + n * 0.3, 0.8 + n * 0.3)); 
      const Q = [[186, 248], [220, 248], [254, 248], [288, 248], [203, 224], [237, 224], [271, 224], [220, 200], [254, 200], [237, 176]]; haze(238, 220, 110, 70, 0.8 * ramp(s, 1, 6)); Q.forEach(([x, y], n) => { const q = ramp(s, 0.8 + n * 0.46, 1.5 + n * 0.46); if (q > 0) fade(q, () => purse(x + 46, y - (1 - q) * 24, 1.18, 1)); });
    },
    cities({ s, now }) {
      sky(1); hillsUp((x) => 116 - 12 * Math.sin(x * 0.02), '#141d3a', 0.4); hillsUp((x) => 160 + 9 * Math.sin(x * 0.024 + 1), '#18223f', 0.4); hillsUp((x) => 208 + 6 * Math.sin(x * 0.03 + 2), '#1b2645', 0.4);
      const Q = [[52, 114, 0.26], [150, 112, 0.26], [250, 118, 0.26], [346, 112, 0.26], [28, 160, 0.34], [138, 164, 0.34], [262, 160, 0.34], [372, 164, 0.34], [64, 214, 0.42], [336, 214, 0.42]], x = 200, y = 232;
      Q.forEach(([a, b, k], n) => { const q = ramp(s, 0.4 + n * 0.5, 1.2 + n * 0.5); if (q > 0) { path([[x, y], [lerp(x, a, q), lerp(y, b, q)]]); ink(GOLD, 0.4, 1); haze(a, b - 14, 60, 34, q * 0.9); } village(a, b, k, q > 0.6 ? 1 : 0, now, n * 0.13); }); folk(x, y, 6.4); ring(x, y, 13, GOLD, 1, 1.5); haze(x, y, 50, 34, 0.8);
    },
    five({ s, now, p }) {
      const k = p.town; if (k < 0.99) hall(); fade(k, () => { day(0.25); far(140); ground(148, '#1c2542'); }); const  t = (n) => cl(k * 6 - n); fade(1 - k * 2.5, () => { throne(300, 184, 0.9); king(300, 139, 6, 1, now); });
      const X = lerp(40, 0, k); purse(X + 24, 238, 1.2, 1); folk(X + 74, 228, 5.4); ring(X + 74, 228, 11, LAMP, 0.8, 1.2);
      [[110, 246], [146, 246], [182, 246], [128, 222], [164, 222]].forEach(([x, y], n) => { const q = k > 0.001 ? 1 : ramp(s, 0.6 + n * 0.7, 1.4 + n * 0.7); if (q > 0) fade(q, () => purse(lerp(x + 80, x, k), y - (1 - q) * 24, 1.2, 1)); });
      [[230, 150], [306, 144], [376, 156], [268, 200], [352, 206]].forEach(([x, y], n) => { if (k > 0.01) fade(k * 2, () => { haze(x, y - 16, 60, 36, t(n)); village(x, y, n < 3 ? 0.3 : 0.4, t(n) > 0.5 ? 1 : 0, now, n * 0.2); }); });
    },
    napkin({ s, now }) {
      room(now, {}); const k = ramp(s, 1, 4.4), x = 196, y = 196; haze(x, y, 170, 90, 0.4); // 一块手巾：先是包着的，再摊开，里面还是那一锭
      const Z = lerp(0.3, 0.72, k), q4 = (u, v) => [x + (u * 96 + v * 26) * Z, y + 8 + v * 40 * Z]; for (const [d, c, li, w] of [[1, '#b9b2a4', '255,248,232', 1.6], [0.86, null, '140,132,126', 1]]) quad([q4(-d, -d), q4(0, -d * 1.04), q4(d, -d), q4(d * 0.97, 0), q4(d, d), q4(0, d * 1.05), q4(-d, d), q4(-d * 0.97, 0)], c, li, c ? 1 : k * 0.9, w); for (const [u, v, e, f] of [[-0.33, -0.72, -0.33, 0.72], [0.33, -0.72, 0.33, 0.72], [-0.72, 0, 0.72, 0]]) seg(...q4(u, v), ...q4(e, f), '120,112,112', 0.6 * k, 1); 
      if (k < 0.99) fade(1 - k, () => { shape([[x - 8, y - 16], [x - 3, y - 24], [x - 9, y - 33], [x, y - 29], [x + 8, y - 34], [x + 3, y - 24], [x + 8, y - 16]]); g.closePath(); fill('#cfc8b8'); ink('255,248,232', 1, 1.3); seg(x - 4, y - 23, x + 4, y - 23, '120,112,112', 1, 1.6); seg(x - 16, y - 8, x + 8, y + 16, '120,112,112', 0.9, 1.2); seg(x + 15, y - 8, x - 6, y + 12, '120,112,112', 0.9, 1.2); });
      if (k > 0.05) fade(k, () => purse(x, y + 24, 1.5, 1)); const q = Math.sin(now * 11) * 1; folk(330 + q, 224, 4.6); for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(330, 224, 10 + n * 5, 0.4 + n, 1.4 + n); ink(LAMP, 0.7, 1); g.beginPath(); g.arc(330, 224, 10 + n * 5, 3.4 + n, 4.4 + n); ink(LAMP, 0.7, 1); }
    },
    bank({ s, now }) {
      day(0.3); far(150); ground(158, '#1c2542'); village(350, 176, 0.5, 0.6, now, 0.5); // 钱庄：路边一张桌子，一架天平，存进去的会多出来
      for (const x of [70, 330]) seg(x, 196, x, 74, WOOD, 1, 3); shape([[58, 78], [130, 62, 200, 70], [270, 62, 342, 78], [342, 90], [200, 84, 58, 90]]); g.closePath(); fill('#6a4030'); ink(GRAIN, 1, 1.4); for (let n = 1; n < 12; n++) seg(58 + n * 23.6, 74, 58 + n * 23.6, 88, GRAIN, 0.6, 1.2);
      quad([[70, 218], [90, 196], [310, 196], [330, 218]], '#5a4430', WOOD, 1, 1.5); box(70, 218, 260, 10, '#46342a', WOOD, 1, 1.2); for (const x of [80, 310]) box(x, 228, 9, 30, '#46342a', WOOD, 1, 1.1);
      const k = ramp(s, 1, 2.2), tilt = 0.12 * Math.sin(Math.min(s, 6) * 1.6); seg(200, 206, 200, 128, GOLD, 1, 2.6); ell(200, 207, 16, 4); fill('#8a6c38'); ink(GOLD, 1, 1.2); at(200, 130, tilt, () => seg(-44, 0, 44, 0, GOLD, 1, 2.2)); for (const e of [-1, 1]) { const px = 200 + e * 44 * Math.cos(tilt), py = 130 + e * 44 * Math.sin(tilt); for (const d of [-13, 13]) seg(px, py, px + d, py + 38, GOLD, 0.8, 0.9); shape([[px - 16, py + 38], [px, py + 49, px + 16, py + 38]]); g.closePath(); fill('#8a6c38'); ink(GOLD, 1, 1.2); }
      purse(lerp(-20, 112, k), 214, 1.35, 1); const m = Math.floor(ramp(s, 2.4, 6.4) * 12); for (let n = 0; n < m; n++) coin(272 + (n % 3) * 17, 210 - Math.floor(n / 3) * 5, 7.4); haze(288, 200, 60, 40, m / 14); one(200, 176, LAMP, 5); if (s < 6.8) for (let n = 0; n < 3; n++) { const q = (s * 0.5 + n / 3) % 1; if (s > 2.2) coin(lerp(128, 278, q), 196 - Math.sin(q * Math.PI) * 16, 4.4, 0.42, Math.sin(q * Math.PI)); }
    },
    take({ s, now, p }) {
      const Z = 1 + 0.16 * p.more; g.save(); g.translate(200, 200); g.scale(Z, Z); g.translate(-lerp(200, 204, p.more), -lerp(200, 214, p.more)); hall(now); fade(0.55, () => throne(200, 170, 0.95)); king(200, 118, 6.6, 1, now); const t = p.go, z = p.more; const Q = [[230, 250], [264, 250], [298, 250], [332, 250], [247, 226], [281, 226], [315, 226], [264, 202], [298, 202], [281, 178]]; haze(282, 216, 100 + z * 30, 70 + z * 20, 0.7 + 0.5 * z); for (const [x, y] of Q) purse(x, y, 1.18, 1); folk(366, 220, 5.4); ring(366, 220, 11, LAMP, 0.8, 1.2);
      cloth(80, 248, 36, '#8f897f', 1 - z * 0.5); if (t < 0.98) folk(44, 214, 4.8); else folk(44, 214, 4.8, 1 - z * 0.6); purse(lerp(80, 247, t), lerp(252, 178, t) - Math.sin(t * Math.PI) * 44, 1.18, 1); g.setLineDash([3, 3]); ell(80, 243, 15, 9); ink(PALE, t * 0.95, 1.2); g.setLineDash([]);
      // 有的更多：又添了几只；没有的，连布也快看不见了
      if (z > 0) { for (const [x, y, n] of [[213, 226, 0], [230, 202, 1], [332, 202, 2]]) { const q = cl(z * 3.4 - n); if (q > 0) fade(q, () => purse(x, y - (1 - q) * 20, 1.18, 1)); } } g.restore();
    },
    foes({ s, now }) {
      hall(now); throne(200, 182, 1.15); king(200, 124, 8, 1, now); haze(200, 120, 90, 70, 0.6, KING); const k = ramp(s, 0, 2.6), d = ramp(s, 3.4, 5.6);
      for (let n = 0; n < 11; n++) { const [a, b] = RND[n + 200], x = 200 + (n - 5) * 23 + (a - 0.5) * 9, y = lerp(330, 226 + b * 24, k); one(x, y, FOE, 5, 1 - d); ring(x, y, 5.6, FOE, d * 0.9, 1.4); } for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { spear(200 + e * (152 + n * 18), 258 - n * 12, 62); folk(200 + e * (145 + n * 18), 236 - n * 12, 4); }
    },
    climb({ s, now }) {
      day(0.5); far(150, 0.9); const H = (x) => 246 - 96 * cl((x + 60) / 420) - 9 * Math.sin(x * 0.021); hillsUp((x) => 186 - 60 * cl((x - 60) / 330) - 10 * Math.sin(x * 0.03), '#17213f', 0.5); jerusalem(352, 116, 0.36, now, { lit: 0.9 }); hillsUp((x) => H(x) + 6, '#1d2846', 0.6);
      const P = (t) => { const x = lerp(-60, 400, t); return [x + Math.sin(t * 9) * 8, H(x) + 26 + Math.sin(t * 11) * 9]; }; road(P, 26, 9); tufts(262, 30, now, 40); const t = lerp(0.3, 0.68, ramp(s, 0, 6.5)), [x, y] = P(t); prints(P, t, GOLD, 1, 0.03); gold(x, y - 4, 6.8); rings(x, y - 4, 0.9, GOLD, 2, 13, now); for (let n = 1; n < 11; n++) { const [a, b] = P(t - 0.05 - n * 0.026); folk(a, b - 4 + (n % 2 ? 6 : -5), 4); }
    },
    tied({ s, now, p, B }) {
      const near = p.near; zoom(lerp(1, 1.3, near), lerp(200, 236, near), 200, 200, () => {
        day(0.45); far(140); shape([[-420, 150], [-100, 120, 60, 92], [220, 60, 420, 128], [640, 150, 820, 146], [820, 170], [-420, 170]]); g.closePath(); fill('#1a2745'); ink(LEAF, 0.6, 1.1); for (let n = 0; n < 16; n++) { const x = 40 + n * 23; const y = 124 - 28 * Math.sin((x - 10) / 130) + (n % 3) * 9; ell(x, y, 6, 4.6); fill('#2c4a4a'); ink('168,206,178', 0.7, 0.8); }
        ground(156, '#1e2744'); house(316, 206, 1.5, now); house(60, 176, 0.7, now); house(134, 170, 0.55, now, { stair: 1 }); house(480, 190, 1, now); tufts(200, 70, now, 40);
        const l = p.loose, X = 206; seg(262, 236, 262, 196, WOOD, 1, 4); const k = 1.08; colt(X, 244, k, now); const hx = X + 50 * k, hy = 244 - 48 * k; if (l < 0.6) { g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(262, 216, 262, 204); ink(GRAIN, 1, 1.8); ell(262, 204, 4.6, 2); ink(GRAIN, 1, 1.8); } else { g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(268, 224, 236, 226); g.quadraticCurveTo(214, 226, 176, 222); ink(GRAIN, 1, 1.8); }
        const t = B.p.near ? 1 : ramp(s, 0.6, 5.6); prints((q) => [lerp(-40, 150, q), 236 + Math.sin(q * 5) * 5], t, LAMP, 1, 0.06); one(lerp(-40, 162, t), 220, LAMP, 5); one(lerp(-60, 144, t), 234, LAMP, 5);
        if (near > 0.01) { for (const [n, x, y] of [[0, 300, 206], [1, 318, 216], [2, 304, 230]]) one(lerp(316, x, near), lerp(200, y, near), '236,158,96', 4.4, near); say(300, 212, Math.PI, now, '236,158,96', near, 26, 9, 0.5); if (s > 3) say(166, 220, -0.15, now + 1, LAMP, ramp(s, 3, 3.8), 24, 9, 0.5); }
      });
    },
    ride({ s, now }) {
      day(0.5); far(144); ground(152, '#1d2745'); const m = s * 9; for (let n = 0; n < 12; n++) { const x = L + ((n * 118 + 1500 - m * 0.6) % 1360), y = 166 + (n % 3) * 7; at(x, y, 0, () => { g.scale(0.8, 0.8); ell(0, -26, 15, 11); fill('#2c4a4a'); ink('168,206,178', 0.85, 1); ell(-9, -20, 9, 7); fill('#2c4a4a'); ink('168,206,178', 0.85, 1); seg(0, -14, 0, 0, WOOD, 1, 3); }); }
      g.fillStyle = 'rgba(88,80,94,0.75)'; g.fillRect(L, 226, R - L, 44); seg(L, 226, R, 226, GOLD, 0.55, 1.1); seg(L, 270, R, 270, GOLD, 0.6, 1.1);
      // 路上铺着衣服，前面的还在往下铺
      const C = ['#7a4650', '#3f6a84', '#6a5a8a', '#7d5a45', '#4a7462', '#8a7444']; for (let n = 0; n < 13; n++) { const x = -330 + n * 62 - m * 0.9, q = n < 9 ? 1 : ramp(s, (n - 9) * 1.5, 1.4 + (n - 9) * 1.5); if (q > 0) cloth(x, lerp(196, 248 + (n % 2) * 7, q), 27, C[n % 6], q); }
      for (let n = 0; n < 46; n++) { const [a, b, , d] = RND[n + 70], x = L + n * 27 + a * 14; folk(x, (n % 3 ? 210 + b * 10 : 276 + b * 6), 3.2 + d); }
      const y = 252 - Math.abs(Math.sin(s * 3.4)) * 1.5; ell(190, 254, 48, 5); fill('rgba(6,9,20,0.5)'); colt(190, y, 1.5, now, { step: s < 7.4 ? s * 3.4 : 0, cloak: 1 }); gold(185, y - 80, 8.6); rings(185, y - 80, 1, GOLD, 3, 15, now); haze(185, y - 80, 90, 70, 0.6);
    },
    praise({ s, now, p }) {
      const z = lerp(1, 1.5, p.ph); zoom(z, lerp(200, 150, p.ph), 200, lerp(200, 196, p.ph), () => {
        day(0.55); far(150, 0.6); hillsUp((x) => 190 - 24 * Math.exp(-(((x - 330) / 120) ** 2)), '#17213f', 0.5); jerusalem(326, 176, 0.42, now, { lit: 1 }); const H = (x) => lerp(118, 262, cl((x + 40) / 380)) + 5 * Math.sin(x * 0.03); hillsUp(H, '#22304e', 0.9);
        for (const x of [-30, -90, -170, 26, -260]) at(x, H(x) + 2, 0, () => { ell(0, -20, 14, 10); fill('#2c4a4a'); ink('168,206,178', 0.85, 1); seg(0, -10, 0, 0, WOOD, 1, 3); });
        const Q = (t) => { const x = lerp(-60, 330, t); return [x, H(x) + 22]; }; road((t) => Q(t * 2.3), 18, 24); const t = lerp(0.42, 0.52, p.ph > 0.01 ? 1 : ramp(s, 0, 7)), [x, y] = Q(t);
        for (let n = 0; n < 40; n++) { const [a, b, c, d] = RND[n + 10], q = 0.04 + a * 0.9, [u, v] = Q(q); if (Math.abs(u - x) < 26 && b < 0.7) continue; if (p.ph > 0.01 && u > x + 26) continue; const up = n % 2 ? -8 - c * 10 : 14 + c * 22; folk(u, v + up - Math.abs(Math.sin(now * 3 + n)) * 4, 3 + d); }
        // 欢呼往天上去
        for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 150], q = (now * 0.16 + b) % 1, [u, v] = Q(0.08 + a * 0.8); seg(u, v - 24 - q * 130, u, v - 32 - q * 130, GOLD, 0.95 * Math.sin(q * Math.PI) * (1 - p.ph * 0.6), 1.4); } for (let n = 0; n < 4; n++) { const q = (now * 0.2 + n / 4) % 1; ring(x, y - 34, 18 + q * 110, GOLD, 0.6 * (1 - q) * (1 - p.ph * 0.6), 1.2); }
        colt(x, y + 4, 0.62, now, { step: p.ph < 0.5 && s < 7.4 ? s * 3 : 0, cloak: 1 }); gold(x - 2, y - 30, 5.6); haze(x, y - 30, 50, 40, 0.8);
        if (p.ph > 0.01) { for (const [a, b] of [[70, 0], [86, 12], [82, -12], [100, 2]]) one(x + a + (1 - p.ph) * 60, y - 8 + b + a * 0.2, PHAR, 4.4, p.ph); say(x + 66, y - 6, Math.PI + 0.3, now, PHAR, p.ph, 36, 9, 0.5); }
      });
    },
    stones({ s, now }) {
      day(0.4); far(140, 0.7); ground(148, '#1d2745'); jerusalem(316, 156, 0.3, now, { lit: 0.8 }); road((t) => [lerp(L, R, t), 186], 22, 22); const k = ramp(s, 1.6, 4.6); for (let n = 0; n < 12; n++) { const [a, b, , d] = RND[n + 20]; folk(58 + n * 10 + a * 5, 168 + b * 8, 3 + d, lerp(1, 0.25, k)); } colt(212, 190, 0.6, now, { cloak: 1 }); gold(210, 156, 5.6); haze(210, 156, 44, 36, 0.8);
      // 人不出声了，路边的石头一块块亮起来，发出声音
      const S = [[36, 262, 2.6, 0], [92, 238, 1.9, 3], [140, 268, 2.9, 5], [206, 240, 2, 8], [262, 266, 3, 11], [322, 240, 2.1, 14], [372, 264, 2.6, 17], [-50, 250, 2.4, 20], [-130, 262, 2.8, 23], [-220, 244, 2.2, 26], [450, 246, 2.3, 29], [530, 264, 2.8, 32], [620, 246, 2.2, 35]]; for (const [x, y, w, n] of [...S].sort((a, b) => a[1] - b[1])) { const q = ramp(s, 1.8 + (n % 5) * 0.5, 3 + (n % 5) * 0.5); haze(x, y - 12, 40 * w * 0.6, 24 * w * 0.6, q); stone(x, y, w, n, q); for (let m = 0; m < 3; m++) { const u = (now * 0.35 + m / 3 + n * 0.17) % 1; g.beginPath(); g.arc(x, y - 10 * w * 0.7, 12 + u * 30, Math.PI * 1.22, Math.PI * 1.78); ink(GOLD, q * 0.95 * (1 - u), 1.6); } }
    },
    weep({ s, now }) {
      day(0.35); far(150, 0.6); jerusalem(282, 208, 0.62, now, { lit: 0.8 }); hillsUp((x) => 214 + 8 * Math.sin(x * 0.02) - 78 * cl((130 - x) / 90) ** 1.4, '#1c2745', 0.9); const x = 70, y = 126; haze(x, y, 90, 70, 0.8); gold(x, y, 10); seg(x + 16, y - 4, 206, 150, GOLD, 0.35, 1);
      for (let n = 0; n < 8; n++) { const q = (now * 0.3 + n * 0.29) % 1, e = (n % 2 ? 9 : -9) + (n % 3) * 2; const ty = y + 10 + q * q * 52; if (s < 0.8 + n * 0.3) continue; shape([[x + e, ty - 11], [x + e + 6.4, ty, x + e, ty + 4.6], [x + e - 6.4, ty, x + e, ty - 11]]); fill(`rgba(190,222,255,${Math.sin(Math.PI * Math.min(1, q * 1.04 + 0.02))})`); } for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(x + 1, y + 68, 6 + q * 26, 2 + q * 7); ink('190,222,255', 0.8 * (1 - q) * ramp(s, 2, 3), 1.1); }
      for (const [a, b] of [[24, 144], [8, 150], [-14, 148], [38, 150]]) folk(a, b, 4);
    },
    hidden({ s, now }) {
      sky(0.8); const k = ramp(s, 2.4, 6); far(180, 0.6); // 城的上空有橄榄枝和光；云幕合拢，城里的人看不见
      haze(200, 66, 130, 84, 1); at(200, 66, 0, () => { shape([[-52, 14], [0, 2, 54, -16]]); ink('190,170,120', 1, 2.4); for (let n = 0; n < 9; n++) { const t = n / 8, a = -46 + t * 96, b = 12 - t * 27; for (const e of [-1, 1]) { ell(a + e * 2, b + e * 9, 9, 3.4, e * 0.9 - 0.3); fill('#3f7460'); ink('190,226,190', 1, 1); } if (n % 3 === 1) { ell(a, b + 5, 3.4, 4.4); fill('#8a9a50'); ink(GOLD, 1, 0.9); } } }); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(200 + Math.cos(a) * 68, 64 + Math.sin(a) * 34, 200 + Math.cos(a) * 82, 64 + Math.sin(a) * 44, GOLD, 0.9, 1.4); }
      ground(218, '#17203d'); jerusalem(200, 226, 0.7, now, { lit: lerp(1, 0.45, k) });
      if (k > 0) for (let r = 0; r < 4; r++) for (const e of [-1, 1]) { const x = 200 + e * lerp(420, 92 + (r % 2) * 22, k), y = 44 + r * 17; at(x + Math.sin(now * 0.3 + r) * 5, y, 0, () => { for (const [a, b, w, h] of [[-e * 60, 4, 74, 15], [e * 40, 0, 90, 18], [e * 180, 3, 120, 18], [0, -4, 66, 17]]) { ell(a, b, w, h); fill('#232d4e'); ell(a, b, w, h, 0, Math.PI * 1.05, Math.PI * 1.9); ink(PALE, 0.6, 1); } }); }
      if (k > 0) for (let n = 0; n < 15; n++) { const a = Math.PI * (1.06 + (n / 14) * 0.88), q = (n % 2 ? 16 : 26) * k; seg(200 + Math.cos(a) * 118, 40 + Math.sin(a) * 34, 200 + Math.cos(a) * (118 + q), 40 + Math.sin(a) * (34 + q * 0.7), GOLD, 0.8 * k, 1.4); }
    },
    siege({ s, now }) {
      const k = ramp(s, 0.2, 3), d = ramp(s, 4.2, 7.4); g.fillStyle = '#15172a'; g.fillRect(L, -400, R - L, 1100); sky(0.4); haze(200, 180, 330, 120, 0.7, FOE); far(150, 0.5); ground(158, '#1d2140');
      fade(1 - ramp(d, 0, 0.55), () => jerusalem(200, 204, 0.72, now, { lit: lerp(1, 0.2, d) })); // 石头一块块离了位置，落成一堆
      if (d > 0) for (let n = 0; n < 74; n++) { const [a, b, c, e] = RND[n + 100], q = ramp(d, b * 0.4, 0.5 + b * 0.5), x0 = 70 + a * 260, y0 = 204 - c * 96, x1 = 200 + (a - 0.5) * 270, y1 = 212 - (1 - Math.abs(a - 0.5) * 2) * 22 * e; if (n % 5) fade(Math.min(1, d * 4), () => stone(lerp(x0, x1, q), lerp(y0, y1, q * q) + 3, 0.7 + e * 0.6, n)); else block(lerp(x0, x1, q) - 7, lerp(y0, y1, q * q), 13 + e * 9, 11 + c * 5, n % 2 ? '#39425f' : '#4a5270', Math.min(1, d * 4), q * (e - 0.5) * 2.4); }
      // 四面的土垒，外面是兵丁
      const N = 40; for (const back of [1, 0]) { const pts = []; for (let n = 0; n <= N; n++) { const a = Math.PI * (back ? 1 + n / N : 1 - n / N); pts.push([200 + Math.cos(a) * 214, 206 + Math.sin(a) * 40]); } if (back) continue; const h = 17 * k; path([...pts.map(([x, y]) => [x, y - h - Math.sin(x * 0.4) * 1.4 * k]), ...pts.map(([x, y]) => [x + (x - 200) * 0.05, y + 7]).reverse()]); g.closePath(); if (k > 0.02) { fill('#4a3c38'); ink(WOOD, 1, 1.3); } for (let n = 1; n < N; n++) seg(pts[n][0], pts[n][1] - h + 3, pts[n][0] + (n % 2 ? 3 : -2), pts[n][1] + 3, WOOD, 0.45 * k, 0.9); }
      for (let n = 0; n < 25; n++) { const a = Math.PI * (-0.02 + (n / 24) * 1.04), x = 200 + Math.cos(a) * 236, y = 216 + Math.sin(a) * 47; spear(x + 5, y + 5, 25, k); one(x, y, FOE, 3.6, k); }
    },
    market({ s, now }) {
      const t = ramp(s, 1.2, 6.4); court(now, { light: 0.5 }); const go = (x, d = 1) => x + (x < 200 ? -1 : 1) * t * (58 + d * 34);
      fade(1 - t * 0.6, () => { rail(20, 110, 214); rail(292, 382, 214); });
      for (const [x, y, k, d] of [[40, 212, 0.62, 0], [72, 214, 0.62, 0.4], [98, 211, 0.6, 0.8], [22, 240, 0.8, 0.2], [66, 244, 0.8, 0.5]]) lamb(go(x, d), y - Math.abs(Math.sin(s * 5 + x)) * 3 * (t > 0 && t < 1 ? 1 : 0), k, t > 0.02 ? -1 : 1); for (const [x, y, k, d] of [[312, 214, 0.52, 0], [356, 216, 0.52, 0.5], [336, 246, 0.66, 0.2]]) ox(go(x, d), y, k, t > 0 && t < 1 ? s * 5 : 0.8);
      // 鸽子笼
      for (const [x, d] of [[128, 0], [268, 0]]) { const X = go(x, d) ; box(X - 15, 224, 30, 22, '#2a2436', WOOD, 1, 1.4); for (let n = 1; n < 5; n++) seg(X - 15 + n * 6, 224, X - 15 + n * 6, 246, WOOD, 0.9, 1); bird(X - 3, 240, 0.5, 0, 1); }
      for (let n = 0; n < 12; n++) { const [a, b, , d] = RND[n + 33], x = n % 2 ? 24 + a * 100 : 276 + a * 100; folk(go(x, 0.6), 222 + b * 36, 3.8 + d * 0.6); }
      gold(200, 222, 8.4); haze(200, 222, 80, 56, 0.9); for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; for (const e of [0, Math.PI]) { g.beginPath(); g.arc(200, 222, 16 + q * 70, e - 0.55, e + 0.55); ink(GOLD, 0.95 * (1 - q), 1.8); } }
    },
    den({ s, now }) {
      sky(1); ground(200, '#17203d'); const k = ramp(s, 0.4, 3); // 左：该是的样子，人在殿前祷告。右：被弄成的样子，藏赃物的山洞
      temple(108, 206, 0.86, now, { glow: k, door: 0.5 }); incense(26, 214, 0.6, now); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 80], x = 40 + n * 14, y = 232 + b * 16; folk(x, y, 3.6); const q = (now * 0.2 + a) % 1; seg(x, y - 8 - q * 26, x, y - 14 - q * 26, GOLD, 0.9 * Math.sin(q * Math.PI), 1.2); }
      seg(200, 60, 200, 270, STONE, 0.35, 1); shape([[214, 226], [222, 150, 246, 118], [270, 74, 314, 82], [372, 78, 400, 120], [440, 150, 470, 120], [560, 90, 640, 140], [760, 120, 840, 150], [840, 226]]); g.closePath(); fill('#2a3048'); ink(STONE, 0.95, 1.6); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 110], x = 250 + a * 560, y = 130 + b * 80; path([[x, y], [x + 8 + c * 8, y - 7], [x + 22, y - 2]]); ink(STONE, 0.3, 0.9); }
      const M = () => { shape([[244, 236], [250, 204], [246, 184], [262, 166], [266, 148], [290, 140], [304, 126], [330, 134], [346, 132], [358, 152], [372, 164], [368, 190], [380, 212], [378, 236]]); g.closePath(); }; M(); fill('#090a14'); ink(STONE, 1, 1.8); g.save(); M(); g.clip(); haze(312, 222, 80, 50, 0.7 * k, FOE); for (const [x, y, q] of [[282, 232, 1.2], [304, 236, 1.4], [330, 234, 1.1]]) purse(x, y, q, 1); for (let n = 0; n < 9; n++) coin(290 + (n * 17) % 62, 238 - (n % 3) * 3, 5); g.restore(); spear(356, 234, 62); spear(364, 236, 54); at(268, 230, -0.5, () => { path([[-3, 0], [-2.6, -34], [0, -40], [2.6, -34], [3, 0]]); g.closePath(); fill('#c2cadf'); ink(LAMP, 1, 1); seg(-7, 0, 7, 0, GOLD, 1, 2.4); seg(0, 0, 0, 10, WOOD, 1, 3); }); for (const [x, y] of [[272, 188], [300, 172], [328, 176], [346, 196]]) one(x, y, FOE, 4, k);
    },
    daily({ s, now }) {
      const T = s / 2.4, q = s >= 7.4 ? 0.22 : Math.min(T, 3.0833) % 1; court(now, { k: 0.8, y: 158, light: 0.15 + 0.5 * Math.sin(q * Math.PI) }); { const a = Math.PI * (1 + q); one(200 + Math.cos(a) * 230, 118 + Math.sin(a) * 104, '255,214,140', 9, Math.sin(q * Math.PI)); } // 太阳一次次升起落下：天天
      gold(200, 200, 8.4); haze(200, 200, 90, 60, 0.9); rings(200, 200, 1, GOLD, 3, 16, now); const m = 16 + Math.floor(ramp(s, 0, 7) * 30); for (let n = 0; n < m; n++) { const row = n % 3, a = Math.PI * (-0.06 + RND[n + 160][0] * 0.03 + (Math.floor(n / 3) / 15) * 1.1); folk(200 + Math.cos(a) * (74 + row * 34), 204 + Math.sin(a) * (30 + row * 15), 3.4 + row * 0.4); }
    },
    block({ s, now }) {
      day(0.35); g.fillStyle = '#1f2846'; g.fillRect(L, 60, R - L, 700); for (let n = 0; n < 12; n++) seg(L, 70 + n * (9 + n), R, 70 + n * (9 + n), STONE, 0.14, 0.7); for (let n = -20; n < 28; n++) seg(200 + n * 26, 62, 200 + n * 66, 300, STONE, 0.12, 0.7); colonnade2(62);
      const x = 150; for (let n = 0; n < 3; n++) box(x - 50 - n * 9, 74 + n * 9, 100 + n * 18, 9, '#39425f', STONE, 0.9, 1); haze(x, 92, 110, 70, 0.9); gold(x, 92, 9.4); rings(x, 92, 1, GOLD, 2, 16, now);
      const P = []; for (let n = 0; n < 320 && P.length < 120; n++) { const [a, b, , d] = RND[n], X = -10 + a * 356, Y = 122 + b * 104; if (P.some(([u, v]) => Math.hypot(u - X, (v - Y) * 1.3) < 12)) continue; P.push([X, Y, d]); } P.sort((a, b) => a[1] - b[1]).forEach(([X, Y, d]) => folk(X, Y, 3.3 + d * 0.9 + (Y - 122) * 0.008));
      // 首领们在人群外面走来走去，找不到缝
      const t = s * 7; for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, right = n < 3, X = right ? 368 + (n % 2) * 12 : 60 + (n - 3) * 100 + e * t * 0.8, Y = right ? 132 + n * 34 + e * t * 0.5 : 246 + (n % 2) * 5; one(X, Y, PHAR, 6.4); for (let q = 1; q < 5; q++) { ell(right ? X + (q % 2) * 3 : X - e * q * 10, right ? Y - e * q * 10 : Y + 9, 2, 1.3); fill(`rgba(${PHAR},${0.8 - q * 0.15})`); } const b = Math.atan2(150 - Y, 150 - X); for (const d of [-0.16, 0, 0.16]) seg(X + Math.cos(b + d) * 11, Y + Math.sin(b + d) * 11, X + Math.cos(b + d) * (19 + 2 * Math.sin(now * 3 + n)), Y + Math.sin(b + d) * (19 + 2 * Math.sin(now * 3 + n)), PHAR, 0.95, 1.4); }
    },
  };
  /** 王的厅：柱子、挂着的布 */
  function hall() { g.fillStyle = '#17203e'; g.fillRect(L, -400, R - L, 1100); for (let y = -88, m = 0; y < 200; y += 16, m++) seg(L, y, R, y, STONE, 0.1, 0.6); for (let x = -384; x < 820; x += 112) { if (x > 120 && x < 280) continue; box(x - 11, -200, 22, 400, '#39425f', STONE, 0.8, 1.1); for (const d of [-4, 3]) seg(x + d, -200, x + d, 196, STONE, 0.25, 0.8); box(x - 16, 190, 32, 12, '#4a5170', STONE, 0.9, 1.1); } seg(L, 20, R, 20, GOLD, 0.9, 2.4); g.fillStyle = '#262843'; g.fillRect(L, 202, R - L, 500); seg(L, 202, R, 202, STONE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, 202 + n * (5 + n), R, 202 + n * (5 + n), STONE, 0.15, 0.7); }
  function colonnade2(y) { for (let x = -404; x < 820; x += 48) { box(x - 6, y - 44, 12, 40, '#39425f', STONE, 0.85, 1); box(x - 9, y - 48, 18, 5, '#4a5170', STONE, 0.9, 0.9); box(x - 9, y - 5, 18, 5, '#4a5170', STONE, 0.9, 0.9); } box(L, y - 57, R - L, 9, '#333c5a', STONE, 0.95, 1.2); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
