// 《申命记》第 6 章故事版的画面：「以色列啊，你要听」、全心全部生命全部力量、写在门框上、儿子问起来的时候。
// 摩西 金加一根杖，父亲 大一点的蓝白，孩子 小的蓝白（听见了就变暖），以色列人 蓝白。上帝没有样子，只有从上面来的光。
// 这一组的最高处是「门框」：近看一扇门，两边门框上的字一行行亮起来；字只是刻痕，不是真的文字。
// 「系在手上、戴在额头上」只画一条写了字的皮条，自己卷好、系上，不画手和头。布景从 deuteronomy-1.js 的 moab(K) 来。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, MUD, SAND, STRAW, WOOD, moab } from './legacy/deuteronomy-1.js';
import { lawProps } from './legacy/exodus-20.js';

const RND = (() => { const r = seeded(5606); return Array.from({ length: 1200 }, () => r()); })();
const RED = '226,92,84', WARM = '255,226,158';

export const BEATS = [
  { at: '让你、你的儿子和孙子', set: 'three', dur: 7.5, p: {} },
  { at: '耶和华是独一的', set: 'one', dur: 8, p: {} },
  { at: '你要用你的全心', set: 'pour', dur: 7.5, p: {} },
  { at: '要放在你的心上', set: 'heart', dur: 7, p: {} },
  { at: '你要反复讲给你的儿女听', set: 'home', dur: 8, p: {} },
  { at: '躺下的时候讲', set: 'rise', dur: 8, p: {} },
  { at: '要系在手上作记号', set: 'strip', dur: 7.5, p: {} },
  { at: '写在你家的门框上', set: 'door', dur: 9, p: {} },
  { at: '也要写在城门上', set: 'gate', dur: 8, p: {} },
  { at: '又大又好的城', set: 'city', dur: 7.5, p: {} },
  { at: '有凿好的蓄水池', set: 'cistern', dur: 7.5, p: {} },
  { at: '吃饱的时候要小心', set: 'full', dur: 8, p: {} },
  { at: '你们不可跟从别的神', set: 'gods', dur: 7.5, p: {} },
  { at: '也不可试探上帝', set: 'massah', dur: 7.5, p: {} },
  { at: '眼中看为正、看为好的事', set: 'good', dur: 7.5, p: {} },
  { at: '日后你的儿子会问你', set: 'ask', dur: 7, p: {} },
  { at: '我们在埃及作过法老的奴仆', set: 'slaves', dur: 7.5, p: {} },
  { at: '他在我们眼前降下', set: 'signs', dur: 8, p: {} },
  { at: '他要我们守这些规条', set: 'alive', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, moon, path, seg, sky } = K;
  const M = moab(K), S = lawProps(K), { J, X, curve, day, earth, fade, glow, hamlet, haze, longTent, mass, moses, one, prints, quad, shape, sun } = M;
  const dark = (c = '#17162a') => { g.fillStyle = c; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  /** 屋里：土墙、地面 */
  const inside = (y, c = '#17162a') => { dark(c); for (let r = 0; r < 30; r++) for (let q = L + (r % 2) * 16; q < R; q += 32) if (RND[(r * 31 + Math.round(q + 420)) % 1000] < 0.34) seg(q, y - 8 - r * 11, q + 26, y - 8 - r * 11, MUD, 0.24, 0.9); g.fillStyle = '#2f2735'; g.fillRect(L - 300, y, R - L + 600, 800); seg(L, y, R, y, SAND, 0.7, 1.3); };
  /** 一行刻痕，不是真的字：中间在 (x, y)，宽 w，q 亮了几成 */
  const marksRow = (x, y, w, q, n0, h = 6) => { const n = Math.max(2, Math.round(w / 7)); for (let m = 0; m < n; m++) { const a = ramp(q * n, m, m + 1); if (a <= 0) continue; const u = x - w / 2 + ((m + 0.5) * w) / n, i = (n0 * 7 + m * 3) % 900, d = h / 2, G = [[[-2, -d, 0, d], [2, -d, 0, d]], [[-1, -d, -1, d], [-1, -d, 2, -d + 1.6], [-1, 0, 2, 1]], [[-2, d, 1, -d], [1, -d, 2.4, d]], [[-2, -d, 2, -d], [2, -d, 0.6, d]], [[-2, -d, 2, d], [2, -d, 0.4, 0]], [[0, -d, 0, d]]][Math.floor(RND[i] * 6)]; for (const [p, q1, r, t] of G) seg(u + p, y + q1, u + r, y + t, '255,232,176', a, 1.4); } };
  /** 陶瓶，倾斜 rot */
  const jar = (x, y, h, rot = 0) => at(x, y - h / 2, rot, () => X.pot(0, h / 2, h));

  return {
    three({ s, now }) {
      // 一大一中一小三点光走到河边；对岸青山上有蜜黄的光、羊群和一行行果树
      const k = ramp(s, 0, 6.4); J.day(0.5); haze(200, 100, 300, 70, 0.9 * k); M.good(now, { gy: 136, k: 0.4 + 0.6 * k, tops: [70, 84, 66] }); J.ground(136, '#31533f', 0.4); for (const [x, y] of [[80, 154], [120, 158], [300, 154], [340, 158], [-90, 156], [500, 156]]) J.sheep(x, y, 0.42, now, 1); X.nile(166, 192, now); earth(192, '#3a2f3a', SAND, 0.5); for (let n = 0; n < 60; n++) J.rush(L + n * 21, 194, 13, now, n); const x = lerp(-30, 214, k); prints((t) => [lerp(-120, x - 40, t), 246], 1, LAMP, 1.2, 0.05); one(x, 230, LAMP, 9.4, 1, now); one(x - 28, 234, LAMP, 7, 1, now); one(x - 50, 238, LAMP, 5, 1, now); moses(330, 226, 1.8);
    },
    one({ s, now }) {
      // 夜里满天大大小小的亮点都暗下去，只剩一片光从最高处照下来，照到每一个人身上
      const k = ramp(s, 0.4, 4), b = ramp(s, 3, 6.6); sky(1 - 0.7 * k); for (let n = 0; n < 60; n++) light(L + RND[n] * (R - L), -60 + RND[n + 70] * 190, 1.6 + RND[n + 140] * 2.6, ['236,150,116', '120,206,200', '198,176,240', '188,204,120'][n % 4], 0.9 * (1 - ramp(k * 1.4 - RND[n + 210] * 0.4, 0, 0.5))); haze(200, 0, lerp(80, 420, b), lerp(40, 210, b), 1.4 * b); glow(200, -10, 220, 0.9 * b, CORE); X.far(168, 0.6); earth(170, '#26223a', SAND, 0.6); for (let n = 0; n < 130; n++) { const x = L + 10 + RND[n + 300] * (R - L - 20), y = 186 + RND[n + 450] * 78, q = ramp(b * 1.6 - Math.abs(x - 200) / 500, 0, 0.5); one(x, y, q > 0.5 ? WARM : LAMP, 4.4, lerp(0.6, 1, q), now); } moses(200, 210, 2.2);
    },
    pour({ s, now }) {
      // 三个罐子一个接一个把油全倒进同一盏灯，一滴不留；灯火一次比一次高
      const q = [ramp(s, 0.3, 2.2), ramp(s, 2.1, 4), ramp(s, 3.9, 5.8)], t = (q[0] + q[1] + q[2]) / 3; inside(206); glow(200, 150, lerp(60, 300, t), lerp(0.4, 1, t), WARM); [[96, 0], [200, 1], [304, 2]].forEach(([x, n]) => { const a = q[n], up = Math.sin(Math.PI * Math.min(1, a)), hx = [150, 160, 250][n], px = lerp(x, hx, up), py = lerp([244, 254, 244][n], 124, up), e = n === 2 ? -1 : 1; jar(px, py, 46, e * 1.9 * up + (a >= 1 ? e * 1.45 : 0) * (1 - up)); if (up > 0.75) { const tx = px + e * 24; shape([[tx, py - 22], [lerp(tx, 200, 0.8), py - 10, 200, 172]]); ink('246,206,112', (up - 0.75) * 4, 3); } }); X.box(150, 196, 100, 10, '#6a4e34', WOOD, 1, 1.5); seg(162, 206, 156, 240, WOOD, 1, 3.4); seg(238, 206, 244, 240, WOOD, 1, 3.4); shape([[156, 172], [162, 196, 200, 196], [238, 196, 246, 170], [230, 178, 200, 178], [170, 178, 156, 172]]); g.closePath(); fill('#8a5e38'); ink(GOLD, 1, 1.8); ell(200, 175, 40, 6); fill(`rgba(246,206,112,${0.35 + 0.65 * t})`); ink(GOLD, 1, 1.2); S.tongue(236, 172, lerp(16, 92, t), lerp(6, 24, t), now * 4, 1);
    },
    heart({ s, now }) {
      // 话一点点落下来，落进一点光里，这点光从里面暖起来，变成金的
      const k = ramp(s, 0.4, 5.4); sky(1); X.far(172, 0.5); earth(174, '#26223a', SAND, 0.6); for (const [x, y, z] of [[-120, 210, 1.1], [320, 206, 1.1], [500, 210, 1.1]]) longTent(x, y, z, 0.7); J.above(180, 1, now); X.words(180, -40, 180, 196, now, GOLD, 1, 34, 26); glow(180, 206, lerp(50, 190, k), lerp(0.4, 1, k), WARM); one(180, 206, LAMP, 13, 1 - k, now); one(180, 206, WARM, lerp(8, 15, k), k, now); mass(180, 252, 230, 8, 40, { r: 4, seed: 40, now });
    },
    home({ s, now }) {
      // 左边屋里，父亲和孩子坐在灯边；后来两点光出了门，沿路走去，话一路都在他们中间
      const k = ramp(s, 2.6, 7.6), a = ramp(s, 0.2, 1.4); J.day(0.45); X.far(150, 0.6); earth(154, '#40343d', SAND, 0.6); X.box(-10, 96, 170, 124, '#2a2434', SAND, 1, 2); X.box(-18, 86, 186, 12, '#4a3a42', SAND, 1, 1.4); g.fillStyle = 'rgba(255,196,110,0.16)'; g.fillRect(-9, 98, 168, 121); X.lamp(74, 164, 1.2, now); X.box(58, 171, 34, 5, '#6a4e34', WOOD, 1, 1); J.mat(74, 214, 60); const P = (t) => [lerp(100, 340, t), lerp(200, 226, t) + Math.sin(t * 7) * 5], [x, y] = P(k); shape([[158, 212], [230, 214, 280, 236], [360, 262, 560, 244]]); ink('190,154,112', 0.5, 14); M.wheat(300, 200, 110, now); J.olive(380, 206, 1, now); J.olive(470, 210, 1.1, now); prints((t) => { const [u, v] = P(t); return [u, v + 13]; }, k, LAMP, 1.2, 0.06); one(x, y, LAMP, 9, 1, now); one(x - 34, y + 5, k + a > 0.6 ? WARM : LAMP, 6, 1, now); X.words(x - 8, y - 4, x - 30, y + 2, now, GOLD, a, 9, 9);
    },
    rise({ s, now }) {
      // 夜里月亮照着屋顶，铺着的席子边两点光低低的；月亮落下，太阳升起来，两点光也起来了，话还在中间
      const k = ramp(s, 3, 6); sky(1 - k); if (k > 0.01) fade(k, () => day(0.7)); fade(1 - k, () => moon(90, lerp(44, 130, k), 1.2)); if (k > 0.05) sun(320, lerp(150, 62, k), 18, now, k); J.ridge(150, 34, { c: k > 0.5 ? '#3e3a4c' : '#242138', seed: 4 }); earth(152, k > 0.5 ? '#40343d' : '#26223a', SAND, 0.5); for (const [x, y, z] of [[-120, 190, 0.9], [20, 184, 0.8], [386, 186, 0.8], [510, 190, 0.9]]) hamlet(x, y, z, '255,206,122', lerp(0.9, 0.35, k)); X.box(L, 226, R - L, 100, '#3a3040', SAND, 1, 1.6); quad([[96, 248], [108, 234], [306, 234], [318, 248]], '#7a5a40', STRAW, 1, 1.4); for (let n = 1; n < 14; n++) seg(96 + n * 16, 248, 108 + n * 14.2, 234, STRAW, 0.5, 0.9); const y = lerp(222, 200, k); one(68, y, LAMP, 9, lerp(0.6, 1, k), now); one(344, lerp(224, 206, k), k > 0.5 ? WARM : LAMP, 6.4, lerp(0.6, 1, k), now); X.words(82, y - 2, 334, lerp(222, 204, k), now, GOLD, 1, 18, 8);
    },
    strip({ s, now }) {
      // 桌上一条皮子，字一个个写上去；皮子自己卷起来，一根细带绕上去打了个结
      const w = ramp(s, 0.2, 2.8), r = ramp(s, 3, 4.8), b = ramp(s, 4.8, 6.4); inside(160); X.lamp(64, 146, 1.6, now); glow(200, 190, 220, 0.6, WARM); quad([[-20, 262], [50, 172], [350, 172], [420, 262]], '#6a4a30', WOOD, 1, 1.8); for (let n = 1; n < 5; n++) seg(50 - n * 16, 172 + n * 18, 350 + n * 16, 172 + n * 18, WOOD, 0.3, 1); const x0 = 84, x1 = lerp(316, 122, r); if (r < 0.98) { shape([[x0, 200], [x0 + 60, 197, x1, 200], [x1 + 1, 214, x1, 228], [x0 + 70, 231, x0, 228]]); g.closePath(); fill('#cbb084'); ink('255,240,204', 1, 1.5); g.save(); g.beginPath(); g.rect(x0, 196, x1 - x0 - 4, 40); g.clip(); for (const [y, i] of [[208, 0], [219, 1]]) { for (let m = 0; m < 26; m++) { const a = ramp(w * 52, m + i * 26, m + i * 26 + 1), u = x0 + 12 + m * 8.2, q = RND[m + i * 40 + 700]; if (a > 0) { seg(u, y - 3, u + (q < 0.5 ? 3 : -2), y + 3, '70,40,30', a, 1.5); if (q > 0.35) seg(u, y - 3, u + 4, y - 2, '70,40,30', a, 1.3); } } } g.restore(); } if (r > 0.02) { const h = lerp(16, 26, r), u = lerp(x1, 200, ramp(r, 0.9, 1)); at(u, 214, -1.45 * ramp(r, 0.85, 1), () => { quad([[-h / 2, -20], [h / 2, -20], [h / 2, 20], [-h / 2, 20]], '#b89a6c', '255,240,204', 1, 1.4); for (const e of [-0.28, 0, 0.24]) seg(e * h, -20, e * h, 20, '120,90,56', 0.6, 1); ell(0, -20, h / 2, 5); fill('#d8c094'); ink('255,240,204', 1, 1.2); ell(0, -20, h / 4, 2.4); ink('120,90,56', 1, 1); }); } if (b > 0) fade(b, () => { for (const e of [-4, 3]) seg(201 + e, 199, 198 + e, 229, RED, 1, 2.4); shape([[200, 227], [lerp(200, 226, b), 236, lerp(200, 266, b), 232]]); ink(RED, 1, 2.4); shape([[200, 227], [lerp(200, 196, b), 240, lerp(200, 226, b), 250]]); ink(RED, 1, 2.4); }); one(330, 246, LAMP, 8, 1, now);
    },
    door({ s, now }) {
      // 近看一户人家的门：两边门框上，字从上到下一行行亮起来；写满了，整扇门都暖了，一家人的光从门里出来
      const k = ramp(s, 0.6, 6.2), f = ramp(s, 6, 8.2); dark('#1c1a30'); for (let r = 0; r < 34; r++) for (let q = L + (r % 2) * 22; q < R; q += 44) { const i = (r * 37 + Math.round(q + 420)) % 1000; X.box(q, 262 - r * 15, 42, 13, i % 3 ? '#3e3242' : '#463848', MUD, 0.35 + RND[i] * 0.25, 0.9); } g.fillStyle = '#2f2735'; g.fillRect(L - 300, 250, R - L + 600, 500); seg(L, 250, R, 250, SAND, 0.9, 1.6);
      X.box(134, 66, 132, 186, `rgb(${Math.round(lerp(70, 255, 0.35 + 0.65 * f))},${Math.round(lerp(44, 200, 0.35 + 0.65 * f))},${Math.round(lerp(40, 118, 0.35 + 0.65 * f))})`, null); { const q = g.createLinearGradient(0, 66, 0, 250); q.addColorStop(0, 'rgba(60,30,30,0.55)'); q.addColorStop(1, 'rgba(60,30,30,0)'); g.fillStyle = q; g.fillRect(134, 66, 132, 186); } glow(200, 190, lerp(120, 320, f), lerp(0.4, 0.85, f), WARM); X.box(80, 30, 240, 34, '#6e4c32', WOOD, 1, 2); for (let n = 0; n < 5; n++) shape([[86, 38 + n * 5.4], [160, 35 + n * 5.4 + RND[n] * 4, 314, 39 + n * 5]]), ink(WOOD, 0.45, 1); for (const [x, i] of [[92, 0], [266, 1]]) { X.box(x, 64, 42, 188, '#7a5638', WOOD, 1, 2); for (let n = 0; n < 4; n++) { shape([[x + 5 + n * 10, 66], [x + 8 + n * 9 + RND[n + 9] * 5, 150, x + 5 + n * 10, 250]]); ink(WOOD, 0.35, 1); } glow(x + 21, lerp(80, 158, k), lerp(30, 110, k), 0.55 * k, GOLD); for (let r = 0; r < 14; r++) marksRow(x + 21, 80 + r * 12, 31, ramp(k * 14, r, r + 1), r + i * 20); }
      const n = Math.min(13, Math.floor(k * 14)); if (k < 1) for (const x of [92, 266]) light(x + 4 + ((k * 14) % 1) * 34, 80 + n * 12, 3, CORE, 1); [[182, 226, 8], [214, 230, 8], [196, 240, 5.4], [226, 242, 5]].forEach(([x, y, r], m) => one(x, lerp(214, y, f), LAMP, r, ramp(f, m * 0.12, m * 0.12 + 0.4), now)); one(58, 238, LAMP, 9, 1 - f * 0.1, now);
    },
    gate({ s, now }) {
      // 城门两边的门柱上也写了字；人进进出出，走过的时候都亮一下。城里一扇扇门也都亮着
      const k = ramp(s, 0.2, 3.4); J.day(0.2); X.far(150, 0.5); earth(214, '#3a323c', SAND, 0.6); for (const [x, y, z] of [[-20, 96, 0.8], [60, 84, 0.8], [340, 84, 0.8], [420, 96, 0.8], [200, 70, 0.9], [-130, 92, 0.9], [520, 92, 0.9]]) hamlet(x, y, z, WARM, 0.4 + 0.6 * k); X.box(L - 300, 92, R - L + 600, 124, '#43364a', MUD, 1, 1.6); for (let r = 0; r < 10; r++) for (let q = L + (r % 2) * 14; q < R; q += 28) if (RND[(r * 41 + Math.round(q + 420)) % 1000] < 0.5) seg(q, 104 + r * 12, q + 24, 104 + r * 12, MUD, 0.4, 0.9); X.box(92, 68, 216, 148, '#4c3e52', MUD, 1, 1.8); X.box(146, 104, 108, 112, '#ffc878', WOOD, 1, 2); X.box(100, 90, 200, 14, '#6e4c32', WOOD, 1, 1.6); for (const [x, i] of [[116, 0], [254, 1]]) { X.box(x, 104, 30, 112, '#7a5638', WOOD, 1, 1.6); glow(x + 15, 160, 80, 0.6 * k, GOLD); for (let r = 0; r < 9; r++) marksRow(x + 15, 116 + r * 11, 22, ramp(k * 9, r, r + 1), r + i * 20 + 50, 5); } glow(200, 214, 130, 0.5, WARM); for (let n = 0; n < 22; n++) { const t = (now * 0.09 + n / 22) % 1, out = n % 2, u = out ? t : 1 - t, e = RND[n] * 2 - 1, y = lerp(196, 262, u), x = 200 + e * lerp(34, 190, u), near = 1 - Math.min(1, Math.abs(y - 206) / 16); light(x, y, lerp(3.6, 5.6, u) + near * 1.4, near > 0.3 ? WARM : LAMP, 1); }
    },
    city({ s, now }) {
      // 队伍走近一座早已建好的城；近处的屋里满满的罐子、筐子、口袋，灯已经点着
      const k = ramp(s, 0.2, 6); J.day(0.45); X.far(130, 0.6); J.knoll(200, 98, 260, 140, { c: '#2a4a3c' }); earth(136, '#40363c', SAND, 0.6); J.tell(236, 156, 1, now, { lit: 0.9, open: 1 }); X.box(214, 170, 210, 84, '#2a2434', SAND, 1, 1.8); X.box(206, 162, 226, 10, '#4a3a42', SAND, 1, 1.3); g.fillStyle = 'rgba(255,196,110,0.22)'; g.fillRect(215, 172, 208, 81); X.lamp(320, 196, 1, now); X.pot(240, 250, 34); X.pot(266, 250, 40); X.pot(290, 251, 28); J.sack(318, 251, 0.95); J.sack(342, 251, 0.95); X.basket(368, 248, 1.1, '#d8a45c'); X.basket(396, 248, 1.1, '#9a5a6a'); for (let n = 0; n < 34; n++) { const x = lerp(-190, 150, k) - RND[n] * 170, y = 206 + RND[n + 40] * 50; one(x, y, LAMP, 4.8, 1, now); }
    },
    cistern({ s, now }) {
      // 一口凿在石头里的蓄水池，切开来看满是水；上面是葡萄架和橄榄树；一点光放下罐子打上水来
      const k = ramp(s, 0.6, 3.2), b = ramp(s, 3.2, 6); J.day(0.5); X.far(110, 0.6); earth(128, '#4a4044', SAND, 0.8); g.fillStyle = '#38303c'; g.fillRect(L - 300, 134, R - L + 600, 600); for (let n = 0; n < 70; n++) { const x = L + RND[n] * (R - L), y = 144 + RND[n + 80] * 120; seg(x, y, x + 9, y + 2, SAND, 0.22, 1); } shape([[176, 128], [178, 152, 150, 160], [96, 172, 100, 214], [104, 256, 200, 256], [298, 256, 300, 214], [304, 172, 250, 160], [222, 152, 224, 128]]); g.closePath(); fill('#12101f'); ink(SAND, 1, 2); g.save(); shape([[176, 128], [178, 152, 150, 160], [96, 172, 100, 214], [104, 256, 200, 256], [298, 256, 300, 214], [304, 172, 250, 160], [222, 152, 224, 128]]); g.closePath(); g.clip(); g.fillStyle = '#2f6cae'; g.fillRect(80, 186, 240, 90); for (let n = 0; n < 6; n++) { g.beginPath(); for (let x = 90; x <= 310; x += 8) g.lineTo(x, 186 + n * 11 + Math.sin(x * 0.08 + now * 1.4 + n) * 1.8); ink(LAMP, n ? 0.4 : 1, n ? 0.9 : 1.6); } g.restore(); for (const e of [-1, 1]) X.box(e < 0 ? 160 : 222, 118, 18, 12, '#6a6078', PALE, 1, 1.2); M.trellis(60, 128, 1.25, now); M.trellis(-60, 128, 1.25, now); M.trellis(-200, 128, 1.25, now); J.olive(310, 128, 1.35, now); J.olive(376, 128, 1.2, now); J.olive(490, 128, 1.35, now); const y = lerp(lerp(112, 200, k), 112, b); seg(200, 96, 200, y - 16, STRAW, 1, 1.6); X.pot(200, y + 8, 26); one(146, 110, LAMP, 8, 1, now); one(248, 110, LAMP, 7, 1, now); glow(200, 110, 60, 0.5 * b, WARM);
    },
    full({ s, now }) {
      // 桌上堆得满满的；一串脚印从桌边往回亮，一直亮到远处埃及的门，那边还黑着
      const k = ramp(s, 1.6, 6.4); sky(0.8); glow(20, 118, 120, 0.4, RED); X.far(140, 0.5); earth(142, '#33293a', SAND, 0.6); X.pylon(30, 146, 0.46); X.stack(-60, 152, 7, 5, 10, 5); hamlet(500, 180, 1.1, WARM, 0.9); glow(290, 220, 170, 0.7, WARM); quad([[190, 250], [214, 214], [386, 214], [414, 250]], '#6a4a30', WOOD, 1, 1.8); for (let n = 0; n < 5; n++) J.loaf(226 + (n % 3) * 20 - (n > 2 ? -10 : 0), 236 - (n > 2 ? 10 : 0), 11); X.basket(308, 240, 1.2, '#9a5a6a'); M.cluster(306, 208, 0.45); X.pot(350, 242, 34); X.bowl(382, 238, 0.36, 1); M.pome(334, 240, 0.8); for (const [x, y] of [[230, 196], [300, 190], [372, 196]]) one(x, y, LAMP, 8, 1, now); const P = curve([212, 204], [150, 236], [80, 196], [34, 150]); prints(P, k, GOLD, 1.5, 0.045); if (k > 0) { const [x, y] = P(k); glow(x, y, 40, 0.8 * (1 - ramp(s, 6.4, 7.4)), GOLD); }
    },
    gods({ s, now }) {
      // 营地四围的山坡上都是别的民族的像和火；有几点光往外走，那一处就暗了；大家的光围着中间
      const k = ramp(s, 0.6, 5.4); sky(0.8); X.far(120, 0.5); earth(122, '#2c2636', SAND, 0.5); for (const [x, y, z] of [[-110, 172, 1], [40, 160, 0.9], [360, 160, 0.9], [510, 172, 1]]) J.knoll(x, y - 34 * z, 90 * z, y, { c: '#3a3040', terr: 2 }); J.baal(40, 128, 0.5, now, {}); J.asherah(86, 154, 0.5); J.stele(350, 132, 1.3, 2); J.stele(376, 136, 1.1, 5); J.asherah(320, 152, 0.5); J.baal(-110, 140, 0.55, now, {}); J.baal(510, 140, 0.55, now, {}); haze(200, 212, lerp(90, 170, k), 50, 0.9); mass(200, 216, 96, 26, 74, { r: 4.4, seed: 10, now }); moses(200, 206, 1.9); for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, t = ramp(k * 1.3 - RND[n] * 0.3, 0, 1), x = lerp(200 + e * 100, 200 + e * (140 + RND[n + 10] * 30), t), y = lerp(214, 172 + RND[n + 20] * 12, t), o = 1 - ramp(t, 0.5, 1); light(x, y, 4.4, LAMP, o); if (o < 0.8) M.gone(x, y, 4, 1 - o); }
    },
    massah({ s, now }) {
      // 旷野里一块大石头，前面倒着空罐子，人都围着；石头裂开，水流出来，罐子立起来接水
      const k = ramp(s, 2.4, 5.4); M.wild(152, now, { k: 0.45 }); X.rock(262, 214, 150, 104, '#4a4054'); if (k > 0.01) { shape([[258, 150], [250, 172, 256, 186], [246, 200, 250, 214]]); ink('20,18,34', 1, 7 * k); ell(180, 244, 116 * k, 17 * k); fill('#2f6cae'); ink(LAMP, 1, 1.6); ell(180, 244, 78 * k, 10 * k); ink(LAMP, 0.4, 1); for (const [e, w, c] of [[0, 9, '72,140,208'], [-5, 3, LAMP], [4, 2, LAMP], [9, 5, '72,140,208'], [-10, 4, '72,140,208']]) { const P = []; for (let q = 0; q <= 16; q++) { const t = q / 16; P.push([254 - t * 20 + e * (0.3 + t) + Math.sin(q * 0.9 + now * 5 + e) * 1.6, 164 + t * t * 80 * k]); } path(P); ink(c, 0.85 * k, w); } for (let n = 0; n < 12; n++) { const t = (now * 0.8 + n / 12) % 1; ell(234 + (RND[n + 20] - 0.5) * 60 * t, 240 - Math.sin(Math.PI * t) * 16, 2, 2); fill(`rgba(${LAMP},${0.9 * k * (1 - t)})`); } for (const [x0, y0, x1, y1] of [[214, 150, 226, 176], [226, 176, 218, 204], [296, 128, 306, 160], [306, 160, 298, 196], [240, 122, 276, 116]]) seg(x0, y0, x1, y1, PALE, 0.5, 1); for (let n = 0; n < 24; n++) { const t = (now * 0.4 + RND[n]) % 1; ell(238 - t * 130, 238 + Math.sin(n) * 9, 3, 1); fill(`rgba(${LAMP},${0.8 * k * Math.sin(Math.PI * t)})`); } } for (const [x, y, h] of [[70, 238, 26], [112, 226, 24], [150, 264, 28]]) at(x, y, 0, () => at(0, -h / 3, 1.5 * (1 - ramp(k, 0.4, 0.9)), () => X.pot(0, h / 3, h))); mass(56, 206, 100, 16, 40, { r: 4.2, seed: 20, now, a: lerp(0.7, 1, k) }); mass(390, 236, 60, 22, 24, { r: 4.2, seed: 80, now, a: lerp(0.7, 1, k) }); moses(196, 206, 2);
    },
    good({ s, now }) {
      // 一点光路过时，把倒在路上的驴扶起来，把水端给坐着的人；走过的地方都留下光，前面的青山亮起来
      const k = ramp(s, 0.2, 6.6); J.day(0.5); haze(370, 110, 170, 60, 0.9 * k); J.knoll(380, 78, 200, 140, { c: '#2f5a42' }); J.knoll(-40, 104, 220, 140, { c: '#2a4a3c' }); earth(142, '#40363c', SAND, 0.5); shape([[-420, 240], [60, 250, 180, 224], [300, 200, 372, 150]]); ink('190,154,112', 0.5, 16); const P = curve([-20, 236], [130, 244], [250, 214], [350, 162]), a = ramp(k, 0.3, 0.45), b = ramp(k, 0.62, 0.76); at(92, 222, 0, () => at(0, 0, 0.35 * (1 - a), () => X.donkey(0, lerp(6, 0, a), 0.74, 0, 1))); glow(92, 206, 60, 0.6 * a, GOLD); one(222, 246, LAMP, 7, lerp(0.45, 1, b), now); X.bowl(200, 252, 0.3, b, '120,180,236'); glow(222, 244, 60, 0.6 * b, GOLD); prints((t) => { const [x, y] = P(t); return [x, y + 9]; }, k, GOLD, 1.4, 0.05); const [x, y] = P(k); one(x, y, LAMP, lerp(9, 6, k), 1, now); J.olive(300, 150, 0.6, now); J.olive(20, 176, 0.9, now);
    },
    ask({ s, now }) {
      // 灯边，小的那点光把话送过去；大的那点光停了一下，慢慢亮起来
      const k = ramp(s, 0.2, 2.2), b = ramp(s, 3, 5.6); inside(196); X.box(276, 74, 74, 176, '#0f1230', WOOD, 1, 2.4); g.save(); g.beginPath(); g.rect(277, 75, 72, 174); g.clip(); sky(1); g.fillStyle = '#26223a'; g.fillRect(270, 210, 90, 60); g.restore(); for (const x of [264, 350]) { X.box(x, 66, 14, 186, '#7a5638', WOOD, 1, 1.6); glow(x + 7, 150, 50, 0.5, GOLD); for (let r = 0; r < 14; r++) marksRow(x + 7, 78 + r * 12, 10, 1, r + (x > 300 ? 30 : 0), 5); } X.box(256, 56, 116, 11, '#6e4c32', WOOD, 1, 1.4); X.lamp(150, 194, 1.7, now); X.box(126, 203, 50, 6, '#6a4e34', WOOD, 1, 1.2); seg(132, 209, 130, 232, WOOD, 1, 2.6); seg(170, 209, 172, 232, WOOD, 1, 2.6); glow(70, 224, lerp(40, 130, b), lerp(0.3, 0.9, b), WARM); one(70, 226, LAMP, 11, 1, now); one(226, 238, LAMP, 6.4, 1, now); X.words(216, 236, 86, 226, now, LAMP, k * (1 - 0.8 * b), 16, 14);
    },
    slaves({ s, now }) {
      // 砖场上抬砖的一圈光；从上面来的光一照，他们排成一队往右走出去
      const k = ramp(s, 2.2, 6.6); J.day(0.3); X.far(156, 0.5); earth(158, '#3a2c30', SAND, 0.6); glow(70, 130, 220, 0.45, RED); X.pyramid(-130, 160, 0.7); X.pylon(70, 172, 0.72); X.stack(150, 200, 6, 5, 16, 7.5); X.pharaoh(24, 150, 1.4, 1); J.above(290, 1.1 * k, now); for (let n = 0; n < 56; n++) { const t0 = (s * 0.05 + n / 56) % 1, x0 = 140 + Math.cos(6.283 * t0) * 120, y0 = 230 + Math.sin(6.283 * t0) * 22, q = ramp(k * 1.5 - (1 - x0 / 260) * 0.5, 0, 1), x = lerp(x0, 210 + (n / 56) * 250, q), y = lerp(y0, 222 + Math.sin(n) * 12, q); one(x, y, q > 0.5 ? WARM : LAMP, 4.2, lerp(0.65, 1, q), now); if (q < 0.2 && n % 2) X.box(x - 5, y - 13, 10, 5.6, '#8a5a40', SAND, 1, 0.9); }
    },
    signs({ s, now }) {
      // 左边埃及那边云暗下来，下着雹子；一队光穿过中间，走到右边亮起来的青山
      const k = ramp(s, 0.4, 7); sky(0.7); haze(360, 120, 180, 90, 1.1 * k); X.far(150, 0.5); J.knoll(370, 92, 170, 156, { c: '#2f5a42' }); J.knoll(560, 100, 170, 156, { c: '#2a4a3c' }); earth(156, '#33293a', SAND, 0.6); X.pyramid(-200, 158, 0.7); X.pylon(40, 172, 0.7); X.cloud(20, 30, 150, 40, now, 0, 1, 34); X.cloud(-230, 34, 170, 44, now, 0, 1, 30, 90); for (let n = 0; n < 70; n++) { const t = (now * 0.9 + RND[n]) % 1, x = -360 + RND[n + 80] * 500 - t * 14; const y = lerp(50, 206, t); seg(x + 3, y - 14, x, y, '220,232,255', 0.35 * Math.sin(Math.PI * t), 1.2); ell(x, y, 2.8, 2.4); fill(`rgba(220,232,255,${0.95 * Math.sin(Math.PI * t)})`); } for (let n = 0; n < 60; n++) { const q = ramp(k * 1.5 - RND[n] * 0.5, 0, 1), x = lerp(60 + RND[n + 100] * 90, 236 + RND[n + 200] * 170, q), y = lerp(206 + RND[n + 300] * 44, 172 + RND[n + 300] * 70, q); one(x, y, LAMP, 4.4, 1, now); } M.wheat(330, 262, 90, now, k); moses(lerp(150, 262, k), lerp(214, 200, k), 1.8);
    },
    alive({ s, now }) {
      // 傍晚一个村子，每家门框上的字都亮着，一家家的光都在，门口孩子的光也亮
      const k = ramp(s, 0.3, 5.4); sky(0.9); K.dawn(0.3 * (1 - k)); haze(200, 150, 360, 70, 0.7 * k); J.knoll(60, 104, 240, 150, { c: '#2a4a3c' }); J.knoll(400, 100, 240, 150, { c: '#2a4a3c' }); earth(152, '#2c3a36', SAND, 0.5); [[70, 226, 1.15], [206, 212, 1], [336, 226, 1.15], [-80, 224, 1.1], [480, 224, 1.1], [-220, 220, 1.1], [620, 220, 1.1]].forEach(([x, y, z], n) => { const a = ramp(k, n * 0.1, n * 0.1 + 0.4); X.home(x, y, z, { lit: 0.2 + 0.8 * a, stair: 0 }); glow(x, y - 14 * z, 60 * z, 0.7 * a, WARM); for (const e of [-1, 1]) seg(x + e * 15 * z, y - 31 * z, x + e * 15 * z, y - 2 * z, '255,232,176', a, 2.6); one(x - 20 * z, y + 12, LAMP, 6, 1, now); one(x + 4 * z, y + 16, LAMP, 6, 1, now); one(x + 20 * z, y + 14, a > 0.5 ? WARM : LAMP, 4.4, 1, now); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
