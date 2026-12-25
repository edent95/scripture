// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 1 章故事版的画面：雅各一家到埃及、变成一族人、做苦工、两个接生婆。
// 光的说法（全书一致）：摩西 金加一根素木杖，亚伦 橙，米利暗 淡粉，以色列人 蓝白，长老 稍大的蓝白，法老 大的红加冠，埃及人 红，叶忒罗 青；上帝说话只是荆棘里那团火（第 3 章）。
// 这一章另有：约瑟 金（和创世记一样，摩西还没出生），雅各 橙金，接生婆施弗拉 嫩绿、普阿 浅桃。埃及在左（西），旷野在右（东）。
// 后面各章共用的布景也在这里：exodusProps(K) 给出尼罗河、纸莎草、泥砖作坊、草捆、粮仓、塔门、莲花柱大殿、宝座、泥砖房、屋里、帐篷、旷野、驴、监工……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props as stock } from '../genesis-kit.js';

export const RED = '226,104,80', FIRE = '240,150,80', CORE = '255,236,196', AARON = '246,152,84', MIRIAM = '244,172,196', JETHRO = '96,196,206', JACOB = '248,184,104', SHIPHRAH = '196,230,146', PUAH = '244,196,164';
export const SAND = '222,190,140', MUD = '190,142,100', REED = '142,200,170', STRAW = '226,194,112', WOOD = '196,150,100';
const RND = (() => { const r = seeded(6151); return Array.from({ length: 900 }, () => r()); })();

/** 摩西的杖：一根略弯的素木杖，顶端没有钩。竖着画，从 y0（杖脚）到 y1（杖顶），w 粗细；第 3、4、14、17 章同一根 */
export function woodStaff({ g, ink }, y0, y1, w = 1.9) {
  const h = y0 - y1, D = () => { g.beginPath(); g.moveTo(-h * 0.012, y0); g.bezierCurveTo(-h * 0.05, y0 - h * 0.34, h * 0.055, y0 - h * 0.62, h * 0.012, y1); };
  D(); ink('62,42,30', 1, w * 1.9); D(); ink('224,184,126', 1, w); for (const u of [0.36, 0.7]) { const y = y0 - h * u, x = u > 0.5 ? h * 0.018 : -h * 0.008; g.beginPath(); g.moveTo(x - w * 0.5, y); g.lineTo(x + w * 0.5, y - w * 0.5); ink('112,78,50', 0.9, w * 0.4); }
}
/** 法老的蓝冠：前高后圆，满是小圆钉，额上一道金箍、一条昂起头的金蛇。(x, y) 是冠底中间，k 1 时约 19 宽 */
export function blueCrown({ g, at, ell, fill, ink }, x, y, k = 1, tilt = 0) {
  at(x, y, tilt, () => { g.scale(k, k); const lw = 1 / Math.max(0.9, k * 0.8); g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-10.5, -7, -7, -13); g.quadraticCurveTo(-3, -20, 3, -18.5); g.quadraticCurveTo(6.5, -16, 9, -1); g.closePath(); fill('#2a4a86'); ink(GOLD, 1, 1.2 * lw);
    if (k > 0.9) for (const [u, v] of [[-6, -5], [-2, -5], [2, -5], [-6, -9.5], [-2, -9.5], [2, -9.5], [5.4, -7], [-3.6, -13.5], [0.6, -14]]) { ell(u, v, 0.8, 0.8); ink('176,206,250', 0.9, 0.45); }
    g.beginPath(); g.moveTo(-9.2, 0); g.lineTo(-9.2, -2.4); g.lineTo(8.8, -3.2); g.lineTo(9.1, -1); g.closePath(); fill('#8a6a28'); ink(GOLD, 1, 0.6); g.beginPath(); g.moveTo(-8.6, -1); g.bezierCurveTo(-13, -2, -9.4, -5, -12, -7.6); ink(GOLD, 1, 1.3 * lw); });
}
/** 蓝冠放在一张矮几上，搁在法老那点光的旁边（冠不压在光或石头上，不然像戴帽的人）。(x, y) 是几脚着地处 */
export function crownTable(K, x, y, k = 1) {
  const { g, fill, ink } = K, b = (u, v, w, h, c) => { g.beginPath(); g.rect(x + u * k, y + v * k, w * k, h * k); fill(c); ink(GOLD, 1, Math.max(0.7, 0.9 * Math.min(1.3, k))); };
  b(-13, -7, 3.4, 7, '#4a3622'); b(9.6, -7, 3.4, 7, '#4a3622'); b(-17, -10, 34, 3.4, '#6a5028'); blueCrown(K, x, y - 10 * k, k);
}
/** 法老：一点大的红光，蓝冠在旁边的矮几上。crown [x, y] 可另指矮几的位置 */
export function pharaohLight(K, x, y, k = 1, a = 1, crown) {
  const { g, light } = K; if (a <= 0.01) return; const z = 0.62 * k, [u, v] = crown || [x + (x > 350 ? -1 : 1) * 20 * k, y + 9 * k], was = g.globalAlpha; g.globalAlpha = was * cl(a); crownTable(K, u, v, z); g.globalAlpha = was; light(x, y, 6 * k, RED, a);
}
/** 山羊毛小帐篷（远处用）：深褐黑，低矮，顶平缓下垂，两边斜到地，拉绳钉在地上。底边中间在 (x, y)，约 34 宽 14 高 */
export function goatTent({ g, ink, fill }, x, y, k = 1, lit = 0.5) {
  const line = (a, b, c, d, col, al, w) => { g.beginPath(); g.moveTo(x + a * k, y + b * k); g.lineTo(x + c * k, y + d * k); ink(col, al, w); };
  for (const e of [-1, 1]) { line(e * 10.5, -9.5, e * 17, 0.5, SAND, 0.7, 0.8); line(e * 16.7, -1.4, e * 17.3, 1.2, WOOD, 1, 1.1); }
  g.beginPath(); g.moveTo(x - 15 * k, y); g.quadraticCurveTo(x - 12.5 * k, y - 5.7 * k, x - 9.3 * k, y - 11.4 * k); g.quadraticCurveTo(x - 4.5 * k, y - 11.7 * k, x, y - 13.8 * k); g.quadraticCurveTo(x + 4.5 * k, y - 11.7 * k, x + 9.3 * k, y - 11.4 * k); g.quadraticCurveTo(x + 12.5 * k, y - 5.7 * k, x + 15 * k, y); g.closePath(); fill('#2c1f1c'); ink(SAND, 0.95, 1.1);
  g.beginPath(); g.moveTo(x - 6 * k, y); g.lineTo(x - 5 * k, y - 8 * k); g.lineTo(x + 5 * k, y - 8 * k); g.lineTo(x + 6 * k, y); g.closePath(); fill('#0c0f1e'); fill(`rgba(255,200,120,${cl(lit * 1.1)})`); line(0, 0, 0, -8, WOOD, 1, 1.1); line(-10, -9.3, 0, -10.8, MUD, 0.6, 0.7); line(10, -9.3, 0, -10.8, MUD, 0.6, 0.7);
}

export function exodusProps(K) {
  const { g, at, dawn, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K;
  const { haze, shape, sun, sheep, ox, bird } = stock(K);
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const box = (x, y, w, h, c, line, a = 1, lw = 1.2) => { g.beginPath(); g.rect(x, y, w, h); if (c) fill(c); if (line) ink(line, a, lw); };
  const quad = (pts, c, line, a = 1, lw = 1.2) => { path(pts); g.closePath(); if (c) fill(c); if (line) ink(line, a, lw); };
  const day = (k) => { sky(1 - k * 0.8); dawn(k); };
  const far = (y, a = 0.8) => { hills(y, L - 200, R + 200, a); g.fillStyle = '#121c38'; g.fillRect(L - 300, y - 0.5, R - L + 600, 60); };
  /** 地：从 y 往下，微微起伏的线 */
  const earth = (y, c = '#231f33', line = PALE, a = 0.8) => { g.fillStyle = c; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 11; n++) { g.beginPath(); for (let x = L - 300; x <= R + 300; x += 24) { const yy = y + n * (4 + n) + (n ? Math.sin(x * 0.02 + n * 1.7) * 2 : 0); x === L - 300 ? g.moveTo(x, yy) : g.lineTo(x, yy); } ink(line, n ? a * 0.2 : a, n ? 0.6 : 1.1); } };
  const curve = (a, b, c, d) => (t) => { const u = 1 - t, f = (n) => u * u * u * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * c[n] + t * t * t * d[n]; return [f(0), f(1)]; };
  /** 脚印：沿着 P 从 t0 走到 t */
  const prints = (P, t, c = GOLD, k = 1, gap = 0.045, t0 = 0) => { for (let q = t0, n = 0; q < t - 0.02; q += gap, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 2.6 : -1) * k, 2.4 * k, 1.3 * k); fill(`rgba(${c},${lerp(0.3, 0.8, (q - t0) / Math.max(0.05, t - t0))})`); } };

  // ── 谁是哪种光 ──
  const one = (x, y, c, r = 5, a = 1, now = 0) => light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), c, a);
  const folk = (x, y, a = 1, r = 2.6) => light(x, y, r, LAMP, a), foe = (x, y, a = 1, r = 2.8) => light(x, y, r, RED, a);
  const elder = (x, y, a = 1, r = 4.6) => { light(x, y, r, LAMP, a); ring(x, y, r + 3.8, LAMP, 0.6 * a, 1); };
  /** 摩西的木杖（第 3、14 章同一根）；(x, y) 是拿杖的那点光 */
  const staff = (x, y, k = 1, tilt = 0.05) => at(x + 7 * k, y + 4 * k, tilt, () => woodStaff(K, 7 * k, -27 * k, 1.9 * k));
  const moses = (x, y, k = 1, a = 1, rod = 1) => { if (rod) fade(a, () => staff(x, y, k)); light(x, y, 4.6 * k, GOLD, a); };
  const pharaoh = (x, y, k = 1, a = 1, crown) => pharaohLight(K, x, y, k, a, crown);
  /** 监工：红光加手里的木棍。dir 棍子朝哪边，swing 挥多大 */
  const boss = (x, y, k = 1, now = 0, dir = 1, swing = 0.35, a = 1) => { fade(a, () => at(x, y, dir * (0.7 + Math.sin(now * 2.2 + x) * swing), () => { seg(0, 0, 0, -30 * k, '214,140,100', 1, 2.6 * k); })); light(x, y, 4.4 * k, RED, a); };
  const glow = (x, y, r, a, c = FIRE) => { if (a <= 0.01) return; const q = g.createRadialGradient(x, y, 2, x, y, r); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 一条火舌，底在 (x, y) */
  const tongue = (x, y, h, w, t, a) => { if (h < 0.5 || a <= 0.01) return; const s1 = Math.sin(t) * w * 0.5, s2 = Math.sin(t * 1.3 + 1) * w * 0.7; g.beginPath(); g.moveTo(x - w * 0.5, y); g.bezierCurveTo(x - w * 1.05, y - h * 0.4, x - w * 0.1 + s1, y - h * 0.55, x + s2, y - h); g.bezierCurveTo(x + w * 0.35 + s1, y - h * 0.6, x + w * 1.05, y - h * 0.35, x + w * 0.5, y); g.quadraticCurveTo(x, y + h * 0.1, x - w * 0.5, y); const q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, `rgba(255,150,64,${0.12 * a})`); q.addColorStop(0.55, `rgba(255,150,60,${0.5 * a})`); q.addColorStop(1, `rgba(255,186,96,${0.42 * a})`); g.fillStyle = q; g.fill(); ink('255,170,92', 0.9 * a, 1.1); at(x, y, 0, () => { g.beginPath(); g.moveTo(-w * 0.22, 0); g.bezierCurveTo(-w * 0.5, -h * 0.25, s1 * 0.6, -h * 0.35, s2 * 0.6, -h * 0.62); g.bezierCurveTo(w * 0.25, -h * 0.35, w * 0.5, -h * 0.2, w * 0.22, 0); g.closePath(); fill(`rgba(255,226,160,${0.5 * a})`); }); };
  /** 上帝说话时的那团火（第 3 章荆棘里的那一团），底在 (x, y)，不画样子 */
  const holy = (x, y, k, now, a = 1) => { if (a <= 0.01) return; glow(x, y - 12 * k, 110 * k, 0.6 * a); for (let n = 0; n < 7; n++) tongue(x + (n - 3) * 7 * k, y - Math.abs(n - 3) * 2.4 * k, (44 - Math.abs(n - 3) * 8) * k, 9 * k, now * 3 + n * 2, a); glow(x, y - 12 * k, 30 * k, 0.95 * a, CORE); };
  /** 说话：朝 dir 传出去的几道弧，带一点抖 */
  const say = (x, y, dir, now, c, a = 1, reach = 40, r0 = 10, wide = 0.5) => { for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1, r = r0 + q * reach; g.beginPath(); for (let m = -8; m <= 8; m++) { const t = dir + (m / 8) * wide * (0.75 + 0.25 * Math.sin(n * 2 + 1)), w = r + Math.sin(m * 0.62 + n * 2 + now * 2) * (0.6 + r * 0.03); g.lineTo(x + Math.cos(t) * w, y + Math.sin(t) * w); } ink(c, 0.95 * Math.sin(Math.PI * q) * a, 1.5); } };
  /** 灭了的光：只剩一圈 */
  const gone = (x, y, r = 4.4, a = 1) => { ring(x, y, r, PALE, 0.7 * a, 1); ring(x, y, r + 3.6, PALE, 0.22 * a, 0.7); };

  // ── 尼罗河 ──
  /** 横过画面的一段河：y0 远岸，y1 近岸。c 可换（第 7 章变成血时用红） */
  const nile = (y0, y1, now, c = ['#28508a', '#132a54'], line = LAMP) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, c[0]); q.addColorStop(1, c[1]); g.fillStyle = q; g.fillRect(L - 300, y0, R - L + 600, y1 - y0); const N = Math.max(3, Math.round((y1 - y0) / 8)); for (let n = 0; n <= N; n++) { const y = lerp(y0, y1, (n / N) ** 1.25); g.beginPath(); for (let x = L; x <= R; x += 10) { const yy = y + (n && n < N ? Math.sin(x * 0.05 + now * 0.9 + n * 1.9) * (0.7 + n * 0.12) : Math.sin(x * 0.021 + n) * 1.6); x === L ? g.moveTo(x, yy) : g.lineTo(x, yy); } ink(line, n && n < N ? 0.42 - n * 0.015 : 0.95, n && n < N ? 0.8 : 1.4); } };
  /** 一根纸莎草：长秆，顶上一把散开的细丝。根在 (x, y) */
  const papyrus = (x, y, h, now, a = 1, lean = 0) => { const w = Math.sin(now * 0.9 + x * 0.13) * h * 0.03 + lean * h, tx = x + w, ty = y - h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.2, y - h * 0.55, tx, ty); ink('70,128,104', a, 2.4); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.2, y - h * 0.55, tx, ty); ink(REED, a, 1.1); const r = 6 + h * 0.13; for (let n = 0; n < 11; n++) { const t = -Math.PI * (0.04 + (n / 10) * 0.92); g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(t) * r * 0.5, ty + Math.sin(t) * r * 0.95, tx + Math.cos(t) * r * 1.05, ty + Math.sin(t) * r * 0.72 + Math.abs(Math.cos(t)) * r * 0.2); ink(REED, a * 0.95, 0.9); } };
  /** 一丛芦苇：x0 到 x1，根在 y 上下。h 高，n 几根；skip(x) 空出来的地方 */
  const reeds = (x0, x1, y, h, n, now, skip, seed = 0, a = 1) => { for (let m = 0; m < n; m++) { const x = lerp(x0, x1, (m + RND[m + seed] * 0.9) / n); if (skip?.(x)) continue; const hh = h * (0.68 + RND[m + seed + 90] * 0.5), yy = y + RND[m + seed + 180] * 7; if (m % 3 === 2) { g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + 2, yy - hh * 0.5, x + (RND[m + 7] - 0.5) * 24, yy - hh * 0.8); ink('86,150,124', a, 1.8); } else papyrus(x, yy, hh, now, a, (RND[m + seed + 40] - 0.5) * 0.18); } };
  /** 纸莎草捆的小船，两头翘起，吃水线在 y。头朝左右都一样 */
  const reedBoat = (x, y, k, now) => at(x, y + Math.sin(now * 1.2 + x) * 0.8, 0, () => { g.scale(k, k); shape([[-44, -17], [-34, 4, -14, 6], [14, 8, 34, 4, 46, -20], [38, -8, 14, -5], [-14, -4, -34, -6, -44, -17]]); g.closePath(); fill('#4b4a34'); ink(STRAW, 1, 1.3); for (let n = -5; n <= 5; n++) seg(n * 6, -4 + n * n * 0.12 * -1, n * 6, 5.6 - n * n * 0.18, STRAW, 0.7, 1); });

  // ── 房子、作坊、粮仓 ──
  const house = (x, y, w, h, lit = 0.8, c = '#1b2546') => { box(x, y - h, w, h, c, PALE, 0.85, 1.1); seg(x - 2, y - h, x + w + 2, y - h, PALE, 0.95, 1.8); for (let q = 6; q < h; q += 6) seg(x + 2, y - h + q, x + w - 2, y - h + q, PALE, 0.14, 0.5); box(x + w * 0.36, y - h * 0.62, w * 0.28, h * 0.62, `rgba(${GOLD},${lit * 0.55})`, GOLD, 0.9, 1); };
  /** 近看的泥砖房，平顶，屋外有上屋顶的台阶。底边中间在 (x, y)，约 112 宽 60 高 */
  const home = (x, y, k, { lit = 1, stair = -1, c = '#372f3e' } = {}) => at(x, y, 0, () => { g.scale(k, k); box(-52, -58, 104, 58, c, SAND, 1, 1.4); for (let r = 0; r < 26; r++) { const u = -48 + RND[r + 40] * 88, v = -54 + RND[r + 80] * 50; path([[u, v], [u + 4, v + 1.6], [u + 5 + RND[r] * 9, v + 0.4]]); ink(MUD, 0.4, 0.7); } box(-56, -63, 112, 6, '#4a3f48', SAND, 1, 1.2); if (stair) for (let n = 0; n < 6; n++) { const w = 6 * (6 - n); box(stair < 0 ? -52 - w : 52, -9.6 * (n + 1), w, 9.6, '#30293a', SAND, 0.8, 0.9); } const q = g.createLinearGradient(0, -38, 0, 0); q.addColorStop(0, `rgba(246,196,112,${0.55 * lit})`); q.addColorStop(1, `rgba(255,216,140,${0.95 * lit})`); box(-11, -38, 22, 38, '#0a0d1a'); box(-11, -38, 22, 38, q, GOLD, 1, 1.3); box(-15, -42, 30, 5, '#6a4a30', WOOD, 1, 1); for (const [e, h, z] of [[-34, -50, 6], [29, -47, 5]]) box(e, h, 4, z, lit > 0.05 ? `rgba(246,206,128,${0.85 * lit})` : '#0a0d1a', GOLD, 0.8, 0.9); });
  /** 屋里：泥砖墙、木梁、壁龛里的罐子；door 在左（-1）、右（1）或没有（0），dayK 门外有多亮 */
  const room = (now, { door = 1, dayK = 0, warm = 1, out = '' } = {}) => {
    g.fillStyle = '#17162a'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let y = -76, m = 0; y < 208; y += 14, m++) for (let x = L + (m % 2) * 18; x < R; x += 36) { const i = (m * 37 + Math.round((x - L) / 36) * 13) % 900, u = RND[i], v = RND[(i + 311) % 900], X = x + v * 22, Y = y + u * 9; if (u < 0.2) path([[X, Y], [X + 9, Y + 3 - v * 5], [X + 15, Y + 1], [X + 24 + v * 8, Y + 5 - v * 6]]); else if (v < 0.45) path([[X, Y], [X + 4, Y + 1.4]]); else continue; ink(MUD, 0.26, 0.8); }
    g.fillStyle = '#2a2230'; g.fillRect(L - 300, 208, R - L + 600, 600); for (let n = 0; n < 8; n++) seg(L, 208 + n * (4 + n), R, 208 + n * (4 + n), SAND, n ? 0.14 : 0.75, n ? 0.6 : 1.2);
    for (let n = -7; n < 14; n++) { quad([[n * 60 + 13, 21], [n * 60 + 27, 21], [n * 60 + 25, 40], [n * 60 + 15, 40]], '#4a3426', WOOD, 0.8, 1); } seg(L, 21, R, 21, WOOD, 0.8, 1.8); seg(L, 39, R, 39, WOOD, 0.35, 1);
    if (door) { const x = door > 0 ? 318 : 38; box(x, 92, 44, 116, '#0a1226'); const q = g.createLinearGradient(0, 92, 0, 208); q.addColorStop(0, dayK > 0.5 ? '#5a5878' : '#0a1226'); q.addColorStop(1, dayK > 0.5 ? '#c08a52' : '#223a63'); box(x, 92, 44, 116, q, SAND, 1, 1.6); if (out) glow(x + 22, 150, 90, 0.7, out); box(x - 6, 84, 56, 8, '#5a4030', WOOD, 1, 1.2); }
    if (warm) glow(200, 120, 230, 0.2 * warm);
  };
  /** 一盏油灯，座在 (x, y) */
  const lamp = (x, y, k, now, a = 1) => at(x, y, 0, () => { g.scale(k, k); glow(10, -10, 70, 0.55 * a, GOLD); shape([[-13, -4], [-9, 6, 0, 6], [9, 6, 13, -4]]); g.closePath(); fill('#7a5634'); ink(GOLD, 1, 1.1); if (a > 0.02) tongue(7, -4, (13 + Math.sin(now * 8)) * cl(a, 0.25), 5, now * 4, 1); });
  /** 古埃及的陶罐：圆肚、短颈、没有把手，底在 (x, y) */
  const pot = (x, y, h, a = 1, c = '#5a3f38') => { shape([[x - h * 0.16, y - h], [x + h * 0.16, y - h], [x + h * 0.13, y - h * 0.84], [x + h * 0.46, y - h * 0.7, x + h * 0.42, y - h * 0.36], [x + h * 0.36, y - h * 0.04, x, y], [x - h * 0.36, y - h * 0.04, x - h * 0.42, y - h * 0.36], [x - h * 0.46, y - h * 0.7, x - h * 0.13, y - h * 0.84]]); g.closePath(); fill(c); ink(SAND, a, 1); for (const v of [0.62, 0.55]) seg(x - h * 0.37, y - h * v, x + h * 0.37, y - h * v, '110,190,190', a * 0.8, 0.8); };
  /** 裹在布里的小孩：脸的地方只是一点光。(x, y) 是中间 */
  const babe = (x, y, k, now, c = LAMP, a = 1) => fade(a, () => { haze(x, y, 46 * k, 34 * k, 0.8, c); light(x, y, 6.4 * k * (1 + 0.05 * Math.sin(now * 2.4)), c, 1); });
  /** 睡在草编筐里的小孩，(x, y) 是筐口中间。约 76 宽 */
  /** 一朵云边的框，框住话里讲到的、想起来的景象（椭圆框看着像眼睛）。只画路径，拿去 clip */
  const puff = (x, y, w, h) => { g.beginPath(); for (let n = 0; n <= 90; n++) { const t = (n / 90) * TAU, c = Math.cos(t), z = Math.sin(t), r = 0.9 + 0.1 * Math.abs(Math.sin(t * 5.5 + 0.4)); g.lineTo(x + Math.sign(c) * Math.abs(c) ** 0.62 * w * r, y + Math.sign(z) * Math.abs(z) ** 0.62 * h * r); } g.closePath(); };
  const cradle = (x, y, k, now, a = 1, c = LAMP) => at(x, y, 0, () => { g.scale(k, k); ell(0, 0, 38, 11); fill('#2c2233'); ink(STRAW, 1, 1.6); quad([[14, -5], [30, -5], [33, 3], [15, 5]], '#8a7a62', '236,222,190', 0.9, 1); seg(16, 0, 31, -1, '236,222,190', 0.6, 0.8); babe(-4, -5, 0.9, now, c, a); shape([[-38, 0], [-34, 22, -20, 25], [0, 28, 20, 25], [34, 22, 38, 0], [24, 11, 0, 11], [-24, 11, -38, 0]]); g.closePath(); fill('#5a4426'); ink(STRAW, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 6.4, 12 - Math.abs(n) * 1.5, n * 5, 25 - Math.abs(n) * 0.5, STRAW, 0.55, 0.9); for (const v of [15, 20]) { g.beginPath(); g.moveTo(-34 + v * 0.3, v - 5); g.quadraticCurveTo(0, v + 4, 34 - v * 0.3, v - 5); ink(STRAW, 0.6, 0.9); } });
  /** 圆顶粮仓：一座泥砖的蜂窝形仓，底边中间在 (x, y)，约 44 宽 56 高。full 装了几成 */
  const silo = (x, y, k, full = 0) => at(x, y, 0, () => { g.scale(k, k); const D = () => { g.beginPath(); g.moveTo(-23, 0); g.bezierCurveTo(-24, -30, -13, -52, -5, -56); g.lineTo(5, -56); g.bezierCurveTo(13, -52, 24, -30, 23, 0); g.closePath(); }; D(); fill('#4a3b40'); ink(SAND, 1, 1.4); g.save(); D(); g.clip(); if (full > 0) { g.fillStyle = `rgba(${STRAW},0.28)`; g.fillRect(-30, -56 * full, 60, 60); } for (let r = 1; r < 9; r++) { g.beginPath(); g.ellipse(0, -r * 6.6 + 3, 24, 4, 0, 0, Math.PI); ink(MUD, 0.55, 0.7); } g.restore(); box(-4, -47, 8, 7, '#120f1c', SAND, 0.9, 1); for (let n = 0; n < 7; n++) seg(-3 - n * 0.6, -40 + n * 6, 4 + n * 0.6, -40 + n * 6, WOOD, 0.9, 1.4); });
  /** 垒好的砖：左下角在 (x, y)，每块 w×h */
  const stack = (x, y, cols, rows, w = 15, h = 7.5, a = 1) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) box(x + c * (w + 0.6) + (r % 2) * w * 0.4, y - (r + 1) * h, w, h, (c + r) % 3 ? '#6a4a3a' : '#5c4034', SAND, 0.85 * a, 0.9); };
  /** 地上一排排晾着的砖：有立体的，近大远小。left 左边界 x，y0 最远那排，rows × cols，done 排了几成；rowgap 可不写 */
  const drying = (left, y0, cols, rows, done = 1, k = 1) => { const N = rows * cols * cl(done); for (let r = 0; r < rows; r++) { const z = (0.62 + r * 0.16) * k, y = y0 + (r * 11 + r * r * 1.7) * k; for (let c = 0; c < cols; c++) { const q = r * cols + c; if (q >= N) return; const x = left - r * 7 * k + c * 27 * z, w = 20 * z, h = 6.4 * z, d = 5.5 * z; quad([[x, y], [x + w, y], [x + w + d * 0.7, y - d], [x + d * 0.7, y - d]], '#94694c', SAND, 0.95, 0.9); box(x, y, w, h, '#694736', SAND, 0.95, 0.9); quad([[x + w, y], [x + w, y + h], [x + w + d * 0.7, y + h - d], [x + w + d * 0.7, y - d]], '#4c332c', SAND, 0.8, 0.8); } } };
  /** 和泥的坑 */
  const mudpit = (x, y, rx, ry, now) => { ell(x, y, rx, ry); fill('#4a3329'); ink(MUD, 1, 1.6); for (let n = 1; n < 5; n++) { ell(x + Math.sin(now * 0.7 + n) * 2, y + n * 0.6, rx * (1 - n * 0.19), ry * (1 - n * 0.19), 0, n, n + 4); ink(MUD, 0.7, 1); } for (let n = 0; n < 16; n++) { const t = RND[n + 300] * TAU, q = Math.sqrt(RND[n + 320]) * 0.85; seg(x + Math.cos(t) * rx * q, y + Math.sin(t) * ry * q, x + Math.cos(t) * rx * q + 7, y + Math.sin(t) * ry * q - 2, STRAW, 0.9, 1.1); } };
  /** 做砖的木框（没有底，带一个把手），中间在 (x, y)。full 里面有没有泥 */
  const mould = (x, y, k, full = 1) => at(x, y, 0, () => { g.scale(k, k); quad([[-24, 7], [22, 7], [30, -7], [-16, -7]], '#241c26', WOOD, 1, 3.4); if (full) quad([[-20, 5], [20, 5], [26, -5], [-14, -5]], '#7c5640', MUD, 1, 1); seg(26, 0, 46, 0, WOOD, 1, 3.4); });
  /** 一捆草秆，底在 (x, y) */
  const straw = (x, y, k = 1, a = 1, lean = 0) => fade(a, () => at(x, y, lean, () => { g.scale(k, k); shape([[-12, 0], [-4, -14, -14, -32], [14, -32], [4, -14, 12, 0]]); g.closePath(); fill('#6a5226'); ink(STRAW, 1, 1.2); for (let n = -5; n <= 5; n++) { g.beginPath(); g.moveTo(n * 2.2, 0); g.quadraticCurveTo(n * 0.7, -15, n * 2.8, -34 - (n & 1) * 3); ink(STRAW, 0.85, 0.9); } seg(-6, -14, 6, -14, WOOD, 1, 2.6); }));
  /** 编的筐，底在 (x, y)；what 里面装的颜色 */
  const basket = (x, y, k, what = '#5a3f30') => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.ellipse(0, -12, 11, 6, 0, Math.PI, TAU); fill(what); shape([[-12, -12], [-10, 0], [0, 3, 10, 0], [12, -12]]); g.closePath(); fill('#5a4426'); ink(STRAW, 1, 1.2); for (const v of [-8, -4]) seg(-11, v, 11, v, STRAW, 0.7, 0.8); for (let n = -2; n <= 2; n++) seg(n * 4.6, -12, n * 4, 0, STRAW, 0.5, 0.7); });

  // ── 埃及的宫殿 ──
  const pyramid = (x, y, k, a = 1) => fade(a, () => { quad([[x - 100 * k, y], [x, y - 112 * k], [x + 100 * k, y]], '#1d2542', GOLD, 0.7, 1); path([[x, y - 112 * k], [x + 34 * k, y]]); ink(GOLD, 0.45, 0.8); for (let n = 1; n < 12; n++) seg(x - (100 * k * n) / 12, y - 112 * k * (1 - n / 12), x + (34 * k * n) / 12, y - 112 * k * (1 - n / 12), GOLD, 0.2, 0.5); });
  /** 塔门：两座斜墙，中间一个门洞（第 3 章同一座）。原点在门槛；door 0 只有洞，1 关着，2 开着 */
  function pylon(x, y, k, door = 0) {
    at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { const c = e * 78; quad([[c - 50, 0], [c - 40, -142], [c + 40, -142], [c + 50, 0]], '#262c4c', GOLD, 1, 1.6); quad([[c - 45, -142], [c - 48, -152], [c + 48, -152], [c + 45, -142]], '#33385c', GOLD, 1, 1.3); for (let n = -9; n <= 9; n++) seg(c + n * 4.8, -151, c + n * 4.6, -143, GOLD, 0.6, 0.7); for (let r = 0; r < 6; r++) { seg(c - 41 - r * 1.5, -130 + r * 21, c + 41 + r * 1.5, -130 + r * 21, GOLD, 0.45, 0.7); for (let n = -3; n <= 3; n++) { const a = c + n * 11.5, b = -120 + r * 21, m = Math.floor(RND[r * 7 + n + 3 + (e > 0 ? 50 : 0)] * 4); if (m === 0) { g.beginPath(); g.arc(a, b, 3.6, Math.PI, TAU); ink(GOLD, 0.7, 0.8); } else if (m === 1) { path([[a - 4, b], [a - 2, b - 3], [a, b], [a + 2, b - 3], [a + 4, b]]); ink(GOLD, 0.7, 0.8); } else if (m === 2) box(a - 2.6, b - 4, 5, 6, null, GOLD, 0.6, 0.7); else for (const d of [-3, 0, 3]) seg(a + d, b - 4, a + d, b + 3, GOLD, 0.65, 0.8); } } }
      box(-25, -106, 50, 106, '#080c18', GOLD, 1, 1.5); box(-31, -115, 62, 9, '#33385c', GOLD, 1, 1.2);
      if (door) for (const e of [-1, 1]) { const w = 25 * lerp(1, 0.2, door - 1); quad([[e * 25, -106], [e * (25 - w), -106 + (25 - w) * 0.25], [e * (25 - w), (25 - w) * 0.25], [e * 25, 0]], '#4a3626', GOLD, 1, 1.2); for (let n = 1; n < 4; n++) seg(e * (25 - (w * n) / 4), -104, e * (25 - (w * n) / 4), 0, GOLD, 0.4, 0.7); } });
  }
  /** 莲花柱：底在 (x, y)，高 h，粗 w；柱头是一朵张开的莲花 */
  const column = (x, y, h, w, a = 1) => fade(a, () => { const t = y - h, c = h * 0.2; quad([[x - w * 0.5, y], [x - w * 0.4, t + c], [x + w * 0.4, t + c], [x + w * 0.5, y]], '#2b3154', GOLD, 0.95, 1.3); for (const n of [-0.22, 0, 0.22]) seg(x + n * w, y - 4, x + n * w * 0.8, t + c + 12, GOLD, 0.28, 0.8); for (let n = 0; n < 4; n++) seg(x - w * 0.41, t + c + 3 + n * 3, x + w * 0.41, t + c + 3 + n * 3, n % 2 ? '110,190,190' : GOLD, 0.9, 1.3); for (const v of [0.3, 0.55]) for (const d of [0, 3.4]) seg(x - w * 0.45, y - h * v + d, x + w * 0.45, y - h * v + d, GOLD, 0.6, 0.9);
    shape([[x - w * 0.4, t + c], [x - w * 0.46, t + c * 0.45, x - w * 0.95, t + 4], [x + w * 0.95, t + 4], [x + w * 0.46, t + c * 0.45, x + w * 0.4, t + c]]); g.closePath(); fill('#245058'); ink(GOLD, 1, 1.3); for (let n = -3; n <= 3; n++) { const u = n / 3; shape([[x + u * w * 0.3, t + c], [x + u * w * 0.36, t + c * 0.4, x + u * w * 0.82, t + 5]]); ink('150,214,204', 0.8, 0.9); } box(x - w * 0.55, t - 4, w * 1.1, 8, '#33385c', GOLD, 1, 1.1); ell(x, y, w * 0.8, w * 0.2); fill('#33385c'); ink(GOLD, 0.95, 1.1); });
  /** 宝座：两级台阶、方座、矮靠背。座面中间在 (x, y - 26k) */
  const throne = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); box(-46, -7, 92, 7, '#33385c', GOLD, 1, 1.2); box(-36, -14, 72, 7, '#2b3154', GOLD, 1, 1.2); box(-19, -66, 38, 30, '#5a4426', GOLD, 1, 1.4); for (let n = -2; n <= 2; n++) seg(n * 6.6, -62, n * 6.6, -40, GOLD, 0.6, 1); box(-24, -36, 48, 22, '#6a5028', GOLD, 1, 1.5); for (let n = -2; n <= 2; n++) box(n * 9 - 3, -31, 6, 12, null, GOLD, 0.8, 0.8); });
  /** 大殿：一排莲花柱，梁上一道彩纹，地上方砖。base 柱脚的 y；柱子在 200 ± 42、± 126……，中间留空 */
  const hall = (now, { base = 204, top = 40, w = 30, shift = 0, lit = 1 } = {}) => {
    g.fillStyle = '#10152c'; g.fillRect(L - 300, -400, R - L + 600, 1100); glow(200, base - 60, 300, 0.22 * lit); for (let r = 0; r < 4; r++) seg(L, 74 + r * 32, R, 74 + r * 32, GOLD, 0.14, 0.8); for (let n = 0; n < 90; n++) { const x = L + n * 14, r = n % 4, y = 98 + r * 32; if (n % 3 === 0) { g.beginPath(); g.arc(x, y, 4, Math.PI, TAU); ink(GOLD, 0.2, 0.8); } else if (n % 3 === 1) path([[x - 4, y], [x - 2, y - 4], [x, y], [x + 2, y - 4], [x + 4, y]]), ink(GOLD, 0.2, 0.8); else seg(x, y - 6, x, y, GOLD, 0.2, 0.9); }
    g.fillStyle = '#25223a'; g.fillRect(L - 300, base - 4, R - L + 600, 700); seg(L, base - 4, R, base - 4, GOLD, 0.7, 1.2); for (let n = 1; n < 7; n++) seg(L, base - 4 + n * n * 3.2, R, base - 4 + n * n * 3.2, GOLD, 0.2, 0.7); for (let n = -20; n <= 20; n++) seg(200 + n * 26, base - 4, 200 + n * 60, base + 120, GOLD, 0.17, 0.7);
    for (let n = -8; n < 8; n++) column(242 + n * 84 + shift, base, base - top, w); box(L - 300, top - 20, R - L + 600, 17, '#33385c', GOLD, 0.95, 1.3); for (let x = L; x < R; x += 9) seg(x, top - 18, x, top - 5, (Math.round((x - L) / 9) % 3) ? GOLD : '110,190,190', 0.5, 1.6); g.fillStyle = '#0a0e1e'; g.fillRect(L - 300, -400, R - L + 600, top + 380);
  };

  // ── 旷野 ──
  const tent = (x, y, k = 1, lit = 0.5, a = 1) => fade(a, () => goatTent(K, x, y, k, lit));
  /** 黑山羊毛织的长帐篷：低矮，顶是一道平缓往下垂的弧，两边直直斜到地，前面敞开，拉绳钉在木桩上。底边中间在 (x, y)，约 120 宽 28 高 */
  const longTent = (x, y, k, lit = 0.6, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const GOAT = '176,150,132', q = g.createLinearGradient(0, -22, 0, 0); q.addColorStop(0, `rgba(226,166,92,${0.4 * lit})`); q.addColorStop(1, `rgba(255,208,130,${0.9 * lit})`);
    for (const e of [-1, 1]) { seg(e * 36, -19.5, e * 60, 0, GOAT, 0.8, 0.9); seg(e * 59, -4, e * 61, 1.5, WOOD, 1, 1.8); }
    const mouth = () => { path([[-38, 0], [-34, -15], [34, -15], [38, 0]]); g.closePath(); }; mouth(); fill('#0c0f1e'); mouth(); fill(q); for (const e of [-34, -12, 12, 34]) seg(e, 0, e, -18, WOOD, 1, 1.8);
    const ridgeline = (d = 0) => [[-53 + d, 0], [-44 + d * 0.5, -11.5 + d * 0.4, -33, -23 + d], [-16, -23.5 + d, 0, -28 + d], [16, -23.5 + d, 33, -23 + d], [44 - d * 0.5, -11.5 + d * 0.4, 53 - d, 0]], top = () => { shape([...ridgeline(), [39, 0], [36, -7, 34, -14], [17, -12.5, 0, -14.5], [-17, -12.5, -34, -14], [-36, -7, -39, 0]]); g.closePath(); };
    top(); fill('#33241f'); ink(GOAT, 1, 1.2); g.save(); top(); g.clip(); for (const d of [3.5, 7, 10.5]) { shape(ridgeline(d)); ink(MUD, 0.5, 0.9); } g.restore();
  }));
  const rock = (x, y, w, h, c = '#2b2f4c') => { shape([[x - w / 2, y], [x - w * 0.5, y - h * 0.7, x - w * 0.18, y - h], [x + w * 0.2, y - h * 1.05, x + w * 0.36, y - h * 0.6], [x + w * 0.52, y - h * 0.3, x + w / 2, y]]); g.closePath(); fill(c); ink(PALE, 0.8, 1); seg(x - w * 0.1, y - h * 0.8, x - w * 0.02, y - h * 0.2, PALE, 0.35, 0.7); seg(x + w * 0.2, y - h * 0.7, x + w * 0.26, y - h * 0.15, PALE, 0.3, 0.7); };
  const shrub = (x, y, k = 1) => { for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + n * 2 * k, y - 6 * k, x + n * 3.4 * k, y - (11 - Math.abs(n) * 1.5) * k); ink('150,170,130', 0.75, 0.9); } };
  /** 旷野：远处石山，近处石头和干草丛。y 是地平线 */
  const desert = (y, { c = '#2c2536', peaks = 1, n = 22 } = {}) => { if (peaks) { far(y, 0.8); for (const [x, w, h] of [[-250, 170, 46], [-60, 130, 34], [420, 150, 44], [610, 190, 58]]) { shape([[x - w / 2, y + 1], [x - w * 0.3, y - h * 0.6], [x - w * 0.12, y - h * 0.7], [x, y - h], [x + w * 0.14, y - h * 0.86], [x + w * 0.3, y - h * 0.4], [x + w / 2, y + 1]]); g.closePath(); fill('#1c2443'); ink(PALE, 0.6, 1); for (const u of [-0.12, 0, 0.14]) seg(x + u * w, y - h * 0.8, x + u * w * 1.5, y - 2, PALE, 0.22, 0.7); } } earth(y, c, SAND, 0.7); for (let m = 0; m < n; m++) { const x = L + ((m + RND[m + 500]) / n) * (R - L), v = RND[m + 530], yy = y + 14 + v * 84; if (m % 3) shrub(x, yy, 0.6 + v * 0.8); else rock(x, yy, 13 + v * 16, 6 + v * 8); } };
  /** 驴，头朝右，蹄在 y=0。pack 驮不驮东西 */
  const donkey = (x, y, k, t, pack = 1, dir = 1) => at(x, y, 0, () => {
    g.scale(k * dir, k); const B = '#4a4a62', E = '214,212,232'; for (const [lx, ph] of [[-21, 0], [-15, 2.4], [15, 3.3], [21, 0.9]]) { const w = Math.sin(t + ph) * 5; path([[lx, -26], [lx + w * 0.4, -13], [lx + w, 0]]); ink(E, 1, 4.8); path([[lx, -26], [lx + w * 0.4, -13], [lx + w, -1]]); ink('74,74,98', 1, 2.6); }
    shape([[-27, -40], [-36, -30, -33, -14]]); ink(E, 1, 1.6); ell(-33, -12, 2.2, 4.4); fill(`rgb(${E})`);
    shape([[-28, -40], [-14, -47, 6, -43], [18, -45, 27, -58], [32, -66, 39, -64], [47, -56, 53, -45], [54, -39, 47, -39], [39, -42, 35, -47], [31, -34, 26, -28], [6, -20, -18, -24], [-33, -26, -28, -40]]); g.closePath(); fill(B); ink(E, 1, 1.5);
    for (const [a, b] of [[30, 26], [35, 31]]) { shape([[a, -62], [b - 3, -74, b + 1, -84], [b + 8, -76, a + 5, -63]]); g.closePath(); fill(B); ink(E, 1, 1.3); } for (let n = 0; n < 7; n++) seg(12 + n * 2.4, -46 - n * 2.2, 9 + n * 2.4, -51 - n * 2.2, E, 0.9, 1.4); ell(41, -56, 1.4, 1.4); fill('#0a1022'); path([[38, -63], [42, -48], [30, -44], [18, -40]]); ink(STRAW, 0.95, 1.2);
    if (pack) { shape([[-17, -46], [-1, -51, 14, -45], [16, -34, 13, -27], [-2, -24, -17, -29], [-20, -38, -17, -46]]); g.closePath(); fill('#6a3f34'); ink(STRAW, 1, 1.3); for (let n = 0; n < 5; n++) seg(-14 + n * 6.4, -46, -14 + n * 6.4, -28, STRAW, 0.5, 0.8); }
  });

  return { babe, basket, cradle, bird, boss, box, column, curve, day, desert, donkey, drying, earth, elder, fade, far, foe, folk, glow, gone, hall, haze, holy, home, house, lamp, longTent, moses, mould, mudpit, nile, one, ox, palm, papyrus, pharaoh, pot, prints, puff, pylon, pyramid, quad, reedBoat, reeds, rock, room, say, shape, sheep, shrub, silo, stack, staff, straw, sun, tent, throne, tongue };
}

export const BEATS = [
  { at: '带着一大家子来到埃及', set: 'arrive', dur: 7, p: { go: 1 } },
  { at: '跟他来的儿子有流便', set: 'tents', dur: 7, p: { on: 1 } },
  { at: '一共七十个人', set: 'tree', dur: 7.5, p: { on: 1 } },
  { at: '他的兄弟们死了', set: 'died', dur: 7, p: { on: 1 } },
  { at: '一代比一代多', set: 'land', dur: 7, p: { many: 0.55, red: 0 } },
  { at: '埃及换了一个新王', set: 'crown', dur: 6.5, p: { on: 1 } },
  { at: '他对自己的百姓说', set: 'roof', dur: 6.5, p: { on: 1 } },
  { at: '他怕的是打仗', set: 'war', dur: 7, p: { on: 1 } },
  { at: '派了管苦工的头目', set: 'haul', dur: 6.5, p: { on: 1 } },
  { at: '两座存粮的城', set: 'cities', dur: 7, p: { on: 1 } },
  { at: '埃及人越折磨他们', set: 'land', dur: 7, p: { many: 1, red: 1 } },
  { at: '和泥、做砖', set: 'bricks', dur: 7.5, p: { on: 1 } },
  { at: '田里各样的活', set: 'field', dur: 7, p: { on: 1 } },
  { at: '两个希伯来接生婆说话', set: 'called', dur: 6, p: { come: 1, down: 0 } },
  { at: '看着产凳', set: 'stool', dur: 6.5, p: { red: 1, live: 0 } },
  { at: '没有照王说的做', set: 'stool', dur: 7, p: { red: 0, live: 1 } },
  { at: '王把她们叫来', set: 'called', dur: 6, p: { come: 1, down: 1 } },
  { at: '她们就已经生了', set: 'late', dur: 7, p: { on: 1 } },
  { at: '上帝善待接生婆', set: 'kind', dur: 6.5, p: { on: 1 } },
  { at: '给她们立了家', set: 'homes', dur: 6.5, p: { on: 1 } },
  { at: '命令他所有的百姓', set: 'order', dur: 8, p: { on: 1 } },
];
const START = {
  arrive: { go: 0 }, tents: { on: 0 }, tree: { on: 0 }, died: { on: 0 }, land: { many: 0.06, red: 0 }, crown: { on: 0 }, roof: { on: 0 }, war: { on: 0 }, haul: { on: 0 }, cities: { on: 0 }, bricks: { on: 0 }, field: { on: 0 },
  called: { come: 0, down: 0 }, stool: { red: 0, live: 0 }, late: { on: 0 }, kind: { on: 0 }, homes: { on: 0 }, order: { on: 0 },
};

// 尼罗河两岸的房子与人：u 从远 0 到近 1；先长中间，再往外
const FIELD = (() => { const r = seeded(233), out = []; for (let n = 0; n < 6000 && out.length < 300; n++) { const u = r() ** 0.8, x = L + r() * (R - L), z = 0.35 + 0.9 * u, y = 118 + 136 * u; if (out.some((o) => Math.hypot((o.x - x) / 1.6, o.y - y) < 9.5 * z)) continue; out.push({ x, y, z, u, t: r(), out: Math.hypot((x - 250) / 430, (u - 0.45) * 0.55) + r() * 0.16 }); } return out.sort((a, b) => a.y - b.y); })();
const RIVER = (u) => [lerp(182, 96, u) + Math.sin(u * 5) * 14 * u, lerp(5, 46, u)]; // 河的中线与半宽
// 雅各的后代（创世记第 46 章的数目）：十二个儿子各有几个儿孙，加上雅各自己和女儿底拿，一共七十
const TREE = [4, 6, 3, 5, 4, 3, 10, 1, 4, 7, 7, 2];

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, ring, seg, sky } = K;
  const P = exodusProps(K), { babe, basket, bird, boss, box, curve, day, donkey, drying, earth, elder, fade, far, foe, folk, glow, gone, hall, home, house, lamp, longTent, mould, mudpit, nile, one, ox, palm, papyrus, pharaoh, pot, prints, pylon, pyramid, quad, reedBoat, reeds, rock, room, say, shape, sheep, shrub, silo, stack, straw, sun, tent, throne } = P;

  return {
    arrive({ s, now, p }) {
      // 从右边（东）的旷野走到左边的埃及，约瑟在门口等
      day(0.75); sun(330, 96, 11, now); pyramid(-150, 176, 0.8); pyramid(-40, 172, 0.42); far(170, 0.7); earth(174, '#33293a', SAND, 0.6); pylon(58, 182, 0.62); for (const [x, h] of [[-26, 46], [-52, 38], [136, 40], [150, 30]]) palm(x, 186, h, 0.95); for (let n = 0; n < 14; n++) { const x = 190 + RND[n] * 600, y = 192 + RND[n + 20] * 70; if (n % 2) shrub(x, y, 1); else rock(x, y, 18, 8); }
      const k = p.go, X = (d) => lerp(430, 150, k) + d, m = k < 0.98 ? s * 6 : 0; const T = [[0, 0], [20, 7], [34, -5], [118, 6], [132, -5], [150, 8], [230, -4], [246, 7], [262, -2], [276, 9], [300, 1], [318, 8], [336, -4]];
      donkey(X(74), 226, 0.8, m, 1, -1); donkey(X(188), 230, 0.86, m + 1, 1, -1); donkey(X(370), 228, 0.8, m + 2, 1, -1); for (const [d, y] of [[40, 250], [66, 256], [96, 247], [128, 255], [158, 249]]) at(X(d), y, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.52, m + d, 0); });
      for (const [d, y] of T) folk(X(d), 212 + y, 1, 3.6); one(X(-20), 216, JACOB, 6.4, 1, now); one(lerp(58, 92, ramp(s, 3, 6)), 206, GOLD, 5.6, 1, now); for (let n = 0; n < 4; n++) foe(18 + n * 9, 196 + (n % 2) * 4, 0.9, 2.4);
    },
    tents({ s, now }) {
      // 十一个儿子，十一顶帐篷，一家一家亮起来
      sky(1); moon(338, 46, 1, 0); far(150, 0.8); earth(162, '#1c2038'); for (const x of [-190, -120, 520, 600]) palm(x, 190, 46, 0.7);
      const T = [[60, 184, 1.2], [118, 178, 1.1], [176, 176, 1.1], [234, 176, 1.1], [292, 179, 1.15], [348, 185, 1.2], [38, 226, 1.6], [112, 236, 1.7], [196, 240, 1.75], [280, 236, 1.7], [360, 226, 1.6]];
      T.forEach(([x, y, k], n) => { const a = ramp(s, 0.2 + n * 0.45, 1 + n * 0.45); glow(x, y - 10 * k, 46 * k, 0.45 * a, GOLD); longTent(x, y, k * 0.62, 0.08 + 0.85 * a); if (a > 0.02) { one(x + 17 * k, y + 7 * k, LAMP, 2.9 * k, a, now); for (let m = 0; m < TREE[n] && m < 5; m++) folk(x + (9 - m * 6) * k, y + (7 + (m % 2) * 4) * k, a * 0.95, 1.7 * k); } });
    },
    tree({ s, now }) {
      // 一个人长成一棵树：雅各在树根，十二个儿子是枝，各家的儿孙是枝上的光，正好七十点。最左边那枝是约瑟，已经在埃及
      sky(1); far(238, 0.5); earth(246, '#1c2038'); pyramid(-96, 246, 0.5); const J = [200, 244], order = [11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], a0 = ramp(s, 0, 0.9), BARK = '150,120,96';
      const bend = (x0, y0, x1, y1, a, w, c = BARK) => { if (a <= 0) return; const mx = lerp(x0, x1, 0.32), my = lerp(y0, y1, 0.62); g.beginPath(); for (let t = 0; t <= a + 0.001; t += 0.1) { const u = 1 - t; g.lineTo(u * u * x0 + 2 * u * t * mx + t * t * x1, u * u * y0 + 2 * u * t * my + t * t * y1); } ink(c, 0.95, w); };
      seg(200, 244, 200, lerp(244, 190, ramp(s, 0.4, 1.4)), BARK, 1, 7); for (const e of [-1, 1]) bend(200, 236, 200 + e * 22, 247, 1, 3);
      order.forEach((q, i) => { const u = (i - 5.5) / 5.5, t = -Math.PI / 2 + u * 1.32, len = 92 + (i % 2) * 26, x = 200 + Math.cos(t) * len * 1.16, y = 192 + Math.sin(t) * len * 0.92, a = ramp(s, 1 + i * 0.1, 2 + i * 0.1), c = q === 11 ? GOLD : LAMP; bend(200, 200 + Math.abs(u) * 14, x, y, a, 2.6); if (a < 0.9) return;
        const n0 = TREE[q]; for (let m = 0; m < n0; m++) { const b = ramp(s, 2.6 + i * 0.08 + m * 0.24, 3.4 + i * 0.08 + m * 0.24), ta = t + (n0 === 1 ? 0 : ((m % 4) - 1.5) * 0.42), far0 = 20 + Math.floor(m / 4) * 17 + (m % 2) * 7, x1 = x + Math.cos(ta) * far0 * 1.08, y1 = y + Math.sin(ta) * far0; if (b <= 0) continue; seg(x, y, lerp(x, x1, b), lerp(y, y1, b), BARK, 0.75, 1.1); folk(x1, y1, b, 3); }
        one(x, y, c, 5, ramp(a, 0.9, 1), now); });
      one(232, 238, MIRIAM, 3.8, ramp(s, 1.4, 2), now); one(J[0], J[1] - 4, JACOB, 7.4, a0, now); ring(J[0], J[1] - 4, 13, JACOB, 0.7 * a0, 1.1);
    },
    died({ s, now }) {
      // 太阳落下去；雅各的儿子们一个接一个灭了，后面孩子们的小光还亮着
      const k = ramp(s, 0, 6); sky(1 - 0.5 * (1 - k)); K.dawn(0.85 * (1 - k)); sun(306, lerp(92, 190, k), 14, now, 1 - k * 0.5); far(168, 0.9); earth(172, '#231f33'); house(-150, 186, 46, 34, 0.5); house(-86, 184, 40, 28, 0.5); house(470, 186, 46, 34, 0.5); house(20, 182, 38, 26, 0.6); house(330, 182, 40, 28, 0.6); palm(74, 184, 40, 0.8); palm(390, 186, 46, 0.8);
      for (let n = 0; n < 40; n++) folk(-120 + RND[n + 40] * 640, 188 + RND[n + 90] * 16, 0.6 + 0.4 * k, 2);
      for (let n = 0; n < 12; n++) { const x = 40 + n * 29.2, y = 232 - Math.sin((n / 11) * Math.PI) * 10 + (RND[n] - 0.5) * 6, a = 1 - ramp(s, 0.6 + n * 0.36, 1.5 + n * 0.36); if (n === 0) one(x, y, GOLD, 6, a, now); else one(x, y, LAMP, 5, a, now); gone(x, y, 5.4, 1 - a); }
    },
    land({ s, now, p }) {
      // 尼罗河从远处流过来，两岸的房子和灯越来越多；后来监工也压不住
      sky(1); far(112, 0.9); g.fillStyle = '#17303a'; g.fillRect(L - 300, 112, R - L + 600, 700); for (let n = 0; n < 13; n++) seg(L, 114 + n * n * 1.1, R, 114 + n * n * 1.1, REED, n ? 0.16 : 0.7, 0.8);
      const lft = [], rgt = []; for (let u = 0; u <= 1.35; u += 0.05) { const [c, w] = RIVER(u), y = 112 + 146 * u; lft.push([c - w, y]); rgt.unshift([c + w, y]); } quad([...lft, ...rgt], '#24508c'); path(lft); ink(LAMP, 0.95, 1.3); path(rgt); ink(LAMP, 0.95, 1.3); for (let n = 0; n < 34; n++) { const u = 0.05 + (n / 34) * 1.2, [c, w] = RIVER(u), q = Math.sin(now * 0.8 + n * 2.1) * 0.3; seg(c + w * (q - 0.5), 112 + 146 * u, c + w * (q + 0.3), 112 + 146 * u, LAMP, 0.4, 0.8); }
      let big = 0; for (const o of FIELD) { const [c, w] = RIVER(o.u); if (Math.abs(o.x - c) < w + 13 * o.z) continue; const a = ramp(p.many * 1.12 - o.out * 0.9, 0, 0.07); if (a <= 0) continue; const roof = o.t < 0.42; if (roof) fade(a, () => { house(o.x - 8 * o.z, o.y, 17 * o.z, 12 * o.z, 1); }); folk(o.x + (roof ? 12 * o.z : 0), o.y - 1, a, 1.5 + o.z * 1.5); if (!roof && o.t > 0.7) folk(o.x + 7 * o.z, o.y + 2, a, 1 + o.z); big++; }
      if (p.red > 0.01) { pylon(-6, 176, 0.42); for (let n = 0; n < 9; n++) { const x0 = 150 + RND[n + 9] * 210, y0 = 140 + RND[n + 19] * 100, x1 = -26 + (n % 3) * 22, y1 = 196 + Math.floor(n / 3) * 17, k = p.red; boss(lerp(x0, x1, ramp(k, 0.25, 1)), lerp(y0, y1, ramp(k, 0.25, 1)), 0.95, now, k > 0.6 ? 1 : -1, 0.3 * (1 - k), ramp(k, 0, 0.15)); } } // 监工被挤到一边
    },
    crown({ s, now, p }) {
      // 新王穿过柱廊坐上宝座；墙上记着约瑟与粮仓的那一块画，暗下去了
      hall(now); const k = ramp(s, 0.2, 4.4), old = 1 - ramp(s, 3.2, 5.4); box(86, 92, 58, 66, '#1a1f3c', GOLD, 0.35 + 0.6 * old, 1.4); fade(0.18 + 0.82 * old, () => { silo(103, 150, 0.52, 1); silo(127, 150, 0.52, 1); one(115, 108, GOLD, 4.2, old, now); }); throne(284, 206, 1.25); const x = lerp(-10, 284, ramp(k, 0, 0.92)), y = lerp(226, 160, ramp(k, 0.72, 1)); for (let n = 0; n < 6; n++) { foe(196 - n * 26 - (n > 2 ? 6 : 0), 222 + (n % 2) * 9, ramp(s, 0.4, 1.4), 3.4); foe(362 + n * 18, 222 + (n % 2) * 9, 1, 3.4); } pharaoh(x, y, 1.5, 1, [362, 212]); if (k > 0.98) for (let n = 0; n < 2; n++) ring(284, 160, 17 + n * 8, RED, 0.6 - n * 0.2, 1.2);
    },
    roof({ s, now }) {
      // 从王宫的平顶往外看：这边几点红光，那边满地都是蓝白的光
      const k = ramp(s, 0.2, 5); day(0.32); far(118, 0.8); g.fillStyle = '#1a2a3a'; g.fillRect(L - 300, 118, R - L + 600, 600); nile(196, 226, now); for (let n = 0; n < 9; n++) seg(L, 122 + n * n * 1.1, R, 122 + n * n * 1.1, REED, 0.2, 0.7);
      for (let n = 0; n < 230; n++) { const u = RND[n], x = 70 + RND[n + 240] * 760, y = 124 + u * 66, a = ramp(k * 1.25 - RND[n + 480] * 0.9, 0, 0.12); if (n % 6 === 0) house(x, y, 15 + u * 9, 10 + u * 7, 1); folk(x + (n % 6 ? 0 : -5), y, a, 1.5 + u * 1.4); }
      quad([[L - 20, 214], [168, 214], [196, 300], [L - 20, 300]], '#2b2a48', GOLD, 1, 1.5); for (let n = 0; n < 7; n++) seg(L, 226 + n * 12, 174 + n * 4, 226 + n * 12, GOLD, 0.2, 0.7); for (let x = -400; x < 160; x += 16) box(x, 203, 10, 11, '#33385c', GOLD, 0.9, 1); for (let n = 0; n < 6; n++) P.column(46 - n * 88, 214, 140, 28); box(L - 40, 50, 530, 19, '#33385c', GOLD, 1, 1.3); for (let x = L; x < 68; x += 10) seg(x, 53, x, 66, (Math.round((x - L) / 10) % 3) ? GOLD : '110,190,190', 0.6, 1.6); // 廊子
      pharaoh(132, 196, 1.45); for (let n = 0; n < 9; n++) foe(16 + n * 11, 232 + (n % 3) * 9, 1, 3.4); say(140, 190, -0.12, now, RED, 1 - ramp(s, 5.5, 6.5) * 0.3, 60, 16, 0.4);
    },
    war({ s, now }) {
      // 他心里想的那一仗：敌人从右边来，以色列人走过去站到他们一边，一起朝埃及转过来
      day(0.16); pyramid(-130, 176, 0.7); far(166, 0.8); earth(172, '#231f33'); pylon(34, 186, 0.66); pharaoh(34, 178, 0.95); for (let n = 0; n < 8; n++) { const x = 72 + (n % 4) * 13, y = 196 + Math.floor(n / 4) * 15; seg(x + 5, y + 8, x + 5, y - 16, '226,150,110', 0.9, 1.2); foe(x, y, 1, 3); }
      const FOE = '176,150,196', e = ramp(s, 0, 2.6), j = ramp(s, 2, 4.8), b = ramp(s, 5, 6.8), arm = (x, y, c, a) => fade(a, () => { seg(x + 9, y + 12, x + 9, y - 30, WOOD, 1, 2); quad([[x + 5, y - 28], [x + 9, y - 42], [x + 13, y - 28]], `rgb(${c})`); shape([[x - 13, y + 11], [x - 13, y - 6], [x - 9, y - 12, x - 5, y - 6], [x - 5, y + 11]]); g.closePath(); fill('#4a3a34'); ink(c, 1, 1.2); });
      for (let n = 0; n < 9; n++) { const row = Math.floor(n / 3), x = lerp(600, 300 + (n % 3) * 40 + row * 13, e) - b * 40, y = 196 + row * 26; arm(x, y, FOE, 1); one(x, y, FOE, 5, 1); }
      for (let n = 0; n < 12; n++) { const row = Math.floor(n / 4), q = cl(j * 1.6 - RND[n + 60] * 0.6), x = lerp(118 + RND[n] * 110, 150 + (n % 4) * 36 + row * 13, q) - b * 40, y = lerp(222 + RND[n + 30] * 36, 196 + row * 26, q); arm(x, y, LAMP, (q - 0.8) * 5); folk(x, y, 1, 4.8); }
    },
    haul({ s, now, p }) {
      // 一长列人拉着绳子，拖一大块石头；头目拿着棍子
      day(0.55); pyramid(420, 178, 0.8); pyramid(-160, 178, 0.6); far(170, 0.6); earth(176, '#33293a', '222,190,140', 0.6); const k = ramp(s, 0, 6.2), X = lerp(-70, 14, k);
      quad([[X - 8, 236], [X + 88, 236], [X + 104, 226], [X + 96, 226], [X + 84, 229], [X - 8, 229]], '#5a4030', WOOD, 1, 1.4); box(X, 160, 78, 69, '#4a4660', PALE, 1, 1.6); quad([[X, 160], [X + 14, 148], [X + 92, 148], [X + 78, 160]], '#666280', PALE, 1, 1.3); quad([[X + 78, 160], [X + 92, 148], [X + 92, 217], [X + 78, 229]], '#35324e', PALE, 0.95, 1.2); for (let n = 0; n < 9; n++) seg(X + 6 + n * 8, 170 + RND[n] * 44, X + 11 + n * 8, 168 + RND[n] * 44, PALE, 0.4, 0.8);
      for (const d of [0, 14]) { path([[X + 88, 214 + d * 0.5], ...Array.from({ length: 9 }, (_, n) => [X + 122 + n * 25, 214 + d + Math.sin(n * 1.3) * 1.5]), [X + 350, 214 + d]]); ink(STRAW, 0.95, 1.5); } for (let n = 0; n < 18; n++) { const x = X + 120 + Math.floor(n / 2) * 25 + (n % 2) * 8, y = 214 + (n % 2) * 14, h = Math.abs(Math.sin(s * 3 + n)) * (k < 1 ? 1.4 : 0); folk(x, y - 3 - h, 1, 4); }
      for (const [x, y, d] of [[118, 188, 1], [236, 186, 1], [338, 190, -1]]) boss(x + k * 40, y, 1.25, now, d, 0.4); prints((t) => [lerp(-420, X - 14, t), 240], 1, SAND, 1, 0.03);
    },
    cities({ s, now }) {
      // 两座存粮的城，一层一层垒起来；里面是圆顶的粮仓
      day(0.45); far(164, 0.6); earth(170, '#2c2740', '222,190,140', 0.5);
      const town = (x, y, k, a) => at(x, y, 0, () => { g.scale(k, k); const h = 46 * a; [[-57, 0], [-19, 0], [19, 0], [57, 0]].forEach(([q, d], n) => { const b = ramp(a, 0.35 + n * 0.07, 0.6 + n * 0.07); if (b > 0.02) at(q, d - 24, 0, () => { g.scale(1, b); silo(0, 0, 0.82, 0); }); }); box(-86, -h * 0.72, 172, h * 0.72 + 6, '#4a3a42', SAND, 1, 1.5); for (let r = 0, y0 = 0; y0 < h * 0.72; y0 += 6, r++) { seg(-86, -y0, 86, -y0, MUD, 0.45, 0.6); for (let q = -80 + (r % 2) * 6; q < 86; q += 12) seg(q, -y0, q, Math.max(-h * 0.72, -y0 - 6), MUD, 0.35, 0.6); } for (const e of [-1, 1]) { box(e * 86 - 11, -h, 22, h + 6, '#56444a', SAND, 1, 1.5); box(e * 22 - 7, -h * 0.9, 14, h * 0.9 + 6, '#56444a', SAND, 1, 1.4); } box(-14, -h * 0.55, 28, h * 0.55 + 6, '#0c0f1e', SAND, 1, 1.2); });
      const a1 = ramp(s, 0, 3.6), a2 = ramp(s, 2.6, 6.2); town(98, 214, 1, cl(a1, 0.08)); town(306, 208, 0.94, cl(a2, 0.08));
      for (let n = 0; n < 34; n++) { const t = (n / 34 + now * 0.02) % 1, x = lerp(-60, 460, t), y = 238 + Math.sin(t * 9) * 5 + (n % 2) * 8; folk(x, y, 1, 2.8); if (n % 2) K.bale(x, y - 3, 9, 5, 0.95); } stack(180, 262, 5, 3); boss(202, 226, 1.1, now, 1, 0.35); boss(20, 226, 1.1, now, 1, 0.35);
    },
    bricks({ s, now }) {
      // 泥砖作坊：坑里和泥，框里压成形，一排排放在地上晒
      day(0.7); sun(338, 44, 11, now); house(-120, 122, 60, 40, 0.3, '#372f3e'); house(-40, 120, 46, 30, 0.3, '#372f3e'); palm(64, 122, 50, 0.9); palm(446, 124, 54, 0.9); far(116, 0.6); earth(120, '#3a2c36', '222,190,140', 0.55); 
      drying(226, 138, 8, 7, ramp(s, 0.2, 7), 1); straw(28, 156, 1.1); straw(52, 160, 1); straw(8, 162, 0.95); mudpit(76, 208, 66, 27, now); for (let n = 0; n < 6; n++) { const t = now * 0.5 + n * 1.05; folk(76 + Math.cos(t) * 44, 204 + Math.sin(t) * 15 - Math.abs(Math.sin(now * 3 + n)) * 2, 1, 4.2); }
      folk(150, 172, 1, 4.2); basket(166, 178, 0.9); mould(166, 222, 0.8, 1); folk(196, 208, 1, 4.4); folk(206 + 10 * Math.sin(now * 1.3), 160, 1, 4); boss(120, 150, 1.4, now, 1, 0.4); boss(338, 250, 1.4, now, -1, 0.4); 
    },
    field({ s, now }) {
      // 田里：牛拉木犁翻地，人用长杆从河里提水
      day(0.5); far(120, 0.7); g.fillStyle = '#2a3432'; g.fillRect(L - 300, 120, R - L + 600, 600); nile(126, 146, now); for (const x of [-200, -40, 30, 420, 520]) palm(x, 152, 42, 0.8); const k = ramp(s, 0, 6.6), X = lerp(90, 268, k); for (let n = 0; n < 12; n++) { const y = 166 + n * 10 + n * n * 0.35; seg(L, y, R, y, '176,140,100', 0.35, 1); } for (let n = 0; n < 5; n++) { const y = 224 + n * 7; g.beginPath(); for (let x = L; x < X - 74; x += 8) g.lineTo(x, y + (Math.round((x - L) / 8) % 2) * 3); ink('206,160,112', 0.9, 1.4); }
      { const a = Math.sin(now * 0.9) * 0.3; seg(330, 168, 330, 128, WOOD, 1, 3.4); seg(344, 168, 344, 128, WOOD, 1, 3.4); at(337, 130, a - 0.12, () => { seg(-54, 0, 36, 0, WOOD, 1, 3); ell(38, 3, 8, 7); fill('#5a4438'); ink(MUD, 1, 1.2); }); const ex = 337 - Math.cos(a - 0.12) * 54, ey = 130 - Math.sin(a - 0.12) * 54; seg(ex, ey, ex, ey + 22, STRAW, 0.9, 1); P.pot(ex, ey + 34, 13, 1); folk(318, 172, 1, 4.4); } // 提水的长杆
      ox(X, 236, 0.86, k < 1 ? s * 4 : 0); seg(X - 34, 208, X - 72, 226, WOOD, 1, 3); path([[X - 58, 220], [X - 78, 208], [X - 86, 194]]); ink(WOOD, 1, 3); quad([[X - 72, 224], [X - 62, 240], [X - 84, 230]], '#6a4a30', WOOD, 1, 1.3); folk(X - 92, 200, 1, 5); boss(X - 128, 190, 1.4, now, 1, 0.4);
      for (let n = 0; n < 11; n++) { const x = -120 + n * 52, y = 164 + RND[n + 33] * 20; if (Math.abs(x - 330) < 30) continue; folk(x, y, 0.95, 3); for (const d of [-2, 0, 2]) seg(x + 8, y + 5, x + 8 + d, y - 2, REED, 0.9, 1); }
    },
    called({ s, now, p, B }) {
      const d = p.down; hall(now, { shift: -d * 14 }); throne(284 - d * 14, 206, 1.25); const px = lerp(284, 214, d), py = lerp(160, 206, d), k = p.come; if (B.p.down) { const a = d; for (let n = 0; n < 3; n++) ring(px, py, 20 + n * 9, RED, a * (0.8 - n * 0.22), 1.4); glow(px, py, 90, 0.4 * a, RED); }
      for (let n = 0; n < 5; n++) foe(346 + n * 20, 222 + (n % 2) * 9, 1, 3.6); const x = lerp(-60, d ? lerp(150, 104, d) : 150, k); one(x, 226, SHIPHRAH, 6, 1, now); one(x - 34, 234, PUAH, 6, 1, now); say(px - 12, py, lerp(2.75, 2.9, d), now, RED, ramp(s, 1.8, 3), lerp(74, 56, d), 20, 0.4); pharaoh(px, py, 1.5 + d * 0.25, 1, [362 - d * 14, 212]);
    },
    stool({ s, now, p }) {
      // 产房：两摞砖托着的产凳、一盏灯。先是红光压进来，灯暗了；后来红光退出去，孩子一个个活着
      const r = p.red, v = p.live; room(now, { door: -1, warm: 0.5 + v * 0.8 - r * 0.4 }); if (r > 0.01) { glow(60, 150, 210, 0.75 * r, RED); quad([[38, 208], [82, 208], [lerp(82, 208, r), 290], [lerp(38, 20, r), 290]], `rgba(${RED},${0.22 * r})`); }  box(300, 112, 74, 5, '#5a4030', WOOD, 1, 1.1); for (const [x, h] of [[314, 14], [334, 18], [356, 13]]) P.pot(x, 112, h, 0.8); lamp(286, 112, 1.1, now, lerp(1, 0.2, r));
      const X = lerp(200, 336, v), Y = 212, z = lerp(1.25, 0.78, v); at(X, Y, 0, () => { g.scale(z, z); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) box(e * 25 - 11, -12 * (n + 1), 22, 12, n % 2 ? '#7a563e' : '#6a4a38', SAND, 1, 1.2); shape([[-40, -36], [-40, -45], [-12, -45], [-9, -37, 0, -37], [9, -37, 12, -45], [40, -45], [40, -36]]); g.closePath(); fill('#8a6a48'); ink(SAND, 1, 1.5); });
      one(lerp(134, 138, v), lerp(200, 196, v), SHIPHRAH, 6.4, 1, now); one(lerp(268, 246, v), lerp(204, 196, v), PUAH, 6.4, 1, now);
      if (v > 0) [[78, 240, 0], [196, 248, 1], [314, 240, 2]].forEach(([x, y, n]) => { const a = ramp(s, 1.2 + n * 1.3, 2.4 + n * 1.3); if (a <= 0) return; glow(x, y - 8, 74, 0.5 * a, GOLD); one(x + 44, y - 16, LAMP, 5.6, 1, now); P.cradle(x, y, 1, now, a); });
    },
    late({ s, now }) {
      // 两个接生婆提着灯还在路上，家家门里已经有一点新的光
      sky(1); moon(60, 44, 1, 0); far(150, 0.7); earth(170, '#231f33'); const H = [[168, 206, 0.86], [282, 212, 0.95], [400, 208, 0.9], [520, 212, 0.95], [640, 208, 0.9]]; H.forEach(([x, y, k], n) => { const a = ramp(s, 0.4 + n * 0.9, 1.4 + n * 0.9); glow(x, y - 18 * k, 92, 0.5 * a, GOLD); home(x, y, k, { lit: 0.15 + 0.85 * a, stair: 0 }); one(x - 20 * k, y + 5, LAMP, 5, 1, now); babe(x + 13 * k, y + 8, 0.52, now, LAMP, a); }); palm(222, 200, 56, 0.8); palm(-60, 196, 60, 0.8); palm(-140, 198, 50, 0.7);
      const Q = curve([-120, 252], [-40, 250], [30, 262], [106, 244]), t = ramp(s, 0, 6.4), [x, y] = Q(t), [x2, y2] = Q(Math.max(0, t - 0.16)); prints(Q, t, STRAW, 1.2, 0.04); one(x2, y2 - 8, PUAH, 6, 1, now); one(x, y - 8, SHIPHRAH, 6, 1, now); lamp(x + 14, y - 6, 0.62, now, 1);
    },
    kind({ s, now }) {
      // 天亮了，有光从高处照到两个接生婆身上；四周都是带着孩子的人家
      const k = ramp(s, 0, 5.5); day(0.2 + 0.6 * k); far(140, 0.6); earth(150, '#2c2a40', '222,190,140', 0.5); const H = [[-150, 176], [-60, 172], [30, 176], [338, 174], [430, 176], [520, 172], [118, 168], [262, 168]]; for (const [x, y] of H) house(x - 22, y, 44, 32, 0.9, '#2c2c48'); palm(76, 176, 46, 0.8); palm(306, 176, 44, 0.8);
      for (let n = 0; n < 58; n++) { const x = -190 + RND[n] * 780, y = 186 + RND[n + 60] * 66, a = ramp(k * 1.35 - RND[n + 120], 0, 0.18); if (Math.hypot((x - 200) / 1.6, y - 206) < 32) continue; folk(x, y, 0.95, 3.9); if (a > 0) for (let m = 0; m < 1 + (n % 3); m++) folk(x + 9 + m * 6, y + 5 + (m % 2) * 4 - Math.abs(Math.sin(now * 2.4 + n + m)) * 2.4, a, 2.2); }
      glow(200, 30, 230, 0.2 * k, CORE); glow(200, 204, 74, 0.75 * k, CORE); one(186, 206, SHIPHRAH, 7.4, 1, now); one(216, 206, PUAH, 7.4, 1, now);
    },
    homes({ s, now }) {
      // 两座新房子立起来，各有自己的孩子
      const a = ramp(s, 0, 2.4), b = ramp(s, 1.2, 3.6); sky(1); moon(200, 48, 1, 0); far(150, 0.7); earth(172, '#231f33'); for (const x of [-190, -80, 200, 480, 590]) palm(x, 196, 54, 0.75); const H = [[98, a, SHIPHRAH, -1], [304, b, PUAH, 1]];
      for (const [x, q, c, e] of H) { glow(x, 180, 130, 0.45 * q, GOLD); at(x, 220, 0, () => { g.scale(1, cl(q, 0.03)); home(0, 0, 1.32, { lit: q, stair: 0 }); }); one(x + e * 30, 236, c, 7, 1, now); const n0 = 4; for (let n = 0; n < n0; n++) { const t = ramp(s, 2.8 + n * 0.6 + (e > 0 ? 0.3 : 0), 3.8 + n * 0.6 + (e > 0 ? 0.3 : 0)); if (t > 0) one(lerp(x, x + e * (8 - n * 17), t), lerp(212, 240 + (n % 2) * 7, t) - Math.abs(Math.sin(now * 2.6 + n)) * 2, c, 3.6, t, now); } }
    },
    order({ s, now }) {
      // 夜里的尼罗河。拿火把的红光从王宫沿着河岸散到各家门口，窗里的灯一盏盏灭了；河里什么也不画
      const k = ramp(s, 0.2, 7); sky(1 - 0.35 * k); far(120, 0.8); earth(126, '#1d1c30'); pylon(24, 150, 0.52); pharaoh(24, 142, 0.85); const H = [[96, 162, 40, 30], [150, 156, 36, 26], [206, 164, 44, 32], [268, 158, 38, 28], [322, 166, 46, 34], [388, 160, 40, 28], [448, 166, 46, 34], [520, 162, 42, 30], [590, 166, 44, 32], [-110, 164, 44, 32], [-180, 160, 40, 30], [-250, 166, 44, 32]];
      H.forEach(([x, y, w, h], n) => { const o = Math.abs(x - 24) / 420, a = 1 - ramp(k, o * 0.9 + 0.08, o * 0.9 + 0.2); if (a > 0.02) glow(x + w / 2, y - 10, 40, 0.4 * a, GOLD); house(x, y, w, h, a * 1.3); const t = ramp(k, o * 0.9 - 0.06, o * 0.9 + 0.12), tx = lerp(30, x + w / 2 - 14, t), ty = lerp(158, y + 8, t); if (t > 0) { P.tongue(tx + 7, ty - 15, 15, 7, now * 4 + n, 1); glow(tx + 7, ty - 20, 24, 0.5); seg(tx, ty, tx + 7, ty - 16, WOOD, 1, 2.4); foe(tx, ty, 1, 4); } });
      nile(188, 320, now, ['#1c3a68', '#0a1530']); reeds(-420, 60, 200, 46, 40, now, null, 0); reeds(330, 820, 202, 48, 42, now, null, 60); reeds(-420, 820, 296, 54, 70, now, (x) => x > 70 && x < 330, 120); g.fillStyle = `rgba(5,7,18,${0.28 * k})`; g.fillRect(L - 300, 186, R - L + 600, 400);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
