// 底下的根像跳舞一样展开许多线；上面那只眼睛只是看着，不动。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, ink, light, seg, sky, ground, curve }) => ({ s, now }) => {
  sky(1); ground(256); const k = ramp(s, 0.8, 4.6), root = [200, 246]; for (let n = 0; n < 23; n++) { const a = lerp(-2.9, -0.24, n / 22), r = 92 + (n % 3) * 22, F = (t) => { const w = Math.sin(now * 1.3 + n * 0.8 + t * 4) * 9 * t; return [root[0] + Math.cos(a) * r * t * 1.15 + w + Math.sin(t * 5) * 10, root[1] + Math.sin(a) * r * t * 0.86]; }; curve(F, 0, k, n % 3 ? PALE : GOLD, 0.75, 1.2); light(...F(k), 3, n % 3 ? LAMP : GOLD, k); } for (let n = -1; n < 2; n++) curve((t) => [200 + Math.sin(t * 9 + n * 2.1) * 6, 262 - t * 22], 0, 1, GOLD, 1, 1.8);
  light(200, 88, 14, GOLD, 0.6); g.beginPath(); g.moveTo(148, 88); g.quadraticCurveTo(200, 44, 252, 88); g.quadraticCurveTo(200, 126, 148, 88); fill('#0a1226'); ink(GOLD, 1, 2); ell(200, 87, 18, 18); fill('#22345c'); ink(GOLD, 1, 1.5); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; seg(200 + Math.cos(a) * 9, 87 + Math.sin(a) * 9, 200 + Math.cos(a) * 16, 87 + Math.sin(a) * 16, GOLD, 0.7, 0.8); } light(200, 87, 5.5, GOLD, 1);
});
