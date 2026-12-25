// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 33 章故事版的画面：坏消息、营地外面的会幕、求你亲自同去、磐石的裂缝。
// 摩西 金加一根杖，约书亚 天蓝，以色列人 蓝白，那地的各族 浅陶色，使者 一团暖白的光。上帝没有样子：只有云柱、云和光；「手掌」只画成一片盖下来的云影，「背后」只画走远了的余光。
// 会幕在这一章只是一顶普通的山羊毛帐棚，不是第 26、36 章那一座。
//
// ── 第 34 章也用 ──  import { meetProps }；const M = meetProps(K);  // 连同第 32 章的全部零件
//   M.meet(x, y, k, { up, lit, open })      会幕：低平的黑羊毛帐棚，前面垂着布，中间一个门。门底中间在 (x, y)，约 140 宽 46 高；up 支起来几成
//   M.pillar(x, y, h, w, now, fire, a)      云柱（和第 14 章同一根）：脚在 (x, y)
//   M.people / M.words                       散开的人 / 说话时飘过去的小光点
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { CORE, FIRE, MUD, SAND, STRAW, WOOD } from './exodus-1.js';
import { JOSHUA } from './exodus-17.js';
import { calfProps } from './exodus-32.js';

const RND = (() => { const r = seeded(3307); return Array.from({ length: 1200 }, () => r()); })();
const LOCAL = '214,150,120', LEAF = '142,200,150', EDGE = '240,232,244';

export function meetProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, C = calfProps(K), { fade, glow, quad, shape } = C;
  const pillar = (x, y, h, w, now, fire = 0.5, a = 1) => {
    if (a <= 0.02) return; const was = g.globalAlpha; glow(x, y - h * 0.45, h * 0.75, 0.42 * fire * a); glow(x, y - h * 0.35, h * 0.4, 0.35 * fire * a, CORE);
    for (let n = 0; n < 46; n++) { const u = RND[n + 5], t = (n / 46 + now * 0.018) % 1, yy = y - t * h, side = (u - 0.5) * 2, r = w * (0.42 + 0.4 * RND[n + 60]) * (0.85 + 0.4 * t), sx = x + side * w * (0.62 + 0.25 * t) + Math.sin(t * 9 + now * 0.4) * w * 0.12, f = fire * (1 - Math.abs(side) * 0.5) * (1 - t * 0.4), al = Math.min(1, t * 9, (1 - t) * 7);
      g.globalAlpha = was * cl(a) * al; ell(sx, yy, r, r * 0.8); fill(`rgb(${Math.round(lerp(34, 214, f))},${Math.round(lerp(46, 148, f))},${Math.round(lerp(82, 98, f))})`); for (let m = 0; m < 3; m++) { const q = r * (1 - m * 0.27), b = side < 0 ? Math.PI * 0.85 : Math.PI * 1.25; ell(sx, yy + m * 0.8, q, q * 0.8, 0, b, b + Math.PI * (0.95 - m * 0.12)); ink(f > 0.4 ? '255,226,176' : LAMP, m ? 0.34 : 0.9, m ? 0.6 : 1.1); } }
    g.globalAlpha = was;
  };
  const meet = (x, y, k, { up = 1, lit = 0.4, open = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const p = ramp(up, 0, 0.45), c = ramp(up, 0.4, 1); for (const e of [-58, -34, -12, 12, 34, 58]) seg(e, 0, e, -(Math.abs(e) > 50 ? 27 : 36) * p, WOOD, 1, 2.4); if (c <= 0.01) return; const T = (v) => v * lerp(0.15, 1, c);
    fade(c, () => { quad([[-60, 0], [-58, T(-28)], [58, T(-28)], [60, 0]], '#2a2130', SAND, 1, 1.2); for (let n = -9; n <= 9; n++) if (Math.abs(n) > 1) { shape([[n * 6.2, T(-28)], [n * 6.2 + 1.6, T(-14), n * 6.4, -1]]); ink(MUD, 0.55, 0.8); }
      quad([[-11, 0], [-10, T(-29)], [10, T(-29)], [11, 0]], '#0c0f1e', SAND, 0.8, 1); quad([[-11, 0], [-10, T(-29)], [10, T(-29)], [11, 0]], `rgba(255,208,130,${0.85 * lit})`); if (open) { quad([[-11, 0], [-10, T(-29)], [-5, T(-29)], [-9, T(-10)], [-14, 0]], '#4a3436', SAND, 1, 1); quad([[11, 0], [10, T(-29)], [5, T(-29)], [9, T(-10)], [14, 0]], '#4a3436', SAND, 1, 1); }
      const crest = (d) => [[-76, 0], [-70, T(-18 + d), -58, T(-30 + d)], [-30, T(-32 + d), 0, T(-50 + d)], [30, T(-32 + d), 58, T(-30 + d)], [70, T(-18 + d), 76, 0]], top = () => { shape([...crest(0), [66, T(-12), 58, T(-21)], [30, T(-21), 0, T(-28)], [-30, T(-21), -58, T(-21)], [-66, T(-12), -76, 0]]); g.closePath(); }; seg(0, T(-48), 0, T(-54), WOOD, 1, 2.4); top(); fill('#2c1f1c'); ink(SAND, 1, 1.5); g.save(); top(); g.clip(); for (const d of [5, 10, 15]) { shape(crest(d)); ink(MUD, 0.6, 1); } g.restore(); for (const e of [-1, 1]) { seg(e * 56, T(-33), e * 90, 2, STRAW, 0.85, 1); seg(e * 90, 4, e * 88, -4, WOOD, 1, 2.2); } }); });
  const people = (y0, y1, n, f = 1, r = 3.8, skip, dx = 0) => { for (let m = 0; m < n; m++) { const x = -190 + ((m * 61.8) % 780) + (RND[m + 300] - 0.5) * 40, v = RND[m + 460], y = lerp(y0, y1, v); if (skip?.(x, y)) continue; light(x + dx, y, r * (0.8 + v * 0.45), LAMP, f); } };
  const words = (x, y, x1, y1, now, c, a = 1, n = 12, w = 14) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (now * 0.24 + RND[m + 710]) % 1; ell(lerp(x, x1, t), lerp(y, y1, t) + (RND[m + 740] - 0.5) * w * Math.sin(Math.PI * t) * 2 - Math.sin(Math.PI * t) * 8, 2.1, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  return { ...C, meet, people, pillar, words };
}

export const BEATS = [
  { at: '我要派一位使者走在你前面', set: 'land', dur: 7.5, p: { on: 1 } },
  { at: '但我不在你们中间一同上去', set: 'apart', dur: 7.5, p: { on: 1 } },
  { at: '他们就都摘掉了', set: 'strip', dur: 7, p: { on: 1 } },
  { at: '他叫它「会幕」', set: 'pitch', dur: 7, p: { on: 1 } },
  { at: '望着摩西的背影', set: 'watch', dur: 7.5, p: { on: 1 } },
  { at: '停在帐棚门口', set: 'pillar', dur: 7, p: { on: 1 } },
  { at: '在自己帐棚的门口下拜', set: 'bow', dur: 6.5, p: { on: 1 } },
  { at: '面对面说话', set: 'face', dur: 7, p: { on: 1 } },
  { at: '不离开帐棚', set: 'stay', dur: 7.5, p: { on: 1 } },
  { at: '求你让我知道你的道路', set: 'way', dur: 7.5, p: { on: 1 } },
  { at: '我要使你得安歇', set: 'rest', dur: 7.5, p: { on: 1 } },
  { at: '如果你不亲自去', set: 'halt', dur: 7, p: { on: 1 } },
  { at: '我按名字认识你', set: 'with', dur: 7.5, p: { on: 1 } },
  { at: '求你让我看见你的荣耀', set: 'glory', dur: 7, p: { on: 1 } },
  { at: '我一切的美善', set: 'good', dur: 8, p: { on: 1 } },
  { at: '你不能看我的脸', set: 'noface', dur: 7, p: { on: 1 } },
  { at: '放在磐石的裂缝里', set: 'cleft', dur: 8, p: { on: 1 } },
  { at: '你就看见我的背后', set: 'back', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, palm, path, ring, seg, sky } = K, M = meetProps(K);
  const { cloud, desert, earth, far, folk, glow, hoop, house, longTent, meet, moses, one, people, pillar, prints, quad, rock, shape, shrub, sinai, trail, words } = M;
  const land = (y, c = '#2c2638') => { far(y - 2, 0.6); earth(y, c, SAND, 0.6); };
  /** 一条踩出来的土路：P(t) 走向，w(t) 半宽；t0–t1 一段，bright 多亮 */
  const road = (P, w, t1, bright, t0 = 0) => { if (t1 - t0 < 0.02) return; const E = (e) => Array.from({ length: 25 }, (_, n) => { const t = lerp(t0, t1, n / 24), [x, y] = P(t); return [x + e * w(t) + Math.sin(n * 2.3 + e) * w(t) * 0.12, y]; }); path([...E(-1), ...E(1).reverse()]); g.closePath(); fill(`rgba(${bright > 0.5 ? '176,132,72' : '74,62,78'},${0.4 + 0.5 * bright})`); for (const e of [-1, 1]) { path(E(e)); ink(bright > 0.5 ? GOLD : SAND, 0.35 + 0.6 * bright, 1.3); } };
  /** 一团光（使者、同去的光）：没有样子 */
  const shine = (x, y, k, a = 1) => { glow(x, y, 130 * k, 0.7 * a, CORE); glow(x, y, 46 * k, a, '255,250,232'); };

  return {
    land({ s, now }) {
      // 一团光走在前面，一路亮到远处那片青绿的地；住在那里的人从另一头退走。摩西和百姓在这边
      const k = ramp(s, 0.2, 7); sky(0.8); K.dawn(0.4); far(120, 0.7); shape([[190, 134], [230, 96, 300, 98], [360, 78, 440, 96], [560, 84, 700, 104], [R + 200, 100], [R + 200, 140], [190, 140]]); g.closePath(); fill('#27513f'); ink(LEAF, 1, 1.4); for (let n = 0; n < 8; n++) { shape([[232 + n * 60, 134], [250 + n * 60, 114, 280 + n * 62, 108]]); ink(LEAF, 0.4, 0.9); } for (const [x, y, h] of [[246, 116, 22], [352, 100, 24], [372, 104, 18], [450, 108, 26], [560, 106, 24]]) palm(x, y, h, 0.95); for (const [x, y] of [[284, 114], [306, 118], [404, 110], [500, 112]]) house(x, y, 17, 12, 0.8, '#5a4438'); earth(136, '#33293a', SAND, 0.6);
      const P = (t) => [lerp(96, 268, t) + Math.sin(t * 5) * 14, lerp(236, 122, t)]; road(P, (t) => lerp(15, 3, t), 1, 0.1); road(P, (t) => lerp(15, 3, t), k * 0.94, 1); for (let n = 0; n < 24; n++) { const a = ramp(k * 1.4 - RND[n] * 0.4, 0, 1), x = 262 + RND[n + 30] * 130; light(lerp(x, x + 250, a), 126 + RND[n + 60] * 8 - a * 8, 2.8, LOCAL, 1); } for (let n = 0; n < 50; n++) light(-150 + RND[n + 100] * 210, 214 + RND[n + 160] * 50, 4, LAMP, 1); moses(76, 222, 1.9); const [ax, ay] = P(k * 0.94); shine(ax, ay - 8, lerp(0.8, 0.45, k));
    },
    apart({ s, now }) {
      // 队伍往右边的远路走，光留在山上的云里，没有跟来；中间越隔越远
      const k = ramp(s, 0.2, 7); sky(1); far(166, 0.6); sinai(74, 168, 150, 112, now, { cloud: 1, fire: 0.75 }); glow(74, 66, 120, 0.6, CORE); earth(168, '#231f33', SAND, 0.5); for (let n = 0; n < 12; n++) { shrub(L + n * 104 + RND[n] * 40, 190 + RND[n + 20] * 70, 0.9); } const P = (t) => [lerp(96, 390, t), 206 + Math.sin(t * 6) * 10]; prints(P, k * 0.62, LAMP, 1.1, 0.022); for (let n = 0; n < 62; n++) { const d = n * 1.9 + RND[n + 60] * 14; const x = lerp(120, 340, k) - d; light(x, 212 + (RND[n + 100] - 0.5) * 40 - Math.abs(Math.sin(now * 3 + n)) * 1.4, 4, LAMP, 0.85); } moses(lerp(134, 354, k), 208, 1.8);
    },
    strip({ s, now }) {
      // 各人在自己跟前，把项链、手镯、耳环放在地上；人的光低下去、暗下去
      const k = cl(s / 6.4); sky(0.8); land(128, '#33293a'); sinai(60, 128, 130, 76, now, { cloud: 1, fire: 0.15 }); for (const [x, y] of [[180, 150], [280, 146], [380, 151], [480, 147], [580, 151], [-120, 150]]) longTent(x, y, 0.66, 0.35); const X = [-150, -78, -6, 62, 130, 200, 268, 336, 404, 474, 546]; X.forEach((x, n) => { const y = 178 + (n % 2) * 14, a = ramp(s, 1.7 + RND[n + 8] * 2, 3.4 + RND[n + 8] * 2.6), oy = lerp(y + 4, y + 62, a), t = n % 3; light(x, y + 4 * a, 8.4, LAMP, 1 - 0.5 * a); at(x + (t - 1) * 5, oy, (RND[n] - 0.5) * 0.5 * a, () => {
        if (t === 0) { for (let m = 0; m <= 14; m++) { const q = Math.PI * (m / 14), r = 21 - 5 * Math.sin(q); ell(Math.cos(q) * 21, Math.sin(q) * lerp(20, 12, a) - 4, m === 7 ? 4.4 : 2.7, m === 7 ? 5.4 : 2.7); fill(m === 7 ? '#f0c868' : m % 2 ? '#4aa0a0' : '#c86a4a'); ink('255,240,206', 1, 0.8 + r * 0); } }
        else if (t === 1) for (const [e, f] of [[-9, 2], [8, -1], [0, 9]]) { ell(e, f, 13, 6.4); ink('110,72,24', 1, 5.4); ell(e, f, 13, 6.4); ink('246,206,112', 1, 3.4); ell(e, f - 1, 13, 6.4, 0, Math.PI, TAU); ink('255,244,206', 0.9, 0.9); }
        else { hoop(-12, 0, 7, 0.4); hoop(6, 5, 7, -0.5); hoop(20, -2, 6, 1); } }); });
    },
    pitch({ s, now }) {
      // 离营地远远的地方，摩西支起一顶帐棚：先立柱子，再盖上布，绷紧绳子
      const k = cl(s / 6); sky(0.9); far(140, 0.7); earth(142, '#2c2638', SAND, 0.6); glow(20, 150, 90, 0.35, GOLD); for (const [x, y, z] of [[-150, 156, 0.4], [-96, 160, 0.42], [-44, 155, 0.38], [4, 160, 0.42], [50, 155, 0.38], [88, 160, 0.4], [-20, 168, 0.46], [44, 169, 0.46]]) longTent(x, y, z, 0.8); const P = (t) => [lerp(96, 214, t), lerp(170, 236, t)]; prints(P, 0.9, GOLD, 1.1, 0.07); for (let n = 0; n < 7; n++) shrub(150 + n * 90 + RND[n] * 30, 190 + RND[n + 9] * 20, 0.9); meet(268, 232, 1.45, { up: k, lit: 0.45 * ramp(s, 4.6, 6.4) }); const cl2 = 1 - ramp(k, 0.4, 0.6); if (cl2 > 0) { shape([[206, 258], [212, 242, 240, 244], [262, 236, 290, 243], [322, 242, 326, 256], [270, 266, 206, 258]]); g.closePath(); g.globalAlpha = cl2; fill('#4a3436'); ink(SAND, 1, 1.4); for (const e of [228, 252, 280, 304]) { shape([[e, 245], [e + 8, 252, e + 2, 259]]); ink(MUD, 1, 1); } g.globalAlpha = 1; } moses(lerp(146, 164, k), 246, 2.1);
    },
    watch({ s, now }) {
      // 前面一排排帐棚，人都站到门口来；摩西一个人往外面那顶帐棚走去
      const k = ramp(s, 0.4, 7), u = ramp(s, 0, 1.6); sky(0.8); K.dawn(0.25); land(118, '#33293a'); meet(318, 136, 0.6, { lit: 0.3 }); const P = (t) => [lerp(110, 306, t), lerp(176, 142, t)]; prints(P, k * 0.96, GOLD, 0.9, 0.035); moses(...P(k * 0.96), lerp(1.6, 0.8, k)); for (const [x, y, z] of [[-150, 212, 1], [-30, 208, 1], [86, 212, 1], [202, 208, 1], [318, 212, 1], [434, 208, 1], [550, 212, 1], [-92, 260, 1.3], [54, 264, 1.3], [200, 260, 1.3], [346, 264, 1.3], [492, 260, 1.3]]) { longTent(x, y, z, 0.6); for (const e of [-1, 0, 1]) light(x + e * 17 * z, y + 3 - u * 9 * z, 4.8 * z, LAMP, 1); }
    },
    pillar({ s, now }) {
      // 摩西走进帐棚；云柱从天上降下来，停在门口
      const k = ramp(s, 1.6, 6.2), m = ramp(s, 0, 1.8); sky(0.9); land(168, '#2a2436'); for (const [x, y] of [[-170, 182], [-120, 178], [-70, 183]]) longTent(x, y, 0.4, 0.6); meet(168, 238, 1.95, { lit: 0.3 + 0.6 * m }); if (m < 0.98) moses(lerp(60, 166, m), lerp(250, 226, m), 1.9); else light(168, 218, 8, GOLD, 1); const y = lerp(-10, 246, k); pillar(222, y, 270, 23, now, 0.55 + 0.25 * k); if (k > 0.96) glow(222, 246, 70, 0.4, CORE);
    },
    bow({ s, now }) {
      // 从自己帐棚门口看过去：远处云柱停着，人一个个低低地伏在地上
      const k = ramp(s, 0.6, 5.4); sky(0.9); land(150, '#2a2436'); meet(206, 172, 0.72, { lit: 0.8 }); pillar(232, 175, 150, 13, now, 0.8); glow(230, 140, 150, 0.35, CORE); [[-110, 246], [66, 250], [346, 248], [522, 250]].forEach(([x, y], n) => { longTent(x, y, 1.75, 0.35); for (let m = -2; m <= 2; m++) { const a = ramp(k * 1.6 - Math.abs(m) * 0.12 - (n % 2) * 0.14, 0, 0.9), px = x + m * 19; ell(px, y + 14, lerp(4, 11, a), 2.4); fill(`rgba(206,222,255,${0.28 * a})`); light(px, y - 14 + a * 25, 6.6, LAMP, 1 - 0.25 * a); } });
    },
    face({ s, now }) {
      // 帐棚门口的近景：里面是摩西，门外就是云柱。话一来一往
      const k = ramp(s, 0.2, 5.4); sky(0.8); land(196, '#2a2436'); pillar(292, 250, 330, 40, now, 0.95); glow(280, 150, 230, 0.5 * k, CORE); quad([[L, -20], [124, 36], [108, 250], [L, 262]], '#1d1828', SAND, 0.6, 1.2); shape([[116, 40], [138, 44, 152, 30], [146, 80, 132, 112], [150, 160, 158, 210], [150, 250, 128, 258], [112, 256, 100, 250], [122, 140, 116, 40]]); g.closePath(); fill('#4a3436'); ink(SAND, 1, 1.5); shape([[L, -90], [-100, -10, 20, -6], [100, 0, 158, 22], [176, 30, 170, 40], [150, 48, 120, 42], [20, 40, -80, 34], [-240, 30, L, -20]]); g.closePath(); fill('#38293a'); ink(SAND, 1, 1.8); for (let n = 0; n < 9; n++) seg(150 - n * 17, 45 - n * 0.6, 147 - n * 17, 54 - n * 0.6, STRAW, 0.7, 1.1); for (const e of [8, 17]) { shape([[120 + e, 34], [112 + e, 120, 118 + e, 250]]); ink(MUD, 0.8, 1); } for (const [c, w] of [[WOOD, 6], ['90,62,44', 3]]) { shape([[160, 36], [152, 120, 160, 170], [164, 210, 158, 258]]); ink(c, 1, w); } g.fillStyle = 'rgba(42,33,48,0.95)'; g.fillRect(L, 252, 540, 200); const x = lerp(56, 190, k); glow(x, 204, 60, 0.4, GOLD); moses(x, 212, 2.6); words(x + 12, 204, 276, 170, now, GOLD, ramp(s, 1.6, 3), 11, 14); words(276, 130, x + 10, 198, now * 1.1 + 3, CORE, ramp(s, 2.8, 4.4), 13, 16);
    },
    stay({ s, now }) {
      // 云柱升回去了，摩西走回左边的营地；门里还留着一点天蓝的光
      const k = ramp(s, 0.2, 7); sky(1); land(160, '#26223a'); pillar(338, lerp(230, 40, ramp(s, 0, 4)), 200, 18, now, 0.6, 1 - ramp(s, 1.6, 4)); for (const [x, y] of [[-150, 190], [-60, 186], [24, 190], [-110, 222], [-14, 226]]) longTent(x, y, 0.8, 0.8); for (let n = 0; n < 22; n++) folk(-140 + RND[n] * 170, 232 + RND[n + 40] * 26, 0.9, 3.8); meet(290, 232, 1.35, { lit: 0.85 }); one(290, 217, JOSHUA, 8.4, 1, now); glow(290, 218, 56, 0.4, JOSHUA); const P = (t) => [lerp(262, 62, t), 246 - Math.sin(t * 3) * 6]; prints(P, k, GOLD, 1.2, 0.05); moses(...P(k), 1.9);
    },
    way({ s, now }) {
      // 前面全是黑的；摩西站着求问，路一段一段在他前面亮出来
      const k = ramp(s, 0.8, 7); sky(1); far(118, 0.6); earth(120, '#15162a', SAND, 0.35); for (const [x, y, w, h] of [[-60, 170, 90, 40], [330, 160, 100, 46], [470, 200, 130, 60], [40, 142, 50, 20], [270, 134, 46, 18]]) rock(x, y, w, h, '#1c1f38'); const P = (t) => [200 + (1 - Math.cos(t * 5.4)) * lerp(24, 16, t), lerp(260, 121, t ** 0.72)], W = (t) => lerp(24, 2.4, t ** 0.72); road(P, W, k, 1); if (k > 0.03) { const [x, y] = P(k); glow(x, y - 3, 60, 0.85, CORE); } for (let n = 0; n < 40; n++) light(200 + (RND[n + 100] - 0.5) * 420, 264 + RND[n + 160] * 18, 4.4, LAMP, 0.9); moses(200, 240, 2.4);
    },
    rest({ s, now }) {
      // 光走在队伍里，一直走到有水有椰枣树的地方；帐棚支起来，人歇下了
      const k = ramp(s, 0, 4.2), r = ramp(s, 4, 6.8); sky(0.9); K.dawn(0.2 * (1 - r)); land(156, '#2c2638'); for (const [x, y, h] of [[206, 178, 60], [236, 172, 74], [318, 172, 66], [352, 180, 52], [390, 176, 62]]) palm(x, y, h, 1); shape([[214, 196], [220, 184, 250, 186], [286, 178, 316, 185], [356, 186, 352, 197], [340, 208, 300, 204], [262, 212, 238, 205], [214, 206, 214, 196]]); g.closePath(); fill('#28508a'); ink(LAMP, 0.95, 1.3); for (let n = 0; n < 7; n++) { const x = 236 + RND[n + 20] * 80, w = 8 + RND[n + 30] * 10; seg(x, 190 + n * 2, x + w + Math.sin(now * 1.3 + n) * 3, 190 + n * 2, LAMP, 0.5, 0.8); } for (const e of [212, 262, 326, 356]) shrub(e, 206 - (e % 3) * 5, 1); for (const [x, y] of [[150, 214], [238, 226], [336, 226], [426, 214], [510, 224]]) if (r > 0) longTent(x, y, 0.95, 0.85 * r, r); for (let n = 0; n < 64; n++) { const q = RND[n + 60], x1 = 120 + RND[n + 100] * 330, y1 = 232 + RND[n + 160] * 34, x0 = x1 - 330 - q * 40; light(lerp(x0, x1, k), lerp(226 + (RND[n + 160] - 0.5) * 34, y1, k) - Math.abs(Math.sin(now * 3 + n)) * 1.6 * (1 - k), 4, LAMP, 1 - 0.25 * r); } moses(lerp(-60, 264, k), 246, 1.8); shine(lerp(-30, 284, k), lerp(196, 178, k), 1.1);
    },
    halt({ s, now }) {
      // 路在前面，队伍却站住不走；摩西回头对着山上的光说话。远处的山坡上是别的民族的灯火
      const k = ramp(s, 0.2, 4.4); sky(1); far(150, 0.7); sinai(88, 156, 140, 104, now, { cloud: 1, fire: 0.6 }); glow(88, 58, 110, 0.6, CORE); earth(156, '#26223a', SAND, 0.5); road((t) => [lerp(236, 470, t), lerp(232, 160, t)], (t) => lerp(16, 3, t), 1, 0.2); for (const [cx, cy] of [[276, 174], [364, 186], [448, 172], [540, 190], [-80, 186], [340, 252], [452, 244]]) for (let n = 0; n < 10; n++) light(cx + (RND[n + cx % 90 + 200] - 0.5) * 52, cy + (RND[n + cy + 240] - 0.5) * 14, 2.6, '140,150,190', 0.8); for (let n = 0; n < 58; n++) { const q = Math.sqrt(RND[n + 300]), t = RND[n + 370] * TAU; light(178 + Math.cos(t) * 54 * q, 240 + Math.sin(t) * 18 * q, 4.4, LAMP, 1); } moses(lerp(226, 116, k), lerp(232, 206, k), 1.9); words(116, 194, 90, 70, now, GOLD, ramp(s, 3, 4.6), 14, 16);
    },
    with({ s, now }) {
      // 光从山上下来，进到他们中间；一队人都染成暖色，一起上路
      const d = ramp(s, 0, 3), k = ramp(s, 2.8, 7.2); sky(1); far(150, 0.7); sinai(lerp(88, 40, k), 156, 140, 104, now, { cloud: 1, fire: 0.6 * (1 - d) }); earth(156, '#26223a', SAND, 0.5); road((t) => [lerp(-120, 520, t), lerp(292, 158, t)], (t) => lerp(30, 3, t), 1, 0.3 + 0.7 * k); const cx = lerp(160, 262, k), cy = lerp(236, 208, k); const lx = lerp(88, cx, d), ly = lerp(56, cy, d); shine(lx, ly, lerp(1, 1.35, d)); for (let n = 0; n < 62; n++) { const q = Math.sqrt(RND[n + 300]), t = RND[n + 370] * TAU, x = Math.cos(t) * 58 * q, y = Math.sin(t) * 19 * q - x * 0.2 * k; light(cx + x, cy + y - Math.abs(Math.sin(now * 3 + n)) * 1.6 * k * (1 - ramp(s, 7, 7.4)), 4.4, d > 0.75 + q * 0.2 ? '255,228,172' : LAMP, 1); } moses(cx + 74, cy - 18 * k - 4, 1.9);
    },
    glory({ s, now }) {
      // 摩西在山顶上仰头求；头上的云慢慢让开一道缝，里面的光漏出来
      const k = ramp(s, 1, 6.6); sky(0.9); glow(200, 60, lerp(70, 230, k), 0.4 + 0.55 * k, CORE); glow(200, 58, 26 + 46 * k, 0.95, '255,250,232'); for (const [e, y, w, sd] of [[-1, 30, 110, 40], [1, 34, 110, 120], [-1, 86, 100, 200], [1, 82, 104, 280]]) cloud(200 + e * (w * 0.72 + 62 * k), y, w, 38, now, 0.14 + 0.24 * k, 1, 30, sd); for (const e of [-1, 1]) cloud(200 + e * (300 + 50 * k), 56, 130, 44, now, 0.05, 1, 30, 330 + e * 30); shape([[L, 320], [L, 262], [-120, 232], [-20, 238], [60, 214], [120, 222], [168, 204], [236, 202], [290, 220], [360, 212], [470, 240], [600, 230], [R, 264], [R, 320]]); g.closePath(); fill('#1e2748'); ink(PALE, 1, 1.6); for (let n = 0; n < 11; n++) { const x = -160 + n * 72; shape([[x, 236], [x + 12, 262, x - 4, 300]]); ink(PALE, 0.35, 0.9); } glow(200, 214, 110, 0.4 * k, GOLD); moses(200, 196, 2.3); words(200, 180, 200, 82, now, GOLD, ramp(s, 0.4, 1.4) * (1 - 0.6 * k), 12, 30);
    },
    good({ s, now }) {
      // 一片光从摩西面前经过；走过的地方，荒地上的草木都亮了、绿了
      const k = cl(s / 7.6), X = lerp(-60, 320, k); sky(0.9); far(140, 0.7); earth(142, '#2a2436', SAND, 0.5); for (let n = 0; n < 62; n++) { const x = L + ((n + RND[n + 500]) / 62) * (R - L), v = RND[n + 40], y = 156 + v * 66, a = ramp((X - x) / 90, -0.2, 0.9), z = 0.8 + v * 0.9; if (a < 0.03) { shrub(x, y, z); continue; } for (let m = -4; m <= 4; m++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + m * 2 * z, y - 9 * z, x + m * 3.6 * z, y - (16 - Math.abs(m) * 2) * z * (0.6 + 0.6 * a)); ink(LEAF, 0.4 + 0.6 * a, 1.3); if (m % 2 === 0) { ell(x + m * 3.6 * z, y - (16 - Math.abs(m) * 2) * z * (0.6 + 0.6 * a), 2 * a * z, 1.8 * a * z); fill(n % 3 ? '#ffe2a0' : '#f0a8b8'); } } } for (let q = 0; q < 6; q++) glow(X - q * 44, 116 + q * 4, 120 - q * 9, 0.5 - q * 0.07, CORE); glow(X, 112, 52, 1, '255,250,232'); for (let n = 0; n < 60; n++) { const t = RND[n + 200], x = X - 20 - t * 240 + Math.sin(now + n) * 5, y = 70 + RND[n + 260] * 110; ell(x, y, 1.7, 1.7); fill(`rgba(255,236,180,${(1 - t) * (0.5 + 0.5 * Math.sin(now * 2 + n))})`); } rock(214, 264, 210, 15); moses(176, 236, 2.4);
    },
    noface({ s, now }) {
      // 那光太亮，摩西的一点光几乎看不见了；厚云合拢过来，把光遮住
      const b = ramp(s, 0, 1.6), k = ramp(s, 2, 6.4); sky(0.7); glow(200, 96, 330, 0.95 * b * (1 - 0.55 * k), CORE); glow(200, 96, 120, b * (1 - 0.7 * k), '255,252,240'); for (const [e, y, w, sd] of [[-1, 44, 130, 40], [1, 50, 130, 120], [-1, 116, 120, 200], [1, 112, 124, 280], [-1, 150, 110, 330], [1, 152, 110, 360]]) cloud(200 + e * lerp(280, 62, k), y, w, 44, now, 0.28, 1, 32, sd); if (k > 0.3) cloud(200, 92, 100, 46, now, 0.4, ramp(k, 0.3, 0.9), 34, 90); shape([[L, 320], [L, 250], [-90, 226], [40, 236], [150, 220], [260, 218], [350, 232], [480, 224], [R, 256], [R, 320]]); g.closePath(); fill('#1e2748'); ink(PALE, 1, 1.6); glow(200, 226, 140, 0.5 * b * (1 - k), CORE); moses(200, 212, 2.2, lerp(1, 0.32, b) + 0.6 * k);
    },
    cleft({ s, now }) {
      // 一块大磐石，中间一道裂缝。摩西进到缝里，云影盖住缝口；外面那光正从前面经过
      const m = ramp(s, 0, 2.2), c = ramp(s, 2.2, 3.6), k = ramp(s, 3.4, 8); sky(0.9); land(214, '#2a2436'); const O = [[L, 320], [L, 196], [-250, 176], [-170, 186], [-96, 132], [-30, 118], [8, 78], [58, 66], [86, 30], [140, 40], [168, 18], [232, 30], [262, 12], [306, 44], [340, 40], [372, 92], [430, 108], [476, 150], [560, 160], [640, 190], [R, 200], [R, 320]]; path(O); g.closePath(); fill('#3a3754'); ink(EDGE, 1, 1.8); for (const q of [[[8, 78], [22, 130], [6, 200], [20, 268]], [[86, 30], [96, 96], [78, 150], [94, 264]], [[140, 40], [150, 90], [138, 130]], [[262, 12], [270, 84], [256, 140], [276, 262]], [[306, 44], [322, 120], [310, 190], [326, 264]], [[372, 92], [380, 170], [366, 262]], [[-96, 132], [-84, 200], [-100, 264]], [[476, 150], [470, 210], [486, 264]]]) { path(q); ink(EDGE, 0.45, 1.2); } for (const q of [[[8, 78], [58, 66], [86, 96], [48, 120]], [[262, 12], [306, 44], [300, 92], [268, 84]], [[86, 150], [140, 170], [150, 214], [92, 200]], [[256, 150], [306, 176], [300, 220], [264, 206]], [[322, 120], [372, 130], [366, 180], [314, 176]]]) { path(q); g.closePath(); fill('rgba(120,114,150,0.22)'); ink(EDGE, 0.25, 0.9); } for (let n = 0; n < 44; n++) { const x = -60 + RND[n] * 520, y = 120 + RND[n + 30] * 130; if (Math.abs(x - 202) > 34) seg(x, y, x + 9, y + 5, EDGE, 0.25, 0.8); }
      path([[214, 24], [204, 62], [210, 92], [190, 128], [196, 160], [172, 206], [176, 262], [236, 262], [240, 214], [226, 180], [232, 140], [216, 104], [224, 60]]); g.closePath(); fill('#0a0c18'); ink(EDGE, 1, 1.6); const mx = lerp(60, 202, m), my = lerp(250, 226, m); glow(mx, my, 40, 0.5, GOLD); moses(mx, my, lerp(2.2, 1.7, m)); if (c > 0.01) cloud(204, lerp(20, 178, c), 48, 74, now, 0.02, c * 0.8, 26, 60); if (c > 0.6) light(mx, my, 6, GOLD, 0.75); if (k > 0.001) { const X = lerp(-150, 262, k); for (let q = 0; q < 6; q++) glow(X - q * 40, 150 + q * 3, 130 - q * 10, 0.55 - q * 0.08, CORE); glow(X, 150, 58, 1, '255,250,232'); for (let n = 0; n < 40; n++) { const t = RND[n + 200]; ell(X - 20 - t * 220, 90 + RND[n + 260] * 130, 1.8, 1.8); fill(`rgba(255,236,180,${(1 - t) * 0.9})`); } }
    },
    back({ s, now }) {
      // 从裂缝里往外看：云影移开，那光已经过去了，越走越远，只留下背后一路的余晖
      const o = ramp(s, 0, 2.4), k = ramp(s, 1.4, 7.8); sky(1); const X = lerp(176, 236, k), Y = lerp(150, 92, k), z = lerp(1.3, 0.42, k); glow(X, Y, 260 * z + 40, 0.75, CORE); far(150, 0.8); for (const [x, w, h] of [[120, 120, 34], [262, 130, 44], [330, 100, 30]]) { shape([[x - w / 2, 152], [x - w * 0.2, 152 - h * 0.7], [x, 152 - h], [x + w * 0.24, 152 - h * 0.6], [x + w / 2, 152]]); g.closePath(); fill('#1c2443'); ink('255,226,176', 0.7, 1.1); } earth(152, '#33293a', SAND, 0.7); glow(lerp(176, 200, k), 214, 90, 0.3 * k, CORE); const P = (t) => [lerp(168, X, t) + Math.sin(t * 5) * 10 * (1 - t), lerp(262, Math.max(154, Y + 30), t)]; glow(X, Y, 70 * z + 14, 1, '255,250,232'); for (let n = 0; n < 90; n++) { const t = (RND[n + 80] + now * 0.03) % 1, [x, y] = P(t); ell(x + (RND[n + 120] - 0.5) * 110 * (1 - t), y - 6 - RND[n + 160] * 60 * (1 - t), 1.8, 1.8); fill(`rgba(255,236,180,${0.8 * k * Math.sin(Math.PI * t)})`); }
      if (o < 0.99) cloud(200, lerp(140, -140, o), 130, 100, now, 0.12, 1, 40, 60); shape([[L, -400], [156, -400], [120, -20], [92, 40, 112, 96], [84, 150, 98, 210], [70, 250, 84, 340], [L, 340]]); g.closePath(); fill('#14152a'); ink('255,226,176', 0.9, 2); shape([[R, -400], [262, -400], [288, -10], [306, 60, 290, 110], [322, 170, 302, 230], [320, 270, 316, 340], [R, 340]]); g.closePath(); fill('#14152a'); ink('255,226,176', 0.9, 2); for (const q of [[[60, 0], [40, 80, 58, 160]], [[20, 60], [10, 160, 34, 260]], [[-60, 20], [-80, 120, -50, 240]], [[336, 0], [350, 90, 334, 180]], [[380, 40], [370, 150, 388, 260]], [[460, 20], [480, 120, 452, 250]], [[-160, 40], [-150, 160, -170, 260]], [[560, 40], [550, 160, 572, 260]]]) { shape(q); ink(EDGE, 0.28, 1.2); } shape([[40, 340], [90, 268, 160, 266], [240, 262, 330, 270], [350, 300, 360, 340]]); g.closePath(); fill('#1b1c34'); ink('255,226,176', 0.8, 1.6); moses(146, 254, 2.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
