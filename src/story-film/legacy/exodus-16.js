// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 16 章故事版的画面：旷野里没有吃的、云里的荣耀、鹌鹑、吗哪、安息日、四十年。
// 摩西 金加一根杖，亚伦 橙，以色列人 蓝白，长老与首领 稍大的蓝白。上帝没有样子：只有云，和云里透出来的暖光。吗哪 = 一片片白的薄片（像霜）。
// 旷野、长帐篷、罐子从 exodus-1.js 来。第 17、18、19 章共用的布景在这里：wildProps(K) 给出 云 cloud、营地 camp、敞口陶盆 bowl、火堆 fire、火上的锅 cauldron、鹌鹑 quail、地上的人 crowd。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, MUD, REED, SAND, STRAW, WOOD, exodusProps } from './exodus-1.js';

const WHITE = '244,240,226', ROT = '150,132,72';
const RND = (() => { const r = seeded(1607); return Array.from({ length: 1200 }, () => r()); })();
// 散在地上的位置：彼此隔开。[横 L…R, 深 0…1]
const spread = (n, gap, seed) => { const r = seeded(seed), out = []; for (let m = 0; m < 9000 && out.length < n; m++) { const p = [L + r() * (R - L), r()]; if (out.every(([a, b]) => Math.hypot((a - p[0]) / gap, ((b - p[1]) * 90) / (gap * 0.42)) > 1)) out.push(p); } return out.sort((a, b) => a[1] - b[1]); };
const FLK = spread(330, 23, 71), BIRDS = spread(64, 74, 131), MEN = spread(150, 34, 211);
const TENTS = [[-250, 190], [-150, 186], [-52, 189], [50, 184], [152, 188], [256, 185], [356, 190], [458, 186], [560, 190], [660, 187], [-200, 222], [-94, 226], [14, 224], [124, 228], [234, 224], [342, 228], [450, 224], [556, 227]];

/** 第 16–19 章共用的旷野布景 */
export function wildProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K, P = exodusProps(K), { fade, folk, glow, longTent, quad, shape, tongue } = P;
  /** 云：一团团圆的云叠起来，中间在 (x, y)，横 w 竖 h（半径）。lit 云里透出来的暖光 0–1，n 几团。没有样子，只有光 */
  const cloud = (x, y, w, h, now, lit = 0, a = 1, n = 34, seed = 0) => { if (a <= 0.01) return; if (lit > 0.02) { glow(x, y, w * 1.7, 0.62 * lit * a); glow(x, y, w * 0.9, 0.5 * lit * a, CORE); } const was = g.globalAlpha; for (let m = 0; m < n; m++) { const t = RND[m + seed] * TAU, q = Math.sqrt((m + 0.5) / n), k = 1 - m / n, u = Math.cos(t * 1 + m * 2.4), v = Math.sin(t + m * 2.4), px = x + u * w * 0.82 * Math.sqrt(k) + Math.sin(now * 0.25 + m) * 3, py = y + v * h * 0.62 * Math.sqrt(k), r = h * (0.36 + 0.3 * RND[m + seed + 60]), f = lit * cl(1.15 - Math.sqrt(k) * 0.75); g.globalAlpha = was * a * 0.94; ell(px, py, r * 1.25, r * 0.86); fill(`rgb(${Math.round(lerp(34, 226, f))},${Math.round(lerp(44, 160, f))},${Math.round(lerp(74, 104, f))})`); for (let c = 0; c < 3; c++) { const s = 1 - c * 0.24; ell(px, py + c * 1.2, r * 1.25 * s, r * 0.86 * s, 0, Math.PI * (1.02 + c * 0.06), Math.PI * (1.9 - c * 0.08)); ink(f > 0.35 ? '255,232,190' : PALE, c ? 0.3 : 0.8, c ? 0.6 : 1); } if (q > 2) return; } g.globalAlpha = was; if (lit > 0.02) glow(x, y, w * 0.75, 0.42 * lit * a, CORE); };
  /** 一片营地：两排低平的长帐篷。lit 帐里多亮；dy 往下挪；skip(x, y) 空出来的地方 */
  const camp = (lit = 0.6, { dy = 0, k = 0.72, a = 1, skip } = {}) => { for (const [x, y] of TENTS) if (!skip?.(x, y)) longTent(x, y + dy, k * (y > 210 ? 1.12 : 0.92), lit, a); };
  /** 散开的人：f(x, 深 0–1, 第几个) 自己画 */
  const crowd = (y0, y1, f, n = 90) => { for (let m = 0; m < n; m++) f(MEN[m * 1 % MEN.length][0], lerp(y0, y1, MEN[m][1]), m); };
  /** 一片吗哪：不规则的薄片 */
  const flake = (x, y, r, rot = 0, a = 1, c = WHITE) => at(x, y, rot, () => { quad([[-r * 0.86, r * 0.12], [-r * 0.62, -r * 0.44], [-r * 0.05, -r * 0.56], [r * 0.58, -r * 0.4], [r * 0.84, r * 0.06], [r * 0.4, r * 0.5], [-r * 0.3, r * 0.46]], `rgba(${c},${0.94 * a})`, '255,255,255', 0.7 * a, 0.5); path([[-r * 0.4, r * 0.18], [r * 0.1, r * 0.24], [r * 0.46, 0]]); ink('176,172,170', 0.55 * a, 0.5); });
  /** 敞口的大陶盆：盆口中间在 (x, y)，约 100 宽。full 装多满，c 里面的颜色；over() 画在盆里、盆沿前面 */
  const bowl = (x, y, k, full = 1, c = WHITE, over) => at(x, y, 0, () => { g.scale(k, k); ell(0, 0, 50, 13); fill('#20182a'); ink(SAND, 1, 1.4); if (full > 0.02) { g.beginPath(); g.ellipse(0, 3, 44, 9, 0, 0, Math.PI); g.bezierCurveTo(-34, 3 - 26 * full, 34, 3 - 26 * full, 44, 3); g.closePath(); fill(`rgb(${c})`); if (k > 0.5) for (let n = 0; n < 34; n++) { const u = RND[n + 400] * 2 - 1, v = RND[n + 440]; flake(u * 36, 5 - v * 18 * full * (1 - u * u), 4.6, RND[n + 480] * 3 - 1.5, 1, c); } } over?.(); shape([[-50, 0], [-46, 26, -20, 34], [20, 34], [46, 26, 50, 0], [40, 14, 0, 14], [-40, 14, -50, 0]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1.5); if (k > 0.5) for (const v of [17, 21]) { g.beginPath(); g.moveTo(-43, v - 7); g.quadraticCurveTo(0, v + 6, 43, v - 7); ink(MUD, 0.9, 1); } });
  /** 地上的火堆：几根柴和火舌，底在 (x, y) */
  const fire = (x, y, k, now, a = 1) => { glow(x, y - 8 * k, 80 * k, 0.6 * a); for (let n = -2; n <= 2; n++) seg(x - 15 * k + n * 3 * k, y + (n & 1) * 2 * k, x + 13 * k + n * 4 * k, y - 3 * k + (n & 1) * 4 * k, WOOD, 1, 3 * k); for (let n = 0; n < 5; n++) tongue(x + (n - 2) * 6 * k, y - 1, (24 - Math.abs(n - 2) * 6) * k * a, 8 * k, now * 3 + n * 2, a); };
  /** 架在三块石头上的圆底陶锅，锅口中间在 (x, y)，约 80 宽。what(): 画锅里的东西 */
  const cauldron = (x, y, k, now, { steam = 1, heat = 1, what } = {}) => { if (heat) fire(x, y + 66 * k, 1.1 * k, now, heat); at(x, y, 0, () => { g.scale(k, k); if (heat) for (const e of [-30, 30]) { shape([[e - 12, 66], [e - 13, 48, e, 46], [e + 13, 48, e + 12, 66]]); g.closePath(); fill('#3a3850'); ink(PALE, 0.9, 1.1); } ell(0, 0, 36, 10); fill('#1a1220'); ink(SAND, 1, 1.4); what?.(); shape([[-36, 0], [-58, 22, -40, 44], [-22, 60, 0, 60], [22, 60, 40, 44], [58, 22, 36, 0], [26, 11, 0, 11], [-26, 11, -36, 0]]); g.closePath(); fill('#4c332e'); ink(SAND, 1, 1.6); if (heat) for (const v of [20, 26]) { g.beginPath(); g.moveTo(-44, v); g.quadraticCurveTo(0, v + 13, 44, v); ink(MUD, 0.9, 1); } }); if (steam > 0.02) for (let n = 0; n < 6; n++) { const t = (now * 0.16 + n / 6) % 1, px = x + (n - 2.5) * 9 * k; g.beginPath(); for (let q = 0; q <= 8; q++) g.lineTo(px + Math.sin(q * 0.8 + now + n) * (2 + t * 7) * k, y - (6 + t * 62 + q * 3.4) * k); ink(LAMP, 0.55 * steam * Math.sin(Math.PI * t), 1.6 * k); } };
  /** 鹌鹑：圆身子、短尾、背上有斑纹，脚在 (x, y)。fly 1 飞着，0 落地。dir 头朝右 1 左 -1 */
  const quail = (x, y, k, t, fly = 0, dir = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); const B = '#6e5238', E = '236,206,160'; if (!fly) for (const e of [-1, 4]) seg(e, -4, e + 1, 0, E, 0.9, 1); shape([[-13, -9], [-10, -17, 0, -17], [6, -18, 8, -20], [10, -25, 15, -23], [18, -21, 17, -18], [15, -8, 5, -4], [-6, -1, -13, -9]]); g.closePath(); fill(B); ink(E, 1, 1.1); path([[17, -21], [21, -19.4], [17, -18.6]]); ink(E, 1, 1.2); ell(14, -20.6, 0.9, 0.9); fill('#120f1c'); seg(9, -22, 15, -22.6, E, 0.9, 0.8); for (let n = 0; n < 5; n++) seg(-9 + n * 3.4, -14.6, -7.4 + n * 3.4, -8, E, 0.75, 0.9); if (fly) for (const e of [0, 4]) { const w = Math.sin(t * 9 + x) * 11; shape([[-4 + e, -14], [-9 + e, -20 - w * 0.6, -15 + e, -24 - w], [-3 + e, -24 - w * 0.6, 5 + e, -14]]); g.closePath(); fill('#8a6a48'); ink(E, 1, 1); } }));
  return { ...P, bowl, camp, cauldron, cloud, crowd, fire, flake, quail };
}

export const BEATS = [
  { at: '以色列人离开以琳', set: 'elim', dur: 7, p: { go: 1 } },
  { at: '全体百姓都向摩西和他的哥哥亚伦发怨言', set: 'grumble', dur: 6, p: { on: 1 } },
  { at: '坐在肉锅旁边', set: 'pots', dur: 7, p: { on: 1 } },
  { at: '这一大群人都饿死', set: 'empty', dur: 6.5, p: { on: 1 } },
  { at: '我要从天上给你们降下粮食', set: 'rain', dur: 7, p: { on: 1 } },
  { at: '每天捡当天的份', set: 'week', dur: 8, p: { on: 1 } },
  { at: '是向耶和华发的', set: 'past', dur: 6.5, p: { on: 1 } },
  { at: '在云里显现出来', set: 'glory', dur: 7, p: { lit: 1, near: 0 } },
  { at: '黄昏的时候你们要吃肉', set: 'glory', dur: 7, p: { lit: 1, near: 1 }, speak: 1 },
  { at: '鹌鹑飞上来', set: 'quails', dur: 7.5, p: { on: 1 } },
  { at: '营地四围有一层露水', set: 'dew', dur: 6.5, p: { on: 1 } },
  { at: '细得像地上的霜', set: 'frost', dur: 7.5, p: { on: 1 } },
  { at: '彼此说', set: 'what', dur: 7, p: { on: 1 } },
  { at: '一个人一俄梅珥（约 2 升）', set: 'gather', dur: 7.5, p: { on: 1 } },
  { at: '等到用俄梅珥一量', set: 'measure', dur: 8, p: { on: 1 } },
  { at: '留下来的就生了虫', set: 'keep', dur: 7, p: { bad: 1 }, bad: 1 },
  { at: '太阳一热', set: 'melt', dur: 7, p: { on: 1 } },
  { at: '他们捡了双份', set: 'double', dur: 7.5, p: { on: 1 } },
  { at: '你们要烤的就烤', set: 'cook', dur: 7.5, p: { on: 1 } },
  { at: '这一次留到早晨', set: 'keep', dur: 7, p: { bad: 0 } },
  { at: '却什么也没找到', set: 'none', dur: 7, p: { on: 1 } },
  { at: '于是百姓在第七天歇了工', set: 'rest', dur: 7.5, p: { on: 1 } },
  { at: '给它起名叫吗哪', set: 'taste', dur: 7.5, p: { on: 1 } },
  { at: '拿一个罐子', set: 'jar', dur: 7.5, p: { on: 1 } },
  { at: '吃了四十年', set: 'years', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(['elim', 'grumble', 'pots', 'empty', 'rain', 'week', 'past', 'quails', 'dew', 'frost', 'what', 'gather', 'measure', 'melt', 'double', 'cook', 'none', 'rest', 'taste', 'jar', 'years'].map((k) => [k, { on: 0 }]));
START.elim = { go: 0 }; START.glory = { lit: 0, near: 0 }; START.keep = { bad: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, palm, path, ring, seg, sky } = K;
  const W = wildProps(K), { basket, bowl, box, camp, cauldron, cloud, crowd, day, desert, earth, elder, fade, far, fire, flake, folk, glow, house, longTent, moses, one, pot, prints, quad, quail, rock, say, shape, shrub, sun, tongue } = W;
  /** 地上一层吗哪：y0–y1 的一带，amt(x, 深, 第几片) 每片多大 0–1 */
  const litter = (y0, y1, r, amt, a = 1) => FLK.forEach(([x, v], n) => { const q = amt(x, v, n); if (q <= 0.03) return; const y = lerp(y0, y1, v), z = r * 0.82 * (0.6 + v * 0.7) * q; flake(x, y, z, RND[n] * 2 - 1, a); for (let m = 0; m < 3; m++) { const t = RND[n + m * 90 + 200] * TAU; ell(x + Math.cos(t) * z * 1.9, y + Math.sin(t) * z * 0.95, z * 0.28, z * 0.2); fill(`rgba(${WHITE},${0.8 * a})`); } });
  const plain = (y, c = '#34293a') => { far(y - 6, 0.8); earth(y, c, SAND, 0.7); };
  const twigs = (y0, y1, n = 15) => { for (let m = 0; m < n; m++) shrub(L + ((m + RND[m + 700]) / n) * (R - L), lerp(y0, y1, RND[m + 730]), 0.8 + RND[m + 760] * 0.6); };
  /** 坐在一起的几点光 */
  const kin = (list, now, r = 4) => { for (const [x, y, q = 1] of list) light(x, y, r * q * (1 + 0.04 * Math.sin(now * 2 + x)), LAMP, 1); };

  return {
    elim({ s, now, p }) {
      // 左边以琳的泉水和棕榈，右边干的旷野；一长队人从左往右走出去
      day(0.5); desert(150, { n: 0, c: '#33293a' }); for (const [x, y, h] of [[-300, 178, 62], [-240, 172, 54], [-176, 182, 70], [-118, 174, 56], [-70, 184, 74], [-26, 174, 58], [14, 180, 72], [52, 173, 54], [84, 180, 64]]) { palm(x, y, h, 1); for (const e of [-1, 0, 1]) seg(x, y, x + e * 5, y - 6, REED, 0.8, 1); }
      for (const [x, y, w] of [[-10, 204, 46], [-150, 208, 56], [66, 198, 24]]) { ell(x, y, w, w * 0.2); fill('#28508a'); ink(LAMP, 0.95, 1.3); for (let n = 1; n < 3; n++) { ell(x + Math.sin(now * 0.8 + n) * 3, y + 1, w * (1 - n * 0.3), w * 0.2 * (1 - n * 0.3), 0, 0.3, 2.8); ink(LAMP, 0.6, 0.8); } }
      for (const [x, y, w, h] of [[250, 176, 26, 12], [330, 186, 34, 15], [404, 178, 24, 10], [300, 254, 30, 12], [480, 206, 40, 18], [580, 190, 30, 14]]) rock(x, y, w, h); const X = lerp(120, 330, p.go); prints((t) => [lerp(20, X - 14, t), 236 + Math.sin(t * 9) * 3], 1, LAMP, 1, 0.03); for (let n = 0; n < 46; n++) { const d = n * 5.4 + RND[n] * 5; folk(X - 16 - d, 226 + (RND[n + 50] - 0.5) * 17 - Math.abs(Math.sin(now * 3 + n)) * 1.2, 1, 3 + RND[n + 90]); } one(X - 4, 236, AARON, 5, 1, now); moses(X + 10, 224, 1.25);
    },
    grumble({ s, now }) {
      // 百姓从两边围上来，话都冲着中间的两个人
      const k = ramp(s, 0.2, 3.4); day(0.35); desert(140, { n: 12 }); one(186, 200, AARON, 7.4, 1, now); moses(214, 198, 1.6); for (let n = 0; n < 78; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2) / 39, d = 62 + r * 250 + RND[n] * 16, x = 200 + e * (d + (1 - k) * 120), y = 172 + RND[n + 100] * 78, near = r < 0.2; light(x + Math.sin(now * 5 + n) * (near ? 1.2 : 0.4), y, 3.4 + RND[n + 200], LAMP, 1); if (n % 5 === 0 && d < 190) say(x, y, Math.atan2(200 - y, 200 - x), now + n * 0.7, LAMP, k * 0.9, 34, 8, 0.42); }
    },
    pots({ s, now }) {
      // 他们记得的埃及：火上一大锅肉，旁边一堆饼，一圈人坐着吃饱
      sky(1); far(140, 0.6); for (const [x, w] of [[-90, 48], [-30, 40], [334, 44], [392, 50]]) house(x, 160, w, 30, 1, '#2b2540'); earth(160, '#2e2433', SAND, 0.6); glow(190, 190, 220, 0.35); const m = ramp(s, 0.2, 2.6);
      cauldron(168, 150, 1.25, now, { what: () => { ell(0, 1, 32, 8); fill('#7a4630'); for (const [x, y, q] of [[-15, -3, -0.35], [13, -4, 0.25], [-1, -8, 0]]) at(x, y, q, () => { for (const e of [-5, 0, 5]) { g.beginPath(); g.moveTo(e, -4); g.quadraticCurveTo(e + 1, -11, e + 4, -15); ink('236,222,196', 1, 2); } shape([[-13, 5], [-15, -5, -6, -8], [4, -10, 12, -6], [16, 0, 12, 6]]); g.closePath(); fill('#a2603e'); ink('255,196,140', 1, 1.1); seg(-8, -2, 7, -3, '255,196,140', 0.5, 0.8); }); } });
      quad([[256, 238], [346, 238], [338, 230], [264, 230]], '#5a4426', STRAW, 1, 1.2); let n = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++, n++) { const a = ramp(s, 0.6 + n * 0.3, 1.2 + n * 0.3); if (a > 0) { ell(272 + r * 10 + c * 20, 228 - r * 8 - (1 - a) * 16, 11, 5); fill(`rgba(178,122,66,${a})`); ink('250,214,150', a, 1.1); } } kin([[60, 214, 1.5], [84, 236, 1.6], [116, 250, 1.5], [218, 252, 1.6], [356, 218, 1.4], [372, 244, 1.5], [36, 238, 1.3], [250, 246, 1.2]].map(([x, y, q], i) => [lerp(x + (x < 190 ? -40 : 40), x, m), y - Math.abs(Math.sin(now * 1.5 + i)) * 1.5, q]), now);
    },
    empty({ s, now }) {
      // 现在：锅翻倒在沙上，里面是空的；人的光一点点弱下去
      const k = ramp(s, 0.6, 5.6); day(0.45); desert(140, { n: 12 }); ell(172, 246, 92, 9); fill('rgba(6,8,18,0.4)'); at(172, 204, lerp(0.1, 0.98, ramp(s, 0, 1.5)), () => cauldron(0, -30, 1.1, now, { steam: 0, heat: 0 })); for (let n = 0; n < 6; n++) seg(262 + n * 8, 246 + (n % 3) * 3, 282 + n * 7, 240 + (n % 2) * 6, '92,84,96', 1, 3); ell(286, 248, 34, 6); fill('rgba(120,116,130,0.35)');
      crowd(166, 264, (x, y, n) => { if (Math.hypot((x - 180) / 1.5, y - 214) < 58) return; const f = 1 - k * (0.45 + 0.4 * RND[n]); light(x, y + k * 5, 4.6 * lerp(0.55, 1, f), LAMP, f * (0.9 + 0.1 * Math.sin(now * 5 + n))); }, 90);
    },
    rain({ s, now }) {
      // 夜里的营地，白的薄片从天上落下来，像雨
      const k = ramp(s, 0.2, 4.8); sky(1); glow(200, -40, 330, 0.5 * k, CORE); far(158, 0.7); earth(166, '#26223a', SAND, 0.6); camp(0.5, { dy: 6 }); for (let n = 0; n < 150; n++) { const t = (now * 0.16 + RND[n]) % 1, x = L + RND[n + 160] * (R - L), y = lerp(-90, 176 + RND[n + 320] * 80, t); flake(x + Math.sin(now + n) * 5, y, 3.4 + RND[n + 480] * 2.4, now * 0.8 + n, k * Math.min(1, (1 - t) * 8)); } litter(180, 262, 5, (x, v, n) => ramp(k * 1.2 - RND[n + 30] * 0.9, 0, 0.3), 0.95); moses(200, 252, 1.4);
    },
    week({ s, now }) {
      // 七天的早晨：前五天各一份，第六天两份，第七天只有空的草席
      day(0.6); far(130, 0.7); earth(140, '#382c3a', SAND, 0.6); const d = cl(s / 7.4) * 7, X = (n) => 40 + n * 53.4; sun(lerp(20, 380, cl(d / 7)), 92 - Math.sin(cl(d / 7) * Math.PI) * 42, 13, now); for (let n = 0; n < 7; n++) { const a = ramp(d, n, n + 0.8), x = X(n), y = 212 + (n % 2) * 9 + RND[n] * 4; ring(x, y, 0, SAND, 0); ell(x, y + 5, 24, 8); fill('#4a3a34'); ink(STRAW, 0.9, 1.1); for (let q = -3; q <= 3; q++) seg(x + q * 6, y + 5 - Math.sqrt(1 - (q / 4) ** 2) * 7, x + q * 6, y + 5 + Math.sqrt(1 - (q / 4) ** 2) * 7, STRAW, 0.4, 0.7); const big = n === 5 ? 2 : n === 6 ? 0 : 1; if (big && a > 0) for (let q = 0; q < 17 * big; q++) { const w = big > 1 ? 18 : 13, u = RND[q + n * 19 + 60] * 2 - 1, h = (big > 1 ? 34 : 15) * (1 - Math.abs(u)) * RND[q + n * 19 + 90]; flake(x + u * w, y + 4 - h - (1 - a) * 90, 5.4, q, a); } if (a > 0) light(x + 4, y + 25, 4, LAMP, a * (n === 6 ? 0.8 : 1)); }
    },
    past({ s, now }) {
      // 怨言从人群那边起来，越过两个人的头顶，一直到远处的云那里
      day(0.3); desert(152, { n: 10 }); cloud(330, 82, 58, 32, now, 0.12); const Q = (t, o) => [lerp(20 + o * 9, 322, t), lerp(206 + (o % 5) * 9, 92, t) - Math.sin(t * Math.PI) * (62 + (o % 4) * 9)], k = ramp(s, 0.2, 4); for (let n = 0; n < 46; n++) light(-110 + RND[n] * 210, 188 + RND[n + 50] * 66, 3.9, LAMP, 1);
      for (let o = 0; o < 9; o++) for (let m = 0; m < 3; m++) { const t = (now * 0.13 + RND[o + 20] + m / 3) % 1; if (t > k) continue; const [x, y] = Q(t, o), [x1, y1] = Q(t + 0.03, o), a = Math.atan2(y1 - y, x1 - x); g.beginPath(); g.arc(x - Math.cos(a) * 13, y - Math.sin(a) * 13, 16, a - 0.62, a + 0.62); ink(LAMP, 0.95 * Math.sin(Math.PI * cl(t * 1.05)), 2.1); } one(190, 226, AARON, lerp(7, 4.4, k), 1, now); moses(212, 224, lerp(1.5, 0.95, k));
    },
    glory({ s, now, p, B }) {
      // 旷野那边的云，里面透出光来；百姓都转过去看。后来云在近处，光落到摩西身上
      const { lit: l, near: q } = p; sky(1); desert(152, { n: 14 }); const cx = lerp(292, 250, q), cy = lerp(98, 96, q), w = lerp(78, 122, q); cloud(cx, cy, w, w * 0.5, now, l); glow(cx, 190, 150 + q * 60, 0.35 * l, GOLD); const out = 1 - q; if (out > 0.02) { for (let n = 0; n < 64; n++) { const x = -120 + RND[n] * 262, y = 182 + RND[n + 70] * 72, t = ramp(l * 1.3 - RND[n + 140] * 0.4, 0, 0.6); light(x + t * 14, y, 4, t > 0.6 ? '255,236,204' : LAMP, out); } one(172, 204, AARON, 6.6, out, now); }
      moses(lerp(196, 150, q), lerp(206, 226, q), lerp(1.4, 1.9, q)); if (B.speak) for (let n = 0; n < 12; n++) { const t = (now * 0.24 + n / 12) % 1, x = lerp(cx - 40 + (n % 4) * 16, 154, t), y = lerp(cy + 28, 214, t) + Math.sin(n * 2 + t * 5) * 5; ell(x, y, 2.2, 2.2); fill(`rgba(${CORE},${q * Math.sin(Math.PI * t)})`); }
    },
    quails({ s, now }) {
      // 傍晚，一大群鹌鹑低低地飞过来，落满帐篷和空地
      const k = ramp(s, 0, 1); sky(0.5); K.dawn(0.62); sun(330, 134, 15, now, 0.9); far(150, 0.9); earth(160, '#33273a', SAND, 0.7); camp(0.75, { dy: 4 }); BIRDS.forEach(([x, v], n) => { const t = ramp(s, 0.2 + RND[n + 300] * 3, 2.6 + RND[n + 300] * 3.4), y = lerp(176, 262, v), z = 0.62 + v * 0.5, fly = t < 0.97; quail(lerp(x - 330, x, t), y - (1 - t) * (90 + RND[n + 360] * 90) - (fly ? Math.sin(t * Math.PI) * 18 : 0), z, now, fly ? 1 : 0, fly || n % 3 ? 1 : -1); }); for (const [x, y, n] of [[50, 170, 0], [150, 172, 1], [262, 170, 2], [118, 206, 3], [240, 202, 4], [338, 206, 5]]) { const t = ramp(s, 2.4 + n * 0.4, 4.4 + n * 0.4); quail(lerp(x - 260, x, t), y - (1 - t) * 90, 0.66, now, t < 0.97 ? 1 : 0, n % 2 ? 1 : -1); } fade(k, () => kin([[84, 246], [186, 250], [296, 246], [208, 236, 0.8]], now, 4.2));
    },
    dew({ s, now }) {
      // 天亮，营地四围的草和石头上全是露水，只有帐篷中间没有
      const k = ramp(s, 0.3, 5); sky(0.4); K.dawn(0.3 + 0.55 * k); sun(200, lerp(170, 112, k), 14, now); far(142, 0.95); earth(150, '#33303f', SAND, 0.6); for (const [x, y, q] of [[110, 186, 0.9], [200, 180, 0.85], [290, 186, 0.9], [150, 212, 1.05], [250, 212, 1.05]]) longTent(x, y, q, 0.5); for (let m = 0; m < 24; m++) { const x = L + ((m + RND[m + 700]) / 24) * (R - L), y = 168 + RND[m + 730] * 94; if (Math.hypot((x - 200) / 176, (y - 200) / 46) > 1) shrub(x, y, 1.1); }
      FLK.forEach(([x, v], n) => { const y = lerp(158, 270, v), e = Math.hypot((x - 200) / 168, (y - 200) / 44); if (e < 1) return; const a = ramp(k * 1.5 - RND[n] * 0.7, 0, 0.4), q = (1.5 + v * 1.7) * a, tw = 0.6 + 0.4 * Math.sin(now * 1.6 + n * 2); if (q < 0.2) return; ell(x, y, q, q * 1.15); fill(`rgba(190,222,255,${0.95 * a})`); if (n % 3 === 0) { seg(x - q * 2.4, y, x + q * 2.4, y, '240,250,255', a * tw, 0.8); seg(x, y - q * 2.4, x, y + q * 2.4, '240,250,255', a * tw, 0.8); } }); for (let n = 0; n < 7; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (190 + n * 26), y = 174 + n * 11; ell(x + Math.sin(now * 0.3 + n) * 8, y, 90, 5); fill(`rgba(214,226,246,${0.14 * k})`); }
    },
    frost({ s, now }) {
      // 凑近看地面：露珠化成细细的水气升上去，底下露出一片片白的东西
      const k = ramp(s, 0.8, 5.8); sky(0.3); K.dawn(0.85); sun(334, 58, 13, now); far(98, 0.9); earth(106, '#4a3c40', SAND, 0.7); for (const [x, y, w, h] of [[-90, 150, 60, 26], [70, 138, 44, 20], [336, 156, 70, 30], [500, 140, 60, 24]]) rock(x, y, w, h, '#413c54'); for (const [x, y, q] of [[34, 212, 2.4], [150, 146, 1.6], [262, 140, 1.5], [388, 236, 2.6], [-160, 220, 2.4], [560, 220, 2.6]]) shrub(x, y, q);
      litter(124, 262, 8.6, (x, v, n) => ramp(k * 1.35 - RND[n + 60] * 0.7, 0, 0.5)); FLK.forEach(([x, v], n) => { const a = 1 - ramp(k * 1.4 - RND[n + 60] * 0.7, 0, 0.4), y = lerp(124, 262, v), q = 2.2 + v * 3; if (a > 0.02) { ell(x + 3, y - 3, q, q * 0.86); fill(`rgba(150,196,244,${0.85 * a})`); ell(x + 3 - q * 0.3, y - 3 - q * 0.3, q * 0.3, q * 0.3); fill(`rgba(255,255,255,${a})`); } }); for (let n = 0; n < 26; n++) { const t = (now * 0.17 + RND[n]) % 1, x = L + 300 + RND[n + 30] * 640, y0 = 150 + RND[n + 60] * 100; g.beginPath(); for (let q = 0; q < 8; q++) g.lineTo(x + Math.sin(q * 0.8 + now + n) * 3, y0 - t * 70 - q * 4); ink(LAMP, 0.55 * Math.sin(Math.PI * t) * Math.sin(Math.PI * cl(k * 0.94 + 0.03)), 1.3); }
    },
    what({ s, now }) {
      // 几个人围着地上的白片，拾起一片来看；摩西从左边走过来
      const k = ramp(s, 0.4, 3), m = ramp(s, 2.4, 5.8); sky(0.3); K.dawn(0.8); plain(126, '#46393f'); camp(0.5, { dy: -44, k: 0.62, skip: (x, y) => y > 210 }); litter(166, 262, 6.4, () => 1); for (const [x, y, r] of [[186, 194, 9], [232, 184, 9], [288, 192, 9], [306, 222, 10], [264, 240, 10], [206, 232, 10], [352, 202, 8], [366, 238, 8]]) one(x + Math.sin(now * 1.3 + x) * 1.5, y, LAMP, r, 1, now); const fy = lerp(214, 164, k); glow(250, fy, 46, 0.8 * k, CORE); flake(250, fy, lerp(6, 17, k), 0.25 * Math.sin(now * 0.8), 1); prints((t) => [lerp(-40, lerp(-30, 118, m) - 12, t), 246], 1, GOLD, 1.3, 0.09); moses(lerp(-30, 118, m), 222, 2.1); say(134, 214, -0.12, now, GOLD, ramp(s, 5.2, 6.4), 56, 14, 0.4);
    },
    gather({ s, now }) {
      // 早晨，一家家出来捡：走过的地方白片没了，筐子满了；右边的帐篷里有人等着
      const k = ramp(s, 0.2, 6.6); sky(0.3); K.dawn(0.75); plain(140, '#40343d'); longTent(322, 194, 1.5, 0.9); kin([[304, 188, 1.1], [320, 190, 0.8], [338, 189, 0.9]], now); const WK = [[40, 232, 196, 1.15], [-30, 206, 120, 1], [-150, 250, -20, 1.2], [90, 262, 256, 1.2], [470, 214, 610, 1.05], [430, 250, 560, 1.2]]; litter(166, 268, 6.4, (x, v) => { const y = lerp(166, 268, v); for (const [x0, y0, x1] of WK) if (Math.abs(y - y0 - 6) < 11 && x > x0 - 14 && x < lerp(x0, x1, k) + 8) return 0; return Math.hypot((x - 322) / 86, (y - 190) / 26) < 1 ? 0 : 1; });
      for (const [x0, y0, x1, z] of WK) { const x = lerp(x0, x1, k), hop = Math.abs(Math.sin(k * 26 + x0)) * 2; basket(x + 15 * z, y0 + 8 - hop, 1.35 * z, k > 0.12 ? '#f0ecdc' : '#33262c'); if (k > 0.45) for (let n = 0; n < 7; n++) flake(x + 15 * z + (n - 3) * 3.4 * z, y0 - 11 * z - hop - (3 - Math.abs(n - 3)) * 2.4 * ramp(k, 0.45, 1), 4 * z, n, 1); one(x - 5 * z, y0 - hop, LAMP, 6.6 * z, 1, now); }
    },
    measure({ s, now }) {
      // 左边一家五口，捡了一大堆；右边两口，只有一小堆。量完，每人面前正好一碗，堆都光了
      const k = ramp(s, 1, 6.6); sky(0.5); K.dawn(0.55); plain(118, '#3c303a'); for (const [x, w] of [[106, 92], [312, 58]]) { ell(x, 172, w, 15); fill('#5a4426'); ink(STRAW, 1, 1.2); } const heap = (x, w, h, n, seed) => { for (let q = 0; q < n; q++) { if (q / n > 1 - k) break; const u = RND[q + seed] * 2 - 1; flake(x + u * w, 172 - (1 - Math.abs(u)) * h * RND[q + seed + 100], 7, q, 1); } }; heap(106, 62, 56, 90, 500); heap(312, 26, 22, 28, 640);
      const cups = [...[24, 65, 106, 147, 188].map((x, n) => [x, 224 + (n % 2) * 8, n / 5, 106]), [292, 228, 0.05, 312], [342, 230, 0.55, 312]]; cups.forEach(([x, y, d, hx]) => { const a = ramp(k, d * 0.8, d * 0.8 + 0.2); bowl(x, y, 0.36, a); if (a > 0.05) for (let n = 0; n < 6; n++) flake(x + (n - 2.5) * 4, y - 2 - (2.5 - Math.abs(n - 2.5)) * 2 * a, 4, n, a); if (a > 0.02 && a < 0.98) for (let n = 0; n < 5; n++) { const t = (now * 0.8 + n / 5) % 1; flake(lerp(hx, x, t), lerp(158, y - 4, t) - Math.sin(t * Math.PI) * 22, 4, n + t * 4, 1); } one(x, y + 26, LAMP, x === 65 || x === 188 ? 5 : 7, 1, now); });
    },
    keep({ s, now, p, B }) {
      // 帐里留到早晨的一盆。没听话那次：发黄、长虫、冒臭气，摩西发怒；安息日那次：还是白的，一家人过来吃
      const bad = B.bad ? ramp(s, 0.4, 4.6) : 0, good = B.bad ? 0 : ramp(s, 0.4, 4.4); g.fillStyle = '#191526'; g.fillRect(L - 300, -400, R - L + 600, 1100); { const q = g.createLinearGradient(0, 40, 0, 200); q.addColorStop(0, B.bad ? '#5c5668' : '#6a6c94'); q.addColorStop(1, B.bad ? '#8a6a4a' : '#e2a868'); quad([[236, 206], [246, 58], [470, 50], [480, 206]], q, SAND, 0.9, 1.4); } if (!B.bad) sun(332, lerp(180, 112, good), 15, now); g.fillStyle = '#2c2230'; g.fillRect(L - 300, 200, R - L + 600, 600); seg(L, 200, R, 200, SAND, 0.6, 1.1);
      shape([[L, 30], [-100, 44, 40, 20], [150, 48, 250, 26], [380, 50, 480, 24], [640, 46, R, 28], [R, -400], [L, -400]]); g.closePath(); fill('#2b2130'); ink(SAND, 0.9, 1.5); for (let n = 0; n < 4; n++) { g.beginPath(); for (let x = L; x <= R; x += 30) g.lineTo(x, 12 - n * 13 + Math.sin(x * 0.02 + n) * 5); ink(MUD, 0.45, 1); } for (const x of [24, 242]) { seg(x, 34, x - 2, 214, WOOD, 1, 5); seg(x + 1.4, 34, x - 0.6, 214, '70,50,40', 0.8, 1); }
      const c = `${lerp(244, 150, bad) | 0},${lerp(240, 132, bad) | 0},${lerp(226, 72, bad) | 0}`; glow(150, 180, 120, 0.35 + 0.35 * good, B.bad ? ROT : CORE); bowl(150, 188, 1.35, lerp(1, B.bad ? 0.75 : 0.62, B.bad ? bad : good), c, () => { if (bad > 0.1) [[-26, -2, 0.4], [-8, -9, -0.5], [12, -7, 0.8], [28, -1, -0.2], [2, 3, 0.2], [-17, 5, 1]].forEach(([x, y, q], n) => { const a = ramp(bad, 0.1 + n * 0.12, 0.35 + n * 0.12); if (a > 0) for (let m = 0; m < 6; m++) { const u = m / 5 - 0.5, w = Math.sin(now * 3 + n * 2); ell(x + u * 17 * a, y - Math.cos(u * 3) * (5 + 3 * w) * a, 2.8 * a, 2.5 * a); fill(m === 5 ? 'rgb(120,64,40)' : 'rgb(232,196,160)'); ink('110,70,50', 0.9 * a, 0.7); } }); });
      if (bad > 0.02) { for (let n = 0; n < 7; n++) { const t = (now * 0.14 + n / 7) % 1; g.beginPath(); for (let q = 0; q < 10; q++) g.lineTo(108 + n * 14 + Math.sin(q * 0.7 + now * 1.2 + n) * (3 + t * 6), 168 - t * 70 - q * 4); ink('178,176,84', 0.8 * bad * Math.sin(Math.PI * t), 2); } const m = ramp(s, 3, 5); glow(lerp(400, 302, m), 218, 70, 0.7 * m, FIRE); moses(lerp(400, 302, m), 222, 2.2); for (let n = 0; n < 3; n++) one(56 - n * 22 - m * 20, 232 + (n % 2) * 9, LAMP, 6, 1 - 0.4 * m, now); } if (!B.bad) [[60, 232, 8, -70], [94, 250, 6, -60], [222, 250, 6, 330], [262, 232, 8, 400], [296, 246, 7, 430]].forEach(([x, y, r, x0], n) => { const q = lerp(x0, x, ramp(s, 0.4 + n * 0.3, 3 + n * 0.3)); one(q, y, LAMP, r, 1, now); const e = ramp(s, 3.6 + n * 0.3, 4.8 + n * 0.3); if (e > 0) flake(lerp(150, q, e), lerp(172, y - 13, e) - Math.sin(e * Math.PI) * 20, 6, n, 1); });
    },
    melt({ s, now }) {
      // 太阳升高，地上剩的白片缩小、化成一小滩水，干了
      const k = ramp(s, 0.4, 6.2); day(0.9); sun(lerp(110, 200, k), lerp(120, 56, k), lerp(14, 23, k), now); glow(200, 60, 320, 0.45 * k, '255,214,130'); plain(134, '#54433f'); twigs(160, 262, 12); FLK.forEach(([x, v], n) => { const y = lerp(152, 262, v), a = 1 - ramp(k * 1.3 - RND[n + 80] * 0.45, 0, 0.75); const wet = Math.sin(Math.PI * cl(1 - a * 0.95)) * (1 - ramp(k, 0.75, 1) * 0.5); if (wet > 0.03) { ell(x, y + 2, (7 + v * 5) * wet, (2 + v * 1.4) * wet); fill(`rgba(150,186,214,${0.6 * wet})`); ink(LAMP, 0.7 * wet, 0.7); } if (a > 0.04) flake(x, y, (5.4 + v * 5) * a, RND[n] * 2 - 1); }); for (let n = 0; n < 22; n++) { const x = L + 280 + RND[n] * 680, y = 166 + RND[n + 40] * 90, t = (now * 0.2 + RND[n + 80]) % 1; g.beginPath(); for (let q = 0; q < 7; q++) g.lineTo(x + Math.sin(q * 0.9 + now * 1.4 + n) * 3, y - t * 40 - q * 4); ink('255,236,200', 0.5 * k * Math.sin(Math.PI * t), 1.2); }
    },
    double({ s, now }) {
      // 每人一筐，又添一筐；右边首领们来告诉摩西
      const k = ramp(s, 0.4, 4); sky(0.4); K.dawn(0.65); plain(126, '#40343d'); camp(0.5, { dy: -40, k: 0.6, skip: (x, y) => y > 210 }); for (const [x, y, n] of [[16, 188, 0], [92, 182, 1], [38, 234, 2], [122, 230, 3], [-70, 196, 4], [-50, 246, 5], [-150, 210, 6]]) { const a = ramp(s, 0.2 + (n % 4) * 0.6, 1.8 + (n % 4) * 0.6); const bs = (px, py) => { basket(px, py, 1.5, '#f0ecdc'); for (let q = 0; q < 6; q++) flake(px + (q - 2.5) * 4, py - 19 - (2.5 - Math.abs(q - 2.5)) * 2.4, 4.4, q, 1); }; one(x, y - 6, LAMP, 7.4, 1, now); bs(x + 22, y + 6); if (a > 0) bs(lerp(x - 60, x + 52, a), y + 10 - Math.sin(a * Math.PI) * 8); }
      moses(322, 208, 1.8); for (let n = 0; n < 5; n++) { const a = ramp(s, 1.2 + n * 0.35, 4.4 + n * 0.35), x = lerp(196, 246 + (n % 3) * 22, a), y = lerp(262, 194 + n * 14, a); elder(x, y, ramp(s, 1 + n * 0.35, 1.6 + n * 0.35), 5.4); } say(292, 212, 0, now, LAMP, ramp(s, 5, 6.2), 22, 6, 0.5);
    },
    cook({ s, now }) {
      // 第六天傍晚：左边土炉里烤，右边锅里煮，中间剩下的收进罐子
      const k = ramp(s, 0.6, 5.6); sky(1); far(130, 0.6); earth(140, '#2c2433', SAND, 0.6); camp(0.5, { dy: -34, k: 0.6, skip: (x, y) => y > 210 }); const D = () => { shape([[52, 238], [48, 196, 64, 168], [118, 168], [134, 196, 130, 238]]); g.closePath(); }; glow(91, 176, 90, 0.5); D(); fill('#5a4038'); ink(SAND, 1, 1.6); for (let n = 0; n < 4; n++) seg(56, 186 + n * 13, 126, 186 + n * 13, MUD, 0.5, 0.9); ell(91, 168, 27, 8); fill('#3a1a14'); ink(SAND, 1, 1.4); for (let n = 0; n < 4; n++) tongue(76 + n * 10, 170, 17, 7, now * 3 + n * 2, 0.9); shape([[80, 238], [80, 222, 91, 220], [102, 222, 102, 238]]); g.closePath(); fill('#2a1210'); ink(SAND, 0.9, 1.1); glow(91, 232, 26, 0.9); for (let n = 0; n < 5; n++) { const a = ramp(s, 0.8 + n * 0.8, 1.8 + n * 0.8); if (a > 0) { const x = lerp(91, 22 + (n % 3) * 15, a), y = lerp(164, 246 - Math.floor(n / 3) * 7, a) - Math.sin(a * Math.PI) * 34; ell(x, y, 13, 5); fill('#c08a4c'); ink('255,226,170', 1, 1.1); } }
      cauldron(318, 172, 0.95, now, { what: () => { ell(0, 1, 31, 8); fill('#e6dfc8'); for (let n = 0; n < 5; n++) { const t = (now * 0.9 + n * 0.2) % 1; ell((n - 2) * 11, 1 - t * 3, 3.4 * t, 2 * t); ink('150,140,130', 1 - t, 1); } } }); for (let n = 0; n < 9; n++) { const t = (s * 0.4 + n / 9) % 1; if (k < 0.98 && s > 0.4) flake(lerp(166, 200, t) + (n % 3) * 3, lerp(196, 186, t) - Math.sin(t * Math.PI) * 26, 5, n + t * 3, 1); } W.basket(160, 238, 2.3, k < 0.9 ? '#f0ecdc' : '#33262c'); pot(212, 246, 62); g.beginPath(); g.ellipse(212, 184, 9, 3, 0, 0, TAU); fill('#1a1220'); ink(SAND, 1, 1); if (k > 0.5) for (let n = 0; n < 4; n++) flake(206 + n * 4, 183 - (n % 2) * 2, 4.4, n, ramp(k, 0.5, 0.9)); kin([[146, 208, 1.6], [252, 238, 1.7], [366, 240, 1.7], [38, 216, 1.5]], now);
    },
    none({ s, now }) {
      // 第七天：地上什么也没有。几个人提着空筐来来回回地找
      const k = ramp(s, 0.2, 6.6); day(0.75); sun(322, 66, 14, now); plain(134, '#4c3d3e'); twigs(152, 266, 16); for (const [x, y] of [[-140, 176], [118, 164], [286, 190], [420, 170], [30, 258], [560, 230]]) rock(x, y, 24, 10); const WK = [[60, 232, 126, 26, 1.3, 0], [210, 206, 116, 20, 1.15, 2], [500, 236, 130, 18, 1.2, 1], [-190, 214, 110, 18, 1.15, 3]]; for (const [x0, y0, w, h, z, o] of WK) { const Q = (t) => [x0 + w * t, y0 + Math.sin(t * 7 + o) * h], [x, y] = Q(k); prints(Q, k, LAMP, 1.1, 0.05); basket(x + 16 * z, y + 10, 1.4 * z, '#2a1f26'); one(x - 4 * z, y, LAMP, 6.4 * z, 1, now); }
    },
    rest({ s, now }) {
      // 筐子倒扣着，一家人都坐在自己的帐篷里；最后一个也走回来
      const k = ramp(s, 0.6, 4.8); sky(0.7); K.dawn(0.45); sun(lerp(330, 356, k), lerp(74, 128, k), 13, now, 0.95); plain(150, '#3a2f3b'); longTent(-150, 196, 1.3, 0.7); longTent(566, 198, 1.3, 0.7); kin([[-164, 190], [-146, 192, 0.8], [-130, 190], [552, 192], [574, 193, 0.8]], now, 5); glow(186, 208, 150, 0.4, GOLD); longTent(186, 226, 2.9, 0.75); kin([[112, 214, 1.5], [140, 219, 1], [162, 213, 1.4], [188, 220, 0.9], [210, 214, 1.5]], now, 5.2); const x = lerp(420, 240, k); prints((t) => [lerp(430, x + 10, t), 244], 1, LAMP, 1.2, 0.09); one(x, lerp(234, 217, ramp(k, 0.75, 1)), LAMP, 7, 1, now); for (const [bx, by] of [[340, 254], [62, 256], [36, 250]]) at(bx, by - 18, Math.PI, () => basket(0, 0, 1.4, '#2a1f26'));
    },
    taste({ s, now }) {
      // 左边芫荽，枝头结着圆籽；中间一小堆白的；右边石头上一张薄饼，蜜滴上去
      const k = ramp(s, 0.4, 5); sky(0.6); K.dawn(0.5); plain(150, '#40343d'); const stem = (x0, y0, x1, y1, w) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(lerp(x0, x1, 0.2), lerp(y0, y1, 0.6), x1, y1); ink(REED, 1, w); }; for (const [x, y] of [[36, 92], [82, 70], [122, 104]]) { stem(76, 240, x, y, 2.4); for (let n = -3; n <= 3; n++) { const hx = x + n * 8, hy = y - 20 + Math.abs(n) * 3; seg(x, y, hx, hy, REED, 0.95, 1.1); for (const [dx, dy] of [[0, 0], [-4.4, 1.5], [3.4, -3]]) { ell(hx + dx, hy + dy, 2.7, 2.7); fill('#e6cf9c'); ink('150,110,60', 0.9, 0.7); } } } for (const [x, y, e] of [[64, 176, -1], [72, 206, 1], [90, 158, 1], [54, 150, -1]]) for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 12, y - 8 + n * 7, x + e * 25, y - 9 + n * 9); ink(REED, 0.95, 1.5); }
      for (let n = 0; n < 46; n++) { const u = RND[n + 610] * 2 - 1, h = (1 - Math.abs(u)) * 34 * RND[n + 660], a = ramp(s, 0.2 + n * 0.04, 1 + n * 0.04); if (a > 0) flake(200 + u * 36, 242 - h - (1 - a) * 60, 7, n, a); }
      rock(322, 252, 128, 34, '#3a3850'); ell(322, 214, 47, 12); fill('#d8a860'); ink('255,232,180', 1, 1.6); for (let n = 0; n < 15; n++) { const t = RND[n + 20] * TAU, q = Math.sqrt(RND[n + 50]) * 0.8; ell(322 + Math.cos(t) * 47 * q, 214 + Math.sin(t) * 12 * q, 2.6, 1.1); fill('rgba(150,96,46,0.75)'); } ell(322, 213, 34 * k, 8 * k); fill('rgba(255,184,60,0.9)'); ink('255,236,170', k, 1); at(354, 108, -2.1, () => pot(0, 22, 62, 1, '#7a5342')); const top = [319, 129], end = lerp(150, 211, ramp(s, 0.6, 2)); g.beginPath(); g.moveTo(...top); g.bezierCurveTo(320, 146, 321, 166, 321 + Math.sin(now * 2) * 0.8, end); ink('255,190,70', 1, 5); g.beginPath(); g.moveTo(top[0] - 1, top[1]); g.bezierCurveTo(319, 146, 320, 166, 320, end); ink('255,240,190', 0.95, 1.3); 
    },
    jar({ s, now }) {
      // 亚伦把一罐吗哪放在云和光前面；后来一代一代的人走过来看
      const k = ramp(s, 0.3, 3); sky(1); far(140, 0.5); earth(156, '#231f33', SAND, 0.6); cloud(200, 78, 96, 42, now, 0.95); glow(200, 190, 160, 0.45, GOLD); shape([[148, 232], [152, 214, 170, 212], [230, 212], [250, 214, 254, 232]]); g.closePath(); fill('#3a3850'); ink(PALE, 1, 1.4); const jx = lerp(78, 200, k), jy = lerp(228, 214, k) - Math.sin(k * Math.PI) * 14; pot(jx, jy, 58); g.beginPath(); g.ellipse(jx, jy - 58, 9, 3, 0, 0, TAU); fill('#1a1220'); ink(SAND, 1, 1); for (let n = 0; n < 5; n++) flake(jx - 8 + n * 4, jy - 60 - (2 - Math.abs(n - 2)) * 2.4, 5, n, 1); one(lerp(42, 128, k), lerp(222, 226, k), AARON, 8.6, 1, now);
      for (let n = 0; n < 30; n++) { const a = ramp(s, 2.6 + n * 0.12, 4.6 + n * 0.12), r = Math.floor(n / 6); light(lerp(540, 284 + r * 44 + (n % 2) * 14 + RND[n] * 10, a), 190 + (n % 6) * 12 + RND[n + 30] * 6, 5.6 - r * 0.55, LAMP, a * (1 - r * 0.12)); }
    },
    years({ s, now }) {
      // 从左边的旷野一路走到右边的青山跟前：路上四十堆灭了的营火，一年一堆
      const k = cl(s / 7.4); sky(0.7); K.dawn(0.35 + 0.35 * k); far(112, 0.8); earth(122, '#3a2f38', SAND, 0.5); const PT = [[-10, 250], [110, 262], [236, 252], [286, 228], [200, 212], [76, 210], [26, 190], [104, 176], [208, 184], [302, 162]], Q = (t) => { const m = cl(t) * (PT.length - 1), i = Math.min(PT.length - 2, Math.floor(m)), f = m - i, c = (k) => { const [a, b, d, e] = [PT[Math.max(0, i - 1)][k], PT[i][k], PT[i + 1][k], PT[Math.min(PT.length - 1, i + 2)][k]]; return 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); }; return [c(0), c(1)]; };
      shape([[296, 330], [318, 236, 322, 176], [326, 146, 346, 122], [R, 122], [R, 330]]); g.closePath(); fill('#22483e'); ink(REED, 1, 1.6); for (let n = 0; n < 11; n++) { g.beginPath(); for (let x = 330; x <= R; x += 14) g.lineTo(x, 134 + n * 12 + Math.sin(x * 0.05 + n) * 3); ink(REED, 0.35, 0.8); } shape([[330, 124], [370, 84, 414, 112], [470, 76, 530, 108], [620, 78, 700, 106], [R, 90], [R, 124]]); g.closePath(); fill('#1f4038'); ink(REED, 0.95, 1.2); for (const [x, y, h] of [[362, 160, 34], [386, 204, 44], [440, 176, 40], [500, 212, 48], [580, 180, 42]]) palm(x, y, h, 0.95); for (const [x, y] of [[404, 142], [430, 146], [470, 140]]) house(x, y, 20, 14, 1, '#33384c');
      for (let n = 0; n < 40; n++) { const t = (n + 0.5) / 40.5, [x, y] = Q(t), z = lerp(1.25, 0.72, t), a = ramp(k * 1.01 - t, -0.01, 0.02); if (a <= 0) continue; ell(x, y, 6.4 * z, 2.6 * z); fill(`rgba(112,106,122,${0.75 * a})`); ell(x, y, 3.8 * z, 1.5 * z); fill(`rgba(20,16,26,${a})`); for (const [q, e] of [[-4.6, 1.6], [-3, 3]]) seg(x + q * z, y + e * z, x - q * z * 0.8, y - (e + 2.4) * z, '176,140,112', 0.95 * a, 1.7 * z); if (k - t < 0.06 && k - t > 0) tongue(x, y, 14 * z, 5 * z, now * 4 + n, 1); } const [x, y] = Q(k), z = lerp(1.2, 0.8, k); for (let n = 0; n < 16; n++) light(x + (RND[n] - 0.6) * 44 * z, y - 12 * z + (RND[n + 20] - 0.5) * 17 * z, 3.6 * z, LAMP, 1); for (let n = 0; n < 24; n++) { const t = (now * 0.35 + RND[n + 60]) % 1; flake(x + (RND[n + 90] - 0.55) * 88 * z, y - 74 * z + t * 74 * z, 3.6 * z, n + t * 3, Math.sin(Math.PI * t)); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
