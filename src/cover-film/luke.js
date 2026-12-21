// 一群光里少了一点；金色的光出去找，把它带回家，灯全亮了。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ hills, light, ring, seg, sky, ground, rays, curve, mount, house, crowd }) => ({ s, now }) => {
  sky(1); hills(192, -420, 820, 0.9); ground(196); const out = ramp(s, 0.6, 2.8), back = ramp(s, 3.2, 5.4), F = (k) => [lerp(126, 324, k) + Math.sin(k * 9) * 9, lerp(222, 156, k) + Math.sin(k * 5) * 15]; mount(330, 196, 90, 52);
  curve(F, 0, 1, GOLD, 0.6, 1.1, 1); for (let n = 0; n < 7; n++) { const a = Math.PI * (1.06 + n * 0.147); seg(88, 204, 88 + Math.cos(a) * 58, 204 + Math.sin(a) * 58, PALE, 0.05, 0.7); } house(88, 218, 48, 42, ramp(s, 4.6, 6)); rays(88, 176, 36, 62, 17, ramp(s, 5, 6.6) * 0.8, Math.PI, TAU);
  crowd(22, (n) => [74 + (n % 8) * 19 + (n >> 3) * 8, 238 + (n >> 3) * 10 - Math.abs(Math.sin(now * 2 + n)) * 2 * back], LAMP, 2.8); const m = F(out * (1 - back)), l = back > 0 ? [m[0] + 11, m[1] + 2] : F(1); light(...l, 3.4, LAMP, back > 0 ? 1 : 0.55 + 0.3 * Math.sin(now * 4)); light(...m, 6, GOLD, 1); ring(...m, 12 + Math.sin(now * 2) * 1.5, GOLD, 0.7, 1);
});
