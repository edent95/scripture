// 《道德经》第 33 章的画面，八句话各画一件事：一个一个看进别人心里的人；低头在水里看见自己的人；拔河，把一群人拉过线的人；拉住自己那匹狂奔的马；堆满东西还嫌少的大屋，和一碗饭就亮起来的小屋；一步步走上雪山的人；大风里根抓着石头的树；自己灭了、火却一盏一盏传下去的灯。没有情节，只画经文说的关系。
// 和第 1 到 32 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；心 = 一个圆圈，被搅动 = 橙色的乱线（第 3、12、20、31 章）；想要更多 = 橙色；往哪里看 = 从光点照出去的一小片光（第 17 章）；虚线 = 还没有的（第 14、15 章）；死了的人 = 只剩一圈的空光（第 31 章）；生命的根 = 土里的金线（第 16、26 章）。
// 这一章自己的说法：每组两句，前一句看外面、胜外面 = 蓝白光点，后一句看自己、胜自己 = 金光点；自己的脾气 = 一匹狂奔的马。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, HOT, LEAF, RED, WARM, taoProps } from './tao-te-ching-30.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '了解别人的人聪明', set: 'others', dur: 7.5, p: {} },
  { at: '了解自己的人明白', set: 'pond', dur: 7.5, p: {} },
  { at: '战胜别人的人有力量', set: 'tug', dur: 7, p: {} },
  { at: '战胜自己的人强大', set: 'horse', dur: 8, p: {} },
  { at: '知道满足的人富有', set: 'enough', dur: 8, p: {} },
  { at: '坚持去做的人有志气', set: 'climb', dur: 8, p: {} },
  { at: '不丢掉自己根基的人长久', set: 'roots', dur: 8, p: {} },
  { at: '死了却没有消亡的人长寿', set: 'flame', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const FLAKES = (() => { const q = seeded(3301); return Array.from({ length: 150 }, () => [L + q() * (R - L), q(), 0.7 + q() * 1.1, q() * TAU]); })();
const LEAVES = (() => { const q = seeded(3303); return Array.from({ length: 46 }, () => [q(), 40 + q() * 190, 0.5 + q() * 0.6, q() * TAU]); })();
// 上山的路，从山脚弯到山顶
const TRAIL = [[58, 262], [150, 250], [250, 236], [268, 224], [206, 208], [150, 194], [160, 180], [222, 168], [246, 154], [214, 138], [190, 124], [206, 108], [222, 94], [212, 78]];
const along = (pts, u) => { const lens = [0]; for (let n = 1; n < pts.length; n++) lens.push(lens[n - 1] + Math.hypot(pts[n][0] - pts[n - 1][0], pts[n][1] - pts[n - 1][1])); const d = cl(u) * lens.at(-1); let n = 1; while (n < pts.length - 1 && lens[n] < d) n++; const k = (d - lens[n - 1]) / (lens[n] - lens[n - 1]); return [lerp(pts[n - 1][0], pts[n][0], k), lerp(pts[n - 1][1], pts[n][1], k)]; };

const sets = (K0) => {
  const K = taoProps(K0);
  const { g, at, ell, fill, hills, horse, ink, light, path, ring, seg, sky, haze, dashed, fade, man, sage, shape, box, shade, mix, house, sides, bush, tree, gaze, flame, campfire, foot, pot, field } = K;
  const { thatch } = taoFolk(K);
  /** 一颗心：圆圈，里面用 f 画东西；on 看见了几成 */
  const heart = (x, y, r, on, f, c = LAMP) => { haze(x, y, r * 1.7, 0.4 * on, c === LAMP ? GOLD : c); { const q = g.createRadialGradient(x, y, r * 1.25 * 0.2, x, y, r * 1.25); q.addColorStop(0, 'rgba(18,28,58,0.92)'); q.addColorStop(0.72, 'rgba(18,28,58,0.72)'); q.addColorStop(1, 'rgba(18,28,58,0)'); ell(x, y, r * 1.25, r * 1.25); g.fillStyle = q; g.fill(); } g.save(); ell(x, y, r - 1, r - 1); g.clip(); fade(on, () => at(x, y, 0, f)); g.restore(); };
  const dots = (x, y0, y1, c = LAMP) => { { const q = g.createLinearGradient(0, y0, 0, (y1 - 26)); q.addColorStop(0, `rgba(${c},0.5)`); q.addColorStop(1, `rgba(${c},0.05)`); path([[x - 2, y0], [x + 2, y0], [x + 24, (y1 - 26)], [x - 24, (y1 - 26)]]); g.closePath(); g.fillStyle = q; g.fill(); } }; // 从人那里往上的一小片光
  const tangle = (k, now, r = 1) => { for (let m = 0; m < 3; m++) { g.beginPath(); for (let u = 0; u <= 1; u += 0.014) { const t = u * TAU * (4 + m), d = (30 * Math.abs(Math.sin(u * 9 + m * 1.3 + now * 0.3)) + 5) * r; g.lineTo(Math.cos(t + m * 2 + now * 0.4) * d, Math.sin(t + m * 2 + now * 0.4) * d * (0.82 + 0.18 * Math.sin(u * 23 + m))); } ink(HOT, k, 1.6); } };
  /** 高脚的小油灯，底在 (x, y) */
  const lamp = (x, y, z, on, now) => { shade(x, y, 17 * z, 3); shape([[x - 14 * z, y], [x - 10 * z, y - 5 * z], [x - 4 * z, y - 8 * z], [x - 3.4 * z, y - 18 * z], [x + 3.4 * z, y - 18 * z], [x + 4 * z, y - 8 * z], [x + 10 * z, y - 5 * z], [x + 14 * z, y]], '#5b4a3c', GOLD, 1, 1.2); g.beginPath(); g.moveTo(x - 16 * z, y - 25 * z); g.lineTo(x - 15 * z, y - 18 * z); g.lineTo(x + 15 * z, y - 18 * z); g.lineTo(x + 16 * z, y - 25 * z); g.closePath(); fill('#6b5644'); ink(GOLD, 1, 1.2); if (on > 0.02) flame(x, y - 25 * z, 21 * z * on, 11 * z, now, 0.9 * on); };

  return {
    // 他一个一个看过去，看见每个人心里装着什么；他自己的那片光里还是空的
    others({ s, now, half }) {
      field(214, half); sides(224, 1.1); const X = 74, Y = 238, P = [[186, 116, 34], [272, 104, 34], [352, 122, 32]], on = P.map((_, n) => ramp(s, 1 + n * 1.7, 2.2 + n * 1.7)), who = [[186, 240], [270, 246], [350, 238]];
      const aim = lerp(lerp(0, 1, ramp(s, 2.3, 2.9)), 2, ramp(s, 4, 4.6)), i = Math.min(1, Math.floor(aim)), [ax, ay] = [lerp(P[i][0], P[i + 1][0], aim - i), lerp(P[i][1], P[i + 1][1], aim - i)]; gaze(X, Y, Math.atan2(ay - Y, ax - X), Math.hypot(ax - X, ay - Y) + 24, 0.55 * ramp(s, 0.3, 1.2), LAMP, 0.13);
      const IN = [() => { house(0, 20, 0.78); }, () => { g.beginPath(); g.moveTo(-24, -4); g.quadraticCurveTo(-18, 20, 0, 20); g.quadraticCurveTo(18, 20, 24, -4); g.closePath(); fill('#6b5644'); ink(GOLD, 1, 1.5); ell(0, -4, 24, 6); fill('#f1e9d6'); ink(GOLD, 1, 1.2); for (let n = -1; n < 2; n++) { g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(n * 9 + Math.sin(u * 6 + now * 1.4 + n) * 2, -12 - u * 13); ink(LAMP, 0.7, 1.1); } }, () => { tangle(1, now, 0.95); }];
      P.forEach(([x, y, r], n) => { heart(x, y, r, on[n], IN[n], n === 2 ? HOT : LAMP); const [mx, my] = who[n]; dots(mx, my - 14, y + r + 10); man(mx, my + Math.sin(now * 1.4 + n) * 0.8, 6.6); }); haze(X, 142, 40, 0.22, LAMP); dots(X, Y - 16, 188); man(X, Y, 8.5);
    },
    // 他低头看水，水静下来，看见自己：有乱的地方，也有亮的地方
    pond({ s, now, half }) {
      sky(); hills(120, L, R, 0.8); const calm = ramp(s, 1.2, 5), H = 150; g.fillStyle = '#1c2a4c'; g.fillRect(L, 120, R - L, 40); seg(L, 120, R, 120, PALE, 0.5, 1); for (const [x, z, n] of [[36, 0.9, 0], [364, 0.8, 0], [-90, 1.1, 1], [500, 1.1, 1]]) n ? bush(x, 150, z) : tree(x, 150, z * 0.8, now);
      { const q = g.createLinearGradient(0, H, 0, 300); q.addColorStop(0, '#2a5596'); q.addColorStop(1, '#152b56'); g.fillStyle = q; g.fillRect(L, H, R - L, 500); } seg(L, H, R, H, LAMP, 0.95, 1.6); shape([[150, 152], [160, 141], [184, 136], [222, 137], [244, 142], [252, 152]], '#3a4870', LAMP, 1, 1.4);
      const amp = 7 * (1 - calm); haze(200, 226, 110, 0.6 * calm); at(200, 226, 0, () => { g.beginPath(); for (let t = 0; t <= TAU + 0.05; t += 0.08) g.lineTo(Math.cos(t) * 50 + Math.sin(Math.sin(t) * 5 + now * 3) * amp, Math.sin(t) * 50); ink(GOLD, 0.08 + 0.92 * calm, 2.2); g.save(); g.clip(); fade(calm, () => { ell(0, 0, 50, 50); fill('rgba(12,22,48,0.7)'); at(-16, 6, 0, () => tangle(1, now, 0.62)); haze(19, -10, 42, 0.9); light(19, -10, 6.5, GOLD, 1); }); g.restore(); });
      for (let n = 0; n < 9; n++) { const u = (now * 0.16 + n / 9) % 1; if (calm < 0.98) { ell(200, 214, 20 + u * 190, (20 + u * 190) * 0.34); ink(LAMP, 0.6 * (1 - u) * (1 - calm), 1.2); } } for (let n = 0; n < 40; n++) { const x = L + ((n * 97) % (R - L)), y = 162 + ((n * 41) % 120); if (Math.abs(x - 200) > 66) seg(x, y, x + 26, y, LAMP, 0.28, 0.9); }
      light(200, 164, 5.5, GOLD, 0.3 + 0.35 * calm); sage(200, 126, 9, now);
    },
    // 拔河：一个大力气的人，把对面三个人拉过中间那条线
    tug({ s, now, half }) {
      field(196, half); sides(206, 1.1); const k = ramp(s, 1.2, 5.6), jit = Math.sin(now * 9) * 1.8 * (1 - ramp(s, 5.6, 6.4)), dx = -86 * k + jit; tree(60, 206, 0.8, now); tree(352, 206, 0.7, now); shape([[197, 200], [203, 200], [208, 300], [192, 300]], '#c9a45c', WARM, 1, 1); g.save(); g.translate(200, 236); g.scale(1.34, 1.34); g.translate(-206, -236);
      const lx = 112, y = 236; path([[lx + dx * 0.35, y], [214 + dx, y + (1 - k) * 1], [300 + dx, y]]); ink(CLAY, 1, 3); for (let n = 0; n < 22; n++) { const x = lerp(lx + dx * 0.35, 300 + dx, n / 21); seg(x - 2, y - 1.8, x + 2, y + 1.8, '90,60,46', 1, 1); } shape([[214 + dx - 4, y], [214 + dx + 4, y], [214 + dx + 5, y + 17], [214 + dx, y + 12], [214 + dx - 5, y + 17]], '#8e3f4c', RED, 1, 1);
      for (const [x, n] of [[234, 0], [260, 1], [286, 2]]) { const X = x + dx; for (let m = 0; m < 2; m++) seg(X + 6 + m * 5, y + 13, X + 6 + m * 5 + 40 * k, y + 13 + m * 3, CLAY, 0.7 * k, 1.6); man(X, y + (n % 2 ? 4 : -4), 6.8); } const X = lx + dx * 0.35; haze(X, y, 46, 0.6, LAMP); light(X, y, 13, LAMP, 1); for (let n = 0; n < 3; n++) seg(X - 20 - n * 6, y - 12 + n * 10, X - 30 - n * 6, y - 14 + n * 12, LAMP, 0.9 * (1 - ramp(s, 5.6, 6.6)), 1.8); for (let m = 0; m < 2; m++) seg(X - 4 + m * 9, y + 17, X + 44 * k + m * 9, y + 18 + m * 3, CLAY, 0.7 * k, 1.6); g.restore();
    },
    // 狂奔的马被绳子拉住，慢慢停下来；心里的乱线也平了
    horse({ s, now, half }) {
      field(198, half); sides(208, 1.1); const calm = ramp(s, 2.4, 5.6), run = (1 - calm), X = 262 + Math.sin(now * 5) * 7 * run - 10 * calm, Y = 246, gait = -0.2 + s * 9 * run; haze(X, 200, 120, 0.7 * run, RED); shade(X, 247, 62, 6); for (let n = 0; n < 6; n++) { const u = (now * 1.6 + n / 6) % 1; ell(X - 40 - u * 50, 242 - u * 14, 3 + u * 7, 2 + u * 5); fill(`rgba(${CLAY},${0.5 * (1 - u) * run})`); }
      horse(X, Y, 1.35, gait, 1, [mix('110,48,56', '36,50,87', calm).replace(/^(.*)$/, 'rgb($1)'), mix(RED, LAMP, calm), '24,36,66']);
      for (let n = 0; n < 7; n++) { const w = Math.sin(now * 6 + n) * 5, hx = X + 12 + n * 4.4, hy = Y - 58 - n * 4; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(hx - 16, hy - 14 + w, hx - 34, hy - 5 + w); ink(HOT, 0.95 * run, 2.4); } 
      const gx = lerp(92, 124, ramp(s, 0.4, 2.4)) + Math.sin(now * 9) * 2 * run, gy = 236, hx = X + 54, hy = Y - 66; { const sag = lerp(-4, 40, calm), pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([lerp(gx, hx, u), lerp(gy, hy, u) + sag * 4 * u * (1 - u) * (1 - u * 0.4)]); path(pts); ink(GOLD, 1, 2); } sage(gx, gy, 9, now);
      heart(gx + 4, 126, 36, 1, () => { fade(run, () => tangle(1, now, 1)); fade(calm, () => { g.fillStyle = '#2b5a98'; g.fillRect(-40, 4, 80, 60); seg(-40, 4, 40, 4, LAMP, 1, 1.8); for (let n = 1; n < 3; n++) seg(-26 + n * 5, 4 + n * 9, 26 - n * 5, 4 + n * 9, WARM, 0.8, 1.3); }); }, GOLD); dots(gx + 1, gy - 18, 172, GOLD);
    },
    // 左边的大屋东西越堆越多，还想要虚线里的；右边的小屋只有一碗饭，满屋都亮
    enough({ s, now, half }) {
      field(194, half); bush(-90, 206, 1.2); house(-210, 206, 1.1, 0.7); bush(492, 206, 1.2); house(610, 206, 1.1, 0.7); const more = ramp(s, 0.2, 5), glow = ramp(s, 2, 6);
      shade(118, 246, 112, 7); box(28, 146, 176, 98, '#3d3135', CLAY, 1, 1.6); for (let y = 146 + 10; y < 244 - 3; y += 11) seg(28 + 2, y, 204 - 2, y + 0.8, '226,182,140', 0.22, 0.8); thatch(8, 224, 36, 196, 148, 104);
      const ST = []; for (let r = 0; r < 3; r++) for (let n = 0; n < 6 - r; n++) ST.push([50 + n * 22 + r * 11, 242 - r * 25, r, n]); ST.forEach(([x, y, r, n], i) => { const q = cl(more * ST.length * 1.05 - i + 4); if (q > 0) { const yy = y - (1 - q) * 40; if ((r + n) % 3 === 2) { for (let m = 0; m < 4; m++) { ell(x, yy - 3 - m * 5, 9.5, 3.4); fill('#b08a3c'); ink(WARM, q, 1); } } else pot(x, yy, 25, 0.7); } });
      dashed(() => { for (const [x, y] of [[74, 172], [102, 172], [130, 172], [158, 172]]) { g.beginPath(); g.rect(x - 9, y - 22, 18, 20); ink(HOT, 0.95 * ramp(s, 3.4, 5), 1.5); } }, [4, 3]); const ox = 234, oy = 236; for (let m = 0; m < 2; m++) at(ox, oy, 0, () => tangle(0.8 * ramp(s, 1.6, 3.6), now + m, 0.5)); light(ox, oy, 6.5, HOT, 1); gaze(ox, oy, -2.62, 62, ramp(s, 3, 4.4), HOT);
      haze(316, 206, 120, 0.25 + 0.75 * glow); shade(316, 246, 62, 6); box(272, 176, 88, 68, '#4a3a34', GOLD, 1, 1.6); g.fillStyle = `rgba(255,214,140,${0.1 + 0.42 * glow})`; g.fillRect(272, 176, 88, 68); thatch(258, 374, 282, 350, 178, 144); box(304, 224, 44, 5, '#6b4450', RED, 1, 1); for (const x of [308, 344]) seg(x, 229, x, 243, RED, 1, 1.8); g.beginPath(); g.moveTo(314, 210); g.quadraticCurveTo(316, 223, 326, 223); g.quadraticCurveTo(336, 223, 338, 210); g.closePath(); fill('#6b5644'); ink(GOLD, 1, 1.3); ell(326, 210, 12, 4.4); fill('#f7efdc'); ink(GOLD, 1, 1); for (let n = 0; n < 2; n++) { g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(322 + n * 8 + Math.sin(u * 6 + now * 1.4 + n) * 2, 203 - u * 15); ink('255,255,255', 0.7, 1.1); } sage(290, 228, 7.5, now);
    },
    // 别人在山脚的火边歇着；他在雪里一步一步往上走，走到了山顶
    climb({ s, now, half }) {
      sky(); hills(232, L, R, 1); const M = [[-60, 300], [20, 244], [66, 210], [92, 190], [128, 140], [150, 128], [180, 84], [212, 62], [238, 88], [262, 104], [290, 150], [318, 172], [350, 214], [400, 246], [470, 300]]; path(M); g.closePath(); fill('#22315a'); ink(LAMP, 1, 1.8); for (let n = 0; n < 26; n++) { const top = along(M, 0.1 + n * 0.031); seg(top[0] + 6, top[1] + 16, top[0] - 4, top[1] + 44 + (n % 4) * 9, PALE, 0.3, 0.9); } shape([[180, 84], [212, 62], [238, 88], [230, 98], [222, 90], [212, 102], [202, 92], [192, 102]], '#dfe8fb', LAMP, 1, 1.2);
      g.fillStyle = LANDY; g.fillRect(L, 262, R - L, 300); seg(L, 262, R, 262, PALE, 0.7, 1.2); const k = ramp(s, 0.3, 7), pts = []; for (let u = 0; u <= 1.001; u += 0.01) pts.push(along(TRAIL, u)); path(pts); ink(PALE, 0.35, 1.1); for (let n = 1; n < 62; n++) { const u = n / 62; if (u > k - 0.012) break; const [x, y] = along(TRAIL, u), z = lerp(0.72, 0.42, u); ell(x + (n % 2 ? 1.6 : -1.6), y + (n % 2 ? 2 : -1), 3.4 * z, 2 * z); fill(`rgba(${WARM},0.95)`); }
      for (const [x, y, r, t] of FLAKES) { if (Math.abs(x - 200) > half + 10) continue; const v = (y + now * 0.075 * r) % 1; ell(x + Math.sin(now * 0.8 + t) * 7, lerp(-80, 262, v), r, r); fill(`rgba(236,242,255,${0.7 * Math.sin(Math.PI * v)})`); } campfire(334, 274, 22, now); for (const [x, y] of [[306, 269], [316, 279], [353, 279], [363, 268]]) man(x, y, 5.2); const [x, y] = along(TRAIL, k); sage(x, y - 6, lerp(8.5, 6.6, k), now);
    },
    // 大风里，没有根的草团滚走了；这棵树的根牢牢抓着石头
    roots({ s, now, half }) {
      sky(); hills(196, L, R, 0.8); const Y = 186, wind = 0.35 + 0.65 * ramp(s, 0.4, 2.6), X = 196; g.fillStyle = '#2a2634'; g.fillRect(L, Y, R - L, 500); seg(L, Y, R, Y, CLAY, 1, 1.7); for (let n = 0; n < 60; n++) { const x = L + ((n * 83) % (R - L)), y = Y + 14 + ((n * 47) % 96); ell(x, y, 3 + (n % 3), 1.8 + (n % 2)); ink(CLAY, 0.32, 0.9); } for (const [x, y, a, b] of [[150, 246, 28, 15], [236, 240, 32, 17], [194, 272, 30, 13]]) { ell(x, y, a, b); fill('#46466a'); ink(PALE, 0.95, 1.4); seg(x - a * 0.4, y - b * 0.3, x + a * 0.1, y - b * 0.5, PALE, 0.5, 1); }
      const glow = ramp(s, 2, 6); haze(X, 232, 110, 0.5 * glow, GOLD, 1.2); for (const r of [[[0, 0], [-14, 22], [-52, 32], [-74, 62], [-78, 90]], [[0, 0], [-6, 32], [-20, 58], [-24, 98]], [[0, 0], [6, 30], [16, 60], [30, 98]], [[0, 0], [16, 20], [54, 28], [78, 56], [84, 88]], [[-32, 27], [-62, 28], [-98, 42]], [[40, 24], [72, 26], [106, 44]]]) { g.beginPath(); r.forEach(([a, b], n) => (n ? g.quadraticCurveTo(X + (r[n - 1][0] + a) / 2, Y + b - 6, X + a, Y + b) : g.moveTo(X + a, Y + b))); ink(BARK, 1, 5); ink(GOLD, 0.25 + 0.75 * glow, 2); }
      at(X, Y + 2, 0, () => { g.transform(1, 0, -0.16 * wind - 0.03 * Math.sin(now * 3.4) * wind, 1, 0, 0); tree(0, 0, 1.42, now * 2.4, { sway: 5 }); });
      for (let n = 0; n < 17; n++) { const u = (now * 0.55 + n * 0.381) % 1, x = L + u * (R - L), y = 34 + ((n * 53) % 150), pts = []; for (let v = 0; v <= 1.001; v += 0.08) pts.push([x + v * 100, y + Math.sin(v * 5 + n) * 6]); path(pts); ink(PALE, 0.6 * Math.sin(Math.PI * u), 1.3); } for (const [o, y, v, t] of LEAVES) { const u = (o + now * 0.24 * v) % 1; at(L + u * (R - L), y * 0.8 + Math.sin(now * 3 + t) * 9, now * 4 + t, () => { ell(0, 0, 4.4, 2.2); fill(`rgba(${LEAF},0.75)`); }); }
      for (let n = 0; n < 4; n++) { const x = 60 + n * 84 + s * 15 * (n % 2 ? 1.5 : 1) * wind + (n > 1 ? 20 : 0), y = Y - 11 - Math.abs(Math.sin(s * 2.4 + n)) * 13; if (Math.abs(x - X) < 24) continue; at(x, y, s * 2.4 + n, () => { for (let m = 0; m < 7; m++) { g.beginPath(); g.arc(Math.cos(m) * 2.4, Math.sin(m * 2) * 2.4, 5 + (m % 4) * 1.8, m, m + 4.4); ink('200,176,120', 0.95, 1.2); } }); }
    },
    // 第一个人把火传给下一个，自己只剩一圈空光；火一盏一盏传下去
    flame({ s, now, half }) {
      field(206, half); const XS = [48, 108, 168, 228, 288, 348], ON = XS.map((_, n) => (n ? ramp(s, 1 + n * 1.05, 1.9 + n * 1.05) : 1)), out = ramp(s, 2.6, 4.2); tree(84, 212, 0.62 + 0.34 * ramp(s, 2, 7), now); for (const [x, n] of [[-90, 1], [-200, 0], [500, 0], [610, 1]]) n ? bush(x, 216, 1.2) : house(x, 216, 1.1); for (const [x, y, z, n] of [[196, 208, 0.7, 2], [262, 208, 0.62, 4], [330, 208, 0.74, 5]]) house(x, y, z, ON[n]);
      XS.forEach((x, n) => { lamp(x, 262, 1.02, ON[n], now + n); const y = 250; if (!n) { if (out < 1) sage(x - 24, y, 7 * (1 - 0.4 * out), now, 1 - out); if (out > 0.02) { ell(x - 24, y, 7, 7); fill('#10193a'); ring(x - 24, y, 7, GOLD, out, 1.8); } } else { const q = ramp(s, 0.2 + (n - 1) * 0.9, 1.4 + (n - 1) * 0.9); man(lerp(x + 40, x - 24, q), y + Math.sin(now * 1.4 + n) * 0.8, 5.8, q, mix(LAMP, GOLD, ON[n] * 0.9)); } if (n) { const u = cl((s - 0.4 - n * 1.05) / 0.8); if (u > 0 && u < 1) { const px = lerp(XS[n - 1], x, u), py = 232 - Math.sin(u * Math.PI) * 20; haze(px, py, 22, 0.8); light(px, py, 3.6, GOLD, 1); } } });
    },
  };
};
const LANDY = '#131d39';

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
