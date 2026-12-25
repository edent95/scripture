// 中间一点光向东、南、西、北、上、下各伸出一条线，线头一处处亮起来：六方是身边的六种人。
import { GOLD, LAMP, PALE, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ ell, ink, light, ring, seg, sky, ground, rays }) => ({ s, now }) => {
  sky(1); ground(238); const cx = 200, cy = 166, all = ramp(s, 5, 6.6);
  const ENDS = [0.35, 1.92, 3.49, 5.06].map((a) => [cx + Math.cos(a) * 128, cy + Math.sin(a) * 40]).concat([[cx, cy - 92], [cx, cy + 62]]);
  ell(cx, cy, 128, 40); ink(PALE, 0.25 + 0.45 * all, 0.9);
  ENDS.forEach(([x, y], n) => { const t = ramp(s, 0.4 + n * 0.72, 1.1 + n * 0.72), on = ramp(s, 0.9 + n * 0.72, 1.5 + n * 0.72); seg(cx, cy, lerp(cx, x, t), lerp(cy, y, t), GOLD, 0.85, 1.4); if (on > 0) { ring(x, y, 9 + 1.2 * Math.sin(now * 1.5 + n), GOLD, 0.7 * on, 1); light(x, y, 4.6, GOLD, on); } });
  rays(cx, cy, 12, 12 + 14 * all, 18, 0.7 * all); light(cx, cy, 5.5, LAMP, 1);
});
