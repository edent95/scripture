// 两军之间，一张放下的弓慢慢举起、拉满、放箭。箭飞出去就不管它了。
import { GOLD, LAMP, PALE, TAU, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, sky, hills, light, seg, at, path, ink, fill }) => ({ s, now }) => {
  sky(1); hills(222, -420, 820, 0.8); g.fillStyle = '#0e1730'; g.fillRect(-420, 222, 1240, 500);
  for (let n = 0; n < 7; n++) seg(-420, 222 + n * (6 + n), 820, 222 + n * (6 + n), PALE, n ? 0.14 : 0.65, n ? 0.6 : 1);
  // 两边的军队：枪、旗、一排排的光
  for (const d of [-1, 1]) for (let row = 0; row < 3; row++) for (let n = 0; n < 12; n++) {
    const x = 200 + d * (66 + row * 5 + n * 15), y = 222 + row * 13, c = d < 0 ? GOLD : LAMP;
    seg(x, y + 5, x - d * 3, y - 27 - (n % 3) * 4, c, 0.5 - row * 0.05, 0.9); light(x + 3, y, 1.8, c, 0.75);
    if ((n + row) % 5 === 1) { const h = y - 40, w = Math.sin(now * 2 + n) * 2; seg(x, y, x, h, c, 0.7, 1); path([[x, h], [x + d * 13, h + 4 + w], [x, h + 10]]); g.closePath(); fill('#22345c'); ink(c, 0.8, 0.9); }
  }
  const up = ramp(s, 0.6, 2), pull = ramp(s, 2, 3.6) * (s < 3.8 ? 1 : 0), shot = cl((s - 3.8) / 1.1), ang = lerp(0.95, -0.72, up), hum = s > 3.8 ? Math.sin(s * 34) * 5 * Math.exp(-(s - 3.8) * 1.7) : 0;
  const bx = 190, by = lerp(190, 152, up);
  at(bx, by, ang, () => {
    const b = pull * 9, tip = [-8 - b, 74 - b * 0.6], mid = -8 - pull * 42 + hum;
    for (const k of [0, 3.4]) { g.beginPath(); g.moveTo(tip[0] + k, -tip[1]); g.bezierCurveTo(16 + k, -58, 26 + k, -22, 15 + k, 0); g.bezierCurveTo(26 + k, 22, 16 + k, 58, tip[0] + k, tip[1]); ink(GOLD, k ? 0.6 : 1, k ? 1 : 2.6); }
    for (const d of [-1, 1]) { g.beginPath(); g.arc(tip[0] - 4, d * tip[1], 5, 0, TAU * 0.8); ink(GOLD, 0.9, 1.3); for (let n = 0; n < 4; n++) seg(15, d * (18 + n * 4), 23, d * (18 + n * 4), GOLD, 0.7, 0.9); }
    for (let n = -3; n <= 3; n++) seg(14, n * 2.6, 20, n * 2.6 + 1, PALE, 0.9, 1);
    path([[tip[0], -tip[1]], [mid, 0], [tip[0], tip[1]]]); ink(LAMP, 0.9, 1);
    const fly = shot * 330, from = mid * (shot ? 0 : 1);
    if (shot < 1) { const x = from + fly; seg(x, 0, x + 62, 0, LAMP, 1, 1.6); path([[x + 72, 0], [x + 60, -5], [x + 60, 5]]); g.closePath(); fill(`rgb(${GOLD})`); for (let n = 0; n < 4; n++) { seg(x + 2 + n * 4, 0, x - 5 + n * 4, -5, GOLD, 0.9, 1); seg(x + 2 + n * 4, 0, x - 5 + n * 4, 5, GOLD, 0.9, 1); } }
    if (shot > 0) for (let n = 0; n < 16; n++) { const x = 30 + n * 13; if (x < fly + 20) seg(x, 0, x + 6, 0, GOLD, lerp(0.15, 0.7, n / 16), 1.2); }
  });
  light(bx - 2, by + 30, 5, GOLD, 1);
});
