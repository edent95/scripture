// 老树把光一点点传给小树；小树长大了，光又传回来。
import { GOLD, LAMP, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ ell, fill, hills, ink, light, sky, ground, tree, rays, curve }) => ({ s, now }) => {
  sky(1); hills(228, -420, 820, 0.7); ground(234); const up = ramp(s, 0.8, 4), back = ramp(s, 4.2, 6.2); tree(128, 236, 146, 1, 5, (x, y) => { ell(x, y, 5, 4.4); fill(back > 0.4 ? 'rgba(231,191,106,0.7)' : '#22345c'); ink(GOLD, 0.9, 1); }); tree(276, 236, lerp(26, 118, up), 1, 5, (x, y) => { const r = lerp(1.4, 4.4, up); ell(x, y, r, r); fill('rgba(231,191,106,0.7)'); ink(GOLD, 0.9, 0.9); });
  const F = (k) => [lerp(128, 276, k), 238 + Math.sin(k * Math.PI) * 18]; curve(F, 0, 1, GOLD, 0.6, 1.2); for (let n = 0; n < 6; n++) { const t = (now * 0.32 + n / 6) % 1; if (up < 1) light(...F(t), 3, GOLD, Math.sin(Math.PI * t) * (1 - back)); light(...F(1 - t), 3, LAMP, Math.sin(Math.PI * t) * back); } rays(200, 236, 60, 128, 30, 0.4 * back, Math.PI, TAU);
});
