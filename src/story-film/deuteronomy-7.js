// 《申命记》第 7 章故事版的画面：那地的七族、拆掉的坛、最少的一族、一千代、黄蜂、一点一点。
// 摩西 金加一根杖，以色列人 蓝白，那地的七族各有一种颜色（SEVEN），七族的王 大的暗红加环。上帝没有样子，只有从上面来的光。
// 灭尽那地居民的吩咐只画城里的灯一盏盏灭、留下空圈和空城，不画伤害。布景从 deuteronomy-1.js 的 moab(K) 来。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, MUD, SAND, STRAW, WOOD, moab } from './legacy/deuteronomy-1.js';
import { lawProps } from './legacy/exodus-20.js';

const RND = (() => { const r = seeded(5707); return Array.from({ length: 1200 }, () => r()); })();
const RED = '226,92,84', WARM = '255,226,158';
const SEVEN = ['236,150,116', '120,206,200', '188,204,120', '198,176,240', '240,196,110', '226,132,160', '150,180,240'];

export const BEATS = [
  { at: '一共七族', set: 'seven', dur: 7.5, p: {} },
  { at: '要把他们全部杀尽', set: 'empty', dur: 7.5, p: {} },
  { at: '也不可和他们结亲', set: 'wed', dur: 7.5, p: {} },
  { at: '他们的坛要拆掉', set: 'fell', dur: 8.5, p: {} },
  { at: '上帝从地上的各族里拣选了你', set: 'chosen', dur: 7.5, p: {} },
  { at: '不是因为你们人多', set: 'fewest', dur: 7.5, p: {} },
  { at: '是因为他爱你们', set: 'rope', dur: 7.5, p: {} },
  { at: '他是可靠的上帝', set: 'thousand', dur: 8, p: {} },
  { at: '你们若照这些话去做', set: 'bless', dur: 8, p: {} },
  { at: '人和牲畜没有不能生育的', set: 'health', dur: 7.5, p: {} },
  { at: '可是你心里会说', set: 'doubt', dur: 7, p: {} },
  { at: '要记住上帝对法老和全埃及所做的事', set: 'sea', dur: 8, p: {} },
  { at: '上帝还要打发黄蜂', set: 'hornet', dur: 7.5, p: {} },
  { at: '不过，这些族是', set: 'little', dur: 8.5, p: {} },
  { at: '上帝要使他们大大地慌乱', set: 'kings', dur: 7.5, p: {} },
  { at: '像上的银子金子也不可贪图', set: 'gold', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K;
  const M = moab(K), S = lawProps(K), { J, X, day, earth, fade, glow, gone, hamlet, haze, longTent, mass, moses, one, prints, quad, shape, town } = M;
  /** 野狼一样的兽，站在 (x, y)，dir 朝向 */
  const beast = (x, y, k, now, dir = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); for (const [u, p] of [[-16, 0], [-11, 2], [10, 1], [15, 3]]) { const w = Math.sin(now * 5 + p) * 3; seg(u, -13, u + w, 0, '150,140,168', 1, 2.6); } shape([[-22, -20], [-10, -26, 8, -23], [16, -30, 21, -35], [23, -31, 26, -30], [34, -26, 37, -23], [28, -20, 20, -19], [18, -10, 6, -10], [-12, -9, -19, -12], [-26, -14, -22, -20]]); g.closePath(); fill('#3c3850'); ink('176,166,196', 1, 1.4); shape([[-20, -18], [-32, -20, -35, -8]]); ink('176,166,196', 1, 2.4); }));
  /** 黄蜂 */
  const wasp = (x, y, k, now, dir = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); const w = Math.sin(now * 40 + x) * 0.3; for (const e of [-0.5, 0.1]) at(2, -3, e + w, () => { ell(-3, -9, 3, 9, 0.2); fill('rgba(220,232,255,0.4)'); ink(PALE, 0.8, 0.7); }); shape([[-1, -1], [-8, -7, -20, 3], [-10, 6, -1, 2]]); g.closePath(); fill('#e0a838'); ink('255,232,170', 1, 0.9); for (const q of [-6, -10, -14]) seg(q, -3.4, q, 4, '40,26,20', 1, 1.8); ell(3, 0, 4.6, 3.8); fill('#5a3a1c'); ink('255,214,130', 1, 0.9); ell(9, 0.6, 2.8, 2.6); fill('#e0a838'); }));

  return {
    seven({ s, now }) {
      // 高坡上七座城，七种颜色一座座亮起来；坡下只有小小一群蓝白的光
      const k = ramp(s, 0.2, 5.4); J.day(0.3); X.far(110, 0.5); J.knoll(-120, 92, 260, 200, { c: '#2c3a40' }); J.knoll(200, 84, 280, 200, { c: '#2f3e42' }); J.knoll(520, 92, 260, 200, { c: '#2c3a40' }); earth(200, '#352f3a', SAND, 0.5); [[200, 104, 0.5], [92, 130, 0.5], [308, 130, 0.5], [34, 172, 0.56], [152, 168, 0.56], [262, 168, 0.56], [368, 172, 0.56]].forEach(([x, y, z], n) => { const a = ramp(k, n * 0.12, n * 0.12 + 0.24); glow(x, y - 14, 80, 0.6 * a, SEVEN[n]); town(x, y, z, now, 1 - a); mass(x, y + 10, 40, 5, 12, { c: SEVEN[n], r: 3.8, a, seed: n * 20 }); }); mass(200, 246, 60, 9, 24, { r: 4.4, seed: 200, now }); moses(200, 238, 1.8);
    },
    empty({ s, now }) {
      // 同样的七座城，灯一座座灭掉，人的光也灭成空圈，城门黑着
      const k = ramp(s, 0.3, 5.8); sky(0.6); X.far(110, 0.5); J.knoll(-120, 92, 260, 200, { c: '#23293a' }); J.knoll(200, 84, 280, 200, { c: '#262d3c' }); J.knoll(520, 92, 260, 200, { c: '#23293a' }); earth(200, '#2a2632', SAND, 0.5); [[200, 104, 0.5], [92, 130, 0.5], [308, 130, 0.5], [34, 172, 0.56], [152, 168, 0.56], [262, 168, 0.56], [368, 172, 0.56]].forEach(([x, y, z], n) => { const a = 1 - ramp(k, n * 0.12, n * 0.12 + 0.24); town(x, y, z, now, 1 - a); for (let m = 0; m < 9; m++) { const u = x - 34 + m * 8.5, v = y + 8 + RND[n * 9 + m] * 8; if (a > 0.05) light(u, v, 3.8, SEVEN[n], a); if (a < 0.8) gone(u, v, 3.4, 0.9 * (1 - a)); } }); mass(200, 248, 110, 8, 36, { r: 4.4, seed: 200, now }); for (const x of [120, 170, 230, 280]) J.spear(x, 256, 28, 1, 0);
    },
    wed({ s, now }) {
      // 两家人，中间一对酒杯和饼；两点年轻的光走近，又各自退回家门里；对面家里立着一根木像
      const k = ramp(s, 0.2, 2.4), b = ramp(s, 3.4, 6); sky(0.7); K.dawn(0.25); S.land(156); X.home(60, 214, 1.2, { lit: 0.9, stair: 0 }); X.home(340, 214, 1.2, { lit: 0.9, stair: 0, c: '#4a3030' }); J.asherah(262, 216, 0.72); glow(60, 206, 90, 0.5, GOLD); glow(340, 206, 90, 0.45, RED); fade(1 - 0.7 * b, () => { quad([[166, 246], [174, 236], [226, 236], [234, 246]], '#6a4a30', WOOD, 1, 1.4); J.loaf(200, 238, 9); X.pot(182, 240, 15); X.pot(218, 240, 15); }); const t = k * (1 - b); one(lerp(64, 172, t), lerp(212, 224, t), LAMP, 7.4, 1, now); one(lerp(338, 230, t), lerp(212, 224, t), SEVEN[0], 7.4, 1, now); one(36, 236, LAMP, 8.4, 1, now); one(88, 238, LAMP, 8.4, 1, now); one(316, 238, SEVEN[0], 8.4, 1, now); one(366, 236, SEVEN[0], 8.4, 1, now); prints((q) => [lerp(168, 82, q), 234], b, LAMP, 1, 0.12);
    },
    fell({ s, now }) {
      // 从左到右：坛塌成一堆石头，石柱碎成几块，木柱倒下，木像着火成灰
      const k = [ramp(s, 0.3, 2), ramp(s, 2, 3.6), ramp(s, 3.6, 5.2), ramp(s, 5, 7.6)]; day(0.3); X.far(146, 0.6); earth(150, '#3a2f38', SAND, 0.6); for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - (r > 2); n++) { const x = 20 + n * 15 + (r % 2) * 7, y = 214 - r * 13, d = k[0] * (r ? 1 : 0.2), u = RND[r * 5 + n], v = RND[r * 5 + n + 40]; at(lerp(x, 6 + u * 96, d), lerp(y, 214 - v * 10, d * d), d * (u - 0.5) * 3, () => { X.box(-7, -12, 14, 12, n % 2 ? '#5a5470' : '#6a6480', PALE, 1, 1.1); }); } if (k[1] < 0.35) J.stele(146, 216, 1.7, 3); else for (let n = 0; n < 5; n++) { const u = RND[n + 80], d = ramp(k[1], 0.35, 1); at(lerp(146, 118 + n * 14, d), lerp(206 - n * 12, 214 - (n % 2) * 4, d * d), (u - 0.5) * 3 * d, () => { path([[-10, 6], [-8, -7], [3, -9], [10, -2], [7, 7]]); g.closePath(); fill('#5a5a7c'); ink(PALE, 1, 1.3); }); } J.asherah(228, 216, 1, { fall: k[2] * -0.98 }); X.box(290, 216, 84, 10, '#5a5672', PALE, 0.8, 1.1); fade(1 - ramp(k[3], 0.4, 0.95), () => at(330, 216, 0, () => { g.scale(1.25, 1.25); shape([[-30, -10], [-10, -14, 0, -30], [8, -42, 20, -36], [30, -32], [20, -28], [18, -8, 0, -4], [-12, -2, -30, -10]]); g.closePath(); fill('#7a5636'); ink('255,226,170', 1, 1.5); shape([[-10, -14], [-4, -24, -20, -38], [-24, -20, -10, -12]]); ink('255,226,170', 0.9, 1.2); seg(0, -4, 0, 0, STRAW, 1, 2); seg(8, -5, 8, 0, STRAW, 1, 2); })); if (k[3] > 0) for (let n = 0; n < 7; n++) S.tongue(304 + n * 9, 216, (50 - Math.abs(n - 3) * 8) * ramp(k[3], 0, 0.3) * lerp(1, 0.5, ramp(k[3], 0.7, 1)), 11, now * 3 + n * 2, 1); for (const x of [40, 150, 240, 340]) one(x, 246, LAMP, 6, 1, now);
    },
    chosen({ s, now }) {
      // 桌上散着各色的石子，旁边一只小木匣；一颗小小的白石子亮起来，升起，落进匣子里
      const k = ramp(s, 0.4, 2.6), b = ramp(s, 2.4, 5.6); g.fillStyle = '#17162a'; g.fillRect(L - 300, -400, R - L + 600, 1100); J.above(180, 0.5 + 0.7 * k, now); quad([[-140, 276], [10, 156], [390, 156], [540, 276]], '#5c4028', WOOD, 1, 1.8); for (let n = 1; n < 6; n++) seg(10 - n * 25, 156 + n * 20, 390 + n * 25, 156 + n * 20, WOOD, 0.28, 1); const pebble = (x, y, r, c, a = 1) => fade(a, () => { shape([[x - r, y], [x - r * 0.9, y - r * 0.8, x - r * 0.1, y - r * 0.78], [x + r, y - r * 0.7, x + r, y + r * 0.1], [x + r * 0.7, y + r * 0.66, x - r * 0.2, y + r * 0.6], [x - r * 0.9, y + r * 0.6, x - r, y]]); g.closePath(); fill(`rgba(${c},0.62)`); ink(c, 0.9, 1.2); }); for (let n = 0; n < 46; n++) { const u = (n % 10) / 9, r = Math.floor(n / 10), x = 40 + u * 190 + (RND[n] - 0.5) * 14 - r * 8, y = 176 + r * 17 + (RND[n + 60] - 0.5) * 7; if (Math.hypot(x - 136, (y - 212) * 1.4) > 22) pebble(x, y, 8 + RND[n + 120] * 6, SEVEN[n % 7], lerp(1, 0.6, b)); }
      quad([[276, 226], [288, 196], [356, 196], [370, 226]], '#1c1418', WOOD, 1, 1.4); glow(322, 212, 110, 0.9 * ramp(b, 0.7, 1), WARM); const x = lerp(136, 322, b), y = lerp(212, 214, b) - Math.sin(Math.PI * b) * 90; glow(x, y, lerp(20, 60, k), 0.9 * k, WARM); pebble(x, y, 6.6, k > 0.4 ? '250,250,255' : LAMP); quad([[276, 226], [370, 226], [364, 250], [282, 250]], '#7a5638', WOOD, 1, 1.6); seg(280, 236, 367, 236, STRAW, 0.6, 1.2);
    },
    fewest({ s, now }) {
      // 山坡上一大片一大片别的民族的人；最边上只有一顶帐篷、几点蓝白的光，上面的光照在这几点上
      const k = ramp(s, 0.2, 3.6), b = ramp(s, 3, 5.8); J.day(0.3); X.far(110, 0.5); J.knoll(300, 76, 260, 190, { c: '#2c3a40' }); J.knoll(560, 88, 240, 190, { c: '#29353c' }); earth(190, '#2c2a36', SAND, 0.5); [[250, 118, 40, 9, 60], [330, 126, 46, 12, 80], [170, 160, 52, 13, 86], [290, 168, 62, 15, 120], [380, 180, 40, 16, 80], [220, 220, 62, 18, 120], [350, 232, 58, 20, 130], [480, 150, 50, 14, 90], [520, 220, 60, 20, 130]].forEach(([x, y, w, h, N], n) => { const a = ramp(k, n * 0.07, n * 0.07 + 0.35); mass(x, y, w, h, N, { c: SEVEN[n % 7], r: 3.4, a: a * lerp(1, 0.6, b), seed: n * 61 }); }); haze(50, 214, 70, 56, 1.3 * b); J.motes(50, 70, 14, 130, 1.2, 1.9, now, b); longTent(30, 212, 0.9, lerp(0.4, 1, b)); for (let m = 0; m < 7; m++) one([30, 47, 60, 78, 39, 57, 70][m], [231, 236, 229, 234, 246, 248, 245][m], LAMP, 4.8, 1, now);
    },
    rope({ s, now }) {
      // 一圈绳子把一群光圈在埃及的门前；上面的光一照，绳子断开落在地上，他们往右走出来
      const k = ramp(s, 1.6, 3), b = ramp(s, 2.8, 6.8); sky(0.6); X.far(158, 0.6); earth(160, '#33293a', SAND, 0.6); glow(60, 130, 170, 0.4 * (1 - b), RED); X.pylon(56, 176, 0.86); J.above(150, 1.2 * ramp(s, 0.4, 2), now); haze(360, 170, 160, 90, 0.9 * b); for (let n = 0; n < 40; n++) { const q = ramp(b * 1.4 - RND[n] * 0.4, 0, 1), x = lerp(150 + (RND[n + 50] - 0.5) * 90, 230 + RND[n + 100] * 200, q), y = lerp(222 + (RND[n + 150] - 0.5) * 24, 200 + RND[n + 200] * 60, q); one(x, y, q > 0.4 ? WARM : LAMP, 4.6, lerp(0.7, 1, q), now); } for (const e of [-1, 1]) { const P = []; for (let n = 0; n <= 24; n++) { const t = Math.PI * (n / 24), x = 150 + e * Math.sin(t) * 66 , y = 222 - Math.cos(t) * 26; P.push([lerp(x, 150 + e * (20 + n * 2.6), k), lerp(y, 250 + Math.sin(n * 0.7) * 4, k)]); } path(P); ink('70,46,30', 1, 6); path(P); ink(STRAW, 1, 3.4); for (let n = 1; n < 24; n++) { const [x, y] = P[n]; seg(x - 1.6, y - 1.6, x + 1.6, y + 1.6, '110,76,44', 1, 1.1); } }
    },
    thousand({ s, now }) {
      // 一大路的光一代接一代，弯弯地一直通到天边，全亮着；旁边几点背过身的红光当场灭了
      const k = ramp(s, 0.2, 6.8); sky(1); X.far(116, 0.5); earth(118, '#211f34', SAND, 0.5); haze(230, 118, 260, 50, 1.1 * k); for (let n = 0; n < 460; n++) { const v = RND[n] ** 0.62, y = lerp(258, 124, v), w = lerp(150, 12, v), x = lerp(248, 270, v) + Math.sin(v * 7) * 46 * v * (1.2 - v) * 2 + (RND[(n + 500) % 1200] * 2 - 1) * w, a = ramp(k * 1.25 - v, 0, 0.25); light(x, y, lerp(5, 1.3, v), a > 0.5 ? WARM : '110,126,170', 0.4 + 0.6 * a); } [[34, 214], [58, 232], [26, 244], [70, 206]].forEach(([x, y], n) => { const o = 1 - ramp(s, 2.6 + n * 0.4, 3.4 + n * 0.4); if (o > 0.05) one(x, y, RED, 7, o, now); if (o < 0.9) gone(x, y, 6, 1 - o); });
    },
    bless({ s, now }) {
      // 麦子长起来，葡萄和橄榄结果，罐子满了；母牛母羊身边多出小的来；屋前孩子的光也多了
      const k = ramp(s, 0.2, 6.4), f = (n) => ramp(k, n * 0.13, n * 0.13 + 0.3); J.day(0.6); haze(200, 100, 320, 60, 0.7 * k); J.knoll(-20, 88, 220, 140, { c: '#2f5a42' }); J.knoll(420, 90, 220, 140, { c: '#2f5a42' }); earth(142, '#33402f', SAND, 0.5); X.home(312, 194, 1.05, { lit: 1, stair: 0 }); M.wheat(60, 182, 110, now, f(0)); M.wheat(-110, 186, 130, now, f(0)); M.wheat(520, 190, 130, now, f(0)); fade(f(1), () => { M.trellis(168, 184, 1.25, now); J.olive(224, 182, 1, now); }); X.pot(140, 204, 22, f(2)); X.pot(238, 204, 24, f(2)); X.pot(256, 206, 20, f(2)); X.ox(70, 246, 0.8, 0); if (f(3) > 0) fade(f(3), () => { X.ox(124, 250, 0.42, now); }); J.sheep(196, 246, 0.95, 0, 0.5); if (f(4) > 0) fade(f(4), () => { J.sheep(228, 250, 0.52, now * 3, 0); J.sheep(168, 254, 0.5, now * 3, 0); }); one(300, 216, LAMP, 8, 1, now); one(328, 216, LAMP, 8, 1, now); for (let n = 0; n < 4; n++) one(284 + n * 20, 236 + (n % 2) * 7, WARM, 4.6 * f(5) + 0.01, f(5), now);
    },
    health({ s, now }) {
      // 帐篷上罩着一层灰黑的气；它一点点往外退，散在天边，里头的光都亮了
      const k = ramp(s, 0.4, 5.8); sky(1); X.far(154, 0.6); earth(156, '#28243a', SAND, 0.6); haze(200, 210, 300, 70, 0.9 * k); const T = [[52, 196, 1], [150, 190, 0.95], [248, 196, 1], [346, 192, 1], [-70, 196, 1], [470, 196, 1], [570, 192, 1], [-180, 192, 1]]; for (const [x, y, z] of T) longTent(x, y, z, lerp(0.15, 0.95, k)); for (let n = 0; n < 60; n++) { const q = ramp(k * 1.4 - RND[n] * 0.4, 0, 1); one(L + 20 + RND[n + 60] * (R - L - 40), 212 + RND[n + 120] * 46, q > 0.6 ? WARM : LAMP, lerp(3.4, 5, q), lerp(0.4, 1, q), now); } J.sheep(100, 244, 0.8, 0, 0.6); J.sheep(300, 246, 0.8, 0, 0.6); for (let n = 0; n < 46; n++) { const u = RND[n + 200], x = L + u * (R - L), y = lerp(196 + RND[n + 260] * 54, 96 - RND[n + 260] * 60, k) + Math.sin(now * 0.6 + n) * 4; ell(x, y, 46, 13); fill(`rgba(44,40,56,${0.5 * (1 - 0.8 * k)})`); }
    },
    doubt({ s, now }) {
      // 小小一群光站在下面；前面的城墙越看越高，墙头上全是暗红的光和长矛
      const k = ramp(s, 0.2, 5); J.day(0.2); X.far(150, 0.5); const h = lerp(70, 156, k); earth(206, '#352d36', SAND, 0.6); X.box(L - 300, 206 - h, R - L + 600, h, '#3c3044', MUD, 1, 1.8); for (let r = 0; r < h / 12 - 1; r++) for (let q = L + (r % 2) * 14; q < R; q += 28) if (RND[(r * 41 + Math.round(q + 420)) % 1000] < 0.5) seg(q, 194 - r * 12, q + 24, 194 - r * 12, MUD, 0.38, 0.9); for (const x of [-260, -100, 60, 340, 500, 660]) X.box(x - 28, 190 - h, 56, h + 16, '#45374c', MUD, 1, 1.6); for (let n = 0; n < 80; n++) { const x = L + 6 + n * 15.4, y = 200 - h - RND[n] * 5; if (n % 2) J.spear(x + 5, y + 6, 24, 1, 0.05); J.foe(x, y, 4.2, 1); } mass(200, 242, lerp(74, 40, k), 9, 24, { r: 4.2, seed: 60, now, a: lerp(1, 0.75, k) });
    },
    sea({ s, now }) {
      // 两边的水墙合拢，把追来的战车和红光盖住；这边岸上，走过来的人都亮着
      const k = ramp(s, 1.2, 4.6), f = ramp(s, 4.2, 6.6); sky(0.8); X.far(96, 0.5); earth(100, '#5a4838', SAND, 0.3); const W = lerp(110, -6, k); if (k < 0.97) for (const [x, y] of [[166, 140], [236, 150], [200, 174]]) fade(1 - ramp(k, 0.6, 0.95), () => { J.chariot(x, y, 0.55, now); J.foe(x, y - 26, 4.6, 1); }); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200 + e * W, 96); for (let y = 96; y <= 214; y += 6) g.lineTo(200 + e * (W + Math.sin(y * 0.15 + now * 3) * 5 * (1 - k)), y); g.lineTo(200 + e * 900, 214); g.lineTo(200 + e * 900, 96); g.closePath(); fill('#22508c'); if (k < 0.97) ink(LAMP, 1, 2); } for (let n = 0; n < 10; n++) { g.beginPath(); for (let x = L; x <= R; x += 8) { const y = 102 + n * 11.5 + Math.sin(x * 0.05 + now * 1.6 + n * 2) * (2 + 5 * Math.sin(Math.PI * k)); if (Math.abs(x - 200) < W + 5) { g.stroke(); g.beginPath(); } else g.lineTo(x, y); } ink(LAMP, n ? 0.42 : 0.95, 1.1); } if (f > 0) { for (const [x, y] of [[150, 160], [238, 150], [204, 186]]) gone(x, y, 5, f); } earth(214, '#3a2f38', SAND, 0.8); haze(200, 236, 330, 40, 0.9 * f); mass(200, 238, 330, 18, 90, { r: 4.6, seed: 120, now }); moses(200, 232, 2);
    },
    hornet({ s, now }) {
      // 一大群黄蜂从山那边飞来，围住一座城；躲在屋里、石缝里的红光一点点灭掉
      const k = ramp(s, 0.2, 3.6), b = ramp(s, 3, 6.4); J.day(0.3); X.far(140, 0.6); earth(144, '#38303a', SAND, 0.6); town(150, 206, 1, now, 0.9 * b); X.rock(330, 212, 80, 56, '#4a4054'); ell(330, 204, 18, 13); fill('#0c0a16'); for (const [x, y] of [[92, 176], [120, 172], [172, 170], [206, 176], [290, 210]]) { const o = 1 - ramp(b, RND[Math.round(x)] * 0.6, RND[Math.round(x)] * 0.6 + 0.35); if (o > 0.05) J.foe(x, y, 4.6, o); if (o < 0.8) gone(x, y, 4, 1 - o); } for (let n = 0; n < 46; n++) { const x1 = 40 + RND[n] * 330, y1 = 90 + RND[n + 60] * 110, x0 = 480 + RND[n + 120] * 200, y0 = -20 + RND[n + 180] * 90, t = ramp(k * 1.4 - RND[n + 240] * 0.4, 0, 1); wasp(lerp(x0, x1, t) + Math.sin(now * 3 + n) * 8, lerp(y0, y1, t) + Math.cos(now * 4 + n * 2) * 6, 0.7 + RND[n + 300] * 0.5, now, -1, 1); }
    },
    little({ s, now }) {
      // 一块地从左往右，一截一截亮起来、长出麦子；红光一步步退；最右边空着的荒地上有野兽来回走
      const k = ramp(s, 0.3, 7.4) * 4, st = Math.floor(k) + ramp(k % 1, 0, 0.5), X0 = lerp(20, 300, Math.min(4, st) / 4); J.day(0.45); X.far(124, 0.6); earth(126, '#3a3438', SAND, 0.6); g.fillStyle = '#2f4a38'; g.beginPath(); g.moveTo(L - 300, 127); g.lineTo(X0 - 14, 127); g.lineTo(X0 + 14, 420); g.lineTo(L - 300, 420); g.closePath(); g.fill(); M.marks((t) => [lerp(X0 - 12, X0 + 6, t), lerp(140, 256, t)], 6, 1, 0.8); for (let n = 0; n < 8; n++) { const x = -300 + n * 80, a = ramp(X0 - x, 10, 50); if (a > 0.02) { M.wheat(x, 176, 64, now, a); if (n % 2) hamlet(x - 4, 212, 0.7, WARM, a); else M.wheat(x + 6, 234, 60, now, a); } } for (let n = 0; n < 24; n++) one(X0 - 20 - RND[n] * 90, 214 + RND[n + 30] * 46, LAMP, 4.6, 1, now); for (let n = 0; n < 16; n++) J.foe(Math.max(X0 + 24, X0 + 24 + RND[n + 60] * 26), 150 + RND[n + 90] * 90, 4.4, 1); beast(372 + Math.sin(now * 0.4) * 12, 176, 0.8, now, -1); beast(398 + Math.sin(now * 0.3 + 2) * 12, 232, 1, now, -1); beast(500, 200, 1, now, -1); beast(590, 236, 1, now, 1);
    },
    kings({ s, now }) {
      // 一排刻着王名的石碑，前面几点大的暗红的光乱成一团，灭了；金额带落地，碑上的字一行行磨平
      const k = ramp(s, 0.4, 3.8), b = ramp(s, 2.6, 6.2); sky(0.7); X.far(146, 0.6); earth(150, '#352d36', SAND, 0.6); [52, 150, 250, 348, -60, 460].forEach((x, n) => { const h = 66 + RND[n] * 46, e = (RND[n + 9] - 0.5) * 16; path([[x - 27, 200], [x - 22 + e * 0.6, 200 - h * 0.6], [x - 21 + e, 206 - h], [x - 4 + e, 198 - h], [x + 9 + e, 204 - h], [x + 20 + e, 199 - h * 0.9], [x + 21, 200 - h * 0.4], [x + 29, 200]]); g.closePath(); fill('#4a4866'); ink(PALE, 1, 1.5); for (let r = 0; r < 5; r++) for (let m = 0; m < 4; m++) { const a = 1 - ramp(b * 1.3 - RND[n * 20 + r * 4 + m] * 0.4, 0, 0.6), u = x - 12 + e * 0.7 + m * 8, v = 200 - h + 18 + r * 9; seg(u, v, u + (m % 2 ? 3 : -2), v + 5, '255,232,176', a, 1.6); seg(u, v, u + 4, v + 1, '255,232,176', a * (RND[n + m + r] > 0.4 ? 1 : 0), 1.4); } }); [52, 150, 250, 348].forEach((x, n) => { const o = 1 - ramp(k, 0.4 + n * 0.1, 0.65 + n * 0.1), jx = Math.sin(now * 7 + n * 2) * 9 * o; if (o > 0.05) J.chief(x + jx, 222, 10, now, o); if (o < 0.85) gone(x, 222, 9, 1 - o); { const c = ramp(b, 0.3 + n * 0.1, 0.6 + n * 0.1), h = 66 + RND[n] * 46; path([[x + 8, 204 - h], [x - 2, 204 - h * 0.7], [x + 7, 204 - h * 0.5], [x - 6, 204 - h * 0.2]]); ink('20,18,34', c, 3.4); } M.circlet(x + 24, lerp(208, 240, ramp(k, 0.5 + n * 0.1, 0.8 + n * 0.1)), 1, ramp(k, 0.45 + n * 0.1, 0.6 + n * 0.1), 0.2); }); mass(200, 260, 300, 3, 40, { r: 3.8, seed: 50, now });
    },
    gold({ s, now }) {
      // 包着金片的木牛在火里塌下去，金片掉在灰里还闪着；一点光走近，停住，空着回自己亮着灯的家
      const k = ramp(s, 0.4, 4), b = ramp(s, 3.4, 7); sky(0.9); S.land(158); X.home(322, 210, 1.25, { lit: 0.9, stair: 0 }); glow(322, 204, 90, 0.5, WARM); X.box(56, 226, 110, 12, '#5a5672', PALE, 0.9, 1.2); fade(1 - ramp(k, 0.5, 0.9), () => at(108, 226, 0, () => { g.scale(1.7, 1.7); shape([[-34, 0], [-36, -26, -30, -38], [-10, -46, 14, -42], [22, -54, 36, -50], [46, -44, 44, -34], [34, -28, 26, -26], [24, -10, 24, 0], [14, 0], [12, -18, -18, -18], [-22, -8, -22, 0]]); g.closePath(); fill('#c8943c'); ink('255,240,190', 1, 1.2); path([[24, -50], [20, -62], [28, -58]]); ink('255,240,190', 1, 1.4); for (let n = 0; n < 4; n++) seg(-26 + n * 13, -42, -24 + n * 13, -20, '120,80,34', 0.8, 0.9); })); for (let n = 0; n < 8; n++) S.tongue(64 + n * 13, 228, (84 - Math.abs(n - 3.5) * 14) * ramp(k, 0, 0.3) * lerp(1, 0.3, ramp(k, 0.7, 1)), 14, now * 3 + n * 2, 1); for (let n = 0; n < 9; n++) { const a = ramp(k, 0.5, 0.9); at(66 + n * 12, 236 + (n % 3) * 7, RND[n] * 2 - 1, () => { path([[-8, -2], [-3, -6 + (n % 3)], [2, -3], [8, -5 + (n % 2) * 3], [6, 2], [1, 5 - (n % 3)], [-4, 2]]); g.closePath(); fill(`rgba(232,182,76,${a})`); ink('255,244,200', a, 1); seg(-5, -1, 4, -1, '150,104,40', a, 0.8); }); } const w = ramp(s, 0.4, 3), x = lerp(lerp(250, 196, w), 306, b), y = lerp(236, 214, b); prints((t) => [lerp(200, 300, t), 246 - t * 14], b, LAMP, 1.2, 0.1); one(x, y, LAMP, 8, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
