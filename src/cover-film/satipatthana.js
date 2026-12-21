// 四个框一层层套着，一个一个亮起来；中间的圆随呼吸一张一缩。
import { GOLD, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, ink, light, ring, seg, sky, ground }) => ({ s, now }) => {
  sky(1); ground(252); const br = Math.sin(now * 1.5); for (let n = 3; n >= 0; n--) { const w = 34 + n * 20, h = 30 + n * 19, on = ramp(s, 0.4 + n * 1.25, 1.5 + n * 1.25), y = 152; g.beginPath(); g.rect(200 - w, y - h, w * 2, h * 2); fill(on > 0.05 ? `rgba(${34 + n * -4},${52 - n * 5},${92 - n * 10},0.9)` : '#0e1730'); ink(GOLD, 0.3 + 0.7 * on, 1 + on); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { light(200 + a * w, y + b * h, 2.8, GOLD, on); seg(200 + a * w, y + b * h, 200 + a * (w - 18), y + b * (h - 17), PALE, 0.35, 0.7); } for (let q = -w + 6; q < w; q += 7) { seg(200 + q, y - h + 3, 200 + q, y - h + 8, PALE, 0.35 * on, 0.7); seg(200 + q, y + h - 8, 200 + q, y + h - 3, PALE, 0.35 * on, 0.7); } }
  for (let n = 0; n < 4; n++) ring(200, 152, 20 + br * 3 - n * 4.6, GOLD, 0.95 - n * 0.2, n ? 0.8 : 1.6); light(200, 152, 6 + br, GOLD, 1);
});
