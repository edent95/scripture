// 《道德经》第 77 章的画面：慢慢拉开的弓，高的一头压下来、低的一头抬上去；满的水池流进干的水池，流到一样高；高山上的雪化了，流进山下干裂的田；穷人家最后一碗米倒进早就满了的大缸；一扇一扇关上的粮仓；一座打开的粮仓，把粮食送到远远近近的人家；搭好了就走开的木桥；空着的高座位；走进人群、把光收小的人。没有情节，只画经文说的关系。
// 和前面各章同一套说法：天道、照着道做事的人 = 金光，别人 = 蓝白光点；抓着多余的不放的人 = 橙色；虚线 = 原来的样子（第 14、15 章）；往哪里看 = 从光点照出去的一小片光。
// 共用的布景在第 72 章的 way(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { START0, folk, way } from './tao-te-ching-72.js';

export const BEATS = [
  { at: '不就像拉弓吗', set: 'bow', dur: 7, p: {} },
  { at: '高了就往下压', set: 'bow', dur: 7.5, p: { next: 1 } },
  { at: '多了就减掉', set: 'pools', dur: 7.5, p: {} },
  { at: '天道是减少多余的', set: 'snow', dur: 8, p: {} },
  { at: '人的做法却不是这样', set: 'vat', dur: 8, p: {} },
  { at: '谁能把自己多余的', set: 'doors', dur: 7.5, p: {} },
  { at: '只有有道的人', set: 'give', dur: 8, p: {} },
  { at: '做了事却不倚仗它', set: 'bridge', dur: 8.5, p: {} },
  { at: '成了功却不居功', set: 'chair', dur: 7.5, p: {} },
  { at: '不想显出自己的高明', set: 'blend', dur: 8, p: {} },
];
const START = START0(BEATS);
const CROWD = folk(7701, 30, 20, 384, 204, 270, 25), FARCROWD = [...folk(7703, 12, -400, 0, 204, 270, 38), ...folk(7709, 12, 404, 800, 204, 270, 38)];
const SPILL = (() => { const q = seeded(7711); return Array.from({ length: 150 }, () => { const t = (q() + q() + q() - 1.5) / 1.5; return [t * 104, q() * (1 - Math.abs(t)) * 26, q() * TAU]; }); })();
const HOMES = [[44, 214, 0.86], [112, 196, 0.62], [300, 194, 0.6], [362, 212, 0.84], [66, 256, 1], [340, 256, 1], [-90, 220, 1], [-210, 206, 0.8], [-320, 226, 1], [480, 218, 1], [600, 206, 0.8], [720, 226, 1]];

const sets = (K0) => {
  const K = way(K0);
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, haze, dashed, fade, man, sage, shape, box, shade, mix, house, gaze, field, ground, tufts, sides, pot, bowl, sack, daylight, tread, grain } = K;
  /** 弓：握的地方在 (x, y)，k 拉开多少。返回两头和搭弦的地方 */
  const horn = (k) => ({ a: [lerp(6, 58, k), lerp(-112, -86, k)], n: [lerp(6, 142, k), 0] });
  const bow = (x, y, k, line = false) => { const { a, n } = horn(k), half = (e) => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(lerp(-16, -10, k), e * 34, lerp(-8, 18, k), e * lerp(78, 66, k), a[0], -e * a[1] * 1); }; at(x, y, 0, () => { if (line) { for (const e of [-1, 1]) { half(e); ink(PALE, 0.85, 1.6); } seg(a[0], a[1], a[0], -a[1], PALE, 0.6, 1.2); return; } path([a, n, [a[0], -a[1]]]); ink('244,238,220', 1, 1.8); for (const e of [-1, 1]) { half(e); ink(CLAY, 1, 8.5); half(e); ink('96,58,44', 1, 5); half(e); ink(WARM, 0.5, 1); at(a[0], -e * a[1] * 1, 0, () => { ell(0, 0, 4.6, 4.6); fill(`rgb(${WARM})`); }); for (const u of [0.32, 0.6]) { ell(lerp(-6, a[0] * 0.3, u), e * 100 * u * 0.62, 6, 3); fill(`rgb(${RED})`); } } g.beginPath(); g.roundRect(-8, -14, 13, 28, 4); fill('#7a3240'); ink(RED, 1, 1.4); }); return { a, n }; };
  /** 粮仓：架在木桩上的木仓，草顶。open 门开多少，full 里面的粮 */
  const store = (x, y, z, open, full = 1) => at(x, y, 0, () => { g.scale(z, z); shade(0, 2, 50, 6); for (const d of [-34, -12, 12, 34]) seg(d, 0, d, -16, CLAY, 1, 4); box(-42, -74, 84, 60, '#4a3831', CLAY, 1, 1.6); for (let n = 1; n < 6; n++) seg(-42, -74 + n * 10, 42, -74 + n * 10, CLAY, 0.4, 1); shape([[-54, -72], [-24, -104], [24, -104], [54, -72]], '#6b5a34', STRAW, 1, 1.6); for (let n = -7; n <= 7; n++) seg(n * 3.4, -103, n * 7.2, -73, STRAW, 0.5, 1); box(-20, -66, 40, 50, '#0b0f1e', CLAY, 1, 1.4); g.save(); g.beginPath(); g.rect(-19, -65, 38, 48); g.clip(); if (full > 0.02) { haze(0, -34, 40, 0.5 * open); g.beginPath(); g.moveTo(-20, -16); g.lineTo(-20, -16 - 26 * full); g.quadraticCurveTo(0, -16 - 50 * full, 20, -16 - 26 * full); g.lineTo(20, -16); g.closePath(); fill('#c9a765'); for (let n = 0; n < 34; n++) { ell(-17 + ((n * 13) % 35), -18 - ((n * 7) % 30) * full, 1.7, 1.1, n); fill(`rgb(${WARM})`); } } g.restore(); const w = 20 * (1 - open); if (w > 0.4) for (const e of [-1, 1]) { box(e < 0 ? -20 : 20 - w, -66, w, 50, '#6b4a34', CLAY, 1, 1.4); } if (open > 0.05) for (const e of [-1, 1]) box(e < 0 ? -20 - 13 * open : 20, -66, 13 * open, 50, '#6b4a34', CLAY, 1, 1.4); if (open < 0.05) { box(-13, -46, 26, 6, '#a2806a', CLAY, 1, 1.2); } });

  return {
    // 弓慢慢拉开；next：高的一头压下来，低的一头抬上去，虚线是原来的样子
    bow({ s, now, B, half }) {
      const nx = B.p.next, k = nx ? lerp(0.34, 1, ramp(s, 1, 5.4)) : 0.34 * ramp(s, 1, 5); field(214, half); sides(224, 1.1); const X = 172, Y = 138; haze(X + 60, Y, 170, 0.3, GOLD, 1); if (nx) dashed(() => bow(X, Y, 0, true), [6, 5]); const { a, n } = bow(X, Y, k), nxp = X + n[0]; // 箭
      seg(nxp - 148, Y, nxp, Y, '226,206,170', 1, 2.6); shape([[nxp - 164, Y], [nxp - 148, Y - 5], [nxp - 148, Y + 5]], '#aebbc0', PALE, 1, 1.2); for (const d of [0, 6, 12]) for (const e of [-1, 1]) seg(nxp - 6 - d, Y, nxp - 1 - d, Y + e * 6, RED, 1, 1.6);
      if (nx) for (const e of [-1, 1]) { const p0 = horn(0).a; g.beginPath(); for (let u = 0; u <= 1.001; u += 0.1) { const h = horn(lerp(0, k, u)).a; g.lineTo(X + h[0], Y - e * h[1]); } ink(GOLD, 1, 2.4); ring(X + p0[0], Y - e * p0[1], 5.5, PALE, 0.8, 1.5); haze(X + a[0], Y - e * a[1], 34, 0.9 * ramp(s, 0.8, 2)); light(X + a[0], Y - e * a[1], 6, GOLD, 1); }
      sage(nxp + 11, Y, 9.5, now); sage(X - 13, Y, 7, now, 0.6);
    },
    // 两个水池：中间的土一打开，水自己流到一样高
    pools({ s, now, half }) {
      field(168, half); const open = ramp(s, 0.8, 2.2), k = ramp(s, 1.6, 6.4), G = 176; g.fillStyle = '#2d2830'; g.fillRect(L, G, R - L, 600); seg(L, G, R, G, CLAY, 0.95, 1.7); for (let n = 0; n < 60; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = G + 10 + ((n * 0.37) % 1) * 100; ell(x, y, 3, 2); ink(CLAY, 0.35, 1); }
      const P = [[34, G], [44, 226], [62, 250], [136, 252], [156, 238], [170, G]], Q = P.map(([x, y]) => [400 - x, y]).reverse(), pool = (pts, lv, spill) => { path(pts); g.closePath(); fill('#0a1024'); g.save(); path(pts); g.closePath(); g.clip(); const q = g.createLinearGradient(0, lv, 0, 255); q.addColorStop(0, '#3f78b8'); q.addColorStop(1, '#1e3f74'); g.fillStyle = q; g.fillRect(0, lv, 400, 120); for (let n = 0; n < 4; n++) { const o = []; for (let x = 20; x <= 380; x += 8) o.push([x, lv + n * 11 + Math.sin(x * 0.09 + now * 2 + n) * 1.6]); path(o); ink(LAMP, n ? 0.3 : 1, n ? 1 : 2); } g.restore(); path(pts); ink(CLAY, 1, 1.7); if (spill > 0.02) { ell(100, G + 2, 88, 5); fill(`rgba(80,140,200,${0.8 * spill})`); ink(LAMP, spill, 1.4); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const u = (now * 0.5 + n / 3) % 1; ell(100 + e * (62 + u * 34), G + 4 + u * 5, 5, 1.6); fill(`rgba(${LAMP},${spill * (1 - u)})`); } } };
      const a = lerp(G + 3, 212, k), b = lerp(246, 212, k); pool(P, a, 1 - ramp(s, 1.6, 2.8)); pool(Q, b, 0); if (k < 0.5) for (let n = 0; n < 6; n++) { path([[254 + n * 17, 249], [258 + n * 17, 243], [255 + n * 17, 238]]); ink(CLAY, 0.6 * (1 - 2 * k), 1.2); }
      if (open > 0.01) { const T = G - 4 + 0 , D = lerp(G, 222, open); shape([[160, T], [240, T], [238, D], [162, D]], '#0a1024', CLAY, 0, 0.1); const y0 = Math.max(a, T + 5); g.beginPath(); g.moveTo(156, y0); g.quadraticCurveTo(206, y0 + 2, 240, lerp(D - 3, b, k)); g.lineTo(242, Math.max(D, b)); g.lineTo(156, D); g.closePath(); fill('#3f78b8'); g.beginPath(); g.moveTo(156, y0); g.quadraticCurveTo(206, y0 + 2, 240, lerp(D - 3, b, k)); ink(LAMP, 1, 2); if (k < 0.97) for (let n = 0; n < 5; n++) { const u = (now * 0.7 + n / 5) % 1; seg(160 + u * 72, lerp(y0 + 6, D - 5, u), 172 + u * 72, lerp(y0 + 7, D - 4, u), LAMP, 0.9 * (1 - k) + 0.1, 1.6); if (n < 3) seg(246 + n * 5, D - 4, 252 + n * 4, lerp(D, b, 0.95), LAMP, 0.9 * (1 - k), 1.8); } seg(162, D, 238, D, CLAY, 1, 1.6); }
      if (k > 0.96) dashed(() => seg(20, 212, 380, 212, GOLD, ramp(s, 6, 7), 1.6), [6, 5]); haze(200, 210, 120, 0.3 * k, GOLD, 1.5); sides(180, 1.1);
    },
    // 高山的雪化成水，流进山下干裂的田
    snow({ s, now, half }) {
      const k = ramp(s, 1, 6.4), day = ramp(s, 0.4, 3); sky(1 - 0.6 * day); daylight(0.5 * day); K.sun(330, 52, 15, day); hills(196, L, R, 0.9); ground(196); const M = [[-60, 198], [-14, 160], [22, 138], [52, 96], [78, 74], [104, 36], [126, 56], [146, 72], [172, 116], [206, 146], [236, 176], [262, 198]]; shape(M, '#2a3862', PALE, 1, 1.8); for (const [a, b, c, d] of [[104, 40, 88, 120], [104, 40, 126, 130], [78, 78, 56, 150], [146, 76, 168, 160], [52, 100, 20, 170], [88, 120, 94, 186], [126, 130, 150, 190]]) seg(a, b, c, d, PALE, 0.35, 1.1); const low = lerp(150, 66, k); g.save(); path(M); g.closePath(); g.clip(); g.beginPath(); g.moveTo(-80, 0); g.lineTo(300, 0); for (let x = 300; x >= -80; x -= 11) g.lineTo(x, low + Math.abs(x - 104) * 0.1 + Math.sin(x * 0.31) * 7 + ((Math.round(x / 11) % 2) + 0) * 9); g.closePath(); fill('#e6eefc'); ink('255,255,255', 1, 1.4); for (let n = 0; n < 6; n++) seg(104, 44 + n * 4, 100 - n * 9, 60 + n * 15, '150,170,210', 0.7, 1); g.restore();
      // 溪水
      for (const pts of [[[92, 84], [84, 124], [104, 160], [96, 196], [128, 214], [176, 222]], [[124, 90], [144, 130], [136, 166], [170, 194], [208, 214], [236, 224]]]) { const o = []; for (let n = 0; n < pts.length - 1; n++) for (let u = 0; u < 1; u += 0.1) o.push([lerp(pts[n][0], pts[n + 1][0], u) + Math.sin(n * 2 + u * 6) * 3, lerp(pts[n][1], pts[n + 1][1], u)]); const m = Math.floor(o.length * ramp(s, 1.2, 3.6)); if (m > 9) { path(o.slice(0, m)); ink('70,130,200', 1, 5.5); path(o.slice(0, m)); ink(LAMP, 1, 1.4); for (let n = 0; n < 5; n++) { const q = Math.floor(((now * 0.3 + n / 5) % 1) * m), [x, y] = o[q]; light(x, y, 2, GOLD, 0.9); } } }
      const wet = ramp(s, 3, 6.4), F = [[120, 212], [404, 212], [446, 290], [70, 290]]; shape(F, `rgb(${mix('92,72,60', '40,72,92', wet)})`, CLAY, 1, 1.7); g.save(); path(F); g.closePath(); g.clip(); const q = seeded(7717); for (let n = 0; n < 46; n++) { const x = 90 + q() * 340, y = 214 + q() * 72; path([[x, y], [x + 9 + q() * 8, y + 4], [x + 14, y + 11], [x + 26, y + 13]]); ink('16,12,18', 1 - wet, 2); } for (let r = 0; r < 5; r++) for (let n = 0; n < 24; n++) { const x = 104 + n * 14.5 - r * 6 + (r % 2) * 7, y = 224 + r * 14, h = lerp(4, 13 + r * 1.5, wet); for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2, y - h * 0.6, x + e * lerp(4, 5, wet) + Math.sin(now * 1.4 + x) * wet, y - h * (1 - Math.abs(e) * 0.2)); ink(mix('150,120,90', LEAF, wet), 0.95, 1.6); } } g.restore(); path(F); g.closePath(); ink(CLAY, 1, 1.7);
      for (const [x, z] of [[-280, 1], [-170, 0.9], [330, 0.62], [372, 0.56], [540, 1], [680, 0.9]]) house(x, 208, z, 1);
    },
    // 穷人家最后一碗米，也倒进早就满了的大缸
    vat({ s, now, half }) {
      field(184, half); for (const [x, z] of [[-280, 1], [-150, 1], [40, 0.94], [104, 0.8]]) house(x, 212, z, 0.55 * (1 - ramp(s, 1, 6))); const X = 292, Y = 252, H = 116, more = ramp(s, 1.6, 7); haze(X, 150, 130, 0.4, HOT); shade(X, Y + 2, 84, 8);
      shape([[128, 254], [206, 150], [224, 150], [224, 254]], '#4b3831', CLAY, 1, 1.6); for (let n = 1; n < 8; n++) seg(128 + n * 9.8, 254 - n * 13, 224, 254 - n * 13, CLAY, 0.55, 1.2); pot(X, Y, H, 1, CLAY, '#caa765'); ell(X, Y - H, H * 0.27, 7); fill('#e2c484'); g.beginPath(); g.moveTo(X - 32, Y - H); g.quadraticCurveTo(X, Y - H - 30 - 10 * more, X + 32, Y - H); g.closePath(); fill('#e2c484'); ink(WARM, 1, 1.4); for (let n = 0; n < 26; n++) grain(X - 24 + ((n * 19) % 49), Y - H - 3 - ((n * 7) % 14) * (1 - Math.abs(-24 + ((n * 19) % 49)) / 28), n);
      for (const e of [-1, 1]) for (let n = 0; n < 11; n++) { const u = (now * 0.62 + n / 11) % 1, x = X + e * (32 + Math.min(1, u * 3) * 22), y = Y - H + u * u * H; grain(x + Math.sin(n * 3) * 3, y, n + u * 6, Math.min(1, u * 9)); } for (const [dx, dy, t] of SPILL) grain(X + dx, Y + 6 - dy * (0.35 + 0.65 * more), t);
      for (let n = 0; n < 5; n++) { const u = (now * 0.1 + n / 5) % 1, x = u < 0.42 ? lerp(24, 128, u / 0.42) : u < 0.8 ? lerp(128, 212, (u - 0.42) / 0.38) : 212, y = u < 0.42 ? 246 : u < 0.8 ? lerp(246, 142, (u - 0.42) / 0.38) : 142, a = Math.min(1, u * 9) * (1 - ramp(u, 0.94, 1)), tip = ramp(u, 0.82, 0.88); fade(a, () => { man(x, y, 5.8); at(x + 14, y - 3, 1.7 * tip, () => bowl(0, 4, 0.8, 1, tip < 0.6 ? 1 : 0)); }); if (tip > 0.4) for (let m = 0; m < 5; m++) { const v = (now * 1.6 + m / 5) % 1; grain(x + 26 + v * 18, y - 2 + v * v * 6 - Math.sin(v * 3) * 10, m, a * (1 - v * 0.4)); } }
      light(362, 236, 8, HOT, 1); gaze(362, 236, -2.2, 46, 0.7, HOT); for (const [x, y] of [[56, 266], [92, 260]]) man(x, y, 5.2, 0.6);
    },
    // 几座满满的粮仓，门一扇一扇关上
    doors({ s, now, half }) {
      field(186, half); [[-230, 238, 1.1], [-100, 234, 1.1], [68, 232, 1.08], [200, 244, 1.2], [332, 232, 1.08], [500, 236, 1.1], [640, 236, 1.1]].forEach(([x, y, z], n) => { const near = n > 1 && n < 5, b = near ? 1.4 + (n - 2) * 1.5 : 1.5 + n * 0.5, open = 1 - ramp(s, b, b + 1.1); store(x, y, z, open); const X = x + lerp(38, 6, 1 - open) * z, Y = y + 16; light(X, Y, 7, HOT, 1); if (open < 0.5) gaze(X, Y, Math.PI / 2, 26, 1 - open, HOT); });
      const out = ramp(s, 4.6, 6.8); for (const [x, y] of [[110, 270], [146, 276], [252, 276], [288, 270]]) { gaze(x, y, Math.atan2(214 - y, 200 - x), 36, 0.6); man(x + (x < 200 ? -8 : 8) * out, y + 2 * out, 5.2, 1 - 0.35 * out); }
    },
    // 一座打开的粮仓，粮食送到远远近近的人家，灯都亮了
    give({ s, now, half }) {
      field(178, half); const open = ramp(s, 0.3, 1.6); haze(200, 190, 170, 0.5 * open, GOLD, 1.3); store(200, 246, 1.24, open, lerp(1, 0.3, ramp(s, 2, 7.4))); HOMES.forEach(([x, y, z], n) => { const t = 3 + (n % 6) * 0.55, lit = ramp(s, t, t + 0.8); house(x, y, z, lit); haze(x + 6 * z, y - 12 * z, 40 * z, 0.65 * lit); const e = x < 200 ? -1 : 1, u = ramp(s, t - 2, t), sx = 200 + e * 30, sy = 250, ex = x - e * 30 * z, ey = y + 2; if (u > 0.01) { const px = lerp(sx, ex, u), py = lerp(sy, ey, u); sack(px + 1, py - 4, 0.72 * Math.max(0.75, z)); man(px, py + 2, 5.2 * Math.max(0.8, z)); } }); sage(200, 262, 9, now); gaze(200, 262, -Math.PI / 2, 0.1, 0);
    },
    // 一块一块搭好木桥，让大家走，自己走开了
    bridge({ s, now, half }) {
      field(166, half); K.stream((y) => 142 - (y - 166) * 0.26 + Math.sin(y * 0.05) * 5, (y) => 254 + (y - 166) * 0.26 + Math.sin(y * 0.05 + 1) * 5, 166, 330, now, 1); sides(176, 1.1); const N = 13, k = ramp(s, 0.2, 3.8) * N, bx = (n) => 112 + n * 13.6; for (const x of [146, 200, 254]) if ((x - 112) / 13.6 < k) { seg(x, 218, x, 246, CLAY, 1, 5); ell(x, 246, 11, 3); ink(LAMP, 0.8, 1.3); }
      for (let n = 0; n < N; n++) { const u = cl(k - n); if (u > 0) fade(u, () => shape([[bx(n) + 5, 199 - (1 - u) * 14], [bx(n) + 17, 199 - (1 - u) * 14], [bx(n) + 14, 224 - (1 - u) * 14], [bx(n) + 1, 224 - (1 - u) * 14]], '#7a5a44', CLAY, 1, 1.4)); }
      const go = ramp(s, 4, 7.4), sx = s < 4 ? lerp(104, 292, k / N) : lerp(292, 366, go), sy = s < 4 ? 206 : lerp(206, 180, go); if (s < 3.8) seg(sx + 10, sy - 8, sx + 22, sy + 14, CLAY, 1, 6); for (let n = 0; n < 9; n++) { const u = ramp(s, 3.9 + n * 0.34, 6.4 + n * 0.34), x = lerp(82 - n * 15, 286 + n * 13, u), y = lerp(214 + (n % 3) * 13, u > 0.75 ? 226 + (n % 3) * 14 : 210, ramp(u, 0, 0.25) * (u > 0.75 ? 1 : 1)); man(x, u > 0.7 ? lerp(210, 226 + (n % 3) * 14, ramp(u, 0.7, 1)) : y, 5.6); }
      if (go > 0) { tread(292, 206, 366, 180, go); gaze(sx, sy, -0.35, 40, go, GOLD); } sage(sx, sy, lerp(8.5, 6.4, go), now);
    },
    // 搭好的高座位，请他坐；他从旁边走过去，座位空着
    chair({ s, now, half }) {
      field(180, half); sides(190, 1.1); shade(200, 226, 96, 8); shape([[126, 176], [274, 176], [288, 226], [112, 226]], '#3a3345', CLAY, 1, 1.6); for (const y of [193, 210]) seg(120, y, 280, y, CLAY, 0.35, 1); for (const x of [146, 254]) seg(x, 176, x, 104, CLAY, 1, 4); shape([[118, 106], [152, 74], [248, 74], [282, 106]], '#6b5a34', STRAW, 1, 1.7); for (let n = -9; n <= 9; n++) seg(200 + n * 5, 75, 200 + n * 8.8, 105, STRAW, 0.5, 1);
      // 席子上铺红布，旁边一张小几，几上一碗酒
      haze(200, 164, 64, 0.45, HOT); at(192, 164, 0, () => { shape([[-34, -9], [34, -9], [44, 10], [-44, 10]], '#9a3a48', RED, 1, 1.8); shape([[-22, -5], [22, -5], [28, 6], [-28, 6]], '#7a2c3a', WARM, 0.9, 1.2); const w = Math.sin(now * 1.4) * 1.2; shape([[-44, 10], [44, 10], [42 + w, 24], [22, 21], [0, 25 + w], [-22, 21], [-42 + w, 24]], '#9a3a48', RED, 1, 1.6); }); box(236, 152, 17, 4, '#4b3831', CLAY, 1, 1.2); for (const x of [238, 251]) seg(x, 156, x, 168, CLAY, 1, 2.4); bowl(244.5, 152, 0.5, 1, 0); for (const [x, y, n] of [[70, 232, 0], [94, 248, 1], [58, 258, 2], [312, 230, 3], [340, 246, 4], [300, 256, 5], [122, 240, 6], [276, 242, 7], [-40, 240, 8], [460, 240, 9]]) { gaze(x, y, Math.atan2(158 - y, 200 - x), 44, 0.6 * (1 - ramp(s, 4.6, 6.4))); man(x, y - Math.max(0, Math.sin(now * 3 + n)) * 2, 5.8); }
      const go = ramp(s, 0.5, 6.6), x = lerp(26, 376, go), y = 272 - Math.sin(go * Math.PI) * 6 - ramp(go, 0.8, 1) * 66; tread(26, 272, x, 270, go > 0.8 ? 1 : 1); gaze(x, y, go > 0.8 ? -0.6 : 0, 42, 0.8, GOLD); sage(x, y, 9, now);
    },
    // 他走进人群，把光收小，和大家一样
    blend({ s, now, half }) {
      field(178, half); for (const [x, z] of [[-280, 1], [-150, 1], [52, 0.76], [116, 0.66], [292, 0.66], [354, 0.76], [540, 1], [680, 1]]) house(x, 196, z, 1); const go = ramp(s, 0.4, 5), dim = ramp(s, 2.6, 6.8), T = [226, 238], x = lerp(-10, T[0], go), y = lerp(262, T[1], go); for (const [cx, cy, o] of [...FARCROWD, ...CROWD]) { if (Math.abs(cx - 200) > half + 20) continue; const d = Math.hypot(cx - x, cy - y), m = cl(1 - d / 26) * 12, t = Math.atan2(cy - y, cx - x); man(cx + Math.cos(t) * m + Math.sin(now * 0.8 + o * 9) * 2.4, cy + Math.sin(t) * m * 0.7, 5.8); }
      haze(x, y, lerp(120, 40, dim), lerp(0.75, 0.6, dim)); light(x, y, lerp(12, 5.8, dim), GOLD, 1); light(x, y, 5.8, LAMP, 0.35 * dim);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
