// 《奥义书》第 2 章（蛙氏奥义书）故事版的画面：一个音，四种状态。
// 自我的金光、人、老师、牛、屋子照第 1 章。声音 = 一片散开的金色光点；醒 = 白天的屋外；梦 = 屋里淡紫色的影子；熟睡 = 什么影子都没有的一团暖光；第四 = 连屋子都没有，只剩金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, JADE, RND } from './legacy/lotus-sutra-2.js';
import { CLAY, DEVA, GURU, upa } from './upanishads-1.js';

const DREAM = '190,170,240';
export const BEATS = [
  { at: '开头第一句就说', set: 'sound', dur: 7, p: { on: 1 } },
  { at: '过去的、现在的、将来的', set: 'times', dur: 7, p: { on: 1 } },
  { at: '超越三时的其他东西', set: 'beyond', dur: 7, p: { on: 1 } },
  { at: '「这个自我就是梵。」', set: 'brahman', dur: 7, p: { on: 1 } },
  { at: '「这个自我有四个部分。」', set: 'four', dur: 7, p: { on: 1 } },
  { at: '它向外认知', set: 'wake', dur: 7, p: { on: 1 } },
  { at: '享用粗大的东西', set: 'mouths', dur: 7, p: { on: 1 } },
  { at: '「梦是它的居处', set: 'dream', dur: 7, p: { on: 1 } },
  { at: '享用精微的东西', set: 'float', dur: 7, p: { on: 1 } },
  { at: '也不看见任何梦', set: 'deep', dur: 6.5, p: { on: 1 } },
  { at: '是一整块的认知，充满喜乐', set: 'mass', dur: 7, p: { on: 1 } },
  { at: '因为众生从它生起', set: 'spring', dur: 7, p: { on: 1 } },
  { at: '不是两边都认知', set: 'notnot', dur: 7.5, p: { on: 1 } },
  { at: '抓不住，没有标记', set: 'net', dur: 6.5, p: { on: 1 } },
  { at: '宁静、吉祥、不二」。（', set: 'still', dur: 7, p: { on: 1 } },
  { at: '音素就是四个部分', set: 'aum', dur: 7.5, p: { on: 1 } },
  { at: '并成为第一', set: 'first', dur: 7, p: { on: 1 } },
  { at: '是 u 音', set: 'between', dur: 7, p: { on: 1 } },
  { at: '他家里不会出', set: 'family', dur: 7, p: { on: 1 } },
  { at: '他就能度量这一切', set: 'measure', dur: 7.5, p: { on: 1 } },
  { at: '没有音素的那个是第四', set: 'hush', dur: 7, p: { on: 1 } },
  { at: '以自我进入自我', set: 'enter', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const U = upa(K), { along, blossom, canoe, cow, crag, drum, flame, glow, goose, grass, ground, guru, hills, hut, mat, me, murk, night, pot, river, road, rope, spark, steps, stu, sun, tree, veil } = U;
  const go = (now) => { U.now = now; };
  /** 声音：从 (x, y) 往外铺开的一片光点，front 是最前面到了多远。不是整齐的圈 */
  const om = (x, y, front, a = 1, c = GOLD, top = 0.62) => { for (let n = 0; n < 210; n++) { const t = Math.PI * (1 + ((n * 0.618) % 1)) , v = (now3(n) + U.now * 0.09) % 1, d = 18 + v * front; const X = x + Math.cos(t) * d * 1.25, Y = y + Math.sin(t) * d * top; if (X < L || X > R) continue; const q = a * Math.sin(Math.PI * cl(v * 0.92 + 0.08)) * 0.9; ell(X, Y, 1.1 + RND[n] * 1.1, 1.1 + RND[n] * 1.1); fill(`rgba(${c},${q})`); } };
  const now3 = (n) => RND[n + 210];
  /** 白天的一小块地方：醒着才有 */
  const day = (k) => { dawn(0.75 * k); };
  /** 屋子剖开看里面：弯的草顶、竹柱、泥地，床是一张草席 */
  const inside = (warm = 0) => { sky(0.9); hills(228, 0.6); ground(232, '#141a2c'); g.beginPath(); g.moveTo(34, 236); g.lineTo(34, 150); g.bezierCurveTo(40, 40, 140, 6, 200, 6); g.bezierCurveTo(260, 6, 360, 40, 366, 150); g.lineTo(366, 236); g.closePath(); fill('#171426'); if (warm > 0.01) { g.save(); g.clip(); glow(200, 160, 190, GOLD, 0.42 * warm); g.restore(); }
    for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(16 - n * 3, 158 + n * 5); g.bezierCurveTo(24 - n * 3, 28 - n * 7, 132, -6 - n * 7, 200, -6 - n * 7); g.bezierCurveTo(268, -6 - n * 7, 376 + n * 3, 28 - n * 7, 384 + n * 3, 158 + n * 5); ink(['140,112,62', '112,88,50', '150,122,70'][n], 1, 9); } for (let n = 0; n < 130; n++) { const t = Math.PI * (1 + (n + 0.5) / 130), z = RND[n], X = 200 + Math.cos(t) * (176 + z * 12), Y = 152 + Math.sin(t) * (150 + z * 10); seg(X, Y, X + Math.cos(t) * 13 - Math.sin(t) * 5 * Math.sign(t - 4.71), Y + 9 * Math.abs(Math.cos(t)) + Math.sin(t) * 9, n % 3 ? '220,186,110' : '84,62,34', 0.7, 1.1); }
    for (const x of [40, 360]) { seg(x, 150, x, 236, '122,92,58', 1, 7); for (let n = 0; n < 4; n++) seg(x - 3.6, 166 + n * 19, x + 3.6, 166 + n * 19, GOLD, 0.7, 1); } path([[30, 236], [370, 236], [386, 262], [14, 262]]); g.closePath(); fill('#3a2e2c'); ink(CLAY, 0.7, 1.1); ell(200, 246, 74, 10); fill('#6a5a38'); ink(GOLD, 0.8, 1); for (let n = -5; n <= 5; n++) seg(200 + n * 12, 238 + Math.abs(n) * 0.7, 200 + n * 13, 254 - Math.abs(n) * 0.7, GOLD, 0.3, 0.7); };
  /** 梦里的东西：只有淡紫色的线，没有重量 */
  const ghost = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const dreamCow = (x, y, k, flip = 1) => cow(x, y, k, { body: 'rgba(110,96,170,0.35)', line: DREAM, flip });
  const dreamTree = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); U.sh('M-7 0 C-3 -16 -4 -28 -16 -46 L-9 -46 C-4 -38 -1 -34 1 -32 C3 -38 8 -42 14 -48 L20 -46 C8 -32 5 -18 8 0 Z'); fill('rgba(150,130,210,0.55)'); ink(DREAM, 0.95, 1.3); U.sh('M-18 -42 C-44 -36 -52 -58 -36 -66 C-42 -86 -18 -96 -6 -86 C2 -104 30 -98 28 -82 C48 -84 54 -60 40 -54 C36 -40 14 -40 6 -46 C0 -38 -12 -38 -18 -42 Z'); fill('rgba(110,96,170,0.5)'); ink(DREAM, 0.95, 1.4); for (let n = 0; n < 22; n++) { const a = n * 2.4, d = Math.sqrt(n / 22); g.beginPath(); g.arc(Math.cos(a) * d * 34, -67 + Math.sin(a) * d * 20, 3.4, Math.PI, TAU); ink(DREAM, 0.7, 0.9); } });
  const dreamRiver = (x, y, w) => { for (let n = 0; n < 4; n++) { const P = []; for (let q = 0; q <= 20; q++) P.push([x + (q / 20) * w, y + n * 7 + Math.sin(q * 0.6 + U.now * 1.4 + n) * 4]); path(P); ink(DREAM, 0.85 - n * 0.14, 1.5); } };
  return {
    // 念出一个音，声音铺到哪里，哪里就亮
    sound({ s, now }) {
      go(now); night(186, '#1a3638'); const f = ramp(s, 0.2, 5.6) * 430, lit = (x) => cl((f - Math.abs(x - 200) * 0.86) / 60); grass(196, 262, 70);
      glow(200, 170, 60 + f * 0.6, GOLD, 0.4); crag(330, 190, 130, 84, '#34365a'); glow(330, 126, 60, GOLD, 0.5 * lit(330)); tree(66, 210, 1.05); glow(66, 126, 60, GOLD, 0.5 * lit(66)); hut(142, 204, 0.9, 1, 0.1 + 0.9 * lit(142)); glow(142, 190, 34, GOLD, 0.45 * lit(142)); cow(292, 222, 0.75, { flip: -1, soul: lit(292) }); goose(250, 60, 0.75, now * 5, 1, lit(250)); goose(118, 46, 0.6, now * 5 + 1, 1, lit(150));
      mat(200, 246, 24); om(200, 228, 30 + f, 1); guru(200, 232, 9);
    },
    // 倒下的老树、站着的树、刚冒头的树苗：同一个音依次经过
    times({ s, now }) {
      go(now); night(196, '#1c3630'); grass(206, 262, 60); const x = lerp(-80, 470, ramp(s, 0, 6)), lit = (u) => cl((x - u + 40) / 70);
      glow(74, 196, 70, GOLD, 0.5 * lit(74)); at(74, 218, 0, () => { path([[-52, -4], [40, -22], [46, -9], [-46, 12]]); g.closePath(); fill('#5a4a48'); ink(CLAY, 1, 1.3); for (let n = 0; n < 6; n++) seg(-40 + n * 14, -1 - n * 3, -30 + n * 14, 1 - n * 3, CLAY, 0.5, 0.9); ell(43, -15, 5, 8, 0.3); fill('#8a6a54'); ink(CLAY, 1, 1); ell(43, -15, 2.4, 4, 0.3); ink(CLAY, 0.7, 0.8); seg(-16, -9, -26, -30, '112,92,84', 1, 3); seg(10, -16, 8, -36, '112,92,84', 1, 2.6); }); // 枯了的老树
      glow(204, 130, 90, GOLD, 0.5 * lit(204)); tree(204, 222, 1.25); glow(334, 214, 46, GOLD, 0.6 * lit(334)); at(334, 226, 0, () => { g.scale(1.5, 1.5); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-1, -10, 0, -18); ink(JADE, 1, 2.2); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, -17); g.quadraticCurveTo(e * 6, -28, e * 16, -24); g.quadraticCurveTo(e * 11, -15, 0, -17); fill('#3a7a56'); ink(JADE, 1, 1); } });
      for (let n = 0; n < 150; n++) { const t = RND[n] * 1.6, X = x - RND[n + 200] ** 2 * 210, Y = 250 - RND[n + 400] * 210 + Math.sin(now * 1.4 + n) * 5; ell(X, Y, 1.2 + RND[n + 90], 1.2 + RND[n + 90]); fill(`rgba(${GOLD},${cl(0.9 - (x - X) / 230)})`); void t; }
    },
    // 山、河、树都落到下面去了，星星也过去了，那个音还在
    beyond({ s, now }) {
      go(now); const k = ramp(s, 0.2, 5.6); sky(1 - 0.8 * k); glow(200, 90, 300, GOLD, 0.55 * k); at(0, k * 118, 0, () => { hills(196, 1); ground(202, '#1a3638'); tree(110, 222, 0.9); hut(200, 220, 0.9, 1, 0.8); crag(302, 210, 120, 80, '#34365a'); river([[-420, 262], [200, 246], [820, 262]], 26, 26); });
      for (let n = 0; n < 3; n++) { const y = lerp(40 + n * 6, 320, cl(k * 1.3 - n * 0.1)); if (n === 0) sun(110, y, 11, 1 - k); if (n === 1) moon(296, y, 1 - k); }
      for (let n = 0; n < 230; n++) { const v = (RND[n] + now * 0.07) % 1, X = 200 + (RND[n + 230] - 0.5) * lerp(180, 900, v), Y = lerp(230 + 70 * k, -70, v); ell(X, Y, 1.2 + RND[n + 460], 1.2 + RND[n + 460]); fill(`rgba(${GOLD},${0.9 * Math.sin(Math.PI * v)})`); }
    },
    // 天地全亮成金的；坐在河边的人，里面也是同一种金
    brahman({ s, now }) {
      go(now); const w = ramp(s, 0.2, 3.2), i = ramp(s, 3.4, 6); night(184, '#1a3638'); glow(200, 80, 420, GOLD, 0.66 * w); crag(70, 194, 150, 110, '#34365a'); crag(344, 194, 140, 90, '#34365a'); river([[-420, 262], [60, 256], [240, 230], [250, 188]], 46, 5); tree(330, 232, 1.05); goose(238, 52, 0.9, now * 5);
      veil(w, () => { for (const [x, y] of [[62, 84], [338, 104], [330, 130], [238, 52], [120, 246], [214, 232], [-60, 150], [470, 160], [160, 40]]) spark(x, y, 1, 4); });
      glow(200, 214, 110 * i + 4, GOLD, 0.6 * i); mat(200, 250, 24); stu(200, 234, 12, 1, i);
    },
    // 一个晚上的四段：白天醒着、夜里做梦、睡沉了、连屋子也没有
    four({ s, now }) {
      go(now); sky(1); const t = (n) => ramp(s, 0.2 + n * 1.5, 1.4 + n * 1.5), X = [52, 150, 250, 348]; hills(196, 0.8); ground(202, '#1a2c38'); { const q = g.createLinearGradient(-60, 0, 110, 0); q.addColorStop(0, `rgba(214,160,96,${0.7 * t(0)})`); q.addColorStop(0.7, `rgba(150,120,110,${0.4 * t(0)})`); q.addColorStop(1, 'rgba(80,80,110,0)'); g.fillStyle = q; g.fillRect(L, -400, 530, 602); }
      sun(40, 84, 13, t(0)); hut(X[0], 224, 1.35, 1, 0.9); stu(X[0] + 2, 240, 6.5, t(0)); steps([[X[0], 240], [30, 262]], 0, 1, 0.5 * t(0));
      hut(X[1], 224, 1.35, 0.25 + 0.75 * t(1), 0.12); ghost(t(1), () => { dreamCow(136, 146, 0.62); at(172, 116, 0, () => dreamTree(0, 0, 0.55)); for (let n = 0; n < 7; n++) { ell(150 + Math.sin(n * 1.4 + now) * 7, 166 - n * 5, 1.3, 1.3); fill(`rgba(${DREAM},0.8)`); } });
      hut(X[2], 224, 1.35, 0.25 + 0.75 * t(2), 0); glow(X[2], 214, 50 * t(2) + 1, GOLD, 0.55 * t(2)); murk(X[2], 130, 60, 60, 0.5 * t(2)); me(X[3], 204, 1.05, t(3));
    },
    // 门开着，心朝外：树、牛、河、果子，一样样看清楚
    wake({ s, now }) {
      go(now); sky(0.6); day(1); hills(174, 0.6); ground(180, '#2a4a3c'); grass(190, 262, 90, '190,220,150'); sun(330, 52, 15); const t = (n) => ramp(s, 0.5 + n * 1.2, 1.7 + n * 1.2); hut(60, 222, 2, 1, 0.9);
      river([[130, 276], [240, 262], [420, 258], [820, 262]], 26, 26); tree(342, 212, 1.1, { fruit: 0.35 }); cow(214, 222, 0.95, { down: 0.35 }); goose(214, 74, 0.8, now * 5);
      [[212, 190, 46], [342, 126, 64], [214, 74, 36], [270, 260, 60]].forEach(([x, y, r], n) => { const k = t(n); glow(x, y, r, BODHI, 0.6 * k); for (let m = 0; m < 12; m++) { const q = m / 12; if (q > k) continue; const u = lerp(74, x, q), v = lerp(222, y, q) - Math.sin(Math.PI * q) * 16; ell(u, v, 1.6, 1.6); fill(`rgba(255,250,230,${0.9 * (0.5 + 0.5 * Math.sin(now * 4 - m))})`); } }); stu(66, 226, 9.5);
    },
    // 看得见摸得着的东西，从十九条路进来
    mouths({ s, now }) {
      go(now); sky(0.6); day(1); hills(170, 0.6); ground(176, '#2a4a3c'); const cx = 200, cy = 196, t = (n) => ramp(s, 0.2 + n * 0.55, 1.5 + n * 0.55);
      veil(t(0), () => pot(46, 262, 46)); veil(t(1), () => { ell(64, 172, 28, 8); fill('#7a5a38'); ink(CLAY, 1, 1.2); for (const [u, v] of [[50, 164], [64, 162], [78, 164], [57, 154], [71, 154]]) { ell(u, v, 6.4, 8.4, 0.4); fill('#d8903c'); ink(GOLD, 1, 1); } }); veil(t(2), () => { for (const [u, v, w] of [[96, 96, 44], [136, 84, 32]]) { seg(u, v, u - 4, v + 22, JADE, 1, 1.8); U.lotus(u, v, w); } }); veil(t(3), () => goose(214, 58, 1)); veil(t(4), () => drum(312, 124, 0.62, 1)); veil(t(5), () => { glow(352, 186, 50, '240,140,74', 0.5); for (const [u, h] of [[342, 24], [352, 34], [363, 22]]) flame(u, 196, h); seg(334, 198, 370, 194, CLAY, 1, 4); }); veil(t(6), () => { for (let n = 0; n < 9; n++) { const x = 316 + n * 7; seg(x, 268, x + Math.sin(now + n) * 2, 236, JADE, 1, 1.5); for (let m = 0; m < 4; m++) { ell(x + Math.sin(now + n) * 2 + (m % 2 ? 2 : -2), 236 + m * 4, 1.7, 2.6); fill(`rgba(${GOLD},1)`); } } });
      const src = [[46, 226], [64, 156], [114, 82], [214, 66], [312, 92], [352, 172], [340, 244]]; for (let n = 0; n < 19; n++) { const m = n % 7, [x, y] = src[m], k = t(m), side = (Math.floor(n / 7) - 1) * 26, dx = cx - x, dy = cy - y, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; for (let q = 0; q < 16; q++) { const u = (q / 16 + now * 0.14) % 1; if (u > k * 1.05 || u < 0.1) continue; const b = Math.sin(Math.PI * u) * side; ell(x + dx * u + nx * b, y + dy * u + ny * b, 1.5, 1.5); fill(`rgba(255,244,214,${0.95 * Math.sin(Math.PI * cl(u)) + 0.05})`); } }
      glow(cx, cy, 60, LAMP, 0.5); stu(cx, cy, 12);
    },
    // 睡在席子上，屋里慢慢浮出淡淡的树、牛、河
    dream({ s, now }) {
      go(now); inside(); const t = (n) => ramp(s, 0.6 + n * 1.3, 2 + n * 1.3), b = (n) => Math.sin(now * 0.8 + n) * 3; ghost(t(0), () => dreamTree(112, 178 + b(0), 1)); ghost(t(1), () => dreamCow(258, 158 + b(1), 1)); ghost(t(2), () => dreamRiver(132, 186 + b(2), 170)); ghost(t(3), () => { goose(186, 74 + b(3), 0.8, now * 3); });
      stu(200, 232, 9, 0.8); for (let n = 0; n < 9; n++) { const q = (now * 0.13 + n / 9) % 1; ell(200 + Math.sin(q * 7 + n) * 14, 224 - q * 60, 1.6, 1.6); fill(`rgba(${DREAM},${0.9 * Math.sin(Math.PI * q)})`); }
    },
    // 梦里东西没有重量：牛飘起来，河在树上流，自己也发亮，跟着走
    float({ s, now }) {
      go(now); inside(); const k = ramp(s, 0.4, 5.6), b = (n) => Math.sin(now * 0.8 + n) * 3; ghost(1, () => { at(lerp(112, 262, k), lerp(178, 122, k) + b(0), 0.5 * k, () => dreamTree(0, 0, 1 - 0.25 * k)); at(lerp(258, 110, k), lerp(158, 98, k) + b(1), -0.3 * k, () => dreamCow(0, 0, 1 - 0.1 * k, 1)); dreamRiver(lerp(132, 90, k), lerp(186, 128, k), 170 + 60 * k); goose(lerp(186, 290, k), lerp(74, 196, k), 0.8 + 0.5 * k, now * 3); });
      const P = [[200, 232], [150, 190], [180, 140], [230, 84], [190, 44]]; ell(200, 232, 8, 6); ink(LAMP, 0.6 * k, 1); for (let q = 0; q < k; q += 0.05) { const [x, y] = along(P, q); ell(x, y, 1.6, 1.6); fill(`rgba(${LAMP},0.8)`); } const [x, y] = along(P, k); glow(x, y, 74, DREAM, 0.6 * k); stu(x, y, 9 + k);
    },
    // 梦一个个淡掉，什么都不想要了，只剩安静
    deep({ s, now }) {
      go(now); const t = (n) => 1 - ramp(s, 0.2 + n * 1, 1.7 + n * 1), w = ramp(s, 3.4, 6); inside(0.7 * w); ghost(t(0), () => dreamCow(110, 98, 0.9)); ghost(t(1), () => dreamRiver(90, 128, 230)); ghost(t(2), () => at(262, 122, 0.5, () => dreamTree(0, 0, 0.75))); ghost(t(3), () => goose(290, 196, 1.3, now * 3)); stu(200, 232, 9, 1 - 0.3 * w, w); glow(200, 230, 74, GOLD, 0.4 * w * (0.8 + 0.2 * Math.sin(now * 1.2)));
    },
    // 散开的光点一粒粒聚拢，合成一整块
    mass({ s, now }) {
      go(now); const k = ramp(s, 0.4, 5.4); inside(0.5 + 0.5 * k); for (let n = 0; n < 64; n++) { const d = ramp(s, RND[n] * 2.6, 2.6 + RND[n] * 2.8), a = n * 2.4, r = 20 + 118 * RND[n + 70]; const x = lerp(200 + Math.cos(a) * r, 200, d), y = lerp(140 + Math.sin(a) * r * 0.66, 150, d); if (d < 0.99) spark(x + Math.sin(now + n) * 3 * (1 - d), y, 1, 2.6); } me(200, 150, 0.4 + 1.5 * k, k); mat(200, 246, 1);
    },
    // 众生从一口金色的泉里生起，又落回去
    spring({ s, now }) {
      go(now); night(210, '#1a2c36'); const k = ramp(s, 0, 2); glow(200, 226, 170, GOLD, 0.7 * k); for (let n = 0; n < 4; n++) { ell(200, 232, 96 - n * 20, 20 - n * 4); fill(['#5a4828', '#8a6c34', '#c69a4c', '#f0cc80'][n]); if (!n) ink(GOLD, 1, 1.5); }
      for (let n = 0; n < 9; n++) { const v = (now * 0.09 + n / 9) % 1, first = ramp(s, 0.6 + n * 0.55, 1.6 + n * 0.55), side = n % 3 - 1, w = 118 + (n % 4) * 20, x = 200 - Math.cos(v * Math.PI) * w * (0.9 + side * 0.12), y = 226 - Math.sin(v * Math.PI) * (128 + side * 34), a = first * cl(Math.sin(v * Math.PI) * 2.4); if (n % 3 === 0) goose(x, y, 0.85, now * 5 + n, a, 1); else if (n % 3 === 1) cow(x, y + 16, 0.62, { a, soul: 1 }); else stu(x, y, 8, a, 0.8); }
    },
    // 白天的屋、做梦的屋、睡沉的屋，一间间隐去
    notnot({ s, now }) {
      go(now); sky(1); hills(196, 0.8); ground(202, '#1a2c38'); const o = (n) => 1 - ramp(s, 0.5 + n * 1.5, 1.8 + n * 1.5), X = [66, 200, 334], w = ramp(s, 4.6, 7); { const q = g.createLinearGradient(-60, 0, 150, 0); q.addColorStop(0, `rgba(214,160,96,${0.7 * o(0)})`); q.addColorStop(1, 'rgba(80,80,110,0)'); g.fillStyle = q; g.fillRect(L, -400, 570, 602); } sun(46, 84, 13, o(0)); hut(X[0], 224, 1.6, o(0), 0.9); hut(X[1], 224, 1.6, o(1), 0.12); ghost(o(1), () => { dreamCow(184, 128, 0.7); dreamTree(224, 124, 0.6); }); hut(X[2], 224, 1.6, o(2), 0); glow(X[2], 210, 54, GOLD, 0.6 * o(2));
      X.forEach((x, n) => { for (let q = 0; q < 14; q++) { const t = cl((1 - o(n)) * 1.4 - RND[q + n * 20] * 0.4); if (t <= 0 || t >= 1) continue; ell(x + (RND[q + 60] - 0.5) * 70, 214 - t * 90 - RND[q] * 20, 1.6, 1.6); fill(`rgba(${PALE},${1 - t})`); } }); glow(200, 130, 330, GOLD, 0.34 * w); me(200, 118, 1.1, 0.8 * w);
    },
    // 绳套、渔网抛过去，都从光里穿过，空空地落在地上
    net({ s, now }) {
      go(now); night(216, '#1c2836'); const x = 200, y = 118; me(x, y, 1.6); const net = (k, dir, c) => { const cx = lerp(200 - dir * 190, 200 + dir * 74, k), cy = lerp(226, 238, k) - Math.sin(Math.PI * cl(k * 1.02)) * 150, f = cl((k - 0.72) * 3.6), w = lerp(58, 44, f), h = lerp(56, 30, f); const P = (u, v) => [cx + (u + Math.sin(v * 3 + now * 2) * 0.06 * (1 - f)) * w, cy + (v * lerp(1, 0.42, f) - (1 - u * u) * lerp(0.5, 0.75 + 0.3 * Math.sin(u * 9 + v * 4), f)) * h * 0.6]; for (let n = -4; n <= 4; n++) for (const d of [-1, 1]) { const A = []; for (let q = 0; q <= 8; q++) { const v = q / 4 - 1, u = n / 4 + d * v * 0.5; if (Math.abs(u) <= 1.02) A.push(P(u, v)); } if (A.length > 1) { path(A); ink(c, 0.95, 1.3); } } const E = []; for (let q = 0; q <= 28; q++) { const t = (q / 28) * TAU; E.push(P(Math.cos(t), Math.sin(t))); } path(E); ink('214,178,120', 1, 2.6); };
      if (s > 0.2) net(ramp(s, 0.2, 2.8), 1, CLAY); if (s > 2.6) net(ramp(s, 2.6, 5.4), -1, '190,170,130');
      stu(38, 240, 8); stu(362, 240, 8); glow(x, y, 60, '255,232,176', 0.35);
    },
    // 风停了、鸟落了、人安静了，只有一个光，没有第二个
    still({ s, now }) {
      go(now); const q = ramp(s, 0.2, 5); sky(1 - 0.3 * q); hills(200, 0.9); ground(206, '#1a2c34'); glow(200, 130, 300, GOLD, 0.25 + 0.3 * q); me(200, 132, 1 + 0.5 * q);
      veil(1 - q, () => { for (let n = 0; n < 9; n++) { const y = 40 + n * 17, t = (now * 0.5 + RND[n]) % 1, x = lerp(-140, 460, t); g.beginPath(); g.moveTo(x - 80, y + 6); g.bezierCurveTo(x - 40, y - 12, x - 10, y + 12, x + 24, y - 4); ink(DEVA, 0.85 * Math.sin(Math.PI * t), 1.5); } for (let n = 0; n < 40; n++) { const t = now * (0.7 + RND[n]) + n; ell(200 + Math.cos(t) * (70 + RND[n + 40] * 160), 150 + Math.sin(t * 1.3) * (30 + RND[n + 80] * 70), 2, 2); fill(`rgba(${[LAMP, CLAY, DREAM, JADE][n % 4]},0.9)`); } for (const [x, y] of [[80, 60], [310, 84], [250, 40]]) goose(x + Math.sin(now) * 10, y, 0.8, now * 7); });
      for (const [x, k] of [[56, 0.95], [352, 1.05]]) tree(x, 224, k, { lean: Math.sin(now * 3) * 0.05 * (1 - q) }); mat(200, 250, 20); stu(200, 236, 8, 1, q);
    },
    // 一口气念出的音：张开、收拢、合上，后面是安静
    aum({ s, now }) {
      go(now); night(214, '#1a2c38'); const k = ramp(s, 0.1, 6.6), H = (u) => (u < 0.33 ? 40 : u < 0.6 ? lerp(40, 24, (u - 0.33) / 0.27) : u < 0.8 ? lerp(24, 7, (u - 0.6) / 0.2) : 0); mat(38, 254, 20); guru(38, 238, 9);
      for (let n = 0; n < 330; n++) { const u = ((n * 0.618) % 1) * 0.8; if (u > k) continue; const y = 150 + (RND[n] * 2 - 1) * H(u) + Math.sin(u * 20 - now * 2.4) * 5, c = u < 0.3 ? '255,214,140' : u < 0.56 ? DREAM : LAMP; ell(48 + u * 340, lerp(236, y - 60, cl(u * 9)), 1.6, 1.6); fill(`rgba(${c},${0.95 * cl((k - u) * 9)})`); }
      const t = (a) => cl((k - a) * 7); sun(142, 190, 11, t(0.16)); hut(120, 246, 1.25, t(0.16), 0.9); hut(212, 246, 1.25, t(0.42), 0.1); ghost(t(0.42), () => dreamTree(214, 192, 0.55)); hut(300, 246, 1.25, t(0.66), 0); glow(300, 232, 44, GOLD, 0.6 * t(0.66)); me(368, 210, 0.85, t(0.84));
    },
    // 天亮出门，第一个走到结满果子的树下
    first({ s, now }) {
      go(now); const d = ramp(s, 0, 3); sky(1 - 0.5 * d); dawn(0.8 * d); hills(176, 0.7); ground(182, '#26443a'); sun(344, lerp(196, 60, d), 15); hills(180, 0.4); ground(184, '#26443a'); grass(194, 262, 70, '190,220,150'); const P = [[20, 250], [120, 232], [210, 244], [284, 226]]; road(P, 20, 14, '#6a5648'); hut(30, 214, 1.25, 1, 0.8); tree(318, 224, 1.35, { fruit: 0.75 });
      const k = ramp(s, 0.8, 5.6); for (let n = 3; n > 0; n--) { const [x, y] = along(P, cl(k * (0.72 - n * 0.14))); stu(x, y - 6, 6, 0.85); } const [x, y] = along(P, k); steps(P, 0, k, 0.5); glow(x, y - 8, 50, GOLD, 0.6 * k); stu(x, y - 8, 9.5, 1, k); if (k > 0.96) for (const [u, v] of [[270, 240], [300, 246], [312, 238]]) { ell(u, v, 4.4, 5.6, 0.4); fill('#d8903c'); ink(GOLD, 1, 0.9); }
    },
    // 船在河心：一边是天亮的岸，一边是黑夜的岸
    between({ s, now }) {
      go(now); sky(1); { const q = g.createLinearGradient(-40, 0, 210, 0); q.addColorStop(0, 'rgba(226,166,96,0.85)'); q.addColorStop(0.55, 'rgba(150,120,110,0.45)'); q.addColorStop(1, 'rgba(80,80,110,0)'); g.fillStyle = q; g.fillRect(L, -400, 640, 1000); } sun(44, 62, 14); hills(150, 0.7); ground(156, '#22406a', 0.1); for (let n = 0; n < 30; n++) { const x = L + ((RND[n] * 1240 + now * 8) % 1240), y = 170 + RND[n + 40] * 100; seg(x, y, x + 20, y, x < 200 ? '240,200,140' : LAMP, 0.45, 1); }
      path([[-720, 176], [40, 178], [78, 206], [60, 250], [30, 300], [-720, 300]]); g.closePath(); fill('#3a5a42'); ink(CLAY, 0.8, 1.2); path([[1120, 176], [360, 178], [322, 206], [340, 250], [370, 300], [1120, 300]]); g.closePath(); fill('#12161e'); ink(PALE, 0.5, 1.1); hut(26, 204, 1.3, 1, 1); murk(430, 120, 200, 150, 0.9); hut(376, 204, 1.3, 1, 0); glow(376, 194, 40, GOLD, 0.35);
      const x = lerp(96, 200, ramp(s, 0.2, 4.6)); canoe(x, 226, 1.2); stu(x, 208, 9); const t = ramp(s, 2, 6); glow(x, 160, 90, DREAM, 0.4 * t); ghost(t, () => { dreamTree(x - 34, 176, 0.7); dreamCow(x + 26, 158, 0.6); goose(x, 96, 0.7, now * 4); });
    },
    // 老师把灯火传下来，一家人一个不少，里面都亮了
    family({ s, now }) {
      go(now); night(200, '#1c2c30'); hut(200, 206, 4, 1, 0.15); path([[-420, 206], [820, 206], [820, 400], [-420, 400]]); g.closePath(); fill('#1c2c30'); seg(L, 206, R, 206, PALE, 0.7, 1.1); const Q = [[96, 228, 9], [152, 236, 8], [206, 230, 7], [256, 238, 6], [304, 232, 5]], t = (n) => ramp(s, 0.2 + n * 1.15, 1.2 + n * 1.15);
      Q.forEach(([x, y, r], n) => { mat(x, y + r * 1.6, r * 2.2); glow(x, y, 48, GOLD, 0.55 * t(n)); if (n) stu(x, y, r, 1, t(n)); else guru(x, y, r); const lx = x + r + 9, ly = y + 5; g.beginPath(); g.ellipse(lx, ly, 6, 3, 0, 0, Math.PI); g.closePath(); fill('#8a5640'); ink(CLAY, 1, 1); flame(lx, ly, 15 * t(n)); }); for (let n = 0; n < 4; n++) { const q = ramp(s, 0.8 + n * 1.15, 1.5 + n * 1.15); if (q > 0 && q < 1) flame(lerp(Q[n][0] + 18, Q[n + 1][0] + 14, q), lerp(Q[n][1], Q[n + 1][1], q) - Math.sin(Math.PI * q) * 20, 10); }
    },
    // 用木斗一斗斗量谷子，倒进大堆里，就分不出来了
    measure({ s, now }) {
      go(now); night(200, '#2a2c2c'); const c = s < 6.4 ? (s / 1.6) % 1 : 1, done = Math.min(4, Math.floor(s / 1.6) + (s >= 6.4 ? 1 : 0)), h = 34 + (Math.min(done, 4) + (s < 6.4 ? ramp(c, 0.62, 0.95) : 0)) * 11; const heap = (x, y, w, H, seed) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.4, y - H * 0.8, x, y - H); g.quadraticCurveTo(x + w * 0.4, y - H * 0.8, x + w, y); g.closePath(); fill('#a8823c'); ink(GOLD, 1, 1.3); for (let n = 0; n < 60; n++) { const u = RND[n + seed] * 2 - 1, v = RND[n + seed + 60] * (1 - Math.abs(u)) ** 0.9; ell(x + u * w * 0.92, y - 2 - v * H * 0.86, 2.2, 1.3, u + n); fill(n % 2 ? '#e8c878' : '#c89a48'); } };
      glow(270, 200, 130, GOLD, 0.2 + 0.1 * done); heap(270, 254, 96, h, 0); for (const [x, z] of [[44, 58], [92, 48]]) pot(x, 254, z); heap(92, 210, 10, 5, 200);
      const k = s < 6.4 ? c : 0, up = Math.sin(Math.PI * cl(k / 0.62)), px = s < 6.4 ? (k < 0.62 ? lerp(104, 236, k / 0.62) : lerp(236, 104, (k - 0.62) / 0.38)) : 158, py = s < 6.4 ? lerp(204, 252 - h - 24, cl(k / 0.62)) - up * 24 : 236, tl = s < 6.4 ? ramp(k, 0.5, 0.62) * (1 - ramp(k, 0.85, 1)) * 1.6 : 0; if (tl > 0.4) for (let n = 0; n < 16; n++) { const q = (now * 1.6 + RND[n]) % 1; ell(px + 18 + RND[n + 20] * 8, py + 6 + q * 26, 2.2, 1.3, n); fill('#e8c878'); }
      at(px, py, tl, () => { g.beginPath(); g.moveTo(-20, -13); g.bezierCurveTo(-19, 4, -9, 11, 0, 11); g.bezierCurveTo(9, 11, 19, 4, 20, -13); g.closePath(); fill('#7a4a36'); ink(CLAY, 1, 1.4); g.beginPath(); g.moveTo(-18.6, -5); g.quadraticCurveTo(0, 0, 18.6, -5); ink(CLAY, 0.7, 1); if (tl < 0.4 && s < 6.4 && k < 0.62) { ell(0, -14, 18, 5.4); fill('#d8b060'); ink(GOLD, 1, 1); } else { ell(0, -13, 20, 4.4); fill('#2a1a16'); ink(CLAY, 1, 1); } }); stu(158, 256, 9, 1, ramp(s, 4, 7));
    },
    // 最后的声音越来越稀，停了；安静里只有光
    hush({ s, now }) {
      go(now); const k = ramp(s, 0.2, 5); night(206, '#1a2c38'); glow(200, 120, 300, GOLD, 0.5 * k); mat(200, 252, 24); for (let n = 0; n < 200; n++) { if (RND[n + 300] < k * 1.05) continue; const t = Math.PI * (1 + RND[n]), v = (RND[n + 100] + now * 0.1) % 1, d = 20 + v * 190; ell(200 + Math.cos(t) * d * 1.2, 232 + Math.sin(t) * d, 1.8, 1.8); fill(`rgba(${GOLD},${0.95 * Math.sin(Math.PI * v)})`); } guru(200, 236, 9); me(200, 104, 1.5, k); for (const x of [70, 116, 284, 330]) { mat(x, 252, 16); stu(x, 240, 7, 1, 0.8 * k); }
    },
    // 人走进那团金光，分不出两个
    enter({ s, now }) {
      go(now); night(214, '#1a2c38'); const k = ramp(s, 0.3, 5.2), m = ramp(s, 4.4, 7), P = [[40, 262], [120, 240], [170, 200], [206, 128]]; road([[40, 268], [120, 246], [184, 222], [204, 214]], 26, 10, '#4e463e'); me(206, 116, 1.6 + 1.1 * m); glow(206, 116, 330, GOLD, 0.5 * m); const [x, y] = along(P, k); steps([[40, 268], [120, 246], [184, 222]], 0, Math.min(1, k * 1.4), 0.7); if (m < 1) stu(x, y, 10, 1 - m, 0.3 + 0.7 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
