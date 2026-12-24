// 《创世记》第 33 章故事版的画面：以扫带着四百人来、七次俯伏、兄弟抱着哭、一群群的礼物、各走各的路、疏割的棚、示剑城外的地和坛。
// 光的说法照第 27、29 章（jacobHouse、labanHouse）：雅各 金，以扫 红，利亚 淡紫，拉结 偏玫红的粉，两个婢女 小的蓝白，孩子 暖白的小光带一道光圈；以扫的四百人 小红点；示剑城的人（哈抹的子孙）青绿。
// 「像见了上帝的面」是比方，只让以扫自己的光变得明亮，天上不降光。孩子的数目照经文：利亚六个儿子一个女儿，两个婢女各两个，拉结一个约瑟。
// 第 34、35 章也用的布景在 shechemLand(K)：shechem(now, { day, lit, z }) 两座山中间的示剑城，altar(x, y, k, 垒几成) 没凿过的石头垒的坛，booth(x, y, k, 搭几成) 树枝搭的牲口棚，
//   ox / goat / drove 牲口，silver(x, y, n, k) 一堆碎银，group(...) 母亲带着孩子，HIV 示剑城的人的颜色。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { house12 } from './genesis-12.js';
import { FOLKC } from './genesis-17.js';
import { ESAU, JACOB, LEAH, RACHEL } from './genesis-27.js';
import { KIDS, labanHouse } from './genesis-29.js';

export const HIV = '132,214,176';
const RND = (() => { const q = seeded(3333); return Array.from({ length: 900 }, q); })();
const STONE = '206,196,190';

export function shechemLand(K) {
  const H = labanHouse(K), { camel, donkey } = house12(K), { g, at, ell, fill, hills, ink, light, path, seg } = K, { air, garden, ground, haze, house, kid, ox, plant, see, shape, sheep, son, town, who } = H;
  /** 坛：没有凿过的石头，大小不一，一块块垒起来。k 垒了几成；底边中间在 (x, y) */
  const ROCK = [[-39, 1, 30, 20, 0], [-10, 3, 34, 16, 1], [23, 2, 30, 22, 2], [46, 0, 19, 14, 3], [-30, -16, 24, 12, 3], [-5, -12, 28, 17, 0], [33, -18, 34, 13, 1], [11, -20, 14, 9, 2], [-24, -27, 32, 13, 2], [8, -28, 26, 12, 3], [34, -30, 21, 11, 0]];
  const altar = (x, y, z, k) => at(x, y, 0, () => { g.scale(z, z); ROCK.forEach(([a, b, w, h, v], n) => { const e = ease(cl(k * ROCK.length - n)); if (e > 0.01) see(cl(e * 2), () => { const q = b - (1 - e) * 34, m = [[-0.5, -0.1, -0.42, -0.7, -0.1, -1, 0.34, -0.86, 0.52, -0.34, 0.4, 0.04], [-0.52, -0.3, -0.3, -0.92, 0.12, -0.84, 0.44, -1, 0.5, -0.2, 0.3, 0.06], [-0.46, 0, -0.52, -0.5, -0.24, -0.96, 0.2, -1, 0.44, -0.6, 0.5, 0], [-0.5, -0.05, -0.36, -0.8, 0.02, -0.92, 0.5, -0.7, 0.46, -0.1, 0.1, 0.08]][v]; path(Array.from({ length: 6 }, (_, i) => [a + m[i * 2] * w * 1.06, q + m[i * 2 + 1] * h])); g.closePath(); fill(['#5a5266', '#6a6070', '#4e4a60', '#625a62'][v]); ink(STONE, 1, 1.2); seg(a + m[4] * w, q + m[5] * h + 1, a + m[4] * w + w * 0.16, q - h * 0.35, '30,28,44', 0.6, 1); }); }); });
  /** 一座圆背的山，山坡上有石头和矮树 */
  const mount = (x, y, w, h, c = '#2c3a3e') => { const T = (u) => y - h * Math.sin(Math.PI * cl(u)) ** 0.8 * (1 + 0.05 * Math.sin(u * 17)); const pts = Array.from({ length: 41 }, (_, n) => [x - w / 2 + (w * n) / 40, T(n / 40)]); path(pts); g.closePath(); fill(c); path(pts); ink('150,176,190', 0.85, 1.2); for (let m = 1; m < 4; m++) { path(pts.map(([a, b], n) => [a, Math.min(y, b + m * 9 * Math.sin((Math.PI * n) / 40) + m * 2)])); ink(PALE, 0.16, 0.7); } for (let n = 0; n < 12; n++) { const u = 0.12 + 0.76 * RND[n + Math.abs(Math.round(x)) % 200], v = RND[n + 60], Y = lerp(T(u) + 8, y - 6, v); ell(x - w / 2 + w * u, Y, 3.4, 2.4); fill('rgba(96,146,128,0.8)'); } };
  /** 示剑城：在两座山中间的谷里 */
  const shechem = (now, { day = 0.5, lit = 0.6, x = 130, y = 182, z = 0.52, soil = '#39403a', glow = 0 } = {}) => { air(day, 210); hills(166, L, R, 0.6); mount(x - 128 * z / 0.52, y - 4, 210, 92); mount(x + 132 * z / 0.52, y - 4, 220, 104, '#293640'); ground(y - 6, soil); garden(y - 6, 298 - y, 1, now, (a, u, kind) => kind === 'palm' || (kind !== 'grass' && u > 0.3) || (u > 0.06 && a > -20 && a < 420), 0.8); town(x, y, z, now, { lit, glow }); };
  const goat = (x, y, k, t = 0, dir = 1, n = 0) => kid(x, y, k, t, dir, ['#5e4a44', '#a88a64', '#8a6a4c', '#46414c'][n % 4]);
  const flip = (x, y, dir, f) => at(x, y, 0, () => { g.scale(dir, 1); f(); });
  /** 一群牲口：[种类, dx, dy, 大小]，dir 朝哪边 */
  const drove = (list, x, y, now, dir = 1, go = 1) => list.map((q, n) => [...q, n]).sort((a, b) => a[2] - b[2]).forEach(([k, dx, dy, z, n]) => { const X = x + dx * dir, Y = y + dy, t = go ? now * 6 + n * 1.7 : 0; if (k === 'sheep') flip(X, Y, dir, () => sheep(0, 0, z, t)); else if (k === 'goat') goat(X, Y, z * 1.1, t, dir, n); else if (k === 'ox') flip(X, Y, dir, () => ox(0, 0, z * 0.8, t)); else if (k === 'camel') camel(X, Y, z, t, 0, dir); else donkey(X, Y, z * 0.8, t, 0, dir); });
  /** 树枝搭的棚：四根带杈的木桩，上面横着枝条和叶子；k 搭了几成 */
  const booth = (x, y, k, b, now = 0) => at(x, y, 0, () => { g.scale(k, k); const p = cl(b * 2), r = cl(b * 2 - 0.8); if (r > 0.02) { g.fillStyle = `rgba(14,18,20,${0.55 * r})`; g.fillRect(-40, -34, 74, 28); for (let n = 0; n < 13; n++) if (r * 13 > n) seg(-39 + n * 6, -8 - (n % 2), -37 + n * 6 + Math.sin(n * 2) * 2, -34, n % 2 ? WOODC : '122,104,70', 0.7, 2.6); }
    for (const [px, py, h] of [[-42, -7, 32], [36, -8, 32], [-48, 3, 40], [-3, 4, 40], [44, 3, 40]]) { const h1 = h * p; if (h1 > 1) seg(px, py, px + 1, py - h1, WOODC, 1, 4); }
    if (r > 0.02) { g.save(); g.beginPath(); g.rect(-70, -80, 140 * r, 90); g.clip(); path([[-46, -46], [40, -47], [56, -35], [-60, -34]]); g.closePath(); fill('#39452f'); for (let n = 0; n < 80; n++) { const u = RND[n], v = RND[n + 70], X = lerp(lerp(-46, -60, v), lerp(40, 56, v), u), Y = lerp(-47, -34, v), a = 1.2 + RND[n + 140] * 0.8; seg(X, Y, X + Math.cos(a) * 9, Y + Math.sin(a) * 8 + Math.sin(now + n) * 0.4, n % 3 ? '112,132,82' : '176,160,104', 0.95, 2); } for (let n = 0; n < 5; n++) seg(-46 + n * 20, -48, -56 + n * 25, -33, WOODC, 0.9, 1.8); seg(-60, -34, 56, -35, WOODC, 1, 2.6); g.restore(); } });
  /** 一堆碎银：大小不一的小块 */
  const silver = (x, y, n, k, z = 1) => { for (let m = 0; m < n * cl(k); m++) { const r = Math.floor(Math.sqrt(m)), X = x + (RND[m] - 0.5) * 54 * z, Y = y - (RND[m + 100] ** 1.4) * 17 * z * (1 - Math.abs(RND[m] - 0.5) * 1.6) + (r % 2); at(X, Y, RND[m + 200] * 3, () => { path([[-6.4 * z, -1.8 * z], [-1 * z, -3 * z], [6 * z, -2 * z], [5.4 * z, 2 * z], [-5 * z, 2.6 * z]]); g.closePath(); fill(m % 3 ? '#8f9cb8' : '#c9d3e6'); ink('28,34,54', 0.95, 1); seg(-4 * z, -1 * z, 4 * z, -1.2 * z, '246,250,255', 0.95, 1); }); } };
  /** 母亲和她的孩子：n 个孩子散在她身边。dip 伏下几成 */
  const KID = [[-15, 10], [14, 12], [-2, 17], [-28, 5], [27, 6], [-20, 20], [20, 21]];
  const group = (c, x, y, now, n, { a = 1, r = 6.6, dip = 0, rings = 1, bright = 1 } = {}) => { const d = ease(dip); if (d > 0.02) see(a * d, () => { ell(x, y + 9, r * 3.2, r * 0.9); ink(c, 0.8, 1.2); }); who(c, x, y + 7 * d, now, a, r * (1 - 0.1 * d), rings * (d > 0.5 ? 0 : 1)); for (let m = 0; m < n; m++) son(x + KID[m][0], y + KID[m][1] - 3 + 4 * d, now + m, a * bright, 3.5); };
  return { ...H, altar, booth, camel, donkey, drove, flip, goat, group, mount, shechem, silver };
}

export const BEATS = [
  { at: '带着四百人', set: 'coming', dur: 7.5, p: { on: 1 } },
  { at: '两个婢女和她们的孩子走在最前面', set: 'divide', dur: 8, p: { on: 1 } },
  { at: '七次俯伏在地', set: 'seven', dur: 8, p: { on: 1 } },
  { at: '两个人都哭了', set: 'embrace', dur: 7.5, p: { on: 1 } },
  { at: '是上帝恩赐给你仆人的孩子', set: 'whose', dur: 7.5, p: { on: 1 } },
  { at: '最后是约瑟和拉结', set: 'bows', dur: 8, p: { on: 1 } },
  { at: '遇见的那一大队牲畜', set: 'droves', dur: 8, p: { on: 1 } },
  { at: '你的还是你自己留着吧', set: 'keep', dur: 7, p: { on: 1 } },
  { at: '就像见了上帝的面一样', set: 'face', dur: 7.5, p: { on: 1 } },
  { at: '雅各再三求他，他才收下', set: 'accept', dur: 8, p: { on: 1 } },
  { at: '我陪着你走', set: 'along', dur: 7, p: { on: 1 } },
  { at: '羊群就全死了', set: 'driven', dur: 8, p: { on: 1 } },
  { at: '按着孩子们的脚步慢慢走', set: 'slow', dur: 8, p: { on: 1 } },
  { at: '只要我主看得起我就够了', set: 'leave', dur: 7.5, p: { on: 1 } },
  { at: '当天就起程回西珥', set: 'seir', dur: 8, p: { on: 1 } },
  { at: '给牲畜搭了棚', set: 'booths', dur: 8, p: { on: 1 } },
  { at: '在城对面支了帐篷', set: 'camp', dur: 7.5, p: { on: 1 } },
  { at: '用一百可锡他', set: 'buy', dur: 7.5, p: { on: 1 } },
  { at: '在那里立了一座坛', set: 'altar', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
/** 以扫的四百人：[前后, 左右, 大小]，密密的一片，撒开 */
const HOST = Array.from({ length: 150 }, (_, n) => [RND[n + 300], (RND[n + 450] + RND[n + 600]) - 1, 1.5 + RND[n + 700] * 0.9]).sort((a, b) => b[0] - a[0]);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg } = K;
  const S = shechemLand(K), { air, altar, arcs, booth, camel, camp, drove, esau, flip, garden, glory, goat, ground, group, haze, house, jac, longTent, mount, plant, see, shape, shechem, sheep, silver, son, sun, tent, veil, walk, who } = S;
  /** 约旦河东的山地：草坡，远处一道山 */
  const land = (now, { day = 0.62, y = 164, soil = '#3d4238' } = {}) => { air(day, y + 40); hills(y, L, R, 1); ground(y, soil); garden(y, 292 - y, 1, now, (x, u, kind) => kind === 'palm' || kind === 'fruit' || (u > 0.1 && x > -10 && x < 410), 0.8); };
  const staff = (x, y, now, z = 1, a = 1) => { see(a, () => seg(x + 12 * z, y - 18 * z, x + 15 * z, y + 13 * z, WOODC, 1, 2.2 * z)); jac(x, y, now, a, 7.6 * z); };
  /** 一片小红点：从 (x0,y0) 到 (x1,y1) 的一长条，w0、w1 两头的宽 */
  const host = (x0, y0, x1, y1, w0, w1, now, a = 1, n = 150) => { for (let m = 0; m < n; m++) { const [u, v, r] = HOST[m], z = lerp(1.25, 0.55, u); if (m % 2) continue; const X = lerp(x0, x1, u) + v * lerp(w0, w1, u) * 1.3, Y = lerp(y0, y1, u) + v * lerp(22, 6, u) + Math.sin(m * 2.4) * 13 * z + Math.abs(Math.sin(now * 3 + m)) * -1.4; ell(X, Y, r * z * 1.25, r * z * 1.25); fill(`rgba(${ESAU},${0.95 * a})`); if (m % 6 === 2) seg(X + 4 * z, Y - 7 * z, X + 4.6 * z, Y + 6 * z, WOODC, 0.85 * a, 1.1 * z); } };
  const maids = (x, y, now, o) => { group(FOLKC, x - 17, y, now, 2, { r: 4.8, rings: 0, ...o }); group(FOLKC, x + 19, y + 7, now + 1, 2, { r: 4.8, rings: 0, ...o }); };
  /** 镜头推近 z 倍，以 (cx, cy) 为中心 */
  const zoom = (z, cx, cy, f) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 一个人的泪：几滴落到地上 */
  const tears = (x, y, now, a) => { for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1, X = x + (n - 1.5) * 4, Y = y + t * t * 24; shape([[X, Y - 4], [X + 2.4, Y, X, Y + 1.6], [X - 2.4, Y, X, Y - 4]]); g.closePath(); fill(`rgba(214,230,255,${a * (1 - t * 0.5)})`); } };
  const GIFT = [['goat', 0, 0, 0.8], ['goat', -24, 12, 0.85], ['goat', 22, 14, 0.85], ['sheep', -58, 0, 0.72], ['sheep', -78, 14, 0.8], ['sheep', -48, 20, 0.84], ['camel', -124, 10, 0.62], ['camel', -158, 20, 0.66], ['ox', -200, 6, 0.6], ['ox', -224, 22, 0.66], ['donkey', -262, 14, 0.7]];

  return {
    coming({ now, s }) {
      // 远处山路上一大片红光翻过来，越来越近，以扫走在最前面；近处的雅各拄着杖停住了
      const k = ease(s / 6.5); land(now, { day: 0.55 }); const x = lerp(338, 262, k), y = lerp(172, 206, k); haze(lerp(360, 320, k), lerp(168, 190, k), 60 + 70 * k, 22 + 26 * k, 0.9, ESAU); host(x + 10, y - 2, lerp(372, 452, k), lerp(166, 172, k), lerp(12, 46, k), lerp(8, 20, k), now); esau(x, y, now, 1, lerp(3.6, 8, k)); staff(76, 236, now, 1.15); walk(-60, 266, 66, 252, 1);
    },
    divide({ now, s }) {
      // 挤在一起的妻子和孩子分成三队：两个婢女和孩子到最前面，利亚和孩子在中间，拉结和约瑟留在最后
      const k = ease((s - 0.9) / 5); land(now); host(398, 186, 520, 176, 14, 24, now, 0.9, 80); walk(24, 268, 330, 268, k, CLAY, 0.6); maids(lerp(186, 318, k), lerp(214, 226, k), now); group(LEAH, lerp(156, 194, k), lerp(226, 228, k), now, 7); group(RACHEL, lerp(130, 72, k), lerp(212, 228, k), now, 1); staff(lerp(150, 194, k), lerp(190, 184, k), now, 1);
    },
    seven({ now, s }) {
      // 他一个人往前走，走几步伏下一次，一共七次：地上留下七个伏过的印子，离哥哥越来越近
      const u = cl(s / 7) * 7, i = Math.min(6, Math.floor(u)), f = s >= 7 ? 0.62 : u - i, P = (n) => [44 + n * 37, 246 - n * 2.4]; land(now, { day: 0.6 }); host(366, 212, 500, 186, 34, 26, now, 0.95, 110); esau(336, 214, now, 1, 8.6); see(0.8, () => { maids(-52, 226, now); }); walk(8, 258, P(i)[0], P(i)[1] + 10, 1, JACOB, 0.5);
      for (let n = 0; n <= i; n++) { const [x, y] = P(n), a = n < i ? 1 : ramp(f, 0.35, 0.6); if (a > 0.01) { haze(x, y + 7, 20, 12, 1.1 * a); shape([[x - 11, y + 7], [x - 6, y + 2, x + 1, y + 3], [x + 9, y + 2, x + 11, y + 6], [x + 5, y + 12, x - 2, y + 10], [x - 8, y + 12, x - 11, y + 7]]); g.closePath(); fill(`rgba(255,226,158,${0.85 * a})`);  } }
      const [x, y] = P(i), d = Math.sin(Math.PI * ramp(f, 0.2, 0.95)), X = lerp(x - 26, x, ramp(f, 0, 0.35)); if (d > 0.3) { haze(X, y + 6, 54, 26, 0.8); light(X, y + 4, 7.4, GOLD, 1); shape([[X - 19, y + 9], [X, y + 17, X + 19, y + 9]]); ink(GOLD, 1, 1.6); } else jac(X, y - 12 * (1 - d), now, 1, 7.8);
    },
    embrace({ now, s }) {
      // 红光从那一头直跑过来，和金光紧紧靠到一起；两个人的泪都落下来
      const k = ease((s - 0.3) / 3), t = ramp(s, 3.4, 5.6), x = lerp(330, 212, k), jx = 188; zoom(1.45, 200, 262, () => { land(now, { day: 0.6 }); host(400, 206, 520, 186, 24, 26, now, 0.75, 90); walk(362, 254, 224, 254, k, ESAU, 0.9); for (let n = 1; n < 6; n++) light(x + n * 11, 224 - n * 0.8, 6 - n * 0.8, ESAU, 0.5 * (1 - k)); haze(200, 224, 60 + 80 * t, 40 + 46 * t, 1.1 * t, '255,190,140'); jac(jx, 226, now, 1, 10); esau(x, 224, now, 1, 10); tears(jx - 12, 238, now, t); tears(232, 230, now + 0.5, t); });
    },
    whose({ now, s }) {
      // 以扫望向后面的妇女和孩子。金光说了话，孩子们的光从头到尾一个一个亮起来
      const k = s / 6; land(now, { day: 0.58 }); esau(318, 214, now, 1, 9); jac(278, 236, now, 1, 9); arcs(318, 214, Math.PI, now, ESAU, 1 - ramp(s, 1.6, 2.8), 60); arcs(278, 236, Math.PI, now, JACOB, ramp(s, 2.4, 3.4), 60); const G = (c, x, y, n, m) => { const b = ramp(k, 0.3 + m * 0.18, 0.6 + m * 0.18); haze(x, y + 6, 66, 40, 1.3 * b, KIDS); group(c, x, y, now, n, { bright: lerp(0.18, 1, b), r: c === FOLKC ? 4.8 : 6.6, rings: c === FOLKC ? 0 : 1 }); }; G(FOLKC, 214, 206, 2, 0); G(FOLKC, 196, 246, 2, 0.3); G(LEAH, 120, 222, 7, 1); G(RACHEL, 40, 232, 1, 2);
    },
    bows({ now, s }) {
      // 以扫在上首。三队人先后从左边走到他面前伏下去：先是婢女和孩子，再是利亚和孩子，最后约瑟和拉结
      const m = (n) => ramp(s, 0.1 + n * 2.2, 1.5 + n * 2.2), d = (n) => ramp(s, 1.4 + n * 2.2, 2.1 + n * 2.2); zoom(1.2, 200, 262, () => { land(now, { day: 0.5, soil: '#454236' }); esau(212, 190, now, 1, 9.4); jac(252, 186, now, 1, 7.6); walk(-20, 280, 330, 268, m(0), FOLKC, 0.5); maids(lerp(-60, 308, m(0)), 224, now, { dip: d(0) }); group(LEAH, lerp(-60, 204, m(1)), 236, now, 7, { dip: d(1) }); group(RACHEL, lerp(-60, 104, m(2)), 228, now, 1, { dip: d(2), r: 7.4 }); });
    },
    droves({ now, s }) {
      // 一大队牲畜一群接一群走过路上：山羊、绵羊、骆驼、牛、驴，往以扫这边来
      const k = s / 8; land(now, { day: 0.66 }); shape([[L, 262], [100, 250, 400, 258], [600, 262, R, 252]]); g.lineTo(R, 206); g.lineTo(L, 214); g.closePath(); fill('rgba(128,100,72,0.3)'); drove(GIFT, lerp(150, 336, ease(k)), 232, now, 1, k < 0.98); for (const [d, z] of [[-330, 0], [-356, 14], [-384, 2], [-420, 12]]) flip(lerp(150, 336, ease(k)) + d, 236 + z, 1, () => sheep(0, 0, 0.74, k < 0.98 ? now * 6 + d : 0)); esau(364, 192, now, 1, 8.6); arcs(364, 192, Math.PI * 0.9, now, ESAU, 1 - ramp(s, 3, 4.5), 54); jac(36, 190, now, 1, 7.6); arcs(36, 190, 0.1, now, JACOB, ramp(s, 3.6, 5), 64);
    },
    keep({ now, s }) {
      // 以扫身后自己的牛羊已经满坡都是；他把送来的那一群往雅各那边推回去
      const k = ramp(s, 0.9, 6.4); land(now, { day: 0.7, soil: '#46483a' }); for (let n = 0; n < 24; n++) { const x = 214 + (n % 6) * 66 + RND[n + 20] * 22 + Math.floor(n / 6) * 9, y = 176 + Math.floor(n / 6) * 11 + RND[n] * 4; flip(x, y, n % 2 ? 1 : -1, () => (n % 5 === 0 ? S.ox(0, 0, 0.34, 0) : sheep(0, 0, 0.44, 0, n % 3 ? 0 : 1))); } drove([['goat', 0, 0, 0.9], ['goat', 28, 12, 0.95], ['sheep', 58, 2, 0.85], ['sheep', 80, 16, 0.9]], lerp(238, 74, k), 254, now, -1, k < 0.98 && k > 0.02); esau(330, 224, now, 1, 9.4); arcs(330, 224, Math.PI, now, ESAU, 1, 80); jac(44, 226, now, 1, 9);
    },
    face({ now, s }) {
      // 雅各抬头看着哥哥：以扫自己的红光越来越亮，外面生出一圈暖白的光
      const k = ramp(s, 0.6, 5); zoom(1.25, 210, 262, () => { land(now, { day: 0.34 }); veil('7,8,18', 0.22 * k); haze(250, 204, 60 + 150 * k, 40 + 100 * k, 1.5 * k, '255,226,170'); for (let n = 0; n < 4; n++) haze(250, 204, (34 + n * 20) * lerp(0.6, 1, k), (30 + n * 16) * lerp(0.6, 1, k), 0.75 * k, '255,240,208'); light(250, 204, 17 * k, '255,240,208', 0.9 * k); esau(250, 204, now, 1, lerp(9, 13, k)); jac(lerp(88, 130, k), lerp(228, 238, k), now, 1, 9); haze(140, 232, 60, 34, 0.8 * k, '255,236,196'); });
    },
    accept({ now, s }) {
      // 他一次、再一次、又一次地求；到第三次，那一群牲畜走过中间，到了以扫这一边
      const n = Math.min(2, Math.floor(s / 1.5)), k = ease((s - 3) / 4.2); land(now, { day: 0.62 }); jac(48 + 8 * Math.abs(Math.sin(cl(s / 4.5) * Math.PI * 3)), 220, now, 1, 9); esau(344, 214, now, 1, 9.4); for (let m = 0; m <= n; m++) { const t = cl((s - m * 1.5) / 1.4), x = lerp(76, 316, t); for (let q = 0; q < 12; q++) { const u = q / 12; ell(x - u * 34, 202 - Math.sin(t * Math.PI) * 26 + Math.sin(q * 2.4) * 5, 1.9 * (1 - u * 0.5), 1.9 * (1 - u * 0.5)); fill(`rgba(${GOLD},${t < 1 ? 0.95 * (1 - u) : 0})`); } } drove([['goat', 0, 0, 0.9], ['goat', -28, 12, 0.95], ['sheep', -56, 0, 0.85], ['sheep', -78, 15, 0.9], ['ox', -122, 8, 0.74], ['camel', -166, 12, 0.66]], lerp(172, 366, k), 254, now, 1, k > 0.02 && k < 0.98); haze(344, 220, 100 * k, 60 * k, 0.9 * k, ESAU);
    },
    along({ now, s }) {
      // 一条路往右去。以扫带着人靠过来，想和雅各一家并排走
      const k = ease((s - 0.3) / 5); land(now, { day: 0.62 }); shape([[L, 270], [120, 262, 420, 238], [600, 226, R, 222]]); g.lineTo(R, 204); g.lineTo(420, 212); g.quadraticCurveTo(120, 232, L, 236); g.closePath(); fill('rgba(134,106,76,0.34)'); staff(196, 234, now, 1.1); group(LEAH, 122, 242, now, 4, { r: 6 }); group(RACHEL, 58, 248, now, 1, { r: 6 }); [[14, 270], [46, 276], [80, 272]].forEach(([x, y]) => sheep(x, y, 0.7, 0)); const x = lerp(338, 224, k), y = lerp(176, 208, k); host(x - 6, y - 14, x + 130, y - 22, 26, 20, now, 0.9, 80); walk(344, 190, 236, 222, k, ESAU, 0.8); esau(x, y, now, 1, 9); arcs(x, y, 0, now, ESAU, ramp(s, 3, 4.6), 56);
    },
    driven({ now, s }) {
      // 只是他说的「要是」：大太阳底下，牛羊被催着赶，尘土飞扬，一只一只倒在路边，小的先倒
      const k = s / 8; land(now, { day: 0.9 }); sun(214, 48, 17, now); haze(214, 60, 240, 150, 0.8, '255,190,110'); see(0.78, () => { for (let n = 0; n < 9; n++) { const small = n % 2, x0 = 60 + n * 38, y = 222 + (n % 3) * 20, fall = ramp(k, 0.24 + ((n * 5) % 9) * 0.06, 0.32 + ((n * 5) % 9) * 0.06), run = fall < 0.05 ? now * 12 + n : 0, x = x0 - 60 * (1 - ease(k * 1.6)), z = small ? 0.52 : 0.86; if (fall < 0.5) { for (let q = 0; q < 5; q++) { const t = (now * 0.9 + q / 5 + n * 0.3) % 1; ell(x - 18 - t * 24, y - 2 - t * 9, 2 + t * 5, 1.4 + t * 3); fill(`rgba(214,176,128,${0.45 * (1 - t)})`); } sheep(x, y, z, run); } else flip(x, y, n % 3 ? 1 : -1, () => { g.save(); g.globalAlpha *= 0.62; for (const [a, b] of [[-14, -5], [-8, -3], [8, -3], [14, -5]]) seg(a * z, b * z - 4, (a + 7) * z, (b + 13) * z - 2, LAMP, 1, 2.4 * z); g.save(); g.scale(1, 0.62); at(0, 14 * z, 0.12, () => { g.beginPath(); g.rect(-60, -80, 120, 72); g.clip(); sheep(0, 0, z, 0, 1.1); }); g.restore(); g.restore(); }); } }); staff(28, 190, now, 0.9);
    },
    slow({ now, s }) {
      // 前面以扫的红光已经走远；后面是慢慢的一队：带羔的羊、孩子、雅各走在最后，一步一步
      const k = s / 8; land(now, { day: 0.66 }); mount(372, 172, 190, 66, '#3c3038'); mount(500, 172, 200, 84, '#40323a'); const e = ease(k), hx = lerp(250, 330, e); host(hx, lerp(190, 176, e), hx + 40, lerp(186, 170, e), 10, 8, now, 0.85, 40); esau(hx, lerp(190, 176, e), now, 1, lerp(5.4, 3.8, e)); walk(-160, 270, lerp(-50, 170, k), 266, 1, KIDS, 0.7); const x = lerp(-150, 60, k); [[232, 250, 0.9], [200, 262, 0.5], [168, 246, 0.86], [140, 262, 0.48]].forEach(([a, b, z], n) => sheep(x + a, b, z, k < 0.98 ? now * 1.8 + n : 0)); [[104, 238], [88, 254], [118, 256], [72, 242], [100, 270]].forEach(([a, b], n) => son(x + a, b - Math.abs(Math.sin(now * 1.6 + n)) * 2, now, 1, 3.8)); staff(x + 32, 232, now, 1.1);
    },
    leave({ now, s }) {
      // 以扫分出几点红光走到雅各身边；雅各摇摇头，他们又回去了
      const o = ramp(s, 0.2, 2.2), b = ramp(s, 4, 6.4), k = o * (1 - b); land(now, { day: 0.56 }); host(330, 202, 460, 184, 26, 24, now, 0.9, 90); esau(298, 214, now, 1, 9.2); jac(92 + Math.sin(s * 7) * 4 * ramp(s, 2.6, 3) * (1 - ramp(s, 4, 4.6)), 230, now, 1, 9.2); group(RACHEL, 34, 216, now, 1, { r: 5.6 }); walk(286, 258, 136, 258, o, ESAU, lerp(0.8, 0.25, b)); for (let n = 0; n < 5; n++) light(lerp(300, 132, k) + (n % 3) * 15, lerp(226, 226, k) + n * 6, 3.6, ESAU, 1); arcs(92, 230, 0, now, JACOB, ramp(s, 2.8, 3.8), 62);
    },
    seir({ now, s }) {
      // 太阳偏西，红光一路往远处的红山走去，越走越小；雅各一家留在这一头
      const k = ease(s / 7.2), F = (u) => [lerp(200, 340, cl(u)) + Math.sin(cl(u) * 5.2) * 26, lerp(244, 176, cl(u) ** 0.8)]; land(now, { day: 0.44 }); sun(60, lerp(96, 138, k), 13, now); for (const [x, w, h, c] of [[250, 170, 44, '#4a2f36'], [350, 210, 78, '#54343a'], [480, 220, 92, '#4c3038'], [640, 240, 70, '#442c36']]) mount(x, 168, w, h, c); for (let n = 0; n < 46; n++) { const [x, y] = F(n / 45), z = lerp(1, 0.4, n / 45); ell(x, y + 6, 3.6 * z, 1.6 * z); fill(`rgba(${n / 45 < k ? ESAU : CLAY},0.8)`); } for (let n = 0; n < 34; n++) { const u = k - 0.02 - n * 0.009, [x, y] = F(Math.max(0, u)), z = lerp(1.1, 0.42, cl(u)), o = Math.max(0, -u) * 460; light(x + (RND[n] - 0.5) * 30 * z - o * 0.5, y - 2 + (RND[n + 50] - 0.5) * 12 * z + o * 0.12, 2.6 * z, ESAU, 0.9); } const [x, y] = F(k), z = lerp(1, 0.45, k); esau(x, y - 5 * z, now, 1, 8.6 * z); staff(76, 232, now, 1.05); group(LEAH, 36, 250, now, 3, { r: 5.6 }); group(RACHEL, 112, 254, now, 1, { r: 5.6 });
    },
    booths({ now, s }) {
      // 疏割：先盖起一间泥砖房子，再立起一个个树枝搭的棚，牛羊走进棚底下
      const h = ramp(s, 0.2, 2), b = (n) => ramp(s, 1.4 + n * 1.2, 3.6 + n * 1.2), w = ramp(s, 5, 7.6); land(now, { day: 0.6 }); see(h, () => { g.save(); g.beginPath(); g.rect(L, 222 - 74 * h, R - L, 80 * h); g.clip(); house(74, 222, 78, 54, 0.8); house(36, 230, 40, 32, 0.6); g.restore(); }); for (const [n, x, y, z] of [[0, 184, 224, 1.0], [1, 292, 218, 0.94], [2, 356, 254, 1.05]]) booth(x, y, z, b(n), now); for (const [x, y, n] of [[184, 224, 0], [292, 218, 1], [356, 254, 2]]) see(b(n), () => sheep(lerp(x - 70, x - 8, w), y + lerp(14, 0, w), 0.72, w > 0.02 && w < 0.98 ? now * 6 : 0)); sheep(lerp(140, 246, w), 268, 0.86, w > 0.02 && w < 0.98 ? now * 6 : 0); jac(118, 244, now, 1, 8.4); son(146, 256, now); son(94, 262, now);
    },
    camp({ now, s }) {
      // 两座山中间的示剑城。一家人从右边走来，在城的对面支起帐篷
      const k = ease(s / 4), t = ramp(s, 3.4, 6); shechem(now, { x: 120, day: 0.56 }); const x = lerp(420, 292, k); if (t > 0.02) longTent(276, 246, 150, { door: -0.2, k: t }); walk(410, 274, x + 14, 270, 1, JACOB, 0.6); group(LEAH, x + 44, 252, now, 5, { r: 6 }); group(RACHEL, x + 92, 256, now, 1, { r: 6 }); staff(lerp(406, 200, k), lerp(238, 256, k), now, 1.05); flip(x + 118, 282, -1, () => sheep(0, 0, 0.8, k < 0.98 ? now * 6 : 0));
    },
    buy({ now, s }) {
      // 金光把碎银一块块数给城里的人，堆成一堆；帐篷周围那块地的界石亮起来
      const k = ramp(s, 0.5, 4.2), t = ramp(s, 3.6, 6.4); shechem(now, { x: 60, z: 0.44, day: 0.5 }); shape([[176, 262], [196, 216], [356, 214], [392, 258], [300, 276, 176, 262]]); g.closePath(); fill(`rgba(${GOLD},${0.24 * t})`); ink(GOLD, 0.7 * t, 1.4); longTent(292, 238, 132, { door: 0 }); for (const [x, y, q] of [[176, 262, 0], [196, 216, 1], [274, 213, 2], [356, 214, 3], [392, 258, 4], [284, 272, 5]]) { haze(x, y - 5, 26, 18, 1.2 * t); path([[x - 8, y], [x - 6, y - 11 - q % 2 * 3], [x + 1, y - 15], [x + 7, y - 9], [x + 9, y]]); g.closePath(); fill('#59536a'); ink(t > 0.4 ? '255,226,158' : STONE, 1, 1.3); } for (const [x, y, r] of [[34, 232, 7], [16, 250, 5], [52, 214, 5]]) who(HIV, x, y, now, 1, r, x === 34 ? 1 : 0); silver(88, 270, 60, k, 1.25); jac(140, 230, now, 1, 9); for (let n = 0; n < 5; n++) { const u = (now * 0.7 + n / 5) % 1; if (k > 0.01 && k < 0.99) { ell(lerp(134, 92, u), lerp(238, 262, u) - Math.sin(u * Math.PI) * 14, 2.6, 2); fill('#c9d3e6'); ink('28,34,54', 0.9, 0.8); } }
    },
    altar({ now, s }) {
      // 帐篷旁边，没有凿过的石头一块一块垒成一座坛；垒好以后，坛上亮起没有轮廓的光
      const k = cl(s / 5), t = ramp(s, 5, 7.4); shechem(now, { x: 40, z: 0.4, day: 0.32 }); longTent(346, 222, 118, { door: -0.2 }); haze(196, 170, 170 * t, 120 * t, 0.9 * t); altar(196, 266, 1.45, k, now, 0); glory(196, 148, 0.9 * t, now, 52); jac(lerp(98, 112, k) + (k < 0.98 ? Math.sin(s * 4) * 9 : 0), 244, now, 1, 9); group(LEAH, 308, 248, now, 5, { r: 6 }); group(RACHEL, 366, 254, now, 1, { r: 6 });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
