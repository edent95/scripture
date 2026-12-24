// 《约翰福音》第 12 章故事版的画面：伯大尼的晚宴和满屋的香气、棕树枝和小驴、想见耶稣的希腊人、一粒麦子、天上来的声音、趁着有光行走。
// 光的说法照第 1、9、11 章：耶稣 金，门徒 稍大的蓝白，众人 蓝白，马大 天蓝，马利亚 玫瑰红，拉撒路 嫩草绿，祭司长和法利赛人、官长 淡紫；要杀人的念头 红；上帝 只有高处的光。
// 犹大 = 一点蓝白，身边一只钱袋，偷钱的时候里面有一粒红。希腊人 = 青蓝 GREEK。以赛亚 = 米白，旁边一卷书。
// 「从地上被举起来」只画光升高、众人的光往他那里去；「这世界的统治者」只画一团红黑的影。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, PHAR, PRIEST, RND, STONE, WOOD } from './john-1.js';
import { lukeProps as nineteen } from './luke-19.js';
import { BORN, nineProps } from './john-9.js';
import { FOE, LAZ, MARY, bethanyP } from './john-11.js';

export const GREEK = '104,214,232';
const LEAF = '132,196,116';

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('就是拉撒路住的地方', 'arrive', 7.5),
  b('摆了晚宴', 'supper', 7.5, { serve: 1 }),
  b('抹在耶稣的脚上', 'anoint', 9),
  b('充满了香膏的香气', 'supper', 8, { scent: 1 }),
  b('卖三百个银币', 'price', 8),
  b('他管着钱袋', 'thief', 8),
  b('留到我安葬的日子', 'burial', 8),
  b('从死里复活的拉撒路', 'come', 7.5),
  b('连拉撒路也杀掉', 'plot', 8),
  b('拿着棕树枝', 'branches', 7.5),
  b('和散那！', 'hosanna', 8),
  b('找到一头小驴', 'colt', 7.5),
  b('骑着驴驹', 'ride', 9),
  b('起初不明白', 'recall', 8.5),
  b('一直在作见证', 'witness', 8),
  b('世界都跟着他去了', 'world', 8),
  b('有几个希腊人', 'greeks', 7.5),
  b('我们想见耶稣', 'ask', 7),
  b('安得烈和腓力又去告诉耶稣', 'relay', 8),
  b('人子得荣耀的时候到了', 'hour', 7.5),
  b('一粒麦子不落在地里死了', 'wheat', 10),
  b('爱惜自己性命的', 'keep', 8.5),
  b('谁要服事我', 'serve', 8),
  b('我心里烦乱', 'trouble', 7.5),
  b('还要再荣耀', 'voice', 8),
  b('就说是打雷', 'thunder', 7.5),
  b('是为你们来的', 'foryou', 7),
  b('要被赶出去', 'cast', 8),
  b('从地上被举起来', 'lifted', 9),
  b('这人子是谁', 'who', 7.5),
  b('趁着有光行走', 'walk', 9),
  b('好成为光的儿女', 'children', 7.5),
  b('隐藏起来', 'hidden', 7.5),
  b('行了这么多神迹', 'signs', 8.5),
  b('主的膀臂向谁显露', 'arm', 8),
  b('他弄瞎了他们的眼睛', 'blinded', 8),
  b('他看见了他的荣耀', 'isaiah', 8),
  b('怕被赶出会堂', 'afraid', 8),
  b('他们爱从人来的荣耀', 'praise', 8),
  b('就是看见派我来的那一位', 'see', 7.5),
  b('我作为光来到世界上', 'light', 8.5),
  b('而是要拯救世界', 'save', 8),
  b('在末日要审判他', 'word', 8.5),
  b('叫他说什么、讲什么', 'told', 7.5),
  b('他的命令就是永生', 'life', 9),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { supper: { serve: 0, scent: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { C, angel, born, bowl, box, bright, crew, curve, day, fade, folk, gloom, glow, ground, haze, house, jerusalem, jesus, lamp, loaf, olive, one, pall, plant, prints, quad, rings, road, room, say, scroll, shape, stoneJar, sun, temple, tufts, village } = nineProps(K), { cave, flask, laz, martha, mary, napkin } = bethanyP(K), { coin, colt, purse, table } = nineteen(K);
  const flow = (A, B, now, a, c, n = 8, seed = 0, arc = 0) => { for (let m = 0; m < n; m++) { const q = (now * 0.2 + m / n + seed) % 1; ell(lerp(A[0], B[0], q), lerp(A[1], B[1], q) - Math.sin(Math.PI * q) * arc, 1.9, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  const high = (k, x = 200, w = 1) => { haze(x, -30, 330 * k * w, 180 * k, 1.6 * k, HOLY); for (let n = 0; n < 18; n++) { const [a, c] = RND[n + 24], u = x + (a - 0.5) * 260 * w; seg(u, -80, x + (u - x) * 1.25, lerp(-70, 20 + c * 50, k), HOLY, 0.16 * k, 1.6); } };
  /** 香气：一缕一缕细细的烟，从 (x, y) 散开，铺满 w 宽、h 高 */
  const scent = (x, y, w, h, k, now, n = 9) => { for (let m = 0; m < n; m++) { const [a, c, d] = RND[m + 61], e = (m / (n - 1) - 0.5) * 2, q = ramp(k, d * 0.3, 0.6 + d * 0.4); path(Array.from({ length: 40 }, (_, z) => { const t = (z / 39) * q; return [x + e * w * t ** 0.7 + Math.sin(t * 11 + c * 6 - now * 0.7) * 20 * t, y - h * (0.35 + 0.65 * a) * t + Math.cos(t * 6 + m - now * 0.5) * 7 * t]; })); ink('246,206,140', 0.34 * Math.min(1, q * 2), 1.4); for (let z = 0; z < 5; z++) { const t = ((now * 0.09 + z / 5 + c) % 1) * q; haze(x + e * w * t ** 0.7, y - h * (0.35 + 0.65 * a) * t, 58, 32, 0.62 * k * Math.min(1, t * 2.2), '246,200,140'); } } };
  /** 棕树枝：中间一根梗，两边排着细长的叶子。根在 (x, y)，朝 a 的方向伸出 len */
  const frond = (x, y, len, a, k = 1) => fade(k, () => at(x, y, a, () => { const q = Math.cos(a) < 0 ? -1 : 1, P = (t) => [t * len, q * t * t * len * 0.3]; path(Array.from({ length: 10 }, (_, n) => P(n / 9))); ink('190,190,120', 1, 1.5); for (let n = 3; n < 17; n++) { const t = n / 17, [u, v] = P(t), z = len * 0.3 * Math.sin(Math.PI * (0.16 + t * 0.74)); for (const e of [-1, 1]) seg(u, v, u + z * 0.86, v + q * t * z * 0.4 + e * z * 0.5, e < 0 ? '150,206,122' : '104,168,100', 1, Math.max(0.8, len * 0.026)); } }));
  /** 枣椰树：一圈圈叶痕的直树干，顶上一蓬弯下来的长叶子 */
  const date = (x, y, h) => { shape([[x - h * 0.045, y], [x - h * 0.02, y - h * 0.5, x + h * 0.03, y - h]]); ink('94,74,60', 1, h * 0.075); for (let n = 1; n < 11; n++) { const t = n / 11, u = x - h * 0.045 + t * h * 0.07; seg(u - h * 0.035, y - h * t - 1, u + h * 0.035, y - h * t + 1, '178,146,110', 0.7, 0.9); } for (const [n, a] of [-0.1, -0.55, -1, -1.4, -1.75, -2.15, -2.6, -3.04].entries()) frond(x + h * 0.03, y - h, h * (0.5 + (n % 2) * 0.05), a); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { ell(x + h * 0.03 + e * (3 + n * 1.2), y - h + 5 + n * 2.4, 1.8, 2.2); fill('#b06a34'); } };
  /** 手里拿着棕树枝的人 */
  const waver = (x, y, now, r, n, k = 1, up = 1) => { const a = -Math.PI / 2 + (n % 2 ? 0.28 : -0.28) + Math.sin(now * 2.2 + n * 1.7) * 0.2 * up; frond(x + (n % 2 ? 5 : -5), y + 3, 44 * (r / 5.4), a, k); one(x, y, LAMP, r, 1, now); };
  const dining = (now) => { room(now, { FY: 168, door: 346, open: 0.05 }); lamp(56, 104, now, 1, 0.9); lamp(286, 104, now, 1, 0.9); };
  const court = (now, k = 0.4, FY = 160) => { day(k); temple(200, FY, 0.84, now, { door: 0.3, glow: 0.6 }); g.fillStyle = '#2b3350'; g.fillRect(L, FY, R - L, 500); seg(L, FY, R, FY, STONE, 0.8, 1.2); for (let n = 0; n < 6; n++) seg(L, FY + 14 + n * (10 + n * 2), R, FY + 14 + n * (10 + n * 2), STONE, 0.18, 0.7); };
  const field = (now, k = 0.35, y = 150) => { day(k); hills(y - 6, L, R, 0.8); ground(y, C([28, 36, 56], [66, 78, 76], k)); tufts(y + 8, 120, now, 70, '140,180,140'); };
  const seen = (x, y, w, h, a, c = '120,140,190') => haze(x, y, w * 1.5, h * 1.5, 1.2 * a, c);
  const mob = (n, f) => { for (let m = 0; m < n; m++) f(m, RND[m + 90]); };

  return {
    arrive({ s, now }) {
      const k = ramp(s, 0.4, 6.4), P = curve([500, 246], [330, 262], [200, 246], [112, 196]); bright(0.35, 130, [96, 104, 84]); tufts(140, 140, now, 90, '160,190,130'); house(78, 184, 1.15, now, { lit: 0.8, stair: 1 }); house(-34, 176, 1, now, { lit: 0.5, stair: 0 }); house(-150, 180, 1.1, now, { lit: 0.4, stair: -1 }); olive(166, 152, 0.8, now); olive(372, 158, 1, now); road(P, 30, 15, 0.8); const T = lerp(0.12, 0.76, k), [x, y] = P(T); prints(P, T, GOLD, 1.2, 0.05, 0.1); for (let n = 0; n < 9; n++) { const [u, v] = P(Math.max(0, T - 0.09 - n * 0.035)); one(u, v + (n % 2 ? 9 : -8), LAMP, 5.4, 1, now); } jesus(x, y - 4, now, 9); laz(lerp(78, 108, k), lerp(174, 204, k), now, 7.6); martha(56, 200, now, 6.8, k); mary(80, 214, now, 6.8, k);
    },
    supper({ s, now, p }) {
      const c = p.scent * ramp(s, 0.2, 7); dining(now); haze(200, 200, 230 * c, 130 * c, 1.1 * c, '246,196,130'); const back = [[132, 188], [166, 180], [240, 180], [272, 190]], front = [[110, 214], [292, 214], [134, 244], [268, 244], [174, 256], [232, 256]]; const sit = p.scent > 0.5 ? 1 : ramp(s, 0.3, 4), far = (a) => a.map(([x, y]) => [200 + (x - 200) * lerp(2.3, 1, sit), y]); crew(far(back), LAMP, now, 6); jesus(202, 174, now, 9.6); table(200, 214, 66, 1, 0); [[-0.5, -0.05], [-0.28, 0.06], [0.14, 0.08], [0.46, 0.01], [0.02, -0.09]].forEach(([u, v], n) => { const t = p.scent > 0.5 ? 1 : ramp(s, 2 + n * 0.7, 3 + n * 0.7); fade(t, () => loaf(200 + u * 62, 213 + v * 62 - (1 - t) * 16, 8.4)); }); laz(286, 200, now, 7.6); crew(far(front), LAMP, now, 6.2); const q = p.scent > 0.5 ? 0.86 : p.serve * (0.5 - 0.5 * Math.cos(cl(s / 6.6) * Math.PI)), x = lerp(344, 116, q), y = lerp(214, 252, Math.sin(Math.PI * cl(q) * 0.5)); martha(x, y, now, 7.4); if (p.scent < 0.5) { bowl(x + 1, y + 23, 0.66, 1, '232,170,100'); prints((t) => [lerp(344, x, t), lerp(224, y + 10, t)], q, MARY, 0.01, 0.2); } if (p.scent > 0.02) { mary(200, 236, now, 7, p.scent); flask(226, 246, 0.62, 1.2, p.scent); if (c > 0.04) scent(206, 226, 330, 190, c, now, 13); }
    },
    anoint({ s, now }) {
      // 玉瓶倾下来，香膏流到他脚前；她伏低了，头发像一缕一缕的光铺过去擦
      const a = ramp(s, 0.6, 2), k = ramp(s, 1.6, 5), w = ramp(s, 4.6, 8); dining(now); haze(150, 246, 150 * k, 46 * k, 1.5 * k, '246,196,120'); jesus(140, 188, now, 13, 1, 3); g.beginPath(); for (let n = 0; n <= 40; n++) { const t = (n / 40) * TAU, q = k * (1 + 0.1 * Math.sin(t * 3 + 1) + 0.06 * Math.sin(t * 5)), x = 150 + Math.cos(t) * 74 * q, y = 252 + Math.sin(t) * 12 * q; n ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); fill(`rgba(226,170,80,${0.75 * (1 - 0.6 * w)})`); ink('255,232,176', 0.8 * (1 - 0.4 * w), 1.1);
      const tip = -1.95 * a * (1 - ramp(s, 5, 6)); if (a > 0.7 && s < 5.4) for (let n = 0; n < 3; n++) { shape([[213 - n * 1.4, 192], [206 - n * 1.6, 204, 205 - n * 1.6, 250]]); ink('255,226,160', 0.75, 1.3); haze(204, 250, 26, 10, 0.6, '255,220,150'); } flask(lerp(250, 256, a), lerp(250, 208, a * (1 - ramp(s, 5.2, 6.4))), 1.1, tip);
      const mx = lerp(312, 286, w), my = lerp(212, 246, ramp(s, 3.6, 5.6)); for (let n = 0; n < 15; n++) { const e = n - 7, [u, v] = RND[n + 17], q = w * (0.72 + u * 0.28); path(Array.from({ length: 34 }, (_, m) => { const t = (m / 33) * q; return [mx - 4 - t * 136, my + t * 8 + e * 1.8 * Math.min(1, t * 3) + Math.sin(t * 12 + v * 5 + now * 0.7) * 3.6 * t]; })); ink(MARY, 0.4 + 0.45 * v, 0.95); } mary(mx, my, now, 9.6);
    },
    price({ s, now }) {
      // 瓶子换成三百个银币，银币分到穷人的空碗里——这是犹大说的
      const k = ramp(s, 0.6, 4.4), w = ramp(s, 4.2, 7.4); dining(now); g.fillStyle = 'rgba(12,16,36,0.55)'; g.fillRect(L, 20, R - L, 134); seen(200, 86, 170, 56, 0.9, '130,140,180'); flask(76, 128, 1.15, 0); haze(76, 104, 50, 40, 0.8, '246,196,120'); for (let n = 0; n < 6; n++) { const q = (now * 0.3 + n / 6) % 1; ell(lerp(104, 134, q), 104, 1.8, 1.8); fill(`rgba(${PALE},${k * Math.sin(Math.PI * q)})`); } { let h = 0; for (let r = 0; r < 9; r++) { const m = 19 - r * 2; for (let n = 0; n < m; n++, h++) { if (h >= k * 99) continue; const [a, c] = RND[(h * 7) % 300], x = 220 + (n - (m - 1) / 2) * 7.6 + (a - 0.5) * 5, y = 134 - r * 5 + (c - 0.5) * 3; at(x, y, (a - 0.5) * 0.7, () => { ell(0, 1.4, 6, 2.8); fill('#5f6478'); ell(0, 0, 6, 2.8); fill(h % 3 ? '#b9bfd0' : '#cfd4e0'); ink('246,248,255', 0.9, 0.7); }); } } } for (let n = 0; n < 3; n++) { bowl(322 + n * 30, 134 - (n % 2) * 14, 0.6, w, '214,220,236'); } flow([298, 96], [350, 116], now, w, '226,230,242', 9, 0, 26); one(118, 226, LAMP, 8, 1, now); purse(142, 246, 0.9, 0.7); say(118, 226, -1.2, now, LAMP, 1, 50, 14, 0.4); jesus(270, 214, now, 9); mary(294, 246, now, 7.4); crew([[56, 236], [84, 258], [178, 262], [220, 256]], LAMP, now, 5.8, 0.8);
    },
    thief({ s, now }) {
      // 别人把钱放进钱袋；没人看见的时候，他从袋里一个一个拿出来，藏到自己身后
      const k = ramp(s, 0, 3), w = ramp(s, 3, 7.4); dining(now); g.fillStyle = `rgba(6,8,20,${0.5 * w})`; g.fillRect(L, -400, R - L, 1100); haze(190, 212, 80, 54, 0.9, '200,160,110'); purse(190, 246, 2.4, lerp(1, 0.35, w)); if (s < 3.6) for (let n = 0; n < 5; n++) { const q = cl(s * 1.1 - n * 0.55); if (q > 0 && q < 1) coin(lerp(86 + n * 6, 190, q), lerp(206, 184, q) - Math.sin(Math.PI * q) * 40, 7); } crew([[62, 214], [86, 232], [44, 238], [104, 212]].map(([x, y]) => [x - 70 * w, y]), LAMP, now, 6, 1 - 0.7 * w); const x = 286; for (let n = 0; n < 7; n++) { const q = cl((s - 3.2) * 1.5 - n * 0.75); if (q > 0) coin(lerp(190, 330 + (n % 3) * 15, q), lerp(188, 262 - Math.floor(n / 3) * 5, q) - Math.sin(Math.PI * q) * 34, 7); } haze(x, 216, 60 * w, 46 * w, 0.8 * w, FOE); one(x, 216, LAMP, 9, 1, now); light(x, 216, 3.6 * w + 0.01, FOE, w);
    },
    burial({ s, now }) {
      const k = ramp(s, 0.8, 5), w = ramp(s, 4, 7); dining(now); g.fillStyle = `rgba(10,14,34,${0.6 * k})`; g.fillRect(L, 16, R - L, 136); seen(140, 86, 110, 60, k, '110,120,170'); fade(k, () => { cave(124, 146, 0.94, 1); napkin(166, 146, 0.9); flask(88, 148, 0.72); ring(125, 126, 8, GOLD, 1, 1.5); }); jesus(150, 208, now, 10.5); haze(204, 236, 80 * k, 50 * k, 0.9 * k); mary(204, 236, now, 8); flask(228, 254, 0.74); one(72, 226, LAMP, 7, 0.75, now); purse(50, 244, 0.7, 0.6); for (const [x, y] of [[290, 226], [318, 246], [346, 228], [304, 266], [364, 256]]) { one(x, y, LAMP, 5.4, 0.55 + 0.45 * w, now); bowl(x + 13, y + 14, 0.42, 0); }
    },
    come({ s, now }) {
      const k = ramp(s, 0.2, 6.4), P = curve([-190, 252], [-20, 268], [90, 236], [172, 224]); bright(0.4, 130, [96, 104, 84]); tufts(140, 140, now, 90, '160,190,130'); house(286, 186, 1.2, now, { lit: 0.9, stair: 1 }); house(406, 180, 1, now, { lit: 0.5, stair: 0 }); olive(40, 156, 0.9, now); olive(190, 150, 0.8, now); road(P, 34, 26, 0.7); jesus(252, 218, now, 9.4); haze(290, 226, 70 * k, 50 * k, k, LAZ); laz(290, 226, now, 9.4); rings(290, 226, k, LAZ, 2, 16, now); mob(26, (n, [a, c, d]) => { const T = cl(k * 1.5 - 0.02 - n * 0.02), [x, y] = P(T), ex = 196 + a * 170, ey = 246 + c * 30, q = ramp(T, 0.8, 1); one(lerp(x, n % 3 ? ex : 150 + a * 60, q), lerp(y + (c - 0.5) * 30, ey, q), LAMP, 4.8 + d, 1, now); });
    },
    plot({ s, now }) {
      const k = ramp(s, 0.6, 4), w = ramp(s, 3, 7.4); room(now, { FY: 160, door: 330, open: 0.7 }); g.fillStyle = `rgba(50,8,16,${0.35 * k})`; g.fillRect(L, -400, R - L, 1100); g.fillStyle = 'rgba(10,12,30,0.5)'; g.fillRect(L, 30, 300 - L, 110); for (const [x, c] of [[110, GOLD], [206, LAZ]]) { haze(x, 86, 44, 34, 0.7, c); one(x, 86, c, 9.6, 1, now); for (let n = 0; n < 3; n++) { const r = lerp(46, 15 + n * 5, x > 150 ? k : 1); ring(x, 86, r, '226,92,92', (x > 150 ? k : 1) * (1 - n * 0.25), 1.6); } } crew([[96, 206], [130, 194], [166, 206], [112, 236], [150, 240], [186, 232]], PHAR, now, 7); for (const [x, y] of [[96, 206], [130, 194], [166, 206]]) say(x, y, -1.2, now, '236,120,130', k, 50, 11, 0.4); for (let n = 0; n < 9; n++) { const t = cl(w * 1.7 - n * 0.09), [a, c] = RND[n + 9]; one(lerp(200 + a * 60, 300 + ((n * 0.62) % 1) * 62, t), lerp(250 + c * 24, 180 + n * 5.4, t), t > 0.6 ? '255,220,140' : LAMP, 5, 1, now); }
    },
    branches({ s, now }) {
      // 路边的棕树；人折了树枝，举着往城外走
      const k = ramp(s, 0.4, 6.6); bright(0.75, 130, [104, 122, 84]); sun(330, 24, 13, now); jerusalem(330, 142, 0.62, now, { lit: 0.4 }); tufts(140, 140, now, 90, '180,210,130'); for (const [x, h] of [[-90, 96], [28, 104], [92, 92], [176, 84], [470, 96], [560, 104]]) date(x, 180, h * 1.1); const P = curve([322, 156], [300, 210], [160, 210], [-90, 256]); road(P, 9, 34, 0.8); for (let n = 0; n < 17; n++) { const T = cl(k * 0.72 + 0.32 - n * 0.045), [x, y] = P(T); if (T < 0.03) continue; const r = lerp(2.6, 6.2, T); if (T > 0.3) waver(x, y + ((n * 5) % 3 - 1) * 9 * T, now, r, n, ramp(T, 0.3, 0.46)); else one(x, y, LAMP, r, 1, now); }
    },
    hosanna({ s, now }) {
      const k = ramp(s, 0.4, 3.6), w = ramp(s, 0.4, 7); bright(0.85, 128, [104, 122, 84]); sun(60, 22, 13, now); date(-40, 180, 110); date(34, 172, 96); date(374, 172, 100); date(462, 182, 112); quad([[190, 130], [210, 130], [276, 320], [124, 320]], '#5a5650', '206,186,150', 0.6, 1.1); jesus(200, lerp(150, 196, w), now, lerp(5, 10.5, w), 1, 3); haze(200, lerp(150, 196, w), 90 * w, 60 * w, w); [[128, 196], [272, 196], [96, 220], [304, 220], [62, 206], [338, 206], [122, 250], [278, 250], [74, 256], [326, 256], [30, 238], [370, 238], [-10, 212], [410, 212], [-30, 256], [430, 256]].forEach(([x, y], n) => { waver(x, y, now, 5 + (y - 190) * 0.026, n, 1, 0.5 + 1.4 * k); if (n % 3 === 0) say(x, y - 26, -Math.PI / 2, now, '255,226,150', k, 54, 10, 0.4); });
    },
    colt({ s, now }) {
      const k = ramp(s, 0.6, 3.4), w = ramp(s, 3.6, 6.4); bright(0.75, 130, [104, 118, 84]); tufts(140, 140, now, 90, '170,200,130'); house(78, 182, 1.15, now, { lit: 0.2, stair: -1 }); house(-50, 178, 1, now, { lit: 0.2, stair: 0 }); olive(344, 156, 1.1, now); if (w < 0.2) { path([[114, 178], [140, 206], [188, 204]]); ink('206,176,128', 1 - w * 5, 1.6); } colt(170, 252, 1.35, now, { cloak: w }); const x = lerp(400, 214, k), y = 226; prints((t) => [lerp(430, x, t), 254], k * (1 - w), GOLD, 1.2, 0.1); jesus(lerp(x, 168, w), lerp(y, 178, w) - Math.sin(Math.PI * w) * 14, now, 10.5); crew([[300, 234], [326, 252], [350, 232], [370, 256]], LAMP, now, 5.8);
    },
    ride({ s, now }) {
      // 他骑着驴驹往耶路撒冷去，两边的人举着棕树枝，前面的路上也铺了枝子
      const k = ramp(s, 0.2, 8.4), P = curve([-70, 266], [70, 262], [170, 246], [262, 216]); bright(0.85, 126, [104, 122, 84]); sun(70, 20, 13, now); jerusalem(316, 146, 0.92, now, { lit: 0.5 }); road(curve([-260, 270], [70, 268], [200, 250], [314, 148]), 40, 12, 0.85); for (const [x, y, a] of [[120, 262, 0.1], [170, 254, -0.2], [214, 242, -0.1], [250, 226, -0.4]]) frond(x, y, 30, a); [[10, 206], [52, 200], [94, 204], [136, 196], [176, 192], [214, 186], [-40, 210], [-90, 206]].forEach(([x, y], n) => waver(x, y, now, 5, n)); const [x, y] = P(k), z = lerp(1.2, 0.76, k), st = s < 8.4 ? s * 5 : 0; haze(x, y - 40 * z, 100, 70, 1); colt(x, y, z, now, { step: st, cloak: 1 }); jesus(x - 3 * z, y - 56 * z, now, 9.6 * z + 1); [[40, 284], [92, 280], [226, 268], [272, 254], [306, 238], [-20, 284], [350, 250], [400, 260]].forEach(([u, v], n) => waver(u, v, now, 6, n + 1));
    },
    recall({ s, now }) {
      // 当时一片雾；后来他得了荣耀，他们才想起经上写的和那天的事，两样对上了
      const k = ramp(s, 2.4, 6.6); field(now, 0.12 + 0.3 * k, 176); high(k); seen(300, 88, 80, 56, k, '190,170,120'); fade(0.15 + 0.85 * k, () => { scroll(104, 86, 78, 58, 1, 1, 3); colt(300, 122, 0.8, now, { cloak: 1 }); jesus(298, 76, now, 7.4); for (const [x, a] of [[238, -1.9], [352, -1.2]]) frond(x, 122, 34, a); }); flow([184, 86], [250, 92], now, k, GOLD, 8); flow([250, 92], [184, 86], now, k, HOLY, 8); crew([[96, 226], [130, 212], [166, 230], [204, 214], [240, 232], [276, 212], [306, 230], [148, 256], [220, 260], [288, 258]], LAMP, now, 6); for (const [x, y] of [[96, 226], [166, 230], [240, 232], [306, 230], [204, 214]]) haze(x, y, 40 * k, 28 * k, k); if (k < 0.98) for (let n = 0; n < 14; n++) { const [a, c] = RND[n + 55]; haze(50 + a * 300 + Math.sin(now * 0.3 + n) * 10, 70 + c * 150, 86, 34, 1.3 * (1 - k), '104,118,160'); }
    },
    witness({ s, now }) {
      const k = ramp(s, 0.4, 3.4), w = ramp(s, 2.6, 7.4); field(now, 0.35, 146); seen(110, 84, 90, 60, k, '170,190,130'); fade(k, () => { cave(104, 122, 0.78, 1, () => laz(0, -18, now, 9)); }); const told = [[70, 206], [100, 222], [128, 204], [84, 244], [120, 250]]; for (const [x, y] of told) { haze(x, y, 30, 22, 0.8, LAZ); one(x, y, LAMP, 6, 1, now); say(x, y, 0, now, LAZ, k * 0.9, 70, 10, 0.4); } mob(20, (n, [a, c, d]) => { const x0 = 176 + a * 90, y = 200 + c * 66, t = ramp(s, 2.8 + a * 2, 5.4 + a * 2); waver(lerp(x0, x0 + 74, t), y, now, 4.6 + d, n, ramp(s, 2.4 + a * 2, 3.6 + a * 2)); }); jesus(384, 214, now, 9, w);
    },
    world({ s, now }) {
      // 法利赛人站在一边的屋顶上；人像河一样，都往他那里流
      const k = ramp(s, 0.4, 7); bright(0.35, 118, [70, 82, 82]); jerusalem(330, 128, 0.44, now, { lit: 0.4 }); house(56, 196, 1.75, now, { lit: 0.3, stair: 0 }); house(-90, 190, 1.4, now, { lit: 0.3, stair: 0 }); crew([[24, 128], [54, 124], [86, 128]], PHAR, now, 7); say(54, 124, 0.1, now, PHAR, 1, 40, 12, 0.4); const P = curve([-200, 292], [120, 290], [190, 200], [420, 190]); haze(328, 196, 120, 70, 1.1); for (let n = 0; n < 110; n++) { const [a, c, d] = RND[n + 30], T = (n / 110) * 0.78 * (0.3 + 0.7 * k) + a * 0.02, [x, y] = P(T), w = lerp(36, 17, T); folk(x + (d - 0.5) * 18, y + (c - 0.5) * 2 * w, cl(k * 3 + 0.3), lerp(5, 2.8, T)); } const [x, y] = P(0.8); jesus(x, y, now, 8.6);
    },
    greeks({ s, now }) {
      // 上殿去的人里，有几个是外族人；院子里一道矮石栏，他们停在外面
      const k = ramp(s, 0.4, 5.4); court(now, 0.4, 150); g.fillStyle = '#3c4462'; for (let x = L; x < R; x += 24) { if (x > 178 && x < 212) continue; box(x, 188, 21, 13, '#474f6e', STONE, 0.7, 0.9); } mob(22, (n, [a, c, d]) => { const x0 = -60 + a * 520, t = ramp(s, a, 3.4 + a * 2); one(lerp(x0, 200 + (a - 0.5) * 170, t), lerp(236 + c * 40, 170 + c * 9, t), LAMP, lerp(5.4, 3.6, t), 1, now); }); for (const [n, x, y] of [[0, 158, 226], [1, 188, 238], [2, 220, 228], [3, 172, 256]]) { const u = lerp(x - 250 - n * 12, x, k); haze(u, y, 40, 30, 0.7, GREEK); one(u, y, GREEK, 6.8, 1, now); }
    },
    ask({ s, now }) {
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.6, 6); court(now, 0.35, 146); haze(330, 190, 80, 56, 1); jesus(330, 188, now, 7); mob(16, (n, [a, c]) => one(272 + a * 120, 196 + c * 34, LAMP, 4.6, 0.9, now)); [[74, 224], [100, 242], [64, 250], [122, 220]].forEach(([x, y], n) => { const u = lerp(x - 90, x, k); one(u, y, GREEK, 7, 1, now); if (n === 3) say(u, y, 0.05, now, GREEK, w, 58, 13, 0.4); }); one(204, 226, LAMP, 8, 1, now); ring(204, 226, 13, LAMP, 0.9, 1.2); for (let n = 0; n < 16; n++) { const q = n / 15; if (q < w) { ell(lerp(126, 324, q), 212 - Math.sin(Math.PI * q) * 60 - q * 16, 2, 2); fill(`rgba(${GREEK},0.8)`); } }
    },
    relay({ s, now }) {
      const X = [[52, 236], [146, 222], [236, 238], [336, 214]], k = cl(s / 7) * 3; court(now, 0.35, 146); for (let n = 0; n < 3; n++) { const q = cl(k - n), [a, c] = X[n], [u, v] = X[n + 1]; for (let m = 1; m < 12; m++) { const t = m / 12; if (t < q) { ell(lerp(a, u, t), lerp(c, v, t) - Math.sin(Math.PI * t) * 26, 1.9, 1.9); fill(`rgba(${GREEK},0.9)`); } } if (q > 0 && q < 1) light(lerp(a, u, q), lerp(c, v, q) - Math.sin(Math.PI * q) * 26, 4, GREEK, 1); } crew([[38, 230], [58, 246], [26, 250], [70, 228]], GREEK, now, 6.4); for (const n of [1, 2]) { const [x, y] = X[n], a = cl(k - n + 0.2); haze(x, y, 60 * a, 44 * a, a, GREEK); one(x, y, LAMP, 8, 1, now); ring(x, y, 13, LAMP, 1, 1.2); if (n === 2) ring(x, y, 17, LAMP, 0.8, 1); } jesus(336, 214, now, 9.6 + 1.6 * cl(k - 2.7));
    },
    hour({ s, now }) {
      // 天边的太阳一直升，升到正在他背后的那一刻
      const k = ramp(s, 0.4, 6.4), y = lerp(196, 118, k); sky(1 - 0.7 * k); K.dawn(k); haze(200, y, 420 * k, 230 * k, 1.5 * k, '255,206,130'); glow(200, y, 0.75 * k, now, 220); light(200, y, 27, '255,226,160', 0.95); hills(156, L, R, 0.8); path([[L, 168], [60, 166], [130, 150], [200, 143], [270, 150], [340, 166], [R, 168], [R, 700], [L, 700]]); g.closePath(); fill(C([22, 28, 48], [84, 78, 76], k)); ink(GOLD, 0.4 + 0.6 * k, 1.4); jesus(200, 124, now, 9.6, 1, 3); crew([[96, 214], [130, 230], [170, 222], [228, 224], [268, 232], [304, 214]], LAMP, now, 5.8); crew([[68, 246], [330, 246]], GREEK, now, 6);
    },
    wheat({ s, now }) {
      // 左边一粒，留在石头上，一直是一粒；右边一粒掉进土里，裂开、没了，长出一棵，结出许多粒
      const f = ramp(s, 0.4, 2), c = ramp(s, 2, 3.8), k = ramp(s, 3.4, 7), e = ramp(s, 6, 9); bright(0.2 + 0.7 * k, 150, [110, 112, 80]); if (k > 0.02) sun(60, 22, 13, now, k); const GY = 172; path([[L, GY], [40, GY - 3], [140, GY], [260, GY - 4], [R, GY], [R, 700], [L, 700]]); g.closePath(); fill('#3d2f2c'); ink('214,170,120', 1, 1.6); for (let n = 0; n < 70; n++) { const [a, d, z] = RND[n + 60]; ell(L + a * (R - L), GY + 12 + d * 110, 2 + z * 4, 1.4 + z * 2.4, a * 6); fill(n % 3 ? 'rgba(190,150,118,0.24)' : 'rgba(20,12,12,0.4)'); }
      const grain = (x, y, r, a, t = 0) => fade(a, () => at(x, y, t, () => { haze(0, 0, r * 3.4, r * 3, 0.7); shape([[0, -r], [r * 0.78, -r * 0.4, r * 0.5, r * 0.62], [0, r * 1.15, -r * 0.5, r * 0.62], [-r * 0.78, -r * 0.4, 0, -r]]); g.closePath(); fill('#d9a24e'); ink('255,232,170', 1, 1.2); shape([[0, -r * 0.72], [r * 0.14, 0, 0, r * 0.76]]); ink('130,80,36', 0.9, 1.1); })); quad([[54, GY + 2], [62, GY - 13], [114, GY - 14], [124, GY + 2]], '#6d7088', STONE, 1, 1.4); grain(88, GY - 24, 11, 1, 1.35);
      const gy = lerp(64, 226, f); grain(256, gy, 13, 1 - 0.85 * ramp(s, 3.6, 6.4), 0.2 * f); if (c > 0) { seg(256, 218, 256 + 3 * c, 238, '40,20,16', c, 2); for (const [u, v] of [[-22, 34], [-8, 44], [10, 42], [26, 32], [-34, 18], [36, 16]]) { shape([[256, 234], [256 + u * 0.3 * c, 234 + v * 0.7 * c, 256 + u * c, 234 + v * c]]); ink('236,214,176', 0.9 * c, 1.5); } } if (k > 0) { const top = lerp(224, 62, k); const S = [[0, 0], [-26, 20], [24, 26], [-46, 44], [46, 48]]; S.forEach(([u, v], n) => { const q = n ? ramp(k, 0.4, 1) : 1; if (q <= 0) return; const x1 = 256 + u * q, y1 = lerp(224, top + v, q); shape([[256, 224], [256 + u * 0.2, lerp(224, y1, 0.6), x1, y1]]); ink('196,190,96', 1, 2.6); if (n < 3) { const h = lerp(224, y1, 0.5); shape([[256 + u * 0.3, h], [256 + u * 0.3 + (n % 2 ? -22 : 22) * q, h - 24 * q, 256 + u * 0.3 + (n % 2 ? -36 : 36) * q, h - 6 * q]]); ink('150,190,96', 1, 2.4); } const r = ramp(e, 0, 1); if (r > 0.02) { for (let m = 0; m < 6; m++) for (const d of [-1, 1]) at(x1 + d * 4.4, y1 - m * 7 * r, d * 0.5, () => { ell(0, 0, 3.4 * r, 5.6 * r); fill('#e2b256'); ink('255,236,180', 1, 0.8); seg(0, -5 * r, d * 2.4, -15 * r, '255,232,170', 0.8, 0.8); }); haze(x1, y1 - 16, 34 * r, 40 * r, 0.8 * r); } }); }
    },
    keep({ s, now }) {
      // 左边的把自己的光用墙围起来，里面越来越暗；右边的把光一点点给出去，自己反倒越来越亮
      const k = ramp(s, 0.6, 3.2), w = ramp(s, 2.4, 7.6); sky(1); hills(150, L, R, 0.7); ground(156, '#1c2440'); seg(200, 120, 200, 290, STONE, 0.18, 1); one(96, 210, LAMP, lerp(9, 7, w), 1 - 0.9 * w, now); ring(96, 210, 8, '120,134,176', w, 1.3); for (let r = 0; r < 6; r++) for (let n = 0; n < 5; n++) { const a = cl(k * 6 - r); if (a <= 0) continue; for (const e of [-1, 1]) box(96 + e * 36 - 8, 232 - r * 12 - (1 - a) * 30, 16, 11, '#565c78', STONE, 0.8 * a, 0.9); if (r > 4 && n < 5) box(52 + n * 18, 160 - (1 - a) * 30, 17, 11, '#565c78', STONE, 0.8 * a, 0.9); } haze(300, 206, 150 * w, 100 * w, 1.4 * w); one(300, 206, w > 0.4 ? '255,226,150' : LAMP, lerp(9, 12, w), 1, now); [[246, 176], [354, 178], [238, 226], [366, 232], [270, 256], [332, 258], [300, 156]].forEach(([x, y], n) => { const t = ramp(s, 1.6 + n * 0.55, 3 + n * 0.55); flow([300, 206], [x, y], now, t, GOLD, 4, n * 0.2); ring(x, y, 5.4, '120,134,176', 1 - t, 1.2); fade(t, () => light(x, y, 5.6, '255,220,140', 1)); }); rings(300, 206, w, GOLD, 3, 20, now);
    },
    serve({ s, now }) {
      const k = ramp(s, 0.4, 6.4), P = curve([-180, 280], [70, 272], [180, 190], [320, 128]); sky(1); high(0.4 + 0.6 * k, 330, 0.8); hills(150, L, R, 0.7); path([[L, 236], [60, 232], [170, 192], [270, 142], [330, 126], [400, 124], [R, 122], [R, 700], [L, 700]]); g.closePath(); fill('#222b48'); ink(STONE, 0.8, 1.2); road(P, 34, 12, 0.8); const T = lerp(0.4, 0.94, k), [x, y] = P(T); prints(P, T, GOLD, 1.2, 0.04, 0.1); for (let n = 0; n < 7; n++) { const t = Math.max(0, T - 0.075 - n * 0.06), [u, v] = P(t), h = ramp(k, 0.7 + n * 0.03, 1); haze(u, v - 6, 34 * h, 26 * h, 1.2 * h, HOLY); if (h > 0.1) flow([330, -30], [u, v - 8], now, h * 0.8, HOLY, 5, n * 0.14); one(u, v - 6, n % 3 === 2 ? GREEK : LAMP, 6, 1, now); } jesus(x, y - 8, now, 9.4, 1, 3);
    },
    trouble({ s, now }) {
      // 黑压过来，他的光抖动；可是他没有走开
      const k = ramp(s, 0.4, 4), w = ramp(s, 4.8, 7); field(now, 0.12, 168); gloom(now, k, lerp(120, 34, k)); haze(200, 206, 110, 80, 1); const j = Math.sin(now * 11) * 2 * k * (1 - w); for (let n = 0; n < 4; n++) { g.beginPath(); for (let m = 0; m <= 72; m++) { const t = (m / 72) * TAU, r = (18 + n * 11) * (1 + 0.085 * k * (1 - 0.8 * w) * (Math.sin(t * 5 + now * 3) + 0.6 * Math.sin(t * 9 - now * 4))), u = 200 + Math.cos(t) * r, v = 206 + Math.sin(t) * r; m ? g.lineTo(u, v) : g.moveTo(u, v); } ink(GOLD, 0.95 - n * 0.2, 1.6); } one(200 + j, 206, GOLD, 11, 1, now); for (let n = 0; n < 16; n++) { const q = n / 15; if (q < w) { ell(200 + Math.sin(q * 6 + now) * 3, lerp(190, -40, q), 2, 2.4); fill(`rgba(${GOLD},0.9)`); } }
    },
    voice({ s, now }) {
      // 天开了：声音像光一圈一圈下来，一回，又一回更大的
      const k = ramp(s, 0.6, 3), w = ramp(s, 3.6, 7); field(now, 0.15, 172); high(0.5 * k + 0.6 * w); glow(200, 0, 0.4 * k + 0.6 * w, now, 210); for (const [a, r, lw] of [[k, 96, 2.6], [w, 196, 4.4]]) for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(200, -20, r * a + n * 11, 0.35, Math.PI - 0.35); ink('255,238,196', a * (0.9 - n * 0.2), lw - n * 0.5); } haze(200, 222, 170 * w, 70 * w, 1.1 * w); jesus(200, 218, now, 10.5, 1, 3); crew([[88, 240], [118, 256], [282, 256], [312, 240], [58, 262], [342, 262]], LAMP, now, 5.6);
    },
    thunder({ s, now }) {
      const k = ramp(s, 0.4, 2.6), w = ramp(s, 2.8, 6), fl = Math.max(0, Math.sin(now * 2.6)) ** 8; field(now, 0.1, 172); seg(200, 180, 200, 180, STONE, 0, 1); for (let n = 0; n < 11; n++) { const [a, c] = RND[n + 70]; haze(20 + a * 150, 48 + c * 34, 64, 34, 1.5 * k, '92,104,146'); } path([[118, 72], [98, 104], [114, 106], [92, 146]]); ink('236,240,255', k * (0.5 + 0.5 * fl), 2.6); haze(104, 104, 70, 70, k * (0.3 + 0.7 * fl), '190,206,255'); haze(300, 84, 84 * w, 70 * w, 1.4 * w, HOLY); fade(w, () => { angel(300, 82, now, 1, 0.95); }); crew([[56, 226], [84, 242], [112, 224], [136, 246], [98, 262]], LAMP, now, 6); say(100, 226, -1.6, now, LAMP, k, 46, 13, 0.4); crew([[266, 240], [292, 224], [318, 242], [344, 226], [306, 262]], LAMP, now, 6); say(306, 226, -1.6, now, LAMP, w, 46, 13, 0.4); jesus(200, 214, now, 9.4);
    },
    foryou({ s, now }) {
      const k = ramp(s, 0.6, 6); field(now, 0.2, 166); high(0.9); jesus(200, 200, now, 9.6); const S = [[60, 226], [92, 246], [124, 226], [276, 226], [308, 246], [340, 226], [156, 256], [244, 256], [200, 262], [28, 252], [372, 252]]; S.forEach(([x, y], n) => { const t = ramp(s, 0.8 + n * 0.32, 2.8 + n * 0.32); for (let m = 0; m < 22; m++) { const q = m / 21; if (q < t) { ell(lerp(200 + (x - 200) * 0.2, x, q), lerp(-40, y - 10, q), 1.7, 2.2); fill(`rgba(${HOLY},0.7)`); } } haze(x, y, 38 * t, 28 * t, 1.1 * t, HOLY); one(x, y, LAMP, 6, 0.6 + 0.4 * t, now); });
    },
    cast({ s, now }) {
      // 一团红黑的影原来罩在地上；光照进来，把它赶到外头去
      const k = ramp(s, 1, 7), x = lerp(170, 440, k); sky(1); haze(lerp(-160, 120, k), 90, 420 * k + 40, 260 * k + 20, 1.5 * k); hills(150, L, R, 0.7); ground(156, C([18, 22, 40], [76, 78, 82], k)); village(70, 190, 0.6, 0.1 + 0.9 * ramp(k, 0, 0.5), now); village(250, 200, 0.6, 0.1 + 0.9 * ramp(k, 0.4, 0.8), now, 3); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 7]; pall(x + (a - 0.5) * 190, 104 + c * 116, 1.15, now + n, 0.6); } for (let n = 0; n < 7; n++) { const y = 70 + n * 26, u = x - 150 - (n % 3) * 26; if (k > 0.05) seg(u - 70, y, u, y, '255,226,160', 0.55 * k, 1.4); } jesus(lerp(-30, 150, k), 236, now, 10, 1, 3); mob(9, (n, [a, c]) => { const u = 30 + n * 42; one(u, 262 + c * 12, LAMP, 5, 0.35 + 0.65 * cl((x - 100 - u) / 60), now); });
    },
    lifted({ s, now }) {
      // 他的光从地上升起来，四面八方的光都往他那里去
      const k = ramp(s, 0.6, 4), w = ramp(s, 2.6, 8), y = lerp(196, 82, k); sky(1); glow(200, y, 0.65 * k, now, 210); hills(166, L, R, 0.7); path([[L, 236], [70, 230], [140, 214], [200, 208], [260, 214], [330, 230], [R, 236], [R, 700], [L, 700]]); g.closePath(); fill(C([22, 28, 48], [72, 68, 78], k)); ink(STONE, 0.9, 1.2); for (let n = 0; n < 12; n++) { const q = n / 11; if (q < k) { ell(200, lerp(206, y + 18, q), 1.8, 2.2); fill(`rgba(${GOLD},0.6)`); } } mob(56, (n, [a, c]) => { const t0 = a * Math.PI, x0 = 200 + Math.cos(t0) * 340, y0 = 262 + Math.sin(c * 6) * 14, q = ramp(s, 2.6 + c * 1.8, 6 + c * 2), r = 40 + (n % 5) * 17, x1 = 200 + Math.cos(n * 2.4) * r * 1.3, y1 = lerp(212, y + 34, 0.55 + (n % 7) * 0.06) + Math.sin(n * 2.4) * r * 0.32, x = lerp(x0, x1, q), v = lerp(y0, y1, q) + Math.sin(Math.PI * q) * 20; if (q > 0.03 && q < 0.97) seg(x, v, lerp(x, x0, 0.14), lerp(v, y0, 0.14) + 3, PALE, 0.5, 1); folk(x, v, 1, 4.2, n % 6 === 0 ? GREEK : LAMP); }); jesus(200, y, now, lerp(10, 13, k), 1, 3);
    },
    who({ s, now }) {
      // 他们心里两样对不上：经书上说那一位永远在，一直亮着；他却说要被举起来
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.8, 6.4); field(now, 0.15, 172); seen(100, 84, 90, 60, k, '180,160,110'); fade(k, () => { scroll(66, 88, 54, 62, 1, 1, 2); glow(146, 84, 0.18, now, 60); light(146, 84, 9, GOLD, 1); for (let n = 0; n < 3; n++) ring(146, 84, 15 + n * 7, GOLD, 0.7 - n * 0.2, 1.1); }); seen(306, 84, 80, 60, w); fade(w, () => { const y = lerp(116, 62, 0.5 - 0.5 * Math.cos(now * 0.8)); seg(262, 128, 350, 128, STONE, 0.9, 1.3); for (let n = 0; n < 7; n++) { ell(306, lerp(124, y + 13, n / 6), 1.6, 2); fill(`rgba(${GOLD},0.6)`); } light(306, y, 8, GOLD, 1); }); crew([[70, 230], [104, 216], [138, 234], [168, 218], [90, 256], [128, 262], [160, 254]], LAMP, now, 6); say(168, 220, 0.05, now, LAMP, w, 90, 14, 0.4); say(138, 232, 0.02, now, LAMP, w, 120, 12, 0.3); jesus(300, 226, now, 10);
    },
    walk({ s, now }) {
      // 太阳快落山，跟着光走的人看得见路；黑暗从后头追上来，落在后面的那个不知道往哪里去
      const k = ramp(s, 0.4, 8); bright(0.55, 134, [100, 88, 80]); haze(330, 128, 260, 90, 1.3, '255,170,90'); sun(344, lerp(74, 116, k), 14, now); g.fillStyle = C([74, 66, 70], [54, 50, 66], k); g.fillRect(L, 136, R - L, 500); seg(L, 136, R, 136, GOLD, 0.6, 1.2); tufts(146, 130, now, 60, '190,180,120'); road((t) => [lerp(L, R, t), 226], 34, 34, 0.8); const e = lerp(-150, 150, k); for (let n = 0; n < 26; n++) { g.fillStyle = 'rgba(6,8,20,0.12)'; g.fillRect(L, -400, e - n * 9 - L, 1100); } const x = lerp(120, 312, k); haze(x, 218, 120, 80, 1.3); prints((t) => [lerp(-40, x, t), 232], 1, GOLD, 1.2, 0.05); for (let n = 0; n < 8; n++) one(x - 30 - n * 15, 214 + (n % 3) * 11, LAMP, 5.8, 1, now); jesus(x, 216, now, 10); const lost = Array.from({ length: 60 }, (_, n) => { const t = (n / 59) * ramp(s, 1.6, 8); return [36 + Math.sin(t * 11) * 40 + t * 20, 218 + Math.sin(t * 17 + 1) * 34 + t * 10]; }); for (let n = 0; n < 60; n += 3) { ell(...lost[n], 1.5, 1.5); fill('rgba(150,164,206,0.6)'); } one(...lost[59], '132,146,184', 6, 1, now);
    },
    children({ s, now }) {
      field(now, 0.08, 160); haze(200, 206, 110, 80, 1.2); jesus(200, 204, now, 11, 1, 3); for (let r = 0; r < 3; r++) { const m = 7 + r * 5; for (let n = 0; n < m; n++) { const t = (n / m) * TAU + r * 0.3, x = 200 + Math.cos(t) * (58 + r * 50), y = 216 + Math.sin(t) * (24 + r * 17), q = ramp(s, 0.8 + r * 1.9 + (n % 4) * 0.2, 2.2 + r * 1.9 + (n % 4) * 0.2); if (q > 0 && q < 1) light(lerp(200, x, q), lerp(204, y, q) - Math.sin(Math.PI * q) * 12, 2.6, GOLD, 1); one(x, y, LAMP, 5, 0.6 * (1 - q), now); haze(x, y, 40 * q, 30 * q, 1.1 * q); light(x, y, 5.6, '255,222,140', q); if (q > 0.9) for (let z = 0; z < 6; z++) { const a = z * 1.047 + now * 0.3; seg(x + Math.cos(a) * 8, y + Math.sin(a) * 8, x + Math.cos(a) * 11, y + Math.sin(a) * 11, GOLD, 0.7, 1); } } }
    },
    hidden({ s, now }) {
      const k = ramp(s, 0.4, 5.6), P = curve([200, 226], [250, 210], [300, 190], [352, 152]), [x, y] = P(k), a = 1 - ramp(s, 4.6, 6.4); field(now, 0.3 * (1 - 0.8 * k), 140); prints(P, k, GOLD, 1.2, 0.06, 0.1); haze(x, y, 90 * a, 60 * a, a); jesus(x, y, now, lerp(10, 5.4, k), a); for (const [u, v, q] of [[318, 160, 1.1], [352, 168, 1.35], [388, 160, 1.15], [430, 170, 1.3], [500, 164, 1.2]]) olive(u, v, q, now); ring(200, 226, 10, GOLD, ramp(s, 1.4, 3.4), 1.5); crew([[128, 222], [152, 246], [104, 246], [196, 262], [238, 254], [76, 230], [258, 232], [160, 206]], LAMP, now, 5.8, 1 - 0.3 * k);
    },
    signs({ s, now }) {
      // 一件一件的神迹摆在面前；底下的人还是掉头走开
      const T = (n) => ramp(s, 0.2 + n * 0.8, 1.4 + n * 0.8), w = ramp(s, 4.4, 8); field(now, 0.12, 170); const Y = 122; fade(T(0), () => { haze(52, Y - 24, 54, 46, 0.9); stoneJar(42, Y, 0.78, 0.95, '196,84,110', 0); bowl(76, Y, 0.8, 1, '196,84,110'); }); fade(T(1), () => { haze(132, Y - 16, 54, 40, 0.9); for (const [u, v] of [[-16, 0], [16, 1], [0, -10]]) { ell(132 + u, Y - 6 + v + 3, 17, 7); fill('#7a5630'); loaf(132 + u, Y - 6 + v, 17); } }); fade(T(2), () => { haze(212, Y - 22, 54, 46, 1, BORN); born(212, Y - 22, now, 9.6); }); fade(T(3), () => { haze(312, Y - 28, 84, 54, 1, LAZ); cave(300, Y + 6, 0.72, 1); laz(272, Y - 4, now, 8); }); jesus(200, 206, now, 9.6); mob(22, (n, [a, c, d]) => { const e = n % 2 ? 1 : -1, x = 200 + e * lerp(32 + a * 90, 84 + a * 170, w); one(x, 214 + c * 52, LAMP, 4.8 + d, 1 - 0.55 * w, now); });
    },
    arm({ s, now }) {
      // 高处的大能像一道宽宽的光伸下来，伸到地上；可是只有一两个人转过来
      const k = ramp(s, 0.8, 5), w = ramp(s, 4, 7.4); sky(1); high(0.9, 320, 0.8); hills(158, L, R, 0.7); ground(164, '#1c2440'); const P = (t) => [lerp(350, 150, t), lerp(-50, 226, t) - Math.sin(Math.PI * t) * 26]; for (let n = 0; n < 40; n++) { const t = n / 39; if (t < k) { const [x, y] = P(t); haze(x, y, 54, 40, 0.62, HOLY); } } for (let e = -3; e <= 3; e++) { path(Array.from({ length: 30 }, (_, n) => { const [x, y] = P((n / 29) * k); return [x + e * 7, y + e * 4]; })); ink('255,240,206', 0.5 * k, 1.4); } mob(20, (n, [a, c, d]) => { const x = 20 + a * 350, y = 226 + c * 42, near = Math.hypot(x - 150, y - 232) < 26; one(x, y, LAMP, 5 + d, near ? 1 : 0.45, now); if (near) { haze(x, y, 36 * w, 28 * w, 1.2 * w); light(x, y, 5 + d, '255,222,140', w); } }); one(322, 192, PRIEST, 7.4, 1, now); scroll(354, 196, 24, 28, 1, 1, 1); say(322, 192, Math.PI, now, PRIEST, 1, 50, 13, 0.4);
    },
    blinded({ s, now }) {
      // 大光就在面前，他们四周却一个个黑下来
      const k = ramp(s, 0.6, 6.8); sky(1); glow(200, 108, 0.62, now, 200); jesus(200, 108, now, 12, 1, 3); hills(166, L, R, 0.7); ground(172, '#262e48'); [[52, 220], [96, 238], [140, 218], [184, 242], [228, 220], [272, 240], [316, 220], [356, 238], [118, 264], [250, 266]].forEach(([x, y], n) => { const t = ramp(s, 0.6 + n * 0.45, 2.6 + n * 0.45); one(x, y, LAMP, 6, 1 - 0.72 * t, now); for (const q of [1, 0.75, 0.5]) haze(x + Math.sin(now * 0.4 + n) * 3, y - 2, 58 * q, 44 * q, 0.95 * t, '4,5,12'); });
    },
    isaiah({ s, now }) {
      // 很久以前，以赛亚在殿里看见的：高处的荣光，光的边缘垂下来铺满圣殿
      const k = ramp(s, 0.6, 6.4); sky(1); high(0.3 + 0.7 * k); glow(200, 26, 0.9 * k, now, 230); temple(200, 212, 1.24, now, { door: 0.9 * k, glow: 0.4 + 0.6 * k }); g.fillStyle = '#232b46'; g.fillRect(L, 212, R - L, 500); seg(L, 212, R, 212, STONE, 0.8, 1.2); for (let n = 0; n < 15; n++) { const e = (n - 7) / 7; path(Array.from({ length: 26 }, (_, m) => { const t = (m / 25) * k; return [200 + e * (20 + 170 * t ** 1.4) + Math.sin(t * 7 + n - now * 0.6) * 5 * t, 6 + t * 216]; })); ink('255,236,190', 0.5 * k, 1.7); } haze(200, 224, 260 * k, 60 * k, 1.1 * k, HOLY); one(200, 250, PRIEST, 8, 1, now); scroll(236, 254, 26, 26, 1, 1, 1); if (k > 0.5) rings(200, 250, k, HOLY, 2, 15, now);
    },
    afraid({ s, now }) {
      // 会堂里的官长，心里有一点金色，赶紧遮住；旁边的人盯着，门外是黑的
      const k = ramp(s, 0.2, 1.6), w = ramp(s, 2.6, 7); room(now, { FY: 164, door: 330, open: 0 }); box(306, 80, 48, 84, '#05070f', WOOD, 1, 2.4); lamp(70, 100, now, 1, 0.9); g.fillStyle = '#39415e'; g.fillRect(L, 184, 280 - L, 14); seg(L, 184, 280, 184, STONE, 0.8, 1.2); scroll(150, 122, 44, 40, 1, 1, 2); const S = [[58, 212], [104, 226], [150, 212], [196, 228], [242, 212]]; S.forEach(([x, y]) => { haze(x, y, 56 * k * (1 - 0.85 * w), 42 * k * (1 - 0.85 * w), 1.2 * k); one(x, y, PHAR, 9.4, 1, now); light(x, y, 4.4, GOLD, k * (1 - 0.7 * w)); for (const q of [1, 0.7]) haze(x, y, 44 * q, 34 * q, 1.5 * w, '8,8,22'); one(x, y, PHAR, 8.6, 0.55 * w, now); }); [[80, 262], [160, 266], [230, 262]].forEach(([x, y]) => { one(x, y, PHAR, 7, 1, now); say(x, y, -1.3, now, '236,130,140', w, 32, 11, 0.4); }); { const q = cl((w * 1.25) % 1.25); prints((t) => [lerp(264, 330, t), lerp(244, 160, t)], q, FOE, 1.2, 0.12); one(lerp(264, 330, q), lerp(240, 148, q), PHAR, lerp(7, 5, q), w * (1 - 0.75 * q), now); }
    },
    praise({ s, now }) {
      // 上面的光和旁边人群的称赞，他往人群那边去了
      const k = ramp(s, 0.8, 6.4); sky(0.9); high(1 - 0.55 * k, 90, 0.7); hills(156, L, R, 0.7); ground(162, '#262e4a'); const x = lerp(120, 272, k), y = 218; prints((t) => [lerp(96, x, t), 236], k, PHAR, 1.2, 0.08); for (let n = 0; n < 12; n++) { const q = n / 11; ell(lerp(90, 104, q), lerp(10, 200, q), 2, 2.4); fill(`rgba(${HOLY},${0.85 * (1 - 0.75 * k)})`); } ring(104, 218, 11, HOLY, 0.7 * k, 1.2); haze(300, 224, 110 * k, 60 * k, 1.1 * k, '246,150,190'); mob(18, (n, [a, c, d]) => { const t = (n / 18) * TAU, u = 296 + Math.cos(t) * (46 + a * 26), v = 226 + Math.sin(t) * (26 + c * 14); one(u, v, LAMP, 4.8 + d, 1, now); if (n % 2) say(u, v, Math.atan2(y - v, x - u), now, '255,196,214', k, 22, 8, 0.5); }); haze(x, y, 46 * k, 36 * k, k, '246,150,190'); one(x, y, PHAR, lerp(8, 11.5, k), 1, now);
    },
    see({ s, now }) {
      // 看着他，看进去，里面和后头就是高处的那一片光
      const k = ramp(s, 0.8, 6); sky(1); haze(200, 130, 460 * k, 280 * k, 1.5 * k, HOLY); glow(200, 130, 0.8 * k, now, 230); hills(180, L, R, 0.7); ground(186, C([22, 28, 48], [72, 74, 86], k)); for (let n = 0; n < 6; n++) ring(200, 130, 24 + n * 17 * k + n * 3, HOLY, k * (0.8 - n * 0.11), 1.5); jesus(200, 130, now, 13, 1, 2); light(200, 130, 7.4, HOLY, k); for (const [x, y] of [[112, 244], [152, 256], [200, 260], [248, 256], [288, 244]]) { for (let n = 0; n < 9; n++) { const q = n / 9; if (q < k) { ell(lerp(x, 200, q), lerp(y, 142, q), 1.5, 1.5); fill(`rgba(${LAMP},0.75)`); } } haze(x, y, 30 * k, 22 * k, k); one(x, y, LAMP, 6.4, 1, now); }
    },
    light({ s, now }) {
      const k = ramp(s, 0.4, 7.4), y = lerp(-30, 170, k); sky(1); glow(200, y, 0.35 + 0.65 * k, now, 230); hills(150, L, R, 0.8); ground(156, C([10, 13, 26], [80, 80, 84], ramp(k, 0.3, 1))); village(58, 194, 0.6, ramp(k, 0.5, 0.9), now); village(334, 198, 0.62, ramp(k, 0.6, 1), now, 3); gloom(now, 1 - 0.85 * k, 20 + 150 * k); jesus(200, y, now, 13, 1, 3); mob(24, (n, [a, c, d]) => { const x = 10 + a * 380, v = 222 + c * 50, t = ramp(k, 0.4 + Math.abs(x - 200) / 500, 0.7 + Math.abs(x - 200) / 500); one(x, v, '104,116,156', 4.8 + d, 0.7 * (1 - t), now); haze(x, v, 30 * t, 22 * t, t); light(x, v, 4.8 + d, '255,226,160', t); });
    },
    save({ s, now }) {
      // 有一个听了掉头就走，走进黑水里；他不去定罪，光却跟过去，把他拉上来
      const a = ramp(s, 0.2, 2.4), k = ramp(s, 2.8, 7); sky(1); hills(136, L, R, 0.7); ground(142, '#1f2742'); path([[214, 292], [222, 214], [262, 184], [330, 176], [R, 172], [R, 700], [214, 700]]); g.closePath(); fill('#080c1c'); ink('90,110,160', 0.9, 1.4); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 30], x = 250 + u * 270, y = 198 + v * 80; seg(x, y, x + 20, y + Math.sin(now + n) * 1.5, '110,130,180', 0.5, 1); } const x = a < 1 ? lerp(150, 306, a) : lerp(306, 184, k), y = a < 1 ? lerp(226, 246, a) : lerp(246, 224, k) - Math.sin(Math.PI * k) * 10; for (let n = 0; n < 5; n++) { path(Array.from({ length: 24 }, (_, m) => { const t = (m / 23) * ramp(s, 2.2, 3.6); return [lerp(118, x, t), lerp(208, y, t) - Math.sin(Math.PI * t) * (24 - n * 5) + Math.sin(t * 9 + now + n) * 2]; })); ink(GOLD, 0.8 * ramp(s, 2.2, 3.2), 1.4); } haze(x, y, 60 * k, 44 * k, 1.2 * k); if (k < 0.6 && a > 0.6) { g.beginPath(); g.ellipse(x, y + 7, 14, 4, 0, 0, TAU); ink('150,170,214', 0.8, 1.1); } one(x, y, LAMP, 7, lerp(1, 0.4, a) + 0.6 * k, now); jesus(110, 212, now, 11, 1, 3); crew([[56, 232], [78, 254], [36, 256]], LAMP, now, 5.8);
    },
    word({ s, now }) {
      // 他关上门不听；说过的话像一行光留在门外。到了末日天亮，门开了，那行光还在他面前
      const a = ramp(s, 0.4, 2), k = ramp(s, 4, 7.6); sky(1 - 0.5 * k); K.dawn(k); haze(130, 146, 420 * k, 130 * k, 1.5 * k, '255,206,130'); hills(150, L, R, 0.7); ground(156, C([24, 30, 50], [76, 72, 78], k)); const X = 300, Y = 236; box(X - 62, Y - 100, 142, 100, '#38425f', STONE, 1, 1.6); box(X - 68, Y - 108, 154, 9, '#4a5474', STONE, 1, 1.2); for (let y = Y - 90; y < Y; y += 13) seg(X - 62, y, X + 80, y, STONE, 0.16, 0.7); box(X - 28, Y - 62, 40, 62, '#0a0e1c', WOOD, 1, 2); const op = Math.max(1 - a, k); one(X - 8, Y - 24, LAMP, 7, 0.15 + 0.85 * op, now); const w = 40 * (1 - op * 0.86); if (w > 2) { box(X - 28, Y - 62, w, 62, '#6d4d34', WOOD, 1, 1.4); for (let n = 1; n < 4; n++) seg(X - 28 + (w * n) / 4, Y - 60, X - 28 + (w * n) / 4, Y - 2, '60,40,28', 0.8, 1); } const q0 = ramp(s, 0.2, 3.4); for (let n = 0; n < 13; n++) { const t = n / 12; if (t > q0) continue; const x = lerp(96, X - 44, t), y = 214 + Math.sin(t * 5 + now * 0.5) * 5; haze(x, y, 18, 14, 0.8 + 0.6 * k); light(x, y, 3.4 + 1.4 * k, GOLD, 1); } jesus(66, 214, now, 10, 1 - 0.8 * ramp(s, 3, 4.4)); if (k > 0.02) haze(X - 40, Y - 20, 90 * k, 60 * k, 1.1 * k);
    },
    told({ s, now }) {
      // 高处来的，一粒不差地经过他，到众人那里
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.8, 6.4); field(now, 0.15, 164); high(0.95); for (let n = 0; n < 13; n++) { const q = n / 12; if (q < k) { const c = ['255,238,200', '255,214,130', '255,196,120'][n % 3]; light(200 + Math.sin(n * 1.3) * 9, lerp(-20, 176, q), 2.8, c, 1); } } jesus(200, 194, now, 11, 1, 3); [[62, 244], [108, 258], [154, 262], [246, 262], [292, 258], [338, 244]].forEach(([x, y], m) => { for (let n = 1; n < 9; n++) { const q = n / 9, c = ['255,238,200', '255,214,130', '255,196,120'][n % 3]; if (q < w) light(lerp(200, x, q), lerp(200, y, q) - Math.sin(Math.PI * q) * 12, 2.4, c, 1); } haze(x, y, 38 * w, 28 * w, w); one(x, y, m % 3 === 1 ? GREEK : LAMP, 6.4, 1, now); });
    },
    life({ s, now }) {
      // 从高处到他，从他流到地上：光像河一样过去，树长起来，人都亮着
      const k = ramp(s, 0.2, 3), w = ramp(s, 2, 8.2); bright(0.15 + 0.75 * w, 142, [84, 126, 82]); high(0.9); haze(200, 150, 200 * k, 110 * k, 1.2 * k); const P = (t, e) => [200 + Math.sin(t * 5) * 30 * t + e * lerp(7, 74, t), lerp(156, 300, t)]; const M = Math.max(2, Math.round(24 * w)); path([...Array.from({ length: M }, (_, n) => P((n / 23), -1)), ...Array.from({ length: M }, (_, n) => P(((M - 1 - n) / 23), 1))]); g.closePath(); fill('rgba(255,216,130,0.55)'); ink('255,240,200', 0.9, 1.2); for (let n = 0; n < 46; n++) { const [a, c] = RND[n + 30], t = (now * 0.12 + a) % 1; if (t > w) continue; const [x, y] = P(t, (c - 0.5) * 1.6); ell(x, y, 3 + 5 * t, 1.4); fill('rgba(255,250,226,0.85)'); } flow([200, -50], [200, 140], now, k, HOLY, 16); for (const [x, y, n] of [[60, 184, 0], [118, 200, 1], [292, 186, 2], [350, 200, 3], [-30, 196, 4], [440, 190, 5], [520, 206, 6], [-120, 206, 7]]) { const q = ramp(s, 2.6 + (n % 4) * 0.8, 5 + (n % 4) * 0.8); if (q > 0.03) olive(x, y, 1.15 * q, now); } mob(40, (n, [a, c, d]) => { const x = L + a * (R - L), y = 170 + c * 110, q = ramp(s, 3 + d * 3, 4.6 + d * 3); if (Math.abs(x - 210) < 84) return; ell(x, y, 2.6 * q, 2.4 * q); fill(['#e8788c', '#f4cc62', '#f0ecfa'][n % 3]); }); [[48, 236], [84, 254], [120, 238], [288, 240], [326, 256], [362, 238], [30, 266], [384, 262]].forEach(([x, y], n) => { const q = ramp(s, 3 + (n % 4) * 0.7, 5 + (n % 4) * 0.7); one(x, y, n % 4 === 3 ? GREEK : LAMP, 6, 1 - q, now); haze(x, y, 40 * q, 30 * q, 1.1 * q); light(x, y, 6.2, '255,226,150', q); }); jesus(200, 146, now, 12, 1, 3);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
