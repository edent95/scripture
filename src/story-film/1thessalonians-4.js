// 《帖撒罗尼迦前书》第 4 章的画面：怎样过日子；睡了的人；号声响起，灭了的圈先亮起来，再和活着的人一同升到云里。
// 光色与布景照第 1–3 章。死 = 光熄成空圈，留在地里的小石龛，旁边一块叠好的布；复活 = 那一圈再亮起来。不画人，不画骸骨。
// earth({ wake, rise, live, lit })：第 13–17 节共用的那块地：地面以下是石龛（RINGS），地面上是活着的人（LIVING）。wake(n) 圈亮了多少，rise(n) 升了多少，live(n) 活着的人升了多少
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, PAUL, RED, STONE, TOWN, WARM, scatter, thessProps } from './1thessalonians-1.js';
import { tentWork } from './1thessalonians-2.js';

export const BEATS = [
  { at: '你们既然从我们这里领受了', set: 'further', dur: 7.5, p: {} },
  { at: '要你们远离淫乱', set: 'leave', dur: 7.5, p: {} },
  { at: '管住自己的身体', set: 'vessel', dur: 8, p: {} },
  { at: '越过界限', set: 'line', dur: 8, p: {} },
  { at: '不是要我们污秽', set: 'wash', dur: 7.5, p: {} },
  { at: '拒绝的不是人', set: 'refuse', dur: 7.5, p: {} },
  { at: '用不着写信给你们', set: 'pen', dur: 7.5, p: {} },
  { at: '你们对全马其顿', set: 'region', dur: 8, p: {} },
  { at: '亲手做工', set: 'work', dur: 8, p: {} },
  { at: '也不缺什么', set: 'door', dur: 7.5, p: {} },
  { at: '免得你们忧伤', set: 'asleep', dur: 7.5, p: {} },
  { at: '我们既然信耶稣死了', set: 'first', dur: 8, p: {} },
  { at: '绝不会比那些睡了的人先一步', set: 'order', dur: 7.5, p: {} },
  { at: '有上帝的号筒', set: 'horn', dur: 8, p: {} },
  { at: '里死了的人要先复活', set: 'rise', dur: 8, p: {} },
  { at: '一同被提到云里', set: 'clouds', dur: 8, p: {} },
  { at: '永远和主在一起', set: 'ever', dur: 8, p: {} },
  { at: '用这些话彼此安慰', set: 'comfort', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const FAR = scatter(20, L, R, 238, 262, 47, 30).filter(([x]) => x < -10 || x > 410);
const RINGS = [[66, 222], [148, 230], [230, 218], [312, 228], [-16, 226], [-98, 220], [394, 222], [476, 230], [558, 220], [-180, 230]];
const LIVING = [[22, 1, 0], [58, 5, -17], [104, 2, -1], [136, 6, -20], [188, 3, 0], [222, 4, -15], [268, 5, -2], [300, 1, -21], [350, 6, 0], [386, 7, -16], [-56, 2, 0], [-20, 6, -18], [-140, 4, -2], [432, 3, 0], [466, 1, -19], [516, 5, 0]];
const VAULT = (() => { const q = seeded(91); return Array.from({ length: 26 }, () => q()); })();

const sets = (K0) => {
  const T = thessProps(K0), K = { ...T, ...tentWork(T) }, { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, haze, ground, scene, fade, paul, poly, box, bowl, loaf, lamp, people, glory, rays, sack, papyrus, inkpot, road, milestone, flow, tileHouse, stoa, room, table, soul, trio, smoke, coast, door, goat, needleKit } = K;
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2), hop = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * on, HY = 160;
  /** 一长条云，底边毛毛的，(x, y) 中心 */
  const bank = (x, y, w, now, a = 1, c = '206,214,240') => fade(a, () => { for (let n = 0; n < 13; n++) { const u = n / 12, r = (0.42 + 0.58 * Math.sin(Math.PI * u)) * w * 0.17 * (0.8 + 0.4 * VAULT[n]); haze(x - w / 2 + u * w + Math.sin(now * 0.3 + n) * 3, y + (VAULT[n + 9] - 0.5) * 12, r * 1.5, 0.75, c); } });
  /** 地面以下的石龛与灭了的圈，地面上活着的人 */
  const earth = (now, { wake = () => 0, rise = () => 0, live = () => 0, warm = 0, to = (n) => [40 + ((n * 137) % 330), 70], ly = 0 } = {}) => {
    g.fillStyle = '#1a1826'; g.fillRect(L, HY, R - L, 500); seg(L, HY, R, HY, CLAY, 0.8, 1.7); for (let r = 0; r < 5; r++) { g.beginPath(); for (let n = 0; n < 40; n++) { const x = L + n * 32 + VAULT[(n * 3 + r) % 26] * 20, y = HY + 12 + r * 21 + VAULT[(n + r * 5) % 26] * 8; g.moveTo(x, y); g.lineTo(x + 5, y + 2); g.lineTo(x + 9, y); } ink(CLAY, 0.28, 1); } for (let n = 0; n < 60; n++) { const x = L + n * 21 + VAULT[n % 26] * 12; seg(x, HY, x + 2, HY - 5 - VAULT[(n + 4) % 26] * 5, '150,196,128', 0.6, 1); }
    RINGS.forEach(([x, y], n) => { const w = wake(n), u = rise(n); poly([[x - 21, HY - 1], [x - 20, HY + 26], [x - 22, y - 10], [x - 20, y + 15], [x + 21, y + 15], [x + 20, y - 14], [x + 22, HY + 22], [x + 21, HY - 1]], '#080a14', PALE, 0.7, 1.3); if (w > 0) haze(x, y, 46, 0.75 * w * (1 - 0.5 * u)); poly([[x - 1, y + 13], [x, y + 8], [x + 17, y + 9], [x + 18, y + 13]], '#6e6472', FAIR, 0.55, 0.8); { const o = cl(u / 0.13) * 34, X = x + o; poly([[X - 25, HY + 1], [X - 26, HY - 4], [X - 20, HY - 7], [X + 21, HY - 8], [X + 26, HY - 4], [X + 25, HY + 1]], '#3a4670', LAMP, 1, 1.3); seg(X - 12, HY - 4, X + 4, HY - 3.4, LAMP, 0.4, 0.9); } if (u < 1) ring(x - 7, y - 4, 7, PALE, 0.95 * (1 - w * 1.5), 1.7); });
    RINGS.forEach(([x, y], n) => { const w = wake(n), u = rise(n); if (w <= 0) return; const [tx, ty] = to(n), X = lerp(x - 7, tx, ease(cl(u * 1.15 - 0.15))), Y = lerp(y - 4, ty, u); if (u > 0.2 && u < 1) for (let m = 1; m < 7; m++) { ell(X, Y + m * 7, 2 - m * 0.25, 2 - m * 0.25); fill(`rgba(255,226,158,${0.75 - m * 0.1})`); } haze(X, Y, 28, 0.6 * w); light(X, Y, 6.8, GOLD, w); });
    LIVING.forEach(([x, t, dy], n) => { const u = live(n), [tx, ty] = to(n + 14); soul(lerp(x, tx, ease(cl(u * 1.15 - 0.15))), lerp(HY - 13 + dy + ly + Math.sin(now + t) * 0.6, ty, u), dy < -9 ? 5.6 : 6.8, warm); });
  };
  return {
    further({ s, now }) {
      sky(1); hills(196, L, R, 0.8); poly([[L, 330], [L, 250], [60, 240], [160, 212], [230, 168], [290, 122], [336, 94], [420, 100], [R, 150], [R, 330]], '#18233f', PALE, 0.7, 1.3); const f = (t) => [lerp(-40, 366, t) + Math.sin(t * 8) * 14, lerp(262, 92, t * 0.35 + 0.65 * ease(t))]; road(f, (t) => lerp(16, 6, t), { n: 26 }); [[74, 230, 30], [182, 178, 26], [262, 124, 20]].forEach(([x, y, h]) => milestone(x, y, h)); haze(338, 58, 150, 0.8); rays(338, 60, 18, 34, now, 0.7); light(338, 60, 11, GOLD, 1); // 已经在路上了，再往前走，一座里程石又一座里程石
      const k = cl(s / 7); [0, 0.05, 0.1, 0.15, 0.2, 0.25].forEach((d, n) => { const t = lerp(0.34, 0.86, k) - d, [x, y] = f(t); soul(x, y - 9 - hop(now + n, k < 1 ? 1 : 0), lerp(7.2, 5.4, t), cl(k * 1.3)); }); trio(38, 238, now, { gap: 17, r: 7.6 });
    },
    leave({ s, now }) {
      const H = 224; scene(H, 0.7, 0.3); const k = cl((s - 0.6) / 6); tileHouse(-60, H, 90, 62, 0.1); box(22, 100, 116, H - 98, '#1c2849', PALE, 0.9, 1.4); poly([[12, 102], [28, 80], [132, 80], [148, 102]], '#5e382c', CLAY, 0.95, 1.4); haze(80, 190, 100, 0.8, RED); box(56, 140, 48, H - 140, 'rgba(150,44,46,0.9)', CLAY, 1, 1.5); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(60 + n * 8, 141); g.quadraticCurveTo(60 + n * 6, 180, 58 + n * 4 + Math.sin(now + n) * 1.5, 220); ink('240,130,110', 0.8, 1.4); } tileHouse(320, H, 116, 90, 0.4 + 0.6 * k); haze(306, 196, 110, 0.7 * k); // 从挂着红帘子的门口走开，走到亮着灯的家里
      [[96, 236, 276], [70, 246, 302], [118, 248, 330]].forEach(([x, y, u], n) => { const q = ramp(s, 0.6 + n * 0.5, 5.4 + n * 0.5), X = lerp(x, u, q); K.feet(x, X - 9, y + 8, 1, 0.5); soul(X, y - hop(now + n, q > 0 && q < 1 ? 1 : 0), 7, q); }); far(now);
    },
    vessel({ s, now }) {
      const H = 236; scene(H, 0.8, 0.3); box(-420, 206, 1240, 10, '#5a4030', CLAY, 1, 1.4); for (const x of [-20, 120, 280, 420]) box(x - 5, 216, 10, 34, '#4a3428', CLAY, 0.9, 1.1); // 三只擦亮的罐子，各人看好自己的一只；最右边那只裂了，里面的火往外漏
      [70, 158, 246].forEach((x, n) => { const q = ramp(s, 0.4 + n * 1.3, 2.4 + n * 1.3); K.openJar(x, 206, 98, 0.25 + 0.75 * q, now, n); if (q > 0 && q < 1) { const a = q * TAU; light(x + Math.cos(a) * 34, 158 + Math.sin(a) * 30, 6.8, LAMP, 1); } else soul(x + 6, 226, 6.8, q); }); const x = 340, k = ramp(s, 3, 6.4); haze(x, 180, 90, 0.6 * k, RED); jar(x, 206, 98, 0.7); path([[x - 6, 124], [x + 4, 142], [x - 7, 156], [x + 6, 172], [x - 2, 186]]); ink('240,110,80', 0.4 + 0.6 * k, 2.6); path([[x + 4, 142], [x + 18, 150], [x + 22, 160]]); ink('240,110,80', k, 2); for (let n = 0; n < 12; n++) { const t = (now * 0.4 + n / 12) % 1; ell(x + 4 + Math.sin(n * 2.3) * 12 + t * 10, 172 + t * 60, 2.4, 2.4); fill(`rgba(236,104,76,${k * (1 - t)})`); } light(x + 30, 228, 6.6, LAMP, 0.6);
    },
    line({ s, now }) {
      const H = 210; scene(H, 0.8, 0.4); tileHouse(66, H, 118, 86, 0.9); tileHouse(334, H, 118, 86, 0.9); for (let q = 0; q < 4; q++) for (let n = 0; n < 2; n++) { const y = 254 - q * 15, a = 170 + q * 5, b = 230 - q * 5, m = q % 2 ? 188 : 210, x = n ? m : a, w = (n ? b : m) - x; poly([[x + 1, y], [x, y - 6], [x + 5, y - 14 + n * 2], [x + w * 0.6, y - 15], [x + w - 3, y - 12], [x + w - 1, y - 3], [x + w - 4, y]], (q + n) % 3 ? STONE : '#3a4670', LAMP, 0.95, 1.2); } const a = ramp(s, 0.4, 2), b = ramp(s, 4, 6), k = ramp(s, 2.4, 3.8); // 两家之间一道矮石墙；有一个刚要翻过去，上面的光照下来，他退回自己这边
      haze(200, -20, 200, 0.8 * k); rays(200, 6, 14, 30, now, k); light(200, 6, 10, GOLD, k); flow((t) => [200, lerp(14, 194, t)], now, { n: 9, k, sp: 0.35, r: 2 }); light(lerp(lerp(116, 178, a), 100, b), lerp(lerp(238, 206, a), 238, b) - hop(now, a > 0 && a < 1 ? 1 : 0), 7.4, s < 4 ? '244,150,120' : LAMP, 1); [[290, 236], [320, 244], [350, 234]].forEach(([x, y], n) => soul(x, y, 6.8, 0.8)); soul(66, 244, 6.6, 0.8);
    },
    wash({ s, now }) {
      sky(1); hills(176, L, R, 0.7); ground(178, 0.4); const k = ramp(s, 0.8, 6); poly([[L, 330], [L, 214], [40, 210], [140, 222], [260, 212], [360, 222], [R, 212], [R, 330]], '#16325a', LAMP, 0.7, 1.3); for (let r = 0; r < 7; r++) { const P = []; for (let x = L; x <= R; x += 9) P.push([x, 226 + r * 11 + Math.sin(x * 0.05 - now * 1.4 + r * 2) * 2.6]); path(P); ink(LAMP, 0.38 - r * 0.035, 1); } // 沾满泥的布浸进河水，泥一团团漂走，布白了
      haze(200, 200, 150, 0.7 * k, '255,248,230'); const C = `rgb(${Math.round(lerp(172, 240, k))},${Math.round(lerp(156, 236, k))},${Math.round(lerp(134, 222, k))})`; g.beginPath(); for (let n = 0; n <= 20; n++) g.lineTo(96 + n * 10.4, 194 + Math.sin(n * 0.6 - now * 1.2) * 4); for (let n = 20; n >= 0; n--) g.lineTo(92 + n * 11.2, 240 + Math.sin(n * 0.7 - now * 1.2 + 1) * 5); g.closePath(); fill(C); ink(FAIR, 1, 1.6); for (const y of [204, 230]) { const P = []; for (let n = 0; n <= 20; n++) P.push([96 + n * 10.6, y + Math.sin(n * 0.65 - now * 1.2) * 4]); path(P); ink('122,86,150', 0.6 + 0.4 * k, 2); } for (let n = 0; n < 9; n++) { const q = 1 - ramp(s, 1 + n * 0.45, 2.8 + n * 0.45), x = 112 + n * 21; haze(x + (1 - q) * 150, 214 + (n % 3) * 8, 21, 1.25 * q, '58,36,22'); } K.rock(40, 222, 66, 30); K.rock(362, 226, 74, 34); [[42, 178], [66, 184], [350, 182]].forEach(([x, y]) => soul(x, y, 7, k));
    },
    refuse({ s, now }) {
      const H = 228; scene(H, 0.6, 0.4); const c = ramp(s, 1, 3), k = ramp(s, 2.6, 6); box(18, 98, 128, H - 96, '#1c2849', PALE, 0.9, 1.4); poly([[6, 100], [24, 76], [140, 76], [158, 100]], '#5e382c', CLAY, 0.95, 1.4); door(86, H, 50, 100, { open: 1 - c, glow: 0.5 * (1 - c) }); // 门对着送信的人关上了；站在他身后的是金光，另一边的人都接了那一点火
      haze(230, 120, 190, 0.5 + 0.4 * k); rays(232, 116, 24, 46, now, 0.4 + 0.6 * k); glory(232, 116, 16, now, 0.6 + 0.4 * k); light(184, 214, 8, WARM, 1); K.letter(166, 236, 30, 0.1, 1); [[262, 240], [288, 226], [312, 244], [338, 228], [364, 242], [390, 228]].forEach(([x, y], n) => { const q = cl((s - 2.4 - n * 0.4) / 1.4), X = lerp(236, x, ease(q)), Y = lerp(124, y - 13, ease(q)); if (q > 0) K.flame(X, Y + 4, 14, 4, now * 5 + n, '255,206,110', 0.95); soul(x, y, 6.6, q >= 1 ? 1 : 0); }); far(now, 0.4);
    },
    pen({ s, now }) {
      const H = 242; scene(H, 0.9, 0.3); room(200, H, 344, 186, { now }); const k = ramp(s, 1.6, 6); fade(1, () => { papyrus(92, 186, 96, 46, { write: 0.2, cols: 2 }); table(92, 212, 108, 30); inkpot(138, 210, 0.7); at(66, 209, 0.06, () => seg(0, 0, 34, 0, CLAY, 1, 2.4)); }); haze(268, 200, 130, 0.65 * k); // 信上这一段空着，笔放下了；他们自己已经在分饼、递水
      table(268, 214, 132, 28); [[232, 211], [262, 211], [292, 211]].forEach(([x, y], n) => { const q = ramp(s, 1 + n * 0.7, 2.6 + n * 0.7), e = [-22, 0, 24][n]; loaf(x - 7 + (e < 0 ? e * q : 0), y - Math.sin(Math.PI * q) * 12 + (e < 0 ? 16 * q : 0), 1.05); loaf(x + 7 + (e > 0 ? e * q : 0), y - Math.sin(Math.PI * q) * 12 + (e > 0 ? 16 * q : 0), 1.05); }); const P = [[196, 206], [208, 230], [240, 192], [270, 188], [300, 192], [334, 206], [324, 230]]; P.forEach(([x, y], n) => { soul(x, y, 6.8, ramp(s, 1.4 + n * 0.3, 3 + n * 0.3)); const [u, v] = P[(n + 1) % 7]; flow((t) => [lerp(x, u, t), lerp(y, v, t) - Math.sin(Math.PI * t) * 11], now, { n: 3, k, sp: 0.45, ph: n * 0.2, r: 1.7 }); });
    },
    region({ s, now }) {
      const T0 = TOWN, z = 1.9, cx = 212, cy = 68; at(200, 150, 0, () => { g.scale(z, z); g.translate(-cx, -cy); coast(); const A = T0.thess, N = ['phil', 'amph', 'berea', 'pella', 'west', 'lar']; N.forEach((m, n) => { const [x, y] = T0[m], q = ramp(s, 0.5 + n * 0.8, 2.4 + n * 0.8), f = (t) => [lerp(A[0], x, t), lerp(A[1], y - 2, t) - Math.sin(Math.PI * t) * 9], P = []; for (let i = 0; i <= 16; i++) if (i / 16 <= q) P.push(f(i / 16)); if (P.length > 1) { path(P); ink(GOLD, 0.95, 1.2); } haze(x, y, 22, 0.8 * ramp(q, 0.8, 1)); tileHouse(x - 5, y + 2, 11, 8, q); tileHouse(x + 6, y + 4, 12, 9, q); if (q > 0.02 && q < 1) { const [u, v] = f(q); sack(u, v + 2, 0.2); light(u + 5, v - 2, 2.6, WARM, 1); } else if (q >= 1) flow(f, now, { n: 4, sp: 0.2, ph: n * 0.2, r: 1.1 }); }); haze(...A, 40, 0.9); for (const [x, y, w] of [[-13, 2, 15], [12, 1, 15], [0, 7, 19]]) tileHouse(A[0] + x, A[1] + y, w, w * 0.75, 1); }); // 从港城往马其顿每一座城，都有人背着东西送过去
    },
    work({ s, now }) {
      const H = 236; scene(H, 0.9, 0.3); const Q = [ramp(s, 0, 1.4), ramp(s, 1.6, 3), ramp(s, 3.4, 4.8)]; [66, 200, 334].forEach((x, n) => { fade(0.45 + 0.55 * Q[n], () => { room(x, H, 118, 138, { now: now + n, lit: 0.2 + 0.8 * Q[n], hang: false }); lamp(x + 34, 136, 0.7, now + n, Q[n]); seg(x + 16, 137, x + 50, 137, CLAY, 1, 3); }); }); // 三间铺子，各做各的：拉坯、编篮子、缝布，手里的活一点点成形
      { const h = lerp(10, 44, ramp(s, 0.4, 5)), x = 60; ell(x, 214, 28, 6); fill('#4a3428'); ink(CLAY, 1, 1.5); box(x - 4, 216, 8, 20, '#4a3428', CLAY, 1, 1.2); g.beginPath(); g.moveTo(x - 12, 212); g.bezierCurveTo(x - 24, 212 - h * 0.4, x - 18, 212 - h * 0.7, x - 9, 212 - h); g.lineTo(x + 9, 212 - h); g.bezierCurveTo(x + 18, 212 - h * 0.7, x + 24, 212 - h * 0.4, x + 12, 212); g.closePath(); fill('#8a5a3e'); ink(FAIR, 1, 1.4); for (let n = 1; n < 5; n++) { const a = (now * 3 + n) % 1; seg(x - 14 + a * 8, 212 - (h * n) / 5, x + 6 + a * 8, 212 - (h * n) / 5, FAIR, 0.45, 1); } soul(96, 212 + Math.sin(now * 4), 7, Q[0]); }
      { const k = ramp(s, 1.8, 6.4); g.save(); g.beginPath(); g.rect(150, 232 - 36 * k, 100, 60); g.clip(); K.basket(196, 232, 32); g.restore(); if (k < 1) for (let n = 0; n < 6; n++) seg(170 + n * 10, 232 - 34 * k, 162 + n * 13, 184, CLAY, 0.9, 1.3); soul(236, 214 + Math.sin(now * 4 + 1), 7, Q[1]); }
      { const k = cl((s - 3.4) / 4); seg(290, 168, 372, 168, CLAY, 1, 3.4); for (const x of [293, 369]) seg(x, 168, x, H, CLAY, 1, 3); goat(331, 170, 68, 44, { n: 2, sew: k }); soul(352, 220 + Math.sin(now * 4 + 2) * 1.2, 7, Q[2]); }
    },
    door({ s, now }) {
      const H = 224; scene(H, 1, 0.5); const k = ramp(s, 0.4, 4); room(262, H, 204, 128, { now, hang: false, lit: 1 }); haze(262, 180, 130, 0.6 * k, '244,176,96'); lamp(300, 126, 0.9, now); seg(276, 127, 324, 127, CLAY, 1, 3.4); for (let n = 0; n < 3; n++) { const q = ramp(s, 0.6 + n * 0.9, 1.8 + n * 0.9); jar(186 + n * 24, H, 42, 0.95 * q); } table(300, 196, 96, 28); for (let n = 0; n < 4; n++) if (ramp(s, 1.4 + n * 0.6, 2 + n * 0.6) > 0.5) loaf(268 + n * 21, 193, 1.1); sack(346, H, 0.9, ramp(s, 3, 4)); [[258, 212], [282, 216], [326, 214]].forEach(([x, y]) => soul(x, y, 6.6, 1)); // 屋里样样都有；路上经过的外人看见了，慢下来，朝这边望
      road((t) => [lerp(L, R, t), 254], () => 12, { n: 46 }); [[-60, 0], [-92, 1], [-120, 2]].forEach(([x, n]) => { const q = ramp(s, 0.2, 5.4), X = lerp(x, x + 214, q); light(X, 249 - hop(now + n, q < 1 ? 1 : 0), 6.6, '150,176,226', 1); }); tileHouse(40, H, 90, 62, 0.4); tileHouse(-70, H, 90, 62, 0.3); tileHouse(440, H, 90, 62, 0.3); flow((t) => [lerp(166, 112, t), lerp(212, 242, t)], now, { n: 5, k: ramp(s, 4, 6), sp: 0.3 });
    },
    asleep({ s, now }) {
      sky(0.7); hills(HY, L, R, 0.5); const k = ramp(s, 3, 6.6); earth(now, { warm: k * 0.7, ly: 0 }); // 地底下是灭了的圈；上面的人低着头，一滴一滴落泪，后来停住了
      LIVING.forEach(([x, , dy], n) => { const t = (now * 0.45 + n * 0.37) % 1; ell(x + 7, HY - 14 + dy + t * 16, 1.5, 2.2); fill(`rgba(${LAMP},${0.95 * (1 - k) * Math.sin(Math.PI * t)})`); }); for (const x of [122, 368]) lamp(x, HY, 0.62, now + x, 0.4 + 0.6 * k); haze(200, 60, 200, 0.35 * k);
    },
    first({ s, now }) {
      sky(0.7); const k = ramp(s, 0.6, 2.6), u = ramp(s, 2.4, 5), j = ramp(s, 4.8, 7.4); hills(HY, L, R, 0.5); earth(now, { warm: 0.7, wake: (n) => 0.3 * ramp(s, 5.4 + n * 0.12, 7 + n * 0.12) }); // 最深处有一个圈先亮了，一路升到天上；从它那里垂下来的金线，连到每一个灭了的圈
      poly([[178, HY - 1], [180, 220], [176, 284], [212, 284], [210, 220], [212, HY - 1]], '#080a14', LAMP, 1, 1.6); const Y = lerp(268, 46, u), X0 = lerp(192, 200, u); haze(200, Y, lerp(50, 130, u), 0.95 * k); ring(192, 268, 9, PALE, 0.95 * (1 - k), 1.8); if (u > 0) for (let m = 0; m < 16; m++) { const y = lerp(268, Y, m / 16); ell(200, y, 1.7, 1.7); fill('rgba(255,226,158,0.75)'); } rays(X0, Y, 18, 36, now, k * u); glory(X0, Y, 13, now, k); RINGS.forEach(([x, y], n) => flow((t) => [lerp(200, x - 7, ease(t)) + Math.sin(t * 7 + n) * 6, lerp(62, y - 4, t * t)], now, { n: 6, k: j, sp: 0.3, ph: n * 0.17, r: 2 }));
    },
    order({ s, now }) {
      sky(0.8); hills(HY, L, R, 0.5); haze(200, 10, 220, 0.5 * ramp(s, 0, 3)); earth(now, { warm: 0.8, wake: (n) => 0.75 * ramp(s, 0.6 + n * 0.4, 2.8 + n * 0.4), rise: (n) => 0.13 * ramp(s, 2.4 + n * 0.25, 6 + n * 0.25), to: (n) => RINGS[n] ? [RINGS[n][0] - 7, 60] : [0, 0] }); // 上面的人等着不动；底下的圈先有了光，先动起来
    },
    horn({ s, now }) {
      const k = ramp(s, 0, 3), h = ramp(s, 1, 3); sky(0.8); dawn(0.25 * k); hills(HY, L, R, 0.5); haze(200, 0, 260, 0.95 * k); bank(40, 26, 220, now, k); bank(340, 24, 210, now + 3, k); earth(now, { warm: 1, wake: (n) => 0.75 + 0.15 * Math.sin(now * 4 + n) * h, rise: () => 0.13, to: (n) => RINGS[n] ? [RINGS[n][0] - 7, 60] : [0, 0] }); const y = lerp(-50, 34, k); rays(236, y, 24, 50, now, k); glory(236, y, 16, now, k);
      // 弯弯的大号角从云里伸出来，声音一阵一阵散到地面
      for (const e of [-1]) fade(h, () => at(82, 46, 0, () => { g.scale(e * 2, 2); g.beginPath(); g.moveTo(26, -24); g.bezierCurveTo(6, -30, -24, -16, -34, 16); g.lineTo(-10, 28); g.bezierCurveTo(-8, 4, 6, -14, 28, -18); g.closePath(); fill('#8a6a3a'); ink(FAIR, 1, 1.5); ell(-22, 22, 13.5, 5.4, 0.46); fill('#1a1420'); ink(FAIR, 1, 1.4); for (const [a, b, c, d] of [[-29, 2, -10, 10], [-20, -12, -4, -2], [-4, -21, 6, -11]]) seg(a, b, c, d, FAIR, 0.6, 1.2); })); for (let n = 0; n < 6; n++) { const t = (now * 0.3 + n / 6) % 1, a = 0.62; g.beginPath(); g.arc(134, 98, 10 + t * 250, a - 0.46, a + 0.42); ink('255,226,158', 0.95 * h * Math.sin(Math.PI * t), 2); }
    },
    rise({ s, now }) {
      sky(0.8); dawn(0.35); hills(HY, L, R, 0.5); haze(200, 20, 260, 0.95); bank(60, 30, 200, now); bank(340, 24, 210, now + 3); rays(200, 34, 24, 50, now); glory(200, 34, 16, now); earth(now, { warm: 1, wake: () => 1, rise: (n) => lerp(0.13, 1, ramp(s, 0.2 + n * 0.28, 3.4 + n * 0.28)), to: (n) => RINGS[n] ? [RINGS[n][0] * 0.72 + 52, 92 + (n % 3) * 15] : [0, 0] }); // 圈都亮成光，一个个出了石龛，升到地面上头；龛里只剩叠好的布
    },
    clouds({ s, now }) {
      const k = ramp(s, 1, 7); sky(0.9); dawn(0.35 + 0.15 * k); hills(HY + 70 * k, L, R, 0.5); haze(200, 40, 280, 1); g.save(); g.translate(0, 96 * k); const tp = (n) => { const i = n >= 14 ? n - 14 + 12 : n; return [24 + ((i * 0.7549 + 0.1) % 1) * 352, 98 - 96 * k + ((i * 0.5698 + 0.3) % 1) * 78]; }; earth(now, { warm: 1, wake: () => 1, rise: () => 1, to: (n) => { if (n >= 14) return tp(n); const [x, y] = tp(n); return [lerp(RINGS[n][0] * 0.72 + 52, x, k), lerp(92 + (n % 3) * 15, y, k)]; }, live: (n) => ramp(s, 0.4 + n * 0.22, 4.4 + n * 0.22) }); g.restore(); // 地面沉下去；先起来的和还活着的混在一起，都到了云里
      for (const [x, y, w] of [[40, 40, 210], [360, 34, 220], [120, 176, 240], [300, 188, 250], [-90, 150, 220], [500, 150, 220]]) bank(x, y + 60 * (1 - k), w, now + x, 0.85 * k); rays(200, lerp(34, 62, k), 26, 60, now); glory(200, lerp(34, 62, k), 17, now);
    },
    ever({ s, now }) {
      const k = ramp(s, 0.2, 5); sky(1); dawn(0.5); haze(200, 120, lerp(150, 330, k), 1); for (const [x, y, w] of [[60, 246, 280], [220, 262, 320], [360, 244, 280], [-120, 250, 280], [540, 250, 280]]) bank(x, y, w, now + x, 1); rays(200, 118, 32, lerp(60, 120, k), now, 1, GOLD, 40); glory(200, 118, 22, now); // 云上，所有的光一圈一圈聚到他身边，不再散开
      for (let n = 0; n < 46; n++) { const r = 62 + Math.floor(n / 12) * 33 + VAULT[n % 26] * 12, a = n * 2.39996 + now * 0.03, far0 = 1 + 1.5 * (1 - ramp(s, (n % 10) * 0.2, 3 + (n % 10) * 0.2)), x = 200 + Math.cos(a) * r * 1.5 * far0, y = 132 + Math.sin(a) * r * 0.74 * far0; if (y > 268 || y < -60) continue; light(x, y, 5.6, n % 2 ? GOLD : '255,240,208', 1); }
    },
    comfort({ s, now }) {
      const H = 242; scene(H, 1, 0.4); const k = ramp(s, 1.4, 5.6); room(200, H, 330, 184, { now, lit: 0.5 + 0.5 * k, hang: false }); seg(64, 122, 112, 122, CLAY, 1, 4); lamp(92, 121, 0.95, now); papyrus(200, 148, 132, 52, { cols: 2 }); seg(132, 176, 268, 176, CLAY, 1, 4); haze(230, 210, 120, 0.7 * k); // 屋里有一个人在流泪；旁边的人念着这几句话，一个个靠过来
      const X = 230, Y = 218; { const t = (now * 0.5) % 1; ell(X + 7, Y + 2 + t * 16, 1.6, 2.4); fill(`rgba(${LAMP},${(1 - k) * Math.sin(Math.PI * t)})`); } light(X, Y, 6.6, '150,170,216', 1 - k); light(X, Y, 7.4, WARM, k); [[96, 212, 196, 208], [120, 230, 206, 232], [318, 210, 262, 206], [340, 230, 256, 232], [150, 214, 230, 236], [290, 226, 276, 220]].forEach(([x, y, u, v], n) => { const q = ramp(s, 0.6 + n * 0.45, 3 + n * 0.45); soul(lerp(x, u, q), lerp(y, v, q), 6.6, 0.5 + 0.5 * q); }); flow((t) => [lerp(214, X, t) + Math.sin(t * 6) * 4, lerp(172, Y - 8, t)], now, { n: 5, k: ramp(s, 0.6, 2), sp: 0.4 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
