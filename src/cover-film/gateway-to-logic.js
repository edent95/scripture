// 山上冒烟；火看不见，推着推着，就在山里画了出来。
import { GOLD, LAMP, PALE, TAU, cl, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, hills, ink, seg, sky, ground, flame, mount }) => ({ s, now }) => {
  sky(1); hills(226, -420, 820, 0.6); mount(200, 232, 130, 108); ground(232); const k = ramp(s, 2, 5);
  for (let n = 0; n < 9; n++) { const t = (now * 0.11 + n / 9) % 1, x = 200 + Math.sin(t * 5 + n) * 12 * t + 34 * t * t, y = 124 - t * 118, r = 5 + t * 21; ell(x, y, r, r * 0.8); ink(LAMP, 0.75 * Math.sin(Math.PI * t), 1.2); ell(x - r * 0.3, y + 1, r * 0.6, r * 0.45); ink(PALE, 0.45 * Math.sin(Math.PI * t), 0.8); }
  for (let n = 0; n < 5; n++) { const t = cl(k * 2 - n * 0.2); if (t > 0) seg(200, 132 + n * 12, 200, 132 + n * 12 + 7 * t, GOLD, 0.95, 1.6); }
  const f = ramp(s, 3.6, 5.8); if (f > 0.02) { flame(200, 226, 34 * f, f); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU + now * 0.2; g.beginPath(); g.arc(200, 210, 29, a, a + 0.13); ink(GOLD, 0.9 * f, 1.4); } }
});
