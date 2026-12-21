// 殿盖起来，亮了；后来起火，只剩柱子；天边又有一点光。
import { GOLD, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, ell, fill, hills, sky, ground, flame, temple, crowd }) => ({ s, now }) => {
  sky(1); const up = ramp(s, 0.3, 2.6), f = ramp(s, 3.4, 4.8); hills(226, -420, 820, 0.7); g.fillStyle = `rgba(170,80,50,${0.22 * f})`; g.fillRect(-420, -400, 1240, 1100); ground(232); temple(200, 234, 1.25, up);
  for (let n = 0; n < 9; n++) flame(120 + n * 20, 222 - ((n * 31) % 44) * (n % 2), (58 + ((n * 17) % 34)) * f, f); for (let n = 0; n < 26; n++) { const t = (now * 0.3 + n * 0.137) % 1; ell(110 + ((n * 47) % 184) + Math.sin(t * 6 + n) * 9, 200 - t * 190, 1.6, 1.6); fill(`rgba(255,190,110,${f * (1 - t)})`); }
  crowd(13, (n) => { const t = ramp(s, 1 + n * 0.17, 1.8 + n * 0.17); return [56 + n * 24, 252, t * (1 - 0.65 * f), GOLD]; }, GOLD, 3.4);
});
