// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 48 章故事版的画面：雅各病了、两个孙子算作儿子、拉结的坟、祝福、两手交叉、小的排在大的前面、带你们回去。
// 光的颜色从第 45、46 章拿：约瑟 金（挂金链），雅各 大一点的橙金，玛拿西（老大）浅杏、大一点，以法莲（老二）嫩黄、小一点。
// 两只手只画成两串走动的小光点：雅各面朝我们，他的右手在画面左边、左手在右边；右手那串大一点、亮一点。以法莲在画面右边（对着雅各的左手），玛拿西在左边，所以两串一交叉才落到各人身上。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { GREEN, JACOB, JUDAH, Q, SANDC, WOOD, joseph45 } from './genesis-45.js';
import { EPHRAIM, MANASSEH, RACHEL } from './genesis-46.js';
import { jacobBed } from './genesis-47.js';
import { bethel } from './genesis-28.js';

const ISAAC = '176,206,255', RIGHT = '255,226,150', LEFT = '248,176,110', STONE = '206,196,190';
const B = (at, set, dur = 7) => ({ at, set, dur, p: { on: 1 } });
export const BEATS = [
  B('他就带着两个儿子玛拿西和以法莲同去', 'news', 7.5), B('就打起精神，在床上坐起来', 'sit', 7),
  B('路斯向我显现', 'luz', 7.5), B('又要把这地赐给你以后的后代', 'land', 7.5), B('要算我的儿子', 'sons', 8), B('归在这两个哥哥的名下', 'names', 7.5), B('去以法他的路上', 'rachel', 8.5),
  B('这些是谁', 'who', 7), B('请把他们带到我跟前来', 'bring', 7.5), B('老人就亲他们，抱他们', 'hold', 7.5), B('还让我见到了你的后代', 'seen', 8), B('自己脸伏在地上下拜', 'bow', 7),
  B('对着父亲的左手', 'place', 7.5), B('把两手交叉了过来', 'cross', 8.5), B('一直牧养我的那位上帝', 'shepherd', 8), B('多得数不过来', 'many', 8),
  B('就托起父亲的右手', 'lift', 7.5), B('我知道，我儿，我知道', 'know', 7), B('他弟弟的后代要成为许多民族', 'greater', 8), B('这样，他把以法莲排在了', 'first', 8),
  B('把你们带回你们祖先的地方去', 'back', 8), B('用刀用弓', 'share', 7.5),
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K, H = joseph45(K);
  const { along, arcs, box, donkey, earth, glory, goshen, haze, home, jacob, joseph, judah, longTent, pylon, quad, road, room, see, shape, sheep, son, tears, tent, trail, village } = H;
  const kin = (x, y, r = 3.4, a = 1, c = LAMP) => light(x, y, r, c, a);
  const man = (x, y, now, r = 6, a = 1) => { son(x, y, MANASSEH, now, r, a); ring(x, y, r + 7.5, MANASSEH, 0.3 * a, 0.9); }, eph = (x, y, now, r = 4.8, a = 1) => son(x, y, EPHRAIM, now, r, a);
  const { rock } = bethel(K), { chamber } = jacobBed(K), bed = (now, warm = 0.7) => chamber(now, { warm });
  /** 一只手：一串小光点，从 (x0, y0) 一颗跟一颗走向 (x1, y1)。c 走到几成，r 光点大小，a 多亮；没有实心的条 */
  const hand = (x0, y0, x1, y1, c, r, col, a, now) => { const D = Math.hypot(x1 - x0, y1 - y0), gap = 13.5; for (let q = (now * 15) % gap; q < D * c; q += gap) { const u = q / D, b = a * cl(q / 8) * cl((D * c - q) / 7 + 0.3), x = lerp(x0, x1, u), y = lerp(y0, y1, u); ell(x, y, r * 1.9, r * 1.9); fill(`rgba(${col},${0.2 * b})`); ell(x, y, r, r); fill(`rgba(${col},${b})`); } };
  /** 手落到孩子身上：周围亮起一圈 */
  const land = (p, col, a, w) => { if (a <= 0) return; haze(p[0], p[1], 40 * a, 30 * a, 0.8 * a, col); ring(p[0], p[1], 21, col, a, w); };
  /** 祝福那一刻的正面：雅各在上，两个孩子在前，约瑟在最前面。c 两手伸到几成；tip 右手落在哪 */
  const E = [268, 204], M = [132, 204];
  const stage = (now) => { room(now, { door: 0, warm: 0.9 }); haze(200, 112, 150, 100, 0.8, JACOB); quad([[90, 214], [310, 214], [344, 262], [56, 262]], '#4a3e2c', '226,196,140', 0.8, 1.2); for (let n = 1; n < 22; n++) seg(90 + n * 10, 214, 56 + n * 13.1, 262, '226,196,140', 0.28, 0.9); light(200, 104, 16, JACOB, 1); ring(200, 104, 26, JACOB, 0.7, 1.4); ring(200, 104, 35, JACOB, 0.35, 1); };
  const front = (now, { c = 1, tip = E, up = 0, jo = [200, 246] } = {}) => {
    const on = ramp(c, 0.88, 1), at = on * cl(1 - Math.hypot(tip[0] - E[0], tip[1] - E[1]) / 22); stage(now); land(M, LEFT, on * 0.6, 1.2); land(E, RIGHT, at, 2.2);
    hand(228, 122, M[0] + 8, M[1] - 10, c, 2.1, LEFT, 0.6, now + 0.4); hand(172, 122, tip[0] - 8, tip[1] - 10 - up, c, 3.3, RIGHT, 1, now);
    man(M[0], M[1], now, 8); eph(E[0], E[1], now, 6.4); joseph(jo[0], jo[1], now, 7.6);
  };

  return {
    news({ s, now }) {
      // 夜里，约瑟带着一大一小两点光，从左边埃及的宫门沿路走向右边歌珊父亲的屋子，屋里透出橙金的光
      const k = ramp(s, 0.2, 6.6); goshen(now, { lit: 0.12, y: 150 }); pylon(20, 190, 0.7, 2); road([[40, 214], [140, 246, 230, 240], [280, 236, 326, 222]], 10); home(330, 214, 0.98, { lit: 0.7, stair: 1 }); haze(330, 196, 60, 44, 0.8, JACOB); tent(420, 200, 1.4, 0.8);
      const F = along([[52, 216], [130, 238], [220, 240], [300, 226]]), u = 0.2 + k * 0.76; trail(F, u, GOLD, 0.8, 26, 1.5); const [x, y] = F(u), [a, b] = F(u - 0.1), [c, d] = F(u - 0.18); eph(c, d - 2, now, 4.8); man(a, b - 3, now, 6.2); joseph(x + 4, y - 4, now, 8);
    },
    sit({ s, now }) {
      // 床上又低又暗的橙金光，听见消息，一点点撑起来，坐直了，亮了
      const k = ramp(s, 1, 5.4); bed(now); const x = lerp(230, 270, k), y = lerp(190, 160, k); arcs(120, 196, now, LAMP, 1 - ramp(s, 3, 5), 70, -0.12, 0.4); kin(110, 196, 5); haze(x, y, lerp(36, 96, k), lerp(22, 66, k), 0.6 + 0.4 * k, JACOB); light(x, y, lerp(6.4, 13, k), JACOB, lerp(0.55, 1, k)); for (const r of [12, 20]) { ell(x, y, r * lerp(1.3, 1, k) + 4 * k, r * lerp(0.35, 1, k) + 4 * k); ink(JACOB, (0.75 - r * 0.015) * ramp(k, 0.5, 1), 1.2); }
    },
    luz({ s, now }) {
      // 迦南的夜野，一块立着的石头，旁边一点橙金的光；上面亮起一团没有样子的金光，暖光落到他身上
      const k = ramp(s, 0.4, 5); sky(1); hills(160, L, R, 1); earth(164, '#2f363a', SANDC, 0.55); for (let n = 0; n < 9; n++) { const x = L + n * 140 + Q[n] * 50, w = 24 + Q[n + 9] * 24, y = 186 + Q[n + 20] * 44; if (Math.abs(x - 200) < 70) continue; shape([[x - w / 2, y], [x - w * 0.5, y - w * 0.4, x - w * 0.1, y - w * 0.5], [x + w * 0.5, y - w * 0.45, x + w / 2, y]]); g.closePath(); fill('#4a4658'); ink(STONE, 0.7, 1); } H.oak(60, 206, 0.7, now);
      rock(262, 236, 0.92, 1, 0.5); glory(190, 66, k, now, 70); haze(180, 196, 90 * k, 70 * k, k); for (let n = 0; n < 14; n++) { const u = (now * 0.14 + n / 14) % 1; ell(150 + Q[n + 40] * 80, 100 + u * 110, 1.4, 1.4); fill(`rgba(255,232,176,${0.85 * k * Math.sin(Math.PI * u)})`); } jacob(180, 226, now, lerp(6, 9, k));
    },
    land({ s, now }) {
      // 从那块石头起，金光铺过一道道山，铺到哪里，哪里的帐篷、村子和人就亮起来
      const k = ramp(s, 0.3, 6.4), f = 20 + k * 480; sky(1); hills(104, L, R, 0.9); earth(108, '#26343a', GREEN, 0.5); for (const [x, y, w, h] of [[70, 140, 180, 30], [260, 136, 220, 34], [420, 146, 200, 30], [-120, 144, 220, 32], [580, 150, 200, 34], [-290, 146, 200, 28], [740, 144, 220, 32]]) { shape([[x - w / 2, y], [x - w * 0.2, y - h, x, y - h], [x + w * 0.24, y - h, x + w / 2, y]]); g.closePath(); fill('#2c4a48'); ink(GREEN, 0.7, 1); }
      glory(200, 40, 1, now, 44); g.save(); g.beginPath(); g.rect(L - 300, 109, R - L + 600, 400); g.clip(); haze(200, 214, f, f * 0.36, 0.8); g.restore();
      for (let m = 0; m < 4; m++) for (let n = -8; n < 13; n++) { const y = 160 + m * 31, x = 200 + (n - 1.5) * 66 + (m % 2) * 32 + (Q[m * 24 + n + 8] - 0.5) * 16; if (Math.hypot(x - 206, y - 218) < 44) continue; const a = cl((f - Math.hypot(x - 200, (y - 214) * 2.2)) / 40), z = 0.42 + m * 0.1; (n + m + 9) % 3 ? longTent(x, y, z, 0.05 + 0.9 * a, 0.3 + 0.7 * a) : village(x, y, z * 1.4, 3, m * 7 + n + 9, 0.3 + 0.7 * a); for (const e of [-14, 0, 14]) kin(x + e * z * 1.4, y + 8 * z + 2, 3 * z + 0.8, a, m === 2 && n % 4 === 0 ? JUDAH : LAMP); }
      rock(224, 232, 0.6, 1, 0.5); jacob(190, 222, now, 8, 1, 0);
    },
    sons({ s, now }) {
      // 雅各的儿子们站成一行，流便和西缅在最前头，也亮。约瑟身边一大一小两点光走过来，插进行里，和他们一样亮
      const k = ramp(s, 0.5, 5.6), c = ramp(s, 5, 7); sky(1); hills(140, L, R, 0.8); earth(144, '#33343e', SANDC, 0.55); haze(66, 184, 80, 60, 0.9, JACOB); jacob(56, 184, now, 11); arcs(80, 184, now, JACOB, 1, 40, 0.1, 0.45); const X = (n) => 130 + n * 23;
      for (let n = 0; n < 12; n++) { seg(X(n) - 9, 210, X(n) + 9, 210, SANDC, 0.7, 1.4); if (n === 2 || n === 3) { ring(X(n), 194, 8, SANDC, 0.7 * (1 - k), 1.2); continue; } const top = n < 2; haze(X(n), 194, top ? 20 : 8, 18, top ? 0.8 : 0.3, LAMP); (n === 5 ? judah : H.bro)(X(n), 194, now, top ? 6.6 : 4.4, top ? 1 : 0.75); }
      const u = ease(cl(k * 1.2)), v = ease(cl(k * 1.2 - 0.2)), mx = lerp(252, X(3), v), my = lerp(248, 194, v), ex = lerp(230, X(2), u), ey = lerp(250, 194, u); haze(X(2) + 11, 194, 44 * c, 28 * c, c, JACOB); for (const [a, b, q, t] of [[230, X(2), u, EPHRAIM], [252, X(3), v, MANASSEH]]) trail((w) => [lerp(a, b, w), lerp(250, 194, w)], q, t, 0.55, 9, 1.2); eph(ex, ey, now, lerp(4.8, 6.6, u)); man(mx, my, now, 6.6); joseph(290, 240, now, 8);
    },
    names({ s, now }) {
      // 两块划好的地，一块站着大的、一块站着小的；后面再来的几点小光，分成两股，走进这两块地里
      const k = ramp(s, 0.4, 6); sky(0.8); dawn(0.3); hills(140, L, R, 0.8); earth(144, '#2f3f38', GREEN, 0.6);
      [[116, MANASSEH], [284, EPHRAIM]].forEach(([x, c], e) => { quad([[x - 60, 164], [x + 60, 164], [x + 72, 214], [x - 72, 214]], `rgba(${c},0.14)`, c, 1, 2); for (const [a, b] of [[-60, 164], [60, 164], [72, 214], [-72, 214]]) { shape([[x + a - 5, b + 2], [x + a - 4, b - 11, x + a, b - 12], [x + a + 4, b - 11, x + a + 5, b + 2]]); g.closePath(); fill('#8a8094'); ink('240,234,224', 1, 1); } longTent(x + 24, 188, 0.62, 0.9); (e ? eph : man)(x - 36, 182, now, 7);
        for (let n = 0; n < 3; n++) { const u = ease(cl(k * 1.4 - n * 0.16 - e * 0.08)), sx = 200 + (e ? 1 : -1) * (24 + n * 14), sy = 250 + (n % 2) * 6, tx = x + (n - 1) * 20, ty = 203, px = lerp(sx, tx, u), py = lerp(sy, ty, u); trail((q) => [lerp(sx, tx, q), lerp(sy, ty, q)], u, GOLD, 0.6, 9, 1.2); kin(px, py, 3.8, 1, SANDC); ring(px, py, 7, c, 0.9 * u, 1.1); } }); joseph(200, 232, now, 7);
    },
    rachel({ s, now }) {
      // 傍晚的路上，远处山头是伯利恒的几盏灯。淡粉的光慢慢灭成一圈；石头一块块垒成坟，橙金的光停在旁边，眼泪落下
      const k = ramp(s, 0.5, 3.6), b = ramp(s, 3, 7); sky(0.8); dawn(0.4 * (1 - 0.6 * k)); hills(150, L, R, 0.8); shape([[250, 156], [300, 122, 350, 118], [420, 120, 480, 156]]); g.closePath(); fill('#26364a'); ink(LAMP, 0.7, 1.1); village(350, 124, 0.9, 5, 60); earth(154, '#38343c', SANDC, 0.6); road([[L, 246], [120, 236, 220, 214], [300, 190, 344, 134]], 7); const x = 210, y = 196;
      haze(x, y, 60 * (1 - k), 40 * (1 - k), 0.9 * (1 - k), RACHEL); light(x, y, lerp(8, 5, k), RACHEL, 1 - k); ring(x, y, lerp(13, 7, k), RACHEL, 0.85, 1.4);
      [[-34, 0, 24, 14], [-11, 1, 24, 15], [13, 0, 25, 14], [35, 1, 20, 13], [-23, -13, 24, 13], [1, -14, 26, 14], [24, -13, 22, 12], [-10, -26, 24, 12], [13, -26, 22, 12], [2, -37, 22, 12]].forEach(([a, c, w, h], n) => { const e = ease(cl(b * 10 - n)); if (e <= 0) return; see(cl(e * 2), () => { const px = x + a, py = y + 28 + c - (1 - e) * 24; shape([[px - w / 2, py], [px - w * 0.56, py - h * 0.6, px - w * 0.3, py - h], [px + w * 0.1, py - h * 1.12, px + w * 0.38, py - h * 0.9], [px + w * 0.58, py - h * 0.5, px + w / 2, py]]); g.closePath(); fill(['#5a5468', '#645a68', '#4e4a60'][n % 3]); ink(STONE, 1, 1.2); }); });
      if (b > 0.9) haze(x, y, 70, 46, 0.5 * ramp(b, 0.9, 1), RACHEL); jacob(134, 210, now, lerp(9, 7.4, k)); tears(134, 214, now, k, 4, 26, 6); donkey(40, 226, 0.7, 0, 1); kin(84, 238, 4); kin(70, 246, 3.4);
    },
    who({ s, now }) {
      // 老人的眼睛昏花：面前罩着一层灰雾，雾里只有两团模糊的、分不清的淡光；他问话的弧线传过去
      const k = ramp(s, 0.3, 4.6); bed(now, 0.5); jacob(276, 158, now, 11, 1, 0); arcs(262, 158, now, JACOB, 1, 60, Math.PI, 0.45); for (const [x, y, c, r] of [[136, 196, MANASSEH, 9], [98, 202, EPHRAIM, 8]]) { light(x, y, r * lerp(0.7, 1, k), c, 0.85 - 0.5 * k); haze(x, y, 40, 34, 0.5 + 0.5 * k, c); } joseph(56, 180, now, 8, 1 - 0.55 * k); for (let n = 0; n < 11; n++) haze(lerp(-60, 50 + (n % 5) * 34, k) + Math.sin(now * 0.4 + n) * 8, 110 + (n * 31) % 130, 72, 34, 0.75 * k, '132,138,160');
    },
    bring({ s, now }) {
      // 约瑟领着两点光从门口走到床前；雾散开了，两点光清楚起来；老人的光往前倾
      const k = ramp(s, 0.4, 5.4); bed(now); for (let n = 0; n < 8; n++) haze(lerp(100 + (n % 4) * 34, -80 + n * 10, k), 120 + (n * 29) % 110, 70, 34, 0.6 * (1 - k), '132,138,160'); const x = lerp(70, 140, k); jacob(lerp(288, 256, k), lerp(156, 166, k), now, 11.5, 1, 0); trail((q) => [lerp(56, x, q), 248], 1, GOLD, 0.7, 14, 1.5); joseph(x - 36, 188, now, 8); man(x, 222, now, 7); eph(x + 24, 236, now, 5.6); arcs(x - 26, 184, now, GOLD, 1, 50, -0.15, 0.4);
    },
    hold({ s, now }) {
      // 近看：两点光靠进橙金的大光里，一左一右贴着；大光漫开，把两个孩子罩在里面
      const k = ramp(s, 0.3, 4), a = ramp(s, 3.2, 5.6); bed(now, 1); const x = 236, y = 150, d = lerp(92, 27, k), h = lerp(56, 6, k), e2 = lerp(92, -4, k), h2 = lerp(56, 27, k); haze(x, y, 140, 96, 0.8 + 0.3 * k, JACOB); light(x, y - 14, 19, JACOB, 1); light(x - d, y + h, 11, MANASSEH, 1); light(x + e2, y + h2, 9, EPHRAIM, 1); ring(x - d, y + h, 16, MANASSEH, 0.6 * (1 - a), 1.2); ring(x + e2, y + h2, 14, EPHRAIM, 0.6 * (1 - a), 1.2);
      haze(x, y, 110 * a, 86 * a, 0.9 * a, JACOB); joseph(92, 210, now, 8);
    },
    seen({ s, now }) {
      // 那些年他以为约瑟死了：天上只有一个灭了的空圈。空圈亮成金光，下面又添上两点，是约瑟的两个孩子
      const k = ramp(s, 0.6, 6.6), a = ramp(k, 0.25, 0.55), b = ramp(k, 0.6, 1); sky(1); hills(176, L, R, 0.8); earth(180, '#33343e', SANDC, 0.55); haze(80, 214, 80, 50, 0.7, JACOB); jacob(80, 214, now, 10); arcs(100, 206, now, JACOB, 1, 40, -0.4, 0.4); trail((q) => [lerp(104, 266, q), lerp(200, 124, q)], 1, JACOB, 0.7, 18, 1.5); haze(290, 104, 120 * a, 90 * a, a); if (a < 1) { ring(290, 104, 15, '190,200,226', 1 - a, 2); ring(290, 104, 22, '150,160,190', 0.6 * (1 - a), 1); } if (a > 0) joseph(290, 104, now, 14 * a, a);
      if (b > 0) { man(256, 166, now, 9 * b, b); eph(324, 166, now, 7.6 * b, b); haze(256, 166, 34, 26, b, MANASSEH); haze(324, 166, 34, 26, b, EPHRAIM); }
    },
    bow({ s, now }) {
      // 两个孩子从老人身边退到旁边；约瑟的金光低低地伏到地上，光圈压扁
      const k = ramp(s, 0.4, 4.8); bed(now); jacob(272, 158, now, 11, 1, 0); man(lerp(240, 116, k), lerp(186, 200, k), now, 7); eph(lerp(258, 88, k), lerp(192, 206, k), now, 5.6); const x = 184, y = lerp(176, 246, k); haze(x, y, 70, lerp(44, 20, k), 0.9); if (k < 0.5) joseph(x, y, now, 9, 1 - k * 2); light(x, y, 9, GOLD, 1); for (const r of [17, 27, 37]) { ell(x, y, r * lerp(1, 1.35, k), r * lerp(1, 0.22, k)); ink(GOLD, (0.95 - r * 0.018) * k, 1.3); }
    },
    place({ s, now }) {
      // 正面看：雅各在上。约瑟把大的领到画面左边（雅各的右手边），小的领到右边（雅各的左手边）；两串小光点直直往下、停在头顶上方，是照规矩手该落的地方
      const k = ramp(s, 0.4, 4.4), a = ramp(s, 3.6, 6.4); stage(now);
      hand(172, 122, M[0] + 4, M[1] - 34, a, 3.3, RIGHT, 0.8, now); hand(228, 122, E[0] - 4, E[1] - 34, a, 2.1, LEFT, 0.5, now); for (const [p, c, d] of [[M, MANASSEH, -1], [E, EPHRAIM, 1]]) trail((q) => [lerp(200 + d * 16, p[0], q), lerp(240, p[1] + 8, q)], k, c, 0.4, 8, 1.3); man(lerp(180, M[0], k), lerp(236, M[1], k), now, 8); eph(lerp(220, E[0], k), lerp(236, E[1], k), now, 6.4); joseph(200, 246, now, 7.6);
    },
    cross({ s, now }) {
      // 两串小光点从雅各两边走下来，却在中间交叉：亮的一串（右手）落到右边小的身上，暗的一串落到左边大的身上，落下的地方亮起一圈
      const c = ramp(s, 0, 4.6), a = ramp(s, 4.6, 6.8); g.save(); g.translate(200, 145); g.scale(1 + 0.55 * ramp(s, 0, 3), 1 + 0.55 * ramp(s, 0, 3)); g.translate(-200, -lerp(145, 178, ramp(s, 0, 3))); front(now, { c }); if (a > 0) ring(E[0], E[1], 29, RIGHT, 0.5 * a, 1); g.restore();
    },
    shepherd({ s, now }) {
      // 一条路上，一代跟着一代：亚伯拉罕（金）、以撒（蓝白）、雅各（橙金）赶着羊往前走，上面同一团没有样子的金光一路跟着
      const k = ramp(s, 0.2, 7.2), go = s < 7.2 ? now * 5 : 0, x = lerp(-10, 120, k); sky(1); hills(160, L, R, 0.9); earth(164, '#2f3b3a', GREEN, 0.5); for (let n = 0; n < 30; n++) H.plant('grass', L + n * 42, 186 + (n % 4) * 22, 0.7, now, n); road([[L, 234], [200, 230, R, 234]], 16); glory(lerp(110, 210, k), 66, 1, now, 64); haze(x + 90, 190, 210, 60, 0.5); trail((q) => [lerp(-40, x + 200, q), 246], 1, SANDC, 0.6, 36, 1.4);
      for (const [d, c] of [[200, GOLD], [132, ISAAC]]) { light(x + d, 222, 8, c, 1); for (const r of [14, 21]) ring(x + d, 222, r, c, 0.6, 1); } jacob(x + 60, 222, now, 9.4); for (const [d, e] of [[-26, 0], [-62, 6], [-98, -2], [16, 14]]) sheep(x + d, 244 + e, 0.72, go && go + d, 0);
    },
    many({ s, now }) {
      // 一团没有样子的光护着两个孩子；从这两点往外，小光一片片多起来，满地都是，数不清
      const k = ramp(s, 0.4, 7), f = 40 + k * 460; sky(1); hills(108, L, R, 0.8); earth(112, '#25343a', GREEN, 0.5); glory(200, 40, 1, now, 48); for (let n = 0; n < 900; n++) { const e = n % 2 ? 1 : -1, x = L + ((n * 0.61803) % 1) * (R - L) + (Q[n] - 0.5) * 30 + Math.sin(now * 0.7 + n) * 1.6, v = (n * 0.7548 + Q[(n * 7) % 900] * 0.12) % 1, y = 122 + v * v * 40 + v * 124, d = Math.hypot(x - 200, (y - 200) * 1.8), a = d < 24 ? 0 : cl((f - d) / 30); if (a <= 0.01) continue; const r = 1.4 + (y - 120) * 0.012; ell(x, y, r, r); fill(`rgba(${e > 0 ? EPHRAIM : MANASSEH},${0.95 * a})`); } haze(154, 200, 40, 26, 0.9, MANASSEH); haze(246, 200, 40, 26, 0.9, EPHRAIM); man(154, 200, now, 9); eph(246, 200, now, 7.6);
    },
    lift({ s, now }) {
      // 约瑟的金光走到右边，从下面托住亮的那一串，往左推，想把它挪到大的头上
      const k = ramp(s, 0.3, 2.4), u = ramp(s, 2.4, 6), tip = [lerp(E[0], 190, u), lerp(E[1], 196, u)]; front(now, { c: 1, tip, up: Math.sin(Math.PI * u) * 10, jo: [lerp(lerp(200, 300, k), 206, u), lerp(lerp(246, 226, k), 218, u)] });
    },
    know({ s, now }) {
      // 那一串光点自己稳稳地回到小的头上，更亮了；约瑟的金光退开，低下去
      const u = 1 - ramp(s, 0.6, 3.8), a = ramp(s, 3.4, 5.6), tip = [lerp(E[0], 190, u), lerp(E[1], 196, u)]; front(now, { c: 1, tip, jo: [lerp(200, 206, u), lerp(248, 218, u)] }); haze(E[0], E[1], 70 * a, 50 * a, a, RIGHT); if (a > 0) for (const r of [22, 31, 40]) ring(E[0], E[1], r, RIGHT, (1.2 - r * 0.02) * a, 1.6);
    },
    greater({ s, now }) {
      // 左边大的长成一片人家；右边小的长得更多，一座座村子接到天边，漫过了中间
      const k = ramp(s, 0.4, 7); sky(1); hills(112, L, R, 0.8); earth(116, '#2a3438', GREEN, 0.5);
      for (let m = 0; m < 5; m++) for (let n = -10; n < 18; n++) { const y = 138 + m * 28, x = 40 + n * 46 + (m % 2) * 22 + (Q[m * 32 + n + 10] - 0.5) * 12, z = 0.44 + m * 0.08, left = x < 134, d = Math.hypot(x - (left ? 70 : 280), (y - 208) * 1.6); if ((left && (d > 92 || x < -20)) || d < 34) continue; const a = left ? cl((k * 130 - d) / 24) : cl((k * 640 - d) / 40); if (a <= 0.01) continue; (n + m + 12) % 3 === 0 ? village(x, y, z * 1.2, 3, m * 9 + n + 12, a) : longTent(x, y, z * 0.8, 0.9, a); for (const e of [-9, 3, 11]) kin(x + e * z * 1.4, y + 7, 2.2 + z, a, left ? MANASSEH : EPHRAIM); }
      haze(70, 208, 50, 34, 0.8, MANASSEH); haze(280, 208, 80, 50, 1, EPHRAIM); man(70, 208, now, 9); eph(280, 208, now, lerp(7, 14, k));
    },
    first({ s, now }) {
      // 上面：大的在前、小的在后，换过来，小的走到前头。下面：后来的人家，父母的光对着孩子说话，每个孩子头上都落下这两种颜色
      const k = ramp(s, 0.4, 3.8), b = ramp(s, 3.2, 7); sky(1); hills(118, L, R, 0.8); earth(122, '#30323c', SANDC, 0.55); road([[L, 154], [200, 150, R, 154]], 13); const h = Math.sin(Math.PI * k) * 13, mx = lerp(236, 172, k), ex = lerp(172, 236, k); haze(ex, 150, 50, 28, 0.9, EPHRAIM); man(mx, 151 - h * 0.7, now, 8.4); eph(ex, 151 + h, now, lerp(6, 9, k)); trail((q) => [lerp(20, mx - 14, q), 151], 1, SANDC, 0.5, 14, 1.2);
      for (let n = -4; n < 8; n++) { const x = 66 + n * 90, d = Math.min(0.6, cl(Math.abs(n - 1.5) * 0.14 - 0.05)), a = ramp(b, d, d + 0.35); see(0.35 + 0.65 * a, () => home(x, 232, 0.6, { lit: a, stair: 0 })); kin(x - 18, 247, 5, 0.4 + 0.6 * a); kin(x + 14, 249, 3.6, 0.4 + 0.6 * a, SANDC); if (a > 0.3) { arcs(x - 16, 245, now + n * 0.2, LAMP, a, 18, 0, 0.5); light(x + 19, lerp(214, 238, a), 2.6, EPHRAIM, a); light(x + 9, lerp(210, 238, a), 2.6, MANASSEH, a); } }
    },
    back({ s, now }) {
      // 屋里的橙金光弱了，留在左边；一团没有样子的金光走在前面，约瑟和一大群光跟着，沿路往右，走向迦南的青山
      const k = ramp(s, 0.4, 7.2); sky(1); dawn(0.35 * k); hills(150, L, R, 0.6); earth(154, '#38353c', SANDC, 0.6); shape([[250, 156], [300, 114, 352, 108], [420, 104, 470, 128], [540, 96, 620, 156]]); g.closePath(); fill('#2c4c4c'); ink('140,200,170', 0.9, 1.3); for (const [x, y] of [[310, 140], [392, 134], [450, 140]]) H.oak(x, y, 0.24, now); village(356, 152, 0.8, 5, 30); home(44, 208, 0.8, { lit: 0.35 * (1 - 0.5 * k), stair: -1 }); haze(44, 220, 50, 30, 0.7, JACOB); jacob(44, 222, now, lerp(8, 6, k), lerp(1, 0.6, k), 0); road([[80, 232], [170, 250, 250, 222], [310, 198, 352, 158]], 8);
      const F = along([[80, 232], [160, 238], [240, 222], [300, 192], [346, 164]]), u = 0.2 + k * 0.66, [x, y] = F(u); glory(x + 16, y - 78, 1, now, 40); haze(x + 10, y - 26, 50, 60, 0.6); trail(F, u, GOLD, 0.7, 30, 1.6); for (let n = 26; n > 0; n--) { const v = u - 0.05 - n * 0.018; if (v < 0) continue; const [a, b] = F(v); kin(a, b + (Q[n] - 0.5) * 16, 3.1, 1, n === 4 ? MANASSEH : n === 6 ? EPHRAIM : n === 12 ? JUDAH : LAMP); } joseph(x, y, now, 7);
    },
    share({ s, now }) {
      // 迦南的山坡，兄弟们各有一块地；多出来的那一块亮成金色，归到约瑟名下；地边放着一把铜刀和一张弓
      const k = ramp(s, 0.5, 5.6); sky(0.7); dawn(0.35); for (const [x, w, h] of [[80, 280, 56], [330, 300, 66], [-170, 260, 50], [580, 300, 60], [-380, 240, 44], [800, 240, 50]]) { shape([[x - w / 2, 150], [x - w * 0.2, 150 - h * 0.95, x, 150 - h], [x + w * 0.22, 150 - h * 0.9, x + w / 2, 150]]); g.closePath(); fill('#294548'); ink('130,190,170', 0.8, 1.1); } earth(150, '#2f4038', GREEN, 0.6);
      for (let n = -2; n < 8; n++) { const x = 26 + n * 58; quad([[x - 24, 160], [x + 24, 160], [x + 26, 184], [x - 26, 184]], 'rgba(120,170,130,0.22)', LAMP, 0.7, 1.2); (n === 3 ? judah : H.bro)(x, 172, now, 4.2); } quad([[58, 200], [242, 200], [258, 252], [42, 252]], `rgba(${GOLD},${0.06 + 0.26 * k})`, GOLD, 0.3 + 0.7 * k, 1.2 + 1.6 * k); haze(150, 226, 130 * k, 50 * k, 0.8 * k); for (let n = 0; n < 24; n++) { if (Math.abs((n % 12) - 5.5) < 2) continue; H.plant('wheat', 62 + (n % 12) * 16 - Math.floor(n / 12) * 5, 220 + Math.floor(n / 12) * 26, 0.62 * (0.3 + 0.7 * k), now, n); } joseph(150, 222, now, 9);
      K.at(322, 246, -0.12, () => { path([[-34, -1], [-20, 0.5], [6, 0.5], [34, 4.5], [6, 8.5], [-20, 8.5], [-34, 10]]); g.closePath(); fill('#b9783e'); ink('255,214,150', 1, 1.4); seg(-30, 4.5, 38, 4.5, '255,226,170', 0.8, 1); for (const u of [-28, -23]) { ell(u, 4.5, 1.3, 1.3); fill('#ffe0a8'); } box(-52, 1, 20, 7, '#5a4030', WOOD, 1, 1.2); }); g.beginPath(); g.moveTo(278, 226); g.quadraticCurveTo(326, 184, 374, 226); ink(WOOD, 1, 3.4); seg(278, 226, 374, 226, LAMP, 0.9, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
