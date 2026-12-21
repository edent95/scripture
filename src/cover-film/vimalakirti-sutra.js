// 空空的房间里，一明一暗两个圆慢慢合成一个，花瓣落下来。
import { GOLD, LAMP, PALE, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, at, ell, fill, ink, light, ring, seg, sky }) => ({ s, now }) => {
  sky(0.6); g.fillStyle = '#0e1730'; g.fillRect(-420, 60, 1240, 600);
  for (const [x0, y0, x1, y1] of [[96, 74, 304, 214]]) { g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); fill('#152140'); ink(GOLD, 0.95, 1.5); for (const [a, b, c, d] of [[x0, y0, -60, -30], [x1, y0, 460, -30], [x0, y1, -60, 318], [x1, y1, 460, 318]]) seg(a, b, c, d, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(x0 + n * 20.8, y1, -60 + n * 52, 318, PALE, 0.28, 0.7); for (let n = 1; n < 6; n++) { const t = n * n * 0.03; seg(lerp(x0, -60, t), lerp(y1, 318, t), lerp(x1, 460, t), lerp(y1, 318, t), PALE, 0.28, 0.7); } }
  const k = ramp(s, 1.2, 4.4), d = 46 * (1 - k), y = 146; for (const e of [-1, 1]) { ell(200 + e * d, y, 40, 40); if (e < 0) { fill(`rgba(231,191,106,${0.55 - 0.25 * k})`); } ink(e < 0 ? GOLD : LAMP, 1, 1.8); for (let n = 1; n < 6; n++) ring(200 + e * d, y, 40 - n * 6.4, e < 0 ? GOLD : LAMP, 0.42, 0.8); } light(200, y, 12, GOLD, k);
  for (let n = 0; n < 20; n++) { const t = (now * 0.09 + n * 0.381) % 1, x = 70 + ((n * 67) % 262) + Math.sin(now + n) * 7, yy = lerp(60, 250, t); at(x, yy, now * 0.7 + n, () => { ell(0, 0, 4.6, 2.2); fill('rgba(255,226,158,0.55)'); ink(GOLD, 0.9 * Math.sin(Math.PI * t), 0.9); }); }
});
