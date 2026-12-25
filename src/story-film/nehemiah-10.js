// 《尼希米记》第 10 章故事版的画面：写下来、盖上印的约定，和大家答应要做的几件事。人物颜色与布景见 nehemiah-1.js。
// 印画成压在湿泥团上的圆筒印；殿里的储藏室是一间平顶长屋。
import { LAMP, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEVI, NOBLE, PRIEST, RND, STONE, walls } from './legacy/nehemiah-1.js';

export const BEATS = [
  { at: '我们立下了一份可靠的约定', set: 'write', dur: 7.5, p: {} },
  { at: '第一个是省长尼希米', set: 'seal', dur: 8, p: {} },
  { at: '其余的百姓，连同他们的妻子', set: 'swear', dur: 7.5, p: {} },
  { at: '儿女不和这地的各民族通婚', set: 'homes', dur: 7, p: {} },
  { at: '有人在安息日带粮食来卖', set: 'sabbath', dur: 7.5, p: {} },
  { at: '每到第七年', set: 'seventh', dur: 8, p: {} },
  { at: '每人每年捐一舍客勒', set: 'silver', dur: 7, p: {} },
  { at: '他们抽签排定', set: 'wood', dur: 8, p: {} },
  { at: '各样树上初熟的果子', set: 'first', dur: 8, p: {} },
  { at: '利未人又从里面拿出十分之一', set: 'tenth', dur: 8, p: {} },
  { at: '我们不离弃我们上帝的殿', set: 'house', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, seg, sky } = K;
  const W = walls(K), { U, above, box, curve, day, fade, haze, land, motes, neh, one, portal, run, sack, shape, sheaf } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], ROSE = '250,216,226';
  /** 一团压了印的泥，系在绳上。t 压下去的程度 */
  const clay = (x, y, r, t, c = '#8a5a44', seed = 0) => { seg(x, y - r - 5, x, y, '196,150,100', 1, 1.6); ell(x, y, r * (1 + 0.12 * t), r * (1 - 0.08 * t)); fill(c); ink('240,190,150', 1, 1.3); if (t > 0.3) for (let n = 0; n < 5; n++) { const u = x - r * 0.5 + rnd(n + seed) * r, v = y - r * 0.5 + n * r * 0.24; seg(u - r * 0.3, v, u + r * 0.3, v + (rnd(n + seed + 9) - 0.5) * 5, '255,214,176', t, 1.2); } };
  /** 储藏室：敞开正面的平顶长屋，架上摆罐子和口袋；fullness 0–1 */
  const store = (x, y, w, h, full, now) => { box(x - w / 2, y - h, w, h, '#1c2442', '214,204,186', 0.9, 1.4); seg(x - w / 2 - 6, y - h, x + w / 2 + 6, y - h, STONE, 1, 4); seg(x - w / 2 + 6, y - h / 2, x + w / 2 - 6, y - h / 2, '196,146,96', 1, 2.6); W.lamp(x, y - h + 18, now, 1, 0.7); const m = Math.floor((w - 20) / 22); for (let r = 0; r < 2; r++) for (let n = 0; n < m; n++) { const a = cl(full * (m * 2 + 2) - (r * m + n)); if (a <= 0) continue; const u = x - w / 2 + 20 + n * 22, v = r ? y - h / 2 - 1 : y - 1; (n + r) % 3 === 1 ? sack(u, v, 0.5 * a) : jar(u, v, (17 + 5 * rnd(n + r * 9)) * a); } };
  const people = (n0, y0, y1, f) => { for (let n = 0; n < n0; n++) { const v = n / n0; f(200 + (rnd(n) - 0.5) * lerp(620, 940, v), lerp(y0, y1, v) + 6 * rnd(n + 99), n, lerp(4, 5.8, v), n % 3 === 1 ? ROSE : n % 7 === 3 ? '255,236,196' : LAMP); } };
  return {
    write({ now, s }) {
      const t = ramp(s, 0.4, 6.4); sky(0.8); land(180); above(200, 0.5 * t, now); W.bench(200, 262, 280, 40); W.lamp(322, 220, now, 1, 1.1); haze(196, 150, 150, 90, 0.6); g.save(); g.beginPath(); g.rect(-420, -200, 1240, 900); g.clip(); U.scroll(190, 150, 216, 128, { t: 1 }); const X = lerp(90, 300, (t * 6) % 1), Y = lerp(94, 208, t); g.restore(); if (t < 1) { g.save(); g.beginPath(); g.rect(94, Y, 200, 212 - Y); g.clip(); g.fillStyle = '#c2a472'; g.fillRect(94, Y, 200, 212 - Y); g.restore(); at(X * 0.93 + 8, Y, 0.5, () => { seg(0, 0, 0, -46, '226,190,120', 1, 3); seg(0, 0, 0, -8, '40,28,24', 1, 3); }); } for (const [x, y, c] of [[44, 214, PRIEST], [22, 236, LEVI], [62, 240, NOBLE], [360, 212, LEVI], [380, 236, PRIEST]]) one(x, y, c, 7.5, 1, now);
    },
    seal({ now, s }) {
      // 一枚印压下去，旁边的泥团一颗颗也有了印
      const t = ramp(s, 0.3, 1.8), a = cl((s - 1.6) / 5.2); sky(0.8); land(210); haze(200, 120, 170, 90, 0.6); U.scroll(200, 92, 300, 92, { t: 1 }); for (let n = 0; n < 30; n++) { const r = Math.floor(n / 11), x = 62 + (n % 11) * 27.5 + 7 * rnd(n) + r * 4, y = 166 + r * 27 + 5 * rnd(n + 30), k = ramp(a, n / 40, n / 40 + 0.12); if (n === 5) continue; fade(0.25 + 0.75 * k, () => clay(x, y, 9.5, k, ['#8a5a44', '#7a5a4a', '#94664a'][n % 3], n * 7)); } const lift = s < 1.8 ? 1 - t : ramp(s, 1.8, 2.8); clay(200, 172, 15, t, '#a06a4a', 3); fade(1 - ramp(s, 2.6, 3.6), () => at(200 + 40 * lift, 156 - 30 * lift, 0.3 * lift, () => { shape([[-7, -26], [0, -29, 7, -26], [7, 0], [0, 3, -7, 0]]); g.closePath(); fill('#7a6a5a'); ink('236,214,180', 1, 1.3); for (const v of [-20, -13, -6]) seg(-4, v, 3, v + 3, '40,30,30', 0.9, 1.2); seg(0, -28, 0, -40, '196,150,100', 1, 2); })); neh(126, 258, 12, now); people(30, 250, 270, (x, y, n, r) => { if (Math.abs(x - 126) > 22) one(x, y, n % 3 === 0 ? PRIEST : n % 3 === 1 ? LEVI : NOBLE, r, 0.4 + 0.6 * ramp(a, rnd(n) * 0.8, rnd(n) * 0.8 + 0.2), now); });
    },
    swear({ now, s }) {
      const t = ramp(s, 0.4, 5.6); day(0.4); above(200, 0.9 * t, now); land(120); W.shrine(200, 178, 0.96, now, { fire: 1 }); U.scroll(300, 150, 60, 40, { t: 1 }); people(76, 196, 264, (x, y, n, r, c) => { const k = ramp(t, rnd(n) * 0.5, rnd(n) * 0.5 + 0.5); one(x, y, c, r, lerp(0.45, 1, k), now); if (n % 2) seg(x + r + 2, y - 3, x + r + 4, y - 3 - 13 * k, c, 0.8 * k, 1.5); });
    },
    homes({ now, s }) {
      // 一家一家在自己的灯下，孩子靠在大人旁边
      const t = ramp(s, 0.4, 5.4); sky(1); moon(332, 40, 0.8, 0); land(130); [[-70, 190], [36, 186], [200, 196], [362, 186], [470, 190]].forEach(([x, y], n) => { const a = ramp(t, n * 0.08, n * 0.08 + 0.5); U.house(x, y, 84, 58, 0.2 + 0.8 * a); haze(x, y + 22, 56, 30, 0.9 * a); one(x - 16, y + 20, LAMP, 7.5, 1, now); one(x + 4, y + 22, ROSE, 7, 1, now); for (let m = 0; m < 3; m++) { const b = lerp(1, 0, a); one(x + 16 - m * 12 + (m - 1) * 40 * b, y + 36 + 14 * b, '255,236,196', 4.6, lerp(0.5, 1, a), now); } W.lamp(x + 30, y + 22, now, a, 0.8); }); for (const x of [-20, 120, 280, 420]) W.booth(x, 136, 0.45, 0.3);
    },
    sabbath({ now, s }) {
      // 货驮到门前；门关着，里面的灯安安静静，驴队掉头走了
      const t = cl(s / 7.2), k = t < 0.42 ? t / 0.42 : 1, b = ramp(t, 0.55, 1); sky(0.9); land(126); above(80, 0.4, now); run(-420, 196, 186, 90, 1, { seed: 8 }); portal(196, 188, 1.1, { built: 1, doors: 1, open: 0, lit: 0.3 }); for (const [x, y] of [[16, 228], [70, 246], [122, 226]]) { W.lamp(x, y, now, 1, 1); one(x - 16, y + 4, LAMP, 6, 1, now); one(x + 18, y + 6, ROSE, 5.6, 1, now); } for (let n = 0; n < 3; n++) { const x = lerp(470, 252, k) + n * 50 + 70 * b, y = 224 + n * 14, d = b > 0.02 ? 1 : -1; W.donkey(x, y, 0.8, d, now, { walk: t < 1 ? 1 : 0 }); sack(x, y - 24, 0.62); one(x + (d > 0 ? -28 : 28), y - 6, '236,190,140', 6.6, 1, now); } if (t >= 1) { sheaf(264, 262, 0.8); W.heap(300, 266, 0.5); }
    },
    seventh({ now, s }) {
      // 六年种，第七年歇：田里不再有人，草自己长出来；欠债的泥板碎了
      const q = cl(s / 5) * 6.99, y0 = Math.floor(q), rest = ramp(s, 4.3, 7.2), a = q % 1; day(0.55); land(122); above(200, 0.6 * rest, now); for (let n = 0; n < 13; n++) { const u = -420 + n * 100; shape([[u, 300], [lerp(200, u, 0.42), 130], [lerp(200, u + 96, 0.42), 130], [u + 96, 300]]); g.closePath(); fill(n % 2 ? '#33302c' : '#2b2b2c'); ink('196,166,120', 0.6, 1); } W.wheat(142, 90, now, { n: 260, x0: -420, x1: 820, k: 0.9, a: (y0 < 6 ? Math.sin(Math.PI * a) : 0) * 0.95 + 0.001 }); if (rest > 0) for (let n = 0; n < 150; n++) { const x = -420 + rnd(n) * 1240, y = 142 + rnd(n + 150) * 126, h = (5 + 9 * rnd(n + 300)) * rest; seg(x, y, x - 3, y - h, '150,200,130', 0.9, 1.2); seg(x, y, x + 3, y - h * 0.8, '150,200,130', 0.9, 1.2); if (n % 6 === 0) { ell(x - 3, y - h, 2, 2); fill('#f0d090'); } } for (let n = 0; n < 6; n++) { const w = 1 - rest; one(60 + n * 56, 170 + (n % 3) * 26, LAMP, 5.6, w, now); } W.ox(120, 246, 0.6 , 0); at(286, 256, 0, () => { g.scale(1.45, 1.45); for (const e of [-1, 1]) at(e * 14 * rest, 0, e * 0.3 * rest, () => { shape([[0, -40], [e * 28, -38], [e * 30, 0], [0, 2], [e * -4, -12], [e * 4, -24], [0, -40]]); g.closePath(); fill('#8a5a44'); ink('240,190,150', 1, 1.4); for (let r = 0; r < 4; r++) for (let n = 0; n < 3; n++) seg(e * (7 + n * 7), -33 + r * 8, e * (10 + n * 7), -31 + r * 8, '50,30,26', 0.9, 1.6); }); });
    },
    silver({ now, s }) {
      // 一小块一小块剪开的银，排着队放进殿前的箱子
      const t = ramp(s, 0.2, 6.4); sky(0.8); above(200, 0.5 * t, now); land(130); W.shrine(200, 184, 1.02, now, { fire: 1 }); box(166, 222, 68, 34, '#6a452c', '236,190,130', 1, 1.6); for (const x of [180, 220]) seg(x, 222, x, 256, '236,190,130', 0.7, 2); const chip = (x, y, n) => at(x, y, n, () => { shape([[-6, 1], [-2, -5], [5, -4], [6, 3], [0, 5]]); g.closePath(); fill('#a8b4d0'); ink('244,248,255', 1, 1); }); for (let n = 0; n < Math.round(16 * t); n++) chip(174 + rnd(n) * 52, 222 - rnd(n + 20) * 9, n); for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1, q = cl(t * 1.6 - Math.floor(n / 2) * 0.055), x = 200 + e * lerp(270 + n * 10, 50 + Math.floor(n / 2) * 12 + 14 * rnd(n + 40), q), y = 226 + 40 * rnd(n); one(x, y, n % 3 === 1 ? ROSE : LAMP, 5.6, 1, now); if (q < 0.98) chip(x - e * 9, y - 6, n); }
    },
    wood({ now, s }) {
      // 签在坛前抽出来，一家接一家背着柴来，火一直不灭
      const t = cl(s / 7.4); sky(0.9); land(130); haze(200, 170, 140, 90, 0.9, '255,170,90'); W.stoneAltar(200, 204, 1.25, now, { fire: lerp(0.4, 1.1, t), smoke: 0.7 }); at(92, 232, 0, () => { shape([[-22, -18], [-18, 0, 0, 2], [18, 0, 22, -18]]); g.closePath(); fill('#6a4632'); ink('236,190,130', 1, 1.4); ell(0, -18, 22, 5); fill('#2a1c18'); ink('236,190,130', 1, 1.2); for (let n = 0; n < 6; n++) { const a = ramp(s, 0.4 + n * 0.3, 1.4 + n * 0.3); shape([[-14 + n * 5, -18 - 24 * a], [-9 + n * 5, -19 - 24 * a], [-10 + n * 5, -13 - 24 * a], [-14 + n * 5, -12 - 24 * a]]); g.closePath(); fill('#c8b48c'); ink('255,236,196', 1, 0.9); } }); one(62, 222, PRIEST, 8, 1, now); one(56, 242, LEVI, 7, 1, now); const log = (x, y, k) => { for (let n = 0; n < 5; n++) { const u = (n % 3 - 1) * 4 * k, v = -Math.floor(n / 3) * 5 * k; seg(x - 13 * k, y + v + u * 0.3, x + 13 * k, y + v - u * 0.2, n % 2 ? '150,104,66' : '186,132,84', 1, 3.6 * k); } }; for (let n = 0; n < 7; n++) { const q = cl(t * 2.4 - n * 0.2), x = lerp(400, [270, 318, 292, 346, 300, 372, 330][n], q), y = [262, 236, 242, 252, 266, 232, 266][n]; one(x, y, [LAMP, '176,226,206', '244,206,168', ROSE, '196,186,250', '214,226,160', LAMP][n], 6.4, 1, now); if (q < 1) log(x - 4, y - 13, 0.9); } for (let n = 0; n < 7; n++) if (t * 2.4 - n * 0.2 >= 1) log(262 + (n % 3) * 9, 214 - Math.floor(n / 2) * 8, 0.9);
    },
    first({ now, s }) {
      const t = ramp(s, 0.2, 7); day(0.6); above(320, 0.6 * t, now); land(126); W.mount(20, 92, 220, 150, '#2c4438', '150,206,150'); W.vine(-60, 176, 0.9, now); W.olive(30, 176, 0.95, now); W.vine(104, 178, 0.9, now); W.shrine(330, 188, 1.1, now, { fire: 0.8 }); const P = curve([20, 206], [120, 262], [210, 262], [292, 220]); for (let n = 0; n < 8; n++) { const q = cl(t * 1.7 - n * 0.1), [x0, y0] = P(q), x = x0 - n * 27 * q, y = y0 + (n % 3) * 9; one(x - 14, y, n % 3 === 1 ? ROSE : LAMP, 6, 1, now); at(x + 4, y + 8, 0, () => { shape([[-12, -10], [-9, 0, 0, 1], [9, 0, 12, -10]]); g.closePath(); fill('#7a5638'); ink('236,190,130', 1, 1.2); for (let m = 0; m < 6; m++) { ell(-8 + (m % 4) * 5, -11 - Math.floor(m / 4) * 4, 3, 3); fill(['#8a4a8a', '#c86a4a', '#7a9a4a', '#e0b050'][n % 4]); ink('255,226,200', 0.8, 0.7); } }); } for (let n = 0; n < 3; n++) W.sheep(lerp(-30, 190, t) + n * 30, 256 + (n % 2) * 8, 0.5, now + n); W.ox(lerp(-90, 130, t), 262, 0.55, now);
    },
    tenth({ now, s }) {
      // 十份里的一份给利未人；利未人再从里面取一份，送进储藏室
      const t = ramp(s, 0.2, 3.6), u = ramp(s, 3.4, 7.2); sky(0.85); land(140); store(318, 206, 136, 84, 0.25 + 0.75 * u, now); for (let n = 0; n < 10; n++) { const x = 24 + (n % 5) * 24 + 6 * rnd(n), y = 184 + Math.floor(n / 5) * 20, mv = n === 7; if (mv) continue; n % 3 === 0 ? sheaf(x, y, 0.9) : n % 3 === 1 ? jar(x, y, 22) : sack(x, y, 0.62); } one(20, 222, LAMP, 7, 1, now); one(52, 228, ROSE, 6.4, 1, now); { const x = lerp(72, 150, t), y = lerp(204, 238, t); haze(x, y - 8, 30, 24, 1.1); sack(x, y, 0.9); } for (const [x, y] of [[172, 226], [160, 252], [186, 246]]) one(x, y, LEVI, 7.5, 1, now); if (u > 0) { const x = lerp(176, 262, u), y = lerp(240, 214, u); one(x - 14, y, LEVI, 7, 1, now); one(x + 14, y + 4, PRIEST, 7, 1, now); jar(x, y + 8, 20); }
    },
    house({ now, s }) {
      const t = ramp(s, 0.2, 6); sky(1); above(200, t, now); land(130); store(66, 192, 112, 66, 1, now); store(334, 192, 112, 66, 1, now); W.shrine(200, 192, 1.24, now, { fire: 0 }); motes(200, 120, 30, 90, -2.4, -0.74, now, t, { n: 20, flow: 0.1, k: 1.2 }); neh(200, 226, 11, now); people(64, 216, 266, (x, y, n, r, c) => { if (Math.hypot(x - 200, y - 226) > 24) one(lerp(200 + (x - 200) * 1.5, x, t), y, n % 9 === 0 ? PRIEST : n % 9 === 4 ? LEVI : c, r, lerp(0.5, 1, t), now); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
