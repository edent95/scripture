// 《腓立比书》第 2 章的画面：同一条心；基督倒空自己的诗（全书的中心，第 5–16 刻）；像世上的光；提摩太与以巴弗提。
// 光色照第 1 章：保罗 橙，众人 蓝白，耶稣 金，提摩太 淡绿，以巴弗提 青，争吵的 红。
// 诗的十来刻故意画得空：天、地、一团光。往下走的每一刻光都更小，直到灭了只剩一圈；再升上去，比起头还大。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { cursive } from './1corinthians-1.js';
import { CLAY, EPA, FAIR, IRON, PAUL, RED, TIM, letterProps, scatter } from './philippians-1.js';

export const BEATS = [
  { at: '出于爱的安慰', set: 'comfort', dur: 7, p: {} },
  { at: '使我的喜乐满足', set: 'fill', dur: 7.5, p: {} },
  { at: '各人看别人比自己强', set: 'lower', dur: 7.5, p: {} },
  { at: '各人不要只顾自己的事', set: 'others', dur: 7.5, p: {} },
  { at: '这也是在基督耶稣里的想法', set: 'mind', dur: 7, p: {} },
  { at: '他本来有上帝的形状', set: 'high', dur: 6.5, p: { on: 1 } },
  { at: '要抓住不放的东西', set: 'high', dur: 7, p: { on: 1, leave: 1 } },
  { at: '反而倒空自己', set: 'high', dur: 8, p: { on: 1, leave: 1, pour: 1 } },
  { at: '取了奴隶的形状', set: 'mill', dur: 8, p: {} },
  { at: '成了人的样子', set: 'street', dur: 7.5, p: {} },
  { at: '就自己降卑', set: 'steps', dur: 7, p: { d: 0.5 } },
  { at: '顺从到死', set: 'steps', dur: 7.5, p: { d: 1 } },
  { at: '而且是死在十字架', set: 'hill', dur: 8, p: {} },
  { at: '把他高高举起', set: 'raise', dur: 8, p: {} },
  { at: '超过一切名字的名', set: 'names', dur: 7.5, p: {} },
  { at: '一切膝盖都因', set: 'knees', dur: 8, p: { bow: 1 } },
  { at: '一切舌头都承认', set: 'knees', dur: 8, p: { bow: 1, say: 1 } },
  { at: '要恐惧战兢地', set: 'ledge', dur: 7.5, p: {} },
  { at: '是上帝在你们里面运行', set: 'within', dur: 8, p: {} },
  { at: '这弯曲乖僻的世代', set: 'crooked', dur: 7.5, p: {} },
  { at: '像世上的光体', set: 'stars', dur: 8, p: {} },
  { at: '我没有白跑', set: 'track', dur: 7.5, p: {} },
  { at: '即使我被当作奠酒', set: 'libation', dur: 8, p: {} },
  { at: '并且和我一同欢喜', set: 'dance', dur: 7, p: {} },
  { at: '很快派提摩太', set: 'news', dur: 8, p: {} },
  { at: '人人都求自己的事', set: 'own', dur: 7.5, p: {} },
  { at: '像儿子跟着父亲', set: 'son', dur: 8, p: {} },
  { at: '一看清我的事会怎样', set: 'wait', dur: 7.5, p: {} },
  { at: '替你们照应我的需要', set: 'serve', dur: 8, p: {} },
  { at: '因为你们听说他病了', set: 'worry', dur: 7.5, p: {} },
  { at: '他确实病了', set: 'bed', dur: 7, p: { ill: 1 } },
  { at: '免得我忧上加忧', set: 'bed', dur: 8, p: { ill: 1, well: 1 } },
  { at: '我更急着送他回去', set: 'sail', dur: 7.5, p: {} },
  { at: '满心欢喜地接待他', set: 'welcome', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), high: { on: 0, leave: 0, pour: 0 }, steps: { d: 0 }, knees: { bow: 0, say: 0 }, bed: { ill: 0, well: 0 } };

const FAR = scatter(20, L, R, 236, 262, 47, 30).filter(([x]) => x < -10 || x > 410);
const NIGHT = scatter(46, L, R, 150, 262, 71, 34);
const SKYF = scatter(34, L, R, 34, 66, 13, 26), EARTH = scatter(38, L, R, 122, 158, 29, 22), UNDER = scatter(34, L, R, 222, 244, 83, 25);
const STEP = Array.from({ length: 9 }, (_, n) => [44 + n * 36, 92 + n * 17]); // 往下的石阶：每一级左上角
const HAMLET = [[40, 0.7], [74, 0.5], [118, 0.6], [268, 0.5], [312, 0.7], [352, 0.55], [-60, 0.6], [-140, 0.7], [450, 0.6], [560, 0.7]];

const sets = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, paul, poly, box, bowl, lamp, loaf, table, people, glory, rays, feet, rock, cross, openJar, chain, wallRing, cell, door, guard, letter, road, flow, torch, voyage, tileHouse, arch, colony, room, sack } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const one = (x, y, r, c, a = 1, h = 0.4) => { haze(x, y, r * 6, h * a, c); light(x, y, r, c, a); };
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2);
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  const night = (H, a = 0.5) => { sky(a); g.fillStyle = '#0c1328'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, PALE, 0.5, 1.1); };
  const cloth = (X, Y, z = 1) => at(X, Y, 0, () => { g.scale(z, z); poly([[-24, -9], [22, -10], [25, -2], [20, 2], [-22, 2], [-26, -3]], '#6a4a5c', '236,190,206', 1, 1.4); for (const u of [-15, -9, 9, 15]) seg(u, -9, u, 2, '255,226,158', 0.9, 1.6); });
  return {
    comfort({ s, now }) {
      const H = 224; scene(H, 0.8, 0.6); tileHouse(-80, H, 90, 62, 0.4); tileHouse(480, H, 90, 62, 0.4); rock(202, H + 12, 78, 36); const k = ramp(s, 1.6, 6); // 石头上坐着一个快灭的人；四个人各带一样东西走过来，他慢慢亮了
      haze(200, 190, 90, 0.7 * k); light(200, 190 + Math.sin(now * 2) * 0.6, lerp(5, 10, k), k > 0.5 ? '255,232,184' : LAMP, lerp(0.4, 1, k)); if (k < 0.4) ring(200, 192, 9, LAMP, 0.4 * (1 - k * 2.5), 1);
      [[40, 236, 118, 228, 0], [10, 212, 148, 206, 1], [380, 212, 254, 206, 2], [410, 238, 286, 230, 3]].forEach(([x0, y0, x1, y1, n]) => { const q = ramp(s, 0.2 + n * 0.5, 3 + n * 0.5), x = lerp(x0, x1, q), y = lerp(y0, y1, q) - step(now + n, q > 0 && q < 1), e = x1 < 200 ? 1 : -1; light(x, y, 6.8, LAMP, 1); if (n === 0) lamp(x + 28, y + 8, 0.95, now); if (n === 1) loaf(x + 16, y + 10, 1.5); if (n === 2) bowl(x - 18, y + 12, 14, '150,196,240'); if (n === 3) cloth(x - 24, y + 12, 0.8); if (q > 0.9) flow((t) => [lerp(x + e * 8, 200, t), lerp(y - 5, 192, t) - Math.sin(Math.PI * t) * 9], now, { n: 4, sp: 0.4, ph: n * 0.2, r: 1.6 }); });
    },
    fill({ s, now }) {
      const H = 226; scene(H, 0.9, 0.5); const P = [[56, 236], [100, 250], [132, 226], [268, 226], [300, 250], [344, 236]], T = (n) => 0.6 + n * 0.95, fill1 = P.reduce((a, _, n) => a + ramp(s, T(n) + 1, T(n) + 1.5), 0) / 6; haze(200, 130, 130, 0.5 * fill1); openJar(200, H + 8, 118, fill1, now, 1); me(178 - 24, 200, 11 + 2 * fill1, now); // 每个人都把自己的那一点光放进同一只坛子，一直装到满
      P.forEach(([x, y], n) => { const q = cl((s - T(n)) / 1.2), done = ramp(s, T(n) - 0.4, T(n)); light(x, y, 7.6, LAMP, 1); if (q > 0 && q < 1) for (let m = 0; m < 4; m++) { const u = cl(q - m * 0.05), X = lerp(x, 200, u), Y = lerp(y - 8, 116, u) - Math.sin(Math.PI * u) * 54; if (!m) haze(X, Y, 26, 0.8); light(X, Y, 5 - m, GOLD, 1 - m * 0.22); } else if (q <= 0) light(x, y - 12, 4.4 * done, GOLD, done); }); far(now);
    },
    lower({ s, now }) {
      const H = 236; scene(H, 0.9, 0.5); // 每一对：高台上的自己走下来，把对方托上去
      [[62, 118], [172, 228], [282, 338]].forEach(([a, b], n) => { const k = ramp(s, 0.6 + n * 1.2, 3.4 + n * 1.2), h = 74, st = (x, hh) => { box(x - 21, H + 6 - hh, 42, hh, '#26335a', LAMP, 0.9, 1.3); box(x - 26, H - hh, 52, 7, '#2d3c6a', LAMP, 0.95, 1.2); for (let m = 14; m < hh; m += 14) seg(x - 21, H + 6 - hh + m, x + 21, H + 6 - hh + m, LAMP, 0.25, 0.7); }; st(a, lerp(h, 14, k)); st(b, lerp(14, h, k)); light(a, H - 11 - lerp(h, 14, k), 8, LAMP, 1); const y = H - 11 - lerp(14, h, k); haze(b, y, 56, 0.8 * k); light(b, y, 8, LAMP, 1 - k); light(b, y, 9, '255,232,176', k); }); far(now);
    },
    others({ s, now }) {
      const H = 206, X = [46, 122, 200, 278, 354]; scene(H, 1, 0.6); [-150, -60, ...X, 446, 540, 630].forEach((x, n) => tileHouse(x, H, 62, [48, 54, 46, 56, 50][n % 5], n > 1 && n < 7 ? ramp(s, 4 + n * 0.2, 5.6 + n * 0.2) : 0.4)); // 每个人把自己手里的饼，送到隔壁那家门口
      X.forEach((x, n) => { const to = X[(n + 1) % 5], t = ramp(s, 0.6 + n * 0.35, 4 + n * 0.35), back = n === 4, y = back ? 258 : 234, xx = lerp(x, to - 10, t), yy = lerp(226, y, Math.sin(Math.PI * t)) - step(now + n, t > 0 && t < 1); light(xx, yy, 7, LAMP, 1 - t * 0.8); light(xx, yy, 7, '255,232,176', t); loaf(xx + (back ? -16 : 16), yy + 8, 1.6); });
    },
    mind({ s, now }) {
      const H = 236; scene(H, 0.7, 0.4); room(200, H, 308, 148, { now, hang: false }); const k = ramp(s, 0.4, 2.6); haze(200, 150, 120, 0.85 * k); glory(200, 140, lerp(5, 12, k), now, 1); // 当中那团金光，一点点落进每个人心里
      [[72, 216], [102, 200], [134, 214], [164, 226], [236, 226], [266, 214], [298, 200], [328, 216]].forEach(([x, y], n) => { const q = ramp(s, 1.8 + n * 0.35, 3.8 + n * 0.35); if (q > 0 && q < 1) { const X = lerp(200, x, q), Y = lerp(140, y, q) - Math.sin(Math.PI * q) * 24; haze(X, Y, 18, 0.7); light(X, Y, 3.4, GOLD, 1); } light(x, y, 8.6, LAMP, 1); if (q >= 1) { haze(x, y, 34, 0.6); light(x, y, 8.6, '255,232,176', 1); } });
    },
    high({ now, p }) {
      const E = 268, up = p.on, lv = p.leave, po = p.pour, y = lerp(76, 134, lv), r = lerp(lerp(12, 34, up), 24, lv) * (1 - 0.9 * po); night(E, 0.7); hills(E, L, R, 0.35); // 天上一整团光，地上几点小小的灯
      haze(200, 76, lerp(110, 320, up) * (1 - 0.35 * lv), (0.4 + 0.6 * up) * (1 - 0.45 * lv - 0.3 * po)); rays(200, 76, 48, 88, now, lerp(0.4, 1, up) * (1 - 0.35 * po), GOLD, 40); ring(200, 76, 42, FAIR, lv * 0.9, 2.2); ring(200, 76, 47, GOLD, lv * 0.45, 1); // 他离开以后，那圈荣光还留在原处
      for (const [x, z] of HAMLET) { box(x - 8 * z, E - 11 * z, 16 * z, 12 * z, '#17213e', PALE, 0.6, 0.8); ell(x, E - 5 * z, 1.6, 1.6); fill(`rgba(${LAMP},0.9)`); }
      if (po > 0.01) { const yy = lerp(y, 246, cl(po * 1.2)), w = 9 * (1 - po * 0.6); g.beginPath(); g.moveTo(200 - w, y); g.quadraticCurveTo(196, (y + yy) / 2, 199, yy); g.lineTo(201, yy); g.quadraticCurveTo(204, (y + yy) / 2, 200 + w, y); g.closePath(); fill(`rgba(255,226,158,${0.95 - 0.6 * po})`); flow((t) => [200 + Math.sin(t * 9 + 1) * 3, lerp(y, 246, t)], now, { n: 12, k: po, sp: 0.35, a: 0.9 }); haze(200, 250, 60, 0.7 * po); light(200, 250, 6 * po + 0.1, GOLD, po); }
      haze(200, y, r * 4.4, 0.8 * (1 - po)); light(200, y, Math.max(0.6, r), GOLD, 1 - po * 0.85);
    },
    mill({ s, now }) {
      const H = 214; sky(0.4); g.fillStyle = '#121a33'; g.fillRect(L, -400, R - L, H + 400); g.fillStyle = '#0c1328'; g.fillRect(L, H, R - L, 400); g.beginPath(); for (let r = 0; r < 12; r++) { g.moveTo(L, H - r * 24); g.lineTo(R, H - r * 24); for (let n = 0; n < 26; n++) { const x = L + n * 50 + (r % 2) * 24; g.moveTo(x, H - r * 24); g.lineTo(x, H - r * 24 - 24); } } ink(PALE, 0.13, 0.9); seg(L, H, R, H, PALE, 0.5, 1.2); lamp(60, 96, 0.9, now); box(36, 96, 48, 5, '#5a4030', CLAY, 1, 1.1); haze(60, 90, 90, 0.4, '244,176,96');
      // 磨坊里推磨的奴隶：石磨、横木、一圈踩出来的脚印。他也在里头推，和他们一样
      const t0 = now * 0.45, CX = 210, CY = 226, rx = 122, ry = 24, jo = ramp(s, 0.4, 3.4), M = [0, 1, 2, 3].map((n) => { const t = t0 + (n * TAU) / 4; return [CX + Math.cos(t) * rx, CY + Math.sin(t) * ry, Math.sin(t), n, t]; }); ell(CX, CY + 8, rx + 14, ry + 10); fill('#1b2443'); ink(PALE, 0.45, 1); for (let n = 0; n < 44; n++) { const t = n * 0.143; ell(CX + Math.cos(t) * rx, CY + 9 + Math.sin(t) * ry, 2.6, 1.2); fill(`rgba(${PALE},0.32)`); }
      const man = ([x, y, , n, t]) => { const ax = CX + Math.cos(t) * 24, ay = 176 + Math.sin(t) * 6; seg(x, y - 6, ax, ay, CLAY, 1, 5); seg(x, y - 6, ax, ay, '92,64,44', 1, 2.4); if (n === 0) { haze(x, y - 6, 46, 0.6); light(x, y - 6, lerp(3, 7.6, jo), GOLD, 1); } else light(x, y - 6, 7, LAMP, 0.7); };
      M.filter((q) => q[2] < 0).forEach(man); g.beginPath(); g.moveTo(CX - 46, 232); g.lineTo(CX - 40, 214); g.quadraticCurveTo(CX, 226, CX + 40, 214); g.lineTo(CX + 46, 232); g.quadraticCurveTo(CX, 246, CX - 46, 232); g.closePath(); fill('#39466f'); ink(LAMP, 1, 1.5); poly([[CX - 36, 216], [CX - 15, 172], [CX - 34, 128], [CX + 34, 128], [CX + 15, 172], [CX + 36, 216]], '#2c3860', LAMP, 1, 1.7); ell(CX, 128, 34, 8); fill('#1a2342'); ink(LAMP, 1, 1.4); ell(CX, 129, 24, 5); fill('#c9a565'); for (let n = -2; n < 3; n++) { const q = Math.cos(t0 + n) * 9; seg(CX + n * 11 + q * 0.3, 210, CX + n * 5 + q * 0.2, 176, LAMP, 0.35, 0.9); } box(CX - 19, 166, 38, 11, '#5a3d26', CLAY, 1, 1.4); for (let n = 0; n < 12; n++) { const q = (now * 0.5 + n / 12) % 1, a = n * 0.55; ell(CX + Math.cos(a) * 40, 218 + q * 12, 1.3, 1.3); fill(`rgba(${FAIR},${0.9 * (1 - q)})`); }
      M.filter((q) => q[2] >= 0).forEach(man); sack(360, 214, 1.2); sack(386, 218, 1.1);
    },
    street({ s, now }) {
      const H = 200; scene(H, 1, 0.6); [[-160, 80, 60], [-60, 84, 52], [44, 78, 62], [130, 66, 50], [214, 84, 66], [306, 74, 54], [386, 66, 62], [480, 80, 56], [580, 76, 62]].forEach(([x, w, h]) => tileHouse(x, H, w, h, 0.7)); jar(176, H + 8, 26); jar(262, H + 6, 22); const k = ramp(s, 1, 5.6); // 街上来来往往的人。金色的那一点走进人群，外面看和大家一样，只有里头一点金
      [[20, 226, 1], [58, 246, -1], [96, 224, 1], [140, 250, -1], [250, 224, -1], [286, 248, 1], [326, 228, -1], [366, 246, 1], [-60, 236, 1], [450, 232, -1], [530, 246, 1]].forEach(([x, y, e], n) => light(x + e * s * 4, y - step(now * 0.8 + n, 1) * 0.7, 6.6, LAMP, 0.95)); const x = lerp(36, 198, k), y = 238 - step(now, k < 1); haze(x, y, 60, 0.7 * (1 - 0.6 * k)); light(x, y, 6.6, GOLD, 1); light(x, y, 6.6, LAMP, 0.92 * k); ell(x, y, 3.8, 3.8); fill(`rgba(240,166,50,${k})`); haze(x, y, 30, 0.5 * k);
    },
    steps({ p }) {
      const d = p.d, edge = [[L, 92], [44, 92], ...STEP.flatMap(([x, y], n) => [[x + 36, y], [x + 36, n < 8 ? y + 17 : y]]), [R, 228]]; sky(0.7 - 0.4 * d); hills(92, L, 60, 0.5); const q = g.createLinearGradient(0, 80, 0, 260); q.addColorStop(0, '#1d2a50'); q.addColorStop(1, '#070a14'); // 一级一级往下走，越走越暗，底下的黑里立着一根木头十字架
      path([...edge, [R, 460], [L, 460]]); g.closePath(); g.fillStyle = q; g.fill(); path(edge); ink(PALE, 0.75, 1.5); g.beginPath(); STEP.forEach(([x, y], n) => { for (let m = 1; m < 5; m++) { g.moveTo(x + 3, y + m * 14); g.lineTo(x + 31, y + m * 14); } if (n % 2) { g.moveTo(x + 15, y + 14); g.lineTo(x + 15, y + 28); } }); ink(PALE, 0.1, 0.8);
      cross(377, 230, 58, { lit: 0, a: 0.35 + 0.4 * d }); { const w = g.createLinearGradient(230, 0, 400, 0); w.addColorStop(0, 'rgba(2,3,9,0)'); w.addColorStop(1, `rgba(2,3,9,${0.72 * d})`); g.fillStyle = w; g.fillRect(230, -400, R - 230, 1100); }
      const t = cl(d) * 8.45, n = Math.min(8, Math.floor(t)), f = cl(t - n), x = STEP[n][0] + 6 + f * 36, y = STEP[n][1] + (n < 8 ? ease((f - 0.6) / 0.4) * 17 : 0) - 9 - (f < 0.6 ? 0 : Math.sin(((f - 0.6) / 0.4) * Math.PI) * 4), a = lerp(1, 0.5, d * d); STEP.slice(0, n + 1).forEach(([sx, sy], m) => { ell(sx + 17, sy - 1.5, 7, 1.8); fill(`rgba(255,226,158,${0.5 * (1 - m / 12)})`); }); haze(x, y, lerp(80, 30, d), 0.8 * a); light(x, y, lerp(9, 5, d), GOLD, a);
    },
    hill({ s, now }) {
      const H = 224, k = ramp(s, 1.6, 6.6), y = 184 - 142 * 0.74; sky(0.45); hills(H - 4, L, R, 0.4); ground(H, 0.5); g.fillStyle = `rgba(2,3,9,${0.62 * k})`; g.fillRect(L, -400, R - L, 1100); // 山上一根木头十字架。上面的光一点点弱下去，灭了
      poly([[60, H + 4], [112, 196], [164, 180], [236, 178], [292, 194], [346, H + 4]], '#141d38', PALE, 0.7, 1.4); cross(200, 184, 142, { lit: 0.42 * (1 - k), now }); haze(200, y, 70, 0.8 * (1 - k)); light(200, y, lerp(9, 5, k), GOLD, 1 - k); ring(200, y, 7, GOLD, 0.75 * k, 1.5); [[92, 244], [120, 252], [286, 250], [318, 242]].forEach(([x, dy]) => light(x, dy, 5, LAMP, lerp(0.9, 0.5, k)));
    },
    raise({ s, now }) {
      const E = 250, k = ramp(s, 1, 5.6), y = lerp(272, 84, k), r = lerp(4, 44, k); night(E, 0.6 + 0.4 * k); hills(E, L, R, 0.5); // 从最底下的黑里直升上去，比原先还亮
      cross(306, E + 2, 36, { lit: 0 }); g.beginPath(); g.moveTo(176, E); g.quadraticCurveTo(200, E + 26, 224, E); g.closePath(); fill('#02040a'); ink(PALE, 0.6, 1.2); for (let n = 0; n < 26; n++) { const t = (n * 0.618 + now * 0.05) % 1, py = lerp(E + 6, y + r, t); ell(200 + Math.sin(n * 1.7) * (3 + 12 * t), py, 1.3 + t, 1.3 + t); fill(`rgba(255,226,158,${k * (0.35 + 0.6 * t) * cl((1 - t) * 8)})`); }
      haze(200, y, lerp(40, 340, k), 0.95); rays(200, y, r + 10, r + 24 + 44 * k, now, ramp(s, 3.4, 6), GOLD, 44); light(200, y, r, GOLD, 1); for (const [x, z] of HAMLET) { if (x > 290 && x < 320) continue; box(x - 8 * z, E - 11 * z, 16 * z, 12 * z, '#17213e', PALE, 0.7, 0.8); ell(x, E - 5 * z, 1.7, 1.7); fill(k > 0.6 ? 'rgba(255,226,158,1)' : `rgba(${LAMP},0.9)`); }
    },
    names({ s, now }) {
      const H = 244; scene(H, 0.9, 0.4); const k = ramp(s, 1, 5.6), y = lerp(214, 58, k); haze(200, y, lerp(70, 250, k), 0.9); rays(200, y, 26, 58, now, k, GOLD, 34); glory(200, y, lerp(9, 18, k), now); // 刻着名字的石座（罗马人给有功的人立的），高高低低；那一点光升过了每一块
      [[40, 74, 0], [104, 104, 1], [296, 92, 3], [360, 68, 4], [-30, 92, 2], [-100, 66, 1], [430, 100, 0], [500, 72, 3], [570, 96, 5], [-170, 88, 4]].forEach(([x, h, n]) => {
        const Y = H + 8, top = Y - h, w = 6; box(x - 26, top + 10, 52, h - 10, '#2a3764', LAMP, 0.95, 1.4); box(x - 30, top + 5, 60, 6, '#33416f', LAMP, 0.95, 1.2); box(x - 33, top - 1, 66, 6, '#33416f', LAMP, 0.95, 1.2); box(x - 30, Y - 7, 60, 6, '#33416f', LAMP, 0.95, 1.2); box(x - 34, Y - 1, 68, 7, '#33416f', LAMP, 0.95, 1.2); g.beginPath();
        for (let r = 0; r < Math.floor((h - 28) / 11); r++) cursive(g, x - 19 + (r % 3) * 2, top + 27 + r * 11, 38 - (r % 3) * 4, n * 7 + r, 1.5); ink(LAMP, lerp(0.95, 0.5, k), 1.2); light(x, top - 9, 5.6, LAMP, lerp(1, 0.7, k)); });
    },
    knees({ s, now, B }) {
      const q = B.p.say ? ramp(s, 0.4, 5) : 0, b = B.p.say ? 1 : ramp(s, 1, 6); sky(0.9); haze(200, 16, 300, 0.75 + 0.25 * q); rays(200, 14, 24, 50, now, 0.9, GOLD, 32); light(200, 14, 16, GOLD, 1); if (q > 0.01) { const w = g.createLinearGradient(0, -90, 0, 30); w.addColorStop(0, `rgba(255,246,226,${0.75 * q})`); w.addColorStop(1, 'rgba(255,246,226,0)'); g.fillStyle = w; g.fillRect(L, -400, R - L, 440); }
      // 三层：天上、地上、地底下。每一点光都低下去，后来都发出声音
      for (let n = 0; n < 8; n++) { ell(L + 40 + n * 172, 92, 104, 9); fill('rgba(120,140,196,0.2)'); } g.fillStyle = '#141e3b'; g.fillRect(L, 180, R - L, 34); seg(L, 180, R, 180, LAMP, 0.8, 1.4); for (let n = 0; n < 40; n++) { const x = L + n * 31.4; seg(x, 180, x + 2, 175 - (n % 3) * 2, '150,196,128', 0.6, 1); } g.fillStyle = '#060914'; g.fillRect(L, 214, R - L, 300); const E = []; for (let n = 0; n < 63; n++) E.push([L + n * 20, 214 + Math.sin(n * 2.1) * 3 + (n % 4)]); path(E); ink(PALE, 0.7, 1.3); for (let n = 0; n < 24; n++) { ell(L + ((n * 0.618) % 1) * (R - L), 193 + ((n * 7) % 12), 4 + (n % 3) * 2, 2.4); ink(PALE, 0.22, 0.9); }
      const row = (S, c, base) => S.forEach(([x, y, t], n) => { const k = ease(cl(b * 1.5 - Math.abs(x - 200) / 900)), Y = lerp(y, base + (n % 2) * 3, k); if (k > 0.05) { g.beginPath(); g.moveTo(x - 1.6, y + 2); g.lineTo(x + 1.6, y + 2); g.lineTo(x + 3, Y); g.lineTo(x - 3, Y); g.closePath(); fill(`rgba(255,226,158,${0.16 * k})`); } light(x, Y, 5.2, c, 1 - k); light(x, Y, 5.6, '255,226,158', k); if (q > 0.01 && Math.abs(x - 200) < 330 && n % 2 === 0) flow((u) => [lerp(x, 200, u ** 1.2), lerp(Y - 7, 24, u)], now, { n: 3, k: q, sp: 0.18, ph: (t * 0.37) % 1, r: 1.6, a: 0.85 }); });
      row(SKYF, FAIR, 88); row(EARTH, LAMP, 175); row(UNDER, '150,160,204', 262);
    },
    ledge({ s, now }) {
      sky(0.8); hills(214, L, R, 0.5); const k = ramp(s, 0.3, 6.8), Y = 186; g.fillStyle = '#060914'; g.fillRect(L, 214, R - L, 300); // 两边是悬崖，中间一根窄窄的木头：手里护着火，抖着，一步步走过去
      for (const e of [-1, 1]) { const X = (x) => 200 + e * x; poly([[X(108), Y], [X(700), Y - 6], [X(700), 460], [X(150), 460], [X(134), 268], [X(114), 232]], '#1a2546', PALE, 0.9, 1.5); g.beginPath(); for (let n = 0; n < 5; n++) { g.moveTo(X(126 + n * 9), Y + 14 + n * 15); g.lineTo(X(164 + n * 11), Y + 12 + n * 15); } ink(PALE, 0.28, 0.9); } box(84, Y - 3, 232, 8, '#5a4030', CLAY, 1, 1.5); seg(90, Y + 1, 310, Y + 1, CLAY, 0.4, 0.8); tileHouse(376, Y - 3, 62, 48, ramp(s, 5, 7));
      for (let n = 0; n < 16; n++) { const t = (now * 0.5 + n * 0.137) % 1, y = 78 + ((n * 29) % 90), x = 560 - t * 760; path([[x, y], [x - 20, y - 3], [x - 46, y + 2]]); ink(PALE, 0.45 * Math.sin(Math.PI * t), 1.2); } for (let n = 2; n >= 0; n--) { const q = cl(k * 1.35 - n * 0.17), x = lerp(20 - n * 6, 322 - n * 38, q), on = x > 88 && x < 312, y = Y - 12 + (on ? Math.sin(now * 17 + n) * 0.9 : 0) - step(now * 0.7 + n, q > 0 && q < 1) * 0.5; light(x, y, 7.4, LAMP, 1); if (n === 0) lamp(x + 28, y + 4, 0.9, now + Math.sin(now * 5) * 0.2, 1); }
    },
    within({ s, now }) {
      const H = 226; scene(H, 0.9, 0.6); // 三个站着不动的人；金光进到他们里头，他们就动手了
      [82, 200, 318].forEach((x, n) => { const k = ramp(s, 0.4 + n * 1.1, 2 + n * 1.1), w = ramp(s, 2 + n * 1.1, 2.8 + n * 1.1), y = 200 - Math.abs(Math.sin(now * 3 + n)) * 3 * w; if (k < 1) { const Y = lerp(-20, 200, k); haze(x, Y, 34, 0.8); light(x, Y, 4.6, GOLD, 1); } flow((t) => [x + Math.sin(t * 7 + n) * 3, lerp(-40, 186, t)], now, { n: 7, k, sp: 0.2, ph: n * 0.2, r: 1.5, a: 0.7 }); haze(x, 200, 64, 0.8 * w);
        if (n === 0) { for (let m = 0; m < 4; m++) { const X = x + 20 + m * 14, u = ramp(s, 2.6 + m * 0.9, 4 + m * 0.9); ell(X, H + 12, 7, 3.4 * (0.4 + 0.6 * u)); fill('#5a4030'); ink(CLAY, 0.4 + 0.6 * u, 1.2); if (u > 0) { seg(X, H + 10, X, H + 10 - 13 * u, '150,196,128', 1, 1.6); K.leaf(X, H + 3, -0.6, 0.5 * u, '150,196,128'); K.leaf(X, H + 3, -2.5, 0.5 * u, '150,196,128'); } } at(x + 6, 206, -0.5 - 0.9 * Math.max(0, Math.sin(s * 3)) * w, () => { seg(0, 0, 40, 10, CLAY, 1, 2.8); poly([[38, 6], [46, 8], [43, 26], [37, 24]], '#5a6488', IRON, 1, 1.2); }); }
        if (n === 1) { const u = w * (0.3 + 0.7 * cl((s - 3.4) / 3.4)); for (let m = 0; m < 3; m++) for (let j = 0; j < 3 - m; j++) if (m + j * 0.3 < 0.4 + u * 2.8) box(x + 20 + m * 11 + j * 22, H + 4 - m * 14, 21, 13, '#33416f', LAMP, 1, 1.3); }
        if (n === 2) lamp(x + 36, H + 8, 1.15, now, w);
        light(x, y, 10, LAMP, lerp(0.5, 1, k)); if (k >= 1) light(x, y, 10, '255,226,150', 0.95); }); far(now);
    },
    crooked({ s, now }) {
      sky(0.6); hills(150, L, R, 0.6); ground(152, 0.3); const k = ramp(s, 0.4, 6.6); // 四周的路又弯又缠，红的人一路吵；他们排成一行，笔直走过去
      [[0, 176, 9, 3.1], [2, 252, 10, 2.6], [1, 160, 6, 4.1]].forEach(([ph, y0, A, w], m) => { const f = (x) => y0 + Math.sin(x * 0.02 * w * 0.6 + ph) * A + Math.sin(x * 0.051 + ph * 2) * A * 0.7, P = []; for (let x = L; x <= R; x += 8) P.push([x, f(x)]); path(P); ink('74,46,54', 1, 10); path(P); ink(RED, 0.35, 1); [[30, 1], [150, -1], [270, 1], [372, -1], [-70, 1], [470, -1], [570, 1]].forEach(([x, e], n) => { const X = x + e * Math.sin(now * 0.8 + n + m) * 12 + m * 23; haze(X + 7, f(X) - 5, 30, 0.45, RED); light(X, f(X) - 5, 5.4, RED, 1); if ((n + m) % 3 === 0) { light(X + 14, f(X + 14) - 8, 4, RED, 1); light(X + 27, f(X + 27) - 3, 4.8, RED, 1); light(X + 9, f(X + 9) + 7, 3.4, RED, 1); } if (Math.sin(now * 3 + n * 2 + m) > -0.2) for (const d of [-3, 0, 3]) seg(X - 9, f(X) - 5 + d, X - 13, f(X) - 5 + d * 1.6, RED, 0.9, 1.3); }); });
      box(L, 204, R - L, 20, '#2f3d6c', LAMP, 0.95, 1.4); for (let n = 0; n < 40; n++) seg(L + n * 31, 204, L + n * 31, 224, LAMP, 0.18, 0.8); for (let n = 0; n < 7; n++) { const x = lerp(-60, 330, k) - n * 34, y = 208 - step(now + n * 0.8, k < 1); haze(x, y, 34, 0.8, FAIR); light(x, y, 7, '255,250,236', 1); }
    },
    stars({ s, now }) {
      sky(1); hills(140, L, R, 1); g.fillStyle = '#0a0f20'; g.fillRect(L, 138, R - L, 400); for (let n = 0; n < 5; n++) { g.beginPath(); for (let x = L; x <= R; x += 20) g.lineTo(x, 156 + n * 25 + Math.sin(x * 0.012 + n * 1.7) * 8); ink(PALE, 0.22, 0.9); } // 地上一片黑；一个一个亮起来，像把天上的星铺到了地上，手里各拿着一卷
      NIGHT.forEach(([x, y], n) => { const u = 0.4 + ((n * 0.618) % 1) * 5, q = ramp(s, u, u + 1), z = lerp(0.7, 1.15, (y - 150) / 112); if (q < 0.02) { ell(x, y, 1.8, 1.8); fill('rgba(90,104,146,0.8)'); return; } haze(x, y, 52 * z, 0.75 * q, FAIR); seg(x - 13 * z * q, y, x + 13 * z * q, y, FAIR, 0.55 * q, 0.9); seg(x, y - 13 * z * q, x, y + 13 * z * q, FAIR, 0.55 * q, 0.9); light(x, y, 5 * z, '255,250,236', q); if (x > -10 && x < 410 && n % 2) fade(q, () => letter(x + 2, y + 15 * z, 30, 0, 0.95 * z)); });
    },
    track({ s, now }) {
      const d = ramp(s, 3.6, 7), H = 176, yS = H - 22 * d + 6; sky(1 - 0.5 * d); dawn(0.75 * d); haze(330, H - 14, 150, 0.95 * d); rays(330, yS, 24, 58, now, d); light(330, yS, 16, GOLD, d); hills(H, L, 250, 0.9); g.fillStyle = '#111a33'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, PALE, 0.7, 1.2); const k = lerp(0.34, 1, ramp(s, 0.2, 4.8)), f = (t) => [lerp(-140, 322, t), lerp(262, 194, t) + Math.sin(t * 6) * 6]; road((t) => f(lerp(-0.5, 1.02, t)), (t) => lerp(20, 7, t), { n: 34 }); // 天亮时回头看：他跑过的路上，每个脚印旁都亮起一个人
      for (let n = 0; n < 13; n++) { const t = 0.3 + n * 0.052, [x, y] = f(t); if (t > k) break; const q = ramp(s, 3 + n * 0.16, 4.6 + n * 0.16); ell(x, y + (n % 2 ? 4 : -3), 4, 2); fill(`rgba(${PAUL},0.9)`); if (q > 0) { const yy = y + (n % 2 ? 24 : -26) * q; haze(x, yy, 26, 0.6 * q); light(x, yy, 5.8, '255,232,176', q); } } const [x, y] = f(k); me(x, y - 9 - step(now * 1.6, k < 1) * 1.6, 9, now);
    },
    libation({ s, now }) {
      const H = 234, k = ramp(s, 1, 3), po = cl((s - 2.4) / 4.6), pq = cl((s - 2.3) * 1.4), tip = 1.25 * k; scene(H, 0.7, 0.4); K.altar(222, H + 8, 118, 86, now, 0.75 + 0.25 * po); // 祭坛上已经摆着祭物、烧着火；壶倾过来，橙色的酒浇在上面
      for (const x of [182, 262]) loaf(x, 156, 1.35); haze(222, 120, 150, 0.6 * po, PAUL); at(136, 78, tip, () => { g.beginPath(); g.moveTo(-9, -36); g.quadraticCurveTo(2, -44, 17, -42); g.quadraticCurveTo(9, -34, 9, -28); g.bezierCurveTo(32, -14, 28, 22, 11, 34); g.lineTo(-11, 34); g.bezierCurveTo(-28, 22, -32, -14, -9, -28); g.closePath(); fill('#5e3a28'); ink(CLAY, 1, 1.9); g.beginPath(); g.moveTo(-9, -32); g.bezierCurveTo(-34, -38, -36, -6, -24, 2); ink(CLAY, 1, 3.2); for (const v of [-10, -4, 20]) { g.beginPath(); g.ellipse(0, v, v === 20 ? 21 : 25, 4, 0, 0.15, Math.PI - 0.15); ink(CLAY, 0.55, 1); } });
      const [sx, sy] = [136 + Math.cos(tip) * 17 + Math.sin(tip) * 42, 78 + Math.sin(tip) * 17 - Math.cos(tip) * 42]; if (pq > 0) { const f = (t) => [lerp(sx, 220, t ** 0.7), lerp(sy, 146, t * t)], P = []; for (let n = 0; n <= 16; n++) if (n / 16 <= pq) P.push(f(n / 16)); if (P.length > 1) { path(P); ink(PAUL, 0.35, 11); path(P); ink('250,170,96', 1, 5); } flow(f, now, { n: 6, k: pq, sp: 0.8, r: 1.6, c: '255,232,196' }); } if (po > 0) for (const [x, w] of [[182, 0.2], [200, 0.5], [236, 0.35], [262, 0.1]]) { g.beginPath(); g.moveTo(x, 157); g.quadraticCurveTo(x + 2, 172, x - 1, 158 + 60 * cl(po * 1.4 - w)); ink('250,170,96', 0.9, 3); }
      me(96, 98, 10, now); [[40, 244], [70, 252], [340, 246], [370, 236], [312, 254]].forEach(([x, y]) => one(x, y, 6.4, LAMP, 1, 0.2)); far(now);
    },
    dance({ s, now }) {
      const H = 210, k = ramp(s, 0.2, 3), N = 14, tt = now * 0.35; scene(H, 1, 0.6); haze(200, 214, 60 + 150 * k, 0.8 * k); for (const x of [-120, -30, 430, 520]) tileHouse(x, H, 76, 54, 0.8); torch(44, H + 6, 1.4, now); torch(352, H + 6, 1.4, now, 1, 2); // 他在当中，大家围着他转圈跳
      const P = Array.from({ length: N }, (_, n) => { const a = (n / N) * TAU + tt; return [200 + Math.cos(a) * lerp(150, 104, k), 218 + Math.sin(a) * lerp(20, 32, k) - Math.abs(Math.sin(now * 3.4 + n * 1.3)) * 11 * k, Math.sin(a)]; }), dot = ([x, y]) => { light(x, y, 6.6, LAMP, 1 - k); light(x, y, 7.2, '255,232,176', k); }; P.filter((q) => q[2] < 0).forEach(dot); me(200, 214 - Math.abs(Math.sin(now * 3.4)) * 14 * k, 12, now); P.filter((q) => q[2] >= 0).forEach(dot);
    },
    news({ s, now }) {
      sky(1); hills(186, L, R, 0.8); ground(190, 0.4); const f = (t) => [lerp(98, 316, t), 238 - 34 * ease(t) + Math.sin(t * 6) * 6], k = ramp(s, 0.6, 3.8), b = ramp(s, 4.2, 7.2); colony(320, 196, 0.6, 0.8); road(f, (t) => lerp(13, 6, t)); box(-36, 126, 130, 112, '#151e39', PALE, 1, 1.7); box(-44, 117, 146, 10, '#2a3966', PALE, 1, 1.3); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(-36, 126 + r * 23); g.lineTo(94, 126 + r * 23); } ink(PALE, 0.18, 0.9); wallRing(4, 160); chain(4, 172, 32, 216, 9); haze(42, 212, 90, 0.5 * b); me(42, 212, lerp(9, 12, b), now);
      // 提摩太沿大路去，到了城门口，再把他们的消息带回来
      const t = b > 0 ? 1 - b * 0.94 : k, [x, y] = f(t); people([[290, 214, 1], [312, 220, 2], [336, 214, 3], [358, 221, 4]], now, 1, 5.4); if (b > 0) flow((u) => f(1 - u), now, { n: 9, k: b, sp: 0.2, c: LAMP, r: 1.8 }); for (let n = 0; n < 16; n++) if (n / 16 < k) { const [a, c] = f(n / 16); ell(a, c + (n % 2 ? 4 : -2), 2.6, 1.3); fill(`rgba(${TIM},0.8)`); } if (b > 0.05) letter(x + 17, y - 16, 22, -0.2, 0.9); one(x, y - 9 - step(now, k < 1 || (b > 0 && b < 1)), 8, TIM);
    },
    own({ s, now }) {
      const H = 212, X = [[36, 60, 48], [106, 58, 54], [294, 58, 54], [364, 60, 48]]; scene(H, 0.8, 0.6); X.forEach(([x, w, h], n) => tileHouse(x, H, w, h, 1 - 0.9 * ramp(s, 2.2 + n * 0.5, 3.6 + n * 0.5))); for (const x of [-60, -150, 460, 550]) tileHouse(x, H, 74, 52, 0.15); // 人一个个提着自己的东西回自己屋去；只剩绿的那一点还守在他旁边
      X.forEach(([x, w], n) => { const k = ramp(s, 0.4 + n * 0.5, 3 + n * 0.5), a = [[150, 236], [172, 254], [232, 254], [254, 236]][n], xx = lerp(a[0], x - w * 0.16, k), yy = lerp(a[1], H - 9, k); if (k < 0.98) { light(xx, yy - step(now + n, k > 0), lerp(6.6, 5, k), LAMP, 1); sack(xx + (x < 200 ? 13 : -13), yy + 9, 0.55); } }); const q = ramp(s, 3.6, 6); haze(208, 222, 110, 0.55 * q, TIM); one(lerp(232, 220, q), 224, lerp(7, 9.5, q), TIM); me(190, 224, 11, now);
    },
    son({ s, now }) {
      const H = 190; sky(1); K.palm(20, H, 60, 0.6); hills(H, L, R, 0.8); ground(H, 0.5); g.fillStyle = '#2b2531'; g.fillRect(L, 206, R - L, 60); for (let n = 0; n < 5; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, 212 + n * 12 + Math.sin(x * 0.03 + n) * 1.6); ink(CLAY, 0.45, 1.2); } const k = ramp(s, 0.2, 7), x = lerp(96, 336, k); // 保罗在前头撒种，提摩太踩着他的脚印跟在后头；走过的地方长出苗
      for (let n = 0; n < 24; n++) { const X = n * 14, q = cl((x - 62 - X) / 60); if (X > x - 16) break; ell(X, 230 + (n % 2 ? 4 : -3), 3.6, 1.8); fill(`rgba(${PAUL},0.8)`); if (q > 0) for (const d of [-20, 18]) { const Y = 232 + d; seg(X, Y, X, Y - 13 * q, '150,196,128', 1, 1.6); K.leaf(X, Y - 8 * q, -0.7, 0.55 * q, '150,196,128'); K.leaf(X, Y - 8 * q, -2.4, 0.55 * q, '150,196,128'); } }
      me(x, 220 - step(now, k < 1), 11, now); K.basket(x + 24, 236, 11); if (k < 1) for (let n = 0; n < 8; n++) { const t = (now * 0.9 + n / 8) % 1; ell(x + 16 + t * 28, 214 - Math.sin(Math.PI * t) * 18 + t * 26, 1.6, 1.6); fill(`rgba(${FAIR},${1 - t * 0.6})`); } one(x - 44, 224 - step(now + 0.5, k < 1), 7.6, TIM);
    },
    wait({ s, now, half }) {
      const H = 228, k = ramp(s, 1.6, 3.8), go = ramp(s, 3.8, 6.8), D = 312; cell(H, { half, slit: [58, 62] }); wallRing(44, 136); chain(44, 148, 120, 214, 16); me(130, 210, 11, now); // 门一开，提摩太就背上行囊出发；保罗自己的脚印，也已经朝着门去
      door(D, H, 74, 134, { open: k, glow: 0.35 + 0.65 * k }); const x = lerp(196, D + 8, go), y = 214 - 10 * go - step(now, go > 0 && go < 1), z = lerp(1, 0.7, go); if (go > 0) for (let n = 0; n < 7 * go; n++) { ell(204 + n * 15, 236 - n, 3, 1.5); fill(`rgba(${TIM},0.8)`); } one(x, y, 9 * z, TIM); at(x + 15 * z, y + 10, 0, () => { g.scale(z, z); seg(4, 6, 4, -40, CLAY, 1, 2.6); }); sack(x - 16 * z, y + 12 * z, 0.62 * z); const q = ramp(s, 5.4, 7.4); for (let n = 0; n < 8; n++) if (n / 8 < q) { ell(152 + n * 17, 250 - n * 1.2 + (n % 2 ? 3 : -3), 3.4, 1.8); ink(PAUL, 0.95, 1.3); } guard(372, 252, 1);
    },
    serve({ s, now, half }) {
      const H = 226, done = s >= 7.6, n = Math.min(3, Math.floor(s / 1.9)), f = (s - n * 1.9) / 1.9, t = done ? 0.4 : f < 0.5 ? ease(f * 2) : 1 - ease((f - 0.5) * 2), x = lerp(334, 250, t), y = 214 - step(now, t > 0.02 && t < 0.98 && !done), have = n + (f > 0.5 ? 1 : 0); cell(H, { half, slit: [58, 60] }); wallRing(36, 136); chain(36, 148, 92, 212, 14); door(362, H, 50, 116, { open: 0.7, glow: 0.45 }); table(176, 198, 120, 38); // 以巴弗提一趟趟把东西送进来：饼、水、灯、一床毯子
      const item = [(X, Y) => { loaf(X - 7, Y, 1.4); loaf(X + 9, Y, 1.4); }, (X, Y) => jar(X, Y, 32, 1), (X, Y) => lamp(X, Y, 0.95, now), (X, Y) => cloth(X, Y)], pos = [[140, 197], [174, 196], [220, 196], [98, 244]]; item.forEach((it, m) => { if (m < have || done) it(...pos[m]); }); if (!done && f <= 0.5) item[n](x - 24, y + 10); haze(104, 210, 80, 0.4 * ramp(s, 4, 7)); me(100, 208, 11, now); one(x, y, 9.5, EPA);
    },
    worry({ s, now }) {
      sky(0.8); K.moon(196, 42, 0.8, 0); hills(176, 230, R, 0.6); g.fillStyle = '#111a33'; g.fillRect(236, 174, R, 30); colony(336, 184, 0.6, 0.5); water(1, 6, 0.06, 176); poly([[L, 330], [L, 194], [86, 194], [132, 204], [146, 226], [158, 330]], '#18233f', PALE, 0.9, 1.4); tileHouse(30, 196, 128, 92, 0); box(44, 128, 38, 42, '#0a1020', CLAY, 1, 1.5); poly([[82, 128], [98, 124], [98, 176], [82, 170]], '#5a3d26', CLAY, 1, 1.3); poly([[44, 128], [28, 124], [28, 176], [44, 170]], '#5a3d26', CLAY, 1, 1.3); // 海两边的人互相挂着：他在窗口坐不住，那边的人也睡不着
      haze(63, 150, 70, 0.6, EPA); light(63 + Math.sin(now * 1.7) * 9, 151, 8.5, EPA, 1); const k = ramp(s, 0.6, 4), f = (t) => [lerp(84, 316, t), lerp(142, 170, t) - Math.sin(Math.PI * t) * 58], h = (t) => { const [a, b] = f(1 - t); return [a, b + 6 + Math.sin(Math.PI * t) * 20]; }; flow(f, now, { n: 12, k, sp: 0.16, c: '150,230,222', r: 2.2 }); flow(h, now, { n: 12, k: ramp(s, 2.4, 5.6), sp: 0.16, c: LAMP, r: 2.2 }); [[290, 194], [312, 200], [338, 196], [362, 201], [386, 195]].forEach(([x, y], n) => light(x + Math.sin(now * 1.6 + n * 2) * 4, y, 5.4, LAMP, 0.7 + 0.3 * Math.sin(now * 3 + n * 1.9)));
    },
    bed({ s, now, half, p, B }) {
      const H = 230, w = p.well, i = p.ill, a = lerp(lerp(0.75, 0.14, i), 1, w), r = lerp(lerp(8, 5, i), 10, w); cell(H, { half, slit: [40, 58], dawn: 0.8 * w }); // 木架床上一点光，几乎只剩一圈；后来上头的金光落到他身上
      haze(250, 20, 130, 0.9 * w); flow((t) => [250 + Math.sin(t * 7) * 6, lerp(-40, 172, t)], now, { n: 12, k: w, sp: 0.24 }); for (const x of [168, 332]) box(x - 5, 194, 10, 44, '#4a3428', CLAY, 1, 1.3); box(160, 200, 180, 11, '#5a4030', CLAY, 1, 1.5); poly([[166, 200], [170, 191], [332, 191], [336, 200]], '#4c5068', LAMP, 0.9, 1.2); for (let n = 0; n < 15; n++) seg(176 + n * 11, 192, 174 + n * 11, 199, LAMP, 0.35, 0.8);
      haze(250, 178, 76, 0.7 * w, EPA); light(250, 178, r, EPA, a); ring(250, 178, 9.5, EPA, 0.85 * i * (1 - w), 1.3); box(352, 190, 34, 46, '#26335a', PALE, 1, 1.2); lamp(372, 190, 0.85, now, lerp(lerp(1, 0.35, i), 1, w)); bowl(300, 250, 15, '150,196,240');
      // 忧愁像墙上的黑影，一层又一层往保罗身上盖；第二层还没盖住他就退了
      const e1 = ramp(s, 0.6, 3), e2 = w > 0.01 || B.p.well ? 1 - w : ramp(s, 3, 6.4); for (const [k, x1, m] of [[B.p.well ? 1 : e1, 62, 0], [e2, 148, 1]]) { if (k < 0.02) continue; g.beginPath(); g.moveTo(L, -400); for (let y = -60; y <= 300; y += 10) g.lineTo(lerp(-60, x1, k) + Math.sin(y * 0.035 + now * 0.9 + m * 2) * 9 + Math.sin(y * 0.09 - now * 0.7) * 4, y); g.lineTo(L, 300); g.closePath(); fill(m ? 'rgba(2,3,9,0.72)' : 'rgba(2,3,9,0.6)'); ink(IRON, 0.35, 1.2); } me(100, 214, lerp(10, 11, w), now, lerp(1, 0.55, e2));
    },
    sail({ s, now }) {
      const d = ramp(s, 2, 7), x = lerp(92, 222, ease(cl(s / 7))); sky(1 - 0.3 * d); dawn(0.45 * d); hills(174, 220, R, 0.8); g.fillStyle = '#111a33'; g.fillRect(230, 172, R, 32); colony(332, 182, 0.64, 1); haze(332, 172, 100, 0.6 * d); water(1, 7, 0.07, 176); // 船把他送回去；这边岸上的人看着，心里轻了
      poly([[L, 380], [L, 212], [22, 212], [48, 226], [56, 250], [60, 380]], '#18233f', PALE, 0.9, 1.4); me(16, 201, lerp(8, 11, d), now); voyage(x, 212, 0.9, now, 1); const b = Math.sin(now * 1.1) * 1.6; one(x - 12, 192 + b, 7.6, EPA); letter(x + 14, 194 + b, 24, 0, 0.9); [[286, 192], [308, 198], [334, 193], [360, 199], [384, 193]].forEach(([a, c], n) => light(a, c - Math.abs(Math.sin(now * 3 + n)) * 5 * d, 5.4, LAMP, 1)); for (let n = 0; n < 5; n++) seg(x - 66 - n * 15, 222 + (n % 2) * 5, x - 56 - n * 15, 222 + (n % 2) * 5, LAMP, 0.7 * (1 - n / 6), 1.4);
    },
    welcome({ s, now }) {
      const H = 212; sky(1); hills(H - 4, L, R, 0.8); ground(H, 0.5); box(L, 128, R - L, H - 126, '#1b274a', LAMP, 0.9, 1.4); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(L, 128 + r * 14); g.lineTo(R, 128 + r * 14); for (let n = 0; n < 42; n++) { g.moveTo(L + n * 30 + (r % 2) * 14, 128 + r * 14); g.lineTo(L + n * 30 + (r % 2) * 14, 114 + r * 14); } } ink(LAMP, 0.16, 0.8); for (const x of [-140, 40, 360, 540]) { box(x - 24, 104, 48, H - 102, '#22305a', LAMP, 0.95, 1.4); box(x - 28, 96, 56, 9, '#2d3c6a', LAMP, 0.95, 1.2); } arch(200, H, 128, 142, { inside: 'rgba(250,196,110,0.55)' }); haze(200, 170, 100, 0.5, '244,176,96'); // 城门大开，两边的人都迎出来；青的那一点走过去，走到哪里哪里亮
      const k = ramp(s, 0.4, 5.6), y = lerp(290, 202, k), G = ramp(s, 1, 6); poly([[172, H], [228, H], [276, 330], [124, 330]], '#2b3452', PALE, 0.8, 1.2); for (let n = 0; n < 5; n++) seg(170 - n * n * 2.4, 220 + n * 14, 230 + n * n * 2.4, 220 + n * 14, PALE, 0.25, 0.9); [[156, 222], [146, 236], [128, 226], [116, 244], [98, 232], [84, 252], [66, 236], [244, 222], [254, 236], [272, 226], [284, 244], [302, 232], [316, 252], [334, 236]].forEach(([x, yy], n) => { const q = cl((yy + 26 - y) / 30) * G, j = Math.abs(Math.sin(now * 3.2 + n * 1.7)) * 8 * q; haze(x, yy - j, 34, 0.6 * q); light(x, yy - j, 6.6, LAMP, 1 - q); light(x, yy - j, 7.2, '255,232,176', q); }); haze(200, y, 90, 0.5, EPA); one(200, y - step(now, k < 1), 10, EPA); far(now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
