// 《中庸》第 12 章的画面：君子的道用处极广，本身却看不见；夫妇懂一点、做得到一点，最深处圣人也不全懂；从一个家开始，亮遍天地。
// 道 = 金线、金点；圣人 = 金光；夫 = 蓝白光，妇 = 淡粉光，心里都有一点金；别人 = 蓝白光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RIPE, RND, mod } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';

export const BEATS = [
  { at: '用处极广，到处都是', set: 'wide', dur: 8, p: {} },
  { at: '眼睛看不见', set: 'wide', dur: 7, p: { hide: 1 } },
  { at: '也能懂得一些', set: 'sow', dur: 7.5, p: {} },
  { at: '圣人也有不懂的', set: 'deep', dur: 8, p: {} },
  { at: '也能做到一些', set: 'steps', dur: 7.5, p: {} },
  { at: '圣人也有做不到的', set: 'peak', dur: 8, p: {} },
  { at: '人还能挑出它的不足', set: 'lack', dur: 7, p: {} },
  { at: '大到整个天下都装不下', set: 'great', dur: 8, p: {} },
  { at: '小到天下没有什么能把它再剖开', set: 'small', dur: 8.5, p: {} },
  { at: '老鹰飞上了天', set: 'odes', dur: 8.5, p: {} },
  { at: '的日常生活开始', set: 'hearth', dur: 7, p: {} },
  { at: '显现在整个天地之间', set: 'all', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.wide = { hide: 0 };
const ROSE = '250,196,206';

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { basket, bez, dim, ding, glow, ground, hall, home, hut, land, line, mat, millet, one, part, pot, sage, tree, tuft, village } = more(K);
  const wife = (x, y, r, heart = 0.5, a = 1) => { glow(x, y, r * 5, r * 5, ROSE, 0.3 * a); light(x, y, r, ROSE, 0.9 * a); if (heart > 0.02) { light(x, y, r * 0.5, GOLD, a * heart); ring(x, y, r * 1.75, GOLD, 0.55 * a * heart, 0.8); } };
  const flame = (x, y, k, now) => { for (const [dx, h, w, c] of [[-5, 13, 4, '236,120,60'], [5, 14, 4, '236,120,60'], [0, 20, 6, '236,120,60'], [0, 12, 3.4, '255,214,130']]) { const q = h * k * (0.88 + 0.14 * Math.sin(now * 8 + dx)), X = x + dx * k; g.beginPath(); g.moveTo(X - w * k, y); g.quadraticCurveTo(X - w * k, y - q * 0.55, X + Math.sin(now * 5 + dx) * 2 * k, y - q); g.quadraticCurveTo(X + w * k, y - q * 0.5, X + w * k, y); g.closePath(); fill(`rgba(${c},0.92)`); } };
  /** 小木船，吃水线中点在 (x, y) */
  const boat = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-30, -8); g.quadraticCurveTo(-20, 6, -12, 6); g.lineTo(14, 6); g.quadraticCurveTo(24, 5, 32, -9); g.quadraticCurveTo(0, -1, -30, -8); g.closePath(); fill('#4a3b2c'); ink('214,178,130', 0.95, 1.3); seg(-22, -2, 24, -2, '214,178,130', 0.5, 0.8); });
  /** 老鹰：翅膀张开，头朝右上。t 扇翅膀 */
  const hawk = (x, y, k, t, a = 1) => at(x, y, -0.32, () => dim(a, () => { g.scale(k, k); const w = Math.sin(t) * 7; for (const e of [1, -1]) { g.beginPath(); g.moveTo(9, 0); g.quadraticCurveTo(e > 0 ? 2 : 6, -20 - w * 0.6, -14, -44 - w); g.quadraticCurveTo(-20, -45 - w, -25, -40 - w); for (let n = 0; n < 6; n++) g.lineTo(-27 + n * 1.5 + (n % 2 ? 4 : 0), -36 - w * (1 - n / 6) + n * 6); g.quadraticCurveTo(-14, -4, -7, 0); g.closePath(); g.save(); if (e < 0) g.restore(); fill(e > 0 ? '#5b4430' : '#4a3626'); ink(RIPE, 0.95, 1.1); for (let n = 1; n < 6; n++) seg(1 - n * 2.4, -6 - n * 6 - w * n * 0.12, -13 - n * 1.6, -3 - n * 6 - w * n * 0.12, RIPE, 0.55, 0.8); if (e > 0) { g.restore(); g.scale(1, -0.78); } } g.scale(1, -1 / 0.78); g.beginPath(); g.moveTo(26, -1); g.quadraticCurveTo(20, -7, 10, -5); g.quadraticCurveTo(-8, -6, -20, -1); g.lineTo(-38, -7); g.lineTo(-35, 0); g.lineTo(-38, 7); g.lineTo(-20, 2); g.quadraticCurveTo(-6, 7, 10, 5); g.quadraticCurveTo(20, 6, 26, -1); g.closePath(); fill('#6b5238'); ink(RIPE, 1, 1.2); path([[24, -3], [31, 0], [24, 2]]); ink(GOLD, 1, 1.6); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(-10 + n * 6, 0, 3, -1, 1); ink(RIPE, 0.6, 0.7); } }));
  /** 鱼：头朝右，r 身子转多少 */
  const carp = (x, y, k, r, t, a = 1) => at(x, y, r, () => dim(a, () => { g.scale(k, k); const w = Math.sin(t) * 4; g.beginPath(); g.moveTo(24, 0); g.quadraticCurveTo(12, -12, -10, -6); g.quadraticCurveTo(-18, -3, -22, w * 0.4); g.lineTo(-35, -9 + w); g.lineTo(-31, w); g.lineTo(-35, 9 + w); g.lineTo(-22, w * 0.4 + 1); g.quadraticCurveTo(-14, 6, -4, 8); g.quadraticCurveTo(14, 9, 24, 0); g.closePath(); fill('#31557e'); ink(LAMP, 0.95, 1.2); path([[4, -9], [-3, -16], [-9, -6.5]]); ink(LAMP, 0.9, 1); path([[6, 8], [1, 14], [-3, 8]]); ink(LAMP, 0.9, 1); g.beginPath(); g.arc(12, 0, 7, 2.1, 4.2); ink(LAMP, 0.8, 0.9); for (let n = 0; n < 4; n++) for (const e of [-1, 0, 1]) { g.beginPath(); g.arc(3 - n * 5.4, e * 3.6, 2.7, 2, 4.3); ink(LAMP, 0.5, 0.7); } ell(17, -2.4, 1, 1); fill('#0b1226'); }));
  /** 青铜削刀，刀尖在原点，刀身朝右上 */
  const knife = (a = 1) => dim(a, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -4, 84, -8); g.lineTo(84, 5); g.quadraticCurveTo(34, 13, 0, 0); g.closePath(); fill('#6e6a38'); ink('226,214,150', 1, 1.3); seg(16, -1, 80, -2, '226,214,150', 0.5, 0.8); g.beginPath(); g.rect(84, -6, 40, 8); fill('#54402c'); ink(GOLD, 0.95, 1.1); g.beginPath(); g.arc(132, -2, 8, 0, TAU); ink('226,214,150', 1, 3); });

  /** 一处一处的平常日子：种田、打水、做饭、划船、赶路。都靠着同一条金线 */
  const NEED = [[-330, 'hut'], [-240, 'field'], [-140, 'well'], [-50, 'hut'], [52, 'field'], [134, 'well'], [212, 'cook'], [322, 'boat'], [452, 'hut'], [550, 'field'], [640, 'well'], [740, 'hut']];
  return {
    wide({ s, now, p, B }) {
      const F = 196, hid = B.p.hide, k = hid ? 1 : ramp(s, 0.3, 6.4), a = 1 - p.hide, X = lerp(-20, 440, k); land(F); tree(16, F + 2, 1.2, now); tree(176, F + 2, 1.3, now); tree(400, F + 2, 1.1, now); tree(-190, F + 2, 1.2, now); tree(500, F + 2, 1.2, now);
      const f = (x) => F + 46 + Math.sin(x * 0.03) * 7; g.beginPath(); g.moveTo(262, 330); g.quadraticCurveTo(270, F + 30, 296, F + 1); g.lineTo(366, F + 1); g.quadraticCurveTo(384, F + 40, 394, 330); g.closePath(); fill('#27497c'); ink(LAMP, 0.7, 1.1); for (let n = 0; n < 9; n++) { const y = F + 8 + mod(n * 12 + now * 6, 92); seg(300 + (n % 3) * 18, y, 316 + (n % 3) * 18, y, LAMP, 0.55, 0.9); }
      NEED.forEach(([x, w], n) => { const on = X > x || x < -20 || x > 420 ? 1 : 0, u = hid ? 1 : x < 0 || x > 400 ? k : ramp(X, x - 14, x + 26), Y = F + 2; glow(x, F - 14, 60, 50, GOLD, 0.45 * u * a);
        if (w === 'hut') { hut(x, Y, 1.1, 0.5 + 0.5 * u); one(x + 40, F + 20, 5.6, 0.2 + 0.7 * u); }
        if (w === 'field') { for (let m = 0; m < 6; m++) millet(x - 25 + m * 10, Y + 12, 0.75 + 0.35 * u, now); one(x + 38, F + 6 + Math.sin(now * 2.4) * 2, 5.6, 0.2 + 0.7 * u); }
        if (w === 'well') { const q = 0.5 + 0.5 * Math.sin(now * 1.3); path([[x - 17, Y + 14], [x - 13, Y], [x + 13, Y], [x + 17, Y + 14]]); g.closePath(); fill('#2b3a62'); ink(PALE, 0.9, 1.2); ell(x, Y, 13, 4); fill('#0a1022'); ink(PALE, 0.9, 1); seg(x + 24, F - 14 - q * 8, x, lerp(Y - 26, Y - 6, q), '196,160,112', 0.9, 1.2); pot(x, lerp(Y - 12, Y + 5, q), 16); g.fillStyle = '#2b3a62'; g.fillRect(x - 13, Y + 3, 26, 10); one(x + 26, F - 10, 5.6, 0.2 + 0.7 * u); }
        if (w === 'cook') { ding(x, Y + 6, 30); flame(x, Y + 9, 0.7, now); for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q < 18; q += 2) g.lineTo(x + e * 6 + Math.sin(q * 0.4 + now * 2 + e) * 2.4, Y - 30 - q); ink(LAMP, 0.6, 1); } wife(x + 34, F + 4, 5.6, 0.2 + 0.7 * u); }
        if (w === 'boat') { const bx = x + Math.sin(now * 0.4) * 9; boat(bx, F + 26, 0.95); one(bx, F + 16, 5.6, 0.2 + 0.7 * u); } });
      line(f, L, hid ? R : k > 0.98 ? R : X, a); if (!hid && k < 0.98) light(X, f(X), 3.6, GOLD, 1);
      if (p.hide > 0.01) for (let n = 0; n < 60; n++) { const [q, r] = RND[n + 60], x = L + q * (R - L); ell(x, f(x) - p.hide * r * 26, 1.2, 1.2); fill(`rgba(${GOLD},${0.9 * Math.sin(Math.PI * cl(p.hide))})`); }
    },
    /** 夫妇二人：春天点种，过些日子就出苗。这点道理他们懂 */
    sow({ s, now }) {
      const F = 214, k = ramp(s, 0.3, 4.4), gr = ramp(s, 3, 7), X = lerp(66, 334, k); land(F); village(F, now, 215, 0.6); hut(28, F + 2, 1.2, 0.9); tree(374, F + 2, 1.3, now);
      path([[40, F + 22], [360, F + 22], [392, F + 74], [8, F + 74]]); g.closePath(); fill('#33291f'); ink('196,150,110', 0.7, 1.1); for (let n = 1; n < 5; n++) seg(40 - n * 6.4, F + 22 + n * 10.4, 360 + n * 6.4, F + 22 + n * 10.4, '196,150,110', 0.35, 0.8);
      for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) { const x = 62 + n * 20 + r * 5 - 5, y = F + 32 + r * 14, on = X > x, up = ramp(gr, (n / 15) * 0.4, (n / 15) * 0.4 + 0.6); if (!on) continue; if (up < 0.1) { ell(x, y, 1.8, 1.5); fill(`rgb(${RIPE})`); } else if (up < 0.75) tuft(x, y, up * 1.2, now, 0.95); else millet(x, y, up * 0.9, now); }
      const done = ramp(s, 4.6, 6); one(X - 12, F + 12, 8, 0.25 + 0.65 * done); wife(X - 40, F + 13, 8, 0.25 + 0.65 * done); if (k < 0.97) for (let n = 0; n < 5; n++) { const t = mod(now * 1.2 + n / 5, 1); ell(X - 2 + n * 2, F + 12 + t * 26, 1.5, 1.5); fill(`rgb(${RIPE})`); } glow(200, F + 40, 200, 50, GOLD, 0.35 * gr);
    },
    /** 圣人站在深渊边上，把一盏灯用绳子放下去：灯照到的地方，下面还有更深的金光 */
    deep({ s, now }) {
      const F = 92, k = ramp(s, 0.5, 5.6), X = 214, Y = lerp(F + 8, 208, k); sky(1); hills(F, L, R, 0.8); g.fillStyle = '#060a18'; g.fillRect(L, F, R - L, 700);
      for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n], y = 216 + b * 84, x = 118 + a * 190, t = 0.5 + 0.5 * Math.sin(now * 1.4 + n); ell(x, y, 0.8 + c * 1.3, 0.8 + c * 1.3); fill(`rgba(${GOLD},${(0.25 + 0.6 * t) * ((y - 205) / 90)})`); } glow(214, 312, 130, 70, GOLD, 0.6 + 0.08 * Math.sin(now));
      const LW = [[L, F], [150, F], [158, 112], [146, 134], [156, 160], [138, 186], [146, 212], [122, 240], [130, 266], [104, 300], [L, 300]], RW = [[R, F], [292, F], [280, 114], [294, 138], [282, 166], [300, 190], [290, 216], [312, 242], [304, 270], [326, 300], [R, 300]]; for (const W of [LW, RW]) { path([...W, [W[0][0], 700]]); g.closePath(); fill('#1a2645'); path(W.slice(0, -1)); ink(PALE, 0.9, 1.5); for (let n = 2; n < W.length - 1; n++) { const [x, y] = W[n], e = W === LW ? -1 : 1; for (let m = 0; m < 5; m++) seg(x + e * (6 + m * 16), y + m * 2, x + e * (18 + m * 17), y + 1 + m * 3, PALE, 0.32 - m * 0.05, 0.8); } }
      tree(66, F + 1, 1.1, now); tree(18, F + 1, 1.3, now); tree(352, F + 1, 1.2, now); for (const x of [-60, -160, -270, 440, 560, 690]) tree(x, F + 1, 1.2, now);
      seg(150, F - 3, X + 2, F - 3, '196,160,112', 0.95, 3.4); seg(X, F - 3, X, Y - 15, '196,160,112', 0.95, 1.2); glow(X, Y, 74, 58, ORA, 0.65); ell(X, Y - 2, 10, 3.4); fill('#5a463a'); ink(ORA, 1, 1.2); path([[X - 10, Y - 2], [X - 4, Y + 6], [X + 4, Y + 6], [X + 10, Y - 2]]); g.closePath(); fill('#5a463a'); ink(ORA, 1, 1.2); for (const e of [-1, 1]) seg(X, Y - 17, X + e * 9, Y - 3, '196,160,112', 0.9, 0.9); light(X, Y - 8 + Math.sin(now * 7) * 0.4, 3.4, GOLD, 1); sage(142, F - 14, 9, now);
    },
    /** 夫妇二人往小河里放踏脚石，一块一块，老人就走得过去了 */
    steps({ s, now }) {
      const F = 196, S = [138, 172, 206, 240, 274], k = ramp(s, 0.2, 4.4) * 5, old = ramp(s, 4.6, 7.2); land(F); village(F, now, 215, 0.6); hut(46, F + 2, 1.15, 0.9); tree(94, F + 2, 1.2, now); tree(340, F + 2, 1.3, now);
      path([[122, F + 2], [290, F + 2], [318, 330], [90, 330]]); g.closePath(); fill('#27497c'); ink(LAMP, 0.8, 1.3); for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 110], y = F + 8 + mod(b * 96 + now * 9, 96), x = 116 + a * 170; seg(x, y, x + 13, y, LAMP, 0.45, 0.9); }
      S.forEach((x, n) => { const q = cl(k - n), y = lerp(F + 6, F + 44, q * q); if (q <= 0) return; ell(x, y, 15, 6.5); fill('#8492bd'); ink(LAMP, 1, 1.4); ell(x - 3, y - 1.4, 8, 2.6); ink(PALE, 0.5, 0.7); if (q >= 1) { ell(x, F + 46, 20 + Math.sin(now * 2 + n), 9, 0, 0.1, Math.PI - 0.1); ink(LAMP, 0.7, 1); } });
      const n = Math.min(4, Math.floor(k)), X = k >= 5 ? 306 : S[n] - 18; one(X + 8 + (k >= 5 ? 6 : 0), F + 22, 7.5, 0.3 + 0.12 * k); wife(X - 14 + (k >= 5 ? 58 : 0), F + 26, 7.5, 0.3 + 0.12 * k); line(() => F + 41, 118, lerp(118, 292, old), 0.8, 2);
      if (old > 0 || k > 4) { const q = old * 5, m = Math.floor(q), xs = [104, ...S, 304], x = lerp(xs[m], xs[Math.min(6, m + 1)], q - m), y = F + 33 - Math.sin(Math.PI * (q - m)) * 7; light(x, y, 7, ORA, 1); seg(x + 9, y - 6, x + 11, y + 10, '214,178,130', 1, 1.6); }
    },
    /** 圣人走到最高的山顶了，金线还往上去，一直到星星里，他上不去了 */
    peak({ s, now }) {
      const F = 246, k = ramp(s, 0.2, 5), T = [186, 132], up = ramp(s, 4.4, 7.2); land(F); village(F, now, 235, 0.5); const M = [[-40, F], [12, 214], [44, 208], [78, 176], [104, 172], [136, 146], [158, 148], [186, 130], [212, 152], [236, 158], [268, 190], [306, 200], [342, 226], [396, F]]; path(M); g.closePath(); fill('#1a2747'); path(M); ink(PALE, 0.95, 1.5); for (const [a, b, c, d] of [[186, 132, 176, 190], [176, 190, 190, F], [136, 148, 122, 200], [236, 160, 246, 210], [78, 178, 66, 222], [306, 202, 312, 236]]) { seg(a, b, c, d, PALE, 0.4, 0.9); for (let n = 1; n < 6; n++) seg(lerp(a, c, n / 6), lerp(b, d, n / 6), lerp(a, c, n / 6) + 9, lerp(b, d, n / 6) + 11, PALE, 0.22, 0.7); }
      const P = [...bez(40, F + 14, 150, F - 8, 236, 208, 14), ...bez(236, 208, 268, 184, 180, 180, 12).slice(1), ...bez(180, 180, 130, 172, 168, 150, 10).slice(1), T]; path(P); ink(GOLD, 0.2, 7); path(P); ink(GOLD, 0.95, 2.2);
      const Q = bez(T[0], T[1] - 4, 330, 84, 226, 40, 40).concat(bez(226, 40, 150, 6, 262, -60, 30).slice(1)); Q.forEach(([x, y], n) => { if (n % 2 || n / Q.length > 0.3 + 0.7 * up) return; const q = 1 - n / Q.length; ell(x, y, 0.8 + q * 1.3, 0.8 + q * 1.3); fill(`rgba(${GOLD},${(0.45 + 0.5 * q) * (0.75 + 0.25 * Math.sin(now * 2 - n * 0.3))})`); }); glow(234, 8, 80, 60, GOLD, 0.4 * up);
      const m = k * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)), x = lerp(P[i][0], P[i + 1][0], m - i), y = lerp(P[i][1], P[i + 1][1], m - i), hop = k >= 1 ? Math.abs(Math.sin(cl((s - 5) / 2) * TAU)) * 8 : 0; sage(x, y - 9 - hop, 8.5, now);
    },
    /** 天地也有不周到的地方：这边太阳晒裂了地，那边大雪压住了田 */
    lack({ s, now }) {
      const F = 196, k = ramp(s, 0.3, 5.4); sky(1); const q0 = g.createLinearGradient(L, 0, 230, 0); q0.addColorStop(0, `rgba(196,110,60,${0.55 * k})`); q0.addColorStop(0.75, `rgba(196,110,60,${0.32 * k})`); q0.addColorStop(1, 'rgba(196,110,60,0)'); g.fillStyle = q0; g.fillRect(L, -300, 650, 900); hills(F, L, R, 0.7); ground(F);
      glow(82, 66, 120, 100, '255,190,110', 0.4 + 0.5 * k); ell(82, 66, 19, 19); fill('#ffd38a'); ink('255,232,180', 1, 1.4); for (let n = 0; n < 5; n++) { const y = F - 12 - n * 7, P = []; for (let x = -10; x < 180; x += 8) P.push([x, y + Math.sin(x * 0.09 + now * 2 + n) * 2]); path(P); ink('255,190,120', 0.22 * k, 1); }
      g.fillStyle = `rgba(120,78,48,${0.6 * k})`; g.fillRect(L, F, 230 - L, 500); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 20], x = L + a * (188 - L), y = F + 10 + b * 88, z = k * (8 + c * 12), P = [[x - z, y - z * 0.25], [x - z * 0.3, y + z * 0.2], [x + z * 0.3, y - z * 0.1], [x + z, y + z * 0.35]]; path(P); ink('20,14,14', 0.95 * k, 1.8); path([P[1], [x - z * 0.1, y + z * 0.75]]); ink('20,14,14', 0.95 * k, 1.5); }
      for (let n = 0; n < 7; n++) millet(24 + n * 23, F + 24, 0.95, now, (n % 2 ? 0.75 : -0.7) * k, 1 - 0.45 * k); hut(-40, F + 2, 1.1, 0.6); hut(-170, F + 2, 1.1, 0.6); hut(-310, F + 2, 1.1, 0.6);
      path([[204, F], [R, F], [R, 700], [226, 700], [214, 292], [226, 268], [206, 246], [216, 222]]); g.closePath(); fill(`rgba(206,220,246,${0.85 * k})`); for (let n = 0; n < 5; n++) seg(206, F + 14 + n * 17, R, F + 14 + n * 17, '120,140,190', 0.4 * k, 0.8);
      for (const x of [292, 420, 560, 700]) { hut(x, F + 3, 1.2, 0.5); if (k > 0.02) dim(k, () => { path([[x - 42, F - 22], [x - 21, F - 53], [x + 21, F - 53], [x + 42, F - 22], [x + 30, F - 27], [x + 14, F - 24], [x - 4, F - 28], [x - 22, F - 24]]); g.closePath(); fill('#e6edfb'); }); } for (const x of [246, 362, 490, 630, 770]) { seg(x, F + 3, x, F - 46, PALE, 0.95, 2.4); for (const [a, b] of [[-15, -58], [14, -56], [2, -66], [-10, -42], [11, -40]]) { seg(x, F + b * 0.55, x + a, F + b, PALE, 0.9, 1.4); dim(k, () => { ell(x + a, F + b - 1, 6, 2); fill('#e6edfb'); }); } }
      for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 100], y = mod(b * 300 + now * (16 + c * 14), 270) - 50; ell(214 + a * (R - 214) + Math.sin(now + n) * 5, y, 1 + c * 1.1, 1 + c * 1.1); fill(`rgba(236,242,255,${0.85 * k})`); }
      one(112, F + 56, 8, 0.25); one(142, F + 62, 7, 0.25); for (const [x, y, r] of [[312, F + 50, 8], [280, F + 58, 7]]) { glow(x, y, 34, 26, '40,58,110', 0.9 * k); one(x, y, r, 0.25); }
    },
    /** 天下缩成小小的一块地，连着它的天；金光从里面涨出来，四面八方都装不下 */
    great({ s, now }) {
      const k = ramp(s, 0.4, 6.2), z = lerp(1, 0.32, k), X = 200, Y = 168; g.fillStyle = '#0a1124'; g.fillRect(L, -400, R - L, 1100); sky(1);
      glow(X, Y, 140 + 560 * k, 90 + 330 * k, GOLD, 0.3 + 0.4 * k); for (let n = 0; n < 64; n++) { const [a, b, c] = RND[n + 120], q = (n / 64) * TAU + a * 0.08, t = mod(now * (0.08 + b * 0.05) + c, 1), r0 = (60 + t * 520) * (0.3 + 0.7 * k), r1 = r0 + 16 + 60 * t; seg(X + Math.cos(q) * r0, Y + Math.sin(q) * r0 * 0.8, X + Math.cos(q) * r1, Y + Math.sin(q) * r1 * 0.8, GOLD, 0.75 * Math.sin(Math.PI * t) * cl(k * 2), 1.3); }
      for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 40], t = mod(now * 0.05 + a, 1), q = b * TAU, r = 70 + t * 520; ell(X + Math.cos(q) * r, Y + Math.sin(q) * r * 0.56, 1 + c * 1.2, 1 + c * 1.2); fill(`rgba(${GOLD},${0.85 * Math.sin(Math.PI * t) * k})`); }
      at(X, Y, 0, () => { g.scale(z, z); path([[-290, 8], [290, 8], [370, 96], [-370, 96]]); g.closePath(); fill('#1d2a4c'); ink(PALE, 0.9, 1.6); for (let n = 1; n < 4; n++) seg(-290 - n * 20, 8 + n * 22, 290 + n * 20, 8 + n * 22, PALE, 0.25, 0.8);
        path([[-280, 10], [-236, -46], [-206, -20], [-170, -74], [-128, -18], [-96, 10]]); g.closePath(); fill('#22315a'); ink(PALE, 0.9, 1.4); path([[118, 10], [160, -40], [190, -14], [226, -62], [276, 10]]); g.closePath(); fill('#22315a'); ink(PALE, 0.9, 1.4); hall(0, 14, 0.92); for (const [x, y, q] of [[-88, 34, 0.9], [92, 32, 0.9], [-170, 40, 0.8], [176, 38, 0.8], [-40, 60, 0.9], [44, 62, 0.9]]) hut(x, y, q, 1); for (const [x, y] of [[-128, 44], [134, 42], [-226, 34], [234, 32], [0, 72], [-90, 66], [96, 64]]) tree(x, y, 1, now); });
    },
    /** 一粒谷子，剖成两半；半粒再剖成两半；剖到最后剩一点金光，刀碰上去也剖不开 */
    small({ s, now }) {
      const X = 200, Y = 158, F = 246; land(F); village(F, now, 215, 0.4); path([[70, F - 30], [330, F - 30], [356, F + 4], [44, F + 4]]); g.closePath(); fill('#3a3524'); ink(GOLD, 0.9, 1.3); for (let n = 1; n < 5; n++) seg(70 - n * 5, F - 30 + n * 7, 330 + n * 5, F - 30 + n * 7, GOLD, 0.25, 0.8);
      at(338, F - 8, -1.45, () => millet(0, 0, 2.3, now)); // 案上放着那一穗谷子
      const stage = s < 2.4 ? 0 : s < 4.8 ? 1 : 2, t = stage === 2 ? s - 4.8 : s - stage * 2.4, big = [62, 30, 0][stage], cut = ramp(t, stage ? 0.5 : 0.9, stage ? 1.2 : 1.6), apart = ramp(t, stage ? 1.1 : 1.45, 1.95), into = ramp(t, 1.9, 2.4);
      const half = (e, r, dx, a) => dim(a, () => { g.save(); g.beginPath(); g.rect(e < 0 ? X - 200 : X, Y - 120, 200, 240); g.restore(); g.beginPath(); g.ellipse(X + e * dx, Y, r * 0.78, r, 0, e < 0 ? Math.PI / 2 : -Math.PI / 2, e < 0 ? Math.PI * 1.5 : Math.PI / 2); g.closePath(); fill('#8a6428'); ink(RIPE, 1, 1.8); for (let n = 1; n < 4; n++) { g.beginPath(); g.ellipse(X + e * dx, Y, r * 0.78 * (n / 4), r * 0.94, 0, e < 0 ? Math.PI / 2 : -Math.PI / 2, e < 0 ? Math.PI * 1.5 : Math.PI / 2); ink(RIPE, 0.35, 0.9); } });
      if (stage < 2) { const r = big * lerp(0.94, 1, ramp(t, 0, 0.4)); for (const e of [-1, 1]) half(e, r, apart * (r * 0.5 + 14) + (e > 0 ? into * 60 : 0) - (e < 0 ? into * 20 : 0), e > 0 ? 1 - into : 1 - 0.6 * into); glow(X, Y, 60, 60, GOLD, 0.3 * apart); at(X, lerp(Y - r - 26, Y + r * 0.7, cut) - apart * 60, -0.5, () => knife(1 - apart * 0.8)); }
      // 旁边留着剖下来的
      if (stage > 0) for (const [x, r] of stage > 1 ? [[104, 13], [132, 8]] : [[104, 13]]) for (const e of [-1, 1]) { g.beginPath(); g.ellipse(x + e * 4, F - 22, r * 0.6, r * 0.8, 0, e < 0 ? Math.PI / 2 : -Math.PI / 2, e < 0 ? Math.PI * 1.5 : Math.PI / 2); g.closePath(); fill('#8a6428'); ink(RIPE, 0.95, 1); }
      if (stage === 2) { const hit = ramp(t, 0.5, 1.4), tap = hit >= 1 ? Math.max(0, Math.sin((s - 6.2) * 5)) * 7 * (s < 8 ? 1 : 0) : 0; glow(X, Y, 90, 90, GOLD, 0.85); light(X, Y, 5, GOLD, 1); at(X + 1, lerp(Y - 70, Y - 7, hit) - tap, -0.5, () => knife(1)); if (hit >= 1) for (let n = 0; n < 7; n++) { const q = -Math.PI * (0.08 + n * 0.14), r = 12 + 5 * Math.sin(now * 9 + n); seg(X + Math.cos(q) * 9, Y + Math.sin(q) * 9 + 2, X + Math.cos(q) * r, Y + Math.sin(q) * r + 2, LAMP, 0.9, 1.2); } }
    },
    /** 老鹰往天上飞，鱼在深水里跳；一条金线从水底连到天上 */
    odes({ s, now }) {
      const W = 168, k = ramp(s, 0.2, 6.4); sky(1.1); hills(W, L, R, 1); { const q = g.createLinearGradient(0, W, 0, 300); q.addColorStop(0, '#2a5288'); q.addColorStop(1, '#0c1730'); g.fillStyle = q; g.fillRect(L, W, R - L, 600); } seg(L, W, R, W, LAMP, 0.9, 1.5); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 10], y = W + 8 + b * 116, x = L + mod(a * 1240 + now * 8, R - L); seg(x, y, x + 10 + c * 16, y, LAMP, 0.4 - b * 0.22, 0.9); }
      for (const [x, h] of [[30, 34], [52, 26], [356, 30], [380, 38], [-80, 34], [-220, 30], [-350, 36], [480, 32], [610, 36], [740, 30]]) for (let m = 0; m < 3; m++) { g.beginPath(); g.moveTo(x + m * 6, 300); g.quadraticCurveTo(x + m * 6 + Math.sin(now + m) * 9, 280 - h * 0.4, x + m * 6 + Math.sin(now * 1.2 + m + x) * 8, 286 - h - m * 6); ink(LEAF, 0.7, 1.5); }
      const H = bez(40, 150, 150, 128, 268, 50, 40), i = k * 39, a = Math.floor(i), hx = lerp(H[a][0], H[Math.min(40, a + 1)][0], i - a), hy = lerp(H[a][1], H[Math.min(40, a + 1)][1], i - a); path(H.slice(0, a + 1)); ink(GOLD, 0.45, 1.4); glow(hx, hy, 70, 56, GOLD, 0.45); hawk(hx, hy, 0.98, now * (k < 1 ? 5 : 1.4));
      // 鱼：跃出水面又落回去；底下还有几条
      const j = mod(s * 0.42 + 0.05, 1), end = s >= 8.4, q = end ? 0.42 : j, fx = 92 + q * 128, fy = W + 34 - Math.sin(Math.PI * q) * 74, rot = lerp(-1, 1, q); if (fy < W + 8) for (const x of [106, 206]) for (let n = 0; n < 2; n++) { ell(x, W + 1, 12 + n * 10, 3 + n * 2); ink(LAMP, 0.8 - n * 0.35, 1.1); } glow(fx, fy, 50, 40, GOLD, 0.35); carp(fx, fy, 0.95, rot, now * 9); for (const [x, y, z, v] of [[250, 226, 0.75, 14], [120, 258, 0.9, 11], [320, 262, 0.7, 16], [-120, 230, 0.9, 12], [-280, 256, 0.8, 13], [520, 236, 0.85, 12], [680, 258, 0.8, 15]]) { const X = x + Math.sin(now * 0.4 + y) * v; carp(X, y + Math.sin(now + x) * 3, z, 0, now * 6 + x, 0.9); } glow(200, 276, 220, 40, GOLD, 0.35 * k);
    },
    /** 夫妇的家：一灶火、一锅饭，两个人对面坐着，中间那点金光亮起来 */
    hearth({ s, now }) {
      const F = 228, k = ramp(s, 1, 5.6); land(F); village(F, now, 215, 0.35 + 0.3 * k); home(200, F, 124, 112); mat(132, F - 3, 30); mat(268, F - 3, 30); pot(92, F - 2, 30, 1); basket(306, F - 2, 12); ding(200, F - 6, 38); flame(200, F - 3, 0.95, now); glow(200, F - 28, lerp(60, 170, k), lerp(50, 110, k), GOLD, 0.3 + 0.4 * k);
      for (const e of [-1, 0, 1]) { g.beginPath(); for (let q = 0; q < 26; q += 2) g.lineTo(200 + e * 9 + Math.sin(q * 0.35 + now * 1.8 + e) * 3, F - 52 - q); ink(LAMP, 0.55, 1.1); } one(132, F - 18, 9.5, 0.2 + 0.8 * k); wife(268, F - 18, 9.5, 0.2 + 0.8 * k); const A = part(bez(142, F - 22, 200, F - 88, 258, F - 22), k); path(A); ink(GOLD, 0.25 * k, 7); path(A); ink(GOLD, 0.95 * k, 2);
    },
    /** 从这一家的窗里出来，亮到田里、村里、河上、山上，一直亮到星星 */
    all({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 7.6), X = 200, reach = k * 760; sky(1.1); hills(F, L, R, 0.9); path([[20, F], [62, 160], [88, 172], [128, 118], [166, 168], [190, F]]); g.closePath(); fill('#1a2747'); ink(PALE, 0.9, 1.4); path([[232, F], [268, 156], [292, 170], [330, 126], [376, F]]); g.closePath(); fill('#1a2747'); ink(PALE, 0.9, 1.4); ground(F); g.beginPath(); g.rect(L, F + 52, R - L, 20); fill('#27497c'); for (let n = 0; n < 50; n++) { const x = L + mod(n * 25 + now * 9, R - L); seg(x, F + 56 + (n % 3) * 5, x + 12, F + 56 + (n % 3) * 5, cl((reach - Math.abs(x - X)) / 60) > 0.5 ? GOLD : LAMP, 0.65, 1); }
      glow(X, F - 10, 60 + reach * 0.9, 40 + reach * 0.5, GOLD, 0.55); const on = (x, y) => cl((reach - Math.hypot(x - X, (y - F) * 1.6)) / 70);
      // 山脊、地面、星星，一样一样变金
      for (const P of [[[20, F], [62, 160], [88, 172], [128, 118], [166, 168], [190, F]], [[232, F], [268, 156], [292, 170], [330, 126], [376, F]]]) P.slice(1).forEach(([x, y], n) => { const [a, b] = P[n]; for (let m = 0; m < 6; m++) seg(lerp(a, x, m / 6), lerp(b, y, m / 6), lerp(a, x, (m + 1) / 6), lerp(b, y, (m + 1) / 6), GOLD, on(lerp(a, x, m / 6), lerp(b, y, m / 6)), 2); });
      seg(X - reach, F, X + reach, F, GOLD, 0.9, 1.8); for (const [x, q] of [[66, 0.9], [130, 0.8], [282, 0.85], [346, 0.95], [-20, 0.9], [-120, 0.9], [-230, 0.8], [-350, 0.9], [430, 0.85], [540, 0.9], [660, 0.85], [770, 0.9]]) { hut(x, F + 6, q, 0.08 + 0.92 * on(x, F)); one(x + 28 * q, F + 18, 4.6, 0.1 + 0.9 * on(x, F)); } for (const x of [98, 312, 20, -70, 480, 600]) tree(x, F + 4, 0.95, now); for (let n = 0; n < 60; n++) { const x = L + n * 20.6; millet(x, F + 46, 0.75, now); if (on(x, F + 40) > 0.4) { ell(x + 4, F + 29, 1.5, 1.5); fill(`rgba(${GOLD},${on(x, F + 40)})`); } }
      for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 200], x = L + a * (R - L), y = -70 + b * 178, o = on(x, y); if (o > 0) { const r = (1 + c * 1.5) * o; light(x, y, r, GOLD, o * (0.65 + 0.35 * Math.sin(now * 2 + n))); } }
      hut(X, F + 8, 1.5, 1); one(X - 34, F + 24, 6.5, 1); wife(X + 36, F + 24, 6.5, 1);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
