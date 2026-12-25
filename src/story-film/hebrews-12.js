// 《希伯来书》第 12 章的画面：像云彩一样的见证人与赛程；父亲管教儿子；把路修直；以扫；西奈山与锡安山两座山；不能震动的国。
// 光色与布景照第 8–11 章。第 11 章点亮的那些灯，这里成了天上围着的一圈云。以扫、西奈山直接用《创世记》《出埃及记》自己的画面（borrow）。
// 管教不画打人：画的是父亲看着儿子负重、走路、长大。震动的末了留下来的是第 11 章那座有根基的城。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CORE, SAND } from './legacy/exodus-1.js';
import { covenantProps } from './legacy/exodus-24.js';
import { BLOOD, RND, WARM, hebKit, scatter, skinRoll, borrow, zion } from './hebrews-8.js';
import { createFilm as gen25, BEATS as b25 } from './legacy/genesis-25.js';
import { createFilm as gen27, BEATS as b27 } from './legacy/genesis-27.js';
import { createFilm as exo19, BEATS as e19 } from './legacy/exodus-19.js';

export const BEATS = [
  { at: '像云彩一样围着我们', set: 'cloud', dur: 8, p: {} },
  { at: '去跑摆在我们前面的赛程', set: 'race', dur: 7.5, p: {} },
  { at: '忍受了十字架', set: 'seated', dur: 8, p: {} },
  { at: '免得你们心里疲倦', set: 'weary', dur: 7.5, p: {} },
  { at: '还没有抵抗到流血的地步', set: 'struggle', dur: 7, p: {} },
  { at: '我儿，不要轻看主的管教', set: 'myson', dur: 7.5, p: {} },
  { at: '上帝待你们如同待儿子', set: 'assons', dur: 7.5, p: {} },
  { at: '不是更该顺服他而得生命吗', set: 'fathers', dur: 7.5, p: {} },
  { at: '结出平安的果子', set: 'fruit', dur: 8, p: {} },
  { at: '为你们的脚把路修直', set: 'straight', dur: 8, p: {} },
  { at: '和所有的人和睦', set: 'peace', dur: 7.5, p: {} },
  { at: '有苦根长出来搅扰你们', set: 'root', dur: 7.5, p: {} },
  { at: '他为了一顿饭', set: 'esau', dur: 8, p: {} },
  { at: '流着泪苦苦寻求', set: 'tears', dur: 7.5, p: {} },
  { at: '烧着的火、乌云、幽暗、暴风', set: 'sinai', dur: 8, p: {} },
  { at: '有号角的响声和说话的声音', set: 'trumpet', dur: 7.5, p: {} },
  { at: '浑身发抖', set: 'tremble', dur: 7, p: {} },
  { at: '就是天上的耶路撒冷', set: 'zionhill', dur: 8.5, p: {} },
  { at: '有名字登记在天上的众长子的会', set: 'enrolled', dur: 7.5, p: {} },
  { at: '这血说的话比亚伯', set: 'sprinkled', dur: 7.5, p: {} },
  { at: '不要拒绝那位说话的', set: 'refuse', dur: 7.5, p: {} },
  { at: '还要震动天', set: 'shake', dur: 8, p: {} },
  { at: '好让那些不被震动的存留下来', set: 'remain', dur: 8, p: {} },
  { at: '存着感恩的心', set: 'thanks', dur: 7.5, p: {} },
  { at: '吞灭一切的烈火', set: 'consuming', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const CROWD = scatter(28, -400, 800, 230, 270, 33, 22), FOE = '226,96,78', DUSK = '#2b2636';
// 围着的见证人：一大圈光，近看是一盏盏灯，远看是一道云
const CLOUD = Array.from({ length: 150 }, (_, n) => { const a = Math.PI * (1.02 + 0.96 * RND[n]), r = 1 + (RND[n + 200] - 0.5) * 0.22; return [200 + Math.cos(a) * 330 * r, 178 + Math.sin(a) * 168 * r, 2.2 + RND[n + 400] * 2.6]; });

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky, light } = K, H = hebKit(K), S = { ...covenantProps(K), scroll: skinRoll(K) }, { T, C, L1, P, jesus, folk, dusk, heaven } = H, { fade, glow, moses, near, prints, quad, sheep } = T;
  const step = (now, on, n = 0) => (on ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0), city = (x, y, k, now, lit) => zion(K, H, x, y, k, now, lit);
  const B = (id, make, beats, i) => borrow(K, make, i, beats[i].dur, BEATS.find((b) => b.set === id).dur);
  const cloud = (q, now, a = 1) => { CLOUD.forEach(([x, y, r], n) => { const k = cl(q * 1.6 - RND[n + 600] * 0.6) * a; if (k <= 0) return; if (n % 4 === 0) glow(x, y, 40, 0.32 * k, WARM); light(x, y + Math.sin(now * 0.7 + n) * 2, r, n % 3 ? GOLD : LAMP, k); }); };
  /** 扎着口的大布袋，鼓鼓的 */
  const bundle = (x, y, z = 1, r = 0) => at(x, y, r, () => { g.scale(z, z); T.shape([[-3, -15], [-20, -10, -22, 3], [-21, 14, -6, 13], [12, 15, 20, 9], [25, -4, 5, -15]]); g.closePath(); fill('#6a4e3c'); ink(SAND, 1, 1.4); T.shape([[-3, -15], [-9, -20, -8, -25], [0, -21, 8, -26], [10, -20, 5, -15]]); g.closePath(); fill('#7a5a44'); ink(SAND, 1, 1.3); seg(-5, -15, 7, -15, '226,194,112', 1, 3); for (const [a, b, c, d] of [[-2, -11, -10, 4], [3, -11, 6, 6], [6, -11, 15, 0]]) seg(a, b, c, d, SAND, 0.45, 1); });
  /** 一块不规则的石头 */
  const stone = (x, y, z = 1, r = 0) => at(x, y, r, () => { g.scale(z, z); path([[-13, 5], [-11, -5], [-3, -9], [8, -7], [14, 1], [9, 7], [-5, 8]]); g.closePath(); fill('#4a4a58'); ink(PALE, 0.85, 1.2); path([[-3, -9], [1, -1], [14, 1]]); ink(PALE, 0.4, 0.8); });
  return {
    cloud({ s, now }) {
      sky(1); K.dawn(0.14); T.far(190, 0.6); T.earth(194, DUSK, SAND, 0.55); cloud(ramp(s, 0.2, 4), now); const k = ramp(s, 3, 6.6);
      // 四个人把背上的包袱放到地上，缠着的绳子松开
      [[80, 236], [150, 250], [236, 238], [312, 252]].forEach(([x, y], n) => { const q = cl(k * 1.5 - n * 0.16); light(x, y - 10 - 5 * q, 6.6, LAMP, 0.65 + 0.35 * q); if (q > 0) glow(x, y - 15, 34, 0.7 * q, WARM); bundle(lerp(x + 17, x + 34, q), lerp(y - 20, y + 5, ease(q)), 1, 0.25 * q); for (const e of [0, 1]) { g.beginPath(); g.moveTo(x - 16, y + 8 + e * 3); g.bezierCurveTo(x - 22 - 8 * q, y - 14 + 22 * q, x + 2, y - 26 + 36 * q, x + 14, y - 4 + 16 * q); ink('196,150,100', 0.95, 1.8); } });
    },
    race({ s, now }) {
      sky(1); K.dawn(0.2); cloud(1, now, 0.9); T.earth(176, '#2a2f38', SAND, 0.5); quad([[L, 188], [R, 188], [R, 262], [L, 262]], '#43343a', '226,170,120', 0.8, 1.3); for (let n = 1; n < 5; n++) seg(L, 188 + n * 14.8, R, 188 + n * 14.8, '226,170,120', 0.35, 0.9); jesus(356, 170, 13, now); glow(356, 170, 130, 0.6, GOLD); quad([[344, 188], [352, 188], [352, 262], [344, 262]], '#8b93b4', PALE, 0.9, 1); const k = ramp(s, 0.4, 6.6); [0.86, 0.94, 0.8, 0.9, 0.72].forEach((v, n) => { const x = lerp(-10, 326, v * k), y = 195 + n * 14.8; for (let m = 1; m < 9; m++) { ell(x - m * 7, y + 2, 2.8 - m * 0.22, 1.5); fill(`rgba(${LAMP},${0.6 - m * 0.06})`); } light(x, y - step(now * 1.5, k < 1, n), 5.6, LAMP, 1); });
    },
    seated({ s, now }) {
      if (s < 4) { const off = ramp(s, 1.4, 3); sky(1); K.dawn(0.1); glow(330, 40, 220, 0.75, GOLD); T.far(196, 0.6); T.shape([[L, 330], [L, 226], [40, 220, 130, 182], [200, 156, 270, 182], [360, 220, R, 226], [R, 330]]); g.closePath(); fill('#241d30'); ink(SAND, 0.85, 1.4); P.cross(236, 178, 84, { lit: 0.4, now }); jesus(168, 148, 11, now, 1 - off); if (off > 0) ring(168, 148, 11, WARM, 0.9 * off, 1.8); folk([[60, 250, 1], [90, 262, 2], [310, 256, 3]], now, 0.5, 5); return; }
      const k = ramp(s, 4, 6.8), [x, y] = heaven(now, 1); jesus(lerp(120, x, k), lerp(270, y, k), 11, now); cloud(k, now, 0.6);
    },
    weary({ s, now }) {
      const k = ramp(s, 2.6, 6.6); sky(1); T.far(150, 0.6); T.earth(156, DUSK, SAND, 0.55); jesus(258, 158, 11, now); glow(258, 158, 60 + 150 * k, 0.7, GOLD); // 四面冲着他来的红的，到跟前就散了；坐在路边快要灭的几盏，望着他又亮起来
      for (const [x, y] of [[372, 150], [386, 176], [366, 204], [392, 208], [420, 160], [440, 196]]) light(x, y, 5.4, FOE, 1); for (let n = 0; n < 5; n++) { const t = (now * 0.3 + n / 5) % 1; g.beginPath(); g.arc(376, 176, 14 + t * 92, Math.PI * 0.82, Math.PI * 1.18); ink(FOE, 0.95 * (1 - t), 2.2); } [[40, 232], [76, 246], [112, 234], [148, 250], [16, 252]].forEach(([x, y], n) => { const q = cl(k * 1.5 - n * 0.1); light(x, y - 5 * q, 6.4, LAMP, 0.3 + 0.7 * q); if (q > 0) glow(x, y - 5, 36, 0.75 * q, WARM); });
    },
    struggle({ s, now }) {
      // 一片黑的压过来，人顶着往前走，一步一步；身上还没有伤
      const k = ramp(s, 0.6, 6.4); dusk(150, 0.14); const x = lerp(96, 168, k); for (let n = 0; n < 46; n++) { const X = lerp(212, 520, RND[n]) + (x - 168) * 0.9 + Math.sin(now * 0.8 + n) * 8, Y = 60 + RND[n + 50] * 200; glow(X, Y, 46 + RND[n + 100] * 26, 0.62, n % 5 ? '10,8,20' : '74,24,36'); } K.wind(0.7); for (let n = 0; n < 12; n++) { const t = (now * 0.5 + RND[n + 140]) % 1, X = lerp(330, x + 20, t), Y = 170 + RND[n + 170] * 70; seg(X, Y, X + 18, Y - 2, '206,120,130', 0.7 * Math.sin(Math.PI * t), 1.6); } g.beginPath(); g.arc(x, 214, 34, -1.1, 1.1); ink(WARM, 0.5 + 0.4 * Math.sin(now * 3), 2.4); glow(x, 214, 90, 0.8, GOLD); light(x, 214 - step(now, k < 1), 9, LAMP, 1); prints((t) => [lerp(30, x, t), 232], 1, LAMP, 1.4, 0.12);
    },
    myson({ s, now }) {
      // 父亲在前面，儿子跟着学走窄路：偏了就挡一下，再走
      const k = cl(s / 6.8); sky(1); K.dawn(0.3); T.far(142, 0.7); T.earth(148, '#2f2f38', '176,196,150', 0.55); const F = (t) => [lerp(20, 372, t), lerp(246, 186, t) + Math.sin(t * 7) * 9], u = 0.1 + 0.62 * k, wob = Math.sin(k * 14) * 16 * (1 - k), [x, y] = F(u), [fx, fy] = F(u + 0.16); L1.road(F, 20, 13, 1); prints((t) => { const [a, b] = F(0.02 + t * (u - 0.02)); return [a, b + Math.sin(t * k * 14) * 12 * (1 - t * k)]; }, 1, LAMP, 1.1, 0.06); jesus(fx, fy - 14, 11, now); light(x, y + wob - 8 - step(now, k < 1), 6.6, LAMP, 1); if (Math.abs(wob) > 7) { g.beginPath(); g.arc(x, y - 8, 28, wob > 0 ? 0.5 : -2.6, wob > 0 ? 2.6 : -0.5); ink(WARM, 1, 3); } else glow(x, y - 8, 34, 0.7, WARM);
    },
    assons({ s, now }) {
      // 一张桌子、一家的孩子都在父亲身边；每人手边都有一件要学的活
      const k = ramp(s, 0.6, 5.6); L1.room(now, { FY: 206 }); glow(200, 150, 210, 0.6 + 0.3 * k, '244,176,96'); jesus(200, 158, 12, now); P.lamp(330, 100, 1, now, 1); seg(310, 104, 350, 104, SAND, 1, 3); [[60, 232], [132, 246], [268, 246], [340, 232]].forEach(([x, y], n) => { const q = cl(k * 1.8 - n * 0.22), X = lerp(n < 2 ? -40 : 440, x, q); light(X, y - step(now, q < 1 && q > 0, n), 7, LAMP, 1); if (q >= 1) glow(X, y, 38, 0.7, WARM); }); [[82, 256], [156, 264], [244, 264], [316, 256]].forEach(([x, y], n) => { if (n === 0) { seg(x - 16, y, x + 18, y - 4, '60,38,28', 1, 6); seg(x - 16, y, x + 18, y - 4, '196,150,100', 1, 4); } else if (n === 1) P.basket(x, y + 4, 28); else if (n === 2) L1.rolled(x, y, 0.9); else K.jar(x, y + 6, 26, 1); });
    },
    fathers({ s, now }) {
      // 左：屋里的父亲，日子短，太阳几下就过去；右：没有边的大光，儿子往里走就跟着变成金的
      const k = ramp(s, 2.4, 6.8); sky(1); K.dawn(0.2); glow(330, 110, 200, 0.95, GOLD); glow(330, 110, 90, 0.9, CORE); T.far(166, 0.6); T.earth(170, DUSK, SAND, 0.55); L1.house(70, 222, 1.05, now, { lit: 0.9 }); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.3 + n * 0.4, 0.8 + n * 0.4), a = Math.PI * (1.12 + n * 0.19); if (q > 0) light(70 + Math.cos(a) * 74, 152 + Math.sin(a) * 66, 4.6, WARM, q); } light(56, 238, 7.4, '246,176,110', 1); prints((t) => [lerp(92, 300, t), lerp(252, 196, t)], k, WARM, 1.3, 0.08); const x = lerp(84, 304, k), y = lerp(246, 178, k); light(x, y - step(now, k < 1 && k > 0), 6.4, LAMP, 1 - k); light(x, y - step(now, k < 1 && k > 0), 6.6 + 1.4 * k, WARM, k);
    },
    fruit({ s, now }) {
      // 同一棵树：先是冬天修剪过的枝，风吹着；后来长叶、结满果子，人在树下坐着
      const w = 1 - ramp(s, 2, 4), q = ramp(s, 2.8, 7); sky(1 - 0.5 * q); K.dawn(0.1 + 0.6 * q); glow(200, 130, 250, 0.75 * q, GOLD); T.far(178, 0.8); T.earth(184, lerp(0, 1, q) > 0.5 ? '#33402f' : '#2f3230', '176,196,150', 0.6); if (w > 0) { K.wind(0.8 * w); P.gust(w, now, 60, 200); } P.tree(200, 232, 176, 1, q, now); for (const [x, y, a] of [[130, 246, 0.2], [262, 250, -0.3], [294, 242, 0.5], [104, 256, -0.1]]) at(x, y, a, () => { seg(-13, 0, 13, 0, '120,84,60', 1 - 0.6 * q, 2.6); seg(2, 0, 10, -7, '120,84,60', 1 - 0.6 * q, 1.8); }); folk([[150, 252, 1], [178, 262, 2], [226, 262, 3], [250, 252, 4]], now, 0.5 + 0.5 * q, 6); if (q > 0) for (const [x, y] of [[150, 252], [178, 262], [226, 262], [250, 252]]) glow(x, y, 30, 0.7 * q, WARM);
    },
    straight({ s, now }) {
      const k = ramp(s, 0.6, 4.6), u = ramp(s, 3.4, 7.2); sky(1); K.dawn(0.28); glow(366, 150, 170, 0.75, GOLD); T.far(156, 0.7); T.earth(162, DUSK, SAND, 0.55); const F = (t) => [lerp(-40, 400, t), lerp(250, 172, t) + (1 - k) * (Math.sin(t * 17) * 20 + Math.sin(t * 29) * 8)]; L1.road(F, 20, 10, 1); // 石头搬到路边，坑填平
      [[70, 0.25], [140, 0.41], [206, 0.56], [270, 0.71], [322, 0.83]].forEach(([, t], n) => { const [x, y] = F(t), z = lerp(1.1, 0.6, t), e = n % 2 ? 1 : -1; stone(x, y + lerp(-2, e * 32 * z, k), 1.05 * z, k * e); }); const t = 0.08 + 0.7 * u, [x, y] = F(t), limp = (1 - u) * 6 * Math.abs(Math.sin(now * 3)); const Y = y - 12 - 3 * u + limp; light(x, Y, 7, LAMP, 0.55 + 0.45 * u); glow(x, Y, 40, 0.8 * u, WARM); [-1, 1].forEach((e) => light(x - 14, Y + e * 12, 5.4, LAMP, 1));
    },
    peace({ s, now }) {
      const k = ramp(s, 0.8, 5.4); dusk(158, 0.22); glow(200, 150, 80 + 220 * k, 0.8 * k, GOLD); L1.house(28, 206, 0.8, now, { lit: 1 }); L1.house(372, 206, 0.8, now, { lit: 1 }); // 中间一道石墙，两边一起一块块拆掉，坐到一张席子上
      for (let r = 0; r < 4; r++) for (let n = 0; n < 6; n++) { const q = cl(k * 2.2 - (3 - r) * 0.3 - n * 0.05), e = n % 2 ? 1 : -1, x = 200 + (r % 2 ? 5 : -5), y = 190 + n * 15 - r * 13; at(lerp(x, 200 + e * (140 + RND[r * 6 + n] * 60), q), lerp(y, 262 + RND[r * 6 + n + 50] * 18, q) - Math.sin(q * Math.PI) * 24, q * RND[r * 6 + n + 90] * 3, () => { g.scale(1 - 0.35 * q, 1 - 0.35 * q); quad([[-13, -7], [12, -8], [13, 7], [-12, 7]], '#454a68', PALE, 0.9, 1.2); }); } fade(ramp(s, 3.6, 5.6), () => { L1.mat(200, 246, 120); P.loaf(192, 238, 1); P.loaf(210, 240, 1); }); [[84, 236], [66, 254], [100, 256], [316, 236], [334, 254], [300, 256]].forEach(([x, y], n) => { const X = lerp(x, 200 + (x - 200) * 0.6, ramp(s, 3, 6)); light(X, y - step(now, s > 3 && s < 6, n), 6.4, n < 3 ? LAMP : '246,190,130', 1); });
    },
    root({ s, now }) {
      // 地底下一条苦根往外伸，伸到哪里，哪里的麦子就枯；有人蹲下看见了，把它拔起来
      const k = ramp(s, 0.4, 4), p = ramp(s, 4.8, 6.8); sky(1); K.dawn(0.3); T.far(130, 0.8); quad([[L, 176], [R, 176], [R, 420], [L, 420]], '#33272a', SAND, 0.9, 1.4); for (let n = 0; n < 60; n++) { ell(L + RND[n] * (R - L), 190 + RND[n + 60] * 100, 3 + RND[n + 120] * 4, 2); fill('rgba(206,168,124,0.16)'); } for (let n = 0; n < 40; n++) { const x = -390 + n * 30, d = Math.abs(x - 200), sick = cl((k * 210 - d) / 40) * (1 - p * 0.7); if (d < 12) continue; fade(1 - 0.75 * sick, () => P.wheat(x, 178, 44 - 14 * sick, now, 1)); } const up = -46 * p; at(0, up, 0, () => { for (const [e, b, l] of [[-1, 24, 170], [1, 18, 180], [-1, 60, 120], [1, 66, 128], [1, 92, 40]]) { const q = k * (1 - 0.5 * p); g.beginPath(); g.moveTo(200, 180); for (let m = 1; m <= 14; m++) { const t = (m / 14) * q; g.lineTo(200 + e * l * t, 180 + b * Math.sqrt(t) + Math.sin(t * 13 + b) * 5); } ink('24,16,12', 1, 6); ink('168,140,96', 1, 3); } seg(200, 184, 200, 128, '52,38,26', 1, 6); seg(200, 184, 200, 128, '168,140,96', 1, 3.6); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, y = 172 - n * 9; g.beginPath(); g.moveTo(200, y); g.quadraticCurveTo(200 + e * 16, y - 12, 200 + e * 25, y - 3); g.quadraticCurveTo(200 + e * 13, y + 2, 200, y); fill('#545a34'); ink('176,170,110', 1, 1); } }); light(lerp(330, 232, ramp(s, 2.8, 4.8)), 164 - 20 * p - step(now, s > 2.8 && s < 4.8), 7, LAMP, 1);
    },
    esau: B('esau', gen25, b25, 17),
    tears: B('tears', gen27, b27, 24),
    sinai: B('sinai', exo19, e19, 13),
    trumpet: B('trumpet', exo19, e19, 14),
    tremble({ s, now }) {
      const k = ramp(s, 0.4, 3); sky(0.4); C.sinai(200, 176, 330, 196, now, { cloud: 1, fire: 0.6 + 0.4 * k, smoke: 1, bolts: k, shake: 0.4 * k }); T.earth(180, '#241a24', '226,140,90', 0.7); glow(200, 180, 240, 0.4 + 0.3 * k, '226,110,60'); const j = Math.sin(now * 17) * 2.6 * k; for (let n = 0; n < 3; n++) { const t = (now * 0.6 + n / 3) % 1; ell(200, 256, 16 + t * 46, 4 + t * 11); ink(GOLD, 0.7 * k * (1 - t), 1.4); } moses(200 + j, 240, lerp(2.4, 1.9, k)); folk([[40, 268, 1], [64, 274, 2], [340, 270, 3], [364, 262, 4], [-60, 266, 5], [470, 268, 6]], now, 0.5, 5);
    },
    zionhill({ s, now }) {
      const k = ramp(s, 0.4, 5); sky(1); glow(200, 70, 380, 0.55 + 0.35 * k, GOLD); T.shape([[L, 330], [L, 254], [-60, 244, 40, 196], [90, 168, 130, 166], [270, 166], [310, 168, 360, 196], [460, 244, R, 254], [R, 330]]); g.closePath(); fill('#2f3438'); ink(WARM, 0.9, 1.5); for (const v of [0, 1, 2]) { g.beginPath(); g.moveTo(60 - v * 50, 200 + v * 20); g.quadraticCurveTo(200, 188 + v * 22, 340 + v * 50, 200 + v * 20); ink(WARM, 0.25, 1); } city(200, 172, 0.72, now, 0.4 + 0.6 * k); // 城的上空千千万万的天使，一圈圈转着
      for (let n = 0; n < 130; n++) { const a = RND[n] * TAU + now * 0.12 * (n % 2 ? 1 : -1), r = 0.62 + RND[n + 130] * 0.62, q = cl(k * 1.6 - RND[n + 260] * 0.6), x = 200 + Math.cos(a) * 270 * r, y = 62 + Math.sin(a) * 74 * r; if (q <= 0) continue; light(x, y, 2 + RND[n + 390] * 1.8, '255,248,224', q); if (n % 7 === 0) glow(x, y, 26, 0.5 * q, CORE); } const F = (t) => [lerp(-20, 196, t), lerp(284, 172, t) + Math.sin(t * 6) * 8]; for (let n = 0; n < 12; n++) { const t = 0.86 * k - n * 0.05; if (t > 0) { const [x, y] = F(t); light(x + (RND[n] - 0.5) * 26, y - 6 + (RND[n + 20] - 0.5) * 22 - step(now, k < 1, n), 4.8, LAMP, 1); } }
    },
    enrolled({ s, now }) {
      const q = ramp(s, 0.6, 5.6); sky(1); glow(200, 40, 330, 0.8, GOLD); glow(200, 40, 130, 0.9, CORE); T.earth(214, DUSK, WARM, 0.6); // 一卷展开的名册，写到一行，下面就有一盏亮成金的
      S.scroll(200, 126, 1.8, q); for (let n = 0; n < 22; n++) { const x = -210 + n * 39, y = 240 + (n % 3) * 13, on = cl(q * 1.5 - ((n * 7) % 22) / 44); light(x, y, 5.8, LAMP, 1 - on); light(x, y - 3 * on, 6.2, WARM, on); }
    },
    sprinkled({ s, now }) {
      // 左边地上那滴血喊冤，红的往上升；右边洒下来的，落到谁身上谁就亮
      const k = ramp(s, 2.4, 6.6); dusk(166, 0.2); glow(250, 90, 260, 0.5 + 0.45 * k, GOLD); jesus(250, 92, 13, now); ell(54, 246, 20, 4.6); fill('#5e1a24'); ink(BLOOD, 0.9, 1.2); ring(88, 236, 6.5, LAMP, 0.9, 1.6); for (let n = 0; n < 8; n++) { const t = (now * 0.2 + n / 8) % 1; ell(54 + Math.sin(n * 2 + t * 4) * 12, 238 - t * 110, 2.2, 3); fill(`rgba(226,84,76,${0.95 * (1 - t) * (1 - 0.75 * k)})`); } const Q = [[158, 236], [192, 250], [226, 238], [262, 252], [296, 238], [330, 250], [362, 236]]; for (let n = 0; n < 34; n++) { const t = (now * 0.3 + RND[n]) % 1, [x, y] = Q[n % 7]; if (s > 1.4) { ell(lerp(250, x, t), lerp(106, y, t * t * 0.6 + t * 0.4), 2.1, 2.7); fill(`rgba(${t > 0.6 ? '255,206,130' : '226,84,76'},${Math.sin(Math.PI * t)})`); } } Q.forEach(([x, y], n) => { const q = cl(k * 1.5 - n * 0.07); light(x, y, 6.4, LAMP, 1 - q); light(x, y, 6.8, WARM, q); });
    },
    refuse({ s, now }) {
      // 天上的声音一圈圈下来；多数人朝着光，有一个转过身往暗处走
      const k = ramp(s, 1.6, 6.6); sky(1); glow(150, -10, 320, 0.95, GOLD); glow(150, -10, 130, 0.9, CORE); for (let n = 0; n < 5; n++) { const t = (now * 0.2 + n / 5) % 1; g.beginPath(); g.arc(150, 0, 40 + t * 210, 0.35, Math.PI - 0.35); ink(WARM, 0.8 * Math.sin(Math.PI * t), 1.8); } T.far(186, 0.6); T.earth(190, DUSK, SAND, 0.55); glow(460, 230, 220, 0.95, '4,4,12'); folk([[60, 232, 1], [90, 246, 2], [122, 230, 3], [154, 248, 4], [186, 232, 5], [36, 250, 6]], now, 1, 6.2); const x = lerp(214, 366, k); prints((t) => [lerp(214, 366, t), 256], k, LAMP, 1.4, 0.09); light(x, 244 - step(now, k < 1), 6.6, LAMP, lerp(1, 0.32, k));
    },
    shake({ s, now }) {
      const k = ramp(s, 0.4, 3), h = ramp(s, 3.6, 6.4); const j = Math.sin(now * 19) * 3.4 * k, j2 = Math.sin(now * 16 + 1) * 5 * h; g.save(); g.translate(j2, 0); sky(1); if (h > 0) for (let n = 0; n < 26; n++) { const t = (now * 0.35 + RND[n]) % 1, x = -160 + RND[n + 30] * 720, y = lerp(-40, 150, t); seg(x, y, x + 9, y - 22, '255,246,214', h * Math.sin(Math.PI * t), 1.8); } K.moon(306 + j2, 52, 1, 0); g.restore(); g.save(); g.translate(0, j); K.hills(172, L, R, 1); T.earth(176, '#2c2430', SAND, 0.7); L1.house(74, 224, 0.95, now, { lit: 0.8 }); L1.house(330, 228, 1, now, { lit: 0.8 }); K.palm(196, 224, 56, 0.9); g.restore();
      for (const [x, e] of [[150, 1], [250, -1], [20, 1], [-120, -1], [470, 1], [390, -1]]) { g.beginPath(); g.moveTo(x, 178); for (let m = 1; m <= 7; m++) g.lineTo(x + (m % 2 ? 9 : -9) + e * m * 6 * k, 178 + m * 16 * k); ink('8,6,14', k, 6); ink('226,120,80', 0.85 * k, 1.4); }
    },
    remain({ s, now }) {
      // 山、房子、树、星一样样散成尘；后面一直立着的那座城一动不动
      const k = ramp(s, 0.6, 5.4); sky(1 - 0.7 * k); glow(200, 110, 330, 0.9 * k, GOLD); fade(0.1 + 0.9 * k, () => city(200, 218, 0.94, now, 1)); fade(1 - k, () => { K.hills(150, L, R, 1); g.fillStyle = '#2c2430'; g.fillRect(L, 176, R - L, 60); L1.house(60, 222, 0.95, now, { lit: 0.8 }); L1.house(342, 224, 0.95, now, { lit: 0.8 }); K.palm(270, 222, 60, 1); K.moon(306, 40, 1, 0); }); if (k > 0 && k < 1) for (let n = 0; n < 90; n++) { const t = cl(k * 1.6 - RND[n] * 0.6), x = -100 + RND[n + 90] * 600 + t * 90, y = 90 + RND[n + 180] * 140 - t * 60; ell(x, y, 3, 2.2); fill(`rgba(214,186,160,${Math.sin(Math.PI * t) * 0.9})`); } T.earth(220, '#2b2530', WARM, 0.5 + 0.4 * k); folk([[60, 250, 1], [104, 262, 2], [150, 252, 3], [250, 252, 4], [296, 262, 5], [340, 250, 6]], now, 1, 6);
    },
    thanks({ s, now }) {
      const k = ramp(s, 0.6, 5.6); sky(1); glow(200, 50, 330, 0.8, GOLD); city(200, 158, 0.6, now, 1); T.earth(162, DUSK, WARM, 0.55); const Q = [[-150, 236], [-80, 250], [-10, 238], [50, 252], [106, 236], [160, 252], [240, 252], [294, 236], [350, 252], [410, 238], [480, 250], [550, 236]]; Q.forEach(([x, y], n) => { const q = cl(k * 1.7 - Math.abs(x - 200) / 600), b = y - 10 + 8 * q; ell(x, y + 6, 12 + 8 * q, 3); fill('rgba(8,6,16,0.5)'); light(x, b, 6.4, LAMP, 1 - 0.7 * q); light(x, b, 6.4, WARM, q); for (let m = 0; m < 3; m++) { const t = (now * 0.17 + m / 3 + RND[n]) % 1; if (q > 0.4) { ell(lerp(x, 200, t * 0.6) + Math.sin(t * 6 + n) * 6, lerp(b - 8, 96, t), 1.8, 1.8); fill(`rgba(255,240,196,${Math.sin(Math.PI * t) * q})`); } } });
    },
    consuming({ s, now }) {
      const k = ramp(s, 0.3, 5); sky(1 - 0.6 * k); glow(200, 90, 460, 0.95 * k, '240,140,60'); glow(200, 90, 240, 0.95 * k, '255,206,120'); glow(200, 90, 110, k, '255,250,230'); for (let n = 0; n < 46; n++) { const t = (now * 0.22 + RND[n]) % 1, x = 200 + (RND[n + 50] - 0.5) * 520 * (1 - t * 0.5); glow(x, lerp(214, 0, t), 40 * (1 - t * 0.6), 0.5 * k * Math.sin(Math.PI * t), n % 2 ? '255,170,80' : '255,214,130'); } for (let n = 0; n < 24; n++) T.fire(L + 20 + n * 53 + RND[n] * 20, 206, (0.7 + RND[n + 40]) * Math.max(0.05, k), now + n); T.earth(204, '#2a1a1e', '255,190,110', 0.9); folk([[60, 250, 1], [110, 262, 2], [160, 250, 3], [240, 250, 4], [290, 262, 5], [340, 250, 6]], now, 1, 6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
