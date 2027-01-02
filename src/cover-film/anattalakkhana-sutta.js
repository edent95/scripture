// 五个水泡升上来，一个个散掉；散了又冒出新的，一个也留不住。
import { GOLD, LAMP, PALE, TAU, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ ell, fill, ink, moon, seg, sky, water }) => ({ s, now }) => {
  sky(1); moon(292, 70, 1, 0); water(0, 1, 0.03, 206); const T = [1.8, 2.6, 3.4, 4.2, 5];
  [[82, 150, 24], [140, 112, 30], [204, 152, 36], [262, 126, 27], [320, 160, 22]].forEach(([x, y0, r], n) => { const up = ramp(s, 0.1 + n * 0.15, 1.6 + n * 0.15), y = lerp(214, y0, up) + Math.sin(now * 1.2 + n) * 3, born = n < 3 ? ramp(s, T[n] + 1.1, T[n] + 2.5) : 0, y1 = lerp(214, y0 + 14, born) + Math.sin(now * 1.2 + n) * 3, p = cl((s - T[n]) / 0.9); if (born > 0.02) { ell(x, y1, r * 0.8 * born, r * 0.8 * born); fill('rgba(206,222,255,0.09)'); ink(n % 2 ? GOLD : LAMP, 1, 1.6); ell(x, y1, r * 0.62 * born, r * 0.62 * born, 0, 3.5, 4.6); ink(LAMP, 0.95, 1.8); }
  else if (p < 0.05) { const w = 1 + 0.04 * Math.sin(now * 3 + n); ell(x, y, r * w * up, (r / w) * up); fill('rgba(206,222,255,0.09)'); ink(n % 2 ? LAMP : GOLD, 1, 1.6); ell(x, y, r * 0.8 * up, r * 0.8 * up, 0, 3.5, 4.6); ink(LAMP, 0.95, 1.8); ell(x + r * 0.35, y + r * 0.35, r * 0.2, r * 0.13, -0.7); ink(PALE, 0.6, 0.8); } else for (let q = 0; q < 14; q++) { const a = (q / 14) * TAU, d = r * (1 + p * 0.55); seg(x + Math.cos(a) * d, y + Math.sin(a) * d, x + Math.cos(a) * (d + 6 - p * 2), y + Math.sin(a) * (d + 6 - p * 2), n % 2 ? LAMP : GOLD, 0.9 - p * 0.5, 1.3); } });
  water(2, 8, 0.03, 206); for (let n = 0; n < 5; n++) for (let q = 0; q < 3; q++) { ell([82, 140, 204, 262, 320][n], 226, 9 + q * 9 + Math.sin(now + q) * 1.5, 2 + q * 1.6); ink(GOLD, 0.5 - q * 0.13, 0.9); }
});
