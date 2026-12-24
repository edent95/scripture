// 《申命记》第 9 章故事版的画面：亚衲人的城、硬着脖子的牛、山上四十天、金牛犊、摔碎的石版、又是四十天、替百姓求情。
// 摩西 金加一根杖，亚伦 橙，以色列人 蓝白，亚衲人 高处大的暗红，埃及人 红。上帝没有样子，只有云、火和光；「用手指写」只画一道光在石版上走。
// 金牛犊、石座、金环、碎石版从 exodus-32.js 来（经过 deuteronomy-1.js 的 moab(K)），和《出埃及记》同一头、同一座山。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, MUD, SAND, STRAW, WOOD, moab } from './deuteronomy-1.js';
import { lawProps } from './exodus-20.js';

const RND = (() => { const r = seeded(5909); return Array.from({ length: 1200 }, () => r()); })();
const RED = '226,92,84', WARM = '255,226,158';

export const BEATS = [
  { at: '河那边的人又高又大', set: 'giants', dur: 7.5, p: {} },
  { at: '在你前面过去', set: 'fire', dur: 7.5, p: {} },
  { at: '可是你心里不要说', set: 'merit', dur: 8, p: {} },
  { at: '你是脖子硬的百姓', set: 'neck', dur: 7.5, p: {} },
  { at: '一路都在违抗上帝', set: 'way', dur: 7.5, p: {} },
  { at: '那时我上山去', set: 'forty', dur: 8, p: {} },
  { at: '上帝把两块石版交给我', set: 'finger', dur: 7.5, p: {} },
  { at: '上帝对我说，赶快下去', set: 'calf', dur: 7.5, p: {} },
  { at: '你不要拦我', set: 'wrath', dur: 7.5, p: {} },
  { at: '我转身下山', set: 'down', dur: 7, p: {} },
  { at: '我一看，你们果然铸了', set: 'smash', dur: 7.5, p: {} },
  { at: '我又俯伏在上帝面前', set: 'low', dur: 8, p: {} },
  { at: '上帝对我哥哥亚伦也非常生气', set: 'aaron', dur: 7.5, p: {} },
  { at: '那头牛犊，我用火烧了', set: 'dust', dur: 8.5, p: {} },
  { at: '在他备拉，在玛撒', set: 'places', dur: 8.5, p: {} },
  { at: '那四十天里，我祈求说', set: 'pray', dur: 8, p: {} },
  { at: '免得埃及人说', set: 'yours', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, moon, path, seg, sky } = K;
  const M = moab(K), S = lawProps(K), { J, X, curve, earth, fade, glow, haze, longTent, mass, moses, one, prints, quad, shape, sinai, slab } = M;
  /** 一堆火，n 条火舌，宽 w、高 h */
  const blaze = (x, y, w, h, n, now, a = 1) => { if (a <= 0.01) return; glow(x, y - h * 0.4, w * 1.4, 0.6 * a, '255,140,60'); for (let m = 0; m < n; m++) { const e = ((m + 0.5) / n) * 2 - 1; S.tongue(x + e * w / 2, y, h * (1 - 0.5 * Math.abs(e)) * a, (w / n) * 1.25, now * 3 + m * 2, a); } };
  /** 一条细烟 */
  const reek = (x, y, now, a = 1, h = 110, c = '150,140,166') => { for (let n = 0; n < 14; n++) { const t = (now * 0.1 + n / 14) % 1, r = 4 + t * 13; ell(x + Math.sin(t * 6 + n) * 8 * t, y - t * h, r, r * 0.8); fill(`rgba(${c},${0.3 * a * Math.sin(Math.PI * t)})`); } };

  return {
    giants({ s, now }) {
      // 墙越看越高，墙头站着几点又大又红的光。墙下一小群蓝白的，缩在一起
      const k = ramp(s, 0.1, 5); J.day(0.25); X.far(200, 0.4); earth(210, '#352d36', SAND, 0.6); const h = lerp(90, 178, k); X.box(60, 210 - h, 900, h, '#43364a', MUD, 1, 1.8); for (let r = 0; r < h / 13 - 1; r++) for (let q = 62 + (r % 2) * 15; q < R; q += 30) { const i = (r * 41 + Math.round(q)) % 1000; if (RND[i] < 0.6) { seg(q, 197 - r * 13, q + 26, 197 - r * 13, MUD, 0.4, 0.9); if (RND[i + 1] < 0.6) seg(q, 197 - r * 13, q, 210 - r * 13, MUD, 0.35, 0.9); } } for (const x of [150, 300, 470, 640]) { X.box(x - 30, 196 - h, 60, h + 14, '#4c3e52', MUD, 1, 1.7); } for (const x of [104, 226, 386, 556]) { J.chief(x, 196 - h, 13, now); J.spear(x + 22, 212 - h, 46, 1, 0.04); } X.box(210, 146, 34, 64, '#0b0c1a', MUD, 1, 1.6); mass(lerp(-14, 4, k), 236, lerp(60, 34, k), 9, 22, { r: 4.2, seed: 4, now }); moses(28, 226, 1.7);
    },
    fire({ s, now }) {
      // 一道火走在最前面，从河上过去，那边的城墙在火光里矮下去；百姓跟在火后面
      const k = ramp(s, 0.2, 6.8); J.day(0.25); J.ridge(120, 44, { seed: 1.2 }); J.ground(122, '#2c3541', 0.4); J.tell(330, 150, lerp(0.8, 0.42, k), now, { lit: 0.6 * (1 - k) }); J.tell(70, 146, lerp(0.6, 0.34, k), now, { lit: 0.6 * (1 - k) }); X.nile(162, 186, now); earth(188, '#352c3a', SAND, 0.5); for (let n = 0; n < 60; n++) J.rush(L + n * 21, 190, 13, now, n); const y = lerp(214, 152, k), x = lerp(150, 214, k); glow(x, y - 50, 190, 0.8); blaze(x, y, lerp(76, 60, k), lerp(110, 124, k), 8, now); glow(x, 176, 80, 0.5 * k, '255,170,90'); for (let n = 0; n < 60; n++) { const u = RND[n] * 2 - 1; one(lerp(110, 180, k) + u * lerp(120, 90, k), lerp(238, 206, k) + RND[n + 60] * 30, LAMP, 4.6, 1, now); } moses(lerp(120, 190, k), lerp(236, 208, k), 1.9);
    },
    merit({ s, now }) {
      // 一点光从大家中间站出来，把自己涨得很大；后来缩回原来的样子：左边是那些城的黑烟，右边是三位祖先走过的脚印
      const a = ramp(s, 0.1, 1.8), b = ramp(s, 2.4, 6.6); sky(1); X.far(140, 0.5); earth(142, '#28243a', SAND, 0.6); for (const [x, y, z] of [[36, 164, 0.5], [104, 156, 0.42], [-90, 168, 0.6]]) { J.tell(x, y, z, now, { lit: 0.4 }); reek(x, y - 26, now, 0.3 + 0.9 * b, 130, '96,70,86'); glow(x, y - 10, 60, 0.6 * b, RED); } one(200, lerp(lerp(246, 214, a), 246, b), a * (1 - b) > 0.5 ? '255,206,130' : LAMP, lerp(lerp(7, 16, a), 7, b), 1, now); glow(200, 214, 110, 0.9 * a * (1 - b), GOLD); mass(200, 260, 110, 3, 18, { r: 3.8, seed: 70, now }); const P = (t) => [lerp(400, 236, t), lerp(160, 238, t) + Math.sin(t * 7) * 6]; prints(P, b, GOLD, 1.5, 0.05); [[0.55, 7], [0.42, 6.4], [0.3, 6]].forEach(([t, r]) => { const [x, y] = P(t); one(x, y - 12, GOLD, r, b, now); }); haze(330, 190, 120, 50, 0.7 * b); one(262, 250, LAMP, 6, 1, now); one(140, 250, LAMP, 6, 1, now);
    },
    neck({ s, now }) {
      // 轭往牛身上套，牛梗着脖子往后退，绳子绷紧；轭又滑下来掉在地上
      const j = Math.sin(s * 5) * 3 * (1 - ramp(s, 4, 5)), a = ramp(s, 0.2, 1.8), b = ramp(s, 3.6, 5); J.day(0.5); X.far(146, 0.6); earth(150, '#4a3a3c', SAND, 0.6); for (let n = 0; n < 7; n++) { g.beginPath(); for (let x = L; x <= 170; x += 14) g.lineTo(x, 184 + n * 13 + Math.sin(x * 0.03 + n) * 1.6); ink('30,22,28', 0.7, 2.2); } at(lerp(246, 282, b) + j, 246, lerp(0, 0.1, a) * (1 - b * 0.4), () => { g.scale(-2.1, 2.1); X.ox(0, 0, 1, 0); }); const yx = lerp(lerp(120, 188, a) + j, 168, b), yy = lerp(150, 250, b * b); shape([[yx - 6, yy], [104, lerp(210, 222, b), 58, 214]]); ink('70,46,30', 1, 5); shape([[yx - 6, yy], [lerp(110, 104, b), lerp(190, 246, b), 58, 214]]); ink(STRAW, 1, 2.8); at(yx, yy, lerp(-0.4, 0.1, b), () => { shape([[-44, 3], [-26, -10, -13, -2], [0, 4, 13, -2], [26, -10, 44, 3], [26, 1, 13, 7], [0, 11, -13, 7], [-26, 1, -44, 3]]); g.closePath(); fill('#8a6238'); ink('255,226,170', 1, 1.7); for (const e of [-33, -15, 15, 33]) seg(e, 0, e, 20, STRAW, 1, 2.4); }); one(50, 212, LAMP, 9, 1, now);
    },
    way({ s, now }) {
      // 从左边埃及的门到右边河边，一条弯弯的路；队伍走过的地方，一处处冒起暗红的火和烟
      const k = ramp(s, 0.1, 7); sky(1); J.ridge(112, 40, { c: '#2c2638', seed: 6 }); earth(114, '#33293a', SAND, 0.5); X.pylon(20, 142, 0.38); X.nile(114, 124, now); g.fillStyle = '#33293a'; g.fillRect(L - 300, 113, 330 - L + 300, 12); sinai(186, 160, 92, 62, now, { cloud: 0.5, fire: ramp(k, 0.45, 0.6) }); const P = (t) => { const u = cl(t); return [lerp(24, 330, u) + Math.sin(u * 13) * 34, lerp(150, 236, Math.sin(u * Math.PI) ** 0.8) - 10 * u]; }; prints(P, k, LAMP, 1.6, 0.016); for (const t of [0.14, 0.3, 0.5, 0.68, 0.86]) { const [x, y] = P(t), a = ramp(k, t, t + 0.05); if (a > 0) { blaze(x + 12, y + 4, 26, 26, 4, now, a); reek(x + 12, y - 16, now, a, 60); } } const [x, y] = P(k); mass(x - 8, y + 4, 22, 7, 24, { r: 3.8, seed: 40, now }); moses(x + 10, y, 1.4);
    },
    forty({ s, now }) {
      // 山顶云边只有摩西一点光，旁边空的饼盘和空的水罐；太阳、月亮轮着划过去，他没有动
      const k = cl(s / 7.6), d = 0.5 - 0.5 * Math.cos(k * Math.PI * 8); sky(1 - 0.7 * d); g.fillStyle = `rgba(110,92,122,${0.4 * d})`; g.fillRect(L - 300, -400, R - L + 600, 700); for (let n = 0; n < 8; n++) { const t = k * 8 - n; if (t <= 0 || t >= 1) continue; const a = Math.PI * (1 - t), x = 200 + Math.cos(a) * 240, y = 130 - Math.sin(a) * 106, o = Math.sin(Math.PI * t) ** 0.4; if (n % 2) fade(o, () => moon(x, y, 0.9)); else X.sun(x, y, 14, now, o); } X.cloud(-60, 178, 190, 34, now, 0.2, 1, 30); X.cloud(460, 178, 190, 34, now, 0.2, 1, 30, 90); path([[-150, 420], [-20, 290], [60, 232], [112, 206], [150, 196], [252, 194], [300, 210], [350, 238], [430, 300], [560, 420]]); g.closePath(); fill('#2a3050'); ink(PALE, 1, 1.8); for (let n = 0; n < 9; n++) seg(90 + n * 28, 218 + Math.abs(n - 4) * 5, 76 + n * 30, 262 + Math.abs(n - 4) * 5, PALE, 0.3, 1); haze(200, 40, 420, 60, 0.9); X.bowl(112, 228, 0.42, 0); at(160, 224, 1.5, () => X.pot(0, 6, 24)); moses(222, 200, 2.2);
    },
    finger({ s, now }) {
      // 两块石版悬在云光里，一道细细的光在上面走，走过的地方字就亮了；最后落到摩西面前
      const k = ramp(s, 0.2, 4.4), b = ramp(s, 4.6, 6.6); sky(0.7); haze(200, 40, 330, 130, 1.3); X.cloud(20, 120, 120, 46, now, 0.4, 1, 26); X.cloud(380, 120, 120, 46, now, 0.4, 1, 26, 70); X.cloud(-160, 110, 150, 56, now, 0.3, 1, 26, 140); X.cloud(560, 110, 150, 56, now, 0.3, 1, 26, 200); earth(222, '#2a3050', PALE, 0.8); const y = lerp(104, 160, b), z = lerp(1.75, 1.25, b), l = cl(k * 2), r = cl(k * 2 - 1); slab(200 - 28 * z, y, z, { lit: l }); slab(200 + 28 * z, y, z, { lit: r }); if (k < 1) { const u = k < 0.5 ? l : r, q = (u * 8) % 1, bx = 200 + (k < 0.5 ? -28 : 28) * z + (q - 0.5) * 36 * z, by = y + lerp(-26, 26, u) * z; seg(200, -60, bx, by, CORE, 0.25, 2); glow(bx, by, 26, 0.9, CORE); light(bx, by, 3.4, '255,250,226', 1); } glow(200, y, 150, 0.4, CORE); moses(200, 240, 2.2);
    },
    calf({ s, now }) {
      // 山下，金环堆化在火里；牛犊在石座上从一摊金水里慢慢立起来，金光照着围过来的人
      const k = ramp(s, 0.3, 4.2), b = ramp(s, 3, 6.6); sky(0.9); sinai(-20, 156, 160, 100, now, { cloud: 1 }); S.land(158, '#2c2430'); glow(220, 140, 190, 0.3 + 0.5 * b, GOLD); X.fire(86, 238, 1.2, now); for (let n = 0; n < 14; n++) { const a = 1 - ramp(k, n * 0.05, n * 0.05 + 0.25); if (a > 0) X.hoop(66 + (n % 5) * 10, 226 - Math.floor(n / 5) * 8, 5.4, n, a); } X.plinth(230, 206, 1.2); if (k > 0.02) at(230, 201, 0, () => { g.scale(lerp(1.25, 1, k), lerp(0.12, 1, k)); X.calf(0, 0, 1.2, { heat: 1 - 0.9 * b, now, a: ramp(k, 0, 0.2) }); }); for (let n = 0; n < 44; n++) { const t = Math.PI * (RND[n] * 1.2 - 0.1), q = 1 + RND[n + 50] * 0.9, x1 = 230 + Math.cos(t) * 116 * q, y1 = 222 + Math.sin(t) * 22 * q, x0 = 230 + (x1 - 230) * 2.4; one(lerp(x0, x1, ramp(s, 0, 5)), y1, b > RND[n + 100] ? WARM : LAMP, 4.8, 1, now); } one(120, 218, AARON, 9, 1, now);
    },
    wrath({ s, now }) {
      // 山上的火涨起来，顺着两边山坡往营地下来；摩西一点光停在山和营地中间
      const k = ramp(s, 0.2, 6); sky(0.5); glow(200, 80, 340, 0.3 + 0.45 * k, RED); X.far(174, 0.5); sinai(200, 176, 260, 134, now, { cloud: 0.7, fire: 0.5 + 0.5 * k, smoke: 0.6 * k, shake: 0.7 * k }); for (let n = 0; n < 24; n++) { const t = (n % 12) / 12, e = n < 12 ? -1 : 1, a = ramp(k * 1.3 - t, 0, 0.2); if (a > 0) S.tongue(200 + e * lerp(24, 118, t), lerp(64, 172, t ** 1.1), 26 * a, 11, now * 3 + n, a); } earth(176, '#301f2a', SAND, 0.6); for (const [x, y] of [[-140, 216], [-50, 220], [40, 214], [330, 216], [420, 220], [510, 214]]) longTent(x, y, 0.8, 0.5); mass(200, 246, 330, 12, 90, { r: 4.2, seed: 90, now }); glow(200, 200, 60, 0.7, GOLD); moses(200, 200, 2.4);
    },
    down({ s, now }) {
      // 摩西带着两块亮着字的石版，从烧着的山上走下来
      const k = ramp(s, 0.1, 6.4); sky(0.6); X.far(212, 0.4); sinai(150, 214, 330, 178, now, { cloud: 0.6, fire: 1, smoke: 0.7 }); earth(216, '#301f2a', SAND, 0.6); const P = curve([176, 74], [130, 120], [240, 150], [272, 222]); prints(P, k, GOLD, 1.5, 0.05); const [x, y] = P(k), z = lerp(0.36, 0.62, k); glow(x, y, 70, 0.6, GOLD); slab(x - 40 * z - 14, y - 12, z, { lit: 1 }); slab(x + 12 * z - 14, y - 12, z, { lit: 1 }); moses(x + 34, y, lerp(1.4, 2.2, k)); glow(400, 238, 90, 0.5, GOLD); longTent(384, 244, 0.8, 0.8); longTent(480, 246, 0.9, 0.8);
    },
    smash({ s, now }) {
      // 金牛犊在那边；石版飞出去，落在石头上碎成一地，字的光灭了，跳着的光都停住
      const t = cl((s - 0.8) / 1.6), hit = s > 2.4, q = cl((s - 2.4) / 1.4); sky(0.7); X.far(156, 0.5); earth(158, '#33283a', SAND, 0.6); glow(322, 130, 110, 0.5, GOLD); X.plinth(322, 172, 0.62); X.calf(322, 170, 0.64, { dir: -1, now: 0 }); for (let n = 0; n < 26; n++) { const a = (n / 26) * 6.283 + (hit ? 2.4 : s) * 0.8; one(322 + Math.cos(a) * 74, 188 + Math.sin(a) * 15 - (hit ? 0 : Math.abs(Math.sin(now * 6 + n)) * 5), WARM, 4, hit ? 0.7 : 1, now); } X.rock(116, 258, 96, 22, '#3a3650'); X.rock(190, 262, 150, 32, '#3f3a54'); X.rock(268, 260, 80, 18, '#3a3650'); if (!hit) for (const e of [0, 1]) slab(lerp(64 + e * 30, 156 + e * 58, t), lerp(170, 232, t * t) - Math.sin(Math.PI * t) * 60, 0.95, { tilt: t * (2 + e * 1.2), lit: 1 }); else { X.shards(150, 238, 1.15, q, -1, 200); X.shards(218, 242, 1.15, q, 1, 260); for (let n = 0; n < 24; n++) { const a = Math.PI * (1 + RND[n + 420]), d = (20 + RND[n + 450] * 80) * (1 - (1 - q) ** 2); ell(186 + Math.cos(a) * d * 1.3, 228 + Math.sin(a) * d * 0.7 + q * q * 30, 2.2, 1.8); fill(`rgba(255,240,206,${0.9 * (1 - q)})`); } } moses(50, 200, 2.3);
    },
    low({ s, now }) {
      // 夜和白天轮着过，摩西的光低低地贴在地上，杖平放在旁边；到最后，山上的火收小了，一片柔光落到他身上
      const k = cl(s / 5.6), d = (0.5 - 0.5 * Math.cos(k * Math.PI * 6)) * (1 - ramp(s, 5, 5.8)), b = ramp(s, 5, 7.4); sky(1 - 0.6 * d); g.fillStyle = `rgba(110,92,122,${0.32 * d})`; g.fillRect(L - 300, -400, R - L + 600, 640); X.far(166, 0.5); sinai(270, 170, 220, 124, now, { cloud: 0.7, fire: lerp(1, 0.25, b), smoke: 0.5 * (1 - b) }); glow(270, 60, 200, 0.5 * (1 - b), RED); earth(172, '#2c2230', SAND, 0.6); haze(130, 230, 150, 40, 1.2 * b); J.motes(130, 60, 14, 160, 1.2, 1.9, now, b); X.words(134, 236, 262, 80, now, GOLD, 0.9 * (1 - b), 20, 10); at(150, 254, 1.45, () => { path([[-2, -48], [2, -20], [-1, 14], [3, 46]]); ink(WOOD, 1, 4.4); path([[-2, -48], [2, -20], [-1, 14], [3, 46]]); ink(STRAW, 1, 1.4); }); glow(130, 240, 60, 0.7, GOLD); light(130, 243, 9, GOLD, 1); for (const [x, y] of [[-140, 206], [-40, 210], [440, 210], [540, 206]]) longTent(x, y, 0.8, 0.4 + 0.5 * b);
    },
    aaron({ s, now }) {
      // 一片暗红的火光逼近亚伦；摩西的光移到前面，话往上去，火光退回去，亚伦又亮了
      const a = ramp(s, 0.1, 2.2), b = ramp(s, 3, 6.2), h = a * (1 - b); sky(0.8); X.far(166, 0.5); sinai(320, 170, 170, 106, now, { cloud: 0.7, fire: 0.4 + 0.6 * h }); earth(172, '#2c2230', SAND, 0.6); glow(300, 120, 260, 0.8 * h, RED); for (let n = 0; n < 9; n++) S.tongue(lerp(330, 176, h) + n * 13, 226 - n * 4, 40 * h + 0.1, 14, now * 3 + n * 2, h); longTent(-60, 210, 1, 0.6); one(92, 228, AARON, 11, lerp(1 - 0.6 * a, 1, b), now); const x = lerp(20, 138, ramp(s, 1.8, 3.4)); moses(x, 226, 2.3); X.words(x + 4, 216, 300, 70, now, GOLD, ramp(s, 3, 4), 18, 12); glow(92, 228, 70, 0.6 * b, AARON);
    },
    dust({ s, now }) {
      // 左边火里牛犊化下去；中间石臼里捣成金粉；右边从山上下来的溪水，把金粉一路带走
      const m = ramp(s, 0.2, 2.6), c = ramp(s, 2.2, 5), w = ramp(s, 5, 8); sky(0.8); sinai(330, 146, 200, 110, now, { cloud: 0.6, fire: 0.3 }); S.land(150, '#2c2230'); blaze(66, 226, 100, 70, 7, now, 1 - 0.6 * w); at(66, 222, 0, () => { g.scale(lerp(1, 1.15, m), lerp(1, 0.2, m)); X.calf(0, 0, 0.8, { heat: 0.3 + 0.7 * m, a: 1 - 0.7 * ramp(m, 0.7, 1) - 0.3 * c }); }); shape([[158, 218], [162, 252, 192, 252], [222, 252, 226, 218], [210, 226, 192, 226], [174, 226, 158, 218]]); g.closePath(); fill('#565068'); ink(PALE, 1, 1.7); ell(192, 218, 34, 8); fill('#1c1826'); ink(PALE, 1, 1.5); if (c > 0.02) { shape([[192 - 28 * c, 219], [192 - 14 * c, 214 - 14 * c, 190, 213 - 20 * c], [192 + 14 * c, 214 - 14 * c, 192 + 28 * c, 219], [192, 226, 192 - 28 * c, 219]]); g.closePath(); fill('#e2b458'); ink('255,240,190', 0.9, 1.1); for (let n = 0; n < 26; n++) { const u = RND[n + 500] * 2 - 1; ell(192 + u * 22 * c, 219 - RND[n + 540] * 16 * c * (1 - u * u), 1.1, 0.9); fill(n % 2 ? '#fff0c0' : '#a87428'); } } if (c < 1 || w < 0.05) { const y = 206 - Math.abs(Math.sin(s * 5)) * 26; seg(194, y - 46, 192, y, '60,40,28', 1, 9); seg(194, y - 46, 192, y, WOOD, 1, 5); } const P = (t) => [lerp(318, 262, t) + Math.sin(t * 5) * 22, lerp(120, 300, t)]; for (let n = 0; n < 40; n++) seg(...P(n / 40), ...P((n + 1) / 40), LAMP, 1, lerp(5, 44, n / 40)); for (let n = 0; n < 40; n++) seg(...P(n / 40), ...P((n + 1) / 40), '46,106,172', 1, lerp(3, 41, n / 40)); for (let n = 0; n < 40; n++) { const t = (now * 0.12 + RND[n + 300]) % 1, [x, y] = P(t); ell(x + (RND[n + 340] - 0.5) * lerp(2, 34, t), y, 3 * t + 0.6, 0.9); fill(`rgba(${LAMP},0.5)`); } for (let n = 0; n < 90; n++) { const t = (now * 0.3 + RND[n]) % 1; if (w <= 0) break; if (n < 30) { ell(lerp(200, 270, t), lerp(206, 222, t) - Math.sin(Math.PI * t) * 34, 1.6, 1.6); fill(`rgba(255,220,130,${w * (1 - ramp(w, 0.8, 1))})`); } else { const u = 0.55 + t * 0.45, [x, y] = P(u); ell(x + (RND[n + 100] - 0.5) * lerp(12, 38, t), y, 2, 1.2); fill(`rgba(255,220,130,${w * (0.4 + 0.6 * Math.sin(Math.PI * t))})`); } } moses(192, 168, 2);
    },
    places({ s, now }) {
      // 旷野里四处地方，一处接一处亮出来：营边着火、裂开的磐石和水、满地的鹌鹑、掉头不肯上山的人
      const f = (n) => ramp(s, 0.1 + n * 1.7, 1.3 + n * 1.7); M.wild(116, now, { k: 0.25, n: 10 }); fade(lerp(0.25, 1, f(0)), () => { longTent(66, 168, 0.95, 0.5); longTent(20, 172, 0.8, 0.5); }); blaze(104, 172, 56, 52, 6, now, f(0)); reek(104, 128, now, f(0), 80); fade(lerp(0.25, 1, f(1)), () => { X.rock(310, 174, 88, 62, '#4a4054'); }); if (f(1) > 0) fade(f(1), () => { path([[306, 122], [300, 140], [308, 156]]); ink('8,8,18', 1, 2.6); for (const [e, c, w] of [[0, '72,140,208', 7], [-3, LAMP, 2], [3, LAMP, 1.6]]) { const P = []; for (let q = 0; q <= 12; q++) P.push([304 - q * 1.6 + e + Math.sin(q + now * 5) * 1.2, 142 + (q / 12) ** 2 * 38]); path(P); ink(c, 0.95, w); } ell(276, 182, 46, 7); fill('#2f6cae'); ink(LAMP, 1, 1.3); }); for (let n = 0; n < 16; n++) { const a = ramp(f(2) * 1.4 - n * 0.04, 0, 0.3), x = 26 + (n % 8) * 19 + (n > 7 ? 9 : 0), y = 226 + Math.floor(n / 8) * 20 + RND[n] * 5; if (a > 0) X.quail(x, lerp(y - 70, y, a), 0.62, now, a < 1 ? 1 : 0, n % 3 ? 1 : -1, a); } fade(lerp(0.25, 1, f(3)), () => { J.knoll(376, 194, 70, 250, { c: '#33543f', terr: 3 }); }); { const a = f(3); for (let n = 0; n < 18; n++) { const u = Math.sin(Math.PI * Math.min(1, a)) , x = lerp(212, 292, u) + (RND[n + 60] - 0.5) * 34, y = 244 + (RND[n + 90] - 0.5) * 20 - u * 6; one(x, y, LAMP, 4.6, lerp(0.35, 1, ramp(a, 0, 0.2)), now); } prints((t) => [lerp(300, 240, t), 262], a, LAMP, 1, 0.1); }
    },
    pray({ s, now }) {
      // 摩西的话往上升；他身后，三位祖先的光和从埃及出来的一长队人，一点点从暗里亮出来
      const k = ramp(s, 0.2, 2), b = ramp(s, 1.4, 6.4); sky(1); X.far(152, 0.6); earth(154, '#26223a', SAND, 0.6); X.pylon(24, 168, 0.5); haze(300, 10, 200, 90, 1.1); [[108, 172, 0], [136, 168, 0.12], [164, 172, 0.24]].forEach(([x, y, t]) => one(x, y, GOLD, 7.4, ramp(b, t, t + 0.3), now)); const Q = curve([26, 170], [20, 250], [130, 262], [250, 236]); for (let n = 0; n < 80; n++) { const t = (n + RND[n]) / 80, [x, y] = Q(t), a = ramp(b * 1.3 - (1 - t) * 0.9, 0, 0.3); light(x + (RND[n + 80] - 0.5) * 16, y + (RND[n + 160] - 0.5) * 20 * (0.4 + t), lerp(2.6, 4.8, t), LAMP, lerp(0.15, 1, a)); } glow(300, 214, 90, 0.6, GOLD); moses(300, 214, 2.5); X.words(304, 200, 300, -50, now, GOLD, k, 34, 20);
    },
    yours({ s, now }) {
      // 埃及那边红的光交头接耳；这边营地，上面的光落下来，把整营的人都罩住
      const k = ramp(s, 2, 6.2); sky(0.9); X.far(150, 0.6); earth(152, '#2a2438', SAND, 0.6); X.pylon(34, 174, 0.66); X.pyramid(-170, 156, 0.7); for (let n = 0; n < 12; n++) { const x = -20 + n * 11, y = 196 + (n % 3) * 9; J.foe(x, y, 4.6, 1); } for (const [a, b] of [[-6, 24], [36, 62], [70, 98]]) X.words(a, 192, b, 196, now, RED, 1 - 0.7 * k, 6, 8); haze(290, lerp(-20, 200, k), 190, lerp(40, 100, k), 1.2 * k); J.motes(290, 40, 24, 170, 1, 2.1, now, k); for (const [x, y, z] of [[206, 190, 0.8], [284, 184, 0.75], [362, 190, 0.8], [450, 190, 0.8], [550, 190, 0.8]]) longTent(x, y, z, lerp(0.3, 0.95, k)); for (let n = 0; n < 70; n++) { const x = 184 + RND[n] * 400, y = 208 + RND[n + 80] * 50; one(x, y, k > 0.2 + RND[n + 160] * 0.7 ? WARM : LAMP, 4.8, lerp(0.55, 1, k), now); } moses(176, 224, 2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
