// 首页的一幕（不是某一本书）：一本书打开，光升起来，点亮六个传统各一枚：莲花、法轮、弓、山水、船、灯龛。
import { GOLD, LAMP, PALE, TAU, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, curve, lotus, mount, rays }) => ({ s, now }) => {
  sky(1); hills(214, -420, 820, 0.7); water(0, 8, 0.02, 222);
  const open = ramp(s, 0.3, 1.8), by = 222, sun = ramp(s, 1.2, 3);
  { const q = g.createLinearGradient(0, 90, 0, by); q.addColorStop(0, 'rgba(255,226,158,0)'); q.addColorStop(1, `rgba(255,226,158,${0.42 * sun})`); path([[200 - 62 * open, by - 6], [200 + 62 * open, by - 6], [200 + 96 * open, 70], [200 - 96 * open, 70]]); g.closePath(); fill(q); }
  light(200, 150, 9 * sun, GOLD, sun); rays(200, 150, 16, 34, 24, 0.85 * sun); for (let n = 0; n < 3; n++) ring(200, 150, (42 + n * 6) * sun, GOLD, 0.5 - n * 0.14, 0.9);
  const TONE = ['#1c2c50', '#50291c', '#4d1f34', '#1d463a', '#332052', '#19444c'], ICON = [
    () => lotus(0, 10, 19, 1),
    () => { ring(0, 0, 13, GOLD, 1, 1.5); ring(0, 0, 3.4, GOLD, 1, 1.1); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + now * 0.2; seg(Math.cos(a) * 3.4, Math.sin(a) * 3.4, Math.cos(a) * 13, Math.sin(a) * 13, GOLD, 1, 1.1); } },
    () => { g.beginPath(); g.moveTo(-5, -14); g.bezierCurveTo(9, -10, 9, -3, 4, 0); g.bezierCurveTo(9, 3, 9, 10, -5, 14); ink(GOLD, 1, 1.8); seg(-5, -14, -5, 14, LAMP, 1, 0.9); seg(-10, 0, 14, 0, GOLD, 1, 1.2); path([[10, -3], [14, 0], [10, 3]]); ink(GOLD, 1, 1.2); },
    () => { mount(-3, 7, 15, 20); for (let n = 0; n < 3; n++) curve((k) => [lerp(-14, 14, k), 9 + n * 3 + Math.sin(k * 9 + now * 2 + n) * 1.1], 0, 1, LAMP, 0.95, 1); },
    () => { g.beginPath(); g.moveTo(-14, 3); g.quadraticCurveTo(0, 17, 14, 3); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.4); seg(0, 3, 0, -14, GOLD, 1, 1.3); path([[1.6, -13], [11, 0], [1.6, 0]]); g.closePath(); fill('#33466f'); ink(LAMP, 1, 1); },
    () => { g.beginPath(); g.moveTo(-10, 13); g.lineTo(-10, -2); g.quadraticCurveTo(-8, -10, 0, -15); g.quadraticCurveTo(8, -10, 10, -2); g.lineTo(10, 13); g.closePath(); ink(GOLD, 1, 1.5); seg(0, -15, 0, -5, GOLD, 0.8, 0.8); light(0, 1, 3.2, GOLD, 1); },
  ];
  for (let n = 0; n < 6; n++) {
    const a = Math.PI * (1.04 + n * 0.184), x = 200 + Math.cos(a) * 126, y = 172 + Math.sin(a) * 122, t = ramp(s, 2 + n * 0.55, 3 + n * 0.55), F = (k) => [lerp(200, x, k), lerp(by - 10, y, k) - Math.sin(Math.PI * k) * 16];
    if (t > 0 && t < 1) { curve(F, Math.max(0, t - 0.35), t, GOLD, 0.8, 1.4); light(...F(t), 3.4, GOLD, 1); }
    const on = cl(t * 4 - 3); ell(x, y, 24, 24); g.globalAlpha = 0.25 + 0.75 * on; fill(TONE[n]); g.globalAlpha = 1; ink(GOLD, 0.25 + 0.75 * on, 1.5); ring(x, y, 27.5, GOLD, 0.4 * on, 0.8);
    if (on > 0.02) { light(x, y, 7, GOLD, 0.22 * on); g.globalAlpha = on; at(x, y, 0, ICON[n]); g.globalAlpha = 1; }
  }
  for (let n = 0; n < 5; n++) { const w = (30 + n * 11 + Math.sin(now * 1.5 + n) * 4) * sun; seg(200 - w, 238 + n * 8, 200 + w, 238 + n * 8, GOLD, 0.6 - n * 0.1, 1.1); }
  // 打开的书
  for (const d of [-1, 1]) { const w = 74 * open; for (let n = 3; n >= 0; n--) { g.beginPath(); g.moveTo(200, by + 6 - n * 2.4); g.quadraticCurveTo(200 + d * w * 0.4, by - 14 - n * 2.4, 200 + d * w, by - 2 - n * 2.4); g.lineTo(200 + d * w, by + 6 - n); g.quadraticCurveTo(200 + d * w * 0.4, by - 4, 200, by + 13); g.closePath(); fill(n ? '#22345c' : '#2b3a63'); ink(GOLD, 1, n ? 0.8 : 1.6); } for (let r = 0; r < 3; r++) curve((k) => [200 + d * w * lerp(0.14, 0.86, k), by - 13 + r * 3.4 - Math.sin(k * 2.6 + 0.35) * 6 + k * 5], 0, 1, r ? PALE : LAMP, 0.75 * open, 0.9); }
  seg(200, by - 3, 200, by + 13, GOLD, 1, 1.8);
});
