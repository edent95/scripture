// 《民数记》第 3 章故事版的画面：亚伦的儿子；利未人交给亚伦当帮手，代替头生的归上帝；三族各守一边、各管一样；多出来的二百七十三人用银子赎。
// 摩西 金加一根杖，亚伦 橙，他的儿子 小一点的橙，利未人 淡紫，以色列人 蓝白。会幕与营地从 numbers-2.js 的 camp12(K) 来。一点淡紫小光 = 一千个利未人（数点的那几刻）。
// 拿答和亚比户的死只画两点光熄成空圈；埃及那一夜只画一盏盏灯灭。上帝没有样子，只有光。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, RED, SAND, STRAW } from './legacy/exodus-1.js';
import { SILVER } from './exodus-26.js';
import { LEVI } from './numbers-1.js';
import { camp12 } from './numbers-2.js';

const RND = (() => { const r = seeded(403); return Array.from({ length: 900 }, () => r()); })();
export const BEATS = [
  ['亚伦有四个儿子', 'four', 7], ['献上外来的火', 'strange', 8], ['剩下以利亚撒和以他玛', 'two', 7],
  ['叫利未支派近前来', 'near', 7.5], ['看守会幕的一切器具', 'keep', 7.5], ['祭司的职分只归亚伦', 'door', 7],
  ['利未人要归上帝', 'swap', 8], ['说的是他们离开埃及的那一夜', 'egypt', 8],
  ['这一次连小孩也数', 'month', 7.5], ['利未有三个儿子', 'three', 7.5],
  ['革顺人七千五百人', 'gersh1', 7.5], ['他们看守的是布和皮', 'gersh2', 8], ['哥辖人八千六百人', 'koh1', 7.5], ['他们看守的是最神圣的东西', 'koh2', 8], ['总管他们的是以利亚撒', 'chief', 7],
  ['米拉利人六千二百人', 'mer1', 7.5], ['他们看守的是撑起帐幕的架子', 'mer2', 8], ['在帐幕前面、朝日出的那一边', 'east', 7.5], ['利未人一共二万二千人', 'lsum', 7.5],
  ['摩西又去数以色列人头生的儿子', 'first', 8], ['连牲畜也一样', 'cattle', 7], ['一个抵一个', 'extra', 8.5], ['每人交五舍客勒银子', 'five', 7], ['一千三百六十五舍客勒', 'silver', 7.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, ink, light, path, seg, sky } = K, C = camp12(K), { altar, ark, center, day, earth, fade, far, fire, frontView, glow, gone, ground, heap, incense, laver, lampstand, land, levite, levites, longTent, moonAt, moses, near, one, ox, people, prints, quad, shape, sheep, shrine, spark, spot, table, tribe, view, words } = C;
  const priest = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now);
  /** 一块碎银：银子按重量称，不是钱币 */
  const lump = (x, y, r, n = 0, a = 1) => fade(a, () => { const S = () => { path(Array.from({ length: 7 }, (_, m) => { const t = (m / 7) * TAU + n, q = r * (0.78 + RND[(n * 7 + m) % 900] * 0.4); return [x + Math.cos(t) * q * 1.15, y + Math.sin(t) * q * 0.75]; })); g.closePath(); }; S(); fill('#a3aec8'); ink('246,250,255', 1, 1); seg(x - r * 0.4, y - r * 0.25, x + r * 0.2, y - r * 0.4, '250,252,255', 0.8, 1); });
  /** 火盆：浅铜盆，长柄。盆口中间在 (x, y) */
  const pan = (x, y, k, now, f = 1) => { shape([[x + 14 * k, y + 1 * k], [x + 26 * k, y - 1 * k, x + 34 * k, y + 5 * k]]); ink('70,38,26', 1, 5 * k); shape([[x + 14 * k, y + 1 * k], [x + 26 * k, y - 1 * k, x + 34 * k, y + 5 * k]]); ink('226,148,90', 1, 3 * k); shape([[x - 15 * k, y], [x - 12 * k, y + 9 * k, x, y + 9 * k], [x + 12 * k, y + 9 * k, x + 15 * k, y]]); g.closePath(); fill('#7a452e'); ink('226,148,90', 1, 1.2); ell(x, y, 15 * k, 4 * k); fill('#2a1814'); ink('255,200,150', 1, 1.1); if (f > 0) { glow(x, y - 6 * k, 40 * k, 0.6 * f); for (let n = 0; n < 4; n++) C.tongue(x + (n - 1.5) * 6 * k, y + 1, (20 + RND[n] * 10) * k * f, 6 * k, now * 3 + n * 2, f); } };
  /** 帐幕一边的利未人：先看见整座营，再推近那一边，一点一千人走到位 */
  const flank = (sd, n, s, now, d) => { const w = { W: [-62, 8, 232, 178], S: [0, -40, 200, 176], N: [0, 40, 200, 172], E: [62, 0, 178, 180] }[sd], k = ramp(s, 0, 3), V = ground({ x: w[2], y: w[3], fx: w[0], fy: w[1], k: lerp(1.5, 2.9, k) }), H = lerp(66, 58, k); land(H + 8, d); const T = (l) => l.forEach((i) => tribe(V, i, now, { a: 0.34, lit: 0.2 })); T([10, 9, 11, 7, 4, 6, 3]); const [x, y] = C.V(V, ...C.LEVI_AT[sd]), H2 = () => { const q = ramp(s, 1.4, 6); glow(x, y, 90, 0.35 * q, LEVI); heap(x, y, 0, q, { c: LEVI, n, k: 2.5, now, flat: sd === 'W' ? 1.1 : 0.42, from: [x + (sd === 'W' ? -200 : 0), y + (sd === 'N' ? -40 : 80)] }); }; if (sd !== 'S') H2(); center(V, now, { fire: 0.8 }); if (sd === 'S') H2(); T([8, 5, 1, 0, 2]); };

  return {
    four: ({ s, now }) => {
      // 亚伦和四个儿子，油一滴滴落下，一个接一个亮起来
      land(116, 0.4); shrine(frontView({ x: 96, y: 168, k: 7.6 }), now, { screen: 1 }); const X = [150, 214, 278, 342]; priest(82, 222, 10, now); X.forEach((x, n) => { const q = ramp(s, 0.4 + n * 1.35, 1.8 + n * 1.35), y = 226 + (n % 2) * 9; glow(x, y, 40, 0.6 * q, '255,226,150'); if (q > 0 && q < 1) { C.oilHorn(x + 3, y - 62, 0.6, 1); for (let m = 0; m < 5; m++) { const u = (now * 0.9 + m / 5) % 1; ell(x, y - 54 + u * 46, 2, 3.4); fill(`rgba(255,226,150,${1 - u * 0.4})`); } } priest(x, y, n < 2 ? 7.6 : 6.6, now, 0.45 + 0.55 * q); });
    },
    strange: ({ s, now }) => {
      // 两点光各端着一个火盆走到会幕前；帐里的光亮了一下，两点光熄成空圈，火盆落在地上
      land(110, 0.16); const V = frontView({ x: 284, y: 198, k: 11.5 }), a = ramp(s, 0, 2.6), b = ramp(s, 3, 3.8), c = 1 - ramp(s, 4.2, 6.8); glow(...V(30, 5, 5), 90 + 120 * b * c, 0.3 + 0.65 * b * c, CORE); shrine(V, now, { screen: 1 }); [[96, 226], [160, 246]].forEach(([x, y], n) => { const X = lerp(x - 130, x, a), drop = ease(cl((s - 3.6) * 2)); pan(X + 30, y - 12 + drop * 14, 1.05, now, 1 - ramp(s, 3.8, 5)); if (b < 1) light(X, y, 7.4, AARON, 1 - b); if (b > 0) gone(X, y, 7.4, b); });
    },
    two: ({ s, now }) => {
      // 坛前：亚伦身边只剩两个儿子，两个熄了火的火盆留在后面
      land(114, 0.36); const q = ramp(s, 0.2, 4.6); pan(48, 176, 0.7, now, 0); pan(112, 164, 0.62, now, 0); altar(near({ x: 266, y: 236, k: 22 }), 0, 0, now, { poles: 0, fire: 0.5 + 0.5 * q }); C.smoke(270, 158, 130, 34, now, 0.8 * q); priest(166, 232, 10, now); [[96, 214], [116, 254]].forEach(([x, y], n) => { const X = lerp(x - 70, x + 14, q); glow(X, y, 32, 0.4 * q); priest(X, y, 7, now); });
    },
    near: ({ s, now }) => {
      // 一大群淡紫的光从左边走来，停在亚伦面前
      land(112, 0.44); shrine(frontView({ x: 316, y: 176, k: 8.6 }), now, { screen: 1 }); for (let n = 0; n < 34; n++) { const [u, v] = spot(n, 34, 7), q = ramp(s, RND[n] * 1.6, 3.6 + RND[n + 40] * 2.4), x = lerp(-90 - RND[n + 80] * 160, 122 + u * 74, q), y = 222 + v * 34; levite(x, y - Math.abs(Math.sin(s * 4 + n)) * 2 * (q < 1 ? 1 : 0), 4.8); } priest(262, 222, 10, now); priest(290, 236, 6.6, now); priest(296, 210, 6.6, now); moses(224, 190, 1.6);
    },
    keep: ({ s, now }) => {
      // 帐幕剖开看：利未人站在外面守着，里面的器具一件件亮
      land(108, 0.3); const V = view({ x: 206, y: 210, k: 9.4 }); shrine(V, now, { linen: 0, cut: 1, veil: 1 }); const q = (n) => ramp(s, 0.2 + n, 1.5 + n); fade(0.15 + 0.85 * q(0), () => ark(V, 5, 5, now, { turn: 1, shine: q(0) })); fade(0.15 + 0.85 * q(1), () => incense(V, 13.5, 5, now, { poles: 0 })); fade(0.15 + 0.85 * q(2), () => table(V, 22, 8, now, { poles: 0 })); fade(0.15 + 0.85 * q(3), () => lampstand(V, 22, 1.8, now, { lit: 7 * q(3) })); for (let n = 0; n < 9; n++) { const a = ramp(s, n * 0.5, 1.6 + n * 0.5), [x, y] = V(29 - n * 3.6, -2.6 - (n % 2) * 1.2, 0); levite(lerp(400, x, a), lerp(270, y, a), 5.8); }
    },
    door: ({ s, now }) => {
      // 只有亚伦父子走进门帘里面；别人停在外面的绳子前
      land(110, 0.22); const V = frontView({ x: 236, y: 208, k: 13 }), a = ramp(s, 0.4, 4.4); glow(...V(30, 5, 4), 100, 0.5 + 0.2 * a, GOLD); shrine(V, now, { screen: 1 }); [[0, 10, 9], [0.9, 6.6, 6.6], [1.8, 6.6, 6.6]].forEach(([d, , r], n) => { const t = ramp(s, 0.4 + d, 4.6 + d), [x1, y1] = V(30.6, 5 + (n - 1) * 1.6, 1.4), [x, y] = [lerp(60 + n * 34, x1, t), lerp(238, y1, t)]; priest(x, y, r, now, 1 - ramp(s, 4.4 + d * 0.6, 5.4 + d * 0.6) * 0.75); }); const Y = (x) => 246 + Math.sin(x * 0.05) * 2.5; for (const [c, w] of [['60,44,34', 4.4], [STRAW, 2.2]]) { path(Array.from({ length: 41 }, (_, n) => [20 + n * 9, Y(n * 9) - 12])); ink(c, 1, w); } for (const x of [22, 110, 204, 296, 378]) seg(x, Y(x) + 4, x + 1, Y(x) - 18, '196,150,100', 1, 3.6); [[60, 0], [96, 1], [146, 2], [258, 3], [318, 4], [350, 5]].forEach(([x, n]) => light(x, lerp(296, 262 + (n % 2) * 5, ramp(s, 0, 2.4 + n * 0.3)), 5.4, LAMP, 0.95));
    },
    swap: ({ s, now }) => {
      // 每一家的长子本来都站在光里；利未人走进来，一个个换下他们，长子回到自己家
      land(104, 0.3); const q = (n) => ramp(s, 1.4 + n * 0.5, 3.4 + n * 0.5); glow(200, 176, 150, 0.6, GOLD); glow(200, 176, 70, 0.4, CORE); const H = [[36, 232], [100, 252], [168, 262], [236, 262], [304, 252], [368, 232]], A = [[126, 166], [158, 188], [188, 160], [218, 186], [248, 162], [276, 184]]; H.forEach(([x, y], n) => { longTent(x, y - 8, 0.52, 0.5); const [ax, ay] = A[n], t = q(n), B = [lerp(ax, x + (n < 3 ? 22 : -22), t), lerp(ay, y, t)]; light(...B, 6, LAMP, 1); for (let m = 0; m < 3; m++) spark(x - 10 + m * 9, y + 4 + (m % 2) * 3, 3, LAMP); const e = n < 3 ? -40 : 440; levite(lerp(e, ax, t), lerp(130 + n * 8, ay, t), 6.6, t); });
    },
    egypt: ({ s, now }) => {
      // 夜里：左边一间间屋子的灯灭了；右边门框上有记号的屋子还亮着，里面那一点光变成金色
      sky(1); dawn(0.06); far(134, 0.5); earth(140, '#1f1c30', SAND, 0.5); moonAt(300, 48, 13, 1, 1); const hut = (x, y, k, lit, mark) => { const w = 62 * k, h = 38 * k; C.house(x - w / 2, y, w, h, 0, '#2a2634'); quad([[x - 8 * k, y], [x - 8 * k, y - 22 * k], [x + 8 * k, y - 22 * k], [x + 8 * k, y]], `rgb(${Math.round(20 + 180 * lit)},${Math.round(18 + 116 * lit)},${Math.round(30 + 44 * lit)})`, SAND, 0.9, 1); if (lit > 0.03) glow(x, y - 10 * k, 46 * k, 0.45 * lit); if (mark) for (const p of [[-9, 0, -9, -23], [9, 0, 9, -23], [-10, -23.5, 10, -23.5]]) seg(x + p[0] * k, y + p[1] * k, x + p[2] * k, y + p[3] * k, '176,52,48', 1, 3 * k); }; [[-96, 172, 0.9], [-20, 166, 0.8], [52, 176, 1], [132, 168, 0.85], [6, 226, 1.35], [106, 236, 1.4]].forEach(([x, y, k], n) => { const f = 1 - ramp(s, 1 + n * 0.75, 1.9 + n * 0.75); hut(x, y, k, 0.12 + 0.88 * f, 0); if (f > 0.02) light(x + 18 * k, y + 5, 4 * k, RED, f); else gone(x + 18 * k, y + 5, 4 * k, 0.8); }); [[226, 176, 1], [312, 170, 0.9], [396, 178, 1], [244, 238, 1.4], [354, 232, 1.35], [470, 230, 1.3]].forEach(([x, y, k], n) => { const q = ramp(s, 3.4 + n * 0.3, 5.4 + n * 0.3); hut(x, y, k, 1, 1); light(x - 16 * k, y + 5, 3.4 * k, LAMP, 1); if (q > 0) glow(x + 17 * k, y + 5, 24 * k, 0.6 * q, GOLD); light(x + 17 * k, y + 5, 4 * k, q > 0.5 ? GOLD : LAMP, 1); });
    },
    month: ({ s, now }) => {
      // 帐篷门口一点很小的光；月亮从一线到圆、再缺下去，走完一个月，小光也被数进去，旁边是大大小小的家人
      const k = cl(s / 6); sky(1); dawn(0.1); far(134, 0.6); earth(140, '#28213a', SAND, 0.5); const lit = Math.sin(k * Math.PI); moonAt(lerp(70, 330, k), 92 - Math.sin(k * Math.PI) * 50, 14, Math.max(0.07, lit), 1); longTent(206, 214, 1.7, 0.9); const q = ramp(s, 5.4, 6.8); [[96, 236, 8], [130, 250, 6.4], [292, 240, 7.4], [324, 252, 5.4], [262, 254, 4.6]].forEach(([x, y, r]) => levite(x, y, r)); glow(202, 236, 40, 0.3 + 0.6 * q, LEVI); levite(202, 236, 2 + 1.4 * k); if (s > 5) C.pebble(lerp(340, 206, q), lerp(200, 262, q) - Math.sin(q * Math.PI) * 30, 4.4); moses(364, 214, 1.7);
    },
    three: ({ s, now }) => {
      // 一点光分成三点，三点又各带出一族：左、下、右
      land(112, 0.34); const a = ramp(s, 0.4, 2.4), D = [[292, 146], [326, 200], [216, 236]]; glow(84, 164, 50, 0.6, LEVI); D.forEach(([x, y], i) => { prints((t) => [lerp(84, x, t), lerp(164, y, t) + Math.sin(t * Math.PI) * 10], a, LEVI, 1.1, 0.09); const X = lerp(84, x, a), Y = lerp(164, y, a); const n = [2, 4, 2][i]; for (let c = 0; c < n; c++) { const t = (c / n) * TAU + 0.5 + i, q = ramp(s, 2.8 + c * 0.5, 4.6 + c * 0.5), cx = X + Math.cos(t) * 40 * q, cy = Y + Math.sin(t) * 20 * q; for (let m = 0; m < 6; m++) { const [u, v] = spot(m, 6, c * 9 + i * 40); levite(cx + u * 13 * q, cy + v * 8 * q, 2.8, q); } } levite(X, Y, 7.4, a > 0.02 ? 1 : 0); }); levite(84, 164, 9);
    },
    gersh1: ({ s, now }) => flank('W', 7.5, s, now, 0.5),
    gersh2: ({ s, now }) => {
      // 细麻幔子、山羊毛罩篷、红公羊皮、最外面的皮，一层层落到架子上，门帘挂好
      land(108, 0.42); const V = view({ x: 206, y: 210, k: 9 }), q = (n) => ramp(s, 0.2 + n * 1.3, 1.6 + n * 1.3); shrine(V, now, { linen: q(0), goat: q(1), ram: q(2), hide: q(3), screen: s > 5.4 ? ramp(s, 5.4, 7) : 0 }); for (let n = 0; n < 7; n++) levite(...V(2 + n * 4.4, -2.8 - (n % 2) * 0.9, 0), 6); levite(...V(33, 2, 0), 6); levite(...V(33, 8, 0), 6);
    },
    koh1: ({ s, now }) => flank('S', 8.6, s, now, 0.56),
    koh2: ({ s, now }) => {
      // 柜、桌子、灯台、香坛、祭坛，一件件亮出来，各有利未人守着
      land(120, 0.3); const q = (n) => ramp(s, 0.1 + n * 1.25, 1.4 + n * 1.25), I = (n, x, y, r, f) => { const a = q(n); glow(x, y - 24, 66, 0.3 * a, GOLD); fade(a, f); levite(x - r, y + 3, 6, a); levite(x + r, y + 5, 6, a); }; I(3, 96, 172, 34, () => incense(near({ x: 96, y: 172, k: 24 }), 0, 0, now, { poles: 0 })); I(4, 304, 176, 58, () => altar(near({ x: 304, y: 174, k: 13 }), 0, 0, now, { poles: 0, fire: 0.8 })); I(2, 196, 196, 42, () => lampstand(near({ x: 196, y: 196, k: 26 }), 0, 0, now, { lit: 7 })); I(0, 92, 252, 66, () => ark(near({ x: 92, y: 250, k: 27 }), 0, 0, now, {})); I(1, 304, 254, 52, () => table(near({ x: 304, y: 252, k: 27 }), 0, 0, now, { poles: 0 }));
    },
    chief: ({ s, now }) => {
      // 一点橙光沿着帐幕走，三族的利未人依次向他亮起来
      const V = ground({ y: 176, k: 2.15 }), q = cl(s / 6), t = lerp(-0.1, 1, q); land(66, 0.36); const on = (a) => 0.35 + 0.65 * ramp(q, a, a + 0.2); levites(V, now, on(0.7), 'N'); levites(V, now, on(0.4), 'W'); center(V, now, {}); levites(V, now, on(0.1), 'S'); const W = [[70, -10], [40, -42], [-10, -44], [-60, -34], [-66, 10], [-52, 40], [0, 40], [50, 40]], m = cl(t) * 7, i = Math.min(6, Math.floor(m)), P = (u) => { const j = Math.min(6, Math.floor(u)); return C.V(V, lerp(W[j][0], W[j + 1][0], u - j), lerp(W[j][1], W[j + 1][1], u - j)); }; prints((u) => P(u * 7), m / 7, AARON, 1.1, 0.03); const [x, y] = P(Math.min(6.99, m)); glow(x, y, 50, 0.6, AARON); priest(x, y, 8.4, now); if (i > 90) levite(0, 0, 1);
    },
    mer1: ({ s, now }) => flank('N', 6.2, s, now, 0.34),
    mer2: ({ s, now }) => {
      // 板一块块竖起来，横闩穿过去，柱子立好；前面地上是钉绳子的木桩
      land(108, 0.42); const V = view({ x: 206, y: 200, k: 8.8 }); shrine(V, now, { north: 20 * cl(s / 1.8), west: 8 * cl((s - 1.4) / 1.2), south: 20 * cl((s - 2.4) / 2), bars: 2 * ramp(s, 4.4, 6), linen: 0, goat: 0, ram: 0, hide: 0 }); for (let n = 0; n < 6; n++) { const a = ramp(s, 4 + n * 0.3, 5.2 + n * 0.3), x = 74 + n * 54, y = 244 + (n % 2) * 5; if (a <= 0) continue; C.pillar(near({ x, y, k: 9 }), 0, 0, 5, { to: 'silver', base: 'bronze', a }); shape([[x, y - 42], [x + 12, y - 16, x + 22, y + 8]]); ink(STRAW, a, 1.4); seg(x + 20, y + 1, x + 24, y + 12, '196,150,100', a, 3.4); } for (let n = 0; n < 6; n++) { const [x, y] = V(3 + n * 5, -3, 0); levite(x, y + 2, 6); }
    },
    east: ({ s, now }) => {
      // 天亮，太阳从东边升起；摩西、亚伦和两个儿子从南边走到会幕门前，在那里扎营
      const k = ramp(s, 0, 5), V = ground({ x: 150, y: 184, k: 3, fx: 52 }); land(76, 0.3 + 0.35 * k); glow(330, 74, 140, 0.55 * k, '246,190,120'); g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 470); g.clip(); C.sun(330, 92 - 44 * k, 12, now); g.restore(); center(V, now, { fire: 0.8 }); const [x, y] = C.V(V, 78, 0), e = 1 - ramp(s, 0.4, 4.2); C.lowTent(x + 26, y - 22, 1.5 * (0.4 + 0.6 * (1 - e)), 0.6, 1 - e); C.lowTent(x + 46, y + 30, 1.5 * (0.4 + 0.6 * (1 - e)), 0.6, 1 - e); moses(x - 4 - e * 30, y - 2 + e * 90, 1.9); priest(x + 24 - e * 30, y + 6 + e * 90, 9, now); priest(x + 54 - e * 30, y - 6 + e * 90, 6.4, now); priest(x + 62 - e * 30, y + 14 + e * 90, 6.4, now);
    },
    lsum: ({ s, now }) => {
      // 三族合成一堆：二十二点光
      land(112, 0.3); const q = ramp(s, 1.2, 5.6); glow(200, 214, 130, 0.35 * q, LEVI); let m0 = 0; [[78, 178, 7], [200, 150, 8], [322, 178, 7]].forEach(([x, y, n], i) => { for (let m = 0; m < n; m++) { const [u, v] = spot(m, n, i * 50), [a, b] = spot(m0++, 22, 77); levite(lerp(x + u * 30, 200 + a * 82, q), lerp(y + v * 15, 218 + b * 34, q), 6.4); } }); moses(330, 246, 1.8); priest(362, 250, 7.4, now);
    },
    first: ({ s, now }) => {
      // 摩西从一家家帐篷前走过，每一家门口有一点光亮起来
      land(108, 0.5); const H = [[-60, 150, 0.62], [34, 146, 0.6], [128, 152, 0.64], [224, 146, 0.6], [322, 152, 0.64], [420, 148, 0.6], [-10, 206, 0.95], [116, 212, 1], [250, 206, 0.95], [380, 212, 1]], q = s / 6.4; H.forEach(([x, y, k], n) => { longTent(x, y, k, 0.35); const o = n < 6 ? n / 10 : 0.6 + (3 - (n - 6)) / 10, a = ramp(q, o, o + 0.12); for (let m = 0; m < 3; m++) spark(x - 16 * k + m * 14 * k, y + 12 * k + (m % 2) * 4, 3 * k + 1, LAMP, 0.7); glow(x + 26 * k, y + 14 * k, 30 * k, 0.7 * a, GOLD); light(x + 26 * k, y + 14 * k, 5.4 * k + 1, a > 0.5 ? '255,232,186' : LAMP, 0.55 + 0.45 * a); }); const t = cl(q) * 2; moses(t < 1 ? lerp(-60, 400, t) : lerp(400, 0, t - 1), t < 1 ? 176 : lerp(178, 246, cl((t - 1) * 6)), 1.8);
    },
    cattle: ({ s, now }) => {
      // 右边一家的头生牛羊回到群里，左边利未人的牛羊走到前面
      land(116, 0.52); longTent(330, 158, 0.8, 0.4); const q = ramp(s, 0.4, 5.4), w = q > 0 && q < 1 ? s * 4 : 0; ox(lerp(210, 300, q), 206, 0.8, w); sheep(lerp(176, 352, q), 224, 0.95, w, 0); light(384, 214, 6.6, LAMP, 1); glow(196, 236, 80, 0.4 * q, GOLD); K.at(lerp(-60, 156, q), 246, 0, () => ox(0, 0, 0.95, w + 1)); K.at(lerp(-120, 82, q), 254, 0, () => sheep(0, 0, 1.1, w + 2, 0)); K.at(lerp(-150, 40, q), 240, 0, () => sheep(0, 0, 1, w, 0)); levite(lerp(-20, 206, q), 228, 7.4);
    },
    extra: ({ s, now }) => {
      // 左边利未人一个个走过去，和右边头生的一个配一个；最后剩下几个没有人配
      land(108, 0.3); for (let n = 0; n < 24; n++) { const [u, v] = spot(n, 21.5, 3), x = 200 + u * 158, y = 172 + v * 44, q = ramp(s, n * 0.17, 1.6 + n * 0.17); if (n < 21) { light(x + 9, y, 4.8, LAMP, 1); levite(lerp(-60 - n * 9, x - 6, q), lerp(258, y + 2, q), 4.8); } } const a = ramp(s, 5, 7); [[196, 232], [222, 244], [172, 248]].forEach(([x, y], n) => { glow(x, y, 30, 0.6 * a, '255,226,150'); light(x, lerp(204 + n * 4, y, a), 6.4, LAMP, 1); });
    },
    five: ({ s, now }) => {
      // 一个人面前，银子一块块放下，一共五块
      land(118, 0.36); glow(200, 226, 110, 0.3, SILVER); const CL = () => { shape([[84, 224], [140, 214, 206, 219], [270, 214, 318, 222], [328, 238, 316, 258], [250, 252, 196, 260], [130, 254, 78, 262], [88, 244, 84, 224]]); g.closePath(); }; CL(); fill('#4c4150'); g.save(); CL(); g.clip(); for (const v of [229, 233, 246]) { shape([[70, v + 3], [150, v - 5, 210, v], [270, v - 4, 330, v + 1]]); ink(v === 233 ? '206,120,104' : '196,176,190', 0.7, v === 233 ? 2.4 : 1.1); } g.restore(); CL(); ink('206,190,206', 0.9, 1.1); for (let n = 0; n < 11; n++) { const y = 218 + n * 3.6; seg(321 - Math.abs(n - 4) * 0.6, y, 329, y + 1.4, '206,190,206', 0.8, 1); seg(83, y + 5, 75, y + 6.4, '206,190,206', 0.8, 1); } light(74, 196, 9, LAMP, 1); [0, 1, 2, 3, 4].forEach((n) => { const q = cl((s - 0.4 - n * 1.05) / 0.9), x = 132 + n * 34 + (n % 2) * 4, y = 236 + (n % 2) * 5; if (q > 0) lump(lerp(88, x, ease(q)), lerp(200, y, q) - Math.sin(q * Math.PI) * 34, 13, n * 5 + 1); }); moses(334, 200, 1.8);
    },
    silver: ({ s, now }) => {
      // 一大堆碎银；摩西把它送到亚伦和儿子面前
      land(114, 0.36); shrine(frontView({ x: 330, y: 160, k: 6.8 }), now, { screen: 1 }); const cx = lerp(84, 214, ramp(s, 3.4, 6.4)); ell(cx, 246, 74, 11); fill('rgba(8,8,20,0.4)'); glow(cx, 226, 90, 0.35, SILVER); const W = [15, 13, 11, 8, 5]; let n = 0; W.forEach((w, r) => { for (let m = 0; m < w; m++, n++) if (s * 17 > n) lump(cx + (m - (w - 1) / 2) * 9.4 + (RND[n + 300] - 0.5) * 7, 246 - r * 6.6 + (RND[n + 400] - 0.5) * 4, 5 + RND[n + 500] * 2.6, n); }); moses(cx - 80, 240, 1.9); priest(312, 236, 10, now); priest(340, 224, 6.6, now); priest(346, 250, 6.6, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
