// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 8 章的画面：第七个印揭开，天上静了；香和祷告升上去，坛上的火倒在地上；前四支号角。
// 光色照第 1 章开头那张表，宝座、羔羊、活物照第 4 章。天使是一片亮光，号角、香炉画在旁边，不画手。号角 = 弯弯的公羊角。
// 公用零件：trumpets(K) 返回 throne(K) 的全部，再加上（第 9–14 章从这一章 import）：
//   shofar(x, y, k, { rot, dir, a, glow }) 公羊角，(x, y) 是吹口，k=1 时长约 84，喇叭口朝右上；bell(x, y, k, rot, dir) 喇叭口的位置；
//   sound(x, y, ang, now, a, { reach, wide, c, n }) 从一点散出去的声音（光粒）；rank(now, on, k) 天上七位天使一排，第 on 支（0 起）正在吹，前面吹过的放低；
//   smoke(x, y, h, now, a, { w, c, spread, n }) 往上翻的烟；bolt(x, y, ang, len, w, seed, a) 一道闪电；crack(x, y, len, a, seed) 地上的裂缝；
//   censer(x, y, k, now, { fire, rot, a }) 金香炉；goldAltar(x, y, k, now, { fire }) 宝座前的金坛，四角有角；
//   papyrus(x, y, k, { open, done, seals, broken, rot }) 蒲草纸书卷，两头自己卷着，没有木轴；
//   fields(now, y) 夜里的平地；trees(now, y, { burn }) 一排树，右边三分之一烧掉；homes(x, y, k, now, lit) 几座平顶房子；gone(x, y, r, a) 灭了的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE } from './luke-1.js';
import { ANGEL, BLOOD, FIRE, LEAF, RND, WARM } from './revelation-1.js';
import { throne } from './revelation-4.js';

export const WORM = '176,186,96';

export function trumpets(K) {
  const { g, at, ell, fill, ink, path, ring, seg } = K, T = throne(K), { G, angel, blk, box, fade, flame, haze, poly, shape } = T;
  // ── 公羊角 ──
  const HP = (t) => { const u = 1 - t, a = 3 * u * u * t, b = 3 * u * t * t, c = t * t * t; return [a * 30 + b * 66 + c * 74, a * 11 + b * 12 - c * 31]; };
  const HN = Array.from({ length: 19 }, (_, n) => { const t = n / 18, [x, y] = HP(t), [p, q] = HP(Math.min(1, t + 0.02)), [r, s] = HP(Math.max(0, t - 0.02)), d = Math.hypot(p - r, q - s), w = 2.3 + 9.4 * t ** 1.35; return [x, y, -(q - s) / d, (p - r) / d, w]; });
  const shofar = (x, y, k, { rot = 0, dir = 1, a = 1, glow = 0.5 } = {}) => fade(a, () => at(x, y, rot, () => {
    g.scale(k * dir, k); haze(44, -2, 70, 46, glow, WARM); const A = HN.map(([p, q, n, m, w]) => [p + n * w, q + m * w]), B = HN.map(([p, q, n, m, w]) => [p - n * w, q - m * w]).reverse();
    g.beginPath(); [...A, ...B].forEach(([p, q], n) => (n ? g.lineTo(p, q) : g.moveTo(p, q))); g.closePath(); const q = g.createLinearGradient(0, 0, 76, -20); q.addColorStop(0, '#5e4428'); q.addColorStop(0.5, '#9a7446'); q.addColorStop(1, '#d0ac72'); fill(q); ink('255,232,186', 1, 1.6);
    HN.forEach(([p, r, n, m, w], i) => { if (i < 6 || i > 17) return; shape([[p + n * w * 0.96, r + m * w * 0.96], [p - m * 2.6, r + n * 2.6, p - n * w * 0.7, r - m * w * 0.7]]); ink('86,60,34', 0.8, 1.2); }); shape([[HN[2][0], HN[2][1]], [40, 10, 62, -2]]); ink('255,240,206', 0.45, 1.3);
    const [ex, ey, n, m, w] = HN[18]; ell(ex, ey, w * 1.06, w * 0.42, Math.atan2(m, n)); fill('#2a1a10'); ink('255,240,206', 1, 1.5); ell(0, 0, 2.2, 3.4, 0.4); fill('#3a2818'); ink('255,232,186', 1, 1);
  }));
  const bell = (x, y, k, rot = 0, dir = 1) => { const p = 74 * k * dir, q = -31 * k; return [x + Math.cos(rot) * p - Math.sin(rot) * q, y + Math.sin(rot) * p + Math.cos(rot) * q]; };
  /** 声音：一阵一阵散开的光粒，不画弧线 */
  const sound = (x, y, ang, now, a = 1, { reach = 170, wide = 0.9, c = WARM, n = 70 } = {}) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const [u, v, w] = RND[(m * 3 + 17) % 400], t = (now * 0.3 + Math.floor(u * 4) / 4 + v * 0.07) % 1, d = 6 + t * reach, b = ang + (w - 0.5) * wide; ell(x + Math.cos(b) * d, y + Math.sin(b) * d, 1.2 + t, 1.2 + t); fill(`rgba(${c},${cl(a * 0.95 * Math.sin(Math.PI * t))})`); } };
  const RANK = [0, 1, 2, 3, 4, 5, 6].map((n) => [200 + (n - 3) * 52, 22 + (n - 3) ** 2 * 1.7]);
  /** 天上一排：第 on 支正在吹（k 从 0 到 1 举起来），前面吹过的放低、暗一点，后面的还在等 */
  const rank = (now, on, k = 1, a = 1) => { RANK.forEach(([x, y], n) => { const q = n === on ? k : 0, past = n < on; angel(x, y, now + n, a * (past ? 0.4 : 0.55 + 0.45 * q), 0.2 + 0.08 * q); shofar(x - 11 - 6 * q, y + 20 + 3 * q, 0.31 + 0.17 * q, { rot: lerp(0.35, 0.95, q), a: a * (past ? 0.5 : 0.9 + 0.1 * q), glow: 0.3 + q }); }); if (on >= 0 && on < 7) { const [x, y] = RANK[on], [p, r] = bell(x - 17, y + 23, 0.48, 0.95); sound(p, r, 0.6 + Math.PI * 0.25, now, k * a, { reach: 120, wide: 1.5, n: 46 }); } };
  const smoke = (x, y, h, now, a = 1, { w = 16, c = '170,176,206', spread = 1.6, n = 26, sp = 0.09, lean = 0 } = {}) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const [u, v, z] = RND[(m * 5 + 40 + Math.round(Math.abs(x))) % 400], t = (now * sp + m / n) % 1, r = w * (0.55 + t * spread) * (0.8 + z * 0.4), X = x + (u - 0.5) * w * (0.8 + t * spread) + Math.sin(t * 5 + v * 6 + now * 0.3) * w * 0.35 * t + lean * t * h, Y = y - t * h; haze(X, Y, r, r * 0.9, a * 1.15 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.08)) ** 0.7, c); } };
  const bolt = (x, y, t, len, w, seed, a) => { if (a <= 0.01) return; const P = [[x, y]]; let q = t; for (let n = 0; n < 7; n++) { const [u, v] = RND[(seed * 13 + n) % 320]; q = t + (u - 0.5) * 1.5; x += Math.cos(q) * len * (0.09 + v * 0.13); y += Math.sin(q) * len * (0.09 + v * 0.13); P.push([x, y]); if (w > 1.4 && (n === 2 || n === 4)) bolt(x, y, t + (n === 2 ? 0.75 : -0.7), len * 0.5, w * 0.45, seed + 31 + n, a * 0.8); } for (let n = 0; n < 7; n++) { const z = w * (1 - n / 8.5); seg(...P[n], ...P[n + 1], '140,180,255', a * 0.3, z * 3.4); seg(...P[n], ...P[n + 1], '255,252,232', a, z); } };
  const crack = (x, y, len, a, seed = 0) => { if (a <= 0.01) return; const A = [], C = [], N = 11; for (let n = 0; n <= N; n++) { const t = n / N, [u, v, z] = RND[(seed * 11 + n) % 400], X = x + (t - 0.3) * len * 0.5 + (n % 2 ? 1 : -1) * len * (0.05 + u * 0.05), Y = y + t * len, w = len * 0.012 + a * len * 0.15 * t ** 0.8 * (0.7 + v * 0.5); if (t > a * 1.05) break; A.push([X - w, Y + z * 4]); C.push([X + w, Y - z * 4]); } if (A.length < 2) return; path([...A, ...C.reverse()]); g.closePath(); const q = g.createLinearGradient(0, y, 0, y + len); q.addColorStop(0, '#0b0a16'); q.addColorStop(1, '#3a1814'); fill(q); ink('226,170,130', 0.9, 1.3); };
  /** 金香炉：一只深的金碗，底下一个小座；(x, y) 是碗底，k=1 时口宽 44 */
  const censer = (x, y, k, now, { fire = 0, rot = 0, a = 1 } = {}) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); haze(0, -16, 60, 46, 0.6 + 0.6 * fire, fire ? FIRE : GOLD); if (fire > 0.02) for (let n = 0; n < 5; n++) flame(-12 + n * 6, -23, 5, (20 + (n % 2) * 9) * fire, now, 1, n * 1.7);
    poly([[-11, 8], [-5, 4, -4, -1], [4, -1], [5, 4, 11, 8]], '#8c642c', '255,232,176', 1, 1.2); poly([[-22, -25], [-24, -6, -10, 0], [0, 2, 10, 0], [24, -6, 22, -25]], '#c1914a', '255,240,200', 1, 1.6); seg(-22.5, -19, 22.5, -19, '255,240,200', 0.9, 1.2); for (let n = 0; n < 7; n++) { shape([[-17 + n * 5.6, -18], [-14.5 + n * 5, -9, -9 + n * 3, -1]]); ink('120,82,36', 0.7, 1); } ell(0, -25, 22, 4.2); fill(fire > 0.02 ? '#ff9a4a' : '#4a3418'); ink('255,240,200', 1, 1.3); if (fire > 0.02) for (let n = 0; n < 3; n++) flame(-9 + n * 9, -23, 5, 15 * fire, now, 1, n * 2.3 + 9); }));
  /** 金坛：方的，四角各有一个角；(x, y) 是坛脚中间，k=1 时宽 80 高约 70 */
  const goldAltar = (x, y, k, now, { fire = 1, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -50, 100, 76, 0.7 + 0.4 * fire, WARM); box(-40, -8, 80, 8, '#8c642c', '255,232,176', 1, 1.3); box(-33, -56, 66, 48, '#b48640', '255,236,190', 1, 1.6); for (const e of [-22, 0, 22]) box(e - 8, -48, 16, 32, '#9a7034', '255,232,176', 0.75, 1); box(-38, -64, 76, 9, '#d0a052', '255,244,210', 1, 1.4); for (const e of [-34, 34]) poly([[e - 6, -64], [e - 7 * Math.sign(e) * -0.4, -76, e + Math.sign(e) * 5, -82], [e + 6, -72, e + 6, -64]], '#e2b660', '255,244,210', 1, 1.2); if (fire > 0.02) for (let n = 0; n < 6; n++) flame(-20 + n * 8, -63, 6, (22 + (n % 3) * 9) * fire, now, 1, n * 1.9); }));
  /** 书卷：一长片蒲草纸，两头自己卷起来，没有木轴；open 展开几成，seals 七个印、broken 揭开几个 */
  const papyrus = (x, y, k, { open = 1, done = 1, seals = 0, broken = 0, a = 1, glow = 0.6, rot = 0 } = {}) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); const w = lerp(5, 46, open), r = lerp(8.5, 6, open); haze(0, 0, 90, 66, glow); if (open > 0.06) { poly([[-w, -24], [0, -25.5, w, -24], [w, 24], [0, 25.5, -w, 24]], '#dcc894', '120,90,50', 1, 1.1); for (let n = 0; n < 8; n++) seg(-w + 4, -20 + n * 5.8, w - 4, -20 + n * 5.8, '150,118,70', 0.22, 0.7); const N = 30; if (open > 0.4) for (let n = 0; n < N; n++) { const q = cl(done * N - n); if (q <= 0) break; const c = Math.floor(n / 6), m0 = n % 6, cw = (w * 2 - 20) / 5, X = -w + 11 + c * cw; for (let m = 0; m < 4; m++) if (m / 4 < q) T.glyph(X + m * cw * 0.23, -17.5 + m0 * 7, 1.8, n * 4 + m + m0 * 3 + c * 2, '88,60,36', 0.95, 0.75); } }
    for (const e of [-1, 1]) { const X = e * w * (open > 0.06 ? 1 : 0.55); poly([[X - r, -24], [X + r, -24], [X + r, 24], [X - r, 24]], '#c9ae74', '255,238,196', 1, 1.1); seg(X - r * 0.3, -22, X - r * 0.3, 22, '150,118,70', 0.6, 0.8); seg(X + r * 0.45, -22, X + r * 0.45, 22, '150,118,70', 0.45, 0.8); ell(X, -24, r, r * 0.42); fill('#e6d3a2'); ink('120,90,50', 1, 1); g.beginPath(); for (let q = 0; q < 11; q += 0.35) g.lineTo(X + Math.cos(q) * r * (0.85 - q * 0.07), -24 + Math.sin(q) * r * 0.36 * (0.85 - q * 0.07)); ink('120,90,50', 0.9, 0.8); }
    if (seals) for (let n = broken; n < seals; n++) { const yy = -18 + n * 6.2; seg(-w * 0.55 - r, yy, w * 0.55 + r, yy, '90,50,36', 1, 1.4); ell(0, yy, 4.4, 3); fill('#b4483a'); ink('255,206,170', 1, 0.9); } }));
  const fields = (now, y = 196, c = '#1c2a3c') => { G.land((x) => y + Math.sin(x * 0.012) * 5 + Math.sin(x * 0.031 + 2) * 2.4, L, R, c, LAMP); };
  const TREES = [[-392, 0], [-330, 10], [-262, 2], [-196, 12], [-132, 3], [-66, 9], [6, 2], [48, 20], [96, 4], [140, 22], [184, 5], [232, 20], [292, 4], [336, 22], [384, 6], [440, 14], [510, 4], [580, 14], [660, 4], [740, 12]];
  /** 一棵烧焦的树 */
  const charred = (x, y, k, now, a) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -20, 34, 34, 0.7, FIRE); for (const [p, w] of [[[[0, 0], [0, -28]], 4], [[[0, -14], [-9, -28]], 2.4], [[[0, -18], [10, -34]], 2.6], [[[0, -28], [-5, -42]], 2.2], [[[0, -27], [4, -40]], 1.8], [[[-9, -28], [-15, -34]], 1.5], [[[10, -34], [16, -38]], 1.4]]) { seg(...p[0], ...p[1], '236,130,70', 0.9, w + 1.8); seg(...p[0], ...p[1], '26,16,20', 1, w); } }));
  /** 树和草：burn 从 0 到 1，x 大过 282 的（右边三分之一）烧掉；草全烧掉 */
  const trees = (now, y, { burn = 0 } = {}) => { for (let n = 0; n < 150; n++) { const [u, v, w] = RND[n % 400], X = L + ((n * 0.618 + u * 0.02) % 1) * (R - L), Y = y + 12 + v * 78, b = cl(burn * 2.4 - w); for (const d of [-1, 0, 1]) seg(X, Y, X + d * 3.4 + Math.sin(now + X) * 0.7, Y - (8 + u * 4) * (1 - b * 0.65), b > 0.5 ? '96,70,62' : LEAF, 0.9, 1.2); if (b > 0.05 && b < 1) flame(X, Y, 3, 13 * Math.sin(Math.PI * b), now, 1, n); }
    if (burn > 0.01) { const q = g.createLinearGradient(262, 0, 306, 0); q.addColorStop(0, 'rgba(26,12,16,0)'); q.addColorStop(1, `rgba(40,14,16,${0.85 * burn})`); g.fillStyle = q; g.fillRect(262, y - 6, R - 262, 500); for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 60], X = 290 + u * 520, Y = y + 8 + v * 84; ell(X, Y, 5 + v * 5, 1.6); fill(`rgba(255,130,60,${burn * (0.5 + 0.3 * Math.sin(now * 1.3 + n))})`); } }
    TREES.forEach(([x, d], n) => { const z = 1.02 + d * 0.018, b = x > 282 ? cl(burn * 1.7 - RND[n][0] * 0.6) : 0; if (b < 1) fade(1 - b, () => G.plant(n % 3 === 1 ? 'fruit' : 'round', x, y + 10 + d, z, now, n)); if (b > 0) { charred(x, y + 10 + d, z, now, b); fade(Math.min(1, b * 2) * (1 - b * 0.45), () => { for (const e of [-9, 0, 9]) flame(x + e, y + 8 + d - 14 * z, 7 * z, (30 + Math.abs(e)) * z, now, 1, n + e); }); } }); };
  const homes = (x, y, k, now, lit = 1, n0 = 0) => at(x, y, 0, () => { g.scale(k, k); [[-40, 0, 26, 20], [-12, 2, 30, 27], [18, -1, 26, 18], [44, 1, 28, 24]].forEach(([p, q, w, h], n) => blk(p, q, w, h, now, lit, 1 + (n + n0) * 3 + 1)); });
  const gone = (x, y, r, a = 1) => { if (a <= 0.01) return; ell(x, y, r * 0.8, r * 0.8); fill(`rgba(26,32,56,${0.9 * a})`); ring(x, y, r, '134,146,186', 0.9 * a, 1.4); };
  return { ...T, RANK, bell, bolt, censer, charred, crack, fields, goldAltar, gone, homes, papyrus, rank, shofar, smoke, sound, trees };
}

export const BEATS = [
  { at: '揭开第七个印的时候', set: 'seal', dur: 8, p: {} },
  { at: '有七支号角给了他们', set: 'given', dur: 7, p: {} },
  { at: '拿着金香炉', set: 'altar', dur: 6.5, p: { come: 1 } },
  { at: '有许多香给了他', set: 'altar', dur: 7.5, p: { come: 1, mix: 1 } },
  { at: '一同升到上帝面前', set: 'rise', dur: 7.5, p: {} },
  { at: '用祭坛上的火把它装满', set: 'pour', dur: 7.5, p: {} },
  { at: '于是有雷鸣', set: 'storm', dur: 7, p: {} },
  { at: '就预备好要吹号', set: 'ready', dur: 7, p: {} },
  { at: '就有冰雹和火搀着血', set: 'land', dur: 7, p: { fall: 1 } },
  { at: '地的三分之一被烧掉了', set: 'land', dur: 7, p: { fall: 0.25, burn: 1 } },
  { at: '像被火烧着的大山', set: 'sea', dur: 7.5, p: { drop: 1 } },
  { at: '海的三分之一变成了血', set: 'sea', dur: 7.5, p: { drop: 1, blood: 1 } },
  { at: '就有一颗大星从天上落下来', set: 'torch', dur: 6.5, p: {} },
  { at: '落在江河的三分之一', set: 'rivers', dur: 7.5, p: {} },
  { at: '这颗星的名字叫苦艾', set: 'worm', dur: 7, p: {} },
  { at: '因为喝了这水死了', set: 'drink', dur: 7.5, p: {} },
  { at: '太阳的三分之一、月亮的三分之一', set: 'lights', dur: 7.5, p: {} },
  { at: '白天有三分之一没有光', set: 'hours', dur: 8, p: {} },
  { at: '听见一只鹰在天顶上飞着', set: 'eagle', dur: 7.5, p: {} },
  { at: '还有三位天使要吹号', set: 'three', dur: 7, p: {} },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { altar: { come: 0, mix: 0 }, land: { fall: 0, burn: 0 }, sea: { drop: 0, blood: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, foam, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K, V = trumpets(K);
  const { G, RANK, angel, bell, blk, bolt, bow, box, censer, cloud, crack, fade, fields, fires, flame, god, goldAltar, gone, haze, heaven, homes, lamb, living, papyrus, poly, rank, seat, shape, shofar, smoke, sound, star, trees } = V;
  return {
    seal({ s, now }) {
      // 最后一个印揭开，掉下来；火苗低下去，翅膀不动，飘着的光粒停住了
      const t = s < 2.6 ? s : 2.6 + (1 - Math.exp(-(s - 2.6) * 1.1)) / 1.1, q = ramp(s, 2.6, 5); heaven(t); bow(200, 58, 92, t, 1 - 0.4 * q); seat(200, 62, 0.72, t, { sit: 1 - 0.35 * q }); living(0, 60, 122, 0.52, t); living(1, 340, 122, 0.52, t); fade(1 - 0.25 * q, () => fires(200, 170, 96, t, 1, lerp(1, 0.72, q)));
      for (let n = 0; n < 44; n++) { const [u, v, w] = RND[n + 60], y = 290 - ((w * 260 + t * 34) % 270); ell(20 + u * 360, y, 1.6, 1.6); fill(`rgba(${LAMP},${0.55 + 0.3 * v})`); }
      lamb(104, 268, 1.18, t, { seven: 1 }); const b = ramp(s, 1.2, 2.6); papyrus(276, 226, 1.62, { open: 0.42 * q, done: 0, seals: 7, broken: b > 0.4 ? 7 : 6 }); if (b > 0.4) { const f = ramp(s, 1.7, 3.6); at(276 + 26 * f, lerp(260, 282, f), f * 2.2, () => { ell(0, 0, 8, 5.6); fill('#b4483a'); ink('255,206,170', 1, 1.2); seg(-8, 0, -14, 3, '90,50,36', 1, 2); }); haze(276, 226, 80, 70, 0.9 * (1 - q), WARM); }
      g.fillStyle = `rgba(6,10,26,${0.26 * q})`; g.fillRect(L, -400, R - L, 1200);
    },
    given({ s, now }) {
      heaven(now); bow(200, 36, 78, now, 1); seat(200, 42, 0.62, now); for (let n = 0; n < 7; n++) { const x = 200 + (n - 3) * 55, y = 148 + (n - 3) ** 2 * 4.4, q = ramp(s, 0.5 + n * 0.42, 2.7 + n * 0.42), e = n < 3 ? 1 : n > 3 ? -1 : 1; angel(x, y, now + n, 0.7 + 0.3 * q, 0.5); if (q > 0) shofar(lerp(196, x - e * 24, q), lerp(58, y + 48, q) - Math.sin(Math.PI * q) * 20, lerp(0.2, 0.62, q), { rot: 0.1 * e, dir: e, a: Math.min(1, q * 4), glow: 0.8 }); }
    },
    altar({ s, now, p }) { g.save(); push(g, p.mix, 1.32, 184, 178);
      // 金坛在宝座前；一位天使带着香炉过来；香一把一把落下，圣徒的祷告（小光）从下面聚过来
      heaven(now); bow(200, 30, 70, now, 0.9); seat(200, 36, 0.52, now); const c = p.come, m = p.mix; goldAltar(262, 262, 1.7, now, { fire: 0.8 }); const X = lerp(-50, 96, c); angel(X - 26, 112, now, 1, 0.95); const Y = lerp(218, 230, m); censer(X + 22, Y, 1.5, now, { fire: 0 });
      if (m > 0.01) { for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 20], t = cl(ramp(s, 0.2 + u * 3.6, 1.5 + u * 3.6)), x = X + 22 + (v - 0.5) * 40, y = lerp(60 + w * 30, Y - 40 - (n % 5) * 3, t * t); if (t > 0.02) { ell(x, y, 3.4, 2.7, u * 3); fill(n % 2 ? '#e8b468' : '#c98a48'); ink('255,236,196', 0.95, 0.8); } }
        for (let n = 0; n < 54; n++) { const [u, v, w] = RND[n + 120], t = (now * 0.12 + w) % 1, x0 = -30 + u * 300, x = lerp(x0, X + 22 + (v - 0.5) * 34, ease(t)), y = lerp(304, Y - 38, t); light(x, y, 2.6, LAMP, m * Math.sin(Math.PI * t)); } } g.restore();
    },
    rise({ s, now }) {
      sky(0.9); const k = ramp(s, 0, 5), top = lerp(170, -10, k); god(200, 4, 250, now, 0.6 + 0.4 * k); for (const e of [-1, 1]) for (let n = 0; n < 8; n++) V.cloud(200 + e * (170 + n * 60), 250 - (n % 3) * 8, 62, n + 3, 0.9); goldAltar(200, 292, 1.35, now, { fire: 0.6 }); angel(74, 200, now, 1, 0.8);
      g.save(); g.beginPath(); g.rect(L, top, R - L, 800); g.clip(); smoke(200, 214, 230, now, 1, { w: 22, spread: 2.2, n: 34, c: '214,206,226' }); g.restore(); for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 200], t = (now * 0.1 + w) % 1, y = lerp(216, 6, t); if (y < top) continue; light(200 + (u - 0.5) * (30 + t * 80) + Math.sin(t * 6 + v * 6) * 9, y, 2.7, LAMP, Math.sin(Math.PI * t)); }
    },
    pour({ s, now }) {
      // 左上是天上的坛，右下是地；香炉盛满火，移到云边，翻过来
      sky(0.7); hills(222, L, R, 0.7); fields(now, 236); homes(296, 256, 0.8, now, 1); homes(120, 270, 0.7, now, 1, 2); homes(470, 262, 0.8, now, 1, 1); homes(-60, 262, 0.8, now, 1, 3);
      for (let n = 0; n < 11; n++) V.cloud(170 - n * 56, 136 - (n % 3) * 6, 60, n, 1, ANGEL); goldAltar(40, 118, 1.05, now, { fire: 1 - 0.3 * ramp(s, 1, 2) }); const f = ramp(s, 0.5, 1.8), m = ramp(s, 1.8, 3.6), r = ramp(s, 3.4, 4.6); angel(lerp(84, 176, m), 36, now, 1, 0.75); const X = lerp(92, 222, m), Y = lerp(100, 92, m) - Math.sin(Math.PI * m) * 14; censer(X, Y, 1.25, now, { fire: f * (1 - 0.45 * r), rot: r * 2 });
      const d = ramp(s, 4, 5.8); if (d > 0) for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 90], t = (now * 0.42 + w) % 1; if (t > d) continue; const x = X + 28 + t * 26 + (u - 0.5) * (14 + t * 70), y = lerp(Y + 14, 254, t * t * 0.6 + t * 0.4); at(x, y, Math.PI * 0.94, () => flame(0, 0, 4 + v * 3.4, 14 + w * 12, now, 1, n)); } haze(276, 246, 150, 60, 1.5 * d, FIRE); if (d > 0.7) for (let n = 0; n < 9; n++) flame(214 + n * 15, 258 + (n % 3) * 5, 5, (16 + (n % 4) * 5) * (d - 0.7) * 3.3, now, 1, n);
    },
    storm({ s, now }) {
      // 雷、闪电、地裂开，房子歪了
      const sh = Math.sin(now * 13) * 1.6 * ramp(s, 1.6, 2.4) * (1 - ramp(s, 5.4, 6.8)); sky(0.35); clouds(1); haze(200, 60, 330, 130, 0.5 + 0.12 * Math.sin(now * 1.6), LAMP); [[70, 30, 1.45, 210, 3], [214, 18, 1.7, 230, 11], [344, 34, 1.5, 200, 7], [-110, 30, 1.6, 210, 5], [520, 30, 1.6, 210, 9]].forEach(([x, y, t, l, d], n) => bolt(x, y, t, l, 3.4, d, ramp(s, 0.3 + n * 0.7, 1.1 + n * 0.7) * (0.8 + 0.2 * Math.sin(now * 1.4 + n))));
      g.save(); g.translate(sh, Math.abs(sh) * 0.6); fields(now, 214, '#1e2438'); const q = ramp(s, 1.6, 4.6); crack(212, 216, 150, q, 2); crack(84, 226, 110, q, 7); crack(330, 222, 120, q, 13); crack(-90, 224, 110, q, 4); crack(500, 224, 110, q, 19); at(126, 236, -0.2 * q, () => homes(0, 0, 0.92, now, 1 - 0.5 * q)); at(288, 240, 0.17 * q, () => homes(0, 0, 0.92, now, 1 - 0.4 * q, 1)); at(-40, 240, 0.14 * q, () => homes(0, 0, 0.9, now, 1, 2)); at(440, 240, -0.14 * q, () => homes(0, 0, 0.9, now, 1, 3)); g.restore();
    },
    ready({ s, now }) {
      sky(1); for (let n = 0; n < 17; n++) V.cloud(200 + (n - 8) * 62, 262 - (n % 3) * 9, 66, n, 1, ANGEL); [[56, 74, 0.86], [152, 56, 0.86], [248, 56, 0.86], [344, 74, 0.86], [100, 172, 1], [200, 160, 1], [300, 172, 1]].forEach(([x, y, k], n) => { const q = ramp(s, 0.4 + n * 0.5, 2.2 + n * 0.5), e = x < 200 || n === 5 ? 1 : -1; angel(x, y, now + n, 0.6 + 0.4 * q, 0.55 * k); shofar(x - e * 34 * k, y + lerp(62, 44, q) * k, 0.9 * k, { rot: e * lerp(0.9, -0.12, q), dir: e, glow: 0.5 + 0.6 * q }); });
    },
    land({ s, now, p, B }) {
      const f = p.fall, b = p.burn; sky(0.6 - 0.2 * b); hills(186, L, R, 0.7); fields(now, 188, '#1b3038'); haze(400, 180, 280, 130, 1.1 * b, FIRE); trees(now, 190, { burn: b }); if (b > 0.1) for (const x of [310, 380, 470, 580, 690]) smoke(x, 176, 150, now, 0.8 * b, { w: 17, c: '96,84,100', n: 14, lean: -0.2 });
      for (let n = 0; n < 96; n++) { const [u, v, w] = RND[(n * 3) % 400], t = (now * (0.34 + v * 0.14) + w) % 1; if (B.p.burn ? n % 4 : t > ramp(s, 0.6, 3)) continue; const x = -140 + ((n * 0.618) % 1) * 700 - t * 40, y = lerp(48, 276, t), a = f * Math.min(1, Math.sin(Math.PI * t) * 3); if (n % 3 === 0) { at(x, y, n, () => { const z = 0.7 + u * 0.9; shape([[-5 * z, 0], [-5.6 * z, -4 * z, -1 * z, -5 * z], [4 * z, -5.4 * z, 5 * z, -1 * z], [5 * z, 4 * z, 0.6 * z, 4.6 * z], [-4 * z, 5 * z, -5 * z, 0]]); g.closePath(); fill(`rgba(214,230,255,${a})`); ink('255,255,255', a, 1.1); }); } else if (n % 3 === 1) at(x, y, 0.16, () => { g.scale(1, -1); flame(0, 0, 4.4, 20, now, a, n); }); else { poly([[x + 1.6, y - 8], [x + 3.6, y, x, y + 2.6], [x - 3.8, y + 1, x + 1.6, y - 8]], `rgba(196,50,48,${a})`); } }
      rank(now, 0, 1);
    },
    sea({ s, now, p }) {
      // 着火的山斜着落进海里；右边三分之一的海变红
      const d = p.drop, b = p.blood; sky(0.6); haze(lerp(330, 316, d), lerp(20, 170, d), 180, 130, 1.2, FIRE); water(0, 2, 0.12 + 0.2 * d * (1 - b), 178); const X = lerp(420, 316, d), Y = lerp(20, 206, d * d);
      at(X, Y, lerp(-0.5, 0.08, d), () => { for (let n = 0; n < 9; n++) flame(-52 + n * 13, -24 - (n > 1 && n < 7 ? 26 : 0) - (n === 4 ? 12 : 0), 12, 46 + (n % 3) * 12, now, 1, n * 1.4); poly([[-72, 12], [-58, -20], [-40, -30], [-26, -58], [-8, -54], [6, -72], [22, -50], [36, -44], [50, -16], [72, 12], [30, 34, -20, 30], [-60, 26, -72, 12]], '#4a2c2c', '255,170,100', 1, 2); for (let n = 0; n < 18; n++) { const [u, v] = RND[n + 33], x = -50 + u * 96, y = -36 + v * 48; shape([[x, y], [x + 7, y + 6, x + 5, y + 16]]); ink(n % 2 ? '255,140,70' : '120,66,56', 0.9, 1.6); } for (let n = 0; n < 6; n++) flame(-44 + n * 17, 8 - (n % 2) * 16, 7, 25, now, 0.95, n * 2.2); });
      water(3, 8, 0.12 + 0.24 * d * (1 - b), 178); if (d > 0.6) { const e = (d - 0.6) * 2.5; for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 70], t = (now * 0.4 + w) % 1; ell(316 + (u - 0.5) * 190 * (0.5 + t * 0.6), 212 - Math.sin(Math.PI * t) * (20 + v * 44), 2.3, 2.3); fill(`rgba(226,238,255,${e * (1 - t) * (1 - 0.6 * b)})`); } smoke(316, 196, 170, now, 0.75 * e, { w: 34, c: '180,190,220', n: 20 }); }
      if (b > 0.01) { const q = g.createLinearGradient(250, 0, 306, 0); q.addColorStop(0, 'rgba(136,26,34,0)'); q.addColorStop(1, `rgba(136,26,34,${0.74 * b})`); g.fillStyle = q; g.fillRect(250, 206, R, 500); }
      const boat = (x, y, k, a, wreck) => at(x, y + Math.sin(now * 1.1 + x) * 1.6, a, () => { g.scale(k, k); K.ship({ sail: wreck ? 0.4 : 1 }); }); boat(48, 214, 0.52, 0, 0); boat(168, 216, 0.5, 0, 0); if (b < 0.98 || b >= 0) { const w = ramp(b, 0.2, 1); g.save(); g.beginPath(); g.rect(L, -400, R - L, 648); g.clip(); boat(372, 236 + 20 * w, 0.52, 0.75 * w, w > 0.5); g.restore(); if (w > 0.4) for (const [x, y, r] of [[330, 250, 0.2], [400, 256, -0.3], [350, 262, -0.1]]) at(x, y, r + Math.sin(now + x) * 0.05, () => { box(-13, -2.4, 26, 5, '#5a4030', '236,190,140', w, 1.1); }); }
      [[36, 256], [92, 246], [140, 262], [196, 248], [228, 266], [-60, 254], [306, 270], [372, 278], [448, 258]].forEach(([x, y], n) => { const dead = n > 5 ? b : 0; fade(1 - 0.45 * dead, () => at(x + Math.sin(now * 0.6 + n * 2) * 7 * (1 - dead), y - 6 * dead, Math.PI * dead, () => { g.scale(n % 2 ? 0.62 : -0.62, 0.62); G.fish(0, 0, 1, dead ? n : now + n); })); }); rank(now, 1, 1);
    },
    torch({ s, now }) {
      // 一颗大星，像火把一样拖着火落下来
      sky(1); rank(now, 2, 1 - ramp(s, 4, 6) * 0.5); hills(236, L, R, 1); fields(now, 246); const k = cl(s / 6.2), q = k * k * 0.55 + k * 0.45, X = lerp(404, 172, q), Y = lerp(-30, 184, q); haze(X, Y, 210, 170, 1.3, FIRE); for (let n = 26; n >= 0; n--) { const u = n / 26, w = Math.sin(now * 3 + n * 0.8) * 5 * u, x = X + u * 162 + w, y = Y - u * 150 + w; at(x, y, 0.82, () => flame(0, 6, 20 * (1 - u * 0.72), 48 * (1 - u * 0.45), now, 1 - u * 0.75, n)); } haze(X, Y, 60, 60, 2, '255,240,200'); star(X, Y, 13, now, 1); for (let n = 0; n < 24; n++) { const [u, v, w] = RND[n + 11], t = (now * 0.4 + w) % 1; ell(X + 30 + u * 130 + t * 8, Y - 20 - u * 120 + v * 20 + t * 34, 1.8, 1.8); fill(`rgba(255,190,110,${Math.sin(Math.PI * t)})`); }
    },
    rivers({ s, now }) {
      // 三条河从山泉流下来，星落进右边那条
      sky(0.8); hills(118, L, R, 1); G.land((x) => 118 + Math.sin(x * 0.02) * 4, L, R, '#20323c', LEAF); const h = ramp(s, 1.4, 2.4), k = ramp(s, 2.2, 6), rv = (x0, x1, sw, seed, bad) => { const A = [], C = []; for (let t = 0; t <= 1.001; t += 0.05) { const x = lerp(x0, x1, t) + Math.sin(t * 5.2 + seed) * sw * (0.4 + t), y = lerp(126, 330, t), w = lerp(5, 25, t); A.push([x - w, y]); C.push([x + w, y]); } const D = [...A, ...C.reverse()]; path(D); g.closePath(); fill('#3d6cb4'); ink(LAMP, 0.95, 1.4); g.save(); path(D); g.clip(); if (bad) { g.fillStyle = `rgba(120,122,40,${0.92})`; g.fillRect(L, 100, R - L, 24 + 230 * bad); } for (let n = 0; n < 26; n++) { const [u, v] = RND[n + seed * 9], t = (now * 0.16 + u) % 1, x = lerp(x0, x1, t) + Math.sin(t * 5.2 + seed) * sw * (0.4 + t) + (v - 0.5) * lerp(6, 40, t), y = lerp(126, 330, t); seg(x, y, x + 3, y + 8 + t * 8, bad > t ? '226,226,140' : LAMP, 0.8, 1.2); } g.restore(); };
      const spring = (x, y, bad) => { for (const [d, e, r, c] of [[-24, 4, 13, '#3c4364'], [22, 5, 14, '#3c4364'], [-13, -5, 13, '#4a5070'], [13, -8, 15, '#4a5070'], [-1, -17, 12, '#565d80']]) { poly([[x + d - r, y + e + 4], [x + d - r * 0.8, y + e - r * 0.7], [x + d - r * 0.1, y + e - r], [x + d + r * 0.7, y + e - r * 0.6], [x + d + r, y + e + 4]], c, STONE, 0.95, 1.2); } const c = bad > 0.1 ? '#8c8c3a' : '#5f92dc'; poly([[x - 4, y - 14], [x + 3, y - 14], [x + 7, y + 8], [x - 8, y + 8]], c, LAMP, 0.9, 1); for (let n = 0; n < 6; n++) { const t = (now * 0.6 + n / 6) % 1; seg(x - 3 + (n % 3) * 3, y - 12 + t * 16, x - 3.4 + (n % 3) * 3.4, y - 8 + t * 16, bad > 0.1 ? '236,236,160' : '240,247,255', Math.sin(Math.PI * t), 1.2); } };
      rv(-120, -190, 16, 5, 0); rv(66, 40, 14, 1, 0); rv(188, 176, 13, 3, 0); rv(312, 344, 14, 2, k); rv(500, 560, 16, 4, k); spring(-120, 124, 0); spring(66, 124, 0); spring(188, 124, 0); spring(312, 124, k); spring(500, 124, k); for (const [x, y, z] of [[20, 176, 1], [122, 158, 0.9], [246, 170, 0.95], [126, 226, 1.2], [252, 238, 1.25], [408, 186, 1], [-60, 200, 1.1]]) G.plant('round', x, y, z, now, x);
      const f = ramp(s, 0, 1.8), X = lerp(430, 316, f), Y = lerp(-20, 146, f * f); haze(X, Y, 130, 110, 1.4 * (1 - 0.4 * k), FIRE); if (f < 1 || h < 1) for (let n = 12; n >= 0; n--) at(X + n * 7, Y - n * 10, 0.6, () => flame(0, 4, 13 * (1 - n * 0.05), 32, now, (1 - n / 14) * (1 - h), n)); star(X, Y, 11, now, 1 - 0.3 * h); if (h > 0) for (let n = 0; n < 22; n++) { const [u, v] = RND[n + 250], t = (now * 0.5 + v) % 1; ell(316 + (u - 0.5) * 80 * (0.4 + t), 148 - Math.sin(Math.PI * t) * 30, 1.9, 1.9); fill(`rgba(240,238,180,${(1 - t) * h})`); }
    },
    worm({ s, now }) {
      // 近看：水边一丛苦艾；对面的水一罐清、一罐变黄绿
      const k = ramp(s, 1.6, 5.6); sky(0.8); hills(150, L, R, 0.8); fields(now, 166, '#20303a'); g.fillStyle = '#2c528e'; g.fillRect(L, 226, R - L, 500); { const e = lerp(-100, 146, k), q = g.createLinearGradient(L, 0, R, 0); void e; g.fillStyle = `rgba(126,126,44,${0.92})`; const w = lerp(0, 760, k); if (w > 1) { g.beginPath(); g.moveTo(118 - w * 0.5, 226); for (let n = 0; n <= 10; n++) g.lineTo(118 + w * 0.42 + Math.sin(n * 1.7 + now) * 5, 226 + n * 40); g.lineTo(118 - w * 0.6, 640); g.closePath(); g.fill(); } } seg(L, 226, R, 226, LAMP, 1, 1.5); for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 14], x = L + u * (R - L) + Math.sin(now + n) * 4, y = 234 + v * 56; seg(x, y, x + 16 + v * 16, y, LAMP, 0.6, 1.1); }
      haze(120, 120, 130, 130, 0.9, WORM); for (let n = 0; n < 15; n++) { const [r1, r2, r3] = RND[n + 311], a = (n - 7) * 0.13 + (r1 - 0.5) * 0.16, h = (150 - Math.abs(n - 7) * 9) * (0.78 + r2 * 0.3), x0 = 118 + (n - 7) * 3, w = Math.sin(now * 0.8 + n) * 3 + (n - 7) * 3.4, P = (t) => [x0 + Math.sin(a) * h * t + w * t * t, 230 - Math.cos(a) * h * t + Math.abs(n - 7) * 2.2 * t * t]; const S = []; for (let t = 0; t <= 1.001; t += 0.1) S.push(P(t)); path(S); ink('124,140,112', 1, 2); for (let m = 2; m < 10; m += 1.5) { const [x, y] = P(m / 10), e = Math.floor(m * 2 + n) % 2 ? 1 : -1, l = (22 - m * 1.4) * (0.8 + r3 * 0.4), d = 1.1 + (r2 - 0.5) * 0.5, X = x + e * Math.sin(d) * l, Y = y - Math.cos(d) * l * 0.6 + 3, c = (n + Math.floor(m)) % 3 ? '168,192,166' : '196,212,190'; shape([[x, y], [(x + X) / 2, y - 3, X, Y]]); ink(c, 1, 1.8); for (const q of [0.45, 0.75]) for (const z of [-1, 1]) { const u = lerp(x, X, q), v = lerp(y, Y, q) - 1; seg(u, v, u + e * 5, v + z * 5, c, 1, 1.5); } } if (n % 2) for (let m = 0; m < 6; m++) { const [x, y] = P(0.7 + m * 0.055); ell(x + (m % 2 ? 4 : -4), y + 3, 2.1, 2.1); fill('#d8c868'); } }
      star(118, 34, 7, now, 1 - 0.4 * k); jar(282, 222, 66, 1); jar(346, 222, 56, 1); for (const [x, h, bad] of [[282, 66, k], [346, 56, 0]]) { ell(x, 222 - h, h * 0.16, 3); fill(bad > 0.4 ? '#a8a848' : '#5a8ad8'); ink(LAMP, 1, 1); } for (let n = 0; n < 14; n++) { const [u, , w] = RND[n + 77], t = (now * 0.2 + w) % 1; ell(60 + u * 120 + t * 20, 130 + t * 98, 1.8, 2.4); fill(`rgba(${WORM},${ramp(s, 0.8, 2) * Math.sin(Math.PI * t)})`); }
    },
    drink({ s, now }) {
      // 水边的人：喝的那几个一个个灭了
      V.cam(1, 200, 208, 1.32, () => { sky(0.7); hills(140, L, R, 0.8); fields(now, 152, '#222c3c'); const E = (x) => 236 + Math.sin(x * 0.02) * 6; const S = []; for (let x = L; x <= R; x += 10) S.push([x, E(x)]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#6e6e34'); path(S); ink('226,226,150', 1, 1.6); for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 14], x = L + ((u + now * 0.01) % 1) * (R - L), y = 248 + v * 46; seg(x, y, x + 18, y, '226,226,150', 0.6, 1.1); }
      homes(66, 176, 0.86, now, 1); homes(350, 180, 0.86, now, 1, 2); homes(-120, 178, 0.86, now, 1, 1); homes(520, 178, 0.86, now, 1, 3); [[36, 214, 0], [82, 224, 1.4], [122, 206, 9], [150, 226, 2.2], [196, 220, 3], [226, 202, 9], [258, 224, 3.8], [302, 212, 9], [326, 226, 4.6], [372, 216, 5.2], [-40, 218, 3], [446, 218, 4]].forEach(([x, y, t], n) => { const q = t > 8 ? 0 : ramp(s, 0.8 + t * 0.8, 2.1 + t * 0.8), c = ramp(s, t * 0.8 - 0.4, 0.5 + t * 0.8); poly([[x + 11, y + 6], [x + 13, y + 13, x + 18, y + 13], [x + 23, y + 13, x + 25, y + 6]], '#8a5a3a', '255,220,180', 1, 1); ell(x + 18, y + 6, 7, 2); fill(t > 8 ? '#2a2018' : `rgba(180,180,80,${1 - 0.8 * c})`); light(x, y, 6, LAMP, 1 - q); gone(x, y, 6, q); }); });
    },
    lights({ s, now }) {
      // 太阳、月亮、星，各有三分之一黑了
      const k = ramp(s, 1.4, 5); sky(1 - 0.35 * k); rank(now, 3, 1); const dark = (x, y, r, c) => { g.save(); g.beginPath(); g.arc(x, y, r + 1.4, 0, TAU); g.clip(); const e = x + r - (r * 2 * 0.36) * k; g.beginPath(); g.moveTo(x + r + 4, y - r - 4); g.lineTo(e, y - r - 4); g.quadraticCurveTo(e - r * 0.16, y, e, y + r + 4); g.lineTo(x + r + 4, y + r + 4); g.closePath(); fill('#0c1022'); ink('120,84,70', 0.9, 1.2); g.restore(); ring(x, y, r, c, 0.6, 1.3); };
      haze(112, 164, 190, 170, 1.1, GOLD); for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU, c = Math.cos(t), off = c > 0.42 ? 1 - k : 1; seg(112 + c * 60, 164 + Math.sin(t) * 60, 112 + c * (n % 2 ? 72 : 86), 164 + Math.sin(t) * (n % 2 ? 72 : 86), '255,226,158', 0.95 * off, 2.2); } ell(112, 164, 52, 52); fill('#ffe29e'); ink('255,244,214', 1, 2); ring(112, 164, 40, '226,164,76', 0.5, 1.2); dark(112, 164, 52, '255,220,150');
      at(292, 158, 0, () => { g.scale(2.3, 2.3); moon(0, 0, 1); }); dark(292, 158, 39, '236,220,180'); [[210, 104], [232, 250], [188, 240], [36, 252], [366, 238], [24, 92], [330, 254], [214, 176], [376, 92]].forEach(([x, y], n) => { const o = n % 3 === 2 ? 1 - k : 1; star(x, y, 6, now, o); gone(x, y, 5, 1 - o); }); [[-60, 150], [-110, 220], [470, 130], [510, 220], [-20, 100], [560, 160]].forEach(([x, y], n) => { const o = n % 3 === 2 ? 1 - k : 1; star(x, y, 6, now, o); gone(x, y, 5, 1 - o); });
    },
    hours({ s, now }) {
      // 一条天路：太阳走过三段，第三段没有光；月亮也走过三段，第三段也没有光
      const P = [0, 1, 2, 3, 4, 5].map((n) => [36 + n * 65.6, 150 - Math.sin(Math.PI * ((n % 3) + 0.5) / 3) * 74]), O = P.map((_, n) => ramp(s, 0.2 + n * 1.05, 1.7 + n * 1.05)); sky(0.75);
      const q = g.createLinearGradient(-20, 0, 420, 0); [[0, '120,156,214', O[0]], [0.26, '120,156,214', O[1]], [0.36, '4,6,14', O[2]], [0.44, '4,6,14', O[2]], [0.55, '40,66,128', O[3]], [0.76, '40,66,128', O[4]], [0.88, '4,6,14', O[5]], [1, '4,6,14', O[5]]].forEach(([t, c, o]) => q.addColorStop(t, `rgba(${c},${0.92 * o})`)); g.fillStyle = q; g.fillRect(L, -400, R - L, 1200); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 5], x = 216 + u * 118; ell(x, -60 + v * 230, 1.4, 1.4); fill(`rgba(240,246,255,${0.95 * O[x < 270 ? 3 : 4]})`); }
      P.forEach(([x, y], n) => { if (n % 3 === 2) { fade(O[n], () => { haze(x, y, 60, 50, 0.9, '90,40,40'); ell(x, y, 19, 19); fill('#05060c'); ink(n < 3 ? '190,130,80' : '130,140,180', 1, 1.6); }); } else if (n < 3) G.sun(x, y, 18, now, O[n]); else at(x, y, 0, () => { g.scale(1.1, 1.1); moon(0, 0, O[n]); }); });
      fields(now, 216, '#16203a'); [[34, 0, 0.1, 0], [100, 1, 0.1, 1], [166, 2, 1, 3], [232, 3, 1, 2], [298, 4, 1, 1], [364, 5, 1, 0]].forEach(([x, n, l, z]) => homes(x, 246 + (n % 2) * 8, 0.62, now, l * O[n], z)); homes(-90, 246, 0.8, now, 0.1, 2); homes(500, 246, 0.8, now, 1, 3);
    },
    eagle({ s, now }) {
      const k = ramp(s, 0, 5); sky(1); hills(216, L, R, 0.9); fields(now, 226); homes(70, 250, 0.9, now, 1); homes(206, 262, 0.95, now, 1, 1); homes(340, 250, 0.9, now, 1, 2); homes(-90, 252, 0.9, now, 1, 3); homes(500, 252, 0.9, now, 1, 1); const X = lerp(-30, 206, k), Y = 98 - Math.sin(Math.PI * k * 0.5) * 18; haze(X, Y, 170, 110, 0.8, GOLD); { const r = lerp(1.2, 0.16, k); G.eagle(X, Y, 1.95, now, r); at(X, Y, r, () => { g.scale(1.95, 1.95); poly([[-4.6, -9], [-5, -17, 0, -19.6], [5, -17, 4.6, -9]], '#6e5230', GOLD, 1, 1); poly([[-1.8, -18], [-1.6, -22, 0.6, -24.4], [2.2, -21, 1.8, -18]], '#e2b660', '90,60,30', 1, 0.6); for (let n = 0; n < 3; n++) seg(-2.4 + n * 2.4, -15, -2.8 + n * 2.8, -10, GOLD, 0.6, 0.6); }); } [[1.1, 0], [1.57, 1], [2.04, 2]].forEach(([a, n]) => sound(X + (n - 1) * 26, Y + 34, a + (1.57 - a) * -0.6, now + n * 0.3, ramp(s, 2.4 + n * 0.9, 3.4 + n * 0.9), { reach: 150, wide: 0.42, n: 46, c: '255,190,140' }));
    },
    three({ s, now }) {
      // 四支吹过的放低了，三支还没吹的举起来，正对着地
      sky(0.9); hills(232, L, R, 0.8); fields(now, 240); homes(110, 264, 0.8, now, 0.9); homes(300, 266, 0.8, now, 0.9, 1); homes(-90, 262, 0.8, now, 0.9, 3); homes(500, 262, 0.8, now, 0.9, 2); for (let n = 0; n < 4; n++) { const x = 44 + n * 104, q = ramp(s, 0.2, 1.8); angel(x, 42, now + n, 0.75 - 0.4 * q, 0.34); shofar(x - 18, lerp(62, 70, q), 0.44, { rot: lerp(0, 0.75, q), a: 1 - 0.45 * q, glow: 0.2 }); } for (let n = 0; n < 3; n++) { const x = 80 + n * 120, q = ramp(s, 1.6 + n * 1.1, 3.4 + n * 1.1); angel(x, 122, now + n * 2, 0.45 + 0.55 * q, 0.7); shofar(x - 40, lerp(196, 178, q), 1.05, { rot: lerp(0.7, 0.05, q), glow: 0.4 + 0.9 * q, a: 0.7 + 0.3 * q }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
