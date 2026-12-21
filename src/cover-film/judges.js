// 一排瓦罐，一个个裂开，里面的火把露出来，照亮黑夜。
import { GOLD, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, fill, hills, ink, seg, sky, ground, flame, rays }) => ({ s }) => {
  sky(0.7); hills(224, -420, 820, 0.8); ground(230); [[88, 0.9], [144, 1.12], [200, 1.4], [256, 1.12], [312, 0.9]].forEach(([x, k], n) => { const t = ramp(s, 1 + Math.abs(n - 2) * 0.9, 2 + Math.abs(n - 2) * 0.9), y = 234 + (k - 1) * 22; seg(x, y - 6, x, y - 52 * k, GOLD, t, 4); flame(x, y - 48 * k, 58 * k * t, t); if (t > 0.3) rays(x, y - 68 * k, 30 * k, 48 * k, 16, 0.7 * t);
  for (const d of [-1, 1]) at(x + d * 24 * k * t, y - 2, d * t * 0.95, () => { g.beginPath(); g.moveTo(0, -56 * k); g.lineTo(d * 8 * k, -56 * k); g.lineTo(d * 6 * k, -47 * k); g.bezierCurveTo(d * 29 * k, -38 * k, d * 23 * k, -10 * k, d * 9 * k, 0); g.lineTo(0, 0); if (t > 0.02) for (let q = 1; q < 6; q++) g.lineTo((q % 2 ? 4 : -3) * d * k, -q * 11 * k); g.closePath(); fill('#1d2b4c'); ink(GOLD, 1, 1.6); seg(d * 2 * k, -38 * k, d * 19 * k, -33 * k, GOLD, 0.7, 1); seg(d * 2 * k, -33 * k, d * 21 * k, -28 * k, GOLD, 0.7, 1); }); });
});
