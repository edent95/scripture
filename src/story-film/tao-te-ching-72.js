// 《道德经》第 72 章的画面：高台上的人用威势吓百姓，百姓站住不退了，高台裂开歪倒；高墙从两边挤过来，挤歪了人家；压在谷子上的大石头和石头推开后又站直的谷子；从一盆水里看清自己、再放下竹帘的圣人；空着的高位子和火堆旁边的一碗热饭；不要左边的座位和旗鼓，走到右边的水、饭、灯那里。没有情节，只画经文说的关系。
// 和前面各章同一套说法：照着道做事的人 = 金光点，百姓 = 蓝白光点；王 = 紫光，在高台的伞盖下（第 17、23、25、26、30 章）；拿兵器的 = 红光点（第 30 章）；虚线 = 不要了的、已经没有的（第 14、15 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）。
// 这一章自己的说法：威势 = 从高台上推过来的一圈圈红光。第 72 到 77 章共用的布景在 way(K)（第 30 章的 taoProps 加第 48 章的 props）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, HOT, KING, LEAF, RED, STRAW, WARM, taoProps } from './tao-te-ching-30.js';
import { props } from './tao-te-ching-48.js';

/** 散开的一群人：[x, y, 0..1]，彼此至少隔 gap，远的在前 */
export const folk = (seed, n, x0, x1, y0, y1, gap = 17) => { const q = seeded(seed), out = []; for (let k = 0; k < n * 60 && out.length < n; k++) { const x = lerp(x0, x1, q()), y = lerp(y0, y1, q()); if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.3) > gap)) out.push([x, y, q()]); } return out.sort((a, b) => a[1] - b[1]); };
export const START0 = (beats) => Object.fromEntries(beats.map((b) => [b.set, { next: 0 }]));

export const way = (K0) => {
  const A = props(K0), P = taoProps(K0), { g, at, ell, fill, ink, path, seg, shape, box, shade, haze } = P;
  /** 立着的大鼓：架子和鼓身，鼓面朝左右。hit 0..1 鼓面在震 */
  const drum = (x, y, z, hit = 0) => at(x, y, 0, () => { g.scale(z, z); shade(0, 2, 30, 5); for (const e of [-1, 1]) { seg(e * 24, 0, e * 17, -30, CLAY, 1, 3.4); seg(e * 30, 1, e * 16, 1, CLAY, 1, 3); } g.beginPath(); g.moveTo(-21, -60); g.quadraticCurveTo(0, -72, 21, -60); g.lineTo(21, -22); g.quadraticCurveTo(0, -10, -21, -22); g.closePath(); fill('#7a3240'); ink(RED, 1, 1.6); for (const e of [-1, 1]) { ell(e * 21, -41, 5 + hit * 2, 19.5); fill('#d8c49a'); ink(CLAY, 1, 1.4); } for (let n = 0; n < 6; n++) { ell(-13 + n * 5.2, -62 - Math.sin((n + 0.4) * 0.55) * 3.4, 1.2, 1.2); fill(`rgb(${GOLD})`); ell(-13 + n * 5.2, -19 + Math.sin((n + 0.4) * 0.55) * 3.2, 1.2, 1.2); fill(`rgb(${GOLD})`); } });
  /** 夯土墙，一层一层：左边或右边整片是墙，边在 x */
  const wall = (x, y0, y1, dir) => { const far = dir < 0 ? L : R; shape([[far, y0], [x, y0], [x - dir * -7, y1], [far, y1]], '#3a3345', CLAY, 1, 1.8); for (let y = y0 + 23; y < y1 - 6; y += 23) { seg(far, y, x + dir * -1, y, CLAY, 0.4, 1.1); for (let n = 0; n < 18; n++) { ell(x + dir * (14 + n * 33), y - 11, 2.2, 1.8); fill('rgba(8,10,24,0.6)'); } } };
  /** 青铜水盆：古人照自己的「鉴」。盆口中心 (x, y)；水面 fn 在里面画 */
  const basin = (x, y, z, fn = () => {}) => at(x, y, 0, () => { g.scale(z, z); shade(0, 48, 48, 6); shape([[-22, 30], [-28, 46], [28, 46], [22, 30]], '#2c5a50', BRONZE, 1, 1.4); g.beginPath(); g.moveTo(-58, 0); g.bezierCurveTo(-54, 26, -34, 36, 0, 36); g.bezierCurveTo(34, 36, 54, 26, 58, 0); g.closePath(); fill('#356a5e'); ink(BRONZE, 1, 1.7); for (let n = -6; n <= 6; n++) { const cx = n * 7.4, cy = 22 - n * n * 0.18; path([[cx - 3, cy], [cx, cy - 4], [cx + 3, cy], [cx, cy + 4]]); g.closePath(); ink(BRONZE, 0.8, 1); } for (const e of [-1, 1]) { ell(e * 61, 9, 5, 8); ink(BRONZE, 1, 2.6); } ell(0, 0, 58, 17); fill('#173a63'); g.save(); ell(0, 0, 56, 15.5); g.clip(); fn(); g.restore(); ell(0, 0, 58, 17); ink('224,244,226', 1, 2); });
  /** 一碗热饭 */
  const meal = (x, y, z, now) => { bowl(x, y, z, 1, 1); A.steam(x, y - 16 * z, 16 * z, now, 0.55); };
  /** 席子，斜着看 */
  const mat = (x, y, z = 1, c = PALE, f = '#3a3f63') => at(x, y, 0, () => { g.scale(z, z); shape([[-25, -8], [25, -8], [33, 9], [-33, 9]], f, c, 0.95, 1.3); for (let n = -2; n <= 2; n++) seg(n * 10, -7, n * 13, 8, c, 0.4, 0.8); });
  /** 光 r、c 走过来的人，后面留一点脚印 */
  const tread = (x0, y0, x1, y1, k) => { const d = Math.hypot(x1 - x0, y1 - y0), r = Math.atan2(y1 - y0, x1 - x0); for (let v = 8, m = 0; v < d * k - 9; v += 11, m++) { const u = v / d; P.foot(lerp(x0, x1, u), lerp(y0, y1, u) + 5 + (m % 2 ? 3 : -2), 0.62, r, 0.9); } };
  /** 夯土高台，上面四根柱子撑一片木顶（当时的亭子）。台顶在 y-54 */
  const terrace = (x, y, z = 1, now = 0, roof = 1) => P.terrace(x, y, z, now, roof);
  /** 一碗饭，粗陶碗 */
  const bowl = (x, y, z, a = 1, full = 0) => P.fade(a, () => at(x, y, 0, () => { g.scale(z, z); if (full) { ell(0, -9, 10, 6 * full, 0, Math.PI, TAU); fill('#f1e9d6'); } g.beginPath(); g.moveTo(-13, -9); g.quadraticCurveTo(-10, 0, -5, 0); g.lineTo(5, 0); g.quadraticCurveTo(10, 0, 13, -9); g.closePath(); fill('#6b4a34'); ink(CLAY, 1, 1.5); seg(-11.5, -5.6, 11.5, -5.6, CLAY, 0.6, 1); }));
  /** 矮案：当时的人坐在席子上，案子只到膝盖高。面在 y */
  const desk = (x, y, w, h = 20) => { shade(x, y + h + 2, w / 2 + 8, 6); box(x - w / 2, y, w, 7, '#6b4450', RED, 1, 1.5); for (const e of [-1, 1]) shape([[x + e * (w / 2 - 8), y + 7], [x + e * (w / 2 - 20), y + 7], [x + e * (w / 2 - 16), y + h], [x + e * (w / 2 - 5), y + h]], '#54344a', RED, 1, 1.2); };
  return { ...A, ...P, terrace, bowl, desk, urn: A.pot, drum, wall, basin, meal, mat, tread };
};

export const BEATS = [
  { at: '不再害怕（统治者的）威势', set: 'awe', dur: 7.5, p: {} },
  { at: '更大的可怕的事', set: 'awe', dur: 7.5, p: { next: 1 } },
  { at: '不要逼得百姓住不安稳', set: 'cramp', dur: 7, p: {} },
  { at: '不要压得百姓活不下去', set: 'press', dur: 6.5, p: {} },
  { at: '正因为不压迫', set: 'press', dur: 8, p: { next: 1 } },
  { at: '圣人了解自己', set: 'mirror', dur: 8, p: {} },
  { at: '爱惜自己，却不抬高自己', set: 'seat', dur: 7.5, p: {} },
  { at: '所以舍弃那个', set: 'choose', dur: 7.5, p: {} },
];
const START = START0(BEATS);
const CROWD = folk(7201, 34, -10, 196, 196, 274, 19), FAR = folk(7207, 26, -400, -30, 196, 274, 26);
const HOMES = [[96, 206, 0.86], [146, 200, 0.8], [200, 204, 0.9], [254, 200, 0.8], [306, 206, 0.86]];
const STALKS = (() => { const q = seeded(7211), out = []; for (let r = 0; r < 3; r++) for (let n = -22; n < 30; n++) out.push([200 + (n - 2) * 15 + q() * 6, 206 + r * 14 + q() * 4, 50 + q() * 16, q()]); return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K0) => {
  const K = way(K0);
  const { g, at, ell, fill, ink, light, path, ring, seg, sky, haze, dashed, fade, man, shape, box, shade, mix, house, sides, gaze, soldier, banner, terrace, king, campfire, field, sack, lamp, millet, drum, wall, basin, meal, mat, sage, tread, desk } = K;
  return {
    // 威势一圈圈推过来：大家先往后缩，后来站住了；next：一齐往前涌，高台歪倒
    awe({ s, now, B, half }) {
      const k = B.p.next, t = k ? s : 0, a = k ? 99 : s, up = ramp(t, 0.6, 5), fall = ramp(t, 2, 5.4), cring = ramp(a, 0.3, 1.8) * (1 - ramp(a, 3, 5.4)); field(178, half); sides(190, 1.1);
      haze(150, 262, 260, 0.5 * up, LAMP, 1.4); haze(300, 200, 190, 0.6 * fall, RED, 1.2);
      const X = 288, Y = 224, tilt = 0.2 * fall, beat = Math.max(0, Math.sin(now * 6)) * (1 - up), jit = Math.sin(now * 23) * 1.2 * fall * (1 - ramp(t, 5.2, 6.6));
      for (const [bx, h, d] of [[368, 120, 0.8], [394, 108, 1.1], [452, 116, 0.9], [520, 110, 1.2]]) at(bx, 226, 1.35 * ramp(t, 2 + d, 3.6 + d), () => banner(0, 0, h, now));
      shade(X, 226, 84, 9);
      at(X + jit, Y, tilt, () => { terrace(0, 0, 1.12, now, 0); if (fall > 0.05) for (const c of [[[-30, -62], [-22, -44], [-34, -30], [-20, -14], [-28, 0]], [[-22, -44], [-4, -36], [4, -20]], [[26, -62], [18, -48], [30, -34], [22, -20]]]) { path(c.slice(0, Math.max(2, Math.ceil(c.length * fall)))); ink('8,8,20', 1, 4); path(c.slice(0, Math.max(2, Math.ceil(c.length * fall)))); ink(RED, 0.9, 1.1); }
        at(20 * fall, 30 * fall * fall, 0.95 * fall, () => { g.save(); g.beginPath(); g.rect(-90, -170, 180, 109); g.clip(); terrace(0, 0, 1.12, now, 1); g.restore(); }); });
      at(250, 246, -1.3 * fall, () => drum(0, 0, 0.72, beat)); king(lerp(X, 238, fall) + jit, lerp(150, 208, fall * fall), 9);
      // 威势
      for (let n = 0; n < 4; n++) { const u = (now * 0.24 + n / 4) % 1, w = (1 - 0.35 * ramp(a, 4, 6)) * (1 - ramp(t, 0, 1.4)) * Math.sin(Math.PI * u); g.beginPath(); g.arc(X, 150, 26 + u * 250, Math.PI * 0.7, Math.PI * 1.04); ink(RED, 0.95 * w, 3 - u * 1.4); }
      for (const [x, y, o] of [...FAR, ...CROWD]) { if (Math.abs(x - 200) > half + 20) continue; const near = cl((x + 20) / 210), px = x - cring * (18 + 26 * near) + ramp(a, 4.2, 6.8) * 22 + up * (12 + 40 * (1 - near) + o * 20), py = y + Math.abs(Math.sin(now * 5 + o * 9)) * -3 * up; if (up > 0.03) gaze(px, py, Math.atan2(190 - py, X - px), 40, 0.5 * up); man(px, py, 5.4 - 1.5 * cring + 0.9 * up); }
    },
    // 两边的高墙越挤越近
    cramp({ s, now, half }) {
      field(172, half); const k = ramp(s, 0.6, 5), l = lerp(40, 112, k), r = lerp(360, 288, k), push = Math.sin(now * 7) * 0.8 * k * (1 - ramp(s, 5, 6.6));
      HOMES.forEach(([x, y, z], n) => { const X = lerp(x, 200 + (x - 200) * 0.56, k), rot = k * [0.2, -0.16, 0.1, 0.17, -0.2][n]; at(X + push, y - k * [0, 22, 0, 20, 0][n], rot, () => house(0, 0, z, 1 - 0.55 * k)); });
      wall(l, 104, 244, -1); wall(r, 104, 244, 1); for (const [x, e] of [[l - 34, -1], [l - 84, -1], [r + 20, 1], [r + 70, 1]]) banner(x, 106, 58, now, '#54407e', KING); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const u = (now * 0.4 + n / 4) % 1, x = e < 0 ? l + 6 + u * 14 : r - 6 - u * 14; seg(x, 130 + n * 26, x, 140 + n * 26, HOT, 0.8 * Math.sin(Math.PI * u) * (1 - 0.4 * k), 1.8); }
      HOMES.forEach(([x, y], n) => { for (const d of [0, 1]) { const b = 1.2 + n * 0.25 + d * 0.7, o = ramp(s, b, b + 2.4), X0 = lerp(x, 200 + (x - 200) * 0.56, k), X = lerp(X0, 200 + (n - 2) * 27 + d * 13, o), Y = lerp(y - 6, 246 + ((n * 2 + d) % 3) * 11, o); man(X, Y, 5, ramp(s, b, b + 0.5)); } });
    },
    // 大石头压在谷子上；next：把石头推开，谷子站直，人走过来
    press({ s, now, B, half }) {
      const k = B.p.next, down = k ? 1 : ramp(s, 0.5, 3.6), off = k ? ramp(s, 1.4, 4.8) : 0, w = down * (1 - off); field(184, half);
      for (const [x, z] of [[-300, 1], [-150, 0.9], [36, 0.62], [92, 0.56], [330, 0.6], [560, 1], [690, 0.9]]) house(x, 190, z, k ? 0.25 + 0.75 * ramp(s, 4.4, 6.6) : 1 - 0.75 * down);
      const sx = lerp(200, 418, off), sy = lerp(lerp(66, 218, down * down), 236, off);
      for (const [x, y, h, o] of STALKS) { if (Math.abs(x - 200) > half + 16) continue; const under = Math.abs(x - 200) < 118 ? w : 0, back = cl(1 - under), e = x < 200 ? -1 : 1, H = lerp(h, 15 + o * 7, under); millet(x + e * under * 5, y, H, lerp(0.9, 0.5, under), now, e * under * 26); }
      shade(sx, 246, 120, 7);
      at(sx, sy, 0, () => { shape([[-118, -6], [-108, -38], [-60, -47], [40, -45], [104, -36], [120, -4], [96, 12], [-92, 13]], '#3b3f5c', PALE, 1, 1.9); for (const [a, b, c, d] of [[-96, -30, -52, -38], [-30, -40, 22, -36], [50, -36, 92, -28], [-104, -8, -40, 2], [-8, -20, 46, -12], [60, -8, 104, -2], [-70, -20, -30, -16]]) seg(a, b, c, d, PALE, 0.4, 1); for (const [x, y] of [[-52, -44], [-26, -46], [0, -46], [26, -45], [-38, -66], [-12, -68], [14, -66], [-12, -90]]) sack(x, y, 0.9); banner(62, -40, 66, now, '#54407e', KING); });
      if (k) { const kx = lerp(84, 268, ramp(s, 0, 1.4)) - 0 + off * 30; king(lerp(kx, 222, ramp(s, 4.8, 6)), 252, 8); }
      [[60, 262], [92, 250], [128, 268], [160, 256], [330, 258], [300, 270], [196, 274], [358, 246]].forEach(([x, y], n) => { const go = k ? ramp(s, 4.4 + n * 0.1, 7 + n * 0.1) : 0, away = 1 - go, e = x < 210 ? -1 : 1; man(lerp(x + e * 16 * w, 222 + (x - 222) * 0.62, go), y + (k ? 0 : 0), 5.4, 0.45 + 0.55 * (1 - w * away)); });
    },
    // 从一盆水里看清自己，再把竹帘放下来
    mirror({ s, now }) {
      sky(); const lookIn = ramp(s, 0.4, 2.8), drop = ramp(s, 3.8, 6.6), tx = 116;
      // 屋里：地、墙、开着的一面
      g.fillStyle = '#1a2040'; g.fillRect(L, -400, 648, 632); g.fillStyle = '#181d3a'; g.fillRect(386, -400, 500, 632); g.fillRect(226, -400, 162, 458); g.fillStyle = '#232a4c'; g.fillRect(L, 228, R - L, 400); seg(L, 228, 228, 228, PALE, 0.7, 1.3); seg(386, 228, R, 228, PALE, 0.7, 1.3);
      g.save(); g.beginPath(); g.rect(228, 66, 158, 162); g.clip(); K.hills(206, L, R, 0.9); K.ground(206); house(256, 214, 0.5); house(362, 216, 0.56); [[252, 216], [282, 208], [314, 218], [346, 210], [370, 222], [298, 224]].forEach(([x, y], n) => { gaze(x, y, Math.PI, 34, 0.7 * (1 - drop)); man(x + Math.sin(now * 0.9 + n * 2) * 3, y, 4.8); });
      const by = 66 + 158 * drop; if (drop > 0.01) { g.fillStyle = '#6d5a34'; g.fillRect(228, 66, 158, by - 66); for (let y = 70; y < by; y += 5) seg(228, y, 386, y, '196,164,104', 0.75, 1.4); for (const x of [252, 307, 362]) seg(x, 66, x, by, '110,60,44', 1, 2); seg(228, by, 386, by, WARM, 1, 3); } g.restore();
      for (const x of [228, 386]) box(x - 5, 60, 10, 170, '#4b3831', CLAY, 1, 1.3); box(218, 54, 178, 11, '#4b3831', CLAY, 1, 1.4); if (drop < 0.97) { ell(307, 70, 76, 6 * (1 - drop)); fill('#6d5a34'); ink('196,164,104', 1 - drop, 1.2); }
      haze(tx, 160, 150, 0.35 + 0.15 * lookIn, GOLD, 1); const y = lerp(118, 144, lookIn); basin(tx, 184, 1.12, () => { for (let n = 0; n < 4; n++) { ell(0, 2, 12 + n * 13 + Math.sin(now * 1.2 + n) * 2, 3.4 + n * 3.6); ink(LAMP, 0.4 - n * 0.07, 1); } haze(0, 3, 44, 0.9 * lookIn, GOLD); at(0, 3, 0, () => { ell(0, 0, 9.5 * lookIn + Math.sin(now * 2) * 0.4, 6 * lookIn + 0.2); fill(`rgba(${WARM},${0.95 * lookIn})`); }); });
      gaze(tx, y, Math.PI / 2, 42, 0.9 * lookIn, GOLD, 0.5); sage(tx, y, 9.5, now);
    },
    // 高位子空着，他坐到火堆旁边
    seat({ s, now, half }) {
      field(180, half); sides(192, 1.1); const go = ramp(s, 0.9, 4), eat = ramp(s, 4.2, 5.6); terrace(298, 224, 1.05, now, 1); mat(298, 164, 0.62, KING, '#5a4684'); dashed(() => { path([[222, 226], [240, 206], [254, 188], [270, 168], [292, 158]]); ink(GOLD, 0.7 * (1 - 0.4 * go), 1.6); }, [4, 6]);
      const F = [118, 238]; haze(F[0], F[1], 120, 0.45, HOT, 1.3); for (const [x, y] of [[60, 236], [80, 262], [124, 270], [44, 256]]) { mat(x, y + 5, 0.66, STRAW, '#5a4a34'); man(x, y, 5.4); } campfire(F[0], F[1], 30, now);
      mat(170, 256, 0.62, GOLD, '#5c4c34'); const x = lerp(226, 170, go), y = lerp(230, 248, go); tread(226, 230, 170, 248, go); if (eat > 0.01) fade(eat, () => meal(192, 256, 0.8, now)); meal(98, 272, 0.62, now); sage(x, y, 8, now); if (go > 0.9) gaze(x, y, Math.PI - 0.15, 34, 0.7, GOLD);
    },
    // 左：高座、大旗、鼓；右：水、饭、灯。他走到右边，左边只剩虚线
    choose({ s, now, half }) {
      field(176, half); sides(188, 1); const go = ramp(s, 0.8, 4), out = ramp(s, 2.6, 5.4);
      fade(1 - out, () => { shade(82, 240, 74, 7); banner(30, 238, 128, now); terrace(88, 238, 0.86, now, 0); mat(88, 190, 0.6, KING, '#5a4684'); drum(154, 246, 0.8, 0); });
      if (out > 0.01) dashed(() => { g.beginPath(); g.moveTo(30, 238); g.lineTo(30, 114); g.lineTo(62, 114); g.lineTo(60, 190); g.lineTo(46, 176); g.lineTo(32, 188); g.moveTo(33, 238); g.lineTo(37, 216.5); g.lineTo(42, 216.5); g.lineTo(46, 191.6); g.lineTo(130, 191.6); g.lineTo(134, 216.5); g.lineTo(139, 216.5); g.lineTo(143, 238); g.moveTo(171, 228); g.lineTo(171, 198); g.quadraticCurveTo(154, 188, 137, 198); g.lineTo(137, 228); g.quadraticCurveTo(154, 238, 171, 228); ink(PALE, 0.75 * out, 1.4); }, [5, 5]);
      haze(296, 206, 130, 0.25 + 0.4 * out, GOLD, 1.2); desk(296, 214, 168); basin(254, 184, 0.62, () => { for (let n = 0; n < 3; n++) { ell(0, 1, 14 + n * 14 + Math.sin(now + n) * 2, 4 + n * 4); ink(LAMP, 0.6, 1.2); } haze(0, 2, 40, 0.8 * out, GOLD); }); meal(310, 215, 1.15, now); lamp(354, 204, 1.1, now, 0.5 + 0.5 * out);
      const x = lerp(186, 296, go), y = 250 + go * 4; tread(186, 250, 290, 254, go); gaze(x, y, lerp(Math.PI, 0, ramp(s, 0.2, 1.4)) - 0.5 * ramp(s, 0.2, 1.4), 44, 0.7, GOLD); sage(x, y, 8.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
