// 火马车冲上天，外衣飘下来；底下两座城的灯一座接一座暗了。
import { GOLD, LAMP, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, horse, spokes, at, fill, hills, ink, light, seg, sky, ground, flame, curve, house }) => ({ s, now }) => {
  sky(1); hills(228, -420, 820, 0.8); ground(232); const k = ramp(s, 0.4, 4.4), x = lerp(60, 214, k), y = lerp(214, 104, k ** 1.4), a = -0.42 * (1 - k * 0.35);
  for (let n = 0; n < 11; n++) curve((q) => [x - q * (70 + (n % 4) * 16) - 14, y + (n - 5) * 3.4 + q * q * 74 + Math.sin(q * 8 - now * 7 + n) * 6 * q], 0, 1, n % 2 ? '240,150,86' : GOLD, 0.8, 1.7); at(x, y, a, () => { for (const [d, z] of [[78, 0.86], [58, 1]]) horse(d, 25, 0.62 * z, now * 9, 1, ['#6a3f2a', GOLD, '255,226,158']); g.beginPath(); g.moveTo(-27, 5); g.quadraticCurveTo(-33, -24, 2, -28); g.lineTo(12, 5); g.closePath(); fill('#3a2c3a'); ink(GOLD, 1, 1.9); for (let n = 0; n < 4; n++) seg(-22 + n * 9, 2, -20 + n * 8, -18 - n * 2, GOLD, 0.6, 0.9); seg(12, 4, 40, 4, GOLD, 1, 2); spokes(-8, 12, 15, now * 6); for (let n = -1; n < 2; n++) flame(-12 + n * 13, -22, 26, 0.95); light(-4, -30, 5, GOLD, 1); });
  { const t = cl((s - 3) / 2.8); if (t > 0) at(150 + Math.sin(t * 7) * 13, lerp(110, 206, t), Math.sin(t * 6) * 0.4, () => { g.beginPath(); g.moveTo(-16, -7); g.quadraticCurveTo(0, -17, 16, -7); g.quadraticCurveTo(10, 5, 20, 17); g.quadraticCurveTo(0, 9, -19, 17); g.quadraticCurveTo(-9, 5, -16, -7); fill('#33466f'); ink(LAMP, 1, 1.4); for (let n = -1; n < 2; n++) seg(n * 6, -7, n * 9, 12, LAMP, 0.5, 0.8); }); }
  [[90, 4.4], [308, 5.4]].forEach(([X, t]) => { for (let n = 0; n < 4; n++) house(X - 30 + n * 20, 240, 17, [18, 27, 23, 16][n], 1 - ramp(s, t, t + 1)); });
});
