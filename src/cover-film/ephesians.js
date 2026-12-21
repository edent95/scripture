// 隔在中间的墙一块块拆掉，两边的光走到一起，合成一圈。
import { GOLD, LAMP, TAU, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ hills, light, sky, ground, rays, bricks, crowd }) => ({ s, now }) => {
  sky(1); hills(226, -420, 820, 0.7); ground(232); const k = ramp(s, 0.8, 3.6), m = ramp(s, 3, 5.8); crowd(28, (n) => { const d = n % 2 ? 1 : -1, r = n >> 1, a = (n / 28) * TAU + now * 0.1, x0 = 200 + d * (52 + (r % 5) * 21), y0 = 176 + Math.floor(r / 5) * 21; return [lerp(x0, 200 + Math.cos(a) * 70, m), lerp(y0, 160 + Math.sin(a) * 58, m), 1, d < 0 ? GOLD : LAMP]; }, GOLD, 4);
  bricks(170, 234, 3, 11, 20, 14, (c, r) => { const t = cl(k * 2 - (10 - r) * 0.1 - c * 0.04), d = (r + c) % 2 ? 1 : -1; return t < 1 && [d * 105 * t, (r * 14 - 4) * t * t - Math.sin(Math.PI * t) * 26, d * t * 2.4, 1 - t * 0.55]; }); light(200, 160, 13, GOLD, m); rays(200, 160, 18, 44, 24, 0.8 * m);
});
