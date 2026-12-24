// 《申命记》第 21 章故事版的画面：不知道谁杀的人，溪谷里的小母牛，被掳来的女子，长子的份，顽固的儿子，当天就埋葬。
// 光色照第 1、12、16 章：百姓 蓝白，长老 大一点、带一圈，祭司 米白，女子、妻子 淡粉，顽固的儿子 暗红。死 = 光灭了只剩一圈。
// 小母牛只画活着的样子和后来空了的绳子；挂在木头上只画一根空木头和旁边的一个圈；处死只画石堆。不画人，也不画尸体。
import { GOLD, L, LAMP, PALE, R, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, LEAF, MUD, PRIEST, SAND, WOOD, lawland } from './deuteronomy-12.js';
import { ROSE, courtProps } from './deuteronomy-16.js';
import { kingProps } from './deuteronomy-17.js';

const RND = (() => { const r = seeded(2111); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '田野里发现一个被杀的人', set: 'found', dur: 7, p: {} },
  { at: '长老和审判官就要出去量一量', set: 'measure', dur: 7.5, p: {} },
  { at: '最近那城的长老，牵来', set: 'heifer', dur: 7, p: {} },
  { at: '他们把它牵下去', set: 'valley', dur: 7.5, p: {} },
  { at: '祭司上前来', set: 'wash', dur: 7.5, p: {} },
  { at: '又求上帝赦免', set: 'clear', dur: 7, p: {} },
  { at: '打仗掳来的人里', set: 'bring', dur: 7, p: {} },
  { at: '她要剃头', set: 'month', dur: 8, p: {} },
  { at: '以后他要是不喜欢她了', set: 'go', dur: 7.5, p: {} },
  { at: '一个人有两个妻子', set: 'two', dur: 7, p: {} },
  { at: '分家产那一天', set: 'double', dur: 7.5, p: {} },
  { at: '有个儿子顽固悖逆', set: 'son', dur: 7.5, p: {} },
  { at: '父母就把他带到城门口', set: 'gate', dur: 8, p: {} },
  { at: '犯了死罪的人', set: 'post', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, seg, sky } = K, W = lawland(K), C = courtProps(K), Q = kingProps(K), { M, J, O, S, F, bend, fade, field, glow, hands, one, quad, shape } = W;
  /** 溪谷：两边山坡，当中一道活水从上面流下来 */
  const wadi = (now) => { J.day(0.32); J.ridge(110, 40, { seed: 4 }); M.earth(112, '#33483e', LEAF, 0.4); shape([[L - 300, 96], [-40, 100, 60, 156], [100, 190, 96, 300], [L - 300, 300]]); g.closePath(); fill('#4a4452'); ink(PALE, 0.9, 1.3); shape([[R + 300, 92], [440, 96, 330, 150], [290, 190, 304, 300], [R + 300, 300]]); g.closePath(); fill('#443e50'); ink(PALE, 0.9, 1.3); const X = (v) => 208 + Math.sin(v * 5) * 18; const P = []; for (let i = 0; i <= 20; i++) P.push([X(i / 20) - lerp(6, 30, i / 20), lerp(114, 296, i / 20)]); for (let i = 20; i >= 0; i--) P.push([X(i / 20) + lerp(6, 30, i / 20), lerp(114, 296, i / 20)]); shape(P); g.closePath(); fill('#2a5c98'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 22; n++) { const t = (now * 0.12 + RND[n]) % 1, y = lerp(116, 270, t), x = X((y - 114) / 182) + (RND[n + 30] - 0.5) * lerp(8, 46, t); seg(x, y, x + (RND[n + 60] - 0.5) * 3, y + 4 + 9 * t, LAMP, 0.6 * Math.sin(Math.PI * t), 1.3); } for (let n = 0; n < 7; n++) S.stone(208 + Math.sin(n * 2.2) * 50, 140 + n * 18, 5 + n * 0.5, n); };
  /** 被杀的人：只有一个空圈和地上一片暗影 */
  const slain = (x, y) => { ell(x, y + 7, 20, 5); fill('rgba(60,20,28,0.55)'); M.gone(x, y, 7, 1); };
  return {
    found({ s, now }) {
      // 天亮前的旷野，草丛里一个空圈；一点光沿路走来，停住，往后退；脚印断了，不知道通到哪里
      const k = ramp(s, 0, 2.8), b = ramp(s, 3.2, 4), d = ramp(s, 0, 6); J.day(0.05 + 0.4 * d); J.ridge(146, 46, { seed: 2 }); M.earth(148, '#35413a', LEAF, 0.4); J.tufts(156, 100, now, 90, LEAF); slain(236, 214); M.prints((t) => [lerp(250, 372, t), lerp(214, 176, t)], 1, '190,120,120', 0.9 * (1 - ramp(s, 3, 6.6)), 0.1); const x = lerp(20, 180, k) - 22 * b; one(x, 226, LAMP, 7, 1, now); if (s > 3.6) hands([[x - 60 + 30 * ramp(s, 4, 5.6), 236, 6, LAMP, ramp(s, 3.6, 4.4)], [x - 84 + 34 * ramp(s, 4.2, 6), 228, 5, LAMP, ramp(s, 3.6, 4.4)]], now);
    },
    measure({ s, now }) {
      // 从空圈那里拉出三条绳子，通到三座城；一段一段打结量过去；最短的那条亮了，那座城也亮了
      const k = ramp(s, 0.2, 4.2), z = ramp(s, 4.6, 6.4); J.day(0.2); M.earth(-60, '#26363a', PALE, 0); for (let n = 0; n < 40; n++) { const x = L + RND[n] * (R - L), y = 10 + RND[n + 50] * 250; seg(x, y, x - 2, y - 6, LEAF, 0.5, 1.2); seg(x, y, x + 3, y - 5, LEAF, 0.5, 1.2); } slain(196, 146); [[40, 74, 0], [364, 92, 0], [254, 232, 1]].forEach(([x, y, near]) => { J.town(x, y, 0.62, now, near ? 0.4 + 0.6 * z : 0.4); if (near && z > 0) glow(x, y - 14, 80, 0.7 * z, GOLD); const ty = y + (near ? -34 : 10), X = lerp(196, x, k), Y = lerp(146, ty, k), D = Math.hypot(x - 196, ty - 146), c = near && z > 0 ? '255,214,130' : '214,190,150', a = near ? 1 : 1 - 0.6 * z; seg(196, 146, X, Y, c, a, near ? 2 + z : 2); for (let m = 1; m * 15 < D * k; m++) { const t = (m * 15) / D; ell(lerp(196, x, t), lerp(146, ty, t), 2.6, 2.6); fill(`rgba(${c},${a})`); } M.elder(X, Y - 4, 1, 6.4); });
    },
    heifer({ s, now }) {
      // 一头小母牛从栏里牵出来，边上放着犁和轭，没有套过；长老领着它走
      const k = ramp(s, 0.4, 5.8); field(now, { gy: 146, k: 0.45 }); J.town(48, 186, 0.66, now, 0.8); F.plough(330, 252, 1); for (const u of [38, 50, 72, 84]) seg(u, 236, u + 1, 254, '50,34,24', 1, 4), seg(u, 236, u + 1, 254, WOOD, 1, 2.4); shape([[26, 238], [40, 228, 61, 233], [82, 228, 96, 238], [82, 234, 61, 239], [40, 234, 26, 238]]); g.closePath(); fill('#7a5430'); ink(WOOD, 1, 1.3); const x = lerp(70, 226, k); glow(x, 196, 70, 0.4, GOLD); S.beast('ox', x, 214, 0.86, k < 1 ? now * 5 : 0); S.rope([x + 36, 190], [x + 70, 204], 6); M.elder(x + 76, 202, 1, 7.4); M.elder(x + 100, 210, 1, 6.6); M.prints((t) => [lerp(84, x - 30, t), 220], k, SAND, 0.9, 0.08);
    },
    valley({ s, now }) {
      // 溪谷里水一直流；他们牵着它走下来，到水边站住；天色暗了一下，再看时只剩一条松开的绳子搁在石头上
      const k = ramp(s, 0, 3.4), z = ramp(s, 4, 5.4); wadi(now); const x = lerp(-10, 122, k), y = lerp(126, 214, k); if (z < 1) fade(1 - z, () => { S.beast('ox', x, y, lerp(0.6, 0.86, k), k < 1 ? now * 5 : 0); S.rope([x + 34, y - 24], [x + 62, y - 8], 5); }); if (z > 0) fade(z, () => { S.stone(128, 226, 15, 2); g.beginPath(); g.moveTo(104, 214); g.bezierCurveTo(116, 200, 136, 206, 148, 214); g.bezierCurveTo(164, 226, 140, 238, 130, 230); g.bezierCurveTo(122, 222, 144, 218, 168, 236); ink('60,42,28', 1, 4.4); g.beginPath(); g.moveTo(104, 214); g.bezierCurveTo(116, 200, 136, 206, 148, 214); g.bezierCurveTo(164, 226, 140, 238, 130, 230); g.bezierCurveTo(122, 222, 144, 218, 168, 236); ink('226,190,130', 1, 2.6); }); M.elder(lerp(60, 176, k), lerp(126, 200, k), 1, 7); M.elder(lerp(-70, 60, k), lerp(100, 190, k), 1, 6.4); if (z > 0) { g.fillStyle = `rgba(8,10,24,${0.35 * Math.sin(Math.PI * ramp(s, 3.8, 6))})`; g.fillRect(L - 300, -400, R - L + 600, 1200); }
    },
    wash({ s, now }) {
      // 溪边，几点带圈的光俯在水上，水从罐子里浇下来，流走；祭司站在上头；话一句句升起来
      const p = ramp(s, 0, 1.6), k = ramp(s, 1.4, 3), q = ramp(s, 3.2, 5); wadi(now); one(lerp(20, 88, p), lerp(150, 176, p), PRIEST, 7.4, 1, now); one(lerp(0, 66, p), lerp(146, 184, p), PRIEST, 6.4, 1, now); for (const [x, y] of [[158, 206], [262, 204], [282, 226]]) M.elder(x, y, 1, 7); W.jarPour(176, 194, 34, 1.15 * k, now, '150,200,255', k > 0.6 ? 1 : 0, 238); if (k > 0.6) for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; ell(204, 240, 8 + t * 26, 2.4 + t * 6); ink(LAMP, 0.8 * (1 - t), 1.3); } if (q > 0) for (const [x, y] of [[158, 200], [262, 198], [282, 220]]) M.words(x, y, x + (200 - x) * 0.3, 20, now, '236,240,255', q, 12, 9);
    },
    clear({ s, now }) {
      // 旷野里那个空圈下面的暗影一点点淡掉，草长起来；上面一道光落在地上，几座城的灯都亮了
      const k = ramp(s, 1, 6); field(now, { gy: 146, k: 0.25 + 0.3 * k }); for (const [x, y, z] of [[36, 180, 0.6], [364, 180, 0.6]]) J.town(x, y, z, now, 0.3 + 0.7 * k); W.beam(200, 214, now, k, 34); glow(200, 214, 110, 0.5 * k, GOLD); for (let n = 0; n < 3; n++) { ell(200 + [0, 13, -11][n], 228 + [0, 4, 3][n], [17, 8, 5][n] * (1 - k * 0.5), [4.4, 2.4, 1.8][n] * (1 - k * 0.5)); fill(`rgba(96,34,42,${0.5 * (1 - k)})`); } fade(k, () => J.tufts(196, 60, now, 60, LEAF)); M.gone(200, 218, 7, 1 - 0.45 * k); M.elder(130, 236, 1, 6.6); M.elder(272, 238, 1, 6.6); one(110, 226, PRIEST, 6.4, 1, now);
    },
    bring({ s, now }) {
      // 一队被掳的光走在路上；一点淡粉的停下来，跟着一个人，走进亮着灯的房子
      const a = ramp(s, 0, 2.6), k = ramp(s, 2.8, 6.2); field(now, { gy: 146, k: 0.38 }); J.tell(20, 172, 0.5, now, { lit: 0 }); O.home(306, 212, 1.35, { lit: 0.7 + 0.3 * k }); glow(306, 200, 110, 0.5 * k, GOLD); for (let n = 0; n < 7; n++) one(lerp(-60, 50, a) + n * 20 + (n % 2) * 4, 238 + (n % 3) * 8, n % 3 ? ROSE : '236,206,190', n % 3 === 1 ? 4 : 5, 0.7, now); one(lerp(lerp(80, 206, a), 312, k), lerp(236, 218, k), ROSE, 6.6, 1, now); one(lerp(226, 286, k), lerp(218, 224, k), LAMP, 7, 1, now);
    },
    month({ s, now }) {
      // 屋里：一把小刀，一件换下来的旧衣搁在凳上；窗外月亮从一弯到圆，再到一弯，架上一天一颗小石子，摆满三十颗；她一直流着泪
      const k = ramp(s, 0.4, 7), c = ramp(s, 0.4, 2); C.wall(208, '#33303f'); quad([[222, 146], [222, 58], [314, 58], [314, 146]], '#101a38', WOOD, 1, 4); g.save(); g.beginPath(); g.rect(224, 60, 88, 84); g.clip(); C.phase(268, 102, 24, k); g.restore(); O.lamp(48, 128, 0.7, now); quad([[32, 138], [64, 138], [60, 145], [36, 145]], '#5a4038', SAND, 1, 1.1); quad([[52, 232], [56, 214], [134, 214], [138, 232]], '#5a4030', WOOD, 1, 1.3); if (c > 0) fade(c, () => S.cloak(98, 214, 0.62, 0)); W.knife(136, 248, 0.62, 1.45); O.mat(228, 238, 52, 12); one(222, 218, ROSE, 8, 1, now); J.tears(222, 226, 246, now, 1); J.tears(230, 226, 244, now + 1.7, 1); J.jar(338, 236, 34); quad([[208, 176], [208, 170], [330, 170], [330, 176]], '#5a4038', SAND, 1, 1.1); for (let n = 0; n < 30; n++) if (k * 30 > n) S.stone(216 + (n % 15) * 7.6, 170 - Math.floor(n / 15) * 6, 3.6, n);
    },
    go({ s, now }) {
      // 门开了，她走出去，路往她自己要去的方向；一个人捧来银子，被挡回去，银子撤走了
      const o = ramp(s, 0.2, 1.6), k = ramp(s, 1.8, 7), b = ramp(s, 2.6, 4.6); field(now, { gy: 146, k: 0.42 }); O.home(76, 208, 1.35, { lit: 0.3 + 0.7 * o }); const P = bend([[80, 214], [150, 232], [240, 206], [320, 176], [380, 160]]), [x, y] = P(k); M.prints(P, 1, SAND, 0.6, 0.05); glow(372, 144, 110, 0.6 * k, GOLD); M.hamlet(372, 154, 0.7, ROSE, 1); one(x, y - 4, ROSE, lerp(7, 5, k), 1, now); one(56, 226, LAMP, 7, 1, now); if (b < 1) fade(1 - ramp(b, 0.6, 1), () => { W.silver(lerp(120, 214, b), 250, 8, 1); one(lerp(146, 240, b), 238, FOE, 6.4, 1, now); });
    },
    two({ s, now }) {
      // 两顶帐棚：一顶亮，他常往那边去；另一顶暗。暗的那顶先有了一点小小的光，后来亮的那顶才有
      const k = ramp(s, 0, 1.8), a = ramp(s, 2, 3.2), b = ramp(s, 4, 5.2); sky(0.7); J.ridge(140, 44, { seed: 6 }); M.earth(142, '#33343c', SAND, 0.4); M.longTent(98, 212, 1.25, 0.18); M.longTent(306, 212, 1.25, 1); glow(306, 200, 100, 0.55, GOLD); one(98, 222, ROSE, 6.6, 0.55, now); one(296, 222, ROSE, 6.6, 1, now); one(lerp(200, 270, k), 238, LAMP, 7.4, 1, now); if (a > 0) { glow(122, 228, 40, 0.6 * a, GOLD); one(122, 228, '255,226,158', lerp(3, 5, ramp(s, 3.2, 6)), a, now); } if (b > 0) one(322, 228, LAMP, 3.6, b, now);
    },
    double({ s, now }) {
      // 席上的家产分成三份；两份推到先生的那个儿子面前，一份给另一个
      const k = ramp(s, 1, 4.6), z = ramp(s, 4.4, 6.2); field(now, { gy: 146, k: 0.4 }); M.longTent(70, 176, 0.8, 0.5); M.longTent(330, 176, 0.8, 0.8); one(200, 190, LAMP, 8.4, 1, now); O.mat(200, 238, 176, 15); const lot = (x, y) => { J.sack(x - 15, y, 0.8); O.pot(x + 4, y, 25); W.silver(x + 21, y + 1, 4, 0.8); }; lot(lerp(140, 62, k), 238); lot(lerp(200, 126, k), 238); lot(lerp(260, 316, k), 238); if (z > 0) glow(94, 224, 90, 0.6 * z, GOLD); one(30, 210, '255,226,158', 6.6, 1, now); one(368, 210, LAMP, 5.8, 1, now); one(10, 224, ROSE, 5.6, 0.8, now); one(390, 224, ROSE, 5.6, 0.9, now);
    },
    son({ s, now }) {
      // 夜里屋中，父母的话一串串送过去，到他跟前就散落在地；他身边倒着酒罐，光越来越红，转身出门
      const k = ramp(s, 0.4, 4.4), e2 = ramp(s, 4.8, 7); M.room(now, { door: 0.9, dayK: 0 }); O.lamp(84, 122, 0.9, now); one(56, 212, LAMP, 7.4, 1, now); one(86, 224, ROSE, 6.8, 1, now); O.mat(232, 238, 50, 11); at(262, 234, 1.5, () => J.jar(0, 0, 26)); J.jar(200, 236, 24); W.roast(230, 240, 0.4); const X = lerp(206, 322, e2); for (let n = 0; n < 22; n++) { const t = (now * 0.2 + n / 22) % 1, e = n % 2, u = Math.min(1, t * 1.4), x = lerp(e ? 64 : 94, 186, u), f = Math.max(0, t - 0.71) / 0.29, y = lerp(e ? 208 : 220, 208, u) + f * f * 36; ell(x, y, 2.2, 2.2); fill(`rgba(${e ? LAMP : ROSE},${0.9 * (1 - f * 0.7) * ramp(s, 0.2, 1)})`); } one(X, 208, k > 0.4 ? FOE : LAMP, 7.4, 1, now);
    },
    gate({ s, now }) {
      // 城门口，长老坐着；父母带他来，说了话；石头堆起来，红光灭了，剩一个圈；父母的光也暗下去
      const a = ramp(s, 0, 2.2), q = ramp(s, 2, 2.8), k = ramp(s, 3.4, 6), z = ramp(s, 5, 6.4); Q.gate(110, 180, now, 0.6); W.level(110, 212, 110, 1); for (const e of [-1, 0, 1]) M.elder(110 + e * 30, 190, 1, 6.6); const x = lerp(420, 300, a); if (z < 1) one(x, 230, FOE, 7.4, 1 - z, now); if (z > 0) M.gone(300, 230, 8.6, z); one(x - 36 - 60 * k, 226 + 6 * k, LAMP, 7, 1 - 0.45 * z, now); one(x - 30 - 50 * k, 248, ROSE, 6.6, 1 - 0.45 * z, now); if (q > 0 && s < 3.8) M.words(x - 40, 224, 142, 194, now, LAMP, q * (1 - ramp(s, 3.2, 3.8)), 11, 8); if (k > 0) W.cairn(360, 246, 1, Math.floor(18 * k), 1); hands([[20, 244, 6], [44, 252, 5.4], [70, 246, 5.4], [96, 254, 5]], now);
    },
    post({ s, now }) {
      // 坡上一根空木头，旁边一个圈；太阳往下落；天黑以前，圈移到地里，石头盖上，木头空空地立着
      const d = ramp(s, 0, 6.4), k = ramp(s, 1.6, 4.2), z = ramp(s, 4, 6.2); J.day(0.75 * (1 - d * 0.85)); J.sun(84, lerp(66, 160, d), 15, now); J.ridge(156, 40, { seed: 3 }); M.earth(158, '#3a3a38', SAND, 0.5); J.knoll(286, 172, 210, 214, { c: '#454048', terr: 0 }); quad([[281, 178], [282, 84], [290, 82], [291, 178]], '#6a4a2e', WOOD, 1, 1.5); for (const v of [100, 126, 150]) seg(285, v, 286, v + 12, WOOD, 0.5, 1); for (let n = 0; n < 5; n++) S.stone(272 + n * 7, 182 + (n % 2) * 3, 5, n); if (z < 1) { ell(152, 236, 34, 9); fill('#17131a'); ink(MUD, 1, 1.4); } M.gone(lerp(262, 152, k), lerp(150, 226, k), 8, 1 - z); if (z > 0) W.cairn(152, 246, 0.85, Math.floor(1 + 15 * z), 1); hands([[lerp(236, 104, k), lerp(170, 232, k), 6], [lerp(228, 204, k), lerp(180, 234, k), 5.6]], now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
