// 《民数记》第 9 章故事版的画面：在旷野守逾越节，不能守的人下个月补守；云停就扎营，云起就走。
// 摩西 金加一根杖，亚伦 橙，以色列人 蓝白，利未人 淡紫，寄居的外人 绿白。上帝没有样子，只有云、火、光。
// 逾越节在正月十四，月亮快圆；二月十四又圆一次。月相照日子走。营地与起行的队伍来自 numbers-2.js 的 camp12，云柱火柱来自 exodus-13.js。
// 逾越节的席上只画饼、苦菜、火和空陶盘；羊羔只画活的。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, FIRE, SAND } from './exodus-1.js';
import { passProps } from './exodus-12.js';
import { pillarProps } from './exodus-13.js';
import { camp12 } from './numbers-2.js';

const RND = (() => { const r = seeded(409); return Array.from({ length: 1400 }, () => r()); })(), GUEST = '176,226,190';
export const BEATS = [
  ['出埃及以后第二年的正月', 'month', 7.5], ['百姓就在西奈旷野守了', 'keep', 7.5],
  ['可是有几个人碰过死人', 'kept', 7.5], ['他们当天就来问摩西', 'ask', 7], ['摩西说', 'wait', 7.5],
  ['耶和华的回答是', 'second', 8], ['配着无酵饼和苦菜吃', 'meal', 7.5], ['一点也不留到早晨', 'dawn', 7.5],
  ['洁净又没有出门的人', 'cut', 7.5], ['寄居的外人如果也想守', 'guest', 8],
  ['立起帐幕的那一天', 'cloud', 8], ['到了晚上', 'fire', 8], ['云什么时候升上去', 'rise', 8.5], ['云在哪里停下', 'settle', 8.5],
  ['云停很多日子', 'many', 9], ['有时候云只停几天', 'few', 8.5], ['两天也好', 'long', 9], ['他们照耶和华的吩咐扎营', 'way', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, ink, light, path, seg, sky } = K, C = camp12(K), { bread, dish, herbs } = passProps(K), { cloud, column } = { cloud: pillarProps(K).cloud ?? C.cloud, column: pillarProps(K).column }, { day, earth, fade, far, fire, folk, frontView, glow, ground, land, levite, longTent, lowTent, moonAt, moses, near, one, quad, shape, sheep, shrine, spark, spot, view, whole, words } = C;
  const door = (now, x, y, k) => shrine(frontView({ x, y, k }), now, { screen: 1 });
  /** 高处看整座营：day 0 夜 1 昼 */
  const wide = (d, y = 76) => { sky(1 - 0.75 * d); dawn(0.08 + 0.55 * d); far(y - 4, 0.6); earth(y, `rgb(${Math.round(lerp(30, 58, d))},${Math.round(lerp(26, 46, d))},${Math.round(lerp(44, 60, d))})`, SAND, 0.5); };
  /** 会幕顶上的一团云；lit 云里有多少火 */
  const over = (V, now, { up = 0, lit = 0.15, a = 1, dx = 0, z = 1 } = {}) => { const [x, y] = C.V(V, -17, 0, 10), k = V.k; if (lit > 0.3) { glow(x + dx, y - up, 130 * k * lit, 0.6 * lit * a, FIRE); glow(x + dx, y - up, 60 * k * lit, 0.6 * lit * a, CORE); } cloud(x + dx, y - up - 4 * k, 27 * k * z, 9.5 * k * z, now, lit * 0.8, a, 40, 20); };
  /** 走日子：u 第几天（带小数），太阳月亮从东到西走，返回白昼有多亮。东在右 */
  const clock = (u, now, y = 74) => { const t = ((u % 1) + 1) % 1, d = cl(Math.sin(t * TAU) * 1.7 + 0.12), clip = (f) => { g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 400 + y); g.clip(); f(); g.restore(); }; return { d, draw: () => clip(() => { if (t < 0.5) C.sun(lerp(392, 8, t * 2), y + 10 - Math.sin(t * 2 * Math.PI) * 56, 10, now); else moonAt(lerp(392, 8, t * 2 - 1), y + 10 - Math.sin((t * 2 - 1) * Math.PI) * 54, 9, cl(0.12 + (u % 29) / 15, 0.12, 1), 1); }) }; };
  /** 坐在火边的一家：帐篷、火、几点光 */
  const home = (x, y, k, now, q, n = 5, a = 1) => { longTent(x, y, k, 0.3 + 0.5 * q); fire(x + 6 * k, y + 32 * k, 0.55 * k * (0.3 + 0.7 * q), now, q); for (let m = 0; m < n; m++) { const [u, v, r] = [[-42, 34, 5.4], [-30, 18, 4], [-14, 44, 4], [34, 40, 5.4], [46, 22, 4.4]][m]; light(x + 6 * k + u * k, y + v * k, r * k, LAMP, a); } };

  return {
    month: ({ s, now }) => {
      // 月亮从一线长到快圆，升到营地上空；黄昏时，一家家火点起来
      const q = cl(s / 5.8), f = (n) => ramp(s, 4 + n * 0.3, 5.6 + n * 0.3); sky(1); dawn(0.3 * (1 - q) + 0.1); far(120, 0.6); C.mountain(330, 128, 190, 92, now, { cloud: 0.5, fire: 0 }); earth(126, '#282138', SAND, 0.55); moonAt(lerp(60, 170, q), lerp(100, 46, q), 17, lerp(0.07, 0.96, q), 1); [[-90, 170, 0.8], [40, 166, 0.8], [180, 168, 0.8], [320, 166, 0.8], [460, 170, 0.8], [100, 220, 1.05], [270, 222, 1.05]].forEach(([x, y, k], n) => home(x, y, k, now, f(n % 5)));
    },
    keep: ({ s, now }) => {
      // 一家帐篷前：小羊牵来，火烧着，饼摆上，家人围坐
      sky(1); dawn(0.16); far(112, 0.6); earth(118, '#2a2239', SAND, 0.55); moonAt(330, 50, 16, 0.96, 1); longTent(200, 186, 1.9, 0.75); const q = (n) => ramp(s, 0.3 + n * 0.8, 1.8 + n * 0.8); fire(312, 232, 0.95, now, 1); [0, 1, 2, 3].forEach((n) => { const x = 150 + n * 34, y = 244 + (n % 2) * 5; if (q(n + 1) > 0) bread(x, y - (1 - q(n + 1)) * 30, 14, q(n + 1), n * 12); }); [[100, 224, 7], [84, 250, 5], [128, 262, 5], [270, 262, 6.4], [242, 222, 5], [286, 214, 7]].forEach(([x, y, r], n) => light(lerp(200, x, q(n * 0.5)), lerp(208, y, q(n * 0.5)), r, LAMP, 1)); sheep(lerp(-60, 34, ramp(s, 0, 3)), 236, 0.8, s < 3 ? s * 4 : 0); for (const x of [-120, 460]) home(x, 176, 0.8, now, 1);
    },
    kept: ({ s, now }) => {
      // 别人家围着火；三点光慢慢退到远处的暗里，自己没有火
      sky(1); dawn(0.12); far(112, 0.6); earth(118, '#241e33', SAND, 0.5); moonAt(120, 48, 15, 0.96, 1); [[230, 160, 0.8], [350, 168, 0.85], [470, 164, 0.8], [270, 214, 1.05]].forEach(([x, y, k]) => home(x, y, k, now, 1)); const q = ramp(s, 0.4, 5); [[-1, 58, 218], [0, 82, 240], [1, 40, 250]].forEach(([, x, y], n) => { C.prints((t) => [lerp(200, x, t), lerp(208 + n * 8, y + 6, t)], q, LAMP, 0.8, 0.12); light(lerp(200 - n * 14, x, q), lerp(204 + n * 8, y, q), 6.4, LAMP, 1 - 0.45 * q); });
    },
    ask: ({ s, now }) => {
      // 三点光走到摩西和亚伦面前；话从他们那里过去
      land(110, 0.24); door(now, 322, 156, 8.4); const q = ramp(s, 0.2, 3), b = ramp(s, 3, 4.4); [[130, 214], [104, 236], [84, 206]].forEach(([x, y]) => light(lerp(x - 170, x, q), y, 6.6, LAMP, 0.6 + 0.4 * b)); moses(238, 214, 2.1); one(272, 226, AARON, 8.6, 1, now); if (b > 0) words(144, 210, 226, 208, now, LAMP, b, 14, 16);
    },
    wait: ({ s, now }) => {
      // 三点光留在原地等；摩西一个人走到会幕门口，门缝里的光亮起来
      land(108, 0.16); const V = frontView({ x: 286, y: 178, k: 10.6 }), [x, y] = V(30, 5, 1), q = ramp(s, 0.4, 4), b = ramp(s, 3.6, 6.4); glow(...V(30, 5, 5), 70 + 80 * b, 0.35 + 0.5 * b, CORE); shrine(V, now, { screen: 1 }); [[88, 226], [64, 246], [112, 250]].forEach(([a, c]) => light(a, c, 6.6, LAMP, 0.8)); moses(lerp(140, x - 6, q), lerp(226, y + 18, q), 2.1); if (b > 0) words(x, y - 40, x - 4, y + 6, now, CORE, b, 12, 12);
    },
    second: ({ s, now }) => {
      // 月亮缺下去，又圆起来；第二次圆的时候，那三点光的火也点起来了
      const u = cl(s / 6), ph = u < 0.5 ? 1 - u * 1.86 : (u - 0.5) * 1.86 + 0.07, f = ramp(s, 5.4, 7); sky(1); dawn(0.12); far(114, 0.6); earth(120, '#262036', SAND, 0.5); moonAt(lerp(330, 206, u), lerp(80, 52, u), 21, ph, 1); [[-70, 176, 0.8], [40, 178, 0.8], [350, 180, 0.8], [470, 176, 0.8]].forEach(([x, y, k]) => longTent(x, y, k, 0.25)); longTent(200, 208, 1.4, 0.2 + 0.7 * f); fire(208, 254, 0.9 * f + 0.01, now, f); [[150, 236], [172, 258], [256, 244]].forEach(([x, y]) => light(x, y, 6.6, LAMP, 0.6 + 0.4 * f));
    },
    meal: ({ s, now }) => {
      // 席上：一张张薄饼，两把苦菜
      sky(1); dawn(0.12); far(108, 0.5); earth(116, '#241e33', SAND, 0.5); fire(336, 188, 1, now, 1); glow(200, 226, 160, 0.35, '255,200,140'); quad([[74, 196], [316, 196], [350, 264], [40, 264]], '#5a4438', SAND, 1, 1.3); for (let n = 1; n < 9; n++) seg(74 + n * 27, 197, 40 + n * 34.4, 263, SAND, 0.18, 1); const q = (n) => ramp(s, 0.2 + n * 0.75, 1.4 + n * 0.75); for (let n = 0; n < 6; n++) { const a = q(n); if (a > 0) bread(108 + (n % 3) * 46 + Math.floor(n / 3) * 12, 218 + Math.floor(n / 3) * 24 - (1 - a) * 40, 20, a, n * 14); } [[262, 236], [298, 252]].forEach(([x, y], n) => { const a = ramp(s, 3.6 + n * 1.2, 5.2 + n * 1.2); if (a > 0) fade(a, () => K.at(x, y - (1 - a) * 40, 1.1, () => herbs(0, 0, 0.95))); });
    },
    dawn: ({ s, now }) => {
      // 天快亮：剩下的放进火里烧掉，陶盘空了，火慢慢小下去，天边发白
      const q = cl(s / 7); sky(1 - 0.5 * q); dawn(0.12 + 0.55 * q); far(112, 0.7); earth(118, '#2e263a', SAND, 0.55); glow(340, 112, 170 * q, 0.55 * q, '246,190,120'); longTent(86, 178, 1.2, 0.5 * (1 - q)); const f = s < 3 ? 0.7 + 0.5 * ramp(s, 1.4, 2.8) : 1.2 - 0.9 * ramp(s, 3.6, 7); fire(226, 236, 1.5 * f, now, 1); const a = ramp(s, 0.4, 2); if (a < 1) bread(lerp(120, 222, a), lerp(246, 216, a) - Math.sin(a * Math.PI) * 30, 15, 1, 3); if (a < 1) K.at(lerp(140, 232, a), lerp(252, 220, a) - Math.sin(a * Math.PI) * 36, 1, () => herbs(0, 0, 0.6)); dish(122, 252, 34); [[320, 226], [346, 246], [300, 258]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 1));
    },
    cut: ({ s, now }) => {
      // 别人都围在火边；有一点光背着火走开，越来越暗，走出了营地
      sky(1); dawn(0.1); far(112, 0.6); earth(118, '#221c30', SAND, 0.45); moonAt(300, 46, 14, 0.96, 1); [[180, 160, 0.8], [300, 166, 0.85], [420, 162, 0.8], [240, 214, 1.05]].forEach(([x, y, k]) => home(x, y, k, now, 1)); const q = ramp(s, 0.6, 6.4), P = (t) => [lerp(180, 24, t), lerp(236, 226, t)]; C.prints((t) => { const [x, y] = P(t); return [x, y + 9]; }, q, LAMP, 0.7, 0.09); light(...P(q), 7, LAMP, 1 - 0.58 * q);
    },
    guest: ({ s, now }) => {
      // 一点绿白的光从远处走来，火边的人让出位置，它坐进去，一样分到饼
      sky(1); dawn(0.14); far(112, 0.6); earth(118, '#2a2239', SAND, 0.5); moonAt(90, 48, 15, 0.96, 1); longTent(206, 178, 1.7, 0.7); fire(206, 236, 1.05, now, 1); const q = ramp(s, 0.2, 4.4), m = ramp(s, 2.6, 4.4), b = ramp(s, 4.8, 6.6); [[126, 224], [138, 254], [178, 268], [238, 268]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 1)); light(lerp(284, 270, m), lerp(238, 214, m), 6.4, LAMP, 1); C.prints((t) => [lerp(430, 288, t), lerp(206, 254, t)], q, GUEST, 0.9, 0.12); glow(284, 246, 50 * b, 0.6 * b, GOLD); light(lerp(430, 284, q), lerp(200, 246, q), 6.8, GUEST, 1); if (b > 0) for (const [x, y] of [[158, 240], [258, 254]]) bread(x, y, 11, b, x);
    },
    cloud: ({ s, now }) => {
      // 云从高处降下来，盖住会幕
      day(0.44); far(110, 0.7); earth(118, '#382e3e', SAND, 0.6); const V = view({ x: 204, y: 220, k: 8.2 }), q = ramp(s, 0.2, 6), [x, y] = V(15, 5, 10); shrine(V, now, { screen: 1 }); cloud(x, lerp(-60, y + 6, q), lerp(80, 172, q), lerp(24, 52, q), now, 0.1 + 0.2 * q, 1, 50, 20); for (let n = 0; n < 44; n++) folk(L + 20 + n * 28 + RND[n] * 14, 256 + RND[n + 60] * 20, 1, 3.6);
    },
    fire: ({ s, now }) => {
      // 天黑下来，同一团云里透出火光，照着整座营地，直到早晨
      const q = ramp(s, 0.6, 5.4), d = 1 - ramp(s, 0, 4); wide(0.7 * d); const V = ground({ y: 176, k: 1.2 }); whole(V, now, { lit: 0.2 + 0.6 * q, a: 0.6 + 0.4 * q, inner: () => over(V, now, { lit: 0.12 + 0.88 * q }) });
    },
    rise: ({ s, now }) => {
      // 云离开会幕往上升；帐篷一片片收起来，人动身往右边走
      wide(0.55); const q = ramp(s, 0.4, 4.2), f = (i) => 1 - ramp(s, 2.4 + (i % 4) * 0.4, 4.6 + (i % 4) * 0.4), go = ramp(s, 4.4, 8.5), V = ground({ x: 200 + go * 110, y: 176, k: 1.12 }); whole(V, now, { tents: f, lit: 0.1, mid: 1 - ramp(s, 3.8, 5), court: s < 4.2 ? 1 : 0, shrine: { linen: f(0), goat: f(0), ram: f(0), hide: f(0), screen: f(0) > 0.5 ? 1 : 0, north: 20 * f(0), south: 20 * f(0), west: 8 * f(0), bars: 0 }, fire: 0.4 * f(0), flag: 1 }); over(V, now, { up: 104 * q, dx: 70 * go, lit: 0.3, z: 1 + 0.9 * q });
    },
    settle: ({ s, now }) => {
      // 云从左边飘来，在一处停住，降下来；队伍到了，帐幕立起来，十二支派一边边搭起帐篷
      wide(0.5); const V = ground({ y: 176, k: 1.12 }), a = ramp(s, 0, 2.4), b = ramp(s, 2, 3.8), c = (i) => ramp(s, 3.2 + (i % 4) * 0.45, 5 + (i % 4) * 0.45); whole(V, now, { flag: c, come: (i) => ramp(s, 0.2 + (i % 4) * 0.3, 4 + (i % 4) * 0.3), tents: c, lit: 0.3, levi: ramp(s, 2.4, 4), mid: b, court: s > 3.6 ? 1 : 0, shrine: { linen: b, goat: b, ram: b, hide: b, screen: b > 0.5 ? 1 : 0, north: 20 * b, south: 20 * b, west: 8 * b, bars: 0 }, fire: 0.5 * ramp(s, 5, 6), a: (i) => 0.6 + 0.4 * c(i) }); over(V, now, { up: lerp(100, 0, b), dx: lerp(-250, 0, a), lit: 0.3, z: lerp(1.9, 1, b) });
    },
    many: ({ s, now }) => {
      // 云停着不动：太阳月亮轮流走过去，一天又一天，营地原地不动，只有昼夜在换
      const u = cl(s / 8) * 4 + 0.12, c = clock(u, now); wide(c.d * 0.8); c.draw(); const V = ground({ y: 172, k: 1.04 }); whole(V, now, { lit: 1 - c.d * 0.8, inner: () => over(V, now, { lit: 0.15 + 0.75 * (1 - c.d) }) });
    },
    few: ({ s, now }) => {
      // 夜里云停在帐上，像火；天一亮，云就升起来，他们跟着动身
      const d = ramp(s, 1.4, 4), q = ramp(s, 3.6, 6), go = ramp(s, 5.8, 8.5); sky(1 - 0.75 * d); dawn(0.08 + 0.6 * d); far(112, 0.7); g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 516); g.clip(); if (d > 0.1) C.sun(352, lerp(128, 66, ramp(s, 1.6, 5.4)), 12, now); g.restore(); earth(118, '#30283b', SAND, 0.6); const up = 1 - ramp(s, 4.6, 6.4), V = view({ x: 186, y: 200, k: 5.2 }), [x, y] = V(15, 5, 10); for (const [a, b, k] of [[-80, 178, 0.8], [30, 184, 0.85], [340, 182, 0.85], [450, 178, 0.8], [80, 226, 1], [300, 230, 1]]) if (up > 0.05) K.at(a, b, 0, () => { g.scale(1, up); longTent(0, 0, k, 0.8 * (1 - d), 1); }); if (up > 0.02) fade(cl(up * 1.6), () => shrine(V, now, { screen: 1 })); for (let n = 0; n < 60; n++) folk(lerp(-60 + n * 8.6, 60 + n * 8.6, go) + RND[n] * 8, 246 + RND[n + 70] * 22 - (go > 0 && go < 1 ? Math.abs(Math.sin(s * 4 + n)) * 2 : 0), 1, 3.8); if (d < 1) glow(x, y, 200, 0.5 * (1 - d), FIRE); cloud(x + go * 110, y - 6 - q * 66, 96, 25, now, 0.8 * (1 - d) + 0.12, 1, 40, 20);
    },
    long: ({ s, now }) => {
      // 一个月：月亮从一线到圆、再缺；帐篷边的草从没有到长起来，云一直停在帐上，直到最后才升起
      const u = cl(s / 6.6), q = ramp(s, 7, 8.8), ph = Math.sin(u * Math.PI); sky(1); dawn(0.16 + 0.3 * q); far(112, 0.6); earth(118, '#262036', SAND, 0.55); moonAt(lerp(20, 380, u), 84 - Math.sin(u * Math.PI) * 48, 15, Math.max(0.07, ph), 1 - q); const V = view({ x: 206, y: 206, k: 6 }), [x, y] = V(15, 5, 10); shrine(V, now, { screen: 1 }); for (const [a, b, k] of [[-90, 180, 0.85], [44, 190, 0.95], [366, 190, 0.95], [490, 180, 0.85]]) longTent(a, b, k, 0.7); for (let n = 0; n < 46; n++) { const X = L + 10 + ((R - L) * (n + RND[n])) / 46, h = cl(u * 1.5 - RND[n + 50] * 0.4) * (0.7 + RND[n + 100] * 0.6); if (h > 0.05) C.shrub(X, 238 + RND[n + 150] * 34, h * 1.9); } glow(x, y, 150, 0.4 * (1 - q), FIRE); cloud(x, y - 4 - 62 * q, 108, 27, now, 0.7 - 0.4 * q, 1, 44, 20);
    },
    way: ({ s, now }) => {
      // 长长的队伍跟着云走进旷野，一直到地平线；天色由昼转夜，云变成火，还是走在前面
      const n = cl(ramp(s, 3.4, 7.4)), q = cl(s / 8); sky(0.3 + 0.7 * n); dawn(0.6 - 0.5 * n); far(104, 0.75); earth(108, `rgb(${Math.round(lerp(62, 34, n))},${Math.round(lerp(48, 28, n))},${Math.round(lerp(60, 50, n))})`, SAND, 0.6); C.march(now, 4, 0.35 + 0.65 * q, { far: 108 }); glow(206, 70, 240 * n, 0.5 * n, FIRE); column(206, 106, lerp(84, 104, q), lerp(14, 17, q), now, n, 1);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
