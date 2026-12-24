// 《申命记》第 3 章故事版的画面：打败巴珊王噩、六十座城、噩的铁床、分河东的地、摩西求看那地、毗斯迦山顶。
// 摩西 金加一根杖，约书亚 天蓝，以色列人 蓝白，噩 大的暗红加环。流便 橙粉、迦得 草绿、玛拿西 淡紫（照约书亚记的 TRIBE）。上帝没有样子，只有从上面来的光。
// 铁床是一张没有东西的床架：只画铁的床框、皮条编的床面和旁边量长短的木尺，光都站在远一点的地方。布景从 deuteronomy-1.js 的 moab(K) 来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, JOSHUA, MUD, SAND, STRAW, TRIBE, WOOD, moab } from './deuteronomy-1.js';

const RND = (() => { const r = seeded(5303); return Array.from({ length: 1200 }, () => r()); })();
const AMMON = '188,204,120', IRON = '186,196,216';

export const BEATS = [
  { at: '往巴珊的高地上去', set: 'climb', dur: 7, p: {} },
  { at: '噩和他所有的人都被打败了', set: 'og', dur: 7.5, p: {} },
  { at: '一共六十座城', set: 'sixty', dur: 8, p: {} },
  { at: '也像西宏那边一样全都杀了', set: 'bar', dur: 7, p: {} },
  { at: '约旦河东边两个王的地', set: 'hermon', dur: 7.5, p: {} },
  { at: '他的床是铁床', set: 'bed', dur: 8, p: {} },
  { at: '摩西把河东的地分了', set: 'share', dur: 7.5, p: {} },
  { at: '用自己的名字给那些村子起名', set: 'jair', dur: 7.5, p: {} },
  { at: '分到地的人还不能歇下', set: 'front', dur: 8, p: {} },
  { at: '你都亲眼看见了', set: 'joshua', dur: 7.5, p: {} },
  { at: '求你让我过去', set: 'plead', dur: 7.5, p: {} },
  { at: '这件事不要再对我提了', set: 'enough', dur: 7, p: {} },
  { at: '你上毗斯迦山顶去', set: 'pisgah', dur: 9, p: {} },
  { at: '给约书亚壮胆', set: 'charge', dur: 7, p: {} },
  { at: '他们就住在伯毗珥对面', set: 'valley', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, moon, path, seg, sky } = K;
  const M = moab(K), { J, X, day, earth, fade, glow, gone, hamlet, haze, longTent, moses, one, prints, quad, shape, town } = M;
  /** 戴雪的高山，山脚中间在 (x, y) */
  const snow = (x, y, w, h) => { const P = [[-1, 0], [-0.84, 0.22], [-0.7, 0.5], [-0.58, 0.62], [-0.46, 0.84], [-0.36, 0.72], [-0.24, 0.78], [-0.1, 1], [0.04, 0.86], [0.14, 0.7], [0.28, 0.82], [0.4, 0.9], [0.5, 0.66], [0.66, 0.52], [0.8, 0.2], [1, 0]].map(([u, v]) => [x + u * w, y - v * h]); path(P); g.closePath(); fill('#2c3c5c'); ink(PALE, 0.95, 1.4); g.save(); path(P); g.closePath(); g.clip(); const Q = []; for (let n = 0; n <= 16; n++) Q.push([x - w * 0.8 + (n / 16) * w * 1.6, y - h * (n % 2 ? 0.5 : 0.66) - RND[n] * h * 0.06]); path([...Q, [x + w, y - h * 1.3], [x - w, y - h * 1.3]]); g.closePath(); fill('rgba(234,242,255,0.95)'); for (let n = 0; n < 9; n++) { const u = (n - 4) / 4; shape([[x + u * w * 0.25, y - h * (0.8 - Math.abs(u) * 0.3)], [x + u * w * 0.5, y - h * 0.4, x + u * w * 0.8, y]]); ink('120,146,190', 0.55, 1); } g.restore(); path(P); ink('240,246,255', 0.95, 1.3); };
  /** 站在河这边往西看：远处一线海，近一点是青山；k 亮了几成 */
  const west = (now, k) => { { const q = g.createLinearGradient(0, 60, 0, 118); q.addColorStop(0, 'rgba(240,190,110,0)'); q.addColorStop(1, `rgba(240,190,110,${0.5 * k})`); g.fillStyle = q; g.fillRect(L - 300, 40, R - L + 600, 78); } X.nile(108, 124, now, ['#2d5a92', '#204678']); J.knoll(-220, 84, 240, 146, { c: '#2a4a3c' }); J.knoll(60, 92, 190, 146, { c: '#2f5442' }); J.knoll(300, 86, 210, 146, { c: '#2a4a3c' }); J.knoll(560, 90, 220, 146, { c: '#2f5442' }); J.ground(144, '#31533f', 0.4); };
  const bank = (now, c) => { X.nile(160, 184, now); for (let n = 0; n < 60; n++) J.rush(L + n * 21, 186, 14, now, n); earth(186, c, SAND, 0.5); };

  return {
    climb({ s, now }) {
      // 队伍往高原上爬；高原边上，噩带着一大片红光和长矛出来
      const k = ramp(s, 0, 6.6); J.day(0.35); X.far(130, 0.6); const f = (x) => lerp(252, 128, 0.5 - 0.5 * Math.cos(Math.PI * cl((x + 60) / 330))), P = []; for (let x = L; x <= R; x += 10) P.push([x, f(x) + Math.sin(x * 0.06) * 2]); path([...P, [R, 420], [L, 420]]); g.closePath(); fill('#3c3a36'); path(P); ink('214,206,150', 0.9, 1.5); for (let n = 0; n < 30; n++) { const x = 60 + n * 25; shape([[x, f(x) + 6], [x + 5, f(x) + 30, x - 8, f(x) + 58 + RND[n] * 40]]); ink('214,206,150', 0.25, 1); } town(420, 128, 0.6, now, 0); town(620, 128, 0.6, now, 0); const X0 = lerp(-60, 172, k); for (let n = 0; n < 54; n++) { const x = X0 - n * 5.2; light(x, f(x) - 6 + (RND[n] - 0.5) * 12, 3.8, LAMP, 1); } moses(X0 + 14, f(X0 + 14) - 8, 1.4);
      const e = ramp(s, 1.4, 5.6); for (let n = 0; n < 46; n++) { const x = lerp(430, 284, e) + RND[n] * 170, y = 118 + RND[n + 60] * 26; if (n % 2) J.spear(x + 5, y + 8, 28, 1, -0.12); J.foe(x, y, 3.8, 1); } J.chief(lerp(420, 268, e), 118, 11, now);
    },
    og({ s, now }) {
      // 从上面下来的光照着这边；红光一片片灭掉，最大的那一点也灭了，金额带落地
      const k = ramp(s, 0.4, 4.6), m = ramp(s, 3.6, 6.4); J.day(0.25); J.above(130, 0.6 * ramp(s, 0, 1.6), now); J.ridge(142, 34, { c: '#36363a', seed: 3 }); earth(144, '#3a3734', '214,206,150', 0.6); for (let n = 0; n < 50; n++) { const x = lerp(-60, 60, k) + (RND[n] - 0.7) * 220, y = 166 + RND[n + 60] * 90; if (n % 2) J.spear(x + 6, y + 8, 30, 1, 0.25); light(x, y, 4, LAMP, 1); } moses(lerp(60, 130, k), 214, 1.6); for (let n = 0; n < 56; n++) { const x = 226 + RND[n + 120] * 260, y = 160 + RND[n + 180] * 98, a = 1 - ramp(k * 1.3 - RND[n + 120] * 0.6 - RND[n + 240] * 0.3, 0, 0.22); if (a > 0.05) { if (n % 2) J.spear(x - 6, y + 8, 30, a, -0.25); J.foe(x, y, 3.8, a); } if (a < 0.7) gone(x, y, 4, 1 - a); } if (m < 0.98) J.chief(290, 190, 14, now, 1 - m); if (m > 0.3) gone(290, 190, 13, ramp(m, 0.3, 1)); M.circlet(326, lerp(176, 206, m), 1.5, ramp(m, 0.05, 0.4), 0.2 * m);
    },
    sixty({ s, now }) {
      // 高原上散着六十座城，灯一座接一座灭掉
      const k = ramp(s, 0.5, 7.4) * 62; sky(1); snow(300, 116, 150, 62); X.far(116, 0.5); earth(116, '#2c2b33', '214,206,150', 0.6); const C = M.strew(60, 5, 0.088).sort((a, b) => a[1] - b[1]); C.forEach(([u, v], n) => { const x = lerp(-120, 520, u), y = lerp(132, 262, v), z = lerp(0.13, 0.27, v), t = (n * 37) % 60, o = 1 - ramp(k, t, t + 1.5); glow(x, y - 48 * z, 150 * z, 0.75 * o, '255,190,100'); town(x, y, z, now, 1 - o); });
    },
    bar({ s, now }) {
      // 近看一座城门：门闩断成两截掉在地上，门里黑着，屋里的灯一盏盏灭了；外面牛羊被赶走
      const k = ramp(s, 0.2, 2.6), m = ramp(s, 2, 6); day(0.18); earth(206, '#352d36', SAND, 0.6); X.box(L - 300, 54, R - L + 600, 154, '#43364a', MUD, 1, 1.6); for (let r = 0; r < 13; r++) for (let q = L + (r % 2) * 14; q < R; q += 28) if (RND[(r * 41 + Math.round(q + 420)) % 1000] < 0.5) { seg(q, 66 + r * 12, q + 24, 66 + r * 12, MUD, 0.35, 0.9); seg(q, 54 + r * 12, q, 66 + r * 12, MUD, 0.3, 0.9); } for (const [x, o] of [[14, 0], [54, 0.3], [326, 0.5], [366, 0.15], [-60, 0.4], [446, 0.6], [-120, 0.2], [520, 0.3]]) { const a = 1 - ramp(m, o, o + 0.25); X.box(x - 4, 86, 8, 18, '#0b0e1c', MUD, 1, 1.2); g.fillStyle = `rgba(255,200,120,${0.95 * a})`; g.fillRect(x - 3, 87, 6, 16); glow(x, 94, 34, 0.6 * a, '255,200,120'); } X.box(138, 74, 124, 134, '#090c1a', MUD, 1, 2); for (const e of [-1, 1]) { const w = lerp(61, 22, k); X.box(e < 0 ? 139 : 261 - w, 76, w, 132, '#5c4028', WOOD, 1, 1.6); for (const y of [104, 178]) seg(e < 0 ? 139 : 261 - w, y, e < 0 ? 139 + w : 261, y, '150,110,74', 1, 4); for (let n = 1; n < 4; n++) seg(e < 0 ? 139 + (w * n) / 4 : 261 - (w * n) / 4, 78, e < 0 ? 139 + (w * n) / 4 : 261 - (w * n) / 4, 206, WOOD, 0.45, 1); } X.box(130, 62, 140, 14, '#6a4a2e', WOOD, 1, 1.6); for (const e of [-1, 1]) at(200 + e * lerp(33, 40, k), lerp(140, 222, k * k), e * 0.32 * k, () => { path([[-e * 33, -5], [e * 33, -5], [e * 33, 5], [-e * 36, 5], [-e * 28, 1], [-e * 38, -2]]); g.closePath(); fill('#8a6238'); ink('255,214,160', 1, 1.4); }); const D = lerp(-120, 0, ramp(s, 1.6, 6.8)); for (const [x, y, z] of [[40, 246, 0.7], [90, 256, 0.74], [-10, 258, 0.74], [330, 252, 0.74], [-90, 250, 0.7]]) J.sheep(x + D, y, z, now * 5 + x, 0); J.goat(380 + D, 254, 0.8, 1, now, 1); X.ox(276 + D, 262, 0.7, now * 4);
    },
    hermon({ s, now }) {
      // 一眼望过去的长条地：近处是深谷，远处是戴雪的大山；金光从谷边一直铺到山脚
      const k = ramp(s, 0.4, 6.2); J.day(0.45); snow(200, 122, 190, 104); J.ridge(124, 20, { c: '#33424a', seed: 6 }); J.ground(122, '#3a4a3c', 0.4); shape([[-60, 122], [0, 140, 6, 160], [10, 186, -20, 206], [-40, 222, -30, 330]]); ink('70,132,200', 1, 8); for (const [y, a] of [[232, 0.05], [204, 0.25], [178, 0.45], [156, 0.65], [138, 0.82]]) haze(200, y, 330 - (232 - y) * 1.4, 26, 0.75 * ramp(k, a, a + 0.2)); for (const [x, y, z, o] of [[96, 220, 0.4, 0.1], [290, 214, 0.4, 0.2], [180, 192, 0.34, 0.35], [350, 180, 0.32, 0.45], [110, 170, 0.28, 0.55], [250, 160, 0.26, 0.65], [170, 146, 0.2, 0.8]]) J.tell(x, y, z, now, { lit: 0.9 * ramp(k, o, o + 0.15) });
      { const E = [[L, 244], [40, 240, 90, 250], [180, 240, 250, 250], [330, 242, R, 248]]; shape([...E, [R, 330], [L, 330]]); g.closePath(); fill('#0f1428'); shape(E); ink(SAND, 1, 1.6); for (let n = 0; n < 40; n++) { const x = L + n * 31; seg(x, 250, x + (RND[n] - 0.5) * 10, 274 + RND[n + 40] * 14, SAND, 0.35, 1); } } M.mass(200, 236, 150, 5, 30, { r: 3.8, seed: 8, now }); moses(200, 230, 1.5);
    },
    bed({ s, now }) {
      // 一张很大的铁床：铁框、皮条编的床面、矮腿；一点光拿木尺一肘一肘地量过去，九格；旁边再量宽，四格
      const k = ramp(s, 0.4, 5); g.fillStyle = '#1a1828'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let r = 0; r < 14; r++) for (let q = L + (r % 2) * 16; q < R; q += 32) if (RND[(r * 31 + Math.round(q + 420)) % 1000] < 0.34) seg(q, 6 + r * 11, q + 26, 6 + r * 11, MUD, 0.24, 0.9); g.fillStyle = '#2f2735'; g.fillRect(L - 300, 150, R - L + 600, 800); seg(L, 150, R, 150, SAND, 0.7, 1.3); for (let n = 1; n < 6; n++) seg(L, 150 + n * n * 5, R, 150 + n * n * 5, SAND, 0.14, 0.8); X.lamp(40, 116, 0.9, now); X.box(24, 122, 34, 5, '#6a4e34', WOOD, 1, 1); X.lamp(362, 116, 0.9, now); X.box(346, 122, 34, 5, '#6a4e34', WOOD, 1, 1); glow(200, 176, 210, 0.3);
      const A = [52, 210], B = [348, 210], C = [318, 164], Q = [82, 164], top = (u, v) => [lerp(lerp(A[0], B[0], u), lerp(Q[0], C[0], u), v), lerp(A[1], C[1], v)], D = '84,92,116', W = '226,234,250'; path([A, B, C, Q]); g.closePath(); fill('#3a2a22'); for (let n = 0; n < 18; n++) for (let m = 0; m < 4; m++) { const o = (n + m) % 2, u = n / 18, v = m / 4; quad([top(u + 0.003, v + 0.02), top(u + 0.052, v + 0.02), top(u + 0.052, v + 0.23), top(u + 0.003, v + 0.23)], o ? '#7a5636' : '#5c3f2a', '230,186,130', o ? 0.5 : 0.25, 0.8); } path([A, B, C, Q]); g.closePath(); ink(D, 1, 8); path([A, B, C, Q]); g.closePath(); ink(W, 1, 1.8); X.box(A[0] - 4, 208, B[0] - A[0] + 8, 9, '#4a5268', IRON, 1, 1.4); for (const x of [58, 200, 342]) X.box(x - 5, 216, 10, 20, '#4a5268', IRON, 1, 1.3); quad([[A[0] - 4, 214], [A[0] - 4, 188], [Q[0] - 4, 146], [Q[0] - 4, 166]], '#4a5268', W, 1, 1.4);
      const n9 = k * 9, w = (348 - 52) / 9; for (let n = 0; n < 9; n++) { const a = ramp(n9, n, n + 0.8); if (a > 0) fade(a, () => X.box(52 + n * w + 1, 243, w - 2, 6, n % 2 ? '#b48a50' : '#8a6238', '255,226,170', 1, 1)); } one(lerp(46, 372, k), 258, LAMP, 5.4, 1, now); for (let q = 0; q < 4; q++) fade(ramp(s, 5.2 + q * 0.4, 5.6 + q * 0.4), () => { const x0 = 364 - (q / 4) * 30, y0 = 212 - (q / 4) * 46, x1 = 364 - ((q + 1) / 4) * 30, y1 = 212 - ((q + 1) / 4) * 46; seg(x0 + 4, y0, x1 + 4, y1 + 2, q % 2 ? '224,180,110' : '160,116,70', 1, 5); });
      one(16, 238, LAMP, 6, 1, now); one(-2, 222, AMMON, 6, 1, now); one(398, 238, AMMON, 6, 1, now);
    },
    share({ s, now }) {
      // 从高处看河东：左边约旦河和两片湖，南边亮起橙粉和草绿，北边亮起淡紫；一道道谷是地界
      const k = ramp(s, 0.4, 6); g.fillStyle = '#403c38'; g.fillRect(L - 300, -400, R - L + 600, 1100); const JX = (y) => 118 + Math.sin(y * 0.11) * 6; for (let n = 0; n < 80; n++) { const x = 130 + RND[n] * 690, y = -80 + RND[n + 100] * 360; shape([[x, y], [x + 9, y - 6, x + 20, y]]); ink('236,206,156', 0.2, 1); } for (const [c, P, o, [gx, gy]] of [['reuben', [[134, 238], [134, 172], [250, 166], [300, 190], [308, 240]], 0.05, [214, 206]], ['gad', [[126, 160], [126, 106], [210, 98], [262, 120], [252, 154]], 0.32, [186, 130]], ['manasseh', [[132, 92], [134, 40], [220, 20], [350, 30], [364, 92], [280, 110], [212, 88]], 0.6, [240, 64]]]) { const a = ramp(k, o, o + 0.3); path(P); g.closePath(); fill(`rgba(${TRIBE[c]},${0.34 * a})`); ink(TRIBE[c], 0.95 * a, 1.8); glow(gx, gy, 70, 0.4 * a, TRIBE[c]); M.mass(gx, gy, 34, 15, 15, { c: TRIBE[c], r: 4, a, seed: Math.round(gx) }); }
      { const P = []; for (let y = -400; y <= 340; y += 6) P.push([JX(y), y]); path([...P, [L - 300, 340], [L - 300, -400]]); g.closePath(); fill('#2f443a'); path(P); ink('84,150,220', 1, 6); path(P); ink(LAMP, 0.9, 1); } ell(114, 66, 13, 19); fill('#3f7cc0'); ink(LAMP, 1, 1.4); shape([[104, 184], [90, 220, 100, 330], [134, 330], [134, 220, 124, 184]]); g.closePath(); fill('#3f7cc0'); ink(LAMP, 1, 1.4); for (const Q of [[[122, 244], [220, 236, 330, 250], [500, 264, R, 252]], [[124, 99], [190, 92, 262, 114], [330, 134, R, 124]], [[126, 166], [200, 158, 252, 160]]]) { shape(Q); ink('48,40,44', 1, 9); shape(Q); ink('84,150,220', 1, 3.4); } snow(300, 22, 50, 34); moses(346, 214, 1.8); X.words(338, 210, lerp(220, 250, k), lerp(206, 66, k), now, GOLD, 1, 16, 12);
    },
    jair({ s, now }) {
      // 一点淡紫的光走过高原，走到哪个村子，哪个村子就亮起同样的颜色
      const k = ramp(s, 0.2, 7), c = TRIBE.manasseh; J.day(0.25); snow(330, 128, 130, 66); X.far(130, 0.5); earth(130, '#34363a', '214,206,150', 0.6); const V = [[40, 160, 0.72], [140, 154, 0.7], [250, 158, 0.72], [350, 168, 0.78], [280, 204, 0.94], [168, 208, 0.96], [56, 214, 1], [-120, 180, 0.8], [500, 180, 0.8]], P = [[-30, 176], [40, 172], [140, 166], [250, 172], [350, 182], [280, 222], [168, 228], [56, 236]], Q = (t) => { const u = cl(t) * 7, j = Math.min(6, Math.floor(u)); return [lerp(P[j][0], P[j + 1][0], u - j), lerp(P[j][1], P[j + 1][1], u - j) + 6]; }; V.forEach(([x, y, z], n) => { const a = n > 6 ? ramp(k, 0.8, 1) : ramp(k * 7, n + 0.6, n + 1); hamlet(x, y, z, a > 0.5 ? c : '150,140,130', 0.25 + 0.75 * a); }); prints(Q, k, c, 1.2, 0.025); const [x, y] = Q(k); glow(x, y - 4, 46, 0.6, c); one(x, y - 4, c, 7.4, 1, now); M.mass(210, 258, 250, 6, 30, { c, r: 3.8, a: ramp(k, 0.5, 1), seed: 77 });
    },
    front({ s, now }) {
      // 右边的城里留着家人和羊；拿矛的人离开城，走到所有人的前面，到河边
      const k = ramp(s, 0.3, 7); J.day(0.38); X.far(124, 0.5); earth(126, '#38383a', SAND, 0.5); J.tell(330, 172, 0.66, now, { lit: 1, open: 1 }); for (const [x, y] of [[270, 190], [300, 196], [352, 194], [384, 188], [404, 204]]) light(x, y, 3, '255,240,206', 1); for (const [x, y] of [[250, 210], [318, 214], [374, 218], [430, 208]]) J.sheep(x, y, 0.56, 1, 0.5); quad([[L, 126], [30, 126], [70, 200], [52, 330], [L, 330]], '#2a4236'); shape([[34, 126], [70, 160, 62, 214], [54, 260, 76, 330]]); ink('70,132,200', 1, 22); shape([[34, 126], [70, 160, 62, 214], [54, 260, 76, 330]]); ink(LAMP, 0.7, 1); for (let n = 0; n < 12; n++) J.rush(86 + RND[n] * 10, 160 + n * 9, 14, now, n); M.mass(250, 246, 120, 14, 46, { r: 4, seed: 19, now }); const cs = [TRIBE.reuben, TRIBE.gad, TRIBE.manasseh]; for (let n = 0; n < 45; n++) { const x1 = 108 + RND[n] * 56, y1 = 176 + RND[n + 50] * 74, x0 = 300 + RND[n + 100] * 60, y0 = 184 + RND[n + 150] * 14, t = ramp(k * 1.25 - RND[n + 200] * 0.25, 0, 1), x = lerp(x0, x1, t), y = lerp(y0, y1, t) - Math.sin(Math.PI * t) * 12 - Math.abs(Math.sin(now * 5 + n)) * 1.4 * (1 - t); J.spear(x - 5, y + 8, 28, 1, -0.06); light(x, y, 4, cs[n % 3], 1); }
    },
    joshua({ s, now }) {
      // 河这边两个金额带一高一低倒在同一侧、两圈灭了的光；河那边还有好几座城。光从上面下来，走在约书亚前面
      const k = ramp(s, 0.6, 6); J.day(0.25); J.ridge(116, 58, { seed: 1.2 }); J.ground(116, '#2c3541', 0.4); for (const [x, z] of [[40, 0.36], [150, 0.34], [262, 0.38], [364, 0.34], [-90, 0.36], [490, 0.36]]) { J.tell(x, 142, z, now, { lit: 0.9 }); J.foe(x - 22, 148, 4, 1); } haze(200, 128, lerp(20, 240, k), lerp(20, 74, k), 0.95 * k); J.motes(200, 60, 20, 130, 0.5, 2.6, now, k); X.nile(152, 176, now); for (let n = 0; n < 60; n++) J.rush(L + n * 21, 178, 13, now, n); earth(178, '#352c3a', SAND, 0.5); for (const [x, y, k, r] of [[26, 198, 1.2, -0.3], [92, 226, 1.45, 0.22]]) { gone(x, y, 10, 1); M.circlet(x + 36, y + 5, k, 1, r); } moses(180, 224, 1.9); one(228, 224, JOSHUA, 9, 1, now); glow(228, 224, 60, 0.5, JOSHUA); X.words(196, 222, 222, 222, now, GOLD, 1, 8, 10); M.mass(200, 260, 330, 6, 46, { r: 3.8, seed: 31 });
    },
    plead({ s, now }) {
      // 夜里只有摩西一个人，话往上升；河那边的好地在月光下亮着
      const k = ramp(s, 0.4, 5.4); sky(1); moon(330, 24, 1); west(now, 0.25 + 0.3 * k); for (const [x, z] of [[60, 0.4], [300, 0.4], [214, 0.34], [-100, 0.4], [470, 0.4]]) J.olive(x, 152, z, now); bank(now, '#2f2836'); prints((t) => [200 + Math.sin(t * 5) * 8, lerp(292, 226, t)], 1, GOLD, 1.3, 0.16); glow(200, 218, 70, 0.4, GOLD); moses(200, 218, 2); X.words(200, 206, 204, -70, now, GOLD, k, 30, 22);
    },
    enough({ s, now }) {
      // 话停在半空，散了；云合上，他的脚印到水边就没有了
      const k = ramp(s, 0.3, 3.6); sky(1 - 0.5 * k); west(now, 0.5 * (1 - k)); g.fillStyle = `rgba(8,11,24,${0.5 * k})`; g.fillRect(L - 300, -400, R - L + 600, 584); X.cloud(200, lerp(-80, 40, k), 330, 54, now, 0, 1, 44); X.cloud(-170, lerp(-80, 46, k), 200, 48, now, 0, 1, 24, 60); X.cloud(570, lerp(-80, 46, k), 200, 48, now, 0, 1, 24, 120); bank(now, '#2a2432'); prints((t) => [200 + Math.sin(t * 5) * 8, lerp(292, 214, t)], 1, GOLD, 1.3, 0.14); for (let n = 0; n < 24; n++) { const t = ramp(s, 0.4 + RND[n] * 1.6, 2.6 + RND[n] * 2); ell(200 + (RND[n + 30] - 0.5) * lerp(20, 110, t), lerp(60 + RND[n + 60] * 90, 206 + RND[n + 90] * 40, t), 2, 2); fill(`rgba(${GOLD},${0.9 - 0.65 * t})`); } moses(200, lerp(204, 224, ramp(s, 2.6, 5.4)), 2, lerp(1, 0.7, k));
    },
    pisgah({ s, now }) {
      // 摩西在山顶上；光从西边的海，到北边的雪山，到南边的死海，再到东边，一片片亮过去
      const t = Math.min(s, 8.2) / 8.2, k = ramp(s, 0.2, 2.4); J.day(0.42); haze(60, 104, 200, 60, 0.9 * k); X.nile(92, 112, now, ['#3a6ca8', '#24508a']); snow(334, 116, 104, 72); J.ridge(118, 18, { c: '#30433c', seed: 2 }); J.knoll(-200, 88, 210, 146, { c: '#2c5040' }); J.knoll(40, 96, 170, 146, { c: '#33604a' }); J.knoll(210, 100, 150, 146, { c: '#2c5040' }); J.knoll(420, 104, 150, 146, { c: '#33604a' }); J.knoll(600, 96, 200, 146, { c: '#2c5040' }); J.ground(144, '#355a42', 0.4); for (const [x, y] of [[20, 154], [96, 158], [260, 154], [330, 160]]) J.olive(x, y, 0.4, now); M.wheat(160, 152, 70, now); J.city(226, 168, 0.28, now, { lit: 0.8 }); J.datePalm(196, 170, 0.24, now); J.datePalm(262, 170, 0.24, now); const RV = [[R, 168], [420, 172, 330, 184], [270, 192, 240, 188], [170, 180, 100, 190]]; shape(RV); ink('70,132,200', 1, 9); shape(RV); ink(LAMP, 0.8, 1); shape([[L, 184], [-60, 180, 60, 184], [118, 188, 100, 198], [20, 214, L, 208]]); g.closePath(); fill('#3474b6'); ink(LAMP, 1, 1.3); for (let n = 0; n < 8; n++) seg(-300 + n * 48, 192 + (n % 3) * 4, -270 + n * 48, 192 + (n % 3) * 4, LAMP, 0.5, 0.9);
      { g.fillStyle = `rgba(8,11,24,${0.5 * (1 - ramp(t, 0.1, 0.9))})`; g.fillRect(L - 300, -400, R - L + 600, 1200); const x = lerp(-60, 460, cl(t * 1.06)); haze(x, 150, 130, 90, 0.8 * (1 - ramp(t, 0.86, 1))); haze(200, 140, 360, 90, 0.5 * ramp(t, 0.8, 1)); } shape([[-160, 420], [-20, 300, 90, 262], [150, 236, 172, 216], [196, 206, 226, 214], [262, 236, 320, 262], [420, 300, 560, 420]]); g.closePath(); fill('#43353c'); ink(SAND, 1, 1.7); for (let n = 0; n < 12; n++) { const x = 110 + n * 17; shape([[lerp(200, x, 0.3), 220 + Math.abs(n - 5.5) * 3], [x, 250, lerp(200, x, 1.8), 292]]); ink(SAND, 0.3, 1); } glow(196, 196, 70, 0.5, GOLD); moses(196, 200, 1.9);
    },
    charge({ s, now }) {
      // 摩西身上的光一点点过到约书亚那边，那点天蓝越来越亮、越来越大
      const k = ramp(s, 0.6, 5.6); sky(1); K.dawn(0.25 + 0.2 * k); J.ridge(140, 50, { seed: 1.2 }); X.nile(142, 158, now); earth(160, '#352c3a', SAND, 0.5); for (const [x, y] of [[-140, 186], [-40, 182], [440, 182], [540, 188]]) longTent(x, y, 0.7, 0.8); glow(262, 208, lerp(30, 130, k), lerp(0.3, 0.8, k), JOSHUA); moses(134, 208, 2.1); one(262, 206, JOSHUA, lerp(6, 14, k), 1, now); X.words(150, 204, 254, 206, now, GOLD, 1, 34, 13); M.mass(200, 254, 370, 9, 70, { r: 4, now, seed: 3 });
    },
    valley({ s, now }) {
      // 两边是山，山谷里一顶顶帐篷支起来，灯亮了
      const k = ramp(s, 0.2, 5.6); sky(1); K.dawn(0.4 * (1 - k)); J.ridge(140, 60, { seed: 1.2 }); earth(142, '#2c2636', SAND, 0.4); for (const P of [[[L, 330], [L, 30], [-160, 50], [-60, 82], [0, 130], [40, 170], [54, 230], [30, 330]], [[R, 330], [R, 26], [560, 44], [470, 74], [404, 122], [366, 168], [350, 230], [376, 330]]]) { path(P); g.closePath(); fill('#2b2840'); ink(SAND, 0.9, 1.5); for (let n = 0; n < 7; n++) { const [x, y] = P[1 + (n % 5)], e = x < 200 ? 1 : -1; shape([[x + n * 3 * e, y + 14 + n * 6], [x + (n * 4 - 10) * e, y + 80, x - 20 * e, y + 160]]); ink(SAND, 0.25, 1); } } [[120, 172, 0.56], [196, 168, 0.54], [272, 172, 0.56], [92, 206, 0.74], [178, 204, 0.72], [264, 206, 0.74], [128, 246, 0.94], [240, 246, 0.94]].forEach(([x, y, z], n) => { const a = ramp(s, 0.3 + n * 0.5, 1.4 + n * 0.5); longTent(x, y + (1 - a) * 6, z, a, a); for (const e of [-12, 4, 16]) light(x + e * z, y - 5 * z, 3 * z, LAMP, a); }); moses(186, 262, 1.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
