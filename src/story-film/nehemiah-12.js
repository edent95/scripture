// 《尼希米记》第 12 章故事版的画面：代代相传的名字，两队称谢的人在城墙上往两边走，在殿前会合，歌声传到远处。人物颜色与布景见 nehemiah-1.js。
// 第一队 以斯拉 青绿领头，歌手 浅天蓝；第二队 尼希米 金在后面，歌手 浅暖黄。号是祭司吹的直筒银号，和羊角号不同。
import { GOLD, LAMP, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEVI, PRIEST, RND, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '一起回来的祭司和利未人', set: 'back', dur: 7.5, p: {} },
  { at: '父亲传给儿子', set: 'sons', dur: 8, p: {} },
  { at: '一班对一班', set: 'watches', dur: 7.5, p: {} },
  { at: '人们从各处找来利未人', set: 'sought', dur: 7.5, p: {} },
  { at: '他们也都聚集来了', set: 'villages', dur: 7.5, p: {} },
  { at: '又洁净百姓、城门和城墙', set: 'pure', dur: 7, p: {} },
  { at: '安排了两大队称谢的人', set: 'two', dur: 8, p: {} },
  { at: '第一队朝粪厂门走去', set: 'first', dur: 8, p: {} },
  { at: '登上大卫城的台阶', set: 'stairs', dur: 8, p: {} },
  { at: '第二队往相反的方向走', set: 'second', dur: 8, p: {} },
  { at: '两队人都来到上帝的殿里', set: 'meet', dur: 8, p: {} },
  { at: '连妇女和孩子也欢乐', set: 'far', dur: 8, p: {} },
  { at: '有人被委派管理库房', set: 'store', dur: 7.5, p: {} },
  { at: '从前在大卫和亚萨的日子', set: 'long', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, seg, sky } = K;
  const W = walls(K), { U, above, box, circuit, curve, day, ezra, fade, haze, land, neh, one, prints, run, sack, say, shape, sheaf } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], C1 = '176,226,255', C2 = '255,226,160', ROSE = '250,216,226', KID = '255,236,196', O = { cy: 146, rx: 168, ry: 74, H: 28 };
  /** 祭司吹的直筒银号，口在 (x, y)，朝 rot */
  const horn = (x, y, k, rot, blow, now) => at(x, y, rot, () => { g.scale(k, k); shape([[0, -1.6], [30, -2.4], [40, -7], [40, 7], [30, 2.4], [0, 1.6]]); g.closePath(); fill('#8f9cbc'); ink('240,246,255', 1, 1.1); if (blow > 0) for (let n = 0; n < 3; n++) { const q = (now * 0.7 + n / 3) % 1; g.beginPath(); for (let m = -5; m <= 5; m++) g.lineTo(46 + q * 26 + 2.4 * Math.cos(m * 0.5) * 3, m * (1.6 + q * 2.2)); ink('255,236,190', blow * (1 - q), 1.3); } });
  /** 一副钹：两片铜碟，一开一合 */
  const cymbals = (x, y, k, now) => { const d = 2 + 6 * Math.abs(Math.sin(now * 3)); for (const e of [1, -1]) at(x, y + e * d * k, -0.35 + e * 0.12, () => { g.scale(k, k); shape([[-20, e * 1], [-12, e * 5, -5, e * 5], [-3, e * 10, 0, e * 10], [3, e * 10, 5, e * 5], [12, e * 5, 20, e * 1], [0, e * -2, -20, e * 1]]); g.closePath(); fill('#a8702e'); ink('255,226,158', 1, 1.3); g.beginPath(); g.moveTo(0, e * 10); g.quadraticCurveTo(-4, e * 16, 0, e * 18); g.quadraticCurveTo(5, e * 16, 0, e * 10); ink('196,146,96', 1, 1.6); }); };
  /** 瑟：斜框的竖琴，一长一短两边 */
  const harp = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-14, 0], [16, -4], [12, 4], [-12, 8]]); g.closePath(); fill('#7a5232'); ink('236,190,130', 1, 1.2); g.beginPath(); g.moveTo(-13, 2); g.quadraticCurveTo(-24, -26, -4, -46); ink('236,190,130', 1, 3); for (let n = 0; n < 8; n++) { const u = n / 8, w = 0.6 * Math.sin(now * 14 + n * 2); seg(-18 + 14 * u, -20 - 24 * u, -8 + 22 * u + w, 0 - 3 * u, '255,236,196', 0.9, 0.8); } });
  /** 墙上的一队：从 u0 走到 u1，跟着墙头 */
  const choir = (now, o, u0, u1, t, m, c, lead, r = 3.6) => { const d = Math.sign(u1 - u0); for (let n = m - 1; n >= 0; n--) { const u = lerp(u0, u1, t) - d * n * 0.0115; if ((u - u0) * d < 0) continue; const [x, y] = W.P(((u % 1) + 1) % 1, o), Y = y - o.H - 3 - 1.4 * Math.abs(Math.sin(now * 5 + n)); n === 0 && lead ? one(x, Y, lead, r * 1.9, 1, now) : one(x, Y, n % 6 === 2 ? PRIEST : c, r, 1, now); } };
  const city = (now, o) => circuit(now, { ...O, h: () => 1, gate: () => 1, houses: 0.8, lit: 1, ...o });
  const notes = (now, x, y, c, a, m = 7, reach = 60) => { for (let n = 0; n < m; n++) { const q = (now * 0.28 + n / m) % 1, b = -Math.PI / 2 + (rnd(n) - 0.5) * 2; ell(x + Math.cos(b) * reach * q, y + Math.sin(b) * reach * q, 1.7, 1.7); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  return {
    back({ now, s }) {
      const t = ramp(s, 0.2, 6); sky(1); land(110); W.mount(330, 80, 240, 146); circuit(now, { cx: 318, cy: 112, rx: 66, ry: 25, H: 8, h: () => 0.25, houses: 0.4, lit: 0.6 }); const P = curve([-60, 180], [80, 262], [190, 250], [294, 140]); for (let n = 0; n < 34; n++) { const q = cl(0.22 + t * 1.2 - n * 0.02), [x, y] = P(q); one(x + 18 * (rnd(n) - 0.5), y + 16 * (rnd(n + 40) - 0.5), n < 2 ? GOLD : n % 2 ? PRIEST : LEVI, lerp(n < 2 ? 8 : 5.6, 3, q), 1, now); } for (let n = 0; n < 9; n++) { const x = 60 + n * 14; one(x - 10, 238 + 10 * rnd(n), LEVI, 5, ramp(t, 0.5, 0.9), now); one(x + 180, 238 + 10 * rnd(n + 9), LEVI, 5, ramp(t, 0.6, 1), now); } notes(now, 110, 232, C1, ramp(t, 0.6, 1)); notes(now, 292, 232, C1, ramp(t, 0.7, 1));
    },
    sons({ now, s }) {
      // 一盏灯点着下一盏，一共六盏；身后各家的光一片片亮
      const t = cl(s / 7); sky(0.85); land(150); W.shrine(200, 150, 0.7, now, { fire: 0 }); for (let n = 0; n < 6; n++) { const x = 40 + n * 64, y = 214 + 10 * Math.sin(n * 1.6), a = n === 0 ? 1 : ramp(t, n * 0.15 - 0.03, n * 0.15 + 0.06); W.lamp(x + 16, y + 12, now, a, 1); one(x - 6, y, PRIEST, 9, lerp(0.22, 1, a), now); if (n < 5) { const q = ramp(t, n * 0.15 + 0.02, n * 0.15 + 0.13); if (q > 0 && q < 1) { ell(lerp(x + 24, x + 74, q), y - 6 - 20 * Math.sin(Math.PI * q), 3, 3); fill('#ffe6b0'); } prints((u) => [lerp(x + 22, x + 50, u), y + 16], q, C2, 0.7, 0.3); } } for (let n = 0; n < 40; n++) { const x = -60 + rnd(n) * 520, a = ramp(t, cl(x / 400) * 0.8, cl(x / 400) * 0.8 + 0.2); one(x, 246 + 22 * rnd(n + 40), n % 2 ? LEVI : PRIEST, 4.2, lerp(0.15, 0.85, a), now); }
    },
    watches({ now, s }) {
      // 两班面对面：一边亮起来唱，再轮到另一边
      const q = s >= 7.5 ? 0.25 : (s * 0.32) % 1, A = 0.5 + 0.5 * Math.sin(q * TAU), t = ramp(s, 0.2, 2); sky(0.8); above(200, 0.6 * t, now); land(130); W.shrine(200, 180, 0.95, now, { fire: 0 }); W.lamp(200, 222, now, 1, 1); for (const e of [-1, 1]) { const a = e < 0 ? A : 1 - A; haze(200 + e * 108, 226, 90, 46, a, C1); for (let n = 0; n < 16; n++) { const x = 200 + e * (56 + n * 7.6 + 12 * rnd(n)), y = 202 + [0, 30, 14, 44, 22][n % 5] + 12 * rnd(n + 20); one(x, y, LEVI, 6.4, lerp(0.22, 1, a), now); if (n % 4 === 1) say(x, y, e < 0 ? -0.6 : Math.PI + 0.6, now + n, C1, a, 34, 10, 0.4); } }
    },
    sought({ now, s }) {
      const t = ramp(s, 0.2, 5.6); day(0.6); above(200, 0.5 * t, now); land(130); run(-420, 820, 176, 84, 1, { seed: 11 }); [[74, 246, harp, 1.5], [200, 244, null, 1.6], [322, 250, null, 1.4]].forEach(([x, y, f, k], n) => { const X = lerp(n === 0 ? -80 : n === 1 ? 200 : 480, x, t), Y = lerp(n === 1 ? 276 : y, y, t); if (f) f(X, Y, k, now); else if (n === 1) cymbals(X, Y - 26, k, now); else W.lyre(X, Y, k * 0.86, now, 1); haze(X, Y - 20, 60, 50, 0.6 * t); notes(now + n, X, Y - 40, C2, t, 8, 70); }); [[24, 230], [34, 252], [122, 250], [160, 238], [240, 238], [252, 258], [148, 260], [372, 236], [282, 246], [382, 256]].forEach(([x, y], n) => one(lerp(x + (x - 200) * 0.8, x, t), y, n % 2 ? LEVI : C1, 7, 1, now));
    },
    villages({ now, s }) {
      const t = cl(s / 7); sky(1); land(66); city(now, { cx: 200, cy: 142, rx: 80, ry: 34, H: 15, houses: 0.6 }); [[36, 110], [22, 196], [104, 236], [226, 248], [330, 224], [372, 150], [326, 90], [-80, 150], [480, 200], [-60, 246], [470, 100]].forEach(([x, y], i) => { const a = ramp(t, i * 0.03, i * 0.03 + 0.2); for (const [u, v] of [[-18, 0], [6, 7]]) U.house(x + u, y + v, 23, 16, 0.4 + 0.6 * a); const P = curve([x, y + 12], [lerp(x, 200, 0.3), y + 24], [lerp(x, 200, 0.6), lerp(y, 160, 0.5) + 14], [200 + (x - 200) * 0.44, 146 + (y - 146) * 0.52]); prints(P, cl(t * 1.4 - i * 0.03), C1, 0.6, 0.06); for (let n = 0; n < 6; n++) { const [X, Y] = P(cl(t * 1.4 - i * 0.03 - n * 0.055)); one(X, Y, n % 2 ? LEVI : C2, 4.4, 1, now); } if (i % 2) W.lyre(x + 30, y + 14, 0.34, now, 1); });
    },
    pure({ now, s }) {
      // 清水从盆里洒开，走过的地方墙、门和人都亮了
      const t = ramp(s, 0.4, 6.4), X = lerp(-40, 440, t); day(0.4); land(130); run(-420, 820, 178, 84, 1, { seed: 14 }); W.portal(250, 180, 1.05, { built: 1, doors: 1, open: 0.7, lit: lerp(0.2, 1, ramp(t, 0.5, 0.7)) }); g.save(); g.beginPath(); g.rect(-420, 94, 1240, 86); g.clip(); haze(X - 260, 140, 270, 90, 1.2, '255,240,206'); haze(X - 520, 140, 300, 90, 1.2, '255,240,206'); g.restore(); for (let n = 0; n < 40; n++) { const x = -70 + rnd(n) * 540, a = cl((X - x) / 60 + 0.3); one(x, 212 + 44 * rnd(n + 40), n % 3 === 1 ? ROSE : LAMP, 5.6, lerp(0.35, 1, a), now); } for (const e of [0, 1]) one(cl((X + 40) / 480) * 400 - 6 - e * 24, 204 + e * 8, e ? LEVI : PRIEST, 8, 1, now); for (let n = 0; n < 34; n++) { const q = (now * 0.7 + rnd(n)) % 1, b = -2.6 + rnd(n + 9) * 2.2, x = cl((X + 40) / 480) * 400 + Math.cos(b) * 90 * q, y = 196 + Math.sin(b) * 90 * q + 90 * q * q; ell(x, y, 1.8, 2.2); fill(`rgba(190,226,255,${(1 - q) * (t < 1 ? 1 : 0.5)})`); }
    },
    two({ now, s }) {
      // 从西南的谷门上墙，一队往右，一队往左
      const t = ramp(s, 1.2, 7.4), up = ramp(s, 0, 1.6); sky(1); above(200, 0.7 * t, now); land(60); city(now, {}); const [x0, y0] = W.P(0.33, O); if (up < 1) for (let n = 0; n < 16; n++) one(lerp(x0 - 60 - rnd(n) * 40, x0, up), lerp(y0 + 60 + 20 * rnd(n + 20), y0 - O.H, up), n % 2 ? C1 : C2, 4, 1 - ramp(up, 0.85, 1), now); choir(now, O, 0.33, 0.56, t, 18, C1, '110,226,190'); choir(now, O, 0.33, 0.13, t, 16, C2, null); if (t > 0) { const [x, y] = W.P(lerp(0.33, 0.2, t) + 0.1 * t, O); neh(x - 4, y - O.H - 3, 7, now); }
    },
    first({ now, s }) {
      // 镜头贴着墙头往右走：以斯拉在前，号和琴跟在后面
      const t = cl(s / 8), off = t * 150; day(0.6); above(260, 0.6, now); land(150); g.save(); g.translate(-off, 0); run(-420, 1020, 262, 84, 1, { seed: 21 }); W.portal(400, 264, 1.05, { built: 1, doors: 1, open: 1, lit: 1 }); g.restore(); const y = (n) => 168 - 2 * Math.abs(Math.sin(now * 4 + n)); ezra(326, y(0) - 1, 13, now); for (let n = 0; n < 3; n++) { const x = 276 - n * 34; one(x, y(n + 1), PRIEST, 8.5, 1, now); horn(x + 9, y(n + 1) - 3, 0.72, -0.5, 1, now + n * 0.3); } for (let n = 0; n < 4; n++) { const x = 162 - n * 40; one(x, y(n + 5), C1, 8, 1, now); n % 2 ? harp(x + 16, y(n + 5) + 6, 0.52, now) : W.lyre(x + 18, y(n + 5) + 7, 0.52, now, 1); notes(now + n, x + 12, y(n + 5) - 20, C1, 1, 5, 44); } for (let n = 0; n < 9; n++) one(-16 - n * 24, y(n + 9), n % 3 ? LAMP : C1, 7, 1, now);
    },
    stairs({ now, s }) {
      const t = cl(s / 7.6); sky(0.9); above(330, 0.8 * t, now); land(210); const S = (u) => [lerp(20, 330, u), lerp(246, 118, u)]; for (let n = 0; n < 13; n++) { const [x, y] = S(n / 13); box(x, y, 420 - x, 11, n % 2 ? '#3f496a' : '#48526f', '198,206,226', 0.9, 1); } U.house(110, 150, 120, 74, 1); U.house(70, 154, 60, 48, 0.8); run(330, 820, 128, 24, 1, { seed: 3 }); W.portal(372, 126, 0.86, { built: 1, doors: 1, open: 1, lit: 1 }); for (let n = 17; n >= 0; n--) { const u = t * 1.06 - n * 0.055 + 0.02, k = Math.max(-0.25, u), [x, y] = S(k), Y = (k < 0 ? 246 : y) - 7 - 2 * Math.abs(Math.sin(now * 5 + n)); n === 0 ? ezra(x, Y - 2, 11, now) : one(x, Y, n < 4 ? PRIEST : n % 2 ? C1 : LAMP, 6.6, 1, now); if (n > 0 && n < 4) horn(x + 7, Y - 2, 0.42, -0.8, 1, now + n * 0.3); }
    },
    second({ now, s }) {
      const t = ramp(s, 0.2, 7.6); sky(1); above(120, 0.6 * t, now); land(60); city(now, {}); choir(now, O, 0.33, 0.012, 0.12 + 0.88 * t, 26, C2, PRIEST, 4); { const u = lerp(0.33, 0.012, 0.12 + 0.88 * t) + 0.0115 * 27; if (u < 0.36) { const [x, y] = W.P(u, O); neh(x, y - O.H - 4, 8, now); } else { const [x, y] = W.P(0.33, O); neh(x - 10, y + 6, 8, now); } } [0.19, 0.085, 0].forEach((u, n) => { const [x, y] = W.P(u, O), a = ramp(t, [0.36, 0.68, 0.94][n], [0.42, 0.74, 1][n]); haze(x, y - 16, 34, 30, 1.2 * a); });
    },
    meet({ now, s }) {
      // 两队从两边走进来，在殿前合成一片
      const t = ramp(s, 0.2, 5.4); day(0.7); above(200, lerp(0.4, 1, t), now); land(120); W.shrine(200, 182, 1.3, now, { fire: 1 }); for (let n = 0; n < 44; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), d = 12 + m * 7.4 + 14 * rnd(n), y = 212 + [0, 34, 16, 48, 26][m % 5] + 10 * rnd(n + 50); one(200 + e * lerp(d + 230, d, ramp(t, rnd(n) * 0.2, rnd(n) * 0.2 + 0.8)), y, e < 0 ? C1 : C2, 6, 1, now); } ezra(lerp(-30, 152, t), 206, 10, now); neh(lerp(430, 248, t), 206, 11, now); for (const [x, r] of [[60, -0.7], [92, -0.9], [308, -2.2], [340, -2.45]]) { one(x, 200, PRIEST, 7, t, now); fade(t, () => horn(x + (r < -1.5 ? -6 : 6), 194, 0.62, r, 1, now + x)); } notes(now, 200, 210, C2, t, 22, 130);
    },
    far({ now, s }) {
      // 欢乐声一圈圈传过山，远处的村子和牧人都抬头
      const t = ramp(s, 0.2, 7), o = { cy: 146, rx: 104, ry: 46, H: 19 }; sky(1); above(200, 1, now); land(62); for (let n = 0; n < 5; n++) { const q = (now * 0.17 + n / 5) % 1; g.beginPath(); for (let m = 0; m <= 48; m++) { const b = (m / 48) * TAU, w = 1 + 0.03 * Math.sin(m * 1.3 + n * 2); g.lineTo(200 + Math.cos(b) * (110 + q * 360) * w, 150 + Math.sin(b) * (48 + q * 170) * w); } ink('255,226,158', 0.55 * (1 - q) * t, 1.5); } haze(200, 146, 150, 80, 1); city(now, o); for (let n = 0; n < 50; n++) { const b = n * 2.4, d = Math.sqrt((n + 0.5) / 50), x = 200 + Math.cos(b) * 78 * d, y = 158 + Math.sin(b) * 22 * d; one(x, y - 5 * Math.abs(Math.sin(now * 3 + n)), [LAMP, ROSE, KID][n % 3], n % 3 === 2 ? 3 : 4, 1, now); } [[24, 112], [20, 214], [120, 246], [286, 250], [376, 208], [372, 110], [-90, 170], [490, 170], [-70, 250], [480, 250]].forEach(([x, y], n) => { const a = ramp(t, 0.35 + n * 0.03, 0.6 + n * 0.03); U.house(x, y, 26, 18, a); for (let m = 0; m < 3; m++) one(x - 10 + m * 11, y + 9 - 3 * a * Math.abs(Math.sin(now * 3 + n + m)), LAMP, 4, lerp(0.3, 1, a), now); });
    },
    store({ now, s }) {
      const t = ramp(s, 0.2, 6.6); day(0.5); land(132); W.shrine(116, 184, 1.05, now, { fire: 0 }); box(218, 118, 150, 80, '#1c2442', '214,204,186', 0.9, 1.4); seg(211, 118, 375, 118, '214,204,186', 1, 4); seg(224, 158, 362, 158, '196,146,96', 1, 2.6); W.lamp(292, 136, now, 1, 0.7); for (let n = 0; n < 12; n++) { const a = cl(t * 14 - n - 1), x = 234 + (n % 6) * 23, y = n < 6 ? 197 : 157; if (a > 0) n % 3 === 1 ? sack(x, y, 0.5 * a) : jar(x, y, 20 * a); } for (let n = 0; n < 5; n++) { const q = cl(t * 1.7 - n * 0.16), x = lerp(-60, 288, q), y = 250 - 38 * ramp(q, 0.7, 1); if (q >= 1) continue; one(x - 14, y, n % 2 ? ROSE : LAMP, 6.6, 1, now); n % 3 === 0 ? sheaf(x + 6, y + 9, 0.8) : n % 3 === 1 ? jar(x + 6, y + 9, 22) : sack(x + 6, y + 9, 0.62); } for (const [x, y, c] of [[70, 212, PRIEST], [98, 206, PRIEST], [134, 206, PRIEST], [162, 212, LEVI], [186, 220, LEVI]]) one(x, y, c, 7.5, 1, now); for (const x of [240, 344]) one(x, 214, LEVI, 7, 1, now);
    },
    long({ now, s }) {
      // 夜里歌手领了自己的一份；歌声往上，浮出从前那张琴和那一班人
      const t = ramp(s, 1.2, 6); sky(1); moon(338, 38, 0.8, 0); land(160); for (let n = 0; n < 9; n++) { const x = 52 + n * 37, y = 222 + 14 * rnd(n); one(x, y, n % 4 === 3 ? LAMP : C1, 7, 1, now); n % 2 ? jar(x + 14, y + 18, 18) : sack(x + 14, y + 18, 0.44); say(x, y, -Math.PI / 2, now + n * 0.4, C1, t, 40, 12, 0.35); } haze(190, 104, 170 * t + 1, 74, 1.1 * t); fade(0.95 * t, () => { W.lyre(150, 142, 1.5, now, 1); harp(230, 136, 1.2, now); }); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1; one(190 + e * (74 + 9 * Math.floor(n / 2) + 6 * rnd(n)), 96 + 48 * rnd(n + 13), n === 0 ? GOLD : '255,232,186', n === 0 ? 8 : 4.6, 0.85 * ramp(t, n * 0.04, n * 0.04 + 0.5), now); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
