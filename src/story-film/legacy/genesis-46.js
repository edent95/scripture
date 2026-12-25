// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 46 章故事版的画面：别是巴的夜里、全家坐车下埃及、四家七十人、父子重逢、见法老怎么说。
// 光的颜色和共用的零件都从第 45 章拿（joseph45）：约瑟 金，雅各 大一点的橙金，众兄弟与儿孙 蓝白，犹大 橙，便雅悯 淡绿，法老 紫，埃及人 青。
// 名单按四个母亲分成四家，一家一刻：帐篷后面的底光用母亲的颜色（利亚 淡紫，拉结 淡粉）；人数照经文 33、16、14、7，图里的光点数得出来。埃及在左，迦南在右。
// 玛拿西 浅杏、以法莲 嫩黄（第 48 章沿用）。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { BEN, EGYPT, GREEN, JACOB, JUDAH, PHARAOH, Q, SANDC, WOOD, jacobBed, joseph45 } from './genesis-45.js';

export const LEAH = '204,178,246', RACHEL = '255,184,206', SOFT = '176,200,236', EPHRAIM = '240,252,120', MANASSEH = '255,190,150';

const B = (at, set, dur = 7) => ({ at, set, dur, p: { on: 1 } });
export const BEATS = [
  B('到了别是巴', 'well', 7.5), B('向他父亲以撒的上帝献祭', 'altar', 7), B('夜里，上帝在异象', 'call', 7), B('让你在那里成为一个大民族', 'nation', 7.5), B('也一定亲自把你带上来', 'both', 8.5), B('约瑟要把手放在你的眼睛上', 'eyes', 7.5),
  B('儿子们让父亲、孩子和妻子坐在', 'board', 7.5), B('来到埃及。儿子和孙子', 'cross', 8),
  B('一共三十三人', 'leah', 7.5), B('一共十六人', 'zilpah', 6.5), B('一共十四人', 'rachel', 7.5), B('一共七人', 'bilhah', 6), B('正好七十人', 'seventy', 8),
  B('雅各打发犹大先去', 'judah', 7.5), B('约瑟套上自己的车', 'chariot', 7), B('搂着他的脖子哭了很久', 'meet', 8.5), B('这回我死也甘心了', 'peace', 7.5),
  B('原先在迦南地，现在到我这里来了', 'up', 7.5), B('等法老召你们去', 'ask', 7), B('从小到现在一向养牲畜', 'herds', 7.5), B('凡是放羊的，埃及人都厌恶', 'apart', 8),
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky } = K, H = joseph45(K);
  const { along, altar, arcs, ben, bend, box, cart, chariot, day, donkey, earth, egypt, glory, glow, goshen, hall, haze, jacob, joseph, judah, longTent, nile, pharaoh, pot, pylon, reeds, river, road, see, shape, sheep, shrub, smoke, sun, tears, ten, tent, throne, trail } = H;
  const kin = (x, y, r = 3.4, a = 1, c = LAMP) => light(x, y, r, c, a);
  /** 水井：石头砌的圆井口，旁边一只水罐和绳子 */
  const well = (x, y, k) => K.at(x, y, 0, () => { g.scale(k, k); ell(0, -16, 26, 9); fill('#0a1226'); ink(SANDC, 1, 1.6); g.beginPath(); g.moveTo(-26, -16); g.lineTo(-24, 0); g.quadraticCurveTo(0, 13, 24, 0); g.lineTo(26, -16); g.quadraticCurveTo(0, -1, -26, -16); g.closePath(); fill('#5a5058'); ink(SANDC, 1, 1.5); for (const v of [-4, 3]) { g.beginPath(); g.moveTo(-25, v - 6); g.quadraticCurveTo(0, v + 9, 25, v - 6); ink(SANDC, 0.55, 0.9); } for (let n = -3; n <= 3; n++) seg(n * 7, -7 + (3 - Math.abs(n)) * 1.6, n * 6.6, 1 + (3 - Math.abs(n)) * 1.6, SANDC, 0.5, 0.9); pot(40, 6, 26); path([[33, -12], [22, -20], [10, -18]]); ink(WOOD, 1, 1.4); });
  /** 夜里的营地底子 */
  const night = (y = 158, c = '#34323c') => { sky(1); hills(y - 4, L, R, 0.8); earth(y, c, SANDC, 0.5); };
  /** 一顶帐篷和它门前的一家人：n 个光点一个个亮起来，第一个（当家的）大一点 */
  const family = (x, y, z, n, a, now, { c = SOFT, first = LAMP, per = 5, r = 3.7 } = {}) => { haze(x, y - 8, 66 * z, 44 * z, 0.75 * ramp(a, 0, 0.35), c); longTent(x, y, z, 0.15 + 0.75 * ramp(a, 0, 0.35)); for (let i = 0; i < n; i++) { const b = ramp(a, 0.25 + i * 0.08, 0.4 + i * 0.08), row = Math.floor(i / per), w = Math.min(per, n - row * per); if (b > 0.01) kin(x + ((i % per) - (w - 1) / 2) * 12.5, y + 13 + row * 12 + (i % 2) * 2, (i ? r : r + 1.4) * b, b, i ? LAMP : first); if (!i && b > 0.5) ring(x - ((w - 1) / 2) * 12.5, y + 13, r + 5, first, 0.6 * b, 1); } };

  return {
    well({ s, now }) {
      // 一长队人和车从右边走到一口井边停下：别是巴；再往左只剩干旱的旷野
      const k = ramp(s, 0.1, 6), go = s < 6 ? now * 5 : 0; day(0.65); hills(154, L, R, 0.8); earth(158, '#4a3f3a', SANDC, 0.7); for (const [x, y] of [[20, 176], [60, 190], [-40, 184], [-120, 200], [30, 246], [420, 180]]) shrub(x, y, 1); road([[L, 244], [100, 236, 260, 246], [380, 250, R, 240]], 14); well(110, 214, 1.1); for (const [x, y] of [[196, 180], [246, 176]]) H.plant('round', x, y, 0.8, now, x); const x = lerp(420, 176, k); jacob(x, 232, now, 7.6); cart(x + 108, 256, 0.72, go, -1, () => { for (const n of [0, 1, 2]) kin(-64 + n * 18, -46, 4.4); }); ten(0, 0, now, { r: 3.8, f: (n, [dx, dy]) => [x + 16 + dx * 0.9, 188 + dy * 0.7] }); ben(x + 12, 206, now, 4.2); donkey(x + 190, 250, 0.56, go, 1, -1); sheep(x + 226, 252, 0.5, go); sheep(x + 250, 248, 0.5, go);
    },
    altar({ s, now }) {
      // 井边垒起的石坛，火点着了，烟直直往上；橙金的光在坛前低下去
      const k = ramp(s, 0.2, 2.6), f = ramp(s, 2.2, 4.6); night(); well(330, 212, 0.86); longTent(52, 196, 0.8, 0.7); glow(200, 190, 170 * f, 0.6 * f); smoke(200, 176, 200 * f, now, f, 14); altar(200, 248, 1.36, k, now, f); jacob(112, lerp(226, 246, f), now, lerp(8.6, 7.4, f)); if (f > 0.1) { ell(112, 252, 26 * f, 5 * f); ink(JACOB, 0.6 * f, 1.1); } ten(0, 0, now, { r: 3.6, a: 0.8, f: (n, [dx, dy]) => [278 + dx * 0.7, 238 + dy * 0.6] });
    },
    call({ s, now }) {
      // 夜深了，火只剩余烟，别的帐篷都暗着。帐篷上面亮起一团没有样子的金光，声音两次落下来；一串光点连到老人那里，老人的光抬起来应了一声
      const k = ramp(s, 0.3, 2.8), a = ramp(s, 3.4, 5.4); night(); for (const [x, y] of [[40, 188], [340, 190], [-80, 196], [470, 194], [300, 176]]) tent(x, y, 1, 0.08); altar(320, 246, 0.6, 1); smoke(320, 214, 50, now, 0.6, 5); longTent(150, 218, 1.35, 0.3 + 0.6 * k); glory(200, 62, k, now, 62); for (let n = 0; n < 2; n++) { const u = cl((s - 1.2 - n * 1.1) / 1.6); if (u > 0 && u < 1) { g.beginPath(); g.arc(200, 40, 40 + u * 120, Math.PI * 0.3, Math.PI * 0.7); ink('255,232,176', Math.sin(Math.PI * u), 2); } } jacob(200, lerp(240, 224, a), now, lerp(6, 9, a)); for (let n = 0; n < 14; n++) { const t = (now * 0.1 + n / 14) % 1; ell(200 + Math.sin(t * 6) * 5, lerp(98, 214, t), 1.8, 1.8); fill(`rgba(255,232,176,${a * Math.min(1, 6 * t, 6 * (1 - t))})`); }
    },
    nation({ s, now }) {
      // 尼罗河边一点橙金光，从它往外，一圈圈新的灯和帐篷亮起来，越来越密，铺满两岸
      const k = ramp(s, 0.3, 6.6), f = 20 + k * 430; sky(1); hills(118, L, R, 0.8); earth(122, '#2b3f3a', GREEN, 0.5); glory(300, 44, 1, now, 44); river(bend([[96, 122, 4], [120, 156, 10], [70, 200, 18], [84, 300, 30]], 12), now); pylon(20, 150, 0.36, 1); for (let m = 1; m < 10; m++) for (let n = 0; n < m * 8; n++) { const t = (n / (m * 8)) * TAU + m * 0.5, d = 16 + m * 36, x = 210 + Math.cos(t) * d, y = 206 + Math.sin(t) * d * 0.34 + (Q[m * 9 + n] - 0.5) * 9; if (y < 132 || y > 284 || (x > 40 && x < 134)) continue; const a = cl((f - d) / 34); if (a <= 0.01) continue; if (n % 6 === 0) tent(x, y, 0.75 * a, 0.9 * a); else kin(x, y, lerp(1.8, 3.4, cl((y - 130) / 120)), a); } haze(210, 206, 60, 34, 0.9, JACOB); jacob(210, 206, now, 8.4);
    },
    both({ s, now }) {
      // 金光陪着橙金的光沿路往左走，进埃及的城门；停一停，又陪着一大群光从门里出来，沿同一条路往右回去
      const a = ramp(s, 0.2, 3.6), b = ramp(s, 4.3, 8), P = [[356, 214], [280, 238], [180, 230], [84, 212]], F = along(P), u = b > 0 ? 1 - b * 0.9 : a, [x, y] = F(u); sky(1); hills(156, L, R, 0.8); earth(160, '#33343c', SANDC, 0.6); pylon(52, 204, 0.72, 2); shape([[300, 160], [340, 128, 400, 122], [470, 126, 560, 160]]); g.closePath(); fill('#274348'); ink('130,190,170', 0.9, 1.1); longTent(384, 204, 0.8, 0.7); road([[84, 216], [180, 240, 270, 246], [340, 232, R, 214]], 9); glory(x, 74, 1, now, 48); haze(x, y - 40, 40, 80, 0.5); if (!b) trail((q) => F(q * u), 1, JACOB, 0.9, 26, 1.8); else { trail(F, 1, JACOB, 0.4, 26, 1.5); trail((q) => F(1 - q * (1 - u)), 1, GOLD, 1, 26, 2.1); for (let n = 1; n < 34; n++) { const v = u + n * 0.017; if (v > 1) break; const [c, d] = F(v); kin(c, d + (Q[n] - 0.5) * 17, 3, 1); } } jacob(x, y, now, 8, b > 0 ? 0.75 : 1);
    },
    eyes({ s, now }) {
      // 预先看见那一天：雅各的床已经空了，只铺着平平的席垫。约瑟的金光从门口走到床边，低低地停在那里
      const k = ramp(s, 0.2, 4.2), d = ramp(s, 3.4, 6.4), x = lerp(56, 146, k), y = lerp(160, 166, k) + 50 * d; jacobBed(K).chamber(now, { warm: 0.6 }); haze(x, y, lerp(56, 84, d), lerp(46, 34, d), 0.7 + 0.3 * d); trail((q) => [lerp(50, x, q), 250], 1, GOLD, 0.6, 18, 1.4); joseph(x, y, now, 9);
    },
    board({ s, now }) {
      // 天亮了。一辆大牛车停着，老人、孩子、女人的光一个个从地上升起来，坐进车斗
      const k = ramp(s, 0.4, 6.4); sky(0.4); dawn(0.75); hills(158, L, R, 0.8); earth(162, '#4a3f3a', SANDC, 0.7); well(340, 190, 0.6); const X = 206, Y = 250, z = 1.42, S = [[-64, JACOB, 8.6, 340], [-46, SOFT, 4.8, 358], [-32, LAMP, 3.6, 372], [-22, LAMP, 3.6, 386], [-54, SOFT, 4.4, 349], [-39, LAMP, 3.4, 366]], pos = (n) => [X - S[n][0] * z, Y - (n > 3 ? 62 : 52) * z]; cart(X, Y, z, 0, -1, () => S.forEach(([lx, c, r], n) => { if (k * 1.3 - n * 0.14 >= 0.4) kin(lx, n > 3 ? -60 : -50, r / z * 1.15, 1, c); })); S.forEach(([, c, r, sx], n) => { const a = cl((k * 1.3 - n * 0.14) / 0.4); if (a >= 1) return; const [tx, ty] = pos(n), e = ease(a); kin(lerp(sx, tx, e), lerp(236 + (n % 2) * 9, ty, e) - Math.sin(Math.PI * e) * 14, r, 1, c); if (!n) ring(lerp(sx, tx, e), lerp(236 + (n % 2) * 9, ty, e) - Math.sin(Math.PI * e) * 14, r + 5, JACOB, 0.7, 1); }); for (let n = 0; n < 5; n++) kin(168 + n * 15, 172 + (n % 2) * 8, 4.2, 1, n === 2 ? JUDAH : LAMP); ben(18, 212, now, 4.6);
    },
    cross({ s, now }) {
      // 从高处看：一条长长的队伍，车、驴、羊群和一串串光，弯弯曲曲从右边的旷野一直走进左边尼罗河的绿地
      const k = lerp(0.26, 1, ramp(s, 0.1, 7.4)), go = s < 7.4 ? now * 5 : 0; day(0.55); hills(110, L, R, 0.8); earth(114, '#4c3f38', SANDC, 0.6); shape([[L - 60, 114], [96, 114], [150, 160, 118, 210], [92, 250, 130, 300], [L - 60, 300]]); g.closePath(); fill('#2e4f3f'); ink(GREEN, 1, 1.3); river(bend([[30, 114, 3], [56, 150, 8], [18, 200, 14], [40, 300, 24]], 12), now); for (const [x, y, h] of [[84, 146, 26], [100, 186, 32], [-40, 160, 30], [92, 232, 36]]) palm(x, y, h, 1); pylon(-10, 158, 0.36, 2);
      const F = along([[520, 150], [380, 146], [250, 156], [200, 176], [290, 200], [330, 222], [240, 242], [150, 236], [70, 214]]), at = (d) => F(cl(k * 1.02 - d)), z = (y) => lerp(0.5, 1.1, cl((y - 140) / 110)); trail(F, 1, SANDC, 0.35, 60, 1.2); for (let n = 34; n >= 0; n--) { const u = k * 1.02 - n * 0.016 - 0.02; if (u <= 0) continue; const [x, y] = F(u), q = z(y), [x2] = F(u + 0.01), d = x2 > x ? 1 : -1; if (n % 9 === 4) cart(x, y + 6, 0.4 * q, go, d, () => { for (const e of [-60, -40, -22]) kin(e, -48, 6); }); else if (n % 9 === 7) donkey(x, y + 6, 0.46 * q, go, 1, d); else if (n > 26) K.at(x, y + 6, 0, () => { g.scale(d, 1); sheep(0, 0, 0.42 * q, go); }); else { kin(x, y - 4 * q, 2.7 * q, 1); kin(x + 5 * q, y + 4 * q, 2.4 * q, 1); } } { const [x, y] = at(0); jacob(x, y, now, 6.4); }
    },
    leah({ s, now }) {
      // 第一家，淡紫的底光：六个儿子六顶帐篷，各带自己的孩子，还有女儿底拿（淡粉的小光）和雅各，数得出三十三点；旁边两个空圈是死在迦南的两个
      const k = ramp(s, 0.2, 6.4); night(134); [[72, 164, 0.8, 5], [200, 156, 0.8, 7], [328, 164, 0.8, 4], [72, 218, 0.94, 6], [328, 218, 0.94, 5], [200, 226, 0.94, 4]].forEach(([x, y, z, n], i) => family(x, y, z, n, ramp(k, i * 0.12, i * 0.12 + 0.4), now, { c: LEAH, first: i === 3 ? JUDAH : LAMP, per: 7, r: 3.2 })); const a = ramp(k, 0.75, 1); ring(118, 231, 3.4, LAMP, 0.7 * a, 1.1); ring(130, 233, 3.4, LAMP, 0.7 * a, 1.1); kin(258, 200, 4.2, a, RACHEL); jacob(200, 194, now, 7, 0.4 + 0.6 * k);
    },
    zilpah({ s, now }) {
      // 第二家：两顶帐篷，迦得和亚设，一边八点，一共十六点；一左一右隔着一堆火
      const k = ramp(s, 0.2, 5.2); night(150, '#38353a'); glow(200, 226, 90, 0.5); for (const e of [-7, 0, 7]) H.tongue(200 + e, 236, 24, 8, now * 4 + e, 1); for (const e of [-1, 1]) seg(200 - e * 16, 239, 200 + e * 16, 234, WOOD, 1, 3.4); family(104, 210, 1.42, 8, ramp(k, 0, 0.6), now, { c: SOFT, per: 4, r: 4.4 }); family(296, 210, 1.42, 8, ramp(k, 0.4, 1), now, { c: SOFT, per: 4, r: 4.4 });
    },
    rachel({ s, now }) {
      // 第三家，淡粉的底光：右边路上便雅悯（淡绿）带着十个孩子走来；左边埃及，约瑟带着两个儿子已经在城门前等，一共十四点
      const k = ramp(s, 0.2, 6); sky(1); hills(158, L, R, 0.7); earth(162, '#34363c', SANDC, 0.6); haze(80, 206, 90, 50, 0.6, RACHEL); haze(lerp(330, 292, k), 220, 100, 50, 0.7, RACHEL); pylon(56, 200, 0.7, 2); for (const x of [-30, 122]) palm(x, 204, 42, 1); road([[70, 226], [180, 250, 280, 232], [340, 222, R, 236]], 14); joseph(80, 224, now, 8); kin(106, 230, 5, 1, MANASSEH); ring(106, 230, 9, MANASSEH, 0.6, 1); kin(124, 236, 4.4, 1, EPHRAIM); ring(124, 236, 8.4, EPHRAIM, 0.6, 1); const x = lerp(372, 212, k); ben(x, 232, now, 6.6); for (let n = 0; n < 10; n++) kin(x + 22 + n * 12, 230 + (n % 3) * 7 - n * 0.6, 3.5); trail((q) => [lerp(420, x, q), 252], 1, BEN, 0.6, 22, 1.4);
    },
    bilhah({ s, now }) {
      // 第四家最小：但只带一个孩子，拿弗他利带四个，两顶帐篷，七点光
      const k = ramp(s, 0.2, 4.6); night(154, '#36343e'); moon(330, 40, 0.8); H.oak(200, 196, 0.72, now); family(110, 214, 1.4, 2, ramp(k, 0, 0.55), now, { r: 5 }); family(294, 214, 1.4, 5, ramp(k, 0.4, 1), now, { r: 5 });
    },
    seventy({ s, now }) {
      // 从右边来的六十六点、左边来的三点金光，加上雅各，走到一起，排成七行，一行十个：正好七十
      const k = ramp(s, 0, 5.4); sky(1); hills(120, L, R, 0.8); earth(124, '#2f3f3c', GREEN, 0.5); haze(200, 200, 190, 84, 0.6 * k, JACOB); pylon(-40, 152, 0.4, 2); for (let i = 0; i < 70; i++) { const r = Math.floor(i / 10), c = i % 10, tx = 200 + (c - 4.5) * (27 + r * 2.6), ty = 146 + r * 16.6, mine = i === 60 || i === 61 || i === 62, chief = i === 4, u = ease(cl(k * 1.6 - (mine ? 0.55 : ((i * 37) % 70) / 118))), sx = mine ? 18 + (i - 60) * 14 : 292 + Q[i] * 110, sy = mine ? 170 : 150 + Q[i + 70] * 92, x = lerp(sx, tx, u), y = lerp(sy, ty, u), z = 3.2 + r * 0.22; if (chief) jacob(x, y, now, 6.6); else kin(x, y, mine && i === 60 ? z + 1.6 : z, 1, i === 60 ? GOLD : i === 61 ? MANASSEH : i === 62 ? EPHRAIM : i === 25 ? JUDAH : i === 47 ? BEN : LAMP); }
    },
    judah({ s, now }) {
      // 橙光离开队伍，一个人快快走在前头，一路留下脚印，走到歌珊的绿地；后面的车队跟着他的脚印走
      const k = ramp(s, 0.2, 6.6), go = s < 6.6 ? now * 5 : 0; day(0.5); hills(150, L, R, 0.7); earth(154, '#4a3f3a', SANDC, 0.7); shape([[L - 60, 154], [120, 154], [168, 200, 130, 246], [110, 270, 124, 300], [L - 60, 300]]); g.closePath(); fill('#2e5240'); ink(GREEN, 1, 1.3); for (let n = 0; n < 30; n++) { const x = L + n * 19; if (x < 116) H.plant('grass', x, 178 + (n % 4) * 24, 0.8, now, n); } palm(60, 176, 40, 1); palm(24, 182, 34, 1); palm(-60, 180, 40, 1); const F = along([[340, 236], [250, 246], [170, 228], [92, 212]]), [x, y] = F(k); for (let q = 0.02, n = 0; q < k; q += 0.045, n++) { const [a, b] = F(q); ell(a, b + 8 + (n % 2 ? 3 : -2), 3, 1.6); fill(`rgba(${JUDAH},0.9)`); } haze(x, y, 44, 28, 0.8, JUDAH); judah(x, y - 2, now, 8); const c = lerp(400, 286, k); jacob(c, 224, now, 7); cart(c + 86, 252, 0.7, go, -1, () => { for (const n of [0, 1, 2]) kin(-64 + n * 18, -46, 4.2); }); for (let n = 0; n < 9; n++) kin(c + 14 + n * 11, 190 + (n % 3) * 7, 3.4); donkey(c + 170, 250, 0.54, go, 1, -1);
    },
    chariot({ s, now }) {
      // 两匹马拉的金色战车从宫门冲出来，往右奔，后面扬起沙尘；车上是约瑟的金光
      const k = ramp(s, 0.1, 6.4), go = s < 6.4 ? now * 9 : 0; day(0.7); hills(158, L, R, 0.7); earth(162, '#4a4038', SANDC, 0.7); for (let n = 0; n < 7; n++) palm(-120 + n * 100 - k * 60, 178 + (n % 2) * 8, 38, 0.9); pylon(lerp(80, -60, k), 200, 0.86, 2); road([[L, 244], [200, 240, R, 244]], 17); const x = lerp(76, 214, k); for (let n = 0; n < 9; n++) { const u = go ? (now * 0.9 + n / 9) % 1 : (n + 0.5) / 9; ell(x - 50 - u * 80, 244 - u * 16, 5 + u * 13, 3 + u * 7); fill(`rgba(${SANDC},${0.3 * (1 - u) * (go ? 1 : 0.6)})`); } haze(x - 24, 190, 60, 46, 0.9); { const [u, v] = chariot(x - 40, 250, 1.1, go, 1); joseph(u, v - 2, now, 8.4); } 
    },
    meet({ s, now }) {
      // 近看：金光和橙金的光抱在一起，合成一片光；眼泪落个不停；旁边停着车和马
      const k = ramp(s, 0.3, 3.2), a = ramp(s, 2.6, 4.2), x = 200, y = 158, d = lerp(96, 10, k), v = 14 * k; sky(0.5); dawn(0.6); hills(196, L, R, 0.6); earth(200, '#2c4c3e', GREEN, 0.7); palm(388, 208, 60, 1); palm(-60, 208, 60, 1); chariot(20, 228, 0.54, 0, 1); longTent(332, 216, 1.1, 0.8); haze(x, y, 160 * k + 20, 116 * k + 10, 1.1 * k + 0.1); haze(x, y, 110 * a, 86 * a, 0.9 * a, '255,236,186'); light(x + d, y + v, 19 * (1 + 0.03 * Math.sin(now * 3)), JACOB, 1); light(x - d, y - v, 16 * (1 + 0.03 * Math.sin(now * 3 + 1)), GOLD, 1); if (a < 1) { ring(x + d, y + v, 30, JACOB, 0.7 * (1 - a), 1.3); ring(x - d, y - v, 26, GOLD, 0.7 * (1 - a), 1.3); } tears(x - 18, y + 16, now, a, 6, 54, 9);
    },
    peace({ s, now }) {
      // 太阳落到河那边。橙金的光看着面前的金光，原来一颤一颤的光圈慢慢平了、稳了
      const k = ramp(s, 0.3, 5.6); sky(0.5 + 0.3 * k); dawn(1 - 0.35 * k); sun(74, lerp(96, 146, k), 15, now, 1); hills(154, L, R, 1); earth(158, '#2c4438', GREEN, 0.7); nile(164, 186, now); reeds(L, 60, 196, 34, 16, now); reeds(340, R, 196, 34, 16, now); const x = lerp(306, 226, k), y = 220; haze(x, y, lerp(50, 120, k), lerp(30, 60, k), 1, JACOB); light(x, y, lerp(9, 14, k), JACOB, 1); for (const r of [24, 36, 48]) { g.beginPath(); for (let n = 0; n <= 60; n++) { const t = (n / 60) * TAU, w = r + (1 - k) * Math.sin(t * 7 + now * 5 + r) * 3.4; g.lineTo(x + Math.cos(t) * w, y + Math.sin(t) * w * 0.8); } ink(JACOB, 0.85 - r * 0.011, 1.4); } joseph(162, 222, now, 9); arcs(x - 20, 218, now, JACOB, 1, 34, Math.PI, 0.5);
    },
    up({ s, now }) {
      // 金光离开歌珊的帐篷和羊群，沿路往左边法老的宫门走去；宫里一点紫光
      const k = ramp(s, 0.3, 6.6); goshen(now, { lit: 0.45 }); pylon(48, 196, 0.76, 2); haze(48, 186, 34, 40, 0.8, PHARAOH); pharaoh(48, 192, 0.8); for (const [x, y] of [[270, 200], [334, 206], [396, 202]]) longTent(x, y, 0.78, 0.9); for (const [x, y] of [[300, 252], [336, 246], [372, 254]]) sheep(x, y, 0.56, 0, 1); jacob(262, 220, now, 6.6); for (let n = 0; n < 11; n++) kin(284 + n * 10, 218 + (n % 3) * 5, 3.3, 1, n === 3 ? JUDAH : n === 9 ? BEN : LAMP); const F = along([[232, 226], [170, 244], [110, 234], [64, 212]]), [x, y] = F(k * 0.86); trail(F, k * 0.86, GOLD, 1, 24, 1.9); joseph(x, y - 2, now, 8);
    },
    ask({ s, now }) {
      // 法老的大殿，紫光在宝座上发问，弧线往下；兄弟们一个个走进来站住
      const k = ramp(s, 0.3, 4.6), b = ramp(s, 2.4, 5); hall(now, { base: 206, top: 40, w: 26 }); throne(116, 214, 1.15); haze(116, 168, 80, 60, 0.7, PHARAOH); pharaoh(116, 168, 1.4); arcs(130, 172, now, PHARAOH, b, 130, 0.3, 0.42); for (let n = 0; n < 4; n++) egypt(30 + n * 15, 240 + (n % 2) * 8, 4.6); for (let n = 0; n < 5; n++) { const u = ease(cl(k * 1.5 - n * 0.12)), x = lerp(440, 236 + n * 26, u); trail((q) => [lerp(440, x, q), 246 + (n % 2) * 8], 1, LAMP, 0.35, 14, 1.2); (n === 2 ? judah : H.bro)(x, 232 + (n % 2) * 8, now, 5.6); } joseph(196, 214, now, 7);
    },
    herds({ s, now }) {
      // 一代又一代放羊：近处是兄弟们和羊群，往后一排是雅各，再往后更远、更早，还是一样的羊群和帐篷
      const k = ramp(s, 0.2, 6.2); sky(1); hills(104, L, R, 0.8); earth(108, '#2f4438', GREEN, 0.6); [[126, 0.28, 0.7, GOLD], [152, 0.4, 0.5, '176,206,255'], [188, 0.56, 0.28, JACOB], [236, 0.78, 0, LAMP]].forEach(([y, z, d, c], m) => { const a = ramp(k, d, d + 0.3); if (a <= 0.01) return; see(a, () => { haze(200, y, 240, 26 * z + 8, 0.35, c); for (let n = -9; n < 10; n++) { const x = 200 + (n + (m % 2) * 0.5) * 74 * (z * 0.7 + 0.4); if (n === 0) { light(x, y - 8 * z, 9 * z + 1, c, 1); ring(x, y - 8 * z, 16 * z + 1, c, 0.8, 1.1); } else if (Math.abs(n % 4) === 2) longTent(x, y - 4 * z, 0.95 * z, 0.8); else sheep(x, y + 6 * z, 0.86 * z, 0, 0.7 + 0.3 * Math.sin(now * 0.8 + n + m)); } }); }); for (let n = 0; n < 4; n++) kin(172 + n * 18 + (n > 1 ? 4 : 0), 256, 4.4, 1, n === 1 ? JUDAH : LAMP);
    },
    apart({ s, now }) {
      // 河汊隔开两边：右边是羊群、帐篷和一家人；左边的埃及人原来站在河边，一见羊就往城里退，中间空出一大片
      const k = ramp(s, 0.4, 6.2); day(0.45); hills(140, L, R, 0.7); earth(144, '#40483c', GREEN, 0.6); river(bend([[196, 144, 5], [214, 170, 9], [180, 214, 14], [196, 300, 24]], 12), now); g.save(); g.beginPath(); g.rect(226, 146, R, 200); g.clip(); haze(330, 210, 170, 80, 0.4, '150,206,150'); g.restore(); pylon(34, 184, 0.62, 2); H.village(-90, 190, 1.2, 5, 40); for (let n = 0; n < 12; n++) { const x0 = 176 - (n % 4) * 15 - Q[n] * 8, x = lerp(x0, 66 - (n % 4) * 16 + Q[n] * 9, k), y = 200 + Math.floor(n / 4) * 17 + Q[n + 9] * 12; if (k > 0.05) trail((q) => [lerp(x0, x, q), y + 6], 1, EGYPT, 0.45, 9, 1.1); egypt(x, y, 5); } for (const [x, y] of [[270, 190], [336, 184], [398, 194]]) longTent(x, y, 0.86, 0.9); for (const [x, y] of [[246, 226], [282, 236], [318, 224], [354, 238], [388, 228], [262, 256], [306, 258], [346, 262]]) sheep(x - 8 * k, y, 0.62, 0, 0.8 + 0.2 * Math.sin(now + x)); jacob(296, 206, now, 6.8); for (let n = 0; n < 8; n++) kin(316 + n * 11, 204 + (n % 3) * 5, 3.3, 1, n === 3 ? JUDAH : n === 6 ? BEN : LAMP);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
