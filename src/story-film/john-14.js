// 《约翰福音》第 14 章故事版的画面：有许多住处的家、道路、腓力的请求、另一位帮助者、留下的平安。
// 这一章几乎全是耶稣说的话：每一刻画他话里说到的东西，只在开头两刻和最后一刻回到楼上那间屋子。
// 光的说法照第 1、13 章：耶稣 金，彼得 橙，别的门徒 蓝白（正在说话的外面多一圈），世界上的众人 灰蓝；父 只有高处的大光；圣灵 一只鸽子的光影；这世界的统治者 一团红黑的影。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, JOHN, RND, STONE, WINE } from './john-1.js';
import { talk } from './john-13.js';

const GREY = '132,146,184';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('还是那顿晚饭', 'left', 5.5, {}),
  b('你们心里不要烦乱。你们信上帝', 'left', 6.5, { calm: 1 }),
  b('有许多住处', 'house', 8.5),
  b('他就会再来', 'fetch', 7.5),
  b('怎么能知道那条路呢', 'mist', 7),
  b('我是道路', 'way', 8.5),
  b('并且已经看见他了', 'within', 7, { near: 1 }),
  b('把父显给我们看，我们就满足了', 'show', 6.5),
  b('看见了我的，就是看见了父', 'within', 7.5, { near: 1, seen: 1 }),
  b('我在父里面，父在我里面，你不信吗', 'within', 8, { near: 1, seen: 1, both: 1 }),
  b('也要因这些事本身而信', 'works', 8.5),
  b('并且要做比这些更大的事', 'greater', 8),
  b('奉我的名无论求什么', 'ask', 7.5),
  b('另外给你们一位帮助者', 'helper', 8),
  b('世界不能接受这位帮助者', 'world', 7.5),
  b('不会撇下你们作孤儿', 'orphans', 7.5),
  b('世界就不再看见我了', 'ridge', 8),
  b('到那一天', 'nest', 8),
  b('有了他的命令又遵守的', 'keeps', 8),
  b('不是加略人犹大', 'inside', 7),
  b('在他那里安家', 'dwell', 8),
  b('不爱我的人，就不遵守我的话', 'shut', 7),
  b('让他们想起他说过的一切话', 'remind', 8.5),
  b('我把平安留给你们', 'peace', 8),
  b('因为父比他大', 'greatest', 7.5),
  b('好让事情发生的时候', 'marks', 7.5),
  b('这世界的统治者要来了', 'ruler', 7.5),
  b('起来，我们离开这里吧', 'rise', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { left: { calm: 0 }, within: { near: 0, seen: 0, both: 0 } });

/** 大房子剖开来看的一间一间：[左, 顶, 宽, 高]，一家人一代代往上加盖的样子，高低不齐 */
const ROOMS = [[30, 180, 70, 46], [100, 172, 62, 54], [226, 178, 54, 48], [280, 168, 90, 58], [54, 126, 66, 50], [122, 132, 50, 38], [178, 126, 58, 46], [292, 118, 64, 48], [66, 80, 48, 42], [186, 80, 60, 42], [304, 76, 44, 40]];

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, sky } = K;
  const T = talk(K), { arc, basin, box, crew, curve, doors, dove, fade, far, flat, friend, glow, ground, haze, high, house, jesus, lamp, land, loaf, mat, olive, one, prints, rings, road, say, shape, stoneJar, tufts, upper, village, zoom } = T;
  const dim = (x, y, r = 4, a = 1) => { ell(x, y, r, r); fill(`rgba(84,96,132,${a})`); ink(GREY, 0.85 * a, 1); };

  return {
    left({ s, now, p }) {
      // 犹大的垫子空了，门还开着；大家的光乱晃，听他说话以后慢慢定下来
      const c = p.calm; zoom(1, 200, lerp(172, 164, c), lerp(1.12, 1.6, c)); upper(now); box(6, 60, 34, 74, '#03050c', STONE, 0.9, 1.6); crew(now, { judas: 0, r: 5.3, shake: 2.2 * (1 - c), warm: c }); jesus(200, 142, now, 9, 1, 3); if (c > 0.02) for (let m = 0; m < 3; m++) { const q = (now * 0.2 + m / 3) % 1; ell(200, 174, 30 + q * 170, 10 + q * 70); ink(GOLD, 0.55 * c * (1 - q), 1.4); } g.restore();
    },
    house({ s, now }) {
      // 一座很大的房子剖开来看：他一间一间走过去，走到哪一间，哪一间就铺好席、点上灯
      const t = cl((s - 0.4) / 7.2) * 11, i = Math.min(10, Math.floor(t)), e = i < 10 ? ramp(t - i, 0.45, 1) : 0, C = (n) => [ROOMS[n][0] + ROOMS[n][2] / 2, ROOMS[n][1] + ROOMS[n][3] - 15]; sky(1); high(0.9); far(214, 0.6); ground(226, '#18213e'); olive(-20, 238, 1.2, now); olive(420, 240, 1.2, now);
      box(162, 172, 64, 54, '#2b3554', STONE, 1, 1.5); ROOMS.forEach(([x, y, w, h]) => { box(x - 4, y - 3, w + 8, h + 5, '#2b3554', STONE, 0.95, 1.3); box(x - 7, y - 7, w + 14, 5, '#4a4a56', STONE, 1, 1.1); for (let q = x + 6; q < x + w; q += 13) { ell(q, y - 0.5, 1.7, 1.7); fill('#7a5a3a'); } }); for (let n = 0; n < 5; n++) box(370 + 1, 226 - (n + 1) * 11, (5 - n) * 9, 11, '#2a3856', STONE, 0.8, 1); box(184, 182, 32, 46, '#0a0f1f', GOLD, 1, 1.6); { const q = g.createLinearGradient(0, 182, 0, 228); q.addColorStop(0, 'rgba(196,140,76,0.7)'); q.addColorStop(1, 'rgba(255,226,158,0.95)'); box(185, 183, 30, 45, q); } for (let n = 0; n < 3; n++) box(178 - n * 7, 228 + n * 5, 44 + n * 14, 5, '#39425f', STONE, 0.9, 1);
      ROOMS.forEach(([x, y, w, h], n) => { const k = ramp(t, n + 0.05, n + 0.5); box(x, y, w, h, '#0c1226', STONE, 0.6, 1); if (k > 0) { const q = g.createRadialGradient(x + w / 2, y + h * 0.7, 3, x + w / 2, y + h / 2, w * 0.75); q.addColorStop(0, `rgba(250,206,130,${0.85 * k})`); q.addColorStop(1, `rgba(140,92,58,${0.55 * k})`); box(x, y, w, h, q, GOLD, k, 1.2); fade(k, () => { mat(x + w * 0.5, y + h - 3, w * 0.34); lamp(x + 11, y + 14, now, k, 0.55); }); } }); const [x0, y0] = C(i), [x1, y1] = C(Math.min(10, i + 1)); jesus(lerp(x0, x1, e), lerp(y0, y1, e), now, 7, 1, 2);
    },
    fetch({ s, now }) {
      // 他从亮着的家那里走回来，接上他们，再一起往那里去
      const P = curve([46, 252], [120, 270], [190, 200], [318, 176]), a = ramp(s, 0.2, 2.8), c = ramp(s, 3.2, 7); sky(1); high(0.8, 320, 20); far(156, 0.8); ground(162, '#1b2442'); tufts(178, 90, now, 40); haze(320, 150, 150, 90, 1); road(P, 30, 9); house(322, 176, 1.05, now, { up: 1, stair: 1 });
      const t = c > 0 ? lerp(0.16, 0.9, c) : lerp(0.92, 0.16, a), [x, y] = P(t); prints(P, 0.92, GOLD, 1, 0.05, c > 0 ? 0.16 : Math.min(0.9, t)); for (let n = 10; n >= 0; n--) { const q = Math.max(0, c > 0 ? t - 0.05 - n * 0.036 : 0.02 + (n % 5) * 0.024), [u, v] = P(q), w = 1 - ramp(c, 0, 0.3); friend(n, u + ((n % 3) - 1) * 13 * w - 8 * w, v - 6 + (n % 2 ? 7 : -7) * (1.2 - q) + ((n % 4) - 1.5) * 9 * w, now, 5.4 - q * 1.8); } jesus(x, y - 6, now, lerp(9.4, 6.4, t), 1, 3);
    },
    mist({ s, now }) {
      // 多马往前看：路走进雾里就不见了
      const k = ramp(s, 0.6, 4.8), P = curve([110, 292], [150, 232], [210, 220], [250, 160]); sky(0.8); far(140, 0.6); ground(146, '#1f2745'); tufts(160, 100, now, 40); road(P, 40, 8); for (const [n, u, v] of [[1, 40, 236], [1, 60, 254], [0, 32, 256], [1, 196, 262], [1, 214, 248], [1, 228, 266]]) friend(n, u, v, now, 5, 0.9); const x = lerp(122, 142, ramp(s, 0, 3)), y = lerp(256, 236, ramp(s, 0, 3));
      for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 10]; haze(L + a * (R - L) + Math.sin(now * 0.3 + n) * 14, 146 + c * 46, 150 + d * 70, 26 + d * 14, 0.85 * k, '118,130,166'); } haze(240, 176, 190, 46, 1.5 * k, '128,140,176'); one(x, y, LAMP, 7, 1, now); ring(x, y, 13, LAMP, 0.8, 1.2); for (let m = 0; m < 2; m++) { const P2 = (q) => [x + (m ? 1 : -1) * q * 46 + 6 * q, y - 4 - q * 22]; prints(P2, ramp(s, 2 + m * 2, 3.6 + m * 2), LAMP, 0.8, 0.22); }
    },
    way({ s, now }) {
      // 从他那里伸出去一条发亮的路，一直通到高处的大光；人踏上去，一个跟着一个往上走
      const k = ramp(s, 0.2, 3.4), P = (t) => [200 + Math.sin(t * 4.2) * 46 * (1 - t), lerp(250, 6, t ** 0.86)], W = (t) => lerp(34, 4, t ** 0.7); sky(1); high(0.6 + 0.5 * k); far(186, 0.5); ground(186, '#111930', 0.4); const A = [], B = []; for (let t = 0; t <= k + 0.001; t += 0.02) { const [x, y] = P(t); A.push([x - W(t), y]); B.unshift([x + W(t), y]); } if (A.length > 1) { path([...A, ...B]); g.closePath(); const q = g.createLinearGradient(0, 260, 0, 0); q.addColorStop(0, 'rgba(150,116,66,0.9)'); q.addColorStop(1, 'rgba(255,236,190,0.95)'); fill(q); path(A); ink(HOLY, 0.9, 1.4); path(B); ink(HOLY, 0.9, 1.4); } haze(200, 236, 150, 60, 1.1);
      jesus(P(0.03)[0], P(0.03)[1] - 4, now, 11, 1, 3); for (let n = 0; n < 11; n++) { const q = cl((s - 3 - n * 0.32) / 4.4) * (0.94 - n * 0.066), [x, y] = P(0.08 + q * 0.92), u = 60 + (n % 6) * 14 + (n > 5 ? 200 : 0), v = 232 + (n % 3) * 9, w = ramp(q, 0, 0.09); friend(n, lerp(u, x, w), lerp(v, y - 4, w), now, lerp(5.2, 2.8, q)); }
    },
    show({ s, now }) {
      // 腓力抬头往天上找：云盖着，只有云缝里漏出一点亮
      const k = ramp(s, 0.4, 4); sky(0.9); high(0.55); g.save(); g.translate(0, 44); K.clouds(1, 0); g.translate(38, 34); K.clouds(0.9, 0); g.restore(); far(196, 0.8); ground(202, '#18213e'); jesus(286, 222, now, 9, 1, 3); for (const [n, x, y] of [[1, 324, 244], [0, 350, 226], [1, 248, 250], [1, 52, 244], [1, 78, 254]]) friend(n, x, y, now, 5); const x = 150, y = 226; one(x, y, LAMP, 7, 1, now); ring(x, y, 13, LAMP, 0.8, 1.2); say(x, y, -Math.PI / 2, now, LAMP, k, 96, 16, 0.34);
    },
    within({ s, now, p, B }) {
      // 就看着他：越看越近，他里面就是高处那片大光；大光里面有他，他里面有大光
      const v = p.seen, w = p.both, M = arc(200, 214, 172, 36, 11); sky(1); high(lerp(0.75, 0.35, v) * (1 - w)); ground(232, '#141d38', 0.5); const x = 200, y = lerp(178, 146, v), r = lerp(lerp(13, 22, p.near), 52, v);
      if (B.p.both) { const q = 0.5 - 0.5 * Math.cos(cl(s / 7.4) * TAU * 1.5), R0 = lerp(30, 100, q), r0 = lerp(100, 30, q); glow(x, y, 0.5, now, 170); for (const [c, rr] of R0 > r0 ? [[HOLY, R0], [GOLD, r0]] : [[GOLD, r0], [HOLY, R0]]) { const hot = rr < 65; haze(x, y, rr * 1.7, rr * 1.45, 1.2, c); if (hot) light(x, y, rr * 0.8, c, 1); else { haze(x, y, rr * 1.35, rr * 1.2, 1.5, c); for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU + now * 0.05, f = 0.86 + 0.16 * Math.sin(n * 2.4 + now); seg(x + Math.cos(t) * rr * f, y + Math.sin(t) * rr * 0.9 * f, x + Math.cos(t) * rr * (f + 0.2), y + Math.sin(t) * rr * 0.9 * (f + 0.2), c, 0.8, 1.6); } } } }
      else { haze(x, y, r * 5, r * 4, 1.1); if (v > 0.02) glow(x, y, 0.75 * v, now, 170); light(x, y, r * 0.86, GOLD, 1); ring(x, y, r * 1.35, GOLD, 0.8, 1.4); ring(x, y, r * 1.62, GOLD, 0.45, 1.2); if (v > 0.02) haze(x, y, r * 1.5, r * 1.5, 1.9 * v, '255,252,240'); if (v < 0.9) for (let n = 0; n < 12; n++) { const q = (now * 0.22 + n / 12) % 1; ell(x + Math.sin(n * 3) * 14 * (1 - q), lerp(10, y, q), 2, 2.6); fill(`rgba(${HOLY},${Math.sin(q * Math.PI) * (1 - v) * p.near})`); } }
      M.forEach(([a, c], n) => friend(n === 3 ? 0 : 1, a, c, now, 5.2)); if (v > 0.3 && w < 0.3) ring(...M[8], 11, LAMP, 0.8, 1.2);
    },
    works({ s, now }) {
      // 他说话，后面的大光就一件一件做出来（都是这卷书前面写过的）：水变成的酒、饼和鱼、拿起来的褥子、池子边看得见了的人
      sky(0.9); high(0.7); ground(168, '#1a2341'); glow(200, 62, 0.45, now, 110); jesus(200, 62, now, 11, 1, 3); const X = [58, 154, 252, 346];
      X.forEach((x, n) => { const k = ramp(s, 0.7 + n * 1.6, 2.2 + n * 1.6); if (k > 0) { for (let m = 0; m < 14; m++) { const q = m / 14; if (q > k * 1.4) break; ell(lerp(200, x, q), lerp(76, 178, q) - Math.sin(q * Math.PI) * 14, 1.8, 1.8); fill(`rgba(${m % 2 ? HOLY : GOLD},${0.4 + 0.6 * Math.abs(Math.sin(now * 2 - m * 0.5))})`); } haze(x, 212, 66 * k, 50 * k, k); }
        fade(0.22 + 0.78 * k, () => {
          if (n === 0) { stoneJar(x - 8, 240, 0.88, k, WINE, 0); T.bowl(x + 26, 242, 0.95, k, WINE); if (k > 0) { shape([[x + 10, 176], [x + 28, 178, x + 26, 226]]); ink(WINE, k, 3.2); } }
          else if (n === 1) { shape([[x - 32, 214], [x - 26, 238, x - 12, 240], [x + 12, 240], [x + 26, 238, x + 32, 214]]); g.closePath(); fill('#6a4e34'); ink('236,196,140', 1, 1.3); for (let m = -3; m < 4; m++) seg(x + m * 8, 216, x + m * 6, 239, '236,196,140', 0.5, 1); for (const [a, c] of [[-20, 210], [0, 208], [19, 211], [-10, 202], [10, 202]]) loaf(x + a, c, 10); T.slim(x + 2, 194, 0.8, 0); }
          else if (n === 2) { at(x, lerp(238, 214, k), -0.34 * k, () => { g.beginPath(); g.roundRect(-27, -7, 54, 14, 7); fill('#6a5438'); ink('236,196,140', 1, 1.4); ell(27, 0, 4, 7); fill('#8a6c48'); ink('236,196,140', 1, 1.1); for (const e of [-12, 10]) seg(e, -7, e, 7, '236,196,140', 1, 1.8); }); one(x + 4, lerp(222, 192, k), LAMP, 6, 1, now); prints((q) => [x - 30 + q * 60, 250], k, LAMP, 0.9, 0.2); }
          else { ell(x, 236, 42, 12); fill('#24507c'); ink(STONE, 1, 1.6); ell(x, 235, 28 * k, 7 * k); ink('220,236,255', 0.8, 1.1); one(x, 206, LAMP, lerp(3, 8, k), 1, now); rings(x, 206, k, LAMP, 2, 14, now); }
        }); });
    },
    greater({ s, now }) {
      // 他往高处去；他们往四面走开，走到哪里，哪里的村子就亮起来
      const k = ramp(s, 0.4, 7), u = ramp(s, 0, 4); sky(1); high(0.6 + 0.4 * u); far(138, 0.7); ground(144, '#1a2442'); const V = [[-70, 162, 0.36], [36, 160, 0.34], [128, 156, 0.26], [274, 156, 0.26], [366, 160, 0.34], [470, 162, 0.36], [-30, 214, 0.5], [70, 244, 0.46], [330, 244, 0.46], [430, 216, 0.5], [200, 246, 0.4]];
      V.forEach(([x, y, z], n) => { const d = Math.hypot(x - 200, y - 188) / 270, q = ramp(k, d * 0.7 + 0.1, d * 0.7 + 0.3); village(x, y, z, 0.12 + 0.88 * q, now, n); haze(x, y - 16 * z, 130 * z * q, 80 * z * q, 1.2 * q); const t = cl(k / (d * 0.7 + 0.2)); prints((e) => [lerp(200, x, e), lerp(188, y + 5, e)], t, n === 4 ? JOHN : LAMP, 0.8, 0.12); friend(n === 4 ? 0 : 1, lerp(200, x, t), lerp(188, y + 5, t), now, 4.8); }); jesus(200, lerp(184, 24, u), now, lerp(9, 7, u), 1, 3);
    },
    ask({ s, now }) {
      // 一句一句的请求从下面升上去，到他那里亮一下，就落回来，落到求的人手里
      sky(1); high(0.8); jesus(200, 66, now, 11, 1, 3); glow(200, 66, 0.4, now, 100); ground(212, '#18213e');
      [34, 68, 102, 136, 170, 202, 234, 268, 302, 336, 368].forEach((x, n) => { const y = 238 + (n % 2) * 9, t = cl((s - 0.4 - ((n * 4) % 11) * 0.34) / 3.2), up = cl(t * 2), dn = cl(t * 2 - 1); friend(n === 3 ? 0 : 1, x, y, now, 5.4); if (t > 0 && dn < 1) { const a = dn > 0 ? 1 - dn : up, c = dn > 0 ? GOLD : LAMP; for (let m = 1; m < 6; m++) { const e = cl(a + (dn > 0 ? m : -m) * 0.05); ell(lerp(x, 200, e), lerp(y - 12, 72, e), 2.2 - m * 0.3, 2.2 - m * 0.3); fill(`rgba(${c},${0.6 - m * 0.1})`); } light(lerp(x, 200, a), lerp(y - 12, 72, a), 3.4, c, 1); } if (dn >= 1) { haze(x, y - 8, 28, 26, 1); light(x, y - 14, 3.6, GOLD, 1); } });
    },
    helper({ s, now }) {
      // 他向高处求；从那片大光里来了另一位，一只鸽子的光影，停在他们中间不走
      const k = ramp(s, 1.6, 6.4), y = lerp(2, 152, k); sky(1); high(1); haze(200, y, 210, 130, 0.9 * k + 0.1, HOLY); ground(196, '#18213e'); jesus(56, 160, now, 9, 1, 3); say(56, 160, -0.85, now, GOLD, 1 - k * 0.7, 80, 16, 0.32); for (let n = 0; n < 11; n++) { const u = n / 11; if (u < k) { ell(200 + Math.sin(u * 8) * 22 * (1 - u), lerp(0, 150, u), 1.8, 1.8); fill(`rgba(${HOLY},0.5)`); } } if (s > 1) dove(200 + Math.sin(k * 8) * 22 * (1 - k), y, lerp(0.5, 1.15, k), now * lerp(1, 0.4, k), ramp(s, 1, 2)); arc(200, 196, 140, 50, 11).forEach(([x, v], n) => { haze(x, v, 30 * k, 22 * k, k, HOLY); friend(n === 4 ? 0 : 1, x, v, now, 5.4); });
    },
    world({ s, now }) {
      // 左边街上的人各走各的，谁也没看见；右边认得他的几个人，光已经到了他们里面
      const k = ramp(s, 1.6, 5.6), X = 292; sky(0.8); g.fillStyle = '#1b2442'; g.fillRect(L, 188, R - L, 500); seg(L, 188, R, 188, STONE, 0.7, 1.1); for (const x of [-250, -130, -10, 104]) house(x, 190, 1, now, { stair: 0, lit: 0.15 }); haze(X, 130, 190, 130, 1, HOLY); for (let n = 0; n < 20; n++) { const [a, c, d] = RND[n + 90], sp = 12 + c * 12, x = ((a * 480 + now * sp * (n % 2 ? 1 : -1)) % 480 + 480) % 480 - 300; for (let m = 1; m < 4; m++) { ell(x + (n % 2 ? -1 : 1) * m * 7, 210 + d * 44 + 5, 1.7, 1); fill(`rgba(${GREY},${0.6 - m * 0.15})`); } dim(x, 210 + d * 44, 4.6); } dove(X, 116, 1.1, now * 0.5, 1); arc(X, 196, 72, 40, 7, -0.06, 1.06).forEach(([x, y], n) => { if (k > 0 && k < 1) light(lerp(X, x, k), lerp(130, y, k), 2.4, HOLY, 1); haze(x, y, 34 * k, 26 * k, 1.1 * k, HOLY); friend(n === 3 ? 0 : 1, x, y, now, 6); light(x, y, 3, '255,250,230', k); });
    },
    orphans({ s, now }) {
      // 夜里，一扇关着的门前，几个没有了父母的孩子；他走过来，和他们在一起
      const k = ramp(s, 1.8, 6), x = lerp(430, 226, k); zoom(1, 180, 200, 1.2); sky(0.9); far(150, 0.7); ground(158, '#161f3a'); house(92, 214, 1.55, now, { stair: 0, lit: 0 }); haze(x, 226, 180, 90, 1.1 * k + 0.1); [[150, 232, 3.6], [166, 244, 3], [178, 230, 4], [194, 246, 3.2], [140, 248, 3], [204, 232, 3.4]].forEach(([u, v, r], n) => { const q = ramp(k, 0.55 + n * 0.06, 0.8 + n * 0.04); haze(u, v, 24 * q, 18 * q, q); light(u + Math.sin(now * 6 + n) * 0.8 * (1 - q), v, r, q > 0.5 ? '255,236,196' : LAMP, lerp(0.6, 1, q)); }); prints((q) => [lerp(430, x + 8, q), 246], k > 0.05 ? 1 : 0, GOLD, 1.1, 0.09); jesus(x, 230, now, 10, 1, 3); g.restore();
    },
    ridge({ s, now }) {
      // 他翻过山头：山谷里的人再也看不见他，站在高处的几个人还看得见，他们也越来越亮
      const H = (x) => 214 - 104 * Math.exp(-(((x - 214) / 66) ** 2)) - 34 * Math.exp(-(((x - 330) / 90) ** 2)), k = ramp(s, 0.2, 5), jx = lerp(120, 318, k), jy = H(jx) - 9; sky(1); high(0.5 + 0.4 * k, 380, 40); haze(330, 170, 160 * k, 110 * k, 1.1 * k); land(H, L, R, '#1a2543', LAMP); { const q = g.createLinearGradient(L, 0, 210, 0); q.addColorStop(0, `rgba(4,7,18,${0.55 * k})`); q.addColorStop(0.9, `rgba(4,7,18,${0.55 * k})`); q.addColorStop(1, 'rgba(4,7,18,0)'); const pts = []; for (let x = L; x <= 214; x += 6) pts.push([x, H(x)]); path([...pts, [214, 700], [L, 700]]); g.closePath(); fill(q); }
      for (let n = 0; n < 24; n++) { const [a, c, d] = RND[n + 180], x = -90 + a * 210; dim(x, Math.max(H(x) + 14, 218 + c * 40), 3.4 + d); } prints((q) => { const x = lerp(120, jx, q); return [x, H(x) + 3]; }, 1, GOLD, 0.9, 0.06); [[196, 0], [214, 1], [232, 1], [246, 1], [180, 1], [260, 1]].forEach(([x, m], n) => { const q = ramp(s, 2.4 + n * 0.4, 4.6 + n * 0.4), y = H(x) - 6; haze(x, y, 26 * q, 20 * q, q); friend(m, x, y, now, 5); light(x, y, 2.6, HOLY, q); }); jesus(jx, jy, now, 8.6, 1, 3);
    },
    nest({ s, now }) {
      // 一层里面还有一层：大光里有他，他里面有他们，每一个人里面又有他
      const a = ramp(s, 0, 1.8), c = ramp(s, 1.8, 4), d = ramp(s, 4.2, 6.8), x = 200, y = 142; sky(1); haze(x, y, 330 * a, 230 * a, 1.2 * a, HOLY); glow(x, y, 0.7 * a, now, 200); haze(x, y, 150 * a, 124 * a, 1.5 * a); haze(x, y, 116 * a, 100 * a, 1.5 * a); for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, f = 1 + 0.06 * Math.sin(n * 2 + now); seg(x + Math.cos(t) * 88 * f * a, y + Math.sin(t) * 78 * f * a, x + Math.cos(t) * 104 * f * a, y + Math.sin(t) * 92 * f * a, GOLD, 0.8 * a, 1.6); } light(x, y, 15, GOLD, a);
      for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU - 1.4 + now * 0.05, X = x + Math.cos(t) * lerp(190, 60, c), Y = y + Math.sin(t) * lerp(116, 53, c); haze(X, Y, 24 * d, 20 * d, d); friend(n, X, Y, now, 8.6); light(X, Y, 4, GOLD, d); }
    },
    keeps({ s, now }) {
      // 一个人照着他吩咐的做：端着水盆去给另一个人洗脚；高处的光照下来，他也来到这人身边
      const k = ramp(s, 0.4, 3.4), w = ramp(s, 3.4, 5.6), v = ramp(s, 5, 7.4), x = lerp(250, 146, k); T.room(now, { FY: 178, door: 330, open: 0.2 + 0.8 * v }); haze(210, 10, 260 * w, 260 * w, 1.1 * w, HOLY); haze(188, 200, 150 * w + 40, 80 * w + 30, w + 0.3); mat(150, 252, 110); friend(1, 92, 196, now, 6.4); basin(x, 246, 0.95, 1, now); one(x + 34, 204, LAMP, 7, 1, now); T.towel(x + 24, 237, 0.4, now, 44); if (k > 0.98) for (let n = 0; n < 4; n++) { const q = (now * 0.7 + n / 4) % 1; ell(128 + n * 5, 204 + q * 20, 1.7, 2.7); fill(`rgba(170,212,252,${1 - q * 0.5})`); } light(x + 34, 204, 3.6, GOLD, w); jesus(lerp(330, 252, v), lerp(166, 196, v), now, 9.4, v, 3);
    },
    inside({ s, now }) {
      // 一间屋里亮着，外面整条街都是黑的
      const k = ramp(s, 0.4, 3.6), M = arc(180, 164, 88, 24, 10); sky(0.5); g.fillStyle = 'rgba(4,7,18,0.45)'; g.fillRect(L, -400, R - L, 1100); ground(204, '#0f1730'); for (const x of [-300, -180, -64, 420, 540, 660]) house(x, 206, 1.1, now, { stair: 0, lit: 0 }); haze(180, 150, 230 * k, 130 * k, 1.1 * k); box(64, 78, 232, 126, '#22304f', STONE, 1, 1.8); box(56, 70, 248, 10, '#4a4a56', STONE, 1, 1.4); { const q = g.createRadialGradient(180, 156, 10, 180, 146, 140); q.addColorStop(0, `rgba(250,206,130,${0.9 * k})`); q.addColorStop(1, `rgba(120,80,56,${0.6 * k})`); box(74, 88, 212, 114, '#0c1226'); box(74, 88, 212, 114, q); for (let y = 100, m = 0; y < 180; y += 13, m++) { seg(74, y, 286, y, STONE, 0.22, 0.7); for (let x = 74 + (m % 2) * 15; x < 286; x += 30) seg(x, y, x, y + 13, STONE, 0.16, 0.7); } box(74, 180, 212, 22, '#4a3a36', STONE, 0.7, 1); for (let x = 86; x < 284; x += 22) { ell(x, 92, 4, 4); fill('#5a4430'); ink(STONE, 0.9, 0.9); } for (const x of [96, 264]) lamp(x, 124, now, k, 0.8); mat(180, 199, 90); } jesus(180, 146, now, 10, 1, 3); M.forEach(([x, y], n) => friend(n === 7 ? 0 : 1, x, y, now, 5)); ring(...M[2], 11, LAMP, 0.9, 1.3); say(...M[2], -0.4, now, LAMP, 1, 30, 11, 0.45); for (let n = 0; n < 16; n++) { const [a, c, d] = RND[n + 210]; dim((n % 2 ? 314 + a * 200 : -170 + a * 214), 222 + c * 36, 3.6 + d, 0.8); }
    },
    dwell({ s, now }) {
      // 高处的大光和他一起来到一个人的家门口，走进去，住下
      const k = ramp(s, 0.4, 4.6), w = ramp(s, 4.4, 7); sky(1); high(0.8 * (1 - w)); far(158, 0.8); ground(166, '#1a2341'); tufts(182, 80, now, 40); olive(16, 214, 1.3, now); haze(262, 180, 270 * w, 150 * w, 1.3 * w, HOLY); house(262, 226, 1.75, now, { stair: 0, lit: 0.25 + 0.75 * w }); one(262, 212, LAMP, 6.6, 1 - 0.3 * w, now); const x = lerp(56, 244, k), y = lerp(150, 214, k); haze(x + 14, y - 6, 100 * (1 - w) + 1, 84 * (1 - w) + 1, 1.2, HOLY); glow(x + 26, y - 14, 0.36 * (1 - w), now, 90); jesus(x, y, now, 9, 1, w > 0.5 ? 1 : 3); prints((q) => [lerp(60, x, q), lerp(176, y + 14, q)], 1, GOLD, 1, 0.1);
    },
    shut({ s, now }) {
      // 话从高处的大光来，经过他传出去；门关着的，话停在门外
      const k = ramp(s, 0.4, 4.6); doors(now, [0, 0, 0]); high(0.9); for (let n = 0; n < 18; n++) { const q = (now * 0.25 + n / 18) % 1; ell(200 + Math.sin(n * 5) * 16 * (1 - q), lerp(-10, 40, q), 1.9, 2.4); fill(`rgba(${HOLY},${Math.sin(q * Math.PI)})`); } jesus(200, 50, now, 10, 1, 3);
      for (const x of [86, 200, 314]) { for (let n = 0; n < 5; n++) { const e = n - 2, F = (t) => [lerp(200, x, t) + e * (2 + t * 6) + Math.sin(t * 7 + now * 2 + n) * 3, lerp(62, 150, t)]; let was = F(0); for (let m = 1; m <= 14; m++) { const t = (m / 14) * k, q = F(t); seg(...was, ...q, GOLD, 0.8 * (1 - (t * 0.5)), 1.3); was = q; } } haze(x, 152, 44 * k, 20 * k, 1.2 * k); } for (const [x, y] of [[60, 236], [112, 244], [174, 238], [226, 246], [290, 238], [340, 244]]) dim(x, y, 5);
    },
    remind({ s, now }) {
      // 他说过、做过的一样一样浮上来：水盆和毛巾、那块饼、羊、活水、麦粒
      const k = ramp(s, 0, 1.6); sky(1); high(0.7); ground(206, '#18213e'); haze(200, 92, 230, 130, 1, HOLY); dove(200, 74, 1.05, now * 0.5, k);
      const Q = [[52, 88, () => { basin(0, 20, 0.62, 1, now); T.towel(26, -6, 0.4, now, 46); }], [116, 142, () => flat(0, 0, 21)], [284, 142, () => T.sheep(-2, 18, 0.72, 0)], [346, 88, () => { at(-12, 4, 1.15, () => jar(0, 16, 40, 1)); shape([[8, 0], [24, 2, 24, 28]]); ink('150,196,244', 0.95, 3.4); }], [200, 160, () => { for (const [e, h] of [[-10, 26], [0, 32], [10, 27]]) { shape([[e * 0.3, 18], [e * 0.6, -h * 0.3, e, 16 - h]]); ink('230,196,110', 1, 1.6); for (let n = 0; n < 5; n++) for (const d of [-1, 1]) { ell(e + d * 2.4, 12 - h + n * 4, 1.7, 2.8, d * 0.5); fill('#e6c46e'); } } }]];
      Q.forEach(([x, y, f], n) => { const q = ramp(s, 1 + n * 1.2, 2.6 + n * 1.2); fade(q, () => { haze(x, y, 58, 42, 0.8 * q); at(x, lerp(226, y, q) + Math.sin(now + n) * 2, 0, f); }); }); arc(200, 220, 166, 28, 11).forEach(([x, y], n) => { haze(x, y, 24, 18, 0.6 * k, HOLY); friend(n === 4 ? 0 : 1, x, y, now, 5.2); });
    },
    peace({ s, now }) {
      // 乱晃的水慢慢平了，平得把他们的光一点一点都照出来
      const k = ramp(s, 0.4, 5.6), a = 1 - k; sky(1); high(0.45); far(150, 0.9); haze(200, 150, 330, 60, 0.8 * k); g.fillStyle = '#16294c'; g.fillRect(L, 150, R - L, 600); for (let n = 0; n < 15; n++) { const y = 152 + n * (5 + n * 0.55), pts = []; for (let x = L; x <= R; x += 7) pts.push([x, y + (Math.sin(x * 0.06 + now * 2.6 + n * 1.9) * 7 + Math.sin(x * 0.13 - now * 3.4 + n) * 4) * a + Math.sin(x * 0.03 + now * 0.5 + n) * 0.6]); path(pts); ink(LAMP, 0.42 + 0.35 * a - n * 0.012, 0.9 + a * 0.5); }
      jesus(200, 126, now, 10.5, 1, 3); for (let q = 0; q < 14; q++) { const w = (12 - Math.abs(q - 5) * 0.8) * (0.75 + 0.25 * Math.sin(now * 1.2 + q)); seg(200 - w, 162 + q * 5.4, 200 + w, 162 + q * 5.4, GOLD, 0.95 * k * (1 - q / 17), 1.8); } [40, 72, 104, 136, 166, 234, 264, 296, 328, 360].forEach((x, n) => { const y = 142 + (n % 2) * 3, h = Math.sin(now * 5 + n * 2) * 4 * a; friend(n === 2 ? 0 : 1, x, y + h, now, 5); for (let q = 0; q < 8; q++) { const w = (5 - Math.abs(q - 3) * 0.8) * (0.8 + 0.2 * Math.sin(now * 1.3 + q + n)); seg(x - w, 158 + q * 4.6, x + w, 158 + q * 4.6, n === 2 ? JOHN : LAMP, 0.85 * k * (1 - q / 10), 1.6); } });
    },
    greatest({ s, now }) {
      // 他往那片比他大得多的光里去；下面的人为他高兴，一个个跳起来
      const k = ramp(s, 0.4, 5.4), y = lerp(206, 74, k); sky(1); haze(200, 40, 440, 290, 1.3); haze(200, 40, 230, 170, 1.3, HOLY); glow(200, 40, 1, now, 210); ground(222, '#1a2341'); for (let n = 1; n < 12; n++) { const q = y + n * 11; if (q < 210) { ell(200 + Math.sin(q * 0.05) * 4, q, 2.2, 3); fill(`rgba(${GOLD},${0.9 - n * 0.07})`); } } jesus(200, y, now, lerp(10, 7, k), 1, 2); arc(200, 216, 160, 30, 11).forEach(([x, v], n) => { const j = Math.abs(Math.sin(now * 3.2 + n * 1.3)) * 15 * ramp(s, 2.4, 4.6); ell(x, v + 9, 7 - j * 0.2, 2); fill('rgba(6,9,20,0.6)'); haze(x, v - j, 26, 20, 0.5 + k * 0.5); friend(n === 4 ? 0 : 1, x, v - j, now, 5.4); });
    },
    marks({ s, now }) {
      // 夜路还没有走，他先沿路点上一盏一盏灯；后来他们走到那里，就认出来了
      const P = curve([40, 256], [150, 268], [180, 172], [372, 168]), a = ramp(s, 0.2, 3), c = ramp(s, 3.4, 7.2); sky(0.8); far(144, 0.7); ground(150, '#151d38'); tufts(164, 90, now, 40); road(P, 30, 9); [0.24, 0.42, 0.6, 0.78, 0.94].forEach((t, n) => { const [x, y] = P(t), z = 1.4 - t * 0.7, k = ramp(a, t - 0.1, t + 0.04); T.stone(x + 4, y - 11 * z, z, n); lamp(x + 2, y - 23 * z, now, k, 0.9 * z); }); const [x, y] = P(a * 0.98); prints(P, a * 0.98, GOLD, 0.8, 0.05); jesus(x, y - 5, now, lerp(9, 6, a), 1, 2); for (let n = 8; n >= 0; n--) { const q = Math.max(0, c * 0.86 - n * 0.032), w = 1 - ramp(c, 0, 0.3), [u, v] = P(q + 0.02); friend(n, u + w * (n % 3) * 15 - 14 * w, v - 6 + (n % 2 ? 6 : -6) + w * (n % 4) * -6, now, 5.4 - q * 1.6); }
    },
    ruler({ s, now }) {
      // 一大团红黑的影压过来，一阵一阵往他扑；到了跟前就散了，在他身上什么也没有
      const k = ramp(s, 0.2, 3), w = ramp(s, 3, 6.6); sky(0.5); ground(206, '#121a33'); haze(130, 170, 200, 130, 1.2); haze(330, 130, 240, 170, 1.1, '150,26,34'); T.shade(lerp(470, 322, k) + w * 26, 162, lerp(1.9, 2.5, k), now, 1); for (let n = 0; n < 7; n++) { const q = (now * 0.22 + n / 7) % 1, r = lerp(300, lerp(186, 262, w), k); haze(lerp(330, r, q), 162 + Math.sin(n * 2.3) * 46 * (1 - q * 0.4), 46, 26, 1.4 * Math.sin(Math.PI * q), n % 2 ? '60,12,22' : '14,5,12'); } glow(120, 172, 0.5, now, 110); jesus(120, 172, now, 12, 1, 3); ring(120, 172, 52, GOLD, 0.4 + 0.5 * w, 1.6); for (const [n, x, y] of [[1, 34, 214], [0, 58, 232], [1, 86, 240], [1, 22, 240], [1, 114, 246]]) friend(n, x, y, now, 5);
    },
    rise({ s, now }) {
      // 他们起身：灯留在屋里，一行光顺着屋外的石阶下来，走进夜里
      const t = ramp(s, 0.2, 7.4); sky(1); far(184, 0.7); ground(224, '#151e39'); box(196, 134, 160, 90, '#22304f', PALE, 1, 1.5); for (let y = 144, m = 0; y < 224; y += 10, m++) { seg(196, y, 356, y, PALE, 0.15, 0.5); for (let e = 196 + (m % 2) * 11; e < 356; e += 22) seg(e, y, e, Math.min(224, y + 10), PALE, 0.12, 0.5); } box(262, 172, 32, 52, '#0a1022', GOLD, 0.8, 1.4); box(206, 48, 150, 80, '#1a2342', PALE, 1, 1.5); { const q = g.createRadialGradient(290, 92, 8, 290, 90, 100); q.addColorStop(0, 'rgba(246,196,116,0.75)'); q.addColorStop(1, 'rgba(150,104,66,0.25)'); box(228, 54, 122, 74, q, GOLD, 0.7, 1); } lamp(330, 78, now, 1, 0.7); ell(290, 112, 38, 6); fill('#4a3826'); ink(GOLD, 1, 1.2); box(206, 74, 20, 54, '#0a1022', STONE, 1, 1.4); box(198, 42, 166, 8, '#4a4a56', STONE, 1, 1.3); box(188, 126, 176, 8, '#4a4a56', STONE, 1, 1.3); for (let n = 0; n < 9; n++) box(196 - 11 * (9 - n), 224 - 10 * (n + 1), 11 * (9 - n), 10, '#2a3856', PALE, 0.85, 1);
      const Q = [[290, 100], [216, 114], [196, 122], [96, 212], [70, 238], [-60, 252]], C = (q) => { const f = cl(q) * 5, i = Math.min(4, Math.floor(f)); return [lerp(Q[i][0], Q[i + 1][0], f - i), lerp(Q[i][1], Q[i + 1][1], f - i)]; }; for (let n = 11; n >= 1; n--) { const e = Math.max(0, t * 0.9 - n * 0.055), [x, y] = C(e), w = 1 - cl(e * 12); friend(n === 3 ? 0 : 1, x + w * ((n % 6) * 12 - 34), y - 3 + w * (n % 2) * 8, now, 4.8); } const [x, y] = C(t * 0.86 + 0.02); jesus(x, y - 4, now, 8, 1, 2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
