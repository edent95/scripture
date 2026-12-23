// 《论语》几篇共用的布景：屋、宫室、树、席子、竹简、矮几、灯、马车。画法和《孝经》《大学》一致。
// 谁是哪种光（全书一致）：孔子、君子、仁 = 金；学生和一般人 = 蓝白，子贡 = 青；父母、祖先 = 橙；君主 = 紫。讨好人的漂亮样子 = 粉；过错、作乱 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, seeded } from './kit.js';

export const ORA = '244,164,96', KING = '190,150,240', TEAL = '112,214,206', PINK = '244,150,190', RED = '226,104,80', LEAF = '150,206,186', LAND = '#111a33', WALL = '#1b2747', BROWN = '#3a3524';
export const RND = (() => { const r = seeded(211); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;

export function props(K) {
  const { g, at, ell, fill, horse, ink, light, path, ring, seg, spokes } = K;
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01 || rx <= 0 || ry <= 0) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.4, `rgba(${c},${cl(a) * 0.4})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const ground = (y) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 7; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.024, 0.6); };
  const bez = (x0, y0, cx, cy, x1, y1, n = 30) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const part = (pts, k) => pts.slice(0, Math.max(2, Math.round(cl(k) * pts.length)));
  /** 折线上 0 到 1 的一点 */
  const along = (pts, k) => { const m = cl(k) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(m)); return [lerp(pts[i][0], pts[i + 1][0], m - i), lerp(pts[i][1], pts[i + 1][1], m - i)]; };
  const rays = (x, y, r0, r1, n, c, a, rot = 0) => { for (let m = 0; m < n; m++) { const t = (m / n) * TAU + rot; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * r1, y + Math.sin(t) * r1, c, a, 1.3); } };
  /** 君子、孔子：金光，外面一圈 */
  const sage = (x, y, r, now, a = 1) => { glow(x, y, r * 7, r * 7, GOLD, 0.4 * a); light(x, y, r, GOLD, a); ring(x, y, r * 1.9 + Math.sin(now * 1.6) * 0.5, GOLD, 0.8 * a, 1.1); };
  const tree = (x, y, k, now, a = 1) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); dim(a, () => { seg(0, 0, 0, -26, PALE, 0.9, 2.4); const w = Math.sin(now * 0.8 + x) * 0.8; for (const [dx, dy, r] of [[-10, -28, 9], [10, -29, 9.5], [0, -39, 12.5]]) { ell(dx + w, dy, r, r * 0.92); fill('#1b3548'); ink(LEAF, 0.85, 1); g.beginPath(); g.arc(dx + w, dy, r * 0.6, 0.2, 1.9); ink(LEAF, 0.4, 0.7); } }); }); };
  /** 民居：土墙、草顶、亮着的窗。底边中点在原点，宽 66 */
  const hut = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { path([[-24, 0], [-24, -26], [24, -26], [24, 0]]); g.closePath(); fill('#222d4a'); ink(PALE, 0.9, 1.2); for (let q = -21; q < 0; q += 5) seg(-23, q, 23, q, PALE, 0.16, 0.5); path([[-33, -24], [-17, -43], [17, -43], [33, -24]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 11; n++) seg(lerp(-17, 17, n / 11), -43, lerp(-32, 32, n / 11), -25, PALE, 0.34, 0.6); for (const [hx, hy, w, h] of [[-5, -17, 10, 17], [-19, -18, 8, 8], [11, -18, 8, 8]]) { g.beginPath(); g.rect(hx, hy, w, h); fill(lit > 0.02 ? `rgba(255,214,136,${0.12 + 0.8 * lit})` : '#080d1c'); ink(GOLD, 0.35 + 0.45 * lit, 0.8); } }); });
  /** 敞开一面的屋子，看得见里面。底边中点 (x, y)，半宽 w，墙高 h */
  const home = (x, y, w, h) => { g.beginPath(); g.rect(x - w, y - h, w * 2, h); fill('#151d37'); glow(x, y - h * 0.4, w, h * 0.8, ORA, 0.22); path([[x - w - 18, y - h + 2], [x - w * 0.72, y - h - 34], [x + w * 0.72, y - h - 34], [x + w + 18, y - h + 2]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 22; n++) seg(lerp(x - w * 0.72, x + w * 0.72, n / 22), y - h - 33, lerp(x - w - 14, x + w + 14, n / 22), y - h + 1, PALE, 0.26, 0.6); for (const e of [-1, 1]) { g.beginPath(); g.rect(x + e * w - 3, y - h + 2, 6, h - 2); fill('#26345a'); ink(PALE, 0.8, 1); } seg(x - w, y - h + 7, x + w, y - h + 7, GOLD, 0.6, 1.1); };
  /** 宫室：夯土台、柱子、大屋顶。底边中点在原点，宽 168 */
  const hall = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    for (const [w, y0, h] of [[84, 0, 9], [72, -9, 9]]) { g.beginPath(); g.rect(-w, y0 - h, w * 2, h); fill('#1a2544'); ink(PALE, 0.8, 1.1); for (let q = -w + 6; q < w; q += 9) seg(q, y0 - h + 2, q, y0 - 2, PALE, 0.2, 0.5); }
    for (let n = 0; n < 4; n++) seg(-13, -3 - n * 4.4, 13, -3 - n * 4.4, GOLD, 0.6, 0.9);
    g.beginPath(); g.rect(-60, -58, 120, 40); fill('#0c1327'); for (const q of [-58, -35, 35, 58]) { g.beginPath(); g.rect(q - 2.5, -58, 5, 40); fill('#2a3960'); ink(PALE, 0.85, 0.9); } for (const e of [-1, 1]) for (let n = 0; n < 4; n++) seg(e * 39 + e * n * 4.6, -54, e * 39 + e * n * 4.6, -20, PALE, 0.25, 0.6);
    g.beginPath(); g.moveTo(-82, -60); g.quadraticCurveTo(-54, -68, -42, -92); g.lineTo(42, -92); g.quadraticCurveTo(54, -68, 82, -60); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 20; n++) { const q = n / 20; seg(lerp(-42, 42, q), -91, lerp(-78, 78, q), -61, PALE, 0.32, 0.6); } seg(-44, -93, 44, -93, GOLD, 0.9, 2);
  }); });
  /** 席子 */
  const mat = (x, y, w, c = GOLD, a = 0.85) => { const P = [[x - w, y - 6], [x + w, y - 6], [x + w + 7, y + 6], [x - w - 7, y + 6]]; path(P); g.closePath(); fill('#2a3350'); ink(c, a, 1.2); g.save(); path(P); g.closePath(); g.clip(); for (let q = -w - 20; q < w + 20; q += 8) { seg(x + q, y - 7, x + q - 12, y + 7, PALE, 0.22, 0.6); seg(x + q - 12, y - 7, x + q, y + 7, PALE, 0.22, 0.6); } g.restore(); };
  /** 一片竹简，中间在 (x, y)；lit 学会了多少（变金） */
  const slip = (x, y, w, h, lit = 0, rot = 0) => at(x, y, rot, () => { g.beginPath(); g.rect(-w / 2, -h / 2, w, h); fill('#4a4330'); if (lit > 0.01) fill(`rgba(${GOLD},${0.75 * cl(lit)})`); ink(GOLD, 0.45 + 0.5 * cl(lit), 0.8); });
  /** 摊开的一卷竹简，左下角 (x, y) */
  const slips = (x, y, w, h, lit = 0) => { const n = Math.floor(w / 4.4); for (let m = 0; m < n; m++) slip(x + m * 4.4 + 2, y - h / 2, 3.6, h, lit); for (const q of [0.25, 0.75]) seg(x, y - h * q, x + n * 4.4, y - h * q, PALE, 0.6, 0.6); ell(x + n * 4.4 + 3, y - h / 2, 3.6, h / 2 + 0.5); fill('#4a4330'); ink(GOLD, 0.9, 0.8); };
  /** 矮几，桌面中点 (x, y) */
  const desk = (x, y, w, h = 18) => { g.beginPath(); g.rect(x - w, y, w * 2, 4.5); fill(BROWN); ink(GOLD, 0.95, 1); for (const e of [-1, 1]) seg(x + e * (w - 5), y + 4.5, x + e * (w - 5), y + h, GOLD, 0.9, 2.2); };
  /** 碗，底在 (x, y)；food 盛了多少，warm 有没有热气 */
  const bowl = (x, y, r, food = 0.6, warm = 0, now = 0) => { if (food > 0) { ell(x, y - r * 0.8, r * 0.85, r * 0.6 * food, 0, Math.PI, TAU); fill('#e6d3a0'); } g.beginPath(); g.moveTo(x - r, y - r * 0.8); g.quadraticCurveTo(x - r * 0.7, y, x - r * 0.3, y); g.lineTo(x + r * 0.3, y); g.quadraticCurveTo(x + r * 0.7, y, x + r, y - r * 0.8); g.closePath(); fill('#26345a'); ink(GOLD, 0.95, 1.1); if (warm > 0) for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q <= 14; q += 2) g.lineTo(x + e * r * 0.35 + Math.sin(q * 0.5 + now * 2 + e) * 1.8, y - r * 1.3 - q); ink(LAMP, 0.55 * warm, 0.9); } };
  /** 立灯，脚在 (x, y) */
  const lamp = (x, y, h, lit, now) => { seg(x, y, x, y - h, GOLD, 0.95, 2.2); ell(x, y + 1, h * 0.22, 3.4); fill(BROWN); ink(GOLD, 0.9, 1); ell(x, y - h, h * 0.2, 3.4); fill(BROWN); ink(GOLD, 0.95, 1.1); if (lit > 0.01) { glow(x, y - h - 8, 46 * lit, 46 * lit, ORA, 0.45); light(x, y - h - 8 + Math.sin(now * 7 + x) * 0.5, 4 * lit, GOLD, lit); } };
  /** 一匹马拉的车，轮心在 (x, y - 13k)，头朝右 */
  const cart = (x, y, k, t, roll) => { horse(x + 58 * k, y, k * 0.8, t); at(x, y, 0, () => { g.scale(k, k); seg(10, -20, 50, -25, GOLD, 0.9, 1.8); path([[-22, -18], [20, -18], [22, -36], [16, -36], [14, -26], [-20, -26]]); g.closePath(); fill(BROWN); ink(GOLD, 0.95, 1.2); for (let q = -16; q < 14; q += 6) seg(q, -25, q, -19, GOLD, 0.5, 0.7); spokes(0, -13, 13, roll, PALE, 1); }); };
  const jag = (pts, a, w = 1.8) => { path(pts); ink(RED, a, w); };
  return { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, slips, desk, bowl, lamp, cart, jag };
}
