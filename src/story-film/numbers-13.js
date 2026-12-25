// 《民数记》第 13 章，「讲成故事」的写法：十二个人去看那块地，抬回一挂要两个人抬的葡萄；十个人说上不去，话越传越大，最后「我们看自己像蚱蜢」。
// 主角迦勒，旁边一个无名的孩子（第 14 章还是他）。人是平涂的（people.js），上帝只用上面来的光。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { mix } from './exodus-stage.js';

const MORE = {
  // 迦勒这一年四十岁：衣服和《约书亚记》里一样，头发胡子还是黑的
  calebyoung: { ...FOLK.caleb, hair: '#2f211c', beard: '#2f211c' }, father: { ...FOLK.brother, top: '#7a5478', cloth: '#7a5478', shade: '#5c3e5b', sash: '#e0c890' }, mother: { ...FOLK.woman2, top: '#b07a48', cloth: '#b07a48', shade: '#8c5e35', sash: '#f1ead8', wrap: '#4fa39a', band: '#f0d489' }, kid: FOLK.child,
  scout1: { ...FOLK.brother, gown: 0 }, scout2: { ...FOLK.brother2, gown: 0 }, scout3: { ...FOLK.man2, gown: 0 }, scout4: { ...FOLK.simeon, gown: 0 }, scout5: { ...FOLK.reuben, gown: 0, wrap: '#d8c79a', band: '#55632c' },
  giant: { ...FOLK.goliath }, giant2: { ...FOLK.goliath, cloth: '#7a4a3a', top: '#7a4a3a', shade: '#5c362b', turban: '#6a3a30' }, dim: { ...FOLK.man, skin: '#3a2236', hair: '#3a2236', top: '#3a2236', cloth: '#3a2236', shade: '#3a2236', sash: '#3a2236', edge: '#3a2236', beard: '#3a2236' },
};
const TEN = ['scout1', 'scout2', 'scout3', 'scout4', 'scout5'], FOLKS = ['man2', 'woman', 'elder', 'brother2', 'woman2', 'man', 'reuben', 'judah', 'woman', 'brother'], un = (x) => ((x % 1) + 1) % 1;
const parts = (S) => {
  const { poly, limb, box, oval, glow, put, lens, person } = S;
  /** 一大挂葡萄，从 (x, y) 垂下来，k 1 时高约 84；wilt 叶子蔫了 */
  const grapes = (x, y, k = 1, wilt = 0, rot = 0) => put(x, y, k, () => { limb([[-26, -5], [0, 0], [24, -6]], '#7a5232', 5); for (const [u, w, f] of [[-24, -4, -1], [22, -6, 1], [2, -8, 1]]) put(u, w, 1, () => { const c = wilt > 0.5 ? '#8a8448' : '#5f9150', d = wilt > 0.5 ? '#6d6838' : '#477540'; poly([[0, 0], [10, -12], [22, -9], [20, 1], [27, 9], [14, 11], [8, 18], [2, 9]], c); limb([[1, 1], [19, 3]], d, 1.6); }, wilt * 0.9, f); for (let r = 0; r < 9; r++) { const m = [4, 6, 6, 6, 5, 4, 3, 2, 1][r]; for (let n = 0; n < m; n++) { const u = (n - (m - 1) / 2) * 11.4 + (RN[r * 7 + n] - 0.5) * 3, w = 8 + r * 9; oval(u, w, 7, 7, ['#6b3a80', '#5a2f70', '#7d4892'][(r + n) % 3]); oval(u - 2, w - 2.4, 2, 1.7, 'rgba(236,206,250,.75)'); } } }, rot);
  /** 摊在布上的果子：葡萄横放着，旁边石榴、无花果。中点 (x, y) */
  const heap = (x, y, k = 1, wilt = 0) => put(x, y, k, () => { poly([[-62, -2], [-48, -12], [54, -12], [68, 0], [52, 7], [-50, 7]], '#e6d8b4'); limb([[-60, -2], [-50, 6], [52, 6], [66, 0]], '#b8433a', 2); grapes(-30, -18, 0.82, wilt, -1.25); for (const [u, w] of [[46, -9], [34, -5]]) { oval(u, w, 7.4, 7, '#c23f3a'); poly([[u - 3, w - 6], [u - 3, w - 11], [u, w - 8], [u + 3, w - 11], [u + 3, w - 6]], '#a8322c'); } for (const [u, w] of [[52, 0], [43, 2]]) oval(u, w, 5, 5.4, '#5d3f68'); });
  /** 北边那道山（往里看，在天边），h 有多高 */
  const north = (v, h = 46, c = '#7f9dbd', d = '#6785aa') => { lens(v, 0.3, () => S.ridge(206, h, c, 0.012, 2.2)); lens(v, 0.36, () => S.ridge(212, h * 0.5, d, 0.019, 0.6)); };
  /** 蚱蜢，朝右；脚在 (x, y) */
  const hopper = (x, y, k = 1, leap = 0, rot = 0) => put(x, y, k, () => { limb([[-3, -6], [-9, -15 + leap * 9], [-16 - leap * 5, leap * 2]], '#5d8a34', 2.4); limb([[4, -5], [6, 0]], '#5d8a34', 1.6); limb([[8, -6], [11, 0]], '#5d8a34', 1.6); poly([[-18, -7], [-4, -11], [10, -10], [15, -7], [10, -3], [-6, -3]], '#8ab84a'); poly([[-19, -8], [-2, -11], [6, -8], [-6, -5]], '#6f9c3a'); oval(13, -8, 4, 4.4, '#9ccb58'); limb([[14, -11], [22, -19]], '#5d8a34', 1); oval(14.4, -9, 1.2, 1.4, '#2f3a1c'); }, rot);
  /** 一群站着的百姓（大人），x 列表 */
  const people = (xs, y, now, { k = 0.94, face = 1, nod = 0, o = 0, f = () => ({}) } = {}) => xs.forEach((x, i) => person(FOLKS[(i + o) % 10], x, y - (i % 2) * 7, { k: k * (0.94 + RN[i + 7] * 0.1), face, nod, breath: Math.sin(now * 1.3 + i) * 0.5, ...f(i) }));
  const sand = (y, c, d) => { S.flat(y, c); for (let n = 0; n < 34; n++) oval(-500 + RN[n + 3] * 1400, y + 12 + RN[n + 70] * 80, 12 + RN[n + 90] * 14, 2, d); };
  return { grapes, heap, north, hopper, people, sand };
};
const MUSTER = { cx: 200, cy: 150, z: 0.9, n: 0, cal: 0, look: 0, jos: 0, hand: 0, point: 0, count: 0, give: 0 };
const FRUIT = { cx: 200, cy: 150, z: 0.9, come: 1, touch: 0, hush: 0, back: 0, cal: 0, arm: 0, ten: 0, turn: 0, smile: 0 };
const NIGHT = { cx: 210, cy: 140, z: 0.9, grow: 0.2, shrink: 0 };
const START = {
  edge: { cx: 200, cy: 170, z: 1.6, dots: -1, day: 0 }, edgeIn: { cx: 200, cy: 150, z: 1.3, dots: 0, day: 1 },
  call: { cx: 200, cy: 150, z: 0.85, beam: 0 },
  muster: MUSTER, brief: { ...MUSTER, n: 10, cal: 1, jos: 2, cx: 300, z: 1.2 },
  go: { cx: 150, cy: 160, z: 1.1, far: 0, run: 0 },
  walk: { cx: 200, cy: 150, z: 1, lush: 0, load: 0, peak: 0 }, walkN: { cx: 200, cy: 150, z: 0.8, lush: 1, load: 0, peak: 1 }, walkL: { cx: 200, cy: 160, z: 1.6, lush: 1, load: 1, peak: 0 },
  soil: { cx: 200, cy: 170, z: 1.3, squeeze: 0 },
  hebron: { cx: 200, cy: 190, z: 1, out: 0, hop: 0 },
  valley: { cx: 230, cy: 120, z: 1.1, cut: 0, eat: 0 },
  fruit: { ...FRUIT, come: 0, cx: 220, z: 1.2 }, buzz: { ...FRUIT, back: 0.6, cx: 160, z: 1 },
  land: { cx: 40, cy: 150, z: 1, n: 0 },
  night: NIGHT, night2: { ...NIGHT, grow: 1, shrink: 1, cx: -120, z: 1.3 },
  hopper: { cx: 140, cy: 220, z: 2.6 },
  left: { cx: 200, cy: 200, z: 2, cry: 0 },
};
export const BEATS = chain(START, [
  ['踮起脚往北看', 'edge', 6, { cx: 206, cy: 162, z: 1.9 }],
  ['沙地的尽头有一道山', 'edge', 7, { cx: 200, cy: 128, z: 0.8 }],
  ['光落在摩西的帐篷前面', 'call', 7, { cx: 200, cy: 142, z: 1.05, beam: 1 }],
  ['你派人去察看迦南地', 'call', 7, { cx: 214, cy: 168, z: 1.8, beam: 1 }],
  ['叫到名字的，就走到前面来', 'muster', 7, { cx: 170, cy: 142, z: 0.86, n: 10 }],
  ['走出来的是迦勒', 'muster', 6, { cx: 190, cy: 172, z: 1.8, cal: 1 }],
  ['他先看的不是摩西', 'muster', 6, { cx: 200, cy: 158, z: 2.5, look: 1 }],
  ['以法莲支派出来的人', 'muster', 5, { cx: 240, cy: 150, z: 1.3, look: 0, jos: 1 }],
  ['摩西把手放在他肩上', 'muster', 7, { cx: 306, cy: 166, z: 2.1, hand: 1 }],
  ['十二个人，齐了', 'muster', 6, { cx: 160, cy: 140, z: 0.82, hand: 0, jos: 2 }],
  ['摩西用杖指着北边', 'brief', 6, { cx: 316, cy: 146, z: 1.5, point: 1 }],
  ['城有没有墙', 'brief', 6, { cx: 260, cy: 150, z: 1.1, point: 0.3 }],
  ['两只手都不够用了', 'brief', 6, { cx: 118, cy: 162, z: 2.4, count: 1, point: 0 }],
  ['带些那地的果子回来', 'brief', 6, { cx: 296, cy: 160, z: 1.7, give: 1, count: 0 }],
  ['孩子跟在后面跑了一段', 'go', 8, { cx: 220, cy: 140, z: 0.95, far: 1, run: 1 }],
  ['只有石头和干河床', 'walk', 7, { cx: 210, cy: 160, z: 1.15 }],
  ['脚底下慢慢变了', 'walk', 8, { cx: 190, cy: 136, z: 0.85, lush: 1 }],
  ['在手心里捏得成一团', 'soil', 7, { cx: 224, cy: 200, z: 2.7, squeeze: 1 }],
  ['从南走到北', 'walkN', 7, { cx: 210, cy: 132, z: 0.82 }],
  ['路上，他们来到希伯仑', 'hebron', 7, { cx: 210, cy: 96, z: 0.72 }],
  ['城门开了，走出来三个人', 'hebron', 7, { cx: 282, cy: 126, z: 0.92, out: 1 }],
  ['十二个探子趴在石头后面', 'hebron', 8, { cx: 96, cy: 238, z: 2.5, hop: 1 }],
  ['看见了葡萄', 'valley', 6, { cx: 222, cy: 118, z: 1.35 }],
  ['两个人用杠子抬着', 'valley', 7, { cx: 214, cy: 156, z: 1.1, cut: 1 }],
  ['迦勒摘了一颗放进嘴里', 'valley', 6, { cx: 84, cy: 166, z: 2.3, eat: 1 }],
  ['他们又带上石榴和无花果', 'walkL', 7, { cx: 176, cy: 166, z: 1.45 }],
  ['第四十天', 'edgeIn', 8, { cx: 262, cy: 150, z: 1.25, dots: 1 }],
  ['葡萄放在地上', 'fruit', 7, { cx: 190, cy: 142, z: 0.8, come: 1 }],
  ['孩子伸出一根手指', 'fruit', 6, { cx: 172, cy: 206, z: 2.5, touch: 1 }],
  ['那里果然流着奶和蜜', 'fruit', 6, { cx: 330, cy: 156, z: 1.35, touch: 0, ten: 0.5 }],
  ['有人笑出了声', 'fruit', 5, { cx: 60, cy: 160, z: 1.5, smile: 1 }],
  ['说话的人停了一下', 'fruit', 7, { cx: 266, cy: 150, z: 2.1, smile: 0, ten: 0.15 }],
  ['南边有亚玛力人', 'land', 9, { cx: 420, cy: 142, z: 0.9, n: 1 }],
  ['他每数一个', 'buzz', 6, { cx: 90, cy: 156, z: 1.25, back: 1, hush: 1 }],
  ['迦勒走到葡萄前面', 'buzz', 6, { cx: 226, cy: 156, z: 1.45, cal: 1, arm: 1, hush: 0 }],
  ['我们一定要上去，占领那地', 'buzz', 7, { cx: 240, cy: 158, z: 2.2, arm: 0.5 }],
  ['我们不能上去攻打那些人', 'buzz', 6, { cx: 330, cy: 156, z: 1.4, arm: 0, ten: 1, turn: 1 }],
  ['百姓看看迦勒', 'buzz', 6, { cx: 200, cy: 146, z: 0.95, ten: 0.4 }],
  ['一堆火一堆火地讲给大家听', 'night', 7, { cx: 150, cy: 134, z: 0.75 }],
  ['是吞吃自己居民的地', 'night', 6, { cx: 190, cy: 160, z: 1.4, grow: 0.5 }],
  ['连拿非林人也说出来了', 'night', 6, { cx: 300, cy: 116, z: 1, grow: 1 }],
  ['孩子往父亲怀里缩', 'night', 6, { cx: 96, cy: 190, z: 2.3, shrink: 1 }],
  ['我们看自己像蚱蜢', 'hopper', 8, { cx: 192, cy: 176, z: 1.45 }],
  ['迦勒站在火光外面', 'night2', 7, { cx: -186, cy: 160, z: 1.7 }],
  ['那挂葡萄还放在营地中间', 'left', 6, { cx: 200, cy: 196, z: 1.7 }],
  ['传出了第一声哭', 'left', 7, { cx: 230, cy: 136, z: 0.8, cry: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), Z = sinaiStage(S), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, tent, rock, bush, staff } = S, { grapes, heap, north, hopper, people, sand } = parts(S);
  const SAND = ['#d8b47c', 'rgba(130,84,50,.2)'], NSAND = ['#3b3a5e', 'rgba(16,14,40,.3)'];
  /** 营地外的沙地，天边一道青山；北边在画面里头 */
  const outlook = (v, now, kind = 'day') => { S.sky(kind, v, now, { sun: [330, 34, 15], hills: null }); north(v, 62); lens(v, 0.6, () => box(-1600, 212, 3600, 900, '#dfc08c')); };
  /** 十二个人排成一队，远近由 u 定：0 在天边，1 到跟前。load 抬着葡萄 */
  const file = (u, now, load, away) => { const k = lerp(0.07, 0.62, u * u), y = lerp(215, 243, u), X = lerp(238, 262, u) + (away ? 0 : lerp(30, 70, u)); if (u < 0.03) return; for (let i = 11; i >= 0; i--) { const x = X + (i - 5.5) * 40 * k, who = i === 3 ? 'calebyoung' : i === 8 ? 'joshua' : TEN[i % 5]; person(who, x, y + (i % 2) * 4 * k, { k, face: away ? 1 : -1, step: now * 5 + i, ...(load && (i === 5 || i === 7) ? { h1: [4, -78] } : {}) }); if (load && i === 5) { limb([[X - 1.2 * 40 * k, y - 80 * k], [X + 2.2 * 40 * k, y - 80 * k]], '#7a5232', 5 * k); grapes(X + 0.5 * 40 * k, y - 78 * k, 0.72 * k, 0, Math.sin(now * 5) * 0.1); } } };
  const boulder = (x, y, k) => put(x, y, k, () => { poly([[-70, 0], [-58, -34], [-30, -52], [22, -54], [52, -36], [70, 0]], '#b08a68'); poly([[18, 0], [28, -30], [22, -54], [52, -36], [70, 0]], '#8f6c52'); poly([[-58, -34], [-30, -52], [22, -54], [4, -44], [-30, -38]], '#cba680'); });
  const kidOn = (x, y, o) => person('kid', x, y, { k: 0.62, ...o });
  const edge = ({ now, p }) => { const v = cam(p, now); outlook(v, now, p.day ? 'day' : 'dawn'); lens(v, 1, () => { sand(222, ...SAND); if (p.dots >= 0) file(cl(p.dots) * 0.66, now, 1, 0); rock(400, 262, 0.7); rock(40, 240, 0.9); boulder(186, 252, 1.05); kidOn(182, 197 - (p.dots > 0 ? Math.abs(Math.sin(now * 5)) * 3 : 0), { face: 1, nod: -0.16, h1: p.dots > 0.1 ? [16, -86] : [10, -92], h2: p.dots > 0.1 ? [-6, -84] : undefined }); tent(-60, 246, 1.1); }); };
  const muster = ({ now, p }) => {
    const v = cam(p, now); S.sky('day', v, now, { sun: [330, 24, 15], hills: null }); north(v, 58);
    lens(v, 0.6, () => { box(-1600, 212, 3600, 900, '#cfa973'); Z.camp(now, { y: 226, rows: 2, k: 0.7, people: 0.3 }); });
    lens(v, 1, () => {
      sand(224, ...SAND); tent(440, 240, 1.3);
      for (let i = 0; i < 10; i++) { const t = cl(p.n - i), x = lerp(-330, 130 - i * 27, t); if (t > 0.01) person(TEN[i % 5], x, 236 - (i % 2) * 8, { k: 0.96, step: t < 0.98 ? now * 7 + i : null, ...(i === 0 && p.count > 0.05 ? { h1: [lerp(6, 22, p.count), lerp(-40, -66, p.count)], h2: [lerp(-5, 25, p.count), lerp(-40, -60 + Math.sin(now * 4) * 3, p.count)], nod: 0.25 * p.count } : {}) }); }
      if (p.cal > 0.01) { const x = lerp(-60, 196, p.cal), f = p.look > 0.5 ? -1 : 1; person('calebyoung', x, 242, { face: f, step: p.cal < 0.98 ? now * 7 : null, nod: -0.12 * p.look }); limb([[x - 9 * f, 164], [x + 8 * f, 196]], '#6b4530', 2.4); oval(x + 9 * f, 203, 7, 10, '#7a5232', 0.2 * f); }
      if (p.jos > 0.01) { const a = cl(p.jos), b = cl(p.jos - 1), x = lerp(lerp(-20, 290, a), 232, b), mv = (a > 0.02 && a < 0.98) || (b > 0.02 && b < 0.98); person('joshua', x, 246, { face: b > 0.02 && b < 0.98 ? -1 : 1, step: mv ? now * 7 : null, nod: 0.16 * p.hand }); }
      const pt = p.point, gv = p.give; person('aaron', 384, 238, { face: -1 });
      person('mosesold', 334, 242, { face: -1, h1: p.hand > 0.02 ? [lerp(8, 37, p.hand), lerp(-42, -76, p.hand)] : pt > 0.02 ? [lerp(16, 34, pt), lerp(-50, -84, pt)] : [lerp(16, 30, gv), lerp(-50, -60, gv)], h2: [-14, -52] });
      if (pt > 0.02 && p.hand < 0.02) limb([[334 - 20 * pt, 200 - 22 * pt], [334 - lerp(16, 78, pt), lerp(140, 118, pt)]], '#8a5a34', 3.4); else staff(348, 242, 100);
    });
  };
  const walk = ({ now, p }) => {
    const v = cam(p, now), L = p.lush, off = now * 24, wr = (x, w) => un(x / w) * w, G = mix('#c99a64', '#6f9a58', L);
    S.sky('day', v, now, { sun: [330, 22, 15], hills: null }); if (p.peak) lens(v, 0.2, () => { poly([[-200, 230], [-40, 120], [60, 60], [120, 26], [160, 40], [200, 24], [270, 74], [400, 130], [620, 230]], '#8a9fc0'); poly([[60, 60], [120, 26], [160, 40], [200, 24], [270, 74], [232, 70], [206, 84], [176, 62], [140, 80], [112, 62], [84, 74]], '#f7f4ec'); });
    lens(v, 0.25, () => S.ridge(204, 60, mix('#c08a68', '#7fa884', L), 0.012, 2)); lens(v, 0.4, () => { S.ridge(214, 40, mix('#a87052', '#5f8f64', L), 0.016, 5); if (L > 0.05) for (let n = 0; n < 16; n++) S.bush(-420 + wr(n * 90 - off * 0.35, 1440), 204 + (n % 3) * 5, 0.8 * L, '#467a50'); });
    lens(v, 0.7, () => { box(-1600, 214, 3600, 900, mix('#d8ae74', '#8db267', L)); for (let n = 0; n < 9; n++) { const x = -500 + wr(n * 160 - off * 0.7, 1440); if (n % 2 && L > 0.05) S.tree(x, 222, 0.85 * L, '#4f8a58', '#3a6e48'); else if (L < 0.7) rock(x, 222, 0.8 * (1 - L) + 0.05, '#b98a68', '#95694c'); } });
    lens(v, 1, () => { S.flat(226, G); if (L < 0.95) for (let n = 0; n < 14; n++) { const x = -500 + wr(n * 103 - off * 2, 1440), y = 250 + (n % 4) * 12; fade(1 - L, () => limb([[x, y], [x + 16, y + 4], [x + 30, y - 1], [x + 44, y + 5]], '#94683f', 2)); } if (L > 0.05) for (let n = 0; n < 40; n++) { const x = -500 + wr(n * 36 - off * 2, 1440), y = 246 + (n % 5) * 12; for (const u of [-4, 0, 4]) limb([[x + u, y], [x + u * 1.8, y - 11 * L]], '#4f8248', 2); if (n % 5 === 0) oval(x, y - 13 * L, 3 * L, 3 * L, '#e8c95a'); }
      for (let i = 11; i >= 0; i--) { const x = 396 - i * 36, who = i === 3 ? 'calebyoung' : i === 1 ? 'joshua' : TEN[i % 5], car = p.load && (i === 5 || i === 8), hold = p.load && !car && i % 3 === 0; if (p.load && (i === 6 || i === 7)) continue; person(who, x, 240 - (i % 2) * 5, { k: 0.9, step: now * 5.4 + i, ...(car ? { h1: [5, -78] } : hold ? { h1: [18, -56], h2: [14, -52] } : {}) }); if (hold) { oval(x + 17, 184, 11, 7, '#a8743f'); for (const u of [-6, 0, 6]) oval(x + 17 + u, 178, 4.6, 4.6, u ? '#c23f3a' : '#5d3f68'); } if (car && i === 5) { limb([[92, 168], [236, 168]], '#7a5232', 5); grapes(162, 170, 0.74, 0, Math.sin(now * 5.4) * 0.07); } }
    });
  };
  const fruit = ({ now, p }) => {
    const v = cam(p, now), bk = p.back * 26, d = 1 - p.come; S.sky('noon', v, now, { sun: [300, 10, 15], hills: null }); north(v, 50); lens(v, 0.6, () => { box(-1600, 212, 3600, 900, '#cfa973'); Z.camp(now, { y: 228, rows: 2, k: 0.75, people: 0 }); });
    lens(v, 1, () => {
      sand(222, ...SAND); Z.crowd(now, { x0: -420 - bk, x1: 70 - bk, y: 228, rows: 3, n: 40, k: 1.3, gap: 5 }); Z.crowd(now, { x0: 490, x1: 960, y: 228, rows: 3, n: 36, k: 1.3, gap: 5 });
      person('aaron', 456, 236, { face: -1 }); person('mosesold', 420, 240, { face: -1, h1: [16, -52] }); staff(404, 240, 98); const sh = 56 * p.cal;
      const wh = (i) => (p.turn && i % 2 ? { h1: [lerp(8, 34, p.ten), lerp(-42, -68, p.ten)] } : {});
      for (const [i, x, y] of [[4, 380, 232], [3, 346, 230], [2, 332, 246], [1, 300, 238]]) person(TEN[i], x + sh * 0.6, y, { k: 0.97, face: -1, ...wh(i) }); if (p.cal < 0.5) person('joshua', 372, 250, { face: -1, k: 0.97 }); else person('joshua', 286, 234, { face: -1, k: 0.97 });
      person(TEN[0], 262 + sh, 244, { face: -1, h1: [lerp(8, 34, p.ten), lerp(-42, -72 + Math.sin(now * 3) * 3, p.ten)], nod: 0.1 * (1 - p.ten) });
      people([64, 34, 2, -30, -62, -96], 238, now, { nod: 0, f: (i) => ({ lean: -0.1 * p.hush, ...(p.smile > 0.05 ? { h1: [lerp(8, 20, p.smile), lerp(-42, -84 + Math.sin(now * 7 + i) * 4, p.smile * (i % 3 ? 1 : 0.3))], nod: -0.15 * p.smile } : {}) }) });
      person('mother', 92 - bk, 242, { lean: -0.08 * p.hush }); person('father', 124 - bk, 244, { lean: -0.08 * p.hush, h1: p.back > 0.3 ? [16, -52] : undefined });
      heap(196, 250 - d * 40, 1); if (p.touch > 0.02) kidOn(lerp(140, 146, p.touch), 250, { lean: 0.35 * p.touch, h1: [30, lerp(-42, -26, p.touch)] }); else kidOn(142 - bk, 250, {});
      const cx = lerp(338, 252, p.cal); if (p.cal > 0.01 || p.back < 0.1) person('calebyoung', cx, 254, { face: -1, step: p.cal > 0.02 && p.cal < 0.98 ? now * 7 : null, h1: p.arm > 0.02 ? [lerp(8, 22, p.arm), lerp(-42, -104, p.arm)] : undefined, nod: p.turn && p.cal > 0.9 ? 0.05 : 0 });
    });
  };
  const night = ({ now, p }) => {
    const v = cam(p, now), f = 0.92 + 0.08 * Math.sin(now * 6); S.sky('night', v, now, { hills: ['#232a56', '#1d2248'], sun: [70, 8, 11] });
    lens(v, 0.6, () => { box(-1600, 212, 3600, 900, '#2f3058'); Z.camp(now, { y: 230, rows: 2, k: 0.8, lit: 0.7, people: 0, c: '#3b3454', d: '#2b2744' }); for (const x of [-260, 520, 660]) blaze(x, 236, 12, 16, now + x); });
    lens(v, 1, () => {
      sand(226, ...NSAND); oval(180, 252, 230, 26, 'rgba(255,160,80,.16)');
      // 大帐篷，火光照在上面
      poly([[232, 238], [256, 40], [330, 6], [440, 26], [520, 60], [560, 238]], '#8a5444'); poly([[232, 238], [256, 40], [330, 6], [300, 238]], '#a8674a'); limb([[330, 6], [330, -8]], '#b98d5a', 4); for (let n = 0; n < 6; n++) limb([[268 + n * 48, 40 + (n % 2) * 8], [256 + n * 54, 234]], 'rgba(60,30,40,.25)', 2); glow(250, 170, 200, 0.4 * f, '255,170,90');
      // 影子：说话的人越说，它越大
      g.save(); g.beginPath(); [[232, 238], [256, 40], [330, 6], [440, 26], [520, 60], [560, 238]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); const up = -84 - 8 * Math.sin(now * 1.6); person('dim', 346, 246, { k: lerp(1.1, 2.15, p.grow) * (1 + 0.012 * Math.sin(now * 7)), face: -1, lean: 0.12, h1: [30, up], h2: [22, up + 16] }); g.restore();
      person(TEN[0], 236, 246, { face: -1, lean: 0.12, h1: [30, up], h2: [22, up + 16] });
      limb([[158, 250], [202, 246]], '#5a3d2c', 6); limb([[162, 245], [200, 251]], '#6b4530', 6); blaze(180, 248, 40, 50, now, 1);
      for (const [w, x, y] of [['elder', -34, 236], ['woman', 2, 232], ['brother2', 34, 236]]) person(w, x, y, { sit: 1, seat: 10, legs: 'cross', nod: -0.08 });
      const h = p.shrink; person('mother', 62, 246, { sit: 1, seat: 10, legs: 'cross' }); person('father', 98, 250, { sit: 1, seat: 10, legs: 'cross', nod: 0.2 * h, h1: [lerp(20, 26, h), lerp(-18, -26, h)], h2: [18, lerp(-18, -34, h)] }); person('kid', lerp(136, 118, h), 250, { k: 0.6, face: 1, sit: 1, seat: 9, legs: 'cross', lean: -0.22 * h, nod: 0.1 * h }); if (h > 0.2) { limb([[98, 206], [116, 224], [130, 226]], '#7a5478', 9); oval(131, 226, 4, 4, '#a56b45'); }
      // 火光外面的迦勒
      tent(-290, 246, 1.5, 0, '#2f2b4a', '#25213e'); person('calebyoung', -196, 248, { nod: 0.08 }); glow(-150, 190, 60, 0.16, '255,170,90'); person('joshua', -232, 246, {});
    });
  };
  const { g } = K;
  return {
    edge, edgeIn: edge, muster, brief: muster, walk, walkN: walk, walkL: walk, fruit, buzz: fruit, night, night2: night,
    call({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [60, 150, 18] }); lens(v, 0.6, () => { box(-1600, 212, 3600, 900, '#9c6250'); Z.camp(now, { y: 230, rows: 2, k: 0.7, lit: 0.5, people: 0.2 }); }); lens(v, 1, () => { sand(226, '#a86f56', 'rgba(70,36,44,.25)'); tent(306, 240, 1.5); S.above(196, 236, p.beam, now); person('mosesold', 210, 242, { face: -1, nod: -0.24 * p.beam, h1: [24, -64], h2: [18, -58], rim: 0.6 * p.beam, rimC: '255,236,190' }); staff(230, 242, 96); }); },
    go({ now, p }) { const v = cam(p, now), u = p.far; outlook(v, now, 'dawn'); lens(v, 1, () => { sand(222, '#d2a878', SAND[1]); for (let n = 0; n < 24; n++) { const t = n / 24, k = lerp(0.9, 0.12, t); oval(lerp(150, 244, t) + (n % 2 ? 6 : -6) * k, lerp(290, 219, t ** 0.7), 5 * k, 1.8 * k, 'rgba(110,70,44,.35)'); } file(lerp(0.95, 0.36, u), now, 0, 1); tent(-40, 248, 1.3); person('mother', 20, 246, {}); const r = p.run, m = r > 0.02 && r < 0.97; kidOn(lerp(44, 150, r), 256, { step: m ? now * 9 : null, lean: m ? 0.16 : 0, h1: m ? undefined : [22, -88 + Math.sin(now * 4) * 4] }); }); },
    soil({ now, p }) {
      const v = cam(p, now), q = p.squeeze; S.sky('day', v, now, { sun: [330, 24, 15], hills: ['#7fa884', '#5f8f64'] }); lens(v, 0.6, () => { box(-1600, 212, 3600, 900, '#86ab62'); for (let n = 0; n < 9; n++) S.tree(-300 + n * 120, 224, 0.7, '#4f8a58', '#3a6e48'); });
      lens(v, 1, () => { S.flat(230, '#6f9a58'); poly([[196, 250], [228, 240], [290, 240], [312, 250], [286, 262], [220, 262]], '#4a3226'); for (let n = 0; n < 16; n++) oval(214 + RN[n] * 82, 245 + RN[n + 9] * 12, 5, 3, n % 2 ? '#5d4030' : '#392519'); for (let n = 0; n < 30; n++) { const x = -160 + n * 26; if (x > 190 && x < 310) continue; for (const u of [-4, 0, 4]) limb([[x + u, 256 + (n % 3) * 8], [x + u * 1.8, 244 + (n % 3) * 8]], '#4f8248', 2); }
        person('joshua', 96, 240, { nod: 0.1 }); const hy = lerp(-10, -40, ramp(q, 0, 0.6)); person('calebyoung', 188, 252, { sit: 1, seat: 18, lean: 0.35, nod: 0.3, h1: [42, hy], h2: [38, hy + 4] }); const X = 188 + 42, Y = 252 + hy; poly([[X - 11, Y - 3], [X - 7, Y - 11], [X + 1, Y - 13], [X + 9, Y - 9], [X + 12, Y - 2], [X, Y + 2]], '#3e291d'); oval(X - 2, Y - 8, 3, 2, '#5d4030'); for (let n = 0; n < 5; n++) { const t = un(now * 0.7 + n / 5); oval(X - 6 + n * 4, Y + t * (242 - Y), 1.5, 1.5, '#4a3226'); } limb([[X - 9, Y + 2], [X + 9, Y + 1]], '#96603c', 5); });
    },
    hebron({ now, p }) {
      const v = cam(p, now), o = p.out; S.sky('noon', v, now, { sun: [60, 20, 15], hills: ['#8fa884', '#75946a'] });
      lens(v, 1, () => {
        S.flat(232, '#b3a066'); box(120, -110, 1500, 344, '#c2a37c'); for (let r = 0; r < 11; r++) for (let n = 0; n < 22; n++) { const x = 120 + n * 74 + (r % 2) * 34, c = ['#cbad86', '#b8986f', '#d3b891', '#bd9f77'][Math.floor(RN[r * 22 + n] * 4)]; box(x + 1.5, -108 + r * 31, 71, 28, c, 3); } for (let n = 0; n < 24; n++) box(120 + n * 58, -136, 34, 28, '#b8986f', 2); box(120, -110, 10, 344, '#9c7f5c');
        for (const x of [180, 392]) { box(x, -156, 58, 390, '#b08f68'); box(x + 40, -156, 18, 390, '#957650'); for (let n = 0; n < 3; n++) box(x - 4 + n * 24, -172, 16, 18, '#b08f68', 1); limb([[x + 24, -80], [x + 24, -50]], '#4a352c', 7); }
        box(246, 26, 138, 210, '#8a6a48', 3); box(256, 36, 118, 200, '#2b2028', 2); const w = 58 * (1 - cl(o * 1.6)) + 8; box(256, 36, w, 200, '#6d4a32'); box(374 - w, 36, w, 200, '#6d4a32'); for (const y of [70, 130, 190]) { box(256, y, w, 6, '#c9a26a'); box(374 - w, y, w, 6, '#c9a26a'); }
        for (const [i, w2, x1, d] of [[0, 'giant2', 384, 0.3], [1, 'giant', 306, 0.12], [2, 'giant2', 226, 0]]) { const t = ramp(o, d + 0.1, 0.7 + d); if (o < 0.1 + d) continue; const X = lerp(315, x1, t); fade(ramp(t, 0, 0.25), () => person(w2, X, 238 + i * 4, { k: lerp(1.55, 1.8, t), face: -1, step: t < 0.97 ? now * 4 + i : null, h1: [16, -58] })); if (t > 0.3) limb([[X - 29, 246], [X - 29, 40]], '#6b4530', 5); }
        // 近处的石头后面
        for (const [x, y, i] of [[-30, 306, 0], [4, 300, 1], [36, 302, 2], [126, 306, 3], [-64, 304, 4]]) person(TEN[i], x, y, { k: 0.95, lean: 0.5, nod: -0.3 }); person('calebyoung', 82, 306, { k: 0.97, lean: 0.5, nod: -0.35 });
        for (const [x, y, k] of [[-120, 290, 1.4], [150, 292, 1]]) boulder(x, y, k); poly([[-90, 330], [-76, 262], [-30, 250], [30, 254], [96, 250], [150, 266], [170, 330]], '#a08062'); poly([[-76, 262], [-30, 250], [30, 254], [96, 250], [150, 266], [90, 262], [20, 266]], '#c2a07c'); 
        limb([[96, 262], [108, 254], [121, 253]], '#94603d', 7); oval(122, 252, 5, 3.6, '#94603d'); const t = un(now / 3.2), L2 = p.hop > 0.3 && t < 0.3 ? t / 0.3 : p.hop > 0.3 ? 1 : 0; const hx = L2 >= 1 ? lerp(142, 90, 0) : lerp(94, 142, L2); if (p.hop > 0.05) hopper(hx, 254 - Math.sin(Math.PI * L2) * 26 + (hx > 130 ? 6 : 0), 0.55, L2 > 0 && L2 < 1 ? 1 : 0, L2 < 1 ? (L2 - 0.5) * 0.7 * (L2 > 0 ? 1 : 0) : 0.1);
      });
    },
    valley({ now, p }) {
      const v = cam(p, now), c = p.cut; S.sky('day', v, now, { sun: [70, 26, 15], hills: null }); lens(v, 0.3, () => S.ridge(200, 80, '#8fb088', 0.012, 1)); lens(v, 0.5, () => { S.ridge(214, 60, '#6f9a66', 0.015, 4); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) S.bush(-560 + n * 60 + r * 20, 196 + r * 12, 0.42, r % 2 ? '#4a7d4c' : '#578c55'); });
      lens(v, 1, () => {
        S.flat(228, '#86a858'); for (let n = 0; n < 30; n++) for (const u of [-4, 0, 4]) limb([[-300 + n * 40 + u, 262 + (n % 3) * 9], [-300 + n * 40 + u * 1.8, 251 + (n % 3) * 9]], '#567f40', 2);
        // 老藤爬在木架上
        for (const x of [150, 330, 470]) limb([[x, 236], [x, 62]], '#7a5a3a', 6); limb([[90, 64], [560, 60]], '#7a5a3a', 6); K.g.beginPath(); K.g.moveTo(352, 238); K.g.bezierCurveTo(330, 180, 372, 130, 340, 66); K.g.strokeStyle = '#5d4030'; K.g.lineWidth = 13; K.g.stroke(); for (let n = 0; n < 34; n++) { const x = 92 + n * 14, y = 54 + RN[n] * 20 + Math.sin(now + n) * 1; oval(x, y, 14, 10, n % 3 ? '#4f8a4a' : '#69a058', RN[n + 40] * 2); } for (const x of [290, 402, 452]) grapes(x, 74, 0.4);
        const Y = lerp(70, 166, ramp(c, 0.1, 0.6)), pole = ramp(c, 0.45, 0.7); if (pole < 0.98) person(TEN[3], 176, 240, { h1: [22, lerp(-104, -70, c)], h2: [16, -96], nod: -0.25, a: 1 - ramp(pole, 0.4, 1) });
        for (const [i, x0, x] of [[1, 30, 146], [2, 420, 284]]) person(TEN[i], lerp(x0, x, ramp(c, 0, 0.5)), 246, { face: 1, step: c > 0.02 && c < 0.5 ? now * 7 : null, h1: c > 0.3 ? [5, -80] : undefined }); if (pole > 0.02) limb([[118, 164], [118 + 200 * pole, 164]], '#8a5a34', 6); grapes(212, Y, 1.02, 0, Math.sin(now * 1.6) * 0.05);
        const e = p.eat; person('calebyoung', 74, 250, { nod: -0.12 * e, h1: [lerp(20, 15, e), lerp(-60, -90, e)] }); oval(74 + lerp(24, 19, e), 250 + lerp(-62, -92, e), 4.4, 4.4, '#6b3a80');
      });
    },
    /** 从南到北、从山到海：那里住着谁 */
    land({ now, p }) {
      const v = cam(p, now), n = p.n * 4; S.sky('day', v, now, { sun: [120, 18, 15], hills: null }); lens(v, 0.5, () => { S.ridge(196, 26, '#b3a888', 0.01, 1); });
      lens(v, 1, () => {
        S.flat(214, '#c9ab70'); poly([[-1500, 900], [-1500, 222], [20, 226], [110, 900]], '#d8ae74'); poly([[60, 240], [130, 170], [190, 126], [236, 150], [290, 104], [350, 146], [410, 132], [470, 200], [510, 240]], '#7f9a62'); poly([[290, 104], [350, 146], [410, 132], [470, 200], [510, 240], [360, 240], [330, 170]], '#67824e'); poly([[60, 240], [510, 240], [560, 900], [40, 900]], '#94aa66'); poly([[500, 232], [1900, 226], [1900, 900], [560, 900]], '#3f86a8'); for (let i = 0; i < 26; i++) { const x = 540 + i * 44, y = 246 + (i % 4) * 14; limb([[x, y], [x + 22, y]], 'rgba(230,244,244,.45)', 2); } poly([[498, 230], [530, 234], [580, 900], [540, 900]], '#ecd6a0');
        const walls = (x, y, k) => put(x, y, k, () => { box(-40, -30, 80, 32, '#d8bd92'); for (let i = 0; i < 6; i++) box(-40 + i * 14, -37, 8, 8, '#d8bd92'); for (const u of [-40, 28]) box(u, -48, 14, 50, '#c2a37c'); box(-7, -18, 14, 20, '#4a352c'); });
        const troop = (x, y, c, d, a, k = 1.5, m = 8) => fade(a, () => { for (let i = 0; i < m; i++) S.soldier(x + i * 11 * k, y + (i % 2) * 5, k, c, d); S.banner(x - 10, y, 46, c, now); });
        tent(-70, 236, 0.6); tent(-10, 232, 0.5); troop(-86, 250, '#8c3a34', '#5a2a24', ramp(n, 0, 0.6));
        walls(190, 128, 0.62); walls(292, 106, 0.7); walls(408, 134, 0.62); for (const [x, y, q] of [[160, 170, 0], [262, 156, 1], [372, 178, 2]]) troop(x, y, ['#4f5f8f', '#7a5a8f', '#8f7a3a'][q], '#3a2a2a', ramp(n, 1 + q * 0.5, 1.5 + q * 0.5), 1, 7);
        walls(560, 236, 0.7); S.ship(690, 262, 0.42, { now }); troop(486, 262, '#a8543a', '#4a2a24', ramp(n, 3, 3.6), 1.5, 7);
      });
    },
    /** 他们说的那句话：草丛里的小人和一只蚱蜢，旁边是两只大脚 */
    hopper({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [60, 150, 20] }); lens(v, 1, () => {
        S.flat(228, '#7f6a48'); const foot = (x, y, c, d) => { poly([[x - 34, -400], [x + 34, -400], [x + 30, y - 34], [x - 30, y - 34]], c); poly([[x + 10, -400], [x + 34, -400], [x + 30, y - 34], [x + 12, y - 34]], d); poly([[x + 32, y - 40], [x + 32, y - 4], [x - 74, y - 4], [x - 82, y - 16], [x - 60, y - 28], [x - 30, y - 44]], c); poly([[x + 38, y - 7], [x + 38, y + 4], [x - 88, y + 4], [x - 84, y - 7]], '#4a2f24'); for (const u of [-54, -22]) limb([[x + u, y - 5], [x + u + 12, y - 36]], '#5d3a28', 8); limb([[x - 31, y - 62], [x + 31, y - 62]], '#5d3a28', 8); poly([[x - 60, -60], [x + 62, -60], [x + 62, -500], [x - 60, -500]], '#7a4a3a'); limb([[x - 60, -62], [x + 62, -62]], '#c9a26a', 6); };
        foot(420, 236, '#7a4c33', '#643c28'); foot(306, 248, '#8a563a', '#734630');
        for (const [w, x, o] of [['scout1', 96, {}], ['scout2', 122, {}], ['scout4', 72, {}], ['scout3', 146, { h1: [18, -92] }]]) person(w, x, 250, { k: 0.36, nod: -0.4, lean: -0.12, ...o }); hopper(186, 251, 1.15, 0, 0); hopper(40, 254, 1, 0, 0);
        for (let n = 0; n < 60; n++) { const x = -220 + n * 14 + RN[n] * 8, h = 22 + RN[n + 60] * 34, b = Math.sin(now * 1.2 + n) * 3, y = 268 + (n % 3) * 8; if (x > 60 && x < 200 && n % 3) continue; K.g.beginPath(); K.g.moveTo(x - 3, y); K.g.quadraticCurveTo(x, y - h * 0.6, x + b + 5, y - h); K.g.quadraticCurveTo(x + 4, y - h * 0.5, x + 3, y); K.g.fillStyle = n % 2 ? '#8a9a4a' : '#6d8040'; K.g.fill(); }
      });
    },
    left({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { hills: ['#232a56', '#1d2248'], sun: [90, 10, 12] }); lens(v, 0.6, () => { box(-1600, 212, 3600, 900, '#2f3058'); Z.camp(now, { y: 228, rows: 3, k: 0.8, lit: 0.12, people: 0, c: '#3b3454', d: '#2b2744' }); });
      lens(v, 1, () => { sand(226, ...NSAND); tent(24, 242, 1.05, 0.02, '#35304f', '#272340'); tent(352, 240, 1.15, p.cry, '#35304f', '#272340'); if (p.cry > 0.05) glow(364, 214, 120, 0.35 * p.cry, '255,190,110'); glow(200, 230, 90, 0.35, '190,205,255'); heap(200, 252, 1.05); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
