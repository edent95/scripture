// 很小的舵一转，整艘大船跟着转了方向。
import { GOLD, LAMP, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, at, clouds, ell, fill, ink, moon, path, ring, sea, seg, ship, sky, water }) => ({ s, now }) => {
  sky(1); clouds(0.35); const k = ramp(s, 1.8, 5), y = 186; moon(302, 70, 1, 0); water(0, 2, 0.12, y); at(196, sea(196, 2, 0.12, y) - 12, Math.sin(now) * 0.025 - 0.06 * k, () => { g.scale(lerp(-1.75, 1.75, k) || 0.01, 1.75); ship({ sail: 1 }); }); if (Math.abs(k - 0.5) < 0.5) for (let n = 0; n < 5; n++) { ell(196, y + 26 + n * 5, (70 + n * 14) * (0.5 + 0.5 * k), 7 + n * 2, 0, 0.2, Math.PI * (0.3 + 0.7 * k)); ink(LAMP, 0.6 - n * 0.09, 1.2); } water(3, 8, 0.12, y);
  at(200, 246, 0, () => { ring(0, -8, 26, GOLD, 1, 1.8); g.save(); ell(0, -8, 25, 25); g.clip(); g.fillStyle = '#0a1226'; g.fillRect(-30, -40, 60, 60); at(0, -8, lerp(-0.7, 0.7, k), () => { seg(0, -26, 0, 12, GOLD, 1, 3.2); path([[-2, -4], [15, 0], [13, 17], [-2, 15]]); g.closePath(); fill('#e7bf6a'); ink(GOLD, 1, 1.4); }); g.restore(); });
});
