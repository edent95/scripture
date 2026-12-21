// 田里两点光一起走；麦穗一根根捡起来，扎成一捆。
import { GOLD, LAMP, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, ell, fill, hills, ink, light, moon, seg, sky, ground }) => ({ s, now }) => {
  sky(1); moon(302, 76, 1, 0); hills(188, -420, 820, 0.8); ground(192); const go = ramp(s, 0.3, 3.6), k = ramp(s, 1.6, 5.4);
  const ear = (x, y, h, t, a = 1) => { const X = x + Math.sin(t) * h, Y = y - Math.cos(t) * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.sin(t) * h * 0.4, y - h * 0.6, X, Y); ink(GOLD, a, 1.1); for (let q = 0; q < 5; q++) for (const d of [-1, 1]) at(X - Math.sin(t) * q * 4.4, Y + Math.cos(t) * q * 4.4, t + d * 0.5, () => { ell(0, -3, 1.6, 3.6); fill(`rgba(231,191,106,${0.8 * a})`); }); for (let q = -1; q < 2; q++) seg(X, Y, X + Math.sin(t + q * 0.2) * 12, Y - Math.cos(t + q * 0.2) * 12, GOLD, 0.6 * a, 0.7); };
  for (let n = 0; n < 40; n++) { const x = -60 + n * 14; if (x > 120 && x < 284) continue; ear(x, 214 + (n % 3) * 14, 40, Math.sin(now * 0.9 + n) * 0.07 + 0.05); } for (let n = 0; n < 17; n++) { const t = cl(k * 1.8 - n * 0.05), a = (n - 8) * 0.075; if (t > 0) ear(lerp(120 + n * 10, 200 + (n - 8) * 1.6, t), lerp(262, 246, t), lerp(24, 104 - Math.abs(n - 8) * 2.6, t), lerp(1.2, a, t), t); } if (k > 0.8) for (let n = 0; n < 3; n++) { ell(200, 204 + n * 5, 15, 2.6, 0, 0, Math.PI); ink(LAMP, (k - 0.8) * 5, 1.1); }
  const x = lerp(20, 88, go); for (let n = 1; n < 9; n++) ell(x - n * 11, 252 + (n % 2) * 4, 2.6, 1.4), fill(`rgba(${GOLD},${0.5 * (1 - n / 9)})`); light(x, 244, 5.4, LAMP, 1); light(x + 17, 246, 5.4, GOLD, 1);
});
