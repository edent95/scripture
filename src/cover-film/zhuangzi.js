// 海里一条大鱼，鳍越长越长，长成翅膀，变成大鸟飞上天；底下的海面越来越远，草里一只小鸟在看。
import { GOLD, LAMP, PALE, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, sky, water, seg, at, path, ink, fill, light, ell }) => ({ s, now }) => {
  const k = ramp(s, 1.4, 5), up = ramp(s, 1.2, 5.6);
  sky(1); water(0, 8, 0.05, lerp(70, 226, up));
  const span = lerp(30, 176, k), beat = Math.sin(now * lerp(2.2, 1.3, k)) * lerp(3, 11, k), y = lerp(176, 138, up), size = lerp(0.72, 1, k);
  at(200, y + Math.sin(now * 0.9) * 3, lerp(-0.5, -0.12, k) + Math.sin(now * 0.8) * 0.03, () => {
    g.scale(size, size);
    for (const d of [-1, 1]) {
      // 鳍 → 翅膀：同一片，越伸越长
      const tip = [d * span, lerp(20, -26, k) + beat], front = [d * span * 0.45, lerp(-14, -48, k) + beat * 0.3], back = [d * span * 0.5, lerp(24, 16, k)];
      g.beginPath(); g.moveTo(d * 9, -22); g.quadraticCurveTo(...front, ...tip); g.quadraticCurveTo(...back, d * 8, 16); g.closePath(); fill('#1b2a50'); ink(GOLD, 0.95, 1.6);
      for (let n = 1; n < 13; n++) { // 羽毛：从前缘往后梳
        const q = n / 13, m = (a, b, c) => (1 - q) * (1 - q) * a + 2 * q * (1 - q) * b + q * q * c;
        const a = [m(d * 9, front[0], tip[0]), m(-22, front[1], tip[1])], b = [m(d * 8, back[0], tip[0]), m(16, back[1], tip[1])];
        seg(...a, ...b, n % 2 ? GOLD : PALE, 0.25 + 0.4 * k, 0.8);
        if (k > 0.3) { const f = (k - 0.3) * 22 * (1 - q * 0.45); seg(...b, b[0] + d * f * 0.35, b[1] + f * 0.75, GOLD, 0.75 * k, 1); }
      }
    }
    // 身子与尾巴
    const sway = Math.sin(now * 2.4) * lerp(7, 1.5, k), w = lerp(17, 10, k);
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(0, 48); g.quadraticCurveTo(d * 5 + sway, 62, d * lerp(23, 17, k) + sway, lerp(80, 88, k)); g.quadraticCurveTo(sway, lerp(70, 84, k), 0, 48); g.closePath(); fill('#1b2a50'); ink(GOLD, 0.95, 1.4); for (let n = 1; n < 4; n++) seg(0, 52, d * n * 5 + sway, lerp(72, 82, k), GOLD, 0.45, 0.7); }
    g.beginPath(); g.moveTo(0, -54); g.bezierCurveTo(w, -44, w + 2, 6, 0, 54); g.bezierCurveTo(-w - 2, 6, -w, -44, 0, -54); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.7);
    for (let r = 0; r < 9; r++) for (let n = -1; n <= 1; n++) { const x = n * 6 + (r % 2 ? 3 : 0), yy = -26 + r * 7; if (Math.abs(x) < w * (1 - Math.abs(yy + 8) / 62)) { g.beginPath(); g.arc(x, yy, 3.4, 0.2, Math.PI - 0.2); ink(PALE, 0.65, 0.8); } }
    light(-4, -40, 1.5, GOLD, 0.95); light(4, -40, 1.5, GOLD, 0.95);
  });
  // 水花
  if (s > 1.4 && s < 4) for (let n = 0; n < 22; n++) { const t = cl((s - 1.5 - (n % 5) * 0.09) / 1.7); if (t > 0 && t < 1) { ell(200 + (n - 10.5) * 13 * t, 200 - Math.sin(Math.PI * t) * (36 + (n % 4) * 13), 1.7, 1.7); fill(`rgba(${LAMP},${1 - t})`); } }
  // 草和一只小鸟
  const a = ramp(s, 4.6, 6.2); if (a > 0.02) { for (let n = 0; n < 15; n++) { const x = 258 + n * 5; g.beginPath(); g.moveTo(x, 264); g.quadraticCurveTo(x + 1, 250, x + (n % 3) * 3 - 3 + Math.sin(now + n), 240 + (n % 4) * 4); ink(PALE, 0.7 * a, 1); } path([[284, 230], [289, 234], [294, 229]]); ink(GOLD, a, 1.6); }
});
