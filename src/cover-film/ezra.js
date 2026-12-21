// 一长串光从东边走回来，根基的石头一块块放好。
import { GOLD, LAMP, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ dawn, hills, seg, sky, ground, bricks, curve, crowd }) => ({ s }) => {
  sky(1); dawn(0.22 * ramp(s, 3, 6.4)); hills(172, -420, 820, 0.8); ground(176); const F = (k) => [lerp(352, 214, k) + Math.sin(k * 8) * 30 * (1 - k * 0.5), lerp(172, 218, k)]; curve(F, 0, 1, GOLD, 0.45, 1, 1); crowd(18, (n) => { const t = cl((s - 0.2 - n * 0.18) / 3.6); return t > 0 && [...F(t * (1 - n * 0.03)), 1, n % 3 ? LAMP : GOLD]; }, LAMP, 3.2);
  bricks(72, 254, 9, 3, 28, 15, (c, r) => { const t = ramp(s, 1.4 + (c + r * 9) * 0.17, 2 + (c + r * 9) * 0.17); return t > 0.01 && r * 2 + c < 13 && [0, -46 * (1 - t), 0, t]; }); { const g0 = ramp(s, 5, 6.6); for (const [x, w, h] of [[100, 0, 70], [160, 0, 70], [220, 0, 70], [280, 0, 70]]) for (let n = 0; n < 8 * g0; n++) seg(x, 204 - n * 9, x, 199 - n * 9, GOLD, 0.75, 1.5); if (g0 > 0.3) for (let n = 0; n < 23 * g0; n++) seg(98 + n * 8, 130, 102 + n * 8, 130, GOLD, 0.75, 1.5); }
});
