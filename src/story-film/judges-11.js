// 《士师记》第 11 章，「讲成故事」的写法：被兄弟关在门外的耶弗他，靠说话回到基列作了头；又说了一句收不回来的话。家门打开，先出来的是他的女儿。
// 全章最克制：女儿后来的事不画，只画关着的门、靠墙的手鼓、山和天。许愿和结局那几刻没有上面来的光（经文没有记上帝对这个誓说过什么）。
// 镜头：p 里的 cx、cy、z。耶弗他的长相在 bible-stage.js 的 FOLK，这里加他的女儿、同伴、亚扪王、长老和西宏的人。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const girl = (skin, hair, cloth, shade, sash) => ({ ...FOLK.child, skin, hair, top: cloth, cloth, shade, sash, edge: '#f0d9a0' });
const old = (cloth, shade, sash, wrap) => ({ ...FOLK.elder, top: cloth, cloth, shade, sash, wrap, band: sash });
const MORE = {
  daughter: girl('#a86a45', '#2a1a18', '#e08a7c', '#bb665c', '#f6e3b8'),
  f1: girl('#b57c55', '#2a1a18', '#8fae9a', '#6d8c79', '#efe2c0'), f2: girl('#96603c', '#1d1518', '#c9a86a', '#a5854b', '#6f5a7a'), f3: girl('#ad7449', '#3a241a', '#93a3c4', '#7080a2', '#efe2c0'), f4: girl('#a26a44', '#241518', '#c497ad', '#a0748a', '#efe2c0'),
  ammon: { ...FOLK.man, skin: '#a26a44', hair: '#17131a', beard: '#17131a', top: '#5a3a78', cloth: '#5a3a78', shade: '#432a5c', sash: '#d9a24a', edge: '#f0b451', crown: 1 },
  guard: { ...FOLK.soldier, top: '#6d3a3f', cloth: '#6d3a3f', shade: '#522a2f', sash: '#c9a26a', turban: '#8c7a4a' },
  e1: old('#8c97a0', '#6d7780', '#4c5560', '#e2e2da'), e2: old('#a07a58', '#7f5e42', '#5f4630', '#ead9b8'),
};
const HOME = { cx: 230, cy: 160, z: 1, open: 0, gx: 318, gf: -1, up: 0, dance: 0, jx: 60, jf: 1, tear: 0, jh: 0, low: 0, drum: 0, fr: 0 };
const HILL = { cx: 200, cy: 150, z: 0.9, gx: 200, sit: 0, comb: 0, bow: 0 };
const START = {
  father: { cx: 180, cy: 160, z: 1, open: 1, bro: 1, jx: 190, jf: -1, nod: 0 },
  north: { cx: 200, cy: 150, z: 0.9 },
  camp: { cx: 200, cy: 150, z: 0.9, men: 0 }, tob: { cx: 200, cy: 150, z: 0.9, ex: 420, jt: 0, et: 0, up: 0, near: 0 },
  scouts: { cx: 200, cy: 140, z: 0.8 }, crowd: { cx: 200, cy: 140, z: 0.8, up: 0 },
  home0: { ...HOME, gx: 312, jx: 196 }, homeB: HOME, homeC: { ...HOME, open: 1, gx: 214, jx: 150, tear: 1 }, homeN: { ...HOME, z: 0.9 }, homeD: { ...HOME, open: 0, gx: -10, gf: 1, jx: 314, jf: -1, tear: 1, drum: 1 }, homeE: { ...HOME, drum: 1, z: 1.1 },
  post: { cx: 200, cy: 150, z: 1, mx: 330, back: 0 }, court: { cx: 200, cy: 150, z: 0.8, mt: 0, kt: 0, no: 0 }, courtB: { cx: 200, cy: 150, z: 0.9, mt: 1, kt: 0, no: 0 },
  trek: { cx: 160, cy: 150, z: 0.8, on: 0 }, edom: { cx: 200, cy: 150, z: 0.9 }, river: { cx: 180, cy: 140, z: 0.8 }, sihon: { cx: 200, cy: 150, z: 0.8, down: 0 },
  spirit: { cx: 160, cy: 140, z: 0.8 }, vow: { cx: 200, cy: 140, z: 0.8, up: 0, bow: 0, fires: 0 },
  fight: { cx: 200, cy: 150, z: 0.8 }, towns: { cx: 160, cy: 140, z: 0.75 }, road: { cx: 160, cy: 150, z: 0.9 },
  hill: HILL, hillD: HILL, below: { cx: 200, cy: 150, z: 1 }, moons: { cx: 200, cy: 120, z: 0.8 },
  empty: { cx: 200, cy: 150, z: 1 }, years: { cx: 200, cy: 150, z: 0.8, yr: 0 }, last: { cx: 200, cy: 150, z: 0.8 },
};
export const BEATS = chain(START, [
  ['几个兄弟站在家门口', 'father', 6, { cx: 132, cy: 158, z: 1.05 }],
  ['在我们父亲的家里不能继承家产', 'father', 7, { cx: 140, cy: 172, z: 1.7 }],
  ['木门关上了', 'father', 6, { cx: 112, cy: 170, z: 1.55, open: 0, bro: 0 }],
  ['可是对着自己家的门，力气没有用', 'father', 7, { cx: 176, cy: 164, z: 1.9, nod: 0.24 }],
  ['他往北逃，在一个叫陀伯的地方', 'north', 7, { cx: 226, cy: 158, z: 1.2 }],
  ['一些无所事事的人，一个一个', 'camp', 8, { cx: 204, cy: 164, z: 1.2, men: 1 }],
  ['过了些日子，住在东边的亚扪人', 'scouts', 7, { cx: 230, cy: 150, z: 1 }],
  ['基列的长老们走了很远的路', 'tob', 7, { cx: 220, cy: 156, z: 1.1, ex: 262 }],
  ['来，作我们的统帅', 'tob', 6, { cx: 236, cy: 166, z: 1.6, et: 1 }],
  ['他让他们站着', 'tob', 6, { cx: 146, cy: 160, z: 2.1, et: 0 }],
  ['你们不是恨我，把我从', 'tob', 8, { cx: 192, cy: 166, z: 1.5, jt: 1 }],
  ['所以我们现在回来找你', 'tob', 7, { cx: 264, cy: 160, z: 1.85, jt: 0, et: 0.7 }],
  ['当年在那个家里，他连一份家产', 'father', 7, { cx: 82, cy: 172, z: 1.7, open: 0, bro: 0, jx: 520 }],
  ['如果你们带我回去和亚扪人打仗', 'tob', 7, { cx: 190, cy: 162, z: 1.35, ex: 262, jt: 1, et: 0 }],
  ['长老们请上帝作证', 'tob', 6, { cx: 236, cy: 132, z: 1.15, up: 1, jt: 0 }],
  ['百姓立他作头和统帅', 'crowd', 8, { cx: 200, cy: 142, z: 1.15, up: 1 }],
  ['他在米斯巴有了一个家', 'home0', 8, { cx: 268, cy: 166, z: 1.5, open: 1, jx: 236 }],
  ['耶弗他先说话，后动刀', 'post', 7, { cx: 220, cy: 160, z: 1.2, mx: 420 }],
  ['你和我有什么相干', 'court', 7, { cx: 190, cy: 154, z: 1.15, mt: 1 }],
  ['占了我的地', 'court', 7, { cx: 262, cy: 146, z: 1.7, mt: 0, kt: 1 }],
  ['使者跑回来。耶弗他听完', 'post', 7, { cx: 190, cy: 166, z: 1.6, mx: 222, back: 1 }],
  ['一大群人在旷野里走', 'trek', 8, { cx: 250, cy: 156, z: 1.05, on: 1 }],
  ['亚摩利人的王西宏', 'sihon', 7, { cx: 290, cy: 188, z: 1.45, down: 1 }],
  ['使者站在亚扪王面前，把耶弗他', 'courtB', 7, { cx: 130, cy: 164, z: 1.6 }],
  ['已经三百年了', 'years', 7, { cx: 200, cy: 150, z: 1, yr: 2 }],
  ['我没有对你犯什么过错', 'courtB', 7, { cx: 206, cy: 152, z: 1.05, mt: 1 }],
  ['亚扪王不听。使者回来了', 'courtB', 6, { cx: 274, cy: 146, z: 1.9, mt: 0, no: 1 }],
  ['耶和华的灵临到耶弗他身上', 'spirit', 8, { cx: 220, cy: 136, z: 1.05 }],
  ['开战以前，他向耶和华', 'vow', 6, { cx: 190, cy: 150, z: 1.05, fires: 1 }],
  ['如果你真的把亚扪人交在我手里', 'vow', 7, { cx: 160, cy: 142, z: 1.7, up: 1 }],
  ['凡从我家门里出来迎接我的', 'homeN', 8, { cx: 316, cy: 170, z: 1.7 }],
  ['话说出口了。对面山上', 'vow', 7, { cx: 260, cy: 140, z: 0.85, up: 0, bow: 0, fires: 1 }],
  ['耶弗他过去和他们打仗', 'fight', 7, { cx: 220, cy: 156, z: 1.1 }],
  ['二十座城，一座接一座', 'towns', 7, { cx: 240, cy: 150, z: 0.95 }],
  ['他平平安安地回来了', 'road', 7, { cx: 230, cy: 160, z: 1.2 }],
  ['门开了。', 'homeB', 5, { cx: 312, cy: 172, z: 2, open: 1 }],
  ['先听见的是手鼓', 'homeB', 7, { cx: 262, cy: 156, z: 1.3, gx: 238, up: 1, dance: 1 }],
  ['她是他独生的', 'homeB', 7, { cx: 230, cy: 142, z: 1.8, gx: 230, up: 1, dance: 1 }],
  ['耶弗他抓住自己的衣服', 'homeB', 7, { cx: 164, cy: 158, z: 1.8, jx: 150, tear: 1, jh: 1, dance: 0 }],
  ['哎呀，我的女儿', 'homeB', 6, { cx: 186, cy: 162, z: 1.45, jh: 2, up: 0.5 }],
  ['鼓声停了', 'homeB', 5, { cx: 224, cy: 176, z: 2.7, up: 0 }],
  ['因为我向耶和华开了口', 'homeB', 7, { cx: 166, cy: 152, z: 2, jh: 0, low: 0.35 }],
  ['她站了一会儿', 'homeB', 8, { cx: 204, cy: 158, z: 1.7, gx: 214 }],
  ['耶弗他说不出话', 'homeB', 8, { cx: 190, cy: 150, z: 0.85, low: 0.45 }],
  ['她只求一件事', 'homeC', 7, { cx: 196, cy: 158, z: 1.6, gx: 206, jx: 150, low: 0.2 }],
  ['手鼓留在门边', 'homeC', 8, { cx: 236, cy: 160, z: 1.15, jx: 314, jf: -1, gx: 70, gf: -1, drum: 1, fr: 1, low: 0.3 }],
  ['她们在山上走，走累了就坐下', 'hill', 8, { cx: 200, cy: 160, z: 1.35, sit: 1, comb: 1 }],
  ['她们为她哭，她也哭', 'hillD', 7, { cx: 200, cy: 166, z: 1.6, sit: 1, bow: 1 }],
  ['从山上看下去，家很小', 'below', 7, { cx: 216, cy: 152, z: 1.25 }],
  ['月亮圆了一回', 'moons', 9, { cx: 200, cy: 120, z: 0.95 }],
  ['两个月满了，她回到父亲那里', 'homeD', 8, { cx: 226, cy: 158, z: 1.2, gx: 176, low: 0.3 }],
  ['就对她做了他所许的愿', 'homeE', 7, { cx: 306, cy: 172, z: 1.6 }],
  ['上帝对这个誓说过什么', 'empty', 8, { cx: 200, cy: 128, z: 0.8 }],
  ['以色列的女子都去为基列人耶弗他的女儿哀悼', 'years', 8, { cx: 206, cy: 156, z: 1.2, yr: 0 }],
  ['草黄了，又绿了', 'years', 8, { cx: 190, cy: 150, z: 0.95, yr: 2 }],
  ['她说过的话传了下来', 'last', 9, { cx: 200, cy: 144, z: 0.72 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, tree, soldier, banner, cam, flat, sky, house, jar, bush, rock, tent, ridge, above, donkey } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const mix = (a, b, k) => `rgb(${[0, 1, 2].map((n) => Math.round(lerp(a[n], b[n], cl(k)))).join(',')})`;
  const shadow = (x, y, w = 24) => oval(x, y + 1, w, 4.6, 'rgba(60,34,30,.2)');
  /** 手鼓：木框绷一张皮，边上垂几条带子 */
  const drum = (x, y, k = 1, rot = 0) => put(x, y, k, () => { for (const [u, c] of [[-9, '#c2566a'], [-3, '#e9c878'], [3, '#6d8c79']]) limb([[u, 11], [u - 2, 21]], c, 2); oval(0, 0, 15, 15, '#7a4a2a'); oval(1, -0.6, 12.4, 12.6, '#ecd9b0'); poly([[-9, -6], [2, -11], [7, -9], [-8, 1]], 'rgba(255,250,232,.55)'); }, rot);
  /** 远处走着的人，很小 */
  const mini = (x, y, k, c, now, go = 1) => { const b = go ? Math.abs(Math.sin(now * 5 + x * 0.3)) * 1.2 * k : 0; limb([[x - 2 * k, y - 5 * k], [x - 2 * k - (go ? Math.sin(now * 5 + x) * 2 * k : 0), y]], '#7a5238', 1.8 * k); limb([[x + 2 * k, y - 5 * k], [x + 2 * k + (go ? Math.sin(now * 5 + x) * 2 * k : 0), y]], '#7a5238', 1.8 * k); box(x - 4 * k, y - 18 * k - b, 8 * k, 14 * k, c, 3 * k); oval(x, y - 21.5 * k - b, 3.4 * k, 3.8 * k, '#a26a44'); poly([[x - 4 * k, y - 21 * k - b], [x - 2 * k, y - 25.6 * k - b], [x + 3 * k, y - 25 * k - b], [x - 1 * k, y - 21 * k - b], [x - 4 * k, y - 16 * k - b]], '#3a2622'); };
  const TONE = ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a', '#9a8f7a', '#d8c9a8'];
  /** 一栋房子的正面，门在 x 290–346；open 门开多少，lit 屋里多亮。门轴在右边 */
  const front = (open, lit, c = '#d9bf95', d = '#bb9d70') => {
    box(244, 78, 270, 164, c); box(454, 78, 60, 164, d); box(236, 68, 286, 13, d, 2); for (let n = 0; n < 8; n++) box(252 + n * 34, 81, 8, 7, '#7a5338', 1);
    for (let n = 0; n < 16; n++) { const x = 250 + RN[n + 20] * 230, y = 98 + RN[n + 40] * 130; if (x < 262 || (x > 358 && !(x > 370 && y < 172))) box(x, y, 20, 6, 'rgba(110,76,46,.15)', 2); }
    box(384, 128, 34, 34, '#8c6a48', 2); box(388, 132, 26, 26, lit > 0.3 ? '#ffd28a' : '#4a352c', 1); limb([[401, 132], [401, 158]], '#8c6a48', 2.4); if (lit > 0.3) glow(401, 146, 44, 0.35 * lit);
    box(284, 118, 68, 124, d); box(290, 126, 56, 116, mix([52, 36, 34], [240, 188, 116], lit)); if (open > 0.02 && lit > 0.2) glow(318, 186, 80, 0.45 * open * lit);
    box(280, 112, 76, 11, '#8a5f3c', 2); box(278, 240, 80, 6, '#a88d6e', 2);
  };
  const leaf = (open) => { const w = lerp(56, 9, open); box(346 - w, 126, w, 115, '#8a5836'); for (let n = 1; n < 4; n++) limb([[346 - w + (w * n) / 4, 128], [346 - w + (w * n) / 4, 239]], '#6d4327', 1.8); if (w > 24) { box(346 - w, 146, w, 5, '#6d4327'); box(346 - w, 214, w, 5, '#6d4327'); oval(346 - w * 0.84, 186, 2.8, 2.8, '#e8cf9a'); } };
  const yard = (dark = 0) => { flat(236, dark ? '#4c4660' : '#c9ab78'); poly([[286, 245], [352, 245], [300, 272], [-1500, 330], [-1500, 268], [120, 256]], dark ? '#5b5470' : '#dcc598'); };
  /** 撕开的领口：盖在站着的人身上 */
  const rip = (x, y, face, lean, k) => put(x, y - 47, 1, () => { poly([[-5 * k, -37], [6 * k, -37], [3 * k, -20], [1, -37 + 27 * k], [-2 * k, -22]], FOLK.jephthah.skin); limb([[-5 * k, -37], [-2 * k, -22], [1, -37 + 27 * k], [3 * k, -20], [6 * k, -37]], '#3f281e', 1.5); }, lean * face, face);
  const jeph = (x, y, o = {}) => person('jephthah', x, y, o);

  const HK = { home0: ['dusk', 1], homeB: ['day', 0.75], homeC: ['day', 0.3], homeD: ['dusk', 0.2], homeN: ['night', 1], homeE: ['dusk', 0] };
  const home = ({ now, p, B }) => {
    const v = cam(p, now), [kind, lit] = HK[B.set], N = kind === 'night', q = B.p;
    sky(kind, v, now, { sun: N ? [96, 30, 11] : kind === 'dusk' ? [80, 150, 18] : [70, 34, 15], hills: N ? ['#262c52', '#1f2444'] : kind === 'dusk' ? ['#8a5570', '#6d4560'] : ['#a5b295', '#8fa37c'], y: 200 });
    lens(v, 1, () => {
      for (const [x, k] of [[-120, 0.9], [-30, 0.7]]) house(x, 238, k, N ? 1 : 0, N ? '#4d4a6a' : '#d0b68c', N ? '#3f3c5a' : '#b1956a');
      tree(552, 240, 1.5, N ? '#26405a' : '#7a9468', N ? '#1f344c' : '#617b52'); yard(N); tree(N ? 196 : 12, 236, 1.05, N ? '#2a4660' : '#86a070', N ? '#22394f' : '#6b865a');
      if (N) { front(0, 1, '#5d587a', '#4a4666'); leaf(0); poly([[292, 246], [344, 246], [356, 256], [276, 256]], 'rgba(255,206,130,.35)'); glow(318, 245, 40, 0.4); } else { front(p.open, lit); const out = p.gx < 292;
        if (p.open > 0.02 && !(B.set === 'homeD' || B.set === 'homeE') && !out) { g.save(); g.beginPath(); g.rect(290, 126, 56, 116); g.clip(); person('daughter', p.gx, 241, { k: 0.94, face: q.gf, step: Math.abs(p.gx - q.gx) > 2 ? now * 6 : null, breath: br(now), h1: B.set === 'home0' ? [24, -58] : [lerp(8, 14, p.up), lerp(-44, -96, p.up)] }); if (B.set !== 'home0') drum(p.gx + q.gf * 15, 241 - lerp(44, 98, p.up), 0.9); g.restore(); }
        leaf(p.open); }
      if (!N) { put(0, 0, 1, () => { jar(374, 246, 0.95); jar(396, 248, 0.75, '#a8623a'); }); if (p.drum > 0.5) { shadow(268, 243, 13); drum(268, 230, 0.95, -0.12); } }
      if (N || B.set === 'homeE') { if (B.set === 'homeE') for (let n = 0; n < 9; n++) { const u = Math.sin(now * 1.2 + n) * 2.4; limb([[236 - n * 11, 250], [236 - n * 11 + u, 238]], '#a89a62', 2); } return; }
      // 女儿走出门以后
      const gw = Math.abs(p.gx - q.gx) > 2, dn = p.dance, G = p.gx, gy = 248;
      if (B.set === 'homeD' || G < 292) {
        const hop = dn * Math.abs(Math.sin(now * 5)) * 5, sway = dn * Math.sin(now * 2.5) * 0.16, up = p.up, held = B.set !== 'homeC' && B.set !== 'homeD';
        const h1 = held ? [lerp(12, 15, up), lerp(-46, -112, up)] : B.set === 'homeC' && !gw && p.drum < 0.5 ? [22, -58] : null, h2 = held && up > 0.3 ? [lerp(4, 20 + Math.sin(now * 10) * 3 * dn, up), lerp(-42, -104, up)] : null;
        shadow(G, gy, 22 - hop); person('daughter', G, gy - hop, { k: 0.94, face: q.gf, lean: sway, step: dn > 0.3 ? now * 5 : gw ? now * 6 : null, h1, h2, breath: br(now), nod: held && up < 0.2 ? 0.1 : 0 });
        if (held) drum(G + q.gf * (h1[0] + Math.sin(sway) * 30) * 0.94, gy - hop + h1[1] * 0.94 - 3, 1, Math.sin(now * 10) * 0.1 * dn);
      }
      if (p.fr > 0.02) ['f1', 'f2', 'f3'].forEach((w, n) => { const x = p.gx + [36, -34, -66][n]; person(w, x, 250 + n * 2, { k: 0.93, face: -1, step: gw ? now * 6 + n : null, breath: br(now, n) }); });
      // 耶弗他
      if (p.jx > 61 || B.set !== 'homeB') {
        const jw = Math.abs(p.jx - q.jx) > 2, X = p.jx, pull = p.jh > 0.02 ? (p.jh <= 1 ? p.jh : 2 - p.jh) : 0, ask = p.jh > 1 ? p.jh - 1 : 0, T = p.tear, lean = p.low * 0.4;
        shadow(X, 250); person('jephthah', X, 250, { face: q.jf, lean, nod: p.low, step: jw ? now * 6 : null, breath: br(now, 1), h1: B.set === 'home0' ? null : pull > 0.3 ? [lerp(8, 17, T), lerp(-60, -74, pull)] : ask > 0.3 ? [28, -56] : null, h2: pull > 0.3 ? [lerp(6, -4, T), -70] : ask > 0.3 ? [22, -50] : null });
        if (T > 0.05) rip(X, 250, q.jf, lean, T);
      }
    });
  };
  const court = ({ now, p }) => {
    const v = cam(p, now); S.wash(['#4a2f4a', '#6d4452', '#8a5a58']);
    lens(v, 0.6, () => { for (let n = -5; n < 9; n++) { box(n * 110 + 10, -60, 34, 320, '#7a4f56'); box(n * 110 + 4, -66, 46, 12, '#94656a'); box(n * 110 + 4, 214, 46, 12, '#94656a'); } });
    lens(v, 1, () => {
      box(-1600, 236, 3600, 800, '#5c3a44'); for (let n = -9; n < 18; n++) limb([[n * 60, 236], [n * 60 - 40 + (n - 3) * 14, 300]], 'rgba(255,220,190,.08)', 2); poly([[-300, 246], [292, 246], [304, 264], [-330, 264]], '#8c3a44'); limb([[-300, 247], [292, 247]], '#d9a24a', 1.6);
      box(262, 226, 130, 26, '#94656a', 2); box(276, 212, 104, 16, '#a87a74', 2); box(302, 112, 50, 102, '#6b4a2e', 5); box(306, 118, 42, 90, '#8c3a44', 4); for (const x of [303, 351]) oval(x, 110, 5, 5, '#f0b451'); box(292, 176, 58, 9, '#a87438', 2); box(292, 185, 7, 28, '#6b4a2e');
      const no = p.no; person('ammon', 322, 212, { face: -1, sit: 1, seat: 38, lean: -0.05 + p.kt * 0.12, breath: br(now), nod: no * 0.05, h1: no > 0.05 ? [lerp(17, 33, no) + Math.sin(now * 4) * 5 * no, lerp(-48, -84, no)] : p.kt > 0.05 ? [lerp(17, 36, p.kt), lerp(-48, -72 - Math.sin(now * 2) * 2, p.kt)] : null });
      for (const [x, f] of [[236, -1], [414, -1]]) { person('guard', x, 252, { face: f, h1: [15, -56], breath: br(now, x) }); limb([[x + 15 * f, 252], [x + 15 * f, 122]], '#d8b777', 3); poly([[x + 15 * f - 5, 124], [x + 15 * f, 108], [x + 15 * f + 5, 124]], '#d9dfe2'); }
      person('servant', 128, 256, { face: 1, lean: 0.1, h1: p.mt > 0.05 ? [lerp(8, 30, p.mt), lerp(-42, -62 - Math.sin(now * 2) * 3, p.mt)] : null, breath: br(now, 1) }); person('man2', 88, 257, { face: 1, lean: 0.08, breath: br(now, 2) }); S.staff(108, 214, 50); limb([[108, 214], [108, 257]], '#8a5a34', 3);
      for (const x of [30, 200]) { limb([[x, 246], [x, 176]], '#6b4a2e', 4); oval(x, 174, 11, 4, '#d9a24a'); blaze(x, 173, 13, 20, now); }
    });
  };
  /** 山上：草坡，远处一层一层的山。green 0 黄 1 绿 */
  const slope = (now, a, b, blade) => { ridge(232, 9, a, 0.008, 2); flat(246, b); for (let n = 0; n < 110; n++) { const x = -640 + RN[n] * 1700, y = 240 + RN[n + 110] * 56, w = Math.sin(now * 1.4 + x * 0.04) * 3; limb([[x, y], [x + w, y - 9 - RN[n + 220] * 6]], blade, 2); } };
  const hill = ({ s, now, p, B }) => {
    const D = B.set === 'hillD', v = cam(p, now); sky(D ? 'dusk' : 'day', v, now, { sun: D ? [300, 150, 19] : [310, 32, 14], hills: D ? ['#8a5570', '#6d4a66'] : ['#a9b5a8', '#90a58c'], y: 196 });
    lens(v, 1, () => {
      tree(66, 240, 1.5, D ? '#5a5a58' : '#5f8a5c', D ? '#4a4a4c' : '#4d7450'); slope(now, D ? '#6a5a58' : '#93ab72', D ? '#5f4f52' : '#86a066', D ? '#8a7468' : '#a9c084'); rock(352, 244, 1.2, D ? '#7a6468' : '#a89a86', D ? '#64505a' : '#8c7e6c');
      // 走累了坐下来：来的时候从左边走进来
      const F = [['f3', 118, 246, 1], ['f1', 158, 250, 1], ['daughter', 200, 252, 1], ['f2', 250, 250, -1], ['f4', 290, 246, -1]], walk = !D ? 1 - ramp(s, 0.2, 2.6) : 0;
      F.forEach(([w, x0, y, f], n) => {
        const x = x0 - walk * 150, sit = D ? 1 : ramp(s, 2.7 + n * 0.12, 3.8 + n * 0.12), me = w === 'daughter', go = walk > 0.02, combing = w === 'f1' && !D;
        const bow = D ? p.bow * [0.35, 0.3, 0.42, 0.34, 0.4][n] + Math.sin(now * 0.9 + n) * 0.03 : 0, st = combing ? 0 : sit;
        shadow(x, y, 26); const arm = D && !me && (w === 'f1' || w === 'f2') ? [36, -44] : combing && sit > 0.6 ? [32, -54 + ((Math.sin(now * 1.6) + 1) / 2) * 14] : D && me ? [17, -36] : null;
        person(w, x, y, { k: 0.93, face: go ? 1 : f, sit: st, seat: 10, legs: st > 0.5 ? 'cross' : 'front', lean: combing && sit > 0.5 ? 0.3 : D ? 0.12 : 0.02, nod: bow, step: go ? now * 6 + n : null, breath: br(now, n), h1: arm });
        if (combing && sit > 0.6) { const hy = y - (54 - ((Math.sin(now * 1.6) + 1) / 2) * 14) * 0.93; box(x + 29, hy - 2, 10, 4, '#e8cf9a', 1); }
      });
    });
  };
  const CITY = Array.from({ length: 20 }, (_, n) => [(n % 7) * 92 - 60 + RN[n + 300] * 36 + (Math.floor(n / 7) % 2) * 34, 164 + Math.floor(n / 7) * 38, 0.36 + Math.floor(n / 7) * 0.1]);

  return {
    father({ s, now, p, B }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 17], hills: ['#a08a98', '#8a8a78'], y: 200 });
      lens(v, 1, () => {
        tree(300, 238, 1.1, '#86a070', '#6b865a'); put(400, 0, 1, () => { yard(); front(p.open, 0.12, '#cfb18a', '#ad8e66'); }, 0, -1);
        const B1 = [['brother2', 40], ['brother', 80], ['man', 120]], gone = p.bro < 0.98;
        // 关门：几个人退进门里
        if (p.bro > 0.02 && gone) { g.save(); g.beginPath(); g.rect(54, 126, 56, 116); g.clip(); person('brother', 82, 241, { face: 1, breath: br(now) }); g.restore(); }
        put(400, 0, 1, () => leaf(p.open), 0, -1);
        if (!gone) B1.forEach(([w, x], n) => { shadow(x, 250); person(w, x, 249 + n, { face: 1, breath: br(now, n), h1: n === 2 ? [31, -64 - Math.sin(now * 2) * 2] : n === 1 ? [14, -58] : null, h2: n === 1 ? [16, -54] : null }); });
        jar(20, 246, 0.9);
        if (p.jx < 400) { shadow(p.jx, 251); jeph(p.jx, 251, { face: -1, nod: p.nod, breath: br(now, 2), h1: B.at === '木门关上了' ? [lerp(8, 28, ramp(s, 0.4, 1.6)), lerp(-42, -66, ramp(s, 0.4, 1.6))] : null }); }
      });
    },
    north({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 150, 18], hills: ['#8a5570', '#6d4560'], y: 190 });
      lens(v, 1, () => { flat(228, '#8f6a58'); poly([[-1500, 262], [1900, 250], [1900, 268], [-1500, 292]], '#a8806a'); S.dust(262, now, 0.1); for (const [x, y, k] of [[60, 236, 1], [330, 238, 1.3], [420, 262, 0.9], [-80, 240, 1.4]]) rock(x, y, k, '#8a6a64', '#6f5250'); for (const x of [130, 380, 0]) bush(x, 238, 0.8, '#6a6a4c');
        const x = lerp(110, 250, s / 7); shadow(x, 266); jeph(x, 265, { face: 1, step: now * 5, lean: 0.1 }); limb([[x + 10, 212], [x - 16, 190]], '#8a5a34', 3); oval(x - 20, 188, 10, 8, '#c9a878'); });
    },
    camp({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [330, 24, 10], hills: ['#232a50', '#1c2242'], y: 196 });
      lens(v, 1, () => { flat(226, '#3a3448'); tent(50, 236, 1.1, 0.25); tent(382, 234, 0.95, 0.1); glow(204, 236, 190, 0.35, '255,170,90'); blaze(204, 254, 32, 40, now); for (const u of [-14, 0, 14]) limb([[204 + u, 256], [204 - u * 0.6, 249]], '#5a3a28', 5);
        jeph(156, 254, { face: 1, sit: 1, seat: 12, legs: 'cross', breath: br(now), h1: [27, -30] });
        [['man2', 254, 254, 0], ['servant', 290, 250, 0.16], ['sailor2', 108, 251, 0.32], ['soldier', 322, 252, 0.48]].forEach(([w, x, y, o], n) => { const u = ramp(p.men, o, o + 0.5), from = x > 204 ? x + 190 : x - 190, X = lerp(from, x, u), f = x > 204 ? -1 : 1; if (u > 0.01) person(w, X, y, { face: f, step: u < 0.98 ? now * 6 + n : null, sit: n < 2 ? ramp(p.men, 0.92, 1) : 0, seat: 12, legs: p.men > 0.96 && n < 2 ? 'cross' : 'front', breath: br(now, n), h1: u > 0.98 && n < 2 ? [27, -32] : null }); }); });
    },
    scouts({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 18], hills: ['#8a5060', '#6b3f50'], y: 194 });
      lens(v, 1, () => { flat(222, '#a07858'); for (const [x, k] of [[20, 0.9], [74, 0.7], [-50, 0.75]]) house(x, 236, k); S.dust(214, now, 0.14, '235,180,140');
        for (let r = 0; r < 4; r++) for (let n = 0; n < 16; n++) soldier(lerp(330, 236, s / 7) + n * 17 + (r % 2) * 8, 216 + r * 13 + Math.abs(Math.sin(now * 5 + n + r)) * 1.4, 1 + r * 0.14, n % 3 ? '#6d3a3f' : '#5a3a78', '#a0653f'); for (const [x, y] of [[262, 218], [330, 232], [410, 220]]) banner(lerp(94, 0, s / 7) + x, y, 58, '#5a3a78', now, -1);
        for (let n = 0; n < 5; n++) mini(lerp(120, 60, s / 7) - n * 20, 252 + (n % 2) * 6, 1.1, TONE[n], now); });
    },
    tob({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 30, 14], hills: ['#b09a86', '#a08a6c'], y: 196 });
      lens(v, 1, () => { flat(228, '#c4a472'); tent(66, 240, 1.35, 0); tent(-90, 236, 1, 0); bush(332, 238, 1.1); rock(440, 242, 1.3); box(170, 254, 30, 4, '#5a463c', 2); for (let n = 0; n < 4; n++) oval(174 + n * 8, 256, 6, 3.6, '#7a6658');
        for (const [w, x, y] of [['man2', 44, 244], ['servant', 6, 248]]) person(w, x, y, { face: 1, k: 0.95, breath: br(now, x) });
        const t = p.jt; shadow(142, 255); jeph(142, 254, { face: 1, breath: br(now), lean: -0.03 + t * 0.06, h1: t > 0.05 ? [lerp(12, 32, t), lerp(-50, -62 - Math.sin(now * 2) * 3, t)] : [15, -58], h2: t > 0.05 ? null : [12, -55] });
        const w = Math.abs(p.ex - B.p.ex) > 2; [['e2', 74, 250], ['e1', 36, 252], ['elder', 0, 254]].forEach(([q, o, y], n) => { const x = p.ex + o, last = n === 2; shadow(x, y); person(q, x, y, { face: -1, step: w ? now * 5 + n : null, lean: 0.06, breath: br(now, n), nod: p.et * 0.08, h1: p.up > 0.05 ? [lerp(8, 25, p.up), lerp(-42, -100 + n * 4, p.up)] : last && p.et > 0.05 ? [lerp(8, 29, p.et), lerp(-42, -56 - Math.sin(now * 2) * 2, p.et)] : null }); if (!last) { limb([[x + 13, y], [x + 13, y - 64]], '#8a5a34', 3); } }); });
    },
    crowd({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [96, 110, 17], hills: ['#a08a98', '#94907a'], y: 196 });
      lens(v, 1, () => { flat(222, '#b99a6c'); for (const [x, k] of [[-60, 1], [10, 0.8], [400, 0.95], [464, 0.8]]) house(x, 226, k); poly([[110, 246], [146, 214], [256, 214], [294, 246]], '#a88a68'); poly([[146, 214], [256, 214], [250, 208], [154, 208]], '#c4a884');
        jeph(202, 212, { face: 1, breath: br(now), h1: [27, -100], h2: [8, -44] }); person('elder', 160, 214, { face: 1, breath: br(now, 1), k: 0.92 }); person('e1', 248, 214, { face: -1, breath: br(now, 2), k: 0.92 });
        for (let r = 0; r < 3; r++) for (let n = 0; n < 17; n++) { const x = -110 + n * 38 + (r % 2) * 19, y = 252 + r * 13, i = n + r * 17, u = p.up * ramp(s, 1 + RN[i], 2 + RN[i]); if (u > 0.05) for (const o of [-6, 6]) limb([[x + o, y - 26], [x + o * 1.3, y - 26 - 22 * u - Math.sin(now * 5 + i) * 2 * u]], '#a26a44', 3.4); mini(x, y, 1.55, TONE[i % 7], now, 0); } });
    },
    home0: home, homeB: home, homeC: home, homeD: home, homeN: home, homeE: home,
    /** 派使者 */
    post({ now, p, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 34, 15], hills: ['#a5b295', '#8fa37c'], y: 198 });
      lens(v, 1, () => { flat(230, '#c4a472'); poly([[80, 250], [1900, 236], [1900, 250], [80, 280]], '#dcc598'); tent(56, 240, 1.35, 0, '#6a4a48', '#50363a'); banner(116, 240, 96, '#c98a4a', now); tree(360, 236, 0.9); for (const [x, y] of [[-20, 246], [10, 252]]) soldier(x, y, 2.6, '#7a6a4a', '#a26a44');
        shadow(150, 256); jeph(150, 255, { face: 1, breath: br(now), h1: p.back > 0.5 ? [14, -60] : [31, -66], nod: p.back * 0.08 });
        const go = Math.abs(p.mx - B.p.mx) > 2, f = p.back > 0.5 ? -1 : 1, X = p.back > 0.02 || B.p.back ? p.mx : p.mx - 130; [['servant', 0], ['man2', 38]].forEach(([w, o], n) => { const x = X + o; shadow(x, 256); person(w, x, 256 - n * 2, { face: f, step: go ? now * 8 + n : null, lean: go ? 0.18 : 0.12, breath: br(now, n) * 2, h1: f < 0 && !go && !n ? [27, -54] : null }); }); });
    },
    court, courtB: court,
    /** 从埃及出来的人，在旷野里 */
    trek({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 30, 16], hills: ['#d0a878', '#c4976a'], y: 196 });
      lens(v, 0.7, () => { ridge(214, 14, '#d9b27c', 0.012, 3); for (let n = 0; n < 40; n++) mini(-260 + n * 15 + s * 5, 212 + Math.sin(n) * 3, 0.55, TONE[n % 7], now); });
      lens(v, 1, () => { flat(226, '#dcb984'); ridge(236, 6, '#e3c493', 0.014, 1); S.dust(236, now, 0.2);
        for (let r = 0; r < 2; r++) for (let n = 0; n < 22; n++) { const i = n + r * 22; mini(-190 + n * 24 + r * 11 + s * 9, 240 + r * 16 + RN[i] * 5, (RN[i + 60] > 0.75 ? 0.8 : 1.25) + r * 0.2, TONE[(i * 3) % 7], now); } donkey(210 + s * 9, 270, 0.95, now, { load: 1, go: 1 }); donkey(60 + s * 9, 268, 0.9, now, { load: 1, go: 1 }); });
    },
    /** 亚嫩河：队伍沿着外面走，对岸的房子没有人去碰 */
    river({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 146, 17], hills: ['#a8706a', '#8a5a5c'], y: 176 });
      lens(v, 1, () => { flat(186, '#b58a62'); for (const [x, k] of [[60, 0.5], [92, 0.42], [118, 0.5], [-60, 0.45], [420, 0.5], [452, 0.4]]) house(x, 200, k, 0.6, '#c9a27c', '#a88262');
        poly([[-1500, 206], [60, 204], [200, 210], [360, 204], [1900, 208], [1900, 236], [360, 230], [200, 238], [60, 230], [-1500, 236]], '#5f8a9a'); for (let n = 0; n < 40; n++) { const x = -500 + ((n * 47 + now * 12) % 1400); limb([[x, 212 + (n % 4) * 5], [x + 14, 212 + (n % 4) * 5]], 'rgba(255,220,190,.4)', 1.6); }
        flat(240, '#c79c70'); for (let n = 0; n < 22; n++) mini(-250 + n * 21 + s * 12, 254 + (n % 3) * 7, 1.25, TONE[(n * 3) % 7], now); for (const [x, k, l] of [[318, 0.62, 1], [384, 0.7, 1], [450, 0.62, 0.8]]) tent(x, 270, k, l * ramp(s, 1, 4)); });
    },
    sihon({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 34, 14], hills: ['#a89a80', '#988a68'], y: 192 });
      lens(v, 1, () => { flat(220, '#c4a068'); for (const [x, k] of [[420, 0.9], [474, 0.75], [520, 0.9]]) house(x, 226, k); const d = p.down, m = ramp(s, 0, 5) * (1 - d); S.dust(236, now, 0.18);
        for (let r = 0; r < 3; r++) for (let n = 0; n < 10; n++) { soldier(170 - n * 20 - r * 8 + m * 18 + d * 40, 230 + r * 15, 1.8, n % 2 ? '#8a7a5a' : '#5f7f94', '#a26a44'); if (d < 0.5) soldier(262 + n * 20 + r * 8 - m * 18, 230 + r * 15, 1.8, n % 2 ? '#7a2f2f' : '#8c4a34', '#a0653f'); }
        if (d < 0.5) { banner(300, 236, 74, '#8c2f34', now, -1); banner(400, 240, 74, '#8c2f34', now, -1); } else { for (const [x, y, q] of [[268, 250, 0.2], [312, 262, -0.15], [350, 246, 0.1], [396, 258, 0.3]]) { limb([[x - 26, y + q * 20], [x + 30, y - q * 20]], '#a8824a', 3); poly([[x + 28, y - q * 20 - 4], [x + 40, y - q * 26], [x + 28, y - q * 20 + 4]], '#d9dfe2'); } limb([[300, 270], [250, 254]], '#d8b777', 3); poly([[250, 254], [286, 262], [282, 276], [262, 268], [240, 270]], '#8c2f34'); oval(336, 268, 17, 9, '#a87438'); oval(336, 266, 13, 6, '#c9964a'); }
        banner(150 + d * 30, 238, 78, '#3f6f8f', now); });
    },
    /** 灵临到他身上：只用光 */
    spirit({ s, now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [340, 120, 17], hills: ['#a08a98', '#8c8a78'], y: 194 });
      lens(v, 1, () => { ridge(226, 10, '#9a9468', 0.012, 2); flat(240, '#ab9a66'); const x = lerp(170, 236, s / 8); for (let n = 0; n < 18; n++) soldier(x - 66 - (n % 9) * 24, 246 + Math.floor(n / 9) * 14 + Math.abs(Math.sin(now * 5 + n)) * 1.4, 1.9, n % 2 ? '#8a7a5a' : '#6f7f5a', '#a26a44'); for (const [q, y] of [[70, 238], [330, 240], [420, 252]]) bush(q, y, 1, '#7f8a54');
        above(x, 250, ramp(s, 0.5, 2.5), now); shadow(x, 260); jeph(x, 260, { face: 1, step: now * 5, rim: ramp(s, 0.5, 2.5) * 0.7, rimC: '255,240,200' }); });
    },
    /** 夜里，他一个人在坡上许愿。天上没有光落下来 */
    vow({ now, p, B }) {
      const v = cam(p, now); sky('night', v, now, { sun: [60, 20, 10], hills: ['#262c52', '#1f2444'], y: 176 });
      lens(v, 1, () => { ridge(206, 14, '#22264a', 0.012, 1); const F = B.at.startsWith('话说') ? 1 : p.fires; for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { const x = 236 + n * 23 + (r % 2) * 11, y = 186 + r * 10, a = F * (0.75 + 0.25 * Math.sin(now * 5 + n * 3 + r)); oval(x, y, 1.7, 2.6, `rgba(255,176,96,${a})`); } glow(350, 200, 130, 0.3 * F, '255,150,80');
        poly([[-1500, 262], [40, 238], [180, 236], [250, 256], [400, 300], [1900, 340], [1900, 1100], [-1500, 1100]], '#2c2a40'); for (let n = 0; n < 26; n++) { const x = -160 + n * 14, y = 246 + (n % 3) * 7; limb([[x, y], [x + Math.sin(now * 1.3 + n) * 2, y - 9]], '#47466a', 2); }
        tent(-40, 246, 0.9, 0.5); jeph(154, 242, { face: 1, breath: br(now), nod: p.bow * 0.7, h1: [lerp(8, 29, p.up), lerp(-42, -98, p.up)], h2: [lerp(5, 23, p.up), lerp(-41, -98, p.up)], rim: 0.3, rimC: '150,168,220' });});
    },
    fight({ s, now, p }) {
      const v = cam(p, now); sky('storm', v, now, { hills: ['#4a5058', '#3f444a'], y: 192 });
      lens(v, 1, () => { flat(220, '#7a6a54'); const u = ramp(s, 0, 6); for (let r = 0; r < 4; r++) for (let n = 0; n < 11; n++) { soldier(150 - n * 19 - r * 7 + u * 90, 228 + r * 13 + Math.abs(Math.sin(now * 7 + n + r)) * 2, 1.7, n % 2 ? '#a08a5a' : '#8a7a5a', '#a26a44'); soldier(270 + n * 19 + r * 7 + u * 100, 228 + r * 13 + Math.abs(Math.sin(now * 7 + n + r)) * 2, 1.7, n % 3 ? '#5c343a' : '#5a3a78', '#a0653f'); }
        banner(110 + u * 90, 232, 78, '#c98a4a', now); banner(330 + u * 100, 234, 78, '#5a3a78', now, -1); S.dust(250, now, 0.22, '200,180,150'); jeph(190 + u * 92, 268, { face: 1, k: 0.62, step: now * 8, lean: 0.2, h1: [30, -88] }); });
    },
    /** 二十座城，旗子一面一面放下来 */
    towns({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 120, 16], hills: ['#8a5570', '#6d4a5c'], y: 160 });
      lens(v, 1, () => { for (const [y, c] of [[176, '#8f6e60'], [214, '#a07c64'], [252, '#b08a6a']]) ridge(y, 9, c, 0.012, y); CITY.forEach(([x, y, k], n) => { house(x - 16 * k, y, k * 0.8, 0, '#cfae86', '#ab8a66'); house(x + 34 * k, y + 2, k, 0, '#c9a67e', '#a5835f'); const d = ramp(s, 0.5 + n * 0.24, 1.1 + n * 0.24); if (d < 0.97) banner(x + 8 * k, lerp(y - 40 * k, y - 4, d), 50 * k * (1 - d * 0.6), '#5a3a78', now, 1 - d); }); });
    },
    /** 回家的路 */
    road({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 32, 15], hills: ['#a5b295', '#8fa37c'], y: 194 });
      lens(v, 1, () => { ridge(224, 12, '#a3b07a', 0.011, 5); flat(238, '#b5b27c'); for (const [x, y, k] of [[306, 220, 0.6], [340, 216, 0.5], [374, 221, 0.66], [410, 217, 0.5]]) house(x, y, k); tree(286, 224, 0.42); poly([[326, 224], [334, 224], [260, 252], [-1500, 340], [-1500, 270], [180, 250]], '#dcc598');
        const x = lerp(120, 206, s / 7); for (let n = 0; n < 5; n++) soldier(x - 70 - n * 30, 262 + (n % 2) * 7 + Math.abs(Math.sin(now * 5 + n)), 2.6, n % 2 ? '#8a7a5a' : '#6f7f5a', '#a26a44'); shadow(x, 264); jeph(x, 264, { face: 1, step: now * 5.4, k: 0.95 }); });
    },
    hill, hillD: hill,
    /** 从山上看家 */
    below({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 140, 17], hills: ['#a0788a', '#80607a'], y: 168 });
      lens(v, 0.8, () => { flat(182, '#8f7a78'); poly([[250, 186], [256, 186], [310, 226], [286, 226]], '#a8928a'); for (const [x, y, k] of [[250, 188, 0.24], [278, 194, 0.2], [226, 195, 0.2], [304, 188, 0.19]]) house(x, y, k, 0, '#d8bd98', '#b59a78'); });
      lens(v, 1, () => { poly([[-1500, 236], [40, 226], [200, 236], [300, 262], [460, 320], [1900, 420], [1900, 1100], [-1500, 1100]], '#6d6258'); for (let n = 0; n < 34; n++) { const x = -200 + n * 14; limb([[x, 240 + (n % 3) * 6], [x + Math.sin(now * 1.3 + n) * 3, 229 + (n % 3) * 6]], '#8f8068', 2); }
        person('f1', 116, 240, { k: 0.95, face: 1, breath: br(now, 1) }); person('daughter', 166, 242, { k: 0.95, face: 1, breath: br(now), nod: 0.14 }); });
    },
    /** 两个月：月亮圆了两回 */
    moons({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: null });
      const u = s < 1.8 ? lerp(0.12, 0.5, s / 1.8) : s < 3.4 ? 0.5 : lerp(0.5, 1.5, cl((s - 3.4) / 3)), q = ov(u), a = Math.sin(Math.PI * q), mx = lerp(70, 330, q), my = 92 - Math.sin(Math.PI * q) * 44, r = 15;
      lens(v, 0.14, () => { glow(mx, my, 84, 0.5 * a, '210,220,255'); const e = Math.min(1, a * 5); fade(e, () => { oval(mx, my, r, r, '#2a3260'); const wax = q < 0.5, k = Math.cos(TAU * q); g.beginPath(); g.arc(mx, my, r, -Math.PI / 2, Math.PI / 2, !wax); g.ellipse(mx, my, Math.max(0.01, Math.abs(k) * r), r, 0, Math.PI / 2, -Math.PI / 2, wax ? k > 0 : k < 0); g.closePath(); g.fillStyle = '#f1ecd8'; g.fill(); }); });
      lens(v, 0.28, () => ridge(190, 28, '#262d56', 0.011, 1)); lens(v, 0.5, () => ridge(204, 16, '#1f2548', 0.016, 4));
      lens(v, 1, () => { ridge(230, 8, '#232543', 0.009, 2); flat(248, '#1e2039'); tree(76, 242, 1.35, '#243a50', '#1c2e42'); [['f3', 160, 1], ['f1', 184, 1], ['daughter', 210, 1], ['f2', 252, -1], ['f4', 278, -1]].forEach(([w, x, f], n) => person(w, x, 252, { k: 0.8, face: f, sit: 1, seat: 10, legs: 'cross', nod: 0.12 + (n % 2) * 0.1, breath: br(now, n) })); });
    },
    /** 山和天，没有人，没有光落下来 */
    empty({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#8f8098', '#7c7688'], y: 190 });
      lens(v, 1, () => { tree(300, 238, 1.4, '#6d7a66', '#5a6656'); slope(now, '#857f72', '#777264', '#968f78'); rock(120, 246, 1.1, '#8f8580', '#766c6a'); });
    },
    /** 每年四天：女子们上山；yr 走过几个年头，草黄了又绿 */
    years({ s, now, p, B }) {
      const long = B.at.startsWith('已经'), v = cam(p, now), y = p.yr, k = 0.5 + 0.5 * Math.cos(y * Math.PI); sky('day', v, now, { sun: [long ? lerp(60, 340, ov(s / 3.4)) : 310, 30, 14], hills: ['#a9b5a8', '#93a28c'], y: 194 });
      const G = [122, 156, 92], Y = [204, 172, 98], G2 = [108, 142, 82], Y2 = [190, 156, 86], G3 = [152, 184, 116], Y3 = [226, 200, 130];
      lens(v, 1, () => {
        if (long) { ridge(226, 9, mix(Y, G, k), 0.009, 2); flat(238, mix(Y2, G2, k)); for (const [x, q, n] of [[120, 0.9, 0], [178, 0.75, 0.3], [232, 0.95, 0.6], [292, 0.8, 0.9], [60, 0.7, 1.2], [346, 0.9, 1.5]]) house(x, 238 + (n % 0.6) * 10, q * (0.25 + 0.75 * ramp(y, n * 0.9, n * 0.9 + 0.5))); for (let n = 0; n < 9; n++) S.sheep(40 + n * 40 + Math.sin(now * 0.4 + n) * 5, 268 + (n % 3) * 7, 0.8, now, '#f2ead9', n % 2 ? 1 : -1, 1); tree(400, 242, 0.7 + 0.35 * y); mini(150, 256, 1.4, TONE[1], now, 0); mini(256, 258, 1.4, TONE[2], now, 0); return; }
        tree(340, 226, 1.2, mix([176, 146, 78], [95, 138, 92], k), mix([150, 122, 64], [77, 116, 80], k));
        poly([[-1500, 330], [-100, 276], [120, 252], [300, 226], [420, 220], [1900, 214], [1900, 1100], [-1500, 1100]], mix(Y, G, k)); poly([[-1500, 356], [-100, 296], [140, 268], [310, 232], [330, 232], [170, 280], [-80, 320], [-1500, 400]], mix([226, 200, 150], [196, 190, 140], k));
        for (let n = 0; n < 90; n++) { const x = -520 + RN[n] * 1300, y0 = x < 120 ? lerp(276, 252, (x + 100) / 220) : lerp(252, 226, cl((x - 120) / 180)), yy = Math.min(330, y0 + 40 + RN[n + 90] * 50); limb([[x, yy], [x + Math.sin(now * 1.4 + n) * 3, yy - 11]], mix(Y3, G3, k), 2); }
        const W = ['woman', 'f1', 'woman2', 'f4', 'f3', 'woman', 'f2']; W.forEach((w, n) => { const u = ov(now * 0.028 + n * 0.143), x = lerp(-130, 330, u), yy = x < 140 ? lerp(306, 272, (x + 130) / 270) : lerp(272, 232, (x - 140) / 190), e = Math.min(1, (1 - u) * 14, u * 14); fade(e, () => person(w, x, yy, { k: lerp(0.98, 0.62, u), face: 1, step: now * 5 + n, nod: 0.12 })); }); });
    },
    last({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 146, 20], hills: ['#94607a', '#74506e'], y: 192 });
      lens(v, 1, () => { tree(66, 240, 1.5, '#5a5a58', '#4a4a4c'); slope(now, '#6f5f58', '#625250', '#917a68'); for (let n = 0; n < 9; n++) { const x = 132 + n * 22, w = ['woman', 'f1', 'woman2', 'f4', 'f2', 'f3', 'woman2', 'f1', 'woman'][n]; person(w, x, 246 + (n % 2) * 6, { k: 0.62, face: x < 212 ? 1 : -1, sit: 1, seat: 10, legs: 'cross', nod: 0.16 + (n % 3) * 0.05, breath: br(now, n) }); } });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
