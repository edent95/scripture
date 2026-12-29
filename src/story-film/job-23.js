// 《约伯记》第 23 章的画面：约伯想找到上帝当面讲理，前后左右都找不到。上帝只画上面的暖白光；找不到的时候画面里就没有这道光。
// 共用的画法在 job-19.js 的 jobMore。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIPHAZ, HOLY, RED } from './job-kit.js';
import { CLAYLINE, DARK, RND, jobMore, mod } from './job-19.js';

export const BEATS = [
  { at: '我诉的苦还是带着反抗', set: 'talk', dur: 5.5, p: {} },
  { at: '能走到他的座位前', set: 'seek', dur: 7.5, p: {} },
  { at: '把我的案子摆出来', set: 'case', dur: 7, p: { lay: 1 } },
  { at: '他用什么话回答我', set: 'case', dur: 6.5, p: { lay: 1, ans: 1 } },
  { at: '用大能力压着我', set: 'power', dur: 8, p: {} },
  { at: '正直的人可以和他对质', set: 'level', dur: 7, p: {} },
  { at: '我往前走，他不在那里', set: 'cross', dur: 8, p: { fb: 1 } },
  { at: '他在左边做事', set: 'cross', dur: 8, p: { fb: 1, lr: 1 } },
  { at: '像金子一样', set: 'gold', dur: 8, p: {} },
  { at: '紧跟着他的脚步', set: 'steps', dur: 7, p: {} },
  { at: '我珍藏他口中的话', set: 'store', dur: 7, p: {} },
  { at: '谁能叫他回头', set: 'onemind', dur: 7, p: {} },
  { at: '他那里还有很多', set: 'decreed', dur: 7.5, p: {} },
  { at: '我在他面前惊慌', set: 'dread', dur: 6.5, p: {} },
  { at: '使我的心发软', set: 'wax', dur: 7, p: {} },
  { at: '黑暗没有叫我闭口', set: 'dark', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { case: { lay: 0, ans: 0 }, cross: { fb: 0, lr: 0 } }[b.set] ?? {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, jar } = K;
  const { wild, box, fire, beam, dashes, glow, bez, part, along, soul, circle, above, scale, bowl, marks, dim, room, wall } = jobMore(K);
  /** 泥板：四角圆的一块，上面只有划痕，认不出字。中间 (x, y) */
  const tablet = (x, y, w, n, a = 1) => at(x, y, (RND[n + 2][0] - 0.5) * 0.24, () => dim(a, () => { g.beginPath(); g.roundRect(-w / 2, -w * 0.62, w, w * 1.24, w * 0.16); fill('#7a5a44'); ink(CLAYLINE, 1, 1.3); marks(w * 0.36, -w * 0.4, w * 0.72, 5, w * 0.2, 1, '48,30,22', 1, w * 0.085, 1); }));
  const prints = (P, k, c, n = 12, z = 1) => { for (let m = 0; m < n; m++) { const u = (m + 0.5) / n; if (u > k) break; const [x, y] = along(P, u), [x2, y2] = along(P, Math.min(1, u + 0.03)), t = Math.atan2(y2 - y, x2 - x); at(x - Math.sin(t) * 5 * (m % 2 ? 1 : -1) * z, y + Math.cos(t) * 3 * (m % 2 ? 1 : -1) * z, t, () => { ell(0, 0, 4.2 * z, 1.9 * z); fill(`rgba(${c},0.85)`); ell(-5.4 * z, 0, 1.7 * z, 1.4 * z); fill(`rgba(${c},0.85)`); }); } };

  return {
    talk({ now }) { K.sky(0.9); K.hills(214, L, R, 0.7); circle(now, { who: 1 }); },
    seek({ s, now }) {
      const F = 128, k = ramp(s, 0.4, 6.4); wild(F, { n: 70, clear: 0.8 }); // 许多条路分出去，他一条一条找，每条都断在黑里；他想去的座位只在心里亮着
      const P = [bez(200, 262, 150, 210, 52, 196, 24), bez(200, 262, 172, 190, 122, 146, 24), bez(200, 262, 232, 190, 282, 148, 24), bez(200, 262, 262, 214, 352, 200, 24)]; for (const q of P) { path(q); ink('58,70,110', 1, 13); path(q); ink('38,48,82', 1, 10.5); } for (const q of P) { const [x, y] = q.at(-1); glow(x, y, 46, 30, '5,8,18', 1); }
      const m = Math.min(3, Math.floor(k * 4)), u = k * 4 - m, go = k >= 0.999 ? 0 : Math.sin(Math.PI * cl(u)); for (let n = 0; n < 4; n++) prints(P[n], n < m || k >= 0.999 ? 0.84 : n === m ? cl(u * 2) * 0.84 : 0, GOLD, 9, 0.8); for (let n = 0; n < 4; n++) if (n < m || k >= 0.999) { const [x, y] = along(P[n], 0.94); g.save(); g.setLineDash([3, 4]); ring(x, y, 8, ASH, 0.85, 1.2); g.restore(); } const [x, y] = along(P[m], go * 0.86); soul(x, y, 8.5, GOLD, now);
      // 座位：几级台阶，上面只有光
      const a = 0.45 + 0.15 * Math.sin(now * 1.2); dim(a, () => { glow(200, 52, 90, 46, HOLY, 0.9); for (let n = 0; n < 4; n++) { g.save(); g.setLineDash([5, 4]); g.beginPath(); g.rect(200 - 26 - n * 13, 64 + n * 9, 52 + n * 26, 9); ink(HOLY, 1, 1.3); g.restore(); } });
    },
    case({ now, p }) {
      const F = 196; wild(F); above(0.62 + 0.3 * p.ans, 200, 200); const T = [[92, 226], [130, 240], [170, 230], [232, 230], [272, 240], [312, 226]]; for (const [n, [x, y]] of T.entries()) { const q = cl(p.lay * 2.2 - n * 0.22); if (q > 0.01) tablet(lerp(200, x, q), lerp(200, y, q) - Math.sin(Math.PI * q) * 22, 27, n, cl(q * 3)); } soul(200, 196, 8.5, GOLD, now, { talk: 0.8 * p.lay * (1 - p.ans) });
      if (p.ans > 0.01) for (const [n, [x, y]] of T.entries()) { const Q = bez(lerp(200, x, 0.55), -60, lerp(200, x, 0.7), 110, x, y - 20, 24); path(part(Q, cl(p.ans * 1.6 - Math.abs(n - 2.5) * 0.14))); ink(HOLY, 0.16, 1.2); for (let m = 0; m < 5; m++) { const u = mod(now * 0.2 + m / 5 + n * 0.17, 1); if (u < p.ans * 1.2) light(...along(Q, u), 2.5, HOLY, 0.95 * Math.sin(Math.PI * u)); } glow(x, y, 26 * p.ans, 28 * p.ans, HOLY, 0.7 * p.ans); } glow(200, 190, 60 * p.ans, 50 * p.ans, HOLY, 0.5 * p.ans);
    },
    power({ s, now }) {
      const F = 210, d = ramp(s, 0.3, 2.4), o = ramp(s, 3.4, 6.4), q = d * (1 - o); wild(F); // 先是像山一样压下来；后来压着的收了回去，光弯下来靠近他
      const y = lerp(-60, 128, q); K.clouds(0.5 * q); path([[L, -420], [R, -420], [R, y - 60], [420, y - 34], [330, y - 12], [262, y + 14], [200, y + 26], [140, y + 14], [70, y - 12], [-20, y - 34], [L, y - 60]]); g.closePath(); dim(q, () => { fill('#2b3350'); ink(HOLY, 0.9, 2); for (let n = 1; n < 6; n++) { path([[L, y - 60 - n * 20], [70, y - 12 - n * 18], [200, y + 26 - n * 20], [330, y - 12 - n * 18], [R, y - 60 - n * 20]]); ink(PALE, 0.32, 1); } }); above(0.95 * o, 200, 210); if (q > 0.1) for (const x of [150, 200, 250]) for (let n = 0; n < 2; n++) seg(x, y + 26 + n * 9, x, y + 31 + n * 9, RED, 0.8 * q, 1.6);
      soul(200, lerp(200, 206, q), lerp(8.5, 5.5, q), GOLD, now, { talk: o * 0.9 }); glow(200, 150, 84 * o, 66 * o, HOLY, 0.65 * o); if (o > 0.05) for (let n = 0; n < 9; n++) { const u = mod(now * 0.16 + n / 9, 1); light(200 + (RND[n][0] - 0.5) * 34 * u, lerp(192, 60, u), 2.2, GOLD, o * Math.sin(Math.PI * u)); }
    },
    level({ s, now }) {
      const F = 218, k = ramp(s, 0.4, 3.4), f = ramp(s, 3.6, 6.2); wild(F); above(0.75, 270, 214); const t = lerp(0.34, 0, k) + Math.sin(now * 1.5) * 0.012, [a, b] = scale(200, 92, 84, t); light(a[0], a[1] - 7, 8, GOLD, 1); glow(b[0], b[1] - 10, 38, 30, HOLY, 1); glow(b[0], b[1] - 8, 16, 14, HOLY, 1);
      // 原来拴着他的绳子断了，落在地上：官司了结
      box(48, 208, 9, 38, '#6a4c38', CLAYLINE, 1, 1.2); const rope = (Q) => { path(Q); ink('70,48,40', 1, 4.2); path(Q); ink(CLAYLINE, 1, 1.9); }; if (f < 0.12) rope(bez(53, 216, 72, 214, a[0] - 6, a[1] + 8, 16)); else { rope(bez(53, 216, lerp(66, 58, f), 214, lerp(78, 64, f), lerp(180, 238, f), 14)); rope([...bez(lerp(96, 92, f), lerp(170, 240, f), 110, lerp(160, 226, f), 122, lerp(160, 242, f), 12), ...bez(123, lerp(160, 242, f), 136, lerp(160, 254, f), 150, lerp(150, 238, f), 12)]); } ell(52.5, 216, 6.5, 3); ink(CLAYLINE, 1, 2);
    },
    cross({ now, p }) {
      const F = 104; wild(F, { n: 70, clear: 0.7 }); path([[192, F], [208, F], [262, 330], [138, 330]]); g.closePath(); fill('#2b3558'); path([[L, 162], [R, 162], [R, 192], [L, 192]]); g.closePath(); fill('#2b3558'); for (const e of [-1, 1]) { seg(200 + e * 8, F, 200 + e * 21, 162, PALE, 0.55, 1.1); seg(200 + e * 28, 192, 200 + e * 62, 330, PALE, 0.55, 1.1); seg(200 + e * 21, 162, e < 0 ? L : R, 162, PALE, 0.55, 1.1); seg(200 + e * 28, 192, e < 0 ? L : R, 192, PALE, 0.55, 1.1); }
      const ends = [[200, 116, 0.55], [200, 248, 1.15], [58, 177, 0.85], [342, 177, 0.85]], prog = [cl(p.fb * 2.1), cl(p.fb * 2.1 - 1.05), cl(p.lr * 2.1), cl(p.lr * 2.1 - 1.05)]; let me = [200, 177]; for (const [n, [x, y, z]] of ends.entries()) { const q = prog[n], P = [[200, 177], [x, y]]; if (q <= 0.01) continue; prints(P, cl(q * 1.7) * 0.82, GOLD, 7, z); if (q > 0.5) { const a = cl(q * 4 - 2); g.save(); g.setLineDash([4, 4]); ell(x, y, 15 * z, 9 * z); ink(ASH, a, 1.6); g.restore(); } if (q < 1) me = along(P, Math.sin(Math.PI * q)); }
      // 他找左边的时候，光刚好在右边的山后；转过去，又不见了
      const h = cl(p.lr * 1.6), hx = lerp(16, 384, cl(p.lr * 2.1 - 0.7)); glow(hx, F - 4, 54, 34, HOLY, 0.75 * Math.sin(Math.PI * h) * (p.lr < 0.99 ? 1 : 0)); soul(...me, 8.5, GOLD, now); for (const [x, y] of ends) void x, y;
    },
    gold({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 5), o = ramp(s, 5, 7.4); wild(F, { clear: 0.8 }); 
      // 泥炉剖开看：炭火上一只坩埚，杂质一点点烧掉，金子亮出来
      path([[112, F + 8], [104, 168], [118, 122], [150, 96], [176, 88], [176, 100], [226, 100], [226, 88], [252, 96], [284, 122], [298, 168], [290, F + 8]]); g.closePath(); fill('#5b4138'); ink(CLAYLINE, 1, 1.8); path([[134, F + 6], [128, 168], [140, 134], [166, 112], [236, 112], [262, 134], [274, 168], [268, F + 6]]); g.closePath(); fill('#160d10'); ink(CLAYLINE, 0.7, 1.2); g.save(); path([[134, F + 6], [128, 168], [140, 134], [166, 112], [236, 112], [262, 134], [274, 168], [268, F + 6]]); g.closePath(); g.clip(); glow(201, 200, 100, 70, RED, 0.85); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 40]; ell(134 + a * 134, 192 + b * 22, 5.4, 4); fill(c > 0.5 ? '#c4502e' : '#3a2220'); ink(ELIPHAZ, 0.4 + 0.5 * Math.abs(Math.sin(now * 2 + n)), 0.9); } for (const [x, w, h] of [[150, 22, 54], [176, 24, 44], [226, 24, 46], [252, 22, 56]]) fire(x, 200, w, h * (0.8 + 0.2 * k), now, 0.9); g.restore();
      for (const x of [170, 216]) box(x, 184, 16, 24, '#4a342c', CLAYLINE, 0.9, 1.1); path([[166, 146], [174, 186], [228, 186], [236, 146]]); g.closePath(); fill('#7a5a48'); ink('255,214,170', 1, 1.7); const lv = 154; g.beginPath(); g.ellipse(201, lv, 31, 7, 0, 0, TAU); fill(k > 0.55 ? '#f0bd4e' : '#8a6a3c'); g.globalAlpha = k; g.beginPath(); g.ellipse(201, lv, 31, 7, 0, 0, TAU); fill('#ffd873'); g.globalAlpha = 1; ink('255,240,196', 1, 1.4); for (let n = 0; n < 13; n++) { const [a, b, c] = RND[n + 81], q = cl(k * 1.7 - c * 0.7); if (q < 1) { ell(201 + (a - 0.5) * 48, lv + (b - 0.5) * 7 - q * 44, 3.2 * (1 - q * 0.5), 1.9); fill(`rgba(64,54,58,${1 - q})`); } } glow(201, lv - 4, 70, 46, GOLD, 0.8 * k);
      path([[298, 196], [352, 212], [350, 221], [296, 206]]); g.closePath(); fill('#6a4c38'); ink(CLAYLINE, 1, 1.3); // 吹火的陶管
      if (o > 0.01) { const y = lerp(150, 58, o); glow(201, y, 100 * o, 80 * o, GOLD, 0.8 * o); soul(201, y, 7 + 5 * o, GOLD, now); }
    },
    steps({ s, now }) {
      const F = 116, k = ramp(s, 0.3, 6); wild(F, { n: 80 }); const P = [...bez(-60, 296, 140, 268, 168, 204, 18), ...bez(170, 199, 184, 152, 268, 146, 16), ...bez(274, 145, 330, 140, 330, F + 2, 12)]; path(P); ink('58,72,116', 1, 27); path(P); ink('36,46,82', 1, 24);
      glow(330, F - 6, 90, 52, HOLY, 0.85); prints(P, 1, HOLY, 17, 1.05); const u = 0.62 * k; for (let m = 0; m < 17; m++) { const v = (m + 0.5) / 17; if (v < u) { const [x, y] = along(P, v); const [x2, y2] = along(P, v + 0.03), t = Math.atan2(y2 - y, x2 - x), e = m % 2 ? 1 : -1; at(x - Math.sin(t) * 5 * e, y + Math.cos(t) * 3 * e, t, () => { glow(0, 0, 13, 9, GOLD, 0.7); ell(0, 0, 5.2, 2.5); fill('#ffd873'); ell(-6.4, 0, 2.2, 1.9); fill('#ffd873'); }); } } const [x, y] = along(P, u); soul(x, y - 3, 9, GOLD, now);
    },
    store({ s, now }) {
      const F = 204, k = ramp(s, 0.5, 5.4); room(F, now); box(60, 192, 280, 9, '#5a4434', CLAYLINE, 1, 1.3); for (const x of [78, 314]) box(x, 201, 9, 38, '#4a382e', CLAYLINE, 0.8, 1);
      // 左边大罐里收着一点点光；右边自己的那碗饭没有动过
      const J = () => { g.beginPath(); g.moveTo(120, 100); g.lineTo(124, 114); g.bezierCurveTo(84, 126, 86, 180, 118, 192); g.lineTo(168, 192); g.bezierCurveTo(200, 180, 202, 126, 162, 114); g.lineTo(166, 100); g.closePath(); }; J(); fill('#3f2f30'); glow(143, 156, 92 * k, 74 * k, HOLY, 0.65 * k); g.save(); J(); g.clip(); for (let n = 0; n < 46 * k; n++) { const [a, b, c] = RND[n + 160], x = 143 + (a - 0.5) * 92 + Math.sin(now * 0.7 + n) * 2, y = 188 - (n / 46) * 62 - b * 12 + Math.sin(now * 0.9 + n * 2) * 2; light(x, y, 1.2 + c * 2, HOLY, 0.65 + 0.35 * Math.sin(now * 1.5 + n)); } g.restore(); J(); ink(CLAYLINE, 1, 2); seg(118, 100, 168, 100, GOLD, 1, 2.4);
      for (let n = 0; n < 7; n++) { const u = mod(now * 0.22 + n / 7, 1); if (k < 0.99 || n < 3) light(143 + Math.sin(n * 2 + u * 4) * 22 * (1 - u), lerp(30, 118, u), 3.2, HOLY, 0.95 * Math.sin(Math.PI * u)); } bowl(272, 192, 19, 0.85, '#d6b98a'); for (const [x, y] of [[300, 188], [312, 189]]) { ell(x, y, 11, 4); fill('#c99a58'); ink('255,226,158', 1, 1); } soul(212, 178, 8, GOLD, now);
    },
    onemind({ s, now }) {
      const F = 186, k = ramp(s, 0.4, 6); wild(F, { n: 60 }); const y = 126, X = lerp(-60, 470, k); // 一道光直直地过去，路上的东西一样也拦不住它
      const G = g.createLinearGradient(L, 0, X, 0); G.addColorStop(0, `rgba(${HOLY},0.25)`); G.addColorStop(1, `rgba(${HOLY},0.95)`); g.fillStyle = G; g.fillRect(L, y - 7, X - L, 14); g.fillStyle = `rgba(${HOLY},0.2)`; g.fillRect(L, y - 15, X - L, 30); glow(X, y, 74, 54, HOLY, 1); for (let n = 0; n < 9; n++) { const u = mod(now * 0.5 + n / 9, 1); seg(L + u * (X - L), y + (n % 3 - 1) * 4, L + u * (X - L) - 34, y + (n % 3 - 1) * 4, HOLY, 0.95, 1.4); }
      for (const [n, x] of [70, 176, 282].entries()) { const hit = cl((X - x - 12) / 50); wall(x, F + 24, 45, lerp(118, 60, cl(hit * 3)), 1); if (hit > 0.3) { path([[x, 150], [x + 9, 144], [x + 16, 151], [x + 28, 145], [x + 36, 152], [x + 45, 147]]); ink(CLAYLINE, 1, 1.5); } for (let m = 0; m < 11; m++) { const [a, b, c] = RND[n * 9 + m + 30]; if (hit > 0.02) at(x + 40 + a * 46 * hit, lerp(y + (b - 0.5) * 40, F + 24 + c * 14, hit * hit), a * 4 + hit * 2, () => box(-6, -3, 12, 6, '#55433f', CLAYLINE, 0.9, 0.9)); } } soul(150, 238, 7, GOLD, now, { a: 0.9 });
    },
    decreed({ s, now }) {
      const F = 112, k = ramp(s, 0.4, 5); wild(F, { n: 50 }); glow(300, F - 10, 170, 74, HOLY, 0.85); const N = 11; // 石头一块接一块从光里排过来，排到他跟前；后面还有数不完的
      for (let n = 0; n < N; n++) { const u = (n + 1) / N, z = u ** 1.7, x = lerp(300, 142, u ** 1.3) + Math.sin(u * 5) * 20, y = F + 7 + z * 122, on = cl(k * 1.25 * N - n), w = 5 + z * 34; if (on <= 0.01) continue; dim(on, () => { path([[x - w, y], [x - w * 0.8, y - w * 0.22], [x + w * 0.74, y - w * 0.25], [x + w, y - 1], [x + w * 0.94, y + w * 0.14], [x - w * 0.94, y + w * 0.16]]); g.closePath(); fill(n > N - 2 ? '#5a5a6c' : '#39415e'); ink(n > N - 2 ? HOLY : PALE, 1, 1.4); seg(x - w, y, x + w, y - 2, PALE, 0.5, 0.9); }); }
      for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 120], x = 180 + a * 260, y = F + 5 + b * 17, w = 3 + b * 5; dim(ramp(s, 4, 6.8), () => { path([[x - w, y + w * 0.4], [x - w * 0.8, y - w * 0.5], [x + w * 0.8, y - w * 0.5], [x + w, y + w * 0.4]]); g.closePath(); fill('#39415e'); ink(HOLY, 0.8, 1); }); } soul(74, 238, 8.5, GOLD, now);
    },
    dread({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 4), t = Math.sin(now * 14) * 1.5 * k; wild(F); above(1.0 * k, 200, 214); glow(200, 20, 300 * k, 150 * k, HOLY, 0.85 * k); for (let n = 0; n < 17; n++) { const a = Math.PI * (n + 0.5) / 17, r = 130 + (n % 2) * 24; seg(200 + Math.cos(a) * 84, 6 + Math.sin(a) * 60, 200 + Math.cos(a) * r, 6 + Math.sin(a) * r * 0.76, HOLY, 0.6 * k, 1.6); }
      soul(200 + t, lerp(200, 218, k), lerp(8.5, 5.2, k), GOLD, now); for (const e of [-1, 1]) for (const d of [12, 17]) { g.beginPath(); g.arc(200 + t, 218, d, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(GOLD, 0.8 * k, 1.3); }
    },
    wax({ s, now }) {
      const F = 198, k = ramp(s, 0.8, 5.8); wild(F); above(0.95, 200, 200); 
      // 一块蜡在光底下化软、塌下去，流到石头边上
      path([[118, 246], [126, 208], [150, 198], [252, 197], [278, 210], [288, 246]]); g.closePath(); fill('#39415e'); ink(PALE, 1, 1.6); path([[150, 198], [160, 222], [148, 244]]); ink(PALE, 0.4, 0.9); const h = lerp(64, 17, k), w = lerp(25, 47, k), y = 199; g.beginPath(); g.moveTo(200 - w, y); g.bezierCurveTo(200 - w * lerp(1, 0.96, k), y - h * 0.7, 200 - w * lerp(0.3, 0.5, k), y - h * 0.9, 200 - lerp(7, 0, k), y - h); g.bezierCurveTo(200 + w * lerp(0.25, 0.5, k), y - h, 200 + w * lerp(0.6, 1, k), y - h * 0.6, 200 + w, y); g.closePath(); fill('#d9a94c'); ink('255,236,180', 1, 1.8); g.beginPath(); g.arc(200 - w * 0.25, y - h * 0.45, h * 0.28, 2.4, 4.4); ink('255,248,220', 0.9, 1.6);
      for (const [n, [x, d]] of [[162, 26], [182, 14], [224, 34], [242, 18]].entries()) { const q = cl(k * 1.7 - 0.5 - n * 0.08) * d; if (q > 1) { path([[x - 4, y - 2], [x - 3.4, y + q], [x + 3.4, y + q], [x + 4, y - 2]]); g.closePath(); fill('#d9a94c'); ell(x, y + q, 4.3, 5); fill('#d9a94c'); ink('255,236,180', 1, 1); } } glow(200, y - 14, 90, 56, GOLD, 0.55); soul(330, 222, 7, GOLD, now, { a: lerp(1, 0.65, k) });
    },
    dark({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3.4), t = ramp(s, 2.8, 5); wild(F, { clear: 0.6 }); const q = g.createRadialGradient(200, 196, lerp(300, 26, k), 200, 196, lerp(700, 150, k)); q.addColorStop(0, 'rgba(1,2,6,0)'); q.addColorStop(1, `rgba(1,2,6,${0.97 * k})`); g.fillStyle = q; g.fillRect(L, -420, R - L, 1200); // 黑暗围到身边，他的声音还是一圈圈传出去
      for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU, P = []; for (let u = 0; u <= 1; u += 0.1) { const r = lerp(330, 92, k) + u * 120; P.push([200 + Math.cos(a + u * 0.4 + Math.sin(now * 0.6 + n) * 0.05) * r, 196 + Math.sin(a + u * 0.4) * r * 0.72]); } path(P); ink(PALE, 0.14 * k, 1.4); } soul(200, 200, 9, GOLD, now); for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 220], u = mod(now * (0.1 + b * 0.05) + c, 1), th = -Math.PI * (0.04 + a * 0.92), d = 14 + u * (110 + b * 90), x = 200 + Math.cos(th) * d, y = 200 + Math.sin(th) * d * 0.92, q = t * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.12)); seg(x, y, 200 + Math.cos(th) * (d - 9 - u * 8), 200 + Math.sin(th) * (d - 9 - u * 8) * 0.92, GOLD, 0.8 * q, 1.5); light(x, y, 1.7 + c * 1.1, GOLD, q); } glow(200, 190, 210 * t, 160 * t, GOLD, 0.3 * t);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
