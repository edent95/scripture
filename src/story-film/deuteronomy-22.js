// 《申命记》第 22 章故事版的画面：走失的牛羊送还，扶起倒下的驴，鸟窝，房顶的护墙，不混种，穗子，关于婚姻和贞洁的几条。
// 光色照第 1、12、16 章：百姓 蓝白，长老 大一点、带一圈，女子 淡粉，捏造罪名的、强拉人的 暗红。死 = 光灭了只剩一圈。
// 13–29 节只画城门、长老的石凳、一块平铺的布、家门、田野、银子；不画人，也不画那件事本身。
import { GOLD, L, LAMP, PALE, R, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, LEAF, SAND, STRAW, WOOD, lawland } from './deuteronomy-12.js';
import { ROSE, courtProps } from './deuteronomy-16.js';
import { kingProps } from './deuteronomy-17.js';

const RND = (() => { const r = seeded(2203); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '看见弟兄的牛羊走失了', set: 'stray', dur: 7, p: {} },
  { at: '他要是住得远', set: 'keep', dur: 7.5, p: {} },
  { at: '他的驴，他的衣服', set: 'lost', dur: 7, p: {} },
  { at: '看见弟兄的驴或牛倒在路上', set: 'lift', dur: 7, p: {} },
  { at: '女人身上不可有男人的物件', set: 'pegs', dur: 6.5, p: {} },
  { at: '路上碰见鸟窝', set: 'nest', dur: 7.5, p: {} },
  { at: '盖新房子，「要给房顶', set: 'roof', dur: 7.5, p: {} },
  { at: '葡萄园里「不可种两样', set: 'seed', dur: 6.5, p: {} },
  { at: '不可让牛和驴一同套着', set: 'yoke', dur: 7, p: {} },
  { at: '不可穿羊毛和麻混织', set: 'cloth', dur: 7, p: {} },
  { at: '披在身上的外衣', set: 'tassel', dur: 7, p: {} },
  { at: '一个人娶了妻，后来厌恶她', set: 'rumor', dur: 7.5, p: {} },
  { at: '她的父母就把凭据拿到城门口', set: 'spread', dur: 8, p: {} },
  { at: '长老要惩罚那个男人', set: 'fine', dur: 7.5, p: {} },
  { at: '但如果这事是真的', set: 'house', dur: 7.5, p: {} },
  { at: '有人和有丈夫的女人同睡', set: 'both', dur: 7, p: {} },
  { at: '女子已经许配了人', set: 'city', dur: 7.5, p: {} },
  { at: '要是在野外', set: 'country', dur: 8, p: {} },
  { at: '女子要是还没有许配人', set: 'fifty', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K, W = lawland(K), C = courtProps(K), Q = kingProps(K), /* 银条：两头翘的长条，一层层叠齐，看得出是钱 */ bars = (x, y, n, k = 1) => { let m = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r && m < n; c++, m++) at(x + (c - (3 - r) / 2) * 17 * k, y - r * 7.4 * k, 0, () => { g.scale(k, k); path([[-9, 0], [-6.4, -6.6], [6.4, -6.6], [9, 0]]); g.closePath(); fill('#a9b4d2'); ink('244,248,255', 1, 1.1); path([[-6.4, -6.6], [-4.6, -8.6], [7.6, -8.6], [6.4, -6.6]]); g.closePath(); fill('#e6ecfa'); }); if (n > 4) for (const [u, v, q] of [[-22, -20, 0], [16, -26, 1.7]]) { const r = (3 + q) * k; seg(x + u * k - r, y + v * k, x + u * k + r, y + v * k, '255,255,255', 0.9, 1); seg(x + u * k, y + v * k - r, x + u * k, y + v * k + r, '255,255,255', 0.9, 1); } }, { M, J, O, S, F, bend, fade, field, glow, hands, one, patch, quad, shape } = W;
  /** 一块料子，挂着或平铺：左上角 (x, y)，宽 w 高 h；kind 毛 / 麻 */
  const cloth = (x, y, w, h, c, line, q = 1) => { const H = h * q; if (H < 1) return; shape([[x, y], [x + w * 0.5, y + 2, x + w, y], [x + w + 1.5, y + H * 0.5, x + w, y + H], [x + w * 0.5, y + H + 2, x, y + H], [x - 1.5, y + H * 0.5, x, y]]); g.closePath(); fill(c); ink(line, 1, 1.3); for (let v = 6; v < H - 2; v += 6) seg(x + 3, y + v, x + w - 3, y + v, line, 0.28, 1); for (let u = 6; u < w - 2; u += 7) seg(x + u, y + 3, x + u, y + H - 3, line, 0.2, 1); };
  const elders = (x, y, w = 110) => { W.level(x, y, w, 1); for (const e of [-1, 0, 1]) M.elder(x + e * 30, y - 22, 1, 6.6); };
  return {
    stray({ s, now }) {
      // 野地里一头牛、一只羊独自走远；一点光追上去牵住，带回来，交到弟兄的院门口
      const a = ramp(s, 0, 2), k = ramp(s, 2.6, 6.6); field(now, { gy: 146, k: 0.42 }); O.home(56, 206, 1, { lit: 0.8 }); glow(56, 196, 80, 0.4 * k, GOLD); one(84, 224, LAMP, 7, lerp(0.5, 1, k), now); const x = k > 0 ? lerp(330, 176, k) : lerp(292, 330, a), z = k > 0 ? -1 : 1, X = k > 0 ? x - 54 : lerp(120, x - 50, a); at(x, 226, 0, () => { g.scale(z, 1); S.beast('ox', 0, 0, 0.86, k < 1 ? now * 5 : 0); }); at(x + 62, 242, 0, () => { g.scale(z, 1); S.beast('sheep', 0, 0, 0.7, k < 1 ? now * 5 : 0); }); if (k > 0) S.rope([x - 34, 204], [X + 5, 222], 6); one(X, 222, LAMP, 7, 1, now); if (k > 0) M.prints((t) => [lerp(330, x + 90, t), 250], 1, SAND, 0.6, 0.12);
    },
    keep({ s, now }) {
      // 牛拴在自家院里，有草有水；日头过了几回；远处有人沿路找来，绳子交到他手里，牛跟他走
      const d = (Math.min(2.999, ramp(s, 0, 4.2) * 3)) % 1, a = ramp(s, 2.4, 4.6), k = ramp(s, 5, 7.2); field(now, { gy: 146, k: 0.42 }); if (s < 4.2) J.sun(lerp(30, 370, d), 92 - Math.sin(Math.PI * d) * 56, 11, now); O.home(70, 200, 1.1, { lit: 0.8 }); for (let n = 0; n < 6; n++) S.stone(18 + n * 13, 252, 7, n); const x = lerp(150, 236, k); S.beast('ox', x, 226, 0.9, k > 0 && k < 1 ? now * 5 : 0); if (k <= 0) { F.sheaf(196, 238, 0.7); seg(112, 236, 112, 206, WOOD, 1, 4); S.rope([112, 212], [128, 208], 6); } else S.rope([x + 38, 202], [x + 66, 218], 6); one(94, 222, LAMP, 6.6, 1, now); const X = k > 0 ? x + 72 : lerp(440, 222, a); one(X, 220, LAMP, 7, 1, now); M.prints((t) => [lerp(410, Math.max(X + 12, 236), t), 236], a, LAMP, 0.7, 0.12);
    },
    lost({ s, now }) {
      // 路上有件掉下的外衣，边上一只没人牵的驴；一点光走来，停下，衣服搭上驴背，牵着往回走
      const a = ramp(s, 0, 2), l = ramp(s, 2.2, 3.4), k = ramp(s, 3.8, 6.8); field(now, { gy: 146, k: 0.4 }); shape([[L - 300, 226], [100, 218, 240, 230], [360, 238, R + 300, 226], [R + 300, 254], [360, 262, 240, 256], [100, 246, L - 300, 254]]); g.closePath(); fill('#5a4c3c'); J.town(28, 186, 0.62, now, 0.7); const x = lerp(292, 176, k); J.donkey(x, 244, 1, -1, now, k > 0 && k < 1 ? 1 : 0); { const u = lerp(46, 30, l), v = lerp(10, 30, l), X = lerp(212, x + 8, l) - u / 2, Y = lerp(236, 200, l) - Math.sin(Math.PI * l) * 20; cloth(X, Y, u, v, '#4a5a86', LAMP); for (const e of [0.25, 0.75]) seg(X + 1, Y + v * e, X + u - 1, Y + v * e, '236,206,150', 0.95, 2); } one(k > 0 ? x - 62 : lerp(-20, 176, a), 232, LAMP, 7, 1, now);
    },
    lift({ s, now }) {
      // 驴驮着两袋东西倒在路上，主人一个人拉不动；另一点光跑过来，两边一起，驴站起来了
      const a = ramp(s, 0.4, 2.4), k = ramp(s, 2.8, 5); J.day(0.4); J.ridge(146, 46, { seed: 6 }); M.earth(148, '#3a4238', LEAF, 0.4); shape([[L - 300, 210], [100, 204, 240, 214], [360, 220, R + 300, 208], [R + 300, 252], [360, 260, 240, 254], [100, 246, L - 300, 252]]); g.closePath(); fill('#5a4c3c'); ell(206, 242, 58, 6); fill('rgba(16,12,20,0.4)'); g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 641); g.clip(); at(200, lerp(268, 238, k), lerp(0.13, 0, k), () => J.donkey(0, 0, 1.15, 1, now, 0)); g.restore(); if (k < 1) seg(160, 241, 236, 241, '236,240,255', 1 - k, 1.4); if (k < 0.8) { J.sack(262, 246, 0.9); J.sack(284, 242, 0.85); } else fade(ramp(k, 0.8, 1), () => { J.sack(190, 204, 0.7); J.sack(210, 204, 0.7); }); one(136, 226, LAMP, 7, 1, now); one(lerp(420, 268, a), 222, LAMP, 7, 1, now); if (k > 0 && k < 1) { S.rope([142, 226], [178, 214], 3); S.rope([262, 222], [226, 208], 3); } glow(200, 210, 90, 0.4 * k, GOLD);
    },
    pegs({ s, now }) {
      // 墙上两根木钉，隔得开开的：一边挂男人的外衣、腰带和刀，一边挂女人的长衣和头巾；各归各的
      const a = ramp(s, 0.2, 2), b = ramp(s, 1.4, 3.4); C.wall(214); O.lamp(200, 118, 0.9, now); quad([[182, 128], [218, 128], [214, 135], [186, 135]], '#5a4038', SAND, 1, 1.1); for (const x of [92, 308]) { quad([[x - 40, 78], [x - 40, 72], [x + 40, 72], [x + 40, 78]], '#6a4a2e', WOOD, 1, 1.2); for (const e of [-24, 0, 24]) seg(x + e, 74, x + e, 84, WOOD, 1, 4); } if (a > 0) fade(a, () => { cloth(66, 82 - (1 - a) * 16, 34, 96, '#4a5a86', LAMP); for (let n = 0; n < 4; n++) seg(66, 96 + n * 22, 100, 96 + n * 22, '236,206,150', 0.9, 3); seg(116, 82, 114, 150, '214,170,110', 1, 5); at(118, 150, Math.PI, () => W.knife(0, 0, 0.62, 0)); }); if (b > 0) fade(b, () => { cloth(280, 82 - (1 - b) * 16, 36, 106, '#8a4660', ROSE); for (let n = 0; n < 5; n++) { const y = 92 + n * 20; for (let m = 0; m < 4; m++) { ell(286 + m * 8, y, 1.8, 1.8); fill('#f0d090'); } } cloth(326, 82, 18, 62, '#b08a9a', '255,230,236'); }); one(92, 232, LAMP, 7.6, 1, now); one(308, 232, ROSE, 7.4, 1, now);
    },
    nest({ s, now }) {
      // 树枝间一个窝，母鸟伏在蛋上；母鸟飞起来，绕了一圈飞远；窝里的蛋露出来，一点光捧起来
      const k = ramp(s, 1.8, 6), z = ramp(s, 5, 6.8); J.day(0.45); J.ridge(180, 50, { seed: 9 }); M.earth(196, '#2f4a3a', LEAF, 0.4); shape([[330, 300], [320, 220, 336, 160], [344, 120, 380, 60], [420, 60], [384, 140, 380, 200], [376, 250, 390, 300]]); g.closePath(); fill('#4e3828'); ink(WOOD, 0.9, 1.4); path([[350, 150], [280, 160], [200, 150], [110, 162]]); ink('60,42,30', 1, 11); path([[350, 150], [280, 160], [200, 150], [110, 162]]); ink('94,68,46', 1, 7); for (let n = 0; n < 26; n++) { const x = 96 + RND[n] * 250, y = 150 + (RND[n + 30] - 0.5) * 34; if (Math.abs(x - 196) < 40 && y < 158) continue; ell(x, y, 9, 4, RND[n + 60] * 3); fill(n % 2 ? '#3f7a52' : '#549264'); } glow(196, 130, 70, 0.5 * z, GOLD); for (let n = 0; n < 3; n++) { ell(184 + n * 12, 130 - (n === 1 ? 2 : 0), 6.4, 8.2); fill('#d8e2ea'); ink('255,255,255', 0.9, 1); } for (let n = 0; n < 34; n++) { const u = (n / 33 - 0.5) * 2, x = 196 + u * 34, y = 142 - u * u * 8; seg(x - 9, y + RND[n + 90] * 7, x + 9, y + (RND[n + 130] - 0.3) * 8, n % 2 ? '150,112,70' : '196,156,100', 1, 2); } if (k <= 0) O.dove(196, 132, 1.1, 1, now); else { const P = bend([[196, 118], [130, 70], [60, 60], [40, 20], [-60, -30]]), [x, y] = P(k); O.bird(x, y, lerp(1.6, 0.9, k), now * 9); } one(lerp(60, 160, z), lerp(236, 172, z), LAMP, 7, 1, now);
    },
    roof({ s, now }) {
      // 新房子平平的屋顶上有人走动，靠近边上；石头一块块砌起一圈矮墙，围住了，灯点起来
      const k = ramp(s, 0.6, 5.4), z = ramp(s, 5.2, 6.8); field(now, { gy: 170, k: 0.38 }); if (z > 0) glow(200, 96, 150, 0.45 * z, GOLD); quad([[80, 238], [80, 116], [320, 116], [320, 238]], '#463a4a', SAND, 1, 1.6); for (let n = 0; n < 34; n++) { const x = 92 + RND[n] * 200, y = 130 + RND[n + 40] * 96; if (x > 160 && x < 236 && y > 160) continue; seg(x, y, x + 12, y + 1, SAND, 0.35, 1); } quad([[178, 238], [178, 172], [222, 172], [222, 238]], `rgba(255,206,130,${0.4 + 0.5 * z})`, WOOD, 1, 3); for (const x of [120, 268]) quad([[x, 168], [x, 148], [x + 14, 148], [x + 14, 168]], '#ffd890', WOOD, 1, 2); quad([[70, 118], [70, 108], [330, 108], [330, 118]], '#6a4a34', WOOD, 1, 1.3); for (let n = 0; n < 7; n++) quad([[320 + n * 9, 238], [320 + n * 9, 122 + n * 17], [329 + n * 9, 122 + n * 17], [329 + n * 9, 238]], '#3e3444', SAND, 0.7, 1); const w = Math.sin(now * 0.8) * 26 * (1 - z * 0.5); hands([[134 + w, 98, 6.4], [246 - w * 0.8, 98, 5.6], [180 + w * 0.6, 99, 4]], now); for (let n = 0; n < 40; n++) { const r = Math.floor(n / 20), c = n % 20, a = ramp(k * 40, n, n + 2); if (a > 0) fade(a, () => quad([[70 + c * 13 + r * 3, 108 - r * 9], [70 + c * 13 + r * 3, 100 - r * 9], [81 + c * 13 + r * 3, 100 - r * 9], [81 + c * 13 + r * 3, 108 - r * 9]], '#7a6a72', PALE, 0.8, 1)); } one(40, 230, LAMP, 6.6, 1, now);
    },
    seed({ s, now }) {
      // 葡萄架之间撒下的麦子长出来了；一把把拔走，种到旁边另一块田里；架下只剩葡萄
      const k = ramp(s, 1.6, 5.4); field(now, { gy: 146, k: 0.45 }); patch(306, 236, 170, 56, '#6a5a30', 9); for (const [x, y] of [[36, 206], [112, 206], [188, 206], [66, 250], [146, 250]]) F.vine(x, y, 1, now, 0.4 + 0.6 * k); for (let n = 0; n < 10; n++) { const p = ramp(k * 10, n, n + 2), x0 = 56 + (n % 5) * 32, y0 = n < 5 ? 214 : 256, x1 = 250 + (n % 5) * 28, y1 = n < 5 ? 226 : 250; M.wheat(lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(Math.PI * p) * 40, 15, now, 0.6); } one(222, 224, LAMP, 6.6, 1, now);
    },
    yoke({ s, now }) {
      // 一根轭套着高大的牛和矮小的驴，犁沟歪歪扭扭；解开来，牛归牛、驴归驴，各拉各的，犁沟直了
      const a = ramp(s, 0, 2.4), z = ramp(s, 2.6, 3.8), k = ramp(s, 3.8, 6.8); field(now, { gy: 146, k: 0.42 }); quad([[L - 300, 300], [L - 200, 184], [R + 200, 184], [R + 300, 300]], '#4e4030'); g.beginPath(); for (let x = -40; x <= lerp(0, 120, a); x += 6) g.lineTo(x, 236 + Math.sin(x * 0.09) * 9); ink('30,22,20', 1, 4); for (const y of [212, 254]) if (k > 0) seg(110, y, lerp(110, 262, k), y, '30,22,20', 1, 4); const x = lerp(60, 180, a) + 110 * k, yo = lerp(222, 206, z), yd = lerp(236, 250, z); if (z > 0) fade(z, () => { F.plough(x - 86, yo + 2, 0.7); F.plough(x - 86, yd + 2, 0.7); }); else F.plough(x - 86, 238, 0.8); S.beast('ox', x, yo, 0.92, k < 1 ? now * 4 : 0); J.donkey(x + 6, yd, 0.72, 1, now, k < 1 ? 1 : 0); if (z < 1) fade(1 - z, () => { seg(x + 24, 172, x + 44, 206, '50,34,24', 1, 7); seg(x + 24, 172, x + 44, 206, WOOD, 1, 4.6); }); one(x - 116, yo - 4, LAMP, 6.6, 1, now); if (z > 0) one(x - 116, yd - 2, LAMP, 6.6, z, now);
    },
    cloth({ s, now }) {
      // 左边一堆羊毛和一只羊，右边一束亚麻；两架织机各织各的料子，一块米黄，一块雪青，没有混在一起
      const k = ramp(s, 0.6, 6); C.wall(214, '#33303f'); for (const [x, c, l] of [[104, '#b8a07a', '255,238,200'], [296, '#8a94c0', '232,238,255']]) { for (const e of [-1, 1]) seg(x + e * 46, 216, x + e * 46, 66, WOOD, 1, 5); seg(x - 54, 70, x + 54, 70, WOOD, 1, 5); for (let u = -36; u <= 36; u += 6) { seg(x + u, 72, x + u, 196, l, 0.6, 1); ell(x + u, 200, 3, 4); fill('#8a5a44'); } cloth(x - 38, 74, 76, 112, c, l, k); const v = 74 + 112 * k; seg(x - 48, v + 4, x + 48, v + 4, STRAW, 1, 2.4); one(x + Math.sin(now * 2.4) * 34, v + 10, x < 200 ? LAMP : ROSE, 5.4, 1, now); } for (let n = 0; n < 11; n++) { ell(24 + (n % 4) * 11 + (n > 6 ? 6 : 0), 238 - Math.floor(n / 4) * 8, 8, 6.4); fill('#ddd6c8'); ink('255,250,238', 0.8, 1); } for (let n = 0; n < 11; n++) { const u = n - 5, h = 172 + RND[n + 300] * 26, X = 374 + u * 3.6 + RND[n + 320] * 5; path([[374 + u * 1.8, 246], [374 + u * 1.2, 220], [X, h]]); ink('150,186,140', 1, 1.5); seg(lerp(374 + u * 1.2, X, 0.5), lerp(220, h, 0.5), lerp(374 + u * 1.2, X, 0.5) + 5, lerp(220, h, 0.5) - 6, '150,186,140', 1, 1.4); ell(X, h - 2, 2.4, 2); fill('#8fb0f0'); } seg(367, 221, 382, 221, STRAW, 1, 3);
    },
    tassel({ s, now }) {
      // 一件外衣平平摊开；四个角上，线一根根搓起来、垂下来，打成穗子
      const k = ramp(s, 0.6, 6) * 4; field(now, { gy: 60, k: 0.3, hill: 0 }); glow(200, 150, 170, 0.35, GOLD); cloth(96, 82, 208, 124, '#4a5a86', LAMP); for (const v of [100, 108, 180, 188]) seg(98, v, 302, v, '236,206,150', 0.9, 3); [[96, 82, -1, -0.4], [304, 82, 1, -0.4], [304, 206, 1, 0.8], [96, 206, -1, 0.8]].forEach(([x, y, e, d], n) => { const p = ramp(k, n, n + 0.9); if (p <= 0) return; at(x, y, 0, () => { g.scale(e, 1); const q = 38 * p, tx = 18, ty = d > 0 ? 30 : 26; for (let m = -3; m <= 3; m++) { path([[0, 0], [tx * 0.5 * p, ty * 0.4 * p], [tx * p + m * 2.6 * p, ty * p + q * 0.7]]); ink(m === 0 ? '90,130,230' : '240,226,196', 1, 2); } for (const u of [0.35, 0.55, 0.75]) { ell(tx * 0.62 * p, ty * u * p + 2, 4, 2.4); fill('#d8b878'); } }); const X = x + e * 34, Y = y + 24; if (p < 1) one(X, Y, LAMP, 5.6, 1, now); }); one(366, 236, LAMP, 6.6, 1, now);
    },
    rumor({ s, now }) {
      // 夜里，一座房子门口，暗红的话从他那里一串串传到各家；屋里淡粉的光暗下去
      const k = ramp(s, 0.6, 6); sky(0.8); J.ridge(140, 44, { seed: 10 }); M.earth(142, '#2a2c38', PALE, 0.4); O.home(200, 214, 1.25, { lit: 0.5 }); one(200, 206, ROSE, 7, lerp(1, 0.4, k), now); one(152, 230, FOE, 7.4, 1, now); [[30, 184], [110, 170], [312, 172], [380, 188], [350, 246], [40, 248]].forEach(([x, y], n) => { const p = ramp(k * 6, n * 0.8, n * 0.8 + 1.6); O.home(x, y, 0.5, { lit: 0.4 + 0.4 * p }); if (p > 0) M.words(152, 226, lerp(152, x, p), lerp(226, y - 6, p), now, FOE, p * 0.9, 10, 7); hands([[x + 18, y + 6, 4.4]], now); });
    },
    spread({ s, now }) {
      // 城门口，长老坐在石凳上；父母捧着一块叠好的布走来，在他们面前摊开，平平铺在地上
      const a = ramp(s, 0, 2.6), k = ramp(s, 2.8, 5.6); Q.gate(200, 168, now); elders(200, 200, 120); const w = lerp(26, 150, k), h = lerp(16, 34, k), x = lerp(-10, 200, a); if (k > 0) glow(200, 232, 100, 0.4 * k, GOLD); quad([[x - w / 2, 232 + h / 2], [x - w / 2 + h * 0.4 * k, 232 - h / 2], [x + w / 2 - h * 0.4 * k, 232 - h / 2], [x + w / 2, 232 + h / 2]], '#d8cfba', '255,250,234', 1, 1.4); if (k > 0) for (let n = 1; n < 6; n++) seg(x - w / 2 + (w * n) / 6, 232 + h / 2 - 2, x - w / 2 + h * 0.4 * k + ((w - h * 0.8 * k) * n) / 6, 232 - h / 2 + 2, '170,156,132', 0.5 * k, 1); one(x - w / 2 - 14, 230, LAMP, 7, 1, now); one(x + w / 2 + 14, 230, ROSE, 6.6, 1, now); one(372, 232, FOE, 7.4, 1, now); one(342, 246, ROSE, 7, lerp(0.45, 1, k), now);
    },
    fine({ s, now }) {
      // 银子从他面前一块块移到父亲面前，堆起来；布还铺在地上；她的光亮着，回到家门里
      const k = ramp(s, 0.6, 4.6), z = ramp(s, 4.6, 6.8); Q.gate(120, 168, now); elders(120, 200, 110); const n = 22, m = Math.floor(n * k); if (n - m > 0) bars(312, 256, Math.ceil((n - m) / 2.2), 0.95); if (m > 0) bars(88, 258, Math.ceil(m / 2.2), 0.95); if (k > 0 && k < 1) for (let q = 0; q < 4; q++) { const t = (now * 0.7 + q / 4) % 1; bars(lerp(300, 100, t), 244 - Math.sin(Math.PI * t) * 26, 1, 0.95); } one(38, 236, LAMP, 7.4, 1, now); one(362, 234, FOE, 7.2, lerp(1, 0.6, k), now); O.home(330, 206, 0.95, { lit: 0.3 + 0.7 * z });  one(lerp(270, 330, z), lerp(232, 200, z), ROSE, 7, 1, now);
    },
    house({ s, now }) {
      // 父亲家的门口：门开着，灯暗下去；一堆石头垒起来；淡粉的光灭了，剩一个圈
      const k = ramp(s, 1.4, 5), z = ramp(s, 4.2, 5.8); J.day(0.15); J.ridge(140, 44, { seed: 5 }); M.earth(142, '#2f323a', SAND, 0.4); O.home(110, 216, 1.45, { lit: 1 - 0.8 * z }); if (z < 1) one(196, 226, ROSE, 7.4, 1 - z, now); if (z > 0) M.gone(196, 226, 8.4, z); W.cairn(262, 246, 1, Math.floor(1 + 17 * k), 1); hands([[320, 226, 6], [340, 242, 6.4], [364, 230, 5.4], [384, 248, 6], [310, 250, 5]], now); one(110, 208, LAMP, 6.4, 1 - 0.6 * z, now);
    },
    both({ s, now }) {
      // 一扇关着的门，门缝里的灯熄了；门外两点光并排，一点接一点灭了，剩两个圈；石凳上长老坐着
      const a = ramp(s, 1.4, 3.4), b = ramp(s, 2.8, 4.8); C.wall(206); C.door(94, 206, 0.22 * (1 - a), 1); elders(300, 210, 116); for (const [x, y, c, z] of [[168, 238, LAMP, a], [212, 244, ROSE, b]]) { if (z < 1) one(x, y, c, 7.4, 1 - z, now); if (z > 0) M.gone(x, y, 8, z); }
    },
    city({ s, now }) {
      // 城里，房子一座挨一座，窗都亮着；没有一串声音出来；城门口石头堆起来，两点光都灭了，剩两个圈
      const k = ramp(s, 2.4, 5.6), z = ramp(s, 4.8, 6.4); J.day(0.1); J.ridge(120, 30, { seed: 7 }); M.earth(122, '#2e2c3a', SAND, 0.4); for (const [x, y, u] of [[-90, 176, 0.8], [6, 172, 0.72], [92, 176, 0.8], [186, 172, 0.72], [284, 176, 0.8], [376, 172, 0.72], [470, 176, 0.8]]) O.home(x, y, u, { lit: 1 }); const a = ramp(s, 0, 2); quad([[330, 262], [330, 190], [342, 190], [342, 262]], '#6a4a2e', WOOD, 1, 1.4); quad([[396, 262], [396, 190], [408, 190], [408, 262]], '#6a4a2e', WOOD, 1, 1.4); quad([[322, 192], [322, 180], [416, 180], [416, 192]], '#6a4a2e', WOOD, 1, 1.4); for (const [x, y, c] of [[lerp(90, 244, a), 222, ROSE], [lerp(120, 276, a), 240, FOE]]) { if (z < 1) one(x, y, c, 7.2, 1 - z, now); if (z > 0) M.gone(x, y, 8, z); } W.cairn(180, 250, 0.95, Math.floor(17 * k), 1); hands([[40, 224, 6], [66, 240, 6], [94, 228, 5], [110, 250, 5.6]], now);
    },
    country({ s, now }) {
      // 空旷的田野，四下没有人家；一串串喊声往四面散开，散到远处就没了；暗红的光灭了只剩圈；淡粉的光还亮着，有光照着她
      const q = ramp(s, 0.2, 1.4) * (1 - ramp(s, 4, 5.2)), z = ramp(s, 4, 5.4), k = ramp(s, 5, 7); field(now, { gy: 140, k: 0.25 + 0.2 * k }); for (let r = 0; r < 3; r++) for (let n = 0; n < 20; n++) F.barley(-190 + n * 32 + (r % 2) * 14, 172 + r * 14, 18, now, 1, 1); if (q > 0) for (let n = 0; n < 9; n++) { const a = Math.PI + (n / 8) * Math.PI; for (let m = 0; m < 9; m++) { const t = (now * 0.22 + m / 9 + RND[n * 9 + m] * 0.5 + n * 0.37) % 1; ell(196 + Math.cos(a) * 250 * t, 220 + Math.sin(a) * 130 * t, 2.4, 2.4); fill(`rgba(${ROSE},${q * (1 - t) * Math.min(1, t * 6)})`); } } W.beam(196, 222, now, k, 26); glow(196, 222, 70, 0.5 * k, GOLD); one(196, 224, ROSE, 7.6, lerp(0.7, 1, k), now); if (z < 1) one(246, 234, FOE, 7.4, 1 - z, now); if (z > 0) M.gone(246, 234, 8, z);
    },
    fifty({ s, now }) {
      // 父亲家门前，五十银子放到席上；另一座房子的门开了，灯亮起来，一直亮着，日头升落，门没有再关
      const k = ramp(s, 0.4, 2.8), z = ramp(s, 2.8, 4.4), d = (Math.min(2.999, ramp(s, 3.6, 7) * 3)) % 1, e = s >= 7 ? 0.6 : d; field(now, { gy: 146, k: 0.42 }); if (s > 3.6) J.sun(lerp(40, 360, e), 92 - Math.sin(Math.PI * e) * 56, 11, now); O.home(70, 206, 1, { lit: 0.6 }); O.home(320, 206, 1.1, { lit: 0.1 + 0.9 * z });  O.mat(116, 246, 46, 11); bars(lerp(210, 116, k), 248, 10, 0.86); one(66, 226, LAMP, 7.4, 1, now); one(lerp(236, 292, z), 230, FOE, 7, lerp(1, 0.8, z), now); one(lerp(94, 326, z), lerp(218, 224, z), ROSE, 7, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
