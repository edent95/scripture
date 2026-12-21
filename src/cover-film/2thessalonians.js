// 信写到最后一行，换成金色的亲笔签名，笔放下来。
import { GOLD, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, fill, hills, ink, path, seg, sky, ground, lamp, page }) => ({ s }) => {
  sky(1); hills(246, -420, 820, 0.5); ground(250); const k = ramp(s, 0.2, 5.2); at(196, 156, -0.05, () => { page(-78, -88, 156, 176, 9, k, true); const n = Math.min(8.999, k * 9), r = Math.floor(n), y = -88 + ((r + 1) * 176) / 10, x = -68 + (n - r) * (r === 8 ? 75 : 118), done = ramp(s, 5.4, 6.6), X = lerp(x, 26, done), Y = lerp(y, 66, done); if (r === 8 || done > 0) { g.beginPath(); for (let q = 0; q <= (done > 0 ? 1 : n - 8); q += 0.03) g.lineTo(-66 + q * 78, 71 + Math.sin(q * 26) * 8 * (1 - q * 0.6)); ink(GOLD, 1, 2.2); } at(X, Y, lerp(0.55, 1.2, done), () => { path([[0, 0], [-3.4, -14], [-2.6, -88], [2.6, -88], [3.4, -14]]); g.closePath(); fill('#34456f'); ink(GOLD, 1, 1.4); seg(0, 0, 0, -12, GOLD, 1, 1); for (let q = 0; q < 3; q++) seg(-3, -34 - q * 20, 3, -34 - q * 20, GOLD, 0.8, 1); }); }); lamp(318, 248, 1.2, 1);
});
