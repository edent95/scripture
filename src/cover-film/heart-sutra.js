// 五个环紧紧套在一起，像有一个「我」在中间；一个个移开之后，中间什么也没有。
import { GOLD, LAMP, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, sky, water, light, ring, seg }) => ({ s, now }) => {
  sky(1); water(0, 7, 0.02, 236);
  const cx = 200, cy = 140, open = ramp(s, 1.6, 5.4), turn = -Math.PI / 2 + open * TAU / 5 + Math.sin(now * 0.25) * 0.03;
  const at = Array.from({ length: 5 }, (_, n) => { const a = turn + (n * TAU) / 5, d = lerp(15, 73, open); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; });
  if (open < 1) light(cx, cy, 9 + Math.sin(now * 2) * 0.5, GOLD, 1 - open);
  at.forEach(([x, y], n) => {
    const r = lerp(46, 27, open);
    for (let k = 0; k < 5; k++) ring(x, y, r - k * 4.2, k % 2 ? LAMP : GOLD, (k ? 0.42 : 0.95), k ? 0.7 : 1.5);
    for (let k = 0; k < 24; k++) { const a = (k / 24) * TAU + now * 0.05 * (n % 2 ? 1 : -1); seg(x + Math.cos(a) * (r + 2), y + Math.sin(a) * (r + 2), x + Math.cos(a) * (r + (k % 2 ? 4 : 6)), y + Math.sin(a) * (r + (k % 2 ? 4 : 6)), GOLD, 0.55 * open, 0.8); }
    light(x, y, 3.2, GOLD, 0.25 + 0.75 * open);
    for (let k = 0; k < 4; k++) { const w = (11 - k * 2) * (0.7 + 0.3 * Math.sin(now * 1.6 + n + k)); seg(x - w, 243 + k * 7, x + w, 243 + k * 7, GOLD, (0.5 - k * 0.1) * open, 1); }
  });
});
