// 《哥林多前书》第 14 章的画面：聚会里怎么说话，别人才听得懂。没有情节，只画保罗举的东西：笛子、琴、号角、门口进来的外人、一个一个轮流说。
// 光色照第 12、13 章：保罗 橙，众人 蓝白，上帝 只有金光。方言 = 五颜六色的波浪线，听得懂的话 = 金线；听不懂的人是暗的，听懂了才亮。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, FAIR, GREEN, PAUL, RED, VOICES, crowd, tools } from './1corinthians-12.js';

export const BEATS = [
  { at: '你们要追求爱', set: 'chase', dur: 6.5, p: {} },
  { at: '不是对人说，而是对上帝说', set: 'talk', dur: 6.5, p: {} },
  { at: '却是对人说', set: 'talk', dur: 6.5, p: { down: 1 } },
  { at: '说方言的造就自己', set: 'build', dur: 7.5, p: {} },
  { at: '除非说方言的人把话翻译出来', set: 'greater', dur: 7, p: {} },
  { at: '有什么益处呢', set: 'gain', dur: 6.5, p: {} },
  { at: '就连笛子或琴', set: 'music', dur: 6.5, p: {} },
  { at: '号角吹出的声音', set: 'horn', dur: 7, p: {} },
  { at: '对着空气说话', set: 'air', dur: 6.5, p: {} },
  { at: '我就是个外国人', set: 'foreign', dur: 6.5, p: {} },
  { at: '力求多得', set: 'wall', dur: 7, p: {} },
  { at: '我的理智却没有结果', set: 'tree', dur: 6, p: {} },
  { at: '也要用理智歌唱', set: 'tree', dur: 7, p: { fruit: 1 } },
  { at: '坐在外行人位子上', set: 'seat', dur: 6.5, p: {} },
  { at: '说五句话', set: 'five', dur: 7.5, p: {} },
  { at: '不要作小孩子', set: 'grow', dur: 7, p: {} },
  { at: '借着外人的嘴唇', set: 'lips', dur: 7, p: {} },
  { at: '方言不是给信的人作记号', set: 'signs', dur: 6.5, p: {} },
  { at: '你们疯了吗', set: 'room', dur: 7, p: {} },
  { at: '心里隐藏的事显露出来', set: 'heart', dur: 7.5, p: {} },
  { at: '脸伏在地', set: 'bow', dur: 6.5, p: {} },
  { at: '各人或有诗歌', set: 'bring', dur: 7.5, p: {} },
  { at: '至多三个人', set: 'turns', dur: 8, p: {} },
  { at: '只对自己和上帝说', set: 'quiet', dur: 6, p: {} },
  { at: '一个一个地说预言', set: 'pass', dur: 8, p: {} },
  { at: '不是混乱的上帝', set: 'calm', dur: 7.5, p: {} },
  { at: '妇女在教会里要闭口', set: 'two', dur: 7, p: {} },
  { at: '从你们那里出来的吗', set: 'towns', dur: 7, p: {} },
  { at: '我写给你们的是出于主的', set: 'mine', dur: 6.5, p: {} },
  { at: '按着次序', set: 'order', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
Object.assign(START, { talk: { down: 0 }, tree: { fruit: 0 } });

const FOLK = crowd(47, 26, 170), ROOM = crowd(83, 11, 0, 240, 264, 44, 356);
const SCRIB = (() => { const q = seeded(91); return Array.from({ length: 150 }, () => [q(), q(), 5 + q() * 9, Math.floor(q() * 6), q() * 9]); })();

const sets = (K) => {
  const { g, at, ell, fill, jar, light, palm, path, ring, seg, shout, sky, ink } = K, V = tools(K);
  const { haze, ground, land, fade, one, glow, rays, flame, lamp, basket, scroll, strand, thread, stone, column, hall } = V;
  const wide = (a = 0.5) => FOLK.forEach(([x, y]) => one(x, y, 4, LAMP, a));
  /** 一束方言：五颜六色缠在一起 */
  const babble = (ax, ay, bx, by, k, now, a = 0.95, spread = 16, n = 5) => VOICES.slice(0, n).forEach((c, m) => strand(ax, ay, bx + (m - (n - 1) / 2) * spread * 2, by + ((m * 7) % 5) * 6, k, now * (1 + m * 0.15), c, a, 4 + ((m * 3) % 4) * 1.5, 0.1 + ((m * 2) % 5) * 0.055, 1.7));
  const lyre = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-17, 0); g.bezierCurveTo(-34, -30, -20, -48, -26, -70); ink(CLAY, 1, 4.4); g.beginPath(); g.moveTo(17, 0); g.bezierCurveTo(34, -30, 20, -48, 26, -70); ink(CLAY, 1, 4.4); seg(-31, -66, 31, -66, CLAY, 1, 3.6); g.beginPath(); g.moveTo(-23, -14); g.quadraticCurveTo(-24, 12, 0, 13); g.quadraticCurveTo(24, 12, 23, -14); g.quadraticCurveTo(0, -20, -23, -14); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.6); seg(-12, -3, 12, -3, CLAY, 0.9, 1.6); for (let n = -3; n <= 3; n++) seg(n * 3.4, -3, n * 4, -66, FAIR, 0.95, 0.9); });
  const flute = (x, y, z, r) => at(x, y, r, () => { g.scale(z, z); g.beginPath(); g.roundRect(0, -4, 96, 8, 3); fill('#5b4334'); ink(CLAY, 1, 1.5); seg(8, -4, 8, 4, CLAY, 1, 1.4); for (let n = 0; n < 6; n++) { ell(28 + n * 10, 0, 1.9, 1.9); fill('#060a16'); } });
  const tent = (x, y, w, h) => { path([[x - w / 2, y], [x, y - h], [x + w / 2, y]]); g.closePath(); fill('#26304f'); ink(PALE, 0.95, 1.4); path([[x - w * 0.1, y], [x, y - h * 0.62], [x + w * 0.1, y]]); g.closePath(); fill('#0b1124'); ink(PALE, 0.7, 1); for (const e of [-1, 1]) { seg(x, y - h, x + e * w * 0.62, y + 3, PALE, 0.5, 0.7); seg(x + e * w * 0.15, y - h * 0.7, x + e * w * 0.3, y - 2, PALE, 0.35, 0.7); } };
  const house = (x, y, w, h, on = 1) => { g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill('#1c2744'); ink(PALE, 0.8, 1.1); seg(x - w / 2 - 2, y - h, x + w / 2 + 2, y - h, PALE, 0.9, 2); g.beginPath(); g.rect(x - w * 0.12, y - h * 0.5, w * 0.24, h * 0.5); fill(`rgba(${GOLD},${0.15 + 0.7 * on})`); g.beginPath(); g.rect(x + w * 0.22, y - h * 0.74, w * 0.12, h * 0.16); fill(`rgba(${GOLD},${0.15 + 0.7 * on})`); };
  const seatRow = (n, y, w, a = () => 0.9, r = 5.5) => { for (let m = 0; m < n; m++) one(200 + (m - (n - 1) / 2) * w, y + ((m * 7) % 3 - 1) * 4, r, LAMP, a(m)); };
  /** 砌起来的石块：从下往上，k 砌到第几成 */
  const bricks = (x, y, cols, rows, k, w = 15, h = 9, c = CLAY) => { const N = cols * rows; for (let n = 0; n < N; n++) { const q = cl(k * N - n); if (q <= 0) continue; const r = Math.floor(n / cols), m = n % cols, px = x + (m - cols / 2) * w + (r % 2 ? w / 2 : 0), py = y - (r + 1) * h - (1 - q) * 18; g.globalAlpha = q; g.beginPath(); g.rect(px, py, w - 1.4, h - 1.4); fill('#3a3046'); ink(c, 0.95, 1.1); g.globalAlpha = 1; } };

  /** 听得懂的话：一颗颗光点画着弧线飞到听的人那里（一束弯线从光底下长出来会看成腿） */
  const say = (ax, ay, bx, by, lift, now, a, c = GOLD, n = 9) => { for (let m = 0; m < n; m++) { const t = (now * 0.18 + m / n) % 1; if (t > a) continue; ell(lerp(ax, bx, t), lerp(ay, by, t) - Math.sin(Math.PI * t) * lift, 1.9, 1.9); fill(`rgba(${c},${0.55 + 0.45 * Math.sin(Math.PI * t)})`); } };

  /** 话：一串小光点从说的人那里抛过去，落到听的人身上；h 抛多高，k 传到几成 */
  const drift = (ax, ay, bx, by, h, k, now, sd = 0) => { if (k <= 0.01) return; for (let n = 0; n < 9; n++) { const t = (((now * 0.22 + n / 9 + sd * 0.137) % 1) + 1) % 1; if (t > k) continue; ell(lerp(ax, bx, t) + Math.sin(n * 2.4) * 2, lerp(ay, by, t) - 4 * h * t * (1 - t), 1.9, 1.9); fill(`rgba(${GOLD},${0.95 * k * Math.min(1, t * 6, (1 - t) * 6)})`); } };
  return {
    chase({ s, now }) {
      const H = 210; land(H, 1); const k = ease(s / 6.5), gx = lerp(214, 312, k);
      g.beginPath(); g.moveTo(L, H + 40); g.quadraticCurveTo(180, H + 52, R, H + 18); ink(PALE, 0.5, 1); g.beginPath(); g.moveTo(L, H + 14); g.quadraticCurveTo(180, H + 24, R, H - 2); ink(PALE, 0.5, 1);
      glow(gx, 186, 13, now); rays(gx, 186, 21, 34, 0.7, now, 16);
      for (let n = 0; n < 9; n++) { const x = lerp(-70 + n * 22, 74 + n * 22, k) - (n % 3) * 7, y = 226 + (n * 5) % 17; for (let m = 1; m < 6; m++) { ell(x - m * 9, y + 5, 2.2, 1); fill(`rgba(${LAMP},${0.6 - m * 0.1})`); } one(x, y - Math.abs(Math.sin(now * 4 + n)) * 4, 5.5, LAMP); }
    },
    talk({ s, now, p, B }) {
      const H = 218; hall(H); const d = B.p.down ? ramp(p.down, 0, 0.5) : 0, k = B.p.down ? 1 : ramp(s, 0.4, 2.8); glow(200, 46, 12, now, 1); rays(200, 46, 20, 32, 0.7, now, 16);
      fade(1 - d, () => babble(200, 158, 200, 62, k, now, 1, 9)); one(200, 170, 10, LAMP);
      const P = [[70, 236], [112, 252], [156, 240], [244, 240], [288, 252], [330, 236]], e = B.p.down ? p.down : 0;
      if (B.p.down) drift(200, 66, 200, 162, 0, d, now, 5);
      P.forEach(([x, y], n) => { const q = ramp(e, 0.35 + (n % 3) * 0.1, 0.75 + (n % 3) * 0.1); drift(200, 170, x, y - 6, 40, q, now, n); one(x, y, 6, LAMP, lerp(0.3, 1, q)); haze(x, y, 30, 0.4 * q); });
    },
    build({ s, now }) {
      const H = 232; land(H, 0.85); const a = ramp(s, 0.3, 3), b = cl((s - 1.6) / 5);
      // 左：一个人，石头只围着自己；右：石头砌成一座大家都在里面的屋子
      one(66, 214, 8, LAMP); babble(66, 204, 66, 112, a, now, 0.9, 8, 4); bricks(66, H + 6, 3, 3, a, 15, 9); 
      g.beginPath(); g.rect(162, 122, 206, H - 118); fill(`rgba(${GOLD},${0.1 * b})`); for (const x of [166, 366]) bricks(x, H + 6, 1, 13, b, 13, 9); for (const x of [332]) { g.beginPath(); g.rect(x - 9, 140, 18, 20); fill('#0b1124'); ink(CLAY, 0.8 * b, 1.2); seg(x, 140, x, 160, CLAY, 0.6 * b, 1); } const top = ramp(s, 5.4, 6.8); fade(top, () => { g.beginPath(); g.rect(152, 112 - 10 * (1 - top), 228, 11); fill('#4a3428'); ink(CLAY, 1, 1.6); for (let n = 0; n < 11; n++) seg(162 + n * 21, 112 - 10 * (1 - top), 162 + n * 21, 123 - 10 * (1 - top), CLAY, 0.6, 1); });
      one(200, 216, 8, LAMP); haze(258, 204, 90, 0.5 * b); [[242, 236], [262, 214], [290, 238], [312, 218], [342, 234]].forEach(([x, y], n) => { say(208, 210, x, y - 7, 16 + n * 11, now, ramp(s, 0.8 + n * 0.2, 2.4 + n * 0.2), GOLD, 5 + n * 2); one(x, y, 5.5, LAMP, lerp(0.4, 1, b)); });
      FOLK.forEach(([x, y]) => (x < 0 || x > 420) && one(x, y, 4, LAMP, 0.5));
    },
    greater({ s, now }) {
      const H = 220; land(H, 0.85); const k = ramp(s, 2.6, 4.6);
      // 右边说预言的，大；左边说方言的，小。有人把他的话翻成听得懂的，他也一样大了
      // 说话的和听的在同一高度，话一颗颗飞过去
      const L1 = [[126, 240], [150, 220], [160, 252]], R1 = [[306, 242], [334, 220], [360, 250]]; one(246, 214, 14, LAMP); haze(246, 214, 80, 0.5); R1.forEach(([x, y], n) => { say(258, 206, x, y - 7, 26 + n * 14, now, 1, GOLD, 7 + n * 2); one(x, y, 5.5, LAMP); });
      one(26, 206, lerp(7, 14, k), LAMP); haze(26, 206, 80, 0.5 * k); VOICES.slice(0, 5).forEach((c, m) => strand(34, 206, 78, 208 + (m - 2) * 6, ramp(s, 0.3, 1.6), now * (1 + m * 0.15), c, 0.95, 4 + (m % 3), 0.2 + m * 0.04, 1.6)); one(88, 212, 8, LAMP); ring(88, 212, 14, GOLD, 0.9 * k, 1.5); L1.forEach(([x, y], n) => { say(100, 206, x, y - 7, 14 + n * 8, now, k, GOLD, 5 + n); one(x, y, 5.5, LAMP, lerp(0.3, 1, k)); }); wide(0.45);
    },
    gain({ s, now }) {
      const H = 218; hall(H); const k = ramp(s, 0.6, 3);
      // 保罗只说方言：线从头上飘过去，各人面前的碗还是空的；四个罐子（启示、知识、预言、教导）封着没开
      one(62, 132, 11, PAUL); haze(62, 132, 60, 0.5, PAUL); VOICES.forEach((c, n) => strand(74, 130, 420, 66 + n * 14, k, now * (1 + n * 0.1), c, 0.95, 9 + n, 0.07 + n * 0.012, 1.8));
      for (let n = 0; n < 4; n++) { jar(34 + n * 26, H + 2, 42, 0.95); ell(34 + n * 26, H - 41, 6, 3); fill('#6d4a2c'); ink(CLAY, 1, 1.1); }
      for (let n = 0; n < 4; n++) { const x = 176 + n * 54, y = 246 + (n % 2) * 8; one(x, y - 26, 6.5, LAMP, 0.4); g.beginPath(); g.moveTo(x - 17, y - 10); g.quadraticCurveTo(x - 12, y + 3, x, y + 3); g.quadraticCurveTo(x + 12, y + 3, x + 17, y - 10); g.closePath(); fill('#2a2433'); ink(CLAY, 1, 1.5); ell(x, y - 10, 17, 4.6); fill('#060a16'); ink(CLAY, 1, 1.3); }
    },
    music({ s, now }) {
      const H = 226; land(H, 0.8); lyre(292, 200, 1.35); flute(44, 184, 1.15, -0.32); const k = ramp(s, 0.4, 2.4);
      // 两样都在响，可是音全糊成一条，听的人暗着
      for (const [x, y] of [[120, 92], [292, 88]]) fade(k, () => { for (let n = 0; n < 7; n++) { const pts = []; for (let m = -58; m <= 58; m += 4) pts.push([x + m, y - 14 + n * 5 + Math.sin(m * 0.07 + now * 1.2 + n * 0.25) * 4]); path(pts); ink(PALE, 0.55 - Math.abs(n - 3) * 0.1, 5); } for (let n = 0; n < 9; n++) { ell(x - 52 + n * 13, y + Math.sin(n * 0.9 + now * 1.2) * 3, 4.6, 3.6); fill(`rgba(${PALE},0.75)`); } });
      [[70, 256], [124, 246], [176, 260], [226, 248], [282, 260], [336, 250]].forEach(([x, y], n) => { one(x + Math.sin(now * 0.9 + n * 2) * 5, y, 6, LAMP, 0.42); }); wide(0.35);
    },
    horn({ s, now }) {
      const H = 216; land(H, 0.6); const k = ramp(s, 0.4, 2), foe = ramp(s, 2, 6.4);
      for (let n = 0; n < 12; n++) { const x = 240 + n * 26 + (n % 3) * 7; if (x > R) break; const y = H - 16 + 14 * (1 - foe) - (n % 2) * 6; seg(x, y, x, y - 11, '110,70,66', foe, 1.6); flame(x, y - 9, 19, 5.4, now * 5 + n, RED, foe); flame(x, y - 9, 9, 2.4, now * 6 + n, '255,190,120', foe); haze(x, y - 16, 30, 0.6 * foe, RED); } // 天边来了敌人的火把
      stone(46, H + 6, 58, 66); at(54, 134, -0.2, () => { g.beginPath(); g.moveTo(0, -3); g.lineTo(78, -4); g.quadraticCurveTo(92, -7, 100, -17); g.lineTo(100, 17); g.quadraticCurveTo(92, 7, 78, 4); g.lineTo(0, 3); g.closePath(); fill('#5c4230'); ink(BRONZE, 1, 1.7); for (const x of [22, 50]) seg(x, -4, x, 4, BRONZE, 1, 1.5); ell(100, 0, 5, 17); fill('#1a1016'); ink(BRONZE, 1, 1.3); }); one(42, 136, 8, LAMP);
      for (let n = 0; n < 5; n++) { const t = (now * 0.25 + n / 5) % 1, x = 168 + t * 130, pts = []; for (let m = -10; m <= 10; m++) pts.push([x + Math.sin(m * 1.3 + now * 3 + n) * 7, 112 + m * (2 + t * 4)]); path(pts); ink(PALE, 0.75 * Math.sin(Math.PI * t) * k, 4); }
      tent(168, H + 34, 70, 44); tent(262, H + 44, 78, 50); tent(352, H + 34, 70, 44); [[210, 256], [222, 262], [304, 262], [316, 256], [128, 260]].forEach(([x, y]) => { one(x, y, 5, LAMP, 0.45); });
      at(118, H + 42, 0, () => { for (let n = -2; n <= 2; n++) { seg(n * 6, 0, -n * 3, -46, CLAY, 0.95, 1.4); path([[-n * 3 - 2.5, -46], [-n * 3, -54], [-n * 3 + 2.5, -46]]); g.closePath(); fill(`rgba(${LAMP},0.95)`); } }); // 枪还架在一起，没人动
    },
    air({ s, now }) {
      const H = 222; land(H, 0.8); one(92, 178, 10, LAMP);
      // 话一出口就被风卷走，落不到人那里
      SCRIB.slice(0, 74).forEach(([a, b, w, c, ph]) => { const t = (now * (0.1 + a * 0.08) + b) % 1, x = 100 + t * 420, y = 172 - t * 120 + Math.sin(t * 7 + ph) * 26 * t - a * 30 * t, l = w * (1 - t * 0.4); path([[x - l, y + 2], [x - l * 0.3, y - 3], [x + l * 0.3, y + 3], [x + l, y - 1]]); ink(VOICES[c], cl(s) * Math.sin(Math.PI * cl(t * 1.1)) * 0.95, 1.6); });
      for (let n = 0; n < 6; n++) { const pts = []; for (let m = 0; m <= 30; m++) { const t = m / 30; pts.push([120 + t * 330, 158 - t * 96 - n * 11 + Math.sin(t * 6 + now * 0.8 + n) * 12]); } path(pts); ink(PALE, 0.28, 1); }
      [[148, 248], [196, 258], [246, 246], [298, 258], [346, 246]].forEach(([x, y]) => one(x, y, 6, LAMP, 0.35)); wide(0.35);
    },
    foreign({ s, now }) {
      const H = 218; land(H, 0.9); const k = ramp(s, 0.4, 2.8); for (const x of [18, 58, 98]) column(x, H, 88, 0.85, 14); g.beginPath(); path([[2, 128], [58, 104], [114, 128]]); g.closePath(); fill('#1a2748'); ink(PALE, 0.85, 1.3);
      tent(316, H + 4, 80, 60); palm(366, H + 4, 88, 0.85);
      one(104, 246, 10, LAMP); one(296, 246, 10, LAMP);
      // 各说各的话，到了当中就散成碎片，谁也没到谁那里
      for (let n = 0; n < 3; n++) { strand(114, 242, 184, 214 + n * 20, k, now, '112,208,200', 1, 5, 0.22 + n * 0.03, 1.9); strand(286, 242, 216, 214 + n * 20, k, now, '240,176,130', 1, 7, 0.14 + n * 0.02, 1.9); }
      for (let n = 0; n < 22; n++) { const t = (now * 0.35 + n / 22) % 1, e = n % 2 ? 1 : -1; const x = 200 - e * 14 + Math.sin(n * 5) * 7 - e * t * 6, y = 234 + Math.cos(n * 3.3) * 22 + t * 16; seg(x, y, x + 3, y - 2, n % 2 ? '112,208,200' : '240,176,130', k * (1 - t), 1.6); }
      FOLK.forEach(([x, y]) => (x < -10 || x > 430) && one(x, y, 4, LAMP, 0.45));
    },
    wall({ s, now }) {
      const H = 236; land(H, 0.9); const k = cl(s / 6.4); haze(200, 150, 170, 0.5 * k);
      // 大家一人搬一块，屋子一起起来
      bricks(200, H + 4, 13, 14, k, 17, 9.8); const t = ramp(s, 5.2, 6.4); g.beginPath(); g.rect(172, H - 60, 56, 64); fill('#2b2433'); ink(CLAY, 1, 2); g.beginPath(); g.rect(172, H - 60, 56, 64); fill(`rgba(${GOLD},${0.6 * t})`); haze(200, H - 26, 90, 0.7 * t); for (const x of [128, 272]) if (k > 0.72) { g.beginPath(); g.rect(x - 11, 142, 22, 22); fill(t > 0.5 ? '#a8823e' : '#0b1124'); ink(CLAY, 1, 1.5); for (const d of [-4, 4]) seg(x + d, 142, x + d, 164, CLAY, 1, 1.2); } fade(t, () => { g.beginPath(); g.rect(78, 92, 244, 12); fill('#4a3428'); ink(CLAY, 1, 1.7); for (let n = 0; n < 12; n++) seg(90 + n * 20, 92, 90 + n * 20, 104, CLAY, 0.6, 1); });
      for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, q = (now * 0.16 + n / 8) % 1, x = 200 + e * lerp(230, 40, q), y = 252 + (n % 3) * 7; one(x, y, 5.5, LAMP); if (k < 0.98) { g.beginPath(); g.rect(x - 7, y - 19, 14, 8); fill('#3a3046'); ink(CLAY, 1, 1.1); } }
      for (const [x, y] of [[186, 226], [200, 214], [214, 226]]) one(x, y, 5.5, LAMP, t);
    },
    tree({ s, now, p }) {
      const H = 228, f = p.fruit; land(H, 0.9); one(96, 190, 12, LAMP); haze(96, 190, 70, 0.5); flame(96, 196, 18, 5, now * 4, '248,186,84', 1); flame(96, 196, 9, 2.4, now * 5, '255,240,200', 1);
      babble(96, 176, 96, 66, ramp(s, 0, 2) * (f > 0.01 ? 1 : 1), now, 1, 9, 4); if (f > 0.01) { strand(104, 178, 148, 66, f, now, GOLD, 1, 5, 0.18, 2.6); }
      // 树长满了叶子，一颗果子也没有；用上理智，果子才结出来
      at(272, H + 6, 0, () => { path([[-7, 0], [-5, -44], [-12, -70]]); ink(CLAY, 1, 5); path([[4, 0], [3, -46], [14, -74]]); ink(CLAY, 1, 4); const Q = [[0, -112, 40], [-34, -92, 28], [36, -94, 28], [-18, -130, 26], [22, -132, 25]]; Q.forEach(([x, y, r]) => { ell(x, y, r, r * 0.8); fill('#20352f'); }); Q.forEach(([x, y, r], n) => { for (let m = 0; m < 17; m++) { const a = m * 2.4 + n, q = r * Math.sqrt((m + 0.5) / 17), lx = x + Math.cos(a) * q, ly = y + Math.sin(a) * q * 0.8 + Math.sin(now * 1.1 + m) * 0.6; ell(lx, ly, 5, 2.2, a); fill('#33573f'); ink(GREEN, 0.85, 0.8); } });
        [[-36, -84], [-10, -104], [18, -90], [40, -100], [2, -132], [-26, -122], [28, -126], [-50, -98], [4, -80]].forEach(([x, y], n) => { const q = ramp(f, n * 0.07, 0.4 + n * 0.07); if (q > 0.02) { haze(x, y, 18 * q, 0.6); ell(x, y, 6.4 * q, 7 * q); fill('#d9953e'); ink(FAIR, q, 1.1); } }); });
      basket(200, H + 28, 20); if (f > 0.5) { for (const x of [-9, 0, 9]) { ell(200 + x, H + 14 - (x ? 0 : 5), 5.5, 6); fill('#d9953e'); ink(FAIR, (f - 0.5) * 2, 1); } } wide(0.4);
    },
    seat({ s, now }) {
      const H = 216; hall(H); const k = ramp(s, 0.4, 2.4); glow(150, 44, 9, now, 0.9);
      one(150, 176, 11, LAMP); haze(150, 176, 60, 0.4); babble(150, 164, 150, 56, k, now, 1, 9);
      for (const [x, y] of [[88, 236], [128, 250], [176, 250], [212, 236]]) one(x, y, 6, LAMP, 0.75);
      // 靠边的那张凳子：他听不懂，嘴边的「阿们」出不来，只有一圈一圈空的
      at(314, H + 26, 0, () => { g.beginPath(); g.rect(-34, -18, 68, 7); fill('#4a3428'); ink(CLAY, 1, 1.5); for (const x of [-27, 27]) seg(x, -11, x, 4, CLAY, 1, 3); }); one(314, H - 4, 10, LAMP, 0.42); for (let n = 0; n < 6; n++) { const a = -2.5 + n * 0.36; ell(314 + Math.cos(a) * 26, H - 4 + Math.sin(a) * 26, 1.7, 1.7); fill(`rgba(${PALE},${0.7 * (0.4 + 0.6 * Math.abs(Math.sin(now * 1.4 - n * 0.6)))})`); }
    },
    five({ s, now }) {
      const H = 222; land(H, 0.85); const k = cl(s / 3.4);
      // 左：一万句，乱成一大团，底下的人没一个亮；右：五句，一句点亮一个人
      SCRIB.forEach(([a, b, w, c, ph], n) => { if (n / 150 > k) return; const r = Math.sqrt(a) * 74, t = b * TAU + now * 0.1, x = 98 + Math.cos(t) * r * 1.05, y = 112 + Math.sin(t) * r * 0.85; path([[x - w * 0.7, y + 2], [x - w * 0.2, y - 3], [x + w * 0.25, y + 3], [x + w * 0.7, y - 2]]); ink(VOICES[c], 0.85, 1.4); });
      [[44, 240], [78, 254], [118, 242], [152, 256]].forEach(([x, y]) => one(x, y, 5.5, LAMP, 0.32)); one(300, 84, 12, PAUL); haze(300, 84, 60, 0.5, PAUL);
      for (let n = 0; n < 5; n++) { const x = 228 + n * 36, y = 238 + (n % 2) * 14, q = ramp(s, 2.4 + n * 0.75, 3.6 + n * 0.75), t = ease(q); if (q > 0) { thread(300, 98, x, y - 12, 0, t, GOLD, 0.6, 1.2); const u = n % 2 ? 0.36 : 0.66, wx = lerp(300, x, u), wy = lerp(98, y, u); fade(q, () => { path([[wx - 13, wy + 2], [wx - 5, wy - 4], [wx + 4, wy + 4], [wx + 13, wy - 2]]); ink(GOLD, 0.3, 7); path([[wx - 13, wy + 2], [wx - 5, wy - 4], [wx + 4, wy + 4], [wx + 13, wy - 2]]); ink(GOLD, 1, 3); }); } one(x, y, 5.5 + 2 * q, LAMP, lerp(0.32, 1, q)); haze(x, y, 34, 0.5 * q); }
    },
    grow({ s, now }) {
      const H = 224; land(H, 0.85); const k = ramp(s, 2.4, 5.4);
      // 左：恶的事，刀和毒酒在旁边，它像摇篮里的婴孩，什么都不会；右：心思上，从小小一点长到又大又稳
      at(88, 226, Math.sin(now * 1.4) * 0.07, () => { g.beginPath(); g.moveTo(-40, -16); g.quadraticCurveTo(-32, 14, 0, 14); g.quadraticCurveTo(32, 14, 40, -16); g.closePath(); fill('#4a3428'); ink(CLAY, 1, 1.7); g.save(); g.clip(); for (let r = 0; r < 5; r++) for (let n = -6; n < 7; n++) seg(n * 8 + (r % 2) * 4, -12 + r * 6, n * 8 + 5 + (r % 2) * 4, -10 + r * 6, CLAY, 0.5, 0.9); g.restore(); one(0, -20, 6, LAMP, 0.9 + 0.1 * Math.sin(now * 1.6)); g.beginPath(); g.moveTo(-30, -14); g.quadraticCurveTo(0, -22, 34, -14); ink(LAMP, 0.9, 2.2); });
      at(24, 216, 0.35, () =>  { path([[-4, 0], [0, -46], [4, 0]]); g.closePath(); fill('#5a2a2a'); ink(RED, 1, 1.5); seg(-10, 1, 10, 1, RED, 1, 2.6); seg(0, 1, 0, 14, RED, 1, 4); }); at(150, 220, 0, () => { g.beginPath(); g.moveTo(-14, -20); g.quadraticCurveTo(-12, 0, 0, 0); g.quadraticCurveTo(12, 0, 14, -20); g.closePath(); fill('#5a2a2a'); ink(RED, 1, 1.5); seg(0, 0, 0, 12, RED, 1, 2); seg(-9, 13, 9, 13, RED, 1, 2); });
      const x = 304, y = lerp(200, 134, k); haze(x, y, 90 * k, 0.6 * k); for (let n = 0; n < 5; n++) if (n / 5 < k) ring(x, y + (134 - y) * 0, 6 + n * 7, LAMP, 0.28 * k, 0.8); one(x, y, lerp(5, 17, k), LAMP); fade(ramp(s, 4, 6), () => { scroll(304, 206, 84, 40, 1, 1); }); FOLK.forEach(([q, w]) => (q < 0 || q > 400) && one(q, w, 4, LAMP, 0.45));
    },
    lips({ s, now }) {
      const H = 226; land(H, 0.8); scroll(200, 66, 128, 66, ramp(s, 0, 1.4), cl(s / 3)); const k = ramp(s, 1.4, 3.6), off = ramp(s, 3.4, 6);
      // 右边来的外族人说话，左边的百姓一个个转身走开
      tent(372, H + 6, 74, 54); for (let n = 0; n < 4; n++) { const x = 300 + (n % 2) * 26, y = 178 + n * 20; one(x, y, 7, '240,176,130'); strand(x - 9, y, lerp(190, 150, off), 176 + n * 20, k, now, VOICES[(n * 2 + 1) % 6], 1, 6, 0.16 + n * 0.02, 1.9); }
      for (let n = 0; n < 9; n++) { const x0 = 56 + (n % 3) * 34 + (n % 2) * 9, y = 186 + Math.floor(n / 3) * 28 + (n % 2) * 6, x = x0 - off * (76 + (n * 13) % 30); for (let m = 1; m < 5; m++) { ell(x + m * 10, y + 6, 2.4, 1.1); fill(`rgba(${LAMP},${0.55 * off * (1 - m / 6)})`); } one(x, y, 6, LAMP, lerp(0.95, 0.5, off)); }
    },
    signs({ s, now }) {
      const H = 224; land(H, 0.75); const k = ramp(s, 0.4, 2.4), q = ramp(s, 2, 4);
      // 一道墙，外面是不信的人，听见的是五颜六色的方言；里面是信的人，点着金色的灯
      g.beginPath(); g.rect(204, 86, 190, H - 82); fill('rgba(26,34,62,0.95)'); ink(CLAY, 1, 1.8); seg(196, 85, 402, 85, CLAY, 1, 4); for (let r = 0; r < 13; r++) for (let n = 0; n < 2; n++) seg(206 + n * 9 + (r % 2) * 4, 96 + r * 10, 212 + n * 9 + (r % 2) * 4, 96 + r * 10, CLAY, 0.45, 0.9); seg(226, 86, 226, H + 4, CLAY, 0.9, 1.4); seg(394, 86, 394, H + 4, CLAY, 0.9, 3);
      one(104, 178, 9, LAMP); babble(104, 168, 104, 70, k, now, 1, 15); [[30, 236], [58, 252], [150, 250], [178, 238]].forEach(([x, y]) => one(x, y, 6, LAMP, 0.7));
      seg(318, 86, 318, 118, PALE, 0.9, 1.3); lamp(320, 136, 1.1, now, q); glow(297, 116, 6 * q + 0.2, now, q); [[262, 238], [292, 252], [330, 238], [364, 252]].forEach(([x, y]) => { one(x, y, 6, LAMP, lerp(0.5, 1, q)); haze(x, y, 30, 0.4 * q); });
    },
    room({ s, now }) {
      const H = 216; sky(0.6); ground(H); g.beginPath(); g.rect(L, 40, 726, H - 40); fill('#141d38'); seg(L, 40, 308, 40, CLAY, 1, 4); g.beginPath(); g.rect(306, 40, 34, 96); fill('#141d38'); ink(CLAY, 1, 2); for (let r = 0; r < 9; r++) for (let n = 0; n < 2; n++) seg(309 + n * 15 + (r % 2) * 5, 50 + r * 10, 318 + n * 15 + (r % 2) * 3, 50 + r * 10, CLAY, 0.4, 0.8); seg(340, 40, 340, H + 4, CLAY, 1, 4); for (const x of [-376, -232, -88, 24]) column(x, H, H - 42, 0.6, 17);
      const k = ramp(s, 0.2, 2); ROOM.filter(([x]) => x < 292).forEach(([x, y, t], n) => { for (let m = 0; m < 3; m++) { const a = -1.57 + (m - 1) * 0.7 + Math.sin(t + m) * 0.5, l = 90 + ((n * 23 + m * 31) % 60); strand(x, y - 8, x + Math.cos(a) * l, y - 8 + Math.sin(a) * l, k, now * (1.4 + m * 0.3), VOICES[(n + m) % 6], 0.9, 9, 0.16 + m * 0.05, 1.6, m === 1 ? 1 : 0); } one(x, y, 6, LAMP); });
      // 门口的外人：进来一步，又退出去
      const vx = s < 2.4 ? lerp(400, 318, ramp(s, 0.4, 2.2)) : lerp(318, 368, ramp(s, 3, 5)); one(vx, 226, 9, '176,166,232'); if (s > 3) for (let n = 0; n < 4; n++) { ell(vx - 12 - n * 11, 236, 2.6, 1.2); fill('rgba(176,166,232,0.7)'); }
    },
    heart({ s, now }) {
      const H = 246; hall(H); const k = ramp(s, 0.4, 2.6), o = ramp(s, 2.6, 4.6);
      // 他心里像一只盖紧的陶罐；四面八方的光照进来，盖子开了，藏着的东西一样样出来
      ring(200, 144, 92, '176,166,232', 0.95, 2); haze(200, 150, 100, 0.35, '176,166,232'); ell(200, 144, 91, 91); fill(`rgba(18,20,44,${0.85 - 0.35 * o})`);
      for (const [x, y] of [[54, 246], [92, 262], [308, 262], [346, 246], [34, 214], [366, 214]]) { one(x, y, 7, LAMP); const a = Math.atan2(150 - y, 200 - x); thread(x, y, 200 - Math.cos(a) * 30, 156 - Math.sin(a) * 30, 0, k, GOLD, 0.9, 1.9); }
      haze(200, 156, 70, 0.8 * o); at(200, 0, 0, () => jar(0, 214, 70, 1)); at(lerp(200, 236, o), lerp(144, 186, o), o * 0.9, () => { ell(0, 0, 15, 5); fill('#6d4a2c'); ink(CLAY, 1, 1.4); ell(0, -5, 3.4, 3); fill('#6d4a2c'); ink(CLAY, 1, 1); });
      // 藏着的：一袋钱、一把刀、一块刻了字的陶片
      const up = (n) => ramp(s, 3.6 + n * 0.6, 5.2 + n * 0.6), put = (n, x, y, f) => { const q = up(n); if (q > 0.01) at(lerp(200, x, q), lerp(140, y, q), 0, () => { g.scale(0.4 + 1.05 * q, 0.4 + 1.05 * q); f(); }); };
      put(0, 152, 116, () => { g.beginPath(); g.moveTo(-4, -10); g.quadraticCurveTo(-16, 2, -11, 11); g.lineTo(11, 11); g.quadraticCurveTo(16, 2, 4, -10); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.4); seg(-6, -10, 6, -10, CLAY, 1, 2); ell(15, 10, 4, 3); fill(`rgba(${GOLD},1)`); }); put(1, 200, 92, () => { path([[-3.5, 4], [0, -22], [3.5, 4]]); g.closePath(); fill('#5a2a2a'); ink(RED, 1, 1.4); seg(-8, 5, 8, 5, RED, 1, 2.2); seg(0, 5, 0, 14, RED, 1, 3.4); }); put(2, 252, 158, () => { path([[-13, -8], [6, -12], [14, 0], [5, 11], [-11, 8]]); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.4); for (let n = 0; n < 3; n++) seg(-8, -4 + n * 5, 7 - n * 2, -6 + n * 5, FAIR, 0.95, 1.1); });
    },
    bow({ s, now }) {
      const H = 220; hall(H); const k = ramp(s, 0.6, 2.6), w = ramp(s, 1.8, 5); haze(200, 150, lerp(60, 240, w), 0.9 * w); glow(200, 112, lerp(6, 17, w), now, Math.max(0.3, w)); rays(200, 112, 28, 62, 0.8 * w, now, 26);
      const y = lerp(186, 244, k); one(200, y, lerp(10, 7, k), '176,166,232'); for (let n = 1; n < 7; n++) { ell(200, y - n * 9, 2.6 - n * 0.3, 2.6 - n * 0.3); fill(`rgba(176,166,232,${0.7 * k * (1 - n / 7)})`); } if (w > 0.2) shout(200, y, 0.6 * w, 70); // 伏到地上
      [[66, 232], [102, 250], [138, 236], [262, 236], [298, 250], [334, 232], [-20, 240], [420, 240]].forEach(([x, q]) => one(x, q, 6, w > 0.5 ? '240,214,160' : LAMP, lerp(0.5, 1, w)));
    },
    bring({ s, now }) {
      const H = 210; hall(H); const G = ramp(s, 4.6, 6.8); haze(200, 180, 180, 0.6 * G); at(200, 216, 0, () => { g.beginPath(); g.rect(-140, 0, 280, 10); fill('#4a3428'); ink(CLAY, 1, 1.7); for (const x of [-122, 122]) { g.beginPath(); g.rect(x - 5, 10, 10, 36); fill('#3a2a26'); ink(CLAY, 0.9, 1.3); } });
      // 各人带来一样：琴（诗歌）、蜡板（教导）、打开的书卷（启示）、五色的线（方言）、一盏灯（翻译）
      const X = [84, 142, 200, 258, 316], F = [() => lyre(0, -12, 0.8), () => { for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 13 - 12, -36, 24, 34); fill('#4a3428'); ink(BRONZE, 1, 1.5); for (let n = 0; n < 4; n++) seg(e * 13 - 7, -29 + n * 7, e * 13 + 7 - (n % 2) * 4, -29 + n * 7, LAMP, 0.95, 1.2); } }, () => scroll(0, -28, 50, 46), () => VOICES.slice(0, 5).forEach((c, n) => strand(0, -2, -20 + n * 10, -66, 1, now, c, 1, 4, 0.2 + n * 0.03, 2)), () => lamp(6, 0, 0.95, now)];
      X.forEach((x, n) => { const q = ramp(s, 0.2 + n * 0.8, 1.6 + n * 0.8), e = n < 2 ? -1 : n > 2 ? 1 : 0, px = x + e * 160 * (1 - q), py = 216 + (e ? 0 : 70 * (1 - q)); fade(q, () => at(px, py, 0, F[n])); one(px, lerp(268, 250, q), 7, LAMP, 0.5 + 0.5 * q); });
    },
    turns({ s, now }) {
      const H = 216; hall(H); const X = [92, 200, 308]; for (let n = 0; n < 3; n++) { const on = Math.sin(Math.PI * cl((s - 0.3 - n * 2.1) / 2.5)) ** 0.5, last = n === 2 ? ramp(s, 5, 6) : 0, a = Math.max(on, last); one(X[n], 128, lerp(7, 11, a), LAMP, lerp(0.45, 1, a)); ring(X[n], 128, 17, FAIR, 0.8 * a, 1.4); VOICES.slice(n, n + 4).forEach((c, m) => strand(X[n] + (200 - X[n]) * 0.1, 138, 200 + (m - 1.5) * 5, 190, a, now, c, a, 6, 0.16 + m * 0.03, 1.8)); stone(X[n], 116 + 44, 44, 18, PALE, 0.6); }
      const t = ramp(s, 0.8, 2); one(200, 200, 10, LAMP); ring(200, 200, 17, GOLD, 0.95, 1.6); [[72, 250], [114, 262], [158, 252], [242, 252], [286, 262], [328, 250]].forEach(([x, y]) => { thread(200, 208, x, y - 7, 0, t, GOLD, 0.95, 2); one(x, y, 6, LAMP, lerp(0.35, 1, t)); });
    },
    quiet({ s, now }) {
      const H = 216; hall(H, 0.5); const k = ramp(s, 1.4, 4); glow(200, 48, 8, now, 0.7);
      // 他自己坐在一边，不出声；只有细细一缕往上去
      at(200, H + 14, 0, () => { g.beginPath(); g.rect(-32, -16, 64, 7); fill('#4a3428'); ink(CLAY, 1, 1.5); for (const x of [-25, 25]) seg(x, -9, x, 5, CLAY, 1, 3); }); one(200, H - 14, 9, LAMP); ring(200, H - 14, 24, GOLD, 0.5, 1.1); fade(1 - ramp(s, 0.4, 1.8), () => babble(200, H - 26, 200, 110, 1, now, 1, 24)); strand(200, H - 26, 200, 60, k, now * 0.6, GOLD, 0.85, 2.6, 0.12, 1.5);
      [[60, 240], [96, 256], [132, 244], [268, 244], [304, 256], [340, 240]].forEach(([x, y]) => one(x, y, 6, LAMP, 0.7));
    },
    pass({ s, now }) {
      const H = 214; hall(H); const X = [84, 200, 316], st = cl((s - 0.8) / 6) * 2, at0 = Math.min(2, Math.floor(st)), f = ease(cl((st - at0) * 1.6)), pos = Math.min(2, at0 + f), fx = pos < 1 ? lerp(84, 200, pos) : lerp(200, 316, pos - 1), fy = 118 - Math.sin(Math.PI * (pos % 1)) * 34;
      // 话像一盏火，传给下一个人，前一个就静下来
      X.forEach((x, n) => { const a = cl(1 - Math.abs(pos - n) * 1.6); stone(x, H + 2, 56, 30); one(x, 168, lerp(7.5, 11, a), LAMP, lerp(0.45, 1, a)); [[-34, 250], [0, 260], [34, 250]].forEach(([d, y]) => { haze(x + d, y, 30, 0.6 * a); one(x + d, y, lerp(5.5, 6.6, a), a > 0.5 ? '255,226,166' : LAMP, pos >= n - 0.4 ? 1 : 0.4); }); });
      haze(fx, fy + 14, 60, 0.8); flame(fx, fy + 30, 36, 10, now * 4, '248,186,84', 1); flame(fx, fy + 30, 20, 5, now * 5, '255,240,200', 1);
    },
    calm({ s, now }) {
      const H = 232; sky(0.9); ground(H); const k = ramp(s, 1.4, 5.6); glow(200, 46, lerp(7, 15, k), now, lerp(0.5, 1, k)); rays(200, 46, 23, 42, 0.8 * k, now, 20);
      // 横七竖八的一团，慢慢理成平平的一道道
      for (let n = 0; n < 9; n++) { const pts = [], w = lerp(130, 420, k); for (let m = 0; m <= 90; m++) { const t = m / 90 - 0.5, y1 = 92 + n * 13 + Math.sin(t * 9 + now * 0.7) * 2.2, a = t * 15 + n * 2.1 + now * 0.3, r = 58 + 18 * Math.sin(a * 1.7 + n); pts.push([lerp(200 + Math.cos(a) * r * 1.5, 200 + t * 2 * w, k), lerp(148 + Math.sin(a * 1.3 + n) * r * 0.85, y1, k)]); } path(pts); ink(VOICES[n % 6], 0.9, 1.7); }
      for (let n = 0; n < 11; n++) { const a = n * 2.3, x = lerp(200 + Math.cos(a) * (70 + (n * 17) % 60), 50 + n * 30, k), y = lerp(150 + Math.sin(a) * 74, 250 + (n % 2) * 6, k); one(x + Math.sin(now * 6 + n) * 3 * (1 - k), y, 6, LAMP, lerp(0.5, 1, k)); }
    },
    two({ s, now }) {
      const H = 220, PINK = '236,170,196'; land(H, 0.8); const a = ramp(s, 0.3, 1.8), b = ramp(s, 3, 5);
      // 左：这两节说的，回家去问，自己家里点着一盏灯；右：同一封信的前面，聚会里女人也开口祷告、说预言
      g.beginPath(); g.rect(28, 118, 146, H - 114); fill('#141d38'); ink(CLAY, 1, 2); g.beginPath(); g.rect(20, 108, 162, 11); fill('#4a3428'); ink(CLAY, 1, 1.6); for (let n = 0; n < 8; n++) seg(28 + n * 20, 108, 28 + n * 20, 119, CLAY, 0.6, 1); g.beginPath(); g.rect(76, H - 26, 50, 6); fill('#4a3428'); ink(CLAY, 1, 1.4); for (const x of [82, 120]) seg(x, H - 20, x, H + 2, CLAY, 1, 2.4); lamp(103, H - 26, 0.6, now, a); haze(100, 180, 90, 0.4 * a, PAUL); one(54, H - 12, 8, PINK); one(148, H - 12, 8.5, LAMP); strand(63, H - 16, 138, H - 16, a, now, PINK, 0.95, 5, 0.2, 1.8);
      fade(lerp(0.15, 1, b), () => { for (const x of [232, 380]) column(x, H, 104, 0.85, 14); seg(218, H - 108, 394, H - 108, PALE, 0.9, 3); glow(306, 60, 9, now); one(256, 206, 9.5, PINK); thread(259, 196, 302, 70, 0, b, GOLD, 0.95, 2); [[288, 240], [306, 218], [326, 250], [342, 226], [364, 244]].forEach(([x, y], n) => { say(266, 200, x, y - 7, 14 + n * 9, now, b, GOLD, 5 + n * 2); one(x, y, 5.5, n % 2 ? PINK : LAMP); }); });
    },
    towns({ s, now }) {
      const H = 178; land(H, 1); const T = [[60, 206, 1], [150, 196, 0.8], [252, 200, 0.85], [346, 212, 1], [98, 256, 1.3], [300, 258, 1.3], [200, 232, 1.1], [-70, 214, 1], [-170, 240, 1.2], [470, 214, 1], [570, 240, 1.2]]; glow(200, 48, 14, now); rays(200, 48, 22, 42, 0.85, now, 20);
      // 光从上面来，落到许多座城；中间那一座只是其中之一
      T.forEach(([x, y, z], n) => { const me = n === 6, k = ramp(s, me ? 0.3 : 1.4 + (n % 6) * 0.45, me ? 1.6 : 3 + (n % 6) * 0.45); thread(200, 62, x, y - 30 * z, (x - 200) * -0.08, k, GOLD, me ? 0.95 : 0.75, me ? 2 : 1.4); haze(x, y - 10, 46 * z, 0.5 * k); for (const [dx, w, h] of [[-17, 17, 17], [0, 19, 25], [17, 16, 15]]) house(x + dx * z, y, w * z, h * z, k); if (me) for (const e of [-1, 1]) column(x + e * 34 * z, y + 2, 30 * z, 0.9, 6); });
    },
    mine({ s, now }) {
      const H = 232; hall(H, 0.6); const w = cl((s - 0.8) / 4.6), k = ramp(s, 0, 1.2); scroll(206, 156, 196, 112, k, w); glow(206, 48, 12, now); rays(206, 48, 20, 34, 0.75, now, 18);
      const rows = 9, r = Math.min(rows - 0.02, w * rows), x = 206 - 98 + 23.5 + (r % 1) * 149, y = 156 - 56 + 11 + Math.floor(r) * 11; one(46, 150, 11, PAUL); haze(46, 150, 60, 0.5, PAUL); strand(58, 150, 104, 150, k, now, PAUL, 0.95, 4, 0.25, 1.8); for (const d of [-30, 0, 30]) thread(206, 62, 206 + d, 96, 0, k, GOLD, 0.95, d ? 1.3 : 2.2); if (w < 1) { seg(x, y, x + 14, y - 26, GOLD, 1, 2.6); } haze(206, 156, 130, 0.45 * w);
      for (const [a, b] of [[110, 258], [150, 266], [196, 256], [246, 266], [290, 258]]) one(a, b, 6, LAMP, lerp(0.4, 1, w));
    },
    order({ s, now }) {
      const H = 206; hall(H); const G = ramp(s, 4.6, 6.8); haze(200, 150, 220, 0.5 * G); glow(200, 58, 12, now);
      // 一盏接一盏点起来的灯，一排一排坐好的人
      for (let n = 0; n < 4; n++) { const x = 82 + n * 79, k = ramp(s, 0.4 + n, 1.6 + n); seg(x, 26, x, 96, PALE, 0.7, 1); lamp(x + 8, 112, 0.7, now, k); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 7 + r; n++) { const m = n - (6 + r) / 2, x = 200 + m * (36 + r * 4), y = 190 + r * 30 + m * m * 0.9, k = ramp(s, 1 + (n + r) * 0.45, 2.4 + (n + r) * 0.45); one(x, y, 5.4 + r * 0.7, LAMP, lerp(0.35, 1, k)); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
