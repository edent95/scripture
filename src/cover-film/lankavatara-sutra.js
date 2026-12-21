// 海浪停下来，山的影子才在水里完整地出现。
import { GOLD, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, foam, ink, moon, path, seg, sky, water, temple, mount }) => ({ s, now }) => {
  sky(1); const st = 0.75 * (1 - ramp(s, 1.4, 4.4)), y = 176, still = ramp(s, 3.6, 5.6); moon(306, 74, 1, 0);
  mount(200, y + 8, 96, 104); for (const [x, yy, k] of [[200, 96, 0.34], [176, 122, 0.24], [224, 122, 0.24]]) temple(x, yy, k, 1);
  water(0, 1, st, y); foam(1, st);
  if (still > 0.01) { g.save(); g.globalAlpha = still * 0.75; const pts = []; for (let q = -1; q <= 1.001; q += 0.05) pts.push([200 + q * 96 + Math.sin(now * 1.4 + q * 9) * 1.6, y + 10 + 74 * (1 - Math.abs(q)) ** 1.25]); path(pts); fill('#1a2747'); ink(GOLD, 0.75, 1.2); for (let n = 0; n < 9; n++) { const w = 90 * (1 - n / 10); seg(200 - w, y + 14 + n * 7, 200 + w, y + 14 + n * 7, PALE, 0.35, 0.7); } g.restore(); }
  if (st > 0.06) { water(2, 8, st, y); foam(3, st); foam(5, st); } for (let n = 0; n < 6; n++) { const w = 10 + n * 2 + Math.sin(now * 2 + n) * 3; seg(306 - w, y + 16 + n * 8, 306 + w, y + 16 + n * 8, GOLD, still * 0.7, 1); }
});
