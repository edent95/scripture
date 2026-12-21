// 洪水一阵阵涨上来，小岛上的灯一直亮着。
import { GOLD, cl } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ clouds, foam, palm, ring, sky, water, lamp, mount }) => ({ s, now }) => {
  const st = 0.12 + 0.55 * Math.sin(Math.PI * cl(s / 5.4)) , base = 214 - 14 * Math.sin(Math.PI * cl(s / 5.4)); sky(1 - st * 0.7); clouds(cl(st * 1.6 - 0.3)); water(0, 1, st, base); foam(1, st);
  for (let n = 0; n < 5; n++) ring(200, 126, 26 + n * 14 + Math.sin(now * 1.3 + n) * 1.4, GOLD, 0.6 - n * 0.1, 1); mount(200, 262, 108, 98, 1, '#1b2949'); for (const [x, y, h] of [[150, 208, 34], [250, 208, 30]]) palm(x, y, h, 0.95); lamp(200, 166, 1.7, 1); water(3, 8, st, base); foam(4, st); foam(6, st);
});
