// 《马可福音》第 16 章故事版的画面：滚开的石头、坐在右边的白袍、不敢说的妇女，还有后来的抄本接着的两段。全书最后一章。
// 光的说法照前面几章：耶稣 金，妇女 很浅的粉，彼得 橙，门徒 蓝白。穿白袍的年轻人 = 一团柔和的白光、几道垂直的细光，不画衣服，不画人。
// 第 8 节以前是最早的抄本都有的；第 9 节以后照译文收，每一节都只画它自己说的事。最后一刻收住整部书：一盏一盏亮出去。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { HOLY, RND, STONE, WOOD } from './luke-19.js';
import { PETER } from './luke-22.js';
import { WOMAN, markProps } from './mark-13.js';
import { tombKit } from './mark-15.js';

export const BEATS = [
  { at: '买了香料', set: 'spice', dur: 6.5, p: {} },
  { at: '太阳刚出来', set: 'walk', dur: 7, p: {} },
  { at: '谁来替我们', set: 'who', dur: 7, p: {} },
  { at: '石头已经滚开了', set: 'open', dur: 7, p: {} },
  { at: '看见一个年轻人坐在右边', set: 'cave', dur: 7, p: { in: 1 } },
  { at: '他已经复活了，不在这里', set: 'cave', dur: 8, p: { in: 1, see: 1, z: 1.3, cx: 236, cy: 170 } },
  { at: '告诉他的门徒和彼得', set: 'ahead', dur: 8, p: {} },
  { at: '从墓那里逃走了', set: 'flee', dur: 8, p: {} },
  { at: '从东到西', set: 'eastwest', dur: 9, p: {} },
  { at: '先向抹大拉的马利亚显现', set: 'mary', dur: 8, p: {} },
  { at: '他们正在哀伤哭泣', set: 'mourn', dur: 7.5, p: {} },
  { at: '用另一种样貌', set: 'form', dur: 8, p: {} },
  { at: '其余的人也不相信他们', set: 'rest', dur: 7, p: {} },
  { at: '那十一个人正靠着吃饭', set: 'eleven', dur: 8, p: {} },
  { at: '你们到全世界去', set: 'creation', dur: 9, p: {} },
  { at: '相信并且受洗的人', set: 'water', dur: 8, p: {} },
  { at: '信的人会有这些神迹', set: 'signs', dur: 10, p: {} },
  { at: '就被接到天上', set: 'taken', dur: 9, p: {} },
  { at: '他们出去，到处宣讲', set: 'last', dur: 12, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), cave: { in: 0, see: 0, ...CAM } };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const M = markProps(K), { box, cup, curve, day, dis, fade, far, flat, folk, gaze, gold, ground, haze, house, jerusalem, lamp, line, mat, olive, one, peter, prints, quad, rings, road, room, say, shape, sun, tufts, wall, wom } = M;
  const { tomb, cloths } = tombKit(K, M), { sheep } = props(K);
  const cam = (p, f) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); f(); g.restore(); };
  /** 小香料罐 */
  const spice = (x, y, k = 1) => { jar(x, y, 22 * k, 1); for (const e of [-3, 0, 3]) { ell(x + e * k, y - 22 * k, 2.4 * k, 1.9 * k); fill('#a8743c'); } };
  const three = (x, y, now, k = 1, pots = 1) => [[0, 0], [-28, 8], [-54, -2]].forEach(([a, b], n) => { wom(x + a * k, y + b * k + Math.sin(now * 2 + n) * 0.7, 6.6 * k); if (pots) spice(x + a * k + 12 * k, y + b * k + 12 * k, 0.8 * k); });
  /** 黑影：一缕缕黑烟，没有形状 */
  const shadow = (u, v, k = 1) => { haze(u, v, 34 * k, 20 * k, 1.3, '120,30,44'); for (let m = 0; m < 5; m++) { const a = m * 1.26 + u * 0.1; haze(u + Math.cos(a) * 9 * k, v + Math.sin(a) * 5 * k, 17 * k, 10 * k, 1.5, '10,4,12'); } };
  const P7 = curve([-80, 262], [60, 206], [150, 276], [272, 214]);

  return {
    spice({ s, now }) {
      sky(0.9); dawn(0.18); hills(140, L, R, 0.8); ground(146, '#17203c'); for (const [x, y, z] of [[-70, 178, 0.9], [22, 176, 0.86], [382, 178, 0.9], [480, 180, 0.9]]) house(x, y, z, now, { stair: 0, lit: 0.9 }); quad([[122, 112], [292, 112], [312, 134], [102, 134]], '#7a5a44', '236,196,150', 1, 1.6); for (let n = 1; n < 6; n++) seg(122 + n * 28, 112, 102 + n * 35, 134, '236,196,150', 0.5, 1.1); for (const x of [112, 302]) box(x - 2, 134, 4, 76, '#4a3826', WOOD, 1, 1); box(116, 190, 182, 22, '#4a3a30', GOLD, 1, 1.4); lamp(130, 184, now, 1, 1.1); // 天黑了安息日才过，她们马上去买
      [[160, '#a8743c'], [196, '#d6cfbb'], [232, '#8a5230'], [268, '#6a7a4a']].forEach(([x, c], n) => { ell(x, 188, 15, 5); fill('#5a4434'); ink('236,196,140', 1, 1.2); shape([[x - 12, 186], [x - 4, 170 + n, x, 170], [x + 5, 171, x + 12, 186]]); g.closePath(); fill(c); ink('250,222,170', 1, 1.2); }); folk(214, 158, 6); for (let n = 0; n < 3; n++) { const x = 132 + n * 52, q = ramp(s, 1.4 + n * 1.1, 2.8 + n * 1.1), y = lerp(282, 238, ramp(s, n * 0.4, 1.8 + n * 0.4)); wom(x, y, 7); if (q > 0) spice(x + 16, lerp(196, y + 14, q), 0.95); }
    },
    walk({ s, now }) {
      const k = ramp(s, 0, 6.4); day(lerp(0.3, 0.75, k)); dawn(1); haze(306, 128, 170, 90, 0.6 + 0.6 * k); sun(306, lerp(168, 112, k), 16, now, 1); hills(146, L, R, 1); g.fillStyle = '#22304e'; g.fillRect(L, 145, R - L, 500); jerusalem(48, 176, 0.5, now, { lit: 0.2 }); for (const [x, z] of [[200, 0.8], [236, 0.9], [404, 1]]) olive(x, 176, z, now); tomb(322, 190, 0.4, { shut: 0 }); road(P7, 32, 10); const t = lerp(0.16, 0.62, k); prints(P7, t - 0.17, WOMAN, 1, 0.05); for (let n = 0; n < 3; n++) { const [x, y] = P7(t - n * 0.075); wom(x, y - 9, 6.8); spice(x + 13, y + 3, 0.8); } tufts(200, 70, now, 60);
    },
    who({ s, now }) {
      day(0.6); dawn(0.7); far(196, 0.6); ground(214, '#1f2a48'); const k = ramp(s, 0.8, 4); fade(0.35 + 0.4 * k, () => tomb(262, 214, 1.5, { shut: 1 })); g.setLineDash([7, 5]); ring(264, 176, 47, WOMAN, k, 2.2); g.setLineDash([]); // 她们还没到；心里想的是堵着门口的那块大石头
      three(136, 240, now, 1.05); [[136, 240], [106.6, 248], [79, 238]].forEach(([a, b], n) => { say(a, b, -0.75, now * 1.1 + n * 0.8, WOMAN, 0.5 + 0.5 * k, 62, 11, 0.45); }); for (let n = 0; n < 3; n++) { const q = Math.sin(cl((s - 3.4 - n * 0.9) / 1.4) * Math.PI); if (q > 0) { const a = 172 + n * 5; wom(lerp(136 - n * 28, a + 30, q), lerp(240 + n * 4, 196 + n * 10, q), 4, 0.6); } }
    },
    open({ s, now }) {
      day(0.75); dawn(0.8); far(196, 0.6); ground(214, '#202b48'); const k = ramp(s, 0.4, 4); tomb(232, 214, 1.42, { shut: 0, glow: 0.35 + 0.65 * k }); three(96, 248, now, 1); for (const [x, y] of [[96, 248], [68, 256], [42, 246]]) gaze(x + 6, y - 6, 226, 190, WOMAN, k, 0.08, 0.92, 11);
    },
    cave({ s, now, p, B }) {
      cam(p, () => {
        g.fillStyle = '#1a2240'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 90; n++) { const [a, b, c, d] = RND[n + 100], x = L + a * (R - L), y = -80 + b * 280; path([[x, y], [x + 8 + c * 14, y - 5 - d * 5], [x + 24 + c * 14, y + 1]]); ink(STONE, 0.18, 0.8); } shape([[L, 50], [40, 30, 200, 36], [400, 30, R, 52]]); ink(STONE, 0.6, 1.4); g.fillStyle = '#262e4a'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, STONE, 0.8, 1.2); { const q = g.createLinearGradient(0, 112, 0, 214); q.addColorStop(0, 'rgba(190,150,116,0.9)'); q.addColorStop(1, 'rgba(250,216,150,1)'); box(6, 116, 60, 98, q, STONE, 1, 2.2); quad([[6, 214], [66, 214], [150, 270], [30, 270]], 'rgba(250,216,150,0.14)'); }
        box(104, 118, 172, 52, '#0d1328', STONE, 0.8, 1.5); quad([[96, 170], [284, 170], [292, 182], [88, 182]], '#4a5070', STONE, 1, 1.4); box(92, 182, 196, 32, '#343b58', STONE, 0.9, 1.2); const see = p.see; haze(186, 164, 90 * see + 1, 40 * see + 1, see, GOLD); cloths(190, 172, 1.04); if (see > 0.02) { g.setLineDash([5, 5]); ell(190, 158, 82, 9); ink(GOLD, see * (0.7 + 0.3 * Math.sin(now * 1.4)), 1.8); g.setLineDash([]); } // 石台空着，只有布
        const first = B.at.startsWith('看见'), a = first ? ramp(s, 1.4, 3.2) : 1, x = 340, y = 172; haze(x, y, 110 * a + 1, 90 * a + 1, 1.2 * a, HOLY); fade(a, () => { for (let n = 0; n < 11; n++) { const e = (n - 5) * 7.4, h = 44 - Math.abs(n - 5) * 5 + Math.sin(now * 0.9 + n * 1.9) * 4; for (let m = 0; m < 6; m++) { const y0 = lerp(-h, h, m / 6), y1 = lerp(-h, h, (m + 1) / 6); seg(x + e, y + y0, x + e, y + y1, HOLY, (n % 2 ? 0.75 : 0.45) * Math.sin(Math.PI * ((m + 0.5) / 6)), 1.2); } } haze(x, y, 44, 40, 1, HOLY); light(x, y, 12, HOLY, 1); }); // 白袍只用光的白和几道垂直的细光 if (see > 0.02) { gaze(326, 168, 246, 160, HOLY, see, 0.05, 0.95, 8); say(340, 166, Math.PI * 0.9, now, HOLY, see, 70, 14, 0.45); }
        const j = first ? Math.sin(now * 13) * 2.4 * ramp(s, 2.4, 3) * (1 - ramp(s, 5, 7) * 0.5) : 0; [[96, 236], [66, 246], [40, 234]].forEach(([u, v], n) => { const q = first ? ramp(s, n * 0.4, 1.6 + n * 0.4) : 1; wom(lerp(20, u, q) + j, v, 6.6); spice(lerp(20, u, q) + 12, v + 13, 0.8); });
      });
    },
    ahead({ s, now }) {
      day(0.75); dawn(0.4); hills(104, L, R, 1); g.fillStyle = '#22304e'; g.fillRect(L, 103, R - L, 500); shape([[214, 122], [262, 108, 326, 112], [400, 116, 392, 136], [350, 152, 276, 148], [212, 146, 214, 122]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.6); for (let n = 0; n < 5; n++) seg(244 + n * 24, 124 + (n % 3) * 8, 266 + n * 24, 124 + (n % 3) * 8, '176,214,252', 0.7, 1); for (const [x, y, z] of [[330, 108, 0.26], [354, 110, 0.32], [384, 112, 0.28]]) house(x, y, z, now, { stair: 0, lit: 1 }); at(300, 136, 0, () => { g.scale(0.24, 0.24); K.ship({ sail: 1 }); }); // 他要先到那边去；这句话是带给门徒的，彼得单独点了名
      const P = curve([40, 268], [180, 262], [120, 176], [246, 150]); road(P, 34, 8); const k = ramp(s, 0.4, 3.6), [gx, gy] = P(lerp(0.5, 0.97, k)); prints((q) => P(lerp(0.4, lerp(0.5, 0.94, k), q)), 1, GOLD, 1, 0.12); haze(gx, gy - 8, 60, 44, 1); gold(gx, gy - 7, now, 6.4); house(56, 226, 1.02, now, { stair: 0, lit: 0.7 }); const pk = ramp(s, 3.6, 6); [[98, 240], [112, 252], [78, 250], [128, 240], [60, 256], [96, 262], [142, 254]].forEach(([x, y]) => dis(x, y, 4.6, 0.8)); const px = 172, py = 246; haze(px, py, 44 * pk + 8, 34 * pk + 6, 1, PETER); peter(px, py, lerp(4.6, 8, pk), lerp(0.5, 1, pk)); ring(px, py, 15, HOLY, pk, 1.8); gaze(px + 6, py - 8, gx, gy, PETER, pk, 0.05, 0.92, 10);
    },
    flee({ s, now }) {
      day(0.7); dawn(0.5); far(186, 0.6); ground(200, '#202b48'); tomb(76, 204, 0.96, { shut: 0, glow: 0.8 }); const E = [[352, 222], [306, 248], [250, 226]], k = ramp(s, 0.4, 5.6); E.forEach(([ex, ey], n) => { const q = cl(k * 1.2 - n * 0.1), sh = Math.sin(now * 17 + n * 2) * 2.2, x = lerp(94, ex, q) + sh, y = lerp(212, ey, q) + Math.cos(now * 15 + n) * 1.4; prints((u) => [lerp(98, x - 10, u), lerp(222, y + 13, u)], q, WOMAN, 1, 0.07); wom(x, y, 6.8, 1 - ramp(s, 5, 7.4) * 0.5); for (const e of [-1, 1]) for (let m = 0; m < 2; m++) { const X = x + e * (14 + m * 6) + sh; shape([[X, y - 9], [X + e * 4, y - 4, X, y], [X - e * 4, y + 4, X, y + 9]]); ink(WOMAN, (0.8 - m * 0.3) * cl(q * 3), 1.6); } }); // 香料罐掉在地上；她们一路发抖，谁都没说
      at(150, 246, 0.12, () => { ell(0, 0, 15, 11); fill('#7a5236'); ink('240,200,150', 1, 1.5); box(12, -5, 9, 10, '#7a5236', '240,200,150', 1, 1.3); ell(22, 0, 3.4, 7.4); fill('#2a1a14'); ink('240,200,150', 1, 1.4); seg(-6, -9, -6, 9, '240,200,150', 0.6, 1.1); seg(3, -10, 3, 10, '240,200,150', 0.6, 1.1); }); for (let n = 0; n < 14; n++) { const [a, b] = RND[n + 33]; ell(178 + a * 40, 246 + b * 12, 2.6, 1.7); fill('#c08a4a'); } for (const [x, y, z] of [[300, 186, 0.5], [352, 184, 0.54], [400, 188, 0.6]]) house(x, y, z, now, { stair: 0, lit: 0.3 });
    },
    eastwest({ s, now }) {
      const k = ramp(s, 2.4, 8.6), sx = lerp(330, 60, k); day(0.55); dawn(0.4); sun(sx, 104 - Math.sin(k * Math.PI) * 66, 13, now, 1); hills(142, L, R, 1); g.fillStyle = '#1e2946'; g.fillRect(L, 141, R - L, 500); for (const [x, y, z] of [[-140, 190, 0.7], [-70, 184, 0.62], [10, 190, 0.74], [84, 182, 0.6], [150, 188, 0.7], [262, 184, 0.62], [330, 190, 0.74], [400, 184, 0.64], [480, 190, 0.7], [560, 184, 0.62]]) { const q = ramp(x, sx - 40, sx + 60); house(x, y, z, now, { stair: 0, lit: 0.1 + 0.9 * q }); if (q > 0) folk(x + 28 * z, y + 10, 4, q); } // 从东到西，一家一家亮过去
      const t = 1 - ramp(s, 3, 4.6) * 0.55; for (const [n, x, y] of [[0, 300, 240], [1, 324, 250], [2, 346, 238]]) { wom(x, y, 6, Math.min(1, t + 0.2)); if (n < 2) say(x, y, Math.PI, now + n, WOMAN, 1 - k, 40, 9, 0.5); } peter(238, 242, 7); [[212, 236], [190, 246], [218, 256], [168, 238], [150, 250], [196, 262]].forEach(([x, y], n) => dis(lerp(x, x - 60 - n * 26, k), y, 4.8)); { const P = []; for (let q = 0; q <= k; q += 0.03) P.push([lerp(400, -40, q), 222 + Math.sin(q * 10 + now) * 4]); if (P.length > 1) line(P, GOLD, 0.8, 2); }
    },
    mary({ s, now }) {
      day(0.65); dawn(0.9); far(156); ground(162, '#212c49'); tomb(338, 176, 0.62, { shut: 0, glow: 0.4 }); for (const [x, z] of [[24, 1.2], [84, 0.9], [270, 0.8]]) olive(x, 180, z, now); tufts(196, 70, now, 90); const k = ramp(s, 0.6, 3), x = 134, y = 226; haze(236, 214, 110 * k + 1, 80 * k + 1, k); gold(236, 214, now, 9.4, k); haze(x, y, 44, 34, 1, WOMAN); wom(x, y, 8); // 从前压着她的七个黑影，散开、淡掉
      for (let n = 0; n < 7; n++) { const q = ramp(s, 2.4 + n * 0.3, 5.4 + n * 0.3), t = Math.PI * (0.62 + n * 0.21), d = 36 + q * (56 + n * 6); fade((1 - q) * 0.95, () => shadow(x + Math.cos(t) * d, y + Math.sin(t) * d * 0.9)); } gaze(x + 10, y - 3, 222, 215, WOMAN, k, 0.05, 0.92, 8); rings(236, 214, k * 0.7, GOLD, 2, 18, now);
    },
    mourn({ s, now }) {
      room(now, { FY: 174, door: 40, open: 1 }); lamp(230, 108, now, 0.5, 1); seg(214, 114, 246, 114, WOOD, 1, 3); [[206, 214, 0], [234, 190, 1], [252, 208, 1], [296, 188, 1], [314, 206, 1], [352, 196, 1], [226, 244, 1], [276, 240, 1], [336, 238, 1], [368, 226, 1]].forEach(([x, y, n], i) => { (n ? dis : peter)(x, y, 5.6, 0.6); g.beginPath(); g.arc(x, y + 3, 11, Math.PI * 1.15, Math.PI * 1.85); ink(n ? PALE : PETER, 0.7, 1.5); for (let m = 0; m < 2; m++) { const q = (now * 0.5 + m / 2 + i * 0.17) % 1; ell(x + (m ? 4 : -4), y + 7 + q * 15, 1.6, 2.7); fill(`rgba(170,210,250,${1 - q})`); } }); const x = lerp(46, 118, ramp(s, 0.2, 2)), y = 222, k = ramp(s, 2, 3); haze(x, y, 50, 40, 1, WOMAN); wom(x, y, 7.8); for (let n = 0; n < 5; n++) { const q = (now * 0.26 + n / 5) % 1, u = lerp(14, 58, q); g.beginPath(); g.arc(x, y, u, -0.42, 0.42); ink(WOMAN, k * Math.sin(Math.PI * q), 2); } // 话传到他们跟前就停住了
    },
    form({ s, now }) {
      day(0.7); hills(118, L, R, 1); g.fillStyle = '#22304e'; g.fillRect(L, 117, R - L, 500); for (const [x, y, z] of [[322, 144, 0.4], [350, 148, 0.46], [384, 146, 0.42]]) house(x, y, z, now, { stair: 0, lit: 0.6 }); for (const [x, z] of [[60, 1], [250, 0.8]]) olive(x, 150, z, now); tufts(170, 100, now, 80); const P = curve([-60, 268], [110, 206], [210, 262], [344, 156]); road(P, 36, 10); const t = lerp(0.3, 0.5, ramp(s, 0, 7)), [x, y] = P(t), [u, v] = P(t - 0.09); dis(x, y - 6, 6.8); dis(u, v - 8, 6.8); const k = ramp(s, 1.6, 4), m = ramp(s, 4.4, 6.6), [a, b] = P(t + 0.1), c = '172,206,150'; haze(a, b - 10, 50 * k + 1, 40 * k + 1, k, c); one(a, b - 9, c, 8.4, k); ring(a, b - 9, 15, GOLD, m, 2); rings(a, b - 9, m * 0.8, GOLD, 2, 18, now); gaze(x + 6, y - 8, a, b - 9, LAMP, m, 0.1, 0.9, 4); // 走近的那一位换了样子，光不是金的；外面那一圈才是
    },
    rest({ s, now }) {
      sky(1); K.moon(60, 46, 0.8); far(120, 0.6); wall(148, 58, 500, 146, '#2b3554', 15); box(140, 50, 516, 9, '#4a5170', STONE, 1, 1.4); { box(186, 104, 62, 100, '#0c1224'); const q = g.createLinearGradient(0, 104, 0, 204); q.addColorStop(0, 'rgba(120,84,64,0.6)'); q.addColorStop(1, 'rgba(246,196,116,0.75)'); box(186, 104, 62, 100, q, STONE, 1, 2); } box(176, 94, 82, 11, '#5a4430', WOOD, 1, 1.3); box(296, 90, 40, 32, 'rgba(246,206,128,0.65)', STONE, 1, 1.8); ground(204, '#19213d'); for (const [x, y] of [[306, 112], [320, 108], [328, 114]]) dis(x, y, 4.4, 0.75); [[202, 190], [218, 182], [234, 190]].forEach(([x, y], n) => { const q = Math.sin(now * 2.6 + n) * 3 * ramp(s, 3.4, 4.4); dis(x + q, y, 5.6, 0.8); }); const t = ramp(s, 0, 2.6); for (let n = 0; n < 2; n++) { const x = lerp(-40, 146 - n * 32, t), y = 236 + n * 6; prints((q) => [lerp(-60, x - 10, q), y + 14], t, LAMP, 0.9, 0.08); dis(x, y, 7); say(x, y, -0.5, now * 1.2 + n, LAMP, ramp(s, 2.4, 3.2), 60, 12, 0.4); } { const q = ramp(s, 4, 6.4), w = lerp(0, 46, q); if (q > 0) quad([[186, 104], [186 + w, 108], [186 + w, 208], [186, 204]], '#4a3626', GOLD, 1, 1.4); } // 门慢慢掩上
    },
    eleven({ s, now }) {
      room(now, { FY: 150 }); lamp(70, 100, now, 1, 1.1); seg(54, 106, 86, 106, WOOD, 1, 3); lamp(330, 100, now, 1, 1.1); seg(314, 106, 346, 106, WOOD, 1, 3); quad([[84, 194], [316, 194], [334, 226], [66, 226]], '#4a3a30', GOLD, 1, 1.5); quad([[66, 226], [334, 226], [334, 232], [66, 232]], '#382a24', GOLD, 0.9, 1); for (const x of [120, 178, 236, 290]) flat(x, 209, 13); cup(150, 216, 0.6); cup(262, 216, 0.6); { ell(206, 204, 17, 5); fill('#5a4434'); ink('236,196,140', 1, 1.1); } const k = ramp(s, 1.2, 3), S = [[66, 184], [104, 176], [142, 172], [258, 172], [296, 176], [334, 184], [92, 250], [138, 256], [184, 258], [230, 258], [288, 254]]; S.forEach(([x, y], n) => { const back = Math.sin(ramp(s, 2, 3.4) * Math.PI) * 9; ell(x, y + 8, 17, 5); fill(['#5a3a48', '#3f4a6a', '#5a4a34'][n % 3]); ink('220,170,150', 0.8, 1); const Y = y + (y < 200 ? -back : back) + ramp(s, 4.6, 6.4) * 3, a = lerp(1, 0.66, ramp(s, 4.6, 6.4)); (n === 2 ? peter : dis)(x + (x < 200 ? -back : back), Y, 5.6, a); }); haze(200, 164, 160 * k + 1, 100 * k + 1, k); gold(200, 166, now, 10, k); for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; ell(200, 180, 24 + q * 160, 10 + q * 66); ink(GOLD, ramp(s, 3.6, 5) * 0.85 * (1 - q), 1.8); }
    },
    creation({ s, now }) {
      const k = ramp(s, 0.6, 8); day(lerp(0.3, 0.8, k)); dawn(0.4); hills(96, L, R, 1); g.fillStyle = '#24344f'; g.fillRect(L, 95, R - L, 500); shape([[-60, 96], [10, 40, 40, 44], [80, 52, 128, 96]]); g.closePath(); fill('#2c3a5c'); ink(STONE, 0.9, 1.4); shape([[258, 116], [300, 100, 420, 104], [R, 100], [R, 176], [420, 172, 320, 168], [254, 158, 258, 116]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.5); at(364, 128, 0, () => { g.scale(0.5, 0.5); K.ship({ sail: 1 }); }); // 不只是人：鸟、羊、鱼、树、田、海上的船
      const Q = (x, y) => { const d = Math.hypot((x - 176) / 420, (y - 226) / 210) * 0.8; return ramp(k, d, d + 0.16); }; for (const [x, y] of [[298, 150], [338, 158]]) { const q = Q(x, y); at(x, y - Math.abs(Math.sin(now * 1.3 + x)) * 9, -0.5, () => { shape([[-11, 0], [-2, -7, 8, 0], [14, -6], [13, 6], [8, 1], [-2, 7, -11, 0]]); g.closePath(); fill('#8ab4dc'); ink(q > 0.5 ? GOLD : PALE, 1, 1.3); }); } for (let n = 0; n < 6; n++) { const x = 130 + n * 32 + Math.sin(now * 0.3 + n) * 10, y = 40 + (n % 3) * 15, w = Math.sin(now * 5 + n) * 5, q = Q(x, y + 60); g.beginPath(); g.moveTo(x - 10, y - w); g.quadraticCurveTo(x - 4, y - 5, x, y); g.quadraticCurveTo(x + 4, y - 5, x + 10, y - w); ink(q > 0.5 ? GOLD : PALE, 0.95, 1.9); }
      for (const [x, z] of [[24, 1.2], [226, 0.9]]) { haze(x, 150, 40 * Q(x, 160) + 1, 40 * Q(x, 160) + 1, 0.8); olive(x, 176, z, now); } for (const [x, y, z] of [[56, 210, 0.7], [92, 222, 0.76], [24, 232, 0.8]]) { haze(x, y - 10, 30 * Q(x, y) + 1, 22 * Q(x, y) + 1, 0.9); sheep(x, y, z, x); } for (const [x, y, z] of [[290, 204, 0.6], [340, 200, 0.6], [396, 208, 0.66], [-70, 200, 0.6], [470, 206, 0.6]]) { house(x, y, z, now, { stair: 0, lit: Q(x, y) }); folk(x + 26 * z, y + 10, 4.4, 0.4 + 0.6 * Q(x, y)); } for (let n = 0; n < 24; n++) { const x = 276 + n * 6, q = Q(x, 246), w = Math.sin(now * 1.4 + n) * 2; seg(x, 256, x + w, 234, '222,190,112', 0.5 + 0.5 * q, 1.4); ell(x + w, 231, 1.8, 4.4); fill(`rgba(240,206,120,${0.4 + 0.6 * q})`); }
      haze(176, 226, 80, 50, 1); gold(176, 222, now, 9); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU, d = 1 + ramp(s, 2.4, 8.4) * 0.9; (n ? dis : peter)(176 + Math.cos(t) * 36 * d, 232 + Math.sin(t) * 14 * d, 4.6); }
    },
    water({ s, now }) {
      day(0.7); hills(112, L, R, 1); g.fillStyle = '#24344f'; g.fillRect(L, 111, R - L, 500); shape([[176, 112], [150, 160, 180, 196], [196, 236, 150, 320], [306, 320], [268, 238, 246, 194], [218, 152, 206, 112]]); g.closePath(); fill('#2f5a8e'); ink('176,214,252', 1, 1.6); for (let n = 0; n < 15; n++) { const [a] = RND[n + 9], y = 128 + ((n * 13 + now * 9) % 150), x = 200 + (a - 0.5) * (20 + (y - 112) * 0.3); seg(x - 8, y, x + 8, y + 1, '190,224,255', 0.6, 1.1); } olive(336, 172, 1, now); olive(30, 150, 0.8, now); for (let n = 0; n < 9; n++) { const u = ((s * 0.14 + n / 9) % 1), x = lerp(60, 356, u), inW = Math.max(0, 1 - Math.abs(u - 0.5) / 0.16), y = 212 + inW * 12 + (n % 2) * 9, d = ramp(u, 0.46, 0.62); if (inW > 0.2) { ell(x, y + 5, 15, 4.6); ink('220,240,255', inW, 1.6); } haze(x, y, 26 * d + 1, 22 * d + 1, d); one(x, y, d > 0.5 ? '255,226,160' : LAMP, 5.8 + d, 0.95); if (d > 0.1 && u < 0.8) for (let m = 0; m < 3; m++) { ell(x - 5 + m * 5, y + 9 + ((now * 0.7 + m * 0.3) % 1) * 10, 1.4, 2.3); fill('rgba(190,224,255,0.85)'); } } // 走下水去，从那边上来，光就暖了；左上角几点背过身走开
      const k = ramp(s, 2.4, 7.4); for (const [x, y] of [[96, 164], [76, 156], [112, 152]]) folk(lerp(x, x - 74, k), y - k * 14, 5, lerp(0.8, 0.3, k)); gold(214, 172, now, 7);
    },
    signs({ s, now }) {
      day(0.5); far(120); ground(126, '#212c49'); const on = (n) => ramp(s, 0.3 + n * 1.7, 1.7 + n * 1.7), Z = [[92, 180], [200, 164], [330, 176], [120, 248], [280, 248]]; Z.forEach(([x, y], n) => haze(x, y, 60 * on(n) + 1, 42 * on(n) + 1, on(n) * 0.9)); const big = ([x, y], f) => { g.save(); g.translate(x, y); g.scale(1.35, 1.35); g.translate(-x, -y); f(); g.restore(); }; big(Z[0], () => { const [x, y] = Z[0], k = on(0); dis(x, y, 7); fade(1 - k * 0.45, () => shadow(x - 17 - k * 14, y - 10 - k * 30, 1.4)); }); // 黑影离开
      big(Z[1], () => { const [x, y] = Z[1], k = on(1); dis(x, y, 7); ['120,206,190', '236,158,96', '226,150,190', '170,200,250', '222,206,120'].forEach((c, n) => say(x, y, -Math.PI * (0.14 + n * 0.18), now * 1.2 + n, c, k, 48, 11, 0.32)); }); // 新的语言
      big(Z[2], () => { const [x, y] = Z[2], k = on(2); dis(x, y - 14, 7); const P = []; for (let q = 0; q <= 1; q += 0.03) P.push([x - 34 + q * 66, y + 12 + Math.sin(q * 11 + now * 1.5) * 6 - q * 8 * k]); line(P, '30,50,40', 1, 7.4); line(P, '150,206,150', 1, 4); const [hx, hy] = P[P.length - 1]; ell(hx + 3, hy - 1, 6, 4); fill('#7ab486'); ink('210,240,200', 1, 1.1); ell(hx + 4, hy - 2, 1, 1); fill('#0c1224'); }); // 蛇
      big(Z[3], () => { const [x, y] = Z[3], k = on(3); dis(x - 18, y, 7); cup(x + 16, y + 12, 1); ell(x + 16, y - 9, 11, 3); fill('#4a6a3a'); g.beginPath(); g.ellipse(x - 18, y, 16, 17, 0, -1, 1); ink(GOLD, k, 2.4); }); // 致命的杯
      big(Z[4], () => { const [x, y] = Z[4], k = on(4); mat(x + 14, y + 10, 26, 1); folk(x + 14, lerp(y + 4, y - 12, k), lerp(4.6, 7, k), lerp(0.4, 1, k)); dis(x - 22, y - 4, 7); shape([[x - 14, y - 6], [x - 2, y - 18, x + 8, lerp(y, y - 12, k)]]); ink(GOLD, 0.9, 2.2); }); // 按手，病人起来
    },
    taken({ s, now }) {
      const k = ramp(s, 0.8, 6.6); day(lerp(0.6, 0.3, k)); hills(196, L, R, 1); g.fillStyle = '#1c2845'; g.fillRect(L, 195, R - L, 500); const sx = 150, sy = 34; haze(sx, sy, 230 * k + 1, 120 * k + 1, 1.2 * k, HOLY); fade(k, () => { light(sx, sy, 15, HOLY, 1); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU, q = n % 2 ? 44 : 60; seg(sx + Math.cos(t) * 23, sy + Math.sin(t) * 23, sx + Math.cos(t) * q, sy + Math.sin(t) * q, HOLY, 0.5, 1.3); } }); const x = lerp(200, 238, k), y = lerp(214, 52, k); for (let n = 0; n < 14; n++) { const q = n / 14; if (q < k - 0.04) light(lerp(200, 238, q) + Math.sin(q * 9) * 4, lerp(214, 52, q), 2.2, GOLD, 0.7); } haze(x, y, 90, 66, 1); fade(ramp(k, 0.5, 1), () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 11; n++) { const [a, b] = RND[r * 11 + n + 60], w = 36 + a * 18, cx = 200 + (n - 5) * 40, cy = 96 + r * 16 + b * 8; ell(cx, cy, w, w * 0.46); fill(r ? '#59628a' : '#8088a6'); ell(cx, cy, w, w * 0.46, 0, Math.PI * 1.05, Math.PI * 1.95); ink(HOLY, 0.95, 1.4); } }); gold(x, y, now, lerp(8, 11, k)); // 云上面：他坐在那片光的右边
      for (let n = 0; n < 11; n++) { const X = 90 + n * 22, Y = 238 + (n % 2) * 11; (n === 5 ? peter : dis)(X, Y, 5.4); }
    },
    last({ s, now }) {
      // 收住整部书：先是一小群人，一条条路走出去；走到哪里，哪里亮一盏灯，每一点旁边都有一点金；最后天亮了
      const k = ramp(s, 0.6, 9), d = ramp(s, 6.4, 12); sky(1 - d * 0.75); if (d > 0) { fade(d, () => day(0.8)); dawn(d); } haze(200, 104, 330 * d + 1, 130 * d + 1, 1.1 * d); if (d > 0) sun(200, lerp(130, 88, d), 17, now, d); hills(104, L, R, 1); hills(122, L, R, 0.7); g.fillStyle = '#182240'; g.fillRect(L, 121, R - L, 500);
      const E = [[-330, 178], [-210, 148], [-90, 206], [10, 152], [66, 206], [118, 140], [282, 140], [334, 206], [392, 152], [490, 206], [610, 148]], C = [200, 244], W = E.map(([x, y], n) => curve(C, [lerp(200, x, 0.3), 240 - (n % 3) * 8], [lerp(200, x, 0.72), y + 26], [x, y + 8])).map((P, n) => (q) => { const [x, y] = P(q), w = Math.sin(q * Math.PI); return [x + Math.sin(q * 8 + n * 1.7) * 13 * w, y + Math.cos(q * 7 + n * 2.3) * 8 * w]; }), T = (n) => cl(k * 1.12 - (n % 4) * 0.035, 0.02, 1); W.forEach((P, n) => { const pts = []; for (let q = 0; q <= T(n); q += 0.03) pts.push(P(q)); if (pts.length > 1) { line(pts, '108,98,104', 0.7, 5); line(pts, GOLD, 0.65, 1.4); } });
      for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 40], x = -380 + (n % 20) * 58 + a * 26, y = 136 + Math.floor(n / 20) * 46 + b * 16, z = 0.24 + (y - 130) * 0.0045, m = Math.min(...E.map(([u, v]) => Math.hypot((x - u) * 0.7, y - v))), q = ramp(k, 0.68 + m * 0.0025, 0.8 + m * 0.0025); if (Math.abs(x - 200) < 46 && y > 170) continue; house(x, y, z, now, { stair: 0, lit: 0.08 + 0.92 * q }); if (q > 0.02) folk(x + 30 * z, y + 5, 2.4 + z * 3, q); } W.forEach((P, n) => { const [x, y] = P(T(n)); haze(x, y, 26, 20, 0.9); (n === 5 ? peter : dis)(x - 4, y - 4, 5); light(x + 7, y - 7, 3.6, GOLD, ramp(k, 0.08, 0.3)); }); haze(200, 244, 60, 34, 0.9 * (1 - k * 0.4)); light(200, 244, 4.6, GOLD, 1); three(172, 254, now, 0.62, 0);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
