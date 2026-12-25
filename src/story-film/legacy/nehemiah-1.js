// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《尼希米记》第 1 章故事版的画面：书珊宫里的斟酒人，听说耶路撒冷的城墙塌着、城门烧了，坐下来哭，祈祷。
// 光（全书一致）：尼希米 = 金；兄弟哈拿尼 = 稍大的蓝白；犹大人 = 蓝白；波斯王 = 紫，一道窄金环浮在光上方（带齿的直筒冠放在光上像戴冠的头）；以斯拉 = 青绿；
// 参巴拉 = 红；多比雅 = 土橙；亚拉伯人基善 = 沙褐；祭司 = 暖白；利未人 = 天青；别处来的敌人 = 暗红；穷人 = 灰蓝白；有钱的贵族 = 淡紫。
// 上帝没有样子，只有从上面来的金光。
//
// ── 全书共用：walls(K)，第 2–13 章都从这一章 import ──
// const W = walls(K)；W 里有 kingdom(K) 的全部零件（见 2samuel-1.js）和 W.U = susa(K)（书珊的王宫，见 esther-1.js），再加：
//   W.neh / W.ezra / W.san / W.tob / W.gesh (x, y, r, now, a)   这几个人
//   W.circuit(now, { cx, cy, rx, ry, H, h, gate, temple, houses, lit, a })   从高处看的整座城：一圈城墙，北在上、南在下、西在左。
//        h(u) 是这一段墙修了几成（0 塌着、1 修好），gate(i) 是第 i 座门修好几成；u 从羊门起，逆时针走一圈（和第 3 章的次序一样）
//   W.P(u, o)     城墙上 u 处的脚下 [x, y]（o 是同一份 cx、cy、rx、ry）；W.UG 十座门在哪：
//        0 羊门 1 鱼门 2 古门 3 谷门 4 粪厂门 5 泉门 6 水门 7 马门 8 东门 9 集合门
//   W.run(x0, x1, y, h, prof, { seed, now })   近看的一段石墙：底在 y，高 h；prof(x) 是那里修了几成（或一个数）；塌的地方是乱石堆
//   W.portal(x, y, k, { built, doors, open, lit, burnt })   近看的一座城门：两座方门楼、木过梁、两扇包铜皮的木门。脚下中间在 (x, y)，k=1 宽 118、高 109；
//        built 门楼砌了几成，doors 门扇装了几成，open 门开几成，burnt 烧过（0–1）
//   W.shrine(x, y, k, now, { lit, fire })   第二座圣殿：石头夹一层木料的平顶屋，前面一座坛。正面底边中间在 (x, y)，k=1 宽 96、高 100
//   W.stones(x, y, w, n, seed) 地上一堆石头；W.beam(x, y, len, k, rot, burnt) 一根木料；W.hammer(x, y, k, rot) 装木柄的石锤；W.bench(x, y, w, h) 工作台；W.shield(x, y, k, rot) 长方的藤牌；W.mortar(x, y, k) 一盆灰泥；W.pickBasket(x, y, k) 装土石的筐
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { STONE, WOOD, kingdom } from './2samuel-1.js';
import { AHAS, susa } from './esther-1.js';

export { STONE, WOOD };
export const NEH = GOLD, HANANI = LAMP, KING = AHAS, EZRA = '110,226,190', SANB = '236,84,70', TOB = '226,144,84', GESH = '204,168,116', PRIEST = '255,240,214', LEVI = '132,206,244', FOE = '206,82,76', POOR = '176,192,222', NOBLE = '196,170,240', QUEEN = '250,206,218';
export const RND = (() => { const r = seeded(4451); return Array.from({ length: 1200 }, () => r()); })();
const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200];

export function walls(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const S = kingdom(K), U = { ...susa(K) }, { box, fade, haze, one, shape } = S;
  /** 王：紫光，窄金环浮在上面，和光隔开一点 */
  U.king = (x, y, r = 8, a = 1) => { if (a <= 0.01) return; light(x, y, r, AHAS, a); fade(a, () => { const v = y - r * 1.75; const w = r * 0.95, d = r * 0.26, h = r * 0.24; ell(x, v - h, w, d); ink('190,140,66', 1, r * 0.08); g.beginPath(); g.ellipse(x, v - h, w, d, 0, Math.PI, 0, true); g.lineTo(x + w, v); g.ellipse(x, v, w, d, 0, 0, Math.PI); g.closePath(); fill('#c08a36'); ink('255,226,158', 1, r * 0.08); for (const q of [-0.5, 0, 0.5]) { ell(x + q * w * 1.2, v - h / 2 + d * Math.sqrt(1 - q * q * 1.44), r * 0.07, r * 0.07); fill('rgb(255,246,220)'); } }); };
  const man = (c) => (x, y, r, now, a = 1) => { haze(x, y, r * 6.5, r * 5.5, 0.5 * a, c); one(x, y, c, r, a, now); };
  const neh = man(GOLD), ezra = man(EZRA), san = man(SANB), tob = man(TOB), gesh = man(GESH);

  // ── 近看的石墙 ──
  const stones = (x, y, w, n, seed = 0) => { for (let m = 0; m < n; m++) { const q = rnd(seed + m * 3), r = 4 + rnd(seed + m * 3 + 1) * 6, u = x + (q - 0.5) * w, v = y - rnd(seed + m * 3 + 2) * 5 * (1 - Math.abs(q - 0.5) * 1.6); path([[u - r, v], [u - r * 0.8, v - r * 0.9], [u + r * 0.1, v - r * 1.15], [u + r * 0.9, v - r * 0.7], [u + r, v]]); g.closePath(); fill(m % 2 ? '#39425f' : '#4a5474'); ink(STONE, 0.75, 0.9); } };
  const run = (x0, x1, y, h, prof, { seed = 0 } = {}) => {
    const f = typeof prof === 'function' ? prof : () => prof, rh = 11.5, rows = Math.round(h / rh), pw = 24;
    for (let r = 0; r < rows; r++) for (let n = Math.floor(x0 / pw) - 1; n * pw < x1; n++) {
      const j = (m) => m * pw + (r % 2) * 12 + (rnd(m * 7 + r * 31 + seed) - 0.5) * 9, a = Math.max(x0, j(n)), b = Math.min(x1, j(n + 1)); if (b - a < 2) continue;
      const t = f((a + b) / 2) * rows * 1.02 - r - (rnd(n * 5 + r * 13 + seed) - 0.5) * 0.7; if (t <= 0) continue; const k = cl(t * 2.2);
      g.beginPath(); g.roundRect(a + 0.5, y - (r + 1) * rh - (1 - k) * 5, b - a - 1, rh - 0.8, 2.6); g.globalAlpha = k; fill((n + r) % 3 ? '#3b4564' : '#48526f'); g.globalAlpha = 1; ink(STONE, 0.72 * k, 0.8);
    }
    for (let n = Math.floor(x0 / 34); n * 34 < x1; n++) { const x = n * 34 + 12; if (x < x0 || x > x1) continue; const v = f(x); if (v < 0.8) stones(x, y + 5, 30, Math.round(4 * (1 - v)), n * 11 + 400 + seed); }
  };
  const beam = (x, y, len, k = 1, rot = 0, burnt = 0) => at(x, y, rot, () => { box(-len / 2, -4 * k, len, 8 * k, burnt ? '#1a1416' : '#7a5232', burnt ? '150,96,72' : '236,190,130', 1, 1.2); for (let n = 1; n < len / 13; n++) seg(-len / 2 + n * 13 - 5, -1.5 * k + (n % 2) * 3 * k, -len / 2 + n * 13 + 4, -1.5 * k + (n % 2) * 3 * k, burnt ? '196,92,60' : '236,190,130', burnt ? 0.5 : 0.55, 0.8); });
  const portal = (x, y, k, { built = 1, doors = 1, open = 0, lit = 0.6, burnt = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const up = (n) => (t) => cl(built + (1 - built) * 0.34 * (n > 0 ? 1.25 : 0.75) - t * 0);
    // 门洞里面
    if (built > 0.5) { box(-24, -72, 48, 72, '#0a1022'); const q = g.createLinearGradient(0, -72, 0, 0); q.addColorStop(0, `rgba(196,130,76,${0.7 * lit})`); q.addColorStop(1, `rgba(255,216,150,${lit})`); box(-24, -72, 48, 72, q); }
    if (burnt > 0.01) fade(burnt, () => { haze(0, -26, 60, 40, 0.35, '120,60,50'); at(-17, 0, 0, () => box(-4, -50, 7, 50, '#17110f', '150,96,72', 1, 1.2)); at(18, 0, 0.12, () => box(-3, -34, 7, 34, '#17110f', '150,96,72', 1, 1.2)); beam(-2, -20, 58, 0.9, 0.62, 1); beam(8, -4, 46, 0.8, -0.08, 1); for (let n = 0; n < 7; n++) { ell(-22 + n * 7.4, 1 + (n % 2) * 3, 5, 2.4); fill('#120d0e'); } });
    // 门扇：竖木板，横着三道铜皮；开的时候往两边收
    if (doors > 0.01) for (const e of [-1, 1]) { const w = lerp(23.5, 7, open), dy = (1 - doors) * 26, x0 = e < 0 ? -24 : 24 - w; fade(doors, () => { box(x0, -71 + dy, w, 71 - dy, '#6a4528', '236,190,130', 1, 1.3); if (w > 12) for (const q of [0.33, 0.66]) seg(x0 + w * q, -70 + dy, x0 + w * q, -1, '236,190,130', 0.45, 0.8); for (const v of [-56, -16]) { seg(x0 + 1, v + dy * 0.4, x0 + w - 1, v + dy * 0.4, '206,140,88', 1, 2.6); } }); }
    // 两座门楼
    for (const e of [-1, 1]) { const x0 = e < 0 ? -59 : 25; run(x0, x0 + 34, 0, 104, up(e), { seed: 60 + e * 9 }); if (built > 0.985) { box(x0 - 3, -109, 40, 6, '#5a6484', STONE, 1, 1.2); for (const u of [3, 10, 17, 24, 31]) { ell(x0 + u, -100, 2.2, 2.2); fill('#7a5232'); ink('236,190,130', 1, 0.8); } box(x0 + 13, -84, 8, 12, `rgba(255,206,122,${0.25 + 0.7 * lit})`, WOOD, 1, 1); } }
    if (built > 0.8) fade(ramp(built, 0.8, 0.95), () => { box(-29, -82, 58, 10, '#7a5232', '236,190,130', 1, 1.3); run(-25, 25, -82, 23, 1, { seed: 90 }); });
  });

  // ── 从高处看的整座城 ──
  const UG = [0, 0.085, 0.19, 0.33, 0.5, 0.575, 0.67, 0.765, 0.85, 0.935];
  const BASE = { cx: 200, cy: 152, rx: 142, ry: 66 };
  const P = (u, o = BASE) => { const { cx, cy, rx, ry } = { ...BASE, ...o }, th = -Math.PI / 2 + 0.42 - u * TAU, s = Math.sin(th), c = Math.cos(th); return [cx + rx * c * (1 - 0.34 * Math.max(0, s)) * (1 + 0.05 * Math.sin(u * 21)), cy + ry * s * (1 + 0.14 * Math.max(0, s))]; };
  const HOMES = [[-0.62, -0.2], [-0.42, -0.34], [0.5, -0.3], [0.68, -0.04], [-0.72, 0.06], [-0.46, 0.02], [0.4, 0.06], [-0.2, 0.18], [0.1, 0.2], [0.58, 0.26], [-0.56, 0.32], [-0.3, 0.42], [0.3, 0.42], [0, 0.5], [-0.12, 0.72], [0.18, 0.74]];
  const homes = (o, n, lit, now, z) => { const { cx, cy, rx, ry } = o; HOMES.slice(0, Math.round(n * HOMES.length)).forEach(([u, v], m) => { const x = cx + u * rx * (1 - 0.3 * Math.max(0, v)), y = cy + v * ry, w = (15 + rnd(m + 5) * 7) * z, h = (10 + rnd(m + 25) * 6) * z, on = rnd(m + 45) < lit; box(x - w / 2, y - h, w, h, m % 2 ? '#26345a' : '#1f2b4c', PALE, 0.7, 0.9); seg(x - w / 2 - 1.5, y - h, x + w / 2 + 1.5, y - h, STONE, 0.95, 1.4); box(x - 2 * z, y - 6.5 * z, 4 * z, 6.5 * z, on ? `rgba(255,206,122,${0.85 + 0.1 * Math.sin(now * 1.3 + m)})` : '#0a1022'); }); };
  const shrine = (x, y, k, now, { lit = 0.8, fire = 1, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -50, 100, 80, 0.5 * lit); for (let n = 0; n < 3; n++) box(-60 + n * 5, -4 - n * 4, 120 - n * 10, 4.4, '#39425f', STONE, 0.9, 0.9); g.translate(0, -12);
    box(-48, -88, 96, 88, '#424c6a', STONE, 1, 1.5); for (let r = 0; r < 4; r++) { const v = -r * 21; for (let q = 0; q < 2; q++) { seg(-48, v - 7.6 * (q + 1), 48, v - 7.6 * (q + 1), STONE, 0.4, 0.7); for (let u = -42 + q * 9; u < 48; u += 18) seg(u, v - 7.6 * q, u, v - 7.6 * (q + 1), STONE, 0.4, 0.7); } box(-48, v - 21, 96, 5.4, '#8a5a36', '232,172,112', 1, 0.9); }
    box(-52, -93, 104, 6, '#5a6484', STONE, 1, 1.3); box(-17, -62, 34, 62, '#5a3a24', '232,172,112', 1, 1.8); box(-13, -58, 26, 58, `rgba(255,214,140,${0.25 + 0.6 * lit})`); for (let n = 0; n < 5; n++) seg(-11 + n * 5.5, -57, -11 + n * 5.5, -1, ['104,146,238', '178,122,222', '238,100,86'][n % 3], 0.9, 2);
    if (fire > 0.01) { g.translate(0, 12); S.stoneAltar(78, 14, 0.5, now, { fire }); }
  }));
  const circuit = (now, { cx = 200, cy = 152, rx = 142, ry = 66, H = 20, h = () => 1, gate = () => 1, temple = 1, houses = 1, lit = 0.6, a = 1, slope = 1, back } = {}) => fade(a, () => {
    const o = { cx, cy, rx, ry }, N = 92, Q = Array.from({ length: N + 1 }, (_, n) => P(n / N, o)), z = rx / 142;
    // 山坡：城坐在山脊上
    const D = Q.map(([x, y]) => [cx + (x - cx) * 1.3, y + (y > cy ? 46 : 14) * slope * z]); path(D); g.closePath(); fill('#17213f'); ink(PALE, 0.35, 0.9); path(Q); g.closePath(); fill('#1e2a4d'); ink(PALE, 0.4, 0.8);
    for (let n = 0; n < N; n += 2) if (Q[n][1] > cy - 10) seg(...Q[n], ...D[n], PALE, 0.16, 0.7);
    const low = (n) => { const q = rnd(Math.floor(n / 4) * 7 + 33); return (q < 0.42 ? 0.03 : q < 0.7 ? 0.38 : 0.78) + 0.16 * rnd(n * 3); }; // 塌的城墙：有的地方只剩碎石，有的地方还立着一截
    const piece = (n) => {
      const [x0, y0] = Q[n], [x1, y1] = Q[n + 1], u = (n + 0.5) / N, v = cl(h(u)), d = z * lerp(0.8, 1.12, cl((y0 - cy + ry) / (2 * ry))), r0 = low(n), r1 = low(n + 1), a0 = H * d * lerp(r0, 1, v), a1 = H * d * lerp(r1, 1, v);
      path([[x0, y0], [x1, y1], [x1, y1 - a1], [x0, y0 - a0]]); g.closePath(); fill(v > 0.5 ? '#48526f' : '#303a57'); ink(STONE, 0.35 + 0.35 * v, 0.7); seg(x0, y0 - a0, x1, y1 - a1, v > 0.95 ? '255,232,184' : STONE, 0.6 + 0.4 * v, 0.9 + 0.7 * v);
      for (const q of [0.34, 0.67]) if (v > 0.3) seg(x0, y0 - a0 * q, x1, y1 - a1 * q, STONE, 0.4, 0.6);
      if (v < 0.6 && low(n) < 0.3) at(x0, y0 + 3 * d, 0, () => { g.scale(0.5 * d, 0.5 * d); stones(0, 0, 26, 3, n * 5 + 200); });
    };
    const door = (i) => { const [x, y] = P(UG[i], o), v = cl(gate(i)), d = z * lerp(0.82, 1.15, cl((y - cy + ry) / (2 * ry))), w = 6.5 * d; for (const e of [-1, 1]) { const q = H * d * lerp(0.45 + 0.35 * rnd(i * 2 + e + 80), 1.32, v); box(x + e * w - 4 * d, y + 1 - q, 8 * d, q, v > 0.5 ? '#5a6484' : '#303a57', STONE, 0.6 + 0.4 * v, 1); } if (v > 0.5) { box(x - w + 3 * d, y + 1 - H * d * 1.15, 2 * w - 6 * d, H * d * 1.15, '#48526f', STONE, 0.9, 0.8); box(x - w + 4.2 * d, y + 1 - H * d * 0.72, 2 * w - 8.4 * d, H * d * 0.72, '#e0a45c', '236,190,130', 1, 0.8); } else { box(x - w + 4 * d, y + 1 - H * d * 0.7, 2 * w - 8 * d, H * d * 0.7, '#0b080a', '150,90,70', 0.9, 0.9); seg(x - w, y - H * d * 0.5, x + w * 0.8, y, '150,90,70', 1, 1.8); } };
    const isBack = (n) => (Q[n][1] + Q[n + 1][1]) / 2 < cy;
    for (let n = 0; n < N; n++) if (isBack(n)) piece(n); UG.forEach((u, i) => { if (P(u, o)[1] < cy) door(i); });
    back?.(o); if (temple) shrine(cx + 0.1 * rx, cy - ry * 0.12, 0.42 * z, now, { lit: 0.35 + 0.6 * lit, fire: temple }); homes(o, houses, lit, now, z);
    for (let n = 0; n < N; n++) if (!isBack(n)) piece(n); UG.forEach((u, i) => { if (P(u, o)[1] >= cy) door(i); });
  });

  // ── 工具 ──
  const hammer = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); path([[-24, 2], [-24, -1.4], [12, -2.4], [12, 2.6]]); g.closePath(); fill('#8a6440'); ink('236,190,130', 1, 1.2); path([[7, -11], [17, -12], [20, -2], [18, 11], [8, 10], [5, 0]]); g.closePath(); fill('#5a6484'); ink(STONE, 1, 1.3); for (const v of [-4, 0, 4]) seg(6, v, 19, v - 1, '226,186,126', 0.9, 1.4); });
  /** 长方的藤牌，蒙着皮边（圆盾缩小了像一只眼睛）。中间在 (x, y)，k=1 高 42 */
  const shield = (x, y, k, rot = 0.08) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.roundRect(-14, -21, 28, 42, 5); fill('#6a4630'); ink('236,190,130', 1, 1.8); for (let r = 0; r < 6; r++) for (let n = 0; n < 4; n++) seg(-10 + n * 5.4, -15 + r * 6 + (n % 2) * 2, -6 + n * 5.4, -13 + r * 6 + (n % 2) * 2, '236,190,130', 0.6, 1.1); seg(0, -21, 0, 21, '236,190,130', 0.8, 1.6); });
  /** 石块垫着一条厚木板的工作台，台面在 y - h */
  const bench = (x, y, w, h = 28) => { for (const e of [-1, 1]) for (let n = 0; n * 9 < h - 7; n++) { g.beginPath(); g.roundRect(x + e * (w / 2 - 12) - 9, y - 9 - n * 9, 18, 8.4, 3); fill(n % 2 ? '#39425f' : '#48526f'); ink(STONE, 0.9, 0.9); } box(x - w / 2, y - h, w, 7, '#7a5232', '236,190,130', 1, 1.2); };
  const mortar = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-20, -12], [-17, 0, -9, 0], [9, 0], [17, 0, 20, -12]]); g.closePath(); fill('#6a4632'); ink('226,160,110', 1, 1.3); shape([[-18, -12], [-8, -21, 2, -19], [13, -19, 18, -12]]); g.closePath(); fill('#a59d90'); ink('240,232,212', 1, 1.1); ell(0, -12, 20, 3.4, 0, 0, Math.PI); ink('226,160,110', 1, 1.2); });
  const pickBasket = (x, y, k, full = 1) => at(x, y, 0, () => { g.scale(k, k); if (full) stones(0, -12, 24, 6, 700); shape([[-17, -14], [-13, 0], [13, 0], [17, -14]]); g.closePath(); fill('#6a4e32'); ink('226,186,126', 1, 1.2); for (const v of [-10, -5]) shape([[-15, v], [0, v + 2, 15, v]]), ink('226,186,126', 0.6, 0.9); for (let n = -3; n <= 3; n++) seg(n * 4.6, -13, n * 4, -1, '226,186,126', 0.5, 0.8); });
  return { ...S, U, BASE, P, UG, beam, bench, circuit, ezra, gesh, hammer, homes, man, mortar, neh, pickBasket, portal, run, san, shield, shrine, stones, tob };
}

export const BEATS = [
  { at: '他在书珊城的宫里', set: 'susa', dur: 7, p: {} },
  { at: '他的一个兄弟哈拿尼', set: 'road', dur: 7.5, p: {} },
  { at: '尼希米就向他们打听', set: 'ask', dur: 7, p: {} },
  { at: '他们说，留在那个省里的人', set: 'shame', dur: 7.5, p: {} },
  { at: '城墙被拆出了缺口', set: 'breach', dur: 7.5, p: {} },
  { at: '城门被火烧了', set: 'burnt', dur: 7, p: {} },
  { at: '就坐下来哭', set: 'weep', dur: 8, p: {} },
  { at: '他在天上的上帝面前祈祷', set: 'pray', dur: 7, p: {} },
  { at: '守住你的约，施慈爱', set: 'keep', dur: 7.5, p: {} },
  { at: '他白天黑夜地', set: 'confess', dur: 8, p: {} },
  { at: '我们对你做了极坏的事', set: 'law', dur: 7.5, p: {} },
  { at: '分散到各民族中', set: 'scatter', dur: 7.5, p: {} },
  { at: '赶散的人即使在天边', set: 'gather', dur: 8, p: {} },
  { at: '有力的手赎回来的', set: 'redeem', dur: 8, p: {} },
  { at: '使这个人对我心生怜悯', set: 'before', dur: 7, p: {} },
  { at: '给王斟酒的人', set: 'cup', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, ring, seg, sky } = K;
  const W = walls(K), { U, above, box, curve, day, fade, folks, haze, land, motes, neh, one, prints, pts, road, say, shape, who } = W;
  /** 王宫里一间小屋：釉砖花带、敞开的门洞、灯。w 门外的天：0 夜 1 白天 */
  const chamber = (now, w, { lamp = 1 } = {}) => { U.hall({ cols: [-330, -210, -90, 372, 490, 610, 730], top: 14 }); g.save(); g.beginPath(); g.rect(232, 58, 60, 148); g.clip(); day(w); if (w < 0.4) moon(270, 88, 1 - w * 2.4, 0); W.land(176); U.cypress(248, 190, 70, now); g.restore(); box(232, 58, 60, 148, null, GOLD, 1, 2.4); box(224, 48, 76, 11, '#6a4a2e', GOLD, 1, 1.2); if (lamp) U.lampstand(60, 214, 78, now, lamp); };
  const kin = (x, y, now, a = 1) => { folks([[x - 26, y + 8], [x + 18, y + 13], [x - 8, y + 19]], now, { r: 6, a }); who(x, y, 9.5, now, HANANI, a); };
  return {
    susa({ now, s }) {
      const t = ramp(s, 0.4, 5.6); U.night(166); moon(66, 44, 0.9, 0); U.palaceFar(200, 184, 1.12, now, 0.4 + 0.6 * ramp(s, 0.2, 3)); U.town(238, -400, 810, 1.05, 0.9, 4); const Pt = curve([70, 262], [150, 256], [196, 226], [200, 160]); prints(Pt, t, GOLD, 1.2, 0.05); neh(...Pt(t), lerp(11, 8, t), now);
    },
    road({ now, s }) {
      // 左边是犹大，右边是书珊：一路往东走
      const t = ramp(s, 0.2, 6.6); day(0.3); land(150); W.circuit(now, { cx: 28, cy: 128, rx: 52, ry: 20, H: 9, h: () => 0, gate: () => 0, houses: 0.6, lit: 0.2, temple: 0.6 }); U.palaceFar(346, 146, 0.42, now); const Pt = curve([20, 172], [120, 262], [250, 196], [344, 158]); road(Pt, 30, 14, 0.8); for (const [x, y] of [[214, 176], [262, 252], [30, 258]]) K.palm(x, y, 34); const [x, y] = Pt(t); prints(Pt, t, LAMP, 1.2, 0.04); at(x, y, 0, () => { g.scale(lerp(1, 0.72, t), lerp(1, 0.72, t)); W.donkey(-30, 14, 0.62, 1, now, { walk: 1 }); kin(12, 0, now); });
    },
    ask({ now, s }) {
      const t = ramp(s, 0.2, 2.6); U.yard(now, { gy: 170, day: 0.15 }); U.lampstand(38, 206, 74, now); U.lampstand(364, 206, 74, now); kin(lerp(440, 268, t), 214, now); neh(lerp(170, 138, t), 216, 12, now); if (t > 0.6) { say(138, 216, 0, now, GOLD, ramp(s, 2.2, 3.4) * (1 - ramp(s, 5, 6) * 0.8), 60, 18); say(262, 214, Math.PI, now, LAMP, ramp(s, 5, 6.4), 50, 18); }
    },
    shame({ now, s }) {
      // 没有门的城外过夜：灯暗下去、挤在一起，黑影从外面进来
      const t = ramp(s, 1, 6); sky(0.9); land(140); W.run(-420, 96, 178, 70, (x) => 0.35 + 0.45 * rnd(Math.floor(x / 40) + 9), {}); W.run(292, 820, 178, 70, (x) => 0.3 + 0.45 * rnd(Math.floor(x / 40) + 30), { seed: 7 }); for (const [x, w, h] of [[126, 46, 34], [194, 54, 40], [262, 44, 32]]) U.house(x, 180, w, h, lerp(0.9, 0.12, t)); const F = pts(13, 200, 228, lerp(120, 40, t), lerp(24, 12, t), 5); F.forEach(([x, y], n) => one(x, y, LAMP, 6, lerp(1, 0.5 + 0.2 * rnd(n), t), now)); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) { const x = 200 + e * lerp(330, 100 + n * 17 + 26 * rnd(n + e * 8 + 40), t), y = 208 + n * 9 + 16 * rnd(n * 3 + e * 5 + 70); haze(x, y, 34, 26, 0.7 * t, FOE); one(x, y, FOE, 4.6, 0.85 * t, now); }
    },
    breach({ now, s }) {
      const t = ramp(s, 0, 6.4); sky(1); land(74); W.cam(lerp(1, 1.22, t), 200, lerp(146, 168, t), 146, () => W.circuit(now, { h: () => 0, gate: () => 0, houses: 0.62, lit: 0.25, temple: 0.7, rx: 150, ry: 64, cy: 142 }));
    },
    burnt({ now, s }) {
      const t = ramp(s, 0, 5.6); sky(0.9); moon(70, 40, 0.7, 0); land(150); W.run(-420, 142, 214, 92, (x) => 0.18 + 0.4 * rnd(Math.floor(x / 30) + 20)); W.run(258, 820, 214, 92, (x) => 0.18 + 0.42 * rnd(Math.floor(x / 30) + 60), { seed: 5 }); W.cam(lerp(0.95, 1.6, t), 200, 170, 176, () => W.portal(200, 212, 1, { built: 0.3, doors: 0, burnt: 1, lit: 0 })); for (let n = 0; n < 16; n++) { const q = (now * 0.05 + rnd(n)) % 1; ell(120 + rnd(n + 20) * 170 + q * 40, 210 - q * 120, 1.6, 1.1); fill(`rgba(170,160,170,${0.5 * Math.sin(Math.PI * q)})`); }
    },
    weep({ now, s }) {
      // 一天又一天：门外亮了又暗，饼和水没有动
      const w = 0.5 - 0.5 * Math.cos(cl(s / 7) * TAU * 3); chamber(now, w * 0.9, { lamp: 1 - w * 0.7 }); W.mat(170, 238, 120); neh(lerp(170, 160, ramp(s, 0, 2)), lerp(196, 226, ramp(s, 0, 2)), 12, now, 0.82); W.tears(158, 226, 250, now); U.table(330, 246, 64, 22); U.dish(318, 224, 0.8, 2); K.jar(348, 224, 24);
    },
    pray({ now, s }) {
      const t = ramp(s, 0.8, 5.6); U.night(178); U.palaceFar(330, 178, 0.6, now, 0.5); above(170, t, now); neh(170, 226, 13, now); motes(170, 214, 10, lerp(30, 170, t), -1.95, -1.2, now, 1, { n: 30, flow: 0.12, k: 1.4 });
    },
    keep({ now, s }) {
      // 约：从上面到地上每一家的门口，一条条金线没有断
      const t = ramp(s, 0.4, 6); sky(1); above(200, 1, now); land(176); [[58, 226, 0.9], [126, 244, 1], [200, 224, 0.95], [274, 246, 1], [344, 226, 0.9]].forEach(([x, y, k], n) => { const a = ramp(t, n * 0.13, n * 0.13 + 0.45); U.house(x, y, 52 * k, 38 * k, 0.1 + 0.9 * a); for (const e of [-9, 9]) one(x + e, y + 12, LAMP, 5, 0.35 + 0.65 * a, now); haze(x, y - 16, 60, 44, 0.8 * a); const C = curve([200 + (x - 200) * 0.3, 20], [200 + (x - 200) * 0.4, 80], [x, 110], [x, y - 40 * k]); for (let q = 0; q < 26; q++) if (q / 26 < a) { const [u, v] = C(q / 26); ell(u, v, 1.7, 1.7); fill(`rgba(255,226,158,${0.55 + 0.35 * Math.sin(now * 2 - q * 0.5)})`); } });
    },
    confess({ now, s }) {
      // 他走进那一群人里面，和他们一起低下来
      const w = 0.5 - 0.5 * Math.cos(cl(s / 7.4) * TAU * 1.5), t = ramp(s, 1.4, 5.4); day(w * 0.8); land(150); above(200, 0.5 + 0.3 * t, now); const F = pts(30, 226, 222, 128, 30, 9); F.forEach(([x, y]) => one(x, y, LAMP, 5.6, lerp(0.95, 0.62, t), now)); const x = lerp(44, 206, t), y = 222 + 6 * Math.sin(t * 3); prints((q) => [lerp(44, 206, q), 232], t, GOLD, 1.1, 0.08); neh(x, y, lerp(13, 9, t), now, lerp(1, 0.85, t)); motes(x, y - 10, 8, 120, -2, -1.14, now, t, { n: 22, flow: 0.12 });
    },
    law({ now, s }) {
      // 写着诫命的皮卷摊在那里，人一个个从旁边走开
      const t = ramp(s, 1, 6.6); sky(0.9); land(140); above(200, 0.35, now); haze(200, 140, 130, 70, 0.8); U.scroll(200, 134, 190, 88); for (let n = 0; n < 11; n++) { const e = n % 2 ? 1 : -1, q = cl(t * 1.5 - n * 0.05), Pt = curve([200 + (n - 5) * 13, 200 + (n % 3) * 6], [200 + (n - 5) * 13, 236], [200 + e * 90, 246], [200 + e * (170 + n * 9), 224 + rnd(n) * 34]); prints(Pt, q, LAMP, 1, 0.09); one(...Pt(q), LAMP, 6, lerp(1, 0.45, q), now); }
    },
    scatter({ now, s }) {
      const t = ramp(s, 0.8, 6.6); sky(0.9); land(84); W.circuit(now, { cy: 150, rx: 92, ry: 34, H: 13, h: () => 0, gate: () => 0, houses: 0.6, lit: 0.6 * (1 - t), temple: 0 }); for (let n = 0; n < 46; n++) { const th = rnd(n) * TAU, q = cl(t * 1.3 - rnd(n + 60) * 0.3), d = lerp(18 + 50 * rnd(n + 120), 210 + 130 * rnd(n + 180), q), x = 200 + Math.cos(th) * d * 1.25, y = 156 + Math.sin(th) * d * 0.42; if (q > 0.05) for (let m = 1; m < 5; m++) { ell(lerp(x, 200, m * 0.05), lerp(y, 156, m * 0.05), 1.5, 1.2); fill(`rgba(206,222,255,${0.6 - m * 0.12})`); } one(x, y, LAMP, 5, 1 - 0.35 * q, now); }
    },
    gather({ now, s }) {
      const t = ramp(s, 0.6, 7); sky(1); land(84); above(200, t, now); W.circuit(now, { cy: 150, rx: 92, ry: 34, H: 13, h: () => 0, gate: () => 0, houses: 0.6, lit: t, temple: t }); for (let n = 0; n < 46; n++) { const th = rnd(n) * TAU, q = cl(t * 1.35 - rnd(n + 60) * 0.35), d = lerp(210 + 130 * rnd(n + 180), 104 + 34 * rnd(n + 120), q), x = 200 + Math.cos(th) * d * 1.25, y = 160 + Math.sin(th) * d * 0.5; if (q < 0.97) for (let m = 1; m < 5; m++) { ell(lerp(x, 200, -m * 0.05), lerp(y, 160, -m * 0.05), 1.5, 1.5); fill(`rgba(255,226,158,${0.6 - m * 0.12})`); } one(x, y, LAMP, 5, 0.65 + 0.35 * q, now); }
    },
    redeem({ now, s }) {
      // 海分开，中间一条干地，一群人走过去
      const t = ramp(s, 0, 7); sky(1); land(110); above(200, 0.8, now); for (const e of [-1, 1]) { const X = (q, v) => 200 + e * lerp(lerp(34, 100, q), 640, v); path([[X(0, 0), 112], [X(1, 0), 300], [e < 0 ? L : R, 300], [e < 0 ? L : R, 70], [200 + e * 46, 78]]); g.closePath(); fill('#1c4f80'); ink('170,220,250', 1, 1.6); g.save(); g.clip(); for (let n = 0; n < 40; n++) { const y = 84 + rnd(n) * 200, x = 200 + e * (50 + rnd(n + 50) * 420); shape([[x - 16, y], [x + Math.sin(now + n) * 3, y - 5, x + 16, y]]); ink('190,230,252', 0.6, 1.2); } g.restore(); for (let n = 0; n < 7; n++) { const q = n / 6; ell(200 + e * lerp(42, 98, q), lerp(80, 262, q), 6 + 6 * q, 4 + 4 * q); fill('rgba(214,236,252,0.55)'); } } for (let n = 0; n < 34; n++) { const q = cl(t * 1.1 + rnd(n) * 0.5 - 0.42), z = 1 - q; one(200 + (rnd(n + 40) - 0.5) * lerp(40, 130, z), lerp(118, 268, z), LAMP, lerp(2.6, 6.6, z), q > 0 ? 1 : 0.001, now); }
    },
    before({ now, s }) {
      const t = ramp(s, 0.6, 5.4); U.hall({}); for (const e of [-1, 1]) U.cloth(200 + e * 82 - 32, 200 + e * 82 + 32, 34, 108, 'purple', now); U.throne(200, 214, 1.02); U.king(200, U.seatY(214, 1.02), 10); neh(lerp(6, 158, t), 250, 11, now); motes(lerp(6, 158, t), 240, 8, 110, -1.95, -1.2, now, 1, { n: 20, flow: 0.12 }); haze(200, 150, 120, 90, 0.5 * ramp(s, 4.5, 6.5));
    },
    cup({ now, s }) {
      const t = ramp(s, 1.4, 5.4); U.hall({ cols: [-300, -180, -60, 460, 580, 700], top: 6 }); U.table(210, 262, 250, 56); neh(64, 184, 15, now); const pour = ramp(s, 0.4, 1.4) * (1 - ramp(s, 5.4, 6.4)); U.jug(lerp(150, 158, pour), lerp(196, 148, pour), 1.05, 0.95 * pour); if (pour > 0.9) seg(212, 152, 214, 184, '190,50,90', 1, 3); at(216, 206, 0, () => U.cup(1, 0, 0, 1.9, 'gold', 0.1 + 0.9 * t)); U.cup(4, 296, 206, 1.2, 'gold', 0);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
