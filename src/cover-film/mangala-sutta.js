// 十级台阶一级级亮起来，走到最上面，光稳稳地停住。
import { GOLD, PALE, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, hills, ink, light, ring, seg, sky, ground, rays }) => ({ s }) => {
  sky(1); hills(238, -420, 820, 0.7); ground(244); const up = cl((s - 0.4) / 5) * 10;
  for (let n = 9; n >= 0; n--) { const w = 128 - n * 10.6, y = 244 - n * 13, on = cl(up - n); g.beginPath(); g.rect(200 - w, y - 13, w * 2, 13); fill(on > 0.1 ? '#2b3a63' : '#152140'); ink(GOLD, 0.4 + 0.6 * on, 1 + on * 0.5); for (let q = -w + 8; q < w; q += 11) seg(200 + q, y - 10, 200 + q, y - 3, PALE, 0.15 + 0.2 * on, 0.6); if (on > 0.5) for (const d of [-1, 1]) light(200 + d * (w - 5), y - 17, 2.4, GOLD, on); }
  const e = ramp(s, 5, 6.6), n = Math.min(9.99, up), y = 244 - Math.ceil(n) * 13 - 8 - Math.abs(Math.sin(n * Math.PI)) * 6; rays(200, 100, 16, 58, 28, 0.85 * e); for (let q = 0; q < 3; q++) ring(200, 100, 14 + q * 5, GOLD, e * (0.8 - q * 0.2), 1); light(200, lerp(y, 100, e), 6.5, GOLD, 1);
});
