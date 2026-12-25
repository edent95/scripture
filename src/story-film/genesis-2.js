// 《创世记》第 2 章，「讲成故事」的写法：土里坐起来一个人，园子什么都给他，只有一棵树不行；活物都有了名字，没有一个和他一样；他睡了一觉，醒来有人站在花丛那边。
// 上帝只画光（above）。两个人没有衣服，一律站在齐腰的花叶后面，她的长发盖住身前。演员与布景在 bible-stage.js、people.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const GARDEN = { cx: 200, cy: 140, z: 0.8, mx: 200, look: 0, hand: 0, light: 0, eat: 0, face: 1 };
const BANK = { cx: 190, cy: 176, z: 1.3, drink: 0, leaf: 0, touch: 0, eve: 0, mirror: 0 };
const MIDDLE = { cx: 215, cy: 130, z: 0.8, mx: 225, two: 0, light: 0, stir: 0, sway: 0.3, nod: 0 };
const START = {
  rest: { cx: 200, cy: 130, z: 0.9, calm: 0, bless: 0 },
  bare: { cx: 200, cy: 150, z: 0.9, water: 0 },
  clay: { cx: 200, cy: 190, z: 1.3, form: 0, breath: 0, up: 0 },
  garden: GARDEN, gardenLight: { ...GARDEN, light: 0.6, mx: 215 }, gardenEat: { ...GARDEN, mx: 215, z: 1.3 }, gardenAlone: { ...GARDEN, z: 1 },
  middle: MIDDLE, middleTold: { ...MIDDLE, light: 0.6, cx: 190, z: 1 }, middleTwo: { ...MIDDLE, two: 1, mx: 262, cx: 225, z: 1.05 },
  bank: BANK, bankEve: { ...BANK, eve: 1, mirror: 1, cy: 200, z: 1.5 },
  fork: { cx: 200, cy: 130, z: 1.1, go: 0 }, lands: { cx: 40, cy: 160, z: 1.15 },
  work: { cx: 190, cy: 170, z: 1.1, tilt: 1, pour: 0 },
  names: { cx: 240, cy: 150, z: 0.85, palm: 0, near: 0 },
  pairs: { cx: 230, cy: 140, z: 0.9, off: 0 },
  night: { cx: 200, cy: 160, z: 1, rib: 0, made: 0, walk: 0 },
  wake: { cx: 200, cy: 150, z: 1.2, up: 0, come: 0, touch: 0, day: 0 },
  later: { cx: 200, cy: 150, z: 1.1, go: 0 },
  stroll: { cx: 60, cy: 150, z: 1.1, x: 0 },
};
export const BEATS = chain(START, [
  ['第六天过去了', 'rest', 6, { z: 0.72, cy: 122 }],
  ['海里有鱼', 'rest', 7, { cx: 60, cy: 168, z: 1.5 }],
  ['前面六天', 'rest', 6, { cx: 318, cy: 172, z: 1.7, calm: 0.5 }],
  ['到第七天', 'rest', 6, { cx: 200, cy: 104, z: 0.78, calm: 1 }],
  ['他赐福给这一天', 'rest', 7, { cx: 200, cy: 150, z: 1.05, bless: 1 }],
  ['野地里一棵灌木也没有', 'bare', 6, { z: 0.72, cy: 140 }],
  ['天上没有下过雨', 'bare', 5, { cx: 235, cy: 226, z: 2.2 }],
  ['从地底下涌上来', 'bare', 8, { cx: 200, cy: 176, z: 1.1, water: 1 }],
  ['耶和华上帝用地上的尘土', 'clay', 8, { form: 1, z: 1.25, cy: 180 }],
  ['有手，有脚，有脸', 'clay', 6, { cx: 172, cy: 212, z: 2.2 }],
  ['吹进他的鼻孔', 'clay', 7, { cx: 150, cy: 196, z: 2, breath: 0.6 }],
  ['胸口起来了，又落下去', 'clay', 6, { cx: 166, cy: 216, z: 3.2, breath: 1 }],
  ['他坐起来，看见了光', 'clay', 7, { cx: 200, cy: 172, z: 1.35, up: 1 }],
  ['在东方一个叫伊甸的地方', 'garden', 7, { z: 0.68, cy: 128 }],
  ['那人抬起头', 'garden', 6, { cx: 214, cy: 122, z: 1.7, look: 1 }],
  ['他伸手碰了碰一片叶子', 'garden', 5, { cx: 236, cy: 152, z: 3, look: 0.4, hand: 1 }],
  ['一棵叫生命树', 'middle', 6, { cx: 318, cy: 128, z: 1.35, mx: 236 }],
  ['另一棵，叫', 'middle', 7, { cx: 140, cy: 122, z: 1.45 }],
  ['那人蹲在岸边', 'bank', 6, { drink: 1, cx: 175, cy: 182, z: 1.9 }],
  ['一片叶子掉进水里', 'bank', 7, { drink: 0, leaf: 1, cx: 262, cy: 206, z: 1.5 }],
  ['河出了园子', 'fork', 8, { go: 1, z: 0.8, cy: 146 }],
  ['第一条叫比逊', 'lands', 8, { cx: 130, cy: 174, z: 1.5 }],
  ['第二条叫基训', 'lands', 7, { cx: 560, cy: 150, z: 1.05 }],
  ['第三条是底格里斯河', 'lands', 8, { cx: 1180, cy: 142, z: 0.8 }],
  ['河走了那么远', 'work', 5, { z: 0.85, cy: 146 }],
  ['他用手挖开土', 'work', 7, { tilt: 0, cx: 214, cy: 196, z: 2 }],
  ['水从指缝里漏掉了一半', 'work', 6, { pour: 1, cx: 226, cy: 190, z: 3 }],
  ['耶和华上帝吩咐他', 'gardenLight', 6, { light: 1, cx: 212, cy: 146, z: 1.5 }],
  ['那人看看左边', 'gardenLight', 6, { light: 0.4, cx: 372, cy: 116, z: 1.15, look: 0.5 }],
  ['只有一棵不行', 'middleTold', 8, { light: 1, cx: 172, cy: 134, z: 1.25 }],
  ['他还没有见过谁死', 'middleTold', 5, { light: 0.3, cx: 224, cy: 150, z: 2.5, nod: 0.3 }],
  ['他从那棵树底下走过去', 'gardenEat', 7, { eat: 1, cx: 222, cy: 148, z: 2 }],
  ['那人独自一个不好', 'gardenAlone', 7, { z: 0.62, cy: 112, light: 1, mx: 200 }],
  ['上帝用土捏成走兽和飞鸟', 'names', 6, { z: 0.72, cx: 270, cy: 128 }],
  ['头一个走过来的', 'names', 7, { cx: 118, cy: 172, z: 1.95, near: 1 }],
  ['那人怎样叫每一个活物', 'names', 5, { cx: 160, cy: 156, z: 1.3 }],
  ['鼻子长的，脖子长的', 'names', 8, { cx: 470, cy: 132, z: 0.92, near: 0 }],
  ['每来一个，他都先看看它', 'names', 6, { cx: 76, cy: 164, z: 2.9, palm: 1, near: 0 }],
  ['鹿跟着鹿走了', 'pairs', 7, { off: 1, cx: 268, cy: 128, z: 1.15 }],
  ['活物都有了名字', 'pairs', 7, { cx: 104, cy: 158, z: 1.9 }],
  ['水里有一个人', 'bankEve', 7, { cx: 172, cy: 224, z: 1.65 }],
  ['他伸出手去。水面碎了', 'bankEve', 6, { touch: 1, cx: 180, cy: 216, z: 2.2 }],
  ['沉沉地睡着了', 'night', 6, { z: 0.85, cy: 146 }],
  ['取了他的一根肋骨', 'night', 7, { rib: 1, cx: 150, cy: 182, z: 1.9 }],
  ['他没有醒', 'night', 5, { cx: 112, cy: 208, z: 3.2, rib: 0.5 }],
  ['用这根肋骨', 'night', 7, { rib: 1, made: 1, cx: 288, cy: 162, z: 1.7 }],
  ['然后，上帝「把她带到', 'night', 7, { walk: 1, cx: 192, cy: 154, z: 1.05 }],
  ['花丛那边站着一个人', 'wake', 6, { cx: 214, cy: 154, z: 1.3 }],
  ['不是鹿，也不是鸟', 'wake', 6, { cx: 290, cy: 158, z: 2.2 }],
  ['「这一回，」亚当说', 'wake', 7, { up: 1, cx: 150, cy: 148, z: 1.8 }],
  ['这一个要叫作', 'wake', 7, { come: 1, cx: 192, cy: 148, z: 1.3 }],
  ['这一次，没有碎', 'wake', 6, { touch: 1, cx: 194, cy: 168, z: 3.1 }],
  ['所以，男人要离开父亲和母亲', 'later', 8, { go: 1, cx: 220, z: 1.1 }],
  ['却不觉得羞耻', 'wake', 7, { up: 1, come: 1, touch: 1, day: 1, cx: 194, cy: 132, z: 0.8 }],
  ['他带她去看河', 'stroll', 8, { x: 1, cx: 250, z: 1.15 }],
  ['他们也走到了园子中间', 'middleTwo', 7, { cx: 208, cy: 132, z: 1.45, sway: 1 }],
  ['树底下的草，还在动', 'middleTwo', 7, { cx: 128, cy: 216, z: 2.5, stir: 1, sway: 0 }],
]);

// ── 伊甸园的布景与没有穿衣服的两个人（第 2、3 章各有一份，改了要一起改）。人一定站在花叶后面：cover 是一整片齐腰的花叶，从腰以下全部盖住 ──
const NUDE = { him: { skin: '#a96f49', hair: '#2a1c1a', top: null, edge: '#a96f49', cloth: '#a96f49', shade: '#8f5c3c', sash: '#a96f49' }, her: { skin: '#b57c55', hair: '#3a221c', top: null, edge: '#b57c55', cloth: '#b57c55', shade: '#99653f', sash: '#b57c55', far: '#99653f' } };
function edenStage(K, MORE = {}) {
  const { g } = K, S = bibleStage(K, { ...NUDE, ...MORE }), { person, poly, limb, oval, box, fade, put, lens, glow, ridge, flat } = S;
  /** 她的长发，从头上披到腰间，盖住胸前；long 0 时只留背后一把 */
  const hairOn = (x, y, { k = 1, face = 1, sit = 0, seat = 14, lean = 0, nod = 0, breath = 0 }, front = 1) => put(x, y, k, () => {
    const hip = [-4 * sit, lerp(-47, -seat, sit)], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35 - breath], t = lean * 0.55 + nod, hd = [sh[0] + Math.sin(t) * 15, sh[1] - Math.cos(t) * 15], c = Math.cos(lean), s = Math.sin(lean);
    const at = (u, w) => [lerp(hip[0], sh[0], u) + c * w, lerp(hip[1], sh[1], u) + s * w], h = (a, b) => [hd[0] + a * Math.cos(t) - b * Math.sin(t), hd[1] + a * Math.sin(t) + b * Math.cos(t)];
    const col = '#3a221c', curve = (p) => { g.beginPath(); g.moveTo(...p[0]); for (let i = 1; i < p.length; i++) { const q = p[(i + 1) % p.length]; g.quadraticCurveTo(...p[i], (p[i][0] + q[0]) / 2, (p[i][1] + q[1]) / 2); } g.closePath(); g.fillStyle = col; g.fill(); };
    curve([h(-6, -6), h(-14, 2), at(1, -15), at(0.4, -15), at(-0.05, -11), at(0.1, -4), at(0.8, -6), h(-3, 8)]);
    if (front) { curve([h(-6, 4), at(1.18, 0), at(1.05, 13), at(0.7, 14.5), at(0.3, 12), at(-0.06, 9), at(-0.02, 0), at(0.3, -6), at(0.8, -9)]); limb([at(1, 5), at(0.6, 9), at(0.12, 5)], '#54342a', 1.3); limb([at(1, -2), at(0.6, 2), at(0.1, -2)], '#54342a', 1.3); }
  }, 0, face);
  const him = (x, y, o = {}) => person('him', x, y, o);
  const her = (x, y, o = {}) => { person('her', x, y, o); hairOn(x, y, o); if (o.h1 && o.h1[0] > 13) put(x, y, o.k ?? 1, () => { const lean = o.lean ?? 0, sit = o.sit ?? 0, sx = -4 * sit + Math.sin(lean) * 35 + 5, sy = lerp(-47, -(o.seat ?? 14), sit) - Math.cos(lean) * 35 + 5; const dx = o.h1[0] - sx, dy = o.h1[1] - sy, d = cl(Math.hypot(dx, dy), 2, 39.8), t = Math.atan2(dy, dx), u = t + Math.acos(cl(d / 40, -1, 1)); limb([[sx, sy], [sx + Math.cos(u) * 20, sy + Math.sin(u) * 20], [sx + Math.cos(t) * d, sy + Math.sin(t) * d]], '#b57c55', 7); oval(sx + Math.cos(t) * d, sy + Math.sin(t) * d, 4, 4, '#b57c55'); }, 0, o.face ?? 1); };
  const leafAt = (x, y, len, rot, c) => { g.beginPath(); const cx = Math.cos(rot), sy = Math.sin(rot), w = len * 0.26; g.moveTo(x, y); g.quadraticCurveTo(x + cx * len * 0.5 - sy * w, y + sy * len * 0.5 + cx * w, x + cx * len, y + sy * len); g.quadraticCurveTo(x + cx * len * 0.5 + sy * w, y + sy * len * 0.5 - cx * w, x, y); g.closePath(); g.fillStyle = c; g.fill(); };
  const PET = ['#f6e7ef', '#f2a9b8', '#f7d66e', '#e98a6a', '#cdb6ea'];
  /** 一整片齐腰的花叶，x0 到 x1，根在 y，高 h，往下填满。tone: [底色, 叶, 亮叶]；fl 花多不多 */
  const cover = (x0, x1, y, h, now, { tone = ['#2f6b50', '#3d8260', '#5aa574'], fl = 1, wind = 1, deep = 260 } = {}) => {
    const top = (x) => y - h * Math.sin(cl(Math.min((x - x0) / 34, (x1 - x) / 34)) * Math.PI / 2) * (0.9 + 0.1 * Math.sin(x * 0.11) + 0.06 * Math.sin(x * 0.27 + 1));
    const q = [[x0, y + deep], [x0, y]]; for (let x = x0; x <= x1; x += 8) q.push([x, top(x)]); q.push([x1, y], [x1, y + deep]); poly(q, tone[0]);
    for (let r = 0; r < 3; r++) for (let x = x0 + 6 + r * 7; x < x1; x += 21) {
      const i = Math.abs(Math.round(x / 7 + r * 31)) % 260, by = top(x) + 13 + r * h * 0.42, sw = Math.sin(now * 1.1 * wind + x * 0.05) * 0.06 * (0.6 + wind);
      for (let n = -1; n <= 1; n++) leafAt(x, by + 6, 21 + RN[i + n + 2] * 9, -Math.PI / 2 + n * 0.62 + sw + (RN[i] - 0.5) * 0.4, tone[(i + n + r) % 2 ? 1 : 2]);
      if (fl && RN[i + 60] < 0.42 * fl) { const c = PET[i % 5], fx = x + 5, fy = by - 12 + RN[i + 90] * 8 + sw * 20; for (let n = 0; n < 5; n++) { const t = n * TAU / 5; oval(fx + Math.cos(t) * 3.3, fy + Math.sin(t) * 3.3, 2.7, 2.7, c); } oval(fx, fy, 1.9, 1.9, '#d99a3a'); }
    }
  };
  /** 一丛灌木（盖一个人用），中点 x，宽 w，高 h */
  const shrub = (x, y, w, h, now, tone = ['#2f6b50', '#3d8260', '#5aa574'], fl = 1) => { for (const [u, v, r] of [[-0.34, 0.4, 0.42], [0.34, 0.4, 0.42], [0, 0.55, 0.5], [-0.16, 0.24, 0.4], [0.18, 0.24, 0.4]]) oval(x + u * w, y - v * h, r * w * 0.72, h * 0.44, tone[0]); for (let n = 0; n < 15; n++) { const u = (n % 5) / 4 - 0.5, r = Math.floor(n / 5), i = (n * 7 + Math.abs(Math.round(x))) % 250; leafAt(x + u * w * 0.9, y - h * (0.16 + r * 0.25) + Math.abs(u) * h * 0.24, h * 0.36, -Math.PI / 2 + u * 1.3 + Math.sin(now + n) * 0.05, tone[1 + (i % 2)]); if (fl && n % 4 === 1) { const c = PET[(i + n) % 5]; for (let m = 0; m < 5; m++) oval(x + u * w * 0.8 + Math.cos(m * TAU / 5) * 3, y - h * (0.3 + r * 0.24) + Math.sin(m * TAU / 5) * 3, 2.5, 2.5, c); } } };
  /** 果树。fruit 果子颜色；shape 0 圆 1 高 */
  const ftree = (x, y, k, now, { c = '#3f8a5c', d = '#2f6f4c', e = '#63ab72', fruit = null, tall = 0, wood = '#6b4a3a' } = {}) => put(x, y, k, () => {
    poly([[-9, 2], [-5, -40], [-5, -70], [6, -70], [7, -40], [12, 2]], wood); limb([[0, -52], [-20, -78]], wood, 6); limb([[2, -54], [22, -80]], wood, 6);
    const w = Math.sin(now * 0.7 + x) * 1.2, T = tall ? [[-14, -84, 20, d], [14, -88, 20, d], [0, -112, 22, c], [-6, -96, 18, c], [2, -134, 15, c], [-4, -120, 11, e]] : [[-32, -82, 24, d], [32, -84, 24, d], [0, -88, 28, d], [-20, -104, 24, c], [20, -106, 24, c], [0, -118, 22, c], [-10, -112, 13, e], [16, -96, 11, e]];
    for (const [u, v, r, q] of T) oval(u + w * (v / -100), v, r * 1.14, r, q);
    if (fruit) for (let n = 0; n < 9; n++) { const u = (RN[n + 11] - 0.5) * (tall ? 38 : 82), v = -72 - RN[n + 31] * (tall ? 58 : 44); oval(u + w, v, 4.2, 4.6, fruit); oval(u + w - 1.3, v - 1.4, 1.3, 1.4, 'rgba(255,255,255,.55)'); }
  });
  /** 知道善恶的树结的果子：一半亮一半暗，不是苹果 */
  const fruitOne = (x, y, r, rot = 0) => put(x, y, r / 10, () => { limb([[0, -9], [2, -15]], '#5a4038', 1.8); g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(12, -8, 12, 11, 0, 12); g.bezierCurveTo(-12, 11, -12, -8, 0, -11); g.fillStyle = '#f0a25e'; g.fill(); g.beginPath(); g.moveTo(0, -11); g.bezierCurveTo(12, -8, 12, 11, 0, 12); g.bezierCurveTo(5, 6, 5, -6, 0, -11); g.fillStyle = '#8a3f6a'; g.fill(); oval(-5, -3, 1.8, 3, 'rgba(255,245,220,.75)', 0.2); }, rot);
  const BOUGH = [[0, -92], [30, -118], [64, -122], [94, -112]], HANG = [[46, -106], [70, -108], [90, -98]];
  /** 知道善恶的树，根在 (x, y)：一根枝子往右伸，低低地挂着果子。skip 少画第几个；sway 晃 */
  const know = (x, y, now, { skip = -1, sway = 0.3, dim = 0 } = {}) => put(x, y, 1, () => {
    const w = '#6d5058', w2 = '#543c48'; poly([[-26, 4], [-14, -30], [-15, -80], [-20, -168], [18, -168], [13, -80], [15, -30], [30, 4]], w); poly([[4, 4], [4, -60], [8, -168], [18, -168], [13, -80], [15, -30], [30, 4]], w2); limb([[-14, -84], [-50, -122]], w, 12); limb(BOUGH, w, 10); limb([[0, -110], [6, -170]], w, 13); limb([[-8, -60], [-4, -30]], w2, 2);
    const s = Math.sin(now * 0.7) * 1.4; for (const [u, v, r, q] of [[-70, -142, 34, 0], [-34, -168, 40, 0], [44, -172, 40, 0], [84, -146, 28, 0], [4, -196, 42, 0], [-52, -150, 28, 1], [-14, -184, 34, 1], [36, -186, 30, 1], [66, -154, 22, 1], [-28, -196, 18, 2], [22, -202, 17, 2], [58, -168, 13, 2]]) oval(u + s * v / -160, v, r * 1.18, r, ['#2b5a5e', '#397273', '#549289'][q]);
    for (const [u, v] of [[-72, -126], [-40, -138], [-12, -152], [24, -146], [-56, -160], [40, -168], [4, -178]]) fruitOne(u + s, v, 6.4);
    HANG.forEach(([u, v], i) => { if (i === skip) return; const r = Math.sin(now * 1.5 + i) * 0.16 * sway; leafAt(u, v - 14, 15, 0.4 + r, '#397273'); leafAt(u, v - 14, 14, 2.6 + r, '#549289'); fruitOne(u + r * 14, v, 8.6, r); });
    if (dim) { /* 留给后面压暗 */ }
  });
  /** 生命树：叶子带一层白金的光 */
  const life = (x, y, now, a = 1) => { glow(x, y - 130, 130, 0.42 * a, '255,238,180'); put(x, y, 1, () => { poly([[-20, 4], [-10, -40], [-12, -110], [12, -110], [10, -40], [22, 4]], '#9a7a5a'); limb([[-4, -76], [-38, -112]], '#9a7a5a', 9); limb([[4, -76], [38, -114]], '#9a7a5a', 9); const s = Math.sin(now * 0.6 + 2) * 1.3; for (const [u, v, r, q] of [[-52, -128, 32, 0], [52, -130, 32, 0], [0, -138, 38, 0], [-30, -158, 32, 1], [30, -160, 32, 1], [0, -180, 32, 1], [-14, -170, 18, 2], [22, -148, 16, 2], [-40, -136, 14, 2]]) oval(u + s, v, r * 1.16, r, ['#7fae5e', '#a3c973', '#cfe39a'][q]); for (let n = 0; n < 12; n++) { const u = (RN[n + 70] - 0.5) * 130, v = -112 - RN[n + 90] * 74; oval(u + s, v, 4, 4.6, '#fff3c4'); } }); for (let n = 0; n < 10; n++) { const u = (((RN[n + 5] + now * 0.06) % 1) + 1) % 1; oval(x + (RN[n + 25] - 0.5) * 150, y - 90 - u * 120, 1.4, 1.4, `rgba(255,246,206,${0.8 * a * Math.sin(Math.PI * u)})`); } };
  /** 园子的天和远处一层层的树。kind 同 bible-stage 的天色 */
  const backdrop = (kind, v, now, { sun = [300, 40, 17], dark = 0, y = 206 } = {}) => {
    const dk = kind === 'night', ds = kind === 'dusk';
    S.sky(kind, v, now, { sun, hills: dk ? ['#22365a', '#1c2f4c'] : ds ? ['#8a6a80', '#5c6272'] : ['#9cc3b0', '#7fb09a'], y: y - 24 });
    lens(v, 0.5, () => { const c = dk ? ['#1a3448', '#1f3e50'] : ds ? ['#4a5f62', '#567068'] : ['#5f9d80', '#72b08a']; for (let n = -16; n < 24; n++) { const i = (n + 30) % 60, x = n * 44 + RN[i] * 26, r = 24 + RN[i + 60] * 20; if (i % 5 === 2) { poly([[x - 11, y + 8], [x, y - 88 - r * 0.6], [x + 11, y + 8]], c[1]); } else { oval(x, y - r * 0.9, r * 1.15, r, c[i % 2]); oval(x + r * 0.5, y - r * 1.4, r * 0.7, r * 0.66, c[(i + 1) % 2]); } } box(-1600, y - 8, 3600, 900, c[0]); });
    if (dark) { g.fillStyle = `rgba(10,14,34,${dark})`; g.fillRect(-1500, -900, 3400, 2200); }
  };
  const lawn = (y, now, kind = 'day') => { const c = kind === 'night' ? ['#234a4c', '#2d5a56'] : kind === 'dusk' ? ['#5f7a58', '#728c62'] : ['#7fb873', '#93c880']; flat(y, c[0]); for (let n = 0; n < 60; n++) { const x = -500 + RN[n] * 1400, yy = y + 4 + RN[n + 80] * 80; limb([[x, yy], [x - 3, yy - 7]], c[1], 1.8); limb([[x, yy], [x + 3, yy - 6]], c[1], 1.8); } };
  /** 蛇：沿着一串点画，从尾到头越来越粗；头在最后一点，朝 dir。tongue 吐信子 */
  const serpent = (pts, now, { w = 9, dir = -1, c = '#4f7f4a', d = '#d9b84e', tongue = 1 } = {}) => {
    const Q = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], e = pts[i + 1], f = pts[Math.min(pts.length - 1, i + 2)]; for (let n = 0; n < 9; n++) { const t = n / 9, t2 = t * t, t3 = t2 * t; Q.push([0, 1].map((m) => 0.5 * (2 * b[m] + (e[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * e[m] - f[m]) * t2 + (3 * b[m] - a[m] - 3 * e[m] + f[m]) * t3))); } } Q.push(pts.at(-1));
    const N = Q.length - 1, W = (i) => w * (0.22 + 0.78 * Math.min(1, (i / N) * 2.2)) * (i > N * 0.86 ? 0.86 : 1);
    for (let i = 1; i <= N; i++) limb([Q[i - 1], Q[i]], '#2f5236', W(i) + 2); for (let i = 1; i <= N; i++) limb([Q[i - 1], Q[i]], c, W(i)); for (let i = 4; i < N - 2; i += 4) oval(Q[i][0], Q[i][1], W(i) * 0.3, W(i) * 0.3, d);
    const [hx, hy] = Q[N]; put(hx, hy, w / 9, () => { if (tongue && Math.sin(now * 3) > 0.2) { limb([[11, 1], [19, 2]], '#c2413c', 1.3); limb([[19, 2], [23, 0]], '#c2413c', 1.1); limb([[19, 2], [23, 5]], '#c2413c', 1.1); } poly([[-7, -5], [3, -7.4], [13, -1.6], [13, 2.6], [3, 6], [-7, 5]], '#2f5236'); poly([[-6, -4], [3, -6], [11.6, -1], [11.6, 1.8], [3, 4.6], [-6, 4]], c); oval(4, -2.2, 1.6, 1.6, '#f6e39a'); }, 0, dir);
  };
  return { ...S, him, her, hairOn, leafAt, cover, shrub, ftree, fruitOne, know, life, backdrop, lawn, serpent, HANG, PET };
}

const TREES = [[-330, 1.5, 0], [-220, 1.3, 1], [-120, 1.6, 2], [-20, 1.35, 3], [66, 1.5, 1], [352, 1.55, 0], [440, 1.3, 3], [530, 1.65, 2], [650, 1.4, 1], [760, 1.6, 0]];
const KIND = [{ fruit: '#f2a93b' }, { fruit: '#e9657a', c: '#4a9466', d: '#357a55', e: '#79b985' }, { tall: 1, c: '#5b9a58', d: '#437f49', e: '#8cc07a', fruit: '#f6d95f' }, { fruit: '#b06ac0', c: '#3a7f66', d: '#2b6553', e: '#5fa388' }];

const ALIAS = { gardenLight: 'garden', gardenEat: 'garden', gardenAlone: 'garden', middleTold: 'middle', middleTwo: 'middle', bankEve: 'bank' };
const withAlias = (O) => { for (const k in ALIAS) O[k] = O[ALIAS[k]]; return O; };
const sets = (K) => {
  const { g } = K, S = edenStage(K, { clay: { skin: '#a5805e', hair: '#8c6a4c', top: null, edge: '#a5805e', cloth: '#a5805e', shade: '#8a694c', sash: '#a5805e', far: '#8a694c' } });
  const { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, above, sheep, camel, donkey, palm, rock, bush, tent, ridge, wash, stars, him, her, leafAt, cover, shrub, ftree, know, life, backdrop, lawn, dust } = S;
  // ── 活物：头都朝右，face -1 朝左 ──
  const legs = (us, y0, w, cs, now, go) => us.forEach((u, i) => { const q = go ? Math.sin(now * 5 + i * 1.9) * 6 : 0; limb([[u, y0], [u + q * 0.4, y0 / 2], [u + q, -1]], cs[i % 2], w); });
  const lion = (x, y, k, now, { face = 1, go = 0, nod = 0 } = {}) => put(x, y, k, () => { legs([-22, 14, -15, 21], -22, 7, ['#b98440', '#d8a552'], now, go); limb([[-28, -34], [-42, -30], [-46, -44 + Math.sin(now * 2) * 3]], '#d8a552', 3); oval(-47, -46 + Math.sin(now * 2) * 3, 4, 5, '#8f5228'); oval(-4, -31, 28, 13, '#d8a552'); const hy = -46 + nod * 12; for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU; oval(25 + Math.cos(t) * 13, hy + Math.sin(t) * 14, 8, 8, n % 2 ? '#8f5228' : '#a8642e'); } oval(25, hy, 15, 16, '#a8642e'); oval(29, hy, 10.5, 11, '#e0b062'); oval(36, hy + 4, 6, 5, '#efcf94'); oval(41, hy + 2, 2.2, 1.8, '#5a3326'); oval(22, hy - 11, 4, 4, '#d8a552'); }, 0, face);
  const deer = (x, y, k, now, { face = 1, go = 0, horn = 0, graze = 0 } = {}) => put(x, y, k, () => { legs([-16, 12, -11, 17], -28, 3.6, ['#96603a', '#b97c4c'], now, go); oval(0, -36, 21, 10, '#b97c4c'); for (const [u, v] of [[-10, -40], [-3, -42], [4, -40], [-6, -35]]) oval(u, v, 1.6, 1.4, '#e8c79a'); oval(-21, -40, 4, 3, '#f1e2c6'); const hx = lerp(27, 32, graze), hy = lerp(-64, -12, graze); limb([[15, -40], [hx, hy]], '#b97c4c', 8); limb([[hx, hy], [hx + 10, hy + 3]], '#b97c4c', 7); limb([[hx - 2, hy - 2], [hx - 8, hy - 9]], '#96603a', 3.4); if (horn) for (const e of [0, 5]) { limb([[hx - 1 + e, hy - 4], [hx - 5 + e, hy - 20], [hx + 1 + e, hy - 29]], '#e0c79c', 2); limb([[hx - 5 + e, hy - 18], [hx - 12 + e, hy - 25]], '#e0c79c', 1.8); } }, 0, face);
  const giraffe = (x, y, k, now, { face = 1, go = 0 } = {}) => put(x, y, k, () => { legs([-20, 14, -14, 20], -52, 5, ['#c08a45', '#e2b264'], now, go); oval(0, -60, 25, 14, '#e2b264'); const w = Math.sin(now * 0.8) * 2; poly([[10, -66], [30 + w, -136], [38 + w, -134], [24, -54]], '#e2b264'); limb([[35 + w, -137], [48 + w, -131]], '#e2b264', 9); limb([[33 + w, -141], [32 + w, -150]], '#a8703a', 2.4); limb([[37 + w, -141], [38 + w, -150]], '#a8703a', 2.4); for (const [u, v, r] of [[-14, -64, 5], [-4, -56, 5], [4, -66, 5], [13, -58, 4.4], [19, -76, 4], [24, -92, 3.6], [29, -108, 3.2], [32, -122, 2.8]]) oval(u + (v < -80 ? w * 0.6 : 0), v, r, r * 0.9, '#a8703a'); limb([[-24, -62], [-31, -42]], '#c08a45', 2.6); }, 0, face);
  const elephant = (x, y, k, now, { face = 1, go = 0 } = {}) => put(x, y, k, () => { legs([-26, 14, -14, 27], -30, 13, ['#6f7488', '#8b90a4'], now, go); oval(0, -52, 40, 27, '#8b90a4'); oval(40, -60, 19, 19, '#8b90a4'); const w = Math.sin(now * 1.2) * 4; limb([[55, -58], [64, -36], [60 + w, -14]], '#8b90a4', 9); oval(30, -60, 13, 17 + w * 0.3, '#737890'); limb([[54, -46], [68, -42]], '#f6eeda', 4); limb([[-39, -56], [-46, -34]], '#6f7488', 3); }, 0, face);
  const fly = (x, y, k, now, c, o = 0) => put(x, y, k, () => { const w = Math.sin(now * 8 + o) * 8; poly([[-4, 0], [-14, -8 - w], [4, -2]], c); oval(0, 0, 7, 3, c); poly([[2, 0], [-6, -11 - w], [6, -2]], '#fff4dc'); oval(7, -1.5, 2.6, 2.4, c); limb([[9, -1], [12, 0]], '#e8a23c', 1.4); });
  const perch = (x, y, k, c, d, face, now) => put(x, y, k, () => { poly([[-6, -6], [-20, 5], [-14, 7], [-2, -2]], d); oval(0, -7, 8.4, 6.4, c, -0.3); oval(6, -14 + Math.sin(now * 2 + x) * 0.6, 4.8, 4.6, c); oval(1, -5, 5, 3, d, -0.3); limb([[10, -14], [14, -13]], '#e8a23c', 1.8); limb([[0, -1], [0, 2]], '#e8a23c', 1.6); }, 0, face);
  const trees = (now, y = 232) => TREES.forEach(([x, k, t]) => ftree(x, y, k, now, KIND[t]));
  const wade = { step: null };

  return withAlias({
    /** 第七天：海、地、活物都在，什么也不再加 */
    rest({ now, p }) {
      const v = cam(p, now), b = p.bless, t = now * (1 - 0.6 * p.calm); sky('dawn', v, now, { sun: [205, 118 - b * 34, 19], hills: ['#a9a3a8', '#7fa08e'], y: 186 }); if (b) lens(v, 0.14, () => glow(205, 84, 260, 0.6 * b, '255,236,184'));
      lens(v, 0.6, () => { box(-1600, 184, 3600, 90, '#6fa6b8'); for (let n = 0; n < 36; n++) { const x = -260 + RN[n] * 960, y = 188 + RN[n + 30] * 40; limb([[x, y], [x + 15 + Math.sin(t + n) * 4, y]], n % 3 ? '#a8d0d4' : '#fbe2b4', 1.6); } });
      lens(v, 1, () => {
        poly([[150, 900], [128, 262], [150, 236], [196, 222], [270, 214], [1900, 206], [1900, 900]], '#7fae72'); poly([[-1500, 900], [-1500, 300], [60, 296], [130, 270], [260, 262], [1900, 262], [1900, 900]], '#69995f');
        // 海里的鱼跳出来，又落下去
        for (const [x, o] of [[20, 0], [70, 1.7], [-60, 3]]) { const u = (((t * 0.35 + o) % 2) + 2) % 2; if (u < 1) { const y = 238 - Math.sin(u * Math.PI) * 30, a = lerp(-0.9, 0.9, u); put(x + u * 34, y, 1.1, () => { oval(0, 0, 10, 4.4, '#e9a25e'); poly([[-8, 0], [-16, -5], [-16, 5]], '#d9813f'); }, a); } limb([[x - 12, 240], [x + 46, 240]], 'rgba(230,244,240,.6)', 1.6); }
        ftree(420, 226, 1.5, t, KIND[0]); ftree(330, 220, 1.05, t, KIND[2]); ftree(560, 226, 1.6, t, KIND[1]);
        giraffe(382, 238, 0.8, t, { face: -1 }); elephant(468, 246, 0.82, t, { face: -1 }); deer(286, 236, 0.74, t, { horn: 1 }); deer(328, 240, 0.7, t, { face: -1, graze: 1 }); sheep(250, 244, 0.86, t, '#f2ead9', 1, 1); sheep(224, 250, 0.9, t);
        cover(120, 900, 290, 22, t, { fl: 0.8 });
      });
      lens(v, 0.8, () => { for (let n = 0; n < 6; n++) fly(60 + ((n * 67 + t * 9) % 420), 74 + (n % 3) * 19 + Math.sin(t + n) * 4, 0.8, t, ['#f5efe0', '#e98a6a', '#6f9fc0'][n % 3], n); });
    },
    /** 什么也没长的地；水从裂缝里涌上来 */
    bare({ now, p }) {
      const v = cam(p, now), w = p.water; wash(['#7f93a8', '#c2b7a4', '#e9cfa2']); lens(v, 0.14, () => { glow(300, 60, 120, 0.5, '255,232,180'); oval(300, 60, 15, 15, '#fbe7ba'); });
      lens(v, 0.3, () => ridge(196, 26, '#b59a80', 0.011, 2)); lens(v, 0.5, () => ridge(206, 14, '#a68566', 0.016, 5));
      lens(v, 1, () => {
        flat(212, '#a87f58'); for (let n = 0; n < 80; n++) { const x = -420 + RN[n] * 1260, y = 218 + RN[n + 90] * 100, k = 1 + (y - 212) / 70; limb([[x, y], [x + 13 * k, y + 3 * k], [x + 21 * k, y - 2 * k]], '#80593c', 1.7); limb([[x + 13 * k, y + 3 * k], [x + 15 * k, y + 10 * k]], '#80593c', 1.4); }
        rock(80, 232, 0.8, '#94755a', '#7a5d45'); rock(420, 240, 1, '#94755a', '#7a5d45');
        if (w > 0.01) { for (const [x, y, r, o] of [[196, 232, 74, 0], [60, 252, 64, 0.12], [322, 250, 78, 0.2], [-90, 236, 70, 0.3], [470, 230, 74, 0.26], [-240, 262, 90, 0.36], [620, 260, 96, 0.4], [250, 284, 90, 0.3]]) { const q = ramp(w, o, o + 0.6); if (q <= 0) continue; oval(x, y, r * 1.5 * q, r * 0.25 * q, '#7c5638'); oval(x, y, r * 1.18 * q, r * 0.17 * q, '#5f9db4'); oval(x - r * 0.2 * q, y - 1.5, r * 0.7 * q, r * 0.07 * q, '#a6d6dc'); for (let n = 0; n < 5; n++) { const u = (((now * 0.7 + n / 5 + o) % 1) + 1) % 1, dx = (n - 2) * 5; oval(x + dx * (1 + u), y - Math.sin(u * Math.PI) * 19 * q, 2.4, 3, `rgba(206,238,240,${0.9 * q})`); } }
          for (let n = 0; n < 6; n++) oval(-100 + ((n * 133 + now * 9) % 720), 214 + (n % 3) * 9, 78, 7, `rgba(240,246,240,${0.22 * w})`); }
      });
    },
    /** 湿土上的一个人形，从土变成活的 */
    clay({ s, now, p }) {
      const v = cam(p, now), f = p.form, br = p.breath, u = p.up, life01 = ramp(br, 0.1, 0.9); wash(['#6f8298', '#b9a998', '#efcf9c']); lens(v, 0.3, () => ridge(196, 26, '#a68b76', 0.011, 2)); lens(v, 0.5, () => ridge(206, 14, '#94745a', 0.016, 5));
      lens(v, 1, () => {
        flat(210, '#8c6547'); oval(360, 236, 90, 9, '#5f9db4'); oval(20, 226, 70, 6, '#5f9db4'); for (let n = 0; n < 30; n++) oval(-200 + RN[n] * 800, 216 + RN[n + 40] * 20, 9, 2, '#7a563b');
        above(170, 236, 0.35 + 0.65 * Math.max(br, u * 0.8, f * 0.5), now);
        const Y = 232 + (1 - f) * 34, bob = Math.sin(now * 1.9) * 0.05 * life01, lean = lerp(-1.42 + bob * 0.4, 0.02, ramp(u, 0, 0.9)), o = { sit: 1, seat: 8, lean, nod: lerp(-0.72, -0.18, u), h1: [lerp(3, 24, u), lerp(-20, -20, u)], h2: [lerp(-34, 10, u), lerp(-3, -14, u)] };
        person('clay', 200, Y, o); fade(life01, () => him(200, Y, o));
        if (life01 > 0.02 && u < 0.5) oval(176, 217 - Math.max(0, Math.sin(now * 1.9)) * 2.6 * life01, 15, 5.4, '#a96f49', -0.1);
        // 尘土聚拢来
        if (f < 0.99) for (let n = 0; n < 46; n++) { const q = cl(f * 1.5 - RN[n] * 0.5), a = RN[n + 50] * TAU, d = (1 - q) * (60 + RN[n + 100] * 90); oval(178 + (RN[n + 150] - 0.5) * 80 * q + Math.cos(a) * d, 222 - Math.abs(Math.sin(a)) * d * 0.6, 2.4, 2, `rgba(214,170,120,${0.9 * (1 - q * 0.7)})`); }
        // 气息：几条浅浅的风，进到他脸前
        if (br > 0.02 && u < 0.6) for (let n = 0; n < 5; n++) { const q = (((now * 0.45 + n / 5) % 1) + 1) % 1, y0 = 132 + n * 8, x = lerp(200 - n * 15, 146, q), y = lerp(y0 - 40, 214, q * q); limb([[x, y], [x + 5 - q * 5, y - 11], [x + 11 - q * 9, y - 20]], `rgba(255,248,222,${0.75 * br * Math.sin(q * Math.PI)})`, 2.2); }
        poly([[172, 246], [186, 222], [202, 204], [218, 198], [226, 208], [230, 224], [232, 246]], '#7d583c'); poly([[204, 246], [211, 214], [218, 200], [226, 210], [231, 246]], '#6e4c34'); poly([[-1500, 900], [-1500, 246], [60, 242], [150, 238], [280, 240], [420, 246], [1900, 246], [1900, 900]], '#7d583c'); for (let n = 0; n < 24; n++) oval(-160 + RN[n + 200] * 720, 252 + RN[n + 230] * 44, 8, 2.2, '#6a4730');
      });
    },
    /** 园子。那人站在齐腰的花叶里 */
    garden({ now, p }) {
      const v = cam(p, now), x = p.mx, h = p.hand, e = p.eat; backdrop('day', v, now);
      lens(v, 0.75, () => { for (let n = -5; n < 9; n++) ftree(n * 118 + 30, 220, 1 + RN[n + 9] * 0.3, now, KIND[(n + 8) % 4]); });
      lens(v, 1, () => {
        lawn(222, now); trees(now); if (p.light) above(x, 236, p.light, now);
        // 身边的一根枝子，手碰得到
        const bx = x + 50; limb([[x + 128, 78], [bx + 34, 108], [bx + 4, 134]], '#6b4a3a', 5); limb([[bx + 34, 108], [bx + 30, 142]], '#6b4a3a', 3); for (let n = 0; n < 15; n++) { const t = n / 14, lx = lerp(x + 128, bx - 2, t), ly = lerp(78, 138, t * t * 0.4 + t * 0.6); leafAt(lx, ly, 20, (n % 2 ? 0.5 : 2.4) + Math.sin(now + n) * 0.08, n % 3 ? '#4a9466' : '#79b985'); }
        const lift = e > 0.5, sway = Math.sin(now * 1.4) * 0.08 + h * 0.18; leafAt(bx - 1, 137, 25, 2.1 + sway, '#6cb37a'); for (const [u, w] of [[30, 146], [14, 134]]) if (!(e > 0.25 && u === 14)) { oval(bx + u, w, 6.5, 7, '#f2a93b'); oval(bx + u - 2, w - 2, 2, 2.2, '#ffe2a0'); }
        const reach = [[7, -40], [38, -88], [48, -98], [20, -86]], q = e * 2, hand = e > 0.01 ? (q < 0.6 ? [lerp(7, 38, q / 0.6), lerp(-40, -98, q / 0.6)] : [lerp(38, 21, ramp(q, 0.8, 1.7)), lerp(-98, -84, ramp(q, 0.8, 1.7))]) : h > 0.01 ? [lerp(7, 37, h), lerp(-40, -90, h)] : undefined;
        him(x, 238, { nod: -0.42 * p.look + (e > 0.9 ? 0.05 : 0), lean: -0.05 * p.look, h1: hand, breath: Math.sin(now * 1.5) * 0.5 }); if (e > 0.45) { oval(x + hand[0] + 3, 238 + hand[1] - 3, 6, 6.4, '#f2a93b'); if (e > 0.93) oval(x + hand[0] - 0.6, 238 + hand[1] - 5.4, 2.6, 2.8, '#fbe0a0'); }
        cover(-520, 900, 254, 70, now);
      });
      lens(v, 0.9, () => { for (let n = 0; n < 4; n++) fly(-40 + ((n * 151 + now * 16) % 560), 60 + n * 17 + Math.sin(now + n) * 6, 0.7, now, ['#f5efe0', '#e98a6a', '#6f9fc0', '#f2c94c'][n], n); });
    },
    /** 园子中间的两棵树：左边知道善恶的树，右边生命树 */
    middle({ now, p, s }) {
      const v = cam(p, now), x = p.mx; backdrop('day', v, now, { sun: [250, 34, 16] }); lens(v, 0.75, () => { for (let n = -5; n < 9; n++) if (n !== 1 && n !== 2) ftree(n * 118 + 30, 218, 1.05, now, KIND[(n + 8) % 4]); });
      lens(v, 1, () => {
        lawn(222, now); ftree(-130, 232, 1.5, now, KIND[2]); ftree(520, 232, 1.5, now, KIND[1]); life(352, 234, now); know(104, 236, now, { sway: p.sway * 2 }); if (p.light) above(x, 236, p.light, now);
        if (p.two > 0.5) { her(x + 40, 238, { face: -1, nod: -0.16, h1: [31, -58] }); him(x, 238, { face: -1, nod: -0.2, h2: [-9, -58] }); limb([[x + 9, 180], [x + 10, 181]], '#8f5c3c', 7); } else him(x, 238, { face: -1, nod: -0.22 + p.nod * 1.4, lean: -0.03, breath: Math.sin(now * 1.4) * 0.5 });
        cover(-520, 180, 262, 40, now); cover(142, 900, 256, 77, now); 
        // 树底下的草在动
        const st = p.stir; for (let n = 0; n < 34; n++) { const gx = 72 + n * 3.8, a = Math.exp(-(((gx - 132) / 26) ** 2)) * st; const w = Math.sin(now * 11 + n * 1.3) * 7 * a + Math.sin(now * 1.2 + n) * 1.4; limb([[gx, 250], [gx + w * 0.5, 232], [gx + w, 216 - RN[n] * 9]], n % 2 ? '#7cc07f' : '#4f9a63', 2.6); }
        if (st > 0.3) fade(ramp(st, 0.3, 0.7), () => { const q = Math.sin(now * 1.5) * 4; S.serpent([[96 + q, 246], [108 + q, 238], [120 + q, 243], [132 + q, 236], [146 + q, 242], [157 + q, 240]], now, { w: 6, dir: 1, tongue: 0 }); }); for (let n = 0; n < 24; n++) { const gx = 78 + n * 4.8, a = Math.exp(-(((gx - 132) / 26) ** 2)) * st, w = Math.sin(now * 11 + n * 1.7) * 6 * a; if (st > 0.1) limb([[gx, 256], [gx + w * 0.4, 242], [gx + w, 231 - RN[n + 40] * 6]], n % 2 ? '#3d8260' : '#5aa574', 2.8); }
      });
    },
    /** 河边：捧水、叶子漂走；傍晚水里有一个人 */
    bank({ s, now, p, B }) {
      const v = cam(p, now), e = p.eve; backdrop(e > 0.5 ? 'dusk' : 'day', v, now, { sun: e > 0.5 ? [330, 120, 16] : [300, 40, 17], y: 196 }); const wy = 226, tch = p.touch;
      const group = () => { const d = p.drink, hx = 150 + 25; him(150, 216, { sit: 1, seat: 13, lean: lerp(0.62, 0.72, Math.max(d * 0.3, tch)), nod: lerp(0.42, 0.1, d), h1: d > 0.02 ? [lerp(34, 33, d), lerp(-4, -44, d)] : [lerp(24, 37, tch), lerp(-14, 7, tch)], h2: d > 0.02 ? [lerp(30, 30, d), lerp(-4, -42, d)] : [20, -12] }); shrub(142, 226, 58, 42, now, undefined, 1); };
      lens(v, 1, () => {
        lawn(204, now, e > 0.5 ? 'dusk' : 'day'); ftree(20, 212, 1.4, now, KIND[1]); ftree(330, 210, 1.35, now, KIND[3]); ftree(-120, 212, 1.5, now, KIND[0]); ftree(470, 212, 1.5, now, KIND[2]);
        box(-1600, wy, 3600, 700, e > 0.5 ? '#6f6a92' : '#4f97b4');
        if (p.mirror) { const N = 14; for (let n = 0; n < N; n++) { const y0 = wy + n * 7, off = Math.sin(n * 2.1 + now * 5) * 13 * tch + Math.sin(now * 1.4 + n) * 0.5; g.save(); g.beginPath(); g.rect(40, y0, 260, 7.4); g.clip(); g.translate(off, 2 * wy); g.scale(1, -1); group(); g.restore(); } fade(0.42 + 0.2 * tch, () => box(40, wy, 260, 110, '#6f6a92')); }
        for (let n = 0; n < 34; n++) { const x = -300 + ((RN[n] * 1000 + now * 10) % 1000), y = wy + 5 + RN[n + 40] * 70; if (p.mirror && Math.abs(x - 170) < 70) continue; limb([[x, y], [x + 18, y]], e > 0.5 ? '#c99aa0' : '#9fd0dc', 1.8); }
        poly([[-1500, 204], [-1500, 232], [60, 231], [120, 227], [190, 226], [230, 222], [270, 216], [1900, 214], [1900, 204]], e > 0.5 ? '#5f7a58' : '#6fa866'); group();
        if (tch > 0.02) for (let n = 0; n < 2; n++) { const u = (((now * 0.4 + n / 2) % 1) + 1) % 1; g.beginPath(); g.ellipse(190, 233, 22 + u * 52, 4 + u * 10, 0, 0.3 + n * 2, 3.6 + n * 2); g.strokeStyle = `rgba(246,226,206,${0.9 * (1 - u) * tch})`; g.lineWidth = 2; g.stroke(); }
        if (p.drink > 0.3) for (let n = 0; n < 5; n++) { const u = (((now * 0.9 + n / 5) % 1) + 1) % 1; oval(181 + (n % 3) * 3, lerp(177, 226, u * u), 1.5, 2.3, 'rgba(206,236,240,.95)'); }
        const lf = p.leaf; if (lf > 0.01) { const a = B.at.startsWith('一片叶子') ? cl(s / 7) : lf, fall = ramp(a, 0, 0.3), dr = ramp(a, 0.28, 1), lx = 222 + Math.sin(a * 16) * 12 * (1 - fall) + dr * 78, ly = lerp(120, 240, fall); if (fall >= 1) for (const r of [10, 17]) limb([[lx - r, ly + 3], [lx + r, ly + 3]], 'rgba(214,240,244,.7)', 1.6); leafAt(lx - 9, ly, 21, fall >= 1 ? Math.sin(now) * 0.15 : a * 9, '#f2c94c'); }
        for (const x of [-60, -30, 290, 318, 346]) for (let n = 0; n < 5; n++) limb([[x + n * 5, 240], [x + n * 5 + Math.sin(now + n) * 2, 196 - RN[n + 5] * 16]], n % 2 ? '#4f8a58' : '#78b070', 2.6);
      });
    },
    /** 从高处看：河出了园子，分成四条 */
    fork({ s, now, p }) {
      const v = cam(p, now), k = p.go; wash(['#e2c896', '#d9b983']); lens(v, 1, () => {
        box(-1600, -900, 3600, 2200, '#dcbf8b'); for (let n = 0; n < 60; n++) oval(-420 + RN[n] * 1260, -80 + RN[n + 70] * 440, 26, 7, n % 2 ? '#d2b27b' : '#e5cb9b');
        const arms = [[[188, 116], [120, 150], [20, 150], [-90, 196], [-380, 200]], [[194, 122], [160, 180], [96, 214], [70, 290], [30, 460]], [[206, 122], [240, 176], [300, 206], [330, 280], [390, 460]], [[212, 116], [280, 138], [380, 134], [470, 176], [800, 190]]];
        const run = (P, u, c, w) => { const Q = []; for (let i = 0; i < P.length - 1; i++) for (let n = 0; n < 8; n++) { const a = P[Math.max(0, i - 1)], b = P[i], e = P[i + 1], f = P[Math.min(P.length - 1, i + 2)], t = n / 8; Q.push([0, 1].map((m) => 0.5 * (2 * b[m] + (e[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * e[m] - f[m]) * t * t + (3 * b[m] - a[m] - 3 * e[m] + f[m]) * t * t * t))); } const m = Math.max(2, Math.round(Q.length * cl(u))); if (u > 0.01) limb(Q.slice(0, m), c, w); return Q[m - 1]; };
        const u = ramp(k, 0.15, 1); for (const a of arms) run(a, u, '#a9c07a', 34); limb([[200, 20], [196, 70], [200, 118]], '#a9c07a', 40);
        // 园子：一大片树冠
        for (let n = 0; n < 60; n++) { const a = n * 2.4, r = 8 + Math.sqrt(n) * 14; oval(200 + Math.cos(a) * r * 1.5, 8 + Math.sin(a) * r * 0.62, 20 + RN[n] * 8, 15 + RN[n] * 6, ['#3f8a5c', '#57a06b', '#2f6f4c'][n % 3]); }
        const main = [[186, -60], [214, -16], [190, 30], [200, 78], [200, 120]]; run(main, 1, '#4f97b4', 15); for (const a of arms) run(a, u, '#4f97b4', 12); run(main, 1, '#8cc8d8', 3); for (const a of arms) run(a, u, '#8cc8d8', 2.4);
        for (const [i, a] of arms.entries()) { const [x, y] = run(a, u * (0.86 + 0.06 * Math.sin(now * 0.6 + i)), 'rgba(0,0,0,0)', 1); if (u > 0.05 && u < 0.98) oval(x, y, 6, 6, '#d8f0f2'); }
        for (const [x, y] of [[-150, 110], [-110, 120], [520, 80], [560, 92], [240, 330], [200, 340]]) poly([[x - 26, y + 14], [x, y - 20], [x + 26, y + 14]], '#c09a68');
        const lx = 200, ly = lerp(60, 116, ramp(s, 0.4, 3)); leafAt(lx - 7, ly, 16, 0.6 + Math.sin(now) * 0.3, '#f2c94c');
      });
    },
    /** 四条河流过的地方，一路往右 */
    lands({ s, now, p }) {
      const v = cam(p, now); v.cx += p.cx > 700 ? ramp(s, 2.6, 8) * 170 : 0; sky('day', v, now, { sun: [310, 40, 16], hills: ['#b9a68c', '#a39a72'], y: 200 });
      lens(v, 1, () => {
        flat(214, '#c9b06f'); box(-300, 214, 640, 40, '#c2a565'); box(720, 214, 400, 40, '#a9b06c'); box(1120, 214, 900, 40, '#b9b56a');
        // 哈腓拉：金子、香树脂、红玛瑙
        for (const [x, k] of [[-40, 1.8], [44, 1.3], [236, 1.9]]) rock(x, 226, k, '#b08a62', '#8f6d4b'); for (let n = 0; n < 16; n++) { const x = 66 + RN[n] * 120, y = 224 + RN[n + 20] * 14, r = 2.6 + RN[n + 40] * 3.4; oval(x, y, r * 1.2, r, '#e8b23a'); oval(x - r * 0.3, y - r * 0.3, r * 0.5, r * 0.36, '#fff0b0'); if (Math.sin(now * 2.4 + n * 2) > 0.8) { limb([[x - 5, y - 2], [x + 5, y - 2]], '#fff6d0', 1); limb([[x, y - 7], [x, y + 3]], '#fff6d0', 1); } }
        ftree(172, 224, 0.95, now, { c: '#8a9a58', d: '#6f8046', e: '#a9b673' }); for (const [u, w] of [[-4, -46], [5, -30], [-3, -18]]) { oval(172 + u, 224 + w, 3, 4.6, '#f0a83c'); oval(171 + u, 222 + w, 1, 1.6, '#fff0c0'); } for (const [x, y] of [[206, 232], [218, 238], [196, 240]]) { oval(x, y, 7, 5, '#b8433a'); limb([[x - 5, y - 1], [x + 5, y - 2]], '#f3c9b8', 1.6); }
        // 古实
        poly([[380, 216], [450, 150], [500, 176], [560, 128], [650, 216]], '#8f7a68'); for (const [x, k] of [[440, 1], [640, 1.15], [716, 0.85]]) put(x, 226, k, () => { limb([[0, 0], [3, -40]], '#6b4a3a', 6); limb([[3, -36], [-22, -62]], '#6b4a3a', 3); limb([[3, -36], [28, -62]], '#6b4a3a', 3); oval(2, -68, 50, 11, '#6f8a4a'); oval(-8, -74, 32, 9, '#87a35a'); }); giraffe(520, 228, 0.86, now); elephant(588, 230, 0.7, now, { face: -1 });
        // 底格里斯
        poly([[830, 214], [850, 150], [920, 142], [950, 176], [1000, 168], [1030, 214]], '#b39372'); poly([[920, 142], [950, 176], [1000, 168], [1030, 214], [930, 214]], '#94765a'); deer(1040, 230, 0.8, now, { horn: 1, graze: 1 }); deer(1090, 230, 0.74, now, { face: -1 });
        // 幼发拉底
        for (const [x, k] of [[1180, 0.95], [1236, 1.15], [1290, 0.85], [1372, 1.1], [1450, 0.95]]) palm(x, 230, k, now);
        box(-1600, 238, 3600, 700, '#4f97b4'); limb([[-1500, 238], [1900, 238]], '#8a7a4a', 3); for (let n = 0; n < 90; n++) { const x = -300 + ((RN[n] * 2000 + now * 14) % 2000), y = 244 + RN[n + 100] * 60; limb([[x, y], [x + 18, y]], '#9fd0dc', 1.8); }
        for (let n = 0; n < 44; n++) { const x = 760 + n * 16 + RN[n] * 9; if (n % 5 > 2) continue; limb([[x, 246], [x + Math.sin(now + n) * 2, 206 - RN[n + 9] * 14]], n % 2 ? '#6f9a50' : '#8fb566', 2.6); }
        const lx = v.cx + 6, ly = 251; limb([[lx - 14, ly + 3], [lx + 15, ly + 3]], 'rgba(214,240,244,.8)', 1.6); leafAt(lx - 9, ly, 20, Math.sin(now) * 0.16, '#f2c94c');
      });
    },
    /** 干活：把歪了的小树扶直，捧水来浇 */
    work({ now, p }) {
      const v = cam(p, now), t = p.tilt, w = p.pour; backdrop('day', v, now); lens(v, 1, () => {
        lawn(216, now); trees(now, 226); poly([[190, 252], [206, 236], [244, 232], [276, 238], [290, 252]], '#7a5438'); oval(240, 240, 26, 5, w > 0.3 ? '#4f3626' : '#5f4230');
        // 小树
        put(242, 240, 1, () => { limb([[0, 0], [1, -34], [0, -66]], '#7a5a40', 4); for (const [u, h, r] of [[0, -66, -1.57], [1, -52, -0.6], [1, -52, -2.6], [1, -38, -0.4], [1, -38, -2.8], [0, -62, -0.9], [0, -62, -2.2]]) leafAt(u, h, 22, r + Math.sin(now * 1.3 + h) * 0.07, h % 4 ? '#79b985' : '#4a9466'); }, 0.75 * t);
        const hx = lerp(48 + 26 * t, 26, w), hy = lerp(-34 + 10 * t, -40, w), kx = 188; him(kx, 240, { sit: 1, seat: 18, lean: lerp(0.45, 0.3, w), nod: 0.35, h1: [lerp(46, 40, w), lerp(-24 + t * 4, -38, w)], h2: [lerp(42, 36, w), lerp(-8, -36, w)] });
        if (w > 0.05) { const X = kx + 37, Y = 208; oval(X, Y - 2, 9 * w, 3.4 * w, '#8cc8d8'); for (let n = 0; n < 12; n++) { const u = (((now * 0.8 + n / 12) % 1) + 1) % 1; oval(X + 3 + (n % 4) * 2.4 + u * 3, lerp(210, 240, u * u), 1.6, 3, `rgba(170,216,230,${0.95 * w})`); } }
        shrub(176, 258, 92, 62, now); cover(-520, 150, 262, 66, now); cover(300, 900, 262, 60, now); cover(150, 300, 284, 26, now);
      });
    },
    /** 活物一个一个走到他面前 */
    names({ now, p }) {
      const v = cam(p, now); backdrop('day', v, now, { sun: [120, 60, 17] }); lens(v, 1, () => {
        lawn(214, now); trees(now, 222); const far = (1 - p.near) * 0, go = 0;
        ftree(-40, 226, 1.5, now, KIND[1]); giraffe(424, 232, 1.05, now, { face: -1 }); elephant(312, 238, 1.02, now, { face: -1 }); camel(540, 240, 0.95, now, { face: -1 }); donkey(626, 242, 0.95, now, { face: -1 }); deer(700, 240, 0.95, now, { face: -1, horn: 1 }); sheep(236, 252, 0.95, now, '#f2ead9', -1); sheep(764, 248, 1, now, '#f2ead9', -1); sheep(800, 250, 1, now, '#8a6a52', -1);
        lion(166 - p.near * 8, 246, 1.02, now, { face: -1, nod: p.near * 0.4 });
        const q = p.palm; him(74, 238, { nod: 0.12 + q * 0.42, lean: 0.04, h1: q > 0.05 ? [lerp(30, 25, q), lerp(-58, -66, q)] : [30, -58], h2: q > 0.05 ? [20, -60] : undefined, breath: Math.sin(now * 1.4) * 0.5 });
        cover(-520, 134, 256, 72, now); cover(116, 900, 286, 24, now);
      });
      lens(v, 1, () => { for (let n = 0; n < 7; n++) fly(150 + n * 74 + Math.sin(now * 0.6 + n) * 16, 72 + (n % 3) * 17 + Math.sin(now * 1.3 + n) * 5, 0.95, now, ['#f5efe0', '#e98a6a', '#6f9fc0', '#f2c94c'][n % 4], n); perch(20, 128, 1.1, '#e98a6a', '#b85a44', 1, now); });
    },
    /** 天快黑了，活物都有伴 */
    pairs({ now, p, s }) {
      const v = cam(p, now), k = p.off; backdrop('dusk', v, now, { sun: [296, 136, 18] }); lens(v, 1, () => {
        lawn(214, now, 'dusk'); for (const [x, q, t] of TREES) ftree(x, 224, q, now, { c: '#5a7a5c', d: '#466450', e: '#7c946a', wood: '#54404a' });
        const x = lerp(196, 268, k); deer(x, 240, 1, now, { go: k > 0.02 && k < 0.97, horn: 1 }); deer(334, 240, 0.94, now, { face: -1 }); sheep(418, 244, 1, now, '#e6d6c2'); sheep(446, 246, 1, now, '#e6d6c2', -1);
        him(84, 238, { nod: 0.1, breath: Math.sin(now * 1.4) * 0.5 }); cover(-520, 146, 256, 72, now, { tone: ['#3f5f52', '#527560', '#6f8d6a'] }); cover(130, 900, 288, 24, now, { tone: ['#3f5f52', '#527560', '#6f8d6a'] });
        limb([[-60, 60], [70, 84], [176, 96], [214, 92]], '#54404a', 9); for (let n = 0; n < 16; n++) leafAt(-40 + n * 16, 66 + n * 2.2, 20, (n % 2 ? 0.8 : 2.2) - (n % 3) * 0.5, n % 2 ? '#5a7a5c' : '#7c946a'); perch(150, 92, 1.35, '#f0c078', '#c98a4a', 1, now); perch(174, 93, 1.35, '#e98a6a', '#b85a44', -1, now);
      });
    },
    /** 他睡着的夜里 */
    night({ now, p }) {
      const v = cam(p, now), r = p.rib, m = p.made, w = p.walk; backdrop('night', v, now, { sun: [330, 40, 14] }); const N = { c: '#2c5a58', d: '#22484a', e: '#3f7268', wood: '#3a3344' }, tone = ['#1f4646', '#2b5a56', '#3f7568'];
      lens(v, 1, () => {
        lawn(210, now, 'night'); for (const [x, q] of TREES) ftree(x, 220, q, now, N); const mx = 158, my = 226; above(lerp(mx - 20, 292, ramp(m, 0, 0.6)) + w * -60, 226, 0.45 + 0.4 * Math.max(r, m), now);
        him(mx, my, { sit: 1, seat: 9, lean: -1.42 + Math.sin(now * 1.2) * 0.012, nod: -0.7, h1: [-16, -14], h2: [-30, -4] }); shrub(mx + 14, 238, 72, 56, now, tone);
        const hx = lerp(292, 222, w); if (m > 0.5) { glow(hx, 176, 90, 0.5, '255,238,196'); her(hx, 236, { face: -1, step: w > 0.02 && w < 0.98 ? now * 4 : null, nod: 0.1 }); }
        if (r > 0.02 && m < 0.6) { const q = ramp(r, 0.2, 1), k = ramp(m, 0, 0.5), x = lerp(lerp(mx - 24, mx - 6, q), 292, k), y = lerp(lerp(214, 160, q), 176, k), z = 1 + k * 1.6; glow(x, y, 60 * z, 0.8 * ramp(r, 0, 0.5), '255,240,200'); put(x, y, z, () => { g.beginPath(); g.moveTo(-15, 6); g.quadraticCurveTo(0, -15, 17, 2); g.strokeStyle = '#fff6dc'; g.lineWidth = 4.6; g.lineCap = 'round'; g.stroke(); }, k * 1.4 + Math.sin(now) * 0.06); }
        if (m > 0.3 && m < 0.9) glow(292, 176, 120, 1 - Math.abs(m - 0.55) * 2.6, '255,246,220');
        cover(-520, 900, 262, 26, now, { tone }); cover(186, 900, 254, 72, now, { tone });
        for (let n = 0; n < 14; n++) { const a = 0.4 + 0.4 * Math.sin(now * 1.7 + n * 2); oval(-20 + RN[n + 12] * 440 + Math.sin(now * 0.5 + n) * 9, 130 + RN[n + 44] * 90, 1.7, 1.7, `rgba(240,240,170,${a})`); }
      });
    },
    /** 早上，花丛两边的两个人 */
    wake({ now, p }) {
      const v = cam(p, now), u = p.up, c = p.come, t = p.touch; backdrop(p.day > 0.5 ? 'day' : 'dawn', v, now, { sun: p.day > 0.5 ? [200, 40, 17] : [262, 130, 19] }); lens(v, 1, () => {
        lawn(218, now); trees(now, 230); const mx = lerp(104, 160, c), hx = lerp(300, 228, c); glow(hx, 170, 110, 0.4 * (1 - c), '255,240,200');
        const st = c > 0.02 && c < 0.97 ? now * 5 : null; him(mx, 238, { sit: lerp(1, 0, u), seat: 32, lean: lerp(-0.12, 0.04, u), nod: lerp(-0.12, 0, u), step: st, h1: t > 0.01 ? [lerp(9, 34.5, t), lerp(-42, -66, t)] : u < 0.5 ? [22, -34] : [lerp(22, 9, u), lerp(-34, -42, u)] });
        const hand = Math.max(0, 1 - c * 1.6); her(hx, 238, { face: -1, step: st, nod: 0.05, h1: t > 0.01 ? [lerp(9, 34.5, t), lerp(-42, -66, t)] : hand > 0.05 ? [lerp(9, 27, hand), lerp(-42, -76, hand)] : undefined }); if (t > 0.8) { oval(194, 172, 4.4, 4.2, '#b57c55'); limb([[191, 170], [197, 173]], '#a96f49', 4); glow(194, 172, 44, 0.4 * ramp(t, 0.8, 1), '255,232,180'); }
        cover(-520, 900, 254, 72, now);
      });
      lens(v, 1, () => { if (p.day > 0.02) for (let n = 0; n < 9; n++) fly(20 + ((n * 61 + now * 20) % 380), 74 + (n % 4) * 15 + Math.sin(now * 1.3 + n) * 5, 0.9 * ramp(p.day, 0, 0.5), now, ['#f5efe0', '#e98a6a', '#6f9fc0', '#f2c94c'][n % 4], n); });
    },
    /** 以后的事：一个年轻人离开父母的帐篷，和妻子一起走 */
    later({ now, p }) {
      const v = cam(p, now), k = p.go; sky('dusk', v, now, { sun: [330, 126, 18], hills: ['#8a6480', '#6d4d6c'] }); lens(v, 1, () => {
        flat(218, '#a87a5c'); poly([[90, 262], [240, 240], [420, 226], [1900, 222], [1900, 234], [440, 240], [270, 262], [150, 300]], '#c0946c'); tent(40, 236, 1.25, 0.8); bush(-90, 238, 1, '#7d8a5a'); bush(440, 234, 0.9, '#7d8a5a');
        person('elder', 118, 240, { h1: [24, -66 + Math.sin(now * 3) * 3] }); person('woman2', 142, 242, { h1: [15, -52], k: 0.96, nod: 0.12 });
        const x = lerp(192, 268, k), st = k > 0.02 && k < 0.985 ? now * 5.5 : null; person('woman', x + 38, 240, { k: 0.97, step: st === null ? null : st + 1, h2: [-14, -42] }); person('man', x, 240, { step: st, h1: [23, -42] });
      });
    },
    /** 两个人一起走过园子 */
    stroll({ s, now, p }) {
      const v = cam(p, now), x = lerp(40, 236, p.x); backdrop('day', v, now); lens(v, 1, () => {
        lawn(208, now); trees(now, 216); poly([[-1500, 222], [1900, 222], [1900, 244], [-1500, 244]], '#4f97b4'); for (let n = 0; n < 40; n++) { const q = -400 + ((RN[n] * 1300 + now * 14) % 1300); limb([[q, 226 + RN[n + 50] * 9], [q + 16, 226 + RN[n + 50] * 9]], '#9fd0dc', 1.6); }
        put(302, 246, 1.35, () => { limb([[0, 0], [1, -40], [0, -74]], '#7a5a40', 5); for (const [u, h, r] of [[0, -74, -1.57], [1, -60, -0.6], [1, -60, -2.6], [1, -46, -0.4], [1, -46, -2.8], [0, -70, -0.9], [0, -70, -2.2], [0, -34, -0.7], [0, -34, -2.5]]) leafAt(u, h, 24, r + Math.sin(now * 1.3 + h) * 0.07, h % 4 ? '#79b985' : '#4a9466'); });
        const st = p.x > 0.02 && p.x < 0.985 ? now * 5 : null; her(x - 40, 242, { step: st, h1: [26, -52], nod: 0.02 }); him(x, 242, { step: st === null ? null : st + 1, h2: [-14, -52], h1: p.x > 0.9 ? [lerp(8, 36, ramp(p.x, 0.9, 1)), lerp(-42, -74, ramp(p.x, 0.9, 1))] : undefined }); cover(-520, 900, 258, 72, now);
      });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
