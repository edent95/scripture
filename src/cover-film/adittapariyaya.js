// 六朵火在烧，一朵朵熄下去，剩下月光和六只安静的灯。
import { GOLD, LAMP, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, hills, ink, light, moon, sky, ground, flame, curve }) => ({ s, now }) => {
  sky(1); moon(200, 88, ramp(s, 3.8, 6), 0); hills(210, -420, 820, 0.7); ground(214);
  for (let n = 0; n < 6; n++) { const x = 72 + n * 51.2, y = 238 - Math.sin((n / 5) * Math.PI) * 12, out = ramp(s, 2 + n * 0.5, 3.2 + n * 0.5); flame(x, y - 6, 92 * (1 - out) * (1 + 0.12 * Math.sin(n * 2.3)), 1 - out); g.beginPath(); g.moveTo(x - 17, y - 8); g.quadraticCurveTo(x, y + 14, x + 17, y - 8); g.closePath(); fill('#17233f'); ink(GOLD, 1, 1.4); ell(x, y - 8, 17, 3.6); fill('#0e1730'); ink(out > 0.5 ? LAMP : GOLD, 1, 1.1); if (out > 0.5) { light(x, y - 10, 2.6, LAMP, out); curve((k) => [x + Math.sin(k * 8 + now * 1.1 + n) * 5 * k, y - 14 - k * 56], 0, 1, LAMP, 0.5 * out, 1); } }
});
