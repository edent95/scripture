// 木轭绷紧，从中间断开，两点光走出来，往前去。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, dawn, fill, hills, ink, light, sky, ground, rays, curve }) => ({ s, now }) => {
  sky(1); dawn(0.25 * ramp(s, 3.4, 6)); hills(220, -420, 820, 0.8); ground(224); const br = ramp(s, 2.2, 3.4), sh = s < 2.3 ? Math.sin(now * 28) * 1.6 * ramp(s, 0.6, 2.2) : 0;
  for (const d of [-1, 1]) at(200 + d * (4 + 13 * br), 122 + sh + br * 40, d * br * 0.62, () => { g.beginPath(); g.moveTo(0, -11); if (br > 0.01) { g.lineTo(d * 5, -5); g.lineTo(-d * 3, 0); g.lineTo(d * 6, 5); } g.lineTo(0, 9); g.bezierCurveTo(d * 28, 9, d * 40, -9, d * 66, -3); g.bezierCurveTo(d * 88, 0, d * 104, 6, d * 116, 2); g.lineTo(d * 116, -12); g.bezierCurveTo(d * 90, -9, d * 70, -28, d * 48, -22); g.quadraticCurveTo(d * 20, -16, 0, -11); g.closePath(); fill('#22345c'); ink(GOLD, 1, 2.1); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(d * 10, -6 + n * 4); g.bezierCurveTo(d * 40, -12 + n * 4, d * 70, -16 + n * 4, d * 110, -8 + n * 3); ink(PALE, 0.35, 0.8); } g.beginPath(); g.moveTo(d * 36, -8); g.bezierCurveTo(d * 32, 64, d * 90, 64, d * 86, 0); ink(GOLD, 1, 3); });
  if (br > 0 && br < 1) rays(200, 122, 10, 60 * br, 18, 1 - br); const go = ramp(s, 3.4, 6.4); for (const d of [-1, 1]) { const F = (k) => [200 + d * lerp(62, 20, k), lerp(168, 248, Math.sin(k * 1.57))]; light(...F(go), 6.4, d < 0 ? GOLD : LAMP, 1); curve(F, 0, go, d < 0 ? GOLD : LAMP, 0.4, 1, 1); } rays(200, 224, 20, 100, 30, 0.6 * go, Math.PI, TAU);
});
