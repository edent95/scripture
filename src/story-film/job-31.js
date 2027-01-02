// 《约伯记》第 31 章的画面：约伯一条一条起誓，最后画押。和第 29、30 章是同一个城门口、同一盏灯，灯还没有亮。
// 起誓说「要是我做过」的，画他说自己实际怎么做（分饼、开门、羊毛），或者画他甘愿受的罚（连根拔掉、树枝折断、荆棘代替麦子）。画押只画一个记号的动作，不是字。
// 谁是哪种光见 job-kit.js：约伯 = 金；别的人 = 蓝白；恨他的人 = 红；上帝 = 上面来的光。布景的零件在 job-29.js 的 jobYard。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ELIPHAZ, HOLY, RED } from './job-kit.js';
import { CLAYL, LEAF, RN, STONE, jobYard, mod } from './job-29.js';

export const BEATS = [
  { at: '他一条一条起誓', set: 'stand', dur: 6.5, p: {} },
  { at: '和自己的眼睛立了约', set: 'gaze', dur: 7.5, p: {} },
  { at: '数着我的每一步', set: 'count', dur: 7.5, p: {} },
  { at: '公正的天平', set: 'weigh', dur: 7.5, p: {} },
  { at: '就让我撒种', set: 'sow', dur: 8, p: {} },
  { at: '在邻居家门口埋伏', set: 'door', dur: 7.5, p: {} },
  { at: '给别人推磨', set: 'mill', dur: 7, p: {} },
  { at: '一直烧到灭亡之地', set: 'fire', dur: 7.5, p: {} },
  { at: '不把他们的案子当一回事', set: 'rise', dur: 7.5, p: {} },
  { at: '不是也造了我的奴仆', set: 'same', dur: 7.5, p: {} },
  { at: '独自吃我那一口饭', set: 'bread', dur: 7.5, p: {} },
  { at: '绵羊的毛得到温暖', set: 'fleece', dur: 8, p: {} },
  { at: '就挥手欺负孤儿', set: 'arm', dur: 6.5, p: {} },
  { at: '把金子当作指望', set: 'gold', dur: 7, p: {} },
  { at: '看见明月在天上走过', set: 'sunmoon', dur: 8, p: {} },
  { at: '恨我的人遭难', set: 'enemy', dur: 7, p: {} },
  { at: '我的门向行路的人敞开', set: 'open', dur: 7.5, p: {} },
  { at: '遮掩过犯', set: 'cover', dur: 7, p: {} },
  { at: '这是我画的押', set: 'mark', dur: 7, p: {} },
  { at: '当作冠冕绑在头上', set: 'crown', dur: 7.5, p: {} },
  { at: '像领袖一样走到他面前', set: 'go', dur: 8, p: {} },
  { at: '我的田地喊冤告我', set: 'land', dur: 7.5, p: { cry: 1 } },
  { at: '就让荆棘代替麦子', set: 'land', dur: 8, p: { cry: 0, weed: 1 } },
  { at: '约伯的话到这里结束', set: 'end', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.land = { cry: 0, weed: 0 };

const SOIL = '#3b302f', PINK = '244,190,200';

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, moon } = K;
  const { cam, glow, ground, bez, part, along, soul, above, below, circle, scale, poly, box, night, mud, gate, wheat, thorn, sheep, rock, dim, SEAT } = jobYard(K);
  /** 一块饼 */
  const loaf = (x, y, w) => { ell(x, y, w, w * 0.34); fill('#a07040'); ink('255,226,170', 0.95, 1.3); for (let n = 0; n < 6; n++) { const [a, b] = RN[n + 8]; ell(x + (a - 0.5) * w * 1.3, y + (b - 0.5) * w * 0.3, 1.8, 0.9); fill('#6a4426'); } };
  /** 一根倒在地里的犁沟，弯弯的 */
  const field = (F0, wet = 0) => { g.fillStyle = SOIL; g.fillRect(L, F0, R - L, 500); seg(L, F0, R, F0, CLAYL, 0.7, 1.2); for (let r = -9; r <= 9; r++) { const P = bez(200 + r * 22, F0, 200 + r * 40, F0 + 40, 200 + r * 78, F0 + 130, 16); path(P); ink('20,15,18', 0.8, 5); path(P); ink(CLAYL, 0.3, 1); if (wet > 0.01) { path(P); ink('120,160,220', 0.75 * wet, 2.2); } } };
  return {
    // 城门口，灯还灭着。他一个人站到前面
    stand({ s, now }) { gate(now, 0, { town: 0.2, clear: 0.6 }); const k = ramp(s, 0.8, 4), [x, y] = along(bez(62, 222, 120, 236, 188, 216), k); soul(x, y, 4.6 + 1.2 * k, GOLD, now, { a: 0.75 + 0.25 * k, talk: ramp(s, 3.6, 5) }); },
    // 井边走过一点光；他眼前的光柱只照自己的路
    gaze({ s, now }) { cam(200, 240, 1.35, () => {
      const F0 = 172, k = ramp(s, 0.4, 6.6), w = ramp(s, 2, 4.2), v = ramp(s, 1, 2.2) * (1 - w); night(F0); path(bez(-420, 246, 120, 232, 820, 212, 40)); ink('48,60,98', 1, 30); const P = bez(70, 226, 140, 228, 200, 224), [x, y] = along(P, k);
      for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU; ell(272 + Math.cos(t) * 24, 180 + Math.sin(t) * 7, 7, 5); fill('#33406a'); ink(PALE, 0.85, 1); } ell(272, 180, 17, 4.6); fill('#050914'); jar(306, 188, 24, 0.9); soul(lerp(322, 240, k), 164, 4, PINK, now);
      const t = lerp(0.02, -0.46, v) + 0.0, U = (a, d) => [x + Math.cos(a) * d, y - 4 + Math.sin(a) * d]; path([U(t, 8), U(t - 0.13, 170), U(t + 0.13, 170)]); g.closePath(); const q = g.createRadialGradient(x, y, 6, x, y, 170); q.addColorStop(0, `rgba(${GOLD},0.6)`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fill(); soul(x, y - 4, 5.6, GOLD, now); });
    },
    count({ s, now }) {
      const F0 = 140, k = ramp(s, 0.4, 6.4); night(F0); above(0.55, 250, 210); const P = bez(30, 238, 220, 236, 306, 162, 60); path(bez(-160, 262, 220, 246, 330, 140, 50)); ink('44,56,94', 1, 26); [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].forEach((n) => { const u = n / 14; if (u > k) return; const [x, y] = along(P, u), e = n % 2 ? 6 : -6, z = lerp(1.2, 0.7, u); ell(x, y + e * z, 7 * z, 3.4 * z, -0.3 - u * 0.6); fill('#ffe2a0'); glow(x, y + e * z, 20 * z, 12 * z, GOLD, 0.6); const q = cl((k - u) * 16); if (q < 1) seg(lerp(250, x, q * 0.7), lerp(-20, y, q * 0.7), x, y, HOLY, 0.8 * (1 - q), 1.4); }); const [x, y] = along(P, k); soul(x + 5, y - 8, 5.2, GOLD, now);
    },
    weigh({ s, now }) {
      night(222, 0.8); above(0.5, 200, 220); const k = ramp(s, 0.6, 5.6), tilt = Math.cos(s * 2.3) * 0.34 * (1 - k); const [a, b] = scale(200, 92, 96, tilt); const f = ramp(s, 0, 1); soul(a[0], lerp(20, a[1] - 9, f), 6, GOLD, now); for (const [dx, h, w] of [[-9, 0, 9], [9, 0, 8], [0, 9, 8]]) poly([[b[0] + dx - w, b[1] - h], [b[0] + dx - w * 0.6, b[1] - h - 10], [b[0] + dx + w * 0.5, b[1] - h - 11], [b[0] + dx + w, b[1] - h]], STONE, PALE, 0.95, 1.2); if (k > 0.95) glow(200, 92, 60, 24, GOLD, 0.5);
    },
    // 他撒的种长起来，别人收走一半，剩下的连根拔起
    sow({ s, now }) {
      const F0 = 172, gr = ramp(s, 1, 3), tk = ramp(s, 3.4, 5), pl = ramp(s, 5, 7); night(F0, 0.8); g.fillStyle = SOIL; g.fillRect(L, F0, R - L, 400); seg(L, F0, R, F0, CLAYL, 0.7, 1.2);
      const x0 = lerp(40, 330, ramp(s, 0, 2.4)); soul(lerp(x0, 60, ramp(s, 2.6, 3.8)), F0 - 14, 5, GOLD, now, { a: 1 - 0.35 * pl }); if (s < 2.6) for (let n = 0; n < 9; n++) { const u = mod(now * 1.4 + n / 9, 1); ell(x0 - 6 - u * 16, F0 - 12 + u * u * 14, 1.5, 1.2); fill(`rgba(${GOLD},0.95)`); }
      for (let n = 0; n < 40; n++) { const [a, b, c] = RN[n + 60], x = -210 + n * 21 + a * 8, other = x > 196, up = other ? pl * (0.8 + b * 0.4) : 0; if (!other && tk > a * 0.7 + 0.2) { seg(x, F0, x + 1, F0 - 9, GOLD, 0.8, 1.2); continue; } at(x, F0 - up * 26, up * (b > 0.5 ? 0.9 : -0.9), () => { if (other || gr > 0.2) for (const e of [-1, 0, 1]) { const Q = bez(0, 0, e * 4, 9, e * 8, 17 * gr, 6); path(Q); ink(CLAYL, 0.85 * gr, 1.1); } wheat(0, 0, 44 + b * 12, gr, now, 1 - 0.35 * up); }); if (up > 0.2) { ell(x, F0 + 1, 7, 3); fill('#120d10'); } }
      [[90, 0], [128, 1], [166, 2]].forEach(([x, n]) => { const u = tk; if (u <= 0) return; const X = lerp(360, x, cl(u * 1.6)) ; soul(X, F0 + 28 + n * 6, 4, LAMP, now); at(X + 15, F0 + 34 + n * 6, 0.2, () => { if (u > 0.5) { for (let q = -3; q <= 3; q++) { seg(q * 0.8, 6, q * 3, -16, GOLD, 0.95, 1.3); ell(q * 3.2, -18, 1.6, 4, q * 0.12); fill(`rgba(${GOLD},1)`); } seg(-4, 0, 4, 0, CLAYL, 1, 2); } }); });
    },
    // 夜里邻居家的门亮着，他从门前走过去，没有停
    door({ s, now }) {
      const F0 = 196, k = ramp(s, 0.4, 7); night(F0, 0.6); mud(150, F0 + 2, 112, 92, { lit: 0.8, door: 0.42, dw: 28 }); box(228, 132, 13, 14, 'rgba(255,206,128,0.75)', GOLD, 0.8, 1); for (const [x, h, w] of [[-170, 58, 74], [-70, 66, 70], [380, 60, 70], [480, 70, 80]]) mud(x, F0, w, h, { lit: 0.35 }); soul(197, 178, 3.6, PINK, now, { a: 0.9 });
      thorn(284, F0 + 6, 46, 1, 3, 0.95, '150,176,140'); thorn(300, F0 + 8, 38, 1, 5, 0.95, '150,176,140'); path(bez(-420, 230, 200, 226, 820, 230)); ink('48,60,98', 1, 22); const x = lerp(40, 332, k); for (let n = 0; n < 24; n++) { const u = 30 + n * 13; if (u < x - 8) { ell(u, 229 + (n % 2 ? 3 : -3), 3, 1.5); fill(`rgba(${GOLD},0.7)`); } } soul(x, 224, 5.4, GOLD, now);
    },
    // 手推的石磨：一块斜石板，上面一块磨石来回推
    mill({ s, now }) {
      const F0 = 206; sky(0.3); g.fillStyle = '#1b1d31'; g.fillRect(L, -400, R - L, 400 + F0); for (let y = 20; y < F0; y += 15) for (let x = L + (y % 2) * 14; x < R; x += 46) { if (RN[Math.abs((x * 3 + y * 7) | 0) % 400][0] > 0.6) seg(x, y, x + 26, y, CLAYL, 0.16, 0.8); } ground(F0); box(300, 46, 26, 28, '#0a1022', PALE, 0.7, 1.2); light(312, 58, 1.4, LAMP, 0.9);
      const q = 0.5 + 0.5 * Math.sin(now * 2.1), x = lerp(150, 240, q), y = lerp(150, 172, q); poly([[106, 136], [120, 130], [292, 176], [296, 188], [280, 216], [112, 216]], STONE, PALE, 0.95, 1.6); for (let n = 0; n < 16; n++) { const [a, b] = RN[n + 44]; seg(124 + a * 150, 168 + b * 40, 130 + a * 150, 172 + b * 40, PALE, 0.3, 0.8); }
      at(x, y - 2, 0.26, () => { g.beginPath(); g.ellipse(0, -10, 42, 12, 0, 0, TAU); fill('#43507c'); ink(PALE, 1, 1.5); for (let n = -2; n <= 2; n++) seg(n * 12 - 3, -17, n * 12 + 2, -5, PALE, 0.35, 0.8); }); for (let n = 0; n < 16; n++) { const [a, b, c] = RN[n + 9]; ell(130 + a * 140, 134 + a * 38 - b * 3, 1.6, 1.2); fill('#ffe2a0'); }
      const h = ramp(s, 0.6, 6.4); g.beginPath(); g.moveTo(290, 224); g.quadraticCurveTo(316, 224 - 34 * h, 342, 224); g.closePath(); fill('#dcd2ba'); ink('255,250,236', 0.9 * h, 1.1); for (let n = 0; n < 10; n++) { const u = mod(now * 0.9 + n / 10, 1); ell(292 + u * 20, 184 + u * u * 26, 1.3, 1.3); fill('rgba(240,232,210,0.85)'); } soul(74, 152 + q * 5, 4.6, PINK, now, { a: 0.75 });
    },
    fire({ s, now }) {
      const F0 = 112, k = ramp(s, 0.6, 5.6), D = lerp(F0, 214, k); night(F0, 0.6); g.fillStyle = '#2a2126'; g.fillRect(L, F0, R - L, 100); for (let n = 0; n < 50; n++) { const [a, b] = RN[n + 70]; ell(L + a * 1240, F0 + 8 + b * 80, 2.4, 1.4); fill(`rgba(${CLAYL},0.3)`); } below(200, now, 1, 26); seg(L, F0, R, F0, CLAYL, 0.6, 1.1);
      const wd = (y) => 8 + (1 - (y - F0) / 104) * 34 + Math.sin(y * 0.2 + now * 4) * 3, lft = [], rgt = []; for (let y = F0; y <= D; y += 4) { lft.push([200 - wd(y) + Math.sin(y * 0.09) * 9, y]); rgt.push([200 + wd(y + 9) + Math.sin(y * 0.09) * 9, y]); } if (lft.length > 1) { glow(200, 160, 110, 100, '236,110,60', 0.6); path([...lft, [200 + Math.sin(D * 0.09) * 9, D + 12], ...rgt.reverse()]); g.closePath(); const q = g.createLinearGradient(0, F0, 0, D + 10); q.addColorStop(0, '#ffc070'); q.addColorStop(0.5, '#d8653a'); q.addColorStop(1, '#8a2c26'); g.fillStyle = q; g.fill(); ink('255,190,120', 0.9, 1.4); for (let n = 0; n < 14; n++) { const u = mod(now * 0.5 + n / 14, 1), y = lerp(F0, D, u); ell(200 + Math.sin(n * 2.4) * wd(y) * 0.6 + Math.sin(y * 0.09) * 9, y, 1.8, 4); fill(`rgba(255,236,180,${0.8 * Math.sin(Math.PI * u)})`); } }
      for (let n = 0; n < 34; n++) { const [a, b] = RN[n + 60], x = -190 + n * 23 + a * 8, d = Math.abs(x - 200), burnt = ramp(k, d / 420, d / 420 + 0.18); if (burnt < 0.9) wheat(x, F0, 36 + b * 10, 1, now, 1 - burnt); if (burnt > 0.05) { seg(x, F0, x + 1, F0 - 10, '40,30,34', 1, 1.8); if (d < 190) { const h = (30 + b * 16) * (0.8 + 0.2 * Math.sin(now * 7 + n)) * (0.4 + 0.6 * burnt); g.beginPath(); g.moveTo(x - 7, F0); g.quadraticCurveTo(x - 8, F0 - h * 0.5, x + Math.sin(now * 4 + n) * 4, F0 - h); g.quadraticCurveTo(x + 8, F0 - h * 0.5, x + 7, F0); fill(n % 2 ? '#d2703e' : '#ffc070'); } } }
    },
    // 城门口：小的那点光带着案子来；上帝起来，光照在约伯背后
    rise({ s, now }) {
      gate(now, 0, { town: 0.15, clear: 0.5 }); const k = ramp(s, 2.6, 6); above(0.95 * k, 200, 226); soul(212, 212, 5.8, GOLD, now, { a: 1 - 0.3 * k }); const q = ramp(s, 0.2, 2); soul(lerp(330, 268, q), 220, 3.6, LAMP, now, { talk: q * (1 - 0.6 * k) }); if (k > 0) { path([[208, 220], [216, 220], [lerp(214, 238, k), 262], [lerp(208, 214, k), 262]]); g.closePath(); g.fillStyle = `rgba(3,5,12,${0.75 * k})`; g.fill(); }
    },
    // 一大一小两条路，往回走，从同一处光里出来
    same({ s, now }) {
      const k = ramp(s, 0.4, 5.6); sky(0.8); hills(232, L, R, 0.7); ground(234); above(0.8, 190, 120); glow(190, 66, 80, 60, HOLY, 0.75); const A = bez(190, 66, 96, 120, 116, 212, 40), B = bez(190, 66, 270, 104, 292, 222, 40); for (const P of [A, B]) for (let n = 0; n < 40; n++) { const u = n / 40; if (u > k) break; const [x, y] = along(P, u), [a, b, c] = RN[n + 77]; ell(x + (a - 0.5) * 14, y + (b - 0.5) * 8, 0.9 + c * 1.3, 0.9 + c * 1.3); fill(`rgba(${HOLY},${0.35 + 0.5 * c})`); }
      const [a, b] = along(A, k), [c, d] = along(B, k), m = ramp(k, 0.55, 1); light(a, b, 5.2, HOLY, 1 - m); light(c, d, 5.2, HOLY, 1 - m); soul(a, b, 5.6, GOLD, now, { a: m }); soul(c, d, 4.2, LAMP, now, { a: m }); for (const P of [A, B]) for (let n = 0; n < 3; n++) { const u = mod(now * 0.2 + n / 3, 1); if (u < k) light(...along(P, u), 1.6, HOLY, 0.9 * Math.sin(Math.PI * u)); }
    },
    bread({ s, now }) {
      night(150, 0.7); poly([[60, 190], [340, 190], [372, 232], [28, 232]], '#3a2f3a', CLAYL, 0.9, 1.4); for (let x = 50; x < 350; x += 13) seg(x + (200 - x) * 0.1, 191, x, 231, CLAYL, 0.22, 0.8); jar(318, 200, 34, 0.95); soul(200, 158, 5.6, GOLD, now);
      const T = [[96, 168], [132, 160], [270, 160], [306, 170]]; T.forEach(([x, y], n) => soul(x, y, 3.3, LAMP, now, { a: 0.55 + 0.45 * ramp(s, 3 + n * 0.6, 4.4 + n * 0.6) }));
      // 一叠饼，一张一张分到每一点光面前，自己留一张
      const D = [[96, 208], [146, 214], [254, 214], [300, 206]]; loaf(200, 212, 25); for (let n = 3; n >= 0; n--) { const [x, y] = D[n], q = ramp(s, 1 + n * 0.8, 2.8 + n * 0.8); loaf(lerp(200, x, q), lerp(207 - (3 - n) * 5, y, q) - Math.sin(Math.PI * q) * 14, 22); }
    },
    // 羊毛捻成线，线织成毯子，叠好放在发抖的人旁边
    fleece({ s, now }) {
      const F0 = 200; night(F0, 0.75); const k = ramp(s, 1, 6), w = ramp(s, 4.4, 7); sheep(76, 216, 2.1, 1); soul(136, 160, 5, GOLD, now); const P = bez(92, 184, 168, 118, 252, 198, 40), D = part(P, ramp(s, 0.4, 3)); path(D.map(([x, y], n) => [x, y + Math.sin(n * 0.7 - now * 3) * 1.6])); ink('236,240,250', 0.95, 2); { const [x, y] = along(P, 0.5); at(x, y + 12, 0, () => { seg(0, -20, 0, 20, CLAYL, 1, 2.2); ell(0, 2, 6 + 2 * Math.sin(now * 5) * 0.2, 11); fill('#cfd6e6'); ink('90,106,146', 0.8, 0.9); for (let n = -3; n <= 3; n++) seg(-5, 2 + n * 3, 5, 0.6 + n * 3, '90,106,146', 0.7, 0.8); ell(0, 16, 8, 2.4); fill('#4c3a34'); ink(CLAYL, 1, 1); }); }
      for (let n = 0; n < 5; n++) { const q = cl(k * 5 - n); if (q > 0) { box(236, 218 - n * 6, 52 * q, 6, n % 2 ? '#cfd6e6' : '#a08a5c', '90,106,146', 0.9, 0.9); } } const j = (1 - w) * Math.sin(now * 22) * 1.8; glow(318, 210, 60 * w, 42 * w, GOLD, 0.65 * w); soul(318 + j, 212, 4.2, LAMP, now, { a: 0.4 + 0.6 * w });
    },
    arm({ s, now }) {
      night(218, 0.75); const k = ramp(s, 1.8, 2.3), f = ramp(s, 2.2, 3.6); poly([[84, 222], [98, 170], [96, 110], [82, 60], [104, 74], [112, 30], [122, 72], [146, 40], [134, 96], [136, 170], [152, 222]], '#4c3a34', CLAYL, 0.95, 1.6); for (let n = 0; n < 9; n++) seg(102 + (n % 3) * 9, 92 + n * 13, 104 + (n % 3) * 9, 104 + n * 13, CLAYL, 0.45, 0.9);
      poly([[134, 96], [152, 88], [158, 94], [150, 100], [160, 104], [135, 114]], '#4c3a34', CLAYL, 0.95, 1.3); at(lerp(154, 196, f), lerp(97, 212, f * f), 0.12 * k + 0.1 * f, () => { poly([[-2, -9], [6, -4], [-3, 1], [5, 6], [-1, 8], [60, 5], [104, -12], [140, -34], [104, -20], [82, -44], [84, -18], [56, -8]], '#4c3a34', CLAYL, 0.95, 1.4); for (const [x, y, r] of [[142, -36, 0.4], [128, -24, 1.2], [82, -46, -0.4], [90, -34, 0.8], [112, -10, 1.6], [76, 6, 2]]) { ell(x, y, 8, 3.6, r); fill('#1b3548'); ink(LEAF, 0.85, 1); } }); if (k > 0 && f < 1) for (let n = 0; n < 8; n++) { const [a, b] = RN[n]; ell(156 + a * 40 * f, 98 + b * 70 * f, 2, 1.3); fill(`rgba(${CLAYL},${1 - f})`); } soul(52, 206, 5.2, GOLD, now); soul(330, 208, 3.2, LAMP, now);
    },
    // 一堆金子在路边亮着，他走过去，没有靠上去
    gold({ s, now }) {
      const F0 = 186, k = ramp(s, 0.4, 6.4); night(F0, 0.7); path(bez(-420, 232, 200, 226, 820, 232)); ink('48,60,98', 1, 22); glow(196, 164, 120, 74, GOLD, 0.4); for (let n = 0; n < 74; n++) { const [a, b, c] = RN[n + 20], v = 1 - n / 74, u = (a - 0.5) * 2 * (1 - v * 0.86), x = 198 + u * 76, y = F0 + 10 - v * 48 - b * 5; if (n % 3) { ell(x, y, 10, 5, (c - 0.5) * 1.2); ink('110,80,34', 1, 4.6); ell(x, y, 10, 5, (c - 0.5) * 1.2); ink('255,220,130', 1, 2.6); } else { poly([[x - 9, y + 4], [x - 7, y - 4], [x + 1, y - 7], [x + 8, y - 3], [x + 9, y + 4]], '#a8823c', '255,236,180', 1, 1.1); } } for (const [x, y] of [[104, 196], [92, 202], [292, 198], [304, 204], [280, 205]]) { ell(x, y, 9, 4.6); ink('255,220,130', 1, 3); } for (let n = 0; n < 6; n++) { const [a, b, c] = RN[n + 3], q = Math.max(0, Math.sin(now * 1.8 + n * 2.1)), x = 130 + a * 130, y = 140 + b * 52; seg(x - 6 * q, y, x + 6 * q, y, '255,250,226', q, 1); seg(x, y - 6 * q, x, y + 6 * q, '255,250,226', q, 1); } soul(lerp(50, 332, k), 224, 5.2, GOLD, now);
    },
    // 先是太阳，再是月亮，从头上走过；他的光一直在地上不动
    sunmoon({ s, now }) {
      const F0 = 200, a = ramp(s, 0.2, 3.4), b = ramp(s, 4, 7.4), d = Math.sin(Math.PI * cl(a)) ; sky(1 - 0.6 * d); dawn(0.75 * d); const X = lerp(40, 420, a), Y = 150 - Math.sin(Math.PI * cl(a * 0.86 + 0.07)) * 96; if (a < 1) { glow(X, Y, 90, 90, '255,206,140', 0.8 * cl(d * 3)); ell(X, Y, 17, 17); fill('#ffdf9a'); } moon(lerp(-60, 256, b), 150 - Math.sin(Math.PI * lerp(0, 0.62, b)) * 90, ramp(s, 3.8, 4.6)); hills(F0, L, R, 1); g.fillStyle = '#0d1429'; g.fillRect(L, F0, R - L, 400); seg(L, F0, R, F0, PALE, 0.7, 1.1); mud(66, F0 + 4, 50, 36, { lit: 0.6 }); soul(196, 216, 5.4, GOLD, now); const sx = a < 1 ? (200 - X) * 0.4 : 0; ell(196 + sx, 226, 16, 3); fill('rgba(3,5,12,0.6)');
    },
    enemy({ s, now }) {
      const F0 = 194; night(F0, 0.7); const k = ramp(s, 0.8, 2.8); mud(-130, F0, 70, 58, { lit: 0.3 }); mud(430, F0, 70, 58, { lit: 0.3 }); for (let q = 0; q < 6; q++) for (let n = 0; n < 6; n++) { const [a, b, c] = RN[q * 6 + n + 90], x = 226 + n * 18, y = F0 + 4 - q * 13, t = ramp(k, a * 0.3, 0.5 + b * 0.5); at(lerp(x, 216 + a * 116, t), lerp(y, F0 + 8 - (q * n % 7) * 3.4, t * t), (c - 0.5) * 5 * t, () => box(-9, -12, 18, 12, '#33284a', RED, 0.7, 1)); }
      soul(lerp(278, 262, k), lerp(180, 222, k), 4.2, RED, now, { a: 1 - 0.4 * k }); soul(116, 214, 5.4, GOLD, now); seg(92, 227, 140, 227, GOLD, 0.4, 1);
    },
    open({ s, now }) {
      const F0 = 194, k = ramp(s, 0.4, 2.6); night(F0, 0.6); mud(96, F0 + 2, 128, 104, { lit: 0.35 + 0.65 * k, door: -1 }); box(152, 118, 46, 80, '#ffd08a', GOLD, 0.95, 1.4); g.fillStyle = 'rgba(80,46,30,0.4)'; g.fillRect(152, 118, 46, 80); box(146, 111, 58, 7, '#4c3a34', CLAYL, 1, 1.2); poly([[152, 118], [lerp(198, 130, k), lerp(118, 112, k)], [lerp(198, 130, k), lerp(198, 206, k)], [152, 198]], '#5a4034', CLAYL, 1, 1.4); for (let n = 1; n < 4; n++) { const x = lerp(152, lerp(198, 130, k), n / 4); seg(x, 118, x, 199, CLAYL, 0.5, 0.8); } if (k > 0) { path([[152, 198], [198, 198], [lerp(198, 340, k), 262], [152, 262]]); g.closePath(); const q = g.createLinearGradient(0, 198, 0, 258); q.addColorStop(0, `rgba(255,206,128,${0.65 * k})`); q.addColorStop(1, 'rgba(255,206,128,0)'); g.fillStyle = q; g.fill(); } soul(174, 178, 5, GOLD, now, { a: k });
      [[340, 222], [366, 230], [396, 220], [430, 230]].forEach(([x, y], n) => { const u = ramp(s, 1.8 + n * 0.7, 5.4 + n * 0.7), P = bez(x, y, 290, 232, 214 + n * 16, 212 + (n % 2) * 9); soul(...along(P, u), 3.6, LAMP, now, { a: 0.6 + 0.4 * u }); }); for (const [x, h, w] of [[-120, 60, 76], [-220, 50, 70], [470, 56, 74], [580, 66, 80]]) mud(x, F0, w, h, { lit: 0.1 });
    },
    // 扣着的罐子掀起来，底下什么也没有；他从门里走出来
    cover({ s, now }) {
      const F0 = 196, k = ramp(s, 1, 3), q = ramp(s, 3, 6); night(F0, 0.7); mud(66, F0 + 2, 92, 84, { lit: 0.8, door: 0.5, dw: 28 }); ell(262, 214, 46, 9); fill('#0a1022'); ink(PALE, 0.7, 1.1); at(lerp(262, 312, k), lerp(212, 166, k), 0.62 * k, () => { g.beginPath(); g.moveTo(-36, 0); g.bezierCurveTo(-40, -34, -24, -62, -12, -64); g.lineTo(12, -64); g.bezierCurveTo(24, -62, 40, -34, 36, 0); g.closePath(); fill('#6a4c38'); ink(CLAYL, 1, 1.6); for (const y of [-14, -30, -46]) { g.beginPath(); g.ellipse(0, y, 36 + y * 0.32, 5, 0, 0.1, Math.PI - 0.1); ink(CLAYL, 0.5, 1); } if (k > 0.1) { ell(0, 0, 36, 6 * k); fill('#140f12'); ink(CLAYL, 0.9, 1.2); } }); glow(262, 212, 56 * k, 22 * k, GOLD, 0.5 * k);
      soul(lerp(112, 196, q), lerp(182, 220, q), 5.2, GOLD, now, { talk: ramp(s, 5.4, 6.6) }); [[356, 222], [374, 212], [336, 232], [22, 224], [2, 214], [400, 226]].forEach(([x, y]) => soul(x, y, 3.2, LAMP, now, { a: 0.8 }));
    },
    // 一块湿泥板，一枝芦苇秆压下去，留下一道印子。只有一个记号，不是字
    mark({ s, now }) {
      sky(0.7); hills(226, L, R, 0.7); ground(228); glow(196, 146, 190, 120, GOLD, 0.25); at(196, 146, -0.06, () => { g.beginPath(); g.roundRect(-92, -62, 184, 128, 15); fill('#5b4334'); ink(CLAYL, 1, 1.8); g.beginPath(); g.roundRect(-84, -56, 168, 114, 12); fill('#7a5a44'); ink(CLAYL, 0.45, 1); for (let n = 0; n < 26; n++) { const [a, b, c] = RN[n + 130]; seg(-76 + a * 140, -48 + b * 98, -70 + a * 140 + c * 10, -48 + b * 98 + 1, '40,26,22', 0.3, 0.9); } });
      const dn = ramp(s, 0.6, 1.6), k = ramp(s, 1.7, 3.6), up = ramp(s, 4, 5.4), P = bez(150, 172, 190, 160, 240, 116, 30), [x, y] = along(P, k), lift = (1 - dn) * 46 + up * 34; if (k > 0) { const D = part(P, k); path(D); ink('34,20,18', 1, 11); path(D.map(([u, v]) => [u + 1.6, v + 3])); ink('255,220,170', 0.85, 1.6); if (up > 0) { path(D); ink(GOLD, 0.85 * up, 3); } } const tx = x + lift * 0.5, ty = y - lift; seg(tx, ty, tx + 54, ty - 92, '58,40,30', 1, 9); seg(tx - 2, ty - 1, tx + 52, ty - 93, CLAYL, 1, 1.4); seg(tx + 3, ty + 1, tx + 57, ty - 90, CLAYL, 0.6, 1); for (const u of [0.35, 0.7]) seg(tx + 54 * u - 5, ty - 92 * u - 3, tx + 54 * u + 5, ty - 92 * u + 3, CLAYL, 0.9, 1.4); soul(62, 206, 5.4, GOLD, now, { talk: ramp(s, 4.6, 6) });
    },
    // 状词：折好、捆了绳、封了泥的一张皮。他把它举在头上，像冠冕
    crown({ s, now }) {
      const F0 = 214, k = ramp(s, 0.6, 4.4), c = ramp(s, 4, 6.4); night(F0, 0.8); above(0.45, 200, 200); const y = lerp(-20, 122, k); glow(200, y, 110, 60, GOLD, 0.25 + 0.4 * c); at(200, y, Math.sin(now * 0.9) * 0.02, () => { poly([[-40, -24], [38, -26], [41, 22], [-38, 25]], '#cbb58a', '96,70,44', 1, 1.6); path([[-40, -6], [0, 4], [40, -8]]); ink('96,70,44', 0.6, 1.1); seg(-41, 1, 41, -1, '80,54,38', 1, 2.4); seg(1, -26, -1, 25, '80,54,38', 1, 2.4); poly([[-9, -7], [3, -10], [10, -1], [5, 9], [-7, 8]], '#6a4c38', CLAYL, 1, 1.2); });
      ell(200, 152, 30 * c, 7 * c); ink(GOLD, 0.95 * c, 2.4); soul(200, 184, 6.4, GOLD, now); for (const [x, u] of [[70, 208], [108, 218], [298, 218], [334, 208]]) soul(x, u, 3.4, LAMP, now, { a: 0.7 });
    },
    // 一条直路，走过的每一步都亮着，走到光面前
    go({ s, now }) {
      const F0 = 112, k = ramp(s, 0.4, 7); night(F0, 0.9); above(1, 200, 150); glow(200, 112, 130, 70, HOLY, 0.75); path([[192, F0], [208, F0], [290, 330], [110, 330]]); g.closePath(); fill('#2c3a64'); ink(PALE, 0.7, 1.1); for (let n = 0; n < 14; n++) { const u = n / 14, z = 1 - u * 0.8, y = lerp(250, 124, 1 - (1 - u) ** 1.7); if (u < k) { ell(200 + (n % 2 ? 9 : -9) * z, y, 5 * z, 7 * z); fill('#ffe2a0'); glow(200 + (n % 2 ? 9 : -9) * z, y, 16 * z, 14 * z, GOLD, 0.5); } } soul(200, lerp(240, 124, 1 - (1 - k) ** 1.7) - 6, lerp(6.6, 4.4, k), GOLD, now); for (const [x, h] of [[70, 40], [332, 46], [-60, 50], [470, 44]]) wheat(x, 200, h, 1, now, 0);
    },
    land({ s, now, p }) {
      const F0 = 146, w = p.weed; sky(0.8 - 0.3 * w); hills(F0, L, R, 0.7); field(F0, p.cry); if (p.cry > 0.02) for (let n = 0; n < 12; n++) { const [a, b, c] = RN[n + 25], x = -40 + n * 42 + a * 14, y = F0 + 26 + b * 50, u = mod(now * 0.28 + c, 1); ell(x, y - u * 3, 6 + u * 26, 2 + u * 8); ink(LAMP, 0.85 * p.cry * (1 - u), 1.3); const v = mod(now * 0.4 + a, 1); ell(x, y - 44 * v, 1.6, 3); fill(`rgba(${LAMP},${0.9 * p.cry * Math.sin(Math.PI * v)})`); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 20; n++) { const [a, b, c] = RN[r * 40 + n], x = -150 + n * 36 + r * 12 + a * 8, y = F0 + 16 + r * 32, t = ramp(w, c * 0.4, 0.5 + c * 0.5); if (t < 0.98) dim(1 - t, () => wheat(x, y, (30 + b * 8 + r * 5) * (1 - 0.6 * t), 1, now, 1, t * 16)); if (t > 0.05) { if ((n + r) % 3) thorn(x, y, 26 + b * 9 + r * 6, t, n + r * 9, 0.95, '176,168,190'); else { const H = (22 + r * 5) * t; for (const e of [-1, 0, 1]) { path(bez(x, y, x + e * 5, y - H * 0.6, x + e * 13, y - H, 8)); ink('138,150,84', 0.95, 1.6); ell(x + e * 13, y - H, 4.4, 2.6, e * 0.6); fill('#59602f'); ink('166,176,100', 0.9, 0.9); } } } }
      soul(200, F0 - 8, 5.2, GOLD, now, { a: 1 - 0.2 * w });
    },
    // 回到灰堆上，谁也不说话；城门在远处，灯没有亮
    end({ s, now }) {
      const k = ramp(s, 0.4, 2.4); sky(0.8); hills(212, L, R, 0.8); for (const [x, h, w] of [[262, 26, 26], [290, 32, 24], [352, 30, 28], [384, 24, 26], [420, 32, 30]]) mud(x, 196, w, h, { lit: 0, door: -1 }); box(244, 186, 74, 30, '#262d48', PALE, 0.7, 1); box(336, 186, 130, 30, '#262d48', PALE, 0.7, 1); box(310, 174, 11, 42, '#2a3152', PALE, 0.8, 1); box(333, 174, 11, 42, '#2a3152', PALE, 0.8, 1); box(307, 180, 40, 4, '#4c3a34', CLAYL, 0.8, 0.9); box(321, 184, 12, 31, '#070b17'); circle(now, { who: s < 2.4 ? 1 : 0, talk: 1 - k });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
