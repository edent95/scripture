// 从 door-80-app src/film/math.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
export const W = 390;
export const H = 780;
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x) => { const k = cl(x); return k * k * (3 - 2 * k); };
/** 第 s 秒走到 a → b 这一段的哪里（0–1，缓进缓出） */
export const ramp = (s, a, b) => ease((s - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], cl(k)))).join(',')})`; };
export const near = (p, x, y, r) => Math.hypot(p[0] - x, p[1] - y) < r;
/** 固定种子的随机数：同一幕每次画出来一样 */
export function seeded(n) { let s = n; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
