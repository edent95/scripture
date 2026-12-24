// 《撒母耳记上》第 6 章故事版的画面：非利士人把约柜送回以色列。
// 光：非利士人 红，五个首领 大一点的红加羽毛冠带，祭司与占卜的人 红加一根杖；以色列人 蓝白，利未人 稍大的亮白；法老 紫加冠（只在回想里）。约柜照第 1 章。
// 金肿毒画成一小块圆鼓鼓的金块；车是当时非利士人用的那种：一根轴，两个拼木板的实心轮，没有辐条。
// 后面几章共用的在这里：farm(K) 给出母牛拉的车、麦田、老鼠。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { BRICK, STONE, WOOD, philistia } from './1samuel-5.js';

const LEVITE = '236,240,250', KING = '190,166,232';
const RND = (() => { const r = seeded(1606); return Array.from({ length: 900 }, () => r()); })();

export function farm(K) {
  const { at, ell, fill, g, ink, path, ring, seg } = K;
  const P = philistia(K), { ark, box, fade, haze, ox, shape } = P;
  /** 小金块（肿毒像） */
  const lump = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -8, 26, 20, 0.8); for (const [p, q, rx, ry, c] of [[-10, -5, 6, 5, '#94702f'], [11, -4, 6.5, 5, '#94702f'], [0, -9, 12, 10, '#b48a3c'], [6, -14, 5, 4.4, '#c89c48']]) { ell(p, q, rx, ry, 0.1); fill(c); ink('255,234,176', 1, 1.3); g.beginPath(); g.arc(p - rx * 0.2, q, ry * 0.6, 3.3, 4.7); ink('255,250,226', 0.95, 1.2); } }));
  /** 老鼠，头朝右，脚在 y */
  const mouse = (x, y, k, { gold = 0, dir = 1, now = 0, run = 0 } = {}) => at(x, y - Math.abs(Math.sin(now * 9)) * 1.5 * run, 0, () => { g.scale(k * dir, k); const c = gold ? '255,234,176' : '206,196,200', f = gold ? '#b48a3c' : '#5a5260'; if (gold) haze(0, -7, 30, 20, 0.7); shape([[-14, -3], [-26, 2, -32, -5], [-37, -12, -42, -7]]); ink(c, 1, 1.5); for (const e of [-8, -3, 8, 12]) seg(e, -2, e + Math.sin(now * 14 + e) * 2.4 * run, 1.5, c, 1, 1.5); shape([[-15, -2], [-17, -13, -4, -15], [6, -16, 13, -11], [20, -8, 23, -4], [20, 0, 12, 0], [-8, 1, -15, -2]]); g.closePath(); fill(f); ink(c, 1, 1.3); ell(8, -14, 4.2, 4.6, 0.3); fill(f); ink(c, 1, 1.2); ell(16, -7.6, 1, 1); fill('#141020'); for (const e of [-1, 1]) seg(21, -4, 27, -4 + e * 2.6, c, 0.7, 0.7); });
  /** 装金器的木箱；open 盖子开多少 */
  const chest = (x, y, k, { open = 0, full = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k); if (open > 0.02) at(-17, -20, -1.9 * open, () => box(0, -5, 34, 5, '#7a5a34', WOOD, 1, 1.2)); if (full > 0) { haze(0, -20, 40, 26, full); for (let n = 0; n < 5; n++) if (n < full * 5) lump(-11 + n * 5.4, -16, 0.42); } box(-17, -20, 34, 20, '#6a4a2e', WOOD, 1, 1.4); for (const q of [-7, -13]) seg(-17, q, 17, q, '40,26,18', 0.8, 1); if (open <= 0.02) box(-18.5, -25, 37, 6, '#7a5a34', WOOD, 1, 1.3); });
  /** 拼木板的实心轮 */
  const wheel = (x, y, r, a) => at(x, y, a, () => { ell(0, 0, r, r); fill('#6a4a2e'); ink('236,190,130', 1, 2); g.save(); ell(0, 0, r - 1, r - 1); g.clip(); for (const d of [-r * 0.36, r * 0.36]) seg(d, -r, d, r, '40,26,18', 0.9, 1.6); for (const d of [-r * 0.6, r * 0.5]) { box(-r, d - 2, r * 2, 4.4, '#8a6238', '236,190,130', 0.9, 0.8); } g.restore(); ell(0, 0, r * 0.2, r * 0.2); fill('#3a281a'); ink('236,190,130', 1, 1.4); });
  /** 牛车，往右走。轮子着地的地方在 (x, y)。load 约柜放上去没有，gifts 金器箱，cows 牛套上没有 */
  const cart = (x, y, k, now, { roll = 0, load = 1, gifts = 1, cows = 1, step = 0, glow = 1, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const yoke = () => at(168, -52, 0.12, () => { g.beginPath(); g.roundRect(-5, -13, 10, 30, 4); fill('#8a6238'); ink('255,222,160', 1, 1.5); }); if (cows) ox(178, -17, 0.96, step + 1); seg(48, -34, 160, -50, '40,26,18', 1, 7); seg(48, -34, 160, -50, '206,160,104', 1, 4.4); if (load) ark(-14, -39, 0.74, now, { glow, poles: 1 }); if (gifts) chest(46, -39, 0.72);
    box(-66, -40, 134, 9, '#7a5a34', '236,190,130', 1, 1.6); for (let n = 1; n < 9; n++) seg(-66 + n * 15, -40, -66 + n * 15, -31, '40,26,18', 0.7, 1); for (const e of [-64, 64]) seg(e, -40, e, -54, '206,160,104', 1, 3); wheel(0, -25, 25, roll); if (cows) ox(134, 4, 1, step); yoke();
  }));
  /** 麦田：y0 到 y0+deep；cut(x, y) 为真的地方只剩短茬 */
  const wheat = (y0, deep, now, { n = 260, cut = null, x0 = L, x1 = R, k = 1, a = 1 } = {}) => fade(a, () => { for (let m = 0; m < n; m++) { const q = m / n, x = x0 + RND[m % 450] * (x1 - x0), y = y0 + q * deep, z = k * (0.65 + q * 0.6); if (cut?.(x, y)) { seg(x, y, x, y - 5 * z, '206,176,110', 0.8, 1.2); continue; } const w = Math.sin(now * 1.2 + x * 0.05) * 1.6 * z, h = (22 + RND[(m % 450) + 450] * 8) * z; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); ink('206,176,110', 0.85, 1.1); at(x + w, y - h, w * 0.06, () => { ell(0, -3 * z, 2.1 * z, 5.4 * z); fill('rgba(240,204,122,0.95)'); for (const e of [-1, 0, 1]) seg(e, -6 * z, e * 3.4 * z, -13 * z, '240,204,122', 0.7, 0.7); }); } });
  /** 一把镰刀：木柄、弯的青铜刃 */
  const sickle = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); g.beginPath(); g.arc(8, -9, 9, 2.6, 5.9); ink('240,190,120', 1, 2.4); seg(0, -5, -5, 4, WOOD, 1, 2.8); });
  /** 木栅栏圈 */
  const pen = (x0, x1, y, h = 24) => { for (let x = x0; x <= x1; x += 13) seg(x, y - h - (Math.abs(x) % 3), x, y + 2, '206,160,104', 1, 2.6); for (const q of [0.35, 0.75]) seg(x0 - 4, y - h * q, x1 + 4, y - h * q, '206,160,104', 1, 2.2); };
  /** 捆好的一把麦子 */
  const sheaf = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const d of [-1, -0.5, 0, 0.5, 1]) { seg(d * 3, 4, d * 13, -18, '240,204,122', 1, 1.8); ell(d * 14, -21, 2, 4.6, d * 0.5); fill('rgba(250,216,136,1)'); seg(-d * 2, 4, -d * 7, 11, '206,176,110', 1, 1.6); } seg(-4, 3, 4, 3, WOOD, 1, 2.6); });
  return { ...P, cart, chest, lump, mouse, pen, sheaf, sickle, wheat, wheel };
}

export const BEATS = [
  { at: '住了七个月', set: 'months', dur: 7.5, p: {} },
  { at: '用什么办法把它送回原处', set: 'ask', dur: 6, p: {} },
  { at: '不可空着送去', set: 'empty', dur: 6, p: {} },
  { at: '五个金肿毒，五只金老鼠', set: 'gold', dur: 7, p: {} },
  { at: '你们的地方放轻一些', set: 'lighter', dur: 6.5, p: {} },
  { at: '像埃及人和法老硬着心', set: 'egypt', dur: 7.5, p: {} },
  { at: '要造一辆新车', set: 'build', dur: 7, p: {} },
  { at: '小牛要从母牛后面带回家去', set: 'calves', dur: 7, p: {} },
  { at: '然后让车自己走', set: 'alone', dur: 6.5, p: {} },
  { at: '如果它走上通往它自己地界的路', set: 'fork', dur: 7.5, p: {} },
  { at: '把小牛关在家里', set: 'shut', dur: 6, p: {} },
  { at: '他们把约柜放在车上', set: 'load', dur: 6.5, p: {} },
  { at: '不偏左也不偏右', set: 'straight', dur: 8, p: {} },
  { at: '一直跟到伯示麦的边界', set: 'follow', dur: 7, p: {} },
  { at: '正在山谷里收割小麦', set: 'reap', dur: 7, p: {} },
  { at: '那里有一块大石头', set: 'halt', dur: 6, p: {} },
  { at: '放在那块大石头上', set: 'rock', dur: 6.5, p: {} },
  { at: '把车上的木头劈开当柴', set: 'burn', dur: 7, p: {} },
  { at: '当天就回以革伦去了', set: 'leave', dur: 6.5, p: {} },
  { at: '五座城各一个', set: 'five', dur: 6.5, p: {} },
  { at: '到没有城墙的乡村', set: 'mice', dur: 6.5, p: {} },
  { at: '它还在约书亚的田里', set: 'abel', dur: 7, p: {} },
  { at: '有人看了耶和华的约柜', set: 'look', dur: 6.5, p: {} },
  { at: '谁能站在耶和华这位圣洁的上帝面前', set: 'mourn', dur: 6.5, p: {} },
  { at: '把它接到你们那里去吧', set: 'send', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, moon, palm, path, ring, seg, sky } = K;
  const F = farm(K), { ark, box, cart, chest, curve, day, fade, fire, haze, house, land, lord, lump, mouse, olive, one, out, ox, pen, prints, quad, rings, road, say, shape, sheaf, sickle, smoke, tears, town, tufts, village, weigh, wheat, wheel } = F;
  const foe = (x, y, r = 5, a = 1, now = 0) => one(x, y, FOE, r, a, now), folk = (x, y, r = 5, a = 1, now = 0) => one(x, y, LAMP, r, a, now);
  const seer = (x, y, r, now) => { shape([[x + r * 1.7, y + r * 2], [x + r * 1.9, y - r, x + r * 1.6, y - r * 2.4]]); ink('240,196,140', 1, 2); ell(x + r * 1.6, y - r * 2.6, 3, 3); fill('rgb(240,196,140)'); foe(x, y, r, 1, now); };
  /** 田里那块大石头，上面平。底边中间在 (x, y)，顶在 y-50k */
  const slab = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-104, 0], [-108, -26, -88, -44], [-60, -55, -20, -52], [40, -56, 82, -48], [106, -30, 102, 0]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.8); for (const Q of [[[-88, -44], [-60, -36], [-20, -40], [40, -38], [82, -48]], [[-60, -36], [-66, -14], [-54, 0]], [[40, -38], [48, -18], [36, 0]], [[-20, -40], [-12, -22]]]) { path(Q); ink(STONE, 0.55, 1.1); } for (let n = 0; n < 16; n++) { const e = -84 + RND[n] * 160, q = -6 - RND[n + 20] * 26; seg(e, q, e + 7, q + 5, STONE, 0.35, 0.8); } });
  const field = (gy = 140) => { land(gy, 1); g.fillStyle = '#2c2c40'; g.fillRect(L, gy + 36, R - L, 500); };
  const five = (f) => [34, 117, 200, 283, 366].forEach(f);
  return {
    months({ now, s }) {
      const T = ramp(s, 0, 6.6) * 0.999, u = (T * 7) % 1, n7 = Math.floor(T * 7 + 0.02); sky(0.9); if (T < 0.99) moon(lerp(20, 380, u), 92 - Math.sin(Math.PI * u) * 62, Math.sin(Math.PI * u)); else moon(200, 32, 1); land(158); town(58, 186, 0.42, now, { lit: 0.4 }); town(346, 184, 0.36, now, { seed: 3, lit: 0.4 }); wheat(194, 76, now, { n: 240, cut: (x, y) => RND[Math.abs(Math.round(x * 7 + y)) % 900] < T * 0.75 }); ark(200, 246, 0.8, now, { glow: 1.1 });
      for (let n = 0; n < 7; n++) { const x = 149 + n * 17; ring(x, 122, 5.4, STONE, 0.5, 1); if (n < n7 + (T >= 0.99 ? 1 : 0)) { ell(x, 122, 4.8, 4); fill(`rgb(${GOLD})`); } } [[60, 254, 1], [120, 238, -1], [288, 240, 1], [338, 256, -1], [92, 266, 1], [306, 268, -1]].forEach(([x, y, d], n) => fade(ramp(s, n * 0.8, 1 + n * 0.8), () => mouse(x + Math.sin(now * 0.8 + n) * 9, y, 0.62, { dir: d, now, run: 1 })));
    },
    ask({ now, s }) {
      day(0.3); land(150); town(330, 172, 0.5, now); ark(200, 218, 0.72, now, { glow: 0.9 }); const t = ramp(s, 0.2, 2.6); for (let n = 0; n < 5; n++) lord(30 + (n % 3) * 34 + (n > 2 ? 16 : 0), n > 2 ? 250 : 222, 8, now); [[292, 226], [334, 238], [372, 224]].forEach(([x, y]) => seer(lerp(x + 130, x, t), y, 8.5, now)); say(98, 226, 0.02, now, FOE, t, 60, 14, 0.4);
      const k = ramp(s, 2.8, 4.6); quad([[262, 270], [272, 254], [330, 254], [340, 270]], '#4a3440', BRICK, k, 1.2); for (let n = 0; n < 6; n++) { const a = RND[n + 5] * 3, x = lerp(300, 278 + n * 9, k), y = lerp(240, 262 + (n % 2) * 4, k); fade(k, () => seg(x - Math.cos(a) * 9, y - Math.sin(a) * 4, x + Math.cos(a) * 9, y + Math.sin(a) * 4, '240,196,140', 1, 1.8)); } // 摇签
    },
    empty({ now, s }) {
      day(0.25); land(176); ark(126, 244, 1, now, { glow: 1 }); const o = ramp(s, 0.3, 1.6), f = ramp(s, 2.6, 5); at(lerp(251, 338, o), lerp(193, 246, o) - Math.sin(Math.PI * o) * 40, -1.12 * o, () => box(0, lerp(0, -9, o), 74, 9, '#7a5a34', WOOD, 1, 1.5)); // 盖子是一块平板，拿下来靠在箱边
      if (o > 0.4) { quad([[251, 202], [258, 192], [318, 192], [325, 202]], '#0a0f1e', WOOD, 1, 1.4); for (let n = 0; n < 5; n++) { const t = cl(f * 5 - n); fade(t, () => lump(264 + n * 12, lerp(120, 206, t), 0.62)); } } box(251, 202, 74, 44, '#6a4a2e', WOOD, 1, 1.8); for (const q of [217, 232]) seg(251, q, 325, q, '40,26,18', 0.9, 1.4); [[196, 262], [222, 270], [306, 266], [340, 270]].forEach(([x, y]) => foe(x, y, 5.4, 1, now));
    },
    gold({ now, s }) {
      sky(0.6); land(96, 0.6); five((x, n) => { town(x, 122, 0.2, now, { seed: n }); const a = ramp(s, 0.3 + n * 0.8, 1.5 + n * 0.8); for (let m = 0; m < 8; m++) if (m / 8 < a) { ell(lerp(x, 76 + n * 62, m / 8), lerp(132, 176, m / 8), 1.5, 1.5); fill(`rgba(${GOLD},0.7)`); } }); quad([[8, 268], [48, 178], [352, 178], [392, 268]], '#6e3a34', '226,150,120', 1, 1.6); for (let n = 0; n < 5; n++) { const a = ramp(s, 0.8 + n * 0.8, 1.9 + n * 0.8); fade(a, () => { lump(76 + n * 62, lerp(180, 214, a), 1.15); mouse(80 + n * 62, lerp(214, 254, a), 1, { gold: 1 }); }); }
    },
    lighter({ now, s }) {
      const t = ramp(s, 0.8, 5); day(0.15 + 0.35 * t); land(210); for (let n = 0; n < 60; n++) { const r = n % 5, y = lerp(66 + r * 22, -40 + r * 12, t) + (RND[n + 20] - 0.5) * 22, z = 1 - t; ell(36 + RND[n + 90] * 328, y + Math.sin(now * 0.8 + n) * 2, 1.3, lerp(1.3, 5, z)); fill(`rgba(${n % 3 ? GOLD : '255,240,204'},${lerp(0.95, 0.35, t)})`); } haze(200, lerp(120, -20, t), 220, 80, 0.7); town(200, 236, 0.95, now, { lit: 0.25 + 0.6 * t, squash: 1 - t, gate: 0.4 + 0.6 * t }); for (let n = 0; n < 12; n++) foe(66 + n * 25 + RND[n] * 10, 248 + (n % 2) * 8, lerp(3.8, 5, t), lerp(0.45, 1, t), now); for (let n = 0; n < 3; n++) mouse(lerp(90 + n * 90, 470 + n * 70, t), 268, 0.55, { now, run: 1 });
    },
    egypt({ now, s }) {
      sky(0.7); dawn(0.45); land(176, 0.4); const o = ramp(s, 3.6, 5), go = ramp(s, 4, 7.2); for (const [x, y, h] of [[-120, 200, 56], [30, 204, 50], [388, 196, 44], [470, 206, 60]]) palm(x, y, h, 0.8); // 埃及的门楼：两座下宽上窄的墙，中间一道门
      for (const e of [-1, 1]) { quad([[170 + e * 22, 212], [170 + e * 22, 84], [170 + e * 84, 84], [170 + e * 100, 212]], '#5a4a44', '240,206,150', 1, 1.6); quad([[170 + e * 18, 84], [170 + e * 16, 74], [170 + e * 92, 74], [170 + e * 86, 84]], '#7a6450', '240,206,150', 1, 1.4); for (let n = 1; n < 7; n++) seg(170 + e * 22, 84 + n * 18, 170 + e * (84 + n * 2.2), 84 + n * 18, '240,206,150', 0.25, 0.8); } box(148, 112, 44, 12, '#7a6450', '240,206,150', 1, 1.4); box(150, 124, 40, 88, '#0a0f1e'); g.globalAlpha = o; box(150, 124, 40, 88, 'rgba(255,214,140,0.95)'); g.globalAlpha = 1; for (const e of [-1, 1]) { const w = lerp(20, 4, o); box(e < 0 ? 150 : 190 - w, 124, w, 88, '#6a4a2e', WOOD, 1, 1.4); }
      one(170, 54, KING, 9, 1, now); shape([[162, 47], [159, 30, 166, 22], [170, 16, 174, 22], [181, 30, 178, 47]]); g.closePath(); fill('#d8d2c4'); ink('255,246,220', 1, 1.4); shape([[161, 47], [159, 40, 164, 36]]); ink(GOLD, 1, 2.2); // 埃及王的高白冠
      ring(170, 54, 15, '200,196,210', 1 - o * 0.8, 3); ring(170, 54, 20, '200,196,210', 0.6 * (1 - o), 1.6); if (s < 5) weigh(170, 20, 150, now * 1.8, ramp(s, 0.4, 1.6) * (1 - o));
      for (let n = 0; n < 24; n++) { const u = cl(go * 1.4 - n * 0.015), a = RND[n], b = RND[n + 40]; folk(lerp(170 + (a - 0.5) * 24, 226 + a * 190, u), lerp(204, 228 + b * 38, u), 4.6, u * 3, now); }
    },
    build({ now, s }) {
      day(0.4); land(170); tufts(196, 70, now, 50); const a = ramp(s, 0.2, 1.8), b = ramp(s, 1.4, 3), c = ramp(s, 3, 5.6); at(96, 252, 0, () => { fade(a, () => { box(-70, lerp(-120, -46, a), 140, 10, '#8a6238', '255,214,150', 1, 1.8); for (let n = 1; n < 9; n++) seg(-70 + n * 15.6, lerp(-120, -46, a), -70 + n * 15.6, lerp(-120, -46, a) + 10, '40,26,18', 0.7, 1); }); fade(ramp(s, 2.2, 3.2), () => seg(66, -40, 128, -50, '206,160,104', 1, 5)); fade(b, () => wheel(lerp(-90, 0, b), -29, 29, lerp(-3, 0, b))); });
      const x = lerp(520, 262, c); ox(x, 222, 0.9, now * 3 * (1 - c)); ox(x + 66, 252, 1, now * 3 * (1 - c)); ox(x + 6, 262, 0.44, now * 4 * (1 - c)); ox(x + 112, 270, 0.46, now * 4 * (1 - c)); [[22, 214], [150, 214], [180, 230]].forEach(([p, q]) => foe(p, q, 6, 1, now)); at(38, 210, Math.sin(now * 5) * 0.3 * (1 - c), () => { seg(0, 0, 14, -18, WOOD, 1, 2.6); ell(16, -22, 8, 5, 0.5); fill('#7a7484'); ink(STONE, 1, 1.2); });
    },
    calves({ now, s }) {
      day(0.4); land(164); house(56, 206, 0.9, now, { stair: 0 }); pen(-20, 118, 246, 24); const t = ramp(s, 0.4, 6); tufts(200, 66, now, 40); ox(318, 222, 0.95, 0); ox(352, 258, 1, 0); for (let n = 0; n < 2; n++) at(lerp(268, 118 + n * 48, t) + n * 6, 262 + n * 8, 0, () => { g.scale(-1, 1); ox(0, 0, 0.5, now * 6); }); foe(lerp(222, 66, t), 256, 6.5, 1, now); seg(lerp(222, 66, t) + 7, 254, lerp(240, 88, t), 246, '240,216,170', 0.9, 1.4); foe(lerp(312, 204, t), 262, 6.5, 1, now); for (const [x, y] of [[372, 166], [410, 200]]) say(x, y, Math.PI, now, LAMP, 0.9, 40, 12, 0.45);
    },
    alone({ now, s }) {
      day(0.45); land(170); road((t) => [lerp(-60, 460, t), 252], 34, 34); tufts(196, 40, now, 40); const t = ramp(s, 0.8, 6.4), cx = lerp(76, 210, t); for (let n = 0; n < 7; n++) foe(18 + n * 25, 184 + (n % 2) * 9, 5.6, 1, now); prints((q) => [lerp(-60, cx - 66, q), 262], 1, GOLD, 1, 0.09); cart(cx, 254, 0.8, now, { roll: t * 6.7, step: now * 4 * (t < 0.99) });
    },
    fork({ now, s }) {
      day(0.4); land(134, 1.2); const A = curve([170, 252], [196, 206], [270, 196], [352, 142]), B = curve([170, 252], [130, 206], [90, 196], [58, 182]); road(A, 30, 9); road(B, 30, 12); village(356, 142, 0.36, 0.95, now, 2); haze(356, 118, 90, 60, 1); house(44, 184, 0.62, now, { stair: 0 }); pen(74, 120, 192, 13); ox(94, 194, 0.24, 0); ox(108, 195, 0.24, 0);
      const t = ramp(s, 0.8, 3.4), k = ramp(s, 3.6, 6.4); for (let q = 0.2; q < 1; q += 0.075) { if (q < t) { const [x, y] = A(q); ell(x, y, 3.8 * (1 - q * 0.5), 2.3 * (1 - q * 0.5)); fill(`rgb(${GOLD})`); } if (q < k) { const [x, y] = B(q); ell(x, y, 3.8 * (1 - q * 0.4), 2.3 * (1 - q * 0.4)); fill(`rgba(${FOE},1)`); } } cart(118, 266, 0.58, now, {}); for (let n = 0; n < 5; n++) lord(262 + n * 27, 246 + (n % 2) * 10, 7, now);
    },
    shut({ now, s }) {
      day(0.45); land(160); house(92, 208, 1.2, now, { stair: 1, lit: 0.5 }); const t = ramp(s, 0.4, 3); ox(66, 246, 0.56, 0); ox(124, 250, 0.56, 0); pen(20, 163, 258, 30); // 栅栏门合上
      const gx = lerp(196, 176, t), gy = lerp(14, 0, t); seg(168, 222, 168, 262, '255,214,150', 1, 4); for (const q of [234, 250]) seg(168, q, gx + 18, q + gy, '206,160,104', 1, 3); seg(gx + 18, 226 + gy, gx + 18, 260 + gy, '206,160,104', 1, 3.4); foe(gx + 32, 250 + gy * 0.6, 6.5, 1, now); say(104, 216, 0, now, LAMP, 0.9, 40, 14, 0.4); cart(268, 238, 0.6, now, { load: 0, gifts: 0 });
    },
    load({ now, s }) {
      day(0.4); land(166); const t = ramp(s, 0.5, 3), k = ramp(s, 3, 5.2); cart(150, 262, 1.02, now, { load: 0, gifts: 0 }); const ay = lerp(168, 222, t) - Math.sin(Math.PI * t) * 26, ax = lerp(40, 132, t); ark(ax, ay, 0.76, now, { glow: 1 }); for (const e of [-1, 1]) for (const d of [0, 1]) foe(ax + e * (62 + d * 10), ay - 6 + d * 8, 5.6, 1 - ramp(s, 3, 3.8), now); const cx = lerp(300, 200, k), cy = lerp(150, 222, k) - Math.sin(Math.PI * k) * 20; fade(ramp(s, 2.4, 3.2), () => { chest(cx, cy, 0.78); haze(cx, cy - 8, 30, 22, 0.8); foe(cx + 22, cy - 8, 5.6, 1 - ramp(s, 5.2, 6), now); }); box(83, 221, 137, 9.4, '#7a5a34', '236,190,130', 1, 1.6);
    },
    straight({ now, s }) {
      day(0.5); const go = Math.min(s, 8) * 34; land(150); for (let n = -3; n < 9; n++) { const x = (((n * 130 - go * 0.5) % 1000) + 1000) % 1000 - 300; olive(x, 186 + RND[n + 9] * 8, 0.6, now); } road((t) => [lerp(L, R, t), 246], 38, 38); // 两边岔出去的小路，它都不走
      for (let n = 0; n < 6; n++) { const x = (((n * 240 - go) % 1200) + 1200) % 1200 - 380; quad(n % 2 ? [[x, 232], [x + 26, 232], [x + 62, 190], [x + 48, 190]] : [[x, 261], [x + 30, 261], [x + 8, 300], [x - 40, 300]], 'rgba(78,72,88,0.85)', GOLD, 0.45, 0.9); } prints((q) => [lerp(L, 70, q), 254], 1, GOLD, 1.2, 0.035); cart(118, 254, 0.9, now, { roll: go / 24, step: now * 5 }); say(312, 200, -0.15, now, LAMP, 0.95, 56, 14, 0.4);
    },
    follow({ now, s }) {
      day(0.5); land(150, 1.2); road((t) => [lerp(-60, 470, t), lerp(262, 176, t)], 44, 14); village(384, 162, 0.42, 0.9, now, 5); haze(384, 134, 100, 60, 0.7); const t = ramp(s, 0.2, 5.6); for (const y of [196, 256]) { const x = 206; if (y > 200) cart(lerp(150, 262, t), lerp(230, 218, t), lerp(0.62, 0.44, t), now, { roll: t * 9, step: now * 5 * (t < 0.99) }); for (const [a, b, q] of [[-10, 0, 9], [10, 0, 9], [0, 1, 9], [-5, -9, 8], [6, -9, 7], [0, -16, 6]]) { ell(x + a, y + b, q, q * 0.62); fill(a > 0 ? '#46506c' : '#59607c'); ink(STONE, 1, 1.2); } } for (let n = 0; n < 5; n++) { const x = lerp(-40 - n * 34, 176 - n * 35, t), y = lerp(262, 222, (x + 60) / 530) + 6; lord(x, y, 7.6, now); for (const d of [-14, -24]) { ell(x + d, y + 11, 2.4, 1.4); fill(`rgba(${FOE},0.75)`); } }
    },
    reap({ now, s }) {
      day(0.6); land(128, 1.3); g.fillStyle = '#3a3440'; g.fillRect(L, 172, R - L, 500); const c = 96 + 18 * ramp(s, 0, 6), t = ramp(s, 1.2, 5), k = ramp(s, 3.2, 5); road((q) => [lerp(-60, 470, q), lerp(176, 168, q)], 10, 10); cart(lerp(-30, 96, t), 178, 0.42, now, { roll: t * 9, step: now * 5, glow: 1.5 }); haze(lerp(-30, 90, t), 152, 60, 44, k); wheat(200, 72, now, { n: 330, cut: (x, y) => x > c && x < c + 200 - (y - 190) }); for (const [x, y] of [[238, 214], [300, 226], [180, 244], [262, 262]]) sheaf(x, y);
      [[132, 232], [164, 214], [214, 240], [276, 234], [326, 248], [350, 214]].forEach(([x, y], n) => { const up = k * Math.abs(Math.sin(now * 3 + n)) * 7; folk(x, y - 8 - up, lerp(6, 7.6, k), 1, now); sickle(x + 9, y - 2 - up * 0.5, 1, Math.sin(now * 4 + n) * 0.6 * (1 - k)); if (k > 0.05) rings(x, y - 8 - up, k * 0.9, GOLD, 1, 12, now); });
    },
    halt({ now, s }) {
      day(0.6); field(); wheat(196, 40, now, { n: 130 }); slab(302, 244, 0.86); const t = ramp(s, 0, 3.8); cart(lerp(-150, 62, t), 266, 0.7, now, { roll: t * 11, step: now * 5 * (t < 0.98) }); wheat(272, 26, now, { n: 60 }); [[240, 184], [272, 178], [330, 180], [372, 186]].forEach(([x, y], d) => folk(x, y, 6, ramp(s, 1.5 + d * 0.5, 2.5 + d * 0.5), now)); haze(302, 200, 120, 60, 0.7 * ramp(s, 3.6, 5));
    },
    rock({ now, s }) {
      day(0.6); field(); wheat(192, 40, now, { n: 160 }); cart(36, 262, 0.56, now, { load: 0, gifts: 0, cows: 0 }); slab(236, 266, 1.2); const t = ramp(s, 0.4, 3.4), k = ramp(s, 3, 5), ax = lerp(60, 214, t), ay = lerp(232, 206, t) - Math.sin(Math.PI * t) * 34; for (const e of [-1, 1]) one(ax + e * 66, ay - 12, LEVITE, 7, 1 - ramp(s, 3.6, 4.4), now); ark(ax, ay, 0.78, now, { glow: 1.3 }); const cx = lerp(70, 306, k), cy = lerp(226, 206, k) - Math.sin(Math.PI * k) * 30; fade(ramp(s, 2.6, 3.2), () => { chest(cx, cy, 0.9); one(cx + 26, cy - 8, LEVITE, 7, 1 - ramp(s, 5, 5.8), now); }); fade(ramp(s, 4.2, 5.8), () => { for (const [x, y] of [[96, 268], [130, 274], [348, 272], [376, 262]]) one(x, y - 4, LEVITE, 7, 1, now); });
    },
    burn({ now, s }) {
      day(0.55); field(); wheat(190, 30, now, { n: 120 }); slab(318, 250, 0.72); ark(302, 214, 0.5, now, { glow: 1.2 }); chest(352, 214, 0.55); const t = ramp(s, 0.6, 2.6), f = ramp(s, 3, 4.6); smoke(120, 200, 230, now, f, 1.4); // 车拆开，木头一根根落到柴堆上
      if (t < 1) fade(1 - t, () => cart(110, 262, 0.62, now, { load: 0, gifts: 0, cows: 0 })); for (let n = 0; n < 9; n++) { const r = Math.floor(n / 3), x = lerp(60 + n * 14, 88 + (n % 3) * 30 + r * 3, t), y = lerp(214 - (n % 3) * 12, 258 - r * 11, t) - Math.sin(Math.PI * t) * 30; at(x, y, lerp(n * 0.7, r % 2 ? 0.05 : -0.05, t), () => fade(t * 2, () => { g.beginPath(); g.roundRect(-20, -5, 46, 9, 2); fill('#7a5a34'); ink('236,190,130', 1, 1.3); })); } fade(t, () => at(48, 262, -0.5, () => { g.beginPath(); g.arc(0, 0, 22, Math.PI, TAU); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.6); seg(-8, 0, -8, -20, '40,26,18', 0.9, 1.4); seg(8, 0, 8, -20, '40,26,18', 0.9, 1.4); })); fade(1 - f, () => { ox(204, 256, 0.62, 0); ox(236, 262, 0.62, 0); }); fire(120, 232, 2.1, now, f); if (f > 0) for (const e of [104, 136]) { shape([[e, 206], [e - 5, 190, e + 5, 184]]); ink(GOLD, f, 3); } // 两头牛的角还在火里看得见
      for (const [x, y] of [[34, 226], [196, 236], [214, 262], [250, 268], [12, 252]]) folk(x, y, 6.4, 1, now);
    },
    leave({ now, s }) {
      const t = ramp(s, 1.2, 6); day(0.75 - 0.35 * t); field(130); wheat(182, 34, now, { n: 150, x0: 220 }); slab(330, 212, 0.5); ark(330, 187, 0.36, now, { glow: 1.6 }); smoke(262, 196, 150, now, 1, 0.8); fire(262, 204, 0.7, now); for (const [x, y] of [[236, 212], [282, 214], [380, 212], [296, 218]]) folk(x, y, 3.8, 1, now); const RR = (q) => [lerp(230, -60, q), lerp(236, 262, q)]; road((q) => [lerp(-60, 460, q), lerp(262, 214, q)], 32, 16); town(6, 186, 0.4, now, { seed: 6 }); for (let n = 0; n < 5; n++) { const [x, y] = RR(lerp(0.02 + n * 0.12, 0.24 + n * 0.135, t)); lord(x, y - 6, 7.8, now); if (t > 0.05) for (const d of [16, 26]) { ell(x + d, y + 6, 2.4, 1.4); fill(`rgba(${FOE},0.8)`); } }
    },
    five({ now, s }) {
      sky(0.8); land(120); five((x, n) => { const t = ramp(s, 0.3 + n * 0.8, 1.8 + n * 0.8), y = n % 2 ? 142 : 178; town(x, y, 0.23, now, { seed: n * 3, lit: 0.3 + 0.6 * t }); quad([[x - 30, y + 62], [x - 22, y + 44], [x + 22, y + 44], [x + 30, y + 62]], '#6e3a34', '226,150,120', 0.4 + 0.6 * t, 1.2); lump(x, lerp(y + 6, y + 57, t), 1.35, t); });
    },
    mice({ now, s }) {
      day(0.35); land(170); town(110, 214, 0.62, now, { seed: 3 }); for (const [x, y, k] of [[250, 204, 0.4], [306, 196, 0.36], [360, 208, 0.42], [276, 244, 0.44], [350, 250, 0.44]]) house(x, y, k, now, { stair: 0, c: '#43303c' }); [[48, 240], [106, 246], [164, 240], [252, 217], [310, 208], [364, 221], [280, 258], [354, 264]].forEach(([x, y], n) => { const t = ramp(s, 0.3 + n * 0.55, 1.3 + n * 0.55); fade(t, () => mouse(x + 4 - 30 * (1 - t), y, 0.85, { gold: 1 })); });
    },
    abel({ now, s }) {
      const u = ramp(s, 0.3, 6.6), f = (u * 3) % 1, d = 0.5 - 0.5 * Math.cos(u * TAU * 3), bare = () => u < 1 && f < 0.35; day(0.65 - 0.5 * d * (u < 1)); field(); wheat(198, 36, now, { n: 150, cut: bare }); slab(200, 256, 1.15); fade(1 - ramp(s, 0.2, 1.8), () => ark(200, 199, 0.7, now)); haze(200, 200, 140, 60, 0.7); fade(ramp(s, 1.4, 5), () => { for (let n = 0; n < 9; n++) { const x = 92 + n * 27, y = 253 - (n % 2) * 3; for (const e of [-1, 0, 1]) seg(x, y, x + e * 5 + Math.sin(now + n), y - 12, '150,206,186', 0.95, 1.2); } for (const [x, y] of [[150, 214], [240, 222], [196, 238]]) { ell(x, y, 12, 4.6); fill('rgba(120,150,120,0.55)'); } }); wheat(274, 22, now, { n: 60, cut: bare });
    },
    look({ now, s }) {
      sky(0.6); land(150); slab(200, 262, 1.2); const b = ramp(s, 2.4, 3.2) * (1 - 0.45 * ramp(s, 3.4, 5.6)); ark(200, 202, 0.95, now, { glow: 1 + b }); haze(200, 150, 260, 170, 1.6 * b, '255,240,206'); [[92, 190], [114, 212], [286, 212], [308, 190], [330, 214], [70, 214]].forEach(([x, y], n) => { const t = ramp(s, 0.2, 2), X = lerp(x + (x < 200 ? -70 : 70), x, t), d = ramp(s, 2.9 + n * 0.25, 3.9 + n * 0.25); for (let m = 1; m < 4; m++) { ell(X + (x < 200 ? -11 : 11) * m, y + 10, 2.4, 1.4); fill(`rgba(${LAMP},0.6)`); } folk(X, y, 7, 1 - d, now); if (d > 0) out(X, y + 4 * d, 7, d, LAMP); });
    },
    mourn({ now, s }) {
      sky(0.7); land(150); const t = ramp(s, 0.3, 3); slab(200, 214, 0.72); ark(200, 178, 0.6, now, { glow: 1.6 }); haze(200, 150, 170, 110, 1); for (const [x, y] of [[92, 210], [112, 222], [288, 222], [308, 210]]) out(x, y, 5.4, 1, LAMP); for (let n = 0; n < 11; n++) { const a = Math.PI * (0.06 + (n / 10) * 0.88), x = 200 + Math.cos(a) * lerp(130, 176, t), y = 214 + Math.sin(a) * lerp(22, 38, t) + (n % 2) * 7; folk(x, y, 6.6, lerp(0.9, 0.55, t), now); if (n % 3 === 1) tears(x, y, y + 28, now + n, t); }
    },
    send({ now, s }) {
      day(0.45); land(170, 1.2); village(324, 172, 0.68, 0.85, now, 6); const RR = curve([40, 256], [150, 262], [190, 214], [300, 178]); road(RR, 28, 9); tufts(200, 66, now, 50); slab(46, 232, 0.5); ark(46, 207, 0.4, now, { glow: 1.5 }); const t = lerp(0.12, 0.86, ramp(s, 0.2, 5.4)); prints(RR, t, LAMP, 1, 0.045, 0.08); for (let n = 0; n < 2; n++) { const [x, y] = RR(t - n * 0.07); folk(x, y - 6, lerp(7, 5, t), 1, now); } const k = ramp(s, 5, 6.4); { const [x, y] = RR(t); say(x, y - 6, -0.6, now, LAMP, k, 40, 10, 0.5); } for (const [x, y] of [[110, 226], [126, 238], [90, 250]]) folk(x, y, 5, 0.9, now); haze(324, 130, 110, 60, 0.7 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
