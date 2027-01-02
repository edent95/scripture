// 一点光在两头之间摆来摆去，越摆越小，停在中间；中间展开一个八根辐条的轮子，转起来。
import { GOLD, LAMP, PALE, TAU, cl, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, sky, hills, light, ring, seg, at, fill, ink }) => ({ s, now }) => {
  sky(1); hills(238, -420, 820, 0.9); g.fillStyle = '#0e1730'; g.fillRect(-420, 238, 1240, 500);
  for (let n = 0; n < 6; n++) seg(-420, 238 + n * (6 + n), 820, 238 + n * (6 + n), PALE, n ? 0.14 : 0.65, n ? 0.6 : 1);
  const swing = Math.sin(s * 3.1) * 118 * (1 - ramp(s, 0.4, 3)), cx = 200, cy = 150, open = ramp(s, 2.6, 5.2), R = 84;
  // 两头：左边是烧得太旺的火，右边是干枯的枝
  const ends = 1 - ramp(s, 2.4, 4);
  if (ends > 0.02) { for (let n = -2; n <= 2; n++) { const h = (34 - Math.abs(n) * 8) * (1 + 0.12 * Math.sin(now * 8 + n)); g.beginPath(); g.moveTo(86 + n * 6 - 5, 238); g.quadraticCurveTo(86 + n * 9, 238 - h * 0.5, 86 + n * 6 + Math.sin(now * 5 + n) * 2, 238 - h); g.quadraticCurveTo(86 + n * 6 + 6, 238 - h * 0.4, 86 + n * 6 + 5, 238); ink('240,150,90', 0.9 * ends, 1.3); }
    seg(314, 238, 314, 190, PALE, ends, 1.8); for (const [y, x, h] of [[220, -18, 20], [212, 17, 20], [203, -13, 18], [197, 10, 16]]) seg(314, y, 314 + x, y - h, PALE, 0.8 * ends, 1.1); }
  if (open > 0.01) at(cx, cy, now * 0.22, () => {
    g.globalAlpha = open;
    for (const [r, w, c] of [[R, 2.2, GOLD], [R - 6, 0.8, PALE], [R - 13, 1.4, GOLD], [24, 1.4, GOLD], [18, 0.7, PALE]]) ring(0, 0, r * open, c, 0.95, w);
    for (let n = 0; n < 48; n++) { const a = (n / 48) * TAU; seg(Math.cos(a) * (R - 12) * open, Math.sin(a) * (R - 12) * open, Math.cos(a) * (R - 7) * open, Math.sin(a) * (R - 7) * open, GOLD, 0.55, 0.8); }
    for (let n = 0; n < 8; n++) { const k = ramp(s, 3 + n * 0.22, 4.2 + n * 0.22); if (k > 0.01) at(0, 0, (n / 8) * TAU, () => {
      // 辐条根部窄、到轮边张开成一片花瓣（外缘不出头，出头就像船舵了）
      const e = 24 + (R - 37) * k, w = 9 * k; g.beginPath(); g.moveTo(-2, 24); g.quadraticCurveTo(-2, e - 20 * k, -w, e); g.lineTo(w, e); g.quadraticCurveTo(2, e - 20 * k, 2, 24); g.closePath(); fill('#1b2a50'); ink(GOLD, 0.95, 1.2); seg(0, 26, 0, e, PALE, 0.55, 0.8);
      if (k > 0.05) { g.beginPath(); g.arc(0, 0, 31, Math.PI / 2 + 0.12, Math.PI / 2 + TAU / 8 - 0.12); ink(GOLD, 0.6 * k, 1); }
    }); }
    g.globalAlpha = 1;
  });
  light(cx + swing, cy + Math.abs(swing) * 0.16, 5 + 3 * open, GOLD, 1);
  if (s < 3) for (let n = 1; n < 7; n++) { const q = Math.sin((s - n * 0.05) * 3.1) * 118 * (1 - ramp(s, 0.4, 3)); light(cx + q, cy + Math.abs(q) * 0.16, 2.4, LAMP, cl(0.4 - n * 0.06)); }
});
