// 灯沿着螺旋一盏接一盏点到最里面，没有尽头。
import { GOLD, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ light, ring, sky, ground, lamp, curve }) => ({ s, now }) => {
  sky(1); ground(262); const P = (k) => { const a = k * TAU * 2.6 + 0.6, r = 98 * Math.pow(0.26, k); return [200 + Math.cos(a) * r, 150 + Math.sin(a) * r * 0.94]; };
  curve(P, 0, 1, GOLD, 0.35, 0.9); for (let n = 0; n < 5; n++) ring(200, 150, 12 + n * 24, PALE, 0.13, 0.7);
  for (let n = 25; n >= 0; n--) { const k = n / 26, [x, y] = P(k), z = lerp(1.05, 0.26, k), t = ramp(s, 0.2 + n * 0.2, 0.8 + n * 0.2); lamp(x, y + 6 * z, z, t); }
  light(200, 150, 5 + Math.sin(now * 2), GOLD, ramp(s, 5, 6.6));
});
