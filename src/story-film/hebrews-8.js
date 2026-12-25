// 《希伯来书》第 8 章的画面：坐在宝座右边的大祭司；地上的会幕是天上的影子；头一个约；写在心上的新约。
// 谁是哪种光（第 8–13 章一致）：耶稣 金光（没有杖，四周总有一团暖光），摩西 金加一根牧羊的杖，祭司 橙，众人 蓝白；
//   写信的人经文没说是谁 = 一盏没名字的白光 WRITER；上帝没有样子 = 没有边的一大团金光。天上的会幕 = 透明的金光搭的，地上的会幕 = 出埃及记第 26 章那一座。
//
// ── hebKit(K)：第 9–13 章从这里 import ──  返回 { T, C, L1, P } 加下面这些：
//   T 会幕与旷野的全部零件（exodus-29.js 的 riteProps）；C 石版与西奈山（exodus-32.js 的 calfProps）；L1 房子、耶路撒冷、路（luke-1.js）；P 写信、小屋、祭坛、草木（colossians-1.js 的 colProps）
//   writer(x, y, r, now) 写信的人；jesus(x, y, r, now, a)；priest(x, y, r, now, a)；folk(P, now, a, r, c) 一群人
//   dusk(y, d, c) 旷野的天地：d 天多亮；heaven(now, k) 天上：三级光的台阶，正中一团没有边的光，返回台阶右手边（画面左）的位置
//   skyTent(V, a, now, o) 透明的金光会幕；sanctum(now, { veil, part, lit, ark }) 会幕里面，正对最里间：veil 幔子放下几成，part 从中间分开几成
//   heart(x, y, r, q, now) 一个人的光里写进了字，q 写了几成；write(n, r, w, h, c, a, q) 一片刻痕；desk(now, { write, pen }) 写信的屋子
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { carve, rollEnd } from './1corinthians-1.js';
import { yardWall } from './hebrews-1.js';
import { AARON, CORE, FIRE, SAND } from './legacy/exodus-1.js';
import { pillarProps } from './legacy/exodus-13.js';
import { riteProps } from './exodus-29.js';
import { calfProps } from './legacy/exodus-32.js';
import { colProps } from './colossians-1.js';
import { scatter } from './philippians-1.js';
import { lukeProps } from './legacy/luke-1.js';

export { scatter };
export const WRITER = '250,250,255', WARM = '255,226,158', PRIEST = AARON, BLOOD = '196,64,62';
export const RND = (() => { const r = seeded(8081); return Array.from({ length: 900 }, () => r()); })();

export const hebKit = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K, T = riteProps(K), C = calfProps(K), L1 = lukeProps(K), P = colProps(K), { box, earth, fade, far, glow, quad, hanging, near, outline } = T;
  const writer = (x, y, r, now, a = 1) => { glow(x, y, r * 7, 0.5 * a, WRITER); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), WRITER, a); };
  const jesus = (x, y, r, now, a = 1) => { glow(x, y, r * 11, 0.42 * a, GOLD); glow(x, y, r * 5, 0.5 * a, CORE); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), GOLD, a); };
  const priest = (x, y, r, now, a = 1) => light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), PRIEST, a);
  const folk = (Q, now, a = 1, r = 4.6, c = LAMP) => P.people(Q, now, a, r, c);
  const dusk = (y = 130, d = 0.35, c = '#2b2438', night = 1) => { sky(1 - d * 0.6 * night); K.dawn(d); far(y - 4, 0.7); earth(y, c, SAND, 0.55); };
  const heaven = (now, k = 1, X = 200) => {
    sky(1); glow(X, 40, 420, 0.5 * k, GOLD); glow(X, 100, 230, 0.75 * k, GOLD); glow(X, 100, 120, 0.95 * k, CORE);
    for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU + 0.05 * Math.sin(now * 0.3 + n), r0 = 58 + RND[n] * 26, r1 = r0 + 60 + RND[n + 50] * 120; seg(X + Math.cos(t) * r0, 100 + Math.sin(t) * r0 * 0.8, X + Math.cos(t) * r1, 100 + Math.sin(t) * r1 * 0.8, WARM, 0.32 * k * (0.7 + 0.3 * Math.sin(now * 1.1 + n * 2)), 1.1); }
    for (let n = 0; n < 3; n++) { const w = 104 + n * 34, y = 176 + n * 17; quad([[X - w + 12, y - 5], [X + w - 12, y - 5], [X + w, y], [X - w, y]], `rgba(255,226,158,${0.5 * k})`, WARM, 0.95 * k, 1.2); quad([[X - w, y], [X + w, y], [X + w, y + 12], [X - w, y + 12]], `rgba(214,160,84,${0.42 * k})`, WARM, 0.8 * k, 1.1); g.beginPath(); for (let u = -w + 14; u < w; u += 26) { g.moveTo(X + u + (n % 2) * 12, y); g.lineTo(X + u + (n % 2) * 12, y + 12); } ink(WARM, 0.35 * k, 0.8); }
    return [X - 72, 158];
  };
  const skyTent = (V, a, now) => {
    if (a <= 0.01) return; glow(...V(15, 5, 5), V.k * 27, 0.55 * a, GOLD); fade(0.7 * a, () => T.shrine(V, now, { ram: 0, hide: 0, ground: 0, ropes: 0 }));
    g.save(); g.globalCompositeOperation = 'lighter'; glow(...V(15, 3, 6), V.k * 19, 0.75 * a, GOLD); glow(...V(24, 4, 6), V.k * 12, 0.5 * a, GOLD); g.restore(); glow(...V(29, 5, 4), V.k * 8, 0.95 * a, CORE);
    // 帘子往两边拉开，光从门里出来
    for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const u = 5 + e * (5 - n * 0.42); g.beginPath(); g.moveTo(...V(30, u, 10)); g.quadraticCurveTo(...V(30, u + e * 0.1, 5), ...V(30, 5 + e * (5 - n * 0.24), 0)); ink('255,248,222', 0.85 * a, 1.1); }
    for (let n = 0; n < 22; n++) { const t = (now * 0.1 + RND[n + 90]) % 1; ell(...V(RND[n] * 30, RND[n + 40] * 10, 8 + t * 9), 1.4, 1.4); fill(`rgba(255,250,232,${Math.sin(t * Math.PI) * 0.85 * a})`); }
  };
  const sanctum = (now, { veil = 1, part = 0, lit = 1, ark = 1, cover = 1 } = {}) => {
    g.fillStyle = '#15111d'; g.fillRect(L - 300, -300, R - L + 600, 900); const x0 = 66, x1 = 334, top = 34, bot = 214, open = Math.max(1 - veil, part);
    for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const f = (u) => 200 + e * (134 + u * u * 5.2), y = (u) => bot + u * u * 2.1, z = (u) => top - u * u * 1.4; quad([[f(n), y(n)], [f(n + 1), y(n + 1)], [f(n + 1), z(n + 1)], [f(n), z(n)]], n % 2 ? '#6b4a24' : '#7f592b', GOLD, 0.7, 1.1); }
    quad([[x0, bot], [x1, bot], [x1 + 400, 420], [x0 - 400, 420]], '#2a2130', SAND, 0.5, 1.2); for (let n = 0; n < 6; n++) quad([[x0 + n * 44.7, bot - 22], [x0 + (n + 1) * 44.7, bot - 22], [x0 + (n + 1) * 44.7, top], [x0 + n * 44.7, top]], n % 2 ? '#4e371f' : '#583f23', GOLD, 0.4, 1);
    glow(200, 160, 170, 0.75 * lit * (0.3 + 0.7 * open), CORE); if (ark) T.ark(near({ x: 196, y: 206, k: 29 }), 0, 0, now, { cover, shine: lit });
    if (veil > 0.02) { g.save(); g.beginPath(); g.rect(x0, top, x1 - x0, 178 * ease(veil) + 4); g.clip(); if (part < 0.02) hanging((u, v) => [x0 + u * 26.8, top + v * 18.4], 10, 9.6, { wings: 1, now, line: 1, s: 1.5 }); else { const w = 134 * (1 - 0.72 * ease(part)); hanging((u, v) => [x0 + (u / 5) * w * (1 - 0.1 * Math.sin(v * 0.33)), top + v * 18.4], 5, 9.6, { wings: 1, now, line: 1, s: 1.2 }); hanging((u, v) => [x1 - (u / 5) * w * (1 - 0.1 * Math.sin(v * 0.33)), top + v * 18.4], 5, 9.6, { wings: 1, now, line: 1, s: 1.2 }); } g.restore(); }
    for (const x of [x0 + 4, 155, 245, x1 - 4]) { if (open > 0.3 && x > 100 && x < 300) continue; seg(x, top - 6, x, bot + 4, '70,44,18', 1, 8.4); seg(x, top - 6, x, bot + 4, GOLD, 1, 5.6); quad([[x - 8, bot + 8], [x + 8, bot + 8], [x + 5, bot - 5], [x - 5, bot - 5]], '#707c96', '214,226,244', 1, 1); } seg(x0 - 6, top - 3, x1 + 6, top - 3, GOLD, 1, 4);
  };
  /** 刻痕：从右往左一行行，看不出是什么字。(x, y) 是右上角 */
  const write = (x, y, w, h, q, c = WARM, a = 1, { rows = 5, seed = 0, lw = 1.3 } = {}) => { if (q <= 0.01) return; const dy = h / rows, z = Math.min(dy * 0.62, 7) / 4.6; g.save(); g.translate(x - w / 2, y + (h - dy) / 2 + 2.2 * z); g.scale(-1, 1); g.beginPath(); carve(g, 0, 0, w, rows, dy, { k: q, z, m: seed + 3 }); ink(c, a, lw); g.restore(); };
  const heart = (x, y, r, q, now, seed = 0) => { glow(x, y, r * 3.6, 0.6, LAMP); glow(x, y, r * 3.4, 0.9 * q, GOLD); for (const c of [1.75, 1.45]) { glow(x, y, r * c, 1 - q, '214,228,255'); glow(x, y, r * c, q, '255,232,176'); } if (q > 0.01) write(x + r * 0.7, y - r * 0.62, r * 1.36, r * 1.34, q, '92,48,20', 1, { rows: 4, seed, lw: Math.max(1.1, r / 15) }); };
  const desk = (now, { write: q = 1, pen = 1, x = 200, y = 128, lit = 1, cols = 3 } = {}) => { L1.room(now, { FY: 214 }); glow(268, 150, 170, 0.45 * lit, '244,176,96'); P.papyrus(x, y, 212, 104, { write: q, cols }); if (pen > 0.5) P.reed(x, y, 212, 104, q, cols, WRITER); P.table(x, 190, 236, 40); P.lamp(330, 188, 0.9, now, lit); P.inkpot(84, 187, 0.9); };
  return { T, C, L1, P, writer, jesus, priest, folk, dusk, heaven, skyTent, sanctum, write, heart, desk };
};

/** 展开的皮卷，中心 (x, y)，放大 k 倍，从右往左写到 done；只有左边一卷还没展开 */
export const skinRoll = (K) => (x, y, k, done = 1, a = 0) => K.at(x, y, a, () => {
  const { g, fill, ink } = K, w = 66; g.scale(k, k); g.beginPath(); g.moveTo(-w, -32); g.quadraticCurveTo(0, -35, w, -32); g.quadraticCurveTo(w + 2, 0, w, 32); g.quadraticCurveTo(0, 29, -w, 32); g.closePath(); fill('#c9ae82'); ink('250,232,196', 1, 1.4);
  g.save(); g.scale(-1, 1); g.beginPath(); carve(g, -3, -0.5, 114, 7, 7.6, { k: done, z: 0.95, m: 40 }); ink('58,36,28', 0.95, 1.1); g.restore(); rollEnd(K, -w, 0, 65, 6.5, '#b89a70');
});

// 下面两样第 11–13 章用；放在这里，是为了不让第 12、13 章把第 11 章用到的十几章画面一起载进去
/** 把别的一章的第 i 刻放进这里演。每次重新进这一刻就从头演；dur 是在这里演多长 */
export const borrow = (K, make, i, long, dur) => { let f = null, S = 0, N = 0; return ({ s, now, half = 200 }) => { const { g } = K; if (!f || s < S - 1e-6) { f = make(g, {}); f.go(i); S = 0; N = now - s; } const d = Math.max(0, s - S) * (long / dur) || Math.max(0, now - N); f.step(d); S = s; N = now; const W = Math.max(400, half * 2); g.save(); g.translate(200 - W / 2, 0); f.paint(W, 290); g.restore(); }; };

/** 有根基的城：底下三层大石头的根基，上面城墙、城门，一层层的房子。中间的地面在 (x, y)，k=1 时宽约 380、高约 190 */
export const zion = (K, H, x, y, k, now, lit = 1) => { const { g, at, ink, seg } = K, { quad, glow, fade } = H.T; glow(x, y - 70 * k, 330 * k, 0.75 * lit, GOLD); fade(0.12 + 0.88 * lit, () => { at(x, y, 0, () => { g.scale(k, k); const lw = Math.max(0.9, 0.7 / k); for (const [cx, w, h, y0] of [[-96, 34, 26, -72], [-58, 36, 34, -72], [58, 38, 30, -72], [98, 34, 24, -72], [-70, 32, 24, -104], [-30, 34, 40, -72], [28, 36, 44, -72], [72, 30, 22, -100], [-6, 34, 30, -108], [36, 28, 20, -114]].sort((p, q) => p[3] - q[3])) { quad([[cx - w / 2, y0 + 6], [cx + w / 2, y0 + 6], [cx + w / 2, y0 - h], [cx - w / 2, y0 - h]], '#4f4038', WARM, 0.8, lw); seg(cx - w / 2 - 2, y0 - h, cx + w / 2 + 2, y0 - h, WARM, 0.9, lw * 1.4); quad([[cx - 4, y0 - h * 0.35], [cx + 4, y0 - h * 0.35], [cx + 4, y0 - h * 0.35 - 9], [cx - 4, y0 - h * 0.35 - 9]], '#ffdf9a', WARM, 0.8 * lit, lw * 0.6); } }); /* 平顶的房子一层高过一层 */ at(x, y, 0, () => { g.scale(k, k); const lw = Math.max(1, 0.8 / k); for (let r = 0; r < 3; r++) { const w = 200 - r * 10, y0 = -r * 13, N = 8 - (r % 2); for (let n = 0; n < N; n++) { const a = -w + (n / N) * 2 * w, b = -w + ((n + 1) / N) * 2 * w; quad([[a, y0], [b, y0], [b, y0 - 13], [a, y0 - 13]], ['#5e4a34', '#6b5438', '#554434'][(n + r) % 3], WARM, 0.85, lw); } } quad([[-172, -39], [172, -39], [168, -72], [-168, -72]], '#4a3c40', WARM, 0.95, lw * 1.2); for (let v = 1; v < 4; v++) seg(-170, -39 - v * 8, 170, -39 - v * 8, WARM, 0.22, lw * 0.7); for (const e of [-1, 1]) { quad([[e * 30 - 13, -39], [e * 30 + 13, -39], [e * 30 + 13, -84], [e * 30 - 13, -84]], '#5a4840', WARM, 1, lw * 1.2); quad([[e * 156 - 14, -39], [e * 156 + 14, -39], [e * 156 + 14, -82], [e * 156 - 14, -82]], '#5a4840', WARM, 1, lw * 1.2); } quad([[-17, -39], [17, -39], [17, -70], [-17, -70]], '#ffdf9a', WARM, 1, lw); }); if (lit > 0) glow(x, y - 54 * k, 60 * k, 0.8 * lit, CORE); }); };

export const BEATS = [
  { at: '我们所讲的要点是这个', set: 'point', dur: 7, p: {} },
  { at: '宝座的右边坐下', set: 'seat', dur: 8, p: {} },
  { at: '不是人支的', set: 'truetent', dur: 8, p: {} },
  { at: '也必须有可献的', set: 'gifts', dur: 7.5, p: {} },
  { at: '根本不会作祭司', set: 'filled', dur: 7.5, p: {} },
  { at: '仿本和影子', set: 'shadow', dur: 8, p: {} },
  { at: '你要留心', set: 'pattern', dur: 8, p: {} },
  { at: '作中保', set: 'between', dur: 7.5, p: {} },
  { at: '用不着找地方立第二个', set: 'threads', dur: 7.5, p: {} },
  { at: '日子将到', set: 'dawnday', dur: 7.5, p: {} },
  { at: '领他们出埃及地', set: 'leaving', dur: 8, p: {} },
  { at: '没有守住我的约', set: 'strayed', dur: 7.5, p: {} },
  { at: '写在他们的心上', set: 'inscribe', dur: 8, p: {} },
  { at: '他们要作我的子民', set: 'among', dur: 7, p: {} },
  { at: '从最小的到最大的', set: 'allknow', dur: 8, p: {} },
  { at: '不再记着他们的罪', set: 'wiped', dur: 7.5, p: {} },
  { at: '就快要消失了', set: 'fading', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const CROWD = scatter(26, -400, 800, 226, 268, 71, 24), NEAR = scatter(18, 30, 370, 222, 264, 33, 26);

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K, H = hebKit(K), { T, C, L1, P, writer, jesus, priest, folk, dusk, heaven, skyTent, sanctum, write, heart, desk } = H, { altar, glow, fade, view, shrine, frontView, moses, quad, near, bowl, prints, sheep, longTent, one } = T, { column } = pillarProps(K);
  /** 不成字的刻痕：一行行短斜划和短波纹（撇捺、横竖搭起来会看成字母）。q 写了几成，从右往左 */
  const dashes = (x, y, w, h, rows, q, seed, c, a, lw) => { for (let r = 0; r < rows; r++) { let u = w / 2 - RND[seed + r] * 3; const Y = y + ((r + 0.5) / rows - 0.5) * h, end = -w / 2 + RND[seed + r + 9] * w * 0.18; for (let n = 0; u > end; n++) { if ((r + 0.5 - u / w) / rows > q) return; const v = RND[seed + r * 13 + n + 20], d = v > 0.55 ? 7 : 2.6; if (d === 7) { g.beginPath(); for (let m = 0; m <= 8; m++) g.lineTo(x + u - (m / 8) * d, Y + Math.sin((m / 8) * TAU) * 1.1); ink(c, a, lw); } else seg(x + u, Y - 1.8, x + u - d, Y + 1.8, c, a, lw); u -= d + 3; } } };
  /** 石版上的刻痕 */
  const etched = (x, y, k, e, lit) => at(x, y, e * 0.09, () => { g.scale(k, k); dashes(0, 0, 34, 54, 7, 1, e < 0 ? 0 : 60, '70,62,88', 1, 1.2); dashes(0, 0, 34, 54, 7, 1, e < 0 ? 0 : 60, '255,226,150', lit, 1.2); });
  const step = (now, on, n = 0) => (on ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0);
  return {
    point({ s, now }) { desk(now, { write: 0.1 + 0.86 * cl(s / 6.4), pen: 1 }); writer(66, 238, 7, now, 0); },
    seat({ s, now }) {
      const k = ramp(s, 0.4, 5.6), [x, y] = heaven(now, 1), Q = (t) => [lerp(-16, x, t), lerp(262, y, t) - Math.sin(t * Math.PI) * 26]; prints(Q, k * 0.94, GOLD, 1.5, 0.05); const [u, v] = Q(k); jesus(u, v, 9, now); if (s > 5.4) for (let n = 0; n < 2; n++) { const q = ramp(s, 5.4 + n * 0.5, 7.6 + n * 0.3); ring(x, y, 12 + q * 26, WARM, 0.8 * (1 - q), 1.4); }
    },
    truetent({ s, now }) {
      dusk(196, 0.18); const k = ramp(s, 0.4, 5), V = view({ x: 206, y: lerp(30, 128, k), k: 8.4 }); for (let n = 0; n < 12; n++) { const q = (n - 5.5) / 6; seg(206 + q * 40, -120, 206 + q * 150, lerp(-20, 118, k), WARM, 0.16, 1.4); } skyTent(V, 0.35 + 0.65 * k, now);
      // 地上：几个人拉着绳子支自己的帐篷，歪了又拉直
      const w = 0.09 * Math.sin(now * 1.3) + 0.05; at(84, 252, w, () => longTent(0, 0, 1.15, 0.8)); at(318, 258, -w, () => longTent(0, 0, 1.15, 0.8)); for (const [x, y, e] of [[84, 252, -1], [84, 252, 1], [318, 258, -1], [318, 258, 1]]) { seg(x + e * 42, y - 25, x + e * 72, y + 4, SAND, 0.9, 1.2); light(x + e * 76 + Math.sin(now * 1.3) * 3, y, 5, LAMP, 1); }
      jesus(206, lerp(56, 150, k), 7, now, k);
    },
    gifts({ s, now }) {
      dusk(116, 0.5); yardWall(T, 121, now, 6); shrine(frontView({ x: 66, y: 148, k: 6.4 }), now, { screen: 1 }); const V = near({ x: 236, y: 246, k: 23 }), f = ramp(s, 1.4, 5); T.smoke(236, 160, 150, 60, now, f); altar(V, 0, 0, now, { poles: 0, fire: 0.35 + 0.65 * f });
      const q = ramp(s, 0.2, 4.6), W = (d, y) => [lerp(-120 - d, 150 - d * 0.62, q), y]; [[0, 236, 'bread'], [84, 254, 'sheep'], [190, 238, 'jar']].forEach(([d, y, kind], n) => { const [x, v] = W(d, y), b = step(now, q < 1, n); if (kind === 'bread') { bowl(x + 24, v - 14 - b, 0.34, 1, '238,226,196'); } else if (kind === 'sheep') sheep(x + 26, v + 8, 0.95, q < 1 ? s * 5 : 0); else P.basket(x + 26, v + 2 - b, 13); priest(x, v - 8 - b, 6.6, now); });
      priest(328, 232, 7.4, now); [[356, 246], [376, 232]].forEach(([x, y]) => light(x, y, 5, LAMP, 1));
    },
    filled({ s, now }) {
      dusk(112, 0.45); yardWall(T, 142, now, 8); const V = frontView({ x: 218, y: 214, k: 13.4 }); shrine(V, now, { screen: 1 }); const k = ramp(s, 0.2, 4.2); for (let n = 0; n < 9; n++) { const e = n - 4, x = 262 + e * 25, y = 236 + Math.abs(e) * 1.6; const q = ramp(k, n * 0.07, 0.4 + n * 0.07); priest(lerp(520, x, q), y - step(now, q < 1, n), 6.4, now, q); if (n % 2 && q > 0.9) bowl(x, y + 17, 0.18, 1, '238,226,196'); }
      const x = lerp(-10, 66, ramp(s, 2.4, 5.6)); folk([[26, 262, 1], [58, 270, 2], [96, 266, 3], [130, 272, 4], [-40, 258, 2], [-90, 264, 4], [-140, 254, 1]], now); jesus(x, 236, 8, now);
    },
    shadow({ s, now }) {
      sky(1); T.far(150, 0.6); T.earth(158, '#2a2336', SAND, 0.55); const k = ramp(s, 0.6, 3.8), m = ramp(s, 3.4, 7), V = view({ x: 200, y: 86, k: 6.4 }), W = view({ x: 200, y: 232, k: 8 }); skyTent(V, 1, now);
      // 光从上面的会幕往下照，地上先有一块它的影子，影子里慢慢立起地上的会幕
      for (const [X, Y] of [[0, 0], [30, 0], [30, 10], [0, 10]]) { const a = V(X, Y, 0), b = W(X, Y, 0); seg(...a, lerp(a[0], b[0], k), lerp(a[1], b[1], k), WARM, 0.4, 1); } quad([W(-1.4, -3.4), W(31, -3.4), W(31.4, 10.4), W(-1, 10.4)], `rgba(6,8,20,${0.75 * k})`, WARM, 0.35 * k, 1); if (m > 0) { g.save(); const y = lerp(250, 90, m); g.beginPath(); g.rect(L, y, R - L, 400); g.clip(); fade(0.92, () => shrine(W, now, { screen: 1 })); g.restore(); } priest(lerp(330, 306, m), 262, 6, now, m); priest(334, 254, 6, now, m);
    },
    pattern({ s, now }) {
      sky(1); T.far(218, 0.5); C.sinai(120, 262, 270, 176, now, { cloud: 0.7, fire: 0.25 }); T.earth(262, '#2a2336', SAND, 0.5); const V = view({ x: 268, y: 116, k: 6.6 }), q = ramp(s, 0.8, 6); g.save(); g.beginPath(); const a = V(30 * q + 7, -1, 0)[0]; g.rect(L, -200, a - L, 700); g.clip(); fade(0.55, () => shrine(V, now, { ram: 0, hide: 0, ground: 0, ropes: 0 })); fade(0.95, () => { T.ark(V, 5, 5, now, { turn: 1 }); T.incense(V, 13.5, 5, now, { poles: 0, smoke: 0 }); T.table(V, 21.5, 8, now, { poles: 0 }); T.lampstand(V, 21.5, 1.8, now, { lit: 7 }); }); g.restore(); glow(...V(15 * q, 5, 5), 150, 0.6, GOLD); if (q < 1) light(a, V(30 * q, 5, 5)[1], 4, WARM, 1);
      moses(136, 98, 1.9); glow(136, 98, 50, 0.4, GOLD);
    },
    between({ s, now }) {
      sky(1); glow(200, -30, 330, 0.9, GOLD); glow(200, -20, 170, 0.9, CORE); T.far(206, 0.6); T.earth(212, '#2a2336', SAND, 0.55); folk(CROWD, now, 0.9); folk(NEAR, now, 1, 5.4); const k = ramp(s, 0.2, 2.4), q = ramp(s, 2.2, 6);
      // 上面的光和地上的人中间本来是空的；他站到当中，台阶一级一级接到地上，人就往上走
      const N = 15, Y = (n) => lerp(20, 214, (n / N) ** 0.92), W = (n) => lerp(22, 66, n / N); for (let n = 0; n < N; n++) { const u = Math.abs(n - 7), a = cl(q * 9 - u); if (a <= 0) continue; const y = Y(n), h = Y(n + 1) - y, w = W(n); quad([[200 - w, y], [200 + w, y], [200 + w * 1.06, y + h * 0.45], [200 - w * 1.06, y + h * 0.45]], `rgba(255,230,170,${0.75 * a})`, WARM, a, 1); quad([[200 - w * 1.06, y + h * 0.45], [200 + w * 1.06, y + h * 0.45], [200 + w * 1.06, y + h], [200 - w * 1.06, y + h]], `rgba(150,104,56,${0.8 * a})`, WARM, 0.7 * a, 0.9); }
      jesus(200, lerp(-10, 106, k), 12, now); const c = ramp(s, 4.6, 7.2); if (c > 0) [[-26, 0], [18, 0.12], [-6, 0.3], [30, 0.42]].forEach(([d, o], n) => { const t = cl(c - o * 0.6); light(200 + d * lerp(1.5, 1, t), lerp(236, 138 + n * 17, t) - step(now, c < 1, n), 5.4, LAMP, 1); });
    },
    threads({ s, now }) {
      dusk(150, 0.2); for (const e of [-1, 1]) C.slab(200 + e * 58, 92 + e * 3, 1.5, { tilt: e * 0.09, blank: 1 }), etched(200 + e * 58, 92 + e * 3, 1.5, e, 0.8); glow(200, 92, 130, 0.4, GOLD); T.rock(200, 178, 250, 34); const Q = NEAR; Q.forEach(([x, y], n) => { const b = ramp(s, 1 + n * 0.26, 1.9 + n * 0.26), X = 200 + (x - 200) * 0.24; if (b <= 0) { g.beginPath(); g.moveTo(X, 142); g.quadraticCurveTo(lerp(X, x, 0.4), 196, x, y - 5); ink(GOLD, 0.9, 1.4); } else { const l = 1 - 0.75 * b; for (const [a, c, d, e] of [[X, 142, 0, 1], [x, y - 5, 1, -1]]) { g.beginPath(); for (let m = 0; m <= 8; m++) { const t = (m / 8) * 0.45 * l; g.lineTo(lerp(X, x, d ? 1 - t : t) + Math.sin(m * 1.4 + now + n) * 3 * b, lerp(142, y - 5, d ? 1 - t : t) + (d ? 6 * b * t * 8 : 10 * b * t)); } ink(d ? PALE : GOLD, 0.75, 1.2); } } light(x + (x - 200) * 0.05 * b, y + 4 * b, 5, LAMP, lerp(1, 0.55, b)); });
    },
    dawnday({ s, now }) {
      const d = ramp(s, 0.3, 6), H0 = 176; sky(1 - 0.75 * d); K.dawn(0.95 * d); glow(200, H0, 260, 0.9 * d, GOLD); light(200, lerp(H0 + 24, H0 - 16, d), 15, GOLD, 1); K.hills(H0 + 4, L, R, 0.9); T.earth(H0 + 4, '#2c2a3a', SAND, 0.5); L1.village(56, 218, 0.72, 0.8, now, 0); L1.village(344, 224, 0.72, 0.8, now, 0.4); const k = ramp(s, 3, 6.6), F = (t) => [lerp(74, 326, t), 232 + Math.sin(t * Math.PI) * 7]; if (k > 0.03) { L1.road((t) => F(t * k), 12, 12, 1); for (let m = 0; m < 60 * k; m++) { const [x, y] = F(m / 60); glow(x, y, 15, 0.42, GOLD); } } folk([[60, 236, 1], [36, 244, 2], [84, 246, 3], [340, 242, 1], [318, 250, 2], [366, 250, 3]], now, 1, 5);
    },
    leaving({ s, now }) {
      const k = ramp(s, 0, 7.4); sky(1); K.moon(330, 34, 0.9, 0); T.far(146, 0.6); T.earth(150, '#352a3a', SAND, 0.6); T.pyramid(-60, 152, 0.7, 0.8); T.pyramid(26, 152, 0.42, 0.7); T.pylon(44, 210, 0.72, 2); const X = lerp(150, 338, k); column(X, 214, 128, 23, now, 1); const Q = (t) => [lerp(44, X - 18, t), 226 + Math.sin(t * 5) * 9]; for (let n = 0; n < 34; n++) { const t = 1 - n * 0.032 - 0.05 * (1 - k); if (t < 0) continue; const [x, y] = Q(t); light(x, y + ((n * 7) % 5) * 4 - 8 - step(now, k < 1, n), 4.6, LAMP, 1); } moses(X - 6, 232, 1.5);
    },
    strayed({ s, now }) {
      dusk(150, 0.14); const k = ramp(s, 0.6, 6), up = ramp(s, 3, 7); column(330, lerp(214, 92, up), 118 * (1 - 0.3 * up), 21 * (1 - 0.25 * up), now, 1, 1 - 0.45 * up); L1.road((t) => [lerp(-440, 330, t), 232 - t * 14], 26, 12, 0.7); for (let n = 0; n < 26; n++) { const t = 0.2 + (n / 26) * 0.72, x0 = lerp(-100, 316, t), y0 = 226 - t * 10 + (n % 3) * 5, a = RND[n + 20] * TAU, r = 30 + RND[n + 60] * 62, x = x0 + Math.cos(a) * r * k, y = Math.max(166, Math.min(268, y0 + Math.sin(a) * r * 0.55 * k)); if (k > 0.1) prints((u) => [lerp(x0, x, u), lerp(y0, y, u) + 6], k, LAMP, 0.8, 0.22); light(x, y, 4.6, LAMP, 1 - 0.45 * up); }
    },
    inscribe({ s, now }) {
      dusk(196, 0.16); const E = [[96, 176, 27], [170, 204, 30], [256, 184, 28], [330, 212, 26]]; for (const e of [-1, 1]) C.slab(200 + e * 56, 60 + e * 3, 1.2, { tilt: e * 0.09, blank: 1 }), etched(200 + e * 56, 60 + e * 3, 1.2, e, 1 - 0.8 * ramp(s, 1, 6)); E.forEach(([x, y, r], n) => { const q = ramp(s, 1.4 + n * 0.9, 4 + n * 0.9); for (let m = 0; m < 16; m++) { const t = (now * 0.3 + m / 16) % 1; if (q > 0 && q < 1) { const X = lerp(200 + (n - 1.5) * 28, x, t), Y = lerp(96, y - r * 0.6, t) - Math.sin(t * Math.PI) * 10; seg(X - 3, Y - 2, X + 3, Y + 2, WARM, 0.95 * Math.sin(Math.PI * t), 1.8); } } for (const [c, z, b] of [[LAMP, 3.6, 0.6], [GOLD, 3.4, 0.9 * q], ['214,228,255', 1.75, 1 - q], ['255,232,176', 1.75, q], ['214,228,255', 1.45, 1 - q], ['255,232,176', 1.45, q]]) glow(x, y, r * z, b, c); if (q > 0.01) dashes(x, y, r * 1.36, r * 1.2, 4, q, n * 40, '92,48,20', 1, 1.7); });
    },
    among({ s, now }) {
      dusk(136, 0.12); const k = ramp(s, 0.4, 5); glow(200, 190, 60 + 190 * k, 0.95 * k, GOLD); glow(200, 190, 26 + 60 * k, k, CORE); for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU + 0.17, x = 200 + Math.cos(t) * 178, y = 196 + Math.sin(t) * 46; if (y < 208) longTent(x, y - 4, 0.72, 0.4 + 0.6 * k); } for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU, r = 1 + RND[n] * 0.35, x = 200 + Math.cos(t) * 104 * r, y = 206 + Math.sin(t) * 34 * r; light(lerp(x + Math.cos(t) * 60, x, k), lerp(y + Math.sin(t) * 26, y, k), 4.8, k > 0.7 && n % 2 ? WARM : LAMP, 1); }
    },
    allknow({ s, now }) {
      const k = ramp(s, 1.6, 6); sky(1 - 0.5 * k); K.dawn(0.5 * k); K.hills(140, L, R, 0.8); T.earth(142, '#2b2839', SAND, 0.5); glow(200, 60, 360, 0.75 * k, GOLD); L1.village(330, 158, 0.5, 0.3 + 0.7 * k, now, 0.2); L1.village(60, 158, 0.42, 0.3 + 0.7 * k, now, 0.6); const S = [2.8, 4, 5.4, 7, 9, 11.4]; for (let r = 0; r < 4; r++) for (let n = 0; n < 15; n++) { const x = -190 + n * 56 + (r % 2) * 26 + (RND[n + r * 20] - 0.5) * 24, y = 176 + r * 24 + (RND[n + r * 20 + 100] - 0.5) * 10, z = S[Math.floor(RND[n + r * 20 + 200] * 6)], q = ramp(k, RND[n + r * 20 + 300] * 0.5, 0.5 + RND[n + r * 20 + 300] * 0.5); light(x, y, z, LAMP, 1 - 0.8 * q); if (q > 0) { glow(x, y, z * 6, 0.6 * q, GOLD); light(x, y, z, WARM, q); } }
    },
    wiped({ s, now }) {
      dusk(168, 0.26); const k = ramp(s, 0.6, 6.4);
      // 三块记着账的泥板摆在石头上；一片光从右往左过去，记着的一行行抹平
      P.rock(204, 226, 350, 48); const X = lerp(384, 20, k); [[84, 180, -0.05], [204, 170, 0.02], [322, 182, 0.04]].forEach(([x, y, r], m) => at(x, y, r, () => { g.scale(1.2, 0.72); const S = (d) => { T.shape([[-42, -40 + d], [-36, -54 + d, -14, -52 + d], [10, -56 + d, 30, -51 + d], [44, -48 + d, 42, -26 + d], [46, 6 + d, 41, 34 + d], [38, 50 + d, 16, 48 + d], [-10, 53 + d, -30, 48 + d], [-45, 44 + d, -42, 20 + d], [-47, -8 + d, -42, -40 + d]]); g.closePath(); }; S(9); fill('#3a2a28'); ink('240,196,140', 0.7, 1.2); S(0); fill('#6a4e3c'); ink('240,196,140', 1, 1.7); for (let n = 0; n < 14; n++) { const u = -32 + RND[n + m * 20] * 62, v = -42 + RND[n + m * 20 + 60] * 80; seg(u, v, u + 4, v + 1, '240,196,140', 0.35, 0.9); } g.save(); g.beginPath(); g.rect(-60, -60, cl((X - x + 60) / 120) * 120, 120); g.clip(); write(33, -40, 64, 80, 1, '34,16,16', 1, { rows: 6, lw: 2.8, seed: 9 + m * 31 }); write(32, -41, 64, 80, 1, '240,140,112', 0.95, { rows: 6, lw: 1.3, seed: 9 + m * 31 }); g.restore(); })); if (k > 0 && k < 1) glow(X, 134, 90, 0.95, GOLD); glow(200, 130, 200, 0.55 * ramp(s, 5, 7), GOLD); folk([[36, 250, 1], [70, 262, 2], [112, 252, 3], [156, 264, 4], [206, 254, 1], [252, 264, 2], [300, 252, 3], [346, 262, 5]], now, 0.6 + 0.4 * k, 5.2);
    },
    fading({ s, now }) {
      const k = ramp(s, 0.4, 7), d = 1 - k; sky(1); K.dawn(0.4 * d + 0.12); T.far(136, 0.7); T.earth(142, '#2b2438', SAND, 0.55); light(lerp(60, 40, k), lerp(116, 160, k), 12, '236,150,90', 1 - k); const V = view({ x: 128, y: 226, k: 7.4 }), W = view({ x: 292, y: 118, k: 5.6 }); skyTent(W, 0.35 + 0.65 * k, now); fade(1 - 0.78 * k, () => shrine(V, now, { screen: 1 - 0.5 * k })); for (let n = 0; n < 60; n++) { const t = (now * 0.16 + RND[n]) % 1, [x, y] = V(RND[n + 100] * 30, RND[n + 200] * 10, RND[n + 300] * 11); ell(x - t * 60, y - Math.sin(t * 2) * 16, 1.8, 1.5); fill(`rgba(214,180,150,${0.85 * k * Math.sin(Math.PI * t)})`); } folk([[238, 250, 1], [270, 258, 2], [304, 248, 3], [336, 258, 4], [364, 246, 5]], now, 1, 5); jesus(290, 222, 7, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
