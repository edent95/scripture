// 《启示录》第 1 章的画面：拔摩岛上的约翰，七个金灯台中间极亮的那一位，七颗星，七座城。
// 全书（1–22 章）的光色：
//   约翰（写书的人）= 珊瑚杏 '255,168,134'（和约翰一书同色）；像人子的那一位 = 七个灯台中间一团极亮的白金光，没有样子，不画脸、头发、眼睛、脚、衣服；
//   上帝 = 宝座上没有边的光（第 4 章的 throne(K)）；羔羊 = 一只完整的白色小羊，颈边一条细红线，七颗光绕着它（第 4、5 章）；
//   众人、教会里的人 = 蓝白；为道被杀的人 = 小灯；天使 = 暖白的光加长短不一的细光；长老 = 淡金；
//   撒旦、兽 = 贴着地的红黑影子；地上的王 = 紫，金额带放在旁边。
// 公用零件：revProps(K) 返回 lukeProps(K) 的全部，再加上下面这些（第 2 章以后从这一章 import）：
//   theOne(x, y, k, now, a) 像人子的那一位；john(x, y, now, a, r) 约翰；church(x, y, now, a, seed, n) 一小群人；
//   stand(x, y, h, now, lit, a) 一个金灯台，(x, y) 是脚；seven(now, { lit, a, dy }) 七个灯台站成一弯（左三右四，中间空着，位置 STANDS）；
//   star(x, y, r, now, a) 一颗星；stars(x, y, now, a, k) 七颗星弯成一道；
//   isle(now, { y, x, k }) 拔摩岛和海；asia(now, { lit, a }) 从海上看过去的亚西亚七座城，位置 SITES，路 trail(t)；
//   town(n, x, y, k, now, { lit }) 七座城各自的样子：0 以弗所 1 士每拿 2 别迦摩 3 推雅推喇 4 撒狄 5 非拉铁非 6 老底嘉，底边中间在 (x, y)，宽约 130；
//   cloud(x, y, r, seed, a, lit) 一团软边的云；glyph(x, y, z, n, c, a, w) 一个手写的小字；
//   roll(x, y, k, { open, done, seals, broken, a }) 书卷，seals 七个印、broken 揭开几个；flame、sword、key、words、god、shade、stains、dark。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD, lukeProps } from './luke-1.js';
import { RND, johnKit } from './1john-1.js';

export { RND };
export const SEER = '255,168,134', BRIGHT = '255,248,228', WARM = '255,226,158', FIRE = '255,150,70', BLOOD = '222,96,74', EVIL = '196,70,60', PURPLE = '190,150,232', LEAF = '150,206,186', ELDER = '255,232,188', ANGEL = '255,242,212', NATIONS = ['206,222,255', '150,206,196', '236,158,96', '226,160,190', '190,170,240', '222,200,120'];
/** 七个灯台的脚：[x, y, 大小] */
export const STANDS = [[30, 236, 1.24], [84, 208, 1.02], [134, 187, 0.84], [262, 183, 0.8], [306, 194, 0.92], [346, 212, 1.06], [388, 240, 1.26]];
/** 七座城在图上的位置，次序照经文；最后是拔摩 */
export const SITES = [[156, 214], [126, 164], [146, 106], [226, 100], [262, 146], [318, 166], [356, 218]], PATMOS = [52, 246];

export function revProps(K) {
  const { g, at, ell, fill, foam, hills, ink, light, path, ring, seg, sky, water } = K, P = lukeProps(K), { box, fade, haze, olive, one, shape } = P, { god, stains, words, dark, room: hut } = johnKit(K);
  const poly = (pts, c, line, a = 1, lw = 1.2) => { shape(pts); g.closePath(); if (c) fill(c); if (line) ink(line, a, lw); };
  /** 一个手写的希腊字母样的小字，z 是大小 */
  const glyph = (x, y, z, n, c, a = 1, w = 1) => { const G = [[[[-0.7, 1], [-0.7, -0.9], [0.7, -0.7]]], [[[-1, 1], [-0.6, -0.8], [0.7, -0.9], [0.9, 1]]], [[[-1, 1], [0.1, -1]], [[-0.3, -0.2], [1, 1]]], [[[0.8, -0.7], [-0.3, -0.9], [-0.9, 0.1], [-0.2, 1], [0.8, 0.8]]], [[[0, -1.3], [0, 1.3]], [[-0.9, 0.1], [-0.2, -0.6], [0.8, -0.2], [0.4, 0.6], [-0.9, 0.1]]], [[[-0.9, -0.6], [-0.6, 0.3], [0.6, 0.3], [0.9, -0.6]], [[0, -1], [0, 1.2]]], [[[-0.9, -0.5], [-1, 0.7], [0, 0.9], [0, -0.1], [0.2, 0.9], [1, 0.7], [0.8, -0.5]]], [[[-0.8, -0.9], [0.8, -0.8]], [[-0.5, 0], [0.5, 0.1]], [[-0.9, 0.9], [0.9, 0.8]]], [[[-0.9, 0.9], [0, -1], [0.5, 0.9], [-0.9, 0.9]]]][((n * 5 + (n >> 2) * 3) % 9 + 9) % 9]; for (const S of G) { path(S.map(([u, v]) => [x + u * z * 0.7, y + v * z + ((n * 7) % 3 - 1) * z * 0.16])); ink(c, a, w); } };
  /** 一团云：许多软边的小团叠起来，上沿被光照亮；r 半宽，lit 照亮的颜色 */
  const cloud = (x, y, r, seed = 0, a = 1, lit = LAMP, c = '52,66,112') => { if (a <= 0.01) return; for (const pass of [0, 1]) for (let n = 0; n < 11; n++) { const [u, v, w] = RND[(n * 3 + seed * 17) % 400], X = x + (u * 2 - 1) * r * 0.78, h = 1 - Math.abs(u * 2 - 1) * 0.7, Y = y - v * r * 0.34 * h, q = r * (0.26 + w * 0.2) * (0.6 + h * 0.4); g.save(); g.translate(X, Y - (pass ? 0 : q * 0.16)); g.scale(1, 0.72); const G = g.createRadialGradient(0, 0, 0, 0, 0, q); const k = pass ? `rgba(${c},` : `rgba(${lit},`, m = pass ? 0.95 : 0.62; G.addColorStop(0, `${k}${m * a})`); G.addColorStop(0.62, `${k}${m * 0.8 * a})`); G.addColorStop(1, `${k}0)`); g.fillStyle = G; g.fillRect(-q, -q, q * 2, q * 2); g.restore(); } };
  /** 撒旦、恶：贴着地翻动的一片黑影，边上透一点暗红，里头有零星的火星；w 半宽，h 高 */
  const shade = (x, y, w, h, now, a = 1, seed = 0) => fade(a, () => { haze(x, y - h * 0.4, w * 1.5, h * 1.15, 0.5, '150,48,62'); for (let n = 0; n < 15; n++) { const [u, v, t] = RND[(n * 3 + seed * 17 + 100) % 400], e = Math.sin(now * (0.5 + v * 0.5) + t * 9), X = x + (u * 2 - 1) * w * 0.8 + e * w * 0.05, Y = y - v * h * 0.62 * (1 - Math.abs(u * 2 - 1) * 0.6), q = h * (0.5 + 0.3 * t), G = g.createRadialGradient(X, Y, 0, X, Y, q); G.addColorStop(0, 'rgba(7,4,12,0.95)'); G.addColorStop(0.5, 'rgba(12,6,18,0.72)'); G.addColorStop(1, 'rgba(20,8,24,0)'); g.fillStyle = G; g.fillRect(X - q, Y - q, q * 2, q * 2); } for (let n = 0; n < 14; n++) { const [u, v, t] = RND[(n + seed * 11 + 200) % 400], q = (now * 0.13 + t) % 1; ell(x + (u * 2 - 1) * w * 0.8, y - q * h * (0.5 + v * 0.5), 1.3, 1.3); fill(`rgba(${EVIL},${0.9 * Math.sin(Math.PI * q)})`); } });
  const john = (x, y, now, a = 1, r = 6.5) => one(x, y, SEER, r, a, now);
  /** 火苗，底在 (x, y) */
  const flame = (x, y, w, h, now, a = 1, t = 0) => fade(a, () => { const q = Math.sin(now * 5 + t) * w * 0.25, H = h * (0.9 + 0.1 * Math.sin(now * 7 + t * 2)); for (const [z, c] of [[1, 'rgba(222,96,44,0.9)'], [0.68, 'rgba(250,164,70,0.95)'], [0.36, 'rgba(255,240,190,1)']]) { shape([[x, y], [x - w * 1.3 * z, y - H * 0.24 * z, x - w * 0.6 * z, y - H * 0.55 * z], [x - w * 0.1, y - H * 0.75 * z, x + q * z, y - H * z], [x + w * 0.3 * z, y - H * 0.7 * z, x + w * 0.8 * z, y - H * 0.42 * z], [x + w * 1.1 * z, y - H * 0.12 * z, x, y]]); g.closePath(); fill(c); } });
  /** 像人子的那一位：一团极亮的光，没有边，没有样子 */
  const theOne = (x, y, k, now, a = 1) => { if (a <= 0.01) return; haze(x, y, 230 * k, 190 * k, 0.8 * a, GOLD); haze(x, y, 120 * k, 112 * k, 1.3 * a, WARM); haze(x, y, 66 * k, 64 * k, 1.9 * a, BRIGHT); haze(x, y, 34 * k, 34 * k, 2 * a, '255,255,250'); haze(x, y, 34 * k, 34 * k, 2 * a, '255,255,250');
    for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 30], t = (now * (0.05 + v * 0.05) + w) % 1, d = (22 + t * 96) * k; ell(x + Math.cos(u * TAU) * d, y + Math.sin(u * TAU) * d * 0.9, 1.5, 1.5); fill(`rgba(${BRIGHT},${0.85 * a * Math.sin(Math.PI * t)})`); } };
  /** 一小群人 */
  const church = (x, y, now, a = 1, seed = 0, n = 7, w = 26, r = 3) => { for (let m = 0; m < n; m++) { const [u, v] = RND[(m * 7 + seed * 23) % 400]; light(x + (u * 2 - 1) * w, y + (v - 0.5) * w * 0.5, r, LAMP, a * (0.82 + 0.18 * Math.sin(now * 1.6 + m * 2))); } };
  /** 金灯台：三只脚，一根杆，一只浅碗，一朵火 */
  const stand = (x, y, h, now, lit = 1, a = 1) => fade(a, () => { const k = h / 70, w = Math.max(1, 2.6 * k); if (lit > 0.01) haze(x, y - h - 8 * k, 62 * k, 58 * k, 0.95 * lit);
    for (const e of [-1, 0, 1]) { shape([[x, y - 12 * k], [x + e * 13 * k, y - 11 * k, x + e * 15 * k, y + (e ? 0 : 3) * k]]); ink('70,46,22', 1, w + 1.6); shape([[x, y - 12 * k], [x + e * 13 * k, y - 11 * k, x + e * 15 * k, y + (e ? 0 : 3) * k]]); ink(GOLD, 1, w); } seg(x, y - 10 * k, x, y - h + 4 * k, '70,46,22', 1, w + 2); seg(x, y - 10 * k, x, y - h + 4 * k, GOLD, 1, w + 0.3);
    for (const q of [0.24, 0.52, 0.8]) { ell(x, y - h * q, 4.6 * k, 2.6 * k); fill('#a87a34'); ink('255,232,176', 1, 0.9); }
    poly([[x - 13 * k, y - h - 2 * k], [x - 10 * k, y - h + 7 * k, x, y - h + 7 * k], [x + 10 * k, y - h + 7 * k, x + 13 * k, y - h - 2 * k]], '#a87a34', '255,232,176', 1, 1.2); ell(x, y - h - 2 * k, 13 * k, 2.6 * k); fill('#5a3d1c'); ink('255,232,176', 1, 0.9); if (lit > 0.02) flame(x, y - h - 1 * k, 5.4 * k, 25 * k * (0.35 + 0.65 * lit), now, lit, x); });
  const seven = (now, { lit = 1, a = 1, dy = 0 } = {}) => STANDS.forEach(([x, y, z], n) => stand(x, y + dy, 74 * z, now, cl(Array.isArray(lit) ? lit[n] : lit * 7 - n), a));
  const star = (x, y, r, now, a = 1) => { if (a <= 0.01) return; haze(x, y, r * 5, r * 5, 0.9 * a, '226,236,255'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + 0.2, q = r * (n % 2 ? 1.5 : 2.5) * (0.92 + 0.08 * Math.sin(now * 2 + n + x)); poly([[x + Math.cos(t - 0.45) * r * 0.55, y + Math.sin(t - 0.45) * r * 0.55], [x + Math.cos(t) * q, y + Math.sin(t) * q], [x + Math.cos(t + 0.45) * r * 0.55, y + Math.sin(t + 0.45) * r * 0.55]], `rgba(244,248,255,${a})`); } ell(x, y, r * 0.7, r * 0.7); fill(`rgba(255,255,255,${a})`); };
  const starAt = (n, x, y, k = 1) => { const u = n / 6 - 0.5; return [x + u * 104 * k, y + (u * u * 74 - 9 + [2, -4, 3, -3, 4, -2, 2][n]) * k]; };
  const stars = (x, y, now, a = 1, k = 1) => { for (let n = 0; n < 7; n++) star(...starAt(n, x, y, k), 4.6 * k, now, cl(a * 7 - n)); };
  /** 书卷：open 展开几成；done 写到几成；seals 有几个印；broken 揭开了几个 */
  const roll = (x, y, k, { open = 1, done = 1, seals = 0, broken = 0, a = 1, glow = 0.6 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); const w = lerp(7, 46, open); haze(0, 0, 90, 66, glow); box(-w, -25, w * 2, 50, '#dcc894', '120,90,50', 1, 1.2); if (open > 0.3) { const N = 30; for (let n = 0; n < N; n++) { const q = cl(done * N - n); if (q <= 0) break; const c = Math.floor(n / 6), r = n % 6, cw = (w * 2 - 14) / 5, X = -w + 8 + c * cw; for (let m = 0; m < 4; m++) if (m / 4 < q) glyph(X + m * cw * 0.25, -17.5 + r * 7, 1.8, n * 4 + m + r * 3 + c * 2, '88,60,36', 0.95, 0.75); } }
    for (const e of [-1, 1]) { g.beginPath(); g.roundRect(e * w - 5, -28, 10, 56, 5); fill('#b48c54'); ink('255,232,186', 1, 1.3); seg(e * w - 1.5, -24, e * w - 1.5, 24, '120,86,46', 0.7, 0.8); }
    if (seals) for (let n = 0; n < seals; n++) { const yy = -21 + n * 7, on = n >= broken; if (open < 0.3) { if (on) { seg(-13, yy, 13, yy, '90,50,36', 1, 1.4); ell(0, yy, 4.6, 3.3); fill('#b4483a'); ink('255,206,170', 1, 0.9); } } else if (on) { ell(w + 6, yy, 4, 3); fill('#b4483a'); ink('255,206,170', 1, 0.9); } } }));
  /** 两刃的短剑（罗马兵用的那一种：宽刃、木柄、没有横档），平放，尖朝右；(x, y) 是剑柄 */
  const sword = (x, y, len, a = 1, rot = 0) => fade(a, () => at(x, y, rot, () => { const w = len * 0.075; haze(len * 0.5, 0, len * 0.7, len * 0.3, 0.7, LAMP); poly([[0, -w], [len * 0.34, -w * 0.78, len * 0.6, -w * 1.05], [len * 0.78, -w * 1.1, len, 0], [len * 0.78, w * 1.1, len * 0.6, w * 1.05], [len * 0.34, w * 0.78, 0, w]], '#c6d3ee', '255,255,255', 1, 1.5); seg(2, 0, len * 0.94, 0, '92,110,160', 0.9, 1.3); poly([[0, -w * 1.25], [0, w * 1.25], [-w * 1.1, w * 1.1, -w * 1.1, 0], [-w * 1.1, -w * 1.1, 0, -w * 1.25]], '#7a5232', '255,232,176', 1, 1.2); poly([[-w, -w * 0.5], [-w * 1.8, -w * 0.75, -w * 2.5, -w * 0.5], [-w * 3.2, -w * 0.75, -w * 4, -w * 0.5], [-w * 4, w * 0.5], [-w * 3.2, w * 0.75, -w * 2.5, w * 0.5], [-w * 1.8, w * 0.75, -w, w * 0.5]], '#d8c49a', '120,84,44', 1, 1.1); ell(-w * 4.6, 0, w * 0.8, w * 1.05); fill('#7a5232'); ink('255,232,176', 1, 1.2); }));
  /** 罗马时候的铜钥匙：一个小环，一截短柄，前头拐个弯，一排横齿 */
  const key = (x, y, k, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); haze(16, 6, 50, 36, 0.8); for (const [c, w] of [['70,46,22', 8], ['208,156,78', 5]]) { ring(-6, 0, 7, c, 1, w * 0.8); seg(1, 0, 25, 0, c, 1, w); path([[25, 0], [25, 17]]); ink(c, 1, w); for (const q of [5, 11, 17]) seg(25, q, 34, q, c, 1, w * 0.62); } seg(3, -1, 23, -1, '255,240,200', 0.7, 1); }));

  // ── 海、岛、城 ──
  const blk = (x, y, w, h, now, lit, n = 0) => { box(x - w / 2, y - h, w, h, n % 2 ? '#2a3860' : '#222e52', PALE, 0.65, 0.9); if (n % 3 === 0) poly([[x - w / 2 - 2, y - h], [x, y - h - w * 0.26], [x + w / 2 + 2, y - h]], '#6a4038', '226,150,116', 0.9, 0.9); else seg(x - w / 2 - 1.5, y - h, x + w / 2 + 1.5, y - h, STONE, 0.95, 1.6); const c = `rgba(255,206,122,${lit * (0.8 + 0.15 * Math.sin(now * 1.7 + x))})`; box(x - w * 0.12, y - h * 0.5, w * 0.24, h * 0.5, lit > 0.05 ? c : '#0a1022', GOLD, 0.6, 0.6); if (w > 13) box(x + w * 0.24, y - h * 0.8, 3, 4, lit > 0.05 ? c : '#0a1022'); };
  const temple6 = (x, y, w, h, c = '#3a4468') => { box(x - w / 2, y - h * 0.68, w, h * 0.68, '#141c36'); const m = Math.max(4, Math.round(w / 8)); for (let n = 0; n < m; n++) box(x - w / 2 + (n * (w - 3.4)) / (m - 1), y - h * 0.68, 3.4, h * 0.68, '#7a7f98', STONE, 0.7, 0.6); poly([[x - w / 2 - 3, y - h * 0.68], [x, y - h], [x + w / 2 + 3, y - h * 0.68]], c, STONE, 0.95, 1); for (let n = 0; n < 2; n++) box(x - w / 2 - 3 - n * 3, y + n * 2.4, w + 6 + n * 6, 2.4, '#4a5274', STONE, 0.7, 0.6); };
  const crag = (pts, c = '#26304f') => { poly(pts, c, PALE, 0.8, 1.2); };
  const TOWN = [
    // 以弗所：山坡上一座半圆的露天戏台，一条柱廊街通到港口
    (now, o) => { crag([[-104, 2], [-84, -10, -72, -14], [-54, -30, -40, -52], [-26, -66, -6, -70], [10, -80, 26, -64], [46, -58, 56, -36], [76, -22, 86, -12], [98, -4, 108, 2]]); for (let n = 6; n >= 0; n--) { g.beginPath(); g.ellipse(6, -30, 10 + n * 5.2, 7 + n * 4.2, 0, Math.PI, TAU); g.closePath(); fill(n % 2 ? '#5b6184' : '#474e72'); ink(STONE, 0.75, 0.8); } for (const [y, h, w] of [[-20, 11, 62], [-31, 9, 50]]) { box(6 - w / 2, y - h + 11, w, h, '#2b3558', STONE, 0.9, 0.8); for (let n = 0; n < 7; n++) box(6 - w / 2 + 3 + n * (w - 9) / 6, y - h + 12.5, 2.4, h - 2, '#8a8ea4', STONE, 0.6, 0.4); } [[-56, 0, 16, 14], [-38, -4, 15, 17], [-20, 0, 15, 13], [34, -2, 16, 16], [52, 0, 15, 14]].forEach(([x, y, w, h], n) => blk(x, y, w, h, now, o.lit, n)); },
    // 士每拿：圆顶的小山，山头围着一圈城墙，山脚是海湾
    (now, o) => { crag([[-104, 2], [-80, -8, -66, -12], [-46, -24, -34, -48], [-20, -64, 2, -64], [20, -66, 34, -50], [44, -28, 64, -16], [84, -6, 104, 2]]); for (let n = 0; n < 6; n++) { const x = -27 + n * 10.8, y = -52 - Math.sin(((n + 0.5) / 6) * Math.PI) * 9; box(x - 5.4, y - 9, 10.8, 11, '#555c80', STONE, 0.9, 0.8); if (n % 2 === 0) box(x - 3.6, y - 17, 7.2, 19, '#666d90', STONE, 1, 0.9); } for (const [r, y] of [[0, 0], [1, -17], [2, -33]]) for (let n = 0; n < 7 - r * 2; n++) blk(-50 + r * 16 + n * 16.6, y - (n % 2) * 3, 14, 12 + (n % 3) * 2, now, o.lit, n + r); },
    // 别迦摩：又高又陡的山，台地上一座有台阶、两边伸出柱廊的大祭坛，冒着烟
    (now, o) => { crag([[-112, 2], [-92, -8, -80, -12], [-64, -20, -58, -36], [-48, -44, -44, -58], [-36, -80, -24, -88], [-6, -96, 18, -90], [28, -78, 36, -72], [40, -50, 54, -42], [60, -24, 78, -18], [96, -8, 112, 2]]); temple6(4, -92, 26, 22); at(-2, -46, 0, () => { box(-30, -6, 60, 8, '#4a5274', STONE, 1, 1); for (const e of [-1, 1]) { box(e * 23 - 7, -20, 14, 14, '#141c36'); for (const d of [-6, -1, 4]) box(e * 23 + d, -20, 2.4, 14, '#8a8ea4', STONE, 0.8, 0.5); box(e * 23 - 8.5, -23, 17, 3.4, '#666d90', STONE, 1, 0.8); } for (let n = 0; n < 5; n++) box(-14 + n, -1 - n * 2.6, 28 - n * 2, 2.6, '#5b6184', STONE, 0.9, 0.6); box(-8, -20, 16, 7, '#666d90', STONE, 1, 0.9); flame(0, -20, 3.4, 10, now, o.lit); }); for (let n = 0; n < 7; n++) blk(-50 + n * 16.6, -(n % 2) * 3, 14, 12 + (n % 3) * 2, now, o.lit, n); },
    // 推雅推喇：平地上的作坊城，染缸和晾着的紫布，一座冒烟的炼铜炉
    (now, o) => { crag([[-72, 2], [-40, -8, 0, -8], [40, -8, 72, 2]]); [[-54, -4, 18, 18], [-34, -8, 17, 22], [-14, -6, 18, 17], [48, -4, 18, 19]].forEach(([x, y, w, h], n) => blk(x, y, w, h, now, o.lit, n + 1)); poly([[14, -4], [16, -24, 22, -30], [32, -30], [38, -24, 40, -4]], '#6a4638', '236,170,120', 1, 1); box(24, -14, 7, 10, `rgba(255,150,70,${0.3 + 0.7 * o.lit})`, FIRE, 1, 0.8); for (let n = 0; n < 5; n++) { const t = (now * 0.16 + n / 5) % 1; ell(27 + t * 16, -32 - t * 34, 3 + t * 8, 2.4 + t * 6); fill(`rgba(150,150,176,${0.4 * Math.sin(Math.PI * t)})`); } seg(-26, -30, 12, -34, WOOD, 1, 1); for (let n = 0; n < 4; n++) { const x = -20 + n * 8.4, w = Math.sin(now + n); poly([[x, -30.6 - n * 0.8], [x + 6.6, -31.3 - n * 0.8], [x + 6 + w, -14], [x + 0.6 + w, -13]], ['#7a3a74', '#8a4682', '#6a3068', '#94508a'][n], '236,170,220', 0.9, 0.8); } },
    // 撒狄：刀削一样的断崖，崖顶一座堡；崖下的房子多半没有灯
    (now, o) => { crag([[-70, 2], [-40, -10], [-34, -84], [-20, -92, -4, -88], [14, -94, 26, -84], [34, -12], [70, 2]], '#2c3350'); for (let n = 0; n < 9; n++) seg(-32 + n * 7, -80 + (n % 3) * 5, -34 + n * 7.6, -16, PALE, 0.28, 0.9); for (let n = 0; n < 5; n++) { box(-30 + n * 11.6, -100 - (n % 2) * 4, 11, 16 + (n % 2) * 4, '#5b6184', STONE, 1, 0.9); } for (let n = 0; n < 7; n++) blk(-56 + n * 18.4, -(n % 2) * 3, 14, 13, now, n === 1 || n === 5 ? o.lit : 0, n); },
    // 非拉铁非：一座小城，正中是敞着的城门，坡上一行行葡萄
    (now, o) => { crag([[-72, 2], [-40, -26, 0, -30], [40, -26, 72, 2]]); for (let r = 0; r < 3; r++) for (let n = 0; n < 6; n++) for (const e of [-1, 1]) { const x = e * (26 + n * 7), y = -23 + n * 3 - r * 6 + 6; ell(x, y, 2.6, 2); fill('#2c5a50'); ink(LEAF, 0.7, 0.6); } for (const [x, h, n] of [[-52, 13, 1], [-34, 16, 3], [34, 15, 2], [52, 13, 4]]) blk(x, 0, 16, h, now, o.lit, n); for (const e of [-1, 1]) box(e * 16 - 6, -34, 12, 36, '#5b6184', STONE, 1, 1.1); box(-22, -40, 44, 8, '#666d90', STONE, 1, 1.1); const q = g.createLinearGradient(0, -32, 0, 2); q.addColorStop(0, `rgba(214,160,90,${o.lit})`); q.addColorStop(1, `rgba(255,236,176,${o.lit})`); box(-10, -32, 20, 34, '#0a1022'); box(-10, -32, 20, 34, q, GOLD, 1, 1); },
    // 老底嘉：石头管子的水道从远处的白色温泉坡引水进城
    (now, o) => { poly([[-78, -14], [-70, -44, -50, -46], [-30, -46, -22, -14]], '#8f97b4', '244,248,255', 1, 1.1); for (let n = 1; n < 4; n++) { shape([[-74 + n * 4, -14 - n * 8], [-50, -18 - n * 8, -26 - n * 3, -14 - n * 8]]); ink('255,255,255', 0.7, 0.9); } for (let n = 0; n < 4; n++) { const t = (now * 0.14 + n / 4) % 1; ell(-52 + n * 5 + Math.sin(t * 5) * 3, -48 - t * 26, 3 + t * 6, 2 + t * 4); fill(`rgba(220,228,248,${0.42 * Math.sin(Math.PI * t)})`); } crag([[-78, 2], [-60, -14, -20, -14], [20, -18, 40, -16], [66, -12, 78, 2]]); for (let n = 0; n < 5; n++) box(-34 + n * 11, -26, 3.4, 14, '#5b6184', STONE, 0.9, 0.7); box(-40, -31, 56, 5.4, '#8a8ea4', STONE, 1, 1); for (let n = 0; n < 9; n++) seg(-36 + n * 6, -31, -36 + n * 6, -25.6, '60,68,100', 0.8, 0.8); [[24, -10, 17, 22], [42, -12, 18, 26], [60, -6, 16, 19], [32, 1, 16, 14], [52, 2, 17, 15]].forEach(([x, y, w, h], n) => blk(x, y, w, h, now, o.lit, n)); },
  ];
  const town = (n, x, y, k, now, { lit = 1, a = 1, glow = 0.5 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); if (lit > 0.02) haze(0, -30, 110, 74, glow * lit); TOWN[n](now, { lit }); }));
  /** 海和拔摩岛：一座两头高中间细的石头岛 */
  const isleShape = (y) => [[-150, y + 10], [-120, y - 18, -80, y - 26], [-50, y - 60, -18, y - 58], [16, y - 54, 34, y - 30], [66, y - 20, 90, y - 28], [116, y - 46, 140, y - 40], [170, y - 26, 200, y + 10]];
  const isle = (now, { x = 200, y = 214, k = 1, night = 1 } = {}) => { water(0, 3, 0.1, y - 40); at(x, 0, 0, () => { g.translate(0, y); g.scale(k, k); g.translate(0, -y); poly(isleShape(y), '#3a3a52', STONE, 0.95, 1.5); g.save(); shape(isleShape(y)); g.closePath(); g.clip(); for (let n = 0; n < 70; n++) { const [u, v, w] = RND[n + 80], a = -150 + u * 350, b = y - 60 + v * 70; shape([[a, b], [a + 6, b - 3 - w * 4, a + 9 + w * 8, b + 2]]); ink(STONE, 0.28, 1); } for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 160], a = -110 + u * 270, b = y - 34 + v * 40; for (const d of [-1, 0, 1]) seg(a, b, a + d * 3, b - 5, LEAF, 0.6, 0.9); } g.restore(); for (let n = 0; n < 26; n++) { const u = n / 25, a = lerp(-156, 206, u); ell(a, y + 9 + Math.sin(now * 1.4 + n) * 1.6, 8, 1.8); fill(`rgba(${LAMP},0.55)`); } }); };
  const COAST = [[118, 300], [150, 262, 122, 236], [98, 222, 128, 206], [84, 190, 78, 168], [106, 172, 108, 150], [70, 140, 96, 118], [84, 96, 104, 76], [96, 62, 120, 44]];
  /** 从高处看过去的亚西亚：左边是海，陆地上七座城 */
  const asia = (now, { lit = 1, a = 1, big = 0.47 } = {}) => { g.fillStyle = '#16284e'; g.fillRect(L, -400, R - L, 1200); for (let n = 0; n < 34; n++) { const y = -30 + n * 11, pts = []; for (let x = L; x <= 160; x += 12) pts.push([x, y + Math.sin(x * 0.05 + now * 0.7 + n * 1.3) * 1.8]); path(pts); ink(PALE, n % 3 ? 0.13 : 0.26, 0.8); } const E = [[118, 700], ...COAST, [150, 10, 140, -60], [150, -400], [R + 10, -400], [R + 10, 700]]; shape(E); g.closePath(); fill('#29304c'); shape([[118, 700], ...COAST, [150, 10, 140, -60]]); ink(STONE, 1, 1.8); shape([[118, 700], ...COAST, [150, 10, 140, -60]]); g.save(); g.translate(-5, 2); ink(LAMP, 0.35, 1.2); g.restore();
    for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 210], x = 150 + u * 640, y = -10 + v * 300; if (SITES.some(([p, q]) => Math.hypot(p - x, (q - 12 - y) * 1.3) < 38)) continue; const h = 7 + w * 9; shape([[x - h, y], [x - h * 0.2, y - h * 1.3, x + h * 0.2, y - h * 0.9], [x + h * 0.8, y - h * 0.4, x + h * 1.1, y]]); fill('#343c5e'); ink(PALE, 0.42, 0.9); seg(x + h * 0.1, y - h * 0.8, x + h * 0.4, y - 1, PALE, 0.25, 0.7); }
    for (const S of [[[126, 238], [200, 232, 260, 236], [330, 244, 420, 214], [560, 190, 830, 220]], [[110, 150], [170, 140, 230, 162], [290, 188, 380, 150], [560, 110, 830, 130]], [[92, 118], [150, 116, 196, 88], [260, 60, 330, 66], [560, 40, 830, 50]]]) { shape(S); ink('40,72,128', 1, 4); shape(S); ink(LAMP, 0.45, 0.9); }
    at(PATMOS[0], PATMOS[1], 0, () => { poly([[-20, 3], [-14, -7, -4, -8], [4, -14, 9, -5], [18, -6, 22, 3], [0, 9, -20, 3]], '#3a3a52', STONE, 1, 1.2); });
    if (a) SITES.forEach(([x, y], n) => town(n, x, y, big, now, { lit: Array.isArray(lit) ? lit[n] : cl(lit * 7 - n) })); };
  /** 送信的路：从拔摩过海到以弗所，再绕七座城 */
  const WAY = [PATMOS, ...SITES.map(([x, y]) => [x, y + 7])], LEN = WAY.slice(1).map((q, n) => Math.hypot(q[0] - WAY[n][0], q[1] - WAY[n][1])), SUM = LEN.reduce((p, q) => p + q, 0);
  const trail = (t) => { let d = cl(t) * SUM; for (let n = 0; n < LEN.length; n++) { if (d <= LEN[n] || n === LEN.length - 1) { const q = cl(d / LEN[n]), [a, b] = WAY[n], [c, e] = WAY[n + 1], u = Math.sin(Math.PI * q) * (n % 2 ? 6 : -6); return [lerp(a, c, q) + u, lerp(b, e, q) + u * 0.6]; } d -= LEN[n]; } };
  return { ...P, asia, cloud, glyph, hut, church, dark, flame, god, isle, john, key, poly, roll, seven, shade, stains, stand, star, starAt, stars, sword, temple6, theOne, town, trail, words, blk };
}

export const BEATS = [
  { at: '把必须快要发生的事交给', set: 'relay', dur: 7, p: {} },
  { at: '把自己看见的都说了出来', set: 'witness', dur: 7, p: {} },
  { at: '有福了，因为时候近了', set: 'read', dur: 7, p: {} },
  { at: '亚西亚（今土耳其西部的罗马行省）', set: 'map', dur: 7, p: { lit: 1 } },
  { at: '从他宝座前的七灵', set: 'spirits', dur: 7, p: {} },
  { at: '死人中头一个生的', set: 'first', dur: 7.5, p: {} },
  { at: '从我们的罪', set: 'freed', dur: 7.5, p: {} },
  { at: '他驾着云来了', set: 'clouds', dur: 7.5, p: {} },
  { at: '我是阿拉法', set: 'alpha', dur: 7, p: {} },
  { at: '到了爱琴海里的一个小岛', set: 'isle', dur: 7, p: { land: 1 } },
  { at: '我后面有一个大声音', set: 'isle', dur: 6.5, p: { land: 1, voice: 1 } },
  { at: '把你看见的写在书卷上', set: 'send', dur: 7.5, p: {} },
  { at: '送到以弗所，送到士每拿', set: 'map', dur: 9, p: { lit: 1, route: 1 } },
  { at: '我转过身来', set: 'lamps', dur: 7.5, p: { lit: 1 } },
  { at: '有一位好像人子的', set: 'lamps', dur: 6.5, p: { lit: 1, one: 1 } },
  { at: '白得像白羊毛', set: 'near', dur: 7, p: { a: 1 } },
  { at: '烧得通红的亮铜', set: 'near', dur: 7, p: { a: 0, b: 1 } },
  { at: '右手拿着七颗星', set: 'near', dur: 7, p: { a: 0, b: 0, c: 1 } },
  { at: '像太阳尽力照耀', set: 'near', dur: 6, p: { a: 0, b: 0, c: 0, d: 1 } },
  { at: '就倒在他脚前', set: 'fall', dur: 6, p: { down: 1 } },
  { at: '把右手放在我身上', set: 'fall', dur: 7, p: { down: 1, touch: 1 } },
  { at: '死亡和阴间的钥匙', set: 'keys', dur: 7, p: {} },
  { at: '都写下来', set: 'three', dur: 7.5, p: {} },
  { at: '七颗星是七个教会的使者', set: 'pairs', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { map: { lit: 0, route: 0 }, isle: { land: 0, voice: 0 }, lamps: { lit: 0, one: 0 }, near: { a: 0, b: 0, c: 0, d: 0 }, fall: { down: 0, touch: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K, V = revProps(K);
  const { altar, angel, asia, box, cloud, glyph, hut, church, crown, dark, fade, far, flame, god, ground, haze, isle, john, key, lamp, mat, poly, roll, seven, shape, stains, stand, star, starAt, stars, sword, theOne, town, trail, words } = V;
  /** 灯台站着的地方：看不见尽头的地面，微微发亮 */
  const floor = (now, a = 1) => { sky(0.55); ground(168, '#1d2140'); haze(200, 210, 330, 70, 0.55 * a); };

  return {
    relay({ s, now }) {
      // 从上帝到耶稣，到天使，到岛上的约翰：一卷书一站一站传下来
      sky(1); isle(now, { x: 330, y: 250, k: 0.62 }); const Q = [[34, 14], [128, 72], [226, 122], [316, 202]], t = ramp(s, -0.6, 5.4) * 3, n = Math.min(2, Math.floor(t)), q = ease(t - n), X = lerp(Q[n][0], Q[n + 1][0], q), Y = lerp(Q[n][1], Q[n + 1][1], q) - Math.sin(Math.PI * q) * 14;
      god(26, 6, 220, now); theOne(...Q[1], 0.42, now, ramp(t, 0.5, 1)); angel(...Q[2], now, ramp(t, 1.4, 2), 0.85); john(...Q[3], now, 0.5 + 0.5 * ramp(t, 2.4, 3)); for (let m = 0; m < 3; m++) if (t > m) words(...Q[m], ...Q[m + 1], cl(t - m), now, WARM, { bend: -14, n: 9 }); roll(lerp(X, 296, ramp(t, 2.8, 3)), lerp(Y, 196, ramp(t, 2.8, 3)) - 18, 0.46, { open: 0 });
    },
    witness({ s, now }) {
      // 约翰照着看见的写：书卷越展越长，一行行字
      sky(0.8); const k = ramp(s, 0.2, 6.4), Z = 2.75, CX = 196, CY = 140; g.fillStyle = '#33304a'; g.fillRect(L, 92, R - L, 700); seg(L, 92, R, 92, STONE, 0.9, 1.4); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 40], x = L + u * (R - L), y = 100 + v * 180; shape([[x, y], [x + 12, y - 4 * w, x + 20 + w * 16, y + 3]]); ink(STONE, 0.25, 1); } haze(CX, CY, 260, 130, 0.8); roll(CX, CY, Z, { done: k, glow: 0 }); const c = Math.min(4, Math.floor(k * 5)), X = CX + (-38 + (c + 0.6) * 15.6) * Z, Y = CY + (-18 + Math.min(1, k * 5 - c) * 36) * Z; seg(X + 4, Y - 4, X + 40, Y - 34, '92,64,36', 1, 5); seg(X + 4, Y - 4, X + 40, Y - 34, '236,206,150', 1, 3); seg(X, Y, X + 5, Y - 5, '60,40,26', 1, 2.6); john(X + 52, Y - 40, now, 1, 9);
    },
    read({ s, now }) {
      // 屋里，一个人对着书卷念，众人坐着听；念到的字飘过来，各人里面多了一点金
      hut(now, { FY: 190 }); lamp(70, 158, now, 1, 1.4); box(48, 166, 44, 5, '#5a4430', WOOD, 1, 1.2); for (const x of [54, 86]) seg(x, 171, x - 2, 206, WOOD, 1, 2.4); roll(128, 168, 0.82, { done: 1 }); poly([[92, 204], [98, 192], [158, 192], [164, 204]], '#4a3828', WOOD, 1, 1.2); light(188, 158, 6.5, LAMP, 1); const k = ramp(s, 0.6, 4.4), F = [[232, 200], [250, 222], [272, 192], [292, 226], [312, 204], [334, 186], [346, 220], [372, 202], [222, 240], [262, 248], [322, 246], [370, 240]]; F.forEach(([x, y], n) => { light(x, y, 4, LAMP, 1); light(x, y, 2, GOLD, ramp(s, 2 + n * 0.25, 3.4 + n * 0.25)); if (n % 2 === 0) words(190, 152, x, y - 4, k, now, WARM, { bend: -30, n: 6 }); });
    },
    map({ s, now, p, B }) {
      const r = B.p.route ? p.route : 0; asia(now, { lit: B.p.route ? Array.from({ length: 7 }, (_, n) => 0.25 + 0.75 * cl((r - [0.2, 0.31, 0.44, 0.59, 0.72, 0.84, 0.97][n]) * 14)) : p.lit }); john(PATMOS[0], PATMOS[1] - 6, now, 1, 5.5);
      if (B.p.route) { const t = ramp(s, 0.4, 7.6), S = []; for (let q = 0; q < t; q += 0.012) S.push(trail(q)); S.forEach(([x, y], n) => { ell(x, y, 1.7, 1.2); fill(`rgba(${WARM},${n % 2 ? 0.95 : 0.4})`); }); const [x, y] = trail(t); roll(x, y - 12, 0.4, { open: 0, glow: 1.4 }); } else for (let n = 0; n < 7; n++) words(PATMOS[0], PATMOS[1] - 8, SITES[n][0], SITES[n][1] - 8, ramp(s, 0.4 + n * 0.4, 2 + n * 0.4), now, SEER, { bend: -24, n: 6 });
    },
    spirits({ s, now }) {
      // 上头是没有边的光，前面七朵火；光一粒粒落到底下七座城
      sky(0.9); god(200, 24, 230, now, ramp(s, 0, 1.6)); const k = ramp(s, 2.6, 5); for (let n = 0; n < 7; n++) { const x = 92 + n * 36, y = 116 - Math.abs(n - 3) * 5 + (n % 2) * 4, a = ramp(s, 0.8 + n * 0.22, 1.6 + n * 0.22); haze(x, y - 12, 34, 34, 0.8 * a, FIRE); flame(x, y, 7, 32 * a, now, a, n * 2); }
      ground(232, '#1f2542'); for (let n = 0; n < 7; n++) town(n, -10 + n * 70, 250 + (n % 2) * 6, 0.46, now, { lit: k }); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 100], t = (now * 0.13 + w) % 1; ell(lerp(110 + u * 180, -20 + u * 440, t), lerp(124, 236, t), 1.6, 1.6); fill(`rgba(${WARM},${k * Math.sin(Math.PI * t)})`); }
    },
    first({ s, now }) {
      // 山谷里全是灭了的光；其中一盏先亮起来，往上去；远处诸王的光低下去
      const k = ramp(s, 1.4, 3.4), up = ramp(s, 3, 6); sky(0.6); hills(120, L, R, 0.7); ground(126, '#14182c'); for (let n = 0; n < 6; n++) { const x = [18, 76, 132, 268, 324, 382][n], y = 136 + (n % 2) * 8 + up * 6; light(x, y, 6.4, PURPLE, 0.95); crown(x + 17, y + 12, 0.95); }
      for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 40], x = lerp(-150, 550, (n * 0.618) % 1), y = 170 + v * 96; if (Math.hypot(x - 200, y - 214) < 26) continue; ring(x, y, 6, '134,146,186', 0.85, 1.5); ell(x, y, 4.6, 4.6); fill('rgba(30,36,62,0.9)'); if (up > 0.6 && n % 5 === 0) light(x, y, 2, WARM, (up - 0.6) * 1.6); }
      ring(200, 214, 7, '134,146,186', 0.9 * (1 - k), 1.6); const Y = lerp(214, 78, up); theOne(200, Y, 0.62 * lerp(0.4, 1, k), now, k); if (up > 0.02) for (let n = 0; n < 24; n++) { const t = n / 24; ell(200 + Math.sin(n * 2.4) * 5, lerp(214, Y + 20, t), 1.6, 1.6); fill(`rgba(${WARM},${0.7 * up * t})`); }
    },
    freed({ s, now }) {
      // 抹着黑泥的光，被一片红里带金的光冲干净，走到坛前
      const w = ramp(s, 0.8, 3.6), go = ramp(s, 3.4, 6.6); sky(0.7); hills(150, L, R, 0.6); ground(158, '#20243f'); altar(322, 190, 1.1, now, 1); const E = lerp(-60, 300, w); for (let n = 0; n < 60; n++) { const [u, v, t] = RND[n + 260], x = E - u * 130, y = 168 + v * 86 + Math.sin(now * 1.6 + n) * 4; ell(x, y, 2 + t * 2, 1.6 + t); fill(`rgba(${n % 3 ? '240,120,96' : WARM},${0.85 * (1 - u) * (1 - go)})`); } haze(E - 50, 212, 110, 60, 0.9 * (1 - go), BLOOD);
      for (let n = 0; n < 9; n++) { const v = (n * 0.618) % 1, x0 = 34 + n * 21, y0 = 184 + v * 62, clean = cl((E - x0) / 50), x = lerp(x0, 130 + n * 15, go), y = lerp(y0, 196 + v * 56, go); light(x, y, 9, clean > 0.6 ? '255,240,206' : LAMP, 0.85 + 0.15 * clean); stains(x, y, 9, 1, n, clean); }
      god(322, 30, 120, now, go);
    },
    clouds({ s, now }) {
      const k = ramp(s, 0, 4.4); sky(1); const y = lerp(-20, 78, k); theOne(200, y, 0.95, now, k); for (let n = 0; n < 15; n++) { const m = (n * 7) % 15; cloud(200 + (m - 7) * 44, y + 48 + Math.abs(m - 7) * 3 + (m % 3) * 6, 58, m, k, m > 4 && m < 10 ? ANGEL : LAMP); }
      hills(190, L, R, 0.8); ground(196, '#191f3a'); for (let n = 0; n < 74; n++) { const [u, v] = RND[n + 60], x = lerp(-200, 600, (n * 0.618) % 1), q = 206 + v * 66, b = Math.sin(now * 1.8 + n * 1.3); light(x, q + ramp(s, 3.4, 5) * (2 + b * 1.6), 3.4, NATIONS[n % 6], 0.95); if (n % 3 === 0) { const t = (now * 0.4 + u) % 1; ell(x + 5, q + t * 12, 1.1, 1.8); fill(`rgba(${LAMP},${ramp(s, 3.4, 5) * Math.sin(Math.PI * t)})`); } }
    },
    alpha({ s, now }) {
      // 一长卷字，从头一个亮到末一个：两头都是同一道光
      sky(0.9); const k = ramp(s, 0.2, 5.6), X1 = lerp(66, 380, k), Y = (x) => 146 + Math.sin(x * 0.012) * 16, A = [], C = []; for (let x = 20; x < X1; x += 6) { A.push([x, Y(x) - 34]); C.push([x, Y(x) + 34]); } god(200, 60, 230, now, 0.7); path([...A, ...C.reverse()]); g.closePath(); fill('#cfba86'); ink('255,240,204', 1, 1.4);
      for (let n = 0; n < 24; n++) { const x = 40 + n * 13.9, y = Y(x), end = n === 0 || n === 23; if (x > X1 - 10) break; haze(x, y, end ? 46 : 14, end ? 54 : 34, end ? 1.7 : 0.6, end ? '255,255,240' : WARM); for (let m = 0; m < 5; m++) glyph(x, y - 24 + m * 12, end ? 4.6 : 3.6, end ? (n ? 8 : 0) : n * 5 + m, end ? '170,70,24' : '104,78,50', 1, end ? 2 : 1.2); }
      for (const [x, y] of [[20, Y(20)], [X1, Y(X1)]]) { g.beginPath(); g.roundRect(x - 9, y - 43, 18, 86, 8); fill('#b48c54'); ink('255,232,186', 1, 1.5); seg(x + 2, y - 36, x + 2, y + 36, '120,86,46', 0.7, 0.9); }
    },
    isle({ s, now, p, B }) {
      sky(1); isle(now, { y: 236 }); const v = p.voice, t = ramp(s, 0.2, 5.4), first = !B.p.voice; if (v < 0.98) fade(1 - v, () => at(first ? lerp(110, -26, t) : -26, 206 + Math.sin(now * 1.2) * 1.5, 0, () => { g.scale(-0.42, 0.42); K.ship({ sail: 1 }); })); john(188, 212, now, 1, 8);
      if (v > 0.01) { // 声音从他背后来：岩石后面一片光，一股一股的光粒越过他
        haze(330, 110, 170, 140, 1.2 * v, WARM); fade(v, () => { poly([[232, 118], [262, 132, 292, 120], [322, 106, 342, 64], [346, 60, 350, 64], [346, 124, 308, 150], [276, 166, 238, 170], [226, 146, 232, 118]], '#a87a44', '255,232,186', 1, 1.8); for (let n = 0; n < 7; n++) { const u = n / 7; shape([[lerp(252, 330, u), lerp(128, 88, u * u)], [lerp(262, 342, u), lerp(146, 100, u * u), lerp(256, 336, u), lerp(166, 112, u)]]); ink('255,232,186', 0.5, 1.1); } ell(235, 144, 9, 26, 0.04); fill('#3a2616'); ink('255,232,186', 1, 1.6); });
        for (let n = 0; n < 84; n++) { const [u, q, w] = RND[n + 120], t2 = (now * 0.34 + Math.floor(u * 5) / 5 + q * 0.05) % 1, a = Math.PI + (w - 0.5) * 1.1, d = 14 + t2 * 250; ell(230 + Math.cos(a - 0.35) * d, 146 + Math.sin(a - 0.35) * d * 0.8, 1.9, 1.9); fill(`rgba(${WARM},${v * 0.95 * Math.sin(Math.PI * t2)})`); } }
    },
    send({ s, now }) {
      // 岩石上一卷书，写完了，变成七卷，各往一座城去
      sky(1); water(0, 6, 0.08, 152); for (let n = 0; n < 7; n++) town(n, 14 + n * 62, 152 - (n % 2) * 4, 0.44, now, { lit: 0.35 + 0.65 * ramp(s, 4.4 + n * 0.25, 5.4 + n * 0.25) }); poly([[50, 330], [70, 246, 130, 236], [260, 228], [340, 240, 356, 330]], '#3a3a52', STONE, 1, 1.5); roll(196, 206, 1.05, { done: ramp(s, 0.2, 2.2) }); john(278, 222, now, 1, 7.5); for (let n = 0; n < 7; n++) { const t = ramp(s, 2.2 + n * 0.25, 5 + n * 0.25); if (t <= 0) continue; const X = 14 + n * 62; roll(lerp(196, X, t), lerp(200, 116, t) - Math.sin(Math.PI * t) * 46, lerp(0.5, 0.36, t), { open: 0, glow: 1.2 }); }
    },
    lamps({ s, now, p }) {
      floor(now, p.lit); theOne(200, 104, 0.9, now, p.one); seven(now, { lit: p.lit }); john(200, 246, now, 1 - 0.2 * p.one, 7); if (p.one < 0.5) for (let n = 0; n < 7; n++) { const q = n / 7; ell(200 + Math.cos(q * 5 + 1.6) * 13, 246 + Math.sin(q * 5 + 1.6) * 6, 1.6, 1.2); fill(`rgba(${SEER},${0.8 * q * (1 - p.one * 2)})`); }
    },
    near({ s, now, p }) {
      // 那一位在中间，只有光；经文拿来比的东西一样一样在旁边亮起来
      floor(now); const d = p.d; for (const [x, y, z] of [[-46, 236, 1.2], [446, 236, 1.2], [-130, 210, 1], [530, 210, 1]]) stand(x, y, 74 * z, now, 1); for (const [x, y] of [[14, 172], [44, 164], [356, 164], [386, 172]]) stand(x, y, 40, now, 1, 0.75); theOne(200, 104, 0.95 + d * 0.5, now, 1);
      if (p.a > 0.01) fade(p.a, () => { // 一堆雪白的羊毛落着雪；一朵火
        haze(84, 180, 96, 74, 1, '226,236,255'); for (const pass of [0, 1]) for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 10], X = 84 + (u * 2 - 1) * 46, Y = 200 - v * 44 * (1 - Math.abs(u * 2 - 1) * 0.75), r = 8 + v * 4; if (!pass) { ell(X, Y, r + 1.4, r); fill('rgba(255,255,255,1)'); } else { ell(X, Y, r, r * 0.9); fill('#dfe6f6'); g.beginPath(); for (let q = 0; q < 7; q += 0.4) g.lineTo(X + Math.cos(q) * r * 0.7 * (1 - q / 8), Y + Math.sin(q) * r * 0.6 * (1 - q / 8)); ink('130,146,190', 0.8, 1); } }
        poly([[30, 194], [36, 226, 52, 236], [84, 241, 116, 236], [132, 226, 138, 194], [84, 204, 30, 194]], '#6a4c30', '236,196,140', 1, 1.5); g.save(); shape([[30, 194], [36, 226, 52, 236], [84, 241, 116, 236], [132, 226, 138, 194], [84, 204, 30, 194]]); g.clip(); for (let m = 0; m < 5; m++) { shape([[28, 200 + m * 8], [84, 210 + m * 8, 140, 200 + m * 8]]); ink('236,196,140', 0.6, 1.2); } for (let m = 0; m < 17; m++) seg(32 + m * 6.6, 192, 40 + m * 5.6, 240, '236,196,140', 0.45, 1.1); g.restore();
        for (let n = 0; n < 36; n++) { const [u, v, w] = RND[n + 200], t = (now * 0.11 + w) % 1; ell(24 + u * 124 + Math.sin(t * 6 + n) * 5, lerp(60, 214, t), 1.9, 1.9); fill(`rgba(255,255,255,${Math.sin(Math.PI * t)})`); } haze(318, 170, 90, 90, 1.1, FIRE); poly([[284, 212], [290, 226, 318, 226], [346, 226, 352, 212]], '#6a4a30', '255,206,150', 1, 1.3); for (const [x, w, h] of [[302, 13, 60], [334, 13, 66], [318, 18, 96]]) flame(x, 212, w, h * ramp(s, 1.4, 3), now, 1, x); });
      if (p.b > 0.01) fade(p.b, () => { // 炉里烧红的铜；许多股水往下流
        haze(84, 190, 110, 80, 1.2, FIRE); poly([[34, 238], [36, 186, 58, 160], [110, 160], [132, 186, 134, 238]], '#6a4638', '236,170,120', 1, 1.6); for (let n = 0; n < 12; n++) { const [u, v] = RND[n]; shape([[44 + u * 78, 176 + v * 50], [50 + u * 78, 173 + v * 50, 57 + u * 78, 177 + v * 50]]); ink('236,170,120', 0.5, 1); } g.beginPath(); g.moveTo(56, 238); g.lineTo(56, 206); g.arc(84, 206, 28, Math.PI, TAU); g.lineTo(112, 238); g.closePath(); fill('#ffb45a'); ink('255,232,176', 1, 1.6); for (let n = 0; n < 5; n++) flame(62 + n * 11, 238, 7, 34 + (n % 2) * 10, now, 0.8, n); poly([[60, 226], [66, 218], [104, 218], [110, 226], [104, 234], [66, 234]], '#fff0c0', '255,140,60', 1, 1.6);
        poly([[236, 330], [240, 214], [252, 170, 262, 150], [276, 122, 310, 126], [340, 104, 372, 116], [420, 92, 500, 100], [700, 90, 840, 120], [840, 330]], '#2a3150', PALE, 0.9, 1.5); for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 90], x = 262 + u * 300, y = 140 + v * 90; shape([[x, y], [x + 8, y - 6, x + 16 + w * 8, y + 2]]); ink(PALE, 0.28, 1); }
        for (const [x, w, y0, y1] of [[274, 13, 138, 222], [312, 26, 126, 234], [360, 17, 114, 226], [412, 30, 104, 234], [470, 18, 100, 226]]) { const E = (d, q) => x + d * w * (0.75 + q * 0.5) + Math.sin(q * 6 + d * 3) * 1.6; const A = [], C = []; for (let q = 0; q <= 1.001; q += 0.1) { A.push([E(-0.5, q), lerp(y0, y1, q)]); C.push([E(0.5, q), lerp(y0, y1, q)]); } path([...A, ...C.reverse()]); g.closePath(); fill('#5f8ad2'); for (let m = 0; m < w * 0.7; m++) { const d = m / (w * 0.7) - 0.5, t = (now * 0.9 + RND[m * 3 + 20][0]) % 1; seg(E(d, t), lerp(y0, y1, t * 0.86), E(d, t + 0.12), lerp(y0, y1, t * 0.86 + 0.14), '240,247,255', 0.95, 1.5); } for (let m = 0; m < 9; m++) { const [u, v] = RND[m + 300], t = (now * 0.8 + v) % 1; ell(x + (u - 0.5) * w * 2.4 * (0.4 + t), y1 - Math.sin(Math.PI * t) * 11, 2.4, 2.2); fill(`rgba(255,255,255,${0.9 * (1 - t)})`); } }
        poly([[230, 236], [280, 224, 340, 232], [440, 222, 560, 232], [700, 226, 840, 232], [840, 330], [240, 330], [214, 262, 230, 236]], '#34589c', LAMP, 0.8, 1.3); for (let n = 0; n < 12; n++) { const x = 250 + n * 26 + Math.sin(now + n) * 5; seg(x, 244 + (n % 3) * 9, x + 18, 244 + (n % 3) * 9, LAMP, 0.6, 1.1); } });
      if (p.c > 0.01) { stars(96, 150, now, lightUp(s, p.c), 1.25); sword(250, 212, 122, p.c * ramp(s, 2.4, 4)); }
      if (d > 0.01) { for (let n = 0; n < 44; n++) { const t = (n / 44) * TAU + 0.05, r0 = 48 + (n % 3) * 7, r1 = r0 + (n % 2 ? 90 : 150) * d + 10 * Math.sin(now * 2 + n); poly([[200 + Math.cos(t - 0.022) * r0, 104 + Math.sin(t - 0.022) * r0], [200 + Math.cos(t) * r1, 104 + Math.sin(t) * r1], [200 + Math.cos(t + 0.022) * r0, 104 + Math.sin(t + 0.022) * r0]], `rgba(255,232,170,${0.55 * d})`); } haze(200, 104, 420, 300, 1.1 * d, WARM); haze(200, 104, 120, 110, 2 * d, '255,255,246'); }
    },
    fall({ s, now, p }) {
      floor(now); STANDS.forEach(([x, y, z], n) => { if (n !== 2) stand(x, y, 74 * z, now, 1); }); const d = p.down, t = p.touch, X = lerp(150, 128, d), Y = lerp(150, 238, d * d); theOne(236, 100, 1, now, 1); if (d < 0.98 || t < 0.02) for (let n = 1; n < 5; n++) light(lerp(150, X, n / 5), lerp(150, Y, n / 5), 3, SEER, 0.22 * Math.sin(Math.PI * d));
      if (t > 0.01) { for (let n = 0; n < 70; n++) { const [u, v, w] = RND[n + 50], q = (now * 0.24 + w) % 1; if (q > t) continue; ell(lerp(226, X, q) + (u - 0.5) * 34 * (1 - q), lerp(122, Y - 4, q ** 1.3) + (v - 0.5) * 20 * (1 - q), 2.1, 2.1); fill(`rgba(${BRIGHT},${t * Math.sin(Math.PI * q)})`); } haze(X, Y, 60 * t, 40 * t, 1.2 * t, WARM); }
      ring(X, Y, 7, SEER, 0.9 * d, 1.4); john(X, Y, now, lerp(1, 0.16, d * (1 - t)), 7.5);
    },
    keys({ s, now }) {
      // 山岩里一道黑门；光拿着两把钥匙，门开了，里面照亮了
      const k = ramp(s, 2.6, 5.8); sky(0.6); poly([[-430, 300], [-300, 90, -120, 70], [20, 20, 130, 26], [250, 22, 300, 80], [420, 130, 600, 90], [760, 100, 830, 300]], '#262b46', PALE, 0.7, 1.4); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 140], x = -200 + u * 720, y = 80 + v * 170; shape([[x, y], [x + 9, y - 6 * w, x + 16 + w * 12, y + 3]]); ink(PALE, 0.22, 1); } ground(236, '#1a1e36'); poly([[56, 240], [60, 150, 52, 84], [90, 62, 130, 66], [176, 62, 206, 82], [196, 160, 202, 240]], '#4a5070', STONE, 1, 2); box(74, 88, 108, 150, '#04060e', STONE, 0.8, 1.4); fade(k, () => { const q = g.createLinearGradient(0, 88, 0, 238); q.addColorStop(0, 'rgba(255,210,130,0.75)'); q.addColorStop(1, 'rgba(255,240,196,0.95)'); box(74, 88, 108, 150, q); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 70]; light(86 + u * 84, 130 + v * 96, 3, LAMP, 1); } });
      for (const e of [-1, 1]) { const w = 54 * lerp(1, 0.3, k), x = e < 0 ? 74 : 182, d = e * -w; poly([[x, 88], [x + d, 88 + 9 * k], [x + d, 238 + 8 * k], [x, 238]], '#343a56', STONE, 1, 1.4); for (let m = 0; m < 7; m++) { const v = 100 + m * 20; shape([[x + d * 0.12, v], [x + d * 0.5, v + 5 - (m % 3) * 4, x + d * 0.9, v + 2 + 4 * k]]); ink(STONE, 0.3, 1); } ring(x + d * 0.8, 172, 6 * (1 - k * 0.4), '214,166,88', 1, 2.2); } haze(128, 170, 130, 110, 0.9 * k); theOne(292, 92, 0.72, now, 1); const j = ramp(s, 0.4, 2.2); key(lerp(290, 236, j), lerp(166, 172, j), 1.25, 0.12, 1); key(lerp(330, 296, j), lerp(190, 204, j), 1.25, -0.06, 1);
    },
    three({ s, now }) {
      // 上头三样东西依次出现：看见的、现在有的、将要发生的；底下的书卷跟着一段段写
      sky(0.8); const Q = [0.2, 2.2, 4.2].map((t) => ramp(s, t, t + 1.6)); g.fillStyle = '#2b2a42'; g.fillRect(L, 196, R - L, 500); seg(L, 196, R, 196, STONE, 0.8, 1.3);
      fade(Q[0], () => { theOne(66, 74, 0.5, now, 1); for (const [x, y, z] of [[14, 150, 1], [34, 138, 0.86], [98, 138, 0.86], [118, 150, 1]]) stand(x, y, 50 * z, now, 1); }); fade(Q[1], () => { haze(204, 130, 80, 50, 0.7); [[178, 116, 2], [222, 108, 4], [246, 134, 0], [164, 146, 5], [208, 150, 6]].forEach(([x, y, n]) => town(n, x, y, 0.38, now)); }); fade(Q[2], () => { haze(338, 120, 90, 60, 1.2, BLOOD); for (let n = 0; n < 5; n++) star(290 + n * 24, 40 + ((n * 37) % 30) + ((now * 9 + n * 13) % 26), 3, now, 0.9); poly([[282, 152], [296, 118, 312, 112], [322, 96, 336, 104], [350, 84, 362, 104], [384, 116, 394, 152]], '#3a2c40', '236,150,120', 1, 1.5); for (let n = 0; n < 4; n++) { ell(302 + n * 24, 92 + (n % 2) * 8, 19, 9); fill('#4a4058'); ink('236,170,150', 0.9, 1.1); } });
      const k = cl(s / 6.8), Z = 1.72, c = Math.min(4, Math.floor(k * 5)), X = 200 + (-38 + (c + 0.6) * 15.6) * Z, Y = 232 + (-18 + Math.min(1, k * 5 - c) * 36) * Z; roll(200, 232, Z, { done: k }); seg(X + 3, Y - 3, X + 26, Y - 22, '236,206,150', 1, 2.6); john(X + 34, Y - 26, now, 1, 7.5);
    },
    pairs({ s, now }) {
      // 每个灯台旁边聚着一小群人，每个灯台上头一颗星
      floor(now); const k = ramp(s, 0.4, 4.6); STANDS.forEach(([x, y, z], n) => { const q = ramp(s, 0.5 + n * 0.45, 2.1 + n * 0.45), [a, b] = starAt(n, 200, 58, 1.3), h = 74 * z, tx = x + (x < 200 ? 4 : -4), ty = y - h - 52 * z; stand(x, y, h, now, 1); church(x + (x < 200 ? 24 : -24) * z, y + 16 * z, now, q, n, 5, 23 * z, 3.4 * z); star(lerp(a, tx, q), lerp(b, ty, q), 5 * z, now, 1); if (q > 0.9) for (let m = 0; m < 5; m++) { const t = (now * 0.35 + m / 5) % 1; ell(tx + Math.sin(m * 3) * 2, lerp(ty + 8, y - h - 26 * z, t), 1.3, 1.3); fill(`rgba(226,236,255,${Math.sin(Math.PI * t)})`); } });
      theOne(200, lerp(96, 112, k), 0.6, now, 1);
    },
  };
};
/** 七颗星一颗接一颗亮：前两秒多亮完 */
const lightUp = (s, a) => (a > 0.98 ? 1 : Math.min(a * 1.2, ramp(s, 0, 2.6)));

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
