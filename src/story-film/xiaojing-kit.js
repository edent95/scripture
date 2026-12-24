// 《孝经》各章共用的布景件：树、民居、宫室、席子、人的光、贴着人的一圈敬意。画笔与规矩见 kit.js。
// 谁是哪种光：孔子 = 金；做儿女的、百姓 = 蓝白；父母、祖先 = 橙；天子 = 紫。孝、德行 = 金光。人就是一点干净的光，身上什么都不穿、下面什么都不托；守丧的麻衣叠好放在旁边（第 18 章）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp } from './kit.js';

export const ORA = '244,164,96', KING = '190,150,240', RED = '226,104,80', LEAF = '150,206,186', LAND = '#111a33', WALL = '#1b2747';

export const props = ({ g, at, ell, fill, ink, light, path, seg }) => {
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.4, `rgba(${c},${cl(a) * 0.4})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const ground = (y, x0 = L, x1 = R) => { g.fillStyle = LAND; g.fillRect(x0, y, x1 - x0, 500); seg(x0, y, x1, y, PALE, 0.7, 1.1); for (let n = 1; n < 7; n++) seg(x0, y + n * n * 2.6, x1, y + n * n * 2.6, PALE, 0.2 - n * 0.024, 0.6); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const bez = (x0, y0, cx, cy, x1, y1, n = 24) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const part = (pts, k) => pts.slice(0, Math.max(2, Math.round(cl(k) * pts.length)));
  /** 一个人：自己颜色的一点光，心里那份孝 gold 有多亮 */
  const who = (x, y, r, now, { c = LAMP, a = 1, gold = 0 } = {}) => { if (a <= 0.01) return; light(x, y, r * 1.4, c, a); if (gold > 0.01) for (let n = 0; n < 2; n++) glow(x, y, r * 1.35, r * 1.35, '255,172,44', gold * a); };
  /** 敬：贴着那个人的一圈柔光，慢慢亮起来，没有一道道的线 */
  const aura = (x, y, r, k, a = 1, c = GOLD) => { const A = cl(k) * a; if (A <= 0.01) return; const Q = r * 1.7; g.save(); g.translate(x, y); g.scale(Q, Q); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${0.12 * A})`); q.addColorStop(0.36, `rgba(${c},${0.26 * A})`); q.addColorStop(0.58, `rgba(${c},${0.62 * A})`); q.addColorStop(0.78, `rgba(${c},${0.26 * A})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  /** 一棵小树，底在原点 */
  const tree = (x, y, k, now, a = 1) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); dim(a, () => { seg(0, 0, 0, -26, PALE, 0.9, 2.4); const w = Math.sin(now * 0.8 + x) * 0.8; for (const [dx, dy, r] of [[-10, -28, 9], [10, -29, 9.5], [0, -39, 12.5]]) { ell(dx + w, dy, r, r * 0.92); fill('#1b3548'); ink(LEAF, 0.85, 1); g.beginPath(); g.arc(dx + w, dy, r * 0.6, 0.2, 1.9); ink(LEAF, 0.4, 0.7); } }); }); };
  /** 民居：土墙、草顶、亮着的窗 */
  const hut = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { path([[-24, 0], [-24, -26], [24, -26], [24, 0]]); g.closePath(); fill('#222d4a'); ink(PALE, 0.9, 1.2); for (let q = -21; q < 0; q += 5) seg(-23, q, 23, q, PALE, 0.16, 0.5); path([[-33, -24], [-17, -43], [17, -43], [33, -24]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 11; n++) seg(lerp(-17, 17, n / 11), -43, lerp(-32, 32, n / 11), -25, PALE, 0.34, 0.6); for (const [hx, hy, w, h] of [[-5, -17, 10, 17], [-19, -18, 8, 8], [11, -18, 8, 8]]) { g.beginPath(); g.rect(hx, hy, w, h); fill(lit > 0.02 ? `rgba(255,214,136,${0.12 + 0.8 * lit})` : '#080d1c'); ink(GOLD, 0.35 + 0.45 * lit, 0.8); } }); });
  /** 宫室：夯土台、柱子、翘起一点的大屋顶。底边中点在原点，宽 150 */
  const hall = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    for (const [w, y0, h] of [[84, 0, 9], [72, -9, 9]]) { g.beginPath(); g.rect(-w, y0 - h, w * 2, h); fill('#1a2544'); ink(PALE, 0.8, 1.1); for (let q = -w + 6; q < w; q += 9) seg(q, y0 - h + 2, q, y0 - 2, PALE, 0.2, 0.5); }
    for (let n = 0; n < 4; n++) seg(-13, -3 - n * 4.4, 13, -3 - n * 4.4, GOLD, 0.6, 0.9);
    g.beginPath(); g.rect(-60, -58, 120, 40); fill('#0c1327'); for (const q of [-58, -35, 35, 58]) { g.beginPath(); g.rect(q - 2.5, -58, 5, 40); fill('#2a3960'); ink(PALE, 0.85, 0.9); } for (const e of [-1, 1]) for (let n = 0; n < 4; n++) seg(e * 39 + e * n * 4.6, -54, e * 39 + e * n * 4.6, -20, PALE, 0.25, 0.6);
    g.beginPath(); g.moveTo(-82, -60); g.quadraticCurveTo(-54, -68, -42, -92); g.lineTo(42, -92); g.quadraticCurveTo(54, -68, 82, -60); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 20; n++) { const q = n / 20; seg(lerp(-42, 42, q), -91, lerp(-78, 78, q), -61, PALE, 0.32, 0.6); } seg(-44, -93, 44, -93, GOLD, 0.9, 2);
  }); });
  /** 席子：斜斜铺开的一块，有编纹和包边 */
  const mat = (x, y, w, c = GOLD) => { const P = [[x - w, y - 7], [x + w, y - 7], [x + w + 8, y + 7], [x - w - 8, y + 7]]; path(P); g.closePath(); fill('#2a3350'); ink(c, 0.85, 1.2); g.save(); path(P); g.closePath(); g.clip(); for (let n = -9; n < 18; n++) { seg(x - w + n * 8, y - 8, x - w + n * 8 - 14, y + 8, PALE, 0.22, 0.6); seg(x - w + n * 8 - 14, y - 8, x - w + n * 8, y + 8, PALE, 0.22, 0.6); } g.restore(); };
  return { glow, ground, dim, bez, part, who, aura, tree, hut, hall, mat };
};
