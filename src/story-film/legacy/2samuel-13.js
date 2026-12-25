// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记下》第 13 章故事版的画面：他玛受害，押沙龙杀暗嫩，逃到基述。
// 光：大卫 = 金加一道窄金带，押沙龙 = 橙红，暗嫩 = 青，他玛 = 淡紫，约拿达 = 灰褐，王的别的儿子与仆人 = 蓝白，约押 = 紫红。上帝不画样子，只有光。
// 他玛受害那件事不画：只画一扇关上的门、一盏变暗的灯、平放在地上撕开的彩衣。暗嫩被杀 = 宴席上一盏光熄了，别的光散开。
// 第 14 到 18 章共用的布景也在这里：royal(K) 给出大卫王、耶路撒冷（大卫城，那时没有圣殿）、王宫的厅、门、骡子、平放的衣服、城门、旷野……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { gath } from './1samuel-27.js';
import { last } from './1samuel-30.js';
import { court } from './1samuel-18.js';
import { outlaw } from './1samuel-22.js';

export const ABSALOM = '255,150,90', JOAB = '196,120,150', AMNON = '110,200,190', TAMAR = '214,190,255', JONADAB = '178,160,140';
export const STONE = '222,204,170', WOOD = '196,150,100', EARTH = '214,176,130', BLOOD = '206,62,52', IRON = '190,202,226';
const RND = (() => { const r = seeded(2213); return Array.from({ length: 1600 }, () => r()); })();

export function royal(K) {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = gath(K), Q = last(K), C = court(K), O = outlaw(K), { box, crown, fade, haze, one, quad, shape, smoke } = S;
  const { rock, heap, rider, host, drop, dry, tamarisk, veil } = Q, { palace, robe, folded, arrow, sword, wallLamp } = C, { tree, vine, field } = O;
  /** 大卫王：金光，上沿一道窄金带。crowned 金带显出来几成 */
  const david = (x, y, r = 10, now = 0, { a = 1, crowned = 1 } = {}) => { haze(x, y, r * 7, r * 6, 0.5 * a); one(x, y, GOLD, r, a, now); if (crowned > 0.01) crown(x, y - r * 1.2, r / 8.5, crowned * a); };
  /** 押沙龙；王 crowned 是第 15 章起自己称王以后的金带 */
  const absalom = (x, y, r = 9, now = 0, { a = 1, crowned = 0 } = {}) => { haze(x, y, r * 6, r * 5, 0.4 * a, ABSALOM); one(x, y, ABSALOM, r, a, now); if (crowned > 0.01) crown(x, y - r * 1.2, r / 8.5, crowned * a); };
  const joab = (x, y, r = 9, now = 0, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, JOAB); one(x, y, JOAB, r, a, now); };
  const man = (x, y, r, now, a = 1, c = LAMP) => one(x, y, c, r, a, now);
  /** 一群人：在 (x, y) 附近散开，n 个 */
  const people = (x, y, rx, ry, n, now, { c = LAMP, r = 4, a = 1, seed = 0, jump = 0 } = {}) => { for (let m = 0; m < n; m++) { const q = RND[(m + seed) % 1600] * TAU, d = Math.sqrt(RND[(m + seed + 500) % 1600]); one(x + Math.cos(q) * rx * d, y + Math.sin(q) * ry * d - Math.abs(Math.sin(now * 4 + m * 1.7)) * jump, c, r * (0.85 + RND[(m + seed + 900) % 1600] * 0.3), a, now); } };
  /** 耶路撒冷（大卫城）：长条山冈上石墙围着的城，最高处是王宫。城门脚下的中间在 (x, y)，k=1 时宽约 340、高约 150 */
  const city = (x, y, k, now, lit = 0.8) => at(x, y, 0, () => { g.scale(k, k); haze(0, -70, 210, 110, 0.5 * lit); shape([[-250, 8], [-190, -14, -120, -50], [-40, -108, 40, -108], [110, -92, 170, -34], [210, -6, 260, 8]]); g.closePath(); fill('#17223f'); ink(PALE, 0.5, 1); S.village(-78, -30, 0.6, lit, now, 0.6); C.palace(62, -72, 0.66, now, lit); S.town(0, 0, 1, now, lit); });
  /** 王宫的厅：石墙，下半截镶着香柏木板；一级宽石台，后面挂一幅织花的幔子。地面 206，台在 dx */
  const hall = (now, { dx = 200, win = null, view = null, dark = 0 } = {}) => {
    S.room(now, { FY: 206, win, view: view ?? (() => sky(1)) }); for (let x = L; x < R; x += 17) box(x, 138, 16, 68, '#4a3428', WOOD, 0.35, 0.8); box(L, 133, R - L, 6, '#6a4a30', WOOD, 0.9, 1); // 香柏木
    if (dx !== null) { const V = () => { path([[dx - 74, 58], [dx + 74, 58]]); for (let n = 0; n <= 24; n++) g.lineTo(dx + 78 - n * 6.5, 126 + Math.sin(n * 1.3) * 3.4 - 14 * Math.sin((n / 24) * Math.PI)); g.closePath(); }; V(); fill('#4a2c50'); g.save(); V(); g.clip(); for (const [v, w, c] of [[64, 3, '#c99a44'], [96, 4, '#8a3c4a'], [103, 2, '#c99a44']]) box(dx - 90, v, 180, w, c); for (let n = -11; n <= 11; n++) { shape([[dx + n * 6.6, 56], [dx + n * 6.2 + 2, 92, dx + n * 7, 134]]); ink(n % 2 ? '18,12,34' : '226,176,214', n % 2 ? 0.7 : 0.3, 1.8); } g.restore(); V(); ink('226,176,214', 0.8, 1.1); for (const n of [-66, -22, 22, 66]) { ell(dx + n, 58, 3, 3); fill('#7a5a34'); ink(WOOD, 1, 1.2); } box(dx - 76, 204, 152, 9, '#59607c', STONE, 1, 1.2); box(dx - 88, 213, 176, 9, '#4a5170', STONE, 1, 1.2); }
    if (dark) { g.fillStyle = `rgba(6,9,22,${0.55 * dark})`; g.fillRect(L, -400, R - L, 1100); }
  };
  /** 一扇木门：门框两根方柱一根横梁，两块门板。底边中间在 (x, y)；open 开多少，lit 门里的光，bar 门闩横上几成 */
  const door = (x, y, w, h, { open = 0, lit = 1, bar = 0, c = '255,214,140' } = {}) => { box(x - w / 2, y - h, w, h, '#070b17'); if (lit > 0.01) box(x - w / 2, y - h, w, h, `rgba(${c},${0.75 * lit})`); const v = w * lerp(1, 0.16, open); box(x - w / 2, y - h, v, h, '#5c4028', WOOD, 1, 1.5); for (const q of [0.25, 0.5, 0.75]) seg(x - w / 2 + v * q, y - h + 2, x - w / 2 + v * q, y - 1, WOOD, 0.45, 1); for (const q of [0.24, 0.78]) { shape([[x - w / 2, y - h * q], [x - w / 2 + v * 0.5, y - h * q - 2.4, x - w / 2 + v, y - h * q + 1]]); ink('150,108,66', 1, 5); } for (const e of [-1, 1]) for (let m = 0, b = y; b > y - h + 4; m++) { const q = 13 + RND[m + (e > 0 ? 70 : 90)] * 9, d = 11 + RND[m + 110] * 8; g.beginPath(); g.roundRect(e > 0 ? x + w / 2 : x - w / 2 - d, Math.max(b - q, y - h), d, Math.min(q, b - y + h) - 0.8, 3.5); fill(m % 2 ? '#4a5272' : '#3f4766'); ink(STONE, 0.8, 1); b -= q; } g.beginPath(); g.roundRect(x - w / 2 - 20, y - h - 14, w + 40, 14, 5); fill('#565f80'); ink(STONE, 0.95, 1.3); if (bar > 0.01) { const x0 = lerp(x + w * 0.95, x - w / 2 - 9, bar); box(x0, y - h * 0.46, w + 18, 9, '#8a6a44', '255,226,170', 1, 1.6); for (const e of [-0.3, 0.3]) box(x + e * w - 4, y - h * 0.46 - 4, 8, 17, '#4a3424', WOOD, 1, 1.2); } };
  /** 平铺在地上的一块彩条布，从斜上方看：前宽后窄，两头有穗。tear 从后边往前撕开几成。不画袖子和领口，免得像一个人。中间在 (x, y) */
  const flatRobe = (x, y, k, { tear = 0, c = ['#7a4a8e', '#b0566a', '#4c64b8', '#c99a44', '#3f8a7a'], line = '236,216,255', a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); const T = [[0, -30], [-4, -20], [3, -11], [-3, -2], [3, 7], [-1, 16]], half = (e) => { const P = () => { path([[e * (tear * 15) + T[0][0], -30], [e * 58, -30 + e * 2], [e * 84, 34 + e * 3], [0, 34], ...T.slice().reverse().map(([u, v]) => [u + e * tear * 15 * ((16 - v) / 46) ** 0.8, v])]); g.closePath(); }; P(); fill(c[0]); g.save(); P(); g.clip(); for (let n = 0; n < 9; n++) { const v = -30 + n * 7.6; seg(-90, v + (v * 2) / -40, 90, v + 3, `${['176,86,106', '201,154,68', '76,100,184', '63,138,122'][n % 4]}`, c[1] === '#b0566a' ? 0.95 : 0, 2.6); box(-90, v + 2, 180, 1.3, c[1 + (n % (c.length - 1))]); } for (let n = 1; n < 6; n++) { shape([[e * n * 11, -32], [e * n * 12.4 + 2, 4, e * n * 15.6, 38]]); ink('20,16,40', 0.4, 1); } g.restore(); P(); ink(line, 1, 1.4); for (let n = 0; n < 11; n++) seg(e * (3 + n * 7.8), 34 + (n * e * 3) / 10, e * (3.4 + n * 8.1), 40 + (n * e * 3) / 10, GOLD, 0.95, 1.1); }; half(-1); half(1); if (tear > 0.3) for (const [u, v] of [[-6, -14], [-3, 2]]) seg(u, v, u + 6, v + 2, line, 0.7 * tear, 0.9); }));
  /** 骡子，头朝 dir，蹄在 y：腿比驴长，耳朵短一点，背上一块红毯。run 跑几成 */
  const mule = (x, y, k, dir, now, { walk = 0, run = 0, a = 1 } = {}) => fade(a, () => at(x, y - Math.abs(Math.sin(now * 9 + x * 0.01)) * 4 * run, 0, () => { g.scale(k * dir, k); const c = '#6a5548', q = '236,212,186', sp = run ? 10 : 5; for (const [e, ph, d] of [[-24, 0, 0], [-17, 2.2, 1], [15, 1.1, 0], [22, 3.3, 1]]) { const w = Math.sin(now * sp + ph) * (5 * walk + 13 * run), kx = e + w * 0.5; path([[e, -28], [kx + (e < 0 ? -2 : 2), -14], [e + w, 0]]); ink(q, 1, 4.6); path([[e, -28], [kx + (e < 0 ? -2 : 2), -14], [e + w, -1]]); ink('92,70,58', 1, 2.3); } shape([[-31, -50], [-10, -56, 18, -52], [31, -46, 28, -33], [6, -23, -20, -28], [-35, -34, -31, -50]]); g.closePath(); fill(c); ink(q, 1, 1.5);
    at(21, -48, run * 0.15, () => { shape([[-5, 7], [2, -14, 13, -28], [21, -33, 28, -24], [40, -13], [39, -5, 31, -6], [20, -13, 13, 8]]); g.closePath(); fill(c); ink(q, 1, 1.5); for (const e of [0, 6]) { shape([[13 + e, -27], [8 + e, -38, 11 + e, -43], [17 + e, -38, 18 + e, -28]]); g.closePath(); fill(c); ink(q, 1, 1.2); } for (let n = 0; n < 6; n++) seg(n * 2.1, -7 - n * 3.6, n * 2.1 - 4, -9 - n * 3.6, '60,44,40', 1, 1.8); ell(24, -20, 1.4, 1.4); fill('#1a1420'); path([[30, -22], [34, -8]]); ink(BLOOD, 1, 1.4); path([[32, -14], [14, -6], [-2, -4]]); ink(BLOOD, 0.9, 1.2); });
    shape([[-31, -48], [-41, -40, -38, -20]]); ink(q, 1, 2); shape([[-14, -55], [0, -57, 12, -54], [13, -44, 11, -35], [0, -32, -14, -36], [-16, -46, -14, -55]]); g.closePath(); fill('#7a3038'); ink('246,180,150', 1, 1.2); for (let n = 0; n < 6; n++) seg(-12 + n * 4.6, -35, -12 + n * 4.6, -31, GOLD, 0.95, 1); }));
  /** 骑骡子的人：鞍子上方一点光 */
  const onMule = (x, y, k, dir, c, now, o = {}) => { mule(x, y, k, dir, now, o); one(x, y - 74 * k, c, (o.r ?? 7.5) * k, o.a ?? 1, now); };
  /** 平底的陶煎盘，里面叠着三块饼（n 是 0 就空着）；热气 hot */
  const pan = (x, y, k, now, { n = 2, hot = 0, rise = 1, rot = 0 } = {}) => { at(x, y, rot, () => { g.scale(k, k); shape([[-27, -7], [-25, 2, -17, 2], [17, 2], [25, 2, 27, -7]]); g.closePath(); fill('#6a4230'); ink('240,190,146', 1, 1.4); ell(0, -7, 27, 7.4); fill('#3a2420'); ink('240,190,146', 1, 1.4); if (n) for (const [u, v] of [[-9, -8], [9, -8], [1, -14]]) S.loaf(u, v * rise, 10.5 * (0.5 + 0.5 * rise)); }); if (hot > 0.01) smoke(x, y - 14 * k, 54 * k, now, hot * 0.8, 0.8); };
  /** 剪下来的羊毛，一堆，n 堆了几成 */
  const fleece = (x, y, k, n = 1) => at(x, y, 0, () => { g.scale(k, k); const P = [[-30, -8], [0, -8], [30, -8], [-16, -22], [15, -22], [0, -35]]; P.forEach(([u, v], m) => { const q = cl(n * P.length - m); if (q < 0.03) return; fade(q, () => { for (const pass of [0, 1]) for (let j = 0; j < 9; j++) { const t = (j / 9) * TAU; ell(u + Math.cos(t) * 12, v + Math.sin(t) * 6, 6.6, 6); if (pass) fill('#b9c4e0'); else ink('242,246,255', 1, 1.8); } ell(u, v, 12, 7); fill('#b9c4e0'); for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(u - 9 + j * 4.6, v - 2 + (j % 2) * 5, 3.2, Math.PI, TAU); ink('110,126,166', 0.7, 0.9); } }); }); });
  /** 旷野与犹大山地：远山一层，路从 P 走；gy 地平线 */
  const hillside = (gy, now, k = 0.35) => { S.day(k); S.land(gy); S.tufts(gy + 16, 78, now, 44, '176,188,140'); };
  /** 说话：一把细点从说话的人那里散出去（不画弯线，弯线会被看成虫子） */
  const say = (x, y, dir, now, c = LAMP, a = 1, reach = 70, r0 = 14, wide = 0.45) => { for (let n = 0; n < 22; n++) { const q = (now * 0.3 + n * 0.618) % 1, d = r0 + 4 + q * reach, e = dir + (((n * 7) % 11) / 5 - 1) * wide * 0.8; ell(x + Math.cos(e) * d, y + Math.sin(e) * d, 1.9 - q * 0.6, 1.9 - q * 0.6); fill(`rgba(${c},${a * Math.sin(Math.PI * Math.min(1, q + 0.08))})`); } };
  return { ...S, absalom, arrow, city, david, door, drop, dry, field, flatRobe, fleece, folded, hall, heap, hillside, host, joab, man, mule, onMule, palace, pan, people, rider, robe, rock, sword, tamarisk, tree, veil, vine, wallLamp, say };
}

export const BEATS = [
  { at: '大卫的另一个儿子暗嫩爱上了她', set: 'family', dur: 7, p: {} },
  { at: '急得病了', set: 'ill', dur: 7, p: {} },
  { at: '暗嫩有个朋友叫约拿达', set: 'friend', dur: 6.5, p: {} },
  { at: '约拿达教他', set: 'plan', dur: 7.5, p: {} },
  { at: '大卫就派人去叫他玛', set: 'ask', dur: 7.5, p: {} },
  { at: '她拿了面团', set: 'bake', dur: 8, p: {} },
  { at: '他却不肯吃', set: 'sendout', dur: 7, p: {} },
  { at: '暗嫩叫她把饼拿到内室来', set: 'inner', dur: 7, p: {} },
  { at: '不要做这件丑事', set: 'plead', dur: 7, p: {} },
  { at: '他不肯听她的话', set: 'shut', dur: 7.5, p: {} },
  { at: '暗嫩非常恨她', set: 'hate', dur: 7, p: {} },
  { at: '在她后面把门闩上', set: 'bolt', dur: 7, p: {} },
  { at: '她身上穿着彩衣', set: 'robe', dur: 8, p: {} },
  { at: '她把手放在头上', set: 'cry', dur: 7.5, p: {} },
  { at: '孤孤单单地住在押沙龙的家里', set: 'alone', dur: 7.5, p: {} },
  { at: '非常愤怒', set: 'anger', dur: 6.5, p: {} },
  { at: '好话坏话一句也没有说', set: 'mute', dur: 7, p: {} },
  { at: '为押沙龙剪羊毛', set: 'shear', dur: 7.5, p: {} },
  { at: '押沙龙请王和臣仆都去', set: 'invite', dur: 7, p: {} },
  { at: '押沙龙又求王让暗嫩去', set: 'ride', dur: 7.5, p: {} },
  { at: '押沙龙吩咐他的仆人', set: 'order', dur: 7, p: {} },
  { at: '仆人照他的话', set: 'feast', dur: 8, p: {} },
  { at: '骑上自己的骡子逃走了', set: 'flee', dur: 7, p: {} },
  { at: '一个也没剩下', set: 'rumor', dur: 7.5, p: {} },
  { at: '只有暗嫩一个人死了', set: 'only', dur: 7.5, p: {} },
  { at: '守望的少年人抬起眼睛', set: 'watch', dur: 7.5, p: {} },
  { at: '哭得非常厉害', set: 'weep', dur: 7, p: {} },
  { at: '押沙龙逃到基述', set: 'geshur', dur: 8, p: {} },
  { at: '心里渴望出去', set: 'long', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, path, rage, ring, seg, sky } = K;
  const S = royal(K), { sheep, absalom, booth, bowl, box, circlet, city, curve, david, day, door, dots, drop, fade, fire, flatRobe, fleece, hall, haze, hillside, house, lamp, land, loaf, man, mat, mule, onMule, one, out, pan, people, prints, road, room, sack, say, shape, skin, smoke, tent, tufts, vision, village, wallLamp, wisp } = S;
  const amnon = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, AMNON); one(x, y, AMNON, r, a, now); };
  const tamar = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.45 * a, TAMAR); one(x, y, TAMAR, r, a, now); };
  const friend = (x, y, r, now, a = 1) => one(x, y, JONADAB, r, a, now);
  /** 暗嫩家里：地上一张草席；内室的门在右边 dx */
  const home = (now, { dx = null, open = 0, lit = 0, bar = 0, glow = 1, mx = 104 } = {}) => { room(now, { FY: 206 }); wallLamp(40, 120, now, glow); if (dx !== null) door(dx, 206, 58, 118, { open, lit, bar }); if (mx !== null) mat(mx, 256, 92); };
  /** 宴席：一张长席子，碗、饼、酒袋 */
  const spread = (now) => { mat(200, 252, 150); for (const [x, y] of [[96, 236], [160, 244], [236, 236], [300, 244]]) bowl(x, y, 0.9); for (const [x, y] of [[126, 246], [200, 234], [268, 247], [212, 247]]) loaf(x, y, 9); };
  return {
    family({ now, s }) {
      hall(now, { win: 344 }); david(200, 160, 12, now); const t = ramp(s, 0.2, 2.4), k = ramp(s, 3, 6), X = [[96, 236, AMNON], [262, 240, ABSALOM], [312, 236, TAMAR]]; for (const [x, y, c] of X) dots(curve([200, 176], [200, 205], [x, 200], [x, y - 14]), t, GOLD, 12, 1.4); amnon(96, 236, 9.5, now, t); absalom(262, 240, 9.5, now, { a: t }); tamar(312, 236, 9, now, t); dots(curve([108, 232], [150, 214], [220, 214], [298, 230]), k, AMNON, 20, 2); haze(312, 236, 60, 50, 0.5 * k, AMNON);
    },
    ill({ now, s }) {
      const t = ramp(s, 0.6, 5.6); room(now, { FY: 206, win: 296, view: () => { sky(1); } }); wallLamp(60, 118, now, 1 - 0.5 * t); mat(134, 256, 104); amnon(142, 226, lerp(11, 6.6, t), now, lerp(1, 0.62, t)); jar(40, 252, 34); bowl(238, 254, 0.9); haze(296, 100, 40, 40, 0.7, TAMAR); vision(290, 176, 46, 32, ramp(s, 1.4, 3), () => { g.fillStyle = '#1c2446'; g.fillRect(200, 100, 200, 140); tamar(lerp(276, 312, t), 176, 7.5, now); }); S.wisp(154, 218, 258, 182, ramp(s, 1, 2.6), AMNON, 20); // 总想着她，自己一点点暗下去
    },
    friend({ now, s }) {
      home(now, { dx: 326, open: 1, lit: 0.5 }); amnon(116, 226, 7.5, now, 0.75); const t = ramp(s, 0.2, 3), x = lerp(326, 200, t); prints((q) => [lerp(330, x + 8, q), 244], t, JONADAB, 1.2, 0.12); friend(x, 218, 9.5, now); say(x, 218, Math.PI, now, JONADAB, ramp(s, 3, 3.8), 46, 14, 0.45); jar(262, 250, 30);
    },
    plan({ now, s }) {
      home(now, { dx: null }); amnon(84, 230, 7.5, now, 0.8); friend(140, 222, 9.5, now); const t = ramp(s, 0.8, 2.6), k = ramp(s, 3, 6); wisp(148, 212, 214, 150, t, JONADAB, 16); vision(270, 124, 100, 66, t, () => { g.fillStyle = '#1b2344'; g.fillRect(120, 30, 300, 200); pan(256, 160, 1.3, now, { hot: 0.8 }); tamar(lerp(350, 316, k), 118, 9, now); amnon(204, 146, 6.5, now, 0.8); dots(curve([246, 134], [234, 118], [220, 122], [208, 136]), k, GOLD, 7, 1.9); }); // 他画给暗嫩看的打算：她做饼，他从她手里接
    },
    ask({ now, s }) {
      home(now, { dx: 326, open: 1, lit: 0.8 }); amnon(96, 230, 7.5, now, 0.75); david(210, 206, 12, now); say(96, 230, -0.2, now, AMNON, 1 - ramp(s, 3.4, 4.2), 60, 14, 0.4); const t = ramp(s, 3.6, 7), x = lerp(236, 330, t), y = lerp(238, 214, t); prints((q) => [lerp(236, x, q), lerp(248, 226, q)], t, LAMP, 1, 0.12); man(x, y, 6.5, now, 1 - 0.5 * ramp(s, 6, 7)); // 王派人出门去叫她
    },
    bake({ now, s }) {
      room(now, { FY: 196 }); wallLamp(60, 112, now, 1); const t = ramp(s, 0.4, 3.4), k = ramp(s, 4, 7); sack(48, 250, 1.3); jar(92, 252, 34); for (const x of [214, 250, 286]) { g.beginPath(); g.roundRect(x - 9, 236, 18, 14, 5); fill('#46506c'); ink(STONE, 1, 1.1); } fire(232, 250, 0.7, now, 1); fire(268, 250, 0.7, now + 2, 1); pan(250, 236, 1.7, now, { n: t > 0.98 ? 2 : 0, hot: k, rise: lerp(0.55, 1, k) }); // 石头支着陶煎盘
      if (t <= 0.98) for (const e of [-1, 1]) loaf(lerp(148, 250 + e * 20, t), lerp(234, 222, t) - Math.sin(t * Math.PI) * 46, 12); ell(148, 248, 32, 7); fill('#5a4030'); ink(WOOD, 1, 1.3); if (t < 0.4) { ell(148, 240 + Math.sin(now * 5) * 1.6, 20, 9 - Math.sin(now * 5) * 2); fill('#d9c9a0'); ink('255,244,214', 1, 1.2); } tamar(176, 168, 11, now); amnon(362, 236, 7, now, 0.7);
    },
    sendout({ now, s }) {
      home(now, { dx: 326, open: 1, lit: 0.6 }); pan(168, 250, 1, now, { hot: 0.6 }); amnon(86, 226, lerp(7.5, 9.5, ramp(s, 0.4, 2)), now); tamar(214, 212, 9.5, now); say(86, 226, -0.1, now, AMNON, 1 - ramp(s, 5, 6.4), 70, 16, 0.5); for (let n = 0; n < 6; n++) { const t = ramp(s, 1 + n * 0.45, 3.8 + n * 0.5), x = lerp(236 + n * 14, 330, t), y = lerp(236 + (n % 2) * 16, 206, t); man(x, y, 6.4 * lerp(1, 0.8, t), now, 1 - ramp(t, 0.8, 1)); } // 一个个都从门口出去了
    },
    inner({ now, s }) {
      const t = ramp(s, 0.4, 5); home(now, { dx: 300, open: 1, lit: 0.22, mx: null }); amnon(306, 176, 7.5, now, 0.8); const x = lerp(92, 236, t), y = lerp(222, 210, t); prints((q) => [lerp(60, x, q), 246], t, TAMAR, 1.2, 0.1); tamar(x - 12, y - 14, 10, now); pan(x + 22, y + 16, 0.85, now, { hot: 0.7 });
    },
    plead({ now, s }) {
      const t = ramp(s, 1, 6); home(now, { dx: 262, open: lerp(0.9, 0.12, t), lit: 0.3, mx: null }); tamar(274, 170, 9, now, 1 - ramp(s, 2, 5)); pan(170, 250, 0.9, now, { hot: 0.2 * (1 - t) }); jar(70, 250, 36); // 门在一点点合上
    },
    shut({ now, s }) {
      const t = ramp(s, 0.8, 6); room(now, { FY: 206 }); door(200, 206, 76, 134, { open: 0, lit: 0 }); g.fillStyle = `rgba(5,8,20,${0.62 * t})`; g.fillRect(L, -400, R - L, 1100); wallLamp(92, 116, now, lerp(1, 0.16, t), 1.4); if (t > 0.7) smoke(106, 100, 44, now, (t - 0.7) * 2, 0.5); seg(163, 206, 237, 206, TAMAR, 0.6 * (1 - 0.7 * t), 2.6); // 只有一扇关上的门，和一盏暗下去的灯
    },
    hate({ now, s }) {
      home(now, { dx: 326, open: 0.15, lit: 0.3, mx: null, glow: 0.5 }); const t = ramp(s, 0.6, 5), x = 128; haze(x, 204, 60, 50, 0.9 * (1 - t), '255,170,190'); haze(x, 204, lerp(20, 150, t), lerp(20, 104, t), 1.3 * t, BLOOD); smoke(x - 14, 200, 90 * t, now, t, 1.6); smoke(x + 16, 204, 70 * t, now + 3, t, 1.4); amnon(x, 204, lerp(8, 11, t), now); one(x, 204, '236,84,60', 9 * t, 0.85 * t, now); tamar(lerp(236, 270, t), 226, 8.5, now, 0.85); // 先前那点暖色没有了，烧成一大片红
    },
    bolt({ now, s }) {
      sky(0.8); box(L, 0, R - L, 222, '#222a48'); for (let y = 8, m = 0; y < 222; y += 15, m++) { seg(L, y, R, y, STONE, 0.18, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, y + 15, STONE, 0.13, 0.6); } S.ground(222, '#1b2240'); const t = ramp(s, 0.2, 1.8), k = ramp(s, 2.2, 4.4); door(140, 222, 84, 146, { open: 0.7 * (1 - t), lit: 0.6 * (1 - t), bar: k }); man(222, 190, 7, now, 0.9); const x = lerp(236, 318, ramp(s, 0.4, 6)); prints((q) => [lerp(200, x, q), 252], 1, TAMAR, 1.2, 0.16); tamar(x, 224, 10, now); drop(x + 8, 236, 262, now, k); // 门在她后面闩上了
    },
    robe({ now, s }) {
      sky(0.7); S.ground(120, '#1f2442'); village(70, 122, 0.5, 0.4, now, 0.2); const t = ramp(s, 1.4, 5.4); flatRobe(158, 194, 1.24, { tear: t }); tamar(342, 168, 10, now, 0.9); drop(350, 180, 222, now, t); for (let n = 0; n < 46; n++) { const q = (now * 0.12 + RND[n]) % 1, x = 292 + RND[n + 50] * 96 + Math.sin(now + n) * 3; ell(x, lerp(96, 246, q), 1.7, 1.2); fill(`rgba(196,196,206,${0.9 * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 60 * t; n++) { ell(340 + (RND[n + 200] - 0.5) * 96, 250 + (RND[n + 300] - 0.5) * 16, 2, 1.2); fill('rgba(176,176,190,0.75)'); } // 彩衣平放在地上，撕开了；灰落下来
    },
    cry({ now, s }) {
      sky(0.9); land(150); for (const [x, k, l] of [[36, 1.2, 0], [150, 1.05, 0.5], [268, 1.2, 0], [390, 1.1, 0.5], [-90, 1.1, 0.5], [510, 1.2, 0]]) house(x, 196, k, now, { lit: l }); S.ground(196, '#1d2440'); const t = ramp(s, 0.2, 7), x = lerp(80, 290, t); prints((q) => [lerp(-60, x, q), 254 + Math.sin(q * 9) * 2], 1, TAMAR, 1.2, 0.05); tamar(x, 224, 10.5, now); say(x, 224, -1.57, now, TAMAR, 1, 74, 12, 1.1); say(x, 224, -1.3, now + 1.3, TAMAR, 0.8, 60, 12, 1.4); drop(x - 8, 236, 252, now); drop(x + 9, 236, 252, now + 1.6);
    },
    alone({ now, s }) {
      const t = ramp(s, 0.6, 6); sky(1); land(190); house(206, 246, 2.5, now, { lit: lerp(0.8, 0.12, t), stair: -1 }); g.fillStyle = 'rgba(8,11,26,1)'; g.fillRect(272, 158, 28, 24); box(272, 158, 28, 24, null, GOLD, 0.8, 1.4); tamar(286, 171, 6.4, now, lerp(1, 0.72, t)); absalom(lerp(150, 120, t), 232, 10, now); tufts(252, 30, now, 26); // 她一个人在窗里，别处的灯都暗了
    },
    anger({ now, s }) {
      hall(now); const t = ramp(s, 0.4, 3); haze(200, 172, 150, 110, 1.1 * t, BLOOD); fade(t, () => { rage(200, 172, 1); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + 0.1, k = 34 + 13 * Math.abs(Math.sin(now * 2.6 + n * 1.9)); seg(200 + Math.cos(a) * 24, 172 + Math.sin(a) * 24, 200 + Math.cos(a) * k, 172 + Math.sin(a) * k, '240,130,96', 0.95, 2); } }); david(200, 172, lerp(11, 14, t), now); for (const [x, y] of [[60, 236], [92, 250], [308, 250], [342, 236]]) man(lerp(x, x + (x < 200 ? -14 : 14), t), y, 6.4, now, 0.8);
    },
    mute({ now, s }) {
      day(0.35); land(150); city(320, 170, 0.5, now, 0.7); road((q) => [lerp(-60, 460, q), 232], 60, 60); const t = ramp(s, 0.2, 5.6), a = lerp(330, 86, t), b = lerp(60, 292, t); prints((q) => [lerp(400, a, q), 246], t, AMNON, 1.1, 0.07); prints((q) => [lerp(0, b, q), 258], t, ABSALOM, 1.1, 0.07); amnon(a, 216, 9.5, now); absalom(b, 230, 10.5, now); const k = ramp(s, 2.6, 5.6); haze(b, 230, 44, 36, 1.5 * k, BLOOD); one(b, 230, '255,90,56', 10.5, 0.8 * k, now); // 走过去，没有一句话；心里那点火越来越红
    },
    shear({ now, s }) {
      hillside(150, now, 0.55); const t = ramp(s, 0.4, 7); booth(330, 176, 1.5, 0.6); booth(396, 184, 1.3, 0.6); for (const [x, y, k, m] of [[36, 204, 0.9, 1], [84, 192, 0.8, 2], [66, 240, 1.05, 3], [128, 222, 1, 4], [-20, 226, 1, 5], [-80, 210, 0.9, 6]]) sheep(x, y, k, 1 + m, 0.5 + 0.5 * Math.sin(now * 0.5 + m)); fleece(258, 252, 1.25, 0.15 + 0.85 * t); man(190, 214, 7, now); man(200, 244, 7, now); man(322, 236, 7, now); absalom(330, 206, 10, now); // 羊毛一卷卷堆起来
    },
    invite({ now, s }) {
      hall(now, { dx: 280 }); david(280, 168, 12, now); const t = ramp(s, 0.2, 2), k = ramp(s, 4, 6.4), x = lerp(20, 128, t); prints((q) => [lerp(-20, x - 8, q), 254], t, ABSALOM, 1.2, 0.12); absalom(x, 226, 10.5, now); say(x, 226, -0.35, now, ABSALOM, t * (1 - k), 84, 16, 0.45); for (let n = 0; n < 22; n++) { const q = (now * 0.24 + RND[n]) % 1, [u, v] = curve([266, 160], [220, 130], [150, 150], [x, 212])(q); ell(u + (RND[n + 30] - 0.5) * 18, v + (RND[n + 60] - 0.5) * 14, 1.8, 1.8); fill(`rgba(${GOLD},${k * Math.sin(Math.PI * q)})`); } haze(x, 226, 60, 50, 0.7 * k); // 王不动，只给他祝福
    },
    ride({ now, s }) {
      hillside(156, now, 0.5); city(372, 172, 0.52, now, 0.7); road((q) => [lerp(470, -70, q), lerp(222, 246, q)], 54, 60); const t = ramp(s, 0, 7.5), w = t < 1 ? 1 : 0; [[0, AMNON, 1.08], [82, LAMP, 0.92], [150, LAMP, 0.9], [216, LAMP, 0.86], [278, LAMP, 0.84]].forEach(([d, c, k], n) => onMule(lerp(260, 72, t) + d, 252 - n * 4, k, -1, c, now + n, { walk: w, r: n ? 6.6 : 9 })); // 暗嫩在最前面，王的儿子们都去了
    },
    order({ now, s }) {
      sky(1); land(170); booth(318, 194, 2.1, 1); haze(318, 180, 100, 60, 0.8); for (const [x, y] of [[286, 212], [318, 220], [350, 212]]) man(x, y, 5, now, 0.8); jar(256, 214, 24); const t = ramp(s, 1.6, 5); absalom(84, 206, 11.5, now); say(84, 206, 0.35, now, ABSALOM, 1 - 0.6 * t, 56, 16, 0.6); for (let n = 0; n < 5; n++) { const x = 124 + n * 27, y = 222 + (n % 2) * 12 - 5 * t; man(x, y, 7, now); if (n % 2 === 0) S.sword(x - 16, 262, 0.62, 1.45); } // 他们都听见了，手边的剑
    },
    feast({ now, s }) {
      sky(1); g.fillStyle = '#2a2234'; g.fillRect(L, 0, R - L, 176); for (let x = L; x < R; x += 36) seg(x, 0, x + 3, 176, '170,150,146', 0.35, 1); for (const x of [40, 360]) { box(x - 4, 0, 8, 178, '#6a4a30', WOOD, 1, 1.2); lamp(x + 2, 96, now, 1, 1.1); } S.ground(176, '#241f34'); spread(now); const t = ramp(s, 1.6, 3), k = ramp(s, 3, 7), C0 = [200, 206]; out(200, 206, 10.5, AMNON, t); amnon(200, 206, 10.5, now, 1 - t); if (t > 0.5) smoke(200, 200, 60, now, 0.8 * t, 0.5); // 当中一盏光熄了，别的光往四面散开
      for (let n = 0; n < 10; n++) { const a = Math.PI * (0.08 + n * 0.205), d = 1 + k * 1.5, x = C0[0] + Math.cos(a) * 108 * d, y = 210 - Math.sin(a) * 26 + (Math.sin(a) < 0 ? 24 : 0) - k * 10; man(x, y, 7, now, 1 - 0.35 * k); } if (k > 0.05) { bowl(160, 262, 0.8); jar(258, 268, 24); }
    },
    flee({ now, s }) {
      sky(0.9); land(160); booth(40, 184, 1.3, 0.8); haze(40, 176, 60, 40, 0.8, BLOOD); road((q) => [lerp(-60, 460, q), 236], 60, 60); const t = ramp(s, 0, 7); S.dust(-60, 300, 262, 24, now, 0.7, 40); [[0, 248, 0.95], [-78, 236, 0.82], [-142, 256, 0.92], [-208, 238, 0.8], [96, 238, 0.84]].forEach(([d, y, k], n) => onMule(lerp(70, 260, t) + d, y, k, 1, LAMP, now + n * 0.7, { run: t < 1 ? 1 : 0.55, r: 7 }));
    },
    rumor({ now, s }) {
      hall(now, { dx: null, dark: 0.5 }); const t = ramp(s, 0.4, 2), k = ramp(s, 3, 6); vision(258, 96, 116, 56, t, () => { g.fillStyle = '#181526'; g.fillRect(120, 20, 280, 160); for (let n = 0; n < 9; n++) { const x = 178 + (n % 5) * 40 + (n > 4 ? 20 : 0), y = n > 4 ? 114 : 82, q = ramp(s, 1.2 + n * 0.16, 2 + n * 0.16); man(x, y, 7, now, 1 - q); out(x, y, 7, n ? LAMP : AMNON, q); } }); david(126, lerp(196, 246, k), lerp(12, 9, k), now, { a: lerp(1, 0.7, k), crowned: 1 - k }); fade(k, () => circlet(178, 262, 1.4)); flatRobe(292, 240, 0.5, { tear: k, c: ['#5a3c7a', '#6a4a8e', '#5a3c7a', '#c99a44', '#6a4a8e'], a: ramp(s, 2.6, 3.6) }); // 误传：全都死了。王倒在地上，衣服撕开
    },
    only({ now, s }) {
      hall(now, { dx: null, dark: 0.4 }); const t = ramp(s, 0.8, 4.6); vision(258, 96, 116, 56, 1, () => { g.fillStyle = '#181d38'; g.fillRect(120, 20, 280, 160); for (let n = 0; n < 9; n++) { const x = 178 + (n % 5) * 40 + (n > 4 ? 20 : 0), y = n > 4 ? 114 : 82, q = n ? ramp(s, 1 + n * 0.34, 1.7 + n * 0.34) : 0; out(x, y, 7, n ? LAMP : AMNON, 1 - q); man(x, y, 7, now, q); } }); david(92, 240, lerp(9, 10.5, t), now, { a: lerp(0.7, 0.95, t), crowned: 0 }); circlet(48, 262, 1.4); friend(186, 222, 9.5, now); say(186, 222, Math.PI - 0.2, now, JONADAB, 1, 50, 14, 0.4); // 别的光一盏盏又亮了，只有一圈空着
    },
    watch({ now, s }) {
      day(0.5); land(196); S.hill(300, 86, 220, 220, '#243058'); const P = curve([470, 118], [350, 120], [330, 190], [120, 236]); road(P, 16, 44); const t = ramp(s, 0.2, 7); for (let n = 0; n < 16; n++) { const q = lerp(0, 0.9, t) - n * 0.05; if (q < 0) continue; const [x, y] = P(q); man(x, y - 6 + (n % 2) * 4, lerp(3.4, 6, q), now); } const stones = (x0, x1, y0, sd) => { for (let y = y0, m = 0; y < 310; y += 15, m++) for (let x = x0, n = 0; x < x1; n++) { const w = Math.min(x1 - x, 17 + RND[(n * 7 + m * 31 + sd) % 900] * 14); g.beginPath(); g.roundRect(x, y, Math.max(1, w - 0.9), 14.2, 4.5); fill((n + m) % 2 ? '#39425f' : '#434d6c'); ink(STONE, 0.75, 0.9); x += w; } }; stones(-430, 40, 168, 5); stones(16, 122, 124, 60); box(8, 116, 122, 8, '#6a4a30', WOOD, 1, 1.4); for (const x of [22, 116]) seg(x, 116, x, 60, WOOD, 1, 4); shape([[8, 60], [68, 52, 130, 60], [128, 66], [68, 58, 10, 66]]); g.closePath(); fill('#7a5a34'); ink(WOOD, 1, 1.4); man(70, 94, 7.5, now); const k = ramp(s, 0.6, 2.4); dots((q) => [lerp(84, 230, q), lerp(92, 150, q)], k * (1 - ramp(s, 4, 5)), LAMP, 14, 1.4);
    },
    weep({ now, s }) {
      hall(now, { dx: 200, dark: 0.55 }); const t = ramp(s, 0.2, 3); david(200, 194, 11, now, { a: 0.9, crowned: 0 }); drop(192, 208, 240, now); drop(209, 208, 240, now + 1.7); for (let n = 0; n < 9; n++) { const e = n % 2 ? 1 : -1, d = 40 + Math.floor(n / 2) * 30, x = 200 + e * lerp(d + 160, d, t), y = 226 + (n % 3) * 13; man(x, y, 7, now); drop(x + 7, y + 9, y + 34, now + n * 0.77, t); } drop(196, 208, 246, now + 0.9, t); drop(205, 208, 246, now + 2.6, t);
    },
    geshur({ now, s }) {
      sky(0.9); land(146); S.hill(330, 92, 150, 158, '#223056'); village(330, 96, 0.42, 0.8, now, 0.6); shape([[140, 176], [146, 160, 182, 162], [214, 154, 246, 160], [292, 164, 282, 180], [270, 196, 226, 192], [168, 200, 140, 176]]); g.closePath(); fill('#23507a'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 6; n++) seg(158 + n * 14 + Math.sin(now + n) * 4, 168 + (n % 3) * 7, 182 + n * 14 + Math.sin(now + n) * 4, 168 + (n % 3) * 7, LAMP, 0.45, 0.9); tufts(200, 76, now, 40); city(10, 262, 0.42, now, 0.5); const P = curve([44, 262], [180, 270], [370, 240], [326, 122]), t = ramp(s, 0.2, 7); road(P, 26, 9); prints(P, t, ABSALOM, 1, 0.05); const [x, y] = P(t); onMule(x, y + 4, lerp(0.95, 0.42, t), t > 0.75 ? -1 : 1, ABSALOM, now, { walk: t < 1 ? 1 : 0, r: 10 }); // 绕过加利利湖，到东北边去
    },
    long({ now, s }) {
      const t = ramp(s, 0.6, 7); sky(1); land(176); S.hill(352, 128, 120, 190, '#223056'); village(352, 132, 0.3, 0.7, now, 0.6); absalom(352, 92, 5.4, now); box(L, 214, 210 - L, 100, '#33406a', STONE, 1, 1.6); for (let y = 228, m = 0; y < 300; y += 14, m++) { seg(L, y, 210, y, STONE, 0.28, 0.7); for (let x = L + (m % 2) * 15; x < 210; x += 30) seg(x, y, x, y + 14, STONE, 0.2, 0.6); } box(L, 200, 214 - L, 9, '#46547c', STONE, 1, 1.4); jar(42, 200, 32); david(140, 176, 12, now); wisp(154, 170, 344, 98, t, GOLD, 60); for (let n = 0; n < 3; n++) { const q = ramp(s, 1 + n * 1.7, 2.4 + n * 1.7), x = 236 + n * 26; S.tree(x, 262, 0.62, now, 0.35 + 0.65 * q); for (let m = 0; m < 5; m++) { ell(x - 9 + m * 4.4, 262 - 40 - (m % 2) * 7, 1.7, 1.7); fill(`rgba(255,190,110,${q})`); } } // 三棵树，一年结一次果子：三年
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
