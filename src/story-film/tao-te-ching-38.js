// 《道德经》第 38 章的画面：走过一家家、灯在身后亮起来的人；拿罐子把灯罩住、灯灭了的人；自己流出来的泉水，和挑水记数的人；雪夜里留下一盏灯就走的人；把两堆粮食分平的人；对着鼎行礼、没人理就拿绳子拉人的人；一级一级往下走、光越来越小的台阶；越磨越细、终于断了的绳子；花瓣掉光、里面什么也没有的大花；厚冰和薄冰；花和果子。没有情节，只画经文说的关系。
// 和第 1 到 37 章同一套说法：道 = 没有边的金光；德 = 东西里面亮起来的金光（第 21 章）；照着道做事的人 = 金光点，别人 = 蓝白光点；存心去做、硬来 = 橙色（第 10、29 章）；仁 = 手里的小油灯（第 18 章）；相信 = 连着两边的线（第 17 章）；祸乱 = 红色的尖刺（第 9、16 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）；虚线 = 没有的、本来该有的（第 14、15 章）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, HOT, LEAF, RED, STRAW, WARM, daoProps } from './tao-te-ching-36.js';

export const BEATS = [
  { at: '上等的德（道在万物身上', set: 'pass', dur: 7.5, p: {} },
  { at: '死守着德不放', set: 'cover', dur: 7.5, p: {} },
  { at: '上等的德无为', set: 'spring', dur: 7, p: {} },
  { at: '下等的德去做', set: 'spring', dur: 8, p: { next: 1 } },
  { at: '上等的仁去做', set: 'snow', dur: 8, p: {} },
  { at: '上等的义去做', set: 'share', dur: 7.5, p: {} },
  { at: '上等的礼去做了', set: 'rite', dur: 8, p: {} },
  { at: '丢了道（万物的根本）', set: 'steps', dur: 7, p: {} },
  { at: '丢了仁，之后才有义', set: 'steps', dur: 7, p: { next: 1 } },
  { at: '是忠诚和信用变薄了', set: 'thread', dur: 8, p: {} },
  { at: '是道开出的虚花', set: 'bloom', dur: 8, p: {} },
  { at: '大丈夫立身在厚实处', set: 'ice', dur: 8, p: {} },
  { at: '立身在果实处', set: 'fruit', dur: 7.5, p: {} },
  { at: '所以舍弃那个', set: 'fruit', dur: 8, p: { next: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const ROW = [[34, 210, 0.86], [104, 202, 0.74], [172, 208, 0.84], [246, 200, 0.72], [314, 208, 0.84], [-60, 214, 1], [-160, 212, 1], [-270, 214, 1.05], [-370, 212, 1], [470, 212, 1], [580, 214, 1.05], [700, 212, 1]];
const FLAKES = (() => { const q = seeded(3801); return Array.from({ length: 190 }, () => [L + q() * (R - L), q(), 0.8 + q() * 1.6, q() * TAU, 0.05 + q() * 0.05]); })();
const PETALS = (() => { const q = seeded(3811); return Array.from({ length: 22 }, (_, n) => [n, q(), 70 + q() * 260, 250 + q() * 14, q() * 6]); })();
const CORN = (() => { const q = seeded(3821); return Array.from({ length: 120 }, () => [q(), q(), q()]); })();
const GUESTS = [[52, 226], [92, 246], [132, 230], [168, 252], [238, 252], [276, 230], [316, 246], [352, 226], [-40, 236], [-120, 244], [-220, 236], [440, 236], [520, 244], [620, 236]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { haze, ground, tufts, dashed, man, sage, shape, house, sides, tree, gaze, rope, ding, stream, cliff, fish } = daoProps(K);
  /** 先秦的豆形灯：一只浅盘，一根柄，一个圆座。底在 y=0，f 火多亮 */
  const oil = (x, y, z, f, now) => at(x, y, 0, () => { g.scale(z, z); haze(0, -35, 44, f); path([[-11, 0], [-7, -5], [-2.4, -7], [-2.4, -22], [2.4, -22], [2.4, -7], [7, -5], [11, 0]]); g.closePath(); fill('#5a4030'); ink(CLAY, 1, 1.4); g.beginPath(); g.moveTo(-15, -29); g.quadraticCurveTo(-11, -21, 0, -21); g.quadraticCurveTo(11, -21, 15, -29); g.closePath(); fill('#6d4c38'); ink(CLAY, 1, 1.4); if (f > 0.03) { const w = Math.sin(now * 6) * 1.2; g.beginPath(); g.moveTo(-3.6, -29); g.bezierCurveTo(-6, -36, -1 + w, -38, w, -46 * (0.7 + 0.3 * f)); g.bezierCurveTo(2 + w, -38, 6, -36, 3.6, -29); g.closePath(); g.globalAlpha *= f; fill('#ffdf96'); } });
  /** 一堆粮食，底在 (x, y)，k 多大 */
  const grain = (x, y, k) => { if (k < 0.02) return; const w = 46 * Math.sqrt(k), h = 50 * Math.sqrt(k); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.3, y - h * 0.9, x, y - h); g.quadraticCurveTo(x + w * 0.3, y - h * 0.9, x + w, y); g.quadraticCurveTo(x, y + 8, x - w, y); fill('#b98f45'); ink(WARM, 1, 1.4); for (const [a, b, c] of CORN.slice(0, Math.round(34 + 60 * k))) { const v = b * 0.86, e = (a * 2 - 1) * (1 - v) ** 1.4 * w * 0.86; ell(x + e, y - v * h * 0.94 + 2, 1.9, 1.2, c * 3); fill('#f0d28a'); } };
  const branch = (pts, w) => { path(pts); ink('74,58,66', 1, w + 4); path(pts); ink(BARK, 1, w); };
  const blossom = (x, y, r, t = 0) => { for (let n = 0; n < 5; n++) { const a = t + (n / 5) * TAU; ell(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.56, r * 0.44, a); fill('#d99ab4'); ink('255,224,236', 1, 0.9); } ell(x, y, r * 0.26, r * 0.26); fill(`rgb(${WARM})`); };
  const peach = (x, y, r) => at(x, y, 0, () => { haze(0, 0, r * 2.6, 0.5); seg(0, -r, 0, -r - 7, BARK, 1, 2); g.beginPath(); g.moveTo(0, -r * 0.8); g.bezierCurveTo(r * 0.9, -r * 1.3, r * 1.4, r * 0.3, 0, r * 1.15); g.bezierCurveTo(-r * 1.4, r * 0.3, -r * 0.9, -r * 1.3, 0, -r * 0.8); g.closePath(); fill('#d88a4c'); ink(WARM, 1, 1.6); g.beginPath(); g.moveTo(0, -r * 0.8); g.quadraticCurveTo(-r * 0.4, 0, 0, r * 1.05); ink('140,70,40', 0.7, 1.1); });
  const leafy = (x, y, r, t) => { ell(x, y, r, r * 0.4, t); fill('#2b6258'); ink(LEAF, 1, 1); };
  const sprout = (x, y, k, c) => { for (const d of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 6, y - 12 * k, x + d * 15 * k, y - 20 * k * (1.1 - Math.abs(d) * 0.4)); ink(c, 0.95, 1.7); } };

  return {
    // 他一路往前走，走过的人家，灯一盏盏亮了。他没有回头看
    pass({ s, now, half }) {
      const H = 192; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 24, 290, half); const x = lerp(-10, 352, ramp(s, 0.2, 6.6));
      for (const [hx, hy, z] of ROW) { const f = hx < 0 ? 1 : hx > 400 ? 0.1 : ramp(x, hx + 8, hx + 60); if (Math.abs(hx - 200) < half + 50) { haze(hx, hy - 12, 58 * z, 0.75 * f); house(hx, hy, z, f); man(hx - 26 * z, hy + 14, 4.6, 0.35 + 0.65 * f); } }
      const w = 236 + Math.sin(x * 0.12) * 1.6; for (let n = 1; n < 52; n++) { const fx = x - 8 - n * 15; if (fx > L) { ell(fx, 243 + (n % 2) * 6, 3.8, 1.8); fill('rgba(6,10,24,0.85)'); ink(GOLD, 0.55, 0.8); } } gaze(x, w, 0.05, 76, 0.6, GOLD, 0.2); sage(x, w, 9, now);
    },
    // 怕光跑掉，拿罐子把灯罩起来，灯就灭了
    cover({ s, now, half }) {
      const H = 200, X = 200, down = ramp(s, 1.4, 3.6), f = 1 - ramp(s, 4, 6); sky(0.9); hills(H, L, R, 0.7); ground(H); tufts(H + 24, 290, half); for (const [x, z] of [[40, 0.8], [354, 0.8], [-80, 1], [-220, 1], [490, 1], [630, 1]]) house(x, H + 10, z, f * (1 - down * 0.6) * 0.8);
      haze(X, 160, 150, 0.6 * f * (1 - down * 0.75)); path([[X - 78, 252], [X - 70, 228], [X + 70, 228], [X + 78, 252]]); g.closePath(); fill('#3a3350'); ink(CLAY, 1, 1.5); for (const y of [235, 243]) seg(X - 72, y, X + 72, y, CLAY, 0.3, 0.8);
      oil(X, 228, 1.45, f, now); const y = lerp(56, 230, down);
      at(X, y, 0, () => { const pot = () => { g.beginPath(); g.moveTo(-40, 0); g.lineTo(-37, -10); g.bezierCurveTo(-64, -30, -58, -84, -28, -92); g.lineTo(28, -92); g.bezierCurveTo(58, -84, 64, -30, 37, -10); g.lineTo(40, 0); g.closePath(); }; pot(); fill(`rgba(96,66,54,${lerp(1, 0.84, down)})`); g.save(); pot(); g.clip(); for (let m = -9; m < 12; m++) for (const e of [-1, 1]) seg(m * 12 - e * 16, -40, m * 12 + e * 16, -72, CLAY, 0.28, 1); g.restore(); pot(); ink(CLAY, 1, 1.9); for (const [q, w] of [[-10, 37], [-40, 53], [-72, 48]]) seg(-w, q, w, q, CLAY, 0.6, 1); if (down > 0.95 && f > 0.03) { g.save(); pot(); g.clip(); haze(0, -44, 64, f); g.restore(); } });
      if (f < 0.6) for (let n = 0; n < 2; n++) { g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(X - 3 + n * 6 + Math.sin(u * 6 + now * 1.4 + n) * 5 * u, 184 - u * 34); ink(PALE, 0.6 * (1 - f), 1.4); }
      const hx = X + 84, hy = lerp(116, 190, down); rope(hx, hy, X + 54, y - 46, 0, 1, 0.9, 2); if (down > 0.95) rope(hx, hy, X + 46, y - 20, 0, ramp(s, 3.6, 4.2), 0.9, 2); man(hx, hy, 8, 1, HOT);
    },
    // 泉水自己流出来，苗都喝到了；next：橙色的人挑水，浇一棵，插一根竹签记下来
    spring({ s, now, B, half }) {
      const n = B.p.next, a = n ? 99 : s, t = n ? s : 0, H = 148, run = ramp(a, 0.4, 4); sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 14, 290, half, 0.25); sides(H + 14);
      cliff([[24, 178], [34, 132], [58, 104], [92, 96], [120, 108], [136, 140], [146, 178]], '#26355e'); haze(92, 150, 86, 0.75); ell(92, 158, 17, 12); fill('#0b1330'); ink(WARM, 1, 1.5);
      const main = Array.from({ length: 24 }, (_, m) => { const u = m / 23; return [92 + u * 70 + Math.sin(u * 5) * 7, 162 + u * 100]; }), arm = (e) => Array.from({ length: 16 }, (_, m) => { const u = m / 15, [mx, my] = main[8 + e * 6]; return [mx - u * 130, my + u * 6 + Math.sin(u * 5) * 3]; }); stream(main, 10, now, run); for (const e of [0, 1]) stream(arm(e), 5, now, ramp(a, 2 + e, 4.4 + e));
      for (let m = 0; m < 15; m++) { const x = 14 + (m % 5) * 21 + (m > 4 ? 6 : 0), y = [192, 218, 246][Math.floor(m / 5)], k = lerp(0.4, 1, ramp(a, 2.6 + (m % 5) * 0.2, 5 + (m % 5) * 0.25)); sprout(x, y, k, LEAF); if (k > 0.9) light(x, y - 21, 2.2, GOLD, 0.95); }
      const u = cl((t - 0.6) / 1.15, 0, 5); for (let m = 0; m < 5; m++) { const x = 258 + m * 27, k = n ? ramp(u, m + 0.4, m + 1) : 0; sprout(x, 210, 0.45 + 0.45 * k, k > 0.5 ? LEAF : '150,150,130'); if (k > 0) { ell(x, 213, 11 * k, 3); fill('rgba(90,140,206,0.9)'); shape([[x - 2, 250], [x - 2, 250 - 24 * k], [x + 3, 250 - 24 * k], [x + 3, 250]], '#8a6b3c', STRAW, 1, 1); } }
      if (n) { const m = Math.min(4, Math.floor(u)), v = u >= 5 ? 1 : u - m, x = lerp(258 + (m - 1) * 27, 258 + m * 27, ease(cl(v * 1.8))) - 10, y = 176 - (u < 5 ? Math.abs(Math.sin(now * 6)) * 2 : 0); seg(x - 17, y, x + 17, y, CLAY, 1, 2.2); for (const e of [-1, 1]) at(x + e * 17, y, e > 0 && v > 0.55 && u < 5 ? -0.6 : 0, () => { seg(0, 0, 0, 7, CLAY, 1, 1); shape([[-5.5, 7], [5.5, 7], [4, 17], [-4, 17]], '#5a4236', CLAY, 1, 1.2); }); gaze(x, y - 8, u >= 5 ? 1.9 : 1.2, 74, 0.75, HOT, 0.3); man(x, y - 8, 7.5, 1, HOT); }
    },
    // 雪夜里，路边有人冷得缩着。走过的人把自己的灯留给他，头也没回
    snow({ s, now, half }) {
      const H = 188, X = 200, walk = s < 2.4 ? lerp(-30, 158, ramp(s, 0, 2.2)) : s < 3.4 ? 158 : lerp(158, 356, ramp(s, 3.4, 7.4)), give = ramp(s, 2.5, 3.3), warm = ramp(s, 3.2, 5), cold = 1 - warm; sky(0.5); hills(H, L, R, 0.8); ground(H, 0.9, '#3d5080'); for (let n = 0; n < 16; n++) { const x = L + n * 82, y = 214 + ((n * 37) % 56); g.beginPath(); g.moveTo(x - 60, y); g.quadraticCurveTo(x, y - 13, x + 60, y); ink('226,236,255', 0.4, 1.2); }
      for (const [x, z] of [[-300, 1.1], [-140, 1], [500, 1.05], [660, 1]]) house(x, H + 14, z, 0.3); for (const [x, z] of [[52, 1], [330, 0.8]]) at(x, H + 14, 0, () => { g.scale(z, z); seg(0, 0, 0, -62, BARK, 1, 5); for (const [a, b, c, d] of [[0, -30, -26, -56], [0, -40, 24, -66], [0, -58, -12, -82], [0, -58, 12, -84], [-14, -44, -30, -42], [13, -53, 28, -50]]) { seg(a, b, c, d, BARK, 1, 2.6); seg(a - 1, b - 2, c - 1, d - 2, '236,243,255', 0.9, 1.4); } });
      haze(X + 14, 216, 74, 0.75 * warm); const cx = X + 36 + Math.sin(now * 22) * 1.3 * cold; man(cx, 226, lerp(4.6, 7.4, warm), lerp(0.55, 1, warm)); if (cold > 0.05) for (const e of [-1, 1]) { g.beginPath(); g.arc(cx, 226, 13, e > 0 ? -0.6 : Math.PI - 0.6, e > 0 ? 0.6 : Math.PI + 0.6); ink(LAMP, 0.7 * cold, 1.2); }
      const y = 212 - Math.abs(Math.sin(walk * 0.09)) * 2; for (let n = 1; n < 50; n++) { const fx = walk - n * 13; if (fx > L) { ell(fx, 240 + (n % 2) * 5, 3.6, 1.7); fill('#121c38'); } } oil(lerp(walk + 15, X + 4, give), lerp(y + 18, 242, give), 0.9, 1, now); gaze(walk, y, 0.04, 60, 0.7, LAMP, 0.2); man(walk, y, 8);
      for (const [x, o, r, t, v] of FLAKES) { if (Math.abs(x - 200) > half + 10) continue; const u = (o + now * v) % 1; ell(x + Math.sin(now * 0.7 + t) * 7, -50 + u * 340, r, r); fill('rgba(240,246,255,0.85)'); }
    },
    // 两个人，一堆粮食大，一堆小。他拿一条线比着，一斗一斗搬到两边一样高
    share({ s, now, half }) {
      const H = 186, k = ramp(s, 1.6, 6), a = lerp(1.7, 1, k), b = lerp(0.3, 1, k), Y = 232, top = Y - 50; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 20, 290, half); sides(H + 14); for (const x of [104, 296]) { ell(x, Y + 2, 70, 9); fill('#4a3b2c'); ink(STRAW, 0.9, 1.3); }
      grain(104, Y, a); grain(296, Y, b); const l = ramp(s, 0.4, 1.6); dashed(() => seg(200 - 170 * l, top, 200 + 170 * l, top, HOT, 1, 2), [7, 5]); for (const x of [28, 372]) man(x, Y - 6 - Math.abs(Math.sin(now * 2 + x)) * 2, 7.4);
      const u = (s * 0.8) % 1, on = s > 1.4 && s < 6, go = on ? (u < 0.5 ? ease(u * 2) : 1 - ease(u * 2 - 1)) : 0.5, x = lerp(150, 250, go), y = on ? 160 - Math.sin(go * Math.PI) * 10 : 206; gaze(x, y, on ? (go > 0.5 ? 0.6 : 2.5) : -1.57, 50, 0.7, HOT, 0.26); man(x, y, 8, 1, HOT); at(x, y + 18, on && u > 0.42 && u < 0.6 ? 0.8 : 0, () => { if (on && u < 0.5) { ell(0, -7, 12, 4); fill('#f0d28a'); } shape([[-14, -7], [14, -7], [10, 8], [-10, 8]], '#5a4236', CLAY, 1, 1.4); seg(-12, 0, 12, 0, CLAY, 0.6, 0.8); });
    },
    // 他对着鼎一遍遍行礼，没人跟着做；他就抛出绳子，把人硬拉过来
    rite({ s, now, half }) {
      const H = 184, X = 200, pull = ramp(s, 4.4, 7.4), cast = ramp(s, 3.4, 4.4); sky(0.8); hills(H, L, R, 0.7); ground(H); tufts(H + 24, 290, half); sides(H + 12);
      for (let n = 0; n < 2; n++) { const w = 150 - n * 18, y = 204 - n * 18; path([[X - w / 2 - 4, y], [X - w / 2, y - 18], [X + w / 2, y - 18], [X + w / 2 + 4, y]]); g.closePath(); fill('#4a3a48'); ink(CLAY, 1, 1.4); for (const q of [6, 12]) seg(X - w / 2 - 2, y - q, X + w / 2 + 2, y - q, CLAY, 0.3, 0.8); } ding(X - 28, 168, 0.95); for (let n = 0; n < 3; n++) { g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(X - 42 + n * 14 + Math.sin(u * 6 + now * 1.3 + n) * 6 * u, 112 - u * 52); ink(PALE, 0.55, 1.4); }
      const bow = s < 3.4 ? Math.max(0, Math.sin(s * 2.7 - 0.6)) : 0, mx = X + 36, my = 148 + bow * 11 - 5 * cast;
      GUESTS.forEach(([x, y], n) => { const near = n < 8, e = x < X ? 1 : -1, tug = near ? pull : 0, px = x + e * tug * Math.abs(x - X) * 0.32 + Math.sin(now * 12 + n) * 1.6 * tug, py = y - tug * 12; gaze(px, py, e > 0 ? Math.PI - 0.2 : 0.2, 44, 0.8, LAMP, 0.24); man(px, py, 6.4); if (near && cast > 0) { rope(mx, my, lerp(mx, px, cast), lerp(my, py, cast), 8 * (1 - pull), 1, 1, 2); if (cast > 0.95) { ell(px, py, 9.5, 5); ink(HOT, 1, 2); } } });
      if (cast < 0.4) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(mx, my + 4, 15 + n * 7, 0.5, 1.4); ink(HOT, 0.8 * bow, 1.4); } man(mx, my, 8.5, 1, HOT);
    },
    // 一级一级往下走：道、德、仁、义、礼，光一级比一级小
    steps({ s, now, B, half }) {
      const n = B.p.next, u = n ? 2 + 2 * ramp(s, 0.5, 5.8) : 2 * ramp(s, 0.6, 5.6), S = [[40, 112], [122, 142], [200, 170], [278, 198], [356, 226]], w = 39; sky(0.9); haze(24, 84, 130, 0.95, GOLD, 1.2); haze(-160, 60, 260, 0.6, GOLD, 1.4);
      const out = [[L, 112]]; S.forEach(([x, y], m) => out.push([m ? x - w : L, y], [x + w, y])); out.push([395, 252], [R, 252]); path([...out, [R, 700], [L, 700]]); g.closePath(); fill('#1b274b'); path(out); ink(LAMP, 1, 1.7); for (let m = 0; m < 5; m++) for (let q = 1; q < 4; q++) seg(m ? S[m][0] - w : L, S[m][1] + q * 7, S[m][0] + w, S[m][1] + q * 7, PALE, 0.2, 0.8); tufts(262, 292, half, 0.2);
      // 走到哪一级，哪一级上的东西才亮
      const put = (m, f) => { const a = ramp(u, m - 0.5, m); if (a > 0.01) { g.save(); g.globalAlpha = a; f(a); g.restore(); } };
      put(1, (a) => { haze(134, 104, 44, 0.8 * a); tree(134, 142, 0.66, now); }); put(2, (a) => oil(216, 170, 1, a, now)); put(3, () => { at(286, 198, 0, () => { g.scale(0.36, 0.42); grain(-44, 0, 1); grain(48, 0, 1); }); dashed(() => seg(252, 175, 322, 175, HOT, 1, 1.5), [4, 3]); }); put(4, () => { ding(362, 226, 0.6); for (const e of [-1, 1]) rope(362, 202, 362 + e * 28, 224, 3, 1, 1, 1.8); });
      const m = Math.min(3, Math.floor(u)), v = ease(cl(u - m)), x = lerp(S[m][0], S[m + 1][0], v) - 24, y = lerp(S[m][1], S[m + 1][1], v * v) - 9 - Math.sin(v * Math.PI) * 9; haze(x, y, lerp(74, 6, u / 4), 0.8); if (u < 3.4) light(x, y, lerp(10, 5.4, u / 4), GOLD, 1); else man(x, y, 5.4, 0.8);
    },
    // 两边的人还在行礼，中间连着的绳子却越来越细，断了，祸乱就开始了
    thread({ s, now, half }) {
      const H = 128, thin = ramp(s, 0.6, 5), snap = ramp(s, 5, 6.4); sky(1 - 0.5 * snap); hills(H, L, R, 0.7); ground(H); tufts(H + 30, 290, half); for (const [x, z] of [[24, 0.8], [376, 0.8], [-110, 1], [-250, 1], [510, 1], [650, 1]]) house(x, H + 8, z, 1 - 0.7 * snap);
      [152, 174, 197, 221, 246].forEach((y, n) => {
        const x0 = 84 - n * 7, x1 = 400 - x0, bow = Math.max(0, Math.sin(now * 2.2 - n * 0.3)) * 5, cut = cl(snap * 1.5 - n * 0.1), w = lerp(8, 0.9, thin), sag = 6 + 4 * thin, line = (u0, u1) => { const q = []; for (let u = u0; u <= u1 + 0.001; u += 0.04) q.push([lerp(x0, x1, u), y + sag * 4 * u * (1 - u) + cut * 40 * (u0 ? 1 - u : u) ** 2]); return q; };
        for (const q of cut > 0 ? [line(0, 0.46 - 0.12 * cut), line(0.54 + 0.12 * cut, 1)] : [line(0, 1)]) { path(q); ink('120,84,48', 1, w + 1.6); path(q); ink(GOLD, 1, w); if (w > 3) for (let m = 1; m < q.length; m++) seg(q[m][0] - 3, q[m][1] - w / 2, q[m][0] + 2, q[m][1] + w / 2, '120,84,48', 0.8, 1); }
        if (!cut) for (let m = 0; m < 5; m++) { const u = 0.2 + m * 0.15, yy = y + sag * 4 * u * (1 - u); seg(lerp(x0, x1, u), yy, lerp(x0, x1, u) + 5, yy + 7, STRAW, 0.8 * thin, 0.9); }
        for (const [x, e] of [[x0 - 8, 1], [x1 + 8, -1]]) man(x + e * bow * 0.6, y + bow, 7);
      });
      if (snap > 0.4) for (let n = 0; n < 13; n++) { const x = 160 + ((n * 37) % 83), y = 158 + n * 8, k = ramp(snap, 0.4 + (n % 4) * 0.1, 1) * (24 + ((n * 7) % 5) * 5 + 3 * Math.sin(now * 5 + n * 2)); g.beginPath(); g.moveTo(x - 5, y); const e = n % 2 ? 1 : -1; g.quadraticCurveTo(x - 3 + e * 2, y - k * 0.6, x + e * 13, y - k); g.quadraticCurveTo(x + 4 + e * 3, y - k * 0.5, x + 5, y); g.closePath(); fill('#a8433c'); ink(RED, 1, 1.1); }
    },
    // 一朵大花，开得比谁都早，花瓣掉光了，里面没有果子
    bloom({ s, now, half }) {
      const H = 212, X = 200, Y = 112, open = ramp(s, 0, 2.2), bare = ramp(s, 6, 7.6), stem = () => { g.beginPath(); g.moveTo(X + 4, 246); g.bezierCurveTo(X + 16, 206, X - 12, 168, X, Y); }; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 16, 290, half); sides(H + 10); stem(); ink('70,116,104', 1, 6); stem(); ink(LEAF, 1, 2.4); for (const [y, e] of [[216, 1], [196, -1]]) { g.beginPath(); g.moveTo(X + 2, y); g.quadraticCurveTo(X + e * 30, y - 34, X + e * 62, y - 22); g.quadraticCurveTo(X + e * 34, y + 2, X + 2, y); fill('#24564f'); ink(LEAF, 1, 1.4); }
      haze(X, Y, 100, 0.5 * open * (1 - bare), '236,150,190');
      for (const [n, o, fx, fy, r] of PETALS) { const outer = n < 13, t = outer ? (n / 6.5) * TAU + (n > 6 ? 0.45 : 0) : (n / 9) * TAU + 0.2, len = (outer ? 50 : 31) * lerp(0.4, 1, open), f = cl((s - 2.6 - o * 2.6) / 1.9); at(lerp(X + Math.cos(t) * len * 0.62, fx, ease(f)) + Math.sin(f * 7 + n) * 48 * f * (1 - f), lerp(Y + Math.sin(t) * len * 0.62, fy, f * f), t + f * r, () => { ell(0, 0, len * 0.5, len * (outer ? 0.44 : 0.36)); fill(outer ? '#b9688c' : '#d993b2'); ink('255,220,234', 1, 1.2); seg(-len * 0.4, 0, len * 0.3, 0, '255,220,234', 0.4, 0.8); }); }
      if (bare < 1) { ell(X, Y, 9 * open * (1 - bare), 9 * open * (1 - bare)); fill('#e8c46c'); ink(WARM, 1, 1.2); } if (bare > 0) { ell(X, Y, 6, 6); fill('#3f6a60'); ink(LEAF, 1, 1.3); dashed(() => ring(X, Y - 18, 17, LAMP, bare, 1.8), [4, 4]); }
      for (const [x, y, c] of [[92, 226, HOT], [46, 246, LAMP], [126, 252, LAMP], [290, 248, LAMP], [336, 232, LAMP]]) { const e = c === HOT; if (e) for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(x, y, 9 + t * 26, -1.2, 0.3); ink(HOT, 0.9 * (1 - t) * (1 - bare), 1.4); } gaze(x, y, Math.atan2(Y - y, X - x), 62, 0.65 * (1 - 0.5 * bare), c, 0.15); man(x, y, e ? 7.6 : 6, 1, c); }
    },
    // 冰的切面：左边厚，右边薄。薄的地方裂了，他站在厚的地方，稳稳的
    ice({ s, now }) {
      const Y = 152, brk = ramp(s, 2.8, 3.8), back = ramp(s, 4.6, 7), WHITE = '240,248,255'; sky(); hills(Y - 6, L, R, 0.9); { const q = g.createLinearGradient(0, Y, 0, 280); q.addColorStop(0, '#24508c'); q.addColorStop(1, '#0f2148'); g.fillStyle = q; g.fillRect(L, Y, R - L, 500); }
      const bot = (x) => Y + lerp(58, 6, ramp(x, 130, 250)), slab = (a, b) => { const q = []; for (let x = a; x < b; x += 8) q.push([x, bot(x) + Math.sin(x * 0.13) * (x < 200 ? 2 : 0.6)]); q.push([b, bot(b)]); path([[a, Y], [b, Y], ...q.reverse()]); g.closePath(); fill('#8fb4dc'); ink(WHITE, 1, 1.6); };
      if (brk > 0) { slab(L, 262); slab(344, R); for (const [x, w, d, t] of [[276, 26, 8, 0.35], [302, 22, 18, -0.5], [328, 24, 7, 0.22]]) at(x, Y + d * brk + Math.sin(now * 2 + x) * 1.5, t * brk, () => { g.beginPath(); g.rect(-w / 2, 0, w, 6); fill('#8fb4dc'); ink(WHITE, 1, 1.3); }); } else slab(L, R);
      for (let n = 0; n < 40; n++) { const x = L + n * 15; if (x < 150) seg(x, Y + 10 + (n % 3) * 12, x + 9, Y + 18 + (n % 3) * 12, WHITE, 0.6, 1); } for (let n = 0; n < 8; n++) for (let m = 0; m < 12; m++) { const x = L + ((m * 107 + n * 41 + now * 7) % 1230), y = 222 + n * 9; seg(x, y, x + 22, y, LAMP, 0.25, 0.9); } fish(130 + Math.sin(now * 0.5) * 24, 238, 0.9, 0, now); fish(300 + Math.sin(now * 0.4) * 20, 216, 0.8, 0, now + 2);
      const x = s < 2.8 ? lerp(180, 304, ramp(s, 0.4, 2.8)) : lerp(304, 140, back), sink = brk * (1 - ramp(s, 4.6, 5.6)) * 17; if (sink > 3) for (let n = 0; n < 7; n++) { const t = (now * 1.3 + n / 7) % 1; ell(304 + (n - 3) * 9 * (0.4 + t), Y - 6 - Math.sin(t * Math.PI) * 24, 2, 2); fill(`rgba(${LAMP},${1 - t})`); } man(x, Y - 9 + sink, 7.4); sage(76, Y - 11, 9.5, now); gaze(76, Y - 11, 0.02, 60, 0.6 * ramp(s, 3.4, 4.6), GOLD, 0.18);
    },
    // 左边满枝的花，右边满枝的果子，他走过花，停在果子底下；next：花瓣顺水流走，果子里的种子发了芽
    fruit({ s, now, B, half }) {
      const n = B.p.next, t = n ? s : 0, gone = ramp(t, 0.2, 5), H = 206; sky(); hills(H - 20, L, R, 0.8); ground(H - 20); tufts(H + 4, 290, half); for (const [x, z] of [[-300, 1.1], [-140, 1.2], [540, 1.2], [690, 1.1]]) tree(x, H + 10, z, now);
      for (const [e, o] of [[1, 0], [-1, 402]]) for (const [w, ...q] of [[6, [104, 244], [106, 200], [98, 160], [70, 120], [46, 98]], [4, [100, 164], [132, 126], [150, 96]], [3, [72, 124], [34, 130], [14, 120]], [3, [82, 138], [90, 100], [98, 76]]]) branch(q.map(([x, y]) => [o + e * x, y]), w);
      stream(Array.from({ length: 30 }, (_, m) => [L + m * 43, 264 + Math.sin(m * 0.9) * 3]), 13, now, 1); const F = [[46, 98], [70, 116], [150, 96], [134, 122], [14, 120], [38, 130], [98, 76], [90, 102], [116, 146], [60, 84], [164, 112], [26, 104]];
      F.forEach(([x, y], m) => { const f = cl(gone * 1.7 - (m / 12) * 0.7), q = Math.min(1, f * 1.4); if (f <= 0) blossom(x, y, 11, m); else for (const e of [-1, 0, 1]) at(x + 46 * q + e * 11 + (f > 0.72 ? (f - 0.72) * 620 * (0.15 + ((m * 5) % 12) * 0.12) : 0), lerp(y, 262, q * q) + (e ? 2 : -3), m + e + f * 3, () => { ell(0, 0, 5.4, 3.4); fill('#d99ab4'); ink('255,224,236', 1, 0.8); }); });
      for (const [x, y, e] of [[352, 106, 0.4], [262, 116, 2.6], [380, 126, 0.2], [304, 90, 1.2], [288, 144, 2.8], [336, 122, -0.6]]) leafy(x + 8, y - 6, 12, e); for (const [x, y, r] of [[356, 118, 11], [252, 116, 11], [386, 138, 10], [303, 98, 10], [330, 146, 12], [272, 150, 10]]) peach(x, y, r);
      const x = n ? lerp(270, 236, ramp(t, 0.6, 2)) : lerp(-10, 270, ramp(s, 0.3, 5)), y = 232 - Math.abs(Math.sin(x * 0.08)) * 2; if (n) { const k = ramp(t, 1.4, 3.4), up = ramp(t, 4.2, 7.2), px = 200; ell(px, 246, 13, 4); fill('#2c2430'); ink(CLAY, 0.8 * k, 1); if (up < 0.05) peach(lerp(272, px, k), lerp(150, 238, k), 9); else { haze(px, 226, 46, 0.7 * up); const h = 50 * up; g.beginPath(); g.moveTo(px, 246); g.quadraticCurveTo(px + 3, 246 - h * 0.6, px, 246 - h); ink(LEAF, 1, 2.6); for (const [u, e] of [[0.5, 1], [0.68, -1], [0.95, 1], [1, -1]]) leafy(px + e * 11 * up, 244 - h * u - 3, 10 * up, -e * 0.5); } }
      sage(x, y, 9, now); if (!n) gaze(x, y, x < 150 ? 0.02 : -1.2, 62, 0.65, GOLD, 0.2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
