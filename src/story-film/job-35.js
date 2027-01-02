// 《约伯记》第 35 章的画面：以利户叫约伯抬头看天。整章的主角是高：地上的东西够不到云，只碰得到旁边的人。
// 光色见 job-kit.js；别的人 蓝白，有势力的人 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIHU, ELIPHAZ, FRIENDS, HOLY, RED } from './job-kit.js';
import { EA, eli, emod, solo } from './job-32.js';

export const BEATS = [
  { at: '现在还是年轻人以利户在说话', set: 'high', dur: 7.5, p: {} },
  { at: '我的正直胜过上帝', set: 'taller', dur: 7, p: {} },
  { at: '我不犯罪，比犯罪多得了什么', set: 'same', dur: 7.5, p: {} },
  { at: '你仔细看那高过你的云天', set: 'look', dur: 7.5, p: {} },
  { at: '你若犯罪，能对他做成什么', set: 'reach', dur: 7, p: {}, bad: 1 },
  { at: '你若正直，能给他什么', set: 'reach', dur: 7, p: {} },
  { at: '只影响像你这样的人', set: 'beside', dur: 8, p: {} },
  { at: '欺压太多，人就哀叫', set: 'press', dur: 7, p: {} },
  { at: '他使人在夜里有歌唱', set: 'song', dur: 7.5, p: {} },
  { at: '胜过天上的飞鸟', set: 'beasts', dur: 7.5, p: {} },
  { at: '空洞的呼求', set: 'hollow', dur: 7.5, p: {} },
  { at: '可是案子就在他面前', set: 'case', dur: 7, p: {} },
  { at: '约伯就张开口', set: 'puff', dur: 7.5, p: {} },
];
const START = { ...solo(BEATS) };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const E = eli(K), { J, T, N, field, line, words, cloud, bank, rock, house, man, glow, dim, ground, bez, along } = E;
  const people = (now, F, X, a = 1) => X.forEach((x, n) => man(x, F + 4 + (n % 3) * 8, 6, LAMP, now, 0, a));

  return E.watch({
    high({ s, now }) {
      // 镜头从很高的云上落下来，才看见地上小小的几点人
      const k = ramp(s, 0.2, 5.6); sky(0.95); at(0, lerp(250, 0, k), 0, () => { K.hills(228, L, R, 0.7); ground(230); at(110, 134, 0, () => { g.scale(0.45, 0.45); J.heap(200, 186); }); }); const y = lerp(250, 0, k); [[166, 226], [175, 229], [184, 226]].forEach(([a, b], n) => man(a, b + y, 2.6, FRIENDS[n], now)); man(200, 213 + y, 3.2, GOLD, now); man(236, 225 + y, 3, ELIHU, now, ramp(s, 5, 6.4) * 0.8);
      bank(lerp(210, 28, k), 74, now, { v: 3 }); bank(lerp(300, 84, k), 52, now, { v: 5, seed: 40, dark: '#17213f' });
    },

    taller({ s, now }) {
      // 金光脚下的石堆一层一层垒高；上面的光还在它够不到的地方
      const F = 222, k = ramp(s, 0.6, 5); field(F); glow(200, -40, 520, 110, HOLY, 0.75); const n = 9, h = 13; for (let m = 0; m < n; m++) { const on = cl(k * n - m); if (on <= 0) continue; const w = 46 - m * 3.6, y = F - m * h - (1 - on) * 40, e = (EA[m][0] - 0.5) * 7; dim(on, () => { path([[200 - w + e, y], [200 - w + 3 + e, y - h + 1], [200 + w - 4 + e, y - h], [200 + w + e, y]]); g.closePath(); fill('#2b3654'); ink(PALE, 0.95, 1.2); }); } man(200, F - 9 - Math.min(n, k * n) * h, 8.5, GOLD, now); for (let m = 0; m < 4; m++) seg(200, 78 - m * 14, 200, 72 - m * 14, HOLY, 0.7 * ramp(s, 5, 6.4), 1.3);
    },

    same({ s, now }) {
      // 两条路：一条脚印干净，一条脚印是红的；走到头，都是一样的一只空碗
      const F = 112, k = ramp(s, 0.6, 5.2), T0 = ramp(s, 5, 6.4); field(F, 0.95, 0.85); for (const [y, c] of [[158, GOLD], [224, RED]]) { seg(L, y, 300, y, PALE, 0.45, 27); seg(L, y, 300, y, '28,38,68', 1, 24); const x = lerp(20, 262, k); for (let m = 0; m < 26; m++) { const q = -80 + m * 13; if (q < x - 10) { ell(q, y + (m % 2 ? 5 : -1), 3, 1.7); fill(`rgba(${c},0.65)`); } } man(x, y - 5, 8.5, GOLD, now); T.bowl(320, y + 8, 20, 0); glow(320, y - 8, 40, 30, PALE, 0.35 * T0); }
    },

    look({ s, now }) {
      // 抬头看：一层云上面还有一层，再上面还有
      const k = ramp(s, 0.4, 6), F = 244; field(F); const Y = [188, 142, 100, 62, 28], W = [66, 52, 42, 33, 26]; for (let n = 4; n >= 0; n--) { const a = ramp(k, n * 0.16, 0.3 + n * 0.16); if (a > 0.01) bank(Y[n] + (1 - a) * 16, W[n], now, { a: a * lerp(1, 0.55, n / 4), v: 5 - n, seed: n * 31, dark: ['#17213f', '#1a2647', '#1f2c50', '#243258', '#2a3961'][n] }); } glow(200, -20, 360, 70, HOLY, 0.5 * k); man(200, F - 8, 7, GOLD, now); man(252, F - 5, 5, ELIHU, now);
    },

    reach({ s, now, B }) {
      // 往上扔：红的（过犯）和金的（正直）都飞不到云那里，弯下来落回地上
      const F = 214, bad = !!B.bad, c = bad ? RED : GOLD; field(F); glow(200, -30, 560, 70, HOLY, 0.55); bank(34, 60, now, { v: 3, lit: () => 0.25 }); for (let n = 0; n < 12; n++) { const [a, b, z] = EA[n + (bad ? 0 : 50)], u = emod(s * 0.19 + b, 1), e = (a - 0.5) * 2, on = ramp(s, 0.2, 1.4), top = 60 + z * 44, x = 200 + e * 118 * u, y = F - 14 - Math.sin(u * Math.PI) * top; dim(on, () => { for (let m = 1; m < 6; m++) { const w = u - m * 0.025; if (w > 0) { ell(200 + e * 118 * w, F - 14 - Math.sin(w * Math.PI) * top, 1.3, 1.3); fill(`rgba(${c},${0.6 - m * 0.1})`); } } if (bad) { at(x, y, u * 5, () => { path([[-5, 4], [-4, -4], [3, -5], [6, 1], [2, 5]]); g.closePath(); fill('#7a3a34'); ink(RED, 1, 1.3); }); } else light(x, y, 4, GOLD, 1); }); if (bad) { path([[200 + e * 122 - 5, F + 8], [200 + e * 122 - 2, F + 1], [200 + e * 122 + 5, F + 2], [200 + e * 122 + 6, F + 8]]); g.closePath(); fill('#7a3a34'); ink(RED, 0.9 * on, 1.1); } else light(200 + e * 122, F + 5 + z * 8, 3, GOLD, 0.85 * on); } man(200, F - 8, 9, GOLD, now);
    },

    beside({ s, now }) {
      // 同一圈往外传：红的传到旁边，旁边的光暗下去；金的传到旁边，旁边的光亮起来。上面的云不动
      const F = 150, a = ramp(s, 0.6, 3), b = ramp(s, 3.8, 6.4); field(F, 0.95, 0.8); bank(30, 56, now, { v: 2 }); const go = (r, c, on) => { for (let m = 0; m < 3; m++) { const q = r * 170 - m * 20; if (q > 4) { ell(200, 204, q, q * 0.3); ink(c, on * (0.95 - m * 0.28), 2); } } }; if (b <= 0.01) go(a, RED, 1); else go(b, GOLD, 1);
      for (const [x, y] of [[60, 196], [104, 226], [116, 182], [158, 236], [246, 176], [262, 232], [300, 190], [342, 214], [-30, 210], [-120, 190], [440, 196], [530, 220]]) { const d = Math.hypot(x - 200, (y - 204) / 0.3) / 170, hit = cl((a - d * 0.8) * 5), up = cl((b - d * 0.8) * 5); man(x, y, 6 + up * 1.6, LAMP, now, 0, 1 - 0.7 * hit * (1 - up)); if (hit * (1 - up) > 0.02) ring(x, y, 9, RED, 0.8 * hit * (1 - up), 1.2); if (up > 0.02) ring(x, y, 11, GOLD, 0.7 * up, 1.1); } man(200, 204, 9.5, GOLD, now);
    },

    press({ s, now }) {
      // 有势力的人把重石一层层压下来，底下的光被压低，喊声从缝里出来
      const F = 214, k = ramp(s, 0.6, 3.4), y = lerp(118, 192, k); field(F); path([[74, y - 8], [92, y - 52], [140, y - 84], [214, y - 92], [282, y - 72], [318, y - 34], [326, y - 6], [296, y], [240, y - 3], [180, y], [118, y - 2]]); g.closePath(); fill('#2c2f48'); ink(PALE, 0.95, 1.7); for (const Q of [[[140, -84], [160, -46], [118, -2]], [[214, -92], [232, -50], [296, 0]], [[160, -46], [232, -50]], [[232, -50], [318, -34]], [[92, -52], [160, -46]]]) { path(Q.map(([x, v]) => [x, y + v])); ink(PALE, 0.35, 1); } man(206, y - 104, 9.5, RED, now); for (let n = 0; n < 5; n++) { const x = 130 + n * 36; seg(x, y - 124 + (n % 2) * 6, x, y - 104 + (n % 2) * 6, RED, Math.abs(x - 206) < 14 ? 0 : 0.6, 1.6); } for (let n = 0; n < 9; n++) { const x = 92 + n * 27, r = lerp(7, 5, k); man(x, lerp(F - 12, F - 6, k), r, LAMP, now, 0, 0.95); } const c = ramp(s, 2.6, 4.2); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const u = emod(now * 0.32 + n / 4, 1); g.beginPath(); g.ellipse(200 + e * (132 + u * 60), F - 12 - u * 26, 5 + u * 7, 9 + u * 11, 0, e > 0 ? -1 : Math.PI - 1, e > 0 ? 1 : Math.PI + 1); ink(LAMP, c * 0.95 * Math.sin(Math.PI * u), 1.6); }
    },

    song({ s, now }) {
      // 夜里，帐篷边上一架小竖琴，歌声往星空里去
      const F = 208, k = ramp(s, 0.6, 3.6); field(F, 1, 0.9); for (const [x, w] of [[-250, 44], [-120, 52], [74, 62], [470, 54], [610, 46]]) J.tent(x, F + 2, w, 0.8); man(182, F - 8, 7.5, LAMP, now); at(226, F + 2, 0, () => { path([[-13, 0], [-17, -36], [-13, -41]]); ink(GOLD, 1, 3); path([[13, 0], [19, -44], [14, -50]]); ink(GOLD, 1, 3); seg(-18, -36, 20, -45, GOLD, 1, 2.6); path([[-15, 0], [15, 0], [13, -10], [-13, -10]]); g.closePath(); fill('#5a4030'); ink(GOLD, 1, 1.3); for (let n = 0; n < 6; n++) { const x = -10 + n * 4.2; seg(x, -10, x * 1.25, -38 - n * 1.3, LAMP, 0.95, 0.9); } });
      for (let n = 0; n < 5; n++) { const P = []; for (let m = 0; m <= 50; m++) { const u = m / 50; P.push([232 + u * (90 - n * 46) + Math.sin(u * 9 - now * 1.6 + n) * (4 + u * 9), 156 - u * (118 + (n % 2) * 24)]); } line(P, k, n % 2 ? GOLD : LAMP, 0.75, 1.3); for (let m = 0; m < 3; m++) { const u = emod(now * 0.13 + m / 3 + n * 0.17, 1); if (u < k) light(...along(P, u), 2.4, GOLD, Math.sin(Math.PI * u)); } }
    },

    beasts({ s, now }) {
      // 地上的走兽、天上的飞鸟；人站在中间，上面来的光教他的更多
      const F = 212, k = ramp(s, 1.4, 4.4); field(F); for (const [t, x, z] of [['ox', 78, 0.7], ['sheep', 140, 0.75], ['deer', 300, 0.68], ['ox', -130, 0.8], ['sheep', -230, 0.8], ['sheep', 440, 0.8], ['deer', 540, 0.75], ['ox', 680, 0.8]]) t === 'deer' ? N.deer(x, F + 8, z, 0, 0.5 + 0.5 * Math.sin(now * 0.6)) : t === 'ox' ? N.ox(x, F + 8, z, 0) : N.sheep(x, F + 10, z, 0, 0.5 + 0.5 * Math.sin(now * 0.7 + x)); for (let n = 0; n < 9; n++) { const [a, b] = EA[n + 12]; const x = L + emod(a * 1240 + now * 9, 1240); if (Math.abs(x - 200) > 46) N.bird(x, 50 + b * 70, 0.9, now * 6 + n); } J.above(0.85 * k, 212, F); man(212, F - 6, lerp(6, 11, k), LAMP, now); ring(212, F - 6, 19, GOLD, 0.85 * k, 1.4); for (let n = 0; n < 12; n++) { const [a, b] = EA[n + 77], u = emod(b + now * 0.18, 1); ell(212 + (a - 0.5) * 36, lerp(-30, F - 24, u), 1.2, 3); fill(`rgba(${HOLY},${k * 0.8 * Math.sin(Math.PI * u)})`); }
    },

    hollow({ s, now }) {
      // 送上去的是一个个空壳，里面没有光；飞到半空就碎了，上面没有动静
      const F = 212; field(F); bank(36, 62, now, { v: 2 }); people(now, F, [-220, -90, 54, 108, 160, 214, 262, 322, 460, 590], 0.75); for (let n = 0; n < 15; n++) { const [a, b, c] = EA[n + 140], u = emod(b + s * 0.12, 1), x = 34 + a * 332, y = lerp(F - 14, 92 + c * 22, cl(u / 0.72)), br = cl((u - 0.72) / 0.28), r = 8 + c * 4, on = ramp(s, 0.2, 1.4) * Math.min(1, u * 6); if (br <= 0) { ell(x, y, r, r * 1.15); ink(ASH, 0.95 * on, 1.6); g.beginPath(); g.arc(x - r * 0.2, y - r * 0.2, r * 0.6, 3.4, 4.6); ink(ASH, 0.5 * on, 1); } else for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU + n; g.beginPath(); g.arc(x + Math.cos(t) * r * br * 1.4, y + Math.sin(t) * r * br + br * br * 30, r * 0.5, t, t + 0.9); ink(ASH, 0.9 * (1 - br), 1.3); } }
    },

    case({ s, now }) {
      // 案子（一块泥板）已经放在高处的光里；约伯在底下看不见，坐着等
      const F = 218, k = ramp(s, 0.8, 4); field(F); J.above(0.4 + 0.5 * k, 236, 150); path([[166, F + 1], [178, 112], [302, 104], [330, 150], [352, F + 1]]); g.closePath(); fill('#222c4c'); ink(PALE, 0.95, 1.4); path([[178, 112], [206, 150], [196, F]]); ink(PALE, 0.35, 0.9); path([[206, 150], [330, 150]]); ink(PALE, 0.35, 0.9); path([[302, 104], [286, 150], [300, F]]); ink(PALE, 0.35, 0.9); const y = 107; glow(238, y - 14, 70 * k, 44 * k, HOLY, 0.7); path([[214, y], [218, y - 34], [262, y - 36], [264, y - 2]]); g.closePath(); fill('#8a6a56'); ink('255,226,190', 1, 1.6); for (let m = 0; m < 5; m++) for (let n = 0; n < 7; n++) { const x = 222 + n * 5.4, v = y - 29 + m * 6; if ((n * 7 + m * 3) % 5 !== 0) path([[x, v], [x + 2.6, v + 1.4], [x, v + 2.8]]), ink('58,38,34', 1, 1); } man(92, F - 6, 9, GOLD, now); for (let n = 0; n < 3; n++) ell(92, F + 5, 18 + n * 9, 4 + n * 2), ink(GOLD, 0.5 - n * 0.14, 1);
    },

    puff({ s, now }) {
      // 说出来的是一口气：一团一团白气出了口就散，越出越多，什么也没留下
      const F = 208, k = ramp(s, 0.4, 2); sky(0.95); K.hills(F - 3, L, R, 0.85); ground(F); J.heap(110, 168, 78, 42); [[-8, 206], [14, 212], [-34, 210]].forEach(([x, y], n) => man(x, y, 5, FRIENDS[n], now, 0, 0.8)); man(110, 158, 9, GOLD, now); man(350, 204, 6, ELIHU, now); for (let n = 0; n < 24; n++) { const [a, b, c] = EA[n + 260], u = emod(b + s * 0.17, 1), P = u ** 0.8, x = 122 + P * 190, y = 154 - P * (34 + a * 74) + Math.sin(u * 5 + n) * 6, r = 4 + P * (15 + c * 12), al = k * (u < 0.1 ? u * 10 : 1 - (u - 0.1) / 0.9); if (n / 24 > 0.35 + s * 0.16) continue; glow(x, y, r * 1.5, r * 1.2, LAMP, 0.5 * al); g.beginPath(); g.arc(x, y, r, a * 6, a * 6 + 2.6); ink(LAMP, 0.75 * al, 1.2); }
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
