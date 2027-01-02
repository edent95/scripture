// 地上一点光升起来，四十八道光一道道张开，照出一片净土。
import { GOLD, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, hills, light, ring, seg, sky, ground, temple, lotus }) => ({ s }) => {
  sky(1); const up = ramp(s, 0.4, 2.6), y = lerp(238, 146, up); hills(222, -420, 820, 0.7); ground(222);
  for (let n = 0; n < 48; n++) { const t = ramp(s, 2 + n * 0.07, 2.9 + n * 0.07), a = -Math.PI / 2 + (n / 48) * TAU, r = n % 2 ? 78 : 96; seg(200 + Math.cos(a) * 43, y + Math.sin(a) * 43, 200 + Math.cos(a) * lerp(43, r, t), y + Math.sin(a) * lerp(43, r, t), GOLD, 0.85 * t, 1.2); if (t > 0.9 && !(n % 2)) light(200 + Math.cos(a) * 101, y + Math.sin(a) * 101, 1.5, GOLD, 0.9); }
  light(200, y, lerp(5, 13, up), GOLD, 1); for (let n = 0; n < 5; n++) ring(200, y, (39 - n * 6) * ramp(s, 1.4, 2.8), GOLD, 0.95 - n * 0.16, n ? 0.8 : 1.7);
  const b = ramp(s, 4.6, 6.4); if (b > 0.01) for (const [x, k] of [[84, 0.4], [128, 0.26], [272, 0.26], [316, 0.4]]) { g.globalAlpha = b; temple(x, 238, k, b); g.globalAlpha = 1; } for (let n = 0; n < 5; n++) lotus(136 + n * 32, 256, 11, b);
});
