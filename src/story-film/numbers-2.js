// 《民数记》第 2 章故事版的画面：会幕在正中，利未人围在里圈，十二支派分四面扎营；起行时一批接一批。
// 摩西 金加一根杖，亚伦 橙，利未人 淡紫，十二支派各有颜色（numbers-1.js 的 TRIBES）。东边在右，北边在上。
//
// ── 整个营地的布景在这里，后面各章都用 ──  从本文件 import { camp12 }；const C = camp12(K);  // 连同 numbers-1 的 numProps(K)（会幕、器物、大旗、人群……）全部
//   const V = C.ground({ x, y, k, fx, fy })     从南面高处看下去的镜头。单位是肘；会幕院子的中心是 (0, 0)，东 +、北 +。(fx, fy) 这一点落在画面 (x, y)。
//       全景：C.ground({ x: 200, y: 176, k: 1.08 })（地平线放 y ≈ 78）；看东边：C.ground({ x: 210, y: 190, k: 1.9, fx: 110 })
//   C.whole(V, now, { flag, come, tents, lit, levi, court, fire, a, shrine, inner })   一次画完整座营地，前后遮挡已排好
//       flag / come / a 给数字或 (i) => 0–1：第 i 支派的大旗立起几成、人到了几成、浓淡；tents 帐篷 0–1，lit 帐里的灯；levi 利未人 0–1；court 0 不画院子；fire 坛上的火；
//       mid 会幕和院子的浓淡（0 不画，拔营后用）；shrine 传给会幕的选项；inner(V) 会幕之后、南边三支派之前再画的东西（云、火）
//   C.tribe(V, i, now, o)  只画一支派；C.levites(V, now, a, side)  利未人和祭司，side 'W' 革顺 'S' 哥辖 'N' 米拉利 'E' 摩西与亚伦父子，不给就全部；C.center(V, now, o)  院子和会幕
//   C.AT[i] / C.LEVI_AT[side]  营地中心（肘）；C.V(V, X, Y, Z) → 画面坐标
//   C.SIDES = { E, S, W, N }  每边三支派的号码，第一个是领头的（犹大、流便、以法莲、但）
//   C.march(now, n, q, { far })   起行的长队，从近处走到地平线：先后是 东营、南营、利未人抬着圣物、西营、北营。n 走到第几批（0–4），q 这一批走上来几成；far 地平线
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, SAND } from './legacy/exodus-1.js';
import { LEVI, TRIBES, numProps } from './numbers-1.js';

const RND = (() => { const r = seeded(402); return Array.from({ length: 1200 }, () => r()); })();
const SIDES = { E: [3, 4, 5], S: [0, 1, 2], W: [6, 7, 8], N: [9, 10, 11] };
const AT = [[0, -128], [-82, -124], [82, -124], [152, 0], [130, 80], [130, -80], [-152, 0], [-130, 80], [-130, -80], [0, 126], [-72, 126], [72, 126]];
const LEVI_AT = { W: [-74, 0], S: [0, -58], N: [0, 52], E: [72, 0] };

export function camp12(K) {
  const { light } = K, N = numProps(K), { altar, ark, banner, court, glow, heap, laver, moses, near, one, lowTent, shrine, spark, spot, view } = N;
  const ground = ({ x = 200, y = 176, k = 1.08, fx = 0, fy = 0 } = {}) => view({ x, y, k, ox: 50 + fx, oy: 25 + fy, ax: 0.98, ay: 0.04, bx: 0.16, by: 0.5 });
  const P = (V, X, Y, Z = 0) => V(50 + X, 25 + Y, Z);
  const num = (f, i, d = 1) => (typeof f === 'function' ? f(i) : f ?? d);
  const tribe = (V, i, now, { flag = 1, come = 1, tents = 1, lit = 0.5, a = 1 } = {}) => N.fade(num(a, i), () => { const [x, y] = P(V, ...AT[i]), k = V.k, z = k * 0.47, f = num(flag, i), c = num(come, i), u = num(tents, i), R0 = 6.7 * z * Math.sqrt(TRIBES[i].n); if (u > 0.02) for (let m = 0; m < 6; m++) { const t = m * 1.047 + RND[i * 6 + m] * 0.7; lowTent(x + Math.cos(t) * R0 * 1.02, y + Math.sin(t) * R0 * 0.5 + 3 * k, k * 0.4 * u, lit, u); } if (f > 0.02) banner(x, y - 1, 31 * k * f, i, now); if (c > 0.01) heap(x, y + 2 * k, i, c, { k: z, now, from: c < 1 ? [x + (x - 200) * 0.3, y + 40] : null }); });
  const levites = (V, now, a = 1, side) => { for (const [s, n] of [['N', 6.2], ['W', 7.5], ['E', 0], ['S', 8.6]]) { if (side && side !== s) continue; const [x, y] = P(V, ...LEVI_AT[s]), k = V.k, wide = s === 'N' || s === 'S'; if (s === 'E') { N.fade(a, () => { moses(x, y - 3 * k, 0.8 * k); one(x + 9 * k, y + 1 * k, AARON, 3.2 * k, 1, now); for (let m = 0; m < 2; m++) one(x + (15 + m * 6) * k, y + (-5 + m * 9) * k, AARON, 1.9 * k, 1, now); }); continue; } for (let m = 0; m < n * 2; m++) { const [u, v] = spot(m, n * 2, Math.round(n * 10)); light(x + u * k * (wide ? 34 : 11), y + v * k * (wide ? 4.5 : 11), 1.9 * k, LEVI, a); } } };
  const center = (V, now, { fire = 0.6, court: c = 1, o = {} } = {}) => { const inner = () => { shrine(V.shift(18, 20), now, { screen: 1, ...o }); if (c) { laver(V, 61, 25, now, {}); altar(V, 76, 25, now, { poles: 0, fire }); } }; c ? court(V, now, { inner }) : inner(); };
  const whole = (V, now, { flag = 1, come = 1, tents = 1, lit = 0.5, levi = 1, court: c = 1, fire = 0.6, a = 1, shrine: o, inner, mid = 1 } = {}) => { const T = (list) => list.forEach((i) => tribe(V, i, now, { flag, come, tents, lit, a })); T([10, 9, 11, 7, 4]); if (levi) levites(V, now, levi, 'N'); T([6, 3]); if (levi) { levites(V, now, levi, 'W'); levites(V, now, levi, 'E'); } if (mid > 0.02) N.fade(mid, () => center(V, now, { fire, court: c, o })); inner?.(V); if (levi) levites(V, now, levi, 'S'); T([8, 5, 1, 0, 2]); };

  // ── 起行 ──
  const WAY = (t, far = 108) => { const u = cl(t, -0.2, 1.08), z = lerp(1.5, 0.26, cl(u) ** 0.78), y = lerp(262, far, 1 - (1 - cl(u)) ** 1.7) + (u < 0 ? -u * 160 : 0); return [200 + Math.sin(u * 7 - 1.75) * 150 * z ** 1.1, y, z]; };
  const GROUPS = [SIDES.E, SIDES.S, null, SIDES.W, SIDES.N];
  /** 一支派的一段队伍：旗在前 */
  const file = (i, t, now, far, len = 0.05) => { const n = Math.round(TRIBES[i].n * 0.5); for (let m = 0; m < n; m++) { const [x, y, z] = WAY(t - (m / n) * len, far); spark(x + (RND[m + i * 40] - 0.5) * 26 * z, y + (RND[m + i * 40 + 500] - 0.5) * 15 * z - Math.abs(Math.sin(now * 3 + m)) * 1.4 * z, 3 * z, TRIBES[i].c); } const [x, y, z] = WAY(t + 0.004, far); banner(x, y, 52 * z, i, now); };
  const holyThings = (t, now, far) => { for (let m = 0; m < 15; m++) { const [x, y, z] = WAY(t - 0.075 + m * 0.01, far); light(x + (RND[m] - 0.5) * 34 * z, y + (RND[m + 20] - 0.5) * 16 * z, 3.6 * z, LEVI, 1); } const [x, y, z] = WAY(t, far); glow(x, y - 8 * z, 74 * z, 0.6, GOLD); ark(near({ x, y: y - 9 * z, k: 15 * z }), 0, 0, now, {}); for (const e of [-1, 1]) for (const d of [-2, 5]) light(x + e * 34 * z, y + (d - 6) * z, 4 * z, LEVI, 1); };
  const march = (now, n, q, { far = 108 } = {}) => { for (let j = 0; j <= n; j++) { const e = ease(cl(q)), t0 = 0.24 + (n - j) * 0.2, t = j === n ? lerp(-0.05, t0, e) : t0 - 0.2 * (1 - e); if (GROUPS[j]) GROUPS[j].forEach((i, m) => file(i, t - m * 0.062, now, far)); else holyThings(t - 0.07, now, far); } };
  return { ...N, AT, LEVI_AT, SIDES, V: P, center, ground, holyThings, levites, march, tribe, whole };
}

export const BEATS = [
  ['在自己父家的旗号旁边', 'own', 7.5], ['在它四周扎营', 'around', 8],
  ['犹大营的大旗立在这里', 'east1', 7.5], ['挨着他扎营的是以萨迦支派', 'east2', 7.5], ['总共十八万六千四百人', 'go0', 8],
  ['流便营的大旗在南边', 'south1', 7.5], ['挨着他扎营的是西缅支派', 'south2', 7.5], ['总共十五万一千四百五十人', 'go1', 8],
  ['利未人的营在各营中间', 'middle', 7.5], ['他们怎样扎营，就怎样起行', 'go2', 8],
  ['以法莲营的大旗在西边', 'west1', 7.5], ['挨着他的是玛拿西支派', 'west2', 7.5], ['总共十万八千一百人', 'go3', 8],
  ['但营的大旗在北边', 'north1', 7.5], ['挨着他扎营的是亚设支派', 'north2', 7.5], ['总共十五万七千六百人', 'go4', 8],
  ['四面的营合起来', 'sum', 8.5], ['利未人没有数在里面', 'levi', 7.5], ['以色列人就照耶和华吩咐的做了', 'all', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { dawn, light, sky } = K, C = camp12(K), { banner, center, day, earth, far, glow, ground, levites, longTent, march, moonAt, spark, spot, sun, tribe, whole } = C;
  const plain = (y, d, c = '#33293a') => { day(d); far(y - 4, 0.7); earth(y, c, SAND, 0.5); };
  /** 地平线以上才画太阳 */
  const lowSun = (x, y, r, now, h) => { K.g.save(); K.g.beginPath(); K.g.rect(L - 300, -400, R - L + 600, 400 + h); K.g.clip(); sun(x, y, r, now); K.g.restore(); };
  /** 看一边的三个营：step 0 先立领头的旗，1 再来两支。东是日出，南是正午，西是日落，北是夜里 */
  const side = (sd, step, s, now) => {
    const w = { E: { x: 214, y: 176, fx: 112, fy: 0 }, S: { x: 200, y: 206, fx: 0, fy: -104 }, W: { x: 186, y: 176, fx: -112, fy: 0 }, N: { x: 200, y: 186, fx: 0, fy: 92 } }[sd], ids = SIDES[sd], V = ground({ ...w, k: lerp(2.3, 1.62, step ? ramp(s, 0, 3) : 0) }), h = { E: 92, S: 60, W: 92, N: 98 }[sd], q = ramp(s, 0, 6);
    if (sd === 'E') { plain(h, step ? 0.72 : lerp(0.35, 0.65, q)); glow(338, h, 150, 0.55, '246,190,120'); lowSun(338, h + 12 - 34 * (step ? 1 + q * 0.5 : q), 12, now, h); }
    if (sd === 'S') { plain(h, 0.85); }
    if (sd === 'W') { plain(h, step ? lerp(0.5, 0.36, q) : 0.55); glow(60, h, 150, 0.5, '240,140,96'); lowSun(60, h - 34 + 40 * (step + q) / 2, 12, now, h); }
    if (sd === 'N') { plain(h, 0.06, '#241f34'); moonAt(lerp(326, 290, (step + q) / 2), 42, 13, 0.6, 1); }
    const lit = { E: 0.3, S: 0.1, W: 0.45, N: 0.95 }[sd], T = (i, o) => tribe(V, i, now, { lit, ...o }), lead = () => T(ids[0], step ? {} : { flag: ramp(s, 0.2, 1.8), come: ramp(s, 1, 6.2), tents: ramp(s, 0.4, 2) }), more = (n) => { if (step) { const b = 0.3 + (n - 1) * 2.4; T(ids[n], { flag: ramp(s, b, b + 1.2), come: ramp(s, b + 0.5, b + 3.6), tents: ramp(s, b, b + 1.2) }); } }, mid = () => center(V, now, { fire: 0.7 });
    if (sd === 'N') { more(1); more(2); lead(); levites(V, now, 1, 'N'); mid(); } else if (sd === 'S') { mid(); levites(V, now, 1, 'S'); more(1); more(2); lead(); } else { more(1); lead(); levites(V, now, 1, sd); mid(); more(2); }
  };
  const go = (n, s, now, d) => { plain(104, d); if (n === 0) glow(300, 100, 150, 0.4, '246,190,120'); march(now, n, s / 6.6, { far: 100 }); };

  return {
    own: ({ s, now }) => {
      // 一面大旗立起来，一家家人举着自己的小旗号走到旁边，支起帐篷
      plain(128, 0.55); const q = ramp(s, 0, 1.6); glow(230, 120, 130, 0.25 * q, TRIBES[9].c); [[-60, 170, 0.8], [56, 176, 0.95], [356, 172, 0.95], [470, 180, 0.9], [92, 236, 1.25], [330, 240, 1.25]].forEach(([x, y, k], n) => { const a = ramp(s, 1.4 + n * 0.5, 3 + n * 0.5); longTent(x, y, k * (0.6 + 0.4 * a), 0.6 * a, a); }); banner(186, 214, 172 * q, 9, now); [[118, 214], [276, 212], [170, 246], [244, 250]].forEach(([x, y], n) => { const a = ramp(s, 1 + n * 0.7, 3.8 + n * 0.7), X = lerp(n % 2 ? 430 : -40, x, a); banner(X, y, 44, 9, now + n); for (let m = 0; m < 9; m++) { const [u, v] = spot(m, 9, n * 23); light(X + 4 + u * 26, y + 6 + v * 10, 4, TRIBES[9].c, 1); } });
    },
    around: ({ s, now }) => {
      // 空地正中立着会幕，帐篷从里往外一圈圈支起来，都朝着它
      const k = ramp(s, 0, 6); plain(82, 0.5); const V = ground({ y: 182, k: lerp(2.1, 1.1, k) }); glow(...C.V(V, 0, 0, 8), 120, 0.4, GOLD); whole(V, now, { flag: 0, come: 0, levi: ramp(s, 1.6, 3), tents: ramp(s, 2.6, 6), lit: 0.6 }); for (let n = 0; n < 110; n++) { const t = RND[n] * TAU, z = ramp(s, RND[n + 200] * 2, 4 + RND[n + 200] * 3), r = lerp(2.4, 1.02 + RND[n + 400] * 0.24, z), [x, y] = C.V(V, Math.cos(t) * 142 * r, Math.sin(t) * 126 * r); if (y > 88) spark(x, y, 2.4, LAMP, 0.95); }
    },
    east1: ({ s, now }) => side('E', 0, s, now), east2: ({ s, now }) => side('E', 1, s, now), go0: ({ s, now }) => go(0, s, now, 0.7),
    south1: ({ s, now }) => side('S', 0, s, now), south2: ({ s, now }) => side('S', 1, s, now), go1: ({ s, now }) => go(1, s, now, 0.62),
    middle: ({ s, now }) => {
      // 会幕在正中，利未人一圈亮起来；外面四面的营暗一点
      const k = ramp(s, 0, 5); plain(64, 0.4); const V = ground({ y: 176, k: lerp(1.15, 2.05, k) }); glow(...C.V(V, 0, 0, 8), 150, 0.5 * k, GOLD); whole(V, now, { levi: ramp(s, 1.6, 4), a: lerp(1, 0.6, k), lit: 0.3 });
    },
    go2: ({ s, now }) => go(2, s, now, 0.55),
    west1: ({ s, now }) => side('W', 0, s, now), west2: ({ s, now }) => side('W', 1, s, now), go3: ({ s, now }) => go(3, s, now, 0.45),
    north1: ({ s, now }) => side('N', 0, s, now), north2: ({ s, now }) => side('N', 1, s, now), go4: ({ s, now }) => go(4, s, now, 0.3),
    sum: ({ s, now }) => {
      // 从高处看：东、南、西、北，一边接一边亮起来
      plain(78, 0.42); const V = ground({ k: 1.1 }), o = { E: 0, S: 1.6, W: 3.2, N: 4.8 }, q = (i, d = 0) => { const b = o[TRIBES[i].side] + d; return ramp(s, b, b + 1.6); }; whole(V, now, { tents: 0, levi: 0, flag: (i) => q(i), come: (i) => q(i, 0.3), fire: 0.5 });
    },
    levi: ({ s, now }) => {
      // 十二支派暗下去，里圈的利未人一边一边走到位：西、南、北，东边是摩西和亚伦
      const V = ground({ y: 178, k: 1.75 }), q = (n) => ramp(s, 0.3 + n * 1.3, 1.9 + n * 1.3), dim = lerp(0.9, 0.3, ramp(s, 0, 2)); plain(66, 0.3); glow(...C.V(V, 0, 0, 8), 160, 0.5 * ramp(s, 4, 6.4), GOLD); for (const i of [10, 9, 11, 7, 4, 6, 3]) tribe(V, i, now, { a: dim }); levites(V, now, q(2), 'N'); levites(V, now, q(0), 'W'); levites(V, now, q(3), 'E'); center(V, now, {}); levites(V, now, q(1), 'S'); for (const i of [8, 5, 1, 0, 2]) tribe(V, i, now, { a: dim });
    },
    all: ({ s, now }) => {
      // 入夜，镜头从会幕慢慢退高，看见整座营地；帐篷里的灯都亮了
      const k = ramp(s, 0, 7); sky(1); dawn(0.42 * (1 - k)); far(lerp(56, 76, k), 0.7); earth(lerp(60, 80, k), '#241f34', SAND, 0.5); const V = ground({ y: lerp(196, 178, k), k: lerp(2.6, 1.08, k) }); glow(...C.V(V, 0, 0, 8), 130, 0.5, GOLD); moonAt(326, 34, 11, 0.6, k); whole(V, now, { lit: 0.3 + 0.7 * k, fire: 0.9 });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
