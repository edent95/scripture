// 《列王纪下》第 4 章故事版的画面：寡妇的油、书念妇人的儿子、锅里的毒、二十个饼。
// 光：以利沙 = 嫩绿，基哈西 = 杏橙，欠债的寡妇 = 浅紫，她的两个儿子与书念妇人的孩子 = 小的暖白，书念的妇人 = 淡粉，她丈夫 = 土黄，债主 = 红，先知的门徒 = 天蓝白。
// 孩子死 = 光熄成一圈，停在床沿正中稍上方；以利沙伏在孩子身上只画两点光靠近。器皿剖开画，看得见里面的油。
import { L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, ELISHA, GEHAZI, SHUNEM, SONS, STONE, WOOD, wonders } from './2kings-1.js';
const RND = (() => { const r = seeded(22004); return Array.from({ length: 900 }, () => r()); })(), WID = '206,180,250', BOY = '255,240,214', DEBT = '236,104,84', HUS = '216,186,130', RIM = '250,206,160', OIL = '#d9a13a';

export const BEATS = [
  { at: '现在债主来了', set: 'creditor', dur: 7.5, p: {} },
  { at: '只有一罐油', set: 'onejar', dur: 6.5, p: {} },
  { at: '要空的，不要少借', set: 'borrow', dur: 8, p: {} },
  { at: '儿子们把器皿递给她', set: 'pour', dur: 8, p: {} },
  { at: '再没有器皿了', set: 'stop', dur: 7, p: {} },
  { at: '去，把油卖了', set: 'sell', dur: 7.5, p: {} },
  { at: '以利沙路过书念', set: 'shunem', dur: 7.5, p: {} },
  { at: '给他在屋顶上砌一间', set: 'upper', dur: 8, p: {} },
  { at: '我住在我自己的族人中间', set: 'people', dur: 7.5, p: {} },
  { at: '她确实没有儿子', set: 'noson', dur: 6.5, p: {} },
  { at: '她站在门口', set: 'promise', dur: 7.5, p: {} },
  { at: '她生了一个儿子', set: 'born', dur: 8, p: {} },
  { at: '我的头！我的头', set: 'head', dur: 7.5, p: {} },
  { at: '仆人把他抱回母亲那里', set: 'noon', dur: 7.5, p: {} },
  { at: '把他放在以利沙的床上', set: 'laid', dur: 8, p: {} },
  { at: '她给驴备上鞍', set: 'saddle', dur: 7, p: {} },
  { at: '她来到迦密山', set: 'carmel', dur: 7.5, p: {} },
  { at: '就抓住以利沙的脚', set: 'feet', dur: 7, p: {} },
  { at: '我向我主求过儿子吗', set: 'asked', dur: 7, p: {} },
  { at: '叫基哈西拿着他的杖', set: 'staff', dur: 7, p: {} },
  { at: '以利沙就起来，跟着她去了', set: 'follow', dur: 7, p: {} },
  { at: '没有声音，也没有动静', set: 'nothing', dur: 7.5, p: {} },
  { at: '关上门，向耶和华祈祷', set: 'pray', dur: 7.5, p: {} },
  { at: '孩子的身体就暖了', set: 'warm', dur: 7, p: {} },
  { at: '孩子打了七个喷嚏', set: 'seven', dur: 8, p: {} },
  { at: '把你的儿子抱起来', set: 'pickup', dur: 7.5, p: {} },
  { at: '把大锅放上去', set: 'pot', dur: 7, p: {} },
  { at: '从一棵野藤上摘了', set: 'gourds', dur: 7.5, p: {} },
  { at: '锅里有致死的东西', set: 'death', dur: 7, p: {} },
  { at: '以利沙把面粉撒进锅里', set: 'flour', dur: 7.5, p: {} },
  { at: '有一个人从巴力沙利沙来', set: 'loaves', dur: 7.5, p: {} },
  { at: '放在一百个人面前', set: 'hundred', dur: 6.5, p: {} },
  { at: '他们吃了，还有剩下', set: 'left', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const W = wonders(K), { STAIR, above, box, cakeOn, curve, day, donkey, doorway, elisha, fade, fire, folks, gone, haze, house, hut, king, lamp, land, lit, mat, motes, one, prints, pts, road, say, section, shape, sheaf, sun, tears, vision, wheat, wild } = W;
  const geh = (x, y, r, now, a) => lit(x, y, r, now, GEHAZI, a), lady = (x, y, r, now, a) => lit(x, y, r, now, SHUNEM, a), boy = (x, y, r, now, a = 1) => { haze(x, y, r * 7, r * 6, 0.5 * a, BOY); one(x, y, BOY, r, a, now); };
  // ── 器皿：四种样子，剖开看得见油 ──
  const FORMS = [
    [[9, -46], [8, -39], [21, -28], [19, -8], [9, 0]], // 小口罐
    [[19, -34], [17, -29], [24, -18], [19, -5], [10, 0]], // 大口锅
    [[8, -56], [7, -46], [17, -34], [16, -10], [7, 0]], // 高罐
    [[25, -20], [23, -10], [12, 0]], // 碗
  ];
  const vessel = (kind, x, y, k, level = 0, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); const F = FORMS[kind], H = -F[0][1], P = (q) => { const [a0, b0] = F[0]; g.beginPath(); g.moveTo(-a0 * q, b0); g.lineTo(a0 * q, b0); for (let n = 1; n < F.length - 1; n++) g.quadraticCurveTo(F[n][0] * q, F[n][1], ((F[n][0] + F[n + 1][0]) / 2) * q, (F[n][1] + F[n + 1][1]) / 2); g.lineTo(F.at(-1)[0] * q, 0); g.lineTo(-F.at(-1)[0] * q, 0); for (let n = F.length - 2; n > 0; n--) g.quadraticCurveTo(-F[n][0] * q, F[n][1], (-(F[n][0] + F[n - 1][0]) / 2) * q, (F[n][1] + F[n - 1][1]) / 2); g.lineTo(-a0 * q, b0); g.closePath(); };
    P(1); fill(['#7c5236', '#6d4433', '#84603e', '#8a5a3a'][kind]); ink(RIM, 1, 1.7 / Math.max(0.7, k)); g.save(); P(0.74); g.clip(); box(-30, -H, 60, H - 3, '#140f1c'); if (level > 0.01) { const v = lerp(-3, -H * 0.86, level); box(-30, v, 60, 70, OIL); g.fillStyle = '#140f1c'; g.fillRect(-30, -3, 60, 6); seg(-30, v, 30, v, '255,232,150', 1, 2); } g.restore(); }));
  /** 屋里摆着的十四件器皿，按大小前后摆 */
  const POTS = Array.from({ length: 14 }, (_, n) => { const row = n < 7 ? 0 : 1, q = n % 7; return [n * 5 % 4, 26 + q * 58 + (row ? 24 : 0) + (RND[n] - 0.5) * 14, row ? 282 : 250, 0.92 + RND[n + 20] * 0.3 + row * 0.14]; });
  /** 屋顶小房间的近景：门在左边，床在右边。shut 门关上几成 */
  const chamber = (now, { shut = 0, warm = 0.5, dayK = 0 } = {}) => {
    hut(now, warm); doorway(58, 212, 56, 96, 0.55 * (1 - shut) * (0.4 + dayK)); if (shut > 0.01) { const w = 56 * shut; box(30, 117, w, 95, '#5a3f2a', WOOD, 1, 1.4); for (let n = 1; n < 5; n++) if (n * 11 < w) seg(30 + n * 11, 118, 30 + n * 11, 211, WOOD, 0.6, 1); if (shut > 0.6) for (const v of [140, 188]) box(32, v, w - 4, 6, '#7a5638', WOOD, 1, 0.9); }
    // 矮木床：绳编的面，平铺一张毯子，没有枕头
    for (const e of [236, 366]) { box(e, 220, 7, 34, '#5a3f2a', WOOD, 1, 1.1); } box(230, 218, 150, 9, '#7a5638', WOOD, 1, 1.3); shape([[232, 218], [234, 211, 246, 211], [306, 213, 366, 211], [377, 211, 378, 218]]); g.closePath(); fill('#4c5a78'); ink('190,206,240', 0.95, 1.2); seg(236, 215.5, 377, 215.5, '190,206,240', 0.5, 1); for (let n = 0; n < 12; n++) seg(240 + n * 11.4, 227, 245 + n * 11.4, 233, WOOD, 0.6, 1);
    // 桌子、凳子、灯
    seg(152, 204, 147, 250, WOOD, 1, 3); seg(194, 204, 199, 250, WOOD, 1, 3); seg(173, 204, 173, 246, WOOD, 0.8, 2.4); box(142, 198, 62, 7, '#7a5638', WOOD, 1, 1.3); lamp(173, 188, now, 1, 1.05);
    seg(112, 232, 108, 256, WOOD, 1, 2.8); seg(132, 232, 136, 256, WOOD, 1, 2.8); shape([[104, 229], [122, 236, 140, 229]]); ink(WOOD, 1, 4);
  };
  const BED = [306, 200];
  const staff = (x, y, len, rot, a = 1) => fade(a, () => at(x, y, rot, () => { shape([[-len / 2, 1], [0, -3, len / 2, 0]]); ink('244,206,150', 1, 5); shape([[-len / 2, 1], [0, -3, len / 2, 0]]); ink('120,82,52', 1, 2.8); }));
  /** 大陶锅架在三块石头上 */
  const cooker = (x, y, k, now, { hot = 1, bad = 0, soup = 1 } = {}) => { for (const e of [-1, 0, 1]) { const u = x + e * 40 * k; shape([[u - 13 * k, y], [u - 14 * k, y - 15 * k, u, y - 17 * k], [u + 14 * k, y - 14 * k, u + 13 * k, y]]); g.closePath(); fill('#4c465c'); ink(STONE, 1, 1.1); } fire(x + 18 * k, y + 2, 0.8 * k, now, hot); at(x, y - 15 * k, 0, () => { g.scale(k, k); shape([[-44, -58], [-40, -50, -52, -38], [-62, -10, -26, 0], [0, 5, 26, 0], [62, -10, 52, -38], [40, -50, 44, -58]]); g.closePath(); fill('#5c3a2c'); ink(RIM, 1, 1.8); ell(0, -58, 44, 8.5); fill('#2c1a16'); ink(RIM, 1, 1.4); ell(0, -57, 38 * soup, 6.4 * soup); fill(bad > 0.5 ? '#5c6a34' : '#b98242'); for (const e of [-1, 1]) { box(e * 50 - 6, -40, 12, 5, '#5c3a2c', RIM, 1, 1.2); } shape([[-52, -34], [0, -26, 52, -34]]); ink(RIM, 0.4, 1.1); }); };
  const steam = (x, y, now, a, c) => { for (let n = 0; n < 26; n++) { const q = (((now * 0.16 + RND[n + 60]) % 1) + 1) % 1; ell(x + (RND[n + 90] - 0.5) * 70 + Math.sin(q * 6 + n) * 10, y - q * 90, 6 + q * 9, 4 + q * 6); fill(`rgba(${c},${0.2 * a * Math.sin(Math.PI * q)})`); } };
  const grit = (x, y, k, a = 1) => { for (let n = 0; n < 9; n++) { const u = x + ((n * 3) % 9 - 4) * 6 * k, v = y - Math.floor(n / 3) * 4 * k; path([[u - 6 * k, v], [u - 3 * k, v - 5 * k], [u + 3 * k, v - 4 * k], [u + 6 * k, v]]); g.closePath(); g.globalAlpha = a; fill('#c6ccdc'); g.globalAlpha = 1; ink('255,255,255', a, 0.8); } };
  const sons = (P, now, a = 1, r = 5.4) => folks(P, now, { r, c: SONS, a });
  const LOAF = Array.from({ length: 20 }, (_, n) => [126 + (n % 7) * 25 + (RND[n + 130] - 0.5) * 8, 240 + Math.floor(n / 7) * 13 + (RND[n + 160] - 0.5) * 5]).sort((a, b) => a[1] - b[1]);
  const ears = (x, y, k) => { for (const e of [-12, 0, 12]) sheaf(x + e * k, y + Math.abs(e) * 0.2, 0.9 * k); };
  return {
    creditor({ now, s }) {
      day(0.35); wild(150); house(96, 224, 1.3, now, { lit: 0.5 }); const t = ramp(s, 2, 5.6), a = ramp(s, 0, 1.8); elisha(338, 232, 14, now); lit(lerp(214, 282, a), 238, 11.5, now, WID); say(290, 236, 0, now, WID, ramp(s, 1.4, 2.2), 26, 12, 0.4); boy(118, 246, 6.4, now); boy(142, 252, 6.4, now); lit(lerp(-60, 74, t), 250, 14, now, DEBT); for (let n = 0; n < 9; n++) { const q = n / 9; if (q < ramp(s, 5, 6.6)) { ell(lerp(88, 148, q), 268 + Math.sin(q * 3) * 3, 2, 1.7); fill(`rgba(${DEBT},0.95)`); } } vision(268, 98, 56, 38, ramp(s, 2, 3.4) * 0.96, () => { gone(252, 92, 8, SONS); W.rough(284, 118, 0.6); }); // 丈夫死了，债主要来带走两个孩子
    },
    onejar({ now, s }) {
      hut(now, 0.25); const t = ramp(s, 0, 2.4), k = ramp(s, 2.6, 5); lit(lerp(-30, 96, t), 218, 12.5, now, WID); boy(332, 232, 6.4, now); boy(356, 240, 6.4, now); haze(214, 226, 90, 70, 1.1 * k, '255,200,100'); vessel(0, 214, 262, 1.7, 0.82);
    },
    borrow({ now, s }) {
      day(0.55); land(140); for (const [x, y, k] of [[34, 176, 0.72], [150, 168, 0.66], [262, 170, 0.68], [372, 178, 0.74], [-90, 178, 0.8], [490, 180, 0.8]]) house(x, y, k, now, { lit: 0.8 }); W.ground(196, '#2c2a40'); house(196, 292, 0.01, now); const D = [[34, 190], [150, 182], [262, 184], [372, 192]], q = cl(s / 6.6) * 4, m = Math.min(3, Math.floor(q)), f = q - m; POTS.slice(0, 12).forEach(([kd, , , k], n) => { const src = D[n % 4], got = ramp(q, (n % 4) + 0.35 + Math.floor(n / 4) * 0.16, (n % 4) + 0.85 + Math.floor(n / 4) * 0.16), x = 96 + (n % 6) * 42 + (n > 5 ? 18 : 0), y = n > 5 ? 284 : 262; if (got > 0.01) vessel(kd, lerp(src[0], x, got), lerp(src[1], y, got), lerp(0.4, 0.8, got) * k, 0); }); const A = D[m], B = D[Math.min(3, m + 1)]; const bx = q >= 4 ? 330 : lerp(A[0], B[0], ramp(f, 0.55, 1)); lit(bx, 206, 9, now, WID); boy(bx - 18, 214, 5, now); boy(bx + 17, 216, 5, now);
    },
    pour({ now, s }) {
      hut(now, 0.6); const q = cl(s / 7.4) * 9.5, m = Math.min(9, Math.floor(q)), f = q - m; POTS.forEach(([kd, x, y, k], n) => vessel(kd, x, y + 6, k, n < m ? 1 : n === m ? f : 0)); const [kd, X, Y, k0] = POTS[m], top = Y + 6 + FORMS[kd][0][1] * k0; at(X + 34, top - 40, -1.0, () => vessel(0, 0, 0, 0.95, 0.7)); for (let n = -1; n <= 1; n++) { shape([[X + 4 + n, top - 50], [X - 2 + n, top - 40, X + n, top + 26 * (1 - f)]]); ink('255,206,104', 0.95, 2.2); } haze(X, top - 20, 60, 50, 0.7, '255,200,100'); lit(cl(X + 74, 60, 360), 160, 11, now, WID); const b = cl(X + 118, 40, 384); boy(b - 230 < 20 ? b + 0 : b - 200, 190, 6.4, now); boy(b, 196 + Math.sin(now * 2) * 2, 6.4, now);
    },
    stop({ now, s }) {
      hut(now, 0.75); POTS.forEach(([kd, x, y, k]) => vessel(kd, x, y + 6, k, 1)); haze(200, 240, 230, 60, 0.5, '255,200,100'); const e = ramp(s, 2.2, 3.4); { const m = ramp(s, 3.4, 4.8); at(lerp(222, 262, m), lerp(150, 176, m), -1.0 + m, () => vessel(0, 0, 18, 1.05, 0.5)); } if (e < 1) for (let n = -1; n <= 1; n++) { shape([[186 + n, 146 + e * 50], [181 + n, 158 + e * 40, 183 + n, 208]]); ink('255,206,104', 1 - e, 2.2); } if (s > 3) { const q = cl((s - 3) / 1.2); ell(184, lerp(150, 210, q * q), 3, 4.4); fill(`rgba(255,206,104,${1 - ramp(s, 4, 4.3)})`); } lit(290, 152, 12, now, WID); say(272, 150, Math.PI + 0.3, now, WID, 0, 30); say(288, 158, 0.4, now, WID, ramp(s, 0.4, 1.2) * (1 - ramp(s, 1.8, 2.4)), 40, 14, 0.4); boy(360, 184, 6.6, now); boy(334, 196, 6.6, now); say(352, 178, Math.PI + 0.3, now, BOY, ramp(s, 2, 2.8) * (1 - ramp(s, 5.6, 6.6)), 36, 12, 0.4);
    },
    sell({ now, s }) {
      day(0.55); land(146); W.town(300, 196, 0.9, now, 0.7); W.ground(204, '#2c2a40'); const t = ramp(s, 0.4, 3), k = ramp(s, 3.4, 6); for (let n = 0; n < 6; n++) vessel(POTS[n][0], lerp(80 + n * 22, 262 + n * 20, t), 236 + (n % 2) * 12, 0.72, 1); for (let n = 0; n < 4; n++) vessel(POTS[n + 6][0], 34 + n * 27, 280, 0.8, 1); grit(lerp(290, 176, t), 262, 1.1, t); folks(pts(7, 330, 218, 52, 7, 4), now, { r: 5.6 }); lit(118, 228, 12, now, WID); boy(86, 246, 6.6, now); boy(142, 252, 6.6, now); lit(lerp(214, 470, k), 250, 13, now, DEBT, 1 - 0.3 * k); if (k > 0.02) grit(lerp(200, 446, k), 274, 0.7, 1 - 0.4 * k);
    },
    shunem({ now, s }) {
      day(0.6); land(148); W.far(148); house(276, 214, 1.7, now, { lit: 0.9 }); const P = curve([-80, 264], [30, 276], [120, 262], [196, 244]); road(curve([-200, 262], [80, 292], [260, 296], [R, 262]), 28, 28, 0.7); const n3 = cl(s / 6.4) * 3, m = Math.min(2, Math.floor(n3)), f = n3 - m, t = m === 2 ? ramp(f, 0, 0.8) : Math.sin(f * Math.PI); for (let n = 0; n <= m; n++) prints((q) => { const [x, y] = P(q); return [x, y + (n - 1) * 9]; }, n < m ? 1 : t, ELISHA, 1.1, 0.07); const [x, y] = P(t); mat(248, 266, 108); for (const [a, b] of [[214, 254], [240, 260], [266, 254]]) cakeOn(a, b, 11); vessel(0, 288, 266, 0.62, 0); elisha(x, y - 12, 12.5, now); const [u, v] = P(cl(t - 0.14)); geh(u - 6, v - 2, 9, now); lady(286, 226, 12, now); say(280, 226, Math.PI, now, SHUNEM, ramp(s, 0.4, 1.2) * (1 - ramp(s, 5, 6)), 44, 14, 0.4);
    },
    upper({ now, s }) {
      const A = (n) => ramp(s, 1.4 + n * 1.2, 2.4 + n * 1.2); section(now, { lamp: 0.8, up: 0.3 + 0.9 * A(3), dayK: 0.35 }); const d = (n) => (1 - A(n)) * -26; fade(A(0), () => at(322, 126 + d(0), 0, () => { box(-38, -17, 76, 5, '#7a5638', WOOD, 1, 1.1); box(-36, -21, 72, 4, '#4c5a78', '190,206,240', 1, 1); for (const e of [-34, 30]) box(e, -12, 4, 12, '#5a3f2a', WOOD, 1, 0.9); })); fade(A(1), () => at(258, 126 + d(1), 0, () => { box(-14, -20, 28, 4, '#7a5638', WOOD, 1, 1.1); seg(-10, -16, -12, 0, WOOD, 1, 2); seg(10, -16, 12, 0, WOOD, 1, 2); })); fade(A(2), () => at(230, 126 + d(2), 0, () => { shape([[-9, -13], [0, -9, 9, -13]]); ink(WOOD, 1, 3); seg(-6, -10, -8, 0, WOOD, 1, 2); seg(6, -10, 8, 0, WOOD, 1, 2); })); if (A(3) > 0.02) lamp(258, 100, now, A(3), 0.95); lady(228, 206, 11, now); lit(262, 212, 11, now, HUS); say(236, 204, 0, now, SHUNEM, ramp(s, 0.2, 1) * (1 - ramp(s, 1.6, 2.2)), 18, 8, 0.4); vessel(0, 330, 230, 0.8, 0); vessel(2, 352, 230, 0.7, 0);
    },
    people({ now, s }) {
      chamber(now, { dayK: 0.7 }); elisha(...BED, 13, now); geh(214, 236, 9, now); const t = ramp(s, 0, 2); lady(lerp(40, 104, t), 208, 12, now); say(112, 206, 0, now, SHUNEM, ramp(s, 3.6, 4.4) * (1 - ramp(s, 6, 7)), 44, 14, 0.4); const a = ramp(s, 1.6, 2.4), k = ramp(s, 3.8, 5.4); vision(196, 96, 112, 56, a, () => { fade(1 - k, () => { W.crown(196, 74, 2.2); W.spear(168, 128, 52, 1, 0.12); W.shield(222, 104, 0.9); }); fade(k, () => { house(150, 116, 0.42, now); house(240, 118, 0.42, now); folks(pts(16, 196, 124, 62, 13, 5), now, { r: 4.6, c: '240,214,180' }); lady(196, 120, 8, now, k); }); });
    },
    noson({ now, s }) {
      chamber(now, { dayK: 0.7 }); elisha(...BED, 13, now); geh(lerp(214, 226, ramp(s, 0, 1)), 236, 10.5, now); say(236, 232, -0.35, now, GEHAZI, ramp(s, 0.4, 1.2), 40, 14, 0.4); const k = ramp(s, 2.6, 5); vision(150, 98, 112, 60, ramp(s, 0.8, 2), () => { mat(150, 142, 58); haze(92, 112, 40, 30, 0.6, SHUNEM); lady(92, 112, 9, now); lit(212, 116, lerp(9, 7, k), now, HUS, 1 - 0.55 * k); haze(150, 128, 34, 18, 0.35 * k, BOY); }); // 中间的小席子空着
    },
    promise({ now, s }) {
      chamber(now, { dayK: 1, warm: 0.6 }); const b = ramp(s, 4.6, 6.4); elisha(...BED, 13, now); geh(214, 240, 8.5, now, 0.7); lady(lerp(58, 50, b), 190, 12.5, now); say(294, 196, Math.PI, now, ELISHA, ramp(s, 0.3, 1.1) * (1 - ramp(s, 3.6, 4.4)), 80, 18, 0.35); vision(176, 98, 84, 54, ramp(s, 1.2, 2.6), () => { const k = ramp(s, 2.4, 4.2); lady(168, 102, 12, now); boy(lerp(222, 190, k), lerp(64, 112, k), 6, now, k); haze(178, 106, 50, 34, 0.8 * k, SHUNEM); }); say(66, 190, 0, now, SHUNEM, ramp(s, 4.6, 5.4), 40, 14, 0.4);
    },
    born({ now, s }) {
      const t = cl(s / 5.6), k = ramp(s, 5, 7); day(0.55); land(148); W.far(148); sun(lerp(-20, 330, (t * 2) % 1 || (t >= 1 ? 1 : 0)), 96 - Math.sin(((t * 2) % 1) * Math.PI) * 58, 12, now); house(200, 214, 1.7, now, { lit: 1 }); const grow = ramp(t, 0.1, 0.95); W.ground(222, '#33303c'); for (let n = 0; n < 170; n++) { const x = L + RND[n + 200] * (R - L), y = 236 + RND[n + 380] * 58, h = 26 * grow * (0.7 + RND[n] * 0.5); if (Math.abs(x - 200) < 62 && y < 262) continue; shape([[x, y], [x + 1, y - h * 0.6, x + 3 + Math.sin(now + n) * 1.4, y - h]]); ink(t > 0.7 ? '240,200,110' : '140,206,140', 0.95, 1.4); if (t > 0.7) { ell(x + 3, y - h, 1.8, 4); fill('rgba(250,210,120,0.95)'); } } haze(200, 214, 90, 60, 0.9 * k, BOY); lady(188, 222, 12, now); boy(216, 230, lerp(1, 7, k), now, k);
    },
    head({ now, s }) {
      day(0.85); land(146); W.far(146); sun(240, 40, 16, now); haze(240, 60, 200, 90, 0.6); W.ground(170, '#3a3334'); wheat(176, 110, now, { n: 240 }); W.ground(262, '#3a3334', 0.01); for (const [x, y] of [[40, 270], [84, 282], [330, 276], [372, 262]]) sheaf(x, y, 1.7); folks(pts(9, 330, 216, 46, 20, 5), now, { r: 6 }); lit(236, 222, 12.5, now, HUS); const t = ramp(s, 0, 2.8), k = ramp(s, 3, 5.6), x = lerp(-40, 184, t); ell(x, 262, 44, 22); fill('rgba(40,32,44,0.75)'); boy(x + Math.sin(s * 8) * 2 * k * (1 - ramp(s, 6, 7)), lerp(238, 252, k), 9.5, now, 1 - 0.4 * k); say(x + 4, 240, -0.3, now, BOY, ramp(s, 2.8, 3.6), 30, 12, 0.45); haze(x, 246, 70, 40, 1.5 * k, '236,110,80');
    },
    noon({ now, s }) {
      hut(now, 0.4); { const m = ramp(s, 0, 4.5), u = lerp(20, 206, m); path([[285, 80], [309, 82], [311, 100], [283, 99]]); g.closePath(); fill(m > 0.5 ? '#ffe9bc' : '#c9b48e'); ink(WOOD, 1, 1.6); g.fillStyle = `rgba(255,224,160,${0.07 + 0.09 * m})`; path([[284, 99], [310, 99], [u + 74, 278], [u, 278]]); g.closePath(); g.fill(); ell(u + 37, 276, 40, 5); fill(`rgba(255,232,180,${0.3 + 0.3 * m})`); } const t = ramp(s, 0, 2), k = ramp(s, 3, 6.2); mat(196, 252, 120); lit(lerp(-20, 60, t) - 70 * ramp(s, 2.4, 4), 240, 8, now, LAMP, 1 - ramp(s, 3, 4)); lady(178, 214, 14, now, 1 - 0.25 * k); if (k < 0.98) boy(lerp(20, 206, t), lerp(236, 226, t), lerp(8, 3, k), now, 1 - k); if (k > 0.6) gone(206, 226, 7, BOY, (k - 0.6) * 2.5); tears(182, 226, 256, now, ramp(s, 5.6, 7));
    },
    laid({ now, s }) {
      section(now, { lamp: 0.4, up: 0.45, dayK: 0.4 }); at(322, 126, 0, () => { box(-38, -17, 76, 5, '#7a5638', WOOD, 1, 1.1); box(-36, -21, 72, 4, '#4c5a78', '190,206,240', 1, 1); for (const e of [-34, 30]) box(e, -12, 4, 12, '#5a3f2a', WOOD, 1, 0.9); }); at(258, 126, 0, () => { box(-14, -20, 28, 4, '#7a5638', WOOD, 1, 1.1); seg(-10, -16, -12, 0, WOOD, 1, 2); seg(10, -16, 12, 0, WOOD, 1, 2); }); const a = ramp(s, 0, 0.8), t = ramp(s, 0.8, 3), b = ramp(s, 3, 4.2), c = ramp(s, 4.8, 6), d = ramp(s, 6, 7.4); let [x, y] = STAIR(t); y -= 13; if (a < 1) { x = lerp(120, 70, a); y = 222; } if (b > 0) { x = lerp(158, 290, b); y = lerp(119, 112, b); } if (c > 0) { x = lerp(290, 180, c); y = 114; } if (d > 0) { const Q = STAIR(1 - d); x = d < 0.1 ? 172 : Q[0]; y = Q[1] - 13; } lady(x, y, 10, now); const put = b >= 1; gone(put ? 322 : x + 15, put ? 95 : y - 2, 5.6, BOY); if (c >= 1) { const w = ramp(s, 6, 6.6); box(204, 84, 10, 48, `rgba(122,86,56,${w})`, WOOD, w, 1.4); }
    },
    saddle({ now, s }) {
      day(0.6); land(148); W.far(148); house(80, 222, 1.5, now, { lit: 0.6 }); road(curve([80, 262], [200, 284], [360, 280], [R, 232]), 30, 26, 0.75); const a = ramp(s, 0, 1.4), t = ramp(s, 3.6, 6.8), X = lerp(196, 316, t); lit(40, 246, 12, now, HUS); say(50, 244, 0, now, HUS, a * (1 - ramp(s, 2, 2.8)), 44, 14, 0.4); donkey(X, 270, 1.15, 1, now, { walk: t > 0.01 && t < 1 ? 1 : 0 }); shape([[X - 22, 234], [X - 2, 228, X + 14, 235], [X + 16, 250], [X - 2, 254, X - 22, 249]]); g.closePath(); g.globalAlpha = ramp(s, 1.4, 2.8); fill('#8a4a4e'); ink(SHUNEM, 1, 1.3); g.globalAlpha = 1; lady(lerp(140, X - 44, ramp(s, 1.6, 3)), 238, 12.5, now); lit(X - 74, 262, 7.5, now, LAMP); if (t > 0.05) W.dust(X - 60, 280, 60, now, 0.8);
    },
    carmel({ now, s }) {
      day(0.5); W.carmel(now, { y: 206, k: 1, green: 1 }); const P = curve([430, 286], [330, 282], [270, 226], [236, 170]), t = ramp(s, 0, 5.4), [x, y] = P(t * 0.62); prints(P, t * 0.62, SHUNEM, 1.1, 0.06); donkey(x + 10, y + 6, 0.62, -1, now, { walk: t < 1 ? 1 : 0 }); lady(x - 16, y - 20, 10, now); elisha(196, 106, 13, now); const k = ramp(s, 1.6, 4.4), G = P(lerp(1, 0.74, k)); geh(k < 0.02 ? 226 : G[0] - 6, k < 0.02 ? 118 : G[1] - 8, 9, now); say(G[0] + 6, G[1] - 8, 0.7, now, GEHAZI, ramp(s, 4.6, 5.4), 26, 10, 0.4);
    },
    feet({ now, s }) {
      day(0.45); W.coast(now, 150); W.ground(178, '#25423f'); W.tufts(190, 100, now, 70, '150,206,166'); elisha(206, 206, 15, now); const t = ramp(s, 0, 2.4), a = ramp(s, 2, 3.4), b = ramp(s, 4, 5.4); lady(lerp(420, 232, t), lerp(214, 246, t), 12, now); haze(222, 252, 70, 20, 1.1 * t, SHUNEM); geh(lerp(96, 176, a) - 62 * b + 60 * 0, 236, 11, now); say(194, 206, Math.PI - 0.4, now, ELISHA, ramp(s, 4, 4.8), 44, 16, 0.4); tears(236, 258, 284, now, t);
    },
    asked({ now, s }) {
      day(0.3); W.coast(now, 150); W.ground(178, '#25423f'); W.tufts(190, 100, now, 70, '150,206,166'); elisha(116, 220, 14, now, 0.9); lady(270, 236, 13, now); say(260, 232, Math.PI, now, SHUNEM, ramp(s, 0.2, 1), 78, 18, 0.4); tears(270, 248, 284, now, 1); const k = ramp(s, 3, 5.6); vision(226, 92, 100, 52, ramp(s, 0.8, 2.2), () => { lady(196, 92, 11, now, 1 - 0.35 * k); haze(222, 100, 50, 34, 0.8 * (1 - k), BOY); if (k < 0.98) boy(236, 100, lerp(8, 3, k), now, 1 - k); if (k > 0.5) gone(236, 100, 7, BOY, (k - 0.5) * 2); });
    },
    staff({ now, s }) {
      day(0.55); wild(150); const P = curve([110, 236], [200, 262], [290, 254], [420, 200]); road(P, 34, 14, 0.85); W.town(380, 172, 0.42, now, 0.7); const h = ramp(s, 0, 1.8), t = ramp(s, 2, 6.6); elisha(56, 222, 14, now); lady(30, 254, 11, now); const [x, y] = P(t * 0.8); geh(x + 2, y - 10, 11, now); staff(lerp(74, x + 22, h), lerp(224, y - 2, h), 54, -1.1 + 0.2 * Math.sin(s * 5) * (t < 1 && t > 0 ? 1 : 0)); prints(P, t * 0.8, GEHAZI, 1.1, 0.06); for (const [q, o] of [[0.4, 26], [0.6, 24]]) { const [a, b] = P(q); lit(a + 4, b + o, 7.5, now, LAMP, 0.85); } // 路上遇见的人，不停下来问安
    },
    follow({ now, s }) {
      day(0.4); wild(150); haze(80, 130, 160, 60, 0.7, '255,170,110'); W.town(388, 176, 0.5, now, 0.8); const P = curve([-60, 262], [80, 236], [220, 276], [400, 212]); road(P, 36, 18, 0.85); const t = ramp(s, 1.6, 6.8), q = lerp(0.24, 0.72, t), [x, y] = P(q), [u, v] = P(q - 0.1); prints(P, q, SHUNEM, 1.1, 0.05); lady(x, y - 10, 12.5, now); elisha(u, lerp(v + 6, v - 8, ramp(s, 0.6, 1.8)), 13.5, now); say(x - 12, y - 8, Math.PI, now, SHUNEM, ramp(s, 0, 0.6) * (1 - ramp(s, 1.4, 2)), 24, 10, 0.4); const [a, b] = P(q - 0.24); donkey(a, b + 6, 0.62, 1, now, { walk: t > 0 && t < 1 ? 1 : 0 });
    },
    nothing({ now, s }) {
      chamber(now, { dayK: 0.6, warm: 0.25 }); const t = ramp(s, 0, 1.8), k = ramp(s, 2, 3), b = ramp(s, 5, 7); gone(BED[0], BED[1] + 3, 7.4, BOY); staff(lerp(230, 306, k), lerp(170, 212, k), 58, lerp(-1, -0.12, k)); geh(lerp(lerp(40, 236, t), 76, b), lerp(212, 190 + 20 * (1 - b), t), 11.5, now); if (b > 0.2) prints((q) => [lerp(226, 80, q), 262], b, GEHAZI, 1.1, 0.1);
    },
    pray({ now, s }) {
      const c = ramp(s, 1.6, 3); chamber(now, { shut: c, dayK: 0.6, warm: 0.3 }); gone(BED[0], BED[1] + 3, 7.4, BOY); staff(300, 268, 62, -0.08); const t = ramp(s, 0, 1.6), x = lerp(40, 118, t); elisha(x, lerp(206, 200, t), 14, now); motes(x, 192, 16, 170, -Math.PI * 0.8, -Math.PI * 0.2, now, ramp(s, 3.2, 4.8), { n: 40, flow: 0.08 }); above(200, 0.4 * ramp(s, 5, 7), now, -90);
    },
    warm({ now, s }) {
      chamber(now, { shut: 1, warm: 0.4 }); const t = ramp(s, 0, 3), k = ramp(s, 3, 6); const x = lerp(150, BED[0] - 16, t), y = lerp(206, BED[1] - 9, t); haze(BED[0], BED[1] - 4, 80, 56, 1.2 * k, '255,170,110'); ell(BED[0], BED[1] - 4, 7.4, 7.4); fill(`rgba(255,170,110,${0.6 * k})`); gone(BED[0], BED[1] + 3, 7.4, BOY); elisha(x, y, 13.5, now);
    },
    seven({ now, s }) {
      const a = cl(s / 2.6), t = ramp(s, 2.6, 3.8), k = ramp(s, 4.4, 7); chamber(now, { shut: 1, warm: 0.5 + 0.5 * k }); prints((q) => [118 + Math.sin(q * Math.PI) * 90, 270 - q * 6], a, ELISHA, 1.1, 0.07); const x = s < 2.6 ? 118 + Math.sin(a * Math.PI) * 90 : lerp(118, BED[0] - 30, t) - 30 * ramp(s, 5, 7), y = s < 2.6 ? 224 : lerp(224, BED[1] - 6, t); haze(BED[0], BED[1] - 4, 100, 70, 0.7 + 0.8 * k, '255,196,130'); if (k < 0.5) gone(BED[0], BED[1] + 3, 7.4, BOY, 1 - k * 2); boy(BED[0], BED[1], lerp(3, 10, k), now, k); for (let n = 0; n < 7; n++) { const q = cl((s - 4.2 - n * 0.36) / 0.5); if (q > 0) { const X = BED[0] - 48 + n * 17, Y = BED[1] - 36 - (n % 2) * 9; ell(lerp(BED[0], X, q), lerp(BED[1] - 6, Y, q), 4.2 * q, 3.4 * q); fill(`rgba(${BOY},0.75)`); for (const e of [-1, 0, 1]) seg(X + e * 5, Y - 7 * q, X + e * 8, Y - 12 * q, BOY, 0.8 * q, 1.2); } } elisha(x, y, 13, now);
    },
    pickup({ now, s }) {
      chamber(now, { dayK: 1, warm: 0.9 }); const a = ramp(s, 0, 2), b = ramp(s, 2.2, 3.2), c = ramp(s, 3.4, 4.8), d = ramp(s, 5, 7), bx = lerp(BED[0], lerp(212, 74, d), c), by = lerp(BED[1], lerp(232, 202, d), c); elisha(252, 196, 13, now); geh(130, 262, 8, now, 0.7 * (1 - d)); haze(226, 250, 50, 14, b * (1 - c), SHUNEM); lady(lerp(lerp(40, 226, a), 50, d), lerp(lerp(lerp(196, 214, a), 238, b * (1 - c)), 190, d), 12.5, now); boy(bx, by, 9, now); haze(lerp(226, 56, d), 210, 80, 60, 0.8 * c, SHUNEM);
    },
    pot({ now, s }) {
      day(0.4); W.dry(150, now, 1.4); land(150); for (let n = 0; n < 24; n++) { const x = L + RND[n + 420] * (R - L), y = 170 + RND[n + 450] * 110; path([[x, y], [x + 12, y + 4], [x + 24, y - 1], [x + 36, y + 4]]); ink('18,12,20', 0.8, 1.4); } const t = ramp(s, 0.4, 2.4); sons(pts(16, 80, 236, 62, 32, 5), now, 0.75); sons(pts(14, 336, 240, 54, 30, 8), now, 0.75); at(0, -90 * (1 - t), 0, () => cooker(206, 272, 1.25, now, { hot: 0, soup: ramp(s, 3, 4.6) })); if (s > 2.6) { fire(228, 274, 1, now, ramp(s, 2.6, 4)); } steam(206, 176, now, ramp(s, 4.4, 6), '230,230,240'); elisha(300, 156, 13, now); say(292, 164, 2.6, now, ELISHA, ramp(s, 0, 0.6) * (1 - ramp(s, 1.2, 2)), 22, 12, 0.4);
    },
    gourds({ now, s }) {
      day(0.55); W.dry(150, now, 1); land(150); W.tufts(180, 110, now, 40, '140,170,120'); const V = curve([-60, 250], [20, 206], [90, 268], [196, 232]); { g.beginPath(); for (let n = 0; n <= 30; n++) g.lineTo(...V(n / 30)); ink('120,176,110', 1, 3); } for (let n = 0; n < 15; n++) { const [x, y] = V(n / 14), e = n % 2 ? 1 : -1; shape([[x, y], [x + 4, y + e * 12, x + 15, y + e * 13], [x + 20, y + e * 7, x + 13, y + e * 2], [x + 6, y, x, y]]); g.closePath(); fill('#2f5c40'); ink('150,206,140', 0.9, 1.1); } cooker(318, 268, 0.95, now, {}); steam(318, 192, now, 0.8, '230,230,240'); for (let n = 0; n < 9; n++) { const [x, y] = V(0.12 + n * 0.1), q = ramp(s, 0.8 + n * 0.3, 1.8 + n * 0.3), w = ramp(s, 4.2 + n * 0.2, 5.2 + n * 0.2), X = lerp(x + 4, 212 + (n % 3) * 11, q), Y = lerp(y + (n % 2 ? 12 : -10), 262 - Math.floor(n / 3) * 8, q), U = lerp(X, 300 + (n % 4) * 11, w), Z = lerp(Y, 205, w) - Math.sin(w * Math.PI) * 46; if (w < 0.98) { ell(U, Z, 8, 7); fill('#8fa83e'); ink('226,240,150', 1, 1.3); for (const e of [-3, 0, 3]) seg(U + e, Z - 6, U + e * 1.2, Z + 6, '70,96,40', 0.8, 0.9); } } { const c = 1 - ramp(s, 5.8, 6.8); shape([[196, 262], [222, 276, 250, 262], [242, 280, 222, 280], [202, 280, 196, 262]]); g.closePath(); g.globalAlpha = 0.35 + 0.65 * c; fill('#40567a'); ink(SONS, 1, 1.3); g.globalAlpha = 1; } lit(lerp(60, 224, ramp(s, 0.6, 3.6)), lerp(196, 224, ramp(s, 0.6, 3.6)), 11, now, SONS);
    },
    death({ now, s }) {
      day(0.3); W.dry(150, now, 1.4); land(150); const t = ramp(s, 1.6, 3.4); cooker(200, 272, 1.2, now, { bad: t }); steam(200, 180, now, 0.6 + t, t > 0.4 ? '140,176,70' : '230,230,240'); haze(200, 190, 130, 80, 0.8 * t, '130,170,60'); for (const [x, y, e] of [[92, 262, 1], [130, 284, 1], [282, 286, -1], [322, 262, -1]]) at(x, y, 1.1 * e * ramp(s, 2.4, 3.6), () => W.bowl(0, 0, 0.72, 0)); const P = (cx) => pts(13, cx, 232, 50, 30, 5); sons(P(82).map(([x, y]) => [lerp(x + 26, x - 26, t), y]), now, 1 - 0.3 * t); sons(P(326).map(([x, y]) => [lerp(x - 26, x + 26, t), y]), now, 1 - 0.3 * t); elisha(306, 152, 13, now); for (const [x, d] of [[96, -0.6], [306, Math.PI + 0.6]]) say(x, 206, d, now, SONS, ramp(s, 3, 4), 54, 18, 0.4);
    },
    flour({ now, s }) {
      day(0.4); W.dry(150, now, 1.2); land(150); const f = ramp(s, 0.6, 1.4) * (1 - ramp(s, 4, 5)), k = ramp(s, 3, 5); cooker(200, 272, 1.2, now, { bad: 1 - k }); haze(200, 190, 130, 80, 0.8 * (1 - k), '130,170,60'); haze(200, 190, 150, 90, 0.8 * k); steam(200, 180, now, 0.9, k > 0.5 ? '244,232,210' : '140,176,70'); elisha(272, 104, 13, now); { const r = ramp(s, 0.2, 1) * (1 - ramp(s, 4.6, 5.6)); at(244, 112, -1.1 * r, () => W.bowl(0, 10, 0.8, 0)); } for (let n = 0; n < 90; n++) { const q = (((now * 0.8 + RND[n + 480]) % 1) + 1) % 1; ell(lerp(228, 200, q) + (RND[n + 580] - 0.5) * lerp(6, 44, q), lerp(116, 186, q), 1.7, 1.5); fill(`rgba(255,250,236,${f})`); } for (const [x, y] of [[92, 262], [130, 284], [282, 286], [322, 262]]) { W.bowl(x, y, 0.72, 0); ell(x, y - 7.6 * 0.72, 8 * k, 2 * k); fill('#d9a45c'); } const P = (cx) => pts(13, cx, 232, 50, 30, 5), b = ramp(s, 5, 7); sons(P(82).map(([x, y]) => [lerp(x - 26, x + 14, b), y]), now, 0.7 + 0.3 * k); sons(P(326).map(([x, y]) => [lerp(x + 26, x - 14, b), y]), now, 0.7 + 0.3 * k);
    },
    loaves({ now, s }) {
      day(0.55); wild(150); const t = ramp(s, 0, 2.2); mat(204, 274, 220); elisha(360, 226, 14, now); donkey(lerp(-100, 48, t), 262, 1.1, 1, now, { walk: t < 1 ? 1 : 0 }); { const x = lerp(-100, 48, t); W.sack(x - 8, 230, 0.8); } lit(lerp(-50, 108, t), 226, 11.5, now, '240,214,150'); LOAF.forEach(([x, y], n) => { const q = ramp(s, 2.2 + n * 0.14, 2.9 + n * 0.14); if (q > 0.01) cakeOn(lerp(56, x, q), lerp(226, y, q) - Math.sin(q * Math.PI) * 26, 12.5); }); fade(ramp(s, 5.2, 6.2), () => ears(318, 276, 1.3)); say(350, 224, Math.PI, now, ELISHA, ramp(s, 5.8, 6.6), 50, 16, 0.4);
    },
    hundred({ now, s }) {
      day(0.45); wild(110); W.town(200, 0, 0.01, now); const t = ramp(s, 0.4, 5); for (let n = 0; n < 100; n++) { const row = Math.floor(n / 25), k = cl(t * 1.5 - row * 0.12 - RND[n + 700] * 0.2), x = -30 + (n % 25) * 19 + (RND[n + 500] - 0.5) * 22, y = 126 + row * 21 + Math.sin(n * 0.5) * 7 + (RND[n + 600] - 0.5) * 24; one(x, lerp(y - 50, y, k), SONS, 4.8, k, now); } mat(200, 284, 116); LOAF.forEach(([x, y]) => cakeOn(200 + (x - 200) * 0.5, 262 + (y - 253) * 0.45, 6.2)); geh(94, 256, 12, now); elisha(322, 252, 13.5, now); say(106, 254, 0, now, GEHAZI, ramp(s, 2, 3), 40, 14, 0.4);
    },
    left({ now, s }) {
      day(0.6); wild(110); const t = cl(s / 5.6), k = ramp(s, 5.6, 7.4); above(200, 0.7 * ramp(s, 0, 2), now); for (let n = 0; n < 100; n++) { const row = Math.floor(n / 25), x = -30 + (n % 25) * 19 + (RND[n + 500] - 0.5) * 22, y = 126 + row * 21 + Math.sin(n * 0.5) * 7 + (RND[n + 600] - 0.5) * 24, a = ramp(t, (3 - row) * 0.2 + RND[n + 700] * 0.12, (3 - row) * 0.2 + RND[n + 700] * 0.12 + 0.18), e = Math.abs(Math.sin(n * 7.3)); if (a > 0.02 && a < 1) cakeOn(lerp(200, x, a), lerp(262, y, a) - Math.sin(a * Math.PI) * 14, 4.4); one(x, y, a > 0.98 ? '255,236,196' : SONS, lerp(4.8, 5.8, a), 1, now); if (a >= 1 && e > 0.45) cakeOn(x + 5, y + 7, 3.6); } mat(200, 284, 116); LOAF.forEach(([x, y], n) => { if (n % 3 !== 0 || k > 2) cakeOn(200 + (x - 200) * 0.5, 262 + (y - 253) * 0.45, 6.2); }); haze(200, 262, 90, 34, 1.1 * k); elisha(322, 252, 13.5, now); geh(94, 256, 12, now); for (const [x, y] of [[258, 284], [142, 286]]) fade(k, () => W.basket(x, y, 1.1));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
