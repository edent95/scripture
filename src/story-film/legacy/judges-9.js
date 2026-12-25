// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《士师记》第 9 章故事版的画面：亚比米勒、约坦的寓言、示剑的火、一块上磨石。
// 第 9–15 章谁是哪种光（都写在这里，后面的章从这里 import）：
// 以色列众人 蓝白；耶和华没有样子，只有没有轮廓的金光加散点；非利士人和别的外族 红（1samuel-1.js 的 FOE）。
// 亚比米勒 = 紫（作王以后加一条窄的金额带），跟着他的人 = 淡紫；示剑人 = 沙黄；约坦 = 嫩绿；迦勒 = 橙；西布勒 = 青；提备斯的妇人 = 淡粉。
// 耶弗他 = 青绿，他的女儿 = 玫粉；参孙 = 嫩黄绿（和第 16 章同色），玛挪亚 = 橙，玛挪亚的妻子 = 淡紫蓝，参孙的妻子 = 珊瑚粉。
// 死 = 光灭了，只剩一圈。器物照铁器时代早期：石头砌的厚塔、平顶、没有垛口；银子是一块块碎银，不是钱币。
// 共用的布景也在这里：canaan(K) 给出树、石城、石塔、人群、磨石……
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { farm } from './1samuel-6.js';
import { war } from './1samuel-14.js';

export const ABIM = '190,140,240', BAND = '206,190,232', SAND = '236,204,150', JOTHAM = '176,232,130', GAAL = '244,150,80', ZEBUL = '110,206,220', WOMAN = '250,176,200';
export const JEPH = '96,222,190', GIRL = '255,150,190', MANOAH = '240,156,90', MOTHER = '176,176,250', BRIDE = '255,150,130', SAMSON = '220,236,120';
export const STONE = '222,204,170', WOOD = '196,150,100', IRON = '176,188,210';
const RND = (() => { const r = seeded(909); return Array.from({ length: 1600 }, () => r()); })();

export function canaan(K) {
  const { g, at, ell, fill, ink, path, ring, seg, jar } = K;
  const S = { ...farm(K), ...war(K) }, { box, fade, haze, shape, one, crown } = S;
  /** 一点光，光晕小（人多的时候不糊成一片） */
  const dot = (x, y, r, c, a = 1) => { if (a <= 0.01) return; haze(x, y, r * 2.9, r * 2.9, 0.9 * a, c); ell(x, y, r, r); fill(`rgba(${c},${a})`); };
  /** 灭了的光：只剩一圈 */
  const gone = (x, y, r, c, a = 1) => ring(x, y, r, c, 0.6 * a, 1);
  /** 一群人的位置：散开、互不压着。返回 [[x, y], …] */
  const spots = (cx, cy, rx, ry, n, seed = 0) => Array.from({ length: n }, (_, m) => { const q = m * 2.39996 + seed, d = Math.sqrt((m + 0.5) / n); return [cx + Math.cos(q) * rx * d + (RND[(m * 3 + seed * 7) % 1500 | 0] - 0.5) * 5, cy + Math.sin(q) * ry * d + (RND[(m * 5 + seed * 11) % 1500 | 0] - 0.5) * 4]; });
  const group = (cx, cy, rx, ry, n, c = LAMP, { r = 3.2, seed = 0, a = 1, now = 0, bob = 0 } = {}) => spots(cx, cy, rx, ry, n, seed).sort((p, q) => p[1] - q[1]).forEach(([x, y], m) => dot(x, y - Math.abs(Math.sin(now * 3 + m)) * bob, r, c, a));
  /** 话传过去：一颗颗小光点从 (x0,y0) 飘到 (x1,y1)，两头化淡 */
  const words = (x0, y0, x1, y1, now, c, a = 1, n = 12, wide = 10) => { for (let m = 0; m < n; m++) { const t = (((now * 0.22 + m / n) % 1) + 1) % 1, w = Math.sin(Math.PI * t); ell(lerp(x0, x1, t) + (RND[m + 20] - 0.5) * wide * w * 2, lerp(y0, y1, t) + (RND[m + 60] - 0.5) * wide * w * 2 - w * 6, 1.7, 1.7); fill(`rgba(${c},${a * w})`); } };
  /** 亚比米勒；king 额带显出几成 */
  const abim = (x, y, r = 9, now = 0, { a = 1, king = 1 } = {}) => { one(x, y, ABIM, r, a, now); if (king > 0.01) crown(x, y - r * 1.2, r / 8.5, king * a); };
  // ── 树：一团团叶子，边上不整齐 ──
  const blob = (x, y, rx, ry, seed, c, line, a = 0.7) => { const P = Array.from({ length: 11 }, (_, m) => { const t = (m / 11) * TAU, q = 0.86 + RND[(seed * 13 + m) % 1500] * 0.28; return [x + Math.cos(t) * rx * q, y + Math.sin(t) * ry * q]; }), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; g.beginPath(); g.moveTo(...mid(P[10], P[0])); for (let m = 0; m < 11; m++) g.quadraticCurveTo(...P[m], ...mid(P[m], P[(m + 1) % 11])); g.closePath(); fill(c); if (line) ink(line, a, 1); };
  const leaves = (list, now, c, line, leaf, n = 15) => { list.forEach(([x, y, rx, ry], k) => blob(x + Math.sin(now * 0.7 + k) * 0.8, y, rx, ry, k + 3, c, line)); list.forEach(([x, y, rx, ry], k) => { for (let m = 0; m < n; m++) { const q = m * 2.4 + k, d = 0.98 * Math.sqrt((m + 0.6) / n); leaf(x + Math.sin(now * 0.7 + k) * 0.8 + Math.cos(q) * rx * d, y + Math.sin(q) * ry * d, q + k, m); } }); };
  const roots = (w) => { for (const e of [-1, -0.45, 0.4, 1]) { shape([[e * w * 0.5, -4], [e * w * 0.9, 1, e * w * 1.5, 3]]); ink(WOOD, 0.95, 2); } };
  /** 橄榄树：粗短扭着的干，细长的银绿叶，黑橄榄 */
  const oliveT = (x, y, k, now, { fruit = 1, a = 0 } = {}) => at(x, y, a, () => { g.scale(k, k); roots(17); shape([[-17, 0], [-9, -14, -15, -30], [-24, -44, -30, -52], [-24, -56], [-14, -46, -6, -40], [-2, -52, -4, -64], [4, -65], [4, -50, 9, -40], [20, -48, 27, -58], [32, -54], [22, -38, 13, -28], [8, -12, 18, 0]]); g.closePath(); fill('#4b4038'); ink(STONE, 0.9, 1.3); for (const [p, q, u, v] of [[-8, -3, -7, -32], [2, -4, 1, -36], [9, -3, 6, -26]]) { shape([[p, q], [p + 6, (q + v) / 2, u, v]]); ink(STONE, 0.35, 0.9); }
    leaves([[-34, -62, 21, 15], [33, -66, 22, 16], [-14, -82, 23, 16], [17, -88, 22, 16], [0, -66, 20, 13]], now, '#33504e', '176,206,190', (u, v, q, m) => { at(u, v, q, () => { ell(0, 0, 5.4, 1.5); fill(m % 3 ? 'rgba(150,186,168,0.9)' : 'rgba(206,224,210,0.95)'); }); if (fruit && m % 4 === 1) { ell(u, v + 4, 2.6, 3.5); fill('#4a3c66'); ink('200,184,232', 0.95, 0.8); } }); });
  /** 无花果树：宽叶子，水滴形的紫果 */
  const fig = (x, y, h, a = 1, rot = 0) => at(x, y, rot, () => { g.scale(h, h); shape([[0, -8], [-2, -4, -6, 0], [-9, 8, 0, 9], [9, 8, 6, 0], [2, -4, 0, -8]]); g.closePath(); fill(`rgba(122,62,110,${a})`); ink('232,164,206', a, 1 / h); for (const e of [-3, 0, 3]) seg(e * 0.4, -4, e, 6, '232,164,206', 0.4 * a, 0.7 / h); });
  const figLeaf = (u, v, q, z = 1) => at(u, v, q, () => { g.scale(z, z); for (const e of [-0.85, 0, 0.85]) at(0, 0, e, () => { ell(0, -5, 2.7, 6); fill('rgba(96,156,104,0.95)'); ink('186,226,170', 0.55, 0.6); }); });
  const figT = (x, y, k, now, { a = 0 } = {}) => at(x, y, a, () => { g.scale(k, k); roots(13); shape([[-13, 0], [-7, -16, -9, -32], [-26, -44, -40, -48], [-40, -53], [-20, -52, -4, -44], [-4, -60, -8, -70], [-2, -72], [4, -58, 5, -44], [22, -48, 38, -58], [42, -54], [26, -40, 9, -30], [6, -14, 14, 0]]); g.closePath(); fill('#5b5048'); ink('214,206,196', 0.9, 1.2);
    leaves([[-40, -60, 21, 16], [40, -64, 21, 16], [-18, -78, 22, 16], [18, -82, 23, 16], [0, -62, 20, 12]], now, '#234a36', '150,204,150', (u, v, q, m) => { if (m % 2) figLeaf(u, v, q, 0.85); }, 13); for (const [u, v] of [[-46, -48], [-30, -52], [-12, -58], [8, -54], [26, -56], [44, -50], [-22, -70], [16, -72], [34, -72], [-4, -80]]) fig(u, v, 0.62); });
  /** 一串葡萄 */
  const bunch = (x, y, z = 1, a = 1) => at(x, y, 0, () => { g.scale(z, z); for (const [u, v] of [[-4, 0], [0, -1], [4, 0], [-3, 4], [1, 3.6], [5, 4.4], [-1, 8], [3, 8], [1, 12]]) { ell(u, v, 2.6, 2.7); fill(`rgba(120,60,128,${a})`); ink('226,170,236', a, 0.7); } });
  const vineLeaf = (u, v, q, z = 1) => at(u, v, q, () => { g.scale(z, z); shape([[0, 3], [-7, 5, -8, -1], [-5, -2], [-7, -8, -2, -7], [0, -11], [2, -7], [7, -8, 5, -2], [8, -1], [7, 5, 0, 3]]); g.closePath(); fill('#3f7044'); ink('186,226,160', 0.8, 0.7); });
  /** 葡萄树：扭着的老藤，靠一根木桩，枝条往两边爬，挂着果 */
  const vineT = (x, y, k, now, { a = 0 } = {}) => at(x, y, a, () => { g.scale(k, k); seg(4, 2, 7, -58, WOOD, 0.9, 3); roots(8); shape([[-6, 0], [6, -14, -4, -26], [-10, -36, 2, -46], [8, -47], [2, -36, 5, -28], [14, -14, 6, 0]]); g.closePath(); fill('#5a4034'); ink(WOOD, 1, 1.2); const C = [(t) => [5 - t * 62, -46 - Math.sin(t * 5) * 7 + t * 12], (t) => [5 + t * 62, -47 + Math.sin(t * 5.4) * 7 + t * 8]]; for (const f of C) { path(Array.from({ length: 21 }, (_, m) => f(m / 20))); ink('150,112,78', 1, 2.6); }
    C.forEach((f, e) => { for (let m = 0; m < 9; m++) { const [u, v] = f(0.08 + m * 0.113), w = Math.sin(now + m) * 0.05; vineLeaf(u, v - 6 - (m % 2) * 5, m * 0.9 + w, 1.15); if (m % 2 === 0) bunch(u + 4, v + 4, 0.95); else vineLeaf(u + 2, v + 7, 2.6 + m * 0.3 + w, 0.85); } }); });
  /** 荆棘：贴着地的一丛弯枝，全是刺，叶子很少。返回枝条，给火用 */
  const THORN = [[-46, -14], [-36, -30], [-20, -38], [-5, -42], [12, -40], [27, -33], [40, -22], [49, -9], [-28, -20], [20, -22]];
  const bramble = (x, y, k, now, { a = 1, dead = 0 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); THORN.forEach(([u, v], n) => { const f = (t) => { const z = 1 - t; return [2 * z * t * u * 0.35 + t * t * (u + Math.sin(now * 0.8 + n) * 1), 2 * z * t * v * 1.9 + t * t * (v * (n % 2 ? 0.4 : 0.75))]; }, c = dead ? '92,82,88' : '190,164,112'; path(Array.from({ length: 13 }, (_, m) => f(m / 12))); ink(c, 1, 2.1 - n * 0.06); for (let m = 2; m < 12; m++) { const [p, q] = f(m / 12), [p2, q2] = f((m + 0.6) / 12), h = m % 2 ? 1 : -1, d = Math.hypot(p2 - p, q2 - q) || 1; seg(p, q, p - ((q2 - q) / d) * 5.5 * h + (p2 - p) * 0.4, q + ((p2 - p) / d) * 5.5 * h + (q2 - q) * 0.4, c, 1, 1.1); if (!dead && m % 4 === 1) { ell(p, q - 2, 2.4, 1.5, n); fill('rgba(120,156,96,0.95)'); } } }); }));
  /** 香柏树：直而高，枝叶一层层平平地伸出去 */
  const cedar = (x, y, k, now, { burn = 0, seed = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-5, -50, -3, -128], [3, -128], [5, -50, 9, 0]]); g.closePath(); fill('#4a3a34'); ink(WOOD, 1, 1.2); const T = [[-38, 27, -38], [-50, 29, 36], [-66, 27, -32], [-80, 27, 33], [-96, 25, -26], [-108, 23, 25], [-126, 27, 1]].map(([v, w, e], n) => [v + (RND[n + seed * 3 + 8] - 0.5) * 7, w, e]); for (const [v, w, e] of T) { shape([[0, v + 15], [e * 0.4, v + 12, e, v + 3]]); ink('110,82,64', 1, 3); } T.forEach(([v, w, e], n) => { const hot = burn > n / 7, c = hot ? '244,150,80' : '142,204,176'; blob(e, v, w, 8.5, n + 20 + seed, hot ? '#5a3428' : n % 2 ? '#1f4a42' : '#27584c', c, 0.8); for (let m = 0; m < 12; m++) { const u = e - w * 0.85 + (m * w * 1.7) / 11, y = v - 3 + (m % 3) * 2.6; seg(u - 2, y + 1.6, u, y - 2, c, 0.6, 0.8); seg(u + 2, y + 1.6, u, y - 2, c, 0.6, 0.8); } }); });
  /** 一丛火，沿着一段宽铺开 */
  const blaze = (x, y, w, h, now, a = 1, n = 9) => fade(a, () => { haze(x, y - h * 0.4, w * 1.1, h * 1.2, 0.9, '255,160,80'); for (let pass = 0; pass < 3; pass++) for (let m = 0; m < n; m++) { const u = x - w / 2 + ((m + 0.5) * w) / n, q = h * [1, 0.72, 0.42][pass] * (0.62 + 0.5 * RND[m + 90]) * (1 + 0.14 * Math.sin(now * 7 + m * 2.1 + pass)), z = (w / n) * [1, 0.72, 0.42][pass], d = Math.sin(now * 5 + m * 1.7) * z * 0.4; shape([[u - z, y], [u - z * 1.1, y - q * 0.45, u + d, y - q], [u + z * 1.1, y - q * 0.45, u + z, y]]); fill(['rgba(216,96,52,0.85)', 'rgba(244,158,76,0.9)', 'rgba(255,228,150,0.95)'][pass]); } });
  const sparks = (x, y, w, h, now, a = 1, n = 22) => { for (let m = 0; m < n; m++) { const t = (((now * 0.3 + RND[m + 120]) % 1) + 1) % 1; ell(x + (RND[m + 150] - 0.5) * w + Math.sin(t * 6 + m) * 6, y - t * h, 1.4, 1.4); fill(`rgba(255,190,110,${a * Math.sin(Math.PI * t)})`); } };
  /** 大块粗石砌的墙面 */
  const masonry = (x, y, w, h, c = '#3d4664', line = STONE, a = 0.9, unit = 11, seed = 0) => { box(x, y, w, h, c, line, a, 1.3); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let v = 0, r = 0; v < h; v += unit * 0.72, r++) for (let u = -unit * RND[r + seed + 5], n = 0; u < w; n++) { const q = unit * (0.8 + RND[(r * 17 + n + seed) % 1500] * 0.8); g.beginPath(); g.roundRect(x + u + 0.5, y + v + 0.4, q - 1, unit * 0.72 - 0.8, unit * 0.24); ink(line, 0.32 * a, 0.7); if (RND[(r * 31 + n + seed) % 1500] > 0.6) fill('rgba(222,204,170,0.07)'); u += q; } g.restore(); };
  /** 石塔：厚墙，越往上略收，平顶。底边中间在 (x, y)，k=1 高 130。door 门关上几成，lit 里面的光，roof 顶上站人的地方在 y-130 */
  const tower = (x, y, k, { door = 1, lit = 1, w = 74, h = 130, seed = 0, dark = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); if (lit) haze(0, -h * 0.4, w * 1.4, h * 0.8, 0.3 * lit); g.save(); path([[-w / 2 - 5, 0], [-w / 2, -h], [w / 2, -h], [w / 2 + 5, 0]]); g.closePath(); fill('#39425f'); g.clip(); masonry(-w / 2 - 5, -h, w + 10, h, null, STONE, 0.9, 14, seed); g.restore(); path([[-w / 2 - 5, 0], [-w / 2, -h], [w / 2, -h], [w / 2 + 5, 0]]); g.closePath(); ink(STONE, 1, 1.6); box(-w / 2 - 3, -h - 6, w + 6, 7, '#4a5170', STONE, 1, 1.4);
    for (const [u, v] of [[-w * 0.2, -h * 0.8], [w * 0.24, -h * 0.58]]) box(u - 2, v, 4, 10, lit > 0.05 ? `rgba(230,176,104,${lit * 0.8})` : '#0a1022', STONE, 0.6, 0.8); const q = g.createLinearGradient(0, -34, 0, 0); q.addColorStop(0, `rgba(196,140,76,${lit})`); q.addColorStop(1, `rgba(255,226,158,${lit})`); box(-13, -34, 26, 34, '#0a1022'); box(-13, -34, 26, 34, q); if (door > 0.02) { box(-13, -34, 26 * door, 34, '#5c4028', WOOD, 1, 1.2); for (const u of [0.27, 0.52, 0.76]) seg(-13 + 26 * door * u, -33, -13 + 26 * door * u, -1, WOOD, 0.55, 1); } box(-19, -41, 38, 7, '#59607c', STONE, 1, 1.2); if (dark) { path([[-w / 2 - 5, 0], [-w / 2, -h], [w / 2, -h], [w / 2 + 5, 0]]); g.closePath(); fill(`rgba(10,8,14,${dark})`); } });
  /** 山地的石城：厚石墙，两座方塔夹着城门，里面一层层平顶屋。城门脚下中间在 (x, y)，k=1 宽 300。ruin 拆毁了几成 */
  const burg = (x, y, k, now, { lit = 0.7, gate = 1, ruin = 0, seed = 0, keep = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -50, 180, 80, 0.35 * lit * (1 - ruin)); shape([[-172, 6], [-150, -6, -128, -16], [128, -16], [150, -6, 172, 6]]); g.closePath(); fill('#1c2542'); ink(STONE, 0.5, 1);
    if (keep && ruin < 0.5) tower(64, -20, 0.62, { door: 1, lit: lit * 0.9 });
    for (let n = 0; n < 20; n++) { const a = RND[n + 200 + seed * 9], b = RND[n + 240 + seed * 7], back = n < 10, q = -108 + (n % 10) * 24 + a * 8, full = (back ? 58 : 40) + b * 18 - Math.abs(q) * 0.08, h = lerp(full, 8 + b * 16, ruin), w = 20 + a * 9, on = RND[n + 280 + seed * 5] < lit * 0.6 * (1 - ruin); if (keep && back && q > 30 && q < 100) continue; if (ruin > 0.4) { path([[q - w / 2, -16], [q - w / 2, -16 - h], [q - w / 6, -16 - h], [q - w / 6, -10 - h], [q + w / 5, -10 - h], [q + w / 5, -20 - h * 0.6], [q + w / 2, -20 - h * 0.6], [q + w / 2, -16]]); g.closePath(); fill('#262d48'); ink(PALE, 0.6, 0.9); } else { box(q - w / 2, -16 - h, w, h, back ? '#232e50' : '#2c395e', PALE, 0.6, 0.9); seg(q - w / 2 - 2, -16 - h, q + w / 2 + 2, -16 - h, STONE, 0.95, 1.7); if (n % 2 || on) box(q - 2 + a * 6 - 3, -8 - h, 4, 5, on ? `rgba(255,206,122,${0.85 + 0.12 * Math.sin(now * 1.4 + a * 20)})` : '#0a1022'); } }
    if (ruin < 0.4) { masonry(-124, -38, 248, 38, '#39425f', STONE, 0.95, 12, seed); for (const e of [-124, 124]) masonry(e - 13, -48, 26, 48, '#414b6c', STONE, 1, 12, 40 + seed); for (const e of [-29, 29]) masonry(e - 13, -58, 26, 60, '#46506e', STONE, 1, 12, 80 + e); box(-16, -36, 32, 38, '#0a1022'); const q = g.createLinearGradient(0, -36, 0, 2); q.addColorStop(0, `rgba(196,140,76,${gate})`); q.addColorStop(1, `rgba(255,226,158,${gate})`); box(-16, -36, 32, 38, q); box(-18, -43, 36, 7, '#7a5a34', WOOD, 1, 1.2); }
    else { for (const [a, w, h] of [[-124, 58, 26], [-60, 34, 14], [34, 40, 20], [82, 46, 12]]) masonry(a, -h, w, h, '#343c58', STONE, 0.8, 12, seed); for (let n = 0; n < 46; n++) { const u = -146 + RND[n + 320] * 292, v = -3 + RND[n + 370] * 13, r = 3 + RND[n + 420] * 5; blob(u, v, r, r * 0.7, n, '#3d4664', STONE, 0.7); } }
  });
  /** 上磨石：玄武岩，长圆，底面磨平 */
  const mill = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); shape([[-22, 5], [-26, -8, -13, -12], [0, -15, 14, -12], [26, -8, 22, 5], [10, 8, 0, 8], [-12, 8, -22, 5]]); g.closePath(); fill('#565c70'); ink('214,218,232', 1, 1.5); for (const [u, v] of [[-13, -5], [-5, -9], [4, -5], [12, -7], [-8, 0], [9, 1], [0, -1], [17, -2]]) { ell(u, v, 1.5, 1.1); fill('#2c3044'); } seg(-20, 5, 20, 5, '214,218,232', 0.5, 0.9); });
  /** 斧头：木柄，一片铁刃 */
  const axe = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); seg(0, 8, 0, -30, '110,78,48', 1, 4); seg(0, 8, 0, -30, WOOD, 1, 1.4); shape([[-4, -31], [-4, -22], [8, -21], [19, -15], [22, -27, 18, -37], [8, -31, -4, -31]]); g.closePath(); fill('#5a6886'); ink(IRON, 1, 1.3); });
  /** 带叶的一根大树枝，根在 (x, y)，朝 a */
  const bough = (x, y, k, a = 0, now = 0) => at(x, y, a, () => { g.scale(k, k); seg(0, 4, 0, -46, '96,70,48', 1, 3.4); seg(0, 4, 0, -46, WOOD, 0.9, 1); for (let n = 0; n < 6; n++) for (const e of [-1, 1]) { const v = -12 - n * 6.4, w = 17 - n * 1.6; seg(0, v, e * w, v - 9, WOOD, 0.9, 1.1); for (const t of [0.35, 0.65, 1]) { ell(e * w * t, v - 9 * t + Math.sin(now + n) * 0.5, 4.4, 2.3, e * -0.6); fill(n % 2 ? '#3f7a58' : '#2f6450'); ink('166,220,180', 0.7, 0.6); } } });
  /** 火把：木棍头上一把火 */
  const torch = (x, y, k, now, a = 0) => at(x, y, a, () => { g.scale(k, k); seg(0, 0, 0, -26, WOOD, 1, 3); shape([[-3, -26], [-4, -32, 0, -34], [4, -32, 3, -26]]); g.closePath(); fill('#6a4a2e'); S.fire(0, -30, 0.52, now); });
  /** 碎银：大小不一的一小块 */
  const silver = (x, y, z, n, a = 1) => { at(x, y, (RND[n + 30] - 0.5) * 1.6, () => { g.scale(z, z); path([[-0.95, -0.3], [-0.3, -0.85], [0.7, -0.7], [1.05, 0.1], [0.5, 0.75], [-0.7, 0.65]]); g.closePath(); fill(`rgba(168,182,210,${a})`); ink('250,252,255', a, 0.2); seg(-0.4, 0.1, 0.4, -0.25, '250,252,255', 0.8 * a, 0.16); }); };
  const donkey = (x, y, k, t, { dir = 1, pack = 0, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); for (const [u, p] of [[-15, 0], [-11, 1], [11, 2.7], [15, 3.4]]) { const w = Math.sin(t + p) * 5; path([[u, -20], [u + w * 0.4, -10], [u + w, 0]]); ink('176,164,168', 1, 3); } shape([[-19, -30], [-6, -34, 10, -31], [18, -36, 21, -44], [23, -50, 28, -49], [38, -42, 38, -37], [34, -34, 29, -36], [25, -28, 20, -20], [0, -15, -16, -19], [-24, -24, -19, -30]]); g.closePath(); fill('#4c4658'); ink('206,196,204', 1, 1.3); for (const e of [0, 4]) { shape([[23 + e, -48], [19 + e, -58, 22 + e, -62], [27 + e, -57, 26 + e, -48]]); g.closePath(); fill('#4c4658'); ink('206,196,204', 1, 1.1); } ell(30, -44, 1.2, 1.2); fill(`rgba(${GOLD},1)`); shape([[-19, -28], [-26, -22, -25, -12]]); ink('206,196,204', 1, 1.5); shape([[21, -46], [14, -42, 11, -32]]); ink('90,82,98', 1, 2.4); if (pack) { for (const e of [-6, 6]) K.bale(e, -28, 13, 13, 0.95); } }));
  /** 地上一层：远山、近地 */
  const scene = (d, gy = 196) => { S.day(d); S.land(gy); };
  const glow = (x, y, now, a = 1, w = 1) => { haze(x, y, 170 * w, 110 * w, 1.1 * a); haze(x, y, 80 * w, 60 * w, 0.7 * a); S.motes(x, y, 8 * w, 110 * w, 0, TAU, now, a, { n: 34, flow: 0.05 }); }; // 耶和华：没有轮廓的金光加散点
  const step = (P, t, c, r, now, k = 1) => { S.prints(P, t, c, k, 0.06); const [x, y] = P(cl(t)); one(x, y - r * 0.7, c, r, 1, now); return [x, y - r * 0.7]; };
  return { ...S, dawn: K.dawn, sky: K.sky, abim, axe, bough, blaze, blob, bramble, bunch, burg, cedar, donkey, dot, fig, figLeaf, figT, glow, gone, group, masonry, mill, oliveT, scene, silver, sparks, spots, step, torch, tower, vineLeaf, vineT, words, jar };
}

export const BEATS = [
  { at: '见他母亲的兄弟们，和外祖父家全族的人', set: 'come', dur: 6.5, p: {} },
  { at: '七十个儿子全都来管你们好', set: 'which', dur: 7, p: {} },
  { at: '雇了一些无所事事、肆无忌惮的人', set: 'silver', dur: 7, p: {} },
  { at: '他到了俄弗拉，他父亲的家', set: 'stone', dur: 7, p: {} },
  { at: '因为他躲了起来', set: 'hide', dur: 6.5, p: {} },
  { at: '在示剑那棵立着柱子的橡树旁', set: 'king', dur: 7, p: {} },
  { at: '他就去站在基利心山', set: 'gerizim', dur: 6.5, p: {} },
  { at: '有一回，树木出去', set: 'trees', dur: 7, p: {} },
  { at: '难道我要丢下我的油', set: 'olive', dur: 7, p: {} },
  { at: '难道我要丢下我的甜味', set: 'fig', dur: 7, p: {} },
  { at: '难道我要丢下我的新酒', set: 'vine', dur: 7, p: {} },
  { at: '在我的荫下投靠吧', set: 'bramble', dur: 7, p: {} },
  { at: '烧掉黎巴嫩的香柏树', set: 'cedars', dur: 7, p: {} },
  { at: '把你们从米甸人手里救了出来', set: 'midian', dur: 7, p: {} },
  { at: '愿火从亚比米勒出来', set: 'fires', dur: 7, p: {} },
  { at: '一路躲到比珥', set: 'beer', dur: 6.5, p: {} },
  { at: '派了一个恶灵', set: 'spirit', dur: 7, p: {} },
  { at: '凡是从那里经过的人，他们都抢', set: 'rob', dur: 7, p: {} },
  { at: '摘了葡萄，踩出汁来', set: 'press', dur: 7, p: {} },
  { at: '我就除掉亚比米勒', set: 'feast', dur: 7, p: {} },
  { at: '他暗中派人去见亚比米勒', set: 'zebul', dur: 7, p: {} },
  { at: '分成四队，埋伏在示剑旁边', set: 'four', dur: 7, p: {} },
  { at: '你看见的是山的影子', set: 'shadow', dur: 7, p: {} },
  { at: '倒下被杀的人很多，一直到城门口', set: 'rout', dur: 7, p: {} },
  { at: '在上面撒了盐', set: 'salt', dur: 7, p: {} },
  { at: '砍下一根树枝，扛在肩上', set: 'boughs', dur: 7, p: {} },
  { at: '把树枝堆在堡垒上', set: 'burn', dur: 7.5, p: {} },
  { at: '把门关上，上了塔顶', set: 'thebez', dur: 7, p: {} },
  { at: '有一个妇人把一块上磨石', set: 'mill', dur: 6.5, p: {} },
  { at: '免得人说我', set: 'sword', dur: 6.5, p: {} },
  { at: '就各回自己的地方去了', set: 'end', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = canaan(K), { abim, axe, blade, blaze, blob, bough, bowl, bramble, bunch, burg, cedar, circlet, curve, dark, day, donkey, dot, fade, fig, figT, fire, gone, group, haze, hall, hill, house, jon, land, mat, mill, motes, oak, oliveT, one, prints, road, room, scene, shape, silver, smoke, sparks, spots, step, tent, torch, tower, tufts, vineT, words, box, quad } = S;
  /** 两座山夹着示剑：左基利心，右以巴路 */
  const valley = (d, gy = 204) => { sky(1 - d * 0.6); S.dawn(d); land(176, 0.7); hill(40, 92, 190, gy, '#1e2b50'); hill(362, 100, 180, gy, '#1a2648'); S.ground(gy, '#172241'); };
  /** 大石头：平顶 */
  const slab = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); path([[-104, 9], [-86, 1], [-78, -6], [-58, -9], [-50, -17], [-22, -19], [8, -22], [40, -20], [54, -13], [74, -11], [82, -3], [106, 8], [60, 13], [-40, 14]]); g.closePath(); fill('#3c4462'); ink(STONE, 0.9, 1.4); path([[-50, -17], [-36, -11], [14, -10], [54, -13]]); ink(STONE, 0.45, 1); for (const P of [[[-58, -9], [-44, 0], [-48, 11]], [[-12, -10], [-6, 1], [-14, 12]], [[36, -11], [42, 0], [34, 11]], [[74, -11], [68, 0], [74, 9]]]) { path(P); ink(STONE, 0.35, 1); } });
  /** 立着的石柱：没有凿过的一块长石 */
  const pillar = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); path([[-16, 0], [-15, -30], [-10, -62], [5, -54], [11, -36], [12, -14], [16, 0]]); g.closePath(); fill('#4a5170'); ink(STONE, 1, 1.4); path([[-9, -62], [-1, -38], [-5, -18], [2, 0]]); ink(STONE, 0.45, 1); seg(-1, -38, 11, -36, STONE, 0.4, 1); });
  /** 走来走去的几棵树，围在后面 */
  const crowdTrees = (x, y, now, dx = 0, sway = 0, a = 1) => fade(a, () => { const T = [[-60, -16, 0.5, 0], [-18, -22, 0.46, 1], [28, -18, 0.5, 2], [-86, 2, 0.6, 1], [-34, 4, 0.62, 2], [14, 6, 0.6, 0]]; T.forEach(([u, v, k, m], n) => { const b = Math.abs(Math.sin(now * 2.6 + n * 1.3)) * 3 * sway; at(x + dx + u, y + v - b, Math.sin(now * 2.6 + n) * 0.05 * sway, () => { if (m === 0) oak(0, 0, k, now); else if (m === 1) K.palm(0, 0, 90 * k, 0.95); else cedar(0, 0, k * 0.72, now, { seed: n }); }); }); });
  return {
    come({ now, s }) {
      scene(0.35, 186); hill(352, 92, 150, 200, '#1e2b50'); hill(560, 104, 170, 200, '#1a2648'); burg(300, 206, 0.72, now, { lit: 0.8, keep: 1 }); tufts(214, 60, now, 40);
      const P = curve([-60, 262], [60, 268], [160, 246], [262, 220]); road(P, 22, 12); const t = ramp(s, 0.3, 5.4); for (const [x, y] of spots(306, 226, 38, 9, 12, 2)) dot(x, y, 3.6, SAND); const [x, y] = step((q) => P(q * 0.94), t, ABIM, 8, now, 1.2); if (t > 0.9) words(x + 8, y - 4, 306, 220, now, ABIM, (t - 0.9) * 10, 8, 6);
    },
    which({ now, s }) {
      sky(0.8); land(190, 0.7); hill(82, 148, 130, 210, '#22305a'); hill(322, 148, 104, 210, '#22305a'); S.ground(210, '#172241'); const a = ramp(s, 0.2, 1.6), b = ramp(s, 2.4, 3.8), lean = ramp(s, 4, 6.2);
      spots(82, 124, 76, 30, 70, 1).forEach(([x, y], n) => dot(x, y, 3.3, LAMP, cl(a * 3 - (n % 7) * 0.3))); if (b > 0) { haze(322, 124, 90, 70, b, ABIM); one(322, 128, ABIM, 11 * b, 1, now); }
      spots(200, 246, 66, 15, 30, 5).forEach(([x, y]) => dot(x + lean * 62, y - lean * 6, 3.6, SAND)); words(322, 142, 262, 236, now, ABIM, b * 0.9, 10, 10);
    },
    silver({ now, s }) {
      room(now, { FY: 200 }); for (const x of [58, 342]) { box(x - 8, 38, 16, 162, '#6a4a30', WOOD, 1, 1.4); blob(x, 200, 17, 6, 4, '#6a6470', STONE, 1); } S.lamp(200, 104, now, 1, 1.2);
      box(150, 174, 100, 9, '#6a4a30', WOOD, 1, 1.3); for (const x of [158, 236]) box(x, 183, 8, 28, '#5c4028', WOOD, 1, 1); const M = spots(236, 244, 130, 13, 14, 3); abim(96, 226, 10, now, { king: 0 });
      for (let n = 0; n < 34; n++) { const u = 168 + RND[n + 30] * 64, v = 171 - RND[n + 80] * (14 - Math.abs(u - 200) * 0.36); const m = n % 14, t = n < 28 ? ramp(s, 0.8 + m * 0.3, 2 + m * 0.3) : 0; const [x, y] = M[m]; silver(lerp(u, x + 9, t), lerp(v, y + 4, t) - Math.sin(Math.PI * t) * 34, lerp(4.6, 6.4, t), n); }
      M.forEach(([x, y], m) => { const q = ramp(s, 1.8 + m * 0.3, 2.4 + m * 0.3); dot(x, y - q * 3, lerp(4.4, 5.8, q), q > 0.5 ? BAND : '150,140,166', lerp(0.55, 1, q)); }); // 拿了银子就跟着他
    },
    stone({ now, s }) {
      sky(0.7); land(178); house(330, 192, 0.8, now, { lit: 1 - ramp(s, 2, 6) * 0.9 }); for (const x of [40, 86]) K.palm(x, 190, 40, 0.7); haze(196, 214, 120, 40, 0.5 * (1 - ramp(s, 1, 6))); slab(200, 222, 1.35);
      spots(200, 236, 150, 26, 70, 4).sort((a, b) => a[1] - b[1]).forEach(([x, y], n) => { const k = 1 - ramp(s, 1 + (n * 37 % 70) * 0.065, 1.5 + (n * 37 % 70) * 0.065); const Y = y + 22; if (k > 0.02) dot(x, Y, 3.4, LAMP, k); if (k < 0.98) gone(x, Y, 3.2, PALE, (1 - k) * 0.9); }); abim(200, 184, 9, now, { king: 0 }); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) dot(200 + e * (24 + n * 10), 193 + (n % 2) * 4 + n, 3.8, BAND);
    },
    hide({ now, s }) {
      room(now, { FY: 206, door: 318, open: 0.22 }); const t = cl(s / 6); for (let n = 0; n < 9; n++) { const x = 372 - t * 210 + n * 17; if (x > 297 && x < 340) dot(x, 190 - (n % 2) * 9, n ? 4.6 : 7, n ? BAND : ABIM); } haze(318, 180, 70, 70, 0.9 * Math.sin(Math.PI * cl(t * 1.1)), ABIM);
      { const q = g.createLinearGradient(130, 0, 300, 0); q.addColorStop(0, 'rgba(6,9,22,0.5)'); q.addColorStop(1, 'rgba(6,9,22,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } haze(112, 204, 60, 44, 0.8, JOTHAM); one(112, 206, JOTHAM, lerp(8, 5.4, t), 1, now); for (const [x, y, h] of [[62, 222, 66], [94, 236, 58], [142, 232, 72], [178, 226, 50]]) jar(x, y, h); // 躲在大缸后面，只漏出一点光
    },
    king({ now, s }) {
      scene(0.4, 190); burg(352, 196, 0.44, now, { lit: 0.7, keep: 1 }); oak(168, 226, 1.42, now); pillar(232, 228, 1); const t = ramp(s, 1, 5); spots(196, 250, 172, 17, 44, 6).filter(([x]) => Math.abs(x - 200) > 22).forEach(([x, y]) => dot(lerp(x + (x - 200) * 0.5, x, ramp(s, 0, 3)), y, 3.6, SAND)); haze(200, 236, 60, 44, t, GOLD); abim(200, 240, 11, now, { king: ramp(s, 4.6, 5.4) }); if (t < 0.98) circlet(200, lerp(130, 238, t), 1.2, 1 - ramp(s, 4.6, 5.2));
    },
    gerizim({ now, s }) {
      sky(0.8); S.dawn(0.25); land(196, 0.7); hill(352, 118, 150, 214, '#1a2648'); shape([[L, 214], [-60, 130, 20, 84], [70, 58, 118, 74], [176, 110, 214, 214]]); g.closePath(); fill('#22305a'); ink(PALE, 0.8, 1.2); for (let n = 0; n < 7; n++) { shape([[40 + n * 20, 88 + Math.abs(n - 3) * 8], [30 + n * 22, 140, 26 + n * 27, 206]]); ink(PALE, 0.18, 0.8); } S.ground(214, '#172241'); burg(296, 232, 0.62, now, { lit: 0.8, keep: 1 }); spots(286, 250, 74, 10, 24, 1).forEach(([x, y]) => dot(x, y, 3, SAND));
      const t = ramp(s, 0, 2.6), y = lerp(110, 62, t), x = lerp(44, 92, t); haze(x, y, 70, 60, 0.8 * t, JOTHAM); one(x, y, JOTHAM, 8.5, 1, now); const k = ramp(s, 2.4, 4); words(x + 8, y + 6, 282, 236, now, JOTHAM, k, 22, 22);
    },
    trees({ now, s }) {
      scene(0.45, 196); tufts(210, 70, now, 60); const t = ramp(s, 0.2, 5.8); oliveT(306, 232, 1.05, now); const x = lerp(-60, 150, t); for (let n = 0; n < 16; n++) { const q = x - 40 - n * 17; ell(q, 244 + (n % 3) * 6, 4, 1.7); fill('rgba(170,140,104,0.6)'); } crowdTrees(x, 236, now, 0, 1 - ramp(s, 5.4, 6.2)); words(196, 190, 268, 180, now, '176,224,180', ramp(s, 5, 6), 8, 8);
    },
    olive({ now, s }) {
      scene(0.45, 196); tufts(210, 70, now, 50); const t = ramp(s, 3.4, 6.2); crowdTrees(66, 212, now, -t * 130, t, 1 - 0.4 * t); haze(230, 140, 170, 120, 0.6); oliveT(214, 226, 1.62, now); const k = ramp(s, 0.6, 3.6);
      for (let n = 0; n < 5; n++) { const q = (((now * 0.5 + n / 5) % 1) + 1) % 1; ell(318, lerp(150, 206, q * q), 2, 3.4); fill(`rgba(246,206,110,${k})`); } jar(318, 246, 42); S.lamp(366, 238, now, 0.3 + 0.7 * k, 1.5); haze(330, 210, 70, 60, k);
    },
    fig({ now, s }) {
      scene(0.45, 196); tufts(210, 70, now, 50); const t = ramp(s, 3.4, 6.2); crowdTrees(330, 212, now, t * 150, t, 1 - 0.4 * t); haze(160, 140, 170, 120, 0.5, '240,180,210'); figT(170, 228, 1.7, now); shape([[34, 228], [40, 250, 48, 251], [94, 251], [102, 250, 108, 228]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.3); for (let n = 1; n < 4; n++) seg(36 + n * 2, 228 + n * 6, 106 - n * 2, 228 + n * 6, '236,190,130', 0.45, 0.9);
      const k = ramp(s, 0.5, 3.4); for (let n = 0; n < 9; n++) { const q = cl(k * 9 - n), x = 42 + (n % 5) * 14 + (n > 4 ? 7 : 0), y = n > 4 ? 213 : 222; if (q > 0) fig(x, lerp(150, y, q * q), 1); }
    },
    vine({ now, s }) {
      scene(0.45, 196); tufts(210, 70, now, 50); const t = ramp(s, 3.4, 6.2); crowdTrees(56, 212, now, -t * 130, t, 1 - 0.4 * t); haze(230, 170, 160, 100, 0.5, '220,150,220'); vineT(220, 234, 1.72, now); const k = ramp(s, 0.6, 3.6); for (let n = 0; n < 5; n++) { const q = (((now * 0.6 + n / 5) % 1) + 1) % 1; ell(346, lerp(178, 232, q * q), 2, 3.6); fill(`rgba(206,90,140,${k})`); } S.skin(346, 180, 1.1, 0.3); shape([[318, 234], [324, 254, 338, 255], [354, 255], [368, 254, 374, 234]]); g.closePath(); fill('#7a5236'); ink('240,196,140', 1, 1.3); ell(346, 234, 28, 5); fill('#4a3226'); ink('240,196,140', 1, 1.2); ell(346, 234.5, 25 * k, 4 * k); fill('#a83c66');
    },
    bramble({ now, s }) {
      scene(0.3, 200); tufts(214, 60, now, 40); const t = ramp(s, 1.6, 5.6), T = [[70, 226, 0.95, 0], [122, 218, 0.8, 1], [282, 218, 0.8, 2], [336, 228, 0.95, 0]]; T.forEach(([x, y, k, m]) => { const e = x < 200 ? 1 : -1; at(x + e * t * 16, y, e * t * 0.5, () => { if (m === 0) oak(0, 0, k, now); else if (m === 1) K.palm(0, 0, 96 * k, 0.95); else cedar(0, 0, k * 0.8, now); }); });
      ell(202, 250, 34, 5); fill('rgba(4,7,18,0.75)'); haze(200, 236, 70, 40, 0.6, '244,160,90'); bramble(200, 250, 1.05, now); // 大树都弯下来，挤那么一小块荫
    },
    cedars({ now, s }) {
      sky(0.8); land(176, 0.8); shape([[60, 206], [140, 120, 200, 108], [250, 66, 300, 84], [350, 60, 420, 92], [600, 60, R, 110], [R, 206]]); g.closePath(); fill('#26355e'); ink(LAMP, 0.7, 1.1); shape([[236, 84], [262, 74, 300, 84], [336, 66, 370, 78], [340, 90, 318, 86], [292, 100, 262, 90], [236, 84]]); g.closePath(); fill('rgba(226,234,252,0.7)'); S.ground(206, '#1c2544'); const t = ramp(s, 0.8, 5.8);
      [[214, 212, 0.72], [270, 220, 0.86], [330, 214, 0.8], [382, 224, 0.95], [452, 216, 0.9], [540, 222, 1], [640, 216, 0.9]].forEach(([x, y, k], n) => { const q = cl(t * 5 - n); cedar(x, y, k, now, { burn: q, seed: n * 3 }); if (q > 0) blaze(x, y - 6, 60 * k, 110 * k * q, now, 0.8 * q, 6); });
      bramble(70, 246, 1, now, {}); blaze(70, 244, 74, 44, now, ramp(s, 0.2, 1.2), 8); for (let n = 0; n < 9; n++) { const q = cl(t * 7 - n * 0.4), x = 100 + n * 14; blaze(x, 244 - n * 3.6, 18, 26 + (n % 3) * 6, now + n, q, 3); } sparks(230, 200, 280, 170, now, t, 40);
    },
    midian({ now, s }) {
      sky(1); land(188); const b = ramp(s, 1.6, 3.4), t = ramp(s, 2.6, 6.6); for (let n = 0; n < 4; n++) S.booth(98 + n * 68, 198 + (n % 2) * 5, 0.85, 0.35, FOE); spots(206, 212, 130, 12, 46, 3).forEach(([x, y], n) => { const e = RND[n + 10] > 0.35 ? 1 : -1; dot(x + e * t * (170 + n * 3), y - t * 8, 3.6, FOE); });
      for (let n = -5; n < 11; n++) { const x = 40 + n * 82 - (n > 1 ? 0 : 0), y = 262 + (n & 1) * 8, k = cl(b * 3 - (((n % 3) + 3) % 3) * 0.6); if (k < 0.4) { haze(x, y - 40, 30, 24, 0.5, '255,180,100'); jar(x, y + 8, 62); } else { haze(x, y - 38, 60, 50, 0.6 * k, '255,180,100'); torch(x, y + 6, 1.45, now + n, (n % 2 ? 1 : -1) * 0.12); for (const [u, v, r] of [[-13, 9, 0.1], [9, 11, -0.1], [18, 8, 0.2]]) at(x + u * k, y + v, r, () => { path([[-6, 3], [-4, -2], [1, -4], [6, 0], [4, 3]]); g.closePath(); fill('#7a5040'); ink('214,160,120', 0.8, 0.8); }); } }
      haze(163, 258, 60, 40, 0.9); one(163, 258, GOLD, 8.5, 1, now); // 基甸：破开的瓶子里露出火把，米甸人四散
    },
    fires({ now, s }) {
      sky(0.7); land(186); burg(316, 214, 0.62, now, { lit: 0.8, keep: 1 }); spots(314, 232, 60, 9, 20, 2).forEach(([x, y]) => dot(x, y, 3.2, SAND)); abim(66, 222, 12, now); const t = ramp(s, 0.6, 5.8), q = ramp(s, 0.6, 1.6); // 两边的火各往对面烧
      for (let n = 0; n < 8; n++) { const k = cl(t * 9 - n); blaze(88 + n * 15, 240 + (n % 2) * 3, 22, 30 + (n % 3) * 9, now + n, k, 3); blaze(294 - n * 14, 252 - (n % 2) * 3, 22, 28 + (n % 3) * 8, now + n * 2, k, 3); } haze(66, 222, 60, 60, q, '255,150,80'); sparks(190, 230, 220, 130, now, t, 34);
    },
    beer({ now, s }) {
      sky(1); land(188); moon(318, 62, 0.95); burg(-6, 200, 0.4, now, { lit: 0.6 }); house(332, 214, 0.62, now, { lit: 0.8 }); house(392, 208, 0.5, now, { lit: 0.6 }); const P = curve([26, 214], [90, 268], [190, 270], [266, 238]); road(P, 9, 16); tufts(214, 64, now, 40); blob(296, 242, 22, 8, 9, '#4a5170', STONE, 1); blob(296, 239, 13, 4, 8, '#0a1022', STONE, 0.9); for (let n = 0; n < 10; n++) { const q = (n / 10) * TAU; blob(296 + Math.cos(q) * 20, 242 + Math.sin(q) * 7, 5.4, 4, n, '#59607c', STONE, 0.95); }
      const [x, y] = step(P, ramp(s, 0, 5.6), JOTHAM, 7.5, now, 1.2); haze(x, y, 40, 34, 0.5, JOTHAM);
    },
    spirit({ now, s }) {
      sky(0.6); land(190); burg(338, 204, 0.55, now, { lit: 0.7, keep: 1 }); const t = ramp(s, 1.2, 5.4); haze(200, -20, 130, 70, 1 - t * 0.6); // 从上面放下来的一团灰红
      const X = lerp(150, 104, t); abim(X, 236, 11, now); spots(262, 242, 56, 13, 26, 4).forEach(([x, y]) => dot(x + t * 34, y, 3.7, SAND)); for (let n = 0; n < 120; n++) { const u = n / 120, v = RND[n + 600], y = lerp(-20, 262, u), q = cl(t * 2.2 - u * 1.2); haze(200 + (v - 0.5) * lerp(34, 62, u) + Math.sin(now * 0.8 + u * 9) * 9, y, 27, 30, 0.34 * q, n % 3 ? '168,72,84' : '96,60,96'); }
      for (let n = 0; n < 26; n++) { const u = RND[n + 700]; ell(200 + Math.sin(now * 0.8 + n * 2) * (14 + u * 18), lerp(0, 256, (((now * 0.1 + u) % 1) + 1) % 1), 1.5, 1.5); fill(`rgba(232,120,104,${0.8 * t})`); }
    },
    rob({ now, s }) {
      scene(0.3, 200); hill(74, 84, 150, 226, '#22305a'); hill(330, 96, 150, 226, '#22305a'); const P = curve([-60, 258], [110, 246], [260, 262], [470, 244]); road(P, 24, 22); const t = ramp(s, 0, 1.8), h = ramp(s, 1.4, 3.3), back = ramp(s, 4.8, 6.6); const x = lerp(20, 196, t); donkey(x, 254, 1.05, t < 1 ? now * 7 : 0, { pack: h < 0.7 ? 1 : 0 }); for (const d of [-34, 44]) dot(x + d * (1 + h * 0.4), 250, 4.6, LAMP, 1 - h * 0.45);
      const D = spots(0, 0, 26, 8, 9, 1); for (const [cx, cy, e] of [[74, 88, -1], [330, 100, 1]]) D.forEach(([u, v], n) => { const q = cl(h * 1.3 - n * 0.03) * (1 - back * 0.8); dot(lerp(cx + u, 200 + e * (16 + n * 5), q), lerp(cy - 4 + v * 0.4, 238 + v, q), 3.7, SAND); }); if (h > 0.7) for (const [e, cx, cy] of [[-1, 96, 98], [1, 306, 108]]) K.bale(lerp(200 + e * 14, cx, back), lerp(242, cy, back), 13, 13, 1);
    },
    press({ now, s }) {
      scene(0.5, 180); burg(66, 186, 0.36, now, { lit: 0.5 }); for (const [x, y, k] of [[20, 214, 0.6], [324, 206, 0.6], [386, 214, 0.66], [-60, 214, 0.7], [470, 214, 0.7]]) vineT(x, y, k, now); const k = ramp(s, 0.8, 6);
      shape([[84, 222], [102, 206, 188, 205], [268, 206, 284, 222], [270, 240, 184, 241], [98, 240, 84, 222]]); g.closePath(); fill('#4a5170'); ink(STONE, 1, 1.6); shape([[98, 222], [114, 211, 188, 211], [256, 212, 270, 222], [256, 234, 184, 234], [112, 234, 98, 222]]); g.closePath(); fill('#5a2a4c'); ink(STONE, 0.7, 1); for (let n = 0; n < 15; n++) { const x = 116 + (n * 61) % 140, y = 215 + (n * 37) % 14; if (n / 15 > k * 0.8) bunch(x, y - 4, 0.8); }
      for (let n = 0; n < 9; n++) { const x = 118 + n * 17, y = 208 + (n % 3) * 7 - Math.abs(Math.sin(now * 3.4 + n * 1.1)) * 9; dot(x, y, 4.6, n === 4 ? GAAL : SAND); } // 酒榨：石头上凿出来的两个池子
      shape([[282, 228], [300, 236, 306, 250]]); ink('190,74,120', k, 5); shape([[288, 252], [292, 244, 324, 244], [360, 246, 362, 254], [350, 266, 324, 266], [290, 264, 288, 252]]); g.closePath(); fill('#4a5170'); ink(STONE, 1, 1.5); ell(325, 254, 29 * k, 7 * k); fill('#a83c66');
    },
    feast({ now, s }) {
      hall(now, { day: 0.3, seat: 0 }); mat(196, 256, 126); for (const [x, y] of [[132, 240], [252, 244], [196, 250]]) bowl(x, y, 0.95); jar(92, 250, 34); jar(302, 252, 30); [[112, 226], [160, 222], [238, 224], [282, 230], [80, 236], [310, 238], [60, 246], [338, 250]].forEach(([x, y], n) => dot(x, y - Math.abs(Math.sin(now * 2 + n)) * 2, 5, SAND)); one(198, 216, GAAL, 10, 1, now); const t = ramp(s, 2.6, 5.8);
      fade(0.75 * ramp(s, 0.4, 1.4), () => { haze(198, 116, 90, 60, 0.6, ABIM); const e = t; one(198 - e * 60, 126 + e * 14, ABIM, 11 - e * 4, 1 - e * 0.7, now); at(198 + e * 44, 126 + e * 26, e * 1.9, () => circlet(0, 0, 1.4)); }); words(198, 204, 198, 142, now, GAAL, 1, 12, 20); // 半透明的：嘴上说的，把那一圈金的打落
    },
    zebul({ now, s }) {
      sky(1); land(190); moon(60, 50, 0.9); burg(318, 214, 0.78, now, { lit: 0.6, keep: 1 }); tufts(222, 50, now, 40); tent(34, 224, 1.2, 0.6, ABIM); tent(-22, 232, 1.3, 0.5, ABIM); abim(66, 226, 9, now); for (let n = 0; n < 6; n++) dot(18 + n * 9, 240 + (n % 2) * 5, 3.4, BAND);
      haze(318, 212, 70, 60, 0.9 * (0.7 + 0.3 * Math.sin(now * 5)), '240,100,70'); one(318, 208, ZEBUL, 9.5, 1, now); const P = curve([300, 224], [240, 274], [150, 270], [82, 232]); step(P, ramp(s, 1, 6), '196,236,240', 5, now, 1.1);
    },
    four({ now, s }) {
      sky(1); land(170); moon(70, 44, 0.85); hill(20, 118, 140, 206, '#1c284c'); hill(388, 122, 140, 206, '#1c284c'); S.ground(206, '#151f3c'); burg(202, 208, 0.56, now, { lit: 0.5, keep: 1 }); const t = ramp(s, 0.4, 5.8), F = [[-70, 190, 58, 206], [-30, 290, 116, 250], [430, 290, 292, 250], [480, 190, 350, 206]]; F.forEach(([x0, y0, x1, y1], n) => { spots(lerp(x0, x1, t), lerp(y0, y1, t), 24, 8, 11, n).forEach(([x, y]) => dot(x, y, 3.1, BAND, lerp(1, 0.72, t))); }); { const q = F[1]; abim(lerp(q[0], q[2], t) + 4, lerp(q[1], q[3], t) - 11, 7.5, now); }
      F.forEach(([, , x, y], n) => { for (let m = 0; m < 5; m++) blob(x - 32 + m * 16, y + 11 + (m % 2) * 3, 11, 8, n * 5 + m, '#39425f', STONE, 0.9); }); // 躲在石头后面
    },
    shadow({ now, s }) {
      sky(0.3); S.dawn(0.75); land(176, 0.6); haze(-20, 130, 200, 90, 1.1, '255,200,130'); shape([[L, 208], [-60, 100, 20, 62], [90, 40, 140, 88], [190, 140, 226, 208]]); g.closePath(); fill('#262a4c'); ink('255,214,160', 0.8, 1.2); S.ground(208, '#2c2c48'); shape([[-100, 210], [226, 208], [330, 222, 372, 246], [250, 262, 120, 258], [-60, 250, -100, 210]]); g.closePath(); fill('rgba(14,16,40,0.5)'); burg(352, 226, 0.7, now, { lit: 0.3 }); // 山的影子拖到平地上
      const t = ramp(s, 0.4, 6); for (let n = 0; n < 40; n++) { const q = cl(t * 1.5 - RND[n + 5] * 0.6), P = curve([70 + RND[n] * 60, 66 + RND[n] * 16], [110 + RND[n + 40] * 60, 120], [150 + RND[n + 40] * 60, 190], [170 + RND[n + 90] * 120, 222 + RND[n + 140] * 28]), [x, y] = P(q); dot(x, y, 3.3, BAND, 0.35 + 0.65 * q); } one(312, 240, GAAL, 8.5, 1, now); one(336, 246, ZEBUL, 8, 1, now); words(306, 232, 200, 178, now, GAAL, 1 - t * 0.6, 8, 8);
    },
    rout({ now, s }) {
      scene(0.5, 190); burg(322, 214, 0.86, now, { lit: 0.3 }); const t = ramp(s, 0.6, 6); for (const [x, y] of spots(160, 236, 120, 20, 16, 7)) { const k = ramp(s, 2 + (x + 20) / 90, 2.5 + (x + 20) / 90); gone(x + 40, y + 6, 3.6, SAND, k); } spots(0, 0, 58, 20, 24, 2).forEach(([u, v], n) => { const lost = n % 3 === 0; const X = lerp(120 + u, lost ? 160 + u * 1.6 : 318 + u * 0.18, lost ? cl(t * 1.6) : t), Y = lerp(236 + v, lost ? 242 + v : 222 + v * 0.1, t); if (!lost) dot(X, Y, 3.6, SAND, 1 - ramp(s, 5.4, 6.4) * 0.7); else dot(X, Y, 3.6, SAND, 1 - ramp(s, 2.4, 4.6)); });
      one(lerp(150, 314, t), lerp(226, 214, t), GAAL, 8, 1, now); spots(0, 0, 54, 20, 26, 9).forEach(([u, v], n) => { const X = lerp(-20 + u, 226 + u, t), Y = 240 + v * 0.9; dot(X, Y, 3.7, BAND); if (n % 4 === 0) S.spear(X + 5, Y + 4, 26, 1, 0.5); }); abim(lerp(30, 250, t), 228, 10, now);
    },
    salt({ now, s }) {
      sky(0.6); S.dawn(0.2); land(186); const k = ramp(s, 1, 6); burg(204, 218, 1.12, now, { lit: 0, ruin: 1 }); smoke(120, 196, 120, now, 0.5); smoke(292, 200, 110, now, 0.45); for (let n = 0; n < 340; n++) { const x = 30 + RND[n] * 345, q = cl(k * 1.5 - RND[n + 400] * 0.5), y0 = 206 + RND[n + 800] * 56; if (q < 0.02) continue; const y = lerp(y0 - 130, y0, q); ell(x, y, 1.7, 1.2); fill(`rgba(240,244,255,${q})`); } for (let n = 0; n < 12; n++) { const x = 44 + n * 29; ell(x, 236 + (n * 13) % 26, 24 * k, 4 * k); fill(`rgba(226,234,252,${0.34 * k})`); }
      for (let n = 0; n < 5; n++) { const x = 36 + n * 82, y = 256 + (n % 2) * 8; dot(x, y, 4.6, n === 2 ? ABIM : BAND); }
    },
    boughs({ now, s }) {
      sky(0.6); S.dawn(0.25); land(190); shape([[L, 214], [40, 150, 120, 112], [200, 78, 280, 108], [360, 150, 520, 196], [R, 214]]); g.closePath(); fill('#22305a'); ink(PALE, 0.7, 1.1); S.ground(214, '#172241'); for (const [x, y, k] of [[96, 140, 0.55], [138, 118, 0.6], [186, 104, 0.62], [236, 104, 0.6], [286, 122, 0.55], [326, 146, 0.5]]) oak(x, y, k, now); const t = ramp(s, 0.8, 6);
      const P = curve([250, 124], [60, 160], [420, 200], [90, 252]); for (let n = 7; n >= 0; n--) { const q = cl(t * 1.06 - 0.1 * n - 0.16); if (q <= 0) continue; const [x, y] = P(q); bough(x + 3, y - 3, 0.5, 0.35, now); dot(x, y, 4.4, BAND); } { const [x, y] = P(cl(t * 1.06)); bough(x + 6, y - 4, 1.2, 0.95, now); abim(x, y, 10, now); axe(x - 20, y + 8, 0.95, -0.5); }
    },
    burn({ now, s }) {
      sky(0.7); land(188); const k = ramp(s, 2.4, 5.6), out = ramp(s, 5, 7); tower(200, 238, 1.32, { door: 1, lit: 1 - out, w: 96, h: 122, dark: 0.45 * out, seed: 3 }); const N = ramp(s, 0, 2.4); for (let n = 0; n < 20; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, q = cl(N * 14 - n * 0.6); if (q > 0) bough(200 + e * (12 + m * 9) + (1 - q) * e * 60, 246 - (m % 3) * 8, 0.95, e * (0.5 + (m % 4) * 0.22), now); }
      if (k > 0) { blaze(200, 252, 214, 150 * k, now, k, 13); smoke(160, 90, 130, now, k, 2); smoke(240, 90, 130, now, k, 2); sparks(200, 200, 220, 190, now, k, 40); haze(200, 200, 260, 150, 0.8 * k, '255,140,70'); } for (const x of [30, 58, 344, 372]) dot(x, 256 + (x % 3) * 3, 4, BAND);
    },
    thebez({ now, s }) {
      sky(0.7); land(190); for (const [x, y, k] of [[60, 206, 0.7], [118, 200, 0.55], [298, 202, 0.58], [352, 208, 0.7], [-40, 208, 0.8], [450, 208, 0.8]]) house(x, y, k, now, { lit: 0.35 }); const t = ramp(s, 0, 4.4), d = ramp(s, 4.2, 5); tower(204, 232, 1.18, { door: d, lit: 0.9, seed: 7 }); spots(204, 246, 170, 14, 44, 3).forEach(([x, y], n) => { const q = cl(t * 2 - n * 0.022); if (q < 1) dot(lerp(x, 204, q), lerp(y, 226, q), 3.4, LAMP, q > 0.9 ? (1 - q) * 10 : 1); });
      const up = ramp(s, 2, 6); for (let n = 0; n < 15; n++) { const q = cl(up * 15 - n); if (q > 0) dot(166 + n * 5.5, 66 - (n % 3) * 4, 3.3, n === 7 ? WOMAN : LAMP, q); } // 门关上，人都上了塔顶
    },
    mill({ now, s }) {
      sky(0.6); land(196); tower(244, 262, 1.6, { door: 1, lit: 0.8, w: 90, h: 124, seed: 7 }); for (let n = 0; n < 9; n++) if (n !== 1) dot(182 + n * 15, 46 - (n % 3) * 4, 4.2, LAMP); const t = ramp(s, 1.4, 4.4), q = t * t; one(lerp(214, 196, ramp(s, 0, 1.2)), 44, WOMAN, 7, 1, now); const x = 178, hit = ramp(s, 4.2, 4.8); mill(lerp(188, x, t), lerp(36, 238, q) + hit * 16, 1.2, lerp(0, 2.6, t) + hit * 0.42);
      for (const u of [-6, 0, 6]) if (t > 0.1 && t < 0.98) seg(178 + u + (1 - t) * 8, lerp(36, 238, q) - 24, 178 + u + (1 - t) * 8, lerp(36, 238, q) - 24 - 34 * t, LAMP, 0.4, 1); abim(144 - hit * 10, 240 + hit * 8, 11, now, { a: 1 - 0.55 * hit, king: 1 - hit }); if (hit > 0) at(108, 262, 0.5, () => circlet(0, 0, 1.2, hit)); torch(112 - hit * 20, 254 + hit * 8, 1, now, -0.2 - hit * 1.1); if (hit > 0 && hit < 1) motes(x, 236, 10, 60, 0, TAU, now, 1 - hit, { c: LAMP });
    },
    sword({ now, s }) {
      sky(0.55); land(196); tower(338, 236, 1.1, { door: 1, lit: 0.6, seed: 7 }); const o = ramp(s, 3.2, 5); mill(256, 254, 1.2, 0.1); at(182, 266, 0.35, () => circlet(0, 0, 1.2)); haze(150, 236, 70, 50, 0.7 * (1 - o), ABIM); one(150, 238, ABIM, 11, 1 - o, now); if (o > 0) gone(150, 238, 11, ABIM, o); words(144, 230, 100, 218, now, ABIM, ramp(s, 0.2, 1) * (1 - ramp(s, 2, 3)), 8, 6); one(86, 222, BAND, 7, 1, now); const d = ramp(s, 1.4, 3); blade(lerp(70, 104, d), lerp(250, 226, d) + o * 30, 0.9, lerp(0.2, 1.4, d) + o * 0.2);
    },
    end({ now, s }) {
      sky(0.8); S.dawn(0.4 * ramp(s, 2, 7)); land(186); hill(84, 96, 150, 212, '#22305a'); S.ground(212, '#172241'); burg(330, 212, 0.5, now, { lit: 0, ruin: 1 }); smoke(330, 200, 90, now, 0.4); const t = ramp(s, 0.4, 6.6); spots(200, 236, 60, 14, 32, 6).forEach(([x, y], n) => { const e = (n % 7) / 6 - 0.5; dot(x + (x - 200) * t * 3.4 + e * 40 * t, y + (y - 232) * t * 1.8, 3.6, LAMP, 1 - 0.35 * t); });
      S.bramble(200, 246, 0.9, now, { dead: 1 }); for (let n = 0; n < 7; n++) { ell(182 + n * 6, 248, 1.6, 1.6); fill(`rgba(255,140,80,${0.5 + 0.4 * Math.sin(now * 2 + n)})`); } S.glow(200, 40, now, 0.8 * ramp(s, 1, 5)); one(84, 88, JOTHAM, 7, ramp(s, 2, 4), now); // 烧尽的荆棘；山顶上约坦的那点光还在
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
