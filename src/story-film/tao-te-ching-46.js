// 《道德经》第 46 章的画面：停下来的兵车和走出来的马；拉着粪车下田的马；往外冲的兵车和没人种的田；在城外战场上生小马的母马；把篱笆一直往外推的人；眼睛只盯着玉、一路踩过去的人；越倒越大、永远装不满的罐子和已经满了的小碗；四季换了又换，还是那一碗饭的人家。没有情节，只画经文说的关系。
// 和第 1 到 45 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；太想要的人 = 橙色；争与兵 = 红色；玉画成玉璧（第 9 章）；一碗饭 = 够了（第 44 章）；兵车用第 26 章的画法；共用的布景在第 42 章的 taoProps。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK, taoProps } from './tao-te-ching-42.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '天下合乎道', set: 'peace', dur: 7, p: {} },
  { at: '把跑得快的马退回去', set: 'dung', dur: 8, p: {} },
  { at: '天下不合乎道', set: 'war', dur: 7.5, p: {} },
  { at: '战马在城外', set: 'foal', dur: 8, p: {} },
  { at: '没有比不知足更大', set: 'fence', dur: 8, p: {} },
  { at: '没有比想要得到更大', set: 'reach', dur: 8, p: {} },
  { at: '知道满足的那种满足', set: 'fill', dur: 8, p: {} },
  { at: '才是永远的满足', set: 'years', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const { FRESH, BARK, CLAY, WARM, HOT, RED, STRAW } = INK;
const coat = (hide, body = '#3a4c7e') => [body, LAMP, hide]; // 马头上的羽毛用背景的颜色盖掉，不然像羊角

const WISPS = (() => { const q = seeded(4603); return Array.from({ length: 90 }, () => [L + q() * (R - L), q(), q() * TAU, 0.7 + q() * 0.6]); })();
const NEIGH = [[84, 176, 0.52], [146, 160, 0.46], [262, 160, 0.46], [322, 178, 0.54], [60, 232, 0.7], [344, 236, 0.72], [128, 262, 0.72], [280, 264, 0.72]];
// 四季的树：[x0,y0,x1,y1,粗] 与叶子的位置
const YEAR = (() => { const q = seeded(4621), limbs = [], tips = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 2) for (let n = 0; n < 7; n++) tips.push([lerp(x, x1, 0.3 + q() * 0.8) + (q() - 0.5) * 20, lerp(y, y1, 0.3 + q() * 0.8) + (q() - 0.5) * 18, q() * 3, q()]); if (d) for (const e of [-1, 1]) grow(x1, y1, t + e * (0.3 + q() * 0.32), len * 0.76, w * 0.62, d - 1); }; grow(0, 0, 0.04, 46, 10, 4); return { limbs, tips }; })();
const SEASON = ['250,214,214', '150,206,140', '236,150,80', '236,244,255'];

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, jar, light, moon, path, seg, sky, spokes } = K;
  const { thatch } = taoFolk(K);
  const { haze, ground, tufts, man, sage, shape, house, bush, sides, gaze, chariot, sun, fire } = taoProps(K);
  const spear = (x, y, len, t, blade = LAMP) => at(x, y, t, () => { seg(0, 0, 0, -len, CLAY, 1, 2); shape([[-3.4, -len], [0, -len - 13], [3.4, -len]], '#8fa2cc', blade, 1, 1); g.beginPath(); g.moveTo(0, -len + 2); g.lineTo(-13, -len + 5); g.lineTo(-11, -len + 9); g.lineTo(0, -len + 7); g.closePath(); fill('#8fa2cc'); ink(blade, 1, 0.9); });
  const crop = (x, y, h, now, a = 1, c = FRESH) => { if (h < 0.5) return; const w = Math.sin(now * 1.3 + x) * h * 0.05; for (const d of [-1, -0.3, 0.4, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * h * 0.08, y - h * 0.6, x + d * h * 0.34 + w, y - h * (1 - Math.abs(d) * 0.22)); ink(c, a, Math.max(1, h * 0.055)); } };
  const jade = (x, y, r) => { ell(x, y, r, r); fill('#9fd3b8'); ink('226,250,236', 1, 1.6); ell(x, y, r * 0.36, r * 0.36); fill('#101a34'); ink('226,250,236', 1, 1.2); };
  const bowl = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-15, -13); g.quadraticCurveTo(0, -28, 15, -13); g.closePath(); fill('#f0e2c0'); ink(WARM, 1, 1); for (let n = 0; n < 3; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([-8 + n * 8 + Math.sin(u * 6 - now * 1.8 + n) * 2.6, -24 - u * 20]); path(pts); ink(LAMP, 0.6, 1.2); } g.beginPath(); g.moveTo(-18, -14); g.quadraticCurveTo(-14, 0, -6, 0); g.lineTo(6, 0); g.quadraticCurveTo(14, 0, 18, -14); g.closePath(); fill('#7a5644'); ink(CLAY, 1, 1.5); seg(-18, -14, 18, -14, WARM, 1, 1.4); });
  /** 两轮的粪车，原点在轮子着地处，车头朝右 */
  const dungCart = (x, y, z, roll) => at(x, y, 0, () => { g.scale(z, z); seg(20, -26, 92, -34, CLAY, 1, 3.4); g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-24, -72, 0, -74); g.quadraticCurveTo(24, -72, 34, -46); g.closePath(); fill('#54402c'); ink(STRAW, 0.9, 1.4); for (let n = 0; n < 16; n++) { const a = -30 + n * 4, b = -50 - ((n * 7) % 17); seg(a, b, a + 6, b - 3 + (n % 3) * 3, STRAW, 0.85, 1.2); } shape([[-44, -48], [40, -48], [34, -24], [-38, -24]], '#5b4534', CLAY, 1, 1.6); for (let n = 1; n < 6; n++) seg(-42 + n * 13.6, -47, -37 + n * 12, -25, CLAY, 0.5, 0.9); ell(0, -20, 20, 20); fill('rgba(17,24,48,0.6)'); spokes(0, -20, 20, roll, CLAY, 1); });
  return {
    // 兵车停下来，戈矛靠在墙边，马从车前走出来
    peace: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(204); tufts(226, 296, half); const k = ramp(s, 0.8, 5.6); for (const [x, z] of [[-280, 1.2], [-130, 1.2], [286, 0.8], [350, 0.9], [500, 1.2], [650, 1.2]]) house(x, 212, z, ramp(s, 0.5, 3)); bush(318, 208, 0.7);
      house(66, 222, 1.7, 1); for (let n = 0; n < 4; n++) { const u = ramp(s, 0.6 + n * 0.7, 1.6 + n * 0.7); spear(lerp(190, 112 + n * 9, u), lerp(244, 226, u), 66, lerp(0.5, -0.2 + n * 0.03, u)); }
      ell(150, 254, 44, 5); fill('rgba(4,8,20,0.5)'); at(150, 252, 0, () => { const z = 1.5; g.scale(z, z); seg(8, -20, 58, -3, GOLD, 1, 2); path([[-21, -20], [19, -20], [21, -40], [15, -40], [12, -32], [-19, -32]]); g.closePath(); fill('#4a3f58'); ink(GOLD, 1, 1.4); for (let q = -15; q < 13; q += 6) seg(q, -31, q, -21, GOLD, 0.45, 0.8); ell(0, -14, 14, 14); fill('rgba(17,24,48,0.6)'); spokes(0, -14, 14, 0.4, GOLD, 1); });
      const X = lerp(196, 300, k); ell(X, 252, 40, 5); fill('rgba(4,8,20,0.5)'); horse(X, 250, 1.12, k < 1 ? s * 5 : 0.4, 1, coat('22,34,67')); man(X + 66, 236, 6.4); for (const [x, y] of [[112, 256], [92, 248]]) man(x, y, 5.6);
    },
    // 马拉着粪车下田，走过的地方庄稼长起来
    dung: ({ s, now, half }) => {
      sky(0.6); K.dawn(0.45); sun(330, 48, 14); hills(172, L, R, 0.9); g.fillStyle = '#2d2730'; g.fillRect(L, 172, R - L, 500); seg(L, 172, R, 172, CLAY, 0.8, 1.3); house(58, 176, 0.7, 1); house(100, 176, 0.56, 1); bush(24, 176, 0.6); const X = lerp(-10, 236, ramp(s, 0.1, 7.2)), step = s < 7.2 ? s * 6 : 0.4;
      for (const [y, z] of [[190, 0.6], [206, 0.8], [262, 1.25], [286, 1.5]]) { seg(L, y + 2, R, y + 2, CLAY, 0.35, 1.2); const gap = 22 * z; for (let x = L; x < R; x += gap) { if (Math.abs(x - 200) > half + 20) continue; const u = cl((X - 20 - x) / 130); if (u > 0) { ell(x, y + 2, 5 * z, 1.8 * z); fill('#54402c'); } crop(x, y + 2, 30 * z * Math.max(0.12, u), now, 0.45 + 0.55 * u); } }
      ell(X + 40, 244, 104, 6); fill('rgba(8,6,14,0.6)'); dungCart(X, 242, 1.05, X * 0.05); horse(X + 104, 242, 1.1, step, 1, coat('54,51,72')); for (let n = 0; n < 6; n++) { const t = (now * 0.9 + n / 6) % 1; if (s < 7.2) { ell(X - 42 - t * 12, 204 + t * t * 38, 3, 2.2); fill('#7a5e3c'); } } man(X + 40, 176 + 16, 6.4);
    },
    // 兵车往外冲，田荒了，屋子黑了
    war: ({ s, now, half }) => {
      sky(0.5); const q = g.createLinearGradient(0, 40, 0, 200); q.addColorStop(0, 'rgba(120,40,40,0)'); q.addColorStop(1, 'rgba(150,56,44,0.62)'); g.fillStyle = q; g.fillRect(L, -100, R - L, 300); hills(180, L, R, 0.8); ground(186, 0.8, '#231c2c'); for (const [x, z] of [[-300, 1], [-170, 1.1], [40, 0.7], [92, 0.56], [340, 0.66], [480, 1.1], [620, 1]]) house(x, 192, z, 0); for (const [x, h] of [[64, 40], [352, 34]]) { fire(x, 172, h * ramp(s, 1, 4), now); for (let n = 0; n < 6; n++) { const t = (now * 0.2 + n / 6) % 1; ell(x + 10 * t + n, 150 - t * 90, 6 + 14 * t, 5 + 10 * t); fill(`rgba(60,48,66,${0.4 * (1 - t) * ramp(s, 1, 4)})`); } }
      for (const [x, v, t, z] of WISPS) { const y = 204 + v * 88; if (Math.abs(x - 200) < half + 10) for (const d of [-0.8, 0.5]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 3, y - 6 * z, x + d * 13 * z, y - 3 * z + Math.sin(t) * 3); ink(STRAW, 0.45, 1.1); } }
      const go = ramp(s, 0, 7); for (const [d, y, z] of [[-170, 216, 0.85], [-262, 262, 1.5], [330, 236, 1]]) { const x = lerp(d - 60, d + 400, go), run = s < 7 ? s * 11 : 1.2; ell(x + 30 * z, y + 2, 70 * z, 4); fill('rgba(6,4,14,0.6)'); chariot(x, y, z, run, x * 0.08, { now }); for (const e of [-8, 10]) spear(x + e * z, y - 34 * z, 52 * z, 0.3, RED); haze(x - 2 * z, y - 45 * z, 24, 0.8, RED); light(x - 2 * z, y - 45 * z, 6.6 * z, RED, 1); for (let n = 0; n < 5; n++) { const t = (now * 1.2 + n / 5) % 1; ell(x - 26 * z - t * 46, y - 3 - t * 12, 4 + 9 * t, 3 + 6 * t); fill(`rgba(170,140,140,${0.4 * (1 - t)})`); } }
    },
    // 城外的战场：断了的轮子，插在地上的戈矛，母马和刚生下的小马
    foal: ({ s, now, half }) => {
      sky(); moon(76, 40, 1); hills(176, L, R, 0.7); ground(186, 0.8, '#1a1a30'); const up = ramp(s, 2.6, 6.4);
      path([[226, 186], [242, 126], [R, 126], [R, 186]]); g.closePath(); fill('#2e2c44'); ink(CLAY, 0.8, 1.4); for (let n = 1; n < 10; n++) seg(242 - n * 2.6, 126 + n * 6, R, 126 + n * 6, CLAY, 0.22, 0.8); for (const x of [322, 346, 370, 394]) seg(x, 126, x, 104, CLAY, 0.9, 2.6); thatch(302, 414, 328, 388, 106, 88); path([[336, 186], [340, 146], [376, 146], [380, 186]]); g.closePath(); fill('#141526'); ink(CLAY, 0.9, 1.3); seg(358, 147, 358, 186, CLAY, 0.7, 1); // 远处夯土的城墙，城门关着
      tufts(210, 296, half, 0.3); at(66, 244, 0.5, () => { spokes(0, 0, 26, 0.3, CLAY, 1); }); g.fillStyle = '#1a1a30'; g.fillRect(34, 252, 70, 22); seg(34, 252, 100, 254, PALE, 0.4, 1); seg(84, 246, 132, 256, CLAY, 1, 4); spear(24, 246, 70, -0.3); spear(118, 226, 56, 0.35); spear(366, 262, 74, 0.24); spear(-60, 250, 70, 0.2); spear(480, 246, 70, -0.3);
      ell(210, 262, 70, 7); fill('rgba(4,6,16,0.6)'); horse(196, 258, 1.5, 0.4 + Math.sin(now * 0.7) * 0.08, 1, coat('22,34,67')); haze(286, 240, 58, 0.5 * ramp(s, 1.2, 3)); const wob = Math.sin(now * 7) * 0.05 * up * (1 - ramp(s, 6, 7)), ly = lerp(276, 264, up); if (s > 0.6) at(290, ly, lerp(0.34, 0, up) + wob, () => horse(0, 0, lerp(0.5, 0.78, up), 0.4, ramp(s, 0.6, 1.8), coat('26,26,48', '#5a6ca0')));
      if (up < 0.9) { g.globalAlpha = 1 - up; for (let n = 0; n < 12; n++) { const x = 256 + n * 6; g.beginPath(); g.moveTo(x, 268); g.quadraticCurveTo(x + 4, 258, x + (n % 2 ? 9 : -3), 254); ink(STRAW, 0.8 * (1 - up), 1.3); } g.globalAlpha = 1; }
    },
    // 不知足：把篱笆一直往外推，把别人的家也圈进来，祸也跟着来
    fence: ({ s, now, half }) => {
      sky(); hills(120, L, R, 0.9); ground(130, 0.8, '#15233c'); tufts(140, 296, half, 0.25); const k = ramp(s, 0.6, 5), rx = lerp(46, 172, k), ry = lerp(20, 58, k), X = 202, Y = 208, bad = ramp(s, 5, 7);
      for (const x of [-300, -170, 500, 630]) house(x, 190, 1, 1); ell(X, Y, rx, ry); fill('rgba(240,150,90,0.13)'); const posts = (front) => { const N = 54, pts = []; for (let n = 0; n <= N / 2; n++) { const t = (front ? 0 : Math.PI) + (n / (N / 2)) * Math.PI, x = X + Math.cos(t) * rx, y = Y + Math.sin(t) * ry; pts.push([x, y]); if (n < N / 2) { seg(x, y + 1, x, y - 15, HOT, 1, 3); } } for (const d of [-5, -11]) { path(pts.map(([x, y]) => [x, y + d])); ink(CLAY, 0.95, 1.7); } };
      posts(false); const all = [[X, 222, 0.86, 1], ...NEIGH].sort((a, b) => a[1] - b[1]); for (const [x, y, z, own] of all) { const inside = ((x - X) / rx) ** 2 + ((y - 8 - Y) / ry) ** 2 < 1.02; house(x, y, z, own ? 1 : inside ? 0 : 1); } haze(X + 34, 226, 32, 0.6, HOT); light(X + 34, 226, 7.4, HOT, 1); posts(true);
      for (let n = 0; n < 11; n++) { const t = Math.PI * (0.02 + n * 0.096) + (n % 2) * 0.05, a = ramp(bad, 0, 0.4), d = lerp(1.7, 1.2, bad), x = X + Math.cos(t) * rx * d, y = Y + Math.sin(t) * ry * d + 6; if (a < 0.02) continue; haze(x, y, 24, 0.7 * a, RED); light(x, y, 6.6, RED, a); seg(x + 8, y + 6, x + 11, y - 14, CLAY, a, 2.4); fire(x + 11, y - 12, 13 * a, now + n); }
    },
    // 想要得到：眼睛只盯着那块玉，一路踩过去
    reach: ({ s, now, half }) => {
      sky(); hills(190, L, R, 0.8); ground(196, 0.8, '#231f30'); const X = lerp(16, 296, ramp(s, 0.5, 6.8)), hop = Math.abs(Math.sin(X * 0.13)) * 4; for (const x of [-290, -150, 500, 660]) house(x, 206, 1.2, 1);
      for (const x of [318, 366]) { g.beginPath(); g.rect(x, 212, 8, 34); fill('#4b3831'); ink(CLAY, 1, 1.3); } g.beginPath(); g.rect(308, 203, 76, 10); fill('#5b4534'); ink(CLAY, 1, 1.5); haze(346, 178, 66, 0.6, '170,226,196'); jade(346, 178, 25);
      for (const [y, off] of [[222, 0], [240, 9], [258, 3]]) for (let x = L + off; x < 306; x += 19) { if (Math.abs(x - 200) > half + 20) continue; const hit = cl((X - x) / 16); if (x < 0 || x > 290 || hit <= 0) crop(x, y, 28, now); else { for (const d of [-1, 0.2, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 5, y - 7 * (1 - hit) - 3, x + 8 + d * 13, y - 20 * (1 - hit) - 1); ink('140,130,100', 0.9, 1.7); } } }
      const j = ramp(X, 118, 146); at(134, 246, 1.5 * j, () => jar(0, 0, 40)); if (j > 0.5) { ell(178, 251, 26 * j, 4.6 * j); fill('rgba(84,140,214,0.85)'); ink(LAMP, 0.8, 1); } const m = ramp(X, 206, 232); man(lerp(222, 252, m), lerp(234, 274, m) - Math.sin(Math.PI * m) * 16, 6.6, lerp(1, 0.6, m));
      gaze(X, 230 - hop, Math.atan2(178 - 230, 346 - X), Math.max(30, 330 - X), 0.75, HOT, 0.12); haze(X, 230 - hop, 34, 0.6, HOT); light(X, 230 - hop, 8, HOT, 1);
    },
    // 左边的罐子越倒越大，永远不满；右边一只小碗，已经满了
    fill: ({ s, now, half }) => {
      sky(); hills(212, L, R, 0.8); ground(212); tufts(240, 296, half); sides(222); const k = ramp(s, 0.3, 7), H = lerp(62, 206, k), W = H * 0.36, X = 118, Y = 262, full = 0.3 + 0.04 * Math.sin(now * 2);
      const body = () => { g.beginPath(); g.moveTo(X - W * 0.62, Y - H); g.bezierCurveTo(X - W * 0.5, Y - H * 0.84, X - W * 1.25, Y - H * 0.72, X - W, Y - H * 0.34); g.quadraticCurveTo(X - W * 0.8, Y - H * 0.06, X - W * 0.5, Y); g.lineTo(X + W * 0.5, Y); g.quadraticCurveTo(X + W * 0.8, Y - H * 0.06, X + W, Y - H * 0.34); g.bezierCurveTo(X + W * 1.25, Y - H * 0.72, X + W * 0.5, Y - H * 0.84, X + W * 0.62, Y - H); g.closePath(); };
      ell(X, Y + 2, W * 1.1, 7); fill('rgba(4,8,20,0.55)'); body(); fill('#1b2748'); g.save(); body(); g.clip(); const gy = Y - H * full; g.fillStyle = '#b98f48'; g.fillRect(X - W * 1.3, gy, W * 2.6, H); for (let n = 0; n < 130; n++) { const x = X - W * 1.1 + ((n * 37) % 100) * W * 0.022, y = gy + 2 + ((n * 23) % 70) * 1.1; ell(x, y, 2.4, 1.5); fill('rgba(255,226,158,0.8)'); } g.restore(); seg(X - W, gy, X + W, gy, WARM, 0.8, 1.4); body(); ink(HOT, 1, 2.4); ell(X, Y - H, W * 0.62, W * 0.15); ink(HOT, 1, 2.2);
      for (let n = 0; n < 20; n++) { const t = (now * 0.8 + n / 20) % 1; if (s > 7.4) break; const x = lerp(X + W * 0.62 + 16, X, t), y = t < 0.4 ? lerp(Y - H - 4, Y - H - 14, t / 0.4) : lerp(Y - H - 14, gy, (t - 0.4) / 0.6); ell(x, y, 2.4, 1.6); fill(`rgb(${GOLD})`); } light(X + W * 0.62 + 20, Y - H - 2, 7.6, HOT, 1); haze(X + W * 0.62 + 20, Y - H - 2, 32, 0.6, HOT); seg(X + W + 4, Y, X + W * 0.62 + 12, Y - H + 4, CLAY, 1, 3); seg(X + W + 18, Y, X + W * 0.62 + 24, Y - H + 4, CLAY, 1, 3); for (let n = 1; n < H / 16; n++) { const u = (n * 16) / H; seg(lerp(X + W + 4, X + W * 0.62 + 12, u), Y - u * (H - 4), lerp(X + W + 18, X + W * 0.62 + 24, u), Y - u * (H - 4), CLAY, 1, 2.2); }
      haze(306, 240, 62, 0.35 + 0.3 * k); bowl(306, 262, 1.9, now); sage(352, 246, 8, now);
    },
    // 春夏秋冬换过去，他还是那碗饭，还是觉得够
    years: ({ s, now, half }) => {
      const v = Math.min(3.999, s / 2.05), n0 = Math.floor(v), f = ease((v - n0 - 0.7) / 0.3), n1 = Math.min(3, n0 + 1), snow = (n0 === 3 ? 1 : n1 === 3 ? f : 0); sky(); hills(200, L, R, 0.8); ground(206, 0.8, '#15213c'); if (snow > 0) { g.fillStyle = `rgba(150,172,214,${0.7 * snow})`; g.fillRect(L, 206, R - L, 500); } tufts(236, 296, half, 0.35 * (1 - snow)); for (const [x, n] of [[-300, 0], [-160, 1], [510, 1], [660, 0]]) (n ? house : bush)(x, 216, 1.3, 1);
      const TX = 300, TY = 240; ell(TX, TY + 2, 60, 7); fill('rgba(4,8,20,0.5)'); for (const [a, b, c, d, w] of YEAR.limbs) { seg(TX + a, TY + b, TX + c, TY + d, BARK, 1, w); if (snow > 0 && w < 7) seg(TX + a, TY + b - w * 0.5 - 0.6, TX + c, TY + d - w * 0.5 - 0.6, '240,246,255', snow, 1.6); }
      const leaves = (n, a) => { if (n === 3 || a <= 0.01) return; for (const [x, y, t, o] of YEAR.tips) { if (n === 0) { for (let m = 0; m < 4; m++) { ell(TX + x + Math.cos(m * 1.57 + o) * 2.5, TY + y + Math.sin(m * 1.57 + o) * 2.5, 2.2, 1.8); fill(`rgba(${SEASON[0]},${a * (0.6 + 0.4 * o)})`); } } else { ell(TX + x, TY + y, 7, 4, t + Math.sin(now + o * 9) * 0.1); fill(`rgba(${SEASON[n]},${a * (0.55 + 0.45 * o)})`); } } }; leaves(n0, n0 === 3 ? 0 : 1 - f); if (n1 !== n0) leaves(n1, f);
      house(84, 234, 1.8, 1); if (snow > 0) at(84, 234, 0, () => { g.scale(1.8, 1.8); g.beginPath(); g.moveTo(-31, -28); g.lineTo(-17, -49); g.quadraticCurveTo(0, -52, 17, -49); g.lineTo(31, -28); g.quadraticCurveTo(16, -34, 0, -31); g.quadraticCurveTo(-16, -35, -31, -28); g.closePath(); fill(`rgba(230,238,252,${snow})`); });
      const c = SEASON[f > 0.5 ? n1 : n0], fall = f > 0.5 ? n1 : n0; if (fall !== 1) for (const [x, d, t, z] of WISPS) { const y = -20 + ((d + now * 0.09 * z) % 1) * 310; ell(x + Math.sin(now + t) * 10, y, fall === 3 ? 1.7 : 3, fall === 3 ? 1.7 : 1.8, now + t); fill(`rgba(${c},0.85)`); }
      haze(160, 246, 60, 0.5); bowl(160, 264, 1.7, now); sage(204, 248, 8, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
