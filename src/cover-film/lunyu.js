// 北极星不动，满天的星先是散的，慢慢排成一圈圈，绕着它转；底下摊着一卷竹简。
import { GOLD, LAMP, PALE, TAU, lerp, ramp, seeded } from '../story-film/kit.js';
import { cover } from './cover.js';
const r = seeded(20); // 二十篇
const STARS = Array.from({ length: 34 }, (_, n) => ({ R: [32, 50, 68, 86, 104][n % 5], a: n * 2.4 + r() * 0.4, dx: (r() - 0.5) * 150, dy: (r() - 0.5) * 100, m: 0.8 + r() * 0.9 }));
export default cover(8, ({ g, seg, light, sky, ground, ink, rays, box }) => ({ s, now }) => {
  sky(1); const cx = 200, cy = 136, k = ramp(s, 1, 4.6), turn = now * 0.07;
  ground(236);
  // 星轨：越排越齐，尾巴越拖越长
  for (const { R, a, dx, dy, m } of STARS) {
    const t = a + turn, x = cx + Math.cos(t) * R + dx * (1 - k), y = cy + Math.sin(t) * R * lerp(0.8, 1, k) + dy * (1 - k), tail = 0.62 * ramp(s, 4.5, 7);
    if (y > 232) continue;
    if (tail > 0.02) for (let q = 0; q < 5; q++) { g.beginPath(); g.arc(cx, cy, R, t - tail * ((q + 1) / 5), t - tail * (q / 5)); ink(R % 4 ? GOLD : PALE, 0.8 * (1 - q / 5), 1.3); }
    light(x, y, 1.5 * m, LAMP, 0.95);
  }
  // 北极星：一直在那里
  const up = ramp(s, 0, 1.2), b = 1 + 0.05 * Math.sin(now * 1.6); rays(cx, cy, 9, 20 * b, 12, 0.7 * up);
  for (const [w, h] of [[22, 0], [0, 22]]) seg(cx - w * b, cy - h * b, cx + w * b, cy + h * b, GOLD, up, 1.6);
  light(cx, cy, 6.5 * b, GOLD, lerp(0.5, 1, up));
  // 竹简
  for (let n = 0; n < 15; n++) { const x = 200 - 75 + n * 10; box(x, 226, 8.6, 32, '#22345c', 0.9, GOLD, 1); for (let q = 0; q < 4; q++) if ((n * 5 + q) % 7) seg(x + 4.3, 233 + q * 5.4, x + 4.3, 236 + q * 5.4, LAMP, 0.7 * ramp(s, 2 + n * 0.12, 2.6 + n * 0.12), 1.1); }
  for (const y of [230.5, 253.5]) seg(124, y, 275, y, PALE, 0.8, 1.1);
});
