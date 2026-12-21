// 旷野中间一座会幕，四面一顶顶帐篷支起来；一根火柱升在中间。
import { GOLD, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, hills, ink, light, path, seg, sky, box, ground, tent, curve }) => ({ s, now }) => {
  sky(1); hills(140, -420, 820, 0.8); ground(140); const f = ramp(s, 3.6, 5.8); for (let n = 0; n < 9; n++) curve((k) => [200 + (n - 4) * 3.4 * (1 + k * 1.2) + Math.sin(k * 7 - now * 2 + n) * 5, 176 - k * 122], 0, f, n % 2 ? '240,170,96' : GOLD, 0.75, 1.6); light(200, 128, 15, GOLD, 0.7 * f);
  const T = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const y = 158 + r * r * 3.1 + r * 13, z = 0.55 + r * 0.19, x = 200 + (c - 4) * (28 + r * 9.5); if (r > 0 && r < 3 && Math.abs(c - 4) < 2) continue; T.push([x, y, z, Math.hypot(x - 200, (y - 190) * 1.6)]); } T.forEach(([x, y, z, d]) => { const t = ramp(s, 0.5 + d * 0.016, 1.3 + d * 0.016); if (t > 0.02 && y < 192) tent(x, y, z * t, t); });
  box(160, 164, 80, 30, '#22345c', 1, GOLD, 1.7); path([[156, 164], [168, 150], [232, 150], [244, 164]]); g.closePath(); fill('#2b3a63'); ink(GOLD, 1, 1.6); for (let n = 0; n < 9; n++) seg(165 + n * 9, 166, 165 + n * 9, 192, n % 2 ? PALE : GOLD, 0.6, 0.9); g.beginPath(); g.rect(192, 172, 16, 22); fill('rgba(255,214,130,0.8)'); T.forEach(([x, y, z, d]) => { const t = ramp(s, 0.5 + d * 0.016, 1.3 + d * 0.016); if (t > 0.02 && y >= 192) tent(x, y, z * t, t); });
});
