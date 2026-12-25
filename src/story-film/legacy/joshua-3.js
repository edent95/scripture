// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 3 章故事版的画面：约柜走进约旦河，河水断开，全民从干地上过去。
// 光照第 1 章：约书亚 金带天蓝，抬约柜的祭司 米白，以色列人 蓝白（要分支派时用 TRIBE 的颜色），迦南各族 暗红。东在右、西在左；朝北看时河从画面深处往我们流。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, MUD, STONE, TRIBE, joshuaProps } from './joshua-1.js';

const RND = (() => { const r = seeded(6363); return Array.from({ length: 1200 }, () => r()); })();
export const TWELVE = [TRIBE.reuben, TRIBE.simeon, TRIBE.judah, TRIBE.issachar, TRIBE.zebulun, TRIBE.dan, TRIBE.naphtali, TRIBE.gad, TRIBE.asher, TRIBE.ephraim, TRIBE.manasseh, TRIBE.benjamin];

export const BEATS = [
  { at: '约书亚一早起来', set: 'arrive', dur: 7.5, p: {} },
  { at: '官长们走遍了营里', set: 'watch', dur: 7, p: {} },
  { at: '不要靠近它', set: 'apart', dur: 7, p: {} },
  { at: '你们要使自己分别为圣', set: 'holy', dur: 7, p: {} },
  { at: '他们就抬起约柜', set: 'lift', dur: 7, p: {} },
  { at: '我要开始在全以色列人眼前', set: 'exalt', dur: 7, p: {} },
  { at: '就要在约旦河里站住', set: 'edge', dur: 7, p: {} },
  { at: '你们到这里来', set: 'hear', dur: 6.5, p: {} },
  { at: '有活的上帝在你们中间', set: 'seven', dur: 7.5, p: {} },
  { at: '从十二个支派里挑出十二个人', set: 'pick', dur: 7, p: {} },
  { at: '脚掌一踏进约旦河的水里', set: 'above', dur: 7.5, p: {} },
  { at: '百姓离开帐棚，要过约旦河了', set: 'go', dur: 7, p: {} },
  { at: '那正是收割的日子', set: 'flood', dur: 7, p: {} },
  { at: '祭司的脚刚一沾到水边', set: 'touch', dur: 7, p: {} },
  { at: '在极远的地方立成一堆', set: 'adam', dur: 7.5, p: {} },
  { at: '百姓就在耶利哥对面过河', set: 'stand', dur: 7.5, p: {} },
  { at: '直到全民都过完了河', set: 'all', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, ell, fill, ink, light, moon, path, seg, sky } = K;
  const J = joshuaProps(K), { T, above, ark, boulder, box, camp, city, curve, datePalm, day, elder, fade, foe, folk, haze, joshua, jordan, knoll, motes, one, prints, quad, ridge, rush, shape, vista } = J;
  const scene = (now, k, o) => { day(k); ridge(150, 66, { seed: 1.2 }); J.ground(150, '#28363a', 0.5); return jordan(now, o); };
  return {
    arrive({ s, now }) {
      // 天刚亮，一长队人从右边走到河边；天黑下来，帐棚一顶顶支起来
      const t = ramp(s, 0, 4.4), n = ramp(s, 4, 6.8); scene(now, 0.42 * (1 - n) + 0.05, { x: 70, w0: 18, w1: 58, flood: 1 }); const Q = [[210, 178, 0.54], [282, 182, 0.58], [356, 178, 0.56], [430, 184, 0.6], [506, 178, 0.56], [220, 226, 0.84], [318, 232, 0.88], [416, 226, 0.84], [516, 232, 0.9]]; Q.forEach(([x, y, k], m) => { const v = ramp(s, 3.6 + m * 0.24, 4.6 + m * 0.24); if (v > 0) fade(v, () => T.longTent(x, y + (1 - v) * 6, k, 0.75)); }); for (let m = 0; m < 64; m++) { const q = RND[m], x = lerp(430 + q * 330, 172 + q * 250, t), y = 196 + RND[m + 70] * 60; folk(x, y - Math.abs(Math.sin(now * 5 + m)) * 1.6 * (1 - t), 3.6); } joshua(lerp(400, 160, t), 224, 9, now);
    },
    watch({ s, now }) {
      // 官长们在帐棚间走过；会幕里抬出约柜，众人的光都转向它
      const t = ramp(s, 1, 6.6); day(0.3); T.far(150, 0.7); T.earth(152, '#2b2c3a', PALE, 0.5); camp(now, [[-90, 176, 0.6], [-10, 172, 0.56], [66, 176, 0.58], [-120, 228, 0.86], [470, 214, 0.86], [560, 180, 0.6]], { lit: 0.6 }); { const V = T.courtView({ x: 288, y: 182, k: 1.9 }); T.court(V, now, { inner: () => T.shrine(V.shift(20, 20), now, { screen: 0.4 }) }); } haze(370, 180, 60, 40, 0.7); for (let m = 0; m < 34; m++) { const e = m % 2 ? 1 : -1; folk(40 + RND[m] * 330, e < 0 ? 264 + RND[m + 40] * 16 : 262 - 58 + RND[m + 40] * 8, 3.5); } ark(lerp(352, 170, t), lerp(214, 242, t), lerp(0.6, 0.95, t), now, { walk: 1 }); for (const m of [0, 1]) elder(lerp(20, 100, ramp(s, 0, 5)) + m * 26, 226 + m * 9, 6.2);
    },
    apart({ s, now }) {
      // 约柜走远了，中间空出一大段路；众人停在后面，只跟着地上的脚印
      const t = ramp(s, 0, 5.6); day(0.4); T.far(146, 0.7); J.ground(148, '#2a323c', 0.5); const P = curve([430, 258], [300, 292], [190, 190], [26, 186]); { const A = []; for (let q = 0; q <= 1.001; q += 0.04) A.push(P(q)); A.unshift([R, 246]); A.push([L, 180]); path(A); ink('92,82,88', 1, 26); path(A); ink('112,100,102', 1, 20); } for (let m = 0; m < 24; m++) { const [x, y] = P(RND[m]); boulder(x + (RND[m + 30] - 0.5) * 30, y + (m % 2 ? 19 : -15), 0.24 + RND[m + 60] * 0.16, m); } const [x, y] = P(lerp(0.34, 0.93, t)); prints(P, lerp(0.34, 0.9, t), '250,238,216', 1.2, 0.03, 0.1); ark(x, y + 6, lerp(0.95, 0.6, t), now, { walk: 1 }); for (let m = 0; m < 46; m++) { const [a, b] = P(cl(0.02 + RND[m + 90] * 0.16)); folk(a + 14 + RND[m + 140] * 120, b - 14 + (RND[m + 190] - 0.5) * 42, 3.9); }
    },
    holy({ s, now }) {
      // 傍晚的营地，众人静静地在原地；光从上面落到每一个人身上，一点点变得清亮
      const t = ramp(s, 0.4, 6); sky(1); T.far(160, 0.6); T.earth(164, '#242636', PALE, 0.5); camp(now, [[-120, 184, 0.62], [-30, 180, 0.6], [60, 186, 0.62], [340, 186, 0.62], [430, 180, 0.6], [520, 184, 0.62]], { lit: 0.3 }); above(200, t, now); for (let m = 0; m < 48; m++) { const x = -110 + (m % 12) * 56 + RND[m] * 26, y = 206 + Math.floor(m / 12) * 19 + RND[m + 60] * 9, v = ramp(t, RND[m + 120] * 0.7, RND[m + 120] * 0.7 + 0.3), q = (now * 0.22 + RND[m + 180]) % 1; if (v > 0) { haze(x, y - 6, 20, 24, 0.9 * v); ell(x + Math.sin(q * 5) * 2, lerp(y - 58, y - 8, q), 1.3, 1.3); fill(`rgba(255,236,190,${v * Math.sin(Math.PI * q)})`); } light(x, y, lerp(3, 4.4, v), v > 0.5 ? '240,244,255' : '136,152,190', lerp(0.7, 1, v)); }
    },
    lift({ s, now }) {
      // 近看：四个祭司走到杠头，约柜离开地面，抬走了
      const a = ramp(s, 0, 1.8), u = ramp(s, 1.6, 3.2), m = ramp(s, 3, 7), x = lerp(210, 140, m), y = 244; day(0.45); T.far(150, 0.7); J.ground(158, '#2a323c', 0.5); for (let n = 0; n < 40; n++) folk(300 + RND[n] * 330 - m * 20, 196 + RND[n + 50] * 60, 3.8); haze(x, 200, 150, 90, 0.5); T.ark(T.near({ x, y: y - 6 - u * 30 + Math.sin(now * 5) * 1.2 * m * (1 - ramp(s, 6, 7)), k: 41 }), 0, 0, now, {}); for (const [e, f] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) J.priest(lerp(x + e * 170, x + e * 88 + (f ? -14 : 14), a), y - 12 + f * 20, 8);
    },
    exalt({ s, now }) {
      // 河岸上，金光落到约书亚身上，众人的光都朝他看
      const t = ramp(s, 0.6, 5); vista(now, { k: 0.34, lit: 0.5 }); above(200, t, now); haze(200, 232, 40 + 90 * t, 36 + 60 * t, 1.2 * t); for (let n = 0; n < 62; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (46 + RND[n] ** 1.2 * 330), y = 232 + RND[n + 70] * 44; haze(x, y, 14, 12, 0.5 * t * (1 - RND[n])); folk(x, y - 3 * t * (1 - RND[n]), 3.8); } ark(60, 226, 0.62, now); joshua(200, 236, lerp(7, 12, t), now);
    },
    edge({ s, now }) {
      // 近看河边：祭司的光走到水里，停住；水纹从他们脚下荡开
      const t = ramp(s, 0, 3.6), k = ramp(s, 3, 4.4); day(0.4); ridge(140, 66, { seed: 1.2 }); datePalm(40, 158, 0.32, now); city(96, 160, 0.36, now, { lit: 0.5, rahab: 1, cord: 1 }); J.ground(158, '#2f3340', 0.4); T.nile(172, 330, now); { const P = []; for (let y = 172; y <= 330; y += 8) P.push([286 + (y - 172) * -0.3 + Math.sin(y * 0.08) * 7, y]); path([...P, [R, 330], [R, 172]]); g.closePath(); fill('#4b4148'); path(P); ink('240,248,255', 0.9, 2); } for (let n = 0; n < 26; n++) boulder(300 + RND[n] * 420, 186 + RND[n + 30] * 86, 0.18 + RND[n + 60] * 0.2, n); for (const x of [318, 360, 420, 500]) rush(x, 182, 20, now, x); const x = lerp(420, 224, t); ark(x, 238, 1.5, now, { walk: 1 - k }); if (t > 0.6) for (const e of [-70, -52, 60, 76]) for (let m = 0; m < 2; m++) { const q = (now * 0.4 + m / 2) % 1; if (x + e < 272) { ell(x + e, 240, 8 + q * 24, 2 + q * 6); ink('226,240,255', 0.8 * (1 - q) * ramp(t, 0.6, 0.9), 1.1); } }
    },
    hear({ s, now }) {
      // 从一顶顶帐棚里，人往约书亚这边聚来
      const t = ramp(s, 0, 4.6); day(0.36); T.far(150, 0.7); J.ground(152, '#28333c', 0.5); knoll(90, 178, 130, 226, { c: '#33404a', terr: 0 }); camp(now, [[210, 172, 0.52], [290, 176, 0.56], [372, 172, 0.52], [450, 178, 0.58], [530, 172, 0.52], [-90, 176, 0.56]], { lit: 0.7 }); for (let n = 0; n < 60; n++) { const c = n % 5, x0 = 210 + c * 80 + RND[n] * 14, y0 = 180 + RND[n + 70] * 6, a = RND[n + 140] * 2.2 - 0.9, r = 70 + RND[n + 210] * 110, x1 = 100 + Math.cos(a) * r * 1.25, y1 = 214 + Math.sin(a) * r * 0.36 + 10, q = ramp(s, RND[n + 280] * 1.6, 3 + RND[n + 280] * 1.8); folk(lerp(x0, x1, q), lerp(y0, y1, q), 3.8); } joshua(90, 184, 9.6, now); motes(98, 186, 12, 120, -0.2, 0.7, now, t, { n: 26, flow: 0.14 });
    },
    seven({ s, now }) {
      // 一座座小城，七种人；金光从右边推过来，暗红的光一处处往左退走
      const t = ramp(s, 0.8, 7), X = lerp(460, 20, t); sky(0.8); K.dawn(0.18); T.far(130, 0.6); J.ground(136, '#28303c', 0.5); haze(X + 90, 180, 210, 130, 1.3); haze(X + 200, 180, 300, 140, 0.8); [[36, 156, 0.26], [130, 164, 0.3], [244, 156, 0.28], [340, 168, 0.32], [70, 226, 0.46], [204, 236, 0.5], [330, 230, 0.46]].forEach(([x, y, k], n) => { const v = ramp((x - X) / 90, -0.2, 0.9); knoll(x, y - 20 * k * 2, 160 * k + 14, y + 12, { c: '#30394a', terr: 0 }); J.city(x, y, k, now, { lit: 0.8 * (1 - v), open: v }); for (let m = 0; m < 6; m++) foe(x - v * (90 + RND[m + n * 6] * 60) + (RND[m + n * 6 + 50] - 0.5) * 60 * k, y + 14 + (m % 2) * 6, 3 + k * 2, 1 - v * 0.8); }); for (let n = 0; n < 20; n++) folk(X + 130 + RND[n] * 130, 196 + RND[n + 30] * 70, 3.7, ramp(t, 0.1, 0.3));
    },
    pick({ s, now }) {
      // 十二群人十二种颜色，每一群里走出一个
      const t = ramp(s, 0.8, 5.4); day(0.36); T.far(150, 0.7); J.ground(154, '#28333c', 0.5); for (let c = 0; c < 12; c++) { const r = c < 6 ? 0 : 1, x = (r ? 34 : 14) + (c % 6) * 66 + RND[c] * 8, y = r ? 206 : 176; for (let m = 0; m < 9; m++) light(x + (RND[c * 9 + m + 20] - 0.5) * 40, y + (RND[c * 9 + m + 140] - 0.5) * 18, 3.1, TWELVE[c], 0.8); const v = ramp(s, 0.6 + c * 0.32, 2.2 + c * 0.32), x1 = 56 + c * 26 + RND[c + 40] * 5, y1 = 254 + Math.sin(c * 1.9) * 6; if (v > 0.03) prints((q) => [lerp(x, x1, q), lerp(y, y1, q)], v, TWELVE[c], 0.8, 0.14); one(lerp(x, x1, v), lerp(y, y1, v), TWELVE[c], lerp(3.2, 6.6, v), 1, now); } joshua(200, 282 - 44 * 0, 0.01, now); haze(200, 256, 200, 30, 0.6 * t);
    },
    above({ s, now }) {
      // 从正上方看：抬约柜的人踏到水边，上游的水停住叠起来，下游的水流走，露出河底的石头
      const a = ramp(s, 0, 2), k = ramp(s, 2, 6.6), yC = 104; g.fillStyle = '#2d3a34'; g.fillRect(L, -400, R - L, 1100); const E = (y, e) => 200 + e * 128 + Math.sin(y * 0.03 + e) * 12; const strip = (y0, y1, c) => { const P = [], Q = []; for (let y = y0; y <= y1 + 0.1; y += (y1 - y0) / 20) { P.push([E(y, -1), y]); Q.push([E(y, 1), y]); } path([...P, ...Q.reverse()]); g.closePath(); fill(c); return [P, Q]; };
      for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = -60 + RND[n + 100] * 360; if (x > 50 && x < 350) continue; rush(x, y, 10 + RND[n + 200] * 7, now, n); } strip(-300, 330, '#5a4a42'); for (let n = 0; n < 90; n++) { ell(200 + (RND[n + 300] - 0.5) * 230, yC + 10 + RND[n + 400] * 180, 2 + RND[n + 500] * 5, 1.6 + RND[n + 600] * 4); fill(n % 3 ? 'rgba(126,110,112,0.9)' : 'rgba(176,154,138,0.85)'); } const W = (y0, y1) => { if (y1 - y0 < 2) return; const [P, Q] = strip(y0, y1, '#245090'); for (const D of [P, Q]) { path(D); ink(LAMP, 0.8, 1.4); } for (let n = 0; n < 40; n++) { const x = 200 + (RND[n + 700] - 0.5) * 230, y = -60 + ((RND[n + 750] + now * 0.09 * (y0 < 0 ? 1 - k * 0.7 : 1)) % 1) * 380, h = 26; if (y < y0 || y + h > y1) continue; shape([[x, y], [x + 4, y + h * 0.3, x, y + h * 0.5], [x - 4, y + h * 0.8, x, y + h]]); ink('176,210,250', 0.6, 1.2); } };
      W(-300, k > 0 ? yC : 330); if (k > 0 && k < 0.99) W(lerp(yC, 330, k), 330); if (k > 0) for (let r = 0; r < 6; r++) { const y = yC + 4 - r * 13 * k, P = []; for (let q = 0; q <= 1.001; q += 0.05) P.push([lerp(E(y, -1), E(y, 1), q), y + Math.sin(q * 21 + r * 2 + now * 1.4) * 3.4 - Math.sin(q * Math.PI) * 7]); path(P); ink(r ? '150,196,250' : '248,252,255', k * (1 - r * 0.12), 5 - r * 0.5); } const x = lerp(430, 268, a); T.ark(T.near({ x, y: 176, k: 22, by: 0.55, bx: 0.1 }), 0, 0, now, {}); for (const [e, f] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) J.priest(x + e * 50, 166 + f * 15, 6);
    },
    go({ s, now }) {
      // 帐棚都收起来了，约柜在最前，长长的一队人跟在后面往河边走
      const t = ramp(s, 0, 6.4); day(0.45); T.far(152, 0.7); J.ground(154, '#2a343c', 0.5); [[250, 178, 0.6], [330, 172, 0.56], [410, 178, 0.6], [490, 172, 0.56], [570, 178, 0.6]].forEach(([x, y, k], n) => { const v = ramp(s, n * 0.5, 1.4 + n * 0.5); fade(1 - v, () => T.longTent(x, y, k, 0.5)); if (v > 0) fade(v, () => { ell(x, y + 2, 16 * k, 4 * k); fill('#3b3338'); ink(MUD, 0.5, 0.9); for (let m = 0; m < 5; m++) { ell(x + (m - 2) * 6 * k, y + 1 + (m % 2) * 2, 3 * k, 2 * k); fill('#5a6078'); } }); }); const x = lerp(250, 70, t); ark(x, 232, 1, now, { walk: 1 }); prints((q) => [lerp(430, x + 40, q), 246], 1, '250,238,216', 1.1, 0.05); for (let n = 0; n < 70; n++) folk(x + 150 + RND[n] * 430, 208 + RND[n + 80] * 56 - Math.abs(Math.sin(now * 5 + n)) * 1.6, 3.7); for (let n = 0; n < 5; n++) T.donkey(x + 200 + n * 74, 214 + (n % 2) * 40, 0.62, now * 5 + n, 1, -1);
    },
    flood({ s, now }) {
      // 金黄的大麦熟了；河水涨上岸来，淹到河边的芦苇
      const t = ramp(s, 0.4, 6), y1 = lerp(182, 238, t); day(0.6); ridge(138, 70, { seed: 1.2 }); J.ground(136, '#3a3a38', 0.4); for (let n = 0; n < 130; n++) { const x = L + (n / 130) * (R - L), y = 146 + RND[n] * 14; seg(x, y, x + 1, y - 9, '230,196,116', 0.9, 1.2); } for (const [x, q] of [[60, 0.34], [96, 0.28], [320, 0.34]]) datePalm(x, 158, q, now); T.earth(170, '#4a4238', MUD, 0.3); for (let n = 0; n < 70; n++) { const x = L + (n / 70) * (R - L); rush(x, 196 + RND[n + 140] * 34, 26, now, n); } fade(0.88, () => T.nile(lerp(168, 160, t), y1, now)); for (let n = 0; n < 60; n++) { const x = L + ((n + RND[n + 200]) / 60) * (R - L); if (196 + RND[n] * 20 < y1) { seg(x, y1 - 12 - RND[n] * 10, x + 2, y1 - 30 - RND[n] * 10, '136,186,146', 0.9, 1.3); seg(x + 3, y1 - 12 - RND[n] * 10, x + 8, y1 - 25 - RND[n] * 10, '104,160,124', 0.9, 1.2); } }
      for (let r = 0; r < 4; r++) for (let n = 0; n < 88; n++) { const x = L + ((n + (r % 2) * 0.5) / 88) * (R - L) + RND[(n + r * 90) % 1200] * 5, y = 250 + r * 14, h = 26 + RND[(n + r * 90 + 60) % 1200] * 8, w = Math.sin(now * 1.1 + x * 0.03) * 3; shape([[x, y], [x + 1, y - h * 0.6, x + w, y - h]]); ink('196,158,84', 0.95, 1.3); for (let m = 0; m < 4; m++) { ell(x + w * (1 - m * 0.1) + (m % 2 ? 1.6 : -1.6), y - h + m * 2.6, 1.5, 2.2); fill('rgb(244,210,128)'); } }
    },
    touch({ s, now }) {
      // 约柜到了右岸水边，光刚碰到水，上面流下来的水就站住了，下面的水开始往远处退
      const a = ramp(s, 0, 2.2), k = ramp(s, 2.2, 6.6); scene(now, 0.42, { w0: 26, w1: 76, flood: 1, dry: k * 0.55, heap: k * 0.8 }); const x = lerp(360, 292, a); ark(x, 222, 0.92, now, { walk: 1 - ramp(s, 2, 2.4) }); haze(262, 224, 60, 26, k); for (let m = 0; m < 3; m++) { const q = (now * 0.4 + m / 3) % 1; ell(250, 226, 6 + q * 26, 2 + q * 7, 0, 1.2, 4.6); ink('240,248,255', (1 - k) * a * (1 - q), 1.2); } for (let n = 0; n < 36; n++) folk(378 + RND[n] * 240, 186 + RND[n + 40] * 80, 3.8);
    },
    adam({ s, now }) {
      // 上游很远的地方：右边的水越堆越高，旁边是一座小城；左边的河床干了，最后一点水流进盐海
      const t = ramp(s, 0.4, 6.4); day(0.4); ridge(144, 50, { seed: 4.2 }); J.ground(148, '#2d3440', 0.5); const X = 262, top = (x) => 214 - 92 * t * cl((x - X) / 40) ** 0.5 - Math.sin(x * 0.05 + now * 1.4) * 3; J.tell(334, 172, 0.42, now, { lit: 0.8 }); path([[L, 206], [R, 206], [R, 262], [L, 262]]); g.closePath(); fill('#584841'); seg(L, 206, X, 206, STONE, 0.7, 1.2); seg(L, 262, X, 262, STONE, 0.7, 1.2); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (X - L); ell(x, 212 + RND[n + 100] * 46, 2 + RND[n + 200] * 5, 1.2 + RND[n + 300] * 2.4); fill(n % 3 ? 'rgba(128,112,112,0.9)' : 'rgba(178,156,138,0.85)'); }
      shape([[L, 206], [-120, 206, -70, 210], [-10, 214, 14, 226], [30, 236, 8, 246], [-20, 260, -80, 262], [-200, 264, L, 262]]); g.closePath(); fill('#2a5a92'); ink('236,246,255', 0.9, 1.4); for (let n = 0; n < 8; n++) seg(-160 + n * 20, 214 + (n % 4) * 12, -130 + n * 20, 214 + (n % 4) * 12, LAMP, 0.5, 1); const w = lerp(X, 40, ramp(s, 0.4, 4.6)); if (w > 44) { shape([[-20, 216], [w * 0.5, 208, w - 16, 212], [w + 8, 220, w + 4, 236], [w + 2, 252, w - 20, 256], [w * 0.5, 262, -20, 252]]); g.closePath(); fill('#2a5a92'); for (let n = 0; n < 9; n++) { const q = (n / 9 + now * 0.1) % 1; seg(lerp(w - 10, 0, q), 218 + (n % 5) * 8, lerp(w - 10, 0, q) - 16, 218 + (n % 5) * 8, LAMP, 0.7 * Math.sin(Math.PI * q), 1.1); } }
      const D = () => { const P = [[X - 6, 264], [X - 10, 236], [X, 214]]; for (let x = X; x <= R; x += 8) P.push([x, top(x)]); path([...P, [R, 266]]); g.closePath(); }; D(); { const q = g.createLinearGradient(0, 110, 0, 264); q.addColorStop(0, '#5a98e0'); q.addColorStop(1, '#1b4380'); g.fillStyle = q; g.fill(); } g.save(); D(); g.clip(); for (let n = 0; n < 26; n++) { const P = [], x0 = X - 6 + n * 22; for (let m = 0; m <= 8; m++) { const v = m / 8; P.push([x0 + 26 * v * v + Math.sin(v * 6 + now * 1.8 + n) * 3, lerp(264, top(x0 + 26) + 2, v)]); } path(P); ink(n % 3 ? '150,196,246' : '236,246,255', 0.6, 1.2); } g.restore(); D(); ink('240,248,255', 0.95, 1.8); for (let n = 0; n < 46; n++) { const q = (now * 0.5 + RND[n + 400]) % 1, x = X - 4 + RND[n + 450] * 60; ell(x - q * 14, top(Math.max(X + 4, x)) - Math.sin(Math.PI * q) * 12 + q * 10, 2, 1.8); fill(`rgba(236,246,255,${0.8 * t * (1 - q)})`); } for (let n = 0; n < 44; n++) { const x = L + n * 28 + RND[n + 500] * 14; if (x < X) rush(x, 204, 16, now, n); rush(x, 276, 22, now, n + 50); } above(320, 0.7 * t, now);
    },
    stand({ s, now }) {
      // 河床干了；约柜站在正中间不动，后面第一批人从右岸走到左岸，左边远处是耶利哥
      const t = ramp(s, 0.2, 6.6); scene(now, 0.45, { w0: 30, w1: 88, dry: 1, heap: 1 }); city(52, 170, 0.34, now, { lit: 0.6, rahab: 1, cord: 1 }); datePalm(-6, 168, 0.3, now); for (let n = 0; n < 60; n++) { const q = RND[n], x = lerp(330 + q * 330, 60 + q * 330, t); folk(x, 186 + RND[n + 70] * 14, 2.9); } ark(204, 250, 1.3, now); haze(204, 226, 130, 60, 0.7); joshua(98, 250, 9, now);
    },
    all({ s, now }) {
      // 众人在约柜前面一拨拨走过去；最后右岸空了，左岸满了
      const t = ramp(s, 0, 7.4); scene(now, 0.5, { w0: 30, w1: 88, dry: 1, heap: 1 }); ark(204, 214, 0.94, now); for (let n = 0; n < 130; n++) { const q = RND[n], v = cl(t * 1.7 - q * 0.7), x1 = 96 - RND[n + 140] * 330, x0 = 320 + RND[n + 280] * 380, x = lerp(x0, x1, v), mid = Math.sin(Math.PI * v); light(x, lerp(196 + RND[n + 420] * 74, 238 + RND[n + 420] * 34, mid * 0.8), 3.8, n % 9 ? LAMP : TWELVE[(n / 9) % 12 | 0], 1); } prints((q) => [lerp(400, 90, q), 252], t, LAMP, 1.2, 0.03); joshua(lerp(150, 70, t), 224, 9, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
