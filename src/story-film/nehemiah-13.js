// 《尼希米记》第 13 章故事版的画面：被占的库房、丢下不管的殿、安息日关上的门，和最后一句祷告。人物颜色与布景见 nehemiah-1.js。
// 打人、拔头发那一段不画动作，只画他发怒的光、退开的人和举起来起誓的手。
import { GOLD, LAMP, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEVI, NOBLE, PRIEST, RND, TOB, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '亚扪人和摩押人永远不可进入', set: 'read', dur: 7, p: {} },
  { at: '还雇了巴兰来咒诅他们', set: 'curse', dur: 8, p: {} },
  { at: '就把所有混杂的人从以色列人里分了出去', set: 'apart', dur: 8, p: {} },
  { at: '给多比雅准备了一间大屋子', set: 'room', dur: 7.5, p: {} },
  { at: '那时尼希米回波斯王那里去了', set: 'away', dur: 7.5, p: {} },
  { at: '把多比雅家里所有的东西都扔了出去', set: 'throw', dur: 8, p: {} },
  { at: '都逃回自己的田地去了', set: 'left', dur: 7.5, p: {} },
  { at: '为什么上帝的殿被丢下不管了', set: 'again', dur: 8, p: {} },
  { at: '在安息日踩榨葡萄', set: 'trade', dur: 8, p: {} },
  { at: '城门一暗下来', set: 'shut', dur: 7.5, p: {} },
  { at: '商人在城外过了一两夜', set: 'outside', dur: 8, p: {} },
  { at: '有一半不会说犹大话', set: 'tongue', dur: 7.5, p: {} },
  { at: '尼希米和他们争辩', set: 'swear', dur: 7.5, p: {} },
  { at: '是参巴拉的女婿', set: 'drive', dur: 7.5, p: {} },
  { at: '这卷书最后一句', set: 'remember', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, seg, sky } = K;
  const W = walls(K), { U, above, box, circuit, curve, day, fade, haze, land, motes, neh, one, portal, prints, run, sack, say, shape, sheaf, tob } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], ROSE = '250,216,226', KID = '255,236,196', MIX = { 2: '120,206,186', 5: '214,178,110', 7: '120,206,186' }, WINE = '150,70,110', TRADER = '236,190,140';
  /** 剖开的一间大屋子，(x, y) 底边中点 */
  const chamber = (x, y, w, h, now, lit) => { box(x - w / 2, y - h, w, h, '#1c2442', '214,204,186', 0.9, 1.6); seg(x - w / 2 - 8, y - h, x + w / 2 + 8, y - h, '214,204,186', 1, 5); if (lit > 0) haze(x, y - h * 0.45, w * 0.6, h * 0.6, 0.8 * lit); W.lamp(x, y - h + 24, now, lit, 0.9); };
  /** 多比雅的家具：木榻、矮桌、箱子、卷起的毯子。i 0–3 */
  const goods = (i, x, y, rot = 0) => at(x, y, rot, () => { if (i === 0) { box(-32, -16, 64, 7, '#7a5232', '236,190,130', 1, 1.2); box(-32, -22, 64, 6, '#7a3f3a', '240,170,140', 1, 1.1); for (const u of [-28, 24]) box(u, -9, 5, 9, '#6a452c', '236,190,130', 1, 1); } else if (i === 1) { box(-18, -20, 36, 5, '#7a5232', '236,190,130', 1, 1.2); for (const u of [-14, 10]) seg(u + 2, -15, u + (u < 0 ? -2 : 6), 0, '236,190,130', 1, 2.4); jar(0, -20, 14); } else if (i === 2) { box(-17, -22, 34, 22, '#6a452c', '236,190,130', 1, 1.4); seg(-17, -14, 17, -14, '236,190,130', 0.9, 1.4); } else { g.beginPath(); g.roundRect(-24, -11, 48, 11, 5); fill('#8a4a42'); ink('240,170,140', 1, 1.3); for (const u of [-14, 0, 14]) seg(u, -11, u, 0, '255,214,160', 0.9, 1.6); } });
  const stores = (x, y, n, a) => fade(a, () => (n % 3 === 1 ? sack(x, y, 0.72) : n % 3 === 2 ? sheaf(x, y, 0.9) : jar(x, y, 28)));
  const fish = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-11, 0], [0, -7, 9, 0], [15, -5], [14, 5], [9, 0], [0, 6, -11, 0]]); g.closePath(); fill('#7a90b4'); ink('220,234,255', 1, 1); });
  const O = { cy: 146, rx: 164, ry: 72, H: 27 }, city = (now, o) => circuit(now, { ...O, h: () => 1, gate: () => 1, houses: 0.8, lit: 1, ...o });
  return {
    read({ now, s }) {
      // 城墙前打开摩西的书，听的人一片片静下来，光照在书上
      const t = ramp(s, 0.3, 5.4); day(0.45); above(200, 0.6 * t, now); land(126); run(-420, 820, 166, 74, 1, { seed: 12 }); haze(200, 150, 120, 60, 0.9 * t); U.scroll(200, 148, lerp(40, 150, ramp(s, 0.2, 2.6)), 74, { t }); for (const [x, c] of [[104, PRIEST], [298, LEVI], [320, LEVI]]) one(x, 172, c, 8, 1, now); for (let n = 0; n < 52; n++) { const x = 200 + (rnd(n) - 0.5) * 720, y = 208 + (n / 52) * 52 + 6 * rnd(n + 60), k = ramp(t, rnd(n + 20) * 0.6, rnd(n + 20) * 0.6 + 0.4); one(x, y, MIX[n % 9] ?? (n % 3 === 1 ? ROSE : LAMP), 5.6, lerp(0.4, 1, k), now); }
    },
    curse({ now, s }) {
      // 山上的暗红话语飘下来，到营地上空，一片片变成金的
      const t = ramp(s, 0.2, 7); sky(1); land(140); above(210, 0.8 * ramp(t, 0.3, 1), now); W.mount(20, 66, 210, 146); one(28, 62, '186,120,200', 9, 1, now); for (const [x, c] of [[60, '214,110,90'], [82, '214,130,90']]) one(x, 80, c, 7, 1, now); for (const [x, y] of [[150, 200], [220, 194], [290, 200], [360, 196], [184, 232], [256, 236], [330, 234], [430, 226], [500, 200]]) { W.tent(x, y, 1.05, lerp(0.4, 1, t)); for (const [e, v, r] of [[-15, 8, 4.6], [-2, 13, 4.2], [14, 9, 3.4]]) one(x + e, y + v, LAMP, r, lerp(0.6, 1, t), now); } for (let n = 0; n < 46; n++) { const q = cl(t * 1.6 - rnd(n) * 0.6), x = lerp(40, 130 + rnd(n + 50) * 280, q), y = lerp(62, 186 + rnd(n + 90) * 50, q) - 60 * Math.sin(Math.PI * q), w = ramp(q, 0.35, 0.65); if (q > 0) { ell(x, y, 2.6, 2.2); fill(`rgba(${Math.round(lerp(190, 255, w))},${Math.round(lerp(60, 226, w))},${Math.round(lerp(80, 150, w))},${q >= 1 ? 0.7 + 0.3 * Math.sin(now * 2 + n) : 1})`); } }
    },
    apart({ now, s }) {
      // 同一群人，青绿和土黄的光从里面走出来，两边隔开一段空地
      const t = ramp(s, 0.8, 7); day(0.45); land(126); run(-420, 820, 166, 74, 1, { seed: 12 }); U.scroll(200, 148, 150, 74, { t: 1 }); for (const [x, c] of [[104, PRIEST], [298, LEVI], [320, LEVI]]) one(x, 172, c, 8, 1, now); for (let n = 0; n < 52; n++) { const x = 200 + (rnd(n) - 0.5) * 720, y = 208 + (n / 52) * 52 + 6 * rnd(n + 60), c = MIX[n % 9], q = cl(t * 1.35 - rnd(n + 20) * 0.35); if (c) one(lerp(x, 318 + 74 * rnd(n + 5), q), lerp(y, 214 + 46 * rnd(n + 31), q), c, 5.6, 1, now); else one(lerp(x, -200 + ((x + 160) / 720) * 440, q), y, n % 3 === 1 ? ROSE : LAMP, 5.6, 1, now); }
    },
    room({ now, s }) {
      // 粮食和器皿搬出去，多比雅的家具搬进来
      const t = ramp(s, 0.3, 6.4); sky(0.8); land(150); W.shrine(66, 186, 0.9, now, { fire: 0 }); chamber(262, 226, 250, 122, now, 0.7); for (let n = 0; n < 7; n++) { const q = cl(t * 2 - n * 0.12), x = lerp(160 + n * 34, 130 - n * 28, q); stores(x, lerp(222, 262 - (n % 2) * 8, q), n, 1); } [[190, 0], [252, 1], [300, 2], [350, 3]].forEach(([x, i], n) => { const q = cl(t * 1.9 - 0.65 - n * 0.09); if (q > 0) goods(i, lerp(470, x, q), 222); }); one(150, 206, PRIEST, 9, 1, now); tob(lerp(460, 276, ramp(t, 0.2, 0.8)), 174, 11, now);
    },
    away({ now, s }) {
      const t = cl(s / 7.2), q = t < 0.42 ? t / 0.42 : t < 0.55 ? 1 : 1 - (t - 0.55) / 0.45; sky(1); land(110); W.mount(40, 86, 200, 160); circuit(now, { cx: 66, cy: 128, rx: 62, ry: 24, H: 12, houses: 0.6, lit: 0.6 }); U.palaceFar(330, 114, 0.7, now); fade(ramp(t, 0.3, 0.5), () => U.king(330, 82, 6.4, now)); const P = curve([92, 160], [150, 262], [260, 262], [316, 132]); prints(P, t < 0.42 ? q : 1, GOLD, 1, 0.04); const [x, y] = P(q), d = t < 0.5 ? 1 : -1; if (t < 1) W.donkey(x - 16 * d, y + 12, lerp(0.6, 0.4, q), d, now, { walk: 1 }); neh(x + 8 * d, y, lerp(11, 7, q), now); haze(66, 126, 30, 20, 0.5, TOB); 
    },
    throw({ now, s }) {
      const t = ramp(s, 0.6, 4), u = ramp(s, 4, 7.4); sky(0.8); above(262, u, now); land(150); chamber(276, 226, 236, 122, now, lerp(0.4, 1, u)); neh(190, 204, 14, now); haze(190, 204, 70, 50, 0.9 * (1 - u), '255,120,70'); [[214, 0], [262, 1], [310, 2], [356, 3]].forEach(([x, i], n) => { const q = cl(t * 1.7 - n * 0.2), X = lerp(x, [104, 30, 136, 66][n], q), Y = lerp(222, [262, 244, 232, 214][n], q) - 70 * Math.sin(Math.PI * q); goods(i, X, Y, -q * [0.5, 2.6, 1.1, 0.4][n]); }); for (let n = 0; n < 7; n++) { const a = cl(u * 1.7 - n * 0.1); if (a > 0) stores(lerp(430, 214 + n * 24, a), 222, n, 1); } if (u > 0) for (const x of [226, 300]) { W.lamp(x, 170, now, u, 0.8); } tob(28, 206, 9, now, lerp(0.7, 0.25, t));
    },
    left({ now, s }) {
      // 殿前的灯暗着，天蓝的光一个个走到田里去弯腰干活
      const t = ramp(s, 0.2, 6.6); day(0.3); land(130); fade(1 - 0.62 * t, () => W.shrine(92, 182, 1.05, now, { fire: 0 })); W.wheat(166, 40, now, { n: 170, x0: 214, x1: 820, k: 0.9 }); for (let n = 0; n < 11; n++) { const q = cl(t * 1.5 - n * 0.045), P = curve([60 + n * 9, 206], [130, 262], [200, 262], [236 + n * 17, 216 + 34 * rnd(n)]), [x, y] = P(q); prints(P, q, LEVI, 0.6, 0.12); one(x, y + (q >= 1 ? 3 * Math.sin(now * 2 + n) : 0), LEVI, 6.6, 1, now); if (q >= 1 && n % 3 === 0) sheaf(x + 13, y + 12, 0.8); } W.lyre(66, 266, 0.62, now, 0); W.lyre(112, 270, 0.56, now, 0);
    },
    again({ now, s }) {
      const t = ramp(s, 0.6, 7); day(0.35 + 0.3 * t); above(130, 0.9 * t, now); land(130); W.shrine(130, 184, 1.15, now, { fire: t }); chamber(318, 204, 130, 80, now, t); for (let n = 0; n < 5; n++) { const a = cl(t * 1.8 - 0.7 - n * 0.1); if (a > 0) stores(272 + n * 23, 201, n, a); } neh(130, 214, 12, now); for (const [x, y] of [[196, 214], [216, 226]]) one(x, y, NOBLE, 7.5, 1, now); say(130, 214, 0.1, now, GOLD, 1 - 0.8 * ramp(s, 2.4, 3.6), 56, 18, 0.5); for (let n = 0; n < 12; n++) { const q = cl(t * 1.6 - n * 0.04), x = lerp(440, 30 + n * 17 + 12 * rnd(n + 4), q); one(x, 232 + 34 * rnd(n), LEVI, 6.4, 1, now); } for (let n = 0; n < 4; n++) { const q = cl(t * 1.7 - 0.55 - n * 0.14), x = lerp(470, 262 + n * 32, q); W.donkey(x, 268, 0.6, -1, now, { walk: q < 1 ? 1 : 0 }); stores(x, 250, n, 0.95); }
    },
    trade({ now, s }) {
      // 左边踩着酒榨，中间驴驮粮进门，右边摊上摆着海鱼
      const t = ramp(s, 0.2, 7); day(0.7); land(120); run(-420, 820, 172, 82, 1, { seed: 5 }); portal(226, 176, 1.05, { built: 1, doors: 1, open: 1, lit: 0.9 }); at(74, 236, 0, () => { box(-56, -28, 112, 28, '#48526f', '198,206,226', 1, 1.4); ell(0, -28, 52, 10); fill(`rgb(${WINE})`); ink('240,170,210', 1, 1.4); for (let n = 0; n < 24; n++) { const b = n * 2.4, d = Math.sqrt(n / 24); ell(Math.cos(b) * 44 * d, -29 + Math.sin(b) * 7 * d, 3, 2.4); fill('#8a4a9a'); } for (let n = 0; n < 3; n++) one(-26 + n * 26, -44 - 8 * Math.abs(Math.sin(now * 3.4 + n * 1.3)), LAMP, 7, 1, now); seg(56, -8, 74, -3, '198,206,226', 1, 5); g.beginPath(); g.moveTo(72, -4); g.quadraticCurveTo(79, 4, 79, 24); ink('214,110,160', t, 3); jar(79, 40, 22); }); for (let n = 0; n < 3; n++) { const q = cl(t * 1.3 - n * 0.16), x = lerp(150 - n * 40, 226, q), y = lerp(272, 192, q), k = lerp(0.8, 0.46, q); if (q >= 1) continue; W.donkey(x + 40, y, k, q > 0.5 ? -1 : 1, now, { walk: 1 }); sheaf(x + 40, y - 20 * k, k); one(x + 40 - 24 * k, y - 10, TRADER, 7 * k, 1, now); } W.bench(348, 246, 100, 26); for (let n = 0; n < Math.round(3 + 6 * t); n++) fish(312 + (n % 5) * 18, 214 - Math.floor(n / 5) * 9, 0.7); for (const [x, y] of [[336, 196], [372, 194]]) one(x, y, '120,200,220', 7.5, 1, now); for (let n = 0; n < 5; n++) one(300 + n * 25, 262 + 6 * rnd(n), n % 2 ? ROSE : LAMP, 6, 1, now); neh(272, 220, 11, now, ramp(s, 1, 2));
    },
    shut({ now, s }) {
      const t = ramp(s, 0.2, 5.6), c = ramp(s, 2, 5); day(0.65 * (1 - t)); { const y = lerp(92, 150, t); haze(60, y, 110, 60, 1.1 * (1 - 0.7 * t), '255,150,90'); if (y < 138) { ell(60, y, 12, 12); fill('#f0b070'); } } land(138); run(-420, 820, 206, 112, 1, { seed: 9 }); portal(200, 208, 1.55, { built: 1, doors: 1, open: 1 - c, lit: lerp(0.9, 0.2, t) }); if (s > 4.8) box(154, 156, lerp(8, 92, ramp(s, 4.8, 6.2)), 11, '#8a6440', '236,190,130', 1, 1.5); neh(110, 236, 12, now); for (const x of [272, 296, 320]) { one(lerp(380, x, t), 236 + (x % 3) * 5, LAMP, 7, 1, now); } for (const x of [142, 258]) W.lamp(x, 256, now, ramp(s, 3, 5), 1.1); for (const x of [40, 64]) one(x, 246, ROSE, 6, 1, now);
    },
    outside({ now, s }) {
      // 门外守着货堆的几点光，第二天早上收拾东西走了
      const t = cl(s / 7.6), b = ramp(t, 0.6, 1), d = ramp(t, 0.45, 0.65); day(0.5 * d); if (d < 1) moon(320, 40, 1 - d, 0); land(136); run(-420, 240, 192, 100, 1, { seed: 9 }); portal(196, 194, 1.15, { built: 1, doors: 1, open: 0, lit: 0.3 }); neh(196, 78, 11, now, 1); for (const x of [120, 156, 40]) one(x, 84, LEVI, 6.4, 1, now); say(196, 78, 0.8, now, GOLD, ramp(t, 0.35, 0.45) * (1 - b), 90, 20, 0.5); W.fire(306, 250, 0.6 * (1 - d) + 0.001, now, 1 - d); for (let n = 0; n < 4; n++) { const x = [262, 346, 290, 374][n] + 64 * b, y = [236, 232, 264, 262][n]; one(x, y, n % 2 ? '120,200,220' : TRADER, 7, 1, now); if (n < 3) { W.donkey(x + 34, y + 12, 0.6, 1, now, { walk: b > 0 && b < 1 ? 1 : 0 }); stores(x + 32, y - 6, n, 1); } } if (b > 0) prints((u) => [lerp(260, 430, u), 270], b, TRADER, 0.8, 0.07);
    },
    tongue({ now, s }) {
      // 一家人坐在一起，大人的话是一种颜色，孩子嘴里的话是别的颜色
      const t = ramp(s, 0.3, 5.4); sky(0.9); land(140); W.shrine(200, 146, 0.5, now, { fire: 0 }); U.scroll(200, 196, 80, 44, { t: 1 }); [[60, 214, '226,120,150'], [340, 214, '150,206,120'], [130, 250, '226,160,90'], [272, 250, '190,130,230'], [-60, 236, '150,206,120'], [460, 236, '226,120,150']].forEach(([x, y, c], n) => { haze(x, y, 60, 34, 0.7); one(x - 14, y - 6, LAMP, 8, 1, now); one(x + 10, y - 8, c, 7.5, 1, now); for (let m = 0; m < 3; m++) { const X = x - 16 + m * 17, Y = y + 13 + 3 * (m % 2); one(X, Y, KID, 4.6, 1, now); say(X, Y, -Math.PI / 2 + (m - 1) * 0.6, now + n + m, m === 1 ? LAMP : c, t, 34, 8, 0.4); } }); motes(200, 190, 20, 60, -2.6, -0.5, now, 0.6 * (1 - 0.6 * t), { n: 14, flow: 0.12, k: 1.2 });
    },
    swear({ now, s }) {
      const t = ramp(s, 0.2, 2.8), u = ramp(s, 3, 6.4), f = 1 + 0.06 * Math.sin(now * 7) * (1 - u); sky(0.8); land(140); above(200, 0.7 * u, now); run(-420, 820, 184, 70, 1, { seed: 18 }); haze(200, 222, 170 * f, 90 * f, 1.2 * t * (1 - 0.7 * u), '255,110,60'); neh(200, 222, 16 * f, now); for (let n = 0; n < 32; n++) { const e = n % 2 ? 1 : -1, d = 40 + rnd(n) * 90 + 46 * t, x = 200 + e * d, y = 206 + 54 * rnd(n + 40), c = n % 5 === 2 ? NOBLE : LAMP; one(x, y, c, 6, lerp(lerp(1, 0.4, t), 1, u), now); if (u > 0) for (const h of [-1, 1]) seg(x + h * 4, y - 6, x + h * 6.5, y - 6 - 9 * u, c, 0.9 * u, 1.7); }
    },
    drive({ now, s }) {
      // 暖白的一点被赶出门，一路往北；殿前各人站回自己的位置
      const t = ramp(s, 0.2, 5.6), u = ramp(s, 2.4, 7); day(0.4); land(126); W.shrine(110, 178, 1.05, now, { fire: 1 }); run(262, 330, 178, 76, 1, { seed: 6 }); portal(300, 180, 1, { built: 1, doors: 1, open: 1, lit: 0.6 }); run(338, 820, 178, 76, 1, { seed: 8 }); const P = curve([150, 212], [220, 236], [280, 230], [304, 176]), q = cl(t * 1.1); prints(P, q, PRIEST, 0.9, 0.07); if (q < 1) one(...P(q), '236,214,196', lerp(9, 5, q), 1, now); W.san(318, 78, 7, now, 0.8); if (q >= 1) one(306, 84, '236,214,196', 4.4, 0.7, now); neh(lerp(120, 206, t), lerp(212, 222, t), 13, now); for (let n = 0; n < 14; n++) { const a = cl(u * 1.6 - n * 0.045), x = [22, 46, 70, 94, 118, 142, 34, 58, 82, 106, 130, 154, 262, 338][n], y = n < 6 ? 206 + 4 * (n % 2) : n < 12 ? 240 + 6 * rnd(n) : 206; one(lerp(x + 60 * (rnd(n) - 0.5), x, a), lerp(262, y, a), n < 6 ? PRIEST : LEVI, 6.6, lerp(0.4, 1, a), now); }
    },
    remember({ now, s }) {
      // 从头到尾的一座城都在他身后亮着，他一个人祷告
      const t = ramp(s, 0.4, 6.6); sky(1); above(200, t, now); land(58); city(now, { cy: 132, ry: 62, lit: lerp(0.5, 1, t), houses: 0.9 }); for (let n = 0; n < 40; n++) { const b = n * 2.4, d = Math.sqrt((n + 0.5) / 40), x = 200 + Math.cos(b) * 112 * d, y = 146 + Math.sin(b) * 22 * d; if (Math.abs(x - 200) < 34 && y < 152) continue; one(x, y, [LAMP, ROSE, LEVI, KID][n % 4], 3.4, ramp(t, rnd(n) * 0.6, rnd(n) * 0.6 + 0.3), now); } for (let n = 0; n < 9; n++) { const row = n < 4 ? 0 : n < 7 ? 1 : 2, k = n - [0, 4, 7][row], x = 74 + (k - (3 - row) / 2) * 13, y = 266 - row * 10; ell(x, y, 6, 5.4); fill('#8a6440'); ink('236,190,130', 1, 1.2); ell(x, y, 2.6, 2.2); ink('236,190,130', 0.7, 0.8); } for (let n = 0; n < 6; n++) { ell(318 + (n % 4) * 9 + (n > 3 ? 5 : 0), n > 3 ? 243 : 250, 5, 5); fill(['#8a4a8a', '#c86a4a', '#e0b050', '#7a9a4a'][n % 4]); ink('255,226,200', 0.9, 0.9); } shape([[306, 252], [312, 270, 332, 272], [352, 270, 358, 252]]); g.closePath(); fill('#7a5638'); ink('236,190,130', 1, 1.4); for (const v of [258, 264]) seg(311, v, 353, v, '236,190,130', 0.5, 1); neh(200, 248, 15, now); motes(200, 234, 12, lerp(20, 210, t), -1.9, -1.24, now, 1, { n: 34, flow: 0.11, k: 1.4 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
