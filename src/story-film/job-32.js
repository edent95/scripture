// 《约伯记》第 32 章的画面：三个朋友没话了，年轻人以利户开口。画他自己举的比方：老人的年岁、全能者的气息、走掉的话、快要胀裂的皮袋。
// 光色见 job-kit.js：约伯 金，三个朋友 橙、青、淡紫，以利户 淡绿、小一点，上帝 上面来的暖白光。
// 第 32–37 章（都是以利户在说）共用的画法也写在这里：eli(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ASH, BILDAD, ELIHU, ELIPHAZ, FRIENDS, HOLY, RED, ZOPHAR, jobProps } from './job-kit.js';
import { props as things } from './analects-kit.js';
import { props as nature } from './genesis-kit.js';

export const EA = (() => { const r = seeded(977); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
export const emod = (a, m) => ((a % m) + m) % m;
export const solo = (beats) => Object.fromEntries(beats.map((b) => [b.set, {}]));

export function eli(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const J = jobProps(K), T = things(K), N = nature(K), { glow, dim, ground, bez, part, along } = J;
  /** 只画看得见的一段：watch 把每个布景包一层，记下中间到边有多远；画板外的云、屋、雨、草木就跳过，手机省一大半 */
  let far = 640; const seen = (x, m = 0) => Math.abs(x - 200) < far + m;
  const watch = (S) => Object.fromEntries(Object.entries(S).map(([k, f]) => [k, (o) => { far = o.half ?? 640; f(o); }]));
  /** 夜空、远山、平地 */
  const field = (F, clear = 0.95, hill = 0.85) => { sky(clear); if (hill) hills(F - 3, L, R, hill); ground(F); };
  const line = (P, k, c, a = 0.9, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  /** 说出去的一句话：一串小点沿着折线走，k 走到哪里 */
  const words = (P, now, k, c, n = 5, r = 2.4, a = 1) => { for (let m = 0; m < n; m++) { const u = k - m * 0.07; if (u > 0 && u <= 1) light(...along(P, u), r * (1 - m * 0.11), c, a); } };
  /** 云：底边平、顶上一团一团。中心 (x, y)，半宽 w；lit 里面透出多少光 */
  const cloud = (x, y, w, { a = 1, lit = 0, c = HOLY, dark = '#141d38' } = {}) => seen(x, w * 1.5) && dim(a, () => {
    if (lit > 0.01) glow(x, y, w * 1.25, w * 0.7, c, lit * 0.8);
    const P = [[-0.72, 0.02, 0.3], [0.7, 0.04, 0.32], [-0.36, -0.13, 0.36], [0.36, -0.12, 0.37], [0, -0.22, 0.42]];
    for (const pass of [0, 1]) for (const [u, v, r] of P) { ell(x + u * w, y + v * w, r * w, r * w * 0.66); if (pass) fill(dark); else ink(lit > 0.3 ? c : PALE, 0.6 + lit * 0.4, 2.2); }
    for (const [u, v, r] of P) for (let n = 1; n < 4; n++) { ell(x + u * w, y + v * w, r * w * (1 - n * 0.2), r * w * 0.66 * (1 - n * 0.2), 0, Math.PI * 1.1, Math.PI * 1.75); ink(lit > 0.3 ? c : PALE, 0.34 - n * 0.06, 0.7); }
  });
  /** 一整排云，铺满左右。y 高低，v 往右漂多快，lit(n) 第几朵亮多少 */
  const bank = (y, w, now, { a = 1, v = 3, seed = 0, lit = () => 0, dark = '#141d38' } = {}) => { const gap = w * 1.25, n = Math.ceil((R - L + w * 4) / gap), W = n * gap; for (let m = 0; m < n; m++) { const [p, q, z] = EA[(m + seed) % 400], x = L - w * 2 + emod(m * gap + p * gap * 0.5 + now * v, W); cloud(x, y + (q - 0.5) * w * 0.5, w * (0.75 + z * 0.5), { a, lit: lit(m, x), dark }); } };
  /** 闪电：从 (x0, y0) 到 (x1, y1)，k 劈下来多少 */
  const bolt = (x0, y0, x1, y1, seed, k = 1, a = 1, w = 2.2) => { if (k <= 0.02 || a <= 0.01) return; const n = 11, P = Array.from({ length: n + 1 }, (_, m) => { const e = m && m < n ? (EA[(seed * 13 + m) % 400][0] - 0.5) * 30 : 0; return [lerp(x0, x1, m / n) + e, lerp(y0, y1, m / n) + (m % 2 ? 4 : -2)]; }), Q = part(P, k); path(Q); ink(HOLY, 0.22 * a, w * 5); path(Q); ink('255,250,232', a, w); for (const b of [4, 7]) if (k * n > b + 1) { const [u, v] = P[b], e = EA[(seed * 7 + b) % 400][1] > 0.5 ? 1 : -1; path([[u, v], [u + e * 13, v + 12], [u + e * 11, v + 21], [u + e * 25, v + 34]]); ink('255,250,232', 0.75 * a, w * 0.5); } };
  /** 雨：从 y0 到 y1 斜着落 */
  const rain = (y0, y1, now, a, { n = 150, x0 = L, x1 = R, c = LAMP, tilt = -7, len = 15 } = {}) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const [u, v, w] = EA[m % 400], q = emod(v + now * (0.7 + w * 0.4) + m * 0.013, 1), x = lerp(x0, x1, emod(u + m * 0.0617, 1)), y = lerp(y0, y1, q); if (!seen(x, 20)) continue; seg(x, y, x + tilt * len / 15, Math.min(y1, y + len), c, a * (0.35 + w * 0.45), 0.9); } };
  /** 泥砖平顶屋，底边中点 (x, y) */
  const house = (x, y, w, h, lit = 1, a = 1) => seen(x, w + 20) && dim(a, () => { g.beginPath(); g.rect(x - w, y - h, w * 2, h); fill('#2a2f48'); ink(PALE, 0.9, 1.2); for (let q = 7; q < h; q += 7) seg(x - w + 2, y - h + q, x + w - 2, y - h + q, PALE, 0.14, 0.5); g.beginPath(); g.rect(x - w - 3, y - h - 4, w * 2 + 6, 5); fill('#363c58'); ink(PALE, 0.9, 1); for (let n = -2; n <= 2; n++) { ell(x + n * w * 0.38, y - h + 5, 1.3, 1.3); fill(`rgba(${PALE},0.7)`); } for (const [u, v, p, q] of [[-w * 0.2, 0, w * 0.42, h * 0.58], [w * 0.48, h * 0.45, w * 0.24, h * 0.22]]) { g.beginPath(); g.rect(x + u - p / 2, y - v - q, p, q); fill(lit > 0.02 ? `rgba(${ELIPHAZ},${0.15 + 0.75 * cl(lit)})` : '#070b17'); ink(GOLD, 0.35 + 0.5 * cl(lit), 0.8); } if (lit > 0.02) glow(x - w * 0.2, y - h * 0.25, w * 1.1, h * 0.8, ELIPHAZ, 0.3 * lit); });
  /** 一块有棱角的粗石，底宽顶窄，底边中点 (x, y) */
  const rock = (x, y, w, h, c = PALE, dark = '#2b3654') => { path([[x - w, y], [x - w * 0.86, y - h * 0.62], [x - w * 0.34, y - h], [x + w * 0.42, y - h * 0.9], [x + w * 0.95, y - h * 0.45], [x + w, y]]); g.closePath(); fill(dark); ink(c, 0.95, 1.4); path([[x - w * 0.34, y - h], [x - w * 0.12, y - h * 0.5], [x - w * 0.3, y]]); ink(c, 0.4, 0.8); path([[x - w * 0.12, y - h * 0.5], [x + w * 0.95, y - h * 0.45]]); ink(c, 0.4, 0.8); };
  /** 地上一个坑，剖开看：口在地面 F，中间 x，半宽 w，深 h。画完地以后再画 */
  const pit = (x, F, w, h = 190, now = 0) => { const S = (e) => Array.from({ length: 10 }, (_, m) => [x + e * (w * (1 - m * 0.012) + (EA[m + (e > 0 ? 40 : 60)][0] - 0.5) * 7 * (m ? 1 : 0)), F + (h * m) / 9]); const A = S(-1), B = S(1); path([...A, ...B.reverse()]); g.closePath(); const q = g.createLinearGradient(0, F, 0, F + h * 0.6); q.addColorStop(0, '#0a1020'); q.addColorStop(1, '#020309'); g.fillStyle = q; g.fill(); path(A); ink(ASH, 0.95, 1.5); path(B); ink(ASH, 0.95, 1.5); for (const P of [A, B]) for (let m = 1; m < 8; m++) { const e = P === A ? -1 : 1, [u, v] = P[m]; seg(u, v, u + e * 9, v + 5, PALE, 0.3, 0.7); } };
  /** 一个人的光；talk 正在说话 */
  const man = (x, y, r, c, now, talk = 0, a = 1) => J.soul(x, y, r, c, now, { a, talk });
  return { J, T, N, watch, seen, field, line, words, cloud, bank, bolt, rain, house, rock, pit, man, glow, dim, ground, bez, part, along };
}

export const BEATS = [
  { at: '约伯是个正直的人', set: 'open', dur: 6, p: {} },
  { at: '三个朋友不再回答约伯', set: 'hush', dur: 6, p: {} },
  { at: '出自兰族', set: 'burn', dur: 6.5, p: {} },
  { at: '却还是定约伯有罪', set: 'condemn', dur: 7, p: {} },
  { at: '我年纪轻，你们都是老人', set: 'years', dur: 6.5, p: { long: 1 } },
  { at: '让众多的年头来教人智慧', set: 'years', dur: 5.5, p: { long: 1, speak: 1 } },
  { at: '是全能者的气息', set: 'years', dur: 6.5, p: { long: 1, breath: 1 } },
  { at: '一直在推敲字句', set: 'weigh', dur: 7, p: {} },
  { at: '没有一个人能驳倒约伯', set: 'short', dur: 7, p: {} },
  { at: '约伯的话不是冲着以利户说的', set: 'aim', dur: 7, p: {} },
  { at: '话都从他们那里走掉了', set: 'gone', dur: 7, p: {} },
  { at: '我还要等下去吗', set: 'step', dur: 6.5, p: {} },
  { at: '我满肚子是话', set: 'skin', dur: 6, p: { full: 0.55 } },
  { at: '我的肚子像封着口的酒', set: 'skin', dur: 6.5, p: { full: 1 } },
  { at: '好舒一口气', set: 'skin', dur: 7.5, p: { full: 0.4, open: 1 } },
  { at: '我绝不偏袒谁', set: 'even', dur: 7, p: {} },
  { at: '造我的主很快就会把我除掉', set: 'taken', dur: 7, p: {} },
];
const START = { ...solo(BEATS), years: { long: 0, speak: 0, breath: 0 }, skin: { full: 0.15, open: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, rage, ring, seg, sky } = K;
  const E = eli(K), { J, T, field, line, words, rock, man, glow, dim, ground, bez, along } = E;
  // 近处看灰堆这一场：约伯在右边高处，三个朋友在左边
  const HILL = [292, 154], SIT = [[60, 196], [100, 206], [140, 198]];
  const near = (now, { talk = -1, job = 1, fr = 1 } = {}) => { field(212); J.heap(292, 164, 96, 48); SIT.forEach(([x, y], n) => man(x, y, 6.4, FRIENDS[n], now, talk === n ? 1 : 0, fr)); man(...HILL, 7.5, GOLD, now, 0, job); };

  return E.watch({
    open({ s, now }) { sky(0.95); K.hills(211, L, R, 0.85); const k = ramp(s, 2, 4.6); J.circle(now, { who: 0, elihu: 0.35 + 0.65 * k }); ring(318, 203, 11, ELIHU, k * 0.8, 1.1); glow(318, 203, 60 * k, 50 * k, ELIHU, 0.4 * k); },

    hush({ s, now }) {
      // 三个人的话一个接一个停下来；约伯的光还是那样亮
      near(now); SIT.forEach(([x, y], n) => { const k = 1 - ramp(s, 0.6 + n * 1.1, 2 + n * 1.1); K.shout(x, y, k, 54, FRIENDS[n]); });
      glow(...HILL, 60, 50, GOLD, 0.35); man(...HILL, 8.5, GOLD, now);
    },

    burn({ s, now }) {
      // 离得很近看以利户：火从他身上起来；远处是坐在灰堆上的约伯
      const k = ramp(s, 0.6, 3); field(216); at(300, 214, 0, () => { g.scale(0.62, 0.62); J.heap(0, -40, 80, 40); }); man(300, 185, 5.5, GOLD, now); glow(130, 180, 110 * k, 100 * k, RED, 0.55 * k);
      for (let n = -3; n <= 3; n++) { const h = (62 - Math.abs(n) * 11) * k * (0.8 + 0.2 * Math.sin(now * 5 + n * 1.9)), x = 130 + n * 9, w = Math.sin(now * 3.7 + n) * 4, Y = 190; g.beginPath(); g.moveTo(x - 6, Y); g.quadraticCurveTo(x - 7, Y - h * 0.5, x + w, Y - h); g.quadraticCurveTo(x + 7, Y - h * 0.4, x + 6, Y); fill(`rgba(${RED},0.42)`); ink(RED, 0.95 * k, 1.2); }
      man(130, 188, 13, ELIHU, now);
    },

    condemn({ s, now }) {
      // 三个人手里没有话了，定罪的红圈却还套在约伯身上；火向着这三个人烧
      const k = ramp(s, 0.3, 2.4), f = ramp(s, 2.8, 5); near(now, { fr: 0.75 });
      SIT.forEach(([x, y], n) => { const P = bez(x, y, 180 + n * 12, 90 + n * 14, HILL[0] - 15, HILL[1] - 3); line(P, k, RED, 0.7, 1.3); }); ring(...HILL, 17, RED, k, 2); ring(...HILL, 21, RED, k * 0.5, 1);
      man(30, 158, 7, ELIHU, now); rage(30, 158, f); SIT.forEach(([x, y]) => rage(x, y, f * 0.55));
    },

    years({ s, now, p }) {
      // 身后的路 = 活过的年头，一点一年：三个老人的很长，以利户的很短。智慧不照路的长短给：气息从上面来，落在短的那一条上
      field(120, 0.95, 0.8); const Y = [146, 170, 194, 226], C = [...FRIENDS, ELIHU];
      Y.forEach((y, n) => { const young = n === 3, X = young ? 306 : 196, far = young ? 224 : L, k = p.long; for (let m = 0; X - 18 - m * 9 > (young ? 236 : far); m++) { const on = cl(k * 1.4 - m * 0.012), sp = young ? 0 : p.speak * (0.5 + 0.5 * Math.sin(now * 3 - m * 0.45)); if (on > 0.01) light(X - 18 - m * 9, y + (m % 2 ? 1.2 : -1.2), 1.5 + sp * 0.9, C[n], on * (0.5 + 0.5 * sp) * (1 - 0.45 * p.breath * (young ? 0 : 1))); } seg(far, y + 6, X, y + 6, PALE, 0.22, 0.7); });
      J.above(p.breath, 306, 226); C.forEach((c, n) => man(n < 3 ? 196 : 306, Y[n], n === 3 ? 5 + 2.6 * p.breath : 7, c, now, n < 3 ? p.speak : 0, n < 3 ? 1 - 0.3 * p.breath : 1));
      if (p.breath > 0.02) { for (let m = 0; m < 26; m++) { const [a, b] = EA[m], u = emod(b + now * 0.2, 1); ell(306 + (a - 0.5) * 60 * (1 - u * 0.8), lerp(-60, 222, u), 1.1, 2.4); fill(`rgba(${HOLY},${0.7 * p.breath * Math.sin(Math.PI * u)})`); } glow(306, 226, 60, 40, HOLY, 0.6 * p.breath); }
    },

    weigh({ s, now }) {
      // 推敲字句：三个人把小石子一样的话排来排去；以利户站在旁边听，话的声音传到他那里
      field(168, 0.95, 0.8); g.beginPath(); K.ell(170, 214, 128, 22); fill('#1a2442'); ink(PALE, 0.6, 1); const sw = Math.sin(Math.min(s, 6) * 1.6);
      [[74, 184], [152, 172], [238, 180]].forEach(([x, y], n) => man(x, y, 8, FRIENDS[n], now));
      for (let n = 0; n < 11; n++) { const row = 66 + n * 20, up = n === 3 || n === 8 ? Math.abs(sw) * 13 : 0, dx = n === 3 ? sw * 9 : n === 8 ? -sw * 9 : 0; path([[row + dx - 6, 218 - up], [row + dx - 2, 210 - up], [row + dx + 5, 211 - up], [row + dx + 7, 217 - up], [row + dx, 221 - up]]); g.closePath(); fill('#3f3a52'); ink([ELIPHAZ, BILDAD, ZOPHAR][n % 3], 0.95, 1.1); }
      for (let n = 0; n < 4; n++) { const u = emod(now * 0.2 + n / 4, 1), [x, y] = along(bez(244, 178, 284, 150, 326, 182), u); ell(x, y, 2.6 + u * 3, 4 + u * 4, 0.3, -1.2, 1.2); ink(ZOPHAR, 0.8 * Math.sin(Math.PI * u), 1.1); }
      man(338, 190, 6.5, ELIHU, now); ring(338, 190, 13, ELIHU, 0.55, 1);
    },

    short({ s, now }) {
      // 三个人扔过去的话，没有一句够得到约伯，都掉在半路上
      near(now, { fr: 0.9 }); SIT.forEach(([x, y], n) => { for (let m = 0; m < 3; m++) { const k = ramp(s, 0.3 + m * 1.6 + n * 0.35, 1.9 + m * 1.6 + n * 0.35), ex = 166 + n * 9 + m * 24, P = bez(x, y - 6, (x + ex) / 2 + 10, 92 + n * 12, ex, 208 + n * 11, 24); if (k < 1) line(P, k, FRIENDS[n], 0.5 * (k > 0 ? 1 : 0), 1); const [u, v] = along(P, k); if (k > 0) { path([[u - 7, v + 2], [u - 3, v - 6], [u + 6, v - 4], [u + 6, v + 3]]); g.closePath(); fill('#3f3a52'); ink(FRIENDS[n], 1, 1.1); } } });
      glow(...HILL, 70, 56, GOLD, 0.4); man(...HILL, 8.5, GOLD, now);
    },

    aim({ s, now }) {
      // 约伯的话都往三个朋友那边去，以利户在另一边，一句也没有朝着他；他自己另外起一条
      const k = ramp(s, 0.4, 3), q = ramp(s, 3.6, 6); field(212); J.heap(196, 150, 76, 62); [[42, 202], [74, 208], [106, 204]].forEach(([x, y], n) => { man(x, y, 6.4, FRIENDS[n], now); const P = bez(188, 138, 130 + n * 8, 104 + n * 14, x + 5, y - 9); line(P, k, GOLD, 0.8, 1.4); words(P, now, emod(now * 0.3 + n * 0.3, 1.3), GOLD, 4, 2, k); });
      man(196, 140, 7.5, GOLD, now); man(334, 202, 7, ELIHU, now); const Q = bez(334, 200, 296, 96, 208, 134); line(Q, q, ELIHU, 0.95, 1.8);
    },

    gone({ s, now }) {
      // 话像鸟一样从三个人那里飞走，越飞越远；留下的光暗下来
      const k = ramp(s, 0.4, 6.6), F = 208; field(F); [[92, 198], [142, 206], [190, 199]].forEach(([x, y], n) => man(x, y, 7.6, FRIENDS[n], now, 0, 1 - 0.45 * k));
      for (let n = 0; n < 24; n++) { const [a, b, c] = EA[n + 20], u = cl(k * 1.35 - a * 0.35), P = [[92, 142, 190][n % 3], 192], x = lerp(P[0], 170 + b * 210 + u * 40, u), y = lerp(P[1], 30 + c * 104, ease(u)) - Math.sin(u * 3) * 8, z = lerp(6.5, 4, u), w = Math.sin(now * 6 + n) * z * 0.45; if (u <= 0.01) continue; g.beginPath(); g.moveTo(x - z * 1.5, y - w); g.quadraticCurveTo(x - z * 0.5, y - z * 0.5 - w * 0.3, x, y + 1); g.quadraticCurveTo(x + z * 0.5, y - z * 0.5 - w * 0.3, x + z * 1.5, y - w); ink([ELIPHAZ, BILDAD, ZOPHAR][n % 3], 0.95, 1.5); }
    },

    step({ s, now }) {
      // 三个人站着不动；以利户从后面走到前头来
      const k = ramp(s, 0.8, 4.6), F = 150; field(F, 0.95, 0.8); J.heap(286, 118, 58, 32); man(286, 109, 5.4, GOLD, now); [[74, 158], [108, 164], [142, 158]].forEach(([x, y], n) => man(x, y, 6, FRIENDS[n], now, 0, 0.6));
      const P = bez(30, 160, 40, 226, 204, 214); for (let m = 0; m < 22; m++) { const u = m / 22; if (u < k) { const [x, y] = along(P, u); ell(x, y + 7 + (m % 2 ? 2 : -2), 2.4, 1.3); fill(`rgba(${ELIHU},0.6)`); } } const [x, y] = along(P, k); man(x, y, lerp(5, 11, k), ELIHU, now, ramp(s, 5, 6));
    },

    skin({ s, now, p }) {
      // 新酒装在缝好的羊皮袋里，口扎着；越来越鼓，缝线绷开；最后解开口，酒流出来，皮袋松下去
      field(214, 0.9, 0.7); const f = p.full * (1 + 0.012 * Math.sin(now * 5) * (1 - p.open)), X = 180, W = lerp(44, 82, f), H = lerp(40, 66, f), Y = 210 - H; glow(X, Y, W * 1.7, H * 1.7, ELIHU, 0.4 * f);
      T.mat(X, 212, 92, GOLD, 0.8); // 垫在草席上；扎起来的一角、扎住的口
      for (const [a, b, c, d] of [[-0.86, -0.42, -1.16, -0.72]]) { const P = [X + a * W, Y + b * H], Q = [X + c * W, Math.min(212, Y + d * H)]; seg(...P, ...Q, '214,160,112', 1, 13); seg(...P, ...Q, '118,78,54', 1, 10); seg(Q[0] - 3, Q[1] - 6, Q[0] + 5, Q[1] - 1, GOLD, 1, 2.2); }
      const nx = X + W * 0.74, ny = Y - H * 0.52, mx = nx + 34, my = ny - lerp(16, -8, p.open); path([[nx - 14, ny + 6], [mx - 5, my - 5], [mx + 5, my + 6], [nx + 4, ny + 20]]); g.closePath(); fill('#764e36'); ink('214,160,112', 1, 1.5);
      const body = () => { g.beginPath(); g.moveTo(X - W, Y - H * 0.1); g.bezierCurveTo(X - W, Y - H * lerp(0.7, 1.12, f), X + W * 0.3, Y - H * lerp(0.75, 1.2, f), X + W * 0.86, Y - H * 0.42); g.bezierCurveTo(X + W * 1.16, Y, X + W * 0.9, Y + H, X + W * 0.3, Y + H); g.lineTo(X - W * 0.5, Y + H); g.bezierCurveTo(X - W * 0.92, Y + H, X - W, Y + H * 0.5, X - W, Y - H * 0.1); g.closePath(); };
      body(); fill('#764e36'); ink('226,172,122', 1, 1.8); g.save(); body(); g.clip(); glow(X, Y + 10, W, H, ELIHU, 0.55 * f); for (let n = 0; n < 34; n++) { const [a, b, c] = EA[n + 60], u = emod(b + now * (0.12 + f * 0.24), 1); ring(X + (a - 0.5) * W * 1.7, lerp(Y + H, Y - H * 0.6, u), 1.4 + c * 2.6, ELIHU, 0.8 * f * Math.sin(Math.PI * u), 1.1); } g.restore();
      // 中间一道缝，鼓的时候针脚被拉宽
      const seam = bez(X - W * 0.72, Y - H * 0.28, X, Y - H * lerp(0.2, 0.55, f), X + W * 0.74, Y - H * 0.06, 14); path(seam); ink('58,34,26', 1, lerp(1.2, 5, ease((f - 0.5) * 2))); seam.forEach(([x, y], n) => n % 2 === 0 && seg(x - 1, y - lerp(4, 8, f), x + 2, y + lerp(4, 8, f), '240,206,150', 1, 1.2));
      if (p.full > 0.85 && p.open < 0.1) for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(X, Y, W + 9 + n * 6, H + 7 + n * 5, 0, e > 0 ? -0.35 : Math.PI - 0.35, e > 0 ? 0.35 : Math.PI + 0.35); ink(ELIHU, 0.75 - n * 0.2, 1.3); }
      if (p.open < 0.5) for (const q of [0, 3.5]) seg(lerp(nx, mx, 0.55) - 6 + q, lerp(ny, my, 0.55) - 4 + q, lerp(nx, mx, 0.55) + 6 + q, lerp(ny, my, 0.55) + 12, GOLD, 1, 2.4);
      T.bowl(322, 226, 27, 0); const o = ramp(p.open, 0.35, 1); if (o > 0) { const P = bez(mx + 2, my + 2, 320, my + 4, 322, 206); path(J.part(P, o)); ink('150,60,96', 1, 6); path(J.part(P, o)); ink('232,130,160', 0.95, 2); ell(322, 205, 24 * o, 5 * o); fill('#963c60'); ink('232,130,160', 0.95, 1.1); K.shout(mx, my, o * 0.8, 50, ELIHU); }
    },

    even({ s, now }) {
      // 一个坐在高处、戴金圈，一个坐在地上：以利户给两边的是一样长、一样直的一条线
      const k = ramp(s, 0.8, 4), F = 200; field(F); g.beginPath(); g.rect(52, 150, 62, F - 150); fill('#2b3654'); ink(PALE, 0.95, 1.3); for (let y = 160; y < F; y += 10) seg(54, y, 112, y, PALE, 0.2, 0.6); g.beginPath(); g.rect(44, 144, 78, 8); fill('#36426a'); ink(GOLD, 0.95, 1.2);
      T.mat(318, 206, 24, ASH, 0.8); man(83, 130, 9, '190,150,240', now); ell(83, 114, 9, 2.8); ink(GOLD, 1, 2); man(318, 194, 9, LAMP, now);
      for (const [x, y, e] of [[96, 134, -1], [305, 191, 1]]) { const P = [[200 + e * 10, 216], [x, y]]; line(bez(...P[0], (P[0][0] + x) / 2, (P[0][1] + y) / 2, x, y), k, ELIHU, 1, 2.2); } man(200, 218, 9, ELIHU, now, ramp(s, 0.2, 1.2));
    },

    taken({ s, now }) {
      // 若是奉承：上面来的光把这一点提走，原地只剩一圈
      const k = ramp(s, 1.8, 5.6), F = 206; field(F); J.above(0.35 + 0.65 * ramp(s, 0.6, 2.4), 200, F); K.voice(200, 160, 0, HOLY); ring(200, F - 10, 9.5, ELIHU, 0.4 + 0.5 * k, 1.3); ell(200, F + 3, 16, 3.4); ink(ELIHU, 0.5, 1);
      for (let n = 0; n < 9; n++) { const u = n / 9; if (u < k) ell(200, lerp(F - 14, 66, u), 0.9, 3); else continue; fill(`rgba(${ELIHU},0.5)`); } man(200, lerp(F - 10, 52, k), 9 - 2 * k, ELIHU, now, 0, 1 - 0.35 * k);
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
