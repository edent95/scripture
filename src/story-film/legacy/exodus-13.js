// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 13 章故事版的画面：头生的归上帝、记住这一天、用小羊赎回来、绕远路、约瑟的骸骨、云柱和火柱。
// 光的说法照第 1 章开头：摩西 金加一根杖，以色列人 蓝白，长老 稍大的蓝白，法老 大的红加冠（石头围住，第 7 章 king），埃及人 红；约瑟 金（没有杖，和第 1 章一样）。
// 云柱、火柱和第 14 章同一根（pillarProps 的 column，画法照抄第 14 章）：白天是淡的云，夜里里面透出火。第 15 章从这里 import。
// 手上和额上的记号：原文没说是比喻还是真戴，只画两条织进金线的布带，不画后来的小皮匣。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { CORE, FIRE, MUD, RED, REED, SAND, STRAW, WOOD } from './exodus-1.js';
import { passProps } from './exodus-12.js';

const RND = (() => { const r = seeded(1313); return Array.from({ length: 1200 }, () => r()); })();
const COL = (() => { const r = seeded(61); return Array.from({ length: 400 }, () => r()); })(); // 和第 14 章同一颗种子

export function pillarProps(K) {
  const { g, ell, fill, ink } = K;
  /** 云柱：底在 (x, y)，高 h，半宽 w；fire 0 白天的云 → 1 夜里的火 */
  const column = (x, y, h, w, now, fire = 0.5, a = 1) => {
    if (a <= 0.02) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a);
    const q = g.createRadialGradient(x, y - h * 0.45, 4, x, y - h * 0.45, h * 0.75); q.addColorStop(0, `rgba(${FIRE},${0.42 * fire})`); q.addColorStop(1, `rgba(${FIRE},0)`); g.fillStyle = q; g.fillRect(x - h, y - h * 1.3, h * 2, h * 1.7);
    const pale = 1 - cl(fire * 1.6);
    for (let n = 0; n < 46; n++) { const u = COL[n + 5], t = (n / 46 + now * 0.018) % 1, yy = y - t * h, side = (u - 0.5) * 2, r = w * (0.42 + 0.4 * COL[n + 60]) * (0.85 + 0.4 * t), sx = x + side * w * (0.62 + 0.25 * t) + Math.sin(t * 9 + now * 0.4) * w * 0.12, f = fire * (1 - Math.abs(side) * 0.55) * (1 - t * 0.45), al = Math.min(1, t * 9, (1 - t) * 7), c = [[30, 150, 176], [44, 84, 190], [82, 66, 218]].map(([d, e, p]) => Math.round(lerp(lerp(d, e, f), p, pale * (0.55 + 0.4 * COL[n + 120]))));
      g.globalAlpha = was * cl(a) * al; ell(sx, yy, r, r * 0.8); fill(`rgb(${c.join()})`);
      for (let m = 0; m < 3; m++) { const s = r * (1 - m * 0.27), b = side < 0 ? Math.PI * 0.85 : Math.PI * 1.25; ell(sx, yy + m * 0.8, s, s * 0.8, 0, b, b + Math.PI * (0.95 - m * 0.12)); ink(f > 0.5 ? '255,214,160' : pale > 0.5 ? '244,248,255' : LAMP, m ? 0.34 : 0.9, m ? 0.6 : 1.1); } }
    g.globalAlpha = was * cl(a);
    if (fire > 0.15) for (let n = 0; n < 9; n++) { const t = (now * 0.35 + n / 9) % 1, yy = y - t * h * 0.95, s1 = Math.sin(now * 2 + n * 2) * w * 0.3, r = h * 0.11 * Math.sin(Math.PI * t); g.beginPath(); g.moveTo(x + s1 - r * 0.4, yy + r * 0.8); g.quadraticCurveTo(x + s1 - r * 0.7, yy, x + s1 + Math.sin(now * 4 + n) * 3, yy - r * 1.3); g.quadraticCurveTo(x + s1 + r * 0.8, yy, x + s1 + r * 0.4, yy + r * 0.8); ink(n % 2 ? FIRE : GOLD, fire * 0.95 * Math.sin(Math.PI * t), 1.3); }
    g.globalAlpha = was;
  };
  return { column };
}

export const BEATS = [
  { at: '你都要分别出来归我为圣', set: 'first', dur: 7.5, p: { on: 1 } },
  { at: '从为奴之家出来的这一天', set: 'slaves', dur: 7, p: { on: 1 } },
  { at: '流奶与蜜的地', set: 'milk', dur: 7.5, p: { on: 1 } },
  { at: '全境之内都不可见到有酵的东西', set: 'purge', dur: 7.5, p: { on: 1 } },
  { at: '那一天你要告诉你的儿子说', set: 'tell', dur: 7, p: { on: 1 } },
  { at: '这要在你手上作记号', set: 'band', dur: 7, p: { weave: 1, tie: 0 } },
  { at: '凡头生的驴，你要用一只小羊赎回来', set: 'donkey', dur: 7.5, p: { on: 1 } },
  { at: '你儿子中一切头生的', set: 'son', dur: 7, p: { on: 1 } },
  { at: '那时法老硬着心不肯放我们走', set: 'shut', dur: 7.5, p: { on: 1 } },
  { at: '额上的标记', set: 'band', dur: 6.5, p: { weave: 1, tie: 1 } },
  { at: '免得百姓看见打仗就后悔', set: 'map', dur: 7, p: { near: 1, far: 0 } },
  { at: '上帝就领百姓绕道', set: 'map', dur: 7.5, p: { near: 1, far: 1 } },
  { at: '摩西把约瑟的骸骨一同带走', set: 'tomb', dur: 7.5, p: { on: 1 } },
  { at: '约瑟曾经叫以色列人郑重起誓', set: 'oath', dur: 7, p: { on: 1 } },
  { at: '他们从疏割起行', set: 'etham', dur: 7, p: { on: 1 } },
  { at: '白天在云柱里给他们领路', set: 'guide', dur: 7, p: { night: 0 } },
  { at: '夜里在火柱里给他们照亮', set: 'guide', dur: 7.5, p: { night: 1 } },
  { at: '总不离开百姓的面前', set: 'always', dur: 9, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.band = { weave: 0, tie: 0 }; START.map = { near: 0, far: 0 }; START.guide = { night: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, palm, path, ring, seg, shout, sky } = K;
  const P = passProps(K), { column } = pillarProps(K), { boss, bowl, box, bread, cradle, curve, day, desert, dish, donkey, drying, earth, elder, fade, far, fire, foe, folk, glow, holy, home, house, kid, king, lamp, longTent, marked, moses, one, ox, pot, prints, pylon, pyramid, quad, reeds, rock, say, shape, sheep, shrub, stack, sun } = P;
  const lamb = (x, y, k, t, dir = 1) => at(x, y, 0, () => { g.scale(dir, 1); sheep(0, 0, k, t, 0); });
  /** 乱石垒的坛，底边中间在 (x, y) */
  const altar = (x, y, k, f, now) => { for (const [dx, dy, w] of [[-18, 0, 17], [0, 1, 18], [18, 0, 16], [-10, -10, 18], [9, -10, 19], [-16, -20, 14], [1, -20, 19], [17, -20, 13]]) { ell(x + dx * k, y + (dy - 5) * k, w * 0.58 * k, 6 * k); fill('#4a4a62'); ink(PALE, 0.95, 1.2); } if (f > 0.02) { glow(x, y - 40 * k, 70 * k, 0.55 * f, FIRE); for (let n = 0; n < 5; n++) P.tongue(x + (n - 2) * 6 * k, y - 24 * k, (30 - Math.abs(n - 2) * 7) * k * f, 7 * k, now * 3 + n * 2, f); } };

  return {
    first({ s, now }) {
      // 羊、牛、驴、人，每一家头一个生的，一个接一个亮起金光
      const t = (n) => ramp(s, 0.7 + n * 1.3, 1.9 + n * 1.3); day(0.4); far(140, 0.8); earth(150, '#26352e', REED, 0.6); holy(200, 158, 0.9, now); const gl = (x, y, r, a) => { glow(x, y, r, 0.85 * a, GOLD); }; for (let n = 0; n < 40; n++) shrub(L + n * 31 + RND[n] * 14, 168 + RND[n + 50] * 90, 0.8);
      gl(114, 184, 46, t(0)); lamb(62, 196, 1.05, 0); lamb(114, 198, 0.58, now * 2); ox(296, 206, 0.8, 0); gl(356, 194, 54, t(1)); ox(354, 208, 0.42, now); gl(118, 250, 50, t(2)); donkey(52, 264, 0.72, 0, 0); donkey(118, 264, 0.42, now, 0); for (const [x, y] of [[226, 236], [312, 238]]) one(x, y, LAMP, 7, 1, now); gl(268, 244, 60, t(3)); cradle(268, 244, 0.72, now, 1, t(3) > 0.5 ? GOLD : LAMP);
    },
    slaves({ s, now }) {
      // 左边是做砖的苦工场，空了：砖排在地上，监工的棍子落在一旁；人都往右边走出来，后面有一阵光推着
      const k = ramp(s, 0.2, 6.2); sky(0.8); K.dawn(0.3); far(134, 0.8); earth(144, '#33293a', SAND, 0.55); pylon(-60, 172, 0.72); pyramid(-230, 166, 0.6); for (let n = 0; n < 5; n++) house(18 + n * 34, 168 + (n % 2) * 3, 28, 22, 0.05, '#1a1c30'); drying(20, 184, 5, 5, 1, 0.9); stack(28, 268, 4, 2, 18, 9); P.mould(150, 252, 0.8, 0); at(118, 224, 0.4, () => seg(-22, 0, 22, 0, '214,140,100', 1, 4)); glow(lerp(120, 200, k), 190, 170, 0.45, CORE);
      for (let n = 0; n < 96; n++) { const u = cl(k * 1.4 - RND[n] * 0.4), x = lerp(20 + RND[n + 100] * 140, 206 + RND[n + 100] * 330, u), y = 184 + RND[n + 200] * 72; folk(x, y - Math.abs(Math.sin(now * 5 + n)) * 2, 1, 3.4 + RND[n + 300]); } moses(lerp(150, 326, k), 210, 1.7); for (const [x, y] of [[-40, 196], [-14, 204], [-70, 206]]) foe(x, y, 0.8, 4);
    },
    milk({ s, now }) {
      // 山坡上的好地：罐子里倒出奶来，石头缝里的野蜂巢滴下蜜来；后面是葡萄、麦子、羊
      const k = ramp(s, 0.3, 5.5); day(0.6); far(118, 0.9); earth(128, '#2c4436', REED, 0.7); for (const [x, y] of [[-180, 146], [-110, 150], [150, 144], [200, 148], [470, 146], [550, 150]]) house(x, y, 34, 24, 0.8, '#3a3848'); for (let n = 0; n < 90; n++) { const x = L + n * 14 + RND[n] * 6, y = 158 + RND[n + 90] * 14; seg(x, y, x + Math.sin(now + n) * 1.4, y - 14, '190,180,110', 0.9, 1); ell(x + Math.sin(now + n) * 1.4, y - 16, 1.5, 3.4); fill(`rgba(${GOLD},0.95)`); } lamb(-60, 212, 0.9, 0); kid(6, 190, 0.8, 0); kid(28, 238, 0.95, now * 0); kid(190, 196, 0.6, now); lamb(470, 214, 0.9, 0, -1);
      // 倒奶：斜着的罐子，一股白的流进大碗
      const tip = ramp(s, 0.3, 1.6); at(98, 174, 1.15 * tip, () => pot(0, 22, 46)); light(76, 172, 7, LAMP, 1); if (tip > 0.8) { g.beginPath(); g.moveTo(119, 186); g.quadraticCurveTo(140, 192, 142, 236); ink('250,248,240', 1, 6); } bowl(146, 238, 0.86, 0, '250,248,240'); { const a = ramp(s, 1.4, 5); if (a > 0) { ell(146, 238, 40 * lerp(0.5, 1, a), 9.4 * lerp(0.5, 1, a)); fill('#f6f3ea'); ink('255,255,255', 1, 1.2); } }
      // 石头缝里的蜂巢
      shape([[226, 262], [236, 222], [246, 196], [252, 162], [276, 150], [304, 134], [334, 144], [366, 150], [378, 184], [398, 208], [404, 240], [414, 262]]); g.closePath(); fill('#3f4058'); ink(PALE, 1, 1.5); for (const q of [[[256, 190], [270, 206], [262, 226]], [[362, 176], [352, 200], [370, 224]]]) { path(q); ink(PALE, 0.5, 1); } shape([[284, 170], [294, 154, 322, 156], [346, 160, 344, 186], [338, 210, 312, 212], [286, 208, 284, 170]]); g.closePath(); fill('#15121f'); ink(PALE, 0.9, 1.3);
      for (let c = 0; c < 4; c++) { const x = 296 + c * 12, h = [26, 38, 36, 24][c]; shape([[x - 5, 164], [x - 6, 164 + h, x, 166 + h], [x + 6, 164 + h, x + 5, 164]]); g.closePath(); fill('#c98a34'); ink('255,220,140', 1, 1); for (let r = 0; r < h / 5 - 1; r++) for (const d of [-2, 2]) { ell(x + d + (r % 2), 168 + r * 5, 1.4, 1.5); fill('#6e4414'); } } for (let c = 0; c < 3; c++) { const t = (now * 0.35 + c / 3) % 1, x = 308 + c * 11; seg(x, 204, x, 204 + 12 * k, '246,184,72', 1, 2.6); ell(x, 214 + t * 28, 2.4, 3.6); fill('rgb(246,184,72)'); } dish(319, 244, 30); ell(319, 245, 24 * lerp(0.4, 1, k), 6 * lerp(0.4, 1, k)); fill('#e2a23c'); ink('255,226,150', 1, 1); for (let n = 0; n < 7; n++) { const w = now * 1.6 + n * 0.9, x = 314 + Math.cos(w) * (30 + n * 4), y = 172 + Math.sin(w * 1.7) * 26; ell(x, y, 2.4, 1.6); fill(`rgb(${GOLD})`); ell(x - 1, y - 2, 2, 1); fill('rgba(230,240,255,0.7)'); }
    },
    purge({ s, now }) {
      // 山坡上一家一家把发酵的面团拿出来，丢进中间的火里；最后大家围在火边过节，手边只有扁平的饼
      const H = [[-190, 196, 0.8], [-90, 190, 0.76], [28, 194, 0.85], [122, 178, 0.7], [278, 178, 0.7], [372, 194, 0.85], [490, 190, 0.76], [590, 196, 0.8]], k = ramp(s, 4.4, 6.8); sky(0.9); K.dawn(0.25); far(140, 0.9); earth(150, '#2a3a30', REED, 0.55); H.forEach(([x, y, z]) => home(x, y, z, { lit: 0.9, stair: 0, c: '#3a3848' })); fire(200, 236, 1.5 + 0.3 * Math.sin(now * 2), now);
      H.forEach(([x, y], n) => { const t0 = 0.3 + (n % 4) * 0.7, u = ramp(s, t0, t0 + 1.8), v = cl((s - t0 - 1.6) / 0.7), X = lerp(x, x < 200 ? 158 : 242, u), Y = lerp(y + 6, 232 + (n % 3) * 6, u); if (v < 1) { const bx = lerp(X + (x < 200 ? 11 : -11), 200, v), by = lerp(Y - 7, 226, v) - Math.sin(Math.PI * v) * 26, r = 8 * (1 - v * 0.4); shape([[bx - r, by + r * 0.5], [bx - r * 1.1, by - r, bx, by - r], [bx + r * 1.1, by - r, bx + r, by + r * 0.5]]); g.closePath(); fill('#e4d6b0'); ink('255,248,226', 1, 1.1); } folk(X, Y, 1 - k, 5.4); });
      for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU, r = 1 + (n % 2) * 0.3, x = 200 + Math.cos(a) * 92 * r, y = 238 + Math.sin(a) * 26 * r; if (y > 266) continue; folk(x, y, k, 4.6); if (n % 3 === 0) bread(x + 13, y + 5, 7, k, n); }
    },
    tell({ s, now }) {
      // 夜里门前，父亲对小儿子说；说的事在上面亮起来：埃及的大门，一长队人走出来
      const k = ramp(s, 1.6, 5); sky(1); far(160, 0.9); earth(170, '#26352e', REED, 0.55); home(92, 236, 1.5, { lit: 1, stair: -1, c: '#3a3848' }); P.herbs(20, 246, 0.5); one(216, 236, LAMP, 8.4, 1, now); one(262, 244, LAMP, 4.8, 1, now); shout(216, 236, 0.9, 54, LAMP); lamp(238, 256, 0.6, now); house(420, 190, 44, 32, 0.8, '#3a3848'); house(500, 186, 44, 32, 0.8, '#3a3848');
      fade(k, () => { glow(280, 84, 150, 0.45, GOLD); pylon(196, 116, 0.46); for (let n = 0; n < 60; n++) { const t = ((n / 60) + s * 0.02) % 1, x = 206 + t * 178, y = 112 + Math.sin(t * 5) * 8 + (RND[n] - 0.5) * 9; folk(x, y, Math.min(1, (1 - t) * 6), 1.9); } moses(330, 100, 0.8); column(372, 114, 74, 9, now, 0.7); });
    },
    band({ s, now, p, B }) {
      // 石头上两条布带，一短一长；金线一针一针织进去，后来绕成圈打了结，一条绕在手边，一条绕在额前
      const w = p.weave, t = p.tie; sky(1); far(150, 0.7); earth(160, '#231f33'); home(56, 170, 0.95, { lit: 1, stair: -1, c: '#3a3848' }); home(352, 168, 0.85, { lit: 0.8, stair: 0, c: '#3a3848' }); quad([[20, 258], [380, 258], [340, 176], [60, 176]], '#3a3a52', PALE, 0.9, 1.5); for (let n = 0; n < 16; n++) seg(70 + RND[n] * 250, 184 + RND[n + 20] * 66, 80 + RND[n] * 250, 186 + RND[n + 20] * 66, PALE, 0.3, 0.8); glow(200, 214, 170, 0.35 * w, GOLD);
      const strip = (x, y, len, h, on) => { if (on >= 1) return; fade(1 - on, () => { box(x - len / 2, y - h / 2, len, h, '#7a3f52', '246,214,200', 1, 1.3); for (let n = 0; n < 5; n++) for (const e of [-1, 1]) seg(x + e * len / 2, y - h / 2 + 2 + (n * (h - 4)) / 4, x + e * (len / 2 + 10), y - h / 2 + 1 + (n * (h - 2)) / 4, '246,214,200', 0.9, 1); const N = Math.floor(len / 8); for (let n = 0; n < N * w; n++) seg(x - len / 2 + 3 + n * 8, y, x - len / 2 + 7 + n * 8, y, GOLD, 1, 2.4); for (const e of [-1, 1]) seg(x - len / 2, y + e * h * 0.4, x - len / 2 + len * w, y + e * h * 0.4, GOLD, 0.9, 1); if (w < 0.99) light(x - len / 2 + len * w, y, 5, LAMP, 1); }); };
      strip(200, 200, 112, 17, ramp(t, 0.25, 0.6)); strip(200, 234, 250, 20, ramp(t, 0.25, 0.6));
      const loop = (x, y, rx, h, a) => fade(a, () => { const ry = rx * 0.32, N = 26; const band = (a0, a1, c) => { const T = [], Q = []; for (let n = 0; n <= N; n++) { const q = lerp(a0, a1, n / N); T.push([x + Math.cos(q) * rx, y + Math.sin(q) * ry - h / 2]); Q.unshift([x + Math.cos(q) * rx, y + Math.sin(q) * ry + h / 2]); } quad([...T, ...Q], c, '246,214,200', 1, 1.2); for (const e of [-0.3, 0.3]) { g.beginPath(); for (let n = 0; n <= N; n++) { const q = lerp(a0, a1, n / N); g.lineTo(x + Math.cos(q) * rx, y + Math.sin(q) * ry + e * h); } ink(GOLD, 0.6, 1); } }; band(Math.PI, TAU, '#54283a'); return band; });
      if (t > 0.1) { const a = ramp(t, 0.12, 0.6), draw = [[104, 214, 38, 15, 7.5], [262, 208, 74, 20, 11]]; for (const [x, y, rx, h, r] of draw) { loop(x, y, rx, h, a); fade(a, () => { light(x, y - rx * 0.32 - h * 0.5 - r * 0.9, r, LAMP, 1); const ry = rx * 0.32, N = 26, T = [], Q = []; for (let n = 0; n <= N; n++) { const q = Math.PI * (n / N); T.push([x + Math.cos(q) * rx, y + Math.sin(q) * ry - h / 2]); Q.unshift([x + Math.cos(q) * rx, y + Math.sin(q) * ry + h / 2]); } quad([...T, ...Q], '#7a3f52', '246,214,200', 1, 1.3); for (const e of [-0.32, 0.32]) { g.beginPath(); for (let n = 0; n <= N; n++) { const q = Math.PI * (n / N); g.lineTo(x + Math.cos(q) * rx, y + Math.sin(q) * ry + e * h); } ink(GOLD, 0.9, 1); } for (let n = 1; n < N; n += 1) { const q = Math.PI * (n / N), q2 = Math.PI * ((n + 0.5) / N); seg(x + Math.cos(q) * rx, y + Math.sin(q) * ry, x + Math.cos(q2) * rx, y + Math.sin(q2) * ry, GOLD, 1, 2.2); } for (const e of [-1, 1]) { shape([[x + rx * 0.6, y + ry * 0.8], [x + rx * 0.6 + e * 7, y + ry * 0.8 + 12, x + rx * 0.6 + e * 5, y + ry * 0.8 + 24]]); ink('196,120,140', 1, 4); } ell(x + rx * 0.6, y + ry * 0.8, 6, 5); fill('#a45a72'); ink('246,214,200', 1, 1.2); }); } }
      if (!B.p.tie) shout(200, 128, ramp(s, 3, 4.4), 46, GOLD); if (!B.p.tie) one(200, 128, LAMP, 8, 1, now); // 常在口里
    },
    donkey({ s, now }) {
      // 坛边拴着一头小驴；小羊走过来换它，绳子松开，小驴跑回母驴身边
      const a = ramp(s, 0.4, 2.8), b = ramp(s, 3, 4), c = ramp(s, 3.8, 6.4); day(0.45); far(140, 0.8); earth(150, '#2f3a34', REED, 0.55); for (const x of [-160, 480]) palm(x, 176, 52, 0.8); altar(208, 208, 1.35, 0.85, now); const F = lerp(262, 84, c), fy = lerp(246, 254, c) - Math.abs(Math.sin(c * 14)) * 5; donkey(44, 244, 1.15, 0, 0, 1); seg(292, 252, 292, 226, WOOD, 1, 4); at(F, fy, 0, () => donkey(0, 0, 0.62, c > 0 && c < 1 ? now * 8 : 0, 0, c > 0.02 ? -1 : 1)); if (b < 1) { g.beginPath(); g.moveTo(292, 232); g.quadraticCurveTo(288, 246, 284, 226); ink(STRAW, 1 - b, 2); } 
      const X = lerp(440, 322, a) - b * 72, Y = lerp(252, 250, a) - b * 6; lamb(X, Y, 0.95, a < 1 ? now * 6 : 0, -1); folk(X + 34, Y - 16, 1, 6.6); glow(X, Y - 20, 60, 0.6 * b, GOLD); if (c > 0.9) glow(76, 226, 90, 0.4 * c, GOLD);
    },
    son({ s, now }) {
      // 摇篮先放在坛前的光里；一只小羊走到坛边，摇篮就回到父母中间，屋里的灯亮起来
      const a = ramp(s, 0.2, 2.6), b = ramp(s, 3, 5.6); sky(1); far(150, 0.8); earth(160, '#2a3a30', REED, 0.5); home(82, 226, 1.45, { lit: 0.25 + 0.75 * b, stair: -1, c: '#3a3848' }); altar(320, 216, 1.2, 0.5 + 0.4 * b, now); glow(270, 150, 130, 0.5 * (1 - b * 0.5), CORE); lamb(lerp(460, 366, a), 248, 0.9, a < 1 ? now * 6 : 0, -1); const x = lerp(244, 150, b), y = lerp(222, 238, b); glow(x, y, 80, 0.5, GOLD); cradle(x, y, 0.85, now, 1, GOLD); one(lerp(196, x - 48, b), lerp(236, 236, b), LAMP, 8, 1, now); one(lerp(214, x + 46, b), lerp(252, 246, b), LAMP, 7.4, 1, now);
    },
    shut({ s, now }) {
      // 儿子听到的那一夜：法老裹着石头挡在关上的门前，百姓在外面；埃及的灯一盏盏灭了，石头才崩开，门开了
      const d = ramp(s, 4.8, 6.2), h = 1 - ramp(s, 4.2, 5.8); sky(0.9); far(140, 0.7); earth(196, '#231f33'); const H = [[-230, 196], [-160, 200], [-90, 196], [350, 196], [420, 200], [490, 196], [560, 200], [-20, 198], [290, 200]]; H.forEach(([x, y], n) => { const a = 1 - ramp(s, 1.4 + n * 0.28, 2 + n * 0.28); house(x, y, 48, 36, a); if (a < 0.02) P.gone(x + 24, y - 10, 4); }); pylon(160, 204, 1.06, 1 + d); king(160, 200, 1.7, h, now, 3); for (let n = 0; n < 54; n++) { const x = 40 + RND[n] * 300, y = 232 + RND[n + 60] * 28; folk(x, y + d * 2, 1, 4); } if (d < 0.2) for (const [x, y] of [[120, 224], [200, 226]]) shout(x, y, 0.8, 40, LAMP);
    },
    map({ s, now, p, B }) {
      // 从天上看：左边埃及和尼罗河，上面是大海，右边是芦苇海。近路沿着上面的海边，路上有拿长矛的红光；后来金线从下面的旷野绕过去
      g.fillStyle = '#2a2938'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 30; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) { const y = -40 + n * 13 + Math.sin(x * 0.02 + n * 0.9) * 5; x === L ? g.moveTo(x, y) : g.lineTo(x, y); } ink(GOLD, 0.17, 0.7); }
      const top = (x) => 42 - (x > 20 ? (x - 20) * 0.06 : 0) + Math.sin(x * 0.03) * 5; { const e = []; for (let x = L; x <= R; x += 12) e.push([x, top(x)]); path([[L, -400], ...e, [R, -400]]); g.closePath(); fill('#173158'); path(e); ink(LAMP, 1, 1.6); for (let m = 1; m < 7; m++) { path(e.map(([x, y]) => [x, y - m * 7 + Math.sin(x * 0.05 + now + m) * 1.5])); ink(LAMP, 0.4 - m * 0.04, 0.8); } }
      { const E = [], F = []; for (let y = 116; y <= 340; y += 8) { const u = ramp(y, 116, 190); E.push([lerp(306, 262 + Math.sin(y * 0.022) * 22 + Math.sin(y * 0.06) * 6, u), y]); F.unshift([lerp(308, 420 + Math.sin(y * 0.03) * 10, u), y]); } quad([...E, ...F], '#173158', LAMP, 1, 1.7); for (let m = 1; m < 7; m++) { path(E.slice(4).map(([x, y]) => [x + m * 13 + Math.sin(y * 0.06 + now + m) * 1.6, y])); ink(LAMP, 0.45 - m * 0.04, 0.8); } }
      for (const d of [-5, 5]) { g.beginPath(); for (let y = 44; y <= 340; y += 10) { const x = 22 + Math.sin(y * 0.02) * 16 + d; y === 44 ? g.moveTo(x, y) : g.lineTo(x, y); } ink(LAMP, 0.9, 1.3); } for (const [x, y, k] of [[-20, 206, 0.36], [-64, 224, 0.26], [64, 226, 0.24]]) pyramid(x, y, k); for (const [x, y] of [[44, 116], [58, 122], [46, 130]]) house(x, y, 12, 9, 1);
      const line = (Q, t, c, step = 0.09) => { const m = t * (Q.length - 1); for (let q = 0; q <= m; q += step) { const n = Math.min(Q.length - 2, Math.floor(q)), f = q - n; ell(lerp(Q[n][0], Q[n + 1][0], f), lerp(Q[n][1], Q[n + 1][1], f), 2, 2); fill(`rgba(${c},0.95)`); } const n = Math.min(Q.length - 2, Math.floor(m)), f = m - n; return [lerp(Q[n][0], Q[n + 1][0], f), lerp(Q[n][1], Q[n + 1][1], f)]; };
      const A = [[74, 108], [116, 78], [176, 62], [240, 58], [300, 52], [372, 46], [470, 44]], BB = [[74, 112], [112, 132], [150, 164], [176, 192], [208, 206], [236, 196]], t = B.p.far ? 1 : ramp(s, 0.2, 2.4), w = B.p.far ? 1 : ramp(s, 2, 4); line(A, t, B.p.far ? '150,150,176' : LAMP); for (let n = 0; n < 8; n++) { const x = 216 + (n % 4) * 21 + (n > 3 ? 9 : 0), y = 66 + (n > 3 ? 22 : 0), e = n % 2 ? 1 : -1, j = Math.sin(now * 3 + n) * 0.12; fade(w, () => { at(x + 6 * e, y, e * 0.5 + j, () => { seg(0, 12, 0, -16, WOOD, 1, 1.8); quad([[-2.6, -15], [0, -23], [2.6, -15]], `rgb(${RED})`); }); light(x, y, 4, RED, 1); }); }
      if (B.p.far) { const u = ramp(s, 0.5, 6), [x, y] = line(BB, u, GOLD, 0.075); light(x, y, 4.6, GOLD, 1); for (let n = 0; n < 26; n++) { const v = Math.max(0, u - 0.02 - n * 0.012), m = v * (BB.length - 1), q = Math.min(BB.length - 2, Math.floor(m)), f = m - q; folk(lerp(BB[q][0], BB[q + 1][0], f) + (n % 2 ? 5 : -5), lerp(BB[q][1], BB[q + 1][1], f) + (n % 2 ? -4 : 4), 1, 2.3); } column(x + 14, y + 4, 46, 6, now, 0.5); }
      else { const b = ramp(s, 4, 6.4); for (let n = 0; n < 20; n++) { const q = ramp(s, 0.4, 3), x = lerp(74, 180, q) - b * 88 + (RND[n + 20] - 0.5) * 34, y = lerp(112, 72, q) + b * 34 + (RND[n + 50] - 0.5) * 20; folk(x, y, 1, 2.6); } } // 看见打仗就掉头
    },
    tomb({ s, now }) {
      // 埃及的岩洞坟墓：摩西等在门口，几点光把一口木箱从里面抬出来，箱里有一点金光
      const k = ramp(s, 0.8, 6.4); sky(1); far(160, 0.6); shape([[L, 208], [L, 60], [-100, 40, -20, 66], [60, 52, 120, 78], [186, 96, 214, 208]]); g.closePath(); fill('#2a2a44'); ink(PALE, 0.9, 1.4); for (let n = 0; n < 16; n++) { const x = -330 + n * 32; path([[x, 92 + RND[n] * 30], [x + 10, 124 + RND[n] * 30], [x + 4, 156 + RND[n] * 30]]); ink(PALE, 0.28, 0.9); } earth(208, '#33293a', SAND, 0.6);
      box(48, 112, 100, 96, '#0c0e1a', GOLD, 1, 1.6); box(34, 98, 128, 14, '#33385c', GOLD, 1, 1.4); for (const x of [40, 148]) { box(x, 112, 10, 96, '#2b3154', GOLD, 0.95, 1.2); for (let n = 0; n < 7; n++) seg(x + 2, 122 + n * 12, x + 8, 122 + n * 12, GOLD, 0.6, 0.9); } glow(98, 190, 70, 0.5, GOLD); const x = lerp(98, 244, k), y = lerp(196, 226, ramp(k, 0.1, 0.6)), bob = Math.sin(now * 5) * 1.2 * (k < 1 ? 1 : 0); prints((t) => [lerp(98, x, t), lerp(212, y + 22, t)], k, LAMP, 1.1, 0.07);
      at(x, y - 16 + bob, 0, () => { glow(0, 0, 90, 0.6, GOLD); box(-58, -23, 116, 8, '#8a6238', GOLD, 1, 1.3); box(-54, -16, 108, 28, '#6a4a30', GOLD, 1, 1.5); for (let n = 1; n < 6; n++) seg(-54 + n * 18, -16, -54 + n * 18, 12, WOOD, 0.6, 0.9); seg(-54, -8, 54, -8, GOLD, 0.7, 1); seg(-54, 5, 54, 5, GOLD, 0.7, 1); one(0, -2, GOLD, 5, 1, now); seg(-74, 14, 76, 14, WOOD, 1, 4); }); for (const d of [-70, -36, 36, 72]) folk(x + d, y + 8 + bob, 1, 6.6); moses(362, 206, 2); for (let n = 0; n < 12; n++) folk(410 + n * 14, 216 + (n % 3) * 12, 1, 4.6);
    },
    oath({ s, now }) {
      // 很多年前：约瑟的金光弱下去，围着他的人一个个应了一声；远处地平线上，一条路从埃及一点一点通到那边的青山
      const k = ramp(s, 0.4, 5.6), a = lerp(1, 0.45, k); const u = ramp(s, 1.2, 6); sky(0.9); K.dawn(0.3); far(136, 0.9); earth(146, '#2a2536', SAND, 0.55); pyramid(36, 150, 0.46); pyramid(-60, 152, 0.34); for (const x of [100, -120, 560]) palm(x, 156, 40, 0.8); shape([[270, 148], [296, 112], [312, 122], [338, 88], [360, 104], [376, 96], [430, 148]]); g.closePath(); fill('#2c4a3c'); ink(REED, 0.95, 1.2); for (const q of [[300, 126], [338, 104], [372, 116]]) seg(q[0], q[1], q[0] + 8, q[1] + 16, REED, 0.5, 0.9); glow(346, 112, 90, 0.5 * u, GOLD); for (let q = 0; q < u; q += 0.035) { const x = lerp(76, 330, q), y = 158 + Math.sin(q * 6) * 5 - q * 12; ell(x, y, 2.4, 1.6); fill(`rgba(${GOLD},0.95)`); } P.bed(200, 238, 0.95); glow(196, 186, 110, 0.6 * a, GOLD); one(196, 184, GOLD, 9, a, now); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (106 + (n % 6 >> 1) * 28), y = 204 + (n >> 2) * 20, b = ramp(s, 1.4 + n * 0.34, 2 + n * 0.34); one(x, y, LAMP, 6, 1, now); ring(x, y, 11, GOLD, b, 1.6); glow(x, y, 26, 0.4 * b, GOLD); } shout(196, 184, 1 - ramp(s, 2, 3), 80, GOLD);
    },
    etham({ s, now }) {
      // 左边还有绿地，右边全是旷野；走到边上，一顶顶帐篷搭起来
      const k = ramp(s, 0, 3); day(0.5); far(136, 0.8); desert(146, { n: 26 }); g.fillStyle = '#2c4a3c'; shape([[L - 300, 146], [96, 146], [70, 190, 84, 230], [92, 270, 60, 700], [L - 300, 700]]); g.closePath(); g.fill(); for (let n = 0; n < 12; n++) { const y = 150 + n * n; g.beginPath(); for (let x = L; x < 72; x += 14) g.lineTo(x, y + Math.sin(x * 0.03 + n) * 1.5); ink(REED, 0.4, 0.8); } reeds(-420, 66, 172, 34, 26, now, null, 0); for (const [x, y, h] of [[20, 170, 50], [-50, 172, 56], [-130, 168, 48]]) palm(x, y, h, 0.9);
      const T = [[176, 190], [286, 186], [396, 190], [506, 186], [616, 190], [214, 232], [336, 234], [458, 232], [580, 234]]; T.forEach(([x, y], n) => { const a = ramp(s, 1.8 + (n % 5) * 0.5, 2.8 + (n % 5) * 0.5); if (a > 0.02) at(x, y, 0, () => { g.scale(1, a); longTent(0, 0, y > 200 ? 1.45 : 1.15, 0.8); }); }); for (let n = 0; n < 60; n++) { const u = cl(k * 1.4 - RND[n] * 0.4), x1 = 120 + RND[n + 60] * 420; folk(lerp(x1 - 260, x1, u), 246 + RND[n + 120] * 18, 1, 3.6); } moses(lerp(-60, 118, k), 214, 1.6); column(344, 170, 104, 13, now, 0.12);
    },
    guide({ s, now, p, B }) {
      // 同一条路、同一群人：白天前面是一根云柱；天黑下来，柱子里透出火，把路照亮
      const n0 = p.night, d = 1 - n0; sky(1 - 0.75 * d); K.dawn(0.62 * d); if (d > 0.02) sun(66, lerp(120, 54, d), 13, now, d); desert(150, { n: 18, c: n0 > 0.5 ? '#231e30' : '#3a2f3a' }); const X = 312, sh = s < B.dur ? now : now; if (n0 > 0.02) { glow(X, 150, 260, 0.6 * n0, FIRE); g.save(); g.beginPath(); g.rect(L, 150, R - L, 400); g.clip(); g.translate(X - 120, 222); g.scale(1, 0.24); glow(0, 0, 330, 0.55 * n0, '255,196,120'); g.restore(); }
      column(X, 208, 176, 24, sh, lerp(0.05, 1, n0)); for (let n = 0; n < 88; n++) { const q = (RND[n] + ((s + (B.p.night ? 7 : 0)) * 0.012)) % 1, x = lerp(-330, 262, q), y = 200 + RND[n + 100] * 54; folk(x, y - Math.abs(Math.sin(sh * 4 + n)) * 1.8, 1, 3.4 + RND[n + 200]); } donkey(60, 252, 0.6, now * 4, 1, 1); ox(-60, 252, 0.62, now * 4); lamb(118, 256, 0.55, now * 6); moses(268, 216, 1.8);
    },
    always({ s, now }) {
      // 一天又一天：太阳过去，月亮过来，再过去；沙丘往后退，柱子一直在前面，白天是云，夜里是火
      const c = Math.min(3.5, (s / 8.4) * 3.5), u = c % 1, n0 = cl(0.5 - Math.cos(c * TAU) * 0.9 * 1, 0, 1), day0 = 1 - n0, off = c * 210; sky(1 - 0.75 * day0); K.dawn(0.6 * day0); const arc = (q) => [20 + q * 360, 118 - Math.sin(Math.PI * q) * 74], v = (c + 0.25) % 1; if (v < 0.5) { const [x, y] = arc(v * 2); sun(x * 0.6, y, 12, now, Math.min(1, v * 8, (0.5 - v) * 8)); } else { const q = (v - 0.5) * 2, [x, y] = arc(q); moon(x * 0.6, y, Math.min(1, q * 4, (1 - q) * 4), 0); }
      far(146, 0.8); earth(156, n0 > 0.5 ? '#231e30' : '#3a2f3a', SAND, 0.65); for (let m = 0; m < 3; m++) for (let n = 0; n < 14; n++) { const span = 1400, x = ((((n * 100 + RND[n + m * 14] * 60 - off * (0.5 + m * 0.3)) % span) + span) % span) + L - 60, y = 170 + m * 34; if (n % 3 === 0) rock(x, y, 20 + m * 8, 9 + m * 4); else if (n % 3 === 1) shrub(x, y, 1 + m * 0.3); else { shape([[x - 60, y + 6], [x - 10, y - 14 - m * 3, x + 60, y + 6]]); g.fillStyle = 'rgba(90,70,70,0.35)'; g.fill(); ink(SAND, 0.45, 1); } }
      const X = 296; glow(X, 150, 240, 0.55 * n0, FIRE); column(X, 212, 170, 23, now, lerp(0.05, 1, n0)); prints((t) => [lerp(L, 240, t), 262], 1, LAMP, 1, 0.02); for (let n = 0; n < 88; n++) { const x = -330 + RND[n] * 580, y = 204 + RND[n + 100] * 50; folk(x, y - Math.abs(Math.sin(now * 4 + n)) * 1.8, 1, 3.4 + RND[n + 200]); } moses(256, 218, 1.7);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
