// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 43 章故事版的画面：粮食吃完、犹大为便雅悯作保、带着礼物再下埃及、约瑟见到便雅悯躲进里屋哭、分开的三桌饭、多五倍的那一份。
// 光的说法与共用的零件见 genesis-42.js：约瑟 金加金链，在哥哥们面前隔着细麻帘子；雅各 大橙金；众兄弟 蓝白，犹大 橙，便雅悯 淡绿；埃及人 青，管家大一点。
// 第 44 章共用：house43(K) 里的约瑟的家（外面、屋里）、十一个人、矮桌。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { SAND, STRAW, WOOD } from './exodus-1.js';
import { RND } from './genesis-9.js';
import { BENJ, EGY, JACOB, JUDAH, TEN, joseph42 } from './genesis-42.js';

export function house43(K) {
  const { g, ell, fill, ink, path, seg } = K, J = joseph42(K), { benj, box, column, cup, glow, loaves, man, palm, pot, quad, see, shape, ten } = J;
  /** 十个哥哥加便雅悯，便雅悯在最右边（离父亲家近的一头）；first 让他站到最前面 */
  const eleven = (x, y, now, o = {}) => { const { z = 1, dir = 1, up = 13, a = 1, r = 4.6, first = 0 } = o; ten(x, y, now, o); benj(x + dir * (first ? -20 : 168) * z, y + 6, now, r / 4.6, (typeof up === 'function' ? up(10) : up) * 0.9, a); };
  const steward = (x, y, now, up = 15, a = 1) => { man(x, y, EGY, 6, now, up, a); };
  /** 约瑟的家，外面：抹白灰的泥砖房，两层，平顶，门口两根细柱。底边中间在 (x, y)，约 190 宽 120 高。open 门开几成 */
  const villa = (x, y, k, open = 1, lit = 1) => K.at(x, y, 0, () => { g.scale(k, k); box(-84, -106, 74, 40, '#4c4654', SAND, 1, 1.4); quad([[-87, -106], [-90, -113], [-4, -113], [-7, -106]], '#5a5262', SAND, 1, 1.3); for (const e of [-62, -34]) box(e - 3, -96, 6, 6, `rgba(${GOLD},${0.6 * lit})`, SAND, 1, 1); box(-94, -68, 188, 68, '#57505e', SAND, 1, 1.5); quad([[-98, -68], [-102, -78], [102, -78], [98, -68]], '#655c6b', SAND, 1, 1.4); for (const [v, c] of [[-8, '176,82,56'], [-11, '110,190,190']]) for (const [a, b] of [[-93, -26], [26, 93]]) seg(a, v, b, v, c, 0.9, 2); for (const e of [-66, 58]) box(e - 3, -56, 6, 6, `rgba(${GOLD},${0.6 * lit})`, SAND, 1, 1); box(-17, -52, 34, 52, '#080b16', SAND, 1, 1.4); if (open > 0.02) { const q = g.createLinearGradient(0, -52, 0, 0); q.addColorStop(0, 'rgba(231,191,106,0.35)'); q.addColorStop(1, 'rgba(255,216,140,0.85)'); g.globalAlpha *= open; box(-17, -52, 34, 52, q); g.globalAlpha /= open; } for (const e of [-1, 1]) { const w = 17 * lerp(1, 0.22, open); quad([[e * 17, -52], [e * (17 - w), -51], [e * (17 - w), 1], [e * 17, 0]], '#5a4030', WOOD, 1, 1.2); } for (const e of [-1, 1]) column(e * 26, 0, 66, 8); });
  /** 屋里：和第 39 章的埃及宅院同一种墙、莲花边、木梁 */
  const inside = (now, lit = 1) => J.manor(now, { floor: 192, warm: lit });
  /** 矮桌：木桌面，四条短腿，底在 y。w 多宽；food 摆上几成 */
  const table = (x, y, w, food = 1, { wine = 0, now = 0, silver = 0 } = {}) => { for (const e of [-1, 1]) { seg(x + e * (w / 2 - 5), y - 14, x + e * (w / 2 - 3), y, WOOD, 1, 3); seg(x + e * (w / 2 - 14), y - 14, x + e * (w / 2 - 13), y - 3, WOOD, 0.7, 2.2); } box(x - w / 2, y - 18, w, 5, '#6a4a30', WOOD, 1, 1.3); see(food, () => { const n = Math.max(1, Math.round(w / 46)); for (let i = 0; i < n; i++) { const c = x + (i - (n - 1) / 2) * 44; loaves(c - 7, y - 18, 0.72); if (i % 2) pot(c + 15, y - 18, 17); else { shape([[c + 6, y - 18], [c + 8, y - 26, c + 16, y - 26], [c + 24, y - 25, c + 25, y - 18]]); g.closePath(); fill('#7a4630'); ink('244,190,150', 1, 1); seg(c + 23, y - 23, c + 29, y - 28, '255,240,214', 1, 2); } } if (silver) cup(x + w / 2 - 11, y - 18, 0.62, now, 1, 0, wine); }); };
  /** 一张张小矮桌，两三个人一张，错开放 */
  const tables = (x0, x1, y, n, o) => { for (let i = 0; i < n; i++) table(lerp(x0, x1, n > 1 ? i / (n - 1) : 0) , y + (i % 2) * 9, 38, 1, o); };
  /** 坐的草席 */
  const mat = (x, y, w = 22) => { quad([[x - w / 2 + 3, y - 3], [x + w / 2 + 3, y - 3], [x + w / 2 - 3, y + 4], [x - w / 2 - 3, y + 4]], '#6a5636', STRAW, 0.9, 1); for (let n = 1; n < 6; n++) seg(x - w / 2 + 3 + (n * w) / 6, y - 3, x - w / 2 - 3 + (n * w) / 6, y + 4, '110,84,48', 1, 0.9); for (let n = 0; n < 4; n++) seg(x + w / 2 + 2 - n * 1.7, y - 2 + n * 1.8, x + w / 2 + 5 - n * 1.7, y - 2 + n * 1.8, STRAW, 0.9, 0.7); };
  /** 天、河、院子：约瑟的家门前 */
  const court = (dayK = 0.7) => { J.day(dayK); K.hills(140, L, R, 0.4); for (const [x, h] of [[-250, 60], [-120, 52], [30, 50], [352, 60], [378, 44], [560, 58]]) palm(x, 158, h, 0.95); J.earth(154, '#43363a', SAND, 0.7); };
  return { ...J, court, eleven, inside, mat, TEN0: TEN, steward, table, tables, villa };
}

export const BEATS = [
  { at: '带回来的粮食吃完了', set: 'empty', dur: 7.5 },
  { at: '那个人郑重地警告过他们', set: 'warn', dur: 7 },
  { at: '你们为什么这样害我', set: 'blame', dur: 7 },
  { at: '我来为他作保', set: 'surety', dur: 7.5 },
  { at: '送给那个人作礼物', set: 'gift', dur: 8 },
  { at: '双倍的银子，把退回', set: 'double', dur: 7 },
  { at: '把你们的弟弟也带上', set: 'letgo', dur: 7.5 },
  { at: '下到埃及，站在约瑟面前', set: 'again', dur: 8 },
  { at: '约瑟看见便雅悯和他们', set: 'orders', dur: 7 },
  { at: '反倒害怕起来', set: 'afraid', dur: 7.5 },
  { at: '他们走到管家跟前', set: 'atdoor', dur: 7.5 },
  { at: '你们放心，不要怕', set: 'peace', dur: 7 },
  { at: '他就把西缅', set: 'freed', dur: 7 },
  { at: '他们洗了脚', set: 'feet', dur: 7.5 },
  { at: '约瑟中午回到家里', set: 'bow11', dur: 8 },
  { at: '他还活着吗', set: 'father', dur: 7.5 },
  { at: '愿上帝恩待你', set: 'grace', dur: 7 },
  { at: '就急忙走开', set: 'inner', dur: 8 },
  { at: '他洗了脸出来', set: 'face', dur: 7 },
  { at: '饭分开摆了三处', set: 'three', dur: 7.5 },
  { at: '从长子到最小的', set: 'order', dur: 7.5 },
  { at: '便雅悯的那一份', set: 'five', dur: 8 },
  { at: '他们就喝酒', set: 'merry', dur: 7.5 },
].map((b) => ({ ...b, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, H = house43(K);
  const { along, benj, box, canaan, chip, court, cup, curtain, day, donkey, earth, egy, eleven, glory, glow, gleam, haze, heap, inside, jacob, kiosk, longTent, lord, loaves, man, mat, memory, nile, oak, palm, pot, purse, pyramid, quad, reeds, room, sack, see, shape, steward, straw, sun, table, tables, talk, ten, tied, trail, villa, yard, zoom } = H;
  const X = lerp, dark = (a) => { g.fillStyle = `rgba(6,8,20,${a})`; g.fillRect(L - 300, -400, R - L + 600, 1100); };

  return {
    empty({ s, now }) {
      // 帐篷前五只粮袋一只接一只瘪下去；孩子们的小光围着；雅各拄着杖走出来
      canaan(0.75); sun(X(250, 300, cl(s / 7)), 40, 15, now); oak(16, 214, 0.8, now); longTent(120, 212, 1.6, 0.7); for (let n = 0; n < 5; n++) { const k = ramp(s, 0.2 + n * 0.9, 1.6 + n * 0.9); sack(206 + n * 37, 250 + (n % 2) * 5, 1, { open: k > 0.1 ? 1 : 0.6, full: 1 - k, lean: (n % 2 ? 1 : -1) * 0.5 * k }); if (k > 0.9) for (let m = 0; m < 3; m++) { ell(200 + n * 37 + m * 5, 256 + (m % 2) * 3, 1.5, 0.9, m); fill(`rgb(${STRAW})`); } }
      for (let n = 0; n < 7; n++) man(196 + n * 27 + RND[n] * 9, 228 - (n % 2) * 6, LAMP, 2.8, now, 8); jacob(X(122, 166, ramp(s, 3.6, 6)), 244, now, 1.15); talk(180, 226, 0, now, JACOB, ramp(s, 5.4, 6.4), 40, -0.2, 0.4);
    },
    warn({ s, now }) {
      // 犹大走上前来说。上面是他们见过的那个人：帘子合得紧紧的；十点光在外面，除非旁边多出一点淡绿，帘子才开
      const a = ramp(s, 0.4, 1.4), g1 = ramp(s, 3.4, 5), o = ramp(s, 4.6, 6.6); canaan(0.35); longTent(332, 214, 1.4, 0.8); memory(150, 90, 170, 92, a, () => { kiosk(88, 142, 0.86, now, { shut: 1 - 0.8 * o, a: 0.55 + 0.3 * o }); ten(150, 138, now, { z: 0.62, r: 3, up: 7 }); see(g1, () => { haze(262, 126, 30, 22, 1, BENJ); benj(262, 138, now, 0.85, 9); }); if (g1 < 1) see(1 - g1, () => J0(262, 129)); });
      ten(60, 250, now, { skip: [3], z: 0.95, r: 4.2, up: 10, a: 0.85 }); man(X(200, 250, ramp(s, 0, 1.6)), 256, JUDAH, 6.6, now, 16); talk(262, 240, 0, now, JUDAH, 1, 26, 0, 0.45); jacob(308, 252, now, 1.15); benj(342, 250, now, 1.1);
      function J0(x, y) { H.gone(x, y, 5, 1); }
    },
    blame({ s, now }) {
      // 雅各的话压过来，儿子们往两边退；他们说起那一场问话：帘后一句句问，青色的翻译传话，一问就问出了帐篷里的老人和小的
      const k = ramp(s, 0.3, 2.4), a = ramp(s, 2.4, 3.6), b = ramp(s, 3.8, 6.4); canaan(0.2); jacob(200, 252, now, 1.35); benj(230, 258, now, 1.1); for (const e of [-1, 1]) talk(200 + e * 6, 236, 0, now, JACOB, 1 - 0.7 * a, 50, e < 0 ? Math.PI : 0, 0.4); H.TEN0.forEach(([dx, dy], n) => { const e = n < 5 ? -1 : 1; man(200 + e * (52 + (n % 5) * 13 + k * 34), 246 + dy, n === 3 ? JUDAH : LAMP, 4.4, now, X(13, 7, k)); });
      memory(200, 92, 220, 84, a, () => { kiosk(66, 134, 0.7, now, { shut: 1, a: 0.6 }); egy(128, 128, 4.4, 1, 10, now); longTent(316, 128, 1.15, 0.3 + 0.6 * b); see(b, () => { jacob(304, 138, now, 0.8); benj(330, 138, now, 1); }); const F = along([[96, 88], [140, 76], [220, 84], [300, 112]]); trail(F, b, GOLD, 18, 1.7); });
    },
    surety({ s, now }) {
      // 近看：犹大走到便雅悯身边，自己的橙光把那一点淡绿整个罩住；雅各站在对面看着，过了一会儿松开手，杖往旁边让
      const k = ramp(s, 0.2, 3), b = ramp(s, 3, 6.4); sky(1); K.dawn(0.3); hills(150, L, R, 0.8); earth(158, '#40332f', SAND, 0.6); longTent(330, 206, 1.8, 0.8); zoom(220, 210, 1.3, () => { const jx = X(100, 196, k); haze(214, 224, 20 + 62 * b, 14 + 44 * b, 1.1 * b, JUDAH); trail((u) => [X(84, jx - 12, u), 252], 1, JUDAH, 12, 1.6); benj(224, 246, now, 1.5, 13); man(jx, 246, JUDAH, 8.4, now, 18); talk(jx + 8, 222, 0, now, JUDAH, 1 - 0.5 * b, 40, -0.5, 0.36); jacob(X(256, 288, b), 248, now, 1.3); });
      ten(8, 216, now, { skip: [3], z: 0.62, r: 3, up: 6, a: 0.7 });
    },
    gift({ s, now }) {
      // 一块织花的布上，六样东西一样样摆出来：小石罐里的香脂、流着蜜的罐子、碾碎的香料、一粒粒没药、裂开口的开心果、杏仁
      canaan(0.3, 0.4); longTent(200, 186, 1.8, 0.7); quad([[40, 190], [360, 190], [392, 268], [8, 268]], '#4e4038', SAND, 0.9, 1.3); for (let n = 1; n < 14; n++) seg(X(40, 8, n / 14), X(190, 268, n / 14), X(360, 392, n / 14), X(190, 268, n / 14), '244,240,226', 0.13, 0.7); for (const v of [0.9]) seg(X(40, 8, v), X(190, 268, v), X(360, 392, v), X(190, 268, v), v < 0.5 ? STRAW : '110,190,190', 0.8, 1.4); const A = (n) => ramp(s, 0.3 + n * 1.05, 1.2 + n * 1.05), put = (n, x, y, f) => { const a = A(n); see(a, () => at(x, y - (1 - a) * 26, 0, f)); };
      const dish = () => { shape([[-25, -10], [-18, 3, 0, 3], [18, 3, 25, -10]]); g.closePath(); fill('#6a4638'); ink(SAND, 1, 1.4); ell(0, -10, 25, 6); fill('#3a2622'); ink(SAND, 1, 1.3); };
      put(0, 92, 218, () => { shape([[-13, 0], [-17, -20, -8, -30], [8, -30], [17, -20, 13, 0]]); g.closePath(); fill('#c9c0b0'); ink('255,250,236', 1, 1.4); for (const v of [-9, -16]) { shape([[-14, v], [0, v + 4, 14, v]]); ink('150,130,110', 0.8, 1); } ell(0, -30, 10, 3); fill('#8a5a24'); ink('255,250,236', 1, 1.2); ell(0, -31, 7, 3.4); fill('#b8792e'); }); put(1, 200, 220, () => { pot(0, 0, 42, 1, '#a56a44'); shape([[-7, -41], [-9, -30, -8, -20], [-6, -15, -4, -20], [-4, -30, -1, -32], [1, -27, 3, -30], [6, -36, 6, -42]]); g.closePath(); fill('#f0ae3c'); ink('255,232,160', 1, 1); });
      put(2, 306, 220, () => { dish(); shape([[-19, -11], [-6, -29, 0, -30], [8, -28, 19, -11]]); g.closePath(); fill('#a8552e'); ink('250,180,120', 1, 1); for (let n = 0; n < 14; n++) { ell(-12 + RND[n] * 24, -13 - RND[n + 20] * 7, 0.9, 0.9); fill('rgba(255,214,160,0.9)'); } }); put(3, 74, 260, () => { dish(); for (const [u, v, r] of [[-13, -12, 5], [-3, -14, 6], [9, -12, 5.4], [3, -19, 5], [-8, -19, 4.4], [15, -13, 3.6]]) { shape([[u - r, v], [u - r * 0.6, v - r, u, v - r * 0.8], [u + r, v - r * 0.7, u + r, v + 1], [u, v + r * 0.6, u - r, v]]); g.closePath(); fill('#8a3a22'); ink('255,170,110', 1, 0.9); } });
      put(4, 200, 262, () => { dish(); for (const [u, v, t] of [[-14, -12, 0.3], [-5, -14, -0.4], [5, -12, 0.2], [14, -13, -0.5], [-9, -19, 0.6], [1, -21, -0.1], [10, -19, 0.4]]) at(u, v, t, () => { ell(0, 0, 5.4, 3.6); fill('#d9c8a0'); ink('255,246,220', 1, 0.8); shape([[-1, -1.4], [3, -1.6, 5.2, 0], [3, 1.4, -1, 0.8]]); g.closePath(); fill('#7fae4e'); }); }); put(5, 326, 262, () => { dish(); for (const [u, v, t] of [[-14, -12, 0.5], [-4, -13, -0.3], [7, -12, 0.2], [15, -13, 0.9], [-9, -19, -0.6], [2, -20, 0.4], [11, -19, -0.2]]) at(u, v, t, () => { shape([[-6, 0], [-3, -4, 2, -3.4], [6, -1, 7, 0], [5, 2, 2, 3.4], [-3, 4, -6, 0]]); g.closePath(); fill('#9a6236'); ink('240,196,140', 1, 0.8); seg(-3, 0, 4, 0, '92,54,30', 0.9, 0.7); }); });
    },
    double({ s, now }) {
      // 一排是上次退回来的银包，再摆上同样多的一排新的；兄弟们的光守在后面
      canaan(0.25, 0.4); longTent(200, 190, 1.9, 0.75); ten(58, 214, now, { z: 1.9, r: 4.8 }); quad([[36, 222], [364, 222], [384, 272], [16, 272]], '#4a3b2c', STRAW, 0.9, 1.3); for (let n = 0; n < 5; n++) { const a = ramp(s, 0.1 + n * 0.25, 0.7 + n * 0.25), b = ramp(s, 2.4 + n * 0.7, 3.4 + n * 0.7); purse(66 + n * 67, X(222, 240, a), 1.15, now, 1, a); purse(62 + n * 69, X(238, 264, b), 1.3, now, 1, cl(b * 2)); }
    },
    letgo({ s, now }) {
      // 便雅悯离开父亲，走到哥哥们那边去；上面一团没有样子的金光；雅各一个人留在帐篷口，光小了
      const k = ramp(s, 0.6, 5.4); sky(0.8); K.dawn(0.4); hills(150, L, R, 0.8); earth(156, '#43352f', SAND, 0.65); glory(200, 44, ramp(s, 1.4, 4.4), now, 44); longTent(322, 218, 1.7, X(0.9, 0.4, k)); for (const [x, y] of [[20, 214], [74, 208]]) donkey(x, y, 0.62, 0, 1, -1); ten(24, 246, now, { z: 0.86, r: 4.5 }); trail((u) => [X(300, X(300, 178, k), u), 254], k, BENJ, 15, 1.6); haze(X(300, 178, k), 236, 34, 24, 0.9, BENJ); benj(X(300, 178, k), 246, now, 1.25, 12 + Math.abs(Math.sin(now * 5)) * (k > 0.02 && k < 0.98 ? 2 : 0)); jacob(322, 250, now, X(1.25, 0.95, k), X(1, 0.75, k)); talk(312, 232, 0, now, JACOB, 1 - 0.6 * k, 40, Math.PI, 0.36);
    },
    again({ s, now }) {
      // 沿着尼罗河往左走，芦苇、金字塔过去；走到约瑟的座位前站住，便雅悯站在最前面
      const c = ramp(s, 0, 7.4), m = c < 0.98 ? now * 5 : 0; day(0.7); g.save(); g.translate(X(-190, 0, c), 0); hills(140, L, R + 300, 0.4); for (const [x, k] of [[330, 0.5], [420, 0.7], [560, 0.5]]) pyramid(x, 150, k); g.restore(); earth(150, '#473a36', SAND, 0.7); nile(156, 184, now); g.save(); g.translate(X(-190, 0, c), 0); reeds(L + 380, R + 300, 190, 34, 44, now); kiosk(66, 232, 1.05, now, { shut: 1, a: 0.6 }); g.restore();
      const x = X(290, 176, c); for (const [d, y] of [[70, 224], [130, 220], [192, 226]]) donkey(x + d, y, 0.6, m + d, 1, -1); eleven(x, 250, now, { z: 1, first: 1, walk: m ? 1 : 0 });
    },
    orders({ s, now }) {
      // 帘子轻轻掀开一点，金光一直照到最前面那一点淡绿；然后管家的青光离开台前，往后面的大房子走去
      const k = ramp(s, 0.4, 3), b = ramp(s, 3, 6.6); court(0.65); villa(326, 176, 0.72, b); kiosk(86, 224, 1.12, now, { shut: X(1, 0.72, k), a: X(0.55, 0.95, k) }); const F = along([[112, 164], [150, 200], [184, 232]]); trail(F, k, GOLD, 12, 2); haze(192, 240, 40 * k, 28 * k, 1, GOLD); eleven(214, 252, now, { z: 1.02, first: 1, r: 4.8 }); const P = along([[150, 236], [206, 214], [280, 196], [326, 182]]), [x, y] = P(b); trail(P, b, EGY, 16, 1.4); steward(x, y, now, X(15, 9, b));
    },
    afraid({ s, now }) {
      // 高大的门在前面。十一点光走到门口又缩回来，挤在一起发抖；心里想的事浮在上面：捆住的人，连驴也牵走
      const k = ramp(s, 0, 2.4), b = ramp(s, 2.6, 4.4), c = ramp(s, 2.6, 4.6); court(0.25); villa(92, 220, 1.2, 0.5, 0.7); steward(112, 238, now); eleven(X(X(300, 176, k), 214, b), 254, now, { z: X(1, 0.78, b), r: 4.6, up: X(13, 6, b), shake: 1.1 * b }); for (const [x, y] of [[336, 214], [374, 222]]) donkey(x, y, 0.58, 0, 0, -1); memory(286, 90, 116, 74, c, () => { for (let n = 0; n < 3; n++) tied(216 + n * 36, 124, LAMP, 5.6, now, 1); for (let n = 0; n < 2; n++) { seg(227 + n * 36, 112, 241 + n * 36, 112, STRAW, 1, 2.2); } donkey(348, 128, 0.62, 0, 0, 1); seg(299, 112, 326, 106, STRAW, 1, 2.2); for (const x of [204, 316]) { egy(x, 138, 4.6, 1, 8, now); H.spear(x + 6, 142, 34); } });
    },
    atdoor({ s, now }) {
      // 门口近看：他们把一包包银子放到地上，排在管家脚前
      court(0.4); villa(70, 222, 1.7, 0.8); steward(128, 244, now, 18); let q = 0; for (let n = 0; n < 5; n++) { const a = ramp(s, 0.4 + n * 0.8, 1.5 + n * 0.8), x = X(236 + n * 26, 160 + n * 21, a); purse(x, X(238, 264 - (n % 2) * 5, a) - Math.sin(Math.PI * a) * 10, 1, now, 1, cl(a * 4)); if (a > 0.5) q = n; } eleven(210, 240, now, { z: 1.02, r: 5, up: 11 }); talk(204, 226, 0, now, LAMP, 0.9, 40, Math.PI, 0.4);
    },
    peace({ s, now }) {
      // 管家平平稳稳地回答。上面是他说的：一团金光照着打开的粮袋，银子在袋口上；下面十一点光慢慢站直，不抖了
      const a = ramp(s, 0.6, 2), k = ramp(s, 3, 6); court(0.35); villa(50, 214, 1.15, 0.9); memory(258, 96, 150, 92, a, () => { glory(258, 44, 1, now, 32); quad([[246, 56], [270, 56], [330, 134], [186, 134]], `rgba(${GOLD},0.14)`); for (const [x, z] of [[208, 0.9], [258, 1.1], [308, 0.9]]) { sack(x, 134, z, { open: 1 }); const f = ramp(s, 2 + (x - 208) / 60, 3.6 + (x - 208) / 60); purse(X(258, x, f), X(62, 134 - 41 * z, f), 0.72 * z, now, 1, cl(f * 5)); } }); steward(134, 244, now, 17); talk(142, 226, 0, now, EGY, 1, 60, 0, 0.36); eleven(196, 254, now, { z: 1, r: 4.8, up: X(4, 14, k), shake: 0.9 * (1 - k) });
    },
    freed({ s, now }) {
      // 侧屋的门打开，西缅走出来，绳子落在门口；大家往两边让，他走回自己空着的位置
      const o = ramp(s, 0.2, 1.4), k = ramp(s, 1.4, 5.2), h = ramp(s, 4.8, 6.4); court(0.55); villa(340, 180, 0.8, 0.6); box(20, 134, 104, 88, '#4c4450', SAND, 1, 1.5); quad([[16, 134], [12, 124], [132, 124], [128, 134]], '#5a5262', SAND, 1, 1.3); box(56, 164, 36, 58, '#070913', SAND, 1, 1.4); quad([[56, 164], [X(92, 62, o), 164], [X(92, 62, o), 222 + 3 * o], [56, 222]], '#5a4030', WOOD, 1, 1.3); steward(116, 240, now); see(o, () => { shape([[52, 236], [62, 228, 70, 236], [78, 244, 86, 236], [92, 230, 98, 238]]); ink(STRAW, 1, 2.4); for (const e of [-2, 0, 2]) seg(98, 238, 104, 240 + e, STRAW, 1, 1);  });
      const F = along([[74, 222], [104, 262], [170, 262], [213, 238]]), [x, y] = F(k); trail(F, k, LAMP, 20, 1.5); haze(213, 226, 70 * h, 44 * h, 1, LAMP); ten(194, 246, now, { skip: [1], z: 1, r: 4.8 }); benj(362, 252, now, 1.05); H.gone(213, 225, 6, 1 - h); man(x, y, LAMP, 6, now, 13, o);
    },
    feet({ s, now }) {
      // 院子里。青色的仆人从罐子里往石盆里倒水，兄弟们坐在盆边，水面一圈圈；右边驴低头吃草料
      const k = ramp(s, 0.4, 5); court(0.6); villa(60, 180, 0.85, 1); for (let n = 0; n < 3; n++) { const x = 66 + n * 74, y = 246 + (n % 2) * 8, a = ramp(s, 0.3 + n * 0.9, 1.6 + n * 0.9); shape([[x - 28, y - 5], [x - 24, y + 11, x, y + 11], [x + 24, y + 11, x + 28, y - 5]]); g.closePath(); fill('#57505e'); ink(SAND, 1, 1.5); ell(x, y - 5, 28, 7); fill('#141a30'); ink(SAND, 1, 1.4); ell(x, y - 4.5, 25 * a, 5.6 * a); fill('#3a6aa8'); for (let m = 0; m < 2; m++) { const q = (now * 0.4 + m / 2) % 1; ell(x, y - 4.5, 24 * q * a, 5.4 * q * a); ink(LAMP, 0.9 * (1 - q) * a, 1); } if (a > 0.02) { shape([[x + 10, y - 40], [x + 3, y - 30, x + 2, y - 6]]); ink('150,196,250', 0.95 * (1 - ramp(s, 5.6, 6.8)), 2.4); } at(x + 21, y - 46, -1.05 * (a > 0.02 ? 1 - ramp(s, 5.6, 6.8) : 0), () => pot(0, 12, 26)); egy(x + 30, y - 24, 4.4, 1, 10, now); for (const e of [-1, 0, 1]) man(x + e * 22 - 6, y - 14 - (e ? 0 : 4), n * 3 + e + 1 === 3 ? JUDAH : LAMP, 4.6, now, 8); }
      benj(254, 240, now, 1, 9); for (const [x, y] of [[286, 224], [318, 264]]) { straw(x + 50, y + 2, 0.75); straw(x + 60, y + 4, 0.62); at(x, y, 0.1 + 0.03 * Math.sin(now * 2 + x), () => donkey(0, 0, 0.78, 0, 0, 1)); }
    },
    bow11({ s, now }) {
      // 屋里。约瑟坐到帘子后面；礼物摆在台前；十一点光一个个伏下去，每伏下一个，上面就亮起一颗星，一共十一颗
      const k = ramp(s, 0, 1.6); inside(now, 0.8); kiosk(74, 214, 1, now, { shut: 1, a: X(0.2, 0.6, k) }); see(k, () => { for (const [x, y, h] of [[142, 232, 17], [156, 236, 20], [168, 230, 14]]) pot(x, y, h); H.basket(150, 246, 0.9, '#a8552e'); }); const U = (n) => X(13, 1.5, ramp(s, 1.4 + n * 0.42, 2.3 + n * 0.42)); eleven(206, 250, now, { z: 1.04, r: 4.8, up: U });
      for (let n = 0; n < 11; n++) { const a = ramp(s, 2 + n * 0.42, 2.8 + n * 0.42), x = 172 + n * 20, y = 96 - Math.sin((n / 10) * Math.PI) * 24 + (n % 2) * 9; if (a <= 0) continue; haze(x, y, 14, 14, a, LAMP); for (const e of [0, 1]) seg(x - (e ? 0 : 6 * a), y - (e ? 6 * a : 0), x + (e ? 0 : 6 * a), y + (e ? 6 * a : 0), '236,244,255', a, 1.3); ell(x, y, 2.2, 2.2); fill(`rgba(246,250,255,${a})`); }
    },
    father({ s, now }) {
      // 帘子后面问起父亲，声音是软的圆弧；说到的老人浮上来：旱地上一顶帐篷，雅各还亮着，朝这边望；兄弟们又一次低下去
      const a = ramp(s, 1.2, 3), b = ramp(s, 4.4, 6.4); inside(now, 0.45); dark(0.25); kiosk(84, 220, 1.14, now, { shut: 1, a: 0.6 + 0.25 * a }); for (let n = 0; n < 3; n++) { const q = (now * 0.28 + n / 3) % 1, r = 26 + q * 90; g.beginPath(); for (let m = -7; m <= 7; m++) { const t = 0.1 + m * 0.06, w = r; g.lineTo(100 + Math.cos(t) * w, 158 + Math.sin(t) * w); } ink(GOLD, 0.95 * Math.sin(Math.PI * q) * (1 - 0.6 * b), 1.8); } memory(280, 104, 130, 88, a, () => { oak(222, 140, 0.44, now); seg(196, 140, 366, 140, SAND, 0.8, 1.2); longTent(296, 140, 1.3, 0.85); jacob(X(300, 264, a), 148, now, 1.2); }); eleven(200, 254, now, { z: 1.04, r: 4.8, up: X(13, 2.5, b) });
    },
    grace({ s, now }) {
      // 近看两点光：帘子后面的约瑟，帘子前面的便雅悯。金光从帘子缝里伸出来，一层层拢到那点淡绿上；哥哥们都在暗处
      const k = ramp(s, 0.6, 5.6); inside(now, 0.3); dark(0.35); glow(110, 150, 150, 0.5 * k, GOLD); box(46, 178, 70, 40, '#6a5028', GOLD, 1, 1.4); box(42, 116, 22, 102, '#5a4426', GOLD, 1, 1.4); lord(X(84, 126, k), 156, now, X(1.5, 2, k), X(0.75, 1, k)); curtain(150, 216, 30, 226, X(1, 0.72, k), now, 1); const F = along([[146, 158], [196, 176], [262, 206]]); trail(F, k, GOLD, 15, 2.2); haze(272, 212, 66 * k, 46 * k, 1.2, GOLD); benj(272, 232, now, 1.9, 18); ten(296, 204, now, { z: 0.72, r: 3.2, up: 6, a: 0.45 });
    },
    inner({ s, now }) {
      // 切开来看的两间屋：右边兄弟们站着等；约瑟穿过门洞进了左边的里屋，门帘落下，他一个人，光全亮了，泪掉下来
      const k = ramp(s, 0.2, 2.8), t = ramp(s, 3.2, 7); H.manor(now, { floor: 208, warm: 0.4 }); g.fillStyle = 'rgba(6,8,20,0.35)'; g.fillRect(212, 20, R, 188); box(196, 20, 16, 190, '#4a3a40', SAND, 1, 1.4); box(192, 116, 24, 94, '#0a0d1a', SAND, 1, 1.3); curtain(193, 215, 118, 208, ramp(s, 2.6, 3.6), now, 1); const x = X(300, 104, k), y = X(196, 170, k); trail((u) => [X(300, 116, u), 224], k, GOLD, 18, 1.7); glow(104, 164, 130, 0.55 * ramp(s, 2, 4), GOLD); lord(x, y, now, 1.7, X(0.65, 1, k)); box(24, 178, 40, 8, '#5a4030', WOOD, 1, 1.2); seg(30, 186, 30, 210, WOOD, 1, 3); seg(58, 186, 58, 210, WOOD, 1, 3); eleven(232, 250, now, { z: 0.9, r: 4.4, a: 0.9 });
      if (t > 0) { ell(106, 236, 24 * t, 4.6 * t); fill(`rgba(120,170,230,${0.6 * t})`); ink('220,236,255', t, 1.1); for (let n = 0; n < 5; n++) { const q = (now * 0.55 + n / 5) % 1, dx = (n % 2 ? 1 : -1) * (5 + (n % 3) * 2), yy = y + 14 + q * q * 48; shape([[x + dx, yy - 6], [x + dx - 4, yy, x + dx, yy + 2.4], [x + dx + 4, yy, x + dx, yy - 6]]); g.closePath(); fill(`rgba(190,220,255,${t})`); } }
    },
    face({ s, now }) {
      // 石盆里有水。他俯下去，水花溅起来，水面静了；然后走到门帘那边，光收小；青色的仆人端着饼和罐子鱼贯出去
      const d = ramp(s, 0.2, 1.4) * (1 - ramp(s, 2.6, 3.6)), b = ramp(s, 3.8, 6.6); H.manor(now, { floor: 208, warm: 0.6 }); H.leaf(341, 209, 1, 1, 0.9); shape([[66, 196], [72, 222, 104, 222], [136, 222, 142, 196]]); g.closePath(); fill('#57505e'); ink(SAND, 1, 1.6); box(66, 222, 76, 6, '#6a4a30', WOOD, 1, 1.3); for (const q of [74, 134]) seg(q, 228, q, 246, WOOD, 1, 3.4); ell(104, 196, 38, 8.6); fill('#3a6aa8'); ink(SAND, 1, 1.5); for (let m = 0; m < 3; m++) { const q = (now * 0.4 + m / 3) % 1; ell(104, 196, 36 * q, 7.6 * q); ink(LAMP, 0.9 * (1 - q), 1.1); } if (d > 0.5) for (let n = 0; n < 10; n++) { const q = (now * 0.9 + n / 10) % 1, e = (n - 4.5) * 9; ell(104 + e * q, 192 - Math.sin(Math.PI * q) * (26 - Math.abs(e) * 0.2), 2, 2.6); fill(`rgba(200,224,255,${1 - q * 0.4})`); }
      const x = X(104, 292, b), y = X(152, 190, d) + b * 24; trail((u) => [X(120, 284, u), 246], b, GOLD, 14, 1.6); lord(x, y, now, X(1.7, 1.3, b), X(1, 0.7, b)); for (let n = 0; n < 3; n++) { const c = ramp(s, 4 + n * 0.5, 6.4 + n * 0.5), q = X(-20 - n * 36, 262 - n * 44, c); egy(q, 264, 4.6, 1, 13, now); box(q - 14, 236, 28, 3.4, '#6a4a30', WOOD, 1, 1); if (n % 2) pot(q, 236, 15); else loaves(q - 4, 236, 0.7); } curtain(320, 362, 108, 210, X(0.2, 0.9, b), now, 0.9);
    },
    three({ s, now }) {
      // 三处分开的席：左边帘子后约瑟一个人一桌，中间十一个兄弟一张长桌，右边埃及人一桌；中间各隔着一道空地
      const A = (n) => ramp(s, 0.3 + n * 1.7, 1.8 + n * 1.7); inside(now, 0.9); zoom(200, 190, 0.94, () => { see(A(0), () => { glow(52, 180, 80, 0.4, GOLD); lord(40, 192, now, 1.1, 0.65); table(56, 236, 56, 1, { silver: 1, now }); curtain(6, 104, 96, 240, 1, now, 0.95); seg(2, 96, 108, 96, WOOD, 1, 3); }); see(A(1), () => { H.TEN0.forEach((_, n) => man(144 + n * 13.4, 214 - (n % 2) * 5, n === 3 ? JUDAH : LAMP, 4.2, now, 10)); benj(278, 214, now, 0.95, 10); tables(150, 268, 246, 4); }); see(A(2), () => { for (let n = 0; n < 4; n++) egy(326 + n * 19, 214 - (n % 2) * 5, 4.4, 1, 10, now); tables(332, 380, 246, 2); }); for (const x of [120, 300]) see(A(2), () => { for (let n = 0; n < 6; n++) seg(x + (n % 2) * 2, 204 + n * 11, x + (n % 2) * 2, 209 + n * 11, SAND, 0.55, 1.2); }); });
    },
    order({ s, now }) {
      // 座位照年纪排：最大的一点光在左，一个比一个小，最右边是便雅悯。管家一个个指着席子让他们坐下；坐定了，彼此转过来看
      const b = ramp(s, 5, 6.4); inside(now, 0.7); kiosk(56, 196, 0.72, now, { shut: 1, a: 0.65 }); const N = 11, x = (n) => 36 + n * 33, y = (n) => 248 - (n % 2) * 4; for (let n = 0; n < N; n++) { const a = ramp(s, 0.2 + n * 0.4, 1.3 + n * 0.4), r = 7.4 - n * 0.36, X0 = 210 + ((n * 7) % 11 - 5) * 17, Y0 = 212 + (n % 3) * 5; mat(x(n), y(n) + 6, 28); (n === 10 ? man(X(X0, x(n), a), X(Y0, y(n) + 4, a), BENJ, 4.4, now, X(12, 8, a)) : man(X(X0, x(n), a), X(Y0, y(n) + 4, a), n === 3 ? JUDAH : LAMP, X(4.4, r, a), now, X(12, 8, a))); if (n < N - 1) talk(x(n) + (n % 2 ? 6 : 24), y(n) - 12, 0, now + n * 0.4, LAMP, b * 0.9, 9, n % 2 ? 0 : Math.PI, 0.5); } const t = cl((s - 0.2) / 4.4); steward(X(36, 366, t), 222, now, 14);
    },
    five({ s, now }) {
      // 从约瑟的桌上，饼一份份送过来：别人面前各一份；便雅悯面前先一份，再一份，堆到五份
      inside(now, 0.4); dark(0.3); see(1, () => { glow(40, 140, 70, 0.45, GOLD); lord(34, 142, now, 1.1, 0.7); table(52, 190, 60, 1, { silver: 1, now }); curtain(4, 100, 60, 194, 1, now, 0.9); }); const one = (x, y, k, a) => see(a, () => { ell(x, y + 1, 17 * k, 4.4 * k); fill('#6a4638'); ink(SAND, 1, 1.1); loaves(x - 4 * k, y, 0.78 * k); }), fly = (x, y, t, k) => { const u = ramp(t, 0, 1); if (u <= 0) return; one(X(90, x, u), X(168, y, u) - Math.sin(Math.PI * u) * 16, k, cl(u * 4)); };
      for (let n = 0; n < 10; n++) { const x = 120 + (n % 5) * 30 + (n > 4 ? 6 : 0), y = n > 4 ? 252 : 210; man(x - 2, y - 10 - (n % 2) * 3, n === 3 ? JUDAH : LAMP, 4.6, now, 7); fly(x + 3, y + 6, (s - 0.1 - n * 0.2) / 1, 0.6); } haze(326, 224, 80, 62, ramp(s, 3, 6), GOLD); benj(326, 194, now, 1.8, 10); for (const [n, [x, y]] of [[292, 262], [328, 268], [364, 262], [310, 240], [346, 240]].entries()) fly(x, y - 2, (s - 2 - n * 0.85) / 1.2, 1.08);
    },
    merry({ s, now }) {
      // 灯都亮着，酒罐传来传去，十一点光轻轻地晃，靠到一起；帘子后面那点金光也亮，帘子一直没有拉开
      const k = ramp(s, 0.3, 4); inside(now, 1); for (const x of [146, 246, 346]) { quad([[x - 10, 196], [x - 6, 176], [x + 6, 176], [x + 10, 196]], '#57505e', SAND, 1, 1.2); const a = ramp(s, (x - 146) / 60, 1 + (x - 146) / 60); H.lamp(x - 4, 172, 1, now, a); glow(x, 160, 90 * a + 1, 0.45 * a); } glow(62, 170, 100, 0.4 + 0.3 * k, GOLD); lord(50, 178, now, 1.3, 0.75); table(66, 226, 64, 1, { silver: 1, now, wine: 1 }); curtain(8, 120, 70, 232, 1, now, 0.95); seg(4, 70, 124, 70, WOOD, 1, 3);
      const sw = (n) => Math.sin(now * 2 + n * 0.7) * 5 * k; H.TEN0.forEach((_, n) => man(158 + n * 19 + sw(n), 222 - (n % 2) * 8, n === 3 ? JUDAH : LAMP, 5, now, 11 + Math.abs(Math.sin(now * 2.4 + n)) * 4 * k)); benj(352 + sw(10), 222, now, 1.15, 12); tables(172, 340, 256, 5); for (let n = 0; n < 5; n++) { const x = 168 + n * 38 + sw(n * 2), y = 196 - Math.abs(Math.sin(now * 1.6 + n)) * 5 * k; shape([[x - 8, y], [x - 8, y + 8, x, y + 9], [x + 8, y + 8, x + 8, y]]); g.closePath(); fill('#7a4a38'); ink(SAND, 1, 1.1); ell(x, y, 8, 2.2); fill('#2c1a16'); ink(SAND, 1, 1); } const q = X(150, 340, 0.5 + 0.5 * Math.sin(now * 0.5)); at(q, 230, 0.7, () => pot(0, 8, 22));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
