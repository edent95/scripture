// 《约书亚记》第 13 章故事版的画面：约书亚老了；还没占的海边与黎巴嫩；河东流便、迦得、玛拿西半支派的地；利未人没有地。
// 光照 joshua-1.js。每个支派一种颜色（TRIBE）；利未人 = PRIEST；基述、玛迦人 = NEAR 淡紫灰；巴兰 = 暗橙，死时灭成空圈。
// 每刻换角度：老人看夜里的地、沿海岸一字排开、海边的高山、河两岸、祭坛前、高原、谷里、顺着河往北看、巴珊满山、隔河望西岸、从高处看营。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, MUD, PRIEST, STONE, TRIBE, WOOD } from './legacy/joshua-1.js';
import { northProps } from './legacy/joshua-11.js';

const RND = (() => { const r = seeded(1313); return Array.from({ length: 900 }, () => r()); })();
const NEAR = '206,176,214';

export const BEATS = [
  { at: '约书亚老了，仗也打了', set: 'old', dur: 8, p: {} },
  { at: '西南的海边是非利士人', set: 'five', dur: 7.5, p: {} },
  { at: '北边还有靠海的西顿人', set: 'cedars', dur: 7.5, p: {} },
  { at: '可是上帝不让他等到', set: 'divide', dur: 8, p: {} },
  { at: '另外两个半支派', set: 'east', dur: 7.5, p: {} },
  { at: '基述人和玛迦人', set: 'among', dur: 7.5, p: {} },
  { at: '有一个支派，摩西没有分地', set: 'levi', dur: 7.5, p: {} },
  { at: '流便人得了南边', set: 'reuben', dur: 7.5, p: {} },
  { at: '那个行占卜的巴兰', set: 'balaam', dur: 8, p: {} },
  { at: '迦得人的地在中间', set: 'gad', dur: 8, p: {} },
  { at: '玛拿西半个支派在最北边', set: 'sixty', dur: 8, p: {} },
  { at: '摩西当年在摩押平原上', set: 'moab', dur: 7.5, p: {} },
  { at: '又提了一次利未人', set: 'portion', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 分地各章共用：香柏树、远看的小村、一点支派的光。第 14–16 章也用 */
export function landProps(K) {
  const { g, at, ell, fill, ink, path } = K;
  const J = northProps(K), { haze, shape } = J;
  const lt = (x, y, r, c, a = 1) => K.light(x, y, r, c, a);
  /** 香柏树：粗干，一层层平着伸开、长短不齐，顶是平的 */
  const cedar = (x, y, k, now) => at(x, y, Math.sin(now * 0.5 + x) * 0.008, () => { g.scale(k, k); path([[-6, 0], [-3, -30], [-4, -66], [4, -66], [4, -28], [7, 0]]); g.closePath(); fill('#5a4238'); ink(WOOD, 0.9, 1); [[-13, -24, 17], [12, -32, 21], [-11, -43, 23], [10, -53, 22], [-2, -66, 29]].forEach(([dx, dy, w], n) => { shape([[dx - w, dy + 1], [dx - w * 0.8, dy - 6, dx - w * 0.3, dy - 6], [dx, dy - 10, dx + w * 0.4, dy - 6], [dx + w * 0.85, dy - 5, dx + w, dy + 1], [dx, dy + 5, dx - w, dy + 1]]); g.closePath(); fill(n % 2 ? '#2f5a4c' : '#284f46'); ink('150,206,176', 0.75, 1); }); });
  /** 远看的一个小村：高高低低几间平顶石屋挤在一起，只有一扇门和一个小窗透光；v 亮几成，c 住的是哪家的颜色 */
  const hamlet = (x, y, k, now, v, c) => { haze(x, y - 6 * k, 60 * k, 34 * k, 0.9 * v, c); const f = (X, Y, w, h) => { J.quad([[x + X * k, y + Y * k], [x + X * k, y + (Y - h) * k], [x + (X + w) * k, y + (Y - h) * k], [x + (X + w) * k, y + Y * k]], v > 0.4 ? '#4a4656' : '#2b3040', c, 0.35 + 0.65 * v, 1); }, li = (X, Y, w, h) => { g.fillStyle = `rgba(255,220,150,${v})`; g.fillRect(x + X * k, y + (Y - h) * k, w * k, h * k); }; f(-6, -6, 13, 13); f(-20, -2, 15, 10); f(4, -1, 18, 9); f(-9, 2, 15, 12); li(-4, 2, 4.6, 7.4); li(14, -4.4, 2.4, 2.4); };
  return { ...J, cedar, hamlet, lt };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky, jar, moon } = K;
  const J = landProps(K), { T, RED, cedar, hamlet, lt, above, boulder, camp, chief, coast, curve, datePalm, day, fade, fire, folk, foe, goatTent, haze, house, joshua, knoll, lake, land, oak, olive, one, out, prints, river, shape, sheep, shrine, smoke, snow, spear, tell, tufts } = J;
  return {
    old({ s, now }) {
      // 傍晚：老了的约书亚坐在帐棚前，光比从前小；身后近处的房子亮着，前面一大片地还是黑的，光照不到头
      const t = ramp(s, 1, 6.6); day(0.32 * (1 - t * 0.5)); above(104, ramp(s, 0.4, 2), now); land(138, 0.8); knoll(310, 92, 190, 190, { terr: 0, c: '#161d30' }); knoll(440, 112, 160, 190, { terr: 0, c: '#131a2c' }); J.ground(180, '#1c2836'); { const q = g.createLinearGradient(170, 0, 330, 0); q.addColorStop(0, 'rgba(8,10,24,0)'); q.addColorStop(1, 'rgba(8,10,24,0.72)'); g.fillStyle = q; g.fillRect(170, 180, R - 170, 400); } goatTent(60, 226, 0.94, now, { lit: 1 }); for (const [x, y, k] of [[-50, 200, 0.5], [6, 186, 0.36], [-110, 230, 0.7]]) house(x, y, k, now, { lit: 1, stair: 1 }); for (let n = 0; n < 7; n++) haze(118 + n * 16, 256 - n * 2, 60 - n * 5, 15 - n, 0.5 * ramp(t, n * 0.08, 0.3 + n * 0.08) * (1 - n / 7)); for (let n = 0; n < 9; n++) folk(26 + (n % 5) * 13, 250 + Math.floor(n / 5) * 14, 4); T.staff(126, 254, 1.3); joshua(106, 250, 7.4, now, 0.86); for (const [x, y, k] of [[262, 186, 0.36], [330, 200, 0.42], [402, 222, 0.5], [500, 210, 0.5]]) { const v = 0.35 + 0.65 * t; fade(v, () => tell(x, y, k, now, { lit: 1, ...RED })); chief(x, y + 8, 3.6, now, v); }
    },
    five({ s, now }) {
      // 站在海上往岸看：长长的海岸，沙丘后面一字排开五座大城，一座接一座亮起红光，各有一位首领
      sky(0.8); T.far(130, 0.6); g.fillStyle = '#3a3a44'; g.fillRect(L, 132, R - L, 300); knoll(-120, 100, 160, 160, { terr: 0, c: '#33384a' }); knoll(520, 100, 160, 160, { terr: 0, c: '#33384a' }); [[24, 186, 0.58], [112, 176, 0.56], [204, 188, 0.62], [298, 176, 0.56], [384, 188, 0.6]].forEach(([x, y, k], n) => { const v = ramp(s, 0.4 + n * 1.05, 1.4 + n * 1.05); tell(x, y, k, now, { lit: v > 0.1 ? 1 : 0, ...RED }); haze(x, y - 30 * k, 110 * k, 60 * k, v, FOE); }); const E = (x) => 216 + Math.sin(x * 0.021) * 8, P = [], Q = []; for (let x = L; x <= R + 10; x += 10) { P.push([x, E(x) - 20 + Math.sin(x * 0.06) * 5]); Q.push([x, E(x) + 14]); } path([...P, [R, 420], [L, 420]]); g.closePath(); fill('#8a7058'); path(P); ink('255,226,176', 0.9, 1.4); for (let n = 0; n < 46; n++) { const x = L + n * 28; shape([[x, E(x) + 2], [x + 8, E(x) - 5, x + 19, E(x) + 1]]); ink('255,226,176', 0.4, 0.9); } path([...Q, [R, 420], [L, 420]]); g.closePath(); fill('#1f4a80'); path(Q); ink('240,248,255', 1, 2); for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) { const x = L + n * 52 + (r % 2) * 26 + Math.sin(now * 0.6 + r) * 5, y = E(x) + 26 + r * 14; shape([[x, y], [x + 11, y - 4 - Math.sin(now + n + r), x + 24, y]]); ink('196,222,255', 0.6, 1); } [[24, 0], [112, 1], [204, 2], [298, 3], [384, 4]].forEach(([x, n]) => chief(x, E(x) - 3, 8, now, ramp(s, 0.8 + n * 1.05, 1.6 + n * 1.05)));
    },
    cedars({ s, now }) {
      // 镜头往北走：海边的山一座比一座高，坡上全是香柏树，山顶有雪
      const X = lerp(150, -190, ramp(s, 0, 7)); sky(0.8); K.dawn(0.3); T.far(140, 0.6); g.save(); g.translate(X, 0); knoll(-60, 130, 200, 206, { terr: 0, c: '#2b4650' }); snow(300, 190, 170, 118); snow(560, 196, 210, 146); snow(860, 200, 220, 150); g.fillStyle = '#203c3c'; g.fillRect(L - 200, 188, 2000, 400); for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) { const x = -260 + n * 54 + (r % 2) * 27 + RND[n + r * 24] * 16; cedar(x, 192 + r * 24 + RND[n + r * 24 + 100] * 8, 0.42 + r * 0.17, now); } g.restore(); { const Y = (x) => 262 + Math.sin(x * 0.03) * 5, P = []; for (let x = L; x <= R + 10; x += 10) P.push([x, Y(x)]); path([...P, [R, 420], [L, 420]]); g.closePath(); fill('#1f4a80'); path(P); ink('240,248,255', 1, 1.8); for (let n = 0; n < 40; n++) { const x = L + RND[n + 300] * (R - L), y = 270 + RND[n + 340] * 24; shape([[x, y], [x + 9, y - 4, x + 20, y]]); ink('196,222,255', 0.55, 1); } } tell(X + 80, 250, 0.52, now, { lit: 1, ...RED }); tell(X + 420, 252, 0.56, now, { lit: 1, ...RED });
    },
    divide({ s, now }) {
      // 金光落下来；地上一块空地被光分成一格一格，各支派的光走到自己的那一格里
      const t = ramp(s, 0.2, 1.8); day(0.34); above(200, t, now); land(126, 0.7); g.fillStyle = '#27383a'; g.fillRect(L, 142, R - L, 400); seg(L, 142, R, 142, PALE, 0.6, 1); const C = ['judah', 'simeon', 'benjamin', 'dan', 'ephraim', 'manasseh', 'issachar', 'zebulun', 'asher', 'naphtali'], V = (u, v) => [200 + (u - 0.5) * lerp(230, 470, v) + Math.sin(v * 7 + u * 5) * 5, lerp(156, 274, v) + Math.sin(u * 8 + v * 4) * 4]; const cells = [[0, 0.36, 0, 0.3], [0.36, 0.68, 0, 0.34], [0.68, 1, 0, 0.28], [0, 0.28, 0.3, 0.64], [0.28, 0.6, 0.34, 0.6], [0.6, 1, 0.3, 0.6], [0, 0.32, 0.64, 1], [0.32, 0.56, 0.6, 1], [0.56, 0.78, 0.6, 1], [0.78, 1, 0.6, 1]]; cells.forEach(([a, b, c, d], n) => { const v = ramp(s, 1.6 + n * 0.32, 2.6 + n * 0.32), P = []; const E = (x0, y0, x1, y1) => { for (let m = 0; m < 6; m++) P.push(V(lerp(x0, x1, m / 6), lerp(y0, y1, m / 6))); }; E(a, c, b, c); E(b, c, b, d); E(b, d, a, d); E(a, d, a, c); path(P); g.closePath(); fill(`rgba(${TRIBE[C[n]]},${0.3 * v})`); path([...P, P[0]]); ink(TRIBE[C[n]], v, 1.5); const [x, y] = V((a + b) / 2, (c + d) / 2), q = ramp(s, 2.6 + n * 0.32, 4.4 + n * 0.32), x0 = 60 + n * 31; for (let m = 0; m < 5; m++) lt(lerp(x0 + (m % 3) * 7, x + (m - 2) * 9, q), lerp(280 + (m % 2) * 8, y + (m % 2) * 7 - 2, q), 3.6, TRIBE[C[n]], 1); }); joshua(200, 146, 8, now);
    },
    east({ s, now }) {
      // 朝东看：近处河西的帐棚还等着，河那边的高地上三种颜色的家早亮了
      const t = ramp(s, 0.2, 3); day(0.42); T.far(110, 0.5); [[-20, 104, 200, 'manasseh', '#40364e'], [190, 96, 190, 'gad', '#34482f'], [390, 106, 190, 'reuben', '#4c3f38']].forEach(([x, top, w, c, b]) => { knoll(x, top, w, 206, { terr: 3, c: b }); haze(x, 170, 150, 60, 0.8, TRIBE[c]); }); J.ground(204, '#2a3a38'); [[-70, 164, 0], [10, 142, 0], [46, 186, 0], [140, 150, 1], [204, 176, 1], [236, 136, 1], [330, 166, 2], [392, 142, 2], [446, 178, 2], [-20, 192, 0], [282, 194, 1], [386, 194, 2]].forEach(([x, y, c], n) => hamlet(x, y, 1 + (y - 130) / 160, now, ramp(s, n * 0.1, 0.6 + n * 0.1), [TRIBE.manasseh, TRIBE.gad, TRIBE.reuben][c])); river(now, 214, 240, { reeds: 1 }); T.earth(240, '#232838', PALE, 0.4); for (let n = 0; n < 5; n++) { goatTent(-10 + n * 104, 270 + (n % 2) * 6, 0.6, now, { lit: 0.2 + 0.5 * t }); } for (let n = 0; n < 24; n++) folk(34 + (n % 8) * 7 + Math.floor(n / 8) * 104 - 4, 266 + (n % 3) * 7, 3.4);
    },
    among({ s, now }) {
      // 蓝白灯火的村子铺满山谷，当中有两个小村的光是淡紫的，也照样点着灯；夜过去，天亮了，它们还在
      const q = ramp(s, 1.6, 7); sky(1 - q * 0.7); K.dawn(0.7 * q); land(136, 0.7); knoll(60, 98, 190, 190, { terr: 4 }); knoll(340, 106, 190, 190, { terr: 4, c: '#273c50' }); J.ground(186, '#28383a'); [[20, 146, 0.8], [88, 140, 0.8], [150, 176, 1], [40, 188, 1.1], [306, 146, 0.8], [372, 150, 0.8], [330, 190, 1.1], [214, 208, 1.25], [30, 240, 1.5], [350, 250, 1.5], [198, 268, 1.7], [-60, 210, 1.3], [470, 214, 1.3]].forEach(([x, y, k]) => { hamlet(x, y, k, now, 1, LAMP); folk(x + 22 * k, y + 5 * k, 2.8 * k ** 0.5); folk(x - 20 * k, y + 6 * k, 2.8 * k ** 0.5); }); [[118, 226, 1.4], [278, 222, 1.35]].forEach(([x, y, k]) => { haze(x, y - 6, 80, 44, 0.8 + 0.3 * Math.sin(now * 1.2), NEAR); hamlet(x, y, k, now, 1, NEAR); for (let m = 0; m < 5; m++) lt(x - 24 + m * 12, y + 12 + (m % 2) * 5, 4, NEAR, 1); });
    },
    levi({ s, now }) {
      // 坛上的火升起来，坛边留出一份饼和肉、一罐油；祭司颜色的光围过来，那一份归他们
      const t = ramp(s, 1.2, 5.6); sky(0.8); T.far(140, 0.6); J.ground(162, '#2a3038'); fade(0.9, () => shrine(292, 192, 2.3, now)); g.fillStyle = 'rgba(8,10,24,0.28)'; g.fillRect(L, -400, R - L, 1100); J.stoneAltar(150, 256, 1.3, now, { fire: 1, smoke: 1 }); haze(150, 214, 130, 80, 0.7, '255,170,90'); path([[226, 266], [234, 259], [300, 257], [334, 261], [338, 270], [322, 280], [240, 281], [228, 275]]); g.closePath(); fill('#5b5f78'); ink(STONE, 1, 1.3); seg(228, 268, 336, 268, STONE, 0.5, 1); [[252, 0], [276, 1], [304, 2]].forEach(([x, c], n) => { const v = ramp(s, 1 + n * 0.9, 1.9 + n * 0.9); fade(v, () => { if (c === 2) jar(x, 262, 32); else for (let m = 0; m < 3; m++) { ell(x, 258 - m * 5, 12 - m, 3.2); fill('#a87a4e'); ink('255,226,176', 0.95, 1); } }); }); haze(280, 256, 80, 34, t); for (let n = 0; n < 15; n++) { const q = cl(t * 1.4 - RND[n] * 0.4), a = -0.2 + (n / 14) * 3.5; lt(lerp(430 + RND[n + 20] * 60, 284 + Math.cos(a) * 74, q), lerp(250 + RND[n + 40] * 30, 264 + Math.sin(a) * 16 + 3, q), 5, PRIEST, 1); }
    },
    reuben({ s, now }) {
      // 高高的平原：平得像桌面，边上一刀切下去的崖；珊瑚色的灯一座座城亮过去，羊群走在草上
      const t = ramp(s, 0.2, 6.4); day(0.5); J.far(134, 0.6); g.fillStyle = '#4b463e'; g.fillRect(L, 140, R - L, 110); seg(L, 140, R, 140, '255,226,180', 0.9, 1.3); tufts(150, 90, now, 84, '196,206,140'); [[20, 160, 0.3], [110, 154, 0.26], [196, 164, 0.32], [286, 156, 0.28], [372, 166, 0.34], [60, 200, 0.46], [330, 202, 0.48], [-90, 180, 0.42], [500, 176, 0.42]].forEach(([x, y, k], n) => { const v = ramp(t, cl(x / 480), cl(x / 480) + 0.14); tell(x, y, k, now, { lit: v, windows: ['255,206,176'] }); haze(x, y - 20 * k, 130 * k, 60 * k, v, TRIBE.reuben); for (let m = 0; m < 5; m++) lt(x - 20 * k + m * 10 * k, y + 12 * k + (m % 2) * 3, 2.6 + k, TRIBE.reuben, v); }); { const A = [[L, 246], [-120, 240], [-20, 250], [80, 242], [170, 252], [260, 242], [350, 250], [470, 240], [R, 248]]; path([...A, [R, 420], [L, 420]]); g.closePath(); fill('#2a2028'); for (let r = 0; r < 4; r++) { path(A.map(([x, y], n) => [x + r * 5, y + 9 + r * 10 + RND[n + r * 9] * 4])); ink(MUD, 0.65 - r * 0.13, 4 - r * 0.7); } path(A); ink('255,214,170', 1, 1.8); } for (let n = 0; n < 5; n++) sheep(76 + t * 56 + n * 40 + (n % 2) * 8, 232 + (n % 2) * 9, 0.62, now * 3 + n, 0);
    },
    balaam({ s, now }) {
      // 夜里山头上几座坛冒着烟，一点暗橙的光守着一只看兆头的碗；刀光过后碗翻了，烟断了，光灭成一圈
      const d = ramp(s, 3.6, 5.2), t = ramp(s, 1.4, 3.8), C = '232,150,92'; sky(1); moon(70, 26, 1, 0); land(146, 0.6); knoll(200, 116, 420, 244, { terr: 0, c: '#2e2c3c', line: MUD }); for (const [x, y] of [[96, 196], [304, 196]]) { J.stoneAltar(x, y, 0.62, now, { fire: 1 - d, smoke: 0.7 }); } J.ground(232, '#242834', 0.4); const bx = 232, by = 238; haze(bx, by - 10, 70, 40, 0.8 * (1 - d), C); at(bx, by, 0.75 * d, () => { shape([[-17, -8], [-14, 4, 0, 5], [14, 4, 17, -8]]); g.closePath(); fill('#7a5a48'); ink('240,196,150', 1, 1.3); ell(0, -8, 17, 4); fill('#1c1622'); ink('240,196,150', 1, 1.2); }); if (d < 0.98) for (let m = 0; m < 3; m++) { const P = []; for (let v = 0; v <= 64; v += 4) P.push([bx - 8 + m * 8 + Math.sin(v * 0.12 - now * 1.6 + m * 2) * (2 + v * 0.16), by - 10 - v]); path(P); ink('214,184,236', 0.7 * (1 - d), 1.6); } else { ell(bx + 30, by + 7, 18, 3); fill('rgba(96,112,150,0.55)'); } for (let n = 0; n < 5; n++) { const z = ramp(d, n * 0.1, 0.5 + n * 0.1); ell(bx - 10 + n * 5 + z * (14 + n * 9), by - 10 + z * (13 + (n % 3) * 6), 2.8, 1.9); fill('#b8aca0'); ink(STONE, 0.8, 0.7); } one(176, 238, C, 9, 1 - d, now); out(176, 238, 9, C, d); for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (lerp(260, 96, t) + RND[n + 500] * 74), y = 232 + RND[n + 540] * 44; if (n % 3 === 0) spear(x + 5, y + 8, 30, 1, -e * 0.12, PALE); folk(x, y, 4.2); }
    },
    gad({ s, now }) {
      // 站在谷底往北看：约旦河弯弯地通到远处的湖；两边高坡，右边（东）一路亮起草绿的灯，一直到湖边
      const t = ramp(s, 0.2, 7); day(0.44); snow(196, 116, 90, 50); T.far(118, 0.5); g.fillStyle = '#294038'; g.fillRect(L, 120, R - L, 500); lake(200, 134, 42, 8, now); const side = (e, c, l) => { const P = [[200 + e * 56, 122], [200 + e * 84, 104], [200 + e * 130, 92], [200 + e * 190, 78], [200 + e * 270, 62], [200 + e * 420, 48], [200 + e * 640, 40]], Q = [[200 + e * 640, 330], [200 + e * 260, 330], [200 + e * 186, 262], [200 + e * 130, 200], [200 + e * 88, 156], [200 + e * 56, 134]]; path([...P, ...Q]); g.closePath(); fill(c); path(P); ink(l, 0.9, 1.4); path([[200 + e * 56, 122], ...Q.slice(1).reverse()]); ink(l, 0.6, 1.1); for (let n = 0; n < 6; n++) seg(200 + e * (100 + n * 34), 96 - n * 5, 200 + e * (106 + n * 32), 130 + n * 12, l, 0.35, 1); }; side(-1, '#2c3a50', PALE); side(1, '#34502f', TRIBE.gad); { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.02) { const y = lerp(140, 330, q ** 1.5), w = lerp(2, 20, q), x = 200 + Math.sin(q * 15) * lerp(5, 34, q); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#2c66a4'); path(A); ink(LAMP, 0.8, 1.2); path(B); ink(LAMP, 0.8, 1.2); } [[290, 270, 1.6], [350, 232, 1.4], [270, 214, 1.15], [318, 184, 1], [244, 176, 0.8], [282, 150, 0.7], [250, 140, 0.55], [360, 128, 0.8], [312, 114, 0.6], [440, 180, 1.2], [470, 110, 0.9], [520, 250, 1.5]].forEach(([x, y, k], n) => { const v = ramp(t, n * 0.075, n * 0.075 + 0.14); hamlet(x, y, k, now, v, TRIBE.gad); for (let m = 0; m < 3; m++) lt(x - 14 * k + m * 12 * k, y + 8 * k, 1.6 + 1.4 * k, TRIBE.gad, v); }); for (const [x, y, k] of [[150, 200, 0.44], [128, 246, 0.7], [222, 238, 0.62]]) datePalm(x, y, k, now);
    },
    sixty({ s, now }) {
      // 巴珊：雪山底下层层矮丘，橡树一簇簇；粉紫的灯火从近到远亮满山头，六十处
      const t = ramp(s, 0.2, 7); sky(0.8); K.dawn(0.2); T.far(116, 0.6); snow(120, 126, 180, 92); [[0, 118, 220, 160, '#2c3a40'], [280, 122, 260, 164, '#2e3c40'], [520, 118, 200, 170, '#2c3a40'], [110, 146, 260, 206, '#2f4442'], [390, 150, 240, 212, '#2f4442'], [-120, 150, 220, 214, '#2f4442'], [230, 186, 300, 262, '#344c46'], [-40, 196, 240, 270, '#344c46'], [520, 190, 240, 268, '#344c46']].forEach(([x, top, w, b, c]) => knoll(x, top, w, b, { terr: 0, c })); J.ground(256, '#344c46', 0); for (let n = 0; n < 60; n++) { const r = Math.floor(n / 12), y = [150, 174, 200, 232, 266][r] + (RND[n] - 0.5) * 14, k = 0.42 + r * 0.17, x = -110 + ((n % 12) + 0.5 + (RND[n + 70] - 0.5) * 0.6) * 52 + (r % 2) * 20, v = ramp(t, (59 - n) / 72, (59 - n) / 72 + 0.12); hamlet(x, y, k, now, v, TRIBE.manasseh); } for (const [x, y, k] of [[146, 224, 0.5], [330, 226, 0.52], [20, 246, 0.62], [392, 276, 0.8]]) oak(x, y, k, now);
    },
    moab({ s, now }) {
      // 摩押平原上的帐棚，杖立在摩西身边；对岸是耶利哥的棕树。三种颜色的光离开他，各往一边走
      const t = ramp(s, 0.6, 6); day(0.46); T.far(112, 0.6); J.ridge(140, 62, { seed: 2.4 }); g.fillStyle = '#3a3c3c'; g.fillRect(L, 138, R - L, 60); tell(200, 164, 0.5, now, { lit: 1, windows: ['255,206,150'] }); for (const [x, y, k] of [[140, 170, 0.46], [158, 176, 0.5], [252, 170, 0.46], [272, 178, 0.52], [110, 178, 0.5]]) datePalm(x, y, k, now); river(now, 184, 202, { reeds: 1 }); T.earth(202, '#2c3230', PALE, 0.4); camp(now, [[-30, 226, 0.6], [90, 222, 0.54], [310, 222, 0.54], [430, 226, 0.6]], { lit: 0.7 }); T.staff(222, 252, 1.6); one(200, 250, GOLD, 10, 1, now); [[TRIBE.manasseh, 380, 236], [TRIBE.gad, 366, 280], [TRIBE.reuben, 30, 272]].forEach(([c, x1, y1], n) => { for (let m = 0; m < 12; m++) { const q = cl(t * 1.3 - RND[m + n * 12 + 600] * 0.3), a = (m / 12) * TAU, x = lerp(200 + (n - 1) * 44 + Math.cos(a) * 13, x1 + Math.cos(a) * 26, q), y = lerp(274 + Math.sin(a) * 6, y1 + Math.sin(a) * 10, q); lt(x, y, 4.4, c, 1); } });
    },
    portion({ s, now }) {
      // 夜里从高处看：四周的田地各有颜色，一直铺到天边；正中一块没有田、没有房子，只有会幕和利未人的光，金光从上面罩下来
      const t = ramp(s, 0.6, 3), v = ramp(s, 2.6, 6); sky(0.9); land(116, 0.6); g.fillStyle = '#26363a'; g.fillRect(L, 118, R - L, 500); const C = Object.values(TRIBE), V = (u, w) => [200 + u * lerp(120, 330, w), lerp(126, 300, w)]; for (let r = 0; r < 6; r++) for (let c = -5; c < 5; c++) { const w0 = (r / 6) ** 1.2, w1 = ((r + 1) / 6) ** 1.2, o = (r % 2) * 0.16, u0 = c * 0.36 + o, u1 = u0 + 0.36, [mx, my] = V((u0 + u1) / 2, (w0 + w1) / 2); if (Math.hypot((mx - 200) / 128, (my - 214) / 58) < 1) continue; const j = (u, w) => { const [x, y] = V(u, w); return [x + Math.sin(u * 9 + w * 14) * 6, y + Math.sin(u * 7) * 3]; }, col = C[(r * 5 + c + 40) % 12], a = 0.15 + 0.85 * t; J.quad([j(u0, w0), j(u1, w0), j(u1, w1), j(u0, w1)], `rgba(${col},${0.26 * a})`, col, 0.7 * a, 1); for (let m = 1; m < 5; m++) { const A = j(lerp(u0, u1, m / 5), w0), B = j(lerp(u0, u1, m / 5), w1); seg(...A, ...B, col, 0.35 * a, 0.9); } if ((r + c + 10) % 3 === 0) hamlet(mx, my + 4, 0.4 + r * 0.14, now, t, col); } haze(200, 206, 190, 84, 1.3 * v); above(200, v, now); shrine(200, 200, 1.9, now); for (let n = 0; n < 34; n++) { const a = (n / 34) * TAU; lt(200 + Math.cos(a) * (86 + (n % 2) * 12), 216 + Math.sin(a) * (33 + (n % 2) * 6), 4.4, PRIEST, 0.55 + 0.45 * v); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
