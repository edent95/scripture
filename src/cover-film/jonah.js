// 风暴里的船上掉下一点金光；海静了，海底下是一条大鱼，光在它肚子里亮着。
import { GOLD, L, LAMP, PALE, R, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, sky, clouds, moon, water, foam, sea, at, ship, wind, light, seg, ell, ink, fill, path }) => ({ s, now }) => {
  const st = lerp(0.62, 0.03, ramp(s, 2.6, 4.2)), base = 142, calm = 1 - st / 0.62;
  sky(lerp(0.2, 1, calm)); moon(298, 52, ramp(s, 3.6, 5), 0); clouds(cl(1.1 - calm * 1.6)); wind(0.8 * (1 - ramp(s, 2, 3.4)));
  water(0, 2, st, base); foam(1, st);
  const x = 176, y = sea(x, 2, st, base) - 5, tilt = Math.atan((sea(x + 34, 2, st, base) - sea(x - 34, 2, st, base)) / 68) * 0.9;
  at(x, y, tilt, () => ship({ sail: cl(calm * 1.4 - 0.3) }));
  water(3, 4, st, base);
  // 海面以下：剖开来看
  const q = g.createLinearGradient(0, base + 34, 0, 320); q.addColorStop(0, 'rgba(12,22,46,0)'); q.addColorStop(0.25, 'rgba(12,22,46,1)'); q.addColorStop(1, '#070d1e'); g.fillStyle = q; g.fillRect(L, base + 34, R - L, 500);
  for (let n = 0; n < 16; n++) { const yy = base + 54 + n * 9, w = Math.sin(now * 0.5 + n) * 8; seg(40 + w + ((n * 61) % 90), yy, 90 + w + ((n * 61) % 90) + (n % 4) * 20, yy, PALE, 0.16, 0.7); seg(230 + w + ((n * 47) % 80), yy, 262 + w + ((n * 47) % 80), yy, PALE, 0.14, 0.7); }
  const fish = ramp(s, 3, 5), fall = cl((s - 0.9) / 1.3), sink = ramp(s, 2.2, 4.8);
  if (fish > 0.01) at(lerp(420, 204, fish), 222 + Math.sin(now * 0.7) * 2, 0, () => {
    const tail = Math.sin(now * 1.4) * 6;
    g.beginPath(); g.moveTo(-112, 4); g.bezierCurveTo(-104, -40, -30, -48, 30, -30); g.bezierCurveTo(66, -20, 84, -10, 100, -6); g.lineTo(128, -28 + tail); g.quadraticCurveTo(118, -2 + tail * 0.5, 130, 24 + tail); g.lineTo(100, 6); g.bezierCurveTo(60, 26, 10, 38, -40, 34); g.bezierCurveTo(-88, 32, -108, 20, -112, 4); g.closePath(); fill('#1a2a50'); ink(GOLD, 1, 1.8);
    g.save(); g.clip();
    for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(-100, 12 + n * 4); g.quadraticCurveTo(-30, 28 + n * 3.4, 62, 6 + n * 4); ink(PALE, 0.4, 0.8); }
    for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-34 + n * 21, -44); g.quadraticCurveTo(-20 + n * 20, -14, -32 + n * 21, 10); ink(GOLD, 0.34, 0.9); }
    g.restore();
    g.beginPath(); g.moveTo(-110, 9); g.quadraticCurveTo(-88, 14, -68, 4); ink(GOLD, 0.95, 1.3); ell(-78, -10, 3.4, 3.4); fill('#0a1226'); ink(LAMP, 1, 1.2);
    g.beginPath(); g.moveTo(-34, 20); g.quadraticCurveTo(-26, 44, 0, 44); g.quadraticCurveTo(-8, 30, -12, 18); fill('#1a2a50'); ink(GOLD, 0.9, 1.2);
  });
  const [ax, ay] = [x + 48, y - 26], bx = 250;
  if (fall < 1) light(lerp(ax, bx, fall), lerp(ay, base + 26, fall * fall) - 46 * Math.sin(Math.PI * fall), 4.4, GOLD, 1);
  else {
    light(lerp(bx, 214, sink), lerp(base + 30, 214, sink) + Math.sin(now * 0.7) * 2, 5.4 + Math.sin(now * 2) * 0.3, GOLD, 1);
    for (let n = 0; n < 4; n++) { const r = (s - 2.2 - n * 0.2) * 32; if (r > 0 && r < 95) { ell(bx, base + 32, r, r * 0.2); ink(GOLD, 0.9 - r / 100, 1.3); } }
    for (let n = 0; n < 7; n++) { const t = (now * 0.25 + n / 7) % 1; ell(216 + Math.sin(n * 3 + t * 5) * 7, lerp(200, 160, t), 1.4 + (n % 3) * 0.6, 1.4 + (n % 3) * 0.6); ink(LAMP, 0.7 * Math.sin(Math.PI * t) * fish, 0.9); }
  }
});
