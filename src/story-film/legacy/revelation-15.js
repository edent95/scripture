// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 15 章的画面：七位天使，掺着火的玻璃海，弹琴唱歌的人，天上的殿开了，七个金碗，殿里充满了烟。
// 光色照第 1、4 章开头的表：天使 = 暖白的光加细光；胜过兽的人 = 小灯一样的暖金；万国的人 = 几种颜色；烈怒 = 暗红的光，不画脸、不画影子。
// 第 15–22 章共用的零件写在这里：endProps(K) 返回 throne(K) 的全部，再加上（第 16 章以后从这一章 import）：
//   bowl(x, y, k, now, { full, tilt, a }) 浅口的金碗，(x, y) 是碗底，full 盛了几成，tilt 倾斜多少（弧度，绕碗沿）；
//   pour(x, y, x1, y1, now, k, w) 从碗里倒下来的一股暗红，k 倒到几成；harp(x, y, k, now, play) 小竖琴，(x, y) 是底；
//   linen(x, y, k, a, sash) 叠好的细麻衣和金带；robe(x, y, w, h, now, a, sash) 搭在木杆上的一幅细麻布和旁边的金带；tube(P, w0, w1, c, line) 一条粗细渐变的长条（蛇身、脖子、枝干），P(t) 给位置；
//   smoke(x, y, w, h, now, a, c, n) 一股往上散开的软烟；seven7 七位天使站的位置；host(now, a, o) 七位天使。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE, WOOD } from './luke-1.js';
import { ANGEL, BRIGHT, FIRE, NATIONS, RND, WARM } from './revelation-1.js';
import { throne } from './revelation-4.js';

export const WRATH = '206,66,44', BLOODY = '150,34,36';
/** 七位天使站的位置：[x, y] */
export const SEVEN = [[34, 226], [88, 238], [142, 246], [200, 249], [258, 246], [312, 238], [366, 226]];

export function endProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, T = throne(K), { angel, box, fade, haze, poly, shape } = T;
  const bowl = (x, y, k, now, { full = 1, tilt = 0, a = 1 } = {}) => fade(a, () => at(x, y - 20 * k, tilt, () => {
    g.scale(k, k); haze(0, 0, 54, 40, 0.7 * full, FIRE);
    ell(0, 0, 27, 6.4); fill('#5a3d1c'); ink('255,232,176', 1, 1);
    if (full > 0.02) { ell(0, lerp(4, 0.4, full), 24 * lerp(0.6, 1, full), 5.2 * lerp(0.6, 1, full)); fill(`rgb(${BLOODY})`); ell(-2, lerp(4, 0, full), 16 * full, 3 * full); fill(`rgba(${WRATH},0.95)`); for (let n = 0; n < 6; n++) { const u = -16 + n * 6.4 + Math.sin(now * 0.9 + n) * 2; seg(u, lerp(4, -1.6 + (n % 3) * 1.6, full), u + 5 * full, lerp(4, -1.6 + (n % 3) * 1.6, full), '255,150,96', 0.8 * full, 0.7); } }
    shape([[-27, 0], [-25, 15, -8, 17], [8, 17], [25, 15, 27, 0], [18, 6.6, 0, 6.6], [-18, 6.6, -27, 0]]); g.closePath(); const q = g.createLinearGradient(-27, 0, 27, 0); q.addColorStop(0, '#8a6228'); q.addColorStop(0.35, '#f0cf86'); q.addColorStop(0.6, '#c08f40'); q.addColorStop(1, '#7a5422'); fill(q); ink('255,236,190', 1, 1.1);
    for (let n = -3; n <= 3; n++) { shape([[n * 6.6, 7 + (3 - Math.abs(n)) * 0.3], [n * 5.4, 13, n * 2.4, 16.6]]); ink('110,74,30', 0.6, 0.8); } poly([[-8, 17], [-10, 20.5], [10, 20.5], [8, 17]], '#a87a34', '255,232,176', 1, 1);
  }));
  /** 倒下来的一股：上头细、下头散开 */
  const pour = (x, y, x1, y1, now, k, w = 5) => { if (k <= 0.01) return; const A = [], B = [], Y = (t) => lerp(y, y1, t), X = (t) => lerp(x, x1, 1 - (1 - t) ** 2); for (let t = 0; t <= k + 0.001; t += 0.05) { const q = w * (0.5 + t * 1.1) + Math.sin(t * 9 - now * 4) * w * 0.14; A.push([X(t) - q, Y(t)]); B.push([X(t) + q, Y(t)]); } if (A.length < 2) return; haze(X(k), Y(k), w * 9, w * 7, 0.8, WRATH); const q = g.createLinearGradient(0, y, 0, y1); q.addColorStop(0, `rgba(${WRATH},0.95)`); q.addColorStop(1, `rgba(${BLOODY},0.75)`); path([...A, ...B.reverse()]); g.closePath(); fill(q); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 20], t = (now * 0.5 + u) % 1; if (t > k) continue; ell(X(t) + (v - 0.5) * w * (1 + t * 2), Y(t), 1.3, 2.6); fill('rgba(255,170,110,0.9)'); } };
  const harp = (x, y, k, now = 0, play = 0, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-17, 0], [-20, -12, -16, -16], [16, -16], [20, -12, 17, 0]]); g.closePath(); fill('#8a6230'); ink('255,226,164', 1, 1.4); for (const e of [-1, 1]) for (const [c, w] of [['110,74,34', 5], ['255,226,164', 1.8]]) { shape([[e * 14, -15], [e * 24, -34, e * 16, -58]]); ink(c, 1, w); } box(-22, -61, 44, 5, '#c89a4c', '255,240,200', 1, 1.1); for (let n = -5; n <= 5; n++) { const w = play * Math.sin(now * 24 + n * 2) * 0.9; shape([[n * 2.6, -56], [n * 2.5 + w, -34, n * 2.2, -9]]); ink('255,246,220', 0.9, 0.8); } }));
  /** 叠好的一摞细麻衣，金带搭在上面垂下来；(x, y) 是底边中间，宽约 90 */
  const linen = (x, y, k, a = 1, sash = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -18, 84, 46, 0.9, BRIGHT); for (let n = 0; n < 4; n++) { const w = 45 - (n % 2) * 1.6, Y = -n * 7; poly([[-w, Y], [-w - 3.4, Y - 3.5, -w, Y - 7], [w - 2, Y - 7], [w, Y]], ['#cfd8ec', '#dde4f4', '#e8edf8', '#f4f7fd'][n], '128,142,190', 1, 1); seg(-w + 3, Y - 3.4, w - 4, Y - 3.4, '150,164,206', 0.55, 0.7); }
    if (sash) { poly([[-2, -28.6], [12, -28.6], [12, -1], [15, 10, 12, 20], [0, 20], [2, 10, -2, -1]], '#d8a850', '255,240,200', 1, 1.1); for (let n = 0; n < 7; n++) seg(0, -24 + n * 6, 11, -24 + n * 6, '130,88,34', 0.7, 0.8); for (let n = 0; n < 5; n++) seg(1.4 + n * 2.5, 20, 1 + n * 2.7, 26, '255,226,158', 1, 1.1); } }));
  /** 一幅细麻布对折搭在木杆上，(x, y) 是杆上中间，w 宽 h 长；sash 旁边另挂一条金带，露出几成 */
  const robe = (x, y, w, h, now, a = 1, sash = 1) => { fade(a, () => { haze(x, y + h * 0.5, w * 1.1, h * 0.9, 0.8, BRIGHT); const q = w / 2, d = Math.sin(now * 0.7 + x) * 1.4; poly([[x - q + 5, y - 3], [x + q + 5, y - 3], [x + q + 7 + d, y + h * 0.8], [x - q + 9 + d, y + h * 0.8]], '#b4c0dc', '128,142,190', 1, 1); const B = []; for (let n = 0; n <= 10; n++) B.push([x + q - (n / 10) * w + d, y + h + Math.sin(n * 1.9 + x) * 2.4]); poly([[x - q, y - 4], [x + q, y - 4], ...B], '#f3f6fd', '128,142,190', 1, 1.3); for (let n = 1; n < 8; n++) { const u = x - q + (n / 8) * w; shape([[u, y + 2], [u + 3 + d, y + h * 0.5, u - 1 + d, y + h - 3]]); ink('150,164,206', n % 2 ? 0.75 : 0.4, n % 2 ? 1.3 : 3); } for (let n = 0; n < 22; n++) { const u = x - q + ((n + 0.5) / 22) * w + d; seg(u, y + h, u - 0.6, y + h + 6, '214,224,246', 0.9, 0.9); } });
    fade(sash, () => { const X = x + w / 2 + 22, H = h * 1.06; poly([[X - 6, y - 4], [X + 6, y - 4], [X + 8, y + H * 0.5, X + 5, y + H], [X - 7, y + H], [X - 4, y + H * 0.5, X - 6, y - 4]], '#d8a850', '255,240,200', 1, 1.2); for (let n = 1; n < 9; n++) poly([[X - 3.6, y + n * H * 0.11], [X, y + n * H * 0.11 - 4], [X + 3.6, y + n * H * 0.11], [X, y + n * H * 0.11 + 4]], '#a87430'); for (let n = 0; n < 5; n++) seg(X - 6 + n * 2.6, y + H, X - 7 + n * 2.8, y + H + 9, '255,226,158', 1, 1.1); haze(X, y + H * 0.5, 30, H * 0.6, 0.6); }); };
  const tube = (P, w0, w1, c, line, lw = 1.2, n = 26) => { const A = [], B = []; for (let m = 0; m <= n; m++) { const t = m / n, [x, y] = P(t), [x0, y0] = P(Math.max(0, t - 0.01)), [x1, y1] = P(Math.min(1, t + 0.01)), d = Math.atan2(y1 - y0, x1 - x0), w = lerp(w0, w1, t) / 2; A.push([x + Math.sin(d) * w, y - Math.cos(d) * w]); B.push([x - Math.sin(d) * w, y + Math.cos(d) * w]); } path([...A, ...B.slice().reverse()]); g.closePath(); fill(c); if (line) { path(A); ink(line, 1, lw); path(B); ink(line, 1, lw); } };
  const smoke = (x, y, w, h, now, a = 1, c = '206,212,232', n = 16) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const [u, v, z] = RND[(m * 7 + 11) % 400], t = (now * (0.05 + z * 0.03) + v) % 1, r = lerp(w * 0.3, w * 0.75, t); haze(x + (u - 0.5) * w * lerp(0.7, 2.1, t) + Math.sin(now * 0.5 + m) * 6, y - t * h, r, r * 0.8, 1.15 * a * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.1)), c); } };
  const host = (now, a = 1, { k = 0.62, dy = 0, out = 1 } = {}) => SEVEN.forEach(([x, y], n) => angel(lerp(200, x, out), y + dy, now + n, cl((Array.isArray(a) ? a[n] : a * 7 - n)), k));
  return { ...T, bowl, harp, host, linen, pour, robe, smoke, tube };
}

export const BEATS = [
  { at: '天上有另一个兆头', set: 'sign', dur: 7, p: {} },
  { at: '掌管着七样灾害', set: 'share', dur: 7.5, p: {} },
  { at: '掺着火', set: 'sea', dur: 7, p: { fire: 1 } },
  { at: '拿着上帝的琴', set: 'harps', dur: 7, p: { come: 1 } },
  { at: '摩西（传下犹太律法的人）的歌', set: 'song', dur: 8, p: {} },
  { at: '你的道路公义又真实', set: 'way', dur: 7, p: {} },
  { at: '万国都要来', set: 'nations', dur: 7.5, p: {} },
  { at: '就是见证的帐幕', set: 'temple', dur: 7, p: { door: 1 } },
  { at: '七位天使从殿里出来', set: 'temple', dur: 7, p: { door: 1, out: 1 } },
  { at: '胸前束着金带', set: 'linen', dur: 7, p: {} },
  { at: '把七个金碗给了七位天使', set: 'give', dur: 8, p: {} },
  { at: '碗里盛满了', set: 'full', dur: 7, p: {} },
  { at: '殿里充满了烟', set: 'smoke', dur: 7.5, p: { fill: 1 } },
  { at: '没有人能进殿', set: 'smoke', dur: 7, p: { fill: 1, wait: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { sea: { fire: 0 }, harps: { come: 0 }, temple: { door: 0, out: 0 }, smoke: { fill: 0, wait: 0 } });

const sets = (K) => {
  const { g, ell, fill, hills, ink, light, path, seg, sky } = K, T = endProps(K), { angel, bow, bowl, box, cloud, fade, flame, glass, harp, haze, heaven, host, lamb, living, one, poly, robe, seat, shape, smoke, temple, words } = T;
  /** 玻璃海里的火：水面底下一条条横着的红光，软边，慢慢地动 */
  const inFire = (y, now, a) => { if (a <= 0.01) return; g.save(); g.beginPath(); g.rect(L, y, R - L, 600); g.clip(); for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 150], x = L + u * (R - L), Y = y + 8 + v * 130, q = 0.7 + 0.3 * Math.sin(now * 0.9 + w * 9); haze(x, Y, 46 + w * 50, 9 + v * 13, 1.5 * a * q, n % 3 ? FIRE : '255,96,60'); } for (let n = 0; n < 34; n++) { const u = (n * 0.618) % 1, [, , w] = RND[n + 230], v = ((n * 7) % 11) / 11, k = 0.7 + v * 0.8; flame(L + u * (R - L), y + 26 + v * 100, 7 * k, (17 + w * 14) * k, now * 0.45, 0.62 * a, n); } g.restore(); };
  /** 站在海上的人，琴在身边：[x, y, 大小] */
  const CHOIR = [[62, 186, 0.86], [158, 180, 0.8], [246, 184, 0.84], [334, 180, 0.8], [24, 250, 1.15], [118, 256, 1.25], [214, 252, 1.2], [310, 258, 1.25], [392, 246, 1.1], [-40, 200, 0.9], [-120, 246, 1.15], [-200, 196, 0.9], [-290, 244, 1.15], [-370, 200, 0.9], [450, 200, 0.9], [520, 250, 1.15], [600, 196, 0.9], [690, 248, 1.15], [770, 200, 0.9]];
  const choir = (now, k, play = 1, dy = 0) => CHOIR.forEach(([x, y, z], n) => { const q = ease(cl(k * 1.6 - RND[n][0] * 0.6)); harp(x + 17 * z, y + 4 + dy, z * 0.78, now + n, play, q); light(x - 13 * z, y - 14 * z + dy, 6.6 * z, '255,226,170', q); });

  return {
    sign({ s, now }) {
      // 天上的云往两边退开，露出一大片亮，里面一点一点出现七颗光
      const k = ramp(s, 0.2, 5); sky(1); haze(200, 116, 300 * k, 170 * k, 1.5 * k, WARM); for (let n = 0; n < 7; n++) { const u = n / 3 - 1, a = ramp(s, 2.4 + n * 0.35, 3.8 + n * 0.35); angel(200 + u * 130, 102 + u * u * 30, now + n, a, 0.42); } for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 8; n++) cloud(200 + e * (lerp(16, 176, k) - r * 22 + n * 62), 74 + r * 54 + (n % 3) * 8, 58, n + r * 5 + (e + 1) * 3, 1, n < 2 ? ANGEL : LAMP);
      hills(262, L, R, 0.8); g.fillStyle = '#141c38'; g.fillRect(L, 261, R - L, 300);
    },
    share({ s, now }) {
      // 高处一大团暗红，分成七份，落到七位天使那里，上头的就没有了
      heaven(now, { rim: 1 }); const k = ramp(s, 1.4, 6.4); haze(200, 56, 230, 100, 1.5 * (1 - k), WRATH); for (let n = 0; n < 9; n++) cloud(200 + (RND[n][0] - 0.5) * 190, 62 + (RND[n][1] - 0.5) * 40, 56, n, (1 - k) * 0.95, '255,140,96', '116,36,36'); host(now, 1, { k: 0.66, dy: -26 }); for (let n = 0; n < 7; n++) { const u = n / 3 - 1, X = 200 + u * 166, Y = 200 - u * u * 23 - 62, q = ease(cl(k * 1.9 - Math.abs(n - 3) * 0.22)); if (q < 0.02) continue; for (let m = 0; m < 6; m++) { const t = q * (1 - m * 0.07 * (1 - q)); haze(lerp(200 + u * 60, X, t), lerp(62, Y, t), 27, 22, 0.55, WRATH); } const px = lerp(200 + u * 60, X, q), py = lerp(62, Y, q); smoke(px, py + 16, 15, 44, now + n * 3, 1.3 * q, '214,72,50', 9); haze(px, py + 14, 12, 8, 1.5 * q, '255,150,90'); }
    },
    sea({ now, p }) { heaven(now); bow(200, 62, 84, now, 1); seat(200, 68, 0.82, now); glass(now, { y: 138 }); inFire(140, now, p.fire); },
    harps({ now, p }) { heaven(now); haze(200, 20, 280, 130, 1, WARM); glass(now, { y: 138 }); inFire(140, now, 0.4); choir(now, p.come, 1); },
    song({ s, now }) {
      // 左边：从前过海，两堵水墙中间一条干路，人都走过去了；右边：羔羊。下面是弹琴的人
      const a = ramp(s, 0.2, 2.2), b = ramp(s, 3.2, 5.4); sky(1); g.fillStyle = '#1b2752'; g.fillRect(L, 176, R - L, 400);
      fade(a, () => { haze(96, 116, 150, 100, 0.8, LAMP); g.fillStyle = '#6a5a50'; poly([[86, 58], [106, 58], [150, 178], [42, 178]], '#6a5a50', STONE, 0.7, 1); for (const e of [-1, 1]) { const X = (u) => 96 + e * u; poly([[X(10), 56], [X(54), 178], [X(118), 178], [X(124), 90, X(100), 46], [X(60), 36, X(10), 56]], '#2c5296', LAMP, 1, 1.4); for (let n = 1; n < 11; n++) { const y = 56 + n * 11.5, a0 = lerp(10, 54, n / 10.6), pts = []; for (let q = 0; q <= 1.001; q += 0.08) pts.push([X(lerp(a0 + 2, 117, q)), y + Math.sin(q * 14 + now * 1.4 + n * 2) * 2.4]); path(pts); ink('190,220,255', n % 2 ? 0.7 : 0.35, 1.1); } for (let n = 0; n < 7; n++) { ell(X(14 + n * 14), 52 - Math.sin((n / 6) * Math.PI) * 10 + Math.sin(now * 1.6 + n) * 1.4, 7, 4); fill('rgba(236,246,255,0.9)'); } } for (let n = 0; n < 22; n++) { const [u, v] = RND[n + 60], t = (u + now * 0.035) % 1, w = lerp(38, 7, t); light(96 + (v - 0.5) * 2 * w, lerp(172, 64, t), lerp(3.6, 1.7, t), LAMP, Math.min(1, Math.sin(Math.PI * t) * 3)); } });
      fade(b, () => { haze(306, 116, 140, 110, 0.9, WARM); poly([[226, 178], [250, 150, 306, 148], [364, 150, 390, 178]], '#33426a', LAMP, 0.7, 1.2); }); lamb(304, 156, 1.24, now, { a: b, dir: -1, seven: b });
      for (let n = 0; n < 9; n++) { const x = -8 + n * 52, y = 238 + (n % 2) * 13, q = n < 5 ? a : b; harp(x + 13, y, 0.62, now + n, q); light(x - 9, y - 12, 4.6, '255,226,170', 1); if (n % 2 === 0) words(x + 13, y - 34, n < 5 ? 96 : 304, n < 5 ? 100 : 130, q, now + n, WARM, { bend: -8, n: 7, sp: 0.2 }); } for (let n = 0; n < 9; n++) for (const e of [-1, 1]) { const x = 200 + e * (262 + n * 52), y = 238 + (n % 2) * 13; harp(x + 13, y, 0.62, now + n, 1); light(x - 9, y - 12, 4.6, '255,226,170', 1); }
    },
    way({ s, now }) {
      // 一条笔直的金路从脚下一直铺到宝座前，人走在上面
      heaven(now); bow(200, 48, 84, now, 1); seat(200, 54, 0.78, now); const k = ramp(s, 0.2, 4.6), Y = (t) => lerp(300, 118, t ** 0.7), W = (t) => lerp(92, 13, t ** 0.7); poly([[200 - W(0), 300], [200 - W(k), Y(k)], [200 + W(k), Y(k)], [200 + W(0), 300]], '#a87c3a', '255,236,184', 1, 1.6); haze(200, 230, 130, 90, 0.8 * k, WARM); for (let n = 1; n < 15; n++) { const t = (n / 15) ** 1.4; if (t > k) break; seg(200 - W(t), Y(t), 200 + W(t), Y(t), '255,240,200', 0.55, 1); const o = n % 2 ? 0.34 : -0.2; seg(200 + W(t) * o, Y(t), 200 + W((n + 1) / 15) * o, Y(Math.min(k, ((n + 1) / 15) ** 1.4)), '255,240,200', 0.4, 1); } for (let n = 0; n < 24; n++) { const [u, v] = RND[n + 90], t = cl(k * 1.1 - u * 0.75) * 0.9; if (t <= 0.02) continue; light(200 + (v - 0.5) * 1.5 * W(t), Y(t) - 3, lerp(6, 2.4, t), '255,232,180', 1); }
    },
    nations({ s, now }) {
      // 四面八方、几种颜色的光走过来，到了宝座前低下去
      heaven(now, { rim: 0 }); bow(200, 78, 92, now, 1); seat(200, 84, 0.9, now); const k = ramp(s, 0.2, 5.2), d = ramp(s, 4.4, 7); haze(200, 212, 260, 70, 0.8 * k, WARM); for (let n = 0; n < 84; n++) { const [u, v, w] = RND[n + 40], e = n % 2 ? 1 : -1, q = ease(cl(k * 1.5 - u * 0.5)), X1 = 200 + e * (16 + w * 190), Y1 = 178 + v * 76, x = lerp(200 + e * (330 + u * 280), X1, q), y = lerp(150 + v * 110, Y1, q) - Math.abs(Math.sin(q * 16)) * 2 * (1 - q) + d * 7; ell(x, y + 7 - d * 6, 6 + d * 2, 1.8); fill('rgba(8,12,30,0.5)'); light(x, y, lerp(4.4, 3.6, d), NATIONS[n % 6], 1); }
    },
    temple({ now, p }) { heaven(now); haze(200, 120, 230, 160, 0.9 * (0.4 + p.door), WARM); temple(200, 232, 1.22, now, { door: p.door, glow: 0.6 + p.door }); if (p.out > 0.01) for (let n = 0; n < 7; n++) { const q = ease(cl(p.out * 1.7 - Math.abs(n - 3) * 0.2)), [x, y] = [[34, 212], [84, 236], [138, 250], [200, 256], [262, 250], [316, 236], [366, 212]][n]; angel(lerp(200, x, q), lerp(186, y, q), now + n, cl(q * 5), lerp(0.3, 0.6, q)); } },
    linen({ s, now }) {
      // 七幅细麻布搭在长杆上，一幅一幅亮起来，旁边各挂一条金带；天使的光在高处一排
      heaven(now); haze(200, 20, 260, 90, 0.9, WARM); for (let n = 0; n < 7; n++) angel(68 + n * 44, 34 - Math.sin((n / 6) * Math.PI) * 14, now + n, 1, 0.36); for (const [c, w] of [['70,46,22', 6], ['176,130,80', 3.6]]) seg(L, 108, R, 108, c, 1, w); for (let n = -3; n <= 3; n++) { const x = 184 + n * 128, t = Math.abs(n) * 0.5; robe(x, 108, 76, 116, now, ramp(s, t, t + 1.6), ramp(s, t + 2, t + 3.4)); }
    },
    give({ s, now }) {
      // 四个活物里的一个在左边，金碗一只一只飞到七位天使跟前
      heaven(now); haze(96, 130, 170, 130, 0.8, WARM); living(0, 96, 146, 0.78, now); const P = [[212, 58], [282, 42], [348, 66], [238, 138], [326, 142], [222, 216], [304, 222]]; P.forEach(([x, y], n) => { const q = ramp(s, 0.6 + n * 0.72, 2.4 + n * 0.72), X = lerp(128, x + 28, q), Y = lerp(196, y + 26, q) - Math.sin(Math.PI * q) * 34; angel(x - 10, y, now + n, 1, 0.52); if (q > 0.01) bowl(X, Y, 0.62, now, { full: 1, a: cl(q * 8) }); });
    },
    full({ s, now }) {
      // 一只金碗走近看：暗红的光一点一点满到碗沿
      heaven(now, { rim: 1 }); const k = ramp(s, 0.2, 5); haze(200, 140, 260, 150, 1.1 * k, WRATH); haze(200, 20, 240, 80, 0.8, WARM); smoke(200, 128, 74, 120, now, 0.55 * k, '222,96,64', 12); bowl(200, 246, 4.4, now, { full: Math.max(0.03, k) }); for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 10], t = (now * 0.16 + w) % 1; ell(200 + (u - 0.5) * 170, 154 - t * 110, 1.8, 1.8); fill(`rgba(255,150,90,${0.9 * k * Math.sin(Math.PI * t)})`); }
    },
    smoke({ now, p }) {
      const f = p.fill, w = ease(p.wait); heaven(now); haze(200, 110, 240, 170, 1.3, WARM); temple(200, 232, 1.22, now, { door: 1, glow: 1.6 }); smoke(200, 214, 84, 230, now, 1.1 * f, '228,226,232', 26); smoke(200, 200, 60, 130, now + 9, 1.1 * f, '255,232,190', 14); for (let n = 0; n < 7; n++) haze(200 + (RND[n][0] - 0.5) * 120, 200 - n * 18, 74 * f, 46 * f, 0.7 * f, '224,222,230'); if (w > 0.01) { for (let n = 0; n < 7; n++) { const X = [26, 74, 122, 200, 278, 326, 374][n], Y = [196, 218, 238, 252, 238, 218, 196][n]; if (n === 3) continue; angel(X, Y - 10, now + n, w, 0.44); bowl(X + (X < 200 ? 20 : -20), Y + 10, 0.44, now, { a: w }); } angel(182, 244, now, w, 0.44); bowl(204, 264, 0.44, now, { a: w }); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
