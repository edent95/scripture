// 《道德经》第 81 章（全书最后一章）的画面：前面的桥断了，有人说了实话；说出来又不见了的一篮桃子；帮人把撒了的粮食收回来；话绕着人转，粮袋被挪走；一口挖到水的深井，一排没有水的浅坑；打开的粮仓；越点越多的灯；越打越满的泉水；太阳照着草、树、牛、鸡和人家；断桥修好了，他自己走远了；卷起来的竹简，和一直流到大海的河。没有情节，只画经文说的关系。
// 和第 1 到 54 章同一套说法：看得见的东西 = 蓝白线；道 = 没有边的金光；照着道做事的人 = 金光点，别人 = 蓝白光点；不好的人 = 橙色；话 = 一串珠子（第 17、42 章）；虚线 = 没有的、已经不在的（第 14 章）；书 = 竹简（第 42 章）。
// 这一章自己的说法：第一刻断了的桥，到「做事却不跟人争」那一刻由他修好；最后一刻收全书：第 1 章的金光（道）在河流入海的地方。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK } from './tao-te-ching-42.js';
import { gear } from './tao-te-ching-78.js';

export const BEATS = [
  { at: '真实的话不好听', set: 'truth', dur: 7.5, p: {} },
  { at: '好听的话不真实', set: 'sweet', dur: 8, p: {} },
  { at: '善良的人不巧辩', set: 'spill', dur: 7.5, p: {} },
  { at: '巧辩的人不善良', set: 'spin', dur: 8, p: {} },
  { at: '有真知的人不求博杂', set: 'well', dur: 7.5, p: {} },
  { at: '博杂的人没有真知', set: 'pits', dur: 7.5, p: {} },
  { at: '圣人不积攒', set: 'store', dur: 8, p: {} },
  { at: '尽量为别人做事', set: 'lamps', dur: 8, p: {} },
  { at: '尽量给予别人', set: 'spring', dur: 8, p: {} },
  { at: '给万物好处而不伤害', set: 'dawn', dur: 7.5, p: {} },
  { at: '做事却不跟人争', set: 'mend', dur: 8, p: {} },
  { at: '到这里就说完了', set: 'close', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const { FRESH, CLAY, WARM, HOT, STRAW, LEAF } = INK, WOOD = '#6a4f3e', ROCK = '#26335a', ROCK2 = '#1a2546';
const GRAINS = (() => { const q = seeded(8101); return Array.from({ length: 90 }, () => [128 + (q() + q()) * 62, 244 + q() * 26, q() * TAU, q()]); })();
const PEBBLES = (() => { const q = seeded(8103); return Array.from({ length: 120 }, () => [L + q() * (R - L), 128 + q() * 160, 2 + q() * 4, q() * 3]); })();
const DOORS = [[40, 236, 1], [112, 214, 0.9], [184, 232, 1], [252, 206, 0.86], [318, 226, 0.96], [372, 196, 0.8], [146, 178, 0.66], [60, 176, 0.62], [224, 168, 0.6], [308, 170, 0.6]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, path, seg, sky, dawn, moon } = K;
  const { haze, ground, tufts, man, sage, shape, sides, house, bush, tree, fire, sack, pool, pot, beads, peach, dashed, ox, hen, sun, slips, calm } = gear(K);
  const basket = (x, y, z, full) => at(x, y, 0, () => { g.scale(z, z); ell(0, -30, 30, 8); fill('#2c2318'); ink(STRAW, 1, 1.4); if (full > 0.02) { g.beginPath(); g.moveTo(-28, -30); g.quadraticCurveTo(0, -30 - 34 * full, 28, -30); g.quadraticCurveTo(0, -22, -28, -30); g.closePath(); fill('#e0b665'); ink(WARM, 1, 1.3); } g.beginPath(); g.moveTo(-30, -30); g.quadraticCurveTo(-25, 2, 0, 2); g.quadraticCurveTo(25, 2, 30, -30); g.quadraticCurveTo(0, -14, -30, -30); g.closePath(); fill('#5b482f'); ink(STRAW, 1, 1.6); for (const q of [-15, -8]) { g.beginPath(); g.moveTo(-26, q); g.quadraticCurveTo(0, q + 10, 26, q); ink(STRAW, 0.6, 1); } });
  /** 深沟上的木板桥，桥面 y=166；fix 中间缺的三块补上了几成 */
  const ravine = (fix, now, half) => {
    sky(); hills(140, L, R, 0.9); pool((x) => 244 + Math.sin(x * 0.09 + now * 2.4) * 2, 90, 310, '#3f6fb4', '#122447', 244); for (let n = 0; n < 9; n++) seg(150 + ((n * 37 + now * 26) % 96), 252 + (n % 4) * 9, 166 + ((n * 37 + now * 26) % 96), 252 + (n % 4) * 9, LAMP, 0.7, 1.2);
    for (const e of [-1, 1]) { const X = (v) => 200 + e * v; shape([[X(640), 166], [X(74), 166], [X(68), 190], [X(78), 214], [X(62), 244], [X(66), 420], [X(640), 420]], ROCK2, LAMP, 0.95, 1.7); for (let n = 0; n < 26; n++) seg(X(84 + n * 21), 178 + (n % 4) * 24, X(80 + n * 21), 196 + (n % 4) * 24, PALE, 0.28, 0.9); for (const v of [262, 380, 500]) bush(X(v), 167, 1.1); seg(X(78), 168, X(78), 142, CLAY, 1, 5); }
    tufts(168, 172, half, 0.5); for (let n = 0; n < 11; n++) { const x = 128 + n * 14.4, hole = n > 3 && n < 7, k = hole ? cl(fix * 3 - (n - 4)) : 1; if (hole && k <= 0) continue; const y = 166 - (1 - k) * 40; shape([[x - 6.6, y - 4], [x + 6.6, y - 4], [x + 6.6, y + 4], [x - 6.6, y + 4]], k < 1 ? '#8f6d55' : WOOD, hole ? WARM : CLAY, 1, 1.4); } for (const [a, b] of [[122, 182], [218, 278]]) seg(a, 172, b, 172, CLAY, 1, 3); if (fix > 0.98) seg(180, 172, 220, 172, CLAY, 1, 3);
    if (fix <= 0) { at(181, 172, 1.1, () => shape([[0, -3], [22, -3], [22, 3], [0, 3]], WOOD, CLAY, 1, 1.3)); at(219, 172, 1.9, () => shape([[0, -3], [17, -3], [17, 3], [0, 3]], WOOD, CLAY, 1, 1.3)); at(204, 252 + Math.sin(now * 2) * 1.5, 0.2, () => shape([[-12, -3], [12, -3], [12, 3], [-12, 3]], WOOD, CLAY, 1, 1.3)); }
  };
  /** 剖开来看的地：地面 y=112，深处有水 */
  const earth = (half) => { sky(); hills(112, L, R, 0.9); const q = g.createLinearGradient(0, 112, 0, 290); q.addColorStop(0, '#4a3930'); q.addColorStop(1, '#2a2430'); g.fillStyle = q; g.fillRect(L, 112, R - L, 600); seg(L, 112, R, 112, LEAF, 1, 2); for (const y of [150, 192]) { const pts = []; for (let x = L; x <= R; x += 12) pts.push([x, y + Math.sin(x * 0.03 + y) * 5]); path(pts); ink(CLAY, 0.4, 1.2); } for (const [x, y, r, t] of PEBBLES) { ell(x, y, r, r * 0.7, t); fill('rgba(120,100,96,0.5)'); } const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, 238 + Math.sin(x * 0.025) * 3]); path(pts); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill('rgba(52,100,170,0.75)'); path(pts); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 40; n++) { const x = L + n * 31; if (Math.abs(x - 200) < half + 30) seg(x, 250 + (n % 4) * 10, x + 14, 250 + (n % 4) * 10, LAMP, 0.4, 1); } };
  const pit = (x, w, d) => { if (d < 0.5) return; g.beginPath(); g.moveTo(x - w, 110); g.lineTo(x - w * 0.9, 112 + d * 0.8); g.quadraticCurveTo(x - w * 0.7, 112 + d, x, 112 + d); g.quadraticCurveTo(x + w * 0.7, 112 + d, x + w * 0.9, 112 + d * 0.8); g.lineTo(x + w, 110); g.closePath(); fill('#0b1022'); ink(CLAY, 1, 1.6); };
  const heap = (x, h) => { if (h < 1) return; g.beginPath(); g.moveTo(x - h * 1.5, 112); g.quadraticCurveTo(x - h * 0.4, 112 - h * 1.1, x, 112 - h); g.quadraticCurveTo(x + h * 0.5, 112 - h * 1.1, x + h * 1.5, 112); g.closePath(); fill('#5b4638'); ink(CLAY, 1, 1.4); };
  const spade = (x, y, dig) => at(x, y, -0.5 + 0.5 * dig, () => { seg(0, -34, 0, 6, CLAY, 1, 3.6); seg(-7, -4, 7, -4, CLAY, 1, 3); shape([[-7, 4], [7, 4], [6, 18], [0, 24], [-6, 18]], '#7a5e48', CLAY, 1, 1.4); });
  return {
    // 金光点说了实话：前面的桥断了。走路的人停在沟边
    truth: ({ s, now, half }) => {
      ravine(0, now, half); const x = lerp(-20, 108, ramp(s, 0, 4.6)); sage(92, 118, 8, now); seg(74, 130, 112, 130, PALE, 0.9, 2); shape([[70, 166], [76, 138], [90, 130], [112, 132], [118, 166]], ROCK, LAMP, 1, 1.5);
      const say = ramp(s, 0.8, 1.6) * (1 - ramp(s, 6.4, 7.5) * 0.4); for (let n = 0; n < 5; n++) { const t = (now * 0.42 + n / 5) % 1, X = lerp(100, 200, t), Y = lerp(112, 158, t * t); at(X, Y, n, () => shape([[-3.4, -2.6], [2.6, -3.4], [3.6, 2], [-1.6, 3.4]], '#8d9ab8', LAMP, say * Math.min(1, t * 6, (1 - t) * 6), 1)); }
      const back = 26 * ramp(s, 5, 6.4), X = x - back; man(X, 157, 7); if (s > 4.4 && s < 6.6) for (let n = 0; n < 4; n++) { const a = -2.3 + n * 0.5; seg(X + Math.cos(a) * 12, 157 + Math.sin(a) * 12, X + Math.cos(a) * 19, 157 + Math.sin(a) * 19, LAMP, 0.9, 1.6); }
    },
    // 话说得像花一样，桃子却一个也没有
    sweet: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.9); ground(206); tufts(258, 294, half); sides(212, 1.1); const talk = 1 - ramp(s, 4.2, 5.2); haze(74, 226, 40, 0.6, HOT); man(74, 226, 8, 1, HOT); man(330, 236, 7.5);
      for (let n = 0; n < 9; n++) { const t = (now * 0.26 + n / 9) % 1, x = lerp(88, 236, t), y = lerp(218, 150, t) - Math.sin(Math.PI * t) * 46, a = talk * Math.min(1, t * 6, (1 - t) * 6); if (a < 0.02) continue; for (let m = 0; m < 5; m++) { const q = (m / 5) * TAU + now + n; ell(x + Math.cos(q) * 4.4, y + Math.sin(q) * 4.4, 3.2, 3.2); fill(`rgba(${n % 2 ? '250,176,170' : '252,214,150'},${a})`); } ell(x, y, 2.2, 2.2); fill(`rgba(255,244,214,${a})`); }
      const P = [[244, 194], [264, 190], [284, 194], [252, 178], [276, 177], [264, 164]]; P.forEach(([x, y], n) => { const on = ramp(s, 0.4 + n * 0.45, 1.2 + n * 0.45), off = ramp(s, 4.4 + n * 0.35, 5.2 + n * 0.35); if (off < 1) { g.save(); g.globalAlpha = 1 - off; peach(x, y, 12 * on); g.restore(); } if (off > 0) dashed(() => { ell(x, y, 12, 11.5); ink(HOT, 0.75 * off, 1.4); }, [4, 4]); });
      basket(264, 244, 1.35, 0);
    },
    // 粮食撒了一地，他过来帮着收
    spill: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.9); ground(206); tufts(272, 294, half); sides(212, 1.1); house(52, 214, 1.2, 1); const k = ramp(s, 1.6, 7);
      at(116, 246, -1.25, () => sack(0, 0, 1.7)); path([[132, 236], [140, 243], [134, 250]]); ink('30,20,20', 1, 3);
      GRAINS.forEach(([x, y, t, o], n) => { const u = cl((k * 1.25 - o) / 0.22); if (u >= 1) return; ell(lerp(x, 312, u), lerp(y, 214, u) - Math.sin(Math.PI * u) * 40, 3.6, 2.2, t); fill(n % 3 ? '#e0b665' : '#f4d694'); }); basket(312, 262, 1.35, k);
      const come = ramp(s, 0.2, 1.8); sage(lerp(400, 236, come) - 34 * Math.abs(Math.sin(k * 7)), 238, 8.5, now); man(176 + 40 * Math.abs(Math.sin(k * 6 + 1)) * (s > 1.6 ? 1 : 0), 262, 7);
    },
    // 话绕着人转，粮袋一袋袋挪到了他身后
    spin: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.9); ground(206); tufts(272, 294, half); sides(212, 1.1); house(356, 212, 1.1, 1); const turn = ramp(s, 0.2, 5);
      for (let n = 0; n < 46 * turn; n++) { const u = n / 46, a = Math.PI + u * TAU * 2.4 - now * 0.9, r = lerp(66, 26, u); ell(282 + Math.cos(a) * r * 0.8 + Math.sin(u * 17) * 9, 150 + Math.sin(a) * r * 0.5 + Math.cos(u * 23) * 8, 3.3, 3.3); fill(`rgba(${n % 2 ? HOT : '252,204,140'},0.95)`); } beads(140, 214, 236, 156, 20, now, 1, 5, HOT);
      for (let n = 0; n < 4; n++) { const t = ramp(s, 1.4 + n * 1.35, 2.7 + n * 1.35), x = lerp(262 + n * 26, 26 + n * 25, t); sack(x, 268 - (n % 2) * 6 - Math.sin(Math.PI * t) * 6, 1.25); if (t > 0.02 && t < 0.98) seg(x + 16, 270, x + 34, 270, STRAW, 0.7, 1.4); }
      haze(128, 222, 44, 0.65, HOT); man(128, 222, 8.5, 1, HOT); man(286 + Math.sin(now * 5) * 4 * turn, 220 + Math.cos(now * 5) * 2 * turn, 7.5);
    },
    // 只挖一口井，一直挖到水
    well: ({ s, now, half }) => {
      earth(half); const d = 146 * ramp(s, 0.2, 5.8), wet = ramp(s, 5, 7), dig = Math.max(0, Math.sin(now * 5)); heap(262, 34 * ramp(s, 0.4, 5.4)); heap(140, 24 * ramp(s, 1, 5.6)); pit(200, 25, Math.max(d, 1)); if (wet > 0) { const y = lerp(252, 224, wet); g.save(); g.beginPath(); g.rect(178, y, 44, 40); g.clip(); pit(200, 25, d); fill('#4f8fd8'); g.restore(); seg(178, y, 222, y, LAMP, 1, 1.8); haze(200, 232, 54, 0.6 * wet, LAMP); }
      const y = Math.min(112 + d - 16, lerp(300, 206, wet)); if (s < 5.8) spade(210, y - 8, dig); if (s < 5.6) for (let n = 0; n < 4; n++) { const t = (now * 0.8 + n / 4) % 1; ell(206 + t * 48, lerp(y, 92, Math.sqrt(t)), 3, 2.4); fill(`rgba(${CLAY},${d > 8 ? 1 - t * 0.4 : 0})`); } sage(194, y - 6, 8, now); for (const [x, z] of [[60, 1], [-70, 1.1], [360, 1], [480, 1.1], [620, 1]]) house(x, 113, z, 1);
    },
    // 到处挖几下，没有一个坑挖到水
    pits: ({ s, now, half }) => {
      earth(half); const X = [42, 92, 142, 194, 246, 300, 354], D = [30, 44, 26, 48, 34, 40, 28]; X.forEach((x, n) => { const k = ramp(s, 0.1 + n * 0.95, 1 + n * 0.95); pit(x, 15 + (n % 3) * 2, D[n] * k); heap(x + 25, (9 + (n % 3) * 3) * k); }); for (const [x, d] of [[-30, 36], [-90, 28], [-150, 44]]) { pit(x, 16, d); heap(x + 25, 11); }
      const t = cl((s - 0.1) / 0.95, 0, 6.99), n = Math.floor(t), k = ramp(t - n, 0, 0.95), hop = n < 6 ? ramp(t - n, 0.86, 1) : 0, x = lerp(X[n], X[Math.min(6, n + 1)], hop), y = lerp(104 + D[n] * k, 100, hop); if (s < 6.7) spade(x + 9, y - 4, Math.max(0, Math.sin(now * 6))); man(x, y - 4, 7);
      for (const q of [470, 600]) bush(q, 113, 1.1);
    },
    // 打开粮仓，一家一家送去
    store: ({ s, now, half }) => {
      sky(); hills(176, L, R, 0.9); ground(176); tufts(270, 294, half); const H = [[176, 196, 1], [246, 200, 1], [316, 196, 1], [370, 214, 1.05]]; for (const x of [-70, -190, 470, 590]) house(x, 200, 1.1, 1);
      // 圆形的粮仓，草顶
      const open = ramp(s, 0.2, 1.2); g.beginPath(); g.rect(24, 140, 92, 104); fill('#5a4634'); ink(CLAY, 1, 1.8); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(24, 140 + n * 17); g.quadraticCurveTo(70, 146 + n * 17, 116, 140 + n * 17); ink(CLAY, 0.45, 1); } g.beginPath(); g.moveTo(8, 146); g.quadraticCurveTo(46, 118, 70, 92); g.quadraticCurveTo(94, 118, 132, 146); g.quadraticCurveTo(70, 158, 8, 146); g.closePath(); fill('#6b5636'); ink(STRAW, 1, 1.8); for (let n = -6; n <= 6; n++) { g.beginPath(); g.moveTo(70 + n * 2, 100); g.quadraticCurveTo(70 + n * 5, 122, 70 + n * 9, 148); ink(STRAW, 0.45, 1); }
      g.beginPath(); g.rect(46, 172, 48, 72); fill('#0c1122'); ink(CLAY, 1, 1.6); haze(70, 210, 44, 0.55 * open); { const w = 46 * (1 - open * 0.82); shape([[46, 172], [46 + w, 172 + 4 * open], [46 + w, 244 + 4 * open], [46, 244]], WOOD, CLAY, 1, 1.5); }
      const T = (n) => 1.2 + n * 1.55; let X = 104; H.forEach(([hx, hy, z], n) => { const t = ramp(s, T(n), T(n) + 1.2), b = n < 3 ? ramp(s, T(n) + 1.2, T(n) + 1.55) : 0, gx = hx - 14, on = ramp(s, T(n) + 1, T(n) + 1.5); haze(hx, hy - 8, 38, 0.8 * on, WARM); house(hx, hy, z, 0.15 + 0.85 * on); man(hx + 24, hy + 10, 5, 0.5 + 0.5 * on); if (t > 0 && t < 1) X = lerp(104, gx, t); else if (t >= 1) X = lerp(gx, 104, b); });
      H.forEach(([hx, hy], n) => { const t = ramp(s, T(n), T(n) + 1.2); sack(lerp(60 + (n % 2) * 20, hx - 6, t), lerp(243 - (n > 1 ? 14 : 0), hy + 22, t) - Math.sin(Math.PI * t) * 6, 0.95); }); sage(X, 232, 8.5, now);
    },
    // 一支火把，点亮了一坡的灯
    lamps: ({ s, now, half }) => {
      const N = DOORS.length, T = (n) => 0.7 + n * 0.62, all = ramp(s, 1, 7); sky(1 - 0.35 * all); const Y = (x) => 150 - 16 * Math.sin((x + 60) * 0.012); const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, Y(x)]); path(pts); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill('#131d3a'); path(pts); ink(PALE, 0.8, 1.3); haze(200, 200, 260, 0.36 * all, GOLD, 1.5); tufts(256, 294, half);
      [...DOORS.keys()].sort((a, b) => DOORS[a][1] - DOORS[b][1]).forEach((n) => { const [x, y, z] = DOORS[n], on = ramp(s, T(n), T(n) + 0.5); haze(x, y - 8, 44 * z, 0.9 * on); house(x, y, z, on); if (on > 0.02) fire(x + 27 * z, y - 2, 13 * z * on, now + n); }); for (const [x, y] of [[-60, 220], [-160, 190], [-280, 230], [460, 224], [570, 196], [690, 230]]) { house(x, y, 1, all); haze(x, y - 8, 40, 0.7 * all); }
      const t = cl((s - 0.4) / 0.62, 0, N), i = Math.min(N - 1, Math.floor(t)), a = i ? DOORS[i - 1] : [-10, 262, 1], b = DOORS[i], u = t >= N ? 1 : ramp(t - i, 0, 0.7), home = ramp(s, 7, 7.9), x = lerp(lerp(a[0], b[0], u) + 38, 200, home), y = lerp(lerp(a[1], b[1], u) + 6, 268, home); haze(x, y, 60 + 40 * home, 0.5 + 0.3 * home); sage(x, y, 8, now); seg(x + 6, y + 2, x + 13, y - 14, CLAY, 1, 3); fire(x + 13, y - 13, 15, now);
    },
    // 越打水，泉水越多
    spring: ({ s, now, half }) => {
      sky(); moon(330, 36, 1); hills(180, L, R, 0.9); ground(180); tufts(270, 294, half); for (const x of [-60, -180, -310, 470, 590, 720]) bush(x, 190, 1.2); const k = ramp(s, 0.6, 7), rx = lerp(56, 146, k), ry = lerp(14, 36, k), cy = 232;
      shape([[136, 190], [146, 160], [168, 148], [186, 126], [212, 132], [230, 154], [254, 166], [264, 190]], ROCK, LAMP, 1, 1.7); for (const [x, y] of [[172, 158], [204, 144], [236, 172], [154, 176]]) seg(x, y, x - 6, y + 14, PALE, 0.5, 1); shape([[190, 190], [194, 178], [198, 172], [205, 177], [208, 184], [206, 192]], '#0a1124', PALE, 0.7, 1);
const shore = (o) => { path(Array.from({ length: 49 }, (_, n) => { const a = (n / 48) * TAU, w = 1 + 0.09 * Math.sin(a * 3 + 0.8) + 0.05 * Math.sin(a * 5 + 2); return [200 + Math.cos(a) * (rx + o) * w, cy + Math.sin(a) * (ry + o * 0.5) * w]; })); g.closePath(); }; shore(8); fill('#26304f'); shore(0); const q = g.createRadialGradient(200, cy, 4, 200, cy, rx); q.addColorStop(0, '#7db6f2'); q.addColorStop(1, '#2f5fa6'); g.fillStyle = q; g.fill(); ink(LAMP, 1, 1.8);
      for (const [c, w] of [['90,150,220', 10], [LAMP, 2.4]]) { g.beginPath(); g.moveTo(199, 180); g.bezierCurveTo(210, 190, 192, 198, 198 + Math.sin(now * 3) * 1.5, cy - ry * 0.5); ink(c, 0.95, w); } for (let n = 0; n < 5; n++) { const t = (now * 0.35 + n / 5) % 1; ell(200, cy, rx * t, ry * t); ink(LAMP, 0.8 * (1 - t), 1.3); } haze(200, cy - 4, 50 + 40 * k, 0.55, GOLD, 1.5); sage(236, 150, 7.5, now);
      [[78, 1], [322, -1], [104, 1], [296, -1]].forEach(([x0, e], n) => { const T = 0.5 + n * 1.5, a = ramp(s, T, T + 1), b = ramp(s, T + 1.3, T + 2.3), y = 252 + (n > 1 ? 18 : 0), edge = 200 - e * (rx + 16), x = lerp(lerp(x0 - e * 150, edge, a), x0 - e * 44 + e * (n > 1 ? 14 : 0), b); man(x, y, 7); pot(x + e * 17 * (1 - b) - e * 17 * b, y + 10, 24, 0); if (a > 0.98 && b < 0.05) for (let m = 0; m < 5; m++) { ell(x + e * 18 + m * 3 - 6, y - 14 - ((now * 40 + m * 7) % 14), 2, 2.6); fill(`rgba(${LAMP},0.9)`); } });
    },
    // 太阳出来，什么都照到，什么都没有伤到
    dawn: ({ s, now, half }) => {
      const k = ramp(s, 0.2, 5.4), grow = ramp(s, 1, 7); sky(1 - 0.8 * k); dawn(k); sun(200, lerp(214, 62, k), 20, cl(k * 3));
      hills(188, L, R, 1); ground(188, 0.9, '#1d2c40'); haze(200, 200, 240, 0.32 * k, GOLD, 1.5); house(130, 204, 1.05, 1 - 0.6 * k); house(278, 202, 0.95, 1 - 0.6 * k); for (const [x, z] of [[-80, 1], [-210, 1.2], [480, 1.1], [620, 1]]) house(x, 204, z, 0.5); tree(42, 238, 0.9 + 0.3 * grow, now); tree(368, 230, 0.75 + 0.25 * grow, now);
      ox(248, 254, 0.78, now * 0.6); hen(130, 262, 0.62, now, 0.6 * k);
      for (let n = 0; n < 46; n++) { const x = L + n * 27 + (n % 3) * 5, y = 268 + ((n * 7) % 18), h = (6 + 20 * grow) * (0.8 + (n % 4) * 0.12); if (Math.abs(x - 200) > half + 20) continue; const w = Math.sin(now * 1.3 + n) * 1.6; for (const d of [-0.4, 0, 0.4]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 3, y - h * 0.6, x + d * h + w, y - h * (1 - Math.abs(d) * 0.3)); ink(FRESH, 1, 1.6); } if (n % 3 === 0) { const f = ramp(s, 3.4 + (n % 5) * 0.4, 5 + (n % 5) * 0.4); for (let m = 0; m < 5; m++) { const a = (m / 5) * TAU; ell(x + w + Math.cos(a) * 3 * f, y - h + Math.sin(a) * 3 * f, 2.3 * f, 2.3 * f); fill(n % 2 ? '#f7e6c2' : '#f0b3b0'); } } }
    },
    // 桥修好了，大家走过去；他自己慢慢走远了
    mend: ({ s, now, half }) => {
      const fix = ramp(s, 0.1, 2.6), leave = ramp(s, 2.9, 7.6); ravine(Math.max(fix, 0.001), now, half); haze(200, 166, 60, 0.6 * ramp(s, 2.2, 3) * (1 - 0.6 * leave), GOLD, 1.5);
      const P = (t) => [lerp(200, 372, t), lerp(150, 146, t) + Math.sin(t * 7) * 3]; for (let t = 0.3; t < leave; t += 0.055) { const [x, y] = P(t); ell(x, y + 16, 2.8, 1.5); fill(`rgba(${GOLD},0.8)`); }
      for (let n = 0; n < 5; n++) { const x = lerp(20 - n * 26, 268 - n * 34, ramp(s, 3 + n * 0.25, 7.4 + n * 0.1)); man(x, 154 - Math.abs(Math.sin(now * 4 + n)) * 3, 6.2 - (n % 2)); }
      const [x, y] = leave > 0 ? P(leave) : [lerp(150, 200, fix), 146]; sage(x, y, lerp(8.5, 7, leave), now);
    },
    // 全书收尾：竹简一片一片卷起来，系好；旁边的河一直流到大海，金光没有边
    close: ({ s, now, half }) => {
      const roll = ramp(s, 0.4, 5), tie = ramp(s, 5, 6), glow = ramp(s, 3, 8); sky(); calm(132, now, half, 2); haze(236, 134, 150, 0.35 + 0.6 * glow, GOLD, 2.1);
      for (let n = 0; n < 12; n++) { const y = 137 + n * 3.4, w = (16 + n * 5) * (0.7 + 0.3 * Math.sin(now * 1.5 + n * 2)); seg(236 - w, y, 236 + w, y, WARM, 0.8 * glow * (1 - n / 13), 1.4); }
      // 两岸的地，中间一条河从眼前流进海里
      const C = (u) => 236 + Math.sin(u * 4.2) * 34 * u + 34 * u * u, W = (u) => 9 + 46 * u * u, side = (e) => Array.from({ length: 31 }, (_, n) => [C(n / 30) + e * W(n / 30), 170 + (n / 30) * 134]), l = side(-1), r = side(1);
      path([[L, 172], [130, 170], ...l, [L, 304]]); g.closePath(); fill('#172342'); path([[R, 304], [R, 172], ...r]); g.closePath(); fill('#172342'); path([...l, ...[...r].reverse()]); g.closePath(); { const q = g.createLinearGradient(0, 170, 0, 300); q.addColorStop(0, `rgb(${Math.round(lerp(60, 226, glow * 0.7))},${Math.round(lerp(110, 190, glow * 0.7))},${Math.round(lerp(180, 130, glow * 0.5))})`); q.addColorStop(0.6, '#3f6fb4'); q.addColorStop(1, '#2b5290'); g.fillStyle = q; g.fill(); } path(l); ink(LAMP, 1, 1.5); path(r); ink(LAMP, 1, 1.5); seg(L, 172, l[0][0], 170, PALE, 0.8, 1.2); seg(r[0][0], 170, R, 172, PALE, 0.8, 1.2);
      for (let n = 0; n < 26; n++) { const u = 1 - ((n / 26 + now * 0.06) % 1), v = ((n * 7) % 5) / 2.5 - 0.8, x = C(u) + v * W(u) * 0.7; seg(x - 2 - 9 * u, 170 + u * 134, x + 2 + 9 * u, 170 + u * 134, LAMP, 0.75, 1 + u); } for (const x of [-60, -190, -320, 470, 600, 730]) bush(x, 200, 1.3); bush(346, 196, 0.8);
      // 一块平石头，上面是竹简
      shape([[14, 274], [22, 252], [60, 246], [150, 246], [206, 252], [212, 274], [190, 286], [40, 288]], ROCK, LAMP, 1, 1.7); const N = 15, d = 10, x0 = 110, open = 1 - roll, edge = x0 + (N * d) / 2 - N * d * open, rr = 5 + 17 * roll, top = 164, bot = 250; if (open > 0.03) { g.save(); g.translate(-lerp(0, 60, roll), 0); slips(x0, 207, N, d, bot - top, () => 0.35 * (1 - roll), open); g.restore(); }
      const cx = edge - 4 - 60 * roll; g.beginPath(); g.moveTo(cx - rr, top); g.lineTo(cx - rr, bot); g.ellipse(cx, bot, rr, rr * 0.32, 0, Math.PI, 0, true); g.lineTo(cx + rr, top); g.closePath(); fill('#7a6540'); ink(STRAW, 1, 1.6); for (let n = -3; n <= 3; n++) { const q = Math.sin(n * 0.42) * rr; seg(cx + q, top + 4, cx + q, bot + 4, '60,46,28', 0.9, 1.2); } ell(cx, top, rr, rr * 0.32); fill('#a58a56'); ink(WARM, 1, 1.4); ell(cx, top, rr * 0.96, rr * 0.3); fill('#2c2318'); for (let n = 0; n < 34 * cl(rr / 22); n++) { const u = n / 34, a = u * TAU * 2.7, q = rr * (0.94 - 0.74 * u), px = cx + Math.cos(a) * q, py = top + Math.sin(a) * q * 0.32; seg(px - Math.sin(a) * 2, py + Math.cos(a) * 0.9, px + Math.sin(a) * 2, py - Math.cos(a) * 0.9, WARM, 1, 2.2); } if (rr > 14) for (let n = -2; n <= 2; n++) { const q = Math.sin((n + 0.5 * Math.sign(n || 1) * 0.2) * 0.42 + 0.2) * rr; for (let m = 0; m < 6; m++) { const y = 176 + m * 11 + (n & 1) * 3; if (Math.abs(y - 188) < 5 || Math.abs(y - 226) < 5) continue; seg(cx + q - 1.8, y, cx + q + 1.8, y + 0.8, '34,24,20', 0.9, 1.3); seg(cx + q - 1.4, y + 3, cx + q + (m % 2 ? 1.6 : 0.4), y + 3.6 + (n & 1), '34,24,20', 0.85, 1.1); } }
      if (tie > 0) for (const y of [188, 226]) { g.beginPath(); g.ellipse(cx, y, rr + 1, rr * 0.34, 0, Math.PI, Math.PI - Math.PI * tie, true); ink('236,214,170', 1, 3); } if (tie > 0.95) { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(cx, 194); g.quadraticCurveTo(cx + e * 2, 204, cx + e * 5, 216); ink('236,214,170', 1, 2.4); ell(cx, 194, 4, 3.4); fill('rgb(236,214,170)'); } haze(cx, 206, 56, 0.4 * ramp(s, 6, 8)); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
