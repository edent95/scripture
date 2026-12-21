// 一盏灯把火传给七盏灯。火点着了，牵着的线就放开。
import { GOLD, PALE, TAU, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
const LAMPS = [[78, 204], [116, 226], [158, 238], [200, 242], [242, 238], [284, 226], [322, 204]];
export default cover(7, ({ g, sky, light, seg, ell, fill, ink, path, hills }) => ({ s, now }) => {
  sky(1); hills(176, -420, 820, 0.8); g.fillStyle = '#0e1730'; g.fillRect(-420, 176, 1240, 500);
  for (let n = 0; n < 9; n++) seg(-420, 176 + n * (5 + n), 820, 176 + n * (5 + n), PALE, n ? 0.14 : 0.6, n ? 0.6 : 1);
  const lamp = (x, y, k, lit) => {
    if (lit > 0.01) light(x, y - 13 * k, 5 * k, GOLD, 0.8 * lit);
    if (lit > 0.01) { const h = 15 * k * lit * (1 + 0.08 * Math.sin(now * 7 + x)), q = Math.sin(now * 3 + x) * 1.2 * k; g.beginPath(); g.moveTo(x, y - 5 * k); g.bezierCurveTo(x - 7 * k, y - 10 * k, x - 1 * k + q, y - 5 * k - h * 0.7, x + q, y - 5 * k - h); g.bezierCurveTo(x + 2 * k + q, y - 5 * k - h * 0.6, x + 7 * k, y - 10 * k, x, y - 5 * k); fill(`rgba(255,226,158,${lit})`); }
    g.beginPath(); g.moveTo(x - 14 * k, y - 5 * k); g.quadraticCurveTo(x, y + 13 * k, x + 14 * k, y - 5 * k); g.closePath(); fill('#17233f'); ink(GOLD, 0.95, 1.2);
    ell(x, y - 5 * k, 14 * k, 3 * k); fill('#111b34'); ink(GOLD, 0.9, 1); seg(x - 6 * k, y + 5 * k, x + 6 * k, y + 5 * k, GOLD, 0.9, 1.6);
  };
  const cx = 200, cy = 136;
  LAMPS.forEach(([x, y], n) => {
    const t0 = 0.5 + Math.abs(n - 3) * 0.55, go = ramp(s, t0, t0 + 1.5), off = ramp(s, 4.4 + Math.abs(n - 3) * 0.2, 5.8 + Math.abs(n - 3) * 0.2);
    const p = (k) => [lerp(cx, x, k), lerp(cy - 26, y - 14, k) - Math.sin(Math.PI * k) * (34 + Math.abs(n - 3) * 6) * (1 - 0.3 * off)];
    const pts = []; for (let k = off; k <= go + 0.001; k += 0.04) pts.push(p(k));
    if (pts.length > 1) { path(pts); ink(GOLD, 0.75 * (1 - off * 0.6), 1.2); }
    if (go > 0 && go < 1) light(...p(go), 2.6, GOLD, 1);
    lamp(x, y, 0.95, cl((go - 0.9) * 10));
  });
  for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(cx, cy - 24, 34 + n * 9 + Math.sin(now + n) * 0.8, 0, TAU); ink(GOLD, 0.28 - n * 0.05, 0.8); }
  g.beginPath(); g.moveTo(cx - 9, cy + 6); g.lineTo(cx - 5, cy + 38); g.lineTo(cx + 5, cy + 38); g.lineTo(cx + 9, cy + 6); fill('#17233f'); ink(GOLD, 0.8, 1); ell(cx, cy + 40, 24, 5); fill('#17233f'); ink(GOLD, 0.9, 1.1);
  lamp(cx, cy, 1.9, 1);
});
