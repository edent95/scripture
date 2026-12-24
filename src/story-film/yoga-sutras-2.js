// 《瑜伽经》第 2 章（修习品）的画面。说法照第 1 章：心 = 一汪水，观者 = 水上不动的金光，念头 = 蓝白波纹，烦恼 = 红，修行的人 = 蓝白光加草垫。
// 这一章讲烦恼怎么长、怎么断根，再讲八支里的前五支：禁戒、劝制、坐法、调息、收摄感官，一支一幕。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part } from './dhammapada-2.js';
import { STRAND, yoga } from './yoga-sutras-1.js';

const DARK = '150,70,64';
/** 第 2 到 4 章共用的小件 */
export function more(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K;
  const Y = yoga(K), { dim } = Y;
  /** 一捆贝叶（写了字的棕榈叶条，中间穿绳），中点 (x, y) */
  const leaves = (x, y, k, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); for (let n = 3; n >= 0; n--) { path([[-34 + n * 2, -n * 4], [32 + n * 2, -n * 4 - 2], [35 + n * 2, 5 - n * 4], [-31 + n * 2, 7 - n * 4]]); g.closePath(); fill('#8d7440'); ink(STRAW, 1, 1.1); } for (let n = 0; n < 12; n++) seg(-26 + n * 4.8, -10.5 - (n % 3) * 0.3, -23.4 + n * 4.8, -10.8, '60,42,28', 0.9, 1.1); path([[-2, -15], [0, 6], [5, 14], [1, 20]]); ink(ORA, 1, 1.3); }));
  /** 带刺的藤：沿着 pts 长到 q */
  const thorn = (pts, q, c = RED, w = 2.4) => { const P = part(pts, q); path(P); ink(c, 1, w); for (let n = 2; n < P.length; n += 2) { const [x, y] = P[n], [u, v] = P[n - 1], a = Math.atan2(y - v, x - u) + (n % 4 ? 1.1 : -1.1); seg(x, y, x + Math.cos(a) * 8, y + Math.sin(a) * 8, c, 1, 1.4); if (n % 6 === 0) { ell(x - Math.cos(a) * 8, y - Math.sin(a) * 8, 6, 2.8, a); fill('#6a2c30'); ink(c, 0.9, 0.9); } } };
  /** 好的藤：叶子和花 */
  const vine = (pts, q, now) => { const P = part(pts, q); path(P); ink(LEAF, 1, 2.6); for (let n = 2; n < P.length; n += 3) { const [x, y] = P[n], e = n % 2 ? 1 : -1; ell(x + 3, y + e * 6, 7.5, 3.4, e * 0.6); fill('#2f6a5c'); ink(LEAF, 1, 1); if (n % 9 === 2) Y.flower(x, y - 5, 9, PINK, 6, now * 0.1 + n); } };
  /** 土的剖面：地面在 y */
  const soil = (y, c = '#33283a') => { g.fillStyle = c; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, STRAW, 0.95, 1.7); for (let n = 0; n < 90; n++) { const [u, v] = RND[n + 200]; ell(L + u * (R - L), y + 10 + v * 110, 1.7, 1.2); fill('rgba(206,150,108,0.5)'); } };
  /** 红色的根：从 (x, y) 往下 */
  const roots = (x, y, h, k, c = RED) => { for (const [a, b, w] of [[-0.95, 0.7, 1.6], [-0.42, 0.95, 2.2], [0.06, 1.05, 2.8], [0.5, 0.9, 2.2], [1, 0.72, 1.6]]) { path(part(curve(x, y, x + Math.sin(a) * h * 0.35, y + h * b * 0.4, x + Math.sin(a) * h * 0.8, y + h * b), k)); ink(c, 1, w); } };
  /** 一把木棍 */
  const stick = (x, y, a, len = 46) => at(x, y, a, () => { path([[-len / 2, -2], [len / 2, -5], [len / 2 + 3, 0], [len / 2, 5], [-len / 2, 2]]); g.closePath(); fill('#6b4a30'); ink(ORA, 1, 1.3); });
  /** 剖开看的罐子：里面装着什么由 f 画（已经裁好），底中点 (x, y) */
  const open = (x, y, w, h, f) => at(x, y, 0, () => { const O = () => Y.shape([[-w * 0.3, -h], [-w * 0.26, -h * 0.84], [-w * 0.66, -h * 0.66, -w * 0.56, -h * 0.1, -w * 0.2, 0], [w * 0.2, 0], [w * 0.56, -h * 0.1, w * 0.66, -h * 0.66, w * 0.26, -h * 0.84], [w * 0.3, -h]]); O(); g.closePath(); fill('#0e1730'); g.save(); O(); g.closePath(); g.clip(); f(); g.restore(); O(); ink('90,56,40', 1, 9); O(); ink(ORA, 1, 1.4); });
  /** 气息：从 (x, y) 出去的一缕，长 len，粗细 w */
  const breath = (x, y, len, now, { w = 1, a = 1, dir = 1, c = '190,206,240' } = {}) => { for (let m = -1; m <= 1; m++) { const pts = []; for (let d = 0; d <= len; d += 6) pts.push([x + dir * d, y + m * 5 * w * (0.4 + d / 200) + Math.sin(d * 0.035 - now * 1.6 + m) * 4 * w]); if (pts.length > 1) { path(pts); ink(c, a * (m ? 0.55 : 0.95), 2.6 * w); } } };
  void TAU; void light;
  return { ...Y, breath, leaves, open, roots, soil, stick, thorn, vine };
}

export const BEATS = [
  { at: '先从三件事做起', set: 'three', dur: 7.5 },
  { at: '为的是让三昧长起来', set: 'weed', dur: 6.5 },
  { at: '无明是一块田', set: 'field', dur: 7.5 },
  { at: '无明，就是看反了', set: 'wrong', dur: 7 },
  { at: '是把那个在看的', set: 'same', dur: 7 },
  { at: '这是贪爱', set: 'chase', dur: 6.5 },
  { at: '这是嗔恨', set: 'flee', dur: 6.5 },
  { at: '舍不得死', set: 'cling', dur: 7 },
  { at: '要顺着它往回走', set: 'spring', dur: 7.5 },
  { at: '做过的事会留下来', set: 'store', dur: 7.5 },
  { at: '变成人的出身、寿命', set: 'fruit', dur: 7 },
  { at: '有分辨力的人看下来', set: 'tug', dur: 7 },
  { at: '该避开的，是还没有来的苦', set: 'avoid', dur: 6.5 },
  { at: '苦从哪里来', set: 'mixed', dur: 7 },
  { at: '被看的一切，都有三种性质', set: 'world', dur: 8 },
  { at: '这三德一层比一层细', set: 'thin', dur: 7 },
  { at: '观者只是看', set: 'look', dur: 7 },
  { at: '有人看完了，不再需要', set: 'shared', dur: 7 },
  { at: '谁是主人', set: 'owner', dur: 7 },
  { at: '无明一去，两样就分开了', set: 'apart', dur: 7 },
  { at: '不动摇的分辨智', set: 'settle', dur: 7.5 },
  { at: '一支一支地练', set: 'wash', dur: 7.5 },
  { at: '瑜伽有八支', set: 'eight', dur: 8.5 },
  { at: '第一支是禁戒', set: 'five', dur: 8 },
  { at: '伟大的誓言', set: 'vow', dur: 8 },
  { at: '第二支是劝制', set: 'duties', dur: 8 },
  { at: '养一个相反的念头', set: 'against', dur: 7 },
  { at: '伤害人的事，自己做', set: 'harm', dur: 7.5 },
  { at: '别的生命都放下了敌意', set: 'peace', dur: 7 },
  { at: '诚实守稳了', set: 'truth', dur: 7 },
  { at: '不偷盗守稳了', set: 'gems', dur: 7 },
  { at: '性欲节制住了', set: 'full', dur: 7 },
  { at: '不贪占守稳了', set: 'births', dur: 7.5 },
  { at: '对自己的身体感到厌恶', set: 'clean', dur: 8 },
  { at: '知足，得到的是', set: 'content', dur: 6.5 },
  { at: '苦行把不干净的东西去掉', set: 'forge', dur: 7 },
  { at: '自我研读，能让人', set: 'study', dur: 7 },
  { at: '敬奉自在天，能成就三昧', set: 'devote', dur: 7 },
  { at: '第三支是坐法', set: 'seat', dur: 6.5 },
  { at: '放松，不使劲', set: 'endless', dur: 7 },
  { at: '冷和热、苦和乐', set: 'pairs', dur: 7 },
  { at: '坐稳以后是第四支', set: 'breath', dur: 9 },
  { at: '第四种调息', set: 'fourth', dur: 7 },
  { at: '盖住光明的那层东西薄了', set: 'cover', dur: 7 },
  { at: '第五支是收摄感官', set: 'senses', dur: 7.5 },
  { at: '感官就完全听他的了', set: 'follow', dur: 7 },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, seg, sky } = K;
  const Y = more(K), { bank, bird, bowl, braid, breath, cloud, crystal, cut, dash, deer, dim, dust, fire, flower, glow, ground, gust, hall, hoard, hut, lake, lamp, leaves, lion, lotus, mangoes, mat, mind, mirror, night, open, orb, ox, pad, peak, pot, prints, reeds, roots, seed, seer, shore, sit, smoke, soil, stem, stick, thorn, tree, tufts, vine, words } = Y;
  const grass = () => tufts(236, 268, 20);

  return {
    // 晒着大太阳坐；念贝叶上的经；在金光前供灯和花
    three({ s, now }) {
      const T = (n) => ramp(s, 0.2 + n * 2.3, 1.8 + n * 2.3); sky(0.9); dawn(0.5 * T(0) * (1 - T(1))); hills(196, L, R, 0.6); ground(204, '#1a2440'); dim(0.3 + 0.7 * T(0), () => { orb(66, 60, 17); for (let n = 0; n < 5; n++) { const X = 30 + n * 18, pts = []; for (let q = 0; q < 46; q += 5) pts.push([X + Math.sin(q * 0.16 + now * 3 + n) * 3, 98 + q]); path(pts); ink(ORA, 0.8, 1.5); } mat(66, 236, 1.1); });
      dim(0.25 + 0.75 * T(1), () => { mat(192, 236, 1.1); leaves(196, 264, 1); }); words(200, 214, 232, 90, T(1), now, STRAW, 20, 13); dim(0.25 + 0.75 * T(2), () => { mat(322, 236, 1.1); lamp(286, 258, 1.3, now, 1); flower(348, 254, 10, PINK); flower(364, 262, 9, ORA); }); seer(338, 74, 13, T(2)); const q = ramp(s, 1.6, 2.6) + ramp(s, 3.9, 4.9), x = q < 1 ? lerp(66, 192, q) : lerp(192, 322, q - 1); glow(x, 219, 50, 42, LAMP, 0.5); mind(x, 219, 9, now, { gold: 0.5 * T(2) });
    },
    // 左边红刺藤一点点枯下去，右边水里莲花长起来
    weed({ s, now }) {
      const k = ramp(s, 0.5, 5.8); shore(150, now, 0.5 * (1 - k) + 0.02); bank(222); thorn(curve(16, 236, 60, 60, 150, 96, 40), 1 - 0.85 * k); thorn(curve(24, 236, 130, 140, 176, 180, 34), 1 - 0.88 * k); thorn(curve(10, 236, 4, 120, 60, 74, 34), 1 - 0.85 * k); pad(262, 226, 34 * k + 2); pad(346, 218, 30 * k + 2); path(curve(300, 270, 292, 220, 300, lerp(236, 178, k))); ink(LEAF, 1, 3); glow(300, 160, 40 + 90 * k, 34 + 70 * k, GOLD, 0.65 * k); lotus(300, lerp(238, 184, k), 0.5 + 2 * k, { open: k }); sit(186, 258, now, { k: 1.1 });
    },
    // 一块田，剖开看：四棵红苗，一棵还是种子，一棵很弱，一棵压在石头下，一棵长得正旺
    field({ s, now }) {
      sky(0.7); hills(130, L, R, 0.6); soil(140, '#3a2228'); const T = (n) => ramp(s, 0.6 + n * 1.5, 2.2 + n * 1.5); glow(200, 230, 260, 60, RED, 0.25); const X = [52, 142, 236, 336]; seed(X[0], 184, 2, 0, RED); roots(X[1], 150, 40, T(1)); thorn(curve(X[1], 144, X[1] + 4, 124, X[1] + 14, 108, 12), T(1), RED, 1.6); roots(X[2], 156, 64, T(2)); path(curve(X[2], 150, X[2] - 18, 142, X[2] - 32, 138, 10)); ink(RED, T(2), 2.4); path([[X[2] - 34, 142], [X[2] - 28, 116], [X[2] - 4, 106], [X[2] + 24, 114], [X[2] + 32, 142]]); g.closePath(); fill('#4a567c'); ink(PALE, 1, 1.6); seg(X[2] - 14, 116, X[2] - 4, 132, PALE, 0.6, 1.1); roots(X[3], 146, 104, T(3)); for (const [a, b] of [[-46, 50], [-16, 24], [22, 20], [50, 56]]) thorn(curve(X[3], 142, X[3] + a * 0.1, b + 30, X[3] + a, b, 26), T(3));
    },
    // 岸上是枯树、破罐、刺藤；他只看水里，影子却是绿树、满罐的金子、花
    wrong({ s, now }) {
      const Z = 142, k = ramp(s, 0.6, 5); shore(Z, now, 0.04); tree(80, Z + 2, 0.85, now, { bare: 1 }); at(200, Z, 0, () => { path([[-24, -4], [-26, -26], [-16, -40], [-10, -28], [-2, -44], [4, -24], [16, -34], [24, -18], [20, -2]]); g.closePath(); fill('#3a2a28'); ink(ORA, 0.95, 1.5); path([[-2, -44], [2, -22], [-6, -4]]); ink(ORA, 0.8, 1.1); path([[34, 0], [40, -10], [50, -4], [48, 0]]); g.closePath(); fill('#3a2a28'); ink(ORA, 0.9, 1.2); }); thorn(curve(306, Z, 300, 90, 336, 64, 26), 1); thorn(curve(310, Z, 340, 110, 372, 100, 20), 1);
      g.save(); g.beginPath(); g.rect(L, Z, R - L, 400); g.clip(); g.translate(0, Z * 2); g.scale(1, -1); dim(k * 0.95, () => { glow(200, 116, 180, 70, GOLD, 0.35); tree(80, Z, 0.85, now); hoard(200, Z, 62, 1, now); stem(306, Z, 52, 19, PINK, now, 1, 7); stem(346, Z, 38, 15, ORA, now, 3, 7); }); g.restore(); const x = lerp(20, 146, ramp(s, 0.2, 4)); glow(x, 262, 46, 34, LAMP, 0.5); mind(x, 262, 8.4, now);
    },
    // 金光走到水晶后面，水晶通体发亮，像是它自己在发光
    same({ s, now }) {
      shore(160, now, 0.02); bank(222); const k = ramp(s, 0.4, 5), x = lerp(330, 204, k), y = lerp(66, 158, k); seer(x, y, 12); glow(200, 180, 130 * k + 1, 110 * k + 1, GOLD, 0.6 * k); crystal(200, 246, 1.9, k > 0.5 ? '255,206,128' : '150,176,226', 0.2 + 0.8 * k); if (k > 0.8) light(202, 156, 8, GOLD, ramp(k, 0.8, 1)); sit(64, 262, now);
    },
    // 一盘果子顺着水漂走，他沿着岸一直追
    chase({ s, now }) {
      shore(134, now, 0.4); bank(216); reeds(222); const k = ramp(s, 0.2, 6), bx = lerp(130, 326, k), y = 178 + Math.sin(now * 1.6) * 2; Y.boat(bx, y, 0.92, Math.sin(now * 1.3) * 0.03); mangoes(bx, y - 5, 1); flower(bx - 30, y - 12, 8, PINK); flower(bx + 30, y - 12, 8, PINK); mat(28, 252, 1.1); const x = lerp(30, 284, k), hop = Math.abs(Math.sin(k * 20)) * 8; prints(Array.from({ length: Math.floor((x - 24) / 21) }, (_, n) => [44 + n * 21, 254]), LAMP, 0.7, 0.9); path(curve(x + 8, 230 - hop, (x + bx) / 2, 200, bx - 6, y - 14)); dash(() => ink(ORA, 0.95, 1.7), [3, 5]); glow(x, 234 - hop, 50, 42, LAMP, 0.45); mind(x, 234 - hop, 9.2, now, { red: 0.3 });
    },
    // 挨近火堆被烫了一下，转身躲得远远的
    flee({ s, now }) {
      night(206); grass(); const near = ramp(s, 0, 1.6), k = ramp(s, 2, 5.4), x = lerp(lerp(150, 262, near), 44, k); glow(316, 210, 120, 90, RED, 0.6); fire(318, 246, 60, 104, now); if (s > 1.5) { const a = 1 - ramp(s, 1.6, 3.4); for (let n = 0; n < 7; n++) { const t = 2.4 + n * 0.32; const q = ramp(s, 1.5, 3), d = 12 + q * (16 + RND[n][0] * 40); ell(270 + Math.cos(t - 0.6) * d, 214 - Math.sin(t) * d * 0.7 + q * q * 40, 2.6, 2.2); fill(`rgba(255,170,90,${a})`); } } prints(Array.from({ length: Math.floor((262 - x) / 24 * (k > 0 ? 1 : 0)) }, (_, n) => [246 - n * 24, 252]), RED, 0.75, 0.9); glow(x, 228, 50, 42, RED, 0.4 * near); mind(x, 228, 9.4, now, { red: 0.55 * ramp(s, 1.4, 2.4) });
    },
    // 两个人，一个面前放着经书，一个没有；红色的根扎得一样深
    cling({ s, now }) {
      sky(0.9); hills(134, L, R, 0.6); soil(150); const k = ramp(s, 0.6, 5.8); tree(-30, 152, 1.1, now); for (const x of [112, 290]) { roots(x, 154, 104, k); glow(x, 190, 60, 70, RED, 0.35 * k); mat(x, 150, 1.4); glow(x, 126, 50, 42, LAMP, 0.45); mind(x, 127, 9.4, now, { red: 0.25 * k }); } leaves(340, 140, 0.95); leaves(346, 124, 0.8); words(300, 122, 342, 116, 1, now, STRAW, 24, 8);
    },
    // 沿着一条红色的溪往上走，走到山里出水的泉眼
    spring({ s, now }) {
      sky(1); peak(300, 176, 180, 136); peak(90, 176, 120, 70, '#1c2a50'); ground(176, '#17213c'); const P = [[-40, 270], [40, 250], [130, 246], [176, 222], [150, 198], [206, 182], [262, 170], [284, 142], [300, 122]], S = []; for (let n = 0; n < P.length - 1; n++) for (let q = 0; q < 8; q++) S.push([lerp(P[n][0], P[n + 1][0], q / 8), lerp(P[n][1], P[n + 1][1], q / 8)]); S.push(P.at(-1)); const k = ramp(s, 0.4, 6.4), m = S.length - 1; for (let n = 0; n < m; n++) { const w = lerp(26, 4, n / m), done = n / m < k; seg(...S[n], ...S[n + 1], done ? '70,130,200' : '176,64,58', 1, w); } for (let n = 0; n < m; n += 2) { const w = lerp(8, 1, n / m), t = mod(now * 0.5 + n * 0.37, 1); seg(S[n][0] - 5 * t, S[n][1] + w * Math.sin(n * 3), S[n][0] + 7 - 5 * t, S[n][1] + w * Math.sin(n * 3) - 1, '236,242,255', 0.6, 1.1); }
      ell(300, 118, 13, 8); fill('#0b1226'); ink(LAMP, 1, 1.8); for (const [a, b] of [[-15, 4], [14, 5], [-9, -8], [10, -8]]) { ell(300 + a, 118 + b, 7, 5, a); fill('#46527a'); ink(PALE, 1, 1.1); } const [x, y] = S[Math.round(k * m)]; glow(300, 118, 70, 54, GOLD, 0.6 * ramp(k, 0.85, 1)); glow(x, y - 14, 46, 40, LAMP, 0.5); mind(x - 6, y - 14, 8.6, now, { gold: 0.6 * k });
    },
    // 地下连着红根的种子：一颗现在就结果，一颗过了许多日夜才结
    store({ s, now }) {
      const day = ramp(s, 2.6, 5.2); sky(0.85); if (s > 2.4 && s < 5.6) orb(lerp(-40, 440, mod(day * 2.999, 1)), 104 - Math.sin(Math.PI * mod(day * 2.999, 1)) * 70, 9, 0.9); hills(148, L, R, 0.6); soil(160, '#38252c'); const A = ramp(s, 0.4, 2.6), B = ramp(s, 4.6, 7); path(curve(-60, 262, 120, 236, 200, 262, 20)); ink(RED, 1, 5); path(curve(200, 262, 300, 286, 470, 246, 20)); ink(RED, 1, 5); for (const [x, y] of [[36, 240], [104, 238], [172, 246], [236, 256], [300, 258], [362, 252]]) { ell(x, y, 11, 8, 0.2); fill('#8f6c3c'); ink(STRAW, 1, 1.6); seg(x - 6, y - 2, x + 4, y + 2, STRAW, 0.8, 1.1); }
      for (const [x, k, y] of [[104, A, 232], [300, B, 252]]) if (k > 0.02) { path(curve(x, y, x + 6, 184, x, 160, 10)); ink(LEAF, 1, 3); tree(x, 163, 0.2 + 0.78 * k, now); const f = ramp(k, 0.75, 1); for (const [a, b] of [[-32, -52], [-6, -70], [26, -58], [6, -50]]) { ell(x + a, 162 + b, 6.5 * f, 6 * f); fill('#e0a04e'); if (f > 0.1) ink('255,226,158', 1, 1.1); } }
      sit(lerp(152, 232, day), 160, now, { k: 0.95 });
    },
    // 树的根是红的；一边结金果，一边结黑果，落在他面前
    fruit({ s, now }) {
      sky(0.9); hills(196, L, R, 0.6); soil(206, '#38252c'); roots(200, 208, 74, 1); tree(200, 208, 1.62, now); const k = ramp(s, 0.4, 2.6), F = [[-66, -108, 1], [-44, -136, 1], [-30, -98, 1], [36, -140, 0], [62, -112, 0], [30, -100, 0]]; for (const [n, [a, b, ok]] of F.entries()) { const t = n % 3 === 0 ? ramp(s, 3, 4.6) : 0, x = 200 + a * (1 + t * 0.4), y = 208 + lerp(b, -8, t * t); if (ok) glow(x, y, 24, 22, GOLD, 0.6 * k); if (t < 0.05) seg(x, y, x + 2, y - 15 * k, LEAF, 1, 1.4); ell(x, y, 9 * k, (ok ? 8.4 : 10.5) * k); fill(ok ? '#e9b954' : '#3a2630'); if (k > 0.1) ink(ok ? '255,240,200' : '150,116,130', 1, 1.4); } for (const [x, ok] of [[60, 1], [340, 0]]) { const t = ramp(s, 4, 6); mat(x, 236, 1.2); glow(x, 218, 50, 44, ok ? GOLD : RED, 0.6 * t); mind(x, 218, 9, now, ok ? { gold: t } : { red: 0.7 * t, a: 1 - 0.3 * t }); }
    },
    // 花谢了，钱罐空了；三股绳从三边拉着他
    tug({ s, now }) {
      shore(168, now, 0.5, { red: 1 }); bank(226); const k = ramp(s, 0.4, 5), X = 200 + Math.sin(now * 2.3) * 12 * k, Z = 128 + Math.cos(now * 1.9) * 8 * k; [[-60, 150], [330, -60], [470, 176]].forEach(([x, y], n) => { path(curve(x, y, (x + X) / 2, (y + Z) / 2 + 16 * (1 - k), X, Z)); ink('14,20,38', 1, 9); path(curve(x, y, (x + X) / 2, (y + Z) / 2 + 16 * (1 - k), X, Z)); ink(STRAND[n], 1, 6); for (let m = 1; m < 24; m++) { const [a, b] = curve(x, y, (x + X) / 2, (y + Z) / 2 + 16 * (1 - k), X, Z)[m]; seg(a - 2, b - 3, a + 2, b + 3, '30,36,60', 0.7, 1.2); } }); glow(X, Z, 60, 50, RED, 0.45 * k); mind(X, Z, 11, now, { red: 0.4 * k }); 
      path(curve(66, 250, 64, 220, 66 + 26 * k, lerp(178, 206, k))); ink(LEAF, 0.9, 1.6); flower(66 + 26 * k, lerp(178, 208, k), lerp(20, 11, k), k > 0.6 ? '150,120,120' : PINK, 7, k); for (let n = 0; n < 6; n++) { const [u, v] = RND[n + 5]; ell(70 + u * 50, lerp(190, 254, ramp(s, 1.5 + v, 4 + v)), 6, 2.6, n); fill(`rgba(200,140,150,${k})`); } hoard(326, 262, 50, 1 - k, now); for (let n = 0; n < 5; n++) { ell(284 - n * 9 * k, 262 - (n % 2) * 4, 3.4 * k, 2.6 * k); fill('#e9b954'); }
    },
    // 前面路上有个长满刺的坑；还没走到，就拐上另一条路
    avoid({ s, now }) {
      night(150); path([[-60, 300], [40, 300], [176, 206], [210, 156], [190, 156], [140, 200], [-60, 262]]); g.closePath(); fill('#2b3556'); path([[140, 212], [184, 214], [330, 206], [420, 214], [420, 238], [330, 232], [176, 236]]); g.closePath(); fill('#2b3556'); ell(312, 220, 46, 15); fill('#070a14'); ink(RED, 1, 2); for (let n = 0; n < 6; n++) thorn(curve(276 + n * 14, 226, 270 + n * 16, 200, 262 + n * 20, 186 + (n % 2) * 12, 12), 1, RED, 1.7); glow(312, 212, 80, 50, RED, 0.35); cloud(44, 60, 120); for (let n = 0; n < 24; n++) { const [u, v] = RND[n]; seg(-10 + u * 110, 82 + v * 80, -13 + u * 110, 92 + v * 80, LAMP, 0.4 * (1 - ramp(s, 0.5, 2.5)), 1.1); }
      const P = [[24, 270], [96, 244], [170, 222], [214, 222], [190, 200], [198, 176], [202, 158]], q = ramp(s, 0.2, 6) * 6, i = Math.min(5, Math.floor(q)), x = lerp(P[i][0], P[i + 1][0], q - i), y = lerp(P[i][1], P[i + 1][1], q - i), z = lerp(1, 0.62, q / 6); prints(Array.from({ length: Math.floor(q * 2.4) }, (_, n) => { const a = n / 2.4, m = Math.min(5, Math.floor(a)); return [lerp(P[m][0], P[m + 1][0], a - m), lerp(P[m][1], P[m + 1][1], a - m) + 3]; }), LAMP, 0.8, 0.8); glow(200, 146, 90, 50, GOLD, 0.55 * ramp(s, 4, 6)); glow(x, y - 12, 50 * z, 42 * z, LAMP, 0.5); mind(x, y - 12, 9.4 * z, now, { gold: ramp(s, 4, 6) * 0.6 });
    },
    // 一罐金的、一罐蓝的倒进同一个罐里，搅成一片浑
    mixed({ s, now }) {
      night(232); const k = ramp(s, 0.6, 5.6); for (const [x, e, c] of [[108, 1, '255,214,130'], [292, -1, '110,160,230']]) { const u = e < 0 ? 30 : 0, p = curve(x + e * 34, 84 + u, x + e * 74, 84, 200 - e * 9, 200, 20); path(part(p, ramp(s, 0.4, 1.4))); ink(c, 1 - ramp(s, 5.4, 6.4), 8); at(x, 76 + u, e * 1.25, () => pot(0, 26, 58)); } open(200, 262, 104, 96, () => { const h = 78 * k; g.fillStyle = '#5a3a44'; g.fillRect(-80, -h, 160, h); for (let n = 0; n < 9; n++) { const pts = []; for (let x = -70; x <= 70; x += 5) pts.push([x, -h + 8 + n * 9 + Math.sin(x * 0.07 + now * 1.3 + n * 1.9) * 7]); path(pts); ink(['196,150,96', '96,110,150', '130,70,70'][n % 3], 0.5, 6); } });
    },
    // 三股绳散开，织出山、水、火、风和天空，上面的金光看着
    world({ s, now }) {
      sky(ramp(s, 4.4, 6.4)); const T = (n) => ramp(s, 1 + n * 1.05, 2.6 + n * 1.05); dim(T(0), () => peak(74, 246, 96, 104)); dim(T(1), () => { g.fillStyle = '#1d4070'; g.beginPath(); g.ellipse(196, 252, 62, 18, 0, 0, TAU); g.fill(); for (let n = 0; n < 4; n++) { const pts = []; for (let x = 146 + n * 6; x < 246 - n * 6; x += 6) pts.push([x, 243 + n * 6 + Math.sin(x * 0.1 + now * 2 + n) * 1.6]); path(pts); ink(LAMP, 0.8, 1.2); } }); dim(T(2), () => fire(312, 256, 44, 74, now)); dim(T(3), () => { for (let n = 0; n < 5; n++) { path(curve(250 + n * 6, 150 - n * 11, 320, 126 - n * 15, 400, 158 - n * 12)); ink('190,206,240', 0.85, 1.7); } }); path([[L, 262], [R, 262], [R, 700], [L, 700]]); g.closePath(); fill('#121a32'); seg(L, 262, R, 262, PALE, 0.7, 1.1);
      const e = [[74, 160], [196, 238], [312, 190]]; const o = ramp(s, 0.2, 2); braid(-40, -60, 150, 84, 0, now, 9, 1); e.forEach(([x, y], n) => { const p = part(curve(150, 84, [116, 196, 262][n], [112, 150, 96][n], x, y, 30), o); path(p); ink('14,20,38', 1, 9); path(p); ink(STRAND[n], 1, 5.5); }); seer(342, 56, 11);
    },
    // 一根大绳从左到右：绞紧的，散开的，细得快看不见的，什么也没有
    thin({ s, now }) {
      shore(206, now, 0.03); const k = ramp(s, 0.3, 6), E = lerp(30, 400, k); g.save(); g.beginPath(); g.rect(L, -200, E - L, 700); g.clip(); braid(-140, 130, 122, 130, 0, now, 15, 1); STRAND.forEach((c, i) => { const p = []; for (let x = 118; x <= 216; x += 4) p.push([x, 130 + (i - 1) * ramp(x, 116, 200) * 40 + Math.sin(x * 0.08 + i + now) * 3]); path(p); ink(c, 1, 9); for (let m = 0; m < 5; m++) { const q = []; for (let x = 212; x <= 330; x += 5) q.push([x, 130 + (i - 1) * 40 + (m - 2) * ramp(x, 212, 320) * 9 + Math.sin(x * 0.07 + m + i + now) * 3]); for (let n = 1; n < q.length; n++) seg(...q[n - 1], ...q[n], c, 1 - n / q.length, 1.6); } }); g.restore(); const x = E - 8; glow(x, 60, 46, 40, LAMP, 0.5); mind(x > 384 ? 384 : x, 62, 9 - 3 * k, now); for (let n = 0; n < 4; n++) { ell(Math.min(x, 384), 80 + n * 7, 1.3, 1.3); fill(`rgba(${LAMP},0.8)`); }
    },
    // 金光不直接看树，是从水里的影子看见的
    look({ s, now }) {
      const Z = 140, k = ramp(s, 0.4, 3), t = ramp(s, 3, 5.6); shore(Z, now, 0.12 * (1 - k) + 0.02); tree(296, Z + 2, 1.12, now); hut(360, Z + 2, 0.8, now); g.save(); g.beginPath(); g.rect(L, Z, R - L, 400); g.clip(); g.translate(0, Z * 2); g.scale(1, -1); dim(0.3 + 0.55 * k, () => { tree(296 + Math.sin(now * 1.6) * 1.5, Z, 1.12, now); hut(360, Z, 0.8, now); }); g.restore(); for (let n = 0; n < 9; n++) seg(236, 156 + n * 12, 400, 156 + n * 12, '24,52,96', 0.7, 2); seer(84, 62, 14); const a = part(curve(92, 74, 180, 150, 288, 206, 30), k), b = part(curve(296, 206, 316, 180, 300, 96, 24), t); dash(() => { path(a); ink(GOLD, 1, 2); if (t > 0.05) { path(b); ink(GOLD, 0.85, 1.6); } }, [4, 5]);
    },
    // 三个人看着同一朵莲花；一个看完走了，别人还在看，花就还在
    shared({ s, now }) {
      shore(150, now, 0.05); bank(232); glow(210, 150, 100, 70, PINK, 0.3); lotus(210, 186, 2.3); pad(148, 196, 26); pad(276, 194, 28); const k = ramp(s, 1.4, 5.8), P = [[60, 252], [166, 260], [280, 256]]; P.forEach(([x, y], n) => { mat(x, y, 1.05); if (n || k < 0.1) { dash(() => { path([[x + (210 - x) * 0.16, y - 26], [lerp(x, 210, 0.78), lerp(y - 14, 178, 0.78)]]); ink(LAMP, 0.9 * (n ? 1 : 1 - k * 10), 1.6); }, [3, 5]); } }); for (const n of [1, 2]) { glow(P[n][0], P[n][1] - 16, 46, 38, LAMP, 0.45); mind(P[n][0], P[n][1] - 16, 8.8, now); } const x = lerp(60, -4 + 32, k), y = lerp(236, 92, k); prints(Array.from({ length: Math.floor(k * 5) }, (_, n) => [54 - n * 5, 226 - n * 24]), GOLD, 0.7, 0.7); glow(x, y, 60, 50, GOLD, 0.55 * k); mind(x, y, 9, now, { gold: k });
    },
    // 人和牛本来挤作一团；走开一步，手里牵着绳，才看出谁牵着谁
    owner({ s, now }) {
      night(196); grass(); const k = ramp(s, 0.6, 5), x = lerp(248, 84, k), y = lerp(196, 214, k); ox(268, 252, 1.7, 0.6); if (k > 0.05) { path(curve(x + 8, y + 2, (x + 300) / 2, 250, 318, 190)); ink('60,42,28', 1, 4.4); path(curve(x + 8, y + 2, (x + 300) / 2, 250, 318, 190)); ink(STRAW, 1, 2.4); } prints(Array.from({ length: Math.floor(k * 6) }, (_, n) => [214 - n * 24, 250]), GOLD, 0.7, 0.9); glow(x, y, 40 + 30 * k, 36 + 26 * k, GOLD, 0.3 + 0.35 * k); mind(x, y, 10, now, { gold: 0.25 + 0.75 * k });
    },
    // 黑云散了，金光从水里升出来，水归水，光归光
    apart({ s, now }) {
      const k = ramp(s, 0.4, 5.8); shore(170, now, 0.5 * (1 - k) + 0.01); const y = lerp(196, 66, k); mirror(200, lerp(200, 232, k), 13, 0.7 * (1 - k), now, 1); seer(200, y, lerp(10, 17, k)); if (y > 150) for (let n = 0; n < 5; n++) { const pts = []; for (let x = 130; x <= 270; x += 6) pts.push([x, 186 + n * 9 + Math.sin(x * 0.06 + now * 2 + n) * 5]); path(pts); ink('90,150,220', 0.9, 3); } for (let n = 0; n < 14; n++) { const [u, v] = RND[n + 8], e = u < 0.5 ? -1 : 1; glow(200 + (u - 0.5) * 240 + e * 260 * k, 120 + v * 130, 90, 44, '10,8,20', 0.95 * (1 - ramp(k, 0.5, 1))); }
    },
    // 罐子剖开看：浑水静下来，泥一层一层沉成七层，上面全清了
    settle({ s, now }) {
      night(250); const k = ramp(s, 0.4, 7); seer(200, 26, 8); open(200, 262, 190, 196, () => { const q = g.createLinearGradient(0, -170, 0, 0); q.addColorStop(0, `rgba(${Math.round(lerp(96, 60, k))},${Math.round(lerp(70, 130, k))},${Math.round(lerp(76, 210, k))},1)`); q.addColorStop(1, '#2a3a5e'); g.fillStyle = q; g.fillRect(-140, -164, 280, 170); seg(-140, -164, 140, -164, LAMP, 1, 2); for (let n = 0; n < 7; n++) { const t = ramp(k, n * 0.12, n * 0.12 + 0.2), C = ['#4a2c2c', '#5c3a30', '#6e4a34', '#80603c', '#957446', '#ab8a52', '#c8a866']; if (t > 0) { g.fillStyle = C[n]; g.fillRect(-140, -(n + 1) * 10.5 * 1, 280, 10.5 * t); seg(-140, -(n + 1) * 10.5, 140, -(n + 1) * 10.5, '30,20,24', t, 1.2); } } for (let n = 0; n < 150; n++) { const [u, v, w] = RND[n]; ell((u - 0.5) * 210 + Math.sin(now + n) * 4 * (1 - k), lerp(-160 + v * 150, -30, ease(cl(k * 1.4 - v * 0.3))), 2.4, 2); fill(`rgba(${w > 0.5 ? '170,120,84' : DARK},${1 - ramp(k, 0.55, 0.95)})`); } glow(0, -120, 90, 50, GOLD, 0.6 * ramp(k, 0.7, 1)); mind(0, -122, 9, now, { gold: k }); });
    },
    // 裹着泥的水晶，冲一次干净一块，越来越亮
    wash({ s, now }) {
      shore(170, now, 0.05); bank(226); const k = ramp(s, 0.4, 6.8); glow(208, 170, 60 + 130 * k, 50 + 110 * k, GOLD, 0.65 * k); crystal(208, 252, 2.2, '255,214,140', 0.1 + 0.9 * k); [[196, 120, 26], [222, 150, 24], [188, 166, 25], [216, 196, 28], [246, 184, 20], [174, 208, 22], [234, 226, 24], [190, 234, 24]].forEach(([x, y, r], n) => { const t = ramp(k * 8, n, n + 0.9); if (t >= 1) return; dim(1 - t, () => { path(Array.from({ length: 10 }, (_, m) => { const a = (m / 10) * TAU, q = r * (0.75 + 0.4 * RND[n * 10 + m][0]); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.85 + t * 30]; })); g.closePath(); fill('#4a342e'); ink('150,104,78', 0.9, 1.2); }); }); const x = 96 + 0 * k; at(150, 74, 1.9, () => pot(0, 22, 46)); for (let n = 0; n < 5; n++) { path(curve(172 + n * 2, 86, 194 + n * 4, 92, 196 + n * 5 + Math.sin(now * 5 + n) * 2, 118 + n * 8 + 80 * mod(now * 0.9 + n * 0.2, 1))); ink(LAMP, 0.85 * (1 - ramp(s, 6.4, 7.4)), 1.8); } sit(x - 24, 258, now, { gold: 0.5 * k });
    },
    // 一棵大树伸出八根枝，一根一根亮起来；下面五根这一章讲，上面三根下一章讲
    eight({ s, now }) {
      sky(1); hills(230, L, R, 0.6); ground(238); const B = [[-1, 196, 116, 190], [1, 188, 112, 176], [-1, 164, 138, 144], [1, 154, 134, 128], [-1, 130, 122, 92], [1, 118, 104, 76], [-1, 100, 72, 44], [1, 92, 26, 30]]; Y.shape([[176, 240], [190, 214, 188, 150], [190, 110, 196, 74], [204, 74], [210, 110, 212, 150], [210, 214, 226, 240]]); g.closePath(); fill('#3a3550'); ink(PALE, 1, 1.5); for (const d of [-6, 0, 6]) seg(200 + d, 226, 200 + d * 0.5, 110, PALE, 0.35, 0.9);
      B.forEach(([e, y0, dx, y1], n) => { const t = ramp(s, 0.4 + n * 0.85, 1.5 + n * 0.85), later = n > 4, p = curve(200 + e * 6, y0, 200 + e * dx * 0.55, y0 - 4, 200 + e * dx, y1, 20); path(p); ink('14,20,38', 1, 9 - n * 0.5); path(p); ink(t > 0.5 ? GOLD : PALE, 0.95, 5.6 - n * 0.4); const [x, y] = p.at(-1); for (let m = 0; m < 7; m++) { const a = m * 0.95 + n, r = 13 + (m % 3) * 4; ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.7, 9, 4.4, a); fill(t > 0.5 ? '#3f7a5c' : '#22405a'); ink(LEAF, 0.9, 1); } glow(x, y, 46, 40, later ? LAMP : GOLD, 0.7 * t); light(x, y, 6.5, later ? LAMP : GOLD, t); }); sit(200, 262, now, { k: 0.95 });
    },
    // 一条路上五样东西：棍子放下，话是直的，财宝没有动，两朵花隔着水，一盘果子只拿一个
    five({ s, now }) {
      shore(150, now, 0.05); bank(206); const X = [44, 122, 200, 278, 356], T = (n) => ramp(s, 0.4 + n * 1.35, 1.7 + n * 1.35), D = (n, f) => dim(0.12 + 0.88 * T(n), f); X.forEach((x, n) => glow(x, 206, 44, 40, GOLD, 0.6 * T(n))); D(0, () => stick(44, lerp(178, 214, T(0)), lerp(-1.1, 0.05, T(0)), 58)); D(1, () => { for (let n = 0; n < 9; n++) { const w = (1 - T(1)) * 14; ell(94 + n * 7, 200 + Math.sin(n * 1.7) * w, 2.6, 2.6); fill(`rgba(${GOLD},0.95)`); } }); D(2, () => hoard(200, 224, 40, 1, now)); D(3, () => { lotus(262, 214, 0.62); lotus(296, 214, 0.62); path(curve(279, 182, 275, 200, 279, 220)); ink(LAMP, 0.9 * T(3), 2); }); D(4, () => mangoes(356, 220, 0.95)); const q = cl((s - 0.2) / 7) * 4, i = Math.min(3, Math.floor(q)), x = lerp(X[i], X[i + 1], ease(q - i)); prints(Array.from({ length: Math.floor((x - 20) / 20) }, (_, n) => [24 + n * 20, 264]), LAMP, 0.6, 0.8); glow(x, 248, 48, 38, LAMP, 0.45); mind(x, 249, 9, now, { gold: q / 5 }); 
    },
    // 同一个人守着：白天、城里、夜里、大风里，四处换过去，他还是那样
    vow({ s, now }) {
      const q = Math.min(2.999, s / 2.5), i = Math.floor(q), fade = ramp(q - i, 0, 0.2) * (i === 2 ? 1 : 1 - ramp(q - i, 0.85, 1)); if (i === 0) { sky(0.4); dawn(1); hills(190, L, R, 0.9); ground(200, '#2c3040'); orb(300, 74, 16); tree(326, 206, 1.2, now); tree(54, 206, 1.05, now); } if (i === 1) { night(200); hall(296, 200, 130, 38, 2, { lit: 1, now }); hall(88, 200, 110, 36, 1, { lit: 1, now }); for (const x of [30, 150, 236, 356]) light(x, 222, 5, LAMP, 0.8); } if (i === 2) { sky(0.3); hills(190, L, R, 0.5); ground(200); cloud(90, 40, 210); cloud(310, 48, 220); gust(now, 1.2, { y0: 60, y1: 196, m: 30 }); for (let n = 0; n < 90; n++) { const [u, v] = RND[n], x = L + mod(u * 1240 + now * 90, 1240), y = lerp(60, 260, mod(v + now * 1.5, 1)); seg(x, y, x + 6, y + 13, LAMP, 0.6, 1.2); } tree(334, 206, 1.15, now, { bare: 1 }); } g.fillStyle = `rgba(7,12,28,${1 - fade})`; g.fillRect(L, -400, R - L, 1200); glow(200, 218, 80 + 20 * Math.min(2, q), 66 + 14 * Math.min(2, q), GOLD, 0.65); mat(200, 246, 1.5); mind(200, 223, 11, now, { gold: 1 });
    },
    // 五样该做的：打水洗净，一小碗饭，火边烤着，念经叶，一盏灯一朵花供在金光前
    duties({ s, now }) {
      sky(1); dawn(0.35 * ramp(s, 0, 7)); hills(176, L, R, 0.7); ground(184, '#1d2743'); const X = [40, 118, 198, 278, 356], T = (n) => ramp(s, 0.3 + n * 1.4, 1.6 + n * 1.4), D = (n, f) => dim(0.22 + 0.78 * T(n), f); X.forEach((x, n) => { glow(x, 216, 44, 40, GOLD, 0.45 * T(n)); D(n, () => mat(x, 258, 0.85)); mind(x, 245, 7.4, now, { a: T(n), gold: 0.6 * T(n) }); }); D(0, () => { at(46, 176, 2, () => pot(0, 16, 34)); for (let n = 0; n < 4; n++) seg(60 + n * 2, 186, 58 + n * 2.4, 196 + 30 * mod(now + n * 0.25, 1), LAMP, 0.9, 1.6); }); D(1, () => { bowl(118, 226, 44); ell(118, 208.5, 17, 5); fill('#e8e2d0'); }); D(2, () => fire(198, 228, 26, 42, now)); D(3, () => leaves(276, 214, 0.95)); D(4, () => { lamp(342, 230, 1.1, now, 1); flower(370, 222, 9, PINK); }); seer(356, 84, 11, T(4)); dash(() => { path([[356, 206], [356, lerp(206, 104, T(4))]]); ink(GOLD, 0.8 * T(4), 1.5); }, [3, 5]);
    },
    // 红刺藤从左边缠过来；右边长出开花的藤，把它顶回去
    against({ s, now }) {
      night(232); const a = ramp(s, 0, 1.6), k = ramp(s, 1.8, 6); sit(200, 256, now, { k: 1.35, gold: 0.5 * k, red: 0.4 * a * (1 - k) }); const E = 0.98 * a * (1 - 0.72 * k); thorn(curve(-60, 236, 60, 90, 196, 206, 50), E); thorn(curve(-60, 180, 110, 60, 230, 176, 50), E); thorn(curve(-80, 270, 80, 180, 182, 246, 44), E); vine(curve(460, 238, 330, 70, 150 , 170, 54), k, now); vine(curve(480, 190, 330, 20, 96, 128, 60), k * 0.95, now); vine(curve(440, 268, 320, 170, 232, 236, 40), k, now); glow(200, 220, 110, 80, GOLD, 0.45 * k);
    },
    // 三个人：动手的、吩咐的、点头的；三人脚下都长出刺藤，一直爬到天边
    harm({ s, now }) {
      sky(0.6); hills(150, L, R, 0.6); ground(156, '#24182a'); const k = ramp(s, 1.6, 7); for (const [n, x] of [70, 196, 322].entries()) { const q = ramp(k * 1.2, n * 0.08, 1); for (const [a, b] of [[-120, 172], [-30, 160], [70, 164], [150, 184]]) thorn(curve(x, 246, x + a * 0.3, 190, x + a, b, 34), q, n % 2 ? RED : DARK, 2); glow(x, 226, 52, 44, RED, 0.45); mind(x, 226, 10, now, { red: 0.85 }); } stick(98, 206 + Math.sin(now * 4) * 5 * (1 - k), -1 + 0.6 * ramp(s, 0.2, 1.4), 48); words(188, 214, 90, 208, ramp(s, 0.2, 1.6), now, RED, 30, 12); path(curve(322, 204, 300, 192 + Math.sin(now * 3) * 3, 270, 206, 10)); dash(() => ink(RED, 0.95, 1.8), [3, 4]); glow(200, 150, 330, 30, RED, 0.5 * k);
    },
    // 狮子和鹿在他旁边一起喝水
    peace({ s, now }) {
      shore(130, now, 0.06, { m: 7 }); bank(178); reeds(183); tree(200, 192, 1.35, now); const k = ramp(s, 0.3, 5); glow(200, 210, 60 + 110 * k, 50 + 60 * k, GOLD, 0.55); sit(200, 226, now, { k: 1.15, gold: 0.8 }); at(lerp(-10, 88, k), 262, 0, () => lion(0, 0, 0.95, now)); g.save(); g.translate(lerp(420, 312, k), 262); g.scale(-1, 1); deer(0, 0, 0.95, now, 0.2 * k); g.restore();
    },
    // 他说的话落进土里，真的长出树、结出果
    truth({ s, now }) {
      sky(1); hills(176, L, R, 0.6); soil(190); const a = ramp(s, 0.2, 2.6), k = ramp(s, 2.6, 6.4); sit(74, 190, now, { k: 1.2, gold: 0.5 }); words(86, 168, 282, 208, a, now, GOLD, 74, 24); glow(282, 206, 40, 26, GOLD, 0.7 * a); seed(282, 210, 1.5, 0); if (k > 0.02) { path(curve(282, 208, 284, 200, 282, 190, 8)); ink(LEAF, 1, 3.4); roots(282, 210, 46, k, STRAW); tree(282, 193, 0.2 + 1.2 * k, now); const f = ramp(k, 0.75, 1); for (const [x, y] of [[-40, -78], [-14, -104], [22, -112], [44, -84], [4, -78]]) { glow(282 + x, 193 + y, 18, 16, GOLD, 0.6 * f); ell(282 + x, 193 + y, 7.5 * f, 7 * f); fill('#e9b954'); if (f > 0.1) ink('255,240,200', 1, 1.2); } }
    },
    // 他坐着没有动，四面的财宝自己来到跟前
    gems({ s, now }) {
      night(186); const k = ramp(s, 0.3, 5.8); mat(200, 232, 1.4); glow(200, 212, 70 + 30 * k, 60 + 20 * k, GOLD, 0.5); mind(200, 211, 10.5, now, { gold: 0.6 }); hoard(lerp(-120, 88, k), 262, 58, 1, now); hoard(lerp(540, 316, k), 262, 58, 1, now); hoard(lerp(-80, 128, k), 204, 36, 1, now); hoard(lerp(490, 274, k), 204, 36, 1, now); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 70], e = n % 2 ? 1 : -1, x = 200 + e * (40 + u * 40 + 260 * (1 - ramp(k, v * 0.3, 0.7 + v * 0.3))), y = 238 + v * 28; ell(x, y, 4, 3.2); fill(['#e9b954', '#c56a5c', '#7fb8e6'][n % 3]); ink('255,240,200', 0.9, 0.9); }
    },
    // 漏水的罐子堵上了，水一点点满到罐口，发出光来
    full({ s, now }) {
      night(248); const k = ramp(s, 1.6, 6), lk = 1 - ramp(s, 0.6, 2.2); glow(200, 170, 70 + 110 * k, 60 + 90 * k, GOLD, 0.6 * k); open(200, 260, 170, 184, () => { const h = lerp(34, 172, k); const q = g.createLinearGradient(0, -h, 0, 0); q.addColorStop(0, k > 0.7 ? '#e9c777' : '#4a86c8'); q.addColorStop(1, '#2a4a86'); g.fillStyle = q; g.fillRect(-130, -h, 260, h); for (let n = 0; n < 4; n++) { const pts = []; for (let x = -120; x <= 120; x += 6) pts.push([x, -h + n * 12 + Math.sin(x * 0.06 + now * 2 + n) * 2.4]); path(pts); ink('240,246,255', 0.9 - n * 0.2, 1.6); } }); for (const [x, y, e] of [[126, 206, -1], [276, 190, 1], [134, 238, -1]]) { if (lk > 0.05) { ell(x, y, 5, 5); fill('#0b1226'); } if (lk > 0.02) { path(curve(x, y, x + e * 26, y + 2, x + e * 34, 256)); ink('110,170,230', lk, 3.4); } }
    },
    // 雾散开，看见他前后排着的一盏盏灯：从前的，以后的
    births({ s, now }) {
      shore(110, now, 0.05); bank(150); const k = ramp(s, 0.6, 6.4); path([[-60, 168], [120, 196], [240, 212], [460, 270], [460, 300], [220, 246], [100, 220], [-60, 184]]); g.closePath(); fill('#2b3556'); const P = [[-14, 176, 0.5], [40, 188, 0.64], [98, 202, 0.82], [180, 222, 1.25], [270, 238, 0.95], [350, 262, 1.1]]; P.forEach(([x, y, z], n) => { const d = Math.abs(n - 3), t = d ? ramp(k * 3.4, d - 0.7, d + 0.3) : 1; if (n === 3) return; dim(t, () => { lamp(x, y - 2, z * 1.15, now, 1); }); }); mat(180, 236, 1.2); glow(180, 219, 60, 50, GOLD, 0.6); mind(180, 219, 10, now, { gold: 0.6 }); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 9], e = n % 2 ? 1 : -1; glow(180 + e * (70 + u * 170 + 200 * k), 196 + e * 26 + (v - 0.5) * 60, 80, 34, '150,166,204', 0.5 * (1 - k)); }
    },
    // 用水冲洗，尘土又落回来；再往里，水清了，照见金光
    clean({ s, now }) {
      const k = ramp(s, 4, 7.2); shore(150, now, 0.5 * (1 - k) + 0.01); seer(276, 58, 6 + 8 * k, 0.3 + 0.7 * k); mirror(276, 206, 13, 0.8 * (1 - k), now, 0.15 + 0.85 * k); path([[L, 214], [150, 214], [186, 236], [196, 300], [196, 700], [L, 700]]); g.closePath(); fill('#17223e'); path([[L, 214], [150, 214], [186, 236], [196, 300]]); ink(LAMP, 0.9, 1.5); sit(92, 252, now, { k: 1.25, gold: k }); dim(1 - k, () => { at(68, 158, 2, () => pot(0, 20, 44)); for (let n = 0; n < 6; n++) seg(86 + n * 2, 172, 84 + n * 3, 184 + 40 * mod(now * 1.1 + n * 0.17, 1), LAMP, 0.9 * (1 - ramp(s, 1.8, 2.8)), 1.8); }); for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 120], t = mod(now * 0.35 + w, 1); ell(92 + (u - 0.5) * 60, lerp(150, 238 + v * 14, t), 2.2, 1.8); fill(`rgba(190,140,100,${0.95 * ramp(s, 1.8, 3) * (1 - k)})`); }
    },
    // 一间小屋、半碗饭；远处的高楼和财宝他不看，光从他这里漫开
    content({ s, now }) {
      const k = ramp(s, 0.6, 5.6); sky(1); hills(182, L, R, 0.7); ground(190); dim(0.75 - 0.45 * k, () => { hall(334, 190, 150, 44, 1, { lit: 1, now }); hoard(382, 214, 30, 1, now); }); glow(140, 214, 60 + 190 * k, 50 + 120 * k, GOLD, 0.35 + 0.4 * k); hut(74, 220, 1.25, now); tufts(230, 268, 18); sit(158, 246, now, { k: 1.25, gold: 0.4 + 0.6 * k }); bowl(222, 256, 40); ell(222, 240, 15, 4.4); fill('#e8e2d0'); flower(36, 250, 8 * k, PINK); flower(262, 262, 7 * k, ORA); flower(108, 266, 7 * k, PINK);
    },
    // 夹着泥石的矿块放进火里，杂质烧掉，剩下一块金
    forge({ s, now }) {
      night(222, { clear: 0.7 }); const k = ramp(s, 0.8, 6); glow(200, 200, 170, 130, ORA, 0.55); fire(200, 254, 96, lerp(70, 116, ramp(s, 0, 2)), now); const c = (a, b) => a.map((v, n) => Math.round(lerp(v, b[n], k))).join(','); glow(200, 150, 90 * k + 1, 70 * k + 1, GOLD, 0.8 * k); path([[162, 160], [168, 134], [186, 122], [214, 120], [234, 132], [240, 156], [222, 172], [180, 174]]); g.closePath(); fill(`rgb(${c([70, 62, 74], [240, 190, 84])})`); ink(c([150, 140, 150], [255, 244, 206]), 1, 2.2); path([[168, 134], [192, 142], [214, 120]]); ink(c([150, 140, 150], [255, 244, 206]), 0.7, 1.2); path([[192, 142], [198, 172]]); ink(c([150, 140, 150], [255, 244, 206]), 0.7, 1.2); for (const Q of [[[167, 148], [185, 128], [191, 132], [174, 156]], [[203, 126], [224, 124], [217, 131], [204, 134]], [[186, 167], [215, 146], [221, 150], [198, 171]], [[227, 140], [233, 137], [235, 151], [230, 153]]]) { path(Q); g.closePath(); fill(`rgba(29,24,34,${1 - k})`); } for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 33], t = mod(now * 0.35 + v, 1); ell(160 + u * 80 + Math.sin(t * 6 + n) * 10, 130 - t * 110, 3.4 * (1 - t), 2.8 * (1 - t)); fill(`rgba(70,60,72,${(1 - ramp(s, 5, 6.6)) * 0.95})`); } sit(60, 262, now);
    },
    // 念着经叶，字一个个升上去，聚成莲花座上的一团光，来到他面前
    study({ s, now }) {
      shore(176, now, 0.05); bank(226); const a = ramp(s, 0.2, 2.8), k = ramp(s, 2.6, 6), C = '214,196,255'; sit(92, 250, now, { k: 1.2, gold: 0.4 * k }); leaves(146, 262, 1.1); const x = lerp(320, 246, k), y = lerp(66, 142, k); words(146, 246, x, y, a, now, STRAW, 30, 24); glow(x, y, 70 + 60 * k, 60 + 50 * k, C, 0.75 * k); dim(k, () => { lotus(x, y + 44, 1.6, { c: C, body: '#4a4272' }); light(x, y - 8, 11, C, 1); });
    },
    // 一盏灯、一捧花供在水边，灯火升上去和金光连成一片，水全平了
    devote({ s, now }) {
      const k = ramp(s, 0.6, 5.6); shore(150, now, 0.4 * (1 - k)); seer(200, 58, 10 + 7 * k); mirror(200, 196, 9 + 7 * k, 0.6 * (1 - k), now); bank(234); for (let n = 0; n < 9; n++) { const t = mod(now * 0.12 + n / 9, 1); if (t > k * 1.2) continue; glow(200 + Math.sin(t * 7 + n) * 9 * (1 - t), lerp(226, 70, t), 14, 18, ORA, 0.9 * Math.sin(Math.PI * t)); light(200 + Math.sin(t * 7 + n) * 9 * (1 - t), lerp(226, 70, t), 2.6, GOLD, Math.sin(Math.PI * t)); } lamp(182, 256, 1.5, now, 1); flower(150, 254, 10, PINK); flower(236, 254, 10, PINK); flower(256, 262, 8, ORA); flower(130, 264, 8, ORA); sit(68, 262, now, { gold: k });
    },
    // 草垫先搁在晃悠悠的石头堆上；挪到平地上，就稳了，也舒服了
    seat({ s, now }) {
      night(214); grass(); const k = ramp(s, 1.4, 4.6), w = (1 - k) * Math.sin(now * 3.4) * 0.16; at(94, 248, w, () => { path([[-34, 0], [-46, -26], [-36, -54], [-10, -68], [18, -64], [40, -44], [44, -18], [30, 0]]); g.closePath(); fill('#3a4568'); ink(PALE, 1, 1.6); path([[-10, -68], [-4, -40], [-20, -10]]); ink(PALE, 0.5, 1.1); path([[-4, -40], [22, -30], [40, -44]]); ink(PALE, 0.5, 1.1); }); const x = lerp(94, 240, k), y = lerp(170, 236, k) - Math.sin(Math.PI * k) * 26; ell(240, 246, 86, 13); fill('#26324f'); at(x, y, w, () => { mat(0, 0, 1.75); }); glow(x, y - 28, 60 + 50 * k, 50 + 34 * k, k > 0.5 ? GOLD : LAMP, 0.55); mind(x + w * -26, y - 28, 12, now, { gold: 0.45 * k });
    },
    // 绷着的绳子松开了；坐着的那点光化进整片天和水里
    endless({ s, now }) {
      const k = ramp(s, 1.4, 6); shore(196, now, 0.06 * (1 - k), { far: 0.8 * (1 - k) }); glow(200, 170, 70 + 520 * k, 56 + 300 * k, GOLD, 0.3 + 0.35 * k); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 77], a = u * TAU, d = (20 + v * 300) * k; light(200 + Math.cos(a) * d, 168 + Math.sin(a) * d * 0.62, 1.2 + w * 1.4, GOLD, 0.9 * k); } mat(200, 232, 1.5, 1 - 0.5 * k); mind(200, lerp(208, 168, k), lerp(11, 15, k), now, { gold: k, a: 1 - 0.55 * k }); const sag = ramp(s, 0.3, 2); dim(1 - ramp(s, 2, 4), () => { for (const e of [-1, 1]) { path(curve(200 + e * 14, 210, 200 + e * 80, 214 + sag * 50, 200 + e * 190, 196 + sag * 20)); ink(STRAW, 1, 3); } });
    },
    // 左边热浪，右边寒雪；到了他身边都绕不进来，他坐着不动
    pairs({ s, now }) {
      sky(0.4); hills(200, L, R, 0.6); ground(208, '#171f38'); const k = ramp(s, 0.2, 4), A = g.createLinearGradient(-60, 0, 170, 0); A.addColorStop(0, `rgba(226,104,60,${0.6 * k})`); A.addColorStop(1, 'rgba(226,104,60,0)'); g.fillStyle = A; g.fillRect(L, -300, 170 - L, 1000); const B = g.createLinearGradient(460, 0, 230, 0); B.addColorStop(0, `rgba(120,176,244,${0.55 * k})`); B.addColorStop(1, 'rgba(120,176,244,0)'); g.fillStyle = B; g.fillRect(230, -300, R - 230, 1000); fire(36, 250, 46, 40 + 60 * k, now); fire(-70, 250, 46, 90, now); for (let n = 0; n < 7; n++) { const pts = []; for (let x = -60; x <= lerp(20, 134, k); x += 6) pts.push([x, 60 + n * 20 + Math.sin(x * 0.06 - now * 3 + n) * 5]); path(pts); ink(ORA, 0.6 * k, 1.8); } for (let n = 0; n < 80; n++) { const [u, v] = RND[n + 60], x = 640 - mod(u * 400 + now * 60, 400) * lerp(0.6, 0.94, k), y = lerp(-20, 260, mod(v + now * 0.25, 1)); ell(x, y, 2.4, 2.4); fill(`rgba(236,244,255,${0.95 * k * ramp(x, 262, 300)})`); } tree(364, 212, 1.05, now, { bare: 1 }); glow(200, 206, 90, 80, GOLD, 0.3 + 0.35 * k); sit(200, 244, now, { k: 1.6, gold: 0.8 });
    },
    // 气出去，停在外面；气进来，停在里面；当下就停住；最后只剩又长又细的一缕
    breath({ s, now }) {
      shore(170, now, 0.03); bank(232); const X = 150, Z = 208, st = (a, b) => ramp(s, a, a + 0.3) * (1 - ramp(s, b, b + 0.4)); sit(X, 246, now, { k: 1.7, gold: 0.4 * ramp(s, 6, 8) }); const o = st(0.2, 2.2), i = st(2.6, 4.6), h = st(4.9, 6), f = ramp(s, 6.4, 8.4); if (o > 0.01) breath(X + 16, Z, 90 * ramp(s, 0.2, 1.4), now * 0.6, { w: 1.6, a: o }); if (i > 0.01) breath(X - 14, Z, 90 * (1 - 0.72 * ramp(s, 2.6, 4)), now * 0.6, { w: 1.6, a: i, dir: -1 }); if (h > 0.01) { for (const e of [-1, 1]) breath(X + e * 16, Z, 20, 0, { w: 1.4, a: h, dir: e }); } if (f > 0.01) { breath(X + 16, Z - 2, 620 * f, now * 0.5, { w: 0.5, a: f, c: '255,226,158' }); breath(X - 14, Z - 2, 560 * f, now * 0.5, { w: 0.5, a: f, dir: -1, c: '255,226,158' }); }
    },
    // 屋里和屋外的墙淡掉了，里里外外的气都停下，只剩那点光
    fourth({ s, now }) {
      const k = ramp(s, 1.4, 6); night(220); dim(1 - k, () => { gust(now * (1 - k * 0.6), 1, { y0: 30, y1: 206, m: 22 }); at(200, 246, 0, () => { g.beginPath(); g.rect(-86, -110, 172, 110); fill('#152040'); ink(PALE, 1, 2); path([[-112, -104], [-60, -164], [60, -164], [112, -104]]); g.closePath(); fill('#3c3626'); ink(STRAW, 1, 1.8); for (let n = -8; n <= 8; n++) seg(n * 7, -163, n * 12.6, -105, STRAW, 0.4, 0.9); }); breath(216, 206, 60, now, { w: 1.3 }); breath(184, 206, 60, now, { w: 1.3, dir: -1 }); }); glow(200, 200, 60 + 230 * k, 50 + 130 * k, GOLD, 0.3 + 0.4 * k); sit(200, 246, now, { k: 1.7, gold: 0.3 + 0.7 * k });
    },
    // 罩在灯上的草筐掀开了，灯光照满四周
    cover({ s, now }) {
      night(232); const k = ramp(s, 0.6, 6); glow(212, 190, 40 + 260 * k, 40 + 170 * k, ORA, 0.2 + 0.6 * k); lamp(190, 246, 3, now, 0.55 + 0.45 * k); const u = ramp(s, 0.8, 4.6), lift = -150 * u; dim(1 - ramp(s, 4, 6), () => at(208 + 60 * u, 252 + lift, 0.35 * u, () => { const O = () => { g.beginPath(); g.moveTo(-96, 0); g.bezierCurveTo(-94, -92, -56, -138, 0, -140); g.bezierCurveTo(56, -138, 94, -92, 96, 0); g.quadraticCurveTo(0, 16, -96, 0); g.closePath(); }; O(); fill('#4d3f28'); g.save(); O(); g.clip(); for (let m = 0; m < 10; m++) for (let x = -100 + (m % 2) * 9; x < 100; x += 18) { path(curve(x, -m * 14, x + 5, -m * 14 - 5, x + 13, -m * 14 + 2, 6)); ink(STRAW, 0.75, 2.4); seg(x + 15, -m * 14 - 6, x + 14, -m * 14 + 7, '140,112,66', 0.9, 2); } g.restore(); O(); ink(STRAW, 1, 2.4); })); sit(48, 262, now, { gold: k });
    },
    // 五根线伸向莲花、鼓声、花香、果子、布；一根根收回到他这里
    senses({ s, now }) {
      shore(170, now, 0.4 * (1 - ramp(s, 1, 7)) + 0.02); bank(222); const X = 200, Z = 226, T = [[60, 100, () => lotus(60, 104, 1.1)], [128, 48, () => bird(128, 40, 1.3, now * 6)], [212, 34, () => flower(212, 34, 17, PINK, 7)], [300, 56, () => mangoes(300, 62, 0.85)], [352, 116, () => bowl(352, 128, 48)]]; T.forEach(([x, y, f], n) => { const t = ramp(s, 1 + n * 1.05, 2.8 + n * 1.05); dim(1 - 0.6 * t, f); const ex = lerp(x, X, t), ey = lerp(y + 12, Z, t); path(curve(X, Z, (X + ex) / 2 + (n - 2) * 6, (Z + ey) / 2 - 8, ex, ey)); ink(LAMP, 0.9, 2); light(ex, ey, 4.4, LAMP, 1); }); const k = ramp(s, 5.4, 7.2); glow(X, Z, 60 + 50 * k, 50 + 36 * k, GOLD, 0.6 * k); mat(X, 250, 1.6); mind(X, Z, 11, now, { gold: k * 0.8 });
    },
    // 五点小光排成一队，他走到哪里就跟到哪里
    follow({ s, now }) {
      shore(140, now, 0.02); bank(196); reeds(202); tree(352, 206, 1.2, now); const k = ramp(s, 0.3, 6), at0 = (u) => [lerp(-60, 316, u), 238 - Math.sin(u * Math.PI * 1.5) * 26]; for (let n = 5; n >= 1; n--) { const [x, y] = at0(Math.max(0, 0.32 + 0.68 * k - n * 0.105)); light(x, y - Math.abs(Math.sin(now * 3 + n)) * 2, 5, LAMP, 1); glow(x, y, 24, 20, LAMP, 0.4); } const [x, y] = at0(0.32 + 0.68 * k); prints(Array.from({ length: Math.floor((0.32 + 0.68 * k) * 15) }, (_, n) => { const [a, b] = at0(n / 15); return [a, b + 16]; }), GOLD, 0.5, 0.8); glow(x, y, 70, 56, GOLD, 0.6); mind(x, y, 11, now, { gold: 1 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS.map((b) => ({ p: {}, ...b })), start: START, sets }, opt);
