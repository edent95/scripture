// 四角带尖的祭坛上火点起来，烟直直升到星星中间。
import { GOLD, LAMP, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, fill, hills, ink, path, ring, seg, sky, box, ground, flame, curve }) => ({ s, now }) => {
  sky(1); hills(230, -420, 820, 0.7); ground(236); const f = ramp(s, 0.4, 2.2), up = ramp(s, 1.4, 5.2); for (let n = -3; n <= 3; n++) curve((k) => [200 + n * (4 + 7 * k) + Math.sin(k * 6 - now * 1.3 + n * 0.7) * (3 + 11 * k), 128 - k * 88], 0, up, n % 2 ? PALE : LAMP, 0.7 - Math.abs(n) * 0.1, 1.3);
  for (let n = -2; n <= 2; n++) flame(200 + n * 17, 162, (46 - Math.abs(n) * 9) * f, f); for (let n = 0; n < 5; n++) seg(152 + n * 5, 164 - (n % 2) * 5, 244 - n * 5, 158 + (n % 2) * 5, GOLD, 0.9, 3);
  box(140, 166, 120, 70, '#1a2747', 1, GOLD, 1.9); for (const x of [140, 260]) { const d = x < 200 ? 1 : -1; path([[x, 166], [x - d * 3, 146], [x + d * 13, 166]]); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.6); } box(134, 162, 132, 8, '#22345c'); for (let r = 0; r < 5; r++) for (let c = 0; c < 11; c++) { const x = 148 + c * 10.4, y = 180 + r * 11; path([[x - 5, y], [x, y - 5], [x + 5, y], [x, y + 5]]); g.closePath(); ink(GOLD, 0.4, 0.7); } for (const x of [130, 270]) { ring(x, 206, 5, GOLD, 1, 1.4); } seg(104, 206, 126, 206, GOLD, 1, 2.4); seg(274, 206, 296, 206, GOLD, 1, 2.4);
});
