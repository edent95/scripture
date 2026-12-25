// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 5 章的画面：七个印封着的书卷、没有谁能打开、狮子与羔羊、新歌、天地都在唱。光色与零件照第 1、4 章。
// 零件 book(K) 给第 6 章用：tube 横放的书卷和七个印，lyre 琴，bowl 金碗，crowd 六种颜色的一大群人。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE } from './luke-1.js';
import { BRIGHT, ELDER, LEAF, NATIONS, RND, SEER, WARM } from './revelation-1.js';
import { throne } from './revelation-4.js';

export function book(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, T = throne(K), { fade, glyph, haze, poly, shape } = T;
  /** 横放着的一卷书，(x, y) 正中，w 半长；七道绳子各压一个红褐色的封泥，broken 揭开了几个（可带小数），un 打开几成 */
  const tube = (x, y, w, now, { seals = 7, broken = 0, a = 1, glow = 1 } = {}) => fade(a, () => at(x, y, 0, () => {
    const h = w * 0.2; haze(0, 0, w * 1.6, w * 0.9, 1.1 * glow); const q = g.createLinearGradient(0, -h, 0, h); q.addColorStop(0, '#f2e2b4'); q.addColorStop(0.5, '#dcc48a'); q.addColorStop(1, '#a88850'); poly([[-w, -h], [w, -h], [w, h], [-w, h]], q, '255,244,214', 1, Math.max(1, w * 0.014));
    for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) glyph(-w * 0.93 + n * w * 0.081, -h * 0.56 + r * h * 0.56, h * 0.15, Math.floor(RND[n + r * 31][1] * 90), '110,78,44', 0.85, Math.max(0.6, w * 0.008));
    for (const e of [-1, 1]) { ell(e * w, 0, h * 0.42, h); fill('#c8a868'); ink('255,244,214', 1, Math.max(0.9, w * 0.012)); for (const z of [0.68, 0.36]) { ell(e * w, 0, h * 0.42 * z, h * z); ink('120,86,46', 0.9, Math.max(0.6, w * 0.008)); } }
    for (let n = 0; n < 7; n++) { const X = (n - 3) * w * 0.27, on = cl(seals - n), b = cl(broken - n), z = h * 0.46; if (on <= 0.01) continue; fade(on, () => { if (b < 0.02) { for (const d of [-1, 1]) seg(X + d * h * 0.09, -h, X + d * h * 0.09, h, '96,60,34', 1, h * 0.09); } else for (const [d, y0, y1] of [[-1, h, h * 1.5], [1, h * 0.9, h * 1.7]]) { shape([[X + d * h * 0.09, y0 * 0.7], [X + d * h * 0.4, y0, X + d * h * 0.3, y1]]); ink('150,104,64', 1, h * 0.09); }
      const half = (e) => { g.save(); g.translate(X + e * b * h * 0.42, h * 0.12 + b * b * h * 1.25); g.rotate(e * b * 0.9); poly(e < 0 ? [[0, -z], [-z * 0.8, -z * 0.9, -z, -z * 0.1], [-z, z * 0.8, 0, z], [z * 0.16, z * 0.4], [-z * 0.14, 0], [z * 0.12, -z * 0.5]] : [[0, -z], [z * 0.86, -z * 0.86, z, 0], [z * 0.9, z * 0.9, 0, z], [z * 0.16, z * 0.4], [-z * 0.14, 0], [z * 0.12, -z * 0.5]], '#a8402e', '255,186,150', 1, Math.max(0.7, w * 0.009)); g.restore(); }; if (b > 0.02) { half(-1); half(1); } else { ell(X, h * 0.12, z, z); fill('#a8402e'); ink('255,186,150', 1, Math.max(0.8, w * 0.01)); shape([[X - z * 0.5, h * 0.12 + z * 0.3], [X - z * 0.1, h * 0.12 - z * 0.7, X + z * 0.5, h * 0.12 - z * 0.2]]); ink('255,196,160', 0.9, Math.max(0.7, w * 0.01)); seg(X - z * 0.4, h * 0.12 + z * 0.45, X + z * 0.45, h * 0.12 + z * 0.4, '255,196,160', 0.7, Math.max(0.6, w * 0.008)); } }); }
  }));
  const lyre = (x, y, z, a = 1, now = 0) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); haze(0, -30, 60, 60, 0.7); const C = '#8a5a30', l = '255,220,160'; poly([[-17, 0], [-34, -30, -20, -48], [-23, -58, -27, -70], [-21, -71], [-15, -52, -14, -46], [-26, -28, -11, -4]], C, l, 1, 1.2); poly([[17, 0], [34, -30, 20, -48], [23, -58, 27, -70], [21, -71], [15, -52, 14, -46], [26, -28, 11, -4]], C, l, 1, 1.2); poly([[-32, -69], [32, -69], [32, -64], [-32, -64]], C, l, 1, 1.1); poly([[-24, -14], [-26, 12, 0, 14], [26, 12, 24, -14], [0, -21, -24, -14]], '#6a4226', l, 1, 1.4); seg(-12, -2, 12, -2, l, 1, 1.8); for (let n = -3; n <= 3; n++) { const d = Math.sin(now * 16 + n * 2) * 0.9 * Math.max(0, Math.sin(now * 2.2 + n * 1.3)); shape([[n * 3.3, -2], [n * 3.7 + d * 2, -34, n * 4, -65]]); ink('255,244,214', 1, 0.9); } }));
  /** 金碗，(x, y) 碗底中间；里头的香烧着往上冒 */
  const bowl = (x, y, z, now, a = 1, on = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); haze(0, -20, 60, 50, 0.9 * on); poly([[-28, -26], [-26, -4, -9, 0], [9, 0], [26, -4, 28, -26]], '#c8923e', '255,240,200', 1, 1.5); poly([[-9, 0], [-13, 5], [13, 5], [9, 0]], '#a87a34', '255,240,200', 1, 1.1); ell(0, -26, 28, 6.5); fill('#4a2a1c'); ink('255,240,200', 1, 1.5); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 20]; ell((u - 0.5) * 40, -27 - (1 - Math.abs(u - 0.5) * 2) * 5 + v * 2, 4, 3); fill(n % 2 ? '#ff9a4a' : '#8a5a34'); } }));
  /** 六种颜色的一大群：x0…x1、y0…y1 里铺 n 个，按颜色混着站 */
  const crowd = (x0, x1, y0, y1, n, now, { r = 4, a = 1 } = {}) => { for (let m = 0; m < n; m++) { const [u, v] = RND[(m * 3 + 50) % 400], y = lerp(y0, y1, (m + v) / n), x = lerp(x0, x1, (m * 0.618 + u * 0.1) % 1); light(x, y, r * lerp(0.6, 1.15, m / n), NATIONS[m % 6], a * (0.85 + 0.15 * Math.sin(now * 1.6 + m))); } };
  return { ...T, bowl, crowd, lyre, tube };
}

export const BEATS = [
  { at: '用七个印封得严严的', set: 'sealed', dur: 7.5, p: {} },
  { at: '谁配打开这书卷', set: 'ask', dur: 7, p: {} },
  { at: '没有谁能打开这书卷', set: 'none', dur: 7.5, p: {} },
  { at: '我就大哭', set: 'weep', dur: 7, p: {} },
  { at: '犹大支派的狮子', set: 'lion', dur: 7.5, p: {} },
  { at: '站着一只羔羊', set: 'lamb', dur: 8, p: {} },
  { at: '把书卷接了过来', set: 'take', dur: 7.5, p: {} },
  { at: '就俯伏在羔羊面前', set: 'bow', dur: 7, p: {} },
  { at: '盛满了香的金碗', set: 'bowls', dur: 7.5, p: {} },
  { at: '从各支族、各语言', set: 'bought', dur: 8, p: {} },
  { at: '成为一个国度', set: 'reign', dur: 7.5, p: {} },
  { at: '他们的数目有万万千千', set: 'myriad', dur: 7.5, p: {} },
  { at: '配得权能、财富', set: 'seven', dur: 8, p: {} },
  { at: '一切受造之物', set: 'all', dur: 8, p: {} },
  { at: '四个活物就说', set: 'amen', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, ell, fill, hills, ink, light, path, seg, sky } = K, V = book(K), { G, angel, band, bow, bowl, cam, chair, crowd, fade, fires, flame, four, glass, haze, heaven, john, lamb, living, lyre, poly, scene, seat, shape, stains, trail, tube, words } = V;
  /** 小光粒从 (x, y) 一带往上飘 */
  const rise = (x, y, w, h, n, now, c, a = 1, seed = 0) => { for (let m = 0; m < n; m++) { const [u, v, q] = RND[(m * 5 + seed * 7) % 400], t = (now * (0.1 + v * 0.08) + q) % 1; ell(x + (u - 0.5) * w * (1 - t * 0.3) + Math.sin(t * 6 + m) * 6, y - t * h, 1.8, 1.8); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  return {
    sealed({ s, now }) { heaven(now, { rim: 0 }); haze(330, 60, 260, 190, 1.3, WARM); haze(330, 50, 120, 100, 1.2, '255,250,236'); tube(200, 164, 156, now, { seals: ramp(s, 0.6, 5.6) * 7 }); },
    ask({ s, now }) {
      heaven(now); seat(330, 104, 0.9, now); tube(262, 128, 32, now, {}); const X = lerp(-60, 96, ramp(s, 0, 1.8)); angel(X, 130, now, 1, 1.5); const k = ramp(s, 1.4, 5); for (let n = 0; n < 90; n++) { const [u, , w] = RND[n + 20], t = (now * 0.24 + w) % 1, r = 40 + t * 300, q = u * TAU; ell(X + Math.cos(q) * r, 130 + Math.sin(q) * r * 0.62, 2, 2); fill(`rgba(${WARM},${k * Math.sin(Math.PI * t)})`); } john(200, 262, now, 1, 6.5);
    },
    none({ s, now }) {
      // 天上、地上、地底下三层，一层层问过去，都暗下去
      sky(1); const q = [ramp(s, 0.8, 2.4), ramp(s, 2.4, 4), ramp(s, 4, 5.8)]; for (const e of [-1, 1]) for (let n = 0; n < 8; n++) V.cloud(200 + e * (70 + n * 62), 78 - (n % 2) * 8, 52, n + e + 1, 1); hills(170, L, R, 0.9); g.fillStyle = '#1e2a4e'; g.fillRect(L, 172, R - L, 40); for (let n = 0; n < 5; n++) V.town([1, 5, 3, 0, 2][n], [-150, 40, 356, 520, 660][n], 176, 0.55, now, { lit: 1 - q[1] * 0.8, glow: 0.3 }); poly([[L, 212], [-80, 206, 60, 214], [240, 220, 380, 210], [600, 206, R, 214], [R, 700], [L, 700]], '#1c1722', '150,120,110', 1, 1.4); for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 140]; ell(L + u * (R - L), 226 + v * 90, 5 + v * 5, 3 + v * 3); ink('150,120,110', 0.35, 1); } poly([[70, 276], [84, 240, 130, 240], [200, 230, 270, 240], [318, 242, 330, 276]], '#0b0810', '150,120,110', 0.9, 1.2);
      const row = (y, c, a, n, w) => { for (let m = 0; m < n; m++) { const x = 200 + (m - (n - 1) / 2) * w + ((m * 7) % 3 - 1) * 6; light(x, y + ((m * 5) % 3 - 1) * 5, 6, c, 1 - a * 0.72); } }; row(54, '255,238,204', q[0], 10, 36); row(194, LAMP, q[1], 8, 26); row(260, '176,160,206', q[2], 7, 30); tube(200, 126, 72, now, { glow: 1.2 }); const y = s < 2.4 ? 54 : s < 4 ? 194 : 258; if (s < 5.8) haze(200, y, 220, 26, 0.9 * Math.sin(Math.PI * cl(((s - 0.8) % 1.6) / 1.6)), WARM);
    },
    weep({ s, now }) {
      // 约翰的光离得最近，一滴一滴落下来，地上积了一小汪
      heaven(now, { rim: 0 }); haze(330, 20, 170, 120, 1, WARM); tube(330, 52, 38, now, { glow: 0.7 }); const k = ramp(s, 0.4, 6); john(176, 128, now, 1, 15); for (let n = 0; n < 9; n++) { const [u] = RND[n + 9], t = (now * 0.55 + n / 9) % 1, y = lerp(150, 252, t * t), x = 176 + (u - 0.5) * 40; poly([[x, y - 7], [x + 4, y, x, y + 3], [x - 4, y, x, y - 7]], '#a8d0ff', '236,246,255', 1, 0.8); } const w = 20 + 74 * k; poly([[176 - w, 256], [176 - w * 0.7, 249, 176 - w * 0.2, 251], [176 + w * 0.4, 246, 176 + w * 0.8, 252], [176 + w * 1.1, 258, 176 + w * 0.6, 262], [176, 268, 176 - w * 0.6, 262], [176 - w * 0.9, 261, 176 - w, 256]], '#4a78b4', '200,226,255', 1, 1.2);
    },
    lion({ s, now }) {
      // 淡金的长老在旁边说；狮子从光里显出来，旁边一段树根发出新枝
      const k = ramp(s, 1, 3.6), j = ramp(s, 3.4, 6.4); heaven(now, { rim: 0 }); haze(170, 130, 250, 160, 1.1 * k); living(0, lerp(-240, 176, k), 150 - Math.abs(Math.sin(k * 14)) * 4, 1.75, now, { wings: 0, eyes: 0 });
      const x = 334; poly([[x - 24, 250], [x - 34, 262, x - 52, 268], [x - 26, 264, x - 12, 256], [x - 4, 266, x - 10, 278], [x + 8, 268, x + 10, 256], [x + 26, 266, x + 46, 266], [x + 28, 258, x + 22, 246], [x + 20, 226, x + 21, 214], [x - 19, 212], [x - 20, 234, x - 24, 250]], '#5e4028', '226,180,126', 1, 1.6); ell(x + 1, 213, 20, 5.4); fill('#a87a4c'); ink('250,216,164', 1, 1.2); for (const z of [0.66, 0.34]) { ell(x + 1, 213, 20 * z, 5.4 * z); ink('110,74,40', 1, 0.9); } if (j > 0) { const H = 74 * j; shape([[x + 12, 214], [x + 24, 214 - H * 0.5, x + 10, 214 - H]]); ink('150,196,110', 1, 4); for (let n = 0; n < 7; n++) { const t = (n + 1) / 7.4, q = cl(j * 1.5 - t * 0.6), y = 214 - H * t, X = x + 12 + Math.sin(t * 3) * 6, e = n % 2 ? 1 : -1; poly([[X, y], [X + e * 8 * q, y - 12 * q, X + e * 20 * q, y - 9 * q], [X + e * 12 * q, y + 3 * q, X, y]], '#5f9a58', LEAF, 1, 1.1); } haze(x + 12, 190, 60 * j, 60 * j, 0.9 * j, LEAF); }
      john(40, 262, now, 1, 7.5); light(72, 252, 8, ELDER, 1); words(76, 246, 150, 150, ramp(s, 0.3, 1.4), now, ELDER, { bend: -20, n: 10, sp: 0.3, r: 2 });
    },
    lamb({ s, now }) { heaven(now); const k = ramp(s, 0.2, 2.6); bow(200, 34, 128, now, 1); seat(200, 38, 1, now); living(0, 34, 130, 0.62, now); living(1, 366, 130, 0.62, now + 1); lamb(200, 266, lerp(0.9, 2, k), now, { a: cl(k * 1.6), seven: ramp(s, 2.6, 6) }); for (const e of [-1, 1]) for (let n = 0; n < 6; n++) light(200 + e * (122 + n * 17 + (n % 2) * 8), 232 + (n % 3) * 14, 5.6, ELDER, 1); },
    take({ s, now }) {
      const k = ramp(s, 0.2, 3.4), j = ramp(s, 3.2, 5.6); heaven(now); bow(286, 92, 112, now, 1); seat(286, 98, 1.3, now); const X = lerp(-20, 84, k); lamb(X, 256, 1.6, now, { step: k > 0.02 && k < 0.98 ? 1 : 0 }); fade(ramp(s, 0.4, 2), () => { poly([[158, 278], [164, 232], [264, 232], [270, 278]], '#39456f', STONE, 1, 1.5); poly([[154, 232], [154, 224], [274, 224], [274, 232]], '#4c5c8c', STONE, 1, 1.4); }); tube(lerp(222, 214, j), lerp(128, 213, j) - Math.sin(Math.PI * j) * 16, 48, now, {}); if (j > 0.3) rise(214, 204, 110, 90, 20, now, WARM, j);
    },
    bow({ s, now }) { const k = ramp(s, 1.8, 5.6); cam(1, 200, 196, 1.62, () => { scene(now, { chairs: { on: 1, down: k }, fires: 0, glass: 1 }); lamb(200, 238, 0.95, now, {}); }); },
    bowls({ s, now }) {
      // 琴在两边响，金碗在当中，香气一缕缕往上，里头全是小光点
      heaven(now, { rim: 0 }); haze(200, 0, 280, 130, 1.1, WARM); const k = ramp(s, 0.6, 2.4), j = ramp(s, 1.6, 4.6); lyre(56, 250, 1.75, k, now); lyre(346, 250, 1.75, k, now + 1); for (const [x, y, z, d] of [[200, 246, 1.75, 0], [130, 268, 1, 1], [270, 268, 1, 2]]) { bowl(x, y, z, now, 1); const y0 = y - 28 * z; for (let m = 0; m < 3; m++) { const S = []; for (let q = 0; q <= 1; q += 0.05) S.push([x + (m - 1) * (11 + q * 16) * z + Math.sin(q * 5 - now * 0.9 + m * 0.4 + d) * (3 + q * 9), y0 - q * (y0 + 20) * j]); for (let n = 1; n < S.length; n++) seg(...S[n - 1], ...S[n], '236,224,240', 0.42 * (1 - n / S.length) * j, 5 * z * (0.6 + n / 12)); } rise(x, y0, 40 * z, y0, z > 1.5 ? 26 : 12, now, WARM, j, d); }
    },
    bought({ s, now }) {
      // 从四面八方、六种颜色的人，顺着红线一样的路，来到羔羊跟前
      const k = ramp(s, 0.6, 6.4); heaven(now, { rim: 0 }); haze(200, 180, 250, 130, 1.1); for (let n = 0; n < 6; n++) { const t = [0.06, 0.94, -0.35, 1.35, 0.3, 0.7][n] * Math.PI, P = (q) => [200 + Math.cos(t) * lerp(lerp(330, 250, n > 3 ? 1 : 0), 64, q), 200 + Math.sin(t) * lerp(150, 34, q) + Math.sin(q * 7 + n) * 8 * (1 - q)]; const S = []; for (let q = 0; q <= 1.001; q += 0.05) S.push(P(q)); path(S); ink('206,58,50', 0.85, 2.4); for (let m = 0; m < 7; m++) { const q = cl(k * 1.35 - m * 0.055), [x, y] = P(q); light(x + ((m * 5) % 3 - 1) * 11, y + ((m * 7) % 3 - 1) * 8, 5.2, NATIONS[n], 1); } } lamb(200, 222, 1.35, now, { seven: 1 });
    },
    reign({ s, now }) {
      // 不同颜色的人站到一起，手边都点起火；地上亮成一片
      const k = ramp(s, 0.6, 5.4); sky(1); hills(158, L, R, 0.9); g.fillStyle = '#1c2546'; g.fillRect(L, 166, R - L, 600); haze(200, 220, 330, 100, 1.2 * k); haze(200, 60, 180, 110, 0.9); poly([[70, 174], [130, 160, 160, 142], [200, 128, 240, 142], [276, 160, 336, 174]], '#25315c', '150,170,220', 1, 1.2); lamb(200, 140, 0.95, now, {}); for (const [n, x] of [[1, -170], [5, 34], [0, 368], [3, 560]]) V.town(n, x, 172, 0.62, now, { lit: k, glow: 0.3 + k }); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 10], x1 = 30 + ((n * 0.618) % 1) * 340, y1 = 196 + RND[n + 210][2] * 72, x0 = (n % 6) * 66 + 36, q = ease(cl(k * 1.4 - u * 0.4)), x = lerp(x0 + (v - 0.5) * 24, x1, q), y = lerp(206 + u * 50, y1, q), z = lerp(0.8, 1.15, (y - 196) / 72); light(x, y, 5 * z, NATIONS[n % 6], 1); if (q > 0.6) { flame(x + 11, y + 4, 3 * z, 15 * (q - 0.6) * 2.5, now, 1, n); haze(x + 11, y - 2, 20, 18, 0.8 * q, WARM); } }
    },
    myriad({ s, now }) {
      // 镜头一直退开，天使的光一层外面又一层，数不过来
      heaven(now, { rim: 0 }); const z = lerp(1.9, 0.62, ramp(s, 0.2, 6)); g.save(); g.translate(200, 140); g.scale(z, z); g.translate(-200, -124); bow(200, 96, 74, now, 1); seat(200, 100, 0.74, now); lamb(200, 212, 0.7, now, {}); for (let n = 0; n < 640; n++) { const [u, v, w] = RND[n % 400], r = 122 + Math.sqrt((n + 1) / 640) * 520, t = n * 2.39996 + now * 0.02, x = 200 + Math.cos(t) * r * 1.15, y = 130 + Math.sin(t) * r * 0.62, a = 0.55 + 0.45 * Math.sin(now * 2 + n); ell(x, y, 2.5 + u * 1.5, 2.5 + u * 1.5); fill(`rgba(${n % 3 ? '255,238,200' : LAMP},${a})`); if (n % 9 === 0) haze(x, y, 26, 26, 0.8); if (n < 60) for (let m = 0; m < 6; m++) { const q = m / 6 * TAU + v; seg(x + Math.cos(q) * 5, y + Math.sin(q) * 5, x + Math.cos(q) * 10, y + Math.sin(q) * 10, '255,240,206', 0.7, 0.9); } } g.restore();
    },
    seven({ s, now }) {
      // 七样东西，一样一道光，从四面汇到羔羊身上
      heaven(now, { rim: 0 }); const k = cl((s - 0.4) / 5.4) * 7; haze(200, 170, 120 + 26 * k, 90 + 16 * k, 0.6 + 0.12 * k); const C = ['255,214,120', '255,176,96', '170,230,255', '255,140,110', '206,176,255', '255,250,226', '168,236,190']; for (let n = 0; n < 7; n++) { const q = ease(cl(k - n)), t = Math.PI * (1.02 + (n / 6) * 0.96), x0 = 200 + Math.cos(t) * 300, y0 = 190 + Math.sin(t) * 210, x1 = 200 + Math.cos(t) * 78, y1 = 170 + Math.sin(t) * 62; if (q <= 0) continue; for (let m = 0; m < 34; m++) { const [u, v] = RND[m + n * 34], d = (now * 0.22 + m / 34) % 1; if (d > q) continue; ell(lerp(x0, x1, d) + (u - 0.5) * 18 * (1 - d), lerp(y0, y1, d) + (v - 0.5) * 18 * (1 - d), 2.3, 2.3); fill(`rgba(${C[n]},${0.35 + 0.65 * Math.sin(Math.PI * d)})`); } } lamb(200, 236, 1.7, now, { seven: 0 });
    },
    all({ s, now }) {
      // 天上飞的、地上走的、水里游的、地底下的，各自冒出光，往上汇到一处
      const k = ramp(s, 0.4, 4); sky(1); haze(200, 0, 260, 130, 1.5 * k, WARM); haze(200, -10, 120, 70, 1.4 * k, '255,250,236'); hills(176, L, R, 0.9); poly([[L, 182], [120, 178], [190, 190], [214, 214], [200, 330], [L, 330]], '#24402f', '130,190,130', 1, 1.3); poly([[196, 196], [R, 196], [R, 330], [196, 330], [214, 214]], '#1f4a80', '150,206,255', 1, 1.3); poly([[L, 262], [60, 256, 206, 262], [206, 330], [L, 330]], '#19131c', '150,120,110', 1, 1.3); for (let n = 0; n < 4; n++) G.bird([80, 146, 286, 338][n], [76, 104, 84, 116][n] + Math.sin(now * 2 + n) * 4, 0.9, now * 6 + n, 1); G.deer(44, 240, 0.72, now, 0); G.ox(140, 246, 0.58, 0.6); G.fish(268, 226, 1, now, 0); G.fish(338, 252, 0.8, now + 1, 0); G.fish(244, 262, 0.7, now + 2, 0); for (let n = 0; n < 6; n++) light(22 + n * 32, 278 + (n % 2) * 5, 4.4, '196,176,220', 1); for (const [x, y, c, n] of [[90, 240, LEAF, 20], [300, 236, '150,206,255', 20], [200, 100, WARM, 16], [110, 280, '196,176,220', 16]]) rise(x, y, 170, y + 10, n, now, c, k, n + x);
    },
    amen({ s, now }) {
      // 四个活物走近，光从它们那里送到中间；长老的光一齐伏低
      const k = ramp(s, 0.2, 2), d = ramp(s, 2.6, 5.4); heaven(now, { rim: 0 }); bow(200, 58, 74, now, 1); seat(200, 62, 0.72, now); [[2, 58, 66], [3, 342, 66], [0, 60, 186], [1, 342, 186]].forEach(([n, x, y]) => { living(n, x, y, 0.66, now + n); for (let m = 0; m < 16; m++) { const [u, v] = RND[m + n * 20], t = (now * 0.35 + m / 16) % 1; ell(lerp(x, 200, t) + (u - 0.5) * 22, lerp(y, 190, t) + (v - 0.5) * 22, 2, 2); fill(`rgba(${WARM},${k * Math.sin(Math.PI * t)})`); } }); lamb(200, 226, 1.15, now, {}); for (let n = 0; n < 24; n++) { const x = 28 + n * 15, y = lerp(232 + (n % 2) * 9, 268 + (n % 2) * 8, ease(cl(d * 1.5 - RND[n][0] * 0.5))) - Math.max(0, 1 - Math.abs(x - 200) / 70) * -6; light(x, y, 5.4, ELDER, 1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
