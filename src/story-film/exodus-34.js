// 《出埃及记》第 34 章故事版的画面：另凿两块石版、宣告名字、重新立约、要守的日子、四十昼夜、发光的脸。
// 摩西 金加一根杖，亚伦 橙，首领 稍大的蓝白加圈，以色列人 蓝白，那地的居民 浅陶色。上帝没有样子：只有云和光。
// 脸上发光只画他的光变亮、变大；帕子是垂在光前面的一块薄布。石版、金牛犊从 exodus-32.js 来，会幕、云柱从 exodus-33.js 来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, MUD, RED, SAND, STRAW, WOOD, woodStaff } from './exodus-1.js';
import { meetProps } from './exodus-33.js';

const RND = (() => { const r = seeded(3411); return Array.from({ length: 1200 }, () => r()); })();
const LOCAL = '222,146,112', EDGE = '240,232,244', WARM = '255,228,172';

export const BEATS = [
  { at: '凿出两块石版，和先前的一样', set: 'cut', dur: 8, p: { on: 1 } },
  { at: '谁也不可和你一起上来', set: 'alone', dur: 7, p: { on: 1 } },
  { at: '清早起来', set: 'climb', dur: 7.5, p: { on: 1 } },
  { at: '耶和华在云里降下来', set: 'descend', dur: 7, p: { on: 1 } },
  { at: '不轻易发怒', set: 'name', dur: 7.5, p: { on: 1 } },
  { at: '向千代的人守着慈爱', set: 'gens', dur: 8, p: { on: 1 } },
  { at: '俯伏在地下拜', set: 'bow', dur: 7, p: { on: 1 } },
  { at: '看，我要立约', set: 'bond', dur: 7.5, p: { on: 1 } },
  { at: '成为你中间的陷阱', set: 'snare', dur: 7.5, p: { on: 1 } },
  { at: '拆毁他们的坛', set: 'tear', dur: 8, p: { on: 1 } },
  { at: '你不可敬拜别的神', set: 'invite', dur: 7.5, p: { on: 1 } },
  { at: '你要守除酵节', set: 'bread', dur: 8, p: { on: 1 } },
  { at: '凡头一胎生的', set: 'first', dur: 7.5, p: { on: 1 } },
  { at: '第七天要歇息', set: 'rest', dur: 8, p: { on: 1 } },
  { at: '收初熟麦子的时候', set: 'feasts', dur: 7.5, p: { on: 1 } },
  { at: '不可用母山羊的奶', set: 'kid', dur: 7, p: { on: 1 } },
  { at: '四十昼夜', set: 'forty', dur: 8, p: { on: 1 } },
  { at: '他脸上的皮肤发了光', set: 'shine', dur: 7.5, p: { on: 1 } },
  { at: '不敢走近他', set: 'fear', dur: 6.5, p: { on: 1 } },
  { at: '就回到他那里', set: 'near', dur: 7.5, p: { on: 1 } },
  { at: '用一块帕子蒙在脸上', set: 'veil', dur: 7, p: { on: 1 } },
  { at: '就把帕子揭去', set: 'inout', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, palm, path, seg, sky } = K, M = meetProps(K);
  const { altar, basket, bowl, camp, cloud, donkey, earth, elder, far, fire, folk, glow, house, longTent, meet, moses, one, ox, people, pillar, pot, prints, quad, rock, shape, shards, sheep, shrub, sinai, slab, staff, sun, tongue, trail, words } = M;
  const land = (y, c = '#2c2638') => { far(y - 2, 0.6); earth(y, c, SAND, 0.6); };
  /** 摩西发光的脸：光变大变亮，不画脸。b 0 平常 → 1 最亮 */
  const face = (x, y, k, b, now, rod = 1) => { glow(x, y, (40 + 90 * b) * k ** 0.6, 0.35 + 0.5 * b, CORE); if (b > 0.05) for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU + RND[n] * 0.2, q = (now * 0.16 + RND[n + 40]) % 1, r = (9 + q * 26) * k ** 0.7; ell(x + Math.cos(t) * r, y + Math.sin(t) * r, 1.4, 1.4); fill(`rgba(255,240,196,${b * 0.9 * Math.sin(Math.PI * q)})`); } moses(x, y, k, 1, rod); glow(x, y, 12 * k, 0.9 * b, '255,252,236'); };
  /** 帕子：一块细麻布，下边有流苏。上边中间在 (x, y)，约 40 宽 46 高 */
  const veil = (x, y, k, now, a = 1, see = 0.6) => at(x, y, 0, () => { g.scale(k, k); const q = Math.sin(now * 1.2) * 1.6, D = () => { shape([[-20, 0], [-8, 3, 0, 1], [9, -1, 20, 1], [22, 24, 21 + q, 44], [10, 48, q, 45], [-12, 42, -21 + q, 46], [-22, 22, -20, 0]]); g.closePath(); }; D(); fill(`rgba(214,200,172,${see * a})`); ink('255,248,228', a, 1.3 / k ** 0.5); for (const e of [-13, -5, 3, 12]) { shape([[e, 2], [e + 3, 22, e + q, 44]]); ink('140,120,96', 0.75 * a, 1 / k ** 0.4); } shape([[-21 + q, 41], [0, 43, 21 + q, 40]]); ink('140,120,96', 0.7 * a, 1 / k ** 0.4); for (let n = 0; n < 15; n++) seg(-20 + q + n * 2.85, 45, -20 + q * 1.4 + n * 2.85, 51, '255,248,228', 0.9 * a, 0.9 / k ** 0.4); });
  const goat = (x, y, k, dir, now, walk = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#5c5266', q = '226,206,196'; [[-13, 0], [-8, 2], [8, 1], [13, 3]].forEach(([e, ph]) => seg(e, -13, e + Math.sin(now * 6 + ph + x) * 3 * walk, 0, q, 1, 2.6)); shape([[-17, -27], [0, -31, 14, -28], [20, -20, 14, -13], [0, -9, -14, -13], [-20, -20, -17, -27]]); g.closePath(); fill(c); ink(q, 1, 1.3); shape([[-17, -27], [-22, -31, -21, -35]]); ink(q, 1, 1.8); shape([[10, -26], [13, -37, 19, -40], [27, -39, 32, -31], [29, -28, 23, -29], [20, -22, 16, -17]]); g.closePath(); fill(c); ink(q, 1, 1.3); if (k > 1.2) { shape([[19, -40], [15, -50, 8, -48]]); ink(GOLD, 1, 2); shape([[22, -40], [20, -51, 13, -51]]); ink(GOLD, 0.8, 1.6); shape([[27, -29], [26, -22, 24, -21]]); ink(q, 1, 1.6); ell(-9, -11, 5, 3.6); fill('#c89a96'); ink(q, 1, 1); } shape([[17, -37], [10, -37, 9, -33]]); ink(q, 1, 1.8); ell(25, -35, 1.1, 1.1); fill('#1a2442'); });
  /** 无酵饼：薄薄的圆饼，烤焦的斑点 */
  const loaf = (x, y, k, n = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-24, 0], [-22, -9, 0, -9.6], [22, -9, 24, 0], [22, 9, 0, 9.4], [-23, 9, -24, 0]]); g.closePath(); fill('#c49a5e'); ink('255,232,180', 1, 1.2); for (let m = 0; m < 9; m++) { const t = RND[m + n * 9 + 300] * TAU, q = Math.sqrt(RND[m + n * 9 + 380]) * 0.8; ell(Math.cos(t) * 20 * q, Math.sin(t) * 7 * q, 2.4, 1.4); fill('#6e4626'); } });
  /** 一穗麦子；beard 大麦有长芒 */
  const ear = (x, y, h, lean, beard, a = 1) => { const tx = x + lean * h, ty = y - h; shape([[x, y], [x + lean * h * 0.2, y - h * 0.6, tx, ty]]); ink(STRAW, a, 1.5); for (let n = 0; n < 6; n++) for (const e of [-1, 1]) { const px = tx - lean * n * 3 + e * 2.4, py = ty + n * 4; ell(px, py, 1.7, 3, e * 0.5 + lean); fill(`rgba(240,204,122,${a})`); if (beard) seg(px, py - 2, px + e * 4 + lean * 10, py - 15, STRAW, 0.8 * a, 0.7); } };
  const sheaf = (x, y, k, beard = 0) => at(x, y, 0, () => { g.scale(k, k); for (let n = -4; n <= 4; n++) ear(n * 2, 0, 40 - Math.abs(n) * 2, n * 0.09, beard); seg(-9, -13, 9, -13, WOOD, 1, 3.4); });
  const grapes = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); [[-7, 0], [0, -1], [7, 0], [-4, 6], [4, 6], [0, 12]].forEach(([a, b]) => { ell(a, b, 4, 4); fill('#6a4a86'); ink('214,190,240', 1, 0.9); }); seg(0, -4, 2, -10, WOOD, 1, 1.4); });
  /** 山坡的近景：左低右高 */
  const slope = () => { shape([[L, 700], [L, 290], [-120, 276, 0, 262], [90, 246, 150, 204], [210, 160, 270, 146], [340, 126, 400, 74], [470, 20, 560, -60], [700, -160, R, -240], [R, 700]]); g.closePath(); fill('#1e2748'); ink(PALE, 1, 1.6); for (let n = 0; n < 12; n++) { const x = 60 + n * 50, y = 262 - n * 26; shape([[x, y + 10], [x + 14, y + 60, x - 6, y + 120]]); ink(PALE, 0.26, 0.9); } };
  const SY = (x) => (x < 150 ? lerp(262, 204, cl(x / 150) ** 1.6) : x < 270 ? lerp(204, 146, (x - 150) / 120) : lerp(146, 74, cl((x - 270) / 130) ** 1.2));
  const summit = (y = 214) => { shape([[L, 330], [L, y + 48], [-120, y + 18], [-20, y + 24], [60, y], [120, y + 8], [168, y - 10], [236, y - 12], [290, y + 6], [360, y - 2], [470, y + 26], [600, y + 16], [R, y + 50], [R, 330]]); g.closePath(); fill('#1e2748'); ink(PALE, 1, 1.6); for (let n = 0; n < 11; n++) { const x = -160 + n * 72; shape([[x, y + 24], [x + 12, y + 50, x - 4, y + 90]]); ink(PALE, 0.35, 0.9); } };
  const TENTS = [[-150, 206], [-60, 202], [36, 208], [126, 202], [216, 207], [306, 202], [396, 208], [486, 203], [576, 207]];

  return {
    cut({ s, now }) {
      // 一大块粗石头上，凿子一路敲，碎块掉下来，露出两块平平的新石版；地上还有先前摔碎的
      const k = cl((s - 1) / 6.2); sky(0.7); K.dawn(0.2); land(196, '#33293a'); glow(200, 130, 190, 0.3 + 0.2 * k, GOLD); slab(150, 146, 1.75, { blank: 1 }); slab(250, 146, 1.75, { blank: 1 }); const W = 6, H = 4, N = W * H, X = (c, r) => 100 + c * 34 + (RND[c * 7 + r + 60] - 0.5) * (c % W ? 17 : 24), Y = (c, r) => (r ? 74 : 66) + r * 36 + (RND[c * 7 + r + 110] - 0.5) * (r % H ? 17 : 22); for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const n = r * W + (r % 2 ? W - 1 - c : c), a = cl((k * (N + 3) - n) / 3), P = [[X(c, r), Y(c, r)], [X(c + 1, r), Y(c + 1, r)], [X(c + 1, r + 1), Y(c + 1, r + 1)], [X(c, r + 1), Y(c, r + 1)]], cx = 117 + c * 34, cy = 92 + r * 36, e = c < W / 2 ? -1 : 1; if (a > 0) { const f = a * a, fx = cx + e * a * (30 + RND[n + 160] * 60), fy = lerp(cy, 226 + RND[n + 190] * 38, f); at(fx, fy, e * a * 3, () => { g.scale(1 - a * 0.55, 1 - a * 0.55); path(P.map(([p, q]) => [p - cx, q - cy])); g.closePath(); fill('#565068'); ink(EDGE, 0.9, 1.2); }); } else { path(P); g.closePath(); fill(['#565068', '#524d65', '#5a546c'][n % 3]); ink('86,80,104', 1, 1.2); if (n % 3 === 0) seg(P[0][0] + 8, P[0][1] + 10, P[2][0] - 12, P[2][1] - 14, EDGE, 0.3, 1); if (r === 0) seg(...P[0], ...P[1], EDGE, 1, 1.5); if (c === 0) seg(...P[0], ...P[3], EDGE, 1, 1.5); if (c === W - 1) seg(...P[1], ...P[2], EDGE, 1, 1.5); if (r === H - 1) seg(...P[3], ...P[2], EDGE, 1, 1.5); } }
      shards(28, 246, 0.62, 1, -1, 200); shards(64, 252, 0.62, 1, 1, 260); const n = Math.min(N - 1, Math.floor(k * N)), r = Math.floor(n / W), c = r % 2 ? W - 1 - (n % W) : n % W, hit = Math.abs(Math.sin(s * 7)); if (k < 1) { const px = 117 + c * 34, py = 92 + r * 36; at(px, py, 0.7, () => { path([[0, 0], [-3, -8], [-3, -34], [3, -34], [3, -8]]); g.closePath(); fill('#c08a4c'); ink('255,226,170', 1, 1.2); at(0, -40 - hit * 16, 0, () => { shape([[-11, 5], [-14, -6, 0, -9], [14, -7, 12, 5], [0, 9, -11, 5]]); g.closePath(); fill('#8a849c'); ink(EDGE, 1, 1.3); seg(12, -1, 40, 4, WOOD, 1, 4); }); }); } moses(342, 214, 2.3);
    },
    alone({ s, now }) {
      // 人和羊群都从山上、山前退开；整座山空了，只剩摩西一个
      const k = ramp(s, 0.3, 6); sky(0.9); far(172, 0.6); sinai(200, 176, 240, 146, now, { warm: 0.3 }); glow(200, 40, 110, 0.5 * k, CORE); earth(176, '#2c2638', SAND, 0.6); for (let n = 0; n < 44; n++) { const e = n % 2 ? 1 : -1, x0 = 200 + e * (16 + RND[n] * 150), y0 = 112 + Math.abs(x0 - 200) * 0.36 + RND[n + 50] * 60, x1 = 200 + e * (196 + RND[n + 90] * 210), y1 = 206 + RND[n + 130] * 50, a = ramp(k * 1.4 - RND[n + 170] * 0.4, 0, 1); light(lerp(x0, x1, a), lerp(y0, y1, a), 3.8, LAMP, 0.95); } for (const [x, y, e] of [[110, 226, -1], [146, 238, -1], [74, 240, -1], [282, 226, 1], [250, 238, 1], [318, 242, 1]]) at(x + e * 190 * k, y, 0, () => { g.scale(e, 1); sheep(0, 0, 0.9, k < 0.99 ? s * 6 + x : 0); }); moses(200, 226, 2.1);
    },
    climb({ s, now }) {
      // 天刚亮，摩西抱着两块还没有字的石版，往山上走
      const k = cl(s / 7); sky(0.4); K.dawn(0.85); far(236, 0.9); sun(38, lerp(236, 196, k), 15, now); earth(240, '#4a3a3c', SAND, 0.6); for (const [x, y] of [[-190, 252], [-120, 250], [-40, 254]]) longTent(x, y, 0.5, 0.2); cloud(396, 24, 110, 40, now, 0.75, 0.95, 34, 90); slope(); const x = lerp(60, 306, k), y = SY(x) + 20; prints((t) => { const q = lerp(30, x - 14, t); return [q, SY(q) + 32]; }, 1, GOLD, 1.3, 0.05); slab(x - 22, y - 12, 0.62, { blank: 1, tilt: -0.14, warm: 1 }); slab(x - 6, y - 8, 0.62, { blank: 1, tilt: 0.06, warm: 1 }); moses(x + 13, y, 2.1);
    },
    descend({ s, now }) {
      // 云从上面降下来，一直降到山顶，把摩西和石版也罩在里面
      const k = ramp(s, 0.2, 6); sky(0.8); glow(200, lerp(-20, 150, k), 240, 0.65, CORE); summit(); slab(150, 184, 0.9, { blank: 1, tilt: -0.12 }); slab(166, 188, 0.9, { blank: 1, tilt: 0.05 }); moses(206, 194, 2.4); const y = lerp(-40, 138, k); for (const [e, w, sd] of [[-1, 120, 40], [1, 120, 200]]) cloud(200 + e * 110, y - 6, w, 44, now, 0.5, 0.95, 32, sd); cloud(200, y - 26, 130, 40, now, 0.85, 0.95, 34, 90); if (k > 0.5) { const a = (k - 0.5) * 2; cloud(120, 206, 90, 24, now, 0.6, 0.5 * a, 24, 300); cloud(296, 208, 90, 24, now, 0.6, 0.5 * a, 24, 350); glow(206, 190, 90, 0.6 * a, CORE); }
    },
    name({ s, now }) {
      // 光从山顶一层层铺下来，铺到营地，帐棚和人一个个暖起来
      const k = cl(s / 6.4); sky(0.9); far(172, 0.6); glow(200, 60, 90 + 260 * k, 0.75, CORE); sinai(200, 176, 260, 132, now, { cloud: 0.9, warm: k }); glow(200, 46, 60, 0.9, CORE); earth(176, '#2f2736', SAND, 0.6); for (let n = 0; n < 130; n++) { const t = Math.PI * (0.08 + RND[n] * 0.84), q = (now * 0.09 + RND[n + 140]) % 1, r = 40 + q * 300 * k; ell(200 + Math.cos(t) * r * 1.25, 46 + Math.sin(t) * r * 0.75, 1.9, 1.9); fill(`rgba(255,234,180,${Math.sin(Math.PI * q) * 0.95})`); } const reach = (x) => ramp(k * 1.5 - 0.55 - Math.abs(x - 200) / 700, 0, 0.22); for (const [x, y] of TENTS) { glow(x, y + 6, 60, 0.45 * reach(x), GOLD); longTent(x, y, 0.74, 0.1 + 0.9 * reach(x)); } for (let m = 0; m < 80; m++) { const x = -190 + ((m * 61.8) % 780), y = 224 + RND[m + 460] * 42; light(x, y, 4.2, reach(x) > 0.5 + RND[m] * 0.4 ? WARM : LAMP, 0.65 + 0.35 * reach(x)); }
    },
    gens({ s, now }) {
      // 一代人一排，一排排排到天边。金光一直铺到最远那一排；红的只到第三、四排
      const k = cl(s / 5.2) * 17, m = ramp(s, 4.6, 7); sky(1); far(118, 0.7); earth(120, '#1f2036', SAND, 0.4); glow(200, 118, 220, 0.5 * cl((k - 12) / 5), CORE); for (let r = 16; r >= 0; r--) { const z = 0.86 ** r, y = 122 + 142 * z, lit = cl(k - r); if (r < 4) { const a = m * (1 - r * 0.24); C2(84 + r * 14, y, 60 * z, a); } for (let c = -12; c <= 12; c++) { const n = r * 25 + c + 12, x = 200 + (c * 38 + (RND[n] - 0.5) * 32) * z * 1.05, bad = r < 4 && c >= -4 && c <= -2 && m > 0.2 + r * 0.16; light(x, y + (RND[n + 440] - 0.5) * 17 * z, Math.max(1.1, 6.2 * z), bad ? RED : lit > 0.5 ? WARM : LAMP, 0.55 + 0.45 * lit); } }
    },
    bow({ s, now }) {
      // 摩西的光一下子伏到地上，杖放倒在旁边；云就停在他上头
      const k = ramp(s, 0.8, 2.6), b = ramp(s, 3.4, 6); sky(0.7); glow(200, 80, 250, 0.7, CORE); cloud(90, 62, 120, 44, now, 0.6, 1, 32, 40); cloud(310, 62, 120, 44, now, 0.6, 1, 32, 200); cloud(200, 50, 130, 48, now, 0.95, 1, 36, 90); summit(206); slab(306, 184, 0.95, { blank: 1, tilt: -0.1 }); slab(326, 190, 0.95, { blank: 1, tilt: 0.08 }); const y = lerp(176, 234, k); at(lerp(212, 268, k), lerp(182, 244, k), lerp(0, 1.5, k), () => { woodStaff(K, 17, -64, 4); }); glow(200, y, 60, 0.5, GOLD); light(200, y, 11, GOLD, 1); words(200, 226, 200, 104, now, GOLD, b, 16, 34);
    },
    bond({ s, now }) {
      // 一道金光从山上下来，绕着整个营地走一圈，合上；远处山坡上别的民族都看着
      const k = cl(s / 6.4); sky(1); far(150, 0.7); sinai(200, 152, 150, 116, now, { cloud: 0.9, warm: 0.8 }); glow(200, 44, 110, 0.85, CORE); earth(152, '#26223a', SAND, 0.5); for (const [cx, cy] of [[-120, 160], [-30, 158], [24, 164], [372, 163], [440, 158], [530, 162]]) for (let n = 0; n < 9; n++) light(cx + (RND[n + Math.abs(cx)] - 0.5) * 50, cy + (RND[n + 40] - 0.5) * 9, 2.4, LOCAL, 0.9); const P = (t) => { if (t < 0.26) { const u = t / 0.26; return [200 + Math.sin(u * 5) * 14 * (1 - u), lerp(50, 176, u)]; } const a = -Math.PI / 2 + ((t - 0.26) / 0.74) * TAU; return [200 + Math.cos(a) * 172, 220 + Math.sin(a) * 44]; }; const T = [[110, 208], [200, 200], [290, 208], [92, 234], [176, 238], [256, 236], [330, 230]]; for (const [x, y] of T) longTent(x, y, 0.66, 0.5 + 0.4 * k); for (let n = 0; n < 46; n++) { const q = Math.sqrt(RND[n + 600]) * 0.86, t = RND[n + 660] * TAU; folk(200 + Math.cos(t) * 150 * q, 224 + Math.sin(t) * 34 * q, 1, 3.4); } const pts = []; for (let t = 0; t <= k; t += 0.008) pts.push(P(t)); if (pts.length > 1) { path(pts); ink(GOLD, 0.13, 20); path(pts); ink(GOLD, 0.2, 10); for (let n = 0; n < 420 * k; n++) { const [px, py] = P(n / 420), w = 1 + 0.4 * Math.sin(now * 2 + n); ell(px + (RND[n + 700] - 0.5) * 13, py + (RND[n + 640] - 0.5) * 9, 1.7 * w, 1.5 * w); fill(`rgba(${n % 3 ? '255,226,150' : '255,250,228'},0.95)`); } const [x, y] = pts.at(-1); glow(x, y, 40, 0.9, CORE); }
    },
    snare({ s, now }) {
      // 路上平放着一个绳套，连着一根压弯的小树；人走近那地的城，一脚踏进去，绳套就收紧
      const k = ramp(s, 0, 4.6), t = ramp(s, 4.8, 5.6); sky(0.8); K.dawn(0.25); land(130, '#33293a'); for (const [x, y, w, h] of [[250, 142, 40, 28], [286, 146, 46, 38], [328, 142, 36, 26], [360, 147, 48, 34], [410, 143, 40, 28], [452, 146, 44, 36]]) house(x, y, w, h, 0.4, '#4a3a42'); for (let n = 0; n < 12; n++) light(256 + n * 19, 156 + RND[n] * 9, 3.6, LOCAL, 1); const Q = (u) => [lerp(-430, 330, u), lerp(276, 160, u ** 2.2)]; const E = (e) => Array.from({ length: 19 }, (_, n) => { const u = n / 18, [x, y] = Q(u); return [x, y + e * lerp(26, 5, u)]; }); path([...E(-1), ...E(1).reverse()]); g.closePath(); fill('#5a4a48'); ink(SAND, 0.6, 1.1);
      const cx = 196, cy = 218, rx = lerp(44, 17, t), ry = lerp(13, 7, t), tx = lerp(262, 300, t), ty = lerp(168, 104, t); shape([[330, 256], [336, 176, lerp(330, 326, t), lerp(150, 120, t)], [lerp(306, 316, t), lerp(132, 86, t), tx, ty]]); ink('70,50,40', 1, 11); shape([[330, 256], [336, 176, lerp(330, 326, t), lerp(150, 120, t)], [lerp(306, 316, t), lerp(132, 86, t), tx, ty]]); ink(WOOD, 1, 6.4); for (const [e, y] of [[-1, 214], [1, 196], [-1, 178]]) { seg(333, y, 333 + e * 18, y - 14, WOOD, 1, 2.4); for (const v of [0.5, 0.8, 1.05]) { ell(333 + e * 18 * v, y - 14 * v - 3, 6, 2.8, e * -0.5); fill('#3f7a58'); ink('150,210,160', 1, 0.8); } } for (const [e, f] of [[-8, 5], [4, 8], [10, 2], [-12, -2]]) { seg(tx, ty, tx + e, ty + f, WOOD, 1, 1.6); ell(tx + e * 1.2, ty + f * 1.2, 5, 2.4, f * 0.2); fill('#3f7a58'); ink('150,210,160', 1, 0.8); } seg(tx, ty, cx + rx, cy, STRAW, 1, 2.6); for (const [c, w] of [['90,62,30', 5.4], [STRAW, 3]]) { ell(cx, cy, rx, ry); ink(c, 1, w); } for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU; seg(cx + Math.cos(a) * rx - 1.4, cy + Math.sin(a) * ry - 1.4, cx + Math.cos(a) * rx + 1.4, cy + Math.sin(a) * ry + 1.4, '90,62,30', 1, 0.9); } for (const x of [150, 236]) shrub(x, 240, 1.2);
      for (let n = 0; n < 9; n++) { const d = n * 25, x = lerp(-30, 196, k) - d - (n ? 26 + RND[n] * 8 : 0), y = 218 + (196 - x) * 0.13 + (n ? (RND[n + 9] - 0.5) * 18 : 0); light(x, y - (n ? 0 : 3), 7, LAMP, 1); } if (t > 0.5) K.rage(196, 215, 0.8);
    },
    tear({ s, now }) {
      // 坛一块块塌下来，立着的石柱断成两截，木柱被砍倒
      const a = ramp(s, 0.3, 2.8), b = ramp(s, 2.6, 4.4), c = ramp(s, 4.4, 6.6); sky(0.7); K.dawn(0.3); land(156, '#33293a'); for (let n = 0; n < 16; n++) { const x = 20 + (n % 5) * 23 + RND[n] * 10; if (n < 15 * a) at(x, 232 + RND[n + 20] * 22, RND[n + 40] * 3, () => { shape([[-11, 6], [-12, -6, 0, -8], [12, -6, 11, 6], [0, 9, -11, 6]]); g.closePath(); fill('#4c4860'); ink(PALE, 1, 1.1); }); } if (a < 1) altar(66, 230, 0.95, 1 - a); const half = (y0, y1) => { path([[-17, y0], [-17, (y0 + y1) / 2], [-16, y1], [y1 < -80 ? -12 : 2, y1 - (y1 < -80 ? 5 : -5)], [16, y1 + (y1 < -80 ? 2 : -4)], [17, (y0 + y1) / 2], [17, y0]]); g.closePath(); fill('#6a6480'); ink(EDGE, 1, 1.5); seg(-7, y0 - 6, -5, y1 + 10, EDGE, 0.35, 1); seg(6, y0 - 10, 8, y1 + 14, EDGE, 0.3, 1); }; at(172, 232, 0, () => half(0, -52)); at(lerp(172, 218, b), lerp(154, 240, b ** 2), b * 1.5, () => { g.translate(0, 78); half(-52, -104); }); if (b > 0.5) for (let n = 0; n < 12; n++) { ell(150 + RND[n + 60] * 90, 236 + RND[n + 80] * 14, 2.6, 1.8); fill(`rgba(${EDGE},${b})`); }
      const pole = (y0, y1) => { quad([[-8, y0], [-7, y1], [6, y1 - 2], [8, y0]], '#6a4a30', WOOD, 1, 1.5); for (let y = y0 - 10; y > y1 + 6; y -= 11) { shape([[-7, y], [0, y + 4, 7, y]]); ink(STRAW, 0.8, 1.2); } }; at(284, 232, 0, () => pole(0, -16)); at(284, 214, c * c * 1.66, () => { pole(0, -112); for (const [e, y, l] of [[-1, -70, 16], [1, -86, 15], [-1, -100, 12]]) seg(e * 6, y, e * (6 + l), y - 9, WOOD, 1, 4); }); if (c > 0 && c < 1) for (let n = 0; n < 10; n++) { const t = cl(c * 2 - n * 0.06); ell(284 + (RND[n + 100] - 0.5) * 60 * t, 216 - Math.sin(t * Math.PI) * 24, 2.2, 1.4); fill(`rgba(${WOOD},${1 - t})`); } for (let n = 0; n < 9; n++) { const j = Math.floor(n / 3), X = [66, 172, 292][j]; light(X + (n % 3 - 1) * 28, 262 + (n % 2) * 8, 6, LAMP, 1); }
    },
    invite({ s, now }) {
      // 右边山坡上是别的神的坛，那地的人摆开祭肉招呼；左边的光一个接一个走过去，颜色也变了
      const k = cl(s / 6.8); sky(1); far(146, 0.7); sinai(-20, 150, 130, 100, now, { cloud: 1, fire: 0.45 }); earth(150, '#26223a', SAND, 0.5); shape([[196, 226], [250, 168, 330, 166], [440, 160, 560, 178], [700, 190, R, 230]]); g.closePath(); fill('#3a2c38'); ink(SAND, 0.9, 1.3); for (const [x, y] of [[-110, 196], [-30, 200], [50, 196]]) longTent(x, y, 0.72, 0.6); glow(326, 130, 120, 0.55, RED); altar(318, 180, 0.72, 1); for (let n = 0; n < 4; n++) tongue(304 + n * 9, 140, 26, 9, now * 3 + n * 2, 1); for (let n = 0; n < 9; n++) { const t = (now * 0.1 + n / 9) % 1, r = 6 + t * 14; ell(320 + Math.sin(t * 5 + n) * 7 * t, 118 - t * 100, r, r * 0.8); fill(`rgba(186,150,150,${0.3 * Math.sin(Math.PI * t)})`); } quad([[372, 182], [371, 110], [381, 108], [384, 182]], '#6a4a30', WOOD, 1, 1.4); for (const [e, y] of [[-1, 134], [1, 124]]) seg(377, y, 377 + e * 15, y - 8, WOOD, 1, 3.6); shape([[232, 214], [262, 204, 306, 206], [330, 210, 322, 222], [280, 230, 240, 224], [228, 220, 232, 214]]); g.closePath(); fill('#5c342e'); ink(STRAW, 1, 1.2); for (const x of [256, 292]) { bowl(x, 210, 0.3, 0); ell(x, 209, 13, 5); fill('#a4553a'); ink(STRAW, 1, 1); } for (let n = 0; n < 11; n++) light(236 + n * 13 + RND[n] * 6, 192 + RND[n + 20] * 8, 4.6, LOCAL, 1); words(258, 196, 90, 220, now, LOCAL, 0.9 * (1 - ramp(s, 5, 7)), 14, 20); for (let n = 0; n < 40; n++) { const go = n < 26, a = go ? ramp(k * 1.5 - (n / 26) * 0.6, 0, 0.9) : 0, x0 = -60 + RND[n + 100] * 190, y0 = 222 + RND[n + 160] * 40, x1 = 222 + RND[n + 200] * 130, y1 = 234 + RND[n + 240] * 22; light(lerp(x0, x1, a), lerp(y0, y1, a), 4.6, a > 0.75 ? LOCAL : LAMP, 1); }
    },
    bread({ s, now }) {
      // 火上架着一块圆陶板，烤薄饼；烤好的一张张摆开，七天七张。旁边是刚抽穗的大麦
      const k = s / 0.92; sky(1); land(140, '#2c2638'); moon(316, 50, 1, 0); for (let n = 0; n < 40; n++) { const x = n < 20 ? L + n * 26 + RND[n] * 12 : 360 + (n - 20) * 22 + RND[n] * 12; if (x > 20 && x < 360) continue; ear(x, 206 + RND[n + 50] * 16, 58 + RND[n + 90] * 16, 0.12 + Math.sin(now + n) * 0.02, 1); } fire(110, 236, 1.5, now); for (const e of [-42, 42]) rock(110 + e, 240, 26, 34, '#3a3850'); ell(110, 204, 58, 13); fill('#3a2826'); ink(MUD, 1, 1.8); if (k < 7) { const u = k % 1; if (u < 0.75) loaf(110, 201, 1.15, Math.floor(k)); } for (let n = 0; n < 7; n++) { const a = ramp(k, n + 0.75, n + 1.05); if (a <= 0) continue; const x1 = 216 + (n % 4) * 47 + (n > 3 ? 22 : 0), y1 = n > 3 ? 246 : 216; loaf(lerp(110, x1, a), lerp(201, y1, a) - Math.sin(a * Math.PI) * 14, lerp(1.15, 0.92, a), n); } for (const [x, y] of [[40, 214], [42, 250], [178, 262]]) light(x, y, 7, LAMP, 1);
    },
    first({ s, now }) {
      // 头生的牛羊牵到坛前；一只羊羔换下了小驴，小驴自己走开了
      const k = ramp(s, 0.6, 6.8); sky(0.7); K.dawn(0.35); land(150, '#3a303a'); glow(318, 150, 150, 0.55, GOLD); altar(322, 212, 0.95, 1); for (let n = 0; n < 5; n++) tongue(300 + n * 11, 158, 30 - Math.abs(n - 2) * 5, 11, now * 3 + n * 2, 1); ox(lerp(120, 178, k), 182, 0.56, k < 0.99 ? s * 4 : 0); at(0, 0, 0, () => { donkey(lerp(236, 70, k), 226, 0.92, k > 0.02 && k < 0.99 ? s * 5 : 0, 0, k > 0.02 ? -1 : 1); }); sheep(lerp(30, 258, k), 258, 1.1, k < 0.99 ? s * 6 : 0); light(lerp(2, 224, k), 262, 7, LAMP, 1);
    },
    rest({ s, now }) {
      // 六天里牛一趟趟犁地，太阳一个个走过去；第七天太阳停在当空，犁放下了，牛低头歇着
      const d = Math.min(6, s / 0.85), r = ramp(s, 5.1, 6.6); sky(0.2); K.dawn(0.9); far(136, 1); earth(138, '#4a3836', SAND, 0.6); const A = (n) => { const t = Math.PI * (1 - (n + 0.6) / 7.2); return [188 + Math.cos(t) * 162, 122 - Math.sin(t) * 82]; }; for (let n = 0; n < Math.floor(d); n++) { const [x, y] = A(n); ell(x, y, 9, 9); fill('rgba(236,178,104,0.6)'); ink('255,226,170', 0.7, 1.1); } if (d < 6) sun(...A(d), 13, now); else { const [x, y] = A(6); sun(x, y, 13 + 8 * r, now); glow(x, y, 120, 0.6 * r, CORE); } for (let n = 0; n < 7; n++) { const y = 156 + n * 9 + n * n * 1.3, w = cl(d - n * 0.8); seg(L, y, lerp(L, R, w), y, '120,78,58', 1, 3 + n * 0.5); seg(L, y - 2, lerp(L, R, w), y - 2, SAND, 0.5, 0.9); } const u = (d % 2) / 2, x = d < 6 ? lerp(60, 300, u) : 236; at(d < 6 ? x : 128, 236, 0, () => { shape([[-70, -34], [-60, -8, -40, 2]]); ink(WOOD, 1, 4.6); path([[-52, -6], [-30, 6], [-52, 5]]); g.closePath(); fill('#c08a4c'); ink(STRAW, 1, 1.2); seg(-50, -4, d < 6 ? 30 : 24, d < 6 ? -30 : 2, WOOD, 1, 3.6); }); ox(d < 6 ? x + 20 : lerp(260, 276, r), 236, 0.95, d < 6 ? s * 5 : 0); light(d < 6 ? x - 74 : lerp(180, 196, r), d < 6 ? 206 : lerp(212, 250, r), 7.4, LAMP, 1); if (r > 0) { for (let n = 0; n < 9; n++) shrub(296 + n * 6, 252, 0.9 * r); pot(170, 262, 24 * r + 0.1); light(214, 254, 6, LAMP, r); }
    },
    feasts({ s, now }) {
      // 三条路，三个时节：大麦与薄饼、麦捆、葡萄和筐里的收成；人从三面走到会幕前
      const k = ramp(s, 0, 6.8); sky(0.9); land(128, '#33293a'); glow(200, 110, 170, 0.6, CORE); meet(200, 158, 0.82, { lit: 0.9 }); pillar(200, 116, 130, 12, now, 0.9); const Ps = [(t) => [lerp(-60, 142, t), lerp(224, 172, t)], (t) => [200, lerp(300, 178, t)], (t) => [lerp(460, 258, t), lerp(224, 172, t)]]; Ps.forEach((P, j) => { const E = (e) => Array.from({ length: 9 }, (_, n) => { const t = n / 8, [x, y] = P(t), w = lerp(20, 7, t); return j === 1 ? [x + e * w, y] : [x, y + e * w * 0.6]; }); path([...E(-1), ...E(1).reverse()]); g.closePath(); fill('rgba(176,132,72,0.5)'); ink(GOLD, 0.6, 1); for (let n = 0; n < 15; n++) { const t = cl(k * 1.15 - n * 0.055 + 0.05), [x, y] = P(t); light(x + (RND[n + j * 20] - 0.5) * (j === 1 ? 26 : 10), y + (RND[n + j * 20 + 60] - 0.5) * 12, 4.6, LAMP, 1); } }); sheaf(60, 256, 1, 1); loaf(100, 252, 0.7, 1); loaf(106, 246, 0.7, 2); sheaf(160, 268, 0.9); sheaf(238, 268, 0.9); basket(306, 256, 1.5, '#7a4a30'); grapes(296, 236, 0.9); grapes(314, 238, 0.9); grapes(338, 246, 1); pot(362, 258, 32);
    },
    kid({ s, now }) {
      // 小羊羔离开锅那边，走回母山羊身边；火没有点，奶还在盆里。右边一筐是地里最先熟的
      const k = ramp(s, 0.6, 6); sky(0.7); K.dawn(0.4); land(150, '#3f343a'); for (const e of [-26, 26]) rock(70 + e, 244, 24, 24, '#3a3850'); for (let n = 0; n < 5; n++) seg(48 + n * 9, 246 + (n % 2) * 4, 62 + n * 9, 240, '110,82,60', 1, 4); bowl(70, 206, 0.8, 0); ell(70, 207, 34, 7.6); fill('#ece6d6'); ink('255,255,250', 1, 1.2); glow(222, 200, 110, 0.3 * k, GOLD); goat(268, 246, 2.3, -1, now, 0); goat(lerp(112, 172, k), 252, 1.12, 1, now, k < 0.98 ? 1 : 0); basket(356, 250, 1.7, '#7a4a30'); for (let n = -2; n <= 2; n++) ear(356 + n * 6, 232, 30, n * 0.12, 0); grapes(348, 224, 0.9); light(386, 240, 7, LAMP, 1);
    },
    forty({ s, now }) {
      // 太阳和月亮一趟趟从头上过去；摩西一直在云里，两块石版上的字一行行刻满
      const k = cl(s / 7.4), f = (k * 9) % 1, up = Math.sin(Math.PI * cl(f / 0.55)), day = f < 0.55; sky(1 - 0.7 * (day ? up : 0)); K.dawn(day && k < 1 ? up * 0.75 : 0); if (k < 1) { if (day) sun(lerp(-20, 420, f / 0.55), 96 - up * 76, 12, now); else moon(lerp(20, 380, (f - 0.55) / 0.45), 76 - Math.sin(((f - 0.55) / 0.45) * Math.PI) * 50, 1, 0); } else moon(200, 26, 1, 0); glow(200, 150, 220, 0.45 + 0.25 * k, CORE); summit(236); for (const e of [-1, 1]) cloud(200 + e * 214, 190, 110, 44, now, 0.5, 0.95, 32, e > 0 ? 200 : 40); slab(118, 150, 1.9, { lit: cl(k * 1.6), tilt: -0.05 }); slab(282, 150, 1.9, { lit: cl(k * 1.8 - 0.8), tilt: 0.05, face: 1 }); face(196, 216, 2.4, 0.3 * k, now); for (const e of [-1, 1]) cloud(200 + e * 130, 258, 120, 24, now, 0.45, 0.85, 28, e > 0 ? 300 : 350);
    },
    shine({ s, now }) {
      // 摩西抱着写满了的石版下山，一步比一步亮，自己不知道
      const k = cl(s / 6.8); sky(0.8); far(236, 0.7); earth(240, '#2c2638', SAND, 0.6); for (const [x, y] of [[-190, 254], [-110, 250], [-30, 254]]) longTent(x, y, 0.55, 0.7); cloud(400, 20, 110, 40, now, 0.6, 0.95, 34, 90); slope(); const x = lerp(318, 116, k), y = SY(x) + 20; prints((t) => { const q = lerp(350, x + 14, t); return [q, SY(q) + 32]; }, 1, GOLD, 1.3, 0.05); slab(x - 26, y - 14, 0.66, { tilt: -0.14, warm: 1 }); slab(x - 9, y - 10, 0.66, { tilt: 0.06, warm: 1 }); face(x + 14, y, 2.1, k, now);
    },
    fear({ s, now }) {
      // 摩西站在那里发亮；亚伦和众人本来迎上来，一看见就往后退，中间空出一大片
      const a = ramp(s, 0, 1.4), k = ramp(s, 1.7, 4.6); sky(0.8); land(150, '#2f2736'); sinai(20, 150, 150, 104, now, { cloud: 1, fire: 0.2 }); for (const [x, y] of [[300, 172], [390, 168], [480, 173], [570, 169]]) longTent(x, y, 0.72, 0.4); const dx = -26 * a + 116 * k, tr = Math.sin(now * 18) * k * 1.2; for (let n = 0; n < 64; n++) { const q = RND[n + 100], x = 176 + RND[n] * 190 + dx * (1.15 - q * 0.3), y = 190 + q * 72; light(x + (n % 2 ? tr : -tr), y, 4.6, LAMP, 1 - 0.3 * k); } one(156 + dx * 1.05 + tr, 226, AARON, 9, 1, now); slab(52, 214, 0.7, { tilt: -0.12, warm: 1 }); slab(70, 218, 0.7, { tilt: 0.07, warm: 1 }); face(96, 220, 2.5, 1, now);
    },
    near({ s, now }) {
      // 摩西叫他们：先是亚伦和首领回来，然后所有人都围上来听
      const a = ramp(s, 0.8, 3), k = ramp(s, 2.6, 6.6); sky(0.8); land(150, '#2f2736'); sinai(20, 150, 150, 104, now, { cloud: 1, fire: 0.2 }); for (const [x, y] of [[300, 172], [390, 168], [480, 173], [570, 169], [-140, 172]]) longTent(x, y, 0.72, 0.6); const mx = lerp(96, 200, ramp(s, 0, 2)); for (let n = 0; n < 90; n++) { const t = Math.PI * (RND[n + 300] * 1.3 - 0.15), q = 1 + RND[n + 400] * 0.9, x1 = 200 + Math.cos(t) * 104 * q, y1 = 216 + Math.sin(t) * 30 * q, b = ramp(k * 1.4 - RND[n + 500] * 0.4, 0, 1); light(lerp(320 + RND[n] * 190, x1, b), lerp(190 + RND[n + 100] * 72, y1, b), 4.4, LAMP, 1); } for (let n = 0; n < 6; n++) { const t = Math.PI * (0.1 + n * 0.16); elder(lerp(330 + n * 12, 200 + Math.cos(t) * 74, a), lerp(200 + n * 10, 214 + Math.sin(t) * 24, a), 1, 5.4); } one(lerp(300, 158, a), 222, AARON, 9, 1, now); words(mx, 194, mx - 110, 228, now, GOLD, ramp(s, 3.4, 4.6), 12, 30); words(mx, 194, mx + 120, 232, now + 2, GOLD, ramp(s, 3.4, 4.6), 12, 30); face(mx, 200, 2.4, 0.6, now);
    },
    veil({ s, now }) {
      // 近景：他的光亮得耀眼；一块薄布从上面垂下来，挡在光前面，光从布里透出来
      const k = ramp(s, 1.8, 5.6); sky(0.8); land(222, '#2f2736'); glow(196, 140, 280, 0.8 - 0.4 * k, CORE); for (let n = 0; n < 44; n++) { const t = (n / 44) * TAU + RND[n] * 0.2, q = (now * 0.13 + RND[n + 40]) % 1, r = 46 + q * 110; ell(196 + Math.cos(t) * r, 144 + Math.sin(t) * r * 0.86, 2.4, 2.4); fill(`rgba(255,240,196,${(0.9 - 0.65 * k) * Math.sin(Math.PI * q)})`); } staff(262, 190, 5); light(196, 144, 32, GOLD, 1); glow(196, 144, 60, 0.95, '255,252,236'); veil(196, lerp(-250, 66, k), 3.5, now, 1, 0.62); glow(196, 150, 60, 0.55 * k, '255,246,214'); for (let n = 0; n < 24; n++) folk(-170 + n * 32 + RND[n] * 12, 254 + RND[n + 20] * 14, 0.9, 5);
    },
    inout({ s, now }) {
      // 摩西蒙着帕子走到会幕；到了门口把帕子揭下来，搭在门边的绳上，光亮亮地进到里面
      const k = ramp(s, 0, 3), u = ramp(s, 3, 4.6), i = ramp(s, 4.6, 6.6); sky(0.9); land(166, '#2a2436'); for (const [x, y] of [[-170, 184], [-110, 180], [-40, 185]]) longTent(x, y, 0.55, 0.6); for (let n = 0; n < 26; n++) folk(-150 + RND[n] * 190, 222 + RND[n + 40] * 38, 0.9, 4); meet(256, 238, 1.85, { lit: 0.35 + 0.65 * i }); pillar(312, 246, 270, 22, now, 0.7 + 0.2 * i); const x = lerp(lerp(50, 196, k), 256, i), y = lerp(236, 220, i), b = Math.max(0.12, u); face(x, y, lerp(2.1, 1.7, i), b, now, i < 0.6 ? 1 : 0); const vx = lerp(x - 1, 178, u), vy = lerp(y - 20, 178, u); veil(vx, vy - Math.sin(u * Math.PI) * 26, 0.92, now, 1, lerp(0.75, 0.95, u));
    },
  };
  /** 一片压在几排人身上的暗红 */
  function C2(x, y, w, a) { if (a > 0.01) M.haze(x + 24, y, w * 1.1, w * 0.36, 1.1 * a, '150,40,40'); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
