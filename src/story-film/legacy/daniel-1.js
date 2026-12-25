// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《但以理书》第 1 章故事版的画面：被搬走的器皿、改了名字的四点光、十天的蔬菜。第 2、3 章的布景也从这里拿（court）。
// 光的说法（和第 6 章一致）：但以理 = 金；王 = 紫，上面一顶小冠；古列 = 青；害人的 = 红；别的人 = 蓝白。
// 三个同伴 = 淡绿；王手下的官（太监长、管事、护卫长）= 橙。上帝没有样子，只有从上面来的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

export const KING = '190,150,232', FOE = '232,112,88', SAND = '214,190,142', CYRUS = '136,200,206', PAL = '150,230,184', OFF = '244,168,104', LEAF = '150,206,140';
export const RND = (() => { const r = seeded(1605); return Array.from({ length: 300 }, () => [r(), r(), r(), r()]); })();

/** 巴比伦的宫、城、泥板、器皿、饭菜：三章共用 */
export function court(K) {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, palm, path, ring, seg, sky } = K;
  const { ground, haze, shape } = props(K);
  const box = (x, y, w, h, f, c = GOLD, a = 1, lw = 1.2) => { g.beginPath(); g.rect(x, y, w, h); fill(f); if (a > 0) ink(c, a, lw); };
  const gold = (x, y, a = 1, r = 6) => light(x, y, r, GOLD, a), pal = (x, y, a = 1, r = 5) => light(x, y, r, PAL, a), off = (x, y, a = 1, r = 5) => light(x, y, r, OFF, a), folk = (x, y, a = 1, r = 2.8) => light(x, y, r, LAMP, a), foe = (x, y, a = 1, r = 3.4) => light(x, y, r, FOE, a);
  const crown = (x, y, k, c = GOLD, a = 1) => at(x, y, 0, () => { const was = g.globalAlpha; g.scale(k, k); g.globalAlpha = was * cl(a); path([[-13, 0], [-13.8, -8.4], [13.8, -8.4], [13, 0]]); g.closePath(); fill('#5a4526'); ink(c, 1, 1.7); seg(-12, -3.4, 12, -3.4, c, 0.8, 0.9); for (const [u, v] of [[-7.5, -6], [0, -6], [7.5, -6]]) { ell(u, v, 2, 2); fill('rgb(255,226,158)'); } g.globalAlpha = was; });
  const king = (x, y, a = 1, r = 6.5) => { if (a <= 0.01) return; light(x, y, r, KING, a); crown(x, y - r - 3.5, r / 11, GOLD, a); };
  const gone = (x, y, a = 1, r = 4) => { ring(x, y, r, PALE, 0.8 * a, 1.2); ring(x, y, r * 1.8, PALE, 0.25 * a, 0.7); };
  const rings = (x, y, a, now, c = GOLD, n = 3, r0 = 12) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const wave = (x, y, dir, now, c, a = 1, n = 4, far = 60, wide = 0.7) => { if (a <= 0.01) return; if (Math.abs(Math.sin(dir)) > 0.8) { for (let m = 0; m < n * 6; m++) { const q = (now * 0.32 * 0.7 + m * 0.618) % 1, e = dir + (((m * 7) % 11) / 5 - 1) * Math.min(wide, 0.8) * 0.8, d = 12 + q * far; ell(x + Math.cos(e) * d, y + Math.sin(e) * d, 1.9 - q * 0.6, 1.9 - q * 0.6); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * Math.min(1, q + 0.1))})`); } return; } /* 往上往下的声音画成散开的细点，不画叠弧 */ for (let m = 0; m < n; m++) { const q = (now * 0.32 + m / n) % 1; g.beginPath(); g.arc(x, y, 9 + q * far, dir - wide, dir + wide); ink(c, 0.95 * Math.sin(Math.PI * Math.min(1, q + 0.15)) * a, 1.4); } };
  /** 四个犹大年轻人：第 who 个是但以理 */
  const four = (P, a = 1, k = 1) => P.forEach(([x, y], n) => (n ? pal(x, y, a, 5 * k) : gold(x, y, a, 6.2 * k)));
  /** 从上面来的光，没有样子 */
  /* 软边的柔光，不画有边的光柱 */ const shine = (x, y, w, a, c = '255,238,196') => { if (a <= 0.01) return; haze(x, -40, w * 2.2, 130, a * 0.8, c); haze(x, y * 0.5, w * 1.5, y * 0.85, a * 0.55, c); haze(x, y, w * 1.5, w * 0.9, a * 0.8, c); };

  /** 泥砖墙 */
  const bricks = (x0, x1, y0, y1, a = 0.15, c = PALE, w = 26, h = 11) => { for (let y = y0, m = 0; y < y1; y += h, m++) { seg(x0, y, x1, y, c, a, 0.6); for (let x = x0 + (m % 2) * w * 0.5; x < x1; x += w) seg(x, y, x, Math.min(y1, y + h), c, a * 0.8, 0.6); } };
  const floor = (y) => { g.fillStyle = '#1a2242'; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, GOLD, 0.85, 1.4); for (let n = 1; n < 8; n++) seg(L, y + n * (5 + n), R, y + n * (5 + n), PALE, 0.22, 0.7); for (let n = -14; n < 20; n++) seg(200 + n * 40, y, 200 + n * 74, y + 94, PALE, 0.16, 0.7); };
  const rosettes = (x0, x1, y, step = 24, r = 6) => { for (let x = x0 + step / 2; x < x1; x += step) { ell(x, y, 2, 2); fill(`rgba(${GOLD},0.9)`); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; ell(x + Math.cos(t) * r * 0.68, y + Math.sin(t) * r * 0.68, r * 0.28, r * 0.2, t); fill('rgba(226,232,246,0.75)'); } } };
  /** 屋里：砖墙、木梁、石地 */
  const room = (y = 208) => { g.fillStyle = '#151a34'; g.fillRect(L, -400, R - L, 1100); bricks(L, R, -90, y); floor(y); seg(L, -52, R, -52, GOLD, 0.8, 2.4); for (let x = L; x < R; x += 54) box(x, -52, 13, 11, '#4b3a2c', GOLD, 0.8, 0.9); };
  /** 巴比伦式的柱：蓝釉砖，一节节的棕榈干，柱头两层卷涡 */
  const pillar = (x, y0, y1, w = 11) => { box(x - w, y0, w * 2, y1 - y0, '#20407a', LAMP, 0.85, 1.2); for (let y = y0 + 10; y < y1 - 6; y += 12) { path([[x - w, y], [x, y + 6], [x + w, y]]); ink(GOLD, 0.6, 1); } for (const [q, e] of [[0, 1], [-12, 0.86]]) for (const d of [-1, 1]) { g.beginPath(); for (let t = 0; t < 4.6; t += 0.3) g.lineTo(x + d * (w * e + 3 - Math.cos(t) * (6 - t)), y0 - 4 + q - Math.sin(t) * (6 - t)); ink(GOLD, 1, 1.5); } box(x - w - 3, y1 - 7, w * 2 + 6, 7, '#2b3762', GOLD, 0.9, 1.1); };
  /** 王宫大殿：蓝釉砖墙，一条小菊花纹 */
  const hall = () => { g.fillStyle = '#132246'; g.fillRect(L, -400, R - L, 1100); bricks(L, R, -90, 206, 0.12, LAMP, 32, 13); for (const y of [-4, 180]) { g.fillStyle = '#1d3a70'; g.fillRect(L, y, R - L, 20); seg(L, y, R, y, GOLD, 0.9, 1.5); seg(L, y + 20, R, y + 20, GOLD, 0.9, 1.5); rosettes(L, R, y + 10); } floor(206); for (const x of [-380, -290, -200, -110, -30, 48, 352, 430, 510, 600, 690, 780]) pillar(x, 44, 206); };
  const throne = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) box(-52 - n * 14, 34 + n * 9, 104 + n * 28, 9, ['#36406e', '#2d3762', '#252f56'][n], GOLD, 0.9, 1.1); box(-25, -70, 50, 104, '#3a2c52', GOLD, 1, 1.7); box(-18, -63, 36, 63, '#4b3768', GOLD, 0.6, 0.9); for (let n = 0; n < 5; n++) for (let m = 0; m < 3; m++) { ell(-10 + m * 10, -55 + n * 11, 1.5, 1.5); fill(`rgba(${GOLD},0.75)`); } for (const e of [-1, 1]) { box(e * 31 - 5, 0, 10, 34, '#36406e', GOLD, 1, 1.2); ell(e * 31, -2, 7, 4.5); fill('#4a5688'); ink(GOLD, 1, 1.2); ell(e * 25, -73, 5, 5); fill('#8a6a32'); ink(GOLD, 1, 1.2); } box(-25, 8, 50, 9, '#6a3a4a', GOLD, 1, 1.2); });
  const flame = (x, y, h, now) => { const w = Math.sin(now * 7 + x) * 1.2; shape([[x - h * 0.32, y], [x - h * 0.4, y - h * 0.45, x + w, y - h], [x + h * 0.4, y - h * 0.45, x + h * 0.32, y]]); g.closePath(); fill('rgba(255,206,120,0.96)'); shape([[x - h * 0.15, y], [x - h * 0.18, y - h * 0.3, x + w * 0.5, y - h * 0.58], [x + h * 0.18, y - h * 0.3, x + h * 0.15, y]]); g.closePath(); fill('rgba(255,246,214,0.95)'); };
  /** 油灯：扁扁的陶碗，灯嘴上一朵火。on 亮多少 */
  const lamp = (x, y, k, now, on = 1) => at(x, y, 0, () => { g.scale(k, k); if (on > 0.02) haze(10, -8, 34, 30, on * 0.9); shape([[-12, -6], [-10, 5, 0, 5], [10, 5, 15, -7], [8, -3, 4, -6]]); g.closePath(); fill('#8a5f3a'); ink('250,214,160', 1, 1.2); ell(-4, -6, 8, 2.4); fill('#4a3020'); ink('250,214,160', 0.9, 0.9); if (on > 0.02) flame(13, -6, 13 * on, now); });
  const torch = (x, y, h, now) => { seg(x, y, x, y - h, GOLD, 0.95, 2.6); shape([[x - 11, y - h], [x, y - h + 11, x + 11, y - h]]); g.closePath(); fill('#5a4526'); ink(GOLD, 1, 1.3); haze(x, y - h - 8, 56, 56, 0.6); flame(x, y - h, 18, now); };

  /** 泥板：压着一行行楔形的字（只是记号）。frac 写到几成 */
  const wedge = (x, y, r, c, a, k = 1) => at(x, y, r, () => { path([[-2.6 * k, -2 * k], [2.6 * k, -2 * k], [0, 1.8 * k]]); g.closePath(); fill(`rgba(${c},${a})`); seg(0, 0, 0, 6.5 * k, c, a, 1.1 * k); });
  const tablet = (x, y, k, { frac = 1, a = 1, seed = 0, rows = 6, lit = 0, c = '84,54,32' } = {}) => { if (a <= 0.01) return; at(x, y, 0, () => { const was = g.globalAlpha; g.globalAlpha = was * a; g.scale(k, k); if (lit) haze(0, 0, 80, 80, lit); g.beginPath(); g.roundRect(-30, -38, 60, 76, 9); fill('#b98a5c'); ink('250,214,160', 1, 1.5); g.beginPath(); g.roundRect(-26, -34, 52, 68, 7); ink('110,72,42', 0.5, 0.8); const N = rows * 6; for (let n = 0; n < N * frac; n++) { const r = RND[(seed * 17 + n) % 300]; if (r[2] < 0.12) continue; const u = -21 + (n % 6) * 8.2 + r[0] * 1.6, v = -27 + Math.floor(n / 6) * (58 / rows); wedge(u, v, r[1] < 0.3 ? -Math.PI / 2 : r[1] < 0.42 ? -0.8 : 0, c, 0.95); if (r[3] > 0.55) wedge(u + 3, v + 3, 0, c, 0.8, 0.7); } for (let m = 1; m < rows; m++) seg(-25, -30 + m * (58 / rows), 25, -30 + m * (58 / rows), '110,72,42', 0.4, 0.6); g.globalAlpha = was; }); };
  const reed = (x, y, k = 1) => at(x, y, 0.6, () => { g.scale(k, k); path([[-3, 0], [3, 0], [3.4, -78], [-3.4, -78]]); g.closePath(); fill('#c8b070'); ink('255,240,200', 1, 1.2); for (const q of [-24, -52]) seg(-4, q, 4, q, '120,90,50', 1, 1.6); });

  /** 殿里的器皿：0 碗、1 杯、2 高瓶、3 盆、4 灯台。ghost 只剩一圈虚线 */
  const vessel = (kind, x, y, k = 1, ghost = 0, c = GOLD) => at(x, y, 0, () => { g.scale(k, k); if (ghost) g.setLineDash([2.5, 3.5]); const P = [[[-13, -12], [-11, 0, 0, 0], [11, 0, 13, -12]], [[-8, -22], [-8, -9, -2, -8], [-2, -3], [-7, 0], [7, 0], [2, -3], [2, -8], [8, -9, 8, -22]], [[-4, -30], [-3, -24], [-13, -20, -10, -8], [-8, 0, 0, 0], [8, 0, 10, -8], [13, -20, 3, -24], [4, -30]], [[-18, -15], [-15, -3, -5, -3], [-8, 0], [8, 0], [5, -3], [15, -3, 18, -15]]][kind];
    if (P) { shape(P); g.closePath(); if (!ghost) fill(c === GOLD ? '#a87c34' : '#7f8cab'); ink(ghost ? PALE : c === GOLD ? '255,230,160' : LAMP, ghost ? 0.6 : 1, 1.4); if (!ghost) { const y0 = P[0][1], w = P[0][0]; seg(w, y0 + 3.5, -w, y0 + 3.5, '255,246,214', 0.7, 0.9); if (kind === 2) seg(-10, -13, 10, -13, '255,246,214', 0.7, 1); } }
    else { for (const r of [6, 12, 18]) { g.beginPath(); g.arc(0, -26, r, 0, Math.PI); ink(ghost ? PALE : GOLD, ghost ? 0.6 : 1, 1.8); } seg(0, 0, 0, -28, ghost ? PALE : GOLD, ghost ? 0.6 : 1, 2.4); seg(-9, 0, 9, 0, ghost ? PALE : GOLD, ghost ? 0.6 : 1, 2.4); if (!ghost) for (const q of [-18, -12, -6, 0, 6, 12, 18]) { ell(q, -28, 1.8, 1.8); fill('rgb(255,236,180)'); } }
    g.setLineDash([]); });

  /** 王的美食：盘里的烤肉、饼、葡萄、酒壶酒杯；菜：绿叶、豆子、水罐 */
  const plate = (x, y, w) => { ell(x, y, w, w * 0.2); fill('#8a6a32'); ink('255,230,160', 1, 1.3); ell(x, y - 1, w * 0.8, w * 0.13); ink('255,230,160', 0.5, 0.8); };
  const meat = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); plate(0, 0, 25); shape([[-18, -3], [-19, -17, -2, -17], [15, -17, 17, -3]]); g.closePath(); fill('#a8583e'); ink('255,206,150', 1, 1.3); seg(12, -9, 23, -16, '244,232,206', 1, 3); ell(24, -17, 2.4, 2.4); fill('rgb(244,232,206)'); for (const q of [-10, -3, 4]) { g.beginPath(); g.arc(q, -5, 7, 3.6, 4.8); ink('90,34,24', 0.9, 1.1); } });
  const grapes = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); plate(0, 0, 17); for (const [u, v] of [[-7, -4], [0, -4], [7, -4], [-4, -10], [4, -10], [0, -15]]) { ell(u, v, 4, 4); fill('#7a4a92'); ink('226,196,250', 1, 0.9); } });
  const bread = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 4; n++) { ell(n % 2, -2 - n * 4, 14, 4); fill('#b98a4e'); ink('255,232,180', 1, 1); } });
  const wine = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); vessel(2, 0, 0, 1); vessel(1, 18, 0, 0.8); ell(18, -17.4, 6, 1.6); fill('#8a2f4a'); });
  const greens = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-22, -9], [-18, 2, 0, 2], [18, 2, 22, -9]]); g.closePath(); fill('#7a5638'); ink('250,214,160', 1, 1.2); for (let n = 0; n < 9; n++) { const t = Math.PI * (1.1 + (n / 8) * 0.8), u = Math.cos(t) * 13, v = -9 + Math.sin(t) * 14; shape([[u * 0.4, -8], [u * 1.4 - 5, v * 0.7, u * 1.3, v], [u * 1.2 + 5, v * 0.7, u * 0.4, -8]]); g.closePath(); fill(n % 2 ? '#3f6a3e' : '#4f8248'); ink(LEAF, 1, 0.9); } });
  const beans = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-15, -7], [-12, 2, 0, 2], [12, 2, 15, -7]]); g.closePath(); fill('#7a5638'); ink('250,214,160', 1, 1.2); for (let n = 0; n < 9; n++) { ell(-10 + (n % 5) * 5 + (n > 4 ? 2.5 : 0), -8 - (n > 4 ? 3.6 : 0), 2.6, 2.2); fill('#c8b070'); ink('255,240,200', 0.9, 0.6); } });
  const water = (x, y, k = 1) => { jar(x, y, 28 * k, 1); at(x + 20 * k, y, 0, () => { g.scale(k, k); shape([[-8, -12], [-7, 0, 0, 0], [7, 0, 8, -12]]); g.closePath(); fill('#5a4a40'); ink('250,214,160', 1, 1.1); ell(0, -11, 7, 1.8); fill('#8fc0e6'); }); };
  const table = (x, y, w, c = '#4b3a2c') => { box(x - w / 2, y, w, 7, c, GOLD, 1, 1.4); for (const e of [-1, 1]) seg(x + e * (w / 2 - 8), y + 7, x + e * (w / 2 - 8), y + 27, GOLD, 1, 2.6); };
  const feast = (x, y, k = 1) => { bread(x - 52 * k, y, k); meat(x - 12 * k, y - 4 * k, k); grapes(x + 27 * k, y - 3 * k, k); wine(x + 52 * k, y, k); };
  const plain = (x, y, k = 1) => { greens(x - 24 * k, y - 2 * k, k); beans(x + 12 * k, y - 2 * k, k); water(x + 40 * k, y, k); };

  /** 平顶的泥砖房 */
  const house = (x, gy, w, h, lit = 1, c = '#17233f') => { box(x - w / 2, gy - h, w, h, c, PALE, 0.8, 1.1); seg(x - w / 2 - 2, gy - h, x + w / 2 + 2, gy - h, PALE, 1, 2); for (let y = 8; y < h; y += 8) seg(x - w / 2, gy - h + y, x + w / 2, gy - h + y, PALE, 0.14, 0.5); for (const e of w > 26 ? [-0.24, 0.2] : [0]) box(x + e * w - 3, gy - h + 9, 6, 7, `rgba(${GOLD},${0.75 * lit})`, GOLD, 0.8, 0.7); };
  const crenels = (x0, x1, y, c = GOLD, s = 11) => { for (let x = x0; x < x1 - s * 0.5; x += s) { path([[x, y], [x, y - 4], [x + s * 0.17, y - 4], [x + s * 0.17, y - 7], [x + s * 0.45, y - 7], [x + s * 0.45, y - 4], [x + s * 0.62, y - 4], [x + s * 0.62, y]]); g.closePath(); fill('#1b2850'); ink(c, 0.9, 0.8); } };
  /** 阶梯形的高塔：巴比伦的神庙。原点在底边中间 */
  const zig = (x, gy, k, lit = 1) => at(x, gy, 0, () => { g.scale(k, k); let y = 0; for (let n = 0; n < 6; n++) { const w = 150 - n * 23, h = n ? 17 : 30; y -= h; box(-w / 2, y, w, h, n % 2 ? '#1a2750' : '#17213f', PALE, 0.9, 1.1); for (let q = -w / 2 + 8; q < w / 2; q += 9) seg(q, y + 3, q, y + h - 2, PALE, 0.22, 0.7); } box(-14, y - 19, 28, 19, '#24468a', GOLD, 1, 1.3); box(-4, y - 12, 8, 12, `rgba(${GOLD},${0.85 * lit})`, GOLD, 1, 0.9); path([[-15, 0], [15, 0], [7, y], [-7, y]]); g.closePath(); fill('#22305c'); ink(GOLD, 0.8, 1); for (let n = 1; n < 22; n++) { const q = n / 22; seg(lerp(-15, -7, q), y * q, lerp(15, 7, q), y * q, GOLD, 0.45, 0.8); } });
  /** 巴比伦的城门：两座塔，中间门洞，蓝釉砖上一排排小花 */
  const gate = (x, gy, k, open = 1) => at(x, gy, 0, () => { g.scale(k, k); box(-34, -84, 68, 84, '#1b3568', LAMP, 0.9, 1.3); crenels(-33, 34, -84); for (const e of [-1, 1]) { box(e * 50 - 19, -108, 38, 108, '#1f3f7c', LAMP, 1, 1.4); crenels(e * 50 - 18, e * 50 + 20, -108); for (const y of [-98, -62, -26]) { seg(e * 50 - 19, y - 7, e * 50 + 19, y - 7, GOLD, 0.8, 1); seg(e * 50 - 19, y + 7, e * 50 + 19, y + 7, GOLD, 0.8, 1); rosettes(e * 50 - 19, e * 50 + 19, y, 12.6, 5); } } g.beginPath(); g.moveTo(-19, 0); g.lineTo(-19, -46); g.arc(0, -46, 19, Math.PI, TAU); g.lineTo(19, 0); g.closePath(); fill(open ? '#e0aa62' : '#070b18'); ink(GOLD, 1, 1.8); rosettes(-32, 32, -75, 12.8, 5); });
  const wall = (x0, x1, gy, h) => { box(x0, gy - h, x1 - x0, h, '#141e3c', PALE, 0.8, 1.1); bricks(x0, x1, gy - h, gy, 0.16, PALE, 16, 8); crenels(x0, x1, gy - h, PALE, 13); };
  const night = (gy, day = 0) => { sky(1 - day * 0.8); dawn(day); hills(gy, L, R, 0.7); ground(gy + 6, '#141c37'); };
  return { bread, bricks, box, beans, crenels, crown, feast, flame, floor, foe, folk, four, gate, gold, gone, grapes, greens, ground, hall, haze, house, king, lamp, meat, night, off, pal, pillar, plain, plate, reed, rings, room, rosettes, shape, shine, table, tablet, throne, torch, vessel, wall, water, wave, wedge, wine, zig };
}

export const BEATS = [
  { at: '来到耶路撒冷，把城围住', set: 'siege', dur: 7, p: { near: 1 } },
  { at: '一部分器皿交在他手里', set: 'temple', dur: 7, p: { out: 1 } },
  { at: '收在库房里', set: 'shinar', dur: 7.5, p: {} },
  { at: '王吩咐太监长亚施毗拿', set: 'pick', dur: 7, p: { up: 1 } },
  { at: '迦勒底人的文字和语言', set: 'write', dur: 7.5, p: {} },
  { at: '是王自己吃的美食', set: 'share', dur: 6, p: { down: 1 } },
  { at: '三年期满', set: 'years', dur: 8, p: {} },
  { at: '四个犹大人', set: 'names', dur: 6, p: { show: 1 } },
  { at: '太监长给他们改了名字', set: 'names', dur: 7, p: { show: 1, tag: 1 } },
  { at: '但以理心里定意', set: 'refuse', dur: 6, p: { back: 1 } },
  { at: '对但以理有好感', set: 'favor', dur: 6, p: { warm: 1 } },
  { at: '我怕我的主', set: 'favor', dur: 6.5, p: { warm: 0.35, fear: 1 } },
  { at: '给我们蔬菜吃，给我们水喝', set: 'ask', dur: 6, p: { in: 1 } },
  { at: '然后让你看看我们的样子', set: 'test', dur: 6, p: { look: 1 }, eye: 1 },
  { at: '就试了他们十天', set: 'test', dur: 8, p: { look: 0, days: 1 } },
  { at: '身体也更肥壮', set: 'test', dur: 6, p: { days: 1, well: 1 } },
  { at: '美食和酒拿走', set: 'swap', dur: 6.5, p: { go: 1 } },
  { at: '各样书籍与学问', set: 'learn', dur: 7, p: { lit: 1 } },
  { at: '各样的异象和梦', set: 'dream', dur: 7.5, p: { clear: 1 } },
  { at: '没有一个比得上', set: 'before', dur: 7, p: { pick: 1 } },
  { at: '强十倍', set: 'ten', dur: 7.5, p: {} },
  { at: '直到古列王元年', set: 'cyrus', dur: 8, p: {} },
];
const START = { siege: { near: 0 }, temple: { out: 0 }, shinar: {}, pick: { up: 0 }, write: {}, share: { down: 0 }, years: {}, names: { show: 0, tag: 0 }, refuse: { back: 0 }, favor: { warm: 0, fear: 0 }, ask: { in: 0 }, test: { look: 0, days: 0, well: 0 }, swap: { go: 0 }, learn: { lit: 0 }, dream: { clear: 0 }, before: { pick: 0 }, ten: {}, cyrus: {} };

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky } = K;
  const C = court(K), { box, crown, feast, folk, four, gate, gold, gone, ground, hall, haze, house, king, lamp, night, off, pal, plain, rings, room, shape, shine, table, tablet, throne, torch, vessel, wall, wave, zig } = C;
  /** 耶路撒冷的殿：平顶的长方大屋，门前两根柱子 */
  const temple = (x, gy, k, lit = 1) => at(x, gy, 0, () => { g.scale(k, k); box(-30, -52, 60, 52, '#22305a', GOLD, 1, 1.4); C.bricks(-30, 30, -52, 0, 0.25, GOLD, 12, 7); seg(-34, -52, 34, -52, GOLD, 1, 3); box(-9, -34, 18, 34, `rgba(255,216,140,${0.9 * lit})`, GOLD, 1, 1.3); for (const e of [-1, 1]) { box(e * 17 - 3, -38, 6, 38, '#8a6a32', GOLD, 1, 1.2); ell(e * 17, -40, 5.5, 4); fill('#a87c34'); ink(GOLD, 1, 1.2); } });
  const tent = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); path([[-20, 0], [-6, -19], [7, -19], [21, 0]]); g.closePath(); fill('#3a2c52'); ink(OFF, 1, 1.3); path([[-5, 0], [0, -14], [5, 0]]); g.closePath(); fill('#e0aa62'); for (const e of [-13, 14]) seg(e * 0.4, -18, e, 0, OFF, 0.5, 0.8); });
  const sit = (x, y, n, gap) => Array.from({ length: n }, (_, m) => [x + (m - (n - 1) / 2) * gap, y + (m % 2) * 3]);

  return {
    siege({ s, now, p }) {
      night(176); const k = p.near, gy = 178; // 山上的城；营火从四面围上来
      shape([[-20, 262], [60, 190, 96, 150], [200, 128, 304, 150], [340, 190, 420, 262]]); g.closePath(); fill('#1c2748'); ink(SAND, 0.9, 1.3); for (let n = 0; n < 5; n++) { shape([[20 + n * 14, 246 - n * 18], [200, 226 - n * 22, 380 - n * 14, 246 - n * 18]]); ink(SAND, 0.25, 0.8); }
      for (const [x, w, h] of [[118, 30, 40], [146, 26, 54], [252, 28, 50], [280, 32, 38], [172, 22, 44], [228, 24, 40]]) house(x, 150, w, h); haze(200, 100, 100, 80, 0.6); temple(200, 146, 1.3); wall(90, 310, 170, 24); for (const x of [92, 146, 254, 308]) { box(x - 9, 138, 18, 34, '#1b2850', GOLD, 0.95, 1.2); C.crenels(x - 9, x + 9, 138); } box(191, 152, 18, 18, '#4b3a2c', GOLD, 1, 1.3);
      for (let n = 0; n < 74; n++) { const a = (n / 74) * TAU + RND[n][0] * 0.05, r = lerp(2.3, 1, cl(k * 1.35 - RND[n][1] * 0.35)), x = 200 + Math.cos(a) * 176 * r, y = 188 + Math.sin(a) * 46 * r; if (Math.sin(a) < -0.45) continue; light(x, y, 2.7, OFF, 1); }
      for (const [x, y] of [[-6, 214], [48, 240], [120, 256], [282, 256], [352, 240], [406, 214]]) { const e = x < 200 ? -1 : 1; tent(x + e * 160 * (1 - k), y, 0.95); } king(200, lerp(330, 238, k), 1, 7.5);
    },
    temple({ s, now, p }) {
      // 殿里的架子：有的被拿走，只剩一圈空的样子
      room(212); haze(150, 90, 190, 150, 0.7); box(12, -26, 268, 214, '#2a2036', GOLD, 0.95, 1.8); for (const y of [44, 114, 184]) box(12, y, 268, 6, '#4b3a2c', GOLD, 1, 1.2);
      const T = [[1, 0], [3, 1], [6, 2], [8, 3], [12, 4]]; for (let n = 0; n < 15; n++) { const x = 40 + (n % 5) * 53, y = 44 + Math.floor(n / 5) * 70, kind = (n * 3 + Math.floor(n / 5)) % 5, z = 1.35, t = T.find((q) => q[0] === n), c = n % 4 === 1 ? PALE : GOLD; if (!t) { vessel(kind, x, y, z, 0, c); continue; } const e = cl((p.out * 7 - t[1] * 0.8) / 3.4) || 0, m = s < 7 ? ramp(s, 0.4 + t[1] * 0.7, 2.8 + t[1] * 0.7) : 1; if (m > 0.05) vessel(kind, x, y, z, 1); const tx = 312 + (t[1] % 2) * 50, ty = 134 + Math.floor(t[1] / 2) * 44, vx = lerp(x, tx, m), vy = lerp(y, ty, m) - Math.sin(Math.PI * m) * 34; if (m > 0.05) haze(vx, vy - 14, 34, 34, 0.5); vessel(kind, vx, vy, z * lerp(1, 0.86, m), 0, c); }
      for (let n = 0; n < 5; n++) off(312 + (n % 2) * 50, 143 + Math.floor(n / 2) * 44, ramp(s, n * 0.5, 1 + n * 0.5), 4.4); king(342, 54, 1, 8.5); haze(342, 54, 60, 60, 0.6, KING);
    },
    shinar({ s, now }) {
      night(182); moon(66, 40, 1); // 从西边一路搬到东边的塔庙里
      for (const [x, w, h] of [[-330, 60, 40], [-260, 50, 56], [470, 56, 44], [530, 60, 60], [600, 50, 38], [690, 70, 52]]) house(x, 190, w, h); zig(284, 196, 1.28); palm(150, 194, 48, 1); palm(166, 196, 34, 0.9); palm(396, 196, 46, 1); palm(-60, 196, 50, 1); palm(-30, 198, 36, 0.9);
      shape([[L, 262], [60, 262, 180, 236], [250, 222, 284, 196]]); ink(SAND, 0.75, 5); const k = ramp(s, 4.4, 7); // 塔下的门：库房
      box(268, 158, 32, 38, '#0a1022', GOLD, 1, 2); haze(284, 178, lerp(20, 90, k), lerp(20, 70, k), k); if (k > 0.02) for (const [q, x, y] of [[0, 238, 206], [1, 256, 206], [2, 312, 206], [3, 332, 206], [4, 284, 194]]) at(x, y, 0, () => { g.globalAlpha = k; vessel(q, 0, 0, 0.8); g.globalAlpha = 1; });
      const P = (q) => { const u = 1 - q; return [u * u * -40 + 2 * u * q * 150 + q * q * 284, u * u * 262 + 2 * u * q * 250 + q * q * 192]; };
      for (let n = 0; n < 6; n++) { const q = cl(s / 7.5 * 1.5 - 0.02 - n * 0.09, -0.4, 1); if (q >= 0.99) continue; const [x, y] = P(Math.max(-0.2, q)); off(x, y - 4, 1, 3.6); vessel(n % 4, x, y - 11, 0.95); } king(196, 224, 1, 6.6);
    },
    pick({ s, now, p }) {
      night(170, 0.25); wall(L, R, 178, 62); gate(200, 180, 1.12); for (const x of [90, 310]) palm(x, 186, 52, 1); const k = p.up; // 一群人里，一个一个被点出来，走到门前
      const S = [3, 9, 14, 20, 24, 31, 35]; for (let n = 0; n < 40; n++) { const [a, b] = RND[n], x = 24 + (n % 10) * 39 + (a - 0.5) * 16, y = 216 + Math.floor(n / 10) * 14 + b * 6, m = S.indexOf(n); if (m < 0) { folk(x, y, 0.6, 2.8); continue; } const t = s < 7 ? ramp(s, 0.6 + m * 0.7, 2.4 + m * 0.7) : 1; folk(lerp(x, 140 + m * 20, t), lerp(y, 196, t), 1, lerp(2.8, 5, t)); if (t > 0.05) ring(lerp(x, 140 + m * 20, t), lerp(y, 196, t), 9, OFF, t, 1.2); }
      const m = cl((s - 0.4) / 5.4), ox = lerp(40, 356, m); off(s < 6 ? ox : 356, 206 + Math.sin(s * 3) * 3, 1, 6.4); king(200, 150, 1, 7);
    },
    write({ s, now }) {
      room(212); torch(30, 212, 96, now); torch(370, 212, 96, now); const f = cl((s - 0.2) / 6.4); box(80, 208, 240, 9, '#4b3a2c', GOLD, 1, 1.5); haze(200, 100, 190, 150, 0.5); tablet(200, 102, 2.6, { frac: f, rows: 6 });
      { const n = Math.min(35, Math.floor(f * 36)), x = 200 + (-21 + (n % 6) * 8.2) * 2.6, y = 102 + (-27 + Math.floor(n / 6) * 9.67) * 2.6 + Math.abs(Math.sin(s * 9)) * -5 * (f < 1 ? 1 : 0); if (f < 1) C.reed(x + 3, y + 4, 1.1); else C.reed(306, 206, 1); }
      for (const [x, d] of [[104, 1], [300, 2]]) tablet(x === 104 ? 104 : 292, 226, 0.42, { seed: d }); four([[164, 234], [188, 238], [212, 238], [236, 234]]); off(338, 226, 1, 6);
    },
    share({ s, now, p }) {
      hall(); const k = p.down; box(92, 90, 216, 9, '#5a4526', GOLD, 1, 1.6); for (const x of [102, 298]) seg(x, 99, x, 112, GOLD, 1, 3); box(74, 112, 252, 8, '#2d3762', GOLD, 1, 1.2); feast(200, 89, 1.2); king(200, 40, 1, 8); haze(200, 28, 90, 60, 0.6, KING); table(200, 206, 250); // 王桌上有什么，就照样分一份下来
      for (const [n, f] of [[0, (x, y) => C.bread(x, y, 1.2)], [1, (x, y) => C.meat(x, y - 4, 1.2)], [2, (x, y) => C.grapes(x, y - 4, 1.2)], [3, (x, y) => C.wine(x, y, 1.2)]]) { const t = s < 6 ? ramp(s, 0.4 + n * 0.8, 2.6 + n * 0.8) : 1, x = [138, 186, 232, 262][n]; if (t > 0.01) { g.globalAlpha = cl(t * 4); f(x, lerp(89, 205, t)); g.globalAlpha = 1; } if (t > 0.02 && t < 0.98) seg(x, 120, x, lerp(89, 205, t) - 30, GOLD, 0.5, 1); }
      four([[128, 244], [160, 248], [232, 248], [264, 244]]); for (const x of [96, 72, 296, 322, 344]) folk(x, 245, 1, 4);
    },
    years({ s, now }) {
      room(212); for (let n = 0; n < 3; n++) { // 三扇窗，同一棵枣椰树一年比一年高
        const x = 78 + n * 122, a = ramp(s, 0.2 + n * 2, 1.4 + n * 2), h = 34 + n * 23; g.save(); g.beginPath(); g.rect(x - 46, 12, 92, 120); g.clip(); const q = g.createLinearGradient(0, 12, 0, 132); q.addColorStop(0, '#2f5088'); q.addColorStop(1, '#c08a5c'); g.fillStyle = '#16264a'; g.fillRect(x - 46, 12, 92, 120); for (let m = 0; m < 9; m++) { const [u, v] = RND[n * 9 + m]; ell(x - 42 + u * 84, 18 + v * 90, 1.2, 1.2); fill(`rgba(${LAMP},0.8)`); } g.globalAlpha = a; g.fillStyle = q; g.fillRect(x - 46, 12, 92, 120); const t = cl((s - 0.4 - n * 2) / 2), sx = x - 40 + 80 * (s > 7.9 || t >= 1 ? 0.72 : t), sy = 60 - Math.sin(Math.PI * cl((sx - x + 40) / 80)) * 30; haze(sx, sy, 30, 30, 1); ell(sx, sy, 6.5, 6.5); fill('#ffe29e'); g.fillStyle = '#5a4a44'; g.fillRect(x - 46, 120, 92, 14); palm(x - 4, 122, h * lerp(0.7, 1, t), 1); if (n) for (const e of [-3, 2, 7]) { ell(x - 4 + h * 0.1 + e, 122 - h * lerp(0.7, 1, t) + 6, 2, 3); fill('#d08a3e'); } g.globalAlpha = 1; g.restore(); g.beginPath(); g.rect(x - 46, 12, 92, 120); ink(GOLD, 1, 3); seg(x - 52, 133, x + 52, 133, GOLD, 1, 4); }
      const m = cl((s - 0.4) / 6.6); for (let q = 0; q < m; q += 0.035) { ell(lerp(52, 306, q), 238 + (Math.round(q / 0.035) % 2) * 5, 2.4, 1.4); fill(`rgba(${GOLD},0.75)`); } const x = lerp(52, 306, m), r = lerp(0.7, 1.25, m); four([[x + 10, 222], [x - 8, 226], [x - 24, 222], [x - 40, 226]], 1, r); king(362, 176, 1, 8.5); haze(362, 176, 50, 50, 0.6, KING); box(336, 190, 52, 22, '#3a2c52', GOLD, 1, 1.4);
    },
    names({ s, now, p }) {
      room(212); torch(8, 212, 90, now); torch(392, 212, 90, now); const X = [80, 160, 240, 320]; // 写着旧名字的陶片翻过来，成了巴比伦的泥板；底下的光没有换
      for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 50]; folk(-10 + a * 420, 244 + b * 14, 0.45, 2.6); }
      X.forEach((x, n) => { const a = ramp(p.show * 4, n * 0.7, 1.2 + n * 0.7), t = p.tag >= 0.999 ? 1 : cl(p.tag * 2.6 - n * 0.5), w = Math.abs(Math.cos(t * Math.PI)); haze(x, 176, 60, 60, 0.6 * a, n ? PAL : GOLD); at(x, 76, 0, () => { g.scale(Math.max(0.05, w), 1); if (t < 0.5) { g.globalAlpha = a; path([[-24, -26], [-8, -35], [17, -30], [28, -12], [22, 14], [27, 26], [4, 35], [-19, 28], [-28, 6]]); g.closePath(); fill('#9a5f42'); ink('250,206,160', 1, 1.5); for (let m = 0; m < 3; m++) for (let q = 0; q < 4; q++) { const [a, b, c] = RND[n * 12 + m * 4 + q], u = -15 + q * 9.4, v = -14 + m * 15; shape([[u - 3, v - 4], [u + a * 6, v - 6, u + 3, v + b * 5], [u, v + 6, u - 2 - c * 3, v + 4]]); ink('40,22,16', 0.95, 1.7); } g.globalAlpha = 1; } else tablet(0, 0, 0.98, { rows: 4, seed: n + 3 }); }); seg(x, 112, x, 158, t > 0.5 ? OFF : GOLD, 0.8 * a, 1.4); if (n) pal(x, 176, a, 8.4); else gold(x, 176, a, 10); rings(x, 176, a, now, n ? PAL : GOLD, 2, 15); });
      if (p.tag > 0.02) { off(lerp(40, 366, cl(p.tag * 1.1)), 138, cl(p.tag * 5), 6.4); }
    },
    refuse({ s, now, p }) {
      hall(); const k = p.back; table(138, 184, 210); feast(138, 183, 1.5); king(138, 112, 1, 7.5); haze(138, 112, 70, 60, 0.6, KING); g.setLineDash([2, 6]); seg(138, 122, 138, 144, KING, 0.9, 1.4); g.setLineDash([]); const x = lerp(196, 318, k); // 退开一步，光收得更稳
      g.setLineDash([3, 5]); seg(196, 232, x - 26, 232, GOLD, 0.7 * k, 1.3); g.setLineDash([]); haze(x, 226, 80 * k + 20, 60 * k + 20, 0.8); gold(x, 226, 1, 8.5); ring(x, 226, 20, GOLD, k, 2.6); ring(x, 226, 26, GOLD, 0.6 * k, 1.2); for (let n = 0; n < 3; n++) pal(352 + n * 15, 238 + (n % 2) * 7, 1, 5); off(318, 172, ramp(s, 1.6, 3), 6.6); if (s > 2.4) wave(x, 218, -Math.PI / 2, now, GOLD, ramp(s, 2.4, 3.4), 3, 34, 0.7); for (let n = 0; n < 6; n++) folk(54 + n * 26, 236 + (n % 2) * 6, 0.9, 3.8);
    },
    favor({ s, now, p }) {
      room(212); torch(20, 212, 96, now); const w = p.warm, f = p.fear; shine(150, 214, 90, w * 0.9); // 上面来的光把两点光连在一起
      const sh = Math.sin(now * 13) * 1.6 * f, ox = lerp(180, 236, f), oy = 212; gold(110, 216, 1, 8.5); rings(110, 216, 0.6, now); seg(120, 216, ox - 10, oy, '255,226,158', 0.9 * w, 2.4); for (let n = 0; n < 4; n++) { const q = (now * 0.35 + n / 4) % 1; ell(lerp(120, ox - 10, q), lerp(216, oy, q), 2, 2); fill(`rgba(255,240,200,${w})`); }
      off(ox + sh, oy, 1, 8.5 - f * 1.5);
      if (f > 0.02) { g.globalAlpha = f; haze(306, 60, 150, 130, 0.8, KING); throne(306, 78, 0.95); king(306, 66, 1, 9); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; ring(lerp(296, ox, q), lerp(120, oy, q), 8 + q * 8, KING, 0.9 * Math.sin(Math.PI * q), 1.5); } for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU, k = 15 + 5 * Math.abs(Math.sin(now * 4 + n)); seg(ox + Math.cos(t) * 12, oy + Math.sin(t) * 12, ox + Math.cos(t) * k, oy + Math.sin(t) * k, KING, 0.9, 1.3); } // 他怕的事：头丢掉，光灭了
        g.globalAlpha = 1; const e = ramp(s, 2.6, 4.4) * f; if (e > 0) { g.setLineDash([2, 5]); seg(ox + 14, oy + 4, lerp(ox + 14, 318, e), lerp(oy + 4, 232, e), OFF, 0.9 * e, 1.2); g.setLineDash([]); const m = ramp(s, 4.4, 5.8); off(lerp(ox, 334, e), lerp(oy, 234, e), 1 - m, 7); gone(334, 234, m, 9); for (let n = 0; n < 5; n++) { const q = (now * 0.3 + n / 5) % 1; ell(334 + Math.sin(q * 6 + n) * 4, 224 - q * 24, 2 + q * 3, 1.6 + q * 2); ink(PALE, 0.5 * m * (1 - q), 0.9); } } for (const [x, y] of [[62, 232], [78, 238], [94, 234]]) pal(x, y, 0.95, 5); } else for (const [x, y] of [[62, 232], [78, 238], [94, 234]]) pal(x, y, 0.95, 5);
    },
    ask({ s, now, p }) {
      room(212); torch(20, 212, 96, now); torch(384, 212, 96, now); const k = p.in; haze(204, 150, 150, 90, 0.6 * k, LEAF); table(200, 172, 232); C.greens(134, 170, lerp(0.3, 1.9, ramp(s, 0.3, 1.8))); C.beans(206, 170, lerp(0.3, 1.7, ramp(s, 1.1, 2.6))); C.water(256, 171, lerp(0.3, 1.6, ramp(s, 1.9, 3.4))); four([[92, 226], [70, 236], [50, 230], [32, 238]], 1, 1.25); off(318, 226, 1, 7.4); wave(96, 226, 0, now, GOLD, 1, 3, 40, 0.7);
    },
    test({ s, now, p, B }) {
      room(216); const n10 = p.days >= 0.999 && p.well > 0 ? 10 : B.p.days && !B.p.well ? cl((s - 0.2) / 6.6) * 10 : 10 * p.days; seg(200, 74, 200, 216, GOLD, 0.35, 1);
      for (let n = 0; n < 10; n++) { const x = 47 + n * 34, on = cl(n10 - n); ring(x, 34 - Math.sin((n / 9) * Math.PI) * 14, 9, PALE, 0.5, 1); if (on > 0) { const y = 34 - Math.sin((n / 9) * Math.PI) * 14; haze(x, y, 28 * on, 28 * on, 0.7); ell(x, y, 7.5 * on, 7.5 * on); fill('#ffe29e'); for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU; seg(x + Math.cos(t) * 10, y + Math.sin(t) * 10, x + Math.cos(t) * 13.5, y + Math.sin(t) * 13.5, '255,226,158', on, 1.2); } } } // 十天，一天一个太阳
      const w = p.well; table(100, 156, 164); table(300, 156, 172); { const a = B.eye ? ramp(s, 0.6, 2.6) : 1, b = B.eye ? ramp(s, 1.8, 3.8) : 1; if (a > 0.01) plain(98, 155 - 30 * (1 - a), 1.35 * a); if (b > 0.01) feast(296, 155 - 30 * (1 - b), 1.15 * b); } haze(100, 214, lerp(60, 120, w), lerp(40, 70, w), 0.4 + 0.8 * w); four([[70, 212], [100, 218], [130, 212], [44, 218]], 1, lerp(1.05, 1.75, w)); for (let n = 0; n < 7; n++) folk(240 + n * 21, 212 + (n % 2) * 8, lerp(1, 0.62, w), lerp(4.6, 3.8, w)); if (w > 0.05) for (const [x, y] of [[70, 212], [100, 218], [130, 212], [44, 218]]) ring(x, y, 14 + Math.sin(now * 2) * 1, GOLD, 0.6 * w, 1);
      const e = p.look, ox = B.eye ? 200 + Math.sin(s * 1.5) * 26 * (1 - ramp(s, 4.8, 6)) : 200; off(ox, 236, 1, 7); if (e > 0.02) for (const dd of [-1, 1]) { path([[ox, 236], [200 + dd * 165, 196], [200 + dd * 165, 234]]); g.closePath(); fill(`rgba(${OFF},${0.14 * e})`); for (const y of [196, 234]) { g.setLineDash([3, 5]); seg(ox, 236, 200 + dd * 165, y, OFF, 0.8 * e, 1.2); g.setLineDash([]); } }
    },
    swap({ s, now, p }) {
      room(212); torch(200, 150, 60, now); const k = p.go; box(312, 40, 76, 172, '#33264a', GOLD, 1, 2.6); path([[312, 212], [334, 190], [366, 190], [388, 212]]); g.closePath(); fill('#4a3a5c'); box(334, 62, 32, 128, '#5a4056', GOLD, 0.7, 1); haze(350, 120, 40, 60, 0.6); C.torch(350, 190, 64, now); table(150, 176, 250); const e = ramp(s, 2.6, 5.2); if (e > 0) { g.globalAlpha = e; haze(130, 160, 120, 60, 0.6 * e, LEAF); plain(128, lerp(120, 175, e), 1.9); g.globalAlpha = 1; } // 美食一样样端出门，菜摆上来
      [[C.bread, 60], [C.meat, 118], [C.grapes, 172], [C.wine, 216]].forEach(([f, x], n) => { const t = s < 6.5 ? ramp(s, 0.2 + (3 - n) * 0.5, 2.8 + (3 - n) * 0.5) : 1, tx = 328 + n * 15, vx = lerp(x, tx, t), vy = lerp(172, 206, t) - Math.sin(Math.PI * t) * 26; g.globalAlpha = 1 - ramp(t, 0.72, 1); f(vx, vy, lerp(1.4, 0.8, t)); g.globalAlpha = 1; }); off(lerp(248, 300, k), 226, 1, 7.4); four([[90, 232], [122, 238], [154, 232], [186, 238]], 1, 1.3);
    },
    learn({ s, now, p }) {
      room(212); const k = p.lit; box(14, -8, 372, 164, '#2a2036', GOLD, 0.95, 1.8); for (const y of [46, 101, 156]) box(14, y, 372, 5, '#4b3a2c', GOLD, 1, 1.1); // 一架子泥板；板上的字一行行流到四点光里
      for (let n = 0; n < 24; n++) { const x = 40 + (n % 8) * 46, y = 26 + Math.floor(n / 8) * 55, on = cl(k * 1.6 - RND[n][0] * 0.6); g.globalAlpha = lerp(0.5, 1, on); tablet(x, y, 0.5, { seed: n, rows: 4, lit: on * 0.7 }); g.globalAlpha = 1; }
      const P = [[200, 206], [130, 214], [270, 214], [334, 208]]; shine(214, 216, 170, k * 0.55); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 60], T = P[n % 4], q = (now * 0.2 + a) % 1, x0 = 30 + b * 340, y0 = 20 + Math.floor(c * 3) * 55, u = 1 - q, x = u * u * x0 + 2 * u * q * lerp(x0, T[0], 0.3) + q * q * T[0], y = u * u * y0 + 2 * u * q * 170 + q * q * (T[1] - 8); C.wedge(x, y, a * 0.6, '255,232,170', k * Math.sin(Math.PI * q), 1.3); } four(P, 1, lerp(1.1, 1.5, k)); P.forEach(([x, y], n) => rings(x, y, k, now + n, n ? PAL : GOLD, 2, 14));
    },
    dream({ s, now, p }) {
      sky(1); g.fillStyle = '#1a1d38'; g.fillRect(L, 204, R - L, 500); seg(L, 204, R, 204, GOLD, 0.85, 1.4); C.bricks(L, R, 204, 290, 0.14); const k = p.clear; box(112, 224, 150, 14, '#4b3768', GOLD, 1, 1.4); box(118, 214, 34, 11, '#c9b9de', GOLD, 1, 1.1); haze(200, 212, 90, 50, 0.7); gold(200, 212, 1, 8); // 三团梦：先是一团雾，慢慢看得清
      [[82, 78, 0], [200, 54, 1], [318, 78, 2]].forEach(([x, y, kind], n) => { const c = ramp(s, 0.6 + n * 1.5, 3.2 + n * 1.5) * (s < 7.4 ? 1 : 1), r = 50; for (let m = 1; m < 6; m++) { const q = m / 6; ell(lerp(200, x, q), lerp(204, y + 40, q), 2 + q * 4, 2 + q * 3); ink(GOLD, 0.4 + 0.5 * c, 1.1); } ell(x, y, r + 4, r); fill('#1b2b56'); g.save(); ell(x, y, r + 4, r); g.clip();
        if (kind === 0) { g.fillStyle = '#22406a'; g.fillRect(x - 60, y + 20, 120, 40); palm(x - 4, y + 34, 58, 1); seg(x - 60, y + 28, x + 60, y + 28, LEAF, 1, 1.4); } else if (kind === 1) { for (let m = 0; m < 12; m++) { const [a, b] = RND[m + 90], u = x - 42 + a * 84, v = y - 34 + b * 66; light(u, v, 2.2, m % 3 ? LAMP : GOLD, 1); seg(u - 6, v, u + 6, v, LAMP, 0.7, 0.8); seg(u, v - 6, u, v + 6, LAMP, 0.7, 0.8); } } else { g.fillStyle = '#1d4a78'; g.fillRect(x - 60, y - 4, 120, 60); for (let m = 0; m < 5; m++) { const pts = []; for (let q = -58; q <= 58; q += 6) pts.push([x + q, y - 2 + m * 11 + Math.sin(q * 0.12 + now + m) * 4]); path(pts); ink(LAMP, 1 - m * 0.13, 1.5); } }
        if (c < 0.99) for (let m = 0; m < 10; m++) { const [a, b] = RND[m + n * 10 + 120]; ell(x - 44 + a * 88 + Math.sin(now * 0.6 + m) * 4, y - 40 + b * 80, 30, 17); fill(`rgba(120,134,172,${0.62 * (1 - c)})`); } g.restore(); ell(x, y, r + 4, r); ink(GOLD, 0.45 + 0.55 * c, 1.8); });
    },
    before({ s, now, p }) {
      hall(); throne(200, 96, 0.95); haze(200, 86, 130, 110, 0.6, KING); king(200, 82, 1, 9.5); box(132, 200, 136, 10, '#2d3762', GOLD, p.pick, 1.3); const k = p.pick; for (let n = 0; n < 22; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (58 + Math.floor(n / 2) * 13), y = 222 + (Math.floor(n / 2) % 3) * 11; folk(x + e * 24 * k, y + 5 * k, lerp(1, 0.42, k), 3.6); } four([[184, lerp(226, 188, k)], [152, lerp(230, 190, k)], [216, lerp(226, 188, k)], [248, lerp(230, 190, k)]], 1, lerp(0.75, 1.45, k)); off(296, 196, 1, 6); wave(200, 92, Math.PI / 2, now, KING, 1 - 0.3 * k, 3, 72, 0.8);
    },
    ten({ s, now }) {
      hall(); king(200, 34, 1, 9); haze(200, 34, 80, 60, 0.6, KING); box(18, 128, 116, 78, '#2a2450', GOLD, 0.9, 1.3); box(160, 128, 226, 78, '#2a2450', GOLD, 0.9, 1.3); // 同样的问题：那边答出一盏灯，这边答出十盏
      lamp(72, 122, 1.4, now, ramp(s, 0.6, 1.6)); for (let n = 0; n < 10; n++) lamp(182 + (n % 5) * 43, n < 5 ? 122 : 80, 1.3, now + n, ramp(s, 1.6 + n * 0.42, 2.4 + n * 0.42)); for (let n = 0; n < 5; n++) seg(162 + n * 43, 87, 204 + n * 43, 87, GOLD, 0.9, 1.6); for (let n = 0; n < 14; n++) folk(28 + (n % 7) * 16, 226 + Math.floor(n / 7) * 14, 0.9, 3.8); four([[240, 230], [270, 234], [300, 230], [330, 234]], 1, 1.45); for (const x of [72, 272]) { g.setLineDash([2, 6]); seg(200, 48, x, 68, KING, 0.8, 1.2); g.setLineDash([]); }
    },
    cyrus({ s, now }) {
      const k = ramp(s, 0, 7.4); night(170, 0.35); wall(L, R, 200, 58); for (const [x, w, h] of [[30, 40, 84], [80, 34, 100], [330, 40, 92], [376, 36, 78], [-70, 50, 90], [470, 50, 96]]) house(x, 146, w, h - 58); gate(200, 204, 1.02); const A = (q) => [lerp(-60, 460, q), 88 - Math.sin(Math.PI * cl(q)) * 52]; g.setLineDash([3, 6]); g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) g.lineTo(...A(q)); ink(GOLD, 0.6, 1.1); g.setLineDash([]); // 王冠一顶一顶过去，但以理还在门口
      for (let n = 0; n < 4; n++) { const q = lerp(-0.12 - n * 0.2, 0.96 - n * 0.16, k), a = A(q), last = n === 3; if (q < -0.1) continue; const m = last ? 1 : 1 - 0.65 * cl((q - 0.5) * 3); light(a[0], a[1], last ? 9 : 7.5, last ? CYRUS : KING, m); crown(a[0], a[1] - 12, last ? 1.05 : 0.85, last ? CYRUS : GOLD, m); } haze(200, 214, 110, 60, 0.8); gold(200, 214, 1, 9); rings(200, 214, 1, now); for (let n = 0; n < 16; n++) folk(20 + n * 24 + RND[n][0] * 8, 236 + RND[n][1] * 18, Math.abs(n - 7.5) < 1.6 ? 0 : 0.8, 2.8);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
