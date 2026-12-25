// 《创世记》第 35 章，「讲成故事」的写法：雅各一路走，一路把东西和人埋下：神像、奶妈、拉结、父亲。
// 演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const HOMES = [[-108, -72, 34], [-74, -88, 30], [-52, -70, 24], [56, -82, 30], [86, -96, 32], [112, -70, 28], [0, -102, 38], [-24, -84, 22], [28, -78, 24]];
/** 示剑城：土墙、城门、墙后露出来的房子。(x, y) 是城门脚下；lit 亮着几成的灯（一盏一盏来）；open 门开多大 */
const town = (S, x, y, k, { lit = 0, open = 1, night = 0 } = {}) => S.put(x, y, k, () => {
  const { box, poly, limb, glow } = S, c = night ? ['#4a4766', '#3b3857', '#5a5674', '#2c2a47'] : ['#d3b78c', '#b7986d', '#e0c79e', '#9c7f58'];
  HOMES.forEach(([u, t, w], i) => { box(u - w / 2, t, w, -t, i % 2 ? c[0] : c[2]); box(u + w / 2 - w * 0.3, t, w * 0.3, -t, c[1]); box(u - w / 2 - 2, t - 4, w + 4, 5, c[3], 1); });
  HOMES.forEach(([u, t], i) => { const a = cl(lit * HOMES.length - ((i * 4) % 9)); box(u - 6, t + 7, 6, 8, `rgb(${Math.round(lerp(night ? 30 : 84, 255, a))},${Math.round(lerp(night ? 28 : 62, 212, a))},${Math.round(lerp(night ? 50 : 46, 132, a))})`, 1); if (a > 0.02) glow(u - 3, t + 11, 21, 0.6 * a); });
  box(-134, -54, 268, 54, c[0]); box(-134, -12, 268, 12, c[1]); for (let n = 0; n < 19; n++) box(-134 + n * 14.4, -60, 8, 7, c[0]);
  for (let n = 0; n < 16; n++) box(-126 + RN[n] * 240, -48 + RN[n + 40] * 32, 9, 2.4, 'rgba(70,48,40,.22)', 1);
  for (const u of [-39, 21]) { box(u, -72, 18, 72, c[2]); box(u + 12, -72, 6, 72, c[1]); for (let n = 0; n < 2; n++) box(u + 1 + n * 10, -78, 6, 7, c[2]); }
  box(-21, -62, 42, 18, c[2]); box(-21, -48, 42, 4, '#6a4a34'); box(-21, -44, 42, 44, night ? '#171632' : '#3a2a28');
  if (open > 0.4 && !night) poly([[-15, 0], [-10, -34], [10, -34], [15, 0]], '#e9d3a6');
  for (const d of [-1, 1]) { const w = lerp(20.5, 4, open); box(d < 0 ? -21 : 21 - w, -44, w, 44, night ? '#3d2f3c' : '#8a5f3f'); limb([[d * 20 - (d > 0 ? w - 2 : 0), -14], [d * 20 + (d < 0 ? w - 2 : 0), -14]], night ? '#29202f' : '#5f3f2c', 2); limb([[d * 20 - (d > 0 ? w - 2 : 0), -31], [d * 20 + (d < 0 ? w - 2 : 0), -31]], night ? '#29202f' : '#5f3f2c', 2); }
});
/** 天色往下压：画完一层再盖一层夜 */
const night = (S, a, c = '16,18,52') => { if (a > 0.01) S.box(-1700, -1000, 3800, 2600, `rgba(${c},${a})`); };
/** 短刀，握在 (x, y)，朝 t 的方向 */
const blade = (S, x, y, t, k = 1) => S.put(x, y, k, () => { S.poly([[4, -3], [26, -2.4], [34, 0], [26, 2.4], [4, 3]], '#dfe4ea'); S.limb([[4, 0], [29, 0]], '#a9b2c0', 1); S.limb([[-5, 0], [3, 0]], '#6b4530', 4); S.limb([[3.5, -5], [3.5, 5]], '#c9a26a', 2.6); }, t);
/** 柳条篮子，底在 (x, y) */
const basket = (S, x, y, k = 1, rot = 0) => S.put(x, y, k, () => { const { g } = S; g.beginPath(); g.arc(0, -12, 11, Math.PI, TAU); g.strokeStyle = '#8a5f34'; g.lineWidth = 2.2; g.stroke(); S.poly([[-14, -13], [14, -13], [10, 0], [-10, 0]], '#c9954f'); S.limb([[-14, -13], [14, -13]], '#e8c07a', 3); S.limb([[-12, -7], [12, -7]], '#9c6f38', 1.4); }, rot);
/** 帐篷里面：布墙、木杆、毯子；dim 里面多暗 */
const inside = (S, v, now, lampX = null) => {
  const { box, poly, limb, lens, wash } = S; wash(['#3a2630', '#6b4438', '#96634a']);
  lens(v, 0.7, () => { for (let n = -9; n < 14; n++) poly([[n * 74, -400], [n * 74 + 37, -400], [n * 74 + 40, 232], [n * 74 - 3, 232]], n % 2 ? 'rgba(48,28,36,.28)' : 'rgba(240,190,130,.08)'); for (let n = -7; n < 10; n++) { S.g.beginPath(); S.g.moveTo(n * 120, 8); S.g.quadraticCurveTo(n * 120 + 60, 30, n * 120 + 120, 8); S.g.strokeStyle = 'rgba(38,22,30,.4)'; S.g.lineWidth = 3; S.g.stroke(); } });
  lens(v, 1, () => { for (const x of [-190, 26, 384, 600]) limb([[x, -300], [x, 226]], '#5a3a2c', 7); box(-1600, 218, 3600, 900, '#5b3a34'); poly([[-240, 226], [640, 226], [760, 330], [-360, 330]], '#a8483f'); for (let n = 0; n < 15; n++) limb([[-226 + n * 61, 227], [-330 + n * 76, 330]], '#c9745a', 2); limb([[-244, 230], [644, 230]], '#e8b56e', 2.6); limb([[-262, 246], [664, 246]], '#7a3034', 3); });
  if (lampX !== null) lens(v, 1, () => S.glow(lampX, 190, 230, 0.42, '255,190,110'));
};
const LOOKS = {
  dinah: { skin: '#b57c55', hair: '#2a1a18', top: '#efe3c8', edge: '#e8cf9a', cloth: '#efe3c8', shade: '#cdbd9a', sash: '#7a8f5a', gown: 1, wrap: '#fbf3df', band: '#7a8f5a' },
  hamor: { skin: '#96603c', hair: '#8f8578', top: '#6a3f7a', edge: '#f4cf7d', cloth: '#6a3f7a', shade: '#50305e', sash: '#e0a040', gown: 1, beard: '#8f8578', wrap: '#e0c48a', band: '#6a3f7a' },
  shechem: { skin: '#a26a44', hair: '#17131a', top: '#b5483f', edge: '#f4cf7d', cloth: '#b5483f', shade: '#8d342f', sash: '#f0b451', gown: 1, crown: 1 },
  levi: { skin: '#9a623f', hair: '#1d1518', top: '#6b6470', edge: '#e8cf9a', cloth: '#6b6470', shade: '#524c57', sash: '#b89a68', gown: 1, beard: '#1d1518' },
  jacobesau: { skin: '#b07850', hair: '#2a1c1a', top: '#a8542f', edge: '#e8cf9a', cloth: '#a8542f', shade: '#823e22', sash: '#4a2a1c', gown: 1 },
  esauold: { skin: '#9a5a36', hair: '#d9cbbd', top: '#a8542f', edge: '#e8cf9a', cloth: '#a8542f', shade: '#823e22', sash: '#4a2a1c', gown: 1, beard: '#e2d6c8' },
};

const PILE = { cx: 200, cy: 155, z: 1.1, n: 0, bury: 0 }, HILL = { cx: 200, cy: 150, z: 1.1, stones: 0, light: 0, pillar: 0, pour: 0, here: 1 };
const START = {
  call: { cx: 200, cy: 150, z: 1.15, light: 0 }, dream: { cx: 200, cy: 130, z: 1.1, on: 0 }, gather: PILE, buryIt: { ...PILE, n: 1 },
  march: { cx: 260, cy: 150, z: 1.1, u: 0, back: 0 }, arrive: { cx: 230, cy: 150, z: 1.2 },
  hill: HILL, hillLight: { ...HILL, stones: 1 }, hillAfter: { ...HILL, stones: 1 },
  plot: { cx: 200, cy: 150, z: 1.05 }, farewell: { cx: 200, cy: 155, z: 1.2, u: 0 }, weep: { cx: 200, cy: 145, z: 1.1 },
  ford: { cx: 200, cy: 155, z: 1.15 }, twins: { cx: 200, cy: 165, z: 1.5 }, many: { cx: 200, cy: 150, z: 1.3, on: 0 },
  ride: { cx: 200, cy: 160, z: 1.2, empty: 0 }, rideOn: { cx: 200, cy: 160, z: 1.3, empty: 1 }, first: { cx: 200, cy: 158, z: 1.3 },
  roadside: { cx: 200, cy: 155, z: 1.15, dark: 0 }, birth: { cx: 200, cy: 170, z: 1.3, baby: 0, out: 0 }, holds: { cx: 200, cy: 155, z: 1.3 },
  grave: { cx: 200, cy: 155, z: 1.1, up: 0, alone: 0 }, tower: { cx: 200, cy: 145, z: 1.1, night: 0, walk: 0 },
  fires: { cx: 200, cy: 155, z: 1.1 }, sleepers: { cx: 200, cy: 175, z: 1.6 },
  mamre: { cx: 200, cy: 150, z: 1.1 }, trick: { cx: 200, cy: 165, z: 1.3 }, bed: { cx: 200, cy: 165, z: 1.2, out: 0 },
  esau: { cx: 200, cy: 155, z: 1.1, u: 0 }, tomb: { cx: 200, cy: 155, z: 1.15, u: 0 }, stonesAll: { cx: 40, cy: 155, z: 1.1 }, home: { cx: 200, cy: 155, z: 1.05 },
};
export const BEATS = chain(START, [
  ['示剑城不能再住了', 'call', 6, { cx: 190, cy: 156, z: 1.5 }],
  ['起来，上伯特利去，住在那里', 'call', 7, { light: 1, cx: 200, cy: 128, z: 1 }],
  ['那个地方他记得', 'dream', 9, { on: 1, z: 0.95, cy: 126 }],
  ['那时候他手里只有一根手杖', 'call', 6, { light: 0.25, cx: 120, cy: 152, z: 0.9 }],
  ['他把所有的人叫到一起', 'gather', 7, { z: 0.95, cy: 150 }],
  ['后来有人从包袱里', 'gather', 7, { n: 1, cx: 206, cy: 206, z: 2.2 }],
  ['雅各的妻子拉结也在人群里', 'gather', 7, { n: 1, cx: 292, cy: 162, z: 2.1 }],
  ['把这些都埋了', 'buryIt', 7, { bury: 1, cx: 196, cy: 190, z: 1.75 }],
  ['他要去筑一座坛', 'buryIt', 6, { bury: 1, cx: 190, cy: 140, z: 0.95 }],
  ['帐篷拆了，捆到骆驼背上', 'march', 7, { u: 0.4, cx: 150, z: 0.92 }],
  ['路边有好几座城', 'march', 7, { u: 0.6, back: 1, cx: 232, cy: 164, z: 1.8 }],
  ['没有人追出来', 'march', 7, { u: 1, back: 0, cx: 330, cy: 130, z: 1.05 }],
  ['他们到了。这个地方，就是', 'arrive', 7, { z: 0.88, cx: 200 }],
  ['还是那片石头坡', 'hill', 6, { cx: 172, cy: 162, z: 1.9 }],
  ['他搬来石头', 'hill', 8, { stones: 1, cx: 224, cy: 172, z: 1.55 }],
  ['就在那时候，底波拉死了', 'weep', 7, { cx: 214, cy: 176, z: 1.7 }],
  ['雅各逃走的那一天', 'farewell', 7, { u: 1, cx: 196, z: 1.05 }],
  ['他们把她葬在橡树底下', 'weep', 7, { cx: 200, cy: 138, z: 0.9 }],
  ['上帝又向雅各显现', 'hillLight', 7, { light: 1, cx: 190, cy: 130, z: 1 }],
  ['你的名字是雅各', 'hillLight', 7, { light: 1, cx: 172, cy: 158, z: 1.9 }],
  ['这个新名字，他听过一次', 'ford', 7, { cx: 215, z: 1.35, cy: 160 }],
  ['旧的那个名字，跟脚跟有关', 'twins', 7, { cy: 178, z: 2 }],
  ['我是全能的上帝', 'many', 8, { on: 1, z: 0.8, cy: 140 }],
  ['我赐给亚伯拉罕和以撒的那地', 'hillLight', 7, { light: 1, cx: 230, cy: 140, z: 0.86 }],
  ['他在示剑城外买过一块地', 'plot', 6, { cx: 214, z: 1.5, cy: 164 }],
  ['说完，上帝就在那里离开他', 'hillLight', 7, { light: 0, cx: 196, cy: 104, z: 1.1 }],
  ['雅各立起一根石柱', 'hillAfter', 7, { pillar: 1, pour: 1, cx: 146, cy: 168, z: 1.9 }],
  ['他又叫了一遍那个名字', 'hillAfter', 6, { pillar: 1, pour: 0, cx: 200, cy: 146, z: 0.92 }],
  ['他们又上路了。拉结怀着', 'ride', 7, { cx: 206, z: 1.55 }],
  ['为了娶拉结', 'first', 7, { z: 1.1, cx: 210 }],
  ['她只生过一个儿子', 'ride', 6, { cx: 236, cy: 156, z: 1.95 }],
  ['离以法他还有一段路', 'roadside', 6, { z: 0.95 }],
  ['她生得很艰难', 'roadside', 8, { dark: 1, cx: 236, cy: 164, z: 1.7 }],
  ['不要怕', 'birth', 7, { cx: 216, cy: 176, z: 1.55 }],
  ['孩子生下来了', 'birth', 7, { baby: 1, cx: 240, cy: 182, z: 2.1 }],
  ['灯灭了。拉结死了', 'birth', 7, { baby: 1, out: 1, cx: 292, cy: 206, z: 2.2 }],
  ['雅各把孩子抱过来', 'holds', 7, { cx: 200, cy: 160, z: 1.9 }],
  ['他把拉结葬在路边', 'grave', 7, { z: 0.88, cy: 146 }],
  ['现在他又立了一根', 'grave', 7, { up: 1, cx: 186, cy: 168, z: 1.7 }],
  ['约瑟站在石柱旁边', 'grave', 7, { up: 1, alone: 1, cx: 236, cy: 172, z: 1.75 }],
  ['那头驴的背上空着', 'rideOn', 7, { cx: 190, z: 1.2 }],
  ['雅各在以得台的那一边', 'tower', 7, { z: 0.9, cx: 210 }],
  ['大儿子流便去同辟拉睡了', 'tower', 7, { night: 1, walk: 1, cx: 292, cy: 164, z: 1.35 }],
  ['以色列听说了这事', 'tower', 6, { night: 1, walk: 1, cx: 74, cy: 172, z: 1.9 }],
  ['雅各的儿子现在有十二个了', 'fires', 7, { z: 0.86, cy: 152 }],
  ['拉结生的，只有约瑟', 'sleepers', 7, { cx: 206, cy: 184, z: 1.95 }],
  ['路的尽头是幔利', 'mamre', 7, { z: 0.92 }],
  ['雅各穿着哥哥的衣服', 'trick', 8, { cx: 196, cy: 172, z: 1.55 }],
  ['现在他自己也老了', 'bed', 7, { cx: 190, cy: 174, z: 1.5 }],
  ['以撒一生的岁数', 'bed', 6, { cx: 132, cy: 186, z: 2.2 }],
  ['以撒断了气', 'bed', 7, { out: 1, cx: 220, cy: 156, z: 1.05 }],
  ['以扫也来了', 'esau', 7, { u: 1, cx: 236, cy: 162, z: 1.35 }],
  ['两个白了头的儿子', 'tomb', 8, { u: 1, cx: 200, cy: 166, z: 1.35 }],
  ['照年岁算，以撒去世', 'stonesAll', 8, { cx: 262, cy: 146, z: 0.76 }],
  ['天黑了，儿子们围在火边', 'home', 8, { cx: 172, cy: 166, z: 1.45 }],
]);

const sets = (K) => {
  const { g } = K, S = { g, ...bibleStage(K, LOOKS) }, { person, poly, limb, box, oval, glow, fade, put, lens, wash, cam, sky, tent, bush, rock, sheep, donkey, camel, jar, staff, flat, ridge, tree, oil, blaze, above, altar } = S;
  const BLK = ['#6a5048', '#503a38'], NBL = ['#403753', '#2e2742'];
  const sit = (w, x, y, now, o = {}) => person(w, x, y, { sit: 1, seat: 11, legs: 'cross', breath: Math.sin(now * 1.3 + x) * 0.5, ...o });
  /** 侧躺着的人：头在 (x, y) 左边还是右边由 f 定，脚在另一头 */
  const lie = (w, x, y, k = 1, f = 1) => put(x, y, k, () => person(w, 0, 0, {}), -Math.PI / 2 * f, f);
  /** 橡树，比一般的树大 */
  const oak = (x, y, k, c = '#5f7f4a', d = '#4c6a3c', t = '#5d4436') => put(x, y, k, () => { poly([[-20, 2], [-10, -22], [-12, -62], [12, -62], [12, -22], [24, 2]], t); limb([[-4, -54], [-44, -88]], t, 9); limb([[4, -54], [46, -86]], t, 9); limb([[0, -56], [4, -104]], t, 9); for (const [u, v, r, q] of [[-58, -96, 32, d], [60, -94, 32, d], [-30, -122, 36, c], [34, -124, 36, c], [2, -140, 36, c], [0, -102, 34, d], [-46, -108, 24, c], [50, -108, 24, c]]) oval(u, v, r * 1.15, r * 0.9, q); });
  /** 立着的石柱 */
  const pillar = (x, y, k, c = '#a8a094', d = '#847c74') => put(x, y, k, () => { oval(0, 0, 21, 4, 'rgba(40,30,40,.25)'); poly([[-13, 0], [-15, -40], [-9, -66], [4, -72], [13, -62], [15, -30], [14, 0]], c); poly([[5, 0], [6, -40], [4, -72], [13, -62], [15, -30], [14, 0]], d); limb([[-8, -20], [-2, -24]], d, 1.6); });
  /** 抱着的婴儿 */
  const baby = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 15, 8.4, '#f3ead6', -0.2); limb([[-7, 5], [6, -5]], '#d8c9a8', 1.8); oval(11, -4.4, 5.6, 5.6, '#c08a62'); poly([[5, -7], [9, -11.4], [15, -9], [10, -7.4], [6, -2]], '#f3ead6'); });
  const idol = (x, y, k, c, d) => put(x, y, k, () => { poly([[-7, 0], [-5, -15], [5, -15], [7, 0]], c); oval(0, -20, 5, 5.6, c); limb([[-5, -10], [0, -7], [5, -10]], d, 2); box(-8, -2, 16, 4, d, 1); });
  const ear = (x, y) => { g.beginPath(); g.ellipse(x, y, 4, 3, 0, 0, TAU); g.strokeStyle = '#ffd06a'; g.lineWidth = 1.8; g.stroke(); };
  /** 伯特利的石头坡 */
  const stony = (v, now, kind) => {
    const n = kind === 'night'; sky(kind, v, now, { sun: n ? [320, 20, 11] : [326, 40, 13], hills: n ? ['#262b58', '#20244c'] : ['#8d8f9c', '#7d7f86'] });
    lens(v, 0.7, () => ridge(204, 20, n ? '#2a2b52' : '#a39a86', 0.013, 3));
    lens(v, 1, () => { flat(228, n ? '#3a3858' : '#b8a98c'); poly([[-1600, 236], [-300, 214], [60, 226], [420, 212], [1900, 236], [1900, 1100], [-1600, 1100]], n ? '#3a3858' : '#b8a98c'); for (let i = 0; i < 9; i++) rock(-190 + i * 94, 224 + (i % 3) * 5 - (i % 2) * 6, 0.5 + RN[i] * 0.55, n ? '#565478' : '#a0968a', n ? '#454368' : '#867c72'); });
  };
  const HEAP = [[-30, 0, 24, 14], [-5, 0, 20, 15], [17, 0, 24, 14], [-22, -14, 24, 14], [4, -14, 28, 14], [-14, -28, 34, 11]];
  const heap = (x, y, k, u) => put(x, y, k, () => HEAP.forEach(([a, b, w, h], i) => { const q = ramp(u, i * 0.15, i * 0.15 + 0.2); if (q > 0.02) box(a, b - h - (1 - q) * 26, w, h, i % 2 ? '#a08c78' : '#8c7a6a', 4); }));
  const hill = ({ now, p, B }) => {
    const v = cam(p, now); stony(v, now, B.set === 'hillAfter' ? 'noon' : 'day');
    lens(v, 1, () => {
      above(172, 236, p.light, now); tent(400, 230, 0.9, 0, ...BLK); tent(490, 232, 0.8, 0, ...BLK); heap(250, 240, 1.25, p.stones);
      if (p.pillar > 0.02) { pillar(128, 242 + (1 - p.pillar) * 6, 0.98 * Math.max(0.05, p.pillar)); }
      const building = p.stones > 0.03 && p.stones < 0.98, pour = p.pour;
      if (B.set === 'hillAfter') { person('jacobold', 178, 242, { face: -1, lean: 0.08, h1: [30, lerp(-46, -76, pour)] }); if (pour > 0.05) { put(144, 242 + lerp(-46, -82, pour), 0.7, () => jar(0, 12, 1, '#d9a24a'), -0.95 * pour); limb([[134, 164], [130, 176]], '#d98a6a', 2.4); limb([[124, 176], [122, 214]], 'rgba(224,170,90,.8)', 3); limb([[131, 178], [131, 226]], 'rgba(150,60,70,.55)', 2.4); } }
      else { person('jacobold', 172, 242, { lean: building ? 0.32 : 0, nod: p.light > 0.05 ? -0.12 + p.light * 0.3 : 0.04, h1: building ? [30, -44 + Math.sin(now * 4) * 5] : [9, -40], h2: building ? [26, -40 + Math.sin(now * 4) * 5] : undefined }); if (building) box(194, 192 + Math.sin(now * 4) * 5, 20, 13, '#a08c78', 4); else staff(181, 242, 84); }
    });
  };
  const road = ({ now, p, B }) => {
    const v = cam(p, now), gone = B.set === 'rideOn', kind = gone ? 'dusk' : 'noon', t = ((now * 16) % 600 + 600) % 600; sky(kind, v, now, { sun: gone ? [70, 90, 14] : [90, 36, 13], hills: gone ? ['#6a4a70', '#573c62'] : ['#9aa68a', '#86936f'] });
    lens(v, 1, () => {
      flat(226, gone ? '#7a5562' : '#c6ac74'); poly([[-1600, 240], [1900, 240], [1900, 262], [-1600, 262]], gone ? '#946970' : '#dcc794'); for (let n = 0; n < 7; n++) { const x = 700 - ((n * 170 + t * 1) % 1190); (n % 2 ? bush : rock)(x, 234, 0.7, gone ? '#5a4a60' : undefined, gone ? '#4a3c54' : undefined); }
      const st = now * 4.4; person('leah', 92, 246, { k: 0.95, step: st + 2 }); if (gone) { person('woman2', 48, 248, { k: 0.95, step: st, h1: [20, -52], h2: [16, -50] }); baby(66, 197, 0.85); }
      donkey(214, 250, 1.5, now, { go: 1 }); poly([[196, 190], [228, 190], [234, 214], [190, 214]], '#b8433a'); limb([[190, 214], [234, 214]], '#f0c46a', 2.2);
      if (!gone) { person('rachel', 210, 204 + Math.sin(now * 4.4) * 1.2, { sit: 1, seat: 14, k: 0.96, nod: 0.12, h1: [15, -26], h2: [12, -22] }); oval(219, 181 + Math.sin(now * 4.4) * 1.2, 11, 10, '#d9824a'); oval(224, 183 + Math.sin(now * 4.4) * 1.2, 4, 4, '#b57c55'); }
      person('jacobold', 296, 252, { step: st + 1, nod: gone ? 0.28 : 0.04, lean: gone ? 0.1 : 0.02, h2: [-14, -50] }); limb([[284, 203], [274, 188], [266, 182]], '#6a4a38', 2);
      person('joseph', 150, 252, { k: 0.78, step: st + 0.5, nod: gone ? 0.3 : 0 });
    });
  };
  /** 橡树底下，把手里的都交出来 */
  const gather = ({ now, p }) => {
    const v = cam(p, now), B = p.bury; sky('dawn', v, now, { sun: [60, 60, 13], hills: ['#8a6f8e', '#74607f'] }); lens(v, 0.62, () => town(S, 452, 206, 0.45, {}));
    lens(v, 1, () => {
      flat(224, '#a99565'); oak(156, 238, 1.55); oval(170, 246, 130, 12, 'rgba(60,50,40,.18)');
      if (B < 0.02) { [['reuben', 372, 242], ['judah', 398, 248], ['levi', 424, 242]].forEach(([w, x, y], i) => person(w, x, y, { face: -1, nod: 0.08 + Math.sin(now + i) * 0.02 })); person('leah', 344, 248, { face: -1, h1: [2, -76] }); person('rachel', 300, 250, { face: -1, nod: 0.36, h1: [9, -40] }); person('woman2', 262, 252, { face: -1, lean: lerp(0, 0.5, Math.sin(Math.PI * cl(p.n * 0.9 + 0.1))), h1: [lerp(16, 32, p.n), lerp(-44, -28, p.n)] }); person('joseph', 324, 256, { face: -1, k: 0.76 }); }
      // 一堆小像和耳环
      const q = [[186, 256, '#b8714a', '#8a4a30'], [208, 260, '#a89a86', '#7a6e60'], [198, 252, '#8a5f3f', '#5f3f2c'], [222, 256, '#c9954f', '#8f6430']], hole = ramp(B, 0, 0.2);
      if (B > 0.02 && B < 0.9) { const h1 = hole * (1 - ramp(B, 0.6, 0.88)); oval(200, 254, 52 * h1, 9 * h1, '#4a3a30'); }
      q.forEach(([x, y, c, d], i) => { const a = i === 0 ? 1 : ramp(p.n, 0.15 + i * 0.2, 0.35 + i * 0.2), sink = ramp(B, 0.2, 0.55) * 18; if (a > 0.05 && sink < 17) { g.save(); g.beginPath(); g.rect(100, 0, 220, y + 1); g.clip(); idol(x, y + sink - (1 - a) * 14, 0.95 * a, c, d); g.restore(); } });
      if (B < 0.4) for (let i = 0; i < 6; i++) if (p.n > 0.3 + i * 0.1) ear(176 + i * 11, 263 + (i % 2) * 3);
      if (B > 0.4) { const m = ramp(B, 0.45, 0.95); g.beginPath(); g.moveTo(140, 259); g.quadraticCurveTo(168, 259 - 17 * m, 202, 259 - 17 * m); g.quadraticCurveTo(238, 259 - 16 * m, 264, 259); g.quadraticCurveTo(202, 259 + 8 * m, 140, 259); g.fillStyle = '#8a7048'; g.fill(); for (let i = 0; i < 6; i++) oval(170 + i * 13, 254 - (i % 3) * 3 * m, 3.4 * m, 2.2 * m, i % 2 ? '#75603c' : '#9d8256'); }
      if (B > 0.02) { const w = B < 0.97 ? Math.sin(now * 4) : 0; person('jacobold', 130, 252, { lean: lerp(0.55, 0.06, ramp(B, 0.85, 1)), nod: 0.2, h1: [lerp(36, 10, ramp(B, 0.85, 1)) + w * 4, lerp(-26, -40, ramp(B, 0.85, 1)) + w * 3] }); } else person('jacobold', 130, 252, { h1: [28, -52], h2: [20, -46] });
    });
  };
  /** 帐篷里一张矮床。who 躺着，灯在旁边 */
  const cot = (x, y) => { box(x - 74, y - 13, 150, 13, '#7a5038', 3); box(x - 74, y - 24, 150, 13, '#d8c9a8', 5); for (const u of [-66, 62]) box(x + u, y, 7, 8, '#5f3c2c'); };
  return {
    /** 夜里，雅各坐在帐篷外面 */
    call({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#262b58', '#20244c'] }); lens(v, 0.62, () => town(S, 372, 206, 0.45, { night: 1 }));
      lens(v, 1, () => { flat(224, '#322e4b'); for (const [x, k] of [[-250, 1.1], [-140, 1.2], [-20, 1.2], [88, 1.4]]) tent(x, 232, k, 0, ...NBL); above(192, 238, p.light, now); rock(188, 242, 0.75, '#565478', '#454368'); person('jacobold', 192, 240, { sit: 1, seat: 13, nod: lerp(0.32, -0.1, p.light), h1: lerp(0, 1, p.light) > 0.3 ? [22, -26] : [22, -22] }); staff(222, 246, 74); });
    },
    /** 年轻时的那一夜：石头当枕头，光从天上一级一级下来 */
    dream({ now, s, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#262b58', '#20244c'] });
      lens(v, 1, () => { fade(p.on, () => { const Y = 232, LX = (h) => 290 + h * 0.03, LW = (h) => 25 / (1 + h / 420); glow(LX(0), Y - 60, 150, 0.4, '255,226,160'); glow(LX(260), Y - 300, 220, 0.35, '255,232,180'); for (const e of [-1, 1]) limb(Array.from({ length: 27 }, (_, n) => [LX(n * 25) + e * LW(n * 25), Y - n * 25]), '#f2cf86', 4); for (let h = 10; h < 650; h += 17 / (1 + h / 420)) limb([[LX(h) - LW(h), Y - h], [LX(h) + LW(h), Y - h]], '#f6dda2', 3.2 / (1 + h / 700)); for (let n = 0; n < 12; n++) { const o = n % 2 ? 1 : -1, u = (((now * 0.03 * o + n / 12) % 1) + 1) % 1, h = 20 + u * 600, q = 1 / (1 + h / 520), X = LX(h) - o * LW(h) * 0.42; glow(X, Y - h - 9 * q, 34 * q + 5, 0.75, '255,244,210'); oval(X, Y - h - 9 * q, 4.2 * q, 9.5 * q, '#fffbe9'); } });
        flat(224, '#3a3858'); for (let i = 0; i < 8; i++) rock(-190 + i * 104, 228 + (i % 2) * 8, 0.5 + RN[i] * 0.5, '#565478', '#454368'); rock(118, 250, 0.95, '#6d6a90', '#565478'); lie('jacob', 212, 244, 0.95); limb([[150, 262], [232, 258]], '#8a5a34', 3); });
    },
    gather, buryIt: gather,
    /** 上路：城墙上有人看着，没有人出来 */
    march({ now, p }) {
      const v = cam(p, now), st = now * 4.6, x = lerp(60, 300, p.u); sky('day', v, now, { sun: [70, 38, 13], hills: ['#8fa694', '#7c9479'] });
      lens(v, 0.7, () => { poly([[-1500, 1100], [-1500, 206], [120, 200], [330, 164], [560, 170], [760, 204], [1900, 206], [1900, 1100]], '#a3a36c'); town(S, 410, 172, 0.62, { open: 0 }); for (let n = 0; n < 7; n++) { const u = 340 + n * 23; box(u, 125 + (n % 2), 4, 10, '#6a4a50', 1); oval(u + 2, 123 + (n % 2), 2.4, 2.6, '#8a5a40'); } });
      lens(v, 1, () => { flat(226, '#c2a86c'); poly([[-1600, 240], [1900, 240], [1900, 264], [-1600, 264]], '#dcc794'); for (let n = -2; n < 6; n++) bush(n * 150, 234, 0.7);
        person('jacobold', x, 252, { step: st, face: p.back > 0.5 ? -1 : 1, h1: [p.back > 0.5 ? -16 : 18, -46] }); staff(x + 18, 252, 84); person('simeon', x + 56, 248, { step: st + 1 }); person('levi', x + 96, 252, { step: st + 2 }); camel(x - 84, 250, 1, now, { load: 1, go: 1 }); person('leah', x - 146, 252, { k: 0.95, step: st + 3 }); donkey(x - 206, 252, 1.05, now, { load: 1, go: 1 }); for (let n = 0; n < 6; n++) sheep(x - 280 - n * 26, 250 + (n % 2) * 8, 0.85, now * 2 + n); person('reuben', x - 250, 246, { step: st + 2 }); });
    },
    arrive({ now, p }) {
      const v = cam(p, now); stony(v, now, 'day'); lens(v, 1, () => { oak(420, 236, 1.1); const st = now * 4; person('jacobold', 214, 248, { k: 0.9 }); staff(230, 248, 76); person('judah', 160, 248, { k: 0.88, step: st }); camel(98, 248, 0.88, now, { load: 1, go: 1 }); person('rachel', 44, 250, { k: 0.85, step: st + 1 }); person('joseph', 16, 252, { k: 0.68, step: st + 2 }); for (let n = 0; n < 5; n++) sheep(-24 - n * 24, 250 + (n % 2) * 7, 0.78, now + n); });
    },
    hill, hillLight: hill, hillAfter: hill,
    /** 示剑对面那块地：帐篷拆走了，只剩坛和压出来的草印 */
    plot({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 40, 13], hills: ['#8fa694', '#7c9479'] }); lens(v, 0.62, () => { poly([[-1500, 1100], [-1500, 214], [40, 212], [190, 196], [330, 186], [520, 192], [800, 210], [1900, 214], [1900, 1100]], '#a9a870'); town(S, 330, 196, 0.62, {}); });
      lens(v, 1, () => { flat(220, '#c2a86c'); poly([[-1600, 236], [600, 236], [1900, 250], [1900, 1100], [-1600, 1100]], '#b3965c'); for (const [x, y, w] of [[-60, 240, 60], [84, 246, 74], [330, 250, 56]]) { oval(x, y, w, 7, '#9a8048'); for (const d of [-1, 1]) limb([[x + d * (w + 6), y + 3], [x + d * (w + 2), y - 9]], '#7a5a3a', 3); } altar(206, 246, 1.1, now, 0); S.dust(256, now, 0.14); });
    },
    /** 当年母亲送他出门 */
    farewell({ now, p }) {
      const v = cam(p, now), x = lerp(150, 296, p.u), st = p.u < 0.98 ? now * 5 : null; sky('dusk', v, now, { sun: [330, 104, 15], hills: ['#6a4a70', '#573c62'] });
      lens(v, 1, () => { flat(224, '#94695f'); poly([[90, 240], [1900, 232], [1900, 246], [90, 258]], '#b98a6e'); tent(30, 234, 1.5, 0.7, '#4f3a4a', '#3a2a3a'); person('rebekah', 108, 246, { h1: [28, lerp(-60, -78, p.u) + Math.sin(now * 3) * 3 * p.u] }); person('jacob', x, 248, { step: st, h1: [17, -46], face: p.u > 0.98 ? -1 : 1 }); staff(x + (p.u > 0.98 ? -17 : 17), 248, 80); });
    },
    /** 哭泣的橡树 */
    weep({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 100, 14], hills: ['#6a4a70', '#573c62'] });
      lens(v, 1, () => { flat(224, '#7f5c5e'); oak(196, 236, 1.7, '#5a5f4a', '#474d40', '#4a343a'); oval(196, 246, 120, 11, 'rgba(40,20,40,.2)'); poly([[170, 250], [190, 239], [222, 236], [250, 240], [270, 250], [222, 258]], '#5f4440'); for (const [x, y, c] of [[208, 244, '#f3e2c0'], [222, 247, '#e9a0a0'], [234, 243, '#f3e2c0']]) { limb([[x - 8, y + 3], [x, y]], '#7d8a5a', 1.6); oval(x + 2, y, 4, 3, c); }
        person('jacobold', 140, 252, { nod: 0.36, h1: [12, -46], h2: [10, -44] }); person('leah', 98, 250, { nod: 0.32, h1: [10, -70] }); person('rachel', 300, 252, { face: -1, nod: 0.34, h1: [10, -48] }); person('joseph', 330, 254, { face: -1, k: 0.76, nod: 0.3 });
        for (let n = 0; n < 7; n++) { const u = (((now * 0.09 + RN[n]) % 1) + 1) % 1; put(110 + RN[n + 9] * 190 + Math.sin(now + n) * 8, 90 + u * 156, 1, () => oval(0, 0, 4, 2, '#8f9a5a'), now + n); } });
    },
    /** 河边，天快亮，他一个人 */
    ford({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [310, 120, 14], hills: ['#5a4a78', '#483c66'] });
      lens(v, 1, () => { flat(206, '#5f4f6e'); poly([[-1600, 214], [1900, 208], [1900, 236], [-1600, 240]], '#7f9ab4'); for (let n = 0; n < 14; n++) { const x = -200 + ((n * 67 + now * 16) % 900); limb([[x, 217 + (n % 3) * 7], [x + 24, 217 + (n % 3) * 7]], 'rgba(255,226,190,.6)', 1.8); } poly([[-1600, 238], [1900, 233], [1900, 1100], [-1600, 1100]], '#6d5866'); for (const x of [40, 356]) bush(x, 246, 0.9, '#4a5058'); person('jacob', 214, 252, { sit: 0, lean: 0.28, nod: 0.05, h1: [22, -46], h2: [6, -36], step: 0.5 }); staff(236, 252, 76); });
    },
    /** 两个刚生下来的孩子，一只小手抓着一只脚跟 */
    twins({ now }) {
      const v = cam({ cx: 200, cy: 178, z: 1.7 }, now); inside(S, v, now, 200);
      lens(v, 1, () => { oval(200, 226, 128, 24, '#8a5a44'); oval(200, 219, 118, 20, '#ecdcb8'); limb([[104, 224], [296, 224]], '#c9b48a', 2);
        const kick = Math.sin(now * 2.2) * 2; oval(268, 201, 21, 13, '#a65f3a'); oval(296, 193, 12, 12, '#a65f3a'); poly([[288, 184], [298, 178], [309, 187], [306, 196], [299, 186]], '#8a3a1e'); limb([[254, 206], [238, 200 + kick * 0.5], [220, 209 + kick * 0.5]], '#a65f3a', 8); limb([[221, 210 + kick * 0.5], [219, 201 + kick * 0.5]], '#a65f3a', 7); limb([[278, 208], [290, 212]], '#a65f3a', 6);
        oval(136, 204, 21, 13, '#bd8560'); oval(166, 194, 12, 12, '#bd8560'); poly([[158, 185], [168, 179], [178, 187], [168, 186], [159, 195]], '#2a1c1a'); limb([[120, 208], [108, 214 - kick * 0.4], [96, 208]], '#bd8560', 8); limb([[150, 205], [186, 211], [213, 207 + kick * 0.5]], '#bd8560', 7); oval(215, 207 + kick * 0.5, 4.8, 4.8, '#bd8560'); });
    },
    /** 从他而出的那么多人：山谷里一片一片的灯 */
    many({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: null, hills: null }); lens(v, 0.3, () => ridge(150, 30, '#2a2f62', 0.012, 1));
      lens(v, 1, () => { [[166, '#2b2f5c'], [186, '#2f3058'], [210, '#353354'], [240, '#3b3650']].forEach(([y, c], r) => { ridge(y, 9, c, 0.018, r * 2); for (let n = 0; n < 17; n++) { const x = -210 + n * 50 + (r % 2) * 24, k = 0.13 + r * 0.09, a = ramp(p.on, RN[n + r * 17] * 0.7, RN[n + r * 17] * 0.7 + 0.25); tent(x, y + 2, k, 0, '#4a4468', '#393455'); oval(x + 16 * k, y + 2 - 18 * k, 14 * k * a, 17 * k * a, '#ffcf82'); if ((n + r) % 4 === 0) glow(x + 14 * k, y - 12 * k, 130 * k, 0.5 * a); } }); person('jacobold', 200, 268, { k: 0.72 }); });
    },
    ride: road, rideOn: road,
    /** 年轻时替她父亲放羊 */
    first({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 36, 13], hills: ['#8fa694', '#7c9479'] });
      lens(v, 1, () => { flat(222, '#a9b06e'); S.well(268, 244, 1.05); person('rachel', 318, 246, { face: -1, h1: [18, -44] }); jar(346, 250, 0.9); person('jacob', 150, 246, { h1: [18, -48], nod: 0.02 }); staff(168, 246, 86, 1); for (let n = 0; n < 8; n++) sheep(-20 + n * 29 + (n % 2) * 9, 256 + (n % 3) * 7, 0.85, now + n, n % 4 === 1 ? '#8a6a50' : '#f2ead9', n % 2 ? 1 : -1, 0.8); });
    },
    /** 路边的帐篷，他站在外面 */
    roadside({ now, p }) {
      const v = cam(p, now), d = p.dark; sky('dusk', v, now, { sun: [330, 112 + d * 60, 14], hills: ['#6a4a70', '#573c62'] });
      lens(v, 1, () => { flat(224, '#8a6560'); poly([[-1600, 246], [1900, 246], [1900, 268], [-1600, 268]], '#a57c6c'); donkey(-14, 242, 1, now); person('joseph', 40, 250, { k: 0.76, nod: 0.12 }); bush(350, 240, 0.9, '#5f5a52'); tent(166, 236, 1.6, 0, '#6e4a3e', '#53362e'); });
      night(S, 0.55 * d); lens(v, 1, () => { glow(196, 206, 100, 0.25 + 0.4 * d, '255,190,110'); put(166, 236, 1.6, () => poly([[-2, 0], [6, -36], [28, -38], [36, 0]], `rgb(${Math.round(lerp(196, 246, d))},${Math.round(lerp(134, 184, d))},${Math.round(lerp(84, 104, d))})`)); person('jacobold', 268, 248, { face: -1, nod: 0.24, h1: [14, -50], h2: [10, -48] }); });
    },
    /** 帐篷里：接生的妇人，拉结躺着，一盏灯 */
    birth({ now, p }) {
      const v = cam(p, now); inside(S, v, now, p.out > 0.6 ? null : 288); const o = p.out;
      lens(v, 1, () => { cot(140, 234); put(140, 212, 1, () => { lie('rachel', 46, -4, 0.98); poly([[-22, -18], [0, -23 + Math.sin(now * (o > 0.5 ? 0 : 2.4)) * (1 - o)], [58, -14], [74, -4], [74, 4], [-22, 4]], '#8f6a8a'); limb([[-22, -17], [-22, 4]], '#e8cf9a', 2.4); });
        person('woman2', 240, 244, { face: -1, sit: 1, seat: 12, lean: 0.18, nod: 0.14, h1: p.baby > 0.1 ? [26, -34] : [40, -36], h2: p.baby > 0.1 ? [18, -32] : [32, -30] }); if (p.baby > 0.05) fade(p.baby, () => baby(218, 206, 1.05)); jar(330, 244, 0.9); oil(290, 244, 1.3, now, 1 - ramp(o, 0.3, 0.7)); if (o > 0.6) for (let n = 0; n < 6; n++) { const u = (((now * 0.12 + n / 6) % 1) + 1) % 1; oval(299 + Math.sin(u * 6 + n) * 5, 234 - u * 52, 1.6 + u * 4, 1.6 + u * 4, `rgba(226,214,236,${0.4 * (o - 0.6) * 2.5 * (1 - u)})`); } });
      night(S, 0.5 * o, '16,12,36');
    },
    /** 他抱着孩子 */
    holds({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [96, 104, 14], hills: ['#8a6f8e', '#74607f'] }); lens(v, 1, () => { flat(224, '#a98268'); tent(330, 236, 1.5, 0, '#6e4a3e', '#53362e'); person('jacobold', 196, 248, { nod: 0.34, h1: [24, -56], h2: [15, -53] }); baby(214, 190, 1.05); });
    },
    /** 路边的坟 */
    grave({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 104, 15], hills: ['#6a4a70', '#573c62'] });
      lens(v, 0.62, () => { for (const [x, k] of [[-40, 0.42], [-6, 0.5], [30, 0.4]]) S.house(x, 208, k, 1, '#8a6a70', '#74565f'); });
      lens(v, 1, () => { flat(224, '#8a6560'); poly([[-1600, 250], [1900, 250], [1900, 274], [-1600, 274]], '#a57c6c'); poly([[164, 246], [186, 236], [222, 234], [250, 246]], '#6a4a48'); if (p.up > 0.02) pillar(208, 240 + (1 - p.up) * 10, 1.05 * Math.max(0.05, p.up)); const a = p.alone, X = lerp(150, 40, a), st = a > 0.02 && a < 0.98 ? now * 4 : null; person('jacobold', X, 250, { face: a > 0.02 ? -1 : 1, nod: 0.26, step: st, h1: p.up > 0.05 && p.up < 0.98 ? [38, -46] : [10, -42] }); person('leah', lerp(92, -20, a), 254, { nod: 0.22, face: a > 0.02 ? -1 : 1, step: st, h1: [21, -52], h2: [17, -50] }); baby(lerp(92, -20, a) + (a > 0.02 ? -18 : 18), 201, 0.85); person('joseph', 254, 252, { k: 0.78, face: -1, nod: 0.3, h1: [lerp(8, 28, a), lerp(-40, -58, a)] }); });
    },
    /** 羊群的望楼，几顶帐篷 */
    tower({ now, p }) {
      const v = cam(p, now), n = p.night; sky('dusk', v, now, { sun: null, hills: ['#6a4a70', '#573c62'] });
      lens(v, 0.8, () => { poly([[-60, 220], [-54, 96], [-8, 96], [-2, 220]], '#a08078'); poly([[-22, 220], [-24, 96], [-8, 96], [-2, 220]], '#83665f'); for (let i = 0; i < 5; i++) box(-58 + i * 11, 88, 7, 9, '#a08078'); box(-38, 120, 9, 14, '#4a343a', 1); });
      lens(v, 1, () => { flat(224, '#7f5c5e'); for (let i = 0; i < 6; i++) sheep(126 + i * 26, 258 + (i % 2) * 7, 0.8, now + i, '#e9d8c8', 1, 0.8); tent(116, 236, 1.2, 0, '#5a4048', '#43303a'); tent(300, 234, 1.15, 0, '#5a4048', '#43303a'); tent(430, 236, 1.1, 0, '#5a4048', '#43303a'); });
      night(S, 0.6 * n); lens(v, 1, () => { if (n > 0.02) { put(300, 234, 1.15, () => fade(n, () => { poly([[-2, 0], [6, -36], [28, -38], [36, 0]], '#d99a5a'); })); glow(318, 212, 70, 0.4 * n); person('reuben', lerp(420, 366, p.walk), 246, { face: -1, k: 0.96, step: p.walk < 0.97 ? now * 4 : null, nod: 0.1, a: 1 }); } person('jacobold', 74, 248, { sit: 1, seat: 12, nod: 0.36 * n, h1: [22, -22] }); });
      night(S, 0.18 * n);
    },
    /** 十二个儿子围着火 */
    fires({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 22, 11], hills: ['#262b58', '#20244c'] });
      lens(v, 1, () => { flat(222, '#322e4b'); tent(-60, 230, 1.2, 0.5, ...NBL); tent(456, 230, 1.2, 0.5, ...NBL); glow(200, 224, 230, 0.5, '255,170,90'); const back = [['brother', 60], ['levi', 98], ['judah', 136], ['brother2', 264], ['reuben', 302], ['simeon', 340]], frt = [['servant', 30], ['brother', 78], ['brother2', 322], ['man', 370]]; back.forEach(([w, x]) => sit(w, x, 236, now, { face: x < 200 ? 1 : -1, k: 0.94 })); blaze(200, 244, 40, 40, now); limb([[178, 246], [222, 240]], '#5a3a2c', 5); limb([[180, 240], [220, 247]], '#5a3a2c', 5); frt.forEach(([w, x]) => sit(w, x, 258, now, { face: x < 200 ? 1 : -1, k: 0.96 })); sit('joseph', 126, 262, now, { k: 0.8, h1: [19, -28], h2: [15, -26] }); baby(142, 236, 0.75); });
    },
    /** 约瑟抱着弟弟 */
    sleepers({ now, p }) {
      const v = cam(p, now); inside(S, v, now, 270); lens(v, 1, () => { poly([[120, 232], [290, 232], [310, 256], [100, 256]], '#4f6f8f'); limb([[100, 256], [310, 256]], '#e8cf9a', 2.4); sit('joseph', 192, 242, now, { k: 0.98, nod: 0.34, h1: [24, -32], h2: [18, -30] }); baby(212, 208 + Math.sin(now * 1.4) * 0.8, 1.1); oil(276, 240, 1.1, now); });
    },
    mamre({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 36, 13], hills: ['#9aa68a', '#86936f'] });
      lens(v, 1, () => { flat(224, '#b3a566'); poly([[-1600, 262], [190, 240], [250, 240], [-1600, 300]], '#d6c48c'); oak(330, 238, 1.6); oak(470, 236, 1.2); oak(12, 230, 0.8); tent(262, 240, 1.3, 0, ...BLK); person('jacobold', 124, 252, { step: now * 4 }); staff(142, 252, 84); person('joseph', 82, 254, { k: 0.78, step: now * 4 + 1 }); person('judah', 40, 252, { step: now * 4 + 2 }); });
    },
    /** 当年：披着哥哥的衣服，端着一碗吃的 */
    trick({ now, p }) {
      const v = cam(p, now); inside(S, v, now, 330); lens(v, 1, () => { cot(130, 238); person('isaacold', 104, 214, { sit: 1, seat: 10, h1: [44, -34 + Math.sin(now * 2) * 2], nod: 0.04 }); poly([[92, 204], [150, 200], [206, 208], [206, 220], [92, 220]], '#7a8a6a'); person('jacobesau', 224, 248, { face: -1, lean: 0.22, nod: 0.16, h1: [28, -56], h2: [22, -46] }); poly([[186, 206], [206, 206], [202, 215], [190, 215]], '#c2713f'); oil(330, 244, 1.2, now); });
    },
    /** 老了的以撒 */
    bed({ now, p }) {
      const v = cam(p, now), o = p.out; inside(S, v, now, o > 0.6 ? null : 330);
      lens(v, 1, () => { cot(130, 238); if (o < 0.5) { lie('isaacold', 176, 213, 0.98); poly([[106, 200], [132, 196 + Math.sin(now * 1.6)], [190, 202], [207, 210], [207, 227], [106, 227]], '#7a8a6a'); limb([[106, 201], [106, 226]], '#e8cf9a', 2.4); } else poly([[58, 216], [80, 208], [200, 210], [206, 220], [58, 220]], '#7a8a6a');
        person('jacobold', 228, 250, { face: -1, sit: 1, seat: 13, lean: 0.16, nod: 0.24, h1: [lerp(44, 22, o), lerp(-36, -24, o)] }); oil(330, 244, 1.2, now, 1 - ramp(o, 0.2, 0.55)); });
      night(S, 0.5 * o, '16,12,36');
    },
    /** 以扫从另一头走来 */
    esau({ now, p }) {
      const v = cam(p, now), x = lerp(470, 268, p.u); sky('dusk', v, now, { sun: [330, 100, 15], hills: ['#6a4a70', '#573c62'] });
      lens(v, 1, () => { flat(224, '#8f6b5c'); poly([[-1600, 242], [1900, 242], [1900, 264], [-1600, 264]], '#ab826c'); oak(70, 238, 1.3, '#5a5f4a', '#474d40', '#4a343a'); tent(126, 236, 1.1, 0, '#5a4048', '#43303a'); person('jacobold', 206, 252, {}); person('esauold', x, 252, { face: -1, k: 1.06, step: p.u < 0.98 ? now * 5 : null, h1: [18, -44] }); });
    },
    /** 山洞口，两个人一起把石头推上 */
    tomb({ now, p }) {
      const v = cam(p, now), u = p.u, X = lerp(176, 226, u), st = u < 0.97 ? now * 2.6 : null; sky('dawn', v, now, { sun: [60, 96, 14], hills: ['#8a6f8e', '#74607f'] });
      lens(v, 1, () => { flat(226, '#a98f6c'); poly([[120, 1100], [150, 236], [172, 150], [230, 98], [330, 78], [520, 60], [1900, 40], [1900, 1100]], '#9a8470'); poly([[300, 236], [360, 120], [520, 100], [1900, 90], [1900, 1100], [300, 1100]], '#86715f'); poly([[232, 240], [234, 190], [252, 168], [276, 166], [294, 188], [298, 240]], '#2a1f2a'); oval(X + 38, 208, 34, 35, '#b3a18c'); oval(X + 43, 211, 27, 29, '#a08d79'); person('esauold', X - 42, 250, { k: 1.06, lean: 0.34, h1: [38, -58], h2: [34, -48], step: st }); person('jacobold', X - 12, 254, { lean: 0.34, h1: [30, -52], h2: [27, -42], step: st && st + 1.5 }); });
    },
    /** 一路上留下的：埋神像的橡树、哭泣的橡树、拉结的石柱、山洞 */
    stonesAll({ now, p }) {
      const v = { cx: lerp(p.cx - 160, p.cx, 1), cy: p.cy, z: p.z }; sky('dusk', v, now, { sun: [200, 96, 14], hills: ['#6a4a70', '#573c62'] });
      lens(v, 1, () => { flat(224, '#8a6560'); poly([[-1600, 246], [1900, 246], [1900, 262], [-1600, 262]], '#a57c6c'); oak(30, 238, 1.05, '#5f6a4a', '#4b553f', '#4a343a'); oval(38, 242, 30, 5, '#6a4a48'); oak(168, 238, 1.2, '#5a5f4a', '#474d40', '#4a343a'); poly([[142, 243], [170, 233], [200, 243]], '#5f4440'); pillar(322, 242, 0.95); poly([[404, 244], [420, 190], [462, 156], [540, 140], [1900, 120], [1900, 244]], '#7a5f62'); oval(466, 218, 24, 25, '#a08a86'); person('jacobold', 392, 258, { nod: 0.2 }); staff(410, 258, 84); });
    },
    home({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [60, 24, 11], hills: ['#262b58', '#20244c'] });
      lens(v, 1, () => { flat(222, '#322e4b'); tent(-70, 230, 1.3, 0.6, ...NBL); tent(420, 230, 1.3, 0.6, ...NBL); glow(236, 222, 210, 0.5, '255,170,90'); [['levi', 268], ['simeon', 306], ['reuben', 344], ['judah', 382]].forEach(([w, x]) => sit(w, x, 238, now, { face: -1 })); blaze(232, 246, 36, 40, now); [['brother', 300], ['brother2', 346]].forEach(([w, x]) => sit(w, x, 262, now, { face: -1 })); glow(180, 204, 56, 0.5, '255,226,160'); sit('joseph', 178, 252, now, { k: 0.86, h1: [19, -28], h2: [15, -26] }); baby(194, 224, 0.8); person('jacobold', 96, 250, { nod: 0.14, h1: [16, -46] }); staff(112, 250, 84); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
