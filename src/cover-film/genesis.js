// 只有黑暗和水；先有光，再分开天和水，长出旱地和树，最后是太阳、月亮和星。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, sky, dawn, water, moon, palm, seg, path, ink, fill, light, ring }) => ({ s, now }) => {
  const day = ramp(s, 0.7, 2.4), land = ramp(s, 2.6, 4), tree = ramp(s, 3.6, 5), stars = ramp(s, 4.8, 6.6);
  sky(stars); dawn(day * lerp(1, 0.42, stars));
  if (stars < 1) { g.fillStyle = `rgba(4,7,16,${0.88 * (1 - day)})`; g.fillRect(-420, -400, 1240, 1100); }
  // 光：从水面中间一点张开
  const r = 74 * day; for (let n = 0; n < 36; n++) { const a = Math.PI + (n / 35) * Math.PI, k = n % 2 ? 1.75 : 1.35; seg(200 + Math.cos(a) * (r + 7), 196 + Math.sin(a) * (r + 7), 200 + Math.cos(a) * r * k, 196 + Math.sin(a) * r * k, GOLD, 0.75 * day * lerp(1, 0.6, stars), 1.1); }
  for (let n = 0; n < 5; n++) ring(200, 196, r - n * 7 * day, GOLD, (n ? 0.4 : 0.95) * day, n ? 0.8 : 1.6);
  light(200, lerp(214, 176, day), 7, GOLD, lerp(ramp(s, 0.1, 0.7), 0.95, day));
  moon(300, 70, stars, 0);
  // 分开的水：上面的水化成一道弧
  { const k = ramp(s, 1.6, 3); if (k > 0) for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(200, 206, 150 + n * 6, Math.PI * (1.5 - 0.42 * k), Math.PI * (1.5 + 0.42 * k)); ink(LAMP, (0.6 - n * 0.13), 1); } }
  water(0, 1, 0.05, 200);
  if (land > 0.01) for (const [x0, w, h] of [[72, 118, 40], [336, 108, 32]]) { const pts = []; for (let x = -w; x <= w; x += 6) pts.push([x0 + x, 216 - land * h * Math.pow(Math.cos((x / w) * Math.PI / 2), 1.3) * (0.86 + 0.14 * Math.sin(x * 0.13))]); path(pts); g.closePath(); fill('#152140'); ink(GOLD, 0.95, 1.4); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, Math.min(216, y + n * 5)])); ink(PALE, 0.26, 0.7); } }
  if (tree > 0.02) for (const [x, y, h] of [[84, 178, 50], [66, 182, 36], [112, 186, 30], [322, 187, 42], [346, 186, 30]]) palm(x, y, h * tree, 0.95);
  water(2, 8, 0.05, 200);
  for (let n = 0; n < 10; n++) { const w = (6 + n * 2.2) * (0.7 + 0.3 * Math.sin(now * 1.6 + n * 1.9)) * day; seg(200 - w, 224 + n * 6, 200 + w, 224 + n * 6, GOLD, 0.75 - n * 0.06, 1.1); }
  if (stars > 0.3) for (let n = 0; n < 5; n++) { const x = 126 + n * 15 + Math.sin(now * 0.3) * 5, y = 82 + ((n * 7) % 16), q = 4 + Math.sin(now * 4 + n) * 1.3; path([[x - 6, y - q], [x, y], [x + 6, y - q]]); ink(LAMP, 0.85 * stars, 1.2); }
});
