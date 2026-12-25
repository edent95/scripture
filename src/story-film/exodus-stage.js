// 《出埃及记》「讲成故事」共用的布景：法老的大殿、尼罗河边的宫门、砖场、以色列人住的土屋。5–12 章用。
// 用法：import { EXODUS_FOLK, PALACE, RIVER, YARD, HUTS, exodusStage } from './exodus-stage.js'；
//   const S = bibleStage(K, { ...EXODUS_FOLK, 自己的配角 }), X = exodusStage(S, K)；（K 就是 sets 收到的那个，画笔在里面，一定要传）
//   const v = S.cam(p, now); X.palace(v, now, {…}); S.lens(v, 1, () => { X.king(); S.person('moses', 150, PALACE.floor, …) });
// palace / river / brickyard / slavehuts 都画满整个背景（自己盖满，不用另画天），人由你在 lens(v, 1, …) 里画。
// 站的地方（人的脚底 y）：大殿 PALACE.floor，法老坐在台上 x = PALACE.seat、朝左，来的人从左边门 PALACE.door 进，站在 x 60–210；
//   河边 RIVER.quay，x < 290 是码头，290–380 是下水的台阶，再右边是水，宫门在左边 x = RIVER.gate；
//   砖场 YARD.floor，泥坑在 x = YARD.pit，晒的砖在 x 215–420；土屋 HUTS.floor，两间近的门口在 x = HUTS.a、HUTS.b。
// time：'dawn' | 'day' | 'noon' | 'dusk' | 'night'。egypt-stage.js 的零件（E）也从这里带出去：dim、bowing、chariot、column……
import { cl, lerp } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { egyptStage } from './egypt-stage.js';

export const PALACE = { floor: 240, dais: 208, seat: 324, sitH: 27, door: -200 };
export const RIVER = { quay: 240, gate: 10, water: 186 };
export const YARD = { floor: 240, pit: 66, horizon: 200 };
export const HUTS = { floor: 240, a: 58, b: 344 };
/** 配角：official 法老的臣仆，xguard 宫里的兵，foreman foreman2 foreman3 以色列工头，slave slave2 slavewoman slaveold slavechild 做苦工的以色列人 */
export const EXODUS_FOLK = {
  official: { ...FOLK.pharaoh, wrap: undefined, top: '#f1e7cf', cloth: '#f1e7cf', shade: '#cdbf9f', sash: '#2f7f8a', edge: '#f0b451', skin: '#9a623f' },
  xguard: { ...FOLK.pharaoh, wrap: '#d9cba6', band: '#2f7f8a', top: '#cfc6ad', cloth: '#e6dcc0', shade: '#c4b896', sash: '#2f7f8a', edge: '#f0b451', skin: '#a0653f', gown: 0 },
  foreman: { ...FOLK.brother, cloth: '#6f8a9a', top: '#6f8a9a', shade: '#536c7b', sash: '#d9b060', beard: '#2f211c' },
  foreman2: { ...FOLK.brother2, cloth: '#8f9a5a', top: '#8f9a5a', shade: '#6e7842', sash: '#e0c890', beard: '#3a2a22', hair: '#3a2a22' },
  foreman3: { ...FOLK.elder, cloth: '#a87f6a', top: '#a87f6a', shade: '#856150', sash: '#e6d8b4', wrap: '#e0d2b4', band: '#856150', beard: '#b8aea0' },
  slave: { ...FOLK.servant, top: '#af9a77', cloth: '#c2ab84', shade: '#9f8a66', sash: '#7a5a3a', gown: 0, skin: '#a06a45', beard: '#2a1c1a' },
  slave2: { ...FOLK.servant, top: '#a08a6e', cloth: '#a08a6e', shade: '#806c54', sash: '#5a4030', gown: 0, skin: '#94603d', wrap: '#c9b896', band: '#806c54' },
  slavewoman: { ...FOLK.woman, top: '#8d8296', cloth: '#8d8296', shade: '#6d6377', sash: '#c9b48a', wrap: '#bcb0bc', band: '#6d6377' },
  slaveold: { ...FOLK.elder, top: '#a79a84', cloth: '#a79a84', shade: '#857a66', sash: '#6b5644', wrap: undefined },
  slavechild: { ...FOLK.child, top: '#b8a27c', cloth: '#b8a27c', shade: '#937f5e', sash: '#7a5a3a' },
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
/** 两个 #rrggbb 之间，t 0 → 1；还给你的也是 #rrggbb */
export const mix = (a, b, t) => { const q = hex(b); return `#${hex(a).map((v, i) => Math.round(lerp(v, q[i], cl(t))).toString(16).padStart(2, '0')).join('')}`; };

export function exodusStage(S, K) {
  if (!K?.g) throw new Error('exodusStage(S, K)：K 是 sets 收到的那个，要一起传');
  const E = egyptStage(S, K), { poly, limb, box, oval, glow, put, wash, lens, person, blaze, banner, palm, sky, flat, jar } = S;
  const TEAL = '#2f7f8a', RED = '#b8433a', GOLD = '#f0b451', wrapN = (n, m) => ((n % m) + m) % m;
  /** 按时辰把颜色压一压：夜里偏蓝，傍晚偏红 */
  const tone = (c, time) => (time === 'night' ? mix(c, '#1c2148', 0.62) : time === 'dusk' ? mix(c, '#6e3450', 0.3) : time === 'dawn' ? mix(c, '#7a5070', 0.2) : c);

  // ── 小道具 ──
  /** 一块泥砖，底边中点 (x, y)；wet 1 = 刚脱模，颜色深 */
  const brick = (x, y, k = 1, wet = 0) => put(x, y, k, () => { const c = mix('#c99561', '#7d553c', wet); poly([[-13, -9], [-9, -14], [16, -14], [13, -9]], mix(c, '#ffffff', 0.18)); box(-13, -9, 26, 9, c, 1); poly([[13, -9], [16, -14], [16, -4], [13, 0]], mix(c, '#3a2030', 0.28)); for (const [u, w] of [[-8, -5], [0, -3], [6, -6]]) limb([[u, w], [u + 4, w - 0.6]], 'rgba(244,214,140,.6)', 0.9); });
  /** 垒好的砖：cols × rows，左下角 (x, y)；done 0–1 垒了几成，从下往上 */
  const stack = (x, y, cols, rows, k = 1, done = 1, time = 'day') => { const N = Math.round(cols * rows * cl(done)); for (let n = 0; n < N; n++) { const r = Math.floor(n / cols), q = n % cols, c = tone(['#c99561', '#bb8654', '#d3a26e'][(q * 2 + r) % 3], time); box(x + (q * 24 + (r % 2) * 5) * k, y - (r + 1) * 11 * k, 23 * k, 10 * k, c, 1); box(x + (q * 24 + (r % 2) * 5) * k, y - (r + 1) * 11 * k, 23 * k, 2.4 * k, 'rgba(255,240,200,.25)'); } };
  /** 做砖的木模，底边中点 (x, y)；full 里面有泥 */
  const mould = (x, y, k = 1, full = 0) => put(x, y, k, () => { poly([[-19, 0], [-13, -11], [17, -11], [14, 0]], '#6b452c'); poly([[-14, -2], [-10, -9], [12, -9], [10, -2]], full ? '#7d553c' : '#3a2620'); limb([[-19, 0], [14, 0]], '#9a6a42', 3); limb([[14, 0], [26, -2]], '#9a6a42', 3); });
  /** 一捆草秆，躺着；底边中点 (x, y)。n 少一点就是一小把 */
  const straw = (x, y, k = 1, n = 13) => put(x, y, k, () => { for (let q = 0; q < n; q++) { const u = (q / Math.max(1, n - 1) - 0.5) * 2, o = RN[q + 7] * 5; limb([[-24 + o, -6 + u * 6], [0, -7 + u * 3.6], [24 + o * 0.7, -7 + u * 7]], ['#e2b95c', '#c99a3e', '#f0cf7c'][q % 3], 2); } limb([[0, -12], [-1, -2]], '#8a5a34', 3); });
  /** 草秆堆；h 1 满 → 0 只剩地上几根 */
  const strawHeap = (x, y, k = 1, h = 1) => put(x, y, k, () => { if (h > 0.03) { const t = 62 * h; poly([[-56, 0], [-44, -t * 0.55], [-18, -t * 0.96], [8, -t], [36, -t * 0.62], [56, 0]], '#d6a848'); poly([[10, 0], [8, -t], [36, -t * 0.62], [56, 0]], '#b98a34'); for (let n = 0; n < 34; n++) { const u = -46 + RN[n] * 92, w = -RN[n + 40] * t * (1 - Math.abs(u) / 62) * 0.9; limb([[u, w], [u + 9 - RN[n + 80] * 18, w - 8]], n % 2 ? '#f0cf7c' : '#e2b95c', 1.8); } } for (let n = 0; n < 12; n++) { const u = -70 + RN[n + 12] * 140; limb([[u, 3 + RN[n + 30] * 4], [u + 12, 1 + RN[n + 50] * 5]], '#e2b95c', 1.6); } });
  /** 监工手里的棍子：从手 (x, y) 伸出去，rot 往前倒多少 */
  const rod = (x, y, len = 46, rot = 0.5) => limb([[x - Math.sin(rot) * 8, y + Math.cos(rot) * 8], [x + Math.sin(rot) * len, y - Math.cos(rot) * len]], '#5a3a28', 3.6);
  /** 远处的小人。act：0 站着 1 顶着筐走 2 弯腰挖 3 蹲着捡；k 1 时约 30 高 */
  const mite = (x, y, k = 1, c = '#c2ab84', now = 0, act = 0, face = 1, skin = '#8f5c3c') => put(x, y, k, () => { const w = act === 1 ? Math.sin(now * 5 + x) * 3.4 : 0, b = act === 2 ? 0.75 + 0.35 * Math.sin(now * 2.6 + x) : act === 3 ? 1.1 : 0, h = act === 3 ? -6 : -12, tx = Math.sin(b) * 11, ty = h - Math.cos(b) * 11; limb([[0, h], [-2.6 - w, 0]], skin, 2.8); limb([[0, h], [2.6 + w, 0]], skin, 2.8); limb([[0, h], [tx, ty]], c, 6); oval(tx + Math.sin(b) * 5, ty - Math.cos(b) * 5.6, 3.3, 3.6, '#33221c'); if (act === 1) { limb([[tx, ty + 1], [tx + 5, ty - 8]], skin, 2); box(tx - 6, ty - 15, 12, 6, '#a8743f', 2); } else if (act) limb([[tx, ty + 1], [tx + 8, ty + 11]], skin, 2.2); }, 0, face);
  /** 一群在干活的小人：x0–x1 之间 n 个，脚在 y 一带；work 0 都站住不动 */
  const toilers = (x0, x1, y, n, now, { k = 1, work = 1, seed = 0, spread = 12, time = 'day' } = {}) => { for (let q = 0; q < n; q++) { const r = RN[(q * 3 + seed) % 500], act = work > 0.3 ? 1 + (q % 3) : 0, sp = act === 1 ? now * 12 * (q % 2 ? 1 : -1) : 0, x = x0 + wrapN(r * (x1 - x0) + sp, x1 - x0); mite(x, y + (q / n) * spread, k, tone(['#c2ab84', '#a08a6e', '#d2bf98', '#8d8296'][q % 4], time), work > 0.3 ? now : 0, act, q % 2 ? 1 : -1, tone('#8f5c3c', time)); } };
  /** 芦苇丛，底在 (x, y) */
  const reeds = (x, y, k = 1, now = 0, time = 'day') => put(x, y, k, () => { for (let n = 0; n < 9; n++) { const u = (n - 4) * 5, h = 44 + RN[n + 60] * 26, w = Math.sin(now * 1.1 + n + x) * 3; limb([[u, 0], [u * 1.2 + w * 0.4, -h * 0.6], [u * 1.5 + w, -h]], tone(n % 2 ? '#5d8a55' : '#48734a', time), 2.6); for (let q = -2; q <= 2; q++) limb([[u * 1.5 + w, -h], [u * 1.5 + w + q * 4, -h - 9 + Math.abs(q) * 2]], tone('#8fb068', time), 1.6); } });
  /** 芦苇扎的小船，(x, y) 是吃水线中点 */
  const skiff = (x, y, k = 1, time = 'day') => put(x, y, k, () => { poly([[-50, -20], [-34, -5], [34, -5], [52, -22], [38, 6], [-36, 6]], tone('#c9a45a', time)); for (const u of [-28, -8, 12, 30]) limb([[u, -5], [u + 1, 5]], tone('#7a5a30', time), 2); });
  /** 宫门（两座斜墙的门楼，中间开口），底边中点 (x, y)；k 1 时约 190 高 */
  const pylon = (x, y, k, now = 0, time = 'day', lit = 0) => put(x, y, k, () => {
    const c = tone('#dcb27c', time), d = tone('#b98c5a', time), blue = tone(TEAL, time), red = tone(RED, time);
    box(-34, -128, 68, 128, tone('#c99c66', time)); box(-25, -104, 50, 104, lit ? '#ffcf82' : tone('#5a3f34', time)); if (lit) glow(0, -50, 110, 0.5 * lit);
    for (const f of [-1, 1]) { poly([[f * 30, 0], [f * 36, -178], [f * 104, -178], [f * 118, 0]], c); poly([[f * 90, 0], [f * 86, -178], [f * 104, -178], [f * 118, 0]], d); poly([[f * 30, -178], [f * 24, -192], [f * 112, -192], [f * 106, -178]], c); limb([[f * 33, -176], [f * 105, -176]], blue, 5); limb([[f * 33, -168], [f * 105, -168]], red, 3); for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) box(Math.min(f * 44, f * 94) + q * 12.5 + 1, -140 + r * 40, 7, 24, 'rgba(120,70,44,.22)', 2); limb([[f * 41, 0], [f * 41, -214]], tone('#7a4a30', time), 4); banner(f * 41, -196, 26, red, now, 0.9); }
    poly([[-36, -128], [-42, -142], [42, -142], [36, -128]], c); limb([[-36, -127], [36, -127]], blue, 4);
  });
  /** 以色列人住的土屋（正面），底边中点 (x, y)，门在正中：宽 50 高 108。lit 屋里亮灯；mark 0–1 门框和门楣涂上颜色（12 章）；shut 0–1 门关上 */
  const home = (x, y, k = 1, { lit = 0, mark = 0, shut = 0, time = 'day' } = {}) => put(x, y, k, () => {
    const c = tone('#b98a5e', time), d = tone('#94694a', time), wood = tone('#7a5236', time);
    box(-84, -146, 168, 146, c); box(58, -146, 26, 146, d); box(-90, -154, 180, 12, d, 2); for (let n = 0; n < 7; n++) limb([[-74 + n * 24, -142], [-74 + n * 24, -136]], wood, 5);
    for (let n = 0; n < 16; n++) box(-78 + RN[n + 5] * 128, -130 + RN[n + 25] * 118, 15, 2, 'rgba(80,48,34,.2)', 1);
    if (lit) glow(0, -50, 120, 0.5 * lit); box(-25, -108, 50, 108, mix(tone('#33241f', time), '#f2b25e', lit)); if (lit > 0.3) box(-25, -22, 50, 22, 'rgba(120,60,30,.25)');
    if (shut > 0.02) { box(-25, -108, 50 * shut, 108, tone('#8a6040', time)); for (let n = 1; n < 4; n++) if (n / 4 < shut) limb([[-25 + n * 12.5, -106], [-25 + n * 12.5, -2]], tone('#5f3f2a', time), 1.6); }
    box(-33, -108, 8, 108, wood); box(25, -108, 8, 108, wood); box(-38, -118, 76, 11, wood, 1);
    if (mark > 0.02) { const a = '#a8322c'; box(-33, -106, 8, 92 * cl(mark * 3), a, 2); box(25, -106, 8, 88 * cl(mark * 3 - 1), a, 2); box(-37, -117, 74 * cl(mark * 3 - 2), 8, a, 2); }
    box(-70, -104, 19, 17, mix(tone('#33241f', time), '#f2b25e', lit * 0.8), 1); limb([[-73, -85], [-48, -85]], wood, 3);
  });

  // ── 整幅布景 ──
  /** 法老的大殿。lamps 火盆多亮；night 0–1 门外和高窗天黑；dark 0–1 整个殿暗下去（10 章）；throne false 不画宝座 */
  function palace(v, now, { lamps = 1, night = 0, dark = 0, throne = true } = {}) {
    wash([mix('#2a2450', '#120f28', dark), mix('#4a3866', '#1a1534', dark), mix('#6e4a70', '#221a38', dark)], -120, 220); const dm = (c) => mix(c, '#17122c', dark * 0.86);
    lens(v, 0.6, () => {
      box(-1500, 34, 3400, 8, dm(GOLD)); box(-1500, 42, 3400, 24, dm('#3b5f8c')); for (let n = -46; n < 58; n++) poly([[n * 32, 65], [n * 32 + 13, 44], [n * 32 + 26, 65]], dm(n % 2 ? '#e2b06a' : '#b8433a')); box(-1500, 66, 3400, 5, dm(GOLD)); box(-1500, 196, 3400, 200, dm('#3a2c56'));
      for (let n = -10; n < 18; n++) { const x = n * 104 + 40; box(x - 11, 92, 22, 62, dm(night > 0.5 ? '#26346a' : '#a9cfe0'), 2); limb([[x - 14, 90], [x + 14, 90]], dm('#8a5a78'), 5); }
      for (let n = -7; n < 13; n++) E.column(n * 190 + 58, 236, 330, 40, dm('#cf7350'), dm('#a4523a'));
      if (night < 0.98 && dark < 0.98) for (const x of [-290, -30, 230, 490]) poly([[x, -40], [x + 30, -40], [x + 150, 240], [x + 66, 240]], `rgba(255,226,170,${0.1 * (1 - night) * (1 - dark)})`);
    });
    lens(v, 1, () => {
      box(-1600, 226, 3600, 900, dm('#8c4f4a')); box(-1600, 226, 3600, 3, 'rgba(50,24,40,.5)'); for (let n = -14; n < 22; n++) limb([[n * 90, 229], [(n * 90 - 200) * 1.7 + 200, 340]], 'rgba(60,28,44,.28)', 1.6); for (const y of [250, 282, 322]) limb([[-1600, y], [1900, y]], 'rgba(60,28,44,.25)', 1.6);
      E.gateway(PALACE.door, 230, 92, 164, now, night > 0.5 || dark > 0.5 ? 1 : 0);
      poly([[-150, 236], [250, 236], [250, 254], [-190, 254]], dm('#b8433a')); limb([[-152, 236], [250, 236]], dm(GOLD), 1.6); limb([[-190, 254], [250, 254]], dm(GOLD), 2);
      // 台阶、华盖
      for (let n = 0; n < 3; n++) { const x = 236 + n * 15, y = 230 - n * 11; box(x, y - (n === 2 ? 0 : 1), 452 - x - n * 4, 12, dm(['#a8683f', '#c4844e', '#dca866'][n]), 1); limb([[x, y], [448 - n * 4, y]], dm(GOLD), 2); } for (let n = 0; n < 8; n++) poly([[272 + n * 21, 211], [281 + n * 21, 217], [290 + n * 21, 211]], dm(n % 2 ? TEAL : RED));
      if (throne) { for (const x of [276, 424]) { box(x - 3, 52, 6, 156, dm('#e0a040')); oval(x, 50, 6, 6, dm(GOLD)); } poly([[262, 24], [438, 24], [446, 54], [254, 54]], dm('#2f5f8f')); limb([[254, 55], [446, 55]], dm(GOLD), 4.4); for (let n = 0; n < 13; n++) poly([[256 + n * 14.6, 57], [263 + n * 14.6, 68], [270 + n * 14.6, 57]], dm(n % 2 ? GOLD : RED)); for (const f of [-1, 1]) { poly([[350, 34], [350 + f * 58, 33], [350 + f * 46, 39], [350 + f * 34, 41], [350 + f * 22, 45], [350, 46]], dm(GOLD)); limb([[350 + f * 10, 40], [350 + f * 38, 37]], dm(TEAL), 2.4); } oval(350, 39, 7, 7, dm('#e8663f')); E.chair(PALACE.seat, PALACE.dais, PALACE.sitH, 1); }
      for (const x of [222, 470]) { const y = 236; limb([[x, y - 46], [x - 9, y]], dm('#7a4a30'), 3.4); limb([[x, y - 46], [x + 9, y]], dm('#7a4a30'), 3.4); poly([[x - 15, y - 56], [x + 15, y - 56], [x + 8, y - 44], [x - 8, y - 44]], dm('#c98a3c')); if (lamps > 0.03) blaze(x, y - 55, 20, 24 * lamps, now, lamps); }
    });
  }
  /** 法老坐在宝座上（朝左）。o 照 person 的写法，能改手势；要他站起来就自己画 person('pharaoh', …) */
  const king = (o = {}) => person('pharaoh', PALACE.seat, PALACE.dais, { face: -1, sit: 1, seat: PALACE.sitH, ...o });

  /** 尼罗河边的宫门。blood 0–1 河水变红（7 章）；fish 死鱼多少条；boats 河上有没有船；lit 门里亮灯 */
  function river(v, now, { time = 'day', blood = 0, fish = 0, boats = 1, lit = 0 } = {}) {
    sky(time, v, now, { hills: null, sun: time === 'night' ? [320, 26, 13] : time === 'dawn' ? [330, 150, 20] : time === 'dusk' ? [350, 146, 20] : [330, 20, 15] });
    const w1 = mix(tone('#4f9ab0', time), tone('#a8382f', time), blood), w2 = mix(tone('#2f7595', time), tone('#7d2326', time), blood), rip = blood > 0.5 ? '236,170,140' : '232,246,246';
    lens(v, 0.4, () => { for (const [x, w, h] of [[250, 60, 48], [312, 40, 33]]) { poly([[x - w, 180], [x, 180 - h], [x + w, 180]], tone('#dcbd8e', time)); poly([[x + w * 0.16, 180], [x, 180 - h], [x + w, 180]], tone('#bd9870', time)); } box(-1500, 176, 3400, 40, tone('#c9b478', time)); for (let n = -9; n < 14; n++) palm(n * 128 + 50, 182, 0.4 + wrapN(n, 3) * 0.07, now); box(-1500, 181, 3400, 6, tone('#6f9a58', time)); });
    lens(v, 0.7, () => { box(-1500, 186, 3400, 900, w1); box(-1500, 206, 3400, 900, mix(w1, w2, 0.5)); for (let n = 0; n < 40; n++) { const x = -700 + n * 46 + Math.sin(now * 0.7 + n) * 9, y = 190 + (n % 5) * 7; limb([[x, y], [x + 16 + (n % 3) * 9, y]], `rgba(${rip},.42)`, 1.6); } if (time !== 'night' && blood < 0.5) for (let n = 0; n < 6; n++) limb([[318 - n * 4 + Math.sin(now + n) * 5, 189 + n * 6], [344 + n * 4 + Math.sin(now + n) * 5, 189 + n * 6]], 'rgba(255,240,196,.6)', 2); if (boats) skiff(250 + Math.sin(now * 0.12) * 40, 204, 0.6, time); });
    lens(v, 1, () => {
      box(290, 224, 1700, 900, w2); for (let n = 0; n < 18; n++) { const x = 300 + n * 40 + Math.sin(now * 0.8 + n * 2) * 8, y = 232 + (n % 4) * 14; limb([[x, y], [x + 24, y]], `rgba(${rip},.4)`, 2); }
      for (let n = 0; n < fish; n++) put(306 + RN[n + 3] * 420, 236 + RN[n + 23] * 50 + Math.sin(now + n) * 1.2, 0.8 + RN[n + 9] * 0.5, () => { oval(0, 0, 10, 4, '#c9c4bc'); poly([[-8, 0], [-16, -5], [-15, 5]], '#a8a29c'); oval(1, -1.4, 7, 1.6, '#efeae2'); }, (RN[n] - 0.5) * 0.7);
      for (let n = 4; n >= 0; n--) { box(-1600, 224 + n * 10, 1890 + n * 20, 200, tone('#b98c5c', time)); box(-1600, 224 + n * 10, 1890 + n * 20, 4, tone('#ecca94', time)); } box(-1600, 224, 1890, 900, tone('#d8b27e', time)); box(-1600, 224, 1890, 3, tone('#f0d3a0', time)); for (let n = -16; n < 4; n++) limb([[n * 84, 228], [(n * 84 - 200) * 1.6 + 200, 340]], 'rgba(120,76,48,.2)', 1.5); for (const y of [252, 284]) limb([[-1600, y], [286, y]], 'rgba(120,76,48,.2)', 1.5);
      pylon(RIVER.gate, 230, 0.98, now, time, lit); for (const [x, k] of [[-190, 1], [-250, 1.2], [168, 0.82]]) palm(x, 230, k, now); reeds(410, 262, 1.1, now, time); reeds(452, 268, 1.3, now, time); reeds(700, 262, 1.2, now, time);
    });
  }

  /** 砖场。straw 0–1 草秆堆有多满；work 0 大家停手 1 都在干；rows 晒着几排砖（0–4）；crowd 画不画远处的人 */
  function brickyard(v, now, { time = 'noon', straw: heap = 1, work = 1, rows = 4, crowd = 1 } = {}) {
    sky(time, v, now, { hills: null, sun: time === 'night' ? [90, 20, 13] : time === 'dusk' ? [90, 140, 20] : time === 'dawn' ? [90, 146, 20] : [90, 8, 16] });
    // 远处正在盖的仓库城：墙、斜坡、木架
    lens(v, 0.42, () => { const c = tone('#d9b07c', time), d = tone('#b88d5c', time); box(-1500, 190, 3400, 400, tone('#cfa876', time)); for (const [x, w, h] of [[-420, 180, 60], [-60, 130, 74], [120, 190, 96], [420, 170, 70], [700, 260, 56]]) { box(x, 192 - h, w, h, c); box(x + w * 0.74, 192 - h, w * 0.26, h, d); for (let r = 1; r < h / 12; r++) limb([[x, 192 - r * 12], [x + w, 192 - r * 12]], 'rgba(110,70,44,.16)', 1.2); for (let q = 0; q < w / 22 - 1; q++) if (RN[q + Math.abs(x)] > 0.4) box(x + q * 22, 186 - h, 18, 7, c); } poly([[310, 192], [146, 192], [310, 98]], d); poly([[-60, 192], [-190, 192], [-60, 120]], d); for (let n = 0; n < 4; n++) limb([[326 + n * 18, 192], [326 + n * 18, 80]], tone('#7a5236', time), 2); for (const y of [100, 132, 162]) limb([[318, y], [388, y]], tone('#7a5236', time), 2); if (crowd) for (let n = 0; n < 9; n++) { const u = work > 0.3 ? wrapN(n / 9 + now * 0.02, 1) : n / 9; mite(lerp(150, 306, u), lerp(191, 100, u), 0.42, tone('#e6d3ac', time), work > 0.3 ? now : 0, 1, 1, tone('#8f5c3c', time)); } });
    lens(v, 0.72, () => { box(-1500, 202, 3400, 900, tone('#c2915f', time)); if (crowd) toilers(-420, 820, 208, 22, now, { k: 0.8, work, time, seed: 40 }); });
    lens(v, 1, () => {
      flat(224, tone('#b57f52', time)); for (let n = 0; n < 46; n++) oval(-700 + RN[n] * 1800, 230 + RN[n + 50] * 80, 12 + RN[n + 90] * 16, 2, 'rgba(110,66,42,.18)');
      strawHeap(-70, 238, 1.15, heap);
      const px = YARD.pit; oval(px, 247, 90, 14, tone('#8a5a3c', time)); oval(px, 248, 80, 10.6, tone('#5f3c2c', time)); for (let n = 0; n < 5; n++) oval(px - 50 + n * 25, 246 + (n % 2) * 4, 13, 1.7, tone('#85593f', time)); for (let n = 0; n < 9; n++) limb([[px - 62 + n * 15, 246 + (n % 3) * 3], [px - 54 + n * 15, 245 + (n % 3) * 3]], tone('#d6a848', time), 1.4 * cl(heap + 0.1));
      for (let r = 0; r < Math.min(4, rows); r++) for (let n = 0; n < 9; n++) { const y = 232 + r * 13, x = 222 + r * 5 + n * 29, wet = tone(mix('#c99561', '#8a5c40', RN[n + r * 9] * 0.8), time); poly([[x, y], [x + 4, y - 5], [x + 25, y - 5], [x + 21, y]], mix(wet, '#ffffff', 0.14)); box(x, y, 21, 5, wet); }
    });
  }

  /** 以色列人住的地方：一条土巷。lit 屋里的灯 0–1；mark 门框上的记号 0–1；shut 门关 0–1 */
  function slavehuts(v, now, { time = 'dusk', lit = 0, mark = 0, shut = 0 } = {}) {
    sky(time, v, now, { hills: null, sun: time === 'night' ? [206, 14, 15] : time === 'dusk' ? [206, 152, 21] : time === 'dawn' ? [206, 150, 21] : [206, 10, 15] });
    lens(v, 0.4, () => { box(-1500, 188, 3400, 400, tone('#b98f63', time)); for (let n = -10; n < 16; n++) { const h = 26 + RN[n + 30] * 26, x = n * 74; box(x, 192 - h, 62, h, tone(n % 2 ? '#c29a6c' : '#ad8458', time)); box(x + 46, 192 - h, 16, h, tone('#916a48', time)); box(x + 16, 192 - 17, 9, 17, mix(tone('#4a342a', time), '#f2b25e', lit * (n % 3 ? 0.9 : 0.3))); } for (const x of [-210, -40, 176, 262, 520]) palm(x, 192, 0.6, now); });
    lens(v, 0.72, () => { box(-1500, 206, 3400, 900, tone('#a87a52', time)); for (const [x, k] of [[-330, 0.66], [-150, 0.6], [196, 0.52], [560, 0.62], [760, 0.7]]) home(x, 214, k, { lit, mark, shut, time }); });
    lens(v, 1, () => { flat(228, tone('#9c6e4a', time)); for (let n = 0; n < 40; n++) oval(-700 + RN[n + 3] * 1800, 236 + RN[n + 70] * 70, 14 + RN[n + 90] * 18, 2, 'rgba(70,40,34,.18)'); for (const x of [-270, HUTS.a, HUTS.b, 650]) home(x, 234, 1, { lit, mark, shut, time }); for (const [x, k] of [[128, 0.9], [146, 0.7], [270, 0.8]]) jar(x, 238, k, tone('#b8683c', time)); });
  }

  return { E, dim: E.dim, bowing: E.bowing, tone, mix, brick, stack, mould, straw, strawHeap, rod, mite, toilers, reeds, skiff, pylon, home, palace, king, river, brickyard, slavehuts };
}
