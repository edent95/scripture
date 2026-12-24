// 《申命记》第 17 章故事版的画面：献的牲畜不可有残疾，查清楚才定罪，难断的案子上到那地方，将来的王要守的规矩。
// 光色照第 1、12、16 章：百姓 蓝白，长老、审判官 大一点、带一圈，祭司 米白，外族 暗红，王 KING 紫光外面一道细金箍，妻子 淡粉。死 = 光灭了只剩一圈。
//
// ── 第 18–22 章也用 ──  从本文件引入 { KING, kingProps }；const Q = kingProps(K);
//   Q.king(x, y, r, now, a) 王；Q.seat(x, y, k) 王座；Q.gate(x, y, now, lit) 城门口的近景：城墙、敞开的门洞、地在 y
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, LEAF, MUD, PRIEST, SAND, STRAW, WOOD, lawland } from './deuteronomy-12.js';
import { ROSE, courtProps } from './deuteronomy-16.js';

const RND = (() => { const r = seeded(1709); return Array.from({ length: 900 }, () => r()); })();
export const KING = '186,140,240';

export function kingProps(K) {
  const { ell, fill, g, ink, light, seg } = K, W = lawland(K), { J, M, glow, quad, shape } = W;
  const king = (x, y, r = 8, now = 0, a = 1) => { glow(x, y, r * 5, 0.5 * a, KING); light(x, y, r, KING, a); ell(x, y, r * 1.3, r * 1.3); ink('255,214,130', a, 1.6); };
  const gate = (x, y, now, lit = 0.8) => { J.day(0.3); J.ridge(y - 100, 50, { seed: 11 }); const H = 116, bk = (x0, x1) => { g.fillStyle = '#3c3650'; g.fillRect(x0, y - H, x1 - x0, H); for (let r = 0; r < 8; r++) for (let n = 0; n < 40; n++) { const w = (m) => (RND[m + r * 41 + 300] - 0.5) * 12, u = -420 + n * 32 + (r % 2) * 16 + w(n), v = y - H + 6 + r * 14, e = -420 + (n + 1) * 32 + (r % 2) * 16 + w(n + 1) - 3; if (u > x0 + 2 && e < x1 - 2) quad([[u + 1, v + 11], [u, v + 1], [e - 2, v], [e, v + 10]], n % 3 ? '#4a4462' : '#443e5a', PALE, 0.22, 0.8); } quad([[x0, y - H + 3], [x0, y - H - 7], [x1, y - H - 7], [x1, y - H + 3]], '#544c6c', PALE, 0.7, 1.1); seg(x0, y - H, x1, y - H, PALE, 0.9, 1.3); }; g.fillStyle = `rgba(255,206,130,${0.3 * lit})`; g.fillRect(x - 36, y - 88, 72, 88); glow(x, y - 30, 70, 0.4 * lit, GOLD); bk(L - 300, x - 36); bk(x + 36, R + 300); quad([[x - 38, y - 86], [x - 38, y - H - 8], [x + 38, y - H - 8], [x + 38, y - 86]], '#544c6c', PALE, 0.9, 1.3); quad([[x - 42, y - 82], [x - 42, y - 92], [x + 42, y - 92], [x + 42, y - 82]], '#6a4a2e', WOOD, 1, 1.4); for (const e of [-1, 1]) { shape([[x + e * 36, y], [x + e * 36, y - 82], [x + e * 54, y - 78], [x + e * 54, y + 5]]); g.closePath(); fill('#5c4028'); ink(WOOD, 1, 1.4); for (const v of [-64, -18]) seg(x + e * 36, y + v, x + e * 54, y + v + 3, WOOD, 1, 3); } M.earth(y, '#3a3640', SAND, 0.6); };
  /** 王座：两级台阶，雕过的木椅，高背，垫子 */
  const seat = (x, y, k = 1) => { const p = (u, v) => [x + u * k, y + v * k]; quad([p(-46, 0), p(-42, -9), p(42, -9), p(46, 0)], '#4a4462', PALE, 0.8, 1.1); quad([p(-34, -9), p(-31, -17), p(31, -17), p(34, -9)], '#544c6c', PALE, 0.8, 1.1); quad([p(-19, -17), p(-22, -84), p(22, -84), p(19, -17)], '#5c3e28', '240,196,120', 1, 1.4); for (let n = 0; n < 5; n++) seg(...p(-20, -78 + n * 7), ...p(20, -78 + n * 7), n % 2 ? '236,226,204' : '240,196,120', 0.75, 2 * k); quad([p(-26, -82), p(-24, -89), p(24, -89), p(26, -82)], '#8a5c34', '240,196,120', 1, 1.2); quad([p(-25, -34), p(-23, -44), p(23, -44), p(25, -34)], '#8a4458', '255,214,170', 1, 1.1); for (const e of [-1, 1]) { quad([p(e * 25, -17), p(e * 27, -56), p(e * 21, -56), p(e * 19, -17)], '#6a482e', '240,196,120', 1, 1.1); seg(...p(e * 29, -57), ...p(e * 19, -57), '240,196,120', 1, 3 * k); } };
  return { gate, king, seat };
}

export const BEATS = [
  { at: '献给上帝的牛羊，不可有残疾', set: 'whole', dur: 7, p: {} },
  { at: '要是有人，不论男女', set: 'sky', dur: 7.5, p: {} },
  { at: '有人来告诉你，你听见了', set: 'ask', dur: 8, p: {} },
  { at: '要有两个或三个见证人', set: 'two', dur: 8, p: {} },
  { at: '事情确实，就把那人带到城门口', set: 'gate', dur: 8, p: {} },
  { at: '城里有难断的案子', set: 'knot', dur: 7.5, p: {} },
  { at: '他们怎么判，就怎么做', set: 'road', dur: 7, p: {} },
  { at: '有人任意妄为', set: 'proud', dur: 7.5, p: {} },
  { at: '等你们住进那地', set: 'crown', dur: 8, p: {} },
  { at: '王不可为自己多添马匹', set: 'horses', dur: 7.5, p: {} },
  { at: '也不可多娶妻子', set: 'heap', dur: 8, p: {} },
  { at: '他登位以后', set: 'copy', dur: 8, p: {} },
  { at: '这书卷要在他身边', set: 'read', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, seg, sky } = K, W = lawland(K), C = courtProps(K), Q = kingProps(K), { M, J, O, S, bend, fade, field, glow, hands, holy, kin, one, quad, shape } = W;
  /** 一团打了结的线，q 解开几成 */
  const knot = (x, y, r, q, now, a = 1) => { for (let n = 0; n < 3; n++) { const c = ['236,170,120', '170,196,255', '226,206,140'][n]; g.beginPath(); for (let i = 0; i <= 90; i++) { const u = i / 90, X = (u - 0.5) * r * 2.4 + Math.sin(u * 31 + n * 2) * r * 0.55 + Math.sin(u * 12 + n) * r * 0.3, Y = Math.sin(u * 23 + n * 2.6) * r * 0.5 + Math.cos(u * 41 + n) * r * 0.32; g.lineTo(x + lerp(X, (u - 0.5) * r * 5, q), y + lerp(Y, (n - 1) * r * 0.55 + Math.sin(u * Math.PI) * 5, q)); } ink(c, a, 1.7); } };
  return {
    whole({ s, now }) {
      // 坛前两只羊：一只腿上绑着木条，慢慢转回圈里；一只完好的走到坛边，亮起来
      const k = ramp(s, 0.6, 5), h = Math.abs(Math.sin(now * 3)) * 3 * (k < 1 ? 1 : 0); field(now, { gy: 150, k: 0.4 }); J.stoneAltar(318, 214, 1, now, { fire: 1, smoke: 0.4 }); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) S.stone(-20 + n * 12 + (r % 2) * 5, 214 - r * 9, 7, n + r); const x = lerp(236, 104, k); S.beast('sheep', x, 240 - h, 1.05, k < 1 ? now * 3 : 0, -1); seg(x - 9, 231 - h, x - 9, 241 - h, '240,232,214', 1, 5); seg(x - 6, 226 - h, x - 6, 242, WOOD, 1, 2.2); one(x - 34, 226, LAMP, 6, 1, now); const X = lerp(130, 256, k); glow(X, 196, 70, 0.7 * k, GOLD); S.beast('sheep', X, 206, 1.05, k < 1 ? now * 5 : 0); one(352, 222, PRIEST, 7, 1, now);
    },
    sky({ s, now }) {
      // 夜里的屋顶上，有光站着，一串串的话往月亮和星星升上去；那光慢慢发红
      const k = ramp(s, 1, 6); sky(1); C.moon(262, 46, 20, now); for (let n = 0; n < 26; n++) { const x = L + RND[n] * (R - L), y = 14 + RND[n + 40] * 90; light(x, y, 1.6 + RND[n + 80] * 2, PALE, 0.4 + 0.6 * k * RND[n + 120] + 0.2); } J.ridge(150, 44, { seed: 5 }); M.earth(152, '#262c3a', PALE, 0.4); for (const [x, y, z] of [[-90, 204, 0.9], [26, 200, 0.7], [352, 198, 0.75], [480, 206, 0.9]]) O.home(x, y, z, { lit: 0.4 }); O.home(184, 238, 1.5, { lit: 0.5 }); const c = k > 0.5 ? FOE : LAMP; hands([[148, 150, 6.4, c], [164, 153, 5, c], [182, 149, 6.8, c], [224, 152, 5.6, c]], now); for (let n = 0; n < 22; n++) { const t = (now * 0.13 + n / 22) % 1, e = n % 2; ell(lerp(e ? 160 : 190, e ? 252 : 268, t) + Math.sin(t * 9 + n) * 6, lerp(146, 66, t), 2, 2); fill(`rgba(${c},${k * Math.sin(Math.PI * t)})`); }
    },
    ask({ s, now }) {
      // 白天，拿着灯的长老走到一家又一家门口问；每问一家，就有一串话回到城门口的石凳上
      const k = ramp(s, 0.4, 7) * 4; J.day(0.4); J.ridge(140, 44, { seed: 7 }); M.earth(142, '#2f3a3c', SAND, 0.4); const H = [[56, 182], [150, 174], [252, 176], [346, 184]]; H.forEach(([x, y], n) => { const a = ramp(k, n + 0.5, n + 0.8); O.home(x, y, 0.72, { lit: 0.25 + 0.75 * a }); if (a > 0) one(x + 4, y + 8, LAMP, 5.2, a, now); if (a > 0) M.words(x + 4, y + 10, 200 + (n - 1.5) * 16, 226, now, LAMP, a, 10, 8); }); W.level(200, 252, 130, 1.1); for (const e of [-1, 0, 1]) M.elder(200 + e * 36, 226, 1, 6.6); const n = Math.min(3, Math.floor(k)), f = ramp(k - n, 0, 0.45), a = n ? H[n - 1] : [-20, 210], b = H[n], x = lerp(a[0], b[0], f) + 24, y = lerp(a[1], b[1], f) + 24; M.elder(x, y, 1, 7); O.lamp(x + 16, y + 2, 0.5, now);
    },
    two({ s, now }) {
      // 城门口：一个见证人站出来，对面的石头没有动，旁边空着的位置还暗着；第二个、第三个来了，三道话合在一起
      const b = ramp(s, 2.6, 4), c = ramp(s, 4, 5.4), j = ramp(s, 5.2, 6.8); Q.gate(200, 190, now); W.level(200, 226, 120, 1.1); for (const e of [-1, 0, 1]) M.elder(200 + e * 32, 202, 1, 6.6); [[70, 1], [96, b], [122, c]].forEach(([x, a], n) => { const X = n ? lerp(-60, x, a) : x; if (a > 0) one(X, 246, LAMP, 7, 1, now); if (n ? a >= 1 : s > 0.4) M.words(x + 6, 242, 176 + n * 6, 208, now, n && j > 0 ? '255,226,158' : LAMP, n ? j : lerp(0.45, 1, j), 10, 7); }); one(334, 246, FOE, 7, 1, now); hands([[372, 236, 5], [394, 250, 5.4]], now);
    },
    gate({ s, now }) {
      // 城门口外面：两三个见证人先放下石头，百姓跟着，石头堆起来；那点红光灭了，只剩一个圈
      const a = ramp(s, 0.6, 2.4), b = ramp(s, 2.4, 6), z = ramp(s, 4.4, 6); Q.gate(96, 184, now, 0.6); M.earth(196, '#36323c', SAND, 0.4); W.cairn(266, 240, 1.05, Math.floor(3 * a + 17 * b), 1); if (z < 1) one(346, 236, FOE, 7.6, 1 - z, now); if (z > 0) M.gone(346, 236, 9, z); hands([[206, 244, 6.6], [222, 256, 6.6], [196, 228, 6.2]], now); for (let n = 0; n < 16; n++) { const x0 = 20 + (n % 8) * 15, y0 = 226 + Math.floor(n / 8) * 20 + (n % 2) * 5; light(lerp(x0 - 60, x0 + 26, b), y0, 4, LAMP, 0.9); }
    },
    knot({ s, now }) {
      // 石凳上摊着一团解不开的线；有人把它带上山，到帐幕前，线一根根理直了
      const k = ramp(s, 0.8, 5), q = ramp(s, 5, 7); field(now, { gy: 150, k: 0.4 }); holy(262, 86, 190, 184, now, { k: 0.52 }); J.ground(182, '#2f4a3a'); J.town(40, 190, 0.7, now, 0.7); W.level(66, 236, 88, 1); for (const e of [-1, 0, 1]) M.elder(66 + e * 24, 212, 1, 5.8); const P = bend([[66, 204], [150, 226], [230, 200], [268, 150], [296, 112]]), [x, y] = P(k); M.prints(bend([[90, 246], [150, 238], [230, 212], [268, 162], [296, 120]]), 1, SAND, 0.8, 0.04); if (q > 0) glow(300, 60, 90, 0.6 * q, GOLD); knot(k >= 1 ? 296 : x, lerp(y - 14, 62, q) , lerp(17, 12, k), q, now); if (k > 0) one(x + 16, y, LAMP, lerp(6.6, 4.6, k), 1, now); one(330, 80, PRIEST, 5, 1, now); M.elder(348, 80, 1, 5);
    },
    road({ s, now }) {
      // 一条直路从山上亮下来；左右两边各有一条岔路，暗着；他拿着那句话，一直走在中间
      const k = ramp(s, 0.4, 6.4); field(now, { gy: 128, k: 0.42 }); holy(200, 52, 70, 134, now, { k: 0.24 }); for (const e of [-1, 1]) { const P = bend([[200 + e * 6, 176], [200 + e * 60, 196], [200 + e * 150, 206], [200 + e * 300, 232]]); g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) g.lineTo(...P(i / 20)); ink('70,66,74', 1, 15); } g.beginPath(); g.moveTo(194, 134); g.lineTo(206, 134); g.lineTo(250, 292); g.lineTo(150, 292); g.closePath(); const q = g.createLinearGradient(0, 134, 0, 292); q.addColorStop(0, 'rgba(255,222,150,0.95)'); q.addColorStop(1, 'rgba(180,140,84,0.85)'); g.fillStyle = q; g.fill(); const y = lerp(142, 246, k), z = lerp(0.45, 1.25, k); M.prints((t) => [200, lerp(138, y - 12, t)], 1, '110,76,40', 1, 0.08); W.sheet(200 + 26 * z, y - 10 * z, 22 * z, 14 * z, { cols: 1, rows: 3 }); one(200, y - 4 * z, LAMP, 7 * z, 1, now); J.tufts(170, 60, now, 30, LEAF);
    },
    proud({ s, now }) {
      // 祭司站在帐幕前说话，一个人背过身走开，话落在他身后；他走到一半，光灭了；众人停下来
      const k = ramp(s, 1, 4.2), z = ramp(s, 4.4, 5.8); field(now, { gy: 150, k: 0.36, hill: 0 }); glow(110, 110, 190, 0.45, GOLD); J.tabernacle(110, 178, 0.92, now, { fence: 0, glow: 0.9 }); one(182, 200, PRIEST, 7.6, 1, now); M.elder(160, 214, 1, 7); const x = lerp(220, 324, k); M.words(192, 198, lerp(214, 270, k), lerp(204, 232, k), now, '255,226,158', 1 - z, 12, 6); if (z < 1) one(x, 216, FOE, 7.4, 1 - z, now); if (z > 0) M.gone(x, 216, 7.4, z); for (let n = 0; n < 14; n++) { const a = lerp(60 + n * 24, 40 + n * 17, z); light(a, 246 + (n % 3) * 7, 4.4, LAMP, lerp(0.8, 1, z)); }
    },
    crown({ s, now }) {
      // 四围各国都有自己的王；中间的弟兄们坐成一圈，上面一道光落到其中一个身上，他有了金箍；城外来的外族光没有进去
      const k = ramp(s, 2.6, 5.6); field(now, { gy: 146, k: 0.42 }); for (const [x, y, z] of [[28, 176, 0.46], [372, 178, 0.46], [-120, 196, 0.6], [520, 196, 0.6]]) { M.town(x, y, z, now); Q.king(x, y - 74 * z, 5.4, now, 0.8); } J.town(200, 178, 0.7, now, 0.6); W.beam(212, 224, now, k, 26); for (let n = 0; n < 11; n++) { const a = (n / 11) * 6.283, x = 200 + Math.cos(a) * 78, y = 226 + Math.sin(a) * 24; if (n === 3) continue; one(x, y, LAMP, 5.6, 1, now); } if (k < 0.5) one(212, 228, LAMP, 6.4, 1, now); else Q.king(212, 228, 7.6, now, 1); const v = ramp(s, 0.6, 2.4), b = ramp(s, 3.4, 6); one(lerp(lerp(420, 306, v), 372, b), 238, FOE, 7, 1, now);
    },
    horses({ s, now }) {
      // 一排马往埃及的路口去；路上横着石头，王没有让他们走，马一匹匹掉头回来，栏里只留两匹
      const a = ramp(s, 0, 2.6), k = ramp(s, 3, 6.8); J.day(0.35); O.pyramid(352, 142, 0.6); O.pyramid(400, 142, 0.4); J.ridge(142, 24, { seed: 3 }); M.earth(144, '#4a4038', SAND, 0.5); const P = bend([[60, 230], [180, 220], [270, 188], [340, 154]]); M.prints(P, 1, SAND, 0.9 - 0.6 * k, 0.04); for (let n = 0; n < 7; n++) S.stone(262 + n * 13, 204 + (n % 2) * 5, 9 * ramp(s, 2.4 + n * 0.1, 3 + n * 0.1) + 0.01, n); for (let n = 0; n < 4; n++) { const go = n < 2 ? 0 : 1, x = lerp(20 + n * 52, 70 + n * 52, a) - go * k * 360, y = 236 + (n % 2) * 10; at(x, y, 0, () => { if (go && k > 0) g.scale(-1, 1); J.horse(0, 0, 0.74, a < 1 || (go && k < 1 && k > 0) ? now * 5 : 0); }); } Q.king(lerp(20, 58, a), 200, 8, now, 1);
    },
    heap({ s, now }) {
      // 王坐在宫里，淡粉的光一个个进来，金银越堆越高；他原来朝着窗外那座山，一点点偏开，山上的光也看不见了
      const k = ramp(s, 0.8, 7); C.wall(214, '#3a2f48'); quad([[46, 140], [46, 66], [120, 66], [120, 140]], '#14264a', WOOD, 1, 4); g.save(); g.beginPath(); g.rect(48, 68, 70, 70); g.clip(); holy(84, 104, 30, 142, now, { k: 0.12, a: 1 - k }); g.restore(); Q.seat(190, 214, 0.9); const X = lerp(168, 262, k); if (k < 1) M.words(84, 104, X - 8, 196, now, GOLD, (1 - k) * 0.9, 12, 4); for (let n = 0; n < 8; n++) { const p = ramp(k * 8, n, n + 1); if (p > 0) one(lerp(440, 214 + (n % 4) * 34, p), 232 + Math.floor(n / 4) * 16 + (n % 2) * 4, ROSE, 5.8, p, now); } W.silver(352, 216, Math.floor(3 + 18 * k), 1.1); W.silver(286, 216, Math.floor(2 + 18 * k), 1.1, 1); Q.king(X, 200, 9, now, lerp(1, 0.5, k));
    },
    copy({ s, now }) {
      // 灯下两张皮卷：上面一张是祭司保管的，写满了；下面一张空着，一行一行跟着写满
      const k = ramp(s, 0.6, 7); M.room(now, { door: 0, dayK: 0 }); O.lamp(46, 96, 1, now); glow(180, 140, 170, 0.35, GOLD); W.sheet(196, 82, 168, 66, { rows: 5 }); W.level(196, 252, 250, 1.1); W.sheet(196, 184, 190, 78, { rows: 6, done: k }); const n = Math.min(17.99, k * 18), c = Math.floor(n / 6), r = Math.floor(n % 6), f = n % 1, X = 196 + 95 - 11 - c * 56 - 47 * f, Y = 184 - 39 + 11 + r * 12; at(X, Y, 0.6, () => { seg(0, 0, 3, -26, '40,26,20', 1, 4.4); seg(0, 0, 3, -26, STRAW, 1, 2.6); }); Q.king(lerp(334, 326, k), 196, 9, now, 1); one(330, 84, PRIEST, 7, 1, now); at(306, 240, 0, () => { O.bowl(0, 0, 0.26, 1, '#141018'); });
    },
    read({ s, now }) {
      // 日头一天天升落；王没有坐在高高的座上，走下来坐在弟兄当中，书卷摊在他面前
      const d = (Math.min(3.999, ramp(s, 0, 7) * 4)) % 1, e = s >= 7 ? 0.4 : d, k = ramp(s, 1.6, 4.4); J.day(0.3 + 0.35 * Math.sin(Math.PI * e)); J.sun(lerp(30, 370, e), 96 - Math.sin(Math.PI * e) * 60, 12, now); J.ridge(146, 40, { seed: 4 }); M.earth(148, '#2f4038', LEAF, 0.4); J.town(70, 180, 0.6, now, 0.8); quad([[216, 212], [226, 192], [296, 192], [306, 212]], '#4a4462', PALE, 0.8, 1.2); Q.seat(262, 194, 0.95); W.sheet(170, 238, 78, 34, { cols: 2, rows: 4 }); glow(170, 236, 90, 0.35 + 0.35 * k, GOLD); Q.king(lerp(262, 170, k), lerp(168, 210, k), 8, now, 1); for (const [x, y] of [[104, 216], [92, 236], [112, 254], [234, 220], [246, 238], [226, 256], [140, 206], [202, 206]]) one(x, y, LAMP, 5.8, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
