// 《以斯拉记》第 2 章故事版的画面：回来的人，一家一家地数。数目画成一堆堆灯和一队队牲口，不画格子。
// 光：所罗巴伯 = 橙；耶书亚 = 薄荷绿；祭司、利未人 = 暖白；众人 = 蓝白；省长 = 杏黄。布景从 ezra-1.js 的 persia(K) 拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { JESHUA, PRIEST, SHESH, STONE, WARM, WOOD, ZERUB, persia, rnd } from './legacy/ezra-1.js';

export const BEATS = [
  { at: '各回自己的城', set: 'map', dur: 8, p: {} },
  { at: '领头的有所罗巴伯和耶书亚', set: 'lead', dur: 7, p: {} },
  { at: '巴录的子孙有二千一百七十二人', set: 'big', dur: 7.5, p: {} },
  { at: '亚特的子孙九十八人', set: 'small', dur: 7, p: {} },
  { at: '也有人按老家的城来数', set: 'towns', dur: 8, p: {} },
  { at: '亚斯玛弗只有四十二个人', set: 'fortytwo', dur: 7, p: {} },
  { at: '祭司有四家', set: 'priests', dur: 7.5, p: {} },
  { at: '歌唱的一百二十八个', set: 'levites', dur: 7.5, p: {} },
  { at: '接着是尼提宁', set: 'servants', dur: 7, p: {} },
  { at: '说不出自己的父家', set: 'unknown', dur: 7, p: {} },
  { at: '没有找到，就被当作不洁净', set: 'search', dur: 8, p: {} },
  { at: '省长对他们说', set: 'wait', dur: 7, p: {} },
  { at: '四万二千三百六十人', set: 'all', dur: 8, p: {} },
  { at: '七百三十六匹马', set: 'herd', dur: 8, p: {} },
  { at: '到了耶和华的殿那里', set: 'site', dur: 7.5, p: {} },
  { at: '捐到工程的库里', set: 'fund', dur: 7.5, p: {} },
  { at: '各住进了自己的城里', set: 'home', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

/** 一堆灯：n 点散在椭圆里，中间密一点（黄金角） */
const HEAP = (n, x, y, rx, ry, seed = 0) => Array.from({ length: n }, (_, m) => { const q = Math.sqrt((m + 0.5) / n), t = m * 2.39996 + seed; return [x + Math.cos(t) * q * rx + (rnd(m * 2 + seed * 7) - 0.5) * 5, y + Math.sin(t) * q * ry + (rnd(m * 2 + 1 + seed * 7) - 0.5) * 3]; });

const sets = (K) => {
  const { g, at, ell, fill, ink, palm, path, seg } = K;
  const S = persia(K), { bale, blocks, box, camel, caravan, crate, curve, donkey, fade, folk, grace, haze, house, jeru, one, plain, quad, rings, road, ruin, shape, steed, steps, tent } = S;
  const dots = (P, c, r, k, s, wait = 2.4) => P.forEach(([x, y], n) => { const a = ramp(s, 0.2 + rnd(n + 3) * wait, 0.9 + rnd(n + 3) * wait) * k; if (a > 0) one(x, y, c, r, a); });
  const fire = (x, y, k, now) => { haze(x, y - 4, 46 * k, 34 * k, 0.8, '255,190,110'); for (const e of [-1, 1]) at(x, y, e * 0.3, () => box(-8 * k, -2 * k, 16 * k, 3 * k, '#6a4a2e', WOOD, 1, 0.9)); S.flame(x, y - 2, 15 * k, now); };
  /** 山坡上的小城：平顶房子，lit 亮几成 */
  const hamlet = (x, y, k, lit, n = 5, seed = 0) => { shape([[x - 60 * k, y + 6], [x - 20 * k, y - 18 * k, x + 20 * k, y - 16 * k], [x + 44 * k, y - 8 * k, x + 62 * k, y + 6]]); g.closePath(); fill('#24305a'); ink(STONE, 0.6, 1); if (lit > 0) haze(x, y - 14 * k, 60 * k, 40 * k, 0.8 * lit, WARM); for (let m = n - 1; m >= 0; m--) house(x + (m - (n - 1) / 2) * 19 * k, y - (m % 2 ? 11 : 1) * k, 19 * k, (17 + rnd(seed + m) * 7) * k, lit, m % 2 ? '#202a50' : '#2c3763'); };
  /** 长琴：斜的琴臂，几根弦 */
  const lyre = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-13, -14], [-19, -30, -13, -48]]); ink(WOOD, 1, 4.4); shape([[13, -14], [22, -32, 17, -58]]); ink(WOOD, 1, 4.4); seg(-18, -46, 23, -57, WOOD, 1, 4.6); for (let n = 0; n < 8; n++) { const e = -10 + n * 2.9, b = Math.sin(now * 22 + n * 2) * 0.9; shape([[e, -7], [e + 1 + b, -28, e * 1.25 + 2, -50 - n * 0.95]]); ink('255,244,214', 0.95, 0.9); } shape([[-18, 0], [-21, -15, -15, -18], [0, -13, 15, -18], [21, -15, 18, 0]]); g.closePath(); fill('#6a4426'); ink(WOOD, 1, 1.6); });
  const drops = (x, y, now, c = '255,236,190', w = 40) => { for (let n = 0; n < 16; n++) { const t = (now * 0.22 + n / 16) % 1, a = -Math.PI * (0.12 + 0.76 * rnd(n + 40)); ell(x + Math.cos(a) * (10 + t * w), y + Math.sin(a) * (10 + t * w), 1.5, 1.5); fill(`rgba(${c},${0.95 * Math.sin(Math.PI * t)})`); } };
  return {
    map({ now, s }) {
      const t = ramp(s, 0.4, 7.4); S.route(now, { t, lit: 0.4 + t * 0.6 }); for (let n = 0; n < 34; n++) { const q = cl(t * 1.12 - n * 0.0034 * (1 + n * 0.12)), [x, y] = S.way(q), a = n * 2.4; one(x + Math.cos(a) * (n ? 7 : 0), y + Math.sin(a) * (n ? 6 : 0), n === 0 ? ZERUB : n === 1 ? JESHUA : LAMP, n < 2 ? 5 : 2.8); }
    },
    lead({ now, s }) {
      plain(150, 0.45); jeru(200, 158, 0.42, now, { homes: 0.1 }); const f = curve([200, 340], [230, 270], [180, 210], [200, 160]); road(f, 170, 16); const t = ramp(s, 0.2, 5.6); for (let n = 0; n < 46; n++) one(200 + (rnd(n) - 0.5) * 150, lerp(330, 256, t) + rnd(n + 60) * 40, LAMP, 3); // 十一个领头的走在前面
      for (let n = 0; n < 11; n++) { const lead = n < 2, x = lead ? 186 + n * 30 : 132 + (n - 2) * 17.4, y = lerp(300, lead ? 204 : 228 + (n % 2) * 9, t); one(x, y, n === 0 ? ZERUB : n === 1 ? JESHUA : '206,196,236', lead ? 10 : 6.2); }
    },
    big({ now, s }) {
      plain(120); for (const [x, y, k] of [[-90, 176, 0.9], [474, 170, 0.9], [-250, 200, 1], [640, 200, 1]]) { tent(x, y, k); dots(HEAP(20, x, y + 26, 44, 14, x), LAMP, 2.6, 1, s); } tent(86, 146, 0.8); tent(128, 140, 0.7); tent(280, 142, 0.8); tent(326, 146, 0.75); // 一点灯算二十个人：左边一百零九点，右边一百四十一点
      fire(34, 172, 1, now); fire(376, 172, 1, now); dots(HEAP(109, 92, 202, 60, 42, 1), LAMP, 2.9, 1, s, 4); dots(HEAP(141, 280, 226, 112, 36, 2), '196,222,255', 2.9, 1, s, 5);
    },
    small({ now, s }) {
      plain(150); haze(200, 220, 150, 60, 0.4); tent(112, 196, 1.3); tent(288, 196, 1.3); fire(112, 244, 1, now); fire(288, 244, 1, now); dots(HEAP(5, 112, 256, 42, 18, 3), LAMP, 5, 1, s, 3); dots(HEAP(5, 288, 256, 42, 18, 5), '196,222,255', 5, 1, s, 3); // 同样一点灯算二十个：只有五点
      for (const x of [-130, -20, 420, 530]) tent(x, 176, 0.7, 0.3); { const t = cl((s - 1) / 5); box(152, 196, 96, 5, '#6a4a2e', WOOD, 1, 1.2); S.scroll(200, 158, 104, 62, { t, rows: 5 }); }
    },
    towns({ now, s }) {
      plain(110); const T = [[72, 150, 0.8, 6, 1], [306, 140, 0.8, 7, 2], [350, 226, 0.9, 17, 3], [120, 226, 1.25, 90, 4]]; // 伯利恒、亚拿突、耶利哥、西拿：人越多，进城的灯越多
      T.forEach(([x, y, k, n, sd], i) => { const t0 = 0.3 + i * 1.1, t = ramp(s, t0 + 1.4, t0 + 3.4); hamlet(x, y, k, t, i === 3 ? 6 : 4, sd * 9); if (i === 2) { palm(x - 46, y + 4, 40, 1); palm(x + 48, y + 6, 34, 1); } for (let m = 0; m < n; m++) { const q = ramp(s, t0 + (m / n) * 1.6, t0 + 1.8 + (m / n) * 1.6), P = HEAP(n, x, y + 18 * k + (i === 3 ? 10 : 0), (i === 3 ? 84 : 30) * k, (i === 3 ? 18 : 7) * k, sd)[m]; if (q > 0.02) one(lerp(200, P[0], q), lerp(300, P[1], q), LAMP, 2.8, 0.3 + 0.7 * q); } }); hamlet(-110, 180, 1, 0.3, 5, 40); hamlet(-270, 200, 1.1, 0.3, 5, 50); hamlet(500, 180, 1, 0.3, 5, 60); hamlet(660, 210, 1.1, 0.3, 5, 70);
    },
    fortytwo({ now, s }) {
      plain(150); const t = ramp(s, 2.6, 5.6); hamlet(200, 190, 2, 0.25 + 0.75 * t, 5, 12); const f = curve([200, 330], [150, 280], [240, 236], [200, 200]); road(f, 74, 20); // 正好四十二点
      for (let n = 0; n < 42; n++) { const q = ramp(s, 0.1 + n * 0.05, 3.6 + n * 0.05), P = HEAP(42, 200, 236, 116, 30, 8)[n]; one(lerp(200 + (rnd(n + 9) - 0.5) * 50, P[0], q), lerp(320, P[1], q), LAMP, 4); }
    },
    priests({ now, s }) {
      plain(120); ruin(200, 176, 0.98, now, { weed: 1 }); const C4 = [[-60, 180], [40, 300], [360, 300], [460, 180]]; C4.forEach(([x0, y0], i) => { const N = [24, 26, 31, 25][i], P = HEAP(N, [84, 146, 254, 316][i], [214, 250, 250, 214][i], 36, 17, i); P.forEach(([x, y], n) => { const t = ramp(s, 0.2 + n * 0.05, 3.4 + n * 0.07); one(lerp(x0, x, t), lerp(y0, y, t), PRIEST, 3.6); }); }); // 四家祭司从四面来，围着烧过的殿
    },
    levites({ now, s }) {
      plain(196); for (let n = 0; n < 3; n++) haze(70 + n * 130, 180, 74, 80, 0.45, WARM); K.jar(48, 206, 34, 1); K.jar(74, 206, 26, 1); bale(100, 206, 30, 20); lyre(200, 206, 1.25, now); at(330, 206, 0, () => { box(-34, -80, 12, 80, '#46506e', STONE, 1, 1.2); box(22, -80, 12, 80, '#46506e', STONE, 1, 1.2); box(-38, -90, 76, 11, '#59617f', STONE, 1, 1.3); box(-22, -78, 44, 78, '#e0aa62', STONE, 1, 1); box(-22, -78, 30, 78, '#6a4a2e', WOOD, 1, 1.2); for (const u of [-14, -7, 0]) seg(u, -78, u, 0, '40,26,18', 0.9, 1.1); for (const v of [-60, -18]) box(-22, v - 3, 30, 5, '#8a6430', WOOD, 1, 0.9); }); drops(204, 150, now); // 74、128、139：正好这么多点
      const t = (i) => 0.2 + i * 1.3; [[74, 72, 42], [128, 200, 60], [139, 328, 62]].forEach(([n, x, w], i) => HEAP(n, x, 246, w, 26, i + 4).forEach(([u, v], m) => { const a = ramp(s, t(i) + (m / n) * 2, t(i) + 0.8 + (m / n) * 2); if (a > 0) one(u, v, i === 0 ? PRIEST : LAMP, 2.7, a); }));
    },
    servants({ now, s }) {
      plain(186); K.palm(-60, 196, 70, 0.9); K.palm(456, 196, 70, 0.9); at(306, 212, 0, () => { for (let r = 0; r < 3; r++) for (let m = 0; m < 5; m++) box(-46 + m * 19 - (r % 2) * 5, -12 - r * 11, 18 + (m % 2), 11, ['#46506e', '#505b7c', '#3f4966'][(m + r) % 3], STONE, 0.95, 1); for (const e of [-40, 40]) box(e - 3, -80, 6, 46, '#6a4a2e', WOOD, 1, 1.1); box(-48, -84, 96, 6, '#6a4a2e', WOOD, 1, 1.1); seg(0, -78, 0, -50, '226,206,160', 1, 1.6); K.jar(0, -36, 20, 1); }); // 打水、抱柴
      const f = curve([288, 214], [240, 256], [170, 250], [104, 216]); steps(f, ramp(s, 0.2, 5), WARM, 1, 0.07); for (let n = 0; n < 4; n++) { const t = ramp(s, 0.2 + n * 1, 3.4 + n * 1), [x, y] = f(t); if (t < 0.98) { K.jar(x + 13, y + 2, 20, 1); one(x - 4, y, LAMP, 5.6); } } for (let n = 0; n < 5; n++) if (ramp(s, 3 + n * 0.8, 3.4 + n * 0.8) > 0 || n === 0) K.jar(48 + n * 17, 214 + (n % 2) * 8, 26, 1);
      for (let n = 0; n < 9; n++) at(38 + (n % 3) * 22 + Math.floor(n / 3) * 10, 180 - Math.floor(n / 3) * 8, 0.03, () => { box(-24, -3.6, 48, 7, '#6a4a2e', WOOD, 1, 1); ell(24, 0, 2.4, 3.6); fill('#b98a5c'); ink(WOOD, 1, 0.8); }); folk(40, -100, 520, 246, 282, now, { a: ramp(s, 0.6, 3), r: 3.2 });
    },
    unknown({ now, s }) {
      plain(150, 0.15); S.scroll(200, 92, 240, 112, { t: 1, rows: 6 }); for (const [x, y, w, h] of [[162, 64, 92, 17], [246, 98, 108, 18], [140, 128, 74, 15]]) { const P = []; for (let n = 0; n < 22; n++) { const q = (n / 22) * TAU, r = 0.78 + rnd(n * 3 + Math.round(x)) * 0.34; P.push([x + Math.cos(q) * w * 0.5 * r, y + Math.sin(q) * h * 0.5 * r]); } path(P); g.closePath(); fill('#1a2342'); ink('120,84,48', 1, 1.8); } // 册子上蛀掉、破掉的地方，正好是名字；人从各处走来，灯暗一些
      HEAP(33, 200, 236, 130, 34, 9).forEach(([x, y], n) => { const t = ramp(s, 0.2 + n * 0.06, 3.6 + n * 0.06), a = (n % 5) * 1.25 + 0.2; one(lerp(200 + Math.cos(a) * 320, x, t), lerp(236 + Math.abs(Math.sin(a)) * 80, y, t), '176,184,214', 4, 0.8); });
    },
    search({ now, s }) {
      S.room(222); box(40, 178, 320, 9, '#6a4a2e', WOOD, 1, 1.5); for (const x of [58, 342]) seg(x, 187, x, 222, WOOD, 1, 4); S.lamp(66, 172, 1.3, now, 1); haze(200, 120, 170, 90, 0.6); S.scroll(208, 122, 240, 98, { t: 1, rows: 8 }); const t = cl((s - 0.3) / 6.4), row = Math.min(7, Math.floor(t * 8)), q = t * 8 - row; // 手指一样的光顺着一行行找过去，走到底也没有
      for (let r = 0; r <= row; r++) { const x1 = r < row ? 100 : lerp(316, 100, cl(q)); seg(316, 91 + r * 10.4, x1, 91 + r * 10.4, '190,90,60', 0.75, 1.1); } one(lerp(316, 100, cl(q)), 86 + row * 10.4, PRIEST, 4.4); for (let n = 0; n < 3; n++) one(150 + n * 50, 250, PRIEST, 8 - 1.6 * ramp(s, 5.6, 7.6), 1 - 0.45 * ramp(s, 5.6, 7.6));
    },
    wait({ now, s }) {
      plain(176); const t = ramp(s, 0.6, 4); at(214, 176, 0, () => { haze(0, -40, 80, 60, 0.7, WARM); box(-48, -34, 96, 7, '#6a4a2e', WOOD, 1, 1.4); for (const e of [-40, 40]) seg(e, -27, e, 0, WOOD, 1, 3.6); for (let n = 0; n < 2; n++) for (let m = 0; m < 4 - n; m++) { ell(-30 + m * 20 + n * 10, -36.5 - n * 4, 10, 2.4); fill('#b98a4c'); ink('250,222,168', 1, 1); } }); K.jar(286, 178, 30, 1); // 至圣的饼摆在绳子那一边，三家人留在这一边等
      for (let r = 0; r < 2; r++) for (let n = 0; n < 44; n++) { const w = 26 + rnd(n + r * 50) * 4; box(L + n * 28 + (r % 2) * 12, 212 - r * 11 - 10, w, 11, ['#46506e', '#505b7c', '#3f4966'][(n + r) % 3], STONE, 0.9, 1); } // 一道矮墙隔着
      for (let n = 0; n < 12; n++) { const [x, y] = HEAP(12, 190, 254, 120, 24, 6)[n], u = -40 * ramp(s, 0.2 + n * 0.08, 2.4 + n * 0.08) + 34 * ramp(s, 3 + n * 0.05, 5.4 + n * 0.05); one(x, y + 20 + u * 0.7, PRIEST, 5.4, 0.85); } one(92, 234, SHESH, 9);
    },
    all({ now, s }) {
      plain(92); jeru(200, 98, 0.32, now, { homes: 0.1 }); const t = cl(s / 7); // 一点算一百人：四百二十四点；后面七十三点暖色的是奴仆，两点唱歌的
      for (let n = 0; n < 499; n++) { const u = ((n * 0.618034) % 1), d = Math.sqrt((n + 0.5) / 499), y = 108 + d * 172, x = 200 + (u - 0.5) * lerp(260, 660, d) + (rnd(n) - 0.5) * 12; if (rnd(n + 111) > t * 1.15) continue; const serv = n >= 424 && n < 497, sing = n >= 497; one(x, y, sing ? '255,190,210' : serv ? '240,200,150' : LAMP, (sing ? 4 : 1.5 + d * 1.6), 1); }
    },
    herd({ now, s }) {
      plain(96, 0.4); const mv = s < 7.6 ? now * 4 : 0; // 一头算一百：驴六十七、骆驼四、骡子两头半、马七
      const D = Array.from({ length: 67 }, (_, n) => { const r = Math.floor(n / 14); return [(n % 14) * 30 - 6 + (r % 2) * 15 + rnd(n + 8) * 8, 150 + r * 22, 0.44 + r * 0.05]; }), t = ramp(s, 0.2, 4.6); D.forEach(([x, y, k], n) => donkey(x + (1 - t) * (200 + rnd(n) * 260), y, k, t < 1 ? mv + n : 0, { dir: -1, pack: n % 2 }));
      for (let n = 0; n < 7; n++) steed(lerp(-120, 32 + n * 26, ramp(s, 0.4, 3)), 126, 0.42, 1); for (let n = 0; n < 4; n++) camel(lerp(-120, 236 + n * 34, ramp(s, 0.4, 3)), 126, 0.5, 0, 1); for (let n = 0; n < 2; n++) donkey(lerp(520, 368 + n * 24, ramp(s, 0.4, 3)), 126, 0.55, 0, { mule: 1, dir: -1 }); for (const e of [-1, 1]) for (let n = 0; n < 24; n++) donkey(200 + e * (246 + (n % 6) * 32), 160 + Math.floor(n / 6) * 24, 0.5, 0, { dir: -e, pack: n % 2 }); folk(16, -60, 460, 268, 282, now, { r: 3.6 });
    },
    site({ now, s }) {
      plain(140); ruin(200, 206, 1.35, now, { weed: 1 }); const t = ramp(s, 2.6, 6); haze(200, 212, 150, 34, t, WARM); for (let n = 0; n < 9; n++) { const u = ramp(s, 2.4 + n * 0.3, 3 + n * 0.3); if (u > 0) fade(u, () => box(74 + n * 28, 212, 28, 13, '#59617f', '255,236,190', 1, 1.6)); } // 地下原来的根基露出来
      for (let n = 0; n < 26; n++) { const q = ramp(s, 0.1 + n * 0.05, 2.8 + n * 0.05), e = n % 2 ? 1 : -1; one(200 + e * lerp(330, 14 + (n >> 1) * 14, q), 246 + (n % 3) * 11, n === 0 ? ZERUB : n === 1 ? JESHUA : LAMP, n < 2 ? 8 : 4.2); } for (const [x, f] of [[96, () => crate(96, 248, 0.6)], [304, () => crate(304, 248, 0.6)]]) if (s > 2.4) f(x);
    },
    fund({ now, s }) {
      S.room(178); g.fillStyle = '#2a2440'; g.fillRect(L, 178, R - L, 300); seg(L, 178, R, 178, GOLD, 0.7, 1.2); haze(200, 200, 200, 90, 0.7); const t = ramp(s, 0.2, 3.2), u = ramp(s, 2, 5), v = ramp(s, 3.6, 6.6); // 金币、银条、叠好的长袍
      at(84, 250, 0, () => { box(-52, -34, 104, 34, '#6a4a2e', WOOD, 1, 1.6); for (const x of [-34, 34]) seg(x, -34, x, 0, '226,206,160', 1, 3); }); for (let n = 0; n < 61 * t; n++) { const r = n < 24 ? 0 : n < 42 ? 1 : n < 54 ? 2 : 3, m = n - [0, 24, 42, 54][r], N = [24, 18, 12, 7][r]; ell(84 + (m - (N - 1) / 2) * 4 + rnd(n) * 2, 215 - r * 6 + rnd(n + 9) * 3, 5.4, 3.6); fill(n % 2 ? '#d8a748' : '#c08a36'); ink('255,246,214', 1, 0.8); } if (t < 1) for (let n = 0; n < 7; n++) { const q = (now * 1.2 + n / 7) % 1; ell(84 + (n % 3) * 8 - 8, lerp(110, 206, q), 5, 3.4); fill('#d8a748'); ink('255,246,214', 1, 0.8); }
      for (let n = 0; n < 25 * u; n++) { const r = Math.floor(n / 7), x = 172 + (n % 7) * 14 + r * 7 - (r > 2 ? 0 : 0), y = 250 - r * 9; if (r > 3) break; quad([[x - 9, y], [x - 7, y - 8], [x + 7, y - 8], [x + 9, y]], '#8d9ac0', '240,246,255', 1, 1); } for (let n = 0; n < 3; n++) S.robe(290 + n * 42, 250 - (n % 2) * 6, 0.55, 'white', ramp(s, 3.6 + n * 0.8, 4.8 + n * 0.8), '178,122,222'); one(84, 274, ZERUB, 6); one(214, 274, JESHUA, 6); one(342, 278, PRIEST, 6);
    },
    home({ now, s }) {
      plain(92); jeru(200, 104, 0.34, now, { homes: 0.5, temple: 0 }); const V = [[70, 146, 0.8], [326, 142, 0.8], [200, 172, 0.9], [40, 208, 1], [350, 210, 1], [196, 244, 1.15], [-100, 170, 0.9], [-220, 220, 1.1], [500, 170, 0.9], [630, 220, 1.1], [-340, 180, 0.9], [760, 190, 0.9]]; V.forEach(([x, y, k], n) => { const t = ramp(s, 0.3 + n % 6 * 0.8, 2.6 + n % 6 * 0.8); hamlet(x, y, k, 0.05 + 0.95 * t, 4, n * 7); for (let m = 0; m < 6; m++) { const q = ramp(s, 0.1 + n % 6 * 0.8 + m * 0.1, 2 + n % 6 * 0.8 + m * 0.1); if (q > 0 && q < 0.98 || q >= 0.98 && m < 3) one(lerp(200, x - 20 + m * 14, q), lerp(110, y + 12, q), m % 3 ? LAMP : PRIEST, 3, q < 0.98 ? 1 : 0.8); } });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
void PALE; void TAU;
