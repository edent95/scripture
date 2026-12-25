// 《犹大书》的画面：传下来的火把、混进来的人、米迦勒、暗礁、没有水的云、连根拔起的树、狂浪、流荡的星、从火里抢出来的人。
// 光色：犹大 淡青 '134,206,214'；收信的人 蓝白；混进来的人 灰里带暗红；米迦勒 暖白；魔鬼 = 散开的黑烟，没有样子；耶稣与上帝 金。
import { L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { exodusProps } from './legacy/exodus-1.js';
import { censer } from './2corinthians-2.js';
import { CLAY, EVIL, GREY, LEAF, RND, STONE, WARM, WOOD, flock, peterKit } from './1peter-1.js';
import { stoneKit } from './1peter-2.js';
import { flat, yard } from './2john-1.js';
import { letterProps } from './philippians-1.js';

const JUDE = '134,206,214';
export const BEATS = [
  { at: '不是出卖耶稣的那个犹大', set: 'write', dur: 7.5, p: {} },
  { at: '一次就完全交给圣徒', set: 'torch', dur: 8, p: {} },
  { at: '偷偷混了进来', set: 'slip', dur: 7.5, p: {} },
  { at: '从埃及地救出来', set: 'egypt', dur: 8.5, p: {} },
  { at: '离开了自己的住处', set: 'places', dur: 8, p: {} },
  { at: '受了永火的刑罚', set: 'ruins', dur: 7.5, p: {} },
  { at: '照样做着梦', set: 'dream', dur: 7.5, p: {} },
  { at: '天使长米迦勒', set: 'michael', dur: 8, p: {} },
  { at: '走了该隐', set: 'three', dur: 9, p: {} },
  { at: '是暗礁', set: 'reef', dur: 8, p: {} },
  { at: '没有水的云', set: 'cloud', dur: 7.5, p: {} },
  { at: '连根拔起', set: 'tree', dur: 8, p: {} },
  { at: '海里的狂浪', set: 'waves', dur: 7.5, p: {} },
  { at: '流荡的星', set: 'star', dur: 8, p: {} },
  { at: '千千万万的圣者', set: 'myriad', dur: 8, p: {} },
  { at: '为了得好处就奉承人', set: 'flatter', dur: 7.5, p: {} },
  { at: '制造分裂的', set: 'split', dur: 7.5, p: {} },
  { at: '建造自己', set: 'build', dur: 8, p: {} },
  { at: '心里疑惑的人', set: 'doubt', dur: 7.5, p: {} },
  { at: '从火里抢出来', set: 'snatch', dur: 7.5, p: {} },
  { at: '玷污的衣服', set: 'coat', dur: 7.5, p: {} },
  { at: '保守你们不跌倒', set: 'keep', dur: 8, p: {} },
  { at: '从万世以前', set: 'glory', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const CROWD = flock(61, 18, 0, 120, 0, 46, 15), HOST = flock(619, 60, -300, 700, 10, 128, 24);

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, sky, water } = K, P = peterKit(K), Q = letterProps(K), X = { donkey: exodusProps(K).donkey, censer: (...a) => censer({ ...K, haze: Q.haze }, ...a) }, { block, lump } = stoneKit(K), hut = yard(K, P), page = flat(K, P);
  const { angel, blaze, boat, bowl, box, coins, cloth, core, dark, day, fade, far, god, gone, ground, hamlet, haze, house, jesus, lamp, land, loaf, mat, olive, one, pen, prints, road, rock, room, shape, smoke, staff, tent, tufts, village, words } = P;
  const good = (x, y, now, k = 1, r = 8) => { one(x, y, LAMP, r, 0.45 + 0.55 * k, now + x); core(x, y, r, k); };
  const bad = (x, y, now, a = 1, r = 8.5) => { haze(x, y, r * 4, r * 3.4, 0.8 * a, EVIL); one(x, y, '176,112,110', r, a, now + x); };
  return {
    write({ s, now }) {
      room(now, { FY: 196 }); const k = cl(s / 5), v = ramp(s, 3.4, 6.8); lamp(66, 140, now, 1, 1.2); box(48, 148, 38, 5, '#5a4230', WOOD, 1, 1); box(92, 226, 104, 8, '#5a4230', WOOD, 1, 1.3); for (const x of [104, 184]) seg(x, 234, x, 258, WOOD, 1, 4); page(142, 227, 74, k); pen(122 + ((k * 5) % 1) * 40, 214 + k * 8, 0.5); one(76, 212, JUDE, 11, 1, now);
      // 三样祝愿从信上飘过去，落到收信的人那里
      [[256, 236], [292, 250], [326, 234], [358, 248]].forEach(([a, b], n) => { good(a, b, now, v); words(150, 214, a, b - 6, ramp(s, 2.6 + n * 0.3, 4 + n * 0.3), now + n * 0.3, [WARM, '178,214,255', '244,178,200'][n % 3], { n: 9, bend: -70, r: 2.6 }); });
    },
    torch({ s, now }) {
      const H = 184, k = cl((s - 0.2) / 5) * 4, v = ramp(s, 4.6, 7.2); land(H, 0.6); const X = [44, 114, 184, 254, 324], i = Math.min(3, Math.floor(k)), q = ease(cl((k - i) * 1.3)), x = lerp(X[i], X[i + 1], k >= 4 ? 1 : q);
      // 火把一个传一个，传到手里就要守住；风从黑处刮过来，几个人围上去护着
      for (let n = 0; n < 18; n++) { const [u, w] = RND[n + 20], p = (now * 0.5 + w) % 1, a = 460 - p * 420, b = 110 + u * 110; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a - 26, b - 7, a - 56, b); ink(PALE, 0.6 * v * Math.sin(Math.PI * p), 1.4); } X.forEach((a, n) => { const h = cl(k - n + 0.6), m = v * (n < 4 ? 1 : 0); good(lerp(a, 262 + n * 26, m * 0.75), 240 + (n % 2) * 9 - m * (n % 2 ? 0 : 6), now, h, 8.5); }); const tx = lerp(x, 322, v) + 13; haze(tx, 200, 90, 80, 1.1); seg(tx, 250, tx, 206, WOOD, 1, 4); blaze(tx, 208, 17, 32 + 5 * v, now, 1, 4);
    },
    slip({ s, now }) {
      const H = 210, k = ramp(s, 0.4, 4.6), v = ramp(s, 4.2, 7); sky(0.5); far(H - 12, 0.5); ground(H - 8); hut(150, H, 236, 108, 0, 1 - 0.6 * v); lamp(200, 142, now, 1 - 0.6 * v, 1); mat(256, H - 3, 66);
      // 前门关着，屋后墙上有个缺口；几个暗的从那里钻进来，坐到他们中间，灯就暗了
      box(366, 158, 28, 52, '#080a14', STONE, 0.9, 1.2); [[214, 192], [246, 184], [278, 192], [312, 186]].forEach(([a, b]) => good(a, b, now, 1 - 0.8 * v)); [[230, 198], [262, 196], [296, 198]].forEach(([a, b], n) => { const q = ease(cl(k * 1.5 - n * 0.24)), x = lerp(450 + n * 22, a, q), y = lerp(240, b, cl(q * 1.6)); bad(x, y, now, 0.6 + 0.4 * v, 7.5); }); prints((t) => [lerp(480, 392, t), 250 - t * 20], ramp(s, 0, 2), GREY, 1, 0.12);
    },
    egypt({ s, now }) {
      const H = 186, k = ramp(s, 0.2, 4.2), v = ramp(s, 4.6, 7.8); land(H, 0.5); g.fillStyle = 'rgba(74,58,48,0.6)'; g.fillRect(L, H, R - L, 400); for (const [x, w, h] of [[34, 92, 62], [96, 60, 38]]) { path([[x - w / 2, H], [x, H - h], [x + w / 2, H]]); g.closePath(); fill('#3a3246'); ink(CLAY, 0.9, 1.3); path([[x, H - h], [x + w * 0.16, H]]); ink(CLAY, 0.6, 1); }
      // 金光在前头，领着一大群人从埃及出来，走进旷野；后来其中一些，一点点灭在沙里
      const fx = lerp(120, 360, k); haze(fx, 170, 60, 90, 1); jesus(fx, 190, now, 1, 11); CROWD.forEach(([a, b, t], n) => { const x = lerp(-60, 196, k) + a * 1.15, y = 208 + b, lost = n % 3 === 0; if (lost) { one(x, y, LAMP, 6.5, 1 - v, now + t); fade(v, () => { ell(x, y + 5, 9, 2.6); fill('#5a4a42'); ink(CLAY, 0.7, 0.9); }); } else good(x + 10 * v, y, now, 0.8, 6.5); }); prints((t) => [lerp(-60, lerp(-20, 260, k), t), 264], 1, CLAY, 0.9, 0.045);
    },
    places({ s, now }) {
      sky(1); const k = ramp(s, 1, 4.6), c = ramp(s, 4.2, 7); god(200, 6, 190, now, 0.8); far(196, 0.6); ground(196); const S = [[70, 66], [116, 40], [162, 62], [238, 62], [284, 40], [330, 66]];
      // 天上各有各的位置；有几位离开了，位置空着，他们一路落进地底下的黑里，被锁住
      path([[96, 196], [112, 210], [102, 226], [70, 238], [28, 246], [-8, 262], [-20, 400], [430, 400], [410, 264], [372, 250], [322, 240], [298, 224], [310, 210], [322, 196]]); g.closePath(); fill('#04050b'); ink(STONE, 0.7, 1.3); S.forEach(([a, b], n) => { const go = n === 1 || n === 2 || n === 4; if (!go) { haze(a, b, 40, 34, 1, '255,242,212'); light(a, b, 6.5, '255,242,212', 1); return; } const q = ease(cl(k * 1.3 - (n % 3) * 0.12)), x = lerp(a, [0, 160, 206, 0, 252][n], q), y = lerp(b, 246, q * q); g.save(); g.setLineDash([2, 4]); g.beginPath(); g.arc(a, b, 8, 0, TAU); ink('255,242,212', 0.7 * q, 1.2); g.restore(); one(x, y, '206,210,226', 7.5, 1 - 0.6 * q, now + n); }); Q.chain(76, 242, 262, 268, 8, { a: c, w: 2.2 }); Q.chain(342, 248, 300, 280, 6, { a: c, w: 2.2 }); smoke(204, 280, 180, 60, now, c, 4);
    },
    ruins({ s, now }) {
      const H = 180, k = ramp(s, 0.4, 5); land(H, 0.35); haze(200, 200, 300, 110, 1.2 * k, '236,104,54'); g.fillStyle = 'rgba(12,8,12,0.6)'; g.fillRect(L, H, R - L, 400);
      // 几座城只剩断墙，地上的火一直不灭；路过的人远远站住看
      for (const [cx, y, z] of [[96, 214, 0.8], [220, 208, 0.7], [330, 218, 0.9]]) at(cx, y, 0, () => { g.scale(z, z); for (let r = 0; r < 5; r++) for (let n = 0; n < 7; n++) { const top = [4, 3, 2, 0, 1, 3, 2][(n + Math.round(cx)) % 7]; if (r > top || (n === 3 && r < 2)) continue; block(-63 + n * 18, -13 * (r + 1), 18, 13, { seed: r * 3 + n, a: 0.85 }); } for (let n = 0; n < 4; n++) blaze(-45 + n * 30, 5, 20, 10 + 30 * k * (0.6 + RND[n][0] * 0.5), now + n, 0.4 + 0.6 * k, 3); }); smoke(220, 190, 260, 110, now, 0.7 * k, 5); const x = ramp(s, 1.4, 4.4); [[40, 254], [66, 262], [92, 254]].forEach(([a, b]) => good(lerp(a - 120, a, x), b, now, 0.4)); prints((t) => [lerp(-100, lerp(-60, 78, x), t), 268], 1, LAMP, 0.8, 0.09);
    },
    dream({ s, now }) {
      room(now, { FY: 192 }); const v = ramp(s, 0.8, 5); dark(0.35); mat(200, 256, 150); lamp(346, 150, now, 0.4, 0.9); box(328, 157, 38, 5, '#5a4230', WOOD, 1, 1);
      // 躺在席上做梦的人，每人头上翻出一团暗红的梦，越来越大，把上头几点光都遮住
      [[128, 48], [200, 34], [272, 48]].forEach(([a, b], n) => angel(a, b, now + n, 1 - 0.85 * v, 0.55)); [[104, 238], [168, 248], [232, 240], [296, 248]].forEach(([a, b], n) => { one(a, b, '176,112,110', 8.5, 0.55, now * 0.4 + n); for (let m = 0; m < 4; m++) { ell(a + 8 + m * 4, b - 14 - m * 11, 2 + m * 1.2, 1.6 + m); fill(`rgba(${EVIL},${0.7 * ramp(s, 0.2 + m * 0.3, 0.8 + m * 0.3)})`); } haze(a + 20, b - 86 - 24 * v, 70 * v + 10, 44 * v + 6, 1.3, EVIL); smoke(a + 20, b - 60, 80 * v + 10, 60 * v + 6, now, v, n + 2); });
    },
    michael({ s, now }) {
      const H = 200, v = ramp(s, 1, 3.4), w = ramp(s, 3.4, 6.4), M = (x) => 214 - 60 * Math.exp(-(((x - 200) / 130) ** 2)) - 6 * Math.sin(x * 0.05), p = []; sky(0.9); far(H, 0.5); for (let x = L; x <= R; x += 6) p.push([x, M(x)]); path(p); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c2547'); ink(PALE, 0.9, 1.4); god(200, -10, 260 * w + 40, now, 0.3 + 0.7 * w);
      // 山上一堆石头是坟；一边是天使长的光，一边是翻动的黑烟。他不还骂，只把话往上交给主
      for (let r = 0; r < 3; r++) for (let n = 0; n < 5 - r; n++) block(174 + r * 6 + n * 11, 156 - r * 9, 11, 9, { seed: n + r }); haze(96, 128, 130, 100, 0.8, '255,242,212'); angel(96, 136, now, 1, 1.25); smoke(312, 214, 130, 130, now, 1.4, 3); haze(312, 150, 90, 70, 0.6 * (1 - w), EVIL); words(292, 140, 116, 134, v, now, EVIL, { n: 10, bend: -26, r: 2.7, a: 1 - 0.7 * w }); words(104, 124, 196, 20, w, now, WARM, { n: 13, bend: -20, r: 2.8 });
    },
    three({ s, now }) {
      const H = 150; land(H, 0.7); const A = ramp(s, 0.2, 2.4), B = ramp(s, 2.4, 5), C = ramp(s, 5, 8), GRASS = '214,186,120', PURP = '196,160,214';
      // 三条走错的路从脚下分开：左边田里一块石头，旁边一圈熄了的光；中间一头驴、一袋银子；右边香炉倒着，地裂开
      const W = [(t) => [lerp(186, 70, t), lerp(300, 214, t ** 0.8)], (t) => [200 + Math.sin(t * 3) * 3, lerp(300, 214, t)], (t) => [lerp(214, 330, t), lerp(300, 214, t ** 0.8)]]; W.forEach((f, n) => { const w = (t) => lerp(15, 6, t), P = [], Q = []; for (let m = 0; m <= 12; m++) { const [x, y] = f(m / 12), d = w(m / 12); P.push([x - d, y + (n - 1) * d * 0.3]); Q.push([x + d, y - (n - 1) * d * 0.3]); } path([...P, ...Q.reverse()]); g.closePath(); fill('#4a3d48'); ink(CLAY, 0.55, 1); });
      const go = (n, k, c, q) => { const t = ease(cl(k)) * 0.8, [x, y] = W[n](t); prints(W[n], t, c, 1, 0.13); one(x, y - 5, c, 8, q, now + n); };
      // 该隐：田垄、麦茬、一块石头
      g.beginPath(); for (let r = 0; r < 4; r++) for (let n = 0; n < 10; n++) { const [u, w] = RND[(n + r * 10) % 60], x = 2 + n * 12.4 + r * 3 + u * 4, y = 172 + r * 13; g.moveTo(x, y); g.lineTo(x + 1.5, y - 10 - w * 7); g.moveTo(x, y); g.lineTo(x + 4.5, y - 8 - u * 5); } ink(GRASS, 0.95, 1.3); rock(42, 222, 40, 28); const d = ramp(A, 0.55, 0.8); one(110, 194, LAMP, 8, 1 - d, now); if (d > 0.3) { ring(110, 194, 8, LAMP, d, 1.8); } go(0, A, EVIL, 1);
      // 巴兰：驴停在路边，敞口的一袋银子
      X.donkey(176, 206, 0.74, 0, 1, 1); at(236, 222, 0, () => { haze(0, -10, 34, 26, 0.7 * B, '214,226,244'); shape([[-13, 0], [-20, -10, -12, -20], [-7, -25], [7, -25], [12, -20], [20, -10, 13, 0]]); g.closePath(); fill('#6a4a34'); ink(CLAY, 1, 1.4); ell(0, -25, 8, 2.8); fill('#1c1214'); ink(CLAY, 1, 1.1); for (const [a, b] of [[-3, -26], [3, -26], [0, -28]]) { ell(a, b, 3.4, 1.8); fill('#aab6cc'); ink('236,242,255', 1, 0.9); } for (const [a, b] of [[-24, 3], [-14, 6], [17, 4], [25, 7], [4, 7]]) { ell(a, b, 4.4, 2); fill('#aab6cc'); ink('236,242,255', 1, 1); } }); go(1, B, PURP, 1 - 0.55 * ramp(B, 0.6, 1));
      // 可拉：地裂开，香炉翻在裂口边，几点光掉进去
      const o = 17 * ramp(C, 0.1, 0.6) + 0.4, Z = [[318, 166, 0.15], [330, 176, 0.5], [320, 186, 0.8], [336, 198, 1], [324, 210, 1], [340, 222, 0.7], [334, 234, 0.1]]; path([...Z.map(([a, b, m]) => [a - o * m, b]), ...Z.slice().reverse().map(([a, b, m]) => [a + 1.5 + o * m, b])]); g.closePath(); fill('#04050b'); ink(STONE, 1, 1.5); if (C > 0) haze(330, 202, 40, 34, 0.5 * C, '226,110,70'); go(2, C, EVIL, 1 - ramp(C, 0.7, 1)); [[300, 178], [356, 180], [362, 200]].forEach(([a, b], n) => { const q = ramp(C, 0.35 + n * 0.12, 0.8 + n * 0.08); one(lerp(a, 330, q), lerp(b, 214, q * q), EVIL, 7, 1 - q, now + n); }); X.censer(374, 232, 34, now, 1 - 0.7 * C);
    },
    reef({ s, now }) {
      const Y = 156, k = ramp(s, 0, 4.4), v = ramp(s, 4.2, 6); sky(1); K.moon(70, 48, 0.8, 0); far(Y, 0.4); g.fillStyle = '#122a52'; g.fillRect(L, Y, R - L, 600); const x = lerp(40, 196, k), t = 0.2 * v;
      // 海面看着平平的，船上的人还在一起吃饭；水底下的礁石就在船底等着
      path([[180, 420], [196, 262], [214, 222], [226, 232], [240, 186], [252, 172], [262, 190], [278, 184], [292, 214], [306, 208], [330, 262], [350, 420]]); g.closePath(); fill('#0a1024'); ink('150,132,160', 0.95, 1.7); for (const [a, b, c, d] of [[240, 200, 234, 246], [264, 206, 272, 250], [292, 226, 300, 262]]) seg(a, b, c, d, PALE, 0.35, 1.1); at(x, Y + 6 + 5 * v, t, () => { boat(0, 0, 1.7, v > 0 ? 0 : now, 0); [-26, -8, 12, 28].forEach((d, n) => good(d, -16, now, 1 - 0.6 * v, 6.5)); loaf(2, -8, 7); }); for (let n = 0; n < 5; n++) { g.beginPath(); for (let m = L; m <= R; m += 12) g.lineTo(m, Y + n * 20 + Math.sin(m * 0.03 + now + n) * 2.4); ink(LAMP, 0.7 - n * 0.12, 1.1); } if (v > 0) for (let n = 0; n < 18; n++) { const [u, w] = RND[n + 8], q = (now * 0.8 + w) % 1; ell(236 + u * 40, Y + 2 - Math.sin(Math.PI * q) * 34 * v, 2.2, 2.4); fill(`rgba(226,236,255,${v * (1 - q)})`); }
    },
    cloud({ s, now }) {
      const H = 186, k = cl(s / 7.4); land(H, 0.5); g.fillStyle = 'rgba(84,62,50,0.55)'; g.fillRect(L, H, R - L, 400); for (let n = 0; n < 36; n++) { const [u, w, z] = RND[n + 20], x = L + u * (R - L), y = H + 12 + w * 66; path([[x, y], [x + 14, y + (z - 0.5) * 10], [x + 26, y + 2]]); ink('20,14,20', 0.9, 1.4); }
      // 干裂的田，人都抬头等雨；大云来了，又被风吹走，一滴也没落下
      for (let c = 0; c < 3; c++) { const cx = lerp(-150 + c * 130, 330 + c * 170, k), cy = 62 + c * 12; for (let n = 0; n < 9; n++) { const [u, w, z] = RND[c * 9 + n + 60]; haze(cx + (u - 0.5) * 130, cy + (w - 0.5) * 26, 70 + z * 26, 30 + z * 12, 1.15, '150,162,196'); } } for (let n = 0; n < 16; n++) { const [u, w] = RND[n + 90], q = (now * 0.42 + w) % 1, x = lerp(-80, 460, q); g.beginPath(); g.moveTo(x, 40 + u * 110); g.quadraticCurveTo(x + 24, 34 + u * 110, x + 52, 40 + u * 110); ink(PALE, 0.55 * Math.sin(Math.PI * q), 1.3); } const v = ramp(s, 4, 7); for (let n = 0; n < 12; n++) { const x = 70 + n * 24, h = 13, b = lerp(0.2, 1.3, v); g.beginPath(); g.moveTo(x, 216); g.quadraticCurveTo(x, 216 - h, x + Math.sin(b) * h, 216 - Math.cos(b) * h); ink(v > 0.5 ? '170,140,96' : LEAF, 1, 1.7); } [[100, 240], [160, 250], [222, 240], [286, 250]].forEach(([a, b]) => good(a, b, now, 0.6 * (1 - v)));
    },
    tree({ s, now }) {
      const H = 200, d = cl((s - 0.4) / 2.6), f = ease(cl((s - 3.2) / 2.6)); land(H, 0.6); far(H - 8, 0.5); ground(H - 6); for (const x of [60, 344]) olive(x, H + 2, 0.9, now);
      // 别的树还绿着，这一棵叶子落尽，一个果子也没有；风一推，连根翻倒在地上
      if (f > 0) { ell(196, H + 26, 34, 8); fill('#0a0c16'); ink(CLAY, 0.8, 1.1); } at(200 + 14 * f, H + 26, 1.38 * f, () => { const B = '132,100,76'; for (const [a, b, c] of [[-34, 14, -20], [-18, 24, -8], [2, 28, 4], [22, 22, 12], [36, 12, 22]]) { shape([[0, -6], [c, 4, a, b * (0.3 + 0.7 * f)]]); ink(B, 1, 4); } shape([[-8, 0], [-4, -40, -9, -74], [8, -76], [6, -40, 9, 0]]); g.closePath(); fill('#5a4232'); ink(B, 1, 1.6); for (const [a, b, c, e] of [[-6, -70, -52, -112], [-2, -72, -14, -132], [4, -72, 30, -128], [6, -66, 58, -100], [-30, -92, -34, -126], [36, -88, 48, -122]]) { shape([[a, b], [(a + c) / 2 - 4, (b + e) / 2 + 6, c, e]]); ink(B, 1, 3.4); } }); for (let n = 0; n < 22; n++) { const [u, w, z] = RND[n + 50], q = cl(d * 1.6 - z * 0.6), x = 146 + u * 108 + q * 40 * w, y = lerp(98 + w * 40, H + 24 + w * 26, q); at(x, y, n + q * 5, () => { shape([[-6, 0], [0, -4, 6, 0], [0, 4, -6, 0]]); g.closePath(); fill('#8a6a3c'); ink('214,170,100', 0.9, 0.8); }); }
    },
    waves({ s, now }) {
      sky(0.35); K.clouds(0.9, 0); const v = 0.45 + 0.55 * ramp(s, 0.4, 4.6), sh = ramp(s, 2, 6.4); water(0, 9, 1.3 * v, 168); 
      // 大浪一道道卷起来，看着很凶，拍到岸上只剩一滩脏泡沫
      for (let w = 0; w < 3; w++) { const cx = ((now * 34 + w * 190) % 560) - 90, h = (44 + w * 9) * v, y = 216 + w * 8; shape([[cx - 130, y + 12], [cx - 60, y + 6, cx - 30, y - h * 0.5], [cx - 8, y - h * 0.86, cx + 16, y - h], [cx + 14, y - h * 0.74, cx + 26, y - h * 0.56], [cx + 44, y - h * 0.1, cx + 96, y + 12]]); g.closePath(); fill('#1f4a80'); ink(LAMP, 0.95, 1.6); for (let n = 0; n < 20; n++) { const z = n / 20; ell(cx - 60 + z * 78, y - h * (0.32 + 0.68 * z ** 0.8) + 2 + (n % 2) * 2, 4.4, 2.4); fill('rgba(222,226,236,0.85)'); } for (const q of [0.3, 0.55]) { g.beginPath(); g.moveTo(cx - 60 * q - 10, y + 4); g.quadraticCurveTo(cx - 10, y - h * q, cx + 14, y - h * (0.5 + q * 0.6)); ink(LAMP, 0.4, 1); } for (let n = 0; n < 12; n++) { const [u, z] = RND[n + w * 12]; ell(cx + 8 + u * 34, y - h - 6 + z * 26 + u * 14, 2.8, 2.2); fill('rgba(214,210,200,0.9)'); } } shape([[L, 244], [60, 236, 200, 248], [330, 256, R, 240], [R, 700], [L, 700]]); g.closePath(); fill('#3a3038'); ink(CLAY, 0.8, 1.2); for (let n = 0; n < 110; n++) { const [u, w, z] = RND[n + 100]; if (z > sh * 1.1) continue; const r = 2 + w * 4; ell(L + u * (R - L), 246 + w * 18, r, r * 0.7); fill('rgba(150,142,128,0.75)'); ink('214,206,190', 0.7, 0.7); }
    },
    star({ s, now }) {
      sky(1); far(226, 0.5); ground(224); village(200, 230, 0.4, 0.7, now, 0.3); const k = cl(s / 7.6), A = [[60, 60], [100, 40], [142, 56], [186, 44], [214, 78], [170, 92], [118, 86]]; path([...A, A[2]]); ink(PALE, 0.35, 1); A.forEach(([x, y], n) => { haze(x, y, 20, 18, 0.9, '214,224,255'); light(x, y, 3.6 + 0.5 * Math.sin(now + n), '236,240,255', 1); });
      // 别的星各守各的位置，行路的人靠它们认方向；这几颗到处乱走，走进最黑的地方就看不见了
      { const q = g.createRadialGradient(390, 96, 0, 390, 96, 190); q.addColorStop(0, 'rgba(1,1,5,1)'); q.addColorStop(0.5, 'rgba(1,1,5,0.92)'); q.addColorStop(1, 'rgba(1,1,5,0)'); g.fillStyle = q; g.fillRect(150, -200, 700, 420); } for (let n = 0; n < 3; n++) { const F = (t) => [lerp(20 + n * 34, 372, t), 150 - n * 22 + Math.sin(t * (7 + n * 2) + n * 2) * 26 * (1 - t * 0.5) - t * 30], t = cl(k * 1.25 - n * 0.1); for (let m = 1; m < 26; m++) { const b = t - m * 0.016; if (b < 0) break; const [x, y] = F(b); ell(x, y, 2 - m * 0.06, 2 - m * 0.06); fill(`rgba(255,196,150,${0.7 * (1 - m / 26) * (1 - ramp(b, 0.66, 0.95))})`); } for (let m = 0; m < 60; m += 1) { const b = m / 60; if (b > t || b > 0.8) break; const [p, w] = F(b); ell(p, w, 1.1, 1.1); fill(`rgba(255,196,150,${0.42 * (1 - b)})`); } const [x, y] = F(t), a = 1 - ramp(t, 0.7, 0.98); haze(x, y, 30, 26, a, '255,170,130'); light(x, y, 5, '255,206,170', a); }
    },
    myriad({ s, now }) {
      const H = 206, k = ramp(s, 0.4, 5.4), v = ramp(s, 4, 7); sky(1); day(0.5 * k); far(H - 10, 0.7); god(200, 40, 80 + 260 * k, now, 0.3 + 0.7 * k); ground(H - 8); jesus(200, lerp(-20, 66, k), now, 1, 13);
      // 他来了，后头跟着数不清的光，满天都是；地上藏着黑的，一下全照出来
      HOST.forEach(([x, y, t], n) => { const q = ease(cl(k * 1.5 - RND[n][0] * 0.5)), X = lerp(200 + (x - 200) * 0.3, x, q), Y = lerp(-60, y, q); if (Math.hypot(X - 200, Y - 66) < 34) return; haze(X, Y, 20, 18, 0.8 * q, '255,242,212'); light(X, Y, 2.6 + RND[n][1] * 2.2, '255,246,224', q); }); [[70, 236], [130, 250], [200, 238], [266, 250], [330, 236]].forEach(([a, b], n) => { const c = n % 2; lump(a + 13, b + 4, 8, n, c ? v : 0); if (c) bad(a, b, now, 1 - 0.4 * v); else good(a, b, now, 0.4 + 0.6 * v); });
    },
    flatter({ s, now }) {
      room(now, { FY: 196 }); const v = ramp(s, 0.6, 3), w = ramp(s, 3.4, 6.6); lamp(60, 140, now, 1, 1.1); box(42, 147, 38, 5, '#5a4230', WOOD, 1, 1); mat(230, 262, 140);
      // 对着有钱的说满嘴好听的话，金闪闪的；一转手，钱袋就到了自己脚边
      one(292, 222, '184,140,236', 11, 1, now); bowl(326, 256, 1.2, 1, CLAY); bad(148, 230, now, 1, 10); words(160, 222, 280, 214, v, now, '255,214,120', { n: 16, bend: -54, r: 3.2 }); const q = w; for (let n = 0; n < 6; n++) { const t = ease(cl(q * 1.7 - n * 0.13)), x = lerp(318 + (n % 3) * 7, 112 + n * 9, t), y = lerp(240 - Math.floor(n / 3) * 4, 250 + (n * 5) % 9, t) - Math.sin(Math.PI * t) * 46; ell(x, y, 6, 3); fill('#c89a48'); ink(WARM, 1, 0.9); } [[70, 240], [92, 256]].forEach(([a, b]) => { good(a, b, now, 0.3 * (1 - w)); });
    },
    split({ s, now }) {
      const H = 178, k = ramp(s, 1.2, 5.4); land(H, 0.8); god(200, 20, 180, now, 1 - 0.6 * k); 
      // 本来围着一张席坐的一群人，中间裂开一道缝，越裂越宽，分成了两边
      const o = 44 * k, S = [[0, 172], [-9, 190], [6, 208], [-7, 226], [8, 246], [-4, 268], [4, 400]]; for (const d of [-1, 1]) K.at(d * o, 0, 0, () => { g.save(); path([...S.map(([a, b]) => [200 + a, b]), [200 + d * 200, 400], [200 + d * 200, 172]]); g.closePath(); g.clip(); mat(200, 256, 100); loaf(176, 238, 11); loaf(226, 240, 11); g.restore(); }); if (k > 0.01) { path([...S.map(([a, b]) => [200 + a - o, b]), ...S.slice().reverse().map(([a, b]) => [200 + a + o, b])]); g.closePath(); fill('#04050b'); path(S.map(([a, b]) => [200 + a - o, b])); ink(STONE, 0.95, 1.5); path(S.map(([a, b]) => [200 + a + o, b])); ink(STONE, 0.95, 1.5); } [[120, 222], [150, 206], [132, 250], [170, 222], [232, 222], [252, 206], [268, 250], [284, 224]].forEach(([a, b], n) => good(a + (a < 200 ? -1 : 1) * o * 1.05, b, now, 1 - 0.8 * k)); for (const d of [-1, 1]) bad(200 + d * (12 + o * 1.25), 196, now, 1, 8.5);
    },
    build({ s, now }) {
      const H = 212, k = cl((s - 0.2) / 5.4) * 5, v = ramp(s, 5, 7.4); sky(0.9); far(H - 12, 0.7); god(200, 14, 200 + 60 * v, now, 0.7 + 0.3 * v); ground(H); for (let n = 0; n < 8; n++) block(104 + n * 24, H - 2, 24, 18, { lit: 0.9, seed: n });
      // 金的根基早就立好了；他们一层层往上砌，一面做一面祷告，自己就住在这光里
      for (let r = 0; r < 5; r++) for (let n = 0; n < 7; n++) { if (r < 3 && n === 3) continue; const q = cl((k - r) * 1.6 - n * 0.08); if (q > 0) block(116 + n * 24, H - 2 - (r + 1) * 18 - 30 * (1 - ease(q)), 24, 18, { seed: r * 7 + n, a: q, lit: 0.12 + 0.4 * v }); } haze(200, 184, 70 * v + 1, 50 * v + 1, 1.4 * v, '255,214,140'); [[66, 246], [106, 256], [292, 256], [334, 246]].forEach(([a, b], n) => { good(a, b, now, 0.5 + 0.5 * v); for (let m = 0; m < 6; m++) { const q = (now * 0.2 + m / 6 + n * 0.17) % 1, x = lerp(a, 200, q * 0.7), y = lerp(b - 12, 40, q); ell(x, y, 1.8, 2.6); fill(`rgba(${WARM},${0.95 * Math.sin(Math.PI * q)})`); } });
    },
    doubt({ s, now }) {
      const H = 184, v = ramp(s, 2, 5.6), k = ramp(s, 0.6, 2.6); land(H, 0.8); god(330, 40, 170, now, 0.6 + 0.4 * v); road((t) => [lerp(60, 460, t), 250 - t * 30], 26, 16); const j = (1 - v), x = 176 + Math.sin(now * 1.6) * 20 * j;
      // 他在原地来回打转，光忽明忽暗；两个人走过来陪在旁边，慢慢就稳住了
      for (let n = 0; n < 12; n++) { const a = n * 0.9; ell(176 + Math.cos(a) * (18 + n), 254 + Math.sin(a) * 5, 2.4, 1.3); fill(`rgba(${LAMP},0.7)`); } haze(x, 236, 90 * v + 1, 60 * v + 1, 1.1 * v); one(x, 238, LAMP, 9.5, lerp(0.35 + 0.3 * Math.abs(Math.sin(now * 5)), 1, v), now); core(x, 238, 9.5, v); [[60, 230, 148, 230], [330, 238, 206, 230]].forEach(([a, b, c, d]) => { const X = lerp(a, c, k), Y = lerp(b, d, k); good(X, Y, now, 1, 9); words(X, Y - 4, x, 232, v, now + a, WARM, { n: 5, bend: -14, r: 2.4 }); });
    },
    snatch({ s, now }) {
      const H = 182, i = ramp(s, 0.4, 2), o = ramp(s, 2.6, 5), v = ramp(s, 4.8, 7); land(H, 0.4); haze(290, 200, 190, 130, 1.3, '236,104,54'); const x2 = lerp(300, 120, o), x1 = lerp(lerp(60, 276, i), 92, o), y = 236 - 8 * Math.sin(Math.PI * o);
      // 一个人陷在火里快灭了；另一个冲进去，一把带出来，两点光都还亮着
      for (let n = 0; n < 6; n++) blaze(226 + n * 28, 214 + (n % 2) * 10, 40, 74 + 14 * Math.sin(n * 2), now + n, 0.95, 4); one(x2, y + 4, LAMP, 9, 0.35 + 0.65 * v, now); core(x2, y + 4, 9, v); good(x1, y - 2, now, 1, 10); prints((t) => [lerp(270, x1, t), 256], o, LAMP, 1, 0.08); if (o > 0.1 && o < 1) for (let n = 0; n < 9; n++) { const [u, w] = RND[n + 3]; ell(x2 + 14 + u * 34, y - 8 + w * 20, 2, 2); fill(`rgba(255,170,90,${1 - o})`); } blaze(268, 262, 40, 40, now, 1, 4); blaze(328, 262, 44, 46, now + 2, 1, 4); haze(110, 234, 90 * v + 1, 60 * v + 1, 1.2 * v);
    },
    coat({ s, now }) {
      const H = 186, k = ramp(s, 0.4, 2.8), v = ramp(s, 3.2, 6.6); land(H, 0.8); god(110, 30, 190, now, 0.6 + 0.4 * v); 
      // 沾满泥的旧衣服叠着丢在火堆边，不去碰它；人却被扶到另一头，坐下来，身上干干净净
      cloth(316, 250, 1.25, '#5a4a52', '150,130,140'); for (let n = 0; n < 7; n++) { const [u, w] = RND[n + 12]; haze(292 + u * 50, 226 + w * 24, 16, 10, 1.8, '26,14,14'); } blaze(316, 226, 54, 50 * v + 1, now, v, 4); const x = lerp(256, 124, k); one(x, 236, LAMP, 9, 0.4 + 0.6 * v, now); core(x, 236, 9, v); for (let n = 0; n < 4; n++) lump(x - 6 + n * 4, 240 - (n % 2) * 6, 4, n, 1 - ramp(s, 1.8 + n * 0.4, 2.6 + n * 0.4)); good(lerp(214, 88, k), 232, now, 1, 9); good(lerp(200, 156, k), 246, now, 1, 8); jar(64, 256, 28, 1); prints((t) => [lerp(256, x, t), 254], 1, LAMP, 1, 0.09); haze(122, 234, 100 * v + 1, 60 * v + 1, 1.1 * v);
    },
    keep({ s, now }) {
      const T = (x) => 244 - 104 * ease(cl((x - 20) / 320)), k = cl((s + 0.3) / 7.6), p = []; sky(0.9); far(214, 0.4); god(360, 48, 140 + 110 * k, now, 0.6 + 0.4 * k); g.fillStyle = '#070a14'; g.fillRect(L, 214, R - L, 500); for (let x = L; x <= R; x += 8) p.push([x, T(x)]); path([...p, [R, T(R) + 13], ...p.slice().reverse().map(([x, y]) => [x, y + 14 + 5 * Math.sin(x * 0.09)])]); g.closePath(); fill('#2c375c'); ink(STONE, 0.95, 1.4);
      // 窄窄的石脊，两边都是深谷；底下一直有金光托着，他们一个也没有掉下去
      const X = lerp(40, 316, ease(k)); haze(X - 40, T(X - 40) + 12, 110, 40, 1.2); for (let n = 0; n < 4; n++) { const x = X - n * 28, y = T(x) - 10, w = n === 1 ? Math.sin(now * 3) * 4 * (1 - ramp(s, 3, 5)) : 0; good(x + w, y, now, 0.5 + 0.5 * k, 8.5); for (let m = 0; m < 4; m++) { const a = Math.PI * (0.2 + m * 0.2); ell(x + Math.cos(a) * 15, y + Math.sin(a) * 13, 2, 2); fill(`rgba(${WARM},1)`); } } for (const [a, b, r] of [[96, 2, 6], [190, 2, 7], [270, 2, 6]]) rock(a, T(a) + b, r, a % 7, '#46527c');
    },
    glory({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 5.6); sky(1); day(0.7 * k); far(H - 8, 0.8); god(200, 74, 120 + 300 * k, now, 1); ground(H); haze(200, 74, 320 * k + 1, 150 * k + 1, k);
      // 从很早以前就亮着，亮到现在，还一直亮下去；人都站在这光跟前，欢欢喜喜的
      for (let n = 0; n < 70; n++) { const [u, w, z] = RND[n + 120], q = (now * 0.1 + z) % 1, a = u * TAU, d = 20 + q * (120 + w * 200); ell(200 + Math.cos(a) * d * 1.3, 74 + Math.sin(a) * d * 0.62, 1.9, 1.9); fill(`rgba(${WARM},${k * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 13; n++) { const x = -40 + n * 40 + RND[n][0] * 14, y = 236 + RND[n][1] * 24, h = ramp(s, 1.4 + RND[n][2] * 2.4, 3 + RND[n][2] * 2.4); good(x, y - 7 * h * Math.abs(Math.sin(now * 2.2 + n)), now, h, 8); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
