// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 4 章故事版的画面：从河里取十二块石头、约柜上岸、河水回来、石头立在吉甲。
// 光照第 1、3 章：约书亚 金带天蓝，抬约柜的祭司 米白，十二个支派各一种颜色（TWELVE），众人 蓝白。日后的孩子 = 小一点的蓝白，父亲 = 稍大的蓝白。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { MUD, STONE, TRIBE, joshuaProps } from './joshua-1.js';
import { TWELVE } from './joshua-3.js';

const RND = (() => { const r = seeded(6484); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '全民都过完了约旦河，耶和华对约书亚说', set: 'call', dur: 7, p: {} },
  { at: '从约旦河中间、祭司脚站定的地方', set: 'bed', dur: 7, p: {} },
  { at: '每人在肩上扛一块石头', set: 'carry', dur: 7.5, p: {} },
  { at: '这些石头对你们是什么意思', set: 'ask', dur: 7.5, p: {} },
  { at: '带到住宿的地方，放在那里', set: 'lay', dur: 7.5, p: {} },
  { at: '约书亚又在约旦河中间', set: 'under', dur: 8, p: {} },
  { at: '百姓就急忙过去了', set: 'hurry', dur: 7, p: {} },
  { at: '就在百姓面前过去了', set: 'pass', dur: 7, p: {} },
  { at: '约有四万人', set: 'ranks', dur: 7, p: {} },
  { at: '像敬畏摩西一样', set: 'awe', dur: 7, p: {} },
  { at: '叫抬约柜的祭司上来', set: 'up', dur: 7, p: {} },
  { at: '像以前一样漫过两岸', set: 'back', dur: 7.5, p: {} },
  { at: '百姓在吉甲扎营', set: 'camp', dur: 7, p: {} },
  { at: '约书亚立在吉甲', set: 'set', dur: 8, p: {} },
  { at: '是从干地上过了这条约旦河', set: 'tell', dur: 7.5, p: {} },
  { at: '为的是让地上万民都知道', set: 'seas', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 河床里搬来的粗石：有棱角、底宽顶窄，高低宽窄不一，有的横躺着（第 5、9、10、14 章的吉甲也用）。给 joshuaProps 换上这一种的 boulder、twelve、gilgal */
const ROUGH = [[[-15, 1], [-13, -11], [-7, -23], [2, -20], [9, -12], [12, -3], [15, 1]], [[-21, 1], [-18, -8], [-7, -13], [9, -10], [18, -5], [22, 1]], [[-17, 1], [-15, -7], [-3, -18], [4, -15], [13, -8], [18, 1]], [[-13, 1], [-12, -13], [-3, -27], [4, -22], [7, -11], [15, -5], [16, 1]], [[-19, 1], [-20, -6], [-9, -14], [3, -10], [14, -12], [20, 1]]], KIND = [1, 3, 4, 0, 2, 3, 1, 2, 0, 4, 3, 1];
export function roughStones(K, J) {
  const { at, fill, g, ink, path, seg } = K, { fade } = J;
  const boulder = (x, y, k, i = 0, a = 1) => fade(a, () => at(x, y, (RND[i + 40] - 0.5) * 0.1, () => { const e = i % 2 ? -1 : 1, P = ROUGH[KIND[i % 12]].map(([u, v], n) => [e * u * (0.94 + RND[i * 7 + n + 60] * 0.16), v]), m = P.reduce((p, q) => (q[1] < p[1] ? q : p)); g.scale(k, k); path(P); g.closePath(); fill(['#5a6078', '#646072', '#54607a'][i % 3]); ink(STONE, 1, 1.4); seg(m[0], m[1], m[0] + e * 3, m[1] * 0.45, STONE, 0.5, 0.9); seg(m[0] + e * 3, m[1] * 0.45, m[0] - e * 5, -1, STONE, 0.4, 0.8); seg(m[0] + e * 3, m[1] * 0.45, m[0] + e * 10, -3, STONE, 0.4, 0.8); }));
  const twelve = (x, y, k, n = 12, { rx = 96, ry = 40, water = 0 } = {}) => { for (const i of [5, 6, 4, 7, 3, 8, 2, 9, 1, 10, 0, 11]) { const v = cl(n - i); if (v <= 0) continue; const [a0, b0] = J.spot(i, x, y, k, rx, ry), end = i === 0 ? -1 : i === 11 ? 1 : 0, a = a0 + (end * 15 + (RND[i + 20] - 0.5) * 7) * k, b = b0 + (end ? 5 : 0) * k; boulder(a, b - (1 - v) ** 2 * 16 * k, k * (0.8 + 0.25 * Math.abs(i - 5.5) / 5.5), i, cl(v * 3)); if (water) seg(a - 17 * k, b + 2, a + 17 * k, b + 2, LAMP, 0.8 * water, 1.1); } };
  const gilgal = (now, o = {}) => { J.gilgal(now, { ...o, n: 0 }); twelve(200, 226, 0.86, o.n ?? 12); };
  return { ...J, boulder, twelve, gilgal };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, seg, sky } = K;
  const J = roughStones(K, joshuaProps(K)), { T, above, ark, boulder, camp, city, curve, datePalm, day, elder, fade, folk, gilgal, haze, joshua, jordan, knoll, motes, olive, one, prints, quad, ridge, sheep, spear, tufts, twelve } = J;
  const scene = (now, k, o) => { day(k); ridge(150, 66, { seed: 1.2 }); J.ground(150, '#28363a', 0.5); return jordan(now, o); };
  const kids = [[0, 0], [16, 8], [-14, 12], [30, 0], [4, 20]];
  /** 露出来的河床：y0 往下满铺石子 */
  const bed = (y0, seed = 0) => { quad([[L, y0], [R, y0], [R, 340], [L, 340]], '#54453f'); for (let n = 0; n < 150; n++) { const y = y0 + 8 + RND[n + seed] ** 1.4 * 170, z = 0.4 + (y - y0) / 110; ell(L + RND[n + 160 + seed] * (R - L), y, (2 + RND[n + 320] * 4) * z, (1.4 + RND[n + 480] * 2) * z); fill(n % 3 ? 'rgba(124,108,110,0.9)' : 'rgba(170,148,132,0.8)'); } };
  return {
    call({ s, now }) {
      // 左岸站满了人，约柜还在河中间；十二种颜色的光从人群里走出来，到约书亚面前
      const t = ramp(s, 0.8, 5.6); scene(now, 0.45, { x: 286, w0: 28, w1: 78, dry: 1, heap: 1 }); ark(288, 214, 0.86, now); for (let n = 0; n < 74; n++) folk(-170 + RND[n] * 320, 182 + RND[n + 80] ** 1.3 * 36, 3.5); joshua(196, 226, 9.4, now); above(196, 0.8, now); for (let c = 0; c < 12; c++) { const v = ramp(s, 0.6 + c * 0.3, 2.4 + c * 0.3), x0 = -30 + c * 14, y0 = 196 + RND[c] * 12, x1 = 34 + (c % 6) * 25 + RND[c + 20] * 7, y1 = 240 + Math.floor(c / 6) * 18 + RND[c + 40] * 6; one(lerp(x0, x1, v), lerp(y0, y1, v), TWELVE[c], lerp(3.4, 6.2, v), 1, now); } motes(190, 230, 10, 80, Math.PI * 0.75, Math.PI * 1.05, now, t, { n: 18, flow: 0.14 });
    },
    bed({ s, now }) {
      // 近看河床：约柜停着，四周的石头里，十二块一块接一块亮出来
      day(0.45); ridge(118, 60, { seed: 1.2 }); bed(118); haze(200, 120, 330, 40, 0.7, '150,196,255'); ark(204, 208, 1.5, now); [[38, 178], [84, 206], [30, 236], [96, 252], [150, 250], [206, 262], [262, 246], [314, 256], [366, 238], [330, 204], [372, 184], [312, 172]].forEach(([x, y], i) => { const v = ramp(s, 0.4 + i * 0.42, 1.4 + i * 0.42); haze(x, y - 10, 40, 30, 1.1 * v, '255,226,170'); boulder(x, y, 0.95, i); haze(x, y - 10, 22, 18, 0.9 * v, TWELVE[i]); });
    },
    carry({ s, now }) {
      // 十二个人排成一串，每人一块石头，从河床走上左岸
      const t = ramp(s, 0, 6.6); scene(now, 0.45, { x: 330, w0: 30, w1: 92, dry: 1, heap: 1 }); ark(334, 206, 0.8, now); const P = curve([340, 236], [250, 262], [150, 214], [20, 232]); prints(P, cl(t * 1.2), PALE, 1.1, 0.04); for (let c = 11; c >= 0; c--) { const [x, y] = P(cl(0.02 + t * 1.2 - c * 0.074)); boulder(x + 13, y - 5, 0.66, c); one(x, y - 5, TWELVE[c], 6.2, 1, now + c); } for (let n = 0; n < 26; n++) folk(-160 + RND[n] * 180, 186 + RND[n + 40] * 20, 3.4);
    },
    ask({ s, now }) {
      // 很多年以后：石头边长满了草，一群孩子围着石头问；大人把过河的事讲给他们听，河的样子浮在石头上方
      const t = ramp(s, 2.4, 5.4); day(0.55); T.far(160, 0.7); J.ground(164, '#2c4238', 0.5); olive(-20, 206, 1, now); olive(420, 208, 1.1, now);
      if (t > 0) { g.save(); T.puff(200, 88, 232, 128); g.clip(); fade(t, () => { g.save(); g.translate(200, 16); g.scale(0.62, 0.62); g.translate(-200, -36); sky(0.8); K.dawn(0.5); ridge(150, 60, { seed: 1.2 }); J.ground(150, '#28363a', 0.4); jordan(now, { y0: 146, w0: 30, w1: 84, dry: 1, heap: 1, plants: 0 }); for (let n = 0; n < 40; n++) folk(lerp(330, 70, (RND[n] + now * 0.05) % 1), 204 + RND[n + 50] * 34, 4.4); ark(200, 192, 0.7, now); g.restore(); }); g.restore(); haze(200, 88, 260, 130, 0.35 * t); }
      tufts(182, 90, now, 130, '150,212,150'); twelve(200, 232, 1.2, 12, { rx: 104, ry: 30 }); const a = ramp(s, 0, 2.2); kids.forEach(([x, y], n) => light(lerp(-30 + n * 20, 168 + x, a), 244 + y * 0.8, 3.6, LAMP, 1)); elder(244, 242, 7); motes(238, 238, 10, 60, Math.PI * 1.1, Math.PI * 1.5, now, ramp(s, 2, 3), { n: 18, flow: 0.14, c: LAMP });
    },
    lay({ s, now }) {
      // 傍晚营地里，十二个人把石头一块块放在地上，排成一长列
      day(0.2); ridge(150, 66, { seed: 1.2 }); J.ground(150, '#28303a', 0.4); T.earth(164, '#2a2c3a', PALE, 0.5); camp(now, [[-120, 182, 0.6], [-30, 178, 0.56], [56, 184, 0.6], [146, 178, 0.56], [236, 184, 0.6], [326, 178, 0.56], [416, 184, 0.6], [506, 178, 0.56]], { lit: 0.7 }); for (let n = 0; n < 30; n++) folk(-140 + n * 23 + RND[n] * 10, 196 + RND[n + 40] * 8, 3);
      for (let c = 0; c < 12; c++) { const v = ramp(s, c * 0.42, 1.7 + c * 0.42), x1 = 42 + c * 29, y1 = 240 + Math.sin(c * 1.3) * 6, x = lerp(x1 + 130, x1 + 16, v), d = ramp(v, 0.8, 1), w = ramp(s, 1.6 + c * 0.42, 2.8 + c * 0.42); boulder(lerp(x + 12, x1, d), lerp(y1 - 20, y1, d), 0.72, c, cl(v * 5)); one(x - w * 10, y1 + lerp(-18, 24, w), TWELVE[c], 5.2, cl(v * 5), now); }
    },
    under({ s, now }) {
      // 约书亚在河床正中立起十二块；后来的日子，河水从石头中间流过去，石头还在
      const a = ramp(s, 0, 3), w = ramp(s, 4, 7); day(0.42 - 0.1 * w); ridge(138, 60, { seed: 1.2 }); J.ground(138, '#28363a', 0.4); bed(162, 40); if (w > 0) fade(w * 0.92, () => T.nile(164, 330, now)); twelve(200, 236, 1.24, a * 12, { rx: 98, ry: 36, water: w }); if (w > 0) for (let n = 0; n < 12; n++) { const [x, y] = J.spot(n, 200, 236, 1.24, 98, 36); for (let m = 0; m < 2; m++) { const q = (now * 0.3 + m / 2 + n * 0.13) % 1; seg(x - 12 + q * 4, y + 3 + q * 16, x + 12 - q * 4, y + 3 + q * 16, LAMP, 0.7 * w * (1 - q), 1.1); } } if (w < 1) joshua(lerp(200, 40, ramp(s, 3, 4.6)), 232, 9.4, now, 1 - w);
    },
    hurry({ s, now }) {
      // 近看：约柜稳稳停在河中间，人、羊、驴急急忙忙从前面跑过去
      const t = s / 7; day(0.45); ridge(130, 60, { seed: 1.2 }); bed(130, 80); { const P = []; for (let x = 60; x <= 340; x += 7) P.push([x, 146 - 74 * Math.sin(Math.PI * cl((x - 56) / 288)) ** 0.5 - Math.sin(x * 0.09 + now * 1.4) * 2]); path([...P, [344, 150], [56, 150]]); g.closePath(); fill('#2f68b2'); path(P); ink('240,248,255', 0.95, 1.8); for (let n = 1; n < 20; n++) seg(60 + n * 14, 148, 74 + n * 12.6, 100 - Math.sin(n * 0.16) * 18, '190,220,255', 0.4, 1); }
      ark(204, 206, 1.25, now); for (let n = 0; n < 64; n++) { const x = 470 + RND[n + 400] * 560 - t * 720 * (0.8 + RND[n + 480] * 0.4), y = 226 + RND[n + 560] * 46, X = ((x + 200) % 900 + 900) % 900 - 200; for (let m = 1; m < 4; m++) light(X + m * 7, y, 3.4 - m * 0.7, LAMP, 0.24); folk(X, y - Math.abs(Math.sin(now * 9 + n)) * 2.4, 4.2); } for (const [n, y] of [[0, 250], [1, 266], [2, 256]]) { const X = 420 - t * 420 + n * 110; T.donkey(X, y, 0.8, now * 9 + n, 1, -1); at(X - 50, y + 4, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.72, now * 8 + n, 0); }); }
    },
    pass({ s, now }) {
      // 左岸上百姓分成两边，看着约柜从中间走过去
      const t = ramp(s, 0, 6.2), x = lerp(330, 130, t); day(0.48); ridge(150, 66, { seed: 1.2 }); J.ground(150, '#28363a', 0.5); datePalm(28, 178, 0.6, now); for (let n = 0; n < 90; n++) { const X = -170 + (n % 45) * 13.4 + RND[n] * 6, r = n < 45 ? -1 : 1, near = cl(1 - Math.abs(X - x) / 120); haze(X, r < 0 ? 194 : 266, 14, 12, 0.7 * near); folk(X, (r < 0 ? 190 : 262) + RND[n + 100] * 14 + r * 5 * near, 3.8); } prints((q) => [lerp(470, x + 40, q), 250], 1, '250,238,216', 1.2, 0.05); ark(x, 238, 1.15, now, { walk: 1 }); haze(x, 210, 120, 60, 0.5);
    },
    ranks({ s, now }) {
      // 三种颜色的队伍带着矛走在最前面，一排排走过耶利哥的平原，棕树和城在前方
      const t = ramp(s, 0, 6.6); day(0.5); ridge(142, 76, { seed: 1.2 }); J.ground(142, '#323a3c', 0.5); for (const [x, y, k] of [[-40, 176, 0.6], [4, 170, 0.5], [136, 172, 0.5], [110, 180, 0.6]]) datePalm(x, y, k, now); city(70, 176, 0.52, now, { lit: 0.6, rahab: 1, cord: 1 }); tufts(190, 90, now, 60); const E = [TRIBE.reuben, TRIBE.gad, TRIBE.manasseh]; for (let c = 0; c < 3; c++) for (let n = 0; n < 34; n++) { const r = n % 4, x = lerp(290, 62, t) + c * 98 + Math.floor(n / 4) * 8.6 + (RND[n + c * 40] - 0.5) * 6 + r * 4, y = 204 + r * 17 + (RND[n + c * 40 + 200] - 0.5) * 8 - Math.abs(Math.sin(now * 4 + n)) * 1.4 * (1 - ramp(s, 6, 6.8)); if (n % 2) spear(x + 4, y + 8, 30, 0.95, -0.05, PALE); light(x, y, 4, E[c], 0.85); } for (let n = 0; n < 30; n++) folk(lerp(660, 500, t) + RND[n] * 200, 206 + RND[n + 60] * 60, 3.6);
    },
    awe({ s, now }) {
      // 约书亚站在岸上高一点的地方，光越来越大；众人的光一片片低下去，远处山上摩西那根杖还立着
      const t = ramp(s, 0.6, 5); day(0.36); T.far(146, 0.5); knoll(364, 84, 130, 178, { c: '#33304a', terr: 0, line: MUD }); T.staff(330, 104, 1.9, 0.06); haze(336, 84, 60, 50, 0.8 * t); J.ground(166, '#28333c', 0.5); knoll(170, 176, 120, 226, { c: '#35434c', terr: 0 }); above(170, t, now); haze(170, 176, 50 + 80 * t, 40 + 50 * t, 1.1 * t); joshua(170, 170, lerp(7.4, 12, t), now); for (let n = 0; n < 76; n++) { const x = -130 + RND[n] * 640, y0 = 214 + RND[n + 90] * 40, v = ramp(s, 1 + RND[n + 180] * 2.4, 2 + RND[n + 180] * 2.4); folk(x, y0 + v * 11, 4.1 - v * 0.8); }
    },
    up({ s, now }) {
      // 侧面看河岸：约书亚在岸上招呼，约柜从低的河床一步步抬上来
      const t = ramp(s, 1.4, 6.6), H = (x) => x < 110 ? 188 : x > 300 ? 252 : lerp(188, 252, 0.5 - 0.5 * Math.cos(Math.PI * (x - 110) / 190)); day(0.45); ridge(146, 66, { seed: 1.2 }); J.ground(146, '#28363a', 0.4); { const P = []; for (let x = 420; x <= R; x += 8) P.push([x, 200 - 60 * cl((x - 420) / 50) ** 0.5 - Math.sin(x * 0.06 + now) * 3]); path([...P, [R, 330], [420, 330]]); g.closePath(); fill('#2c62aa'); path(P); ink('240,248,255', 0.9, 1.6); }
      const P = []; for (let x = L; x <= R; x += 6) P.push([x, H(x)]); path([...P, [R, 340], [L, 340]]); g.closePath(); fill('#4b403f'); path(P); ink(STONE, 0.9, 1.6); for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L); ell(x, H(x) + 8 + RND[n + 70] * 50, 2 + RND[n + 140] * 4, 1.6 + RND[n + 210] * 2); fill('rgba(134,116,114,0.7)'); } for (let n = 0; n < 9; n++) J.rush(112 + n * 9 + RND[n] * 5, H(112 + n * 9) + 2, 17, now, n);
      const x = lerp(312, 92, t); at(x, H(x) - 6, ((H(x + 30) - H(x - 30)) / 60) * 0.6, () => ark(0, 0, 1.05, now, { walk: 1 })); prints((q) => { const X = lerp(330, x + 44, q); return [X, H(X) + 4]; }, t, '250,238,216', 1, 0.07); joshua(26, 172, 9.4, now); motes(34, 172, 12, 110, -0.2, 0.4, now, 1 - ramp(s, 3, 5), { n: 24, flow: 0.18 }); for (let n = 0; n < 34; n++) folk(-190 + RND[n + 300] * 190, 160 + RND[n + 340] * 20, 3.6);
    },
    back({ s, now }) {
      // 约柜上了岸，堆着的水塌下来，一路冲回河道，又漫过两岸
      const k = ramp(s, 1.2, 5.4), J0 = scene(now, 0.45, { x: 214, w0: 28, w1: 84, dry: k < 0.98 ? 1 : 0, heap: 1 - k, flood: k });
      if (k > 0 && k < 0.98) { const y0 = 164, y1 = lerp(168, 330, k), P = [], Q = []; for (let q = 0; q <= 1.001; q += 0.06) { const y = lerp(y0, y1, q); P.push([J0.C(y) - J0.W(y), y]); Q.push([J0.C(y) + J0.W(y), y]); } path([...P, ...Q.reverse()]); g.closePath(); fill('#2a5a9c'); for (let n = 0; n < 40; n++) { const y = lerp(y0, y1, RND[n]), x = J0.C(y) + (RND[n + 50] - 0.5) * 1.7 * J0.W(y); seg(x, y, x + 2, y + 10, '210,230,255', 0.6, 1.2); } const F = []; for (let q = -1; q <= 1.001; q += 0.1) F.push([J0.C(y1) + q * J0.W(y1), y1 + Math.sin(q * 9 + now * 6) * 4 + (1 - q * q) * 8]); path(F); ink('248,252,255', 1, 5); for (let n = 0; n < 22; n++) { const q = RND[n + 100] * 2 - 1, v = (now * 1.3 + RND[n + 130]) % 1; ell(J0.C(y1) + q * J0.W(y1), y1 - Math.sin(Math.PI * v) * 18, 2, 2); fill(`rgba(240,248,255,${1 - v})`); } }
      const a = ramp(s, 0, 1.6); ark(lerp(140, 58, a), lerp(214, 206, a), 0.9, now, { walk: 1 - a }); for (let n = 0; n < 50; n++) folk(-190 + RND[n + 200] * 260, 232 + RND[n + 260] * 40, 3.7); if (k > 0.6) for (let n = 0; n < 8; n++) for (const e of [-1, 1]) { const y = 190 + n * 12, x = J0.C(y) + e * J0.W(y) * 1.08; const w = Math.sin(now * 1.4 + n) * 3; seg(x - 9 - n + w, y, x + 6 + n + w, y, '226,240,255', ramp(k, 0.6, 1) * 0.6, 1.1); }
    },
    camp({ s, now }) {
      // 夜里，吉甲：帐棚一顶顶支起来；十二块石头还堆在地上
      const n = ramp(s, 0, 5.4) * 16; sky(1); moon(320, 60, 1); gilgal(now, { n: 0, tents: 0 }); [[262, 186, 0.52], [140, 186, 0.52], [52, 192, 0.6], [346, 192, 0.6], [-30, 188, 0.58], [430, 188, 0.58], [-108, 184, 0.54], [510, 184, 0.54], [-190, 190, 0.6], [600, 192, 0.62], [34, 226, 0.8], [368, 226, 0.8], [-54, 228, 0.84], [456, 228, 0.84], [-150, 224, 0.8], [556, 224, 0.8]].forEach(([x, y, k], i) => { const v = cl(n - i); if (v > 0) { fade(v, () => T.longTent(x, y + (1 - v) * 8, k, 0.75)); for (let m = 0; m < 3; m++) folk(x - 12 + m * 13, y + 8 + (m % 2) * 4, 3, v); } }); for (let i = 0; i < 12; i++) boulder(148 + (i % 6) * 21 + (i > 5 ? 9 : 0), 242 + (i > 5 ? 12 : 0), 0.62, i); joshua(200, 212, 8.4, now);
    },
    set({ s, now }) {
      // 白天，约书亚把十二块石头一块块立起来，围成半圈
      day(0.5); gilgal(now, { n: ramp(s, 0.2, 6.6) * 12, lit: 0.4 }); joshua(200, 244, 9.4, now); for (let n = 0; n < 30; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (118 + RND[n] * 190), 246 + RND[n + 40] * 26, 3.8); }
    },
    tell({ s, now }) {
      // 父亲带着孩子站在石头旁；河上浮出一条金色的旧路，一串脚印从对岸走到石头这里
      const t = ramp(s, 1, 6.4); day(0.5); ridge(148, 56, { seed: 4.4 }); J.ground(148, '#2c4238', 0.5); jordan(now, { x: 262, w0: 24, w1: 66 }); tufts(170, 110, now, 110, '150,212,150'); const P = curve([420, 210], [330, 250], [210, 214], [134, 232]); for (const e of [-9, 0, 9]) prints((q) => { const [x, y] = P(q); return [x, y + e]; }, t, GOLD, 1.7, 0.04); twelve(78, 220, 0.86, 12, { rx: 74, ry: 32 }); elder(134, 246, 7.4); for (const [x, y] of [[158, 256], [174, 246]]) light(x, y, 4, LAMP, 1); motes(140, 242, 10, 70, -0.7, 0, now, ramp(s, 0.4, 1.6), { n: 18, flow: 0.15, c: LAMP });
    },
    seas({ s, now }) {
      // 左边是从前的红海，右边是约旦河，两处水都分开，同一片金光；远近各地的灯火一盏盏亮起来望着
      const t = ramp(s, 0.2, 3.4), k = ramp(s, 3.4, 7.4); sky(0.9); above(200, 1.1 * t, now); haze(200, 60, 360, 110, 0.7 * t); J.ground(150, '#232c3c', 0.5);
      const part = (x, w, y0, y1, hh) => { quad([[x - w * 0.1, y0], [x + w * 0.1, y0], [x + w * 0.4, y1], [x - w * 0.4, y1]], '#6a5648'); for (const e of [-1, 1]) { const tp = (u) => y0 - hh * t * Math.min(1, (0.1 + u * 2.6)) ** 0.7 - Math.sin(u * 17 + x) * 2.6 - Math.sin(u * 31 + now * 1.4) * 1.8, Q = []; for (let u = 0; u <= 1.001; u += 0.05) Q.push([x + e * w * lerp(0.1 * t, 1.04, u), tp(u)]); const top = Q.length; Q.push([x + e * w * 1.06, y1], [x + e * w * 0.4 * t, y1]); path(Q); g.closePath(); fill('#245490'); path(Q.slice(0, top)); ink('240,248,255', 0.95, 1.7); path([Q[0], Q.at(-1)]); ink('240,248,255', 0.7, 1.2); g.save(); path(Q); g.closePath(); g.clip(); for (let n = 0; n < 12; n++) { const a = x + e * w * (0.1 + n * 0.08); path([[a, y0 - hh * t], [a + e * 5 + Math.sin(now * 1.6 + n) * 2, (y0 + y1) / 2 - 20], [a + e * 14, y1]]); ink('160,204,250', 0.5, 1); } g.restore(); } for (let n = 0; n < 16; n++) { const v = (RND[n + (x % 50)] + now * 0.06) % 1; folk(x + (RND[n + 30] - 0.5) * lerp(w * 0.6, w * 0.12, v), lerp(y1 - 4, y0 + 2, v), lerp(3.6, 1.4, v)); } };
      part(92, 104, 150, 214, 62); part(316, 72, 156, 214, 40); J.ground(214, '#1d2433', 0.6); for (let n = 0; n < 70; n++) { const v = ramp(k, RND[n] * 0.7, RND[n] * 0.7 + 0.3); light(L * 0.6 + RND[n + 80] * (R - L) * 0.76, 222 + RND[n + 160] * 54, 2.4 + 1.6 * v, ['236,176,140', '196,176,240', '170,220,190', '240,214,150', LAMP][n % 5], 0.15 + 0.85 * v); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
