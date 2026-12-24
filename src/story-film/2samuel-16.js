// 《撒母耳记下》第 16 章故事版的画面：洗巴送来两头驴，示每扔石头，押沙龙进了耶路撒冷。
// 光照第 13、15 章：大卫 金（逃难路上不戴金带），押沙龙 橙红（进城以后有一道金带），亚希多弗 灰蓝，户筛 草绿；另有洗巴 = 土黄，米非波设 = 青绿，示每 = 褐红，亚比筛 = 嫩绿，十个妃嫔 = 浅粉。
// 扔石头扬土只画石头和尘；房顶上的事只画一顶放下门帘的帐棚。上帝不画样子，只有从上面来的金光。方位：耶路撒冷在左（西），大卫往右（东）走。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABISHAI } from './1samuel-26.js';
import { bethlehem } from './1samuel-16.js';
import { ABSALOM, BLOOD, EARTH, STONE, WOOD } from './2samuel-13.js';
import { AHITH, HUSHAI, flight } from './2samuel-15.js';

export const ZIBA = '206,182,112', MEPHI = '150,226,200', SHIMEI = '196,112,84', PINK = '250,206,218';
const RND = (() => { const r = seeded(2216); return Array.from({ length: 1000 }, () => r()); })();

export const BEATS = [
  { at: '牵着两头备好鞍的驴', set: 'ziba', dur: 7.5, p: {} },
  { at: '驴背上有二百个饼', set: 'gifts', dur: 7.5, p: {} },
  { at: '你主人的儿子在哪里', set: 'mephi', dur: 7.5, p: {} },
  { at: '都归你了', set: 'given', dur: 7, p: {} },
  { at: '有一个人从那里出来', set: 'shimei', dur: 7, p: {} },
  { at: '他拿石头扔大卫', set: 'stones', dur: 7.5, p: {} },
  { at: '把王国交给了押沙龙', set: 'curse', dur: 7.5, p: {} },
  { at: '割下他的头', set: 'abishai', dur: 6.5, p: {} },
  { at: '由他咒骂吧', set: 'letbe', dur: 7.5, p: {} },
  { at: '也许耶和华会看我的眼睛', set: 'perhaps', dur: 7.5, p: {} },
  { at: '示每在山坡上和他并排走', set: 'along', dur: 8, p: {} },
  { at: '就在那里歇了口气', set: 'rest', dur: 8, p: {} },
  { at: '押沙龙和以色列人进了耶路撒冷', set: 'enter', dur: 7.5, p: {} },
  { at: '愿王万岁！愿王万岁', set: 'hail', dur: 7, p: {} },
  { at: '你为什么不跟你的朋友去', set: 'loyal', dur: 7.5, p: {} },
  { at: '我们该怎么做', set: 'ask', dur: 6.5, p: {} },
  { at: '你让你父亲厌恶你了', set: 'bridge', dur: 7.5, p: {} },
  { at: '在王宫的平顶上搭了帐棚', set: 'roof', dur: 8, p: {} },
  { at: '就像一个人去求问上帝的话一样', set: 'oracle', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = flight(K), { breadDonkey, donkey } = bethlehem(K), { above, absalom, ahith, box, city, curve, david, dots, drop, fade, hall, haze, hillside, house, hushai, land, loaf, man, mat, olive, one, prints, road, rock, say, shape, skin, sword, village, vision, wisp } = S;
  const who = (c) => (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, c); one(x, y, c, r, a, now); };
  const ziba = who(ZIBA), mephi = who(MEPHI), shimei = who(SHIMEI), abishai = who(ABISHAI);
  /** 一块石头，有棱角 */
  const pebble = (x, y, r, rot = 0) => at(x, y, rot, () => { path([[-r, r * 0.3], [-r * 0.7, -r * 0.6], [r * 0.1, -r * 0.8], [r * 0.9, -r * 0.3], [r, r * 0.4], [r * 0.2, r * 0.8]]); g.closePath(); fill('#8a8494'); ink(STONE, 1, 1.2); });
  /** 从 A 扔到 B 的石头：n 块，一块接一块，落地以后留在 B 附近 */
  const throwing = (A, B, n, s, t0, gap, high = 50) => { for (let m = 0; m < n; m++) { const q = cl((s - t0 - m * gap) / 1.1); if (q <= 0) continue; const x = lerp(A[0], B[0] + (RND[m] - 0.5) * 90, q), y = lerp(A[1], B[1] + (RND[m + 40] - 0.5) * 22, q) - Math.sin(q * Math.PI) * high; pebble(x, y, 6 + RND[m + 80] * 3, q * 7 + m); } };
  /** 扬起来的土：从 (x, y) 往 (dx, dy) 飘散 */
  const dirt = (x, y, dx, dy, now, a = 1, n = 60) => { for (let m = 0; m < n; m++) { const q = (now * 0.32 + RND[m]) % 1, u = x + dx * q + (RND[m + 100] - 0.5) * 50 * q, v = y + dy * q - Math.sin(q * Math.PI) * 26 + (RND[m + 200] - 0.5) * 34 * q; ell(u, v, 1.2 + RND[m + 300] * 1.6, 1.1); fill(`rgba(${EARTH},${a * 0.9 * Math.sin(Math.PI * q)})`); if (m % 6 === 0) haze(u, v, 20, 14, 0.5 * a * Math.sin(Math.PI * q), '170,140,112'); } };
  /** 巴户琳的山坡：右下是大卫的路，左上一道坡 */
  const slope = () => { S.day(0.35); land(150); rock([[L, 300], [L, 120], [-60, 104], [40, 108], [120, 132], [230, 158], [330, 170], [440, 168], [R, 176], [R, 300]], { c: '#262b4a', line: EARTH, n: 24, a: 0.55 }); };
  /** 一串葡萄干 */
  const raisins = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); seg(0, -20, 0, -13, WOOD, 1, 1.8); [[-6, -12], [0, -13], [6, -12], [-4, -6], [4, -6], [0, -7], [-2, 0], [3, 0], [0, 5]].forEach(([a, b]) => { ell(a, b, 3.6, 3.2); fill('#5a3458'); ink('220,170,214', 1, 0.8); }); });
  /** 编的筐，装满夏天的果子 */
  const basket = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b] of [[-15, -20], [-5, -23], [6, -22], [16, -19], [-10, -28], [1, -30], [11, -27]]) { ell(a, b, 6.4, 6); fill('#b8603c'); ink('255,196,140', 1, 1); } shape([[-25, -18], [-20, 2, -13, 2], [13, 2], [20, 2, 25, -18]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.4); for (const v of [-12, -6]) seg(-22 + (v + 12) * 0.3, v, 22 - (v + 12) * 0.3, v, '236,190,130', 0.6, 1); });
  /** 王宫的平顶，近看：石墙、檐边；顶在 y */
  const roofTop = (x0, x1, y) => { box(x0, y, x1 - x0, 140, '#3a3a5e', STONE, 1, 1.6); for (let v = y + 14, m = 0; v < 310; v += 14, m++) { seg(x0, v, x1, v, STONE, 0.25, 0.7); for (let x = x0 + (m % 2) * 14 + 8; x < x1; x += 28) seg(x, v, x, v - 14, STONE, 0.18, 0.7); } box(x0 - 6, y - 7, x1 - x0 + 12, 8, '#59598a', STONE, 1, 1.4); };
  return {
    ziba({ now, s }) {
      hillside(176, now, 0.35); for (const [x, y, k] of [[30, 190, 1], [-60, 198, 1.1], [372, 184, 0.9], [450, 196, 1.1]]) olive(x, y, k, now); road((q) => [lerp(-60, 460, q), 246], 56, 56); david(86, 220, 11.5, now, { crowned: 0 }); for (let n = 0; n < 4; n++) man(12 + n * 15, 234 + (n % 2) * 12, 5, now); const t = ramp(s, 0, 5), x = lerp(330, 178, t), w = t < 1 ? 1 : 0; prints((q) => [lerp(420, x + 20, q), 262], t, ZIBA, 1, 0.07); breadDonkey(x + 142, 250, 0.9, -1, now + 1, w); breadDonkey(x + 62, 254, 0.94, -1, now, w); ziba(x, 224, 9.5, now); path([[x + 8, 226], [x + 20, 230], [x + 30, 222]]); ink(GOLD, 0.9, 1.4);
    },
    gifts({ now, s }) {
      S.day(0.35); land(150); mat(200, 264, 172); const k = (n) => ramp(s, 0.3 + n * 1.1, 1.3 + n * 1.1), dn = (n, f) => fade(k(n), () => at(0, -14 * (1 - k(n)), 0, f)); dn(0, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - r; n++) loaf(66 + n * 21 + r * 10.5, 250 - r * 11, 11.5); }); dn(1, () => { for (let n = 0; n < 4; n++) raisins(178 + n * 19, 246 - (n % 2) * 5, 1.15); }); dn(2, () => basket(280, 254, 1.15)); dn(3, () => skin(342, 252, 1.15)); david(136, 172, 11, now, { crowned: 0 }); ziba(262, 172, 9.5, now); say(262, 172, Math.PI, now, ZIBA, 1, 60, 14, 0.42); donkey(388, 196, 0.6, -1, now);
    },
    mephi({ now, s }) {
      S.day(0.3); land(190); david(290, 236, 11, now, { crowned: 0 }); ziba(222, 240, 9.5, now); const t = ramp(s, 0.4, 2.2), k = ramp(s, 3, 6.4); wisp(214, 230, 156, 158, t, ZIBA, -10); vision(140, 104, 112, 62, t, () => { sky(1); g.fillStyle = '#1b2446'; g.fillRect(0, 124, 300, 80); city(84, 132, 0.42, now, 0.8); mephi(186, 118, 8.5, now); fade(k, () => S.circlet(186, lerp(66, 96, k), 1)); haze(186, 90, 30, 24, k); }); // 洗巴口里的米非波设：等着王权落到他头上
    },
    given({ now, s }) {
      S.day(0.3); land(166); david(88, 218, 11.5, now, { crowned: 0 }); ziba(180, 232, 9.5, now); const t = ramp(s, 0.8, 5.6); for (let n = 0; n < 3; n++) { const q = cl(t * 1.5 - n * 0.25), x = 292 + n * 48 - 10 * q, y = 214 + (n % 2) * 40; at(x, y, 0, () => { S.field(0, 0, 44, now); house(-6, -20, 0.5, now, { lit: 0.8 }); }); haze(x, y - 14, 60, 36, 0.9 * q, ZIBA); haze(x, y - 14, 60, 36, 0.8 * (1 - q), MEPHI); } dots((q) => [lerp(100, 168, q), lerp(210, 224, q)], ramp(s, 0.2, 1.4), GOLD, 6, 2.2); dots(curve([190, 224], [220, 180], [250, 180], [276, 200]), t, ZIBA, 12, 2.2); mephi(352, 128, 6, now, 1 - 0.7 * t); // 田和房子从一种颜色换成另一种；远处那一点暗下去
    },
    shimei({ now, s }) {
      slope(); village(20, 116, 0.42, 0.7, now, 0.3); const t = ramp(s, 0.2, 4), x = lerp(48, 132, t), y = lerp(112, 128, t); prints((q) => [lerp(40, x - 6, q), lerp(118, y + 14, q)], t, SHIMEI, 1, 0.13); shimei(x, y, 9.5, now); say(x, y, 0.62, now, SHIMEI, ramp(s, 1.4, 3), 130, 16, 0.42); david(286, 240, 11, now, { crowned: 0 }); for (let n = 0; n < 7; n++) man(236 + n * 21 + (n > 1 ? 20 : 0), 258 - (n % 2) * 6, 5.4, now);
    },
    stones({ now, s }) {
      slope(); shimei(112, 126 - Math.abs(Math.sin(now * 3)) * 3, 10, now); david(276, 236, 11.5, now, { crowned: 0 }); for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const x = 276 + e * (32 + (n % 3) * 21), y = 228 + Math.floor(n / 3) * 22; if (n < 3) S.shield(x + 9 * e, y + 12, 0.6); man(x, y, 6, now); } throwing([118, 122], [276, 262], 13, s, 0.4, 0.46);
    },
    curse({ now, s }) {
      slope(); shimei(104, 122, 10.5, now); const t = ramp(s, 0.4, 3.4), k = ramp(s, 3, 6.4); say(104, 122, 0.5, now, SHIMEI, 1, 150, 18, 0.5); david(286, 236, 11, now, { crowned: 0, a: lerp(1, 0.75, t) }); city(330, 158, 0.42, now, 0.8); absalom(330, 162, 8.5, now, { a: t, crowned: k }); if (k < 1) fade(t, () => S.circlet(lerp(286, 330, k), lerp(206, 153, k) - Math.sin(k * Math.PI) * 26, 1.3)); throwing([110, 120], [240, 266], 6, s, 1, 0.8);
    },
    abishai({ now, s }) {
      slope(); shimei(96, 118, 9.5, now); david(296, 236, 11.5, now, { crowned: 0 }); const t = ramp(s, 0.4, 2.6), x = lerp(272, 206, t), y = lerp(248, 224, t); prints((q) => [lerp(282, x + 8, q), lerp(264, y + 16, q)], t, ABISHAI, 1.1, 0.2); haze(x, y, 60, 46, 0.9 * t, BLOOD); abishai(x, y, 10, now); sword(x - 26, y + 14, 0.86, lerp(0.2, -0.75, t)); for (let n = 0; n < 4; n++) man(330 + n * 18, 246 + (n % 2) * 12, 5.6, now); throwing([102, 114], [176, 262], 4, s, 0.4, 1.2);
    },
    letbe({ now, s }) {
      slope(); city(334, 158, 0.42, now, 0.8); shimei(96, 118, 9.5, now); say(96, 118, 0.6, now, SHIMEI, 0.8, 90, 16, 0.45); const t = ramp(s, 0.6, 3.4), k = ramp(s, 3.6, 6.6); david(292, 222, 11.5, now, { crowned: 0 }); abishai(lerp(206, 238, t), lerp(224, 244, t), 10, now); sword(lerp(180, 196, t), lerp(238, 268, t), 0.86, lerp(-0.75, -1.5, t)); wisp(300, 208, 334, 170, k, ABSALOM, 8); absalom(334, 160, 8, now, { a: k }); // 剑放下了；他心里想着的是自己的儿子
    },
    perhaps({ now, s }) {
      sky(1); land(196); const t = ramp(s, 1, 5.6); above(200, t, now); haze(200, 232, 110, 70, 1.1 * t); david(200, 232, 12.5, now, { crowned: 0, a: lerp(0.75, 1, t) }); drop(212, 244, 268, now, 1 - 0.6 * t); for (let n = 0; n < 8; n++) { const x = 200 + (n < 4 ? -1 : 1) * (54 + (n % 4) * 36), k = ramp(s, 2 + (n % 4) * 0.5, 4.6 + (n % 4) * 0.5); pebble(x - 9, 262 + (n % 2) * 6, 5, n); for (const [e, h] of [[-3, 13], [1, 20], [5, 15]]) { shape([[x + e, 262], [x + e + 1, 262 - h * k * 0.6, x + e * 1.6, 262 - h * k]]); ink('150,214,150', k, 1.6); for (const d of [-1, 1]) at(x + e * 1.3, 262 - h * k * 0.55, d * 0.7, () => { ell(0, -4 * k, 1.8 * k, 4.6 * k); fill('#5f9a68'); }); } } // 扔来的石头旁边，慢慢长出东西
    },
    along({ now, s }) {
      slope(); road((q) => [lerp(-60, 460, q), 250], 44, 44); const t = ramp(s, 0, 7.6), x = lerp(90, 262, t); prints((q) => [lerp(-60, x - 10, q), 264], 1, GOLD, 1, 0.06); for (let n = 0; n < 7; n++) man(x - 28 - n * 17, 240 + (n % 2) * 10, 5.4, now); david(x, 238, 11, now, { crowned: 0 }); const u = lerp(70, 236, t), hy = (q) => 128 + Math.max(0, q - 60) * 0.24; prints((q) => { const w = lerp(-20, u - 8, q); return [w, hy(w)]; }, 1, SHIMEI, 0.9, 0.07); shimei(u, hy(u) - 12, 9.5, now); dirt(u + 6, hy(u) - 6, 40, 96, now, 1); for (let m = 0; m < 6; m++) { const q = (now * 0.55 + m / 6) % 1; pebble(u + 8 + 46 * q + (RND[m] - 0.5) * 60 * q, hy(u) - 12 + 100 * q - Math.sin(q * Math.PI) * 30, 6.4, q * 6 + m); }
    },
    rest({ now, s }) {
      sky(1); land(178); const t = ramp(s, 0.4, 6); for (const [x, k] of [[60, 1.1], [330, 1.3], [430, 1]]) S.tamarisk(x, 206, k * 0.6, now); S.lamp(214, 238, now, 0.9 * t); for (const [x, y] of [[104, 256], [300, 258], [196, 268]]) mat(x, y, 46); for (let n = 0; n < 13; n++) { const x = 62 + n * 24, y = 238 + (n % 3) * 12; if (Math.abs(x - 172) < 14) continue; man(lerp(x - 40, x, ramp(s, 0, 3)), y, 5.4, now, lerp(1, 0.55 + 0.25 * Math.sin(now * 0.8 + n), t)); } david(172, 226, lerp(9.5, 11.5, t), now, { crowned: 0, a: lerp(0.65, 0.95, t) }); // 光慢下来，一明一暗，像在喘气
    },
    enter({ now, s }) {
      S.day(0.4); land(160); city(236, 190, 1.05, now, 0.9); const t = ramp(s, 0, 7), P = curve([-40, 262], [60, 262], [160, 250], [232, 206]); for (let n = 0; n < 40; n++) { const q = t * 1.25 - 0.1 - RND[n] * 0.62; if (q < 0 || q > 1) continue; const [x, y] = P(q); man(x, y + (RND[n + 50] - 0.5) * 26 * (1 - q * 0.6), 5.2, now); if (n % 4 === 0) seg(x + 5, y + 8, x + 6, y - 22, '206,150,96', 0.95, 1.3); } const [x, y] = P(Math.min(0.9, t)), [u, v] = P(Math.min(0.78, Math.max(0, t - 0.12))); ahith(u, v + 12, 8.6, now); absalom(x, y - 4, 10.5, now, { crowned: 1 });
    },
    hail({ now, s }) {
      hall(now, { dx: 268 }); absalom(268, 166, 12, now, { crowned: 1 }); ahith(334, 230, 9, now); const t = ramp(s, 0.2, 2.2), x = lerp(-10, 140, t); prints((q) => [lerp(-20, x - 8, q), 256], t, HUSHAI, 1.1, 0.1); hushai(x, 230, 10.5, now); for (const f of [0, 1]) say(x, 230, -0.42, now + f * 1.6, HUSHAI, ramp(s, 2.2 + f * 1.4, 3 + f * 1.4), 110, 16, 0.4);
    },
    loyal({ now, s }) {
      hall(now, { dx: 268 }); absalom(268, 166, 12, now, { crowned: 1 }); say(268, 166, 2.75, now, ABSALOM, 1 - ramp(s, 2, 3), 80, 18, 0.42); const t = ramp(s, 1.6, 3.6), k = ramp(s, 4, 6.8); wisp(124, 220, 96, 156, t, GOLD, -4); vision(86, 112, 70, 46, t, () => { sky(1); g.fillStyle = '#222e52'; g.fillRect(0, 128, 200, 60); david(92, 118, 8, now, { crowned: 1 }); for (let n = 0; n < 4; n++) man(50 + n * 9, 130, 3.4, now); }); hushai(130, 232, 10.5, now); haze(130, 232, 40, 34, 1.4 * k); // 他嘴上说归押沙龙，心里想的还是大卫
    },
    ask({ now, s }) {
      hall(now, { dx: 200 }); absalom(200, 166, 12, now, { crowned: 1 }); const t = ramp(s, 0.4, 2.6), x = lerp(384, 268, t); prints((q) => [lerp(390, x + 10, q), 254], t, AHITH, 1.1, 0.14); ahith(x, 230, 10, now); for (let n = 0; n < 8; n++) man(46 + (n % 4) * 30, 232 + Math.floor(n / 4) * 20, 6, now, 0.85); hushai(346, 254, 8, now, 0.75); say(200, 166, 0.72, now, ABSALOM, 1, 66, 18, 0.45);
    },
    bridge({ now, s }) {
      // 父子之间的一道木桥，断了
      sky(1); const t = ramp(s, 1.8, 5); land(150); for (const e of [-1, 1]) rock([[200 + e * 640, 300], [200 + e * 640, 190], [200 + e * 150, 186], [200 + e * 76, 192], [200 + e * 70, 214], [200 + e * 78, 240], [200 + e * 72, 268], [200 + e * 82, 300]], { c: '#2b2c4c', n: 18, seed: e > 0 ? 30 : 0 }); for (const e of [-1, 1]) at(200 + e * 72, 190, -e * 0.95 * t, () => { box(e > 0 ? -73 : 0, -6, 73, 7, '#6a4a30', WOOD, 1, 1.4); for (let n = 1; n < 7; n++) seg(-e * n * 10.4, -6, -e * n * 10.4, 1, '236,190,130', 0.8, 1.1); }); for (let n = 0; n < 7; n++) { const q = ramp(s, 2.6 + n * 0.15, 5.4 + n * 0.15); if (q > 0 && q < 1) at(190 + n * 4, lerp(196, 300, q * q), n + q * 5, () => box(-8, -2, 16, 4, '#6a4a30', WOOD, 1, 1)); } david(330, 166, 11, now, { a: 0.9 }); absalom(74, 166, 11, now, { crowned: 1 }); ahith(34, 170, 8.6, now);
    },
    roof({ now, s }) {
      sky(1); roofTop(70, 330, 156); for (const x of [112, 200, 288]) box(x - 9, 188, 18, 24, '#0a1022', STONE, 0.9, 1.3); const t = ramp(s, 0.4, 3.6), k = ramp(s, 3.6, 6); at(200, 149, 0, () => { g.scale(1, Math.max(0.05, t)); S.booth(0, 0, 1.7, 0); }); // 门帘是放下来的
      for (let n = 0; n < 10; n++) one(86 + n * 25.4, 228 + (n % 2) * 5, PINK, 4.4, lerp(0.95, 0.3, k), now * 0.4); for (let n = 0; n < 34; n++) man(-30 + n * 14 + RND[n] * 8, 252 + RND[n + 40] * 20, 4.8, now, 0.9);
    },
    oracle({ now, s }) {
      sky(1); land(190); const t = ramp(s, 0.4, 4); haze(200, 214, 120, 80, 1.2 * t, AHITH); ahith(200, 214, 12, now); absalom(86, 236, 10, now, { crowned: 1 }); david(318, 236, 10, now, { a: 0.8 }); for (const [x, c] of [[86, ABSALOM], [318, GOLD]]) dots(curve([lerp(x, 200, 0.12), 230], [lerp(x, 200, 0.3), 196], [lerp(x, 200, 0.6), 190], [lerp(x, 200, 0.86), 208]), t, c, 11, 2.2); for (let n = 0; n < 26; n++) { const q = (now * 0.12 + RND[n]) % 1, a = -Math.PI * (0.1 + RND[n + 30] * 0.8); ell(200 + Math.cos(a) * (24 + q * 90), 206 + Math.sin(a) * (20 + q * 100), 1.8, 1.8); fill(`rgba(${AHITH},${t * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 12; n++) man(60 + n * 25, 262 + (n % 2) * 6, 4.6, now, 0.7);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
