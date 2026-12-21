// 殿里的灯还亮着，声音落下来；角里的油一滴滴落，落处升起一顶冠。
import { GOLD, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, voice, at, ell, fill, hills, ink, ring, sky, ground, lamp, crown, rays }) => ({ s }) => {
  sky(1); hills(234, -420, 820, 0.6); ground(238); if (s < 4.4) voice(118, 210, 1 - ramp(s, 3, 4.4)); lamp(104, 236, 1.7, 1); for (let n = 0; n < 3; n++) ring(104, 206, 24 + n * 9, GOLD, 0.4 - n * 0.1, 0.9);
  const tip = ramp(s, 1.6, 2.8); at(268, 98, lerp(0.35, -0.45, tip), () => { g.beginPath(); g.moveTo(-36, 13); g.bezierCurveTo(-10, 25, 34, 14, 52, -34); g.bezierCurveTo(26, -10, 6, -12, -28, -11); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.9); at(-32, 1, 0.15, () => { ell(0, 0, 5, 12.6); fill('#0e1730'); ink(GOLD, 1, 1.5); }); for (let n = 0; n < 5; n++) { const q = -18 + n * 11; g.beginPath(); g.moveTo(q, -12 + n * 0.4); g.quadraticCurveTo(q + 7, 3, q + 1, 17 - n * 1.6); ink(GOLD, 0.6, 0.9); } });
  const up = ramp(s, 3.8, 6); for (let n = 0; n < 6; n++) { const t = ((s * 0.8 + n / 6) % 1) * (s > 2.6 && s < 6.9 ? 1 : 0); if (t > 0) { const y = lerp(120, 184, t * t); g.beginPath(); g.moveTo(236, y - 9); g.quadraticCurveTo(231, y, 236, y + 2); g.quadraticCurveTo(241, y, 236, y - 9); fill(`rgba(255,226,158,${0.95})`); } } rays(236, 208, 40, 40 + 26 * up, 22, 0.75 * up, Math.PI, TAU); crown(236, 236, 1.35 * lerp(0.8, 1, up), up);
});
