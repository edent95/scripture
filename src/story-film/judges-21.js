// 《士师记》第 21 章故事版的画面：便雅悯支派剩下的六百人，和全书的最后一句。
// 光：以色列人 = 蓝白，便雅悯人 = 陶橙（同第 20 章），年轻女子 = 藕粉，长老 = 蓝白里大一号的几点。
// 杀人只画城里的灯一扇扇熄掉；抢女子只画葡萄园和跳舞的光被一条条脚印带走。
// 耶和华在这一章没有说话，天上就没有金光。最后一刻是一张没有人坐的高背椅（没有王），同第 17 章。
import { L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { GRAIN, LEAF, MUD, STONE, WOOD } from './judges-1.js';
import { BENJ, war20 } from './judges-20.js';
import { micah } from './judges-17.js';

const GIRL = '246,196,226';
const RND = (() => { const r = seeded(2127); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '谁也不把女儿嫁给便雅悯人做妻子', set: 'oath', dur: 7, p: {} },
  { at: '他们放声大哭', set: 'weep', dur: 7, p: {} },
  { at: '今天以色列里少了一个支派', set: 'twelve', dur: 7.5, p: {} },
  { at: '他们在那里筑了一座坛', set: 'altar', dur: 7, p: {} },
  { at: '他们为弟兄便雅悯难过', set: 'ruins', dur: 7, p: {} },
  { at: '一个人也没有来', set: 'count', dur: 7.5, p: {} },
  { at: '派了一万二千个勇士去', set: 'jabesh', dur: 7.5, p: {} },
  { at: '他们把她们带到示罗的营里', set: 'shiloh', dur: 7, p: {} },
  { at: '宣告和平', set: 'peace', dur: 7.5, p: {} },
  { at: '但还是不够', set: 'few', dur: 7, p: {} },
  { at: '造成了一个缺口', set: 'gap', dur: 7, p: {} },
  { at: '免得有一个支派从以色列中被抹去', set: 'elders', dur: 7, p: {} },
  { at: '示罗的女子会出来跳舞', set: 'dance', dur: 7.5, p: { v: 0 } },
  { at: '在葡萄园里埋伏', set: 'vines', dur: 7, p: {} },
  { at: '要是女子的父亲或兄弟来告状', set: 'plead', dur: 7, p: {} },
  { at: '从跳舞的女子中抢走了妻子', set: 'dance', dur: 8, p: { v: 1 } },
  { at: '重新建造了城', set: 'rebuild', dur: 7.5, p: {} },
  { at: '以色列人也从那里分头走了', set: 'part', dur: 7, p: {} },
  { at: '各人做自己认为对的事', set: 'noking', dur: 8.5, p: {} },
];
const START = { dance: { v: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, seg, sky } = K;
  const S = war20(K), M = micah(K), { ben, box, curve, day, fire, folk, haze, highland, host, house, knoll, land, olive, one, out, prints, quad, rimmon, road, say, shape, tell } = S;
  const girl = (x, y, r = 4.6, a = 1, now = 0) => one(x, y, GIRL, r, a, now);
  /** 一株葡萄：矮矮的老干，藤往两边爬，挂着几串葡萄 */
  const vine = (x, y, k, now, m = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-3, 0], [-8, -12, -2, -20], [-6, -30, 0, -36]]); ink(WOOD, 1, 5); for (const e of [-1, 1]) { shape([[0, -34], [e * 16, -50, e * 34, -36], [e * 44, -28, e * 50, -14]]); ink(WOOD, 1, 2.2); for (let n = 0; n < 6; n++) { const q = n / 5, a = e * (6 + q * 42), b = -40 - Math.sin(q * 2.4) * 8 + q * q * 26 + Math.sin(now * 0.8 + n + m) * 0.8; quad([[a, b - 7], [a + 7, b - 3], [a + 4, b + 5], [a - 4, b + 5], [a - 7, b - 3]], '#2f5a44', LEAF, 1, 1); } for (const q of [16, 36]) for (const [c, d] of [[-3, 0], [3, 0], [0, 4], [-2, 7], [2, 7], [0, 11]]) { ell(e * q + c, -26 + d + (q > 20 ? 6 : 0), 2.5, 2.5); fill('#7d5aa8'); ink('206,176,250', 0.9, 0.7); } } });
  /** 一户人家的门口：大门扇，open 开多少 */
  const doorway = (x, y, k, open, lit) => at(x, y, 0, () => { g.scale(k, k); box(-38, -62, 76, 62, '#2f2a3a', MUD, 1, 1.4); for (let v = -52, r = 0; v <= 0; v += 10, r++) { seg(-38, v, 38, v, MUD, 0.24, 0.8); for (let e = -30 + (r % 2) * 9; e < 38; e += 18) seg(e, v - 10, e, v, MUD, 0.2, 0.8); } seg(-43, -62, 43, -62, MUD, 1, 3.4); box(-14, -42, 28, 42, `rgba(255,210,140,${lit})`); box(-14, -42, 28 * (1 - open) + 0.1, 42, '#5c4028', WOOD, 1, 1.2); ink('236,190,130', 1, 1.4); seg(-19, -43, 19, -43, '236,190,130', 1, 3); for (const e of [-15, 15]) seg(e, -42, e, 0, '236,190,130', 1, 2); });
  return {
    oath({ now, s }) {
      sky(0.9); S.far(120, 0.6); S.ground(150, '#24303a'); rimmon(330, 150, 0.36, now, 9); const D = [[-130, 236, 1.2], [-20, 226, 1.1], [78, 222, 1.05], [172, 226, 1.1], [272, 232, 1.16], [386, 240, 1.24], [510, 244, 1.3]]; D.forEach(([x, y, k], n) => { const c = ramp(s, 1.6 + n * 0.4, 2.8 + n * 0.4); doorway(x, y, k, 1 - c, 0.9); girl(lerp(x + 22 * k, x + 2, c), y + lerp(10, -10, c), 5.4, 1 - ramp(c, 0.5, 0.95), now); folk(x - 24 * k, y + 14, 5.4); }); // 一家家把女儿叫回屋里，关上门；远处石崖上是剩下的便雅悯人
    },
    weep({ now, s }) {
      const t = ramp(s, 0, 6); day(lerp(0.7, 0.05, t)); moon(326, lerp(130, 46, t), t, 0); highland(now, 176, { tops: [118, 96, 112], near: 0 }); tell(96, 196, 0.62, now, { lit: 0.7, open: 1 }); for (let n = 0; n < 84; n++) { const x = -40 + RND[n] * 480, y = 212 + RND[n + 90] * 50; folk(x, y, 3 + (y - 206) * 0.03, 0.75); if (n % 5 === 0) S.tears(x, y - 32, y - 3, now + n * 0.31, ramp(s, 0.6, 2)); }
    },
    twelve({ now, s }) {
      sky(0.9); S.ground(196, '#262b3c'); quad([[-40, 146], [440, 146], [476, 206], [-76, 206]], '#4a5270', STONE, 1, 1.5); quad([[-76, 206], [476, 206], [476, 230], [-76, 230]], '#39405a', STONE, 1, 1.3); for (let n = 0; n < 12; n++) { const x = (n < 6 ? 46 : 34) + (n % 6) * (n < 6 ? 60 : 65), y = n < 6 ? 160 : 194, d = n === 8 ? ramp(s, 2, 5) : 0; S.lamp(x, y, now + n, 1 - d, n < 6 ? 1.2 : 1.5); if (d) { haze(x + 12, y - 12, 26, 20, 0.7 * d, BENJ); out(x + 12, y - 13, 8, BENJ, d); out(x + 12, y - 13, 8, BENJ, d); for (let m = 0; m < 3; m++) { const q = (now * 0.3 + m / 3) % 1; seg(x + 12 + Math.sin(q * 6 + m) * 4, y - 20 - q * 40, x + 12 + Math.sin(q * 6 + m + 0.5) * 4, y - 27 - q * 40, PALE, 0.5 * d * (1 - q), 1.4); } } } for (let n = 0; n < 40; n++) folk(-40 + n * 12 + RND[n] * 6, 246 + RND[n + 60] * 18, 3.6, 0.7); // 十二盏灯，灭了一盏
    },
    altar({ now, s }) {
      K.dawn(0.8); highland(now, 184, { tops: [106, 116, 98], near: 0 }); const n0 = Math.floor(ramp(s, 0, 4) * 22); let m = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 7 - r; c++, m++) { if (m > n0) break; const u = cl(ramp(s, 0, 4) * 22 - m + 1), x = 200 + (c - (6 - r) / 2) * 21 + (RND[m] - 0.5) * 4, y = 232 - r * 15 - (1 - u) * 40, w = 11 + RND[m + 30] * 3; quad([[x - w, y + 6], [x - w * 0.9, y - 6 - RND[m + 60] * 3], [x + w * 0.4, y - 9], [x + w, y - 3], [x + w * 0.9, y + 7]], '#56607e', STONE, u, 1.2); } const k = ramp(s, 4, 6); if (k > 0) { for (const e of [-14, 0, 14]) seg(188 + e, 176, 212 + e, 170, WOOD, k, 4); S.smoke(200, 160, 120, now, 0.8 * k, 1.4); fire(200, 170, 1.1 * k, now, k); } for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (92 + RND[n + 100] * 190), 226 + RND[n + 150] * 38, 4); }
    },
    ruins({ now, s }) {
      sky(1); moon(90, 46, 0.9, 0); land(140); S.ground(168, '#22282f'); for (const [x, y, k] of [[60, 190, 0.6], [308, 186, 0.54], [-130, 206, 0.7], [530, 206, 0.7]]) tell(x, y, k, now, { ruin: 1, lit: 0 }); const D = [[70, 240], [196, 234], [322, 242]]; D.forEach(([x, y], n) => { const u = ramp(s, 0.6 + n * 1, 2 + n * 1); doorway(x, y, 1.05, 1, 0.05); ben(lerp(x - 60, x - 26, u), y + 14, 6.4, u); S.tears(x - 26, y - 14, y + 8, now + n, ramp(s, 3 + n * 0.5, 4 + n * 0.5)); haze(x - 26, y + 14, 26, 16, 0.6 * u, BENJ); }); // 剩下的人站在空屋子门口
    },
    count({ now, s }) {
      sky(0.7); S.far(116, 0.6); S.ground(136, '#24303a'); shape([[L, 160], [60, 146, 220, 158], [400, 170, R, 152]]); ink('110,170,230', 0.7, 9); tell(330, 142, 0.4, now, { lit: 0.8, open: 0 }); const C = [[-110, 204], [-20, 196], [64, 190], [148, 188], [232, 190], [316, 194], [-60, 244], [40, 240], [136, 238], [330, 240], [430, 200], [450, 246]]; C.forEach(([x, y], n) => { const u = ramp(s, 0.2 + n * 0.24, 0.9 + n * 0.24); S.mat(x, y + 8, 30); for (let m = 0; m < 9; m++) folk(x + (m % 5) * 11 - 22 + RND[m + n * 9] * 4, y + Math.floor(m / 5) * 11 - 2, 3.9, 0.25 + 0.75 * u); }); const k = ramp(s, 3.6, 5.4); S.mat(236, 248, 40); haze(236, 244, 60, 26, 1.2 * k, '255,190,140'); haze(330, 128, 60, 36, 0.9 * ramp(s, 5, 6.6), '255,190,140'); // 一块席子空着，河那边的城亮着灯、关着门
    },
    jabesh({ now, s }) {
      sky(0.9); const t = ramp(s, 0, 3.4), d = ramp(s, 3.6, 7); S.far(140, 0.6); S.ground(164, '#22303a'); tell(286, 210, 1.16, now, { lit: 1 - d, open: t > 0.9 ? 1 : 0 }); shape([[60, 168], [40, 200, 70, 224], [86, 250, 50, 300]]); ink('80,130,200', 0.8, 22); shape([[60, 168], [40, 200, 70, 224], [86, 250, 50, 300]]); ink('170,214,255', 0.6, 1.4); g.fillStyle = `rgba(3,5,14,${0.4 * d})`; g.fillRect(L, -400, R - L, 1100); host(lerp(-140, 150, t), 236, 92, 24, 64, LAMP, { seed: 60, now, go: t < 1 ? 1 : 0, lean: 0.4, h: 28 }); for (let n = 0; n < 14; n++) { const x = 204 + n * 13, u = ramp(s, 3.6 + RND[n] * 2.4, 4.4 + RND[n] * 2.4); one(x, 124 + (n % 2) * 3, GRAIN, 3.6, 1 - u, 0); out(x, 124 + (n % 2) * 3, 3.6, GRAIN, u * 0.7); } // 只画城里的灯熄掉
    },
    shiloh({ now, s }) {
      sky(0.8); highland(now, 180, { tops: [104, 112, 100], near: 0 }); S.tabernacle(288, 208, 0.62, now, { glow: 0.8 }); for (const [x, y, k] of [[150, 192, 0.8], [70, 190, 0.7], [410, 200, 0.9], [-60, 200, 0.9]]) S.booth(x, y, k, 0.7); const Q = curve([-160, 266], [0, 266], [110, 254], [236, 232]); road(Q, 28, 20, 0.8); const t = ramp(s, 0, 6.4); prints(Q, t * 0.9, GIRL, 1, 0.03); for (let n = 0; n < 30; n++) { const q = t * 0.96 - n * 0.013; if (q < 0) continue; const [x, y] = Q(q); girl(x + (RND[n] - 0.5) * 12, y - 4 + (RND[n + 40] - 0.5) * 16, 4.2); } for (const o of [0.04, -0.2, -0.44]) { const q = t * 0.96 + o; if (q > 0) { const [x, y] = Q(cl(q)); S.spear(x + 6, y - 6, 28, 0.9, 0, PALE); folk(x, y - 14, 4.6); } }
    },
    peace({ now, s }) {
      K.dawn(0.7); S.far(150, 0.5); S.ground(196, '#3a3038'); rimmon(286, 210, 0.92, now, Math.round(14 * (1 - ramp(s, 2.6, 5.6)))); const lay = ramp(s, 0.4, 2); for (let n = 0; n < 16; n++) { const x = 20 + (n % 8) * 15, y = 232 + Math.floor(n / 8) * 18; folk(x, y, 4.4); if (n % 3 === 0) S.spear(x + 6, y + 8, 26, 0.9, lerp(0, 1.5, lay), PALE); } at(144, 236, 0.5, () => { shape([[-22, 6], [0, -4, 24, -8]]); ink(WOOD, lay, 2); for (let n = 0; n < 7; n++) { const a = -16 + n * 6; for (const e of [-1, 1]) { ell(a, -2 - n + e * 5, 4.4, 1.9); fill(`rgba(150,200,150,${lay})`); } } }); say(150, 230, -0.35, now, LAMP, ramp(s, 1.6, 2.4) * (1 - ramp(s, 5.6, 6.6)), 80, 16); const Q = curve([330, 130], [300, 170], [250, 214], [184, 250]); for (let n = 0; n < 14; n++) { const q = ramp(s, 2.6 + n * 0.16, 4.8 + n * 0.16), [x, y] = Q(q); if (q > 0) ben(lerp(x, 182 + (n % 7) * 17, q), lerp(y, 236 + Math.floor(n / 7) * 15, q), 4.4); } // 矛放倒在地上，石崖上的人一个个下来
    },
    few({ now, s }) {
      day(0.4); land(140); S.ground(166, '#24353c'); for (const [x, y, k] of [[-60, 176, 0.7], [60, 172, 0.6], [200, 170, 0.56], [340, 172, 0.6], [460, 176, 0.7]]) S.booth(x, y, k * 1.3, 0.6); for (let n = 0; n < 36; n++) { const x = -30 + (n % 12) * 41 + (Math.floor(n / 12) % 2) * 14, y = 200 + Math.floor(n / 12) * 26, got = (n * 7) % 12 < 8, t = ramp(s, 0.6 + (n % 12) * 0.2, 3 + (n % 12) * 0.2); ben(x, y, 5, got ? 1 : lerp(1, 0.62, ramp(s, 4.6, 6))); if (got) { girl(lerp(-200 - (n % 12) * 6, x + 12, t), lerp(236, y + 2, t), 4.6); haze(x + 6, y, 22, 14, 0.5 * ramp(s, 4, 5)); } } // 有的成了双，有的还是一个人
    },
    gap({ now, s }) {
      sky(0.8); S.far(150, 0.5); S.ground(222, '#24303a'); const fall = ramp(s, 1.6, 3.6); for (let r = 0; r < 5; r++) for (let c = -8; c < 18; c++) { const x = c * 38 + (r % 2) * 19 - 4, y = 222 - r * 22, w = 35 + RND[(c + 8) * 5 + r] * 3; const mid = x + w / 2 > 178 - r * 5 && x + w / 2 < 238 + r * 6; if (!mid) { quad([[x, y], [x + 1, y - 19 - RND[c + 20 + r] * 2], [x + w - 2, y - 20], [x + w, y - 1]], ['#46506e', '#525c7c', '#3f4866'][(c + 9 + r) % 3], STONE, 1, 1.2); } else { const f = cl(fall * 1.5 - (4 - r) * 0.12), tx = x + (RND[r + c * 3 + 30] - 0.5) * 60, ty = 240 + RND[r * 3 + c + 60] * 20; at(lerp(x + w / 2, tx + w / 2, f), lerp(y - 10, ty, f * f), f * (RND[c + r * 7 + 90] - 0.5) * 2, () => { quad([[-w / 2, 10], [-w / 2 + 2, -9], [w / 2 - 2, -10], [w / 2, 9]], '#5a4a4c', BENJ, 0.9, 1.2); }); } } haze(208, 180, 70, 60, 0.5 * ramp(s, 3, 5), BENJ); for (let n = 0; n < 26; n++) { const x = -20 + n * 17; if (Math.abs(x - 208) < 50) continue; folk(x, 256 + RND[n] * 12, 4, 0.8); } // 一道石墙缺了一段
    },
    elders({ now, s }) {
      S.room(now, { FY: 168 }); box(166, 206, 68, 9, '#6a4a2e', '236,190,130', 1, 1.4); for (const e of [172, 222]) box(e, 215, 7, 28, '#5c4028', WOOD, 1, 1); const f = s < 4.4 ? 0.55 + 0.3 * Math.sin(now * 9) * ramp(s, 0.4, 1.4) - 0.3 * ramp(s, 1, 4) : lerp(0.2, 1, ramp(s, 4.4, 6)); S.lamp(196, 200, now, cl(f, 0.12, 1), 1.7); [[110, 214], [134, 240], [268, 240], [294, 212], [94, 184], [308, 184]].forEach(([x, y], n) => { folk(x, y, 8); say(x, y - 4, x < 200 ? -0.3 : Math.PI + 0.3, now + n, LAMP, ramp(s, 0.4 + n * 0.6, 0.9 + n * 0.6) * (1 - ramp(s, 1.6 + n * 0.6, 2.2 + n * 0.6)), 36, 13); }); const k = ramp(s, 4.2, 5.6); S.jar(248, 204, 26); haze(200, 190, 100, 50, 0.8 * k); // 灯快要熄了，又添上油
    },
    dance({ now, s, B }) {
      const v = B.p.v; sky(0.8); highland(now, 168, { tops: [96, 108, 92], near: 0 }); S.tabernacle(200, 178, 0.42, now, { glow: 0.9 }); for (const [x, y, k] of [[92, 170, 0.6], [302, 170, 0.6]]) house(x, y, k, now, { lit: 0.8, stair: 0 }); fire(200, 214, 0.7, now); const N = 18, pos = (n, t) => { const q = n / (N - 1), a = q * 5.4 + t * 0.35; return [200 + Math.cos(a) * (62 + q * 28) + Math.sin(t + n) * 2, 216 + Math.sin(a) * (15 + q * 9) - Math.abs(Math.sin(t * 2.4 + n)) * 4]; };
      for (const [x, y, k] of [[-120, 230, 1], [-40, 252, 1.05], [30, 226, 0.8], [44, 268, 1.05], [370, 226, 0.8], [356, 268, 1.05], [440, 252, 1.05], [520, 230, 1]]) vine(x, y, k, now, x); for (let n = 0; n < N; n++) { const enter = v ? 1 : ramp(s, 0.2 + n * 0.12, 2.4 + n * 0.12), t0 = v ? Math.min(s, 1.6 + (n % 6) * 0.4) + 7 : s, [hx, hy] = pos(n, t0), e = hx < 200 ? -1 : 1, u = v ? cl((s - 1.6 - (n % 6) * 0.4) / 3.2) : 0, w = u * u * (3 - 2 * u), tx = 200 + e * (112 + (n % 5) * 44), ty = 214 + (n % 6) * 11, x = lerp(lerp(150 + RND[n] * 100, hx, enter), tx, w), y = lerp(lerp(184 + RND[n + 30] * 6, hy, enter), ty, w); if (w > 0) prints((q) => [lerp(hx, tx, q), lerp(hy, ty, q) + 5], w, BENJ, 0.95, 0.06); girl(x, y, 5, 1, now); if (v) { const c = ramp(s, 0.2, 1.6 + (n % 6) * 0.4), bx = lerp(200 + e * 190, hx + e * 11, c); ben(w > 0 ? x + e * 11 : bx, w > 0 ? y + 1 : lerp(ty, hy, c), 5); } } if (v) { const k = ramp(s, 5.6, 7.6); for (let n = 0; n < 7; n++) girl(178 + n * 7, 190 + (n % 2) * 4, 3.4, 0.55 * k); }
    },
    vines({ now, s }) {
      day(0.35); S.far(120, 0.7); S.ground(140, '#24353c'); S.tabernacle(300, 142, 0.3, now, { glow: 0.8 }); for (let r = 0; r < 3; r++) { const k = 0.7 + r * 0.34, y = 176 + r * 42; for (let c = 0; c < 13; c++) { const x = 200 + (c - 6) * 116 * k + (r % 2) * 54 * k; if (x < L - 60 || x > R + 60) continue; const i = c * 3 + r, a = ramp(s, 0.6 + RND[i] * 2.4, 2 + RND[i] * 2.4), bx = x + 13 * k + (1 - a) * 46 * k; haze(bx, y, 24 * k, 12 * k, 0.6 * a, BENJ); ben(bx, y - 4 * k, 5 * k, a); ben(bx + 13 * k, y - 2 * k, 4.4 * k, a * 0.9); vine(x, y, k, now, c + r); } } // 一点点光藏到藤底下
    },
    plead({ now, s }) {
      sky(0.8); S.ground(176, '#24303a'); tell(330, 204, 0.86, now, { lit: 0.8, open: 1 }); const t = ramp(s, 0, 2.2); for (let n = 0; n < 9; n++) folk(lerp(-120, 92, t) - (n % 5) * 17 - Math.floor(n / 5) * 8, 218 + Math.floor(n / 5) * 17 + (n % 2) * 4, 5.4); say(98, 220, -0.1, now, '255,170,150', ramp(s, 2, 2.6) * (1 - ramp(s, 3.8, 4.4)), 62, 15); S.mat(270, 238, 60); for (let n = 0; n < 5; n++) folk(236 + n * 17, 228 + (n % 2) * 7, 7.4, 1, now); say(228, 228, Math.PI, now, LAMP, ramp(s, 4, 4.8), 74, 16); const k = ramp(s, 1, 3); prints((q) => [lerp(150, 420, q), 254 - q * 4], k, GIRL, 1.6, 0.055); prints((q) => [lerp(150, 420, q), 266 - q * 4], k, BENJ, 1.6, 0.055); // 父亲和兄弟来问，长老替便雅悯人说话；地上两行走远的脚印
    },
    rebuild({ now, s }) {
      day(0.5); land(140); S.ground(170, '#2a3a3a'); tell(330, 184, 0.5, now, { ruin: s < 3 ? 1 : 0, lit: ramp(s, 3, 5), open: 1, windows: [BENJ] }); tell(40, 188, 0.46, now, { ruin: s < 4 ? 1 : 0, lit: ramp(s, 4, 6), open: 1, windows: [BENJ] }); const t = ramp(s, 0, 5) * 6; box(130, 238 - Math.min(6, t) * 13, 140, Math.min(6, t) * 13 + 0.1, '#3a3040'); for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) { const u = cl((t - r) * 8 - c); if (u <= 0) continue; const x = 130 + c * 17.5, y = 238 - (r + 1) * 13 - (1 - u) * 14; if (r < 4 && (c === 3 || c === 4)) continue; box(x + 0.6, y, 16.4, 12, (r + c) % 2 ? '#7a5640' : '#6a4a3a', '236,186,140', u, 1); } const f = ramp(s, 5, 6); if (f) { box(165 + 17.5, 186, 35, 52, `rgba(255,206,130,${0.9 * f})`, '236,190,130', f, 1.6); box(122, 152, 156, 9, '#8a6040', '236,190,130', f, 1.4); } for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (92 + (n >> 1) * 24); ben(x, 244 + (n % 3) * 5, 5.6); girl(x + 12, 246 + (n % 3) * 5, 5.2); } for (let n = 0; n < 12; n++) box(278 + (n % 4) * 15 - (n > 7 ? -7 : 0), 236 - Math.floor(n / 4) * 9 + 26, 14, 8, '#7a5640', '236,186,140', 1 - ramp(s, 1 + n * 0.25, 1.4 + n * 0.25), 1);
    },
    part({ now, s }) {
      day(0.45); highland(now, 150, { tops: [84, 92, 80], near: 0 }); S.ground(150, '#24353c'); S.tabernacle(200, 150, 0.36, now, { glow: 0.7 }); const E = [[-190, 176], [-150, 226], [-10, 288], [130, 300], [290, 300], [420, 284], [560, 224], [590, 176]], t = ramp(s, 0, 6.6); E.forEach(([x, y], n) => { const Q = curve([200, 168], [lerp(200, x, 0.3), 178], [lerp(200, x, 0.7), lerp(178, y, 0.6)], [x, y]); road(Q, 6, 22, 0.8); for (let m = 0; m < 12; m++) { const q = t * 0.9 - m * 0.025; if (q < 0) continue; const [a, b] = Q(q); folk(a + (RND[m + n * 12] - 0.5) * 14 * q, b + (RND[m + n * 12 + 100] - 0.5) * 9 * q, 3 + q * 1.8); } }); for (let n = 0; n < 20; n++) folk(200 + (RND[n + 300] - 0.5) * 80, 168 + RND[n + 330] * 12, 3.2, 1 - t); for (const [x, y] of [[96, 250], [330, 236]]) olive(x, y, 0.7, now);
    },
    noking({ now, s }) {
      sky(1); knoll(200, 170, 190, 226, { terr: 3 }); S.ground(224, '#1f2833'); const H = [[-110, 232, 0.8], [-20, 214, 0.62], [58, 238, 0.7], [342, 238, 0.7], [420, 214, 0.62], [510, 232, 0.8]]; H.forEach(([x, y, k], n) => house(x, y, k, now, { lit: ramp(s, 0.4 + n * 0.4, 1.6 + n * 0.4), stair: 0 })); for (const [w, y] of [[74, 178], [56, 168]]) quad([[200 - w, y], [200 - w + 5, y - 10], [200 + w - 5, y - 10], [200 + w, y]], '#4a5270', STONE, 1, 1.3); M.empty(200, 158, 1.05); haze(200, 140, 90, 70, 0.35, '170,186,220'); const t = ramp(s, 1.6, 7.6); for (let n = 0; n < 12; n++) { const x0 = 30 + n * 31, dir = [1, -1, 0.5, -0.6, 1, -1, 0.8, -0.4, -1, 1, -0.7, 0.6][n], Q = (q) => [x0 + dir * q * 86, 262 - Math.sin(q * 2.6 + n * 1.7) * 14 + Math.sin(n * 1.7) * 14 - (n % 3) * 5]; prints(Q, t, LAMP, 0.9, 0.12); const [x, y] = Q(t); folk(x, y - 4, 4.4); } // 椅子空着，各人走各人的方向
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
