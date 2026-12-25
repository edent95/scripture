// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《加拉太书》第 1 章的画面：保罗写信责备；没有另一个福音；他从前怎样迫害教会、怎样去了亚拉伯又回大马士革；耶路撒冷的十五天。
// 谁是哪种光（全书一致，照腓立比书）：保罗 橙，众人 蓝白，基督与上帝给的 金光（不画样子），搅扰的人、敌对的 红。
// 矶法（彼得）淡紫 CEPH（照哥林多前书），雅各 暖白 JAMES，约翰 天蓝 JOHN，巴拿巴 青 BARN，提多 草绿 TITUS；亚伯拉罕 金加圈，撒拉 淡粉，夏甲与以实玛利 橙加圈，以撒 蓝白加圈（照创世记）。
//
// ── galProps(K)：第 2 到 6 章共用，连同 letterProps 的全部零件 ──
//   me(x, y, r, now, a) 保罗；one(x, y, r, c, a) 一个人；both(x, y, r, k) 蓝白渐渐变成金；far(now) 远处的人；trail(f, k, c) 沿 f 走过的脚印
//   J 路加福音的布景（耶路撒冷、村子……）；walls(x, y, z, { lit, gate }) 有城墙的平顶城；hamlet(x, y, z, lit, flat) 一小簇屋子；dunes(y, c) 沙丘；mesa(x, y, w, h) 平顶石山
//   smog(x, y, r, now, a, c) 没有轮廓的软烟；cloth(x, y, z) 叠好的布和小石刀；mark(x, y, w, h, now, k) 被涂改过的信；desk(now, …) 写信的屋子
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { BRONZE, CLAY, FAIR, LEAF, PAUL, RED, letterProps, scatter } from '../philippians-1.js';
import { lukeProps } from './luke-1.js';

export { BRONZE, CLAY, FAIR, LEAF, PAUL, RED, scatter };
export const CEPH = '188,164,238', JAMES = '255,232,200', JOHN = '140,186,255', BARN = '112,208,200', TITUS = '186,220,124', SAND = '222,184,130', WARM = '255,232,176';
const RN = (() => { const q = seeded(4801); return Array.from({ length: 400 }, () => q()); })();
const FARP = scatter(18, L, R, 238, 264, 48, 32).filter(([x]) => x < -14 || x > 414);

export const galProps = (K0) => {
  const K = letterProps(K0), J = lukeProps(K0), { g, at, box, ell, fade, fill, haze, house, ink, light, path, paul, people, poly, ring, seg, table, lamp, papyrus, inkpot, tileHouse } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const one = (x, y, r, c = LAMP, a = 1, h = 0.35) => { haze(x, y, r * 5.4, h * a, c); light(x, y, r, c, a); };
  const both = (x, y, r, k, a = 1) => { haze(x, y, r * 5.4, 0.55 * k * a); light(x, y, r, LAMP, (1 - k) * a); light(x, y, r * (1 + 0.1 * k), WARM, k * a); };
  const far = (now, a = 0.6) => people(FARP, now, a, 4.2);
  const step = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  const trail = (f, k, c = PAUL, n = 24, a = 0.6) => { for (let m = 0; m < n * k; m++) { const [x, y] = f(m / n); ell(x, y + (m % 2 ? 2.2 : -2.2) + 8, 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  const smog = (x, y, r, now, a = 1, c = RED) => { if (a <= 0.01) return; for (let n = 0; n < 7; n++) { const t = n / 7 * TAU, dx = Math.cos(t + now * 0.2) * r * 0.55, dy = Math.sin(t * 1.7 + now * 0.26) * r * 0.32; haze(x + dx, y + dy, r * (0.6 + 0.2 * Math.sin(n * 2.3)), 0.55 * a, n % 3 ? '6,5,12' : c); } haze(x, y, r * 1.1, 0.22 * a, c); };
  /** 平顶房的城：城墙、方门、一层层屋子。门脚在 (x, y) */
  const walls = (x, y, z = 1, { lit = 1, gate = 1 } = {}) => at(x, y, 0, () => {
    g.scale(z, z); haze(0, -44, 150, 0.45 * lit, '244,176,96'); for (let n = 0; n < 17; n++) { const w = 20 + RN[n] * 12, h = 40 + RN[n + 20] * 26 - Math.abs(n - 8) * 1.6, bx = -128 + n * 16; box(bx - w / 2, -h - 8, w, h, n % 2 ? '#26345a' : '#1f2b4c', PALE, 0.6, 1); seg(bx - w / 2 - 1.5, -h - 8, bx + w / 2 + 1.5, -h - 8, SAND, 0.8, 1.4); if (RN[n + 40] < 0.75) { box(bx - 3, -h, 5, 7, `rgba(255,206,122,${0.15 + 0.7 * lit})`, CLAY, 0.6, 0.8); } }
    box(-146, -34, 292, 34, '#2b3656', SAND, 0.95, 1.4); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(-146, -r * 7); g.lineTo(146, -r * 7); for (let n = 0; n < 24; n++) { g.moveTo(-140 + n * 12 + (r % 2) * 6, -r * 7); g.lineTo(-140 + n * 12 + (r % 2) * 6, -r * 7 + 7); } } ink(SAND, 0.2, 0.7); for (let n = 0; n < 24; n++) box(-145 + n * 12.2, -39, 7, 5, '#2b3656', SAND, 0.85, 0.9);
    for (const e of [-146, -30, 30, 146]) { box(e - 11, -50, 22, 50, '#34406a', SAND, 1, 1.3); for (const d of [-11, -3, 5]) box(e + d, -55, 6, 5, '#34406a', SAND, 0.9, 0.9); } box(-19, -42, 38, 42, '#34406a', SAND, 1, 1.2); box(-12, -30, 24, 30, '#0a1020', CLAY, 1, 1.4); if (gate > 0.02) { haze(0, -12, 36, 0.7 * gate); g.fillStyle = `rgba(255,214,140,${0.85 * gate})`; g.fillRect(-11, -29, 22, 29); }
  });
  /** 几间屋子挤在一起。flat = 平顶泥砖屋，不然是瓦顶 */
  const hamlet = (x, y, z = 1, lit = 1, flat = false, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); const H = flat ? house : tileHouse; for (const [dx, dy, w, h] of [[-16, -16, 34, 26], [22, -14, 32, 24], [-38, 0, 38, 28], [4, 2, 40, 30], [42, 1, 36, 26]]) H(dx, dy, w, h, lit); }));
  const dunes = (y, c = '#3a3040', n = 3) => { for (let m = 0; m < n; m++) { const P = []; for (let x = L; x <= R; x += 10) P.push([x, y + m * 26 - Math.abs(Math.sin(x * 0.0085 + m * 1.9)) * (20 - m * 3)]); path(P); g.lineTo(R, 720); g.lineTo(L, 720); g.closePath(); fill([c, '#33293a', '#2b2234'][m]); path(P); ink(SAND, 0.75 - m * 0.12, 1.2); for (let q = 1; q < 4; q++) { path(P.map(([a, b]) => [a, b + q * 5])); ink(SAND, 0.13, 0.7); } } };
  const mesa = (x, y, w, h, a = 1) => fade(a, () => { poly([[x - w * 0.5, y], [x - w * 0.4, y - h * 0.62], [x - w * 0.36, y - h], [x + w * 0.3, y - h * 0.96], [x + w * 0.36, y - h * 0.58], [x + w * 0.5, y]], '#2c2a48', SAND, 0.8, 1.2); for (let n = 0; n < 9; n++) seg(x - w * 0.36 + n * w * 0.08, y - h * (0.94 - (n % 3) * 0.08), x - w * 0.4 + n * w * 0.092, y - h * 0.3, SAND, 0.22, 0.8); seg(x - w * 0.4, y - h * 0.62, x + w * 0.36, y - h * 0.58, SAND, 0.4, 0.9); });
  /** 叠好的布上放着一把小石刀 */
  const cloth = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-37, -7, -26, -8); g.bezierCurveTo(-8, -12, 8, -5, 25, -9); g.quadraticCurveTo(36, -9, 35, -1); g.quadraticCurveTo(40, 8, 34, 19); g.quadraticCurveTo(26, 23, 18, 18); g.quadraticCurveTo(21, 8, 15, 0); g.closePath(); fill('#c6cde0'); ink('242,246,255', 1, 1.2); for (const [p, q, u, v] of [[-26, -3, 12, -3], [22, 2, 25, 17], [28, 1, 31, 17]]) { g.beginPath(); g.moveTo(p, q); g.quadraticCurveTo((p + u) / 2 + 3, (q + v) / 2 + 2, u, v); ink('112,122,156', 0.8, 0.9); } poly([[-15, -12], [-8, -18], [3, -20], [14, -14], [4, -10], [-7, -9]], '#59607a', FAIR, 1, 1.3); path([[-8, -18], [-3, -14], [4, -10]]); ink(FAIR, 0.5, 0.8); path([[3, -20], [2, -15], [-7, -9]]); ink(FAIR, 0.4, 0.8); }));
  /** 被人涂改过的信：一道道红的墨盖在原来的字上，k 改了几成 */
  const mark = (x, y, w, h, k) => { const rows = Math.floor((h - 18) / 8); for (let c = 0; c < 3; c++) for (let r = 0; r < rows; r++) { const n = c * rows + r, q = cl(k * 3 * rows - n); if (q <= 0 || n % 4 === 2) continue; const x0 = x - w / 2 + 15 + (c * (w - 24)) / 3, len = ((w - 24) / 3 - 10) * q, yy = y - h / 2 + 11 + r * 8, P = []; for (let m = 0; m <= 10; m++) P.push([x0 + (len * m) / 10, yy + (RN[n * 7 + m] - 0.5) * 4.5]); path(P); ink(RED, 1, 2.2); } };
  /** 写信的屋子：泥灰墙、一扇方窗、木桌、油灯、摊开的蒲草纸 */
  const desk = (now, half, { write = 1, pen = 1, day = 0, win = [330, 84], H = 224, at: [px, py] = [196, 146], w = 176, h = 84, cols = 3 } = {}) => {
    g.fillStyle = '#221d33'; g.fillRect(L, -400, R - L, H + 400); g.beginPath(); for (let n = 0; n < 70; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = H - 6 - RN[n] * (H + 90); g.moveTo(x, y); g.lineTo(x + 6 + RN[n + 80] * 10, y + 1); } ink(CLAY, 0.16, 0.9); for (let x = L + 20; x < R; x += 74) { seg(x, 10, x, -60, CLAY, 0.5, 5); } seg(L, 10, R, 10, CLAY, 0.7, 4);
    g.fillStyle = '#17142a'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, CLAY, 0.6, 1.2); g.beginPath(); for (let n = 1; n < 5; n++) { g.moveTo(L, H + n * n * 3.4); g.lineTo(R, H + n * n * 3.4); } ink(CLAY, 0.16, 0.8);
    if (win) { const [a, b] = win; box(a - 26, b - 28, 52, 56, '#0a1228', CLAY, 1, 2); if (day > 0.01) { g.fillStyle = `rgba(255,206,130,${0.85 * day})`; g.fillRect(a - 25, b - 27, 50, 54); haze(a, b, 90, 0.6 * day); } for (const [u, v] of [[-14, -12], [6, -18], [16, 4], [-6, 10]]) { ell(a + u, b + v, 1.1, 1.1); fill(`rgba(${LAMP},${0.9 * (1 - day)})`); } box(a - 31, b + 28, 62, 6, '#4a3426', CLAY, 1, 1.1); }
    haze(236, 168, 160, 0.4, '244,176,96'); papyrus(px, py, w, h, { write, pen, cols }); table(px, py + h / 2 + 14, w + 30, 40); lamp(px + w / 2 + 2, py + h / 2 + 11, 0.95, now); inkpot(px - w / 2 + 4, py + h / 2 + 11, 0.9);
  };
  return { ...K, J, me, one, both, far, step, trail, smog, walls, hamlet, dunes, mesa, cloth, mark, desk };
};

export const BEATS = [
  { at: '写信的是保罗', set: 'write', dur: 7.5, p: {} },
  { at: '写信给加拉太的各教会', set: 'towns', dur: 8, p: {} },
  { at: '从现今这邪恶的世代里救出来', set: 'rescue', dur: 8, p: {} },
  { at: '转向另一个福音', set: 'turn', dur: 8, p: {} },
  { at: '有些人在搅扰你们', set: 'scrawl', dur: 7.5, p: {} },
  { at: '从天上来的天使', set: 'curse', dur: 8, p: {} },
  { at: '讨人喜欢', set: 'please', dur: 7.5, p: {} },
  { at: '也没有人教过我', set: 'given', dur: 7.5, p: {} },
  { at: '我极力迫害上帝的教会', set: 'hunt', dur: 8, p: {} },
  { at: '祖先传下来的规矩', set: 'school', dur: 7.5, p: {} },
  { at: '从我母腹里', set: 'womb', dur: 8, p: {} },
  { at: '把他的儿子启示在我里面', set: 'within', dur: 8, p: {} },
  { at: '没有马上去和任何有血有肉的人商量', set: 'fork', dur: 8, p: {} },
  { at: '去了亚拉伯', set: 'desert', dur: 8, p: {} },
  { at: '又回到大马士革', set: 'damascus', dur: 7.5, p: {} },
  { at: '过了三年', set: 'jeru', dur: 8, p: {} },
  { at: '住了十五天', set: 'fifteen', dur: 8, p: {} },
  { at: '主的兄弟雅各', set: 'james', dur: 7, p: {} },
  { at: '不是谎话', set: 'oath', dur: 7.5, p: {} },
  { at: '叙利亚和基利家', set: 'coast', dur: 8, p: {} },
  { at: '没有见过我的面', set: 'unseen', dur: 7.5, p: {} },
  { at: '只是听人说', set: 'news', dur: 8, p: {} },
  { at: '把荣耀归给上帝', set: 'praise', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K = galProps(K0), { J, me, one, both, far, step, trail, smog, walls, hamlet, dunes, mesa, mark, desk, g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, lamp, loaf, table, people, glory, rays, papyrus, letter, road, milestone, flow, torch, voyage, tileHouse, house, room, door, palm, wheat } = K;
  return {
    write({ s, now, half }) {
      const d = ramp(s, 0, 2.6); desk(now, half, { write: cl((s - 1.6) / 6) * 0.7, pen: ramp(s, 1.4, 2) });
      // 上面来的光落到他身上；旁边的人都在门外，没有人交代他
      door(38, 224, 44, 104, { open: 1, glow: 0.12 }); [[20, 236], [40, 250], [-6, 244], [-40, 238]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 0.75)); haze(118, 10, 110, 0.75 * d); flow((t) => [118 + Math.sin(t * 7) * 7, lerp(-40, 196, t)], now, { n: 13, k: d, sp: 0.2 }); haze(118, 206, 70, 0.6 * d); me(118, 208, 10, now);
    },
    towns({ s, now }) {
      sky(1); hills(150, L, R, 1); hills(176, L, R, 0.9); ground(178, 0.3); const f = (t) => [lerp(-60, 420, t), 236 + Math.sin(t * 6.3) * 22], k = cl((s - 0.2) / 6.4); road(f, () => 9, { n: 34 }); road((t) => [lerp(L, -58, t), 236], () => 9, { n: 24 }); road((t) => [lerp(420, R, t), 237], () => 9, { n: 24 });
      [[66, 214, 0.95, 0.2], [188, 200, 0.85, 0.46], [292, 292, 0.95, 0.72], [368, 212, 0.95, 0.88], [-120, 212, 0.9, 0], [520, 214, 0.9, 1]].forEach(([x, y, z, t]) => { const q = ramp(k, t - 0.02, t + 0.08); hamlet(x, y, z, 0.08 + 0.92 * q); if (q > 0) for (const [dx, dy] of [[-24, 8], [0, 12], [26, 9]]) light(x + dx * z, y + dy * z, 4.6, LAMP, q); });
      const [x, y] = f(k); haze(x, y - 8, 44, 0.8); at(x, y - 10 - step(now, k < 1), 0, () => letter(0, 0, 34, -0.12, 1)); one(x - 24, y - 5 - step(now + 1, k < 1), 5.6, LAMP);
    },
    rescue({ s, now }) {
      sky(1); hills(142, L, R, 0.8); const G = 146, a = ramp(s, 0, 2.4), b = ramp(s, 3, 6.6), y = b > 0 ? lerp(238, 96, b) : lerp(-30, 238, a);
      g.fillStyle = '#0a0b18'; g.fillRect(L, G, R - L, 500); poly([[L, G], [118, G], [106, 190], [122, 262], [116, 330], [L, 330]], '#1a2240', PALE, 0.8, 1.4); poly([[R, G], [286, G], [298, 184], [282, 254], [290, 330], [R, 330]], '#1a2240', PALE, 0.8, 1.4); for (let n = 0; n < 22; n++) { const x = n % 2 ? L + n * 26 : 306 + n * 22; seg(x, 176 + (n * 37) % 90, x + 16, 180 + (n * 37) % 90, PALE, 0.25, 0.9); }
      smog(200, 246, 110, now, 1 - 0.55 * b); rays(200, y, 22, 42, now, 0.8); glory(200, y, 13, now); // 光下到最黑的深处，把他们一个个带上来
      [[156, 256], [180, 268], [212, 262], [240, 254], [168, 238], [230, 236]].forEach(([x0, y0], n) => { const q = ramp(s, 3 + n * 0.2, 6 + n * 0.25), X = n % 2 ? 300 + n * 14 : 104 - n * 16, u = lerp(x0, X, ramp(q, 0.55, 1)); both(u, lerp(y0, 136 - (n % 3) * 3, cl(q * 1.7)), 6.4, q); });
    },
    turn({ s, now }) {
      sky(1); hills(170, L, R, 0.9); ground(172, 0.4); const A = (t) => [lerp(200, 84, t) + Math.sin(t * 5) * 8, lerp(300, 150, t)], B = (t) => [lerp(200, 330, ease(t)), lerp(300, 178, t)]; road(B, (t) => lerp(17, 7, t), { n: 14 }); road(A, (t) => lerp(17, 6, t), { n: 16 }); poly([[-20, 176], [40, 146], [70, 134], [104, 134], [136, 148], [180, 176]], '#1a2546', PALE, 0.8, 1.3); rays(86, 96, 20, 40, now, 0.9); glory(86, 96, 14, now);
      // 右边一座点着红火把的门；本来往金光走的人，转身往那边去了
      box(300, 104, 72, 78, '#25325a', LAMP, 1, 1.5); box(294, 94, 84, 11, '#2d3c6a', LAMP, 1, 1.3); box(320, 126, 32, 56, 'rgba(120,36,34,0.9)', LAMP, 1, 1.4); for (let n = 1; n < 5; n++) { seg(300, 104 + n * 16, 319, 104 + n * 16, LAMP, 0.35, 0.8); seg(353, 104 + n * 16, 372, 104 + n * 16, LAMP, 0.35, 0.8); } haze(336, 146, 80, 0.7, RED); torch(292, 180, 1.1, now); torch(384, 180, 1.1, now, 1, 2);
      for (let n = 0; n < 7; n++) { const t0 = 0.34 + n * 0.055, q = ramp(s, 0.6 + n * 0.45, 4 + n * 0.5), [ax, ay] = A(t0 + 0.12), [bx, by] = B(0.42 + n * 0.08), m = Math.sin(Math.PI * q) * 12; const x = lerp(ax, bx, q) + (n % 2 ? 8 : -8), y = lerp(ay, by, q) + m - 6 - step(now + n, q > 0 && q < 1); haze(x, y, 26, 0.4 * q, RED); light(x, y, 6, LAMP, 1); } me(176, 262, 9, now);
    },
    scrawl({ s, now }) {
      const k = cl((s - 0.4) / 6.2); scene(232, 0.5, 0.3); haze(200, 124, 190, 0.6 * (1 - 0.6 * k)); papyrus(200, 126, 264, 128, { write: 1 }); mark(200, 126, 264, 128, k); smog(200, 126, 120, now, 0.25 * k); // 信本来写好了，红的人拿笔在上面乱改
      [0, 1, 2].forEach((n) => { const c = Math.min(2, Math.floor(k * 3)), X = 104 + ((c + n) % 3) * 86 + Math.sin(now * 3 + n) * 5, Y = n === 0 ? 78 + ((k * 3) % 1) * 92 : 208 - n * 4; if (n === 0) { seg(X, Y, X + 18, Y + 26, CLAY, 1, 3); haze(X + 22, Y + 32, 34, 0.6, RED); light(X + 22, Y + 32, 7, RED, 1); } else one(X + 30, Y + 8, 7, RED, 1, 0.5); });
      [[48, 250], [84, 260], [120, 250], [288, 252], [322, 262], [356, 250]].forEach(([x, y], n) => { const q = ramp(s, 1.4 + n * 0.5, 3.4 + n * 0.5); light(x + Math.sin(now * 4 + n) * 2.4 * q, y, 6, LAMP, 1 - 0.45 * q); }); far(now, 0.5);
    },
    curse({ s, now }) {
      const H = 236, a = ramp(s, 0, 2.6), o = ramp(s, 4, 5.8); scene(H, 1, 0.6); room(200, H, 128, 92, { now }); [[164, 226], [186, 214], [212, 214], [236, 226]].forEach(([x, y]) => light(x, y, 6, LAMP, 1)); tileHouse(-90, H, 92, 62, 0.4); tileHouse(490, H, 92, 62, 0.4);
      // 左边一个人、右上一位从天上来的，手里的信都被改过；谁拿着，谁的光就灭
      const X = lerp(-24, 78, a), Y = 214, U = lerp(420, 326, a), V = lerp(-30, 132, a); const mail = (x, y, r) => { letter(x, y, 40, r, 1.05); ell(x, y, 7, 7); fill('#6e1f22'); ink(RED, 1, 1.5); };
      if (o < 1) { rays(U, V, 20, 40, now, a * (1 - o), JAMES); one(U, V, 11, JAMES, 1 - o, 0.6); me(X, Y, 10, now, 1 - o); } ring(X, Y, 10, PAUL, 0.8 * o, 1.6); ring(U, V, 11, JAMES, 0.8 * o, 1.6); mail(X + 38, lerp(Y + 6, H + 14, o), -0.1); mail(U - 42, lerp(V + 8, H + 14, o), 0.14); smog(X, Y, 60, now, 0.9 * o); smog(U, V, 60, now, 0.8 * o); if (o > 0 && o < 1) for (let n = 0; n < 12; n++) for (const [a, b, c] of [[X, Y, PAUL], [U, V, JAMES]]) light(a + Math.cos(n * 2.4) * 30 * o, b + 40 * o * o + Math.sin(n * 2.4) * 20 * o, 1.6, c, 1 - o); far(now);
    },
    please({ s, now }) {
      const H = 224, k = ramp(s, 1, 5.4); scene(H, 0.9, 0.5); K.stoa(66, H, 188, 108, 7, 0.95); haze(66, 210, 120, 0.4 * (1 - k), '244,176,96'); [[8, 214], [30, 226], [54, 212], [80, 228], [104, 214], [-20, 230], [-54, 216], [40, 246], [90, 248]].forEach(([x, y], n) => { light(x, y - Math.abs(Math.sin(now * 3 + n)) * 5 * (1 - 0.7 * k), 6, LAMP, 1); }); // 人群拿着叶冠迎他，他却转身走向另一边的光
      const cx = lerp(136, 108, k), cy = 196; for (let n = 0; n < 22; n++) { const t = Math.PI * 0.62 + (n / 21) * Math.PI * 1.76; K.leaf(cx + Math.cos(t) * 15, cy + Math.sin(t) * 15, t + 1.2, 0.62, LEAF, 1); }
      haze(328, 60, 170, 0.8); rays(328, 74, 22, 46, now, 1); glory(328, 74, 15, now); const x = lerp(178, 316, k); trail((t) => [lerp(178, 316, t), 226], k, PAUL, 11); me(x, 222 - step(now, k > 0 && k < 1), 10, now); flow((t) => [328 + Math.sin(t * 8) * 6, lerp(92, 208, t)], now, { n: 8, k: ramp(s, 4.4, 6.4), sp: 0.24 });
    },
    given({ s, now }) {
      const H = 228, k = ramp(s, 1, 4); scene(H, 1, 0.5); // 左边老师拿着书卷在教；右边他一个人，光直接从上面来
      J.colonnade(-60, 162, H, 112, 37, 0.95); haze(70, 180, 90, 0.4, '244,176,96'); table(50, 206, 78, 22); J.rolled(38, 198, 0.9, 0.05); J.rolled(62, 198, 0.9, -0.05); J.rolled(50, 189, 0.9, 0); one(8, 190, 7.6, JAMES); [[96, 214], [116, 230], [138, 214], [84, 240]].forEach(([x, y], n) => { light(x, y, 5.6, LAMP, 1); flow((t) => [lerp(54, x, t), lerp(166, y - 6, t) - Math.sin(Math.PI * t) * 12], now, { n: 3, sp: 0.3, ph: n * 0.2, r: 1.5, c: LAMP }); });
      haze(300, 6, 170, 0.8 * k); rays(300, 40, 20, 48, now, k); glory(300, 40, 14 * Math.max(0.05, k), now, k); flow((t) => [300 + Math.sin(t * 9) * 10, lerp(56, 212, t)], now, { n: 16, k: ramp(s, 1.6, 4.6), sp: 0.22 }); haze(300, 218, 90, 0.7 * ramp(s, 3.6, 5.6)); me(300, 222, 10.5, now); for (let n = 0; n < 5; n++) seg(170 + n * 7, H + 3, 174 + n * 7, H + 9, PALE, 0.4, 1);
    },
    hunt({ s, now }) {
      const H = 216, k = cl((s + 0.3) / 7); sky(0.8); hills(H, L, R, 0.7); ground(H); const X = lerp(-30, 352, k); // 他带着人挨家挨户地搜，走过的屋子灯全灭了，门倒在地上
      [[-140, 74, 54], [-50, 70, 56], [40, 76, 60], [130, 70, 52], [220, 78, 62], [310, 70, 54], [404, 74, 58], [500, 74, 54]].forEach(([x, w, h], n) => { const q = ramp(X, x - 14, x + 16); house(x, H, w, h, 1 - q); if (q > 0.05) { at(x + 12, H + 10, 0.24 + n * 0.1, () => { box(-9, -16 + 10 * q, 18, 26 * q, '#4a3426', CLAY, q, 1.3); seg(0, -14 + 10 * q, 0, 8, CLAY, 0.6 * q, 1); }); for (let m = 0; m < 2; m++) light(x + (m ? 26 : -20) + q * 22 + 6 * Math.sin(now * 6 + m + n), lerp(H - 6, 252 + m * 9, q), 5, LAMP, q > 0.02 ? 1 - 0.35 * q : 0); } });
      smog(X - 30, 214, 60, now, 0.35); [[-26, 6], [-48, -2], [-70, 8]].forEach(([d, e], n) => { torch(X + d + 9, 232 + e, 0.95, now, 1, n); one(X + d, 228 + e - step(now + n), 6, RED, 1, 0.45); }); haze(X, 226, 60, 0.6, RED); me(X, 226 - step(now), 10, now);
    },
    school({ s, now, half }) {
      const H = 246; g.fillStyle = '#1b1b34'; g.fillRect(L, -400, R - L, 700); haze(250, 120, 220, 0.35, '244,176,96'); // 墙上一格格放满书卷，台阶往上；同辈的人还在下面，他已经爬到最上头
      const x0 = Math.max(L, 180 - half), x1 = Math.min(R, 220 + half); for (let r = 0; r < 5; r++) { const y = 24 + r * 34; seg(x0, y + 26, x1, y + 26, CLAY, 0.8, 3); for (let x = L + (r % 2) * 14; x < x1; x += 28) { if (x < x0 - 28) continue; const q = RN[Math.abs(Math.round(x * 3 + r * 31)) % 400]; if (Math.abs(x % 140) < 2) seg(x - 13, y - 4, x - 13, y + 26, CLAY, 0.7, 2); if (q < 0.8) for (const [d, e] of [[-6, 20], [5, 20], [0, 11]]) { ell(x + d, y + e, 5, 5); fill('#5e5044'); ink(FAIR, 0.45, 0.9); g.beginPath(); for (let u = 0; u < 9; u++) g.lineTo(x + d + Math.cos(u) * (3.6 - u * 0.38), y + e + Math.sin(u) * (3.6 - u * 0.38)); ink(FAIR, 0.4, 0.7); } } }
      for (let n = 0; n < 9; n++) { const X = 20 + n * 40, Y = H - n * 17; box(X, Y, R, 400, n % 2 ? '#26335a' : '#22305a', LAMP, 0.9, 1.3); } g.fillStyle = '#141a34'; g.fillRect(L, H + 12, 440, 300);
      const k = ramp(s, 0.2, 5.6), w = (q) => { const t = cl(q) * 8, n = Math.min(7, Math.floor(t)), f = t - n; return [40 + (n + f) * 40, H - 10 - (n + ease(cl(f * 1.8 - 0.4))) * 17]; }; [[0.1, 1], [0.24, 2], [0.36, 3], [0.48, 4]].forEach(([q, n]) => { const [x, y] = w(q * lerp(0.4, 1, k)); one(x - 4, y, 6.2, LAMP); }); const [x, y] = w(k * 0.98); haze(x, y, 80, 0.5, RED); me(x, y, 10, now); J.rolled(x + 27, y + 2, 0.8, -0.2); 
    },
    womb({ s, now }) {
      const H = 224, a = ramp(s, 0, 2), b = ramp(s, 3, 7); sky(1); hills(H, L, R, 0.7); ground(H); road((t) => [lerp(112, 520, t), lerp(238, 214, t)], (t) => lerp(10, 7, t), { n: 24 }); haze(100, 20, 130, 0.8 * a); // 还在母亲怀里的一点小光，已经被那道光认定；长大以后，也是同一道光叫他
      room(100, H, 142, 100, { now, lit: 0.6 }); jar(46, H, 30, 0.9); haze(100, 200, 60, 0.6 * a); flow((t) => [104 + Math.sin(t * 7) * 4, lerp(-40, 202, t)], now, { n: 12, k: a, sp: 0.2 }); one(92, 204, 8, '250,206,218'); if (b < 0.02) one(111, 212, 4.8, PAUL, 1, 0.6); else light(111, 212, 4.8, PAUL, 1 - ramp(b, 0, 0.1));
      haze(330, 56, 150, 0.8 * ramp(s, 2.4, 5)); rays(330, 64, 20, 42, now, ramp(s, 2.6, 5)); glory(330, 64, 13, now, ramp(s, 2.4, 4.6)); if (b > 0) { const f = (t) => [lerp(112, 322, t), lerp(230, 214, t)], [x, y] = f(b); trail(f, b, PAUL, 16); me(x, y - step(now, b < 1), lerp(3.6, 10, b), now); flow((t) => [lerp(330, x, t), lerp(80, y - 12, t)], now, { n: 6, k: ramp(s, 5, 7), sp: 0.3 }); }
    },
    within({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 3.6), q = ramp(s, 3.6, 7.4); scene(H, 1, 0.8); haze(200, 150, lerp(50, 210, k), 0.7 * k); haze(200, 150, 130, 0.6, PAUL); light(200, 150, 26, PAUL, 1); light(200, 150, lerp(1, 18, k), GOLD, k); rays(200, 150, 34, 60, now, k); // 金光在他里面亮起来，再从他身上传到远方的外族人那里
      [[20, 236, 0.8], [98, 252, 0.72], [306, 252, 0.72], [384, 236, 0.8], [-110, 240, 0.8], [510, 240, 0.8]].forEach(([x, y, z], n) => { hamlet(x, y, z, 0.05 + 0.95 * ramp(q, 0.3 + (n % 3) * 0.12, 0.7 + (n % 3) * 0.1), n % 2 === 1); flow((t) => [lerp(200, x, t), lerp(150, y - 14, t) - Math.sin(Math.PI * t) * 34], now, { n: 9, k: q, sp: 0.18, ph: n * 0.17 }); });
    },
    fork({ s, now }) {
      sky(1); hills(166, L, R, 0.7); poly([[L, 330], [L, 176], [40, 168], [150, 172], [200, 186], [230, 330]], '#17223f', PALE, 0.6, 1.1); J.jerusalem(64, 176, 0.42, now, { lit: 0.8, gate: 1 }); g.fillStyle = '#17223f'; g.fillRect(L, 176, 640, 200); dunes(196, '#352c3e', 1); poly([[L, 360], [L, 177], [120, 177], [230, 208], [290, 360]], '#17223f', PALE, 0.7, 1.1); mesa(350, 190, 100, 52); mesa(470, 194, 90, 40);
      const A = (t) => [lerp(150, 66, t) + Math.sin(t * 4) * 8, lerp(256, 180, t)], B = (t) => [lerp(-60, 470, t), 256 - ramp(t, 0.5, 1) * 40]; road(A, (t) => lerp(10, 4, t), { n: 12 }); road(B, (t) => lerp(11, 7, t), { n: 30 }); road((t) => [lerp(L, -60, t), 256], () => 11, { n: 20 });
      // 有人招呼他商量，去耶路撒冷的岔路就在眼前，他都没有停，往旷野去
      [[104, 236], [128, 230], [120, 282], [94, 276], [78, 246]].forEach(([x, y], n) => light(x, y + Math.sin(now * 2 + n), 5.8, LAMP, 1)); const k = cl(s / 7), f = (t) => B(lerp(0.13, 0.76, t)), [x, y] = f(k); trail(f, k, PAUL, 26); me(x, y - 5 - step(now, k < 1), 9.6, now);
    },
    desert({ s, now }) {
      sky(1); mesa(60, 172, 150, 70); mesa(336, 176, 120, 92); mesa(-160, 176, 140, 60); mesa(560, 176, 170, 76); dunes(184); const f = (t) => [lerp(30, 292, t), 236 - Math.sin(t * 3.1) * 14 + t * 6], k = cl(s / 7), [x, y] = f(k); for (const [a, b] of [[106, 268], [352, 262], [-60, 256], [470, 266]]) for (let n = -3; n < 4; n++) seg(a, b, a + n * 4, b - 12 + Math.abs(n) * 2, '150,176,128', 0.8, 1.2);
      trail(f, k, PAUL, 34, 0.75); haze(x + 8, 74, 120, 0.7 * ramp(s, 1, 4)); glory(x + 8, 74, 9, now, ramp(s, 1, 4)); flow((t) => [x + 8 - t * 6 + Math.sin(t * 7) * 4, lerp(84, y - 14, t)], now, { n: 8, k: ramp(s, 2.4, 5), sp: 0.2 }); me(x, y - step(now, k < 1), 9, now); // 只有他一个人、一条脚印，和头上的光
    },
    damascus({ s, now }) {
      sky(1); K.moon(56, 44, 0.9, 0); hills(186, L, R, 1); ground(188, 0.4); walls(170, 208, 1.02, { gate: ramp(s, 2, 5) }); g.fillStyle = '#16284e'; poly([[L, 262], [60, 252], [200, 262], [330, 248], [R, 256], [R, 282], [330, 272], [200, 286], [60, 276], [L, 286]], '#16284e', '132,170,226', 0.9, 1.2); for (let n = 0; n < 22; n++) { const x = L + n * 57 + Math.sin(now * 0.8 + n) * 8; seg(x, 268 + (n % 3) * 4, x + 20, 267 + (n % 3) * 4, '170,200,240', 0.5, 1); }
      for (const [x, h] of [[8, 50], [28, 38], [334, 54], [356, 40], [-90, 48], [452, 50], [-200, 44], [590, 46]]) palm(x, 246, h, 0.9); const f = (t) => [lerp(420, 172, ease(t)), lerp(236, 214, t)], k = cl(s / 6.2), [x, y] = f(k); road(f, (t) => lerp(9, 6, t), { n: 16 }); road((t) => [lerp(R, 420, t), 236], () => 9, { n: 18 }); trail(f, k, PAUL, 20); me(x, y - 4 - step(now, k < 1), 9.4, now);
    },
    jeru({ s, now }) {
      const d = 0.4; sky(1 - d * 0.4); dawn(d * 0.5); hills(176, L, R, 0.9); poly([[L, 360], [L, 214], [40, 190], [130, 160], [280, 160], [370, 192], [R, 216], [R, 360]], '#17223f', PALE, 0.7, 1.2); J.jerusalem(208, 164, 0.66, now, { lit: 0.9 }); // 三块地：抽苗、扬花、收割，三年过去了
      [[-40, '120,170,120', 12], [66, '170,190,120', 20], [172, '238,196,104', 27]].forEach(([x, c, h], n) => { const q = ramp(s, n * 1.3, n * 1.3 + 1.6); for (let r = 0; r < 2; r++) for (let m = 0; m < 6; m++) wheat(x + m * 14 + r * 6, 262 + r * 14, h * lerp(0.3, 1, q), now, 0.95, c); });
      const f = (t) => [lerp(-60, 216, t) + Math.sin(t * Math.PI) * 60 * t, lerp(240, 170, t * t)]; road((t) => [lerp(L, -60, t), 240], () => 10, { n: 20 }); const k = cl(s / 7), [x, y] = f(k); road(f, (t) => lerp(10, 4, t), { n: 30 }); trail(f, k, PAUL, 30); me(x, y - 4 - step(now, k < 1), 9.4, now);
    },
    fifteen({ s, now }) {
      const H = 236, n = Math.min(15, Math.floor(s / 0.45) + 1), day = s >= 7 ? 0 : 0.5 + 0.5 * Math.sin(s * 5.2); scene(H, 1, 0.4); sky(1 - 0.4 * day); dawn(day * 0.35); hills(H, L, R, 0.5); ground(H); room(200, H, 292, 158, { now, hang: false }); box(300, 104, 32, 34, '#0a1228', CLAY, 1, 1.8); g.fillStyle = `rgba(255,206,130,${0.8 * day})`; g.fillRect(301, 105, 30, 32); // 墙上一天划一道，划到十五道；桌边两个人一直在说话
      for (let m = 0; m < n; m++) { const x = 84 + m * 11 + Math.floor(m / 5) * 9; seg(x, 104, x + (m % 2 ? 1.5 : -1), 126, FAIR, 1, 2.2); } haze(200, 196, 120, 0.7, '244,176,96'); table(200, 208, 120, 26); lamp(204, 204, 1, now); loaf(168, 205, 1); loaf(236, 205, 1); for (const [x, y, e] of [[112, 212, 1], [288, 212, -1]]) flow((t) => [lerp(x, 400 - x, t), y - 14 - Math.sin(Math.PI * t) * (e > 0 ? 40 : 26)], now, { n: 6, sp: 0.2, ph: e > 0 ? 0 : 0.4, c: e > 0 ? '255,206,160' : '214,198,250' }); me(112, 212, 10.5, now); one(288, 212, 10.5, CEPH, 1, 0.5); jar(76, H, 40, 0.8); jar(326, H, 34, 0.8);
    },
    james({ s, now }) {
      const H = 212, k = ramp(s, 0.6, 3.4); scene(H, 1, 0.5); [[-170, 86, 64], [-76, 84, 70], [18, 86, 62], [112, 82, 74], [208, 92, 68], [304, 84, 74], [398, 86, 62], [494, 88, 70]].forEach(([x, w, h], n) => { house(x, H, w, h, 0); if (n !== 4) { box(x - 8, H - 34, 16, 34, '#4a3426', CLAY, 1, 1.2); seg(x, H - 32, x, H - 2, CLAY, 0.7, 1); for (const v of [10, 24]) seg(x - 7, H - v, x + 7, H - v, CLAY, 0.6, 1); } });
      door(208, H, 24, 42, { open: k, glow: k }); haze(208, H + 16, 60, 0.6 * k); one(208, lerp(H - 8, 232, k), 9, JAMES, k, 0.6); const x = lerp(-10, 160, ramp(s, 0, 3)); trail((t) => [lerp(-10, 160, t), 244], ramp(s, 0, 3), PAUL, 13); me(x, 240 - step(now, s < 3), 10, now); // 一整条巷子的门都关着，只有一扇开了
    },
    oath({ s, now }) {
      const k = ramp(s, 0.6, 5); scene(236, 0.7, 0.4); haze(200, 0, 230, 0.8); rays(200, 26, 22, 50, now, 1); glory(200, 26, 14, now); papyrus(200, 150, 240, 110, { write: 1 }); g.save(); g.beginPath(); g.rect(82, 96, 236, 108 * k); g.clip(); haze(200, 150, 170, 0.8); papyrus(200, 150, 240, 110, { write: 1 }); g.fillStyle = 'rgba(255,220,140,0.42)'; g.fillRect(82, 96, 236, 110); g.restore(); seg(82, 96 + 108 * k, 318, 96 + 108 * k, '255,240,200', k < 1 ? 1 : 0, 2);
      flow((t) => [lerp(130, 270, (Math.sin(t * 40) + 1) / 2), lerp(44, 140, t)], now, { n: 14, k: 1, sp: 0.16 }); me(200, 232, 11, now); far(now); // 把写的每一行都摊在光底下照过
    },
    coast({ s, now }) {
      sky(1); K.moon(330, 40, 0.8, 0); const M = [[L, 176], [-260, 120], [-180, 150], [-80, 92], [0, 140], [70, 84], [130, 128], [206, 96], [270, 142], [340, 112], [430, 150], [540, 110], [660, 150], [R, 126], [R, 200], [L, 200]]; poly(M, '#1a2546', PALE, 0.8, 1.3); for (const [x, y] of [[-80, 92], [70, 84], [206, 96], [340, 112], [540, 110], [-260, 120]]) { poly([[x - 16, y + 12], [x, y], [x + 16, y + 11], [x + 6, y + 9], [x - 2, y + 15], [x - 9, y + 10]], '#c4cfea', LAMP, 0.9, 0.9); for (let n = 0; n < 4; n++) seg(x + 6 + n * 7, y + 16 + n * 4, x + 12 + n * 9, y + 36 + n * 3, PALE, 0.25, 0.8); }
      const S = (t) => [lerp(-30, 430, t), 214 + Math.sin(t * 7) * 9]; g.fillStyle = '#17223f'; g.fillRect(L, 186, R - L, 50); water(3, 8, 0.04, 206); voyage(318, 268, 0.5, now); road((t) => S(t), () => 8, { n: 34 }); road((t) => [lerp(L, -30, t), 214], () => 8, { n: 22 }); road((t) => [lerp(430, R, t), 217], () => 8, { n: 22 });
      const k = cl(s / 7.2); [[46, 200, 0.62, 0.16], [178, 206, 0.6, 0.46], [292, 194, 0.62, 0.72], [404, 206, 0.6, 0.95]].forEach(([x, y, z, t]) => hamlet(x, y, z, 0.05 + ramp(k, t - 0.04, t + 0.06))); const [x, y] = S(k * 0.8); trail(S, k * 0.8, PAUL, 34); me(x, y - 5 - step(now, k < 1), 9, now);
    },
    unseen({ s, now }) {
      sky(1); hills(150, L, R, 0.6); const k = cl(s / 7), x = lerp(232, 352, k); haze(x, 130, 90, 0.8, PAUL); poly([[L, 360], [L, 200], [190, 206], [240, 168], [290, 142], [350, 150], [430, 138], [520, 164], [R, 150], [R, 360]], '#1a2546', PALE, 0.85, 1.4); for (let n = 0; n < 12; n++) seg(272 + n * 22, 160 + (n % 3) * 8, 284 + n * 22, 196 + (n % 4) * 9, PALE, 0.25, 0.9);
      // 隔着一道山，只看得见山后面的一片橙光；这边的人一个也没见过他
      ground(214, 0.3); hamlet(40, 222, 1.05, 1, true); hamlet(158, 236, 1, 1, true); hamlet(-110, 226, 1, 1, true); hamlet(-240, 236, 1, 1, true); [[20, 246], [50, 254], [86, 244], [112, 256], [148, 260], [186, 252], [214, 246], [-60, 250], [-150, 258]].forEach(([a, b], n) => { light(a + 8 * ramp(s, 1, 4), b + Math.sin(now * 1.3 + n), 5.6, LAMP, 1); });
    },
    news({ s, now }) {
      const H = 214; scene(H, 1, 0.7); const P = [[34, 0.4], [118, 1.8], [202, 3.2], [286, 4.6], [370, 6]]; [[-150, 2], [-60, 0], [460, 6.6], [550, 7]].forEach(([x, t]) => hamlet(x, H, 0.86, ramp(s, t, t + 0.8), true));
      // 从前那串红的消息，传着传着成了金的；一村听见，亮一村
      P.forEach(([x, t], n) => { const q = ramp(s, t, t + 0.9); hamlet(x, H + (n % 2) * 4, 0.84, 0.05 + 0.95 * q, true); [[-22, 240], [0, 250], [22, 240]].forEach(([dx, y]) => both(x + dx, y, 5.8, q)); if (n < 4) { const [x2, t2] = P[n + 1], w = ramp(s, t + 0.5, t2 + 0.2), f = (u) => [lerp(x + 6, x2 - 6, u), 190 - Math.sin(Math.PI * u) * 52]; flow(f, now, { n: 8, k: w, sp: 0.24, r: 2.6, c: n ? WARM : '236,150,110', ph: n * 0.1 }); } }); flow((u) => [lerp(-70, 28, u), 192 - Math.sin(Math.PI * u) * 48], now, { n: 8, sp: 0.24, r: 2.6, c: RED });
      { const q = ramp(s, 0, 1.2); house(34, H, 1, 1, 0); haze(-60, 190, 60, 0.5 * q, RED); }
    },
    praise({ s, now }) {
      const H = 208, k = ramp(s, 0.4, 5.4); sky(1 - 0.3 * k); haze(200, 16, lerp(60, 260, k), 0.95 * k); rays(200, 26, 24, lerp(30, 70, k), now, k); glory(200, 26, 16, now, 0.3 + 0.7 * k); hills(H, L, R, 0.8); ground(H); [[-140, 0.95], [-20, 0.95], [94, 1], [206, 1], [318, 1], [430, 0.95], [550, 0.95]].forEach(([x, z], n) => hamlet(x, H + (n % 2) * 6, z, 0.6 + 0.4 * k, true));
      [[24, 240], [58, 252], [92, 238], [126, 250], [160, 240], [196, 252], [232, 240], [268, 251], [302, 239], [338, 252], [372, 240], [-30, 248], [-90, 240], [430, 248], [500, 242]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + (n % 6) * 0.35, 2.2 + (n % 6) * 0.35); both(x, y, 6, q); flow((t) => [lerp(x, 200 + (x - 200) * 0.25, t) + Math.sin(t * 6 + n) * 5, lerp(y - 12, 40, t)], now, { n: 5, k: q, sp: 0.17, ph: n * 0.13 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
