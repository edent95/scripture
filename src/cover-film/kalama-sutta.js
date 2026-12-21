// 十支箭头从四面指过来，都停在圈外；圈里自己亮起来。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, ink, path, seg, sky, ground, lamp, rays }) => ({ s, now }) => {
  sky(1); ground(256); const cy = 150, me = ramp(s, 2.8, 5); for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU + 0.31, t = ramp(s, 0.2 + n * 0.13, 1.6 + n * 0.13), r = lerp(190, 66 + Math.sin(now * 1.6 + n) * 2 + 9 * me, t), c = Math.cos(a), d = Math.sin(a); seg(200 + c * r, cy + d * r, 200 + c * (r + 34), cy + d * (r + 34), LAMP, 0.95 - 0.35 * me, 1.7); path([[200 + c * (r + 10) - d * 6, cy + d * (r + 10) + c * 6], [200 + c * r, cy + d * r], [200 + c * (r + 10) + d * 6, cy + d * (r + 10) - c * 6]]); ink(LAMP, 0.95 - 0.35 * me, 1.7); for (let q = 0; q < 3; q++) seg(200 + c * (r + 24 + q * 4), cy + d * (r + 24 + q * 4), 200 + c * (r + 30 + q * 4) - d * 5, cy + d * (r + 30 + q * 4) + c * 5, PALE, 0.7, 0.9); }
  for (let n = 0; n < 30; n++) { const a = (n / 30) * TAU + now * 0.08; g.beginPath(); g.arc(200, cy, 54, a, a + 0.12); ink(GOLD, 0.95, 1.7); } rays(200, cy, 18, 18 + 26 * me, 24, me); lamp(200, cy + 14, 1.15, 0.25 + 0.75 * me);
});
