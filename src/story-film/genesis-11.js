// 《创世记》第 11 章故事版的画面：一样的话、做砖、建塔、话搅乱了、分散；从闪到亚伯兰的家谱；离开吾珥，停在哈兰。
// 塔是两河流域的阶梯砖台：方的，一层比一层小，正面一道直上的台阶；没有盖完。不画后代欧洲画里绕圈的塔。
// 光的说法：话还一样的时候，人都是同一种金光、同一种圆弧；搅乱以后，颜色和弧线都不一样（弧线见第 10 章 tongues）。
// 闪的一支 淡金白；他拉 淡金白大一点；亚伯兰 金带光圈，撒莱 淡粉，罗得 青（第 12 章起全书沿用）；拿鹤 蓝白，密迦 淡紫，死去的儿子哈兰 浅陶。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { WOODC, arks } from './genesis-kit.js';
import { HAM, JAPH, RND, SHEM } from './genesis-9.js';
import { BRICK, tongues } from './genesis-10.js';

const SARAI = '250,206,218', LOT = '112,214,214', NAHOR = LAMP, MILCAH = '202,180,244', HARAN = '226,170,130';
const KINDS = [[JAPH, 1], [HAM, 2], [LAMP, 3], ['214,170,240', 2], ['236,222,120', 1], ['240,150,170', 3]];
/** 家谱：[多大年纪生了下一个, 之后又活了几年]，闪、亚法撒、沙拉、希伯、法勒、拉吴、西鹿、拿鹤、他拉 */
const LIFE = [[100, 500], [35, 403], [30, 403], [34, 430], [30, 209], [32, 207], [30, 200], [29, 119], [70, 0]];

export const BEATS = [
  { at: '说的是一样的话', set: 'same', dur: 7, p: { on: 1 } },
  { at: '人们往东边迁移的时候', set: 'move', dur: 8, p: { on: 1 } },
  { at: '把砖烧透', set: 'brick', dur: 7.5, p: { on: 1 } },
  { at: '拿沥青当灰泥', set: 'mortar', dur: 7.5, p: { on: 1 } },
  { at: '塔顶通到天上', set: 'tower', dur: 8, p: { h: 0.62 } },
  { at: '我们要给自己立名', set: 'tower', dur: 7.5, p: { h: 0.78, near: 1 } },
  { at: '要看看世人所建的城和塔', set: 'down', dur: 7.5, p: { on: 1 } },
  { at: '没有什么做不成的了', set: 'plan', dur: 7.5, p: { on: 1 } },
  { at: '搅乱他们的语言，让他们彼此', set: 'mix', dur: 8.5, p: { on: 1 } },
  { at: '把他们从那里分散到全地面上', set: 'scatter', dur: 8, p: { on: 1 } },
  { at: '不建那城了', set: 'stop', dur: 7, p: { on: 1 } },
  { at: '所以那城名叫巴别', set: 'babel', dur: 7.5, p: { on: 1 } },
  { at: '洪水过后两年', set: 'gen', dur: 7, p: { n: 1 } },
  { at: '亚法撒三十五岁生了沙拉', set: 'gen', dur: 8, p: { n: 4 } },
  { at: '法勒三十岁生了拉吴', set: 'gen', dur: 8, p: { n: 8, z: 1 } },
  { at: '后来又活了许多年', set: 'bars', dur: 8, p: { on: 1 } },
  { at: '他拉活到七十岁', set: 'three', dur: 7, p: { on: 1 } },
  { at: '后来哈兰比父亲先死', set: 'ur', dur: 7.5, p: { on: 1 } },
  { at: '都娶了妻子', set: 'wed', dur: 7, p: { on: 1 } },
  { at: '撒莱不能生育', set: 'empty', dur: 8, p: { on: 1 } },
  { at: '一同离开迦勒底人的吾珥', set: 'leave', dur: 8, p: { on: 1 } },
  { at: '他们到了哈兰，就住在那里', set: 'haran', dur: 7.5, p: { on: 1 } },
  { at: '他拉一共活了二百零五岁', set: 'haran', dur: 7.5, p: { on: 1, end: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.tower = { h: 0.06, near: 0 }; START.gen = { n: 0, z: 0 }; START.haran = { on: 0, end: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky } = K, T = tongues(K);
  const { along, bend, box, donkey, drying, earth, field, glory, gone, haze, hut, longTent, mould, mudpit, person, plant, quad, river, room, see, shape, sheep, son, talk, tent, tongue, town, trail, village, lamp } = T, { box: arkBox } = arks(K);
  const N = 6, TW = (n) => 236 - n * 37, TH = (n) => [30, 25, 22, 20, 18, 17][n];
  /** 阶梯砖塔：底边中间在 (x, y)，底宽 236。k 盖了几成（到 1 是六层都齐）；ghost 只画虚的轮廓 */
  const zig = (x, y, z, k, { ghost = 0, a = 1 } = {}) => see(a, () => at(x, y, 0, () => {
    g.scale(z, z); const f = k * N; let b = 0;
    for (let n = 0; n < N; n++) { const w = TW(n), h = TH(n), e = cl(f - n); if (e <= 0.02 && !ghost) break;
      if (ghost) { g.setLineDash([5, 5]); box(-w / 2, b - h, w, h, null, '255,226,158', 0.85, 1.2 / z); g.setLineDash([]); b -= h; continue; }
      const hh = h * e, c = ['#4c3a3c', '#533f3e', '#5a4440', '#614942', '#684e45', '#705448'][n]; box(-w / 2, b - hh, w, hh, c, BRICK, 1, 1.4);
      for (let q = 5; q < hh - 1; q += 5) seg(-w / 2 + 1, b - q, w / 2 - 1, b - q, BRICK, 0.2, 0.6); for (let q = -w / 2 + 11; q < w / 2 - 6; q += 22) box(q, b - hh, 5, hh, '#6a5048', BRICK, 0.7, 0.8);
      if (e < 0.98) for (let q = 0; q < 9; q++) { const u = RND[n * 9 + q]; box(-w / 2 + 4 + u * (w - 22), b - hh - 5, 10, 5, '#7c5a48', BRICK, 0.95, 0.8); }
      b -= hh; }
    if (!ghost && b < -8) { path([[-15, 0], [-8, b], [8, b], [15, 0]]); g.closePath(); fill('#7a5c4e'); ink(BRICK, 1, 1.2); for (let q = 0; q > b + 2; q -= 4.6) { const w = lerp(15, 8, q / b); seg(-w, q, w, q, BRICK, 0.75, 0.9); } }
  }));
  const zigTop = (y, z, k) => { const f = k * N; let b = 0; for (let n = 0; n < N; n++) { b += TH(n) * cl(f - n); } return y - b * z; };
  const spot = (n) => [RND[n * 3], RND[n * 3 + 1], RND[n * 3 + 2]];
  const plain = (now, y = 176, o = {}) => { field(y, now, { grass: 0, soil: '#3a3338', day: 0.34, ...o }); };
  /** 亚伯兰一家的光 */
  const abram = (x, y, now, r = 5.4, a = 1) => person(x, y, now, a, r, 0.8), sarai = (x, y, now, r = 4.6, a = 1) => son(x, y, SARAI, now, r, a), lot = (x, y, now, r = 4, a = 1) => son(x, y, LOT, now, r, a), terah = (x, y, now, r = 5.6, a = 1) => son(x, y, SHEM, now, r, a);
  /** 岁数：十年一排的短线 */
  const ticks = (x, y, n, c, a = 1) => { g.beginPath(); for (let i = 0; i < n; i++) { const px = x - 16 + (i % 10) * 3.6, py = y - Math.floor(i / 10) * 6.4; g.moveTo(px, py); g.lineTo(px, py - 4.4); } ink(c, a, 1.2); };

  /** 说着一样的话：人和人之间连着一样的细光点，一点点传过去（不画头顶的弧，那像 Wi-Fi） */
  const chain = (P, now, a = 1, up = 6) => { if (a <= 0.01) return; for (let n = 1; n < P.length; n++) { const [x0, y0] = P[n - 1], [x1, y1] = P[n], N = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 7)); for (let m = 0; m < N; m++) { const u = (m + ((now * 0.7) % 1)) / N; ell(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(Math.PI * u) * up, 1.1, 1.1); fill(`rgba(${GOLD},${0.85 * a * Math.min(1, 6 * u * (1 - u))})`); } } };
  /** 满地的人 [x, y, 远近, 离中间多远, 有没有帐篷]，和每个人的话从谁那里传来 */
  const CROWD = [[200, 206, 0.5, 0, 1], ...Array.from({ length: 110 }, (_, n) => { const [a, b, c] = spot(n), y = 150 + b * 110, x = L + a * (R - L); return [x, y, b, Math.hypot(x - 200, (y - 206) * 2), c]; }).filter((q) => q[3] >= 26)];
  const FROM = CROWD.map(([x, y, , d]) => { let best = null, far = 90; for (const q of CROWD) { const e = Math.hypot(q[0] - x, (q[1] - y) * 1.6); if (q[3] < d && e < far) { far = e; best = q; } } return best; });

  return {
    same({ now, p }) {
      // 满地的人都是同一种金光。中间一点先开口，一样的细光点一个传一个，传到哪里，哪里就亮起来
      const f = p.on * 420; sky(1); hills(140, L, R, 1); earth(140, '#262a3f', PALE, 0.55); haze(200, 206, 60 + f * 0.6, 40 + f * 0.2, 0.6 * p.on);
      CROWD.forEach(([x, y, b, d, c], n) => { if (!n) return; const on = cl((f - d) / 30); if (FROM[n]) chain([FROM[n], [x, y]], now, 0.8 * on, 4); light(x, y, 1.6 + b * 2, GOLD, 0.35 + 0.6 * on); if (c < 0.14) tent(x + 16, y + 3, 0.6 + b * 0.5, 0.8); });
      light(200, 206, 5.4, GOLD, 1);
    },
    move({ now, p }) {
      // 一长队人和牲口从左边的山地出来，往右（东）走；镜头跟着移，前面是两条河中间一大片平地；走到了，帐篷一顶顶支起来
      const k = ease(p.on), c = lerp(0, 330, k), go = k < 0.985 ? now * 5 : 0; field(166, now, { grass: 0, soil: '#3a3338' });
      g.save(); g.translate(-c, 0); for (const [x, w, h] of [[-330, 300, 80], [-120, 280, 96], [60, 260, 84], [210, 220, 54], [330, 160, 26]]) { shape([[x - w / 2, 168], [x - w * 0.25, 166 - h * 0.9, x - w * 0.05, 166 - h], [x + w * 0.2, 170 - h, x + w / 2, 168]]); g.closePath(); fill('#1e2848'); ink(LAMP, 0.7, 1.2); }
      river(bend([[430, 166, 1.5], [410, 184, 5], [446, 206, 9], [396, 236, 15], [430, 300, 26]]), now); river(bend([[650, 166, 1.5], [676, 184, 5], [640, 210, 9], [704, 240, 15], [670, 300, 26]]), now); for (const [x, y, h] of [[470, 190, 26], [628, 196, 26], [690, 200, 28], [500, 178, 20], [390, 196, 26]]) palm(x, y, h, 0.9); g.restore();
      for (let n = 0; n < 7; n++) { const a = ease(cl(p.on * 4 - 3 - n * 0.1)); tent(140 + (n * 37) % 160, 196 + (n % 3) * 16, (0.9 + (n % 3) * 0.16) * a, 0.95); }
      const S = lerp(-110, 0, k); for (let n = 0; n < 34; n++) { const [a, b, d] = spot(n + 40), x = 90 + n * 7.4 + S + (a - 0.5) * 8, y = 228 + b * 26 + Math.sin(n * 0.4) * 5; if (n % 9 === 4) donkey(x, y + 8, 0.42, go, 1); else if (n % 9 === 7) sheep(x, y + 6, 0.4, go); light(x, y - 4, 2.6 + d * 1.4, GOLD, 1); } person(346 + S, 238, now, 1, 5, 0.5);
    },
    brick({ now, p }) {
      // 左边一坑和着草的泥，前面一排排木框里脱出来的砖坯；右边砖窑点上火，越烧越旺，砖从泥色变成红的；旁边的人说着一样的话
      const k = p.on, f = ramp(k, 0.3, 1); plain(now, 150); mudpit(66, 196, 44, 13, now); drying(110, 206, 5, 4, cl(k * 1.6), 1); mould(74, 238, 0.7, 1);
      T.glow(322, 176, 130 * f + 10, 0.6 * f); const Kx = 322, Ky = 224; shape([[Kx - 54, Ky], [Kx - 54, Ky - 50, Kx - 40, Ky - 74], [Kx + 40, Ky - 74], [Kx + 54, Ky - 50, Kx + 54, Ky]]); g.closePath(); fill('#5a4038'); ink(BRICK, 1, 1.6); for (let r = 1; r < 10; r++) { seg(Kx - 53, Ky - r * 7.4, Kx + 53, Ky - r * 7.4, BRICK, 0.3, 0.7); for (let q = -4; q <= 4; q++) seg(Kx + q * 12 + (r % 2) * 6, Ky - r * 7.4, Kx + q * 12 + (r % 2) * 6, Ky - r * 7.4 + 7, BRICK, 0.24, 0.7); }
      for (const e of [-26, 0, 26]) { box(Kx + e - 8, Ky - 24, 16, 24, '#120c12', BRICK, 1, 1.2); if (f > 0.02) { g.fillStyle = `rgba(255,150,70,${0.5 * f})`; g.fillRect(Kx + e - 7, Ky - 23, 14, 23); for (const d of [-3, 3]) tongue(Kx + e + d, Ky, 20 * f, 6, now * 4 + e + d, f); } }
      for (let n = 0; n < 6; n++) box(Kx - 38 + n * 13, Ky - 82, 12, 8, f > 0.6 ? '#b0583a' : '#6a4a3a', BRICK, 1, 1); if (f > 0.05) for (let n = 0; n < 4; n++) { const P = []; for (let q = 0; q <= 1.001; q += 0.07) P.push([Kx - 20 + n * 13 + Math.sin(q * 6 - now + n) * (2 + q * 9), Ky - 84 - q * 92 * f]); path(P); ink(LAMP, 0.32 * f, 1.5); }
      for (const [x, y] of [[100, 180], [36, 180], [252, 214], [246, 244], [150, 188]]) { light(x, y, 3.6, GOLD, 1); } chain([[36, 180], [100, 180], [150, 188], [252, 214], [246, 244]], now, 0.9, 9);
    },
    mortar({ now, p }) {
      // 近看一堵砖墙：一层红砖，一道发亮的黑沥青，再一层红砖，一块块往上砌；右边一锅沥青冒着泡
      const k = p.on, W = 5, H = 6, M = W * H, done = 6 + k * (M - 7); plain(now, 160); const X = 34, Y = 250, w = 44, h = 20;
      for (let i = 0; i < M; i++) { const r = Math.floor(i / W), c = i % W, a = ease(cl(done - i)); if (a <= 0.01) continue; const x = X + c * (w + 2) + (r % 2) * 14, y = Y - r * (h + 6), up = 46 * (1 - a); if (a > 0.95 || c === 0) { box(x - 1, y, w + 4, 6, '#07080e', '150,150,190', 0.9, 0.9); seg(x + 4, y + 1.6, x + w - 10, y + 1.6, '196,204,240', 0.6, 0.9); } see(cl(a * 4), () => { box(x, y - h - up, w, h, (i * 7) % 3 ? '#9a5238' : '#8a4833', '255,200,160', 1, 1.3); for (let q = 0; q < 4; q++) seg(x + 6 + q * 9, y - h - up + 6 + (q % 2) * 6, x + 10 + q * 9, y - h - up + 6 + (q % 2) * 6, '60,28,22', 0.6, 1); }); if (a < 0.97) light(x + w / 2, y - h - up - 9, 4.4, GOLD, 1); }
      T.glow(332, 236, 80, 0.55); for (const e of [-16, 0, 16]) tongue(332 + e, 250, 20, 8, now * 4 + e, 0.95); shape([[298, 208], [294, 240, 318, 243], [346, 243], [370, 240, 366, 208]]); g.closePath(); fill('#5a3f38'); ink(BRICK, 1, 1.5); ell(332, 208, 34, 8.5); fill('#07080e'); ink(BRICK, 1, 1.4); for (let n = 0; n < 5; n++) { const t = (now * 0.4 + n * 0.23) % 1; ring(312 + n * 10, 208 + (n % 2) * 3 - 1, 1 + t * 4, '170,176,214', 0.9 * (1 - t), 1.1); } light(292, 196, 4, GOLD, 1); light(372, 194, 4, GOLD, 1);
    },
    tower({ now, p }) {
      // 平原上，一座阶梯砖塔一层层往上长。第二刻：四面的人都往塔下面收拢，城墙把他们围在里头，塔顶点起火
      const h = p.h, m = ease(p.near); plain(now, 180); for (const [x, y, s] of [[-60, 190, 30], [450, 192, 32], [-210, 196, 34], [600, 198, 34]]) palm(x, y, s, 0.85);
      for (const [x, y, z, n, s] of [[34, 206, 0.95, 4, 3], [366, 206, 0.95, 4, 12], [-90, 212, 0.9, 3, 20], [490, 212, 0.9, 3, 30]]) village(x, y, z, n, s, Math.min(1, h * 2 + 0.2)); zig(200, 226, 1.16, h); const ty = zigTop(226, 1.16, h);
      for (let n = 0; n < 60; n++) { const [a, b, c] = spot(n + 80), e = n % 2 ? 1 : -1, x0 = 200 + e * (30 + a * 330), y0 = 232 + b * 28, x1 = 200 + e * (6 + a * 120), y1 = 234 + b * 14; light(lerp(x0, x1, m), lerp(y0, y1, m), 2.4 + c * 1.5, GOLD, 0.95); }
      for (let n = 0; n < 9; n++) { const u = (now * 0.07 + n / 9) % 1; light(200 + Math.sin(n * 2) * 6, lerp(226, ty, u), 2.6, GOLD, Math.sin(Math.PI * u)); } for (const [n, e] of [[1, -1], [2, 1], [3, -1]]) if (h * N > n) light(200 + e * (TW(n) * 0.5 + 6) * 1.16, 226 - [30, 55, 77][n - 1] * 1.16 - 4, 3, GOLD, 1);
      if (m > 0.01) see(m, () => { for (const e of [-1, 1]) { const D = 1 - m; quad([[200 + e * (16 + 0), 262], [200 + e * (178 + D * 80), 262], [200 + e * (178 + D * 80), 244], [200 + e * 16, 244]], '#4a3c42', BRICK, 1, 1.5); for (let q = 24; q < 172; q += 18) box(200 + e * q - 4, 241, 8, 21, '#5d4c50', BRICK, 0.9, 1); box(200 + e * 21 - 6, 236, 12, 26, '#5d4c50', BRICK, 1, 1.3); } haze(200, ty - 10, 80, 44, 1); for (const e of [-8, 0, 8]) tongue(200 + e, ty, 22 - Math.abs(e) * 0.6, 8, now * 4 + e, 1); });
    },
    down({ now, p }) {
      // 从很高的地方看下去：城和塔只有一点点大。上帝的光从天的最上头一直下来，下来好远，才到塔顶上方
      const k = ease(p.on); sky(1); hills(224, L, R, 0.7); earth(226, '#33303a', BRICK, 0.6); for (const [x, y] of [[60, 236], [350, 238], [-80, 240], [480, 236]]) village(x, y, 0.36, 3, Math.abs(x)); zig(200, 240, 0.34, 0.78); for (let n = 0; n < 26; n++) { const [a, b] = spot(n + 20); light(150 + a * 100, 242 + b * 10, 1.1, GOLD, 0.9); }
      const y = lerp(10, 144, k); for (let n = 0; n < 9; n++) { const u = n / 9; if (lerp(10, 144, u) < y - 12) { ell(200, lerp(10, 144, u), 46 - u * 12, 7); ink('255,232,176', 0.36 * (0.4 + u * 0.6), 1); } } glory(200, y, 1, now, lerp(58, 46, k)); haze(200, 214, 90 * k, 40 * k, 0.9 * k);
    },
    plan({ now, p }) {
      // 上帝的光在旁边看着。没盖完的塔上，虚线往上一层层接下去，左右又冒出一座座还没有的塔和城：这才是开头
      const k = p.on; plain(now, 196); glory(64, 52, 1, now, 48); T.say(90, 74, 0.6, now, '255,232,176', 1, 70, 20, 0.4);
      for (const [x, y, z, d] of [[90, 214, 0.5, 0.45], [318, 214, 0.55, 0.55], [-60, 216, 0.6, 0.7], [470, 216, 0.6, 0.7]]) zig(x, y, z, 1, { ghost: 1, a: ramp(k, d, d + 0.25) });
      zig(200, 240, 0.86, 0.5); see(ramp(k, 0.02, 0.5), () => { g.save(); g.beginPath(); g.rect(0, lerp(170, -40, ease(cl(k * 1.6))), 400, 300); g.clip(); at(200, 240 - 77 * 0.86, 0, () => { let b = 0; for (let n = 0; n < 6; n++) { const w = 112 - n * 15, h = 17; g.setLineDash([4, 4]); box(-w / 2, b - h, w, h, null, '255,226,158', 0.9, 1.2); g.setLineDash([]); b -= h; } }); g.restore(); });
      for (let n = 0; n < 30; n++) { const [a, b, c] = spot(n + 60), x = 60 + a * 280, y = 246 + b * 14; light(x, y, 2.4 + c, GOLD, 1); }
    },
    mix({ s, now }) {
      // 塔身上近看六个人。开头都是金光、一串一样的细光点连着，砖一块接一块传过去；上帝的光照下来以后，颜色一个个变了，连着的光点断了，各人头上变成折线、点、波浪；要砖的递来了罐子，砖停住、掉在地上
      const k = ramp(s, 2.4, 5), P = [[44, 226], [106, 226], [170, 226], [236, 226], [300, 226], [360, 226]]; g.fillStyle = '#2c2430'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let r = 0; r < 26; r++) { const y = -40 + r * 13; seg(L, y, R, y, BRICK, 0.24, 0.8); } for (let r = 0; r < 26; r++) for (let x = L + (r % 2) * 20; x < R; x += 40) seg(x, -40 + r * 13, x, -27 + r * 13, BRICK, 0.16, 0.8); for (let x = L + 30; x < R; x += 90) box(x, -100, 16, 338, '#3a2e36', BRICK, 0.5, 1);
      g.fillStyle = '#5a4440'; g.fillRect(L - 300, 238, R - L + 600, 400); seg(L, 238, R, 238, BRICK, 1, 1.8); for (let r = 1; r < 6; r++) seg(L, 238 + r * 8, R, 238 + r * 8, BRICK, 0.3, 0.8);
      glory(200, 28, ramp(s, 1.6, 3), now, 56); haze(200, 150, 260 * k, 110 * k, 0.5 * k);
      P.forEach(([x, y], n) => { const [c, kind] = KINDS[n], a = ease(cl(k * 2 - n * 0.17)); see(1 - a, () => { light(x, y - 8, 6, GOLD, 1); }); if (n < 5) chain([[x + 8, y - 8], [P[n + 1][0] - 8, y - 8]], now, 1 - ease(cl(k * 2 - n * 0.17)), 0); if (a > 0.01) { light(x, y - 8, 6, c, a); ring(x, y - 8, 11, c, 0.5 * a, 1); talk(x, y - 10, kind, now + n, c, a, 44, -Math.PI / 2, 0.7); } });
      const br = (x, y, t = 0) => at(x, y, t, () => box(-10, -5, 20, 10, '#9a5238', '255,200,160', 1, 1.2)); if (k < 0.5) for (let n = 0; n < 5; n++) { const u = (now * 0.4 + n) % 5, i = Math.floor(u), f = ease(u - i); br(lerp(P[i][0], P[i + 1][0], f), 206 - Math.sin(Math.PI * f) * 14); }
      else { const f = ramp(s, 3.8, 4.8); for (const [n, e, t] of [[0, 20, 0.3], [2, -24, -0.5], [4, 26, 0.7]]) br(P[n][0] + e, lerp(206, 244, f * f), t * f); jar(P[1][0] + 28, 236, 26, 1); jar(P[3][0] + 28, 236, 20, 1); at(P[5][0] - 26, 236, 0.5, () => seg(0, 0, 0, -34, WOODC, 1, 3)); }
    },
    scatter({ now, p }) {
      // 人一股一股离开塔，每一股一种颜色、一种弧线，往不同的方向走到天边
      const k = p.on; plain(now, 132, { day: 0.26 }); zig(200, 176, 0.5, 0.78); haze(200, 150, 120, 60, 0.5 * (1 - k));
      const W = [[[180, 178], [120, 172], [40, 150], [-130, 140]], [[180, 180], [130, 200], [40, 214], [-160, 226]], [[192, 182], [170, 216], [120, 246], [70, 280]], [[210, 182], [236, 216], [280, 248], [330, 284]], [[220, 180], [276, 202], [360, 214], [560, 226]], [[220, 178], [284, 172], [364, 150], [540, 140]]];
      W.forEach((P, m) => { const F = along(P), [c, kind] = KINDS[m]; for (let n = 0; n < 15; n++) { const u = cl(k * 1.25 - 0.05 - n * 0.045) * 0.62; if (u <= 0) continue; const [x, y] = F(u), z = lerp(0.6, 1.2, cl((y - 140) / 110)), [a, b] = spot(n + m * 16); light(x + (a - 0.5) * 20 * z, y + (b - 0.5) * 12 * z, 3 * z, c, 1); if (n === 1 || n === 7) talk(x, y - 3, kind, now + n, c, 1, 22 * z); } });
    },
    stop({ now, p }) {
      // 夜里，没盖完的塔。工地上没有人了：砖散着，罐子倒着，梯子靠着墙，窑和火都灭了；最后几点光走远
      const k = p.on; sky(1); moon(322, 52, 0.95); hills(186, L, R, 0.9); earth(190, '#2c2a36', BRICK, 0.55); zig(172, 236, 1.05, 0.58); const ty = zigTop(236, 1.05, 0.58);
      at(262, 236, 0.2, () => { for (const e of [-6, 6]) seg(e, 0, e, -74, WOODC, 1, 2.2); for (let n = 1; n < 9; n++) seg(-6, -n * 8, 6, -n * 8, WOODC, 1, 1.6); }); for (const [x, y, t] of [[288, 248, 0.1], [306, 252, -0.3], [298, 240, 0], [328, 246, 0.5], [60, 250, 0.2], [40, 246, -0.2]]) at(x, y, t, () => box(-10, -5, 20, 10, '#7a4838', BRICK, 1, 1.1)); at(352, 250, 1.4, () => jar(0, 6, 28, 1));
      for (const e of [-7, 0, 7]) tongue(172 + e, ty, 20 * (1 - ramp(k, 0, 0.45)), 7, now * 4 + e, 1 - ramp(k, 0, 0.45)); if (k > 0.3) for (let n = 0; n < 3; n++) { const P = []; for (let q = 0; q <= 1; q += 0.08) P.push([166 + n * 6 + Math.sin(q * 6 - now + n) * (1 + q * 8), ty - 2 - q * 50]); path(P); ink(LAMP, 0.3 * ramp(k, 0.3, 0.6), 1.2); }
      [[90, -40, 0], [220, 392, 1], [150, 20, 2], [250, 360, 3], [120, 60, 4]].forEach(([a, b, n]) => { const x = lerp(a, b, ease(k)), y = lerp(250, 200, ease(k)); trail((u) => [lerp(a, x, u), lerp(250, y, u)], k > 0.02 ? 1 : 0, KINDS[n][0], 0.35, 10, 1); light(x, y, lerp(4, 2, k), KINDS[n][0], 1 - 0.3 * k); });
    },
    babel({ now, p }) {
      // 中间是空了的城和塔，暗着；天边一圈，一处处亮起不同颜色的火光和帐篷，各说各的，弧线没有两处一样
      const k = p.on; sky(1); hills(150, L, R, 1); earth(152, '#262838', PALE, 0.5); zig(200, 222, 0.7, 0.78, { a: 0.72 }); for (const [x, y, w, h] of [[92, 230, 34, 20], [132, 232, 26, 12], [252, 232, 40, 16], [300, 230, 22, 24]]) see(0.72, () => { box(x, y - h, w, h, '#3a2f38', BRICK, 1, 1.2); for (let q = 5; q < h; q += 5) seg(x, y - q, x + w, y - q, BRICK, 0.3, 0.7); });
      [[30, 176, 0], [92, 164, 1], [308, 164, 2], [372, 178, 3], [44, 246, 4], [356, 248, 5], [-90, 190, 2], [500, 190, 0], [-200, 230, 5], [620, 236, 1], [-20, 214, 3], [440, 222, 4]].forEach(([x, y, m], n) => { const a = ease(cl(k * 2.2 - (n % 6) * 0.2)), [c, kind] = KINDS[m], z = lerp(0.7, 1.2, cl((y - 160) / 90)); if (a <= 0.01) return; haze(x, y, 56 * a, 34 * a, 0.8 * a, c); tent(x + 20 * z, y + 4, 0.95 * z * a, 0.95); for (let q = 0; q < 4; q++) light(x - q * 8 * z + 4, y + (q % 2) * 5, 2.8 * z, c, a); talk(x, y - 4, kind, now + n, c, a, 34 * z, -Math.PI / 2, 0.75); });
    },
    gen({ now, p }) {
      // 一条路过去，一代一顶帐篷。每顶帐篷上面的短线是他生下一代时的岁数（十年一排）；一点光从这一顶传到下一顶，镜头跟着走。头两顶后面是方舟那座山；第三刻镜头退远，九代人一整排都看得见
      const n = p.n, D = 104, q = ease(p.z), zm = lerp(1, 0.385, q), c = lerp(Math.max(0, n - 1.6) * D, 0, q), X = (i) => 90 + i * D; sky(1); hills(172, L, R, 0.9); earth(174, '#2a2a3c', BRICK, 0.55); g.save(); g.translate(q * 8, 236 * (1 - zm)); g.scale(zm, zm); g.translate(-c, 0);
      if (c < 420) { shape([[20, 176], [84, 134, 108, 122], [176, 122], [200, 134, 264, 176]]); g.closePath(); fill('#1a2544'); ink(LAMP, 0.7, 1.1); arkBox(142, 123, 58, { door: 1 }); }
      const pts = []; for (let x = -420; x < 1500; x += 14) pts.push([x, 236 + Math.sin(x * 0.02) * 6]); for (const d of [-9, 9]) { path(pts.map(([x, y]) => [x, y + d])); ink(BRICK, 0.4, 1); }
      LIFE.forEach(([age], i) => { const a = ease(cl(n - i + 1)), x = X(i); if (a <= 0.01) return; if (i) trail((u) => [lerp(X(i - 1), x, u), 236 - Math.sin(Math.PI * u) * 22], a, '255,226,158', 0.95, 16, 1.5); const px = i ? lerp(X(i - 1), x, a) : x, py = 236 - Math.sin(Math.PI * a) * 22 * (i ? 1 : 0); longTent(x, 212, lerp(0.86, 1, q) * a, 0.95); ticks(x, 172, Math.round(age * cl(n - i + (i ? 0 : 0.6))), GOLD, 1); haze(px, py, 44, 26, 0.7); son(px, py, SHEM, now, i === 0 ? 6 : 5); if (i === 3) for (let m = 1; m < 3; m++) ring(px, py, 9 + m * 5, SHEM, 0.6 * a, 1); });
      g.restore();
    },
    bars({ now, p }) {
      // 八个人，一人一行：光后面拖出一条线，一百年一个结。闪五百年最长，到拿鹤只有一百一十九年；线下面的小点是后来生的儿女
      const k = p.on; sky(0.8); LIFE.slice(0, 8).forEach(([, y], i) => { const x0 = 58, py = 58 + i * 25, w = y * 0.56 * ease(cl(k * 1.35 - i * 0.045)); seg(x0, py, x0 + w, py, GOLD, 0.95, 2.4); haze(x0 + w / 2, py, w * 0.6 + 6, 12, 0.5); for (let m = 1; m * 56 <= w; m++) { ell(x0 + m * 56, py, 3, 3); fill('#ffe29e'); } for (let m = 0; m < Math.floor(w / 21); m++) { ell(x0 + 14 + m * 21, py + 7 + (m % 2) * 2, 1.5, 1.5); fill(`rgba(${SHEM},0.8)`); } son(x0 + w, py, SHEM, now, 4.4); light(x0, py, 2.6, SHEM, 0.9); }); hills(300, L, R, 0.4);
    },
    three({ now, p }) {
      // 他拉的帐篷前，三点光一个个出来：亚伯兰的金光最亮，拿鹤，哈兰。上面的短线是七十年
      const k = p.on; sky(1); hills(170, L, R, 0.9); earth(172, '#2a2a3c', BRICK, 0.55); longTent(200, 206, 1.7, 0.95); tent(40, 196, 1, 0.8); tent(362, 198, 1, 0.8); ticks(203, 140, Math.round(70 * cl(k * 2)), GOLD, 1);
      [[104, 240, NAHOR, 0.35], [296, 240, HARAN, 0.5], [200, 250, GOLD, 0.15]].forEach(([x, y, c, d]) => { const a = ease(cl(k * 2.2 - d * 2)), px = lerp(200, x, a), py = lerp(200, y, a); if (a <= 0.01) return; trail((u) => [lerp(200, x, u), lerp(200, y, u)], a, c, 0.6, 10, 1.1); if (c === GOLD) { haze(px, py, 80 * a, 40 * a, a); abram(px, py, now, 6.4); } else son(px, py, c, now, 5); }); terah(200, 198, now, 6);
    },
    ur({ now, p }) {
      // 吾珥城里，砖塔下面。哈兰的光灭了，只剩一圈；父亲他拉的光在旁边低下来，小小的罗得（青）留在圈边上
      const k = p.on, out = ramp(k, 0.3, 0.7); sky(1); dawn(0.3 * (1 - out)); hills(168, L, R, 0.6); earth(170, '#33303a', BRICK, 0.6); town(200, 184, 1.02, 1, 1 - 0.5 * out); village(40, 196, 1, 4, 14); village(366, 198, 1, 4, 24); village(-90, 200, 1, 4, 44); village(500, 200, 1, 4, 54); for (const [x, y, h] of [[96, 198, 34], [312, 198, 32]]) palm(x, y, h, 0.9);
      quad([[150, 222], [250, 222], [264, 248], [136, 248]], '#4a3430', '232,190,140', 0.9, 1.3); for (const v of [228, 235, 242]) seg(147, v, 254, v, '196,96,78', 0.55, 1.1);
      haze(200, 234, 74 * (1 - out) + 1, 36 * (1 - out) + 1, 1 - out, HARAN); light(200, 234, 9, HARAN, 1 - out); if (out > 0.01) { gone(200, 234, 10, out); } jar(262, 226, 14, 0.9);
      terah(lerp(112, 134, k), lerp(222, 232, out), now, 5.8, 1 - 0.25 * out); lot(lerp(250, 226, ramp(k, 0.4, 0.9)), 240, now, 3.6); abram(300, 236, now, 5); son(330, 244, NAHOR, now, 4.6);
    },
    wed({ now, p }) {
      // 两座泥砖房，门口都亮着灯。亚伯兰（金）和撒莱（淡粉）走到一起，拿鹤（蓝白）和密迦（淡紫）走到一起，地上铺着席子，摆着酒罐和饼
      const k = ease(cl(p.on * 1.3)); sky(1); hills(160, L, R, 0.6); earth(200, '#33303a', BRICK, 0.6); town(200, 176, 0.5, 1, 0.8); g.fillStyle = '#33303a'; g.fillRect(L - 300, 176, R - L + 600, 26); for (const x of [104, 296]) { T.home(x, 208, 1.15, { lit: 1, stair: x < 200 ? -1 : 1 }); quad([[x - 48, 228], [x + 48, 228], [x + 60, 254], [x - 60, 254]], '#5a4830', '226,194,130', 1, 1.2); for (let v = 1; v < 5; v++) seg(x - 48 - v * 2.4, 228 + v * 5.2, x + 48 + v * 2.4, 228 + v * 5.2, '226,194,130', 0.35, 0.8); jar(x - 36, 246, 20, 1); jar(x + 38, 244, 15, 1); }
      for (const x of [-120, 520]) T.home(x, 208, 1, { lit: 0.8, stair: 0 });
      for (const [x, m, h] of [[104, abram, (a, b) => sarai(a, b, now, 5.2)], [296, (a, b, n, r) => son(a, b, NAHOR, n, r), (a, b) => son(a, b, MILCAH, now, 5)]]) { haze(x, 236, 80 * k, 40 * k, k); m(lerp(x - 78, x - 10, k), 237, now, 5.6); h(lerp(x + 76, x + 12, k), 239); }
    },
    empty({ now, p }) {
      // 屋里，一盏油灯。一只铺好了布的草篮一直空着；撒莱的光在旁边。门外的月亮圆了又缺、缺了又圆，篮子还是空的
      const k = p.on; room(now, { door: 1, dayK: 0, warm: 0.6 }); const ph = (k * 2.5) % 1, mx = 340, my = 128; ell(mx, my, 11, 11); fill('#141f3b'); ink(PALE, 0.6, 0.8); { const w = Math.cos(ph * TAU), d = ph < 0.5 ? 1 : -1; g.beginPath(); for (let n = 0; n <= 14; n++) { const t = -Math.PI / 2 + (n / 14) * Math.PI; g.lineTo(mx + d * Math.cos(t) * 11, my + Math.sin(t) * 11); } for (let n = 14; n >= 0; n--) { const t = -Math.PI / 2 + (n / 14) * Math.PI; g.lineTo(mx + d * w * Math.cos(t) * 11, my + Math.sin(t) * 11); } g.closePath(); fill('#f0dca6'); }
      lamp(64, 196, 1, now, 1); box(48, 202, 34, 8, '#5a4030', WOODC, 1, 1); at(196, 206, 0, () => { g.scale(1.5, 1.5); ell(0, 0, 38, 11); fill('#2c2233'); ink('226,194,112', 1, 1.4); shape([[-33, 1], [-20, -6, 0, -4], [20, -6, 33, 1], [16, 8, 0, 8], [-16, 8, -33, 1]]); g.closePath(); fill('#6e3f48'); ink('240,190,170', 1, 1); for (const e of [-22, -13, -4, 5, 14, 23]) seg(e, -4 + Math.abs(e) * 0.08, e * 1.06, 7 - Math.abs(e) * 0.1, '240,206,170', 0.75, 1.1); ell(0, 1, 15, 3.4); fill('rgba(20,12,24,0.55)'); shape([[-38, 0], [-34, 22, -20, 25], [0, 28, 20, 25], [34, 22, 38, 0], [24, 11, 0, 11], [-24, 11, -38, 0]]); g.closePath(); fill('#5a4426'); ink('226,194,112', 1, 1.3); for (let n = -5; n <= 5; n++) seg(n * 6.4, 12 - Math.abs(n) * 1.5, n * 5, 25 - Math.abs(n) * 0.5, '226,194,112', 0.55, 0.8); for (const v of [15, 20]) { g.beginPath(); g.moveTo(-34 + v * 0.3, v - 5); g.quadraticCurveTo(0, v + 4, 34 - v * 0.3, v - 5); ink('226,194,112', 0.6, 0.8); } });
      const x = lerp(292, 268, ease(k)); haze(x, 196, 60, 40, 0.6, SARAI); sarai(x, 198, now, 6.4, 1 - 0.2 * k); abram(118, 196, now, 5, 0.8); const n = Math.floor(k * 30); for (let i = 0; i < 30; i++) seg(125 + i * 5.2, 72, 125 + i * 5.2, 63, i < n ? GOLD : PALE, i < n ? 0.95 : 0.22, 1.1);
    },
    leave({ now, p }) {
      // 吾珥城在右边，越来越远；他拉走在前头，亚伯兰、撒莱、罗得跟着，牵着驮东西的驴和羊，沿着大河往左（西北）走
      const k = ease(p.on), c = k * 150, go = k < 0.985 ? now * 5 : 0; sky(1 - 0.5 * k); dawn(0.6 * k); hills(170, L, R, 0.8); earth(172, '#33303a', BRICK, 0.6); g.save(); g.translate(c, 0); town(240, 186, 0.8 - 0.14 * k, 1, 0.8); for (const [x, y, h] of [[140, 190, 28], [20, 196, 32], [-120, 194, 30], [-260, 198, 32], [350, 192, 28]]) palm(x, y, h, 0.9); village(-190, 190, 0.7, 3, 9); g.restore();
      { const P = []; for (let x = L - 20; x <= R + 20; x += 12) P.push([x, 212 + Math.sin((x - c) * 0.012) * 6]); path([...P, ...[...P].reverse().map(([x, y]) => [x, y - 15])]); g.closePath(); fill('#24508c'); path(P); ink(LAMP, 0.9, 1.1); path(P.map(([x, y]) => [x, y - 15])); ink(LAMP, 0.8, 1); path(P.map(([x, y]) => [x, y - 7 + Math.sin(x * 0.08 + now) * 1.2])); ink(LAMP, 0.4, 0.8); }
      const s = lerp(90, 0, k), y = 244; donkey(236 + s, y + 8, 0.56, go, 1, -1); donkey(290 + s, y + 10, 0.52, go + 1, 1, -1); for (const [x, d] of [[330, 2], [350, 8], [372, 0]]) at(x + s, y + d + 6, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.48, go); }); trail((u) => [lerp(98 + s, 420, u), y + 14 + Math.sin(u * 30) * 1.6], 1, BRICK, 0.6, 40, 1.2);
      terah(98 + s, y, now, 6); abram(138 + s, y + 2, now, 5.8); sarai(166 + s, y - 2, now, 5); lot(194 + s, y + 3, now, 4.4);
    },
    haran({ now, p }) {
      // 北边的哈兰城，一条路从右边来，在城边停住，帐篷支起来；往迦南的路从这里往左下方接着走，空着没人。第二刻：他拉的光灭了只剩一圈，上面数满二百零五年；亚伯兰的光挪到往前的路口
      const k = p.on, e = p.end, out = ramp(e, 0.5, 0.95); sky(1); hills(160, L, R, 1); earth(164, '#2f2d3a', BRICK, 0.6); village(262, 172, 0.8, 5, 70); village(250, 186, 1.15, 6, 60); village(-140, 186, 0.9, 4, 80); village(560, 188, 1, 5, 90); for (const [x, y, z] of [[330, 184, 0.7], [180, 182, 0.6], [348, 190, 0.5]]) plant('round', x, y, z, now, x);
      for (const d of [-1, 1]) { shape([[420, 236 + d * 8], [300, 236 + d * 8, 214, 232 + d * 7], [110, 226 + d * 8, 60, 246 + d * 9], [10, 262 + d * 9, -60, 292 + d * 10]]); ink(BRICK, 0.6, 1.1); } for (let n = 0; n < 9; n++) { const u = n / 9; ell(lerp(112, -10, u), 236 + u * u * 34, 1.6, 1.2); fill(`rgba(${GOLD},${0.35 + 0.6 * e})`); }
      const s = lerp(170, 0, ease(cl(k * 1.2))), a = ramp(k, 0.75, 1), go = k < 0.8 ? now * 5 : 0; longTent(232, 220, 0.92 * a, 0.95); longTent(322, 222, 0.92 * a, 0.95); donkey(290 + s, 258, 0.5, go, a < 0.5 ? 1 : 0, -1); sheep(330 + s, 256, 0.46, go); sheep(350 + s, 262, 0.46, go);
      terah(196 + s, 238, now, 6, 1 - out); if (out > 0.01) gone(196 + s, 238, 7, out); const f = ease(e); abram(lerp(232, 128, f) + s, lerp(243, 236, f), now, 5.8); sarai(lerp(258, 150, f) + s, lerp(238, 244, f), now, 5); lot(lerp(280, 170, f * 0.6) + s, lerp(242, 252, f), now, 4.4);
      if (e > 0.01) see(cl(e * 4), () => { const n = Math.round(205 * cl(e * 1.7)), P = (i) => [80 + (i % 50) * 4.9, 58 + Math.floor(i / 50) * 13]; for (const [u, v, c, al] of [[n, 205, PALE, 0.22], [0, n, GOLD, 0.95]]) { g.beginPath(); for (let i = u; i < v; i++) { const [x, y] = P(i); g.moveTo(x, y); g.lineTo(x, y - (i % 10 ? 6 : 8.6)); } ink(c, al, 1.2); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
