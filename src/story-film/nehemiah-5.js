// 《尼希米记》第 5 章故事版的画面：借债卖儿女的穷人、当天就还回去的田、抖空的衣襟、省长的桌子。人物颜色与布景见 nehemiah-1.js。
// 穷人 灰蓝白，他们的孩子 小而亮的暖白，放债的贵族 淡紫，祭司 暖白。欠债画成东西被拉到淡紫色那一边，还债画成光照回原来的家。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { NOBLE, POOR, PRIEST, RND, STONE, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '百姓和他们的妻子大声呼喊', set: 'outcry', dur: 7, p: {} },
  { at: '人口很多', set: 'mouths', dur: 7, p: {} },
  { at: '抵押出去', set: 'pledge', dur: 7.5, p: {} },
  { at: '为了交王的税', set: 'tax', dur: 7.5, p: {} },
  { at: '正强迫自己的儿女去做奴隶', set: 'children', dur: 8, p: {} },
  { at: '尼希米听见这些话', set: 'angry', dur: 6, p: {} },
  { at: '都在向自己的兄弟放债取利', set: 'accuse', dur: 7.5, p: {} },
  { at: '你们现在却要卖自己的兄弟', set: 'sold', dur: 8, p: {} },
  { at: '让我们都放下这样取利的事吧', set: 'laydown', dur: 7, p: {} },
  { at: '求你们今天就把他们的田地', set: 'restore', dur: 8, p: {} },
  { at: '让他们当面起誓', set: 'oath', dur: 7, p: {} },
  { at: '他抖了抖怀里的衣襟', set: 'shake', dur: 7.5, p: {} },
  { at: '他和他的兄弟一直没有吃', set: 'untouched', dur: 7.5, p: {} },
  { at: '使百姓的担子很沉重', set: 'burdens', dur: 8, p: {} },
  { at: '他自己也在这道城墙的工程上出力', set: 'himself', dur: 7, p: {} },
  { at: '每天有一百五十个', set: 'table', dur: 8, p: {} },
  { at: '求你记得我为这百姓做的一切事', set: 'remember', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, seg, sky } = K;
  const W = walls(K), { U, above, box, curve, day, fade, folks, haze, land, motes, neh, one, prints, pts, run, sack, say, shape, stones } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], KID = '255,236,196';
  /** 一小堆银子：剪碎的银块，不是硬币 */
  const silver = (x, y, n, k = 1, seed = 0) => { for (let m = 0; m < n; m++) { const u = x + (rnd(seed + m) - 0.5) * 34 * k, v = y - rnd(seed + m + 40) * 9 * k * (1 - Math.abs(u - x) / (18 * k)), r = (3 + rnd(seed + m + 80) * 2.4) * k; shape([[u - r, v], [u - r * 0.5, v - r], [u + r * 0.8, v - r * 0.8], [u + r, v + r * 0.2], [u, v + r * 0.5]]); g.closePath(); fill('#9aa6c4'); ink('240,246,255', 1, 0.9); } };
  /** 一块田：斜着躺在地上的垄沟；green 长得好不好 */
  const field = (x, y, k, green) => at(x, y, 0, () => { g.scale(k, k); shape([[-34, 0], [-22, -26], [30, -26], [38, 0]]); g.closePath(); fill(green > 0.5 ? '#3a4a34' : '#3a3030'); ink('196,176,130', 0.9, 1.1); for (let n = 0; n < 8; n++) { const u = -28 + n * 8.6; seg(u, -1, u * 0.76, -25, '196,176,130', 0.4, 0.8); for (let m = 0; m < 4; m++) { const v = -4 - m * 6, w = lerp(u, u * 0.76, m / 4); if (green > 0.05) for (const e of [-1, 0, 1]) seg(w, v, w + e * 2, v - 2 - 6 * green, '176,214,130', 0.9 * green, 1); } } if (green < 0.4) for (const [a, b, c, d] of [[-20, -4, -8, -13], [-8, -13, 4, -9], [10, -20, 20, -8]]) seg(a, b, c, d, '20,14,16', 0.9 * (1 - green), 1.6); });
  /** 田、葡萄园、橄榄树、房子；own 照在上面的是哪种光 */
  const holdings = (now, g0, c, a) => { [[62, 206], [156, 206], [246, 206], [338, 206]].forEach(([x, y], n) => haze(x, y - 16, 56, 38, 0.9 * (Array.isArray(a) ? a[n] : a), c)); field(62, 208, 1, g0); W.vine(156, 208, 1.05, now); W.olive(246, 208, 0.95, now); U.house(338, 208, 60, 46, 0.2 + 0.7 * g0); };
  const poor = (x, y, now, r = 6, a = 1) => one(x, y, POOR, r, a, now), noble = (x, y, now, r = 8, a = 1) => { haze(x, y, 44, 34, 0.55 * a, NOBLE); one(x, y, NOBLE, r, a, now); };
  return {
    outcry({ now, s }) {
      const t = ramp(s, 0.2, 5); sky(0.9); land(140); run(-420, 820, 186, 96, 0.6, { seed: 3 }); U.house(330, 196, 100, 78, 1); for (const [x, y] of [[300, 220], [334, 226], [366, 218]]) noble(x, y, now); for (let n = 0; n < 24; n++) { const x = lerp(-70, 24, t) + rnd(n * 2 + 7) * 200, y = 212 + (n / 24) * 50 + rnd(n + 9) * 8; one(x, y, n % 3 === 1 ? '216,190,214' : POOR, 5.6, 1, now); if (n % 5 === 0) say(x, y, -0.7, now + n * 0.3, '216,226,246', t, 34, 8, 0.45); }
    },
    mouths({ now, s }) {
      // 一间小屋，许多张嘴，盆底只剩一点粮食
      const t = ramp(s, 0.4, 5.6); sky(0.8); land(130); W.cam(1.5, 200, 178, 148, () => { box(98, 90, 204, 118, '#1c2442', PALE, 0.7, 1.4); seg(90, 90, 310, 90, STONE, 1, 3); W.lamp(122, 132, now, lerp(1, 0.55, t), 0.8); at(200, 206, 0, () => { shape([[-24, -13], [-20, 0, -8, 0], [8, 0], [20, 0, 24, -13]]); g.closePath(); fill('#6a4632'); ink('226,160,110', 1, 1.4); ell(0, -13, 24, 5); fill('#2a1c18'); ink('226,160,110', 1, 1.2); for (let n = 0; n < Math.round(lerp(26, 5, t)); n++) { ell((rnd(n) - 0.5) * 30, -12 + (rnd(n + 30) - 0.5) * 5, 1.4, 1); fill('#e8c87c'); } }); poor(146, 186, now, 7.5); one(168, 178, '216,190,214', 7, 1, now); for (let n = 0; n < 7; n++) one(232 + (n % 4) * 15, 184 + Math.floor(n / 4) * 13 + 2 * Math.sin(now * 2 + n), KID, 4.2, lerp(1, 0.6, t), now); jar(284, 206, 24); });
    },
    pledge({ now, s }) {
      // 田、葡萄园、房子一样样照上别人的颜色；换来的只是一小袋粮食
      const t = ramp(s, 0.6, 6.4); sky(0.8); land(150); holdings(now, 0.25, NOBLE, [0, 1, 2, 3].map((n) => ramp(t, n * 0.18, n * 0.18 + 0.35))); for (let n = 0; n < 4; n++) { const x = [62, 156, 246, 338][n], a = ramp(t, n * 0.18, n * 0.18 + 0.35); noble(x + 30, lerp(140, 176, a), now, 7, a); poor(x - 22, lerp(214, 238, a), now, 6.5, lerp(1, 0.6, a)); } sack(200, 262, lerp(0.3, 0.8, t)); 
    },
    tax({ now, s }) {
      // 银子从一家家门口流向远处的王宫
      const t = ramp(s, 0.4, 7); sky(0.9); land(116); U.palaceFar(320, 118, 0.62, now); for (const [x, y] of [[30, 200], [104, 226], [40, 262]]) U.house(x, y, 52, 38, lerp(0.9, 0.25, t)); const Q = [[36, 206], [112, 232], [52, 266]]; Q.forEach(([a, b], i) => { const P = curve([a + 20, b], [180, 250 - i * 10], [270, 210], [322, 126]); for (let n = 0; n < 7; n++) { const q = cl(t * 1.5 - n * 0.09 - i * 0.05); if (q > 0 && q < 1) { const [x, y] = P(q); silver(x, y, 2, lerp(1, 0.5, q), n * 5); } } poor(a + 14, b + 4, now, 6.5, lerp(1, 0.55, t)); }); fade(ramp(t, 0.5, 1), () => silver(322, 128, 14, 1.1, 90)); noble(206, 262, now, 8); silver(236, 268, Math.round(lerp(14, 3, t)), 0.9, 20);
    },
    children({ now, s }) {
      // 孩子一个个走到债主的门里去，自己家的灯暗下来
      const t = ramp(s, 0.8, 7); sky(0.9); land(140); U.house(70, 200, 84, 56, lerp(0.8, 0.08, t)); U.house(326, 196, 120, 88, 1); noble(276, 190, now, 9); poor(88, 218, now, 7.5, lerp(1, 0.7, t)); one(110, 222, '216,190,214', 7, lerp(1, 0.7, t), now); W.tears(110, 222, 248, now, t); for (let n = 0; n < 4; n++) { const q = cl(t * 1.5 - n * 0.17), P = curve([126, 232], [180, 250], [250, 246], [302, 200]); prints(P, q, KID, 0.9, 0.07); if (q < 0.99) one(...P(q), KID, 4.6, 1, now); else one(302 + n * 7, 186, KID, 3.4, 0.35, now); }
    },
    angry({ now, s }) {
      const t = ramp(s, 0.2, 4); sky(0.8); land(150); run(-420, 820, 196, 96, 0.6, { seed: 5 }); const k = 1 + 0.06 * Math.sin(now * 6) * t; haze(200, 220, 190 * k, 110 * k, 1.1 * t, '255,120,70'); neh(200, 222, lerp(11, 17, t) * k, now); folks(pts(10, 70, 244, 60, 12, 2), now, { r: 5.4, c: POOR }); for (let n = 0; n < 14; n++) { const q = (now * 0.5 + n / 14) % 1, a = -Math.PI * (0.1 + 0.8 * rnd(n)); ell(200 + Math.cos(a) * (18 + q * 70), 222 + Math.sin(a) * (18 + q * 64), 1.8 * (1 - q) + 0.4, 2.2 * (1 - q) + 0.4); fill(`rgba(255,150,90,${t * (1 - q)})`); }
    },
    accuse({ now, s }) {
      // 大会：众人围成一圈，淡紫的几个留在中间
      const t = ramp(s, 0.4, 5.4); day(0.25); land(120); for (const [x, w, h] of [[-60, 70, 40], [30, 66, 44], [330, 66, 42], [420, 70, 44]]) U.house(x, 158, w, h, 0.4); for (let n = 0; n < 44; n++) { const a = lerp(-0.16, 1.16, (n + rnd(n)) / 44) * Math.PI, d = lerp(2.2, 1, ramp(t, rnd(n) * 0.4, rnd(n) * 0.4 + 0.6)), k = 1 + 0.55 * rnd(n + 60); one(200 + Math.cos(a) * 132 * d * k, 212 + Math.sin(a) * 34 * d * k, n % 3 ? POOR : LAMP, 5.4, 1, now); } for (let n = 0; n < 5; n++) noble([232, 256, 246, 274, 268][n], [206, 212, 226, 202, 224][n], now, lerp(8.5, 6.5, t)); neh(160, 212, 13, now); say(160, 212, 0, now, GOLD, ramp(s, 3, 4.4), 46, 18, 0.5);
    },
    sold({ now, s }) {
      // 左边：花银子把人从外族那里赎回来；右边：又有人把他们卖出去
      const t = ramp(s, 0.4, 7.2); sky(0.9); land(130); for (const [x, y] of [[20, 152], [64, 146]]) W.booth(x, y, 0.62, 0.5); W.booth(360, 150, 0.7, 0.5); run(136, 268, 200, 80, 0.6, { seed: 8 }); neh(110, 236, 11, now); for (let n = 0; n < 4; n++) { const q = cl(t * 2.2 - n * 0.16), P = curve([44, 164], [60, 210], [110, 214], [158 + n * 14, 224]); silver(lerp(100, 44, q), lerp(240, 170, q), q < 1 ? 2 : 0, 0.8, n * 3); one(...P(q), POOR, 5.8, 1, now); } for (let n = 0; n < 4; n++) { const q = cl(t * 2.2 - 1.1 - n * 0.16), P = curve([214 + n * 12, 226], [280, 240], [340, 210], [352 + n * 5, 160]); prints(P, q, POOR, 0.9, 0.1); one(...P(q), POOR, 5.8, lerp(1, 0.45, q), now); } noble(268, 246, now, 9); noble(296, 254, now, 8); silver(284, 270, Math.round(lerp(2, 14, t)), 0.9, 60);
    },
    laydown({ now, s }) {
      // 他先把自己放出去的粮食和银子搁下
      const t = ramp(s, 0.6, 5.6); day(0.3); land(144); run(-420, 820, 186, 96, 0.6, { seed: 12 }); neh(116, 222, 13, now); for (let n = 0; n < 4; n++) { const a = ramp(t, n * 0.14, n * 0.14 + 0.4); sack(158 + n * 24, lerp(206, 262, a), 0.86); } silver(270, 264, 12, 1, 9); for (const [x, y, k] of [[310, 218, 1], [340, 226, 2], [368, 216, 3]]) { noble(x, y, now, 8); const a = ramp(t, 0.4 + k * 0.08, 0.7 + k * 0.08); fade(0.4 + 0.6 * a, () => sack(x + 2, lerp(238, 268, a), 0.66)); }
    },
    restore({ now, s }) {
      const t = ramp(s, 0.6, 7), A = [0, 1, 2, 3].map((n) => ramp(t, n * 0.16, n * 0.16 + 0.35)); day(0.2 + 0.35 * t); land(150); above(200, 0.4 * t, now); holdings(now, lerp(0.25, 1, t), LAMP, A); [62, 156, 246, 338].forEach((x, n) => { noble(lerp(x + 30, x + 46, A[n]), lerp(178, 130, A[n]), now, 7, 1 - A[n]); poor(x - 20, lerp(250, 222, A[n]), now, 6.8); one(x - 4, lerp(256, 228, A[n]), KID, 4.4, A[n], now); }); for (const [x, h] of [[118, 24], [138, 20], [286, 22]]) fade(t, () => jar(x, 262, h)); fade(t, () => { sack(200, 264, 0.8); silver(238, 266, 9, 0.9, 5); });
    },
    oath({ now, s }) {
      const t = ramp(s, 0.4, 5); day(0.25); land(130); above(110, 0.5 * t, now); W.shrine(110, 184, 0.94, now, { fire: 1 }); for (const x of [146, 174, 202]) { haze(x, 214, 34, 28, 0.6, PRIEST); one(x, 214, PRIEST, 7.5, 1, now); } for (let n = 0; n < 6; n++) { const q = ramp(t, n * 0.07, n * 0.07 + 0.5); noble(lerp(420, 232 + n * 23, q), 232 + (n % 2) * 14, now, 7.5); if (q > 0.95) say(232 + n * 23, 232 + (n % 2) * 14, -2.3, now + n * 0.2, NOBLE, 0.8, 26, 9, 0.4); } neh(110, 246, 12, now); folks(pts(8, 40, 246, 40, 12, 6), now, { r: 5, c: POOR });
    },
    shake({ now, s }) {
      // 近看外袍的前襟：兜着的粮食、银块一抖全落下去，布空了
      const t = ramp(s, 1.2, 5.4), w = Math.sin(now * 9) * 7 * ramp(s, 0.6, 1.4) * lerp(1, 0.5, ramp(s, 4.6, 6.6)); day(0.2); land(150); neh(70, 128, 16, now); W.cam(1, 200, 150, 150, () => { const Y = (u) => 116 + w * Math.sin(u * 5 + now * 4) + 60 * (1 - (2 * u - 1) ** 2) * lerp(0.62, 0.1, ramp(s, 1, 2.6)); g.beginPath(); for (let n = 0; n <= 24; n++) { const u = n / 24; g.lineTo(118 + u * 190, Y(u)); } for (let n = 24; n >= 0; n--) { const u = n / 24; g.lineTo(110 + u * 206, Y(u) + 44 + 4 * Math.sin(u * 22 + now * 3)); } g.closePath(); fill('#8d8570'); ink('255,240,206', 1, 1.6); for (let n = 1; n < 15; n++) { const u = n / 15 + 0.012 * Math.sin(n * 5); seg(118 + u * 190, Y(u) + 1, 111 + u * 204, Y(u) + 43, n % 2 ? '60,52,44' : '255,240,206', n % 2 ? 0.6 : 0.45, n % 2 ? 2.4 : 1); } for (let m = 3; m < 5; m++) { g.beginPath(); for (let n = 0; n <= 24; n++) { const u = n / 24; g.lineTo(116 + u * 194, Y(u) + m * 9); } ink(m === 4 ? '190,120,84' : '255,226,170', m === 4 ? 0.9 : 0.35, m === 4 ? 2 : 1); } for (let n = 0; n <= 16; n++) { const u = n / 16, y = Y(u) + 45 + 4 * Math.sin(u * 22 + now * 3); seg(112 + u * 202, y, 111 + u * 202, y + 8, '255,226,170', 0.9, 1.2); } for (let n = 0; n < 46; n++) { const u = 0.2 + 0.6 * rnd(n), q = cl(t * 1.7 - rnd(n + 50) * 0.7), x = 118 + u * 190 + (rnd(n + 90) - 0.5) * 60 * q, y = q <= 0 ? Y(u) - 4 - 6 * rnd(n + 20) : lerp(Y(u) - 6, 250 + 14 * rnd(n + 20), q * q) - 30 * Math.sin(Math.PI * q) * (1 - q); if (n % 4) { ell(x, y, 2.6, 1.8); fill('#e8c87c'); } else silver(x, y, 1, 1, n); } }); folks(pts(16, 200, 280, 190, 8, 4), now, { r: 5 });
    },
    untouched({ now, s }) {
      // 省长的口粮堆在那里没有动，太阳一圈圈过去；后来又回到百姓门口
      const t = cl(s / 7.2), a = (t * 4) % 1, k = ramp(s, 3.4, 7); day(t >= 1 ? 0.3 : 0.2 + 0.5 * Math.sin(a * Math.PI)); if (t < 1) { const th = Math.PI * (1 - a), x = 200 + Math.cos(th) * 180, y = 96 - Math.sin(th) * 80; haze(x, y, 60, 50, 1); ell(x, y, 10, 10); fill('#f4d48c'); } land(130); U.house(96, 190, 116, 74, 0.9); for (const x of [258, 318, 378]) U.house(x, 172, 50, 36, lerp(0.3, 1, k)); neh(58, 226, 12, now); folks([[30, 238], [84, 240]], now, { r: 7, c: '255,214,150' }); for (let n = 0; n < 6; n++) { const q = cl(k * 1.5 - n * 0.09), x0 = 122 + (n % 3) * 20, y0 = 262 - Math.floor(n / 3) * 14, x = lerp(x0, 250 + n * 25, q), y = lerp(y0, 196 + (n % 2) * 10, q) - 16 * Math.sin(Math.PI * q); n % 2 ? jar(x, y, 24) : sack(x, y, 0.72); } for (const x of [246, 306, 366]) poor(x, 190, now, 6, 0.5 + 0.5 * k);
    },
    burdens({ now, s }) {
      // 从前：口袋和酒罐一趟趟往大房子里搬。后来：担子放下了
      const t = ramp(s, 3.6, 7); day(0.15 + 0.3 * t); land(130); U.house(324, 184, 130, 92, lerp(1, 0.4, t)); noble(300, 206, now, 9, 1 - t); for (let n = 0; n < 7; n++) { const q = (Math.min(s, 3.8) * 0.13 + n / 7) % 1, x = lerp(-20, 290, q), y = 244 - 26 * q; poor(x, y + 6 * (1 - t), now, 6, lerp(0.55, 1, t)); const d = lerp(-15, 10, t); if (n % 2) sack(x + 4 + 14 * t, y + d + 6 * t, lerp(1.05, 0.7, t)); else jar(x + 4 + 14 * t, y + d + 6 * t, lerp(30, 22, t)); } fade(1 - t, () => silver(262, 214, 10, 1, 7)); if (t > 0.01) { neh(70, 210, 12, now, t); above(70, 0.5 * t, now); }
    },
    himself({ now, s }) {
      const t = ramp(s, 0.2, 6.4); day(0.4); land(138); run(-420, 820, 196, 96, (x) => lerp(0.62, 0.95, cl(t * 1.4 - Math.abs(x - 190) / 600)), { seed: 21 }); for (let n = 0; n < 9; n++) { const q = (now * 0.15 + n * 0.37) % 1, k = q < 0.62 ? q / 0.62 : 1 - (q - 0.62) / 0.38, x = -40 + n * 56 + 10 * k; one(x, lerp(254, 216, k), LAMP, 5.4, 1, now); if (q < 0.62) stones(x + 18, lerp(262, 224, k), 6, 1, n * 9); } { const q = (now * 0.2) % 1, k = q < 0.62 ? q / 0.62 : 1 - (q - 0.62) / 0.38, x = lerp(150, 186, k), y = lerp(250, 214, k); neh(x, y, 11, now); if (q < 0.62) at(x + 26, y + 14, 0, () => { g.scale(1.7, 1.7); stones(0, 0, 6, 1, 40); }); } W.mortar(300, 270, 0.9); W.hammer(96, 268, 0.9, -0.1);
    },
    table({ now, s }) {
      const t = ramp(s, 0.4, 7); sky(0.9); land(100); for (const x of [-60, 60, 340, 460]) W.lamp(x, 92, now, 1, 0.8); for (const [y, k, n0] of [[150, 0.7, 0], [194, 0.85, 1], [246, 1, 2]]) { box(-420 + n0, y, 1240, 9 * k, '#7a5232', '236,190,130', 1, 1.1); for (let n = -7; n < 17; n++) { const x = 20 + n * 46 + n0 * 14; U.dish(x, y, 0.42 * k + 0.1, n + 20); } for (let n = -9; n < 26; n++) { const a = ramp(t, rnd(n + n0 * 40 + 50) * 0.7, rnd(n + n0 * 40 + 50) * 0.7 + 0.25), x = 4 + n * 31 * k + 8 * rnd(n + 20); one(x, y + lerp(34, 16, a) * k, n % 7 === 3 ? '244,206,168' : LAMP, 5 * k, a, now); } } neh(200, 134, 11, now); W.ox(66, 116, 0.42, 0); for (let n = 0; n < 6; n++) W.sheep(112 + n * 15, 116 + (n % 2) * 4, 0.3, 0, 0);
    },
    remember({ now, s }) {
      const t = ramp(s, 0.6, 6); sky(1); above(200, t, now); land(150); for (const [x, y] of [[40, 186], [108, 180], [292, 180], [360, 186], [-40, 184], [440, 184]]) { U.house(x, y, 52, 38, 0.3 + 0.7 * t); poor(x - 8, y + 14, now, 5.6); one(x + 8, y + 16, KID, 4.2, 1, now); } neh(200, 234, 13, now); motes(200, 222, 10, lerp(30, 180, t), -1.95, -1.19, now, 1, { n: 32, flow: 0.12, k: 1.4 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
