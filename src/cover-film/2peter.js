// 暗处一盏灯一直亮着，亮到天边发白、晨星升起。
import { GOLD, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, dawn, ell, fill, hills, ink, light, path, sky, ground, lamp, rays }) => ({ s, now }) => {
  const k = ramp(s, 1.6, 5.6); sky(1 - k * 0.5); dawn(0.62 * k); hills(208, -420, 820, 1); for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(200, 222, 60 + n * 20, Math.PI * 1.03, Math.PI * 1.97); ink(GOLD, (0.55 - n * 0.08) * k, 1.1); } ground(210); const y = lerp(210, 88, k); for (let n = 0; n < 4; n++) { const a = n * Math.PI / 2 - Math.PI / 2, r = (n % 2 ? 26 : 40) * k * (1 + 0.05 * Math.sin(now * 3)); path([[200 + Math.cos(a - 0.6) * 5, y + Math.sin(a - 0.6) * 5], [200 + Math.cos(a) * r, y + Math.sin(a) * r], [200 + Math.cos(a + 0.6) * 5, y + Math.sin(a + 0.6) * 5]]); g.closePath(); fill('rgba(255,236,190,0.95)'); } light(200, y, 8, GOLD, k); rays(200, y, 30, 48, 16, 0.6 * k);
  for (let n = 0; n < 4; n++) { ell(200, 236, 30 + n * 17, 8 + n * 4); ink(GOLD, 0.55 - n * 0.12, 1); } lamp(200, 240, 1.9, 1);
});
