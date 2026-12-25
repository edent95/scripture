// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 13 章故事版的画面：从埃及回来、两家的牲口太多、牧人争执、罗得先挑、往东搬到所多玛、上帝叫亚伯兰往四面看、搬到幔利的橡树那里。
// 光的颜色照第 12 章：亚伯兰 金带光圈，撒莱 淡粉，罗得 青，迦南人 陶橙；两家的牧人是小一点的同色光，手里拿杖；所多玛人 暗红。上帝只画一团没有边的金光。
// 方向：埃及在左下（西南），约旦河的平原和所多玛在右边（东），大海在左边（西），雪山在上面（北）。
// 第 14–16 章共用的零件在 camp13(K)：山梁、路、矛、一队走路的人和牲口、约旦河的平原、幔利的几棵橡树。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { WOODC } from '../genesis-kit.js';
import { RND, SHEM } from './genesis-9.js';
import { BRICK } from '../genesis-10.js';
import { CANAAN, LOT, house12 } from './genesis-12.js';

export const RED = '232,92,82', SANDC = '226,196,140', GREEN = '150,206,160', SILVER = '222,230,246';

/** 第 13–16 章共用 */
export const camp13 = (K) => {
  const { at, ell, fill, ink, light, path, ring, seg } = K, H = house12(K), { abram, along, bend, camel, donkey, earth, longTent, lot, oak, ox, plant, river, sarai, see, shape, sheep, talk } = H;
  const arcs = (x, y, now, c, a, reach, dir = -Math.PI / 2, wide = 0.7) => talk(x, y, 0, now, c, a, reach, dir, wide);
  /** 一道道山梁：[中间 x, 宽, 高] */
  const range = (y, S, c, line = LAMP, a = 0.8) => { for (const [x, w, h] of S) { shape([[x - w / 2, y + 2], [x - w * 0.22, y - h * 0.94, x, y - h], [x + w * 0.24, y - h * 0.9, x + w / 2, y + 2]]); K.g.closePath(); fill(c); ink(line, a, 1.1); } };
  const road = (P, w = 8, a = 0.6) => { for (const d of [-1, 1]) { shape(P.map(([x, y, u, v]) => (u === undefined ? [x, y + d * w] : [x, y + d * w, u, v + d * w]))); ink(BRICK, a, 1.1); } };
  const spear = (x, y, h, a = 1, t = 0) => see(a, () => at(x, y, t, () => { seg(0, 0, 0, -h, '170,130,90', 1, 2.2); path([[-3.6, -h], [0, -h - 13], [3.6, -h]]); K.g.closePath(); fill('#c9864e'); ink('250,206,150', 1, 1); }));
  /** 牧人：小一点的光，手里一根弯头的杖 */
  const herder = (x, y, c, now, k = 1, t = 0.1) => { at(x + 6 * k, y + 5 * k, t, () => { shape([[0, 5 * k], [0, -20 * k], [0, -27 * k, 7 * k, -27 * k], [9 * k, -24 * k, 7 * k, -20 * k]]); ink(WOODC, 1, 1.9 * k); }); light(x, y, 4.2 * k * (1 + 0.05 * Math.sin(now * 2 + x)), c, 1); };
  /** 一队人和牲口。F(d) 是离领头 d 远的那一点 [x, y]；W 是要画的 [离多远, 种类, 高低]；dir 走的方向 */
  const train = (F, now, go, dir, W, z = 1) => { for (const [d, k, e = 0] of W) { const [x, y0] = F(d * z), y = y0 + e * z, t = go ? go + d : 0; if (x < L - 60 || x > R + 60) continue; if (k === 'abram') abram(x, y, now, 6 * z); else if (k === 'sarai') sarai(x, y, now, 5.2 * z); else if (k === 'lot') lot(x, y, now, 4.8 * z); else if (k === 'donkey') donkey(x, y + 8 * z, 0.5 * z, t, 1, dir); else if (k === 'camel') camel(x, y + 8 * z, 0.5 * z, t, 1, dir); else if (k === 'sheep') at(x, y + 9 * z, 0, () => { K.g.scale(dir, 1); sheep(0, 0, 0.46 * z, t); }); else if (k === 'ox') at(x, y + 9 * z, 0, () => { K.g.scale(dir, 1); ox(0, 0, 0.44 * z, t); }); else light(x, y, 2.5 * z, k, 1); } };
  /** 一群羊和几头牛撒在一块地上：N 只，中间 (x, y)，rx × ry。a 出来几成；dir 朝哪边 */
  const flock = (x, y, rx, ry, N, seed, now, a = 1, dir = 1, z = 0.5) => { const S = []; for (let n = 0; n < N; n++) S.push([x + (RND[seed + n] * 2 - 1) * rx, y + (((n + 0.5) / N) * 2 - 1) * ry, n]); for (const [sx, sy, n] of S) { const k = ease(cl(a * 1.8 - RND[seed + n + 50] * 0.8)); if (k > 0.02) see(cl(k * 2), () => at(sx - dir * (1 - k) * 60, sy, 0, () => { K.g.scale(dir, 1); if (n % 5 === 3) ox(0, 0, z * 0.9, k < 0.98 ? now * 5 + n : 0); else sheep(0, 0, z, k < 0.98 ? now * 5 + n : 0, n % 3 === 1 && k > 0.98 ? 0.6 + 0.4 * Math.sin(now * 0.8 + n) : 0); })); } };
  /** 约旦河的平原：绿的地、一条弯弯的大河、一道道分出去的水、棕榈和麦田。y0 地平线，wet 水亮起几成，dry 1 是还没看清的暗色 */
  const JOR = bend([[236, 0, 1.4], [276, 0.12, 3], [222, 0.27, 6], [300, 0.45, 10], [232, 0.66, 16], [330, 1.05, 30]], 26);
  const plain = (y0, now, wet = 1, deep = 150) => {
    earth(y0, wet > 0.5 ? '#2f5440' : '#2a4038', GREEN, 0.7); const Y = (u) => y0 + u * deep;
    for (const [x, u, w] of [[60, 0.16, 90], [390, 0.14, 100], [120, 0.42, 110], [440, 0.4, 130], [20, 0.7, 150], [-160, 0.3, 140], [-220, 0.62, 170], [600, 0.26, 150], [640, 0.62, 180]]) { const y = Y(u), h = 5 + u * 9; path([[x - w * 0.5, y], [x + w * 0.42, y - h * 0.4], [x + w * 0.56, y + h], [x - w * 0.4, y + h * 1.4]]); K.g.closePath(); fill('rgba(126,168,96,0.34)'); for (let n = 1; n < 5; n++) seg(x - w * 0.5 + w * 0.02 * n, y + h * 0.28 * n, x + w * 0.42 + w * 0.03 * n, y + h * 0.28 * n - h * 0.4, '196,214,130', 0.4, 0.8); }
    see(cl(wet * 1.6), () => { for (const [a, u, b, v] of [[262, 0.08, 430, 0.2], [250, 0.2, 60, 0.3], [280, 0.42, 470, 0.52], [250, 0.58, 40, 0.58], [470, 0.52, 700, 0.44], [60, 0.3, -200, 0.44], [430, 0.2, 700, 0.16]]) { const e = ease(cl(wet * 1.5 - 0.3)), x1 = lerp(a, b, e), y1 = lerp(Y(u), Y(v), e); shape([[a, Y(u)], [lerp(a, x1, 0.5), Y((u + v) / 2) + 6, x1, y1]]); ink('36,84,146', 1, 3 + u * 6); shape([[a, Y(u)], [lerp(a, x1, 0.5), Y((u + v) / 2) + 6, x1, y1]]); ink(LAMP, 0.7, 0.9); } river(JOR.map(([x, u, w]) => [x, Y(u), w]), now); });
    for (const [x, u, h] of [[196, 0.16, 20], [330, 0.2, 24], [172, 0.36, 28], [352, 0.34, 30], [96, 0.3, 26], [420, 0.62, 40], [-60, 0.36, 28], [520, 0.4, 34], [660, 0.3, 28], [-240, 0.5, 34]]) K.palm(x, Y(u), h, 0.95);
  };
  /** 幔利的橡树：几棵大橡树，中间留一块空地 */
  const grove = (now) => { for (const [x, y, k] of [[-96, 214, 0.86], [60, 206, 0.74], [334, 208, 0.8], [470, 218, 0.9], [-230, 224, 1], [620, 222, 1]]) oak(x, y, k, now); };
  /** 迦南的城：厚厚的泥砖墙、方城门，里面平顶房子一层层挤在一起（没有两河的阶梯塔）。原点在城门脚下，约 200 宽。red 窗里的灯变红几成 */
  const HOUSES = [[-70, 30, 58], [-38, 28, 70], [-6, 34, 82], [30, 30, 72], [66, 32, 60], [-54, 26, 46], [-22, 26, 54], [14, 26, 56], [48, 28, 48], [82, 20, 44], [-86, 18, 42]];
  const citadel = (x, y, z, red = 0, a = 1) => see(a, () => at(x, y, 0, () => {
    K.g.scale(z, z); HOUSES.forEach(([e, w, h], n) => { H.box(e - w / 2, -h, w, h, ['#3a3142', '#443947', '#33304a'][n % 3], BRICK, 1, 1.2); seg(e - w / 2 - 2, -h, e + w / 2 + 2, -h, BRICK, 1, 2); const r = ease(cl(red * 2.4 - n * 0.12)); { const d = n % 2 ? -w * 0.2 : w * 0.18; H.box(e + d - 2, -h + 7, 4.4, 5.5, `rgba(${GOLD},0.9)`); if (r > 0) H.box(e + d - 2, -h + 7, 4.4, 5.5, `rgba(222,66,54,${r})`); } if (r > 0) H.haze(e, -h + 10, 20 * r, 14 * r, r, RED); });
    H.box(-102, -28, 204, 28, '#4a3c42', BRICK, 1, 1.6); for (const q of [-21, -14, -7]) seg(-101, q, 101, q, BRICK, 0.25, 0.7); for (const e of [-102, -72, -44, 34, 62, 92]) H.box(e, -33, 10, 33, '#574850', BRICK, 0.9, 1); for (const e of [-24, 11]) H.box(e, -42, 13, 42, '#5d4c50', BRICK, 1, 1.3); H.box(-11, -27, 22, 27, `rgba(${GOLD},0.6)`, BRICK, 1, 1.2); if (red > 0.4) H.box(-11, -27, 22, 27, `rgba(150,44,40,${ramp(red, 0.4, 0.9) * 0.9})`, BRICK, 1, 1.2);
  }));
  const fire = (x, y, k, now, a = 1) => { if (a <= 0.01) return; H.glow(x, y - 6 * k, 70 * k, 0.6 * a); for (const e of [-1, 1]) seg(x - e * 11 * k, y + 1, x + e * 11 * k, y - 3 * k, '150,110,70', a, 2.6 * k); for (const e of [-5, 0, 5]) H.tongue(x + e * k, y - 1, (20 - Math.abs(e)) * k * a, 6 * k, now * 4 + e, a); };
  return { ...H, arcs, citadel, fire, flock, grove, herder, plain, range, road, spear, train, longTent, along, plant };
};

export const BEATS = [
  { at: '从埃及上到南地去', set: 'up', dur: 8, p: { on: 1 } },
  { at: '银子、金子非常多', set: 'rich', dur: 7.5, p: { on: 1 } },
  { at: '他起初支帐篷的地方', set: 'again', dur: 8, p: { on: 1 } },
  { at: '又在那里呼求耶和华的名', set: 'again', dur: 7.5, p: { on: 1, call: 1 } },
  { at: '也有羊群、牛群和帐篷', set: 'crowd', dur: 7, p: { on: 1 } },
  { at: '容不下他们住在一起', set: 'crowd', dur: 8, p: { on: 1, full: 1 } },
  { at: '起了争执', set: 'quarrel', dur: 7.5, p: { on: 1 } },
  { at: '不要有争执，因为我们是至亲', set: 'choose', dur: 7.5, p: { on: 1 } },
  { at: '整片地不都在你面前吗', set: 'fork', dur: 8.5, p: { on: 1 } },
  { at: '看见约旦河的整片平原', set: 'plain', dur: 8, p: { on: 1 } },
  { at: '像耶和华的园子', set: 'plain', dur: 7.5, p: { on: 1, like: 1, zoom: 1.25, zx: 215, zy: 182 } },
  { at: '往东迁移', set: 'part', dur: 8, p: { on: 1 } },
  { at: '把帐篷一路挪到所多玛', set: 'move', dur: 8, p: { on: 1 } },
  { at: '所多玛人很坏', set: 'sodom', dur: 7.5, p: { on: 1 } },
  { at: '向北、向南、向东、向西看', set: 'look', dur: 8.5, p: { on: 1 } },
  { at: '我都要给你和你的后代', set: 'look', dur: 7.5, p: { on: 1, give: 1 } },
  { at: '像地上的尘土', set: 'dust', dur: 8, p: { on: 1 } },
  { at: '纵着横着走一遍', set: 'walk', dur: 8.5, p: { on: 1 } },
  { at: '在幔利的橡树那里住下', set: 'mamre', dur: 7.5, p: { on: 1 } },
  { at: '又给耶和华筑了一座坛', set: 'mamre', dur: 7.5, p: { on: 1, altar: 1 } },
];
// 镜头：平常看全景（zoom 1）；一刻里写了 zoom、zx、zy 就推近到那一点
const FULL = { zoom: 1, zx: 200, zy: 145 };
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.again = { on: 0, call: 0 }; START.crowd = { on: 0, full: 0 }; START.plain = { on: 0, like: 0, ...FULL }; START.look = { on: 0, give: 0 }; START.mamre = { on: 0, altar: 0 };

const sets = (K) => {
  const zoomIn = (p) => { K.g.save(); K.g.translate(200, 145); K.g.scale(p.zoom, p.zoom); K.g.translate(-p.zx, -p.zy); };
  const { g, dawn, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K, C = camp13(K);
  const { abram, along, altar, arcs, citadel, day, earth, fire, flock, fort, glory, glow, grove, haze, herder, longTent, lot, oak, ox, plain, plant, prints, pylon, pyramid, quad, range, river, road, sarai, see, shape, sheep, shrub, smoke, sun, talk, tent, trail, train, village } = C;
  const TRAIN = [[0, 'abram'], [30, 'sarai', 3], [58, 'lot', -2], [82, SHEM, 4], [94, CANAAN, -3], [104, SHEM, 5], [130, 'donkey'], [176, 'camel'], [226, 'camel', 3], [262, 'sheep', -4], [276, 'sheep', 4], [292, 'sheep', -2], [320, 'ox', 2], [346, 'sheep', 4]];

  return {
    up({ now, p }) {
      // 左下是尼罗河边的绿地和金字塔；一家人带着牲口顺着坡往右上走，越走越高，地从绿变成黄，前面是南地的干山
      const k = ease(p.on), go = k < 0.985 ? now * 5 : 0; day(0.6); sun(90, 44, 13, now); pyramid(-6, 186, 0.42); pyramid(-110, 186, 0.55); range(178, [[330, 220, 62], [470, 260, 84], [640, 280, 78], [220, 160, 34]], '#54443f', SANDC, 0.8); earth(182, '#30503c', GREEN, 0.7); for (const x of [-60, 34, 60, -170]) palm(x, 204, 38, 1); river([[-90, 186, 4], [-70, 210, 14], [-120, 250, 26], [-90, 300, 40]], now);
      const Y = (x) => (x < 40 ? 262 : 262 - 74 * ease((x - 40) / 420)); shape([[L - 40, 256], [40, 252], [160, 236, 250, 214], [360, 180, R + 60, 172], [R + 60, 800], [L - 40, 800]]); g.closePath(); const q = g.createLinearGradient(-20, 0, 300, 0); q.addColorStop(0, '#3a4a38'); q.addColorStop(1, '#6a5238'); fill(q); ink(SANDC, 0.9, 1.3); for (const [x, y] of [[196, 246], [262, 222], [330, 232], [376, 196], [300, 262], [420, 214], [520, 200], [600, 230]]) shrub(x, y, 1);
      train((d) => { const x = lerp(110, 336, k) - d; return [x, Y(x) - 2]; }, now, go, 1, TRAIN, 0.96);
    },
    rich({ now, p }) {
      // 帐篷前铺着草席，银环和金块一件件摆上来；后面的坡上羊、牛、驴、骆驼一群群走进来
      const k = p.on, A = (n, d) => ease(cl(k * 2.6 - 0.5 - n * d)); day(0.6); hills(120, L, R, 0.7); earth(124, '#3d4638', GREEN, 0.6); flock(60, 152, 60, 14, 9, 11, now, cl(k * 1.6), 1, 0.4); flock(330, 156, 70, 16, 10, 120, now, cl(k * 1.4), -1, 0.42); flock(-170, 160, 130, 20, 12, 240, now, cl(k * 1.6), 1, 0.44); flock(600, 162, 130, 20, 12, 330, now, cl(k * 1.4), -1, 0.44); C.camel(30, 196, 0.54, 0, 0); C.donkey(364, 200, 0.54, 0, 0, -1);
      longTent(200, 196, 1.5, 0.95); quad([[120, 214], [280, 214], [306, 266], [94, 266]], '#5a4830', '226,194,130', 1, 1.4); for (let n = 1; n < 9; n++) seg(120 - n * 2.9, 214 + n * 5.8, 280 + n * 2.9, 214 + n * 5.8, '226,194,130', 0.35, 0.8);
      // 银子：弯成一圈一圈的银条
      for (let n = 0; n < 9; n++) { const a = A(n, 0.09), x = 126 + (n % 3) * 22 - Math.floor(n / 3) * 5, y = 224 + Math.floor(n / 3) * 14 - (1 - a) * 30; if (a > 0.02) see(a, () => { ell(x, y, 9, 4.4, 0, 0.35, 6.1); ink('90,104,140', 1, 4.8); ell(x, y, 9, 4.4, 0, 0.35, 6.1); ink(SILVER, 1, 2.8); }); }
      // 金子：长条的小金块，一块压一块
      haze(240, 238, 80 * k, 44 * k, k); for (let n = 0; n < 10; n++) { const a = A(n, 0.08), r = n < 4 ? 0 : n < 7 ? 1 : n < 9 ? 2 : 3, i = n - [0, 4, 7, 9][r], x = 206 + r * 9 + i * 19, y = 256 - r * 8 - (1 - a) * 30; if (a > 0.02) see(a, () => { quad([[x, y], [x + 17, y], [x + 14, y - 7], [x + 3, y - 7]], '#d9a848', '255,236,180', 1, 1.1); seg(x + 3, y - 5, x + 13, y - 5, '255,244,210', 0.7, 0.8); }); }
      abram(74, 240, now, 6.8); sarai(330, 244, now, 5.4);
    },
    again({ now, p }) {
      // 两座山头中间的老地方：旧坛还在，石头边长了草。队伍走进来，帐篷在原处支起来。第二刻：坛上又点了火，他的声音往上去
      const k = p.on, c = p.call, w = ease(cl(k * 1.4)), go = w < 0.98 ? now * 5 : 0; sky(1); if (c < 0.02) dawn(0.5 * (1 - c * 40)); hills(150, L, R, 0.8); range(262, [[30, 230, 108], [376, 240, 114], [-190, 260, 90], [600, 260, 90]], '#2a3a48', LAMP, 0.9); village(32, 158, 1, 6, 71); village(374, 152, 1, 6, 91); shape([[L - 60, 262], [40, 246, 110, 226], [200, 206, 290, 226], [360, 248, R + 60, 262], [R + 60, 800], [L - 60, 800]]); g.closePath(); fill('#37403d'); ink(BRICK, 1, 1.4);
      glow(130, 198, 120, 0.55 * c); altar(130, 244, 0.9, 1, now, ramp(c, 0.2, 0.5)); smoke(130, 196, 90, now, 0.8 * ramp(c, 0.3, 0.7), 8); for (const [x, y, z] of [[98, 248, 0.6], [164, 249, 0.6], [146, 252, 0.45]]) plant('grass', x, y, z, now, x);
      const up = ramp(k, 0.62, 0.95); if (up < 0.05) for (const x of [220, 296]) seg(x, 236, x, 230, WOODC, 1, 2.4); longTent(258, 232, 1.1 * up, 0.95); glory(130, 34, c, now, 44);
      train((d) => [lerp(470, 208, w) + d, 256], now, go, -1, [[0, 'abram', c > 0.01 ? -4 : 0], [38, 'sarai', 2], [62, 'lot'], [92, SHEM], [104, CANAAN, 4], [134, 'donkey', 3], [178, 'camel', 4], [212, 'sheep', 4]], 1); if (c > 0.2) arcs(208, 244, now, GOLD, ramp(c, 0.2, 0.5), 150, -Math.PI / 2 - 0.25, 0.4);
    },
    crowd({ now, p }) {
      // 左边是亚伯兰的帐篷和羊群牛群，右边罗得的帐篷和羊群牛群也走进来。第二刻：两边越挤越多，挤到一处，地上的草一丛丛吃光了，绿地变成光土
      const k = p.on, f = p.full; day(0.6); range(140, [[70, 260, 44], [330, 280, 50], [-190, 260, 40], [580, 270, 46]], '#2c4448', '140,190,190', 0.7); earth(142, `rgb(${Math.round(lerp(47, 92, f))},${Math.round(lerp(80, 70, f))},${Math.round(lerp(62, 48, f))})`, f > 0.5 ? SANDC : GREEN, 0.7);
      for (let n = 0; n < 60; n++) { const x = L + RND[n + 400] * (R - L), y = 152 + RND[n + 470] * 116, a = 1 - ease(cl(f * 1.8 - RND[n + 540] * 0.8)); plant('grass', x, y, (0.35 + (y - 150) * 0.006) * a, now, n); if (a < 0.5) for (const e of [-3, 0, 3]) seg(x + e, y, x + e * 1.2, y - 3, SANDC, 0.7, 0.9); }
      for (const [x, y, z] of [[50, 170, 0.8], [116, 162, 0.62], [-60, 172, 0.8]]) { longTent(x, y, z, 0.9); light(x, y + 5, 3.2, GOLD, 1); } const B = ease(cl(k * 1.6)); for (const [x, y, z] of [[352, 170, 0.8], [286, 162, 0.62], [462, 172, 0.8]]) see(B, () => { longTent(x + (1 - B) * 50, y, z, 0.9); light(x + (1 - B) * 50, y + 5, 3.2, LOT, 1); });
      flock(56, 212, 66, 26, 11, 20, now, 1, 1, 0.5); flock(344, 212, 66, 26, 11, 90, now, k, -1, 0.5); flock(-200, 214, 170, 28, 14, 300, now, 1, 1, 0.5); flock(620, 214, 170, 28, 14, 360, now, k, -1, 0.5); if (f > 0.01) { flock(150, 222, 66, 38, 13, 150, now, f, 1, 0.5); flock(250, 226, 66, 36, 13, 210, now, f, -1, 0.5); }
      abram(lerp(150, 116, f), 258, now, 6.4); lot(lerp(258, 296, f), 258, now, 5.6);
    },
    quarrel({ s, now }) {
      // 只剩一小片草。两边的牧人（小金光、小青光）各赶着自己的羊抢过去，杖顶着杖，话一道道折线撞在一起；后面山上迦南人和比利洗人的村子一盏盏亮起灯
      const k = ramp(s, 0, 2.6), v = ramp(s, 3.4, 6); day(0.45); range(158, [[60, 280, 62], [340, 290, 66], [-200, 280, 56], [590, 290, 60]], '#26394a', '140,190,190', 0.8); earth(160, '#5a4634', SANDC, 0.7); for (const [x, y, n] of [[50, 124, 11], [346, 122, 31], [-190, 126, 51], [580, 124, 71], [190, 156, 91]]) { village(x, y, 0.72, 5, n); for (let m = 0; m < 5; m++) light(x - 26 + m * 13, y + 6, 2.6, CANAAN, ease(cl(v * 2 - m * 0.2))); }
      for (let n = 0; n < 16; n++) plant('grass', 166 + (n % 8) * 9.6 + (n > 7 ? 5 : 0), 226 + Math.floor(n / 8) * 12 + (n % 2) * 4, 0.95, now, n);
      const d = (1 - k) * 90, push = k > 0.95 ? Math.sin(now * 2.4) * 4 : 0, go = k < 0.95 ? now * 5 : 0; for (const [e, x0] of [[1, 0], [-1, 400]]) { const X = (x) => x0 + e * (x - d); for (const [x, y] of [[126, 214], [146, 232], [118, 250], [84, 226], [62, 246], [92, 206], [30, 234]]) K.at(X(x) + push * e, y, 0, () => { g.scale(e, 1); sheep(0, 0, 0.52, go && go + x, x > 110 && k > 0.95 ? 0.7 : 0); }); ox(X(20), 216, 0.4, 0); for (const [x, y, z] of [[164, 206, 1.25], [140, 196, 1.1], [108, 192, 1], [76, 198, 1]]) herder(X(x) + push * e * 0.6, y, e > 0 ? GOLD : LOT, now, z, e * (0.12 + 0.34 * k)); talk(X(166), 204, 1, now, e > 0 ? GOLD : LOT, k, 34, e > 0 ? -0.35 : Math.PI + 0.35, 0.5); talk(X(140), 194, 1, now + 1, e > 0 ? GOLD : LOT, k, 40, e > 0 ? -0.5 : Math.PI + 0.5, 0.45); } haze(200, 196, 50 * k, 34 * k, 0.4 * k, RED);
    },
    choose({ now, p }) {
      // 傍晚的山脊上，亚伯兰走到罗得跟前。他说话，下面两家营地里碰撞的红光一点点淡下去，两点光挨在一起，外面是同一圈光
      const k = ease(p.on), q = 1 - ramp(p.on, 0.35, 0.9); sky(0.7); dawn(0.7); hills(140, L, R, 0.7); earth(144, '#45403a', SANDC, 0.6); for (const [e, x] of [[1, 70], [-1, 330]]) { tent(x, 172, 1.2); tent(x - e * 50, 166, 1); tent(x - e * 170, 172, 1.3); for (let n = 0; n < 4; n++) sheep(x + e * (22 + n * 14), 184 + (n % 2) * 7, 0.34, 0); for (let n = 0; n < 4; n++) light(x + e * (40 + n * 9), 170 + (n % 2) * 6, 2.8, e > 0 ? GOLD : LOT, 1); talk(x + e * 74, 170, 1, now, RED, q, 26, e > 0 ? 0 : Math.PI, 0.5); } haze(200, 172, 50, 26, 0.9 * q, RED);
      shape([[L - 60, 300], [60, 268, 130, 226], [200, 206, 280, 226], [350, 268, R + 60, 300], [R + 60, 800], [L - 60, 800]]); g.closePath(); fill('#33383a'); ink(BRICK, 1, 1.5); const x = lerp(112, 184, k), y = 226 + (184 - x) * 0.12; haze(204, 218, 80 * k, 44 * k, 0.9 * k); ell(205, 222, 48, 22); ink(GOLD, 0.9 * ramp(p.on, 0.7, 1), 1.5); trail((u) => [lerp(100, x, u), lerp(246, y + 8, u)], 1, GOLD, 0.6, 9, 1.4); arcs(x + 4, y - 2, now, GOLD, ramp(p.on, 0.3, 0.5), 44, -0.2, 0.5); lot(230, 222, now, 6); abram(x, y - 4, now, 7);
    },
    fork({ s, now }) {
      // 两个人站在岔路口。先是青光往左、金光往右；退回来，再换过来：青光往右、金光往左。头一回走过的小点淡下去
      day(0.55); range(150, [[40, 260, 58], [-190, 260, 52], [130, 180, 34]], '#33454a', '140,190,190', 0.8); hills(150, 200, R, 0.6); earth(152, '#453f3a', SANDC, 0.7); { shape([[212, 153], [R, 153], [R, 206], [330, 200, 212, 153]]); g.closePath(); fill('#2f5440'); ink(GREEN, 0.6, 1); for (const x of [300, 340, 378, 460, 560]) palm(x, 176, 24, 0.9); } village(40, 98, 0.7, 4, 14); for (const [x, y] of [[84, 176], [20, 184], [130, 172]]) plant('round', x, y, 0.5, now, x);
      const A = along([[201, 272], [196, 250], [170, 226], [110, 200], [44, 176]]), B = along([[201, 272], [206, 250], [232, 226], [292, 204], [356, 182]]); for (const F of [A, B]) { const pts = Array.from({ length: 13 }, (_, n) => F(n / 12)); path(pts); ink('120,100,80', 0.55, 18); path(pts); ink(BRICK, 0.35, 1); }
      const a = ramp(s, 0.5, 2.6) - ramp(s, 3, 4), b = ramp(s, 4.4, 7), t1 = ramp(s, 0.5, 2.6), D = (F, t, c, d, a = 1) => trail((u) => { const [x, y] = F(u); return [x, y + d]; }, t, c, a, 12, 1.9), old = 1 - 0.75 * ramp(s, 3, 4.4); D(A, t1, LOT, -4, old); D(B, t1, GOLD, -4, old); D(B, b, LOT, 4); D(A, b, GOLD, 4);
      const two = b > 0.001, [lx, ly] = (two ? B : A)(two ? b * 0.94 : a), [ax, ay] = (two ? A : B)(two ? b * 0.94 : a); lot(lx + (two ? 0 : 8 * (1 - a)), ly, now, 5.8); abram(ax - (two ? 0 : 10 * (1 - a)), ay, now, 6.6);
    },
    plain({ now, p }) {
      // 罗得站在左边的高处往东看：大河和一道道水亮起来，地绿到天边。第二刻：果树长满、开花结果，远处几座城也亮了灯
      zoomIn(p);
      const k = p.on, l = p.like; day(0.7); sun(306, 34, 12, now); range(118, [[300, 280, 30], [480, 300, 36], [90, 260, 26], [690, 280, 34], [-140, 260, 28]], '#3a4a62', LAMP, 0.6); plain(116, now, ramp(k, 0.1, 0.9));
      for (const [x, y, z, d] of [[356, 142, 0.3, 0], [430, 152, 0.36, 0.1], [160, 136, 0.24, 0.2], [560, 150, 0.36, 0.2], [300, 126, 0.2, 0.3]]) { fort(x, y, z * 1.1, 0.4 + 0.6 * k); haze(x, y - 8, 40 * z * 3 * l, 20 * z * 3 * l, l); }
      [[172, 190, 0.7], [384, 196, 0.8], [350, 214, 0.9], [150, 226, 0.9], [410, 238, 1], [186, 256, 1], [-60, 200, 0.8], [520, 214, 0.9], [610, 240, 1], [-160, 230, 1]].forEach(([x, y, z], n) => { const e = ease(cl(l * 2 - n * 0.1)); haze(x, y - 26 * z, 40 * z * e, 40 * z * e, 0.8 * e); plant(n % 4 === 3 ? 'flower' : 'fruit', x, y, z * e, now, n); });
      shape([[L - 60, 196], [20, 188, 74, 206], [128, 232, 120, 268], [116, 300, 130, 340], [L - 60, 700]]); g.closePath(); fill('#4a4038'); ink(BRICK, 1, 1.6); for (const y of [226, 250, 272]) { shape([[L, y], [30, y - 8, 104, y + 8]]); ink(BRICK, 0.25, 0.8); } haze(78, 208, 60, 40, 0.8, LOT); lot(78, 208, now, 7); for (const e of [-1, 1]) trail((u) => [lerp(88, 200 + e * 30, u), lerp(206, 178 + e * 26, u)], ramp(k, 0, 0.4) * (1 - l), LOT, 0.8, 12, 1.2); abram(26, 226, now, 5.4, 0.85);
      g.restore();
    },
    part({ now, p }) {
      // 从高处看：一条路分成两头。罗得的一队人和牲口往右下，走进绿平原；亚伯兰留在左边山上的帐篷前，中间空出越来越长的一段
      const k = ease(p.on), go = k < 0.985 ? now * 5 : 0; day(0.6); sun(342, 40, 12, now); hills(124, L, R, 0.7); g.save(); g.beginPath(); g.rect(150, 100, R + 200, 500); g.clip(); plain(128, now, 1, 170); g.restore(); shape([[L - 60, 150], [40, 140, 110, 162], [176, 190, 214, 232], [230, 258, 226, 320], [L - 60, 320]]); g.closePath(); fill('#4a4038'); ink(BRICK, 1, 1.6); for (const [x, y, z] of [[24, 156, 0.6], [-60, 160, 0.7], [128, 188, 0.5], [-150, 164, 0.8]]) plant('round', x, y, z, now, x);
      longTent(60, 194, 1.05, 0.95); for (const [x, y] of [[20, 236], [44, 246], [90, 240], [-30, 230], [-70, 240], [-120, 226]]) sheep(x, y, 0.5, 0); ox(-10, 252, 0.44, 0); sarai(82, 214, now, 5.2);
      const F = along([[120, 214], [180, 226], [236, 244], [310, 238], [372, 214], [470, 190], [640, 178], [900, 170]]), len = 822; trail(F, 0.7, SANDC, 0.4, 50, 1.2); const D = lerp(40, 286, k); train((d) => F(Math.max(0, D - d) / len), now, go, 1, [[0, 'lot'], [24, LOT], [36, SHEM, 4], [62, 'donkey'], [98, 'camel', 2], [136, 'sheep'], [150, 'sheep', 6], [166, 'sheep', -2], [190, 'ox', 2]].filter(([d]) => D - d > -6), 1); abram(118, 212, now, 6.8);
    },
    move({ now, p }) {
      // 夜里。罗得的帐篷一站一站往右挪：每一站的火灭了，下一站的火亮起来，最后一站就在所多玛城墙外；左边远处山上，亚伯兰的帐篷一直没动
      const k = p.on; sky(1); hills(150, L, R, 0.7); range(158, [[10, 260, 60], [-200, 260, 60]], '#2a3a48', LAMP, 0.8); tent(22, 102, 1.1, 0.95); abram(44, 102, now, 4.6); earth(156, '#2b4238', GREEN, 0.6); fort(150, 164, 0.42, 0.9); fort(236, 160, 0.36, 0.9); citadel(336, 206, 0.8); citadel(610, 200, 0.6); river([[196, 156, 1.5], [180, 190, 5], [230, 226, 12], [190, 300, 26]], now);
      const P = [[56, 200], [118, 232], [196, 250], [262, 236]], F = along(P), t = ease(k); trail(F, t, LOT, 0.9, 22, 1.6); P.forEach(([x, y], n) => { const on = cl(k * 4.6 - n * 1.15 + 0.3), off = n === 3 ? 0 : cl(k * 4.6 - n * 1.15 - 0.9), a = ease(on) * (1 - ease(off)); if (off > 0.01) { ell(x - 22, y + 2, 9, 2.6); fill('#0e1018'); ink(PALE, 0.5 * off, 0.8); smoke(x - 22, y, 26, now, 0.7 * off, 3); } if (a > 0.01) { longTent(x, y, 0.72 * a, 0.95); fire(x - 24, y + 4, 0.6, now, a); } }); const [x, y] = F(t); for (let n = 1; n < 5; n++) { const [a, b] = F(Math.max(0, t - n * 0.035)); light(a, b + 9, 2.4, n % 2 ? LOT : SHEM, 1); } lot(x, y + 9, now, 5.6);
    },
    sodom({ now, p }) {
      // 近看所多玛的城：窗里原来的黄灯一扇扇变成暗红，城里的红光一层层往上冒，冒到上面那团金光跟前；罗得的帐篷和青光就在城门外
      const k = p.on, z = 1.36, X = 200, Y = 226; sky(1 - 0.6 * k); hills(170, L, R, 0.6); earth(176, '#33302f', BRICK, 0.6); glory(200, 6, 1, now, 40); haze(X, Y - 70, 190 * k, 100 * k, 0.9 * k, RED); for (let n = 0; n < 4; n++) { const h = 96 * ramp(k, 0.3 + n * 0.03, 1), x = X - 72 + n * 48, pts = []; for (let y = 0; y <= h; y += 4) pts.push([x + Math.sin(y * 0.06 + now + n) * (2 + y * 0.07), Y - 64 - y]); if (pts.length > 1) { path(pts); ink('216,98,84', 0.6, 1.3); } }
      citadel(X, Y, z, k);
      for (let n = 0; n < 16; n++) { const a = ease(cl(k * 2.4 - n * 0.07)), t = RND[n] * 2 - 1; light(X + t * 90 * a, Y + 8 + (n % 4) * 7 + (1 - a) * -8, 3.4, a > 0.6 ? RED : SHEM, 0.95 * a); } longTent(346, 260, 0.9, 0.9); haze(312, 258, 34, 24, 0.7, LOT); lot(306, 260, now, 5.8);
    },
    look({ now, p }) {
      // 亚伯兰一个人站在山顶。他往四面看：上面是北边的雪山，下面是南边的旷野，右边是东边的大河和平原，左边是西边的大海；看到哪边，哪边亮。第二刻：整片地都亮，空心的小光圈（还没有生的后代）从他身边排到四面
      const k = p.on, v = p.give, A = [0, 0.24, 0.48, 0.72].map((d) => Math.max(ramp(k, d, d + 0.24), v)); sky(1); glory(200, 20, 1, now, 46); hills(118, L, R, 0.5); earth(118, '#26352f', GREEN, 0.4); { shape([[L - 60, 130], [40, 128, 60, 170], [50, 220, 84, 320], [L - 60, 320]]); g.closePath(); fill('#1e4478'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 9; n++) { const y = 142 + n * 15; seg(L, y, 30 + n * 2, y + Math.sin(now + n) * 1.5, LAMP, 0.3 + 0.3 * A[3], 0.9); } }
      { g.save(); g.beginPath(); g.rect(290, 119, R, 600); g.clip(); g.fillStyle = '#2f5440'; g.beginPath(); g.moveTo(300, 118); g.quadraticCurveTo(280, 200, 330, 320); g.lineTo(R + 60, 320); g.lineTo(R + 60, 118); g.closePath(); g.fill(); river([[338, 120, 2], [360, 150, 5], [334, 184, 9], [372, 222, 13], [350, 300, 22]], now); g.restore(); for (const [x, y, h] of [[312, 170, 24], [392, 176, 28], [316, 220, 32], [430, 200, 30], [560, 190, 30]]) palm(x, y, h, 1); }
      { const q = g.createLinearGradient(0, 226, 0, 280); q.addColorStop(0, 'rgba(120,88,54,0)'); q.addColorStop(1, 'rgba(134,98,58,1)'); g.fillStyle = q; g.beginPath(); g.moveTo(70, 226); g.lineTo(330, 226); g.lineTo(345, 340); g.lineTo(86, 340); g.fill(); for (const [x, y] of [[120, 262], [160, 276], [240, 268], [284, 258], [206, 284]]) shrub(x, y, 1.1); }
      for (const [x, w, h] of [[150, 100, 34], [206, 130, 50], [262, 96, 30]]) { path([[x - w / 2, 120], [x - w * 0.12, 120 - h * 0.8], [x, 120 - h], [x + w * 0.14, 120 - h * 0.76], [x + w / 2, 120]]); g.closePath(); fill('#22305a'); ink(LAMP, 0.9, 1.1); path([[x - w * 0.12, 120 - h * 0.8], [x, 120 - h], [x + w * 0.14, 120 - h * 0.76], [x + w * 0.05, 120 - h * 0.62], [x - w * 0.03, 120 - h * 0.7]]); g.closePath(); fill('rgba(230,238,255,0.95)'); }
      range(214, [[200, 170, 44]], '#3c4a44', BRICK, 1); [[200, 110, 80, 40], [200, 262, 130, 34], [356, 190, 90, 76], [20, 196, 90, 76]].forEach(([x, y, a, b], n) => { haze(x, y, a, b, 1.1 * A[n]); arcs([200, 200, 218, 182][n], [156, 182, 170, 170][n], now, '255,232,176', A[n] * (1 - v), 70, [-Math.PI / 2, Math.PI / 2, 0.12, Math.PI - 0.12][n], 0.42); });
      if (v > 0.01) { haze(200, 200, 300 * v, 110 * v, 0.7 * v); for (let n = 0; n < 120; n++) { const x = -300 + RND[n + 60] * 1000, y = 130 + RND[n + 200] * 150, d = Math.hypot(x - 200, (y - 172) * 2); if (d < 44 || x < 84 || (x > 326 && x < 382)) continue; const a = cl((v * 620 - d) / 50); ring(x, y, 3.2, GOLD, 0.95 * a, 1.2); light(x, y, 1.6, GOLD, 0.4 * a); } } abram(200, 168, now, 6.6);
    },
    dust({ now, p }) {
      // 近看干土地，满地细细的尘土。风从左边吹起，一粒粒尘土飘起来，变成一点点金光，多到数不过来
      const k = p.on; sky(1); glory(200, 14, 0.8, now, 40); hills(176, L, R, 0.6); earth(180, '#5a4634', SANDC, 0.7); haze(200, 210, 340 * k, 80 * k, 0.6 * k); for (let n = 0; n < 420; n++) { const x0 = L + ((n * 0.6180339) % 1) * (R - L), u = RND[n], y0 = 186 + u * 98, a = ease(cl(k * 2.2 - RND[n + 420] * 0.9 - (x0 - L) / (R - L) * 0.3)), h = (n % 5 ? 0.35 : 1) * (30 + RND[(n * 7) % 900] * 110) * a, x = x0 + Math.sin(now * 0.5 + n) * 5 * a + a * 14, y = y0 - h + Math.sin(now * 0.7 + n * 2) * 3 * a; if (a < 0.06) { ell(x, y, 1.5, 1.1); fill(`rgba(${SANDC},0.75)`); } else if (n % 3) { ell(x, y, 1.3 + u * 0.8, 1.3 + u * 0.8); fill(`rgba(255,226,158,${0.55 + 0.45 * a})`); } else light(x, y, 1.5 + u * 1.1, GOLD, 0.95); } abram(200, 246, now, 7);
    },
    walk({ now, p }) {
      // 从高处看整片地：左边是海，右边是河，上面是雪山，下面是旷野。他从北走到南、又走回北（纵），再从东走到西、走回东（横），脚印织满这片地，走过的地都亮
      const k = p.on, u = ease(cl(k * 2.05)), w = ease(cl(k * 2.05 - 1.05)); sky(1); hills(104, L, R, 0.6); earth(106, '#2f473c', GREEN, 0.5); { shape([[L - 60, 106], [110, 106], [86, 160, 60, 190], [40, 230, 46, 320], [L - 60, 320]]); g.closePath(); fill('#1e4478'); ink(LAMP, 0.95, 1.4); for (let n = 0; n < 10; n++) seg(L, 116 + n * 17, 76 - n * 4, 116 + n * 17 + Math.sin(now + n), LAMP, 0.4, 0.8); } river([[306, 106, 1.6], [318, 140, 4], [304, 176, 7], [326, 214, 10], [330, 236, 24], [334, 270, 26], [330, 320, 16]], now);
      { const q = g.createLinearGradient(0, 226, 0, 290); q.addColorStop(0, 'rgba(120,88,54,0)'); q.addColorStop(1, 'rgba(134,98,58,1)'); g.fillStyle = q; g.beginPath(); g.moveTo(54, 226); g.lineTo(300, 226); g.lineTo(306, 330); g.lineTo(46, 330); g.fill(); } for (const [x, w2, h] of [[214, 90, 30], [262, 70, 20]]) { path([[x - w2 / 2, 108], [x, 108 - h], [x + w2 / 2, 108]]); g.closePath(); fill('#22305a'); ink(LAMP, 0.9, 1.1); path([[x - w2 * 0.14, 108 - h * 0.72], [x, 108 - h], [x + w2 * 0.14, 108 - h * 0.72], [x, 108 - h * 0.6]]); g.closePath(); fill('rgba(230,238,255,0.95)'); }
      range(150, [[180, 80, 14], [250, 80, 13]], '#38554a', GREEN, 0.7); range(186, [[130, 80, 14], [262, 70, 13]], '#38554a', GREEN, 0.7); range(222, [[150, 80, 13], [256, 66, 12]], '#3f5242', GREEN, 0.7); for (const [x, y, n] of [[142, 140, 4], [266, 164, 9], [122, 214, 14], [252, 244, 19]]) village(x, y, 0.5, 3, n); for (const [x, y] of [[100, 266], [150, 278], [240, 276], [280, 262]]) shrub(x, y, 0.9);
      const A = along([[150, 122], [142, 160], [152, 200], [140, 240], [166, 268], [226, 270], [252, 240], [244, 196], [254, 156], [240, 126]]), B = along([[240, 126], [196, 146], [104, 158], [92, 182], [150, 206], [226, 204], [282, 216]]); for (const [x, y, d] of [[150, 160, 0.2], [150, 236, 0.45], [240, 236, 0.7], [246, 160, 0.95]]) haze(x, y, 74, 54, cl((u + w * 0.4 - d) * 4)); prints(A, u, '255,226,158', 1.1, 0.024); prints(B, w, '255,226,158', 1.1, 0.034); const [ax, ay] = w > 0 ? B(w) : A(u); abram(ax, ay - 2, now, 6);
    },
    mamre({ now, p }) {
      // 幔利，几棵大橡树。一家人走到树荫下，帐篷支起来。第二刻：石头一块块垒成坛，火点着，烟从树中间往上去
      const k = p.on, a = p.altar, w = ease(cl(k * 1.35)), go = w < 0.98 ? now * 5 : 0; sky(1); dawn(0.55 * (1 - a)); range(166, [[60, 280, 54], [330, 290, 60], [-200, 270, 48], [580, 280, 54]], '#24394a', '140,190,190', 0.8); village(330, 110, 0.7, 5, 24); earth(168, '#2f4440', GREEN, 0.6); grove(now); longTent(250, 228, 1.1 * ramp(k, 0.6, 0.95), 0.95);
      const f = ramp(a, 0.62, 0.9); glow(140, 206, 140 * f, 0.6 * f); altar(140, 256, 1.05, cl(a * 1.7), now, f); smoke(140, 200, 170, now, f, 14); train((d) => [lerp(460, 206, w) + d, 254], now, go, -1, [[0, 'abram', a > 0.01 ? 2 * f : 0], [40, 'sarai', 1], [64, SHEM], [76, CANAAN, 5], [104, 'donkey', 3], [148, 'camel', 4], [184, 'sheep', 2], [200, 'sheep', 6]], 1); if (f > 0) arcs(206, 246, now, GOLD, f, 110, -Math.PI / 2 - 0.2, 0.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
