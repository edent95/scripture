// 《奥义书》第 1 章（伊莎奥义书）故事版的画面，也是这部书四章共用的布景（upa：自我的金光、老师、学生、牛、大雁、祭坛、路……）。
// 从头到尾同一套说法：自我 / 梵 = 一团金光（me），不管在天上、在人里、在牛里，都是同一种；人 = 蓝白光（stu），认出自我的人中间亮起一点金；
// 老师 = 橙；天神 = 白；不认识自我 = 黑雾；不写字、不画「唵」的符号。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, FIRE, JADE, RND, tools } from './legacy/lotus-sutra-2.js';

export const GURU = '244,158,84', DEVA = '244,246,255', CLAY = '226,160,110';
export const BEATS = [
  { at: '都该让主宰住满', set: 'fill', dur: 7, p: { on: 1 } },
  { at: '财富到底是谁的呢', set: 'release', dur: 6, p: { on: 1 } },
  { at: '就一边做事', set: 'field', dur: 7.5, p: { on: 1 } },
  { at: '行为不会沾到人身上', set: 'mud', dur: 6, p: { on: 1 } },
  { at: '凡是杀害自我的人', set: 'dark', dur: 7, p: { on: 1 } },
  { at: '诸神追不上它', set: 'chase', dur: 7, p: { on: 1 } },
  { at: '却超过了其他奔跑的东西', set: 'race', dur: 6.5, p: { on: 1 } },
  { at: '风把水安放在它里面', set: 'wind', dur: 7, p: { on: 1 } },
  { at: '它在远处，它又在近旁', set: 'near', dur: 6, p: { on: 1 } },
  { at: '它又在这一切的外面', set: 'jar', dur: 6, p: { on: 1 } },
  { at: '又在一切众生里看见自我', set: 'beings', dur: 7, p: { on: 1 } },
  { at: '还有什么忧伤', set: 'one', dur: 6.5, p: { on: 1 } },
  { at: '没有伤口的', set: 'thorns', dur: 6.5, p: { on: 1 } },
  { at: '安排好了万事万物', set: 'order', dur: 7, p: { on: 1 } },
  { at: '崇奉无明的人', set: 'twodark', dur: 7, p: { on: 1 } },
  { at: '给我们讲解过这件事', set: 'wise', dur: 6, p: { on: 1 } },
  { at: '靠无明渡过死亡', set: 'ferry', dur: 8, p: { on: 1 } },
  { at: '崇奉『不生成』的人', set: 'seed', dur: 7, p: { on: 1 } },
  { at: '靠毁灭渡过死亡', set: 'ash', dur: 8, p: { on: 1 } },
  { at: '被一个金色的盘子盖住了', set: 'dish', dur: 5.5, p: { cover: 1 } },
  { at: '请你把它揭开', set: 'dish', dur: 6, p: { cover: 1, lift: 1 } },
  { at: '把你的光芒收拢', set: 'dish', dur: 6, p: { cover: 1, lift: 1, calm: 1 } },
  { at: '我就是他', set: 'dish', dur: 6, p: { cover: 1, lift: 1, calm: 1, same: 1 } },
  { at: '回到不死的风里', set: 'pyre', dur: 7.5, p: { on: 1 } },
  { at: '记住做过的事', set: 'recall', dur: 7, p: { on: 1 } },
  { at: '你知道一切道路', set: 'agni', dur: 7, p: { on: 1 } },
  { at: '弯弯曲曲的罪过', set: 'crooked', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.dish = { cover: 0, lift: 0, calm: 0, same: 0 };

/** 四章共用。每一幕开头先设 U.now = now */
export const upa = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const U = tools(K), { glow, veil, flame, sh } = U;
  /** 自我 / 梵：一团金光。k 大小 */
  const me = (x, y, k = 1, a = 1) => { if (a <= 0.01) return; glow(x, y, 74 * k, GOLD, 0.42 * a); glow(x, y, 30 * k, '255,232,176', 0.5 * a); light(x, y, 8 * k * (1 + 0.04 * Math.sin(U.now * 1.7)), GOLD, a); };
  /** 小一点的自我：住在众生里面的那一点 */
  const spark = (x, y, a = 1, r = 2.6) => { if (a <= 0.01) return; glow(x, y, r * 6, GOLD, 0.55 * a); ell(x, y, r, r); fill(`rgba(255,226,158,${cl(a)})`); };
  /** 人：蓝白光；core 认出里面的自我多少 */
  const stu = (x, y, r = 6, a = 1, core = 0) => { if (a <= 0.01) return; light(x, y, r, LAMP, a); if (core > 0.01) { glow(x, y, r * 4.4, GOLD, 0.6 * core * a); const q = g.createRadialGradient(x, y, 0, x, y, r * 1.02); q.addColorStop(0, `rgba(250,180,70,${cl(a * core)})`); q.addColorStop(0.45, `rgba(252,200,110,${cl(a * core * 0.85)})`); q.addColorStop(1, 'rgba(255,226,170,0)'); g.fillStyle = q; g.fillRect(x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); } };
  const guru = (x, y, r = 7, a = 1) => light(x, y, r, GURU, a);
  const mat = (x, y, w = 16) => { ell(x, y, w, w * 0.3); fill('#4a4030'); ink(GOLD, 0.6, 0.8); };
  const night = (y = 200, c = '#17303a', h = 1) => { sky(1); if (h) U.hills(y - 2, 0.8); U.ground(y, c); };
  /** 黑雾：一团团叠起来，往中间越来越黑 */
  const murk = (x, y, w, h, a, c = '3,5,12') => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(w, h); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.6, `rgba(${c},${cl(a * 0.86)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  /** 印度的瘤牛，头朝右，蹄子在 y=0，约 80 宽。thin 瘦（老牛），walk 走路的相位，down 低头 */
  const cow = (x, y, k, { thin = 0, a = 1, flip = 1, walk = 0, down = 0, body = '#6a5a5c', line = '236,214,190', soul = 0 } = {}) => { veil(a, () => at(x, y, 0, () => {
    g.scale(k * flip, k);
    for (const [lx, ph, far] of [[-22, 0, 1], [15, 2.4, 1], [-28, 3.1, 0], [21, 5.4, 0]]) { const w = walk ? Math.sin(walk + ph) * 5 : 0, up = walk ? Math.max(0, Math.cos(walk + ph)) * 3 : 0; for (const [c, lw] of [[line, thin ? 4.4 : 5.6], [far ? '58,48,54' : '100,84,86', thin ? 2.4 : 3.6]]) { path([[lx, -22], [lx + w * 0.4 + 1, -11 - up * 0.4], [lx + w, -up - 1]]); ink(c, 1, lw); } }
    g.beginPath(); g.moveTo(-36, -42); g.quadraticCurveTo(-45, -30, -41, -10); ink(line, 1, 1.4); ell(-41, -8, 2, 4); fill(`rgba(${line},0.95)`);
    g.beginPath(); g.moveTo(-36, -42); g.quadraticCurveTo(-24, thin ? -47 : -44, -6, thin ? -40 : -43); g.quadraticCurveTo(4, -44, 8, -47); g.bezierCurveTo(8, -60, 22, -60, 23, -48); g.lineTo(34, -44); g.lineTo(33, -26); g.quadraticCurveTo(24, -18, 12, thin ? -22 : -17); g.quadraticCurveTo(-8, thin ? -26 : -13, -30, -20); g.quadraticCurveTo(-40, -28, -36, -42); g.closePath(); fill(body); ink(line, 1, 1.5);
    if (thin) for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-16 + n * 5.4, -39); g.quadraticCurveTo(-11 + n * 5.4, -32, -14 + n * 5.4, -25); ink(line, 0.75, 1.1); }
    if (thin) { g.beginPath(); g.moveTo(-34, -38); g.quadraticCurveTo(-26, -36, -26, -26); ink(line, 0.7, 1.1); }
    at(30, -38, down, () => { g.beginPath(); g.moveTo(-4, -8); g.quadraticCurveTo(8, -13, 16, -13); g.quadraticCurveTo(25, -10, 31, 1); g.quadraticCurveTo(32, 7, 26, 7); g.quadraticCurveTo(16, 5, 10, 7); g.quadraticCurveTo(6, 22, -1, 24); g.closePath(); fill(body); ink(line, 1, 1.5); for (const [u, w] of [[15, 1], [10, 0.7]]) { g.beginPath(); g.moveTo(u, -12); g.bezierCurveTo(u + 9, -18, u + 7, -30, u - 1, -34); ink(BODHI, w, 2.2); } g.beginPath(); g.moveTo(9, -9); g.quadraticCurveTo(-1, -9, -4, -1); g.quadraticCurveTo(6, 0, 9, -9); fill('#4a3c40'); ink(line, 0.95, 1); ell(19, -5, 1.4, 1.4); fill('#120c10'); });
    if (soul > 0.01) spark(-4, -31, soul, 4);
  })); };
  /** 大雁，头朝右，张着翅膀飞 */
  const goose = (x, y, k, t = U.now * 5, a = 1, soul = 0) => veil(a, () => at(x, y, -0.08, () => { g.scale(k, k); const w = Math.sin(t) * 14; sh('M-22 2 C-12 -7 6 -8 14 -4 C24 -5 34 -11 43 -13 C48 -13 48 -8 43 -8 C35 -5 25 1 14 5 C4 10 -12 9 -22 2 Z'); fill('#aab4d2'); ink(DEVA, 1, 1.2); seg(46, -11, 52, -10, FIRE, 1, 2.4); seg(38, -12, 36, -7.6, '50,56,84', 1, 1.6); seg(42, -12.8, 40.4, -8.6, '50,56,84', 1, 1.5); path([[-22, 2], [-34, -2], [-32, 5]]); g.closePath(); fill('#aab4d2'); ink(DEVA, 1, 1);
    for (const e of [1, 0]) { g.beginPath(); g.moveTo(8, -4); g.quadraticCurveTo(0, -14 - w * 0.7, -16 - e * 6, -22 - w); g.quadraticCurveTo(-18, -8 - w * 0.3, -8, -2); g.closePath(); fill(e ? '#6a7598' : '#c4cde8'); ink(DEVA, 1, 1.1); if (!e) for (let n = 1; n < 4; n++) { g.beginPath(); g.moveTo(5 - n * 3, -4); g.quadraticCurveTo(-4 - n * 2, -12 - w * 0.5, -14 - n, -18 - w + n * 3); ink('90,100,140', 0.8, 0.8); } } if (soul > 0.01) spark(6, 0, soul, 3); }));
  /** 陶罐，罐底在 (x, y) */
  const pot = (x, y, h, { a = 1, c = '#7a4a36', soul = 0, tilt = 0 } = {}) => veil(a, () => at(x, y, tilt, () => { g.scale(h / 40, h / 40); sh('M-8 -40 L8 -40 L6 -34 C24 -28 22 -4 8 0 L-8 0 C-22 -4 -24 -28 -6 -34 Z'); fill(c); ink(CLAY, 1, 1.4); ell(0, -40, 9, 2.4); fill('#24141a'); ink(CLAY, 1, 1.2); for (const v of [-24, -20]) { g.beginPath(); g.moveTo(-17, v); g.quadraticCurveTo(0, v + 5, 17, v); ink(CLAY, 0.65, 1); } if (soul > 0.01) spark(0, -16, soul, 4); }));
  /** 一条绳：两股绞在一起。sag 垂多少 */
  const rope = (x0, y0, x1, y1, sag = 0, a = 1, w = 3.4) => { if (a <= 0.01) return; const f = (t) => [lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(Math.PI * t) * sag], P = Array.from({ length: 21 }, (_, n) => f(n / 20)); path(P); ink('96,74,52', a, w); const m = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 6)); for (let n = 0; n < m; n++) { const [x, y] = f((n + 0.5) / m); seg(x - 1.7, y + w * 0.4, x + 1.7, y - w * 0.4, '214,178,120', a * 0.9, 0.9); } };
  /** 沿着一串点的平滑曲线上的一点 */
  const along = (P, t) => { const n = P.length - 1, i = Math.min(n - 1, Math.floor(cl(t) * n)), u = cl(t) * n - i, p = (k) => P[Math.max(0, Math.min(n, k))], f = (d) => 0.5 * (2 * p(i)[d] + (p(i + 1)[d] - p(i - 1)[d]) * u + (2 * p(i - 1)[d] - 5 * p(i)[d] + 4 * p(i + 1)[d] - p(i + 2)[d]) * u * u + (3 * p(i)[d] - p(i - 1)[d] - 3 * p(i + 1)[d] + p(i + 2)[d]) * u * u * u); return [f(0), f(1)]; };
  /** 一条土路，近宽远窄：w0 起点宽，w1 终点宽 */
  const road = (P, w0 = 26, w1 = 4, c = '#5a4a40', a = 1, line = CLAY) => { const A = [], B = []; for (let n = 0; n <= 40; n++) { const t = n / 40, [x, y] = along(P, t), [u, v] = along(P, Math.min(1, t + 0.01)), [p, q] = along(P, Math.max(0, t - 0.01)), l = Math.hypot(u - p, v - q) || 1, w = lerp(w0, w1, t) / 2, ax = Math.abs((v - q) / l), ay = (u - p) / l; A.push([x - Math.sign(v - q || 1) * ax * w, y + ay * w * 0.4]); B.push([x + Math.sign(v - q || 1) * ax * w, y - ay * w * 0.4]); } veil(a, () => { path([...A, ...B.reverse()]); g.closePath(); fill(c); path(A); ink(line, 0.6, 1); path(B); ink(line, 0.6, 1); }); };
  /** 用土砖砌的祭坛，低而宽，上面烧着火。lit 火多大 */
  const altar = (x, y, k, lit = 1, rows = 3, laid = 1) => at(x, y, 0, () => { g.scale(k, k); let i = 0; const all = rows * 7; for (let r = 0; r < rows; r++) for (let n = 0; n < 7; n++) { if (i++ >= all * laid) continue; const w = 15.4, u = (n - 3.5) * w + (r % 2 ? 4 : -2) + RND[r * 7 + n] * 1.5; g.beginPath(); g.rect(u, -(r + 1) * 9, w - 1, 8.4 - RND[n + r * 9] * 0.8); fill(['#7a4a38', '#8a5640', '#6c4236'][(n * 2 + r) % 3]); ink(CLAY, 0.9, 0.9); } if (lit > 0.02) { glow(0, -rows * 9 - 14, 74, FIRE, 0.5 * lit); for (const [u, h] of [[-26, 22], [-13, 32], [2, 42], [15, 31], [27, 20]]) flame(u, -rows * 9 + 1, h * lit); for (const u of [-18, 4, 20]) at(u, -rows * 9, u * 0.02, () => { g.beginPath(); g.roundRect(-13, -4, 26, 4.4, 2); fill('#4a3026'); ink(CLAY, 0.9, 0.8); }); } });
  const bramble = (x, y, k, a = 1) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); for (let m = 0; m < 5; m++) { const e = m % 2 ? 1 : -1, z = RND[m + Math.abs(Math.round(x)) % 200], P = [[m * 5 - 10, 0], [e * (10 + m * 6), -16 - z * 12], [e * (30 + z * 16), -34 - m * 5], [e * (54 + z * 14), -26 - z * 34]]; const pts = Array.from({ length: 17 }, (_, n) => along(P, n / 16)); path(pts); ink('122,96,78', 1, 2.6 - m * 0.2); for (let n = 1; n < 16; n++) { const [u, v] = pts[n], d = n % 2 ? 1 : -1; path([[u, v - 1.4], [u + d * 6, v - 4], [u, v + 1.4]]); g.closePath(); fill('#a88a6c'); if (n % 4 === 1) { ell(u - d * 4, v - 2, 4, 1.8, d * 0.6); fill('#3c6a4c'); ink(JADE, 0.7, 0.7); } } } }));
  /** 太阳：圆盘加一圈短光芒；和自我的金光不同，是橙色的 */
  const sun = (x, y, r = 14, a = 1, rays = 1) => { if (a <= 0.01) return; glow(x, y, r * 4.4, FIRE, 0.4 * a); U.rays(x, y, r + 4, r + 4 + 11 * rays, 16, FIRE, 0.9 * a * rays, 1.6); veil(a, () => { ell(x, y, r, r); fill('#f0a050'); ink('255,214,140', 1, 1.3); }); };
  const river = (P, w0, w1, a = 1) => { road(P, w0, w1, '#28508a', a, '150,196,240'); for (let n = 0; n < 10; n++) { const t = ((U.now * 0.05 + n / 10) % 1), [x, y] = along(P, 1 - t), w = lerp(w0, w1, 1 - t) * 0.22; seg(x - w, y, x + w, y, LAMP, 0.7 * a * Math.sin(Math.PI * t), 1); } };
  /** 一串脚印，沿路留下 */
  const steps = (P, t0, t1, a = 0.7, c = PALE) => { for (let t = t0, n = 0; t < t1; t += 0.045, n++) { const [x, y] = along(P, t); ell(x + (n % 2 ? 2.6 : -2.6), y + (n % 2 ? 1.6 : -1.6), 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  /** 一小船，独木挖成 */
  const canoe = (x, y, k = 1) => at(x, y, Math.sin(U.now * 1.1) * 0.02, () => { g.scale(k, k); sh('M-40 -10 C-26 -3 26 -3 42 -13 C36 6 22 9 0 9 C-22 9 -36 5 -40 -10 Z'); fill('#6a4632'); ink(CLAY, 1, 1.4); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(-32 + n * 3, -3 + n * 3.6); g.quadraticCurveTo(0, 3 + n * 3, 32 - n * 3, -4 + n * 3.6); ink(CLAY, 0.45, 0.8); } });
  /** 说话：散开飘过去的小光点 */
  const words = (x0, y0, x1, y1, k, c = GURU, bow = 24) => { for (let n = 0; n < 14; n++) { const t = (U.now * 0.22 + n / 14) % 1; if (t > k) continue; ell(lerp(x0, x1, t) + Math.sin(n * 5) * 5, lerp(y0, y1, t) - Math.sin(Math.PI * t) * (bow + (n % 4) * 5), 1.5, 1.5); fill(`rgba(${c},${0.9 * Math.sin(Math.PI * t)})`); } };
  /** 圆顶草屋：弯的茅草顶一直垂到矮泥墙上 */
  const hut = (x, y, k, a = 1, lit = 0.6) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); sh('M-19 0 L-20 -16 L20 -16 L19 0 Z'); fill('#5a4238'); ink(CLAY, 0.9, 1); for (let n = 0; n < 4; n++) seg(-17 + (n > 1 ? 12 + n * 6.6 : n * 6.6), -14, -17 + (n > 1 ? 12 + n * 6.6 : n * 6.6), -1, CLAY, 0.3, 0.7); sh('M-6 0 L-6 -14 L6 -14 L6 0 Z'); fill('#160f16'); fill(`rgba(255,214,140,${cl(lit)})`); ink(CLAY, 0.9, 0.9); sh('M-28 -11 C-27 -32 -13 -44 0 -45 C13 -44 27 -32 28 -11 C20 -15 10 -15 6 -14 L-6 -14 C-10 -15 -20 -15 -28 -11 Z'); fill('#80683a'); ink(GOLD, 0.95, 1.1); for (let n = -5; n <= 5; n++) { g.beginPath(); g.moveTo(n * 1.2, -44); g.quadraticCurveTo(n * 4.4, -36, n * 5, -15); ink('220,186,110', 0.45, 0.8); } for (const v of [-24, -34]) { g.beginPath(); g.moveTo(v < -30 ? -20 : -26, v + 2); g.quadraticCurveTo(0, v + 5, v < -30 ? 20 : 26, v + 2); ink('90,66,36', 0.8, 1); } }));
  return Object.assign(U, { hut, me, spark, stu, guru, mat, night, murk, cow, goose, pot, rope, along, road, altar, bramble, sun, river, steps, canoe, words });
};

const sets = (K) => {
  const { g, at, clouds, ell, fill, horse, ink, light, moon, path, ring, seg, sky } = K;
  const U = upa(K), { along, altar, bramble, canoe, cow, crag, flame, glow, goose, grass, ground, guru, hills, hut, mat, me, murk, night, pot, river, road, rope, spark, steps, stu, sun, tree, veil, words } = U;
  const go = (now) => { U.now = now; };
  return {
    // 会动的东西一样样被金光住满：树、鸟、牛、河、屋子
    fill({ s, now }) {
      go(now); night(170, '#1a3a38'); grass(180, 214, 70); const t = (n) => ramp(s, 0.3 + n * 0.95, 1.7 + n * 0.95);
      river([[-420, 262], [-120, 250], [80, 262], [250, 250], [460, 264], [820, 252]], 44, 44); if (t(3) > 0) for (let n = 0; n < 16; n++) { const x = L + ((n * 78 + now * 22) % 1240); spark(x, 254 + Math.sin(n * 2) * 7, t(3), 1.8); }
      glow(200, 110, 260, GOLD, 0.2 * t(4)); glow(76, 130, 74, GOLD, 0.5 * t(0)); tree(76, 212, 1.05, { lean: Math.sin(now * 0.8) * 0.015 }); spark(76, 122, t(0), 5);
      for (const [x, y, k] of [[210, 66, 0.95], [282, 92, 0.75], [150, 40, 0.6]]) goose(x + s * 5, y, k, now * 5 + x, 1, t(1)); glow(212, 206, 64, GOLD, 0.4 * t(2)); cow(200 + s * 3, 228, 1, { walk: now * 2.4, soul: t(2) }); glow(338, 190, 64, GOLD, 0.5 * t(4)); hut(338, 216, 1.25, 1, 0.15 + 0.85 * t(4)); spark(338, 206, t(4), 3.4);
    },
    // 用绳子拴住的东西，松开手；东西还在，反而都亮了
    release({ s, now }) {
      go(now); night(188, '#1c3036'); const t = ramp(s, 1.6, 3.6), lit = ramp(s, 3, 5.4), x = 200, y = 214 - 6 * lit;
      hut(52, 200, 1.4, 1, 0.1 + 0.8 * lit); glow(52, 178, 60, GOLD, 0.5 * lit); glow(332, 200, 66, GOLD, 0.45 * lit); cow(326, 224, 1.05, { flip: -1, down: 0.25 }); glow(118, 240, 50, GOLD, 0.5 * lit); for (const [u, h] of [[104, 40], [128, 34], [146, 26]]) pot(u, 254, h); // 屋子、牛、装粮食的罐子
      for (const [u, v, d] of [[70, 184, -1], [294, 186, 1], [126, 224, -1]]) { const hx = lerp(x + d * 9, lerp(u, x, 0.62), t), hy = lerp(y, 246, t); rope(u, v, hx, hy, lerp(-1, 14, t)); if (t < 0.4) seg(hx, hy, x, y, CLAY, 1 - t * 2.5, 2.6); }
      glow(x, y, 60 + 40 * lit, lit > 0.5 ? GOLD : LAMP, 0.35); stu(x, y, 9, 1, lit);
    },
    // 一边做事一边老：太阳来来去去，庄稼一茬茬，小树长成大树
    field({ s, now }) {
      go(now); const d = s / 7.5, q = (s * 0.42) % 1; night(176, '#2a3a2e'); sun(lerp(-30, 430, q), 150 - Math.sin(Math.PI * q) * 116, 13, 1); tree(344, 190, lerp(0.16, 1.2, d), { fruit: d > 0.6 ? 0.3 : 0 }); hut(48, 184, 1, 1, 0.7);
      for (let r = 0; r < 4; r++) { const y = 204 + r * 21; const P = []; for (let x = L; x <= R; x += 20) P.push([x, y + Math.sin(x * 0.03 + r) * 2]); path(P); ink('70,52,44', 1, 9); path(P.map(([a, b]) => [a, b - 4])); ink(CLAY, 0.45, 1); }
      const X = lerp(70, 300, cl(d)), Y = 224; for (let r = 0; r < 4; r++) for (let n = 0; n < 60; n++) { const x = -380 + n * 20 + r * 6; if (x > 318 && r === 0) continue; const h = 15 * cl((X - x) / 60 + 0.05) * (0.8 + 0.4 * RND[n + r * 60]); if (h < 1.5) continue; const y = 201 + r * 21, w = Math.sin(now * 1.3 + x) * 1.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); ink(JADE, 0.9, 1.3); if (h > 9) for (let m = 0; m < 3; m++) { ell(x + w + (m % 2 ? 1.6 : -1.6), y - h + m * 2.8, 1.3, 2); fill(`rgba(${GOLD},0.95)`); } }
      const w = Math.sin(s * 5) * 0.35; seg(X + 4, Y - 2, X + 22 + w * 8, Y + 9 + w * 10, CLAY, 1, 2.6); path([[X + 19 + w * 8, Y + 8 + w * 10], [X + 28 + w * 8, Y + 9 + w * 10], [X + 25 + w * 8, Y + 17 + w * 10]]); g.closePath(); fill('#8a7a70'); ink(BODHI, 1, 1); stu(X, Y - 4, 8, 1, 0.25);
    },
    // 在烂泥里干活，泥溅上来，滑下去，一点也不沾
    mud({ s, now }) {
      go(now); sky(1); hills(164, 0.8); ground(170, '#33291f', 0.05); for (let r = 0; r < 5; r++) for (let n = 0; n < 34; n++) { const x = L + n * 37 + r * 15, y = 184 + r * 21; ell(x, y, 13, 2.4); fill('rgba(110,130,150,0.22)'); if (Math.abs(x - 180) < 86 && r > 1) continue; for (const d of [-3, 0, 3]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d, y - 8, x + d * 2.2 + Math.sin(now + x), y - 13); ink(JADE, 0.85, 1.2); } }
      const x = lerp(130, 236, ramp(s, 0, 5)), y = 178; for (let n = 0; n < 6; n++) { const u = 124 + n * 18; if (u < x - 12) { ell(u, 226 + (n % 2) * 7, 6, 2.6); fill('#1a120e'); } }
      { const w = Math.sin(s * 4) * 0.3 * (s < 6 ? 1 : 0); seg(x + 6, y + 4, x + 52 + w * 6, y + 50 + w * 16, CLAY, 1, 3.4); path([[x + 46 + w * 6, y + 50 + w * 16], [x + 62 + w * 6, y + 47 + w * 16], [x + 60 + w * 6, y + 63 + w * 16]]); g.closePath(); fill('#8a7a70'); ink(BODHI, 1, 1.2); } glow(x, y, 84, GOLD, 0.3); stu(x, y, 15, 1, 0.75);
      for (let n = 0; n < 20; n++) { const b = 0.2 + RND[n + 7] * 1.6, a = -Math.PI * (0.08 + 0.84 * RND[n + 30]), k = ramp(s, b, b + 0.8), f = ramp(s, b + 1.1, b + 3), r = 24, sx = x + Math.cos(a) * 80, sy = 242; let px = lerp(sx, x + Math.cos(a) * r, k), py = lerp(sy, y + Math.sin(a) * r, k) - Math.sin(Math.PI * k) * 20; if (k <= 0) continue; const aa = a + (Math.cos(a) > 0 ? 1 : -1) * f * (Math.abs(a + Math.PI / 2) + 0.4); if (k >= 1) { px = x + Math.cos(a) * lerp(r, 34, f); py = lerp(y + Math.sin(a) * r, 243 + RND[n] * 12, f * f); } void aa; ell(px, py, lerp(3.6 + RND[n] * 2.4, 12, f), lerp(4.2 + RND[n + 3] * 3, 2.4, f)); fill(f > 0.9 ? '#4e3a28' : '#7a5638'); if (f < 0.9) ink('176,128,88', 0.9, 1); }
    },
    // 把里面那点金光用土盖住的人，走进黑里
    dark({ s, now }) {
      go(now); night(196, '#1a2234'); const c = ramp(s, 0.6, 2.4), w = ramp(s, 2.6, 6.2), x = lerp(92, 262, w), y = 214;
      hut(20, 206, 1.1, 1, 0.5 * (1 - w)); ell(112, 246, 27, 15); fill('#0c0a10'); ink(CLAY, 0.7, 1.1); glow(112, 246, 60, GOLD, 0.8 * (1 - 0.85 * c)); light(112, 246, 7, GOLD, 1 - c); murk(430, 160, 330, 250, 1); murk(330, 190, 190, 150, ramp(s, 0.5, 5)); murk(150, 190, 260, 190, 0.86 * w);
      for (const [u, v, d] of [[330, 178, 0], [376, 224, 1], [296, 250, 2], [440, 190, 3]]) light(u + Math.sin(now * 0.7 + d) * 9, v + Math.cos(now * 0.5 + d) * 4, 4.4, PALE, 0.5); // 别的人在里面摸着走
      stu(x, y, 10, lerp(1, 0.75, w));
      for (let n = 0; n < 13; n++) { const k = ramp(s, 0.3 + n * 0.13, 1 + n * 0.13); if (k <= 0) continue; const a = n * 2.4, r = Math.sqrt(n / 13), u = lerp(76, 112 + Math.cos(a) * r * 25, k), v = lerp(236, 245 + Math.sin(a) * r * 12, k) - Math.sin(Math.PI * k) * 34; at(u, v, n, () => { g.scale(1.6, 1.4); path([[-6, -3], [1, -5], [6, 0], [2, 5], [-5, 3]]); g.closePath(); fill(n % 2 ? '#3c2e2a' : '#54403a'); ink('150,116,94', 0.9 - 0.4 * w, 0.9); }); }
    },
    // 天神们从一座山追到另一座山，每次到了，它都已经在那里
    chase({ s, now }) {
      go(now); sky(1); hills(214, 0.9); const P = [[60, 118], [200, 74], [340, 106]]; crag(-120, 250, 170, 120); crag(530, 250, 190, 130); P.forEach(([x, y], n) => crag(x + 4, 250, 150, 250 - y, ['#2a2c48', '#34365a', '#2c2f4e'][n])); ground(248, '#18283a');
      const X = lerp(-20, 276, cl(s / 6.6)); P.forEach(([x, y], n) => { const on = cl((X - x + 150) / 46); me(x, y - 14, 0.9, on * (X > x + 20 ? 0.62 : 1)); });
      for (let n = 0; n < 4; n++) { const x = X - n * 27 - (n % 2) * 6, u = cl((x + 20) / 380), y = 132 - Math.sin(u * Math.PI) * 62 + (n % 2) * 22 + Math.sin(now * 3 + n) * 3; for (const d of [-3, 0, 3]) { g.beginPath(); g.moveTo(x - 4, y + d); g.quadraticCurveTo(x - 18, y + d * 1.4 + 2, x - 34 - Math.abs(d) * -2, y + d * 2 + 6); ink(DEVA, 0.5, 1.2); } light(x, y, 6.4, DEVA, 1); }
    },
    // 马跑、鸟飞、风刮，累得停下了；它一直静静地在前头
    race({ s, now }) {
      go(now); night(178, '#26333a'); const k = ramp(s, 0, 5.6), run = s < 5 ? s * 9 : 45; me(330, 92, 1.15 + 0.12 * k); crag(334, 180, 130, 66, '#34365a');
      for (let n = 0; n < 6; n++) { const x = lerp(-240, 120, k) + n * 50, y = 60 + n * 14, a = 0.75 * (1 - ramp(s, 4.6, 6.2)); g.beginPath(); g.moveTo(x - 130, y + 6); g.bezierCurveTo(x - 80, y - 10, x - 40, y + 12, x, y); ink(PALE, a, 1.3); }
      for (const [d, y, z] of [[0, 32, 0.7], [-48, 54, 0.6]]) goose(lerp(20, 218, k) + d, y + 30, z, now * 6);
      for (const [d, y, z] of [[-6, 212, 1.15], [-88, 246, 1.5]]) { const x = lerp(10, 226, k) + d; if (s < 5.6) for (let n = 0; n < 6; n++) { ell(x - 40 * z - n * 9, y - 3 - RND[n] * 7, 5 - n * 0.5, 3); fill(`rgba(190,176,160,${0.4 - n * 0.06})`); } horse(x, y, z, run + d, 1, ['#aab8dc', DEVA, '34,48,84']); }
    },
    // 风把云推来，雨落下，河流动，全在一团大金光里
    wind({ s, now }) {
      go(now); sky(0.8); const t = ramp(s, 0.2, 3), r = ramp(s, 2.4, 4), f = ramp(s, 3.4, 6.4); glow(200, 130, 250, GOLD, 0.5); hills(196, 0.9); crag(70, 206, 150, 108, '#34365a'); crag(338, 206, 130, 86, '#30335a'); ground(202, '#1c3a3c');
      river([[-420, 270], [40, 264], [200, 246], [360, 262], [820, 268]], 10 + 38 * f, 10 + 38 * f); const cx = lerp(-150, 0, t);
      if (r > 0) for (let n = 0; n < 60; n++) { const q = (now * 0.8 + RND[n]) % 1, x = 90 + RND[n + 60] * 230, y = 84 + q * 168; seg(x, y, x - 2, y + 9, '150,196,240', r * 0.85, 1.3); }
      for (const [x, y, w] of [[120, 72, 36], [184, 56, 46], [252, 66, 42], [306, 78, 30]]) { for (const [dx, dy, k] of [[-0.8, 5, 0.6], [0.8, 6, 0.6], [0, 0, 1]]) { ell(x + cx + dx * w, y + dy, w * k, w * k * 0.5); fill('#3a4a74'); ink(LAMP, 0.6, 1); } }
      for (let n = 0; n < 8; n++) { const y = 34 + n * 12, q = (now * 0.4 + RND[n]) % 1, x = lerp(-160, 320, q); g.beginPath(); g.moveTo(x - 90, y + 4); g.bezierCurveTo(x - 50, y - 8, x - 20, y + 8, x + 20, y - 2); ink(DEVA, 0.75 * Math.sin(Math.PI * q), 1.4); }
    },
    // 远处山顶上的，和近处人心里的，是同一点光
    near({ s, now }) {
      go(now); sky(1); hills(166, 0.9); crag(316, 176, 170, 110, '#30335a'); ground(172, '#1c3038'); grass(188, 250, 90); road([[116, 262], [150, 226], [236, 206], [262, 186], [312, 166]], 34, 4); const a = ramp(s, 0, 1.2), t = ramp(s, 2.2, 4.4);
      me(311, 58, 0.62, a); hut(56, 222, 1.7, 1, 0.3 + 0.5 * t); const [x, y] = [138, 226]; glow(x, y, 86 * t + 4, GOLD, 0.45 * t); stu(x, y, 12, 1, t);
    },
    // 罐子里面有它，罐子外面也有它
    jar({ s, now }) {
      go(now); night(216, '#1c2c38'); const i = ramp(s, 0.2, 2), o = ramp(s, 2.6, 5.4), P = () => U.sh('M170 58 L230 58 L224 78 C296 98 290 214 226 236 L174 236 C110 214 104 98 176 78 Z');
      glow(200, 140, 330, GOLD, 0.7 * o); tree(-2, 226, 0.9); tree(398, 226, 0.95); for (const [x, y] of [[60, 60], [330, 70], [92, 196], [316, 200], [44, 130], [360, 138], [120, 34], [280, 30]]) spark(x + Math.sin(now + x) * 5, y + Math.cos(now * 0.8 + x) * 4, o, 3.4);
      P(); fill('#5a3a30'); g.save(); P(); g.clip(); glow(200, 156, 100, GOLD, i); glow(200, 156, 46, '255,232,176', 0.8 * i); for (const [x, y] of [[164, 130], [236, 146], [178, 200], [222, 198]]) spark(x + Math.sin(now + x) * 4, y, i, 3.4); g.restore(); light(200, 156, 9, GOLD, i); P(); ink(CLAY, 1, 2.6); ell(200, 58, 31, 6); fill('#24141a'); ink(CLAY, 1, 2); for (const v of [100, 108]) { g.beginPath(); g.moveTo(140, v); g.quadraticCurveTo(200, v + 14, 260, v); ink(CLAY, 0.7, 1.3); }
    },
    // 躲在树后的人，看见牛、鸟、别人里面都是同一点金，走过来了
    beings({ s, now }) {
      go(now); night(180, '#1a3a38'); grass(190, 260, 80); const t = (n) => ramp(s, 0.6 + n * 0.7, 1.8 + n * 0.7), w = ramp(s, 3.4, 6.2);
      glow(210, 150, 210, GOLD, 0.34 * w); goose(214 + s * 4, 78, 1.1, now * 5, 1, t(1)); cow(262, 226, 1.25, { flip: -1, down: 0.1, soul: t(0) }); for (const [x, y, n] of [[334, 204, 2], [362, 230, 2.4], [318, 250, 2.8]]) stu(x, y, 7, 1, t(n)); stu(lerp(48, 164, w), lerp(212, 226, w), 9, 1, t(3)); tree(66, 226, 1.25); spark(66, 116, t(2.4), 5);
    },
    // 一个个轮廓淡下去，光连成一片；人身边的雾散了
    one({ s, now }) {
      go(now); const t = ramp(s, 0.8, 5.4); night(180, '#1a3a38'); const out = 1 - 0.72 * t; glow(200, 150, 300, GOLD, 0.62 * t);
      tree(66, 226, 1.25, { a: out }); goose(232, 78, 1.1, now * 5, out); cow(262, 226, 1.25, { flip: -1, down: 0.1, a: out });
      const A = [[66, 118], [238, 78], [266, 188], [334, 204], [362, 230], [318, 250], [164, 226], [120, 60], [330, 110], [28, 180]]; A.forEach(([x, y], n) => { const X = lerp(x, 200, 0.3 * t), Y = lerp(y, 140, 0.3 * t); if (n > 2 && n < 7) light(X, Y, 8, LAMP, 1 - t); glow(X, Y, 30 + 66 * t, GOLD, 0.4); light(X, Y, 3 + 2.6 * t, GOLD, n > 6 ? t : 1); }); light(200, 140, 12, GOLD, t);
      for (let n = 0; n < 9; n++) { const a = n * 2.4, d = 26 + n * 4 + 150 * t; murk(164 + Math.cos(a) * d * 1.3, 220 + Math.sin(a) * d * 0.5, 56, 26, 0.8 * (1 - t), '60,66,96'); }
    },
    // 穿过荆棘和箭，什么也没伤到它
    thorns({ s, now }) {
      go(now); night(204, '#1c2836'); const x = lerp(46, 350, ramp(s, 0.2, 6)), y = 150 - Math.sin(ramp(s, 0.2, 6) * Math.PI) * 18; for (const [u, v, k] of [[-60, 214, 1.4], [120, 212, 1.5], [430, 214, 1.3], [276, 210, 1.2]]) bramble(u, v, k); me(x, y, 1.15); for (const [u, v, k] of [[92, 238, 1.6], [196, 246, 1.75], [300, 240, 1.6], [-20, 246, 1.4], [500, 240, 1.7]]) bramble(u, v, k, 0.94);
      for (let n = 0; n < 3; n++) { const q = ramp(s, 1.4 + n * 0.7, 2.7 + n * 0.7), X = lerp(430, -60, q), Y = 118 + n * 19; if (q > 0 && q < 1) at(X, Y, Math.PI - 0.02, () => { seg(-24, 0, 18, 0, CLAY, 1, 2); path([[18, -4], [31, 0], [18, 4]]); g.closePath(); fill('#b8c0d8'); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) seg(-22 + m * 4, 0, -27 + m * 4, e * 5, DEVA, 0.9, 1); }); } // 箭从中间飞过去，落不到什么上
    },
    // 日、月、山、河、季节，一样样放到位置上
    order({ s, now }) {
      go(now); sky(1); const t = (n) => ramp(s, 0.2 + n * 0.85, 1.5 + n * 0.85); hills(178, 0.9); ground(184, '#1a3638'); me(200, 96, 1.05 + 0.15 * t(5));
      const S = t(0), M = t(1); sun(lerp(200, 330, S), lerp(96, 58, S), 15 * S, S); moon(lerp(200, 72, M), lerp(96, 58, M), M); veil(t(2), () => { crag(112, 194, 120, 74 * Math.max(0.05, t(2)), '#34365a'); crag(296, 194, 150, 60 * Math.max(0.05, t(2)), '#30335a'); });
      river([[-420, 276], [60, 268], [170, 240], [226, 212], [240, 192]], 50 * t(3), 4 * t(3), t(3)); for (const [x, b, f, n] of [[40, 1, 0, 0], [126, 0, 0, 1], [282, 0, 1, 2], [366, 0, 0, 3]]) tree(x, 254 - (n % 3 ? 14 : 0), 0.72 * t(4 + n * 0.25), { bloom: b * 0.9, fruit: f * 0.6 }); // 开花、长叶、结果
    },
    // 两条路都走进黑里：不点灯的一条，点着灯的那条更黑
    twodark({ s, now }) {
      go(now); sky(0.8); hills(150, 0.7); ground(156, '#1e2638'); for (const e of [-1, 1]) road([[200 + e * 16, 280], [200 + e * 34, 240], [200 + e * 96, 204], [200 + e * 170, 172]], 50, 14, '#6e5a4c');
      const w = ramp(s, 0.2, 6); murk(-60, 150, 200, 130, 0.85); murk(-40, 150, 220, 130, 0.5 * w); murk(450, 140, 230, 170, 1, '0,0,2'); murk(410, 150, 170, 120, 0.3 + 0.7 * w, '0,0,2');
      for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const t = cl(0.08 + w * 0.86 - n * 0.15), [x, y] = along([[200 + e * 16, 272], [200 + e * 34, 236], [200 + e * 96, 200], [200 + e * 170, 168]], t), dim = 1 - (e < 0 ? 0.55 : 0.76) * cl((t - 0.35) * 1.8), r = lerp(7, 4, t); light(x, y - 4, r, LAMP, dim); if (e > 0) { flame(x + 11 * (1 - t * 0.4), y - 5, 12 * (1 - t * 0.45), dim); g.beginPath(); g.ellipse(x + 11 * (1 - t * 0.4), y - 4, 5 * (1 - t * 0.4), 2, 0, 0, Math.PI); fill('#8a5640'); } }
    },
    // 一位智者传一位智者，再讲给学生听
    wise({ s, now }) {
      go(now); night(178, '#1a3632'); grass(190, 262, 80); for (const [x, k] of [[-60, 1.1], [470, 1.2]]) tree(x, 210, k); tree(86, 206, 1.5); const t = (n) => ramp(s, 0.2 + n * 1.1, 1.5 + n * 1.1);
      for (const [x, y, r, n] of [[196, 176, 4, 0], [160, 194, 5.6, 1], [116, 216, 8.5, 2]]) { mat(x, y + r * 1.5, r * 2.3); guru(x, y, r, 0.25 + 0.75 * t(n)); glow(x, y, r * 8, GURU, 0.4 * t(n)); } if (s < 2.6) { words(196, 176, 162, 194, t(0.6), GURU, 14); words(160, 194, 118, 214, t(1.2), GURU, 14); } words(126, 210, 300, 222, t(2.6), GURU, 36);
      for (const [x, y] of [[262, 212], [306, 204], [346, 216], [282, 240], [330, 246]]) { mat(x, y + 9, 13); stu(x, y, 6, 1, 0.8 * t(3.2)); }
    },
    // 坐船过黑河，上岸点灯，走到山顶
    ferry({ s, now }) {
      go(now); sky(1); hills(150, 0.8); ground(156, '#0a1020', 0.1); for (let n = 0; n < 34; n++) { const x = L + ((RND[n] * 1240 + now * 9) % 1240), y = 170 + RND[n + 40] * 100; seg(x, y, x + 18, y, '120,132,176', 0.4, 1); }
      path([[-720, 212], [40, 214], [84, 234], [60, 300], [-720, 300]]); g.closePath(); fill('#2a3034'); ink(CLAY, 0.7, 1.2); path([[238, 300], [252, 232], [286, 196], [300, 130], [330, 96], [360, 90], [410, 130], [520, 150], [1120, 160], [1120, 300]]); g.closePath(); fill('#2e3a44'); ink(CLAY, 0.8, 1.3); for (let n = 0; n < 18; n++) { const u = 290 + RND[n] * 160, v = 160 + RND[n + 20] * 100; seg(u, v, u - 6, v + 10, PALE, 0.3, 0.9); }
      const c = ramp(s, 0.2, 3.6), k = ramp(s, 3.8, 7.4), P = [[276, 226], [316, 206], [306, 172], [338, 144], [344, 100]]; road(P, 13, 5, '#6a5648'); const bx = lerp(92, 236, c), by = 238; me(350, 52, 1, 0.35 + 0.65 * ramp(k, 0.4, 1));
      canoe(bx, by, 1.05); if (c < 1) for (let n = 0; n < 4; n++) seg(bx - 48 - n * 12, by + 6 + n, bx - 58 - n * 12, by + 6 + n, LAMP, 0.6 - n * 0.13, 1.2); const [x, y] = k > 0 ? along(P, k) : [bx + 4, by - 14]; if (k <= 0) seg(x + 10, y - 26, x + 20, by + 22, CLAY, 1, 2.2); stu(x, y - 4, k > 0 ? lerp(8, 6, k) : 8, 1, k); if (k > 0.02) { flame(x + 11, y - 3, 12); glow(x + 8, y - 6, 34, GOLD, 0.5); }
    },
    // 左边：种子埋着不肯发；右边：长得没有尽头，人在里面也找不着路
    seed({ s, now }) {
      go(now); sky(0.8); hills(168, 0.7); ground(174, '#2a241f', 0.05); const t = ramp(s, 0.2, 5.6);
      for (let n = 0; n < 9; n++) { const x = 18 + n * 19 + RND[n] * 6, y = 214 + (n % 3) * 17; ell(x, y, 5.4, 3.6, 0.4); fill('#6a4a34'); ink(CLAY, 0.9, 1); seg(x - 3, y, x + 3, y, CLAY, 0.6, 0.7); } light(92, 160, 7, LAMP, 1 - 0.55 * t); murk(70, 170, 170, 130, 0.8 * t);
      for (const [x, y, k, d] of [[232, 184, 0.9, 0], [330, 182, 1.1, 0.12], [420, 186, 1.2, 0.05], [276, 204, 1.3, 0.25], [380, 210, 1.5, 0.35], [226, 238, 1.3, 0.5], [320, 246, 1.6, 0.6], [500, 220, 1.7, 0.4]]) tree(x, y, k * cl((t - d * 0.7) * 3)); light(300, 236, 7, LAMP, 1 - 0.5 * t); murk(350, 150, 200, 170, 0.8 * ramp(s, 2.6, 6.4), '0,0,3'); light(300, 236, 7, LAMP, 0.4 * ramp(s, 3, 6.4));
    },
    // 老树枯了、烧成灰；果子落进土里，长出新的一棵
    ash({ s, now }) {
      go(now); night(196, '#2a2a24'); const b = ramp(s, 0.6, 3), d = ramp(s, 1.6, 4), n1 = ramp(s, 3.8, 7.4); tree(110, 214, 1.35, { a: 1 - d }); if (b > 0 && d < 1) { const q = Math.sin(Math.PI * cl(b * 0.6 + d * 0.4)); glow(110, 160, 110, FIRE, 0.7 * q); for (let n = 0; n < 7; n++) flame(74 + n * 12, 218, (118 - Math.abs(n - 3) * 20) * q); }
      path([[56, 224], [78, 209], [102, 196], [116, 198], [140, 211], [166, 224]]); g.closePath(); veil(d, () => { fill('#6a6a74'); ink(PALE, 0.8, 1); }); for (let n = 0; n < 12; n++) { const q = (now * 0.12 + RND[n]) % 1; ell(110 + Math.sin(n * 3 + now) * 26, 208 - q * 90, 1.4, 1.4); fill(`rgba(190,196,214,${d * (1 - q) * 0.7})`); }
      const f = ramp(s, 1.8, 3.4), fx = lerp(146, 268, f), fy = lerp(118, 222, f * f); if (n1 < 0.15) { ell(fx, fy, 5, 6); fill('#d8903c'); ink(GOLD, 1, 1); seg(fx, fy - 6, fx + 1, fy - 11, JADE, 1, 1.4); } glow(268, 150, 120, GOLD, 0.6 * n1); tree(268, 224, 1.25 * n1, { fruit: 0.25 * n1 }); spark(268, 124, n1, 6);
      stu(lerp(190, 214, n1), 238, 8, 1, n1);
    },
    // 太阳前面盖着金盘子；揭开；收拢光芒；里面那一位，就是自己里面这一位
    dish({ now, p }) {
      go(now); sky(1); const o = p.lift, c = p.calm, m = p.same; hills(214, 0.8); ground(220, '#1c2c38'); hut(70, 240, 1.3, 1, 0.35);
      const x = 200, y = 104; glow(x, y, 150 + 60 * o * (1 - c), GOLD, 0.3 + 0.5 * o * (1 - c * 0.4)); { const a = lerp(0.35, 1, o) * (1 - c), l = 60 + 60 * o; for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU + RND[n] * 0.12 + now * 0.02, r1 = lerp(46 + l * (0.45 + 0.6 * RND[n + 60]), 16, c); if (r1 > 18) seg(x + Math.cos(t) * 16, y + Math.sin(t) * 16, x + Math.cos(t) * r1, y + Math.sin(t) * r1, '255,226,158', Math.max(a, c < 0.97 ? 0.5 * (1 - c) : 0), 2); } } me(x, y, 1.3, cl(o * 1.5));
      const cv = p.cover, dx = lerp(120 * (1 - cv), -128, o), dy = lerp(-60 * (1 - cv), 16, o); veil(cv * (1 - 0.75 * m), () => at(x + dx, y + dy, -0.35 * o, () => { g.scale(1 - 0.62 * o, 1); ell(0, 0, 58, 57); fill('#c8923a'); ink('255,232,176', 1, 2); { const q = g.createRadialGradient(-12, -16, 6, 4, 6, 50); q.addColorStop(0, '#d89c40'); q.addColorStop(0.75, '#a06a24'); q.addColorStop(1, '#744a18'); ell(1, 1, 47, 46); g.fillStyle = q; g.fill(); } ink('255,214,140', 0.7, 1); for (let n = 0; n < 46; n++) { const t = n * 2.4, d = Math.sqrt((n + 0.5) / 46) * 42; ell(1 + Math.cos(t) * d, 1 + Math.sin(t) * d, 3.4, 2.6, t); fill('rgba(255,220,150,0.16)'); } g.beginPath(); g.arc(1, 1, 42, 0.3, 1.7); ink('255,240,200', 0.75, 3); }));
      const py = 246; glow(x, py, 40 + 60 * m, GOLD, 0.5 * m); stu(x, py, 10, 1 - 0.85 * m, 0.4 * (1 - m)); me(x, py, 1.3 * m, m);
    },
    // 火葬：气息升上去，跟风走；身体化成灰
    pyre({ s, now }) {
      go(now); night(214, '#1e2630'); const b = ramp(s, 0.2, 1.2) * (1 - ramp(s, 4.2, 6.6)), f = ramp(s, 3.6, 6.4), up = ramp(s, 1, 6.6); veil(1 - f, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < (r % 2 ? 6 : 3); n++) { if (r % 2) { ell(158 + n * 17, 226 - r * 10, 6, 5.4); fill('#6a4632'); ink(CLAY, 1, 1.1); ell(158 + n * 17, 226 - r * 10, 2.6, 2.2); ink(CLAY, 0.7, 0.8); } else { g.beginPath(); g.roundRect(142 - r * 2, 221 - r * 10 - n * 0.6, 118, 9, 4); fill('#5a3a2c'); ink(CLAY, 0.95, 1.1); } } });
      veil(f, () => { path([[134, 234], [160, 222], [196, 214], [232, 221], [266, 234]]); g.closePath(); fill('#70707c'); ink(DEVA, 0.8, 1.1); for (let n = 0; n < 24; n++) { ell(146 + RND[n] * 108, 231 - RND[n + 30] * 9, 1.2, 1); fill('#b0b2c0'); } }); glow(200, 180, 130, FIRE, 0.55 * b); for (let n = 0; n < 9; n++) flame(146 + n * 13.6, 204 + (n % 2) * 16, (64 - Math.abs(n - 4) * 7) * b);
      for (let n = 0; n < 8; n++) { const y = 26 + n * 13, q = (now * 0.16 + RND[n + 4]) % 1, X = lerp(-200, 460, q); g.beginPath(); g.moveTo(X - 120, y + 5); g.bezierCurveTo(X - 60, y - 9, X - 30, y + 9, X + 20, y - 2); ink(DEVA, 0.7 * Math.sin(Math.PI * q), 1.4); }
      for (let n = 0; n < 6; n++) { const t = cl(up * 1.3 - n * 0.06), x = 200 + Math.sin(t * 5 + n) * 12 + 150 * Math.max(0, t - 0.6) * 2.2, y = lerp(196, 58, cl(t * 1.5)) + n * 2; if (n) seg(x, y, x - 22, y + 9, DEVA, 0.55 * cl(up * 5), 1.3); else light(x, y, 6, LAMP, cl(up * 5)); }
    },
    // 回头看：做过的事沿着来路一件件亮起来
    recall({ s, now }) {
      go(now); sky(1); hills(128, 0.8); ground(134, '#1a2a30'); const P = [[346, 250], [268, 252], [120, 232], [96, 196], [230, 180], [310, 162], [220, 144]]; road(P, 30, 5, '#4a4440'); const t = (n) => ramp(s, 0.4 + n * 1.05, 1.5 + n * 1.05); steps(P, 0.06, 0.96, 0.75);
      const lit = (x, y, n) => glow(x, y, 50, GOLD, 0.6 * t(n)); lit(190, 224, 0); veil(0.3 + 0.7 * t(0), () => { for (const [u, h] of [[176, 34], [200, 26]]) pot(u, 238, h); }); lit(44, 200, 1); cow(44, 222, 0.8, { a: 0.3 + 0.7 * t(1), down: 0.3 }); lit(162, 170, 2); veil(0.3 + 0.7 * t(2), () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const u = 130 + n * 9 + r * 4, v = 166 + r * 8; seg(u, v, u + Math.sin(now + n) * 1, v - 11, JADE, 1, 1.4); ell(u, v - 12, 1.7, 2.8); fill(`rgba(${GOLD},1)`); } }); lit(356, 150, 3); hut(356, 168, 1.05, 0.3 + 0.7 * t(3), t(3)); lit(268, 122, 4); tree(258, 146, 0.5, { a: 0.3 + 0.7 * t(4), fruit: 0.4 });
      glow(346, 244, 60, GOLD, 0.3 * t(4)); stu(346, 244, 10, 1, 0.3 + 0.7 * t(4));
    },
    // 火在前面带路，岔路都是黑的，只有一条通向金光
    agni({ s, now }) {
      go(now); sky(1); hills(140, 0.9); ground(146, '#151e2e'); const P = [[90, 276], [150, 240], [256, 214], [236, 178], [308, 142]]; road([[150, 240], [90, 208], [20, 196], [-60, 170]], 20, 8, '#2a2c38', 1, PALE); road([[256, 214], [330, 216], [420, 232]], 14, 12, '#2a2c38', 1, PALE); road(P, 36, 6, '#6a5040'); murk(-30, 180, 130, 70, 0.9); murk(430, 226, 110, 60, 0.9);
      const k = ramp(s, 0.2, 6.4), [fx, fy] = along(P, 0.24 + 0.62 * k), [x, y] = along(P, 0.02 + 0.6 * k); me(318, 108, 0.7 + 0.4 * k, 0.5 + 0.5 * k); steps(P, 0.02, 0.6 * k, 0.6); const h = lerp(58, 34, k); glow(fx, fy - h * 0.4, 96, FIRE, 0.6); for (const d of [-0.22, 0.22, 0]) flame(fx + d * h, fy, h * (d ? 0.72 : 1)); stu(x, y - 5, lerp(10, 6, k), 1, 0.7);
    },
    // 弯弯曲曲的黑藤退到两边；往火里添酥油
    crooked({ s, now }) {
      go(now); night(170, '#1a2430'); const k = ramp(s, 0.4, 3.4), o = ramp(s, 3.2, 5.4); path([[176, 170], [224, 170], [300, 300], [100, 300]]); g.closePath(); fill('#5a463a'); ink(CLAY, 0.6, 1); altar(200, 200, 1, 0.75 + 0.5 * o, 2);
      for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, y = 212 + n * 13, back = k * (150 + n * 12), pts = []; for (let q = 0; q <= 26; q++) { const u = q / 26; pts.push([200 + e * (170 - u * (190 + (n % 3) * 26) + back), y + Math.sin(q * 0.5 + n * 1.7) * 11 * (1 - u * 0.4) + Math.sin(q * 1.3 + n) * 5 - Math.max(0, u - 0.7) * 50]); } path([[200 + e * 620, y], ...pts]); ink('122,96,78', 1, 5); path(pts); ink('40,28,30', 1, 3); for (let q = 2; q < 26; q += 4) seg(pts[q][0], pts[q][1], pts[q][0] + e * 5, pts[q][1] - 10, '168,138,108', 1, 1.8); }
      const m = ramp(s, 2.4, 4.4); stu(lerp(200, 288, m), lerp(256, 176, m), 10, 1, 0.5 + 0.5 * o); if (o > 0) at(lerp(262, 226, o), lerp(190, 158, o), lerp(0.2, 0.42, o), () => { g.globalAlpha *= cl(o * 3); g.beginPath(); g.moveTo(-14, -5); g.quadraticCurveTo(-12, 8, 0, 7); g.quadraticCurveTo(8, 6, 9, -2); g.lineTo(62, -10); g.lineTo(62, -14); g.lineTo(6, -8); g.closePath(); fill('#7a5236'); ink(CLAY, 1, 1.4); }); if (o > 0.9) for (let n = 0; n < 6; n++) { const q = (now * 1.1 + n / 6) % 1; ell(211 - q * 3, 158 + q * 16, 2, 3); fill(`rgba(${GOLD},0.95)`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
