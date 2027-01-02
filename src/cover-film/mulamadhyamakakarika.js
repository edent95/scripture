// 左边是实心的「有」，右边是虚线的「无」，一点光从中间走过去。
import { GOLD, LAMP, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, hills, ink, light, path, sky, ground, rays }) => ({ s, now }) => {
  sky(1); hills(168, -420, 820, 0.6); ground(168);
  const go = ramp(s, 0.8, 5.6); for (const d of [-1, 1]) { path([[200 + d * 7, 168], [200 + d * 58, 330]]); ink(GOLD, 0.85, 1.3); }
  light(104, 132, 16, GOLD, 0.5); ell(104, 132, 34, 34); fill('#d9b25f'); ink(GOLD, 1, 1.6); for (let n = 1; n < 6; n++) { ell(104 - n * 1.4, 132, 34 - n * 3, 34, 0, Math.PI / 2, Math.PI * 1.5); ink('112,92,56', 0.5, 0.8); }
  for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU + now * 0.06; g.beginPath(); g.arc(296, 132, 34, a, a + 0.15); ink(LAMP, 0.95, 1.7); }
  for (let n = 0; n < 15; n++) { const k = n / 15; if (k > go) break; const y = lerp(262, 172, k ** 0.7), z = lerp(1, 0.2, k ** 0.7); ell(200 + (n % 2 ? 7 : -7) * z, y, 3.4 * z, 6 * z); fill(`rgba(${GOLD},${0.35 + 0.5 * k})`); }
  light(200, lerp(262, 166, go ** 0.7) - 6, lerp(7, 4.4, go), GOLD, 1); rays(200, 160, 9, 26, 15, ramp(s, 4.8, 6.4), Math.PI, TAU);
});
