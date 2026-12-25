// 《民数记》第 19 章故事版的画面：红母牛烧成灰，灰调进活水，第三天、第七天洒，碰过死人的人就重新洁净。
// 以利亚撒 珊瑚橙 ELEAZAR（和约书亚记同），以色列人 蓝白，外族人 浅绿；不洁净 = 光蒙上一层灰，身边浮着尘土；死 = 光灭了只剩一圈。宰杀不画，只画牵走的牛和后来的火。
//
// ── 第 20–27 章也用的零件：import { ELEAZAR, cleanProps }；const C = cleanProps(K);  // 连同 numbers-1 的 numProps(K) 全部 ──
//   C.cow(x, y, k, t)   红褐色的母牛，头朝右，蹄在 y，约 110 宽；C.dull(x, y, r, q, now, c)  蒙了灰的光，q 0 干净 1 全灰
//   C.hyssop(x, y, k, rot)  一把牛膝草；C.spray(x0, y0, x1, y1, w, q, seed)  甩出去的水点，q 0–1，停住时落在地上；C.line(x0, x1, y, n, now)  两根木桩拉一道绳，晾着 n 件洗过的长布
//   C.low(x, y, r, now, h)  快落山的太阳，h 地平线；C.logs(x, y, k)  架好的木柴；C.blaze(x, y, k, now, q)  大火堆；C.graves(x, y, k)  石头堆
import { L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { MUD, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { numProps } from './numbers-1.js';

export const ELEAZAR = '255,164,128', GER = '156,220,170';
const DROP = '224,84,70', WET = '150,206,255', ASH = '178,170,176';
const RND = (() => { const r = seeded(1919); return Array.from({ length: 900 }, () => r()); })();
const blend = (a, b, k) => { const q = Math.round(cl(k) * 5) / 5, A = a.split(',').map(Number), B = b.split(',').map(Number); return A.map((v, i) => Math.round(lerp(v, B[i], q))).join(','); };

export function cleanProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, P = numProps(K), { fade, glow, quad, shape, sun, tongue } = P;
  const cow = (x, y, k, t = 0) => at(x, y, 0, () => {
    g.scale(k, k); const E = '255,198,164', B = '#93402c', D = '#6e2c22';
    for (const [lx, ph, c] of [[-24, 2.2, 0], [22, 3.6, 0], [-33, 0, 1], [14, 1.1, 1]]) { const w = Math.sin(t + ph) * 6; path([[lx, -28], [lx + w * 0.3 - (lx < 0 ? 2 : 0), -13], [lx + w, 0]]); ink(E, 1, 6.6); path([[lx, -28], [lx + w * 0.3 - (lx < 0 ? 2 : 0), -13], [lx + w, -2]]); ink(c ? '147,64,44' : '110,44,34', 1, 4.4); seg(lx + w - 2, -0.5, lx + w + 3, -0.5, '60,32,28', 1, 2.6); }
    shape([[-41, -52], [-49, -40, -45, -20]]); ink(E, 1, 1.8); ell(-45, -17, 2.4, 5); fill(D);
    shape([[-42, -46], [-40, -57, -28, -56], [-6, -53, 16, -56], [28, -60, 38, -66], [48, -64, 45, -50], [44, -40, 38, -34], [34, -22, 18, -22], [-6, -17, -14, -20], [-22, -14, -26, -21], [-42, -24, -42, -46]]); g.closePath(); fill(B); ink(E, 1, 1.6);
    for (let n = 0; n < 8; n++) { shape([[-32 + n * 7, -51], [-29 + n * 7, -38, -33 + n * 7, -27]]); ink('60,24,20', 0.3, 0.9); }
    shape([[40, -66], [41, -76, 50, -76], [60, -74, 66, -58], [70, -50, 64, -47], [55, -46, 47, -53], [40, -56, 40, -66]]); g.closePath(); fill(B); ink(E, 1, 1.6); shape([[43, -70], [32, -74, 30, -66], [35, -61, 43, -65]]); g.closePath(); fill(D); ink(E, 1, 1.2);
    for (const e of [0, 5]) { shape([[45 + e, -75], [42 + e, -85, 50 + e, -87]]); ink('240,226,196', 1, 2.4); } ell(54, -65, 1.7, 1.7); fill('#180e14'); ell(66, -52, 1.2, 1); fill('#180e14');
  });
  /** 蒙了灰的光 */
  const dull = (x, y, r, q = 1, now = 0, c = LAMP) => { light(x, y, r, blend(c, '142,128,136', q), 1); if (q > 0.05) for (let n = 0; n < 11; n++) { const t = RND[n + Math.round(x) % 90 + 90] * TAU + now * 0.12, d = r * (1.5 + RND[n + 40] * 1.7); ell(x + Math.cos(t) * d, y + Math.sin(t) * d * 0.8, r * 0.17, r * 0.13); fill(`rgba(178,150,134,${0.85 * q})`); } };
  const hyssop = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (let n = -3; n <= 3; n++) { const X = (t) => n * (1 + t * t * 6), Y = (t) => -t * (44 - Math.abs(n) * 4); path(Array.from({ length: 9 }, (_, i) => [X(i / 8), Y(i / 8)])); ink('112,168,120', 1, 1.5); for (let m = 3; m < 9; m++) for (const e of [-1, 1]) { ell(X(m / 8) + e * 2.7, Y(m / 8) - 1, 2.9, 1.3, e * -0.6); fill(m > 6 ? '#b7a4ec' : '#7fbf8c'); } } seg(-3.5, -8, 3.5, -8, STRAW, 1, 2.4); seg(-3.5, -5, 3.5, -5, STRAW, 1, 2); });
  const spray = (x0, y0, x1, y1, w, q, seed = 0, c = WET, n = 16) => { for (let m = 0; m < n; m++) { const t = cl(q * 1.5 - RND[m + seed] * 0.5), tx = x1 + (RND[m + seed + 40] - 0.5) * w * 2, ty = y1 + (RND[m + seed + 80] - 0.5) * w * 0.7; if (t <= 0) continue; const x = lerp(x0, tx, t), y = lerp(y0, ty, t) - Math.sin(t * Math.PI) * 34, r = 1.7 + RND[m + seed + 120] * 1.2; ell(x, y, r, t >= 1 ? r * 0.6 : r * 1.2); fill(`rgba(${c},0.95)`); } };
  /** 晾着的长布：不缝的一幅，两头有穗 */
  const line = (x0, x1, y, n, now, a = 1) => fade(a, () => { for (const x of [x0, x1]) { seg(x, y + 74, x + 1, y - 6, '62,42,30', 1, 5.4); seg(x, y + 74, x + 1, y - 6, WOOD, 1, 3.4); } const Y = (x) => y + Math.sin(((x - x0) / (x1 - x0)) * Math.PI) * 7; path(Array.from({ length: 21 }, (_, i) => { const x = lerp(x0, x1, i / 20); return [x, Y(x)]; })); ink(STRAW, 1, 1.6); const w = (x1 - x0) / (n + 0.35); for (let m = 0; m < n; m++) { const u = x0 + w * (m + 0.3), v = u + w * 0.76, h = 50 + (m % 2) * 6, b = Math.sin(now * 1.1 + m * 2) * 3; shape([[u, Y(u)], [v, Y(v)], [v + 2, Y(v) + h * 0.5, v + b, Y(v) + h], [(u + v) / 2, Y(u) + h + 5, u + b, Y(u) + h], [u - 2, Y(u) + h * 0.5, u, Y(u)]]); g.closePath(); fill(m % 2 ? '#8d97ae' : '#b3a894'); ink('250,240,220', 1, 1.2); for (let q = 1; q < 5; q++) { const p = lerp(u, v, q / 5); shape([[p, Y(p) + 2], [p + 2, Y(p) + h * 0.5, p + b, Y(p) + h]]); ink('70,66,84', 0.55, 1); } for (const d of [9, 13]) seg(u + b * 0.8, Y(u) + h - d, v + b * 0.8, Y(v) + h - d, '132,84,58', 0.9, 1.4); for (let q = 0; q < 8; q++) { const p = lerp(u, v, (q + 0.5) / 8) + b; seg(p, Y(p) + h + 2, p, Y(p) + h + 8, '250,240,220', 0.9, 1); } for (let q = 0; q < 2; q++) { const t = (now * 0.8 + q * 0.5 + m * 0.3) % 1; ell(lerp(u, v, 0.3 + q * 0.4) + b, Y(u) + h + 9 + t * t * 26, 1.3, 2.2); fill(`rgba(${WET},${1 - t})`); } } });
  /** 灭了的光：一圈，比别处描得清楚 */
  const spent = (x, y, r = 8, a = 1) => { K.ring(x, y, r, '190,200,226', 0.95 * a, 1.5); ell(x, y, r * 0.8, r * 0.8); fill(`rgba(14,16,30,${0.6 * a})`); };
  const low = (x, y, r, now, h) => { g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 400 + h); g.clip(); sun(x, y, r, now); g.restore(); };
  const logs = (x, y, k) => { for (const [u0, v0, u1, v1, w] of [[-38, 2, 34, 4, 9], [-30, -4, 40, -2, 7], [-36, -8, 26, -11, 8], [-20, -14, 36, -9, 6], [-26, -18, 18, -20, 7], [-6, -25, 28, -16, 5]]) { const m = [x + (u0 + u1) * k / 2, y + ((v0 + v1) / 2 - 3) * k]; for (const [c, z] of [['216,166,116', w + 2], ['84,58,42', w]]) { shape([[x + u0 * k, y + v0 * k], [...m, x + u1 * k, y + v1 * k]]); ink(c, 1, z * k); } shape([[x + u0 * k * 0.8, y + (v0 - 1) * k], [m[0], m[1] - 1, x + u1 * k * 0.7, y + (v1 - 1) * k]]); ink('136,98,68', 0.9, 1); seg(m[0], m[1], m[0] + 8 * k, m[1] - 9 * k, '216,166,116', 1, 2.4 * k); } };
  const blaze = (x, y, k, now, q = 1) => { if (q > 0.01) glow(x, y - 30 * k, 170 * k, 0.6 * q); logs(x, y, k); if (q > 0.01) for (let n = 0; n < 13; n++) { const u = (n - 6) / 6; tongue(x + u * 34 * k, y - 8 * k - (n % 3) * 6 * k, (76 - Math.abs(u) * 46 + RND[n] * 16) * k * q, 15 * k, now * 3 + n * 1.9, 1); } };
  const graves = (x, y, k) => { for (const [u, v, w, h, e, c] of [[-34, 2, 30, 15, 0.3, 0], [-5, 5, 26, 20, -0.2, 1], [22, 3, 34, 13, 0.1, 0], [48, 6, 18, 10, -0.3, 1], [-22, -12, 32, 12, -0.3, 1], [9, -10, 24, 17, 0.2, 0], [-6, -24, 30, 10, 0.12, 1], [31, -10, 16, 11, 0, 1]]) { path([[-w / 2, 0], [-w * 0.46, -h * 0.7], [-w * (0.2 + e * 0.3), -h], [w * 0.28, -h * (0.9 + e * 0.3)], [w / 2, -h * 0.4], [w * 0.44, h * 0.1]].map(([a, b]) => [x + (u + a) * k, y + (v + b + a * e * 0.3) * k])); g.closePath(); fill(c ? '#5a5168' : '#474058'); ink('206,198,216', 1, 1.1); } };
  return { ...P, blaze, cow, dull, graves, hyssop, line, logs, low, spent, spray };
}

export const BEATS = [
  ['要完整的、身上没有残疾', 'cow', 7.5], ['要把它牵到营外', 'out', 7.5], ['朝着会幕的正面弹七次', 'seven', 8], ['整头牛都在他眼前烧掉', 'burn', 7], ['祭司还要拿三样东西', 'three', 7.5],
  ['祭司和烧牛的人都要洗衣服', 'wash', 8], ['把灰收起来', 'ash', 8], ['这条规矩，以色列人要守', 'both', 7],
  ['不管死的是什么人', 'touch', 7], ['第三天用这水洒一次', 'week', 9], ['有人若是不除去自己的不洁净', 'stain', 7.5],
  ['人死在帐棚里', 'tent', 7.5], ['敞着口的器皿也算', 'jars', 8], ['在野外', 'field', 8],
  ['倒上活水', 'mix', 8], ['拿牛膝草蘸了水', 'sprinkle', 8], ['第三天洒，第七天再洒', 'evening', 8.5],
  ['人要是不洁净了', 'cut', 7.5], ['洒水的人自己也要洗衣服', 'pass', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { dawn, ell, fill, g, ink, light, path, seg, sky } = K, C = cleanProps(K), { banner, blaze, bowl, box, cow, dull, earth, far, frontView, glow, graves, hyssop, land, line, logs, longTent, low, moonAt, moses, one, people, pot, prints, quad, rock, shape, shrine, shrub, smoke, spark, spray, stream, sun, tents, view, water } = C;
  const camp = (x, y, k = 0.6, lit = 0.6, n = 9) => { for (let m = 0; m < n; m++) longTent(x - 40 * k * 2.4 * Math.floor(m / 3) * 1.3 - (m % 3) * 34 * k, y + (m % 3) * 26 * k, k, lit); };
  const bush = (y0, y1, n = 14, seed = 0) => { for (let m = 0; m < n; m++) { const x = L + ((m + RND[m + seed]) / n) * (R - L), v = RND[m + seed + 30]; shrub(x, lerp(y0, y1, v), 0.7 + v * 0.6); } };
  const lid = (x, y, h) => { quad([[x - h * 0.27, y - h * 0.98], [x + h * 0.27, y - h * 0.98], [x + h * 0.3, y - h * 0.78], [x + h * 0.2, y - h * 0.84], [x, y - h * 0.76], [x - h * 0.2, y - h * 0.84], [x - h * 0.3, y - h * 0.78]], '#c9bda4', '255,246,226', 1, 1.2); for (const d of [0.9, 0.87]) seg(x - h * 0.2, y - h * d, x + h * 0.2, y - h * d, '150,104,60', 1, 1.8); };
  const heapOf = (x, y, w, h) => { if (h < 1) return; shape([[x - w, y], [x - w * 0.6, y - h * 0.7, x - w * 0.15, y - h], [x + w * 0.4, y - h * 1.05, x + w, y], [x, y + h * 0.18, x - w, y]]); g.closePath(); fill('#6f6a74'); ink(ASH, 1, 1.2); for (let n = 0; n < 16; n++) { const u = RND[n + 300] * 2 - 1, v = RND[n + 330] * (1 - Math.abs(u)); ell(x + u * w * 0.85, y - v * h * 0.8, 1.7, 1); fill(n % 3 ? 'rgba(206,200,206,0.9)' : 'rgba(52,46,54,0.95)'); } };
  return {
    cow: ({ s, now }) => {
      // 一头红母牛从左边走来；没有套过的木轭留在一旁的地上
      const q = ramp(s, 0, 5), x = lerp(-40, 184, q); land(132, 0.6); tents([[300, 160, 0.5], [362, 154, 0.46], [440, 162, 0.5], [530, 156, 0.46], [-90, 158, 0.48], [-190, 152, 0.44]], 0.3); bush(176, 270, 12); K.at(318, 262, -0.06, () => { quad([[-44, -5], [44, -5], [44, 2], [-44, 2]], '#6a4a32', WOOD, 1, 1.3); for (const e of [-24, 24]) { shape([[e - 11, 1], [e - 12, 26, e, 26], [e + 12, 26, e + 11, 1]]); ink(WOOD, 1, 2.6); } }); glow(x, 200, 110, 0.32, '255,170,130'); cow(x, 238, 1.35, q < 1 ? now * 4 : 0.6); light(x - 92, 226, 6, LAMP, 1); light(x - 112, 242, 5.6, LAMP, 1); moses(306, 204, 1.8); one(338, 212, '246,152,84', 7.4, 1, now);
    },
    out: ({ s, now }) => {
      // 牛和两个人离开营地，走到外面的空地上，那里已经堆好木柴
      const q = ramp(s, 0, 6), x = lerp(110, 222, q); land(126, 0.42); camp(96, 152, 0.72, 0.8, 12); bush(200, 270, 10, 50); people(196, 262, 26, { r: 2.8, skip: (a) => a > 70 }); logs(362, 226, 0.9); prints((v) => [lerp(66, 222, v), 246], q * 0.96, '255,198,164', 1.3, 0.06); cow(x, 240, 1.05, q < 1 ? now * 4 : 0.6); one(x + 86, 216 - 4 * q, ELEAZAR, 7.4, 1, now); light(x - 66, 232, 5.6, LAMP, 1);
    },
    seven: ({ s, now }) => {
      // 从营外朝会幕的正面弹：一点一点红，落成七点
      land(110, 0.32); const V = frontView({ x: 292, y: 162, k: 7.4 }); glow(292, 130, 110, 0.4); shrine(V, now, { screen: 1 }); one(66, 250, ELEAZAR, 9, 1, now); for (let n = 0; n < 7; n++) { const t = ramp(s, 0.2 + n * 0.85, 1.2 + n * 0.85), x = lerp(112, 262, n / 6), y = lerp(244, 190, n / 6) + (n % 2) * 6; if (t <= 0) continue; const z = lerp(4.6, 3, n / 6); if (t < 1) { ell(lerp(76, x, t), lerp(244, y, t) - Math.sin(t * Math.PI) * 40, z * 0.8, z); fill(`rgb(${DROP})`); } else { glow(x, y, 16, 0.4, DROP); ell(x, y, z * 1.3, z * 0.7); fill(`rgb(${DROP})`); } }
    },
    burn: ({ s, now }) => {
      // 营外的大火，烟一直往上
      const q = 0.35 + 0.65 * ramp(s, 0, 4.5); land(140, 0.16); camp(84, 158, 0.44, 0.8, 9); smoke(206, 178, 170 * q, 74, now, 0.9); blaze(200, 240, 1.35, now, q); one(66, 238, ELEAZAR, 8.4, 1, now); light(342, 244, 6.4, LAMP, 1);
    },
    three: ({ s, now }) => {
      // 香柏木、牛膝草、朱红的线，一样样落进火里
      land(150, 0.1); smoke(200, 130, 150, 90, now, 0.5); glow(200, 190, 210, 0.55); const F = (x, d) => lerp(-30, 214, ease(cl((s - d) / 1.7))) - Math.abs(x - 200) * 0.04; for (let n = 0; n < 15; n++) { const u = (n - 7) / 7; C.tongue(200 + u * 150, 262, (150 - Math.abs(u) * 60 + RND[n] * 40), 30, now * 2.6 + n * 1.9, 0.8); }
      K.at(96, F(96, 0.1), -0.34, () => { quad([[-48, -11], [40, -11], [40, 11], [-48, 11]], '#8a4a34', '255,190,150', 1, 1.6); ell(40, 0, 5, 11); fill('#d69468'); ink('255,214,176', 1, 1.4); for (const v of [-5, 0, 6]) seg(-42, v, 28, v + 1, '92,44,34', 0.9, 1.3); for (const [u, r] of [[-26, -1], [4, 1]]) { seg(u, r * 11, u + 7, r * 21, '138,74,52', 1, 5); } });
      hyssop(200, F(200, 1.7) + 22, 1.5, 0.35); K.at(304, F(304, 3.3), 0.2, () => { for (let n = 0; n < 11; n++) { ell((RND[n + 610] - 0.5) * 9, (RND[n + 630] - 0.5) * 7, 30 + RND[n + 650] * 9, 9 + RND[n + 670] * 8, (RND[n + 690] - 0.5) * 0.35); ink(n % 2 ? '255,110,96' : '206,52,50', 1, 2); }  shape([[36, -6], [54, 2, 46, 18], [40, 26, 54, 34]]); ink('255,110,96', 1, 2.6); });
      for (let n = 0; n < 12; n++) { const u = (n - 5.5) / 5.5; C.tongue(200 + u * 158, 276, 62 + RND[n + 30] * 26, 24, now * 3 + n * 2.3, 0.75); }
    },
    wash: ({ s, now }) => {
      // 洗衣服，洗身；太阳落下去，灰也从光上退了
      const k = ramp(s, 0, 6.4), h = 134; sky(0.2 + 0.8 * k); dawn(0.85 * (1 - k * 0.92)); glow(322, h, 130, 0.5 * (1 - k), '246,150,100'); low(322, lerp(h - 22, h + 20, k), 12, now, h); far(h - 4, 0.7); earth(h, '#2f2738', SAND, 0.5); camp(-60, 158, 0.5, 0.3 + 0.6 * k, 9); line(52, 190, 164, 2, now); water(286, 226, 1.15, now); dull(232, 206, 8, 1 - ramp(k, 0.6, 1), now, ELEAZAR); dull(352, 214, 6.8, 1 - ramp(k, 0.6, 1), now);
    },
    ash: ({ s, now }) => {
      // 灰从火堆搬到一处干净的平石上，装进罐子
      const q = cl(s / 6.6), n3 = q * 3; land(128, 0.5); camp(-120, 152, 0.5, 0.4, 9); bush(180, 270, 9, 90); logs(84, 246, 0.5); heapOf(84, 246, 58, 46 * (1 - q * 0.8)); shape([[238, 232], [250, 216, 276, 214], [318, 208, 352, 213], [388, 216, 392, 232], [372, 240, 330, 240], [270, 246, 238, 232]]); g.closePath(); fill('#544a5c'); ink('206,190,190', 1, 1.2); path([[238, 232], [242, 242], [280, 250], [336, 247], [388, 240], [392, 232]]); ink('206,190,190', 0.8, 1); for (const [a, b] of [[262, 224], [334, 220], [364, 230]]) path([[a, b], [a + 8, b + 2], [a + 14, b]]), ink('206,190,190', 0.5, 0.9); glow(316, 210, 80, 0.3, '236,230,246'); for (let n = 0; n < 3; n++) if (n3 >= n + 0.94) { const x = 276 + n * 40, y = 232 - n * 1.5; pot(x, y, 38, 1); lid(x, y, 38); } const t = n3 % 1, f = t < 0.5 ? ease(t * 2) : 1 - ease(t * 2 - 1); if (q < 1) { const m = Math.floor(n3), X = lerp(128, 256 + m * 40, f), Y = 216; if (t < 0.5) pot(X + 24, Y + 24, 32, 1); one(X, Y, LAMP, 6.4, 1, now); } else one(226, 216, LAMP, 6.4, 1, now);
    },
    both: ({ s, now }) => {
      // 两边的人走到同一只罐子前：蓝白的是以色列人，浅绿的是住在他们当中的外族人
      const q = ramp(s, 0, 4.6); land(122, 0.36); tents([[-10, 152, 0.62], [70, 146, 0.56], [-120, 150, 0.6]], 0.7); for (const [x, y, k] of [[330, 148, 1.5], [396, 152, 1.6], [490, 150, 1.6]]) C.tent(x, y, k, 0.7); glow(200, 214, 90, 0.35 * q); pot(200, 246, 60, 1); lid(200, 246, 60); for (let n = 0; n < 11; n++) for (const e of [-1, 1]) { const x1 = 200 + e * (56 + RND[n + 20] * 92), y1 = 196 + RND[n + 44] * 62; light(lerp(200 + e * (190 + RND[n] * 160), x1, q), y1, 5, e < 0 ? LAMP : GER, 1); }
    },
    touch: ({ s, now }) => {
      // 帐棚里一点灭了的光；活着的走近，碰了一下，自己也蒙上了灰
      const a = ramp(s, 0.2, 2.2), b = ramp(s, 3.4, 6); land(118, 0.22); glow(180, 190, 130, 0.25); longTent(180, 236, 2.7, 0.45); C.spent(150, 216, 8); const x = lerp(lerp(380, 172, a), 318, b); prints((v) => [lerp(400, 176, v), 238], a, LAMP, 1.2, 0.07); dull(x, lerp(220, 214, b), 7.6, ramp(s, 2, 3), now);
    },
    week: ({ s, now }) => {
      // 七个日头一个接一个升起；第三天洒，第七天洒，灰退掉
      const d = cl(s / 7.4) * 7.2; land(168, 0.3 + 0.1 * Math.sin(d * TAU)); for (let n = 0; n < 7; n++) { const u = (n - 3) / 3, x = 200 + u * 158, y = 84 + u * u * 46, on = ramp(d, n + 0.1, n + 0.7), z = n === 2 || n === 6; if (on < 1) { ell(x, y, 10, 10); fill('rgba(70,78,118,0.9)'); ink('150,160,200', 0.8, 1); } if (on > 0) C.fade(on, () => { glow(x, y, z ? 46 : 30, 0.5, '255,206,130'); ell(x, y, z ? 13 : 9.5, z ? 13 : 9.5); fill('#ffe0a0'); }); } const q3 = ramp(d, 2.5, 4.2), q7 = ramp(d, 6, 7.1); bowl(84, 236, 0.62, 0); ell(84, 237, 27, 6); fill('#5d86ac'); one(110, 212, LAMP, 6.4, 1, now); hyssop(128, 222, 0.95, 0.6 + 0.4 * Math.sin(Math.PI * Math.max(q3 % 1, q7 % 1))); if (q3 > 0) spray(144, 196, 232, 236, 34, q3, 0); if (q7 > 0) spray(144, 196, 232, 236, 40, q7, 30); dull(236, 216, 9.4, 1 - 0.45 * ramp(d, 3.2, 4.2) - 0.55 * ramp(d, 6.6, 7.2), now);
    },
    stain: ({ s, now }) => {
      // 水摆在一边没有用；灰跟着他，沾到会幕脚下的地上
      const q = ramp(s, 0, 4), b = ramp(s, 2.6, 7); land(108, 0.26); const V = view({ x: 246, y: 176, k: 5.6 }); glow(250, 150, 120, 0.4 * (1 - b * 0.75)); for (let n = 0; n < 26; n++) { const z = ramp(b, n / 40, n / 40 + 0.35); ell(lerp(176, 330, n / 25) + (RND[n + 500] - 0.5) * 30, 212 + (RND[n + 530] - 0.5) * 36, 26 * z, 9 * z); fill(`rgba(104,88,84,${0.3 * z})`); } shrine(V, now, { screen: 1 }); g.save(); g.globalAlpha = 0.34 * b; quad([V(-0.5, -0.5, 0), V(30.5, -0.5, 0), V(30.5, -0.5, 4), V(-0.5, -0.5, 6)], '#4a4048'); g.restore(); bowl(60, 240, 0.6, 0); ell(60, 241, 26, 5.6); fill('#5d86ac'); hyssop(92, 252, 0.9, 1.25); const x = lerp(96, 214, q); prints((v) => [lerp(110, 214, v), 236], q, '178,150,134', 1.3, 0.1); dull(x, 222, 8.6, 1, now);
    },
    tent: ({ s, now }) => {
      // 帐棚里的一切都蒙上灰：人、罐子，从那点灭了的光往外一层层
      const q = ramp(s, 1.2, 6.2); land(112, 0.2); longTent(200, 250, 3.7, 0.5); for (let n = 0; n < 34; n++) { const z = ramp(q, RND[n] * 0.5, 0.5 + RND[n] * 0.5), t = RND[n + 200] * TAU; ell(200 + Math.cos(t) * 128 * z * RND[n + 240] ** 0.5, 222 + Math.sin(t) * 24 * z, 1.8, 1.4); fill(`rgba(190,162,142,${0.9 * z})`); } C.spent(222, 226, 9); pot(140, 247, 46, 1, q > 0.5 ? '#4c4448' : '#6a4a3a'); pot(256, 249, 24, 1, q > 0.6 ? '#4c4448' : '#6a4a3a'); dull(176, 212, 7, ramp(q, 0.1, 0.35), now); dull(286, 212, 7, ramp(q, 0.2, 0.45), now); dull(312, 232, 6.4, ramp(q, 0.55, 0.85), now); dull(98, 230, 6.4, ramp(q, 0.6, 0.9), now);
    },
    jars: ({ s, now }) => {
      // 左边的罐子敞着口，灰飘进去；右边的盖着布、扎紧了绳，灰进不去
      const q = ramp(s, 0.4, 6.4); land(150, 0.16); glow(200, 180, 170, 0.22); quad([[40, 236], [360, 234], [400, 258], [10, 260]], '#5b3f35', '206,150,112', 1, 1.2); for (let n = 0; n < 9; n++) seg(40 + n * 40, 237, 18 + n * 46, 258, '226,176,124', 0.45, 1); pot(120, 248, 130, 1, '#6a4a3a'); ell(120, 118, 21, 6); fill('#120d16'); ink(SAND, 1, 1.5); pot(280, 248, 130, 1, '#6a4a3a'); lid(280, 248, 130); for (let n = 0; n < 70; n++) { const t = q * 1.7 - RND[n] * 0.7, to = n % 2; if (t <= 0) continue; const x0 = lerp(20, 380, RND[n + 100]), y0 = 20 + RND[n + 140] * 40; if (!to) { const u = ease(cl(t)); ell(lerp(x0 * 0.6, 120 + (RND[n + 180] - 0.5) * 30, u), lerp(y0, 118 + (RND[n + 220] - 0.5) * 6, u), 1.9, 1.5); fill(`rgba(196,166,144,${0.95})`); } else { const u = ease(cl(t)), e = RND[n + 180] > 0.5 ? 1 : -1; ell(lerp(200 + x0 * 0.45, 280 + e * (56 + RND[n + 260] * 28), u) , lerp(y0, 242 + RND[n + 220] * 10, u), 1.9, 1.5); fill('rgba(196,166,144,0.95)'); } } if (q > 0.5) { g.globalAlpha = 0.42 * ramp(q, 0.5, 1); ell(120, 196, 54, 44); fill('#3a3438'); g.globalAlpha = 1; for (let n = 0; n < 60; n++) { const t = RND[n + 400] * TAU, d = RND[n + 460] ** 0.5; ell(120 + Math.cos(t) * 52 * d, 198 + Math.sin(t) * 42 * d, 2, 1.5); fill(`rgba(196,166,144,${0.9 * ramp(q, 0.5 + RND[n] * 0.3, 0.9)})`); } }
    },
    field: ({ s, now }) => {
      // 野外：一把刀旁边灭了的光，另一点自己灭了的，一堆坟上的石头；走过的人蒙上了灰
      const q = ramp(s, 0, 6.4), P = (v) => [lerp(-30, 352, v), 238 - Math.sin(v * Math.PI) * 10]; land(134, 0.4); bush(150, 276, 26, 200); K.at(92, 204, 1.25, () => { quad([[-4, 14], [-5, 0], [-9, -20], [-8, -34], [0, -50], [8, -34], [9, -20], [5, 0], [4, 14]], '#b98650', '255,236,196', 1, 1.5); seg(0, 12, 0, -46, '255,246,220', 0.9, 1.1); seg(-8, 15, 8, 15, '255,226,170', 1, 3); seg(0, 17, 0, 32, '104,68,44', 1, 6.4); seg(-4, 33, 4, 33, '255,226,170', 1, 3.4); }); C.spent(150, 200, 7.5); C.spent(222, 190, 7.5); graves(320, 206, 0.95); prints(P, q, '196,176,170', 1.2, 0.05); dull(...P(q), 8, ramp(q, 0.4, 0.6), now);
    },
    mix: ({ s, now }) => {
      // 先放灰，再倒上从石缝里流出来的活水
      land(156, 0.4); const a = ramp(s, 0.2, 2.4), b = ramp(s, 2.6, 7); path([[276, 300], [288, 214], [300, 190], [304, 128], [322, 82], [338, 70], [372, 78], [410, 44], [520, 30], [640, 70], [830, 40], [830, 300]]); g.closePath(); fill('#3b3346'); ink(SAND, 1, 1.5); for (const pts of [[[322, 82], [330, 130], [318, 180], [326, 260]], [[372, 78], [362, 120], [378, 170], [366, 240]], [[410, 44], [418, 110], [404, 170]], [[300, 190], [340, 200], [366, 192]], [[520, 30], [510, 120], [530, 210]]]) { path(pts); ink(SAND, 0.45, 1.1); } K.at(0, 0, 0, () => { shape([[326, 78], [306, 88, 292, 112]]); ink('150,190,226', 1, 7); shape([[326, 78], [306, 88, 292, 112]]); ink('70,122,178', 1, 4.6); }); stream(292, 111, b > 0.02 ? 224 : 288, b > 0.02 ? 196 : 244, '150,206,255', 6, now, 1); glow(200, 190, 110, 0.25); bowl(190, 196, 1.7, 0); g.save(); ell(190, 196, 84, 21); g.clip(); if (b < 0.98) heapOf(190, 214, 60, 24 * a * (1 - b * 0.7)); if (b > 0.02) { ell(190, lerp(216, 200, b), 80 * (0.5 + 0.5 * b), 18 * (0.5 + 0.5 * b)); fill('#6f93b4'); ink(LAMP, 1, 1.2); for (let n = 0; n < 22; n++) { const t = RND[n + 60] * TAU + now * 0.3, r = RND[n + 90] ** 0.5; ell(190 + Math.cos(t) * 70 * r * b, 201 + Math.sin(t) * 13 * r * b, 2.2, 1.2); fill('rgba(74,68,78,0.95)'); } } g.restore(); if (s < 2.7) { K.at(116, 124, 0.95, () => pot(0, 30, 52, 1)); stream(140, 128, 178, 200, ASH, 6, now, a > 0.05 ? 1 : 0); } else pot(70, 252, 52, 1); one(60, 178, LAMP, 7.6, 1, now);
    },
    sprinkle: ({ s, now }) => {
      // 牛膝草一甩，水点洒到帐棚上、罐子上、人身上
      const q = [ramp(s, 0.2, 2.2), ramp(s, 2.4, 4.4), ramp(s, 4.6, 6.8)], w = Math.sin(Math.PI * Math.max(...q.map((v) => (v < 1 ? v : 0)))); land(116, 0.4); longTent(236, 202, 2, 0.4 + 0.3 * q[0]); pot(172, 250, 34, 1, '#6a4a3a'); pot(206, 254, 28, 1, '#6a4a3a'); bowl(66, 246, 0.72, 0); ell(66, 247, 31, 7); fill('#6f93b4'); ink(LAMP, 0.9, 1); one(62, 206, LAMP, 7.6, 1, now); hyssop(84, 218, 0.95, 0.35 + 0.75 * w); spray(118, 184, 236, 158, 70, q[0], 0, WET, 26); spray(118, 190, 190, 236, 28, q[1], 60, WET, 18); spray(118, 190, 312, 236, 42, q[2], 120, WET, 24); [[286, 228], [316, 242], [346, 224]].forEach(([x, y], n) => dull(x, y, 6.6, 1 - 0.6 * ramp(q[2], 0.4 + n * 0.1, 0.9), now));
    },
    evening: ({ s, now }) => {
      // 衣服洗好晾着，太阳落下，那点光干净了，走回营里
      const k = ramp(s, 0, 4.6), b = ramp(s, 4, 8), h = 128; sky(0.2 + 0.8 * k); dawn(0.8 * (1 - k * 0.94)); low(78, lerp(h - 24, h + 18, k), 12, now, h); far(h - 4, 0.7); earth(h, '#2f2738', SAND, 0.5); [[250, 156, 0.62], [324, 162, 0.68], [396, 156, 0.62], [282, 190, 0.8], [368, 196, 0.84], [470, 180, 0.76]].forEach(([x, y, z]) => longTent(x, y, z, 0.3 + 0.7 * k)); people(170, 240, 34, { r: 2.8, skip: (x) => x < 240 }); line(24, 122, 168, 1, now); water(80, 262, 0.62, now); const P = (v) => [lerp(154, 300, v), 236 - v * 14]; prints(P, b, LAMP, 1.2, 0.09); dull(...P(b), 8.4, 1 - ramp(s, 1.6, 4), now); moonAt(192, 46, 10, 0.5, k);
    },
    cut: ({ s, now }) => {
      // 水和牛膝草还摆在营边；他一个人越走越远，走进黑里
      const q = ramp(s, 0, 6.6); sky(1); dawn(0.08); far(122, 0.5); earth(126, '#221f32', SAND, 0.4); [[-150, 158, 0.6], [-70, 152, 0.56], [10, 158, 0.6], [84, 152, 0.56], [-110, 194, 0.8], [-10, 198, 0.84], [84, 194, 0.78]].forEach(([x, y, z]) => longTent(x, y, z, 0.8)); people(204, 252, 34, { r: 3, skip: (x) => x > 104 }); bowl(156, 246, 0.6, 0); ell(156, 247, 26, 5.6); fill('#6f93b4'); hyssop(188, 256, 0.85, 1.25); const P = (v) => [lerp(196, 372, v), 228 - v * 58]; prints(P, q, '178,150,134', 1.1, 0.055); dull(...P(q), lerp(8, 4.6, q), 1, now);
    },
    pass: ({ s, now }) => {
      // 不洁净的人碰过罐子，罐子就蒙灰；别人再碰那罐子，也蒙灰；等到晚上，灰才退
      const a = ramp(s, 0.2, 1.6), b = ramp(s, 1.7, 2.6), c = ramp(s, 2.8, 4.2), k = ramp(s, 5.2, 8.4), h = 130; sky(0.3 + 0.7 * k); dawn(0.75 * (1 - k * 0.94)); low(320, lerp(h - 26, h + 18, k), 12, now, h); far(h - 4, 0.7); earth(h, '#2f2738', SAND, 0.5); line(-30, 74, 164, 1, now); water(24, 250, 0.7, now); one(84, 226, LAMP, 6.8, 1, now); pot(214, 246, 58, 1, b > 0.5 && k < 0.8 ? '#4c4448' : '#7a5240'); if (b > 0 && k < 0.8) for (let n = 0; n < 16; n++) { ell(214 + (RND[n + 700] - 0.5) * 64, 246 - RND[n + 730] * 62, 1.7, 1.3); fill(`rgba(190,162,142,${b * (1 - k)})`); } dull(lerp(120, 172, a), 212, 7.6, 1, now); dull(lerp(368, 258, c), 214, 7.6, ramp(s, 4, 4.8) * (1 - ramp(k, 0.7, 1)), now); moonAt(120, 48, 10, 0.5, k);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
