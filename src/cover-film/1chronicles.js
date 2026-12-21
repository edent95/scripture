// 一棵家谱树，从一点开始，一代代分枝，枝头一个个名字亮起来。
import { GOLD, LAMP, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ hills, light, sky, ground, tree, curve }) => ({ s }) => {
  sky(1); hills(242, -420, 820, 0.6); ground(246); light(200, 246, 6, GOLD, 1); for (let n = -3; n <= 3; n++) curve((k) => [200 + n * 13 * k, 246 + 16 * k * (1 - Math.abs(n) * 0.13)], 0, 1, GOLD, 0.7, 1.2); tree(200, 246, 178, ramp(s, 0.2, 6), 6, (x, y, n) => light(x, y, n % 7 ? 2.2 : 3.4, n % 7 ? LAMP : GOLD, 0.95));
});
