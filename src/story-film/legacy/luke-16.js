// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《路加福音》第 16 章故事版的画面：改借据的管家、两个主人、大门口的拉撒路。第 17、18 章从这里拿共用的布景（tools）。
// 光的说法（照第 15 章）：耶稣 = 金，门徒 = 稍大的蓝白，法利赛人 = 淡紫，约翰 = 橙。
// 故事里：主角（管家、拉撒路）= 金；当家的（主人、财主）= 橙；欠债的、邻居、狗旁边的路人 = 蓝白；亚伯拉罕 = 更大的暖白金光；妻子 = 淡粉。
// 上帝只画成光。阴间照经文只画火焰、深渊和远远的光。财主的五个兄弟是浅一点的橙。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

export const SEEK = '236,158,96', TEAL = '150,206,196', PHAR = '192,166,232', GRAIN = '222,190,112', RED = '226,120,92', ROSE = '242,186,206', ABRA = '255,238,200', KIN = '246,196,150';
export const RND = (() => { const r = seeded(1607); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();
export const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };

/** 第 16–18 章共用的东西 */
export function tools(K) {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const P = props(K), { haze, shape } = P;
  const one = (c, r0) => (x, y, a = 1, r = r0) => light(x, y, r, c, a);
  const gold = one(GOLD, 5.4), seek = one(SEEK, 5.6), folk = one(LAMP, 2.9), phar = one(PHAR, 4.2), rose = one(ROSE, 4.6);
  const rings = (x, y, a, c, n, r0, now) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const jesus = (x, y, now, a = 1) => { gold(x, y, a, 6.4); rings(x, y, a, GOLD, 4, 13, now); };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 80); };
  const fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  /** 说话：朝 dir 那边传出去的几道弧 */
  const say = (x, y, dir, c, a, now, reach = 34, w = 0.62) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const q = (now * 0.34 + n / 4) % 1; g.beginPath(); g.arc(x, y, 11 + q * reach, dir - w, dir + w); ink(c, 0.95 * (1 - q) * a, 1.4); } };
  /** 看过去：一串小点 */
  const gaze = (x1, y1, x2, y2, c, k, gap = 9) => { const d = Math.hypot(x2 - x1, y2 - y1); for (let q = 12; q < d * k - 6; q += gap) { ell(lerp(x1, x2, q / d), lerp(y1, y2, q / d), 1.2, 1.2); fill(`rgba(${c},0.8)`); } };
  const prints = (Q, t, c, k = 1, gap = 0.045) => { for (let q = 0, n = 0; q < t - 0.03; q += gap, n++) { const [x, y] = Q(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.4 * k, 1.4 * k); fill(`rgba(${c},${lerp(0.3, 0.85, q / Math.max(0.05, t))})`); } };
  const road = (Q, w0, w1, a = 1) => { const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = Q(t), [x2, y2] = Q(t + 0.01), d = Math.hypot(x2 - x, y2 - y) || 1, w = lerp(w0, w1, t) / 2, u = t * t * t, n0 = -(y2 - y) / d, nx = lerp(n0, Math.sign(n0) || 1, u), ny = lerp((x2 - x) / d, 0, u); A.push([x + nx * w, y + ny * w]); B.push([x - nx * w, y - ny * w]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(86,78,88,${0.75 * a})`); path(A); ink(GOLD, 0.5 * a, 1); path(B.reverse()); ink(GOLD, 0.5 * a, 1); };
  const tufts = (y0, deep, now, m = 80, c = '150,206,186') => { for (let n = 0; n < m; n++) { const [a, b, q] = RND[n], x = L + a * (R - L), y = y0 + b * deep; for (const d of [-1, 0, 1]) seg(x, y, x + d * (2 + q * 2) + Math.sin(now + x) * 0.8, y - 4 - q * 5, c, 0.55, 0.8); } };
  /** 撒开的一群人 */
  const crowd = (cx, cy, rx, ry, m, now, a = 1, from = 0, c = LAMP) => { for (let n = 0; n < m; n++) { const [p, q, u] = RND[(n + from) % 260], t = p * TAU, d = Math.sqrt(q); light(cx + Math.cos(t) * d * rx, cy + Math.sin(t) * d * ry + Math.sin(now * 1.3 + n) * 0.6, 2.3 + u * 0.9, c, a); } };
  /** 平顶泥砖房：门是方的，屋外有石阶。底边中间在 (x, y) */
  const house = (x, y, k, now, { lit = 1, open = 1, stairs = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); g.beginPath(); g.rect(-64, -58, 128, 58); fill('#1f2a4a'); ink(PALE, 0.95, 1.3); for (let q = -50, m = 0; q < 0; q += 8, m++) { seg(-64, q, 64, q, PALE, 0.17, 0.5); for (let e = -64 + (m % 2) * 9; e < 64; e += 18) seg(e, q, e, Math.min(0, q + 8), PALE, 0.13, 0.5); }
    seg(-67, -58, 67, -58, GOLD, 0.95, 2.2); seg(-64, -65, 64, -65, PALE, 0.8, 1.2); for (const e of [-64, 64]) seg(e, -58, e, -65, PALE, 0.8, 1.2); for (let e = -58; e < 62; e += 13) { ell(e, -53, 1.9, 1.9); fill('#6a5236'); ink(GOLD, 0.7, 0.7); }
    if (stairs) for (let n = 0; n < 7; n++) { g.beginPath(); g.rect(-64 - 5 * (6 - n) - 4, -8.2 * (n + 1), 5 * (6 - n) + 4, 8.2); fill('#2a3757'); ink(PALE, 0.7, 0.8); }
    for (const e of [-44, 34]) { g.beginPath(); g.rect(e, -40, 11, 12); fill('#0a1022'); g.beginPath(); g.rect(e, -40, 11, 12); fill(`rgba(${GOLD},${lit * 0.8})`); ink(GOLD, 0.95, 1); }
    g.beginPath(); g.rect(-12, -37, 24, 37); fill('#070b17'); if (open > 0.01) { g.beginPath(); g.rect(-12, -37, 24, 37); fill(`rgba(240,196,118,${open})`); } g.beginPath(); g.rect(-12, -37, 24, 37); ink(GOLD, 0.9, 1.4); seg(-17, -38, 17, -38, WOOD, 1, 3.4);
    if (open < 0.6) { for (const e of [-4, 4]) seg(e, -35, e, -1, WOOD, 0.6 * (1 - open), 1); seg(-11, -14, 11, -14, WOOD, 0.6 * (1 - open), 1.2); }
  });
  /** 屋里：泥砖墙、木梁、地面在 y */
  const room = (y, wall = '#18213f', floor = '#1f2847') => { g.fillStyle = wall; g.fillRect(L - 100, -400, R - L + 200, 1100); for (let q = -90, m = 0; q < y; q += 14, m++) { seg(L, q, R, q, PALE, 0.16, 0.6); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, q, x, Math.min(y, q + 14), PALE, 0.13, 0.6); } g.fillStyle = floor; g.fillRect(L - 100, y, R - L + 200, 500); seg(L, y, R, y, PALE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, y + n * (5 + n), R, y + n * (5 + n), PALE, 0.18, 0.7); seg(L, 14, R, 14, WOOD, 0.9, 4); for (let n = -7; n < 15; n++) { ell(n * 56 + 20, 22, 4, 4); fill('#4a3826'); ink(WOOD, 0.9, 1); } };
  const loaf = (x, y, w = 8) => { ell(x, y + w * 0.12, w, w * 0.48); fill('#7a5430'); ell(x, y, w, w * 0.46); fill('#bf9050'); ink('250,222,168', 1, 1); for (const [u, v, r] of [[-0.45, -0.04, 0.14], [0.08, -0.2, 0.11], [0.42, 0.07, 0.15], [-0.06, 0.17, 0.12]]) { ell(x + u * w, y + v * w, w * r, w * r * 0.55); fill('rgba(112,68,34,0.8)'); } };
  const cup = (x, y, k = 1) => { shape([[x - 4 * k, y - 7 * k], [x - 4 * k, y, x, y], [x + 4 * k, y, x + 4 * k, y - 7 * k]]); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1); };
  const table = (x, y, w, food = 1) => { for (const e of [-0.7, 0.7]) seg(x + e * w, y, x + e * w, y + w * 0.26, PALE, 0.9, 2); ell(x, y + 3, w, w * 0.27); fill('#141d38'); ell(x, y, w, w * 0.27); fill('#2b3558'); ink(GOLD, 1, 1.4); if (food) { for (const [dx, dy] of [[-0.5, -0.05], [-0.28, 0.06], [0.14, 0.08], [0.46, 0.01], [0.02, -0.09]]) loaf(x + dx * w, y + dy * w, w * 0.13); cup(x + w * 0.3, y - w * 0.05, w / 60); cup(x - w * 0.14, y - w * 0.06, w / 60); } };
  const sack = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-13, -14, -4, -20], [-7, -26], [7, -26], [4, -20], [13, -14, 9, 0], [0, 2, -9, 0]]); g.closePath(); fill('#5a4a30'); ink(GRAIN, 1, 1.2); seg(-5, -20, 5, -20, GOLD, 1, 1.8); if (k > 0.65) for (const e of [-4, 1, 5]) seg(e, -15, e - 1.4, -4, GRAIN, 0.4, 0.7); });
  const coin = (x, y, r, sq = 0.4) => { if (sq < 0.7) { ell(x, y + r * 0.2, r, r * sq); fill('#5a4326'); } ell(x, y, r, r * sq); fill('#b98f46'); ink('255,226,158', 1, Math.max(0.8, r * 0.1)); if (r > 5) { ell(x, y, r * 0.62, r * sq * 0.62); ink('255,244,214', 0.55, 0.7); } };
  const stack = (x, y, n, r = 8) => { for (let m = 0; m < n; m++) coin(x, y - m * r * 0.38, r, 0.38); };
  /** 一堆钱：k 剩几成 */
  const heap = (x, y, rows, r = 8, k = 1) => { let m = 0; const all = (rows * (rows + 1)) / 2; for (let q = 0; q < rows; q++) for (let n = 0; n < rows - q; n++, m++) if (m < all * k) coin(x + (n - (rows - q - 1) / 2) * r * 1.7 + (RND[m][0] - 0.5) * r * 0.5, y - q * r * 0.62, r, 0.42); };
  const purse = (x, y, k, full = 1) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(7, 22, full), w = lerp(15, 13, full); shape([[-w, 0], [-w * 1.1, -h * 0.7, -4, -h], [-7, -h - 6], [7, -h - 6], [4, -h], [w * 1.1, -h * 0.7, w, 0], [0, 3, -w, 0]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 1, 1.4); seg(-5, -h, 5, -h, GOLD, 1, 1.6);  });
  /** 经卷或借据：皮纸摊开，两边卷着。open 摊开几成；rows 几行；done 写到几成；rods 两头卷得厚一点（那时的卷没有木轴） */
  const scroll = (x, y, w, h, { open = 1, rows = 6, cols = 2, done = 1, rods = 1, glow = 0, seed = 0 } = {}) => {
    const hw = (w / 2) * open + 3; if (glow) haze(x, y, w * 0.85, h * 1.25, glow);
    shape([[x - hw, y - h / 2], [x, y - h / 2 + 4, x + hw, y - h / 2], [x + hw, y + h / 2], [x, y + h / 2 + 4, x - hw, y + h / 2]]); g.closePath(); fill('#c3a878'); ink('255,236,196', 1, 1.2);
    g.save(); shape([[x - hw, y - h / 2], [x + hw, y - h / 2], [x + hw, y + h / 2 + 4], [x - hw, y + h / 2 + 4]]); g.closePath(); g.clip(); g.beginPath();
    const cw = (w - 26) / cols, rh = (h - 14) / rows; for (let c = 0, m = 0; c < cols; c++) for (let r = 0; r < rows; r++) for (let e = 0; e < cw - 12; m++) { const [a, b, d] = RND[(m * 7 + seed) % 260], q = 3 + a * 6, X = x + w / 2 - 16 - c * cw - e, Y = y - h / 2 + 10 + r * rh + 3 * (1 - ((X - x) / (w / 2)) ** 2); if ((c * rows + r + e / cw) / (cols * rows) < done) { g.moveTo(X, Y); g.lineTo(X - q, Y + (b - 0.5) * 1.6); if (d > 0.4) { g.moveTo(X - q, Y - 1); g.lineTo(X - q * 0.8, Y + rh * 0.4); } } e += q + 3.4; } ink('62,42,26', 0.95, 1.2); g.restore();
    for (const e of [-1, 1]) { const X = x + e * hw; const v = rods ? 5 : 4.5; g.beginPath(); g.roundRect(X - v, y - h / 2 - 1.5, v * 2, h + 4, 4); fill('#a58a5c'); ink('255,236,196', 1, 1.1); seg(X + 1.6, y - h / 2, X + 1.6, y + h / 2 + 2, '92,68,40', 0.6, 0.9); }
  };
  /** 卷起来的一卷，横躺着 */
  const rolled = (x, y, w, a = 0) => at(x, y, a, () => { g.beginPath(); g.roundRect(-w / 2, -5, w, 10, 3); fill('#a58a5c'); ink('255,236,196', 1, 1.1); seg(-w / 2 + 2, -1.5, w / 2 - 2, -1.5, '92,68,40', 0.5, 0.8); seg(0, -5, 0, 5, RED, 0.9, 1.6); });
  /** 一条火舌 */
  const tongue = (x, y, w, h, now, a = 1) => { [['#a8402a', 1], ['#dc7436', 0.68], ['#f7cc74', 0.38]].forEach(([c, k]) => { const q = Math.sin(now * 4.2 + x * 0.7) * w * 0.3 * k, H = h * k * (0.92 + 0.08 * Math.sin(now * 6 + x)); shape([[x - w * k, y], [x - w * k * 1.1, y - H * 0.45, x + q, y - H], [x + w * k * 1.1, y - H * 0.4, x + w * k, y], [x, y + w * 0.3 * k, x - w * k, y]]); g.closePath(); g.save(); g.globalAlpha *= a; fill(c); g.restore(); }); };
  /** 一片火：从 x0 到 x1 */
  const blaze = (x0, x1, y, h, now, a = 1, gap = 17) => { haze((x0 + x1) / 2, y - h * 0.3, (x1 - x0) * 0.6, h * 1.8, 0.7 * a, '226,110,60'); for (let row = 0; row < 2; row++) for (let x = x0 + row * gap * 0.5, n = 0; x <= x1; x += gap, n++) tongue(x, y + row * h * 0.16, gap * 0.62, h * (row ? 0.62 : 0.72 + RND[n % 260][1] * 0.45), now + n, a); };
  /** 瘦狗，头朝 dir，蹄在 y=0；down 头低下去多少 */
  const dog = (x, y, k, dir, now, down = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const C = '#7a6448', E = '244,222,176'; for (const lx of [-19, -13, 11, 17]) { path([[lx, -16], [lx + (lx < 0 ? -2 : 1), -8], [lx, 0], [lx + 3, 0]]); ink(E, 1, 3.6); path([[lx, -16], [lx + (lx < 0 ? -2 : 1), -8], [lx, -1]]); ink('110,88,60', 1, 1.8); } g.beginPath(); g.moveTo(-22, -25); g.quadraticCurveTo(-34, -26, -37, -38 + Math.sin(now * 5) * 3); ink(E, 1, 2.4); shape([[-23, -25], [-10, -32, 6, -28], [18, -32, 22, -24], [24, -14, 12, -14], [0, -21, -12, -16], [-24, -12, -23, -25]]); g.closePath(); fill(C); ink(E, 1, 1.4); for (const e of [0, 4, 8]) seg(e, -26, e - 1, -20, E, 0.5, 0.8); at(18, -25, down, () => { shape([[-6, 6], [-4, -8, 6, -13], [13, -16, 18, -10], [28, -7], [29, -3, 24, -2], [14, 0, 8, 5], [4, 10, -6, 6]]); g.closePath(); fill(C); ink(E, 1, 1.4); shape([[7, -13], [0, -12, 2, -3], [8, -4, 11, -12]]); g.closePath(); fill('#5a4630'); ink(E, 1, 1); ell(16, -8, 1.1, 1.1); fill('#1a2442'); ell(28, -6, 1.6, 1.4); fill('#1a2442'); }); });
  /** 山羊毛帐篷，门帘掀开 */
  const tent = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 32, -26, e * 60, 1, WOOD, 0.9, 0.9); seg(e * 60, 1, e * 58, -4, WOOD, 1, 1.6); } shape([[-47, 0], [-39, -14.8, -29.1, -29.5], [-14.1, -30.2, 0, -36], [14.1, -30.2, 29.1, -29.5], [39, -14.8, 47, 0]]); g.closePath(); fill('#4a3a34'); ink(GOLD, 1, 1.5); for (const e of [-1, 1]) for (const m of [16, 26, 35]) seg(e * m * 0.8, -29.4, e * m, 0, GOLD, 0.35, 0.8); shape([[-15, 0], [-9, -20, 0, -31], [9, -20, 15, 0]]); g.closePath(); fill('#120e14'); shape([[-15, 0], [-9, -20, 0, -31], [9, -20, 15, 0]]); g.closePath(); fill(`rgba(250,214,140,${0.95 * lit})`); ink(GOLD, 1, 1.2); });
  /** 铺在地上的草席 */
  const mat = (x, y, w, a = 1) => fade(a, () => { path([[x - w / 2, y], [x - w / 2 + 9, y - 10], [x + w / 2 + 9, y - 10], [x + w / 2, y]]); g.closePath(); fill('#4a4030'); ink(GRAIN, 0.9, 1.1); for (let q = 6; q < w; q += 6) seg(x - w / 2 + q, y, x - w / 2 + q + 9, y - 10, GRAIN, 0.4, 0.7); });
  /** 在怀里：古时候坐席是侧躺着，挨着谁就是在谁的怀里。大的光和小的光紧挨着，面前一桌吃的 */
  const embrace = (x, y, k, now, c = ABRA, a = 1) => { haze(x, y, 100 * k, 78 * k, 0.9 * a); fade(a, () => at(x, y, 0, () => { g.scale(k, k); table(0, 24, 40); jar(52, 38, 22, 1); jar(-50, 38, 17, 1); })); light(x - 4 * k, y - 12 * k, 11 * k, c, a); gold(x + 9 * k, y - 1 * k, a, 6 * k); };
  /** 挂着的长袍：一块方布套头，没有袖子 */
  const robe = (x, y, k, c = '#6a3f8e', e = '214,176,240') => at(x, y, 0, () => { g.scale(k, k); seg(-34, -4, 34, -4, WOOD, 1, 3); shape([[-28, -3], [28, -3], [32, 24, 26, 56], [30, 74], [0, 80, -30, 74], [-26, 56], [-32, 24, -28, -3]]); g.closePath(); fill(c); ink(e, 1, 1.5); for (const q of [-18, -8, 4, 15]) { g.beginPath(); g.moveTo(q, 0); g.quadraticCurveTo(q + 5, 34, q - 2, 73); ink(e, 0.4, 1); } seg(-28, 68, 28, 68, GOLD, 1, 2); for (let n = -7; n <= 7; n++) seg(n * 3.8, 76, n * 3.8, 82, GOLD, 0.9, 1); });
  /** 石头坟墓：山岩上凿的方口；shut 石头滚过来多少 */
  const tomb = (x, y, k, shut, glow = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-120, 0], [-112, -40, -84, -58], [-60, -92, -20, -88], [20, -104, 56, -84], [96, -70, 104, -34], [116, -20, 122, 0]]); g.closePath(); fill('#2a3454'); ink(PALE, 0.95, 1.5); for (const [a, b, c] of RND.slice(40, 74)) { const u = -96 + a * 190, v = -8 - b * 66 * (1 - Math.abs(u) / 130); path([[u, v], [u + 7 + c * 6, v - 4 - c * 3], [u + 17, v + 1]]); ink(PALE, 0.3, 0.8); } g.beginPath(); g.rect(-19, -48, 38, 48); fill('#05070e'); if (glow) { g.beginPath(); g.rect(-19, -48, 38, 48); fill(`rgba(250,226,170,${glow})`); } g.beginPath(); g.rect(-19, -48, 38, 48); ink(GOLD, 1, 1.6); seg(-26, -50, 26, -50, PALE, 1, 3); const q = lerp(-66, 0, shut); at(q, -26, q / 27, () => { ell(0, -1, 28, 28); fill('#46517a'); ink(LAMP, 1, 1.6); for (const [a, b, c] of RND.slice(80, 94)) { const t = a * TAU, d = b * 22; seg(Math.cos(t) * d, Math.sin(t) * d, Math.cos(t) * d + 4 + c * 3, Math.sin(t) * d + 2, PALE, 0.5, 0.9); } }); });
  /** 罐子的轮廓，底在 (x, y) */
  const jarPath = (x, y, h) => { g.beginPath(); g.moveTo(x - h * 0.16, y - h); g.lineTo(x + h * 0.16, y - h); g.lineTo(x + h * 0.12, y - h * 0.82); g.bezierCurveTo(x + h * 0.5, y - h * 0.66, x + h * 0.36, y - h * 0.2, x + h * 0.1, y); g.lineTo(x - h * 0.1, y); g.bezierCurveTo(x - h * 0.36, y - h * 0.2, x - h * 0.5, y - h * 0.66, x - h * 0.12, y - h * 0.82); g.closePath(); };
  return { ...K, ...P, blaze, coin, crowd, cup, day, dog, embrace, fade, far, folk, gaze, gold, heap, house, jarPath, jesus, loaf, mat, phar, prints, purse, rings, road, robe, rolled, room, rose, sack, say, scroll, seek, stack, table, tent, tomb, tongue, tufts };
}
const WOOD = '190,144,92';

const b = (at, set, dur = 6, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('耶稣又对门徒讲了一个故事', 'talk', 5), b('说这管家在挥霍他的财物', 'waste', 7), b('把你经管的账交代清楚', 'account', 6), b('锄地，我没有力气', 'digbeg', 7), b('有人接我到他们家里去', 'doors', 7), b('一个一个叫来', 'queue', 6), b('写成五十', 'oil', 7), b('写成八十', 'wheat', 7), b('主人就夸奖这个不义的管家', 'praise', 6),
  b('他们接你们到永远的帐幕里去', 'tents', 8), b('在最小的事上靠得住的人', 'little', 7), b('谁会把那真实的财富托付给他们', 'trust', 7), b('没有一个仆人能服事两个主人', 'masters', 7),
  b('就嗤笑耶稣', 'sneer', 5.5), b('人看为高贵的', 'heart', 7), b('人人都拼命要进去', 'john', 7), b('一笔一画落空', 'stroke', 7), b('凡是休掉妻子另娶的', 'divorce', 7),
  b('天天奢华地享乐', 'feast', 6), b('被人放在财主的大门口', 'gate', 7), b('被天使带到亚伯拉罕的怀里', 'carried', 7), b('财主也死了，被埋葬了', 'buried', 6), b('远远地看见亚伯拉罕', 'hades', 6), b('用指头尖蘸点水', 'thirst', 6.5), b('你活着的时候享尽了你的福', 'swap', 7), b('还隔着一道很大的深渊', 'chasm', 7),
  b('因为我有五个兄弟', 'five', 6), b('让他们去听从这些人', 'moses', 6), b('要是有一个人从死人那里', 'sent', 7), b('就算有人从死里复活', 'deaf', 7.5),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, {}]));

const sets = (K) => {
  const T = tools(K), { g, at, blaze, coin, crowd, day, dog, ell, embrace, fade, far, fill, folk, gaze, gold, ground, haze, heap, hills, house, ink, jar, jarPath, jesus, light, loaf, mat, palm, path, phar, plant, prints, purse, ring, rings, road, robe, rolled, room, rose, sack, say, scroll, seek, seg, shape, sky, stack, table, tent, tomb, tufts } = T;
  const desk = (s, done0, done1, now) => { gold(118, 226, 1, 6); folk(284, 228, 1, 4.6); scroll(200, 228, 96, 38, { rows: 3, cols: 1, done: lerp(done0, done1, ramp(s, 0.4, 4)), rods: 0, glow: 0.6 }); say(118, 226, 0, GOLD, 1, now, 22); };
  /** 从侧面剖开看：上面是地面和房子，下面是阴间 */
  const under = (now, y) => { sky(0.9); g.fillStyle = '#17131d'; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 100], x = L + a * (R - L), v = y + 8 + c * 90; path([[x, v], [x + 9 + d * 8, v - 4], [x + 24, v + 2]]); ink('150,120,120', 0.3, 0.8); } seg(L, y, R, y, PALE, 1, 1.8); };
  const brothers = (x, y, w, now, a = 1, turn = 0) => { for (let n = 0; n < 5; n++) { const t = Math.PI * (0.02 + n * 0.24); light(x + Math.cos(t) * w, y + Math.sin(t) * w * 0.3 + Math.sin(now * 1.5 + n) * 0.8, 4.4, KIN, a); if (turn > 0.02) ring(x + Math.cos(t) * w, y + Math.sin(t) * w * 0.3, 9, KIN, turn * 0.8, 1); } };
  return {
    talk({ s, now }) {
      day(0.5); far(164); ground(170, '#17203c'); tufts(180, 90, now); plant('round', 74, 192, 1.9, now); plant('round', 336, 188, 1.5, now, 2);
      for (let n = 0; n < 12; n++) { const t = Math.PI * (-0.06 + (n / 11) * 1.12), k = ramp(s, 0, 2.4), r = lerp(1.35, 1, k); folk(200 + Math.cos(t) * (104 + (n % 2) * 14) * r, 196 + Math.sin(t) * (44 + (n % 3) * 5), 1, 3.8); }
      jesus(200, 192, now); say(200, 192, Math.PI / 2, GOLD, ramp(s, 1, 2.4), now, 40, 0.9);
    },
    waste({ s, now }) {
      day(0.5); far(158); ground(164, '#1a2340'); house(96, 178, 1.15, now); const k = ramp(s, 1, 6.4);
      for (let n = 0; n < 6; n++) fade(1 - ramp(s, 1 + n * 0.8, 2 + n * 0.8) * 0.88, () => (n % 2 ? sack(180 + n * 15, 218 + (n % 3) * 5, 1) : jar(180 + n * 15, 222, 28, 1)));
      stack(154, 238, Math.round(lerp(9, 2, k)), 9); stack(176, 244, Math.round(lerp(7, 1, k)), 9);
      // 钱一枚一枚滚走，收不回来
      const Q = curve([182, 236], [240, 200], [300, 262], [470, 214]); for (let n = 0; n < 16; n++) { const t = cl(s / 5 - n * 0.045) * (0.3 + n * 0.05); if (t <= 0) continue; const [x, y] = Q(t); coin(x, y + (RND[n][0] - 0.5) * 34 * t, 6, 0.42); }
      gold(236, 206, 1, 6); rings(236, 206, 0.7, GOLD, 2, 11, now);
      seek(60, 226, 1, 6.4); folk(110, 222, 1, 4); say(110, 222, Math.PI, LAMP, 1, now, 26);
    },
    account({ s, now }) {
      room(206); for (const [x, h] of [[-60, 46], [-24, 34], [12, 40], [388, 42], [424, 30], [460, 48]]) jar(x, 214, h, 0.9); sack(352, 216, 1.1);
      scroll(200, 108, 226, 104, { open: ramp(s, 0.2, 2.8), rows: 6, cols: 3, done: 1, rods: 0, glow: 0.7 });
      const k = ramp(s, 2, 5); seek(98, 230, 1, 7.4); rings(98, 230, 0.8, SEEK, 2, 13, now); say(98, 230, 0, SEEK, 1, now, 60, 0.45); gold(lerp(250, 300, k), 236, lerp(1, 0.7, k), lerp(6.2, 4.8, k)); ring(lerp(250, 300, k), 236, 12, GOLD, 0.5 * (1 - k), 1);
    },
    digbeg({ s, now }) {
      day(0.5); far(146); ground(152, '#231f2c'); for (let n = 0; n < 16; n++) seg(160 - n * 34, 156, 40 - n * 74, 300, GRAIN, 0.5, 1.2); const Q = curve([900, 330], [430, 268], [330, 196], [300, 154]); road(Q, 66, 12);
      // 锄头举起来又垂下去
      const w = s < 4 ? Math.max(0, Math.sin(s * 2.2)) * 0.5 * (1 - s / 4) : 0; at(40, 236, -w, () => { path([[-4, -4], [34, 6], [58, 24], [50, 30], [22, 18], [-6, 6]]); g.closePath(); fill('#7a5a38'); ink('244,214,160', 1, 1.6); path([[36, 7], [58, 24], [50, 30], [28, 20]]); g.closePath(); fill('#5b6a92'); ink(LAMP, 1, 1.4); seg(-2, 2, 66, -84, WOOD, 1, 5); seg(-2, 2, 66, -84, '244,214,160', 0.5, 1.2); for (const q of [0, 3]) seg(26 + q, -33, 26 + q, 9, GRAIN, 1, 1.6); for (const q of [-4, 0, 4]) seg(q - 5, 5, q + 4, -5, GRAIN, 1, 1.6); }); for (const [x, y] of [[30, 258], [44, 262], [22, 264], [58, 260]]) { ell(x, y, 6, 3.4); fill('#3d3440'); ink(GRAIN, 0.7, 0.9); }
      mat(312, 250, 58); shape([[290, 226], [292, 244, 310, 244], [328, 244, 330, 226]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.5); ell(310, 226, 20, 5.4); fill('#0a0c16'); ink(GOLD, 1, 1.5); if (s > 3) for (const [x, y] of [[303, 226], [314, 227], [309, 224]]) { ell(x, y, 4, 1.9); fill('#e0b458'); }
      for (let n = 0; n < 4; n++) { const q = (now * 0.07 + n / 4) % 1, [x, y] = Q(q); folk(x - 6, y - 5, Math.sin(Math.PI * q), lerp(4, 2, q)); }
      const x = 196 + Math.sin(s * 1.57) * 34 * (1 - ramp(s, 5, 6.6)); gold(x, 214, 0.9, 6); rings(x, 214, 0.6, GOLD, 2, 11, now);
    },
    doors({ s, now }) {
      sky(1); far(166, 0.6); ground(172, '#161f3b'); for (let n = -6; n < 9; n++) { const x = 152 + n * 97, k = ramp(s, 0.8 + Math.abs(n - 0.4) * 1.1, 2 + Math.abs(n - 0.4) * 1.1); if (k > 0) { path([[x - 9, 184], [x + 9, 184], [lerp(x, 200, 0.25) + 26, 232], [lerp(x, 200, 0.25) - 26, 232]]); g.closePath(); fill(`rgba(246,206,128,${0.3 * k})`); } house(x, 184 + (n % 2) * 4, 0.66, now + n, { lit: 0.25 + 0.75 * k, open: k }); if (k > 0.5) folk(x + 12, 188 + (n % 2) * 4, (k - 0.5) * 2, 3.4); }
      gold(200, 240, 1, 6.4); rings(200, 240, ramp(s, 1, 4), GOLD, 3, 12, now);
    },
    queue({ s, now }) {
      day(0.4); far(150); ground(156, '#1a2340'); house(70, 178, 0.95, now); mat(96, 252, 96); scroll(96, 238, 60, 26, { rows: 3, cols: 1, rods: 0 }); rolled(38, 236, 30); rolled(38, 248, 30);
      gold(84, 202, 1, 6.2); rings(84, 202, 0.7, GOLD, 2, 11, now); say(84, 202, 0.1, GOLD, 1, now, 40, 0.4);
      for (let n = 0; n < 9; n++) { const x = lerp(430 + n * 36, 172 + n * 34, ramp(s, 0.2 + n * 0.2, 4 + n * 0.2)), y = 222 + Math.sin(n * 1.9) * 9; for (let m = 1; m < 4; m++) { ell(x + m * 8, y + 7 + (m % 2) * 2, 2, 1.1); fill(`rgba(${LAMP},${0.6 - m * 0.13})`); } folk(x, y, 1, 4); }
    },
    oil({ s, now }) {
      room(196); for (let n = 0; n < 100; n++) { const col = n % 20, row = Math.floor(n / 20), half = col > 9, x = 22 + col * 18.2 + (half ? 12 : 0), y = 62 + row * 29; if (!half) jar(x, y, 24, 1); else { const k = ramp(s, 1.2 + (n * 0.618 % 1) * 3, 2.2 + (n * 0.618 % 1) * 3); if (k < 0.99) fade(1 - k, () => jar(x, y, 24, 1)); if (k > 0) { g.setLineDash([2, 2.4]); jarPath(x, y, 24); ink(PALE, 0.42 * k, 0.8); g.setLineDash([]); } } }
      desk(s, 0.2, 1, now);
    },
    wheat({ s, now }) {
      day(0.55); far(170, 0.5); ground(176, '#211f30'); for (let n = 0; n < 100; n++) { const col = n % 20, row = Math.floor(n / 20), gone = col > 15, x = 34 + col * 17 + (gone ? 10 : 0), y = 66 + row * 27; if (!gone) sack(x, y, 0.62); else { const k = ramp(s, 1.4 + (n * 0.618 % 1) * 2.6, 2.4 + (n * 0.618 % 1) * 2.6); if (k < 0.99) fade(1 - k, () => sack(x, y, 0.62)); if (k > 0) { g.setLineDash([2, 2.4]); shape([[x - 6, y], [x - 8, y - 9, x - 3, y - 13], [x - 4, y - 16], [x + 4, y - 16], [x + 3, y - 13], [x + 8, y - 9, x + 6, y]]); g.closePath(); ink(PALE, 0.55 * k, 0.9); g.setLineDash([]); } } }
      desk(s, 0.2, 1, now);
    },
    praise({ s, now }) {
      day(0.6); far(140); ground(146, '#1b2542'); [[-150, 172], [-30, 160], [70, 172], [160, 158], [250, 160], [340, 174], [440, 160], [550, 172]].forEach(([x, y], n) => { const k = ramp(s, 0.6 + (n % 4) * 0.5, 2.4 + (n % 4) * 0.5), Q = curve([216, 232], [lerp(216, x, 0.3), 214], [x, 206], [x, y + 2]); if (n > 0 && n < 7) { for (let q = 0.04; q < k; q += 0.05) { const [a, c] = Q(q); ell(a, c, 2.6 - q, 1.6 - q * 0.6); fill(`rgba(${GOLD},0.9)`); } } house(x, y, 0.62, now + n, { open: 0.3 + 0.7 * k }); if (k > 0.6) folk(x + 14, y + 4, 1, 3.2); });
      seek(120, 232, 1, 7.4); rings(120, 232, 0.8, SEEK, 2, 13, now); say(120, 232, 0, SEEK, 1, now, 62, 0.5); gold(216, 232, 1, lerp(5, 7, ramp(s, 1, 4))); rings(216, 232, ramp(s, 1, 4), GOLD, 3, 13, now);
    },
    tents({ s, now }) {
      sky(1); ground(196, '#14203c'); const k = ramp(s, 3.4, 7); haze(290, 150, 230, 130, lerp(0.35, 1, k)); tent(392, 194, 0.85, 1); tent(204, 192, 0.75, 1); tent(520, 200, 1.2, 1); tent(300, 214, 1.4, 1);
      // 钱花在人身上，花完了；得了帮助的人站在帐幕门口等他
      const N = 15; heap(56, 250, 5, 8, 1 - ramp(s, 0.4, 3)); for (let n = 0; n < 5; n++) { const x0 = 104 + n * 17, y0 = 220 + (n % 2) * 18, t = ramp(s, 3.2 + n * 0.12, 5.4 + n * 0.12), x1 = 262 + n * 23, y1 = 226 + Math.sin(n * 1.6) * 5; folk(lerp(x0, x1, t), lerp(y0, y1, t), 1, 4.2); for (let m = 0; m < 3; m++) { const q = ramp(s, 0.4 + (n + m * 5) * 0.16, 1.2 + (n + m * 5) * 0.16); if (q > 0 && q < 1) coin(lerp(60, x0, q), lerp(236, y0, q) - Math.sin(q * Math.PI) * 24, 5, 0.6); } if (s > 1.6 && s < 3.4) ring(x0, y0, 8, GOLD, 0.8, 1); }
      const x = lerp(60, 226, ramp(s, 4.6, 7.6)); light(x, 222 + (x - 60) * 0.1, 6, GOLD, 1); prints((q) => [lerp(60, 226, q), 230 + q * 16], (x - 60) / 166, GOLD, 1, 0.07);
    },
    little({ s, now }) {
      day(0.35); far(172, 0.6); ground(178, '#1a2340'); const k = ramp(s, 0.8, 6);
      const full = (x, y, h) => { haze(x, y - h * 0.5, h * 0.9, h * 0.8, 0.7); jar(x, y, h, 1); ell(x, y - h, h * 0.16, h * 0.045); fill('#7fb4dc'); ink(LAMP, 1, 1.2); }, leak = (x, y, h) => { ell(x + h * 0.2, y + 3, h * (0.25 + 0.6 * k), 3 + 7 * k * (h / 100)); fill('rgba(92,142,196,0.75)'); jar(x, y, h, 0.75); ell(x, y - h, h * 0.16, h * 0.045); fill('#05070e'); ink(GOLD, 0.8, 1); path([[x + h * 0.3, y - h * 0.62], [x + h * 0.18, y - h * 0.5], [x + h * 0.28, y - h * 0.4], [x + h * 0.14, y - h * 0.26], [x + h * 0.2, y - h * 0.16]]); ink(RED, 1, 1.8); for (let n = 0; n < 4; n++) { const q = (now * 0.7 + n / 4) % 1; ell(x + h * 0.27 + q * 2, lerp(y - h * 0.38, y + 2, q * q), 1.6, 2.6); fill('#9cc8ea'); } };
      full(36, 222, 34); full(112, 226, 104); light(66, 240, 5.6, GOLD, 1); seg(200, 60, 200, 262, PALE, 0.25, 1); leak(238, 222, 34); leak(326, 226, 104); light(272, 240, 5, RED, 0.95);
    },
    trust({ s, now }) {
      day(0.35); far(168, 0.6); ground(174, '#1a2340'); const t = ramp(s, 0, 5), x = lerp(-10, 206, t); for (let n = 0; n < 14; n++) { const q = 4 + n * 14; if (q < x - 6) coin(q, 246 + (RND[n][0] - 0.5) * 18, 6, 0.42); }
      // 前面那一间装着真的财富，门关上了
      const D = ramp(s, 3, 6.4); haze(312, 130, 130, 110, 1 - 0.6 * D); g.beginPath(); g.rect(250, 62, 700, 116); fill('#222c4c'); for (let q = 76, m = 0; q < 178; q += 14, m++) { seg(250, q, R, q, PALE, 0.18, 0.6); for (let u = 250 + (m % 2) * 14; u < R; u += 28) seg(u, q, u, Math.min(178, q + 14), PALE, 0.15, 0.6); } seg(244, 62, R, 62, GOLD, 1, 2.6); seg(250, 62, 250, 178, PALE, 1, 1.4);
      g.beginPath(); g.rect(280, 90, 68, 92); fill('#e8b970'); for (const [a, c, r] of [[300, 160, 9], [318, 164, 11], [334, 158, 8], [312, 146, 9], [326, 144, 8]]) light(a, c, r * 0.6, ABRA, 1); g.save(); g.beginPath(); g.rect(280, 90, 68, 92); g.clip(); const w = lerp(4, 61, D); g.beginPath(); g.rect(280, 90, w, 92); fill('#4a3826'); ink(WOOD, 1, 1.8); for (let q = 10; q < w; q += 12) seg(280 + q, 90, 280 + q, 182, WOOD, 0.7, 1); for (const q of [108, 160]) seg(280, q, 280 + w, q, WOOD, 1, 3); g.restore(); g.beginPath(); g.rect(280, 90, 68, 92); ink(GOLD, 1, 2); seg(272, 88, 356, 88, WOOD, 1, 5);
      light(x, 222, 5.4, LAMP, 1); purse(x - 17, 244, 0.95, lerp(1, 0.15, t)); path([[x - 28, 240], [x - 24, 244], [x - 28, 247]]); ink(RED, 1, 1.6); if (t < 0.98) { const q = (now * 1.2) % 1; coin(x - 32 - q * 6, 238 + q * 9, 5, 0.6); }
    },
    masters({ s, now }) {
      sky(1); far(160, 0.6); ground(166, '#161f3b'); const x = Math.sin(s * 1.346) * 0.62, A = curve([200, 256], [180, 214], [84, 214], [58, 167]), B = curve([200, 256], [220, 214], [316, 214], [340, 167]); road(A, 26, 8); road(B, 26, 8);
      const nl = 0.72 - x * 0.5, nr = 0.72 + x * 0.5; haze(58, 116, 150, 120, nl * 1.3); for (let n = 0; n < 3; n++) { ell(58, 166, 40 + n * 22, 26 + n * 17, 0, Math.PI, TAU); ink(GOLD, nl * (0.5 - n * 0.14), 1.2); } haze(58, 158, 46, 34, nl * 1.6, ABRA);
      fade(0.35 + nr * 0.7, () => heap(340, 180, 8, 10)); fade(0.35 + nr * 0.7, () => { purse(294, 184, 1.2, 1); purse(390, 186, 1.2, 1); });
      const far1 = 0.6 * cl(s / 1.6), far2 = 0.6 * cl((s - 2.3) / 1.6); prints(A, far2, LAMP, 1, 0.06); prints(B, far1, LAMP, 1, 0.06); const [px, py] = (x < 0 ? A : B)(Math.abs(x)); light(px, py - 6, 6, LAMP, 1); rings(px, py - 6, 0.8, LAMP, 2, 11, now);
    },
    sneer({ s, now }) {
      day(0.4); far(160); ground(166, '#17203c'); tufts(176, 90, now); jesus(128, 200, now); for (let n = 0; n < 8; n++) { const t = Math.PI * (0.35 + (n / 7) * 1.1); folk(128 + Math.cos(t) * 66, 204 + Math.sin(t) * 34, 1, 3.6); }
      [[254, 190], [286, 214], [292, 178], [326, 222], [330, 184], [366, 204]].forEach(([x, y], n) => { const j = Math.abs(Math.sin(now * 3.4 + n)) * 3 * ramp(s, 0.6, 2); phar(x, y - j, 1, 5); if (n % 2) purse(x + 4, y + 30, 0.95, 1); else say(x, y - j, Math.PI, PHAR, ramp(s, 0.6 + n * 0.3, 2 + n * 0.3) * 0.9, now + n * 0.7, 46, 0.36); });
    },
    heart({ s, now }) {
      sky(0.9); ground(212, '#161f3b'); const k = ramp(s, 2.2, 5.4); haze(200, 0, 150, 190, k); for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(200 - 78 + n * 12, 200 - n * 11, 156 - n * 24, 12); fill('#2b365a'); ink(PALE, 0.9, 1.2); }
      for (let n = 0; n < 24; n++) { const t = Math.PI * (0.02 + (n / 23) * 0.96), d = 1 + (n % 3) * 0.12; folk(200 + Math.cos(t) * 150 * d, 214 + Math.sin(t) * 34 * d, 1 - k * 0.45, 3); if (n % 3 === 0) say(200 + Math.cos(t) * 150 * d, 214 + Math.sin(t) * 34 * d, Math.atan2(-60 - Math.sin(t) * 34, -Math.cos(t) * 150), LAMP, 1 - k, now + n, 18, 0.4); }
      // 外面看着贵重的金罐；光照下来，里头装的是钱和黑影
      haze(200, 110, 110, 90, 0.9 * (1 - k)); jarPath(200, 168, 118); fill('#c79a4c'); ink('255,240,200', 1, 2.2); fade(1 - k, () => { for (const [y, w] of [[-72, 40], [-66, 41], [-36, 32]]) seg(200 - w, 168 + y, 200 + w, 168 + y, '255,244,214', 0.9, 1.6); });
      if (k > 0.01) { g.save(); jarPath(200, 168, 112); g.clip(); g.fillStyle = `rgba(24,10,16,${0.94 * k})`; g.fillRect(120, 40, 160, 140); haze(200, 150, 60, 40, k, '200,60,50'); fade(k, () => heap(200, 164, 6, 8)); for (let n = 0; n < 9; n++) { const pts = []; for (let q = 0; q < 12; q++) pts.push([160 + n * 10 + Math.sin(q * 0.8 + now + n) * 5, 140 - q * 5]); path(pts); ink(RED, 0.65 * k, 1.4); } g.restore(); jarPath(200, 168, 118); ink('255,240,200', 1, 2.2); }
      for (const e of [-1, 1]) { g.beginPath(); g.arc(200 + e * 23, 75, 13, e > 0 ? -1.8 : 1.6, e > 0 ? 1.5 : 4.9); ink('255,240,200', 1, 2.4); }
    },
    john({ s, now }) {
      day(0.55); far(150); ground(156, '#1b2542'); // 左：经卷；中：约旦河边的约翰；右：发亮的门
      for (const [x, y] of [[54, 222], [60, 234], [48, 246]]) rolled(x, y, 54); scroll(54, 186, 72, 38, { rows: 3, cols: 2 });
      const A = [[118, 156], [130, 190], [112, 230], [120, 300]], B = [[146, 156], [168, 190], [160, 230], [186, 300]]; shape([A[0], [138, 190, 116, 230], [100, 260, 110, 300], [196, 300], [156, 250, 166, 224], [172, 190, 144, 156]]); g.closePath(); fill('#24507e'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 9; n++) { const y = 168 + n * 13, x = 138 + Math.sin(n) * 5; seg(x - 9, y, x + 9, y + 1, LAMP, 0.6, 1); } light(178, 202, 6.4, SEEK, 1); say(178, 202, 0, SEEK, 1, now, 34, 0.5);
      const k = ramp(s, 1, 6); haze(318, 130, 140, 120, 1); g.beginPath(); g.rect(276, 78, 84, 104); fill('#33406a'); ink(PALE, 1, 1.4); g.beginPath(); g.rect(294, 100, 48, 84); fill('#f6d68c'); ink(GOLD, 1, 2); seg(270, 78, 366, 78, GOLD, 1, 3); haze(318, 144, 50, 56, 1, ABRA);
      for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 20], t = cl(k * 1.35 - c * 0.35), x0 = 318 + (a - 0.5) * 340, y0 = 238 + d * 34; folk(lerp(x0, 318 + (a - 0.5) * lerp(60, 190, d), t) + Math.sin(now * 5 + n) * 1.2, lerp(y0, 188 + d * 62, t), 1, 3); }
    },
    stroke({ s, now }) {
      const k = ramp(s, 1.4, 6); sky(1); hills(208 + k * 70, L, R, 1 - k * 0.9); hills(222 + k * 60, L, R, 1 - k * 0.9); fade(1 - k, () => ground(220, '#16213e'));
      for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 9], q = cl(k * 1.6 - d * 0.6), x = L + a * (R - L), y = 6 + c * 90; if (q > 0 && q < 1) { seg(x, y + q * 160, x - 6, y + q * 160 - 34, LAMP, 1 - q, 1.4); ell(x, y + q * 160, 2, 2); fill(`rgba(${LAMP},${1 - q})`); } } g.fillStyle = `rgba(4,6,14,${0.86 * k})`; g.fillRect(L, -400, R - L, 1100);
      for (let n = 0; n < 16; n++) { const [a, c, d] = RND[n + 60], x = 200 + (a - 0.5) * 520, y = 226 + c * 40 + k * 30; path([[x, y], [x + 14 + d * 12, y - 8], [x + 32, y + 4], [x + 10, y + 9]]); g.closePath(); fill(`rgba(60,74,116,${k * 0.8})`); ink(PALE, k * 0.6, 1); } // 碎开的地
      scroll(200, 128, 250, 116, { rows: 5, cols: 3, glow: 0.8 + 0.4 * k }); { const x = 246, y = 122; ring(x, y, 13 + Math.sin(now * 2), GOLD, k, 1.6); path([[x + 5, y - 4], [x - 5, y - 5], [x - 4, y + 5]]); ink('168,52,30', 1, 2.8); }
    },
    divorce({ s, now }) {
      room(204); { g.beginPath(); g.rect(244, 84, 64, 122); fill('#0c1530'); for (let n = 0; n < 9; n++) { ell(250 + RND[n][0] * 52, 92 + RND[n][1] * 60, 1, 1); fill(`rgba(${LAMP},0.9)`); } g.fillStyle = '#16213e'; g.fillRect(245, 186, 62, 20); g.beginPath(); g.rect(244, 84, 64, 122); ink(GOLD, 1, 2); seg(234, 82, 318, 82, WOOD, 1, 5); }
      mat(96, 252, 104); jar(20, 218, 34, 0.9); jar(-10, 216, 44, 0.9); const k = ramp(s, 0.8, 4), n1 = ramp(s, 3.6, 6.4), hx = 128, hy = 224, wx = lerp(150, 284, k), wy = lerp(228, 178, k), nx = lerp(-30, 88, n1);
      // 旧的一条线还牵着，没有断
      { const pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push([lerp(hx, wx, q), lerp(hy, wy, q) + Math.sin(q * Math.PI) * lerp(3, 16, k) + Math.sin(now * 3 + q * 9) * 0.8]); path(pts); ink(GRAIN, 1, 4); path(pts); ink('90,66,40', 0.9, 1.1); haze((hx + wx) / 2, (hy + wy) / 2, 70, 30, 0.6); } prints((q) => [lerp(150, 284, q), lerp(238, 190, q)], k, ROSE, 1, 0.09);
      rose(wx, wy, 1, lerp(8, 7, k)); if (n1 > 0) rose(nx, 232, n1, 8); light(hx, hy, 9.5, LAMP, 1); if (n1 > 0.6) ring(hx, hy, 20, RED, (n1 - 0.6) * 2.2, 1.6);
    },
    feast({ s, now }) {
      room(200, '#231c3c', '#2a2444'); const c = 0.5 + 0.5 * Math.sin(now * 0.9); for (const x of [-200, -60, 336, 480]) { g.beginPath(); g.rect(x - 24, 56, 48, 50); fill(`rgb(${Math.round(lerp(14, 146, c))},${Math.round(lerp(24, 150, c))},${Math.round(lerp(56, 170, c))})`); ink(GOLD, 1, 1.8); if (c > 0.4) { ell(x, 122 - c * 44, 8, 8); g.save(); g.beginPath(); g.rect(x - 23, 57, 46, 48); g.clip(); ell(x, 126 - c * 46, 8, 8); fill('#ffe29e'); g.restore(); } } // 窗外一天又一天
      for (let n = -11; n < 21; n++) { const x = n * 40; if (x > 60 && x < 100) continue; if (n % 2) { g.beginPath(); g.rect(x, 22, 26, 34); fill('#5e3880'); ink('214,176,240', 1, 1.2); seg(x, 50, x + 26, 50, GOLD, 1, 1.6); for (let q = 3; q < 26; q += 5) seg(x + q, 56, x + q, 61, GOLD, 0.9, 1); } } // 墙上挂的紫布
      robe(82, 84, 1.22); seg(40, 80, 40, 206, WOOD, 1, 3); seg(124, 80, 124, 206, WOOD, 1, 3); haze(224, 210, 170, 80, 1); table(232, 226, 86); for (const [x, w] of [[176, 9], [200, 10], [262, 10], [290, 8]]) loaf(x, 222, w); jar(312, 214, 40, 1); jar(338, 220, 32, 1); for (const [x, y] of [[214, 216], [220, 211], [226, 216], [232, 211], [238, 217]]) { ell(x, y, 4.4, 4.4); fill('#8a5aa8'); ink('230,206,246', 1, 0.9); }
      seek(232, 178, 1, 9 * ramp(s, -1, 2)); rings(232, 178, 1, SEEK, 3, 17, now); for (const x of [148, 312]) { seg(x, 200, x, 150, GOLD, 1, 2.2); shape([[x - 9, 148], [x, 158, x + 9, 148]]); g.closePath(); fill('#8a6430'); ink(GOLD, 1, 1.4); T.tongue(x, 148, 4, 15, now); }
    },
    gate({ s, now }) {
      sky(0.85); g.fillStyle = '#232d4e'; g.fillRect(180, 40, 900, 160); for (let y = 54, m = 0; y < 200; y += 14, m++) { seg(180, y, R, y, PALE, 0.18, 0.6); for (let x = 180 + (m % 2) * 16; x < R; x += 32) seg(x, y, x, Math.min(200, y + 14), PALE, 0.15, 0.6); } seg(174, 40, R, 40, GOLD, 1, 2.8); seg(180, 40, 180, 200, PALE, 1, 1.6); far(196, 0); hills(196, L - 100, 180, 0.7); ground(200, '#151e39');
      g.beginPath(); g.rect(230, 74, 118, 128); fill('#d9a964'); haze(290, 130, 70, 60, 0.9, ABRA); g.save(); g.beginPath(); g.rect(230, 74, 118, 128); g.clip(); robe(326, 92, 0.6); table(286, 166, 40); seek(286, 138, 1, 6); g.restore(); for (const [x, d] of [[230, -1], [348, 1]]) { path([[x, 74], [x + d * 26, 82], [x + d * 26, 212], [x, 202]]); g.closePath(); fill('#4a3826'); ink(WOOD, 1, 1.6); for (const q of [100, 150]) seg(x, q, x + d * 26, q + 7, WOOD, 1, 2.4); } g.beginPath(); g.rect(230, 74, 118, 128); ink(GOLD, 1, 2.4); seg(220, 72, 358, 72, PALE, 1, 5);
      for (let n = 0; n < 7; n++) { const q = (now * 0.35 + n / 7) % 1; ell(256 + n * 9, lerp(170, 200, q), 2, 1.5); fill(`rgba(250,222,168,1)`); ell(254 + n * 9.6, 202 + (n % 2) * 3, 2.2, 1.4); fill('rgba(250,222,168,1)'); }
      const k = ramp(s, 0.6, 4); mat(142, 250, 80); gold(146, 234, 0.75, 5); for (let n = 0; n < 8; n++) { const t = n * 0.8; ell(146 + Math.cos(t) * 10, 234 + Math.sin(t) * 7, 1.5, 1.5); fill(`rgb(${RED})`); } gaze(146, 234, 262, 204, GOLD, k); dog(lerp(-30, 96, k), 252, 0.95, 1, now, 0.5 * ramp(s, 3, 4.4)); dog(lerp(-90, 48, k), 240, 0.8, 1, now + 2, 0.15);
    },
    carried({ s, now }) {
      sky(1); ground(232, '#111a33'); mat(74, 258, 74, 0.9); ring(78, 246, 8, PALE, 0.5, 1); const k = ramp(s, 0.4, 5.6), Q = curve([78, 240], [70, 150], [180, 190], [292, 117]), [x, y] = Q(k), h = ramp(s, 5, 6.8);
      haze(280, 96, 210, 150, 0.9); for (let q = 0; q < k; q += 0.04) { const [a, c] = Q(q); ell(a, c, 1.3, 1.3); fill(`rgba(${GOLD},${0.2 + q * 0.5})`); } shape([[110, 232], [170, 214, 196, 176], [214, 142, 240, 140], [330, 138], [400, 140, R, 120], [R, 232]]); g.closePath(); fill('#21385c'); ink(ABRA, 0.95, 1.6); plant('palm', 376, 142, 1.3, now); plant('round', 226, 146, 0.9, now); for (let n = 0; n < 24; n++) plant('grass', 200 + n * 26, 152 + (n * 37 % 50), 0.5, now, n); embrace(292, 104, 1.15, now, ABRA, 1); if (h < 1) gold(x + 11 * h, y - 13 * h, lerp(0.7, 1, k), lerp(4.6, 7, k)); for (let n = 0; n < 6; n++) { const t = Math.PI * (0.02 + n * 0.19), d = lerp(18, 84, h); light(x + Math.cos(t) * d, y + 5 + Math.sin(t) * d * 0.72, 4.2, LAMP, 1); }
    },
    buried({ s, now }) {
      day(0.25); far(168, 0.7); ground(196, '#1a2340'); const k = ramp(s, 1.6, 4.6); tomb(224, 200, 1.25, k); // 紫袍留在外面
      robe(48, 164, 0.95); seg(16, 160, 16, 246, WOOD, 1, 3); seg(80, 160, 80, 246, WOOD, 1, 3);
      const t = ramp(s, 0, 1.4); fade(1 - ramp(s, 1.6, 3), () => { seek(224, lerp(236, 184, t), 0.55, 5); ring(224, lerp(236, 184, t), 10, SEEK, 0.8, 1.2); }); for (let n = 0; n < 9; n++) folk(128 + n * 25 + (n > 3 ? 14 : 0), 236 + (n % 3) * 8, 0.9, 3);
    },
    hades({ s, now }) {
      g.fillStyle = '#0c0a14'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.6, 4); haze(320, 66, 170, 110, 1.1); shape([[262, 92], [300, 88], [R, 80], [R, 132], [380, 126], [300, 112], [262, 92]]); g.closePath(); fill('#21385c'); ink(ABRA, 0.95, 1.4); plant('palm', 372, 92, 0.9, now); embrace(320, 62, 0.72, now);
      // 岩壁一层层往下，火在最底下
      for (let n = 0; n < 4; n++) { shape([[L, 90 + n * 34], [-60, 70 + n * 36, 60, 108 + n * 34], [150, 130 + n * 32, 230, 176 + n * 26], [320, 220 + n * 16, R, 214 + n * 20], [R, 700], [L, 700]]); g.closePath(); fill(['#1a1626', '#1e1826', '#251a25', '#2c1c24'][n]); ink('176,130,130', 0.55 - n * 0.08, 1.2); }
      blaze(L, R, 262, 46, now); seek(104, 208, 1, 7); rings(104, 208, 0.8, SEEK, 2, 13, now); gaze(104, 208, 306, 78, SEEK, k); blaze(40, 176, 256, 34, now + 5, 0.95);
    },
    thirst({ s, now }) {
      g.fillStyle = '#120c14'; g.fillRect(L, -400, R - L, 1100); haze(252, 20, 190, 80, 0.9); blaze(L, R, 246, 96, now, 1, 24);
      // 很高的地方有一盆水、一滴水，落不下来
      shape([[230, 64], [300, 58], [R, 40], [R, 96], [360, 92], [290, 80], [230, 64]]); g.closePath(); fill('#2c3a62'); ink(LAMP, 0.9, 1.4); gold(222, 44, 1, 6); shape([[238, 40], [242, 62, 266, 62], [290, 62, 294, 40]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.6); ell(266, 40, 28, 6.4); fill('#5c9ccc'); ink(LAMP, 1, 1.5); const d = 82 + Math.sin(now * 1.6) * 2; shape([[200, d - 13], [208, d, 200, d + 6], [192, d, 200, d - 13]]); g.closePath(); fill('#a8d8f4'); ink('240,250,255', 1, 1.3); haze(200, d, 30, 26, 1, LAMP);
      const y = lerp(214, 190, ramp(s, 0.4, 3)); seek(200, y, 1, 9); say(200, y, -Math.PI / 2, SEEK, 1, now, 76, 0.55); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.2, q = 17 + 6 * Math.abs(Math.sin(now * 3 + n * 1.7)); seg(200 + Math.cos(t) * 13, y + Math.sin(t) * 13, 200 + Math.cos(t) * q, y + Math.sin(t) * q, RED, 0.9, 1.5); } blaze(118, 282, 268, 46, now + 3, 0.9, 20);
    },
    swap({ s, now }) {
      sky(0.8); const k = ramp(s, 2, 5.6); g.fillStyle = '#17131d'; g.fillRect(L, 142, 200 - L, 500); g.fillStyle = '#16244a'; g.fillRect(200, 142, R, 500); haze(300, 210, 130, 70, k); seg(L, 142, R, 142, PALE, 0.8, 1.4); seg(200, 24, 200, 280, PALE, 0.6, 1.2);
      // 上：活着的时候。下：现在
      robe(48, 50, 0.76); table(122, 112, 46); seek(122, 80, 1, 6.4); jar(176, 128, 26, 1); mat(290, 122, 70); gold(292, 108, 0.6, 4.6); dog(246, 128, 0.8, 1, now, 0.4); for (let n = 0; n < 6; n++) { ell(292 + Math.cos(n) * 9, 108 + Math.sin(n) * 6, 1.4, 1.4); fill(`rgb(${RED})`); }
      for (let n = 0; n < 7; n++) { const q = 146 + n * 5; if (n / 7 < k) { ell(104, q, 1.6, 1.6); fill(`rgba(${SEEK},0.9)`); ell(300, q, 1.6, 1.6); fill(`rgba(${GOLD},0.9)`); } } fade(k, () => { blaze(-420, 186, 254, 48, now); seek(104, 206, 1, 6.4); blaze(60, 150, 256, 28, now + 3); embrace(300, 206, 0.8, now); });
    },
    chasm({ s, now }) {
      sky(0.7); g.fillStyle = '#05060c'; g.fillRect(L, 130, R - L, 600); haze(360, 100, 180, 100, 0.9); const cliff = (e, c, line) => { const X = (q) => 200 + e * q; shape([[X(700), 158], [X(200), 152, X(104), 158], [X(84), 164], [X(92), 186], [X(76), 208], [X(86), 236], [X(66), 262], [X(74), 320], [X(700), 320]]); g.closePath(); fill(c); ink(line, 1, 1.8); for (let n = 0; n < 22; n++) { const [a, d, u] = RND[n + 30], q = 110 + a * 330, y = 174 + d * 90; path([[X(q), y], [X(q + 10), y + 10 + u * 8], [X(q + 7), y + 24]]); ink(line, 0.35, 0.9); } }; cliff(-1, '#2e1c24', '206,140,120'); cliff(1, '#26365e', GOLD);
      for (let n = 0; n < 9; n++) seg(134 + n * 1.5, 190 + n * 12, 266 - n * 1.5, 190 + n * 12, PALE, 0.13 - n * 0.013, 0.9); blaze(L, 60, 158, 34, now); embrace(340, 124, 0.74, now); const k = Math.sin(Math.min(s, 6) / 6 * Math.PI * 1.5); // 走到边上，过不去
      const ax = lerp(40, 88, Math.abs(k)), bx = lerp(296, 312, 1 - Math.abs(k)) - 0; seek(ax, 146, 1, 6.4); say(ax, 146, 0, SEEK, 0.9, now, 34, 0.4); for (let n = 0; n < 3; n++) folk(bx - n * 0 + (n - 1) * 12 - 2, 148 + (n % 2) * 3, 1, 3.6); for (let n = 0; n < 5; n++) { const q = (now * 0.22 + n / 5) % 1; ell(118 + n * 2 + q * 8, 166 + q * q * 120, 2.6 * (1 - q * 0.6), 2.2 * (1 - q * 0.6)); fill(`rgba(206,140,120,${1 - q})`); }
    },
    five({ s, now }) {
      under(now, 138); const k = ramp(s, 0.4, 2.6); haze(216, 96, 200, 70, 0.7); g.beginPath(); g.rect(108, 44, 216, 94); fill('#2a2444'); ink(PALE, 1, 1.6); seg(100, 44, 332, 44, GOLD, 1, 3); for (let y = 58; y < 138; y += 14) seg(108, y, 324, y, PALE, 0.15, 0.6); table(216, 116, 46); brothers(216, 92, 78, now); robe(140, 58, 0.5); jar(306, 136, 30, 1); house(420, 138, 0.7, now); house(16, 138, 0.7, now);
      blaze(L, R, 262, 52, now); seek(200, 210, 1, 7.4); say(200, 210, -Math.PI / 2, SEEK, k, now, 66, 0.6); blaze(140, 262, 262, 30, now + 4);
    },
    moses({ s, now }) {
      room(196); const k = ramp(s, 0.4, 3.4); scroll(200, 116, 232, 112, { open: k, rows: 5, cols: 3, glow: 1.1 }); jar(20, 212, 56, 1); for (const [x, a] of [[14, -0.25], [21, 0.02], [28, 0.22]]) at(x, 160, a, () => { g.beginPath(); g.rect(-4, -16, 8, 28); fill('#a58a5c'); ink('255,236,196', 1, 1); }); rolled(344, 204, 44); rolled(352, 214, 44); rolled(338, 224, 44);
      brothers(200, 218, 106, now, 1, k); for (let n = 0; n < 5; n++) { const t = Math.PI * (0.02 + n * 0.24), x = 200 + Math.cos(t) * 106, y = 218 + Math.sin(t) * 32; for (let m = 0; m < 4; m++) { const q = (now * 0.3 + m / 4 + n * 0.13) % 1; ell(lerp(lerp(200, x, 0.6), x, q), lerp(180, y - 7, q), 1.5, 1.5); fill(`rgba(${GOLD},${Math.sin(Math.PI * q) * k})`); } }
    },
    sent({ s, now }) {
      sky(1); far(160, 0.6); ground(172, '#161f3b'); tomb(66, 184, 0.86, 0, 0.75 * ramp(s, 0, 1.6)); house(322, 192, 1.12, now); const t = ramp(s, 0.8, 5), Q = curve([68, 190], [110, 250], [190, 244], [276, 214]); prints(Q, t, ABRA, 1); const [x, y] = Q(t); haze(x, y - 5, 60, 44, 1); light(x, y - 6, 7, ABRA, 1); rings(x, y - 6, 0.8, ABRA, 2, 13, now);
      const k = ramp(s, 4, 6.2); for (let n = 0; n < 5; n++) { const a = n * 0.5 - 1, X = lerp(322, 322 + a * 38, k), Y = lerp(188, 218 + Math.cos(a) * 14, k); light(X, Y, 4.4, KIN, k); ring(X, Y, 9, GOLD, k * 0.8 * (0.6 + 0.4 * Math.sin(now * 2 + n)), 1.1); }
    },
    deaf({ s, now }) {
      room(200, '#231c3c', '#2a2444'); const k = ramp(s, 0.6, 3.4); g.beginPath(); g.rect(42, 74, 66, 128); fill('#0c1530'); for (let n = 0; n < 12; n++) { ell(47 + RND[n][0] * 56, 80 + RND[n][1] * 60, 1.1, 1.1); fill(`rgba(${LAMP},1)`); } g.fillStyle = '#1a2648'; g.fillRect(43, 178, 64, 24); g.beginPath(); g.rect(42, 74, 66, 128); ink(GOLD, 1, 2); seg(32, 72, 118, 72, WOOD, 1, 5); haze(76, 168, 120 * k, 90 * k, 1); light(76, 172, 9 * k, ABRA, k); rings(76, 172, k, ABRA, 4, 17, now); say(76, 172, 0.12, ABRA, ramp(s, 2.4, 4), now, 90, 0.4);
      // 经卷搁在架子上，没人打开；五个人还围着桌子
      seg(300, 96, 396, 96, WOOD, 1, 5); for (const x of [310, 386]) seg(x, 96, x, 108, WOOD, 1, 2.6); rolled(334, 86, 46); rolled(352, 75, 46);
      table(262, 222, 60); for (let n = 0; n < 5; n++) { const t = Math.PI * (-0.42 + n * 0.21), x = 262 + Math.cos(t) * 84, y = 218 + Math.sin(t) * 36; light(x, y, 4.8, KIN, 0.95); say(x, y, Math.atan2(218 - y, 262 - x), KIN, 0.6, now + n * 0.4, 14, 0.5); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
