// 《道德经》第 45 章的画面：看着缺了一大块、照着赶路人的月亮；看着又黑又空、怎么打都有水的井（用当时的桔槔打水）；弯来弯去、一直流到海的河；乱糟糟的、大风吹不散的鸟窝；说了一大串却没人接到的话，和慢慢说、句句都到的话；雪地里跑暖了的人；大热天坐在树荫里的人；风停了，照得出山和月亮的湖。没有情节，只画经文说的关系。
// 和第 1 到 44 章同一套说法：看得见的东西 = 蓝白线；照着道做事的人 = 金光点，别人 = 蓝白光点；急的、停不下来的 = 橙色；话 = 珠子（第 17 章）；虚线 = 看不见、本来就在那里的（第 14、15 章）；共用的布景在第 42 章的 taoProps。
// 这一章自己的说法：前五刻都先画「看起来」的样子，再画它的用处。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK, taoProps } from './tao-te-ching-42.js';

export const BEATS = [
  { at: '最完满的东西', set: 'moon', dur: 7.5, p: {} },
  { at: '最充盈的东西', set: 'well', dur: 8, p: {} },
  { at: '最直的好像弯曲', set: 'river', dur: 8, p: {} },
  { at: '最灵巧的好像笨拙', set: 'nest', dur: 8.5, p: {} },
  { at: '最会说话的好像嘴笨', set: 'speak', dur: 8, p: {} },
  { at: '跑动能战胜寒冷', set: 'snow', dur: 7.5, p: {} },
  { at: '安静能战胜炎热', set: 'shade', dur: 7.5, p: {} },
  { at: '清净安静', set: 'lake', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const { LEAF, BARK, CLAY, WARM, HOT, STRAW } = INK;

// 河：从远山到海，[x, y, 半宽]
const RIVER = [[176, 118, 1.5], [236, 124, 2.4], [262, 134, 3.6], [206, 146, 5], [120, 158, 7], [112, 174, 9], [212, 186, 12], [300, 202, 15], [272, 226, 19], [180, 246, 25], [150, 270, 34], [170, 320, 44]];
const river = (u) => { const v = cl(u) * (RIVER.length - 1), n = Math.min(RIVER.length - 2, Math.floor(v)), k = v - n, P = (m) => RIVER[cl(m, 0, RIVER.length - 1)], [a, b, c, d] = [P(n - 1), P(n), P(n + 1), P(n + 2)], f = (i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * k + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * k * k + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * k * k * k); return [f(0), f(1), Math.max(0.5, f(2))]; };
const BANKS = [['house', 160, 142, 0.34, 0.3], ['bush', 60, 156, 0.4, 0.42], ['house', 70, 184, 0.55, 0.5], ['bush', 160, 178, 0.5, 0.55], ['house', 344, 190, 0.62, 0.66], ['bush', 372, 218, 0.7, 0.72], ['house', 212, 217, 0.5, 0.72], ['bush', 78, 232, 0.85, 0.88], ['house', 330, 252, 0.92, 0.9], ['bush', 260, 262, 0.8, 0.95]];
// 鸟窝的树枝：每根 [角度, 离中心, 长, 弯]
const STICKS = (() => { const q = seeded(4507); return Array.from({ length: 58 }, () => [-0.35 + q() * 3.85, 0.68 + q() * 0.42, 22 + q() * 34, (q() - 0.5) * 1.1, q()]); })();
const FLAKES = (() => { const q = seeded(4519); return Array.from({ length: 190 }, () => [L + q() * (R - L), q(), 0.8 + q() * 1.6, q() * TAU, 0.06 + q() * 0.07]); })();
const SPILL = (() => { const q = seeded(4523); return Array.from({ length: 34 }, () => [(q() - 0.42) * 170, q() * 40, q(), 24 + q() * 60]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, moon, path, seg, sky } = K;
  const { haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, bird, sun } = taoProps(K);
  const jarful = (x, y, h, k = 1) => { jar(x, y, h); if (k > 0) { ell(x, y - h, h * 0.16, h * 0.05); fill(`rgba(120,180,240,${k})`); ink(LAMP, k, 1); } };
  return {
    // 月亮看着缺了，其实一直是圆的；照着路，一夜又一夜
    moon: ({ s, now, half }) => {
      sky(); const X = 200, Y = 82, r = 50, k = ramp(s, 2, 4.6), w = 0.62; haze(X + 14, Y, 150, 0.5, WARM);
      g.beginPath(); g.arc(X, Y, r, 0, TAU); g.fillStyle = `rgba(150,156,190,${0.05 + 0.24 * k})`; g.fill(); if (k > 0.01) { for (const [cx, cy, q] of [[-18, -14, 9], [-26, 12, 6], [-4, 20, 8], [-8, -30, 4]]) { ell(X + cx, Y + cy, q, q); fill(`rgba(90,98,140,${0.4 * k})`); } dashed(() => { g.beginPath(); g.arc(X, Y, r, Math.PI / 2, Math.PI / 2 + Math.PI * k); ink(LAMP, 0.95, 1.6); }, [5, 5]); }
      g.beginPath(); g.arc(X, Y, r, -Math.PI / 2, Math.PI / 2); g.ellipse(X, Y, r * w, r, 0, Math.PI / 2, -Math.PI / 2, true); g.closePath(); fill('#f1dfae'); ink(WARM, 1, 1.4); for (const [cx, cy, q] of [[41, -8, 4], [38, 14, 3]]) { ell(X + cx, Y + cy, q * 0.7, q); fill('rgba(150,128,84,0.35)'); }
      hills(190, L, R, 1); ground(190); { const q = g.createLinearGradient(0, 190, 0, 290); q.addColorStop(0, 'rgba(240,222,176,0.34)'); q.addColorStop(1, 'rgba(240,222,176,0.12)'); g.fillStyle = q; g.fillRect(L, 190, R - L, 500); } tufts(204, 224, half, 0.4); for (const [x, n] of [[-300, 0], [-140, 1], [36, 1], [352, 0], [500, 1], [640, 0]]) (n ? bush : house)(x, 208, x > 0 && x < 400 ? 0.9 : 1.2, 1);
      path([[L, 236], [R, 232], [R, 268], [L, 274]]); g.closePath(); fill('rgba(196,182,160,0.4)'); seg(L, 236, R, 232, PALE, 0.6, 1); seg(L, 274, R, 268, PALE, 0.6, 1); const go = s / 7.5; for (const [d, y] of [[0, 246], [54, 254], [100, 247]]) { const x = lerp(30, 176, go) + d, b = Math.abs(Math.sin(s * 4 + d)) * 2; ell(x - 9, y + 11, 13, 2.6); fill('rgba(6,10,26,0.6)'); man(x, y - b, 6.4); }
    },
    // 井口又黑又空，水却一桶一桶打不完
    well: ({ s, now, half }) => {
      sky(); hills(208, L, R, 0.8); ground(208); tufts(236, 296, half); sides(218); const c = (s * 0.8) % 2, up = s > 7.7 ? 0.45 : Math.max(0, Math.sin(c * Math.PI * 0.5 + 0) ** 2), X = 164;
      // 井口平着地面，四边架着木头；旁边是桔槔：一头绑石头、一头吊陶罐的长杆
      const pv = [84, 116], ty = lerp(168, 74, up), t = Math.atan2(ty - pv[1], X - pv[0]), end = [X, ty], tail = [pv[0] - Math.cos(t) * 74, pv[1] - Math.sin(t) * 74], jy = ty + 104;
      g.beginPath(); g.rect(79, 112, 10, 146); fill('#5b4534'); ink(CLAY, 1, 1.4); seg(84, 124, 72, 104, CLAY, 1, 4.4); seg(84, 124, 96, 104, CLAY, 1, 4.4); seg(...tail, ...end, CLAY, 1, 7); seg(...tail, ...end, '91,69,52', 1, 4); shape([[-15, 2], [-10, -10], [4, -13], [15, -4], [13, 12], [-4, 15]].map(([x, y]) => [tail[0] + x, tail[1] + 16 + y]), '#3a4a78', LAMP, 1, 1.4); for (const d of [-4, 3]) seg(tail[0] + d, tail[1] - 3, tail[0] + d * 1.6, tail[1] + 28, STRAW, 1, 1.6);
      shape([[X - 52, 236], [X - 38, 216], [X + 38, 216], [X + 52, 236]], '#03060f', CLAY, 1, 1.4); seg(X - 52, 215, X + 52, 215, CLAY, 1, 6); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + 233); g.clip(); seg(X, ty, X, jy - 30, STRAW, 1, 1.7); jarful(X, jy + 14, 44); g.restore(); if (up < 0.6) { g.save(); g.beginPath(); g.moveTo(X - 47, 230); g.lineTo(X - 38, 218); g.lineTo(X + 38, 218); g.lineTo(X + 47, 230); g.closePath(); g.clip(); g.fillStyle = `rgba(3,6,15,${0.5 * (1 - up)})`; g.fillRect(X - 60, 210, 120, 40); g.restore(); }
      seg(X - 46, 206, X - 62, 246, CLAY, 1, 7); seg(X + 46, 206, X + 62, 246, CLAY, 1, 7); seg(X - 66, 237, X + 66, 237, CLAY, 1, 8); seg(X - 66, 237, X + 66, 237, '91,69,52', 1, 4.6);
      const N = cl(s / 7.2) * 9; for (let n = 0; n < 9; n++) { const u = ease(cl(N - n)); if (u <= 0) continue; const tx = 258 + (n % 5) * 30 - (n > 4 ? -15 : 0), ty = n > 4 ? 266 : 238; if (n < 9) jarful(lerp(206, tx, u), lerp(226, ty, u) - Math.sin(Math.PI * u) * 12, 34, u); } man(226, 212, 7); man(52, 252, 5.6); man(30, 242, 5.6);
    },
    // 河弯来弯去，还是一直往海里去
    river: ({ s, now, half }) => {
      sky(0.8); hills(116, L, R, 1); shape([[90, 118], [128, 78], [150, 92], [182, 48], [210, 74], [228, 66], [270, 118]], '#26335a', LAMP, 1, 1.5); for (const [x, y, l] of [[140, 86, 22], [176, 60, 30], [200, 74, 28], [230, 76, 26], [120, 96, 16]]) seg(x, y, x - 6, y + l, PALE, 0.4, 0.9); ground(118, 0.8, '#15253f'); tufts(132, 250, half, 0.22);
      path([[L, 262], [60, 268], [130, 282], [220, 284], [300, 272], [R, 262], [R, 700], [L, 700]]); g.closePath(); fill('#24508e'); ink(LAMP, 0.9, 1.4);
      const k = ramp(s, 0.2, 5.6), l = [], r = [], mid = []; for (let u = 0; u <= k + 0.001; u += 0.0125) { const a = river(u), b = river(u + 0.004), t = Math.atan2(b[1] - a[1], b[0] - a[0]); l.push([a[0] - Math.sin(t) * a[2], a[1] + Math.cos(t) * a[2] * 0.7]); r.unshift([a[0] + Math.sin(t) * a[2], a[1] - Math.cos(t) * a[2] * 0.7]); mid.push(a); } if (mid.length > 2) { path([...l, ...r]); g.closePath(); fill('#3a72bc'); path(l); ink(LAMP, 0.95, 1.4); path(r); ink(LAMP, 0.95, 1.4); }
      for (const [t, x, y, z, u] of BANKS) { const a = ramp(k, u - 0.08, u + 0.06); if (t === 'house') house(x, y, z, a); else { bush(x, y, z * (0.6 + 0.4 * a)); haze(x, y - 24 * z, 26 * z, 0.4 * a, LEAF); } }
      for (let n = 0; n < 34; n++) { const u = (now * 0.09 + n / 34) % 1; if (u > k) continue; const [x, y, w] = river(u), [x2, y2] = river(u + 0.012 + 0.006); seg(x + ((n % 3) - 1) * w * 0.5, y, x2 + ((n % 3) - 1) * w * 0.5, y2, '255,255,255', 0.75, 1 + w * 0.05); }
      for (let n = 0; n < 14; n++) { const x = L + ((n * 97 + now * 6) % (R - L)); seg(x, 284 + (n % 3) * 9, x + 30, 284 + (n % 3) * 9, LAMP, 0.5, 1.1); }
    },
    // 鸟窝：看着乱七八糟，大风吹不散，小鸟从这里飞出去
    nest: ({ s, now, half }) => {
      sky(); hills(262, L, R, 0.8); ground(262); const build = ramp(s, 0, 2.6), wind = ramp(s, 2.6, 3.4) * (1 - ramp(s, 5.6, 6.6)), sway = (Math.sin(now * 2.6) * 5 + 8) * wind, X = 200 + sway, Y = 158 + sway * 0.3;
      g.beginPath(); g.moveTo(96, 400); g.bezierCurveTo(104, 280, 104, 240, 124, 206); g.quadraticCurveTo(160, 196, X - 4, Y + 20); ink(BARK, 1, 15); g.beginPath(); g.moveTo(124, 206); g.quadraticCurveTo(104, 130, 84 + sway * 0.6, 40); ink(BARK, 1, 11); g.beginPath(); g.moveTo(X - 24, Y + 26); g.quadraticCurveTo(X + 40, Y + 26, X + 104, Y - 32); ink(BARK, 1, 8); g.beginPath(); g.moveTo(X + 10, Y + 28); g.quadraticCurveTo(X + 60, Y + 50, X + 128, Y + 40); ink(BARK, 1, 5);
      for (const [x, y, m] of [[84, 40, 1], [98, 84, 1], [112, 132, 0], [100, 60, -1], [X + 104, Y - 32, 1], [X + 84, Y - 10, -1], [X + 66, Y + 4, 1], [X + 128, Y + 40, 0], [X + 96, Y + 46, 1], [X + 118, Y - 40, 0], [70, 34, 0], [150, 200, 1]]) for (let n = 0; n < 3; n++) { const t = -0.6 + n * 0.9 + m * 0.5 + Math.sin(now * (1 + wind * 6) + n + x) * (0.08 + 0.2 * wind); at(x, y, t, () => { ell(12, 0, 11, 5); fill(`rgba(${LEAF},${0.6 + n * 0.15})`); seg(2, 0, 21, 0, '40,80,80', 0.7, 0.8); }); }
      const eggs = ramp(s, 1.8, 2.8), fly = ramp(s, 6.2, 8.2); ell(X, Y, 50 * cl(build * 2), 13 * cl(build * 2)); fill('#3a2c22'); ink(STRAW, 0.9 * cl(build * 2), 1.4); if (fly < 0.2) for (const e of [-20, 0, 20]) { haze(X + e, Y - 4, 22, 0.5 * eggs); ell(X + e, Y - 3, 9.5 * eggs, 7.6 * eggs, 0.15); fill('#d6ecf2'); ink(LAMP, eggs, 1.2); }
      STICKS.forEach(([t, d, len, bend, o], n) => { const u = cl(build * 60 - n); if (u <= 0) return; const x = X + Math.cos(t) * 50 * d, y = Y + 3 + Math.max(-0.2, Math.sin(t)) * 34 * d, a = Math.PI / 2 - t * 0.9 + bend + Math.PI * 0.0; g.beginPath(); g.moveTo(x - (Math.sin(a) * len) / 2, y - (Math.cos(a) * len) / 4); g.quadraticCurveTo(x + bend * 6, y + 5, x + (Math.sin(a) * len) / 2, y + (Math.cos(a) * len) / 4); ink(o > 0.6 ? STRAW : o > 0.3 ? '170,128,92' : '120,92,76', u, 2.6); });
      if (wind > 0.02) for (let n = 0; n < 16; n++) { const t = (now * 0.9 + n * 0.29) % 1, x = L + t * 1340 - 60, y = 30 + n * 14; g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(x + u * 90, y + Math.sin(u * 5 + n) * 5); ink(LAMP, 0.75 * wind * Math.sin(Math.PI * t), 1.5); }
      if (build < 1) bird(X + 46 + Math.sin(now * 3) * 8, Y - 40, 0.95, now * 9, -1); else if (fly < 0.05) bird(lerp(X + 46, X + 84, ramp(s, 2.6, 3.2)), Y - 40 + ramp(s, 2.6, 3.2) * 18, 0.95, 4.2, -1); for (const [d, tx, ty] of [[0, 330, 60], [0.12, 262, 34], [0.24, 160, 66]]) { const u = cl((fly - d) / 0.76); if (u > 0) bird(lerp(X, tx, u), lerp(Y - 8, ty, u) + Math.sin(now * 2 + tx) * 3, lerp(0.4, 0.8, u), now * 10 + tx, tx > 200 ? 1 : -1); }
    },
    // 左边说了一大串，都掉在地上；右边慢慢说，一颗一颗都送到
    speak: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(196); tufts(262, 296, half); for (const x of [-290, -140, 540, 690]) bush(x, 210, 1.3); bush(200, 204, 0.9);
      const hear = [[24, 252], [68, 262], [112, 254]], hear2 = [[280, 252], [326, 262], [370, 250]]; haze(66, 186, 40, 0.6, HOT);
      SPILL.forEach(([dx, dy, o, up], n) => { const t = cl((s - 0.3 - n * 0.17) / 1.5); if (t <= 0) return; const x = 66 + dx * t * 0.72, y = lerp(180, 226 + dy * 0.9, t * t) - Math.sin(Math.PI * t) * up * 0.6; if (t < 1) light(x, y, 3.8, HOT, 1); else { ell(x, y, 4, 2.7); fill('rgba(150,110,96,0.9)'); } }); light(66, 186, 8, HOT, 1); for (const [x, y] of hear) man(x, y, 6, 0.75);
      hear2.forEach(([x, y], n) => { const t0 = 1 + n * 2.1, u = ramp(s, t0, t0 + 1.7), X = lerp(322, x, u), Y = lerp(178, y - 2, u) - Math.sin(Math.PI * u) * 26, d = u >= 1; if (d) haze(x, y, 38, 0.8 * ramp(s, t0 + 1.7, t0 + 2.3)); man(x, y, 6.4, 1); if (d) light(x, y, 4, GOLD, 1); else if (s > t0 - 0.7) light(X, Y, 5 * ramp(s, t0 - 0.7, t0), GOLD, 1); }); sage(322, 188, 8, now);
    },
    // 雪地里：跑着的人越跑越暖，坐着不动的人缩成一团
    snow: ({ s, now, half }) => {
      sky(0.8); hills(186, L, R, 1); g.fillStyle = '#8fa6cf'; g.fillRect(L, 186, R - L, 500); { const q = g.createLinearGradient(0, 186, 0, 290); q.addColorStop(0, '#5a719f'); q.addColorStop(1, '#8fa6cf'); g.fillStyle = q; g.fillRect(L, 186, R - L, 110); } seg(L, 186, R, 186, LAMP, 1, 1.4); for (const [x, z] of [[-280, 1.3], [-120, 1.2], [30, 0.9], [372, 0.96], [520, 1.3], [680, 1.2]]) { house(x, 204, z, 0.6); at(x, 204, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-31, -28); g.quadraticCurveTo(-20, -46, -17, -50); g.quadraticCurveTo(0, -54, 17, -50); g.quadraticCurveTo(22, -44, 31, -28); g.quadraticCurveTo(16, -34, 0, -31); g.quadraticCurveTo(-16, -35, -31, -28); g.closePath(); fill('#e6eefc'); }); }
      const warm = ramp(s, 1, 6.4), T = (v) => [212 + Math.cos(v) * 112, 240 + Math.sin(v) * 27], v = 2.6 + (s / 7.5) * 11; for (let n = 0; n < 70; n++) { const u = 2.6 + n * 0.17; if (u > v - 0.15) break; const [x, y] = T(u); ell(x, y + 7 + (n % 2 ? 2 : -2), 4, 2); fill('rgba(34,52,96,0.75)'); }
      const [x, y] = T(v), me = () => { ell(x, y + 7, 9, 2.4); fill('rgba(30,46,88,0.6)'); haze(x, y - 4, 30 + 46 * warm, 0.35 + 0.55 * warm, HOT); light(x, y - 4 - Math.abs(Math.sin(s * 9)) * 5, 7.4, warm > 0.3 ? '255,206,140' : LAMP, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.8 + n / 4) % 1; ell(x + Math.sin(n * 5) * 7, y - 16 - t * 26, 3 + 5 * t, 2 + 3 * t); fill(`rgba(240,246,255,${0.4 * (1 - t) * warm})`); } }; if (Math.sin(v) < 0) me();
      const q = Math.sin(now * 22) * 0.9; ell(212, 247, 13, 3); fill('rgba(30,46,88,0.6)'); light(212 + q, 239, lerp(8, 6.6, warm), '150,186,240', 1); if (Math.sin(v) >= 0) me();
      for (const [fx, d, r, t, sp] of FLAKES) { const fy = -60 + ((d + now * sp) % 1) * 370; ell(fx + Math.sin(now + t) * 8, fy, r, r); fill('rgba(240,246,255,0.85)'); }
    },
    // 大热天：太阳下跑来跑去的人越来越热，树荫里坐着的人凉下来
    shade: ({ s, now, half }) => {
      const q = g.createLinearGradient(0, -80, 0, 210); q.addColorStop(0, '#2a2c52'); q.addColorStop(1, '#8a5348'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); const hot = ramp(s, 0.6, 5.6); haze(76, 54, 190, 0.35 + 0.35 * hot, HOT); sun(76, 54, 25);
      hills(204, L, R, 0.7); ground(204, 0.7, '#54393c'); for (let n = 0; n < 40; n++) { const x = L + n * 32, y = 216 + ((n * 37) % 66); path([[x, y], [x + 9, y + 4], [x + 6, y + 11], [x + 18, y + 13]]); ink('30,18,24', 0.55, 1.1); } for (let n = 0; n < 16; n++) { const x = L + n * 80 + 20, pts = []; if (x > 215 && x < 400) continue; for (let u = 0; u <= 1.001; u += 0.1) pts.push([x + Math.sin(u * 9 - now * 3 + n) * 4, 206 - u * 40]); path(pts); ink('255,196,140', 0.45, 1.5); }
      ell(300, 250, 92, 21); fill('#1c2b4a'); tree(300, 244, 1.95, now); haze(272, 242, 34 + 26 * ramp(s, 1, 6), 0.55, '130,190,240'); sage(272, 242, 8, now); const v = s * 1.6, x = 104 + Math.sin(v) * 68, y = 246 + Math.sin(v * 2) * 7; ell(x, y + 9, 10, 2.4); fill('rgba(20,10,20,0.5)'); haze(x, y, 30 + 24 * hot, 0.4 + 0.5 * hot, '236,104,80'); light(x, y - Math.abs(Math.sin(s * 8)) * 4, 7.6, hot > 0.4 ? '244,120,86' : HOT, 1); for (let n = 0; n < 5; n++) { const t = (now * 1.1 + n / 5) % 1, d = n % 2 ? 1 : -1; ell(x + d * (9 + 13 * t), y - 8 - 8 * Math.sin(Math.PI * t) + 14 * t, 2, 2.8); fill(`rgba(170,214,255,${hot * (1 - t)})`); }
    },
    // 风停了，水静了，山和月亮照得清清楚楚
    lake: ({ s, now, half }) => {
      sky(); const calm = ramp(s, 0.8, 5.8), a = 1 - calm, W = 150, P = [[-30, W], [24, 112], [48, 120], [92, 66], [122, 86], [152, 50], [184, 98], [210, 92], [250, 126], [300, W]]; moon(316, 72, 1); hills(W, L, R, 0.9);
      const mt = () => { path(P); g.closePath(); fill('#2c3b68'); ink(LAMP, 1, 1.6); for (const [x, y, l] of [[84, 86, 32], [100, 80, 40], [146, 66, 44], [160, 76, 46], [40, 124, 18], [196, 106, 28], [226, 116, 22]]) seg(x, y, x - 7, y + l, PALE, 0.5, 1); }; mt(); for (const [x, z] of [[262, 0.5], [284, 0.4], [18, 0.5]]) bush(x, W + 1, z);
      { const q = g.createLinearGradient(0, W, 0, 290); q.addColorStop(0, '#1d3767'); q.addColorStop(1, '#0f1d3e'); g.fillStyle = q; g.fillRect(L, W, R - L, 500); }
      // 倒影：一条一条画，水动时左右错开
      for (let y = W; y < 292; y += 3) { const d = a * (3 + (y - W) * 0.16) * Math.sin(y * 0.42 + now * 5) * 2.2; g.save(); g.beginPath(); g.rect(L, y, R - L, 3.2); g.clip(); g.translate(d, 2 * W); g.scale(1, -1); g.globalAlpha = 0.72; mt(); ell(316, 72, 17, 17); fill('#e9d7a6'); g.globalAlpha = 1; g.restore(); }
      seg(L, W, R, W, LAMP, 0.9, 1.3); for (let n = 0; n < 11; n++) { const y = W + 8 + n * 11, pts = []; for (let x = Math.max(L, 200 - half - 20); x <= Math.min(R, 200 + half + 20); x += 8) pts.push([x, y + Math.sin(x * 0.07 + now * 4 + n * 1.7) * 4.6 * a]); path(pts); ink(LAMP, 0.08 + 0.55 * a, 1.2); } if (a > 0.05) for (let n = 0; n < 9; n++) { const t = (now * 0.6 + n * 0.31) % 1, x = -40 + t * 480, y = 90 + n * 14; g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(x + u * 54, y + Math.sin(u * 5 + n) * 4); ink(LAMP, 0.6 * a * Math.sin(Math.PI * t), 1.4); }
      path([[L, 262], [40, 260], [100, 264], [180, 276], [268, 280], [R, 276], [R, 700], [L, 700]]); g.closePath(); fill('#16233f'); ink(PALE, 0.8, 1.3); tufts(284, 298, half, 0.35); sage(70, 252, 8, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
