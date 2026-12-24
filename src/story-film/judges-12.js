// 《士师记》第 12 章故事版的画面：以法莲人来问罪，约旦河渡口的一个词，后面三个士师。
// 光照第 9 章开头：耶弗他 = 青绿，基列人 蓝白，亚扪人 红。以法莲人 = 草黄。以比赞 = 杏色，以伦 = 灰绿，押顿 = 天蓝紫。
// 「示播列」：说出来的词是一串三点光。基列人说的，第一点是圆的、带软光；以法莲人说的，第一点是又细又尖的一片，飞到河心就掉进水里。
// 方位：约旦河在中间，东（右）是基列，西（左）是以法莲。死 = 光灭了，墓口堵上石头。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { JEPH } from './judges-9.js';
import { gilead } from './judges-10.js';

const EPH = '222,226,130', IBZAN = '255,190,140', ELON = '160,220,170', ABDON = '164,176,255', MAID = '255,206,222';
const RND = (() => { const r = seeded(1212); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '我们要用火烧你的房子', set: 'threat', dur: 7, p: {} },
  { at: '我召过你们', set: 'called', dur: 7.5, p: {} },
  { at: '就冒着性命过去攻打亚扪人', set: 'risk', dur: 7, p: {} },
  { at: '你们基列人是从以法莲逃出来的', set: 'insult', dur: 7, p: {} },
  { at: '基列人打败了以法莲', set: 'fight', dur: 7, p: {} },
  { at: '夺取了约旦河的渡口', set: 'fords', dur: 7, p: {} },
  { at: '让我过去', set: 'ask', dur: 7, p: {} },
  { at: '你说『示播列』', set: 'shib', dur: 7, p: {} },
  { at: '西播列', set: 'sib', dur: 7.5, p: {} },
  { at: '倒下的有四万二千', set: 'fell', dur: 7, p: {} },
  { at: '他死了，葬在基列的城里', set: 'buried', dur: 7, p: {} },
  { at: '他把女儿嫁到外面', set: 'ibzan', dur: 8, p: {} },
  { at: '以伦作了十年士师', set: 'elon', dur: 7, p: {} },
  { at: '骑着七十头驴驹', set: 'abdon', dur: 7.5, p: {} },
  { at: '在亚玛力人的山地', set: 'hillgrave', dur: 6.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, ell, fill, ink, path, seg, sky } = K;
  const S = gilead(K), { blob, curve, donkey, dot, fade, gone, grave, haze, hill, house, jordan, oliveT, one, prints, road, scene, sheaf, spear, spots, step, torch, tufts, village, words, RIV, RW } = S;
  const jeph = (x, y, r = 10, now = 0, a = 1) => one(x, y, JEPH, r, a, now);
  /** 渡口：河心一排露出水面的平石 */
  const FY = RIV(0.55)[1], FX = RIV(0.55)[0];
  const ford = (now) => { jordan(now); for (let n = 0; n < 5; n++) { const x = FX - 28 + n * 14, y = FY + (n % 2) * 5; blob(x, y + 1.5, 7, 3.2, n + 4, '#1b3560', null, 0); blob(x, y, 6.6, 2.8, n, '#5a6078', '214,218,232', 0.8); } };
  const banks = (d) => { scene(d, 178); village(-150, 172, 0.4, 0.6, 0, 0.2); };
  /** 一个词：三点光；ok = 第一点是圆的软光，不然是一片尖的 */
  const word = (x, y, ok, c, a = 1, drop = 0) => fade(a, () => { const e = ok ? 1 : -1; for (const [n, r] of [[1, 4.6], [2, 4.2]]) { ell(x - e * n * 17, y, r, r); fill(`rgba(${c},1)`); } const Y = y + drop; if (ok) { haze(x, Y, 34, 32, 1.3, c); ell(x, Y, 9, 9); fill(`rgba(${c},1)`); } else { path([[x - 15, Y + 1], [x - 1, Y - 4.4], [x + 8, Y - 0.4], [x - 1, Y + 3.6]]); g.closePath(); fill('rgb(255,150,110)'); ink('255,214,190', 1, 0.9); } });
  /** 渡口拉近看 */
  const near = (f) => S.cam(1.5, 206, 226, 206, f);
  const GIL = [[118, 236], [98, 246], [82, 230], [64, 242], [104, 224]], RUN = [[316, 238], [338, 230], [352, 246], [376, 236]];
  return {
    threat({ now, s }) {
      sky(1); S.land(192); house(300, 214, 1.4, now, { lit: 0.8 }); jeph(262, 238, 10, now); const t = ramp(s, 0, 4.6), x0 = lerp(-190, 0, t); for (let n = 0; n < 24; n++) { const x = x0 + (n % 8) * 24 + (RND[n] - 0.5) * 10, y = 224 + Math.floor(n / 8) * 14 + (RND[n + 30] - 0.5) * 6; dot(x, y, 4.4, EPH); } for (let n = 0; n < 5; n++) torch(x0 + 18 + n * 40, 226 + (n % 2) * 16, 1.05, now + n); haze(x0 + 90, 220, 130, 70, 0.5, '255,160,80'); haze(290, 200, 90, 60, 0.5 * t, '255,120,70'); words(200, 226, 252, 234, now, EPH, t, 10, 8);
    },
    called({ now, s }) {
      scene(0.25, 192); const t = ramp(s, 0.2, 4.8); jeph(268, 236, 10, now); spots(286, 250, 26, 8, 7, 2).forEach(([x, y]) => dot(x, y, 3.8, LAMP)); const q = ramp(s, 0.4, 5.6); for (let n = 0; n < 16; n++) { const a = 0.18 + n * 0.055, on = lerp(236, 60, a / 1.05) + (RND[n] - 0.5) * 10, front = lerp(260, 60, q); if (on > front) { ell(on, 220 + (RND[n + 20] - 0.5) * 22, 2.2, 2.2); fill(`rgba(${JEPH},0.95)`); } } village(52, 214, 0.5, 0.7, now, 0.3); spots(56, 236, 50, 9, 13, 4).forEach(([x, y]) => dot(x, y, 4.2, EPH)); spots(0, 0, 46, 22, 20, 5).forEach(([u, v]) => dot(lerp(450, 352, t) + u, 240 + v, 4, FOE)); haze(lerp(450, 340, t), 230, 80, 60, 0.7, FOE); // 话送过去了，那边一个也没动，红的压过来
    },
    risk({ now, s }) {
      scene(0.35, 190); const t = ramp(s, 0.1, 5), x = lerp(60, 232, t); S.glow(250, 40, now, ramp(s, 1.8, 5)); spots(290, 238, 100, 26, 34, 3).forEach(([u, v]) => { const d = Math.hypot(u - x, (v - 238) * 2), p = cl(1 - d / 70), off = cl((x - u + 36) / 30), k = u + p * 34 * (u > x ? 1 : -1); dot(k, v, 4.2, FOE, 1 - off); if (off > 0) gone(k, v, 3.8, FOE, off); }); prints((q) => [lerp(40, x, q), 250], 1, JEPH, 1.2, 0.07); jeph(x, 238, 11, now); for (let n = 0; n < 7; n++) dot(x - 24 - n * 11, 236 + (n % 3) * 8, 4, LAMP); spear(x - 34, 246, 36, 1, 0.3); spear(x - 62, 248, 36, 1, 0.3);
    },
    insult({ now, s }) {
      scene(0.4, 192); const t = ramp(s, 0, 4.6); spots(92, 240, 84, 20, 26, 1).forEach(([x, y]) => dot(x, y, 4.4, EPH)); for (let n = 0; n < 4; n++) spear(20 + n * 44, 250, 40, 1, 0.1); words(186, 232, lerp(200, 286, t), 230, now, EPH, 1, 18, 18); jeph(296, 230, 10, now); spots(348, 242, 62, 20, 26, 6).filter(([x, y]) => Math.hypot(x - 296, y - 230) > 16).forEach(([x, y], n) => { const q = cl(t * 1.8 - n * 0.03); dot(lerp(x + 180, x, q), lerp(y - 30, y, q), 4.4, LAMP); }); village(-60, 204, 0.4, 0.6, now, 0.2); village(460, 204, 0.4, 0.6, now, 0.6);
    },
    fight({ now, s }) {
      sky(0.9); S.dawn(0.4); S.land(184); const t = ramp(s, 0, 5.4), F = lerp(270, 96, t); for (let n = 0; n < 46; n++) { const x = 8 + RND[n] * 270, y = 206 + RND[n + 50] * 56, off = cl((x - F) / 20), away = n % 3 === 0, X = x + (away ? off * 40 + 90 * ramp(s, 2.6, 6.2) * off : 0); if (away) dot(X, y, 4.2, EPH); else { dot(x, y, 4.2, EPH, 1 - off); gone(x, y, 3.8, EPH, off); } } for (let n = 0; n < 40; n++) dot(F + 26 + RND[n + 100] * 130, 204 + RND[n + 150] * 60, 4.2, LAMP); for (let n = 0; n < 6; n++) spear(F + 30 + n * 17, 214 + (n % 3) * 18, 38, 1, -0.3); jeph(F + 66, 230, 10, now);
    },
    fords({ now, s }) {
      banks(0.3); hill(20, 128, 170, 196, '#22305a'); village(20, 156, 0.4, 0.5, now, 0.3); ford(now); const t = ramp(s, 0, 4.4); spots(FX - 4, FY + 2, 66, 14, 18, 2).forEach(([x, y], n) => { const q = cl(t * 1.7 - n * 0.04); dot(lerp(460 + n * 4, x - 38, q), lerp(210, y, q), 4.4, LAMP); }); for (const [x, e] of [[122, -0.05], [146, 0.06], [172, -0.04]]) spear(x, FY + 14, 48, t, e); spots(352, 238, 60, 16, 14, 7).forEach(([x, y], n) => { const q = cl(ramp(s, 2.2, 6.2) * 1.5 - n * 0.03); dot(lerp(x + 170, x, q), y, 4.2, EPH, q > 0 ? 0.9 : 0); });
    },
    ask({ now, s }) {
      near(() => { banks(0.12); ford(now); GIL.forEach(([x, y]) => dot(x, y, 6, LAMP)); spear(80, 254, 58, 1, 0.05); spear(130, 254, 58, 1, -0.05); const q = ramp(s, 0, 1.6), x = lerp(400, 296, q); prints((u) => [lerp(400, x + 6, u), 250], 1, EPH, 1, 0.12); one(x, 236, EPH, 9, 1, now); const a = ramp(s, 1, 1.8), b = ramp(s, 2.8, 3.6), c = ramp(s, 4.6, 5.4); words(284, 228, 204, 222, now, EPH, a * (1 - b * 0.7), 9, 5); words(134, 226, 262, 214, now, LAMP, b, 14, 8); words(286, 244, 250, 246, now, EPH, c, 4, 3); RUN.slice(1).forEach(([u, v]) => dot(u + 14, v, 4.4, EPH, 0.6)); });
    },
    shib({ now, s }) {
      near(() => { banks(0.12); ford(now); GIL.forEach(([x, y], n) => dot(x, y, n ? 6 : 8, LAMP)); spear(80, 254, 58, 1, 0.05); one(296, 236, EPH, 9, 1, now); for (const d of [0, 1.7, 3.4]) { const q = ramp(s, 0.1 + d, 1.9 + d), hold = d === 3.4; if (q > 0 && (hold || q < 1)) word(lerp(140, hold ? 238 : 272, q), 214 - Math.sin(Math.PI * q) * 10, true, '176,208,255', cl(q * 6) * (hold ? 1 : cl((1 - q) * 6))); } });
    },
    sib({ now, s }) {
      near(() => { banks(0.1); ford(now); GIL.forEach(([x, y], n) => dot(lerp(x, x + [104, 96, 90, 84, 96][n], ramp(s, 4, 5.6)), y - (n === 0 ? 14 : 0) * ramp(s, 4, 5.6), n ? 6 : 8, LAMP)); const q = ramp(s, 0.2, 2.2), d = ramp(s, 2.2, 3.4), o = ramp(s, 5.2, 6); word(lerp(284, 206, q), 216, false, EPH, cl(q * 6) * (1 - ramp(s, 3.6, 4.6)), d * d * 32); if (d > 0.9) { ell(206, 250, 16 * cl(d * 10 - 9), 4 * cl(d * 10 - 9)); ink('255,180,150', 0.8 * (1 - ramp(s, 4, 5.4)), 1.1); } if (o < 1) one(296, 236, EPH, 9, 1 - o, now); if (o > 0) gone(296, 236, 9, EPH, o); word(206, 180, true, '176,208,255', 0.4 * (1 - ramp(s, 4, 5))); }); // 上面那一串淡的是刚才听到的，好比着看
    },
    fell({ now, s }) {
      sky(1); S.land(178); jordan(now); const t = ramp(s, 0, 6); for (let n = 0; n < 210; n++) { const u = RND[n + 200], [rx, ry] = RIV(u), e = n % 3 ? 1 : -1, x = rx + e * (RW(u) + 14 * (0.5 + u) + RND[n + 420] * lerp(150, 250, u)), k = lerp(0.5, 1, u), o = ramp(t, RND[n] * 0.8, RND[n] * 0.8 + 0.12); if (o < 1) dot(x, ry, 3.8 * k, EPH, 1 - o); if (o > 0) gone(x, ry, 3 * k, EPH, o * 0.55); } haze(214, 160, 260, 60, 0.35, '150,160,200');
    },
    buried({ now, s }) {
      scene(0.25, 190); village(76, 200, 0.62, 0.7, now, 0.4); grave(290, 224, 1.05, ramp(s, 4.4, 6.2)); const q = ramp(s, 0, 2.4), o = ramp(s, 2.6, 4); if (o < 1) jeph(lerp(180, 291, q), 212, 9.5, now, 1 - o); spots(170, 250, 76, 11, 24, 3).forEach(([x, y]) => dot(x, y, 3.8, LAMP)); tufts(256, 24, now, 24);
    },
    ibzan({ now, s }) {
      scene(0.5, 184); hill(200, 126, 170, 206, '#22305a'); village(200, 170, 0.62, 0.85, now, 0.2); S.ground(206, '#172241'); one(200, 222, IBZAN, 10, 1, now); const t = ramp(s, 0, 7); for (let n = 0; n < 30; n++) { const hx = 98 + (n % 15) * 14.5 + (RND[n] - 0.5) * 7, hy = 246 + Math.floor(n / 15) * 15 + (RND[n + 40] - 0.5) * 7; dot(hx, hy, 3.6, LAMP); const a = cl(t * 2.6 - n * 0.022), e = n % 2 ? 1 : -1, r = n % 5; if (a > 0 && a < 1) dot(200 + e * lerp(20, 330, a), 216 + r * 4 - Math.sin(a * 3) * 8, 3.8, '255,190,214'); else if (a <= 0) dot(200 + e * (18 + (n % 10) * 5), 214 + r * 4, 3.2, '255,190,214'); const b = cl(t * 2.6 - 1.2 - n * 0.022); if (b > 0) dot(lerp(200 - e * 330, hx + 6, b), lerp(214, hy + 3, b), 3.4, '190,255,226'); } // 粉的往外走，绿的从外面进来，一个配一个
    },
    elon({ now, s }) {
      scene(0.55, 176); village(70, 196, 0.5, 0.8, now, 0.6); grave(330, 206, 0.6, ramp(s, 6, 7)); const t = ramp(s, 0, 5.4); for (let n = 0; n < 10; n++) { const q = cl(t * 10 - n); if (q > 0) fade(q, () => sheaf(36 + (n % 5) * 56 + (n > 4 ? 24 : 0), n > 4 ? 270 : 246, 1.1)); } const o = ramp(s, 5.2, 6); if (o < 1) one(lerp(40, 306, t), 212, ELON, 9.5, 1 - o, now); // 一年一捆，十捆
    },
    abdon({ now, s }) {
      scene(0.5, 172); hill(330, 104, 150, 194, '#22305a'); village(330, 142, 0.42, 0.8, now, 0.5); S.ground(190, '#1a2444'); const t = ramp(s, 0, 6.8); for (let n = 0; n < 70; n++) { const r = n % 4, c = Math.floor(n / 4), k = 0.42 + r * 0.06, x = lerp(-640, -210, t) + c * 45 + (r % 2) * 22 + (RND[n] - 0.5) * 9, y = 208 + r * 24 + (RND[n + 80] - 0.5) * 6; donkey(x, y, k, t < 1 ? now * 8 + n : n); dot(x - 2 * k, y - 40 * k, n % 7 < 4 ? 3.2 : 2.2, n % 7 < 4 ? '196,206,255' : '255,232,190'); } one(392, 186, ABDON, 9, 1, now); // 大的四十，小的三十
    },
    hillgrave({ now, s }) {
      sky(0.95); S.land(196); hill(120, 90, 210, 230, '#22305a'); hill(330, 116, 190, 236, '#1f2c54'); village(330, 158, 0.42, 0.5, now, 0.5); S.ground(230, '#172241'); grave(140, 196, 0.95, ramp(s, 3.8, 5.6)); const P = curve([250, 254], [220, 236], [190, 240], [141, 188]); const o = ramp(s, 2.6, 3.6), [x, y] = P(ramp(s, 0, 2.4)); if (o < 1) one(x, y, ABDON, 9, 1 - o, now); spots(230, 250, 70, 9, 20, 2).forEach(([u, v], n) => dot(u, v, n % 2 ? 3.8 : 2.9, '196,206,255')); oliveT(382, 246, 0.8, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
