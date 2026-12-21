// 湖面的波浪一点点平下来，平了，月亮就完整地落在水里。
import { GOLD, LAMP, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, hills, ink, moon, path, ring, sky }) => ({ s, now }) => {
  sky(1); const w = 1 - ramp(s, 0.8, 4.8), y = 178; moon(200, 104, 1, 0); for (let n = 0; n < 4; n++) ring(200, 104, 32 + n * 11, GOLD, 0.45 - n * 0.09, 0.9); hills(y, -420, 820, 0.8); g.fillStyle = '#0c1530'; g.fillRect(-420, y, 1240, 500);
  const m = ramp(s, 3, 5.4); if (m > 0.01) { g.globalAlpha = m * 0.85; ell(200, 226, 17, 15); fill('#e9d7a6'); g.globalAlpha = 1; for (let n = 0; n < 3; n++) { ell(200, 226, 30 + n * 11, 25 + n * 9); ink(GOLD, m * (0.4 - n * 0.1), 0.8); } }
  for (let n = 0; n < 11; n++) { const pts = []; for (let x = -420; x <= 820; x += 7) pts.push([x, y + 5 + n * 9 + (6 + n * 1.5) * w * (Math.sin(x * 0.05 + now * 2.4 + n) + 0.6 * Math.sin(x * 0.021 - now * 1.6 + n * 2))]); path(pts); ink(n % 3 ? PALE : LAMP, (n % 3 ? 0.4 : 0.75) * (0.35 + 0.65 * w) , 1.1); }
});
