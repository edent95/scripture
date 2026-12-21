// 找不到这一页：一点光在黑夜里绕来绕去，最后看见一间亮着灯的房子。
import { GOLD, LAMP, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ sky, hills, ground, moon, house, curve, light, rays, lamp }) => ({ s, now }) => {
  sky(1); moon(96, 74, 1, 0); hills(206, -420, 820, 0.9); ground(212); const go = ramp(s, 0.3, 5), on = ramp(s, 4.2, 5.8);
  const F = (k) => [lerp(60, 268, k) + Math.sin(k * 15) * 46 * (1 - k), 238 + Math.cos(k * 15) * 17 * (1 - k) - k * 10]; curve(F, 0, go, GOLD, 0.8, 1.4, 1);
  rays(300, 168, 46, 78, 26, 0.7 * on, Math.PI, Math.PI * 2); house(300, 222, 62, 56, 0.35 + 0.65 * on); lamp(256, 224, 0.8, 0.4 + 0.6 * on); const [x, y] = F(go); light(x, y - 3 + Math.sin(now * 2), 5.4, LAMP, 1);
});
