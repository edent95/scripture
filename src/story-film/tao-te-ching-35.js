// 《道德经》第 35 章的画面：罐子、屋子、山都有边，后面那片金光没有边；山上一串串灯火都往这里来；来的人放下长矛，坐到大家中间；湖水静下来的村子；路边的钟声和鼎里的香气，过路的人放下包袱停住脚；一桌有颜色的菜，和一碗清水；看得见的树和看不见的金光；听得到的钟和听不到的金光；一桶一桶打上来，水面还在原来那么高的井。没有情节，只画经文说的关系。
// 和第 1 到 34 章同一套说法：道 = 没有边的金光；照着道做事的人 = 金光点，别人 = 蓝白光点；拿着兵器的 = 红光点，放下就变回蓝白（第 30 章）；守住 = 一根从自己通到道的金线（第 22 章）；话 = 金色的珠子（第 17 章）；五样味道用同一组五个颜色（第 12 章）；找不到东西的地方 = 虚线的空圈（第 4、14 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）。
// 这一章自己的说法：大象 = 比所有有边的东西都大、自己没有边的光；没有味道 = 透明的珠子和清水。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, LAND, RED, WARM, taoProps } from './tao-te-ching-30.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '守住大象', set: 'image', dur: 7.5, p: {} },
  { at: '都会来归附', set: 'come', dur: 8, p: {} },
  { at: '来了也不会受伤害', set: 'safe', dur: 7.5, p: {} },
  { at: '安稳、平和、太平', set: 'peace', dur: 8, p: {} },
  { at: '音乐和美食', set: 'inn', dur: 7, p: {} },
  { at: '能让过路的人停下来', set: 'inn', dur: 7, p: { next: 1 } },
  { at: '平淡得没有味道', set: 'taste', dur: 8, p: {} },
  { at: '看它，看不见', set: 'look', dur: 7.5, p: {} },
  { at: '听它，听不到', set: 'listen', dur: 7.5, p: {} },
  { at: '用它，用不完', set: 'well', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const SPARKS = (() => { const q = seeded(3501); return Array.from({ length: 190 }, () => [L + q() * (R - L), q(), 0.6 + q() * 1.1, q() * TAU]); })();
// 灯火走来的路：从远处的山上弯到眼前
const ROADS = [[[-60, 120], [30, 150], [20, 186], [110, 210], [150, 238]], [[110, 104], [90, 134], [168, 160], [140, 190], [186, 222]], [[300, 100], [322, 134], [240, 156], [268, 190], [216, 222]], [[470, 122], [380, 150], [392, 188], [300, 208], [252, 238]], [[-260, 170], [-120, 214], [-20, 236], [70, 252], [140, 256]], [[700, 168], [560, 216], [440, 238], [340, 254], [262, 256]]];
const FIVE = [['#3f8f7f', '150,226,196'], ['#a8404a', '240,130,116'], ['#c79a3e', '255,222,140'], ['#c9cede', '244,246,252'], ['#2a2a40', '150,150,190']];

const sets = (K0) => {
  const K = taoProps(K0);
  const { g, at, ell, fill, hills, ink, moon, path, seg, sky, haze, ground, tufts, dashed, man, sage, shape, box, shade, mix, house, bush, tree, gaze, flame, campfire, spear, foot, pot, field } = K;
  const { thatch } = taoFolk(K);
  const glow = (a, now, half, x = 200, y = 120) => { haze(x, y, 330, 0.62 * a, GOLD, 1.7); for (const [px, v, r, t] of SPARKS) if (Math.abs(px - 200) < half + 10) { ell(px + Math.sin(now * 0.3 + t) * 8, lerp(210, -70, v), r, r); fill(`rgba(255,240,200,${a * (0.45 + 0.35 * Math.sin(now * 0.9 + t))})`); } };
  const curve = (P, u) => { const n = P.length - 1, k = cl(u) * n, i = Math.min(n - 1, Math.floor(k)), t = k - i, p = (j) => P[Math.max(0, Math.min(n, j))], f = (d) => { const [a, b, c, e] = [p(i - 1)[d], p(i)[d], p(i + 1)[d], p(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t); }; return [f(0), f(1)]; };
  /** 编钟的一只：挂点在原点，高 h。hit 敲得多响 */
  const bell = (x, y, h, sw = 0) => at(x, y, sw, () => { seg(0, 0, 0, h * 0.2, BRONZE, 1, 2.6); const w = h * 0.36; g.beginPath(); g.moveTo(-w * 0.72, h * 0.2); g.lineTo(w * 0.72, h * 0.2); g.lineTo(w, h); g.quadraticCurveTo(0, h * 0.8, -w, h); g.closePath(); fill('#5d6a52'); ink(BRONZE, 1, 1.5); for (const k of [0.36, 0.5]) for (const d of [-0.5, -0.2, 0.2, 0.5]) { ell(d * w * 1.1, h * k, 1.5, 1.5); fill(`rgb(${BRONZE})`); } seg(-w * 0.86, h * 0.62, w * 0.86, h * 0.62, BRONZE, 0.8, 1); });
  /** 声音：从 (x, y) 往一边散开的短弧 */
  const sound = (x, y, dir, now, a, far = 60, c = WARM) => { for (let n = 0; n < 4; n++) { const u = (now * 0.4 + n / 4) % 1; g.beginPath(); g.arc(x, y, 12 + u * far, dir - 0.4, dir + 0.4); ink(c, a * Math.sin(Math.PI * u), 1.9); } };
  /** 三只脚的青铜鼎，脚底在 y=0 */
  const ding = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); shade(0, 1, 40, 5); flame(0, 0, 18, 24, now, 0.8); for (const [d, e] of [[-24, -1], [24, 1]]) shape([[d - 4, -22], [d + 4, -22], [d + e * 3 + 3, 0], [d + e * 3 - 3, 0]], '#4e5a48', BRONZE, 1, 1.2); g.beginPath(); g.moveTo(-34, -52); g.bezierCurveTo(-38, -24, -20, -16, 0, -16); g.bezierCurveTo(20, -16, 38, -24, 34, -52); g.closePath(); fill('#5d6a52'); ink(BRONZE, 1, 1.7); for (const k of [-44, -39]) seg(-34, k, 34, k, BRONZE, 0.75, 1); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 27 - 5, -66, 10, 14); ink(BRONZE, 1, 2.8); } ell(0, -52, 34, 7); fill('#8a6b42'); ink(WARM, 1, 1.5); for (let n = 0; n < 6; n++) { ell(-22 + n * 9, -52 + (n % 2) * 3 - 1, 3.4, 2); fill('rgba(255,238,200,0.9)'); } });
  const steam = (x, y, now, drift = 0, a = 0.8, h = 44) => { for (let n = -1; n < 2; n++) { g.beginPath(); for (let u = 0; u <= 1.001; u += 0.07) g.lineTo(x + n * 11 + Math.sin(u * 7 - now * 1.6 + n) * 5 * (0.4 + u) + drift * u * u, y - u * h); ink('244,236,214', a, 1.7); } };
  const cup = (x, y, w, c = '#6b5644', line = GOLD) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.86, y + w * 0.92, x - w * 0.4, y + w * 0.92); g.lineTo(x + w * 0.4, y + w * 0.92); g.quadraticCurveTo(x + w * 0.86, y + w * 0.92, x + w, y); g.closePath(); fill(c); ink(line, 1, 1.5); };

  return {
    // 罐子、屋子、山，一样比一样大，都有边；后面那片金光没有边，他握住一根金线
    image({ s, now, half }) {
      const k = ramp(s, 2.8, 6); sky(1 - 0.4 * k); glow(k, now, half); hills(206, L, R, 0.9); ground(206); tufts(218, 288, half); const a = ramp(s, 0.1, 0.9), b = ramp(s, 0.8, 1.8), c = ramp(s, 1.6, 3);
      K.fade(c, () => { shape([[212, 206], [238, 158], [254, 150], [282, 92], [298, 84], [314, 104], [336, 130], [350, 162], [386, 206]], '#233258', LAMP, 1, 1.9); for (let n = 0; n < 9; n++) seg(292 + n * 8 - 20, 112 + n * 8, 282 + n * 9 - 20, 140 + n * 7, PALE, 0.4, 0.9); }); K.fade(b, () => house(158, 214, 1.24)); K.fade(a, () => pot(86, 224, 34, 0));
      for (const [x, n] of [[-90, 0], [-210, 1], [500, 1], [620, 0]]) n ? tree(x, 212, 1, now) : bush(x, 212, 1.2); const u = ramp(s, 4.2, 6.6), pts = []; if (u > 0) { for (let v = 0; v <= 1.001; v += 0.04) pts.push([lerp(200, 196, v * u) + Math.sin(v * 5 + now) * 5 * v, lerp(250, 6, v * u)]); path(pts); ink(GOLD, 0.28, 12); path(pts); ink(WARM, 1, 3.2); haze(196, 20, 90, 0.8 * u); ell(200, 254, 15, 15); ink(WARM, u, 1.8); } sage(200, 254, 9, now);
    },
    // 夜里，一串串灯火从山上弯弯地走下来，都往这里来
    come({ s, now, half }) {
      sky(); for (const [y, h, c] of [[132, 44, '#182548'], [168, 30, '#141f3e'], [206, 18, LAND]]) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, y - h * (0.4 + 0.34 * Math.sin(x * 0.013 + y) + 0.24 * Math.sin(x * 0.031 + y * 2))]); path([...pts, [R, 600], [L, 600]]); g.closePath(); fill(c); path(pts); ink(PALE, 0.65, 1.2); } tufts(226, 290, half, 0.3);
      const k = ramp(s, 0, 7); haze(200, 246, lerp(90, 170, k), 0.85, GOLD, 1.3); for (const P of ROADS) { const pts = []; for (let u = 0; u <= 1.001; u += 0.03) pts.push(curve(P, u)); path(pts); ink('108,94,104', 0.75, 2.6); for (let n = 0; n < 11; n++) { const u = lerp(-0.9 + n * 0.09, 0.05 + n * 0.093, k); if (u < 0) continue; const [x, y] = curve(P, u), z = lerp(0.45, 1, cl((y - 110) / 130)), yy = y - 5 * z - Math.abs(Math.sin(now * 3 + n)) * 1.4 * z * (1 - ramp(s, 6.8, 8)); man(x, yy, 4.8 * z); haze(x + 6 * z, yy, 9 * z, 0.9); ell(x + 6 * z, yy, 1.9 * z, 1.9 * z); fill(`rgb(${WARM})`); } } sage(200, 250, 9, now);
    },
    // 拿着长矛的人小心地走来；大家让出位子，他放下长矛，坐了下来
    safe({ s, now, half }) {
      field(196, half); haze(166, 236, 190, 0.6, GOLD, 1.3); for (const [x, y, z] of [[46, 204, 0.86], [100, 200, 0.7], [-80, 208, 1], [-200, 206, 0.9]]) house(x, y, z); tree(346, 204, 0.8, now); bush(492, 206, 1.1); bush(620, 206, 1.1); const near = ramp(s, 0, 2.2), put = ramp(s, 2.8, 4), sit = ramp(s, 4, 5.8);
      campfire(150, 244, 34, now); const open = ramp(s, 1.4, 3); for (const [x, y, m] of [[84, 238, 0], [98, 260, 0], [136, 272, 0], [178, 270, -10], [206, 226, -20], [160, 214, 0], [112, 218, 0]]) man(x + m * open, y + Math.sin(now * 1.5 + x) * 0.8, 6); sage(204 + 8 * open, 262, 8, now);
      const x = lerp(lerp(384, 296, near), 220, sit), y = lerp(236, 240, sit); if (put < 1) spear(x + 9, y + 11, 48, lerp(0.05, 1.45, put), 0); else spear(305, 252, 48, 1.5, 0); man(x, y, 6.6, 1, mix(RED, LAMP, put)); [[336, 226, 0.5], [352, 248, 0.9]].forEach(([a, b, o]) => { const u = ramp(s, o + 1.2, o + 5); man(lerp(a + 60, a - 48 - o * 10, u), b, 5.8); }); const c = ramp(s, 5.4, 7); if (c > 0) { K.fade(c, () => { cup(236, 250, 8); steam(236, 246, now, 0, 0.7, 15); }); }
    },
    // 起浪的湖静下来，家家亮着灯，灯影和月亮都在水里
    peace({ s, now, half }) {
      sky(); const calm = ramp(s, 0.4, 5), Y = 186; hills(150, L, R, 1); g.fillStyle = '#17223f'; g.fillRect(L, 150, R - L, 40); moon(306, 46, 1); const H = [[44, 182, 0.8], [98, 176, 0.62], [146, 184, 0.86], [214, 178, 0.66], [262, 184, 0.82], [346, 182, 0.8], [-60, 184, 0.9], [-170, 180, 0.8], [450, 182, 0.9], [560, 180, 0.8], [680, 184, 0.9]]; for (const [x, z] of [[14, 0.5], [184, 0.62], [306, 0.6], [386, 0.5], [-110, 0.7], [505, 0.7]]) tree(x, 183, z, now, { sway: lerp(9, 1.2, calm) });
      H.forEach(([x, y, z], n) => { const lit = ramp(s, 0.8 + (n % 6) * 0.6, 2 + (n % 6) * 0.6); house(x, y, z, 0.15 + 0.85 * lit); const pts = []; for (let u = 0; u <= 1.001; u += 0.08) pts.push([x + 10 * z + Math.sin(u * 6 - now + n) * 3 * (0.4 + u) + (1 - calm) * 24 * u, y - 46 * z - u * 26]); path(pts); ink(LAMP, 0.5 * lit, 1.3); }); { const q = g.createLinearGradient(0, Y, 0, 300); q.addColorStop(0, '#234a84'); q.addColorStop(1, '#132a55'); g.fillStyle = q; g.fillRect(L, Y, R - L, 500); } seg(L, Y, R, Y, LAMP, 0.95, 1.5);
      const amp = 7 * (1 - calm); for (let r = 0; r < 8; r++) { const pts = []; for (let x = L; x <= R; x += 8) if (Math.abs(x - 200) < half + 20) pts.push([x, Y + 12 + r * 13 + Math.sin(x * 0.05 + now * 2 + r * 1.7) * amp]); if (pts.length > 1) { path(pts); ink(LAMP, 0.45 * (1 - calm) + 0.1, 1.1); } } for (const [x, y, z] of H) for (let n = 0; n < 5; n++) { const w = (6 - n * 0.7) * z * 1.5; seg(x + 6 * z - w + Math.sin(now + n + x) * (1 + amp * 0.6), Y + 9 + n * 8, x + 6 * z + w, Y + 9 + n * 8, GOLD, 0.8 * calm * (1 - n * 0.14), 1.9); } for (let n = 0; n < 8; n++) { const w = 15 - n * 1.3; seg(306 - w + Math.sin(now + n) * (1 + amp), Y + 10 + n * 9, 306 + w, Y + 10 + n * 9, WARM, 0.9 * calm * (1 - n * 0.09), 2); }
      at(150 + Math.sin(now * 0.4) * 4, 240 + Math.sin(now * 1.6) * (0.8 + amp * 0.5), Math.sin(now * 1.4) * 0.02 * (1 + amp), () => { g.beginPath(); g.moveTo(-42, -9); g.quadraticCurveTo(-26, 9, 0, 9); g.quadraticCurveTo(26, 9, 42, -9); g.quadraticCurveTo(0, 1, -42, -9); g.closePath(); fill('#4b3831'); ink(CLAY, 1, 1.5); man(-10, -8, 5.8); sage(10, -9, 6.4, now); });
    },
    // 路边的屋子里敲着钟，鼎里煮着东西；next：过路的人停住脚，把包袱放下
    inn({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0, on = ramp(a, 0.2, 2); field(190, half); bush(-90, 202, 1.2); house(-210, 202, 1.1); bush(492, 202, 1.2); house(620, 202, 1.1); path([[L, 246], [R, 238], [R, 286], [L, 290]]); g.closePath(); fill('rgba(96,82,90,0.42)'); seg(L, 246, R, 238, CLAY, 0.5, 1.1);
      const X = 262; haze(X, 180, 160, 0.55 * on); shape([[X - 104, 226], [X + 104, 226], [X + 112, 236], [X - 112, 236]], '#2a3760', PALE, 1, 1.4); box(X - 92, 138, 184, 88, 'rgba(255,214,140,0.16)', PALE, 0.6, 1); thatch(X - 122, X + 122, X - 92, X + 92, 138, 98); for (const x of [X - 94, X + 94]) box(x - 4, 138, 8, 88, '#4b3831', CLAY, 1, 1.2);
      for (const x of [X - 80, X + 16]) seg(x, 152, x, 226, CLAY, 1, 3.4); seg(X - 88, 154, X + 24, 154, CLAY, 1, 4.6); const hit = (n) => Math.max(0, Math.sin(now * 2.6 - n * 1.5)) ** 6 * on; [34, 30, 26, 22].forEach((h, n) => { const x = X - 62 + n * 23; bell(x, 156, h, Math.sin(now * 9) * 0.05 * hit(n)); }); man(X - 32, 214, 5.8); seg(X - 32, 213, X - 40 + Math.sin(now * 2.6) * 10, 197, CLAY, 1, 2.2); ding(X + 60, 226, 0.7, now); steam(X + 60, 184, now, -26, 0.85 * on, 38); sound(X - 84, 176, Math.PI, now, 0.95 * on, 70); sound(X - 84, 176, Math.PI * 1.22, now + 0.3, 0.6 * on, 96);
      [[-10, 262, 0], [-44, 272, 1], [-76, 258, 2]].forEach(([x0, y, n]) => { const go = k ? 1 : ramp(s, 0, 7) * 0.62, x = lerp(x0, [128, 90, 54][n], k ? lerp(0.62, 1, ramp(t, 0, 1.8 + n * 0.5)) : go), down = ramp(t, 2.6 + n * 0.5, 3.8 + n * 0.5); for (let m = 0; m < 14; m++) { const fx = x - 14 - m * 11; if (fx < x0 - 100) break; foot(fx, y + 8 + (m % 2) * 4, 0.62, 0, 0.8 * (1 - m / 15)); } gaze(x, y, lerp(0, Math.atan2(190 - y, 200 - x), ramp(t, 1, 2.4)), lerp(28, 66, down), 0.9); const bx = lerp(x - 3, x - 17, down), by = lerp(y - 10, y + 5, down); ell(bx, by, 7, 5.4); fill('#6b5a52'); ink(CLAY, 1, 1.1); man(x, y - Math.abs(Math.sin(now * 4 + n)) * 2 * (k ? 1 - ramp(t, 1.4, 2.4) : 1), 6.4); });
    },
    // 左边五样菜，五种颜色，冒着热气；右边他说的话是透明的，落进一碗清水里
    taste({ s, now }) {
      sky(); g.fillStyle = '#1a2244'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, PALE, 0.6, 1.2); box(-20, 222, 440, 24, '#2d2f4c', CLAY, 0.5, 1); for (const x of [-300, -80, 480, 700]) box(x - 6, -300, 12, 516, '#4b3831', CLAY, 0.9, 1.2); shade(200, 228, 190, 6); box(14, 190, 372, 13, '#6b4450', RED, 1, 1.6); for (const x of [38, 362]) shape([[x - 8, 203], [x + 8, 203], [x + 11, 226], [x - 11, 226]], '#54344a', RED, 1, 1.4);
      FIVE.forEach(([c, line], n) => { const x = 38 + n * 43, y = 170, q = ramp(s, n * 0.25, 1 + n * 0.25); haze(x, y - 8, 34, 0.55 * q, line); steam(x, y - 8, now + n, 0, 0.55 * q, 30); cup(x, y, 19); ell(x, y, 19, 6); fill(c); ink(line, 1, 1.4); for (let m = 0; m < 5; m++) { ell(x - 10 + m * 5, y - 2 - (m % 2) * 3, 4.6, 3.6); fill(c); ink(line, 0.9, 0.9); } });
      const X = 306, Y = 160; cup(X, Y, 32); ell(X, Y, 32, 9); fill('#3e6fae'); ink(LAMP, 1, 1.6); for (let n = 0; n < 3; n++) { const u = (s * 0.5 + n / 3) % 1; g.save(); ell(X, Y, 31, 8); g.clip(); ell(X, Y, 4 + u * 28, 1.2 + u * 8); ink(LAMP, 0.9 * (1 - u) * ramp(s, 2.4, 3), 1.1); g.restore(); }
      for (let n = 0; n < 4; n++) { const u = cl((s - 1.2 - n * 1.4) / 1.6); if (u <= 0 || u >= 1) continue; const x = lerp(262, X, Math.min(1, u * 1.3)), y = u < 0.45 ? lerp(92, 78, u / 0.45) : lerp(78, Y, ((u - 0.45) / 0.55) ** 2); ell(x, y, 6, 6); fill('rgba(206,222,255,0.16)'); ink(LAMP, 1, 1.5); ell(x - 2, y - 2, 1.5, 1.5); fill('#fff'); } sage(252, 94, 9, now); man(364, 158, 6.4); gaze(364, 158, Math.PI, 34, 0.7);
    },
    // 他看得见树；转过来看金光，那里只有一个虚线的空圈
    look({ s, now, half }) {
      field(208, half); const k = ramp(s, 2.4, 4.4); tree(82, 218, 1.12, now); haze(304, 142, 150, 0.42 * k, GOLD, 1.1); const X = 196, Y = 226; gaze(X, Y, lerp(-2.62, -0.64, k), 112, 0.5, LAMP, 0.15); if (k < 0.4) { K.fade(1 - k * 2.4, () => { ell(92, 143, 78, 68); ink(LAMP, 0.9, 1.6); }); }
      for (let n = 0; n < 30; n++) { const t = n * 2.399 + now * 0.07, r = Math.sqrt(n) * 18; ell(304 + Math.cos(t) * r, 142 + Math.sin(t) * r * 0.86, 1.2, 1.2); fill(`rgba(255,240,200,${0.6 * k})`); } dashed(() => { ell(304, 142, 58, 58); ink(LAMP, 0.95 * ramp(s, 4, 5.6), 1.8); }, [7, 6]); man(X, Y, 8); for (const [x, y] of [[168, 246], [226, 248]]) man(x, y, 5.4);
    },
    // 钟敲得响，一圈圈传过来；他走到金光那边，什么声音也没有
    listen({ s, now, half }) {
      field(208, half); const go = ramp(s, 2.6, 4.8); haze(312, 140, 160, 0.3 + 0.4 * go, GOLD, 1.1); for (const x of [44, 136]) { box(x - 4, 108, 8, 124, '#4b3831', CLAY, 1, 1.3); box(x - 11, 228, 22, 8, '#5d6a52', BRONZE, 1, 1.2); } box(28, 98, 124, 11, '#4b3831', CLAY, 1, 1.4); for (const x of [28, 142]) box(x, 97, 10, 13, '#5d6a52', BRONZE, 1, 1.3); shade(90, 236, 66, 6); const hit = Math.max(0, Math.sin(now * 2.2)) ** 5; bell(90, 108, 84, Math.sin(now * 9) * 0.025 * hit); const mx = 132 - hit * 9; seg(mx, 176, mx + 34, 212, CLAY, 1, 3.4); man(mx + 37, 216, 6); sound(126, 150, 0, now, 0.95, 66);
      for (let n = 0; n < 34; n++) { const t = n * 2.399 + now * 0.07, r = Math.sqrt(n) * 17; ell(312 + Math.cos(t) * r, 140 + Math.sin(t) * r * 0.86, 1.3, 1.3); fill('rgba(255,240,200,0.7)'); } dashed(() => { for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(286, 150, 26 + n * 18, -0.5, 0.5); ink(LAMP, 0.9 * ramp(s, 4.6 + n * 0.4, 6 + n * 0.4), 1.8); } }, [5, 6]); const x = lerp(206, 274, go); for (let m = 0; m < 7; m++) { const fx = 210 + m * 9; if (fx < x - 10) foot(fx, 240 + (m % 2) * 4, 0.7, 0); } man(x, 228, 8);
    },
    // 切开来看的井：一桶一桶打上来，罐子都满了，水面还是和虚线一样高
    well({ s, now }) {
      sky(); hills(150, L, R, 0.8); const Y = 158, X = 200, W = 44, lv = 206; g.fillStyle = '#2a2430'; g.fillRect(L, Y, R - L, 500); seg(L, Y, R, Y, CLAY, 1, 1.7); for (let n = 0; n < 60; n++) { const x = L + ((n * 83) % (R - L)), y = Y + 16 + ((n * 47) % 110); if (Math.abs(x - X) > W + 16) { ell(x, y, 3 + (n % 3), 1.8 + (n % 2)); ink(CLAY, 0.32, 0.9); } } haze(X, 290, 190, 0.8, GOLD, 1.5);
      g.fillStyle = '#0c1328'; g.fillRect(X - W, Y - 16, W * 2, 400); { const q = g.createLinearGradient(0, lv, 0, 300); q.addColorStop(0, '#3a72b8'); q.addColorStop(1, '#b7964e'); g.fillStyle = q; g.fillRect(X - W, lv, W * 2, 300); } for (let r = 0; r < 5; r++) for (const e of [-1, 1]) box(e < 0 ? X - W - 11 : X + W, Y - 16 + r * 34, 11, 34, '#6b4f44', CLAY, 1, 1.2); { const pts = []; for (let x = X - W; x <= X + W; x += 4) pts.push([x, lv + Math.sin(x * 0.2 + now * 2.4) * 1.3]); path(pts); ink(LAMP, 1, 2); } for (let n = 0; n < 12; n++) { const u = (now * 0.3 + n / 12) % 1; ell(X - 32 + ((n * 23) % 66), lerp(292, lv + 6, u), 2, 2); fill(`rgba(255,236,186,${Math.sin(Math.PI * u)})`); }
      dashed(() => seg(X - W - 26, lv, X + W + 26, lv, GOLD, 1, 1.8), [6, 5]); for (const e of [-1, 1]) seg(X + e * 52, Y - 14, X + e * 52, 74, CLAY, 1, 4); seg(X - 62, 76, X + 62, 76, CLAY, 1, 5);
      const c = (s * 0.62) % 1, d = s >= 8 ? 0.2 : c < 0.5 ? ease(c * 2) : ease(2 - c * 2), by = lerp(118, lv + 4, d); path([[X + 60, 130], [X + 5, 73], [X, 79], [X, by - 14]]); ink(WARM, 1, 1.8); g.beginPath(); g.moveTo(X - 11, by); g.quadraticCurveTo(X, by - 24, X + 11, by); ink(CLAY, 1, 1.7); shape([[X - 12, by], [X + 12, by], [X + 9, by + 18], [X - 9, by + 18]], '#6b5644', GOLD, 1, 1.4); if (c >= 0.5 || s >= 8) { ell(X, by, 12, 3); fill('#7fb0e8'); ink(LAMP, 1, 1); }
      [[128, 0], [96, 1], [64, 2], [32, 3], [304, 5], [336, 6], [368, 7], [-26, 8], [-64, 9], [426, 10], [464, 11], [-102, 12], [502, 13]].forEach(([x, n]) => { pot(x, Y + 0, 30, 0.86 * ramp(s, 0.4 + (n % 8) * 0.75, 1.4 + (n % 8) * 0.75), GOLD, '#4f86c6'); man(x + 16, Y - 40 + Math.sin(now * 1.6 + n) * 0.8, 5.2); }); sage(X + 66, 132, 7.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
