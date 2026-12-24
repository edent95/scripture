// 《道德经》第 43 章的画面：一滴一滴落在石头上的水，把石头滴出一个坑；穿过整座石山的河；隔着没有缝的陶罐把水烧开的热气；用力砸石头的人和坐木排顺水穿过石山的人；不说话，只撒种给大家看的人；自己长起来的庄稼；一坡推石头的人和水上的一个人。没有情节，只画经文说的关系。
// 和第 1 到 42 章同一套说法：看得见的东西 = 蓝白线；没有形体的 = 没有边的金光；照着道做事的人（和说话的「我」）= 金光点，别人 = 蓝白光点；硬来的人 = 橙色；共用的布景在第 42 章的 taoProps。
// 这一章自己的说法：最柔软的 = 水，最坚硬的 = 石头（原文这里没有指名，照第 78 章讲水的话来画）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK, taoProps } from './tao-te-ching-42.js';

export const BEATS = [
  { at: '天下最柔软的东西', set: 'drip', dur: 7.5, p: {} },
  { at: '最坚硬的东西里驰骋', set: 'mount', dur: 7.5, p: {} },
  { at: '没有形体的东西', set: 'pot', dur: 7.5, p: {} },
  { at: '我因此知道无为', set: 'raft', dur: 8, p: {} },
  { at: '不用言语的教导', set: 'field', dur: 8, p: { next: 0 } },
  { at: '无为的好处', set: 'field', dur: 7.5, p: { next: 1 } },
  { at: '天下很少（有人）做得到', set: 'slope', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const { LEAF, FRESH, CLAY, WARM, HOT, STRAW, BLUE } = INK, ROCK = '#26335a', ROCK2 = '#1a2546';

// 水在石山里走的路，从左边高处的湖到右边低处的河
const WAY = [[-10, 92], [60, 94], [104, 104], [132, 128], [172, 134], [204, 120], [236, 132], [252, 166], [286, 186], [330, 188], [352, 190]];
const along = (u) => { const v = cl(u) * (WAY.length - 1), n = Math.min(WAY.length - 2, Math.floor(v)), k = v - n, a = WAY[Math.max(0, n - 1)], b = WAY[n], c = WAY[n + 1], d = WAY[Math.min(WAY.length - 1, n + 2)], f = (i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * k + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * k * k + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * k * k * k); return [f(0), f(1)]; };
const GRAINS = (() => { const q = seeded(4303); return Array.from({ length: 44 }, () => [150 + q() * 100, 184 + q() * 26, q() * TAU, q()]); })();
const ROWS = [[186, 0.62, 0.9], [214, 0.8, 0.5], [248, 1, 0]]; // 三行田：[y, 大小, 先后]
const PUSH = [[52, 0], [122, 1.3], [196, 2.6], [268, 0.7], [338, 2], [-70, 1], [-190, 2.2], [452, 0.4], [570, 1.7]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, path, seg, sky, dawn, moon, light } = K;
  const { haze, ground, tufts, man, sage, shape, sides, gaze, calm, sun, fire } = taoProps(K);
  /** 石头上的短排线 */
  const hatch = (list, a = 0.35) => { for (const [x, y, l] of list) seg(x, y, x - l * 0.35, y + l, PALE, a, 0.9); };
  const boulder = (x, y, r, rot = 0) => at(x, y, rot, () => { shape([[-r, r * 0.2], [-r * 0.8, -r * 0.6], [-r * 0.2, -r], [r * 0.6, -r * 0.84], [r, -r * 0.1], [r * 0.8, r * 0.7], [r * 0.1, r], [-r * 0.7, r * 0.8]], ROCK, LAMP, 1, 1.5); seg(-r * 0.2, -r, r * 0.1, -r * 0.2, PALE, 0.5, 1); seg(r * 0.1, -r * 0.2, r * 0.8, r * 0.1, PALE, 0.5, 1); seg(r * 0.1, -r * 0.2, -r * 0.4, r * 0.7, PALE, 0.4, 1); });
  /** 木排：几根原木绑在一起，水面在 y=0 */
  const raft = (x, y, z, rot = 0) => at(x, y, rot, () => { g.scale(z, z); for (let n = 0; n < 5; n++) { ell(-26 + n * 13, 0, 6.6, 5); fill('#5b4534'); ink(CLAY, 1, 1.3); ell(-26 + n * 13, 0, 3, 2.2); ink(CLAY, 0.7, 0.8); } seg(-32, -5, 32, -5, STRAW, 1, 2.4); });
  const rice = (x, y, h, ripe, now, a = 1) => { const w = Math.sin(now * 1.2 + x) * h * 0.05; for (const d of [-1, -0.35, 0.4, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * h * 0.08, y - h * 0.6, x + d * h * 0.3 + w, y - h * (1 - Math.abs(d) * 0.2)); ink(FRESH, a, Math.max(1.1, h * 0.05)); } if (ripe > 0.02) for (const d of [-0.5, 0.5]) { g.beginPath(); g.moveTo(x, y - h * 0.6); g.quadraticCurveTo(x + d * h * 0.3, y - h * 1.2, x + d * h * 0.75 + w, y - h * 0.82); ink(WARM, ripe, 1.4); for (let n = 0; n < 5; n++) { const u = 0.45 + n * 0.13; ell(x + d * h * (0.2 + u * 0.55) + w * u, y - h * (1.08 - (u - 0.45) * 0.4), h * 0.055 * ripe, h * 0.034 * ripe, 0.5); fill(`rgb(${GOLD})`); } } };
  return {
    // 水滴落在大石头上：水碎了，石头一点点被滴出一个坑
    drip: ({ s, now, half }) => {
      sky(); hills(214, L, R, 0.8); ground(214); tufts(232, 296, half); sides(222); const pit = ramp(s, 0.8, 6.6), D = 26 * pit;
      shape([[L, -200], [L, 22], [-40, 34], [60, 26], [130, 44], [168, 40], [192, 62], [200, 68], [208, 60], [226, 30], [250, -10], [262, -200]], ROCK2, PALE, 0.95, 1.5); hatch([[40, -4, 26], [84, 0, 26], [128, 10, 24], [168, 6, 26], [206, 6, 30], [-60, 0, 26], [-150, 0, 26], [-260, 0, 28]]);
      ell(200, 262, 130, 12); fill('rgba(4,8,20,0.55)');
      const e = 34 * (0.3 + 0.7 * pit); g.beginPath(); g.moveTo(74, 262); g.lineTo(66, 224); g.lineTo(90, 186); g.lineTo(136, 170); g.lineTo(200 - e, 168); g.quadraticCurveTo(184, 168 + D * 1.4, 200, 168 + D * 1.4); g.quadraticCurveTo(216, 168 + D * 1.4, 200 + e, 168); g.lineTo(272, 172); g.lineTo(318, 196); g.lineTo(336, 236); g.lineTo(326, 262); g.closePath(); fill(ROCK); ink(LAMP, 1, 1.8); hatch([[104, 196, 30], [124, 216, 34], [152, 194, 26], [170, 226, 28], [236, 206, 26], [262, 218, 32], [290, 206, 34], [308, 232, 24], [216, 232, 24], [96, 236, 20]], 0.5); path([[66, 224], [112, 210], [148, 236], [140, 262]]); ink(PALE, 0.5, 1); path([[318, 196], [280, 220], [286, 262]]); ink(PALE, 0.5, 1);
      if (pit > 0.05) { const w = e * 0.86, y = 168 + D * 0.24; g.beginPath(); g.moveTo(200 - w, y); g.quadraticCurveTo(200 - 15, 168 + D * 1.36, 200, 168 + D * 1.36); g.quadraticCurveTo(200 + 15, 168 + D * 1.36, 200 + w, y); g.closePath(); fill('#4f86cc'); seg(200 - w, y, 200 + w, y, LAMP, 1, 1.5); }
      const t = (now * 0.8) % 1, y1 = 168 + D * 0.24, y = lerp(72, y1, Math.min(1, (t / 0.72) ** 2)); const drop = (x, y, r) => { haze(x, y, r * 4, 0.5, BLUE); g.beginPath(); g.moveTo(x, y - r * 1.9); g.quadraticCurveTo(x + r * 1.1, y - r * 0.4, x + r, y + r * 0.2); g.arc(x, y + r * 0.2, r, 0, Math.PI); g.quadraticCurveTo(x - r * 1.1, y - r * 0.4, x, y - r * 1.9); g.closePath(); fill('#a9cdf8'); ink(LAMP, 1, 1.2); };
      if (t < 0.72) drop(200, y, 7); else for (let n = 0; n < 8; n++) { const u = (t - 0.72) / 0.28, a = -Math.PI * (0.1 + n * 0.114); ell(200 + Math.cos(a) * 34 * u, y1 + Math.sin(a) * 32 * u + 24 * u * u, 2.6, 2.6); fill(`rgba(${LAMP},${1 - u})`); } drop(200, 70, 2 + 4 * t);
    },
    // 河从整座石山里穿过去
    mount: ({ s, now, half }) => {
      sky(); hills(232, L, R, 0.8); ground(232); const k = ramp(s, 0.2, 5);
      const top = [[L, 104], [-120, 92], [-30, 88], [40, 84], [74, 58], [108, 66], [146, 22], [178, 40], [206, 18], [244, 60], [270, 52], [300, 104], [330, 134], [346, 176], [352, 200], [362, 232]]; path([...top, [L, 232]]); g.closePath(); fill(ROCK); g.save(); g.clip(); for (let n = 0; n < 60; n++) { const x = -110 + ((n * 71) % 500), y = 40 + ((n * 47) % 190); seg(x, y, x - 8, y + 22, PALE, 0.32, 0.9); } for (const l of [[[108, 66], [96, 130], [120, 232]], [[178, 40], [190, 92], [164, 232]], [[244, 60], [226, 100], [262, 232]]]) { path(l); ink(PALE, 0.4, 1.1); } g.restore(); path(top); ink(LAMP, 1, 1.8);
      const N = Math.max(2, Math.floor(60 * k)), mid = Array.from({ length: N + 1 }, (_, n) => along(n / 60)); path(mid); ink('8,14,34', 1, 25); path(mid); ink('63,111,180', 1, 19); for (const e of [-1, 0, 1]) { path(mid.map(([x, y], n) => [x, y + e * 5.6 + Math.sin(n * 0.8 - now * 7 + e) * 1.4])); ink(LAMP, e ? 0.7 : 0.45, 1.5); }
      path([[L, 86], [-10, 85], [38, 85], [34, 104], [-20, 112], [L, 118]]); g.closePath(); fill('#3f6fb4'); seg(L, 86, 38, 85, LAMP, 1, 1.5); for (let n = 0; n < 12; n++) { const x = L + ((n * 43 + now * 30) % 440); seg(x, 91 + (n % 3) * 5, x + 18, 91 + (n % 3) * 5, LAMP, 0.6, 1.2); } // 左边高处的湖
      const [hx, hy] = mid.at(-1); haze(hx, hy, 34, 0.6 * (1 - ramp(s, 4.8, 5.6)), LAMP); for (let n = 0; n < 14; n++) { const [x, y] = along(((now * 0.42 + n / 14) % 1) * k); ell(x, y + ((n % 3) - 1) * 5, 5, 1.6); fill('rgba(255,255,255,0.8)'); }
      const out = ramp(s, 4.7, 6.4); if (out > 0) { g.beginPath(); g.moveTo(350, 180); g.bezierCurveTo(384, 182, 398, 200, 400, 246); g.lineTo(362, 246); g.bezierCurveTo(364, 214, 358, 202, 340, 198); g.closePath(); g.globalAlpha = out; fill('#3f6fb4'); g.globalAlpha = 1; for (let n = 0; n < 5; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([lerp(348, 396 - n * 8, Math.sqrt(u)), lerp(182 + n * 3.6, 246, u * u) + Math.sin(u * 9 - now * 7 + n)]); path(pts); ink(LAMP, 0.85 * out, 1.4); } g.beginPath(); g.moveTo(352, 238); g.quadraticCurveTo(460, 230, R, 236); g.lineTo(R, 264); g.quadraticCurveTo(440, 266, 340, 254); g.closePath(); g.globalAlpha = out; fill('#3f6fb4'); ink(LAMP, 1, 1.2); g.globalAlpha = 1; for (let n = 0; n < 9; n++) { const x = 360 + ((n * 53 + now * 46) % 440); seg(x, 244 + (n % 3) * 5, x + 20, 244 + (n % 3) * 5, LAMP, 0.7 * out, 1.1); } for (let n = 0; n < 6; n++) { const t = (now * 1.1 + n / 6) % 1; ell(384 + Math.cos(n) * 18 * t, 238 - 14 * Math.sin(Math.PI * t), 2.6, 2.6); fill(`rgba(${LAMP},${out * (1 - t)})`); } } tufts(266, 296, half);
    },
    // 陶罐切开来看：罐壁没有缝，热还是进去了
    pot: ({ s, now, half }) => {
      sky(); hills(222, L, R, 0.7); ground(222); tufts(250, 296, half); sides(230); const k = ramp(s, 1, 6), X = 200, mix = (a, b, u) => Math.round(lerp(a, b, u));
      ell(X, 264, 88, 9); fill('rgba(4,8,20,0.55)'); haze(X, 246, 120, 0.4 * k + 0.2, HOT);
      const out = (e) => { g.beginPath(); g.moveTo(X - 66 + e, 84); g.lineTo(X - 60 + e, 96); g.bezierCurveTo(X - 98 + e, 112, X - 98 + e, 214 - e, X, 216 - e); g.bezierCurveTo(X + 98 - e, 214 - e, X + 98 - e, 112, X + 60 - e, 96); g.lineTo(X + 66 - e, 84); g.closePath(); }; // 圆底的陶釜
      out(0); fill('#7a5644'); ink(CLAY, 1, 2); g.save(); out(0); g.clip(); for (let n = 0; n < 150; n++) { ell(X - 98 + ((n * 37) % 196), 84 + ((n * 59) % 134), 0.9, 0.7); fill('rgba(50,30,26,0.7)'); } g.restore(); out(13); fill('#0f1932'); ink(CLAY, 0.8, 1.2);
      g.save(); out(13); g.clip(); const q = g.createLinearGradient(0, 210, 0, 110); q.addColorStop(0, `rgb(${mix(47, 214, k)},${mix(84, 150, k)},${mix(136, 88, k)})`); q.addColorStop(1, `rgb(${mix(47, 120, k * k)},${mix(84, 110, k * k)},${mix(136, 110, k * k)})`); g.fillStyle = q; g.fillRect(X - 100, 118, 200, 110); const pts = []; for (let x = X - 90; x <= X + 90; x += 5) pts.push([x, 118 + Math.sin(x * 0.2 + now * 4) * 2.4 * k]); path(pts); ink(LAMP, 1, 1.5);
      for (const [x, y, t, o] of GRAINS) { const r = 1 + 0.25 * k; ell(x, y - k * 34 * Math.abs(Math.sin(now * (0.7 + o) + t)), 3.4 * r, 2 * r, t); fill(`rgb(${STRAW})`); } for (let n = 0; n < 16; n++) { const t = (now * (0.5 + (n % 3) * 0.14) + n * 0.37) % 1; ell(X - 58 + n * 7.6, 200 - t * 80, 1 + 3.2 * t, 1 + 3.2 * t); ink(LAMP, k * (1 - t * 0.5), 1.2); } g.restore();
      // 热：没有形体的金光，从火里往上，穿过罐壁
      for (let n = 0; n < 15; n++) { const t = (now * 0.24 + n * 0.381) % 1, u1 = ramp(s, 0.6, 4), y = lerp(236, 236 - 104 * u1, t), a = Math.sin(Math.PI * t) * u1; haze(X - 58 + ((n * 47) % 116) + Math.sin(now * 1.6 + n) * 4, y, 26, 0.75 * a, HOT, 0.75); }
      for (let n = 0; n < 9; n++) haze(X - 64 + n * 16, 210 - Math.abs(n - 4) ** 2 * 1.3, 20, 0.6 * k, WARM);
      haze(X, 176, 74, 0.55 * k, HOT);
      g.beginPath(); g.moveTo(X - 74, 84); g.lineTo(X - 66, 75); g.quadraticCurveTo(X, 66, X + 66, 75); g.lineTo(X + 74, 84); g.closePath(); fill('#8a6450'); ink(CLAY, 1, 2); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([X + e * (72 + n * 8 + u * 12) + Math.sin(u * 6 - now * 2 + n) * 4, 80 - u * 44]); path(pts); ink(LAMP, 0.55 * ramp(s, 4.4, 6.4), 1.7); }
      for (const [x, r] of [[X - 72, 13], [X + 72, 13]]) shape([[x - r, 262], [x - r * 0.9, 222], [x + r * 0.5, 212], [x + r, 262]], ROCK, PALE, 1, 1.4); for (const [x, h] of [[-36, 24], [-14, 34], [12, 36], [36, 26]]) fire(X + x, 258, h * (0.45 + 0.55 * ramp(s, 0, 1.5)), now + x); for (const e of [-1, 1]) seg(X - e * 44, 262, X + e * 44, 254, CLAY, 1, 6);
    },
    // 有人抡石锤砸山，有人坐着木排顺水过去
    raft: ({ s, now, half }) => {
      sky(); moon(336, 34, 1); hills(206, L, R, 0.9); calm(206, now, half, 4); const go = ramp(s, 0.6, 7), X = lerp(20, 356, go);
      const M = [[96, 206], [102, 160], [122, 138], [130, 96], [160, 104], [178, 58], [210, 74], [232, 48], [262, 98], [284, 104], [296, 150], [312, 206]]; path([...M, [284, 206], [282, 186], [262, 170], [204, 164], [146, 170], [124, 188], [122, 206]]); g.closePath(); fill(ROCK); ink(LAMP, 1, 1.8);
      path([[122, 206], [124, 188], [146, 170], [204, 164], [262, 170], [282, 186], [284, 206]]); g.closePath(); fill('#0a1226'); hatch([[140, 118, 30], [176, 84, 34], [200, 96, 36], [232, 76, 34], [260, 118, 30], [162, 130, 26], [226, 128, 26], [284, 130, 32], [118, 160, 24], [192, 138, 20]], 0.45);
      for (let n = 0; n < 12; n++) { const x = 90 + ((n * 37 + now * 40) % 240); seg(x, 211 + (n % 4) * 5, x + 20, 211 + (n % 4) * 5, LAMP, 0.6, 1.2); }
      shape([[L, 206], [L, 176], [20, 172], [70, 168], [98, 172], [100, 206]], ROCK2, PALE, 0.95, 1.4); const hit = Math.max(0, Math.sin(now * 3.6)), broke = s > 4.6; haze(66, 154, 34, 0.55, HOT); light(66, 156, 7, HOT, 1); // 左岸石台上，橙色的人
      const head = (x, y, t) => at(x, y, t, () => { shape([[-11, -17], [2, -21], [13, -14], [14, 4], [10, 17], [-3, 20], [-12, 12]], '#4a5b8c', LAMP, 1, 1.6); seg(-3, -20, -8, 2, PALE, 0.6, 1); for (const e of [-4, 0, 4]) seg(-12, e, 14, e - 1, STRAW, 1, 1.7); }); if (!broke) { const t = lerp(-1.5, 0.05, hit); seg(66, 150, 66 + Math.cos(t) * 44, 150 + Math.sin(t) * 44, CLAY, 1, 5.4); head(66 + Math.cos(t) * 44, 150 + Math.sin(t) * 44, t); if (hit > 0.85) for (let n = 0; n < 5; n++) seg(112 - n * 2, 142 + n * 4, 104 - n * 4, 132 + n * 8, WARM, 1, 1.5); } else { seg(66, 150, 84, 138, CLAY, 1, 4.6); seg(74, 168, 92, 163, CLAY, 1, 4.6); head(36, 156, 1.2); }
      const y = 214 + Math.sin(now * 1.6) * 1.4; raft(X, y, 1.1, Math.sin(now * 1.3) * 0.03); for (let n = 0; n < 4; n++) seg(X - 44 - n * 13, y + 5 + n * 1.4, X - 56 - n * 16, y + 5 + n * 1.4, LAMP, 0.7 - n * 0.14, 1.3); sage(X, y - 15, 7.4, now);
    },
    // 不说话，只做给大家看；庄稼自己长起来
    field: ({ s, now, p, half, B }) => {
      const grow = p.next, t = B.p.next ? 99 : s; sky(1 - 0.3 * grow); dawn(0.65 * grow); if (grow > 0.02) sun(326, lerp(190, 52, grow), 14, grow); hills(154, L, R, 1); g.fillStyle = '#2b2734'; g.fillRect(L, 154, R - L, 500); seg(L, 154, R, 154, PALE, 0.8, 1.2);
      ROWS.forEach(([y, z, d], r) => { seg(L, y + 10, R, y + 10, CLAY, 0.6, 2 * z); for (let n = 0; n < 12; n++) { const x = L + ((n * 113 + r * 40) % (R - L)); ell(x, y + 3, 5, 2); ink(CLAY, 0.35, 0.9); }
        const start = d ? 2.6 + d * 1.2 : 0.4, u = ramp(t, start, start + 4.2), x1 = lerp(24, 392, u), gap = 30 * z; for (let x = 200 - Math.ceil(620 / gap) * gap; x < R; x += gap) { const near = x > 10 && x < 400; if (near ? x > x1 - 4 : Math.abs(x - 200) > half + 30) continue; rice(x, y + 6, z * lerp(19, r === 2 ? 58 : 46, grow), grow, now); }
        const rest = ramp(p.next, 0, 0.5); if (!d) { sage(lerp(Math.min(x1, 384), 372, rest), y - 10, 7.4, now); if (u < 0.99 && rest < 0.1) for (let n = 0; n < 6; n++) { const v = (now * 1.1 + n / 6) % 1; ell(x1 - 6 - v * (12 + n * 3), y - 10 + v * v * 16, 1.8, 1.3); fill(`rgba(${STRAW},1)`); } } else { gaze(x1, y - 5, 0.9, 40, 0.5 * (1 - u) * ramp(t, 0.5, 1.5)); man(Math.min(x1, 380 - r * 14), y - 5, 7.4 * z, 1 - rest); } });
    },
    // 一坡的人各自推石头，只有一个人顺着水走
    slope: ({ s, now, half }) => {
      sky(); hills(120, L, R, 0.8); const Y = (x) => 178 - (x - 200) * 0.13; path([[L, Y(L)], [R, Y(R)], [R, 400], [L, 400]]); g.closePath(); fill(ROCK2); seg(L, Y(L), R, Y(R), LAMP, 0.95, 1.6); for (let n = 0; n < 50; n++) { const x = L + n * 25; seg(x, Y(x) + 8 + (n % 3) * 6, x - 6, Y(x) + 24 + (n % 3) * 6, PALE, 0.28, 0.9); }
      for (const [x, d] of PUSH) { if (Math.abs(x - 200) > half + 60) continue; const t0 = 2.6 + d * 0.9, w = s < t0 + 1 ? 0 : 2, u = ramp(s, 0.1, t0) * (1 - 1.1 * ramp(s, t0 + 0.4, t0 + 2.2)), r = 13 + ((x * x) % 9), X = x + u * 48 - 20; boulder(X + 14, Y(X + 14) - r + 2, r, X * 0.09); haze(X - 12, Y(X - 12) - 9, 26, 0.5, HOT); light(X - 12, Y(X - 12) - 9, 6, HOT, 1); if (w < 1.4) for (const e of [-3, 2]) seg(X - 21, Y(X - 21) - 9 + e, X - 29, Y(X - 29) - 9 + e, HOT, 0.7, 1.4); }
      path([[L, 232], [R, 226], [R, 500], [L, 500]]); g.closePath(); fill('#2b5290'); seg(L, 232, R, 226, LAMP, 1, 1.5); for (let n = 0; n < 40; n++) { const x = L + ((n * 67 + now * 30) % (R - L)); if (Math.abs(x - 200) < half + 40) seg(x, 238 + (n % 7) * 8, x + 24, 238 + (n % 7) * 8, LAMP, 0.45, 1.1); }
      const X = lerp(10, 232, ramp(s, 0.2, 7.4)), y = 250 + Math.sin(now * 1.5) * 1.4; raft(X, y, 1.15, Math.sin(now * 1.2) * 0.03); sage(X, y - 16, 8, now); for (let n = 0; n < 4; n++) seg(X - 48 - n * 13, y + 5 + n, X - 62 - n * 16, y + 5 + n, LAMP, 0.8 - n * 0.16, 1.4);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
