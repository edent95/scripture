// 《创世记》第 8 章故事版的画面：风吹过、泉源和水闸关上、水退、方舟停在山上、乌鸦和鸽子、地干了、出方舟、筑坛献祭、四季昼夜不停。
// 光的说法（全书一致，见 genesis-kit.js）：上帝 = 没有轮廓的金光；人 = 金色光点，挪亚大一点、带光圈；动物用蓝白线。
// 乌鸦是黑的、鸽子是白的，好分开；橄榄叶是绿的。天和地的剖面照第 7 章那一幅，这一章两处的水关上。
// 献祭不画宰杀：被取来的牲畜和鸟站在坛边，火起来时淡下去，只剩火和烟。经文没写彩虹（下一章才有），所以没有彩虹。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, RED, WOODC, arks, props } from './genesis-kit.js';

export const BEATS = [
  { at: '上帝记着挪亚', set: 'sea', dur: 6.5, p: { on: 1 } },
  { at: '风吹过大地', set: 'sea', dur: 7, p: { on: 0.7, blow: 1 } },
  { at: '都关上了', set: 'shut', dur: 7, p: { close: 1 } },
  { at: '一百五十天', set: 'ebb', dur: 7.5, p: { fall: 0.23, days: 1 } },
  { at: '七月十七日', set: 'ebb', dur: 7.5, p: { fall: 0.6, days: 1, cal: 7 }, day: 17 },
  { at: '山顶都露出来了', set: 'ebb', dur: 7.5, p: { fall: 1, days: 1, cal: 10 }, day: 1 },
  { at: '打开他在方舟上做的窗户', set: 'birds', dur: 6, p: { open: 1 } },
  { at: '一只乌鸦', set: 'birds', dur: 7, p: { open: 1, raven: 1, zoom: 1.5, zx: 262, zy: 140 } },
  { at: '一只鸽子', set: 'birds', dur: 6.5, p: { open: 1, raven: 1, dove: 1 } },
  { at: '找不到落脚的地方', set: 'birds', dur: 7, p: { open: 1, raven: 1, hold: 1, zoom: 2.3, zx: 150, zy: 122 }, back: 1 },
  { at: '再一次把鸽子', set: 'birds', dur: 7, p: { open: 1, raven: 1, week: 1, low: 0.45 } },
  { at: '橄榄叶', set: 'birds', dur: 7.5, p: { open: 1, raven: 1, week: 1, leaf: 1, dusk: 1, low: 0.75 }, back: 1 },
  { at: '不再回到他那里', set: 'birds', dur: 7.5, p: { open: 1, raven: 1, week: 1, leaf: 1, week2: 1, low: 1 } },
  { at: '六百零一岁', set: 'dry', dur: 7, p: { dry: 1, yr: 1 } },
  { at: '顶盖', set: 'dry', dur: 6.5, p: { dry: 1, yr: 1, lid: 1, zoom: 1.7, zx: 214, zy: 190 } },
  { at: '二月二十七日', set: 'dry', dur: 7.5, p: { dry: 1, yr: 1, lid: 1, cal: 1 }, moon: 1 },
  { at: '你要从方舟出来', set: 'out', dur: 6.5, p: { voice: 1 } },
  { at: '多生多养', set: 'out', dur: 7, p: { voice: 1, life: 1 } },
  { at: '挪亚就出来了', set: 'out', dur: 7, p: { voice: 0.5, fam: 1 } },
  { at: '一族一族', set: 'out', dur: 7.5, p: { voice: 0.5, fam: 1, kinds: 1 } },
  { at: '筑了一座坛', set: 'altar', dur: 6.5, p: { build: 1 } },
  { at: '献为燔祭', set: 'altar', dur: 7.5, p: { build: 1, fire: 1 } },
  { at: '悦人的香气', set: 'altar', dur: 7.5, p: { build: 1, fire: 1, smell: 1 } },
  { at: '击杀一切活物', set: 'altar', dur: 7.5, p: { build: 1, fire: 1, smell: 1, spare: 1, zoom: 1.2, zx: 200, zy: 190 } },
  { at: '只要大地还在', set: 'turn', dur: 8, p: { on: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = {
  sea: { on: 0, blow: 0 }, shut: { close: 0 }, ebb: { fall: 0, days: 0, cal: 0 },
  birds: { open: 0, raven: 0, dove: 0, hold: 0, week: 0, leaf: 0, dusk: 0, week2: 0, low: 0.22, ...FULL },
  dry: { dry: 0, yr: 0, lid: 0, cal: 0, ...FULL }, out: { voice: 0, life: 0, fam: 0, kinds: 0 }, altar: { build: 0, fire: 0, smell: 0, spare: 0, ...FULL }, turn: { on: 0 },
};

// 山：[中间, 半宽, 高]，山脚在水底下（y 300）。中间那一座最高，顶是平的，方舟停在上面；别的都矮一截，后来才露出来
const MB = 300, PLATX = 214, PLAT = MB - 0.62 * 200;
const MOUNTS = [[PLATX, 160, 200], [84, 120, 86], [338, 124, 92], [-150, 160, 90], [-330, 140, 80], [520, 160, 92], [712, 140, 84]];
const RIDGE = MOUNTS.map(([x], m) => { const q = seeded(Math.round(x + 900)), N = m ? 12 : 20, pts = [[-1, 0]]; for (let n = 1; n < N; n++) { const u = n / N, e = 1 - Math.abs(u * 2 - 1), v = e ** 1.15 * (0.9 + q() * 0.14); pts.push([u * 2 - 1 + (q() - 0.5) * 0.05, m ? v : Math.min(0.62, v)]); } pts.push([1, 0]); return pts; });
// 近看方舟那几幕：远处慢慢露出来的山头 [中间, 半宽, 高]
const FARS = [[338, 66, 42], [258, 38, 16], [520, 84, 40], [668, 70, 30], [790, 60, 22]];
// 出方舟的那条路：从门口下跳板，再往左前方走（和第 7 章进去的是同一条，反过来走）
const WAY = [[-150, 270], [60, 262], [200, 246], [250, 224], [228, 194]];
const WLEN = WAY.slice(1).map((b, n) => Math.hypot(b[0] - WAY[n][0], b[1] - WAY[n][1])), WSUM = WLEN.reduce((a, b) => a + b, 0);
const way = (q) => { let d = cl(q) * WSUM; for (let n = 0; n < WLEN.length; n++) { if (d <= WLEN[n] || n === WLEN.length - 1) { const k = Math.min(1, d / WLEN[n]); return [lerp(WAY[n][0], WAY[n + 1][0], k), lerp(WAY[n][1], WAY[n + 1][1], k)]; } d -= WLEN[n]; } return WAY.at(-1); };
const SPREAD = (() => { const q = seeded(613), out = []; for (let n = 0; n < 90; n++) { const x = L + q() * (R - L), y = 224 + q() * 62; out.push([x, y, Math.hypot(x - 240, (y - 200) * 2)]); } return out; })();
const POOLS = [[112, 6, 22], [300, 7, 26], [-40, 8, 30], [440, 6, 28], [-230, 7, 34], [620, 8, 36], [200, 30, 30]];
const TUFTS = (() => { const q = seeded(331), out = []; for (let x = L + 20; x < R; x += 26 + q() * 30) out.push([x, 5 + q() * 34, 0.5 + q() * 0.4]); return out; })();
// 坛上的石头：[x, 第几层, 宽]
const STONES = (() => { const q = seeded(58), out = []; for (let r = 0; r < 3; r++) for (let n = 0; n < 4; n++) out.push([171 + n * 19.4 + (r % 2 ? 5 : 0) + (q() - 0.5) * 3, r, 17 + q() * 4]); return out; })();

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, at, clouds, dawn, ell, fill, hills, ink, light, moon, path, ring, sea, seg, sky, voice, water } = K;
  const { air, bird, deer, garden, ground, haze, land, lion, lizard, ox, person, plant, shape, sheep, stork, sun } = props(K);
  const { tevah, box } = arks(K);
  const see = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const quad = (pts, c) => { path(pts); g.closePath(); if (c) fill(c); };
  /** 上帝：没有样子、没有圆面的一团金光 */
  const glory = (x, y, k, now, r = 100) => { if (k <= 0.01) return; haze(x, y, r * 2.7, r * 1.3, 1.5 * k); haze(x, y, r * 0.9, r * 0.6, 1.5 * k, '255,240,204'); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, q = r * 0.34 + 4 * Math.sin(now + n * 1.7), b = r * (n % 2 ? 0.78 : 1.04) + 4 * Math.sin(now * 0.8 + n); seg(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, x + Math.cos(a) * b, y + Math.sin(a) * b * 0.8, '255,232,176', 0.5 * k, 0.9); } };
  const ark3 = (x, y, k, o) => at(x, y, 0, () => { g.scale(k, k); g.translate(-200, -216); tevah(o); });
  const two = (f, x, y, k, t) => { f(x - 27 * (k / 0.5), y - 5, k * 0.92, t + 1.4); f(x, y, k, t); };
  const lionf = (now) => (x, y, k) => lion(x, y, k, now);
  const mount = (n, k = 1, only = false) => { const [x, w, h] = MOUNTS[n], pts = RIDGE[n].map(([u, e]) => [200 + (x - 200) * k + u * w * k, MB - e * h * k]); path(pts); if (!only) { g.lineTo(pts.at(-1)[0], MB + 400); g.lineTo(pts[0][0], MB + 400); g.closePath(); fill(n ? '#131d39' : '#16213f'); path(pts); } ink(LAMP, only ? 0.3 : 0.85, only ? 0.9 : 1.3); for (let m = Math.floor(pts.length / 2); m < pts.length - 1; m++) { const [px, py] = pts[m]; seg(px, py + 2, px - w * k * 0.1, py + h * k * 0.16, PALE, only ? 0.14 : 0.32, 0.6); seg(px - 4 * k, py + 6 * k, px - w * k * 0.13, py + h * k * 0.26, PALE, only ? 0.1 : 0.2, 0.6); } };
  const range = (only) => MOUNTS.forEach((m, n) => mount(n, 1, only));
  /** 月相：f 从 0 新月到 0.5 满月再到 1 */
  const phase = (x, y, r, f, a = 1) => { ell(x, y, r, r); fill('#141f3b'); ink(PALE, 0.3 + 0.3 * a, 0.7); const w = Math.cos(f * TAU), d = f < 0.5 ? 1 : -1; if (f < 0.02 || f > 0.98) return; g.beginPath(); for (let n = 0; n <= 14; n++) { const t = -Math.PI / 2 + (n / 14) * Math.PI; g.lineTo(x + d * Math.cos(t) * r, y + Math.sin(t) * r); } for (let n = 14; n >= 0; n--) { const t = -Math.PI / 2 + (n / 14) * Math.PI; g.lineTo(x + d * w * Math.cos(t) * r, y + Math.sin(t) * r); } g.closePath(); fill(`rgba(240,220,166,${a})`); };
  /** 一格一格的数：n 格里亮了 lit 格 */
  const tally = (n, lit, pos, len = 7, tall = 12) => { for (const on of [0, 1]) { g.beginPath(); for (let i = 0; i < n; i++) { if ((i < lit) !== !!on) continue; const [x, y] = pos(i), h = i % 10 === 0 ? tall : len; g.moveTo(x, y); g.lineTo(x, y - h); } ink(on ? GOLD : PALE, on ? 0.95 : 0.24, on ? 1.2 : 0.7); } };
  /** 七天：一排七个圈，亮了 lit 个 */
  const week = (x, y, a, lit) => { for (let n = 0; n < 7; n++) { const cx = x + n * 22, f = cl(lit - n); ring(cx, y, 7, GOLD, 0.95 * a, 1.2); if (n < 6) for (const m of [0.38, 0.62]) { ell(cx + 22 * m, y, 0.8, 0.8); fill(`rgba(${PALE},${0.5 * a})`); } if (f > 0.01) { haze(cx, y, 18 * f, 18 * f, 0.6 * f * a); ell(cx, y, 5 * f, 5 * f); fill(`rgba(255,226,158,${a})`); } } };
  /** 一只鸟，头朝右：dark 乌鸦（黑）、不然是鸽子（白）；perch 收着翅膀停着；leaf 嘴里叼着叶子 */
  const fowl = (x, y, k, t, { dark = 0, perch = 0, flip = 0, leaf = 0 } = {}) => at(x, y, 0, () => {
    g.scale(flip ? -k : k, k); const body = dark ? '#080b14' : '#eef2fd', line = dark ? '206,218,246' : '255,255,255', far = dark ? '#05070d' : '#c3cde6', w = perch ? 0 : Math.sin(t) * 8;
    shape([[-11, 1], [-25, -3], [-26, 5], [-12, 5]]); g.closePath(); fill(body); ink(line, 1, 1);
    if (!perch) { shape([[-3, -3], [-6, -14 - w, -17, -19 - w * 1.3], [-9, -9 - w * 0.5, 3, -3]]); g.closePath(); fill(far); ink(line, 0.8, 0.9); }
    shape([[-13, 2], [-6, -6, 5, -5], [11, -8, 16, -4], [19, -1, 15, 1], [8, 5, 0, 6], [-7, 7, -13, 2]]); g.closePath(); fill(body); ink(line, 1, dark ? 1.6 : 1.2);
    if (perch) { shape([[-12, 1], [-3, -5, 7, -1], [0, 5, -12, 3]]); g.closePath(); fill(far); ink(line, 0.9, 0.9); for (const d of [0, 6]) seg(-2 + d, 6, -2 + d, 10, dark ? '150,166,204' : GOLD, 1, 1); }
    else { shape([[4, -4], [1, -17 - w, -9, -25 - w * 1.4], [-3, -11 - w * 0.5, -7, -2]]); g.closePath(); fill(body); ink(line, 1, 1.1); for (const d of [0.35, 0.65]) seg(lerp(4, -9, d) - 2, lerp(-4, -25 - w * 1.4, d) + 5, lerp(-7, -9, d), lerp(-2, -25 - w * 1.4, d) + 6, line, 0.45, 0.6); }
    path([[17, -3.4], [23, -1.2], [17, 0.4]]); g.closePath(); fill(dark ? '#5a6482' : `rgb(${GOLD})`); ell(13, -3, 0.9, 0.9); fill(dark ? `rgba(${LAMP},0.9)` : '#1a2442');
    if (leaf) at(23, -1, 0.5, () => { ell(5.5, 0, 6.5, 2.8); fill('#63c79a'); ink('214,246,228', 1, 0.8); seg(0, 0, 11, 0, '26,74,58', 0.9, 0.7); });
  });

  return {
    sea({ now, p, half }) {
      // 四面都是水，只有方舟。上帝的光到了方舟上面（记着他）；然后风一道道横着吹过，水面比原来那条虚线低下去
      const base = lerp(150, 176, p.blow), x = 200, y = sea(200, 3, 0.1, base) + 1 + Math.sin(now * 0.9) * 1.2;
      air(0.14, 200); clouds(0.55 - 0.3 * p.blow); glory(200, 50, p.on, now, 70);
      see(p.on, () => { for (let n = -3; n <= 3; n++) seg(200 + n * 10, 88, 200 + n * 30, y - 34, '255,232,176', 0.2, 0.8); });
      water(0, 2, 0.1, base); haze(x, y - 11, 190, 56, 0.35 + 0.45 * p.on);
      box(x, y, 220, { door: 2 }); water(3, 9, 0.1, base);
      if (p.blow > 0.01) {
        const lo = 200 - half - 150, hi = 200 + half + 40;
        for (let n = 0; n < 34; n++) { const t = (now * 0.16 + n * 0.6180339) % 1, wx = lerp(L - 100, R, t), wy = 70 + ((n * 37) % 9) * 9; if (wx < lo || wx > hi) continue; const pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([wx + q * 92, wy + Math.sin(q * 5 + n) * 4]); const [ex, ey] = pts.at(-1); for (let q = 0.3; q < 5; q += 0.3) pts.push([ex + Math.sin(q) * (6 - q * 1.1), ey - 6 + Math.cos(q) * (6 - q * 1.1)]); path(pts); ink(n % 3 ? PALE : LAMP, p.blow * (n % 3 ? 0.6 : 0.85), n % 2 ? 0.8 : 1.3); }
        see(p.blow, () => { for (let dx = lo; dx < hi; dx += 14) seg(dx, 150, dx + 7, 150, PALE, 0.6, 0.9); for (let m = 1; m < 4; m++) { const y0 = lerp(150, base, m / 4); if (y0 < base - 3) for (const [q0, q1] of [[lo, 74], [326, hi]]) for (let dx = q0; dx < q1; dx += 14) seg(dx + m * 4, y0, dx + m * 4 + 7, y0, PALE, 0.5 - m * 0.1, 0.8); } });
      }
    },
    shut({ now, p }) {
      // 世界的剖面（照第 7 章）：硬顶上的格子窗还在往下倒水，地底下的泉源还在往上喷。先是泉源的裂口合上，再是天上的窗关上，雨停了；水还在地上
      const CX = 200, BASE = 178, RX = 172, RY = 124, SLAB = 22, c = p.close, b = 1 - ease(cl(c * 2.2)), o = 1 - ease(cl(c * 2.2 - 0.9)), lvl = 8;
      g.fillStyle = '#14264a'; g.fillRect(L - 300, -500, R - L + 600, 1300); { const q = g.createLinearGradient(0, -90, 0, 210); q.addColorStop(0, 'rgba(9,16,36,0.75)'); q.addColorStop(1, 'rgba(9,16,36,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, R - L + 600, 760); }
      for (let n = 0; n < 24; n++) { const pts = [], y = BASE - 8 - n * 12; for (let x = L; x <= R; x += 7) pts.push([x, y + Math.sin(x * 0.05 + now * 0.9 + n * 1.3) * 1.4]); path(pts); ink(LAMP, 0.4, 0.8); }
      g.save(); g.beginPath(); g.ellipse(CX, BASE, RX, RY, 0, Math.PI, TAU); g.closePath(); g.clip(); air(0.26 + 0.12 * (1 - o), 210); hills(BASE, 30, 370, 0.6);
      if (o > 0.01) { g.beginPath(); for (let n = 0; n < 46; n++) { const x = 34 + ((n * 0.6180339) % 1) * 332, y = 60 + ((n * 37.7 + now * 190) % 112); g.moveTo(x, y); g.lineTo(x - 2.4, y + 9); } ink(LAMP, 0.45 * o, 0.7); }
      const GATES = [1.2, 1.38, 1.62, 1.8].map((t) => [CX + Math.cos(t * Math.PI) * RX, BASE + Math.sin(t * Math.PI) * RY, t * Math.PI + Math.PI / 2]);
      if (o > 0.01) for (const [x, y] of GATES) { const top = lerp(BASE - lvl, y + 2, cl(o * 1.5)); for (const d of [-5, -1.5, 2, 5.5]) { const pts = []; for (let yy = top; yy <= BASE - lvl; yy += 5) pts.push([x + d + Math.sin(yy * 0.09 + now * 3 + d) * 1.2, yy]); if (pts.length > 1) { path(pts); ink(LAMP, 0.75 * cl(o * 3), 1.1); } } for (let m = 0; m < 6; m++) { const t = (now * 0.9 + m / 6) % 1, yy = lerp(y, BASE - lvl, t); if (yy > top) { ell(x + Math.sin(m * 3) * 4, yy, 1.6, 3); fill('rgba(232,240,255,0.9)'); } } if (o > 0.4) for (let m = 0; m < 3; m++) { const t = (now * 0.7 + m / 3) % 1; g.beginPath(); g.ellipse(x, BASE - lvl, 6 + t * 16, 1.5 + t * 3, 0, Math.PI, TAU); ink(LAMP, 0.7 * (1 - t) * o, 0.9); } }
      g.restore();
      g.fillStyle = '#3a3430'; g.fillRect(28, BASE, 344, SLAB); for (let n = 1; n < 4; n++) seg(30, BASE + n * 5.5, 370, BASE + n * 5.5, '232,206,160', 0.2, 0.6);
      { const q = g.createLinearGradient(0, BASE + SLAB, 0, 330); q.addColorStop(0, '#24457a'); q.addColorStop(1, '#12203f'); g.fillStyle = q; g.fillRect(28, BASE + SLAB, 344, 700); g.fillRect(L - 300, BASE, 328 - L, 700); g.fillRect(372, BASE, R + 300, 700); }
      for (let n = 0; n < 9; n++) { const pts = [], y = BASE + 4 + n * 11; for (let x = L; x <= R; x += 7) { if (y < BASE + SLAB + 2 && x > 22 && x < 378) { if (pts.length > 1) { path(pts); ink(LAMP, 0.4 - n * 0.025, 0.8); } pts.length = 0; continue; } pts.push([x, y + Math.sin(x * 0.05 + now * 0.9 + n * 1.6) * 1.3]); } if (pts.length > 1) { path(pts); ink(LAMP, 0.4 - n * 0.025, 0.8); } }
      // 泉源：裂口合上，水柱矮下去；合上以后只剩一道缝
      for (const x of [46, 100, 300, 354]) {
        if (b > 0.01) { quad([[x - 1 - 4 * b, BASE + SLAB], [x - 3 * b, BASE + 12], [x - 1 - 3 * b, BASE], [x + 1 + 3 * b, BASE], [x + 3.5 * b, BASE + 9], [x + 1 + 4 * b, BASE + SLAB]], '#24457a'); ink(LAMP, 0.8 * b, 0.9); const H = Math.min(58, Math.sqrt(1 - ((x - CX) / RX) ** 2) * RY - 14); for (let j = -2; j <= 2; j++) { const h = (H - Math.abs(j) * 8) * b, pts = []; for (let t = 0; t <= 1.001; t += 0.06) pts.push([x + j * 11 * t * b, BASE - lvl * t - h * 4 * t * (1 - t)]); path(pts); ink(LAMP, 0.85 * cl(b * 2), j ? 1 : 1.6); for (let m = 0; m < 3; m++) { const t = (now * 0.7 + m / 3 + j * 0.13 + 1) % 1; ell(x + j * 11 * t * b, BASE - lvl * t - h * 4 * t * (1 - t), 1.5, 1.5); fill(`rgba(232,240,255,${0.95 * cl(b * 2)})`); } } }
        else { path([[x - 1, BASE + SLAB], [x + 1.5, BASE + 13], [x - 1, BASE + 6], [x, BASE]]); ink(GOLD, 0.85, 1.1); }
      }
      seg(28, BASE, 372, BASE, '232,206,160', 0.95, 1.3);
      { g.fillStyle = 'rgba(40,78,138,0.85)'; g.fillRect(30, BASE - lvl, 340, lvl); const pts = []; for (let x = 30; x <= 370; x += 6) pts.push([x, BASE - lvl + Math.sin(x * 0.11 + now * 1.4) * 0.8]); path(pts); ink(LAMP, 0.9, 1); }
      box(200, BASE - lvl * 0.3, 92, { door: 0 });
      for (const [m, a, w] of [[0, 1, 2], [7, 0.9, 1.2]]) { g.beginPath(); g.ellipse(CX, BASE, RX + m, RY + m, 0, Math.PI, TAU); ink(GOLD, a, w); } for (let n = 1; n < 40; n++) { const t = Math.PI + (n / 40) * Math.PI; seg(CX + Math.cos(t) * RX, BASE + Math.sin(t) * RY, CX + Math.cos(t) * (RX + 7), BASE + Math.sin(t) * (RY + 7), GOLD, 0.7, 0.8); }
      for (const [x, y, rot] of GATES) at(x, y, rot, () => { const e = ease(cl(o * 2.4)); g.beginPath(); g.rect(-12, -7.5, 24, 12); fill(e > 0.02 ? '#3a64a8' : '#141f3b'); ink(GOLD, 1, 1.3); for (const d of [-1, 1]) { const x0 = d < 0 ? -12 - 9 * e : 9 * e; g.beginPath(); g.rect(x0, -7.5, 12, 12); fill('#1b2748'); ink(GOLD, 1, 1.1); for (let m = 1; m < 3; m++) { seg(x0 + m * 4, -7.5, x0 + m * 4, 4.5, GOLD, 0.8, 0.7); seg(x0, -7.5 + m * 4, x0 + 12, -7.5 + m * 4, GOLD, 0.8, 0.7); } } });
    },
    ebb({ s, now, p, B }) {
      // 水一点点退：先数满一百五十天（五排，一排三十天）；水低到最高那座山的平顶，方舟落在上面停住；再低，别的山顶一个个露出来。
      // 上面一排十二个圆是月份（亮到第几个就是几月），下面一排三十个月相是日子
      const st = 0.08, base = lerp(132, 236, p.fall), keel = Math.min(sea(PLATX, 1, st, base) + 6, PLAT), cal = cl(p.cal / 2);
      air(0.2, 220); clouds(0.35);
      see(1 - cal, () => { if (p.days > 0.005) { tally(150, p.days * 150, (i) => [42 + (i % 30) * 10.9, 60 + Math.floor(i / 30) * 13], 7, 7); for (let r = 0; r < 5; r++) if (p.days * 150 >= (r + 1) * 30 - 0.01) { ell(370, 56.5 + r * 13, 2.2, 2.2); fill('#ffe29e'); } } });
      see(cal, () => {
        for (let n = 0; n < 12; n++) { const x = 68 + n * 24, on = p.cal >= n + 0.99; ring(x, 62, 7.5, GOLD, on ? 0.95 : 0.4, 1.1); if (on) { ell(x, 62, 5.4, 5.4); fill('#ffe29e'); } if (on && p.cal < n + 1.99) { haze(x, 62, 22, 22, 0.7); ring(x, 62, 11, GOLD, 0.9, 1); } }
        const d = B.day === 17 ? ramp(s, 1, 4.6) * 17 : B.day ?? 0;
        for (let n = 0; n < 30; n++) phase(40.5 + n * 11, 92, 4.2, (n + 0.5) / 30, n < d ? 1 : 0.3);
        if (d > 0.5) ring(40.5 + Math.min(B.day - 1, Math.floor(d - 0.001)) * 11, 92, 7.4, GOLD, 0.95, 1.3);
      });
      range(false);
      water(0, 1, st, base); box(PLATX, keel, 116, { door: 2 }); water(2, 3, st, base);
      g.save(); g.beginPath(); g.rect(L - 300, base + 34, R - L + 600, 900); g.clip(); range(true); g.restore();
      if (keel >= PLAT - 0.01 && base > PLAT + 2) { haze(PLATX, PLAT - 4, 80, 22, 0.5); seg(PLATX - 44, PLAT + 1, PLATX + 44, PLAT + 1, GOLD, 0.9, 1.4); }
    },
    birds({ s, now, p, B, half }) {
      // 近看停在山上的方舟：一面黑木墙，上面一扇往上掀的窗，窗里是挪亚的光。乌鸦（黑）在远处来来回回；鸽子（白）出去、回来、再出去、叼着叶子回来、最后不回来。
      // 天上一排七个圈是等的七天（第二排是又一个七天）；远处的山头随着水退越露越多，后来山头上看得见一棵橄榄树
      zoomIn(p);
      const HZ = 204, low = p.low, dk = p.dusk, o = p.open, lo = Math.max(L, 200 - half - 40);
      air(lerp(0.42, 0.26, dk), 214); dawn(0.8 * dk); if (dk > 0.01) sun(262, HZ + 5, 12, now, dk);
      for (const [cx, w, h] of FARS) { const top = h * low; if (top < 1) continue; const pts = []; for (let x = -w; x <= w + 0.01; x += 4) pts.push([cx + x, HZ + 8 - top * Math.max(0, Math.cos((x / w) * Math.PI / 2)) ** 1.5]); path(pts); g.closePath(); fill('#16213f'); path(pts); ink(LAMP, 0.8, 1.1); for (let m = Math.floor(pts.length / 2); m < pts.length - 2; m += 2) seg(pts[m][0], pts[m][1] + 2, pts[m][0] - 7, pts[m][1] + 2 + top * 0.3, PALE, 0.3, 0.6); }
      { const k = ramp(low, 0.5, 0.75); if (k > 0.01) { plant('round', 340, HZ + 9 - 42 * low, 0.5 * k, now, 3); for (const d of [-16, 15]) plant('grass', 338 + d, HZ + 13 - 40 * low, 0.5 * k, now, d); } }
      water(0, 7, 0.06, HZ);
      land((x) => 237 + Math.max(0, x - 196) * 0.32 + (x > 196 ? Math.sin(x * 0.05) * 2.4 : 0), lo, R, '#34323d', '232,206,160');
      // 方舟的墙
      g.fillStyle = '#0b0f1a'; g.fillRect(L - 300, 58, 190 - L + 300, 181);
      quad([[L - 300, 58], [190, 58], [212, 45], [L - 300, 45]], '#141b2e'); ink(GOLD, 0.9, 1.1);
      quad([[190, 58], [212, 45], [212, 227], [190, 239]], '#070a14'); ink(GOLD, 0.9, 1.1);
      for (let y = 88, m = 0; y < 238; y += 15, m++) { seg(lo, y, 190, y, m % 3 ? PALE : LAMP, m % 3 ? 0.24 : 0.36, 0.7); for (let x = 160 - (m % 2) * 45; x > lo; x -= 90) { seg(x, y, x, y + 15, PALE, 0.24, 0.6); ell(x + 4, y + 7.5, 0.8, 0.8); fill(`rgba(${GOLD},0.6)`); } }
      for (let x = 182; x > lo; x -= 27) { g.beginPath(); g.rect(x - 21, 65, 21, 9); fill('rgba(255,226,158,0.92)'); }
      seg(lo, 58, 190, 58, GOLD, 0.95, 1.5); seg(190, 58, 190, 239, GOLD, 0.95, 1.5); seg(lo, 239, 190, 239, GOLD, 0.95, 1.5);
      // 窗
      g.beginPath(); g.rect(118, 100, 46, 34); fill('#05070e');
      if (o > 0.01) { const q = g.createLinearGradient(0, 100, 0, 134); q.addColorStop(0, `rgba(120,86,40,${0.5 * o})`); q.addColorStop(1, `rgba(214,170,96,${0.8 * o})`); g.beginPath(); g.rect(118, 100, 46, 34); fill(q); haze(141, 117, 62 * o, 46 * o, 0.75 * o); }
      g.beginPath(); g.rect(118, 100, 46, 34); ink(GOLD, 1, 1.6); seg(113, 136, 170, 136, WOODC, 1, 2.2);
      { const fy = lerp(134, 78, ease(o)), dx = 9 * ease(o); quad([[118, 100], [164, 100], [164 + dx, fy], [118 + dx, fy]], '#161d30'); ink(GOLD, 0.95, 1.2); for (let n = 1; n < 4; n++) seg(118 + (46 * n) / 4, 100, 118 + (46 * n) / 4 + dx, fy, PALE, 0.3, 0.6); }
      see(o, () => person(lerp(138, 149, p.hold), 119, now, 1, 5, 0.7));
      // 七天
      if (p.week > 0.01) week(226, 38, cl(p.week * 4), 7 * cl(p.week * 1.9));
      if (p.week2 > 0.01) week(226, 58, cl(p.week2 * 4), 7 * cl(p.week2 * 1.9));
      // 乌鸦
      if (p.raven > 0.01) { const e = ease(p.raven), rx = 300 + 58 * Math.sin(now * 0.5), ry = 100 + 13 * Math.sin(now + 1), x = lerp(150, rx, e), y = lerp(116, ry, e); see(cl(p.raven * 5), () => fowl(x, y, lerp(0.7, 0.95, e), now * 6, { dark: 1, flip: e > 0.98 && Math.cos(now * 0.5) < 0 })); }
      // 鸽子
      { const out1 = ease(cl(p.week * 2.2 - 1.2)) * (1 - ease(p.leaf)), d = cl(p.dove + out1), away = ease(cl(p.week2 * 2.2 - 1.2)), here = Math.max(cl(p.dove * 8), cl(p.hold * 8), cl(p.week * 8));
        const home = [lerp(166, 150, p.hold), lerp(128, 122, p.hold)], tree = [343, HZ + 9 - 42 * low - 25];
        let x = lerp(home[0], 322, d), y = lerp(home[1], 176, d) - Math.sin(Math.PI * d) * 36, k = lerp(0.9, 0.82, d) * lerp(1, 0.55, p.hold);
        if (away > 0.001) { x = lerp(home[0], tree[0], away); y = lerp(home[1], tree[1], away) - Math.sin(Math.PI * away) * 40; k = lerp(0.9, 0.5, away); }
        const perch = (d < 0.02 && away < 0.02) || away > 0.98;
        see(here, () => fowl(x, y, k, now * 9, { perch, flip: !!B.back && !perch, leaf: p.leaf > 0.02 && away < 0.02 }));
        if (p.hold > 0.02) ring(home[0], home[1], 13 * p.hold, GOLD, 0.7 * p.hold, 1.1); }
      g.restore();
    },
    dry({ s, now, p, B }) {
      // 山顶上的方舟，侧面看。上面七排短线是挪亚的岁数：六排一百满了，第七排亮起头一格（六百零一岁的头一天）；两边的水退下去不见，只剩几处水洼。
      // 然后顶盖掀起一块，挪亚的光往外看，水洼干了；最后两排月相数到二月二十七日，地上长出草
      zoomIn(p);
      const G = 198, h = (x) => { const e = ease(cl((Math.abs(x - 200) - 172) / 160)); return G + e * (50 + 5 * Math.sin(x * 0.031)); }, wet = 1 - p.cal, lid = ease(p.lid);
      air(0.42, 230); hills(230, L, R, 0.6);
      land(h, L, R, `rgb(${Math.round(lerp(62, 44, wet))},${Math.round(lerp(56, 43, wet))},${Math.round(lerp(52, 58, wet))})`, '232,206,160');
      if (p.dry < 0.99) water(0, 5, 0.05, lerp(226, 330, p.dry));
      { const a = cl((p.dry - 0.55) * 3) * wet * (1 - lid); if (a > 0.01) for (const [x, dy, w] of POOLS) { ell(x, h(x) + dy, w, w * 0.17); fill(`rgba(58,100,168,${0.85 * a})`); ink(LAMP, 0.8 * a, 0.9); ell(x - w * 0.2, h(x) + dy, w * 0.45, w * 0.06); ink(LAMP, 0.5 * a, 0.6); } }
      if (p.cal > 0.01) TUFTS.forEach(([x, dy, k], n) => plant('grass', x, h(x) + dy, k * ease(cl(p.cal * 2 - (n % 7) * 0.1)), now, n));
      box(200, G + 1, 250, { door: 2 });
      if (lid > 0.01) {
        const fy = G - 24, by = fy - 11.25, xa = 180, xb = 246, dx = 17.5, up = 26 * lid;
        quad([[xa, fy], [xb, fy], [xb + dx, by], [xa + dx, by]], '#05070e'); quad([[xa, fy], [xb, fy], [xb + dx, by], [xa + dx, by]], `rgba(255,226,158,${0.55 * lid})`); ink(GOLD, 1, 1.2);
        quad([[xa + dx, by], [xb + dx, by], [xb + dx * 0.72, by - up - 3], [xa + dx * 0.72, by - up - 3]], '#18203a'); ink(GOLD, 1, 1.3); for (let n = 1; n < 5; n++) seg(xa + dx + (66 * n) / 5, by, xa + dx * 0.72 + (66 * n) / 5, by - up - 3, PALE, 0.35, 0.6);
        const px = 221, py = fy - 8 - 5 * lid; haze(px, py, 60 * lid, 36 * lid, 0.8 * lid);
        see(lid, () => { for (const [tx, ty] of [[30, 208], [-90, 236], [372, 208], [488, 238]]) for (let n = 2; n < 11; n++) { ell(lerp(px, tx, n / 11), lerp(py, ty, n / 11), 1.1, 1.1); fill('rgba(255,226,158,0.75)'); } person(px, py, now, 1, 5, 1); });
      }
      see(1 - p.cal, () => { const pos = (i) => [51.5 + (i % 100) * 3, 48 + Math.floor(i / 100) * 11]; tally(700, 600 + (p.yr > 0.4 ? 1 : 0), pos, 6, 8); for (let r = 0; r < 6; r++) { ell(357, 45 + r * 11, 2, 2); fill('#ffe29e'); } if (p.yr > 0.4) { const a = cl((p.yr - 0.4) * 3); light(51.5, 110, 2.8, GOLD, a); ring(51.5, 110, 9, GOLD, 0.9 * a, 1.2); } });
      see(p.cal, () => { const n = B.moon ? ramp(s, 0.8, 5) * 27 : 0; for (let m = 0; m < 2; m++) for (let d = 0; d < 30; d++) phase(40.5 + d * 11, 58 + m * 30, 4.2, (d + 0.5) / 30, m === 0 ? 0.6 : d < n ? 1 : 0.12); seg(36, 74, 364, 74, PALE, 0.22, 0.6); if (n > 0.5) { const x = 40.5 + Math.min(26, Math.floor(n - 0.001)) * 11; ring(x, 88, 7.6, GOLD, 0.95, 1.4); if (n >= 26.99) haze(x, 88, 28, 28, 0.8); } });
      g.restore();
    },
    out({ now, p }) {
      // 方舟立在干地上。上帝的光在上面说话，门开了、跳板搭下来；「在地上多生多养」：地上先浮出淡淡的影子和一片散开的小点（还没有的，是要有的）；
      // 然后挪亚的光走在前头，一家人跟着下来；最后各样活物一族一族出来，各往各处去
      const v = p.voice, DOOR = [232, 196], lf = p.life, kd = p.kinds;
      air(0.4, 170); glory(226, 34, 0.25 + 0.75 * v, now, 62); hills(150, L, R, 0.8); ground(150, '#34323d');
      garden(150, 140, 1, now, (x, u, kind) => (kind !== 'grass' && kind !== 'flower') || (x > -30 && x < 440 && u < 0.84), 0.7);
      tevah({ open: 1, door: v > 0.3 ? 1 : 2 }); voice(232, 190, cl(v * 1.4 - 0.4 * p.fam));
      if (lf > 0.01) {
        for (const [x, y, d] of SPREAD) { const a = ease(cl(lf * 2.6 - d / 330)); if (a > 0.01) { ell(x, y, 1.3, 1.3); fill(`rgba(${LAMP},${0.75 * a * lf})`); } }
        see(0.62 * lf, () => { two(sheep, 300, 236, 0.62, 0.6); two(ox, 316, 284, 0.62, 0.6); two(deer, 60, 246, 0.6, 0.6); two(sheep, 130, 280, 0.5, 1.6); bird(88, 108, 0.7, 0.4); bird(104, 98, 0.8, 1.2); stork(312, 84, 0.6, 0.6); });
      }
      // 活物：[画法, 去哪里, 多大]
      const HERD = [[(x, y, k, t) => two(sheep, x, y, k, t), 300, 236, 0.62], [(x, y, k, t) => two(ox, x, y, k, t), 316, 284, 0.62], [(x, y, k) => two(lionf(now), x, y, k, 0), 384, 246, 0.42], [(x, y, k, t) => at(x, y, 0, () => { g.scale(-1, 1); two(deer, 0, 0, k, t); }), 50, 232, 0.6], [(x, y, k) => { lizard(x - 16, y + 7, k * 0.9, now + 2); lizard(x, y, k, now); }, 168, 280, 0.5]];
      HERD.forEach(([f, tx, ty, k], j) => { const a = ease(cl(kd * 2 - j * 0.2)); if (a <= 0.01) return; see(cl(a * 5), () => f(lerp(DOOR[0], tx, a), lerp(DOOR[1], ty, a), k * lerp(0.5, 1, a), a < 0.99 ? now * 4 + j : 0.6 + j)); });
      [[104, 98, 0], [312, 84, 1], [20, 128, 0]].forEach(([tx, ty, st], n) => { const a = ease(cl(kd * 2 - 0.3 - n * 0.2)); if (a <= 0.01) return; const x = lerp(DOOR[0], tx, a), y = lerp(DOOR[1] - 30, ty, a); see(cl(a * 5), () => { if (st) { stork(x - 34, y + 16, 0.55, now * 2.4 + 2); stork(x, y, 0.6, now * 2.4); } else { bird(x - 16, y + 10, 0.7, now * 5 + n + 2); bird(x, y, 0.8, now * 5 + n); } }); });
      // 一家八口：挪亚先出来
      for (let i = 7; i >= 0; i--) { const a = ease(cl(p.fam * 1.6 - i * 0.07)), [x, y] = way(lerp(1, 0.5 + i * 0.04, a)), r = i ? (i < 4 ? 3.8 : i === 4 ? 4.2 : 3.3) : 5.4; if (i) light(x, y - 2, r, GOLD, cl(a * 7)); else { const al = Math.max(ramp(v, 0.35, 0.7), cl(a * 7)); haze(x, y - 2, 30, 22, 0.6 * al); person(x, y - 2, now, al, r, 1); } }
    },
    altar({ now, p }) {
      // 干地上，方舟在远处。石头一块块垒成坛；牲畜和鸟被取来站在坛边，火起来时它们淡下去（不画宰杀）；烟一直升到上面那团金光里；
      // 最后：洪水的水淡淡地盖上来一下，又整片退到底不见，活物和人都在地上，亮着
      zoomIn(p);
      const AX = 200, AY = 250, top = AY - 39, Z = 1.5, GY = 240, b = p.build, f = p.fire, sm = p.smell, sp = p.spare;
      air(0.36, 180); glory(200, 30, 0.2 + 0.8 * sm, now, 72); hills(160, L, R, 0.8); ground(160, '#34323d');
      garden(160, 130, 1, now, (x, u, kind) => (kind !== 'grass' && kind !== 'flower') || (x > 40 && x < 370 && u > 0.12), 0.6);
      ark3(326, 184, 0.3, { open: 1, door: 1 });
      if (sm > 0.01) haze(AX, 226, 330 * sm, 50, 0.3 * sm);
      // 洪水的水线：出现，然后断开、散掉
      [[26, 214], [46, 226], [64, 210], [80, 228], [40, 244], [14, 232], [68, 246]].forEach(([x, y], i) => light(x, y, i < 3 ? 3.8 : i === 3 ? 4.2 : 3.3, GOLD, 0.95));
      // 被取来的：火起来就淡下去
      { const a = ramp(f, 0, 0.25) * (1 - 0.8 * ramp(f, 0.45, 0.95)) * (1 - sp); see(a, () => { sheep(292, 236, 0.5, 0.6); ox(350, 250, 0.42, 0.8); fowl(292, 262, 0.75, 0, { perch: 1 }); }); }
      // 活着的
      see(ease(sp), () => { two(lionf(now), 334, 280, 0.45, 0); at(74, 286, 0, () => { g.scale(-1, 1); two(deer, 0, 0, 0.5, 0.6); }); two(sheep, 306, 230, 0.55, 0.6); bird(70, 138, 0.75, now * 5); bird(88, 128, 0.85, now * 5 + 2); stork(318, 132, 0.6, now * 2.4); });
      // 坛和火：放大了画
      at(AX, GY, 0, () => {
        g.scale(Z, Z); g.translate(-AX, -AY);
        STONES.forEach(([x, r, w], i) => { const a = ease(cl(b * 13 - i)); if (a <= 0.01) return; see(a, () => { const y = AY - r * 13 - 18 * (1 - a); g.beginPath(); g.roundRect(x - w / 2, y - 12.4, w, 12.4, 4); fill('#3a3f58'); ink(LAMP, 0.9, 0.9); seg(x - w * 0.25, y - 4, x + w * 0.2, y - 3.4, PALE, 0.4, 0.5); seg(x - w * 0.1, y - 8.4, x + w * 0.28, y - 8, PALE, 0.3, 0.5); }); });
        if (f > 0.01) {
          see(cl(f * 4), () => { for (let n = 0; n < 5; n++) seg(AX - 30 + n * 5, top - 1 - (n % 2) * 3, AX + 12 + n * 5, top - 3 + (n % 2) * 2, WOODC, 1, 1.8); });
          haze(AX, top - 14, 70 * f, 46 * f, 0.9 * f);
          const flame = (x, hgt, w, n, c) => { const tx = x + Math.sin(now * 5 + n * 1.9) * w * 0.4, ty = top - 3 - hgt * (0.86 + 0.14 * Math.sin(now * 7 + n * 2.3)); shape([[x - w, top - 3], [x - w * 1.15, top - 3 - hgt * 0.4, tx, ty], [x + w * 1.15, top - 3 - hgt * 0.4, x + w, top - 3]]); g.closePath(); fill(c); };
          for (let n = 0; n < 7; n++) flame(AX - 26 + n * 8.6, (20 + ((n * 7) % 5) * 4) * f, 6.4, n, `rgba(${RED},0.9)`);
          for (let n = 0; n < 6; n++) flame(AX - 21 + n * 8.6, (14 + ((n * 5) % 4) * 3) * f, 4.6, n + 9, 'rgba(255,214,130,0.95)');
          for (let n = 0; n < 4; n++) flame(AX - 13 + n * 8.6, 9 * f, 3, n + 20, 'rgba(255,244,214,0.95)');
        }
      });
      // 烟
      if (f > 0.01) { const y0 = GY - 64 * Z, y1 = lerp(y0, lerp(104, 50, ease(sm)), ease(f)); for (let j = -3; j <= 3; j++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([AX + j * 3.4 * (1 + 2.2 * u) + Math.sin(u * 6 - now * 1.1 + j * 1.3) * (2 + 8 * u), lerp(y0, y1, u)]); path(pts); ink(sm > 0.4 ? '255,232,176' : LAMP, 0.62 * f * (1 - 0.12 * Math.abs(j)), 1.2); } }
      haze(112, 232, 40, 28, 0.6); person(112, 232, now, 1, 5.8, 1);
      // 「像这次所做的那样」：洪水的水又盖上来一下（淡淡的一层，水面在上头），然后整片退到底、不见了
      { const a = ramp(sp, 0.02, 0.2) * (1 - ramp(sp, 0.8, 0.98)), y0 = lerp(104, 300, ramp(sp, 0.3, 0.95)); if (a > 0.01) { g.fillStyle = `rgba(40,78,138,${0.5 * a})`; g.fillRect(L - 300, y0, R - L + 600, 700); for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, y0 + n * 4 + Math.sin(x * 0.045 + now * 0.9 + n * 1.3) * 2]); path(pts); ink(LAMP, a * (n ? 0.4 - n * 0.08 : 0.95), n ? 0.7 : 1.4); } } }
      g.restore();
    },
    turn({ now, p }) {
      // 中间是大地。里面一圈四样东西一直转：撒下的种子、暑天立着的庄稼、割下捆好的一捆和镰刀、落雪的光树枝；外面一圈太阳和月亮对着转（白天和黑夜）。转个不停
      const CX = 200, CY = 158, R0 = 44, R1 = 82, R2 = 120, k = p.on, a0 = -Math.PI * 0.75 + now * 0.09, a1 = now * 0.28;
      sky(1);
      for (const r of [R1, R2]) { g.beginPath(); for (let n = 0; n < 60; n += 2) { g.moveTo(CX + Math.cos((n / 60) * TAU) * r, CY + Math.sin((n / 60) * TAU) * r); g.arc(CX, CY, r, (n / 60) * TAU, ((n + 1) / 60) * TAU); } ink(r > 100 ? GOLD : PALE, 0.34 * k, 0.8); }
      // 大地
      g.save(); g.beginPath(); g.arc(CX, CY, R0, 0, TAU); g.clip(); air(0.34, CY + 30); hills(CY + 6, CX - 66, CX + 66, 0.7); ground(CY + 6, '#34323d'); plant('round', CX - 14, CY + 18, 0.46, now, 1); plant('wheat', CX + 15, CY + 25, 0.56, now, 2); plant('grass', CX - 2, CY + 33, 0.66, now, 3); g.restore(); ring(CX, CY, R0, LAMP, 0.95, 1.5); ring(CX, CY, R0 + 4, GOLD, 0.5, 0.8);
      // 日和夜
      { const sx = CX + Math.cos(a1) * R2, sy = CY + Math.sin(a1) * R2; see(k, () => { sun(sx, sy, 13, now, 1); moon(CX * 2 - sx, CY * 2 - sy, 1); }); }
      // 播种、暑、收割、寒
      const ICON = [
        (x, y) => { for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(x - 13, y + 4 + n * 4); g.quadraticCurveTo(x, y + 1 + n * 4, x + 13, y + 4 + n * 4); ink(PALE, 0.8, 0.9); } for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n / 5) % 1; ell(x - 8 + n * 4, lerp(y - 12, y + 3, t), 1.3, 1.6); fill(`rgba(255,226,158,${0.95 * (1 - t * 0.3)})`); } g.beginPath(); g.moveTo(x + 9, y + 3); g.quadraticCurveTo(x + 9, y - 3, x + 12, y - 5); ink(LEAF, 1, 1.1); g.beginPath(); g.moveTo(x + 9, y - 1); g.quadraticCurveTo(x + 6, y - 3, x + 5, y - 5); ink(LEAF, 1, 1.1); },
        (x, y) => { plant('wheat', x, y + 12, 0.8, now, 1); for (const d of [-9, 0, 9]) { g.beginPath(); for (let q = 0; q <= 8; q++) g.lineTo(x + d + Math.sin(q * 1.6 + now * 2 + d) * 1.6, y - 13 - q * 1.2); ink(RED, 0.85, 0.9); } },
        (x, y) => { for (let n = -3; n <= 3; n++) { seg(x - 4 + n * 0.6, y + 1, x - 4 + n * 3.2, y - 12, GOLD, 0.95, 1.1); seg(x - 4 + n * 0.6, y + 1, x - 4 + n * 2.4, y + 12, GOLD, 0.8, 1); ell(x - 4 + n * 3.2, y - 13, 1.2, 2); fill(`rgba(${GOLD},0.95)`); } seg(x - 8, y + 1, x, y + 1, WOODC, 1, 2.2); g.beginPath(); g.arc(x + 9, y - 4, 8, -2.5, 0.7); ink(LAMP, 1, 1.8); seg(x + 15, y + 1.5, x + 12, y + 10, WOODC, 1, 2); },
        (x, y) => { seg(x, y + 12, x, y - 3, PALE, 0.95, 1.6); for (const [dx, dy, e] of [[-9, -11, 0], [8, -12, 0], [-6, -2, 4], [7, -3, 5]]) seg(x, y - 3 + e, x + dx, y + dy + e, PALE, 0.9, 1.1); seg(x - 12, y + 12, x + 12, y + 12, '255,255,255', 0.9, 1.4); for (let n = 0; n < 6; n++) { const t = (now * 0.3 + n * 0.37) % 1, fx = x - 12 + ((n * 0.6180339) % 1) * 24 + Math.sin(now + n) * 1.5, fy = lerp(y - 15, y + 11, t); for (let q = 0; q < 3; q++) seg(fx + Math.cos(q * 1.047) * 1.9, fy + Math.sin(q * 1.047) * 1.9, fx - Math.cos(q * 1.047) * 1.9, fy - Math.sin(q * 1.047) * 1.9, '255,255,255', 0.95, 0.7); } },
      ];
      ICON.forEach((f, i) => { const a = a0 + (i * TAU) / 4, e = ease(cl(k * 2.6 - i * 0.45)); if (e <= 0.01) return; const x = CX + Math.cos(a) * R1, y = CY + Math.sin(a) * R1; see(e, () => { ell(x, y, 22, 22); fill('rgba(12,20,42,0.9)'); ring(x, y, 22, PALE, 0.35, 0.7); at(x, y, 0, () => { g.scale(1.25, 1.25); f(0, 0); }); }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
