// 种子裂开，发芽、抽叶，结出稻穗。
import { GOLD, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, ell, fill, ink, light, seg, sky, curve }) => ({ s, now }) => {
  sky(1); const gy = 206; g.fillStyle = '#121b36'; g.fillRect(-420, gy, 1240, 500); seg(-420, gy, 820, gy, GOLD, 0.95, 1.4); for (let n = 0; n < 44; n++) { const x = 20 + ((n * 83) % 360), y = gy + 8 + ((n * 41) % 92); seg(x, y, x + 6 + (n % 4) * 3, y, PALE, 0.28, 0.8); }
  const up = ramp(s, 1, 4.6), H = 128 * up, X = (k) => 200 + Math.sin(k * 2.2) * 10 * k + Math.sin(now * 0.8) * 3 * k * k, Y = (k) => gy + 22 - k * (H + 22);
  for (let n = 0; n < 7; n++) { const t = ramp(s, 0.6, 3); curve((k) => [200 + (n - 3) * 9 * k + Math.sin(k * 6 + n) * 3, gy + 28 + k * (30 - Math.abs(n - 3) * 5) * t], 0, 1, GOLD, 0.6 * t, 0.9); }
  ell(200, gy + 24, 8, 5.4); fill('#4a3a22'); ink(GOLD, 1, 1.4); light(200, gy + 24, 4, GOLD, 1 - 0.6 * up);
  curve((k) => [X(k), Y(k)], 0, 1, GOLD, 1, 2.6);
  for (const [k, d, l] of [[0.32, -1, 60], [0.46, 1, 66], [0.6, -1, 54], [0.72, 1, 46]]) { const t = ramp(s, 1.4 + k * 3, 3 + k * 3); if (t > 0.02) { const x = X(k), y = Y(k); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + d * l * 0.3 * t, y - l * 0.62 * t, x + d * l * 0.8 * t, y - l * 0.5 * t, x + d * l * t, y - l * 0.05 * t); g.bezierCurveTo(x + d * l * 0.7 * t, y - l * 0.38 * t, x + d * l * 0.3 * t, y - l * 0.42 * t, x, y + 5); fill('#22345c'); ink(GOLD, 0.95, 1.2); } }
  const e = ramp(s, 4, 6); if (e > 0.02) { const x0 = X(1), y0 = Y(1), Q = (k) => [x0 + 54 * k, y0 - 26 * k * (1 - k) * 3 + 46 * k * k * k]; curve(Q, 0, e, GOLD, 1, 1.4); for (let n = 1; n < 13; n++) if (n / 12.5 < e) { const [x, y] = Q(n / 12.5); for (const d of [-1, 1]) { at(x, y + 3, 0.5 * d + Math.sin(now + n) * 0.05, () => { ell(0, 5, 2.7, 5.4); fill('rgba(231,191,106,0.75)'); ink(GOLD, 1, 0.8); }); } } }
});
