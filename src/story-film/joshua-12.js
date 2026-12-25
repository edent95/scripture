// 《约书亚记》第 12 章故事版的画面：被打败的王的名单。一个王 = 一盏小陶灯，数到谁，谁的灯就灭，只剩一缕烟；每一段名单放在它自己的地方（棕树城、山洞前、旱地、湖边、海边的山口），不排成格子。
// 光照 joshua-1.js。西宏、噩 = 暗红加环（噩大得多，利乏音人身材高大）；摩西 金加杖。方向：东在右、西在左。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, MUD, STONE, TRIBE } from './legacy/joshua-1.js';
import { northProps } from './legacy/joshua-11.js';

const RND = (() => { const r = seeded(1212); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '这一章停下来数一数', set: 'list', dur: 7.5, p: {} },
  { at: '从死海东边的亚嫩谷', set: 'gorge', dur: 7.5, p: {} },
  { at: '第一个是西宏', set: 'sihon', dur: 7, p: {} },
  { at: '往西下去', set: 'salt', dur: 8, p: {} },
  { at: '第二个是巴珊王噩', set: 'og', dur: 7.5, p: {} },
  { at: '他管着黑门山', set: 'bashan', dur: 7.5, p: {} },
  { at: '击杀这两个王的是', set: 'give', dur: 7.5, p: {} },
  { at: '再数约旦河西边', set: 'west', dur: 7.5, p: {} },
  { at: '亚拉巴是约旦河谷', set: 'six', dur: 9, p: {} },
  { at: '艾城王，一个', set: 'palms', dur: 7, p: {} },
  { at: '躲进山洞的那五个王', set: 'five', dur: 8, p: {} },
  { at: '每念到一个名字', set: 'dry', dur: 8.5, p: {} },
  { at: '然后是最大的夏琐', set: 'lake', dur: 8.5, p: {} },
  { at: '他纳和米吉多守着', set: 'pass', dur: 8.5, p: {} },
  { at: '王一共三十一个', set: 'all', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const J = northProps(K), { T, RED, above, boulder, cave, chief, coast, curve, datePalm, day, elder, fade, foe, folk, haze, host, joshua, knoll, lake, land, oak, olive, fire, smoke, one, out, prints, ridge, river, shape, sheep, snow, spear, tell, tufts } = J;
  /** 一盏小陶灯放在地上；on 亮几成，灭了以后还飘一缕烟 */
  const clay = (x, y, k, now, on = 1) => at(x, y, 0, () => { g.scale(k, k); ell(1, 6, 13, 3); fill('rgba(6,8,18,0.6)'); haze(6, -4, 62, 44, 0.95 * on, '255,196,110'); shape([[-11, -2], [-10, 5, -4, 6], [5, 6], [10, 4, 15, -3], [6, -5, -11, -2]]); g.closePath(); fill(on > 0.4 ? '#9a6a42' : '#5a4650'); ink('236,190,140', 0.55 + 0.45 * on, 1.2); ell(-1, -2.4, 5, 1.5); fill('#241a18'); if (on > 0.02) { const h = (13 + Math.sin(now * 8 + x) * 1.2) * on; shape([[12, -3], [17, -8, 12.5, -3 - h], [8, -8, 12, -3]]); fill(`rgba(255,228,160,${on})`); } else ell(12.5, -3, 1.2, 1.2), fill('rgba(30,24,28,1)'); if (on < 0.6) { const a = 1 - on / 0.6; for (let m = 0; m < 9; m++) { const p = (v) => [12.5 + Math.sin(v * 0.24 - now * 1.4 + x) * (1 + v * 0.13), -5 - v]; seg(...p(m * 4), ...p(m * 4 + 4), '206,214,236', a * 0.75 * (1 - m / 9), 1.4); } } });
  /** 一处一处：list = [[x, y, k, 第几秒灭], …]，画的时候按远近排 */
  const lamps = (list, s, now) => [...list].sort((a, b) => a[1] - b[1]).forEach(([x, y, k, t]) => clay(x, y, k, now, 1 - ramp(s, t, t + 0.7)));
  const cracks = (y0, n = 34, m = 90) => { for (let q = 0; q < n; q++) { const x = L + RND[q + 300] * (R - L), y = y0 + 6 + RND[q + 350] * m, w = 16 + RND[q + 400] * 20; path([[x, y], [x + w * 0.3, y + 5], [x + w * 0.55, y + 1], [x + w, y + 7]]); ink('236,186,136', 0.55, 1.2); path([[x + w * 0.3, y + 5], [x + w * 0.2, y + 12]]); ink('236,186,136', 0.4, 1); } };
  return {
    list({ s, now }) {
      // 夜里一大片起伏的地，远远近近亮着许多小灯；风过来，灯火一起往一边倒
      const w = ramp(s, 2, 7); sky(1); land(142, 0.8); knoll(60, 98, 200, 186, { terr: 5 }); knoll(340, 110, 190, 186, { terr: 4, c: '#273c50' }); J.ground(184, '#22303a'); const Q = [[-10, 150, 0.4], [40, 122, 0.36], [96, 134, 0.38], [130, 168, 0.5], [10, 178, 0.5], [300, 140, 0.4], [352, 128, 0.38], [396, 156, 0.46], [240, 172, 0.5], [330, 176, 0.52], [60, 214, 0.76], [150, 226, 0.84], [226, 206, 0.72], [298, 236, 0.9], [372, 214, 0.8], [30, 262, 1.08], [116, 270, 1.12], [212, 262, 1.1], [340, 272, 1.14], [-60, 220, 0.8], [-110, 170, 0.5], [450, 240, 0.9], [500, 180, 0.6], [560, 260, 1.1], [-140, 262, 1.1], [600, 200, 0.7], [-190, 210, 0.7]]; Q.forEach(([x, y, k], n) => clay(x, y, k, now, cl(1 - 0.5 * w * Math.max(0, Math.sin(now * 2.2 - x * 0.02))) * ramp(s, RND[n] * 1.2, RND[n] * 1.2 + 0.5)));
    },
    gorge({ s, now }) {
      // 从深深的峡谷起，一条光沿着高原往远处走，一直到雪山脚下
      const t = ramp(s, 0.6, 6.8); day(0.42); T.far(120, 0.6); snow(262, 128, 130, 76); { const q = g.createLinearGradient(0, 126, 0, 300); q.addColorStop(0, '#2f4a46'); q.addColorStop(1, '#4c4038'); g.fillStyle = q; g.fillRect(L, 126, R - L, 400); } seg(L, 126, R, 126, PALE, 0.7, 1.1); tufts(134, 60, now, 90);
      // 峡谷：弯弯曲曲、宽窄不一，两壁一层层往下，谷底一线水
      const A = [], B = []; for (let x = L; x <= R + 16; x += 16) { const m = 232 + Math.sin(x * 0.021) * 16, w = 17 + 9 * Math.sin(x * 0.034 + 1); A.push([x, m - w - RND[Math.floor((x - L) / 16)] * 3]); B.push([x + 6, m + w + RND[Math.floor((x - L) / 16) + 90] * 3]); } const back = [...B].reverse(); path([...A, ...back]); g.closePath(); fill('#0b0d18'); g.save(); path([...A, ...back]); g.closePath(); g.clip(); for (let r = 0; r < 3; r++) { path(A.map(([x, y], n) => [x, y + 5 + r * 8 + RND[(n * 3 + r) % 300] * 5])); ink(MUD, 0.5 - r * 0.12, 6 - r); } A.forEach(([x, y], n) => { if (RND[n + 200] > 0.55) seg(x, y, x + (RND[n + 240] - 0.5) * 16, y + 8 + RND[n + 280] * 20, '20,18,30', 0.8, 1.6); }); path(B.map(([x, y]) => [x, y - 7])); ink('70,128,196', 1, 3); g.restore(); path([...B, [R, 460], [L, 460]]); g.closePath(); fill('#43393a'); path(A); ink('255,214,170', 1, 1.7); path(B); ink('255,214,170', 1, 1.7); for (let n = 0; n < 9; n++) boulder(-160 + n * 70, 278 + (n % 2) * 8, 0.24 + RND[n] * 0.16, n);
      const P = curve([160, 200], [90, 180], [330, 168], [262, 132]); prints(P, t, GOLD, 1.1, 0.035); const [x, y] = P(t); haze(x, y, 40, 26, 1.2); ell(x, y, lerp(4.6, 2.4, t), lerp(4.6, 2.4, t)); fill('rgb(255,232,170)');
    },
    sihon({ s, now }) {
      // 高原边上的希实本：城里通红；一点蓝白涌到城下，城灯灭了，大王的光灭成一圈
      const t = ramp(s, 0.2, 3), d = ramp(s, 2.8, 5); day(0.3); T.far(140, 0.6); { const P = [[L, 190], [40, 186], [70, 176], [320, 172], [352, 182], [R, 190]]; path([...P, [R, 500], [L, 500]]); g.closePath(); fill('#3b3a3c'); path(P); ink(MUD, 0.9, 1.3); } J.falls(200, 196, 1.2, now, d, 11); chief(200, 214, 11, now, 1 - d); out(200, 214, 11, FOE, d); T.staff(lerp(-60, 74, t), 240, 1.4); one(lerp(-82, 52, t), 236, GOLD, 9, 1, now); for (let n = 0; n < 44; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (lerp(300, 60, t) + RND[n] * 110), y = 236 + RND[n + 50] * 42; if (Math.abs(x - 62) < 26 && y < 254) continue; if (n % 4 === 0) spear(x + 5, y + 8, 27, 1, 0, PALE); folk(x, y, 4); }
    },
    salt({ s, now }) {
      // 高原一层层往下掉到盐海：岸边一圈白盐，水面不动；光从山坡脚下亮到水边
      const t = ramp(s, 0.2, 7); day(0.4); J.far(120, 0.6); ridge(140, 56, { seed: 1.2 }); g.fillStyle = '#285a7c'; g.fillRect(L, 138, R - L, 400); for (let n = 0; n < 30; n++) { const x = L + RND[n] * (R - L), y = 146 + RND[n + 40] * 90; seg(x, y, x + 24 + RND[n + 80] * 30, y, '196,232,244', 0.3 + 0.25 * Math.sin(now * 0.6 + n), 0.9); } const S = [[132, 330], [120, 290], [150, 262], [142, 238], [186, 220], [196, 198], [250, 184], [268, 164], [330, 152], [430, 142], [R, 138]]; path([...S, [R, 420]]); g.closePath(); fill('#4a3d3c'); path(S); ink('250,250,255', 1, 7); path(S); ink('206,220,236', 0.9, 1.6); for (let n = 0; n < 26; n++) { const q = RND[n + 120] * (S.length - 2), i = Math.floor(q), x = lerp(S[i][0], S[i + 1][0], q - i) + 5 + RND[n + 200] * 15, y = lerp(S[i][1], S[i + 1][1], q - i) + 3 + RND[n + 280] * 8, r = 1.6 + RND[n + 360] * 3; path([[x - r, y], [x, y - r * 1.4], [x + r, y - r * 0.2], [x + r * 0.3, y + r * 0.7]]); g.closePath(); fill('#eef3fb'); ink('150,170,200', 0.6, 0.7); }
      for (const [d, c, a] of [[0, '#54433e', 1], [46, '#604a40', 1], [96, '#6c5244', 1]]) { const P = [[190 + d, 330], [206 + d, 270], [240 + d, 236], [270 + d, 206], [330 + d, 176 - d * 0.18], [420 + d, 158 - d * 0.3], [R, 144 - d * 0.4]]; path([...P, [R, 420]]); g.closePath(); fill(c); path(P); ink('255,214,170', 0.9 * a, 1.4); for (let n = 0; n < 6; n++) { const [x, y] = P[n]; seg(x + 6, y + 4, x + 18, y + 22, MUD, 0.4, 1); } }
      const P = curve([392, 156], [330, 190], [270, 230], [196, 252]); prints(P, t, GOLD, 1.3, 0.045); const [x, y] = P(t); haze(x, y, 56, 36, 1.3); ell(x, y, 5, 5); fill('rgb(255,232,170)');
    },
    og({ s, now }) {
      // 一族高大的人只剩一个：几个很大的空圈，中间一点很大的红光，最后它也灭了
      const d = ramp(s, 3.6, 5.8); day(0.2); land(144, 0.7); J.ground(176, '#28373a'); tell(200, 184, 0.9, now, { lit: 1 - d, open: d, ...RED }); for (const [x, y, k] of [[36, 214, 0.86], [372, 218, 0.92], [-70, 220, 1], [470, 216, 0.9]]) oak(x, y, k, now); [[84, 236, 13], [128, 252, 14], [276, 250, 14], [318, 234, 13], [350, 262, 13]].forEach(([x, y, r], n) => { const v = ramp(s, 0.2 + n * 0.4, 1.2 + n * 0.4); one(x, y, FOE, r, (1 - v) * 0.8, now); out(x, y, r, FOE, v); }); chief(200, 240, 17, now, 1 - d); out(200, 240, 17, FOE, d); for (let n = 0; n < 11; n++) folk(110 + n * 18, 278 + (n % 2) * 5, 3.6, ramp(s, 2.6, 3.8));
    },
    bashan({ s, now }) {
      // 雪山底下一望无边的草地，橡树和吃草的牛羊；一条边界的光往南走
      const t = ramp(s, 0.4, 7); day(0.5); T.far(134, 0.5); snow(150, 144, 190, 110); g.fillStyle = '#2b4a3e'; g.fillRect(L, 142, R - L, 500); seg(L, 142, R, 142, PALE, 0.7, 1.1); tufts(148, 130, now, 70, '160,216,160'); for (const [x, y, k] of [[-60, 190, 0.56], [330, 178, 0.5], [390, 204, 0.7], [40, 178, 0.46]]) oak(x, y, k, now); J.ox(116, 224, 0.62, 0); J.ox(196, 204, 0.5, 0); at(300, 246, 0, () => { g.scale(-1, 1); J.ox(0, 0, 0.78, 0); }); for (const [x, y, k] of [[60, 256, 0.8], [240, 270, 0.86], [164, 252, 0.72]]) sheep(x, y, k, x, 0.6 + 0.4 * Math.sin(now * 0.5 + x)); const P = curve([240, 146], [280, 180], [330, 230], [372, 282]); prints(P, t, GOLD, 1.3, 0.04); const [x, y] = P(t); haze(x, y, 50, 30, 1.2); ell(x, y, 4.6, 4.6); fill('rgb(255,232,170)'); [[80, 156, 0.26], [214, 162, 0.28], [350, 154, 0.24]].forEach(([a, b, k], n) => tell(a, b, k, now, { lit: 1 - ramp(s, 1 + n, 2 + n), ...RED }));
    },
    give({ s, now }) {
      // 摩西站在河东的高地上，三个支派三种颜色，各自走进自己的那一片
      const t = ramp(s, 0.8, 5.6), Cc = [TRIBE.manasseh, TRIBE.gad, TRIBE.reuben]; day(0.46); T.far(130, 0.6); snow(60, 138, 90, 48); [[-20, 176, 130], [160, 178, 140], [350, 178, 130]].forEach(([x, y, w], n) => { knoll(x, [112, 120, 126][n], w, y + 6, { terr: 0, c: ['#3d3450', '#33482f', '#4c3d36'][n] }); }); J.ground(182, '#2c3b36'); [[62, 0], [200, 1], [338, 2]].forEach(([x, n]) => { haze(x, 206, 90, 44, 1.1 * t, Cc[n]); T.longTent(x - 26, 200, 0.56, t); T.longTent(x + 30, 206, 0.6, t); for (let m = 0; m < 14; m++) { const q = cl(t * 1.3 - RND[m + n * 14] * 0.3), X = lerp(200 + (RND[m + n * 14 + 60] - 0.5) * 60, x + (RND[m + n * 14 + 120] - 0.5) * 100, q), YY = lerp(262 + (RND[m + n * 14 + 180] - 0.5) * 18, 222 + (RND[m + n * 14 + 240] - 0.5) * 26, q); K.light(X, YY, 4.4, Cc[n], 1); } }); T.staff(222, 262, 1.6); one(198, 262, GOLD, 10, 1, now); sheep(126, 260, 0.8, 1, 0.6); sheep(290, 258, 0.8, 2, 0.6);
    },
    west({ s, now }) {
      // 过了河：近处是约旦河，对岸一道道山，从右（北）到左（南）一座座城的灯依次暗下去
      day(0.32); T.far(120, 0.6); snow(430, 130, 120, 80); for (const [x, top, w] of [[330, 86, 120], [220, 92, 110], [110, 100, 110]]) knoll(x, top, w, 190, { terr: 5 }); knoll(-10, 116, 120, 190, { terr: 0, c: '#5a4438', line: MUD }); knoll(-130, 124, 130, 190, { terr: 0, c: '#64493a', line: MUD }); J.ground(188, '#2c363c', 0.6); [[330, 102, 0.36], [272, 172, 0.42], [214, 108, 0.36], [150, 176, 0.44], [104, 116, 0.34], [30, 180, 0.42], [-8, 132, 0.3]].forEach(([x, y, k], n) => { const d = ramp(s, 1 + n * 0.8, 1.9 + n * 0.8); tell(x, y, k, now, { lit: 1 - d, ...RED }); haze(x, y - 34 * k, 90 * k, 50 * k, 0.9 * (1 - d), FOE); chief(x, y + 9, 4.6, now, 1 - d); out(x, y + 9, 4.6, FOE, d); }); river(now, 214, 248, { reeds: 1 }); T.earth(248, '#2a2c3a', PALE, 0.4); joshua(lerp(330, 90, ramp(s, 0.4, 7)), 268, 9, now); for (let n = 0; n < 22; n++) folk(lerp(330, 90, ramp(s, 0.4, 7)) + 24 + (n % 11) * 11, 264 + Math.floor(n / 11) * 12 + RND[n] * 5, 3.8);
    },
    six({ s, now }) {
      // 一路横着走过六种地：海边丘陵的低地、石头梯田的山地、陡坡、荒凉的旷野、河谷的棕树、裂开的旱地
      const X = lerp(120, -1080, ramp(s, 0.2, 8.6)), W = 230; sky(0.6); K.dawn(0.4); T.far(140, 0.6); g.save(); g.translate(X, 0); const G = ['#33503c', '#26404a', '#3a3f48', '#5c4840', '#2f4a3a', '#7a5638']; { const q = g.createLinearGradient(-80, 0, W * 6 - 80, 0); G.forEach((c, n) => q.addColorStop((n + 0.5) / 6, c)); g.fillStyle = q; g.fillRect(-600, 176, W * 6 + 1300, 400); } seg(-600, 176, W * 6 + 800, 176, PALE, 0.6, 1.1);
      g.fillStyle = '#1f4678'; g.fillRect(-700, 150, 560, 400); { const P = []; for (let y = 150; y <= 330; y += 8) P.push([-140 + Math.sin(y * 0.06) * 9, y]); path(P); ink('255,236,200', 1, 2); } for (const [x, w] of [[-60, 90], [60, 100]]) knoll(x, 150, w, 184, { terr: 0, c: '#38583f' }); for (let n = 0; n < 5; n++) olive(-80 + n * 46, 206 + (n % 2) * 26, 0.7, now);
      for (const [x, top, w] of [[190, 96, 110], [310, 74, 120]]) knoll(x, top, w, 196, { terr: 7 }); { const C = [[420, 200], [430, 104], [450, 92], [520, 100], [540, 122], [556, 200]]; path(C); g.closePath(); fill('#444652'); path(C); ink(STONE, 1, 1.4); for (let n = 0; n < 9; n++) seg(438 + n * 12, 110 + (n % 3) * 8, 432 + n * 14, 194, STONE, 0.35, 1.1); } for (const [x, top, w] of [[640, 132, 80], [740, 116, 90]]) knoll(x, top, w, 196, { terr: 0, c: '#6a5044', line: MUD }); for (let n = 0; n < 9; n++) boulder(600 + n * 24, 216 + (n % 3) * 22, 0.34 + RND[n] * 0.2, n); { const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push([860 + Math.sin(q * 9) * 12 + q * 10, 178 + q * 130]); path(A); ink('46,98,168', 1, 16); path(A); ink(LAMP, 0.7, 1.2); } for (const [x, y, k] of [[810, 210, 0.7], [900, 204, 0.66], [830, 250, 0.9], [920, 246, 0.86]]) datePalm(x, y, k, now); for (let n = 0; n < 22; n++) { const x = 1010 + RND[n + 500] * 420, y = 192 + RND[n + 540] * 86; path([[x, y], [x + 10, y + 6], [x + 19, y + 1], [x + 32, y + 8]]); ink('255,206,150', 0.9, 1.4); } knoll(1180, 138, 120, 188, { terr: 0, c: '#8a6244', line: MUD });
      g.restore(); for (let n = 0; n < 6; n++) { const x = X - 20 + n * W, v = cl(1.4 - Math.abs(x - 200) / 160); haze(200, 254, 80, 30, 0.7 * v, '255,206,120'); } clay(200, 258, 1.3, now, 1 - ramp(s, 7.8, 8.6));
    },
    palms({ s, now }) {
      // 倒了的耶利哥，棕树还在；坡上是艾城的土堆。两盏灯，一盏，又一盏，灭了
      sky(0.9); ridge(146, 66, { seed: 1.2 }); J.ground(148, '#2b3036', 0.5); knoll(60, 124, 160, 186, { terr: 0, c: '#3a3344', line: MUD }); tell(56, 146, 0.42, now, { lit: 0, ruin: 1 }); tell(288, 204, 0.9, now, { lit: 0, ruin: 1 }); for (const [x, y, k] of [[196, 214, 0.9], [366, 216, 1], [404, 204, 0.8], [236, 200, 0.6]]) datePalm(x, y, k, now); J.ground(218, '#262a32', 0.4); lamps([[278, 256, 2.1, 1.2], [112, 250, 1.8, 3.8]], s, now);
    },
    five({ s, now }) {
      // 山洞前五盏灯，一盏接一盏灭；隔了一段路还有一盏，是后来赶上来的
      sky(0.7); cave(now, { shut: 1, grass: 0.6 }); g.fillStyle = 'rgba(10,14,30,0.3)'; g.fillRect(L, -400, R - L, 1100); lamps([[88, 258, 1.2, 0.8], [142, 272, 1.3, 1.9], [206, 264, 1.25, 3], [256, 278, 1.35, 4], [312, 262, 1.2, 5], [382, 268, 1.2, 6.4]], s, now);
    },
    dry({ s, now }) {
      // 南方的旱地：一条干河沟弯过去，八盏灯散在两边，一阵沙尘从右吹到左，吹到哪里哪里灭
      sky(0.8); K.dawn(0.12); T.far(140, 0.5); g.fillStyle = '#4c3a36'; g.fillRect(L, 142, R - L, 500); knoll(30, 108, 150, 180, { terr: 0, c: '#5a4238', line: MUD }); knoll(350, 96, 160, 176, { terr: 0, c: '#624838', line: MUD }); g.fillStyle = '#4c3a36'; g.fillRect(L, 176, R - L, 400); seg(L, 176, R, 176, MUD, 0.7, 1.1); { const A = [], B = [], P = curve([300, 178], [180, 200], [330, 232], [190, 330]); for (let q = 0; q <= 1.001; q += 0.05) { const [x, y] = P(q), w = lerp(5, 40, q); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#75594a'); path(A); ink('255,214,170', 0.8, 1.4); path(B); ink('255,214,170', 0.8, 1.4); for (let n = 0; n < 26; n++) { const q = RND[n], [x, y] = P(q); ell(x + (RND[n + 40] - 0.5) * 60 * q, y, 2 + q * 3, 1.2 + q * 1.6); fill('#9a8478'); } } cracks(182); const w = (now * 90) % 900 - 300; for (let n = 0; n < 7; n++) { const y = 176 + n * 15, x = w - n * 34; shape([[x, y], [x + 40, y - 5, x + 84, y]]); ink('236,206,176', 0.35, 1.2); } { const x = lerp(470, -90, ramp(s, 0.6, 7.6)); for (let n = 0; n < 16; n++) haze(x + (RND[n + 700] - 0.5) * 150, 196 + (n % 6) * 17 + Math.sin(now + n) * 4, 70, 26, 0.75, '196,150,112'); for (let n = 0; n < 40; n++) { ell(x + (RND[n + 740] - 0.5) * 240, 170 + RND[n + 780] * 120 + Math.sin(now * 3 + n) * 4, 1.5, 1.1); fill('rgba(246,212,170,0.85)'); } } lamps([[336, 190, 0.6, 2.2], [212, 196, 0.62, 3.7], [92, 194, 0.64, 5.2], [364, 224, 0.92, 1.8], [140, 226, 0.94, 4.6], [36, 240, 1.05, 5.9], [322, 268, 1.3, 2.5], [96, 276, 1.35, 5.4]], s, now);
    },
    lake({ s, now }) {
      // 北方的湖边和雪山：八盏灯，当中一盏特别大（夏琐），灭的时候火光跳得最高
      sky(1); T.far(140, 0.6); snow(230, 146, 160, 100); knoll(-20, 116, 150, 186, { terr: 4 }); J.ground(178, '#22343a'); lake(300, 200, 120, 15, now); tell(92, 186, 0.6, now, { lit: 0, ruin: 1 }); const f = 1 + 0.5 * ramp(s, 4, 5) * (1 - ramp(s, 5, 5.4)); lamps([[24, 200, 0.7, 0.8], [184, 224, 0.9, 1.6], [360, 228, 0.95, 2.4], [44, 238, 1.05, 3.2], [280, 238, 1, 6.2], [354, 274, 1.3, 6.9], [230, 278, 1.3, 7.5]], s, now); clay(126, 262, 2.5 * f ** 0.4, now, 1 - ramp(s, 5, 5.8)); const o = 1 - ramp(s, 5, 5.8); for (let m = 0; m < 4; m++) { ell(290 + Math.sin(now * 1.4 + m) * 3, 196 + m * 4, 8 - m, 1); fill(`rgba(255,206,130,${0.6 * o})`); }
    },
    pass({ s, now }) {
      // 左边是海，一道长山伸到海里；山间一个口子，大路穿过去到平原上。山顶、城上、海边、平原各有一堆守望的火，挨个灭成烟
      sky(0.9); T.far(138, 0.5); g.fillStyle = '#27383a'; g.fillRect(L, 140, R - L, 500); coast(now, (y) => 64 + Math.sin(y * 0.05) * 10 - (y - 150) * 0.32, 144); const ridgeOf = (pts, c) => { path(pts); g.closePath(); fill(c); path(pts); ink(PALE, 0.95, 1.4); }; ridgeOf([[34, 196], [60, 150], [84, 124], [120, 112], [160, 116], [190, 130], [206, 164], [212, 200]], '#2b4448'); ridgeOf([[240, 202], [252, 168], [276, 138], [320, 122], [380, 116], [460, 122], [R, 140], [R, 202]], '#2b4448'); for (let n = 0; n < 24; n++) { const x = n < 11 ? 66 + n * 12 : 262 + (n - 11) * 15, y = 146 + (n % 3) * 15; olive(x, y + 14, 0.26, now); } { const P = curve([226, 176], [222, 206], [150, 230], [236, 330]), A = [], B = []; for (let q = 0; q <= 1.001; q += 0.05) { const [x, y] = P(q), w = lerp(4, 26, q); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#5a5058'); path(A); ink(MUD, 0.8, 1.2); path(B); ink(MUD, 0.8, 1.2); } tell(186, 214, 0.4, now, { lit: 0 }); tell(286, 216, 0.44, now, { lit: 0 });
      [[122, 112, 0.6, 0.8], [330, 120, 0.6, 1.7], [186, 196, 0.62, 2.6], [286, 198, 0.62, 3.4], [92, 228, 0.9, 4.3], [366, 236, 0.9, 5.2], [112, 274, 1.1, 6.2], [318, 276, 1.1, 7.2]].forEach(([x, y, k, a], n) => { const on = 1 - ramp(s, a, a + 0.8); haze(x, y - 8, 70 * k, 50 * k, on, '255,150,80'); for (let m = 0; m < 5; m++) seg(x - 10 * k + m * 4 * k, y + 3, x + 8 * k - m * 4 * k, y - 4 * k, '130,92,70', 1, 2.4 * k); if (on > 0.02) fire(x, y, k * (0.4 + 0.6 * on), now + n, on); if (on < 0.7) smoke(x, y - 4, 80, now + n, 0.9 * (1 - on)); });
    },
    all({ s, now }) {
      // 退到高处看整片地：河、湖、海、山，三十一盏灯，数到最后一盏也灭了，只剩一缕缕烟；天边透一点亮
      sky(1); K.dawn(0.32 * ramp(s, 6, 9)); T.far(116, 0.6); snow(214, 122, 100, 60); g.fillStyle = '#25363a'; g.fillRect(L, 120, R - L, 500); seg(L, 120, R, 120, PALE, 0.7, 1); coast(now, (y) => 78 + Math.sin(y * 0.05) * 9 - (y - 120) * 0.5, 122); for (let m = 0; m < 15; m++) { const y = 140 + m * 10, x = 172 + (RND[m + 660] - 0.5) * 130, w = 34 + RND[m + 680] * 22; shape([[x - w, y + 8], [x - w * 0.3, y - 9, x, y - 6], [x + w * 0.4, y - 3, x + w, y + 8]]); g.closePath(); fill('rgba(64,96,98,0.45)'); shape([[x - w, y + 8], [x - w * 0.3, y - 9, x, y - 6], [x + w * 0.4, y - 3, x + w, y + 8]]); ink(PALE, 0.35, 1); } { const P = curve([276, 130], [300, 170], [270, 210], [320, 256]), A = []; for (let q = 0; q <= 1.001; q += 0.04) { const [x, y] = P(q); A.push([x + Math.sin(q * 26) * 4, y]); } path(A); ink('60,116,186', 1, 5); path(A); ink(LAMP, 0.7, 1); } lake(272, 134, 15, 5, now); { const Z = curve([326, 252], [372, 262], [340, 300], [362, 330]), Y = curve([326, 330], [306, 296], [326, 280], [326, 252]), O = []; for (let q = 0; q <= 1.001; q += 0.1) O.push(Z(q)); for (let q = 0; q <= 1.001; q += 0.1) O.push(Y(q)); path(O); } g.closePath(); fill('#2c6684'); ink('240,246,255', 0.95, 2.2);
      const Q = []; for (let n = 0; n < 31; n++) { const r = n < 30 ? Math.floor(n / 5) : 6, c = n % 5, y = 136 + r * 23 + (RND[n + 600] - 0.5) * 12, x0 = 96 - (y - 120) * 0.42, x1 = 262 + r * 5; Q.push([lerp(x0 + 10, x1 - 8, (c + 0.5 + (RND[n + 640] - 0.5) * 0.8) / 5) + (r % 2) * 9, n === 30 ? 270 : y, 0.4 + r * 0.055, 0.4 + ((n * 11) % 31) * 0.2]); } Q[30][3] = 7.4; Q[30][0] = 214; Q[30][2] = 1; lamps(Q, s, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
