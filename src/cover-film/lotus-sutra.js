// 三条路上各走着一点光，走到后来合成一条，宝塔从地里升起。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, hills, ink, light, seg, sky, ground, curve }) => ({ s }) => {
  sky(1); hills(196, -420, 820, 0.7); ground(196); const up = ramp(s, 3.4, 5.8);
  const F = [[-1, 62], [0, 200], [1, 338]].map(([d, x]) => (k) => [lerp(200 + (x - 200) * 1.5, 200, k) + (d || 0.3) * Math.sin(k * Math.PI) * 9, lerp(300, 199, k)]);
  F.forEach((f, n) => { curve(f, 0, 1, PALE, 0.45, 6); curve(f, 0, 1, '20,30,58', 1, 4); curve(f, 0, 1, GOLD, 0.7, 1, 1); const [x, y] = f(lerp(0.3, 1, ramp(s, 0.3 + n * 0.25, 3.8))); light(x, y - 4, 4.4, [LAMP, GOLD, PALE][n], 1); });
  g.save(); g.beginPath(); g.rect(80, -200, 240, 399); g.clip(); const Y = 198 + (1 - up) * 140;
  light(200, Y - 66, 16, GOLD, 0.5 * up); for (let n = 0; n < 6; n++) { const w = 40 - n * 5.2, y = Y - n * 19; g.beginPath(); g.rect(200 - w * 0.7, y - 14, w * 1.4, 14); fill('#1d2b4c'); ink(GOLD, 0.9, 1.1); g.beginPath(); g.arc(200, y - 3, 4.4, Math.PI, TAU); g.lineTo(204.4, y); g.lineTo(195.6, y); g.closePath(); fill('rgba(255,214,130,0.85)'); g.beginPath(); g.moveTo(200 - w - 5, y - 13); g.quadraticCurveTo(200 - w * 0.75, y - 15, 200 - w * 0.62, y - 21); g.lineTo(200 + w * 0.62, y - 21); g.quadraticCurveTo(200 + w * 0.75, y - 15, 200 + w + 5, y - 13); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.3); }
  seg(200, Y - 114, 200, Y - 142, GOLD, 1, 2); for (let n = 0; n < 4; n++) { ell(200, Y - 118 - n * 5, 8 - n * 1.6, 2); ink(GOLD, 1, 1.1); } light(200, Y - 143, 3, GOLD, 1); g.restore();
});
