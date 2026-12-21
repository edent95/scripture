// 纸上只写了两行就停了笔；两点光从两边走来，当面相见。
import { GOLD, LAMP, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, ell, fill, hills, ink, light, path, seg, sky, ground, page, curve }) => ({ s }) => {
  sky(1); hills(214, -420, 820, 0.7); ground(218); const k = ramp(s, 0.3, 2.2), m = ramp(s, 2.8, 5.6); at(182, 124, -0.06, () => { page(-60, -56, 120, 112, 6, k / 3); }); at(292, 192, 0, () => { g.beginPath(); g.moveTo(-9, -30); g.lineTo(9, -30); g.lineTo(9, -20); g.bezierCurveTo(28, -14, 26, 8, 20, 14); g.lineTo(-20, 14); g.bezierCurveTo(-26, 8, -28, -14, -9, -20); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.9); ell(0, -30, 9, 2.8); fill('#070b17'); ink(GOLD, 1, 1.3); seg(-18, -2, 18, -2, GOLD, 0.7, 1); }); const px = lerp(130 + k * 86, 292, ramp(s, 2.2, 3.2)), py = lerp(90 + (k > 0.5 ? 16 : 0), 166, ramp(s, 2.2, 3.2)); at(px, py, lerp(0.5, 0.16, ramp(s, 2.2, 3.2)), () => { path([[0, 0], [-3, -12], [-2.4, -66], [2.4, -66], [3, -12]]); g.closePath(); fill('#34456f'); ink(GOLD, 1, 1.4); });
  curve((q) => [lerp(20, 380, q), 244 + Math.sin(q * 7) * 4], 0, 1, GOLD, 0.6, 1, 1); light(lerp(30, 190, m), 238, 6.6, GOLD, 1); light(lerp(370, 211, m), 238, 6.6, LAMP, 1); for (let n = 0; n < 4; n++) { ell(200, 238, 24 + n * 10, 14 + n * 5); ink(GOLD, ramp(s, 5.2, 6.4) * (0.85 - n * 0.2), 1.2); }
});
