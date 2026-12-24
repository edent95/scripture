// 《帖撒罗尼迦前书》第 3 章的画面：提摩太从雅典走回去，扶稳他们，带回好消息；路被打开，爱满出来。
// 光色与布景照第 1、2 章（保罗橙、西拉淡紫、提摩太淡绿、帖撒罗尼迦的人蓝白转暖白、金光）。「为我们开路」那道山口，在第 2 章是被黑烟堵住的，这里同一道山口打开。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, FAIR, PAUL, SIL, STONE, TIM, TOWN, WARM, scatter, thessProps } from './1thessalonians-1.js';
import { tentWork } from './1thessalonians-2.js';

export const BEATS = [
  { at: '自己被留在雅典', set: 'athens', dur: 7.5, p: {} },
  { at: '派了提摩太去', set: 'route', dur: 8, p: {} },
  { at: '派他去是要坚固你们', set: 'prop', dur: 7.5, p: {} },
  { at: '在这些患难中动摇', set: 'storm', dur: 7.5, p: {} },
  { at: '一再预先告诉你们', set: 'foretold', dur: 8, p: {} },
  { at: '我也再忍不住了', set: 'awake', dur: 7, p: {} },
  { at: '恐怕那试探人的', set: 'field', dur: 7.5, p: {} },
  { at: '刚从你们那里回到我们这里', set: 'back', dur: 7.5, p: {} },
  { at: '渴望见我们', set: 'windows', dur: 7.5, p: {} },
  { at: '在一切困苦患难中', set: 'cold', dur: 7.5, p: {} },
  { at: '只要你们在主里站稳', set: 'firm', dur: 8, p: {} },
  { at: '我们能用怎样的感谢', set: 'jars', dur: 8, p: {} },
  { at: '我们日夜格外迫切地祈求', set: 'days', dur: 8, p: {} },
  { at: '补上你们的信所欠缺的', set: 'net', dur: 7.5, p: {} },
  { at: '为我们开路', set: 'open', dur: 8, p: {} },
  { at: '都增多、满溢', set: 'spring', dur: 8, p: {} },
  { at: '同他所有的圣者来临的时候', set: 'host', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FAR = scatter(20, L, R, 238, 262, 47, 30).filter(([x]) => x < -10 || x > 410), HOST = scatter(46, -60, 460, 6, 104, 29, 21);

const sets = (K0) => {
  const T = thessProps(K0), K = { ...T, ...tentWork(T) }, { g, at, ell, fill, hills, ink, jar, light, path, seg, sky, water, dawn, moon, haze, ground, scene, fade, paul, poly, box, lamp, people, glory, rays, road, milestone, flow, tileHouse, temple, room, table, soul, trio, portCity, smoke, coast, brazier, tent, door, wheat } = K;
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2), hop = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * on;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.4 * a, PAUL); paul(x, y, r, now, a); };
  const tim = (x, y, r = 8, a = 1) => { haze(x, y, r * 4.5, 0.4 * a, TIM); light(x, y, r, TIM, a); };
  const pass = () => { poly([[L, 330], [L, 214], [-40, 206], [60, 200], [110, 150], [146, 96], [176, 74], [196, 118], [206, 196], [226, 196], [240, 110], [262, 64], [300, 92], [346, 150], [420, 206], [R, 214], [R, 330]], '#1a2546', PALE, 0.9, 1.5); for (const [a, b, c, d] of [[146, 100, 134, 150], [176, 78, 178, 130], [120, 146, 100, 186], [262, 70, 264, 130], [300, 98, 314, 148], [250, 120, 246, 170]]) seg(a, b, c, d, PALE, 0.35, 1.1); };
  return {
    athens({ s, now }) {
      sky(1); moon(60, 36, 0.8, 0); hills(214, L, R, 0.6); ground(214, 0.4); poly([[96, 216], [120, 176], [134, 132], [160, 118], [280, 114], [312, 126], [330, 170], [356, 216]], '#1c2849', PALE, 0.9, 1.5); for (const [a, b, c, d] of [[140, 134, 132, 176], [172, 122, 166, 168], [236, 120, 240, 162], [296, 126, 306, 172]]) seg(a, b, c, d, PALE, 0.35, 1.1); temple(222, 118, 118, 70, 1); [[70, 218, 34, 22], [112, 222, 36, 24], [152, 218, 34, 22], [296, 220, 36, 24], [338, 218, 34, 22], [392, 222, 40, 26], [20, 222, 38, 26], [450, 220, 40, 26], [-50, 222, 40, 26]].forEach(([x, y, w, h]) => tileHouse(x, y, w, h, 0.5));
      // 在高崖神庙脚下的城外分手：一个往北走，两个留下来
      const k = ramp(s, 1.2, 7), f = (t) => [lerp(210, 440, t), 252 - 6 * t]; road((t) => [lerp(L, R, t), 256 - (t - 0.5) * 16], () => 12, { n: 46 }); me(190, 246, 10, now); light(164, 250, 8, SIL, 1); const [x, y] = f(k * 0.72); K.feet(212, x - 8, y + 6, 1, 0.7, TIM); tim(x, y - 4 - hop(now, k > 0 && k < 1 ? 1 : 0));
    },
    route({ s, now }) {
      coast(); const A = TOWN.athens, B = TOWN.thess, P = [A, [246, 206], TOWN.delphi.map((v, n) => v + (n ? -4 : 6)), [186, 150], TOWN.lar, [196, 104], B], f = (t) => { const u = cl(t) * (P.length - 1), n = Math.min(P.length - 2, Math.floor(u)), q = u - n; return [lerp(P[n][0], P[n + 1][0], q), lerp(P[n][1], P[n + 1][1], q)]; }, k = cl((s - 0.4) / 6.4); // 从雅典一路往北，走回那座港城
      for (const [x, y] of [TOWN.phil, TOWN.berea, TOWN.corinth, TOWN.lar]) { tileHouse(x - 6, y + 4, 13, 10, 0.4); tileHouse(x + 7, y + 6, 13, 10, 0.4); } temple(A[0] + 14, A[1] + 6, 26, 20, 1); light(A[0] - 2, A[1] + 12, 5.4, PAUL, 1); haze(A[0], A[1] + 12, 28, 0.6, PAUL); for (const [x, y, w] of [[-15, 2, 19], [14, 1, 19], [0, 8, 24]]) tileHouse(B[0] + x, B[1] + y, w, w * 0.75, 0.4 + 0.6 * ramp(s, 5.6, 7)); haze(...B, 60, 0.4 + 0.5 * ramp(s, 5.6, 7));
      const pts = []; for (let n = 0; n <= 60; n++) if (n / 60 <= k) pts.push(f(n / 60)); if (pts.length > 1) { path(pts); ink(TIM, 0.3, 7); g.setLineDash([5, 5]); path(pts); ink(TIM, 1, 2.2); g.setLineDash([]); } const e = f(k); tim(e[0], e[1] - 5, 7);
    },
    prop({ s, now }) {
      const H = 240; scene(H, 0.9, 0.5); const k = ramp(s, 1.4, 5); haze(210, 180, 170, 0.6 * k); // 一间歪了的屋子，他拿木柱一根一根撑起来，屋子立直，灯也亮了
      at(210, H, lerp(-0.13, 0, k), () => tileHouse(0, 0, 150, 122, 0.25 + 0.75 * k)); [[108, 0], [82, 1.2], [312, 2.4]].forEach(([x, t]) => { const q = ramp(s, 0.6 + t, 2.2 + t), e = x < 210 ? 1 : -1; if (q <= 0) return; const tx = e > 0 ? 134 : 286, ty = 150 + (x === 82 ? 40 : 0); seg(lerp(x - e * 40, x, q), H, lerp(x - e * 12, tx, q), lerp(H - 90, ty, q), CLAY, 1, 6); seg(x - 9, H + 1, x + 9, H + 1, PALE, q, 4); }); const X = s < 1.8 ? 96 : lerp(70, 332, ramp(s, 2.6, 4)); tim(X, 226, 9); [[166, 250], [196, 244], [230, 252], [260, 246], [36, 248], [370, 248]].forEach(([x, y], n) => soul(x, y, 6.6, ramp(s, 3.6 + n * 0.2, 5.4 + n * 0.2))); far(now);
    },
    storm({ s, now }) {
      const H = 238, k = ramp(s, 1.6, 5.4), w = 1 - k; scene(H, 0.3, 0.4); K.clouds(1); for (let n = 0; n < 34; n++) { const t = (now * 0.8 + n * 0.618) % 1, x = lerp(560, -160, t) + (n % 5) * 20, y = 20 + (n * 47) % 230; seg(x, y, x + 34, y - 8, PALE, 0.4 * Math.sin(Math.PI * t), 1.2); } at(200, H, Math.sin(now * 6) * 0.06 * w - 0.13 * w, () => tent(0, 0, 1.2, 1, 0.5 + 0.5 * k)); // 大风里的帐篷，桩子一根根钉牢，就不晃了
      [[30, 0.8], [370, 2.4], [70, 4]].forEach(([x, t], n) => { const q = ramp(s, t, t + 1.2), e = x < 200 ? 1 : -1; if (n < 2) { seg(x + e * 40, 196, x, H, CLAY, q, 2); } seg(x - e * 2, H + 6, x - e * 7, lerp(H - 26, H - 8, q), CLAY, 1, 6); if (q > 0 && q < 1) K.ring(x, H, 6 + q * 14, FAIR, 1 - q, 1.6); }); const X = s < 2 ? 14 : lerp(14, 388, ramp(s, 2, 3)); tim(s > 4 ? lerp(388, 54, ramp(s, 4, 4.8)) : X, 222 + Math.abs(Math.sin(now * 6)) * 3 * w, 8.4); [[142, 226], [170, 234], [200, 224], [228, 234], [258, 226]].forEach(([x, y], n) => soul(x + Math.sin(now * 5 + n) * 3 * w, y, 6.6, ramp(s, 3 + n * 0.3, 5 + n * 0.3)));
    },
    foretold({ s, now }) {
      const H = 214; sky(0.9); hills(H - 4, L, R, 0.7); const k = ramp(s, 2.4, 7); for (const [x, y, r] of [[380, 60, 60], [430, 100, 70], [340, 34, 46], [480, 50, 80], [300, 70, 50], [250, 40, 46], [200, 66, 44], [140, 36, 50], [70, 60, 48], [10, 40, 56]]) smoke(x + 300 * (1 - k), y, r, now + x, 0.95, 0.06); ground(H, 0.5); [[60, 80, 60], [330, 84, 62], [-50, 84, 62], [440, 90, 66]].forEach(([x, w, h]) => tileHouse(x, H, w, h, 0.8)); // 那时他就指着天边说过；后来，云真的压到头上来
      trio(170, 226, now, { gap: 20, r: 9 }); flow((t) => [lerp(186, 372, t), lerp(214, 110, t) - Math.sin(Math.PI * t) * 20], now, { n: 9, k: ramp(s, 0.3, 1.8), a: 1 - ramp(s, 3.6, 5), sp: 0.3, r: 2.2 }); [[92, 240], [120, 250], [150, 256], [200, 254], [232, 246], [260, 252], [288, 240]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 1)); if (k > 0.3) for (let n = 0; n < 40; n++) { const t = (now * 0.9 + n * 0.618) % 1, x = -80 + n * 14, y = lerp(90, 262, t); seg(x, y, x - 4, y + 13, PALE, 0.5 * (k - 0.3) * Math.sin(Math.PI * t), 1.1); }
    },
    awake({ s, now }) {
      const H = 242; scene(H, 1, 0.4); room(200, H, 330, 184, { now, hang: false }); const wx = 262; box(wx - 40, 88, 80, 66, '#0a1228', CLAY, 1, 2); g.save(); g.beginPath(); g.rect(wx - 39, 89, 78, 64); g.clip(); for (const [a, b] of [[-28, 12], [-4, 20], [22, 10], [30, 34], [-20, 40]]) { ell(wx + a, 88 + b, 1.3, 1.3); fill(`rgba(${LAMP},0.9)`); } { const x = lerp(wx - 50, wx + 24, cl(s / 7)); ell(x, 112, 11, 11); fill('#e9d7a6'); } g.restore(); for (const e of [-1, 1]) { const u = wx + e * 40, v = wx + e * 56; poly([[u, 88], [v, 82], [v, 162], [u, 154]], '#5a3d26', CLAY, 1, 1.4); }
      // 夜里睡不着，在屋里走来走去；席子空着，被子叠在席尾
      box(60, 228, 116, 7, '#5a4a6a', FAIR, 0.8, 1.2); box(60, 215, 30, 13, '#4a4460', FAIR, 0.85, 1.2); seg(60, 221, 90, 221, FAIR, 0.5, 1); seg(66, 124, 112, 124, CLAY, 1, 4); lamp(92, 123, 0.9, now); const u = (s * 0.3) % 2, x = s > 6 ? 262 : lerp(130, 320, u < 1 ? ease(u) : ease(2 - u)); me(lerp(x, 262, ramp(s, 5, 6.2)), lerp(218 - hop(now, s < 6 ? 1 : 0), 180, ramp(s, 5.2, 6.6)), 11, now); K.feet(140, 316, 236, 1, 0.35, PAUL);
    },
    field({ s, now }) {
      const H = 206; sky(0.6); hills(H, L, R, 0.6); ground(H, 0.4); const k = ramp(s, 1, 6.6); // 他担心的事：烟爬进刚长起来的麦田，一垄一垄倒下去
      for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) { const x = -110 + n * 18 + r * 7, y = 222 + r * 17, d = ramp(k * 420 - (380 - x), 0, 60); at(x, y, d * 1.15, () => wheat(0, 0, 36, now + n, 1 - 0.55 * d, d > 0.5 ? '150,140,130' : '238,196,104')); } for (let n = 0; n < 9; n++) { const x = lerp(520, 210, k) + n * 34; smoke(x, 226 - (n % 3) * 14, 34, now + n * 2, ramp(s, 0, 1.4), 0.1); } [[52, 196], [84, 200], [118, 196]].forEach(([x, y], n) => light(x, y + Math.sin(now * 4 + n) * 0.8 * k, 6.6, LAMP, 1 - 0.3 * k)); fade(0.9, () => tileHouse(20, H, 60, 42, 0.6));
    },
    back({ s, now }) {
      const H = 242; scene(H, 0.9, 0.4); const k = ramp(s, 0.4, 3), j = ramp(s, 2.6, 5.4); room(180, H, 300, 178, { now, lit: 0.4 + 0.6 * j }); haze(150, 196, 170, 0.7 * j); door(318, H, 44, 106, { open: ramp(s, 0, 1), glow: 0.4 }); road((t) => [lerp(R, 340, t), 254], () => 9, { n: 26 }); const x = lerp(420, 220, k); // 门开了，他带着那边的光进来
      haze(x, 212, 70, 0.9); tim(x, 216 - hop(now, k < 1 ? 1 : 0), 9); for (let n = 0; n < 7; n++) { const a = (n / 7) * TAU + now * 0.5, q = ramp(s, 2.6 + n * 0.2, 4.6 + n * 0.2), X = lerp(x + Math.cos(a) * 15, 60 + n * 26, q), Y = lerp(214 + Math.sin(a) * 12, 164 - (n % 2) * 16 + Math.sin(now * 2 + n) * 3, q); light(X, Y, 3.6, GOLD, 1); haze(X, Y, 18, 0.6); } me(120, 216 - Math.abs(Math.sin(now * 2.6)) * 7 * j, lerp(8.4, 11.5, j), now); light(88, 222 - Math.abs(Math.sin(now * 2.6 + 1)) * 6 * j, 8, SIL, 1);
    },
    windows({ s, now }) {
      sky(1); hills(196, L, 150, 0.6); hills(196, 250, R, 0.6); water(1, 7, 0.03, 200); for (const e of [-1, 1]) poly(e < 0 ? [[L, 330], [L, 204], [104, 204], [124, 222], [134, 330]] : [[R, 330], [R, 204], [296, 204], [276, 222], [266, 330]], '#18233f', PALE, 0.8, 1.4); tileHouse(54, 206, 100, 80, 0.8); tileHouse(346, 206, 100, 80, 0.8); tileHouse(-50, 206, 80, 60, 0.3); tileHouse(450, 206, 80, 60, 0.3); const k = ramp(s, 0.8, 4.4); // 两边隔着水，都站在岸边，朝对方那边望；两边的光在中间碰上
      me(100, 196, 9.6, now); light(80, 200, 7.6, SIL, 1); [[300, 198], [320, 202], [340, 198], [312, 212], [334, 214]].forEach(([x, y]) => light(x, y, 6.6, LAMP, 1)); for (const e of [-1, 1]) { const f = (t) => [200 + e * lerp(92, 0, t), 190 - Math.sin(t * Math.PI / 2) * 74], P = []; for (let n = 0; n <= 20; n++) if (n / 20 <= k) P.push(f(n / 20)); if (P.length > 1) { path(P); ink(e < 0 ? PAUL : LAMP, 0.3, 7); path(P); ink(e < 0 ? '255,196,140' : LAMP, 1, 1.8); } flow(f, now, { n: 5, k, sp: 0.24, c: e < 0 ? '255,214,170' : '232,240,255' }); } const j = ramp(s, 4.2, 6); haze(200, 116, 80, 0.9 * j); light(200, 116, 8 * j, GOLD, j); rays(200, 116, 14, 28, now, j, GOLD, 18);
    },
    cold({ s, now }) {
      const H = 240, k = ramp(s, 2, 5.6); scene(H, 0.4, 0.3); K.clouds(1); for (let n = 0; n < 60; n++) { const t = (now * 1.1 + n * 0.618) % 1, x = -130 + n * 11, y = lerp(-60, 250, t); seg(x, y, x - 5, y + 15, PALE, 0.55 * Math.sin(Math.PI * t), 1.1); } // 外面下着冷雨；他把带回来的那点火放进冷炭里，围着的人暖了
      poly([[60, 116], [200, 78], [340, 116], [340, 126], [200, 90], [60, 126]], '#5e382c', CLAY, 1, 1.6); poly([[70, 124], [200, 91], [330, 124], [330, H], [70, H]], '#1a1826', null); for (const x of [76, 324]) seg(x, 122, x, H, CLAY, 1, 5); brazier(200, H + 4, 1.05, now, k); haze(200, 180, 150, 0.7 * k, '244,176,96'); me(120, 214, 10, now, 0.65 + 0.35 * k); light(96, 226, 8, SIL, 0.65 + 0.35 * k); const q = ramp(s, 0.2, 1.8); tim(lerp(320, 268, q), 214, 8.4); if (s < 3) { const t = ramp(s, 1.2, 2.2); light(lerp(lerp(312, 256, q), 204, t), lerp(206, 184, t) - Math.sin(Math.PI * t) * 26, 4.4, GOLD, 1 - ramp(s, 2.2, 3)); }
    },
    firm({ s, now }) {
      const st = 0.34; sky(0.5); K.clouds(0.8); const k = ramp(s, 1.4, 5.6); water(0, 3, st, 200); poly([[176, 300], [186, 210], [204, 168], [240, 152], [300, 150], [340, 164], [362, 206], [376, 300]], '#26335a', LAMP, 1, 1.8); for (const [a, b, c, d] of [[214, 172, 206, 216], [250, 160, 246, 210], [300, 158, 312, 206], [334, 172, 346, 214]]) seg(a, b, c, d, LAMP, 0.4, 1.2); haze(270, 140, 130, 0.8 * k); [[222, 150], [244, 138], [268, 134], [292, 136], [316, 146], [256, 146], [282, 146]].forEach(([x, y], n) => soul(x, y - 1, 6.8, ramp(s, 1 + n * 0.25, 3 + n * 0.25))); water(4, 7, st, 200); // 浪打在石头上，他们站着没动；这边快灭的灯，跟着亮起来
      poly([[L, 330], [L, 196], [30, 196], [90, 202], [116, 226], [126, 330]], '#18233f', PALE, 0.9, 1.4); jar(-36, 198, 34); me(66, 180, lerp(5, 13, k), now, lerp(0.5, 1, k)); if (k > 0.5) rays(66, 180, 20, 34, now, (k - 0.5) * 2, PAUL, 20); flow((t) => [lerp(222, 78, t), lerp(140, 174, t) - Math.sin(Math.PI * t) * 34], now, { n: 9, k: ramp(s, 1.6, 3.6), sp: 0.28, r: 2.2 });
    },
    jars({ s, now }) {
      const H = 240; scene(H, 0.8, 0.4); haze(200, -20, 230, 0.6); const X = [66, 134, 266, 334]; // 喜乐多得装不下：四口缸一口一口都满了，还在往外流
      flow((t) => [200 + Math.sin(t * 8) * 10, lerp(-60, 196, t)], now, { n: 18, k: ramp(s, 0, 1), sp: 0.4, r: 2.6 }); X.forEach((x, n) => { const q = ramp(s, 0.6 + n * 1.2, 2.2 + n * 1.2); K.openJar(x, H, 92, q, now, n); if (q > 0 && q < 1) flow((t) => [lerp(200, x, t), lerp(60, H - 90, t) - Math.sin(Math.PI * t) * 20], now, { n: 6, sp: 0.6, r: 2.2 }); }); const p = ramp(s, 5.2, 7.6); if (p > 0) { ell(200, 256, 640 * p, 22 * p); fill('rgba(240,196,104,0.7)'); ink('255,232,180', 0.8, 1.2); } me(200, 214 - Math.abs(Math.sin(now * 2.4)) * 6, 11, now); light(176, 222, 8, SIL, 1); light(224, 222, 7.8, TIM, 1);
    },
    days({ s, now }) {
      const d = cl(s / 7.4) * 2, day = d <= 1 ? Math.max(0, Math.sin(Math.PI * d)) : 0, nt = d > 1 ? ramp(d, 1, 1.3) : 0; sky(1 - 0.5 * day); dawn(0.45 * day); hills(218, L, R, 0.7); if (d <= 1) { const x = lerp(-10, 410, d), y = 190 - 140 * day; haze(x, y, 80, 0.7 * day); light(x, y, 12, GOLD, cl(day * 3)); } if (nt > 0) moon(lerp(40, 318, ramp(d, 1, 2)), lerp(120, 44, nt), nt, 0); ground(218, 0.4); box(92, 192, 216, 140, '#1c2849', PALE, 1, 1.6); box(82, 182, 236, 12, '#2a3966', PALE, 1, 1.4); box(126, 210, 30, 60, 'rgba(250,196,110,0.5)', CLAY, 1, 1.4); for (let n = 0; n < 5; n++) seg(262 - n * 9, 250 - n * 14, 300 - n * 9, 250 - n * 14, PALE, 0.6, 1.6); tileHouse(-20, 224, 86, 60, 0.4); tileHouse(430, 224, 90, 64, 0.4); trio(200, 168, now, { gap: 24, r: 9.5 }); jar(104, 182, 28); // 太阳过去，月亮过去，屋顶上的祈求没有停
      for (const [x, h] of [[176, 0], [200, 0.33], [224, 0.66]]) flow((t) => [x + Math.sin(t * 7 + h * 9) * 9, lerp(158, -60, t)], now, { n: 9, k: ramp(s, 0, 1.4), sp: 0.2, ph: h, r: 2.1 });
    },
    net({ s, now }) {
      const H = 246; scene(H, 0.9, 0.3); K.hills(150, L, R, 0); water(0, 2, 0.02, 176); ground(206, 0.5); at(344, 196, -0.03, () => { g.scale(0.5, 0.5); K.ship({ sail: 0 }); }); seg(30, 52, 16, H, CLAY, 1, 5); seg(368, 48, 384, H, CLAY, 1, 5); const Q = (r, c) => { const u = (c + (r % 2) * 0.5) / 15.5, m = Math.sin(Math.PI * u); return [lerp(32, 368, u) + (0.5 - u) * r * 13, 56 + m * 34 + r * lerp(6, 13.5, m) + Math.sin(c * 1.7 + r) * 1.2]; }, H1 = [[4, 5], [4, 6], [5, 5], [3, 5], [3, 6], [5, 6], [6, 6], [7, 11], [7, 12], [6, 11], [8, 12], [6, 12], [3, 12], [2, 12], [2, 13]], done = (r, c) => { const n = H1.findIndex(([a, b]) => a === r && b === c); return n < 0 ? 1 : ramp(s, 0.6 + n * 0.38, 1.2 + n * 0.38); }; // 挂起来的渔网破了几个洞，他一格一格把洞补上，补的线是金的
      for (let r = 0; r < 10; r++) for (let c = 0; c < 16; c++) { const k = done(r, c); if (k <= 0) continue; const hole = H1.some(([a, b]) => a === r && b === c), [x, y] = Q(r, c); for (const [r2, c2] of [[r + 1, r % 2 ? c : c - 1], [r + 1, r % 2 ? c + 1 : c]]) { if (c2 < 0 || c2 > 15 || r2 > 9) continue; const [u, v] = Q(r2, c2); seg(x, y, lerp(x, u, k), lerp(y, v, k), hole ? GOLD : PALE, hole ? 1 : 0.7, hole ? 2.2 : 1.2); } } { const P = []; for (let c = 0; c < 16; c++) P.push(Q(0, c)); path(P); ink(CLAY, 1, 2.6); P.forEach(([x, y], c) => { if (c % 2) { ell(x, y - 2, 6, 3.6); fill('#8a6a44'); ink(FAIR, 1, 1); } }); for (let c = 1; c < 16; c += 2) { const [x, y] = Q(9, c); poly([[x - 4, y + 8], [x - 3, y + 1], [x + 3, y], [x + 5, y + 7], [x, y + 11]], '#59617e', PALE, 0.95, 1); } } const n = cl((s - 0.6) / 0.38, 0, 14), i = Math.floor(n), a = Q(...H1[i]), b = Q(...H1[Math.min(14, i + 1)]), x = lerp(a[0], b[0], n - i), y = lerp(a[1], b[1], n - i); haze(x, y, 70, 0.5, PAUL); me(x, y + 13, 9, now); [[60, 250], [92, 256], [300, 254], [334, 248]].forEach(([u, v], m) => soul(u, v, 6.4, ramp(s, 4 + m * 0.4, 6 + m * 0.4)));
    },
    open({ s, now }) {
      const k = ramp(s, 0.6, 4.6); sky(0.8 + 0.2 * k); pass(); portCity(356, 202, 0.4, 0.5 + 0.5 * k); haze(356, 176, 90, 0.8 * k); const f = (t) => [lerp(-60, 420, t), 228 + Math.sin(t * 5) * 6 * (1 - k) - 14 * t]; road(f, (t) => lerp(17, 8, t), { n: 26 }); haze(216, -20, 200, 0.9 * k); flow((t) => [216 + Math.sin(t * 6) * 10, lerp(-60, 206, t)], now, { n: 12, k, sp: 0.3, r: 2.2 }); // 还是那道山口：光照下来，黑烟往两边散，路直通到城门口
      for (const [x, y, r] of [[214, 214, 44], [222, 178, 38], [208, 146, 32], [238, 226, 40]]) smoke(x + (x > 215 ? 60 : -60) * k, y - 40 * k, r * (1 - 0.5 * k), now + x, 1 - k, 0.12); if (k > 0.1) { const P = []; for (let n = 0; n <= 30; n++) if (n / 30 <= ramp(s, 2.6, 5.4)) P.push(f(0.12 + (n / 30) * 0.74)); if (P.length > 1) { path(P); ink(GOLD, 0.3, 11); path(P); ink('255,226,158', 1, 2.6); } } const [x, y] = f(lerp(0.2, 0.7, ramp(s, 3.4, 7.8))); trio(x, y - 10, now, { gap: 17, r: 8.4, hop: s > 3.4 && s < 7.8 ? 1 : 0 }); people([[340, 212, 1], [358, 216, 2], [376, 211, 3]], now, 1, 4.4);
    },
    spring({ s, now }) {
      const H = 196; scene(H, 1, 0.5); const k = ramp(s, 0.4, 7.2); [[-60, 90, 66], [48, 88, 64], [352, 88, 64], [460, 90, 66]].forEach(([x, w, h]) => tileHouse(x, H, w, h, 0.5 + 0.5 * k)); // 院子里的一口泉往上冒，先淹过井沿，流到自己人脚边，再一直流到外头的人那里
      haze(200, 190, 180, 0.8 * k); const W = lerp(20, 330, k), D = lerp(5, 48, k); if (k > 0.05) { g.beginPath(); for (let n = 0; n <= 44; n++) { const a = (n / 44) * TAU, j = 1 + 0.07 * Math.sin(a * 5 + 1) + 0.05 * Math.sin(a * 9); g.lineTo(200 + Math.cos(a) * W * j, 232 + Math.sin(a) * D * j); } g.closePath(); fill('rgba(232,184,92,0.72)'); ink('255,232,180', 0.95, 1.5); for (let n = 0; n < 9; n++) { const t = (now * 0.14 + n / 9) % 1; g.beginPath(); g.ellipse(200, 232, W * t, D * t, 0, 0.25 + n, 1.5 + n); ink('255,244,214', 0.8 * (1 - t), 1.3); } }
      K.rock(158, 244, 66, 58); K.rock(246, 246, 74, 48); K.rock(204, 214, 70, 34); for (let n = 0; n < 9; n++) { const t = (now * 0.8 + n / 9) % 1, e = (n % 3) - 1; ell(200 + e * 22 * t + (n - 4) * 1.6, 210 - Math.sin(Math.PI * t) * (30 + (n % 2) * 14), 2.4, 2.4); fill('rgba(255,236,184,0.95)'); } fade(ramp(s, 0.4, 1.8), () => { g.beginPath(); g.moveTo(190, 206); g.quadraticCurveTo(200, 200, 212, 206); g.quadraticCurveTo(216, 224, 232, 246); g.quadraticCurveTo(200, 254, 172, 246); g.quadraticCurveTo(188, 224, 190, 206); g.closePath(); fill('rgba(240,196,104,0.92)'); for (let n = 0; n < 7; n++) { const t = (now * 0.9 + n * 0.37) % 1, x = 190 + n * 3.6; seg(x, 209 + t * 20, x + (n - 3) * 1.6, 219 + t * 20, '255,244,214', 0.9 * Math.sin(Math.PI * t), 1.4); } });
      [[116, 222, 0], [138, 246, 0], [262, 246, 0], [286, 222, 0], [200, 258, 0], [70, 240, 1], [330, 242, 1], [28, 226, 2], [372, 226, 2], [-30, 244, 2], [432, 244, 2]].forEach(([x, y, m], n) => soul(x, y, 6.6, ramp(s, 1.4 + m * 1.8, 3 + m * 1.8)));
    },
    host({ s, now }) {
      const H = 224, k = ramp(s, 0, 4.2); sky(1 - 0.3 * k); K.clouds(0.7, 130 * k); hills(H - 4, L, R, 0.6); ground(H, 0.6); haze(200, 30, 260, 0.95 * k); // 天开了，那一位和跟着他的众光一同下来；地上的人站得稳稳的，一片白亮
      const y = lerp(-60, 62, k); HOST.forEach(([x, v, t], n) => { const q = ramp(s, (n % 9) * 0.3, 2.6 + (n % 9) * 0.3); if (Math.hypot(x - 200, v - 62) < 40) return; light(x, v - 120 * (1 - q) + Math.sin(now + t) * 1.4, 4.2, '255,244,216', q); }); rays(200, y, 28, 66, now, k); glory(200, y, 18, now, k); [[60, 232], [88, 246], [116, 234], [144, 250], [172, 238], [200, 252], [228, 238], [256, 250], [284, 234], [312, 246], [340, 232], [30, 248], [370, 248], [-20, 238], [420, 238]].forEach(([x, v], n) => { const q = ramp(s, 3 + (n % 5) * 0.3, 5.4 + (n % 5) * 0.3); haze(x, v, 30, 0.5 * q, '255,244,220'); soul(x, v, 7, q, '255,248,230'); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
