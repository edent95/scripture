// 从 door-80-app src/film/ch1/court.js 同步，不要在这里改。《第八十扇门》保留所有权利，不在本站 CC BY 4.0 之内。
import { cl, lerp, mix, ramp, seeded, W } from '../math.js';

// 死神家门前的台阶（第 4–6 场共用），和脚印那一头那支凯多的家
const r = seeded(7);
const STARS = Array.from({ length: 70 }, () => [r() * W * 1.5 - W * 0.25, r() * 330, 0.6 + r() * 1.3]);
const PRINTS = Array.from({ length: 30 }, (_, i) => [196 - i * 33, i % 2 ? 738 : 727]);
const ORDER = [2, 1, 3, 0, 4, 7, 5, 9, 6, 8];
export const HANDS = [171, 633];
export const HIS = [236, 586];
export const fresh = () => ({ wx: 112, wy: 0, sit: 0, walk: 0, look: 1, arm: 0, hug: 0, up: 0, boy: {}, crack: null, cam: 0, px: 0, zoom: 1, trail: 0, lamps: 0, lit: 0, warm: 0, night: 0, moon: null, spin: 0, brahmin: {}, lad: { look: -1 }, shadow: 0, marks: null, death: null, white: 0 });

function home(k, c, w, now) {
  const { g, box, shape, poly, glow, at, dot, line } = k;
  shape(() => { g.moveTo(-1330, 640); g.quadraticCurveTo(-960, 560, -560, 640); g.closePath(); }, mix('#70406a', '#1c1638', w.night));
  box(-1010, 486, 150, 224, '#6b4152'); for (const x of [-985, -930]) k.arch(x, 540, 34, 50, '#2a1630'); poly([[-1040, 500], [-935, 400], [-826, 500]], '#8d5a4b');
  for (let i = 0; i < 4; i++) c.cow(-600 + ((now * 16 + i * 92) % 368), 694, 0.8, now * 2 + i);
  const f = Math.sin(now * 8) * 4; glow(-918, 668, 190, 0.55, '255,150,70'); box(-946, 690, 56, 22, '#a8553c', 2); box(-940, 680, 44, 12, '#c46a48', 2);
  shape(() => { g.moveTo(-938, 682); g.quadraticCurveTo(-936, 650, -918, 622 - f * 2); g.quadraticCurveTo(-900, 652, -898, 682); g.closePath(); }, '#ff8a3c'); shape(() => { g.moveTo(-928, 682); g.quadraticCurveTo(-926, 664, -918, 646 - f); g.quadraticCurveTo(-909, 664, -908, 682); g.closePath(); }, '#ffe0a3');
  if (w.shadow) k.fade(w.shadow * 3, () => at(-870, 712, () => { const s = '#140d27'; shape(() => { g.moveTo(-30, 0); g.lineTo(-24, -122); g.quadraticCurveTo(0, -134, 24, -122); g.lineTo(32, 0); g.closePath(); }, s); dot(0, -146, 18, s); line([[20, -112], [52, -106], [92, -80]], s, 12); }, lerp(1, 2.5, w.shadow), lerp(1, 3.1, w.shadow)));
  c.boy(-800, 686, { ...w.lad, stand: 1 }); c.brahmin(-852, 716, w.brahmin);
}
export function draw(k, c, w, now, over) {
  const { g, box, dot, line, shape, poly, glow, arch, flame, question } = k, n = w.night;
  k.sky(mix('#2a1f52', '#080617', n), mix('#8a4a6d', '#191337', n), mix('#e89a6a', '#2a2148', n));
  g.save(); g.translate(W / 2, 40); g.rotate(w.spin); k.fade(n * 1.2 - 0.15, () => STARS.forEach(([a, b, q]) => dot(a - W / 2, b - 40, q, '#ffffff'))); g.restore();
  if (w.moon) { const [x, y] = w.moon; glow(x, y, 110, 0.35, '210,215,255'); dot(x, y, 27, '#f4f1dd'); dot(x - 9, y - 5, 5, '#dcd7bd'); dot(x + 8, y + 8, 7, '#dcd7bd'); }
  g.save(); g.translate(W / 2 + w.px, 600); g.scale(w.zoom, w.zoom); g.translate(-W / 2 - w.cam, -600);
  shape(() => { g.moveTo(-1500, 560); g.lineTo(-300, 520); g.quadraticCurveTo(60, 470, 200, 500); g.quadraticCurveTo(420, 470, 700, 520); g.lineTo(700, 800); g.lineTo(-1500, 800); g.closePath(); }, mix('#70406a', '#1c1638', n));
  const wall = mix('#3b2a55', '#1d1738', n), trim = mix('#553b6d', '#2c2350', n);
  box(10, 262, 370, 330, wall); poly([[-14, 262], [24, 216], [366, 216], [404, 262]], trim); box(-2, 258, 394, 12, trim);
  for (let i = 0; i < 10; i++) { const col = i % 5, row = Math.floor(i / 5); if (row && col === 2) continue; const x = 40 + col * 66, y = 300 + row * 112, on = cl(w.lit - ORDER[i]); if (on) glow(x + 23, y + 36, 70, 0.4 * on); arch(x, y - 1, 46, 63, on ? mix('#120d26', '#ffd792', on) : '#120d26'); line([[x + 23, y + 2], [x + 23, y + 60]], wall, 3); }
  arch(152, 397, 86, 195, mix('#0d091c', '#ffce7c', w.warm)); if (w.warm) glow(195, 500, 190, 0.4 * w.warm);
  box(-1500, 708, 2300, 500, mix('#3b2a4e', '#17122c', n));
  if (w.cam < -120) home(k, c, w, now);
  ['#8d6a92', '#775683', '#614572', '#4b365f'].forEach((q, i) => box(34 - i * 26, 588 + i * 30, 322 + i * 52, 32, mix(q, ['#4b3f70', '#3f3561', '#342b53', '#2a2245'][i], n)));
  PRINTS.forEach(([x, y], i) => { const on = cl(w.trail * 34 - i); shape(() => g.ellipse(x, y, 8, 4, 0, 0, 7), `rgba(255,226,170,${(0.16 + 0.6 * on * (0.75 + 0.25 * Math.sin(now * 3 - i * 0.5))).toFixed(3)})`); });
  for (let i = 0; i < 3; i++) { const x = 72 + i * 123, on = cl(w.lamps - i); poly([[x - 15, 706], [x + 15, 706], [x + 8, 718], [x - 8, 718]], '#c08a5a'); if (on) { glow(x, 694, 78, 0.45 * on); flame(x, 705, 26 * on, now); } }
  if (w.white) bleach(k, w.white, now);
  c.boy(258, 612, w.boy); c.wei(w.wx, lerp(704, 612, w.sit) - w.wy, w);
  if (w.crack) c.cracker(...w.crack);
  if (w.death) c.death(w.death.x, w.death.y, w.death.k, w.death);
  if (w.marks) for (const [x, y, q] of w.marks) question(x, y, q);
  over?.();
  g.restore();
}
/** 「蚀」：台阶从下往上变白，像没写过字的纸，边上飘着纸屑 */
function bleach(k, a, now) {
  const { box, dot } = k, top = 712 - a * 150; box(-300, 708, 1000, 500, '#f7f3ea');
  for (let i = 3; i >= 0; i--) { const y = 588 + i * 30, on = cl((y + 32 - top) / 32); if (on) k.fade(on, () => box(34 - i * 26, y, 322 + i * 52, 32, '#f7f3ea')); }
  const q = seeded(3); for (let j = 0; j < 40; j++) { const p = (now * (0.14 + q() * 0.16) + q()) % 1, x = q() * 430 - 20; k.fade(Math.sin(p * Math.PI) * cl(a * 2), () => dot(x + Math.sin(now + j) * 8, 720 - p * 330, 1.6 + q() * 2.6, '#fbf7ee')); }
}
export { ramp };
