// 号角响起，云从中间打开，光照到地上的人。
import { GOLD, LAMP, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, clouds, hills, ink, light, sky, ground, rays, horn, crowd }) => ({ s, now }) => {
  sky(1); const o = ramp(s, 2.2, 5); light(200, 70, 26, GOLD, 0.8 * o); rays(200, 60, 24, 190, 34, 0.55 * o, 0.12, Math.PI - 0.12); g.save(); g.translate(0, 62); clouds(1, 74 * o); g.restore(); hills(232, -420, 820, 0.8); ground(236); for (let n = 0; n < 6; n++) { const t = (now * 0.45 + n / 6) % 1; g.beginPath(); g.arc(152, 158, 10 + t * 110, -1.2, 0.1); ink(GOLD, 0.8 * (1 - t) * ramp(s, 0.4, 1.2), 1.5); } horn(54, 204, 0.98, -0.12); crowd(16, (n) => [188 + (n % 8) * 20, 228 + (n >> 3) * 13 - 6 * o * Math.abs(Math.sin(now + n)), 0.55 + 0.45 * o, n % 3 ? LAMP : GOLD], LAMP, 3.4);
});
