// 沙地远处一片晃动的「水」；一句话的虚线走过去，水纹停住、淡成一粒粒虚点，底下的沙丘露出来：说「那里没有水」，只是让人知道。
import { GOLD, LAMP, PALE, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, ink, light, path, seg, sky, ground, hills }) => ({ s, now }) => {
  sky(1); hills(138, -420, 820, 0.5); ground(138); const k = ramp(s, 3.6, 6), go = ramp(s, 0.8, 3.8), X = 228, Y = 150;
  // 沙丘：几道一头陡一头缓的弧，看清以后亮起来；丘背上撒几粒沙
  for (const [x, y, w, h] of [[120, 214, 120, 20], [292, 226, 132, 24], [196, 250, 170, 26]]) { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.3, y - h * 0.4, x + w * 0.2, y - h * 1.5, x + w * 0.42, y - h); g.quadraticCurveTo(x + w * 0.7, y - h * 0.2, x + w, y); g.closePath(); fill('#141f3d'); ink(PALE, 0.4 + 0.5 * k, 1.2); for (let n = 0; n < 9; n++) { g.beginPath(); g.arc(x - w * 0.6 + n * w * 0.13, y - 3 - h * 0.09 * n, 0.9, 0, 7); fill(`rgba(${PALE},${0.3 + 0.4 * k})`); } }
  // 蜃景：贴着远处地面的一叠波纹；看清以后不晃了，断成一粒粒的虚点
  for (let n = 0; n < 6; n++) { const y = Y + n * 6.5, w = 92 - Math.abs(n - 2) * 11; for (let x = -w; x < w; x += 8) { const f = (q) => y + Math.sin(q * 0.15 + now * 1.7 + n) * 2.6 * (1 - k); seg(X + x, f(x), X + x + lerp(8.4, 2.4, k), f(x + 8), LAMP, lerp(0.95, 0.6, k) - n * 0.07, lerp(1.8, 1.5, k)); } }
  // 一句话：一条金色的虚线，从近处走到「水」跟前
  const P = (t) => [lerp(78, X - 8, t), lerp(262, Y + 38, t) - Math.sin(t * Math.PI) * 30];
  for (let n = 0; n < 12; n++) { const t = n / 12; if (t > go) break; const a = P(t), b = P(t + 0.045); seg(a[0], a[1], b[0], b[1], GOLD, 0.6 + 0.4 * cl(1 - Math.abs(((now * 0.5) % 1) - t) * 4), 1.9); }
  light(78, 264, 5, GOLD, 1); light(X, Y + 16, lerp(0, 4.6, k), GOLD, k);
});
