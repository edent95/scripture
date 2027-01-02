// 《约伯记》第 28 章的画面：一首诗。人带着灯下到地底下，什么宝物都找得到，就是找不到智慧；深渊没有，海没有，金子换不来；上帝知道它在哪里。
// 谁是哪种光见 job-kit.js：约伯 = 金；采矿的人 = 蓝白，手里一盏陶灯；上帝 = 上面来的暖白光；智慧 = 一团没有形状、没有边的淡金光（wis），人碰不到它。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FRIENDS, HOLY, RED } from './job-kit.js';
import { CLINE, GRAIN, LEAF, RN, SILVER, WOOD, earth, mod } from './job-24.js';

export const BEATS = [
  { at: '银子有出产它的矿', set: 'veins', dur: 8, p: {} },
  { at: '铁从土里取出来', set: 'smelt', dur: 8, p: {} },
  { at: '给黑暗定了尽头', set: 'down', dur: 8, p: {} },
  { at: '他们悬在那里', set: 'sway', dur: 8, p: {} },
  { at: '地长出粮食', set: 'bread', dur: 7.5, p: {} },
  { at: '地里的石头中有青金石', set: 'lapis', dur: 8, p: {} },
  { at: '鹰的眼睛也没有看见过', set: 'falcon', dur: 8, p: {} },
  { at: '狮子也没有从上面走过', set: 'lion', dur: 7, p: {} },
  { at: '把山从根部翻倒', set: 'root', dur: 7.5, p: {} },
  { at: '他在岩石里凿出水道', set: 'cut', dur: 8, p: {} },
  { at: '他堵住水流', set: 'bring', dur: 8, p: {} },
  { at: '在活人的地上', set: 'where', dur: 8, p: {} },
  { at: '深渊说', set: 'deep', dur: 8, p: {} },
  { at: '海说', set: 'sea', dur: 8, p: { storm: 0.34 } },
  { at: '拿纯金换不来它', set: 'weigh', dur: 7.5, p: { a: 1, b: 0 } },
  { at: '纯金的器皿也换不来它', set: 'weigh', dur: 7.5, p: { a: 1, b: 1 } },
  { at: '珊瑚和水晶不值一提', set: 'coral', dur: 8, p: {} },
  { at: '一切活物的眼睛都看不见', set: 'hid', dur: 8, p: {} },
  { at: '只听说过它的名声', set: 'rumor', dur: 7.5, p: {} },
  { at: '他望到地的尽头', set: 'sees', dur: 8, p: {} },
  { at: '他给风定下重量', set: 'measure', dur: 8, p: {} },
  { at: '给雷电定下道路', set: 'rule', dur: 8, p: {} },
  { at: '他就看见了智慧', set: 'seen', dur: 8, p: {} },
  { at: '敬畏主', set: 'fear', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), sea: { storm: 0.2 }, weigh: { a: 0, b: 0 } };
const FIRE = '255,150,80', LAPIS = '96,140,255', COPPER = '255,176,104', WIS = '255,236,178';

const sets = (K) => {
  const { clouds, ell, fill, foam, g, at, hills, ink, jar, light, path, ring, sea, seg, sky, water } = K;
  const { above, below, bez, bird, along, deer, dim, eagle, glow, ground, heap, house, lampOf, lion, ox, part, plane, rock, scale, shape, sheep, slim, soul, stalk, tent, tree } = earth(K);
  /** 智慧：没有形状的一团淡金光，边上慢慢地动 */
  const wis = (x, y, r, a, now) => { if (a <= 0.01) return; glow(x, y, r * 2.4, r * 2.1, WIS, 0.5 * a); for (let n = 0; n < 5; n++) { const t = now * 0.5 + n * 1.26; glow(x + Math.cos(t) * r * 0.42, y + Math.sin(t * 1.3) * r * 0.36, r * (0.9 + 0.2 * Math.sin(now + n)), r * 0.8, WIS, 0.55 * a); } for (let n = 0; n < 9; n++) { const t = mod(now * 0.16 + n / 9, 1), q = n * 2.4; ell(x + Math.cos(q + t) * r * (0.3 + t), y + Math.sin(q + t) * r * (0.3 + t) * 0.86, 1.2, 1.2); fill(`rgba(255,248,220,${a * Math.sin(Math.PI * t)})`); } };
  /** 地底下的岩石：从 y 往下。hot 往上透的火色 */
  const crust = (y, hot = 0) => { const q = g.createLinearGradient(0, y, 0, y + 260); q.addColorStop(0, '#3a3040'); q.addColorStop(1, '#1b1826'); g.fillStyle = q; g.fillRect(L, y, R - L, 700); if (hot > 0) glow(200, y + 230, 520, 230, FIRE, 0.5 * hot); for (let n = 0; n < 9; n++) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, y + 16 + n * 26 + Math.sin(x * 0.013 + n * 1.9) * 9 + Math.sin(x * 0.04 + n) * 3]); path(P); ink(CLINE, 0.2, 0.9); } for (let n = 0; n < 120; n++) { const x = L + RN[n] * (R - L), v = y + 10 + RN[n + 120] * 250, z = 2 + RN[n + 240] * 5; path([[x - z, v], [x - z * 0.3, v - z * 0.6], [x + z, v - z * 0.2], [x + z * 0.4, v + z * 0.5]]); g.closePath(); fill(n % 3 ? 'rgba(14,12,22,.55)' : 'rgba(150,128,130,.32)'); } seg(L, y, R, y, CLINE, 0.95, 1.6); };
  /** 四周的黑：只有 (x, y) 旁边 r 以内看得见 */
  const veil = (x, y, r, a = 0.96) => { const q = g.createRadialGradient(x, y, r * 0.3, x, y, r); q.addColorStop(0, 'rgba(4,5,12,0)'); q.addColorStop(0.6, `rgba(4,5,12,${a * 0.55})`); q.addColorStop(1, `rgba(4,5,12,${a})`); g.fillStyle = q; g.fillRect(L, -420, R - L, 1200); };
  /** 采矿的人：一点光，旁边一盏陶灯 */
  const miner = (x, y, r, now, e = 1) => { light(x, y, r, LAMP, 1); lampOf(x + e * r * 2.6, y - r * 0.6, r / 8.5, now); };
  /** 切面分明的一颗宝石 */
  const gem = (x, y, r, c, a = 1, rot = 0) => { glow(x, y, r * 3.4, r * 3.4, c, 0.5 * a); at(x, y, rot, () => { path([[-r, -r * 0.2], [-r * 0.5, -r * 0.85], [r * 0.45, -r * 0.8], [r, -r * 0.1], [r * 0.5, r * 0.8], [-r * 0.4, r * 0.85]]); g.closePath(); fill(`rgba(${c},${0.35 + 0.5 * a})`); ink('255,255,255', 0.5 + 0.5 * a, 1); path([[-r, -r * 0.2], [-r * 0.2, -r * 0.1], [r, -r * 0.1]]); ink('255,255,255', 0.6 * a, 0.7); path([[-r * 0.2, -r * 0.1], [-r * 0.4, r * 0.85]]); ink('255,255,255', 0.5 * a, 0.7); }); };
  const lump = (x, y, r, c, n = 0) => at(x, y, RN[n % 500] * 3, () => { path([[-r, -r * 0.4], [r * 0.2, -r * 0.8], [r, 0], [r * 0.3, r * 0.7], [-r * 0.7, r * 0.5]]); g.closePath(); fill(`rgba(${c},.75)`); ink('255,246,220', 0.95, 0.8); });
  const pile = (x, y, w, c, k = 1, seed = 0) => { const N = Math.round(w * 1.7); for (let n = 0; n < N * k; n++) { const v = n / N, u = (RN[(n * 3 + seed) % 500] - 0.5) * 2 * (1 - v * 0.9); lump(x + u * w, y - v * w * 0.72, 4.2, c, n + seed); } };
  const SPARK = ['236,110,96', LAPIS, '120,220,170', '196,150,250', '255,214,120', SILVER];

  return {
    // 地面上是灰堆和那几点光；地底下，银子和金子像树根一样一条条亮起来
    veins({ s, now }) {
      const F = 78, k = ramp(s, 0.6, 6.4); sky(1); hills(F, L, R, 0.7); crust(F); heap(92, F - 15, 38, 14); FRIENDS.forEach((c, n) => soul(22 + n * 13, F - 4, 2.8, c, now)); soul(92, F - 21, 3.8, GOLD, now); tree(320, F + 1, 0.7, now); tent(262, F + 1, 13, 0.8);
      const V = [[SILVER, 118, 112, [[[118, 112], [104, 142], [116, 172], [92, 206], [98, 250], [80, 300]], [[104, 142], [70, 158], [48, 190], [16, 204], [-20, 236]], [[116, 172], [146, 190], [150, 222], [172, 250]], [[92, 206], [62, 222], [50, 256]]]], [GOLD, 296, 118, [[[296, 118], [282, 150], [300, 182], [282, 218], [296, 260], [280, 306]], [[282, 150], [246, 166], [226, 196], [230, 232]], [[300, 182], [338, 196], [356, 230], [392, 246]], [[282, 218], [254, 246], [250, 276]]]]];
      for (const [c, x, y, B] of V) { glow(x, y + 80, 120, 130, c, 0.3 * k); B.forEach((P, n) => { const Q = []; for (let i = 0; i < P.length - 1; i++) for (let u = 0; u < 1; u += 0.1) Q.push([lerp(P[i][0], P[i + 1][0], u) + Math.sin((i + u) * 9 + n) * 2, lerp(P[i][1], P[i + 1][1], u)]); const v = cl(k * 1.6 - (n ? 0.3 + n * 0.1 : 0)); if (v <= 0.02) return; const M = part(Q, v); path(M); ink(c, 0.35, n ? 7 : 10); path(M); ink(c, 1, n ? 2.6 : 4); for (let i = 4; i < M.length; i += 7) lump(M[i][0] + (RN[i + n * 9] - 0.5) * 8, M[i][1], 3 + RN[i + 60] * 2.6, c, i + n); }); }
    },

    // 左边从红土里拣出铁石；中间泥炉烧旺了，铜水从炉脚流出来，流进沙坑里
    smelt({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 3), f = ramp(s, 2.6, 6.6); sky(0.75); hills(F, L, R, 0.8); ground(F); glow(196, F - 30, 220, 170, FIRE, 0.5 * k);
      path([[-20, F + 30], [6, F - 4], [38, F - 26], [66, F - 14], [96, F + 12], [104, F + 30]]); g.closePath(); fill('#6a3a30'); ink('236,150,110', 0.95, 1.4); for (let n = 0; n < 26; n++) { const x = 4 + RN[n] * 88; ell(x, F + 22 - RN[n + 30] * 34 * (1 - Math.abs(x - 46) / 64), 3.2, 2); fill('rgba(40,20,22,.6)'); } for (const [n, x] of [70, 92, 112, 82, 104].entries()) lump(x, F + 38 + (n % 2) * 9, 6.4 * cl(k * 3 - n * 0.4), '150,150,168', n * 7); light(42, F + 42, 7, LAMP, 1);
      for (let n = -3; n <= 3; n++) { const h = (54 - Math.abs(n) * 11) * k * (0.8 + 0.2 * Math.sin(now * 6 + n * 2)), x = 196 + n * 7, w = Math.sin(now * 4 + n) * 5; shape([[x - 6, F - 84], [x - 6, F - 84 - h * 0.5, x + w, F - 84 - h], [x + 7, F - 84 - h * 0.4, x + 6, F - 84]]); g.closePath(); fill(`rgba(${FIRE},.6)`); ink('255,214,150', 0.9, 1.1); }
      path([[152, F + 14], [160, F - 40], [170, F - 86], [222, F - 86], [232, F - 40], [242, F + 14]]); g.closePath(); fill('#5a4038'); ink(CLINE, 1, 1.8); for (let q = F - 76; q < F + 10; q += 12) shape([[158 + (F - q) * 0.1, q], [197, q + 6, 236 - (F - q) * 0.1, q]]), ink(CLINE, 0.25, 0.8); ell(196, F - 86, 26, 5); fill(`rgba(${FIRE},${0.4 + 0.6 * k})`); ink(CLINE, 1, 1.2); shape([[180, F + 14], [180, F - 14, 197, F - 16], [214, F - 14, 214, F + 14]]); g.closePath(); fill(`rgba(255,${Math.round(lerp(60, 190, k))},${Math.round(lerp(40, 110, k))},1)`); ink(CLINE, 1, 1.6);
      for (const [x, y, e, z] of [[122, F - 4, 1, 8], [280, F + 10, -1, 6]]) { light(x, y, z, LAMP, 1); seg(x + e * 11, y, x + e * 36, F + 4, WOOD, 1, 3); }
      const P = bez(200, F + 14, 206, F + 40, 268, F + 40, 20).concat(bez(268, F + 40, 300, F + 40, 318, F + 34, 12)); path(P); ink('30,22,28', 1, 11); if (f > 0.02) { path(part(P, f * 1.3)); ink(FIRE, 0.5, 11); path(part(P, f * 1.3)); ink('255,214,140', 1, 6); } ell(342, F + 34, 32, 11); fill('#1e161c'); ink(CLINE, 0.9, 1.4); const q = cl(f * 1.6 - 0.6); if (q > 0) { glow(342, F + 32, 70, 46, FIRE, 0.8 * q); ell(342, F + 35, 28 * q, 8.6 * q); fill(`rgb(${COPPER})`); ink('255,240,200', 1, 1.2); }
    },

    // 一盏灯沿着井一直往下，走到哪里，黑暗退到哪里；最底下有石头一闪
    down({ s, now }) {
      const k = ramp(s, 0.3, 6.6), y = lerp(20, 186, k), x = 200 + Math.sin(k * 9) * 10; g.fillStyle = '#1b1826'; g.fillRect(L, -400, R - L, 1200); crust(-140); g.fillStyle = '#0a0a14'; const W = (v) => 34 + Math.sin(v * 0.05) * 7 + Math.sin(v * 0.13) * 3; const A = [], B = []; for (let v = -140; v <= 340; v += 9) { A.push([200 - W(v), v]); B.push([200 + W(v + 40), v]); } path([...A, ...B.slice().reverse()]); g.closePath(); g.fill(); path(A); ink(CLINE, 0.9, 1.7); path(B); ink(CLINE, 0.9, 1.7);
      for (let v = -130; v < 330; v += 31) { const e = Math.round((v + 130) / 17) % 2 ? 1 : -1, wx = 200 + e * W(v + (e > 0 ? 40 : 0)); path([[wx, v], [wx - e * 11, v + 1], [wx - e * 9, v + 6], [wx, v + 11]]); g.closePath(); fill('#3a3040'); ink(CLINE, 0.85, 1.2); } for (const [n, [u, v, r]] of [[118, 214, 10], [286, 190, 11], [134, 158, 8], [274, 136, 7], [96, 252, 9], [304, 240, 10], [122, 96, 6], [288, 72, 6], [140, 250, 7], [266, 226, 7]].entries()) gem(u, v, r, SPARK[n % 6], cl(1.75 - Math.hypot(u - x, v - y) / 96), n);
      veil(x, y, 205, 0.97); glow(x, y, 120, 110, '255,196,110', 0.34); seg(x - 10, -400, x - 10, y - 9, WOOD, 0.8, 1.5); miner(x - 10, y, 8.5, now, 1);
    },

    // 井口上面，过路的人照走他们的路；井里几根绳子，采矿的人坐在横木上摇来摇去
    sway({ s, now }) {
      const F = 72; sky(1); hills(F, L, R, 0.8); crust(F); for (let n = 0; n < 4; n++) { const x = L + mod(now * 9 + n * 330 + 260, R - L); light(x, F - 7, 5, LAMP, 0.9); light(x + 17, F - 6, 4.4, LAMP, 0.9); } tree(44, F + 1, 0.75, now); tree(368, F + 1, 0.65, now);
      const A = [[92, F], [100, 110], [86, 150], [98, 200], [84, 250], [90, 340]], B = [[318, F], [306, 104], [322, 152], [308, 206], [324, 256], [316, 340]]; path([...A, ...B.slice().reverse()]); g.closePath(); fill('#080912'); path(A); ink(CLINE, 1, 1.8); path(B); ink(CLINE, 1, 1.8); for (const x of [104, 300]) { seg(x, F + 2, x, F - 26, WOOD, 1, 4); seg(x, F - 26, x - 6, F - 33, WOOD, 1, 2.6); seg(x, F - 26, x + 6, F - 33, WOOD, 1, 2.6); } seg(88, F - 27, 316, F - 27, WOOD, 1, 5); seg(88, F - 27, 316, F - 27, '110,78,54', 1, 2.4);
      const k = ramp(s, 0.2, 4); for (const [n, [x, len, t]] of [[146, 92, 0], [206, 164, 1.7], [264, 118, 3.1]].entries()) { const l = lerp(30, len, k), a = Math.sin(now * 1.25 + t) * (0.15 - n * 0.012); at(x, F - 26, a, () => { seg(0, 0, 0, l, WOOD, 1, 1.8); for (let q = 5; q < l; q += 7) seg(-1, q, 1, q - 3, '236,210,170', 0.8, 0.7); seg(-15, l, 15, l, WOOD, 1, 4.4); glow(4, l - 10, 62, 56, '255,196,110', 0.45); }); const px = x - Math.sin(a) * (l - 11), py = F - 26 + Math.cos(a) * (l - 11); light(px - 5, py, 7.5, LAMP, 1); lampOf(px + 14, py + 3, 0.72, now); }
    },

    // 上面是一地麦子，静静的；下面的石头烧红了，翻来翻去
    bread({ s, now }) {
      const F = 116, k = ramp(s, 1, 5); sky(0.9); hills(F, L, R, 0.7); for (let r = 0; r < 2; r++) for (let n = 0; n < 82; n++) stalk(L + n * 15.4 + r * 8 + RN[n + r * 90] * 5, F + 2, (36 + RN[n + 40] * 9) * (r ? 0.84 : 1) * lerp(0.6, 1, ramp(s, 0, 2)), now); house(328, F + 1, 52, 44, { lit: 0.9 }); crust(F, k); g.fillStyle = '#2f2630'; g.fillRect(L, F, R - L, 22); seg(L, F, R, F, LEAF, 0.9, 1.8); for (let n = 0; n < 60; n++) { const x = L + n * 21; shape([[x, F], [x + 2, F + 8, x + (RN[n] - 0.5) * 10, F + 17]]); ink(CLINE, 0.45, 0.8); }
      for (let n = 0; n < 34; n++) { const x0 = L + 14 + n * 37, y0 = 168 + RN[n] * 96, r = 13 + RN[n + 50] * 17, a = (RN[n + 100] - 0.5) * 0.8 + Math.sin(now * 0.5 + n) * 0.5 * k + k * (RN[n + 150] - 0.5) * 2, y = y0 - Math.sin(now * 0.7 + n * 1.3) * 7 * k; glow(x0, y + 4, r * 2, r * 1.7, FIRE, 0.75 * k); at(x0, y, a, () => { path([[-r, -r * 0.3], [-r * 0.3, -r * 0.8], [r * 0.7, -r * 0.6], [r, r * 0.3], [r * 0.2, r * 0.8], [-r * 0.8, r * 0.5]]); g.closePath(); fill('#2a2230'); ink(k > 0.05 ? FIRE : CLINE, 0.35 + 0.65 * k, 1.8); path([[-r * 0.3, -r * 0.8], [0, 0], [r * 0.2, r * 0.8]]); ink(FIRE, 0.9 * k, 1.1); }); }
      for (let n = 0; n < 34; n++) { const t = mod(now * 0.35 + RN[n + 200], 1); ell(L + RN[n + 240] * (R - L), lerp(290, 146, t), 1.7, 1.7); fill(`rgba(255,206,130,${k * Math.sin(Math.PI * t)})`); }
    },

    // 灯照近岩壁：深蓝的石头里一粒一粒金点，照到哪里亮到哪里
    lapis({ s, now }) {
      const k = ramp(s, 0.4, 6), x = lerp(20, 226, k), y = lerp(214, 176, k); g.fillStyle = '#221d2c'; g.fillRect(L, -400, R - L, 1200); crust(-160);
      const S = [[96, 92, 40], [182, 60, 34], [262, 112, 52], [340, 62, 36], [170, 148, 30], [350, 168, 34], [60, 176, 26], [-50, 100, 40], [470, 110, 44], [-180, 150, 40], [600, 90, 46], [720, 160, 40]]; for (const [n, [u, v, r]] of S.entries()) { const P = Array.from({ length: 9 }, (_, m) => { const a = (m / 9) * TAU, q = r * (0.8 + RN[n * 9 + m] * 0.36); return [u + Math.cos(a) * q, v + Math.sin(a) * q * 0.82]; }); path(P); g.closePath(); const q = g.createLinearGradient(u - r, v - r, u + r, v + r); q.addColorStop(0, '#4a7cf0'); q.addColorStop(1, '#1c2f86'); g.fillStyle = q; g.fill(); ink('176,204,255', 1, 1.6); path([P[1], [u - r * 0.1, v - r * 0.1], P[5]]); ink('176,204,255', 0.5, 0.9); path([[u - r * 0.1, v - r * 0.1], P[8]]); ink('176,204,255', 0.5, 0.9); for (let m = 0; m < 12; m++) { const a = RN[n * 12 + m + 100] * TAU, d = Math.sqrt(RN[n * 12 + m + 230]) * r * 0.7; ell(u + Math.cos(a) * d, v + Math.sin(a) * d * 0.8, 1.6 + RN[m] * 1.4, 1.3 + RN[m + 9]); fill('#ffdc8a'); } }
      for (let n = 0; n < 150; n++) { const u = L + RN[n] * (R - L), v = 200 + RN[n + 150] * 80 + Math.sin(u * 0.02) * 8; ell(u, v, 1.3 + RN[n + 300] * 1.2, 1); fill(`rgba(255,220,138,${0.6 + 0.4 * Math.sin(now * 2 + n)})`); }
      veil(x + 26, y - 66, 236, 0.95); miner(x, y + 20, 11, now, 1);
    },

    // 老鹰在高处盘旋，下面的山它都看得见；山肚子里那条弯弯的亮路，它看不见
    falcon({ s, now }) {
      const F = 172, k = ramp(s, 1, 6.6); sky(1); hills(F, L, R, 0.9); const M = (x, h, w, c) => { path([[x - w, F], [x - w * 0.6, F - h * 0.42], [x - w * 0.3, F - h * 0.62], [x, F - h], [x + w * 0.22, F - h * 0.74], [x + w * 0.52, F - h * 0.44], [x + w, F]]); g.closePath(); fill(c); ink(LAMP, 0.9, 1.5); path([[x, F - h], [x + w * 0.08, F - h * 0.5], [x - w * 0.08, F]]); ink(PALE, 0.45, 0.9); path([[x - w * 0.3, F - h * 0.62], [x - w * 0.24, F - h * 0.2]]); ink(PALE, 0.4, 0.8); }; for (const [x, h, w, c] of [[-250, 90, 110, '#1b2747'], [-90, 72, 90, '#1b2747'], [600, 96, 120, '#1b2747'], [450, 70, 90, '#1b2747'], [66, 76, 96, '#202d52'], [336, 84, 100, '#202d52'], [200, 112, 124, '#26345f']]) M(x, h, w, c); crust(F);
      const P = bez(150, F, 120, 208, 176, 214, 16).concat(bez(176, 214, 260, 220, 236, 244, 16)).concat(bez(236, 244, 214, 266, 300, 262, 14)); path(P); ink('8,9,18', 1, 13); path(P); ink(CLINE, 0.6, 15); path(P); ink('8,9,18', 1, 12.4); path(part(P, k)); ink('255,206,130', 0.35, 9); path(part(P, k)); ink('255,214,150', 1, 2.4); for (let n = 0; n < 4; n++) { const u = k - n * 0.13; if (u > 0) { const [x, y] = along(P, u); light(x, y, 3.6, LAMP, 1); glow(x, y, 22, 20, '255,196,110', 0.55); } }
      const t = now * 0.42, ex = 200 + Math.cos(t) * 108, ey = 34 + Math.sin(t) * 20; eagle(ex, ey, 0.92, now, Math.atan2(Math.cos(t) * 20, -Math.sin(t) * 108) + Math.PI / 2);
    },

    // 狮子站在山石上往远处看；它脚底下的井口里，灯光一直往下去
    lion({ s, now }) {
      const F = 160, k = ramp(s, 0.6, 5.4); sky(1); hills(F, L, R, 0.9); crust(F); path([[L, F], [-40, 152], [20, 128], [120, 124], [206, 132], [230, F], [230, F + 4], [L, F + 4]]); g.closePath(); fill('#2b3654'); ink(LAMP, 0.95, 1.6); for (const P of [[[20, 128], [40, 146], [36, F]], [[120, 124], [132, 144], [160, F]]]) { path(P); ink(PALE, 0.45, 0.9); } lion(lerp(84, 118, k), 126, 1.12, now);
      const A = [[286, F], [292, 190], [282, 226], [290, 262], [280, 330]], B = [[346, F], [338, 186], [350, 220], [340, 266], [350, 330]]; path([...A, ...B.slice().reverse()]); g.closePath(); fill('#080912'); path(A); ink(CLINE, 1, 1.7); path(B); ink(CLINE, 1, 1.7); for (const [x, y] of [[276, F], [356, F]]) rock(x, y + 1, 12, 13); seg(316, F - 14, 316, 330, WOOD, 0.95, 1.6); seg(280, F - 14, 352, F - 14, WOOD, 1, 4); const y = lerp(F + 14, 246, k); glow(316, y, 60, 60, '255,196,110', 0.6); miner(308, y, 6.5, now); miner(312, lerp(F + 2, 196, k), 5.5, now);
    },

    // 人敲山脚的石头，裂缝一路跑过去；整座山从根上断开，歪倒下去
    root({ s, now }) {
      const F = 214, c = ramp(s, 0.6, 2.6), k = cl((s - 2.6) / 2.6) ** 1.8, hit = Math.max(0, Math.sin(now * 5)) * (1 - ramp(s, 2.4, 2.8)); sky(0.9); hills(F, L, R, 0.8); ground(F);
      path([[96, F + 6], [104, F - 14], [134, F - 22], [166, F - 12], [196, F - 24], [232, F - 14], [262, F - 24], [300, F - 12], [312, F + 6]]); g.closePath(); fill('#2b3654'); ink(LAMP, 0.95, 1.6); if (k > 0.02) for (const [n, [x, y]] of [[128, F - 10], [168, F - 3], [206, F - 12], [250, F - 8], [284, F - 2]].entries()) gem(x, y, 4.6, SPARK[n], k, n);
      at(300, F - 10, 0.62 * k + Math.sin(now * 22) * 0.004 * c * (1 - k), () => { path([[-196, 0], [-166, -10], [-134, -1], [-104, -13], [-68, -3], [-38, -13], [0, 0], [-10, -44], [-34, -74], [-52, -112], [-74, -136], [-92, -172], [-112, -146], [-126, -108], [-152, -80], [-170, -40]]); g.closePath(); fill('#26345f'); ink(LAMP, 1, 1.8); for (const P of [[[-92, -172], [-86, -120], [-104, -70], [-92, -12]], [[-74, -136], [-54, -84], [-60, -10]], [[-126, -108], [-128, -60], [-146, -8]]]) { path(P); ink(PALE, 0.5, 1); } path([[-92, -172], [-112, -146], [-104, -138], [-94, -146], [-84, -140], [-80, -147]]); g.closePath(); fill('#dfe8fb'); });
      const Z = []; for (let n = 0; n <= 14; n++) Z.push([lerp(100, 306, n / 14), F - 13 + (n % 2 ? 4 : -4)]); if (c > 0.02 && k < 0.5) { path(part(Z, c)); ink('6,8,18', 1, 5); path(part(Z, c)); ink(GOLD, 1, 1.8); }
      for (let n = 0; n < 20; n++) { const q = cl(k * 1.4 - RN[n] * 0.4); if (q > 0) at(lerp(120 + RN[n + 20] * 180, 96 + RN[n + 40] * 280, q), lerp(F - 20 - RN[n + 60] * 30, F + 10 + RN[n + 80] * 40, q * q), n + q * 4, () => { path([[-6, -3], [1, -6], [6, 0], [0, 5]]); g.closePath(); fill('#34416a'); ink(PALE, 0.95, 1); }); }
      light(64, F + 2, 8.5, LAMP, 1); light(38, F + 14, 7.5, LAMP, 1); at(76, F - 2, -0.5 + 0.7 * hit, () => { seg(0, 0, 22, -4, WOOD, 1, 3); path([[17, -13], [27, -14], [28, 5], [18, 5]]); g.closePath(); fill('#8f9ab8'); ink('240,246,255', 1, 1.1); });
    },

    // 岩石里凿出一条水道，水顺着流；人提着灯沿水走，两边的宝物一样一样亮出来
    cut({ s, now }) {
      const k = ramp(s, 0.4, 6.8); g.fillStyle = '#221d2c'; g.fillRect(L, -400, R - L, 1200); crust(-160); const f = (x) => 176 + (x - 200) * 0.09 + Math.sin(x * 0.02) * 4, T = [], W = []; for (let x = L; x <= R; x += 12) { T.push([x, f(x) - 78 + Math.sin(x * 0.045) * 8 + (Math.round(x / 12) % 2 ? 3 : -3)]); W.push([x, f(x)]); }
      path([...T, ...W.slice().reverse()]); g.closePath(); fill('#0a0b15'); path(T); ink(CLINE, 0.95, 1.7); path([...W, ...W.slice().reverse().map(([x, y]) => [x, y + 30])]); g.closePath(); fill('#1a1622'); const E1 = lerp(L, R, ease(cl(s / 5))); g.save(); path([...W.map(([x, y]) => [x, y + 7]), ...W.slice().reverse().map(([x, y]) => [x, y + 28])]); g.closePath(); g.clip(); g.fillStyle = '#2d62a4'; g.fillRect(L, 0, E1 - L, 400); for (let r = 0; r < 4; r++) for (let x = L + mod(now * 44 + r * 23, 52) - 52; x < E1; x += 52) { shape([[x, f(x) + 11 + r * 5], [x + 9, f(x + 9) + 8 + r * 5, x + 18, f(x + 18) + 11 + r * 5], [x + 24, f(x) + 13 + r * 5, x + 30, f(x + 30) + 11 + r * 5]]); ink(LAMP, 0.7, 1.1); } g.restore(); path(W); ink(CLINE, 1, 1.8); path(W.map(([x, y]) => [x, y + 30])); ink(CLINE, 1, 1.8);
      const x = lerp(30, 300, k); for (let n = 0; n < 22; n++) { const u = -120 + n * 31 + RN[n] * 10, up = n % 2, v = up ? f(u) - 100 - RN[n + 30] * 26 : f(u) + 48 + RN[n + 30] * 26, on = cl((x + 40 - u) / 46); gem(u, v, 6.4 + RN[n + 60] * 4.6, SPARK[n % 6], 0.14 + 0.86 * on, RN[n] * 2); } veil(lerp(110, 200, k), 170, 330, 0.8); miner(x, f(x) - 11, 9, now, 1);
    },

    // 泥和石头砌的坝挡住了水，一滴不漏；一筐宝物从井底吊上去，吊进日光里
    bring({ s, now }) {
      const F = 96, k = ramp(s, 1.2, 6.8); sky(0.4); const q = g.createLinearGradient(0, -100, 0, F); q.addColorStop(0, 'rgba(110,146,196,.6)'); q.addColorStop(1, 'rgba(236,200,146,.75)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 400 + F); glow(274, 0, 210, 130, '255,232,176', 0.95); hills(F, L, R, 1); crust(F);
      const A = [[232, F], [240, 130], [230, 170], [236, 206]], B = [[318, F], [310, 136], [320, 176], [314, 206]]; path([[-420, 206], ...[[60, 200], [150, 202]], ...A.slice().reverse(), ...B, [330, 262], [L, 262]]); g.closePath(); fill('#0a0b15'); path([[L, 204], [60, 200], [150, 202], A[3], A[2], A[1], A[0]]); ink(CLINE, 1, 1.7); path([B[0], B[1], B[2], B[3], [330, 262], [L, 262]]); ink(CLINE, 1, 1.7); { const h = g.createLinearGradient(0, F, 0, 250); h.addColorStop(0, 'rgba(255,232,176,.75)'); h.addColorStop(1, 'rgba(255,232,176,0)'); path([[234, F], [316, F], [300, 258], [250, 258]]); g.closePath(); g.fillStyle = h; g.fill(); }
      g.fillStyle = '#2d62a4'; g.fillRect(L, 214, 146 - L, 47); for (let r = 0; r < 4; r++) { const P = []; for (let x = L; x <= 146; x += 8) P.push([x, 215 + r * 11 + Math.sin(x * 0.07 + now * 1.4 + r) * 1.8]); path(P); ink(LAMP, r ? 0.4 : 1, r ? 0.8 : 1.6); } for (let r = 0; r < 5; r++) for (let n = 0; n < 3; n++) { const x = 146 + n * 12 + (r % 2) * 5 - r * 0.5, y = 261 - r * 11.6; at(x, y, 0, () => { g.beginPath(); g.roundRect(-7, -11, 14, 11, 3.4); fill('#5a4846'); ink(CLINE, 1, 1.1); }); }
      light(204, 250, 8, LAMP, 1); for (const x of [232, 318]) { seg(x, F + 2, x, F - 40, WOOD, 1, 4); } seg(222, F - 41, 328, F - 41, WOOD, 1, 5); const y = lerp(248, F - 8, k); seg(275, F - 40, 275, y - 24, WOOD, 1, 1.8); shape([[258, y - 12], [275, y - 30, 292, y - 12]]); ink(WOOD, 1, 1.8); for (const [n, [u, v]] of [[264, -15], [274, -19], [285, -15], [269, -24], [280, -25]].entries()) gem(u, y + v, 5.6, SPARK[n], 0.35 + 0.65 * k, n); path([[255, y - 14], [260, y + 5], [290, y + 5], [295, y - 14]]); g.closePath(); fill('#5a4a2a'); ink(GOLD, 1, 1.4); for (const v of [-8, -2]) seg(257, y + v, 293, y + v, GOLD, 0.6, 0.9); for (const [n, x] of [204, 348].entries()) light(x, F - 7, 7, LAMP, 1 - n * 0.05);
    },

    // 一盏盏灯散到整片地上去找：帐篷边、井边、树下、屋后，都照到了，都没有
    where({ s, now }) {
      const H = 92, k = ramp(s, 0.3, 6.6); sky(0.8); hills(H + 2, L, R, 0.9); plane(H, '#10182f'); const T = [[52, 128, 't'], [140, 118, 'h'], [236, 122, 'r'], [330, 126, 'h'], [92, 172, 'r'], [206, 166, 't'], [302, 176, 'j'], [28, 222, 'h'], [140, 232, 'j'], [254, 226, 'r'], [362, 224, 't'], [-70, 150, 'h'], [-170, 200, 't'], [-300, 160, 'r'], [450, 150, 't'], [540, 210, 'h'], [660, 160, 'r'], [750, 220, 't']];
      for (const [n, [x, y, c]] of T.entries()) { const z = lerp(0.6, 1.2, (y - 110) / 130), on = cl(k * 1.6 - (n % 11) * 0.03 - 0.45); glow(x + 6 * z, y - 6, 62 * z, 34 * z, '255,196,110', 0.5 * on); dim(0.35 + 0.65 * on, () => { if (c === 't') tent(x, y, 20 * z, 0); else if (c === 'h') house(x, y, 40 * z, 30 * z, { lit: 0 }); else if (c === 'r') tree(x, y, 0.9 * z, now); else { jar(x - 9 * z, y, 20 * z, 1); jar(x + 5 * z, y + 2, 15 * z, 1); } }); const q = ease(cl(k * 1.35 - (n % 11) * 0.03)), lx = lerp(200, x + 30 * z, q), ly = lerp(262, y + 4, q); if (q > 0.01) { light(lx, ly, 4.6 * z, LAMP, 1); lampOf(lx + 11 * z, ly - 2, 0.55 * z, now); } }
    },

    // 两面悬崖中间，一盏灯用很长的绳子放下去；光照出去，四面什么也没有，只有黑水慢慢地起伏
    deep({ s, now }) {
      const k = ramp(s, 0.2, 5), y = lerp(-20, 158, k); g.fillStyle = '#04060e'; g.fillRect(L, -400, R - L, 1200); for (const e of [-1, 1]) { const P = [[200 + e * 96, -400], [200 + e * 90, -20], [200 + e * 104, 34], [200 + e * 98, 84], [200 + e * 126, 132], [200 + e * 122, 176], [200 + e * 158, 226], [200 + e * 170, 320]]; path([...P, [200 + e * 640, 320], [200 + e * 640, -400]]); g.closePath(); const q = g.createLinearGradient(0, -40, 0, 250); q.addColorStop(0, '#33405f'); q.addColorStop(1, '#070a16'); g.fillStyle = q; g.fill(); path(P); ink(LAMP, 0.7, 1.7); for (let n = 1; n < 6; n++) { path(P.map(([x, v], i) => [x + e * (n * 24 + RN[n * 7 + i] * 14), v + 6])); ink(PALE, 0.28 - n * 0.04, 0.9); } }
      const voice = ramp(s, 4.6, 6.4); for (let n = 0; n < 7; n++) { const t = mod(now * 0.11 + n / 7, 1), v = lerp(300, 190, t), P = []; for (let x = 200 - 160 + t * 26; x <= 360 - t * 26; x += 6) P.push([x, v + Math.sin(x * 0.045 + now * 0.9 + n) * 3.4 - Math.cos((x - 200) * 0.02) * 9 * voice]); path(P); ink('126,160,226', (0.22 + 0.6 * voice) * Math.sin(Math.PI * t), 1.2 + voice); }
      seg(200, -400, 200, y - 12, WOOD, 1, 1.7); glow(200, y, 104, 92, '255,196,110', 0.5); lampOf(202, y, 1.25, now); shape([[188, y + 4], [186, y - 12, 200, y - 16], [212, y - 12, 208, y + 4]]); ink(WOOD, 1, 1.2);
    },

    // 海面上一条小船，船头举着灯；浪一座一座地起来，灯照着的都是水
    sea({ s, now, p }) {
      const st = p.storm; sky(0.9); water(0, 2, st, 150); const x = lerp(120, 206, ramp(s, 0, 7)), y = sea(x, 3, st, 150) + 4, tilt = Math.atan2(sea(x + 26, 3, st, 150) - sea(x - 26, 3, st, 150), 52) * 0.8; glow(x + 54, y - 58, 170, 110, '255,196,110', 0.55);
      at(x, y, tilt, () => { g.scale(1.3, 1.3); shape([[-52, -13], [-40, 13, -18, 15], [22, 15], [46, 12, 58, -17], [30, -4, 0, -4], [-28, -4, -52, -13]]); g.closePath(); fill('#7a5a44'); ink('236,196,150', 1, 1.8); shape([[-46, -4], [0, 8, 52, -8]]); ink(WOOD, 0.6, 0.9); shape([[-40, 4], [0, 14, 44, 2]]); ink(WOOD, 0.5, 0.8); seg(46, -10, 40, -44, WOOD, 1, 3); lampOf(42, -48, 1.05, now); light(-10, -13, 7.5, LAMP, 1); }); water(3, 7, st, 150); foam(3, st + 0.12); foam(5, st + 0.12);
      for (let n = 0; n < 12; n++) { const v = 196 + n * 6.4, w = (12 + n * 3) * (0.6 + 0.4 * Math.sin(now * 1.7 + n * 1.9)); seg(x + 38 - w + Math.sin(n * 2 + now) * 5, v, x + 38 + w, v, '255,206,130', 0.6 - n * 0.045, 1.3); }
    },

    // 一架天平：左边盘子里是那团没有形状的光；右边的金子银子堆了又堆，左边还是沉在下面
    weigh({ s, now, p }) {
      const F = 236; sky(0.7); hills(F, L, R, 0.6); ground(F); const tl = -0.27 + 0.02 * Math.sin(now * 1.3), [[lx, ly], [rx, ry]] = scale(200, 78, 122, tl); wis(lx, ly - 14, 27, 1, now); const n1 = p.a, n2 = p.b; g.save(); pile(rx - 6, ry + 1, 26, '236,190,90', n1, 3); for (let n = 0; n < 12 * n1; n++) lump(rx + 12 + (n % 4) * 5, ry - 2 - Math.floor(n / 4) * 6, 3.6, '176,192,222', n + 40);
      if (n2 > 0.02) { const T = [[-20, -21, 0], [2, -27, 1], [18, -20, 2], [-8, -33, 3], [10, -38, 0]]; for (const [n, [u, v, c]] of T.entries()) { const q = cl(n2 * 2 - n * 0.22); if (q > 0) gem(rx + u, ry + v - (1 - q) * 60, 6, ['206,84,70', LAPIS, '150,230,226', '206,84,70'][c], q, n); } const cup = (x, y, h) => { shape([[x - h * 0.5, y - h], [x - h * 0.46, y - h * 0.36, x - h * 0.1, y - h * 0.34], [x - h * 0.1, y - h * 0.1], [x - h * 0.34, y], [x + h * 0.34, y], [x + h * 0.1, y - h * 0.1], [x + h * 0.1, y - h * 0.34], [x + h * 0.46, y - h * 0.36, x + h * 0.5, y - h]]); g.closePath(); fill('#a87c30'); ink('255,232,170', 1, 1.2); ell(x, y - h, h * 0.5, h * 0.13); fill('#5a4220'); ink('255,232,170', 1, 1); }; const q = cl(n2 * 1.8 - 0.6); if (q > 0) dim(q, () => { cup(330, F + 14, 30); cup(362, F + 20, 24); jar(296, F + 18, 34, 1); shape([[262, F + 18], [254, F + 2, 266, F - 6], [264, F - 14], [274, F - 14], [272, F - 6], [284, F + 2, 276, F + 18]]); g.closePath(); fill('rgba(130,216,214,.4)'); ink('190,246,240', 1, 1.4); }); } g.restore();
    },

    // 海底的珊瑚、水晶、张开的蚌里的珍珠，一样一样暗下去；那团光在很高的地方，够不着
    coral({ s, now }) {
      const F = 214, k = ramp(s, 1.6, 6.2); const q = g.createLinearGradient(0, -120, 0, 260); q.addColorStop(0, '#24528a'); q.addColorStop(1, '#0c1a38'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1200); for (let n = 0; n < 9; n++) { const x = -260 + n * 112; path([[x, -200], [x + 30, -200], [x + 74, 280], [x - 14, 280]]); g.closePath(); g.fillStyle = 'rgba(150,196,240,.05)'; g.fill(); } wis(206, lerp(120, 34, k), lerp(20, 38, k), 0.4 + 0.6 * k, now);
      const sand = (x) => F + Math.sin(x * 0.02) * 7, P = []; for (let x = L; x <= R; x += 10) P.push([x, sand(x)]); path([...P, [R, 700], [L, 700]]); g.closePath(); fill('#3b3a4c'); path(P); ink(CLINE, 0.9, 1.5); for (let n = 0; n < 80; n++) { ell(L + RN[n] * (R - L), F + 14 + RN[n + 80] * 60, 1.8, 1); fill('rgba(226,196,160,.4)'); }
      const br = (x, y, a, l, d, c) => { const x1 = x + Math.cos(a) * l, y1 = y + Math.sin(a) * l; seg(x, y, x1, y1, c, 1, 1.6 + d * 1.5); if (d > 0) { const w = Math.sin(now * 0.8 + d) * 0.04; br(x1, y1, a - 0.46 + w, l * 0.76, d - 1, c); br(x1, y1, a + 0.42 + w, l * 0.72, d - 1, c); } else { ell(x1, y1, 2.2, 2.2); fill(`rgb(${c})`); } };
      const f = 1 - 0.62 * k; dim(f, () => { for (const [x, l, c] of [[78, 27, '240,112,104'], [-70, 30, '240,112,104'], [470, 28, '240,130,110'], [610, 32, '240,112,104'], [-230, 26, '240,130,110']]) { glow(x, sand(x) - 40, 70, 60, c, 0.3); br(x, sand(x) + 4, -Math.PI / 2, l, 4, c); }
        for (const [x, h, w, a] of [[186, 62, 11, -0.24], [204, 84, 13, 0.02], [224, 56, 11, 0.3], [170, 36, 8, -0.5], [242, 34, 8, 0.6]]) at(x, sand(x) + 6, a, () => { path([[-w, 0], [-w, -h + w * 1.3], [0, -h], [w, -h + w * 1.3], [w, 0]]); g.closePath(); fill('rgba(170,206,250,.34)'); ink('226,240,255', 1, 1.4); seg(-w * 0.2, 0, -w * 0.2, -h + w * 0.9, '226,240,255', 0.7, 0.9); path([[-w, -h + w * 1.3], [-w * 0.2, -h + w * 0.9], [w, -h + w * 1.3]]); ink('226,240,255', 0.7, 0.9); });
        const sx = 322, sy = sand(322) + 6; at(sx, sy, 0, () => { shape([[-32, -8], [-36, -40, -4, -50], [30, -48, 34, -10], [0, -2, -32, -8]]); g.closePath(); fill('#5a5672'); ink('236,226,240', 1, 1.5); for (let n = -3; n <= 3; n++) shape([[n * 3, -7], [n * 6, -26, n * 8, -44 + Math.abs(n) * 3]]), ink('236,226,240', 0.5, 0.9); shape([[-34, -8], [-26, 8, 0, 9], [28, 8, 36, -9], [0, 0, -34, -8]]); g.closePath(); fill('#484560'); ink('236,226,240', 1, 1.5); light(1, -10, 8, '250,244,250', 1); }); });
      for (const [n, [x, y]] of [[60, 96], [330, 120], [-120, 80], [520, 100]].entries()) slim(x + Math.sin(now * 0.3 + n) * 12, y, 0.9, now);
    },

    // 地上的活物、天上的鸟都在，都往四处看；雾里的那一点光，它们看过来的时候已经没有了
    hid({ s, now }) {
      const F = 192, k = ramp(s, 1.4, 5); sky(0.95); hills(F, L, R, 0.9); wis(206, 128, 30, 0.95 * (1 - k), now); for (let n = 0; n < 11; n++) { const x = 206 + Math.sin(now * 0.14 + n * 2) * 16 + (n - 5) * 34, y = 132 + Math.sin(n * 2.3) * 22, w = 64 + RN[n] * 26; glow(x, y, w * 1.25, w * 0.42, '150,170,214', 0.75 * lerp(0.35, 1, k)); } ground(F); for (const x of [-260, -120, 480, 640]) tree(x, F + 3, 1.7, now);
      ox(58, F + 34, 0.86, 0.6); deer(170, F + 44, 0.86, 0.4, 0); sheep(262, F + 34, 0.84, 1); sheep(296, F + 46, 0.9, 2); at(344, F + 30, 0, () => { g.scale(-1, 1); lion(0, 0, 0.62, now); });
      for (let n = 0; n < 9; n++) { const t = now * 0.3 + n * 0.7, x = 200 + Math.cos(t) * (120 + (n % 3) * 34), y = 48 + Math.sin(t) * 20 + (n % 3) * 9; g.save(); g.translate(x, y); g.scale(Math.sin(t) > 0 ? -1 : 1, 1); bird(0, 0, 0.72, now * 7 + n); g.restore(); }
    },

    // 地底下暗的一圈圈光；上面漏下来一点点声音，还没到跟前就散了
    rumor({ s, now }) {
      const F = 84, k = ramp(s, 0.4, 3.6); sky(0.8); hills(F, L, R, 0.7); wis(200, 20, 24, 0.8, now); below(F, now, 1, 0); g.fillStyle = '#2f2630'; g.fillRect(L, F, R - L, 16); seg(L, F, R, F, CLINE, 0.9, 1.5);
      for (let m = 0; m < 5; m++) for (let n = 0; n < 4; n++) { const t = mod(now * 0.12 + n / 4 + m * 0.11, 1), P = []; for (let u = Math.max(0, t - 0.16); u <= t; u += 0.01) P.push([200 + (m - 2) * (9 + u * 44) + Math.sin(u * 17 + m) * 5, lerp(F + 14, 208, u)]); if (P.length > 2) { path(P); ink(WIS, k * 0.95 * (1 - t) ** 1.3, 1.8); } }
      for (let n = 0; n < 44; n++) { const x = L + 12 + RN[n] * (R - L - 24), y = 196 + RN[n + 50] * 70, near = cl(1 - Math.abs(x - 200) / 210); ring(x, y - near * 6 * k + Math.sin(now * 0.5 + n) * 1.4, 5 + RN[n + 100] * 3.4, LAMP, 0.38 + 0.4 * near * k, 1.4); }
    },

    // 光从高处铺到地的尽头，山、海、城、旷野都看见了；一条金色的路穿过这一切，一直通到那团光
    sees({ s, now }) {
      const H = 84, k = ramp(s, 0.3, 5), w = ramp(s, 2.4, 7); sky(0.4); glow(200, -80, 560, 290, HOLY, 0.85 * k); above(0.55 * k, 200, 250); hills(H + 2, L, R, 1); plane(H, '#16233f'); g.fillStyle = `rgba(${HOLY},${0.13 * k})`; g.fillRect(L, H, R - L, 500); wis(232, H - 6, 17, w, now);
      dim(0.4 + 0.6 * k, () => { shape([[L, 112], [40, 108, 150, 118], [90, 136, 128, 150], [30, 168, L, 160]]); g.closePath(); fill('#24528a'); ink(LAMP, 0.9, 1.3); for (let r = 0; r < 4; r++) for (let x = L + r * 17; x < 96 - r * 4; x += 44) { shape([[x, 119 + r * 10], [x + 7, 116 + r * 10, x + 14, 119 + r * 10]]); ink(LAMP, 0.6, 0.9); } for (const [x, y, h, v] of [[312, 138, 44, 40], [360, 148, 60, 50], [430, 144, 50, 50], [530, 150, 64, 60]]) { path([[x - v, y], [x - v * 0.3, y - h * 0.66], [x, y - h], [x + v * 0.4, y - h * 0.5], [x + v, y]]); g.closePath(); fill('#2b3a66'); ink(LAMP, 1, 1.4); path([[x, y - h], [x + 4, y - h * 0.4], [x - 3, y]]); ink(PALE, 0.5, 0.8); } for (const [x, a, b] of [[40, 34, 26], [70, 28, 38], [98, 30, 24]]) house(x, 212, a, b, { lit: 0.9 }); tent(318, 204, 21, 1); tent(362, 218, 25, 1); tree(150, 190, 0.8, now); tree(20, 252, 1.2, now); tree(286, 246, 1.1, now); for (const x of [-60, -140, 470, 560]) house(x, 208, 44, 32, { lit: 0.9 }); });
      const P = bez(176, 300, 160, 230, 236, 204, 18).concat(bez(236, 204, 300, 178, 216, 154, 18)).concat(bez(216, 154, 168, 134, 214, 112, 14)).concat(bez(214, 112, 236, 100, 232, H, 10)), Q = part(P, w); for (const [w0, w1, al] of [[3, 11, 0.3], [0.8, 3.4, 1]]) { const l = [], r = []; Q.forEach(([x, y], n) => { const [a0, b0] = Q[Math.max(0, n - 1)], [a1, b1] = Q[Math.min(Q.length - 1, n + 1)], d = Math.hypot(a1 - a0, b1 - b0) || 1, h = lerp(w0, w1, cl((y - H) / 200)), nx = (-(b1 - b0) / d) * h, ny = ((a1 - a0) / d) * h; l.push([x + nx, y + ny]); r.push([x - nx, y - ny]); }); path([...l, ...r.reverse()]); g.closePath(); fill(`rgba(${WIS},${al})`); }
    },

    // 从上面的光里垂下一架大天平：一边是风，一边是水；晃了几下，平了
    measure({ s, now }) {
      const F = 262, k = ramp(s, 0.4, 5.6); sky(0.6); hills(F, L, R, 0.6); ground(F); above(0.75, 200, 250); const tl = 0.34 * Math.cos(s * 1.7) * (1 - k) + 0.008 * Math.sin(now), cx = 200, cy = 66, W = 128, dx = Math.cos(tl) * W, dy = Math.sin(tl) * W; seg(cx, -400, cx, cy, HOLY, 0.9, 1.8); seg(cx - dx, cy - dy, cx + dx, cy + dy, GOLD, 1, 4); ell(cx, cy, 6, 6); fill('#ffe2a0');
      for (const e of [-1, 1]) { const u = cx + e * dx, v = cy + e * dy, b = v + 118; for (const d of [-1, 1]) seg(u, v, u + d * 50, b, PALE, 0.8, 1); if (e < 0) { for (let n = 0; n < 15; n++) { const q = n / 14, r = lerp(9, 47, q), y = b - 5 - q * 66, t = now * (2.6 - q) + n * 1.5; ell(u + Math.sin(now * 0.9 + q * 3) * 5 * q, y, r, r * 0.25, 0, t, t + 3.9); ink(n % 3 ? '214,232,250' : HOLY, 0.95, 1.7); } for (let n = 0; n < 3; n++) { const t = mod(now * 0.35 + n / 3, 1), y = b - 20 - n * 17; shape([[u + 14 + t * 34, y], [u + 30 + t * 34, y - 7, u + 42 + t * 34, y + 1]]); ink('214,232,250', 0.8 * (1 - t) * (1 - 0.7 * k), 1.4); } }
        else { const top = b - 50 + Math.sin(now * 2) * lerp(2.4, 0.3, k), wide = 45; shape([[u - 48, top - 2], [u - 46, b - 12, u - 24, b - 4], [u + 24, b - 4], [u + 46, b - 12, u + 48, top - 2]]); g.closePath(); fill('#6a4a38'); ink(CLINE, 1, 1.8); for (const q of [16, 24]) shape([[u - 45 + q * 0.3, top + q], [u, top + q + 9, u + 45 - q * 0.3, top + q]]), ink(CLINE, 0.5, 1); ell(u, top - 2, 48, 11); fill('#4a3228'); ink(CLINE, 1, 1.6); const lv = lerp(0.72, 1, k); ell(u, top, wide * lv, 9 * lv); fill('#3a78bc'); ink(LAMP, 1, 1.4); ell(u + 3, top + 1, wide * lv * 0.6, 5 * lv, 0, 0.2 + now * 0.3, 3.4 + now * 0.3); ink(LAMP, 0.6, 0.9);
          seg(u + 12, top, u + 20, top - 58, GRAIN, 1, 3); for (let n = 1; n < 7; n++) { const q = n / 7; seg(u + 12 + 8 * q - 4, top - 58 * q, u + 12 + 8 * q + 4, top - 58 * q, '90,58,40', 1, 1.6); } } // 泥盆里一汪水，插着一根刻了记号的芦苇秆量深浅
        g.beginPath(); g.ellipse(u, b, 54, 13, 0, 0, Math.PI); g.closePath(); fill('#3a3524'); ink(GOLD, 1, 1.8); }
    },

    // 雨一行一行整整齐齐落在田垄上；天上先有一条淡淡的路，闪电就顺着那条路走下来
    rule({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3), b = ramp(s, 3.6, 5.4); sky(0.15); hills(F, L, R, 0.8); g.fillStyle = '#1a2440'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, PALE, 0.8, 1.2); for (let n = -30; n <= 30; n++) seg(200 + n * 19, F, 200 + n * 62, 330, n % 2 ? LEAF : CLINE, 0.6, n % 2 ? 2 : 1); const wild = 1 - k;
      for (let n = 0; n < 76; n++) { const x = L + 8 + n * 16.4; for (let m = 0; m < 5; m++) { const t = mod(now * 0.85 + m / 5 + (n % 2) * 0.1 + RN[n] * wild, 1), y = lerp(46, F + 12, t), d = wild * (RN[n + m * 80] - 0.5) * 34; seg(x + d, y, x + d * 1.5, y + 13, LAMP, 0.62, 1.2); } }
      const P = [[306, 44], [292, 74], [318, 96], [286, 124], [304, 146], [272, 172], [284, F + 2]], Q = []; for (let i = 0; i < 6; i++) for (let u = 0; u < 1; u += 0.1) Q.push([lerp(P[i][0], P[i + 1][0], u), lerp(P[i][1], P[i + 1][1], u)]); Q.push(P[6]); for (let i = 0; i < Q.length * k; i += 2) { ell(...Q[i], 1.7, 1.7); fill(`rgba(${HOLY},.75)`); } if (b > 0.01) { glow(292, 120, 130, 130, '190,210,255', 0.75 * b); path(part(Q, b)); ink('190,210,255', 0.55, 9); path(part(Q, b)); ink('255,252,236', 1, 3.4); if (b > 0.98) glow(284, F, 60, 26, HOLY, 0.9); }
      for (const [dx, dy] of [[0, 26], [48, 44]]) { g.save(); g.translate(dx, dy); clouds(1); g.restore(); }
    },

    // 风、雨、海都各在各的位置上了，中间那团光显出来，上面的光照着它，稳稳地停住
    seen({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 5.4); sky(0.8); above(0.45 + 0.55 * k, 200, 240); for (let n = 0; n < 9; n++) { const y = 34 + n * 17, t = now * 0.5 + n; shape([[L, y + 6], [-160, y - 12 + Math.sin(t) * 5, -30, y + 4], [40, y + 14 + Math.sin(t + 1) * 4, 112 - Math.abs(n - 4) * 7, y + 2]]); ink(n % 3 ? '190,214,246' : HOLY, 0.75, 1.5); }
      for (let n = 0; n < 30; n++) for (let m = 0; m < 5; m++) { const x = 288 + n * 17.6, t = mod(now * 0.7 + m / 5 + (n % 2) * 0.1, 1); seg(x, lerp(26, F - 6, t), x, lerp(26, F - 6, t) + 12, LAMP, 0.6, 1.2); } for (let n = 0; n < 6; n++) { const x = 318 + n * 88; for (const [dx, dy, r] of [[-30, 5, 24], [30, 6, 22], [0, -4, 34]]) { ell(x + dx, 14 + dy, r, r * 0.56); fill('#1b2440'); ink(PALE, 0.8, 1.2); } }
      water(0, 5, 0.04, F); wis(200, lerp(168, 126, k), lerp(14, 46, k), k, now); for (let n = 0; n < 10; n++) { const v = F + 8 + n * 7, w = (12 + n * 4) * (0.6 + 0.4 * Math.sin(now * 1.4 + n * 1.9)); seg(200 - w, v, 200 + w, v, WIS, k * (0.75 - n * 0.06), 1.4); }
    },

    // 一个人背向右边红色的暗路，走到上面照下来的光里；那团光就在他身上
    fear({ s, now }) {
      const H = 104, go = ramp(s, 0.6, 4.8), k = ramp(s, 4, 7.2); sky(0.9); hills(H + 2, L, R, 0.9); plane(H, '#121b36'); above(0.5 + 0.5 * go, 150, 250);
      path([[238, 330], [214, 214], [270, 176], [372, 150], [R, 122], [R, 150], [420, 176], [310, 206], [274, 240], [300, 330]]); g.closePath(); fill('#4a2830'); ink(RED, 0.65, 1.3); for (const [x, y] of [[352, 172], [420, 160], [520, 148]]) glow(x, y, 60, 26, RED, 0.6); for (const [x, y, z] of [[316, 190, 0.9], [372, 146, 0.7], [392, 190, 0.9], [470, 140, 0.7]]) for (let m = -3; m <= 3; m++) seg(x, y, x + m * 5 * z, y - 17 * z + Math.abs(m) * 2, '150,96,96', 0.95, 1.3);
      path([[214, 330], [204, 230], [156, 190], [140, 150], [146, H], [154, H], [158, 146], [184, 184], [246, 222], [274, 330]]); g.closePath(); fill('#6a5a3c'); ink(WIS, 0.95, 1.4); const P = bez(330, 184, 250, 206, 226, 224, 20).concat(bez(226, 224, 190, 210, 156, 178, 20)), [x, y] = along(P, go); for (let n = 1; n < 8; n++) { const u = go - n * 0.09; if (u > 0) { const [a, b] = along(P, u); ell(a, b + 6, 2.4, 1.4); fill(`rgba(${LAMP},.55)`); } }
      wis(x, y - 4, 34, k, now); light(x, y - 4, 9.5, LAMP, 1 - k); light(x, y - 4, 9.5, GOLD, k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
