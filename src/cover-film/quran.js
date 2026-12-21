// 只用几何纹样和光：一颗八角星一层层展开，拱门里的灯亮起来，光铺满整面。不画人，不画动物，不写字。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, sky, light, seg, at, path, ink, fill, ell, ring }) => ({ s, now }) => {
  sky(1);
  const cx = 200, cy = 142, lit = ramp(s, 0.4, 1.8);
  const star = (r, n, a, w, c = GOLD, rot = 0) => { for (const o of [0, TAU / n]) { path(Array.from({ length: n / 2 + 1 }, (_, k) => { const t = rot + o + (k / (n / 2)) * TAU; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; })); ink(c, a, w); } };
  // 外面一圈圈的八角星
  for (let n = 0; n < 6; n++) { const k = ramp(s, 1.4 + n * 0.55, 2.8 + n * 0.55); if (k > 0.01) star((74 + n * 21) * lerp(0.82, 1, k), 8, k * (0.85 - n * 0.09), n % 2 ? 0.8 : 1.3, n % 2 ? PALE : GOLD, (n % 2) * Math.PI / 8); }
  for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + TAU / 32, k = ramp(s, 1.8, 4.6); seg(cx + Math.cos(a) * 66, cy + Math.sin(a) * 66, cx + Math.cos(a) * lerp(66, 230, k), cy + Math.sin(a) * lerp(66, 230, k), GOLD, 0.34 * k, 0.8); }
  // 拱龛
  const arch = (d) => { g.beginPath(); g.moveTo(cx - 44 - d, 218 + d); g.lineTo(cx - 44 - d, 132); g.bezierCurveTo(cx - 44 - d, 104 - d * 0.6, cx - 14, 92 - d, cx, 76 - d * 1.5); g.bezierCurveTo(cx + 14, 92 - d, cx + 44 + d, 104 - d * 0.6, cx + 44 + d, 132); g.lineTo(cx + 44 + d, 218 + d); g.closePath(); };
  arch(14); fill('#111b34'); ink(GOLD, 1, 1.8); arch(9); ink(PALE, 0.6, 0.8); arch(0); fill('#0a1226'); ink(GOLD, 0.95, 1.3);
  for (let n = 0; n < 15; n++) for (const d of [-1, 1]) { const y = 134 + n * 6; path([[cx + d * 47, y], [cx + d * 50, y + 3], [cx + d * 47, y + 6], [cx + d * 44, y + 3]]); ink(GOLD, 0.55, 0.7); }
  g.save(); arch(0); g.clip();
  const q = g.createRadialGradient(cx, 156, 2, cx, 156, 78); q.addColorStop(0, `rgba(255,214,130,${0.75 * lit})`); q.addColorStop(1, 'rgba(231,191,106,0)'); g.fillStyle = q; g.fillRect(cx - 80, 70, 160, 160);
  for (let n = 0; n < 7; n++) { const k = (now * 0.16 + n / 7) % 1; ring(cx, 156, 14 + k * 74, GOLD, 0.5 * lit * Math.sin(Math.PI * k), 0.9); }
  g.restore();
  // 吊着的灯
  at(cx, 82, Math.sin(now * 0.8) * 0.025, () => {
    seg(0, 0, -11, 50, GOLD, 0.8, 0.9); seg(0, 0, 11, 50, GOLD, 0.8, 0.9); seg(0, 0, 0, 48, GOLD, 0.6, 0.8);
    g.beginPath(); g.moveTo(-14, 48); g.lineTo(14, 48); g.lineTo(8, 61); g.bezierCurveTo(28, 70, 24, 96, 8, 100); g.lineTo(-8, 100); g.bezierCurveTo(-24, 96, -28, 70, -8, 61); g.closePath(); fill(`rgba(60,58,62,${0.9})`); ink(GOLD, 1, 1.5);
    seg(-9, 61, 9, 61, GOLD, 0.9, 1); seg(-20, 80, 20, 80, GOLD, 0.6, 0.8); ell(0, 103, 10, 3); fill('#1b2a50'); ink(GOLD, 0.95, 1.1);
    light(0, 80, 8 + Math.sin(now * 2.3) * 0.5, GOLD, lit);
  });
  for (let n = 0; n < 4; n++) seg(cx - 72 - n * 6, 233 + n * 6, cx + 72 + n * 6, 233 + n * 6, n ? PALE : GOLD, n ? 0.4 : 0.95, n ? 0.8 : 1.5);
  if (lit > 0.5) for (let n = 0; n < 4; n++) { const w = 34 + n * 9 + Math.sin(now * 1.5 + n) * 3; seg(cx - w, 236 + n * 6, cx + w, 236 + n * 6, LAMP, 0.3, 0.8); }
});
