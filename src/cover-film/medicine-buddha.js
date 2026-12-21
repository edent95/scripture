// 钵里的药、上面的琉璃珠，十二道光一道道亮起来。
import { GOLD, LAMP, PALE, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, ink, light, seg, sky, ground }) => ({ s }) => {
  sky(1); ground(240); const y = 126;
  for (let n = 0; n < 12; n++) { const t = ramp(s, 0.8 + n * 0.36, 1.5 + n * 0.36), a = -Math.PI / 2 + (n / 12) * TAU; if (t < 0.01) continue; for (const d of [-0.05, 0, 0.05]) seg(200 + Math.cos(a + d) * 35, y + Math.sin(a + d) * 35, 200 + Math.cos(a + d * 0.4) * (35 + 38 * t), y + Math.sin(a + d * 0.4) * (35 + 38 * t), d ? GOLD : LAMP, 0.85, 1.1); light(200 + Math.cos(a) * 80, y + Math.sin(a) * 80, 3.2, GOLD, t); }
  light(200, y, 15, LAMP, 0.6); for (let n = 0; n < 6; n++) { ell(200, y, 27 - n * 4.4, 27); ink(n ? LAMP : GOLD, n ? 0.45 : 1, n ? 0.7 : 1.7); ell(200, y, 27, 27 - n * 4.4); ink(LAMP, 0.3, 0.6); } light(191, y - 11, 2.4, LAMP, 0.9);
  for (const [x, h] of [[182, 8], [200, 12], [218, 8]]) { ell(x, 206 - h * 0.6, 9, 11); fill('#22345c'); ink(GOLD, 0.95, 1.1); seg(x, 195 - h * 0.6, x, 214 - h * 0.6, GOLD, 0.5, 0.7); }
  g.beginPath(); g.moveTo(152, 204); g.bezierCurveTo(154, 246, 246, 246, 248, 204); g.closePath(); fill('#17233f'); ink(GOLD, 1, 1.8); ell(200, 204, 48, 6); ink(GOLD, 0.95, 1.2); for (let n = 1; n < 5; n++) { g.beginPath(); g.moveTo(153 + n * 3, 204 + n * 6); g.quadraticCurveTo(200, 212 + n * 7, 247 - n * 3, 204 + n * 6); ink(PALE, 0.4, 0.7); }
});
