// 三颗宝石一颗颗亮起，光连成一片，护住底下的小房子。
import { GOLD, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, fill, hills, ink, light, path, seg, sky, ground, rays, house }) => ({ s }) => {
  sky(1); hills(226, -420, 820, 0.7); ground(230); const gem = (x, y, r, on) => { light(x, y, r * 0.5, GOLD, 0.8 * on); const T = [[-1, -0.25], [-0.58, -0.78], [0.58, -0.78], [1, -0.25], [0, 1]].map(([a, b]) => [x + a * r, y + b * r]); path(T); g.closePath(); fill(on > 0.5 ? '#34456f' : '#17233f'); ink(GOLD, 0.45 + 0.55 * on, 1.8); const m = [-0.42, 0, 0.42].map((a) => [x + a * r, y - 0.25 * r]); path([T[0], ...m, T[3]]); ink(GOLD, 0.4 + 0.5 * on, 1.1); for (const [a, b] of [[T[1], m[0]], [m[0], [x, y - 0.78 * r]], [[x, y - 0.78 * r], m[2]], [m[2], T[2]], [m[0], T[4]], [m[2], T[4]]]) seg(...a, ...b, GOLD, 0.35 + 0.5 * on, 0.9); rays(x, y, r * 1.18, r * 1.5, 18, on * 0.8); };
  const on = [0.5, 1.5, 2.5].map((t) => ramp(s, t, t + 0.9)), k = ramp(s, 3.6, 5.2); for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(200, 236, 128 + n * 7, Math.PI, Math.PI + Math.PI * k); ink(GOLD, 0.6 - n * 0.09, 1.1); }
  gem(200, 92, 27, on[0]); gem(136, 146, 27, on[1]); gem(264, 146, 27, on[2]); for (const [x, w, h] of [[140, 26, 22], [172, 20, 17], [204, 28, 25], [238, 22, 18], [268, 24, 21]]) house(x, 236, w, h, k);
});
