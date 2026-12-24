// 《启示录》第 20 章的画面：锁链和无底坑，一千年，被围的城，天上的火，白色的大宝座，打开的卷轴，交出死人的海。
// 火湖只是远处一片火，不画受苦的人；人都是光。龙、城、火湖、锁链的画法从第 16、19 章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { STONE } from './luke-1.js';
import { BRIGHT, NATIONS, RND, WARM } from './revelation-1.js';
import { WRATH } from './revelation-15.js';
import { OURS } from './revelation-18.js';
import { lastProps } from './revelation-19.js';

export const BEATS = [
  { at: '手里拿着无底坑', set: 'come', dur: 7.5, p: {} },
  { at: '他抓住那龙', set: 'bind', dur: 7.5, p: {} },
  { at: '扔进无底坑，关上', set: 'pit', dur: 9, p: {} },
  { at: '我又看见一些宝座', set: 'thrones', dur: 7, p: { sit: 1 } },
  { at: '没有受过印记的人', set: 'souls', dur: 7.5, p: {} },
  { at: '他们都活过来', set: 'thrones', dur: 7.5, p: { sit: 1, reign: 1 } },
  { at: '其余的死人没有活过来', set: 'years', dur: 8, p: {} },
  { at: '他们要作上帝和基督的祭司', set: 'priests', dur: 7, p: {} },
  { at: '从关它的监牢里被放出来', set: 'loose', dur: 7.5, p: {} },
  { at: '多得像海边的沙', set: 'sand', dur: 7.5, p: {} },
  { at: '那蒙爱的城', set: 'siege', dur: 7.5, p: { near: 1 } },
  { at: '就有火从天上降下来', set: 'siege', dur: 8, p: { near: 1, fire: 1 } },
  { at: '扔进火和硫磺的湖里', set: 'lake', dur: 7.5, p: {} },
  { at: '一个白色的大宝座', set: 'white', dur: 7, p: { on: 1 } },
  { at: '从他面前逃走', set: 'white', dur: 8, p: { on: 1, flee: 1 } },
  { at: '都站在宝座前', set: 'stand', dur: 7.5, p: {} },
  { at: '案卷都打开了', set: 'books', dur: 8, p: {} },
  { at: '海交出了它里面的死人', set: 'sea', dur: 8, p: {} },
  { at: '这火湖就是第二次的死', set: 'end', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { thrones: { sit: 0, reign: 0 }, siege: { near: 0, fire: 0 }, white: { on: 0, flee: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, T = lastProps(K), { G, angel, band, beast, box, chair, cloud, dragon, fade, flame, ground, haze, heaven, jerusalem, john, key, lake, lamb, poly, roll, shade, shape, smoke, theOne } = T;
  /** 沿一条折线的粗铁链，画出 q 成 */
  const chain = (P, q = 1, z = 1) => { const N = P.length - 1; for (let n = 0; n < Math.floor(N * q); n++) { const [x, y] = P[n], [u, v] = P[n + 1], r = Math.atan2(v - y, u - x); for (const [c, w] of [['24,30,46', 4], ['196,208,232', 2]]) { ell(x, y, 5.4 * z, (n % 2 ? 1.6 : 3.4) * z, r); ink(c, 1, w * z); } } };
  const bez = (A, B, C, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * A[0] + 2 * u * t * B[0] + t * t * C[0], u * u * A[1] + 2 * u * t * B[1] + t * t * C[1]]; });
  const pit = (x, y, rx, ry, now) => { ell(x, y, rx, ry); fill('#080611'); ink(STONE, 1, 2); for (let n = 1; n < 5; n++) { ell(x, y + n * 3.4, rx * (1 - n * 0.09), ry * (1 - n * 0.12)); ink('190,96,90', 0.55 - n * 0.1, 1.1); } for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU, [u, v] = RND[n + 9]; at(x + Math.cos(t) * (rx + 5), y + Math.sin(t) * (ry + 4), u * 3, () => { poly([[-6 - u * 4, 3], [-5, -4 - v * 3], [4, -5], [7 + v * 3, 2], [0, 5]], '#4a4560', STONE, 0.9, 1); }); } void now; };
  /** 众人：站成一大片，前大后小 */
  const crowd = (now, y0, y1, N, k, c = LAMP, dim = 1) => { for (let n = 0; n < N; n++) { const [u, v, w] = RND[(n + 21) % 400], x = -205 + ((n * 0.618) % 1) * 810, y = lerp(y0, y1, v), a = cl(k * 1.7 - u * 0.7); if (a > 0.01) light(x, y, 2.4 + v * 2 + (w > 0.8 ? 1.6 : 0), n % 4 ? c : OURS, a * dim); } void now; };
  /** 白色的大宝座，(x, y) 是光的中心 */
  const white = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 230, 170, 1.4, BRIGHT); box(-46, -62, 92, 136, '#e9eefb', '255,255,255', 1, 2); box(-54, -72, 108, 12, '#ffffff', '170,184,220', 1, 1.3); for (const v of [-34, -10, 14]) seg(-46, v, 46, v, '170,184,220', 0.45, 1); for (const e of [-1, 1]) { box(e * 54 - 9, 10, 18, 64, '#dfe6f7', '255,255,255', 1, 1.5); } box(-46, 30, 92, 14, '#f6f8fe', '255,255,255', 1, 1.4); for (const e of [-1, 1]) { box(e * 54 - 12, 4, 24, 10, '#ffffff', '170,184,220', 0.9, 1.1); for (const v of [20, 36, 52]) seg(e * 54 - 7, v, e * 54 + 7, v, '150,166,208', 0.6, 1); } for (let n = 0; n < 4; n++) box(-74 - n * 16, 74 + n * 9, 148 + n * 32, 9, ['#f4f7fe', '#e3e9f7', '#d3dcef', '#c2cde6'][n], '150,166,208', 0.9, 1); haze(0, -6, 120, 104, 2.4, '255,252,238'); haze(0, -6, 62, 58, 2.6, '255,255,255'); void now; }));

  return {
    come({ s, now }) { sky(1); hills(200, L, R, 0.7); ground(208, '#24223a'); const k = ramp(s, 0, 4.6), X = lerp(150, 176, k), Y = lerp(-70, 84, k); haze(X, Y, 200, 160, 0.8, WARM); chain(bez([X + 26, Y + 24], [X + 90, Y + 150], [X + 150, Y + 18], 40)); angel(X, Y, now, 1, 1.5); key(X - 92, Y + 42, 1.7, 0.35); john(60, 254, now, 1, 6.5); },
    bind({ s, now }) { sky(0.9); hills(150, L, R, 0.6); ground(158, '#241f36'); const k = ramp(s, 0.8, 6.4); angel(52, 62, now, 1, 1.1); dragon(214, 236, 0.92, now, { open: 0.9 * (1 - k) }); const A = bez([74, 84], [96, 170], [130, 212], 22); for (let n = 1; n <= 96; n++) { const t = n / 96; A.push([130 + (1 - Math.cos(t * 18.8)) * 82, 212 + Math.sin(t * 18.8) * 11 + t * 24]); } chain(A, k); },
    pit({ s, now }) {
      // 龙缩进深坑里，石板盖上，上面压一个封印；钥匙挂在天使旁边
      sky(0.9); hills(130, L, R, 0.7); ground(138, '#26233a'); const d = ramp(s, 0.2, 3), c = ramp(s, 3.2, 5.4), q = ramp(s, 5.8, 7.6); angel(58, 60, now, 1, 1.1); pit(206, 210, 142, 38, now); g.save(); g.beginPath(); g.moveTo(L, -400); g.lineTo(R, -400); g.lineTo(R, 210); g.lineTo(348, 210); g.ellipse(206, 210, 142, 38, 0, 0, Math.PI); g.lineTo(L, 210); g.closePath(); g.clip(); if (d < 0.99) dragon(206, lerp(206, 420, d), 0.68, now, { open: 0.4 }); g.restore(); const X = lerp(540, 206, c); fade(ramp(s, 2.8, 3.4), () => { ell(X, 218, 150, 41); fill('#4a4662'); ink(STONE, 1, 1.4); ell(X, 206, 150, 41); fill('#6a6684'); ink(STONE, 1, 1.8); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 50], t = u * TAU, r = 0.3 + v * 0.6; seg(X + Math.cos(t) * 150 * r, 206 + Math.sin(t) * 41 * r, X + Math.cos(t) * 150 * r + 14, 206 + Math.sin(t) * 41 * r + 3, STONE, 0.4, 1.1); } }); if (q > 0.01) { fade(q, () => { chain(bez([92, 186], [200, 200], [322, 238], 46), 1, 1.05); chain(bez([322, 180], [214, 200], [92, 236], 46), 1, 1.05); haze(207, 207, 60, 34, 1, WARM); shape([[180, 208], [178, 194, 194, 190], [212, 184, 226, 193], [240, 202, 231, 214], [220, 226, 200, 222], [184, 221, 180, 208]]); g.closePath(); fill('#8a5a3c'); ink('240,196,150', 1, 1.6); for (const v of [198, 206, 214]) { shape([[190, v], [206, v + 4, 222, v - 1]]); ink('66,38,24', 0.85, 1.7); } }); key(lerp(120, 104, q), 96, 1.2, 0.4, q); } },
    thrones({ now, p }) {
      const r = p.reign; heaven(now); haze(200, 60, 320, 200, 0.6 + r, WARM); if (r > 0.01) { fade(r, () => lamb(200, 82, 1.1, now, { seven: 1 })); } const S = [[62, 176, 1.7], [338, 176, 1.7], [130, 156, 1.45], [270, 156, 1.45], [-30, 206, 2], [430, 206, 2], [-140, 230, 2.3], [540, 230, 2.3], [-260, 250, 2.6], [660, 250, 2.6]]; if (r < 0.99) S.push([200, 146, 1.4 * (1 - r * 0.0)]); S.forEach(([x, y, k], n) => fade(n === 10 ? 1 - r : 1, () => { chair(x, y, k); light(x, y - 23 * k, 5 * k, OURS, ease(cl(p.sit * 2.2 - n * 0.1))); })); for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 60], x = -190 + ((n * 0.618) % 1) * 780, y = 204 + v * 58, a = ease(cl(r * 1.8 - u * 0.8)); if (a > 0.01) { light(x, y - Math.abs(Math.sin(now * 1.4 + n)) * 3, 4.4, n % 3 ? LAMP : OURS, a); if (n % 3 === 0) band(x + 10, y + 6, 5, a); } }
    },
    souls({ s, now }) {
      // 坛底下一盏盏小灯亮起来，慢慢往上升
      sky(1); haze(200, -10, 280, 160, 1.2, WARM); const k = ramp(s, 0.4, 6.6); hills(214, L, R, 0.7); ground(222, '#22223c'); for (let n = 0; n < 64; n++) { const [u, v, w] = RND[n + 31], x = -200 + ((n * 0.618) % 1) * 800, y0 = 232 + v * 34, q = ease(cl(k * 1.7 - u * 0.7)), y = lerp(y0, 50 + w * 160, q); for (let m = 1; m < 5; m++) if (q > 0.02 && q < 0.98) light(x, y + m * 7, 2.4 - m * 0.4, WARM, 0.4 / m); haze(x, y, 20, 18, 0.7 * (0.3 + q), WARM); light(x, y, 4.6, n % 3 ? '255,232,190' : LAMP, 0.35 + 0.65 * q); }
    },
    years({ s, now }) {
      // 一千年：地里的光一直暗着，太阳月亮在上面一遍遍走过，山坡上的树从小长到大
      const t = s / 8, T0 = (now * 0.35) % 1, dayA = Math.sin(Math.PI * cl(T0)) * 0.3; sky(1); T.day(dayA * 0.9); for (const e of [0, 0.5]) { const q = (T0 + e) % 1, a = Math.min(1, Math.sin(Math.PI * q) * 2.4), x = lerp(-60, 460, q), y = 116 - Math.sin(Math.PI * q) * 88; if (e) K.moon(x, y, a); else G.sun(x, y, 12, now, a); } hills(150, L, R, 0.8); poly([[-430, 340], [-430, 190], [-100, 168, 90, 178], [260, 188, 420, 172], [600, 160, R + 10, 184], [R + 10, 340]], '#2b3048', STONE, 0.9, 1.4); for (let n = 1; n < 6; n++) { const Q = []; for (let x = L; x <= R; x += 14) Q.push([x, 184 + n * 15 + Math.sin(x * 0.014 + n) * 4]); path(Q); ink(STONE, 0.16, 1); } for (const [x, y] of [[46, 180], [176, 183], [232, 187], [366, 178], [-70, 176], [-190, 176], [470, 176], [600, 170]]) T.olive(x, y, lerp(0.25, 1.35, ramp(t, 0.02, 0.95)), now); for (let n = 0; n < 54; n++) { const [u, v] = RND[n + 80], x = -200 + ((n * 0.618) % 1) * 800, y = 206 + v * 58; light(x, y, 4, LAMP, 0.26 + 0.05 * Math.sin(now + u * 9)); }
    },
    priests({ s, now }) { heaven(now); const k = ramp(s, 0.2, 5); haze(200, 60, 320, 200, 0.5 + k, WARM); theOne(200, 46, 0.62, now); { box(158, 160, 84, 54, '#a87c3a', '255,236,184', 1, 1.8); box(150, 150, 100, 11, '#c89a4c', '255,236,184', 1, 1.6); for (const e of [-1, 1]) poly([[200 + e * 50, 150], [200 + e * 52, 138], [200 + e * 40, 150]], '#c89a4c', '255,236,184', 1, 1.3); for (let n = 1; n < 5; n++) seg(158 + n * 16.8, 164, 158 + n * 16.8, 211, '90,60,24', 0.45, 1); T.flame(200, 150, 12, 20, now * 0.7, 0.9, 1); } for (let n = 0; n < 3; n++) smoke(200, 150, 26, 150 * k, now + n * 3, 0.5 * k, '236,230,220', 7); for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1, i = Math.floor(n / 2), r = i % 4, c = Math.floor(i / 4), x = 200 + e * (70 + c * 42 + r * 12), y = 188 + r * 22, q = ease(cl(k * 1.8 - c * 0.16)); light(lerp(200 + e * 480, x, q), y, 4 + r * 0.5, n % 3 ? OURS : LAMP, q); if (r === 3) T.bowl(lerp(200 + e * 480, x, q) + e * 14, y + 8, 0.32, now, { a: q }); } },
    loose({ s, now }) {
      // 石板裂开滑到一边，封印碎了，龙从坑里伸出头来
      sky(0.8); hills(130, L, R, 0.7); ground(138, '#26233a'); const c = ramp(s, 0.4, 2.6), u = ramp(s, 2.4, 6.4); pit(200, 214, 142, 38, now); haze(200, 200, 170, 90, 1.1 * u, WRATH); g.save(); g.beginPath(); g.moveTo(L, -400); g.lineTo(R, -400); g.lineTo(R, 214); g.lineTo(342, 214); g.ellipse(200, 214, 142, 38, 0, 0, Math.PI); g.lineTo(L, 214); g.closePath(); g.clip(); if (u > 0.01) dragon(200, lerp(420, 228, u), 0.86, now, { open: 0.9 }); g.restore(); for (const e of [-1, 1]) { const X = 200 + e * c * 150, Y = 208 + c * 34; at(X, Y, e * c * 0.22, () => { g.beginPath(); g.ellipse(0, 0, 150, 41, 0, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); g.closePath(); fill('#6a6684'); ink(STONE, 1, 1.8); }); } for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 5]; poly([[200 + (a - 0.5) * 220 * c, 250 + b * 12], [206 + (a - 0.5) * 220 * c, 244 + b * 12], [211 + (a - 0.5) * 220 * c, 251 + b * 12]], '#a03a34', '255,190,160', c, 1); }
    },
    sand({ s, now }) {
      // 从四面来的光，多得和海边的沙分不出来
      sky(0.9); const k = ramp(s, 0.2, 6); G.pool(96, now, '#1b3a6a', 0.5); poly([[-430, 340], [-430, 150], [-160, 128, 60, 142], [260, 156, 420, 136], [600, 118, R + 10, 140], [R + 10, 340]], '#6a5a4c', '236,214,170', 0.9, 1.4); for (let n = 0; n < 700; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = 152 + ((n * 0.3819 + RND[n % 400][1]) % 1) * 130; ell(x, y, 1.1, 0.9); fill('rgba(236,214,170,0.6)'); } haze(330, 118, 60, 40, 0.8, WRATH); dragon(330, 146, 0.42, now, { open: 0.7 }); for (let n = 0; n < 420; n++) { const [u, v] = RND[(n * 7 + 3) % 400], x = L + ((n * 0.618 + 0.2) % 1) * (R - L), y = 156 + ((n * 0.7549 + v * 0.1) % 1) * 112, q = cl(k * 1.4 - u * 0.4); if (q > 0.02) { ell(x, y, 2 + (y - 150) * 0.008, 2 + (y - 150) * 0.008); fill(`rgba(${n % 5 ? '240,104,88' : NATIONS[n % 6]},${q})`); } }
    },
    siege({ now, p, s }) {
      // 城在山上，营帐在城下；一圈圈的光围上来；火从天上落下，围城的光灭了，城还亮着
      const n0 = p.near, f = p.fire, f1 = ramp(f, 0, 0.45), f2 = ramp(f, 0.35, 0.95); sky(1); hills(150, L, R, 0.7); ground(158, '#26263e'); shape([[40, 214], [90, 150, 130, 142], [270, 142], [310, 150, 360, 214]]); g.closePath(); fill('#343a5a'); ink(STONE, 0.9, 1.4); haze(200, 110, 180, 110, 1.1, WARM); jerusalem(200, 146, 0.62, now, 1); for (const [x, y] of [[112, 188], [152, 196], [196, 190], [240, 197], [286, 188]]) { poly([[x - 15, y], [x - 8, y - 13], [x + 8, y - 13], [x + 15, y]], '#5a4a44', '236,206,160', 1, 1.1); poly([[x - 3, y], [x, y - 11], [x + 3, y]], '#ffcf86', '255,226,170', 0.9, 0.8); } for (let n = 0; n < 200; n++) { const [u, v] = RND[(n + 40) % 400], t = ((n * 0.618) % 1) * TAU, r = 1 + v * 0.55, X = 200 + Math.cos(t) * 210 * r, Y = 206 + Math.sin(t) * 46 * r, x = lerp(200 + Math.cos(t) * 700, X, n0), y = lerp(206 + Math.sin(t) * 120, Y, n0); if (Y < 170 || Y > 274) continue; const o = 1 - cl(f2 * 1.8 - u * 0.8); light(x, y, 3.4, '236,96,84', o * n0); if (o < 0.6) { haze(x, y - 8, 12, 14, 0.5 * (1 - o), '150,140,160'); } } if (f > 0.01) { for (let n = 0; n < 34; n++) { const t = ((n + 0.5) / 34) * TAU, X = 200 + Math.cos(t) * 268, Y = 208 + Math.sin(t) * 50, q = ramp(f1, (n % 7) * 0.08, (n % 7) * 0.08 + 0.5); if (Y < 172) continue; if (q < 1) { const y = lerp(-90, Y, q); haze(X, y - 20, 16, 44, 1.2, '255,150,80'); light(X, y, 4, '255,214,130', 1); } else flame(X, Y + 4, 11, 32 * (1 - ramp(f, 0.8, 1) * 0.55), now * 0.6, 0.92, n); } haze(200, 230, 320, 60, 0.9 * f1, '236,120,60'); } void s;
    },
    lake({ s, now }) { sky(0.6); hills(120, L, R, 0.6); ground(128, '#1c1828'); lake(now, { y: 184, w: 640, h: 32, x: 205 }); smoke(205, 164, 240, 130, now, 0.5, '130,90,96', 16); const k = ramp(s, 0.4, 5.4), X = lerp(84, 220, k), Y = lerp(236, 188, k) - Math.sin(Math.PI * k) * 110; fade(1 - ramp(k, 0.86, 1), () => dragon(X, Y + 14, lerp(0.62, 0.2, k), now, { open: 0.3 })); if (k > 0.96) for (let n = 0; n < 3; n++) { const t = (now * 0.16 + n / 3) % 1; ell(220, 188, 10 + t * 100, 2 + t * 14); ink('255,214,130', 0.7 * (1 - t), 1.4); } poly([[-430, 340], [-430, 258], [-60, 242, 90, 258], [240, 272, 420, 254], [600, 242, R + 10, 258], [R + 10, 340]], '#2c2840', STONE, 0.8, 1.3); },
    white({ now, p }) {
      // 白色的大宝座；山、海、星星、云都往两边退走，退到没有
      const f = p.flee, a = 1 - f; if (f > 0) { g.fillStyle = '#0a1022'; g.fillRect(L, -400, R - L, 1100); } fade(a, () => sky(1)); const d = f * 300; for (const e of [-1, 1]) { g.save(); g.beginPath(); g.rect(e < 0 ? L - 900 : 200, -400, 1600, 1100); if (e < 0) { g.beginPath(); g.rect(L - 900, -400, 200 - L + 900, 1100); } g.clip(); fade(a, () => { at(e * d, 40 * f, e * 0.1 * f, () => { for (let n = 0; n < 6; n++) { const x = 200 + e * (20 + n * 84), h = 40 + RND[n + 3][0] * 46; poly([[x - 70, 240], [x - 30, 240 - h * 0.7], [x - 8, 240 - h], [x + 12, 240 - h * 0.82], [x + 40, 240 - h * 0.4], [x + 74, 240]], n % 2 ? '#2a3154' : '#30375c', STONE, 0.9, 1.3); } g.fillStyle = '#262a44'; g.fillRect(L - 600, 238, 2600, 300); seg(L - 600, 238, R + 600, 238, STONE, 0.9, 1.3); for (let n = 0; n < 6; n++) cloud(200 + e * (90 + n * 80), 110 + (n % 3) * 26, 60, n + e + 1, 0.9); }); }); g.restore(); } haze(200, 80, 300 + 160 * f, 200 + 110 * f, 1.1, BRIGHT); white(200, lerp(96, 118, f), lerp(0.86, 1.14, f), now, p.on); if (f > 0.02) for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 9], e = n % 2 ? 1 : -1, t = cl(f * 1.5 - u * 0.5); if (t <= 0 || t >= 1) continue; seg(200 + e * (120 + t * 300), 20 + v * 240, 200 + e * (134 + t * 330), 20 + v * 244, PALE, 0.7 * (1 - t), 1.2); }
    },
    stand({ s, now }) { g.fillStyle = '#0d1428'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.2, 5.6); haze(200, 70, 380, 230, 1.2, BRIGHT); white(200, 74, 0.82, now); crowd(now, 172, 268, 190, k); },
    books({ s, now }) {
      // 许多卷轴一卷一卷展开；最后当中一卷更亮的也展开
      g.fillStyle = '#0d1428'; g.fillRect(L, -400, R - L, 1100); haze(200, -20, 380, 170, 1.2, BRIGHT); const o = (n) => ramp(s, 0.3 + n * 0.45, 1.9 + n * 0.45), b = ramp(s, 4, 6.6); [[62, 82, 0.9], [338, 82, 0.9], [46, 156, 0.95], [354, 156, 0.95], [-70, 100, 0.95], [470, 100, 0.95], [-90, 180, 1], [490, 180, 1], [-210, 130, 1], [610, 130, 1], [-310, 190, 1], [710, 190, 1]].forEach(([x, y, k], n) => roll(x, y, k, { open: o(n % 4), done: o(n % 4), glow: 0.4 })); fade(ramp(s, 3.2, 4.2), () => { haze(200, 118, 150, 110, 1.5 * b, WARM); roll(200, 118, 1.72, { open: b, done: b, glow: 1.2 }); }); crowd(now, 218, 268, 90, 1);
    },
    sea({ s, now }) {
      // 光从海里一点点浮上来，离开水面；另一边从裂开的深谷里也升上来
      sky(0.8); haze(200, -20, 360, 170, 1.2, BRIGHT); const k = ramp(s, 0.6, 7), Y = 150; G.pool(Y, now, '#183560'); poly([[252, 300], [262, 200], [250, Y - 12], [310, Y - 22], [420, Y - 14], [R + 10, Y - 20], [R + 10, 340], [252, 340]], '#33304a', STONE, 1, 1.5); poly([[318, Y - 14], [342, Y - 16], [334, 190], [360, 230], [348, 300], [308, 300], [320, 236], [300, 196]], '#07060f', '200,110,100', 0.8, 1.4); for (let n = 0; n < 96; n++) { const [u, v, w] = RND[n + 13], S = n % 4 === 0, q = ease(cl(k * 1.6 - u * 0.6)), x0 = S ? 330 + (v - 0.5) * 18 : L + 20 + ((n * 0.618) % 1) * 660, y0 = 180 + v * 90, y1 = 26 + w * 108, x = S ? lerp(x0, 230 + RND[n + 120][0] * 260, q) : x0, y = lerp(y0, y1, q); light(x, y, 4.2, LAMP, y > Y ? 0.4 + 0.3 * q : 1); if (!S && Math.abs(y - Y) < 12) { ell(x, Y + 3, 12, 3); ink('214,232,255', 0.9, 1.2); } }
    },
    end({ s, now }) {
      // 两团黑影落进火湖里没有了；火湖在远处，近处的册子还亮着，名字旁边的光也亮着
      sky(0.7); hills(112, L, R, 0.6); ground(120, '#1c1828'); lake(now, { y: 152, w: 560, h: 20, x: 232 }); const k = ramp(s, 0.4, 5); for (const [e, n] of [[0, 3], [1, 8]]) { const q = ease(cl(k * 1.9 - e * 0.9)); if (q <= 0) continue; shade(lerp(330 - e * 170, 250 - e * 60, q), lerp(20, 150, q) - Math.sin(Math.PI * q) * 20, lerp(e ? 34 : 60, 14, q), lerp(e ? 26 : 46, 8, q), now, 1 - ramp(q, 0.84, 1), n); } poly([[-430, 340], [-430, 206], [-60, 190, 90, 202], [240, 214, 420, 200], [600, 192, R + 10, 204], [R + 10, 340]], '#2e2c46', STONE, 0.8, 1.4); const r = ramp(s, 3.6, 7); haze(108, 214, 170, 90, 0.5 + 0.7 * r, WARM); roll(108, 214, 1.4, { done: 1 }); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 77]; light(190 + ((n * 0.618) % 1) * 230 - (n % 5 === 0 ? 390 : 0), 222 + v * 42, 4.2, u > 0.4 ? OURS : LAMP, 0.35 + 0.65 * r); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
