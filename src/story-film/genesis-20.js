// 《创世记》第 20 章故事版的画面：亚伯拉罕寄居基拉耳、说撒拉是妹妹、亚比米勒的梦、早上的责问、送她回来、祷告以后家里又有了孩子。
// 光的说法照第 17–19 章：亚伯拉罕 金带光圈，撒拉 淡粉；基拉耳王亚比米勒 紫加一条窄额带，他的臣仆 小的蓝白；上帝 = 没有轮廓的金光；怕的人 红。
// 夫妻 = 两点光中间连着的一条金线：他说是妹妹，线就藏起来；送回来，线又连上。银子画成切开的碎块，那时没有钱币，一共一千块。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from './kit.js';
import { RED, WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { FOLKC, KING, SARAH } from './genesis-17.js';
import { VISIT, plain } from './genesis-18.js';

export const BEATS = [
  { at: '往南地迁移', set: 'south', dur: 7.5, p: { on: 1 } },
  { at: '他说起妻子撒拉', set: 'say', dur: 7, p: { on: 1 } },
  { at: '派人把撒拉接了去', set: 'take', dur: 7, p: { on: 1 } },
  { at: '在梦中来到亚比米勒', set: 'dream', dur: 7, p: { come: 1 } },
  { at: '手是干净的', set: 'dream', dur: 7, p: { come: 1, clean: 1, zoom: 1.6, zx: 200, zy: 190 } },
  { at: '我也拦住了你', set: 'bar', dur: 7, p: { on: 1 } },
  { at: '他会替你祷告', set: 'back', dur: 7.5, p: { on: 1 } },
  { at: '你要是不送回去', set: 'else', dur: 7, p: { on: 1 } },
  { at: '他们都非常害怕', set: 'morning', dur: 7, p: { on: 1 } },
  { at: '你对我们做了什么', set: 'face', dur: 6.5, p: { on: 1 } },
  { at: '为了我的妻子杀我', set: 'fear', dur: 7, p: { on: 1 } },
  { at: '只是不是我母亲的女儿', set: 'kin', dur: 7.5, p: { on: 1 } },
  { at: '我们无论到什么地方', set: 'roam', dur: 8, p: { on: 1 } },
  { at: '亚比米勒拿了羊群牛群', set: 'gifts', dur: 7.5, p: { on: 1 } },
  { at: '你看哪里好就住哪里', set: 'land', dur: 7, p: { on: 1 } },
  { at: '一千块银子', set: 'silver', dur: 7.5, p: { on: 1 } },
  { at: '亚伯拉罕向上帝祷告。', set: 'pray', dur: 6.5, p: { on: 1 } },
  { at: '她们就能生育了', set: 'heal', dur: 8, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }])); START.dream = { come: 0, clean: 0, ...FULL };

const RND = (() => { const q = seeded(2020); return Array.from({ length: 600 }, q); })();
/** 一千块碎银子，堆成一堆：[x, y, 转角]，从底往上 */
const SILVER = (() => { const q = seeded(1000), out = []; for (let n = 0; n < 1000; n++) { const u = n / 1000, h = 58 * u ** 1.15, w = 74 * (1 - u) ** 0.62 + 2; out.push([(q() + q() - 1) * w * 1.05, -h - q() * 3, q() * Math.PI]); } return out; })();
const SCRUB = (() => { const q = seeded(808), out = []; for (let n = 0; n < 90; n++) out.push([L + q() * (R - L), q(), 0.5 + q() * 0.7, q() * 9]); return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { at, ell, fill, g, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const A = plain(K), { abe, air, chuckle, cradle, folk, glory, ground, haze, house, isaac, king, longTent, ox, plant, ribbon, sarah, see, shape, sheep, steps, sun, tent, town, veil } = A;
  const step = (F, k, c, N = 14) => { const st = []; for (let n = 0; n < N; n++) st.push(F(n / N)); steps(st, k, c, 0.85); };
  /** 南地：干旱，黄褐的地，疏疏的矮草和石头 */
  const negev = (now, day = 0.6, y = 172) => { air(day, y + 20); hills(y, L, R, 0.9); ground(y, '#54463a', 0.6); for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y + 16 + n * 24 + Math.sin(x * 0.018 + n * 2) * 5]); path(pts); ink(CLAY, 0.34, 0.9); } for (const [x, u, z, t] of SCRUB) { if (u > 0.2 && u < 0.92 && x > 10 && x < 390) continue; const yy = y + 6 + u * 116; if (t > 5) plant('grass', x, yy, z * (0.5 + u * 0.6), now, t); else { ell(x, yy, 6 * z, 3.4 * z); fill('#6b5a4c'); ink(CLAY, 0.7, 0.8); } } };
  /** 夫妻中间的金线。a 看得见几成，藏起来的时候只剩断开的淡点 */
  const bond = (x0, y0, x1, y1, a) => { const C = [lerp(x0, x1, 0.36), y0 + 15, lerp(x0, x1, 0.64), y1 - 15]; if (a > 0.02) for (const [c, w] of [['255,226,158', 3], ['255,250,232', 1]]) { shape([[x0, y0], [...C, x1, y1]]); ink(c, a, w); } if (a < 0.98) for (let n = 1; n < 9; n++) { const t = n / 9, q = 1 - t, B = (p, u, v, e) => q ** 3 * p + 3 * q * q * t * u + 3 * q * t * t * v + t ** 3 * e; ell(B(x0, C[0], C[2], x1), B(y0, C[1], C[3], y1), 1.4, 1.4); fill(`rgba(${PALE},${0.55 * (1 - a)})`); } };
  /** 王的房子：高一点的两层泥砖平顶屋，木柱门廊 */
  const palace = (x, y, z, lit = 0.8) => at(x, y, 0, () => { g.scale(z, z); house(0, 0, 150, 62, lit); house(-26, -62, 84, 40, lit); g.beginPath(); g.rect(-60, -34, 120, 6); fill('#4a3422'); ink(WOODC, 1, 1.3); for (const q of [-54, -26, 26, 54]) { g.beginPath(); g.rect(q - 3, -28, 6, 28); fill('#5a4028'); ink(WOODC, 1, 1.1); } });
  /** 屋里的夜：泥墙、木柱、一个小窗洞看得见星 */
  const chamber = (now) => { g.fillStyle = '#2a2230'; g.fillRect(L - 300, -500, R - L + 600, 730); for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = -20 + RND[n + 60] * 230; seg(x, y, x + 14, y - 1, CLAY, 0.24, 0.8); } g.fillStyle = '#1b151c'; g.fillRect(L - 300, -500, R - L + 600, 512); for (let x = L + 8; x < R; x += 27) { g.beginPath(); g.rect(x, 12, 15, 11); fill('#4a3422'); ink(WOODC, 0.55, 0.9); } seg(L, 12, R, 12, WOODC, 0.6, 1.4); for (const x of [-190, 26, 374, 590]) { g.beginPath(); g.rect(x - 10, 34, 20, 192); fill('#4a3422'); ink(WOODC, 0.8, 1.3); g.beginPath(); g.rect(x - 24, 23, 48, 11); fill('#5a4028'); ink(WOODC, 0.8, 1.2); for (let n = 0; n < 7; n++) seg(x - 5 + (n % 3) * 5, 44 + n * 25, x - 5 + (n % 3) * 5, 62 + n * 25, WOODC, 0.35, 0.8); } g.fillStyle = '#231c26'; g.fillRect(L - 300, 226, R - L + 600, 600); seg(L, 226, R, 226, PALE, 0.5, 1); for (let n = 1; n < 5; n++) seg(L, 226 + n * 14, R, 226 + n * 14, PALE, 0.12, 0.6); };
  /** 矮榻：木架，编的面，织毯 */
  const couch = (x, y, w) => { for (const e of [-1, 1]) { path([[x + e * w * 0.45 - 5, y - 14], [x + e * w * 0.45 + 5, y - 14], [x + e * w * 0.45 + 3, y + 2], [x + e * w * 0.45 - 3, y + 2]]); g.closePath(); fill('#5a4028'); ink(WOODC, 1, 1.2); } g.beginPath(); g.rect(x - w / 2, y - 20, w, 8); fill('#5a4028'); ink(WOODC, 1, 1.3); for (let n = 0; n < w / 7; n++) seg(x - w / 2 + 3 + n * 7, y - 19, x - w / 2 + 7 + n * 7, y - 13, LAMP, 0.6, 1); const N = Math.floor(w / 9), M = []; for (let n = 0; n <= N; n++) M.push([x - w / 2 + 3 + (n * (w - 6)) / N, y - 24 - RND[n + 200] * 1.2]); shape([[x - w / 2 + 2, y - 20], ...M, [x + w / 2 - 2, y - 20]]); g.closePath(); fill('#6d5a55'); ink('236,218,196', 0.9, 1.2); for (let n = 0; n < N * 2; n++) { const q = x - w / 2 + 8 + RND[n + 240] * (w - 16); g.beginPath(); g.arc(q, y - 21.4 - RND[n + 280] * 0.8, 1.6, Math.PI, TAU); ink('236,218,196', 0.55, 0.8); } };
  const flock = (x, y, now, t) => { sheep(x, y, 0.72, t); sheep(x - 32, y + 12, 0.8, t); sheep(x - 58, y - 4, 0.68, t); sheep(x - 76, y + 16, 0.82, t); };
  const talk = (x, y, dir, now, c, a = 1, far = 80, w = 0.42) => { if (a > 0.01) for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; g.beginPath(); g.arc(x, y, 17 + t * far, dir - w, dir + w); ink(c, (1 - t) * a, 1.8); } };
  /** 发抖的小光 */
  const shaky = (x, y, now, a, n) => { const j = Math.sin(now * 17 + n * 2) * 1.6 * a; folk(x + j, y, now, 1, 4.2); if (a > 0.1) for (const e of [-1, 1]) { g.beginPath(); g.arc(x + j, y, 9, (e > 0 ? 0 : Math.PI) - 0.5, (e > 0 ? 0 : Math.PI) + 0.5); ink(FOLKC, 0.7 * a, 1.2); } };

  return {
    south({ now, p }) {
      // 干旱的南地，两点光领着羊群慢慢走，右边远处是基拉耳城
      const k = ease(p.on), t = p.on < 0.98 ? now * 5 : 0, X = lerp(150, 252, k); negev(now, 0.62); town(326, 190, 0.38, now, { lit: 0.6 }); step((u) => [lerp(-60, X - 12, u), 258 + Math.sin(u * 9) * 3], 1, GOLD, 22); flock(X - 70, 250, now, t); ox(X - 176, 254, 0.66, t); abe(X + 22, 240, now, 1, 7.4); sarah(X - 14, 236, now, 1, 6.4);
    },
    say({ now, p }) {
      // 帐篷前，他对城里来的人说话；他和她中间那条金线慢慢淡下去，只剩几粒断开的点
      const k = p.on, a = 1 - ease(cl(k * 1.7 - 0.4)); negev(now, 0.5); longTent(92, 216, 168, { door: 0.2 }); town(400, 186, 0.34, now, { lit: 0.6 }); bond(92, 236, 184, 240, a); sarah(92, 232, now, 1, 7); abe(184, 236, now, 1, 7.6); talk(184, 236, 0, now, GOLD, cl(k * 4)); for (const [x, y] of [[288, 236], [312, 224], [318, 248], [340, 236]]) folk(x, y, now, 1, 4.8);
    },
    take({ now, p }) {
      // 两点光把淡粉的光领走，走进王的房子；帐篷这边只剩他一点，中间的淡点越拉越长
      const k = ease(p.on), x = lerp(120, 296, k); negev(now, 0.3); palace(308, 212, 0.9); longTent(48, 214, 120, { door: 0.4 }); king(308, 206, now, 1, 6.4); for (let q = 0; q < 1; q += 0.07) { const px = lerp(98, x, q); if (px < x - 8) { ell(px, 252 - q * 16 + Math.sin(q * 5) * 5, 1.5, 1.5); fill(`rgba(${PALE},0.75)`); } } step((u) => [lerp(116, 292, u), 262 - u * 20], k, SARAH, 16); folk(x + 20, lerp(244, 226, k), now, 1, 5); folk(x - 18, lerp(258, 240, k), now, 1, 5); sarah(x, lerp(250, 232, k), now, 1, 6.8); abe(92, 244, now, 1, 7.2);
    },
    dream({ now, p }) {
      // 夜里，王睡在榻上；屋里亮起一团大光。然后他的光升起来，外面的紫淡下去，露出里面一点干净的白
      zoomIn(p);
      const c = ease(p.come), w = ease(p.clean), y = lerp(222, 190, w); chamber(now); glory(200, 62, c, now, 84); haze(200, 190, 200 * c, 60 * c, 0.9 * c, VISIT); couch(200, 254, 150); talk(200, 78, Math.PI / 2, now, VISIT, c * (1 - w), 100, 0.6); king(200, y, now, 1, lerp(7, 9.4, w)); if (w > 0.01) { haze(200, y, 44 * w, 36 * w, 1.2 * w, '244,248,255'); light(200, y, 6 * w, '250,252,255', w); talk(200, y, -Math.PI / 2, now, KING, w, 60, 0.36); }
      g.restore();
    },
    bar({ now, p }) {
      // 他往她那边去，她周围的地上亮起一圈光，他在圈外停住了
      const k = p.on, b = ease(cl(k * 2.2 - 0.6)), x = lerp(70, 146, ease(cl(k * 1.8))); chamber(now); glory(216, 4, 1, now, 66); if (b > 0.01) { haze(312, 262, 110 * b, 34 * b, 0.8 * b, VISIT); ell(312, 264, 80 * b, 22 * b); ink('255,240,204', b, 2.2); ell(312, 264, 85 * b, 25 * b); ink(GOLD, 0.6 * b, 1); } step((u) => [lerp(40, 140, u), 254], ease(cl(k * 1.8)), KING, 9); king(x, 236, now, 1, 7.6); couch(312, 266, 104); sarah(312, 226, now, 1, 7.4); if (b > 0.7) ring(312, 226, 22, '255,240,204', (b - 0.7) * 3, 1.6);
    },
    back({ now, p }) {
      // 一条亮的路：她从王的房子走回他身边；他的祷告升上去，光落到王的房子上，房子里的光都亮着
      const k = p.on, m = ease(cl(k * 1.8)), h = ease(cl(k * 2.4 - 1.3)), x = lerp(284, 128, m); negev(now, 0.3); glory(200, 0, 1, now, 74); palace(308, 210, 0.84, 0.35 + 0.6 * h); step((u) => [lerp(284, 134, u), 258], m, SARAH, 15); abe(88, 240, now, 1, 7.6); sarah(x, 244, now, 1, 7); if (m > 0.9) bond(88, 244, x, 248, (m - 0.9) * 10); ribbon([[88, 222], [96, 160], [130, 90], [170, 36]], ease(cl(k * 2.4 - 0.9)), 10, now, 1); ribbon([[230, 36], [286, 80], [314, 120], [300, 144]], h, 10, now, 1); haze(308, 180, 90 * h, 60 * h, 1.1 * h); king(300, 240, now, 1, 7); for (const [q, r] of [[330, 246], [346, 236], [274, 230]]) folk(q, r, now, 1, 4.2);
    },
    else({ now, p }) {
      // 另一条路：她还留在王的房子里，屋里的灯和人的光一点点灭掉，只剩空圈
      const k = p.on; negev(now, 0.1); const d = (n) => ease(cl(k * 2 - n * 0.13)); palace(212, 224, 1.25, 0.85 * (1 - ease(k))); veil('4,5,12', 0.35 * k); const out = (x, y, r, a, draw) => { draw(1 - a); if (a > 0.02) { ell(x, y, r, r); fill(`rgba(8,10,20,${a})`); ring(x, y, r, PALE, 0.9 * a, 1.6); } }; [[78, 246], [104, 262], [132, 246], [162, 264], [256, 264], [284, 246], [310, 262], [338, 246], [-20, 252], [420, 256], [-90, 262], [490, 246]].forEach(([x, y], n) => out(x, y, 4.6, d(n), (a) => folk(x, y, now, a, 4.6))); out(200, 246, 8, d(9), (a) => king(200, 246, now, a, 8)); sarah(228, 236, now, 1, 5.6);
    },
    morning({ now, p }) {
      // 清早，院子里：王在当中说，臣仆围成半圈，听着听着都抖起来
      const k = p.on, s = ease(cl(k * 1.8 - 0.5)); air(0.62, 180); haze(330, 150, 300, 80, 1.1, '244,180,116'); hills(166, L, R, 0.8); ground(166, '#4a3f3a'); for (const [x, w, h] of [[-120, 90, 60], [-230, 80, 50], [500, 90, 62], [610, 80, 48]]) house(x, 194, w, h, 0.3); palace(200, 200, 1.05, 0.45); talk(200, 226, Math.PI / 2, now, KING, 1, 60, 1.1); king(200, 222, now, 1, 8.4); for (let n = 0; n < 15; n++) { const t = Math.PI * (0.03 + (n / 14) * 0.94); shaky(200 + Math.cos(t) * (lerp(92, 146, s) + (n % 2) * 20), 222 + Math.sin(t) * (lerp(26, 42, s) + (n % 2) * 12), now, s, n); }
    },
    face({ now, p }) {
      // 王和他面对面；责问一道道过来，他的光往后退、低下去
      const k = p.on, b = ease(cl(k * 1.2 - 0.2)); negev(now, 0.56); palace(326, 206, 0.8, 0.4); longTent(4, 212, 110, { door: 0.4 }); for (const [x, y] of [[290, 254], [310, 240], [330, 256], [350, 242]]) folk(x, y, now, 1, 4.2); king(248, 232, now, 1, 10); for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n / 5) % 1; g.beginPath(); g.arc(248, 232, 24 + t * 104, Math.PI - 0.4, Math.PI + 0.4); ink(KING, (1 - t) * cl(k * 3), 2.6); } abe(lerp(178, 84, b), lerp(230, 262, b), now, 1, lerp(8.6, 5.2, b));
    },
    fear({ now, p }) {
      // 他心里想的：这地方的人变成一圈红光，朝他逼近；她在旁边，他的光缩成一小点
      const k = p.on, f = ease(k); negev(now, 0.16); veil('5,8,19', 0.25); town(200, 184, 0.44, now, { lit: 0.4 }); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU + 0.12, d = lerp(1.9, 1, ease(cl(k * 1.5 - RND[n] * 0.4))), x = 190 + Math.cos(t) * 116 * d, y = 238 + Math.sin(t) * 40 * d; if (y < 176) continue; light(x, y, 4.6, RED, cl(k * 3)); for (let m = 1; m < 4; m++) light(x + Math.cos(t) * m * 7, y + Math.sin(t) * m * 5, 4 - m, RED, 0.35 * (1 - m / 4) * cl(k * 3) * (1 - f * 0.4)); } haze(190, 238, 160, 60, 0.5 * f, RED); bond(172, 240, 214, 236, 1 - 0.6 * f); sarah(214, 234, now, 1, 6.6); abe(172, 238, now, 1, lerp(8, 4.8, f)); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU, j = Math.sin(now * 16 + n) * 1.6; seg(172 + Math.cos(t) * (14 + j), 238 + Math.sin(t) * (14 + j), 172 + Math.cos(t) * (18 + j), 238 + Math.sin(t) * (18 + j), PALE, f, 1.3); }
    },
    kin({ now, p }) {
      // 一个父亲，左右两位母亲：一边生了他，一边生了她；然后两点光中间连上金线
      const k = p.on, a = ease(cl(k * 2.2)), b = ease(cl(k * 2.6 - 1.4)); sky(0.9); hills(150, L, R, 0.7); ground(150, '#3a3436'); tent(200, 158, 1); tent(96, 168, 0.9); tent(304, 168, 0.9); const F = [200, 178], M1 = [96, 188], M2 = [304, 188], C1 = [146, 246], C2 = [254, 246]; const tr = (p0, p1, u, c) => { for (let q = 0.1; q < 0.92; q += 0.075) if (q < u) { ell(lerp(p0[0], p1[0], q), lerp(p0[1], p1[1], q) + 3, 2.1, 1.4); fill(`rgba(${c},0.95)`); } }; tr(F, C1, a, '255,196,120'); tr(F, C2, a, '255,196,120'); tr(M1, C1, a, '170,226,190'); tr(M2, C2, a, '206,180,246'); A.who('255,196,120', ...F, now, 1, 7.4, 1); A.who('170,226,190', ...M1, now, 1, 6.2, 1); A.who('206,180,246', ...M2, now, 1, 6.2, 1); const m = ease(cl(k * 2.4 - 0.8)); if (b > 0.01) bond(C1[0], C1[1] + 2, C2[0], C2[1] + 2, b); abe(...C1, now, m, 7.4); sarah(...C2, now, m, 7);
    },
    roam({ now, p }) {
      // 一条长路，从远处绕过来，每到一处就支起一顶帐篷；两点光并排走，中间的线一路都藏着
      const k = p.on, W = [[330, 160], [250, 168], [128, 176], [86, 194], [170, 208], [296, 218], [318, 242], [214, 256]], P = (u) => { const m = cl(u, 0, 0.9999) * (W.length - 1), i = Math.floor(m), f = ease(m - i) * 0.35 + (m - i) * 0.65; return [lerp(W[i][0], W[i + 1][0], f), lerp(W[i][1], W[i + 1][1], f)]; }; negev(now, 0.44, 148); for (let n = 0; n < 88; n++) { const u = n / 88; if (u > k) break; const [x, y] = P(u), z = lerp(0.5, 1.2, u); ell(x + (n % 2 ? 2 : -2) * z, y + 5 * z, 2.4 * z, 1.2 * z); fill(`rgba(${n % 2 ? GOLD : SARAH},0.85)`); } [[1, 0.45], [2, 0.55], [3, 0.65], [5, 0.85], [6, 1]].forEach(([i, z]) => { const m = ease(cl((k - i / 7) * 12)); if (m > 0.02) tent(W[i][0] + (i % 2 ? 34 : -34) * z, W[i][1] - 6 * z, 0.95 * z, m); }); const [x, y] = P(k), z = lerp(0.55, 1, k); bond(x - 17 * z, y - 2, x + 17 * z, y - 2, 0); abe(x - 17 * z, y - 4, now, 1, 7.4 * z); sarah(x + 17 * z, y - 4, now, 1, 6.8 * z);
    },
    gifts({ now, p }) {
      // 羊群、牛群、男仆女仆，从王那边一队队过到他这边；最后她也走回来，线又连上
      const k = p.on, m = ease(cl(k * 1.4)), t = k < 0.7 ? now * 5 : 0, dx = lerp(210, 0, m); negev(now, 0.66); longTent(40, 206, 132, { door: 0.5 }); palace(352, 200, 0.6, 0.4); const left = (f, x, y, z) => at(x + dx, y, 0, () => { g.scale(-1, 1); f(0, 0, z, t); }); left(ox, 238, 226, 0.62); left(ox, 294, 232, 0.66); left(sheep, 186, 270, 0.78); left(sheep, 218, 262, 0.72); left(sheep, 248, 274, 0.8); left(sheep, 280, 264, 0.74); left(sheep, 312, 274, 0.8); for (let n = 0; n < 7; n++) folk(134 + dx + n * 10, 204 + (n % 2) * 13, now, 1, 4, n % 2 ? '236,200,226' : FOLKC); king(364, 236, now, 1, 7.6); const s = ease(cl(k * 2 - 0.6)), x = lerp(340, 128, s); if (s > 0.92) bond(74, 246, x, 246, (s - 0.92) * 12); sarah(x, 242, now, 1, 7); abe(74, 242, now, 1, 7.6);
    },
    land({ now, p }) {
      // 王指给他看：一片宽阔的地，光从近处铺到天边，井边、草地、坡上都可以住
      const k = ease(p.on), f = (x, a, b, c) => a + Math.sin(x * 0.012 + b) * c; air(lerp(0.4, 0.75, k), 160); hills(140, L, R, 1); for (const [a, b, c, col] of [[150, 1, 7, '#35483f'], [174, 3, 9, '#3f5344'], [204, 5, 9, '#4a5a46'], [238, 2, 6, '#544f40']]) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, f(x, a, b, c)]); path([...pts, [R, 800], [L, 800]]); g.closePath(); fill(col); path(pts); ink('170,206,176', 0.65, 1); } for (const [x, y, h, v] of [[62, 172, 30, 0], [120, 160, 22, 1], [318, 190, 44, 2], [352, 164, 24, 0], [-60, 200, 46, 1], [480, 204, 50, 0], [600, 180, 36, 2]]) A.oak(x, y, h, now, v); for (const [x, y, z] of [[178, 186, 0.36], [196, 192, 0.4], [214, 186, 0.36], [98, 214, 0.5], [122, 220, 0.5]]) sheep(x, y, z, 0, 1); ell(262, 214, 17, 6.4); fill('#1c1418'); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; ell(262 + Math.cos(t) * 18, 214 + Math.sin(t) * 7, 4.6, 3.4); fill('#6b5a50'); ink(PALE, 0.8, 0.9); } ell(262, 215, 10, 3); fill('#3f78b8'); const e = lerp(270, 140, k); { const q = g.createLinearGradient(0, e - 30, 0, e + 16); q.addColorStop(0, `rgba(6,10,24,${0.62 * (1 - k)})`); q.addColorStop(1, 'rgba(6,10,24,0)'); g.fillStyle = q; g.fillRect(L - 300, 140, R - L + 600, 600); } haze(200, e, 420, 34, 1.2 * Math.sin(Math.PI * k), '255,232,176'); talk(214, 254, -Math.PI / 2, now, KING, 1, 84, 0.8); king(214, 254, now, 1, 7.6); abe(168, 256, now, 1, 7.6);
    },
    silver({ now, p }) {
      // 一堆切碎的银块，正好一千块，旁边一根木桩挂着天平，一头放石头砝码；她的光在旁边，外面添上一圈干净的白光
      const k = p.on, N = Math.floor(1000 * cl(k * 1.4)), c = ease(cl(k * 2.4 - 1.3)); negev(now, 0.5); haze(190, 236, 130, 60, 0.9 * cl(k * 2), LAMP); shape([[104, 268], [190, 258, 270, 268]]); g.lineTo(276, 282); g.quadraticCurveTo(190, 290, 98, 282); g.closePath(); fill('#54303a'); ink('226,186,136', 1, 1.4); for (const [m, col] of [[0, '#8e99b4'], [1, '#c2ccdf'], [2, '#e6ecf8']]) { g.beginPath(); for (let n = m; n < N; n += 3) { const [x, y, a] = SILVER[n].map((v, i) => (i ? v : v * 0.9)), u = Math.cos(a) * 3.3, v = Math.sin(a) * 3.3; g.moveTo(190 + x - u - v * 0.5, 276 + y - v + u * 0.5); g.lineTo(190 + x + u - v * 0.5, 276 + y + v + u * 0.5); g.lineTo(190 + x + u + v * 0.5, 276 + y + v - u * 0.5); g.lineTo(190 + x - u + v * 0.5, 276 + y - v - u * 0.5); g.closePath(); } fill(col); ink('60,70,100', 0.7, 0.5); }
      const tilt = Math.sin(now * 1.1) * 0.07 * (1 - c), X = 84, Y = 168; path([[X - 4, 276], [X - 3, 160], [X - 10, 146], [X - 5, 144], [X, 154], [X + 6, 145], [X + 10, 148], [X + 4, 161], [X + 5, 276]]); g.closePath(); fill('#5a4028'); ink(WOODC, 1, 1.3); seg(X, 156, X, Y, LAMP, 0.9, 1.6); at(X, Y, tilt, () => { path([[-42, -1.6], [0, -3.4], [42, -1.6], [42, 1.6], [0, 3.4], [-42, 1.6]]); g.closePath(); fill('#7a5a38'); ink(WOODC, 1, 1.2); }); for (const e of [-1, 1]) { const x = X + e * 40, y = Y + e * 40 * tilt; for (const d of [-12, 12]) seg(x, y, x + d, y + 40, LAMP, 0.8, 1); shape([[x - 15, y + 40], [x, y + 49, x + 15, y + 40]]); g.closePath(); fill('#7a5a38'); ink(WOODC, 1, 1.3); if (e > 0) for (let n = 0; n < 5; n++) { const q = x - 8 + n * 4; path([[q - 2.6, y + 39], [q - 1.4, y + 35 - (n % 2) * 2], [q + 2.6, y + 36], [q + 2, y + 40]]); g.closePath(); fill('#c2ccdf'); ink('60,70,100', 0.8, 0.6); } else { ell(x, y + 36, 7, 4.6); fill('#4c4654'); ink(PALE, 0.9, 1); } }
      sarah(312, 232, now, 1, 8.6); if (c > 0.01) { haze(312, 232, 70 * c, 56 * c, 0.9 * c, '244,248,255'); ring(312, 232, 26 * c, '250,252,255', c, 2.8); ring(312, 232, 33 * c, '250,252,255', 0.5 * c, 1.2); }
    },
    pray({ now, p }) {
      // 傍晚空地上，他伏在地上，他的声音一层层升上去，上面的光亮起来
      const k = p.on, b = ease(cl(k * 2)); negev(now, 0.2); glory(200, 6, 0.35 + 0.65 * ease(k), now, lerp(56, 88, ease(k))); longTent(52, 206, 120, { door: 0.4 }); palace(350, 200, 0.5, 0.3); A.bowed(200, lerp(236, 250, b), now, b, GOLD, 8.6); for (let n = 0; n < 6; n++) { const t = (now * 0.2 + n / 6) % 1, y = lerp(232, 70, t); g.beginPath(); g.arc(200, y + 26, 26 + t * 22, -Math.PI / 2 - 0.7, -Math.PI / 2 + 0.7); ink(GOLD, Math.sin(Math.PI * t) * b, 1.9); }
    },
    heal({ now, p }) {
      // 光落在王的家里：一排空着的摇篮，一只接一只亮起小小的光
      const k = p.on, m = ease(cl(k * 2)); chamber(now); glory(200, 24, 1, now, 74); for (let n = 0; n < 13; n++) seg(80 + n * 20, 84 + ((n * 7) % 5) * 6, 56 + n * 24, lerp(90, 226, m), VISIT, 0.3 * m, 1.2); haze(200, 236, 230 * m, 60 * m, 0.7 * m, VISIT); king(200, 192, now, 1, 7.6); [[84, 252, 0.92, 1], [160, 266, 1.02, 0], [240, 266, 1.02, 2], [316, 252, 0.92, 3], [-70, 262, 1, 4], [470, 262, 1, 5]].forEach(([x, y, z, n]) => { const a = ease(cl(k * 2.6 - 0.7 - n * 0.24)); A.who('236,200,226', x + (x < 200 ? -4 : 4), y - 44, now, 1, 5, 1); cradle(x, y, z, a); if (a > 0.02) { light(x, y - 19 * z, 4.6 * a, '255,240,204', a); ring(x, y - 19 * z, 9.4, '255,240,204', 0.8 * a, 1.2); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
