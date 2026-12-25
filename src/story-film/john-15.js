// 约翰福音 15 章（讲成故事）：月光下的院子，一棵老葡萄树。彼得想替耶稣做一件事，听见的一直是「留在」。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { chain, RN } from './people.js';
import { bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const YARD = { cx: 200, cy: 150, z: 1, px: 300, turn: -1, hide: 0, down: 0.15, torch: 0, open: 0, point: 0, stir: 0, foot: 0, jx: 190 };
const VINES = { cx: 200, cy: 150, z: 1, go: 0, dead: 0, best: 0, pull: 0, summer: 0 };
const START = {
  yard: YARD, come: { ...YARD, cx: 330, z: 0.95, px: 452 }, exit: { ...YARD, px: 250 },
  vines: VINES, summer: { ...VINES, go: 1, dead: 1, best: 1, summer: 0.2 }, ripe: { ...VINES, go: 1, dead: 1, best: 1, summer: 1 },
  fence: { cx: 200, cy: 150, z: 1, plant: 0, dry: 0 }, withered: { cx: 200, cy: 170, z: 1.5, plant: 1, dry: 0 },
  wash: { cx: 200, cy: 170, z: 1.2 }, serve: { cx: 200, cy: 150, z: 1, out: 0 }, friend: { cx: 200, cy: 150, z: 1, in: 0 },
  first: { cx: 160, cy: 150, z: 1, pull: 0 }, world: { cx: 200, cy: 150, z: 0.9, go: 0 }, temple: { cx: 200, cy: 150, z: 1, bend: 0, turn: 0 },
  shore: { cx: 150, cy: 150, z: 0.9, go: 0 },
};
export const BEATS = chain(START, [
  ['他们下了楼', 'come', 9, { px: 300, cx: 220, cy: 142, z: 1 }],
  ['彼得走在最后', 'yard', 8, { cx: 302, cy: 164, z: 1.9 }],
  ['他要替耶稣做一件事', 'yard', 6, { cx: 256, cy: 164, z: 1.5, down: 0 }],
  ['我是真葡萄树，」耶稣说', 'yard', 7, { point: 1, cx: 186, cy: 130, z: 1.4 }],
  ['种葡萄的人，彼得见过', 'vines', 8, { go: 1, cx: 224, cy: 156, z: 1.1 }],
  ['不结果子的枝子，老人一刀', 'vines', 7, { dead: 1, cx: 206, cy: 162, z: 1.7 }],
  ['可是去年结得最多的那一根', 'vines', 7, { pull: 1, best: 0.5, cx: 258, cy: 168, z: 1.6 }],
  ['切口上渗出一滴水', 'vines', 7, { best: 1, pull: 0.6, cx: 254, cy: 134, z: 3.2 }],
  ['你们已经是干净的了', 'yard', 6, { point: 0, cx: 160, cy: 160, z: 1.6 }],
  ['孩子从地上捡起', 'fence', 8, { plant: 1, cx: 214, cy: 176, z: 1.6 }],
  ['枝子要是不留在葡萄树上', 'yard', 7, { point: 1, cx: 170, cy: 108, z: 2.1 }],
  ['过了些日子，芽干了', 'withered', 8, { dry: 1, cx: 220, cy: 196, z: 2.2 }],
  ['到了夏天，它挂满了葡萄', 'summer', 8, { summer: 1, cx: 236, cy: 152, z: 1.35 }],
  ['你们是枝子，」耶稣说', 'yard', 7, { point: 0, cx: 200, cy: 142, z: 1.05 }],
  ['彼得正想着要替他', 'yard', 6, { cx: 304, cy: 176, z: 2.4, down: 0.6 }],
  ['他们结很多果子，他的父', 'ripe', 7, { cx: 262, cy: 160, z: 2.5 }],
  ['又是「留在」', 'yard', 7, { down: 0, px: 286, cx: 238, cy: 160, z: 1.7 }],
  ['是要让我的喜乐', 'yard', 6, { cx: 120, cy: 160, z: 1.7, down: 0 }],
  ['就在今天晚上，耶稣蹲下来', 'wash', 9, { cx: 214, cy: 200, z: 2.1 }],
  ['这话彼得', 'yard', 8, { down: 0.7, cx: 280, cy: 166, z: 2.1 }],
  ['一个奴仆端着盘子', 'serve', 9, { out: 1, cx: 186, cy: 156, z: 1.25 }],
  ['门又开了', 'friend', 9, { in: 1, cx: 220, cy: 160, z: 1.35 }],
  ['他的兄弟安得烈把他拉到', 'first', 8, { pull: 1, cx: 214, cy: 160, z: 1.4 }],
  ['那个新名字就是彼得', 'first', 5, { cx: 246, cy: 158, z: 2.2 }],
  ['拣选他们，是要他们', 'yard', 7, { down: 0, cx: 200, cy: 146, z: 1.15 }],
  ['墙外有脚步声', 'yard', 7, { torch: 1, cx: 220, cy: 116, z: 1.3 }],
  ['它在恨你们以前已经恨了我', 'yard', 6, { cx: 226, cy: 158, z: 1.7 }],
  ['那里有一把刀', 'yard', 6, { hide: 1, cx: 290, cy: 188, z: 2.9 }],
  ['耶稣把他们从里面挑了出来', 'world', 8, { go: 1, cx: 176, cy: 156, z: 1.15 }],
  ['就有人弯腰去捡石头', 'temple', 7, { bend: 1, cx: 214, cy: 164, z: 1.25 }],
  ['别人没有做过的事，他们也看见了', 'temple', 7, { bend: 0.4, cx: 206, cy: 160, z: 1.5 }],
  ['耶稣引了一句老话', 'yard', 6, { hide: 1, cx: 170, cy: 156, z: 1.35 }],
  ['这把刀该对着谁', 'yard', 6, { down: 0.5, cx: 280, cy: 170, z: 2.3 }],
  ['耶稣又说起那位帮助者', 'yard', 7, { stir: 1, down: 0, cx: 196, cy: 132, z: 1.2 }],
  ['因为你们从一开始就和我', 'shore', 8, { go: 1, cx: 214, cy: 154, z: 1.2 }],
  ['彼得等了一个晚上', 'yard', 8, { stir: 0, px: 250, cx: 226, cy: 162, z: 1.9 }],
  ['这有什么难的', 'yard', 6, { hide: 0, cx: 246, cy: 172, z: 2.6 }],
  ['有只公鸡动了动', 'yard', 6, { cx: 400, cy: 206, z: 2.7 }],
  ['耶稣推开了院门', 'exit', 9, { open: 1, jx: -56, px: 184, cx: 40, cy: 156, z: 1.25 }],
]);

/** 这一章自己用的小零件 */
function bits(S, X, K) {
  const { limb, box, oval, glow, fade, put, poly, lens, person, sky } = S, { g } = K, N = (c) => X.tone(c, 'night');
  const lit = (a = 0.55) => ({ rim: a, rimC: LIGHT.rim });
  /** 这个参数还在变：在走 */
  const moving = (p, B, key) => Math.abs((B.p[key] ?? p[key]) - p[key]) > 0.8;
  /** 手里端着的小灯，照着自己 */
  const lamp = (x, y, now, k = 0.9) => { S.oil(x, y, k, now); glow(x, y - 8, 70 * k, 0.35); };
  /** 夜里的城：一层一层的屋顶和窗；near 是最近那排屋顶的 y */
  const roofs = (v, now, { time = 'night', lit: l = 1, moon = [300, 6, 14], temple = 1 } = {}) => {
    sky(time, v, now, { sun: moon, hills: ['#262c5c', '#1f2450'], y: 180 });
    if (temple) lens(v, 0.36, () => { box(-1500, 150, 3400, 60, '#343a6a'); X.A.holy(110, 158, 0.86, time); });
    lens(v, 0.55, () => { for (let n = -20; n < 26; n++) X.A.block(n * 58 + (n % 2) * 8, 214, 54, 30 + RN[n + 50] * 34, { time, lit: RN[n + 80] > 0.35 ? l : 0.1, seed: n + 60, dome: n % 5 === 0, door: 1 }); });
    lens(v, 0.8, () => { box(-1500, 212, 3400, 500, N('#8d7a68')); for (let n = -14; n < 20; n++) X.A.block(n * 84 + 6, 262, 78, 38 + RN[n + 90] * 30, { time, lit: RN[n + 130] > 0.4 ? l : 0.1, seed: n + 20, c: n % 2 ? '#dcc59c' : '#c9ab7c' }); });
  };
  /** 路边的一间小屋，门口向右；on 0–1 屋里亮；底 (x, y) */
  const cottage = (x, y, k, on, open = 1, time = 'night') => put(x, y, k, () => {
    const c = X.tone('#d8bd92', time), d = X.tone('#b0926a', time), hole = X.mix(X.tone('#3a2a2c', time), '#ffcf82', cl(on));
    box(-62, -92, 124, 92, c); box(34, -92, 28, 92, d); box(-68, -100, 136, 10, d, 2); for (let n = 0; n < 9; n++) box(-58 + RN[n + 20] * 100, -86 + RN[n + 30] * 78, 13, 2.4, 'rgba(90,64,40,.2)', 1);
    box(-48, -70, 20, 22, hole, 2); if (on > 0.05) { glow(-38, -58, 46, 0.5 * on); glow(4, -30, 80, 0.45 * on); }
    box(-18, -66, 44, 66, d, 2); box(-13, -61, 34, 61, hole); if (open < 0.98) box(-13, -61, 34 * (1 - open), 61, X.tone('#7a5236', time));
  });
  return { lit, moving, lamp, roofs, cottage, N, poly, limb, oval, fade, g, person };
}
const sets = (K) => {
  const S = bibleStage(K, { ...GOSPEL_FOLK, elderv: { ...GOSPEL_FOLK.farmer, hair: '#e2dccf', beard: '#e2dccf', cloth: '#8f8a5a', shade: '#6e6942', top: '#8f8a5a' } }), X = gospelStage(S, K), J = bits(S, X, K), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, lens, person, cam } = S, { lit, moving, lamp, cottage, N } = J;
  const sword = (x, y, rot, k = 1) => put(x, y, k, () => { poly([[-4, -6], [4, -6], [3.4, -50], [-3.4, -50]], '#6b4530'); limb([[-8, -6], [8, -6]], '#c79a4a', 3.4); limb([[0, -5], [0, 6]], '#5a3a28', 4); oval(0, 7.6, 3, 3, '#c79a4a'); }, rot);
  const leaf = (x, y, r, c, rot = 0) => put(x, y, r / 8, () => poly([[0, 8], [-7, 3], [-8, -3], [-3, -3], [0, -9], [3, -3], [8, -3], [7, 3]], c), rot);
  const grapes = (x, y, k = 1, c = '#6d3f86', d = '#8f5fa8') => put(x, y, k, () => { for (const [r, n] of [[0, 3], [1, 4], [2, 3], [3, 2], [4, 1]]) for (let m = 0; m < n; m++) { const u = (m - (n - 1) / 2) * 6.4; oval(u, r * 5.4, 3.9, 3.9, c); oval(u - 1.1, r * 5.4 - 1.2, 1.3, 1.3, d); } });
  const knife = (x, y, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, 9]], '#5a3a28', 4); g.beginPath(); g.moveTo(-1.6, 0); g.quadraticCurveTo(-3, -12, 8, -16); g.quadraticCurveTo(3, -8, 3, 0); g.closePath(); g.fillStyle = '#cfd6de'; g.fill(); }, rot);

  // ── 月光下的院子 ──
  function yard({ s, now, p, B }) {
    const v = cam(p, now), F = 246, W = (k) => moving(p, B, k); S.sky('night', v, now, { sun: [262, 18, 14], hills: null });
    lens(v, 0.6, () => { for (let n = -12; n < 18; n++) X.A.block(n * 70, 130, 64, 40 + RN[n + 40] * 40, { time: 'night', lit: n % 3 ? 0.25 : 0.8, seed: n + 20 }); });
    lens(v, 1, () => {
      if (p.torch > 0.01 && p.torch < 0.99) { const x = lerp(-120, 560, p.torch); glow(x, 84, 130, 0.75, '255,150,70'); for (const u of [0, 44, 80]) S.blaze(x + u, 92, 11, 17, now, 1); }
      box(-1600, 92, 3600, 150, N('#b39c80')); for (let n = 0; n < 60; n++) box(-700 + RN[n] * 1700, 104 + RN[n + 60] * 120, 26, 10, 'rgba(20,18,50,.16)', 3); box(-1600, 84, 3600, 11, N('#d8c4a0'), 2);
      X.A.paving(232, '#b8a58c', 'night');
      // 院门（左边）
      { const D = -70, o = cl(p.open); box(D - 44, 108, 88, 126, N('#6d6462'), 2); box(D - 50, 98, 100, 13, N('#d8c4a0'), 2); box(D - 34, 116, 68, 120, '#0f1330'); for (let n = -1; n < 2; n++) { box(D + n * 22 - 8, 170, 20, 40, '#1d2348'); } if (o > 0.1) glow(D, 190, 60, 0.4 * o); box(D - 34, 116, 68 * (1 - o) + 6, 120, N('#8a6040')); for (let n = 1; n < 4; n++) if (o < 0.5) limb([[D - 34 + 17 * n * (1 - o), 118], [D - 34 + 17 * n * (1 - o), 234]], N('#64432c'), 1.8); }
      // 楼梯（右边）
      for (let n = 0; n < 9; n++) { box(452 + n * 20, 232 - n * 16, 420, 18 + n * 16, N(n % 2 ? '#c2ad8c' : '#cdb996')); limb([[452 + n * 20, 233 - n * 16], [472 + n * 20, 233 - n * 16]], N('#efe2c6'), 1.8); }
      // 鸡窝
      box(376, 200, 52, 36, N('#8a6040'), 2); poly([[368, 202], [402, 182], [436, 202]], N('#b08a54')); box(386, 208, 32, 26, '#1a1730', 2); g.save(); g.beginPath(); g.rect(386, 206, 32, 28); g.clip(); X.rooster(400, 234, 0.62, now, 0.3 * Math.max(0, Math.sin(now * 1.3))); g.restore(); for (const u of [394, 410]) limb([[u, 208], [u, 234]], N('#b08a54'), 1.6);
      // 老葡萄树：从墙根爬上棚架
      const T = '#4b3a4c', T2 = '#64506a', sway = Math.sin(now * 0.9) * (1 + 5 * p.stir);
      for (const x of [22, 344]) box(x, 76, 8, 162, N('#a07a54')); limb([[8, 78], [366, 78]], N('#a07a54'), 7); limb([[8, 96], [366, 96]], N('#8a6644'), 4);
      limb([[118, 240], [112, 214], [124, 188], [114, 160], [122, 128], [118, 92]], T, 15); limb([[122, 240], [117, 214], [128, 188], [119, 160], [126, 128]], T2, 4); limb([[104, 240], [112, 222]], T, 8);
      limb([[118, 120], [146, 100], [190, 90], [240, 92], [290, 84], [346, 88]], T, 8); limb([[118, 104], [92, 90], [52, 92], [20, 84]], T, 7);
      for (let n = 0; n < 19; n++) { const x = 26 + n * 17.5, y = 88 + Math.sin(n * 1.7) * 4, up = n % 3 === 0 ? 1 : -1, x1 = x + 8 + RN[n] * 8 + sway * 0.5, y1 = y + up * -20 + (up < 0 ? 4 : 0); limb([[x, y], [x + 4, (y + y1) / 2], [x1, y1]], T2, 2.6); leaf(x1, y1, 6 + RN[n + 30] * 3, n % 2 ? '#8fb07a' : '#6f9468', sway * 0.06 + n); leaf(x + 3, (y + y1) / 2, 4.4, '#a9c48a', n * 2 + sway * 0.06); }
      // 人
      const o = { step: W('jx') || W('px') ? now * 6.3 : null }, dn = p.down * 0.4, gone = cl(p.open), to = { levi: -8, thomas: 28, philipg: 62, john: 98, james: 136 };
      const row = (n, x, y, f, more = {}) => person(n, lerp(x, to[n], gone), y, { face: gone > 0.02 ? -1 : f, breath: Math.sin(now * 1.2 + x) * 0.5, nod: dn, step: gone > 0.02 && gone < 0.98 ? now * 6.3 + x : null, ...lit(0.42), ...more });
      row('thomas', 42, 240, 1); row('levi', 4, 243, 1); row('philipg', 80, 244, 1);
      X.jesus(p.jx, F, now, { to: gone > 0.02 ? [-46, 180] : [150, 104], grip: gone > 0.02 ? 1 - Math.abs(2 * gone - 1) : p.point });
      if (gone < 0.02) glow(150, 104, 60, 0.5 * p.point, '255,226,152');
      row('john', 146, 239, 1); row('james', 352, 240, -1);
      { const h = p.hide, f = W('px') ? -1 : -1; person('peter', p.px, 247, { face: f, step: W('px') ? now * 6.3 : null, h1: [lerp(10, 9, h), lerp(-46, -50, h)], h2: [lerp(12, 4, h), lerp(-50, -46, h)], nod: p.down * 0.5, ...lit(0.5) }); if (h > 0.05) { fade(h, () => sword(p.px - 10, 247 - 52, -2.7, 0.8)); oval(p.px - 9, 247 - 50, 4.4, 4.4, '#a56b45'); } }
    });
  }

  // ── 葡萄园 ──
  function vines({ now, p }) {
    const v = cam(p, now), su = cl(p.summer), day = 'day', green = (a, b) => X.mix(a, b, su); S.sky(day, v, now, { sun: [80, 10, 15], hills: [green('#a39a8c', '#8fa07a'), green('#93887c', '#7c9066')], y: 186 });
    lens(v, 0.62, () => { box(-1500, 200, 3400, 900, green('#b7a27e', '#a8ab6c')); for (let n = -14; n < 24; n++) { const x = n * 52; limb([[x, 214], [x + 1, 192]], '#6b4a34', 4); limb([[x - 22, 190], [x + 22, 190]], '#6b4a34', 2.4); for (const u of [-16, -5, 7, 18]) { limb([[x + u, 190], [x + u + 2, 176]], '#7d5a40', 1.6); if (su > 0.1) oval(x + u, 184, 9 * su, 8 * su, u % 2 ? '#5f8a4c' : '#71995a'); } } });
    lens(v, 1, () => {
      S.flat(232, green('#bfa27a', '#b3a56a')); for (let n = 0; n < 50; n++) oval(-640 + RN[n] * 1640, 238 + RN[n + 60] * 60, 9, 2.2, green('#a88a62', '#9a9458'));
      for (const x of [-190, 560]) { limb([[x, 246], [x + 2, 190]], '#5d4132', 9); limb([[x - 60, 176], [x, 188], [x + 60, 176]], '#5d4132', 5); for (const u of [-50, -20, 20, 50]) { limb([[x + u, 180], [x + u + 3, 140]], '#7d5a40', 3); if (su > 0.1) leaf(x + u, 160, 20 * su, '#6f9a58', u); } }
      // 主角这一棵
      for (const x of [112, 300]) box(x, 126, 6, 122, '#9a7a54'); limb([[96, 150], [322, 150]], '#8a7a6a', 1.8);
      limb([[200, 250], [194, 224], [206, 196], [199, 166]], '#5d4132', 14); limb([[203, 250], [198, 224], [209, 196]], '#7d5a48', 4); limb([[199, 170], [170, 154], [130, 152]], '#5d4132', 8); limb([[200, 170], [230, 154], [272, 152]], '#5d4132', 8);
      const cane = (x, h, lean, seed, gr = 1) => { const y = 152, tx = x + lean, ty = y - h; limb([[x, y], [x + lean * 0.4, y - h * 0.5], [tx, ty]], '#8a6040', 4.4); for (let n = 1; n <= Math.floor(h / 13); n++) { const u = (n * 13) / h, a = lerp(x, tx, u), b = y - n * 13; if (su > 0.1) leaf(a + (n % 2 ? 9 : -9) * su, b, 13 * su, n % 2 ? '#5f8f4c' : '#7aa860', n + seed); else oval(a + (n % 2 ? 2.6 : -2.6), b, 2.4, 2.8, '#9ab06a'); } if (gr && su > 0.25) for (const [u, w] of gr > 1 ? [[-13, 8], [4, 18], [18, 6]] : [[0, 8]]) grapes(x + u, y + w, su * (gr > 1 ? 1.05 : 0.8)); };
      cane(136, 40, -6, 1); cane(170, 46, -2, 2);
      { const d = cl(p.dead); if (d < 0.97) put(222 + 26 * d, 152 + 92 * d * d, 1, () => { limb([[0, 0], [4, -26], [-2, -50]], '#8f8478', 4); limb([[3, -24], [12, -36]], '#8f8478', 2.4); }, 1.4 * d); else { limb([[236, 246], [282, 243]], '#8f8478', 4); limb([[258, 244], [268, 238]], '#8f8478', 2.4); } if (d > 0.4) oval(222, 151, 3, 2.4, '#e3cda4'); }
      { const b = cl(p.best * 2 - 1), hh = lerp(66, 22, b > 0.05 ? 1 : 0); cane(258, su > 0.1 ? 58 : hh, 6, 5, 2); if (b > 0.05 && su < 0.1) { oval(264, 129.4, 2.8, 2, '#e9d6ac'); const dr = ((now * 0.45) % 1 + 1) % 1; oval(264, 131 + dr * dr * 20, 1.5 + 0.5 * dr, 2.2, 'rgba(190,226,245,.95)'); oval(264, 128.8, 2.2, 1.6, '#cfeaf5'); if (b < 0.97) put(262 + 30 * b, 130 + 110 * b * b, 1, () => { limb([[0, 0], [3, -44]], '#8a6040', 4.4); for (const y of [-14, -30]) oval(2, y, 2.6, 2.8, '#9ab06a'); }, 1.5 * b); else { limb([[288, 252], [332, 247]], '#8a6040', 4.4); oval(304, 247, 2.6, 2.6, '#9ab06a'); } } }
      if (su > 0.4) { limb([[270, 250], [264, 176]], '#a07a50', 4.4); limb([[264, 178], [254, 166]], '#a07a50', 3.6); limb([[264, 178], [274, 165]], '#a07a50', 3.6); }
      // 老人和孩子
      const u = p.go, st = u > 0.02 && u < 0.98 ? now * 6 : null, x = lerp(470, 296, u), cut = p.dead > 0.03 && p.dead < 0.6 ? 0 : 1; if (su > 0.1) { person('elderv', 318, 250, { face: -1, h1: [26, -72], h2: [20, -60] }); person('boy', 352, 251, { k: 0.64, face: -1, h1: [10, -50], h2: [16, -46] }); X.basket(338, 254, 0.8); grapes(334, 228, 0.7); grapes(343, 227, 0.7); return; }
      person('elderv', x, 250, { face: -1, step: st, lean: 0.12, h1: u < 0.9 ? [14, -50] : p.best > 0.2 ? [lerp(34, 24, cl(p.best * 2 - 1)), lerp(-101, -64, cl(p.best * 2 - 1))] : [cut ? 32 : 40, -92], h2: u < 0.9 ? undefined : p.best > 0.7 ? [30, -97] : [30, -84] });
      if (u >= 0.9) knife(x - (p.best > 0.2 ? lerp(33, 24, cl(p.best * 2 - 1)) : cut ? 31 : 39), 250 - (p.best > 0.2 ? lerp(107, 69, cl(p.best * 2 - 1)) : 98), p.best > 0.2 ? -0.7 : -0.5); else knife(x - 14, 196, -0.4);
      const bx = lerp(520, lerp(356, 326, p.pull), u); person('boy', bx, 252, { k: 0.64, face: -1, step: st ? st * 1.4 : null, lean: 0.12 * p.pull, h1: p.pull > 0.1 ? [26, -88] : [12, -40], h2: p.pull > 0.1 ? [22, -82] : undefined, nod: -0.25 }); X.basket(lerp(bx - 12, 366, cl(p.pull)), 254, 0.72);
    });
  }
  function fence({ s, now, p }) {
    const v = cam(p, now), dr = cl(p.dry), t = dr > 0.35 ? 'dusk' : 'day'; S.sky(t, v, now, { sun: t === 'dusk' ? [330, 140, 18] : [90, 20, 15], hills: t === 'dusk' ? ['#7a4a5c', '#5f3a52'] : ['#a8a487', '#949474'], y: 190 }); const C = (c) => X.tone(c, t);
    lens(v, 1, () => {
      S.flat(226, C('#bfa27a')); for (let n = 0; n < 60; n++) oval(-700 + RN[n] * 1700, 234 + RN[n + 60] * 60, 10, 2.2, C('#a88a62'));
      for (let n = -20; n < 34; n++) limb([[n * 28, 236], [n * 28 + 2, 184]], C('#8a6846'), 5); for (const y of [198, 218]) limb([[-600, y], [980, y + 2]], C('#a07c54'), 4);
      if (dr > 0.35) { S.blaze(110, 244, 40, 46 * cl(dr * 2 - 0.7), now, 1); for (const [a, b, c, d] of [[88, 246, 132, 240], [92, 240, 128, 247]]) limb([[a, b], [c, d]], '#4a3230', 5); }
      const k = p.plant, bx = 280, gx = 220; // 插在地上的那根
      if (k > 0.45) { const w = dr; limb([[gx, 252], [gx + 2 * w, 230], [gx + 1 + 7 * w, 208 + 5 * w]], X.mix(C('#8a6040'), '#5a463c', w), 4); for (const [y, f] of [[234, 1], [220, -1]]) { if (w < 0.5) { oval(gx + f * 3.4, y, 3.6, 4.4, '#8fb560'); leaf(gx + f * 9, y - 4, 7, '#8fb560', f); } else { limb([[gx + f * 2, y], [gx + f * 9, y + 6]], '#6b5142', 1.8); oval(gx + f * 12, 253 - f, 4, 2, '#7d6048'); } } oval(gx, 253, 14, 3.4, C(w > 0.4 ? '#a88a62' : '#7d6044')); }
      person('boy', bx, 252, { k: 0.8, face: -1, sit: k > 0.2 ? 0.55 : 0, seat: 26, lean: 0.3, nod: 0.25 + 0.2 * dr, h1: dr > 0.4 ? [40, -36] : [32, -46], h2: dr > 0.4 ? [16, -28] : [26, -40], rim: 0.4 * cl(dr * 2 - 0.7), rimC: '255,160,90' });
      if (k <= 0.45) limb([[250, 214], [262, 180]], '#8a6040', 4); else if (dr < 0.3) { put(252, 214, 0.62, () => S.jar(0, 14, 1), -1.05); for (let n = 0; n < 5; n++) { const u = ((now * 1.3 + n / 5) % 1 + 1) % 1; oval(lerp(236, 224, u), 214 + u * u * 34, 1.8, 2.6, '#bfe0ee'); } }
    });
  }

  // ── 今天晚上，他蹲下来 ──
  function wash({ now, p }) {
    const v = cam(p, now); X.A.upper(v, now, { time: 'night', lit: 1 });
    lens(v, 1, () => { box(262, 206, 60, 32, '#7a5236', 2); person('peter', 288, 240, { face: -1, sit: 1, seat: 34, lean: 0.12, nod: 0.3, h1: [16, -48], h2: [12, -46], ...lit(0.6) }); X.basin(258, 252, 1.1, now); X.jesus(206, 250, now, { h: LIGHT.kneel, lean: 0.35, to: [262, 234], grip: 0.9 }); X.towel(176, 256, 1); person('andrew', 370, 240, { face: -1, sit: 1, seat: 34, ...lit(0.3) }); box(350, 206, 46, 32, '#7a5236', 2); });
  }
  // ── 奴仆和朋友：同一扇门 ──
  function hall(v, now, open, f) {
    S.wash(['#3a2a44', '#6a4650'], -80, 230);
    lens(v, 1, () => {
      box(-1600, 226, 3600, 900, '#5d4240'); for (let n = -14; n < 22; n++) limb([[n * 86, 228], [(n * 86 - 200) * 1.7 + 200, 340]], 'rgba(30,18,30,.25)', 1.5);
      // 右边是亮着的里屋，中间一道墙，墙上一扇门
      box(196, -400, 1700, 626, '#b98a62'); box(196, 186, 1700, 40, '#96643f'); box(196, 226, 1700, 900, '#a3734c'); glow(330, 120, 200, 0.5); box(182, -400, 16, 640, '#d0a478'); limb([[330, 0], [330, 44]], '#4a332c', 1.6); S.oil(330, 54, 1.2, now);
      box(286, 206, 110, 9, '#7d5436', 2); for (const u of [294, 380]) box(u, 214, 7, 28, '#5a3a2a'); X.A.scroll?.(330, 204, 0.7);
      box(178, 112, 24, 130, '#ffcf8a'); f(); const w = (1 - open); if (w > 0.03) { box(180, 112, 20, 130 * 1, '#7a5236'); for (const y of [134, 176, 218]) limb([[181, y], [199, y]], '#4f3222', 2); } else poly([[184, 112], [148, 104], [148, 252], [184, 242]], '#7a5236');
      if (open > 0.4) poly([[178, 242], [178, 250], [60, 290], [60, 240]], 'rgba(255,207,138,.2)');
    });
  }
  const dish = (x, y) => { oval(x, y, 15, 4, '#b8743f'); oval(x, y - 1, 12, 3, '#d9a35c'); X.A.loaf(x, y - 1, 0.7); };
  function serve({ s, now, p, B }) {
    const v = cam(p, now), u = p.out, open = u < 0.72 ? 1 : 0;
    hall(v, now, open, () => { person('rich', 382, 244, { face: -1, sit: 1, seat: 26, h1: [30, -52] }); person('scribe', 312, 244, { sit: 1, seat: 26, h1: [28, -46], face: 1 }); dish(346, 204); const x = lerp(262, 116, cl(u * 1.25)), mv = moving(p, B, 'out') && u < 0.8; if (u < 0.55 || u >= 0) person('servant', x, 246, { face: u > 0.78 ? 1 : -1, step: mv ? now * 6 : null, nod: 0.25, h1: [16, -50], h2: [14, -48] }); });
  }
  function friend({ now, p, B }) {
    const v = cam(p, now), u = cl(p.in * 1.35), sit = cl(p.in * 5 - 4);
    hall(v, now, 1, () => { person('rich', 392, 244, { face: -1, sit: 1, seat: 26, h1: [36, -66 + 4 * Math.sin(now * 2.4)], h2: [26, -46], lean: 0.1 }); dish(330, 204); X.A.table; box(258, 218, 34, 6, '#7d5436', 2); for (const q of [262, 284]) box(q, 224, 4, 20, '#5a3a2a'); const x = lerp(116, 276, u); person('servant', x, 246, { face: 1, step: u < 0.97 ? now * 6 : null, sit, seat: 26, nod: lerp(0.2, -0.06, u), h1: sit > 0.5 ? [30, -44] : undefined }); });
  }
  // ── 头一天、岸边、人群、圣殿 ──
  function first({ now, p }) {
    const v = cam(p, now); X.jordan ? X.road(v, now, { time: 'day' }) : 0;
    lens(v, 1, () => { X.jesus(292, 250, now, { lean: -0.1, to: [250, 176], grip: cl(p.pull * 4 - 3) }); const u = p.pull, st = u < 0.97 ? now * 7 : null; person('peter', lerp(36, 226, u), 250, { step: st, lean: u < 0.97 ? -0.08 : 0, h1: u < 0.97 ? [22, -58] : [10, -46], nod: 0.05, ...lit(0.6 * u) }); person('andrew', lerp(84, 350, u), 244, { face: u < 0.97 ? 1 : -1, step: st ? st + 1 : null, h1: u < 0.97 ? [26, -60] : [16, -50], h2: u < 0.97 ? [-24, -50] : undefined, lean: 0.1 }); });
  }
  function shore({ now, p, B }) {
    const v = cam(p, now); X.lake(v, now, { time: 'dawn', boat: 1, nets: 1, far: 1 });
    lens(v, 1, () => { const u = p.go, st = moving(p, B, 'go') || u < 0.98 ? now * 6 : null, x = (a) => a + 130 * u; X.jesus(x(170), 247, now, { lean: 0.12 }); for (const [n, a, q] of [['peter', 118, 0], ['andrew', 78, 1.4], ['james', 34, 2.6], ['john', -4, 0.7]]) person(n, x(a), 248, { step: st ? st + q : null, ...lit(0.45) }); });
  }
  function world({ now, p }) {
    const v = cam(p, now); X.A.street(v, now, { time: 'day' });
    lens(v, 0.92, () => X.A.crowd(-260 + 60 * p.go, 620 + 60 * p.go, 236, 26, now, { k: 1.35, seed: 18, spread: 10, face: 1 }));
    lens(v, 1, () => { const u = p.go, st = u < 0.97 ? now * 5 : null; X.jesus(118, 262, now, { to: [178, 200], grip: 1 - u * 0.6 }); for (const [n, a, b, y] of [['john', 260, 162, 260], ['philipg', 308, 200, 264], ['thomas', 356, 240, 262]]) person(n, lerp(a, b, u), y, { face: -1, step: st ? st + a : null, ...lit(0.5 * u) }); });
  }
  function temple({ now, p }) {
    const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 12 });
    lens(v, 1, () => { X.jesus(96, 246, now); person('peter', 38, 246, { ...lit(0.4) }); for (const [n, x, f] of [['pharisee', 226, 0], ['scribe', 276, 0.12], ['scribe2', 330, 0.22]]) { const b = cl(p.bend * 1.25 - f), dn = Math.sin(Math.PI * cl(b)) ; person(n, x, 247, { face: -1, lean: 0.95 * b, nod: 0.1 * b, h1: [lerp(12, 34, b), lerp(-46, -8, b)] }); S.rock(x - 36, 250, 0.42, '#b0a08a', '#8f806c'); void dn; } });
  }
  return { yard, come: yard, exit: yard, vines, summer: vines, ripe: vines, fence, withered: fence, wash, serve, friend, first, world, temple, shore };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
