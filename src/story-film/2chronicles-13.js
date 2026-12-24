// 《历代志下》第 13 章故事版的画面：亚比雅在洗玛脸山上喊话，前后都是敌人，祭司吹号，犹大人得胜。
// 光：亚比雅 = 淡紫加窄金额带，耶罗波安 = 橙加额带，犹大人 = 蓝白，以色列人 = 淡橙，祭司 = 近白，亚撒 = 青。倒下的只画熄灭的光和矛。上帝只有从上面来的金光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ABIJAH, ASA, JEROBOAM, LEVI, PRIEST, RND, WOOD, judah } from './2chronicles-10.js';

const NORTH = '250,196,150', GIRL = '250,206,218', DAVID = '255,214,120';

export const BEATS = [
  { at: '亚比雅在南边登基', set: 'throne', dur: 7.5, p: {} },
  { at: '多出一倍', set: 'armies', dur: 8, p: {} },
  { at: '亚比雅站到洗玛脸山上', set: 'mountain', dur: 7.5, p: {} },
  { at: '上帝早已立了盐约', set: 'salt', dur: 8, p: {} },
  { at: '又有耶罗波安给你们造的金牛犊', set: 'calves', dur: 7.5, p: {} },
  { at: '只要牵一头公牛犊', set: 'price', dur: 7.5, p: {} },
  { at: '祭司每天早晚献祭', set: 'service', dur: 8, p: {} },
  { at: '不要与耶和华你们祖先的上帝作战', set: 'warn', dur: 7.5, p: {} },
  { at: '绕到犹大人背后', set: 'ambush', dur: 8, p: {} },
  { at: '他们向耶和华呼求', set: 'trumpets', dur: 8, p: {} },
  { at: '犹大人大声呐喊', set: 'shout', dur: 7.5, p: {} },
  { at: '以色列人逃跑了', set: 'fallen', dur: 8, p: {} },
  { at: '犹大人得了胜', set: 'relied', dur: 7.5, p: {} },
  { at: '夺下伯特利', set: 'cities', dur: 8, p: {} },
  { at: '耶罗波安再没有强起来', set: 'fade', dur: 7.5, p: {} },
  { at: '有二十二个儿子', set: 'family', dur: 7.5, p: {} },
  { at: '儿子亚撒接着作王', set: 'quiet', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const S = judah(K), { above, blast, box, calf, crown, curve, day, fade, fort, gone, haze, idol, jeru, king, land, mob, one, plinth, pts, shape, sheep, smoke, spear, tomb, trumpet, veil, who, wild, words } = S;
  const abi = (x, y, r, now, a = 1) => king(x, y, r, now, ABIJAH, a), jero = (x, y, r, now, a = 1) => king(x, y, r, now, JEROBOAM, a);
  const gold = (w = 1.2) => ink('255,240,190', 1, w);
  /** 摆陈设饼的桌子：上面两摞圆饼 */
  const table = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-34, 28]) box(e, -30, 6, 30, '#a87830', '255,232,170', 1, 1); box(-42, -36, 84, 8, '#c9963e', '255,240,190', 1, 1.3); for (const e of [-19, 19]) for (let n = 0; n < 5; n++) { ell(e, -39 - n * 5, 15, 3.6); fill('#b98a54'); ink('255,232,190', 1, 1); } });
  /** 七枝灯台：q = 点亮了几成 */
  const lampstand = (x, y, k, now, q) => at(x, y, 0, () => { g.scale(k, k); haze(0, -84, 90, 60, q); shape([[-18, 0], [-10, -8, 0, -9], [10, -8, 18, 0]]); g.closePath(); fill('#c9963e'); gold(); const arm = (c, w) => { seg(0, -6, 0, -78, c, 1, w); for (const [a, v] of [[14, -56], [28, -42], [42, -28]]) for (const e of [-1, 1]) { shape([[0, v], [e * a, v - 2, e * a, -76]]); ink(c, 1, w); } }; arm('255,240,190', 5.4); arm('190,136,52', 3.2); for (let n = 0; n < 7; n++) { const e = -42 + n * 14; shape([[e - 5.4, -80], [e - 3, -74, e, -74], [e + 3, -74, e + 5.4, -80]]); g.closePath(); fill('#c9963e'); gold(1); const a = cl(q * 7 - Math.abs(n - 3) * 1.6); if (a > 0) S.tongue(e, -80, 10 * a, 3.4, now + n, a); } });
  /** 战场上的一队人：站着的带矛 */
  const rank = (P, now, c, r = 5, lean = 0) => P.forEach(([x, y], n) => { one(x, y, c, r, 1, now); if (n % 4 === 0) spear(x + 4, y + 4, 28, 1, lean); });
  return {
    throne({ now, s }) {
      day(0.3); land(150); jeru(200, 194, 0.94, now, { lit: 1 }); const u = ramp(s, 0.8, 4); haze(200, 226, 90, 50, u, ABIJAH); who(200, 232, 13.5, now, ABIJAH); crown(200, lerp(120, 215.8, u), 13.5 / 8.5, 1); for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1, q = ramp(s, RND[n] * 2, 4 + RND[n] * 2), x = 200 + e * (42 + RND[n + 40] * 140); one(lerp(x + e * 160, x, q), 226 + RND[n + 90] * 44, LAMP, 5, 1, now); }
    },
    armies({ now, s }) {
      day(0.35); wild(126); const a = ramp(s, 0, 3), b = ramp(s, 1.6, 6.6); rank(pts(40, lerp(-60, 74, a), 208, 58, 48, 31), now, LAMP, 5, 0.1); abi(lerp(-30, 116, a), 252, 11.5, now); rank(pts(80, lerp(520, 296, b), 200, 96, 62, 77), now, NORTH, 5, -0.1); jero(lerp(470, 262, b), 254, 11.5, now); // 四十点对八十点
    },
    mountain({ now, s }) {
      day(0.4); wild(176); S.hill(110, 104, 220, 236, '#2f4a48'); const t = ramp(s, 0, 3), P = curve([10, 214], [40, 170], [60, 120], [112, 92]), [x, y] = P(t); abi(x, y, 13.5, now); words(128, 94, 300, 196, ABIJAH, now, ramp(s, 3, 4), 34, 24); rank(pts(22, 90, 234, 90, 26, 5), now, LAMP, 5); rank(pts(44, 330, 236, 90, 32, 88), now, NORTH, 4.8, -0.1); jero(300, 206, 10.5, now);
    },
    salt({ now, s }) {
      sky(1); const k = ramp(s, 0.4, 2.4), t = ramp(s, 2, 7); land(170); jeru(200, 178, 0.6, now, { lit: 1 }); above(200, k, now); g.fillStyle = '#241f34'; g.fillRect(L, 206, R - L, 400); seg(L, 206, R, 206, WOOD, 1, 1.4); shape([[24, 236], [40, 258, 66, 259], [92, 258, 108, 236]]); g.closePath(); fill('#7a4e38'); ink('240,190,150', 1, 1.6); seg(36, 246, 96, 246, '240,190,150', 0.6, 1.2); for (let n = 0; n < 17; n++) { const r = n < 8 ? 0 : n < 13 ? 1 : n < 16 ? 2 : 3, m = n - [0, 8, 13, 16][r], c = [8, 5, 3, 1][r], x = 66 + (m - (c - 1) / 2) * 10, y = 236 - r * 7; at(x, y, RND[n] * 1.2 - 0.6, () => { path([[-6, 1], [-5, -7], [2, -9], [7, -4], [5, 2]]); g.closePath(); fill(n % 3 ? '#dfe6f6' : '#c2cce6'); ink('255,255,255', 1, 1); seg(2, -9, 1, -2, '140,154,196', 0.8, 0.9); }); } for (const [x, y] of [[20, 258], [116, 256], [124, 262]]) { path([[x - 3, y], [x - 2, y - 5], [x + 3, y - 4], [x + 3, y]]); g.closePath(); fill('#dfe6f6'); } for (let n = 0; n < 9; n++) { const q = ramp(t, n * 0.09, n * 0.09 + 0.2), x = 134 + n * 31, y = 236 + Math.sin(n * 0.9) * 9; if (q > 0) { one(x, y, n ? '206,190,250' : DAVID, 8.5, q, now); crown(x, y - 10.2, 1, q); } } // 一碗盐，大卫和他的子孙一个接一个
    },
    calves({ now, s }) {
      day(0.15); wild(180); const a = ramp(s, 0.4, 2.6); for (const [x, d, k] of [[118, 1, 1.15], [292, -1, 1.15]]) fade(a, () => { haze(x, 110, 90, 70, 0.6); plinth(x, 160, 1.2 * k); calf(x, 152, 1.05 * k, { dir: d, now }); }); const n0 = Math.floor(80 * ramp(s, 1.6, 6.4)); mob(pts(80, 200, 230, 210, 34, 77).slice(0, n0), now, { c: NORTH, r: 5 }); jero(200, 194, 12, now);
    },
    price({ now, s }) {
      day(0.35); land(166); S.hill(316, 128, 190, 210, '#332f4c'); idol(292, 132, 1, 0); S.stoneAltar(340, 134, 0.8, now, { fire: 1, smoke: 0.6 }); const o = ramp(s, 0, 2); for (let n = 0; n < 5; n++) { const x = lerp(250, -40, cl(o * 1.1 - n * 0.02)) - n * 18; one(x, 190 + (n % 2) * 9, n % 2 ? LEVI : PRIEST, 6.4, 1 - 0.3 * o, now); } const t = ramp(s, 1.2, 6.8), x0 = lerp(-90, 150, t); S.ox(x0, 240, 0.72, t < 1 ? now * 4 : 0); for (let n = 0; n < 7; n++) sheep(x0 - 70 - (n % 4) * 34 + (n > 3 ? 17 : 0), 232 + (n > 3 ? 26 : 0), 0.56, t < 1 ? now * 5 + n : n, 0); const w = ramp(s, 5.4, 7.2); who(lerp(x0 + 52, 312, w), lerp(230, 158, w), 9.5, now, '214,186,130'); haze(312, 158, 40, 30, w, '214,186,130');
    },
    service({ now, s }) {
      g.fillStyle = '#2b2030'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 40; n++) seg(L + n * 32, -400, L + n * 32, 214, WOOD, 0.35, 1); g.fillStyle = '#1c1826'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, GOLD, 0.9, 1.4); const a = ramp(s, 0.4, 2.4); lampstand(84, 232, 1.35, now, a); haze(84, 120, 160, 110, 0.6 * a); at(200, 232, 0, () => { box(-17, -58, 34, 58, '#c9963e', '255,240,190', 1, 1.3); box(-21, -64, 42, 8, '#d8a64a', '255,240,190', 1, 1.3); }); smoke(200, 168, 110, now, ramp(s, 1.8, 3.8), 1.5); haze(200, 166, 26, 14, ramp(s, 1.8, 3), '255,150,80'); table(318, 232, 1.3); const t = ramp(s, 0.2, 7); who(lerp(130, 256, t), 240, 9.5, now, PRIEST); who(lerp(410, 372, t), 246, 8.5, now, PRIEST);
    },
    warn({ now, s }) {
      sky(0.6); wild(186); S.hill(66, 96, 190, 246, '#2f4a48'); abi(66, 82, 15, now); const k = ramp(s, 1.8, 5.6); above(66, 0.5 + 0.5 * k, now, -110); words(84, 80, 290, 206, ABIJAH, now, ramp(s, 0.2, 1.4), 20, 26); for (let n = 0; n < 60; n++) { const [x, y] = [212 + RND[n + 200] * 230, 200 + RND[n + 280] * 66], b = 14 * k * RND[n + 340]; one(x + b, y, NORTH, 5, 1, now); if (n % 4 === 0) spear(x + b + 4, y + 4, 30, 1, 0.8 * k); } jero(300, 196, 12, now);
    },
    ambush({ now, s }) {
      day(0.15); wild(120); rank(pts(36, 214, 200, 46, 40, 31), now, LAMP, 5, 0.1); rank(pts(44, 356, 196, 52, 50, 88), now, NORTH, 5, -0.15); jero(300, 172, 10, now); S.hill(20, 154, 120, 250, '#26303f'); S.hill(110, 226, 130, 292, '#26303f'); const P = curve([330, 262], [250, 296], [140, 280], [66, 200]), t = ramp(s, 0.2, 7.2); for (let n = 0; n < 30; n++) { const q = cl(t * 1.5 - 0.5 * (n / 30)), [x, y] = P(q); if (q <= 0) continue; one(x + (RND[n + 20] - 0.5) * 26, y + (RND[n + 60] - 0.5) * 34 * (0.4 + q * 0.8), NORTH, 4.8, 0.85, now); } // 从下面绕过去，到了背后
    },
    trumpets({ now, s }) {
      sky(0.7); wild(150); const c = ramp(s, 0, 2.2), k = ramp(s, 2.4, 5); for (const e of [-1, 1]) rank(pts(40, 200 + e * lerp(230, 168, c), 210, 46, 58, e > 0 ? 88 : 140), now, NORTH, 5, -e * 0.5); rank(pts(26, 200, 236, 74, 26, 31), now, LAMP, 5.4, 0); above(200, k, now); [[132, -0.95], [170, -1.25], [230, -1.89], [268, -2.19]].forEach(([x, r], n) => { who(x, 206, 8.6, now, PRIEST); at(x, 198, 0, () => trumpet(0, 0, 0.92, r, 1)); if (k > 0) blast(x + Math.cos(r) * 58, 198 + Math.sin(r) * 58, now, k, r, 74); }); S.motes(200, 214, 20, 150, -2.2, -0.94, now, k, { n: 30, c: LAMP });
    },
    shout({ now, s }) {
      sky(0.6); wild(150); const k = ramp(s, 0.6, 2.4), f = ramp(s, 2, 7); above(200, k, now); haze(200, 220, 150 + 60 * k, 90, k, LAMP); S.motes(200, 214, 40, 230, -3.6, 0.46, now, k, { n: 70, c: '255,250,230', k: 1.5 }); rank(pts(40, 200, 226, 70, 36, 31), now, LAMP, 5.8, 0); abi(200, 196, 13, now); for (const e of [-1, 1]) for (let n = 0; n < 40; n++) { const x = 200 + e * (112 + RND[n + (e > 0 ? 60 : 160)] * 80 + 44 * f), y = 170 + RND[n + (e > 0 ? 260 : 360)] * 94, d = RND[n + 440] < 0.45 && f > RND[n + 480]; if (d) gone(x, y, 4, NORTH, 0.7); else one(x, y, NORTH, 5, 1, now); if (n % 5 === 0) spear(x, y + 4, 30, 1, e * (0.2 + 1.2 * f)); }
    },
    fallen({ now, s }) {
      day(0.1); wild(140); for (let n = 0; n < 70; n++) { const x = L * 0.3 + RND[n + 700] * 660, y = 166 + RND[n + 790] * 100, q = ramp(s, 0.4 + RND[n + 880] * 4, 1.4 + RND[n + 880] * 4); if (q < 0.5) one(x + 14 * q, y, NORTH, 4.8, 1 - q, now); else gone(x + 7, y, 4.2, NORTH, 0.75); if (n % 6 === 0) at(x, y, 1.45 * q + (RND[n] - 0.5) * 0.5, () => spear(0, 14, 36, 1)); if (n % 9 === 0) S.pavis(x + 12, y + 9, 22, 0, 0.5 * q); } const t = ramp(s, 1, 7.6); for (let n = 0; n < 18; n++) one(lerp(230, 480, t) + RND[n + 30] * 120, 152 + RND[n + 60] * 26, NORTH, 4, 1 - 0.4 * t, now); veil(0.12 * ramp(s, 4, 7)); // 五十万人倒下
    },
    relied({ now, s }) {
      day(0.75); wild(170); const k = ramp(s, 0.4, 3), d = ramp(s, 2.4, 5.4); above(200, k, now); mob(pts(44, 200, 236, 170, 26, 31), now, { r: 5.4 }); for (const [x, r] of [[60, 1.5], [120, 1.35], [250, 1.6], [310, 1.42]]) at(x, 266, r, () => spear(0, 18, 46, d)); abi(200, lerp(208, 218, d), 13, now, lerp(1, 0.85, d)); for (const [x, n] of [[70, 0], [118, 1], [284, 2], [332, 3]]) who(x, 206 + (n % 2) * 5, 8, now, PRIEST); haze(200, 226, 220, 50, 0.7 * d);
    },
    cities({ now, s }) {
      day(0.4); land(140); g.fillStyle = '#2b4442'; g.fillRect(L, 142, R - L, 400); const C = [[84, 204], [208, 226], [330, 200]]; C.forEach(([x, y], n) => { const q = ramp(s, 1.4 + n * 1.9, 2.8 + n * 1.9); haze(x, y - 16, 70, 40, 0.7 * q, ABIJAH); for (const [a, b] of [[-46, 24], [40, 30], [4, 40]]) { S.house(x + a, y + b, 0.24, now, { lit: 1 }); } fort(x, y, 0.56, 1, now, 1); for (const [a, b] of [[-13, 9], [2, 12], [15, 8]]) one(x + a, y + b, LAMP, 4.8, q, now); }); const u = cl((s - 0.6) / 5.8), X = lerp(-20, 330, u), Y = 262 + Math.sin(u * 6) * 4; for (let n = 0; n < 16; n++) one(X - 14 - RND[n] * 70, Y - 8 + RND[n + 30] * 18, LAMP, 4.8, 1, now); abi(X, Y - 2, 11.5, now);
    },
    fade({ now, s }) {
      S.cedarRoom(now, { win: 300, view: () => sky(1) }); const k = ramp(s, 0.6, 5.2); S.mat(150, 250, 130); jero(150, lerp(214, 232, k), lerp(14, 10, k), now, 1 - k); { const q = ramp(s, 4.4, 6); gone(150, 232, 9.5, JEROBOAM, q); } S.lamp(318, 212, now, 1 - 0.75 * k, 1.5); for (const [x, y] of [[34, 226], [52, 242], [272, 250], [294, 234]]) one(x, y, NORTH, 6, 0.9, now); veil(0.2 * k);
    },
    family({ now, s }) {
      day(0.5); land(150); g.fillStyle = '#2a4a42'; g.fillRect(L, 152, R - L, 400); S.cedarHouse(200, 190, 0.86, now, { lit: 1 }); S.olive(50, 196, 1.3, now); S.olive(352, 194, 1.4, now); abi(200, 214, 12.5, now); for (let n = 0; n < 14; n++) { const q = ramp(s, 0.2 + n * 0.12, 1.2 + n * 0.12), a = lerp(2.75, 0.4, n / 13); one(200 + (n % 2 ? 1 : -1) * (26 + RND[n + 1200] * 84 + a * 0) * q, 212 + (RND[n + 1230] * 26 - 6) * q, '255,206,170', 6, q, now); } for (let n = 0; n < 38; n++) { const boy = n < 22, q = ramp(s, 2 + n * 0.12, 3.2 + n * 0.12), x = 40 + RND[n + 1100] * 320, y = 250 + RND[n + 1150] * 20 + Math.sin(now * 3 + n) * 1.4 * q; one(lerp(200, x, q), lerp(226, y, q), boy ? '176,206,255' : GIRL, 4.4, q, now); }
    },
    quiet({ now, s }) {
      const t = ramp(s, 2, 7.2); day(0.3 + 0.4 * t); land(140); g.fillStyle = '#2a4a42'; g.fillRect(L, 142, R - L, 400); jeru(250, 178, 0.66, now, { lit: 1 }); tomb(60, 200, 0.62, { shut: ramp(s, 0.2, 2) }); const u = ramp(s, 1.4, 3.6); who(250, 214, 12, now, ASA); crown(lerp(64, 250, u), lerp(150, 199.6, u) - Math.sin(u * 3.14) * 24, 12 / 8.5, 1); S.wheat(222, 28, now, { n: 150, x0: L, x1: 180, k: 0.4 + 0.5 * t }); for (const [x, y] of [[214, 252], [262, 262], [318, 250], [360, 264]]) sheep(x, y, 0.6, 0, 0.6); one(290, 234, LAMP, 5.6, 1, now); one(338, 236, LAMP, 5.6, 1, now); for (let n = 0; n < 10; n++) fade(ramp(s, 2.2 + n * 0.42, 3 + n * 0.42), () => S.olive(-4 + n * 45, 158 - (n % 2) * 6, 0.62, now)); // 十棵橄榄树，太平的十年
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
