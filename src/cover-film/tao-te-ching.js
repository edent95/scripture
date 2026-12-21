// 水从高处流下来，遇到石头就绕过去，停在最低的地方，天上的月亮就落在里面。
import { GOLD, LAMP, PALE, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
const WAY = [[318, 62], [296, 84], [300, 104], [262, 118], [228, 130], [216, 150], [176, 160], [128, 172], [118, 194], [150, 214], [184, 226]];
const at2 = (k) => { const q = cl(k) * (WAY.length - 1), i = Math.min(WAY.length - 2, Math.floor(q)), t = q - i, P = (n) => WAY[Math.max(0, Math.min(WAY.length - 1, n))]; return [0, 1].map((c) => { const [a, b, d, e] = [P(i - 1)[c], P(i)[c], P(i + 1)[c], P(i + 2)[c]]; return 0.5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t); }); };
export default cover(7, ({ g, sky, moon, light, seg, ell, path, ink, fill }) => ({ s, now }) => {
  sky(1); moon(112, 74, 1, 0);
  // 三层山，一层比一层近
  [[88, 0.9, '#1a2848', 46], [140, 1.4, '#152140', 34], [186, 2, '#111b36', 24]].forEach(([y, f, c, h], k) => {
    const top = (x) => y - h * (0.5 + 0.5 * Math.sin(x * 0.0125 * f + k * 2.2 + 3.2)) - (x > 200 ? Math.pow(x - 200, 1.35) * (0.085 - k * 0.028) : 0) + (x < 200 ? (200 - x) * 0.1 : 0), pts = [];
    for (let x = -420; x <= 820; x += 8) pts.push([x, top(x)]);
    path(pts); g.lineTo(820, 700); g.lineTo(-420, 700); g.closePath(); fill(c);
    for (let n = 0; n < 5; n++) { path(pts.map(([x, q]) => [x, q + n * 4])); ink(PALE, n ? 0.2 - n * 0.03 : 0.65, n ? 0.6 : 1.1); }
  });
  const full = ramp(s, 3.6, 6), run = ramp(s, 0.2, 4.2);
  // 潭
  ell(192, 238, lerp(30, 122, full), lerp(5, 21, full)); fill('#0a1226'); ink(LAMP, 0.35 + 0.55 * full, 1.2);
  for (let n = 1; n < 5; n++) { ell(192, 238, lerp(30, 122, full) * (1 - n * 0.19), lerp(5, 21, full) * (1 - n * 0.19)); ink(PALE, 0.3 * full, 0.7); }
  if (full > 0.2) { const a = cl((full - 0.2) * 1.4); ell(158, 239, 15, 5.5); fill(`rgba(233,215,166,${a})`); for (let n = 0; n < 4; n++) { const w = 13 + n * 4 + Math.sin(now * 1.8 + n) * 3; seg(158 - w, 236 + n * 3.6, 158 + w, 236 + n * 3.6, GOLD, a * (0.7 - n * 0.12), 1); } }
  // 溪水：七股并着走，越往下越宽
  for (let m = -3; m <= 3; m++) { const pts = []; for (let k = 0; k <= run + 0.0001; k += 0.012) { const [x, y] = at2(k), w = lerp(0.7, 3.4, k); pts.push([x + m * w * 0.8 + Math.sin(k * 40 - now * 3 + m) * 0.8, y + m * w * 0.55]); } if (pts.length > 1) { path(pts); ink(m % 3 ? PALE : LAMP, m % 3 ? 0.55 : 0.95, m % 3 ? 0.8 : 1.4); } }
  for (let n = 0; n < 9; n++) { const k = (now * 0.13 + n / 9) % 1; if (k < run) { const [x, y] = at2(k); light(x, y, 1.5, LAMP, 0.9 * Math.sin(Math.PI * k)); } }
  if (run < 1) light(...at2(run), 3.4, LAMP, 1);
  // 挡路的石头
  for (const [x, y, r] of [[246, 142, 15], [148, 186, 18], [200, 172, 9], [282, 116, 9]]) { g.beginPath(); g.moveTo(x - r, y); g.bezierCurveTo(x - r, y - r * 0.9, x - r * 0.2, y - r * 1.15, x + r * 0.3, y - r * 0.8); g.quadraticCurveTo(x + r, y - r * 0.5, x + r * 1.1, y); g.closePath(); fill('#1c2a4c'); ink(GOLD, 0.85, 1.2); for (let n = 1; n < 5; n++) seg(x + r * (0.1 + n * 0.2), y - r * (0.75 - n * 0.13), x + r * (0.1 + n * 0.2) - 3, y - 1, GOLD, 0.35, 0.7); }
});
