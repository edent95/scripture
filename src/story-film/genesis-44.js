// 《创世记》第 44 章故事版的画面：银杯放进便雅悯的粮袋、追上去搜、十一个人一起回城、犹大走上前替便雅悯求情，愿意自己留下作奴仆。
// 光的说法与共用的零件见 genesis-42.js、genesis-43.js：约瑟 金加金链，隔着帘子；犹大 橙；便雅悯 淡绿（他的粮袋扎淡绿的绳）；雅各 大橙金；众兄弟 蓝白；埃及人 青，管家大一点。
// 犹大求情的十刻：前景一直是帘子、犹大和伏着的兄弟们，或整幅画他说到的家里；最后两刻是换人，和他说完停住。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { SAND, STRAW, WOOD } from './exodus-1.js';
import { RND } from './genesis-9.js';
import { BENJ, EGY, JACOB, JUDAH, SILVER, TEN } from './genesis-42.js';
import { house43 } from './genesis-43.js';

export const BEATS = [
  { at: '饭后，约瑟吩咐管家说', set: 'pack', dur: 7.5 },
  { at: '把我的杯，就是那只银杯', set: 'hide', dur: 8 },
  { at: '早晨天一亮', set: 'leave', dur: 7.5 },
  { at: '去追那些人', set: 'chase', dur: 7.5 },
  { at: '你们为什么以恶报善', set: 'accuse', dur: 7.5 },
  { at: '我们怎么会从你主人家里偷', set: 'deny', dur: 7.5 },
  { at: '在谁那里搜出来，谁就该死', set: 'vow', dur: 7.5 },
  { at: '从最大的开始', set: 'search', dur: 9 },
  { at: '在便雅悯的袋子里搜出来了', set: 'found', dur: 7.5 },
  { at: '他们就撕裂自己的衣服', set: 'torn', dur: 8 },
  { at: '你们做的这是什么事', set: 'fall', dur: 7 },
  { at: '上帝已经查出了', set: 'guilt', dur: 7.5 },
  { at: '我绝不会这样做', set: 'only', dur: 7.5 },
  { at: '犹大走到他跟前', set: 'step', dur: 7.5 },
  { at: '我们有一位年老的父亲', set: 'father', dur: 7.5 },
  { at: '这孩子不能离开他父亲', set: 'apart', dur: 8 },
  { at: '我们见不到那个人的面', set: 'noway', dur: 7.5 },
  { at: '我的妻子给我生了两个儿子', set: 'two', dur: 8.5 },
  { at: '你们要是把这一个也', set: 'down', dur: 8 },
  { at: '连在一起的', set: 'bound', dur: 8 },
  { at: '他在父亲面前为这孩子作了保', set: 'pledged', dur: 7.5 },
  { at: '代替这孩子给我主作奴仆', set: 'swap', dur: 9 },
  { at: '我怎么能上去见我父亲呢', set: 'how', dur: 8.5 },
].map((b) => ({ ...b, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, seg, sky } = K, H = house43(K);
  const { along, benj, box, canaan, court, cup, curtain, day, donkey, earth, egy, eleven, far, glory, gleam, glow, gone, haze, inside, jacob, kiosk, lamp, longTent, lord, man, memory, oak, palm, prints, purse, pylon, quad, rock, sack, see, shape, shrub, spear, steward, sun, table, talk, ten, trail, villa, zoom } = H;
  const X = lerp, dark = (a) => { g.fillStyle = `rgba(6,8,20,${a})`; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  /** 一条平坦的路 */
  const road = (y, w = 20) => { for (const d of [-w, w]) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, y + d + Math.sin(x * 0.017 + d) * 2.4); ink(SAND, 0.55, 1.1); } };
  /** 一幅长布平摊在地上，两头有穗子（不画领口袖子）。有渍的是约瑟那件，织彩条；rip 从中间撕开多远；stain 上面的暗渍 */
  const robe = (x, y, k, rip = 0, stain = 0, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(k * 1.15, k * 0.5); for (const e of [-1, 1]) at(e * rip * 8, e * rip * 9, rip * (e < 0 ? -0.1 : 0.16), () => { const J = [[0, -30], [3, -22], [-3, -13], [3, -4], [-3, 6], [3, 15], [0, 24]], B = () => { path([[0, -30], [e * 20, -33], [e * 40, -28], [e * 44, -8], [e * 40, 10], [e * 43, 27], [e * 20, 23], ...[...J].reverse()]); g.closePath(); }; B(); fill(stain ? '#d6c7a4' : '#8c7a62'); g.save(); B(); g.clip(); if (stain) for (let n = 0; n < 5; n++) seg(e * (6 + n * 9), -40, e * (7 + n * 9), 32, ['168,67,47', '47,127,140', '217,154,60'][n % 3], 0.95, n % 2 ? 3 : 5); else for (const v of [32, 37]) seg(e * v, -36, e * v, 32, '226,200,160', 0.8, 1.6); for (const [u, v] of [[-18, 26], [2, 34], [14, 20]]) { shape([[e * 4, v - 6], [e * 18, v - 12, e * u, v]]); ink('60,44,40', 0.5, 1.4); } if (stain) for (const [u, v, r] of [[8, -6, 9], [3, 8, 8], [16, 12, 6]]) { ell(e * u, v, r, r * 0.8); fill(`rgba(92,18,24,${0.85 * stain})`); } g.restore(); B(); ink('255,240,206', 1, 1.3); for (let n = 0; n < 9; n++) seg(e * 42, -26 + n * 6, e * (48 + (n % 2) * 2), -26 + n * 6.2, '255,240,206', 1, 1); }); }));
  /** 便雅悯的袋子：袋身扎一道淡绿的绳 */
  const bsack = (x, y, k, o) => { sack(x, y, k, o); seg(x - 16 * k, y - 27 * k, x + 15 * k, y - 26 * k, BENJ, o?.a ?? 1, 2.4); };
  /** 右边墙上的门，开几成；门外是回家的路和远远一顶帐篷 */
  const door = (b) => { box(326, 104, 74, 90, '#4a4454', SAND, 1, 1.4); quad([[323, 104], [319, 94], [407, 94], [403, 104]], '#5c566c', SAND, 1, 1.3); box(334, 112, 58, 82, '#0a1226', GOLD, 1, 1.5); quad([[334, 112], [X(363, 338, b), 112], [X(363, 338, b), 194], [334, 194]], '#5a4030', WOOD, 1, 1.2); quad([[392, 112], [X(363, 388, b), 112], [X(363, 388, b), 194], [392, 194]], '#5a4030', WOOD, 1, 1.2); see(b, () => { g.save(); g.beginPath(); g.rect(338, 113, 50, 80); g.clip(); g.fillStyle = '#a8784c'; g.fillRect(338, 113, 50, 44); g.fillStyle = '#5a463a'; g.fillRect(338, 157, 50, 40); quad([[350, 194], [360, 158], [364, 158], [382, 194]], '#c49a6a'); longTent(362, 158, 0.34, 1); g.restore(); }); };
  /** 求情的场面：左边帘子后的约瑟，犹大在台前，后面伏着的兄弟们 */
  const plea = (now, { a = 0.6, jx = 156, up = 15, who = 1, hold = 0 } = {}) => { inside(now, 0.45); dark(0.2); kiosk(70, 216, 1.02, now, { shut: 1, a }); if (who) { ten(218, 256, now, { skip: [3], z: 0.94, r: 4, up: 2.5, a: 0.8 }); benj(376, 252, now, 0.9, 3); } man(jx, 248, JUDAH, 7, now, up); };

  return {
    pack({ s, now }) {
      // 夜里，约瑟家的院子：粮袋一只只鼓起来，满得袋口冒尖；银包一个个放回袋口；驴在后面等着
      sky(1); moon(344, 40, 0.9); hills(140, L, R, 0.5); earth(154, '#2c2735', SAND, 0.6); for (const x of [-190, -110, 560]) palm(x, 164, 54, 0.9); villa(70, 184, 0.92, 1); for (const [x, y] of [[254, 196], [312, 200], [368, 194]]) donkey(x, y, 0.66, 0, 0, -1); for (let n = 0; n < 5; n++) { const x = 60 + n * 70, k = ramp(s, 0.1 + n * 0.7, 1.6 + n * 0.7), b = ramp(s, 1.8 + n * 0.8, 2.9 + n * 0.8), z = X(1.05, 1.55, k); sack(x, 260, z, { open: 1, full: X(0.5, 1, k) }); purse(x, X(150, 260 - 41 * z, b), 1, now, 1, cl(b * 3)); if (k > 0.02 && k < 0.98) for (let m = 0; m < 12; m++) { const q = (now * 1.7 + m / 12) % 1; ell(x + (RND[m] - 0.5) * 8, X(176, 218, q), 1.4, 2); fill(`rgb(${GOLD})`); } } steward(X(34, 346, cl(s / 6.6)), 214, now, 13);
    },
    hide({ s, now }) {
      // 近看那只银杯：从约瑟的桌上拿起来，移过去，放进扎着淡绿绳子的袋口里，陷进谷子，只露出上半截
      const a = ramp(s, 0.8, 4.2), b = ramp(s, 4.2, 6.6); inside(now, 0.35); dark(0.25); glow(56, 130, 110, 0.5, GOLD); lord(44, 142, now, 1.5, 0.75); for (const q of [34, 106]) seg(q, 196, q, 212, WOOD, 1, 3); box(28, 192, 84, 5, '#6a4a30', WOOD, 1, 1.3); curtain(-6, 122, 40, 216, X(1, 0.7, a), now, 0.8); const cx = X(98, 280, a), cy = X(192, 118, Math.sin((Math.min(a, 1) * Math.PI) / 2)) + b * 52; bsack(280, 268, 2.7, { open: 1 }); glow(cx, cy - 24, 64, 0.35, SILVER); if (b > 0) { g.save(); g.beginPath(); g.rect(L, -300, R - L, 462); g.clip(); } cup(cx, cy, 1.5, now, 1, 0.12 * Math.sin(Math.PI * a)); if (b > 0) g.restore(); if (b > 0.5) for (let n = 0; n < 13; n++) { ell(258 + n * 3.7, 163 + (n % 3) * 1.8, 2.6, 1.7, n); fill('#ffe29e'); ink('150,104,44', 0.9, 0.6); } steward(X(136, 336, a), 246, now, 20); purse(322, 262, 1.2, now);
    },
    leave({ s, now }) {
      // 天边亮起来，太阳从东边（右边）升起；十一点光和驮满的驴出了城门，往右走
      const c = ramp(s, 0, 7.3), m = c < 0.98 ? now * 5 : 0; sky(X(0.9, 0.35, c)); dawn(X(0.35, 1, c)); sun(348, X(168, 92, c), 15, now, c); hills(148, L, R, 0.8); earth(152, '#4a3a38', SAND, 0.75); palm(4, 162, 48, 1); palm(-90, 166, 56, 1); pylon(62, 192, 0.68, 1.9); road(246, 24); const x = X(14, 212, c); for (const [d, y] of [[20, 222], [86, 218], [150, 222]]) donkey(x + d, y, 0.7, m + d, 1, 1); eleven(x, 252, now, { z: 1, r: 4.6, walk: m ? 1 : 0 });
    },
    chase({ s, now }) {
      // 约瑟在门廊下一伸手；管家的青光沿着路跑出去，脚印一串；前面远处还看得见十一点小光
      const k = ramp(s, 1.2, 7), c = cl(s / 7.4); day(0.8); sun(362, 64, 13, now); hills(146, L, R, 0.8); earth(150, '#4d3d39', SAND, 0.75); villa(58, 200, 1.05, 1); glow(58, 186, 70, 0.7, GOLD); lord(58, 180, now, 1.25, 1); talk(68, 176, 0, now, GOLD, 1 - ramp(s, 1.6, 3), 50, 0.25, 0.4); const F = ((u) => [X(74, 352, u), 212 - 36 * u + 40 * Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - u * 0.4)]); for (const e of [-1, 1]) { g.beginPath(); for (let u = 0; u <= 1; u += 0.04) { const [x, y] = F(u); g.lineTo(x, y + e * X(15, 4, u)); } ink(SAND, 0.6, 1.1); } for (let n = 0; n < 11; n++) light(X(296, 338, c) + n * 5.5, X(186, 170, c) - n * 0.9 + (n % 2) * 4, 2.5, n === 0 ? BENJ : n === 7 ? JUDAH : LAMP, 1); const [x, y] = F(k * 0.62); prints(F, k * 0.62, EGY, 1.4, 0.03); steward(x, y, now, 16 + Math.abs(Math.sin(now * 8)) * 4);
    },
    accuse({ s, now }) {
      // 管家赶上来拦在路上；说的是那只杯：杯里有酒，一圈圈水纹，灯光照在酒面上（拿它占卜）；十一点光停住，愣在那里
      const k = ramp(s, 0, 1.6), a = ramp(s, 1.6, 3), o = ramp(s, 3.6, 6); day(0.6); hills(150, L, R, 0.7); earth(154, '#4a3b38', SAND, 0.7); road(250, 24); for (const x of [30, 380]) shrub(x, 190, 1.4); for (const [x, y] of [[286, 222], [350, 220]]) donkey(x, y, 0.62, 0, 1, 1); ten(208, 254, now, { z: 0.98, r: 4.6, up: X(13, 8, a) }); benj(372, 256, now, 1); steward(X(20, 150, k), 252, now, 17); talk(160, 232, 0, now, EGY, k, 40, 0, 0.4); memory(150, 96, 150, 92, a, () => { lamp(66, 128, 0.9, now, o); cup(150, 146, 2.3, now, 1, 0, 1); for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(150, 77, 31 * q, 7.4 * q); ink('255,206,190', 0.95 * (1 - q) * o, 1.2); } for (let n = 0; n < 4; n++) { ell(140 + n * 7, 76 + (n % 2) * 3, 2.6, 1.2); fill(`rgba(${GOLD},${o})`); } });
    },
    deny({ s, now }) {
      // 他们回答：上面是从迦南来的长路，一包银子从右边的帐篷一路送回左边的埃及；真要偷，何必送回来
      const a = ramp(s, 0.4, 1.6), k = ramp(s, 1.8, 6.6); day(0.45); hills(156, L, R, 0.5); earth(160, '#463936', SAND, 0.7); road(250, 24); steward(76, 252, now, 17); eleven(150, 254, now, { z: 1.12, r: 5 }); talk(140, 236, 0, now, LAMP, 1, 34, Math.PI, 0.4); memory(200, 92, 230, 84, a, () => { pylon(52, 130, 0.42, 1.8); longTent(340, 122, 1, 0.9); oak(384, 122, 0.4, now); const F = along([[322, 122], [262, 96], [190, 116], [120, 104], [62, 132]]), [x, y] = F(k); trail(F, 1, SAND, 34, 1); trail(F, k, SILVER, 34, 1.9); purse(x, y + 4, 1.5, now); for (const d of [0.05, 0.09]) { const [u, v] = F(Math.max(0, k - d)); light(u, v, 3.4, LAMP, 1); } });
    },
    vow({ s, now }) {
      // 他们说：搜出来，大家全都作奴仆。一条绳子把十一个人都圈在里面；管家说只要那一个，绳子收小，只圈住一个空位
      const a = ramp(s, 0.2, 2.4), k = ramp(s, 3.4, 6.6); day(0.35); hills(150, L, R, 0.6); earth(154, '#433634', SAND, 0.7); steward(66, 236, now, 18); talk(76, 216, 0, now, EGY, ramp(s, 3, 4), 40, 0, 0.4); TEN.forEach(([dx, dy], n) => man(X(146 + dx * 1.3, 210 + dx * 1.12, k), 238 + dy * 1.5 - 8, n === 3 ? JUDAH : LAMP, 5, now, 13)); benj(X(362, 392, k), 246, now, 1.1, 12); const rx = X(126, 30, k), cx = X(250, 142, k); for (const d of [0, 3]) { ell(cx, 240 + d, rx, X(31, 9, k), 0, -0.4, -0.4 + TAU * a); ink(d ? '150,110,60' : STRAW, 1, 2.6); } for (let n = 0; n < 44; n++) { const q = -0.4 + (n / 44) * TAU; if (n / 44 > a) break; const u = cx + Math.cos(q) * rx, v = 241 + Math.sin(q) * X(31, 9, k); seg(u - 1.6, v - 2.4, u + 1.6, v + 2.6, '110,76,44', 1, 1); } see(a, () => { const u = cx + rx * 0.92, v = 240 - X(12, 3.5, k); shape([[u, v], [u + 8, v + 10, u + 5, v + 18], [u + 2, v + 24, u + 8, v + 30]]); ink(STRAW, 1, 2.6); for (const e of [-3, 0, 3]) seg(u + 8, v + 30, u + 8 + e, v + 36, STRAW, 1, 1); ell(u, v, 4, 3.4); fill('#c99a4a'); ink('110,76,44', 1, 1); });
    },
    search({ s, now }) {
      // 十一只袋子从大到小排开。管家从左走到右，一只一只打开看：只有银包。走到最后一只，还没有打开
      const u = cl((s - 0.4) / 7.8); day(0.5); hills(142, L, R, 0.6); earth(146, '#4a3b38', SAND, 0.7); for (const [x, y] of [[40, 180], [200, 176], [350, 180]]) donkey(x, y, 0.5, 0, 0, 1); const xs = (n) => 24 + n * 35.4 - n * n * 0.1; for (let n = 0; n < 11; n++) { const q = 1.12 - n * 0.032, x = xs(n), o = n < 10 ? cl((u * 10.4 - n) * 2) : 0, y = 250 + (n % 2) * 8; (n === 10 ? benj(x, 204, now, 1, 9) : man(x, 206 - (n % 2) * 4, n === 3 ? JUDAH : LAMP, 5.4 - n * 0.14, now, 10)); (n === 10 ? bsack : sack)(x, y, q * 0.86, { open: o }); if (o > 0.5) purse(x, y - 32 * q, 0.62, now, 1, (o - 0.5) * 2); } steward(X(xs(0), xs(10) - 10, u), 278 - 8, now, 8); trail((t) => [X(xs(0), X(xs(0), xs(10) - 10, u), t), 272], 1, EGY, 24, 1.3);
    },
    found({ s, now }) {
      // 最后一只袋子打开，银杯在谷子上亮出来，冷光照到每个人；便雅悯那点淡绿缩小，哥哥们一起往后退
      const o = ramp(s, 0.2, 1.5), k = ramp(s, 1.5, 3), b = ramp(s, 2.8, 5.8); day(0.25); hills(150, L, R, 0.6); earth(156, '#382f35', SAND, 0.6); dark(0.2 * b); haze(200, 150, 190 * k, 120 * k, 0.9, SILVER); bsack(200, 266, 2.6, { open: Math.max(0.02, o) }); if (k > 0) { g.save(); g.beginPath(); g.rect(L, -300, R - L, 465); g.clip(); cup(200, X(216, 174, k), 1.6, now, 1, 0.16); g.restore(); if (k > 0.6) for (let n = 0; n < 13; n++) { ell(178 + n * 3.6, 166 + (n % 3) * 1.7, 2.6, 1.7, n); fill('#ffe29e'); ink('150,104,44', 0.9, 0.6); } gleam(212, 134, 15 * k, now, k); } steward(112, 252, now, 20); benj(X(286, 292, b), 256, now, X(1.8, 1.15, b), X(18, 6, b)); TEN.forEach(([dx, dy], n) => { const e = n < 5 ? -1 : 1; man(200 + e * (X(104, 142, b) + (n % 5) * 15), 212 + dy, n === 3 ? JUDAH : LAMP, 4.6, now, X(14, 9, b)); });
    },
    torn({ s, now }) {
      // 几件外衣从中间撕开，落在路上；驴又驮上袋子，十一点光掉头往左，回城门去，一个也没有少
      const r = ramp(s, 1.4, 3.4), c = ramp(s, 3, 7.8), m = c > 0.02 && c < 0.98 ? now * 5 : 0; day(0.5); hills(142, L, R, 0.6); earth(146, '#483a38', SAND, 0.7); pylon(26, 178, 0.5, 1.9); road(216, 16); const x = X(228, 62, c); for (const d of [16, 82, 146]) donkey(x + d, 196, 0.58, m + d, 1, -1); eleven(x, 220, now, { z: 0.96, r: 4.4, walk: m ? 1 : 0 }); for (const [u, v, z, w] of [[96, 254, 0.86, 0], [204, 250, 1, 0.3], [314, 256, 0.9, 0.6]]) robe(u, v, z, cl(r * 1.4 - w * 0.4), 0);
    },
    fall({ s, now }) {
      // 又到了帘子前面。十一点光一起伏倒在地上；帘子后面传出粗重的弧，一道道压下来
      const k = ramp(s, 0, 1.4), d = ramp(s, 1.4, 2.6); inside(now, 0.6); zoom(196, 190, 1.08, () => { kiosk(84, 218, 1.14, now, { shut: 1, a: 0.6 }); for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1, r = 34 + q * 120; g.beginPath(); for (let m = -7; m <= 7; m++) { const t = 0.42 + m * 0.05, w = r; g.lineTo(90 + Math.cos(t) * w, 154 + Math.sin(t) * w); } ink('240,150,80', Math.sin(Math.PI * q) * ramp(s, 2.6, 3.6), 3.4); } eleven(X(300, 196, k), 252, now, { z: 1.02, r: 5, up: X(14, 1.5, d) }); });
    },
    guilt({ s, now }) {
      // 犹大直起一点来说话。上面一团没有样子的金光，光柱落下来，把伏着的十一个人全都照在里面，影子都露出来
      const k = ramp(s, 0.8, 4); inside(now, 0.35); dark(0.35); kiosk(56, 212, 0.94, now, { shut: 1, a: 0.6 }); glory(246, 48, k, now, 36); { const q = g.createLinearGradient(0, 56, 0, 282); q.addColorStop(0, 'rgba(255,226,158,0.09)'); q.addColorStop(0.75, 'rgba(255,226,158,0.05)'); q.addColorStop(1, 'rgba(255,226,158,0)'); g.fillStyle = q; for (let n = 0; n < 6; n++) { const w = (0.35 + n * 0.17) * k; path([[240 - n * 2, 58], [254 + n * 2, 58], [268 + 118 * w, 282], [268 - 142 * w, 282]]); g.closePath(); g.fill(); } } haze(292, 262, 150 * k, 26 * k, 1.1, GOLD); TEN.forEach((_, n) => { if (n !== 3) man(172 + n * 19.6, 256 + (n % 2) * 6, LAMP, 4.8, now, 3); }); benj(172 + 10 * 19.6, 256, now, 1.05, 3); man(X(230, 150, ramp(s, 0, 1.6)), 250, JUDAH, 6.6, now, X(3, 11, ramp(s, 0.6, 2))); talk(140, 232, 0, now, JUDAH, 1, 24, Math.PI, 0.45);
    },
    only({ s, now }) {
      // 两个埃及人走来，单把便雅悯那一点淡绿带到台边；右边的门开了，回家的路亮着，十点光却没有一个往那边走
      const k = ramp(s, 0.6, 3.6), b = ramp(s, 3.4, 5.6); inside(now, 0.6); door(b); see(b, () => { haze(362, 210, 60, 40, 0.8); trail(along([[362, 200], [340, 224], [320, 240]]), 1, GOLD, 8, 1.7); }); kiosk(66, 214, 1.02, now, { shut: 1, a: 0.6 }); const x = X(352, 156, k); for (const e of [-1, 1]) { egy(x + e * 19, 254, 4.8, 1, 13, now); spear(x + e * 24, 258, 40); } benj(x, 252, now, 1.3, 11); trail((u) => [X(352, x + 14, u), 266], k, BENJ, 14, 1.4); ten(X(200, 218, k), 246, now, { z: 0.84, r: 4.6, up: X(3, 9, b) }); 
    },
    step({ s, now }) {
      // 犹大一个人站起来，走到帘子跟前，近得只隔着那一层布；兄弟们还伏在后面
      const k = ramp(s, 0.6, 5.4); inside(now, 0.4); dark(0.3); zoom(150, 196, 1.34, () => { kiosk(72, 222, 1.2, now, { shut: 1, a: 0.65 }); trail((u) => [X(272, X(272, 158, k), u), 262], k, JUDAH, 14, 1.6); haze(X(272, 158, k), 236, 44, 34, 0.9, JUDAH); man(X(272, 158, k), 254, JUDAH, 7.4, now, 17 + Math.abs(Math.sin(now * 4)) * (k > 0.02 && k < 0.98 ? 2 : 0)); for (let n = 0; n < 6; n++) man(222 + n * 17, 246 + (n % 2) * 8, LAMP, 3.8, now, 2.5, 0.75); talk(146, 232, 0, now, JUDAH, ramp(s, 5, 6.4), 26, Math.PI + 0.3, 0.45); });
    },
    father({ s, now }) {
      // 他说起家里：帐篷口一位老人，身边一点小小的淡绿；旁边哥哥的位置只剩一圈。老人把小的拢到自己身边
      const a = ramp(s, 0.3, 1.6), k = ramp(s, 3.6, 6.6), d = ramp(s, 1.8, 3.6); plea(now); memory(258, 104, 150, 106, a, () => { oak(170, 146, 0.6, now); seg(150, 146, 384, 146, SAND, 0.8, 1.2); longTent(274, 146, 1.8, 0.95); haze(X(364, 272, k), 142, 40, 28, 1, BENJ); jacob(252, 160, now, 1.35); benj(X(368, 280, k), 160, now, 1.35, 12); light(210, 148, 6, GOLD, 1 - d); see(d, () => gone(210, 150, 7, 1)); }); talk(150, 232, 0, now, JUDAH, 0.9, 24, Math.PI + 0.3, 0.45);
    },
    apart({ s, now }) {
      // 整幅是家里：淡绿的光沿路往左走远，走一步，老人的光就暗一分；左边尽头那道帘子闭着，要见到小的才开
      const k = ramp(s, 0.6, 6.6); sky(1); far(146, 0.7); earth(152, '#2f2b35', SAND, 0.55); longTent(318, 214, 1.7, X(0.9, 0.25, k)); kiosk(44, 172, 0.72, now, { shut: 1, a: 0.6 }); const F = along([[296, 252], [220, 248], [150, 224], [92, 190]]), [x, y] = F(k); trail(F, 1, SAND, 26, 1); trail(F, k, BENJ, 26, 1.8); haze(x, y - 10, 30, 22, 1, BENJ); benj(x, y, now, X(1.5, 0.95, k)); glow(330, 238, 70, 0.6 * (1 - k), JACOB); jacob(330, 254, now, X(1.5, 0.85, k), X(1, 0.4, k));
    },
    noway({ s, now }) {
      // 家里的粮袋又空了。十点光走到路口就停住，不肯再往前：远处那道帘子一直闭着，他们当中少了那一点淡绿
      const k = ramp(s, 1, 4.6), b = ramp(s, 4.6, 6.6); canaan(0.35, 0.7); kiosk(50, 162, 0.7, now, { shut: 1, a: 0.6 }); for (const [x, e] of [[356, -1], [386, 1]]) sack(x, 264, 0.9, { open: 1, full: 0, lean: e * 0.6 }); longTent(330, 212, 1.4, 0.8); jacob(300, 250, now, 1.15); benj(334, 246, now, 1.15); talk(290, 232, 0, now, JACOB, 1 - b * 0.6, 40, Math.PI, 0.35); trail(along([[116, 236], [92, 210], [66, 176]]), 1, SAND, 12, 1.2); TEN.forEach(([dx, dy], n) => man(X(196 + dx * 0.5, 126 + dx * 0.86, k) + b * 16, 244 + dy, n === 3 ? JUDAH : LAMP, 4.6, now, 13)); for (const [u, v, w] of [[74, 256, 34], [100, 262, 26], [86, 238, 26], [112, 246, 20]]) rock(u, v, w, w * 0.62, '#5a464a'); see(b, () => gone(118, 226, 6.5, 1));
    },
    two({ s, now }) {
      // 老人身边原来有两点光，一金一绿。金的沿路走出去，不见了；拿回来的只有那件撕破、染了暗渍的长衣，摆在他面前
      const k = ramp(s, 0.8, 4), b = ramp(s, 4.2, 6.2); sky(1); hills(150, L, R, 0.8); earth(156, '#332d36', SAND, 0.6); longTent(300, 212, 1.8, 0.85); jacob(300, 252, now, 1.4, X(1, 0.8, b)); benj(344, 250, now, 1.35); const F = along([[258, 250], [190, 240], [110, 208], [30, 172]]), [x, y] = F(k); trail(F, k, GOLD, 24, 1.7); light(x, y - 12, X(6.4, 2, k), GOLD, 1 - ramp(k, 0.82, 1)); see(ramp(k, 0.9, 1), () => gone(30, 160, 6, 1)); robe(X(110, 206, b), X(226, 246, b), 1.3, 0.55, 1, b);
    },
    down({ s, now }) {
      // 连淡绿的也被带走。老人的光变白，沿着一道石坡往地底下走，底下是一大片黑
      const a = ramp(s, 0.2, 2.6), k = ramp(s, 2.4, 7.6); sky(0.8); hills(116, L, R, 0.6); earth(122, '#2b2731', SAND, 0.55); longTent(96, 146, 1.2, 0.7 * (1 - a)); TEN.slice(0, 5).forEach(([dx, dy], n) => light(X(60, -60, a) - dx * 0.7, 112 + dy * 0.4, 3, n === 3 ? JUDAH : LAMP, 1 - a)); benj(X(80, -50, a), 128, now, 1, 12, 1 - ramp(a, 0.7, 1)); shape([[150, 122], [172, 140, 190, 160], [214, 178, 244, 196], [270, 214, 292, 262], [300, 300, 300, 420], [R + 200, 420], [R + 200, 160], [420, 150, 330, 152], [250, 150, 196, 122]]); g.closePath(); { const q = g.createLinearGradient(0, 122, 0, 270); q.addColorStop(0, '#191624'); q.addColorStop(0.6, '#07070f'); q.addColorStop(1, '#030308'); g.fillStyle = q; g.fill(); ink(SAND, 0.7, 1.3); } for (const [x, y, w] of [[176, 150, 15], [202, 172, 18], [232, 192, 20], [262, 214, 18], [280, 238, 16]]) rock(x, y, w, w * 0.45, '#3d3743'); for (const [x, y, w] of [[230, 128, 20], [300, 152, 24], [370, 158, 22]]) rock(x, y, w, 8, '#3d3743'); const F = along([[130, 124], [168, 132], [200, 160], [236, 182], [268, 206], [288, 236]]), [x, y] = F(k), c = `${Math.round(X(255, 226, k))},${Math.round(X(176, 226, k))},${Math.round(X(84, 236, k))}`; trail(F, k, '226,220,226', 20, 1.4); man(x, y, c, X(10, 6.4, k), now, 13, X(1, 0.75, k)); seg(x + 13, y + 2, x + 12, y - 25, WOOD, 1, 2);
    },
    bound({ s, now }) {
      // 一条绳子两头拴着老人和孩子的光，像一条命。儿子们回到家，队伍里没有孩子，绳子那一头是空的；老人的光灭下去
      const c = ramp(s, 0.4, 3.2), b = ramp(s, 3.4, 7); canaan(0.15, 0.6); longTent(300, 210, 1.8, X(0.9, 0.3, b)); ten(X(-150, 26, c), 250, now, { z: 0.82, r: 4.4, up: X(13, 8, b) }); const hx = 204, hy = X(222, 252, b); { const T = 30; g.beginPath(); for (let n = 0; n <= T; n++) { const u = n / T; g.lineTo(X(306, hx, u), X(234, hy, u) + Math.sin(Math.PI * u) * X(6, 22, b)); } ink('110,76,44', 1, 4.4); g.beginPath(); for (let n = 0; n <= T; n++) { const u = n / T; g.lineTo(X(306, hx, u), X(234, hy, u) + Math.sin(Math.PI * u) * X(6, 22, b)); } ink(STRAW, 1, 2.2); } const gb = 1 - ramp(s, 1.6, 3.4); haze(hx, 222, 30, 24, gb, BENJ); light(hx, 222, 6, BENJ, gb); see(1 - gb, () => { gone(hx, 222, 7, 1); for (let n = -1; n < 2; n++) seg(hx, hy, hx - 7, hy + 3 + n * 4, STRAW, b, 1.3); }); jacob(312, 252, now, X(1.5, 1, b), X(1, 0.22, b)); see(b, () => gone(312, 238, 10, 0.9));
    },
    pledged({ s, now }) {
      // 他说起自己作保的那天：犹大走到老人和孩子中间，橙光把孩子罩住；这时站在帘子前的犹大，也还是这道光
      const a = ramp(s, 0.3, 1.5), k = ramp(s, 1.6, 4.4), b = ramp(s, 4.6, 6.6); plea(now, { a: 0.68 }); haze(156, 236, 60 * b, 44 * b, 1.1, JUDAH); trail(along([[206, 150], [180, 190], [160, 224]]), b, JUDAH, 10, 1.8); memory(268, 104, 145, 104, a, () => { seg(150, 146, 384, 146, SAND, 0.8, 1.2); longTent(330, 146, 1.4, 0.9); jacob(332, 160, now, 1.25); haze(X(180, 262, k), 146, 16 + 48 * k, 12 + 34 * k, 1.1, JUDAH); man(X(180, 246, k), 160, JUDAH, 7.4, now, 15); benj(276, 160, now, 1.4, 12); });
    },
    swap({ s, now }) {
      // 换人：犹大走进两支长矛中间，站到便雅悯的位置上；淡绿的光放出来，沿着另一条线走回哥哥们那里，往门口的亮处去
      const k = ramp(s, 0.6, 4), b = ramp(s, 3.6, 8); inside(now, 0.6); door(ramp(s, 0, 2)); haze(356, 224, 60, 34, 0.7, GOLD); kiosk(64, 212, 0.98, now, { shut: 1, a: 0.6 + 0.25 * b }); const J = along([[238, 266], [200, 268], [156, 252]]), B = along([[156, 252], [190, 228], [262, 224], [342, 240]]), [jx, jy] = J(k), [bx, by] = B(b); ten(234, 246, now, { skip: [3], z: 0.76, r: 4.2, up: 8 }); trail(J, k, JUDAH, 14, 1.9); trail(B, b, BENJ, 22, 1.9); haze(156, 238, 44 * k, 32 * k, 1, JUDAH); benj(bx, by, now, 1.4, 12); man(jx, jy, JUDAH, 7.6, now, 16); for (const e of [-1, 1]) { egy(156 + e * 27, 256, 4.8, 1, 13, now); spear(156 + e * 32, 262, 44); }
    },
    how({ s, now }) {
      // 他说完了，伏在帘子前。上面是回家的路：没有孩子的一点橙光走到半路走不下去，老人在帐篷口等着。帘子后面，金光一点点亮起来，帘子还没有开
      const a = ramp(s, 0.3, 1.6), k = ramp(s, 1.6, 4.6), b = ramp(s, 5, 8.2); inside(now, 0.35); dark(0.3); glow(74, 150, 150 * b + 1, 0.7 * b, GOLD); kiosk(74, 218, 1.12, now, { shut: 1, a: X(0.6, 1, b) }); ten(226, 256, now, { skip: [3], z: 0.92, r: 3.8, up: 2.5, a: 0.75 }); benj(380, 252, now, 0.9, 3); man(168, 250, JUDAH, 7.4, now, X(16, 2, ramp(s, 4.4, 6))); see(1 - 0.55 * b, () => memory(276, 100, 136, 96, a, () => { oak(376, 136, 0.42, now); longTent(338, 138, 1.2, 0.85); jacob(312, 148, now, 1.15); const F = along([[166, 124], [210, 142], [250, 146], [300, 148]]), [x, y] = F(k * 0.5); trail(F, 1, SAND, 20, 1); trail(F, k * 0.5, JUDAH, 20, 1.7); man(x, y, JUDAH, 5.4, now, X(12, 4, ramp(k, 0.7, 1))); gone(x + 17, y - 9, 5, 1); }));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
