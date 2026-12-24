// 《历代志上》第 6 章故事版的画面：利未一个支派。这一章的家谱是山路上的石阶：一站接一站，先往下数，后来从唱歌的人倒着往上数。
// 光：利未 米白；革顺 浅蓝、哥辖 米白金、米拉利 浅绿（三家分三色，后面分城也用这三色）；撒母耳 米黄，大卫 金，亚伦 橙，迦勒 橙褐。帐幕照出埃及记第 26 章。上帝没有样子。
import { GOLD, L, LAMP, PALE, R as RR, cl, lerp, makeFilm, ramp } from './kit.js';
import { tabernacle } from './exodus-26.js';
import { tongues } from './genesis-10.js';
import { BARK, LEAF, RND } from './1chronicles-1.js';
import { AARON, PRIEST, hilltops } from './1chronicles-5.js';

export const GER = '140,196,255', KOH = '255,232,170', MER = '160,228,178';
const SAM = '255,240,214', STONE = '222,204,170', CALEB = '240,178,124';

/** 山路：steps(点, n, k, now, o) 沿线铺 n 级石阶，每级一点光，亮到 k；from 1 = 从尾往头亮 */
export function stairs(K) {
  const R = hilltops(K), T = tabernacle(K), { ell, fill, ink } = K;
  const steps = (P, n, k, now, { c = PRIEST, z0 = 1, z1 = 1, r = 4, end = null, up = 0 } = {}) => { const F = R.thru(P), Q = []; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0, [x, y] = F(u); Q.push([x, y, lerp(z0, z1, u), i]); } [...Q].sort((a, b) => a[1] - b[1]).forEach(([x, y, z, i]) => { const w = 15 * z; const j = RND[i * 3 + 5] * 4 - 2, t = [[x - w, y + 1], [x - w * 0.72, y - 4 * z], [x + w * 0.6 + j, y - 4.4 * z], [x + w, y + j * 0.3], [x + w * 0.5, y + 3.4 * z], [x - w * 0.6 - j, y + 3 * z]]; K.path([t[0], t[5], t[4], t[3], [t[3][0] - 1, t[3][1] + 6 * z], [t[4][0], t[4][1] + 6.5 * z], [t[5][0], t[5][1] + 6 * z], [t[0][0] + 1, t[0][1] + 5 * z]]); K.g.closePath(); fill('#39425f'); ink(STONE, 0.7, 0.9); K.path(t); K.g.closePath(); fill(i % 2 ? '#525c7a' : '#4a5472'); ink(STONE, 0.9, 1); const o = up ? n - 1 - i : i, on = cl((k * (n + 0.5) - o) * 1.6); if (on > 0) { const last = i === (up ? 0 : n - 1); if (last || i === (up ? n - 1 : 0)) R.haze(x, y - 5 * z, 26 * z, 22 * z, 0.8 * on, last && end ? end : c); R.one(x, y - 6 * z, last && end ? end : c, (last && end ? r * 1.6 : r) * z, on, now); } }); };
  const tent = (x, y, k, now, o = {}) => T.shrine(T.view({ x, y, k: 8 * k }), now, { south: 20, north: 20, west: 8, gold: 1, linen: 1, goat: 1, ram: 1, hide: 1, screen: 1, lamps: 1, ...o });
  return { ...R, T, steps, tent };
}

export const BEATS = [
  { at: '这一章只讲一个支派', set: 'three', dur: 7.5, p: { on: 1 } },
  { at: '三家各往下数', set: 'down', dur: 8.5, p: { on: 1 } },
  { at: '哥辖这一支里有撒母耳', set: 'samuel', dur: 7.5, p: { on: 1 } },
  { at: '约柜安放下来以后', set: 'ark', dur: 8, p: { on: 1 } },
  { at: '那时还没有殿', set: 'turns', dur: 8.5, p: { on: 1 } },
  { at: '领唱的有三个人', set: 'choir', dur: 7.5, p: { on: 1 } },
  { at: '米拉利家的人站在左边', set: 'choir', dur: 7.5, p: { on: 1, left: 1 } },
  { at: '这回名单倒过来', set: 'up', dur: 9.5, p: { on: 1 } },
  { at: '其余的利未人也各有事做', set: 'work', dur: 8, p: { on: 1 } },
  { at: '在坛上烧祭物、烧香', set: 'altar', dur: 8, p: { on: 1 } },
  { at: '从亚伦往下又数了十一代', set: 'eleven', dur: 8, p: { on: 1 } },
  { at: '利未人住在哪里呢', set: 'lots', dur: 8, p: { on: 1 } },
  { at: '亚伦的子孙先抽到', set: 'hebron', dur: 8.5, p: { on: 1 } },
  { at: '希伯仑是逃城，示剑也是', set: 'refuge', dur: 8, p: { on: 1 } },
  { at: '哥辖家其余的人得了十座', set: 'spread', dur: 9.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.choir = { on: 0, left: 0 };

const D3 = [[[196, 100], [150, 112], [96, 122], [40, 146], [22, 172], [66, 190], [54, 222], [16, 256]], [[212, 112], [244, 136], [214, 160], [156, 170], [118, 200], [152, 230], [128, 266]], [[232, 100], [284, 112], [340, 134], [364, 158], [310, 178], [262, 204], [300, 234], [366, 256]]];
const UP = [[232, 74], [286, 92], [300, 112], [236, 126], [150, 134], [96, 152], [120, 176], [210, 184], [306, 194], [336, 218], [280, 240], [190, 246], [96, 256]];
const ELEV = [[64, 112], [116, 124], [160, 144], [148, 172], [184, 194], [240, 200], [276, 222], [322, 246]];
const RUN = [[-10, 268], [60, 262], [120, 244], [176, 236], [226, 216], [262, 196]];
const CITY = (() => { const a = [], put = (n, c, x0, x1, y0, y1, seed) => { for (let i = 0; i < n; i++) { const m = Math.ceil(n / 3), r = Math.floor(i / m), q = i % m; a.push([lerp(x0, x1, (q + 0.5) / m) + (RND[seed + i] - 0.5) * 22 + (r % 2 ? 6 : -4), lerp(y0, y1, (r + 0.5) / 3) + (RND[seed + i + 50] - 0.5) * 13, c]); } }; put(13, AARON, 26, 196, 232, 286, 1); put(10, KOH, 34, 200, 188, 226, 90); put(13, GER, 40, 226, 144, 182, 170); put(12, MER, 276, 392, 156, 276, 250); return a; })();

const SETS = (K) => {
  const R = stairs(K), G = tongues(K), { g, at, ell, fill, ink, path, seg } = K, { T, above, box, day, fade, flock, haze, one, out, pts, steps, tent, thru, tufts } = R;
  const cols = [GER, KOH, MER];
  const slope = () => { R.shape([[L, 210], [60, 150, 150, 92], [200, 66, 250, 92], [340, 150, RR, 210], [RR, 400], [L, 400]]); g.closePath(); fill('#26344a'); ink(PALE, 0.7, 1.2); for (let n = 0; n < 7; n++) { R.shape([[L, 230 + n * 18], [100, 176 + n * 18, 200, 122 + n * 20], [300, 176 + n * 18, RR, 230 + n * 18]]); ink(PALE, 0.1, 0.9); } };
  return {
    three({ s, now }) { // 山顶一点光，分出三条路口三点光
      const k = ramp(s, 0.6, 5.4); K.sky(1); K.hills(150, L, RR, 0.8); slope(); haze(200, 80, 60, 44, 0.9, PRIEST); one(200, 80, PRIEST, 10, 1, now); [[74, 150], [168, 206], [320, 172]].forEach(([x, y], n) => { const q = ramp(k, n * 0.2, n * 0.2 + 0.5), u = lerp(200, x, q), v = lerp(80, y, q); R.home(x + (n === 1 ? 44 : n ? 34 : -34), y + 26, 0.5, cols[n], now, q); haze(u, v, 44, 34, 0.8 * q, cols[n]); one(u, v, cols[n], 8, q > 0.02 ? 1 : 0, now); R.prints((w) => [lerp(200, x, w), lerp(90, y + 6, w)], q, cols[n], 1.1, 0.14); });
    },
    down({ s, now }) { // 三条石阶一级级亮下来
      const k = ramp(s, 0.2, 7.8); K.sky(1); K.hills(150, L, RR, 0.8); slope(); D3.forEach((P, n) => steps(P, [9, 10, 8][n], k, now, { c: cols[n], z0: 0.6, z1: 1.2 })); haze(200, 76, 40, 30, 0.8, PRIEST); one(200, 76, PRIEST, 8, 1, now);
    },
    samuel({ s, now }) { // 石阶上走来的一点，停下变大，角里的油；身边两点小的
      const k = ramp(s, 0.4, 5.6); day(0.12); K.hills(146, L, RR, 0.9); R.ground(156, '#28324a'); R.shape([[L, 170], [120, 160, 220, 190], [320, 214, RR, 210], [RR, 400], [L, 400]]); g.closePath(); fill('#2b3a52'); ink(PALE, 0.5, 1); steps([[30, 172], [90, 182], [140, 204], [196, 222]], 6, 1, now, { c: KOH, z0: 0.7, z1: 1.35, r: 0.1 }); const F = thru([[30, 164], [90, 174], [140, 194], [204, 208]]), [x, y] = F(k); haze(x, y, 40 + 24 * k, 32 + 18 * k, 0.9, SAM); one(x, y, SAM, 6 + 4.5 * k, 1, now); for (const [a, b, t] of [[250, 226, 0.65], [286, 238, 0.8]]) { const q = ramp(k, t, t + 0.18); haze(a, b, 26, 20, 0.6 * q, KOH); one(a, b, KOH, 6, q, now); } K.jar(340, 246, 26); one(326, 240, '190,166,232', 0.1, 0, now); R.home(80, 262, 0.7, KOH, now, 0.9);
    },
    ark({ s, now }) { // 帐篷里约柜放定，大卫站在前面，一队米白的人被点出来
      const k = ramp(s, 0.4, 6.4), y = lerp(166, 188, ramp(k, 0, 0.35)); K.sky(1); K.hills(140, L, RR, 0.8); R.ground(160, '#2e2c40'); path([[112, 200], [124, 116], [200, 96], [276, 116], [288, 200]]); g.closePath(); fill('#3b3048'); ink(STONE, 1, 1.5); path([[142, 200], [148, 128], [252, 128], [258, 200]]); g.closePath(); fill('#171428'); ink(STONE, 0.8, 1); for (const x of [126, 274]) seg(x, 118, x + (x < 200 ? -2 : 2), 202, BARK, 1, 3); haze(200, y - 20, 90, 54, 0.4 + 0.7 * k); R.ark(200, y, 0.95, now, { glow: k }); R.dav(94, 232, 9.5, now, { crown: 1 }); pts(14, 260, 244, 100, 20, 5).forEach(([x, z], n) => { const q = ramp(k, 0.35 + n * 0.035, 0.5 + n * 0.035); one(x, z, LAMP, 3.6, 1 - q, now); if (q > 0) { haze(x, z, 16, 12, 0.5 * q, PRIEST); one(x, z, PRIEST, 5, q, now); } });
    },
    turns({ s, now }) { // 帐幕前一班下去，一班上来
      const k = ramp(s, 1, 7.4); day(0.5 * (0.5 - 0.5 * Math.cos(k * Math.PI * 2))); K.hills(138, L, RR, 0.8); R.ground(152, '#3a3440'); tent(180, 180, 0.62, now); for (let m = 0; m < 3; m++) for (let n = 0; n < 7; n++) { const q = [ramp(k, 0, 0.4), ramp(k, 0.1, 0.5), 0][m], here = m === 0 ? 1 - q : m === 1 ? q : 0, x = [lerp(156, -60, q), lerp(420, 156, q), 330][m] + n * (m === 2 ? 9 : 18), y = m === 2 ? 212 + (n % 2) * 8 : 236 + (n % 2) * 11; one(x, y, cols[m], m === 2 ? 3.4 : 5, m === 2 ? 0.6 : 1, now); if (here > 0.5) for (let e = 0; e < 2; e++) { const u = (now * 0.24 + n * 0.17 + e * 0.5) % 1; one(x + Math.sin(u * 5 + n) * 5, y - 14 - u * 74, cols[m], 1.5, Math.sin(Math.PI * u) * 0.9, now); } } R.lyre(136, 256, 0.62, now, k > 0.45 ? 1 : 0.4);
    },
    choir({ s, now, p }) { // 中间希幔，右边亚萨；再来左边的以探
      const q = p.left, k = q > 0.001 ? 1 : ramp(s, 0.4, 5); day(0.1); K.hills(136, L, RR, 0.8); R.ground(146, '#33304a'); tent(190, 160, 0.42, now); const grp = (x, c, a, seed) => { if (a < 0.01) return; haze(x, 210, 66, 50, 0.8 * a, c); one(x, 202, c, 10, a, now); pts(13, x, 240, 46, 17, seed).forEach(([u, v], n) => { one(u, v, c, 4.2, a, now); const w = (now * 0.22 + n * 0.13) % 1; one(u + Math.sin(w * 6 + n) * 5, lerp(v - 10, 96, w), c, 1.4, a * Math.sin(Math.PI * w) * 0.8, now); }); }; grp(200, KOH, ramp(k, 0, 0.4), 4); const e = ramp(k, 0.4, 0.95); grp(lerp(440, 320, e), GER, e, 7); grp(lerp(-40, 80, q), MER, q, 12);
    },
    up({ s, now }) { // 从山脚的希幔往上，一级级亮到山顶的雅各
      const k = ramp(s, 0.2, 8.6); K.sky(1); K.hills(150, L, RR, 0.7); R.shape([[L, 262], [60, 200, 120, 122], [180, 74, 236, 72], [290, 76, 340, 140], [420, 230, RR, 262], [RR, 400], [L, 400]]); g.closePath(); fill('#24324a'); ink(PALE, 0.8, 1.3); steps(UP, 23, k, now, { c: KOH, z0: 0.45, z1: 1.05, r: 4, end: GOLD, up: 1 }); { const [x, y] = thru(UP)(1); haze(x, y - 6, 40, 34, 0.9, KOH); one(x, y - 6, KOH, 8, 1, now); R.lyre(x - 42, y + 12, 0.6, now, 1); } if (k > 0.13) { const [x, y] = thru(UP)(20 / 22); haze(x, y - 6, 24, 20, ramp(k, 0.13, 0.2), SAM); } haze(232, 66, 70, 50, ramp(k, 0.9, 1));
    },
    work({ s, now }) { // 帐幕旁边各做各的：挑水、搬木板、叠幔子、添灯油、扫地
      const k = (now * 0.12) % 1, q = ramp(s, 0.3, 6); day(0.4); K.hills(138, L, RR, 0.8); R.ground(150, '#443a40'); tent(200, 170, 0.56, now); const X = lerp(-20, 76, q); one(X, 226, MER, 6.5, 1, now); K.jar(X + 18, 238, 26); const Y = lerp(420, 306, q); for (const e of [-24, 24]) one(Y + e, 218, GER, 6.5, 1, now); at(Y, 206, 0, () => { box(-36, -5, 72, 7, '#8a5e38', '255,214,140', 1, 1.2); }); for (let n = 0; n < 4; n++) fade(ramp(q, n * 0.2, n * 0.2 + 0.2), () => R.folded(150, 262 - n * 9, 0.7, ['#4a62a8', '#7a4e96', '#a04a44', '#a79d8a'][n], ['150,180,250', '204,160,236', '250,150,130', '240,232,212'][n])); one(184, 252, KOH, 6.5, 1, now); R.lamp(248, 252, now, q, 1.1); one(272, 250, KOH, 6.5, 1, now); K.jar(294, 258, 16); one(352, 256, MER, 5.5, 1, now); haze(200, 230, 180, 60, 0.3 + 0.2 * Math.sin(k * 6), PRIEST);
    },
    altar({ s, now }) { // 坛上的火升起来，香的烟；下面一大片暗着的灯慢慢亮
      const k = ramp(s, 0.4, 6.4); K.sky(1); K.hills(140, L, RR, 0.8); R.ground(154, '#33303a'); tent(290, 158, 0.44, now); box(76, 172, 74, 44, '#8a5230', '236,176,112', 1, 1.6); for (let n = 1; n < 7; n++) seg(76 + n * 10.6, 186, 76 + n * 10.6, 214, '255,226,170', 0.4, 1); seg(76, 186, 150, 186, '255,226,170', 0.8, 1.2); for (const x of [76, 150]) { R.shape([[x - 5, 172], [x - 4, 164, x + (x < 100 ? -7 : 7), 160], [x + 4, 164, x + 5, 172]]); g.closePath(); fill('#a0643a'); ink('255,214,150', 1, 1); } R.fire(113, 172, 1.4 * (0.25 + 0.75 * k), now, 0.3 + 0.7 * k); R.smoke(113, 140, 100 * k, now, k); haze(190, 196, 50, 40, 0.9, AARON); one(190, 196, AARON, 9.5, 1, now); for (const x of [214, 234]) one(x, 206, PRIEST, 6, 1, now); at(196, 214, 0, () => { ell(14, 0, 9, 4); fill('#8a5230'); ink('255,214,150', 1, 1.1); }); R.smoke(210, 210, 60 * k, now, 0.8 * k); pts(60, 200, 256, 180, 20, 8).forEach(([x, y], n) => one(x, y, LAMP, 3, 0.25 + 0.75 * ramp(k, 0.3 + RND[n] * 0.4, 0.6 + RND[n] * 0.4), now));
    },
    eleven({ s, now }) { // 从亚伦往下十一级
      const k = ramp(s, 0.2, 7.2); K.sky(1); K.hills(154, L, RR, 0.8); R.ground(160, '#2a3040'); R.shape([[L, 112], [40, 100, 90, 116], [180, 150, 240, 190], [330, 236, RR, 250], [RR, 400], [L, 400]]); g.closePath(); fill('#26344c'); ink(PALE, 0.8, 1.3); steps(ELEV, 12, k, now, { c: PRIEST, z0: 0.7, z1: 1.25, r: 4.6 }); haze(64, 106, 44, 36, 0.9, AARON); one(64, 107, AARON, 8, 1, now); R.hebron(338, 158, 0.001, now, {}); G.village(326, 184, 0.9, 5, 4); R.dav(372, 200, 6.5, now, { crown: 1 });
    },
    lots({ s, now }) { // 石头从衣兜里倒出来，一座座小城从各支派那里递过来
      const k = ramp(s, 0.4, 6.6); day(0.25); K.hills(140, L, RR, 0.8); R.ground(150, '#33363c'); [[54, 178], [130, 168], [212, 172], [290, 166], [356, 178]].forEach(([x, y], n) => { const q = ramp(k, 0.25 + n * 0.13, 0.4 + n * 0.13); ell(x, y + 4, 38, 15); fill(`rgba(52,96,76,${0.3 + 0.6 * q})`); ink(LEAF, 0.3 + 0.6 * q, 1); G.village(x, y, 0.8, 4, n * 7, 0.3 + 0.7 * q); one(x - 24, y + 14, cols[n % 3], 5.5, q, now); haze(x - 24, y + 14, 22, 18, 0.6 * q, cols[n % 3]); }); R.shape([[138, 236], [150, 222, 200, 224], [250, 222, 264, 236], [250, 264, 200, 264], [148, 262, 138, 236]]); g.closePath(); fill('#5a4636'); ink('226,194,150', 1, 1.5); for (let n = 0; n < 5; n++) { const q = ramp(k, n * 0.15, n * 0.15 + 0.2), x = 168 + n * 17; ell(x, lerp(196, 242 + (n % 2) * 6, q), 6, 4.6); if (q > 0) { fill(n % 2 ? '#c9b48c' : '#8f9ab4'); ink('255,240,210', 1, 1); } } for (const [x, y, c] of [[84, 232, LAMP], [106, 256, PRIEST]]) { haze(x, y, 40, 32, 0.7, c); one(x, y, c, 8, 1, now); }
    },
    hebron({ s, now }) { // 希伯仑亮起，牧场的羊归祭司；外圈的田和村归迦勒；远处一共十三处
      const k = ramp(s, 0.3, 7); day(0.35); K.hills(134, L, RR, 0.9); R.ground(142, '#2f4440'); for (let n = 0; n < 12; n++) { const x = 18 + n * 33, y = 152 + (n % 3) * 7, q = ramp(k, 0.3 + n * 0.05, 0.4 + n * 0.05); G.hut(x, y, 9, 7, '232,206,160', 1); haze(x, y - 3, 14, 11, 0.8 * q, AARON); one(x + 9, y + 3, AARON, 2.8, q, now); } R.hebron(150, 218, 0.6, now, { lit: 0.3 + 0.7 * k }); haze(150, 224, 70, 40, 0.8 * k, AARON); one(150, 234, AARON, 8, k, now); for (const [x, y] of [[60, 230], [84, 250], [120, 260]]) R.sheep(x, y, 0.62, now * 0.5 + x, 1); for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { const x = 262 + n * 12 - r * 4, y = 226 + r * 14; seg(x, y, x + Math.sin(now + x), y - 11, '236,200,110', 0.9, 1.1); ell(x, y - 11, 1.3, 3); fill('rgba(236,200,110,1)'); } G.village(330, 206, 0.8, 4, 5, 0.4 + 0.6 * k); const q = ramp(k, 0.5, 0.9), x = lerp(420, 300, q); haze(x, 212, 40, 32, 0.8 * q, CALEB); one(x, 212, CALEB, 8, 1, now);
    },
    refuge({ s, now }) { // 一点光沿路跑进开着的城门，后面红的停在门外
      const k = ramp(s, 0.3, 6), F = thru(RUN); K.sky(1); K.hills(140, L, RR, 0.8); R.ground(154, '#2c3040'); R.road(F, 26, 18); R.hebron(296, 200, 0.8, now, { lit: 1 }); haze(290, 196, 50, 34, 0.7); const [x, y] = F(cl(0.1 + k * 0.95)); one(x, y - 5, LAMP, 6.5, 1, now); R.prints(F, cl(0.1 + k * 0.95), LAMP, 1.1, 0.07); const [a, b] = F(cl(k * 0.72)); haze(a, b - 5, 30, 24, 0.7, '240,110,90'); one(a, b - 5, '240,110,90', 6.5, 1, now); if (k > 0.94) haze(x, y - 5, 50, 36, ramp(k, 0.94, 1), LAMP); R.olive(60, 214, 0.9, now); R.olive(360, 250, 0.9, now);
    },
    spread({ s, now }) { // 从高处看，河两边四十八座城一处处亮
      const k = ramp(s, 0.2, 8.6) * 50; K.sky(1); K.hills(130, L, RR, 0.6); R.ground(136, '#27343a'); tufts(142, 130, now, 40); G.river(G.bend([[262, 138, 3], [246, 170, 6], [264, 210, 8], [244, 246, 10], [254, 300, 14]]), now); CITY.forEach(([x, y, c], n) => { const q = cl(k - n), z = lerp(0.65, 1, (y - 144) / 130); ell(x, y + 2, 13 * z, 5.4 * z); fill(`rgba(60,120,88,${0.2 + 0.55 * q})`); G.hut(x - 3 * z, y, 9 * z, 7 * z, '232,206,160', q > 0.5 ? 1 : 0); G.hut(x + 5 * z, y + 1, 6 * z, 5 * z, '232,206,160', 0); if (q > 0) { haze(x, y - 2, 18 * z, 13 * z, 0.7 * q, c); one(x + 11 * z, y + 1, c, 2.9 * z, q, now); } });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
