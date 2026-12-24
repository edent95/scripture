// 《撒母耳记上》第 29 章故事版的画面：非利士的首领们不要大卫一同上战场。
// 光：大卫 = 金，亚吉 = 玫红加羽毛金冠，非利士的首领 = 红加羽毛冠带，非利士人 = 红，大卫的人与以色列人 = 蓝白，扫罗 = 紫加王冠，跳舞的女人 = 淡粉。
// 方位：非利士人从左（西）来，耶斯列在右；大卫回去的路往左下方（西南）。天亮从右边（东）亮起来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, HANNAH } from './1samuel-1.js';
import { ACHISH, gath } from './1samuel-27.js';

const STONE = '222,204,170';
const RND = (() => { const r = seeded(2911); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '聚集到亚弗', set: 'aphek', dur: 7, p: {} },
  { at: '走在最后面', set: 'ranks', dur: 8, p: {} },
  { at: '这些希伯来人在这里干什么', set: 'line', dur: 6.5, p: { ask: 1 } },
  { at: '我没有在他身上找到一点过错', set: 'line', dur: 6.5, p: { ask: 1, stand: 1 } },
  { at: '免得他在战场上成了我们的对头', set: 'turn', dur: 7.5, p: {} },
  { at: '他拿什么跟他的主人和好呢', set: 'price', dur: 7, p: {} },
  { at: '大卫杀了他的万万', set: 'dance', dur: 8, p: {} },
  { at: '你是正直的', set: 'honest', dur: 7, p: {} },
  { at: '现在你回去吧', set: 'goback', dur: 6.5, p: {} },
  { at: '我做了什么', set: 'plead', dur: 6.5, p: {} },
  { at: '像上帝的使者一样', set: 'like', dur: 7.5, p: {} },
  { at: '天一亮就走', set: 'early', dur: 6.5, p: {} },
  { at: '非利士人上耶斯列去了', set: 'part', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), line: { ask: 0, stand: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = gath(K), { achish, bare, box, curve, david, day, dots, fade, foe, folk, haze, host, land, lord, mount, one, prints, ptown, rings, road, saul, say, shape, shield, sleeper, spear, tent, tool, village } = S;
  /** 太阳从右边的山后面出来；t 出来几成 */
  const sunrise = (t, gy = 150, x = 352) => { sky(1 - 0.8 * t); haze(x, gy, 260, 130, 1.3 * t, '255,196,120'); const y = lerp(gy + 24, gy - 22, t); ell(x, y, 17, 17); fill(`rgba(255,226,158,${cl(t * 3)})`); };
  const camp = (now, y = 178, a = 1) => { for (let n = 0; n < 8; n++) bare(-190 + n * 98 + RND[n] * 16, y + (n % 2) * 5, 0.8, 0.8 * a); };
  /** 一顶空的羽毛冠带，放在地上 */
  const plume = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 11; n++) { const u = n / 10 - 0.5; seg(u * 22, -9, u * 34, -30 + Math.abs(u) * 12, '255,170,140', 1, 1.8); } path([[-13, 0], [-12, -10], [12, -10], [13, 0]]); g.closePath(); fill('#6e3428'); ink(FOE, 1, 1.4); for (const e of [-7, 0, 7]) { ell(e, -5, 1.6, 1.6); fill('#ffd9b0'); } });
  return {
    aphek({ now, s }) {
      day(0.4); land(140); const t = ramp(s, 0, 6); mount(352, 116, 110, 172, '#22305a', PALE); for (let n = 0; n < 4; n++) tent(322 + n * 20, 126 + (n % 2) * 10, 0.7, 0.8); for (let n = 0; n < 20; n++) folk(316 + RND[n] * 74, 138 + RND[n + 20] * 18, 2.6);
      ell(322, 184, 26, 8); fill('#2c5a88'); ink(LAMP, 1, 1.3); for (const e of [-10, 4]) { shape([[316 + e, 168], [320 + e + Math.sin(now * 3 + e) * 1.5, 176, 318 + e, 182]]); ink(LAMP, 0.95, 1.6); } for (const [a, b] of [[298, 178], [306, 170], [338, 172], [348, 180]]) { ell(a, b, 7, 5); fill('#565c78'); ink(STONE, 1, 1); } // 耶斯列的泉
      const Ps = [curve([-60, 160], [0, 170], [60, 190], [120, 206]), curve([-60, 210], [0, 214], [60, 214], [116, 216]), curve([-60, 262], [0, 256], [60, 236], [120, 224]), curve([60, 140], [90, 160], [110, 180], [130, 206])]; Ps.forEach((P, m) => { host(P, 1.02 * t, 60, now + m, { c: FOE, wide: 22, tail: 0.9, r: 3.4, spears: 4, k: 0.9 }); }); for (let n = 0; n < 90; n++) { const a = RND[n + 200] * TAU, d = Math.sqrt(RND[n + 300]) * t; foe(124 + Math.cos(a) * 88 * d, 220 + Math.sin(a) * 32 * d, 3.6, t); } for (let n = 0; n < 6; n++) spear(60 + n * 26, 224, 44, ramp(s, 4, 6));
      Ps.forEach((P, m) => { const [x, y] = P(t); lord(x + (m - 1.5) * 30 * t, y - 8 + (m % 2) * 14 * t, 8.5, now); });
    },
    ranks({ now, s }) {
      day(0.45); land(150); road((q) => [lerp(-60, 460, q), 226], 100, 100, 0.8); const o = lerp(-70, 96, cl(s / 8)); for (let b = 1; b < 7; b++) { const bx = o + b * 88; for (let r = 0; r < 5; r++) for (let n = 0; n < 6; n++) { const x = bx - 30 + n * 9 + RND[b * 30 + r * 6 + n] * 3, y = 200 + r * 12 + RND[r * 6 + n + 60] * 3 - Math.abs(Math.sin(now * 5 + n)); foe(x, y, 3.8); if (n % 3 === 0) spear(x + 4, y + 5, 34, 1); } lord(bx + 32, 216, 8.5, now); } // 一队一队走过去，最后面才是他们
      const ax = o + 22; for (let n = 0; n < 34; n++) folk(ax - 62 - RND[n + 100] * 110, 206 + RND[n + 140] * 46, 4); achish(ax, 222, 12, now); david(ax - 36, 230, 12, now); haze(ax - 60, 230, 90, 44, 0.8 * ramp(s, 4.6, 6.6), GOLD);
    },
    line({ now, s, p, B }) {
      day(0.3); land(160); camp(now); const st = p.stand; for (let n = 0; n < 12; n++) foe(-130 + n * 13, 200 + RND[n] * 50, 4); for (const [x, y] of [[34, 200], [70, 218], [26, 236], [84, 246]]) lord(x + 44 * (B.p.stand ? 1 - st : ramp(s, 0.6, 4)), y, 11, now); for (let n = 0; n < 18; n++) folk(326 + RND[n] * 90, 204 + RND[n + 40] * 48, 4.6); david(296, 222, 13, now); achish(lerp(236, 190, st), lerp(190, 220, st), 14, now); if (!B.p.stand) { for (const [x, y] of [[70, 218], [84, 246]]) say(x + 44 * ramp(s, 0.6, 4), y, 0, now, FOE, p.ask, 60, 22, 0.35); haze(300, 224, 80, 50, 0.6 * ramp(s, 3, 5), FOE); } else { say(190, 220, Math.PI, now, ACHISH, 1, 60, 22, 0.4); haze(280, 222, 110, 74, 1.1 * st); rings(296, 222, st, GOLD, 2, 28, now); }
    },
    turn({ now, s }) {
      sky(0.7); land(212); const t = ramp(s, 2.6, 5.6); achish(270, 240, 12, now); [[60, 244], [100, 234], [140, 250]].forEach(([x, y]) => { lord(x, y, 9.5, now); say(x, y, 0, now, FOE, 1, 26, 16, 0.4); }); S.wisp(100, 206, 124, 176, ramp(s, 0.2, 1.4), FOE, 6); S.vision(206, 104, 172, 92, 0.9 * ramp(s, 0.2, 1.4), () => { box(20, 90, 390, 120, '#241d33', PALE, 0.6, 1); for (let n = 0; n < 16; n++) { folk(332 + RND[n] * 36, 92 + RND[n + 20] * 66, 3.8); if (n % 3 === 0) spear(334 + RND[n] * 36, 98 + RND[n + 20] * 66, 26, 1, -0.5); } for (let n = 0; n < 60; n++) { const x = 236 + RND[n + 40] * 74, y = 92 + RND[n + 110] * 70, w = t * (1 + RND[n]) * 9; foe(x + w * 0.6, y + (y > 128 ? w : -w) * 0.9, 3.8); if (n % 4 === 0) spear(x + 4 + w * 0.6, y + 6, 26, 1, 0.5); } // 跟在后面的一队，忽然把矛对着前面的人
        for (let n = 0; n < 24; n++) { const x = lerp(60, 134, t) + RND[n + 200] * 60, y = 100 + RND[n + 230] * 60; folk(x, y, 4); if (n % 3 === 0) spear(x + 4, y + 6, 30, 1, lerp(0.04, 1.15, t)); } david(lerp(134, 216, t), 130, 11, now); haze(232, 130, 40, 60, t, FOE); });
    },
    price({ now, s }) {
      sky(0.6); land(190); const t = ramp(s, 0.6, 5.4); saul(336, 200, 17, now); haze(336, 200, 90, 70, 0.6); for (let n = 0; n < 7; n++) { const k = ramp(s, 0.5 + n * 0.55, 1.6 + n * 0.55); fade(k, () => plume(lerp(110, 150 + (n % 4) * 38 + (n > 3 ? 19 : 0), k), (n > 3 ? 264 : 236) - Math.sin(Math.PI * k) * 16, 0.95)); } david(74, 224, 14, now); dots(curve([94, 212], [160, 150], [250, 150], [314, 190]), t, GOLD, 24, 1.8); // 只画空了的羽毛冠带，摆在扫罗面前
    },
    dance({ now, s }) {
      day(0.4); land(168); village(200, 178, 0.4, 0.8, now, 0.3); const A = ramp(s, 0.6, 2.4), D = ramp(s, 2.4, 6); saul(92, 112, 12, now); david(308, 112, 13, now); // 一点算一千：左边几点，右边一大片
      for (let n = 0; n < 7; n++) if (n / 7 < A) { ell(74 + (n % 4) * 12 + (n > 3 ? 6 : 0), 140 + Math.floor(n / 4) * 9, 3, 3); fill(`rgba(${FOE},1)`); } for (let n = 0; n < 70; n++) if (n / 70 < D) { ell(249 + (n % 14) * 9, 138 + Math.floor(n / 14) * 8, 2.6, 2.6); fill(`rgba(${FOE},1)`); }
      const W = Array.from({ length: 12 }, (_, n) => { const a = (n / 12) * TAU + now * 0.45; return [200 + Math.cos(a) * 132, 232 + Math.sin(a) * 25, n]; }).sort((a, b) => a[1] - b[1]); for (const [x, y, n] of W) { const hop = Math.abs(Math.sin(now * 4.4 + n)) * 7; one(x, y - 10 - hop, HANNAH, 7, 1, now); shape([[x - 6, y - 4 - hop], [x - 14 - Math.sin(now * 4 + n) * 4, y + 4 - hop, x - 18, y + 1 - hop]]); ink(HANNAH, 0.8, 1.4); if (n % 3 === 0) tool('drum', x + 13, y - hop, 0.46, now, 1); }
    },
    honest({ now, s }) {
      day(0.3); land(156); camp(now, 176, 0.8); const t = ramp(s, 0.4, 3.4), u = ramp(s, 3.4, 5.6), dx = lerp(350, 268, t); haze(dx, 222, 90, 70, 0.9 * t); achish(172, 216, 17, now); david(dx, 224, 14, now); prints((q) => [lerp(366, dx + 16, q), 248], t, GOLD, 1.2, 0.13); say(172, 216, 0.05, now, ACHISH, t, 40, 26, 0.4); haze(44, 214, 90, 70, u, FOE); for (const [x, y] of [[50, 190], [24, 212], [54, 238]]) { lord(x, y, 9.5, now); say(x, y, 0, now, FOE, u, 44, 16, 0.4); } // 亚吉看他是好的，首领们在另一头不要他
    },
    goback({ now, s }) {
      day(0.35); land(146); ptown(58, 160, 0.34, now, { seed: 4, lit: 0.9 }); haze(58, 146, 80, 56, 0.8); const Q = curve([58, 164], [70, 226], [160, 270], [250, 240]), t = ramp(s, 1.2, 5); road(Q, 6, 34, 0.9); dots((q) => Q(1 - q), t, GOLD, 30, 2.2); achish(300, 200, 14, now); david(262, 230, 13, now); for (let n = 0; n < 14; n++) folk(296 + RND[n] * 80, 232 + RND[n + 30] * 32, 4.4); say(300, 200, Math.PI, now, ACHISH, 1, 60, 22, 0.4); haze(58, 146, 70, 50, ramp(s, 4.4, 6), GOLD);
    },
    plead({ now, s }) {
      sky(0.8); land(166); camp(now, 184, 0.7); const t = ramp(s, 0.4, 2.6), x = lerp(280, 206, t), y = lerp(214, 234, t); for (let n = 0; n < 16; n++) folk(312 + RND[n] * 100, 214 + RND[n + 30] * 40, 4.6); achish(104, 206, 17, now); prints((q) => [lerp(300, x + 18, q), 256], t, GOLD, 1.2, 0.16); spear(lerp(270, 240, t), lerp(250, 268, t), 72, 1, lerp(0, 1.5, t)); shield(lerp(290, 268, t), 256, 1.1); david(x, y, 14, now); say(x, y, Math.PI + 0.2, now, GOLD, t, 46, 22, 0.42); // 矛和盾放在地上：我做错了什么
    },
    like({ now, s }) {
      sky(0.7); land(176); const t = ramp(s, 0.6, 3.6), u = ramp(s, 4, 6); achish(150, 218, 16, now); say(150, 218, 0, now, ACHISH, 1 - u, 44, 24, 0.4); haze(270, 214, 110, 90, 1.2 * t, '255,250,236'); haze(270, 214, 50, 44, 1.2 * t, '255,255,250'); for (let n = 0; n < 40; n++) { const q = (now * 0.1 + RND[n]) % 1; { const a = RND[n + 50] * TAU, d = 20 + q * 60; ell(270 + Math.cos(a) * d, 214 + Math.sin(a) * d * 0.8, 1.7, 1.7); }; fill(`rgba(255,246,216,${t * Math.sin(Math.PI * q)})`); } david(270, 214, 14, now); haze(36, 220, 90, 70, u, FOE); for (const [x, y] of [[44, 194], [20, 218], [50, 244]]) { lord(x, y, 9.5, now, lerp(0.5, 1, u)); say(x, y, 0, now, FOE, u, 40, 16, 0.4); } // 这是比方：亚吉眼里，他整个人发着干净的白光；不画天使，也不从天上降下什么
    },
    early({ now, s }) {
      const t = ramp(s, 1.6, 6.2); sunrise(t * 0.45, 150, 340); land(152); haze(340, 150, 130, 40, 0.9 * t, '255,196,120'); for (const [x, y] of [[40, 186], [150, 180], [270, 184]]) bare(x, y, 0.9, 0.7 * (1 - t)); achish(338, 206, 12, now); say(338, 206, Math.PI, now, ACHISH, 1 - ramp(s, 1.6, 2.6), 70, 20, 0.4); david(196, 224, 13, now); for (let n = 0; n < 16; n++) { const x = 34 + (n % 8) * 42 + RND[n] * 10, y = 216 + Math.floor(n / 8) * 34 + RND[n + 20] * 5, k = ramp(t, RND[n + 40] * 0.5, RND[n + 40] * 0.5 + 0.4); if (y < 240 && (Math.abs(x - 196) < 36 || x > 280)) continue; if (k < 0.5) sleeper(x, y, 0.95, LAMP, now, { a: 0.65 }); else { folk(x + 16, y - 9 * k, 5); K.bale(x + 30, y + 6, 13, 9, 0.9); } } // 一个个起来，收拾好行李
    },
    part({ now, s }) {
      sunrise(ramp(s, 0, 4), 146, 300); land(146); mount(366, 112, 90, 160, '#22305a', PALE); const P = curve([200, 211], [130, 211], [60, 230], [-60, 268]), Q = curve([200, 211], [260, 208], [300, 180], [352, 126]); road((q) => P(1 - q), 44, 26, 0.9); road((q) => Q(1 - q), 7, 26, 0.9); const t = ramp(s, 0.2, 7.4), e = lerp(0.12, 0.6, t); host(Q, lerp(0.35, 1.02, t), 190, now, { c: FOE, wide: 26, tail: 0.75, r: 3.6, spears: 4, k: 1 }); { const [x, y] = Q(lerp(0.2, 0.55, t)); achish(x, y - 8, 11, now); } host(P, e - 0.05, 60, now, { wide: 30, tail: 0.4, r: 4, spears: 7, k: 1 }); const [x, y] = P(e); prints(P, e, GOLD, 1.3, 0.05); david(x, y - 8, 13, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
