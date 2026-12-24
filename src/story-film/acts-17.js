// 《使徒行传》第 17 章故事版的画面：帖撒罗尼迦的会堂和耶孙的家、趁夜去庇哩亚、雅典的集市和亚略巴古。
// 光色照第 1、15、16 章。这一章另加：耶孙 草青 JASON，两派哲学家 灰蓝 SAGE 与 米黄 STOIC，丢尼修 浅青，大马哩 淡粉；地方官 藕紫 OFF。
// 雅典的偶像只画石座上的石柱、花环和供香，不画人形；刻字的坛上只有看不出字母的刻痕。
// athens(K, A)：acropolis 山上的神庙、square 集市、hill 亚略巴古的石头山顶、idol 石座上的石柱
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, PAUL, PHAR, RND, SILAS, STONE, TIM, WOMAN, WOOD, scatter } from './acts-1.js';
import { PLACE, WARM, roadProps } from './acts-15.js';

export const JASON = '176,216,150', SAGE = '150,172,214', STOIC = '216,200,140', OFF = '196,170,236';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('经过暗妃波里和亚波罗尼亚', 'march', 7.5),
  b('一连三个安息日', 'reason', 8),
  b('跟了保罗和西拉', 'join', 7),
  b('闹得全城不安', 'house', 7.5),
  b('把耶孙和几个弟兄拖到地方官那里', 'drag', 7),
  b('收了保证金', 'bond', 7),
  b('趁着夜里', 'night', 7.5),
  b('天天查考经书', 'search', 8),
  b('煽动、搅扰群众', 'stir', 7),
  b('往海边去', 'coast', 8),
  b('满城都是偶像', 'idols', 7.5),
  b('碰到谁就同谁讨论', 'market', 7.5),
  b('这个东拉西扯的人想说什么', 'seed', 7),
  b('把他带到亚略巴古', 'climb', 7.5),
  b('听点新鲜事', 'news', 7),
  b('保罗站在亚略巴古当中', 'hill', 6.5),
  b('给不认识的神', 'altar', 7.5),
  b('不住在人手造的殿里', 'maker', 8.5),
  b('人类的各族', 'nations', 8.5),
  b('像金、银、石头', 'craft', 7.5),
  b('已经定了一个日子', 'day', 8),
  b('有的就讥笑', 'mock', 7),
  b('有几个人跟了他', 'few', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const BENCH = [[24, 160], [66, 158], [132, 160], [158, 173], [244, 172], [268, 159], [334, 160], [378, 158], [40, 174], [92, 172], [316, 174], [358, 172], [-60, 160], [-100, 173], [454, 160], [506, 173]];
const FLOOR = scatter(16, 20, 384, 226, 262, 171, 24), CROWD = scatter(46, -120, 520, 212, 264, 173, 18), MOB = scatter(22, 60, 340, 218, 262, 175, 20), HILL = scatter(34, -20, 420, 196, 258, 177, 19), EARTH = scatter(80, -300, 700, 172, 262, 179, 24);

export function athens(K, A) {
  const { g, at, ell, fill, ink, seg } = K, { H, box, day, far, ground, haze, paving, quad, shape } = A;
  /** 卫城：平顶石山，上面一座大庙、一座小庙、一道入口柱廊 */
  const acropolis = (x, y, k = 1, lit = 0.5) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 200, 90, 0.5 * lit); shape([[-180, 0], [-150, -26, -132, -34], [-120, -56, -104, -58], [0, -66, 108, -58], [126, -50, 134, -32], [150, -20, 184, 0]]); g.closePath(); fill('#202c4e'); ink(STONE, 0.9, 1.5); for (let n = 0; n < 14; n++) { const u = -126 + n * 19; seg(u, -50 + (n % 3) * 5, u - 5, -26 + (n % 4) * 6, STONE, 0.3, 0.9); } H.temple(16, -58, 104, 58, 1); H.temple(-66, -56, 36, 26, 0.95); H.stoa(90, -52, 30, 22, 4, 0.9); });
  const idol = (x, y, k, now, n = 0, on = 1) => at(x, y, 0, () => { g.scale(k, k); box(-17, -8, 34, 8, '#3a4566', STONE, 1, 1.2); box(-12, -28, 24, 20, '#46527a', STONE, 1, 1.2); if (n === 0) { quad([[-7, -28], [-5, -74], [5, -74], [7, -28]], '#5a668c', STONE, 1, 1.3); box(-8, -80, 16, 6, '#6a769c', STONE, 1, 1.1); } else if (n === 1) { box(-9, -58, 18, 30, '#5a668c', STONE, 1, 1.3); box(-13, -64, 26, 6, '#6a769c', STONE, 1, 1.1); haze(0, -70, 60 * on, 50 * on, on, '248,170,90'); if (on > 0.02) for (const [d, h] of [[-5, 12], [5, 11], [0, 20]]) H.flame(d, -64, h * on, 4 * on, now * 6 + d, '248,170,90', 0.95); } else { box(-8, -66, 16, 38, '#5a668c', STONE, 1, 1.3); quad([[-12, -66], [12, -66], [8, -74], [-8, -74]], '#6a769c', STONE, 1, 1.1); } for (let m = 0; m < 9; m++) { const t = (m / 8) * Math.PI; ell(Math.cos(t) * 10, -46 + Math.sin(t) * 9, 2.4, 2); fill(m % 2 ? '#5f9a72' : '#78b286'); } });
  /** 集市：左右两排长柱廊，远处是卫城 */
  const square = (now, d = 0.5, { stoas = 1 } = {}) => { day(d); far(142, 0.7); acropolis(204, 156, 0.86); ground(152, '#1e2744'); if (stoas) for (const x of [-250, -40, 440, 650]) H.stoa(x, 200, 190, 92, 7, 1); paving(200, '#262e4c'); };
  /** 亚略巴古：光秃秃的大石头山顶，凿出来的石阶，对面是卫城 */
  const hill = (now, d = 0.5) => { day(d); far(150, 0.8); acropolis(306, 164, 0.8); shape([[L, 196], [-60, 176, 20, 182], [60, 176, 96, 190], [200, 196, 300, 188], [420, 178, 520, 190], [R, 196], [R, 300], [L, 300]]); g.closePath(); fill('#2b3555'); ink(STONE, 1, 1.6); for (let n = 0; n < 34; n++) { const x = L + n * 37 + (n % 3) * 9, y = 204 + ((n * 0.618) % 1) * 62; shape([[x, y], [x + 10, y - 5, x + 20, y - 2], [x + 24, y + 5, x + 34, y + 3]]); ink(STONE, 0.28, 1); } for (let n = 0; n < 4; n++) box(20 - n * 7, 182 + n * 8, 62 + n * 14, 8.4, '#3a4568', STONE, 0.9, 1.1); };
  return { acropolis, hill, idol, square };
}

const sets = (K) => {
  const A = roadProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, seg, sky } = K;
  const { H, along, atlas, box, coin, curve, day, fade, far, flat, gate, ground, haze, house, lamp, merchant, mobTorch, olive, one, paul, paving, prints, quad, road, say, shape, spot, steps, syn, tableTop, trail, village, wall, warm } = A;
  const ath = athens(K, A), ROAD = curve([-90, 262], [120, 272], [230, 214], [470, 214]);
  const jhouse = (x, y, k, o, lit = 1) => at(x, y, 0, () => { g.scale(k, k); H.tileHouse(0, 0, 160, 92, lit); H.door(-26, 0, 34, 58, { open: o, glow: 0.8 * o + 0.1 }); });
  const cityStreet = (now, d) => { day(d); far(140, 0.6); ground(146, '#1c2541'); H.portCity(200, 178, 1.05, 0.5); g.fillStyle = '#1c2541'; g.fillRect(L * 2, 172, 2500, 40); for (const x of [-260, -150, 480, 590, 700]) H.tileHouse(x, 204, 96, 54, 0.5); paving(204, '#232b48'); };
  return {
    march({ s, now }) {
      // 沿罗马大路往西：两座城在路边过去，前头是海湾边的大城
      const k = ramp(s, 0.2, 7), P = atlas({ lon: 23.5, lat: 40.6, z: 118 }), W = [PLACE.phil, [24.1, 40.92], PLACE.amph, PLACE.apol, [23.2, 40.62], PLACE.thess].map(P); for (const [q, t, z] of [['phil', 0, 1.4], ['amph', 0.36, 1.2], ['apol', 0.66, 1.2], ['thess', 0.98, 2]]) spot(P(PLACE[q]), t ? ramp(k, t - 0.05, t) : 0.8, z); trail(W, Math.max(0.03, k), now, { who: [PAUL, SILAS], r: 6 });
    },
    reason({ s, now }) {
      // 三个安息日：窗外的天亮暗了三回，书卷一次比一次摊得开，听的人一次比一次多
      const t = cl(s / 7.2) * 3, n = Math.min(2, Math.floor(t)), u = t >= 3 ? 1 : t - n, k = (n + u) / 3; syn(now, { read: cl(k * 1.05) }); for (const x of [-60, 460]) { box(x - 20, 84, 40, 50, '#0a1022', STONE, 1, 2); const d = t >= 3 ? 0.9 : Math.sin(Math.PI * u); haze(x, 108, 70 * d, 60 * d, 0.7 * d); box(x - 18, 86, 36, 46, `rgba(255,220,150,${0.85 * d})`); } paul(170, 214, now, 8); one(232, 216, SILAS, 6.6, 1, now); say(170, 212, 0.5, now, GOLD, 1, 80, 14, 0.5); say(170, 212, Math.PI - 0.4, now + 1, GOLD, 1, 80, 14, 0.5); BENCH.forEach(([x, y], m) => one(x, y - 2, m % 5 === 2 ? PHAR : LAMP, 4.7, ramp(k, m * 0.05, m * 0.05 + 0.1), now + m)); FLOOR.forEach(([x, y], m) => { if (Math.abs(x - 200) < 56 && y < 244) return; one(x, y, m % 3 === 1 ? WOMAN : LAMP, 4.7, ramp(k, 0.3 + m * 0.04, 0.4 + m * 0.04), now + m); });
    },
    join({ s, now }) {
      // 会堂门口：一个接一个走出来，站到他们身边，光转暖
      const k = ramp(s, 0.2, 6); day(0.45); far(140, 0.7); ground(146, '#1c2541'); wall(-30, 82, 220, 122, '#2f3a5a', 14); box(-40, 73, 240, 10, '#59607c', STONE, 1, 1.3); H.door(80, 204, 56, 88, { open: 1, glow: 0.8 }); for (const e of [10, 150]) box(e - 9, 104, 18, 24, 'rgba(246,206,128,0.6)', STONE, 1, 1.2); for (const [x, y] of [[330, 200], [448, 202], [-120, 202], [570, 202]]) H.tileHouse(x, y, 100, 56, 0.6); paving(204, '#232b48'); haze(266, 236, 120 * k, 46 * k, 0.8 * k); paul(258, 222, now, 8); one(284, 226, SILAS, 7, 1, now); for (let n = 0; n < 20; n++) { const a = n * 2.4 + 0.4, r = 26 + (n % 5) * 11, q = ramp(s, n * 0.2, 2.2 + n * 0.2), x = lerp(80 + (n % 3 - 1) * 9, 266 + Math.cos(a) * r * 1.3, q), y = lerp(200, 238 + Math.sin(a) * r * 0.42, q); if (q > 0) (n % 3 === 1 ? one(x, y, WOMAN, 5, q, now) : warm(x, y, ramp(q, 0.4, 1), now, 5)); } [[30, 222], [52, 236], [18, 246]].forEach(([x, y]) => one(x, y, PHAR, 5, 1, now));
    },
    house({ s, now }) {
      // 闹事的人举着火把，从两边把耶孙的家围起来，门被撞开
      const k = ramp(s, 0.2, 4), hit = k > 0.98 && s < 7.2 ? Math.max(0, Math.sin(s * 5)) : 0; cityStreet(now, 0.16); jhouse(206 + hit * 1.5, 212, 1.2, ramp(s, 4.6, 6.6), 0.8); mobTorch(CROWD.filter(([, y]) => y > 218).map(([x, y, t]) => [x + (x < 200 ? -1 : 1) * 190 * (1 - k), y, t]), now, 1, 4.8); if (hit) for (let n = 0; n < 5; n++) seg(168 - hit * 6, 160 + n * 10, 158 - hit * 12, 156 + n * 12, '255,220,170', hit, 1.8);
    },
    drag({ s, now }) {
      const k = ramp(s, 0.2, 4.6); day(0.2); far(136, 0.7); ground(142, '#1c2542'); H.stoa(200, 176, 300, 100, 9, 1); H.stoa(-150, 176, 260, 90, 8, 1); H.stoa(560, 176, 260, 90, 8, 1); paving(178, '#232b48'); box(236, 178, 130, 20, '#4a5170', STONE, 1, 1.4); steps(248, 198, 106, 2); [[262, 168], [292, 162], [330, 167], [352, 160]].forEach(([x, y]) => one(x, y, OFF, 6, 1, now)); const X = lerp(10, 232, k); one(X, 232, JASON, 7, 1, now); one(X - 24, 242, WARM, 5.4, 1, now); one(X - 14, 222, WARM, 5.4, 1, now); mobTorch(MOB.map(([x, y, t]) => [x - 210 + lerp(20, 150, k), y, t]).filter(([x, y]) => Math.hypot(x - X, y - 234) > 28), now, 1, 4.6); for (let n = 0; n < 9; n++) seg(X - 44 - n * 9, 246 + (n % 3) * 4, X - 38 - n * 9, 246 + (n % 3) * 4, STONE, 0.6, 1.1); for (const e of [0, 1, 2]) say(X - 30 + e * 24, 214, -0.7, now + e, FOE, ramp(s, 4, 5.2), 70, 10, 0.5);
    },
    bond({ s, now }) {
      // 桌上一把天平：一枚枚银钱放下去，看守的退开，才放人走
      const k = ramp(s, 0.4, 4.4), q = ramp(s, 4.4, 6.6), BR = '222,156,96'; g.fillStyle = '#171f3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -120, 1240, 320, '#1b2443', 20); tableTop(196); lamp(60, 188, now, 1, 1.4); const T = lerp(0.18, -0.02, k), cx = 218, cy = 78; seg(cx, 200, cx, cy - 10, BR, 1, 5); box(cx - 30, 194, 60, 9, '#6a4a30', BR, 1, 1.3); seg(cx - Math.cos(T) * 74, cy - Math.sin(T) * 74, cx + Math.cos(T) * 74, cy + Math.sin(T) * 74, BR, 1, 4); for (const e of [-1, 1]) { const x = cx + e * Math.cos(T) * 74, y = cy + e * Math.sin(T) * 74; for (const d of [-24, 24]) seg(x, y, x + d, y + 62, BR, 0.9, 1.1); shape([[x - 28, y + 62], [x - 20, y + 78, x, y + 78], [x + 20, y + 78, x + 28, y + 62]]); g.closePath(); fill('#7a4e2c'); ink(BR, 1, 1.5); if (e > 0) box(x - 11, y + 44, 22, 18, '#4a5170', STONE, 1, 1.2); else for (let n = 0; n < 11; n++) { const f = ramp(k, n * 0.075, n * 0.075 + 0.2), [a, c] = RND[n + 33]; if (f > 0) coin(lerp(40, x + (a - 0.5) * 34, f), lerp(170, y + 60 - (n % 4) * 4, f) - Math.sin(Math.PI * f) * 50, 6, 0.45 + c * 0.1, 1); } }
      one(96, 226, JASON, 7.6, 1, now); one(72, 238, WARM, 5.8, 1, now); one(122, 240, WARM, 5.8, 1, now); one(326, 222, OFF, 7, 1, now); one(352, 234, OFF, 6.4, 1, now); haze(96, 230, 90 * q, 40 * q, q, JASON); [[150, 252], [186, 246], [222, 254]].forEach(([x, y]) => one(lerp(x, x + 170, q), y, FOE, 5.4, 1 - 0.6 * q, now));
    },
    night({ s, now }) {
      // 夜里，城在身后，几盏小灯送他们上路
      const t = ramp(s, 0.2, 7.2); sky(1); moon(316, 42, 1); far(142, 0.9); ground(148, '#151d38'); H.portCity(20, 178, 0.72, 0.4); g.fillStyle = '#151d38'; g.fillRect(L, 174, 700, 30); road(ROAD, 15, 13); for (const [x, y, k] of [[250, 196, 1], [360, 190, 0.8], [330, 266, 1.1], [500, 200, 1.1]]) olive(x, y, k, now); [[0, null, 7.2], [0.06, SILAS, 6.2], [0.13, LAMP, 5], [0.18, LAMP, 5]].forEach(([d, c, r], n) => { const u = 0.3 + t * 0.44 - d, [x, y] = ROAD(u), v = y - 8 - Math.abs(Math.sin(now * 5 + n)) * 1.4 * (t < 0.99); if (n > 1) A.lantern(x - 9, v + 4, 0.8, now); c ? one(x, v, c, r, 1, now) : paul(x, v, now, r); }); prints(ROAD, 0.3 + t * 0.4, LAMP, 0.9, 0.04, 0.24);
    },
    search({ s, now }) {
      // 庇哩亚：不止一卷，处处都摊着书卷，一卷一卷查下去
      const k = ramp(s, 0.2, 7); syn(now, { read: k }); [[72, 232, 82], [328, 234, 84], [140, 256, 70], [266, 258, 72], [-60, 236, 84], [456, 238, 84]].forEach(([x, y, w], n) => { const q = ramp(s, 0.4 + n * 0.5, 4 + n * 0.5); haze(x, y, 60 * q, 34 * q, 0.7 * q); A.scroll(x, y, lerp(24, w, q), 25, q, 1, Math.max(1, Math.round(q * 3))); for (const [d, v] of [[-w * 0.36, -20], [0, -23], [w * 0.36, -20]]) warm(x + d + Math.sin(now * 0.8 + n + d) * 3, y + v, ramp(s, 3 + n * 0.4, 5.4 + n * 0.3), now, 4.8); }); paul(176, 214, now, 7.4); one(226, 215, SILAS, 6.4, 1, now); BENCH.forEach(([x, y], n) => warm(x, y - 2, ramp(s, 3.6 + n * 0.12, 5.4 + n * 0.12), now, 4.4));
    },
    stir({ s, now }) {
      // 红的人从右边城门进来，一碰到谁，谁就乱起来
      const k = ramp(s, 0.2, 5.8); day(0.36); far(138, 0.8); ground(144, '#1c2541'); hills(158, -300, 260, 0.9); for (const x of [-230, -120, -10, 98, 204]) H.tileHouse(x, 200, 90, 52, 0.6); gate(330, 204, 0.95, 0.7); paving(202, '#232b48'); const F = lerp(420, 60, k); CROWD.forEach(([x, y, t], n) => { const q = ramp(x, F - 10, F + 70); if (q < 0.99) one(x, y, LAMP, 4.6, 1 - q, now + n); if (q > 0.01) one(x + Math.sin(now * 4 + t) * 3 * q, y + Math.cos(now * 3.4 + t) * 2 * q, '240,170,140', 4.7, q, now); }); mobTorch([[0, 224], [24, 238], [46, 222], [16, 254], [60, 246]].map(([x, y], n) => [F + 14 + x * 1.2, y, n + 1]), now, 1, 5.6);
    },
    coast({ s, now }) {
      // 从庇哩亚下到海边，绕着海岸一直到雅典；西拉和提摩太留在原地
      const k = ramp(s, 0.3, 7.6), P = atlas({ lon: 23.2, lat: 38.95, z: 74 }), W = [PLACE.berea, [22.62, 40.3], [22.9, 40.05], [23.45, 39.5], [23.95, 39.0], [24.75, 38.6], [24.8, 38.1], [24.2, 37.5], [23.7, 37.75], PLACE.athens].map(P); spot(P(PLACE.berea), 0.8, 1.4); spot(P(PLACE.thess), 0, 1.4); spot(P(PLACE.athens), ramp(k, 0.94, 1), 1.8); const f = along(W); for (let n = 0; n < 90 * k; n++) { const [x, y] = f(n / 90); ell(x, y, 1.7, 1.5); fill(`rgba(${GOLD},0.95)`); } const [bx, by] = P(PLACE.berea); one(bx - 16, by + 12, SILAS, 6, 1, now); one(bx + 2, by + 17, TIM, 5.6, 1, now); const [x, y] = f(k), sea = k > 0.16 && k < 0.97; if (sea) merchant(x, y + 3, 0.36, now, 1, 1); paul(x, y - (sea ? 14 : 8), now, 5.6);
    },
    idols({ s, now }) {
      // 他一路走，两边一座接一座的石像座、花环、香火
      ath.square(now, 0.5, { stoas: 0 }); const o = ramp(s, 0, 6.4) * 150; for (let n = -7; n < 14; n++) ath.idol(n * 58 + 30 - o * 0.7, 204 - (n % 2 ? 6 : 0), 0.96, now, ((n % 3) + 3) % 3, ramp(s, 0.4 + ((n + 9) % 6) * 0.9, 1.4 + ((n + 9) % 6) * 0.9)); for (let n = -5; n < 11; n++) { const x = n * 98 + 90 - o; if (Math.abs(x - 200) > 30) ath.idol(x, 266, 1.02, now, (((n + 1) % 3) + 3) % 3, ramp(s, 1 + ((n + 6) % 5) * 1, 2 + ((n + 6) % 5) * 1)); } const q = ramp(s, 1, 6); haze(200, 226, 90 * q, 44 * q, 0.9 * q, PAUL); paul(200, 226 - Math.abs(Math.sin(now * 5)) * 1.6 * (s < 6.4), now, 8.4);
    },
    market({ s, now }) {
      // 集市上：摊子、陶罐、布棚；他走到一处停一处，一处的光就围过来
      const t = ramp(s, 0.2, 7); ath.square(now, 0.56); for (const [x, c] of [[60, '#6a4a3a'], [340, '#4a5a6e'], [-120, '#5e5638'], [520, '#6a4a3a']]) { for (const e of [-34, 34]) seg(x + e, 214, x + e, 172, WOOD, 1, 2.4); quad([[x - 40, 176], [x - 34, 164], [x + 34, 164], [x + 40, 176]], c, '236,206,160', 1, 1.2); box(x - 32, 200, 64, 14, '#4a3626', WOOD, 1, 1.2); jar(x - 20, 200, 18, 1); jar(x - 6, 200, 14, 1); A.loaf(x + 14, 197, 6); A.loaf(x + 25, 197, 6); } const S = [[82, 238], [200, 246], [318, 236]], X = along([[-40, 250], ...S])(t); S.forEach(([x, y], n) => { const u = [0.36, 0.68, 0.99][n], q = ramp(t, u - 0.14, u); for (let m = 0; m < 9; m++) { const a = m * 0.7 + n + 0.3, r = lerp(56, 28, q); warm(x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 0.5, q * 0.8, now, 4.8); } }); paul(X[0], X[1] - 2, now, 8);
    },
    seed({ s, now }) {
      // 两派哲学家从左右两座柱廊走出来，把他围在中间；地上几只啄种子的鸟
      const k = ramp(s, 0.2, 3.6); ath.square(now, 0.5, { stoas: 0 }); for (const [x, w] of [[50, 170], [350, 170], [-170, 180], [570, 180]]) H.stoa(x, 204, w, 96, 6, 1); paving(202, '#262e4c'); paul(200, 230, now, 8); for (const e of [-1, 1]) [[0, 0], [22, 14], [24, -12], [48, 2], [44, 20]].forEach(([d, y], n) => one(200 + e * (lerp(150, 46, k) + d), 230 + y, e < 0 ? SAGE : STOIC, 6 - n * 0.2, 1, now + n)); const q = ramp(s, 3.2, 4.4); say(154, 230, 0, now, SAGE, q, 34, 9, 0.5); say(246, 230, Math.PI, now, STOIC, q, 34, 9, 0.5);
      for (const [x, y, e] of [[150, 262, 1], [262, 262, -1]]) { const p = Math.max(0, Math.sin(now * 4 + x)); at(x, y, 0, () => { g.scale(e * 1.7, 1.7); shape([[-9, -7], [-2, -13, 5, -9], [8, -6, 4, -3], [-2, 0, -9, -7]]); g.closePath(); fill('#6a5a50'); ink('236,214,186', 1, 1.1); const hx = 7 + p * 3, hy = lerp(-12, -3, p); ell(hx, hy, 3.2, 3); fill('#6a5a50'); ink('236,214,186', 1, 1); seg(hx + 3, hy + 0.6, hx + 6.5, hy + 1.6, '240,196,140', 1, 1.4); seg(-8, -7, -15, -9, '236,214,186', 1, 1.6); for (const d of [-1, 2]) seg(d, -2, d, 2, '240,196,140', 1, 1); }); } for (let n = 0; n < 12; n++) { ell(170 + RND[n][0] * 72, 256 + RND[n][1] * 7, 2, 1.5); fill('rgba(240,214,150,0.9)'); }
    },
    climb({ s, now }) {
      // 从集市沿着石阶上那座石头山
      const t = ramp(s, 0.2, 7); day(0.5); far(150, 0.8); ath.acropolis(356, 156, 0.72); ground(154, '#1e2744'); H.stoa(-10, 224, 180, 74, 7, 1); H.stoa(-230, 224, 180, 74, 7, 1); shape([[110, 248], [140, 196, 168, 178], [186, 130, 226, 126], [260, 112, 308, 124], [342, 150, 362, 196], [430, 216, 470, 236], [R, 244], [R, 300], [L, 300], [L, 248]]); g.closePath(); fill('#2b3555'); ink(STONE, 1, 1.6); for (const [x, y, u, v] of [[286, 136, 300, 178], [330, 160, 322, 206], [270, 150, 276, 172], [380, 226, 420, 240], [40, 262, 74, 256], [300, 220, 330, 246]]) { shape([[x, y], [x + 8, (y + v) / 2, u, v]]); ink(STONE, 0.32, 1.1); } const P = curve([120, 256], [240, 256], [170, 190], [254, 128]); for (let n = 0; n < 17; n++) { const [x, y] = P(n / 17); box(x - 13 + n * 0.3, y - 3, 26 - n * 0.6, 5, '#46527a', STONE, 0.95, 1); } for (let n = 6; n >= 0; n--) { const u = 0.36 + t * 0.62 - n * 0.055; if (u < 0) continue; const [x, y] = P(u); n === 3 ? paul(x, y - 9, now, 7) : one(x + (n % 2 ? 4 : -4), y - 9, n % 2 ? SAGE : STOIC, 5.2, 1, now); }
    },
    news({ s, now }) {
      // 一句新鲜话从这头传到那头，再传回来，谁也没停在一处
      ath.square(now, 0.42); const C = [[70, 226], [146, 246], [206, 222], [268, 248], [336, 228], [-40, 240], [440, 238]]; C.forEach(([x, y], n) => { for (let m = 0; m < 6; m++) { const a = m * 1.05 + n + now * 0.12; one(x + Math.cos(a) * 24, y + Math.sin(a) * 10, (m + n) % 4 === 1 ? WOMAN : LAMP, 4.6, 1, now + m); } }); for (let n = 0; n < 5; n++) { const a = C[[0, 1, 2, 3, 4][n]], c = C[[1, 2, 3, 4, 2][n]], k = ramp(s, n * 1.1, 1 + n * 1.1); for (let m = 0; m < 9; m++) { const q = (now * 0.4 + m / 9) % 1; ell(lerp(a[0], c[0], q), lerp(a[1], c[1], q) - Math.sin(Math.PI * q) * 56, 3, 3); fill(`rgba(255,232,176,${k * Math.sin(Math.PI * q)})`); } haze(c[0], c[1], 50 * k, 24 * k, 0.6 * k); }
    },
    hill({ s, now }) {
      const k = ramp(s, 0.3, 3); ath.hill(now, 0.5); HILL.forEach(([x, y], n) => { if (Math.hypot(x - 200, (y - 222) * 1.4) < 42) return; one(lerp(x, 200 + (x - 200) * 0.86, k), y, n % 3 ? LAMP : SAGE, 4.7, 1, now + n); }); haze(200, 218, 110 * k, 60 * k, 0.9 * k, PAUL); paul(lerp(60, 200, k), lerp(214, 218, k), now, lerp(6.4, 10, k)); say(200, 218, -0.2, now, PAUL, ramp(s, 3, 4), 84, 16, 0.6); say(200, 218, Math.PI + 0.2, now, PAUL, ramp(s, 3, 4), 84, 16, 0.6);
    },
    altar({ s, now }) {
      // 小路边一座没有像的坛，坛面有刻痕；他的光照上去，刻痕一道道亮
      const k = ramp(s, 0.4, 3), q = ramp(s, 2, 6.4); day(0.42); far(146, 0.8); ath.acropolis(336, 162, 0.6); ground(152, '#1e2744'); for (const [x, y, z] of [[30, 200, 1.4], [70, 190, 1], [378, 206, 1.4], [-80, 204, 1.4], [490, 206, 1.4]]) olive(x, y, z, now); haze(204, 170, 150 * q, 110 * q, 0.8 * q); for (let n = 0; n < 2; n++) box(130 - n * 12, 220 + n * 9, 148 + n * 24, 9.4, '#3a4566', STONE, 1, 1.3); box(144, 134, 120, 86, '#46527a', STONE, 1, 1.8); box(136, 122, 136, 13, '#59668e', STONE, 1, 1.5); box(140, 112, 128, 10, '#4a567e', STONE, 1, 1.3);
      for (let r = 0; r < 4; r++) { let x = 158; for (let n = 0; n < 9; n++) { const [a, c, d] = RND[r * 9 + n + 20], y = 146 + r * 17, w = 4 + a * 5, f = ramp(q * 36, r * 9 + n, r * 9 + n + 1.4), m = Math.floor(c * 5); if (x + w > 252) break; path(m === 0 ? [[x, y + 9], [x, y], [x + w, y]] : m === 1 ? [[x, y + 9], [x + w / 2, y], [x + w, y + 9]] : m === 2 ? [[x + w, y], [x, y + 4 + d], [x + w, y + 9]] : m === 3 ? [[x, y], [x + w, y + 9]] : [[x, y], [x, y + 9]]); ink(f > 0.5 ? '255,226,158' : '20,28,54', 0.7 + 0.3 * f, 1.7); x += w + 5; } } paul(lerp(20, 108, k), 236, now, 8.6); prints((e) => [lerp(20, 108, e), 252], k, PAUL, 1, 0.1); [[318, 236], [342, 246], [300, 252], [366, 234]].forEach(([x, y], n) => one(x, y, n % 2 ? SAGE : LAMP, 5.2, 1, now));
    },
    maker({ s, now }) {
      // 庙门里关不住的光：从庙里退出来，满了天；水、树、麦子、气息都从那里来
      const k = ramp(s, 0.4, 3.4), q = ramp(s, 2.8, 7.4); day(0.2 + 0.35 * k); haze(200, 20, 460 * k, 230 * k, 1.1 * k); for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU + now * 0.03, r = 60 + 30 * (n % 2); if (Math.sin(t) < 0.55) seg(200 + Math.cos(t) * r * k, 24 + Math.sin(t) * r * 0.8 * k, 200 + Math.cos(t) * (r + 70) * k, 24 + Math.sin(t) * (r + 60) * 0.8 * k, GOLD, 0.45 * k, 1.3); } hills(170, L, R, 0.9); ground(174, '#1e2a48'); g.save(); shape([[250, 178], [330, 174, 420, 180], [R, 180], [R, 226], [420, 222], [310, 214, 250, 178]]); g.closePath(); g.clip(); A.pool(172, now, '#24508a'); g.restore(); H.temple(96, 218, 120, 76, 1); haze(96, 190, 60, 40, 1 - k); for (const [x, y, z, d] of [[196, 214, 1, 0], [226, 206, 0.8, 0.12], [260, 236, 1.2, 0.24], [-20, 214, 1, 0.1], [-120, 216, 1.2, 0.2], [470, 240, 1.2, 0.3]]) { const f = ramp(q, d, d + 0.3); if (f > 0.03) olive(x, y, z * f, now); } for (let n = 0; n < 16; n++) { const x = 290 + n * 9 + RND[n][0] * 6, f = ramp(q, 0.3 + n * 0.03, 0.5 + n * 0.03); if (f > 0.03) H.wheat(x, 264 - RND[n][1] * 6, 26 * f, now); } for (let n = 0; n < 34; n++) { const [a, c] = RND[n + 40], t = (now * 0.12 + c) % 1; light(-60 + a * 520, lerp(40, 236, t), 1.5, '255,240,200', k * Math.sin(Math.PI * t)); } [[40, 244], [76, 252], [112, 242], [150, 254], [180, 240], [216, 256], [250, 250]].forEach(([x, y], n) => warm(x, y, q, now + n, lerp(3.6, 5.2, q)));
    },
    nations({ s, now }) {
      // 从一点光生出各族，散到四面；各处点灯住下，那光其实就在旁边
      const k = ramp(s, 0.4, 4.4), q = ramp(s, 4.6, 8); sky(1); far(154, 0.9); ground(160, '#18213d'); [[52, 188, 0], [140, 180, 1], [262, 180, 2], [350, 190, 3], [-90, 194, 1], [-220, 200, 0], [480, 196, 2], [610, 200, 3]].forEach(([x, y, m], n) => fade(ramp(k, 0.5 + (n % 4) * 0.08, 0.9), () => (m === 0 ? A.tents.tent(x, y, 0.32, 1, 1) : m === 1 ? house(x, y, 0.56, now, { lit: 1 }) : m === 2 ? H.tileHouse(x, y, 50, 30, 1) : village(x, y, 0.34, 1, now)))); haze(200, 222, 60, 34, 1 - k); EARTH.forEach(([x, y], n) => { const f = ramp(k, (n % 10) * 0.04, 0.6 + (n % 10) * 0.04), X = lerp(200, x, f), Y = lerp(222, y, f), me = n % 4 === 0; if (me) haze(X, Y, 26 * q, 18 * q, 1.1 * q); warm(X, Y, me ? q : 0, now, 4); if (me && q > 0.01) for (let m = 0; m < 5; m++) { const t = (now * 0.3 + m / 5) % 1, a = m * 1.3 + n; ell(X + Math.cos(a) * 16 * (1 - t), Y + Math.sin(a) * 10 * (1 - t), 1.2, 1.2); fill(`rgba(255,230,170,${q * Math.sin(Math.PI * t)})`); } });
    },
    craft({ s, now }) {
      // 石匠的工场：凿子、锤子、金、银、石头；凿出来的只是石头，光在人这边
      const k = ramp(s, 0.4, 5.6), hit = s < 5.6 ? Math.abs(Math.sin(s * 4)) : 0.3, C = '240,196,140'; g.fillStyle = '#171f3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -120, 1240, 322, '#1d2748', 20); flat(202, '#262b46'); for (const x of [-180, 300, 560]) box(x, 108, 90, 6, '#5a4430', WOOD, 1, 1.1); lamp(320, 102, now, 1, 1.1); jar(372, 108, 24, 1); box(126, 206, 96, 16, '#6a4c30', WOOD, 1, 1.4); for (const e of [138, 210]) seg(e, 222, e, 246, WOOD, 1, 4); const W = 40; fade(1 - ramp(k, 0.55, 1), () => { box(134, 108, 80, 98, '#7a86ac', '240,244,255', 1, 1.7); for (let n = 0; n < 9; n++) seg(142 + (n % 3) * 24, 118 + n * 9, 154 + (n % 3) * 24, 114 + n * 9, '240,244,255', 0.5, 1); }); fade(ramp(k, 0.45, 0.95), () => { quad([[132, 128], [174, 104], [216, 128]], '#8a96bc', '240,244,255', 1, 1.6); box(134, 128, 80, 8, '#8a96bc', '240,244,255', 1, 1.3); box(140, 136, 68, 62, '#10172e', '240,244,255', 0.8, 1); for (const e of [140, 198]) { box(e, 136, 10, 62, '#7a86ac', '240,244,255', 1, 1.2); } box(132, 198, 84, 8, '#8a96bc', '240,244,255', 1, 1.3); at(174, 198, 0, () => { box(-9, -34, 18, 34, '#5a668c', '240,244,255', 1, 1.2); quad([[-12, -34], [0, -42], [12, -34]], '#6a769c', '240,244,255', 1, 1.1); }); }); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 70], f = ramp(k, c * 0.8, c * 0.8 + 0.2); if (f > 0) { const x = lerp(200, 226 + a * 60, f), y = lerp(140, 240 + c * 14, f * f); quad([[x - 4, y], [x, y - 4], [x + 4, y + 1], [x, y + 3]], '#7a86ac', '240,244,255', 0.8, 0.8); } }
      at(174 + W + 4, 146, -0.4, () => box(0, -2.4, 32, 5, '#59607c', '206,216,240', 1, 1.1)); at(174 + W + 44 + hit * 14, 122 - hit * 12, 0.9 + hit * 0.5, () => { box(-3, -4, 6, 36, '#6a4a30', C, 1, 1.1); box(-14, -14, 28, 12, '#4a3626', C, 1, 1.3); }); for (const [x, c, l] of [[36, '#8a6a2c', GOLD], [92, '#7a86a4', '226,234,250']]) for (const [d, v, z, m] of [[-14, 246, 0.8, 0], [10, 248, 1, 1], [-3, 236, 0.7, 2]]) at(x + d, v, m * 1.3, () => { g.scale(z, z); shape([[-13, 5], [-14, -5, -4, -8], [5, -11, 12, -3], [15, 5, 5, 7], [-4, 9, -13, 5]]); g.closePath(); fill(c); ink(l, 1, 1.4); seg(-5, -3, 2, -5, l, 0.7, 1); }); const q = ramp(s, 3.6, 6.8); haze(336, 220, 110 * q, 60 * q, q); [[306, 214], [326, 234], [350, 214], [374, 232], [346, 252]].forEach(([x, y]) => warm(x, y, q, now, 6));
    },
    day({ s, now }) {
      // 夜过去，天边亮起；一座打开的石墓，光从里面出来，照到各处的人
      const k = ramp(s, 0.4, 4), q = ramp(s, 3, 7.4), o = ramp(s, 1.6, 4); day(0.05 + 0.85 * k); haze(300, 150, 260 * k, 130 * k, k); far(152, 0.9); ground(158, '#20294a'); shape([[214, 222], [220, 156, 270, 140], [330, 122, 392, 142], [440, 160, 452, 222]]); g.closePath(); fill('#333e62'); ink(STONE, 1, 1.6); box(300, 172, 46, 50, '#0a0f1f', STONE, 1, 1.6); box(301, 173, 44, 48, `rgba(255,230,170,${q})`); haze(322, 198, 160 * q, 110 * q, 1.1 * q); at(lerp(322, 378, o), 198, o * 2, () => { ell(0, 0, 27, 27); fill('#4a5678'); ink(STONE, 1, 1.7); for (const [x, y] of [[-9, -6], [6, 8], [8, -10]]) seg(x, y, x + 7, y + 3, STONE, 0.6, 1); }); one(lerp(322, 250, ramp(q, 0.3, 1)), lerp(206, 200, q), GOLD, 9 * q, q, now); EARTH.forEach(([x, y]) => { if (y < 224) return; const d = Math.hypot(x - 280, y - 210); warm(x, y, ramp(q * 620, d, d + 130), now, 4.6); });
    },
    mock({ s, now }) {
      // 山顶另一头，天色晚了：左边一群散着下坡走远，右边几点靠到他跟前
      const k = ramp(s, 1, 6.2); day(0.3); hills(150, L - 100, R + 100, 0.6); far(176, 0.8); shape([[L, 262], [-160, 254, -40, 236], [60, 206, 130, 176], [170, 162, 260, 166], [420, 172, R, 164], [R, 300], [L, 300]]); g.closePath(); fill('#2b3555'); ink(STONE, 1, 1.7); for (let n = 0; n < 16; n++) { const x = 150 + n * 42, y = 190 + ((n * 0.618) % 1) * 62; shape([[x, y], [x + 12, y - 6, x + 24, y - 2]]); ink(STONE, 0.3, 1); } const P = curve([190, 214], [110, 226], [20, 246], [-260, 268]); road(P, 12, 18);
      for (let n = 0; n < 13; n++) { const u = cl(-0.02 + (n % 5) * 0.05 + k * (0.5 + n * 0.035)), [x, y] = P(u), [a, c] = RND[n + 14]; const X = x + (a - 0.5) * 50, Y = y - 8 + (c - 0.5) * 26; one(X, Y, n % 3 ? LAMP : SAGE, 6, 1 - 0.4 * k, now + n); if (n % 3 === 0) say(X, Y, Math.atan2(210 - Y, 262 - X), now + n, '236,150,120', ramp(s, 0.2, 1), 62, 11, 0.4); }
      paul(262, 210, now, 10); [[366, 206], [392, 226], [350, 240], [410, 200], [330, 254], [384, 250]].forEach(([x, y], n) => warm(lerp(x, 262 + (x - 262) * 0.62, k), lerp(y, 214 + (y - 214) * 0.8, k), k, now + n, 6.2)); haze(300, 220, 90 * k, 50 * k, 0.8 * k);
    
    },
    few({ s, now }) {
      // 他从山上下来，后面多了几点光
      const t = ramp(s, 0.2, 7); day(0.5); far(150, 0.8); ath.acropolis(330, 158, 0.7); ground(156, '#1e2744'); shape([[L, 176], [-20, 150, 40, 142], [110, 134, 142, 164], [180, 206, 250, 226], [270, 236, 240, 300], [L, 300]]); g.closePath(); fill('#2b3555'); ink(STONE, 1, 1.6); for (const [x, y] of [[30, 176], [80, 190], [120, 220], [-40, 200], [60, 236]]) { shape([[x, y], [x + 12, y + 8, x + 8, y + 24]]); ink(STONE, 0.32, 1.1); } const P = curve([70, 140], [170, 160], [180, 250], [372, 244]); road((q) => (q < 0.55 ? P(q / 0.55) : [lerp(372, R + 40, (q - 0.55) / 0.45), lerp(244, 236, (q - 0.55) / 0.45)]), 8, 18); for (const [x, y, k] of [[300, 206, 1], [360, 200, 0.9], [480, 214, 1.2], [580, 210, 1.1]]) olive(x, y, k, now); prints(P, t * 0.84, GOLD, 1.1, 0.045); [[0, null, 8], [0.1, '150,220,226', 6.6], [0.17, WOMAN, 6.4], [0.25, WARM, 5.6], [0.31, WARM, 5.4], [0.37, WARM, 5.2]].forEach(([d, c, r], n) => { const u = t * 0.86 - d + 0.02; if (u < 0) return; const [x, y] = P(u); if (n) haze(x, y - 8, 26, 18, 0.6); c ? one(x, y - 9 + (n % 2) * 4, c, r, 1, now) : paul(x, y - 9, now, r); }); [[10, 146], [34, 138], [104, 142]].forEach(([x, y]) => one(x, y - 6, SAGE, 4.4, 0.8, now));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
