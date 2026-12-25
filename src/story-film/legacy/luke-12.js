// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《路加福音》第 12 章故事版的画面：不要怕，不要忧虑，醒着等候。
// 光的说法照第 15 章：耶稣 = 金，门徒 = 稍大的蓝白，众人与仆人 = 蓝白，法利赛人 = 淡紫，彼得 = 橙，官长 = 紫，兵丁 = 红。
// 比喻里：主人、富人、家主 = 橙；管家 = 青；仆人 = 蓝白；贼 = 暗红。上帝只画成光，没有样子。
// 第 13、14 章共用的布景也在这里（lib）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';

export const SEEK = '236,158,96', ELDER = '150,206,196', PHAR = '192,166,232', GRAIN = '222,190,112', RED = '226,120,92', KING = '176,132,226', LEAF = '150,206,186', WOOD = '#4a3828', WALL = '#1b2748';
export const RND = (() => { const r = seeded(1213); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();

/** 路加 12–14 章共用的布景 */
export const lib = (K) => {
  const { g, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky, at } = K, P = props(K), { shape, haze } = P;
  const box = (x, y, w, h, f, c = PALE, a = 0.9, lw = 1) => { g.beginPath(); g.rect(x, y, w, h); if (f) fill(f); if (a) ink(c, a, lw); };
  const poly = (pts, f, c = PALE, a = 0.9, lw = 1) => { path(pts); g.closePath(); if (f) fill(f); if (a) ink(c, a, lw); };
  const alpha = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const folk = (x, y, a = 1, r = 2.9) => light(x, y, r, LAMP, a), pupil = (x, y, a = 1, r = 4) => light(x, y, r, LAMP, a), phar = (x, y, a = 1, r = 4.2) => light(x, y, r, PHAR, a);
  const seek = (x, y, a = 1, r = 6) => light(x, y, r, SEEK, a), elder = (x, y, a = 1, r = 5.4) => light(x, y, r, ELDER, a);
  const rings = (x, y, a, c, n, r0, now) => { for (let m = 0; m < n; m++) ring(x, y, r0 + m * 7 + Math.sin(now * 1.4 + m), c, a * (0.7 - m * (0.55 / n)), 1.1); };
  const jesus = (x, y, now, a = 1, r = 6.4) => { light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a); rings(x, y, a, GOLD, 3, r * 2, now); };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L, y - 0.5, R - L, 80); };
  const field = (k, y = 168, c = '#18213c', a = 0.8) => { day(k); far(y, a); P.ground(y + 6, c); };
  const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  const prints = (Q, t, c, k = 1, gap = 0.045, t0 = 0) => { for (let q = t0, n = 0; q < t - 0.03; q += gap, n++) { const [x, y] = Q(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.4 * k, 1.4 * k); fill(`rgba(${c},${lerp(0.35, 0.85, q / Math.max(0.05, t))})`); } };
  const tuft = (x, y, h, now, c = LEAF, a = 0.6) => { for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.45 + Math.sin(now + x) * 0.8, y - h, c, a, 0.8); };
  const grass = (y0, deep, now, c, a) => { for (let n = 0; n < 90; n++) { const [p, q, r] = RND[n]; tuft(L + p * (R - L), y0 + q * deep, 4 + r * 5, now, c, a); } };
  /** 说出去的话：几道弧，dir 是朝哪边（弧度） */
  const say = (x, y, dir, c, a, now, reach = 34, n = 4) => { for (let m = 0; m < n; m++) { const q = (now * 0.32 + m / n) % 1; g.beginPath(); g.arc(x, y, 9 + q * reach, dir - 0.62, dir + 0.62); ink(c, a * 0.95 * Math.sin(Math.PI * (0.12 + q * 0.88)), 1.4); } };
  const flame = (x, y, h, now, a = 1) => { if (a <= 0.02 || h <= 0.3) return; haze(x, y - h * 0.4, h * 1.3, h * 1.2, 0.8 * a, '240,140,70'); for (const [k, c] of [[1, `rgba(226,110,70,${a})`], [0.68, `rgba(246,176,92,${a})`], [0.36, `rgba(255,240,200,${a})`]]) { const w = h * 0.34 * k, t = Math.sin(now * 5 + x) * h * 0.07; shape([[x - w, y - h * 0.12 * k], [x - w * 1.3, y - h * 0.5 * k, x + t, y - h * k * (1 + 0.06 * Math.sin(now * 7 + x))], [x + w * 1.3, y - h * 0.5 * k, x + w, y - h * 0.12 * k], [x, y + h * 0.1 * k, x - w, y - h * 0.12 * k]]); fill(c); } };
  /** 小油灯：扁的陶碗，一边有嘴，嘴上一点火 */
  const lamp = (x, y, k, now, on = 1) => { if (on > 0.02) haze(x + 10 * k, y - 8 * k, 46 * k, 38 * k, 0.75 * on); shape([[x - 9 * k, y - 4 * k], [x, y - 7 * k, x + 7 * k, y - 4 * k], [x + 12 * k, y - 6 * k], [x + 12 * k, y - 2 * k], [x + 5 * k, y + 5 * k, x - 3 * k, y + 4 * k], [x - 9 * k, y + 2 * k, x - 9 * k, y - 4 * k]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.1); if (on > 0.02) flame(x + 12 * k, y - 5 * k, 11 * k * on, now, on); };
  const loaf = (x, y, w = 8) => { ell(x, y + w * 0.12, w, w * 0.48); fill('#7a5430'); ell(x, y, w, w * 0.46); fill('#bf9050'); ink('250,222,168', 1, 1); for (const [u, v, r] of [[-0.45, -0.04, 0.14], [0.08, -0.2, 0.11], [0.42, 0.07, 0.15], [-0.06, 0.17, 0.12]]) { ell(x + u * w, y + v * w, w * r, w * r * 0.55); fill('rgba(112,68,34,0.8)'); } };
  const cup = (x, y, k = 1) => { shape([[x - 4 * k, y - 7 * k], [x - 4 * k, y, x, y], [x + 4 * k, y, x + 4 * k, y - 7 * k]]); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1); };
  const table = (x, y, w, food = 1) => { for (const e of [-0.7, 0.7]) seg(x + e * w, y, x + e * w, y + w * 0.26, PALE, 0.9, 2); ell(x, y + 3, w, w * 0.27); fill('#141d38'); ell(x, y, w, w * 0.27); fill('#2b3558'); ink(GOLD, 1, 1.4); ell(x, y, w * 0.86, w * 0.21); ink(GOLD, 0.35, 0.7); if (food) { for (const [dx, dy] of [[-0.5, -0.05], [-0.28, 0.06], [0.14, 0.08], [0.46, 0.01], [0.02, -0.09]]) loaf(x + dx * w, y + dy * w, w * 0.13); cup(x + w * 0.3, y - w * 0.05, w / 60); cup(x - w * 0.14, y - w * 0.06, w / 60); } };
  /** 坐席用的垫子 */
  const mat = (x, y, w = 17, c = '#5e3a52') => { path([[x - w * 0.86, y - 3], [x + w * 1.06, y - 3], [x + w * 0.9, y + 6], [x - w * 1.04, y + 6]]); g.closePath(); fill(c); ink(GOLD, 0.85, 1); for (const e of [-0.6, -0.2, 0.2, 0.6]) seg(x + e * w + 1, y - 3, x + e * w - 1, y + 6, GOLD, 0.4, 0.8); };
  const sack = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-13, -14, -4, -20], [-7, -26], [7, -26], [4, -20], [13, -14, 9, 0], [0, 2, -9, 0]]); g.closePath(); fill('#5a4a30'); ink(GRAIN, 1, 1.2); seg(-5, -20, 5, -20, GOLD, 1, 1.8); for (const e of [-4, 1, 5]) seg(e, -15, e - 1.4, -4, GRAIN, 0.4, 0.7); });
  const coin = (x, y, r, sq = 0.4, c = '#b98f46') => { if (sq < 0.7) { ell(x, y + r * 0.2, r, r * sq); fill('#6b4a2c'); } ell(x, y, r, r * sq); fill(c); ink('255,226,158', 1, 1); ell(x, y, r * 0.62, r * 0.62 * sq); ink('255,226,158', 0.6, 0.7); };
  const stack = (x, y, n, r = 8) => { for (let m = 0; m < n; m++) coin(x, y - m * r * 0.36, r); };
  const purse = (x, y, k, full = 1, c = '#5a4028') => at(x, y, 0, () => { g.scale(k, k); const h = lerp(7, 22, full), w = lerp(15, 13, full); shape([[-w, 0], [-w * 1.1, -h * 0.7, -4, -h], [-7, -h - 6], [7, -h - 6], [4, -h], [w * 1.1, -h * 0.7, w, 0], [0, 3, -w, 0]]); g.closePath(); fill(c); ink('255,206,140', 1, 1.4); seg(-5, -h, 5, -h, GOLD, 1, 1.6); });
  const wheat = (x0, x1, y, rows, now, c = GRAIN, a = 0.9, z = 1) => { g.beginPath(); for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 4; x < x1; x += 8 * z) { const h = (15 + r * 2) * z, w = Math.sin(now * 1.1 + x * 0.08) * 2, by = y + r * 8 * z; g.moveTo(x, by); g.lineTo(x + w, by - h); for (let n = 0; n < 3; n++) { const q = by - h + n * 3 * z; g.moveTo(x + w - 2.6 * z, q - 2 * z); g.lineTo(x + w, q + z); g.lineTo(x + w + 2.6 * z, q - 2 * z); } } ink(c, a, 0.95); };
  const road = (Q, w0, w1, a = 1) => { const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = Q(t), w = lerp(w0, w1, t); A.push([x, y - w * 0.4]); B.push([x, y + w * 0.4]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgba(70,66,84,${0.75 * a})`); path(A); ink(GOLD, 0.45 * a, 0.9); path(B.reverse()); ink(GOLD, 0.6 * a, 1); };
  const bricks = (x, y, w, h, bw = 18, bh = 8, a = 0.17) => { for (let q = bh, m = 0; q < h + bh; q += bh, m++) { if (q < h) seg(x, y + q, x + w, y + q, PALE, a, 0.6); for (let e = (m % 2) * bw * 0.5 + bw * 0.5; e < w; e += bw) seg(x + e, y + q - bh, x + e, y + Math.min(q, h), PALE, a * 0.85, 0.6); } };
  /** 平顶泥砖房，底边中间在 (x, y)；门是方的，上面一根木头过梁 */
  const house = (x, y, k, now, { lit = 1, open = 1, w = 128, up = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const h = w / 2; box(-h, -58, w, 58, WALL, PALE, 0.95, 1.4); bricks(-h, -58, w, 58); if (up) { box(h - 78, -88, 60, 30, '#17223f', PALE, 0.9, 1.2); bricks(h - 78, -88, 60, 30); seg(h - 82, -88, h - 14, -88, GOLD, 0.95, 2); box(h - 56, -80, 10, 11, `rgba(${GOLD},${lit * 0.8})`, GOLD, 0.9, 1); }
    seg(-h - 4, -58, h + 4, -58, GOLD, 0.95, 2.2); for (let e = -h + 6; e < h - 4; e += 14) { ell(e, -53, 2, 2); fill('#6b4a2c'); ink(GOLD, 0.6, 0.6); }
    if (w > 100) for (let n = 0; n < 7; n++) box(-h - 5 * (6 - n) - 4, -8.2 * (n + 1), 5 * (6 - n) + 4, 8.2, '#22304f', PALE, 0.7, 0.8);
    for (const e of w > 100 ? [-44, 32] : [h - 24]) { box(e, -40, 12, 13, `rgba(${GOLD},${lit * (0.75 + 0.1 * Math.sin(now * 1.7 + e))})`, GOLD, 0.95, 1); }
    box(-12, -38, 24, 38, '#070b17', null, 0); { const q = g.createLinearGradient(0, -38, 0, 0); q.addColorStop(0, `rgba(196,140,76,${open})`); q.addColorStop(1, `rgba(246,206,128,${open})`); box(-12, -38, 24, 38, q, GOLD, 1, 1.5); } seg(-17, -40, 17, -40, '150,108,66', 1, 4);
  });
  const town = (x, y, k, lit, now) => at(x, y, 0, () => { g.scale(k, k); for (let row = 2; row >= 0; row--) for (let n = 0; n < 11 - row * 2; n++) { const [a, b, c] = RND[row * 13 + n + 20], w = 15 + a * 10, h = 15 + b * 16 + row * 13, q = -96 + row * 17 + n * 17.5; box(q, -h, w, h, row ? '#17233f' : WALL, PALE, 0.8, 1); seg(q - 1, -h, q + w + 1, -h, PALE, 0.95, 1.5); for (const e of [4, 11]) if (e < w - 4) box(q + e, -h + 5, 3.6, 5, lit > 0.02 ? `rgba(${GOLD},${lit * (0.65 + 0.25 * Math.sin(now * 1.4 + c * 20 + e))})` : '#0a1022', null, 0); } });
  /** 屋里：砖墙、木梁的平顶、地 */
  const room = (FY = 204, top = 34) => { g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 1100); bricks(L, top + 6, R - L, FY - top - 6, 36, 14, 0.17); g.fillStyle = '#0c1329'; g.fillRect(L, -400, R - L, 400 + top); seg(L, top, R, top, '160,116,72', 1, 4); for (let n = -8; n < 14; n++) { ell(n * 52 + 10, top + 7, 5, 5); fill('#5a4028'); ink(GOLD, 0.7, 0.8); } g.fillStyle = '#1d2746'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, PALE, 0.9, 1.3); for (let n = 1; n < 8; n++) seg(L, FY + n * (5 + n), R, FY + n * (5 + n), PALE, 0.24, 0.7); };
  /** 门：底边中间 (x, y)；open 0 木门关着，1 开着 */
  const doorway = (x, y, w, h, open, night = 0) => { box(x - w / 2, y - h, w, h, night ? '#0a1330' : '#0a0f20', GOLD, 1, 1.4); if (night) for (const [a, b, c] of RND.slice(0, 9)) { ell(x - w / 2 + 4 + a * (w - 8), y - h + 5 + b * h * 0.6, 0.5 + c * 0.6, 0.5 + c * 0.6); fill('rgba(230,238,255,0.9)'); } const d = w * lerp(1, 0.16, open); box(x - w / 2, y - h, d, h, '#5a4028', '214,164,104', 1, 1.2); for (let n = 1; n < 5; n++) seg(x - w / 2 + (d * n) / 5, y - h, x - w / 2 + (d * n) / 5, y, '214,164,104', 0.5, 0.8); for (const q of [0.25, 0.75]) seg(x - w / 2, y - h * q, x - w / 2 + d, y - h * q, '214,164,104', 0.9, 2.4 * Math.min(1, d / w + 0.3)); seg(x - w / 2 - 6, y - h - 2, x + w / 2 + 6, y - h - 2, '160,116,72', 1, 5); };
  const crown = (x, y, k, c = GOLD, a = 1) => { if (a <= 0.01) return; at(x, y, 0, () => { const was = g.globalAlpha; g.globalAlpha = was * a; g.scale(k * 0.82, k * 0.82); ell(0, -7, 10, 3.6); fill('#4a3a1e'); ink('176,136,66', 1, 1); g.beginPath(); g.ellipse(0, -7, 10, 3.6, 0, Math.PI, 0, true); g.lineTo(10, -3.4); g.ellipse(0, -3.4, 10, 3.6, 0, 0, Math.PI); g.closePath(); fill('#d9ae5c'); ink('255,240,204', 1, 0.9); ell(0, -1.5, 1.6, 1.5); fill('rgb(255,248,226)'); g.globalAlpha = was; }); };
  const king = (x, y, a = 1, r = 6) => { light(x, y, r, KING, a); crown(x, y - r - 3, r / 6.5, GOLD, a); };
  const spear = (x, y, rot, len = 60, a = 1) => at(x, y, rot, () => { seg(0, 0, 0, -len, '190,150,110', a, 1.6); path([[-2.6, -len], [0, -len - 10], [2.6, -len]]); g.closePath(); fill(`rgba(200,214,240,${a})`); });
  /** 搭在横杆上的长布：古代的外袍就是一整幅布 */
  const cloak = (x, y, w, h, c = '#6e3348', line = GOLD, now = 0) => { seg(x - w * 0.62, y, x + w * 0.62, y, '190,150,110', 1, 2.8); const sway = Math.sin(now * 0.8) * 1.4; const part = (x0, x1, d, slant, a) => { shape([[x0, y - 2], [x1, y - 2], [x1 + 3, y + d * 0.5, x1 - 2 + sway, y + d + slant], [(x0 + x1) / 2 + 5, y + d + slant * 0.5 + 5, x0 + 2 + sway, y + d - slant], [x0 - 3, y + d * 0.5, x0, y - 2]]); g.closePath(); fill(c); if (a) { g.globalAlpha *= 1; fill(a); } ink(line, 1, 1.4); for (let n = 1; n < 6; n++) { const q = lerp(x0, x1, n / 6); g.beginPath(); g.moveTo(q, y); g.quadraticCurveTo(q + Math.sin(n * 2.3) * 7, y + d * 0.45, q + Math.sin(n * 1.3) * 4, y + d * 0.9); ink(line, 0.35, 1); } for (let n = 0; n <= 9; n++) { const u = n / 9, q = lerp(x0 + 2, x1 - 2, u) + sway, e = y + d + lerp(-slant, slant, u) + 3 * Math.sin(u * Math.PI); seg(q, e, q, e + 6, line, 0.75, 0.9); } }; part(x - w * 0.5, x + w * 0.42, h, 5, 'rgba(0,0,0,0.25)'); part(x - w * 0.36, x + w * 0.5, h * 0.62, -9); };
  const scroll = (x, y, w, h, lines = 5, a = 1) => alpha(a, () => { box(x - w / 2, y - h / 2, w, h, '#cdb98a', GOLD, 1, 1); for (let n = 0; n < lines; n++) { const q = y - h / 2 + ((n + 0.8) / (lines + 0.6)) * h; let e = x - w / 2 + 6; for (let m = 0; e < x + w / 2 - 8; m++) { const d = 3 + RND[(n * 11 + m) % 200][0] * 7; seg(e, q, Math.min(e + d, x + w / 2 - 6), q, '88,62,36', 0.9, 1.3); e += d + 3; } } for (const e of [-1, 1]) { const u = x + e * w / 2; box(u - 3.6, y - h / 2, 7.2, h, '#b8a375', GOLD, 1, 1); seg(u - e, y - h / 2 + 3, u - e, y + h / 2 - 2, '110,84,52', 0.6, 0.8); ell(u, y - h / 2, 3.6, 1.6); fill('#e0cf9f'); ink('110,84,52', 1, 0.8); ell(u - e * 0.5, y - h / 2, 1.7, 0.7); ink('110,84,52', 1, 0.7); } }); // 皮卷两端自己卷起来，没有木轴
  const stick = (x, y, rot, len, a = 1, c = '196,150,104') => at(x, y, rot, () => { seg(0, 0, 0, -len, c, a, 3); seg(-1, -len * 0.4, 3, -len * 0.48, c, a, 1.2); });
  const cloud = (x, y, k, a = 1, dark = 0) => alpha(a, () => { for (const [dx, dy, r] of [[-34, 6, 18], [32, 7, 17], [-12, -4, 22], [14, -2, 20], [0, 8, 20]]) { ell(x + dx * k, y + dy * k, r * k * 1.15, r * k * 0.8); fill(dark ? '#1a2036' : '#22304f'); for (let n = 0; n < 4; n++) { ell(x + dx * k, y + dy * k + n * 1.6, r * k * 1.15 * (1 - n * 0.2), r * k * 0.8 * (1 - n * 0.2), 0, Math.PI * 1.08, Math.PI * 1.92); ink(LAMP, n ? 0.28 : 0.8, n ? 0.7 : 1.1); } } });
  /** 站着的小麻雀，头朝 dir */
  const sparrow = (x, y, k, dir, now, c = '#6a5238') => at(x, y, 0, () => { g.scale(k * dir, k); const b = Math.sin(now * 2.2 + x) * 0.05; for (const e of [-2, 3]) { seg(e, -4, e, 0, GOLD, 1, 1); seg(e, 0, e + 3, 0, GOLD, 1, 0.9); } poly([[-9, -10], [-20, -7], [-19, -3], [-8, -6]], '#4a3828', GRAIN, 1, 0.9); ell(0, -10, 10, 7, -0.25); fill(c); ink(GRAIN, 1, 1.1); at(8, -16, b, () => { ell(0, 0, 5.4, 5); fill('#8a6a44'); ink(GRAIN, 1, 1.1); path([[5, -1], [9.5, 0.6], [4.6, 2]]); g.closePath(); fill(`rgb(${GOLD})`); ell(2, -1, 0.9, 0.9); fill('#0a0f20'); }); shape([[-10, -11], [-4, -17, 5, -11], [-1, -5, -10, -8]]); g.closePath(); fill('#4a3828'); ink(GRAIN, 0.9, 0.9); });
  /** 乌鸦：fly 飞着，不然站着啄地 */
  const raven = (x, y, k, dir, now, fly = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#070b18', q = '170,190,236'; if (fly) { const w = Math.sin(now * 5 + x) * 9; shape([[2, -3], [-4, -18 - w, -20, -26 - w], [-15, -20 - w], [-23, -19 - w], [-15, -13 - w * 0.6], [-20, -10 - w * 0.5], [-10, -4, -8, 0]]); g.closePath(); fill(c); ink(q, 1, 1.2); shape([[-18, -1], [-30, -4], [-29, 4], [-17, 3], [0, 9, 12, 1], [17, 1, 19, -2], [29, 0], [19, 2.4], [16, -7, 8, -5], [-6, -8, -18, -1]]); g.closePath(); fill(c); ink(q, 1, 1.3); ell(16, -2, 1, 1); fill(`rgb(${GOLD})`); } else { for (const e of [-1, 5]) { seg(e, -7, e, 0, q, 1, 1.2); seg(e - 2, 0, e + 4, 0, q, 1, 1); } at(0, -12, 0.35 + 0.18 * Math.sin(now * 2.4 + x), () => { shape([[-12, -2], [-28, 0], [-27, 6], [-10, 6], [4, 9, 12, 1], [20, 2, 22, -1], [31, 2], [22, 4], [20, -8, 10, -6], [-2, -9, -12, -2]]); g.closePath(); fill(c); ink(q, 1, 1.3); shape([[-12, 0], [-2, -6, 8, 0], [-2, 6, -20, 4]]); ink(q, 0.7, 1); ell(18, -1, 1.1, 1.1); fill(`rgb(${GOLD})`); }); } });
  /** 泥砖仓房：上面开着口，粮食堆得冒尖 */
  const barn = (x, y, w, h, full, rise = 1) => { const t = h * rise; box(x - w / 2, y - t, w, t, WALL, PALE, 0.95, 1.4); bricks(x - w / 2, y - t, w, t, 16, 8, 0.24); if (rise < 0.98) { for (let e = 0; e < w; e += 16) if (RND[Math.floor(e)][0] > 0.4) box(x - w / 2 + e, y - t - 7, 14, 7, '#2b3a62', PALE, 0.8, 0.9); return; } if (full > 0) { shape([[x - w * 0.42, y - h], [x, y - h - w * 0.34 * full, x + w * 0.42, y - h]]); g.closePath(); fill('#8a6a34'); ink(GRAIN, 1, 1.3); for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 70], e = (a - 0.5) * 0.76; ell(x + e * w, y - h - b * (0.25 - e * e) * w * 0.5 * full, 1.6, 0.9, a * 3); fill(`rgb(${GRAIN})`); } } seg(x - w / 2 - 4, y - h, x + w / 2 + 4, y - h, GOLD, 1, 2.4); const d = Math.min(30, h * 0.5), dx = x - w * 0.27; box(dx - d * 0.36, y - d, d * 0.72, d, '#5a4028', GRAIN, 1, 1.2); seg(dx, y - d, dx, y, GRAIN, 0.7, 1); for (const e of [-0.02, 0.14, 0.3]) box(x + e * w, y - h * 0.82, w * 0.022, h * 0.15, '#0a0f20', PALE, 0.8, 0.8); }; // 门在一侧，墙高处三道通气的窄缝
  const sheaf = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = -6; n <= 6; n++) { path([[n * 1.8, 0], [n * 0.5, -13], [n * 2.4, -30 + Math.abs(n)]]); ink(GRAIN, 1, 1.3); ell(n * 2.5, -32 + Math.abs(n), 1.5, 3.4, n * 0.08); fill(`rgb(${GRAIN})`); } seg(-4, -13, 4, -13, '255,226,158', 1, 2.4); });
  const basket = (x, y, k = 1, full = 0) => at(x, y, 0, () => { g.scale(k, k); if (full) for (let n = 0; n < 9; n++) { ell(-12 + (n % 5) * 6, -16 - Math.floor(n / 5) * 4, 3.8, 3.8); fill(n % 2 ? '#9a4a4a' : '#8a5a8a'); ink('255,206,170', 0.9, 0.8); } shape([[-17, -14], [-14, 0], [0, 4, 14, 0], [17, -14]]); g.closePath(); fill(WOOD); ink(GRAIN, 1, 1.2); for (const q of [-10, -5]) seg(-16, q, 16, q, GRAIN, 0.6, 0.8); for (let n = -3; n <= 3; n++) seg(n * 4.6, -14, n * 4, 1, GRAIN, 0.5, 0.8); });
  const column = (x, y, h, w = 14) => { box(x - w / 2, y - h, w, h, '#22304f', PALE, 0.95, 1.2); for (const e of [-0.22, 0.22]) seg(x + e * w, y - h, x + e * w, y, PALE, 0.35, 0.8); box(x - w * 0.8, y - h - 6, w * 1.6, 6, '#2b3a62', PALE, 1, 1.1); box(x - w * 0.8, y - 5, w * 1.6, 5, '#2b3a62', PALE, 1, 1.1); };
  return { ...K, ...P, box, poly, alpha, folk, pupil, phar, seek, elder, rings, jesus, day, far, field, curve, prints, tuft, grass, say, flame, lamp, loaf, cup, table, mat, sack, coin, stack, purse, wheat, road, bricks, house, town, room, doorway, crown, king, spear, cloak, scroll, stick, cloud, sparrow, raven, barn, sheaf, basket, column, jar };
};

export const BEATS = [
  { at: '成千上万地聚拢来', set: 'crowd', dur: 6, p: {} },
  { at: '提防法利赛人的酵', set: 'leaven', dur: 6.5, p: {} },
  { at: '要在屋顶上被人宣扬', set: 'roof', dur: 7, p: {} },
  { at: '那些杀了身体', set: 'spears', dur: 7, p: {} },
  { at: '我要指给你们看该怕谁', set: 'gorge', dur: 6, p: {} },
  { at: '五只麻雀', set: 'sparrows', dur: 6, p: {} },
  { at: '一根根数过了', set: 'hair', dur: 7, p: {} },
  { at: '在人面前承认他的', set: 'own', dur: 7, p: {} },
  { at: '圣灵会教你们该说的话', set: 'court', dur: 6.5, p: {} },
  { at: '吩咐我的兄弟和我分家产', set: 'inherit', dur: 6.5, p: {} },
  { at: '一个人的生命不在于', set: 'greed', dur: 6.5, p: {} },
  { at: '田里收成很好', set: 'harvest', dur: 6, p: {} },
  { at: '把我的仓房拆了', set: 'barns', dur: 7.5, p: {} },
  { at: '灵魂啊，你有许多财物存着', set: 'rich', dur: 5.5, p: { night: 0 } },
  { at: '今天夜里就要向你讨回', set: 'rich', dur: 7, p: { night: 1 } },
  { at: '不要为性命忧虑吃什么', set: 'worry', dur: 6, p: {} },
  { at: '你们想想乌鸦', set: 'ravens', dur: 6.5, p: {} },
  { at: '寿命多加一刻', set: 'span', dur: 7, p: {} },
  { at: '你们想想百合花', set: 'lilies', dur: 7, p: {} },
  { at: '明天就被扔进炉子里', set: 'oven', dur: 7, p: {} },
  { at: '只要追求他的国', set: 'kingdom', dur: 7, p: {} },
  { at: '你们这小小的一群', set: 'flock', dur: 6, p: {} },
  { at: '不会旧的钱袋', set: 'purse', dur: 7, p: {} },
  { at: '你们要束好腰带', set: 'wait', dur: 7.5, p: {} },
  { at: '自己过来伺候他们', set: 'serve', dur: 7, p: {} },
  { at: '挖穿他的房子', set: 'thief', dur: 7, p: {} },
  { at: '你这个比喻是对我们说的', set: 'peter', dur: 5.5, p: {} },
  { at: '按时把口粮分给他们', set: 'ration', dur: 7, p: {} },
  { at: '动手打男女仆人', set: 'bad', dur: 6, p: { back: 0 } },
  { at: '在他想不到的日子', set: 'bad', dur: 6, p: { back: 1 } },
  { at: '要多挨打', set: 'rods', dur: 6, p: {} },
  { at: '给谁的多', set: 'trust', dur: 7, p: {} },
  { at: '把火扔在地上', set: 'fire', dur: 6.5, p: {} },
  { at: '一场洗要受', set: 'deep', dur: 6.5, p: {} },
  { at: '一家五个人要分裂', set: 'split', dur: 6.5, p: {} },
  { at: '他一样一样数', set: 'pairs', dur: 7, p: {} },
  { at: '看见西边起了云', set: 'west', dur: 6.5, p: {} },
  { at: '看见刮南风', set: 'south', dur: 6, p: {} },
  { at: '怎么不知道分辨这个时候', set: 'blind', dur: 6, p: {} },
  { at: '还在路上就要尽力', set: 'suit', dur: 7, p: {} },
  { at: '不还清最后一个小钱', set: 'jail', dur: 6.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, Object.fromEntries(Object.keys(b.p).map((k) => [k, 0]))]));

const sets = (K0) => {
  const K = lib(K0);
  const { g, alpha, at, bale, barn, basket, box, bricks, cloak, cloud, coin, column, crown, curve, day, doorway, elder, ell, far, field, fill, flame, folk, grass, ground, haze, house, ink, jar, jesus, king, lamp, light, loaf, mat, moon, ox, path, phar, poly, prints, pupil, purse, raven, rings, ring, road, room, sack, say, scroll, seek, seg, shape, sheaf, sheep, sky, sparrow, spear, stack, stick, sun, table, town, tuft, water, wheat, cup } = K;
  const lily = (x, y, h, k, now) => { if (k <= 0.02) return; const t = Math.sin(now * 0.9 + x) * 2, H = h * k; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - H * 0.5, x + t, y - H); ink(LEAF, 1, 2); for (const [q, e] of [[0.12, -1], [0.22, 1], [0.38, -1]]) { shape([[x, y - H * q], [x + e * 13, y - H * q - 7, x + e * 19 * k, y - H * q - 20 * k], [x + e * 6, y - H * q - 13, x, y - H * q - 5]]); fill('#2f5a58'); ink(LEAF, 0.9, 0.9); } const b = cl(k * 2 - 1); at(x + t, y - H, 0, () => { const z = lerp(0.35, 1, b); g.scale(z, z); for (const a of [-1.15, 1.15, -0.62, 0.62, 0]) at(0, 0, a * b, () => { shape([[-2, 0], [-10, -16, 0, -32], [10, -16, 2, 0]]); g.closePath(); fill('#e6ebfa'); ink('255,255,255', 1, 1); seg(0, -3, 0, -24, '178,190,226', 0.8, 0.8); }); for (const a of [-0.35, 0, 0.35]) { seg(0, -2, Math.sin(a) * 19, -19 * Math.cos(a), GOLD, b, 1.1); ell(Math.sin(a) * 20, -20 * Math.cos(a), 1.8, 1.8); fill(`rgba(${GOLD},${b})`); } }); };
  const goods = (x, y, now) => { sack(x - 28, y, 1); sack(x - 8, y + 3, 1.1); jar(x + 16, y + 3, 30, 1); jar(x + 34, y, 24, 1); };
  return {
    crowd({ s, now }) {
      field(0.45, 150); const k = ramp(s, 0, 5);
      for (let n = 0; n < 230; n++) { const [a, b, c, d] = RND[n], t = a * TAU, q = lerp(1.5, 1, cl(k * 1.4 - c * 0.4)), r = 52 + Math.sqrt(b) * 330, j = Math.sin(now * (2 + d) + n) * 2.6 * k, x = 200 + Math.cos(t) * r * q + j, y = 216 + Math.sin(t) * r * 0.22 * q; if (y < 158 || y > 292) continue; folk(x, y, 0.95, 2.2 + (y - 150) * 0.012); if (n % 9 === 0) { g.beginPath(); g.arc(x, y + 5, 6 + 3 * Math.sin(now * 2 + n), Math.PI, TAU); ink(GRAIN, 0.45 * k, 0.9); } } // 脚下踢起的土
      for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.2; pupil(200 + Math.cos(t) * 33, 214 + Math.sin(t) * 13, 1, 3.6); } jesus(200, 208, now);
    },
    leaven({ s, now }) {
      room(196); const k = ramp(s, 0.8, 6), w = lerp(66, 96, k), h = lerp(30, 74, k), D = () => { shape([[200 - w, 206], [200 - w * 1.02, 206 - h, 200, 206 - h], [200 + w * 1.02, 206 - h, 200 + w, 206]]); g.closePath(); };
      box(40, 236, 320, 9, '#4a3828', GRAIN, 1, 1.4); for (const x of [58, 336]) box(x, 245, 9, 60, '#3a2c22', GRAIN, 0.8, 1);
      D(); fill('#d8c49a'); ink('255,240,206', 1, 1.6); g.save(); D(); g.clip(); haze(170, 190, 30 + 110 * k, 24 + 70 * k, 1.5, '132,84,190'); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n], q = ramp(k, c * 0.7, c * 0.7 + 0.3); ell(200 + (a - 0.5) * w * 1.7, 204 - b * h * 0.85, (2 + c * 5) * q, (1.6 + c * 4) * q); ink('120,84,150', 0.8, 1); } g.restore();
      poly([[92, 204], [308, 204], [284, 238], [116, 238]], '#5a4028', GRAIN, 1, 1.8); for (const y of [214, 225]) seg(98 + (y - 204) * 0.6, y, 302 - (y - 204) * 0.6, y, GRAIN, 0.4, 0.9); // 揉面的木盆
      const P = [[326, 150], [346, 164], [350, 138]]; P.forEach(([x, y]) => phar(x, y, 1, 4.8)); const t = ramp(s, 0, 1.4); if (t < 1) { ell(lerp(318, 176, t), lerp(152, 172, t) - Math.sin(t * Math.PI) * 26, 5, 4); fill(`rgb(${PHAR})`); } for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; g.beginPath(); g.arc(200, 206, 90 + q * 34, Math.PI * 1.2, Math.PI * 1.8); ink(PHAR, 0.6 * (1 - q) * k, 1.2); }
    },
    roof({ s, now }) {
      const k = ramp(s, 2.6, 6); day(0.1 + 0.75 * k); far(182, 0.7); town(-60, 190, 0.9, 0.7, now); town(470, 190, 0.9, 0.7, now + 2); ground(190, '#18213c');
      box(96, 104, 208, 98, WALL, PALE, 1, 1.6); bricks(96, 104, 208, 98); seg(88, 104, 312, 104, GOLD, 1, 3); box(92, 95, 216, 9, '#22304f', PALE, 0.9, 1);
      box(134, 130, 84, 72, '#050916', PALE, 1, 1.4); box(238, 150, 30, 52, '#5a4028', GRAIN, 1, 1.3); seg(253, 150, 253, 202, GRAIN, 0.6, 1); for (const n of [0, 1, 2, 3, 4, 5]) box(306 + n * 7, 104 + n * 16.5, 9, 98 - n * 16.5, '#22304f', PALE, 0.7, 0.9); // 剖开看得见的内室；屋外的台阶
      folk(168, 176, 0.75, 3.6); folk(182, 178, 0.75, 3.6); for (let n = 0; n < 3; n++) { ell(172 + n * 2.6, 176 + Math.sin(now * 2 + n) * 0.7, 0.8, 0.8); fill(`rgba(${LAMP},0.8)`); }
      const t = ramp(s, 1.2, 3); if (t > 0) { const Q = curve([182, 172], [190, 140], [178, 120], [200, 88]); prints(Q, t, GOLD, 0.8, 0.09); }
      if (k > 0) { light(200, 86, 5.4, LAMP, k); haze(200, 86, 60, 40, 0.8 * k); for (let n = 0; n < 54; n++) { const q = (now * 0.1 + n * 0.382) % 1, u = (RND[n][0] - 0.5) * 2, X = 200 + u * 250 * q, Y = 84 - Math.sin(q * Math.PI * 0.8) * (34 + RND[n][1] * 26) + q * q * 150; light(X, Y, 1.7, GOLD, 0.95 * k * Math.min(1, q * 8, (1 - q) * 5)); } }
      for (let n = 0; n < 26; n++) { const [a, b] = RND[n]; folk(L + 300 + a * 640, 224 + b * 44, 0.4 + 0.6 * k, 3); }
    },
    spears({ s, now }) {
      sky(0.9); far(176, 0.7); ground(182, '#1c1c30'); const go = ramp(s, 0, 1.8), out = ramp(s, 3.6, 6.6), dead = ramp(s, 1.8, 3), x = 200, y = 216;
      ring(x, y, 11, PALE, 0.95 * dead, 2); ring(x, y, 19, PALE, 0.5 * dead, 1.2); folk(x, y, 1 - dead, 6);
      for (let n = 0; n < 6; n++) { const t = [-0.12, 0.42, 1.05, 2.09, 2.72, 3.26][n], r = lerp(lerp(170, 66, go), 150, out), px = x + Math.cos(t) * r, py = y + 6 + Math.sin(t) * r * 0.34, e = px < x ? 1 : -1; light(px, py, 4.6, RED, 1); if (out < 0.5) spear(px + e * 8, py + 4, e * lerp(0.7, 1.45, go), 50); }
      if (out > 0) for (let n = 0; n < 6; n++) alpha(out * 1.6, () => spear(x - 92 + n * 34 + (n > 2 ? 22 : 0), 232 + (n * 7) % 19, 1.35 + (n % 3) * 0.22, 52)); // 再也不能做什么：矛扔在地上，人散了
    },
    gorge({ s, now }) {
      sky(1); const k = ramp(s, 0, 3.4), G = [[L, 196], [150, 196], [186, 214], [204, 252], [220, 320], [284, 320], [300, 250], [322, 212], [352, 190], [R, 186], [R, 700], [L, 700]];
      { const q = g.createLinearGradient(0, 180, 0, 300); q.addColorStop(0, '#0b0a16'); q.addColorStop(1, '#6a2a1c'); g.fillStyle = q; g.fillRect(140, 188, 230, 200); } for (let n = 0; n < 11; n++) flame(212 + n * 8, 300 + (n % 3) * 6, (44 + (n * 17) % 34) * (0.5 + 0.5 * k), now + n, 0.95);
      path(G.slice(0, 5)); g.lineTo(L, 320); g.closePath(); fill('#18213c'); path(G.slice(0, 5)); ink(PALE, 0.95, 1.6); path(G.slice(5, 10)); g.lineTo(R, 320); g.closePath(); fill('#18213c'); path(G.slice(5, 10)); ink(PALE, 0.95, 1.6);
      for (const [a, b, c, d] of [[176, 222, 192, 250], [160, 214, 184, 262], [150, 236, 200, 292], [318, 226, 306, 262], [340, 212, 322, 262]]) seg(a, b, c, d, PALE, 0.35, 1);
      haze(200, 34, 240 * k, 150 * k, 1); for (let n = 0; n < 28; n++) { const a = (n / 28) * TAU + now * 0.03; seg(200 + Math.cos(a) * 24, 44 + Math.sin(a) * 24, 200 + Math.cos(a) * (n % 2 ? 48 : 72) * (0.6 + 0.4 * k), 44 + Math.sin(a) * (n % 2 ? 48 : 72) * (0.6 + 0.4 * k), GOLD, 0.85 * k, 1.4); } light(200, 44, 13, GOLD, k); // 只有光
      const f = lerp(168, 120, k); folk(f, 188, 1, 5.4); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.4 + n / 3) % 1); ring(f, 188, 6 + q * 18, LAMP, 0.7 * (1 - q) * k, 1); }
    },
    sparrows({ s, now }) {
      day(0.4); far(150); ground(156, '#18213c'); town(330, 162, 0.7, 0.8, now); town(-120, 162, 0.7, 0.8, now); box(20, 214, 360, 13, '#4a3828', GRAIN, 1, 1.6); for (const x of [44, 344]) box(x, 227, 11, 70, '#3a2c22', GRAIN, 0.8, 1.1); // 卖东西的木台
      for (let n = 0; n < 5; n++) { const x = 62 + n * 52, k = ramp(s, 1 + n * 0.75, 2 + n * 0.75); haze(x, 190, 40, 46, 1.1 * k); if (k > 0) for (let m = 0; m < 9; m++) { const a = Math.PI * (1.08 + m * 0.105); seg(x + Math.cos(a) * 34, 194 + Math.sin(a) * 34, x + Math.cos(a) * lerp(34, 42, k), 194 + Math.sin(a) * lerp(34, 42, k), GOLD, k, 1.3); } sparrow(x, 213 - Math.max(0, Math.sin(now * 3 + n * 2) - 0.92) * 40, 1.32, 1, now); }
      coin(328, 209, 9, 0.45, '#8a5a3a'); coin(351, 210, 9, 0.45, '#8a5a3a');
    },
    hair({ s, now }) {
      room(150); lamp(330, 128, 1, now); path([[70, 176], [330, 176], [366, 268], [34, 268]]); g.closePath(); fill('#4a3c30'); ink('214,180,130', 1, 1.4); for (let n = 1; n < 11; n++) seg(lerp(70, 34, n / 11), 176 + n * 8.36, lerp(330, 366, n / 11), 176 + n * 8.36, '214,180,130', 0.22, 0.9); // 席上散着几根长头发，光一根一根数过去；旁边一把木梳子
      haze(200, 214, 190, 80, 0.8); const N = 9, k = (s / 6.4) * N; for (let n = 0; n < N; n++) { const [a, b, c] = RND[n + 30], x0 = 128 + a * 46 - n * 2, y0 = 188 + n * 8.4, w = 130 + b * 56, on = cl(k - n), hot = cl(1 - Math.abs(k - n - 0.6) / 1.1), P = []; for (let q = 0; q <= 1.001; q += 0.04) P.push([x0 + q * w, y0 + Math.sin(q * (3 + c * 3) + a * 6) * (6 + b * 5) - q * 6 * (c - 0.5)]); path(P); ink('30,18,20', 0.8, 3); path(P); ink(on > 0.5 ? '232,184,132' : '128,88,70', 1, 1.5 + hot); if (on > 0.02) { const [u, v] = P[Math.min(P.length - 1, Math.floor(on * (P.length - 1)))]; haze(u, v, 30, 22, 0.5 + hot); light(u, v, 2 + hot * 1.4, GOLD, 1); } }
      at(92, 228, -0.12, () => { g.scale(1, 0.62); for (let n = 0; n < 13; n++) seg(-24 + n * 4, -24, -24 + n * 4, 24, '226,190,140', 1, n % 12 === 0 ? 3 : 1.5); box(-27, -7, 54, 14, '#7a5636', '255,222,170', 1, 1.4); });
    },
    own({ s, now }) {
      sky(1); const k = ramp(s, 1.4, 4), y = 226; ground(200, '#18213c'); haze(200, -20, 300, 130, 0.9); for (let r = 0; r < 3; r++) { const m = 13 + r * 4; for (let n = 0; n < m; n++) { const a = Math.PI * (1.08 + (n / (m - 1)) * 0.84), R0 = 150 + r * 24; light(200 + Math.cos(a) * R0 * 1.1, 172 + Math.sin(a) * R0 * 0.95, 2.6, '255,240,206', 0.9); } } // 天使：一排排的光
      for (let n = 0; n < 34; n++) { const [a, b] = RND[n], x = a < 0.5 ? lerp(-60, 150, a * 2) : lerp(250, 460, a * 2 - 1); folk(x, 250 + b * 30, 0.7, 2.8); }
      jesus(200, 214, now); const lx = 112, rx = lerp(286, 344, k);
      folk(lx, y, 1, 5.6); rings(lx, y, k, GOLD, 2, 11, now); say(lx + 4, y, -0.15, GOLD, k, now, 46); { const q = k; for (let n = 0; n < 16; n++) if (n / 16 < q) light(lerp(lx, 126, n / 16), lerp(y - 12, 92, n / 16), 1.5, GOLD, 0.9); } light(126, 80, 7 * k, GOLD, k); if (k > 0.2) rings(126, 80, k, GOLD, 2, 12, now); // 地上认他，天上也认这个人
      light(rx, y, 4.6, PALE, lerp(1, 0.6, k)); prints((t) => [lerp(270, rx - 8, t), y + 5], k, PALE, 1, 0.13); g.setLineDash([3, 4]); ring(274, 80, 9, PALE, 0.95 * k, 1.5); g.setLineDash([]);
    },
    court({ s, now }) {
      room(212, 10); for (const x of [-150, -40, 60, 372, 480]) column(x, 212, 176, 18); const k = ramp(s, 0.8, 3), t = ramp(s, 3, 5);
      box(214, 176, 170, 36, '#22304f', PALE, 1, 1.4); box(196, 194, 188, 18, '#2b3a62', PALE, 1, 1.3); for (const x of [244, 294, 344]) { box(x - 15, 158, 30, 18, '#4a3050', GOLD, 1, 1.3); for (const e of [-15, 12]) box(x + e, 146, 3, 12, '#5a4028', GOLD, 0.9, 0.9); } light(244, 148, 5.4, PHAR, 1); king(294, 146, 1, 6.6); light(344, 148, 5.4, KING, 1); // 台上坐着的官长
      for (const x of [170, 188]) { light(x + 210, 206, 4.4, RED, 1); spear(x + 216, 214, 0, 62); }
      folk(110, 214, 1, 5.6); haze(110, 150, 70, 110, k * 1.1); for (let n = 0; n < 14; n++) { const q = (now * 0.3 + n / 14) % 1; light(110 + Math.sin(q * 7 + n) * (18 * (1 - q)), 48 + q * 156, 1.8, GOLD, k * Math.sin(Math.PI * q)); } rings(110, 214, k, GOLD, 2, 11, now); for (let n = 0; n < 21; n++) { const q = (now * 0.13 + n / 21) % 1, X = [244, 294, 344][n % 3]; light(lerp(120, X, q), lerp(208, 150, q) - Math.sin(q * Math.PI) * (16 + (n % 3) * 9), 1.8, GOLD, 0.95 * t * Math.min(1, q * 7, (1 - q) * 7)); }
    },
    inherit({ s, now }) {
      field(0.42, 150); const k = ramp(s, 0.6, 3.6); house(130, 178, 1.05, now); goods(118, 224, now); sheep(52, 232, 0.62, 1); sheep(200, 236, 0.62, 2);
      { const y = lerp(194, 282, k); seg(136, 194, 136, y, '40,28,20', 1, 4.4); seg(136, 194, 136, y, '244,214,150', 1, 2.4); for (const q of [194, y]) seg(136, q - 9, 136, q + 5, '190,150,110', 1, 4); } // 拉一根绳，把一份家产从中间分开
      elder(66, 262, 1, 6); const x = lerp(170, 262, ramp(s, 1.6, 4)); light(x, 252, 6, SEEK, 1); say(x + 4, 248, -0.35, SEEK, ramp(s, 3.4, 4.6), now, 40); jesus(334, 224, now); for (let n = 0; n < 5; n++) pupil(362 + (n % 3) * 17, 204 + n * 11, 0.95, 3.6);
    },
    greed({ s, now }) {
      sky(0.9); ground(214, '#18213c'); const pile = [[60, 244, 0], [84, 247, 1], [108, 244, 0], [132, 247, 2], [156, 244, 0], [180, 246, 1], [72, 222, 0], [98, 221, 2], [122, 222, 0], [146, 221, 1], [168, 222, 0], [86, 198, 1], [110, 197, 0], [134, 198, 2], [156, 198, 0], [100, 174, 0], [124, 173, 1], [146, 174, 0], [114, 150, 2], [134, 150, 0], [124, 126, 0]];
      pile.forEach(([x, y, t], n) => { const k = ramp(s, n * 0.22, 0.5 + n * 0.22); if (k > 0) at(x, lerp(y - 40, y, k), 0, () => alpha(k, () => (t === 0 ? sack(0, 0, 1.05) : t === 1 ? jar(0, 0, 27, 1) : bale(0, 0, 24, 21, 1)))); }); for (const [x, m] of [[40, 5], [204, 6], [222, 3]]) stack(x, 258, Math.round(m * ramp(s, 1, 5)), 9);
      const x = 306, y = 216; haze(x, y, 70, 60, 0.9, SEEK); seek(x, y, 1, 11); g.setLineDash([4, 4]); ring(x, y, 24, LAMP, 0.95, 1.5); g.setLineDash([]); // 东西越堆越高，这一点光还是一样大
      for (const e of [-1, 1]) { seg(x - 34, y + e * 24, x + 34, y + e * 24, PALE, 0.6, 1); }
    },
    harvest({ s, now }) {
      day(0.7); far(132, 0.9); g.fillStyle = '#3a3230'; g.fillRect(L, 138, R - L, 500); const k = ramp(s, 0.4, 4.6); wheat(L, R, 156, 9, now, '244,208,122', 0.95, 1.15);
      barn(312, 214, 84, 62, 0.35 + k); for (let n = 0; n < 9; n++) { const q = ramp(s, 0.4 + n * 0.45, 1.2 + n * 0.45); if (q > 0) sheaf(52 + (n % 5) * 40 + Math.floor(n / 5) * 18, lerp(210, 238 + Math.floor(n / 5) * 22, q), 1.05 * q); } for (let n = 0; n < 30; n++) { const [a, b] = RND[n + 9]; ell(270 + a * 90, 216 + b * 10 * k, 2, 1.2, a * 3); fill(`rgba(${GRAIN},${k})`); } // 装不下，撒到外面
      seek(244, 206, 1, 7); rings(244, 206, 0.8, SEEK, 2, 14, now);
    },
    barns({ s, now }) {
      field(0.55, 160); const d = ramp(s, 0.3, 2.6), u = ramp(s, 2.4, 7); if (d < 0.98) alpha(1 - d * 0.3, () => barn(66, 214, 70, 58 * (1 - d * 0.9), 0, 1)); for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 40], q = ramp(d, c * 0.5, 0.5 + c * 0.5); if (q > 0) at(30 + a * 74, lerp(160 + b * 30, 212 + b * 16, q), a * 6 * q, () => box(-6, -3, 12, 6, '#2b3a62', PALE, 0.9, 0.9)); } // 旧的拆成一地砖
      barn(250, 222, 176, 150, 1, Math.max(0.05, u)); if (u < 0.98 && u > 0.03) for (const x of [150, 350]) { seg(x, 224, x, 224 - 150 * u - 12, '190,150,110', 1, 2.4); seg(x + 9, 224, x + 9, 224 - 150 * u - 12, '190,150,110', 1, 2.4); for (let y = 218; y > 220 - 150 * u; y -= 11) seg(x, y, x + 9, y, '190,150,110', 1, 1.8); }
      for (let n = 0; n < 7; n++) sack(130 + n * 34, 258 + (n % 2) * 5, 0.95); seek(110, 236, 1, 6.6);
    },
    rich({ s, now, p }) {
      const n0 = p.night; room(206); for (let r = 0; r < 4; r++) for (let n = 0; n < 23 - r; n++) { const x = -190 + n * 34 + r * 17; if (r % 2) jar(x, 206 - r * 27, 27, 0.95); else sack(x, 206 - r * 27, 1.02); } // 存货堆了一墙
      mat(104, 246, 44, '#5e3a52'); table(236, 236, 66, 1); jar(316, 250, 38, 1); lamp(210, 214, 1, now, 1 - n0);
      g.fillStyle = `rgba(4,7,18,${0.62 * n0})`; g.fillRect(L, -400, R - L, 1100); const up = ramp(n0, 0.35, 1); if (n0 > 0.02) { haze(110, 10, 110, 190, 1.1 * n0); for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1; light(110 + Math.sin(n * 2 + q * 5) * 9, lerp(226, 40, q), 1.6, GOLD, n0 * Math.sin(Math.PI * q)); } ring(104, 232, 10, SEEK, up, 1.5); ring(104, 232, 17, SEEK, up * 0.5, 1); }
      const y = lerp(232, 92, up); seek(lerp(104, 110, up), y, 1, lerp(9, 7, up)); if (n0 < 0.5) rings(104, 232, 1 - n0 * 2, SEEK, 3, 18, now);
    },
    worry({ s, now }) {
      sky(0.9); ground(214, '#18213c'); const k = ramp(s, 0.8, 4.6); haze(200, 118, 80 + 110 * k, 70 + 80 * k, 1); light(200, 118, lerp(7, 15, k), GOLD, 1); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; seg(200 + Math.cos(a) * 32, 118 + Math.sin(a) * 32, 200 + Math.cos(a) * lerp(32, n % 2 ? 46 : 58, k), 118 + Math.sin(a) * lerp(32, n % 2 ? 46 : 58, k), GOLD, k, 1.4); } // 性命
      ell(74, 150, 36, 9); fill('#26345a'); ink(GOLD, 1, 1.3); for (const [x, y] of [[56, 143], [82, 142], [68, 134]]) loaf(x, y, 14); jar(116, 156, 34, 1); cloak(322, 100, 50, 62, '#3b4a78', LAMP, now); // 食物和衣服
      jesus(200, 238, now, 1, 5.6); for (let n = 0; n < 10; n++) { const e = n < 5 ? -1 : 1, m = n % 5; pupil(200 + e * (38 + m * 21), 236 + (m % 2) * 12 + m, 1, 3.8); }
    },
    ravens({ s, now }) {
      day(0.55); far(148, 0.9); g.fillStyle = '#2a2836'; g.fillRect(L, 154, R - L, 500); seg(L, 154, R, 154, PALE, 0.8, 1.1); for (let n = 0; n < 9; n++) { const y = 166 + n * 13 + n * n * 0.4; seg(L, y, R, y, GRAIN, 0.3, 1); } for (let n = 0; n < 120; n++) { const [a, b] = RND[n]; seg(L + a * (R - L), 166 + b * 100, L + a * (R - L) + 1, 161 + b * 100, GRAIN, 0.7, 1.2); }
      haze(200, -30, 280, 190, 0.9); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 50], q = cl(s * 0.42 - c * 1.2), x = 40 + a * 320, y = lerp(-20, 206 + b * 50, q); if (q > 0) { ell(x, y, 2.4, 1.5, a * 4); fill(`rgb(${GOLD})`); } } // 养活它们的
      const t = ramp(s, 0, 4); raven(lerp(-40, 92, t), lerp(40, 84, t), 1.5, 1, now, 1); raven(lerp(460, 300, t), lerp(20, 62, t), 1.3, -1, now + 1, 1); raven(118, 222, 1.6, 1, now); raven(214, 248, 1.8, -1, now + 2); raven(312, 218, 1.5, -1, now + 4);
    },
    span({ s, now }) {
      sky(1); far(170, 0.8); ground(176, '#141d38'); const t = ramp(s, 0, 7), a = t * TAU * 2.2, X = (q) => 200 + Math.cos(q) * 96, Y = (q) => 226 + Math.sin(q) * 25; moon(lerp(66, 336, t), lerp(100, 74, t) - Math.sin(t * Math.PI) * 42, 1); { g.setLineDash([2, 6]); g.beginPath(); for (let q = 0; q <= t; q += 0.04) g.lineTo(lerp(66, 336, q), lerp(100, 74, q) - Math.sin(q * Math.PI) * 42); ink(PALE, 0.7, 1); g.setLineDash([]); }
      for (let q = 0; q < Math.min(a, TAU * 2.2); q += 0.17) { const m = q > TAU ? 7 : 0; ell(200 + Math.cos(q) * (96 + m), 226 + Math.sin(q) * (25 + m * 0.4), 2.6, 1.5); fill(`rgba(${SEEK},0.75)`); } // 铺盖空着，一夜绕着灯走，月亮照样走过去
      K.at(352, 214, 0, () => { mat(0, 0, 30, '#33456f'); mat(-22, -5, 9, '#5e3a52'); }); lamp(196, 226, 1.7, now, lerp(1, 0.35, t)); seek(X(a), Y(a) - 6, 1, 6); for (let n = 0; n < 9; n++) { const q = (n / 9) * TAU + now; seg(X(a) + Math.cos(q) * 10, Y(a) - 6 + Math.sin(q) * 10, X(a) + Math.cos(q) * (14 + 3 * Math.sin(now * 5 + n)), Y(a) - 6 + Math.sin(q) * (14 + 3 * Math.sin(now * 5 + n)), SEEK, 0.8, 1.1); }
    },
    lilies({ s, now }) {
      day(0.5); far(160, 0.8); ground(166, '#1b2a3c'); grass(180, 90, now); [[-90, 210, 80], [470, 214, 90], [-30, 250, 70], [520, 250, 80], [30, 226, 84], [128, 236, 118], [178, 262, 96], [76, 262, 128], [222, 240, 80]].forEach(([x, y, h], n) => lily(x, y, h, ramp(s, 0.2 + (n % 5) * 0.5, 3.6 + (n % 5) * 0.5), now)); haze(120, 150, 130, 90, 0.8 * ramp(s, 3, 6), '230,238,255');
      const d = 1 - 0.42 * ramp(s, 3.6, 6.4); alpha(d, () => { path([[304 - 62 * 0.86, 232 - 15], [304 + 62, 232 - 15], [304 + 62 * 0.86, 232 + 15], [304 - 62, 232 + 15]]); g.closePath(); fill('#4a2f70'); ink(GOLD, 1, 1.6); for (const q of [-0.55, 0, 0.55]) seg(304 + q * 62 * 1.05, 232 - 15, 304 + q * 62 * 0.95, 232 + 15, GOLD, 0.4, 0.9); for (const e of [-12, 12]) seg(304 - 62 * 0.93, 232 + e, 304 + 62 * 0.93, 232 + e, GOLD, 0.8, 1.2); crown(352, 204, 1.6, GOLD); }); // 所罗门的王袍平铺在地上，王冠搁在边上，反而暗下去
    },
    oven({ s, now }) {
      day(0.5); far(154, 0.8); ground(160, '#1b2a3c'); const cut = ramp(s, 1.6, 5); for (let n = 0; n < 150; n++) { const [a, b, c, d] = RND[n], x = L + a * 640, y = 184 + b * 84; tuft(x, y, lerp(17, 5, cut * (c < 0.75 ? 1 : 0.2)), now, LEAF, 0.95); if (d > 0.45 && cut < 0.6) { ell(x, y - 18, 3, 2.6); fill(`rgba(240,228,255,${1 - cut * 1.6})`); } }
      const x = 300, y = 248; poly([[x - 46, y], [x - 28, y - 82], [x + 28, y - 82], [x + 46, y]], '#5a3c30', '236,170,120', 1, 1.8); for (const q of [20, 40, 60]) seg(x - 46 + q * 0.22, y - q, x + 46 - q * 0.22, y - q, '236,170,120', 0.35, 0.9); shape([[x - 16, y], [x - 16, y - 26, x, y - 26], [x + 16, y - 26, x + 16, y]]); g.closePath(); fill('#120a0c'); ink('236,170,120', 1, 1.4); flame(x, y - 2, 20, now, 1); for (const e of [-14, 0, 14]) flame(x + e, y - 80, lerp(18, 48, cut) + e * 0.3, now + e, 1); ell(x, y - 82, 28, 6); ink('255,206,150', 1, 2); // 烧饼用的圆筒泥炉
      for (let n = 0; n < 7; n++) { const q = cl((s - 1.6 - n * 0.55) / 1.3); if (q > 0 && q < 1) at(lerp(120 - n * 8, x, q), lerp(226, y - 88, q) - Math.sin(q * Math.PI) * 60, q * 4, () => { for (let m = -3; m <= 3; m++) seg(m, 8, m * 2.6, -10, LEAF, 1, 1.4); seg(-3, 2, 3, 2, GOLD, 1, 1.6); }); }
      const [bx, by] = [118, 250]; for (let m = -5; m <= 5; m++) seg(bx + m * 1.3, by, bx + m * 3.4, by - 28 + Math.abs(m), LEAF, cut, 1.5); seg(bx - 6, by - 11, bx + 6, by - 11, GOLD, cut, 2); // 割下来捆好的草
    },
    kingdom({ s, now }) {
      sky(0.9); const k = ramp(s, 0, 6.6); haze(296, 88, 230, 170, 1); for (let n = 0; n < 26; n++) { const a = Math.PI * (1 + n / 25); seg(296 + Math.cos(a) * 30, 116 + Math.sin(a) * 30, 296 + Math.cos(a) * (n % 2 ? 70 : 100), 116 + Math.sin(a) * (n % 2 ? 70 : 100), GOLD, 0.8, 1.3); } light(296, 104, 13, GOLD, 1); path([[L, 220], [80, 214], [180, 170], [260, 122], [296, 116], [340, 124], [430, 180], [R, 206], [R, 500], [L, 500]]); g.closePath(); fill('#18213c'); ink(PALE, 0.95, 1.5); for (let n = 0; n < 40; n++) { const [a, b] = RND[n]; tuft(-100 + a * 600, 226 + b * 50, 7, now); }
      const Q = curve([24, 262], [250, 280], [150, 190], [288, 126]); road(Q, 30, 6); const t = k * 0.86, [x, y] = Q(t); prints(Q, t, LAMP, 1); pupil(x, y - 5, 1, lerp(6, 4.4, t)); rings(x, y - 5, 0.7, GOLD, 2, 11, now); // 往那边走；要用的东西跟在后面一样样加上
      const got = [ramp(s, 2, 3), ramp(s, 3, 4), ramp(s, 4, 5)]; if (got[0]) alpha(got[0], () => { haze(70, 226, 40, 26, 0.8); loaf(62, 230, 13); loaf(82, 232, 13); loaf(72, 222, 13); }); if (got[1]) alpha(got[1], () => { haze(136, 212, 34, 34, 0.8); jar(136, 232, 40, 1); }); if (got[2]) alpha(got[2], () => { haze(300, 236, 44, 40, 0.8); cloak(300, 208, 46, 48, '#3b4a78', LAMP, now); });
    },
    flock({ s, now }) {
      sky(0.85); far(150, 1); ground(156, '#141d38'); const k = ramp(s, 0.6, 5); haze(200, 60, 320 * k, 220 * k, 1); for (let n = 0; n < 9; n++) { const q = (now * 0.16 + n / 9) % 1; ell(200, 230, 40 + q * 220, 10 + q * 52); ink(GOLD, 0.6 * (1 - q) * k, 1.2); } light(200, 62, 15 * k, GOLD, k); for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU; seg(200 + Math.cos(a) * 26, 62 + Math.sin(a) * 26, 200 + Math.cos(a) * (n % 2 ? 40 : 56) * k, 62 + Math.sin(a) * (n % 2 ? 40 : 56) * k, GOLD, k, 1.4); }
      for (const [x, y, z, e] of [[166, 206, 0.66, 0], [226, 204, 0.66, 0], [196, 216, 0.74, 0.3], [150, 228, 0.8, 0], [242, 226, 0.8, 0.6], [188, 242, 0.92, 0], [226, 250, 0.96, 0]]) sheep(x, y, z, now * 0.2, e);
    },
    purse({ s, now }) {
      sky(1); ground(214, '#18213c'); const k = ramp(s, 1.6, 5); // 地上：旧箱子，虫蛀了，贼来挖
      g.save(); g.translate(-26, 0); poly([[270, 246], [270, 214], [354, 214], [354, 246]], '#4a3828', GRAIN, 1, 1.6); poly([[270, 214], [282, 196], [366, 196], [354, 214]], '#3a2c22', GRAIN, 1, 1.4); for (const [x, y, r] of [[288, 226, 4.6], [310, 236, 3.4], [334, 224, 5], [324, 212, 2.6]]) { ell(x, y, r, r * 0.8); fill('#060a16'); ink(GRAIN, 0.8, 0.9); } const moth = (x, y, z) => at(x, y, Math.sin(now * 2 + x) * 0.3, () => { g.scale(z, z); const w = 0.6 + 0.4 * Math.abs(Math.sin(now * 9 + x)); for (const e of [-1, 1]) { shape([[0, 0], [e * 16 * w, -12, e * 13 * w, 0], [e * 9 * w, 9, 0, 4]]); g.closePath(); fill('#8a7a6a'); ink('226,214,190', 1, 1); } seg(0, -4, 0, 6, '226,214,190', 1, 2); }); moth(306, 188, 1); moth(344, 180, 0.8); light(388, 236, 5, '176,84,84', 1); seg(384, 246, 366, 236, PALE, 1, 2); g.restore();
      // 把财物分给人，天上的钱袋就满了
      seek(98, 230, 1, 6.4); for (let n = 0; n < 7; n++) { const a = Math.PI * (0.1 + n * 0.14) , x = 98 + Math.cos(a) * 74, y = 232 + Math.sin(a) * 28; folk(x, y, 1, 3.6); const q = cl((s - 0.4 - n * 0.4) / 1.2); if (q > 0) coin(lerp(98, x + 9, q), lerp(228, y + 5, q) - Math.sin(q * Math.PI) * 24, 5); }
      haze(152, 74, 170 * k, 110 * k, 1.1); alpha(k, () => { for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU; seg(152 + Math.cos(a) * 50, 74 + Math.sin(a) * 46, 152 + Math.cos(a) * (n % 2 ? 60 : 70), 74 + Math.sin(a) * (n % 2 ? 56 : 66), GOLD, 1, 1.4); } purse(152, 100, 2.1, 1, '#a07a3c'); for (const [x, y] of [[142, 46], [154, 42], [164, 47]]) coin(x, y, 7, 0.8, '#ffe29e'); }); for (let n = 0; n < 12; n++) if (n / 12 < k) light(lerp(100, 146, n / 12), lerp(218, 116, n / 12), 1.7, GOLD, 1);
    },
    wait({ s, now }) {
      room(206); const o = ramp(s, 3.6, 5); doorway(300, 206, 66, 118, o, 1); if (o < 0.6) for (let n = 0; n < 3; n++) { const q = (now * 0.9 + n / 3) % 1; ring(300, 150, 6 + q * 26, SEEK, (1 - q) * ramp(s, 1.6, 2.4), 1.8); } // 敲门
      if (o > 0) { haze(304, 180, 60, 60, o, SEEK); seek(306, 186, o, 8); rings(306, 186, o, SEEK, 2, 14, now); }
      [[48, 226], [98, 246], [148, 228], [196, 250], [232, 226]].forEach(([x, y], n) => { const d = ramp(s, 3, 5) * (n === 4 ? 26 : 8); folk(x + d, y, 1, 5); lamp(x + d + 14, y + 3, 1.05, now + n, 1); ell(x + d, y + 11, 9, 3); ink('236,200,140', 1, 2); seg(x + d - 4, y + 12, x + d - 7, y + 20, '236,200,140', 1, 1.8); }); jar(20, 212, 40, 1); // 腰带束好了，灯点着
    },
    serve({ s, now }) {
      room(196); lamp(60, 116, 1.2, now); box(44, 122, 44, 5, '#4a3828', GRAIN, 1, 1); box(290, 80, 44, 40, '#0a1330', PALE, 1, 1.4); for (const [a, b] of RND.slice(3, 9)) { ell(294 + a * 36, 84 + b * 30, 0.8, 0.8); fill('#fff'); } const S = [[84, 232], [116, 262], [172, 274], [236, 274], [290, 262], [320, 232]]; S.forEach(([x, y]) => mat(x, y + 8, 21)); table(202, 226, 74, 0); S.forEach(([x, y]) => folk(x, y - 2, 1, 5));
      const t = ramp(s, 0.4, 6.6) * 5, n = Math.min(4, Math.floor(t)), q = t - n, X = lerp(S[n][0], S[n + 1][0], q) + 6, Y = lerp(S[n][1], S[n + 1][1], q) - 26; S.forEach(([x, y], m) => { if (t >= m - 0.02) { loaf(lerp(x, 202, 0.42), lerp(y, 222, 0.62), 9); cup(lerp(x, 202, 0.3) + 6, lerp(y, 222, 0.55) + 3, 1); } });
      seek(X, Y, 1, 8); rings(X, Y, 0.8, SEEK, 2, 14, now); jar(X + 22, Y + 12, 24, 1); // 主人自己端着东西绕席伺候
    },
    thief({ s, now }) {
      sky(1); ground(212, '#141d38'); const k = ramp(s, 0.4, 5.4); moon(352, 52, 0.95); // 左边是屋里，右边是屋外
      g.fillStyle = '#10182f'; g.fillRect(L, 60, 228 - L, 152); seg(L, 58, 262, 58, '160,116,72', 1, 5); for (let n = -7; n < 5; n++) { ell(n * 52 + 10, 66, 5, 5); fill('#5a4028'); ink(GOLD, 0.7, 0.8); } for (const x of [48, 96, 138]) { mat(x, 232, 20, '#33456f'); folk(x - 6, 225, 0.6 + 0.12 * Math.sin(now * 1.3 + x), 4.6); } seek(172, 244, 0.65, 5.6); mat(176, 252, 22, '#33456f'); lamp(20, 150, 1, now, 0.25); box(6, 156, 36, 4, '#4a3828', GRAIN, 1, 1); jar(196, 214, 40, 1); stack(110, 208, 5, 8); box(88, 208, 60, 6, '#4a3828', GRAIN, 1, 1);
      box(218, 60, 40, 152, '#3a3248', '226,190,150', 1, 1.8); bricks(218, 60, 40, 152, 20, 10, 0.5); const r = 26 * k; { const H = []; for (let n = 0; n < 13; n++) { const a = (n / 13) * TAU, q = 0.78 + RND[n][0] * 0.36; H.push([238 + Math.cos(a) * 22 * k * q, 184 + Math.sin(a) * r * q]); } poly(H, '#070a16', '226,190,150', k, 1.6); } if (k > 0.8) haze(236, 184, 24, 22, 0.4, RED); // 泥砖墙被挖穿
      for (let n = 0; n < 18; n++) { const [a, b, c] = RND[n + 30], q = cl(k * 1.6 - c * 0.6); if (q > 0) at(lerp(254, 264 + a * 46, q), lerp(182, 214 + b * 12, q), a * 5, () => box(-5, -3, 10, 6, '#4a3f58', '226,190,150', 1, 0.9)); }
      const h = Math.sin(now * 4) * 5; light(300, 196, 6.4, '196,84,84', 1); seg(296, 200, 268 + h, 184, '190,150,110', 1, 2.6); path([[268 + h, 176], [262 + h, 186], [272 + h, 192]]); ink(LAMP, 1, 2.4);
    },
    peter({ s, now }) {
      field(0.45, 150); for (let n = 0; n < 80; n++) { const [a, b] = RND[n]; const x = a < 0.4 ? L + a * 1250 : 268 + (a - 0.4) * 900; folk(Math.min(R, x), 168 + b * 34, 0.75, 2.3); } jesus(236, 208, now, 1, 7.4); const x = lerp(96, 150, ramp(s, 0, 2)); const near = ramp(s, 2.6, 3.6), all = ramp(s, 4, 5.2); haze(86, 232, 96, 46, near * 1.1, SEEK); for (let n = 0; n < 80; n++) { const [a, b] = RND[n]; const q = a < 0.4 ? L + a * 1250 : 268 + (a - 0.4) * 900; if (all > 0) light(Math.min(R, q), 168 + b * 34, 3.6, LAMP, all); } for (const [a, b] of [[34, 222], [58, 210], [84, 206], [110, 212], [46, 244], [74, 232], [102, 236], [130, 244], [62, 262], [92, 260], [120, 266]]) pupil(a, b, 1, 4.2); light(x, 214, 7, SEEK, 1); say(x + 6, 212, -0.08, SEEK, ramp(s, 1.4, 2.6), now, 52);
      // 先问到这一小圈，再问到远处所有的人
    },
    ration({ s, now }) {
      day(0.6); far(142, 0.8); ground(148, '#1c2542'); sun(330, 60, 13, now); house(60, 178, 1.1, now); box(74, 214, 116, 9, '#4a3828', GRAIN, 1, 1.5); for (const x of [84, 176]) box(x, 223, 8, 34, '#3a2c22', GRAIN, 0.9, 1); sack(44, 250, 1.4); sack(18, 256, 1.3); for (let n = 0; n < 9; n++) { if (n < 9 - Math.floor(ramp(s, 1, 6.6) * 7)) loaf(90 + (n % 5) * 20 + (n > 4 ? 10 : 0), 209 - Math.floor(n / 5) * 9, 10); }
      elder(132, 188, 1, 7.4); rings(132, 188, 0.8, ELDER, 2, 14, now); for (let n = 0; n < 7; n++) { const x = 222 + n * 27, y = 222 + (n % 2) * 14, q = ramp(s, 1 + n * 0.75, 1.9 + n * 0.75); folk(x, y, 1, 4.6); if (q > 0) loaf(lerp(150, x + 2, q), lerp(206, y + 13, q) - Math.sin(q * Math.PI) * 26, 9); } // 一人一份，挨个分到
    },
    bad({ s, now, p }) {
      const b = p.back; room(206); doorway(326, 206, 64, 116, b, 1); if (b > 0.05) { haze(326, 170, 120, 90, b, SEEK); seek(326, 176, b, 10); rings(326, 176, b, SEEK, 3, 17, now); g.save(); path([[294, 206], [358, 206], [250, 290], [96, 290]]); g.closePath(); fill(`rgba(236,158,96,${0.22 * b})`); g.restore(); }
      table(170, 232, 56, 0); loaf(150, 230, 9); at(196, 230, 1.5, () => cup(0, 0, 1.4)); at(238, 256, 1.45, () => jar(0, 0, 36, 1)); g.beginPath(); g.ellipse(204, 266, 34, 6, 0, 0, TAU); fill('#3a2350'); ink(PHAR, 0.6, 1); at(128, 262, -1.3, () => cup(0, 0, 1.4)); // 又吃又喝，酒洒了一地
      const x = lerp(128 + Math.sin(now * 1.6) * 5 * (1 - b), 152, b), y = lerp(180, 202, b); light(x, y, lerp(8.4, 5, b), ELDER, lerp(1, 0.7, b)); if (b < 0.95) { alpha(1 - b, () => { haze(x, y, 52, 44, 1.3, RED); light(x, y, 8.4, ELDER, 1); stick(x - 12, y - 2, -0.9 - 0.5 * Math.abs(Math.sin(now * 3.4)), 54); }); }
      for (const [a, c] of [[30, 216], [46, 236], [22, 244], [62, 254], [40, 264]]) { folk(a, c, 0.95, 4.2); if (b < 0.5) { g.beginPath(); g.arc(a, c, 9, Math.PI * 1.1, Math.PI * 1.9); ink(LAMP, 0.6, 1.1); } } // 仆人缩在墙角
      if (b > 0.3) alpha((b - 0.3) * 1.5, () => { stick(96, 226, 1.2, 25); stick(88, 214, 2.0, 25); });
    },
    rods({ s, now }) {
      sky(0.85); ground(200, '#18213c'); seg(200, 60, 200, 262, PALE, 0.35, 1); const rod = (x, y, n, k) => { for (let m = 0; m < n; m++) { const q = ramp(s, 1.4 + m * k, 1.9 + m * k); if (q > 0) at(x + (m - (n - 1) / 2) * 6.4, y, (m - (n - 1) / 2) * 0.035, () => { seg(0, 0, 0, -86 * q, '196,150,104', 1, 3.2); seg(0, -30, 3, -35, '196,150,104', 1, 1.2); }); } };
      scroll(74, 100, 78, 66, 6); folk(74, 176, 1, 7); g.setLineDash([2, 4]); seg(74, 140, 74, 164, GOLD, 0.9, 1.4); g.setLineDash([]); rod(142, 238, 13, 0.24); ell(142, 238, 48, 7); ink(GRAIN, 0.7, 1.2); // 知道主人心意的：看过吩咐的字，棍子多
      at(268, 104, Math.PI / 2, () => { box(-10, -34, 20, 68, '#a98c58', GOLD, 1, 1.3); ell(0, -34, 10, 3.6); fill('#d9c493'); ink(GOLD, 1, 1.1); for (const q of [6.4, 3.2]) { ell(0, -34, q, q * 0.36); ink('88,62,36', 0.9, 0.9); } for (const q of [-4, 3]) seg(q, -33, q, 33, '88,62,36', 0.5, 1); for (const q of [-10, 10]) seg(-10, q, 10, q, '120,60,60', 1, 2.6); }); folk(268, 176, 1, 7); rod(334, 238, 2, 0.8); ell(334, 238, 26, 6); ink(GRAIN, 0.7, 1.2); // 不知道的：没打开过的书卷，棍子少
    },
    trust({ s, now }) {
      sky(0.9); ground(170, '#18213c'); haze(200, -30, 300, 130, 1); folk(118, 196, 1, 7); folk(320, 196, 1, 7); for (let n = 0; n < 7; n++) { const q = ramp(s, 0.2 + n * 0.28, 1.4 + n * 0.28), x = 40 + n * 26; if (q > 0) jar(x, lerp(40, 172, q), 38, q); } { const q = ramp(s, 0.6, 1.8); if (q > 0) jar(320, lerp(40, 172, q), 38, q); } // 交给他的
      for (let n = 0; n < 6; n++) { const q = ramp(s, 3.2 + n * 0.45, 4.4 + n * 0.45); if (q > 0) alpha(q, () => basket(lerp(118, 26 + n * 37, q), lerp(206, 252 + (n % 2) * 9, q), 1, 1)); } { const q = ramp(s, 3.6, 4.8); if (q > 0) alpha(q, () => basket(320, lerp(206, 254, q), 1, 1)); } // 要他拿出来的
    },
    fire({ s, now }) {
      sky(0.95); far(172, 0.8); ground(178, '#1c1c30'); const Q = curve([92, 96], [160, 20], [240, 70], [262, 214]), t = ramp(s, 0.4, 2.4), k = ramp(s, 2.4, 6), [x, y] = Q(t); light(82, 104, 10, GOLD, 1); rings(82, 104, 1, GOLD, 3, 18, now); for (let q = 0; q < t; q += 0.04) { const [a, b] = Q(q); ell(a, b, 1.8, 1.8); fill(`rgba(246,176,92,${0.25 + q * 0.6})`); }
      const wood = (a, b, z) => { for (let n = 0; n < 8; n++) { const e = (n - 3.5) * 0.36; seg(a + e * 26 * z, b, a - e * 18 * z, b - 26 * z, '176,130,90', 1, 3 * z); } }; for (const [a, b, z] of [[-110, 238, 1], [-20, 250, 1.1], [80, 244, 1.1], [162, 256, 1.2], [262, 240, 1.3], [346, 252, 1.1], [440, 240, 1], [540, 250, 1.1]]) wood(a, b, z); // 地上的柴，一堆堆等着
      if (t < 1) { at(x, y, t * 3, () => seg(0, 0, 0, 16, '176,130,90', 1, 3)); flame(x, y, 20, now, 1); } if (k > 0) for (const e of [-13, 0, 13]) flame(262 + e, 232, (30 + (e === 0 ? 22 : 0)) * k, now + e, 1); for (let n = 0; n < 12; n++) { const q = (now * 0.4 + n / 12) % 1; ell(262 + Math.sin(n * 3 + q * 4) * 26, 200 - q * 100, 1.4, 1.4); fill(`rgba(255,190,110,${k * (1 - q)})`); }
    },
    deep({ s, now }) {
      sky(0.5); const k = ramp(s, 0.4, 5.4); g.fillStyle = `rgba(5,8,18,${0.35 * k})`; g.fillRect(L, -400, R - L, 1100); water(0, 1, 0.4 + 0.3 * k, lerp(210, 118, k)); haze(200, 172, 110, 70, 0.9); light(200, 172, 9, GOLD, 1); for (let n = 0; n < 5; n++) { const q = 1 - ((now * 0.22 + n / 5) % 1); ell(200, 172, 14 + q * 96, 10 + q * 60); ink(n % 2 ? LAMP : GOLD, 0.85 * (1 - q), 1.3); } g.globalAlpha = lerp(0.55, 0.62, k); water(3, 6, 0.4 + 0.3 * k, lerp(230, 134, k)); g.globalAlpha = 1; light(200, 172, 7, GOLD, 0.9); // 水漫过去，光还亮着
    },
    split({ s, now }) {
      field(0.25, 168); const k = ramp(s, 1.6, 5), d = 30 * k; const half = (e) => { g.save(); g.translate(e * d, 0); g.rotate(e * 0.035 * k); const zz = [[200, 66], [208, 92], [194, 118], [207, 146], [195, 172], [204, 214]], o = e < 0 ? [[84, 66], ...zz, [84, 214]] : [[316, 66], ...zz, [316, 214]]; path(o); g.closePath(); g.save(); g.clip(); box(80, 60, 240, 160, '#22304f', null, 0); bricks(80, 66, 240, 148, 22, 10, 0.28); box(102, 96, 196, 118, '#0c1430', GOLD, 0.8, 1.4); g.restore(); path(o); g.closePath(); ink(PALE, 1, 1.8); seg(e < 0 ? 76 : 200, 66, e < 0 ? 200 : 324, 66, GOLD, 1, 3); (e < 0 ? [[122, 188, 6.4], [150, 194, 5.6], [174, 186, 4.8]] : [[232, 188, 6], [266, 194, 5]]).forEach(([x, y, r], n) => { light(x, y, r, e < 0 ? SEEK : ELDER, 1); if (k > 0.4) say(x, y, e < 0 ? 0 : Math.PI, RED, (k - 0.4) * 1.2, now + n * 0.3, 18, 2); }); g.restore(); }; half(-1); half(1);
      if (k > 0) { path([[200, 214], [208, 232], [194, 250], [210, 290]]); ink('5,8,18', 1, 12 * k); path([[200 - 6 * k, 214], [202 - 6 * k, 232], [188 - 6 * k, 250], [200 - 6 * k, 290]]); ink(PALE, k, 1.2); path([[200 + 6 * k, 214], [214 + 6 * k, 232], [200 + 6 * k, 250], [216 + 6 * k, 290]]); ink(PALE, k, 1.2); }
    },
    pairs({ s, now }) {
      sky(0.9); ground(236, '#18213c'); const kk = ramp(s, 0.2, 6), zz = [[0, 40], [7, 74], [-7, 110], [6, 150], [-6, 190], [2, 236]]; for (const e of [-1, 1]) { const d = 200 + e * 34 * kk, X = 200 + e * (136 + 34 * kk), pts = [[X, 40], ...zz.map(([a, b]) => [d + a, b]), [X, 236]]; path(pts); g.closePath(); fill('#141d3a'); ink(PALE, 1, 1.8); seg(X + e * 5, 40, d, 40, GOLD, 1, 3.2); } const P = [[SEEK, 8, GOLD, 5.6, 76], ['232,160,190', 7.6, '244,196,214', 5.4, 146], ['198,140,206', 7.6, ELDER, 5.6, 216]]; P.forEach(([c1, r1, c2, r2, y], n) => { const t0 = 0.4 + n * 2, k = ramp(s, t0, t0 + 1.8), x1 = lerp(168, 92, k), x2 = lerp(232, 308, k); const rope = (a, b, e) => { const pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([lerp(a, b, q), y + 3 + Math.sin(q * Math.PI) * lerp(4, 0, k) + q * q * 15 * k]); path(pts); ink('214,180,130', 1, 3); path(pts); ink('90,64,40', 1, 1); if (k > 0.2) for (const m of [-3, 0, 3]) seg(b, y + 3 + 15 * k, b + e * 6, y + 6 + 15 * k + m, '214,180,130', k, 1.1); }; rope(x1 + 10, lerp(200, 156, k), 1); rope(x2 - 10, lerp(200, 244, k), -1); light(x1, y, r1, c1, 1); light(x2, y, r2, c2, 1); if (k > 0.5) { say(x1, y, 0, RED, (k - 0.5) * 1.8, now, 22, 2); say(x2, y, Math.PI, RED, (k - 0.5) * 1.8, now + 0.4, 22, 2); } }); // 连着两个人的绳子，一根根断了
    },
    west({ s, now }) {
      day(0.5); const k = ramp(s, 0, 4), r = ramp(s, 3.4, 5.6); g.fillStyle = '#1d3660'; g.fillRect(L, 168, 600, 400); for (let n = 0; n < 12; n++) { const pts = []; for (let x = L; x < 180; x += 8) pts.push([x, 168 + n * 9 + Math.sin(x * 0.05 + now + n) * 1.6]); path(pts); ink(LAMP, n ? 0.4 : 0.95, n ? 0.8 : 1.3); }
      path([[156, 162], [190, 170], [170, 210], [206, 300], [R, 300], [R, 158], [300, 154]]); g.closePath(); fill('#22283e'); ink(GRAIN, 0.8, 1.5); house(318, 192, 0.95, now); K.palm(226, 206, 46, 0.9); for (const [x, y, z] of [[-10, 104, 1.5], [70, 76, 1.7], [-120, 90, 1.7], [-240, 100, 1.7], [140, 96, 1.25]]) cloud(x - (1 - k) * 130, y + (1 - k) * 66, z, 0.4 + k * 0.6, 1); // 云从海上起来
      if (r > 0) for (let n = 0; n < 90; n++) { const [a, b] = RND[n], x = -300 + a * 510, y = 112 + ((b + now * 0.9) % 1) * 150; seg(x, y, x - 4, y + 13, LAMP, 0.75 * r, 1.1); } for (const [x, y] of [[250, 232], [272, 244], [290, 230]]) { folk(x, y, 1, 4.6); g.setLineDash([2, 5]); seg(x - 8, y - 6, lerp(x, 100, 0.55), lerp(y, 90, 0.55), LAMP, 0.7 * k, 1); g.setLineDash([]); }
    },
    south({ s, now }) {
      const k = ramp(s, 0, 3.6); { const q = g.createLinearGradient(0, -80, 0, 230); q.addColorStop(0, '#3a2a34'); q.addColorStop(0.6, '#7a4a38'); q.addColorStop(1, '#b8743e'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } sun(304, 62, 17, now); for (let m = 0; m < 4; m++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, 164 + m * 26 + Math.sin(x * 0.014 + m * 2) * 13]); path(pts); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill(['#6a4636', '#5a3b32', '#4a312e', '#3a2828'][m]); path(pts); ink('246,196,130', 0.7, 1.1); } // 南边的沙漠
      for (let n = 0; n < 26; n++) { const q = (now * 0.3 + RND[n][0]) % 1, x = lerp(R, L, q) , y = 90 + RND[n][1] * 170, pts = []; for (let m = 0; m <= 8; m++) pts.push([x + m * 9, y + Math.sin(m * 0.8 + n) * 3]); path(pts); ink('255,220,160', 0.6 * k * Math.sin(q * Math.PI), 1.1); }
      for (const [x, y, h] of [[70, 232, 44], [110, 246, 36], [168, 238, 40]]) { const b = 0.2 + 0.9 * k; for (let n = -2; n <= 2; n++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + n * 4, y - h * 0.8, x + n * 7 - h * 0.7 * b, y - h * (0.8 - 0.45 * k) + Math.abs(n) * 3); ink(k > 0.5 ? '214,176,110' : LEAF, 1, 1.8); } } for (const [x, y] of [[250, 236], [276, 246], [300, 232]]) { folk(x, y, 1, 4.8); for (let n = 0; n < 3; n++) { const q = (now * 0.5 + n / 3) % 1; g.beginPath(); for (let m = 0; m <= 6; m++) g.lineTo(x - 6 + n * 6 + Math.sin(m + now * 3) * 2, y - 10 - q * 18 - m * 2.4); ink('255,214,150', 0.8 * (1 - q) * k, 1.1); } }
    },
    blind({ s, now }) {
      day(0.45); far(164, 0.8); ground(170, '#18213c'); cloud(70, 62, 1.5, 1, 1); cloud(-60, 50, 1.6, 1, 1); for (let n = 0; n < 5; n++) { const pts = []; for (let m = 0; m <= 12; m++) pts.push([150 + m * 9, 40 + n * 13 + Math.sin(m * 0.7 + n + now) * 4]); path(pts); ink('255,214,150', 0.7, 1.3); }
      const k = ramp(s, 1.6, 4); for (let n = 0; n < 11; n++) { const [a, b] = RND[n + 14], x = 40 + n * 17, y = 212 + b * 40; folk(x, y, 1, 4.4); const q = ramp(s, n * 0.12, 1 + n * 0.12), tx = n < 6 ? 70 + n * 5 : 170 + n * 8; say(x, y, Math.atan2(80 - y, tx - x), LAMP, q * 0.8, now + n * 0.4, 26, 2); } // 都抬头看天
      haze(316, 206, 130 * k, 100 * k, 1); jesus(316, 212, now, 0.4 + 0.6 * k, 9); for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; ring(316, 212, 26 + q * 70, GOLD, 0.8 * (1 - q) * k, 1.3); } // 他就站在旁边，没有人回头看
    },
    suit({ s, now }) {
      day(0.55); far(146, 0.9); ground(152, '#1c2542'); grass(176, 90, now); const Q = curve([20, 262], [180, 280], [200, 184], [316, 168]); road(Q, 32, 10); g.save(); g.translate(330, 166); box(-52, -8, 104, 8, '#2b3a62', PALE, 1, 1.2); house(0, -8, 0.95, now, { up: 0 }); g.restore(); king(330, 86, 1, 5); // 官长坐在屋顶下等着
      const t = ramp(s, 0, 3) * 0.46, k = ramp(s, 3.2, 5.2), [x, y] = Q(t); prints(Q, t, PALE, 1); const ax = x + 16 + 44 * k, ay = y - 8 - 18 * k, bx = x - 16, by = y - 2; light(ax, ay, 6.4, RED, 1); light(bx, by, 6.4, LAMP, 1); if (k < 0.98) { g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, by + 16 + 18 * k, lerp(bx, bx + 14, k), by + 14 * k); ink('214,180,130', 1 - k, 2.4); }
      if (k > 0) { purse(lerp(bx, ax + 25, k), lerp(by, ay + 12, k) - Math.sin(k * Math.PI) * 16, 0.9, 1); rings(bx, by, k, LAMP, 2, 12, now); } // 半路上就了结：钱还了，绳子松了
    },
    jail({ s, now }) {
      g.fillStyle = '#0c1226'; g.fillRect(L, -400, R - L, 1100); bricks(L, -90, R - L, 306, 44, 20, 0.3); g.fillStyle = '#18213c'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, PALE, 0.9, 1.4); box(84, 66, 178, 148, '#04070f', PALE, 0.5, 1.4); folk(172, 184, 0.9, 7); for (let n = 0; n < 3; n++) { const q = 1 - ((now * 0.25 + n / 3) % 1); ring(172, 184, 8 + q * 26, LAMP, 0.6 * (1 - q), 1); }
      for (let n = 0; n < 7; n++) { const x = 100 + n * 24.4; const q = (n % 3 - 1) * 2.4; poly([[x - 5 + q, 70], [x + 4 + q, 70], [x + 5 - q, 214], [x - 4 - q, 214]], '#5a4028', '226,180,124', 1, 1.1); seg(x + q * 0.5, 80, x - q * 0.5, 204, '226,180,124', 0.35, 0.8); } for (const y of [100, 176]) { poly([[84, y], [264, y - 3], [264, y + 7], [84, y + 10]], '#4a3422', '226,180,124', 1, 1.2); for (let n = 0; n < 7; n++) { const x = 100 + n * 24.4; seg(x - 5, y - 3, x + 5, y + 11, '232,214,170', 0.95, 1.6); seg(x + 5, y - 3, x - 5, y + 11, '232,214,170', 0.95, 1.6); } } box(238, 136, 40, 9, '#7a5636', '226,180,124', 1, 1.4); // 木栅栏门
      light(316, 196, 6.6, RED, 1); spear(330, 216, 0, 96); for (let n = 0; n < 9; n++) { const q = ramp(s, 0.4 + n * 0.4, 1 + n * 0.4), x = 72 + n * 28; if (n < 8) { if (q > 0) coin(x, lerp(200, 250, q), 9 * q, 0.5, '#8a5a3a'); } else { g.setLineDash([3, 3]); ell(x, 250, 10, 5.4); ink(GOLD, q * (0.7 + 0.3 * Math.sin(now * 3)), 1.8); g.setLineDash([]); } } // 还差最后一个
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
