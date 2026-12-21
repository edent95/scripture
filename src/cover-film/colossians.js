// 乱成一团的轨道一圈圈归位，绕着中间一点光转，全靠它才不散。
import { GOLD, LAMP, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ at, ell, ink, light, ring, sky, rays }) => ({ s, now }) => {
  sky(1); const k = ramp(s, 0.6, 3.6); for (let n = 0; n < 6; n++) at(200, 150, lerp(n * 0.9 + 0.4, -0.3, k), () => { const w = lerp(150 + n * 9, 46 + n * 17, k), h = lerp(20 + n * 12, (46 + n * 17) * 0.46, k), j = (1 - k) * Math.sin(now * 5 + n * 2) * 13; ell(j, j * 0.6, w, h); ink(n % 2 ? LAMP : GOLD, 0.45 + 0.4 * k, 1.3); const a = now * (0.7 + n * 0.09) + n * 1.7; light(j + Math.cos(a) * w, j * 0.6 + Math.sin(a) * h, 4.2, n % 2 ? LAMP : GOLD, 1); }); for (let n = 0; n < 4; n++) ring(200, 150, 20 + n * 9, GOLD, k * (0.8 - n * 0.17), 1.2); light(200, 150, 5 + 9 * k, GOLD, 1); rays(200, 150, 18, 34, 20, k);
});
