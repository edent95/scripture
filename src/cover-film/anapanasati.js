// 月亮外的圆环一胀一收，像在呼吸，越来越匀。
import { GOLD, PALE, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(8, ({ hills, light, moon, ring, sky, water }) => ({ s, now }) => {
  sky(1); const br = 0.5 - 0.5 * Math.cos(now * 1.55), cy = 136; hills(226, -420, 820, 0.6); water(0, 8, 0.02, 226);
  for (let n = 0; n < 9; n++) ring(200, cy, 32 + n * (4 + br * 4.6), n % 2 ? PALE : GOLD, 0.95 - n * 0.09, n ? 0.9 : 1.6);
  for (let n = 0; n < 16; n++) { const a = -Math.PI / 2 + (n / 16) * TAU, on = ramp(s, 0.3 + n * 0.4, 0.9 + n * 0.4), r = 86 + br * 9; light(200 + Math.cos(a) * r, cy + Math.sin(a) * r, n % 4 ? 2.4 : 3.8, GOLD, 0.15 + 0.85 * on); }
  moon(200, cy, 1, 226);
});
