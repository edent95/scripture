// 《路加福音》第 17 章故事版的画面：磨石、七次饶恕、桑树、十个麻风病人、挪亚和罗得的日子。
// 光的说法（照第 15、16 章）：耶稣 = 金，门徒 = 稍大的蓝白，法利赛人 = 淡紫，患病的人 = 暗的蓝白加红斑，好了就亮起来。
// 比喻里：仆人 = 金，主人 = 橙。罗得 = 青，罗得的妻子 = 淡粉，变成盐柱以后只剩白的柱子。
// 「上帝的国在你们中间」只画成人群中间的光；「带走的一个」只画成走了、留下一个空位，经文没说带去哪里。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { arks } from './genesis-kit.js';
import { GRAIN, PHAR, RED, RND, ROSE, SEEK, TEAL, curve, tools } from './luke-16.js';

const WOOD = '190,144,92', SALT = '236,240,250';
const b = (at, set, dur = 6, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('把一块磨石拴在他脖子上', 'stone', 7), b('又七次回转过来', 'knots', 8), b('求你加给我们信心', 'lamps', 5.5), b('就是对这棵桑树说', 'tree', 8), b('快过来坐下吃饭', 'home', 6.5), b('给我预备晚饭', 'serve', 7), b('我们是无用的仆人', 'done', 6),
  b('路上从撒玛利亚和加利利中间经过', 'between', 6.5), b('他们远远地站着', 'ten', 6), b('把身体给祭司检查', 'go', 6.5), b('他们去的时候，就洁净了', 'clean', 7), b('在耶稣脚前俯伏在地', 'back', 7.5), b('那九个在哪里呢', 'nine', 6), b('你的信救了你', 'rise', 6),
  b('上帝的国什么时候来到', 'ask', 6), b('上帝的国就在你们中间', 'amid', 7), b('却看不见', 'long', 6), b('闪电从天这边一闪', 'flash', 6), b('被这一代人弃绝', 'alone', 7),
  b('讲起旧约里的两个人', 'tell', 6), b('那时人们吃喝嫁娶', 'noah', 6.5), b('洪水来了', 'flood', 7.5), b('吃喝、买卖、栽种、盖房', 'sodom', 6.5), b('火和硫磺从天上降下来', 'fire', 7), b('人子显现的那一天', 'reveal', 6.5), b('不要下来拿', 'roof', 7), b('你们要记住罗得的妻子', 'salt', 7), b('谁想要保全自己的性命', 'life', 7.5), b('两个人在一张床上', 'bed', 6.5), b('两个女人在一起推磨', 'mill', 6.5), b('鹰就聚到哪里', 'eagles', 6.5),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, {}]));

/** 第 18 章也用：圣殿、桑树、磨盘、油灯 */
export function more(K, T) {
  const { g, at, ell, fill, ink, path, ring, seg } = K, { haze, shape, tongue } = T;
  /** 希律修的圣殿：平顶的高墙，四根柱子，门洞，下面台阶。底边中间在 (x, y) */
  const temple = (x, y, k, now, glow = 1) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 130, 100, 0.8 * glow); for (let n = 0; n < 5; n++) { g.beginPath(); g.rect(-74 + n * 5, -6 * (n + 1), 148 - n * 10, 6); fill('#2f3b60'); ink(PALE, 0.8, 0.9); } g.beginPath(); g.rect(-50, -126, 100, 96); fill('#4a5682'); ink(LAMP, 1, 1.5); seg(-56, -126, 56, -126, GOLD, 1, 4); for (let q = -46; q <= 46; q += 7) seg(q, -128, q, -133, GOLD, 0.95, 1.6); seg(-50, -112, 50, -112, GOLD, 0.8, 1.6); g.beginPath(); g.rect(-13, -88, 26, 58); fill('#e6bd74'); ink(GOLD, 1, 1.8); for (const e of [-42, -26, 26, 42]) { g.beginPath(); g.rect(e - 4.5, -108, 9, 78); fill('#6d7aa8'); ink(LAMP, 0.95, 1); seg(e - 6.5, -108, e + 6.5, -108, GOLD, 1, 2.6); seg(e - 6.5, -31, e + 6.5, -31, GOLD, 1, 2.2); } });
  /** 桑树：粗短的干，圆的树冠，紫红的果子；roots 露出多少根 */
  const mulberry = (x, y, k, now, roots = 0) => at(x, y, 0, () => { g.scale(k, k); if (roots > 0) for (let n = -4; n <= 4; n++) { shape([[n * 2.5, -4], [n * 6, 12 * roots, n * 9 + Math.sin(now * 2 + n) * 1.6, (30 - Math.abs(n) * 2.6) * roots]]); ink('206,160,108', 1, 2.6 - Math.abs(n) * 0.25); } shape([[-9, 0], [-4, -20, -7, -40], [-18, -58], [-12, -60], [0, -46], [14, -62], [19, -58], [7, -40], [4, -20, 9, 0]]); g.closePath(); fill('#5a4430'); ink('226,190,140', 1, 1.5); const w = Math.sin(now * 0.8) * 1.2, C = [[-30, -62, 19], [30, -62, 19], [-16, -84, 21], [18, -86, 21], [0, -68, 22], [0, -100, 17]]; for (const [a, c, r] of C) { ell(a + w, c, r, r * 0.9); ink('150,206,186', 1, 2.4); } for (const [a, c, r] of C) { ell(a + w, c, r, r * 0.9); fill('#1f4a4c'); } for (const [a, c, r] of C) { g.beginPath(); g.arc(a + w, c, r * 0.66, 0.3, 2.1); ink('150,206,186', 0.55, 0.9); } for (const [a, c, d] of RND.slice(3, 25)) { const t = a * TAU, u = Math.sqrt(c); ell(w + Math.cos(t) * u * 38, -78 + Math.sin(t) * u * 26, 2, 2.8); fill(d > 0.5 ? '#c06a94' : '#8a4a86'); } });
  /** 磨石：一块圆石，中间有孔 */
  const millstone = (x, y, r, sq = 1, turn = 0) => { if (sq < 0.8) { ell(x, y + r * 0.34, r, r * sq); fill('#3a4468'); ink(LAMP, 0.9, 1.2); g.fillStyle = '#3a4468'; g.fillRect(x - r, y, r * 2, r * 0.34); seg(x - r, y, x - r, y + r * 0.34, LAMP, 0.9, 1.2); seg(x + r, y, x + r, y + r * 0.34, LAMP, 0.9, 1.2); } ell(x, y, r, r * sq); fill('#5b678f'); ink(LAMP, 1, 1.8); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + turn; seg(x + Math.cos(t) * r * 0.36, y + Math.sin(t) * r * 0.36 * sq, x + Math.cos(t + 0.25) * r * 0.88, y + Math.sin(t + 0.25) * r * 0.88 * sq, '34,44,78', 0.8, 1.2); } ell(x, y, r * 0.24, r * 0.24 * sq); fill('#0a0f1e'); ink(LAMP, 1, 1.2); };
  /** 陶油灯；f 火苗多大 */
  const lamp = (x, y, k, f, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-11, -4], [-12, 6, 0, 6], [12, 6, 15, -4], [0, -6, -11, -4]]); g.closePath(); fill('#6a4c30'); ink(GOLD, 1, 1.4); if (f > 0.02) { haze(14, -8, 26 * f, 22 * f, 0.9); tongue(14, -4, 3.4 * f + 0.6, 17 * f, now); } });
  return { lamp, millstone, mulberry, temple };
}

const sets = (K) => {
  const T = tools(K), { lamp, millstone, mulberry, temple } = more(K, T), { box } = arks(K);
  const { g, at, bale, blaze, clouds, crowd, day, eagle, ell, fade, far, fill, folk, gaze, gold, ground, haze, hills, house, ink, jar, jesus, light, loaf, mat, ox, path, phar, plant, pool, prints, purse, ring, rings, road, room, rose, sack, say, seek, seg, shape, sheep, sky, stack, table, tongue, tufts } = T;
  const spots = (x, y, r, a = 1, drop = 0) => { for (let n = 0; n < 5; n++) { const [a, c, d] = RND[(n * 13 + Math.round(y * 3)) % 260], t = a * TAU, e = r * (0.25 + c * 0.6); ell(x + Math.cos(t) * e, y + Math.sin(t) * e + drop * (14 + n * 2), 1.2 + d * 0.9, 1 + d * 0.7); fill(`rgba(${RED},${a})`); } };
  const rocks = (list) => { for (const [x, y, k] of list) { path([[x - 17 * k, y], [x - 14 * k, y - 8 * k], [x - 6 * k, y - 13 * k], [x + 4 * k, y - 11 * k], [x + 12 * k, y - 6 * k], [x + 18 * k, y]]); g.closePath(); fill('#2c385c'); ink(PALE, 0.9, 1.2); seg(x - 4 * k, y - 12 * k, x - 1 * k, y - 4 * k, PALE, 0.4, 0.8); } };
  const gone = (x, y, r, a = 1) => { g.setLineDash([3, 3]); ring(x, y, r, PALE, a, 1.4); g.setLineDash([]); };
  const wed = (x, y) => { for (const e of [-1, 1]) seg(x + e * 34, y, x + e * 34, y - 46, WOOD, 1, 2.4); for (let n = 0; n <= 12; n++) { const X = x - 34 + n * 5.67, Y = y - 44 + Math.sin((n / 12) * Math.PI) * 13; ell(X - 2, Y - 2, 3.4, 1.8, 0.6); fill('#5f9a86'); ell(X, Y, 2.8, 2.8); fill(n % 2 ? '#e6cf98' : '#e0a0c0'); } gold(x - 8, y - 14, 1, 5); rose(x + 8, y - 14, 1, 5); };
  return {
    stone({ s, now }) {
      sky(1); const Y = 118; pool(Y, now, '#173056', 0.42); shape([[L, 96], [40, 94, 92, 100], [104, 116], [92, 150], [112, 200], [96, 260], [110, 320], [L, 320]]); g.closePath(); fill('#26304f'); ink(PALE, 1, 1.5);
      for (let n = 0; n < 6; n++) folk(10 + n * 15, 88 - (n % 2) * 5, 1, 2.6); haze(48, 84, 70, 30, 0.6);
      const k = ramp(s, 0.8, 5.6), x = 236, y = lerp(76, 226, k), a = 1 - 0.55 * k, ry = y - 62; { const p = []; for (let q = 0; q <= 1.001; q += 0.1) p.push([x + Math.sin(q * 5 + now * 1.6) * 5 * Math.sin(q * Math.PI), lerp(ry + 6, y, q)]); path(p); ink(GRAIN, 1, 3); path(p); ink('90,66,40', 1, 1); }
      ring(x, ry, 9, GRAIN, 1, 2.4); light(x, ry, 5, RED, a); millstone(x, y, 34, 1, k * 0.7);
      if (y > Y - 20) { const q = cl((y - Y + 20) / 60); for (let n = 0; n < 4; n++) { ell(x, Y, 24 + n * 22 + q * 26, 3 + n * 2); ink(LAMP, 0.9 - n * 0.2, 1.3); } for (let n = 0; n < 11; n++) { const u = (now * 0.3 + n / 11) % 1; ell(x + Math.sin(n * 2.4) * 34, lerp(y - 20, Y + 6, u), 2 + (n % 3), 2 + (n % 3)); ink(LAMP, 0.8 * (1 - u) * q, 1); } }
    },
    knots({ s, now }) {
      day(0.4); far(150); ground(156, '#1a2340'); tufts(166, 100, now, 60); const Y = (x) => 196 + Math.sin(((x - 46) / 308) * Math.PI) * 16;
      // 七次断了，七次又结上
      const N = 7, X = (n) => 84 + n * 38.6, cuts = []; for (let n = 0; n < N; n++) { const t = (s - 0.4 - n * 0.9) / 0.9; cuts.push(t <= 0 ? 0 : t < 0.45 ? 1 : 2); }
      const strand = (x0, x1) => { const p = []; for (let m = 0; m <= 8; m++) { const x = lerp(x0, x1, m / 8); p.push([x, Y(x)]); } path(p); ink(GRAIN, 1, 5); path(p); ink('90,66,40', 0.9, 1.2); }; let x0 = 56; for (let n = 0; n <= N; n++) { const cut = n < N && cuts[n] === 1, x1 = n < N ? X(n) - (cut ? 9 : 0) : 344; strand(x0, x1); if (cut) for (const e of [-1, 1]) for (const d of [-3, 0, 3]) seg(X(n) + e * 9, Y(X(n)), X(n) + e * 3, Y(X(n)) + d + 3, RED, 1, 1.4); x0 = n < N ? X(n) + (cut ? 9 : 0) : 0; }
      for (let n = 0; n < N; n++) if (cuts[n] === 2) { const x = X(n), y = Y(x); haze(x, y, 24, 22, 0.9); for (const e of [-1, 1]) { ell(x + e * 5, y - 1, 6, 4.4, e * 0.5); fill('#8a6a3c'); ink('255,226,158', 1, 1.6); seg(x + e * 3, y + 3, x + e * 8, y + 13, '255,226,158', 1, 2); } }
      gold(46, 196, 1, 7); rings(46, 196, 0.9, GOLD, 2, 13, now); const bad = cuts.includes(1); light(354, 196, 6.4, bad ? RED : LAMP, 1); if (!bad) say(354, 196, Math.PI, LAMP, 0.9, now, 24, 0.5);
    },
    lamps({ s, now }) {
      sky(1); far(148, 0.6); ground(154, '#161f3b'); jesus(200, 172, now); for (let n = 0; n < 12; n++) { const row = n % 2, t = Math.PI * (-0.02 + (n / 11) * 1.04), x = 200 + Math.cos(t) * (150 - row * 44), y = 180 + Math.sin(t) * (62 - row * 24); lamp(x, y + 15, 0.72, 0.28 + 0.06 * Math.sin(now * 5 + n), now + n); folk(x - 2, y, 1, 4); if (row) say(x, y, Math.atan2(172 - y, 200 - x), LAMP, ramp(s, 0.5, 2) * 0.8, now + n * 0.3, 26, 0.4); }
    },
    tree({ s, now }) {
      day(0.5); far(150, 0.7); const k = ramp(s, 1.6, 6.4); pool(158, now, '#1d3a66', 0.5); shape([[L, 156], [180, 156, 212, 164], [204, 200, 226, 236], [214, 270, 232, 330], [L, 330]]); g.closePath(); fill('#232c49'); ink(GOLD, 0.8, 1.5);
      for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 9]; plant('grass', -400 + a * 590, 170 + c * 90, 0.35 + d * 0.3, now, n); }
      ell(92, 200, 26, 8); fill('#0b1020'); ink(GRAIN, 0.4 + 0.6 * k, 1.4); if (k > 0.02) for (let n = 0; n < 9; n++) { ell(64 + n * 7, 206 + (n % 3) * 3, 3.6, 2.4); fill('#4a3a34'); } // 拔出来以后的坑
      const x = lerp(92, 310, k), y = lerp(200, 214, k) - Math.sin(Math.PI * k) * 62; const rip = () => { if (k > 0.93) for (let n = 0; n < 3; n++) { ell(310, 215, 26 + n * 20 + Math.sin(now + n) * 2, 4 + n * 3); ink(LAMP, 0.9 - n * 0.22, 1.3); } }; mulberry(x, y, 1.05, now, cl(k * 5)); if (k > 0.93) { g.fillStyle = 'rgba(29,58,102,0.72)'; g.fillRect(250, 214, 120, 40); } rip();
      folk(128, 246, 1, 5); ell(144, 249, 2.2, 1.7); fill('rgb(255,226,158)'); haze(144, 249, 20, 18, 1); say(134, 244, -1.1, LAMP, 1, now, 44, 0.4);
    },
    home({ s, now }) {
      day(0.75); far(150); ground(156, '#1f2742'); for (let n = 0; n < 10; n++) seg(120 - n * 34, 160, 20 - n * 66, 300, GRAIN, 0.5, 1.1); house(306, 176, 1.15, now); table(292, 224, 48); seek(292, 196, 1, 7); rings(292, 196, 0.7, SEEK, 2, 13, now); mat(208, 240, 46, 0.9); gone(214, 226, 8, 0.9);
      const t = ramp(s, 0, 5), x = lerp(-10, 146, t); ox(58, 204, 0.8, 0.5); sheep(40, 258, 0.8, now, 0.8); sheep(96, 266, 0.7, now + 1); prints((q) => [lerp(-10, 146, q), 238 - q * 4], t, GOLD, 1, 0.08); gold(x, 226, 1, 6);
    },
    serve({ s, now }) {
      room(198); // 灶和锅
      shape([[26, 226], [30, 194, 58, 192], [88, 194, 92, 226]]); g.closePath(); fill('#3a2c30'); ink(GRAIN, 1, 1.6); g.beginPath(); g.rect(46, 206, 26, 20); fill('#0b0810'); tongue(54, 226, 5, 17, now); tongue(64, 226, 5, 15, now + 1); shape([[38, 178], [34, 196, 59, 196], [84, 196, 80, 178]]); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.5); ell(59, 178, 21, 5); fill('#c98a48'); ink(GOLD, 1, 1.4); for (let n = 0; n < 3; n++) { const p = []; for (let q = 0; q < 9; q++) p.push([50 + n * 9 + Math.sin(q * 0.8 + now * 2 + n) * 3, 170 - q * 6]); path(p); ink(LAMP, 0.4, 1.2); }
      table(306, 214, 66); seek(306, 178, 1, 8); rings(306, 178, 0.8, SEEK, 2, 14, now); jar(368, 212, 32, 0.9); const u = 0.5 - 0.5 * Math.cos(Math.min(s, 6.6) * 1.428), x = lerp(112, 226, u); for (let n = 0; n < 9; n++) { ell(112 + n * 14, 244 + (n % 2) * 5, 2.6, 1.5); fill(`rgba(${GOLD},0.6)`); } gold(x, 224, 1, 6.2); ell(x + 17, 222, 11, 4); fill('#5a4028'); ink(GOLD, 1, 1.2); loaf(x + 17, 218, 6);
    },
    done({ s, now }) {
      room(200); // 干完活，锄头、牧杖、篮子、牛轭都挂回墙上
      for (const x of [84, 160, 236, 316]) seg(x - 5, 52, x + 5, 52, WOOD, 1, 4); at(84, 146, 0, () => { path([[-4, 4], [26, -16], [44, -20], [46, -12], [28, -6], [2, 12]]); g.closePath(); fill('#7a5a38'); ink('244,214,160', 1, 1.5); path([[30, -17], [44, -20], [46, -12], [32, -7]]); g.closePath(); fill('#5b6a92'); ink(LAMP, 1, 1.3); seg(0, 8, 0, -94, WOOD, 1, 5); seg(20, -13, 0, -40, GRAIN, 1, 1.6); });
      path([[158, 186], [161, 120], [159, 60]]); ink(GRAIN, 1, 4.4); ell(159, 60, 4.6, 5.6); fill('#6a4c2c'); ink(GRAIN, 1, 1.4); shape([[212, 72], [236, 32, 260, 72]]); ink(GRAIN, 1, 2); shape([[208, 72], [212, 110, 236, 110], [260, 110, 264, 72]]); g.closePath(); fill('#5a4a30'); ink(GRAIN, 1, 1.5); for (const q of [81, 90, 99]) seg(214 + (q > 95 ? 8 : 0), q, 258 - (q > 95 ? 8 : 0), q, GRAIN, 0.6, 1); for (let q = 218; q < 258; q += 8) seg(q, 73, q, 98, GRAIN, 0.5, 1);
      seg(316, 52, 316, 66, GRAIN, 1, 1.6); shape([[280, 72], [298, 60, 316, 70], [334, 60, 352, 72]]); ink(WOOD, 1, 7); for (const e of [298, 334]) for (const d of [-8, 8]) seg(e + d, 68, e + d * 0.7, 98, GRAIN, 1, 2.4);
      lamp(338, 188, 1.2, 0.8, now); seg(318, 196, 360, 196, WOOD, 1, 4); const k = ramp(s, 1, 4); for (let n = 0; n < 5; n++) { const x = 104 + n * 46, y = lerp(216, 236, k); gold(x, y, 1, 5.4); ell(x, 246, lerp(8, 14, k), 3); fill('rgba(4,7,16,0.5)'); }
    },
    between({ s, now }) {
      day(0.6); far(118, 0.7); g.fillStyle = '#1c2542'; g.fillRect(L, 124, R - L, 500); temple(200, 128, 0.26, now); for (const x of [150, 168, 232, 250, 266]) { g.beginPath(); g.rect(x - 8, 116, 15, 12); fill('#2a3557'); ink(PALE, 0.8, 0.9); }
      const Q = curve([188, 320], [230, 230], [170, 180], [200, 130]); road(Q, 60, 6); for (const [e, c, l] of [[-1, '#263557', PALE], [1, '#2d3350', GRAIN]]) { const X = (q) => 200 + e * q; shape([[X(46), 250], [X(70), 150, X(150), 146], [X(260), 120, X(330), 160], [X(480), 130, X(640), 170], [X(640), 330], [X(60), 330]]); g.closePath(); fill(c); ink(l, 0.95, 1.5); for (let n = 0; n < 5; n++) { shape([[X(66 + n * 8), 262], [X(90), 170 + n * 13, X(160), 164 + n * 14], [X(260), 140 + n * 16, X(340), 180 + n * 14]]); ink(l, 0.22, 0.8); } }
      for (const [x, y] of [[48, 172], [92, 184], [20, 204], [70, 216], [-60, 170], [-120, 190], [306, 182], [350, 170], [380, 206], [330, 220], [460, 168], [520, 190]]) house(x, y, 0.3, now + x);
      const t = ramp(s, 0, 6.5) * 0.36; const [x, y] = Q(t + 0.24); for (let n = 0; n < 12; n++) { const [a, c] = Q(t + 0.2 - n * 0.013); folk(a + ((n % 3) - 1) * 10, c + (n % 2) * 4 + 4, 1, 3.4 - t); } gold(x, y, 1, 5.4); rings(x, y, 0.8, GOLD, 2, 10, now);
    },
    ten({ s, now }) {
      day(0.5); far(150); ground(156, '#1a2340'); house(330, 178, 0.9, now); house(424, 184, 0.9, now + 2); plant('palm', 260, 180, 1.3, now); rocks([[10, 200, 1.6], [62, 192, 1.2], [-40, 220, 2]]);
      for (let n = 0; n < 10; n++) { const x = 12 + (n % 5) * 24 + (n > 4 ? 8 : 0), y = n > 4 ? 242 : 214; light(x, y, 4.4, LAMP, 0.5); spots(x, y, 8); if (n % 3 === 0) say(x, y, -0.1, LAMP, ramp(s, 0.8, 2.4), now + n * 0.2, 74, 0.34); }
      const x = lerp(350, 292, ramp(s, 0, 2)); jesus(x, 220, now); for (let n = 0; n < 5; n++) folk(x + 34 + (n % 3) * 15, 210 + n * 8, 1, 3.6);
    },
    go({ s, now }) {
      day(0.55); far(150); ground(156, '#1b2542'); const Q = curve([60, 330], [210, 262], [230, 200], [306, 164]); road(Q, 60, 9); temple(306, 166, 0.72, now); jesus(58, 200, now); say(58, 200, 0.25, GOLD, 1, now, 60, 0.45);
      const t = ramp(s, 0.6, 6.4); for (let n = 0; n < 10; n++) { const q = 0.22 + t * 0.5 - n * 0.032; if (q < 0.03) continue; const [x, y] = Q(q), z = 1.15 - q * 0.5, X = x + (n % 2 ? 7 : -7) * z; light(X, y - 4, 4.2 * z, LAMP, 0.55); spots(X, y - 4, 7 * z); }
    },
    clean({ s, now }) {
      day(0.6); far(158); ground(164, '#1b2542'); tufts(170, 26, now, 50); g.fillStyle = 'rgba(86,78,88,0.7)'; g.fillRect(L, 198, R - L, 62); for (const y of [198, 260]) seg(L, y, R, y, GOLD, 0.5, 1); const m = s * 3; for (let n = 0; n < 10; n++) { const x = 22 + n * 37 + m * 0.6, y = 214 + (n % 2) * 26, k = ramp(s, 1 + n * 0.42, 2.2 + n * 0.42); light(x, y, lerp(4, 6.2, k), LAMP, lerp(0.45, 1, k)); if (k > 0.02) { haze(x, y, 34 * k, 32 * k, 0.6 * k, LAMP); ring(x, y, 11 + Math.sin(now * 1.5 + n), LAMP, 0.8 * k, 1.2); } spots(x, y, 9, lerp(1, 0.55, k), k); }
    },
    back({ s, now }) {
      day(0.55); far(146); ground(152, '#1b2542'); const Q = curve([44, 162], [70, 210], [150, 206], [236, 240]); road(curve([900, 330], [260, 262], [90, 220], [28, 156]), 56, 8); temple(28, 158, 0.5, now); for (let n = 0; n < 9; n++) folk(30 + (n % 5) * 8, 170 + Math.floor(n / 5) * 7, 0.85, 2.2);
      const t = ramp(s, 0.2, 4.6), [x, y] = Q(lerp(0.16, 1, t)), d = ramp(s, 4.4, 6); prints((q) => { const [a, c] = Q(lerp(0.16, 1, q)); return [a, c + 5]; }, t, LAMP, 1); jesus(276, 200, now); light(x, y + d * 6, lerp(3, 6, t), LAMP, 1); if (d > 0) { ell(x - 4, y + 13, 26 * d, 5 * d); ink(LAMP, 0.9 * d, 1.4); haze(x, y, 70 * d, 40 * d, 0.7, LAMP); } say(x, y + d * 6, -0.9, LAMP, ramp(s, 1.4, 2.4), now, 40, 0.6);
    },
    nine({ s, now }) {
      day(0.45); far(140); ground(146, '#1a2340'); const Q = curve([150, 330], [310, 250], [260, 190], [330, 150]); road(Q, 40, 7); temple(330, 154, 0.5, now); const t = ramp(s, 0, 5); for (let n = 0; n < 9; n++) { const [x, y] = Q(cl(0.62 + t * 0.32 - n * 0.032)); folk(x + (n % 2 ? 5 : -4), y - 3, 1, 2.4); }
      jesus(70, 192, now); light(100, 232, 6, LAMP, 1); ell(98, 243, 20, 4.4); ink(LAMP, 0.9, 1.3); const k = ramp(s, 1, 3.4); for (let n = 0; n < 9; n++) gone(142 + (n % 5) * 25 + (n > 4 ? 12 : 0), n > 4 ? 252 : 230, 7.4, 0.95 * k); say(70, 192, 0.5, GOLD, 1, now, 60, 0.4);
    },
    rise({ s, now }) {
      day(0.7); far(148); ground(154, '#1d2745'); const Q = curve([116, 244], [200, 248], [250, 214], [330, 158]); road(curve([-420, 300], [180, 262], [260, 216], [336, 156]), 60, 9); jesus(70, 200, now); say(70, 200, 0.3, GOLD, 1, now, 44, 0.45); plant('round', 290, 176, 1.2, now); plant('palm', 372, 186, 1.4, now);
      const u = ramp(s, 0, 1.8), t = ramp(s, 1.6, 6) * 0.55, [x, y] = Q(t); prints(Q, t, LAMP, 1.1); const Y = y - lerp(-4, 14, u); haze(x, Y, 90 * u, 70 * u, 1, LAMP); light(x, Y, lerp(5, 8, u), LAMP, 1); rings(x, Y, u, LAMP, 3, 15, now);
    },
    ask({ s, now }) {
      sky(1); far(196, 0.8); ground(202, '#151e39'); g.beginPath(); g.rect(-300, 128, 460, 90); fill('#1f2a4a'); ink(PALE, 1, 1.4); for (let y = 142, m = 0; y < 218; y += 12, m++) { seg(-300, y, 160, y, PALE, 0.18, 0.6); for (let x = -290 + (m % 2) * 13; x < 160; x += 26) seg(x, y, x, Math.min(218, y + 12), PALE, 0.14, 0.6); } seg(-306, 128, 166, 128, GOLD, 1, 2.6); for (const x of [20, 100]) { g.beginPath(); g.rect(x, 154, 13, 14); fill(`rgba(${GOLD},0.85)`); ink(GOLD, 1, 1); }
      const k = ramp(s, 0.6, 4); [[20, 114], [48, 108], [78, 115], [108, 109], [138, 114]].forEach(([x, y], n) => { phar(x, y, 1, 5); gaze(x, y, x + [-30, 20, 60, 90, 90][n] * (0.9 + 0.1 * Math.sin(now + n)), y - [62, 74, 58, 40, 6][n], PHAR, cl(k * 1.2 - n * 0.06), 8); }); jesus(236, 236, now); say(138, 114, 0.9, PHAR, 1, now, 34, 0.45);
    },
    amid({ s, now }) {
      sky(1); far(150, 0.6); ground(156, '#161f3b'); const k = ramp(s, 1, 5.4); haze(200, 206, lerp(20, 220, k), lerp(10, 100, k), 1.4 * k); for (let n = 0; n < 5; n++) { const q = (now * 0.16 + n / 5) % 1; ell(200, 208, 16 + q * 150, 6 + q * 52); ink(GOLD, 0.6 * (1 - q) * k, 1.4); }
      for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 70], t = (n / 24) * TAU + a * 0.3, r = [1, 0.62, 0.82][n % 3], x = 200 + Math.cos(t) * 150 * r, y = 208 + Math.sin(t) * 48 * r + c * 8 - 4; light(x, y, 3.8, n % 5 === 0 ? PHAR : LAMP, 1); if (k > 0.4) { ell(x, y + 7, 7, 2); fill(`rgba(255,226,158,${0.7 * (k - 0.4) / 0.6})`); } } for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 120], u = (now * 0.14 + d) % 1; ell(200 + (a - 0.5) * 190, 214 + (c - 0.5) * 50 - u * 34, 1.6, 1.6); fill(`rgba(255,226,158,${Math.sin(Math.PI * u) * k})`); }
    },
    long({ s, now }) {
      sky(0.7); hills(178, L, R, 1); g.fillStyle = '#10182f'; g.fillRect(L, 176, R - L, 500); clouds(0.8, 0); shape([[L, 330], [L, 250], [40, 226, 130, 206], [200, 192, 270, 206], [360, 228, R, 262], [R, 330]]); g.closePath(); fill('#222c4a'); ink(PALE, 1, 1.5); for (let n = 0; n < 12; n++) { const x = 144 + n * 10.4, y = 196 + Math.abs(n - 5.5) * 1.6 + (n % 2) * 12; folk(x, y, 1, 3.9); }
      const v = 1 - ramp(s, 0.8, 4.4); haze(200, 102, 110, 80, v); light(200, 102, 24, GOLD, v * 0.9); g.setLineDash([5, 5]); ring(200, 102, 28, PALE, 0.95, 1.6); for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU; seg(200 + Math.cos(a) * 36, 102 + Math.sin(a) * 36, 200 + Math.cos(a) * 48, 102 + Math.sin(a) * 48, PALE, 0.6, 1.2); } g.setLineDash([]);
    },
    flash({ s, now }) {
      sky(1); const k = ramp(s, 0.9, 1.9), a = k * (0.72 + 0.28 * Math.max(0, 1 - Math.max(0, s - 1.9) * 0.6)); g.fillStyle = `rgba(120,140,190,${0.42 * a})`; g.fillRect(L, -400, R - L, 1100); haze(200, 60, 520, 120, 1.1 * a, LAMP); far(186, 0.9); ground(192, '#1b2542'); for (let n = -4; n < 9; n++) house(n * 88 + 10, 204, 0.5, now + n, { lit: 0.4, open: 0.3 }); crowd(200, 240, 150, 14, 18, now);
      const P = []; for (let n = 0; n <= 110; n++) P.push([L + (n / 110) * (R - L) + (RND[n + 40][1] - 0.5) * 9, 70 + (RND[n + 7][0] - 0.5) * 19 + Math.sin(n * 0.16) * 24 + Math.sin(n * 0.41) * 9]); const m = Math.floor(P.length * k), Q = P.slice(0, m); if (Q.length > 1) { path(Q); ink('150,180,240', 0.45 * a, 11); path(Q); ink(LAMP, 0.9, 4.4); path(Q); ink('255,255,255', 1, 2); for (let n = 4; n < m; n += 7) { const [x, y] = P[n], e = n % 2 ? 1 : -1, q = RND[n][2]; path([[x, y], [x + 13, y + e * 14], [x + 19, y + e * 27], [x + 34, y + e * (36 + q * 16)]]); ink(LAMP, 0.85 * a, 1.5); path([[x + 19, y + e * 27], [x + 14, y + e * 44]]); ink(LAMP, 0.6 * a, 1); } }
    },
    alone({ s, now }) {
      sky(0.7); far(150, 0.6); ground(156, '#191f35'); for (const [x, y] of [[-70, 176], [40, 172], [336, 172], [440, 178]]) house(x, y, 0.7, now, { lit: 0.2, open: 0 }); const k = ramp(s, 0.4, 5.4); haze(200, 212, 60, 44, 0.8); gold(200, 212, 1, 6.4); rings(200, 212, 0.6, GOLD, 2, 12, now);
      for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU + 0.1, e = lerp(46, 150 + RND[n][0] * 40, k), x = 200 + Math.cos(t) * e, y = 212 + Math.sin(t) * e * 0.33; if (Math.abs(Math.cos(t)) < 0.3 && k > 0.3) continue; folk(x, y, 0.95, 3.2); for (let q = 1; q < 4; q++) { ell(x - Math.cos(t) * q * 9, y - Math.sin(t) * q * 3 + 5, 1.8, 1); fill(`rgba(${LAMP},${(0.55 - q * 0.12) * k})`); } } // 都转身走开
      const a = ramp(s, 1.6, 4); for (let m = 0; m < 4; m++) { const p = []; for (let q = 0; q <= 1.001; q += 0.05) p.push([lerp(142, 142 + 116 * a, q), 246 + m * 3 - Math.sin(q * Math.PI * 3 + m * 1.6) * 9]); path(p); ink('170,120,96', a, 2.2); for (let q = 1; q < p.length; q += 3) seg(p[q][0], p[q][1], p[q][0] + (q % 2 ? 4 : -4), p[q][1] - 8, RED, a, 1.5); } // 脚前是荆棘
    },
    tell({ s, now }) {
      sky(1); far(172, 0.6); ground(178, '#161f3b'); const k = ramp(s, 0.6, 3.4); jesus(200, 206, now); for (let n = 0; n < 12; n++) { const t = Math.PI * (-0.04 + (n / 11) * 1.08); folk(200 + Math.cos(t) * 100, 208 + Math.sin(t) * 38, 1, 3.8); }
      haze(96, 100, 130, 66, k); haze(312, 100, 120, 66, k, '236,140,90'); fade(k, () => { box(92, 120, 148, { lit: 1, door: 1 }); for (let n = 0; n < 3; n++) { const p = []; for (let x = 8; x <= 180; x += 8) p.push([x, 124 + n * 7 + Math.sin(x * 0.08 + now + n) * 2]); path(p); ink(LAMP, 0.8 - n * 0.2, 1.2); } for (const [x, y, z] of [[272, 126, 0.42], [324, 130, 0.46], [376, 124, 0.42]]) house(x, y, z, now + x, { stairs: 0 }); for (let n = 0; n < 7; n++) { const q = (now * 0.4 + n / 7) % 1; tongue(264 + n * 18, 56 + q * 40, 2.8, 12, now + n, 1 - q * 0.6); } }); say(200, 206, -Math.PI / 2, GOLD, 1, now, 44, 0.7);
    },
    noah({ s, now }) {
      day(0.55); far(128); ground(134, '#1d2745'); shape([[60, 150], [120, 118, 210, 118], [300, 118, 350, 150]]); g.closePath(); fill('#26304f'); ink(PALE, 0.7, 1.2); box(204, 122, 176, { lit: 1, door: 1 }); for (const [x, y] of [[-40, 186], [24, 178], [372, 180], [450, 188]]) house(x, y, 0.7, now + x);
      table(114, 226, 48); for (let n = 0; n < 7; n++) { const t = (n / 7) * TAU + now * 0.1; folk(114 + Math.cos(t) * 66, 224 + Math.sin(t) * 24, 1, 3.6); } jar(172, 250, 26, 1); wed(290, 236); for (let n = 0; n < 8; n++) folk(236 + n * 15.4, 254 + (n % 2) * 6 - Math.abs(Math.sin(now * 3 + n)) * 4, 1, 3.2);
    },
    flood({ s, now }) {
      sky(0.6); const k = ramp(s, 0.4, 6), Y = lerp(290, 140, k); hills(150, L, R, 0.9); g.fillStyle = '#1a2340'; g.fillRect(L, 149, R - L, 500); shape([[60, 164], [120, 130, 210, 130], [300, 130, 350, 164]]); g.closePath(); fill('#26304f'); ink(PALE, 0.7, 1.2);
      for (const [x, y, z] of [[-70, 206, 0.8], [36, 214, 0.8], [140, 226, 0.7], [268, 224, 0.7], [370, 212, 0.8], [470, 208, 0.8]]) house(x, y, z, now + x, { lit: 1 - k, open: 1 - k }); table(200, 248, 40);
      g.save(); g.globalAlpha = 0.72; pool(Y, now, '#1b3a68', 0.6); g.restore(); for (let n = 0; n < 5; n++) { const p = []; for (let x = L; x <= R; x += 7) p.push([x, Y + n * 9 + Math.sin(x * 0.03 + now * 1.3 + n) * (5 - n * 0.5)]); path(p); ink(LAMP, 0.95 - n * 0.16, 1.6 - n * 0.2); } box(204, Math.min(134, Y + 5) + Math.sin(now * 1.1) * 2, 190, { lit: 1, door: 2 });
    },
    sodom({ s, now }) {
      day(0.6); far(136); ground(142, '#231f35'); for (const [x, y, z] of [[-80, 168, 0.8], [30, 162, 0.7], [118, 158, 0.6], [470, 164, 0.8]]) house(x, y, z, now + x); // 买卖
      seg(24, 190, 24, 240, WOOD, 1, 2.8); seg(112, 190, 112, 240, WOOD, 1, 2.8); path([[16, 186], [120, 186], [124, 200], [12, 200]]); g.closePath(); fill('#7a4436'); ink(GOLD, 1, 1.3); g.beginPath(); g.rect(28, 224, 80, 9); fill('#4a3826'); ink(GRAIN, 1, 1.3); sack(44, 224, 0.7); jar(66, 224, 20, 1); jar(88, 224, 17, 1); folk(56, 208, 1, 4); folk(98, 246, 1, 4); folk(76, 252, 1, 4);
      const k = ramp(s, 0.4, 5.6); for (let n = 0; n < 6; n++) { seg(142, 214 + n * 9, 226, 212 + n * 9, GRAIN, 0.5, 1); } for (let n = 0; n < 7; n++) { const q = cl(k * 8 - n); if (q > 0) plant('wheat', 148 + n * 12, 218 + (n % 3) * 16, 0.75 * q, now, n); } folk(148 + k * 74, 246, 1, 4); // 栽种
      // 盖房：墙一层一层往上
      const rows = Math.floor(1 + k * 5.99); for (let r = 0; r < rows; r++) for (let n = 0; n < 6; n++) { g.beginPath(); g.rect(256 + n * 18 + (r % 2) * 6, 232 - r * 11, 17, 10); fill('#6a5038'); ink(GRAIN, 1, 1); } for (const x of [250, 380]) seg(x, 244, x, 150, WOOD, 1, 2.4); seg(246, 172, 384, 172, WOOD, 1, 2.4); folk(270, 166, 1, 4); folk(340, 166, 1, 4); folk(310, 256, 1, 4); for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(326 + n * 15, 250 - (n % 2) * 4, 14, 8); fill('#6a5038'); ink(GRAIN, 1, 1); }
    },
    fire({ s, now }) {
      g.fillStyle = '#170f1a'; g.fillRect(L, -400, R - L, 1100); haze(250, 60, 380, 170, 1, '226,110,60'); hills(168, L, R, 0.7); ground(172, '#241a24'); for (const [x, y, z] of [[190, 190, 0.7], [264, 194, 0.8], [344, 190, 0.8], [430, 194, 0.8], [520, 190, 0.8]]) house(x, y, z, now + x, { lit: 0.6, open: 0.3 }); const k = ramp(s, 0.4, 3); blaze(156, 800, 212, 44 * k + 2, now, k, 20);
      for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 50], q = (now * (0.28 + d * 0.2) + c) % 1, x = 120 + a * 640, y = -30 + q * 222; seg(x + 11, y - 34, x, y, n % 3 ? '232,130,70' : '240,214,120', 0.85 * k, 2); tongue(x, y + 4, 3.4, 13, now + n, k); }
      const t = ramp(s, 0, 6.6), x = lerp(130, 40, t), y = lerp(212, 246, t); prints((q) => [lerp(130, 40, q), lerp(218, 252, q)], t, TEAL, 1, 0.09); light(x, y, 6, TEAL, 1); rings(x, y, 0.8, TEAL, 2, 12, now);
    },
    reveal({ s, now }) {
      sky(1); const k = ramp(s, 1, 5); far(176, 0.6); ground(182, '#161f3b'); haze(200, 30, 460 * k + 30, 190 * k + 10, 1.6 * k); haze(200, 40, 120 * k + 1, 70 * k + 1, 1.6 * k, '255,238,200'); clouds(0.85, 40 + 230 * k);
      for (let n = -3; n < 8; n++) house(n * 92 + 16, 196 + (n % 2) * 6, 0.62, now + n, { lit: 0.6, open: 0.6 }); table(124, 236, 34); for (let n = 0; n < 5; n++) folk(90 + n * 17, 226 + (n % 2) * 24, 1, 3.4); sack(258, 246, 0.8); jar(282, 248, 24, 1); folk(240, 236, 1, 3.6); folk(302, 236, 1, 3.6); folk(336, 246, 1, 3.6);
    },
    roof({ s, now }) {
      day(0.65); far(170); ground(176, '#1d2745'); // 近看一座房子：屋顶上的人，屋里的东西，屋外的石阶
      g.beginPath(); g.rect(40, 116, 170, 122); fill('#1b2546'); ink(PALE, 1, 1.6); g.beginPath(); g.rect(52, 132, 146, 106); fill('#6a4c34'); haze(125, 190, 90, 60, 0.9); seg(32, 116, 210, 116, GOLD, 1, 4); for (let n = 0; n < 8; n++) { ell(56 + n * 19, 124, 3, 3); fill('#4a3826'); ink(GOLD, 0.8, 0.9); } jar(76, 232, 42, 1); jar(106, 232, 30, 1); sack(136, 232, 1.1); stack(168, 230, 6, 9); bale(182, 204, 22, 14, 1); for (let n = 0; n < 8; n++) { g.beginPath(); g.rect(210, 238 - (n + 1) * 15, 12 + (7 - n) * 9, 15); fill('#2c3859'); ink(PALE, 0.9, 1.1); }
      const t = ramp(s, 1.6, 6), P = [[126, 104], [212, 106], [300, 230], [430, 214]], u = t * 2.5, i = Math.min(2, Math.floor(u)), x = lerp(P[i][0], P[i + 1][0], cl(u - i)), y = lerp(P[i][1], P[i + 1][1], cl(u - i)); for (let q = 0; q < u - 0.06; q += 0.13) { const j = Math.min(2, Math.floor(q)); ell(lerp(P[j][0], P[j + 1][0], q - j), lerp(P[j][1], P[j + 1][1], q - j) + 8, 2.4, 1.4); fill(`rgba(${GOLD},0.8)`); } gold(x, y, 1, 6);
      for (let n = 0; n < 5; n++) seg(300 + n * 26, 180, 260 + n * 44, 300, GRAIN, 0.4, 1);
    },
    salt({ s, now }) {
      g.fillStyle = '#1a1420'; g.fillRect(L, -400, R - L, 1100); haze(84, 130, 220, 110, 1, '226,110,60'); hills(160, L, R, 0.7); ground(166, '#262235'); for (const [x, z] of [[-60, 0.5], [16, 0.54], [84, 0.6], [150, 0.5]]) house(x, 176, z, now + x, { lit: 0.6, open: 0.2 }); blaze(-420, 180, 184, 34, now, 1, 15);
      const k = ramp(s, 2, 5.4), x = 246, y = 244; for (let q = 0; q < 1; q += 0.09) { ell(lerp(150, x - 12, q), lerp(190, y - 4, q) + (Math.round(q * 11) % 2) * 3, 2.2, 1.3); fill(`rgba(${ROSE},0.75)`); } gaze(x - 6, y - 64, 110, 150, ROSE, 1, 9); const u = ramp(s, 1.4, 6.6); prints((q) => [lerp(262, 372, q), lerp(236, 218, q)], u, TEAL, 1, 0.09); light(lerp(262, 372, u), lerp(230, 212, u), 5.4, TEAL, 1);
      if (k > 0) { const h = 112 * k; haze(x, y - h * 0.5, 60, 80, 0.8 * k, SALT); shape([[x - 30, y], [x - 34, y - h * 0.12, x - 24, y - h * 0.2], [x - 30, y - h * 0.34, x - 20, y - h * 0.44], [x - 25, y - h * 0.58, x - 16, y - h * 0.68], [x - 20, y - h * 0.84, x - 10, y - h * 0.92], [x - 2, y - h * 1.03, x + 7, y - h * 0.95], [x + 18, y - h * 0.88, x + 13, y - h * 0.74], [x + 23, y - h * 0.62, x + 17, y - h * 0.5], [x + 28, y - h * 0.4, x + 21, y - h * 0.27], [x + 34, y - h * 0.15, x + 30, y]]); g.closePath(); fill('#c3cce2'); ink('255,255,255', 1, 1.8); for (const [a, c, d] of RND.slice(60, 88)) { const v = c * h * 0.86, w = 20 * (1 - (v / 112) * 0.35), X = x + (a - 0.5) * 2 * w * 0.8, Y = y - 4 - v; path([[X, Y - 4 - d * 3], [X + 4, Y], [X, Y + 4], [X - 4, Y]]); g.closePath(); fill(d > 0.5 ? '#eef2fb' : '#a2aecd'); ink('255,255,255', 0.8, 0.8); } for (let n = 0; n < 9; n++) { ell(x - 38 + n * 10, y + 4 + (n % 2) * 4, 5, 2.6); fill('#d7deef'); } }
      rose(x, y - lerp(10, 70, k), 1 - k * 0.94, 6);
    },
    life({ s, now }) {
      sky(0.9); far(166, 0.6); ground(172, '#161f3b'); const k = ramp(s, 0.6, 4.6), u = ramp(s, 1, 3.4), v = ramp(s, 4, 7);
      // 左：把东西都抱在身边，墙一层层砌起来，里面的光灭了。右：什么都放下，光先只剩一圈，又亮起来
      g.fillStyle = `rgba(8,10,20,${0.7 * k})`; g.fillRect(64, 158, 72, 90); sack(78, 248, 0.8); jar(122, 248, 24, 1); purse(100, 249, 0.7, 1); light(100, 206, 6.4, LAMP, 1 - k * 0.98); ring(100, 206, 9, PALE, 0.95 * k, 1.6); const S = []; for (let r = 0; r < 6; r++) for (let n = 0; n < 3; n++) S.push([-1, r, n], [1, r, n]); S.forEach(([e, r, n], m) => { const q = cl(k * 1.3 * S.length - m); if (q <= 0) return; const x = 100 + e * (44 + n * 17), y = 248 - r * 13 - (1 - q) * 30; fade(q, () => { g.beginPath(); g.rect(x - 8, y - 12, 16, 12); fill('#6a5038'); ink(GRAIN, 0.95, 1.1); }); }); if (k > 0.75) fade((k - 0.75) * 4, () => { for (let n = 0; n < 9; n++) { g.beginPath(); g.rect(24 + n * 17, 157, 16, 12); fill('#6a5038'); ink(GRAIN, 0.95, 1.1); } });
      const a = lerp(1 - u * 0.95, 1, v), x = 300; purse(x - 62, 254, 0.9, 1); sack(x + 52, 254, 0.9); jar(x + 74, 252, 26, 1); bale(x - 36, 260, 20, 12, 1); ring(x, 206, 8, PALE, u * (1 - v), 1.4); haze(x, 204, 130 * v, 110 * v, 1.2); gold(x, 206, a, lerp(6, 11, v)); rings(x, 206, v, GOLD, 4, 19, now);
    },
    bed({ s, now }) {
      room(190); g.beginPath(); g.rect(176, 62, 48, 50); fill('#0c1530'); for (let n = 0; n < 7; n++) { ell(182 + RND[n][0] * 36, 68 + RND[n][1] * 38, 1.1, 1.1); fill(`rgba(${LAMP},1)`); } g.beginPath(); g.rect(176, 62, 48, 50); ink(GOLD, 1, 1.8); jar(24, 206, 44, 0.9); seg(346, 197, 388, 197, WOOD, 1, 4); for (const x of [350, 384]) seg(x, 197, x, 212, WOOD, 1, 3); lamp(364, 189, 1.1, 0.5, now);
      // 铺在地上的褥子：两个枕头，一条毯子
      ell(200, 236, 150, 26); fill('rgba(4,7,16,0.45)'); shape([[70, 246], [84, 210], [92, 202, 110, 202], [292, 202], [312, 202, 318, 212], [334, 246], [330, 256, 310, 256], [92, 256], [68, 256, 70, 246]]); g.closePath(); fill('#6d6450'); ink(GRAIN, 1, 1.6); for (const x of [146, 254]) { shape([[x - 32, 212], [x - 34, 200, x - 20, 200], [x + 20, 200], [x + 34, 200, x + 32, 212], [x, 218, x - 32, 212]]); g.closePath(); fill('#a9b4d2'); ink(LAMP, 1, 1.3); } shape([[78, 250], [92, 222], [140, 214, 200, 221], [262, 214, 310, 222], [328, 250], [262, 262, 200, 255], [130, 262, 78, 250]]); g.closePath(); fill('#5a3f5e'); ink(ROSE, 1, 1.5); for (const [x, d] of [[120, -6], [158, -3], [200, 0], [242, 3], [280, 6]]) { shape([[x, 220], [x + d - 4, 236, x + d * 1.6, 254]]); ink(ROSE, 0.4, 1.3); }
      const k = ramp(s, 1.6, 5.4); folk(146, 198, 1, 7); gone(254, 198, 10, 0.95 * k); const x = lerp(254, 200, k), y = lerp(198, 88, k); for (let q = 0.12; q < k; q += 0.06) { ell(lerp(254, 200, q), lerp(198, 88, q), 1.4, 1.4); fill(`rgba(${LAMP},0.7)`); } light(x, y, lerp(7, 5, k), LAMP, 1);
    },
    mill({ s, now }) {
      day(0.3); far(150, 0.6); ground(156, '#1a2340'); house(52, 174, 1, now); house(372, 176, 0.9, now); const a = Math.min(s, 6.5) * 0.9; ell(200, 246, 76, 16); fill('#5a4a30'); ink(GRAIN, 0.9, 1.2); millstone(200, 228, 54, 0.3, 0); millstone(200, 208, 46, 0.3, a); seg(200 + Math.cos(a) * 34, 208 + Math.sin(a) * 10, 200 + Math.cos(a) * 34, 182 + Math.sin(a) * 10, WOOD, 1, 5); for (let n = 0; n < 30; n++) { const [p, q, r] = RND[n + 30], t = p * Math.PI; ell(200 + Math.cos(t) * (58 + q * 14), 248 + Math.sin(t) * (8 + q * 4), 1.8 + r, 1.4); fill('rgba(246,230,196,0.95)'); } sack(316, 252, 1.1);
      const k = ramp(s, 2, 5.6); rose(122, 212, 1, 7); gone(278, 212, 10, 0.95 * k); const x = lerp(278, 330, k), y = lerp(212, 82, k); for (let q = 0.12; q < k; q += 0.05) { ell(lerp(278, 330, q), lerp(212, 82, q), 1.4, 1.4); fill(`rgba(${ROSE},0.75)`); } rose(x, y, 1, lerp(7, 5.4, k));
    },
    eagles({ s, now }) {
      day(0.7); far(176); ground(182, '#2a2434'); rocks([[40, 206, 1.4], [350, 212, 1.7], [100, 258, 1], [-80, 230, 2], [480, 226, 2]]); // 地上那一具，用布盖着
      shape([[128, 248], [132, 230, 160, 230], [196, 224, 236, 226], [270, 226, 276, 248], [204, 256, 128, 248]]); g.closePath(); fill('#8d97b8'); ink(LAMP, 1, 1.6); for (const x of [158, 186, 214, 244]) { shape([[x, 231], [x - 6, 239, x - 3, 249]]); ink('60,72,110', 0.8, 1.2); }
      const k = ramp(s, 0, 5.4); for (let n = 0; n < 6; n++) { const t = n * 1.047 + now * 0.24, r = lerp(1.7, 1, k), x = 204 + Math.cos(t) * (104 + (n % 2) * 44) * r, y = lerp(60, 104, k) + Math.sin(t) * (36 + (n % 2) * 14); eagle(x, y, lerp(0.36, 0.5, k), now + n, t + Math.PI); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
