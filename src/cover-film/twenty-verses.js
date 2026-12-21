// 一只眼睛里有山有月；眼睛闭上，山和月就没有了，再睁开又有了。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, ink, light, seg, sky, ground, mount }) => ({ s }) => {
  sky(1); ground(248); const open = s < 2 ? ramp(s, 0.2, 1.4) : s < 3.8 ? 1 - ramp(s, 2, 3) : ramp(s, 3.8, 5.2), y = 148, h = 74 * open;
  const lid = (d) => { g.beginPath(); g.moveTo(92, y); g.quadraticCurveTo(200, y - h * 1.35 * d, 308, y); }; g.beginPath(); g.moveTo(92, y); g.quadraticCurveTo(200, y - h * 1.35, 308, y); g.quadraticCurveTo(200, y + h * 1.2, 92, y); g.closePath(); fill('#0a1226');
  g.save(); g.clip(); ell(200, y, 44, 44); fill('#1a2a50'); ink(GOLD, 1, 1.8); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU; seg(200 + Math.cos(a) * 36, y + Math.sin(a) * 36, 200 + Math.cos(a) * 43, y + Math.sin(a) * 43, GOLD, 0.7, 0.9); } g.beginPath(); g.arc(200, y, 35, 0, TAU); g.clip(); mount(190, y + 14, 34, 34); mount(218, y + 14, 24, 20); light(216, y - 16, 5, GOLD, 1); for (let n = 0; n < 5; n++) seg(166, y + 15 + n * 5, 234, y + 15 + n * 5, LAMP, 0.7 - n * 0.1, 1); g.restore();
  lid(1); ink(GOLD, 1, 2.4); g.beginPath(); g.moveTo(92, y); g.quadraticCurveTo(200, y + h * 1.2, 308, y); ink(GOLD, 0.9, 1.5); g.beginPath(); g.moveTo(86, y - 12); g.quadraticCurveTo(200, y - 34 - h * 1.3, 314, y - 12); ink(PALE, 0.7, 1.1);
  for (let n = 0; n < 13; n++) { const t = (n + 0.5) / 13, x = lerp(92, 308, t), yy = y - 2 * t * (1 - t) * h * 1.35, a = lerp(-2.5, -0.64, t); seg(x, yy, x + Math.cos(a) * 15, yy + (open > 0.3 ? Math.sin(a) * 15 : 12), GOLD, 0.9, 1.3); }
});
