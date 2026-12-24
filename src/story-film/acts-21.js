// 《使徒行传》第 21 章故事版的画面：推罗的海滩、腓利的家和那条腰带、去见雅各、圣殿里的喊声、营房的台阶。
// 光色照第 1、15–20 章：腓利 天蓝，他四个女儿 粉，雅各 浅橄榄。这一章另加：亚迦布 黄绿 AGABUS，特罗非摩 粉紫 TROPH，罗马兵 红。
// 腰带：一条布带平放在地上，慢慢围成一个环；环里空着，不绕在光上。两条铁链一边一条，从兵那里拉到他身旁，不绕在光上。
// citadel(K, A)：belt 腰带、fort 圣殿角上的营房和石阶（stepAt(t) 石阶上的一点）、troop 一队兵
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, PAUL, PHAR, PHILIP, RND, STONE, TIM, WOMAN, WOOD, scatter } from './acts-1.js';
import { JAMES, PLACE, WARM, roadProps } from './acts-15.js';
import { corinth } from './acts-18.js';
import { tower } from './acts-20.js';

export const AGABUS = '200,226,110', TROPH = '236,170,226';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('一直驶到哥士', 'sail', 8),
  b('望见了塞浦路斯', 'cyprus', 7.5),
  b('他们借着圣灵对保罗说', 'tyre', 7.5),
  b('在海滩上跪下祷告', 'beach', 8.5),
  b('进了腓利的家', 'philip', 7.5),
  b('四个没出嫁的女儿', 'four', 7),
  b('拿起保罗的腰带', 'belt', 8),
  b('和当地的人一起劝保罗', 'plead', 7),
  b('准备好被捆绑', 'ready', 7.5),
  b('愿主的旨意成就', 'done', 7),
  b('收拾好行装', 'road', 8),
  b('高高兴兴地接待我们', 'welcome', 7),
  b('一件一件地讲出来', 'james', 8.5),
  b('犹太人当中信了的有好几万', 'many', 7.5),
  b('离弃摩西', 'rumour', 7.5),
  b('有四个人，身上有愿要还', 'vow', 8),
  b('已经写信把决定告诉了那些人', 'letter', 7.5),
  b('行了洁净的礼，进了圣殿', 'temple', 8),
  b('下手抓住他', 'seized', 7.5),
  b('以弗所人特罗非摩', 'troph', 7.5),
  b('殿门立刻关上了', 'shut', 7.5),
  b('他立刻带着士兵和百夫长跑下去', 'troops', 8),
  b('用两条铁链把他锁上', 'chains', 8),
  b('把保罗抬起来', 'carried', 7.5),
  b('我可以对你说句话吗', 'ask', 6.5),
  b('四千个刺客', 'rebels', 7.5),
  b('基利家的大数人', 'tarsus', 7.5),
  b('大家都静了下来', 'silence', 9),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const HALL = scatter(20, 20, 384, 222, 262, 211, 23), MASS = scatter(70, -260, 660, 206, 266, 213, 19), WIDE = scatter(110, -400, 800, 176, 266, 215, 19), PUSH = scatter(40, -40, 250, 214, 264, 217, 18);
const FAMILY = [[64, 226, 0, 5.8], [82, 236, 1, 5.4], [74, 246, 0, 3.4], [106, 228, 0, 5.8], [122, 240, 1, 5.4], [112, 250, 1, 3.2], [98, 246, 0, 3.4], [40, 238, 1, 5.4], [30, 250, 0, 3.4], [146, 230, 1, 5.4], [152, 246, 0, 5.6], [138, 252, 0, 3.2]];

export function citadel(K, A) {
  const { g, at, ell, fill, ink, path, seg } = K, { box, day, far, ground, haze, one, paving, shape, wall } = A;
  /** 一条布腰带：k 0 直直地摊着，1 围成一个环。环里空着 */
  const belt = (x, y, z, k) => at(x, y, 0, () => { g.scale(z, z); const P = Array.from({ length: 49 }, (_, n) => { const t = n / 48, a = -Math.PI / 2 + 0.24 + t * (TAU - 0.48) * 1.02; return [lerp(-92 + 184 * t, Math.cos(a) * 46, k), lerp(Math.sin(t * 9) * 4, Math.sin(a) * 17, k)]; }); path(P); ink('70,40,28', 1, 11); path(P); ink('176,112,72', 1, 8.4); path(P.map(([u, v]) => [u, v - 2.2])); ink('240,196,140', 0.75, 1.1); path(P.map(([u, v]) => [u, v + 2.2])); ink('240,196,140', 0.75, 1.1); for (const n of [4, 12, 20, 28, 36, 44]) { ell(P[n][0], P[n][1], 1.5, 1.3); fill('rgba(250,220,170,1)'); } if (k > 0.6) A.fade((k - 0.6) * 2.5, () => { for (const [e, r] of [[-1, 0.5], [1, -0.4]]) at(e * 5, -18, r, () => { box(e > 0 ? 0 : -22, -3.4, 22, 6.8, '#a0663f', '240,196,140', 1, 1.1); for (const m of [0, 2, 4]) seg(e * 22, -2 + m, e * 27, -2.6 + m * 1.2, '240,196,140', 0.9, 1); }); ell(0, -18, 7, 5.4); fill('#a0663f'); ink('240,196,140', 1, 1.2); }); });
  const stepAt = (t) => [lerp(196, 306, t), lerp(236, 148, t)];
  /** 圣殿院子角上的营房：方塔高墙，一道长石阶下到院子里 */
  const fort = (now, d = 0.5, { door = 1, temple = 1 } = {}) => { day(d); far(140, 0.6); ground(148, '#1d2643'); A.colonnade(L, 200, 168, 52, 30); if (temple) A.temple(40, 176, 0.62, now, { door: 0, smoke: 0.4, glow: 0.6 }); wall(280, 60, 560, 146, '#2d3859', 15); box(274, 52, 560, 9, '#59607c', STONE, 1, 1.3); for (const x of [270, 420, 560]) { wall(x, 34, 46, 172, '#364264', 14); box(x - 5, 26, 56, 9, '#59607c', STONE, 1, 1.3); box(x + 19, 62, 8, 20, '#0a1022', STONE, 0.9, 1); } box(324, 98, 36, 50, '#0a0f1f', STONE, 1, 1.6); box(325, 99, 34, 49, `rgba(250,190,120,${0.75 * door})`); if (door) haze(342, 124, 60 * door, 50 * door, 0.8 * door); paving(206, '#262e4c'); shape([[186, 244], [300, 150], [368, 150], [368, 244]]); g.closePath(); fill('#333e62'); ink(STONE, 1, 1.4); for (let n = 0; n < 11; n++) { const [x, y] = stepAt(n / 10); box(x - 6, y, 374 - x, 9.6, n % 2 ? '#3d496f' : '#46527a', STONE, 0.85, 1); } };
  const troop = (pts, now, a = 1) => pts.forEach(([x, y], n) => { seg(x + 9, y + 11, x + 12, y - 26, '222,176,124', a, 2); shape([[x + 9.4, y - 25], [x + 9, y - 32, x + 12.6, y - 37], [x + 15.4, y - 31, x + 14.4, y - 25]]); g.closePath(); fill('#a8b2cc'); ink('232,238,255', a, 1); one(x, y, FOE, 5.6, a, now + n); });
  /** 镜头推近 */
  const zoom = (x, y, z, f) => { g.save(); g.translate(200, 146); g.scale(z, z); g.translate(-x, -y); f(); g.restore(); };
  return { belt, fort, stepAt, troop, zoom };
}

const sets = (K) => {
  const A = roadProps(K), { g, at, ell, fill, hills, ink, jar, light, path, seg, sky, water } = K;
  const { H, along, atlas, box, breath, curve, day, fade, far, flat, ground, haze, house, jerusalem, lamp, mat, merchant, olive, one, paul, paving, prints, quad, road, room, say, scroll, seaDay, shape, spot, trail, wall, warm } = A;
  const C = citadel(K, A), { belt, fort, stepAt, troop, zoom } = C, { quay, tears } = tower(K, A), { lock, shears } = corinth(K, A);
  const we = (x, y, now) => { one(x, y, LAMP, 5.6, 1, now); one(x + 14, y + 8, TIM, 5.2, 1, now); };
  /** 腓利家的院子：左边是屋，右边院门通往大路 */
  const yard = (now, d, gate = 1) => { day(d); far(140, 0.7); ground(148, '#1c2541'); wall(150, 132, 700, 72, '#2a3556', 14); box(146, 124, 700, 9, '#59607c', STONE, 1, 1.2); box(318, 136, 44, 70, '#0b1226', STONE, 1, 1.6); box(319, 137, 42, 69, `rgba(150,130,150,${0.5 * gate})`); house(60, 206, 1.5, now, { lit: 0.8 }); house(-160, 206, 1.4, now, { lit: 0.5 }); olive(236, 204, 1.6, now); jar(276, 206, 26, 0.9); flat(206, '#232b48'); };
  return {
    sail({ s, now }) {
      // 哥士、罗底、帕大喇，在那里换了一条大船
      const k = 0.02 + 0.98 * ramp(s, 0.2, 6.2), P = atlas({ lon: 28.3, lat: 36.9, z: 98 }), W = [PLACE.milet, [27.05, 37.2], PLACE.cos, [27.5, 36.5], PLACE.rhodes, [28.8, 36.1], PLACE.patara].map(P), f = along(W); for (const [q, t] of [['milet', 0], ['cos', 0.3], ['rhodes', 0.68], ['patara', 0.99]]) spot(P(PLACE[q]), t ? ramp(k, t - 0.04, t + 0.01) : 0.9, 1.4); trail(W, k, now, { who: [PAUL], r: 5.8 }); const [x, y] = f(k); merchant(x, y + 12, 0.44, now, 1, 1); const [px, py] = P(PLACE.patara); fade(ramp(s, 5.6, 7), () => merchant(px + 34, py + 44, 0.86, now, 1, 1));
    },
    cyprus({ s, now }) {
      // 海面上，左边一座大岛慢慢退过去，船一直往前
      const k = ramp(s, 0.2, 7), o = k * 230; seaDay(now, { day: 0.5, y: 172, far: 0 }); g.save(); g.translate(150 - o, 0); shape([[-140, 174], [-90, 150, -40, 146], [10, 104, 56, 112], [110, 126, 150, 122], [220, 136, 300, 170], [330, 174, 330, 184], [100, 188, -140, 182]]); g.closePath(); fill('#22304f'); ink(STONE, 0.9, 1.4); for (const [x, y] of [[-20, 156], [40, 136], [90, 144], [160, 146]]) seg(x, y, x - 8, y + 22, STONE, 0.35, 1); H.portCity(-30, 182, 0.36, 0.8); H.colony(170, 180, 0.4, 0.8); g.restore(); merchant(lerp(150, 230, k), 232, 1.2, now, 1, 1); paul(lerp(142, 222, k), 210, now, 7.6); we(lerp(160, 240, k), 206, now); for (let n = 0; n < 10; n++) { ell(lerp(130, 210, k) - 40 - n * 14, 246 + Math.sin(n + now) * 1.6, 5, 1.2); fill(`rgba(200,224,255,${0.5 - n * 0.045})`); }
    },
    tyre({ s, now }) {
      // 码头卸着货；一群光围住他，风从上面来，右边往南的路上压着一团暗
      const k = ramp(s, 0.6, 4.4), q = ramp(s, 0.2, 6); seaDay(now, { day: 0.36, y: 168 }); merchant(66, 196, 0.98, now, 0.1); quay([[L * 2, 208], [R * 2, 208], [R * 2, 330], [L * 2, 330]], 212, -14, 26); H.portCity(300, 208, 0.8, 0.7); for (let n = 0; n < 6; n++) { const f = ramp(q, n * 0.14, n * 0.14 + 0.16), x = lerp(70, 20 + (n % 3) * 26, f), y = lerp(184, 236 - Math.floor(n / 3) * 15, f); if (n / 6 < q + 0.05) { box(x - 12, y - 12, 24, 14, '#5a4030', '240,196,140', 1, 1.2); seg(x - 12, y - 5, x + 12, y - 5, '240,196,140', 0.6, 1); } } haze(410, 232, 90, 60, 0.9, '60,16,34'); haze(470, 236, 90, 60, 0.9, '60,16,34'); breath(now, 0.8 * k, 220, 200, { w: 120, n: 9 }); paul(206, 234, now, 9); [[238, 222], [250, 236], [242, 252], [226, 212], [264, 226], [266, 246], [176, 222], [168, 244], [190, 256]].forEach(([x, y], n) => n % 3 === 1 ? one(lerp(x + 60, x, k), y, WOMAN, 5.4, 1, now + n) : warm(lerp(x + 60, x, k), y, 1, now + n, 5.6)); for (const y of [226, 244]) say(238, y, Math.PI, now + y, WARM, k, 34, 8, 0.6);
    },
    beach({ s, now }) {
      // 海滩上，大的小的光都低下来；祷告完了，船离岸，岸上的人往城里回去
      const k = ramp(s, 0.4, 2.2), up = ramp(s, 1.6, 3.4) * (1 - ramp(s, 5, 6)), q = ramp(s, 5.2, 8.2); seaDay(now, { day: 0.5, y: 160 }); H.portCity(-70, 182, 0.74, 0.7); shape([[L * 2, 196], [60, 194, 190, 206], [250, 216, 268, 240], [276, 262, 268, 330], [L * 2, 330]]); g.closePath(); fill('#4a4038'); ink('236,206,160', 0.9, 1.4); for (let n = 0; n < 50; n++) { ell(-200 + n * 9.2, 212 + RND[n][1] * 50, 1.3, 1); fill('rgba(236,206,160,0.4)'); } for (let n = 0; n < 3; n++) { const o = Math.sin(now * 0.9 + n) * 3; shape([[196 + n * 10 + o, 203 - n * 2], [256 + n * 10 + o, 212, 274 + n * 8 + o, 240], [282 + n * 8 + o, 262, 274 + n * 8 + o, 300]]); ink('200,224,255', 0.7 - n * 0.2, 1.3); } haze(140, 170, 190 * up, 110 * up, 0.9 * up); for (let n = 0; n < 30; n++) { const [a, c] = RND[n + 5], t = (now * 0.18 + c) % 1; light(40 + a * 170, lerp(228, 60, t), 1.7, GOLD, up * Math.sin(Math.PI * t)); } const X = lerp(330, 366, q), z = lerp(0.92, 0.74, q); merchant(X, 208, z, now, lerp(0.1, 1, q)); FAMILY.forEach(([x, y, w, r], n) => { const X2 = lerp(x, x - 100 - (n % 4) * 12, q), Y = lerp(y - 12 * (1 - k), y - 16 * q, q); w ? one(X2, Y, WOMAN, r, 1, now + n) : warm(X2, Y, 1, now + n, r); }); paul(lerp(186, X - 8, ramp(s, 5, 6.4)), lerp(lerp(222, 236, k), 194, ramp(s, 5, 6.4)), now, 8); one(lerp(206, X + 8, ramp(s, 5, 6.4)), lerp(lerp(226, 240, k), 195, ramp(s, 5, 6.4)), LAMP, 5.6, 1, now);
    },
    philip({ s, now }) {
      // 从多利买沿着海走到该撒利亚；天蓝的光开了门迎出来
      const t = ramp(s, 0.2, 5), k = ramp(s, 3.8, 6.4); day(0.45); water(0, 5, 0.05, 150); H.portCity(-90, 172, 0.6, 0.6); shape([[L * 2, 180], [100, 176, 240, 172], [420, 166, R * 2, 170], [R * 2, 330], [L * 2, 330]]); g.closePath(); fill('#1e2846'); ink(STONE, 0.8, 1.3); house(290, 212, 1.6, now, { lit: lerp(0.4, 1, k) }); house(470, 208, 1.2, now, { lit: 0.6 }); house(610, 208, 1.2, now, { lit: 0.6 }); for (const [x, y, z] of [[60, 206, 1.1], [130, 200, 1], [-60, 214, 1.2]]) olive(x, y, z, now); const P = curve([-80, 262], [60, 262], [140, 240], [218, 232]); road((q) => (q < 0.25 ? [lerp(L - 40, -80, q * 4), 262] : P((q - 0.25) / 0.75)), 20, 13); prints(P, t * 0.9, PAUL, 1, 0.05); for (const [d, c] of [[0.08, LAMP], [0.14, TIM]]) { const [x, y] = P(cl(t * 0.92 - d)); one(x, y - 6, c, 5.6, 1, now); } const [x, y] = P(t * 0.92); paul(x, y - 8, now, 8); one(lerp(290, 244, k), lerp(206, 224, k), PHILIP, 7.4, ramp(s, 3.6, 4.2), now); haze(230, 226, 90 * k, 40 * k, 0.9 * k);
    },
    four({ s, now }) {
      // 屋里四点粉光，一点接一点说话；上面来的光点落在她们那里
      const k = ramp(s, 0.4, 5.6); room(now, { FY: 200, door: 356, open: 0.2 }); for (const x of [70, 230]) { box(x - 24, 112, 48, 5, '#5a4430', WOOD, 1, 1); lamp(x, 106, now, 1, 1.1); } mat(150, 256, 210); [[84, 226], [128, 236], [172, 224], [216, 238]].forEach(([x, y], n) => { const f = ramp(k, n * 0.22, n * 0.22 + 0.22); haze(x, y - 20, 44 * f, 60 * f, 0.9 * f, HOLY); one(x, y, WOMAN, lerp(5.6, 8, f), 1, now + n); for (let m = 0; m < 7; m++) { const t = (now * 0.3 + m / 7) % 1; light(x + (RND[m + n * 7][0] - 0.5) * 24, lerp(60, y - 12, t), 1.6, GOLD, f * Math.sin(Math.PI * t)); } say(x, y, 0, now + n, WOMAN, f, 54, 10, 0.6); }); one(292, 224, PHILIP, 7, 1, now); paul(316, 240, now, 7.6); one(336, 226, LAMP, 5.6, 1, now); one(342, 250, TIM, 5.4, 1, now);
    },
    belt({ s, now }) {
      // 一条腰带平平放在地上，慢慢围成一个打了结的环；说话的光在旁边
      const k = ramp(s, 1.4, 5.4), q = ramp(s, 5, 7.2); g.fillStyle = '#1c2541'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -120, 1240, 250, '#202a4a', 20); flat(130, '#262e4c'); for (let n = 0; n < 7; n++) seg(L, 142 + n * (12 + n * 2), R, 142 + n * (12 + n * 2), STONE, 0.18, 0.8); haze(200, 214, 170, 70, 0.7, lerp(0, 1, q) > 0.5 ? '240,120,90' : GOLD); belt(200, 214, 1.55, k); one(200, 146, AGABUS, 10, 1, now); say(200, 150, Math.PI / 2, now, AGABUS, ramp(s, 0.3, 1.4) * (1 - 0.5 * q), 40, 14, 0.7); paul(326, 176, now, 9.4); one(356, 194, LAMP, 6.4, 1, now); one(364, 170, TIM, 6, 1, now); one(62, 172, PHILIP, 7, 1, now); [[34, 190], [54, 204], [26, 166], [80, 194]].forEach(([x, y], n) => one(x, y, WOMAN, 5.6, 1, now + n)); [[-60, 190], [-90, 214], [450, 196], [480, 220]].forEach(([x, y], n) => one(x, y, LAMP, 5.6, 1, now + n));
    },
    plead({ s, now }) {
      // 院门通往大路；大家一个个站到门前，话都朝着他
      const k = ramp(s, 0.4, 4.2); yard(now, 0.36); belt(96, 250, 0.42, 1); paul(190, 232, now, 9.4); [[262, 222, LAMP], [276, 238, TIM], [262, 254, WARM], [296, 224, PHILIP], [300, 246, WOMAN], [318, 232, WOMAN], [322, 252, WOMAN], [340, 224, WOMAN], [342, 244, WARM], [286, 212, WARM], [360, 236, WARM], [366, 218, WARM]].forEach(([x, y, c], n) => { const f = ramp(s, n * 0.18, 2 + n * 0.18); one(lerp(40 + (n % 5) * 22, x, f), lerp(236 + (n % 3) * 9, y, f), c, 5.8, 1, now + n); }); for (const y of [222, 238, 252]) say(258, y, Math.PI + (238 - y) * 0.01, now + y, WARM, k, 52, 9, 0.5); tears([[262, 222], [296, 224], [300, 236]], now, k);
    },
    ready({ s, now }) {
      // 他越过地上那条带子往前一步，光更亮；远处的城像在火光里
      const k = ramp(s, 0.6, 5.6); sky(1); haze(320, 150, 170, 80, 1, '236,110,70'); far(150, 0.8); jerusalem(326, 176, 0.86, now, { lit: 1 }); ground(172, '#1a2341'); const P = curve([-40, 262], [90, 262], [220, 236], [322, 186]); road((q) => (q < 0.25 ? [lerp(L - 40, -40, q * 4), 262] : P((q - 0.25) / 0.75)), 28, 7); belt(136, 252, 0.62, 1); const X = lerp(60, 212, k), Y = lerp(230, 210, k); haze(X, Y, 150 * k, 90 * k, 1.1 * k, PAUL); paul(X, Y, now, lerp(8.6, 12, k)); say(X, Y, -0.4, now, PAUL, k, 80, 18, 0.5); [[26, 226], [40, 242], [12, 240], [48, 216], [-14, 230], [-30, 246]].forEach(([x, y], n) => one(x, y, [LAMP, TIM, PHILIP, WOMAN][n % 4], 5.4, 0.8, now + n)); tears([[26, 226], [48, 216]], now, 0.9);
    },
    done({ s, now }) {
      // 都不说话了；院子里的光静静的，一齐转成金色，往上去
      const k = ramp(s, 0.6, 5); yard(now, lerp(0.3, 0.04, k), 0.4); haze(200, 90, 300 * k, 170 * k, 0.9 * k); belt(330, 252, 0.42, 1); const Q = [[130, 226, LAMP], [150, 244, TIM], [172, 222, PHILIP], [96, 236, WOMAN], [112, 252, WOMAN], [238, 246, WOMAN], [256, 226, WOMAN], [276, 244, WARM], [292, 226, WARM], [70, 226, WARM], [64, 248, WARM]]; Q.forEach(([x, y, c], n) => { const f = ramp(k, n * 0.05, n * 0.05 + 0.5); one(x, y, c, 5.8, 1 - f, now + n); one(x, y, '255,226,150', 6, f, now + n); for (let m = 0; m < 3; m++) { const t = (now * 0.12 + m / 3 + n * 0.13) % 1; light(lerp(x, 200 + (x - 200) * 0.6, t), lerp(y - 8, 40, t), 1.6, GOLD, f * Math.sin(Math.PI * t)); } }); paul(204, 236, now, 9.4);
    },
    road({ s, now }) {
      // 驮着行李的一队人，从海边平地走上山，去耶路撒冷
      const t = ramp(s, 0.2, 7.4), P = curve([-40, 264], [140, 270], [170, 200], [318, 152]); day(0.55); hills(140, L - 100, R + 100, 0.6); shape([[L * 2, 244], [60, 238, 130, 206], [200, 160, 300, 146], [400, 136, R * 2, 140], [R * 2, 330], [L * 2, 330]]); g.closePath(); fill('#222d4c'); ink(STONE, 0.9, 1.4); jerusalem(356, 146, 0.72, now, { lit: 0.9 }); road((q) => (q < 0.2 ? [lerp(L - 40, -40, q * 5), 264] : P((q - 0.2) / 0.8)), 20, 7); for (const [x, y, z] of [[60, 226, 1.2], [230, 214, 1.2], [300, 230, 1.4], [420, 210, 1.2], [540, 220, 1.4], [-80, 236, 1.3]]) olive(x, y, z, now); [[0, null, 8], [0.07, LAMP, 6], [0.12, TIM, 5.6], [0.19, WARM, 5.6], [0.25, WARM, 5.4], [0.31, WARM, 5.4]].forEach(([d, c, r], n) => { const u = 0.32 + t * 0.62 - d, [x, y] = P(Math.max(0, u)), z = lerp(1, 0.66, u), Y = y - 9 * z - Math.abs(Math.sin(now * 5 + n)) * 1.4 * (t < 0.99); c ? one(x, Y, c, r * z, 1, now) : paul(x, Y, now, r * z); if (n && n % 2 === 0) { box(x - 24 * z, Y - 4 * z, 13 * z, 12 * z, '#5a4030', '240,196,140', 1, 1); seg(x - 24 * z, Y + 2 * z, x - 11 * z, Y + 2 * z, '240,196,140', 0.7, 0.9); } }); prints(P, 0.3 + t * 0.6, PAUL, 0.8, 0.045);
    },
    welcome({ s, now }) {
      // 耶路撒冷的门口：屋门开了，里面的光涌出来，把他们围进去
      const k = ramp(s, 0.4, 4.6); day(0.3); far(136, 0.6); ground(144, '#1c2541'); house(210, 208, 2, now, { lit: lerp(0.5, 1, k) }); for (const [x, z] of [[20, 1.3], [-120, 1.4], [-260, 1.3], [390, 1.3], [530, 1.4], [670, 1.3]]) house(x, 206, z, now, { lit: 0.5 }); paving(208, '#232b48'); haze(200, 232, 170 * k, 60 * k, 1.1 * k); paul(lerp(60, 184, k), 234, now, 8.8); we(lerp(38, 160, k), 236, now); [[222, 224], [240, 240], [216, 254], [258, 226], [274, 246], [236, 214], [292, 232], [130, 224], [118, 246], [140, 256], [196, 256], [180, 214]].forEach(([x, y], n) => { const f = ramp(s, 0.4 + n * 0.16, 2.4 + n * 0.16); if (f > 0) n % 4 === 1 ? one(lerp(212, x, f), lerp(206, y, f), WOMAN, 5.4, cl(f * 5), now + n) : warm(lerp(212, x, f), lerp(206, y, f), 1, now + n, 5.8 * cl(f * 5)); }); for (let n = 0; n < 20; n++) { const q = (now * 0.24 + n / 20) % 1; ell(120 + RND[n][0] * 180, 226 - q * 60, 1.5, 1.5); fill(`rgba(255,232,170,${k * Math.sin(Math.PI * q)})`); }
    },
    james({ s, now }) {
      // 他讲一件，光里就浮出一处：一座座外族人的城，点着灯
      const k = ramp(s, 0.4, 7.6); room(now, { FY: 196 }); box(120, 184, 160, 12, '#3a4364', STONE, 0.9, 1.1); [0, 1, 2, 3, 4].forEach((n) => { const x = 72 + n * 64, f = ramp(k, n * 0.19, n * 0.19 + 0.16); fade(0.16 + 0.84 * f, () => { n === 0 ? H.colony(x, 132, 0.3, 1) : n === 1 ? H.portCity(x, 132, 0.28, 1) : n === 2 ? H.temple(x, 132, 40, 28, 1) : n === 3 ? H.colony(x, 132, 0.3, 1) : H.portCity(x, 132, 0.28, 1); }); haze(x, 110, 46 * f, 40 * f, f); for (let m = 0; m < 5; m++) if (f > 0) light(x - 20 + m * 10, 138 + (m % 2) * 3, 2.6 * f, WARM, 1); if (f > 0 && f < 1) for (let m = 0; m < 6; m++) { const u = (m / 6 + now * 0.5) % 1; ell(lerp(200, x, u), lerp(216, 128, u), 1.8, 1.8); fill(`rgba(${PAUL},${Math.sin(Math.PI * u)})`); } }); paul(200, 224, now, 9.4); one(150, 210, JAMES, 8, 1, now); [[128, 224], [110, 210], [92, 230], [74, 214], [250, 210], [272, 224], [292, 210], [312, 230], [334, 214], [120, 246], [280, 246]].forEach(([x, y], n) => warm(x, y, ramp(k, n * 0.06, n * 0.06 + 0.3), now + n, 5.6)); we(218, 244, now);
    },
    many({ s, now }) {
      // 城外山坡上，一片片的光亮出来，每一片当中都摊着一卷
      const k = ramp(s, 0.3, 6.4); sky(1); far(120, 0.6); ground(150, '#1a2341'); jerusalem(200, 156, 0.86, now, { lit: 1 }); haze(200, 140, 260 * k, 90 * k, 0.8 * k); WIDE.forEach(([x, y], n) => { const d = Math.hypot(x - 200, (y - 176) * 2), f = ramp(k * 760, d, d + 100); if (f > 0) one(x, y, n % 5 === 0 ? PHAR : WARM, lerp(3, 4.6, (y - 176) / 90), f, now + n); }); for (const [x, y, u] of [[110, 214, 0.2], [290, 216, 0.3], [200, 246, 0.3], [40, 246, 0.45], [366, 248, 0.5], [-90, 232, 0.6], [490, 232, 0.6]]) fade(ramp(k, u, u + 0.2), () => scroll(x, y, 44, 18, 1, 1, 2));
    },
    rumour({ s, now }) {
      // 夜里的屋顶上，一句话从这家传到那家，越传越红；当中那卷律法被说成丢在地上
      const k = ramp(s, 0.2, 7); sky(1); far(140, 0.5); ground(148, '#161e39'); const D = [[-200, 1.2], [-70, 1.3], [50, 1.3], [170, 1.2], [290, 1.3], [410, 1.2], [540, 1.3]]; D.forEach(([x, z], n) => house(x, 206, z, now, { lit: 0.3, stair: 0 })); flat(206, '#1b2441'); D.forEach(([x], n) => { const f = ramp(k, n * 0.12, n * 0.12 + 0.1), X = x + (n % 2 ? 6 : -4), Y = 226 + (n % 2) * 14; one(X, Y, LAMP, 6, 1 - 0.8 * f, now + n); one(X, Y, '240,140,110', 6.4, f, now + n); one(X + 20, Y + 10, LAMP, 5, 1 - 0.8 * f, now); one(X + 20, Y + 10, '240,140,110', 5.2, f, now); if (n < 6) { const nx = D[n + 1][0], q = ramp(k, n * 0.12 + 0.02, n * 0.12 + 0.2); for (let m = 0; m < 12; m++) { const u = m / 12; if (u > q) break; const w = (u + now * 0.12) % 1; ell(lerp(X, nx, w), Y - 8 - Math.sin(Math.PI * w) * 40, lerp(1.6, 2.6, k), lerp(1.6, 2.6, k)); fill(`rgba(240,${Math.round(lerp(210, 110, n / 6))},${Math.round(lerp(170, 90, n / 6))},${Math.sin(Math.PI * w) * q})`); } } }); at(230, 256, lerp(0, -0.12, k), () => scroll(0, 0, 84, 22, 1 - 0.6 * k, 1, 4));
    },
    vow({ s, now }) {
      // 四个还愿的人：清水、剪刀、落下的头发；他把钱一枚枚放到桌上
      const k = ramp(s, 0.4, 5.8), q = ramp(s, 1.6, 6.6); room(now, { FY: 198, door: 360, open: 0.4 }); lamp(200, 108, now, 1, 1.2); box(176, 114, 48, 5, '#5a4430', WOOD, 1, 1); quad([[14, 262], [214, 262], [196, 234], [32, 234]], '#7c7864', '244,232,204', 1, 1.4); [[44, 216], [84, 208], [128, 210], [168, 218]].forEach(([x, y], n) => { warm(x, y, ramp(k, n * 0.2, n * 0.2 + 0.24), now + n, 7); for (let m = 0; m < 3; m++) { const f = ramp(k, n * 0.2 + m * 0.03, n * 0.2 + m * 0.03 + 0.14), [a, c] = RND[n * 4 + m + 60]; if (f > 0) lock(x - 10 + a * 24, lerp(y + 12, 240 + c * 16, f), (a - 0.5) * 1.4 * f, 0.8, n + m); } }); { const c = Math.min(3, k * 4), x = 60 + c * 42; shears(k < 1 ? x : 232, k < 1 ? 176 : 252, 0.62, s < 5.8 ? 0.5 + 0.5 * Math.sin(s * 7) : 0.3, k < 1 ? 2.6 : -1.2); } H.table(300, 226, 104, 26); for (let m = 0; m < 20; m++) { const row = Math.floor(m / 6), f = ramp(q, m / 22, m / 22 + 0.06); if (f > 0) { const x = lerp(236, 272 + (m % 6) * 11 + (row % 2) * 3, f), y = lerp(214, 223 - row * 4.6, f) - Math.sin(Math.PI * f) * 20; ell(x, y, 5.6, 2.7); fill('#8a96b4'); ink('232,238,250', 1, 1); } } paul(230, 226, now, 9); 
    },
    letter({ s, now }) {
      // 一封信早已送到外族人的城：门前的光聚着听；祭偶像的石台冷在一边
      const k = ramp(s, 0.3, 3.2), q = ramp(s, 3, 6.4); day(0.42); far(140, 0.7); ground(148, '#1c2541'); H.temple(56, 204, 96, 66, 0.8); H.tileHouse(240, 206, 130, 74, 0.5 + 0.5 * q); H.tileHouse(384, 206, 100, 58, 0.5); H.tileHouse(520, 206, 110, 60, 0.5); H.tileHouse(-80, 206, 110, 60, 0.5); paving(206, '#232b48'); box(34, 220, 48, 18, '#3a4566', STONE, 1, 1.3); box(28, 215, 60, 6, '#4a567e', STONE, 1, 1.1); for (let n = 0; n < 5; n++) { const z = (now * 0.16 + n / 5) % 1; ell(58 + Math.sin(z * 5) * 5, 210 - z * 40, 2 + z * 3, 2 + z * 2); fill(`rgba(150,160,190,${0.35 * (1 - z)})`); } const X = lerp(430, 252, k), Y = lerp(150, 228, k) - Math.sin(Math.PI * k) * 20; if (q < 0.02) { H.letter(X, Y, 38, -0.2, 1.1); one(X + 26, Y + 8, WARM, 6, 1, now); } else { scroll(252, 234, lerp(30, 96, q), 26, q, 1, 3); one(300, 226, WARM, 6, 1, now); } haze(252, 236, 120 * q, 50 * q, q); [[186, 226], [204, 244], [176, 250], [222, 256], [280, 256], [314, 246], [330, 230], [164, 232]].forEach(([x, y], n) => warm(lerp(x - 30 + n * 6, x, q), y, q, now + n, 5.6));
    },
    temple({ s, now }) {
      // 水池边洗过，五点光一起往圣殿的院子走去
      const w = ramp(s, 0.2, 2.8), k = ramp(s, 3, 7.4); A.court(now, { day: 0.5 }); shape([[40, 236], [44, 222, 100, 220], [156, 222, 160, 236], [156, 252, 100, 254], [44, 252, 40, 236]]); g.closePath(); fill('#1c4a78'); ink(STONE, 1, 2.6); for (let n = 0; n < 3; n++) { path(Array.from({ length: 11 }, (_, i) => [62 + i * 7.6, 229 + n * 8 + Math.sin(i * 1.1 + now * 1.6 + n) * 1.2])); ink('150,206,250', 0.5, 1); } const P = curve([172, 246], [230, 262], [252, 232], [214, 200]); [[0, 1], [0.1, 0], [0.18, 0], [0.26, 0], [0.34, 0]].forEach(([d, me], n) => { const u = cl(k * 1.3 - d), p0 = [lerp(60 + n * 17, 172 + n * 13, w), lerp(230 + (n % 2) * 8, 246 + (n % 2) * 9, w)], [px, py] = P(u), x = u > 0 ? lerp(p0[0], px + [0, -20, -8, 20, 10][n] * u, cl(u * 4)) : p0[0], y = u > 0 ? lerp(p0[1], py + [0, 6, 12, 5, 13][n] * u, cl(u * 4)) : p0[1], r = lerp(1, 0.7, u); me ? paul(x, y, now, 8 * r) : warm(x, y, w, now + n, 6.4 * r); }); prints(P, k * 0.94, GOLD, 1, 0.07); [[330, 230], [352, 246], [370, 226], [-60, 236], [440, 236], [490, 228]].forEach(([x, y], n) => one(x, y, LAMP, 5, 1, now + n));
    },
    seized({ s, now }) {
      // 圣殿院子里，红的一下子从两边扑过来，喊声把他围在当中
      const k = ramp(s, 1.2, 4.4); zoom(200, 200, 1.18, () => { A.court(now, { day: lerp(0.45, 0.2, k) }); haze(200, 226, 260 * k, 80 * k, 0.8 * k, FOE); paul(200, 230, now, lerp(8.8, 7.6, k)); MASS.forEach(([x, y], n) => { const dx = x - 200, X = 200 + dx * lerp(1.1, 0.62, k) + Math.sign(dx) * 16 * k, hot = ramp(k, 0.1 + (n % 7) * 0.08, 0.4 + (n % 7) * 0.08); if (Math.hypot(X - 200, (y - 230) * 1.4) < 20) return; one(X, y, LAMP, 4.8, 1 - hot, now + n); one(X + Math.sin(now * 4 + n) * 1.6 * k, y, FOE, 5, hot, now + n); if (n % 9 === 0) say(X, y, Math.atan2(230 - y, 200 - X), now + n, '248,160,110', k, 60, 9, 0.4); }); });
    },
    troph({ s, now }) {
      // 他们先前看见的，只是城里街上两个人同走；殿门口那点淡影是他们自己想出来的
      const k = ramp(s, 0.3, 3.8), q = ramp(s, 3.8, 6.6); day(0.4); far(136, 0.6); ground(144, '#1c2541'); for (const [x, z] of [[-230, 1.3], [-90, 1.4], [46, 1.4], [176, 1.2]]) house(x, 206, z, now, { lit: 0.6 }); A.beautiful(326, 208, 0.92, now, 1); wall(400, 110, 460, 98, '#313b5c', 14); paving(208, '#262e4c'); const X = lerp(-10, 128, k); paul(X, 234, now, 8.6); one(X + 24, 240, TROPH, 7.4, 1, now); prints((e) => [lerp(-10, 128, e), 252], k, PAUL, 1, 0.08); [[212, 226], [226, 244], [202, 252]].forEach(([x, y], n) => { one(x, y, FOE, 6, 1, now + n); }); for (let n = 0; n < 16; n++) { const u = n / 16; if (u > q) break; const w = (u + now * 0.06) % 1; ell(lerp(226, 322, w), lerp(230, 192, w) - Math.sin(Math.PI * w) * 26, 1.8, 1.8); fill(`rgba(240,150,120,${0.9 * Math.sin(Math.PI * w)})`); } one(326, 196, TROPH, 7, 0.42 * q * (0.75 + 0.25 * Math.sin(now * 2)), now);
    },
    shut({ s, now }) {
      // 他被拖出高门，两扇包铜的大门在身后合上
      const k = ramp(s, 0.2, 3.6), q = ramp(s, 3.4, 5.4); day(0.24); far(130, 0.5); wall(L, 86, 1240, 126, '#2a3455', 15); box(L, 78, 1240, 9, '#59607c', STONE, 1, 1.2); A.beautiful(200, 212, 1.16, now, 1 - q); paving(212, '#262e4c'); const X = lerp(200, 130, k), Y = lerp(206, 240, k); paul(X, Y, now, 7.6); for (let n = 0; n < 8; n++) { const u = k - n * 0.08; if (u > 0) ell(lerp(200, 130, u) + 12, lerp(206, 240, u) + 9, 5, 1.3), fill('rgba(214,200,180,0.5)'); } for (let n = 0; n < 22; n++) { const a = n * 2.1, r = 20 + (n % 6) * 9, f = ramp(k, n * 0.02, n * 0.02 + 0.5); one(lerp(200 + (n % 5 - 2) * 9, X + Math.cos(a) * r * 1.4, f), lerp(204, Y + Math.sin(a) * r * 0.45, f), FOE, 5, cl(f * 6 + (k > 0.9 ? 1 : 0)), now + n); } MASS.slice(0, 40).forEach(([x, y], n) => { if (x > 40 && x < 230) return; one(x + (x < 130 ? -1 : 1) * 120 * (1 - k), y, FOE, 4.8, 1, now + n); }); if (q > 0.98 && s < 6.4) haze(200, 150, 60, 60, 1 - (s - 5.4)); for (let n = 0; n < 10; n++) { const f = ramp(s, 5.3, 6.6); if (f > 0) { ell(200 + (RND[n][0] - 0.5) * 120 * f, 208 + RND[n][1] * 8, 2, 1.4); fill(`rgba(214,200,180,${0.7 * (1 - f)})`); } }
    },
    troops({ s, now }) {
      // 营房的门开了，一队兵从石阶上跑下来；围着打的人往后退，露出他
      const k = ramp(s, 0.4, 5.2), q = ramp(s, 4.2, 7.2); fort(now, 0.4); paul(110, 238, now, 7.6); for (let n = 0; n < 26; n++) { const a = n * 2.2, r = 19 + (n % 6) * 9 + 46 * q, x = 110 + Math.cos(a) * r * 1.3 - 30 * q, y = 238 + Math.sin(a) * r * 0.42; if (y < 214) continue; one(x, Math.min(264, y), '240,150,120', 5, 1, now + n); } PUSH.forEach(([x, y], n) => { if (Math.abs(x - 110) < 66) return; one(x - 24 * q, y, '240,150,120', 4.8, 1, now + n); }); const T = []; for (let n = 0; n < 11; n++) { const u = k * 1.55 - n * 0.075; if (u < 0) continue; const f = cl(u), [x, y] = stepAt(1 - f), e = cl((u - 1) * 2.4); T.push([lerp(x + 8 + (n % 2) * 12, 146 + (n % 4) * 15, e), lerp(y - 6, 226 + (n % 3) * 13, e) - Math.abs(Math.sin(now * 7 + n)) * 1.6 * (k < 0.99)]); } troop(T, now);
    },
    chains({ s, now }) {
      // 两个兵一边一个，把两条铁链拉到他身旁扣上；四面喊的各不相同
      const k = ramp(s, 0.6, 3.4), q = ramp(s, 3.4, 6.6); day(0.24); wall(L, -60, 1240, 210, '#27314f', 18); paving(150, '#262e4c'); paul(200, 176, now, 11); for (const e of [-1, 1]) { const X = lerp(96, 27, k), Y = lerp(222, 184, k); H.chain(200 + e * X, Y, 200 + e * 114, 200, lerp(4, 15, k), { w: 1.7 }); K.ring(200 + e * X, Y, 8.4, '206,216,240', 1, 3.4); seg(200 + e * 140, 222, 200 + e * 142, 142, '222,176,124', 1, 2.6); quad([[200 + e * 142 - 4, 144], [200 + e * 142, 126], [200 + e * 142 + 4, 144]], '#a8b2cc', '232,238,255', 1, 1.2); one(200 + e * 124, 196, FOE, 9, 1, now); } const col = ['248,150,110', '120,170,255', '240,224,120', '196,140,250']; [[26, 240], [52, 256], [82, 244], [116, 256], [150, 250], [250, 252], [284, 258], [318, 244], [350, 256], [376, 240], [16, 214], [386, 212], [-30, 236], [-70, 250], [430, 240], [474, 252]].forEach(([x, y], n) => { const c = col[Math.floor(n / 2) % 4]; one(x, y, LAMP, 5.6, 1 - q, now + n); one(x + Math.sin(now * 3 + n) * 2 * q, y, c, 6, q, now + n); if (n % 2 === 0) say(x, y, -Math.PI / 2 + (200 - x) * 0.004 + (n % 3 - 1) * 0.5, now + n, c, q, 60, 10, 0.5); });
    },
    carried({ s, now }) {
      // 石阶上，兵把他托高，往门里送；底下一大片红的往上涌
      const k = ramp(s, 0.2, 6.4), u = lerp(0.12, 0.78, k), [x, y] = stepAt(u), rise = 16 * ramp(s, 0.8, 2.4); fort(now, 0.24); haze(110, 236, 260, 60, 0.8, FOE); PUSH.concat(MASS.slice(0, 20)).forEach(([a, c], n) => { if (a > 190) return; const w = Math.sin(now * 3 + n) * 3; one(a + 16 * k + w, c, FOE, 5, 1, now + n); if (n % 7 === 0) say(a, c, -0.5, now + n, '248,160,110', 1, 90, 9, 0.4); }); for (let n = 0; n < 6; n++) { const f = ramp(k, 0.1 + n * 0.1, 0.5 + n * 0.1) * (0.5 - n * 0.07); const [a, c] = stepAt(f); one(a - 4, c - 4, FOE, 5, 1, now + n); } troop([[x - 20, y + 4], [x + 24, y - 4], [x - 6, y + 10], [x + 12, y + 8]], now); paul(x + 2, y - 10 - rise, now, 9);
    },
    ask({ s, now }) {
      // 门口停了一步：他转过来，向带兵的说一句
      const k = ramp(s, 0.2, 3); zoom(290, 158, 1.75, () => { fort(now, 0.24, { temple: 0 }); { const u = lerp(0.3, 0.72, k), [x, y] = stepAt(u), h = ramp(s, 3, 4.4); troop([[lerp(270, 352, k), lerp(172, 142, k)], [lerp(286, 370, k), lerp(160, 146, k)]], now); one(lerp(lerp(262, 340, k), 312, h), lerp(lerp(180, 136, k), 138, h), FOE, 8, 1, now); paul(x - 6, y - 8, now, 7.4); say(x - 6, y - 8, -0.35, now, PAUL, ramp(s, 3.4, 4.6), 34, 9, 0.6); } [[226, 216], [238, 206], [212, 226]].forEach(([x, y], n) => one(x, y, FOE, 4.6, 0.8, now + n)); });
    },
    rebels({ s, now }) {
      // 带兵的想的是另一个人：夜里一长串暗红的光，带着短刀，跟着一个人出城往旷野去
      const k = ramp(s, 0.2, 7); sky(1); K.moon(330, 48, 1, 0.8); shape([[L * 2, 170], [-60, 130, 40, 150], [130, 168, 210, 130], [290, 96, 380, 140], [460, 170, R * 2, 140], [R * 2, 330], [L * 2, 330]]); g.closePath(); fill('#241f38'); ink('214,190,160', 0.7, 1.3); shape([[L * 2, 206], [80, 178, 200, 196], [320, 210, R * 2, 184], [R * 2, 330], [L * 2, 330]]); g.closePath(); fill('#2c2540'); ink('214,190,160', 0.8, 1.3); A.gate(4, 204, 0.8, 0.5); const P = curve([10, 214], [120, 272], [220, 208], [440, 246]); for (let n = 34; n >= 0; n--) { const u = k * 1.3 - n * 0.032; if (u <= 0) continue; const [x, y] = P(Math.min(1.2, u)), X = x + (RND[n][0] - 0.5) * 10, Y = y - 6 + (RND[n][1] - 0.5) * 22; one(X, Y, n ? '196,70,74' : '240,120,70', n ? 4.6 : 8, 1, now + n); if (n % 4 === 2) A.sword(X + 9, Y + 8, 0.5, 0.26); } for (const [x, y] of [[90, 252], [270, 236], [350, 262], [470, 262]]) A.rock(x, y, 0.9, '#4a4058');
    },
    tarsus({ s, now }) {
      // 他说的城：河边的大数，船和灯都亮起来
      const k = ramp(s, 1.4, 6.2); day(0.04 + 0.6 * k); hills(120, L - 100, R + 100, 1); hills(136, L - 100, R + 100, 0.8); ground(150, '#1f2947'); haze(200, 150, 260 * k, 100 * k, 0.9 * k); fade(lerp(0.08, 1, k), () => { H.portCity(120, 194, 0.94, k); H.colony(300, 194, 0.9, k); H.colony(-130, 192, 0.8, 0.6 * k); H.colony(520, 192, 0.8, 0.6 * k); }); g.save(); g.beginPath(); g.rect(L, 198, R - L, 130); g.clip(); water(0, 7, 0.08, 200); g.restore(); seg(L, 198, R, 198, STONE, 0.9, 1.3); merchant(lerp(470, 280, k), 226, 0.7, now, 1, -1); quay([[L * 2, 236], [150, 236], [166, 246], [166, 330], [L * 2, 330]], 240, -11, 4); paul(112, 232, now, 9.4); say(112, 230, -0.7, now, PAUL, k, 84, 14, 0.6); one(60, 238, FOE, 7, 1, now);
    },
    silence({ s, now }) {
      // 他站在石阶上；院子里的红一片片退下去，静了，只有他的话传开
      const k = ramp(s, 0.8, 5), q = ramp(s, 5, 7.8); fort(now, lerp(0.24, 0.5, k)); const [x, y] = stepAt(0.62); haze(x, y - 8, 130 * k, 90 * k, k, PAUL); troop([[326, 142], [344, 146]], now); PUSH.concat(MASS).forEach(([a, c], n) => { if (a > 184 || c < 212) return; const d = Math.hypot(a - x, c - y), f = ramp(k * 560, d - 60, d + 40), w = Math.sin(now * 4 + n) * 2.4 * (1 - f); one(a + w, c, FOE, 5, 1 - f, now + n); one(a, c, LAMP, 5, f, now + n); }); paul(x - 4, y - 10, now, 10.4); for (let n = 0; n < 4; n++) { const t = (now * 0.16 + n / 4) % 1, r = 24 + t * 250; g.beginPath(); g.arc(x - 4, y - 10, r, Math.PI * 0.72, Math.PI * 1.02); ink('255,220,160', 0.75 * q * (1 - t), 1.8); } say(x - 8, y - 6, Math.PI - 0.5, now, PAUL, q, 150, 16, 0.5);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
