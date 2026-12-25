// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 7 章故事版的画面：进方舟、深渊裂开、天闸打开、四十天的雨、水高过山、只留下方舟里的。
// 光的说法（全书一致，见 genesis-kit.js）：上帝 = 没有轮廓的金光；人 = 金色光点，挪亚大一点、带光圈；变坏了的那一代 = 红光；动物用蓝白线。
// 天和地照第 1 章那幅图画：天是一层硬顶，顶的上面和地的下面都有水；这一章两处的水合到一处。
// 死了的不画倒下的样子：人的光只剩一圈，动物淡下去；「抹掉」照第 6 章的画法，一道道擦过去。经文没写闪电和风，所以只有雨和水。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { RED, arks, props } from '../genesis-kit.js';

export const BEATS = [
  { at: '在我面前是义人', set: 'call', dur: 6.5, p: { on: 1 } },
  { at: '每样带七对，公的和母的', set: 'count', dur: 6.5, p: { seven: 1 } },
  { at: '每样带一对', set: 'count', dur: 5.5, p: { seven: 1, one: 1, zoom: 1.7, zx: 322, zy: 220 } },
  { at: '天上的飞鸟也要', set: 'count', dur: 6, p: { seven: 1, one: 1, birds: 1 } },
  { at: '再过七天', set: 'week', dur: 6.5, p: { show: 1 } },
  { at: '吩咐他的一切做了', set: 'lead', dur: 7, p: { go: 1 } },
  { at: '挪亚六百岁', set: 'age', dur: 7.5, p: {} },
  { at: '躲避洪水', set: 'board', dur: 6.5, p: { fam: 1 } },
  { at: '都是一对一对', set: 'board', dur: 7, p: { fam: 1, pairs: 1 } },
  { at: '过了那七天', set: 'week', dur: 7.5, p: { show: 1 }, late: 1 },
  { at: '二月十七日', set: 'date', dur: 7.5, p: {} },
  { at: '泉源全都裂开了', set: 'deep', dur: 6.5, p: { burst: 1 } },
  { at: '天上的水闸也打开了', set: 'deep', dur: 7, p: { burst: 1, gates: 1 } },
  { at: '大雨下在地上', set: 'rain', dur: 8, p: {} },
  { at: '闪、含、雅弗', set: 'door', dur: 6.5, p: { fam: 1 } },
  { at: '各照各的种类', set: 'door', dur: 7, p: { fam: 1, kinds: 1 } },
  { at: '凡有血肉、有生命气息的', set: 'door', dur: 7, p: { fam: 1, kinds: 1, pairs: 1 } },
  { at: '把门关上了', set: 'door', dur: 7, p: { fam: 1, kinds: 1, pairs: 1, shut: 1 } },
  { at: '离地升高了', set: 'lift', dur: 7.5, p: { up: 1 } },
  { at: '在水面上漂着', set: 'float', dur: 7, p: { go: 1 } },
  { at: '所有的高山', set: 'peaks', dur: 8, p: { rise: 1 } },
  { at: '十五肘', set: 'fifteen', dur: 7.5, p: {} },
  { at: '飞鸟、牲畜、野兽', set: 'under', dur: 8, p: { dead: 1 } },
  { at: '鼻孔里', set: 'under', dur: 7, p: { dead: 1, breath: 1 } },
  { at: '从人到牲畜', set: 'under', dur: 8, p: { dead: 1, breath: 1, wipe: 1 } },
  { at: '只留下挪亚', set: 'left', dur: 7, p: { on: 1 } },
  { at: '一百五十天', set: 'left', dur: 7.5, p: { on: 1, days: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = {
  call: { on: 0 }, count: { seven: 0, one: 0, birds: 0, ...FULL }, week: { show: 0 }, lead: { go: 0 }, age: { x: 0 }, board: { fam: 0, pairs: 0 }, date: { x: 0 }, deep: { burst: 0, gates: 0 }, rain: { x: 0 },
  door: { fam: 0, kinds: 0, pairs: 0, shut: 0 }, lift: { up: 0 }, float: { go: 0 }, peaks: { rise: 0 }, fifteen: { x: 0 }, under: { dead: 0, breath: 0, wipe: 0 }, left: { on: 0, days: 0 },
};

const ROW = (() => { const q = seeded(907), out = []; for (let x = L + 12; x < R; x += 22 + q() * 16) out.push({ x, y: q() * 22, t: q() * 9, r: 2.2 + q() * 1.4 }); return out; })();
const TREES = [[-330, 196, 1.5], [-236, 222, 1.9], [-128, 192, 1.5], [-40, 210, 1.7], [428, 186, 1.3], [496, 224, 1.9], [584, 194, 1.5], [704, 214, 1.8]];
// 高山：[中间, 半宽, 高]
const MOUNTS = [[214, 150, 170], [84, 120, 118], [338, 124, 140], [-150, 160, 150], [-330, 140, 118], [520, 160, 162], [712, 140, 126]];
const RIDGE = MOUNTS.map(([x, w, h]) => { const q = seeded(Math.round(x + 900)), N = 12, pts = [[-1, 0]]; for (let n = 1; n < N; n++) { const u = n / N, e = 1 - Math.abs(u * 2 - 1); pts.push([u * 2 - 1 + (q() - 0.5) * 0.07, e ** 1.15 * (0.9 + q() * 0.14)]); } pts.push([1, 0]); return pts; });
// 走进方舟的那条路：从左下走到跳板脚下，再上到门口
const WAY = [[-150, 270], [60, 262], [200, 246], [250, 224], [228, 194]];
const WLEN = WAY.slice(1).map((b, n) => Math.hypot(b[0] - WAY[n][0], b[1] - WAY[n][1])), WSUM = WLEN.reduce((a, b) => a + b, 0);
const way = (q) => { let d = cl(q) * WSUM; for (let n = 0; n < WLEN.length; n++) { if (d <= WLEN[n] || n === WLEN.length - 1) { const k = Math.min(1, d / WLEN[n]); return [lerp(WAY[n][0], WAY[n + 1][0], k), lerp(WAY[n][1], WAY[n + 1][1], k)]; } d -= WLEN[n]; } return WAY.at(-1); };

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, clouds, ell, fill, foam, hills, ink, light, path, ring, sea, seg, voice, water } = K;
  const { air, beetle, bird, deer, garden, ground, haze, lion, lizard, ox, person, plant, sheep, snake, stork } = props(K);
  const { tevah, box } = arks(K);
  const see = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const quad = (pts, c) => { path(pts); g.closePath(); if (c) fill(c); };
  /** 上帝：没有样子、没有圆面的一团金光 */
  const glory = (x, y, k, now, r = 100) => { if (k <= 0.01) return; haze(x, y, r * 2.7, r * 1.3, 1.5 * k); haze(x, y, r * 0.9, r * 0.6, 1.5 * k, '255,240,204'); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, q = r * 0.34 + 4 * Math.sin(now + n * 1.7), b = r * (n % 2 ? 0.78 : 1.04) + 4 * Math.sin(now * 0.8 + n); seg(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, x + Math.cos(a) * b, y + Math.sin(a) * b * 0.8, '255,232,176', 0.5 * k, 0.9); } };
  /** 雨：一道道斜线，只画看得见的那一段 */
  const rain = (now, a, half, heavy = 1) => { if (a <= 0.01) return; const x0 = Math.max(L, 200 - half - 30), w = Math.min(R, 200 + half + 30) - x0, N = Math.round((w / 400) * 64 * heavy); g.beginPath(); for (let n = 0; n < N; n++) { const x = x0 + ((n * 0.6180339) % 1) * w, sp = 230 + (n % 5) * 34, y = ((n * 37.7 + now * sp) % 390) - 95, len = 10 + (n % 3) * 4; g.moveTo(x, y); g.lineTo(x - len * 0.28, y + len); } ink(LAMP, 0.5 * a, 0.8); };
  /** 近看的方舟挪到别处、缩小：原来 (200, 216) 那一点放到 (x, y) */
  const ark3 = (x, y, k, o) => at(x, y, 0, () => { g.scale(k, k); g.translate(-200, -216); tevah(o); });
  /** 一对：后面那只小一点、退半步 */
  const two = (f, x, y, k, t) => { f(x - 27 * (k / 0.5), y - 5, k * 0.92, t + 1.4); f(x, y, k, t); };
  const lionf = (now) => (x, y, k) => lion(x, y, k, now);
  const grove = (now) => TREES.forEach(([x, y, k], n) => plant('round', x, y, k, now, n));
  /** 一座山：base 山脚，k 缩放；only 只描轮廓（水底下的） */
  const mount = (n, base, k = 1, a = 1, only = false) => { const [x, w, h] = MOUNTS[n], pts = RIDGE[n].map(([u, e]) => [200 + (x - 200) * k + u * w * k, base - e * h * k]); path(pts); if (!only) { g.lineTo(pts.at(-1)[0], base + 400); g.lineTo(pts[0][0], base + 400); g.closePath(); fill(a < 0.9 ? '#131d39' : '#16213f'); path(pts); } ink(LAMP, (only ? 0.3 : 0.85) * a, only ? 0.9 : 1.3); for (let m = 6; m < pts.length - 1; m++) { const [px, py] = pts[m]; seg(px, py + 2, px - w * k * 0.1, py + h * k * 0.16, PALE, (only ? 0.14 : 0.32) * a, 0.6); seg(px - 4 * k, py + 6 * k, px - w * k * 0.13, py + h * k * 0.26, PALE, (only ? 0.1 : 0.2) * a, 0.6); } };
  const range = (base, k, a, only) => MOUNTS.forEach((m, n) => mount(n, base, k, a, only));
  /** 从水底下看：y 是水面，往下越来越暗 */
  const undersea = (y, now) => { const q = g.createLinearGradient(0, y, 0, y + 240); q.addColorStop(0, '#1d3866'); q.addColorStop(1, '#0c1630'); g.fillStyle = q; g.fillRect(L - 300, y, R - L + 600, 900); for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, y + n * 3.2 + Math.sin(x * 0.04 + now * 0.9 + n * 1.3) * 1.6]); path(pts); ink(LAMP, n ? 0.34 - n * 0.07 : 0.95, n ? 0.7 : 1.4); } for (let n = 0; n < 16; n++) { const x = L + ((n * 0.6180339) % 1) * (R - L), yy = y + 26 + ((n * 53) % 150); seg(x + Math.sin(now * 0.4 + n) * 6, yy, x + 34 + Math.sin(now * 0.4 + n) * 6, yy, PALE, 0.13, 0.6); } };
  /** 月相：f 从 0 新月到 0.5 满月再到 1 */
  const phase = (x, y, r, f, a = 1) => { ell(x, y, r, r); fill('#141f3b'); ink(PALE, 0.3 + 0.3 * a, 0.7); const w = Math.cos(f * TAU), d = f < 0.5 ? 1 : -1; if (f < 0.02 || f > 0.98) return; g.beginPath(); for (let n = 0; n <= 14; n++) { const t = -Math.PI / 2 + (n / 14) * Math.PI; g.lineTo(x + d * Math.cos(t) * r, y + Math.sin(t) * r); } for (let n = 14; n >= 0; n--) { const t = -Math.PI / 2 + (n / 14) * Math.PI; g.lineTo(x + d * w * Math.cos(t) * r, y + Math.sin(t) * r); } g.closePath(); fill(`rgba(240,220,166,${a})`); };
  /** 一格一格的数：n 格里亮了 lit 格 */
  const tally = (n, lit, pos, len = 7, tall = 12) => { for (const on of [0, 1]) { g.beginPath(); for (let i = 0; i < n; i++) { if ((i < lit) !== !!on) continue; const [x, y] = pos(i), h = i % 10 === 0 ? tall : len; g.moveTo(x, y); g.lineTo(x, y - h); } ink(on ? GOLD : PALE, on ? 0.95 : 0.24, on ? 1.2 : 0.7); } };
  const cloudlet = (x, y, a) => see(a, () => { for (const [dx, dy, r] of [[-17, 4, 12], [16, 5, 11], [0, 0, 16]]) { ell(x + dx, y + dy, r, r * 0.6); fill('#0e1730'); ell(x + dx, y + dy, r, r * 0.6, 0, 0.1, Math.PI - 0.1); ink(PALE, 0.65, 1); ell(x + dx, y + dy + 2, r * 0.7, r * 0.42, 0, 0.3, Math.PI - 0.5); ink(PALE, 0.26, 0.6); } });

  return {
    call({ now, p }) {
      // 声音从上面落到挪亚这里；他一家在身边，一串光点指向开着门的方舟。远处是这一代别的人（红光）
      const k = p.on; air(0.16, 220); glory(150, 40, 0.35 + 0.65 * k, now, 76); hills(206, L, R, 0.7); ground(206, '#1a2036');
      for (const o of ROW) light(o.x, 209 + o.y * 0.3, o.r * 0.75, RED, 0.6);
      ark3(282, 238, 0.56, { open: 1, door: 1 });
      for (let i = 1; i < 8; i++) light(134 - i * 15, 248 + Math.sin(i * 2.3) * 5, i < 4 ? 3.8 : i === 4 ? 4.2 : 3.3, GOLD, 0.95);
      for (let n = 0; n < 12; n++) { const q = n / 11, a = ease(cl(k * 2.6 - 1 - q)); if (a > 0.01) { ell(lerp(168, 306, q), 244 + Math.sin(q * Math.PI) * 9, 1.7, 1.2); fill(`rgba(255,226,158,${0.85 * a})`); } }
      voice(150, 196, k); haze(150, 240, 60, 36, 0.4 + 0.5 * k); person(150, 240, now, 1, 6, 0.4 + 0.6 * k);
    },
    count({ now, p }) {
      // 数一数：左边七对（洁净的，画成羊），右边只有一对（不洁净的，画成狮子）；后来天上飞来七对鸟。上面的短线是对数
      zoomIn(p);
      air(0.42, 180); hills(140, L, R, 0.8); ground(140, '#1e2a44'); garden(140, 150, 1, now, (x) => x > -16 && x < 416, 0.5);
      const marks = (x, y, n, k) => { for (let i = 0; i < n; i++) { const a = ease(cl(k * (n > 1 ? 2.2 : 1.4) - i * 0.17)); if (a > 0.01) seg(x + (i - (n - 1) / 2) * 9, y, x + (i - (n - 1) / 2) * 9, y - 10 * a, '255,226,158', a, 2); } };
      [[58, 198], [126, 198], [194, 198], [262, 198], [92, 244], [160, 244], [228, 244]].forEach(([x, y], i) => { const a = ease(cl(p.seven * 2.2 - i * 0.17)); see(a, () => two(sheep, x - (1 - a) * 130, y, 0.42, a < 0.99 ? now * 4 : 0.6 + i)); });
      marks(160, 168, 7, p.seven);
      if (p.one > 0.01) { for (let y = 168; y < 262; y += 7) seg(288, y, 288, y + 3, PALE, 0.5 * p.one, 0.9); const a = ease(cl(p.one * 1.4)); see(a, () => { const lx = 366 + (1 - a) * 110; lion(lx - 44, 234, 0.3, now + 1.4); lion(lx, 242, 0.33, now); }); marks(346, 190, 1, p.one); }
      if (p.birds > 0.01) { for (let n = 0; n < 7; n++) { const a = ease(cl(p.birds * 2.2 - n * 0.17)), x = 50 + n * 51 - (1 - a) * 170, y = 96 + (n % 2) * 24 - (n % 3) * 4; see(a, () => { bird(x - 17, y + 9, 0.7, now * 5 + n + 2); bird(x, y, 0.8, now * 5 + n); }); } marks(200, 62, 7, p.birds); }
      g.restore();
    },
    week({ s, now, p, B, half }) {
      // 七天：天上七个圈。头一回只是说「再过七天」，圈是空的，后面跟着还没来的雨；第二回七个圈一个个亮满，雨来了，水漫到地上
      const late = !!B.late, k = late ? 1 : p.show, full = late ? ramp(s, 0.5, 4.4) * 7 : 0, wet = late ? ramp(s, 4.2, 7) : 0;
      air(lerp(0.3, 0.16, wet), 200);
      for (let n = 0; n < 7; n++) { const x = 58 + n * 37, y = 92 - Math.sin((n / 6) * Math.PI) * 24, a = ease(cl(k * 2.4 - n * 0.2)), f = cl(full - n); if (n < 6) for (let m = 1; m < 4; m++) { const x1 = 58 + (n + m / 4) * 37, y1 = 92 - Math.sin(((n + m / 4) / 6) * Math.PI) * 24; ell(x1, y1, 0.9, 0.9); fill(`rgba(${PALE},${0.5 * a})`); } ring(x, y, 10, GOLD, 0.95 * a, 1.3); if (f > 0.01) { haze(x, y, 26 * f, 26 * f, 0.7 * f); ell(x, y, 7.4 * f, 7.4 * f); fill('#ffe29e'); } }
      { const a = late ? 0.55 + 0.45 * wet : 0.6 * ease(cl(k * 2.4 - 1.3)); cloudlet(336, 84, a); for (let n = 0; n < 7; n++) { const t = (now * 0.9 + n * 0.37) % 1, x = 318 + n * 6.2; seg(x - t * 5, 96 + t * 34, x - t * 5 - 2.4, 104 + t * 34, LAMP, a * 0.8 * Math.sin(Math.PI * t), 0.9); } }
      hills(196, L, R, 0.7); ground(196, '#1a2540'); grove(now);
      box(200, 242, 200, { door: late ? 0 : 1 }); if (!late) person(72, 250, now, 1, 5.4);
      if (wet > 0.01) { rain(now, wet, half); water(0, 6, 0.1, lerp(330, 246, wet)); }
    },
    lead({ now, p }) {
      // 照着做：挪亚的光走在前头，一对一对跟在后面，往方舟去
      const road = (x) => 216 - 9 * Math.sin((x - 40) * 0.012), x = lerp(-30, 214, p.go), go = p.go < 0.985, t = go ? now * 4 : 0.6;
      air(0.44, 190); hills(150, L, R, 0.8); ground(150, '#22304a'); garden(150, 120, 1, now, (px, u) => Math.abs(153 + 120 * u ** 1.2 - road(px)) < 30 || (px > 236 && px < 420 && u < 0.6), 0.6);
      ark3(322, 200, 0.4, { open: 1, door: 1 });
      for (const d of [-10, 11]) { const pts = []; for (let px = L; px <= R; px += 12) pts.push([px, road(px) + d]); path(pts); ink(PALE, 0.34, 0.8); }
      for (let px = L; px < x - 8; px += 13) { ell(px, road(px) + 1 + Math.sin(px) * 2, 1.5, 1); fill(`rgba(${GOLD},0.5)`); }
      [[deer, 262, 0.42], [ox, 196, 0.38], [lionf(now), 128, 0.32], [sheep, 62, 0.5]].forEach(([f, d, k], n) => two(f, x - d, road(x - d) + 6, k, t + n));
      two(sheep, x - 318, road(x - 318) + 6, 0.5, t + 2); two(ox, x - 390, road(x - 390) + 6, 0.38, t + 3);
      [[70, 118], [168, 96], [282, 124]].forEach(([d, y], n) => { bird(x - d - 16, y + 9, 0.7, now * 5 + n + 2); bird(x - d, y, 0.8, now * 5 + n); });
      haze(x, road(x) - 3, 44, 30, 0.7); person(x, road(x) - 3, now, 1, 5.8);
    },
    age({ s, now }) {
      // 六百岁：六排，一排一百格，一格格数满；数到头，水漫上来
      air(0.2, 250); hills(246, L, R, 0.6); ground(246, '#141d38'); for (const o of ROW) if (Math.abs(o.x - 200) > 70) light(o.x, 256 + o.y * 0.6, o.r * 0.8, RED, 0.5);
      const n = ramp(s, 0.4, 5.4) * 600, pos = (i) => [51.5 + (i % 100) * 3, 74 + Math.floor(i / 100) * 24];
      tally(600, n, pos, 8, 14);
      if (n > 0.5 && n < 599.5) { const [x, y] = pos(Math.floor(n)); light(x, y - 5, 2.6, GOLD, 1); }
      for (let r = 0; r < 6; r++) if (n >= (r + 1) * 100) { ell(360, 68 + r * 24, 2.4, 2.4); fill('#ffe29e'); }
      haze(200, 226, 70, 44, 0.7); person(200, 228, now, 1, 6.2);
      const w = ramp(s, 5.4, 7.2); if (w > 0.01) water(0, 4, 0.1, lerp(330, 262, w));
    },
    board({ now, p }) {
      // 方舟的门开着，搭了跳板。先是一家八口排着上去，然后一对一对的活物跟着进去；挪亚的光留在门口
      air(0.3, 170); hills(150, L, R, 0.8); ground(150, '#1e2a44'); grove(now);
      tevah({ open: 1, door: 1 });
      for (let n = 0; n < 16; n++) { const [x, y] = way(0.18 + n * 0.05); ell(x, y + 5, 1.3, 0.9); fill(`rgba(${PALE},0.3)`); }
      // 活物：门口近的先画
      const pair = [[sheep, 0.5], [ox, 0.42], [lionf(now), 0.36], [deer, 0.44], [sheep, 0.5], [ox, 0.42]];
      pair.forEach(([f, k], j) => { const a = ease(cl(p.pairs * 1.7 - 0.2 - j * 0.07)); if (a <= 0.01) return; const q = (0.86 - j * 0.155) * a, [x, y] = way(q), z = lerp(1, 0.56, cl((q - 0.3) / 0.6)); two(f, x, y + 7 * z, k * z, a < 0.99 ? now * 4 + j : 0.6 + j); });
      if (p.pairs > 0.01) { [[176, 112, 0], [108, 92, 0.25], [40, 122, 0.5]].forEach(([x, y, d], n) => { const a = ease(cl(p.pairs * 1.8 - 0.3 - d)); see(a, () => { bird(x - 16 - (1 - a) * 150, y + 9, 0.7, now * 5 + n + 2); bird(x - (1 - a) * 150, y, 0.8, now * 5 + n); }); }); const a = ease(cl(p.pairs * 1.8 - 0.5)); see(a, () => { lizard(150 - (1 - a) * 120, 266, 0.4, now); lizard(128 - (1 - a) * 120, 276, 0.36, now + 2); }); }
      // 一家八口
      for (let i = 7; i >= 0; i--) { const a = ease(cl(p.fam * 1.5 - i * 0.05)), t = i ? ease(cl(p.pairs * 3.4 - (7 - i) * 0.12)) : 0, q = lerp((0.975 - i * 0.052) * a, 1, t), [x, y] = way(q), r = i ? (i < 4 ? 3.8 : i === 4 ? 4.2 : 3.3) : 5.2, al = 1 - ramp(t, 0.6, 1); if (i) light(x, y - 2, r, GOLD, al); else { haze(x, y - 2, 30, 22, 0.6); person(x, y - 2, now, 1, r, 1); } }
    },
    date({ s, now }) {
      // 二月十七日：两排月亮的圆缺，一排是一个月；第一排过完了，第二排数到第十七天。底下方舟立着，地上已经有水
      air(0.14, 230); const n = ramp(s, 0.6, 5.4) * 17;
      for (let m = 0; m < 2; m++) for (let d = 0; d < 30; d++) { const x = 40.5 + d * 11, y = 84 + m * 34, on = m === 0 || d < n; phase(x, y, 4.2, (d + 0.5) / 30, on ? (m ? 1 : 0.6) : 0.12); }
      seg(36, 102, 364, 102, PALE, 0.22, 0.6);
      if (n > 0.5) { const d = Math.min(16, Math.floor(n - 0.001)), x = 40.5 + d * 11; ring(x, 118, 7.6, GOLD, 0.95, 1.4); if (n >= 16.99) { haze(x, 118, 30, 30, 0.8); seg(x, 128, x, 196, GOLD, 0.5, 0.8); } }
      hills(206, L, R, 0.6); ground(206, '#161f38'); grove(now); box(200, 246, 200, { door: 0 }); water(0, 6, 0.1, 250);
    },
    deep({ now, p }) {
      // 世界的剖面（照第 1 章）：一层硬顶扣着地，顶上面有水，地底下有水。先是地下的泉源裂开往上喷，再是顶上的格子窗打开往下倒
      const CX = 200, BASE = 178, RX = 172, RY = 124, SLAB = 22, b = p.burst, o = p.gates, lvl = 3 * b + 5 * o;
      g.fillStyle = '#14264a'; g.fillRect(L - 300, -500, R - L + 600, 1300); { const q = g.createLinearGradient(0, -90, 0, 210); q.addColorStop(0, 'rgba(9,16,36,0.75)'); q.addColorStop(1, 'rgba(9,16,36,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, 760); }
      for (let n = 0; n < 24; n++) { const pts = [], y = BASE - 8 - n * 12; for (let x = L; x <= R; x += 7) pts.push([x, y + Math.sin(x * 0.05 + now * 0.9 + n * 1.3) * 1.4]); path(pts); ink(LAMP, 0.4, 0.8); }
      // 顶里面的天和地
      g.save(); g.beginPath(); g.ellipse(CX, BASE, RX, RY, 0, Math.PI, TAU); g.closePath(); g.clip(); air(0.26, 210); hills(BASE, 30, 370, 0.6);
      // 天上的水从窗口倒下来
      const GATES = [1.2, 1.38, 1.62, 1.8].map((t) => [CX + Math.cos(t * Math.PI) * RX, BASE + Math.sin(t * Math.PI) * RY, t * Math.PI + Math.PI / 2]);
      if (o > 0.01) for (const [x, y] of GATES) { const end = lerp(y, BASE - lvl, cl(o * 1.7)); for (const d of [-5, -1.5, 2, 5.5]) { const pts = []; for (let yy = y + 2; yy <= end; yy += 5) pts.push([x + d + Math.sin(yy * 0.09 + now * 3 + d) * 1.2, yy]); if (pts.length > 1) { path(pts); ink(LAMP, 0.75 * cl(o * 3), 1.1); } } for (let m = 0; m < 6; m++) { const t = (now * 0.9 + m / 6) % 1, yy = lerp(y, BASE - lvl, t); if (yy < end) { ell(x + Math.sin(m * 3) * 4, yy, 1.6, 3); fill('rgba(232,240,255,0.9)'); } } if (o > 0.6) for (let m = 0; m < 3; m++) { const t = (now * 0.7 + m / 3) % 1; g.beginPath(); g.ellipse(x, BASE - lvl, 6 + t * 16, 1.5 + t * 3, 0, Math.PI, TAU); ink(LAMP, 0.7 * (1 - t), 0.9); } }
      g.restore();
      // 地：一层土；底下是大深渊
      g.fillStyle = '#3a3430'; g.fillRect(28, BASE, 344, SLAB); for (let n = 1; n < 4; n++) seg(30, BASE + n * 5.5, 370, BASE + n * 5.5, '232,206,160', 0.2, 0.6);
      { const q = g.createLinearGradient(0, BASE + SLAB, 0, 330); q.addColorStop(0, '#24457a'); q.addColorStop(1, '#12203f'); g.fillStyle = q; g.fillRect(28, BASE + SLAB, 344, 700); g.fillStyle = q; g.fillRect(L - 300, BASE, 328 - L, 700); g.fillRect(372, BASE, R + 300, 700); }
      for (let n = 0; n < 9; n++) { const pts = [], y = BASE + 4 + n * 11; for (let x = L; x <= R; x += 7) { if (y < BASE + SLAB + 2 && x > 22 && x < 378) { if (pts.length > 1) { path(pts); ink(LAMP, 0.4 - n * 0.025, 0.8); } pts.length = 0; continue; } pts.push([x, y + Math.sin(x * 0.05 + now * 0.9 + n * 1.6) * 1.3]); } if (pts.length > 1) { path(pts); ink(LAMP, 0.4 - n * 0.025, 0.8); } }
      // 泉源：土层裂开，水柱往上喷，落回地上
      if (b > 0.01) for (const x of [46, 100, 300, 354]) { quad([[x - 1 - 4 * b, BASE + SLAB], [x - 3 * b, BASE + 12], [x - 1 - 3 * b, BASE], [x + 1 + 3 * b, BASE], [x + 3.5 * b, BASE + 9], [x + 1 + 4 * b, BASE + SLAB]], '#24457a'); ink(LAMP, 0.8 * b, 0.9); const H = Math.min(58, Math.sqrt(1 - ((x - CX) / RX) ** 2) * RY - 14); for (let j = -2; j <= 2; j++) { const h = (H - Math.abs(j) * 8) * b, pts = []; for (let t = 0; t <= 1.001; t += 0.06) pts.push([x + j * 11 * t, BASE - lvl * t - h * 4 * t * (1 - t)]); path(pts); ink(LAMP, 0.85 * cl(b * 2), j ? 1 : 1.6); for (let m = 0; m < 3; m++) { const t = (now * 0.7 + m / 3 + j * 0.13 + 1) % 1; ell(x + j * 11 * t, BASE - lvl * t - h * 4 * t * (1 - t), 1.5, 1.5); fill(`rgba(232,240,255,${0.95 * cl(b * 2)})`); } } }
      seg(28, BASE, 372, BASE, '232,206,160', 0.95, 1.3);
      if (lvl > 0.1) { g.fillStyle = 'rgba(40,78,138,0.85)'; g.fillRect(30, BASE - lvl, 340, lvl); const pts = []; for (let x = 30; x <= 370; x += 6) pts.push([x, BASE - lvl + Math.sin(x * 0.11 + now * 1.4) * 0.8]); path(pts); ink(LAMP, 0.9, 1); }
      box(200, BASE - lvl * 0.3, 92, { door: 0 });
      // 穹苍：一层硬顶，有厚度，有一块块接缝；上面四扇格子窗
      for (const [m, a, w] of [[0, 1, 2], [7, 0.9, 1.2]]) { g.beginPath(); g.ellipse(CX, BASE, RX + m, RY + m, 0, Math.PI, TAU); ink(GOLD, a, w); } for (let n = 1; n < 40; n++) { const t = Math.PI + (n / 40) * Math.PI; seg(CX + Math.cos(t) * RX, BASE + Math.sin(t) * RY, CX + Math.cos(t) * (RX + 7), BASE + Math.sin(t) * (RY + 7), GOLD, 0.7, 0.8); }
      for (const [x, y, rot] of GATES) at(x, y, rot, () => { const e = ease(cl(o * 2.4)); g.beginPath(); g.rect(-12, -7.5, 24, 12); fill(e > 0.02 ? '#3a64a8' : '#141f3b'); ink(GOLD, 1, 1.3); for (const d of [-1, 1]) { const x0 = d < 0 ? -12 - 9 * e : 9 * e; g.beginPath(); g.rect(x0, -7.5, 12, 12); fill('#1b2748'); ink(GOLD, 1, 1.1); for (let m = 1; m < 3; m++) { seg(x0 + m * 4, -7.5, x0 + m * 4, 4.5, GOLD, 0.8, 0.7); seg(x0, -7.5 + m * 4, x0 + 12, -7.5 + m * 4, GOLD, 0.8, 0.7); } } });
    },
    rain({ s, now, half }) {
      // 四十天四十夜：上面一排四十个白天（金点）、一排四十个夜晚（淡蓝点），一对对数过去；雨一直下，水慢慢高起来
      air(0.12, 230); const n = ramp(s, 0.6, 6.8) * 40, k = ramp(s, 0.6, 7.4);
      range(214, 0.62, 0.5); hills(206, L, R, 0.6); ground(206, '#161f38'); grove(now);
      clouds(0.9);
      for (let i = 0; i < 40; i++) { const x = 44 + i * 8, on = i < n; ell(x, 62, 2.3, 2.3); fill(on ? '#ffe29e' : `rgba(${PALE},0.2)`); ell(x, 71, 2.3, 2.3); fill(on ? 'rgba(170,196,246,0.95)' : `rgba(${PALE},0.2)`); if (i % 10 === 9 && i < 39) seg(x + 4, 57, x + 4, 76, PALE, 0.3, 0.6); }
      if (n > 0.3 && n < 39.7) ring(44 + Math.floor(n) * 8, 66.5, 7.5, GOLD, 0.9, 1);
      box(200, 244, 210, { door: 0 }); rain(now, 1, half, 1.5); water(0, 6, 0.14, lerp(262, 249, k));
    },
    door({ now, p, half }) {
      // 方舟侧面的门，近看：先是一家八口，再是各样的活物，一对一对进去；最后挪亚进去，门从外面被一团光关上。雨一直下
      const DX = 236, DY = 166, IN = [DX + 30, DY - 6], sh = p.shut, close = ease(cl(sh * 2.6 - 1.3));
      g.fillStyle = '#0d1220'; g.fillRect(L - 300, -500, R - L + 600, 500 + DY);
      for (let y = DY - 285, m = 0; y < DY; y += 15, m++) { seg(L, y, R, y, m % 3 ? PALE : LAMP, m % 3 ? 0.3 : 0.46, 0.7); for (let x = L + (m % 2) * 45; x < R; x += 90) { seg(x, y, x, y + 15, PALE, 0.28, 0.6); ell(x + 4, y + 7.5, 0.8, 0.8); fill(`rgba(${GOLD},0.6)`); } }
      ground(DY, '#1a2540'); seg(L, DY, R, DY, GOLD, 0.8, 1.4);
      for (const [x, y, w] of [[60, 214, 30], [150, 272, 40], [330, 232, 34], [-140, 240, 40], [520, 226, 36], [660, 262, 40]]) { ell(x, y, w, w * 0.2); fill('rgba(40,78,138,0.5)'); ell(x, y, w * (0.5 + 0.4 * ((now * 0.5 + x) % 1)), w * 0.2 * (0.5 + 0.4 * ((now * 0.5 + x) % 1))); ink(LAMP, 0.35, 0.7); }
      const inside = 0.35 + 0.65 * cl(p.kinds * 0.4 + p.pairs * 0.6);
      { const q = g.createLinearGradient(0, DY - 94, 0, DY); q.addColorStop(0, '#0a0c14'); q.addColorStop(1, `rgba(120,86,40,${inside})`); g.fillStyle = '#05070e'; g.fillRect(DX, DY - 94, 60, 94); g.fillStyle = q; g.fillRect(DX, DY - 94, 60, 94); }
      haze(DX + 30, DY - 14, 44, 30, 0.8 * inside); g.beginPath(); g.rect(DX - 6, DY - 102, 72, 8); fill('#1a2036'); ink(GOLD, 0.9, 1.1);
      // 进去了的：门里的小光点（人）和淡蓝点（活物）
      const famIn = (i) => (i ? ease(cl(p.kinds * 3 - (i - 1) * 0.16)) : ease(cl(sh * 2.6)));
      for (let i = 0; i < 8; i++) { const t = famIn(i); if (t > 0.5) light(DX + 9 + (i % 4) * 14, DY - 66 + Math.floor(i / 4) * 16, 2.1, GOLD, (t - 0.5) * 1.9); }
      // 活物：[画法, 站的地方, 第几批进门, 这一刻最多走到哪]
      const sn = (x, y) => { snake(x - 40, x, y, now); snake(x - 58, x - 22, y + 11, now + 2); };
      const KINDS = [
        [(x, y, t) => two(sheep, x, y, 0.5, t), DX - 36, DY + 72, 0, 1, 1], [(x, y) => { bird(x - 30, y + 14, 0.9, now * 5 + 2); bird(x, y, 0.95, now * 5); }, DX - 54, 104, 0.3, 1, 0],
        [(x, y, t) => two(ox, x, y, 0.4, t), DX - 104, DY + 78, 0.8, 0.82, 1], [(x, y) => { lizard(x - 18, y + 14, 0.4, now + 2); lizard(x, y, 0.44, now); }, DX - 84, DY + 20, 1.2, 0.62, 1],
        [(x, y, t) => two(deer, x, y, 0.44, t), DX - 182, DY + 76, 1.7, 0.5, 1], [(x, y) => { stork(x - 40, y + 20, 0.6, now * 2.4 + 2); stork(x, y, 0.66, now * 2.4); }, DX - 150, 66, 1.6, 0.55, 0],
        [(x, y) => { beetle(x - 20, y + 12, 0.5, now + 1, 0.1); beetle(x, y, 0.54, now, -0.1); }, DX - 140, DY + 16, 2, 0.3, 1], [(x, y) => two(lionf(now), x, y, 0.4, 0), DX - 258, DY + 80, 2.5, 0.2, 1],
        [sn, DX - 300, DY + 32, 2.6, 0.12, 1], [(x, y) => { bird(x - 24, y + 13, 0.9, now * 5 + 1); bird(x, y, 1, now * 5 + 3); }, DX - 300, 104, 2.4, 0.2, 0], [(x, y, t) => two(ox, x, y, 0.46, t), DX - 400, DY + 78, 3, 0.1, 1], [(x, y, t) => two(sheep, x, y, 0.6, t), DX - 500, DY + 74, 3.3, 0.06, 1],
      ];
      let gone = 0;
      const beasts = () => KINDS.forEach(([f, px, py, j, cap, walk], n) => { const a = ease(cl(p.kinds * 2.1 - 0.35 - n * 0.07)), t = Math.max(Math.min(cap, ease(cl(p.pairs * 4.2 - j))), ease(cl(sh * 3.6 - j * 0.18))); if (a <= 0.01) return; if (t > 0.97) { gone++; return; } const x = lerp(px - (1 - a) * 380, IN[0] - 16, t), y = lerp(py, py < DY ? DY - 44 : DY + 36, t), mv = a < 0.99 || (t > 0.01 && t < cap - 0.01) || sh > 0.01; see(1 - ramp(t, 0.8, 0.97), () => f(x, y, walk && mv ? now * 4 + n : 0.6 + n)); });
      // 开着的门板（朝外），最后合上
      const panel = () => { const fx = lerp(DX + 96, DX, close), top = lerp(DY - 86, DY - 94, close), bot = lerp(DY + 6, DY, close); quad([[DX + 60, DY - 94], [fx, top], [fx, bot], [DX + 60, DY]], close > 0.5 ? '#0b0f1a' : '#141a2c'); ink(GOLD, 0.9, 1.2); for (let n = 1; n < 6; n++) seg(DX + 60, DY - 94 + n * 15.6, fx, lerp(top, bot, n / 6), PALE, 0.25, 0.6); if (close > 0.9) for (const x of [DX + 15, DX + 30, DX + 45]) seg(x, DY - 92, x, DY - 2, PALE, 0.18, 0.6); };
      quad([[DX, DY], [DX + 60, DY], [DX + 34, DY + 58], [DX - 46, DY + 58]], '#4a3826'); ink('214,170,110', 1, 1.3); for (let n = 1; n < 7; n++) { const q = n / 7; seg(lerp(DX, DX - 46, q), DY + 58 * q, lerp(DX + 60, DX + 34, q), DY + 58 * q, '214,170,110', 0.55, 0.8); }
      beasts(); for (let n = 0; n < Math.min(gone, 10); n++) light(DX + 7 + (n % 5) * 11.5, DY - 30 + Math.floor(n / 5) * 13, 1.5, LAMP, 0.85 * (1 - close));
      // 一家八口：挪亚站在跳板上头，别的人排在左边；活物来了，他们先进去，挪亚最后
      for (let i = 7; i >= 0; i--) { const a = ease(cl(p.fam * 1.7 - i * 0.09)), t = famIn(i); if (a <= 0.01 || t > 0.99) continue; const px = i ? DX - 30 - (i - 1) * 27 : DX + 10, py = i ? DY + 64 + Math.sin(i * 2.3) * 5 : DY + 30, x = lerp(px - (1 - a) * 340, IN[0], t), y = lerp(py, IN[1], t), r = (i ? (i < 4 ? 4.2 : i === 4 ? 4.6 : 3.6) : 5.6) * lerp(1, 0.6, t); if (i) light(x, y, r, GOLD, 1 - t); else person(x, y, now, 1 - t, r, 1); }
      // 关门的不画样子：门外一团没有轮廓的金光
      if (sh > 0.01) { const k = ease(cl(sh * 2.2 - 0.6)); const gx = DX + 96, gy = DY - 50; haze(gx, gy, 110 * k, 120 * k, 0.9 * k); haze(gx, gy, 44 * k, 54 * k, 0.8 * k, '255,240,204'); for (let n = 0; n < 26; n++) { const a = (n / 26) * TAU, q = 22 + 3 * Math.sin(now + n * 1.7), e = (n % 2 ? 42 : 56) + 3 * Math.sin(now * 0.8 + n); seg(gx + Math.cos(a) * q, gy + Math.sin(a) * q * 1.1, gx + Math.cos(a) * e, gy + Math.sin(a) * e * 1.1, '255,232,176', 0.4 * k, 0.9); } }
      panel(); g.beginPath(); g.rect(DX, DY - 94, 60, 94); ink(GOLD, 1, 1.8);
      rain(now, 0.75 + 0.25 * sh, half, 1 + 0.5 * sh); if (sh > 0.01) water(0, 3, 0.1, lerp(330, 258, ease(sh)));
    },
    lift({ now, p, half }) {
      // 水越涨越多，把方舟从地上托起来：底下那条虚线是原来的地面，一串点是它离地多高
      const up = p.up, base = lerp(262, 136, up), keel = Math.min(236, base + 40 + Math.sin(now * 1.1) * 1.5 * up);
      air(0.12, 200); range(190, 0.62, 0.6); clouds(0.85); hills(186, L, R, 0.7); ground(186, '#161f38'); grove(now);
      water(0, 2, 0.16, base); box(200, keel, 236, { door: 2 }); water(3, 9, 0.16, base);
      see(0.5 * up, () => { for (let x = L; x < R; x += 14) seg(x, 238, x + 7, 238, PALE, 0.8, 1); for (let y = keel + 8; y < 236; y += 8) { ell(200, y, 1.5, 1.5); fill('rgba(255,226,158,0.9)'); } seg(192, 238, 208, 238, GOLD, 1, 1.6); });
      rain(now, 1, half, 1.4);
    },
    float({ now, p, half }) {
      // 水势很大，方舟在水面上漂；远处的高山还露着
      const st = 0.26, x = lerp(96, 268, p.go), y = sea(x, 2, st), rot = Math.atan2(sea(x + 60, 2, st) - sea(x - 60, 2, st), 120) * 0.7;
      air(0.1, 200); range(206, 0.56, 0.55); clouds(0.9);
      water(0, 2, st); for (let n = 1; n < 9; n++) { const wx = x - 110 - n * 15; if (wx > 40) { ell(wx, sea(wx, 2, st) + 3, 2 - n * 0.15, 1); fill(`rgba(${LAMP},${0.6 - n * 0.06})`); } }
      at(x, y + 5, rot, () => box(0, 0, 200, { door: 2 })); water(3, 9, st); foam(4, st); foam(7, st);
      rain(now, 1, half, 1.5);
    },
    peaks({ now, p, half }) {
      // 高山一座座没进水里；水底下还看得见它们的轮廓，方舟漂在上面
      const base = lerp(246, 62, p.rise), ax = 116;
      air(0.1, 200); clouds(0.85); range(262, 1, 1);
      water(0, 1, 0.16, base); box(ax, sea(ax, 1, 0.16, base) + 7, 124, { door: 2 }); water(2, 3, 0.16, base);
      g.save(); g.beginPath(); g.rect(L - 300, base + 34, R - L + 600, 900); g.clip(); range(262, 1, 1, true); g.restore();
      rain(now, 1, half, 1.4);
    },
    fifteen({ s, now, half }) {
      // 近看最高的那个山尖：它在水底下，从山尖到水面一格一肘，数十五格
      const top = 176, sur = 86, n = ramp(s, 0.7, 5.6) * 15, step = (top - sur) / 15;
      air(0.1, 200); clouds(0.85); rain(now, 1, half, 1.3); undersea(sur, now);
      const peak = (x, y, w, a) => { const q = seeded(Math.round(x * 3 + 77)), pts = [[x - w, y + w * 1.05]]; for (let m = 1; m < 12; m++) { const u = m / 12, e = 1 - Math.abs(u * 2 - 1); pts.push([x - w + 2 * w * u + (m === 6 ? 0 : (q() - 0.5) * 12), y + w * 1.05 * (1 - e ** 1.1) + (m === 6 ? 0 : q() * 5)]); } pts.push([x + w, y + w * 1.05]); path(pts); g.lineTo(x + w, 900); g.lineTo(x - w, 900); g.closePath(); fill('#162748'); path(pts); ink(LAMP, 0.6 * a, 1.2); for (let m = 6; m < 12; m++) { const [px, py] = pts[m]; seg(px, py + 3, px - w * 0.16, py + w * 0.2, PALE, 0.22 * a, 0.6); seg(px - 6, py + 12, px - w * 0.2, py + w * 0.32, PALE, 0.14 * a, 0.6); } };
      peak(-190, 232, 150, 0.6); peak(600, 226, 160, 0.6); peak(60, 244, 90, 0.7); peak(352, 238, 96, 0.7); peak(200, top, 132, 1);
      seg(200, top, 200, sur, PALE, 0.4, 0.8);
      for (let i = 0; i <= 15; i++) { const on = i <= n + 0.001 && n > 0.02, y = top - i * step, big = i % 5 === 0; seg(200, y, 200 + (big ? 18 : 11), y, on ? '255,226,158' : PALE, on ? 1 : 0.34, on ? (big ? 2 : 1.4) : 0.8); }
      if (n > 0.02) { seg(200, top, 200, top - n * step, '255,226,158', 1, 2.4); if (n < 15) light(200, top - n * step, 2.6, GOLD, 1); else { seg(186, sur, 226, sur, '255,226,158', 1, 2.2); haze(206, sur, 46, 16, 0.8); } }
      light(200, top, 2.4, GOLD, 0.9);
    },
    under({ now, p, half }) {
      // 水漫过了旱地上的一切：照经文的次序，飞鸟、牲畜、野兽、小活物、人，一样一样淡下去（人的光只剩一圈）；
      // 然后各自的那口气往上离开；最后照「抹掉」的次序（人、牲畜、爬行的、飞鸟）一道道擦过去，地上空了
      const d = p.dead, br = p.breath, wp = p.wipe, sur = lerp(246, 60, ease(cl(d * 1.5))), G = 238;
      air(0.1, 200); clouds(0.85); rain(now, 1, half, 1.3);
      { const q = g.createLinearGradient(0, G - 60, 0, G); q.addColorStop(0, 'rgba(22,33,63,0)'); q.addColorStop(1, 'rgba(22,33,63,1)'); g.fillStyle = q; g.fillRect(L - 300, G - 60, R - L + 600, 60); }
      undersea(Math.min(sur, 400), now); g.fillStyle = '#101a33'; g.fillRect(L - 300, G, R - L + 600, 600); for (let n = 0; n < 6; n++) seg(L, G + n * (4 + n), R, G + n * (4 + n), PALE, n ? 0.12 : 0.5, n ? 0.6 : 1);
      const die = (n) => ease(cl(d * 3.4 - 1 - n * 0.42)), gone = (n) => ease(cl(wp * 3.3 - n * 0.6)), live = (n, w) => (1 - 0.72 * die(n)) * (1 - 0.7 * gone(w));
      const smear = (x, y, w, h, n) => { const k = gone(n); if (k <= 0.01) return; for (let m = 0; m < 6; m++) { const yy = y - h + (m * h * 2) / 5, e = cl(k * 1.7 - m * 0.1); if (e > 0) { g.beginPath(); g.moveTo(x - w, yy + 3); g.quadraticCurveTo(x - w + w * e, yy - 5, x - w + 2 * w * e, yy - 2 + (m % 2) * 3); ink(LAMP, 0.3, 3.2); } } };
      const puff = (x, y, n) => { if (br <= 0.01) return; const k = ease(cl(br * 1.7 - n * 0.1)), yy = lerp(y, Math.max(sur + 16, y - 120), k), a = (1 - 0.55 * k) * cl(k * 6) * (1 - wp); if (a <= 0.01) return; for (let m = 1; m < 7; m++) { const q = m / 7; ell(x + Math.sin(q * 7 + now + n) * 2.5, lerp(y, yy, q), 1.2, 1.2); fill(`rgba(255,226,158,${0.6 * a * q})`); } for (let m = 0; m < 3; m++) { const t0 = now * 1.2 + m * 2.1 + n, pts = []; for (let q = 0; q <= 1.001; q += 0.12) { const t = t0 + q * 3.4; pts.push([x + Math.cos(t) * (5 + m * 3.4), yy - m * 1.2 + Math.sin(t) * (2.6 + m * 1.6)]); } path(pts); ink('255,226,158', Math.max(a, 0.6 * cl(k * 6) * (1 - wp)) * (1 - m * 0.2), 1.5); } };
      // 人
      const FOLK = [[58, 226, 5.6], [82, 236, 4.6], [104, 224, 5], [-150, 230, 5], [-176, 238, 4.4], [-300, 232, 5], [560, 230, 5], [584, 238, 4.4], [700, 232, 5]];
      FOLK.forEach(([x, y, r], n) => { const k = die(4), w = 1 - 0.88 * gone(0); light(x, y, r, GOLD, (1 - 0.94 * k) * w); ring(x, y, r, GOLD, (0.3 + 0.6 * k) * w, 1.1); if (n < 3) puff(x, y - r, n); });
      smear(81, 230, 40, 16, 0);
      // 牲畜和野兽
      see(live(1, 1), () => { ox(188, G + 2, 0.5, 0.8); sheep(238, G + 4, 0.6, 0); ox(-60, G + 2, 0.5, 0.8); sheep(486, G + 4, 0.6, 0); });
      see(live(2, 1), () => { lion(352, G + 2, 0.36, d < 0.99 ? now : 0); deer(-250, G + 2, 0.44, 0.6); deer(640, G + 2, 0.44, 0.6); });
      puff(218, G - 26, 3); puff(250, G - 18, 4); puff(376, G - 24, 5); smear(214, G - 14, 52, 20, 1); smear(352, G - 14, 34, 20, 1);
      // 地上成群的小活物
      see(live(3, 2), () => { lizard(150, G + 22, 0.46, d < 0.99 ? now : 0); beetle(120, G + 30, 0.5, d < 0.99 ? now : 0, 0.1); beetle(296, G + 24, 0.5, d < 0.99 ? now : 0, -0.1); lizard(-110, G + 24, 0.46, 0); beetle(530, G + 26, 0.5, 0); });
      snake(300, 334, G + 30, d < 0.99 ? now : 0, live(3, 2)); puff(166, G + 20, 6); smear(136, G + 26, 34, 9, 2); smear(308, G + 27, 34, 9, 2);
      // 飞鸟：没有地方落脚，落到水面上
      { const k = die(0), a = live(0, 3), y0 = (y) => lerp(y, sur - 3, k), fl = k < 0.9 ? now * 5 : 0.4; see(a, () => { bird(124, y0(118), 1, fl); bird(290, y0(104), 1.05, fl + 2); stork(210, y0(140), 0.8, k < 0.9 ? now * 2.4 : 0.4); bird(-90, y0(110), 1, fl + 1); bird(500, y0(100), 1, fl + 3); }); if (d > 0.7) { puff(124, sur - 6, 7); puff(290, sur - 6, 8); } smear(124, sur - 5, 26, 10, 3); smear(210, sur - 7, 34, 12, 3); smear(290, sur - 5, 26, 10, 3); }
    },
    left({ now, p, half }) {
      // 只留下方舟：四面都是水，什么也没有；方舟里看得见八点金光（挪亚一家）和淡蓝的小点（跟他在一起的活物）。上面五排，一排三十天，数满一百五十天
      const k = p.on, w = 300, x = 200, y = sea(200, 3, 0.1, 150) + 1 + Math.sin(now * 0.9) * 1.2, h = w / 10, x0 = x - w / 2;
      air(0.14, 200); clouds(0.55);
      if (p.days > 0.005) { tally(150, p.days * 150, (i) => [42 + (i % 30) * 10.9, 62 + Math.floor(i / 30) * 14], 8, 8); for (let r = 0; r < 5; r++) if (p.days * 150 >= (r + 1) * 30 - 0.01) { ell(370, 58 + r * 14, 2.2, 2.2); fill('#ffe29e'); } }
      water(0, 2, 0.1, 150); haze(x, y - h / 2, 230 * k, 70 * k, 0.75 * k);
      box(x, y, w, { door: 2 });
      see(k, () => { g.beginPath(); g.rect(x0 + w * 0.24, y - h * 0.8, w * 0.73, h * 0.8 - 1); fill('#1a2440'); ink(GOLD, 0.9, 1); for (const q of [0.27, 0.535]) seg(x0 + w * 0.24, y - h * q, x0 + w * 0.97, y - h * q, '255,226,158', 0.8, 0.9); for (let n = 0; n < 8; n++) light(x0 + w * 0.3 + n * w * 0.085, y - h * 0.665, n ? (n < 4 ? 2 : n === 4 ? 2.2 : 1.7) : 2.7, GOLD, 1); const q = seeded(81); for (let n = 0; n < 34; n++) { const lx = x0 + w * 0.27 + q() * w * 0.67, low = n % 2; ell(lx, y - h * (low ? 0.13 : 0.4) + (q() - 0.5) * 2, 1.25, 1.25); fill(`rgba(${LAMP},${0.7 + 0.25 * Math.sin(now * 1.3 + n)})`); } });
      water(3, 9, 0.1, 150);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
