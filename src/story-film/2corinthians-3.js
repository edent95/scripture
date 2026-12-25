// 《哥林多后书》第 3 章的画面：人就是信；字句与灵；摩西的石版与荣耀；帕子；从荣耀到荣耀。
// 谁是哪种光照第 1 章；摩西 = 金光加一根杖（照出埃及记）。帕子只画一块布挂在光的前面，移开，不裹在光上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { rollEnd } from './1corinthians-1.js';
import { ASH, BRONZE, CLAY, FAIR, LEAF, PAUL, TILE, TIM, kor } from './2corinthians-1.js';

export const BEATS = [
  { at: '需要拿推荐信给你们', set: 'carry', dur: 7.5, p: {} },
  { at: '所有人都知道、都在读的', set: 'rows', dur: 8, p: {} },
  { at: '而是写在肉做的心版上', set: 'hearts', dur: 8, p: {} },
  { at: '我们够资格是出于上帝', set: 'fill', dur: 7, p: {} },
  { at: '字句叫人死，灵叫人活', set: 'breath', dur: 8, p: {} },
  { at: '以色列的子孙因为摩西脸上的荣耀', set: 'sinai', dur: 8, p: { fade: 0 } },
  { at: '是正在被废去的', set: 'sinai', dur: 6.5, p: { fade: 1 } },
  { at: '更加满有荣耀了', set: 'spring', dur: 8, p: {} },
  { at: '因为这超越的荣耀', set: 'sunup', dur: 8, p: {} },
  { at: '大大地放胆直说', set: 'bold', dur: 7, p: {} },
  { at: '摩西把帕子蒙在脸上', set: 'cloth', dur: 7.5, p: {} },
  { at: '同一层帕子还留着没有揭开', set: 'reading', dur: 7, p: { open: 0 } },
  { at: '帕子就除去了', set: 'reading', dur: 7, p: { open: 1 } },
  { at: '哪里就有自由', set: 'free', dur: 7.5, p: {} },
  { at: '像从镜子里观看主的荣耀', set: 'mirror', dur: 8.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), sinai: { fade: 0 }, reading: { open: 0 } };

/** 一块挂着的布：上边从 (x0, y) 到 (x1, y)，高 h，有褶、有边纹 */
export const drape = (K, x0, x1, y, h, now, { a = 0.96, c = '#54443c', line = '236,214,180', n = 9 } = {}) => { const { path, ink, fill, g, seg } = K, w = x1 - x0, B = (t) => [lerp(x0, x1, t), y + h + Math.sin(t * n * 3.1 + now * 0.9) * 3 + Math.sin(now * 0.7) * 1.4]; const P = [[x0, y]]; for (let m = 0; m <= 30; m++) { const t = m / 30; P.push([lerp(x0, x1, t), y + Math.sin(t * Math.PI * n) ** 2 * Math.min(5, 90 / Math.max(20, w) * 6)]); } const Q = []; for (let m = 30; m >= 0; m--) Q.push(B(m / 30)); path([...P, ...Q]); g.closePath(); g.save(); g.globalAlpha *= a; fill(c); g.restore(); ink(line, 0.95, 1.6); for (let m = 1; m < n; m++) { const t = m / n, [bx, by] = B(t); g.beginPath(); g.moveTo(lerp(x0, x1, t), y + 3); g.quadraticCurveTo(lerp(x0, x1, t) + 3, y + h * 0.5, bx, by - 2); ink(line, 0.4, 1); } for (const d of [9, 14]) { path(Q.map(([x, yy]) => [x, yy - d])); ink(line, 0.6, 1); } for (let m = 0; m <= 18; m++) { const [bx, by] = B(m / 18); seg(bx, by, bx, by + 5, line, 0.8, 1); } };

const sets = (K0) => {
  const K = kor(K0), { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, dawn, water, wheat, haze, ground, scene, fade, poly, box, lamp, letter, inkpot, papyrus, table, rays, rock, flow, tileHouse, door, stoa, clouds, me, one, far, step, stream, wallRoom, town, slab, bub, leaf, openJar } = K;
  return {
    carry({ s, now }) {
      // 别人在门口递上一卷卷推荐信，保罗空着手来，门也给他开了
      const H = 224, k = ramp(s, 0.2, 2.6), p = ramp(s, 3, 5.4), o = ramp(s, 4.6, 6.2); scene(H, 0.9, 0.6); town(H, 0.5); box(236, 78, 200, H - 78, '#1c2849', PALE, 1, 1.8); poly([[229, 80], [243, 63], [429, 63], [443, 80]], TILE, CLAY, 1, 1.6); door(296, H, 50, 104, { open: 0.15 + 0.85 * Math.max(o, 0.2 * k), glow: 0.35 + 0.6 * o }); box(368, 118, 28, 26, 'rgba(250,196,110,0.7)', CLAY, 1, 1.4);
      for (let n = 0; n < 3; n++) { const q = ramp(s, 0.2 + n * 0.3, 2.4 + n * 0.3); const x = lerp(40 - n * 40, 262 - n * 34, q); one(x, 246 + (n % 2) * 8, 6.4); letter(x + 4, 230 + (n % 2) * 8, 34, -0.12, 1.25); } const x = lerp(-60, 118, p); me(x, 246 - step(now, p > 0 && p < 1), 9.4, now); haze(200, 246, 50, 0.2 * o);
    },
    rows({ s, now }) {
      // 众人在他的光里站成一行一行，像信上的字；路过的人都停下来看
      const H = 214; scene(H - 40, 0.8, 0.6); ground(176, 0.4); const k = ramp(s, 0.6, 4.4); haze(200, 168, 220, 0.75 * k, PAUL); fade(k, () => { box(92, 106, 228, 126, 'rgba(92,74,66,0.85)', FAIR, 0.9, 1.4); for (let n = 1; n < 9; n++) seg(92, 106 + n * 14, 320, 106 + n * 14, FAIR, 0.08, 0.8); rollEnd(K, 320, 169, 128, 7.5, '#6b5c5a'); }); K.colony(-150, 178, 0.6, 0.5); K.colony(560, 178, 0.6, 0.5); let id = 0; for (let r = 0; r < 4; r++) { let x = 108; const y = 128 + r * 28, seq = [[4, 3, 3], [2, 5, 3], [3, 2, 4], [4, 3]][r]; for (const w of seq) { for (let m = 0; m < w; m++) { const n = id++, q = ramp(s, 0.3 + (n % 9) * 0.26, 2.6 + (n % 9) * 0.26), t = n * 2.4; one(lerp(200 + Math.cos(t) * (150 + (n % 5) * 22), x, q), lerp(206 + Math.sin(t) * 50, y + Math.sin(n * 2.7) * 2.6, q), 4.6 + (n % 3) * 0.6, LAMP, 0.5 + 0.5 * q); if (m) seg(x - 13 + 5, y, x - 5, y, GOLD, 0.7 * ramp(s, 4.4, 6), 1.2); x += 14; } x += 14; } } me(62, 204, 11, now); [[24, 244], [330, 246], [366, 232], [120, 256], [270, 256], [-30, 240], [430, 246]].forEach(([a, b], n) => { const q = ramp(s, 3.6 + n * 0.2, 5.6 + n * 0.2); one(lerp(a < 200 ? a - 70 : a + 70, a, q), b, 6, LAMP, 0.85); });
    },
    hearts({ s, now }) {
      // 左边冷冷的石版、墨水罐；右边金色的笔画一笔一笔写进一群人里去
      const H = 224; scene(H, 0.8, 0.5); const c = ramp(s, 1.6, 4); fade(1 - 0.5 * c, () => { slab(56, H, 68, 104, { seed: 3 }); slab(122, H + 4, 62, 92, { seed: 9 }); inkpot(170, H + 8, 1); }); const P = [[232, 128], [262, 108], [298, 120], [330, 106], [356, 132], [322, 152], [286, 158], [248, 166], [262, 196], [300, 190], [336, 184], [362, 204]], k = cl((s - 1.2) / 5.8) * (P.length - 1); haze(300, 156, 150, 0.35 + 0.55 * c); const D = []; for (let m = 0; m <= k * 8; m++) { const u = m / 8, i = Math.min(P.length - 2, Math.floor(u)), t = u - i; D.push([lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t) + Math.sin(t * Math.PI * 2) * 5]); } if (D.length > 1) { path(D); ink(GOLD, 0.3, 9); path(D); ink('255,232,170', 1, 3); if (s < 7) light(...D.at(-1), 5, GOLD, 1); } P.forEach(([x, y], n) => { const q = cl(k - n + 0.5); one(x, y, 6.6, LAMP, 1 - 0.8 * q); light(x, y, 7, '255,236,196', q); }); me(200, 250, 8.4, now); far(now);
    },
    fill({ s, now }) {
      // 一只空罐子，自己什么也倒不出来；金光从上面落下，把它装满
      const H = 226, k = ramp(s, 1.4, 5.6); scene(H, 0.8, 0.6); town(H, 0.4); stream((t) => [200 + Math.sin(t * 6) * 4, lerp(-70, 98, t)], ramp(s, 0.6, 1.6), now, { w: 6, a: 1 - 0.7 * ramp(s, 5.6, 6.8) }); openJar(200, H + 6, 132, k, now, 0); haze(200, 160, 170, 0.6 * k); for (const [x, h] of [[84, 58], [118, 42], [300, 50]]) openJar(x, H + 10, h, 0, now, 1); me(140, 248, 9.4, now); one(262, 250, 6, TIM); far(now);
    },
    breath({ s, now }) {
      // 石版的影子里草都枯了；一阵金色的风吹过去，枯枝发芽，地上长出绿来
      const H = 220; scene(H, 0.8, 0.6); const k = ramp(s, 1, 6.4), X = lerp(-60, 420, k); haze(80, H + 26, 90, 1, '4,5,12'); rock(30, H + 14, 62, 62); at(82, H + 13, -0.42, () => slab(0, 0, 46, 74, { seed: 6, c: PALE })); at(116, H + 18, -0.5, () => slab(0, 0, 42, 66, { seed: 9, c: PALE })); for (let n = 0; n < 11; n++) { const x = -20 + n * 15; at(x, H + 18 + (n % 3) * 9, (n % 2 ? 1 : -1) * (0.35 + (n % 3) * 0.12), () => wheat(0, 0, 26, now, 0.8, '150,140,140')); }
      for (let n = 0; n < 26; n++) { const x = 150 + ((n * 0.618) % 1) * 300, y = H + 12 + ((n * 0.381) % 1) * 34, q = cl((X - x + 40) / 60); if (q < 1) at(x, y, 0.9 * (n % 2 ? 1 : -1), () => wheat(0, 0, 22, now, 0.5 * (1 - q), ASH)); if (q > 0) wheat(x, y, 34 * q, now, 1, '170,212,140'); }
      g.beginPath(); g.moveTo(258, H + 4); g.quadraticCurveTo(262, 170, 256, 130); g.moveTo(258, 176); g.quadraticCurveTo(286, 150, 312, 98); g.moveTo(258, 156); g.quadraticCurveTo(230, 138, 214, 92); g.moveTo(256, 134); g.quadraticCurveTo(258, 100, 268, 66); g.moveTo(290, 144); g.lineTo(330, 126); g.moveTo(232, 136); g.lineTo(196, 126); ink('90,66,50', 1, 8); ink(CLAY, 0.9, 3); for (const [n, [x, y]] of [[312, 98], [304, 112], [330, 126], [312, 134], [268, 66], [264, 84], [214, 92], [220, 108], [196, 126], [214, 132], [262, 104], [286, 146], [240, 146], [318, 88], [208, 80]].entries()) { const q = cl((X - x + 10) / 70); if (q > 0) for (const e of [-0.9, 0.2, 1.4]) leaf(x, y, -1.4 + e + Math.sin(now + n) * 0.08, 1.15 * q, LEAF, 1); }
      for (let n = 0; n < 6; n++) { const D = []; for (let m = 0; m <= 26; m++) { const x = X - 190 + m * 9; D.push([x, 84 + n * 24 + Math.sin(x * 0.028 + n * 1.2 + now) * 9]); } path(D); ink(GOLD, 0.75 * Math.sin(Math.PI * cl(s / 7.6)), 2); } haze(270, 130, 150, 0.6 * k); one(350, 246, 6, LAMP, 0.4 + 0.6 * k); one(214, 252, 6, LAMP, 0.4 + 0.6 * k);
    },
    sinai({ s, now, p, B }) {
      // 摩西从山上下来，两块石版在身旁；光太亮，众人往后退。之后那光一点一点淡下去
      const k = B.p.fade ? 1 : ramp(s, 0.2, 4.4), f = ease(p.fade); sky(0.9 - 0.3 * k * (1 - f)); hills(196, L, R, 0.6); poly([[-160, 240], [-60, 150], [10, 96], [60, 20], [96, -14], [140, 8], [178, 70], [230, 120], [280, 186], [330, 240]], '#1a2444', PALE, 1, 1.7); g.beginPath(); for (const [a, b, c, d] of [[96, -10, 80, 60], [80, 60, 110, 130], [140, 12, 146, 80], [60, 24, 30, 110], [178, 74, 170, 150], [30, 110, 40, 180], [146, 80, 128, 170]]) { g.moveTo(a, b); g.lineTo(c, d); } ink(PALE, 0.4, 1.2); g.save(); g.translate(0, 26); g.scale(1, 0.8); clouds(0.75); g.restore(); ground(226); const x = lerp(140, 206, k), y = lerp(70, 226, k), z = lerp(1, 0.32, f); haze(x, y - 6, 190 * z, 0.95 * z); if (z > 0.7) rays(x, y - 6, 20, 58, now, (z - 0.7) * 3); light(x, y - 6, lerp(12, 7.6, f), GOLD, lerp(1, 0.72, f)); seg(x + 26, y + 10, x + 26, y - 46, CLAY, 1, 2.8); slab(x - 40, y + 10, 24, 38, { rows: 3, seed: 3 }); slab(x - 66, y + 12, 24, 38, { rows: 3, seed: 8 });
      [[290, 236], [312, 250], [334, 236], [356, 250], [380, 238], [402, 248], [440, 240], [480, 250]].forEach(([a, b], n) => { const back = k * 34 * (1 - f * 0.8); one(a + back - 18, b, 6, LAMP, 0.9); if (n < 5 && f < 0.5) seg(a + back - 18 - 9, b + 7, a + back - 18 - 17, b + 7, PALE, 0.5 * k, 1.2); });
    },
    spring({ s, now }) {
      // 石头缝里先是细细一股，跟着涌成一条大河，满了两岸
      const k = ramp(s, 0.6, 6.8), H = 176; sky(0.8 - 0.3 * k); hills(H, L, R, 0.8); ground(H, 0.5); poly([[-40, 200], [-10, 128], [36, 96], [86, 90], [124, 116], [140, 160], [150, 206]], '#26335a', PALE, 1, 1.7); path([[36, 98], [60, 130], [48, 170]]); ink(PALE, 0.4, 1.1); path([[86, 92], [96, 128], [118, 150]]); ink(PALE, 0.4, 1.1); const w = lerp(3, 40, k), f = (t) => [lerp(92, 560, t ** 0.9), lerp(146, 246, Math.min(1, t * 1.7) ** 0.7) + Math.sin(t * 9) * 5], A = [], C = [], e = ramp(s, 0, 2.4); for (let m = 0; m <= 40 * e; m++) { const t = m / 40, [x, y] = f(t), q = w * cl(t * 5 + 0.1); A.push([x, y - q * 0.5]); C.push([x, y + q * 1.1]); } haze(230, 220, 230, 0.85 * k); if (A.length > 2) { path([...A, ...C.reverse()]); g.closePath(); fill('rgba(236,190,98,0.95)'); ink('255,240,200', 1, 1.8); for (let n = 1; n < 5; n++) { const D = []; for (let m = 3; m <= 40 * e; m++) { const t = m / 40, [x, y] = f(t); D.push([x, y + w * (n / 5 * 1.6 - 0.5) * cl(t * 5) + Math.sin(m * 0.9 - now * 3 + n) * 1.6]); } if (D.length > 1) { path(D); ink('255,250,226', 0.75 * k, 1.3); } } } [[214, 178], [262, 184], [316, 186], [360, 180]].forEach(([x, y], n) => { const q = ramp(s, 3 + n * 0.5, 4.4 + n * 0.5); one(x, y, 6, LAMP, 1 - 0.8 * q); light(x, y, 6.6, '255,236,196', q); for (const d of [-12, 12]) wheat(x + d, y + 6, 24 * q, now, 1, '170,212,140'); });
    },
    sunup({ s, now }) {
      // 桌上一盏灯本来很亮；太阳升起来，灯还点着，却看不出它的光了
      const H = 210, k = ramp(s, 1.4, 6.4), y = lerp(240, 104, k); sky(1 - 0.95 * k); dawn(k); haze(250, y, 260, 0.95 * k); light(250, y, 34, GOLD, ramp(s, 1.2, 2.6)); hills(H - 4, L, R, 1 - 0.3 * k); ground(H - 4, 0.6); town(H + 6, 1 - k); box(82, 196, 60, 50, '#2b3a68', PALE, 1, 1.5); box(74, 189, 76, 9, '#33467a', PALE, 1, 1.3); haze(100, 164, 120, 0.95 * (1 - k), '244,176,96'); lamp(116, 189, 1.5, now, 1 - 0.55 * k); [[180, 244], [214, 236], [252, 248], [290, 238], [326, 246]].forEach(([x, yy]) => { light(x, yy, 6.4, LAMP, 1 - k * 0.7); light(x, yy, 6.6, '255,238,200', k * 0.8); }); me(40, 240, 8.6, now);
    },
    bold({ s, now }) {
      // 他站在柱廊台阶上，敞开了讲，声音散开，一直传到广场最远处
      const H = 196, k = ramp(s, 0.6, 3.4); scene(H, 0.9, 0.6); town(H, 0.7); stoa(200, H, 250, 130, 8, 0.95); haze(200, 178, 170, 0.6 * k, PAUL); for (let n = 0; n < 66; n++) { const h = (v) => { const e = Math.sin(v * 12.9898) * 43758.5453; return e - Math.floor(e); }, t = (now * 0.16 + h(n + 1)) % 1, d = Math.PI * h(n + 80), u = 18 + t * 215; ell(200 + Math.cos(d) * u, 204 + Math.sin(d) * u * 0.24 - Math.sin(Math.PI * t) * 16, 1.9, 1.9); fill(`rgba(255,206,150,${0.95 * k * Math.sin(Math.PI * Math.min(1, t + 0.12))})`); } me(200, 200, 11, now); [[60, 226], [96, 244], [136, 230], [170, 252], [214, 246], [250, 232], [288, 250], [324, 228], [356, 244], [24, 246], [390, 230]].forEach(([x, y], n) => { const q = ramp(s, 1 + Math.abs(x - 200) / 70, 2 + Math.abs(x - 200) / 70); one(x, y, 6, LAMP, 0.4 + 0.6 * q); }); far(now);
    },
    cloth({ s, now }) {
      // 帐棚里，两根柱子之间拉起一块布，隔在光和众人中间；布后面的光慢慢弱了，外面的人看不见
      const H = 232, k = ramp(s, 0.8, 3.4), f = ramp(s, 3.6, 7); sky(0.9); hills(186, L, R, 0.9); ground(188, 0.4); for (const [x, z] of [[-130, 1], [-250, 1.2], [520, 1.1], [660, 1]]) { g.beginPath(); g.moveTo(x - 66 * z, 214); g.lineTo(x - 48 * z, 182); g.quadraticCurveTo(x - 38 * z, 176, x - 26 * z, 164); g.quadraticCurveTo(x - 12 * z, 176, x, 162); g.quadraticCurveTo(x + 12 * z, 176, x + 26 * z, 164); g.quadraticCurveTo(x + 38 * z, 176, x + 48 * z, 182); g.lineTo(x + 66 * z, 214); g.closePath(); fill('#3a2c36'); ink(CLAY, 0.9, 1.4); } const z = 1 - 0.75 * f; haze(214, 136, 190, 0.95 * lerp(1, 0.2, k)); light(214, 136, 15, GOLD, 1); seg(252, 190, 252, 92, CLAY, 1, 3); for (const x of [96, 326]) seg(x, H + 4, x, 46, CLAY, 1, 5); seg(86, 52, 336, 52, CLAY, 1, 4); const x1 = lerp(124, 320, k); drape(K, 102, x1, 54, 156, now, { n: 10, a: 1 }); haze(214, 136, 76, 0.42 * z * k); [[96, 246], [130, 254], [166, 244], [204, 254], [240, 246], [278, 254], [314, 244]].forEach(([x, y]) => one(x, y, 6.4, LAMP, lerp(1, 0.55, k)));
    },
    reading({ s, now, p }) {
      // 会堂里念经卷：一块布挂在经卷和听的人之间；人转过来，布就拉开了
      const H = 224, o = ease(p.open); wallRoom(H, { warm: 0.15 + 0.4 * o, tone: '#1e2036' }); for (const x of [-120, 520]) K.column(x, H, 30, 170, 0.9); const c = p.open > 0.001 ? 1 : 0, x0 = lerp(100, 268, o); haze(194, 130, lerp(60, 230, o), 0.3 + 0.65 * o); papyrus(188, 130, 158, 84, { cols: 2 }); table(188, 188, 174, 40); lamp(348, 104, 0.9, now); box(322, 105, 52, 5, '#5a4030', CLAY, 1, 1.1); lamp(46, 104, 0.9, now); box(18, 105, 52, 5, '#5a4030', CLAY, 1, 1.1); seg(84, 48, 304, 48, CLAY, 1, 4); for (const x of [92, 296]) seg(x, H + 6, x, 42, CLAY, 1, 4.4); drape(K, x0, 290, 50, 162, now, { n: 10, c: '#4a3d3a', a: 1 }); [[76, 240], [112, 252], [150, 240], [188, 252], [226, 240], [264, 252], [302, 240], [336, 250]].forEach(([x, y], n) => { const q = o * ramp(s, 0.8 + n * 0.25, 2.4 + n * 0.25), i = c ? 1 : ramp(s, n * 0.4, 1.8 + n * 0.4); one(x, lerp(y + 60, y, i), 6.6, LAMP, lerp(0.45, 1, q) * i); if (q > 0) { haze(x, y, 44, 0.65 * q); flow((t) => [lerp(188, x, t), lerp(140, y - 8, t)], now, { n: 4, k: q, sp: 0.3, ph: n * 0.19 }); } });
    },
    free({ s, now }) {
      // 围着高墙的院子，门开了，金色的风吹进来，里面的人都跑到外头宽阔的地方去
      const H = 204, o = ramp(s, 0.4, 2), k = ramp(s, 1.6, 7); sky(1 - 0.4 * k); dawn(0.4 * k); hills(H - 6, 150, R, 1); ground(H - 4); haze(330, 180, 200, 0.7 * k); box(-420, 92, 560, H + 10 - 92, '#1c2849', PALE, 1, 1.8); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(-420, 92 + r * 20); g.lineTo(140, 92 + r * 20); for (let n = 0; n < 17; n++) { g.moveTo(-410 + n * 34 + (r % 2) * 16, 92 + r * 20); g.lineTo(-410 + n * 34 + (r % 2) * 16, 72 + r * 20); } } ink(PALE, 0.24, 0.9); box(-424, 84, 568, 9, '#2d3c6a', PALE, 1, 1.3); door(86, H + 10, 52, 96, { open: o, glow: 0.8 * o }); for (let n = 0; n < 5; n++) { const D = []; for (let m = 0; m <= 30; m++) { const t = m / 30; D.push([lerp(86, 420, t), 190 - n * 22 * t + Math.sin(t * 7 + n - now * 1.6) * 7]); } path(D); ink(GOLD, 0.6 * o, 1.8); } for (let n = 0; n < 11; n++) { const q = ramp(s, 1.6 + n * 0.32, 4.4 + n * 0.32); if (q <= 0) continue; const ex = 142 + ((n * 0.618) % 1) * 240, ey = 216 + ((n * 0.381) % 1) * 38; light(lerp(86, ex, q), lerp(206, ey, q) - Math.abs(Math.sin(q * 14)) * 7 * (q < 1 ? 1 : 0), 6.4, LAMP, q > 0.02 ? 1 : 0); haze(ex, ey, 34, 0.5 * ramp(q, 0.8, 1)); } for (let n = 0; n < 16; n++) wheat(160 + n * 44, H + 4 + (n % 3) * 3, 20, now, 0.7, LEAF);
    },
    mirror({ s, now }) {
      // 一面磨亮的铜镜照着荣光；站在镜前的人一个接一个亮起来，一级比一级亮
      const H = 222; scene(H, 0.7, 0.4); const k = ramp(s, 0.2, 2); haze(74, 124, 190, 0.9 * k); K.block(20, H - 16, 108, 60); poly([[68, 184], [80, 184], [78, 216], [70, 216]], '#7a5a34', BRONZE, 1, 1.8); ell(74, 219, 6, 5); fill('#7a5a34'); ink(BRONZE, 1, 1.8); /* 带柄的铜镜，立在石头上 */ ell(74, 124, 58, 64); fill('#7a5a34'); ink(BRONZE, 1, 5); const q = g.createLinearGradient(30, 70, 118, 178); q.addColorStop(0, `rgba(255,240,200,${0.95 * k})`); q.addColorStop(0.5, `rgba(240,190,100,${0.95 * k})`); q.addColorStop(1, `rgba(200,140,70,${0.8 * k})`); ell(74, 124, 52, 58); g.fillStyle = q; g.fill(); for (const d of [-20, -6, 16]) seg(74 + d - 16, 124 + d * 0.4 + 24, 74 + d + 18, 124 + d * 0.4 - 26, '255,250,230', 0.6 * k, 2); for (let n = 0; n < 6; n++) { const x = 162 + n * 40, y = 236 - n * 13, a = ramp(s, 1.4 + n * 0.85, 2.8 + n * 0.85); box(x - 20, y + 10, 40 + (n === 5 ? 500 : 0), 300, '#24325c', PALE, 0.95, 1.3); haze(x, y, 34 + n * 13, (0.4 + n * 0.1) * a); light(x, y, 6 + n * 0.9 * a, LAMP, 1 - 0.95 * a); light(x, y, 6 + n * 0.9 * a, n > 2 ? GOLD : '255,240,206', a); if (n < 5) flow((t) => [lerp(132, x - 6, t), lerp(130, y - 8, t)], now, { n: 3, k: a, sp: 0.3, ph: n * 0.2, a: 0.7 }); } far(now, 0.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
