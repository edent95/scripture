// 一块金色的房角石先放好，石头一块块垒上去，成了一座房子。
import { GOLD, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, hills, ink, light, path, sky, ground, rays, bricks }) => ({ s }) => {
  sky(1); hills(238, -420, 820, 0.7); ground(244); const e = ramp(s, 5.2, 6.6), t0 = (c, r) => 0.9 + r * 0.55 + ((c * 5) % 7) * 0.07; bricks(110, 244, 7, 7, 25, 17, (c, r) => { if (!r && !c) return null; if (r < 4 && (c === 3 || (r % 2 && c === 2 && false))) return null; const t = ramp(s, t0(c, r), t0(c, r) + 0.7); return t > 0.01 && [0, -60 * (1 - t), (1 - t) * ((c % 3) - 1) * 0.5, t]; }); { const t = ramp(s, 0, 0.8); g.beginPath(); g.rect(111, 228 - 40 * (1 - t), 24, 15); fill('#e7bf6a'); ink(GOLD, 1, 1.8); light(123, 236 - 40 * (1 - t), 7, GOLD, 0.8 * t); }
  g.beginPath(); g.moveTo(187, 244); g.lineTo(187, 196); g.arc(202, 196, 15, Math.PI, TAU); g.lineTo(217, 244); g.closePath(); fill(`rgba(255,214,130,${0.1 + 0.85 * e})`); ink(GOLD, ramp(s, 2.4, 3.4), 1.6); if (e > 0) { g.globalAlpha = e; path([[96, 124], [204, 72], [310, 124]]); g.closePath(); fill('#22345c'); ink(GOLD, 1, 2.2); g.globalAlpha = 1; rays(202, 100, 9, 22, 14, e); light(202, 100, 5, GOLD, e); }
});
