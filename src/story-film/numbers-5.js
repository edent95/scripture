// 《民数记》第 5 章故事版的画面：不洁净的人送到营外；亏负了人要赔，再加五分之一；丈夫疑忌妻子时，带到上帝面前喝那碗水。
// 亚伦与祭司 橙，摩西 金加一根杖，以色列人 蓝白。上帝没有样子，只有光。
// 疑忌的试验只画一碗水、写上又洗掉的字、一碗大麦面、坛上的火；妻子和丈夫各是一点光，站着不动，身上发生的事不画。
// 五分之一 = 五坛粮食之外再加一坛。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { camp12 } from './numbers-2.js';

const RND = (() => { const r = seeded(405); return Array.from({ length: 900 }, () => r()); })(), PALE = '206,218,246', CLAY = '226,160,116';
export const BEATS = [
  ['三种人要送到营外', 'out', 8], ['因为上帝就住在这座营当中', 'dwell', 7.5], ['以色列人照着做了', 'did', 7.5],
  ['亏负了别人的，要承认自己犯的罪', 'confess', 7.5], ['另外加上五分之一', 'fifth', 8], ['如果那个人不在了', 'kin', 7.5], ['百姓带来献给上帝的', 'share', 7],
  ['丈夫起了疑忌的心', 'doubt', 7.5], ['没有人看见，也没有证人', 'night', 7.5], ['把妻子带到祭司那里', 'bring', 7.5], ['不浇油，也不加乳香', 'barley', 7],
  ['祭司用瓦器盛圣水', 'dust', 8], ['女人站在耶和华面前', 'stand', 7.5], ['如果她没有走邪路', 'oath', 7], ['如果她真的玷污了自己', 'curse', 7.5],
  ['写在书卷上', 'write', 7.5], ['再把字迹洗进苦水里', 'wash', 8.5], ['抓出一把大麦面', 'burn', 7.5], ['然后她喝下那碗水', 'drink', 7],
  ['如果她真的做了', 'guilty', 7.5], ['如果她是洁净的', 'clean', 7.5], ['这就是关于疑忌的条例', 'law', 7.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, ink, light, path, seg, sky } = K, C = camp12(K), { altar, earth, fade, far, frontView, glow, gone, ground, laver, longTent, lowTent, land, moonAt, near, one, pot, ram, shape, shrine, spark, tents, whole, words } = C;
  const priest = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now);
  const box = (x, y, w, h, f, c, a = 1, lw = 1.1) => { path([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); g.closePath(); fill(f); ink(c, a, lw); };
  /** 粗陶碗，碗口中间在 (x, y)，半宽 58k。lv 水满几成，bad 水变浊变苦几成 */
  const clay = (x, y, k, now, lv = 1, bad = 0) => { const S = () => { shape([[x - 58 * k, y], [x - 54 * k, y + 34 * k, x - 22 * k, y + 44 * k], [x, y + 47 * k, x + 22 * k, y + 44 * k], [x + 54 * k, y + 34 * k, x + 58 * k, y]]); g.closePath(); }; ell(x, y + 45 * k, 40 * k, 6 * k); fill('rgba(8,8,20,0.45)'); S(); fill('#6e4334'); g.save(); S(); g.clip(); for (const v of [14, 22, 34]) { shape([[x - 60 * k, y + v * k - 4 * k], [x, y + v * k + 9 * k, x + 60 * k, y + v * k - 4 * k]]); ink(CLAY, 0.4, 1.1); } for (let n = 0; n < 30; n++) { ell(x + (RND[n] - 0.5) * 110 * k, y + (6 + RND[n + 30] * 36) * k, 1.3 * k, 0.9 * k); fill('rgba(40,22,18,0.6)'); } g.restore(); S(); ink(CLAY, 1, 1.5); ell(x, y, 58 * k, 15 * k); fill('#3a2420'); if (lv > 0.02) { g.save(); ell(x, y, 56 * k, 13.6 * k); g.clip(); const w = lerp(34, 54, lv) * k, yy = y + (1 - lv) * 8 * k; ell(x, yy, w, w * 0.235); fill(`rgb(${Math.round(lerp(58, 52, bad))},${Math.round(lerp(116, 50, bad))},${Math.round(lerp(180, 58, bad))})`); for (const q of [0.4, 0.7, 0.92]) { ell(x + Math.sin(now * 1.4 + q * 5) * 2 * k, yy, w * q, w * 0.235 * q, 0, 0.35, 2.7); ink(bad > 0.5 ? '176,160,170' : LAMP, 0.7, 1); } g.restore(); } ell(x, y, 58 * k, 15 * k); ink('246,196,150', 1, 1.7); };
  /** 一张皮书卷，中间在 (x, y)。n 写出来几成，wash 字被水洗掉几成（从上往下） */
  const roll = (x, y, w, h, n, wash = 0, now = 0) => { const S = () => { shape([[x - w, y - h], [x, y - h - 4, x + w, y - h], [x + w + 2, y, x + w, y + h], [x, y + h - 4, x - w, y + h], [x - w - 2, y, x - w, y - h]]); g.closePath(); }; S(); fill('#c6a87c'); ink('250,232,196', 1, 1.4); const rows = 6, cols = Math.round(w / 4.4); for (let m = 0; m < rows * cols; m++) { const r = Math.floor(m / cols), c = m % cols, u = m / (rows * cols); if (u > n || RND[m + 60] < 0.13) continue; const o = cl((r + 1) / rows * 0.75 + RND[m + 300] * 0.2 + 0.15 - 0), a = 1 - cl((wash - o * 0.7) / 0.22), px = x + w - 11 - c * ((2 * w - 20) / cols) - RND[m] * 2, py = y - h + 13 + r * ((2 * h - 22) / (rows - 1)); if (a <= 0.02) continue; const z = 0.8 + h * 0.006, d = RND[m + 200], e = RND[m + 420] - 0.5; g.beginPath(); g.moveTo(px, py + e * 2); g.quadraticCurveTo(px - 1.4 * z, py + (m % 3 ? 1.6 : -1.4) * e * 2 * z, px - (1.6 + d * 2.6) * z, py - e * 2.4 * z); ink('52,32,26', 0.85 * a, 1.3); if (d > 0.7) seg(px - z, py + 2.4 * z, px - (1.2 + d) * z, py + 2.2 * z, '52,32,26', 0.7 * a, 1.1); } if (wash > 0.02) for (let m = 0; m < 14; m++) { const r = RND[m + 500], v = y - h + 14 + RND[m + 520] * (2 * h - 30); seg(x - w + 16 + r * (2 * w - 60), v, x - w + 34 + r * (2 * w - 60), v + 1.5, '110,84,60', 0.28 * cl(wash * 1.6 - (v - y + h) / (2 * h)), 3); } { const u = x - w; g.beginPath(); g.moveTo(u - 6, y - h); g.quadraticCurveTo(u - 8, y, u - 6, y + h); g.quadraticCurveTo(u, y + h + 3, u + 6, y + h - 1); g.quadraticCurveTo(u + 4, y, u + 6, y - h - 1); g.quadraticCurveTo(u, y - h - 3, u - 6, y - h); g.closePath(); fill('#ae8d60'); ink('250,232,196', 1, 1.2); seg(u + 2, y - h + 1, u + 1, y + h - 1, '96,70,46', 0.4, 0.8); } }; // 皮卷：没有木轴，左边一头自己卷着
  /** 一坛粮食 */
  const grain = (x, y, h, a = 1) => fade(a, () => { pot(x, y, h); ell(x, y - h, h * 0.17, h * 0.05); fill('#d9b266'); for (let n = 0; n < 7; n++) spark(x + (RND[n] - 0.5) * h * 0.26, y - h - RND[n + 9] * h * 0.05, 1.2, STRAW); });
  const flour = (x, y, k, q = 1) => { C.bowl(x, y, k, 0); if (q > 0) { shape([[x - 38 * k * q, y + 2 * k], [x - 16 * k, y - 15 * k * q, x + 2 * k, y - 14 * k * q], [x + 22 * k, y - 12 * k * q, x + 38 * k * q, y + 2 * k], [x, y + 9 * k, x - 38 * k * q, y + 2 * k]]); g.closePath(); fill('#c9a878'); ink('246,222,176', 1, 1.1); } };
  const door = (now, x = 200, y = 158, k = 9) => { shrine(frontView({ x, y, k }), now, { screen: 1 }); };

  return {
    out: ({ s, now }) => {
      // 三点光从营地走出来，往外走到远处的空帐篷那里
      land(80, 0.42); const V = ground({ x: 96, y: 150, k: 0.72 }); whole(V, now, { lit: 0.5 }); [[296, 224, 0], [340, 246, 0.8], [250, 254, 1.6]].forEach(([x, y, d], n) => { lowTent(x + 24, y - 6, 1, 0.2, 1); const q = ramp(s, 0.2 + d, 5 + d), X = lerp(150, x, q), Y = lerp(168 + n * 4, y, q) + Math.sin(q * Math.PI) * 8; C.prints((t) => [lerp(150, x, t), lerp(168 + n * 4, y, t) + Math.sin(t * Math.PI) * 8 + 5], q, PALE, 1, 0.08); light(X, Y, lerp(3.4, 6, q), LAMP, 1); });
    },
    dwell: ({ s, now }) => {
      // 从营外推近：营地正中，会幕上面有光，照到四边的支派
      const k = ramp(s, 0, 6.4); land(lerp(80, 66, k), 0.3); const V = ground({ y: 176, k: lerp(1, 1.5, k) }), P = C.V(V, -6, 0, 9); whole(V, now, { lit: 0.3 + 0.5 * k, inner: () => { glow(...P, 70 + 130 * k, 0.4 + 0.5 * k, CORE); glow(P[0], P[1] - 6, 26, 0.4 + 0.5 * k, CORE); } });
    },
    did: ({ s, now }) => {
      // 营外：几顶分开的帐篷，灯亮起来，有人把水和饼送到旁边放下；远处是营地的光
      land(112, 0.36); glow(330, 112, 110, 0.35, GOLD); for (let n = 0; n < 17; n++) lowTent(238 + n * 12 + RND[n] * 16, 117 + RND[n + 30] * 9, 0.22 + RND[n + 60] * 0.14, 0.7, 1); [[70, 190, 0.9], [196, 222, 1.1], [330, 194, 0.9]].forEach(([x, y, k], n) => { const q = ramp(s, 0.3 + n * 1.2, 1.8 + n * 1.2); longTent(x, y, k, 0.15 + 0.8 * q); light(x - 40 * k, y + 12 * k, 6, LAMP, 0.7 + 0.3 * q); const c = ramp(s, 1.6 + n * 1.1, 3.8 + n * 1.1); fade(c, () => { pot(lerp(380, x + 34 * k, c), lerp(140, y + 18 * k, c), 20 * k); C.basket(lerp(396, x + 54 * k, c), lerp(140, y + 18 * k, c), 0.8 * k, '#c99a5e'); }); });
    },
    confess: ({ s, now }) => {
      // 一点光从暗处走出来，走到对方面前，把藏着的一坛东西放下
      land(112, 0.34); longTent(306, 172, 1.15, 0.7); const q = ramp(s, 0.3, 4), b = ramp(s, 4.2, 6.4), x = lerp(20, 190, q); light(276, 214, 8, LAMP, 1); glow(x, 224, 60 * b, 0.5 * b, GOLD); light(x, 222, 7.6, LAMP, 0.45 + 0.55 * b); grain(lerp(x + 26, 236, b), 246, 40); C.prints((t) => [lerp(0, 180, t), 234], q, PALE, 1, 0.1);
    },
    fifth: ({ s, now }) => {
      // 五坛一坛坛摆回去，再加一坛
      land(116, 0.4); const Y = 226; for (let n = 0; n < 6; n++) { const q = ramp(s, 0.2 + n * 0.75 + (n > 4 ? 0.9 : 0), 1.2 + n * 0.75 + (n > 4 ? 1.2 : 0)), x = n < 5 ? 58 + n * 46 : 320; if (n === 5 && q > 0) glow(x, Y - 26, 70, 0.7 * q, GOLD); grain(x, Y - (1 - q) * 30, 58, q); } light(20, 236, 8, LAMP, 1); light(372, 226, 8, LAMP, 1);
    },
    kin: ({ s, now }) => {
      // 左边帐篷空了，只剩一个空圈；粮食改送到祭司那边，还牵着一只公绵羊
      land(110, 0.38); longTent(56, 176, 0.95, 0); gone(40, 206, 7, 0.9); door(now, 330, 156, 6.8); const q = ramp(s, 0.4, 5.4), w = q > 0 && q < 1 ? s * 4 : 0; light(lerp(40, 226, q), 228, 7.4, LAMP, 1); for (let n = 0; n < 3; n++) grain(lerp(70 + n * 24, 254 + n * 25, q), 250 + (n % 2) * 4, 32); ram(lerp(-10, 176, q), 246, 0.95, w); priest(346, 226, 9.4, now);
    },
    share: ({ s, now }) => {
      // 百姓带来的东西一样样放到祭司面前
      land(112, 0.42); door(now, 214, 150, 8.4); priest(200, 212, 10, now); const q = (n) => ramp(s, 0.2 + n * 1.1, 2 + n * 1.1); [[70, 236, -40, (x, y) => flour(x, y - 12, 0.6)], [140, 252, -40, (x, y) => C.basket(x, y, 1.7, '#c99a5e')], [262, 252, 440, (x, y) => pot(x, y, 38)], [334, 238, 440, (x, y) => grain(x, y, 40)]].forEach(([x, y, e, f], n) => { const X = lerp(e, x, q(n)); f(X, y); light(X + (e < 0 ? -36 : 36), y - 6, 6, LAMP, 1); });
    },
    doubt: ({ s, now }) => {
      // 同一顶帐篷前的两点光，中间升起一团暗雾，慢慢分开
      land(112, 0.2); longTent(200, 168, 1.5, 0.7 - 0.5 * ramp(s, 1, 5)); const q = ramp(s, 1.2, 5.6); light(lerp(176, 96, q), 224, 8.4, LAMP, 1); light(lerp(214, 304, q), 246, 7.4, LAMP, 0.95); if (q > 0.02) for (let n = 0; n < 34; n++) { const u = RND[n] * 2 - 1, r = (16 + RND[n + 40] * 22) * q; ell(200 + u * 56 * q + Math.sin(now * 0.7 + n) * 5, 246 - RND[n + 80] * 34 * q, r, r * 0.5); fill(`rgba(96,88,128,${0.12 * q})`); }
    },
    night: ({ s, now }) => {
      // 夜里，营地的帐篷一顶顶熄了灯；只有一点光还醒着，来回走
      const k = ramp(s, 0, 4); sky(1); dawn(0.06); far(118, 0.5); earth(124, '#1e1a2e', SAND, 0.45); moonAt(304, 52, 13, 0.3, 1); const A = [[-60, 160, 0.7], [36, 156, 0.66], [130, 160, 0.7], [232, 156, 0.66], [330, 160, 0.7], [440, 158, 0.7], [70, 204, 1], [324, 206, 1]]; A.forEach(([x, y, z], n) => longTent(x, y, z, cl(1 - (s - 2.2 - n * 0.5) * 1.1))); const t = Math.sin(s * 0.95 - 0.7); light(200 + t * 84, 240, 8, LAMP, 1); C.prints((u) => [116 + u * 168, 250], 1, PALE, 0.8, 0.07);
    },
    bring: ({ s, now }) => {
      // 两点光一前一后走到会幕门口的祭司面前
      land(110, 0.4); door(now, 300, 170, 9.4); const q = ramp(s, 0.2, 5); C.prints((t) => [lerp(-20, 190, t), 248 - t * 14], q, PALE, 1, 0.07); light(lerp(-30, 214, q), lerp(246, 232, q), 8, LAMP, 1); light(lerp(-90, 160, q), lerp(252, 238, q), 8, LAMP, 1); priest(272, 222, 10, now);
    },
    barley: ({ s, now }) => {
      // 一碗粗大麦面放到前面；油角和香移到一旁，暗下去
      land(118, 0.38); const q = ramp(s, 0.3, 3), a = 1 - 0.75 * ramp(s, 2.6, 5); fade(a, () => { C.oilHorn(lerp(110, 34, ramp(s, 2.4, 5.4)), 204, 0.85, 0); const x = lerp(300, 368, ramp(s, 2.4, 5.4)); C.bowl(x, 190, 0.5, 1, '236,220,180'); C.smoke(x, 180, 44, 10, now, 0.5 * a); }); glow(200, 226, 90, 0.5 * q, '255,226,170'); flour(200, lerp(180, 220, q), 1.3, 1);
    },
    dust: ({ s, now }) => {
      // 水倒进陶碗；从帐幕地上取的一点尘土撒进去，水浑了一点
      land(108, 0.3); door(now, 330, 146, 6.4); const a = ramp(s, 0.2, 2.6), d = ramp(s, 3.2, 6.4); if (s < 3) C.stream(150, 112, 188, 204, '150,200,250', 7, now, 1 - ramp(s, 2.5, 3)); if (s < 3.2) K.at(132, 98, 0.9, () => fade(1 - ramp(s, 2.6, 3.2), () => { box(-14, -30, 28, 32, '#7a5634', GOLD, 1, 1.2); ell(0, -30, 14, 4); fill('#2b5a94'); ink(GOLD, 1, 1.1); })); clay(190, 206, 1.35, now, a, 0.45 * d); if (d > 0) for (let n = 0; n < 70; n++) { const t = (s * 0.62 + RND[n]) % 1; if (s > 6.4) break; spark(lerp(262, 200, t) + (RND[n + 100] - 0.5) * 46, lerp(122, 202, t * t) + RND[n + 200] * 8, 1.8, '206,170,130', 1); } priest(322, 214, 9, now);
    },
    stand: ({ s, now }) => {
      // 妻子那点光走到会幕前面站定，前面放着大麦面；祭司那边是那碗水
      land(108, 0.3); door(now, 214, 160, 10); const q = ramp(s, 0.2, 3.6), c = ramp(s, 3, 5.6); glow(120, 222, 60, 0.4 * q, LAMP); light(lerp(20, 120, q), lerp(262, 222, q), 9, LAMP, 1); fade(c, () => flour(138, 252, 0.5)); priest(312, 216, 9.6, now); clay(lerp(330, 266, c), 238, 0.5, now, 1, 0.45);
    },
    oath: ({ s, now }) => {
      // 第一种情形：话说出来是亮的，水安静清亮，那点光明亮
      land(112, 0.34); const q = ramp(s, 1, 5.6); glow(84, 200, 100 * q, 0.6 * q, GOLD); clay(206, 214, 1.1, now, 1, 0.45 * (1 - q)); glow(206, 208, 80, 0.4 * q, '150,200,255'); words(318, 178, 96, 192, now, CORE, 1, 18); light(84, 200, 9, LAMP, 1); priest(332, 184, 10, now);
    },
    curse: ({ s, now }) => {
      // 第二种情形：话是暗红的，水面变黑，那点光暗下去
      land(112, 0.12); const q = ramp(s, 1, 5.6); clay(206, 214, 1.1, now, 1, 0.45 + 0.55 * q); words(318, 178, 96, 192, now, '196,70,64', 1, 18); light(84, 200, 9, LAMP, 1 - 0.62 * q); priest(332, 184, 10, now);
    },
    write: ({ s, now }) => {
      // 字一个个写到皮卷上
      land(124, 0.3); glow(200, 150, 170, 0.35, '255,226,170'); const q = cl((s - 0.3) / 6); roll(200, 150, 112, 66, q, 0, now); const m = q * 6, r = Math.min(5, Math.floor(m)), u = m - r; if (q < 1) K.at(302 - u * 204, 96 + r * 22, 0.5, () => { seg(0, 0, 16, -34, '46,28,20', 1, 4.4); seg(0, 0, 16, -34, STRAW, 1, 2.6); }); clay(200, 250, 0.5, now, 1, 0.45);
    },
    wash: ({ s, now }) => {
      // 水冲过皮卷，字从上往下化开，流进碗里，碗里的水变暗，皮卷变空
      land(120, 0.26); const q = cl((s - 0.6) / 6.4); roll(200, 104, 96, 56, 1, q, now); for (let n = 0; n < 130; n++) { const t = (s * 0.34 + RND[n]) % 1, b = 0.6 + t * 3; if (s < b || q >= 1) continue; const x0 = 200 + (RND[n + 130] * 2 - 1) * 84, y = lerp(64 + RND[n + 260] * 80, 232, t); seg(lerp(x0, 200 + (x0 - 200) * 0.5, t * t), y, lerp(x0, 200 + (x0 - 200) * 0.5, t * t), y + 5, n % 3 ? '120,150,196' : '70,46,44', 0.9 * (1 - cl((q - 0.86) * 7)), n % 3 ? 1.2 : 2); } clay(200, 230, 1.12, now, 1, 0.45 + 0.5 * q); if (q > 0.2) for (let n = 0; n < 16; n++) { const a = RND[n + 400] * TAU, r = RND[n + 430]; seg(200 + Math.cos(a) * 48 * r, 230 + Math.sin(a) * 10 * r, 203 + Math.cos(a) * 48 * r + Math.sin(now + n) * 2, 231 + Math.sin(a) * 10 * r, '24,14,18', q * (1 - 0.6 * ramp(s, 6, 8)), 1.6); }
    },
    burn: ({ s, now }) => {
      // 一把大麦面从碗里到坛上，火和烟起来
      land(112, 0.34); const q = ramp(s, 0.4, 3.2), f = ramp(s, 3, 5.4); altar(near({ x: 286, y: 240, k: 21 }), 0, 0, now, { poles: 0, fire: 0.35 + 0.65 * f }); C.smoke(290, 160, 40 + 100 * f, 34, now, 0.3 + 0.6 * f); flour(98, 234, 0.95, 1 - 0.3 * q); if (q > 0 && f < 0.6) for (let n = 0; n < 44; n++) spark(lerp(98, 288, q) + (RND[n] - 0.5) * 26, lerp(222, 168, q) - Math.sin(q * Math.PI) * 60 + (RND[n + 50] - 0.5) * 16, 2, '236,206,150', 1 - f); priest(180, 206, 9.4, now);
    },
    drink: ({ s, now }) => {
      // 只画那碗水：一点点浅下去，直到空了
      land(116, 0.24); glow(200, 180, 130, 0.35, PALE); clay(200, 184, 1.7, now, 1 - ramp(s, 1, 6), 0.95); light(58, 176, 9, LAMP, 1); priest(348, 168, 9, now);
    },
    guilty: ({ s, now }) => {
      // 空碗倒在一旁，族人的光退开，中间那一点暗下去
      land(112, 0.1); const q = ramp(s, 0.8, 5.6); clay(318, 252, 0.42, now, 0); light(200, 196, 9, LAMP, 1 - 0.6 * q); for (let n = 0; n < 30; n++) { const a = RND[n] * TAU, r = 0.6 + RND[n + 40] * 0.4, d = lerp(66, 168, q) * r + 20; const x = 200 + Math.cos(a) * d * 1.05, y = 200 + Math.sin(a) * d * 0.36; if (x > 280 && y > 226) continue; light(x, y, 4.6, LAMP, 0.95); }
    },
    clean: ({ s, now }) => {
      // 雾散了，那点光亮起来，回到帐篷前；后来身边多了几点小光
      const q = ramp(s, 0.4, 3.4); land(112, 0.3 + 0.35 * q); longTent(250, 174, 1.4, 0.3 + 0.7 * q); const x = lerp(60, 196, q); glow(x, 224, 90 * q, 0.6 * q, GOLD); light(x, 224, 9, LAMP, 1); light(304, 244, 7.4, LAMP, 1); [[226, 238], [248, 230], [272, 242]].forEach(([a, b], n) => { const t = ramp(s, 3.4 + n * 0.9, 4.6 + n * 0.9); if (t > 0) light(a, b, 4.4 * t, LAMP, t); });
    },
    law: ({ s, now }) => {
      // 会幕前：两点光各站一边，祭司在中间；天慢慢亮
      const q = ramp(s, 0.2, 6); land(108, 0.2 + 0.5 * q); door(now, 214, 176, 12); glow(330, 104, 130 * q, 0.5 * q, '246,190,120'); light(lerp(20, 104, q), 252, 8.4, LAMP, 1); light(lerp(400, 316, q), 236, 7.6, LAMP, 1); priest(196, 222, 10, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
