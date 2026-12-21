// 根基铺好，柱子立起来，托住上面的屋梁。
import { GOLD, LAMP, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, hills, ink, light, path, seg, sky, box, ground, rays, crowd }) => ({ s }) => {
  sky(1); hills(238, -420, 820, 0.6); ground(242); const b = ramp(s, 0.2, 1.8), c = ramp(s, 1.6, 3.8), t = ramp(s, 3.8, 5.2), e = ramp(s, 5.2, 6.6); for (let n = 0; n < 3; n++) box(200 - (112 - n * 12) * b, 242 - (n + 1) * 9, (224 - n * 24) * b, 9, '#1d2b4c'); for (const [x, w] of [[122, 15], [200, 22], [278, 15]]) { const h = 112 * c; if (h < 2) continue; box(x - w / 2, 215 - h, w, h, '#22345c', 1, GOLD, 1.6); for (let n = 1; n < 5; n++) seg(x - w / 2 + (n * w) / 5, 215, x - w / 2 + (n * w) / 5, 215 - h, PALE, 0.55, 0.8); box(x - w / 2 - 5, 215 - h - 7, w + 10, 7, '#2b3a63'); box(x - w / 2 - 4, 210, w + 8, 5, '#2b3a63'); }
  if (t > 0) { const y = 96 - 34 * (1 - t); g.globalAlpha = t; box(94, y - 14, 212, 14, '#2b3a63', 1, GOLD, 1.8); path([[88, y - 14], [200, y - 58], [312, y - 14]]); g.closePath(); fill('#1d2b4c'); ink(GOLD, 1, 2); for (let n = 0; n < 12; n++) seg(102 + n * 17.6, y - 12, 102 + n * 17.6, y - 3, GOLD, 0.7, 1); g.globalAlpha = 1; } light(200, 66, 7, GOLD, e); rays(200, 66, 12, 26, 18, e); crowd(10, (n) => [92 + n * 24, 254, e], LAMP, 3);
});
