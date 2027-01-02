// 一点光撑着筏子渡到对岸，把筏子留在水边，自己往坡上走：法像筏子，是用来过河的，不是扛着走的。
import { GOLD, L, PALE, R, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, along, at, ell, fill, ink, light, path, rays, seg, sky }) => ({ s, now }) => {
  sky(1); const W = 168;
  g.fillStyle = '#0e1730'; g.fillRect(L, W, R - L, 600); seg(L, W, R, W, PALE, 0.7, 1.1);
  for (let n = 0; n < 9; n++) for (let q = 0; q < 9; q++) { const y = W + 9 + n * 10, x = L + 40 + q * 150 + ((n * 67) % 120) + Math.sin(now * 0.6 + n) * 7; seg(x, y, x + 30 + (n % 3) * 14, y, PALE, 0.34 - n * 0.025, 0.8); }
  const bank = (top, a) => { path([...top, [top.at(-1)[0], 600], [top[0][0], 600]]); g.closePath(); fill('#152140'); path(top); ink(GOLD, a, 1.3); };
  bank([[L, 138], [10, 148], [58, 166], [88, 200], [98, 262]], 0.55); // 这边的岸
  bank([[258, 262], [272, 210], [298, 178], [330, 148], [372, 126], [R, 108]], 0.9); // 对面的岸
  const go = ramp(s, 0.8, 4.2), land = ramp(s, 4.2, 5), walk = ramp(s, 4.7, 6.4), glow = ramp(s, 6, 7.3);
  const bob = Math.sin(now * 2) * 1.5 * (1 - land), x = lerp(126, 250, go), rx = lerp(x, 268, land), ry = lerp(198 + bob, 205, land);
  if (go > 0.02 && land < 1) for (let n = 0; n < 3; n++) { ell(x - 34 - n * 16, 200 + n * 2, 9 + n * 5, 2.2); ink(PALE, 0.45 * (1 - land) * (1 - n * 0.25), 0.8); }
  // 筏子：五根并排的木头，两道绳；上了岸就斜靠在水边
  at(rx, ry, lerp(Math.sin(now * 1.3) * 0.04, -0.5, land), () => { for (let n = 0; n < 5; n++) seg(-23 + (n % 2) * 2, n * 3.4 - 6.8, 23 - (n % 2) * 2, n * 3.4 - 6.8, GOLD, 0.95, 2.3); seg(-13, -9, -13, 9, PALE, 0.9, 1.1); seg(13, -9, 13, 9, PALE, 0.9, 1.1); });
  // 那一点光：先在筏子上，上岸以后沿坡往上走，筏子留在原地
  const ROAD = [[rx + 4, ry - 14], [290, 172], [306, 155], [320, 140]], [lx, ly] = land < 1 ? [rx, ry - 13] : along(ROAD, walk);
  if (land >= 1) for (let k = 0.12; k < walk - 0.05; k += 0.14) { const [px, py] = along(ROAD, k); light(px, py, 1.3, GOLD, 0.55); }
  rays(lx, ly, 9, 9 + 15 * glow, 14, 0.75 * glow); light(lx, ly, 4.8 + 0.8 * glow + 0.3 * Math.sin(now * 2), GOLD, 1);
});
