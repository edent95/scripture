// 两块石版上，字一行行亮起来；背后是山，前面是那条还没过的河。
import { GOLD, LAMP, PALE, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, ink, light, seg, sky, water, mount }) => ({ s }) => {
  sky(1); mount(262, 210, 150, 122, 1, '#18244a'); mount(96, 210, 120, 78, 1, '#152140'); water(0, 8, 0.03, 214); light(200, 138, 24, GOLD, 0.35 * ramp(s, 3, 6));
  for (const d of [0, 1]) { const x = 134 + d * 70; g.beginPath(); g.moveTo(x, 226); g.lineTo(x, 112); g.arc(x + 31, 112, 31, Math.PI, TAU); g.lineTo(x + 62, 226); g.closePath(); fill('#22345c'); ink(GOLD, 1, 2); g.beginPath(); g.moveTo(x + 6, 220); g.lineTo(x + 6, 113); g.arc(x + 31, 113, 25, Math.PI, TAU); g.lineTo(x + 56, 220); g.closePath(); ink(PALE, 0.5, 0.8); for (let n = 0; n < 5; n++) { const t = ramp(s, 0.6 + (d * 5 + n) * 0.45, 1.3 + (d * 5 + n) * 0.45), y = 114 + n * 22; seg(x + 13, y, x + 13 + 36 * t, y, GOLD, t, 2.4); seg(x + 13, y + 8, x + 13 + (22 + ((n * 7) % 13)) * t, y + 8, LAMP, 0.6 * t, 1.2); if (t > 0 && t < 1) light(x + 13 + 36 * t, y, 3, GOLD, 1); } }
});
