// 《出埃及记》第 14 章，「讲成故事」的写法：刚逃出来又被叫回头，后面是战车，前面是海；摩西照着话伸出手，风吹了一整夜，海分开了。
// 人物长相与布景在 bible-stage.js / egypt-stage.js。p 里的 cx、cy、z 是镜头；B.p.m 是这个布景正在演哪一段（直接换，不慢慢变）。
// 分开的海（deep）是真的按远近算的：ey 眼睛多高、zc 眼睛走到多深、hz 天边在画面哪里；o 海开到多远，c 水墙合上多少。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { EGYPT_FOLK } from './egypt-stage.js';
import { PALACE, exodusStage } from './exodus-stage.js';

const DEEP = { cx: 200, cy: 138, z: 1, ey: 150, zc: -260, hz: 96, o: 0, c: 0, day: 0, go: 0, shut: 0 };
const START = {
  turn: { cx: 200, cy: 150, z: 0.85, b: 0 },
  shore: { cx: 200, cy: 150, z: 0.9, m: 0, dusk: 0 },
  hall: { cx: 240, cy: 140, z: 0.85, m: 0 },
  bricks: { cx: 60, cy: 150, z: 0.9 },
  army: { cx: 120, cy: 160, z: 1, m: 0 },
  west: { cx: 200, cy: 150, z: 0.85, near: 0 },
  jar: { cx: 200, cy: 190, z: 1.5 },
  cloud: { cx: 260, cy: 120, z: 0.75, px: 430, w: 30, dark: 0 },
  wind: { cx: 200, cy: 140, z: 0.95, m: 0, r: 0 },
  deep: DEEP,
  back: { ...DEEP, o: 1, day: 0.15, ey: 120, zc: -200 },
  aisle: { cx: 120, cy: 150, z: 0.9, m: 0, day: 0 },
  touch: { cx: 200, cy: 140, z: 1 },
  east: { cx: 200, cy: 150, z: 0.9, m: 0 },
};
export const BEATS = chain(START, [
  ['叫他们掉头回去', 'turn', 7, { cx: 250, cy: 150, z: 1.15 }],
  ['摩西没有问为什么', 'turn', 8, { b: 1, cx: 200, cy: 170, z: 0.8 }],
  ['他们在密夺和海的中间停下', 'shore', 7, { m: 0, cx: 230, cy: 150, z: 0.85 }],
  ['耶和华告诉摩西', 'shore', 6, { m: 1, cx: 226, cy: 122, z: 1.2 }],
  ['孩子们头一次看见海', 'shore', 6, { m: 0, cx: 384, cy: 188, z: 1.9 }],
  ['有人跑来报告', 'hall', 6, { m: 0, cx: 230, cy: 160, z: 1.15 }],
  ['工地上，一个人也没有', 'bricks', 7, { cx: 230, cy: 170, z: 1.05 }],
  ['我们这是做了什么事', 'hall', 6, { m: 1, cx: 290, cy: 150, z: 1.6 }],
  ['放他们走的，正是他自己', 'hall', 7, { m: 2, cx: 300, cy: 172, z: 1.5 }],
  ['现在他叫人套车', 'army', 7, { m: 0, cx: 220, cy: 172, z: 1.35 }],
  ['耶和华让法老的心硬起来', 'army', 8, { m: 1, cx: 190, cy: 140, z: 0.72 }],
  ['手是高高举着的', 'shore', 7, { m: 2, dusk: 0.6, cx: 170, cy: 156, z: 1.05 }],
  ['一个打水的女人回头看了一眼', 'shore', 6, { m: 3, dusk: 0.8, cx: 290, cy: 170, z: 1.7 }],
  ['起先她以为是风', 'west', 7, { near: 0.4, cx: 200, cy: 158, z: 1.2 }],
  ['水罐掉在石头上', 'jar', 5, { cx: 206, cy: 196, z: 1.9 }],
  ['往前跑是海，往后跑是战车', 'shore', 7, { m: 4, dusk: 1, cx: 190, cy: 130, z: 0.68 }],
  ['然后他们找到了摩西', 'shore', 7, { m: 5, dusk: 1, cx: 190, cy: 156, z: 1.35 }],
  ['一个男人挤到最前面', 'shore', 7, { m: 6, dusk: 1, cx: 204, cy: 166, z: 2.2 }],
  ['摩西没有跟他争', 'shore', 5, { m: 6, dusk: 1, cx: 244, cy: 154, z: 2.9 }],
  ['不要怕，站稳了', 'shore', 7, { m: 7, dusk: 1, cx: 190, cy: 140, z: 1.05 }],
  ['耶和华要为你们作战', 'shore', 6, { m: 7, dusk: 1, cx: 250, cy: 140, z: 1.8 }],
  ['人群静了下来', 'west', 6, { near: 1, cx: 200, cy: 160, z: 1.1 }],
  ['摩西面前是黑黑的海', 'shore', 6, { m: 8, dusk: 1.6, cx: 330, cy: 140, z: 0.95 }],
  ['你为什么向我呼求', 'shore', 6, { m: 9, dusk: 1.6, cx: 262, cy: 110, z: 1.25 }],
  ['摩西看了看手里的杖', 'shore', 6, { m: 9, dusk: 1.6, cx: 276, cy: 172, z: 2.9 }],
  ['一直在前面领路的云柱', 'cloud', 6, { px: 430, cx: 330, cy: 110, z: 0.85 }],
  ['它从人群头上过去', 'cloud', 8, { px: 60, cx: 160, cy: 90, z: 0.72 }],
  ['那里有云，又有黑暗', 'cloud', 7, { px: 60, w: 74, dark: 1, cx: 170, cy: 150, z: 1 }],
  ['战车停住了', 'cloud', 7, { px: 60, w: 74, dark: 1, cx: -60, cy: 170, z: 1.35 }],
  ['摩西举起杖，向海伸出手', 'wind', 6, { m: 0, cx: 210, cy: 140, z: 1.3 }],
  ['风从海的那一边吹过来', 'wind', 7, { m: 1, cx: 200, cy: 150, z: 1.9 }],
  ['水往后退', 'wind', 8, { m: 1, r: 1, cx: 330, cy: 160, z: 1 }],
  ['夜里没有人睡', 'wind', 6, { m: 2, r: 1, cx: 60, cy: 176, z: 1.3 }],
  ['海分开了', 'deep', 8, { o: 1 }],
  ['水在右边立成一道墙', 'deep', 9, { o: 1, ey: -78, zc: 250, hz: 176 }],
  ['谁也不敢先下去', 'aisle', 5, { m: 0, cx: 40, cy: 104, z: 0.86 }],
  ['摩西走了下去', 'aisle', 8, { m: 1, cx: 190, cy: 104, z: 0.86 }],
  ['一个人下来了，十个人', 'deep', 9, { o: 1, ey: 60, zc: -110, hz: 110, go: 1 }],
  ['水墙比人高出许多倍', 'aisle', 9, { m: 2, cx: 220, cy: 48, z: 0.62 }],
  ['一个孩子伸出手', 'touch', 7, { cx: 206, cy: 150, z: 1.25 }],
  ['后面的战车也下来了', 'aisle', 7, { m: 3, cx: 190, cy: 104, z: 0.8 }],
  ['天快亮了，那是一夜里的最后一段', 'back', 8, { day: 0.3, ey: 70, zc: 40, hz: 120, go: 1 }],
  ['叫埃及的军营乱成一团', 'aisle', 6, { m: 4, day: 0.3, cx: 210, cy: 108, z: 0.86 }],
  ['一个车轮自己滚了几步', 'aisle', 7, { m: 5, day: 0.3, cx: 206, cy: 116, z: 0.92 }],
  ['我们从以色列人面前逃吧', 'aisle', 7, { m: 6, day: 0.4, cx: 180, cy: 104, z: 0.84 }],
  ['以色列人一个接一个', 'east', 7, { m: 0, cx: 190, cy: 156, z: 1.05 }],
  ['你向海伸出手', 'east', 6, { m: 1, cx: 214, cy: 124, z: 1.35 }],
  ['两道水墙，合上了', 'back', 8, { day: 0.7, ey: 170, zc: -260, hz: 84, go: 0, shut: 1 }],
  ['水面平了', 'back', 8, { day: 1, ey: 120, zc: -200, hz: 110, go: 0, shut: 2 }],
  ['天全亮了。以色列人站在岸上', 'east', 7, { m: 2, cx: 200, cy: 146, z: 0.8 }],
  ['背上有鞭痕的那个男人', 'east', 7, { m: 3, cx: 246, cy: 164, z: 2 }],
  ['也信了耶和华和他的仆人摩西', 'east', 7, { m: 4, cx: 210, cy: 146, z: 0.95 }],
  ['摩西拄着杖，看着那片水', 'east', 8, { m: 5, cx: 150, cy: 140, z: 1.35 }],
]);

const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], k)), rgb = (c, a = 1) => `rgba(${c.map((v) => Math.round(cl(v, 0, 255))).join(',')},${a})`;

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...EGYPT_FOLK,
    mother: { ...FOLK.woman, cloth: '#5f8f9a', top: '#5f8f9a', shade: '#46707a', sash: '#e9c27a', wrap: '#ead9b4', band: '#5f8f9a' },
    boy: { ...FOLK.child, cloth: '#6fa3a0', top: '#6fa3a0', shade: '#4f807e', sash: '#e0a85a' },
    guard: { ...EGYPT_FOLK.guard, wrap: undefined, band: undefined, edge: '#d8c39a', cloth: '#efe4c8', shade: '#cdbf9f', sash: '#b8433a' },
    steward: { ...EGYPT_FOLK.steward, wrap: undefined, band: undefined, top: '#f1e7cf', cloth: '#f1e7cf', shade: '#cdbf9f', sash: '#2f7f8a', edge: '#f0b451' },
    slave: { ...FOLK.man, top: '#b8a680', gown: 0, cloth: '#cdb98e', shade: '#a99566', sash: '#6b4a30' },
  });
  const X = exodusStage(S, K), E = X.E;
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, steed, cam, ridge, flat, sky, above, tent, bush, rock, sheep, jar, staff } = S;
  const ROBE = ['#b98a5a', '#7f9aa6', '#a8685a', '#8a9a6a', '#d0b483', '#7a6a8a', '#c98f4a', '#6a8a84'], WRAP = ['#e6d8b4', '#d3c3a0', '#c5d0d0', '#e0b48a', '#efe6d0'], SKIN = ['#a26a44', '#94603d', '#b07850'];
  /** 远处的一个百姓，高约 36；t 是走路的相位（null 站着）；有的背包袱、有的头上顶盆、有的拄棍子、有的牵着孩子 */
  const folk = (x, y, k, i, t = null, face = 1) => put(x, y, k, () => {
    const w = t === null ? 0 : Math.sin(t + i * 1.7) * 3.4, c = ROBE[i % 8], q = SKIN[i % 3], h = i % 7;
    limb([[-1.4, -8], [-1.4 - w, -1]], q, 2.6); limb([[1.4, -8], [1.4 + w, -1]], q, 2.6);
    if (h === 0) oval(-6, -20, 4.8, 6, '#8a5f3c'); if (h === 2) limb([[7, 0], [7, -28]], '#7a5234', 1.4);
    poly([[-4, -26], [3.4, -26], [5.6 + Math.abs(w) * 0.4, -4], [-5.6 - Math.abs(w) * 0.4, -4]], c); limb([[0, -23], [h === 2 ? 7 : 4 + w * 0.6, -15]], c, 3);
    oval(1.2, -30.6, 3.4, 4, q); poly([[3.6, -33.4], [0, -36], [-4, -33.4], [-5.4, -24], [-1.6, -25], [-0.8, -31.6]], WRAP[i % 5]);
    if (h === 1) { poly([[-6, -40], [7, -40], [4, -35], [-3, -35]], '#a8683f'); limb([[2, -24], [6, -38]], q, 2); }
    if (h === 4) put(10, 0, 0.56, () => { poly([[-4, -26], [3.4, -26], [5, -2], [-5, -2]], ROBE[(i + 3) % 8]); oval(1, -31, 4, 4.4, q); oval(-1, -33, 4, 3.4, '#2a1c1a'); });
  }, 0, face);
  /** 一片人：n 个，从 x0 到 x1，越靠下越大 */
  const throng = (n, x0, x1, y0, y1, k0, k1, { go = null, face = 1, o = 0 } = {}) => { for (let r = 0; r < n; r++) { const u = r / Math.max(1, n - 1), i = r + o; folk(x0 + ((RN[i % 300] * 0.35 + (r * 0.618) % 1 * 0.65)) * (x1 - x0), lerp(y0, y1, u), lerp(k0, k1, u), i, go, typeof face === 'function' ? face(i) : face); } };
  /** 拿着杖的摩西；hand 是手的位置 */
  const moses = (x, y, o = {}) => { const f = o.face ?? 1, h = o.hand ?? [22, -64], k = o.k ?? 1; limb([[x + f * h[0] * k, y], [x + f * h[0] * k, y + (h[1] - 40) * k]], '#7a5234', 3.6 * k); person('mosesold', x, y, { ...o, h1: h }); };
  const chest = (x, y) => { box(x - 48, y - 40, 96, 40, '#8f6238', 3); box(x - 52, y - 48, 104, 10, '#a87546', 3); box(x - 48, y - 28, 96, 7, 'rgba(63,143,138,.55)'); for (let n = 0; n < 7; n++) if (n !== 2 && n !== 5) poly([[x - 42 + n * 12, y - 20], [x - 36 + n * 12, y - 8], [x - 30 + n * 12, y - 20]], n % 2 ? 'rgba(200,100,66,.6)' : 'rgba(226,186,110,.6)'); limb([[x - 34, y - 48], [x - 33, y - 34]], '#6d4628', 1.6); limb([[x + 18, y - 40], [x + 22, y - 2]], '#6d4628', 1.6); for (const u of [-46, 46]) limb([[x + u, y - 1], [x + u, y - 40]], '#6d4628', 3); };
  /** 云柱 / 火柱：底在 (x, y)，w 半宽；night 0 云 → 1 火 */
  const pillar = (x, y, w, night, now) => {
    if (night > 0.02) { glow(x, y - 90, 420, 0.5 * night, '255,170,80'); glow(x, y - 10, 260, 0.55 * night, '255,196,110'); }
    fade(1 - night, () => { glow(x, y - 160, 300, 0.5, '255,250,236'); for (const [c, o, q, dx, N] of [['#c3c9d4', 0, 1.05, 0.3, 34], ['#dfe1e4', 90, 0.92, 0.1, 34], ['#f3f1ea', 180, 0.78, -0.14, 34], ['#fffdf7', 270, 0.5, -0.3, 30]]) for (let n = 0; n < N; n++) { const e = RN[n + o], v = y - 6 - n * 19 - e * 12, b = w * q * (0.55 + e * 0.6); oval(x + dx * w + (RN[n + o + 200] - 0.5) * w * 0.9 + Math.sin(now * 0.45 + n * 2.3 + o) * w * 0.1, v, b, b * 0.78, c); } for (const u of [-0.9, 0, 0.9]) oval(x + u * w, y - 3, w * 0.9, 9, '#e9e7e2'); });
    fade(night, () => { for (const [q, c, o] of [[1.02, '#d9562a', 0], [0.74, '#f28a34', 2], [0.46, '#ffc766', 4], [0.2, '#fff0c4', 6]]) { const L = [], R = []; for (let n = 0; n <= 66; n++) { const v = y - n * 10, a = w * q * (0.9 + 0.2 * Math.sin(n * 0.41 - now * 3.4 + o) + 0.1 * Math.sin(n * 0.93 - now * 5 + o)), s = (Math.sin(n * 0.23 - now * 1.6) * 0.12 + Math.sin(n * 0.61 - now * 2.7 + o) * 0.07) * w; L.push([x + s - a, v]); R.unshift([x + s + a, v]); } poly([...L, ...R], c); } for (let n = 0; n < 16; n++) { const u = (((now * 0.22 + RN[n]) % 1) + 1) % 1; oval(x + (RN[n + 30] - 0.5) * w * 4.4 + Math.sin(now * 2 + n) * 5, y - u * 300, 1.8, 2.4, `rgba(255,214,130,${0.9 * Math.sin(Math.PI * u)})`); } });
  };
  const scars = (x, y, f = 1, k = 1) => put(x, y, k, () => { for (const [u, v] of [[-8, -74], [-9, -67], [-8, -60]]) limb([[u, v], [u + 8, v + 4]], '#6d3a26', 1.8); }, 0, f);
  /** 夜色：盖在天和远处上 */
  const night = (a) => fade(a, () => wash(['#0b1030', '#1b2654', '#3b4270']));
  /** 从后面看的一个人（走远的人） */
  const away = (x, y, k, i, t, dim = 0) => put(x, y, k, () => { const w = t === null ? 0 : Math.sin(t + i * 1.7) * 1.6, h = i % 6, c = ROBE[i % 8]; poly([[-5, -26], [5, -26], [7 + w, -2], [-7 + w, -2]], c); oval(0, -30, 4.6, 5.4, WRAP[i % 5]); poly([[-4.6, -29], [4.6, -29], [3.6, -20], [-3.6, -20]], WRAP[i % 5]); if (h === 1) { poly([[-7, -41], [7, -41], [4, -35], [-4, -35]], '#a8683f'); } if (h === 3) oval(1, -19, 6, 6.6, '#7a5234'); if (h === 5) put(11, 0, 0.55, () => { poly([[-5, -26], [5, -26], [7, -2], [-7, -2]], ROBE[(i + 3) % 8]); oval(0, -31, 4.6, 5, '#2a1c1a'); }); if (dim) { poly([[-7, -36], [7, -36], [8, -1], [-8, -1]], `rgba(10,20,50,${dim})`); } });
  /** 很小的战车，正面朝着我们 */
  const cartFront = (x, y, k, now, i) => put(x, y - Math.abs(Math.sin(now * 7 + i)) * 1.2 * k, k, () => { for (const u of [-13, 13]) box(u - 1.6, -12, 3.2, 12, '#7a4a2c', 1); box(-11, -22, 22, 14, '#d9973c', 2); for (const u of [-4, 5]) { box(u - 3, -34, 6, 14, '#e9e2cf', 2); oval(u, -37, 2.8, 3.2, '#a0653f'); } limb([[9, -20], [10, -48]], '#d8b777', 1); for (const u of [-7, 7]) { limb([[u - 2, -8], [u - 2, 2]], '#cbbba4', 2.6); limb([[u + 2, -8], [u + 2, 2]], '#cbbba4', 2.6); oval(u, -13, 5, 7, '#efe8da'); oval(u, -23, 3, 5.6, '#f7f1e4'); limb([[u - 3, -22], [u + 3, -22]], '#b8433a', 1.4); } });
  /** 侧面的小战车：远处一排一排 */
  const cartSide = (x, y, k, now, i) => put(x, y - Math.abs(Math.sin(now * 7 + i * 1.3)) * 1.4, k, () => { oval(20, -13, 11, 5, '#efe6d6'); limb([[28, -15], [34, -24], [39, -22]], '#efe6d6', 4); for (const u of [12, 16, 24, 28]) limb([[u, -10], [u + Math.sin(now * 9 + u + i) * 4, 0]], '#d6c8b2', 2); box(-10, -16, 14, 10, '#d9973c', 1); limb([[4, -12], [14, -13]], '#8a5a34', 1.6); for (const u of [-6, 0]) { box(u - 2, -26, 4.4, 12, '#e9e2cf', 1.6); oval(u, -29, 2.4, 2.7, '#a0653f'); } limb([[2, -16], [2, -40]], '#d8b777', 1); g.beginPath(); g.arc(-4, -6, 6, 0, TAU); g.strokeStyle = '#7a4a2c'; g.lineWidth = 2; g.stroke(); });
  const wheel = (x, y, r, rot, sq = 1) => { g.save(); g.translate(x, y); g.scale(1, sq); g.rotate(rot); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.strokeStyle = '#7a4a2c'; g.lineWidth = r * 0.24; g.stroke(); for (let n = 0; n < 3; n++) limb([[Math.cos((n * Math.PI) / 3) * r * 0.9, Math.sin((n * Math.PI) / 3) * r * 0.9], [-Math.cos((n * Math.PI) / 3) * r * 0.9, -Math.sin((n * Math.PI) / 3) * r * 0.9]], '#a86a3c', r * 0.14); oval(0, 0, r * 0.2, r * 0.2, '#f0b451'); g.restore(); };
  const riders = (a = 'guard', o = {}) => () => { person(a, -12, 0, { k: 0.82, h1: [24, -96], ...o }); limb([[8, 8], [8, -118]], '#d8b777', 2); person('soldier', 6, 0, { k: 0.82, lean: 0.12, h1: [34, -52], h2: [32, -48], ...o }); };
  const gust = (now, a, d = -1) => { for (let n = 0; n < 26; n++) { const t = (((now * 0.8 + RN[n]) % 1) + 1) % 1, y = -90 + RN[n + 40] * 330, x0 = 640 - RN[n + 70] * 260, q = []; for (let j = 0; j <= 8; j++) { const u = cl(t * 1.4 - 0.4 + j * 0.05); q.push([x0 - 760 * u, y + Math.sin(u * 7 + n) * 9]); } limb(q, `rgba(222,234,244,${a * 0.5 * Math.sin(Math.PI * t)})`, 1.2 + RN[n + 90] * 2); } };

  // ── 分开的海 ──
  const W = 58, D = 122, LIFT = 52, FAR = 2600, sm = (u) => { const k = cl(u); return k * k * (3 - 2 * k); };
  /** 水墙合上多少：shut 1 = 这一刻正在合，2 = 已经合上 */
  const shutOf = (B, s) => (B.p.shut === 2 ? 1 : B.p.shut === 1 ? ramp(s, 0.7, 5.6) : 0);
  const deepSea = ({ s, now, p, B }, west) => {
    const F = 300, day = p.day, c = shutOf(B, s), Q = (X, Y, Z) => { const k = F / Math.max(8, Z - p.zc); return [200 + X * k, p.hz + (p.ey - Y) * k, k]; };
    const floor = (Z) => lerp(-D * sm(Z / 230), 0, c ** 1.6), wide = (Z) => W * sm(p.o * 2.5 - (Z / FAR) * 1.5) * (1 + 0.07 * Math.sin(Z * 0.021 + 1));
    const v = { cx: p.cx + Math.sin(now * 0.5), cy: p.cy + Math.sin(now * 0.37) * 0.7, z: p.z };
    lens(v, 1, () => {
      wash(['#0a0e2a', '#18234e', west ? '#2c3a68' : '#34457a'], -160, p.hz); S.stars(1 - day, now);
      fade(day, () => wash(west ? ['#6f9cc0', '#a9c8d4', '#f0dcc0'] : ['#4f8fc0', '#f0b48c', '#f9dca4'], -160, p.hz));
      if (!west) { lens(v, 0, () => { oval(300, 30, 11, 11, `rgba(241,236,216,${1 - day})`); glow(300, 30, 90, 0.35 * (1 - day), '200,215,255'); }); }
      // 海面：一直到天边
      const near = mix([18, 56, 86], [62, 142, 170], day), far = mix([44, 76, 118], [150, 196, 204], day), gr = g.createLinearGradient(0, p.hz, 0, p.hz + 150); gr.addColorStop(0, rgb(far)); gr.addColorStop(1, rgb(near));
      if (west && c < 0.6) { const k = 1 - c / 0.6; glow(200, p.hz - 60, 300, 0.55 * k, '255,170,80'); }
      g.fillStyle = gr; g.fillRect(-1600, p.hz, 3600, 1200);
      if (p.ey > LIFT) for (let n = 0; n < 70; n++) { const Z = p.zc + 60 + 1500 * RN[n] ** 2, X = (RN[n + 80] - 0.5) * 1600, [x, y, k] = Q(X, 0, Z), w = (12 + RN[n + 9] * 30) * k; limb([[x - w, y], [x, y - 1.6 * k + Math.sin(now * 1.3 + n) * k], [x + w, y]], `rgba(214,234,240,${0.2 + 0.16 * day})`, Math.min(2.6, 1 + k)); }
      // 火柱：在西边那一头
      if (west && c < 0.9) { const [x, y, k] = Q(0, floor(1250), 1250); fade(1 - c * 1.15, () => column(x, y + 4, 62 * k * 1.6, 1, now)); }
      // 从远到近一段一段画：海底、两道水墙、墙头的浪
      const J = 46, Z = []; for (let j = 0; j <= J; j++) Z.push(p.zc + 12 * (FAR / 12) ** (j / J));
      const rise = (z) => (LIFT + Math.sin(z * 0.03 + now * 1.1) * 5 + Math.sin(z * 0.011 - now * 0.7) * 6) * (1 - c ** 2) , shape = (z) => { const w = z < 0 ? W * 1.6 : wide(z), u = z < 0 ? 0 : sm(z / 90); return { b: w * (1 - c * 0.5), t: Math.max(0, w * (1 - c * 1.06)), h: rise(z) * u, f: floor(z) }; };
      if (c < 0.995) fade(1 - sm((c - 0.86) / 0.14), () => { for (let j = J - 1; j >= 0; j--) {
        const z1 = Math.max(0, Z[j]), z2 = Z[j + 1]; if (z2 <= 0) continue; const A = shape(z1), C = shape(z2 + (z2 - z1) * 0.06); if (A.b < 0.6) continue; const zz = z2 + (z2 - z1) * 0.06;
        const u = 1 - j / J, wave = Math.sin(z1 * 0.045 - now * 1.3), base = mix(mix([40, 92, 128], [126, 186, 198], day), mix([12, 52, 80], [36, 118, 150], day), sm(u * 1.35)), fire = west ? cl((z1 - 200) / 900) * 0.5 * (1 - c) : 0.12 * u, W1 = mix(base, [255, 168, 90], fire * 0.6);
        const fc = mix(mix([92, 92, 104], [196, 176, 134], day), [236, 170, 104], (west ? 0.5 : 0.4) * (1 - day) * (1 - c)), l1 = Q(-A.b, A.f, z1), r1 = Q(A.b, A.f, z1), l2 = Q(-C.b, C.f, zz), r2 = Q(C.b, C.f, zz); { const z3 = z2 + (z2 - z1) * 0.7, wb = wide(z3) * (1 - c * 0.5); poly([l1, r1, Q(wb, floor(z3), z3), Q(-wb, floor(z3), z3)], rgb(mix(fc, near, c), 1)); }
        const slope = (q) => { const a = Q(q * A.t, A.h, z1), b = Q(q * C.t, C.h, zz), d = Q(q * (A.t + 74), 0, z1), e = Q(q * (C.t + 74), 0, zz); if (p.ey > 0) poly([a, b, e, d], rgb(mix(near, [190, 220, 228], 0.16 + 0.05 * wave))); };
        const wall = (q) => { let a0 = Q(q * A.b, A.f, z1), b0 = Q(q * C.b, C.f, zz); for (let n = 1; n <= 4; n++) { const e = n / 4, a = Q(q * lerp(A.b, A.t, e ** 1.6), lerp(A.f, A.h, e), z1), b = Q(q * lerp(C.b, C.t, e ** 1.6), lerp(C.f, C.h, e), zz); poly([a0, b0, b, a], rgb(mix(W1, [150, 214, 222], (n - 1) * 0.09 + 0.045 * Math.sin(z1 * 0.045 - now * 1.3 + n * 1.4 + q)))); a0 = a; b0 = b; } limb([Q(q * A.b, A.f, z1), Q(q * C.b, C.f, zz)], rgb([214, 234, 236], 0.4), Math.min(5, l1[2] * 2.4)); limb([Q(q * A.t, A.h, z1), Q(q * C.t, C.h, zz)], rgb([236, 246, 246], 0.86), Math.min(9 + 12 * c, l1[2] * (4 + 10 * c))); };
        for (const q of [-1, 1]) { if (c > 0.03) { wall(q); slope(q); limb([Q(q * A.t, A.h, z1), Q(q * C.t, C.h, zz)], rgb([240, 248, 248], 0.9 * (1 - c * 0.6)), Math.min(26, l1[2] * (5 + 16 * c))); } else { slope(q); wall(q); } }
      } });
      // 墙里的水纹，路上的水洼和石头
      if (c < 0.04 && p.o > 0.5) { for (let n = 0; n < 90; n++) { const q = n % 2 ? 1 : -1, z = Math.max(20, p.zc + 34) + 1300 * RN[n] ** 2, e = RN[n + 100], L = 16 + RN[n + 200] * 46, w1 = wide(z), w2 = wide(z + L); if (w1 < 4) continue; const y1 = lerp(floor(z), rise(z) * sm(z / 90), 0.08 + e * 0.84), a = Q(q * w1, y1, z), b = Q(q * w2, y1 + Math.sin(now + n) * 2, z + L); limb([a, b], n % 3 ? 'rgba(190,232,238,.26)' : 'rgba(8,34,60,.3)', Math.min(4, a[2] * 1.3)); }
        for (let n = 0; n < 34; n++) { const z = Math.max(30, p.zc + 40) + 900 * RN[n + 130] ** 2, [x, y, k] = Q((RN[n + 170] - 0.5) * wide(z) * 1.6, floor(z), z); if (n % 3) oval(x, y, (5 + RN[n] * 9) * k, (0.9 + RN[n]) * k, rgb(mix([96, 132, 160], [176, 206, 206], day), 0.55)); else poly([[x - 3 * k, y], [x - 1.6 * k, y - 2.4 * k], [x + 1.4 * k, y - 2.8 * k], [x + 3.2 * k, y]], rgb(mix([84, 82, 96], [140, 128, 112], day))); } }
      // 撞在一起溅起来的水
      const hit = Math.sin(Math.PI * cl((c - 0.45) / 0.5)); if (hit > 0.02) for (let n = 0; n < 120; n++) { const z = 10 + 1500 * RN[n] ** 2, t = (((now * 0.8 + RN[n + 60]) % 1) + 1) % 1, X = (RN[n + 120] - 0.5) * 70 * (0.4 + t), [x, y, k] = Q(X, 20 + Math.sin(Math.PI * t) * 95 * RN[n + 180], z); oval(x, y, (3 + RN[n + 9] * 9) * k, (3 + RN[n + 9] * 8) * k, `rgba(240,248,250,${0.62 * hit * (1 - t * 0.6)})`); }
      // 合上以后，海面上留下的一道白沫，慢慢散
      const scar = cl((c - 0.75) / 0.25) * (1 - sm((day - 0.7) / 0.3)); if (scar > 0.02) for (let n = 0; n < 150; n++) { const z = 10 + 1700 * RN[n] ** 2, [x, y, k] = Q((RN[n + 90] - 0.5) * 150 + Math.sin(now + n) * 6, 2, z); if (z > p.zc + 20) oval(x, y, (10 + RN[n + 30] * 22) * k, (3 + RN[n + 30] * 5) * k, `rgba(240,248,248,${0.7 * scar})`); }
      // 岸
      const b0 = Q(0, 3, 0), sand = mix([92, 82, 92], [216, 184, 132], day); if (p.zc < -20) { const e = []; for (let n = 0; n <= 40; n++) { const X = -900 + n * 45, q = Q(X, 3, Math.sin(X * 0.02) * 6 + Math.sin(X * 0.007 + now * 0.4) * 5); e.push([q[0], q[1]]); } poly([[-1600, b0[1]], ...e, [2000, b0[1]], [2000, 1400], [-1600, 1400]], rgb(mix(sand, [255, 180, 110], west ? 0 : 0.22 * (1 - day)))); limb(e, 'rgba(232,242,242,.55)', 3); if (c < 0.5 && p.o > 0.3) { const [x1, y1] = Q(-W * 1.1, 3, 6), [x2] = Q(W * 1.1, 3, 6), [x3, y3] = Q(-W * 1.5, 3, -30), [x4] = Q(W * 1.5, 3, -30); fade(p.o * (1 - c * 2), () => poly([[x1, y1 - 1], [x2, y1 - 1], [x4, y3], [x3, y3]], rgb(mix(sand, [255, 190, 120], 0.34)))); } }
      return Q;
    });
    return { Q, floor, v, wide };
  };
  /** 云柱 / 火柱：底在 (x, y)，w 半宽；n 0 云 → 1 火 */
  const column = (x, y, w, n, now) => pillar(x, y, w, n, now);

  /** 海底的路，从旁边看：背后整面都是水 */
  /** 海底那条干路，从旁边看：对面一道水墙，墙顶有白浪，墙上面是夜空；脚下是干地；最前面露出这一边水墙的顶。top 墙顶多高 */
  const aisleBack = (v, now, day, top = -96, swim = 0) => {
    sky('night', v, now, { sun: null, hills: null }); fade(day, () => wash(['#5a78a4', '#e6b9a0'], -260, 40));
    lens(v, 0.92, () => {
      const T = (x) => top + Math.sin(x * 0.02 + now * 0.9) * 6 + Math.sin(x * 0.06 - now * 1.2) * 4, c = (a, b) => rgb(mix(a, b, day)), W0 = [];
      for (let x = -1500; x <= 1900; x += 20) W0.push([x, T(x)]); poly([[-1500, 224], ...W0, [1900, 224]], c([38, 96, 124], [84, 156, 178]));
      for (let n = 0; n < 40; n++) { const x = -1000 + n * 62, w = 20 + RN[n] * 26, y = T(x + w / 2) + 5, d = Math.sin(now * 0.8 + n) * 3; poly([[x, y], [x + w, y], [x + w + 8 + d, 218], [x - 4 + d, 218]], n % 2 ? c([33, 87, 115], [76, 147, 170]) : c([43, 104, 131], [94, 165, 184])); }
      for (let n = 0; n < 34; n++) { const x = -560 + n * 46 + RN[n] * 20, u = (((now * 0.35 + RN[n + 40]) % 1) + 1) % 1, y = lerp(top + 14, 196, u); limb([[x, y], [x + 1, Math.min(212, y + 20 + RN[n + 9] * 20)]], `rgba(214,240,244,${0.32 * Math.sin(Math.PI * u)})`, 2); }
      if (swim) for (let n = 0; n < 9; n++) { const f = n % 3 ? 1 : -1, x = ((((RN[n + 60] * 1300 + f * now * (12 + RN[n + 20] * 12)) % 1300) + 1300) % 1300) - 440; g.save(); g.globalAlpha *= 0.55; fish(x, lerp(top + 60, 150, RN[n + 33]) + Math.sin(now * 0.8 + n) * 4, 0.5 + RN[n + 70] * 0.5, now, f, n); g.restore(); }
      limb(W0, 'rgba(240,248,248,.92)', 9); for (let n = 0; n < 60; n++) { const x = -800 + n * 32; oval(x, T(x) - 2, 13, 6 + RN[n] * 4, 'rgba(244,250,250,.9)'); }
      limb([[-1500, 217], [1900, 217]], 'rgba(236,246,246,.7)', 4);
    });
    lens(v, 1, () => { flat(216, rgb(mix([168, 136, 104], [212, 180, 132], day))); for (let n = 0; n < 16; n++) limb([[-460 + n * 84, 236 + (n % 4) * 12], [-430 + n * 84, 233 + (n % 4) * 12], [-398 + n * 84, 236 + (n % 4) * 12]], rgb(mix([138, 108, 84], [184, 148, 104], day), 0.7), 2.4); for (let n = 0; n < 7; n++) rock(-360 + n * 178, 230 + (n % 2) * 4, 0.42 + (n % 3) * 0.16, '#8a7868', '#6c5c52'); });
  };
  /** 这一边的水墙，只看见墙顶：画在人的前面、画面最底下 */
  const aisleFront = (v, now, day) => lens(v, 1.04, () => { const e = []; for (let x = -1500; x <= 1900; x += 20) e.push([x, 281 + Math.sin(x * 0.025 + now) * 4]); poly([[-1500, 900], ...e, [1900, 900]], rgb(mix([30, 84, 112], [74, 146, 170], day))); limb(e, 'rgba(240,248,248,.9)', 7); });
  const fish = (x, y, k, now, f = 1, n = 0) => put(x, y, k, () => { const t = Math.sin(now * 5 + n) * 4, c = ['#e0a45a', '#a9d0d4', '#e58a6a', '#7fb4c0'][n % 4]; poly([[-14, 0], [-27, -9 + t], [-23, t * 0.6], [-27, 9 + t]], c); oval(0, 0, 18, 8, c); poly([[-4, -7], [5, -13], [8, -6]], c); oval(4, 3, 9, 3.4, 'rgba(255,255,255,.25)'); oval(11, -2, 1.6, 1.6, '#1d2a3a'); }, 0, f);

  return {
    /** 长长的队伍弯过来 */
    turn({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 40, 13], hills: ['#c69a7e', '#b07c60'], y: 176 });
      lens(v, 1, () => {
        flat(180, '#dfb982'); for (let n = 0; n < 10; n++) limb([[-460 + n * 120, 214 + (n % 4) * 22], [-400 + n * 120, 208 + (n % 4) * 22], [-330 + n * 120, 214 + (n % 4) * 22]], 'rgba(170,118,74,.28)', 3); for (const [x, y, k] of [[60, 200, 0.6], [420, 204, 0.8], [130, 290, 1.4], [-60, 246, 1]]) rock(x, y, k, '#b98a66', '#9a6f50');
        const A = [[-420, 236], [-180, 236], [40, 236], [250, 236], [420, 236]], C = [[-60, 268], [230, 270], [390, 236], [250, 206], [-160, 200]], P = A.map((a, i) => [lerp(a[0], C[i][0], p.b), lerp(a[1], C[i][1], p.b)]);
        const at = (u) => { const q = cl(u, 0, 0.9999) * 4, i = Math.floor(q), t = q - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(4, i + 2)], f = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); return [f(0), f(1)]; };
        const L = []; for (let r = 0; r < 74; r++) { const u = (r + ((now * 0.5) % 1)) / 75, [x, y] = at(u), [x2] = at(Math.min(1, u + 0.01)); L.push([x + (RN[r] - 0.5) * 6, y + (RN[r + 80] - 0.5) * 12, r, x2 >= x ? 1 : -1]); } L.sort((a, b) => a[1] - b[1]); for (const [x, y, r, f] of L) folk(x, y, lerp(0.62, 1.12, cl((y - 196) / 80)), r, now * 5, f);
        const [mx, my] = at(0.995); moses(mx + (p.b > 0.5 ? -16 : 16), my + 4, { k: lerp(0.62, 0.42, p.b), face: p.b > 0.5 ? -1 : 1, step: now * 5 }); above(mx + 16, my - 20, 0.8 * (1 - p.b), now);
      });
    },
    /** 海边的营：海在右边（东），埃及人从左边（西）来 */
    shore({ s, now, p, B }) {
      const m = B.p.m, dk = cl(p.dusk), nt = cl((p.dusk - 1) / 0.6), v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#b99a94', '#a3806f'] }); fade(dk, () => { sky('dusk', v, now, { sun: null, hills: ['#6f4a6a', '#573a58'] }); lens(v, 0.14, () => glow(-40, 170, 240, 0.6, '255,180,100')); }); night(nt * 0.9); if (nt) lens(v, 0.12, () => S.stars(nt, now));
      const tint = (a, b, c) => rgb(mix(mix(a, b, dk), c, nt));
      lens(v, 1, () => {
        poly([[320, 214], [1900, 206], [1900, 1000], [320, 1000]], tint([82, 160, 184], [120, 96, 124], [26, 46, 84])); limb([[330, 214], [1900, 206]], 'rgba(240,240,236,.35)', 2); for (let n = 0; n < 16; n++) { const x = 380 + RN[n] * 560, y = 218 + RN[n + 20] * 60, w = Math.sin(now * 0.9 + n) * 7; limb([[x + w, y], [x + 26 + w, y]], 'rgba(240,244,240,.4)', 1.8); }
        const e = [[-1600, 218], [312, 218]]; for (let n = 0; n <= 10; n++) e.push([lerp(330, 392, n / 10) + Math.sin(n * 1.3 + now * 0.8) * 4, lerp(219, 300, n / 10)]); poly([...e, [400, 1000], [-1600, 1000]], tint([222, 188, 134], [176, 122, 98], [86, 76, 104])); limb(e.slice(2), 'rgba(244,246,240,.75)', 4);
        const tents = () => { for (const [x, y, k] of [[-290, 226, 0.9], [-160, 224, 0.8], [-40, 226, 0.86], [80, 223, 0.74]]) tent(x, y, k, dk * (1 - nt) * 0.7 + nt * 0.5); };
        const line = (n, x0, x1, o, y0 = 226, y1 = 240) => throng(n, x0, x1, y0, y1, 0.95, 1.2, { o, face: (i) => (i % 5 ? 1 : -1) });
        if (m === 0) { tents(); line(22, -330, 250, 3); person('man', 40, 244, { h1: [30, -70], h2: [26, -60], lean: 0.1 }); limb([[72, 176], [98, 246]], '#8a5a34', 4); person('elder', 150, 246, { sit: 1, seat: 13, face: 1 }); person('mother', 330, 248, { h1: [24, -52] }); for (const [x, y, f, q] of [[378, 252, 1, 0], [410, 242, -1, 2], [440, 254, -1, 4]]) { const h = Math.abs(Math.sin(now * 4 + q)) * 7; person('boy', x, y - h, { k: 0.62, face: f, h1: [24, -88], h2: [10, -92], step: now * 6 + q }); oval(x, y + 1, 18, 3.4, 'rgba(240,248,246,.7)'); for (let n = 0; n < 7; n++) { const t = (((now * 1.3 + RN[n + q * 9]) % 1) + 1) % 1; oval(x + (RN[n + q * 7 + 20] - 0.5) * 50 * (0.4 + t), y - Math.sin(Math.PI * t) * 24, 2, 2.4, 'rgba(244,250,250,.85)'); } } return; }
        if (m === 1) { tents(); line(14, -330, 120, 3); above(226, 226, 1, now); moses(226, 244, { face: 1, nod: -0.32 }); return; }
        if (m === 2) { tents(); line(16, -330, 320, 3, 226, 234); ['man', 'mother', 'boy', 'elder', 'man2', 'woman2'].forEach((w, n) => { const y = Math.sin(now * 2 + n * 1.4) * 5; person(w, 10 + n * 58, 244 + (n % 2) * 4, { k: w === 'boy' ? 0.7 : 1, face: n % 3 === 2 ? -1 : 1, h1: [15, -116 + y], h2: n % 2 ? [2, -118 - y] : null, nod: -0.22 }); }); return; }
        if (m === 3) { tents(); line(14, -330, 200, 3); jar(338, 250, 0.9); person('mother', 306, 248, { face: s > 1.2 ? -1 : 1, h1: s > 1.2 ? [9, -44] : [28, -44], nod: s > 1.2 ? -0.05 : 0.2 }); return; }
        if (m === 4) { tents(); const r = (n) => Math.sin(now * 3 + n * 2.1) * 9; for (let n = 0; n < 60; n++) folk(-90 + RN[n] * 400 + r(n), 224 + n * 0.55, 1 + n * 0.007, n, now * 8, Math.sin(now * 0.9 + n * 2.6) > 0 ? 1 : -1); person('man', 90, 262, { face: -1, h1: [14, -112], h2: [4, -114], nod: -0.35 }); person('woman', 160, 264, { h1: [18, -106], h2: [8, -110], nod: -0.4 }); person('mother', 262, 264, { face: 1, h1: [16, -110], h2: [6, -110], nod: -0.4 }); lens(v, 0.6, () => { for (let n = 0; n < 26; n++) oval(-560 + n * 20 + Math.sin(now + n) * 8, 206 - RN[n] * 16, 32, 14, 'rgba(226,150,92,.5)'); }); return; }
        const hush = m === 7 && p.z > 1.3; if (m <= 7) { line(34, -230, 190, 5, 226, 240); }
        if (m === 5) { ['woman2', 'man2', 'elder', 'slave', 'brother2'].forEach((w, n) => person(w, 4 + n * 42, 246 + (n % 2) * 5, { lean: 0.12, h1: [n % 2 ? 26 : 32, -84 + Math.sin(now * 5 + n) * 6], h2: n % 2 ? [22, -70] : null })); scars(134, 251); moses(262, 248, { face: -1, nod: 0.1 }); }
        if (m === 6) { ['man2', 'woman2', 'elder'].forEach((w, n) => person(w, 40 + n * 46, 246, { lean: 0.08 })); person('slave', 190, 250, { lean: 0.14, h1: [34, -76 + Math.sin(now * 4) * 3], h2: [28, -58] }); scars(193, 250); moses(256, 250, { face: -1, hand: [20, -62], nod: 0.05 }); }
        if (m === 7) { ['woman2', 'man2', 'elder', 'mother', 'man'].forEach((w, n) => person(w, -26 + n * 42, 246 + (n % 2) * 5, { nod: hush ? 0.1 : -0.05 })); person('slave', 192, 250, { nod: 0.06 }); scars(191, 250); rock(262, 250, 1.1, '#8a6a62', '#6f524f'); moses(262, 229, { face: -1, hand: [21, -64], h2: hush ? [30, -92] : [34, -74], nod: -0.04 }); }
        if (m >= 8) { glow(120, 220, 300, 0.22, '255,190,120'); line(40, -260, 180, 5, 226, 246); moses(262, 250, { face: 1, nod: m === 9 ? (p.z > 2 ? 0.42 : -0.28) : 0, hand: p.z > 2 ? [25, -58] : [22, -64] }); if (m === 9) above(262, 236, 0.9 * cl((2.9 - p.z) / 1.4) + 0.1, now); }
      });
    },
    /** 法老的大殿 */
    hall({ now, p, B }) {
      const m = B.p.m, v = cam(p, now); X.palace(v, now, { night: m === 2 ? 1 : 0, lamps: m === 2 ? 0.3 : 1 }); if (m === 2) E.dim(0.5, '14,14,52');
      lens(v, 1, () => {
        if (m === 0) { person('pharaoh', PALACE.seat, PALACE.dais, { face: -1, sit: 1, seat: 27, h1: [22, -40] }); person('scribe', 196, 240, {}); E.bowing('egyptman', 128, 246, 0.7); person('guard', 20, 240, {}); limb([[36, 240], [36, 110]], '#d8b777', 3); person('steward', 244, 244, { face: -1, h1: [18, -58] }); }
        else if (m === 1) { person('steward', 204, 246, { h1: [16, -92], h2: [8, -94], nod: 0.1 }); person('scribe', 148, 244, { h1: [22, -70] }); person('pharaoh', 290, PALACE.dais, { face: -1, h1: [32, -92 + Math.sin(now * 2.4) * 3], h2: [28, -58], lean: 0.08 }); person('guard', 500, 240, { face: -1 }); }
        else { put(286, PALACE.dais, 0.62, () => E.chair(0, 0, 27, 0)); S.oil(196, 240, 1.1, now, 0); for (let n = 0; n < 6; n++) { const t = (((now * 0.16 + n / 6) % 1) + 1) % 1; oval(203 + Math.sin(t * 6 + n) * 5, 228 - t * 60, 2 + t * 5, 2 + t * 4, `rgba(200,204,220,${0.3 * (1 - t)})`); } person('pharaoh', PALACE.seat, PALACE.dais, { face: -1, sit: 1, seat: 27, lean: 0.34, nod: 0.5, h1: [28, -44], h2: [24, -40] }); }
      });
    },
    /** 没有人的砖场 */
    bricks({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 34, 14], hills: null }); E.skyline(v, now, 196, { river: 0 });
      lens(v, 0.75, () => { flat(208, '#cfa56e'); for (let r = 0; r < 5; r++) for (let n = 0; n < 9 - r * 1.6; n++) box(280 + r * 14 + n * 17, 198 - r * 9, 16, 8.4, (n + r) % 2 ? '#a8764a' : '#b98556', 1); limb([[270, 206], [330, 120]], '#8a5a34', 4); limb([[290, 206], [344, 126]], '#8a5a34', 4); for (let n = 0; n < 6; n++) limb([[276 + n * 10, 194 - n * 13], [296 + n * 9, 194 - n * 13]], '#8a5a34', 3); });
      lens(v, 1, () => { flat(220, '#c4955e'); for (let r = 0; r < 4; r++) for (let n = 0; n < 17; n++) { const k = 1 + r * 0.24, x = 200 + (n - 8) * 46 * k, y = 230 + r * 19; box(x - 17 * k, y - 6 * k, 34 * k, 12 * k, 'rgba(90,56,34,.3)', 2); box(x - 17 * k, y - 9 * k, 34 * k, 12 * k, (n * 3 + r) % 4 ? '#9a6840' : '#87583a', 2); limb([[x - 6 * k + (n % 3) * 5, y - 9 * k], [x - 2 * k, y - 4 * k], [x + (n % 2) * 6 * k, y + 2 * k]], '#5a3a26', 1.4); }
        for (const [x, y] of [[96, 252], [330, 240]]) { for (let n = 0; n < 12; n++) limb([[x + n * 3 - 18, y], [x + n * 5 - 30, y - 16 - RN[n] * 9]], '#e2bd66', 2.2); } put(232, 262, 1, () => { limb([[-24, 0], [24, 0], [24, -12], [-24, -12], [-24, 0]], '#6b4530', 4); limb([[24, -6], [44, -8]], '#6b4530', 4); }, -0.1);
        person('taskmaster', 214, 236, { nod: 0.12, h1: [10, -44], h2: [-6, -44] }); limb([[224, 192], [246, 232]], '#5a3a28', 2.6); for (let n = 0; n < 3; n++) { const x = ((((now * 26 + n * 330) % 1000) + 1000) % 1000) - 300; oval(x, 226 + n * 8, 46, 7, 'rgba(240,214,164,.35)'); } });
    },
    /** 战车 */
    army({ now, p, B }) {
      const m = B.p.m, v = cam(p, now);
      if (m === 0) { sky('day', v, now, { sun: [330, 40, 13], hills: null }); E.skyline(v, now, 196, { river: 1 }); lens(v, 1, () => { flat(222, '#d3a96c'); for (let n = 0; n < 9; n++) cartSide(-420 + n * 74, 232, 1.05, 0, n); E.chariot(250, 252, 1.05, now, { go: 0, riders: () => {} }); person('soldier', 400, 256, { face: -1, h1: [30, -66], h2: [26, -60] }); person('pharaoh', 176, 254, { h1: [34, -86 + Math.sin(now * 2) * 3], nod: -0.04 }); person('guard', 108, 252, { h1: [12, -58] }); limb([[120, 254], [120, 130]], '#d8b777', 3); for (let n = 0; n < 9; n++) S.soldier(-200 + n * 26, 250 + (n % 2) * 6, 2.6, '#e6dcc0', '#a0653f'); }); return; }
      sky('fire', v, now, { sun: null, hills: ['#8a3f3a', '#6e3236'] }); const roll = now * 150;
      lens(v, 0.6, () => { flat(206, '#b0663f'); for (let n = 0; n < 26; n++) cartSide(-560 + n * 52 + Math.sin(now * 0.7 + n) * 6, 210 + (n % 3) * 7, 0.85, now, n); for (let n = 0; n < 20; n++) oval(-640 + n * 66 + Math.sin(now * 2 + n) * 10, 222, 52, 11, 'rgba(232,166,104,.55)'); });
      lens(v, 1, () => { flat(232, '#c07a48'); for (let n = 0; n < 12; n++) { const x = ((((n * 140 - roll) % 1680) + 1680) % 1680) - 640; limb([[x, 262 + (n % 3) * 14], [x + 60, 262 + (n % 3) * 14]], 'rgba(120,66,42,.35)', 3); } for (const [x, y, k, a] of [[-330, 246, 0.95, 'guard'], [-110, 250, 1, 'guard'], [150, 258, 1.12, 'pharaoh']]) { E.chariot(x, y, k, now, { riders: riders(a, a === 'pharaoh' ? { h1: [34, -86] } : {}) }); for (let n = 0; n < 9; n++) { const t = (((now * 1.1 + n / 9) % 1) + 1) % 1; oval(x - 20 - t * 130, y - 4 - t * 24 - RN[n] * 8, 8 + t * 26, 6 + t * 15, `rgba(236,180,120,${0.55 * (1 - t)})`); } } });
    },
    /** 往西看：天底下一道黄尘，越来越近 */
    west({ now, p }) {
      const v = cam(p, now), k = p.near; sky('dusk', v, now, { sun: [200, 150, 24], hills: ['#7a4a62', '#633a50'], y: 192 });
      lens(v, 1, () => { flat(194, '#a86c50'); const N = 30, y0 = lerp(196, 214, k), q = lerp(0.12, 0.92, k * k * 0.5 + k * 0.5); for (let n = 0; n < 34; n++) { const u = RN[n], t = (((now * 0.12 + RN[n + 40]) % 1) + 1) % 1; oval(-300 + u * 1000, y0 - 6 - t * lerp(12, 74, k), lerp(20, 62, k) * (0.6 + t), lerp(5, 26, k) * (0.6 + t), `rgba(238,176,112,${0.5 * (1 - t * 0.8)})`); }
        for (let r = 0; r < 3; r++) for (let n = 0; n < (k > 0.6 ? 11 : N / 2); n++) { const w = k > 0.6 ? 88 : 46, x = 200 + (n - (k > 0.6 ? 5 : 7)) * w * lerp(0.8, 1, k) + (r % 2) * w * 0.5 + (RN[n + r * 13] - 0.5) * w * 0.5; cartFront(x, y0 + r * lerp(2, 20, k) + RN[n * 3 + r] * 9 * k, q * (1 + r * 0.2), now, n + r * 5); } for (let n = 0; n < 16; n++) oval(-200 + n * 56 + Math.sin(now * 1.4 + n) * 9, y0 + lerp(4, 50, k), lerp(16, 48, k), lerp(2, 11, k), 'rgba(238,182,124,.5)'); });
    },
    /** 掉在石头上的水罐 */
    jar({ s, now, p }) {
      const v = cam(p, now), f = ramp(s, 0.2, 0.8), b = cl((s - 0.8) / 0.7); wash(['#8a5a4a', '#a87258', '#c08a66'], 60, 300);
      lens(v, 1, () => { flat(196, '#b07c5c'); rock(214, 262, 2.6, '#8f7468', '#745b54'); rock(120, 250, 1, '#8f7468', '#745b54'); person('mother', 96, 252, { k: 1.5, h1: [30, -40], h2: [26, -46] }); if (f < 1 || s < 0.8) put(206, lerp(130, 212, f * f), 1, () => jar(0, 0, 1.5), f * 0.6); else { oval(212, 236, 60 * b, 9 * b, 'rgba(120,176,196,.75)'); for (let n = 0; n < 18; n++) { const t = Math.min(1, b * 1.2), a = -Math.PI * RN[n], r = (30 + RN[n + 20] * 54) * t; oval(210 + Math.cos(a) * r, 208 + Math.sin(a) * r * 0.8 + 60 * t * t, 3 * (1 - t * 0.6), 3.6 * (1 - t * 0.6), `rgba(200,232,240,${0.9 * (1 - t)})`); } const half = (f2, x, y, rot) => put(212 + x * b, 212 + y * b, 1, () => { g.save(); g.beginPath(); [[f2 * 40, -60], [0, -60], [-5, -38], [5, -28], [-4, -16], [5, -6], [0, 8], [f2 * 40, 8]].forEach(([u, w], n) => (n ? g.lineTo(u, w) : g.moveTo(u, w))); g.closePath(); g.clip(); jar(0, 0, 1.5); g.restore(); }, rot * b); half(-1, -20, 12, -1.15); half(1, 20, 14, 1.0); for (const [x, y, r] of [[-50, 28, 0.4], [4, 24, 1.8], [56, 26, 2.7]]) put(212 + x * b, 212 + y * b, 0.8, () => { poly([[-10, 4], [-3, -8], [11, 3], [2, 7]], '#a85d32'); limb([[-3, -8], [11, 3]], '#e9b478', 1.6); }, r * b); } });
    },
    /** 云柱从前面走到后面，停在两边的中间 */
    cloud({ now, p }) {
      const v = cam(p, now), k = p.dark, x = p.px; wash(['#0b1030', '#1b2654', '#3b4270']); lens(v, 0.12, () => S.stars(1, now)); lens(v, 0.45, () => ridge(204, 16, '#2c2c56', 0.012, 2));
      lens(v, 1, () => {
        flat(216, '#5d5470'); poly([[400, 214], [1900, 206], [1900, 1000], [470, 1000]], '#1c3560'); limb([[400, 214], [424, 238], [470, 330]], 'rgba(230,240,240,.6)', 4); for (let n = 0; n < 9; n++) limb([[440 + RN[n] * 300, 222 + RN[n + 9] * 50], [470 + RN[n] * 300, 222 + RN[n + 9] * 50]], 'rgba(230,240,244,.3)', 1.6);
        const f = 0.55 + 0.45 * k; glow(x + 60 * k, 180, 420, 0.5 * f, '255,196,120');
        // 埃及那一边：黑
        for (let n = 0; n < 24; n++) cartSide(-520 + (n % 12) * 42 + (n > 11 ? 20 : 0), 232 + (n > 11 ? 16 : 0), 1.15, 0, n); if (k > 0.02) { const q = g.createLinearGradient(-700, 0, x + 64, 0); q.addColorStop(0, `rgba(6,8,26,${0.62 * k})`); q.addColorStop(0.88, `rgba(6,8,26,${0.9 * k})`); q.addColorStop(1, 'rgba(6,8,26,0)'); g.fillStyle = q; g.fillRect(-1600, -900, 1600 + x + 64, 2200); for (let n = 0; n < 5; n++) { const lx = -300 + n * 62, ly = 214 + (n % 2) * 12; glow(lx, ly, 40, 0.5 * k, '255,150,70'); limb([[lx, ly + 28], [lx, ly + 4]], '#6b4530', 2.4); oval(lx, ly, 3, 6 + Math.sin(now * 9 + n), '#ffc870'); } }
        for (const [tx, ty, q] of [[190, 226, 0.6], [270, 224, 0.56], [350, 227, 0.6]]) tent(tx, ty, q, 0.4);
        pillar(x, 236, p.w, 0, now); if (k > 0.02) { for (let n = 0; n < 8; n++) glow(x + p.w * (0.5 + 0.3 * RN[n]), 220 - n * 66, p.w * 2, 0.42 * k * (0.85 + 0.15 * Math.sin(now * 1.6 + n)), '255,186,96'); fade(cl(k * 1.6), () => { for (const [c, o, q, dx] of [['#3a3452', 0, 0.62, -0.42], ['#282642', 60, 0.6, -0.62], ['#191a34', 120, 0.56, -0.86], ['#10122a', 180, 0.4, -1.06]]) for (let n = 0; n < 24; n++) { const e = RN[n + o], b = p.w * q * (0.55 + e * 0.6); oval(x + dx * p.w + (RN[n + o + 200] - 0.5) * p.w * 0.6 + Math.sin(now * 0.45 + n * 2.3 + o) * 3, 222 - n * 26 - e * 14, b, b * 0.72, c); } }); }
        else glow(x, 120, 260, 0.35, '255,220,170');
        if (k > 0.02) { oval(x + p.w * 2.2, 246, p.w * 3.2, 26, `rgba(255,196,120,${0.22 * k})`); oval(x + p.w * 1.5, 242, p.w * 1.8, 13, `rgba(255,214,150,${0.28 * k})`); }
        throng(46, 170, 400, 232, 262, 0.8, 1.15, { o: 7, face: (i) => (k > 0.5 || p.px < 400 ? (i % 4 ? -1 : 1) : 1) }); moses(410, 256, { k: 0.66, face: p.px < 400 ? -1 : 1, nod: -0.2 });
      });
    },
    /** 摩西在水边，东风从海上吹来 */
    wind({ now, p, B }) {
      const m = B.p.m, v = cam(p, now), blow = m ? 1 : 0.25, X = lerp(296, 760, p.r); wash(['#0a0f2c', '#1a2652', '#3f4a7a']); lens(v, 0.12, () => { S.stars(0.8, now); glow(330, 20, 90, 0.4, '200,215,255'); oval(330, 20, 11, 11, '#f1ecd8'); }); lens(v, 0.2, () => { for (let n = 0; n < 8; n++) { const x = ((((n * 190 - now * 40 * blow) % 1500) + 1500) % 1500) - 500; oval(x, 40 + (n % 3) * 26, 100, 10, 'rgba(110,122,164,.35)'); } });
      lens(v, 1, () => {
        flat(212, '#1f3f68'); limb([[-1500, 212], [1900, 212]], 'rgba(200,220,236,.35)', 2); for (let n = 0; n < 26; n++) { const x = X + 30 + RN[n] * 560, y = 216 + RN[n + 30] * 70, w = Math.sin(now * 2 + n) * 8; limb([[x + w - 12, y + 2], [x + w, y - 3], [x + w + 12, y + 2]], 'rgba(220,234,240,.45)', 2.2); }
        // 露出来的海底：湿泥，再一块大石头
        const bed = [[180, 216]]; for (let n = 0; n <= 12; n++) bed.push([X + Math.sin(n * 1.7 + now * 1.4) * 8 + n * 7, 215 + n * 9]); poly([...bed, [X + 90, 1000], [180, 1000]], '#5a5566'); limb(bed.slice(1), 'rgba(240,248,248,.85)', 7); for (let n = 0; n < 12; n++) { const x = 330 + n * 38; if (x < X - 10) { oval(x, 234 + (n % 4) * 14, 22, 3.6, 'rgba(120,150,184,.6)'); } } if (p.r > 0.02) { g.save(); g.beginPath(); g.moveTo(-1600, -900); g.lineTo(X - 6, -900); g.lineTo(X - 6, 216); g.lineTo(X + 70, 330); g.lineTo(-1600, 330); g.clip(); rock(430, 250, 2.3, '#6f6c7c', '#565266'); limb([[392, 224], [402, 236], [398, 248]], '#4f7a5c', 4); limb([[446, 206], [452, 226]], '#4f7a5c', 4); for (let n = 0; n < 5; n++) rock(340 + n * 74, 262 + (n % 2) * 14, 0.5, '#6f6c7c', '#565266'); g.restore(); }
        const e = [[-1600, 216], [200, 216], [262, 224], [300, 240], [330, 280], [360, 1000], [-1600, 1000]]; poly(e, '#8a7680'); glow(-60, 220, 320, 0.4, '255,186,110');
        if (m === 2) { throng(26, -300, 150, 224, 232, 0.95, 1.05, { o: 4 }); [['elder', -40, 13], ['woman2', 6, 13], ['mother', 52, 13], ['man', 98, 13]].forEach(([w, x], n) => person(w, x, 246 + (n % 2) * 4, { sit: 1, seat: 13, lean: 0.16 + Math.sin(now * 2 + n) * 0.02, nod: 0.02, h1: [14, -30], h2: [8, -26] })); person('boy', 74, 250, { k: 0.6, sit: 1, seat: 13, lean: 0.3 }); for (const [x, y] of [[-46, 180], [0, 176], [46, 176]]) limb([[x - 6, y], [x - 24, y + 5 + Math.sin(now * 9 + x) * 4], [x - 40, y + 2 + Math.sin(now * 9 + x + 1) * 6]], '#d9cdb0', 5); }
        // 吹起来的衣服：往左飘
        const w1 = Math.sin(now * 8) * 6 * blow, w2 = Math.sin(now * 8 + 1.4) * 9 * blow, mx = 226, my = 240; if (blow > 0.5) { poly([[mx - 2, my - 80], [mx - 30, my - 74 + w1], [mx - 70, my - 58 + w2], [mx - 62, my - 40 + w1], [mx - 34, my - 34 + w1], [mx - 6, my - 28]], '#823d2a'); poly([[mx - 4, my - 40], [mx - 26, my - 30 + w1], [mx - 46, my - 14 + w2], [mx - 24, my - 6], [mx, my - 6]], '#a8543a'); }
        limb([[mx + 27, my - 60], [mx + 20, my - 158]], '#7a5234', 4); person('mosesold', mx, my, { h1: [25, -104], h2: [37, -78], lean: blow > 0.5 ? 0.12 : 0, nod: -0.06 }); if (blow > 0.5) poly([[mx - 4, my - 104], [mx - 24, my - 106 + w1], [mx - 44, my - 96 + w2], [mx - 26, my - 92 + w1], [mx - 6, my - 90]], '#d9c49a');
      });
      if (m) lens(v, 0.9, () => gust(now, 1)); 
    },
    /** 海分开：从西岸往东看 */
    deep(a) {
      const { now, p, B } = a, { Q, floor, v } = deepSea(a, false); lens(v, 1, () => {
        const L = []; if (B.p.go) for (let r = 0; r < 84; r++) { const z = ((r * 31.7 + now * 26) % 2100) * (0.35 + 0.65 * ((r * 0.618) % 1)) - 30, X = (RN[r] - 0.5) * W * 1.5; L.push([z, X, r]); } else if (p.zc < -60) for (let r = 0; r < 46; r++) L.push([-34 + RN[r + 7] * 30, (r - 23) * 13 + RN[r] * 8 + (r < 23 ? -26 : 26), r]);
        L.sort((x, y) => y[0] - x[0]); for (const [z, X, r] of L) { if (z < p.zc + 46) continue; const [x, y, k] = Q(X, z < 0 ? 3 : floor(z), z); if (x < -260 || x > 660) continue; away(x, y, (k * 17) / 36, r, B.p.go ? now * 5 : null, 0.1); }
        if (!B.p.go && p.zc < -60) { const [x, y, k] = Q(0, 3, -30), q = (k * 17) / 104 * 1.5; limb([[x + 16 * q, y - 70 * q], [x + 22 * q, y - 172 * q]], '#4a3020', 3.4 * q); person('mosesold', x, y, { k: q, h1: [16, -118], h2: [-14, -112], nod: -0.1 }); }
      });
    },
    /** 从东岸往西看：战车还在海中间 */
    back(a) {
      const { s, now, p, B } = a, c = shutOf(B, s), { Q, floor, v } = deepSea(a, true); lens(v, 1, () => {
        const n = 34; if (c < 0.3) fade(1 - c * 3.3, () => { for (let r = n - 1; r >= 0; r--) { const z = 330 + r * 24 - (B.p.go ? (now * 14) % 24 : 0), X = [-28, 2, 30][r % 3] + (RN[r] - 0.5) * 8, [x, y, k] = Q(X, floor(z), z); if (z > p.zc + 60) cartFront(x, y, (k * 17) / 34, now, r); } });
      });
    },
    /** 海底的路，从旁边看 */
    aisle({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now), st = now * 4.6; aisleBack(v, now, p.day, [-50, -50, -168, -50, -50, -40, -50][m], m === 2);
      lens(v, 1, () => {
        if (m < 2) {
          poly([[-1600, 170], [-60, 170], [20, 184], [96, 214], [150, 238], [170, 262], [170, 1000], [-1600, 1000]], '#8a7680'); poly([[-60, 170], [20, 184], [96, 214], [150, 238], [110, 238], [10, 200], [-70, 184]], '#a08a8c'); glow(-120, 160, 260, 0.45, '255,186,110');
          throng(20, -330, -40, 168, 178, 1, 1.15, { o: 5 }); [['woman2', -150], ['man', -108], ['elder', -62], ['mother', -18]].forEach(([w, x], n) => person(w, x, 182 + (n === 3 ? 4 : 0), { nod: 0.12, lean: m ? 0 : -0.06, h1: n % 2 ? [12, -76] : null })); if (m === 0) { moses(34, 190, { nod: 0.2 }); return; }
          const u = ramp(s, 0.2, 3.2), x = lerp(40, 236, u), y = x < 150 ? lerp(192, 244, cl((x - 40) / 112)) : 244, done = u > 0.98; moses(x, y, { face: done ? -1 : 1, step: done ? null : st, h2: done ? [16 + Math.sin(now * 3) * 9, -112] : null, nod: done ? -0.06 : 0.16 }); return;
        }
        if (m === 2) { for (let n = 0; n < 5; n++) { const x = ((((n * 230 + now * 18) % 1150) + 1150) % 1150) - 380; oval(x, 262 + (n % 2) * 14, 46, 7, 'rgba(16,40,62,.4)'); poly([[x - 40, 262 + (n % 2) * 14], [x - 66, 254 + (n % 2) * 14], [x - 66, 270 + (n % 2) * 14]], 'rgba(16,40,62,.4)'); } for (let r = 0; r < 34; r++) folk((((r * 37 + now * 16) % 1260) + 1260) % 1260 - 430, 224 + (r % 3) * 5, 1.15, r, now * 5); [['elder', 6], ['woman2', 54], ['man', 128], ['servant', 292], ['mother', 416], ['man2', 486]].forEach(([w, x], n) => person(w, x, 252, { step: st + n * 1.3, h1: n === 1 ? [10, -108] : n === 0 ? [21, -52] : n === 2 || n === 3 ? [14, -86] : null, h2: n === 1 ? [-2, -108] : null })); limb([[28, 252], [28, 186]], '#7a5234', 3); poly([[30, 144], [80, 144], [70, 158], [40, 158]], '#a8683f'); for (const x of [170, 250]) limb([[x, 170], [x, 200]], '#e0cfa0', 2.6); limb([[106, 169], [320, 169]], '#7a5234', 5.4); chest(210, 234); sheep(346, 254, 1, now); sheep(376, 258, 0.9, now); person('boy', 446, 254, { k: 0.66, step: st + 2 }); return; }
        if (m === 3) { throng(0, 0, 0, 0, 0, 1, 1); for (let n = 0; n < 9; n++) cartSide(-420 + n * 90, 226, 1.3, now, n); for (const [x, y, k, w] of [[-250, 246, 0.95, 'guard'], [-30, 250, 1, 'pharaoh'], [214, 256, 1.08, 'guard']]) { E.chariot(x, y, k, now, { riders: riders(w === 'pharaoh' ? 'taskmaster' : w) }); for (let n = 0; n < 7; n++) { const t = (((now * 1.2 + n / 7) % 1) + 1) % 1; oval(x - 10 - t * 80, y - 2 - Math.sin(Math.PI * t) * 24, 3 + RN[n] * 3, 3, `rgba(210,232,236,${0.7 * (1 - t)})`); } } return; }
        if (m === 4) { for (let n = 0; n < 9; n++) put(-300 + n * 100, 228, 1, () => cartSide(0, 0, 1.3, now, n), (RN[n] - 0.5) * 0.5, n % 2 ? 1 : -1); const r = Math.sin(now * 3.4) * 0.06; put(120, 254, 1, () => E.chariot(0, 0, 1, now, { go: 0.6, riders: riders('guard', { lean: -0.2 }) }), -0.2 + r); put(330, 256, 1, () => E.chariot(0, 0, 1, now + 1, { go: 0.6, riders: riders('guard', { lean: 0.3 }) }), 0.1 - r, -1); person('soldier', 226, 262, { face: -1, h1: [16, -112], h2: [6, -112], nod: -0.3 }); return; }
        if (m === 5) {
          for (const n of [0, 1, 5, 6]) put(-240 + n * 120, 228, 1, () => cartSide(0, 0, 1.2, 0, n), (RN[n + 3] - 0.5) * 0.4, n % 2 ? 1 : -1);
          const f = ramp(s, 0.5, 1.2); put(150, 256, 1.1, () => { limb([[10, lerp(-28, -2, f)], [70, lerp(-34, -26, f)], [104, -44]], '#8a5a34', 4); steed(100, 0, 0.98, now, '#e6d6c0', '#c9b59a'); }); put(150, 256 + f * 26, 1.1, () => { person('guard', -6, -26, { k: 0.8, lean: 0.4 * f, h1: [30, -60], h2: [26, -70] }); poly([[-22, -28], [-26, -34], [16, -34], [26, -76], [34, -76], [30, -26]], '#e0a040'); limb([[16, -36], [27, -74], [-4, -54], [-24, -34]], '#b8433a', 3); limb([[-24, -28], [31, -28]], '#8a5a34', 5); limb([[0, -28], [0, -14]], '#7a4a2c', 4); }, -0.26 * f);
          const u = cl((s - 0.6) / 2.2), fall = ramp(s, 2.8, 3.6), x = lerp(150, 296, u); wheel(x, lerp(262 - 21, 262, fall), 21, u * 7, lerp(1, 0.26, fall)); const s2 = cl((s - 3.6) / 1.6), f2 = ramp(s, 5.2, 5.8); if (s2 > 0) wheel(lerp(60, 118, s2), lerp(250, 270, f2), 20, s2 * 4, lerp(1, 0.26, f2)); return;
        }
        for (let n = 0; n < 8; n++) put(-300 + n * 104, 228, 1, () => cartSide(0, 0, 1.3, now, n), 0, -1); put(300, 256, 1, () => E.chariot(0, 0, 1.05, now, { riders: riders('guard', { lean: 0.2 }) }), 0, -1); wheel(356, 266, 19, 0.4, 0.28); [['guard', 10], ['soldier', 66], ['taskmaster', 330]].forEach(([w, x], n) => person(w, x, 260, { face: -1, step: now * 8 + n, lean: 0.24, h1: [22, -96], h2: n % 2 ? [-14, -60] : null }));
      }); aisleFront(v, now, p.day);
    },
    /** 孩子的手，和水墙 */
    touch({ s, now, p }) {
      const v = cam(p, now); wash(['#2b2f52', '#3f3f60', '#6d5a5c'], -60, 300); lens(v, 1, () => {
        glow(20, 170, 300, 0.5, '255,186,110'); const e = []; for (let y = -500; y <= 700; y += 14) e.push([262 + Math.sin(y * 0.03 + now * 1.2) * 6 + Math.sin(y * 0.07 - now * 1.7) * 3, y]); const q = g.createLinearGradient(250, 0, 620, 0); q.addColorStop(0, '#3f9cb4'); q.addColorStop(0.4, '#1f6f92'); q.addColorStop(1, '#0f4366'); g.beginPath(); g.moveTo(1900, -500); e.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(1900, 700); g.closePath(); g.fillStyle = q; g.fill(); limb(e, 'rgba(236,248,248,.85)', 5); limb(e.map(([x, y]) => [x + 12, y]), 'rgba(236,248,248,.25)', 4);
        for (let n = 0; n < 14; n++) { const t = (((now * 0.12 + RN[n]) % 1) + 1) % 1; oval(290 + RN[n + 20] * 200, 300 - t * 380, 2 + RN[n + 4] * 3, 2 + RN[n + 4] * 3, 'rgba(226,246,248,.45)'); } fish(400 + Math.sin(now * 0.5) * 24, 92, 1.5, now, -1, 0); fish(352 + Math.sin(now * 0.7 + 1) * 14, 176, 2, now, -1, 2); fish(470, 216, 1.2, now, 1, 1);
        const pull = ramp(s, 4, 5.4), hx = lerp(lerp(120, 232, ramp(s, 0.2, 2)), 196, pull), hy = lerp(150, 158, pull), hand = (x, y, k, c, r = 0) => put(x, y, k, () => { oval(0, 0, 13, 10, c); for (let n = 0; n < 4; n++) limb([[8, -6 + n * 4], [22 - Math.abs(n - 1.4) * 2, -8 + n * 5]], c, 4.4); limb([[0, -7], [9, -15]], c, 5); }, r);
        if (s < 4.4 && s > 1.8) for (let n = 0; n < 2; n++) { const t = (((now * 0.5 + n / 2) % 1) + 1) % 1; g.beginPath(); g.ellipse(266, 150, 5 + t * 9, 8 + t * 34, 0, 0, TAU); g.strokeStyle = `rgba(240,250,250,${0.6 * (1 - t)})`; g.lineWidth = 2; g.stroke(); }
        limb([[hx - 250, hy + 70], [hx - 90, hy + 26]], '#6fa3a0', 34); limb([[hx - 90, hy + 26], [hx - 8, hy + 2]], '#b57c55', 19); limb([[hx - 94, hy + 27], [hx - 86, hy + 25]], '#e0a85a', 34); hand(hx, hy, 1.15, '#b57c55', -0.1);
      });
    },
    /** 对岸：海在左边（西） */
    east({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now), open = m < 2; sky('dawn', v, now, { sun: m > 1 ? [330, 128, 17] : null, hills: null }); if (open) fade(0.45, () => wash(['#141c48', '#3a4478', '#a8808c'])); lens(v, 0.45, () => poly([[250, 214], [330, 176], [420, 190], [540, 150], [700, 176], [1900, 160], [1900, 260], [250, 260]], '#a8745e'));
      lens(v, 1, () => {
        const c = open ? '#2f6f90' : '#6aa8ba'; box(-1600, 204, 1764, 900, c); limb([[-1600, 204], [160, 204]], 'rgba(244,240,226,.5)', 2.4); if (!open) { glow(40, 210, 200, 0.4, '255,226,170'); } for (let n = 0; n < 20; n++) { const x = -420 + RN[n] * 520, y = 210 + RN[n + 20] * 66, w = Math.sin(now * 0.8 + n) * 7; limb([[x + w, y], [x + 26 + w, y]], 'rgba(244,248,240,.45)', 1.8); }
        if (open) { for (const [x0, h, q] of [[-1600, 66, '#1f5878'], [-1600, 40, '#2a6c8c']]) { const e = [[x0, 260]]; for (let x = -1600; x <= 110; x += 20) e.push([x, 206 - h * sm((90 - x) / 90) + Math.sin(x * 0.04 + now * 1.4) * 4]); poly([...e, [110, 260]], q); limb(e.slice(1), 'rgba(238,248,248,.8)', 4); } glow(-200, 120, 260, 0.45, '255,180,100'); }
        const e = [[1900, 202], [176, 203]]; for (let n = 0; n <= 10; n++) e.push([lerp(160, 84, n / 10) + Math.sin(n * 1.2 + now * 0.8) * 4, lerp(207, 300, n / 10)]); poly([...e, [70, 1000], [1900, 1000]], open ? '#a08478' : '#dcb988'); if (open) poly([[-1600, 250], [-60, 250], [60, 240], [150, 218], [240, 222], [110, 290], [60, 1000], [-1600, 1000]], '#8f7a74'); else limb(e.slice(2), 'rgba(248,248,240,.8)', 5);
        if (m === 0) { throng(30, 240, 640, 222, 236, 0.95, 1.1, { o: 9 }); const L = 440; for (let r = 0; r < 14; r++) { const x = ((((r * 32 + now * 18) % L) + L) % L) - 220; folk(x, x < 60 ? 262 : lerp(262, 234, cl((x - 60) / 120)), 1.15, r + 3, now * 5); } [['elder', 118, 0], ['mother', 196, 1], ['man2', 330, 2]].forEach(([w, x, n]) => person(w, x, x < 180 ? 250 : 246, { step: n === 2 ? null : now * 4.6 + n, lean: n === 2 ? 0.2 : 0.1, face: n === 2 ? -1 : 1, h1: n === 2 ? [36, -52] : [21, -50] })); limb([[140, 250], [140, 186]], '#7a5234', 3); person('boy', 226, 248, { k: 0.66, step: now * 6 }); moses(392, 248, { face: -1 }); return; }
        if (m === 1) { throng(34, 270, 640, 222, 240, 0.95, 1.15, { o: 9, face: -1 }); above(214, 230, 0.55, now); limb([[186, 190], [192, 88]], '#7a5234', 4); person('mosesold', 214, 246, { face: -1, h1: [25, -104], h2: [36, -78], nod: -0.06 }); person('man', 320, 250, { face: -1, nod: 0.04 }); person('mother', 366, 252, { face: -1, h1: [12, -78] }); return; }
        const crowd = (n, x0) => throng(n, x0, 660, 222, 242, 0.95, 1.2, { o: 9, face: -1 });
        if (m === 2) { crowd(54, 170); [['mother', 176], ['elder', 226], ['man', 276], ['woman2', 326], ['man2', 380]].forEach(([w, x], n) => person(w, x, 254 + (n % 2) * 4, { face: -1, nod: 0.05, h1: n === 0 ? [13, -78] : null })); person('boy', 200, 260, { k: 0.66, face: -1 }); return; }
        if (m === 3) { crowd(26, 330); moses(212, 252, { face: 1 }); const u = ramp(s, 0.2, 2.2), x = lerp(350, 278, u), dn = ramp(s, 2.6, 4); person('child', x + 40, 254, { k: 0.6, face: -1, step: u < 0.98 ? now * 6 : null }); person('slave', x, 252, { face: -1, step: u < 0.98 ? now * 4.6 : null, nod: 0.5 * dn, lean: 0.24 * dn, h1: [lerp(8, 14, dn), lerp(-40, -52, dn)], h2: [lerp(-4, 12, dn), lerp(-40, -50, dn)] }); if (u > 0.98) put(x, 252, 1, () => { const l = 0.24 * dn; for (const v0 of [27, 20, 13]) { const X = Math.sin(l) * v0 - 8 * Math.cos(l), Y = -47 - Math.cos(l) * v0 - 8 * Math.sin(l); limb([[X, Y], [X + 7, Y + 4]], '#6d3a26', 1.8); } }, 0, -1); return; }
        if (m === 4) { throng(24, 420, 660, 224, 242, 0.95, 1.2, { o: 9, face: -1 }); above(120, 220, 0.5, now); [['mother', 190], ['elder', 242], ['man', 294], ['woman2', 346], ['slave', 398]].forEach(([w, x], n) => (n % 2 ? E.bowing(w, x, 256, 0.96, { face: -1 }) : person(w, x, 256, { face: -1, sit: 0.76, seat: 18, lean: 0.14, nod: 0.3, h1: [22, -56], h2: [18, -54] }))); moses(136, 254, { face: -1, nod: -0.1 }); return; }
        crowd(40, 270); moses(196, 252, { face: -1, nod: -0.08 }); person('miriam', 268, 252, { face: -1, h1: [18, -62 + Math.sin(now * 2.4) * 2], h2: [22, -56] }); person('boy', 304, 254, { k: 0.66, face: -1 });
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
