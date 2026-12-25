// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《历代志上》第 4 章故事版的画面：犹大的别的家族和西缅。这一章的家谱是一条溪水：水流到哪里，哪里的田就绿，那里就住下一族人。
// 光：犹大 橙，雅比斯 金，母亲与妻子 淡粉，兄弟们 蓝白；法老的女儿 淡青绿；西缅人 浅青（照约书亚记、士师记）；含的后代 橙褐；亚玛力人 砖红。上帝没有样子，只有从上面来的金光。
import { GOLD, L, LAMP, PALE, R as RR, cl, lerp, makeFilm, ramp } from '../kit.js';
import { kin } from '../genesis-36.js';
import { tongues } from '../genesis-10.js';
import { JUDAH } from '../1chronicles-2.js';
import { BARK, FOE, LEAF, PINK, RND, roots } from '../1chronicles-1.js';

const SIM = '150,214,226', BITH = '150,232,206', HAMC = '206,150,110';

/** 溪水与田：stream(点, w0, w1, k, now) 从头流到 k；field(x, y, w, wet, now, kind) 一块石头围边的梯田，wet 浇了几成（苗跟着长） */
export function brooks(K) {
  const R = roots(K), { g, at, ell, fill, ink, path, seg } = K, { thru } = R;
  const stream = (P, w0, w1, k, now) => { if (k <= 0.01) return; const f = thru(P), N = Math.max(6, Math.ceil((f.all * k) / 8)), A = [], B = []; for (let i = 0; i <= N; i++) { const u = (i / N) * k, [x, y] = f(u), [nx, ny] = R.side(f, u), w = lerp(w0, w1, u) * 0.5 * (k < 1 ? cl((1 - i / N) * 6, 0.3) : 1) * (1 + 0.1 * Math.sin(u * f.all * 0.09)); A.push([x + nx * w, y + ny * w]); B.push([x - nx * w, y - ny * w]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#24568f'); path(A); ink(LAMP, 0.85, 1); path(B); ink(LAMP, 0.85, 1); const M = Math.floor((f.all * k) / 20); for (let n = 0; n < M; n++) { const u = ((n + ((now * 0.5) % 1)) / M) * k, [nx, ny] = R.side(f, u), e = [-0.27, 0.22, -0.06, 0.3][n % 4] * lerp(w0, w1, u), [x0, y0] = f(u), [a0, b0] = f(Math.min(k, u + (4 + (n % 3) * 3) / f.all)), x = x0 + nx * e, y = y0 + ny * e, a = a0 + nx * e, b = b0 + ny * e; seg(x, y, a, b, LAMP, 0.55 * Math.min(1, (k - u) * 12), 0.9); } };
  const field = (x, y, w, wet, now, kind = 0) => { const h = w * 0.36, S = () => { R.shape([[x - w, y], [x - w * 0.8, y - h, x, y - h * 0.95], [x + w * 0.9, y - h, x + w, y - h * 0.05], [x + w * 0.7, y + h, x - w * 0.1, y + h * 0.9], [x - w * 0.9, y + h * 0.8, x - w, y]]); g.closePath(); }; S(); fill(wet > 0.5 ? '#24463e' : '#3a3436'); ink('222,204,170', 0.85, 1.4); g.save(); S(); g.clip(); for (let r = -2; r <= 2; r++) for (let n = -7; n <= 7; n++) { const a = x + n * w * 0.14 + r * 3, b = y + r * h * 0.4 + 4, q = cl(wet * 1.6 - RND[(n + 8) * 5 + r + 2] * 0.5) * (kind === 1 ? 15 : 9); if (q < 0.8) { seg(a - w * 0.06, b, a + w * 0.06, b + 0.6, '190,150,110', 0.55, 1); continue; } const c = kind === 1 ? '236,200,110' : LEAF, s = Math.sin(now * 1.2 + a) * 0.8; seg(a, b, a + s, b - q, c, 0.9, 1); seg(a, b - q * 0.4, a + 3 + s, b - q * 0.75, c, 0.8, 0.9); if (kind === 1 && q > 9) { ell(a + s, b - q, 1.2, 2.8); fill(`rgba(${c},1)`); } } g.restore(); };
  /** 井：石头围口，旁边一只水罐 */
  const well = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); ell(0, -8, 17, 6); fill('#0c1a36'); for (let n = 0; n < 9; n++) { const a = (n / 8) * Math.PI; at(Math.cos(a) * 18, -7 + Math.sin(a) * 7, 0, () => { g.beginPath(); g.roundRect(-5.5, -4, 11, 12, 3); fill(n % 2 ? '#424c6a' : '#39425f'); ink('222,204,170', 0.95, 1); }); } ell(0, -9, 17, 6, 0, Math.PI, Math.PI * 2); ink('222,204,170', 0.95, 2.2); for (const e of [-1, 1]) { seg(e * 22, 4, e * 20, -36, BARK, 1, 2.6); seg(e * 20, -36, e * 24, -41, BARK, 1, 1.8); seg(e * 20, -36, e * 16, -41, BARK, 1, 1.8); } seg(-25, -38, 25, -38, BARK, 1, 2.6); seg(3, -38, 3, -16, '226,200,150', 1, 1.3); R.shape([[-3, -17], [-4, -8, 3, -7], [10, -8, 9, -17]]); g.closePath(); fill('#6a4630'); ink(BARK, 1, 1); K.jar(36, 8, 18); });
  return { ...R, brook: stream, field, well };
}

export const BEATS = [
  { at: '又从犹大数起', set: 'spread', dur: 8.5, p: { on: 1 } },
  { at: '有一家只多写了一个妹妹的名字', set: 'sister', dur: 7, p: { on: 1 } },
  { at: '亚施户有两个妻子', set: 'two', dur: 8, p: { on: 1 } },
  { at: '名单忽然停下来，讲起一个人', set: 'jabez', dur: 7.5, p: { on: 1 } },
  { at: '名字是母亲起的', set: 'born', dur: 7.5, p: { on: 1 } },
  { at: '向以色列的上帝呼求', set: 'pray', dur: 8, p: { on: 1 } },
  { at: '把他所求的赐给了他', set: 'pray', dur: 8.5, p: { on: 1, wide: 1 } },
  { at: '往下有俄陀聂', set: 'caleb', dur: 7.5, p: { on: 1 } },
  { at: '又有一个约押', set: 'craft', dur: 8, p: { on: 1 } },
  { at: '法老的女儿比提雅', set: 'bithiah', dur: 8, p: { on: 1 } },
  { at: '有几家是织细麻布的', set: 'loom', dur: 8, p: { on: 1 } },
  { at: '还有几家是陶匠', set: 'potter', dur: 8, p: { on: 1 } },
  { at: '数完犹大，数西缅', set: 'simeon', dur: 8, p: { on: 1 } },
  { at: '他们住在别是巴', set: 'south', dur: 8, p: { on: 1 } },
  { at: '后来有些人家大大增多了', set: 'seek', dur: 8, p: { on: 1 } },
  { at: '他们找到了', set: 'found', dur: 8, p: { on: 1 } },
  { at: '在犹大王希西家的日子', set: 'found', dur: 8, p: { on: 1, taken: 1 } },
  { at: '又有五百个西缅人', set: 'seir', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.pray = { on: 0, wide: 0 }; START.found = { on: 0, taken: 0 };

const MAIN = [[270, 142], [252, 162], [220, 176], [226, 200], [180, 220], [172, 244], [120, 262], [96, 300]];
const SIDE = [[[222, 180], [160, 184], [112, 186], [66, 184]], [[246, 166], [290, 176], [320, 180], [352, 182]], [[174, 232], [140, 226], [104, 236], [62, 238]], [[214, 208], [252, 222], [286, 246], [338, 244]]];
const TWO = [[[60, 142], [84, 160], [122, 170]], [[122, 170], [110, 200], [140, 226], [120, 258], [136, 300]], [[122, 170], [190, 172], [250, 190], [330, 184], [420, 204], [560, 200], [820, 210]]];
const SIMB = [[[-60, 196], [36, 206], [110, 214], [180, 208], [236, 232]], [[90, 212], [104, 194], [122, 180]], [[168, 210], [184, 192], [206, 186]], [[70, 212], [84, 234], [108, 258]]];
const SEEK = [[-20, 262], [70, 246], [130, 224], [210, 222], [280, 196], [340, 172]], CLIMB = [[-10, 266], [70, 256], [130, 236], [190, 232], [236, 208], [280, 196], [316, 172]];
const FIELDJ = [[116, 206], [246, 192], [288, 244], [150, 254]];

const SETS = (K) => {
  const R = brooks(K), T = tongues(K), N = kin(K), { g, at, ell, fill, ink, path, seg } = K, { above, box, brook, day, fade, field, haze, land, one, out, pts, relay, sheep, thru, tufts, well } = R;
  const loom = (x, y, k, now, t) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) seg(e * 52, 0, e * 46, -104, BARK, 1, 5); seg(-56, -100, 56, -100, BARK, 1, 6); const h = 62 * t; for (let n = 0; n < 23; n++) seg(-42 + n * 3.8, -97, -42 + n * 3.8 + Math.sin(now + n) * 0.4, -14, '240,232,212', 0.7, 0.8); box(-43, -97, 86, h, '#b8ad98', '240,232,212', 1, 1); for (let q = 4; q < h; q += 4) seg(-43, -97 + q, 43, -97 + q, '110,96,90', 0.5, 0.8); for (let n = 0; n < 8; n++) { ell(-40 + n * 11.4, -9, 4.4, 5); fill('#7a4e3a'); ink('236,170,132', 1, 1); } });
  return {
    spread({ s, now }) { // 溪水从山里下来，分进四块田，田绿了，灯亮了
      const k = ramp(s, 0.2, 7.4); day(0.25); K.hills(148, L, RR, 1); R.ground(148, '#2c3036'); tufts(154, 120, now, 40); brook(MAIN, 6, 20, cl(k * 1.8), now); R.house(132, 158, 0.6, now); one(160, 162, JUDAH, 7, 1, now); haze(160, 162, 46, 36, 0.8, JUDAH);
      SIDE.forEach((P, n) => { const q = cl((k - 0.22 - n * 0.12) * 3); brook(P, 6, 4, q, now); }); [[58, 184], [348, 194], [62, 252], [330, 256]].forEach(([x, y], n) => { const q = ramp(k, 0.45 + n * 0.12, 0.65 + n * 0.12); field(x, y, 48, q, now, n % 2); fade(q, () => T.village(x, y - 20, 0.5, 4, n * 6)); haze(x, y - 10, 34, 24, 0.6 * q, JUDAH); one(x + (n % 2 ? -30 : 30), y - 16, JUDAH, 5, q, now); });
    },
    sister({ s, now }) { // 三兄弟在井边，妹妹来打水，亮起来
      const k = ramp(s, 0.8, 5); day(0.35); K.hills(150, L, RR, 0.8); R.ground(158, '#33343c'); R.house(86, 188, 0.95, now); R.olive(344, 200, 1.1, now); well(214, 226, 1.5); [[110, 224], [80, 236], [130, 246]].forEach(([x, y]) => one(x, y, LAMP, 6, 1, now)); const x = lerp(340, 276, k); haze(x, 224, 20 + 34 * k, 18 + 26 * k, 0.4 + 0.6 * k, PINK); one(x, 224, PINK, lerp(3.5, 8.5, k), 1, now); R.prints((u) => [lerp(352, 276, u), 238 + 4 * Math.sin(u * 5)], k, PINK, 1.2, 0.12);
    },
    two({ s, now }) { // 一条水分两股：一边四个，一边三个
      const k = ramp(s, 0.4, 6.4); day(0.22); K.hills(142, L, RR, 0.9); R.ground(142, '#2c3438'); tufts(150, 120, now, 50); brook(TWO[0], 7, 12, 1, now); brook(TWO[1], 9, 16, k, now); brook(TWO[2], 9, 16, k, now); haze(122, 152, 36, 30, 0.7); one(128, 152, LAMP, 8, 1, now); [[52, 212, 0.75, 84, 216], [296, 170, 0.75, 332, 168]].forEach(([x, y, z, a, b], n) => { R.house(x, y, z, now, { lit: k }); haze(a, b, 30, 24, 0.8 * k, PINK); one(a, b, PINK, 7.5, k, now); });
      [[36, 238], [88, 250], [44, 268], [176, 236]].forEach(([x, y], n) => { const q = ramp(k, 0.35 + n * 0.13, 0.5 + n * 0.13); field(x, y + 4, 25, q, now); one(x + 8, y - 10, JUDAH, 4.8, q, now); }); [[240, 222], [304, 226], [366, 236]].forEach(([x, y], n) => { const q = ramp(k, 0.4 + n * 0.16, 0.56 + n * 0.16); field(x, y + 6, 28, q, now, 1); one(x - 8, y - 10, '255,196,120', 4.8, q, now); });
    },
    jabez({ s, now }) { // 一排灯火里，一点停下来，变亮
      const k = ramp(s, 1, 5.4); day(0.18); K.hills(150, L, RR, 0.8); R.ground(156, '#2a2f3c'); R.house(68, 190, 0.8, now, { lit: 1 - 0.5 * k }); R.house(334, 188, 0.8, now, { lit: 1 - 0.5 * k }); [[52, 226], [96, 214], [146, 226], [262, 224], [306, 214], [352, 228]].forEach(([x, y]) => { one(x, y, LAMP, 5, 1 - 0.45 * k, now); }); haze(204, 214, 40 + 70 * k, 32 + 50 * k, 0.5 + 0.6 * k); one(204, 214, k > 0.05 ? GOLD : LAMP, lerp(5, 10, k), 1, now); for (let n = 0; n < 7; n++) { const u = cl(k * 1.3 - n * 0.05); one([52, 96, 146, 204, 262, 306, 352][n], 254 + (n % 2) * 5, LAMP, 1.4, 0.4 * u, now); }
    },
    born({ s, now }) { // 夜里的屋子：母亲的光缩着、抖着，天亮时旁边多了一小点
      const k = ramp(s, 2.6, 6), h = 1 - ramp(s, 2.6, 4.4); R.room(now, { win: 306 }); g.fillStyle = `rgba(6,9,24,${0.45 * h})`; g.fillRect(L, -400, RR - L, 1100); box(48, 184, 44, 26, '#4a3a32', BARK, 1, 1.2); R.lamp(66, 178, now, 0.35 + 0.65 * k, 1.1); R.mat(190, 236, 130); const j = h * 1.6 * Math.sin(now * 13); haze(178 + j, 208, 56, 42, 0.5 + 0.5 * k, PINK); one(178 + j, 208, PINK, lerp(5.5, 9, k), 0.75 + 0.25 * k, now); for (const [x, y] of [[270, 226], [292, 236]]) one(x, y, '250,196,176', 6, 1, now); for (let n = 0; n < 9; n++) { const u = (now * 0.5 + n * 0.37) % 1; ell(178 + (RND[n] - 0.5) * 90, 208 - 40 * u - RND[n + 9] * 20, 1.2, 1.2); fill(`rgba(${PINK},${0.7 * h * Math.sin(Math.PI * u)})`); } haze(220, 214, 34, 28, k); one(220, 214, GOLD, 5, k, now); K.jar(350, 232, 32); K.jar(330, 238, 22);
    },
    pray({ s, now, p }) { // 小小一块地，石头围着；地界往外挪，田一片片绿
      const w = p.wide, k = w > 0.001 ? 1 : ramp(s, 0.6, 5.6), m = lerp(0.62, 1.95, w); day(0.16 + 0.34 * w); K.hills(146, L, RR, 0.9); R.ground(152, w > 0.5 ? '#2a3a3a' : '#33302f'); const C = [200, 224], E = FIELDJ.map(([x, y]) => [C[0] + (x - C[0]) * m, C[1] - 6 + (y - C[1]) * lerp(0.6, 1.5, w)]);
      path(E); g.closePath(); fill(w > 0.3 ? '#26483f' : '#3f3836'); const Q = [], X0 = 200 - 34 * m, Y0 = 220 + 12 * w; for (let n = 0; n < 52; n++) { const i = Math.floor(n / 13), u = (n % 13) / 13, a = E[i], b = E[(i + 1) % 4]; Q.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + (RND[n + 700] - 0.5) * 3]); } for (let n = 0; n < (w > 0.02 ? 150 : 34); n++) { const a = 0.04 + RND[n] * 0.92, b = 0.08 + RND[n + 160] * 0.88, x = lerp(lerp(E[0][0], E[1][0], a), lerp(E[3][0], E[2][0], a), b), y = lerp(lerp(E[0][1], E[1][1], a), lerp(E[3][1], E[2][1], a), b), q = Math.max(4 * (n < 34 ? 1 : 0), cl(w * 1.5 - RND[n + 400] * 0.5) * 13); if (Math.hypot(x - X0, y - Y0) > 14) { seg(x, y, x + Math.sin(now + x), y - q, n % 3 ? '236,200,110' : LEAF, 0.9, 1.1); if (n % 3 && q > 6) { ell(x, y - q, 1.2, 3); fill('rgba(236,200,110,1)'); } } }
      Q.sort((a, b) => a[1] - b[1]).forEach(([x, y], n) => { ell(x, y, 5.2 + RND[n + 300] * 3, 3.8); fill(n % 2 ? '#4c5674' : '#414a68'); ink('222,204,170', 0.95, 1); }); above(200, (0.15 + 0.35 * k) * (1 + 0.9 * w), now); if (w < 0.98) for (let n = 0; n < 7; n++) { const u = (now * 0.22 + n / 7) % 1; one(X0 + Math.sin(n * 2.1) * 12, lerp(Y0 - 14, 60, u), GOLD, 1.8, 0.9 * k * Math.sin(Math.PI * u) * (1 - w), now); }
      haze(X0, Y0, 60, 46, 1); one(X0, Y0, GOLD, 9, 1, now); if (w > 0.5) { fade(ramp(w, 0.5, 0.9), () => { R.house(110, 186, 0.7, now); sheep(262, 214, 0.7, now * 0.5, 1); sheep(296, 236, 0.7, now * 0.5 + 1, 0); R.olive(238, 196, 0.9, now); }); }
    },
    caleb({ s, now }) { // 山路上两个人：老的在前，走向有大葡萄的山谷
      const k = ramp(s, 0.4, 6), F = thru(SEEK); day(0.45); K.hills(142, L, RR, 1); R.ground(150, '#33403e'); R.hill(330, 130, 230, 230, '#2f4a48'); R.hebron(332, 158, 0.3, now, { lit: 0.7 }); R.road(F, 26, 9); tufts(156, 110, now, 60); for (const [x, y] of [[60, 206], [150, 190], [236, 262], [340, 236]]) R.olive(x, y, 0.95, now); for (const [d, c, r] of [[0, '240,178,124', 9], [0.13, '92,214,180', 7.5]]) { const [x, y] = F(cl(0.14 + k * 0.62 - d)); haze(x, y - 4, 44, 34, 0.8, c); one(x, y - 4, c, r, 1, now); if (d === 0) seg(x + 14, y + 8, x + 14, y - 30, BARK, 1, 2.2); }
    },
    craft({ s, now }) { // 匠人谷：炉火一处处点着，做好的东西摆出来
      const k = ramp(s, 0.3, 6.2); K.sky(1); K.hills(140, L, RR, 0.8); R.mount(40, 96, 200, 214, '#26283f'); R.mount(372, 92, 200, 214, '#26283f'); R.ground(206, '#33303a'); [[72, 232], [168, 222], [262, 230], [350, 224]].forEach(([x, y], n) => { const q = ramp(k, n * 0.18, n * 0.18 + 0.2); box(x - 20, y - 12, 40, 14, '#4a4450', '222,204,170', 0.9, 1.1); R.fire(x, y - 10, 0.75 * q, now, q); haze(x, y - 16, 60, 44, 0.7 * q, '240,150,80'); one(x + 34, y + 2, JUDAH, 6, 0.5 + 0.5 * q, now); if (q > 0.2) { const t = Math.sin(now * 5 + n) * 0.4; at(x + 24, y + 6, -0.3 + t, () => { seg(0, 0, 0, -20, BARK, 1, 2.4); ell(0, -22, 8.5, 5, 0.1); fill('#6f7588'); ink('222,204,170', 1, 1); seg(-2, -26, 2, -18, BARK, 0.9, 1.4); }); } });
      fade(ramp(k, 0.4, 0.6), () => at(116, 262, Math.PI / 2 - 0.2, () => { seg(0, 14, 0, -14, BARK, 1, 3); R.shape([[-5, -14], [-8, -34, 0, -42], [8, -34, 5, -14]]); g.closePath(); fill('#c98a52'); ink('255,226,170', 1, 1.1); })); fade(ramp(k, 0.6, 0.8), () => K.jar(214, 268, 30)); fade(ramp(k, 0.8, 1), () => { for (const e of [0, 1]) { ell(300 + e * 26, 262, 10, 5); fill('#c98a52'); ink('255,226,170', 1, 1.2); ell(300 + e * 26, 260, 7, 3); fill('#6e4630'); } });
    },
    bithiah({ s, now }) { // 从南边的河和棕树那边走来，进了山里的门
      const k = ramp(s, 0.5, 6.4); day(0.3); K.hills(146, 180, RR, 1); R.ground(154, '#3a3638'); g.fillStyle = '#4a3f3a'; path([[L, 154], [150, 154], [110, 300], [L, 300]]); g.closePath(); g.fill(); T.river(T.bend([[60, 156, 5], [44, 190, 10], [66, 230, 14], [48, 300, 22]]), now); for (const [x, y] of [[18, 196], [92, 186], [100, 240], [14, 250]]) K.palm(x, y, 42, 0.95); R.house(322, 200, 1.2, now); R.olive(248, 184, 0.9, now); const F = (u) => [lerp(110, 262, u), 236 + 6 * Math.sin(u * 4) - 8 * u]; R.prints(F, k, BITH, 1.3, 0.09); const [x, y] = F(k); haze(x, y - 6, 60, 46, 0.9, BITH); one(x, y - 6, BITH, 9, 1, now); g.beginPath(); g.arc(x, y - 6, 12, -2.3, -0.84); ink('255,226,158', 1, 2); haze(300, 226, 44, 34, 0.8, JUDAH); one(300, 226, JUDAH, 8.5, 1, now); for (const [a, b, t] of [[322, 244, 0.86], [344, 236, 0.93], [282, 250, 0.97]]) one(a, b, '255,196,120', 4.8, ramp(k, t - 0.08, t), now);
    },
    loom({ s, now }) { // 立着的织机，布一寸寸往下长
      const k = ramp(s, 0.3, 7.2); R.room(now, { win: 60 }); box(20, 184, 40, 24, '#4a3a32', BARK, 1, 1.2); R.lamp(38, 178, now, 1, 1.1); loom(196, 236, 1.2, now, 0.12 + 0.88 * k); const u = Math.sin(now * 2.2) * 0.5 + 0.5; one(lerp(140, 252, u), 236 - 1.2 * 97 + 1.2 * 62 * (0.12 + 0.88 * k) + 5, '255,250,236', 2.2, 1, now); [[122, 246], [280, 240]].forEach(([x, y]) => { haze(x, y, 40, 32, 0.8, JUDAH); one(x, y, JUDAH, 7.5, 1, now); }); for (let n = 0; n < 3; n++) fade(ramp(k, 0.3 + n * 0.25, 0.45 + n * 0.25), () => R.folded(338, 246 - n * 13, 0.85, '#a79d8a', '240,232,212'));
    },
    potter({ s, now }) { // 转盘上的泥慢慢拉成罐子，窑火，成排的罐
      const k = ramp(s, 0.4, 6); day(0.2); K.hills(140, L, RR, 0.8); R.ground(166, '#3a3034'); R.zion(320, 172, 0.42, now, { lit: 0.8, house: 1 }); at(64, 222, 0, () => { R.shape([[-40, 4], [-42, -30, -14, -52], [0, -60, 14, -52], [42, -30, 40, 4]]); g.closePath(); fill('#6a4238'); ink('236,170,132', 1, 1.6); for (let r = 0; r < 4; r++) seg(-38 + r * 6, -8 - r * 12, 38 - r * 6, -8 - r * 12, '236,170,132', 0.4, 1); R.shape([[-13, 4], [-13, -16, 0, -18], [13, -16, 13, 4]]); g.closePath(); fill('#140c14'); ink('236,170,132', 1, 1.2); }); R.fire(64, 224, 0.5, now); haze(64, 214, 70, 50, 0.8, '240,150,80'); R.smoke(64, 166, 60, now, 0.6);
      at(196, 246, 0, () => { ell(0, 0, 40, 12); fill('#4c5674'); ink('222,204,170', 1, 1.6); for (let n = 0; n < 5; n++) { const a = now * 4 + n * 1.26; seg(Math.cos(a) * 24, Math.sin(a) * 7, Math.cos(a) * 36, Math.sin(a) * 11, '222,204,170', 0.5, 1); } const h = lerp(14, 58, k), w = lerp(24, 19, k); R.shape([[-w * 0.5, 0], [-w * 1.3, -h * 0.5, -w * 0.45, -h * 0.86], [-w * 0.6, -h], [w * 0.6, -h], [w * 0.45, -h * 0.86], [w * 1.3, -h * 0.5, w * 0.5, 0]]); g.closePath(); fill('#8a5440'); ink('236,170,132', 1, 1.6); for (let q = 0.25; q < 0.9; q += 0.16) seg(-w * 0.62, -h * q, w * 0.62, -h * q, '236,170,132', 0.45, 0.9); }); haze(258, 238, 40, 32, 0.8, JUDAH); one(258, 238, JUDAH, 8, 1, now); one(128, 244, JUDAH, 6.5, 1, now);
      [[300, 226], [326, 230], [352, 226], [378, 232], [312, 252], [340, 256], [366, 254]].forEach(([x, y], n) => fade(ramp(k, n * 0.12, n * 0.12 + 0.15), () => K.jar(x, y + 6, 30)));
    },
    simeon({ s, now }) { // 南边的旱地：一股水养得一大丛，别的几股细细的就干了
      const k = ramp(s, 0.3, 6.4); day(0.4); K.hills(150, L, RR, 0.8); R.ground(150, '#4a3e38'); tufts(156, 120, now, 50, '196,170,120'); brook(SIMB[0], 14, 12, k, now); SIMB.slice(1).forEach((P) => brook(P, 4, 1.2, cl(k * 1.6 - 0.3), now)); haze(36, 188, 40, 30, 0.8, SIM); one(36, 188, SIM, 7.5, 1, now); field(278, 246, 104, ramp(k, 0.5, 1), now);
      R.pts(22, 280, 240, 84, 20, 5).forEach(([x, y], n) => { const q = ramp(k, 0.5 + n * 0.018, 0.6 + n * 0.018); one(x, y, n % 4 === 3 || n === 0 ? PINK : SIM, 4.2, q, now); }); [[126, 172], [212, 178], [118, 262]].forEach(([x, y], n) => { const q = ramp(k, 0.4, 0.6); field(x, y + 6, 15, 0, now); one(x + 6, y - 6, SIM, 4, q, now); if (n === 1) one(x - 8, y - 4, SIM, 3.4, q, now); });
    },
    south({ s, now }) { // 旷野边上的小城，一处处有井
      const k = ramp(s, 0.3, 6.6); K.sky(1); K.hills(148, L, RR, 0.7); R.ground(148, '#40372f'); [[56, 178], [150, 168], [250, 176], [350, 170], [100, 214], [310, 218], [40, 252], [368, 256]].forEach(([x, y], n) => { const q = ramp(k, n * 0.1, n * 0.1 + 0.16); T.village(x, y, 0.75, 4, n * 8, 0.35 + 0.65 * q); haze(x, y - 4, 36, 24, 0.6 * q, SIM); one(x - 6, y + 10, SIM, 4.6, q, now); }); well(204, 250, 1.6); const u = (Math.sin(now * 0.8) + 1) / 2; haze(168, 244, 36, 28, 0.8, SIM); one(168, 244, SIM, 7, 1, now); for (let n = 0; n < 3; n++) sheep(110 + n * 24, 262 - (n % 2) * 8, 0.6, now * 0.5 + u + n, n % 2);
    },
    seek({ s, now }) { // 十三个首领赶着羊往东去
      const k = ramp(s, 0.4, 7), F = thru(SEEK); day(0.5); K.hills(144, L, RR, 1); R.ground(152, '#4a4038'); R.mount(80, 118, 190, 172, '#33303c'); R.mount(392, 112, 170, 190, '#2f3f42'); tufts(160, 110, now, 40, '196,170,120'); R.road(F, 30, 9); for (let n = 0; n < 13; n++) { const u = 0.2 + k * 0.62 - n * 0.026; if (u < 0) continue; const [x, y] = F(u), z = lerp(1, 0.6, u); haze(x, y - 6, 18, 14, 0.5, SIM); one(x, y - 6 + (n % 2 ? 7 : -6) * z, SIM, 5 * z, 1, now); } for (let n = 0; n < 11; n++) { const u = 0.02 + k * 0.52 - n * 0.045; if (u < -0.02) continue; const [x, y] = F(u); sheep(x, y + 12 + (n % 3) * 9, lerp(0.62, 0.4, u), now * 3 * (1 - k) + n, 0); }
    },
    found({ s, now, p }) { // 宽阔安静的绿草地，几顶帐篷；后来帐篷暗下去，另一种光住进来
      const t = p.taken, k = t > 0.001 ? 1 : ramp(s, 0.3, 5.4); day(0.55 - 0.45 * t); K.hills(142, L, RR, 0.9); R.ground(146, '#24483e'); tufts(150, 130, now, 260); brook([[330, 146], [300, 170], [330, 200], [290, 236], [310, 300]], 5, 18, 1, now); const B = [[70, 176], [156, 168], [238, 180], [108, 214]];
      B.forEach(([x, y], n) => { const q = 1 - ramp(t, 0.1 + n * 0.12, 0.3 + n * 0.12), z = ramp(t, 0.7, 0.95); R.booth(x, y, 1, Math.max(q, z) * 0.9); for (const [a, b] of [[-26, 10], [-10, 14], [12, 11]]) { if (q > 0.03) one(x + a, y + b, HAMC, 3.8, q, now); if (q < 0.9) out(x + a, y + b, 3.4, HAMC, (1 - q) * 0.9 * (1 - 0.6 * z)); } if (z > 0) { haze(x + 32, y + 8, 24, 18, 0.7 * z, SIM); one(x + 32, y + 8, SIM, 5, z, now); } });
      const x0 = lerp(-60, 20, k); for (let n = 0; n < 9; n++) { const x = x0 + n * 21 + RND[n + 33] * 14 + lerp(0, 110, t) * (0.3 + RND[n + 50]), y = 238 + ((n * 2) % 5) * 8; sheep(x, y, 0.6, now * 0.5 + n, 1); } for (let n = 0; n < 5; n++) one(x0 + 12 + n * 26 + 60 * t, 228 + (n % 2) * 6, SIM, 4.8, 1 - 0.7 * t, now); if (t > 0.02) for (let n = 0; n < 6; n++) R.spear(x0 + 20 + n * 24 + 60 * t, 236, 34, (1 - ramp(t, 0.7, 1)));
    },
    seir({ s, now }) { // 五百人的一长队上红岩山，山里几处砖红的光灭了，新的灯亮
      const k = ramp(s, 0.3, 7.4), F = thru(CLIMB); N.seir(now, { y: 142, day: 0.15 }); N.crag(330, 226, 190, 128, 2); N.crag(200, 200, 110, 74, 3); R.road(F, 26, 8); for (let n = 0; n < 120; n++) { const u = k * 1.05 - RND[n] * 0.55; if (u < 0.01) continue; const [x, y] = F(Math.min(1, u)), z = lerp(1.1, 0.55, u); one(x + (RND[n + 200] - 0.5) * (16 * z + 90 * ramp(u, 0.75, 1)), y + (RND[n + 400] - 0.5) * (20 * z + 44 * ramp(u, 0.8, 1)), SIM, 2.5 * z, 0.95, now); } for (let n = 0; n < 4; n++) { const [x, y] = F(Math.min(1, k * 1.05 - n * 0.09 + 0.02)); if (k > 0.1) { haze(x, y - 5, 22, 18, 0.7, SIM); one(x, y - 5, SIM, 5.4 - k, 1, now); } }
      [[300, 206], [344, 212], [372, 198], [328, 188]].forEach(([x, y], n) => { const q = 1 - ramp(k, 0.55 + n * 0.08, 0.7 + n * 0.08); if (q > 0.03) one(x, y, '232,142,98', 4.6, q, now); else out(x, y, 3.8, '232,142,98', 0.8); }); fade(ramp(k, 0.85, 1), () => { R.booth(300, 240, 0.8, 0.9); R.booth(356, 246, 0.8, 0.9); });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
