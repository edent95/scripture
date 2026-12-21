// 梯子一级级往上搭，总差一截；上面有光降下来，接住了它。
import { GOLD, LAMP, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, hills, light, path, ring, seg, sky, ground, rays }) => ({ s }) => {
  sky(1); hills(238, -420, 820, 0.7); ground(242); const up = ramp(s, 0.3, 3), d = ramp(s, 3.4, 5.4), top = 150; light(200, 74, 14, GOLD, 0.6 + 0.4 * d); for (let n = 0; n < 4; n++) ring(200, 74, 18 + n * 7, GOLD, 0.9 - n * 0.2, 1.3); rays(200, 74, 45, 62, 30, 0.7);
  const w = (y) => lerp(30, 13, (242 - y) / 150); for (const e of [-1, 1]) seg(200 + e * w(242), 242, 200 + e * w(lerp(242, top, up)), lerp(242, top, up), LAMP, 1, 2.6); for (let n = 0; n < 8; n++) { const y = 232 - n * 11.4; if (y > lerp(242, top, up)) seg(200 - w(y), y, 200 + w(y), y, LAMP, 0.95, 2.2); }
  if (d > 0) { const y = lerp(94, top, d); const q = g.createLinearGradient(0, 90, 0, 250); q.addColorStop(0, `rgba(255,226,158,${0.6 * d})`); q.addColorStop(1, 'rgba(255,226,158,0)'); path([[190, 92], [210, 92], [200 + 48 * d, 242], [200 - 48 * d, 242]]); g.closePath(); fill(q); for (const e of [-1, 1]) seg(200 + e * 10, 92, 200 + e * lerp(10, 18, d), y, GOLD, 1, 2.8); for (let n = 0; n < 5; n++) { const yy = 101 + n * 11; if (yy < y) seg(200 - 11 - n, yy, 200 + 11 + n, yy, GOLD, 1, 2.4); } }
  const c = s < 3.4 ? lerp(236, 158, up) + Math.abs(Math.sin(s * 5)) * 3 * (1 - up) : lerp(158, 88, ramp(s, 5, 6.8)); light(200, c, 5.4, s < 5 ? LAMP : GOLD, 1);
});
