// 《入菩萨行论》各品共用的颜色和小件（第 2 品起用；第 1 品写在自己的文件里，说法一样）。
// 光的说法（全书一致）：菩提心和发了菩提心的人 = 金；寂天自己 = 小一点的金光；众生 = 蓝白；恶、痛苦、折磨、阎魔的差役 = 红；
// 普通的亲人、喜欢的人 = 橙，讨厌的人 = 淡紫；佛和天神不画样子，只是高处（或莲座上）没有轮廓的白光；佛像也只画成龛里的一团光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp } from './kit.js';

export const RED = '226,104,80', ORA = '244,164,96', WHITE = '255,244,214', LEAF = '142,200,170', FOOD = '226,206,150', VIO = '176,150,226', SAFF = '232,150,72', PINK = '236,150,170', AQUA = '150,220,230', LAND = '#111a33', WALL = '#17233f';
export const mod = (a, m) => ((a % m) + m) % m;

/** K 是 kit.js 交给布景的那一套画笔；返回这本书常用的小件 */
export function tools(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const ground = (y) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01 || rx <= 0.5 || ry <= 0.5) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const pt = (x, y, r, c, a = 1, now = 0) => light(x, y, r * (1 + 0.06 * Math.sin(now * 2.2 + x)), c, a);
  /** 一点光从一种颜色变成另一种 */
  const mix = (x, y, r, c0, c1, k, a = 1, now = 0) => { pt(x, y, r, c0, a * (1 - cl(k)), now); pt(x, y, r, c1, a * cl(k), now); };
  const mote = (x, y, r, c, a) => { if (a <= 0.01 || r <= 0.05) return; ell(x, y, r, r); fill(`rgba(${c},${cl(a)})`); };
  const curve = (x0, y0, cx, cy, x1, y1, n = 20) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const part = (pts, q) => pts.slice(0, Math.max(2, Math.ceil(cl(q) * pts.length)));
  /** 一根线从 (x0, y0) 长到 (x1, y1)，中间拱起 lift；q 长了多少 */
  const thread = (x0, y0, x1, y1, q, c = GOLD, a = 0.6, w = 0.9, lift = 14) => { if (q <= 0.01 || a <= 0.01) return; path(part(curve(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - lift, x1, y1), q)); ink(c, a, w); };
  /** 沿着线一直流的小光点 */
  const flowing = (pts, now, c, a, r = 1.2, n = 3, v = 0.3, off = 0) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = mod(now * v + m / n + off, 1), [x, y] = pts[Math.min(pts.length - 1, Math.floor(t * pts.length))]; mote(x, y, r, c, a * Math.sin(Math.PI * t) ** 0.5); } };
  /** 碗：口沿中点在 (x, y)。full 里面盛了多少 */
  const bowl = (x, y, k, full = 0, c = GOLD) => { if (full > 0.03) { ell(x, y, 5.4 * k, 4.2 * k * cl(full), 0, Math.PI, TAU); fill(`rgba(${c},0.95)`); if (c === GOLD) glow(x, y - 2 * k, 11 * k, 9 * k, GOLD, 0.5 * cl(full)); } g.beginPath(); g.ellipse(x, y, 6.6 * k, 5.2 * k, 0, 0, Math.PI); g.closePath(); fill('#1a2747'); ink(PALE, 0.9, 0.9); seg(x - 6.6 * k, y, x + 6.6 * k, y, PALE, 0.9, 0.9); };
  const flame = (x, y, w, h, c, a, now, n = 0) => { if (a <= 0.01 || h <= 0.3) return; const q = h * (0.8 + 0.2 * Math.sin(now * 5 + n * 1.7)), sw = Math.sin(now * 3 + n) * w * 0.4; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.9, y - q * 0.5, x + sw, y - q); g.quadraticCurveTo(x + w * 0.9, y - q * 0.4, x + w, y); g.closePath(); fill(`rgba(${c},${0.42 * cl(a)})`); ink(c, 0.9 * a, 1); };
  /** 草顶的小屋，底边中点在 (x, y) */
  const hut = (x, y, k, c, now) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-26, -30, 52, 30); fill(WALL); ink(PALE, 0.8, 1.1); g.beginPath(); g.moveTo(-36, -27); g.quadraticCurveTo(-20, -54, 0, -57); g.quadraticCurveTo(20, -54, 36, -27); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -5; n <= 5; n++) seg(n * 2.4, -55, n * 6.2, -28, PALE, 0.3, 0.6); g.beginPath(); g.rect(-6, -21, 12, 21); fill(`rgba(${c},${0.75 + 0.1 * Math.sin(now * 1.7)})`); ink(c, 0.9, 1); });
  /** 高处没有样子的光：佛、天神 */
  const high = (x, y, r, a, now, n = 0) => { if (a <= 0.01) return; glow(x, y, r * 7, r * 7, WHITE, 0.5 * a * (0.85 + 0.15 * Math.sin(now * 1.1 + n))); pt(x, y, r, WHITE, 0.95 * a, now); for (let m = 0; m < 3; m++) ring(x, y, r * 2.2 + m * r * 1.4, WHITE, a * (0.3 - m * 0.08), 0.7); };
  /** 切面的小宝石，中心在 (x, y) */
  const jewel = (x, y, r, c, a = 1) => { if (a <= 0.01 || r <= 0.1) return; path([[x - r, y - r * 0.4], [x - r * 0.5, y - r * 1.1], [x + r * 0.5, y - r * 1.1], [x + r, y - r * 0.4], [x, y + r * 0.9]]); g.closePath(); fill(`rgba(${c},${0.35 * cl(a)})`); ink(c, a, 0.9); seg(x - r, y - r * 0.4, x + r, y - r * 0.4, c, 0.6 * a, 0.5); };
  /** 莲花座：花瓣的底边中点在 (x, y) */
  const lotus = (x, y, k = 1, c = LAMP, f = '#22345c') => { for (const n of [-2.4, 2.4, -1.25, 1.25, 0]) { const bx = x + n * 4.4 * k, tx = x + n * 10.5 * k, ty = y - (19 - Math.abs(n) * 4.6) * k, mx = (bx + tx) / 2, my = (y + ty) / 2 + 2.5 * k, w = 6.4 * k; g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(mx - w, my, tx, ty); g.quadraticCurveTo(mx + w, my, bx, y); g.closePath(); fill(f); ink(c, 0.9, 0.9); seg(bx, y, lerp(bx, tx, 0.6), lerp(y, ty, 0.6), c, 0.35, 0.5); } seg(x - 13 * k, y, x + 13 * k, y, c, 0.8, 0.9); };
  /** 莲座上的一团光（如来）。gold：涂了香以后里面透出金色 */
  const seat = (x, y, k, now, a = 1, gold = 0) => { lotus(x, y, k); glow(x, y - 40 * k, 27 * k, 31 * k, WHITE, 0.55 * a); glow(x, y - 40 * k, 17 * k, 20 * k, GOLD, 0.7 * gold * a); pt(x, y - 38 * k, 5 * k, gold > 0.5 ? GOLD : WHITE, 0.97 * a, now); };
  /** 经书：架子上一叠贝叶，架脚在 (x, y) */
  const book = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); glow(0, -14, 34, 20, GOLD, 0.5); g.beginPath(); g.rect(-24, -5, 48, 3); fill(WALL); ink(PALE, 0.9, 1); for (const e of [-19, 19]) seg(e, -2, e * 1.08, 0, PALE, 0.9, 1.4); for (let n = 0; n < 4; n++) { g.beginPath(); g.roundRect(-20 + n * 0.6, -8.4 - n * 3, 40 - n * 1.2, 2.8, 1.4); fill(n === 3 ? '#4a4636' : '#2c2e40'); ink(FOOD, n === 3 ? 1 : 0.7, 0.8); } for (const e of [-8, 8]) { g.beginPath(); g.rect(e - 1.1, -18.2, 2.2, 13); fill('rgba(226,104,80,0.75)'); ink(GOLD, 0.9, 0.6); } for (let n = 0; n < 9; n++) if (n !== 2 && n !== 6) seg(-17 + n * 4, -16.2, -14.6 + n * 4, -16, GOLD, 0.95, 0.6); });
  /** 佛塔：底边中点在 (x, y) */
  const stupa = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [w, y0] of [[76, 0], [62, -8], [50, -16]]) { g.beginPath(); g.rect(-w / 2, y0 - 8, w, 8); fill(WALL); ink(PALE, 0.8, 1); } g.beginPath(); g.moveTo(-22, -24); g.bezierCurveTo(-27, -60, 27, -60, 22, -24); g.closePath(); fill('#1c2a4e'); ink(PALE, 0.9, 1.2); for (let n = 1; n < 4; n++) { g.beginPath(); g.ellipse(0, -24 - n * 6, 22.5 - n * n * 1.2, 3, 0, 0, Math.PI); ink(PALE, 0.28, 0.6); } g.beginPath(); g.rect(-6, -58, 12, 8); fill(WALL); ink(GOLD, 0.9, 1); seg(0, -58, 0, -86, GOLD, 0.95, 1.4); for (let n = 0; n < 4; n++) seg(-7 + n * 1.6, -63 - n * 5, 7 - n * 1.6, -63 - n * 5, GOLD, 0.9, 1.3); ell(0, -88, 2, 2); fill(`rgba(${GOLD},1)`); });
  /** 一件恶事：一小团带刺的暗红 */
  const knot = (x, y, r, a = 1, now = 0, n = 0) => { if (a <= 0.01) return; ell(x, y, r, r * 0.85); fill(`rgba(58,18,26,${cl(a)})`); ink(RED, 0.9 * a, 1); for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + n * 1.3 + Math.sin(now * 0.8 + n) * 0.15; seg(x + Math.cos(t) * r, y + Math.sin(t) * r * 0.85, x + Math.cos(t) * r * 1.7, y + Math.sin(t) * r * 1.5, RED, 0.8 * a, 0.9); } };
  /** 一朵小花：五个点围着一个金心 */
  const bloom = (x, y, r, c, a = 1, turn = 0) => { for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + turn; mote(x + Math.cos(t) * r * 1.2, y + Math.sin(t) * r * 1.2, r * 0.62, c, 0.95 * a); } mote(x, y, r * 0.45, GOLD, a); };
  return { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, lotus, seat, book, stupa, knot, bloom, lerp };
}
