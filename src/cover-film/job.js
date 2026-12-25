// 山坡上一处一处的灯，四阵风刮过，一处处灭掉，房子塌了；最后只剩灰堆上一点光，头顶是满天的星。
import { GOLD, LAMP, PALE, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ ell, fill, g, ground, hills, house, ink, light, path, seg, sky, tent }) => ({ s, now }) => {
  sky(1); const late = ramp(s, 5.2, 7);
  for (let n = 0; n < 46; n++) { const k = n / 45, x = 40 + k * 330 + Math.sin(n * 7.3) * 22, y = 168 - k * 112 + Math.cos(n * 5.1) * 20; ell(x, y, 0.8 + (n % 4) * 0.35, 0.8 + (n % 4) * 0.35); fill(`rgba(${n % 3 ? PALE : LAMP},${(0.3 + 0.65 * late) * (0.75 + 0.25 * Math.sin(now * 1.3 + n))})`); }
  hills(202, -420, 820, 0.7); ground(236);
  const spots = [[104, 236, 0], [82, 190, 1], [190, 184, 2], [302, 236, 3]];
  spots.slice().sort((a, b) => a[1] - b[1]).forEach(([x, y, n]) => {
    const hit = 1.1 + n * 1.05, on = 1 - ramp(s, hit, hit + 0.5), fall = ramp(s, hit + 0.1, hit + 0.8);
    if (n < 3) tent(x, y, n ? 1.6 : 2.4, lerp(1, 0.4, fall));
    else if (fall < 0.45) house(x, y, 78, 52, on);
    else { // 塌下去的房子：两截断墙，屋顶斜靠在上面
      const t = ramp(s, hit + 0.45, hit + 0.8);
      path([[x - 39, y], [x - 39, y - lerp(52, 34, t)], [x - 30, y - lerp(52, 24, t)], [x - 24, y - lerp(52, 28, t)], [x - 18, y]]); g.closePath(); fill('#1d2b4c'); ink(GOLD, 1, 1.4);
      path([[x + 39, y], [x + 39, y - lerp(52, 22, t)], [x + 28, y - lerp(52, 14, t)], [x + 20, y]]); g.closePath(); fill('#1d2b4c'); ink(GOLD, 1, 1.4);
      path([[x - 34, y - lerp(52, 30, t)], [x, y - lerp(84, 17, t)], [x + 46, y - 2]]); ink(GOLD, 1, 2.2); path([[x - 6, y - 1], [x + 8, y - lerp(70, 26, t)]]); ink(GOLD, 0.9, 2);
      for (let q = 0; q < 6; q++) { ell(x - 26 + q * 11, y + 3 + (q % 2) * 4, 3.4, 2); fill('#2a3a62'); ink(GOLD, 0.6, 0.8); }
    }
    if (n < 3) for (let q = 0; q < 9; q++) { const a = (q - 4) * (n ? 9 : 12), yy = y + 8 + (q % 3) * 5; if (on > 0.02) light(x + a + Math.sin(now * 0.8 + q) * 1.5, yy, n ? 1.9 : 2.5, q % 2 ? LAMP : GOLD, on); else { ell(x + a, yy, 1.5, 0.8); fill('rgba(150,160,190,0.4)'); } }
    const w = (s - hit + 0.5) / 1.2;
    if (w > 0 && w < 1) for (let q = 0; q < 8; q++) { const d = x < 200 ? 1 : -1, x0 = lerp(x - d * 180, x + d * 110, w) - d * q * 9; seg(x0, y - 56 + q * 9, x0 - d * 60, y - 61 + q * 9, PALE, 0.9 * Math.sin(Math.PI * w), 1.6); }
  });
  g.beginPath(); g.moveTo(160, 256); g.quadraticCurveTo(182, 242, 204, 240); g.quadraticCurveTo(226, 243, 246, 256); g.closePath(); fill('#22304f'); ink(PALE, 0.7, 1.1); // 灰堆
  light(203, 230, 8 + late * 3 + Math.sin(now * 1.6) * 0.4, GOLD, 1);
});
