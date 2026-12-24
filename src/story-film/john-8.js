// 《约翰福音》第 8 章故事版的画面：地上的字和一圈丢下来的石头、世界的光、两个见证、奴隶和儿子、亚伯拉罕、「还没有亚伯拉罕，我就是」。
// 光的说法照第 1、5 章：耶稣 金，众人 蓝白，文士与法利赛人和反对他的首领 淡紫，亚伯拉罕 橄榄黄（ABR，跟耶稣的金分开）。上帝没有样子，只有高处的大光；魔鬼只画红黑影。
// 被带来的女人只是一点暗暗的蓝光，后来亮起来；不画羞辱她的场面。地上的字只有指头划过的浅沟，不成任何一种文字。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, PHAR, RND, STONE, WOOD } from './john-1.js';
import { RUST, WEAK, signProps } from './john-5.js';

const ABR = '196,206,112', LEAF = '150,206,186';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('那是耶路撒冷东边的山', 'olives', 6.5),
  b('他就坐下教导他们', 'dawn', 7),
  b('叫她站在中间', 'brought', 7),
  b('这样的女人要用石头打死', 'asked', 7),
  b('用指头在地上写字，不理会他们', 'write', 8),
  b('谁就先拿石头打她', 'first', 7),
  b('他又弯下腰', 'again', 7.5),
  b('一个接一个地出去了', 'leave', 8),
  b('只剩下耶稣一个人', 'two', 7),
  b('从此不要再犯罪了', 'go', 7.5),
  b('我是世界的光', 'light', 8),
  b('因为我知道我从哪里来，往哪里去', 'fromto', 7.5),
  b('他们是照着肉体判断', 'judge', 7),
  b('两个人的见证才是真的', 'witness', 7.5),
  b('你的父在哪里', 'father', 7),
  b('在圣殿的奉献箱那里说的', 'treasury', 7),
  b('我去的地方，你们不能去', 'cliff', 7.5),
  b('难道他要自杀吗', 'guess', 6.5),
  b('你们是从下面来的', 'below', 7.5),
  b('你们要是不信我就是', 'sins', 7),
  b('你是谁', 'who', 7.5),
  b('你们把人子举起来以后', 'lifted', 8),
  b('有许多人信了他', 'believed', 6.5),
  b('真理会让你们自由', 'free', 7.5),
  b('我们是亚伯拉罕的后代', 'seed', 7.5),
  b('就是罪的奴隶', 'slave', 7),
  b('儿子才永远住在家里', 'son', 7.5),
  b('你们心里容不下我的话', 'noplace', 7),
  b('就会做亚伯拉罕做的事', 'works', 7.5),
  b('我们只有一位父', 'onefather', 6.5),
  b('你们就会爱我', 'love', 7),
  b('你们父的欲望', 'devil', 7.5),
  b('你们当中谁能指证我有罪', 'convict', 7),
  b('就听上帝的话', 'hear', 7),
  b('并且被鬼附着', 'insult', 7),
  b('有一位替我求', 'honor', 7),
  b('就永远不会见到死', 'nodeath', 8),
  b('难道你比我们的祖先亚伯拉罕还大吗', 'tombs', 7),
  b('他看见了，就高兴', 'myday', 7.5),
  b('你还不到五十岁', 'fifty', 7.5),
  b('还没有亚伯拉罕，我就是', 'before', 9),
  b('从圣殿里出去', 'stones', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const S = signProps(K), { box, colonnade, court, curve, day, fade, far, folk, ground, haze, high, husk, jerusalem, jesus, lamp, loaf, mob, olive, one, paving, prints, road, say, scroll, shade, shape, sheep, tufts, village } = S;
  /** 一块拳头大的石头 */
  const rock = (x, y, r, n = 0, lit = 0.5) => at(x, y, n * 1.3, () => { path([[-r, r * 0.2], [-r * 0.7, -r * 0.6], [r * 0.1, -r * 0.85], [r * 0.85, -r * 0.4], [r, r * 0.35], [r * 0.3, r * 0.8], [-r * 0.6, r * 0.7]]); g.closePath(); fill('#59607c'); ink(STONE, 0.5 + lit * 0.5, 1.3); path([[-r * 0.3, -r * 0.3], [r * 0.2, 0], [r * 0.1, r * 0.5]]); ink(STONE, 0.4, 0.9); });
  /** 围成一圈的十二个位置 */
  const RING = Array.from({ length: 12 }, (_, n) => { const t = (n / 12) * TAU + 0.26; return [200 + Math.cos(t) * 150, 206 + Math.sin(t) * 46, t]; });
  /** 院子的地，走近看：大块石板，铺着一层细土 */
  const dust = (y0 = 120) => { sky(0.6); g.fillStyle = '#1b2442'; g.fillRect(L, y0 - 92, R - L, 92); colonnade(L, R, y0 - 6, 84, 62); box(L, y0 - 6, R - L, 6, '#39425f', STONE, 0.7, 1); g.fillStyle = '#4a4250'; g.fillRect(L, y0, R - L, 600); seg(L, y0, R, y0, STONE, 0.6, 1.2); for (let n = 0; n < 5; n++) seg(L, y0 + 14 + n * n * 9, R, y0 + 14 + n * n * 9, '120,108,124', 0.5, 1.1); for (let n = -9; n < 14; n++) seg(200 + (n * 60 - 40) * 0.62, y0, 200 + (n * 60 - 40) * 1.9, y0 + 170, '120,108,124', 0.36, 1); for (let n = 0; n < 160; n++) { const [a, c] = RND[(n * 2 + 5) % 320]; ell(L + ((n * 0.618) % 1) * (R - L), y0 + 8 + a * 150, 1 + c * 1.2, 0.7); fill('rgba(214,196,180,0.45)'); } };
  /** 指头在土里划出的几行沟，画到 t；不成字 */
  const marks = (t, { x = 92, y = 170, w = 216, rows = 3, h = 30, a = 1 } = {}) => { let tip = [x, y]; for (let r = 0; r < rows; r++) { const u = cl(t * rows - r); if (u <= 0) break; const Z = w / 232, S0 = [[[-0.03, 0.4], [0.46, 0.98]], [[0.07, 0.72], [0.79, 0.9]], [[0.0, 0.22], [0.3, 0.86]]][r % 3], N = S0.length; for (let n = 0; n < N; n++) { const v = cl(u * N - n); if (v <= 0) break; const [p, q, e] = RND[(r * 23 + n * 7 + 200) % 320], [f0, f1] = S0[n], tilt = (p - 0.5) * 22 * Z, P = []; for (let i = 0; i <= v + 0.001; i += 0.02) { const j = f0 + (f1 - f0) * i; P.push([x + j * w + Math.sin(j * 26 + q * 6) * 5 * Z, y + r * h + tilt * (i - 0.5) + (Math.sin(j * 17 + q * 6) * 5 + Math.sin(j * 41 + e * 9) * 3.4 * (0.4 + 0.6 * Math.sin(j * 7 + p * 6))) * Z]); } if (P.length < 2) { tip = P[0]; continue; } for (const [c, lw, d] of [['24,18,30', 4.4, 0], ['226,206,186', 1.1, 2.2]]) { path(P.map(([i, j]) => [i, j + d * Z])); ink(c, a, lw * (0.4 + 0.6 * Z)); } tip = P[P.length - 1]; } } return tip; };
  /** 亚伯拉罕的帐棚 */
  const tent = (x, y, k, lit = 0.7) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 33, -22, e * 58, 4, WOOD, 0.9, 1); seg(e * 57.2, 0, e * 58.5, 5.5, WOOD, 1, 1.6); } shape([[-48, 0], [-39.8, -12.7, -29.8, -25.4], [-14.4, -26, 0, -31], [14.4, -26, 29.8, -25.4], [39.8, -12.7, 48, 0]]); g.closePath(); fill('#3a3038'); ink('206,176,146', 1, 1.4); for (const e of [-26, -12, 12, 26]) { shape([[e * 0.9, -25.4], [e * 1.05, -14, e * 1.25, 0]]); ink('206,176,146', 0.35, 0.9); } path([[-9, 0], [0, -24], [9, 0]]); g.closePath(); fill(`rgba(255,206,122,${lit})`); ink(GOLD, 0.8, 1); });
  /** 山脚凿出来的墓：不规则的方口，旁边滚开的石头 */
  const tomb = (x, y, k, now, up) => at(x, y, 0, () => { g.scale(k, k); path([[-58, 6], [-50, -14], [-38, -22], [-32, -38], [-10, -46], [6, -41], [24, -48], [38, -30], [50, -24], [60, 6]]); g.closePath(); fill('#39405c'); ink(STONE, 0.9, 1.4); for (const q of [[[-38, -22], [-26, -14], [-30, 4]], [[24, -48], [26, -30], [38, -14]], [[-10, -46], [-14, -36]]]) { path(q); ink(STONE, 0.4, 1); } at(28, 2, 0.2, () => { ell(0, -7, 11, 11.5); fill('#59607c'); ink(STONE, 0.95, 1.2); }); path([[-15, 6], [-17, -20], [-9, -27], [12, -26], [17, -18], [15, 6]]); g.closePath(); fill('#090d1a'); ink(STONE, 0.8, 1.3); husk(0, -8, up, now, 6); });
  /** 光上缠着的绳子，一道一道斜斜绕过去：a 还缠着几成 */
  const bond = (x, y, k, a) => { if (a <= 0.02) return; for (const e of [-0.42, 0.42]) { const h = Math.sqrt(1 - e * e) * 8.4 * k, y0 = y + e * 8 * k; shape([[x - h, y0 + 1.6 * k], [x, y0 + 3.4 * k, x + h, y0 - 1.6 * k]]); ink('94,62,40', a, 2.8 * k); ink('206,160,108', a, 1.6 * k); } };

  return {
    olives({ s, now }) {
      sky(1); K.moon(76, 66, 1, 0); jerusalem(64, 176, 0.5, now, { lit: 0.6 }); shape([[L, 178], [120, 176, 170, 206], [220, 214, 260, 170], [320, 96, 420, 84], [560, 78, R, 120], [R, 700], [L, 700]]); g.closePath(); fill('#1c2a40'); ink(LEAF, 0.7, 1.3); for (const [x, y, k] of [[268, 186, 0.8], [312, 146, 0.8], [356, 118, 0.7], [300, 226, 1.1], [376, 180, 1], [440, 130, 0.9], [510, 190, 1.1], [620, 150, 1]]) olive(x, y, k, now); const Q = curve([96, 186], [170, 236], [240, 230], [338, 176]), t = ramp(s, 0, 5.8), [x, y] = Q(t); prints(Q, t, GOLD, 0.9, 0.05, 0); haze(x, y - 4, 60, 40, 1); jesus(x, y - 6, now, 8, 1, 2);
    },
    dawn({ s, now }) {
      const k = ramp(s, 0.2, 5); court(now, { door: 0.3, glow: 0.6, d: 0.3 + 0.5 * k }); haze(200, 60, 420, 110, 0.6 * k); haze(200, 222, 170, 70, 1); jesus(200, lerp(206, 222, ramp(s, 0.4, 2)), now, 10, 1, 3); for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 10], t = Math.PI * (-0.1 + a * 1.2), r = 0.5 + c * 0.8, x1 = 200 + Math.cos(t) * 150 * r, y1 = 220 + Math.sin(t) * 42 * r, q = ramp(s, 0.4 + d * 2.4, 2.8 + d * 2.4); if (y1 < 200 || Math.hypot(x1 - 200, (y1 - 222) * 1.4) < 32) continue; folk(lerp(x1 + (n % 2 ? 200 : -200), x1, q), lerp(262, y1, q), q > 0.02 ? 1 : 0, 4.4); }
    },
    brought({ s, now }) {
      // 他们拥着一点暗暗的光进来，留在中间，自己围成一圈
      court(now, { door: 0, glow: 0.4 }); const k = ramp(s, 0, 3.4), w = ramp(s, 3, 5.6); jesus(86, 226, now, 10, 1, 3); haze(86, 226, 110, 60, 0.9); const x = lerp(430, 230, k); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.4, r = lerp(24, 84, w); one(x + Math.cos(t) * r, 222 + Math.sin(t) * r * 0.42, PHAR, 5.8, 1, now + n); } folk(x, 222, 1, 5.8, WEAK); ring(x, 222, 11, WEAK, 0.5 * w, 1); for (let n = 0; n < 16; n++) folk(-30 + n * 14 + (n > 7 ? 110 : 0), 196 + (n % 3) * 5, 0.8, 4);
    },
    asked({ s, now }) {
      // 律法书摊开着，一圈人脚边都放好了石头，都朝他问
      court(now, { door: 0, glow: 0.3 }); g.fillStyle = 'rgba(8,11,26,0.45)'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.4, 4.6); scroll(200, 128, 150, 44, ramp(s, 0, 3), 1, 4); folk(232, 214, 1, 5.8, WEAK); RING.forEach(([x, y, t], n) => { one(x, y, PHAR, 6, 1, now + n); const q = ramp(k, n * 0.05, 0.4 + n * 0.05); if (q > 0) rock(x + (x < 200 ? 15 : -15), y + 9 - (1 - q) * 16, 6.4 * q, n, 0.8); }); haze(158, 214, 90, 50, 1); jesus(158, 214, now, 9.6, 1, 3); for (const n of [4, 5, 7]) { const [x, y] = RING[n]; say(x, y, Math.atan2(214 - y, 158 - x), now + n, PHAR, k, 26, 11, 0.45); }
    },
    write({ s, now }) {
      // 走近看：他的光弯到地上，土里一行一行划出浅浅的沟
      dust(104); const t = cl(s / 7.2), lay = { x: 84, y: 156, w: 232, rows: 3, h: 34 }; haze(200, 190, 230, 100, 0.9); const [x, y] = marks(t, lay); jesus(x + 5, y - 13, now, 9, 1, 2); haze(x, y, 50, 30, 1); for (let n = 0; n < 6; n++) { const q = (now * 0.9 + n / 6) % 1; ell(x + (n - 2.5) * 5 * q, y - 5 * Math.sin(Math.PI * q), 1.2, 1); fill(`rgba(226,206,186,${1 - q})`); } for (let n = 0; n < 9; n++) { one(-60 + n * 64, 112 + (n % 2) * 6, PHAR, 8, 1, now + n); rock(-38 + n * 64, 126, 8, n, 0.4); }
    },
    first({ s, now }) {
      // 他直起身来说了这句话；石头举起来，又停住了
      court(now, { door: 0, glow: 0.3 }); g.fillStyle = 'rgba(8,11,26,0.45)'; g.fillRect(L, -400, R - L, 1100); const k = ramp(s, 0.3, 2.4), w = ramp(s, 3.6, 6.4); marks(0.7, { x: 126, y: 240, w: 80, rows: 1 }); haze(158, 206, 110 + 120 * w, 60 + 40 * w, 1.1); jesus(158, lerp(230, 200, k), now, 11, 1, 3); for (const d of [0, Math.PI, -Math.PI / 2, Math.PI / 2]) say(158, 200, d, now, GOLD, ramp(s, 2.2, 3.4), 46, 18, 0.45); folk(232, 214, 1, 5.8, WEAK); RING.forEach(([x, y], n) => { one(x, y, PHAR, 6, lerp(1, 0.7, w), now + n); rock(x + (x < 200 ? 13 : -13), y - 4 - 13 * ramp(s, 0.4, 2) * (1 - w) + 12 * w, 6.4, n, 0.8); });
    },
    again({ s, now }) {
      // 他又写；围着的光往后退，手里的石头一块块落在土上
      dust(104); const t = cl(s / 7); haze(200, 196, 230, 90, 0.9); marks(1, { x: 84, y: 146, w: 232, rows: 2, h: 28, a: 0.55 }); const [x, y] = marks(t, { x: 100, y: 206, w: 204, rows: 2, h: 32 }); jesus(x + 5, y - 13, now, 9, 1, 2); for (let n = 0; n < 9; n++) { const X = -60 + n * 64, q = ramp(s, 0.6 + ((n * 4) % 9) * 0.55, 1.5 + ((n * 4) % 9) * 0.55), a = ramp(q, 0.5, 1); one(X, 112 + (n % 2) * 6 - a * 14, PHAR, 8, 1 - a * 0.55, now + n); rock(X + 20, lerp(104, 134, q * q), 8, n, 0.5 + 0.5 * q); if (q > 0.9) for (const e of [-1, 1]) seg(X + 20 + e * 11, 140, X + 20 + e * 17, 137, '226,206,186', 0.7, 1.2); }
    },
    leave({ s, now }) {
      // 地上留着一圈石头；脚印一串一串，往不同的方向走开
      dust(96); marks(1, { x: 138, y: 196, w: 90, rows: 2, h: 18 }); RING.forEach(([x, y, t], n) => { const o = (n * 5) % 12, q = ramp(s, 0.2 + o * 0.42, 2.8 + o * 0.42), ex = 200 + Math.cos(t) * 480, ey = y < 206 ? 104 : 206 + Math.sin(t) * 130, P = (u) => [lerp(x, ex, u) + Math.sin(u * 5 + n) * 8, lerp(y, ey, u)]; rock(x - Math.cos(t) * 17, y - Math.sin(t) * 7 + 5, 8, n, 0.9); prints(P, q, PHAR, 0.95, 0.045, 0); const [a, c] = P(q); if (q < 0.98) one(a, c - 5, PHAR, lerp(6.4, 5, q), 1 - ramp(q, 0.6, 1), now + n); }); haze(170, 192, 100, 56, 1); jesus(168, 184, now, 9.6, 1, 3); folk(242, 206, 1, 6, WEAK);
    },
    two({ s, now }) {
      // 院子空了，只剩两盏光
      const k = ramp(s, 0.6, 5); court(now, { door: 0, glow: 0.3 }); g.fillStyle = 'rgba(8,11,26,0.5)'; g.fillRect(L, -400, R - L, 1100); RING.forEach(([x, y, t], n) => { rock(x, y + 4, 7, n, 0.6); prints((u) => [x + Math.cos(t) * (16 + u * 200), Math.max(188, y + Math.sin(t) * (8 + u * 60))], 1, PHAR, 0.6 * (1 - 0.5 * k), 0.12); }); marks(1, { x: 122, y: 240, w: 84, rows: 1 }); haze(200, 212, 130 + 60 * k, 60 + 20 * k, 1.1); jesus(160, lerp(226, 208, ramp(s, 0.4, 2)), now, 10.4, 1, 3); folk(236, 210, 1, 6.4, k > 0.7 ? LAMP : WEAK); haze(236, 210, 50 * k, 34 * k, 0.9 * k, '150,190,255'); say(160, 208, 0, now, GOLD, ramp(s, 2.4, 3.4) * (1 - ramp(s, 5.6, 6.6)), 30, 17, 0.4);
    },
    go({ s, now }) {
      // 她亮了起来，跟前的石头中间有一条路通出去；身后那盏光还照着
      const k = ramp(s, 0.4, 2.8), w = ramp(s, 2.6, 7); court(now, { door: 0, glow: 0.4, d: 0.5 + 0.3 * w }); RING.forEach(([x, y], n) => { if (n !== 0 && n !== 11) rock(x, y + 4, 7, n, 0.4); }); haze(300, 222, 260 * w + 40, 60, 0.8 * w); const Q = curve([236, 214], [290, 232], [320, 224], [368, 226]), [x, y] = Q(w); prints(Q, w, LAMP, 1, 0.07, 0); haze(160, 210, 140, 70, 1.1); jesus(160, 210, now, 10.4, 1, 3); haze(x, y - 4, 60 * k + 20, 40 * k + 14, k, '190,214,255'); one(x, y - 5, k > 0.3 ? LAMP : WEAK, lerp(6, 8, k), 1, now); marks(1, { x: 122, y: 242, w: 84, rows: 1, a: 0.5 });
    },
    light({ s, now }) {
      // 黑夜里他一路走，跟着的人都亮着；没跟上的那边还是黑的
      const k = ramp(s, 0, 7.4); sky(1); hills(120, L, R, 0.7); g.fillStyle = '#0d1428'; g.fillRect(L, 124, R - L, 500); seg(L, 124, R, 124, STONE, 0.3, 1); const Q = curve([20, 262], [130, 236], [130, 176], [300, 172]); road(Q, 34, 14, 0.9); const [x, y] = Q(lerp(0.3, 0.94, k)); haze(x, y, 250, 150, 1.4); haze(x, y, 110, 80, 1); for (const [vx, vy, vk] of [[64, 156, 0.4], [168, 146, 0.36], [330, 142, 0.42]]) village(vx, vy, vk, ramp(1 - Math.abs(vx - x) / 170, 0, 0.5), now, vx); village(540, 150, 0.5, 0.03, now, 1); village(-180, 154, 0.5, 0.03, now, 2); for (let n = 0; n < 12; n++) { const t = lerp(0.3, 0.94, k) - 0.05 - n * 0.045; if (t < 0) continue; const [a, c] = Q(t); haze(a, c - 4, 40, 26, 1); light(a + (n % 2 ? 7 : -7), c - 5, 5, '255,232,186', 1); } jesus(x, y - 8, now, 11.4, 1, 3); for (let n = 0; n < 9; n++) folk(286 + (n % 5) * 24, 226 + Math.floor(n / 5) * 18 + (n % 2) * 5, 0.4, 4.4, WEAK);
    },
    fromto({ s, now }) {
      // 他的路从高处来，又回高处去；一旁的人只看见中间这一小段
      const k = ramp(s, 0.2, 6.4); sky(0.7); high(now, 0.9, -8, 120); hills(170, L, R, 0.7); ground(176, '#1a2543'); const Q = (u) => [lerp(96, 304, u), 214 - 200 * (Math.abs(u - 0.5) * 2) ** 1.7]; for (let n = 0; n <= 40; n++) { const u = n / 40; if (u <= k) { const [x, y] = Q(u); ell(x, y, 2.6, 2.2); fill(`rgba(${GOLD},0.9)`); } } const [x, y] = Q(k); haze(200, 214, 110, 60, 0.7); haze(x, y, 60, 50, 1); jesus(x, y, now, 9.6, 1, 3); for (let n = 0; n < 9; n++) { const X = 60 + n * 35; one(X, 246 + (n % 2) * 9, PHAR, 5.4, 1, now + n); } g.setLineDash([5, 5]); g.beginPath(); g.ellipse(200, 224, 150, 48, 0, 0, TAU); ink(PHAR, 0.6, 1.2); g.setLineDash([]);
    },
    judge({ s, now }) {
      // 他们只看得见一点光站在那里；看不见他身边还有高处的大光
      const k = ramp(s, 1.6, 6); court(now, { door: 0, glow: 0.3 }); high(now, k, 10, 170); for (let n = 0; n < 24; n++) { const q = (now * 0.18 + n / 24) % 1; ell(200 + (n % 5 - 2) * 7 + Math.sin(q * 7 + n) * 5, lerp(20, 206, q), 2, 3); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } haze(200, 214, 90 + 110 * k, 50 + 40 * k, 1.1); jesus(200, 214, now, 10, 1, 3); for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const x = 200 + e * (98 + (n % 3) * 32), y = 212 + Math.floor(n / 3) * 26; one(x, y, PHAR, 5.8, 1, now + n); if (n % 3 === 0) { g.setLineDash([3, 5]); seg(x - e * 10, y, 200 + e * 24, 214, PHAR, 0.7 * (1 - k), 1.2); g.setLineDash([]); } }
    },
    witness({ s, now }) {
      // 律法书上写着要两个见证：一道光从他那里来，一道光从高处来，落在同一处
      const k = ramp(s, 1.4, 3.6), w = ramp(s, 3.4, 5.8); court(now, { door: 0, glow: 0.2 }); g.fillStyle = 'rgba(8,11,26,0.6)'; g.fillRect(L, -400, R - L, 1100); high(now, 0.3 + 0.7 * w, 0, 140); scroll(236, 214, 170, 52, ramp(s, 0, 2.4), 1, 5); haze(236, 214, 150 * k, 60 * k, 0.8 * k); haze(236, 214, 170 * w, 80 * w, w); jesus(76, 214, now, 11, 1, 3); for (let n = 0; n < 16; n++) { const q = (now * 0.3 + n / 16) % 1; ell(lerp(92, 170, q), 214 + Math.sin(q * 7 + n * 2) * 9, 2.2, 1.8); fill(`rgba(${GOLD},${k * Math.sin(Math.PI * q)})`); ell(lerp(204, 236, q) + Math.sin(q * 7 + n * 2) * 10, lerp(16, 188, q), 2, 3); fill(`rgba(${HOLY},${w * Math.sin(Math.PI * q)})`); } mob([[352, 200], [374, 216], [350, 236], [390, 240]], now);
    },
    father({ s, now }) {
      // 他们提着灯在地上到处找，没有一个往上看
      sky(0.7); high(now, 1, -4, 140); g.save(); g.translate(0, 26); clouds(0.8, 40); g.restore(); hills(150, L, R, 0.7); paving(156, '#22284a'); haze(200, 196, 120, 60, 1); jesus(200, 194, now, 10, 1, 3); for (let n = 0; n < 8; n++) { const a = n / 8 * TAU, x = 200 + Math.cos(a + s * 0.35 * (n % 2 ? 1 : -1)) * (120 + (n % 3) * 26), y = 226 + Math.sin(a + s * 0.35 * (n % 2 ? 1 : -1)) * 34; if (y < 186) continue; haze(x + 11, y + 4, 50, 26, 0.9); one(x, y, PHAR, 5.6, 1, now + n); lamp(x + 13, y + 10, now, 1, 0.7); }
    },
    treasury({ s, now }) {
      // 奉献箱：墙边一排，口子像喇叭；人把钱投进去，他在旁边讲
      const k = ramp(s, 0.2, 5); g.fillStyle = '#1d2747'; g.fillRect(L, -400, R - L, 600); for (let r = 0; r < 14; r++) { const y = 176 - r * 18; seg(L, y, R, y, STONE, 0.14, 0.8); for (let n = 0; n < 26; n++) seg(L + n * 50 + (r % 2) * 25, y, L + n * 50 + (r % 2) * 25, y - 18, STONE, 0.12, 0.8); } colonnade(L, R, 176, 120, 74); paving(180, '#2a2c48'); for (let n = -6; n < 12; n++) { const x = 60 + n * 56; box(x - 15, 190, 30, 24, '#6a4e34', WOOD, 1, 1.4); seg(x - 15, 202, x + 15, 202, WOOD, 0.5, 1); shape([[x - 4, 190], [x - 4, 176, x - 13, 166], [x + 13, 166], [x + 4, 176, x + 4, 190]]); g.closePath(); fill('#a8823e'); ink('255,232,170', 1, 1.2); ell(x, 166, 13, 3.6); fill('#3a2a18'); ink('255,232,170', 1, 1.1); } for (let n = 0; n < 7; n++) { const x = 32 + n * 56, q = (s * 0.42 + n * 0.29) % 1; folk(x, 194, 1, 5); if (n !== 3) { ell(lerp(x + 4, x + 28, q), lerp(186, 165, q) - Math.sin(Math.PI * q) * 15, 3, 2.4); fill('#c8ccd8'); } } haze(200, 236, 90 + 130 * k, 40 + 20 * k, 1.1); jesus(200, 236, now, 10.4, 1, 3); say(200, 236, 0, now, GOLD, 1, 50 * k + 10, 18, 0.45); say(200, 236, Math.PI, now, GOLD, 1, 50 * k + 10, 18, 0.45); for (let n = 0; n < 4; n++) one(n < 2 ? 34 + n * 22 : 330 + (n - 2) * 22, 246 + (n % 2) * 8, RUST, 5.4, 0.8, now + n);
    },
    cliff({ s, now }) {
      // 路到崖边断了；他在那边走远了，这边的人过不去
      const k = ramp(s, 0.2, 6.4); sky(0.9); high(now, 0.4 + 0.5 * k, 20, 90, 330); haze(330, 60, 200, 110, 0.9 * k); shape([[L, 196], [100, 200, 158, 194], [168, 220, 160, 260], [156, 300, 170, 330], [L, 330]]); g.closePath(); fill('#262a4a'); ink(STONE, 0.9, 1.5); shape([[236, 330], [250, 260, 238, 210], [240, 176, 270, 170], [360, 150, R, 130], [R, 330]]); g.closePath(); fill('#262a4a'); ink(STONE, 0.9, 1.5); const Q = curve([252, 184], [300, 160], [320, 166], [372, 140]), [x, y] = Q(k); prints(Q, k, GOLD, 0.95, 0.08, 0); haze(x, y - 8, 70, 50, 1); jesus(x, y - 9, now, lerp(9.6, 7.4, k), 1, 3); for (let n = 0; n < 10; n++) { const q = ramp(s, 0.8 + n * 0.12, 4 + n * 0.12), X = lerp(-120 + n * 16, 148 - (n % 5) * 25, q); one(X, 212 + Math.floor(n / 5) * 24 + (n % 2) * 6, n % 3 ? PHAR : LAMP, 5.6, 1, now + n); }
    },
    guess({ s, now }) {
      // 他们凑在一起瞎猜，想成是灯灭了；他还亮着，站在后面
      const k = ramp(s, 1, 4.6); court(now, { door: 0, glow: 0.3 }); haze(318, 206, 120, 64, 1.1); jesus(318, 208, now, 10.4, 1, 3); [[74, 210], [104, 236], [146, 244], [186, 232], [204, 206], [60, 238]].forEach(([x, y], n) => { one(x, y, PHAR, 6, 1, now + n); if (n % 2 === 0) say(x, y, Math.atan2(214 - y, 134 - x), now + n, PHAR, 1, 20, 10, 0.5); }); lamp(134, 212, now, 1 - k, 1.5); ell(134, 214, 13, 5); fill('#6b4a34'); ink('220,170,120', 0.9, 1.2); for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; shape([[144, 208 - q * 20], [150, 200 - q * 20, 144, 194 - q * 20]]); ink('190,196,214', k * (1 - q) * 0.9, 1.4); }
    },
    below({ s, now }) {
      // 上面是大光，下面是地上的城；他从上面来，站到他们中间
      const k = ramp(s, 0.2, 5.4); sky(0.5); high(now, 1, 0, 170); haze(200, 0, 420, 120, 0.8); g.save(); g.translate(0, 40); clouds(1, 40); g.restore(); hills(160, L, R, 0.9); g.fillStyle = '#10162e'; g.fillRect(L, 166, R - L, 500); seg(L, 166, R, 166, STONE, 0.6, 1.2); for (const [x, y, z] of [[44, 196, 0.5], [356, 198, 0.5], [-120, 196, 0.5], [540, 196, 0.5], [680, 200, 0.5]]) village(x, y, z, 0.4, now, x); const y = lerp(16, 222, k); for (let n = 0; n < 24; n++) { const u = n / 24; if (u < k) { ell(200 + Math.sin(u * 8) * 5, lerp(14, y - 12, u / k), 2.2, 3); fill(`rgba(${GOLD},${0.3 + 0.6 * u})`); } } haze(200, y, 100, 70, 1); jesus(200, y, now, 10, 1, 3); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1; one(200 + e * (56 + (n >> 1) * 22), 232 + (n % 3) * 11, PHAR, 5.4, 1, now + n); }
    },
    sins({ s, now }) {
      // 背过身去的，一个个走进黑里，光灭了；转向他的留在亮处
      const k = ramp(s, 0.4, 6.4); sky(0.9); hills(140, L, R, 0.6); ground(146, '#1a2543'); const G = g.createLinearGradient(210, 0, 400, 0); G.addColorStop(0, 'rgba(3,4,10,0)'); G.addColorStop(1, 'rgba(3,4,10,0.94)'); g.fillStyle = G; g.fillRect(L, 100, R - L, 600); haze(96, 206, 150, 90, 1.2); jesus(96, 204, now, 11, 1, 3); for (let n = 0; n < 5; n++) { const t = n / 5 * TAU + 0.5, x = 96 + Math.cos(t) * 62, y = 214 + Math.sin(t) * 32; light(x, y, 5.2, '255,232,186', 1); } for (let n = 0; n < 10; n++) { const q = ramp(k, n * 0.04, 0.62 + n * 0.04), x = lerp(166 + (n % 3) * 12, 262 + (n % 5) * 27, q), y = 194 + (n % 4) * 18; prints((u) => [lerp(170, x, u), y + 7], q, WEAK, 0.7, 0.14); husk(x, y, 1 - ramp(q, 0.55, 1), now, 5.2); }
    },
    who({ s, now }) {
      // 他从高处听见的，传到世界各处的村子
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.6, 7); sky(0.8); high(now, 0.9, -6, 120); hills(150, L, R, 0.8); ground(156, '#151d38'); for (let n = 0; n < 22; n++) { const q = (now * 0.24 + n / 22) % 1; ell(200 + Math.sin(q * 8 + n) * 8, lerp(10, 176, q), 2.2, 3); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } [[44, 188, 0.36], [112, 246, 0.44], [296, 248, 0.44], [360, 188, 0.36], [-100, 220, 0.46], [510, 220, 0.46], [650, 200, 0.46], [-250, 200, 0.46]].forEach(([x, y, z], n) => { const D = Math.abs(x - 200) / 500, q = ramp(w, D * 0.5, D * 0.5 + 0.5); for (let m = 0; m < 5; m++) { const u = (now * 0.22 + m / 5 + n * 0.13) % 1; ell(lerp(200, x, u), lerp(190, y - 12, u) - Math.sin(Math.PI * u) * 16, 2, 2); fill(`rgba(${GOLD},${w * Math.sin(Math.PI * u)})`); } haze(x, y - 10, 80 * q, 40 * q, q); village(x, y, z, 0.05 + 0.95 * q, now, n); }); haze(200, 190, 110, 60, 1); jesus(200, 190, now, 10.4, 1, 3); mob([[160, 214], [182, 222], [218, 222], [240, 214]], now, PHAR, 5.4);
    },
    lifted({ s, now }) {
      // 光被举到高处；底下的人抬头，这才看清
      const k = ramp(s, 0.4, 4.4), w = ramp(s, 3.6, 7.2), y = lerp(196, 78, k); sky(lerp(0.7, 0.9, k)); shape([[L, 214], [100, 210, 150, 188], [200, 168, 250, 188], [300, 210, R, 214], [R, 700], [L, 700]]); g.closePath(); fill('#262a44'); ink(STONE, 0.9, 1.5); ground(224, '#1a2140'); haze(200, y, 180 + 200 * w, 120 + 90 * w, 1.3); for (let n = 0; n < 14; n++) { const u = n / 14; if (u < k) { ell(200 + Math.sin(u * 9) * 4, lerp(180, y + 14, u / k), 1.8, 2.6); fill(`rgba(${GOLD},${0.2 + 0.4 * u})`); } } jesus(200, y, now, lerp(10, 13, k), 1, 3); for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (22 + (n >> 1) * 17), Y = 228 + (n % 3) * 12, q = ramp(w, (n % 7) * 0.08, 0.5 + (n % 7) * 0.08); one(x, Y, q > 0.6 ? '255,232,186' : n % 3 ? PHAR : LAMP, 5, 1, now + n); haze(x, Y, 24 * q, 16 * q, q); }
    },
    believed({ s, now }) {
      court(now, { door: 0.4, glow: 0.8 }); haze(200, 210, 120, 60, 1); jesus(200, 210, now, 10.4, 1, 3); for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 33], x0 = -40 + a * 480, y0 = 200 + c * 62, go = d < 0.6, t = (n / 40) * TAU * 3.1, x1 = 200 + Math.cos(t) * (48 + c * 44), y1 = 224 + Math.sin(t) * (18 + c * 16), q = go ? ramp(s, 0.4 + a * 2, 3.6 + a * 2) : 0, x = lerp(x0, x1, q), y = lerp(y0, y1, q); if (Math.hypot(x - 200, (y - 210) * 1.3) < 26) continue; folk(x, y, go ? 1 - q : 0.6, 4.6, go ? LAMP : PHAR); if (q > 0) { haze(x, y, 26 * q, 18 * q, q); light(x, y, 4.8, '255,226,160', q); } }
    },
    free({ s, now }) {
      // 光照到的地方，捆着的绳子松开，掉在地上
      const k = ramp(s, 0.4, 6.6); sky(0.8); hills(146, L, R, 0.7); ground(152, '#1a2543'); haze(60, 196, 90 + 330 * k, 60 + 70 * k, 1.3); jesus(60, 196, now, 11, 1, 3); for (let n = 0; n < 8; n++) { const x = 130 + (n % 4) * 66, y = 190 + Math.floor(n / 4) * 46 + (n % 2) * 8, q = ramp(s, 0.8 + (n % 4) * 0.9, 2.6 + (n % 4) * 0.9), up = y - 14 * ramp(q, 0.6, 1); haze(x, up, 40 * q, 28 * q, q); one(x, up, q > 0.6 ? LAMP : WEAK, 7.4, 1, now + n); bond(x, up, 0.95, 1 - ramp(q, 0.4, 0.6)); if (q > 0.5) { shape([[x - 16, y + 13], [x - 8, y + 7, x - 1, y + 13], [x + 6, y + 18, x + 9, y + 11], [x + 13, y + 7, x + 18, y + 13]]); ink('168,124,82', ramp(q, 0.5, 0.7), 2.6); } }
    },
    seed({ s, now }) {
      // 从亚伯拉罕的帐棚起，一代接一代，一直传到他们
      const k = ramp(s, 0.2, 6.6); sky(0.9); hills(118, L, R, 0.7); ground(124, '#1f2440'); tent(66, 146, 0.8, 0.8); haze(100, 142, 60, 40, 1, ABR); one(104, 140, ABR, 8, 1, now); const Q = curve([116, 146], [420, 150], [-20, 216], [250, 246]); for (let n = 0; n < 44; n++) { const u = n / 44; if (u > k) break; const [x, y] = Q(u); folk(x, y, 1, lerp(2.6, 5, u), u < 0.12 ? ABR : u < 0.3 ? '214,224,190' : LAMP); } for (let n = 0; n < 5; n++) { const q = ramp(k, 0.86, 1); one(270 + (n % 3) * 24, 236 + Math.floor(n / 3) * 20 + (n % 2) * 4, PHAR, 6, q, now + n); } jesus(366, 206, now, 9, 1, 3);
    },
    slave({ s, now }) {
      // 一点光被绳子拴在一大块黑石头上，走不开
      const k = Math.sin(Math.min(s, 6.6) * 1.35), w = ramp(s, 0, 6.4); sky(0.9); hills(140, L, R, 0.6); ground(146, '#1a2140'); path([[66, 244], [72, 212], [90, 196], [94, 172], [124, 156], [152, 164], [166, 184], [184, 200], [188, 230], [178, 248], [120, 252]]); g.closePath(); fill('#0b0d18'); ink(RUST, 0.85, 1.8); haze(130, 206, 120, 80, 0.8, '150,40,40'); const x = lerp(230, 316, 0.5 + 0.5 * k) * (1 - w * 0.12), y = 224; for (let n = 0; n < 9; n++) seg(190 + n * 17, 240 + (n % 2) * 6, 200 + n * 17, 238 + (n % 2) * 6, WEAK, 0.7 * w, 1.6); shape([[172, 214], [(172 + x) / 2, 214 + 22 * (1 - (x - 230) / 90), x - 11, y + 20]]); ink('168,124,82', 1, 3.4); ink('226,186,134', 0.7, 1); one(x, y, WEAK, 9, 1, now); ell(x + 4, y + 20, 15, 4); ink('168,124,82', 1, 3); ell(x + 7, y + 21, 10, 2.6); ink('226,186,134', 0.9, 1.6); jesus(366, 178, now, 8, 1, 2);
    },
    son({ s, now }) {
      // 夜里，做奴隶的从门口走出去了；儿子一直在屋里，门为他留着灯
      const k = ramp(s, 0.6, 6); sky(1); hills(130, L, R, 0.7); ground(196, '#1a2140'); box(40, 74, 190, 128, '#232c4c', STONE, 1, 1.6); box(30, 64, 210, 12, '#7a5638', WOOD, 1, 1.4); box(50, 86, 128, 106, '#4a3a34', null, 0); haze(112, 150, 90, 60, 1.2); S.mat(112, 190, 62); lamp(74, 128, now, 1, 1); box(64, 130, 24, 5, '#7a5638', WOOD, 1, 1); jar(160, 190, 28, 1); box(192, 128, 26, 74, '#c99a52', WOOD, 1, 1.4); jesus(112, 168, now, 10, 1, 3); const Q = curve([204, 188], [240, 220], [290, 200], [384, 212]), [x, y] = Q(k); prints(Q, k, WEAK, 0.9, 0.06, 0); one(x, y - 5, WEAK, lerp(7, 5, k), lerp(1, 0.6, k), now);
    },
    noplace({ s, now }) {
      // 话像光粒一样来到门口，门都关得紧紧的，进不去，落在门外
      const k = ramp(s, 0.6, 6.4); S.doors(now, [0, 0, 0]); haze(200, 252, 200, 50, 1.1); jesus(200, 246, now, 10.4, 1, 3); for (const e of [-1, 0, 1]) for (let n = 0; n < 9; n++) { const q = (s * 0.36 + n / 9) % 1, X = [86, 200, 314][e + 1] + (n % 3 - 1) * 11, u = cl(q * 1.7), x = lerp(200, X, u), y = lerp(236, 178 + (n % 4) * 7, u) + (q > 0.6 ? (q - 0.6) * 70 : 0); ell(x, y, 2.4, 2.4); fill(`rgba(${HOLY},${q < 0.6 ? Math.min(1, q * 5) : (1 - q) * 2.4})`); } for (const X of [86, 200, 314]) for (const e of [-1, 1]) one(X + e * 30, 204, PHAR, 6, 1, now + X + e); for (let n = 0; n < 60 * k; n++) { const [a, c] = RND[n + 40]; ell([86, 200, 314][n % 3] + (a - 0.5) * 52, 216 + c * 6, 1.8, 1.3); fill('#d8c79a'); }
    },
    works({ s, now }) {
      // 亚伯拉罕做的事：天热的时候，跑出帐棚去迎接三个陌生人，摆出饼来
      const k = ramp(s, 0.4, 3.4), w = ramp(s, 3, 6.2); day(0.8); S.wild(136, '#3a3248'); g.fillStyle = '#3a3248'; g.fillRect(L, 136, R - L, 500); seg(L, 136, R, 136, STONE, 0.6, 1.1); S.sun(330, 62, 12, now); olive(150, 214, 2, now); tent(62, 214, 1.4, 0.9); haze(210, 220, 150 * w, 60 * w, w); for (let n = 0; n < 3; n++) one(lerp(380, 252, ramp(s, 1.2, 4.4)) + n * 24, 208 + (n % 2) * 14, LAMP, 6.8, 1, now + n); const x = k < 1 ? lerp(66, 226, k) : lerp(226, 204, w); prints((q) => [lerp(70, 222, q), 226], k, ABR, 1, 0.08); one(x, 214, ABR, 8.6, 1, now); fade(w, () => { S.mat(236, 252, 84); for (const [i, j] of [[210, 246], [230, 249], [250, 246]]) loaf(i, j, 13); S.bowl(274, 250, 0.7, 1, '236,232,220'); }); if (w > 0.4) sheep(346, 180, 0.6, 0);
    },
    onefather({ s, now }) {
      // 他们都往高处指：我们只有一位父
      const k = ramp(s, 0.4, 4.4); court(now, { door: 0, glow: 0.4 }); high(now, 0.4 + 0.5 * k, 0, 130); for (let n = 0; n < 9; n++) { const x = 48 + n * 26, y = 226 + (n % 3) * 13; one(x, y, PHAR, 6, 1, now + n); if (n % 2 === 0) { const u = 0.72; g.setLineDash([3, 6]); seg(x, y - 12, lerp(x, 200, u * k), lerp(y - 12, 30, u * k), PHAR, 0.8, 1.4); g.setLineDash([]); } } haze(338, 220, 90, 56, 1); jesus(338, 218, now, 10.4, 1, 3);
    },
    love({ s, now }) {
      // 他从高处的光里出来，到了这里；他们却离他远远的，背着他
      const k = ramp(s, 0, 3.8), w = ramp(s, 3.4, 6.4); sky(0.7); high(now, 0.9, -4, 130); hills(166, L, R, 0.7); ground(172, '#1a2543'); const Q = curve([200, 14], [250, 70], [150, 140], [200, 216]), [x, y] = Q(k); for (let n = 0; n < 26; n++) { const u = n / 26; if (u < k) { const [a, c] = Q(u); ell(a, c, 2.4, 2.4); fill(`rgba(${GOLD},${0.35 + 0.5 * u})`); } } haze(x, y, 110, 66, 1.1); jesus(x, y, now, 10.4, 1, 3); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, X = 200 + e * (52 + (m % 3) * 20 + 66 * w), Y = 210 + Math.floor(m / 3) * 30 + (m % 2) * 6; one(X, Y, PHAR, 5.6, 1, now + n); prints((u) => [lerp(200 + e * (52 + (m % 3) * 20), X, u), Y + 8], w, PHAR, 0.8, 0.25); }
    },
    devil({ s, now }) {
      // 从起初就杀人的那个黑影：灭掉一盏光，又拿假的亮光哄人
      const k = ramp(s, 0.6, 3.4), w = ramp(s, 3.2, 6.8); sky(1); hills(140, L, R, 0.5); ground(146, '#121730'); haze(200, 176, 240, 110, 0.7, '140,30,34'); shape([[204, 214], [150, 218, 100 + 60 * (1 - k), 228], [140, 240, 206, 226]]); g.closePath(); fill(`rgba(4,3,8,${0.9 * k})`); shape([[212, 214], [260, 218, 300, 226], [260, 238, 212, 226]]); g.closePath(); fill(`rgba(4,3,8,${0.9 * w})`); shade(206, 202, lerp(0.9, 1.45, k), now, 1); husk(86, 226, 1 - k, now, 7); seg(98, 232, 124, 236, RUST, 0.8 * k, 1.8); for (let n = 0; n < 9; n++) { const t = n / 9 * TAU + now * 0.3, x = 306 + Math.cos(t) * 46, y = 214 + Math.sin(t) * 22, f = ramp(s, 3 + n * 0.24, 4 + n * 0.24); ell(x, y, 3.2, 3.2); fill(`rgba(206,120,70,${w * (0.55 + 0.45 * Math.sin(now * 7 + n * 2))})`); folk(306 + Math.cos(t * 0.3 + n) * 26, 222 + Math.sin(n * 2.1) * 20, f > 0.9 ? 0.45 : 0.8, 4.6, WEAK); }
    },
    convict({ s, now }) {
      // 他们提着灯围着他照了一圈，什么黑的也没照出来；手里的书卷是空的
      const k = ramp(s, 0.2, 5.8); court(now, { door: 0, glow: 0.2 }); g.fillStyle = 'rgba(8,11,26,0.5)'; g.fillRect(L, -400, R - L, 1100); haze(200, 208, 140 + 90 * k, 70 + 30 * k, 1.3); jesus(200, 206, now, lerp(10.4, 13, k), 1, 3); for (let n = 0; n < 7; n++) { const t = n / 7 * TAU + s * 0.22, x = 200 + Math.cos(t) * 104, y = 218 + Math.sin(t) * 36; if (y < 190) continue; one(x, y, PHAR, 6, 1, now + n); lamp(x + (200 - x) * 0.16, y + 4, now, 1, 0.8); } for (const x of [30, 370]) scroll(x, 160, 60, 34, 0, 1, 3);
    },
    hear({ s, now }) {
      // 同样的话从高处传下来：有的听见了亮起来，有的像没听见
      sky(0.7); high(now, 0.9, -8, 120); hills(172, L, R, 0.7); ground(178, '#1a2543'); for (let n = 0; n < 70; n++) { const [a, c] = RND[n + 12], q = (now * 0.15 + c) % 1; ell(200 + (a - 0.5) * lerp(120, 620, q), lerp(8, 236, q), 2, 3); fill(`rgba(${HOLY},${0.9 * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 26; n++) { const x = -110 + (n % 13) * 52 + (n > 12 ? 24 : 0), y = n > 12 ? 252 : 220, no = x > 214, q = no ? 0 : ramp(s, 1 + (n % 5) * 0.4, 3.6 + (n % 5) * 0.5); haze(x, y, 36 * q, 24 * q, q); one(x, y, q > 0.6 ? '255,232,186' : no ? PHAR : LAMP, 6, no ? 0.7 : 1, now + n); }
    },
    insult({ s, now }) {
      // 骂他的话像黑烟一样扑过来，到他跟前就散了
      court(now, { door: 0, glow: 0.3 }); const k = ramp(s, 0.6, 5.6); haze(290, 214, 130, 70, 1.2); jesus(290, 212, now, 11, 1, 3); mob([[34, 206], [62, 222], [40, 242], [82, 246], [92, 206], [14, 224]], now, PHAR, 6); for (let n = 0; n < 16; n++) { const q = (s * 0.3 + n / 16) % 1, x = lerp(104, 262, q), y = 210 + Math.sin(q * 6 + n * 1.7) * (10 + 10 * q), a = Math.sin(Math.PI * q) * Math.min(1, k * 3); haze(x, y, 34, 18, 1.3 * a, '20,6,12'); for (let m = 0; m < 3; m++) { shape([[x - 16, y - 7 + m * 7], [x - 6, y - 14 + m * 7 + Math.sin(now * 3 + n) * 3, x + 2, y - 6 + m * 7], [x + 9, y + m * 7, x + 17, y - 6 + m * 7]]); ink(m === 1 ? RUST : '96,40,52', 0.85 * a, m === 1 ? 1.4 : 2.6); } } for (const [x, y] of [[92, 206], [82, 246]]) say(x, y, 0, now + x, PHAR, 1, 24, 11, 0.4);
    },
    honor({ s, now }) {
      // 他不为自己求；高处的光自己落到他身上
      const k = ramp(s, 0.6, 5.6); court(now, { door: 0.2, glow: 0.4 }); high(now, 0.4 + 0.6 * k, -2, 150); haze(200, 212, 80 + 170 * k, 46 + 60 * k, 1.3); for (let n = 0; n < 60; n++) { const [a, c] = RND[n + 80], q = (now * 0.16 + c) % 1; ell(200 + (a - 0.5) * lerp(170, 60, q), lerp(10, 206, q), 2, 3); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } jesus(200, 212, now, lerp(9, 13, k), 1, 3); for (let n = 0; n < 8; n++) one(n < 4 ? 26 + n * 24 : 302 + (n - 4) * 24, 226 + (n % 2) * 12, PHAR, 5.6, 1, now + n);
    },
    nodeath({ s, now }) {
      // 黑黑的山谷；守住他的话的，亮着走过去，没有一个灭掉
      const k = ramp(s, 0, 7.4); sky(0.9); haze(390, 110, 260, 130, 1.3 * k); shape([[L, 90], [40, 80, 90, 130], [120, 170, 130, 214], [L, 260]]); g.closePath(); fill('#151a34'); ink(STONE, 0.7, 1.3); shape([[R, 80], [380, 90, 330, 130], [290, 166, 280, 206], [R, 226]]); g.closePath(); fill('#1c2444'); ink(STONE, 0.7, 1.3); g.fillStyle = '#080b17'; g.fillRect(L, 206, R - L, 500); shape([[L, 214], [100, 214, 200, 236], [300, 214, R, 206]]); ink(STONE, 0.4, 1.1); const Q = curve([-60, 206], [80, 214], [160, 262], [396, 196]); for (let n = 0; n < 12; n++) husk(90 + n * 22, 262 + (n % 3) * 8 - 8, 0, now, 4.6); for (let n = 0; n < 9; n++) { const t = cl(lerp(0.36, 1.12, k) - n * 0.075), [x, y] = Q(t); if (t <= 0 || t >= 1) continue; haze(x, y - 6, 50, 34, 1); light(x, y - 7, 6, '255,232,186', 1); for (let m = 0; m < 2; m++) ring(x, y - 7, 9 + m * 4, GOLD, 0.6 - m * 0.2, 1); }
    },
    tombs({ s, now }) {
      // 亚伯拉罕死了，众先知也死了：一座座墓，里面只剩一圈
      const k = ramp(s, 0.4, 5.2); sky(0.8); hills(134, L, R, 0.7); ground(140, '#22284a'); tufts(152, 100, now, 40); [[84, 190, 1.24], [200, 180, 0.9], [284, 184, 0.9], [368, 190, 0.9], [-60, 186, 0.9], [480, 186, 0.9], [600, 188, 0.9]].forEach(([x, y, z], n) => tomb(x, y, z, now, 1 - ramp(k, (n % 4) * 0.16, 0.4 + (n % 4) * 0.16))); haze(84, 176, 70, 50, 0.8 * (1 - k * 0.6), ABR); one(84, 180, ABR, 7, 1 - ramp(k, 0, 0.4), now); mob([[40, 244], [66, 254], [92, 242], [118, 254], [144, 244]], now, PHAR, 6); for (const x of [92, 144]) say(x, 244, 0, now + x, PHAR, 1, 34, 11, 0.4); haze(316, 244, 90, 44, 1); jesus(316, 242, now, 10.4, 1, 3);
    },
    myday({ s, now }) {
      // 亚伯拉罕在帐棚前望着远处；天边亮起一点金光，他也跟着亮了
      const k = ramp(s, 0.6, 5.6); sky(1 - k * 0.5); K.dawn(0.7 * k); haze(312, 128, 260 * k + 10, 130 * k + 8, 1.3 * k); hills(140, L, R, 0.9); S.wild(150, '#2a2a44'); g.fillStyle = '#2a2a44'; g.fillRect(L, 150, R - L, 500); jesus(312, lerp(146, 118, k), now, lerp(3, 9, k), k, 3); tent(54, 206, 1.4, 0.7); for (const [x, y] of [[28, 236], [62, 246], [96, 240]]) sheep(x, y, 0.56, 0); haze(142, 196, 90 * k + 30, 60 * k + 20, 1, ABR); one(142, 196 - Math.abs(Math.sin(now * 2.6)) * 5 * ramp(s, 4, 5.4), ABR, lerp(7, 10, k), 1, now); for (let n = 0; n < 9; n++) { const u = n / 9; if (u < k) seg(296 - u * 130, 164 + u * 30, 284 - u * 130, 166 + u * 30, GOLD, 0.6 * (1 - u * 0.5), 1.6); }
    },
    fifty({ s, now }) {
      // 他们在墙上数：五十道还没数满；亚伯拉罕却在很远很远的那头
      const k = ramp(s, 0.2, 4), w = ramp(s, 3.4, 7); sky(0.9); hills(100, L, R, 0.6); ground(106, '#1b2140'); tent(346, 118, 0.34, 0.8); one(328, 113, ABR, 4.4, 0.5 + 0.5 * w, now); haze(330, 112, 60 * w, 34 * w, w, ABR); const Q = curve([210, 214], [300, 200], [240, 140], [324, 120]); for (let n = 0; n < 40; n++) { const u = n / 40; if (u < w) { const [x, y] = Q(u); ell(x, y, lerp(3, 1, u), lerp(2, 0.8, u)); fill(`rgba(${LAMP},0.9)`); } } path([[-14, 222], [-10, 150], [22, 146], [60, 151], [104, 145], [156, 150], [152, 188], [158, 224]]); g.closePath(); fill('#59554f'); ink('226,206,176', 1, 1.8); for (const q of [[[104, 145], [110, 156]], [[152, 188], [146, 200], [149, 212]], [[-12, 190], [0, 196]]]) { path(q); ink('226,206,176', 0.4, 1); } for (let n = 0; n < 44; n++) { const q = cl(k * 46 - n); if (q <= 0) break; const c = n % 15, r = Math.floor(n / 15), x = 6 + c * 9.6, y = 158 + r * 20; seg(x + RND[n][0] * 2, y + RND[n][1] * 3, x + 1 + RND[n][2] * 3, y + RND[n][1] * 3 + (10 + RND[n][0] * 4) * q, '248,236,208', 1, 1.9); } mob([[30, 244], [58, 252], [86, 244], [114, 252]], now, PHAR, 6); haze(206, 232, 80, 44, 1); jesus(206, 230, now, 10.4, 1, 3);
    },
    before({ s, now }) {
      // 从头看起：什么都还没有，那盏光已经在；然后有星、有地，然后才有亚伯拉罕的帐棚
      const a = ramp(s, 1.6, 3.4), c = ramp(s, 3, 5), d = ramp(s, 5, 7); sky(a); g.fillStyle = `rgba(3,4,10,${1 - a})`; g.fillRect(L, -400, R - L, 1200); fade(c, () => { hills(168, L, R, 1); ground(174, '#22284a'); tufts(186, 80, now, 50); }); haze(200, 96, 190 + 120 * a, 120 + 60 * a, 1.4); S.glow(200, 96, 0.8, now, 130); jesus(200, 96, now, 13, 1, 3); fade(d, () => { tent(96, 222, 1.1, 0.9); haze(154, 216, 70, 40, 1, ABR); one(154, 214, ABR, 8, 1, now); for (let n = 0; n < 12; n++) folk(184 + n * 18, 224 + Math.sin(n * 1.2) * 9, 1, 4.4, n < 3 ? ABR : LAMP); });
    },
    stones({ s, now }) {
      // 石头举起来了，他已经不在那里；脚印从人群当中穿过去，出了门
      const k = ramp(s, 0.2, 2.4), w = ramp(s, 1.6, 6.6); court(now, { door: 0, glow: 0.3 }); box(304, 88, 76, 80, '#46506e', STONE, 1, 1.6); for (const y of [104, 120, 136, 152]) { seg(304, y, 320, y, STONE, 0.4, 1); seg(364, y, 380, y, STONE, 0.4, 1); } box(320, 104, 44, 64, '#0a0f1e', STONE, 0.8, 1.2); haze(342, 146, 60 * w, 60 * w, 0.9 * w); const Q = curve([150, 226], [210, 262], [320, 244], [342, 166]), [x, y] = Q(w); prints(Q, w, GOLD, 1, 0.05, 0); jesus(x, y - 6, now, lerp(10, 5, w), 1 - ramp(w, 0.88, 1) * 0.7, 2); for (let n = 0; n < 11; n++) { const t = n / 11 * TAU + 0.3, X = 150 + Math.cos(t) * 92, Y = 222 + Math.sin(t) * 34; one(X, Y, PHAR, 6, 1, now + n); rock(X + (X < 150 ? 12 : -12), Y - 4 - 14 * k + Math.sin(now * 3 + n) * 1.2, 6.8, n, 0.9); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
