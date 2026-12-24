// 《道德经》第 44 章的画面：往挂着旌旗的高杆上爬的人和底下快被风吹灭的灯；一头放财物、一头放灯的秤；东西越堆越高而灯越来越暗的人，和东西没了而灯还亮着的人；拿全部家当换一块玉的人；堆满的仓库夜里被搬空；守着自己一碗饭的人和在大门外伸着碗的人；走到薄冰前停下的人；树长大了还亮着的那盏灯。没有情节，只画经文说的关系。
// 和第 1 到 43 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；太想要的人 = 橙色；祸患 = 红色；玉画成玉璧，金子画成圆饼（第 9 章）；共用的布景在第 42 章的 taoProps。
// 这一章自己的说法：一个人的生命 = 一盏小油灯，从头到尾都是它。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { INK, taoProps } from './tao-te-ching-42.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '名声和生命', set: 'pole', dur: 7.5, p: {} },
  { at: '生命和财物', set: 'scale', dur: 8, p: {} },
  { at: '得到和失去', set: 'heap', dur: 7.5, p: {} },
  { at: '爱得过分', set: 'love', dur: 8, p: {} },
  { at: '收藏得多', set: 'store', dur: 8, p: {} },
  { at: '知道满足', set: 'bowl', dur: 7.5, p: {} },
  { at: '知道停下', set: 'ice', dur: 8, p: {} },
  { at: '可以长久', set: 'last', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const { BARK, CLAY, WARM, HOT, RED, STRAW } = INK;

// 一堆财物：[哪一种, x, y, 大小]，从下往上堆
const PILE = [['sack', -40, 0, 1], ['jar', -14, 0, 30], ['sack', 12, 0, 1], ['jar', 38, 0, 28], ['cloth', -27, -27, 1], ['gold', 0, -28, 1], ['cloth', 26, -27, 1], ['sack', -14, -38, 0.9], ['gold', 14, -40, 1], ['jade', 0, -70, 1]];
const STORE = [['jar', 146, 214, 34], ['jar', 172, 214, 34], ['sack', 200, 214, 1.15], ['sack', 228, 214, 1.15], ['jar', 256, 214, 34], ['cloth', 150, 172, 1.1], ['sack', 178, 172, 1], ['jar', 206, 172, 28], ['cloth', 234, 172, 1.1], ['gold', 260, 172, 1.1]];
const CLIMB = [[70, 232], [96, 246], [42, 246], [116, 230], [286, 236], [318, 246], [342, 230]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, seg, sky, moon } = K;
  const { thatch } = taoFolk(K);
  const { haze, ground, tufts, man, sage, shape, house, bush, sides, tree, gaze, ox, sack, lamp } = taoProps(K);
  const jade = (x, y, r) => { ell(x, y, r, r); fill('#9fd3b8'); ink('226,250,236', 1, 1.6); ell(x, y, r * 0.36, r * 0.36); fill('#101a34'); ink('226,250,236', 1, 1.2); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU; ell(x + Math.cos(t) * r * 0.68, y + Math.sin(t) * r * 0.68, r * 0.07, r * 0.07); fill('#4f8a72'); } };
  const cloth = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (const [n, c] of [[0, '#7a4258'], [1, '#3f5a86']]) { g.beginPath(); g.roundRect(-13, -9 - n * 9, 26, 9, 4); fill(c); ink(LAMP, 0.95, 1.1); ell(12, -4.5 - n * 9, 2, 3.6); ink(LAMP, 0.7, 0.8); } });
  const cakes = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (const [a, b] of [[-6, 0], [6, 0], [0, -6]]) { ell(a, b - 3, 8, 3.8); fill('#d9ab4e'); ink(WARM, 1, 1.1); } });
  const thing = (k, x, y, z) => { if (k === 'sack') sack(x, y, z); else if (k === 'jar') jar(x, y, z); else if (k === 'cloth') cloth(x, y, z); else if (k === 'gold') cakes(x, y, z); else jade(x, y, 12 * z); };
  const bowl = (x, y, z, full, now) => at(x, y, 0, () => { g.scale(z, z); if (full > 0) { g.beginPath(); g.moveTo(-15, -13); g.quadraticCurveTo(0, -13 - 15 * full, 15, -13); g.closePath(); fill('#f0e2c0'); ink(WARM, 1, 1); for (let n = 0; n < 3; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([-8 + n * 8 + Math.sin(u * 6 - now * 1.8 + n) * 2.6, -24 - u * 20]); path(pts); ink(LAMP, 0.6 * full, 1.2); } } g.beginPath(); g.moveTo(-18, -14); g.quadraticCurveTo(-14, 0, -6, 0); g.lineTo(6, 0); g.quadraticCurveTo(14, 0, 18, -14); g.closePath(); fill('#7a5644'); ink(CLAY, 1, 1.5); seg(-18, -14, 18, -14, WARM, 1, 1.4); });
  return {
    // 名声：高杆顶上的旌旗；生命：放在地上的那盏灯
    pole: ({ s, now, half }) => {
      sky(); hills(214, L, R, 0.8); ground(214); tufts(232, 296, half); sides(224); const k = ramp(s, 0.6, 6.4), X = 214, wob = Math.sin(now * 2.2) * 2.6 * k;
      g.beginPath(); g.moveTo(X - 4, 244); g.quadraticCurveTo(X - 2, 140, X - 3 + wob, 34); g.lineTo(X + 3 + wob, 34); g.quadraticCurveTo(X + 3, 140, X + 5, 244); g.closePath(); fill('#6a5040'); ink(CLAY, 1, 1.4); for (let n = 0; n < 9; n++) seg(X - 9 + wob * (n / 9), 226 - n * 20, X + 9 + wob * (n / 9), 226 - n * 20, CLAY, 1, 2.6);
      { const bx = X - 62 + wob, F = (u) => Math.sin(now * 2.4 + u * 4) * 5 * u; haze(X - 34 + wob, 66, 96, 0.7, WARM); seg(bx, 30, X + 10 + wob, 30, CLAY, 1, 4); const a = [], b = []; for (let u = 0; u <= 1.001; u += 0.1) { a.push([bx + 4 + F(u), 32 + u * 84]); b.unshift([bx + 50 + F(u), 32 + u * 84 + (u > 0.95 ? 10 : 0)]); } path([...a, ...b]); g.closePath(); fill('#7a3440'); ink(GOLD, 1, 2); for (const [q, r] of [[0.16, 9], [0.42, 12], [0.7, 9]]) { const x = bx + 27 + F(q), y = 32 + q * 84; for (let n = 0; n < 3; n++) { g.beginPath(); for (let t = 0; t < 5; t += 0.3) g.lineTo(x + Math.cos(t + n * 2.1) * r * (1 - t / 6), y + Math.sin(t + n * 2.1) * r * (1 - t / 6) * 0.8); ink(GOLD, 0.85, 1.4); } } for (let n = 0; n < 5; n++) seg(bx + 8 + n * 10 + F(1), 118 + n * 2, bx + 8 + n * 10 + F(1.3), 130 + n * 2, GOLD, 0.9, 1.4); ell(X + wob, 28, 5, 5); fill(`rgb(${GOLD})`); } // 表扬人用的旌旗
      for (const [x, y] of CLIMB) { gaze(x, y, Math.atan2(40 - y, X - x), 34, 0.6 * k); man(x, y, 5); }
      const y = lerp(222, 68, k), x = X + 9 + wob * (1 - (y - 34) / 200); haze(x, y, 36, 0.6, HOT); light(x, y, 7, HOT, 1);
      for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n / 5) % 1, wx = 104 + t * 70; g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(wx + u * 24, 206 + n * 7 + Math.sin(u * 5 + n) * 2); ink(LAMP, 0.7 * Math.sin(Math.PI * t) * k, 1.3); } lamp(164, 262, 1.6, now, lerp(1, 0.12, k)); // 风吹着没人看管的灯
    },
    // 秤：一头是财物，一头是那盏灯
    scale: ({ s, now, half }) => {
      sky(); hills(222, L, R, 0.7); ground(222); tufts(244, 296, half); sides(230); const X = 200, load = cl((s - 0.4) / 4.6) * 6, a = Math.sin(now * 0.9) * lerp(0.02, 0.05, ramp(s, 0, 2)) - Math.sin(cl(s / 6) * TAU * 1.5) * 0.16 * (1 - ramp(s, 4.6, 7));
      for (const x of [34, 366]) { ell(x, 262, 20, 4); fill('rgba(4,8,20,0.5)'); g.beginPath(); g.rect(x - 5, 26, 10, 236); fill('#4b3831'); ink(CLAY, 0.9, 1.4); } g.beginPath(); g.rect(14, 24, 372, 11); fill('#5b4534'); ink(CLAY, 1, 1.5); seg(X, 35, X, 78, STRAW, 1, 2.4); for (const x of [34, 366, X]) for (const d of [-4, 0, 4]) seg(x + d, 22, x + d - 2, 37, STRAW, 1, 1.5); // 木架上吊着的秤
      const B = (e) => [X + Math.cos(a) * 112 * e, 78 + Math.sin(a) * 112 * e], [lx, ly] = B(-1), [rx, ry] = B(1); seg(lx, ly, rx, ry, CLAY, 1, 8); seg(lx, ly, rx, ry, '91,69,52', 1, 5); ell(X, 78, 7, 7); fill(`rgb(${GOLD})`); ink(WARM, 1, 1.2);
      const pan = (x, y, f) => { for (const d of [-44, 44]) seg(x, y, x + d, y + 92, STRAW, 0.95, 1.4); f(x, y + 92); g.beginPath(); g.moveTo(x - 50, y + 92); g.quadraticCurveTo(x, y + 118, x + 50, y + 92); g.closePath(); fill('#6a5040'); ink(GOLD, 1, 1.7); };
      pan(lx, ly, (x, y) => { [['sack', -26, 3, 1], ['jar', 0, 5, 28], ['sack', 26, 3, 1], ['cloth', -13, -21, 0.95], ['gold', 13, -24, 1.05], ['jade', 0, -46, 0.9]].forEach(([k, dx, dy, z], n) => { const u = cl(load - n); if (u > 0) thing(k, x + dx, y + dy - (1 - ease(u)) * 60, z); }); }); pan(rx, ry, (x, y) => lamp(x, y + 8, 1.7, now, 1)); man(X, 246, 7); gaze(X, 246, -Math.PI / 2 + Math.sin(now * 0.9) * 0.9, 66, 0.55);
    },
    // 得到：东西堆高，灯暗了；失去：东西没了，灯还亮
    heap: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(196); tufts(246, 296, half); sides(208); const k = cl((s - 0.4) / 5.4), dim = ramp(s, 1.6, 6.4), Z = 1.25;
      PILE.forEach(([kind, x, y, z], n) => { const u = ease(cl(k * 10 - n)); if (u > 0) thing(kind, lerp(-30, 76 + x * Z, u), 238 + y * Z - Math.sin(Math.PI * u) * 34, z * Z); const v = ease(cl(k * 10 - (9 - n))); if (v < 1) thing(kind, lerp(318 + x * Z, 540, v), lerp(238 + y * Z, 232, v), z * Z); });
      lamp(160, 262, 1.6, now, lerp(1, 0.08, dim)); haze(134, 248, 28, 0.5, HOT); light(134, 248, 7.4, HOT, 1); lamp(236, 262, 1.6, now, 1); man(264, 248, 7.4);
    },
    // 一块玉，换掉了整个家
    love: ({ s, now, half }) => {
      sky(); hills(202, L, R, 0.8); ground(202); tufts(238, 296, half); const F = (n) => ramp(s, 1 + n * 0.62, 2.6 + n * 0.62), go = (n, x0, y0, x1, y1, f) => { const u = F(n); f(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(Math.PI * u) * 12); }; for (const x of [-250, -110, 480, 620]) bush(x, 216, 1.3);
      house(58, 222, 1.6, 1 - ramp(s, 5, 6.2)); go(0, 112, 226, 376, 230, (x, y) => sack(x, y, 1.2)); go(1, 136, 228, 346, 232, (x, y) => sack(x, y, 1.2)); 
      g.save(); shape([[172, 226], [178, 184], [214, 184], [220, 226]], '#4b3831', CLAY, 1, 1.5); seg(170, 184, 222, 184, CLAY, 1, 4); haze(196, 156, 70, 0.6, '170,226,196'); jade(196, 156, 26); g.restore();
      go(3, 60, 264, 318, 246, (x, y) => ox(x, y, 0.8, s < 5 ? s * 7 : 0)); go(2, 116, 256, 384, 258, (x, y) => jar(x, y, 34)); go(4, 14, 256, 346, 264, (x, y) => jar(x, y, 34));
      man(268, 226, 7); const b = ramp(s, 0.2, 1.4), X = lerp(108, 146, b); gaze(X, 226, -0.95, 60, 0.75, HOT); haze(X, 226, 30, 0.55, HOT); light(X, 226, 7.4, HOT, 1); lamp(112, 266, 1.4, now, lerp(1, 0.1, ramp(s, 4.4, 6.4)));
    },
    // 仓库：半夜从后墙被搬空；旁边人家的一只罐子还在
    store: ({ s, now, half }) => {
      sky(); moon(44, 34, 1); hills(196, L, R, 0.8); ground(216); tufts(238, 296, half); const h = ramp(s, 0.6, 1.8); for (const x of [-260, -120, 560, 700]) bush(x, 224, 1.3);
      g.beginPath(); g.rect(122, 112, 166, 106); fill('#3d3135'); ink(CLAY, 1, 1.6); for (let y = 112 + 10; y < 218 - 3; y += 11) seg(122 + 2, y, 288 - 2, y + 0.8, '226,182,140', 0.22, 0.8); thatch(104, 306, 136, 274, 114, 74); seg(126, 174, 278, 174, CLAY, 1, 3);
      if (h > 0) { path([[290, 216], [278 - 4 * h, 214], [270, 216 - 24 * h], [276, 216 - 44 * h], [290, 216 - 52 * h]]); g.closePath(); fill('#050914'); ink(CLAY, 0.9, 1.6); for (let n = 0; n < 6; n++) { const u = ramp(s, 0.8 + n * 0.1, 1.8 + n * 0.1); at(292 + (8 + n * 8) * u, 200 + 20 * u + (n % 2) * 7, n * u, () => { path([[-7, -1], [-3, -5], [5, -4], [7, 2], [0, 5], [-5, 4]]); g.closePath(); fill('#54433f'); ink(CLAY, h, 1.1); }); } }
      STORE.forEach(([kind, x, y, z], n) => { const t0 = 1.7 + (9 - n) * 0.42, u = ramp(s, t0, t0 + 1), v = ramp(s, t0 + 0.8, t0 + 2.6), X = lerp(lerp(x, 300, u), 560 + n * 6, v), Y = lerp(lerp(y, 214, u), 236 + (n % 3) * 6, v); if (v < 1) { thing(kind, X, Y, z); if (u > 0.3) { haze(X - 2, Y + 6, 24, 0.7, RED); light(X - 2, Y + 6, 6, RED, 1); } } });
      const w = 1 - ramp(s, 6.2, 7.4), mx = lerp(150, 110, w); haze(mx, 238, 26, 0.5, HOT); light(mx, 238, 7, HOT, 1); gaze(mx, 238, -0.5, 50, 0.8 * (1 - w), HOT); house(52, 226, 1.1, 1); jar(20, 256, 36); man(48, 250, 6.6);
    },
    // 自己门口的一碗饭；大户人家门外伸着的空碗
    bowl: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(206); tufts(242, 296, half); const k = ramp(s, 1.4, 5.2), w = lerp(9, 46, k); for (const x of [-270, -130]) bush(x, 218, 1.3);
      g.beginPath(); g.rect(226, 112, 600, 112); fill('#46383a'); ink(CLAY, 0.95, 1.5); for (let n = 1; n < 9; n++) seg(228, 112 + n * 12, R, 112 + n * 12, CLAY, 0.24, 0.8); thatch(214, R, 232, R, 114, 96); g.beginPath(); g.rect(272, 122, 92, 102); fill('#2a2030'); g.fillStyle = `rgba(255,206,130,${0.85 * (1 - k)})`; g.fillRect(272, 122, 92, 102); shape([[246, 120], [270, 80], [366, 80], [390, 120]], '#443a2e', STRAW, 1, 1.7); for (let n = -7; n <= 7; n++) seg(318 + n * 6.4, 81, 318 + n * 9.4, 119, STRAW, 0.45, 0.9); haze(318, 180, 90, 0.6 * (1 - k), HOT);
      for (const [x, e] of [[272, 1], [364, -1]]) { path([[x, 122], [x + e * w, lerp(130, 122, k)], [x + e * w, lerp(232, 224, k)], [x, 224]]); g.closePath(); fill('#57423a'); ink(CLAY, 1, 1.4); for (let n = 1; n < 4; n++) seg(x + (e * w * n) / 4, 126, x + (e * w * n) / 4, 226, CLAY, 0.4, 0.8); } for (const x of [266, 370]) { g.beginPath(); g.rect(x - 5, 118, 10, 108); fill('#4b3831'); ink(CLAY, 1, 1.3); } // 两扇门慢慢关上
      for (const [x, y] of [[258, 254], [306, 264], [354, 254]]) { const low = 5 * k; bowl(x + 18, y + 5, 0.9, 0, now); gaze(x - 5, y - 6 + low, -Math.PI / 2 + 0.3, 40, 0.5 * (1 - k)); man(x - 5, y - 6 + low, 6.4, 1 - 0.35 * k); }
      house(62, 226, 1.5, 1); bowl(146, 262, 1.7, 1, now); sage(lerp(84, 106, k), 240, 7.6, now); haze(146, 232, 44, 0.4 * k);
    },
    // 冰：岸边厚，中间薄。一个停下来，一个还往前
    ice: ({ s, now, half }) => {
      sky(0.8); hills(150, L, R, 1); g.fillStyle = '#c3d2ec'; g.fillRect(L, 152, R - L, 26); seg(L, 152, R, 152, LAMP, 1, 1.2); const q = g.createLinearGradient(90, 0, 400, 0); q.addColorStop(0, '#8fb0de'); q.addColorStop(0.35, '#5f88c4'); q.addColorStop(0.7, '#2a4f8c'); q.addColorStop(1, '#27497f'); g.fillStyle = q; g.fillRect(L, 176, R - L, 500); for (let n = 0; n < 26; n++) { const x = L + ((n * 97) % (R - L)), y = 186 + ((n * 31) % 90); seg(x, y, x + 34, y - 3, LAMP, 0.4, 0.9); }
      path([[L, 170], [40, 172], [92, 186], [110, 214], [100, 250], [120, 300], [120, 700], [L, 700]]); g.closePath(); fill('#b9c9e6'); ink(LAMP, 1, 1.4); for (let n = 0; n < 12; n++) { ell(-30 + n * 11, 200 + ((n * 37) % 80), 7, 1.6); fill('rgba(120,146,190,0.5)'); } for (const [x, y, z] of [[20, 184, 0.8], [-90, 190, 1.2], [-230, 196, 1.2]]) at(x, y, 0, () => { g.scale(z, z); seg(0, 0, 0, -44, '96,80,84', 1, 3.8); for (const [a, b, c, d] of [[0, -18, -16, -36], [0, -24, 15, -44], [0, -34, -9, -54], [0, -40, 8, -60]]) { seg(a, b, c, d, BARK, 1, 2); seg(c * 0.6, (b + d) / 2, c * 1.4, (b + d) / 2 - 6, BARK, 0.9, 1.2); } });
      const go = ramp(s, 0.4, 4.4), crack = ramp(s, 3, 5), sink = ramp(s, 4.9, 6.2), X = 280, Y = 226, mx = lerp(66, X, go), my = lerp(210, Y, go);
      if (sink > 0) { path([[X - 44, Y + 4], [X - 26, Y - 12], [X + 4, Y - 16], [X + 34, Y - 10], [X + 46, Y + 6], [X + 24, Y + 20], [X - 14, Y + 22]].map(([x, y]) => [lerp(X, x, sink), lerp(Y, y, sink)])); g.closePath(); fill('#081126'); ink(LAMP, 1, 1.6); }
      for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.3, r = (42 + (n % 3) * 28) * crack, pts = [[X, Y]]; for (let m = 1; m < 5; m++) pts.push([X + Math.cos(t + (m % 2 ? 0.2 : -0.16)) * r * (m / 4) * 1.5, Y + Math.sin(t + (m % 2 ? 0.2 : -0.16)) * r * (m / 4) * 0.6]); if (sink > 0.5) pts.splice(0, 2); if (crack > 0.02) { path(pts); ink('240,247,255', 1, 1.8); } }
      for (let n = 0; n < 9; n++) { const u = (n + 0.5) / 9; if (go > u && u < 0.86) { ell(lerp(66, X, u), lerp(216, Y + 4, u) + (n % 2 ? 3 : -2), 3.8, 1.9); fill('rgba(14,30,68,0.8)'); } }
      haze(mx, my - 6, 34, 0.6, HOT); light(mx, my - 7 + sink * 9, 7.6, HOT, 1 - 0.4 * sink); if (sink > 0.3) { for (let n = 0; n < 3; n++) { ell(X, Y + 4, 15 + n * 7 + Math.sin(now * 2 + n) * 1.6, 4 + n * 2, 0, 0, Math.PI); ink(LAMP, 0.7 - n * 0.2, 1.2); } for (const [dx, dy, r] of [[-30, 3, 0.3], [27, -2, -0.3], [8, 14, 0.1]]) at(X + dx, Y + dy + Math.sin(now * 1.4 + dx), r, () => shape([[-9, -3], [6, -5], [10, 3], [-5, 5]], '#8fb0de', LAMP, 1, 1)); }
      const st = ramp(s, 0.2, 2); gaze(88, 232, -0.03, 90, 0.7 * ramp(s, 2, 3), GOLD); sage(lerp(14, 84, st), lerp(244, 232, st), 8, now);
    },
    // 日子过去，树长大，灯还亮着
    last: ({ s, now, half }) => {
      sky(); const k = ramp(s, 0.3, 7), d = s < 8 ? (s / 8) * 2.5 : 2.5; for (let n = 0; n < 3; n++) { const u = cl(d - n), a = cl(Math.sin(Math.PI * u) * 2); if (u > 0 && u < 1) { const x = lerp(-10, 410, u), y = 170 - 134 * Math.sin(Math.PI * u); if (n % 2) moon(x, y, a); else { haze(x, y, 80, 0.7 * a); ell(x, y, 14, 14); fill(`rgba(255,232,176,${a})`); } } } hills(206, L, R, 1);
      ground(206); tufts(236, 296, half); for (const [x, n] of [[-300, 0], [-160, 1], [500, 1], [640, 0]]) (n ? house : bush)(x, 216, 1.3, 1); ell(282, 246, 70 * (0.3 + 0.7 * k), 8); fill('rgba(4,8,20,0.5)'); tree(282, 244, lerp(0.3, 1.7, k), now); house(92, 236, 2, 1); lamp(166, 264, 1.7, now, 1); sage(200, 250, 7.6, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
