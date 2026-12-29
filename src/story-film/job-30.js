// 《约伯记》第 30 章的画面：约伯说现在。和第 29 章是同一个城门口、同一盏灯，这一章灯灭了；29 章的弓、外袍、灯、座位在这里再出现一次，都变了样。
// 谁是哪种光见 job-kit.js：约伯 = 金，这一章常常暗下去；嘲笑他的人 = 红；别的人 = 蓝白；上帝 = 上面来的光。布景的零件在 job-29.js 的 jobYard。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIPHAZ, HOLY, RED } from './job-kit.js';
import { CLAY, CLAYL, RN, STONE, jobYard, mod } from './job-29.js';

export const BEATS = [
  { at: '上一章他讲从前人人敬重他', set: 'out', dur: 6.5, p: {} },
  { at: '比我年轻的人都嘲笑我', set: 'mock', dur: 6.5, p: {} },
  { at: '看守我羊群的狗', set: 'flock', dur: 7, p: {} },
  { at: '拿罗腾树的根当饭', set: 'broom', dur: 7.5, p: {} },
  { at: '像喊捉贼一样', set: 'driven', dur: 7.5, p: {} },
  { at: '在荆棘底下挤成一团', set: 'ravine', dur: 7, p: {} },
  { at: '我倒成了他们唱的歌', set: 'song', dur: 7, p: {} },
  { at: '往我脸上吐唾沫', set: 'spit', dur: 7, p: {} },
  { at: '上帝松开了我的弓弦', set: 'loose', dur: 7.5, p: {} },
  { at: '筑起他们毁灭的路', set: 'siege', dur: 7, p: { ramp: 1 } },
  { at: '城墙上的大缺口', set: 'siege', dur: 7, p: { ramp: 1, gap: 1 } },
  { at: '像云一样过去了', set: 'blown', dur: 7.5, p: {} },
  { at: '在我里面倾倒一空', set: 'pour', dur: 7, p: {} },
  { at: '我身上的骨头像被刺穿', set: 'pierce', dur: 7.5, p: {} },
  { at: '上帝把我扔进泥里', set: 'mire', dur: 7, p: {} },
  { at: '你不回答我', set: 'cry', dur: 8, p: {} },
  { at: '把我提到风上', set: 'ride', dur: 8, p: {} },
  { at: '给一切活人定下的聚集的地方', set: 'down', dur: 8, p: {} },
  { at: '人倒在废墟里', set: 'ruin', dur: 7, p: {} },
  { at: '我等待光明', set: 'dark', dur: 8, p: {} },
  { at: '像水烧开一样翻腾', set: 'boil', dur: 7, p: {} },
  { at: '在众人的集会中站起来呼救', set: 'meet', dur: 7, p: {} },
  { at: '成了鸵鸟的同伴', set: 'jackal', dur: 7, p: {} },
  { at: '琴声变成了哀哭', set: 'lyre', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.siege = { ramp: 0, gap: 0 };

const DRY = '#3b302f';

const sets = (K) => {
  const { g, at, ell, fill, hills, horse, ink, jar, light, path, ring, seg, sky, dawn, clouds, moon } = K;
  const { cam, glow, dim, ground, bez, part, along, soul, above, below, poly, box, night, mud, gate, thorn, sheep, robe, bow, rock, SEAT, F } = jobYard(K);
  /** 干地：暖灰的土，几道裂口 */
  const dry = (F0, clear = 0.7) => { sky(clear); hills(F0, L, R, 0.6); g.fillStyle = DRY; g.fillRect(L, F0, R - L, 500); seg(L, F0, R, F0, CLAYL, 0.65, 1.1); for (let n = 0; n < 46; n++) { const [a, b, c, d] = RN[n + 140], x = L + a * 1240, y = F0 + 10 + b * 90; path([[x, y], [x + 12 + c * 12, y + 5 * (d - 0.4)], [x + 28 + c * 14, y + 2], [x + 36 + c * 18, y + 8 * (d - 0.4)]]); ink('16,12,16', 0.75, 1.4); } };
  const reds = (list, now, r = 3.6, o = {}) => list.forEach(([x, y], n) => soul(x, y - Math.abs(Math.sin(now * 2.6 + n * 1.7)) * (o.jump ?? 0), r * (0.9 + 0.2 * RN[n][0]), RED, now, { a: o.a ?? 1, talk: o.talk && n % 3 === 0 ? o.talk : 0 }));
  return {
    // 第 29 章的城门口。灯灭了，他不在座位上
    out({ s, now }) {
      const k = 1 - ramp(s, 1.2, 3.2); gate(now, k, { lampOn: k, town: 0.25 + 0.75 * k, clear: 0.55 + 0.4 * k });
      if (k < 0.5) for (let n = 0; n < 3; n++) { const P = Array.from({ length: 16 }, (_, m) => [134 + Math.sin(m * 0.5 + now * 1.1 + n) * m * 0.35, 106 - m * 3.2]); path(P); ink(PALE, (0.5 - k) * 0.7, 0.9); }
      const q = ramp(s, 2.6, 5.4), P = bez(118, 156, 90, 200, 62, 222); const [x, y] = along(P, q); soul(x, y, 5.4 - 0.8 * q, GOLD, now, { a: 1 - 0.25 * q });
    },
    mock({ s, now }) { cam(90, 240, 1.45, () => { gate(now, 0, { town: 0.25, clear: 0.55 }); soul(82, 222, 4.4, GOLD, now, { a: 0.8 }); const k = ramp(s, 0.4, 2.6), T = [[116, 206], [136, 222], [122, 236], [48, 208], [30, 226], [160, 210], [176, 230], [8, 212], [196, 214]]; reds(T.map(([x, y], n) => [lerp(x + (x > 82 ? 120 : -120), x, k), y]), now, 3.1, { jump: 6, talk: 0.9 * k }); }); },
    // 羊圈、狗在里面；那些父亲在圈外远处
    flock({ s, now }) {
      const F0 = 160; cam(190, 236, 1.2, () => { night(F0); for (const [x, y, k, f] of [[72, 184, 1.35, 1], [122, 180, 1.3, -1], [96, 212, 1.6, 1], [152, 208, 1.55, -1], [26, 204, 1.5, 1], [-20, 186, 1.3, -1], [-60, 208, 1.5, 1], [-110, 190, 1.3, 1]]) sheep(x, y, k, f);
      const w = Math.sin(now * 5) * 3; at(214, 214, 0, () => { g.scale(1.15, 1.15); poly([[-24, -20], [4, -21], [10, -30], [13, -36], [17, -31], [29, -26], [28, -22], [18, -20], [13, -12], [13, 0], [9, 0], [8, -10], [-14, -10], [-13, 0], [-17, 0], [-21, -9]], '#4a4034', CLAYL, 0.95, 1.3); g.beginPath(); g.moveTo(-23, -19); g.quadraticCurveTo(-32, -22, -34, -31 + w); ink(CLAYL, 0.95, 2); });
      for (let n = 0; n < 40; n++) { const x = L + n * 17.4, y = 226; if (x > 258) break; const [a, b] = RN[n + 20]; poly([[x, y + 8], [x + 1, y - 5 - a * 4], [x + 9, y - 8 - b * 3], [x + 17, y - 5], [x + 18, y + 8]], STONE, PALE, 0.7, 0.9); } for (let n = 0; n < 7; n++) poly([[248 - n * 1, 226 - n * 9], [250, 218 - n * 9], [262, 217 - n * 9], [264, 226 - n * 9]], STONE, PALE, 0.7, 0.9);
      const k = ramp(s, 1.4, 5); [[282, 196], [298, 212], [312, 192], [292, 226], [318, 210]].forEach(([x, y], n) => soul(x + 10 * k, y - 6 * k, 3, RED, now, { a: 0.95 - 0.35 * k })); soul(182, 164, 5, GOLD, now); });
    },
    // 一丛罗腾树，长长的根被从干地里拔出来
    broom({ s, now }) {
      const F0 = 138, k = ramp(s, 1.2, 5), up = 26 * k; dry(F0, 0.5); glow(200, 150, 150, 60, '90,70,60', 0.4);
      at(150, F0 - up, 0.1 * k, () => { for (let n = 0; n < 30; n++) { const [a, b, c] = RN[n + 350], e = a * 2 - 1, H = 26 + b * 36, P = bez(e * 7, 4, e * 40, -H * 0.45, e * 66 + Math.sin(now + n) * 1.2, -H, 12); path(P); ink('150,176,140', 0.55 + c * 0.4, 1.1); for (const m of [5, 7, 9, 11]) { const [x, y] = P[m], q = (m + n) % 2 ? 1 : -1; seg(x, y, x + q * 7, y - 5, '150,176,140', 0.7, 0.8); } } for (const [cx, cy, x, y, w] of [[8, 34, 40, 66, 5], [-14, 30, -30, 74, 4.4], [2, 40, 6, 92, 6]]) { const P = bez(0, 0, cx, cy, x, y, 16); path(P); ink('58,38,30', 1, w + 2); path(P); ink(CLAYL, 0.95, 1.4); for (let m = 4; m < 16; m += 3) { const [u, v] = P[m]; seg(u, v, u + (m % 2 ? 9 : -9), v + 6, CLAYL, 0.7, 0.8); } } });
      if (k > 0) for (let n = 0; n < 16; n++) { const [a, b, c] = RN[n + 80]; ell(150 + (a - 0.5) * 100, F0 + 4 + b * 14 - c * 6 * k, 3 * k, 2 * k); fill('#5a4640'); }
      reds([[236, 132], [262, 134], [84, 131], [288, 131], [58, 134]].map(([x, y]) => [lerp(x, x + (x > 150 ? -26 : 14), k), y]), now, 3.4, { a: 0.7 });
      for (const [x, y] of [[300, 146], [324, 152], [348, 144], [40, 150]]) { for (let n = -2; n <= 2; n++) seg(x, y, x + n * 5, y - 12 + Math.abs(n) * 2, '150,176,140', 0.8, 1.3); }
    },
    driven({ s, now }) { cam(200, 236, 1.1, () => {
      const F0 = 178; night(F0, 0.8); for (const [x, h, w] of [[-190, 60, 70], [-108, 48, 60], [-36, 66, 62], [38, 52, 54]]) mud(x, F0 + 2, w, h, { lit: 0.9 }); const k = ramp(s, 0.6, 6.4);
      [[108, 192], [92, 208], [116, 220], [70, 196], [60, 222], [40, 206]].forEach(([x, y], n) => soul(x + 12 * k, y, 3.8, LAMP, now, { talk: n % 2 ? 0 : 0.9 }));
      [[150, 204], [164, 190], [172, 218], [190, 200], [204, 214]].forEach(([x, y], n) => { const X = x + k * (84 + n * 12); for (let m = 1; m < 5; m++) ell(X - m * 9, y + 5, 1.8, 1), fill(`rgba(${RED},${0.5 - m * 0.1})`); soul(X, y - Math.abs(Math.sin(now * 6 + n)) * 4, 3.2, RED, now, { a: 1 - 0.35 * k }); });
      for (const [x, d] of [[330, 20], [368, 28], [430, 24], [520, 30]]) thorn(x, F0 + 4, d, 1, x); });
    },
    // 河谷：两边石壁上有洞，洞里蹲着暗红的光；底下荆棘
    ravine({ s, now }) {
      sky(0.6); g.fillStyle = '#080c18'; g.fillRect(L, 60, R - L, 500); const LW = [[L, 40], [40, 46], [92, 62], [104, 96], [92, 128], [118, 164], [128, 206], [150, 240], [150, 420], [L, 420]], RW = [[R, 30], [350, 40], [306, 58], [292, 92], [306, 126], [284, 168], [276, 206], [250, 240], [250, 420], [R, 420]];
      for (const W of [LW, RW]) { poly(W, '#232a45', PALE, 0.85, 1.5); g.save(); path(W); g.closePath(); g.clip(); for (let n = 0; n < 9; n++) { const y = 66 + n * 22; path([[L, y + 6], [60, y], [110, y + 7], [160, y + 2], [240, y + 4], [300, y], [360, y + 8], [R, y]]); ink(PALE, 0.2, 0.9); } g.restore(); }
      box(120, 232, 160, 200, '#1a2138'); path([[128, 232], [160, 235], [210, 231], [272, 233]]); ink(PALE, 0.6, 1.1);
      const k = ramp(s, 0.6, 3.6); [[52, 112, 17, 12], [78, 178, 19, 13], [340, 104, 18, 12], [318, 176, 16, 11], [16, 190, 13, 9], [386, 160, 14, 10], [-70, 130, 18, 12], [480, 120, 18, 12]].forEach(([x, y, w, h], n) => { poly([[x - w, y + h], [x - w * 0.9, y - h * 0.3], [x - w * 0.2, y - h], [x + w * 0.7, y - h * 0.7], [x + w, y + h]], '#04060d', CLAYL, 0.75, 1.1); soul(lerp(x + (x < 200 ? 60 : -60), x + 2, k), y + h * 0.35, 2.8, RED, now, { a: 0.75 * k }); });
      [[182, 228], [199, 222], [217, 229], [191, 237], [209, 238]].forEach(([x, y], n) => soul(lerp(200 + (x - 200) * 5, x, k), y, 3, RED, now, { a: 0.85, talk: n === 0 ? 0.8 * k : 0 })); for (const [x, h, m] of [[158, 58, 1], [242, 60, 2], [200, 76, 3]]) thorn(x, 236, h, 1, m, 0.75);
    },
    // 夜里一堆火，他们围着唱；歌的线绕来绕去，中间颠着的是他
    song({ s, now }) {
      const F0 = 190; night(F0, 0.75); glow(200, 206, 150, 90, ELIPHAZ, 0.45); for (const e of [-1, 1]) seg(200 - e * 18, 220, 200 + e * 16, 212, CLAYL, 0.95, 3); for (let n = -2; n <= 2; n++) { const h = 26 - Math.abs(n) * 6 + Math.sin(now * 6 + n * 2) * 4, x = 200 + n * 5; g.beginPath(); g.moveTo(x - 4, 214); g.quadraticCurveTo(x - 5, 214 - h * 0.5, x + Math.sin(now * 4 + n) * 3, 214 - h); g.quadraticCurveTo(x + 5, 214 - h * 0.5, x + 4, 214); fill(n % 2 ? '#e08a4a' : '#ffd08a'); }
      const T = [[82, 206], [108, 226], [146, 236], [252, 236], [292, 226], [318, 206]]; reds(T, now, 3.9, { jump: 5 });
      // 手鼓与双管
      ell(96, 194, 13, 13); fill('#4c3a34'); ink(CLAYL, 1, 1.6); ring(96, 194, 9.5, CLAYL, 0.4, 0.8); seg(306, 190, 334, 172, CLAYL, 1, 2.4); seg(306, 190, 336, 180, CLAYL, 1, 2.4);
      const k = ramp(s, 0.6, 2.6); for (let m = 0; m < 3; m++) { const P = Array.from({ length: 50 }, (_, n) => { const u = n / 49; return [lerp(84, 322, u), 176 - Math.sin(u * Math.PI) * (52 + m * 22) + Math.sin(u * 15 - now * 3 + m) * 5]; }); path(part(P, k)); ink(RED, 0.8 - m * 0.18, 1.5); if (!m) { const [x, y] = along(P, 0.5 + 0.4 * Math.sin(now * 0.8)); soul(lerp(200, x, k), y - 5, 4.4, GOLD, now, { a: 0.85 }); } }
    },
    spit({ s, now }) { cam(200, 226, 1.35, () => {
      dry(176, 0.45); const k = ramp(s, 0.6, 5.6); soul(200, 214, 5.2, GOLD, now, { a: 0.95 - 0.35 * k });
      const T = [[50, 194], [70, 222], [34, 236], [346, 192], [330, 222], [366, 238], [104, 184], [296, 184]]; reds(T, now, 3.7); T.forEach(([x, y], n) => { for (let m = 0; m < 3; m++) { const u = mod(now * 0.42 + n * 0.29 + m * 0.33, 1), P = bez(x, y - 3, (x + 200) / 2, y - 54, 200 + (x - 200) * 0.06, 212); if (u < 0.96) { const [a, b] = along(P, u), [c, d] = along(P, Math.max(0, u - 0.05)); seg(c, d, a, b, LAMP, 0.85, 2.2); } } });
      for (let n = 0; n < 18; n++) { const [a, b] = RN[n + 33]; if (n / 18 < k) { ell(200 + (a - 0.5) * 66, 220 + b * 13, 3, 1.4); fill(`rgba(${LAMP},0.6)`); } } });
    },
    // 弓弦松脱垂下来；一匹牲口甩掉辔头跑开
    loose({ s, now }) {
      night(222, 0.7); const k = ramp(s, 0.8, 2.6), r = ramp(s, 2.6, 6.2); bow(96, 126, 80, 1 - k, 0, k > 0.5 ? CLAYL : GOLD); soul(46, 186, 5, GOLD, now, { a: 1 - 0.35 * k });
      horse(lerp(236, 322, r), 222, 1.15, r > 0 && r < 1 ? now * 9 : 0.6, 1, ['#3a2a3c', RED, '58,42,60']);
      const x = lerp(284, 196, r), y = lerp(158, 218, r * r) - Math.sin(Math.PI * r) * 54; if (s > 0) at(x, y, -0.5 * r, () => { g.scale(1.5, 1.5); path([[-9, -8], [4, 6], [12, -4]]); ink(CLAYL, 1, 2.6); path([[-6, -12], [6, 2]]); ink(CLAYL, 1, 2.2); ring(4, 6, 3, GOLD, 1, 1.6); g.beginPath(); g.moveTo(4, 8); g.bezierCurveTo(-6, 20, -26, 12, -40, 22); ink(CLAYL, 1, 2); });
    },
    // 城墙在左边，右边的人堆起土坡，再撞开缺口
    siege({ s, now, p }) {
      const F0 = 216, q = p.gap; sky(0.5); hills(F0, L, R, 0.7); ground(F0); const T = 96, X = 158;
      for (const [x, h, w] of [[-60, 44, 50], [10, 34, 44], [-150, 50, 60]]) mud(x, T + 4, w, h, { lit: 0.15, door: -1 });
      const edge = [[X, F0], [X - 4, 176], [X - 2, 140], [X, T]], hole = [[X, F0], [X - 26, F0 - 6], [X - 44, 186], [X - 62, 172], [X - 70, 140], [X - 82, 118], [X - 88, T]]; const E = edge.length; const cut = q > 0.05 ? hole.map(([x, y]) => [lerp(X, x, cl(q * 1.6)), y]) : edge;
      path([[L, F0], ...cut, [L, T]]); g.closePath(); fill('#2a3152'); ink(PALE, 0.95, 1.5); g.save(); path([[L, F0], ...cut, [L, T]]); g.closePath(); g.clip(); for (let y = T + 10, m = 0; y < F0; y += 11, m++) { seg(L, y, X, y, PALE, 0.25, 0.7); for (let n = 0; n < 32; n++) seg(X - n * 19 - (m % 2) * 9, y - 11, X - n * 19 - (m % 2) * 9, y, PALE, 0.22, 0.7); } g.restore(); box(L, T - 5, cl(X - L - 88 * cl(q * 1.6), 0, 999), 6, '#363c5c', PALE, 0.9, 1);
      // 土坡：一层一层
      for (let n = 0; n < 6; n++) { const k = cl(p.ramp * 6 - n); if (k <= 0) continue; const y = F0 - n * 17, x1 = 470 - n * 50; poly([[X + 1, y + 1], [X + 1, y - 17 * k], [x1 - 50 * k, y - 17 * k], [x1, y + 1]], n % 2 ? '#54423c' : '#4a3a36', CLAYL, 0.75, 1); for (let m = 0; m < 12; m++) { const [a, b] = RN[n * 12 + m]; ell(X + 8 + a * (x1 - X - 60), y - 3 - b * 11 * k, 2, 1.3); fill(`rgba(${CLAYL},0.4)`); } }
      for (let n = 0; n < 24; n++) { const [a, b, c] = RN[n + 260], t = ramp(q, 0.05 + a * 0.3, 0.6 + a * 0.4); if (q <= 0.05) break; at(lerp(X - 12 - b * 60, X - 60 - b * 130, t), lerp(T + 10 + c * 100, F0 + 2 + a * 16, t * t), a * 5 * t, () => box(-8, -5, 15, 10, '#363f66', PALE, 0.9, 1)); }
      const w = 1 - q; for (let n = 0; n < 12; n++) { const u = n / 12 + 0.02, sx = lerp(400, 172, u) + RN[n][0] * 10, sy = Math.min(F0 - 4, F0 - 6 - cl((470 - sx) / 300) * 100 * p.ramp); const tx = 170 - n * 19 + RN[n][1] * 18, ty = F0 + 4 + RN[n][2] * 26, k = ramp(q, 0.2 + (1 - u) * 0.3, 0.6 + (1 - u) * 0.4); soul(lerp(sx, tx, k), lerp(sy, ty, k) - 4, 3.7, RED, now); }
      soul(lerp(112, 50, q), 82, 5, GOLD, now, { a: 1 - 0.3 * q });
    },
    // 第 29 章那件外袍被风吹走，一朵云飘过去散掉
    blown({ s, now }) {
      night(222, 0.75); const k = ramp(s, 1, 6), t = k * k; for (const x of [90, 226]) { seg(x, 226, x, 66, CLAYL, 0.95, 3); seg(x - 9, 226, x + 9, 226, CLAYL, 0.9, 2.4); } seg(82, 74, 234, 74, CLAYL, 1, 3.2);
      for (let n = 0; n < 16; n++) { const u = mod(now * 0.4 + n * 0.31, 1), y = 50 + n * 11, x = -200 + u * 760, P = Array.from({ length: 14 }, (_, m) => [x + m * 9, y + Math.sin(m * 0.5 + n) * 4 - m * 0.6]); path(P); ink(PALE, (0.2 + 0.5 * k) * Math.sin(Math.PI * u), 1.2); }
      at(150 + t * 170, 76 - t * 14, -0.35 * t, () => robe(0, 0, 1.12 - 0.3 * t, 1 - 0.8 * k, now, k)); soul(50, 206, 5, GOLD, now, { a: 1 - 0.4 * k });
      dim(1 - 0.72 * k, () => { const x = lerp(120, 330, k); for (const [a, b, r] of [[-30, 6, 18], [30, 7, 16], [0, 0, 26]]) { ell(x + a * (1 + k * 0.6), 34 + b, r, r * 0.52); fill('#3a4a78'); ink(LAMP, 0.85, 1.2); } });
    },
    // 一只罐子慢慢翻倒，里面的倒空了，干地吸进去
    pour({ s, now }) {
      dry(186, 0.5); const k = ramp(s, 0.6, 3), e = ramp(s, 2, 5.6), T = 1.95 * k; const mouth = [168 + Math.sin(T) * 92, 172 - Math.cos(T) * 92 + 14 * k];
      const w = ramp(s, 1.8, 4); ell(312, 206, 66 * w, 12 * w); fill(`rgba(120,92,48,${0.95 - 0.55 * ramp(s, 5, 7)})`); ell(312, 206, 66 * w, 12 * w); ink(GOLD, 0.7 * w, 1.2);
      if (e > 0 && e < 0.985) { const a = Math.sin(Math.PI * cl(e * 1.02)); for (let n = -3; n <= 3; n++) { const P = bez(mouth[0], mouth[1] + n * 2, mouth[0] + 34, mouth[1] + 2 + n * 2, 304 + n * 4, 204, 16); path(P); ink(GOLD, 0.95 * a, 2.6); } }
      at(168, 172 + 10 * k, T, () => { jar(0, 0, 100, 1); g.beginPath(); g.ellipse(0, -100, 16, 4, 0, 0, TAU); fill('#060a16'); ink(GOLD, 0.95, 1.2); if (e < 0.9) { glow(0, -44, 34 * (1 - e), 44 * (1 - e), GOLD, 0.8 * (1 - e)); } });
      for (let n = 0; n < 4; n++) { const v = ramp(s, 5.6, 6.8); const [a] = RN[n]; ell(mouth[0] + 1, mouth[1] + 6 + v * 0, 1.8, 2.4); if (n === 0) fill(`rgba(${GOLD},${0.9 * v})`); }
    },
    // 夜：全城的窗都黑了，月亮从东走到西，他身上的疼不停
    pierce({ s, now }) {
      const k = ramp(s, 0.2, 7); sky(0.9); moon(lerp(330, 84, k), 74 - Math.sin(Math.PI * k) * 30, 0.8); ground(170); for (let n = 0; n < 12; n++) { const [a, b, c] = RN[n + 30], x = -180 + n * 48; mud(x + a * 8, 172, 34 + c * 10, 24 + b * 24, { lit: 0 }); }
      poly([[226, 214], [318, 214], [330, 232], [230, 232]], '#2a3350', PALE, 0.8, 1.1); for (let q = 234; q < 322; q += 9) seg(q, 215, q + 3, 231, PALE, 0.3, 0.7); soul(196, 216, 5.2, GOLD, now, { a: 0.75 + 0.25 * Math.sin(now * 5) });
      [[-2.75, 124], [-2.0, 112], [-1.15, 120], [-0.42, 118]].forEach(([d, H], n) => { const q = ramp(s, 0.6 + n * 0.7, 1.1 + n * 0.7), o = lerp(90, 11, q) + Math.sin(now * 5 + n * 2) * 1.6, X = (u) => [196 + Math.cos(d) * u, 216 + Math.sin(d) * u]; if (q <= 0) return; seg(...X(o + 14), ...X(o + H), '180,130,110', 0.95 * q, 1.8); at(...X(o), d, () => poly([[0, 0], [17, -4], [14, 0], [17, 4]], '#a8432f', RED, q, 1)); }); glow(196, 216, 52, 34, RED, 0.35 + 0.2 * Math.sin(now * 5));
    },
    mire({ s, now }) {
      const F0 = 178, f = ramp(s, 0.2, 1.6), k = ramp(s, 1.6, 5.4); sky(0.5); hills(F0, L, R, 0.7); g.fillStyle = '#2e2624'; g.fillRect(L, F0, R - L, 400); seg(L, F0, R, F0, CLAYL, 0.6, 1.2); for (let n = 0; n < 9; n++) { const [a, b, c] = RN[n + 11]; ell(-160 + n * 90 + a * 30, F0 + 16 + b * 50, 34 + c * 26, 6 + c * 4); fill('#453833'); ink(CLAYL, 0.4, 0.9); }
      above(0.7 * (1 - 0.6 * k), 200, 210); const y = lerp(-20, 208, f * f);
      if (s > 1.4) { for (let n = 1; n < 5; n++) { const q = mod(now * 0.16 + n / 4, 1); ell(200, 214, 24 + q * 96, 6 + q * 18); ink(CLAYL, 0.7 * (1 - q), 1.4); } const m = cl((s - 1.4) / 1.5); for (let n = 0; n < 18; n++) { const e = (n - 8.5) / 8.5, H = 60 + RN[n][0] * 40; ell(200 + e * 92 * m, 212 - Math.sin(Math.PI * m) * H, 4.2 * (1 - m * 0.4), 3.4); if (m < 1) fill('#6a5248'); } }
      ell(200, 216, 44, 11); fill('#1c1615'); ink(CLAYL, 0.8, 1.4); soul(200, y, 5.2, GOLD, now, { a: 1 - 0.5 * k }); if (k > 0) { g.beginPath(); g.moveTo(152, 216); g.quadraticCurveTo(200, lerp(232, 207, k), 248, 216); g.quadraticCurveTo(200, 246, 152, 216); fill('#54433b'); for (let n = 0; n < 50; n++) { const [a, b, c] = RN[n + 90], u = mod(now * 0.06 + c, 1); ell(200 + (a - 0.5) * 170, lerp(120, 222, u), 1.5, 1.1); fill(`rgba(${ASH},${0.75 * k * Math.sin(Math.PI * u)})`); } }
    },
    // 他的呼求往上去，没到就没了；光压下来，地裂开
    cry({ s, now }) {
      const F0 = 196, h = ramp(s, 4, 6.4); sky(0.35); hills(F0, L, R, 0.6); ground(F0); above(0.32 + 0.6 * h, 200, 216);
      for (let n = 0; n < 22; n++) { const u = mod(now * 0.2 + RN[n][0], 1), x = 200 + (RN[n][1] - 0.5) * (20 + u * 70), y = 196 - u * 108; path([[x, y], [x * 0.98 + 4, y + 11]]); ink(GOLD, 0.95 * (1 - u) * (1 - h * 0.75), 1.7); }
      soul(200, 200 + 10 * h, 5.6, GOLD, now, { talk: 1 - h, a: 1 - 0.3 * h });
      if (h > 0) { for (let n = 0; n < 9; n++) { const x = 160 + n * 10, u = mod(now * 0.9 + RN[n][2], 1); seg(x, lerp(30, 170, u), x, lerp(30, 170, u) + 26, HOLY, 0.7 * h * Math.sin(Math.PI * u), 1.6); } for (const [a, b] of [[-1, 0], [1, 1], [-1, 2], [1, 3]]) { const P = [[200 + a * 10, 214], [200 + a * (34 + b * 6), 218 + b * 3], [200 + a * (58 + b * 8), 215 + b * 7], [200 + a * (104 + b * 10), 224 + b * 9]]; path(part(P, h)); ink('4,6,12', 1, 3.4); path(part(P, h)); ink(HOLY, 0.7, 1); } }
    },
    ride({ s, now }) {
      sky(0.6); hills(226, L, R, 0.8); ground(228); const k = ramp(s, 0.4, 5.6), m = ramp(s, 4.4, 7.4), P = [...bez(60, 222, 130, 214, 150, 150, 20), ...bez(150, 150, 172, 70, 250, 92, 20), ...bez(250, 92, 318, 106, 330, 62, 20)];
      for (let n = 0; n < 11; n++) { const o = (n - 5) * 9, D = P.map(([x, y], j) => [x + o * 0.7, y + o * 0.8 + Math.sin(j * 0.3 + now * 2 + n) * 3]); const u = mod(now * 0.35 + n * 0.27, 1), a = Math.max(0, Math.floor((u - 0.4) * 60)), b = Math.max(a + 2, Math.floor(u * 62)); path(D.slice(a, b)); ink(n % 3 ? PALE : LAMP, 0.8 * Math.sin(Math.PI * Math.min(1, u + 0.05)), 1.4); path(D); ink(PALE, 0.18, 0.8); }
      const [x, y] = along(P, k); soul(x, y, 5.4 * (1 - 0.7 * m), GOLD, now, { a: 1 - 0.7 * m });
      for (let n = 0; n < 40; n++) { const [a, b, c] = RN[n + 170], q = cl(m * 1.6 - a * 0.6); if (q <= 0) continue; const f = mod(now * 0.16 + b, 1); ell(x + (c - 0.5) * 120 * q - 10, y + 8 + f * 120, 1.5 * (1 - f * 0.4), 2.6 * (1 - f * 0.4)); fill(`rgba(${GOLD},${0.85 * q * (1 - f)})`); }
    },
    // 每个活人脚下都有一条路通到地底下
    down({ s, now }) {
      const F0 = 118; sky(0.8); hills(F0, L, R, 0.7); below(F0, now, 1, 40); g.fillStyle = 'rgba(4,6,14,0.55)'; g.fillRect(L, F0 + 74, R - L, 26); const k = ramp(s, 1, 6.4);
      const T = [[40, 108], [84, 111], [126, 107], [256, 108], [300, 111], [344, 107], [-40, 110], [430, 109], [520, 110], [-130, 109]]; T.forEach(([x, y], n) => { const Q = bez(x, F0, x, 176, 200 + (x - 200) * 0.24, 206, 22); g.setLineDash?.([2, 6]); path(Q); ink(LAMP, 0.45, 1.1); g.setLineDash?.([]); soul(x, y, 3.4, LAMP, now); });
      above(0.5, 200, 118); const P = [[200, 108], [200, 204]], [x, y] = along(P, k); seg(200, F0, 200, 204, GOLD, 0.35, 1.2); soul(x, y, 5.2, GOLD, now, { a: 1 - 0.55 * k }); for (const [a, b] of [[-62, 6], [-40, 14], [-24, -4], [30, 12], [52, 2], [74, 13], [14, 20], [-84, 16], [96, 6]]) ring(200 + a, 212 + b, 3.4, LAMP, 0.65, 1.1);
    },
    ruin({ s, now }) {
      const F0 = 208; night(F0, 0.7); for (const [x, h] of [[70, 74], [318, 56]]) { poly([[x - 16, F0 + 2], [x - 15, F0 - h], [x - 6, F0 - h - 8], [x + 3, F0 - h + 6], [x + 14, F0 - h + 20], [x + 16, F0 + 2]], '#33406a', PALE, 0.95, 1.4); for (let q = 10; q < h - 16; q += 9) seg(x - 14, F0 - q, x + 13, F0 - q, PALE, 0.3, 0.8); }
      for (let n = 0; n < 30; n++) { const [a, b, c] = RN[n + 40], x = 84 + a * 224, y = F0 + 4 - b * 40 * Math.sin(Math.PI * a); if (Math.abs(x - 200) < 26 && y > 176) continue; at(x, y, c * 3, () => box(-10, -6, 20, 12, '#2f3a60', PALE, 0.85, 1.1)); }
      const k = ramp(s, 0.8, 4); path([[200, 194], [192, 160], [204, 128], [200, lerp(194, 74, k)]].filter(([, y]) => y >= lerp(194, 74, k) - 1)); ink(GOLD, 0, 1); soul(200, 196, 4.6, LAMP, now, { a: 0.9, talk: 1 }); for (const [x0, y0, x1, y1] of [[110, 214, 232, 134], [288, 216, 170, 140], [150, 218, 262, 176]]) { seg(x0, y0, x1, y1, '76,56,48', 1, 9); seg(x0 - 2, y0 - 4, x1 - 2, y1 - 4, CLAYL, 0.9, 1.1); seg(x0 + 2, y0 + 4, x1 + 2, y1 + 4, CLAYL, 0.6, 0.9); }
      for (let n = 0; n < 9; n++) { const u = mod(now * 0.24 + n / 9, 1); if (u < k) light(200 + Math.sin(u * 5 + n) * 7, 186 - u * 130, 2 - u, LAMP, 0.95 * (1 - u)); }
    },
    // 天边刚亮，黑又盖回来
    dark({ s, now }) {
      const up = ramp(s, 0.2, 2.8), dn = ramp(s, 3.2, 6.6), a = up * (1 - dn); sky(0.8 - 0.5 * dn); dawn(a); if (a > 0.02) { glow(290, 196, 190 * a, 110 * a, '255,206,140', 0.9 * a); } hills(196, L, R, 1); g.fillStyle = '#0d1429'; g.fillRect(L, 196, R - L, 400); seg(L, 196, R, 196, PALE, 0.6, 1.1);
      if (dn > 0) { const y = lerp(-240, 168, dn), P = []; for (let x = L; x <= R; x += 10) P.push([x, y + Math.sin(x * 0.03 + now * 0.5) * 9 + Math.sin(x * 0.071 - now * 0.3) * 6]); path([[L, -460], ...P, [R, -460]]); g.closePath(); fill('#03050b'); for (let n = 0; n < 5; n++) { path(P.map(([u, v]) => [u, v - n * 9 - n * n])); ink(PALE, 0.42 - n * 0.075, 1); } }
      soul(96, 206, 5.4, GOLD, now, { a: 1 - 0.3 * dn });
    },
    boil({ s, now }) {
      const F0 = 214, k = ramp(s, 0.4, 3.4); night(F0, 0.6); glow(200, 206, 170, 90, ELIPHAZ, 0.35 + 0.35 * k); for (const [x, w, h] of [[142, 20, 26], [258, 21, 28], [200, 16, 16]]) rock(x, F0 + 8, w, h, CLAYL);
      for (let n = -4; n <= 4; n++) { const h = (34 - Math.abs(n) * 4) * (0.5 + 0.5 * k) + Math.sin(now * 7 + n * 2) * 5, x = 200 + n * 11; g.beginPath(); g.moveTo(x - 6, F0 + 4); g.quadraticCurveTo(x - 7, F0 - h * 0.5, x + Math.sin(now * 4 + n) * 3, F0 - h); g.quadraticCurveTo(x + 7, F0 - h * 0.5, x + 6, F0 + 4); fill(n % 2 ? '#d2703e' : '#ffc070'); }
      for (const [a, b, c, d] of [[150, 224, 230, 214], [252, 224, 172, 213], [168, 230, 246, 226]]) { seg(a, b, c, d, '26,18,20', 1, 8); seg(a, b, c, d, '236,110,60', 0.5 + 0.35 * Math.sin(now * 3 + a), 1.8); }
      g.beginPath(); g.moveTo(152, 104); g.bezierCurveTo(118, 134, 134, 184, 176, 188); g.lineTo(224, 188); g.bezierCurveTo(266, 184, 282, 134, 248, 104); g.closePath(); fill('#201a1f'); ink(CLAYL, 0.9, 1.6); for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(200, 122 + n * 15, 60 - n * n * 2, 8, 0, 0.2, Math.PI - 0.2); ink(CLAYL, 0.22, 0.9); } ell(200, 104, 48, 10); fill('#3a5684'); ink(CLAYL, 1, 1.8);
      for (let n = 0; n < 24; n++) { const [a, b, c] = RN[n + 210], u = mod(now * (0.8 + b * 0.5) + c, 1), x = 200 + (a - 0.5) * 82, r = (2 + b * 5) * k; if (r < 0.4) continue; ell(x, 104 - Math.sin(Math.PI * u) * (12 + b * 18) * k, r * 0.8, r * 0.8); fill('#5b7eb4'); ink(LAMP, 0.95, 1); }
      for (let n = 0; n < 5; n++) { path(Array.from({ length: 14 }, (_, m) => [168 + n * 16 + Math.sin(m * 0.55 + now * 2 + n) * 5, 84 - m * 5.4])); ink(LAMP, 0.35 * k, 1.3); }
      // 罐身烧黑，一片片往下掉
      for (let n = 0; n < 14; n++) { const [a, b, c] = RN[n + 310], u = mod(now * 0.2 + c, 1), e = n % 2 ? 1 : -1; at(200 + e * (66 + u * 24), 128 + b * 30 + u * 66, u * 6 + a * 4, () => poly([[-4, -2], [3, -3], [4, 2], [-2, 3]], '#0c0a0e', CLAYL, 0.8 * k * Math.sin(Math.PI * u), 0.9)); }
    },
    // 同一个城门口：他站在众人当中喊，没有人动
    meet({ s, now }) { cam(200, 236, 1.32, () => {
      gate(now, 0, { town: 0.2, clear: 0.5 }); const k = ramp(s, 0.4, 3); for (const [x, y] of [[104, 214], [128, 230], [84, 232], [150, 212], [296, 214], [272, 232], [318, 230], [250, 212], [338, 214], [60, 216], [20, 226], [380, 226]]) { const e = x < 200 ? -1 : 1; soul(x + e * 10 * k, y, 3.8, LAMP, now, { a: 1 - 0.45 * k }); }
      const x = lerp(170, 200, k), y = 222 - 8 * k; soul(x, y, 5.2, GOLD, now, { a: 0.8, talk: k }); for (let n = 0; n < 16; n++) { const [a, b, c] = RN[n + 5], u = mod(now * 0.14 + c, 1); at(x - 8 - a * 40 * k, y - 4 + b * 8 + u * 8, a * 5, () => poly([[-3, -1.5], [2, -2.4], [3, 1.4], [-2, 2]], '#07080d', ASH, 0.6 * Math.sin(Math.PI * u), 0.7)); } }); },
    jackal({ s, now }) {
      dry(190, 0.9); const k = ramp(s, 0.4, 3.6); moon(74, 62, 0.8); for (const [x, h] of [[20, 24], [388, 30], [-80, 30], [500, 34]]) thorn(x, 194, h, 1, Math.abs(x));
      const dog = (x, y, z, f) => at(x, y, 0, () => { g.scale(z * f, z); poly([[-30, -25], [-14, -28], [6, -28], [13, -36], [15, -46], [19, -38], [23, -45], [26, -36], [38, -30], [38, -26], [27, -24], [19, -18], [15, -10], [15, 0], [10, 0], [9, -12], [-8, -14], [-15, -12], [-13, -6], [-15, 0], [-20, 0], [-19, -7], [-24, -14], [-32, -8], [-44, -3], [-40, -12]], '#4a4034', CLAYL, 0.95, 1.4); for (let n = 0; n < 6; n++) seg(-22 + n * 6, -25, -25 + n * 6, -19, CLAYL, 0.4, 0.8); ell(27, -33, 1, 1); fill(`rgba(${CLAYL},1)`); });
      dog(lerp(-60, 74, k), 200, 0.9, 1); dog(lerp(-10, 136, k), 222, 1.2, 1);
      const X = lerp(420, 300, k), st = k < 1 && k > 0 ? Math.sin(now * 7) * 6 : 0; at(X, 220, 0, () => { g.scale(-1.2, 1.2); for (const [e, d] of [[-4, st], [6, -st]]) { path([[e, -40], [e - 5 + d * 0.4, -21], [e + 1 + d, 0], [e + 8 + d, 0]]); ink(CLAYL, 0.95, 2.4); } const P = bez(16, -56, 40, -66, 24, -96, 12); path(P); ink('74,64,52', 1, 6); path(P); ink(CLAYL, 0.9, 1.1); g.beginPath(); g.ellipse(0, -50, 25, 16, -0.12, 0, TAU); fill('#1a1c2a'); ink(PALE, 0.9, 1.4); for (let n = 0; n < 7; n++) { g.beginPath(); g.arc(-14 + n * 5, -48 + (n % 2) * 4, 7, 0.3, 2.4); ink(PALE, 0.5, 0.9); } for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(-21, -54 + n * 3); g.quadraticCurveTo(-36, -62 + n * 6, -40, -50 + n * 6); ink(LAMP, 0.85, 1.4); } ell(26, -98, 6.4, 4.6, -0.1); fill('#4a4034'); ink(CLAYL, 0.95, 1.2); poly([[31, -100], [42, -96], [31, -94]], '#8a6a4a', CLAYL, 0.95, 0.9); ell(27.5, -99.4, 1, 1); fill('#f0e2c0'); });
      soul(222, 212, 5, GOLD, now, { a: 0.8 });
    },
    // 空了的座位旁边：琴和箫。金的声音往上走，变成往下掉的水滴
    lyre({ s, now }) { cam(110, 236, 1.5, () => {
      gate(now, 0, { town: 0.15, clear: 0.5 }); const k = ramp(s, 1.6, 5.4), X = 142, Y0 = 222; soul(66, 214, 4.8, GOLD, now, { a: 0.75 });
      at(X, Y0, 0.08, () => { const A = bez(-15, -20, -26, -46, -16, -66, 12), B = bez(15, -20, 28, -42, 20, -58, 12); for (const Q of [A, B]) { path(Q); ink('76,56,48', 1, 5); path(Q); ink(CLAYL, 0.95, 1.3); } seg(-24, -68, 28, -57, CLAYL, 1, 3.4); poly([[-18, 0], [-20, -20], [20, -20], [18, 0]], '#4c3a34', GOLD, 0.95, 1.4); seg(-11, -7, 11, -7, GOLD, 0.8, 1.8); for (let n = 0; n < 6; n++) { const j = Math.sin(now * 22 + n) * 0.7 * (1 - k); g.beginPath(); g.moveTo(-9 + n * 3.6, -7); g.quadraticCurveTo(-11 + n * 4.6 + j, -36, -14 + n * 6, -66 + n * 1.4); ink(LAMP, 0.9, 0.9); } });
      seg(180, 226, 218, 219, CLAYL, 1, 2.8); seg(181, 230, 219, 225, CLAYL, 1, 2.8); for (const u of [0.4, 0.55, 0.7, 0.85]) { ell(lerp(180, 218, u), lerp(226, 219, u), 0.9, 0.9); fill('#120e12'); }
      for (let n = 0; n < 4; n++) { const P = Array.from({ length: 34 }, (_, m) => { const u = m / 33; return [X + 6 + u * (74 + n * 8), 178 - u * (52 + n * 13) * (1 - k * 0.55) + Math.sin(u * 13 - now * 3.4 + n) * 4.6 * (1 - k)]; }); path(P); ink(GOLD, (0.95 - n * 0.16) * (1 - 0.72 * k), 1.6); P.forEach(([x, y], m) => { if (m % 5 !== 3) return; const u = mod(now * 0.34 + RN[m + n * 9][0], 1); if (k > 0.05) { const a = k * Math.sin(Math.PI * Math.min(1, u + 0.12)), yy = y + u * 56; g.beginPath(); g.moveTo(x, yy - 5); g.quadraticCurveTo(x + 3.4, yy + 1, x, yy + 2.6); g.quadraticCurveTo(x - 3.4, yy + 1, x, yy - 5); fill(`rgba(${LAMP},${0.95 * a})`); } }); } }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
