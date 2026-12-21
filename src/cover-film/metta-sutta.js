// 中间一点光被捧着，善意像水波一圈圈散开，碰到的都亮起来。
import { GOLD, LAMP, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, ink, light, ring, sky, crowd }) => ({ s, now }) => {
  sky(1); const cx = 200, cy = 146; for (let n = 0; n < 7; n++) { const t = (now * 0.13 + n / 7) % 1; ring(cx, cy, 24 + t * 130 * ramp(s, 0.4, 3), GOLD, 0.75 * (1 - t), 1.3); }
  crowd(34, (n) => { const a = n * 2.39996, r = 46 + Math.sqrt(n) * 17; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.82, 0.12 + 0.88 * ramp(s, 0.8 + r * 0.022, 1.6 + r * 0.022), n % 3 ? LAMP : GOLD]; }, LAMP, 3);
  light(cx, cy, 9 + Math.sin(now * 2) * 0.6, GOLD, 1); for (const d of [-1, 1]) for (let n = 0; n < 5; n++) { const r = 20 + n * 4; g.beginPath(); g.moveTo(cx + d * 2, cy + r + 5); g.bezierCurveTo(cx + d * r * 0.8, cy + r + 1, cx + d * r * 1.25, cy + r * 0.3, cx + d * r * 0.92, cy - r * 0.42); ink(GOLD, n ? 0.55 : 1, n ? 1 : 1.9); }
});
