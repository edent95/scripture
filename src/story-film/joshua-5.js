// 《约书亚记》第 5 章故事版的画面：火石刀、旷野四十年、羞辱滚去、逾越节、吗哪停了、拔出来的刀。
// 光照第 1 章：约书亚 金带天蓝，众人 蓝白，迦南的王 暗红带一道环；耶和华军队的统帅 = 一道竖着的暖白亮光，旁边一把拔出来的刀。割礼只画石刀和叠好的布。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { MUD, STONE, WOOD, joshuaProps } from './joshua-1.js';
import { roughStones } from './joshua-4.js';

const RND = (() => { const r = seeded(6595); return Array.from({ length: 1200 }, () => r()); })();
export const CAPTAIN = '255,250,236';

export const BEATS = [
  { at: '约旦河的水干了，这消息传到河西', set: 'melt', dur: 7, p: {} },
  { at: '耶和华吩咐约书亚做些火石刀', set: 'flint', dur: 7.5, p: {} },
  { at: '为什么要行割礼呢', set: 'fathers', dur: 7.5, p: {} },
  { at: '以色列人在旷野里走了四十年', set: 'forty', dur: 8, p: {} },
  { at: '儿子们接替了他们的父亲', set: 'heal', dur: 7.5, p: {} },
  { at: '今天我把埃及的羞辱', set: 'roll', dur: 7.5, p: {} },
  { at: '正月十四日傍晚', set: 'feast', dur: 7.5, p: {} },
  { at: '他们吃了那地的出产', set: 'grain', dur: 7, p: {} },
  { at: '就从那天起，吗哪停了', set: 'manna', dur: 8, p: {} },
  { at: '约书亚在耶利哥的时候', set: 'drawn', dur: 7.5, p: {} },
  { at: '我是耶和华军队的统帅', set: 'army', dur: 7.5, p: {} },
  { at: '我的主对仆人有什么话说', set: 'bow', dur: 7, p: {} },
  { at: '把你脚上的鞋脱下来', set: 'shoes', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 第 5 章的零件：火石刀、叠好的布、统帅的光 */
export function gilgalProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, J = joshuaProps(K), { blade, fade, haze, shape, quad } = J;
  /** 一把火石刀，平放：中间在 (x, y)，k=1 时约 70 长。刃上一片片敲出来的缺口 */
  const flint = (x, y, k, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); path([[-38, -6], [-30, -9], [22, -10], [34, -6], [40, 1], [30, 7], [-28, 9], [-38, 5]]); g.closePath(); fill('#7a7066'); ink('246,232,204', 1, 1.5); path([[-37, -2], [24, -4], [40, 1]]); ink('246,232,204', 0.7, 1); path([[-37, 2], [20, 2], [30, 7]]); ink('246,232,204', 0.5, 0.9); for (let n = 0; n < 11; n++) { const u = -26 + n * 5; shape([[u, 8.6 - n * 0.12], [u + 2, 5 - RND[n] * 1.4, u + 4.6, 8.4 - n * 0.12]]); ink('246,232,204', 0.7, 0.8); } }));
  /** 叠好的亚麻布：(x, y) 是底边中间 */
  const linen = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); const e = '96,90,92'; for (let n = 0; n < 3; n++) { shape([[-38 + n, 6 - n * 5], [-43 + n, 3 - n * 5, -38 + n, 0 - n * 5], [34 - n, 0 - n * 5], [34 - n, 6 - n * 5]]); g.closePath(); fill(n % 2 ? '#aaa394' : '#bdb6a6'); ink(e, 0.8, 0.9); } quad([[-36, -10], [32, -10], [44, -36], [-20, -36]], '#d6cfbf', e, 0.9, 1.1); quad([[32, -10], [44, -36], [45, -26], [34, 5]], '#9f988a', e, 0.8, 0.9); path([[-2, -10], [12, -36]]); ink(e, 0.4, 0.9); quad([[32, -10], [36, -19], [18, -16], [14, -10]], '#aaa394', e, 0.8, 0.9); }));
  /** 统帅：一道竖着的亮光（没有样子），刀竖在右边 */
  const captain = (x, y, h, now, a = 1, { sword = 1 } = {}) => { if (a <= 0.01) return; haze(x, y - h * 0.5, h * 1.1, h * 0.95, a, CAPTAIN); haze(x, y - h * 0.5, h * 0.34, h * 0.75, 1.5 * a, CAPTAIN); for (let n = 0; n < 5; n++) { const w = (10 - n * 1.9) * (1 + 0.08 * Math.sin(now * 1.7 + n)), q = g.createLinearGradient(0, y - h, 0, y + 4); q.addColorStop(0, `rgba(${CAPTAIN},0)`); q.addColorStop(0.35, `rgba(${CAPTAIN},${0.26 * a})`); q.addColorStop(0.75, `rgba(${CAPTAIN},${0.3 * a})`); q.addColorStop(1, `rgba(${CAPTAIN},0)`); g.fillStyle = q; g.fillRect(x - w, y - h, w * 2, h + 4); } if (sword) fade(a, () => { haze(x + h * 0.36, y - h * 0.55, h * 0.3, h * 0.5, 0.7, '210,226,255'); blade(x + h * 0.36, y - h * 0.3, h / 74, 0.05, '236,244,255'); }); };
  return { ...J, captain, flint, linen };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const J = roughStones(K, gilgalProps(K)), { T, above, bowl, box, camp, captain, chief, city, curve, datePalm, day, elder, fade, fire, flint, foe, folk, gilgal, haze, joshua, knoll, linen, loaf, mat, motes, out, prints, ridge, sack, shape, sun, tufts, twelve } = J;
  return {
    melt({ s, now }) {
      // 山上海边一座座小城，王的光原来又大又亮；消息从右边一路传过来，光一个个缩小、发暗
      const t = ramp(s, 0.2, 6.4), X = lerp(470, -60, t); sky(0.85); K.dawn(0.15); T.far(136, 0.6); T.nile(142, 164, now); J.ground(164, '#28303c', 0.5); [[-70, 196, 0.5], [44, 190, 0.5], [172, 206, 0.62], [306, 192, 0.52], [420, 206, 0.56]].forEach(([x, y, k], n) => { const v = ramp((x - X) / 100, 0, 1); knoll(x, y - 6, 150, 236, { c: '#30394a', terr: 0 }); city(x, y, k, now, { lit: 1 - 0.75 * v }); haze(x, y + 26, 40, 30, 1 - v, '255,90,70'); chief(x, y + 26, lerp(10.5, 4, v), now, 1 - 0.35 * v); for (let m = 0; m < 5; m++) foe(x - 34 + m * 16 + (m > 1 ? 8 : 0), y + 40 + (m % 2) * 5, lerp(4, 2.4, v), 1 - 0.4 * v); }); motes(X + 30, 246, 6, 90, Math.PI * 0.8, Math.PI * 1.2, now, 1 - ramp(s, 6, 6.8), { n: 26, flow: 0.2, c: LAMP });
    },
    flint({ s, now }) {
      // 近看：一块大火石，敲下来的石片一把把成了石刀，摆在石板上，旁边是叠好的布
      const n = ramp(s, 0.4, 5.4) * 4; sky(0.8); K.dawn(0.25); T.far(110, 0.5); J.ground(126, '#2b2c38', 0.5); shape([[40, 246], [28, 196, 70, 186], [340, 178], [386, 190, 376, 244], [220, 262, 40, 246]]); g.closePath(); fill('#54463c'); ink(MUD, 0.9, 1.4); for (let m = 0; m < 20; m++) { ell(60 + RND[m] * 300, 196 + RND[m + 20] * 46, 1.4, 0.9); fill('rgba(246,236,214,0.3)'); }
      path([[68, 218], [62, 194], [80, 172], [104, 164], [128, 174], [143, 196], [134, 220], [104, 228], [82, 226]]); g.closePath(); fill('#5b554e'); ink('246,232,204', 1, 1.6); for (const [a, b, c, d] of [[80, 172, 98, 198], [128, 174, 98, 198], [98, 198, 104, 228], [98, 198, 62, 194], [128, 174, 134, 220]]) { seg(a, b, c, d, '246,232,204', 0.6, 1); } joshua(22, 262, 9, now); for (let m = 0; m < 4; m++) { const v = cl(n - m), x = 196 + (m % 2) * 20, y = 192 + m * 13; if (v > 0) flint(lerp(124, x, v), lerp(190, y, v), 0.86, lerp(1.2, -0.06 + m * 0.05, v), cl(v * 4)); if (v > 0 && v < 0.6) for (let q = 0; q < 6; q++) { const u = v / 0.6; ell(136 + q * 5 * u + RND[q] * 18 * u, 186 - 26 * u + 70 * u * u + q * 3, 1.6, 1.1); fill('rgba(246,232,204,0.8)'); } } linen(318, 228, 0.95);
    },
    fathers({ s, now }) {
      // 旷野长路上，父亲那一代的光一个个灭了只剩圈，走在他们中间的小光长大起来，继续往左走
      const t = ramp(s, 0, 7); sky(0.8); K.dawn(0.3); ridge(150, 56, { seed: 3.1 }); J.ground(150, '#4a3c34', 0.4); const P = curve([500, 206], [360, 262], [160, 196], [-60, 226]); { const A = []; for (let q = 0; q <= 1.001; q += 0.04) A.push(P(q)); path(A); ink('104,84,68', 1, 34); path(A); ink('128,104,82', 0.7, 24); } for (let n = 0; n < 16; n++) { const [x, y] = P(0.14 + n * 0.052), v = ramp(t, n * 0.05, n * 0.05 + 0.2), e = n % 2 ? 12 : -15; light(x, y + e, 6.2, LAMP, 1 - v); if (v > 0.05) out(x, y + e, 6, LAMP, v); } for (let n = 0; n < 16; n++) { const q = cl(0.06 + t * 0.66 + n * 0.02), [x, y] = P(q); light(x, y - 2 + (n % 3) * 4 - Math.abs(Math.sin(now * 4 + n)) * 1.4, lerp(2, 5, t), '214,232,255', 1); }
    },
    forty({ s, now }) {
      // 从高处看旷野：一条绕来绕去的路，四十处营火一年一年亮过去；远处左上那片绿地一直没有走到
      const n = ramp(s, 0, 7) * 40; g.fillStyle = '#463a35'; g.fillRect(L, -400, R - L, 1100); for (let m = 0; m < 46; m++) { const y = -40 + m * 8; path(Array.from({ length: 64 }, (_, i) => { const x = L + i * 20; return [x, y + Math.sin(x * 0.017 + m * 0.7) * 6]; })); ink('150,122,100', 0.24, 0.9); } shape([[L, -60], [90, -60], [120, 20, 70, 64], [30, 104, -60, 96], [-200, 120, L, 110]]); g.closePath(); fill('#2f5a40'); ink('190,236,170', 0.8, 1.4); haze(0, 40, 150, 80, 0.9, '150,226,140'); for (const [x, y] of [[-30, 60], [16, 52], [50, 34], [-80, 74], [60, 6]]) J.olive(x, y, 0.5, now); shape([[L, 122], [-200, 132, -60, 108], [44, 116, 84, 72], [136, 24, 106, -60]]); ink('60,112,180', 1, 7);
      const W = [[360, 262], [300, 268], [236, 250], [180, 266], [112, 262], [74, 236], [104, 208], [160, 214], [214, 206], [262, 218], [320, 214], [352, 182], [318, 156], [262, 166], [206, 152], [158, 166], [128, 142], [172, 112], [232, 116], [290, 104], [344, 122], [372, 88]], at40 = (q) => { const u = cl(q, 0, 0.9999) * (W.length - 1), i = u | 0, f = u - i, P = [W[Math.max(0, i - 1)], W[i], W[i + 1], W[Math.min(W.length - 1, i + 2)]], S = (d) => 0.5 * (2 * P[1][d] + (P[2][d] - P[0][d]) * f + (2 * P[0][d] - 5 * P[1][d] + 4 * P[2][d] - P[3][d]) * f * f + (3 * P[1][d] - P[0][d] - 3 * P[2][d] + P[3][d]) * f ** 3); return [S(0), S(1)]; }; const A = []; for (let q = 0; q <= n / 40 + 0.0001; q += 0.005) A.push(at40(q)); if (A.length > 1) { path(A); ink('236,200,150', 0.4, 6); path(A); ink('255,226,170', 0.7, 1.2); } for (let m = 0; m < Math.min(40, n); m++) { const [x, y] = at40((m + 0.5) / 40), v = cl(n - m); haze(x, y, 13, 11, 0.9 * v, '255,190,110'); ell(x, y, 2.4, 2.4); fill(`rgba(255,214,140,${v})`); } const [x, y] = at40(cl(n / 40)); for (let m = 0; m < 10; m++) folk(x + (RND[m] - 0.5) * 18, y + (RND[m + 20] - 0.5) * 12, 2.8);
    },
    heal({ s, now }) {
      // 营里安安静静：月亮走过去，一天又一天，每顶帐棚门口一块叠好的布，光都留在自己的地方
      const d = 0.12 + cl(s / 7.2) * 2.7, q = d % 1, k = 0.5 - 0.5 * Math.cos(q * TAU); sky(1); if (k > 0.02) K.dawn(0.5 * k); moon(lerp(420, -20, q), 86 - Math.sin(Math.PI * q) * 40, 1 - 0.7 * k); ridge(152, 60, { seed: 1.2 }); T.earth(164, '#2a2c3a', PALE, 0.5); camp(now, [[-120, 194, 0.7], [-20, 188, 0.64], [84, 194, 0.7], [186, 188, 0.64], [290, 194, 0.7], [392, 188, 0.64], [492, 194, 0.7]], { lit: 0.8 }); for (const [x, y] of [[-60, 250], [70, 254], [200, 250], [330, 254], [460, 250]]) T.longTent(x, y, 0.98, 0.8); for (let n = 0; n < 5; n++) { const x = -60 + n * 130, y = 254 + (n % 2) * 4; linen(x + 42, y + 6, 0.42); for (let m = 0; m < 3; m++) light(x - 20 + m * 16, y + 4 + (m % 2) * 4, lerp(2.4, 4.4, ramp(s, 0.4, 7)), LAMP, 1); }
    },
    roll({ s, now }) {
      // 一块又黑又重的大石头从人群面前滚走，往右边（埃及那一头）越滚越远；吉甲亮起来
      const t = ramp(s, 0.6, 5.6) ** 1.1, x = lerp(214, 372, t), y = lerp(214, 226, t); day(0.25 + 0.3 * t); ridge(150, 60, { seed: 1.2 }); J.ground(150, '#2c3440', 0.5); shape([[L, 236], [160, 232, 300, 246], [460, 262, R, 256], [R, 340], [L, 340]]); g.closePath(); fill('#323b46'); ink(MUD, 0.7, 1.2); above(90, t, now); haze(90, 216, 190, 90, 1.1 * t); twelve(60, 218, 0.74, 12, { rx: 84, ry: 34 }); { const A = []; for (let q = 0; q <= t; q += 0.04) A.push([lerp(214, 372, q), lerp(246, 258, q)]); if (A.length > 1) { path(A); ink('70,72,86', 0.5, 7); } } ell(x, y + 32, 40, 6); fill('rgba(6,8,18,0.5)'); at(x, y, t * 7, () => { const P = []; for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU, r = 33 + RND[n + 400] * 6; P.push([Math.cos(a) * r, Math.sin(a) * r]); } path(P); g.closePath(); fill('#17151f'); ink('150,130,140', 0.9, 1.6); for (const [a, b, c, d] of [[-22, -12, 4, -20], [-6, 8, 20, 2], [-24, 12, -8, 24], [10, -10, 26, -16]]) seg(a, b, c, d, '150,130,140', 0.5, 1.2); }); for (let n = 0; n < 34; n++) folk(-60 + RND[n] * 210, 238 + RND[n + 40] * 36, lerp(3.2, 4.4, t)); joshua(148, 226, 8.4, now);
    },
    feast({ s, now }) {
      // 圆月升起来，帐棚前一张张席子，摆上无酵饼、苦菜；人围坐过来
      const t = ramp(s, 0, 4.6), m = ramp(s, 0.4, 5); sky(1); moon(292, lerp(130, 52, m), 1.1); ridge(150, 60, { seed: 1.2 }); datePalm(24, 166, 0.36, now); city(76, 168, 0.34, now, { lit: 0.6, rahab: 1, cord: 1 }); T.earth(166, '#282a3a', PALE, 0.5); camp(now, [[-120, 196, 0.7], [-20, 192, 0.66], [196, 194, 0.7], [330, 194, 0.7], [440, 192, 0.66], [540, 196, 0.7]], { lit: 0.9 }); for (const [x, y, q] of [[82, 240, 0], [316, 240, 1], [200, 262, 2], [-50, 256, 3], [450, 258, 4]]) { const v = ramp(s, 0.4 + q * 0.4, 1.8 + q * 0.4); shape([[x - 46, y], [x - 38, y - 12, x, y - 12], [x + 38, y - 12, x + 46, y], [x + 38, y + 12, x, y + 12], [x - 38, y + 12, x - 46, y]]); g.closePath(); fill('#5a4a38'); ink('214,184,130', 0.9, 1.2); fade(v, () => { for (let n = 0; n < 3; n++) { ell(x - 16, y + 2 - n * 3, 13, 4.6); fill(n % 2 ? '#c49a5c' : '#d8b070'); ink('96,66,36', 0.8, 0.8); } bowl(x + 18, y + 6, 0.8, 0); for (let n = -3; n <= 3; n++) { shape([[x + 18, y - 2], [x + 18 + n * 2, y - 8, x + 18 + n * 4, y - 12 + Math.abs(n)]]); ink('130,190,120', 1, 1.8); } }); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.3, r = lerp(1.9, 1, v); folk(x + Math.cos(a) * 60 * r, y + Math.sin(a) * 19 * r, 4); } }
    },
    grain({ s, now }) {
      // 近看：浅浅的铁盘架在火上，麦粒烘得变黄、跳起来；旁边叠着刚烤好的薄饼和一袋新麦
      const t = ramp(s, 0.4, 6); day(0.45); T.far(120, 0.6); J.ground(136, '#2f3436', 0.5); for (const e of [-1, 1]) { shape([[176 + e * 58 - 18, 256], [176 + e * 58 - 18, 222, 176 + e * 58, 220], [176 + e * 58 + 18, 222, 176 + e * 58 + 18, 256]]); g.closePath(); fill('#4a4c60'); ink(STONE, 0.9, 1.4); } fire(176, 256, 1.5, now); shape([[84, 206], [100, 226, 176, 226], [252, 226, 268, 206]]); g.closePath(); fill('#5a3f34'); ink('232,176,130', 1, 1.4); ell(176, 206, 92, 17); fill('#3a2a28'); ink('232,176,130', 1, 1.6); for (let n = 0; n < 130; n++) { const a = RND[n] * TAU, r = Math.sqrt(RND[n + 140]), up = n % 5 ? 0 : Math.max(0, Math.sin(now * 5 + n * 2)) * 22 * t, v = cl(t * 1.4 - RND[n + 280] * 0.4); ell(176 + Math.cos(a) * r * 80, 205 + Math.sin(a) * r * 12.5 - up, 3.4, 2.1, RND[n + 420] * 3); fill(`rgb(${lerp(168, 246, v) | 0},${lerp(176, 192, v) | 0},${lerp(112, 98, v) | 0})`); } const m = ramp(s, 1, 4) * 3; for (let n = 0; n < 3; n++) if (m > n) fade(cl(m - n), () => { ell(330 + (RND[n + 50] - 0.5) * 14, 240 - n * 5, 34 + RND[n + 60] * 8, 10 + RND[n + 70] * 3, (RND[n + 80] - 0.5) * 0.14); fill(n % 2 ? '#c89e60' : '#dcb676'); ink('96,66,36', 0.9, 1); for (let q = 0; q < 6; q++) { ell(306 + RND[n * 6 + q] * 48, 237 - n * 6 + RND[n * 6 + q + 40] * 6, 2.4, 1.2); fill('rgba(120,78,40,0.6)'); } }); sack(30, 246, 1.7); for (let n = 0; n < 5; n++) folk(10 + n * 88, 166 + (n % 2) * 7, 5);
    },
    manna({ s, now }) {
      // 左边地上的白薄片一天天少下去，最后没有了；右边那地的庄稼、无花果和饼一样样摆出来
      const t = ramp(s, 0.2, 5.4), k = ramp(s, 2, 7); day(0.3 + 0.3 * k); ridge(146, 56, { seed: 1.2 }); J.ground(150, '#4a3f38', 0.4); haze(330, 210, 260 * k + 1, 80 * k + 1, k, '226,206,120'); for (let n = 0; n < 230; n++) { const x = L + RND[n] * (R - L) * 0.98, y = 164 + RND[n + 240] ** 1.1 * 116, z = 0.5 + (y - 164) / 130, v = 1 - ramp(t, 0.7 * RND[n + 480], 0.7 * RND[n + 480] + 0.28); if (v <= 0.02) continue; const r = 4.4 * z * v; at(x, y, RND[n + 700] * 3, () => { path([[-r, 0.2 * r], [-0.6 * r, -0.5 * r], [0.5 * r, -0.45 * r], [r, 0.1 * r], [0.3 * r, 0.55 * r]]); g.closePath(); fill('rgba(246,246,252,0.95)'); }); } for (let r = 0; r < 4; r++) for (let n = 0; n < 78; n++) { const x = L + ((n + (r % 2) * 0.5 + RND[n + r * 80] * 0.5) / 78) * (R - L), y = 182 + r * 26, v = cl(k * 1.9 - RND[n + r * 80 + 300] * 0.5 - Math.abs(x - 300) / 900), h = (22 + RND[(n * 3 + r) % 1200] * 9) * (0.8 + r * 0.16) * v; if (v <= 0) continue; const w = Math.sin(now * 1.1 + x * 0.04) * 2.4; shape([[x, y], [x + 1, y - h * 0.6, x + w, y - h]]); ink('206,170,92', 0.95, 1.3); for (let m = 0; m < 6; m++) { ell(x + w * (1 - m * 0.05) + (m % 2 ? 1.5 : -1.5), y - h + m * 2.1, 1.2, 1.9); fill('rgb(248,214,132)'); } } for (let n = 0; n < 12; n++) folk(-40 + n * 44, 262 + (n % 3) * 7, 4.2);
    },
    drawn({ s, now }) {
      // 傍晚的平原，耶利哥在左后方；约书亚抬头，看见对面立着一道亮光和一把拔出来的刀，慢慢走近
      const a = ramp(s, 0.6, 2.6), t = ramp(s, 3, 6.4); sky(0.9); K.dawn(0.2); ridge(146, 70, { seed: 1.2 }); J.ground(146, '#2a303c', 0.5); for (const [x, y, q] of [[-20, 172, 0.5], [180, 170, 0.5]]) datePalm(x, y, q, now); city(80, 174, 0.62, now, { lit: 0.7, rahab: 1, cord: 1 }); captain(268, 250, 92, now, a); joshua(lerp(58, 172, t), 240, 9, now); prints((q) => [lerp(30, 160, q), 256], cl(0.15 + t * 0.85), GOLD, 1.3, 0.1);
    },
    army({ s, now }) {
      // 亮光后面，天上一排排数不清的细小的光显出来
      const t = ramp(s, 0.4, 6); sky(1); haze(200, 70, 420, 110, 0.9 * t, '206,222,255'); for (let r = 0; r < 9; r++) for (let n = 0; n < 62; n++) { const x = L + ((n + (r % 2) * 0.5) / 62) * (R - L) + (RND[(r * 62 + n) % 1200] - 0.5) * 17, y = 14 + r * 14 + Math.sin(x * 0.012 + r) * 5 + (RND[(r * 62 + n + 400) % 1200] - 0.5) * 11, v = ramp(t, Math.abs(x - 220) / 900 + r * 0.03, Math.abs(x - 220) / 900 + r * 0.03 + 0.3); if (v > 0.02) { ell(x, y, 1.5 + r * 0.12, 1.5 + r * 0.12); fill(`rgba(244,246,255,${v * (0.75 + 0.25 * Math.sin(now * 2 + n + r * 3))})`); } } ridge(180, 44, { seed: 1.2 }); J.ground(180, '#262c3a', 0.5); captain(232, 254, 104, now, 1); joshua(130, 246, 8.4, now);
    },
    bow({ s, now }) {
      // 约书亚的光低下去，伏在地上，光把周围的地照亮
      const t = ramp(s, 0.6, 3.6); sky(1); ridge(168, 50, { seed: 1.2 }); J.ground(168, '#262c3a', 0.5); captain(262, 256, 116, now, 1); const y = lerp(228, 262, t); haze(150, 266, 40 + 90 * t, 10 + 14 * t, 1.4 * t); joshua(150, y, lerp(9.4, 6, t), now); tufts(186, 100, now, 40); motes(150, 256, 12, 90, -1.0, -0.4, now, ramp(s, 3.6, 5), { n: 16, flow: 0.1 });
    },
    shoes({ s, now }) {
      // 近看地面：一双凉鞋脱下来放在一边，约书亚的光往前走进亮起来的地里
      const t = ramp(s, 0.4, 2.8), k = ramp(s, 2.8, 6.8); g.fillStyle = '#2c2a36'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 150; n++) { ell(L + RND[n] * (R - L), -40 + RND[n + 160] * 340, 1.2 + RND[n + 320] * 3, 1 + RND[n + 320] * 1.8); fill('rgba(226,204,170,0.22)'); } haze(290, 130, 300, 210, 0.6 + 1.2 * k); haze(290, 130, 170, 120, 1.1 * k, CAPTAIN); captain(330, 170, 130, now, 0.9, { sword: 0 });
      const shoe = (x, y, r, e) => at(x, y, r, () => { g.scale(e * 1.05, 1.05); shape([[-8, 40], [-17, 26, -12, 2], [-18, -26, -8, -42], [2, -50, 12, -42], [20, -22, 12, 2], [14, 26, 7, 40], [0, 46, -8, 40]]); g.closePath(); fill('#6a4a2e'); ink('244,206,150', 1, 1.8); shape([[-6, 35], [-12, 24, -8, 2], [-13, -24, -5, -37], [2, -43, 9, -37], [14, -20, 8, 2], [9, 24, 5, 35]]); ink('244,206,150', 0.4, 1); for (const Q of [[[0, -36], [-10, -22, -14, -4]], [[0, -36], [11, -22, 14, -4]], [[-14, -4], [0, -12, 14, -4]], [[-12, 22], [0, 8, 12, 22]], [[-14, -4], [-15, 10, -12, 22]], [[14, -4], [15, 10, 12, 22]]]) { shape(Q); ink('120,72,42', 1, 3.6); shape(Q); ink('244,206,150', 0.9, 1.1); } }); shoe(lerp(152, 78, t), lerp(182, 196, t), lerp(0.5, 0.16, t), 1); shoe(lerp(186, 116, t), lerp(208, 214, t), lerp(0.5, 0.36, t), -1); joshua(lerp(172, 246, k), lerp(200, 198, k), 10, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
