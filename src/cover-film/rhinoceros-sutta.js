// 一群光热热闹闹聚着，慢慢散远；草地上伏着一头犀牛，独角亮起来，只剩角尖那一点光，后面是月亮。
import { GOLD, LAMP, PALE, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, sky, hills, ground, light, ell, ink, fill, seg, ring, at }) => ({ s, now }) => {
  const up = ramp(s, 1.6, 4.4), away = ramp(s, 0.8, 4), Y = 232, tip = [170, 98];
  sky(1); hills(226, -420, 820, 0.7);
  // 月亮从角尖后面升到角尖
  const my = lerp(168, tip[1], up); g.beginPath(); g.arc(tip[0], my, 37, 0, Math.PI * 2); fill(`rgba(206,222,255,${0.1 * up})`); ring(tip[0], my, 37, GOLD, 0.95 * up, 1.6); ring(tip[0], my, 43, GOLD, 0.35 * up, 0.8);
  ground(Y);
  // 同伴：一开始挤成一团，然后各自走远
  for (let n = 0; n < 16; n++) { const a = n * 2.39996, r = 10 + Math.sqrt(n) * 9, d = n % 2 ? 1 : -1; light(tip[0] + Math.cos(a + now * 0.2) * r + d * away * (120 + n * 14), tip[1] + Math.sin(a + now * 0.2) * r * 0.8 + away * 60, 2.8 - away, LAMP, 0.9 * (1 - away)); }
  // 犀牛：原点在鼻梁下面的地上，伏着，头朝左
  at(tip[0], Y, 0, () => {
    g.scale(0.92, 0.92);
    g.beginPath(); g.moveTo(330, 0); g.bezierCurveTo(338, -70, 286, -122, 214, -112); g.bezierCurveTo(170, -108, 128, -106, 92, -92); g.bezierCurveTo(78, -86, 64, -78, 50, -72); g.bezierCurveTo(38, -66, 26, -60, 14, -64); g.bezierCurveTo(0, -70, -14, -70, -24, -60); g.bezierCurveTo(-34, -50, -40, -36, -36, -24); g.bezierCurveTo(-32, -14, -20, -12, -8, -16); g.bezierCurveTo(10, -14, 30, -6, 52, -6); g.bezierCurveTo(66, -6, 78, -2, 88, 0); g.closePath(); fill('#1a2a50'); ink(GOLD, 0.95, 1.6);
    g.save(); g.clip(); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(96 + n * 7, -96); g.quadraticCurveTo(82 + n * 8, -48, 100 + n * 8, 2); ink(PALE, n ? 0.25 : 0.8, n ? 0.7 : 1.2); } for (const x of [176, 252]) { g.beginPath(); g.moveTo(x, -116); g.quadraticCurveTo(x - 18, -56, x + 8, 2); ink(PALE, 0.6, 1.1); } g.restore();
    g.beginPath(); g.moveTo(86, -90); g.bezierCurveTo(78, -108, 84, -124, 94, -130); g.bezierCurveTo(104, -120, 106, -106, 100, -95); g.closePath(); fill('#22345c'); ink(GOLD, 0.95, 1.4);
    ell(51, -50, 3, 3); fill('#0a1226'); ink(LAMP, 1, 1.3); seg(43, -56, 60, -55, GOLD, 0.7, 1); ell(-25, -46, 2, 3); ink(GOLD, 0.7, 1);
    g.beginPath(); g.moveTo(-36, -26); g.quadraticCurveTo(-18, -30, -4, -20); ink(GOLD, 0.8, 1.2);
    // 独角：角尖正好在月亮中间
    g.beginPath(); g.moveTo(-25, -59); g.bezierCurveTo(-30, -92, -22, -124, 0, -145.6); g.bezierCurveTo(-5, -118, 0, -90, 13, -64); g.quadraticCurveTo(-8, -76, -25, -59); g.closePath(); fill(up > 0.5 ? '#4a4a5c' : '#22345c'); ink(GOLD, 0.6 + 0.4 * up, 1.3 + up); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(-17 + n * 8, -68); g.quadraticCurveTo(-20 + n * 6, -104, -6 + n * 2, -130); ink(GOLD, 0.25 + 0.4 * up, 0.8); }
  });
  light(tip[0], tip[1], 4.4 + Math.sin(now * 2) * 0.3, GOLD, up);
  for (let n = 0; n < 9; n++) { const x = 34 + n * 11 + (n % 3) * 4, h = 14 + ((n * 7) % 13), q = Math.sin(now * 1.1 + n) * 2 + 5; g.beginPath(); g.moveTo(x, Y); g.quadraticCurveTo(x, Y - h * 0.6, x + q, Y - h); ink(PALE, 0.6, 1); }
});
