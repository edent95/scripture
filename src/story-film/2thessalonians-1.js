// 《帖撒罗尼迦后书》第 1 章的画面：又一封信；信和爱在患难里长大；主从天上显现的那一天。
// 光色、布景照前书（1thessalonians-1.js 的 thessProps）。审判与火只画没有轮廓的暗烟和远处的暗红，不画人、不画受苦。
// moreProps(K)：后书各章共用：stream(x, y, w) 光雨；breath(k) 一道风；host(y, now, k) 跟着来的一大群光；olive(x, y, z, k) 橄榄树，k 从小苗到大树
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, PAUL, RED, SIL, STONE, TIM, WARM, scatter, thessProps } from './1thessalonians-1.js';

const RND = (() => { const q = seeded(61); return Array.from({ length: 120 }, () => q()); })();
export const moreProps = (K) => {
  const { g, at, ell, fill, seg, haze, light, path, ink } = K;
  /** 橄榄树：粗短歪扭的树干，几蓬银绿的叶子，k 长到多大 */
  const olive = (x, y, z, k, now = 0, fruit = 0) => at(x, y, 0, () => {
    const q = z * lerp(0.16, 1, k); g.scale(q, q); const B = [[0, -40, -38, -88, 7], [2, -44, 34, -92, 7], [0, -50, -4, -112, 7], [-26, -74, -66, -84, 4], [24, -76, 64, -80, 4]];
    g.beginPath(); g.moveTo(-15, 0); g.bezierCurveTo(-7, -14, -13, -28, -6, -52); g.lineTo(8, -54); g.bezierCurveTo(4, -30, 15, -16, 17, 0); g.closePath(); fill('#4a3a30'); ink(CLAY, 1, 1.8); for (const [a, b, c, d, w] of B) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 5, b - 10, c, d); ink(CLAY, 0.95, w * 0.6); }
    for (const [cx, cy, r] of [[-58, -92, 26], [-24, -112, 30], [16, -118, 32], [52, -96, 28], [-4, -92, 26]]) for (let n = 0; n < 26; n++) { const a = n * 2.4, d = r * Math.sqrt(n / 26), X = cx + Math.cos(a) * d * 1.15, Y = cy + Math.sin(a) * d * 0.8 + Math.sin(now * 1.2 + n) * 0.7; at(X, Y, a + 0.6, () => { ell(0, 0, 6.4, 2); fill(n % 3 ? '#7f9a7c' : '#a9bfa0'); }); }
    if (fruit > 0) for (let n = 0; n < 16; n++) { ell(-66 + RND[n] * 126, -122 + RND[n + 20] * 46, 3.2, 4); fill(`rgba(255,214,130,${fruit})`); }
  });
  /** 光雨：从 y0 落到 y1 */
  const drops = (x, w, y0, y1, now, k, n = 26, c = '255,232,170') => { for (let m = 0; m < n; m++) { const t = (now * 0.42 + m * 0.618) % 1, X = x + (RND[m] - 0.5) * w; ell(X, lerp(y0, y1, t), 1.6, 3); fill(`rgba(${c},${k * Math.sin(Math.PI * t)})`); } };
  /** 跟着来的一大群光，左右铺开，不画翅膀 */
  const host = (y, now, k, n = 46) => { for (let m = 0; m < n; m++) { const e = m % 2 ? 1 : -1, d = 44 + RND[m] * 90 + (m >> 2) * 20, X = 200 + e * d, Y = y + (RND[m + 50] - 0.5) * (50 + d * 0.22) + Math.sin(now + m) * 1.2; light(X, Y, 2.4 + 2 * RND[m + 30], '255,244,214', k * (0.55 + 0.45 * RND[m + 9])); } };
  /** 横着刮过去的气，一条条长线 */
  const breath = (x0, x1, y, h, now, k) => { for (let n = 0; n < 14; n++) { const t = (now * 0.9 + n * 0.618) % 1, X = lerp(x0, x1, t), Y = y + (RND[n] - 0.5) * h, len = 60 * (x1 > x0 ? 1 : -1); g.beginPath(); g.moveTo(X, Y); g.bezierCurveTo(X + len * 0.4, Y - 5, X + len * 0.7, Y + 5, X + len, Y); ink('255,240,206', k * Math.sin(Math.PI * t), 1.7); } };
  return { olive, drops, host, breath, RND };
};

export const BEATS = [
  { at: '保罗、西拉和提摩太', set: 'write', dur: 7.5, p: {} },
  { at: '白白给的好意）和平安', set: 'arrive', dur: 7.5, p: {} },
  { at: '大大增长', set: 'tree', dur: 8, p: {} },
  { at: '彼此的爱也在增多', set: 'windows', dur: 7.5, p: {} },
  { at: '仍有忍耐和信', set: 'storm', dur: 8, p: {} },
  { at: '被算为配得上上帝的国', set: 'gate', dur: 8, p: {} },
  { at: '在上帝看来这是公义的', set: 'scale', dur: 7.5, p: {} },
  { at: '一同得到安息', set: 'rest', dur: 8, p: {} },
  { at: '在火焰中', set: 'fire', dur: 7.5, p: {} },
  { at: '永远的毁灭', set: 'away', dur: 8, p: {} },
  { at: '身上受人惊叹', set: 'shine', dur: 8, p: {} },
  { at: '我们也常常为你们祷告', set: 'pray', dur: 7.5, p: {} },
  { at: '成全一切向善的心愿', set: 'bridge', dur: 8, p: {} },
  { at: '你们也在他身上得荣耀', set: 'mirror', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FAR = scatter(20, L, R, 238, 262, 47, 30).filter(([x]) => x < -10 || x > 410);

const sets = (K0) => {
  const T = thessProps(K0), K = { ...T, ...moreProps(T) }, { g, at, ell, fill, hills, ink, jar, light, path, seg, sky, water, dawn, moon, haze, ground, scene, fade, poly, box, bowl, lamp, people, glory, rays, papyrus, inkpot, road, milestone, flow, voyage, tileHouse, stoa, room, table, soul, trio, portCity, smoke, olive, drops, host } = K;
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2), hop = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * on;
  return {
    write({ s, now }) {
      const H = 244; scene(H, 0.9, 0.3); room(200, H, 340, 190, { now, hang: false }); seg(290, 126, 344, 126, CLAY, 1, 4); lamp(318, 125, 1, now); box(52, 90, 66, 66, '#3a2a24', CLAY, 1, 1.6); for (const y of [111, 133]) seg(52, y, 118, y, CLAY, 1, 2.4); for (const [x, y] of [[64, 104], [80, 104], [72, 126], [98, 126], [66, 149], [88, 149]]) { ell(x, y, 6, 6); fill('#c9b48e'); ink(FAIR, 1, 1); ell(x, y, 2.4, 2.4); ink(CLAY, 1, 1); } // 又铺开一张新的纸草，三个人围着，一行行写满
      papyrus(204, 164, 190, 78, { open: ramp(s, 0, 1), write: cl((s - 0.6) / 6), pen: ramp(s, 0.4, 0.8) }); table(204, 210, 210, 34); inkpot(292, 208, 0.9); trio(204, 226, now, { gap: 40, r: 8.6 });
    },
    arrive({ s, now }) {
      const d = ramp(s, 0.6, 6.4); sky(1 - 0.35 * d); dawn(0.5 * d); hills(176, L, R, 0.8); g.fillStyle = '#111a33'; g.fillRect(L, 172, 260, 40); g.fillRect(360, 172, R - 360, 40); haze(200, 20, 240, 0.8 * d); portCity(216, 200, 1, 0.1 + 0.9 * d); water(1, 7, 0.03, 192); voyage(lerp(-20, 74, ramp(s, 0, 5)), 236, 0.8, now, 1 - 0.5 * d); drops(216, 330, 10, 176, now, d, 30); [[150, 184], [180, 186], [226, 185], [254, 186], [282, 184]].forEach(([x, y], n) => soul(x, y, 4.8, ramp(s, 2 + n * 0.6, 4 + n * 0.6))); // 信的船靠近港城，光像细雨落在整座城上
    },
    tree({ s, now }) {
      const H = 232, k = cl(s / 7); scene(H, 1, 0.6); haze(200, 140, 190, 0.7 * k); olive(200, H + 4, 1.5, ease(k), now, ramp(s, 5.4, 7)); seg(158, H + 5, 242, H + 5, CLAY, 0.8, 2); [[70, 236], [104, 250], [138, 240], [262, 240], [298, 250], [332, 236]].forEach(([x, y], n) => soul(x, y, 7, ramp(s, 1 + n * 0.5, 3.4 + n * 0.5))); far(now); // 一棵小小的苗，长成一棵挂果的大橄榄树
    },
    windows({ s, now }) {
      const H = 220, k = ramp(s, 0.4, 5); scene(H, 1, 0.5); const X = [-150, -46, 58, 162, 266, 370, 474, 578]; X.forEach((x, n) => tileHouse(x, H, 92, [68, 82, 74, 92, 78, 88, 70, 80][n], cl(k * 1.6 - Math.abs(n - 3.4) * 0.16))); for (let n = 0; n < 7; n++) { const a = X[n], b = X[n + 1], q = ramp(s, 0.8 + Math.abs(n - 3) * 0.7, 2.4 + Math.abs(n - 3) * 0.7); for (const e of [-1, 1]) flow((t) => { const u = e > 0 ? t : 1 - t; return [lerp(a, b, u), 238 + e * 10 * Math.sin(Math.PI * u)]; }, now, { n: 9, k: q, sp: 0.3, ph: n * 0.13 + e, r: 2.4 }); } X.forEach((x, n) => soul(x, 238, 7.4, ramp(s, 0.6 + Math.abs(n - 3.4) * 0.6, 2.6 + Math.abs(n - 3.4) * 0.6))); // 一家通到一家，来来去去的光越来越密
    },
    storm({ s, now }) {
      const H = 232, w = ramp(s, 0, 1.6); scene(H, 0.4, 0.3); K.clouds(1); for (let n = 0; n < 70; n++) { const t = (now * 1.5 + n * 0.618) % 1, x = lerp(R, L, (n * 0.37 + now * 0.5) % 1), y = lerp(-40, 250, t); seg(x, y, x - 13, y + 11, PALE, 0.5 * w, 1.1); } for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n * 0.618) % 1; at(lerp(460, -60, t), 120 + n * 26 + Math.sin(t * 9) * 10, t * 9, () => { ell(0, 0, 7, 2.4); fill('rgba(150,170,140,0.85)'); }); } // 风雨打着这间屋；旁边的树弯下去，屋里的灯一直不灭，外面路过的人停下来看
      for (const [x, z] of [[14, 1], [384, 0.9]]) at(x, H + 2, -0.16 * w - 0.05 * Math.sin(now * 3 + x), () => olive(0, 0, z * 0.62, 1, now * 5)); room(200, H, 190, 140, { now, hang: true }); haze(200, 180, lerp(90, 170, ramp(s, 2, 6)), 0.8, '250,196,110'); [[134, 214], [160, 222], [186, 212], [212, 222], [238, 212], [264, 222]].forEach(([x, y], n) => soul(x, y + Math.sin(now * 2 + n), 7, 0.3 + 0.7 * ramp(s, 1.6 + n * 0.3, 4 + n * 0.3))); const p = ramp(s, 2.4, 6); [[54, 0], [30, 1], [6, 2]].forEach(([x, n]) => soul(lerp(x - 90, x, p), 252 - hop(now + n, p < 1 ? 1 : 0), 6.4, 0.6 * p)); 
    },
    gate({ s, now }) {
      sky(0.9); hills(170, L, R, 0.6); ground(172, 0.4); const f = (t) => [lerp(30, 292, t) + Math.sin(t * 7) * 14, lerp(268, 178, t)], k = cl(s / 7); road(f, (t) => lerp(19, 9, t), { n: 24 }); const o = ramp(s, 1.6, 5); haze(300, 120, 170, 0.4 + 0.6 * o); K.arch(300, 180, 78, 112); fade(o, () => { g.save(); g.beginPath(); g.arc(300, 138, 21, Math.PI, 0); g.lineTo(321, 179); g.lineTo(279, 179); g.closePath(); g.clip(); haze(300, 158, 44, 1); haze(300, 158, 40, 1, '255,240,200'); g.restore(); }); drops(300, 34, 118, 178, now, o, 10); // 一条满是荆棘的上坡路，尽头的城门亮着，为他们开着
      for (let n = 0; n < 9; n++) { const t = 0.04 + n * 0.1, [x, y] = f(t), e = n % 2 ? 1 : -1, z = lerp(1.2, 0.5, t), X = x + e * 34 * z; for (let m = 0; m < 3; m++) { const w = (30 - m * 5) * z, h = (15 - m * 4) * z, o = (K.RND[n * 3 + m] - 0.5) * 20 * z, P = []; for (let q = 0; q <= 10; q++) P.push([X - w + o + (q / 10) * w * 2, y + 7 - Math.abs(Math.sin((q / 10) * Math.PI * (1.4 + m * 0.7) + m)) * h]); path(P); ink(m % 2 ? '150,120,90' : CLAY, 0.8, 1.2); for (let q = 1; q < 10; q++) seg(P[q][0], P[q][1], P[q][0] + (q % 2 ? 2.4 : -2.4) * z, P[q][1] - 3.6 * z, CLAY, 0.85, 0.8); } } [0, 0.08, 0.16, 0.24, 0.32].forEach((d, n) => { const t = cl(lerp(0.34, 1.2, k) - d), [x, y] = f(Math.min(t, 0.97)); soul(x, y - 9 - hop(now + n, t < 0.97 ? 1 : 0), lerp(7.6, 5.4, t), k); });
    },
    scale({ s, now }) {
      const H = 240, k = ease(cl((s - 1) / 4.6)); scene(H, 0.9, 0.4); haze(200, 60, 170, 0.8 * k); rays(200, 40, 16, 36, now, k); light(200, 40, 11, GOLD, 0.3 + 0.7 * k); const a = lerp(0.3, -0.12, k), px = 200, py = 92; box(192, 92, 16, 140, '#5a4030', CLAY, 1, 1.5); poly([[160, H], [172, 228], [228, 228], [240, H]], STONE, LAMP, 1, 1.5); at(px, py, a, () => { box(-112, -4, 224, 8, '#8a5a34', FAIR, 1, 1.4); }); // 一架歪着的天平：重石头压着的那头，慢慢被扳正
      for (const e of [-1, 1]) { const x = px + Math.cos(a) * 106 * e, y = py + Math.sin(a) * 106 * e, Y = y + 70; for (const d of [-34, 34]) seg(x, y, x + d, Y, FAIR, 0.9, 1.2); g.beginPath(); g.moveTo(x - 38, Y); g.quadraticCurveTo(x, Y + 22, x + 38, Y); g.closePath(); fill('#8a5a34'); ink(FAIR, 1, 1.5); if (e > 0) { for (const [u, v, q] of [[-15, 4, 1], [13, 5, 1.05], [-1, -9, 0.95]]) poly([[x + u - 15 * q, Y + v], [x + u - 14 * q, Y + v - 9 * q], [x + u - 5 * q, Y + v - 15 * q], [x + u + 7 * q, Y + v - 14 * q], [x + u + 15 * q, Y + v - 6 * q], [x + u + 13 * q, Y + v]], '#3a3f52', PALE, 0.95, 1.2); } else { haze(x, Y - 6, 60, 0.8 * k); for (const [u, v] of [[-20, -4], [-7, -8], [7, -4], [20, -8]]) soul(x + u, Y + v, 6, k); } }
      far(now);
    },
    rest({ s, now }) {
      const H = 226, d = ramp(s, 1.4, 6); scene(H, 1 - 0.4 * d, 0.6); dawn(0.4 * d); haze(200, 0, 290, d); const y = lerp(-60, 40, d); rays(200, y, 26, 54, now, d); glory(200, y, 18, now, d); host(y + 8, now, d); olive(58, H + 4, 0.9, 1, now); for (const [x, q, n] of [[120, 1, 0], [168, 1.6, 1], [216, 2.2, 2], [264, 2.8, 3], [304, 3.4, 4]]) { const u = ramp(s, q, q + 1); const X = lerp(x + 24, x, ramp(s, 0, q)); const bx = lerp(X, 344 + (n % 3) * 22, u), by = lerp(H - 1, H + 14 - (n > 2 ? 17 : 0), u) - Math.sin(Math.PI * u) * 30; soul(X, H + 10, 7.6, ramp(s, q + 0.6, q + 2)); at(bx, by, 0, () => { box(-10, -13, 20, 13, '#5a4030', CLAY, 1, 1.3); seg(0, -13, 0, 0, FAIR, 0.8, 1.2); seg(-10, -7, 10, -7, FAIR, 0.8, 1.2); }); } // 天开了，他和一大群光一起显现；走累的人把背上的重担一个个放下来
    },
    fire({ s, now }) {
      const k = ramp(s, 0.2, 4.8); sky(0.5); hills(206, L, R, 0.5); ground(208, 0.4); haze(200, 18, 290, 1); for (let n = 0; n < 26; n++) { const x = L + 10 + n * 40, h = lerp(8, 66, k) * (0.6 + 0.6 * K.RND[n]), y = 206 - h * 0.5 + Math.sin(now * 1.7 + n) * 4; haze(x, y, h * 1.5 + 14, 0.75 * k, n % 3 ? '168,62,36' : '226,120,56'); haze(x + 14, y + h * 0.3, h * 0.8 + 8, 0.7 * k, '255,186,96'); } for (let n = 0; n < 60; n++) { const t = (now * 0.3 + n * 0.618) % 1; ell(L + K.RND[n] * (R - L), lerp(200, 60, t), 1.5, 1.5); fill(`rgba(255,196,120,${k * (1 - t)})`); } rays(200, 40, 28, 58, now, 1); glory(200, 40, 19, now, 1); host(48, now, 1); people(scatter(26, L, R, 236, 262, 71, 24), now, lerp(0.9, 0.35, k), 4.6); // 他四周是火焰；火沿着地平线亮起来，地上那些光暗了
    },
    away({ s, now }) {
      const k = cl(s / 7); sky(0.3); hills(200, L, R, 0.3); ground(202, 0.3); haze(356, 60, lerp(250, 150, k), 1); rays(362, 52, 24, 48, now, 1); glory(362, 52, 17, now, 1); for (let n = 0; n < 7; n++) haze(lerp(-260, 20, k) + n * 12 - n * 40, 210 - n * 18, 150, 0.95, '3,4,10'); for (let n = 0; n < 12; n++) { const x = 200 - 13 * n + (n % 2) * 8, y = 214 + (n * 17) % 44, X = lerp(x + 60, x - 90 - n * 7, k); light(X, y, 6.2, '150,164,206', lerp(0.95, 0, cl(k * 1.3 - (11 - n) * 0.02))); ell(X, y, 6, 6); ink(PALE, 0.35 * k, 1.1); } for (let n = 0; n < 5; n++) haze(lerp(-200, 70, k) - n * 60, 236, 90, 0.75 * k, '3,4,10'); // 那些光离金光越来越远，走进黑暗里，一点点看不见了
    },
    shine({ s, now }) {
      const d = ramp(s, 0.2, 3), H = 206; sky(0.8); dawn(0.35 * d); hills(H, L, R, 0.7); ground(H, 0.5); haze(200, 40, 280, 0.5 + 0.5 * d); rays(200, 44, 30, 62, now); glory(200, 44, 20, now); scatter(34, L + 10, R - 10, 218, 268, 91, 27).forEach(([x, y], n) => { const q = ramp(s, 0.8 + Math.abs(x - 200) / 110, 2.2 + Math.abs(x - 200) / 110); if (q > 0) { haze(x, y, 46, 0.45 * q); const w = 10 + 4 * Math.sin(now * 1.6 + n); seg(x - w, y + 12, x + w, y + 12, GOLD, 0.8 * q, 1.5); seg(x - w * 0.5, y + 16, x + w * 0.5, y + 16, GOLD, 0.6 * q, 1.3); } soul(x, y, 6.6, q); if (n % 4 === 0) flow((t) => [lerp(200, x, t), lerp(60, y - 8, t)], now, { n: 6, k: d, sp: 0.34, ph: n * 0.1, r: 1.8 }); }); // 他一来，光照到谁身上，谁就跟着亮起来，像一地的镜子
    },
    pray({ s, now }) {
      sky(1); moon(60, 34, 0.7, 0); hills(200, L, R, 0.7); ground(202, 0.4); const k = ramp(s, 0.2, 4), d = ramp(s, 3, 6); room(82, 240, 150, 116, { now, hang: true }); trio(82, 218, now, { gap: 24, r: 9 }); portCity(306, 208, 0.56, 0.15 + 0.85 * d); haze(306, 176, 110, 0.8 * d); K.trail((t) => [lerp(92, 306, t), lerp(196, 168, t) - Math.sin(Math.PI * t) * 150], now, k, { w: 2.2, n: 12 }); [[262, 216], [284, 222], [306, 216], [330, 222], [350, 216]].forEach(([x, y], n) => soul(x, y, 5.4, ramp(s, 3.4 + n * 0.3, 5 + n * 0.3))); // 夜里三个人祷告，一道光越过山，落在那座城
    },
    bridge({ s, now }) {
      const H = 190, k = cl(s / 5.4); sky(1); hills(H - 6, L, R, 0.7); haze(200, 110, 190, 0.7 * k); g.fillStyle = '#132446'; g.fillRect(90, H + 26, 220, 200); for (let r = 0; r < 6; r++) { const P = []; for (let x = 90; x <= 310; x += 8) P.push([x, H + 38 + r * 12 + Math.sin(x * 0.08 - now * 2 + r * 2) * 2.4]); path(P); ink(LAMP, 0.4, 1); } poly([[L, H], [86, H], [98, 230], [92, 340], [L, 340]], '#1a2342', LAMP, 0.8, 1.4); poly([[R, H], [314, H], [302, 230], [308, 340], [R, 340]], '#1a2342', LAMP, 0.8, 1.4); // 桥只砌了两头；石头一块块补上来，最后一块落进拱顶，人走过去
      const N = 15; for (let n = 0; n < N; n++) { const m = Math.min(n, N - 1 - n), q = m < 2 ? 1 : ramp(k * 7.6, m - 2, m - 1), a0 = Math.PI * (1 + n / N), a1 = Math.PI * (1 + (n + 1) / N); if (q <= 0) continue; const dy = -(1 - q) * 34; const pt = (a, r) => [200 + Math.cos(a) * r * 1.02, H + 46 + Math.sin(a) * r * 0.42 + dy]; poly([pt(a0, 104), pt(a1, 104), pt(a1, 134), pt(a0, 134)], n % 2 ? STONE : '#3a4670', q < 1 ? GOLD : LAMP, 1, 1.4); } const p = ramp(s, 5, 7.6); for (let n = 0; n < 5; n++) { const x = lerp(40, 236, p) - n * 21 + 30, y = x < 72 || x > 328 ? H - 9 : H + 46 - Math.sqrt(Math.max(0, 1 - ((x - 200) / 137) ** 2)) * 56 - 9; soul(x, y - hop(now + n, p > 0 && p < 1 ? 1 : 0), 7, p); } for (const x of [336, 360]) soul(x, H - 9, 7, 0.6); drops(200, 200, 0, 140, now, 0.8 * (1 - ramp(s, 5, 6)), 20);
    },
    mirror({ s, now }) {
      const k = ramp(s, 0.4, 5.4); sky(1 - 0.4 * k); dawn(0.5 * k); hills(168, L, R, 0.8); g.fillStyle = '#111a33'; g.fillRect(L, 164, R - L, 60); haze(200, 64, 230, 0.4 + 0.6 * k); rays(200, 62, 26, 54, now); glory(200, 62, 18, now); for (let n = 0; n < 11; n++) { const x = 40 + n * 32, y = 184 + Math.abs(n - 5) * 1.6; soul(x, y, 7, ramp(s, 0.4 + n * 0.2, 2 + n * 0.2)); flow((t) => [lerp(200, x, t), lerp(76, y - 9, t)], now, { n: 4, k: ramp(s, 0.6, 2), sp: 0.3, ph: n * 0.17, r: 1.7 }); flow((t) => [lerp(x, 200 + (x - 200) * 0.3, t), lerp(y - 9, 78, t)], now, { n: 4, k: ramp(s, 3, 5), sp: 0.3, ph: n * 0.23, r: 1.7, c: WARM }); } seg(L, 196, R, 196, LAMP, 0.6, 1.2); water(1, 7, 0.02, 200); for (let n = 0; n < 13; n++) { const w = (6 + n * 3.4) * (0.6 + 0.4 * Math.sin(now * 1.6 + n * 1.9)); seg(200 - w, 206 + n * 6, 200 + w, 206 + n * 6, GOLD, k * (0.95 - n * 0.05), 1.7); } for (let n = 0; n < 11; n++) for (let m = 0; m < 4; m++) { const w = (3 + m * 1.6) * (0.6 + 0.4 * Math.sin(now * 2 + n + m)); seg(40 + n * 32 - w, 204 + m * 6, 40 + n * 32 + w, 204 + m * 6, WARM, k * (0.7 - m * 0.13), 1.4); } // 天上的光照着岸边的人，人的光又回到他那里，水面上连成一片
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
