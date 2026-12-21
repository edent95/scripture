// 一片漆黑里点起一盏灯，光一圈圈推开，黑暗退到边上。
import { GOLD, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, ell, fill, ink, seg, sky, box, ground, lamp, rays }) => ({ s }) => {
  sky(0.55); const k = ramp(s, 0.8, 5), cy = 142; ground(238); for (let n = 11; n >= 0; n--) { const r = 14 + n * 13; if (r < 160 * k) { ell(200, cy, r, r); fill(`rgba(231,191,106,${0.045})`); ink(GOLD, (0.75 - n * 0.055), n % 3 ? 0.7 : 1.3); } } { const q = g.createRadialGradient(200, cy, 20 + 110 * k, 200, cy, 60 + 260 * k); q.addColorStop(0, 'rgba(2,3,8,0)'); q.addColorStop(1, 'rgba(2,3,8,0.92)'); g.fillStyle = q; g.fillRect(-420, -400, 1240, 1100); } rays(200, cy, 40, 40 + 74 * k, 36, 0.6 * k);
  box(170, 206, 60, 34, '#1a2747'); for (let n = 0; n < 3; n++) seg(172, 214 + n * 8, 228, 214 + n * 8, PALE, 0.35, 0.7); lamp(200, 206, 2.6, 0.35 + 0.65 * ramp(s, 0.2, 1.6));
});
