// 城墙中间的缺口，石头一块块补上，墙头的灯全亮了。
import { LAMP, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ hills, sky, box, ground, lamp, bricks, house, crowd }) => ({ s, now }) => {
  sky(1); hills(220, -420, 820, 0.7); for (const [x, w, h] of [[92, 26, 104], [130, 24, 88], [172, 26, 112], [214, 24, 92], [258, 28, 108], [304, 26, 92]]) house(x, 214, w, h, 0.7); ground(238); bricks(26, 240, 16, 6, 22, 12.5, (c, r) => { const gap = Math.abs(c - 7.6), miss = r > gap * 1.05 - 0.6, o = ((r * 10 + c * 3) % 23) * 0.16 + r * 0.22, t = ramp(s, 0.8 + o, 1.6 + o); return miss ? t > 0.01 && [0, -34 * (1 - t), (1 - t) * 0.3, t] : [0, 0, 0]; });
  const e = ramp(s, 5, 6.4); for (let n = 0; n < 8; n++) { box(38 + n * 44, 154, 16, 10, '#22345c', n > 1 && n < 6 ? e : 1); lamp(46 + n * 44, 153, 0.62, e); }
  crowd(9, (n) => [70 + n * 33 + Math.sin(now * 1.6 + n) * 5, 252 + (n % 2) * 5], LAMP, 3);
});
