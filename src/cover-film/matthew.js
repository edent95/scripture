// 一颗大星移到山顶停住；山上一点光，四面的光围过来听。
import { GOLD, LAMP, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, ink, light, path, seg, sky, ground, mount, crowd }) => ({ s, now }) => {
  sky(1); const k = ramp(s, 0.3, 2.8), x = lerp(350, 200, k), y = lerp(40, 84, k); mount(200, 246, 150, 108); ground(246); for (let n = 0; n < 7; n++) seg(x + 6 + n * 9, y - 3 - n * 3, x + 12 + n * 9, y - 5 - n * 3, GOLD, (1 - k) * (0.9 - n * 0.12), 1.4);
  for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU, r = n % 2 ? 15 : n === 2 ? 58 : 34; path([[x + Math.cos(a - 0.35) * 5, y + Math.sin(a - 0.35) * 5], [x + Math.cos(a) * r * (1 + 0.05 * Math.sin(now * 3 + n)), y + Math.sin(a) * r], [x + Math.cos(a + 0.35) * 5, y + Math.sin(a + 0.35) * 5]]); g.closePath(); fill('rgba(255,226,158,0.9)'); ink(GOLD, 1, 0.8); } light(x, y, 8, GOLD, 1); light(200, 146, 6, GOLD, ramp(s, 2.6, 3.6));
  crowd(32, (n) => { const r = n >> 3, a = ((n % 8) - 3.5) / 3.5, t = ramp(s, 3 + (n % 8) * 0.12 + r * 0.3, 4.6 + (n % 8) * 0.12 + r * 0.3); return [200 + a * (34 + r * 27) + a * 90 * (1 - t), 182 + r * 18 + (1 - a * a) * 9, t]; }, LAMP, 3);
});
