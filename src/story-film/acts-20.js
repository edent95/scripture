// 《使徒行传》第 20 章故事版的画面：绕道马其顿、三楼窗台上的年轻人、沿着海岸一站一站往南、在米利都向长老告别。
// 光色照第 1、15–19 章：保罗 橙，「我们」 蓝白，信的人 暖白，提摩太 淡绿。这一章另加：犹推古 嫩黄 EUTY，同行的七个人 各用一色 SEVEN。
// 犹推古：一点光从窗口落到地上，暗成空圈，再亮起来；不画身体。告别：光点靠近、泪落在石板上，脚下是船；不画抱在一起的样子。
// 豺狼只画一团没有边的暗烟和压低的草，不画眼睛。
// tower(K, A)：tall 三层楼的街屋（三楼一扇大窗）、upstairs 三楼的屋子、quay 码头
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, PAUL, RND, STONE, TIM, WOMAN, WOOD, scatter } from './acts-1.js';
import { PLACE, WARM, roadProps } from './acts-15.js';
import { ephesus } from './acts-19.js';

export const EUTY = '236,240,150', SEVEN = ['246,206,150', '176,216,150', '206,196,255', '246,180,170', TIM, '150,214,226', '236,190,226'];
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('走遍那一带', 'north', 8),
  b('设计要害他', 'plot', 7.5),
  b('在特罗亚等我们', 'ahead', 7.5),
  b('从腓立比开船', 'five', 8),
  b('一直讲到半夜', 'late', 7.5),
  b('里面有好些灯', 'lamps', 7),
  b('就从三楼掉了下去', 'fall', 8),
  b('他的命还在', 'life', 8),
  b('直到天亮', 'dawn', 7.5),
  b('把那孩子活着领走了', 'alive', 7),
  b('他自己要走陆路', 'foot', 8),
  b('来到米推利尼', 'isles', 8),
  b('不在以弗所停靠', 'past', 7.5),
  b('把教会的长老请来', 'send', 7.5),
  b('长老们来了', 'elders', 7),
  b('挨家挨户地教', 'houses', 8),
  b('被圣灵捆绑着', 'bound', 8),
  b('跑完我的路程', 'course', 7.5),
  b('都不会再见到他的面了', 'nomore', 7.5),
  b('对所有人的血', 'whole', 7.5),
  b('为整个羊群留心', 'flock', 7.5),
  b('凶恶的豺狼', 'wolves', 7.5),
  b('日夜不停地流着泪', 'years', 8),
  b('银子、金子或衣服', 'hands', 7.5),
  b('给比受更有福', 'give', 7.5),
  b('就跪下来', 'kneel', 7),
  b('大家都痛哭', 'weep', 7.5),
  b('送他上了船', 'ship', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const ROOM = scatter(24, 30, 372, 216, 262, 201, 21), ELD = [[96, 226], [118, 242], [146, 254], [80, 246], [66, 230], [300, 226], [282, 244], [254, 256], [320, 246], [336, 230], [200, 258]], CROWD = scatter(34, -60, 460, 208, 264, 203, 19);

export function tower(K, A) {
  const { g, at, ell, fill, ink, seg } = K, { box, haze, quad, wall } = A;
  /** 三层楼的街屋：三楼一扇大窗，平顶；外边一道靠墙的石梯。(x, y) 是右下角的地面 */
  const tall = (x, y, now, { lit = 1, k = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); wall(-150, -186, 150, 186, '#2b3657', 13); box(-157, -194, 164, 9, '#59607c', STONE, 1, 1.4); for (const v of [-62, -124]) { box(-152, v, 154, 4, '#46507a', STONE, 0.8, 0.9); } const w = (u, v, a, b2, q) => { box(u, v, a, b2, '#0b1226', STONE, 1, 1.4); if (q > 0) { haze(u + a / 2, v + b2 / 2, 46 * q, 40 * q, 0.7 * q); box(u + 1, v + 1, a - 2, b2 - 2, `rgba(255,216,140,${0.92 * q})`); } }; for (const u of [-136, -96]) w(u, -170, 24, 30, lit); w(-46, -172, 34, 38, lit); for (const [e, v, h] of [[-142, -170, 30], [-111, -170, 30], [-102, -170, 30], [-71, -170, 30], [-54, -172, 38], [-11, -172, 38]]) { box(e, v, 5, h, '#6a4c30', WOOD, 1, 1); } for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 13]; seg(-146 + a * 136, -8 - c * 170, -140 + a * 136, -9 - c * 170, STONE, 0.28, 1); } box(-50, -134, 42, 5, '#6a718c', STONE, 1, 1.1); for (const u of [-132, -44]) w(u, -106, 20, 26, 0.12 * lit); box(-98, -48, 30, 48, '#0b1226', STONE, 1, 1.4); box(-97, -47, 28, 47, `rgba(255,206,130,${0.5 * lit})`); });
  const quay = (pts, y0, q0, q1) => { quad(pts, '#2c3654', STONE, 0.95, 1.4); for (let n = 0; n < 4; n++) for (let q = q0; q < q1; q++) seg(q * 40 + (n % 2) * 20, y0 + n * 16, q * 40 + (n % 2) * 20, y0 + 13 + n * 16, STONE, 0.26, 0.8); };
  /** 一滴泪落到石板上，化成一小圈 */
  const tears = (pts, now, a = 1) => pts.forEach(([x, y], n) => { const q = (now * 0.45 + n * 0.37) % 1; if (q < 0.6) { const u = q / 0.6; ell(x + 5, y + 4 + u * 14, 1.4, 2.2); fill(`rgba(176,216,255,${a})`); } else { const u = (q - 0.6) / 0.4; g.beginPath(); g.ellipse(x + 5, y + 19, 2 + u * 7, 0.8 + u * 2.4, 0, 0, TAU); ink('176,216,255', a * (1 - u), 1); } });
  return { quay, tall, tears };
}

const sets = (K) => {
  const A = roadProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { H, along, atlas, box, cloth, curve, day, fade, far, flat, ground, haze, hollow, lamp, loaf, mat, merchant, olive, one, paul, paving, prints, quad, road, room, say, scroll, seaDay, shape, spot, tents, trail, wall, warm } = A;
  const T = tower(K, A), { quay, tall, tears } = T, E = ephesus(K, A);
  const night = (now) => { sky(1); far(150, 0.6); ground(156, '#161e39'); for (const [x, w] of [[300, 90], [392, 90], [500, 100], [610, 100]]) H.tileHouse(x, 208, w, 50, 0.25); for (const x of [-120, -230]) H.tileHouse(x, 208, 100, 54, 0.25); flat(208, '#1b2441'); };
  const up = (now) => { room(now, { FY: 196 }); box(258, 84, 62, 66, '#0a1022', STONE, 1, 2.4); g.save(); g.beginPath(); g.rect(260, 86, 58, 62); g.clip(); sky(1); g.restore(); box(252, 150, 74, 7, '#6a718c', STONE, 1, 1.3); };
  /** 米利都岸边：左边城，右边海，中间一片石板 */
  const shore = (now, d = 0.5) => { seaDay(now, { day: d, y: 166 }); H.portCity(-30, 184, 0.86, 0.7); shape([[L * 2, 186], [200, 186, 300, 198], [352, 210, 372, 236], [384, 270, 380, 320], [L * 2, 320]]); g.closePath(); fill('#262e4c'); ink(STONE, 0.9, 1.4); };
  return {
    north({ s, now }) {
      // 从以弗所过海往北，绕过马其顿，下到希腊；经过的城一处处亮
      const k = 0.02 + 0.98 * ramp(s, 0.2, 7.5), P = atlas({ lon: 24.6, lat: 39.4, z: 58 }), W = [PLACE.eph, [26.6, 38.6], PLACE.troas, [25.3, 40.4], PLACE.neap, PLACE.phil, PLACE.amph, PLACE.thess, PLACE.berea, [22.6, 39.5], [22.9, 38.6], PLACE.corinth].map(P), f = along(W); for (const [q, t] of [['eph', 0], ['troas', 0.26], ['phil', 0.5], ['thess', 0.66], ['berea', 0.72], ['corinth', 0.99]]) spot(P(PLACE[q]), t ? ramp(k, t - 0.03, t + 0.01) : 0.9, 1.3); trail(W, k, now, { who: [PAUL], r: 6.4 }); const [x, y] = f(k); if (k > 0.04 && k < 0.42) merchant(x, y + 9, 0.34, now, 1, -1);
    },
    plot({ s, now }) {
      // 船在等，码头的货堆后面藏着几点暗红；他停下，掉头走上岸边的路
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 3.8, 7); seaDay(now, { day: 0.2, y: 170 }); merchant(318, 200, 0.94, now, 0.1); quay([[L * 2, 208], [232, 208], [256, 222], [256, 330], [L * 2, 330]], 212, -11, 6); H.tileHouse(-70, 208, 110, 62, 0.4); H.tileHouse(-190, 208, 110, 62, 0.4); for (const [x, y] of [[190, 236], [214, 240], [202, 226]]) { box(x - 13, y - 12, 26, 14, '#3c4668', STONE, 1, 1.3); seg(x - 13, y - 5, x + 13, y - 5, STONE, 0.6, 1); } jar(170, 240, 26, 0.9); jar(232, 244, 24, 0.9); const r = 0.4 + 0.6 * ramp(s, 1.6, 3.4); for (const [x, y] of [[186, 214], [206, 210], [226, 220], [240, 228]]) one(x, y, FOE, 5.6, r, now + x); haze(212, 218, 60 * r, 34 * r, 0.7 * r, FOE); const X = lerp(lerp(-20, 112, k), -30, q); paul(X, 236, now, 8.6); for (const d of [18, 34]) one(X - d * (q > 0.1 ? -1 : 1), 242, LAMP, 5.4, 1, now + d); prints((e) => [lerp(112, -30, e), 254], q, PAUL, 1, 0.09);
    },
    ahead({ s, now }) {
      // 七点颜色不同的光先走一段，到海边的城门口停下来等
      const k = ramp(s, 0.2, 6), P = curve([-60, 262], [80, 268], [170, 226], [300, 222]); day(0.45); K.water(0, 6, 0.05, 158); shape([[L * 2, 178], [120, 176, 320, 184], [420, 190, 470, 214], [500, 250, 490, 320], [L * 2, 320]]); g.closePath(); fill('#1e2846'); ink(STONE, 0.8, 1.3); H.portCity(330, 208, 0.7, 0.8); merchant(560, 200, 0.6, now, 0.1); road((q) => (q < 0.3 ? [lerp(L - 40, -60, q / 0.3), 262] : P((q - 0.3) / 0.7)), 18, 11); for (const [x, y, z] of [[40, 220, 1.2], [110, 208, 1], [-60, 224, 1.3], [-180, 226, 1.3]]) olive(x, y, z, now); SEVEN.forEach((c, n) => { const u = cl(k * 1.2 - n * 0.045), [x, y] = P(u), e = ramp(u, 0.8, 1); one(lerp(x, 232 + (n % 4) * 24 + (n > 3 ? 12 : 0), e), lerp(y - 8, 226 + (n > 3 ? 18 : 0) + (n % 2) * 5, e), c, 6.4, u > 0 ? 1 : 0, now + n); }); paul(24, 250, now, 7); [[4, 244], [-14, 254]].forEach(([x, y]) => one(x, y, LAMP, 5.4, 1, now));
    },
    five({ s, now }) {
      // 从腓立比的港口到特罗亚，一共五个日头
      const k = ramp(s, 0.3, 7.4); seaDay(now, { day: 0.45, y: 178, far: 0.4 }); H.colony(-6, 190, 0.7, 0.7); H.portCity(410, 192, 0.7, 0.5 + 0.5 * ramp(k, 0.9, 1)); for (let n = 0; n < 5; n++) { const x = 80 + n * 60, on = ramp(k * 5, n, n + 0.7), y = 74 - Math.sin(((n + 0.5) / 5) * Math.PI) * 24; ell(x, y, 9, 9); ink('255,226,160', 0.5, 1.2); if (on > 0) { haze(x, y, 34 * on, 30 * on, on); light(x, y, 8 * on, '255,226,160', on); } } const X = lerp(70, 316, k); merchant(X, 218, 0.82, now, 1, 1); paul(X - 6, 203, now, 6.6); one(X + 10, 204, LAMP, 5.6, 1, now); for (let n = 0; n < 22 * k; n++) { ell(56 + n * 11, 236 + Math.sin(n) * 1.6, 1.8, 1.1); fill(`rgba(${GOLD},0.75)`); } if (k > 0.94) SEVEN.forEach((c, n) => one(366 + [0, 16, 7, 30, 22, 40, 48][n], [212, 206, 222, 216, 226, 208, 222][n], c, 4.4, ramp(k, 0.94, 1), now + n));
    },
    late({ s, now }) {
      // 席子上一张饼、一只碗；窗外的月亮从低处升到当中，他还在讲
      const k = ramp(s, 0.3, 7), q = ramp(s, 0.6, 2.4); up(now); g.save(); g.beginPath(); g.rect(260, 86, 58, 62); g.clip(); moon(lerp(262, 296, k), lerp(150, 106, k), 1, 1); g.restore(); lamp(110, 112, now, 1, 1.2); box(86, 118, 48, 5, '#5a4430', WOOD, 1, 1); mat(200, 258, 190); for (const e of [-1, 1]) loaf(200 + e * lerp(2, 13, q), 248, 13); A.bowl(244, 250, 0.9, 0.9); jar(150, 252, 24, 1); paul(170, 206, now, 8.8); for (const d of [0.25, Math.PI - 0.25]) say(170, 206, d, now, PAUL, 1, 110, 14, 0.6); ROOM.forEach(([x, y], n) => { if (Math.abs(x - 200) < 100 && y > 228) return; n % 5 === 2 ? one(x, y, WOMAN, 5, 1, now + n) : warm(x, y, 1, now + n, 5); });
    },
    lamps({ s, now }) {
      // 三楼的屋子：一盏一盏的灯都点上；窗台上坐着一点嫩黄的光
      const k = ramp(s, 0.2, 4.6); up(now); [[40, 70], [90, 92], [140, 66], [190, 90], [224, 60], [350, 78], [376, 110], [20, 118], [-60, 80], [-120, 104], [450, 84], [520, 108]].forEach(([x, y], n) => { const f = ramp(k, n * 0.075, n * 0.075 + 0.16); box(x - 15, y + 6, 30, 4, '#5a4430', WOOD, 1, 1); lamp(x, y, now + n, f, 1.1); haze(x, y - 8, 46 * f, 36 * f, 0.7 * f); }); paul(120, 214, now, 8.8); say(120, 214, 0, now, PAUL, 1, 90, 14, 0.6); { const z = ramp(s, 3, 7); one(lerp(276, 296, z), lerp(136, 142, z), EUTY, lerp(8.4, 6, z), lerp(1, 0.5, z), now); } ROOM.forEach(([x, y], n) => { if (Math.hypot(x - 120, y - 214) < 26) return; n % 5 === 2 ? one(x, y, WOMAN, 5, 1, now + n) : warm(x, y, 1, now + n, 5); });
    },
    fall({ s, now }) {
      // 街上：三楼窗口那点光一点点暗下去，滑出窗外，落到地上，成了一个空圈
      const z = ramp(s, 0.6, 3.6), f = cl((s - 3.8) / 0.9), y = lerp(88, 238, f * f), x = lerp(170, 206, f), d = ramp(s, 4.7, 6.4); night(now); tall(198, 212, now); if (d < 1) one(x, y, EUTY, lerp(8, 6.4, z), (1 - 0.45 * z) * (1 - d), now); if (d > 0) hollow(206, 238, 7, d); if (f > 0 && f < 1) for (let n = 1; n < 7; n++) { ell(lerp(170, x, 1 - n * 0.06), y - n * 9, 1.6, 2.6); fill(`rgba(${EUTY},${0.7 - n * 0.1})`); } const q = ramp(s, 5.2, 7.6); [[120, 222], [104, 238], [140, 246], [90, 226], [156, 230]].forEach(([u, v], n) => one(lerp(114, u + 24, ramp(q, n * 0.12, n * 0.12 + 0.5)), lerp(210, v, ramp(q, n * 0.12, n * 0.12 + 0.5)), LAMP, 5.4, ramp(q, n * 0.12, n * 0.12 + 0.1), now + n));
    },
    life({ s, now }) {
      // 他下楼来，靠到空圈旁边；圈里一点一点又亮起来
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3, 6.6); night(now); tall(198, 212, now); haze(232, 236, 120 * k, 60 * k, k, EUTY); if (k < 1) hollow(236, 238, 8, 1 - k); one(236, 238, EUTY, lerp(2, 8.4, k), k, now); for (const r of [16, 28]) ring(236, 238, r * k, EUTY, 0.5 * Math.sin(Math.PI * k), 1.2); paul(lerp(114, 214, t), lerp(208, 232, t), now, 9); say(214, 230, Math.PI, now, PAUL, k, 56, 12, 0.6); [[144, 222], [126, 240], [160, 250], [104, 228], [288, 226], [306, 244], [278, 254]].forEach(([x, y], n) => warm(x, y, k, now + n, 5.4));
    },
    dawn({ s, now }) {
      // 又上了楼，饼掰开；窗外由黑转成日出，他起身走向门口
      const k = ramp(s, 1.4, 5.8), q = ramp(s, 5.4, 7.2); room(now, { FY: 196, door: 40, open: lerp(0.1, 0.9, q) }); box(206, 66, 116, 84, '#0a1022', STONE, 1, 2.4); g.save(); g.beginPath(); g.rect(208, 68, 112, 80); g.clip(); sky(1 - k); if (k > 0) { const G = g.createLinearGradient(0, 68, 0, 148); G.addColorStop(0, `rgba(70,96,160,${k})`); G.addColorStop(1, `rgba(255,190,120,${k})`); g.fillStyle = G; g.fillRect(206, 66, 116, 84); light(268, lerp(166, 122, k), 11, '255,232,170', 1); } shape([[206, 140], [240, 128, 270, 138], [300, 146, 324, 134], [324, 152], [206, 152]]); g.closePath(); fill('#1a2646'); ink(STONE, 0.7, 1); g.restore(); box(200, 150, 128, 7, '#6a718c', STONE, 1, 1.3); haze(264, 180, 190 * k, 90 * k, 0.8 * k); mat(200, 258, 180); const c = ramp(s, 0.3, 1.4); for (const e of [-1, 1]) loaf(200 + e * lerp(2, 13, c), 248, 13); A.bowl(242, 250, 0.9, 0.9); jar(156, 252, 24, 1); paul(lerp(168, 64, q), lerp(210, 206, q), now, 8.8); ROOM.forEach(([x, y], n) => { if ((Math.abs(x - 200) < 96 && y > 228) || x < 96) return; warm(x, y, 1, now + n, 5); }); one(300, 214, EUTY, 6.8, 1, now);
    },
    alive({ s, now }) {
      // 早晨的街上，嫩黄的光走在当中，一群暖光陪着
      const k = ramp(s, 0.2, 6.6); day(0.75); far(146, 0.7); haze(330, 130, 160, 90, 0.8); ground(152, '#232d4c'); tall(110, 212, now, { lit: 0.2 }); for (const [x, w] of [[214, 110], [334, 110], [460, 110], [580, 110]]) H.tileHouse(x, 208, w, 62, 0.4); H.tileHouse(-120, 208, 110, 62, 0.4); H.tileHouse(-250, 208, 110, 62, 0.4); paving(208, '#2a3352'); const X = lerp(60, 280, k); haze(X, 236, 100, 40, 0.9, EUTY); one(X, 236, EUTY, 9, 1, now); [[-28, -8], [-40, 10], [-22, 18], [24, -10], [36, 8], [18, 20], [-60, -2], [54, -4], [-2, -18]].forEach(([d, e], n) => (n % 3 === 1 ? one(X + d, 236 + e, WOMAN, 5.4, 1, now + n) : warm(X + d, 236 + e, 1, now + n, 5.4))); for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1; ell(X - 50 + RND[n][0] * 100, 226 - q * 60, 1.4, 1.4); fill(`rgba(255,240,180,${Math.sin(Math.PI * q) * k})`); }
    },
    foot({ s, now }) {
      // 一个人走岬角上的陆路，船在底下绕着海岸走，两边朝同一个港
      const k = ramp(s, 0.2, 7.4), P = curve([-20, 184], [90, 110], [210, 130], [330, 188]); day(0.5); K.water(0, 6, 0.05, 150); shape([[L * 2, 190], [-60, 176, 0, 160], [40, 116, 96, 122], [130, 138, 176, 126], [230, 106, 270, 150], [286, 170, 310, 176], [360, 190, 420, 190], [520, 184, R * 2, 180], [R * 2, 206], [420, 206, 340, 208], [240, 212, 130, 214], [20, 216, L * 2, 214]]); g.closePath(); fill('#26314f'); ink(STONE, 0.9, 1.4); for (const [x, y, u, v] of [[70, 150, 50, 196], [140, 134, 132, 200], [220, 146, 236, 200], [280, 170, 300, 202]]) { shape([[x, y], [x + 6, (y + v) / 2, u, v]]); ink(STONE, 0.3, 1); } road(P, 7, 10); for (const [x, y, z] of [[60, 178, 0.8], [180, 164, 0.8], [256, 186, 0.8]]) olive(x, y, z, now); H.portCity(396, 200, 0.62, 0.5 + 0.5 * ramp(k, 0.9, 1)); g.save(); g.beginPath(); g.rect(L, 210, R - L, 120); g.clip(); K.water(0, 6, 0.09, 212); g.restore(); const [x, y] = P(k); prints(P, k, PAUL, 0.9, 0.05); paul(x, y - 8, now, 8); const X = lerp(20, 300, k); merchant(X, 250, 0.8, now, 1, 1); one(X - 8, 236, LAMP, 5.4, 1, now); one(X + 6, 236, TIM, 5.2, 1, now);
    },
    isles({ s, now }) {
      // 亚朔 → 米推利尼 → 基阿对面 → 撒摩 → 米利都
      const k = 0.02 + 0.98 * ramp(s, 0.2, 7.5), P = atlas({ lon: 26.6, lat: 38.5, z: 76 }), W = [PLACE.assos, [26.75, 39.35], PLACE.mity, [26.55, 38.75], [26.25, 38.35], [26.3, 37.95], PLACE.samos, PLACE.milet].map(P), f = along(W); for (const [q, t] of [['assos', 0], ['mity', 0.22], ['chios', 0.55], ['samos', 0.84], ['milet', 0.99]]) spot(P(PLACE[q]), t ? ramp(k, t - 0.04, t + 0.01) : 0.9, 1.2); trail(W, k, now, { who: [PAUL], r: 5.6 }); const [x, y] = f(k); merchant(x, y + 10, 0.4, now, 1, 1);
    },
    past({ s, now }) {
      // 以弗所的大庙和灯火从船边过去，船没有转进港，帆吃得满满的
      const k = ramp(s, 0.2, 7), o = k * 190; seaDay(now, { day: 0.36, y: 172, far: 0 }); g.save(); g.translate(150 - o, 0); hills(166, L, R * 2, 0.8); shape([[L * 2, 176], [0, 172, 360, 172], [R * 3, 176], [R * 3, 186], [300, 188, 0, 186], [L * 2, 184]]); g.closePath(); fill('#1e2846'); ink(STONE, 0.7, 1.2); H.colony(70, 176, 0.9, 0.9); E.bigTemple(230, 176, 0.46, 1); H.colony(-110, 176, 0.6, 0.6); for (const [x, y] of [[100, 182], [120, 184], [140, 181], [60, 184]]) one(x, y, WARM, 3.6, 1, now + x); g.restore(); merchant(lerp(150, 220, k), 232, 1.16, now, 1, 1); paul(lerp(142, 212, k), 212, now, 7.6); one(lerp(162, 232, k), 214, LAMP, 6, 1, now); for (let n = 0; n < 12; n++) { const q = (now * 0.5 + n * 0.21) % 1, y = 186 + RND[n][1] * 70, x = lerp(R, L, (q + RND[n][0]) % 1); seg(x, y, x + 34, y, '190,214,250', 0.5 * Math.sin(Math.PI * q), 1.2); }
    },
    send({ s, now }) {
      // 米利都到以弗所：一点光带着信往北跑，一群光跟着下来
      const k = ramp(s, 0.3, 3.4), q = ramp(s, 3.8, 7.2), P = atlas({ lon: 27.35, lat: 37.72, z: 230 }), M = P(PLACE.milet), F = P(PLACE.eph), f = curve(M, [M[0] + 90, M[1] - 30], [F[0] + 70, F[1] + 60], F); spot(M, 1, 2); spot(F, k > 0.95 ? 1 : 0.3, 2); for (let n = 0; n < 40; n++) { const [x, y] = f(n / 40); ell(x, y, 1.5, 1.3); fill('rgba(220,196,150,0.6)'); } paul(M[0] - 16, M[1] - 12, now, 7.6); if (k < 1) { const [x, y] = f(k); one(x, y - 6, LAMP, 6, 1, now); H.letter(x + 18, y - 16, 24, -0.2, 0.9); } if (q > 0) for (let n = 0; n < 9; n++) { const u = 1 - cl(q * 1.4 - n * 0.045), [x, y] = f(u); warm(x + ((n * 7) % 11) - 5 + (1 - u) * ((n % 3) - 1) * 16, y - 5 + ((n * 5) % 9) - 4 + (1 - u) * (n % 2) * 14, 1, now + n, 5.2); }
    },
    elders({ s, now }) {
      const k = ramp(s, 0.2, 5); shore(now, 0.5); merchant(470, 214, 0.8, now, 0.1); paul(200, 218, now, 9.4); ELD.forEach(([x, y], n) => { const f = ramp(s, n * 0.22, 2.6 + n * 0.22); warm(lerp(-60 - n * 14, x, f), lerp(216 + (n % 3) * 8, y, f), 1, now + n, 6); }); haze(200, 236, 130 * k, 40 * k, 0.8 * k); for (const d of [0.5, Math.PI - 0.5]) say(200, 218, d, now, PAUL, ramp(s, 4.6, 6), 60, 14, 0.6);
    },
    houses({ s, now }) {
      // 一家一家的门：他走到哪家，哪家就亮；石板上留下泪点
      const k = ramp(s, 0.3, 7.4); day(0.2); far(140, 0.7); ground(148, '#1a2341'); const D = [[-150, 90], [-40, 100], [66, 96], [170, 100], [278, 100], [386, 100], [500, 100], [610, 100]]; D.forEach(([x, w], n) => { const u = (x - 20) / 380, f = ramp(k, u - 0.02, u + 0.08) * (n > 1 && n < 6); n % 2 ? H.tileHouse(x, 206, w, 62, 0.15 + 0.85 * f) : (wall(x - w / 2, 142, w, 64, '#2b3657', 13), box(x - w / 2 - 5, 136, w + 10, 7, '#59607c', STONE, 1, 1.1)); H.door(x, 206, 28, 44, { open: f, glow: f }); if (f > 0) { haze(x, 200, 60 * f, 50 * f, 0.8 * f); [[-14, 218], [14, 220]].forEach(([d, y], m) => warm(x + d, y, 1, now + m, 5 * f)); } }); paving(206, '#232b48'); D.forEach(([x], n) => { if (n > 1 && n < 6) { const u = (x - 20) / 380, f = ramp(k, u - 0.02, u + 0.08); [[-14, 220], [14, 224], [0, 214]].forEach(([d, y], m) => { if (f > 0) warm(x + d, y, 1, now + m, 5 * f); }); } }); const X = lerp(0, 392, k); prints((e) => [lerp(0, 392, e), 256], k, PAUL, 1, 0.05); paul(X, 240, now, 8.6); tears([[X - 4, 240]], now); for (let n = 0; n < 9; n++) if (n / 9 < k) { ell(20 + n * 42, 250, 2, 1.1); fill('rgba(176,216,255,0.8)'); }
    },
    bound({ s, now }) {
      // 往耶路撒冷的路，一座座城门旁都挂着铁链；从上面来的光拉着他往前
      const k = ramp(s, 0.2, 7); day(0.16); far(150, 0.6); ground(158, '#1a2341'); const P = curve([-30, 262], [130, 268], [220, 214], [352, 190]); A.jerusalem(392, 184, 0.62, now, { lit: 0.8 }); road((q) => (q < 0.25 ? [lerp(L - 40, -30, q * 4), 262] : P((q - 0.25) / 0.75)), 24, 7); [[60, 226, 0.8, 0.26], [176, 208, 0.62, 0.52], [268, 192, 0.48, 0.76]].forEach(([x, y, z, u]) => { const f = ramp(k, u - 0.08, u + 0.04); A.gate(x, y, z, 0.4 + 0.5 * f); at(x + 62 * z, y - 42 * z, 0, () => { g.scale(z, z); H.wallRing(0, 0, 1); H.chain(0, 8, 30, 46, 10, { a: 0.35 + 0.65 * f }); }); haze(x + 74 * z, y - 20 * z, 40 * f, 34 * f, 0.8 * f, FOE); }); const [x, y] = P(k * 0.8); paul(x, y - 9, now, lerp(9, 7, k)); for (let n = 0; n < 16; n++) { const q = (now * 0.3 + n / 16) % 1, [u, v] = P(cl(k * 0.8 + 0.02 + q * 0.2)); light(u, v - 14 - RND[n][0] * 22, 1.7, GOLD, Math.sin(Math.PI * q)); }
    },
    course({ s, now }) {
      // 赛跑场：两边是石阶，沙道直通那头两根柱子；他一路跑过去
      const k = ramp(s, 0.3, 6.8); day(0.5); far(120, 0.7); haze(200, 118, 200 * k, 90 * k, k); ground(138, '#263a3c'); for (const e of [-1, 1]) { shape([[200 + e * 40, 138], [200 + e * 90, 104, 200 + e * 190, 96], [200 + e * 400, 84, 200 + e * 660, 60], [200 + e * 660, 330], [200 + e * 420, 330], [200 + e * 180, 200, 200 + e * 40, 138]]); g.closePath(); fill('#223438'); ink('150,190,170', 0.7, 1.3); for (let n = 0; n < 34; n++) { const u = Math.sqrt((n + 1) / 34), x = 200 + e * (70 + u * 330), y = lerp(118, 96, u) + RND[n][0] * lerp(12, 96, u); warm(x, y, k, now + n, lerp(2.2, 5, u)); } } shape([[172, 138], [140, 190, 20, 260], [-60, 300, -160, 330], [560, 330], [440, 290, 380, 260], [262, 190, 228, 138]]); g.closePath(); fill('#5a4a3a'); ink('236,206,160', 1, 1.4); for (let n = 0; n < 60; n++) { const [a, c] = RND[n + 7], v = c * c, y = lerp(146, 282, v); ell(200 + (a - 0.5) * lerp(40, 460, v), y, lerp(0.8, 2.6, v), lerp(0.5, 1.4, v)); fill('rgba(236,206,160,0.35)'); } for (const e of [-1, 1]) { box(200 + e * 26 - 3, 92, 6, 48, '#7a86ac', STONE, 1, 1.2); box(200 + e * 26 - 5, 88, 10, 5, '#8a96bc', STONE, 1, 1); } light(200, 128, 5 + 3 * k, GOLD, 1); const Y = lerp(256, 146, 1 - (1 - k) * (1 - k)), z = lerp(1, 0.55, k); prints((e) => [200, lerp(264, 150, 1 - (1 - e) * (1 - e))], k, PAUL, 1.2, 0.05); paul(200, Y - Math.abs(Math.sin(now * 8)) * 2.4 * (k < 0.99), now, 10 * z); if (k < 0.98) for (let n = 0; n < 6; n++) { ell(200 + (RND[n][0] - 0.5) * 24, Y + 12 + RND[n][1] * 10, 1.6, 1); fill('rgba(226,200,160,0.7)'); }
    },
    nomore({ s, now }) {
      // 岸上十来点光望着海；一点橙光往天边去，越来越小，只留一道水痕
      const k = ramp(s, 0.4, 7); seaDay(now, { day: lerp(0.6, 0.12, k), y: 140, far: 0 }); haze(300, 140, 160, 50, 0.9 * (1 - k * 0.5)); shape([[L * 2, 220], [60, 212, 170, 222], [280, 236, 330, 268], [340, 300, 330, 330], [L * 2, 330]]); g.closePath(); fill('#262e4c'); ink(STONE, 0.9, 1.4); const X = lerp(230, 304, k), Y = lerp(204, 142, k), z = lerp(0.8, 0.1, k); if (z > 0.13) merchant(X, Y, z, now, 1, 1); one(X, Y - 14 * z, PAUL, lerp(7, 1.6, k), 1, now); for (let n = 0; n < 26 * k; n++) { const u = n / 26; ell(lerp(230, 304, u), lerp(212, 144, u), lerp(3, 0.8, u), lerp(1.2, 0.5, u)); fill(`rgba(${GOLD},0.7)`); } ELD.forEach(([x, y], n) => warm(20 + x * 0.6 + (n % 2) * 8, 232 + (y - 226) * 0.8, 1 - 0.6 * k, now + n, 5.8));
    },
    whole({ s, now }) {
      // 书卷从头摊到尾，没有留下一段卷着的
      const k = ramp(s, 0.4, 7); shore(now, 0.45); haze(200, 236, 240 * k, 60 * k, 0.8 * k); scroll(196, 238, lerp(40, 330, k), 44, 1, 1, Math.max(1, Math.round(lerp(1, 11, k)))); paul(150, 196, now, 9); H.table(262, 206, 40, 14); jar(262, 205, 26, 1); [[40, 200], [62, 196], [86, 202], [320, 202], [344, 198], [16, 206], [110, 196]].forEach(([x, y], n) => warm(x, y, 1, now + n, 5.4));
    },
    flock({ s, now }) {
      // 草地上一群羊散着，长老的光站到四边；羊慢慢聚拢安静
      const k = ramp(s, 0.4, 6); day(0.5); hills(150, L - 100, R + 100, 0.8); ground(160, '#22334a'); for (const [x, y, z] of [[20, 196, 1.2], [386, 194, 1.2], [-110, 206, 1.3], [500, 204, 1.3]]) olive(x, y, z, now); haze(204, 226, 160 * k, 50 * k, 0.8 * k); [[110, 206, 0.52], [160, 226, 0.62], [214, 208, 0.52], [262, 228, 0.62], [310, 210, 0.52], [186, 250, 0.72], [240, 254, 0.72], [130, 248, 0.7]].forEach(([x, y, z], n) => A.sheep(lerp(x + (x - 200) * 0.9, x, k), y, z, now + n)); [[64, 216], [58, 246], [348, 212], [352, 246], [200, 184], [120, 188], [286, 190]].forEach(([x, y], n) => warm(lerp(x + (x < 200 ? -60 : 60), x, k), y, 1, now + n, 6.6));
    },
    wolves({ s, now }) {
      // 夜里，草往两边压倒，暗烟从坡后逼近；羊挤到一处，有一点光自己弯着路引走几只
      const k = ramp(s, 0.3, 6.4), q = ramp(s, 3.4, 7); sky(1); hills(150, L - 100, R + 100, 0.7); ground(160, '#16213a'); for (const [x, y, z, n] of [[350, 196, 1.5, 1], [398, 222, 1.7, 2], [452, 200, 1.8, 3], [-10, 196, 1.4, 4]]) { const X = lerp(x + (x > 200 ? 120 : -120), x - (x > 200 ? 40 : -30), k); E.dark(X, y - 6, z * 0.7, now + n); at(X, y + 16, 0, () => { g.scale(x > 200 ? -1.25 : 1.25, 1.25); shape([[-34, 2], [-44, -2, -46, -10], [-36, -10, -28, -13], [-12, -18, 4, -14], [12, -14, 16, -17], [17, -23], [21, -17], [24, -22], [26, -15], [33, -11, 39, -8], [38, -4, 28, -4], [22, -2, 20, 4], [-30, 4, -34, 2]]); g.closePath(); fill('#120d1a'); ink('176,120,140', 0.85, 1.3); }); } for (let n = 0; n < 40; n++) { const x = -60 + n * 13.4, y = 214 + RND[n][1] * 46, d = x > 200 ? -1 : 1, w = ramp(Math.abs(x - 200), 90, 200) * k * 9; for (const e of [-3, 0, 3]) seg(x + e, y, x + e * 1.6 + d * w, y - 10 + w * 0.6, '120,170,140', 0.7, 1.1); } [[176, 222, 0.6], [214, 214, 0.56], [196, 246, 0.7], [240, 238, 0.64]].forEach(([x, y, z], n) => A.sheep(lerp(x + (x - 200) * 1.4, x, k), y, z, now + n)); [[140, 214, 0.52], [120, 240, 0.6]].forEach(([x, y, z], n) => A.sheep(lerp(x, x - 74, q), lerp(y, y + 8, q), z, now + n)); one(lerp(150, 24, q), 226, '206,150,170', 6.6, 1, now); path(Array.from({ length: 14 }, (_, n) => [lerp(150, 34, (n / 13) * q), 262 + Math.sin(n * 1.1) * 4])); ink('206,150,170', 0.8 * q, 1.6); for (const [x, y] of [[262, 204], [276, 232], [262, 256]]) warm(x, y, 1, now + x, 6.4);
    },
    years({ s, now }) {
      // 日头和月亮轮流过去，三年；一扇窗里的灯一直没灭，泪落在石板上
      const k = ramp(s, 0.2, 7.4), t = k * 6, n = Math.min(5, Math.floor(t)), u = k >= 1 ? 0.5 : t - n, sun = n % 2 === 0 && k < 1; sun ? day(0.2 + 0.6 * Math.sin(Math.PI * u)) : sky(1); const X = lerp(20, 380, u), Y = 92 - Math.sin(Math.PI * u) * 46; if (sun) { haze(X, Y, 80, 60, 1); light(X, Y, 11, '255,232,170', 1); } else moon(X, Y, 1, 1); far(146, 0.7); ground(154, '#1c2541'); H.tileHouse(200, 212, 190, 104, 0.4); haze(226, 176, 90, 60, 0.9); box(202, 156, 48, 36, 'rgba(255,220,140,0.95)', STONE, 1, 2); for (const e of [190, 250]) { box(e, 154, 12, 40, '#6a4c30', WOOD, 1, 1.2); for (let m = 1; m < 5; m++) seg(e + 2, 154 + m * 8, e + 10, 154 + m * 8, WOOD, 0.7, 0.9); } for (const [x, w] of [[30, 110], [370, 110], [-100, 110], [500, 110], [620, 110]]) H.tileHouse(x, 210, w, 60, 0.15); paving(212, '#232b48'); for (let m = 0; m < 3; m++) { const f = ramp(k, (m + 0.6) / 3, (m + 1) / 3); at(330 + m * 22, 254, 0, () => { ell(0, 0, 8, 5.6); fill(f > 0.5 ? '#c9a860' : '#2a3558'); ink(f > 0.5 ? GOLD : STONE, 1, 1.2); }); } const W = [[96, 236], [134, 250], [66, 250], [250, 244], [280, 234]]; paul(180, 236, now, 9); W.forEach(([x, y], m) => warm(x, y, ramp(k, m * 0.18, m * 0.18 + 0.2), now + m, 6)); tears([[180, 236], [174, 238]], now); say(180, 236, Math.PI, now, PAUL, 1, 40, 12, 0.5);
    },
    hands({ s, now }) {
      // 右边的银子、金子、叠好的衣服他没有碰；左边的针在帐棚布上一针一针缝
      const sew = ramp(s, 0.5, 7), ny = 84 + 72 * sew, w = Math.sin(now * 5) * 6 * (s < 7); room(now, { FY: 200 }); for (const x of [40, 196]) box(x - 3, 58, 6, 146, '#5a4030', WOOD, 1, 1.2); box(32, 60, 172, 7, '#6a4c30', WOOD, 1, 1.2); tents.goat(118, 68, 148, 96, { sew, n: 4 }); seg(112 + w, ny - 2, 128 + w, ny - 9, '246,226,196', 1, 2); haze(120 + w, ny, 40, 30, 0.7, PAUL); paul(142, 196, now, 9); tents.needleKit(92, 240, 1.5); lamp(238, 104, now, 1, 1.1); box(214, 110, 48, 5, '#5a4430', WOOD, 1, 1); H.table(316, 236, 130, 26); for (const [x, c, l] of [[274, '#8a96b4', '232,238,250'], [306, '#a9803c', GOLD]]) for (let n = 0; n < 9; n++) { const row = n < 4 ? 0 : n < 7 ? 1 : 2; ell(x - 11 + (n - [0, 4, 7][row]) * 8 + row * 4, 234 - row * 4.6, 5.2, 2.5); fill(c); ink(l, 0.9, 1); } cloth(350, 235, 0.7, 2); for (let n = 0; n < 9; n++) seg(262 + n * 12, 212, 268 + n * 12, 212, STONE, 0.28 * sew, 1); [[200, 250], [222, 242], [240, 254]].forEach(([x, y], n) => warm(x, y, sew, now + n, 5.6));
    },
    give({ s, now }) {
      // 一篮饼从他这边递过去；接的人亮了，给的人更亮
      const k = ramp(s, 0.4, 3.6), q = ramp(s, 3, 6.6); shore(now, 0.55); haze(140, 226, 170 * q, 80 * q, 1.2 * q); haze(286, 236, 70 * q, 36 * q, 0.7 * q); paul(130, 226, now, lerp(8, 11, q)); const X = lerp(160, 254, k), Y = 246 - Math.sin(Math.PI * k) * 12; for (const [d, v] of [[-10, -8], [2, -9], [13, -8], [-3, -15], [8, -15]]) loaf(X + d, Y + v, 7); shape([[X - 22, Y - 6], [X - 18, Y + 10, X, Y + 11], [X + 18, Y + 10, X + 22, Y - 6]]); g.closePath(); fill('#6a4c30'); ink('240,196,140', 1, 1.5); for (let n = -3; n < 4; n++) seg(X + n * 6, Y - 5, X + n * 5, Y + 9, '240,196,140', 0.55, 1); seg(X - 22, Y + 1, X + 22, Y + 1, '240,196,140', 0.55, 1); [[290, 230], [310, 246], [328, 228], [286, 254]].forEach(([x, y], n) => { warm(x, y, q, now + n, lerp(4, 5.6, q)); }); [[60, 230], [82, 244], [40, 246], [96, 224]].forEach(([x, y], n) => warm(x, y, 1, now + n, 5.6));
    },
    kneel({ s, now }) {
      // 众光一起低下去，贴近石板；光点从他们当中往上升
      const k = ramp(s, 0.6, 3), q = ramp(s, 2.6, 6); shore(now, 0.36); merchant(470, 214, 0.8, now, 0.1); haze(196, 150, 200 * q, 130 * q, 0.9 * q); paul(200, lerp(208, 236, k), now, 9.4); ELD.forEach(([x, y], n) => warm(x, lerp(y - 18, 236 + (y - 226) * 0.7, k), 1, now + n, 6)); for (let n = 0; n < 40; n++) { const [a, c] = RND[n + 12], t = (now * 0.16 + c) % 1; light(lerp(90 + a * 220, 200 + (a - 0.5) * 90, t), lerp(232, 24, t), 1.8, GOLD, q * Math.sin(Math.PI * t)); }
    },
    weep({ s, now }) {
      // 光点从四周一个个靠近他，泪一滴滴落在石板上；身后船桅已经立好
      const k = ramp(s, 0.4, 5); shore(now, 0.3); merchant(330, 206, 1, now, 0.1); haze(180, 234, 110 * k, 50 * k, 0.9 * k, '150,196,255'); paul(180, 230, now, 9.4); const P = ELD.map(([x, y], n) => { const a = n * 2.1 + ((n * 5) % 7) * 0.31, r = 24 + ((n * 7) % 11) * 4.6; return [lerp(x - 20, 180 + Math.cos(a) * r * 1.35, ramp(k, n * 0.05, n * 0.05 + 0.5)), lerp(y, 234 + Math.sin(a) * r * 0.55, ramp(k, n * 0.05, n * 0.05 + 0.5))]; }); P.forEach(([x, y], n) => warm(x, y, 1, now + n, 5.8)); tears([...P, [180, 230]], now, k); P.forEach(([x], n) => { if (n / 11 < k) { ell(x + 7, 258 + (n % 3) * 3, 2.6, 1.2); fill('rgba(176,216,255,0.7)'); } });
    },
    ship({ s, now }) {
      // 一路送到船边：他上了船，帆升起来，岸上的光停在水边
      const k = ramp(s, 0.2, 3), q = ramp(s, 3.6, 7.8); seaDay(now, { day: 0.4, y: 160 }); H.portCity(-60, 180, 0.7, 0.6); quay([[L * 2, 214], [206, 214], [228, 228], [228, 330], [L * 2, 330]], 218, -11, 5); const X = lerp(284, 322, q), Y = lerp(216, 206, q), z = lerp(1.2, 1, q); if (q < 0.2) quad([[206, 216], [252, 206], [252, 210], [206, 221]], '#6a4c30', WOOD, 1 - q * 4, 1.2); merchant(X, Y, z, now, lerp(0.1, 1, q), 1); paul(lerp(40, X - 10, k), lerp(236, Y - 20 * z, ramp(k, 0.7, 1)), now, 8.4); [LAMP, TIM].forEach((c, n) => one(lerp(16 - n * 18, X + 8 + n * 14, k), lerp(240, Y - 19 * z, ramp(k, 0.7, 1)), c, 5.4, 1, now)); ELD.forEach(([x, y], n) => { const u = 44 + RND[n + 3][0] * 60 + (n % 3) * 34, v = 228 + ((n * 0.618) % 1) * 34; warm(lerp(u - 130, u, k), v, 1, now + n, 5.8); }); tears([[60, 232], [112, 236], [170, 232]], now, k); for (let n = 0; n < 12 * q; n++) { ell(238 + n * 5, 244 - n * 1.4, 2, 1); fill(`rgba(${GOLD},0.75)`); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
