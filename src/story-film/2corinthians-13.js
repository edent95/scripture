// 《哥林多后书》第 13 章的画面：第三次要来；软弱被钉却活着；察验自己；把网补好；彼此问安；最后的祝福。
// 谁是哪种光照第 1 章；最后一刻三道光从同一处来，铺到所有的城，只用光，不画神的样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { cursive } from './1corinthians-1.js';
import { ASH, BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, TIM, TITUS, kor } from './2corinthians-1.js';

export const BEATS = [
  { at: '这是我第三次要到你们那里去', set: 'third', dur: 7.5, p: {} },
  { at: '「凭两个或三个证人的口，每句话才能成立。」', set: 'witness', dur: 8, p: {} },
  { at: '再预先说一遍', set: 'warn', dur: 8.5, p: {} },
  { at: '却因上帝的大能活着', set: 'alive', dur: 9, p: {} },
  { at: '不知道耶稣基督在你们里面吗', set: 'look', dur: 9, p: {} },
  { at: '只能为真理而做', set: 'plumb', dur: 8.5, p: {} },
  { at: '就是你们被修补完全', set: 'net', dur: 8.5, p: {} },
  { at: '这权柄是为了造就，不是为了拆毁', set: 'rod', dur: 8.5, p: {} },
  { at: '要同心，要和睦', set: 'circle', dur: 8.5, p: {} },
  { at: '所有的圣徒（属于上帝的人，指所有信的人）都问你们安', set: 'greet', dur: 8, p: {} },
  { at: '与你们所有的人同在', set: 'bless', dur: 10, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const rnd = (n, k = 1) => { const v = Math.sin(n * 91.7 * k + 3.1) * 4375.85; return v - Math.floor(v); };

/** 石板上刻的希腊字母的笔画（只有笔画，不成句） */


const sets = (K0) => {
  const K = kor(K0), { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, dawn, water, haze, ground, scene, fade, poly, box, lamp, papyrus, table, rays, flow, house, cross, clouds, me, one, far, step, stream, wallRoom, town, boat, block, door, slab } = K;
  return {
    third({ s, now }) {
      // 海上两道旧的航迹已经淡了，第三条船又从对岸开过来，朝哥林多去
      const k = cl(s / 7.2), x = lerp(60, 262, k); sky(1); hills(150, L, 70, 0.9); hills(150, 330, R, 0.9); K.colony(400, 158, 0.6, 1); haze(390, 140, 110, 0.7); water(0, 8, 0.05, 158); [[0, 182, 0.5], [1, 206, 0.65]].forEach(([n, y, a]) => { const P = [], u = ramp(s, 0.2 + n * 0.8, 1.8 + n * 0.8); for (let m = 0; m <= 30 * u; m++) P.push([lerp(20, 330, m / 30), y - Math.sin((m / 30) * Math.PI) * 6]); if (P.length > 1) { for (const e of [-3, 3]) { path(P.map(([a1, b]) => [a1, b + e])); ink('214,236,255', a, 1.5); } const [ex, ey] = P[P.length - 1]; if (u < 1) boat(ex, ey, 0.4, now); else fade(0.3, () => boat(332, y, 0.4, now)); } }); for (const e of [-4, 4]) { path([[x - 40, 246 + e * 0.4], [lerp(x - 40, 0, 0.5), 247 + e], [-30, 246 + e * 2]]); ink('214,236,255', 0.8, 1.6); } haze(x, 214, 100, 0.8); boat(x, 240, 1.25, now, 1); me(x - 6, 218, 9.6, now); one(x + 18, 219, 6.4, TIM);
    },
    witness({ s, now }) {
      // 一张写着字的皮卷摊在桌上；第一点光上来，字亮了一截；第二点、第三点都说了，整张才亮透
      const H = 228; scene(H, 0.8, 0.5); K.stoa(200, H - 4, 440, 150, 11, 0.45); const q = [ramp(s, 0.6, 1.8), ramp(s, 2.8, 4), ramp(s, 5, 6.2)], k = (q[0] + q[1] + q[2]) / 3; haze(200, 150, 60 + 130 * k, 0.95 * k * k); K.papyrus(200, 146, 176, 88, { cols: 2, write: 0 }); for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) { const on = q[Math.floor(r / 2)]; g.beginPath(); cursive(g, 122 + c * 78, 116 + r * 12, 62 - ((r + c) % 3) * 5, 90 + r + c * 9, 2); ink(on > 0.02 ? '255,226,158' : PALE, 0.3 + 0.7 * on, 1.4); } K.table(200, 198, 196, 40); [[92, 238], [308, 238], [122, 256]].forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, X = lerp(200 + e * 260, x, q[n]); one(X, y - step(now + n, q[n] > 0 && q[n] < 1), 9, '255,236,200'); if (q[n] > 0.9) flow((t) => [lerp(X, 200, t), lerp(y - 8, 132 + n * 24, t)], now, { n: 5, k: 1, sp: 0.4, ph: n * 0.3, r: 1.9 }); });
    },
    warn({ s, now }) {
      // 乌云压着城；远处一道雷光先亮了一下，又亮了一下，雨还没下，街上的人都抬起头，有人赶紧点灯
      const f = (a) => { const t = s - a; return t > 0 && t < 0.9 ? Math.abs(Math.sin(t * 11)) * (1 - t / 0.9) : 0; }, F = Math.max(f(0.8), ramp(s, 1.4, 2.4) * (0.6 + 0.3 * Math.sin(now * 1.7)) * (s < 3.6 ? 1 : 0.45 + 0.55 * ramp(s, 4.4, 5.4))), H = 214; g.fillStyle = '#060a15'; g.fillRect(L, -400, R - L, 1100); sky(0.2); for (let n = 0; n < 14; n++) { const x = -400 + n * 92 + Math.sin(now * 0.3 + n) * 14; haze(x, 34 + (n % 3) * 18, 90, 1, '30,36,60'); haze(x + 20, 22 + (n % 3) * 18, 62, 0.35 + 0.6 * F, '170,186,226'); } clouds(1, 0); if (F > 0) { haze(330, 60, 300, 0.9 * F, '206,220,255'); const P = [[338, 40], [322, 74], [340, 82], [318, 122], [330, 128], [312, 164]]; path(P); ink('240,246,255', F, 3); path([[340, 82], [358, 104], [352, 120]]); ink('240,246,255', 0.8 * F, 1.8); } hills(168, L, R, 1); ground(H - 6); K.colony(170, H, 1.05, ramp(s, 3, 7)); [[60, 240], [96, 250], [134, 242], [176, 252], [218, 242], [260, 250], [300, 242]].forEach(([x, y], n) => { const q = ramp(s, 5 + n * 0.3, 6 + n * 0.3); one(x, y - 4 * F, 6.8, n % 3 === 1 ? RED : LAMP, 0.5 + 0.5 * F + 0.3 * q); }); 
    },
    alive({ s, now }) {
      // 夜里的十字架，底下一圈灭了的光；远处石墓里一下子亮起来，光升上去，地上的也跟着亮了
      const H = 206, k = ramp(s, 2.6, 5.6), u = ramp(s, 5, 8); sky(1 - 0.7 * k); dawn(0.8 * k); hills(H - 8, L, R, 0.9); ground(H - 4); cross(92, H + 4, 112, { lit: 0.2 + 0.3 * k, now }); haze(290, 150, 60 + 190 * k, 0.95 * k); poly([[212, H + 14], [226, 164], [262, 142], [316, 140], [356, 166], [372, H + 14]], '#1f2b52', PALE, 1, 1.7); box(270, 170, 46, 50, k > 0.02 ? `rgba(255,226,150,${0.2 + 0.8 * k})` : '#050810', PALE, 1, 1.7); at(lerp(292, 348, ramp(s, 1.8, 3.6)), H - 8, 0, () => { ell(0, 0, 28, 28); fill('#2b3759'); ink(PALE, 1, 1.8); ell(0, 0, 22, 22); ink(PALE, 0.3, 1); }); const y = lerp(196, 62, u); if (k > 0) { light(292, y, 8 + 12 * k, GOLD, k); haze(292, y, 90, 0.9 * u); } [[40, 244], [76, 252], [112, 244], [148, 252], [184, 246]].forEach(([x, Y], n) => { const q = ramp(s, 5 + n * 0.35, 6.4 + n * 0.35); ring(x, Y, 7.4, ASH, 0.95 * (1 - q), 1.6); if (n === 1) me(x, Y, 9, now, q); else one(x, Y, 7.2, '255,238,200', q); });
    },
    look({ s, now }) {
      // 一个个陶罐都盖着；他们自己动手揭开盖子往里看，里面早就有一团金光
      const H = 226; wallRoom(H, { warm: 0.15 + 0.4 * ramp(s, 3, 8) }); box(20, 206, 360, 10, '#5a4030', CLAY, 1, 1.5); for (const x of [40, 200, 360]) seg(x, 216, x, H + 14, CLAY, 1, 4); [66, 133, 200, 267, 334].forEach((x, n) => { const q = ramp(s, 1 + n * 1.2, 2.4 + n * 1.2); haze(x, 150, 70, 0.95 * q); if (q > 0) for (let m = 0; m < 6; m++) { const t = (now * 0.35 + m / 6 + n * 0.17) % 1; ell(x + Math.sin(t * 7 + m) * 8, lerp(142, 70, t), 1.8, 2.2); fill(`rgba(255,236,176,${q * (1 - t)})`); } g.beginPath(); g.moveTo(x - 13, 144); g.bezierCurveTo(x - 32, 156, x - 28, 198, x - 14, 206); g.lineTo(x + 14, 206); g.bezierCurveTo(x + 28, 198, x + 32, 156, x + 13, 144); g.closePath(); fill('#6b4a34'); ink(CLAY, 1, 1.8); g.beginPath(); g.moveTo(x - 27, 172); g.quadraticCurveTo(x, 180, x + 27, 172); ink(CLAY, 0.5, 1.2); ell(x, 144, 13, 3.8); fill(q > 0.05 ? `rgba(255,232,160,${q})` : '#1c120e'); ink(CLAY, 1, 1.4); at(x + 26 * q, 140 - 26 * Math.sin(q * 1.9), 0.9 * q, () => { ell(0, 0, 15, 5); fill('#8a6238'); ink(FAIR, 1, 1.3); ell(0, -4, 5, 3.4); fill('#8a6238'); ink(FAIR, 1, 1.2); }); one(x - 10, 246 - 4 * q, 7.4, q > 0.7 ? '255,238,200' : LAMP, 0.5 + 0.5 * q); }); me(20, 252, 8, now);
    },
    plumb({ s, now }) {
      // 墙砌歪了；他从上头垂下一条坠着石头的线，直直的；大家照着线把一层层石头推正
      const H = 236, d = ramp(s, 0.6, 2.4), k = ramp(s, 3, 7); scene(H, 0.8, 0.6); town(H, 0.5); haze(200, 150, 180, 0.7 * k); for (let r = 0; r < 9; r++) { const q = cl(k * 1.8 - r * 0.09), off = lerp(r * r * 0.62 + (r % 2 ? 5 : -2), 0, q); for (let c = 0; c < 5; c++) { const x = 126 + c * 24 + (r % 2 ? 12 : 0) + off; block(x, H - (r + 1) * 17, 24, 17, PALE, q > 0.95 ? '#3c4c80' : '#2b3a68'); } } const x = 118, sw = Math.sin(now * 2.6) * 14 * Math.exp(-Math.max(0, s - 1.4) * 1); seg(84, 56, 296, 56, CLAY, 1, 5); for (const e of [94, 286]) seg(e, 56, e, H + 8, CLAY, 1, 4); seg(94, 90, 122, 56, CLAY, 1, 3); seg(286, 90, 258, 56, CLAY, 1, 3); const y = lerp(66, 218, d); seg(x, 58, x + sw * d, y, '255,236,190', 1, 1.8); haze(x + sw * d, y + 6, 26, 0.8); poly([[x + sw * d - 6, y], [x + sw * d + 6, y], [x + sw * d + 4, y + 12], [x + sw * d, y + 18], [x + sw * d - 4, y + 12]], '#8a8fa6', FAIR, 1, 1.4); me(72, 250, 10, now); [[300, 236], [322, 248], [346, 238], [292, 256]].forEach(([X, Y], n) => one(X - 14 * Math.max(0, Math.sin(now * 4 + n)) * (k > 0 && k < 1 ? 1 : 0), Y, 7, LAMP, 0.6 + 0.4 * k));
    },
    net({ s, now }) {
      // 海边晾着一张渔网，破了好几个大洞；几点光凑在洞口，一针一针补上，整张网又连好了
      const H = 224, k = ramp(s, 0.6, 7); sky(0.8); hills(160, L, R, 0.6); water(0, 3, 0.06, 168); ground(200, 0.8); haze(200, 140, 190, 0.8 * ramp(s, 5.6, 8)); for (const x of [44, 356]) { seg(x, H + 14, x, 50, CLAY, 1, 5); } const A = [[118, 122, 27], [218, 156, 31], [296, 106, 25]], X = (u, v) => 48 + u * 304, Y = (u, v) => 58 + Math.sin(u * Math.PI) * 26 + v * (124 + 10 * Math.sin(u * 9)) + Math.sin(now * 1.4 + u * 5) * 2.4 * v; const U = 26, V = 11, hole = (x, y) => A.findIndex(([a, b, r]) => Math.hypot(x - a, (y - b)) < r); const prog = (n) => ramp(s, 0.8 + n * 1.8, 3 + n * 1.8); for (const dir of [1, -1]) for (let i = -V; i <= U; i++) for (let v = 0; v < V; v++) { const a = dir > 0 ? i + v : U - (i + v), b = dir > 0 ? a + 1 : a - 1; if (a < 0 || a > U || b < 0 || b > U) continue; const p = [X(a / U, v / V), Y(a / U, v / V)], q = [X(b / U, (v + 1) / V), Y(b / U, (v + 1) / V)], h = hole((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); if (h >= 0) { const [cx, cy, r] = A[h], ang = (Math.atan2((p[1] + q[1]) / 2 - cy, (p[0] + q[0]) / 2 - cx) + Math.PI) / TAU, on = cl((prog(h) - ang * 0.85) / 0.12); if (on > 0) seg(p[0], p[1], lerp(p[0], q[0], on), lerp(p[1], q[1], on), '255,226,150', 1, 1.8); } else seg(...p, ...q, '196,206,230', 0.75, 1.1); } path(Array.from({ length: 21 }, (_, m) => [X(m / 20, 0), Y(m / 20, 0)])); ink(FAIR, 1, 2.6); for (let m = 0; m <= 10; m++) { ell(X(m / 10, 1), Y(m / 10, 1) + 2, 3, 3.6); fill('#5a4e52'); ink(ASH, 1, 1); } A.forEach(([a, b, r], n) => { const q = prog(n); if (q < 1 && q > 0) { const t = q * TAU - Math.PI; haze(a + Math.cos(t) * r * 0.8, b + Math.sin(t) * r * 0.8, 24, 0.9); ell(a + Math.cos(t) * r * 0.8, b + Math.sin(t) * r * 0.8, 2.4, 2.4); fill('rgba(255,248,220,1)'); } }); [[96, 242], [128, 250], [206, 246], [238, 252], [288, 244], [318, 250]].forEach(([x, y], n) => one(x, y, 7, prog(Math.floor(n / 2)) >= 1 ? '255,238,200' : LAMP)); me(60, 252, 8.6, now);
    },
    rod({ s, now }) {
      // 他写信的桌边靠着一根重棍；写完信，他把棍子挂到墙上去，只拿起瓦刀和一篮砖石出门
      const H = 230, w = ramp(s, 0.2, 3), h = ramp(s, 3, 4.6), o = ramp(s, 4.4, 5.6), e = ramp(s, 5.6, 8); wallRoom(H, { warm: 0.35 }); lamp(196, 188, 1, now); papyrus(120, 148, 116, 70, { open: 1, write: w, pen: w > 0 && w < 1 }); table(130, 189, 190, 46); for (const x of [236, 292]) seg(x, 74, x, 86, BRONZE, 1, 4); const X = lerp(244, 264, h), Y = lerp(190, 82, h), a = lerp(0.14, Math.PI / 2, h); at(X, Y, a, () => { seg(0, -44, 0, 44, '122,88,60', 1, 8); ell(0, -46, 8, 9); fill('#6b4a30'); ink(CLAY, 1, 1.5); }); door(356, H + 4, 50, 108, { open: o, glow: 0.7 * o }); const x = lerp(lerp(226, 262, h), 352, e); haze(x, 244, 60, 0.8, '244,170,90'); me(x, 246 - step(now, e > 0 && e < 1), 10, now); const bx = lerp(300, x + 24, ramp(s, 5, 5.8)); K.basket(bx, 258, 16); for (let n = 0; n < 3; n++) block(bx - 13 + n * 9, 238 - (n % 2) * 4, 9, 10, PALE, '#4a5a90'); far(now, 0.3);
    },
    circle({ s, now }) {
      // 原本三三两两散着、各朝各的一群光，慢慢围拢，手牵成一圈，一起唱起来，中间亮了
      const H = 200, k = ramp(s, 0.6, 5), v = ramp(s, 4.6, 7.4); scene(H, 0.8, 0.7); town(H, 0.6); haze(200, 214, 60 + 190 * v, 0.95 * v); const P = []; for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + now * 0.22 * v, x0 = -60 + rnd(n) * 520, y0 = 212 + rnd(n, 2) * 52, x = lerp(x0, 200 + Math.cos(a) * 122, k), y = lerp(y0, 226 + Math.sin(a) * 30, k); P.push([x, y - Math.abs(Math.sin(now * 3.4 + (n % 2) * 1.6)) * 7 * v]); } if (k > 0.7) { path([...P, P[0]]); ink(GOLD, (k - 0.7) * 2.4, 2); } P.forEach(([x, y], n) => { haze(x, y, 30, 0.6 * v); one(x, y, 7.4, n === 3 ? RED : v > 0.5 ? '255,238,200' : LAMP, 0.6 + 0.4 * k); if (n === 3 && k > 0.5) light(x, y, 7.4, '255,238,200', (k - 0.5) * 2); }); for (let n = 0; n < 24; n++) { const t = (now * 0.24 + n * 0.618) % 1, a = rnd(n) * TAU; ell(200 + Math.cos(a) * 110 * (1 - t * 0.5), lerp(218, 40, t), 2, 2); fill(`rgba(255,236,176,${v * Math.sin(Math.PI * t)})`); } 
    },
    greet({ s, now }) {
      // 街上，光两个两个走到一块儿，轻轻一碰，都亮一下；隔着海，那边也有一城的灯在一闪一闪
      const H = 196; sky(1); K.moon(60, 40, 0.8); hills(112, 230, R, 0.9); water(0, 3, 0.05, 120); for (let n = 0; n < 11; n++) { const x = 236 + n * 26, y = 116 - (n % 3) * 7, b = 0.45 + 0.55 * Math.max(0, Math.sin(now * 2.2 + n * 0.5)) * ramp(s, 3, 5); K.house(x, y, 20, 14, b); haze(x, y - 5, 28, 0.8 * b * ramp(s, 3, 5)); } ground(168, 0.4); [[-110, 200], [10, 196], [106, 192], [294, 192], [390, 196], [510, 200]].forEach(([x, y]) => K.tileHouse(x, y, 70, 50, 0.8)); for (let n = 0; n < 6; n++) { const cx = [44, 122, 200, 278, 356, 434][n], y = 232 + (n % 2) * 18, q = ramp(s, 0.6 + n * 0.8, 2.6 + n * 0.8), t = s - (2.6 + n * 0.8), f = t > 0 ? Math.exp(-t * 1.1) : 0, d = lerp(48, 9, q); haze(cx, y, 34 + 40 * f, 0.5 * q + 0.5 * f); const jj = n === 2; const v = [0.75, -0.95, 1.05, 0.6, -0.8, 0.9][n] * q, dx = d * Math.cos(v) * (1 + 0.35 * q), dy = d * Math.sin(v) * (1 + 0.35 * q), b = n % 2 ? 1.4 : -1.2; one(cx - dx, y - dy - step(now + n, q < 1 && q > 0), 7.4 + b, jj ? PAUL : q >= 1 ? '255,238,200' : LAMP); one(cx + dx, y + dy - step(now + n + 1, q < 1 && q > 0), 7.4 - b, jj ? TITUS : q >= 1 ? '255,238,200' : LAMP); }
    },
    bless({ s, now }) {
      // 三道光从同一处来，像三条河铺开，流过山、流过海，流进每一座城、每一个人；最后满地都是光
      const k = ramp(s, 0.4, 5.6), v = ramp(s, 4, 9.2); sky(1 - 0.75 * v); dawn(0.75 * v); haze(200, 20, 150 + 260 * v, 0.98); hills(116, L, R, 1); g.fillStyle = '#15203f'; g.fillRect(L, 116, R - L, 400); haze(200, 230, 420 * v, 0.7 * v); const F = [(t) => [200 - 60 * t - 170 * t * t + Math.sin(t * 7) * 10, lerp(30, 296, t)], (t) => [200 + Math.sin(t * 8) * 16, lerp(30, 296, t)], (t) => [200 + 60 * t + 170 * t * t - Math.sin(t * 7) * 10, lerp(30, 296, t)]], C = ['255,214,130', '255,236,196', '214,232,255']; F.forEach((f, n) => { for (const [w, a] of [[1, 0.28], [0.5, 0.45], [0.16, 0.95]]) { const A = [], B = []; for (let m = 0; m <= 26 * k; m++) { const t = m / 26, [x, y] = f(t), W = (4 + 40 * t) * w; A.push([x - W, y]); B.unshift([x + W, y]); } if (A.length > 1) { g.beginPath(); [...A, ...B].forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); fill(`rgba(${C[n]},${a * 0.6})`); } } flow(f, now, { n: 9, k, sp: 0.14, ph: n * 0.3, c: C[n], r: 2.2 }); }); light(200, 26, 17, GOLD, 1); for (let n = 0; n < 34; n++) { const r = n % 4, y = 142 + r * 34, x = L + 20 + ((n * 0.618) % 1) * (R - L - 40), q = ramp(s, 2.4 + rnd(n) * 3.4, 4 + rnd(n) * 3.6); if (n % 2) { K.house(x, y, 20 + r * 5, 14 + r * 4, q); haze(x, y - 8, 34, 0.7 * q); } else { haze(x, y, 30, 0.7 * q); one(x, y, 5 + r, q > 0.6 ? '255,238,200' : LAMP, 0.4 + 0.6 * q); } } me(158, 262, 9, now); one(182, 268, 6.4, TIM); one(222, 264, 7.6, TITUS);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
