// 大门里伸出一支金杖，伸到门外那点小小的光面前，满屋的灯亮起来。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, ell, fill, ink, light, ring, seg, sky, box, ground, lamp, crown }) => ({ s }) => {
  sky(0.7); g.fillStyle = '#121b36'; g.fillRect(-420, 50, 1240, 600); const k = ramp(s, 1.8, 4), e = ramp(s, 4, 6); for (const d of [-1, 1]) for (let n = 0; n < 3; n++) { const x = 200 + d * (58 + n * 42), w = 11 + n * 2; box(x - w / 2, 62 - n * 10, w, 180 + n * 14, '#22345c'); for (let q = -1; q < 2; q++) seg(x + q * 3.4, 72, x + q * 3.4, 236, PALE, 0.4, 0.7); box(x - w / 2 - 4, 56 - n * 10, w + 8, 8, '#2b3a63'); lamp(x, 58 - n * 10, 0.8, 0.2 + 0.8 * e); }
  for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(152 - n * 3, 236); g.lineTo(152 - n * 3, 112); g.arc(200, 112, 48 + n * 3, Math.PI, TAU); g.lineTo(248 + n * 3, 236); ink(n ? PALE : GOLD, n ? 0.22 : 1, n ? 0.7 : 1.8); } ground(236); for (let n = -4; n <= 4; n++) seg(200 + n * 12, 236, 200 + n * 34, 330, GOLD, 0.35, 0.9);
  crown(200, 120, 1.15); light(200, 142, 8, GOLD, 0.9); at(206, 146, lerp(-0.5, 0.18, k), () => { seg(0, 0, 0, 62, GOLD, 1, 3.4); for (let n = 0; n < 3; n++) seg(-4, 12 + n * 9, 4, 12 + n * 9, GOLD, 1, 1.4); ell(0, 68, 7, 7); fill('#e7bf6a'); ink(GOLD, 1, 1.4); light(0, 68, 6, GOLD, 0.5 + 0.5 * k); }); const y = lerp(262, 232, ramp(s, 0.3, 2)); light(197, y, 5.5, LAMP, 1); for (let n = 0; n < 4; n++) ring(197, y, 10 + n * 8 * e, GOLD, e * (0.8 - n * 0.17), 1.2);
});
