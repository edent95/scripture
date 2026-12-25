// 《历代志上》第 2 章故事版的画面：犹大这一支。这一章的家谱是一根爬在石墙上的葡萄藤（犹大山地种葡萄），一节一节往前爬。
// 光：十二个儿子各一种颜色（照约书亚记的 TRIBE）；犹大 橙，他玛 淡粉，大卫 金，他的哥哥 蓝白，两个姐妹 淡粉；比撒列 珊瑚橙（照出埃及记第 35 章）；示珊 蓝白，埃及仆人 青；亚干 灰黄；基述与亚兰 红。
import { GOLD, L, LAMP, PALE, R as RR, cl, lerp, makeFilm, ramp } from './kit.js';
import { ACHAN, TRIBE } from './legacy/joshua-1.js';
import { BARK, FOE, LEAF, PINK, RND, roots } from './1chronicles-1.js';

export const JUDAH = '246,132,66', BEZ = '255,164,146', EGY = '112,212,216', TWELVE = ['reuben', 'simeon', null, 'judah', 'issachar', 'zebulun', 'dan', 'ephraim', 'benjamin', 'naphtali', 'gad', 'asher'].map((k) => (k === 'judah' ? JUDAH : k ? TRIBE[k] : '250,238,216'));

/** 葡萄藤：creep(点, k, now, o) 一根爬着的藤，自动带大叶子、卷须、葡萄；wall(y, rows) 石头垒的矮墙；o.fruit 0 不挂葡萄，o.bare 枯的 */
export function vineyard(K) {
  const R = roots(K), { g, at, ell, fill, ink } = K, { limb, thru } = R;
  const vleaf = (x, y, r, s, a = 1) => at(x, y, r, () => { g.beginPath(); g.moveTo(0, 0); for (const [cx, cy, X, Y] of [[-0.7, 0, -0.62, 0.42], [-0.8, 0.62, -0.36, 0.72], [-0.3, 1.02, 0, 1.14], [0.3, 1.02, 0.36, 0.72], [0.8, 0.62, 0.62, 0.42], [0.7, 0, 0, 0]]) g.quadraticCurveTo(cx * s, cy * s, X * s, Y * s); fill('#235448'); ink(LEAF, 0.9 * a, 0.9); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, s * 0.9); g.moveTo(0, s * 0.25); g.lineTo(-s * 0.4, s * 0.55); g.moveTo(0, s * 0.25); g.lineTo(s * 0.4, s * 0.55); ink(LEAF, 0.45 * a, 0.7); });
  const bunch = (x, y, k) => at(x, y, 0, () => { for (const [a, b] of [[-5, 4], [0, 3], [5, 4], [-3, 9], [3, 9], [0, 14]]) { ell(a * k, b * k, 3.1 * k, 3.1 * k); fill('#5c3f8c'); ink('196,168,244', 0.95, 0.8); } });
  const creep = (P, k, now, { w = 6, fruit = 1, bare = 0 } = {}) => { if (k <= 0.01) return; const f = thru(P), n = Math.round(f.all / 15); limb(P, w, 2, k, bare ? { c: '#3b3436', line: '150,132,124' } : {}); if (bare) return; for (let i = 1; i < n; i++) { const u = i / n, m = cl((k - u) * 8); if (m <= 0.02) continue; const [x, y] = f(u), q = RND[i + n], e = i % 2 ? 1 : -1; if (fruit && i % 4 === 2) bunch(x + 3, y + 3, 0.95 * m); vleaf(x, y, (e > 0 ? 0.5 : 2.6) + (q - 0.5) * 1.3 + Math.sin(now * 0.9 + i) * 0.08, (9 + q * 5) * m); if (i % 5 === 1) { g.beginPath(); for (let t = 0; t < 9; t += 0.5) g.lineTo(x + e * t * 1.7 + Math.cos(t * 1.4) * 1.7, y - t * 1.2 + Math.sin(t * 1.4) * 1.7); ink(LEAF, 0.7 * m, 0.8); } } };
  const wall = (y, rows = 3, h = 13) => { R.box(L, y, RR - L, 400, '#252338'); R.courses(L, RR, y + rows * h, rows, h, 30); };
  return { ...R, bunch, creep, vleaf, wall };
}

export const BEATS = [
  { at: '有十二个儿子：流便', set: 'twelve', dur: 8, p: { on: 1 } },
  { at: '先数的是第四个儿子犹大', set: 'twelve', dur: 7.5, p: { on: 1, pick: 1 } },
  { at: '头三个儿子的母亲是迦南人', set: 'er', dur: 7.5, p: { on: 1 } },
  { at: '后两个儿子，法勒斯和谢拉', set: 'tamar', dur: 7.5, p: { on: 1 } },
  { at: '接着提到一个亚干', set: 'achar', dur: 8, p: { on: 1 } },
  { at: '法勒斯的儿子希斯仑，有三个儿子', set: 'three', dur: 8, p: { on: 1 } },
  { at: '先数兰这一支', set: 'line', dur: 8.5, p: { on: 1 } },
  { at: '耶西有七个儿子', set: 'seven', dur: 8, p: { on: 1 } },
  { at: '他们还有两个姐妹', set: 'sisters', dur: 7.5, p: { on: 1 } },
  { at: '户珥生乌利，乌利生比撒列', set: 'bezalel', dur: 8, p: { on: 1 } },
  { at: '希斯仑自己到六十岁', set: 'gilead', dur: 8, p: { on: 1 } },
  { at: '后来基述和亚兰两国', set: 'gilead', dur: 8, p: { on: 1, lost: 1 } },
  { at: '希斯仑的长子是耶拉篾', set: 'broken', dur: 8, p: { on: 1 } },
  { at: '还有一个示珊，也没有儿子', set: 'sheshan', dur: 7.5, p: { on: 1 } },
  { at: '不断地数了十三代', set: 'thirteen', dur: 8.5, p: { on: 1 } },
  { at: '某人是某座城的父亲', set: 'towns', dur: 8.5, p: { on: 1 } },
  { at: '户珥的儿子萨玛', set: 'bethlehem', dur: 8, p: { on: 1 } },
  { at: '名单的末尾是几家文士', set: 'scribes', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.twelve = { on: 0, pick: 0 }; START.gilead = { on: 0, lost: 0 };

const ROOTV = [[-60, 226], [60, 216], [150, 226], [250, 214], [340, 226], [460, 216]];
const V3 = [[[120, 290], [150, 252], [196, 214]], [[196, 214], [168, 182], [118, 172], [76, 140], [24, 132]], [[196, 214], [222, 184], [222, 146], [252, 112], [258, 84]], [[196, 214], [244, 208], [296, 194], [350, 196], [420, 180], [520, 186], [700, 180], [840, 186]]];
const ERV = [[-440, 206], [-300, 198], [-160, 206], [-60, 200], [60, 196], [140, 186], [220, 192], [300, 180], [380, 184], [520, 176], [680, 186], [840, 178]];
const UP = [[36, 268], [96, 252], [150, 250], [196, 226], [214, 204], [252, 192], [282, 168]], TRIO = [[60, 196], [104, 190], [152, 232]];
const LONG = [[14, 214], [60, 196], [110, 204], [160, 184], [214, 192], [268, 168], [320, 172], [384, 142]];
const DEAD = [[[-440, 206], [-300, 198], [-180, 210], [-60, 208], [40, 200], [120, 206], [200, 196], [300, 202], [400, 190], [480, 194], [620, 186], [840, 192]], [[112, 206], [128, 172], [112, 142], [132, 116]], [[272, 200], [290, 166], [276, 138], [296, 108]]];
const CITY = (() => { const O = []; for (let n = 0; n < 60; n++) { const r = Math.floor(n / 12); O.push([18 + (n % 12) * 33 + (r % 2) * 15 + (RND[n] - 0.5) * 26, 166 + r * 23 + (RND[n + 70] - 0.5) * 18]); } return O; })();
const NEAR = CITY.map((c, i) => [Math.hypot(c[0] - 220, c[1] - 214), i]).sort((a, b) => a[0] - b[0]).map((m) => m[1]);

const SETS = (K) => {
  const R = vineyard(K), { g, at, ell, fill, ink, path, seg } = K, { creep, day, fade, haze, land, limb, one, out, relay, soil, thru, tufts } = R;
  return {
    twelve({ s, now, p }) { // 一条老根上发出十二棵苗；一棵往高里长
      const k = p.pick > 0.01 ? 1 : ramp(s, 0.3, 6.4), q = p.pick; day(0.18); K.hills(168, L, RR, 0.7); soil(188, now); limb(ROOTV, 13, 11, 1, { c: '#553c2e' });
      for (let n = 0; n < 12; n++) { const x = 28 + n * 31.3, on = ramp(k, n * 0.075, n * 0.075 + 0.17), me = n === 3, a = me ? 1 : 1 - 0.68 * q, h = (20 + RND[n + 4] * 30) * on + (me ? 64 * q : 0), y0 = thru(ROOTV)((x + 60) / 520)[1]; fade(a, () => { if (on < 0.03) return; limb([[x, y0], [x - 3, 200], [x + 1, 186]], 3.4, 2.4, Math.min(1, on * 1.5)); limb([[x + 1, 188], [x + 5 + (me ? 5 * q : 0), 188 - h * 0.5], [x + 1, 188 - h]], me ? 3 + 2 * q : 2.8, 1.4, 1, { c: '#3f5a40', line: LEAF }); for (let m = 0; m < (me ? 3 + 6 * q : 3); m++) for (const e of [-1, 1]) R.leaf(x + 3, 188 - h * (0.3 + m * (me ? 0.3 - 0.2 * q : 0.3) + (me && e > 0 ? 0.045 * q : 0)), e > 0 ? -0.6 : -2.5, (me ? 11 + (10 - m * 1.3) * q : 11) * on); haze(x + 1, 186 - h, me ? 24 + 40 * q : 22, 22 + (me ? 26 * q : 0), 0.7 * on, TWELVE[n]); one(x + 1, 184 - h, TWELVE[n], me ? 4.6 + 4 * q : 4.4, on, now); }); }
    },
    er({ s, now }) { // 石墙上的藤刚发三个芽，头一个灭了
      const k = ramp(s, 0.2, 2.4), q = ramp(s, 3, 6); day(0.1); land(170, 0.6); R.wall(196, 4); creep(ERV, lerp(0.9, 1, k), now, { fruit: 0 });
      [[110, 146], [204, 150], [298, 138]].forEach(([x, y], n) => { const a = n ? 1 : 1 - q; limb([[x - 2, 190], [x + 4, 172], [x, y + 10]], 3, 1.4, k, n || q < 0.5 ? { c: '#3f5a40', line: LEAF } : { c: '#3b3436', line: '150,132,124' }); if (n || q < 0.5) for (const [v, r] of [[0.4, -0.5], [0.55, -2.6], [0.8, -0.7]]) R.leaf(x + 2, lerp(190, y + 10, v), r, 13 * k); if (a > 0.02) { haze(x, y, 34, 30, 0.7 * a * k, n ? LAMP : JUDAH); one(x, y, n ? LAMP : JUDAH, 6.5, a * k, now); } if (q > 0.2 && !n) out(x, y, 6, JUDAH, q); });
    },
    tamar({ s, now }) { // 屋里一盏灯，他玛身边亮起两点
      const k = ramp(s, 1, 5.6); R.room(now, { win: 300 }); R.box(66, 182, 60, 28, '#4a3a32', BARK, 1, 1.2); R.lamp(96, 176, now, 1, 1.2); R.mat(210, 232, 110); haze(200, 200, 70, 50, 0.8, PINK); one(186, 206, PINK, 9, 1, now);
      [[232, 214], [262, 204]].forEach(([x, y], n) => { const q = ramp(k, n * 0.45, n * 0.45 + 0.4), u = lerp(186, x, q), c = n ? '255,196,120' : JUDAH; haze(u, lerp(206, y, q), 34, 28, 0.8 * q, c); one(u, lerp(206, y, q), c, 5.2, q, now); }); K.jar(338, 226, 34); K.jar(314, 232, 24);
    },
    achar({ s, now }) { // 帐篷剖开看：地底下埋着东西，土一层层盖上
      const k = ramp(s, 0.6, 5.8); K.sky(1); K.hills(150, L, RR, 0.6); for (const [x, y] of [[36, 150], [96, 148], [316, 148], [372, 150]]) R.booth(x, y, 0.7, 0.25); soil(156, now); R.booth(200, 157, 2.6, 0.5); haze(140, 146, 40, 30, 0.6, ACHAN); one(140, 146, ACHAN, 7, 1, now);
      R.shape([[156, 156], [160, 200, 172, 226], [204, 236, 238, 224], [250, 196, 246, 156]]); g.closePath(); fill('#17131f'); ink(BARK, 0.9, 1.3); haze(204, 208, 60, 34, 0.9 * (1 - 0.6 * k));
      at(196, 218, 0, () => { R.shape([[-30, 2], [-28, -10, -8, -12], [12, -14, 30, -6], [32, 4, 20, 5], [-10, 8, -30, 2]]); g.closePath(); fill('#7a3a3c'); ink('238,160,140', 1, 1.2); for (const e of [-16, -2, 12]) seg(e, -11, e + 4, 5, '238,160,140', 0.5, 0.9); }); for (const [x, y] of [[176, 204], [188, 200], [201, 204], [214, 200], [224, 205], [194, 194]]) { ell(x, y, 6, 3); fill('#b9c2d8'); ink('240,246,255', 1, 0.8); } at(216, 192, -0.25, () => { g.beginPath(); g.roundRect(-13, -3, 26, 6, 2); fill('#d9a94c'); ink('255,240,204', 1, 1); });
      for (let n = 0; n < 130; n++) { const u = RND[n + 40], v = RND[n + 240], on = k * 1.05 - v; if (on <= 0) continue; const x = 164 + u * 78, y = lerp(150, 224 - v * 62, cl(on * 5)); ell(x, y, 5 + RND[n + 400] * 4, 3.4 + RND[n + 500] * 2.4); fill(n % 3 ? 'rgba(67,52,47,0.8)' : 'rgba(92,70,60,0.8)'); }
    },
    three({ s, now }) { // 藤分三根
      const k = ramp(s, 0.4, 6.4); day(0.24); land(176, 0.6); R.wall(206, 5); creep(V3[0], 1, now, { w: 10, fruit: 0 }); [1, 2, 3].forEach((n) => creep(V3[n], k, now, { w: 7 })); haze(196, 214, 44, 36, 0.7, JUDAH); one(196, 214, JUDAH, 8, 1, now);
      [[1, 0.97, LAMP], [2, 0.96, GOLD], [3, 0.24, '240,178,124']].forEach(([n, u, c]) => { const [x, y] = thru(V3[n])(u * k); haze(x, y, 44, 38, 0.8, c); one(x, y, c, 7, 1, now); });
    },
    line({ s, now }) { // 山路上一代一站，走上伯利恒
      const k = ramp(s, 0.3, 6.8), F = thru(UP); day(0.35); K.hills(150, L, RR, 0.8); R.ground(150, '#33343c'); R.mount(306, 118, 150, 236, '#33344c'); R.village(300, 158, 0.62, 0.75, now, 3); R.road(F, 26, 10); for (const [x, y] of [[80, 214], [142, 208], [244, 244]]) R.olive(x, y, 0.8, now);
      for (let n = 0; n < 46; n++) { const x = 270 + RND[n] * 150, y = 226 + RND[n + 60] * 60, w = Math.sin(now + x) * 1.2; seg(x, y, x + 1 + w, y - 17, '236,200,110', 0.95, 1.1); ell(x + 1 + w, y - 19, 1.5, 4, 0.12); fill('rgba(236,200,110,0.95)'); } relay(F, 7, k, now, { c: LAMP, end: '236,158,96', r: 5.2, r1: 8 });
    },
    seven({ s, now }) { // 六个哥哥站着，第七个在羊群里
      const k = ramp(s, 0.4, 5.6); day(0.5); K.hills(140, L, RR, 0.8); R.ground(140, '#2c4040'); tufts(146, 130, now, 90); R.village(76, 176, 0.6, 0.5, now, 4); R.hill(300, 158, 260, 262, '#2f4a48');
      [[58, 206], [84, 200], [112, 208], [138, 200], [166, 210], [190, 202]].forEach(([x, y], n) => { const q = ramp(k, n * 0.09, n * 0.09 + 0.12); haze(x, y, 22, 18, 0.5 * q); one(x, y, LAMP, 6.4 - n * 0.35, q, now); });
      [[240, 196], [276, 186], [342, 188], [366, 206], [254, 228], [348, 236]].forEach(([x, y], n) => R.sheep(x, y, 0.62, now * 0.6 + n, n % 2)); const q = ramp(k, 0.6, 1); haze(306, 208, 70, 56, q); one(306, 212, GOLD, lerp(2, 8.5, q), 1, now); seg(324, 224, 324, 184, '196,150,100', 1, 2); g.beginPath(); g.arc(319, 184, 5, Math.PI, 0); ink('196,150,100', 1, 2);
    },
    sisters({ s, now }) { // 两个姐妹，四个外甥，每人旁边一把剑
      const k = ramp(s, 0.6, 5.4); day(0.25); K.hills(150, L, RR, 0.8); R.ground(150, '#2c2e42'); R.house(70, 178, 0.8, now); R.house(330, 178, 0.8, now); [[132, 196], [284, 196]].forEach(([x, y]) => { haze(x, y, 44, 36, 0.8, PINK); one(x, y, PINK, 8, 1, now); });
      [[60, 246, '186,226,124', 132], [122, 256, '196,120,150', 132], [184, 246, '126,214,244', 132], [300, 250, '200,200,112', 284]].forEach(([x, y, c, x0], n) => { const q = ramp(k, n * 0.18, n * 0.18 + 0.4), u = lerp(x0, x, q), v = lerp(196, y, q); haze(u, v, 28, 24, 0.7 * q, c); one(u, v, c, 6, q, now); fade(ramp(q, 0.8, 1), () => { R.spear(x + 22, y + 14, 58); R.shield(x + 30, y + 6, 1); }); });
    },
    bezalel({ s, now }) { // 三代往下，手艺人做好了约柜和灯台
      const k = ramp(s, 0.4, 6.4); K.sky(1); K.hills(150, L, RR, 0.5); R.ground(150, '#3a3138'); [[24, 170], [94, 160], [330, 160], [392, 172]].forEach(([x, y]) => R.booth(x, y, 0.85, 0.5)); R.fire(66, 240, 0.9, now); relay(thru(TRIO), 3, cl(k * 2.2), now, { c: LAMP, end: BEZ, r: 5.6, r1: 9 });
      fade(ramp(k, 0.3, 0.6), () => R.ark(248, 246, 1.05, now, { glow: ramp(k, 0.5, 1) })); fade(ramp(k, 0.6, 0.95), () => R.stand(352, 250, 1.1, now)); const t = Math.sin(now * 4) * 0.25 * (k < 0.98 ? 1 : 0); at(164, 238, 0.35 + t, () => { seg(0, 0, 0, -24, '196,150,100', 1, 3); ell(0, -26, 10, 6, 0.1); fill('#6f7588'); ink('222,204,170', 1, 1.1); seg(-3, -31, 3, -21, '196,150,100', 0.9, 1.6); });
    },
    gilead({ s, now, p }) { // 六十处灯；二十三处是睚珥的；后来一处处变红
      const lost = p.lost > 0.001, k = lost ? 1 : ramp(s, 0.4, 6), q = lost ? ramp(s, 0.4, 6.6) : 0; day(0.14); for (let n = 0; n < 5; n++) { const y = 146 + n * 24; path(Array.from({ length: 63 }, (_, i) => { const x = L + i * 20; return [x, y + 14 - 15 * Math.abs(Math.sin(x * 0.0125 + n * 1.3))]; })); g.lineTo(RR, 600); g.lineTo(L, 600); g.closePath(); fill(['#1c2a48', '#20304a', '#24364a', '#283b48', '#2c4044'][n]); ink(PALE, 0.5, 1); }
      NEAR.forEach((i, r) => { const [x, y] = CITY[i], jair = r < 23, on = jair ? ramp(k, r * 0.03, r * 0.03 + 0.1) : 0.35 * k, red = q > 0 ? cl((q * 1.9 - (420 - x) / 420 - 0.2 * RND[i]) * 5) : 0; { const w = 11 + RND[i + 90] * 6, c = red > 0.5 ? FOE : jair ? '232,196,150' : PALE; R.box(x - w / 2 + 5, y - 11, w * 0.7, 9, '#2c2838', c, 0.8, 1); R.box(x - w / 2 - 1, y - 7, w, 9, '#3a3140', c, 0.9, 1);  } if (red > 0.05) one(x, y - 2, FOE, 2.8, red, now); if (on * (1 - red) > 0.05) { if (jair) haze(x, y, 16, 13, 0.6 * on * (1 - red)); one(x, y - 2, jair ? GOLD : LAMP, jair ? 3 : 2, on * (1 - red), now); } });
      if (q > 0) for (let n = 0; n < 9; n++) { const u = cl(q * 1.4 - n * 0.04), x = lerp(450, 130 + (n % 3) * 34, u), y = 152 + n * 13; R.spear(x + 9, y + 10, 30); haze(x, y, 18, 14, 0.5, FOE); one(x, y, FOE, 5, 1, now); }
    },
    broken({ s, now }) { // 藤上两根枝，光到了尽头就灭
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 3.2, 6.4); day(0.08); land(176, 0.6); R.wall(214, 5); creep(DEAD[0], 1, now, { w: 8 }); for (const n of [1, 2]) { creep(DEAD[n], k, now, { w: 5, bare: q > 0.55, fruit: 0 }); const [x, y] = thru(DEAD[n])(k); if (q < 0.95) { haze(x, y, 34, 30, 0.7 * (1 - q)); one(x, y, LAMP, 6, 1 - q, now); } if (q > 0.2) out(x, y, 6, LAMP, q); }
      if (q > 0.5) for (let n = 0; n < 13; n++) { const u = cl((q - 0.5) * 3 - RND[n] * 0.5), [x, y] = thru(DEAD[1 + (n % 2)])(0.3 + RND[n + 30] * 0.6); at(lerp(x, x + (RND[n + 60] - 0.5) * 70, u), lerp(y, 210 + RND[n + 90] * 26, u * u), u * 5 + n, () => R.leaf(0, 0, 0, 9, 1)); }
    },
    sheshan({ s, now }) { // 屋前：父亲、几个女儿；青色的仆人走过来
      const k = ramp(s, 1, 5.6); day(0.3); K.hills(150, L, RR, 0.8); R.ground(168, '#33323e'); R.house(110, 200, 1.5, now); R.olive(352, 200, 1.1, now); haze(110, 226, 40, 32, 0.7); one(110, 226, LAMP, 9, 1, now); [[56, 236], [78, 252]].forEach(([x, y]) => one(x, y, PINK, 5.4, 1, now));
      const x = lerp(336, 236, k); R.prints((u) => [lerp(350, 236, u), 248 + 7 * Math.sin(u * 5)], k, EGY, 1.2, 0.11); haze(x, 238, 38, 32, 0.8, EGY); one(x, 238, EGY, 7.5, 1, now); const u = lerp(136, 208, k); haze(u, 240, 38, 32, 0.8, PINK); one(u, 240, PINK, 7.5, 1, now); K.jar(172, 208, 30); K.jar(190, 212, 22);
    },
    thirteen({ s, now }) { // 两点光的地方长出一根长藤，十三节一节节亮
      const k = ramp(s, 0.3, 7); day(0.32); land(180, 0.6); R.wall(222, 5); creep(LONG, lerp(0.06, 1, k), now, { w: 8, fruit: 0 }); haze(18, 226, 50, 40, 0.7, EGY); one(6, 226, EGY, 6.5, 1, now); one(28, 234, PINK, 6.5, 1, now); relay(thru(LONG), 13, k, now, { c: '210,232,226', end: GOLD, r: 4.6, r1: 7.5, u0: 0.06, u1: 0.97, trail: 0 });
    },
    towns({ s, now }) { // 光落到山头，变成城
      const k = ramp(s, 0.3, 6.8); day(0.22); K.hills(140, L, RR, 0.8); R.ground(150, '#24363e'); [[70, 208, 84], [170, 178, 70], [274, 200, 88], [362, 172, 66], [130, 268, 92], [318, 272, 96]].forEach(([x, y, w], n) => { const q = ramp(k, n * 0.13, n * 0.13 + 0.3); R.shape([[x - w, y + 26], [x - w * 0.55, y - 12, x, y - 14], [x + w * 0.55, y - 12, x + w, y + 26]]); fill(n > 3 ? '#2a4444' : '#264040'); ink(LEAF, 0.7, 1.1); const v = lerp([62, 20, 84, 38, 104, 70][n], y - 22, q), on = ramp(q, 0.75, 1); fade(on, () => R.village(x, y - 4, 0.3, 0.9, now, n * 3)); const w1 = lerp(v, y + 10, on); haze(x, w1, 30, 26, 0.9 * (1 - 0.5 * on), JUDAH); one(x, w1, JUDAH, 5.5, 1, now); });
    },
    bethlehem({ s, now }) { // 矮坡上的伯利恒，窗一扇扇亮
      const k = ramp(s, 0.6, 6); K.sky(1); K.hills(150, L, RR, 0.8); R.ground(210, '#26383c'); R.mount(200, 128, 330, 214, '#2a3a48', PALE); R.village(200, 196, 1.12, k, now, 0.5); tufts(216, 60, now, 80); R.sheep(70, 250, 0.7, now * 0.5, 1); R.sheep(110, 262, 0.7, now * 0.5 + 1, 0); R.sheep(330, 256, 0.7, now * 0.5 + 2, 1); haze(200, 236, 46, 34, 0.8, JUDAH); one(200, 236, JUDAH, 8.5, 1, now); haze(200, 120, 190, 90, 0.5 * k); R.olive(30, 226, 1.1, now); R.olive(372, 226, 1.1, now);
    },
    scribes({ s, now }) { // 灯下一卷皮，一行一行写出来
      const k = ramp(s, 0.4, 7.4); R.room(now, { win: 64 }); R.box(108, 206, 184, 9, '#5a4030', BARK, 1, 1.4); for (const x of [120, 276]) R.box(x, 215, 6, 26, '#4a3428', BARK, 1, 1); R.hideRoll(200, 158, 150, 84, 0.06 + 0.94 * k); R.box(300, 206, 44, 36, '#3e2e2c', BARK, 1, 1.2); R.lamp(318, 200, now, 1, 1.35); [[84, 226, 8], [330, 258, 6.5], [150, 258, 6.5]].forEach(([x, y, r]) => { haze(x, y, 34, 28, 0.6); one(x, y, LAMP, r, 1, now); });
      const row = Math.floor(k * 5.99), u = (k * 6) % 1; at(150 + 100 * u, 130 + row * 11, 0.5, () => { seg(0, 0, 6, -30, '226,194,112', 1, 2.4); seg(0, 0, 1.4, -6, '30,20,20', 1, 2); }); for (const [x, y] of [[36, 236], [52, 244], [30, 250]]) K.jar(x, y, 26);
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
