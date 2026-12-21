// 天从中间裂开，一道光落到河面，水纹散开。
import { GOLD, LAMP, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, hills, ink, light, path, sky, water }) => ({ s, now }) => {
  sky(1); const k = ramp(s, 0.8, 2.8), d = ramp(s, 2, 3.8), y = 212; { const q = g.createLinearGradient(0, 40, 0, y); q.addColorStop(0, `rgba(255,226,158,${0.65 * d})`); q.addColorStop(1, `rgba(255,226,158,${0.12 * d})`); path([[200 - 9 * k, 74], [200 + 9 * k, 74], [200 + 44 * d, lerp(74, y, d)], [200 - 44 * d, lerp(74, y, d)]]); g.closePath(); fill(q); }
  for (const e of [-1, 1]) for (let n = 0; n < 8; n++) { const o = n * 11; g.beginPath(); g.moveTo(200 + e * (o * 0.7), 20); g.bezierCurveTo(200 + e * (6 + 26 * k + o), 48, 200 + e * (3 + 40 * k + o), 84, 200 + e * (o * 1.7 + 30 * k), 124 + n * 2); ink(n ? LAMP : GOLD, n ? 0.55 - n * 0.055 : 1, n ? 1.1 : 2); } light(200, 76, 10, GOLD, k); hills(204, -420, 820, 0.8); water(0, 8, 0.03, 208);
  const e = ramp(s, 3.6, 5.4); light(200, y + 14, 6, GOLD, e); for (let n = 0; n < 6; n++) { const t = (now * 0.2 + n / 6) % 1; ell(200, y + 16, 10 + t * 112, 3 + t * 27); ink(GOLD, 0.9 * (1 - t) * e, 1.4); }
});
