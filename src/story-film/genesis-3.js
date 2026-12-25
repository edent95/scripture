// 《创世记》第 3 章，「讲成故事」的写法：蛇问了一句，两个人各咬了一口；听见脚步声，躲进树丛；一个指着另一个；最后穿着皮衣走到园子外面，挖开第一条沟。
// 上帝只画光（above）。没有衣服时两个人站在齐腰的花叶后面；缝了叶子以后腰上有叶子；皮衣以后是 himskin、herskin。p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const TREE = { cx: 200, cy: 140, z: 0.85, snake: 0, near: 0, up: 0, reach: 0, bite: 0, give: 0, eat: 0 };
const COURT = { cx: 200, cy: 150, z: 1, pt1: 0, pt2: 0, light: 0.7, crawl: 0, belly: 0, gap: 0, palm: 0, turn: 0, wilt: 0, lift: 0, nod: 0.25 };
const START = {
  tree: TREE, treeAsk: { ...TREE, snake: 1, near: 0.4, z: 1.3 }, treeBite: { ...TREE, snake: 1, near: 0.4, up: 1, cx: 190, cy: 136, z: 1.8 },
  orchard: { cx: 60, cy: 124, z: 1.1 },
  bare: { cx: 236, cy: 150, z: 1.5, flash: 1, apart: 0 },
  sew: { cx: 200, cy: 170, z: 1.3, tie: 0 },
  wind: { cx: 180, cy: 140, z: 0.95, lx: 620, run: 0, blow: 0.3 },
  hide: { cx: 160, cy: 170, z: 1.4, light: 0.2, hush: 0, juice: 0, out: 0 },
  court: COURT, courtHer: { ...COURT, crawl: 1 }, courtFar: { ...COURT, crawl: 1, gap: 1 }, courtEve: { ...COURT, crawl: 1, gap: 1, light: 0.25 }, clad: { ...COURT, crawl: 1, gap: 0.1, turn: 1, light: 0.6 },
  heel: { cx: 200, cy: 190, z: 1.6, go: 0 },
  soil: { cx: 200, cy: 170, z: 1.2, curse: 0, toil: 0 },
  dust: { cx: 200, cy: 150, z: 1.2, blow: 0 },
  tol: { cx: 180, cy: 140, z: 0.9, near: 0 },
  gate: { cx: 160, cy: 145, z: 1, go: 0, back: 0, guard: 0 },
  out: { cx: 200, cy: 160, z: 1, take: 0, eve: 0, dig: 0 },
  sons: { cx: 180, cy: 150, z: 1.1 },
};
export const BEATS = chain(START, [
  ['园子里只有一棵树的果子不能吃', 'tree', 6, { z: 0.72, cy: 128 }],
  ['草动了一下。来的是蛇', 'tree', 7, { snake: 1, cx: 128, cy: 176, z: 1.9 }],
  ['它开口说话了', 'tree', 6, { cx: 184, cy: 148, z: 2.3, near: 0.4 }],
  ['女人摇了摇头', 'orchard', 7, { cx: 330, z: 1.15 }],
  ['只有园子中间那棵树上的果子', 'treeAsk', 6, { cx: 172, cy: 134, z: 2.6 }],
  ['蛇靠近了一点', 'treeAsk', 6, { near: 1, cx: 196, cy: 154, z: 3 }],
  ['眼睛就会睁开', 'treeAsk', 7, { near: 0.7, cx: 206, cy: 148, z: 1.6 }],
  ['说完这一句', 'treeAsk', 5, { near: 0, cx: 142, cy: 158, z: 2.2 }],
  ['女人抬起头', 'treeAsk', 5, { up: 1, cx: 222, cy: 142, z: 2.8 }],
  ['那果子一直挂在那里', 'treeBite', 6, { cx: 184, cy: 132, z: 3.4 }],
  ['她伸出手，摘了下来', 'treeBite', 5, { reach: 1, cx: 204, cy: 146, z: 2.6 }],
  ['她咬了一口。她还站在那里', 'treeBite', 6, { bite: 1, cx: 222, cy: 150, z: 2 }],
  ['她把果子递给丈夫', 'treeBite', 7, { give: 1, eat: 1, cx: 244, cy: 156, z: 2.2 }],
  ['「两个人的眼睛就睁开了', 'bare', 5, { flash: 0, z: 1.2, cx: 226, cy: 146 }],
  ['树还是那些树，河还是那条河', 'bare', 6, { cx: 200, cy: 128, z: 0.72 }],
  ['亚当把手缩了回去', 'bare', 6, { apart: 1, cx: 238, cy: 156, z: 1.7 }],
  ['他们扯下无花果树的叶子', 'sew', 8, { tie: 1, cx: 200, cy: 176, z: 1.5 }],
  ['天凉了，起了风', 'wind', 6, { blow: 1, z: 0.8, cx: 210, cy: 130 }],
  ['风里有声音', 'wind', 7, { lx: 330, cx: 262, cy: 138, z: 1.05 }],
  ['两个人转身就跑', 'wind', 6, { run: 1, cx: 60, cy: 150, z: 1.35, lx: 360 }],
  ['腰上的叶子还在沙沙地响', 'hide', 6, { hush: 1, cx: 164, cy: 198, z: 2.7 }],
  ['「你在哪里？」', 'hide', 7, { light: 1, cx: 224, cy: 142, z: 0.85 }],
  ['果子的汁水还沾在', 'hide', 6, { juice: 1, cx: 172, cy: 180, z: 3, light: 0.7 }],
  ['他从树后面走了出来', 'hide', 7, { juice: 0, out: 1, cx: 236, cy: 150, z: 1.4, light: 1 }],
  ['谁告诉你你光着身子', 'court', 6, { z: 0.85, cy: 136, light: 1 }],
  ['亚当张了张嘴', 'court', 5, { cx: 144, cy: 146, z: 2.6, nod: 0.05 }],
  ['吃了，还是没有吃', 'court', 6, { pt1: 1, cx: 182, cy: 154, z: 1.7 }],
  ['女人看着那只手', 'court', 6, { cx: 188, cy: 164, z: 3 }],
  ['你这是做了什么事', 'court', 5, { pt1: 0.2, cx: 232, cy: 140, z: 1.8, light: 1 }],
  ['她也抬起手，指向草里', 'court', 6, { pt1: 0, pt2: 1, cx: 268, cy: 166, z: 1.6 }],
  ['上帝没有问蛇', 'court', 5, { pt2: 0.3, cx: 326, cy: 208, z: 2.5 }],
  ['上帝先对蛇说话', 'court', 7, { pt2: 0, light: 1, cx: 262, cy: 160, z: 1.15 }],
  ['蛇贴着地面，钻进草里去了', 'court', 7, { crawl: 1, cx: 400, cy: 214, z: 2.1 }],
  ['上帝要让蛇和女人为仇', 'heel', 8, { go: 1, cx: 214, cy: 206, z: 2.3 }],
  ['然后，他对女人说', 'courtHer', 6, { cx: 232, cy: 146, z: 1.6, light: 1 }],
  ['女人把手放在肚子上', 'courtHer', 5, { belly: 1, cx: 234, cy: 172, z: 2.9 }],
  ['隔着几步路', 'courtHer', 6, { gap: 1, belly: 0.4, cx: 204, cy: 142, z: 0.95, light: 0.4 }],
  ['最后轮到亚当', 'courtFar', 7, { cx: 120, cy: 140, z: 1.7, light: 1 }],
  ['亚当想起他扶直的那棵小树', 'soil', 6, { cx: 214, cy: 178, z: 1.7 }],
  ['土地要给你长出荆棘和蒺藜', 'soil', 8, { curse: 1, cx: 226, cy: 176, z: 1.25 }],
  ['你要汗流满面才有饭吃', 'soil', 8, { toil: 1, curse: 1, cx: 190, cy: 150, z: 1.05 }],
  ['亚当的指缝里还有土', 'courtFar', 6, { palm: 1, cx: 124, cy: 176, z: 3.2, light: 0.5 }],
  ['「你本是尘土', 'dust', 8, { blow: 1, z: 0.9, cy: 140 }],
  ['话说完了，园子里很静', 'courtEve', 6, { turn: 1, z: 0.9, cy: 138, nod: 0 }],
  ['他给她起了一个名字', 'courtEve', 7, { gap: 0.1, cx: 188, cy: 148, z: 1.75 }],
  ['他刚刚听见的是尘土', 'courtEve', 6, { cx: 226, cy: 146, z: 2.8 }],
  ['腰上的叶子已经蔫了', 'courtEve', 5, { wilt: 1, cx: 164, cy: 196, z: 2.9 }],
  ['耶和华上帝用皮子做了衣服', 'clad', 7, { light: 1, lift: 1, cx: 196, cy: 154, z: 1.55 }],
  ['像我们当中的一个', 'clad', 6, { light: 1, cx: 196, cy: 124, z: 0.8 }],
  ['园子中间还有另一棵树', 'tol', 8, { near: 1, cx: 250, cy: 116, z: 1.6 }],
  ['上帝把他们赶出了伊甸园', 'gate', 7, { go: 0.45, cx: 190, cy: 142, z: 0.95 }],
  ['亚当走在前面', 'gate', 7, { go: 1, back: 1, cx: 316, cy: 156, z: 1.8 }],
  ['最后一次回头', 'gate', 8, { guard: 1, cx: 138, cy: 142, z: 1 }],
  ['外面的地是硬的', 'out', 6, { z: 0.75, cy: 132 }],
  ['亚当蹲下来，拿一根树枝去撬', 'out', 7, { take: 1, cx: 196, cy: 192, z: 2.4 }],
  ['夏娃在他旁边蹲下', 'out', 6, { eve: 1, cx: 214, cy: 196, z: 1.9 }],
  ['他们挖开了第一条沟', 'out', 7, { dig: 1, cx: 210, cy: 160, z: 0.95 }],
  ['他们有了两个儿子', 'sons', 8, { z: 1.25, cx: 170, cy: 158 }],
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

const KIND = [{ fruit: '#f2a93b' }, { fruit: '#e9657a', c: '#4a9466', d: '#357a55', e: '#79b985' }, { tall: 1, c: '#5b9a58', d: '#437f49', e: '#8cc07a', fruit: '#f6d95f' }, { fruit: '#b06ac0', c: '#3a7f66', d: '#2b6553', e: '#5fa388' }];
const DUSKTREE = { c: '#5a7a5c', d: '#466450', e: '#7c946a', wood: '#54404a' }, DT = ['#3f5f52', '#527560', '#6f8d6a'];
const HIDE_CLOTH = { himskin: { ...FOLK.adam, top: '#b98d5a', cloth: '#b98d5a', shade: '#94703f', sash: '#6b4a30', edge: '#ecdcb8', gown: 1 }, herskin: { ...FOLK.eve, top: '#c9a878', cloth: '#c9a878', shade: '#a28352', sash: '#6b4a30', edge: '#efe2c4', gown: 1 } };
const ALIAS = { treeAsk: 'tree', treeBite: 'tree', courtFar: 'court', courtHer: 'court', courtEve: 'court', clad: 'court' };
const withAlias = (O) => { for (const k in ALIAS) O[k] = O[ALIAS[k]]; return O; };

const sets = (K) => {
  const { g } = K, S = edenStage(K, HIDE_CLOTH);
  const { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, above, sheep, rock, bush, ridge, wash, stars, him, her, hairOn, leafAt, cover, shrub, ftree, fruitOne, know, life, backdrop, lawn, serpent, blaze, dust, HANG } = S;
  /** 无花果叶缝成的围腰（站着的人）；wilt 蔫了多少 */
  const apron = (x, y, { k = 1, face = 1 } = {}, now, wilt = 0) => put(x, y, k, () => { const c = wilt > 0.5 ? ['#8a7a45', '#a08c52', '#6f6238'] : ['#3d7a4a', '#57985a', '#2f6440']; for (let r = 0; r < 2; r++) for (let n = 0; n < 5 - r; n++) { const u = -11 + n * 5.6 + r * 2.8, a = Math.PI / 2 - u * 0.03 + Math.sin(now * 2 + n) * 0.04; leafAt(u, -48 + (1 - r) * 5, 30 - r * 6, a, c[(n + r) % 3]); leafAt(u, -46 + (1 - r) * 5, 17, a + 0.6, c[(n + r + 1) % 3]); leafAt(u, -46 + (1 - r) * 5, 17, a - 0.6, c[(n + r + 1) % 3]); } limb([[-11, -48], [11, -48]], '#c9a56a', 2.6); }, 0, face);
  const himL = (x, y, o, now, w) => { him(x, y, o); apron(x, y, o, now, w); if (o.h1 && o.h1[1] > -58) armOver(x, y, o, '#a96f49'); };
  const herL = (x, y, o, now, w) => { her(x, y, o); apron(x, y, o, now, w); if (o.h1 && o.h1[1] > -58) armOver(x, y, o, '#b57c55'); };
  /** 叶子盖住了前面那只手时，把手再画一次 */
  const armOver = (x, y, o, c) => put(x, y, o.k ?? 1, () => { const lean = o.lean ?? 0, sx = Math.sin(lean) * 35 + 5, sy = -47 - Math.cos(lean) * 35 + 5, dx = o.h1[0] - sx, dy = o.h1[1] - sy, d = cl(Math.hypot(dx, dy), 2, 39.8), t = Math.atan2(dy, dx), u = t + Math.acos(cl(d / 40, -1, 1)); limb([[sx + Math.cos(u) * 20, sy + Math.sin(u) * 20], [sx + Math.cos(t) * d, sy + Math.sin(t) * d]], c, 7); oval(sx + Math.cos(t) * d, sy + Math.sin(t) * d, 4, 4, c); }, 0, o.face ?? 1);
  const skinHim = (x, y, o) => person('himskin', x, y, o);
  const skinHer = (x, y, o) => { person('herskin', x, y, o); hairOn(x, y, o ?? {}, 0); };
  const spine = (A, B, u, now, amp = 1) => A.map((a, i) => [lerp(a[0], B[i][0], u) + Math.sin(now * 1.6 + i * 1.3) * 1.6 * amp, lerp(a[1], B[i][1], u) + Math.cos(now * 1.4 + i) * 1 * amp]);
  const blown = (now, a, c = ['#c9a24a', '#a8b55a', '#d98a4a']) => { for (let n = 0; n < 30; n++) { const u = (((RN[n] + now * (0.1 + RN[n + 30] * 0.08)) % 1) + 1) % 1, x = 760 - u * 1150, y = 30 + RN[n + 60] * 190 + Math.sin(now * 2 + n) * 13; fade(a * Math.sin(u * Math.PI), () => leafAt(x, y, 13, now * 3 + n, c[n % 3])); } };
  const thorn = (x, y, k, u, now, o = 0) => { if (u <= 0.01) return; put(x, y, k, () => { const H = 74 * u, w = Math.sin(now + o) * 2 * u; const P = [[0, 0], [6 * u, -H * 0.35], [-4 * u + w, -H * 0.7], [9 * u + w, -H]]; limb(P, '#5c4a34', 4.4); limb([P[1], [30 * u, -H * 0.62], [42 * u, -H * 0.5]], '#5c4a34', 3.2); limb([P[2], [-26 * u + w, -H * 0.86], [-38 * u + w, -H * 0.7]], '#5c4a34', 3.2); for (const [a, b] of [[P[0], P[1]], [P[1], P[2]], [P[2], P[3]], [P[1], [30 * u, -H * 0.62]], [P[2], [-26 * u + w, -H * 0.86]]]) for (const t of [0.3, 0.7]) { const px = lerp(a[0], b[0], t), py = lerp(a[1], b[1], t); limb([[px, py], [px + 8 * u, py - 5 * u]], '#8a6f4a', 1.7); limb([[px, py], [px - 8 * u, py - 4 * u]], '#8a6f4a', 1.7); } }); };
  const thistle = (x, y, k, u, now, o = 0) => { if (u <= 0.01) return; put(x, y, k * u, () => { limb([[0, 0], [2, -30], [Math.sin(now + o) * 2, -52]], '#6f7a4a', 3); for (const [h, d] of [[-10, 1], [-18, -1], [-28, 1], [-36, -1]]) poly([[0, h], [d * 13, h - 9], [d * 9, h - 2], [d * 19, h + 1], [d * 9, h + 4], [0, h + 5]], '#7f8a55'); oval(Math.sin(now + o) * 2, -55, 6.4, 6, '#6f7a4a'); for (let n = -3; n <= 3; n++) limb([[Math.sin(now + o) * 2, -58], [n * 3 + Math.sin(now + o) * 2, -69 + Math.abs(n)]], '#a86a9a', 2); }); };
  /** 一双光的翅膀，没有身体 */
  const wings = (x, y, k, now, a) => fade(a, () => { glow(x, y, 110 * k, 0.6, '255,232,170'); put(x, y, k, () => { const fl = Math.sin(now * 1.1) * 4, E = (q) => [4 + 62 * q, 10 - 74 * Math.sin(q * 1.9) - fl * q]; for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const q = (n + 0.5) / 9, [ex, ey] = E(q), t = 1.5 - q * 1.25, len = (34 + 38 * q) * (1 - r * 0.3); leafAt(e * ex, ey, len, e > 0 ? t : Math.PI - t, ['#eec274', '#f7dc9c', '#fff3d2'][r]); } for (const e of [-1, 1]) limb(Array.from({ length: 10 }, (_, n) => { const [ex, ey] = E(n / 9); return [e * ex, ey]; }), '#fff8e2', 6); }); });
  const sword = (x, y, now, a) => fade(a, () => { glow(x, y, 120, 0.8, '255,140,60'); const t = now * 1.5; for (let m = 6; m >= 0; m--) fade(m ? 0.13 : 1, () => put(x, y, 1.35, () => { const f = Math.sin(now * 11) * 2; for (const [c, w, l] of [['#e8602c', 12, 74], ['#f59a3a', 8, 66], ['#ffe19a', 4, 56]]) { g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 1.2 + f, -l * 0.5, f, -l); g.quadraticCurveTo(w * 1.3 + f, -l * 0.45, w, 0); g.closePath(); g.fillStyle = c; g.fill(); } limb([[-13, 2], [13, 2]], '#ffe9b8', 4); limb([[0, 3], [0, 17]], '#d9a04a', 5); }, t - m * 0.16)); });

  return withAlias({
    /** 园子中间那棵树：蛇从草里上了树，女人在枝子下面，丈夫在她旁边 */
    tree({ now, p, B }) {
      const v = cam(p, now), sn = p.snake; backdrop('day', v, now, { sun: [290, 34, 16] }); lens(v, 0.75, () => { for (let n = -5; n < 9; n++) if (n !== 1) ftree(n * 118 + 30, 218, 1.05, now, KIND[(n + 8) % 4]); });
      lens(v, 1, () => {
        lawn(222, now); ftree(-130, 232, 1.5, now, KIND[2]); ftree(560, 232, 1.5, now, KIND[1]); life(420, 234, now, 0.8);
        const got = p.reach > 0.75; know(104, 236, now, { skip: got ? 2 : -1, sway: 0.5 });
        const low = [[36, 262], [52, 252], [68, 258], [82, 248], [98, 256], [112, 247], [126, 253], [140, 244], [154, 236]], q = p.near, high = [[84, 214], [120, 200], [90, 180], [122, 160], [94, 142], [122, 124], [150, 136], [lerp(150, 164, q), lerp(158, 168, q)], [lerp(166, 190, q), lerp(152, 158, q)]];
        serpent(spine(low, high, ramp(sn, 0.1, 0.95), now), now, { w: 9, dir: 1 });
        const G = p.give, turn = G > 0.35, r = p.reach, b = p.bite, e = ramp(p.eat, 0.6, 1);
        const hh = turn ? [lerp(17, 27, ramp(G, 0.35, 0.6)), lerp(-90, -66, ramp(G, 0.35, 0.6))] : r > 0.01 ? [lerp(lerp(8, 28, r), 17, b), lerp(lerp(-42, -99, r), -89, b)] : undefined;
        const mh = G > 0.55 ? [lerp(23, 17, e), lerp(-66, -89, e)] : undefined;
        him(272, 238, { face: -1, nod: turn ? 0.02 : -0.1, h1: mh, breath: Math.sin(now * 1.3) * 0.5 });
        her(222, 238, { face: turn ? 1 : -1, nod: turn ? 0.04 : lerp(0.02, -0.26, p.up) * (1 - b), h1: hh, breath: Math.sin(now * 1.5) * 0.5 });
        if (got) { const inHis = G > 0.62, fx = inHis ? 272 - mh[0] - 4 : 222 + (turn ? 1 : -1) * (hh[0] + 3), fy = 238 + (inHis ? mh[1] : hh[1]) - 3; if (r > 0.75) { fruitOne(fx, fy, 8, 0.2); if (b > 0.9 || G > 0) oval(fx + (inHis ? 4 : turn ? -5 : 5), fy - 4, 3.2, 3.6, '#fbe3b4'); } }
        cover(-520, 176, 262, 38, now); cover(142, 900, 256, 79, now);
        if (sn < 0.98) for (let n = 0; n < 26; n++) { const gx = 34 + n * 5, w = Math.sin(now * 10 + n * 1.7) * 6 * (1 - sn); limb([[gx, 262], [gx + w * 0.4, 246], [gx + w, 232 - RN[n + 40] * 6]], n % 2 ? '#3d8260' : '#5aa574', 2.8); }
      });
    },
    /** 别的树，都可以吃 */
    orchard({ now, p }) {
      const v = cam(p, now); backdrop('day', v, now, { sun: [240, 40, 17] }); lens(v, 0.75, () => { for (let n = -4; n < 11; n++) ftree(n * 104, 218, 1, now, KIND[(n + 9) % 4]); }); lens(v, 1, () => { lawn(222, now); for (let n = -4; n < 9; n++) ftree(n * 104 - 10, 236, 1.55 + RN[n + 9] * 0.25, now, KIND[(n + 8) % 4]); cover(-520, 900, 268, 40, now); });
    },
    /** 眼睛睁开了：一片亮过去，两个人各退一步 */
    bare({ now, p }) {
      const v = cam(p, now), a = p.apart; backdrop('day', v, now, { sun: [120, 40, 17] }); lens(v, 0.75, () => { for (let n = -5; n < 9; n++) ftree(n * 118 + 30, 218, 1.05, now, KIND[(n + 8) % 4]); });
      lens(v, 1, () => {
        lawn(208, now); know(60, 224, now, { skip: 2 }); ftree(400, 224, 1.5, now, KIND[0]); ftree(520, 226, 1.5, now, KIND[3]); ftree(-120, 226, 1.5, now, KIND[1]); poly([[-1500, 226], [1900, 226], [1900, 244], [-1500, 244]], '#4f97b4'); for (let n = 0; n < 40; n++) { const q = -400 + ((RN[n] * 1300 + now * 14) % 1300); limb([[q, 229 + RN[n + 50] * 8], [q + 16, 229 + RN[n + 50] * 8]], '#9fd0dc', 1.6); }
        const hx = lerp(212, 190, a), mx = lerp(262, 288, a), st = a > 0.03 && a < 0.96 ? now * 5 : null;
        him(mx, 240, { face: -1, step: st, lean: -0.12 * a, nod: lerp(0, 0.34, a), h1: [lerp(24, 7, a), lerp(-60, -52, a)], h2: [lerp(-4, 4, a), -44] }); her(hx, 240, { face: 1, step: st, lean: 0.14 * a, nod: lerp(0, 0.42, a), h1: a > 0.3 ? [16, -64] : [lerp(24, 16, a), -60] });
        cover(-520, 900, 256, 72, now); if (a > 0.02) shrub(hx + 4, 262 + (1 - a) * 60, 96, 84, now);
      });
      if (p.flash > 0.01) { g.fillStyle = `rgba(255,252,240,${0.92 * p.flash})`; g.fillRect(-1500, -900, 3600, 2300); }
    },
    /** 背对背，缝无花果叶 */
    sew({ now, p }) {
      const v = cam(p, now); backdrop('day', v, now, { sun: [330, 90, 17] }); lens(v, 1, () => {
        lawn(214, now); ftree(-60, 224, 1.6, now, KIND[1]); ftree(480, 226, 1.6, now, KIND[3]);
        // 无花果树
        poly([[178, 236], [190, 150], [184, 60], [216, 60], [210, 150], [226, 236]], '#8c7866'); limb([[196, 120], [120, 84]], '#8c7866', 10); limb([[204, 112], [290, 78]], '#8c7866', 10); for (let n = 0; n < 40; n++) { const a = RN[n] * TAU, r = 30 + RN[n + 40] * 92, x = 202 + Math.cos(a) * r * 1.2, y = 58 + Math.sin(a) * r * 0.42; for (const q of [-0.7, 0, 0.7]) leafAt(x, y, 27, Math.PI / 2 + q + Math.sin(now + n) * 0.06, n % 2 ? '#3d7a4a' : '#57985a'); }
        const t = Math.sin(now * 2.4), o = (h, m) => ({ sit: 1, seat: 18, lean: 0.24, nod: 0.36, h1: h, h2: m });
        him(148, 240, { face: -1, ...o([31 + t * 3, -46 + t * 4], [24, -40]) }); her(256, 240, { face: 1, ...o([31 - t * 3, -46 - t * 4], [24, -40]) });
        cover(-520, 900, 266, 36, now); shrub(150, 262, 74, 48, now); shrub(254, 262, 74, 48, now);
        for (const [x, d] of [[118, -1], [286, 1]]) { for (let n = 0; n < 5; n++) { const lx = x + d * (n * 9 - 8), ly = 203 + Math.abs(n - 1) * 3.4; if (n / 5 > p.tie * 1.3 + 0.2) break; for (const q of [-0.6, 0, 0.6]) leafAt(lx, ly, 21, Math.PI / 2 + q, n % 2 ? '#3d7a4a' : '#6cab66'); } limb([[x - d * 10, 203], [x + d * 10, 201], [x + d * 30, 210]], '#ead9a8', 1.6); }
      });
    },
    /** 天凉起风，光从树中间走过来 */
    wind({ now, p }) {
      const v = cam(p, now), r = p.run, w = p.blow; backdrop('dusk', v, now, { sun: [360, 130, 17] }); lens(v, 0.75, () => { for (let n = -5; n < 10; n++) ftree(n * 118 + 30, 216, 1.05, now * (1 + w), DUSKTREE); });
      lens(v, 1, () => {
        lawn(218, now, 'dusk'); above(p.lx, 226, 1, now, '255,232,180'); for (const [x, k] of [[-290, 1.6], [-170, 1.5], [-60, 1.7], [330, 1.5], [450, 1.7], [590, 1.6]]) ftree(x + Math.sin(now * 2) * 1.5 * w, 230, k, now * (1 + w), DUSKTREE);
        const x = lerp(196, 48, r), st = r > 0.02 && r < 0.985 ? now * 9 : null, f = r > 0.02 ? -1 : 1, le = st === null ? 0 : 0.22;
        himL(x, 240, { face: f, step: st, lean: le, nod: r > 0.02 ? 0 : -0.08, h1: r > 0.02 ? [26, -58] : undefined }, now); herL(x + (r > 0.02 ? 44 : -44), 240, { face: f, step: st === null ? null : st + 1, lean: le, h1: r > 0.02 ? [25, -56] : [12, -62] }, now);
        cover(-520, 900, 258, 42 + 4 * w, now, { tone: DT, wind: 1 + w * 2 });
      }); blown(now, 0.35 + 0.65 * w);
    },
    /** 躲在大树后面；光在树的那一边 */
    hide({ now, p }) {
      const v = cam(p, now), L0 = p.light, o = p.out; backdrop('dusk', v, now, { sun: null, dark: 0.32 }); lens(v, 0.75, () => { for (let n = -5; n < 9; n++) ftree(n * 118 + 30, 216, 1.1, now, { ...DUSKTREE, c: '#46645a', d: '#38524c', e: '#5a7a64' }); });
      lens(v, 1, () => {
        flat(220, '#3d5648'); above(344, 236, L0, now, '255,236,190'); glow(330, 200, 150, 0.4 * L0, '255,226,170'); ftree(460, 232, 1.7, now, DUSKTREE); ftree(-40, 232, 1.8, now, DUSKTREE);
        const mx = lerp(154, 272, ramp(o, 0.25, 1)), st = o > 0.27 && o < 0.98 ? now * 4 : null, si = 1 - ramp(o, 0, 0.3), h = p.hush, j = p.juice;
        her(98, 240, { sit: 1, seat: 20, lean: 0.3, nod: 0.16, h1: [20, -66] });
        const hand = si >= 0.5 ? (j > 0.02 ? [lerp(24, 30, j), lerp(-20, -52, j)] : [lerp(28, 13, h), lerp(-50, -25, h)]) : undefined, mo = { sit: si, seat: 20, lean: lerp(0.02, 0.28, si), nod: lerp(0.2, 0.1 + j * 0.34, si), h1: hand, step: st };
        him(mx, 240, mo); if (si < 0.5) apron(mx, 240, {}, now); else { for (let n = 0; n < 8; n++) leafAt(mx - 17 + n * 6, 211 + n * 0.8, 23, 1.4 - n * 0.1 + Math.sin(now * (h > 0.5 ? 1 : 12) + n) * 0.08 * (1.4 - h), ['#3d7a4a', '#57985a', '#2f6440'][n % 3]); if (h > 0.3 || j > 0.02) { const q = j > 0.02 ? hand : [13, -26]; if (j < 0.02) { limb([[mx + 14, 196], [mx + 24, 206], [mx + q[0], 240 + q[1]]], '#a96f49', 7); oval(mx + q[0], 240 + q[1], 4.6, 4.4, '#a96f49'); } } }
        if (hand && j > 0.3) { const X = mx + hand[0], Y = 240 + hand[1]; oval(X + 1, Y - 1.5, 3.2, 2.2, '#b8486a'); for (const [a, b] of [[-3, 3], [3, 4]]) oval(X + a, Y + b, 1.3, 2, '#d9566f'); const u = (((now * 0.5) % 1) + 1) % 1; oval(X + 1, Y + 5 + u * 20, 1.3, 2, `rgba(217,86,111,${1 - u})`); }
        // 挡在前面的大树
        const tx = 212; poly([[tx - 34, 262], [tx - 20, 180], [tx - 24, -120], [tx + 24, -120], [tx + 20, 180], [tx + 38, 262]], '#4a3a42'); poly([[tx + 6, 262], [tx + 8, 180], [tx + 10, -120], [tx + 24, -120], [tx + 20, 180], [tx + 38, 262]], L0 > 0.5 ? '#8a6a56' : '#5c4850'); for (const [a, b] of [[-10, 60], [-4, 130], [-14, 190]]) limb([[tx + a, b], [tx + a + 3, b + 34]], '#3a2c36', 2);
        if (o > 0.5) { him(mx, 240, mo); apron(mx, 240, {}, now); }
        cover(-520, 194, 262, 52, now, { tone: ['#2c473f', '#3b5b4e', '#527560'], fl: 0.5 }); cover(170, 900, 264, 32, now, { tone: DT, fl: 0.7 });
        for (let n = 0; n < 12; n++) leafAt(-10 + n * 12, 84 + (n % 3) * 13, 34, 1.1 + (n % 4) * 0.3 + Math.sin(now + n) * 0.05, n % 2 ? '#2c473f' : '#3b5b4e');
      });
    },
    /** 光底下：那人、女人、草里的蛇 */
    court({ s, now, p, B }) {
      const clad = B.set === 'clad', v = cam(p, now), G = p.gap; backdrop('dusk', v, now, { sun: [60, 130, 17] }); lens(v, 0.75, () => { for (let n = -5; n < 9; n++) ftree(n * 118 + 30, 216, 1.08, now, DUSKTREE); });
      lens(v, 1, () => {
        lawn(218, now, 'dusk'); ftree(-90, 230, 1.6, now, DUSKTREE); ftree(470, 230, 1.6, now, DUSKTREE); above(196, 236, p.light, now, '255,238,196');
        const mx = lerp(146, 112, G), hx = lerp(228, 276, G), stp = 0, w = p.wilt, a = p.pt1, b = p.pt2, m = p.palm, y = p.belly;
        const mo = { face: 1, nod: m > 0.02 ? 0.4 : p.turn > 0.5 ? 0.04 : lerp(p.nod, 0, a), h1: m > 0.02 ? [lerp(8, 27, m), lerp(-42, -58, m)] : a > 0.02 ? [lerp(8, 42, a), lerp(-42, -78, a)] : clad ? [lerp(8, 26, p.lift), lerp(-42, -60, p.lift)] : undefined, h2: m > 0.02 ? [22, -54] : undefined, breath: Math.sin(now * 1.4) * 0.6 };
        const right = b > 0.02, wo = { face: right ? 1 : -1, nod: p.turn > 0.5 ? 0.02 : right ? 0.06 : lerp(p.nod, 0.4, y), h1: right ? [lerp(8, 39, b), lerp(-42, -56, b)] : y > 0.02 ? [12, -50] : clad ? [15, -72] : undefined, breath: Math.sin(now * 1.6) * 0.6 };
        if (clad) { skinHim(mx, 240, mo); skinHer(hx, 240, wo); } else { himL(mx, 240, mo, now, w); herL(hx, 240, wo, now, w); }
        if (m > 0.4) { const X = mx + 27, Y = 180; oval(X, Y - 1, 5, 2.6, '#6b4630'); for (let n = 0; n < 7; n++) { const u = (((now * 0.6 + n / 7) % 1) + 1) % 1; oval(X - 2 + (n % 3) * 2.4, Y + 3 + u * 40, 1.3, 1.6, `rgba(120,82,54,${1 - u})`); } }
        if (w > 0.4) for (let n = 0; n < 8; n++) { const u = (((now * 0.3 + n / 8) % 1) + 1) % 1; fade(1 - u, () => leafAt((n % 2 ? mx : hx) - 10 + n * 3, 214 + u * 30, 9, now + n, '#a08c52')); }
        // 蛇：先抬着头，后来贴着地面走远
        const c = p.crawl; if (c < 0.98 || B.at.startsWith('蛇贴着')) { const t = c * 62, up = 1 - ramp(c, 0, 0.3), wv = (i) => Math.sin(now * 5 * (c > 0.02 ? 1 : 0.2) + i * 1.4) * 5; const P = []; for (let i = 0; i < 8; i++) P.push([300 + i * 11 + t, 246 + wv(i) * 0.5]); P.push([lerp(392, 350, up) + t, lerp(245, 226, up)], [lerp(403, 344, up) + t, lerp(245, 208, up)], [lerp(414, 336, up) + t, lerp(244, 200, up)]); serpent(P, now, { w: 8, dir: up > 0.5 ? -1 : 1 }); }
        cover(-520, 300, 268, 30, now, { tone: DT, fl: 0.7 }); cover(270, 900, 276, 24, now, { tone: DT, fl: 0.6 });
      });
    },
    /** 往后的人和草里的蛇 */
    heel({ now, p }) {
      const v = cam(p, now), x = lerp(120, 208, p.go), st = p.go < 0.985 && p.go > 0.02 ? now * 5 : null; sky('dusk', v, now, { sun: [310, 110, 18], hills: ['#8a6a70', '#6f5a5a'] }); lens(v, 1, () => {
        flat(218, '#a5835a'); for (let n = 0; n < 30; n++) oval(-240 + RN[n] * 960, 226 + RN[n + 40] * 60, 10, 2.4, '#917048'); rock(330, 236, 1, '#8f7a68', '#73604f'); limb([[x + 32, 160], [x + 40, 246]], '#6b4a30', 3.6); person('man', x, 244, { step: st, h1: [32, -58], nod: 0.36, lean: 0.08 });
        const P = []; for (let i = 0; i < 9; i++) P.push([x - 118 + i * 10, 256 + Math.sin(now * 5 + i * 1.5) * 4]); P.push([x - 28, 250], [x - 19, 245]); serpent(P, now, { w: 7.4, dir: 1 });
        for (let n = 0; n < 60; n++) { const q = -200 + n * 13 + RN[n] * 8; limb([[q, 280], [q + Math.sin(now * 1.3 + n) * 3, 262 - RN[n + 9] * 12]], n % 2 ? '#8a8a4a' : '#b0a55c', 2.4); }
      });
    },
    /** 那棵小树；后来的荆棘；后来的汗 */
    soil({ now, p }) {
      const v = cam(p, now), c = p.curse, t = p.toil; if (c < 0.5) backdrop('day', v, now); else sky(t > 0.5 ? 'noon' : 'dusk', v, now, { sun: t > 0.5 ? [250, 34, 22] : [320, 120, 17], hills: ['#a98f74', '#927657'] }); 
      lens(v, 1, () => {
        if (c < 0.5) { lawn(216, now); ftree(20, 226, 1.4, now, KIND[1]); ftree(400, 226, 1.5, now, KIND[0]); poly([[176, 256], [196, 238], [244, 233], [286, 239], [302, 256]], '#7a5438'); } else { flat(216, '#b08a5c'); for (let n = 0; n < 40; n++) { const x = -300 + RN[n] * 1000, y = 226 + RN[n + 90] * 70; limb([[x, y], [x + 13, y + 3], [x + 21, y - 2]], '#8a6540', 1.7); } }
        const k = 1 - ramp(c, 0, 0.5) * 0.42; put(242, 242, 1.25, () => { limb([[0, 0], [1, -40], [0, -74]], c > 0.5 ? '#7a6a50' : '#7a5a40', 4.4); for (const [u, h, r] of [[0, -74, -1.57], [1, -60, -0.6], [1, -60, -2.6], [1, -46, -0.4], [1, -46, -2.8], [0, -70, -0.9], [0, -70, -2.2]]) leafAt(u, h, 23 * k, r + (1 - k) * (r < -1.57 ? -0.9 : 0.9) + Math.sin(now * 1.3 + h) * 0.07, c > 0.5 ? '#a08c52' : h % 4 ? '#79b985' : '#4a9466'); });
        if (c < 0.5) { him(186, 242, { sit: 1, seat: 18, lean: 0.3, nod: 0.35, h1: [40, -38], h2: [36, -36] }); oval(223, 210, 9, 3.4, '#8cc8d8'); for (let n = 0; n < 12; n++) { const u = (((now * 0.8 + n / 12) % 1) + 1) % 1; oval(226 + (n % 4) * 2.4 + u * 3, lerp(212, 242, u * u), 1.6, 3, 'rgba(170,216,230,.95)'); } shrub(176, 262, 92, 62, now); cover(-520, 150, 266, 60, now); cover(300, 900, 266, 50, now); }
        const q = ramp(c, 0.4, 1); if (q > 0) for (const [x, y, z, o] of [[286, 246, 1.15, 0], [206, 252, 0.95, 0.1], [330, 240, 0.9, 0.2], [-30, 244, 1.1, 0.1], [410, 250, 1.2, 0.15], [-120, 250, 1.2, 0.2], [500, 244, 1, 0.1], [60, 238, 0.7, 0.25]]) { const u = ramp(q, o, o + 0.7); if (t > 0.3 && x > 90 && x < 260) continue; thorn(x, y, z, u, now, x); thistle(x + 32, y + 6, z * 0.95, u, now, x); }
        if (t > 0.3) { const h = Math.sin(now * 2.2), hx = lerp(30, 36, (h + 1) / 2), hy = lerp(-66, -50, (h + 1) / 2); limb([[150 + hx - 13, 246 + hy - 20], [150 + hx + 33, 246 + hy + 50]], '#6b4a30', 4.4); skinHim(150, 246, { lean: 0.34 + h * 0.08, nod: 0.24, h1: [hx, hy], h2: [hx - 8, hy - 12] }); for (let n = 0; n < 6; n++) { const u = (((now * 0.9 + n / 6) % 1) + 1) % 1; oval(176 + (n % 3) * 7 + u * 5, 150 + u * 90, 1.8, 3, `rgba(220,240,244,${0.95 * (1 - u)})`); } poly([[176, 256], [196, 246], [226, 250], [236, 262]], '#7a5438'); }
      });
    },
    /** 尘土：一个人站在空地上，风把手里的土吹回地上 */
    dust({ now, p }) {
      const v = cam(p, now), b = p.blow; sky('dusk', v, now, { sun: [120, 126, 17], hills: ['#94705e', '#7d5c4a'] }); lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 240], [40, 238], [150, 222], [240, 222], [360, 240], [1900, 238], [1900, 900]], '#8c6547'); for (let n = 0; n < 40; n++) oval(-240 + RN[n] * 900, 244 + RN[n + 40] * 46, 9, 2.2, '#77543a');
        himL(192, 224, { nod: 0.3, h1: [36, -66] }, now, 0);
        for (let n = 0; n < 70; n++) { const u = (((now * 0.22 + RN[n]) % 1) + 1) % 1, x = 230 + u * (150 + RN[n + 70] * 120), y = 160 + u * u * 84 + Math.sin(now * 2 + n) * 7 * u - RN[n + 140] * 16 * u; if (RN[n + 200] < 0.25 + b) oval(x, y, 1.9, 1.7, `rgba(224,180,128,${0.95 * Math.sin(Math.PI * Math.min(1, u * 1.05 + 0.02))})`); }
        poly([[-1500, 900], [-1500, 262], [100, 266], [300, 262], [1900, 264], [1900, 900]], '#77543a'); S.dust(236, now, 0.2 * b, '224,180,128');
      });
    },
    /** 生命树 */
    tol({ now, p }) {
      const v = cam(p, now); backdrop('dusk', v, now, { sun: [40, 130, 17] }); lens(v, 0.75, () => { for (let n = -5; n < 9; n++) ftree(n * 118 + 30, 216, 1.05, now, DUSKTREE); }); lens(v, 1, () => {
        lawn(218, now, 'dusk'); ftree(-100, 230, 1.6, now, DUSKTREE); ftree(500, 230, 1.6, now, DUSKTREE); life(270, 236, now, 1.6); skinHer(74, 242, { nod: -0.1, k: 0.98 }); skinHim(118, 242, { nod: -0.18 }); cover(-520, 900, 272, 30, now, { tone: DT, fl: 0.7 });
      });
    },
    /** 园子东边的出口：左边是园子，右边是荒地 */
    gate({ now, p }) {
      const v = cam(p, now), u = p.go, G = p.guard; sky('dusk', v, now, { sun: [360, 132, 17], hills: ['#94705e', '#7d5c4a'] }); lens(v, 1, () => {
        flat(220, '#a07a56'); poly([[-1500, 900], [-1500, 214], [90, 218], [150, 240], [170, 262], [150, 900]], '#6f8d5e'); for (let n = 0; n < 26; n++) { const x = 190 + RN[n] * 620, y = 230 + RN[n + 90] * 60; limb([[x, y], [x + 13, y + 3], [x + 21, y - 2]], '#7f5b3c', 1.7); }
        for (let n = 0; n < 9; n++) ftree(-430 + n * 58, 222, 1.7, now, n % 3 ? DUSKTREE : { ...DUSKTREE, fruit: '#c98a4a' }); glow(78, 170, 130, 0.75, '255,232,170'); ftree(20, 236, 1.9, now, DUSKTREE); ftree(150, 226, 1.35, now, DUSKTREE);
        rock(420, 240, 1.1, '#8f7a68', '#73604f'); rock(560, 236, 0.9, '#8f7a68', '#73604f'); bush(480, 240, 0.7, '#8a8a5a');
        if (G > 0.01) { wings(14, 166, 0.95, now, ramp(G, 0.05, 0.5)); wings(212, 166, 0.95, now, ramp(G, 0.2, 0.7)); sword(114, 172, now, ramp(G, 0.45, 0.95)); }
        const x = lerp(92, 354, u), st = u > 0.01 && u < 0.985 ? now * 5 : null, b = p.back > 0.5;
        skinHim(x, 244, { step: st, nod: 0.24, lean: 0.06 }); skinHer(x - 52, 244, { step: st === null ? null : st + 1, face: b && u > 0.9 ? -1 : 1, nod: b ? -0.04 : 0.24, h1: b ? [14, -66] : undefined });
        cover(-520, 60, 270, 34, now, { tone: DT, fl: 0.7 });
      });
    },
    /** 园子外面的地 */
    out({ now, p }) {
      const v = cam(p, now), t = p.take, e = p.eve, d = p.dig; sky('dusk', v, now, { sun: [340, 138 + d * 14, 18], hills: ['#94705e', '#7d5c4a'] });
      lens(v, 0.5, () => { glow(-40, 176, 90, 0.7, '255,190,110'); for (let n = 0; n < 7; n++) oval(-120 + n * 24, 192, 20, 17, n % 2 ? '#4f6a54' : '#5f7a58'); put(-40, 172, 0.42, () => { }, 0); poly([[-43, 172], [-40 + Math.sin(now * 3) * 9, 146], [-37, 172]], '#ffd58a'); });
      lens(v, 1, () => {
        flat(212, '#a37c56'); for (let n = 0; n < 60; n++) { const x = -360 + RN[n] * 1140, y = 218 + RN[n + 90] * 84; limb([[x, y], [x + 13, y + 3], [x + 21, y - 2]], '#80593c', 1.7); } rock(60, 234, 1, '#8f7a68', '#73604f'); rock(400, 230, 1.2, '#8f7a68', '#73604f'); thorn(456, 240, 0.7, 1, now, 2); thistle(30, 246, 0.7, 1, now, 1); rock(-120, 240, 1.4, '#8f7a68', '#73604f');
        if (d > 0.01) { const w = 210 * d; poly([[196 - w, 262], [196 - w + 10, 250], [196 + w, 248], [196 + w + 12, 262]], '#6b4630'); poly([[196 - w, 250], [196 + w, 247], [196 + w, 252], [196 - w, 255]], '#8f6746'); for (let n = 0; n < 24; n++) { const x = 196 - w + (n / 24) * w * 2; oval(x, 249 + (n % 3), 6, 3.4, n % 2 ? '#8a6040' : '#a37a52'); } }
        const wk = Math.sin(now * 3) * 3 * d; skinHim(168, 246, { sit: t, seat: 15, lean: 0.1 + 0.36 * t, nod: 0.2 + 0.16 * t, h1: t > 0.02 ? [lerp(8, 38 + wk, t), lerp(-42, lerp(-22 + Math.sin(now * 2.6) * 3, -5, Math.max(e, d)), t)] : undefined, h2: t > 0.02 ? [lerp(-4, 30 - wk, t), lerp(-40, -5, t)] : undefined });
        if (t > 0.6 && e < 0.5) { const q = Math.sin(now * 2.6) * 3; limb([[196, 204 + q * 1.6], [206, 224 + q], [216, 249]], '#5f4029', 4); for (let n = 0; n < 3; n++) limb([[216, 248], [226 + n * 7, 246 + n * 3 - 3]], '#5b3c28', 1.6); } if (t > 0.6) oval(208, 247, 20, 4.4, '#7a5438');
        const ex = lerp(330, 252, ramp(e, 0, 0.6)), es = ramp(e, 0.5, 1), step = e > 0.02 && e < 0.58 ? now * 5 : null; skinHer(ex, 246, { face: -1, step, sit: es, seat: 15, lean: 0.46 * es, nod: lerp(0.24, 0.36, es), h1: es > 0.02 ? [lerp(8, 38 - wk, es), lerp(-42, -5, es)] : undefined, h2: es > 0.02 ? [lerp(-4, 30 + wk, es), lerp(-40, -5, es)] : undefined });
      });
    },
    /** 后来：大儿子种地，小儿子放羊 */
    sons({ now, p }) {
      const v = cam(p, now), h = Math.sin(now * 2); sky('dawn', v, now, { sun: [300, 116, 18], hills: ['#a98f86', '#927a62'] }); lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 214], [160, 214], [260, 196], [400, 176], [560, 172], [1900, 178], [1900, 900]], '#8f9a5e'); sheep(330, 194, 0.7, now, '#f2ead9', 1, 1); sheep(366, 188, 0.7, now); sheep(398, 184, 0.7, now, '#f2ead9', -1, 1); person('abel', 300, 200, { k: 0.66, h1: [22, -56] }); limb([[314.5, 130], [314.5, 200]], '#7a5a3a', 2.4);
        poly([[-1500, 900], [-1500, 226], [260, 222], [420, 232], [1900, 236], [1900, 900]], '#9a7048'); for (let r = 0; r < 4; r++) { const y = 240 + r * 14; limb([[-1500, y], [1900, y + 2]], '#7a5438', 4.4); for (let x = -420; x < 820; x += 19) { if (r === 0 && x > 110 && x < 200) continue; leafAt(x + r * 6, y, 11 + r, -2.1, '#7fae5e'); leafAt(x + r * 6, y, 11 + r, -1, '#a3c973'); } }
        const hx = lerp(30, 36, (h + 1) / 2), hy = lerp(-66, -50, (h + 1) / 2); limb([[138 + hx - 13, 246 + hy - 20], [138 + hx + 33, 246 + hy + 50]], '#6b4a30', 4.4); person('cain', 138, 246, { lean: 0.32 + h * 0.08, nod: 0.26, h1: [hx, hy], h2: [hx - 8, hy - 12] });
        skinHim(14, 240, { k: 0.95, nod: 0.05 }); skinHer(-24, 240, { k: 0.93, nod: 0.05 });
      });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
