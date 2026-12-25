// 《维摩诘所说经》第 10 章（香积佛品），「讲成故事」：快到中午，舍利弗饿了；维摩诘变出一位金色的菩萨，到最上头那个用香做的世界，讨来一碗剩饭，满屋子的人吃不完。
// 佛和菩萨只画光。人物、屋子都在 vimala-stage.js，众香世界写在这里。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { ROOM, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const G = { cx: 200, cy: 140, z: 1, up: 0.9, point: 0, vnod: 0, mj: 0.3, nod: 0.04, lean: 0.03, turn: 0, belly: 0, eat: 0, sniff: 0, bowl: 0, gold: 0, gx: 160, gy: 150, lift: 0, scent: 0, many: 0 };
const START = {
  open: { ...G, belly: 1, cx: 160, cy: 150, z: 1.6 }, house: G, golden: { ...G, up: 1 }, back: { ...G, gold: 1, many: 1, gx: 60, gy: 120 }, offer: { ...G, gold: 1, many: 1, gx: 80, gy: 150 }, meal: { ...G, many: 1, scent: 0 }, talk: { ...G, many: 1, scent: 1 }, end: { ...G, many: 1, scent: 1 },
  noon: { cx: 200, cy: 130, z: 1.2 }, rise: { cx: 200, cy: 138, z: 1, h: 0 }, scented: { cx: 200, cy: 150, z: 1.05, gold: 0 }, table: { cx: 200, cy: 180, z: 1.5, down: 0 }, below: { cx: 200, cy: 120, z: 1 }, give: { cx: 200, cy: 150, z: 1.5, t: 0 }, leave: { cx: 200, cy: 150, z: 1, wrap: 0 },
  street: { cx: 120, cy: 160, z: 1.2 }, gate: { cx: 200, cy: 150, z: 1.05 }, one: { cx: 200, cy: 170, z: 1.6 }, dry: { cx: 160, cy: 150, z: 1.05 }, feast: { cx: 60, cy: 160, z: 1.4 }, look: { cx: 200, cy: 170, z: 1.6, lean: 0 },
  under: { cx: 200, cy: 150, z: 1.1 }, horses: { cx: 160, cy: 150, z: 1 }, teach: { cx: 200, cy: 150, z: 1.05 }, here: { cx: 90, cy: 160, z: 1.4 }, jar: { cx: 160, cy: 160, z: 1.2 }, rows: { cx: 200, cy: 150, z: 1.2 }, gateLate: { cx: 200, cy: 160, z: 1 },
};
export const BEATS = chain(START, [
  ['舍利弗坐不住了', 'open', 5, { nod: 0.4, cx: 108, cy: 154, z: 2.7 }],
  ['太阳快爬到头顶了', 'noon', 7, { cx: 200, cy: 100, z: 1.6 }],
  ['满屋子的菩萨坐得稳稳当当', 'house', 8, { turn: 1, belly: 0.4, cx: 60, cy: 130, z: 1.15 }],
  ['床上的维摩诘却笑了', 'house', 7, { turn: 0, belly: 0, cx: 276, cy: 150, z: 2.1 }],
  ['恨不得躲到椅子后面去', 'house', 5, { nod: 0.55, lean: -0.24, cx: 106, cy: 150, z: 2.5 }],
  ['请稍等片刻', 'house', 6, { nod: -0.1, lean: 0.12, point: 1, cx: 196, cy: 146, z: 1.6 }],
  ['屋顶不见了', 'rise', 6, { h: 0.12, cx: 200, cy: 130, z: 1.1 }],
  ['走过四十二条恒河的沙子', 'rise', 8, { h: 0.94, cx: 200, cy: 130, z: 1 }],
  ['叫众香世界', 'scented', 9, { cx: 120, cy: 150, z: 1.25 }],
  ['正和菩萨们坐下来吃饭', 'scented', 7, { cx: 206, cy: 158, z: 1.7 }],
  ['舍利弗看见的是饭', 'table', 6, { cx: 200, cy: 196, z: 2.5 }],
  ['谁能到那个佛国土去把食物取来', 'golden', 6, { point: 1, cx: 240, cy: 146, z: 1.5 }],
  ['你等我，我等你', 'golden', 7, { point: 0, mj: 1, cx: 470, cy: 140, z: 1.35 }],
  ['维摩诘转过头去逗他', 'golden', 6, { mj: 0.6, point: 0.6, vnod: -0.08, cx: 226, cy: 156, z: 2 }],
  ['文殊不急', 'golden', 5, { mj: 1.3, point: 0, cx: 176, cy: 160, z: 2.5 }],
  ['屋子当中就多了一位金色的菩萨', 'golden', 7, { mj: 0.2, point: 1, gold: 1, gx: 152, gy: 118, cx: 190, cy: 142, z: 1.35 }],
  ['他像托人去邻居家借东西一样', 'golden', 7, { cx: 232, cy: 146, z: 1.9 }],
  ['已经不知道他是怎么走的了', 'golden', 7, { lift: 1, point: 0, vnod: -0.2, nod: -0.4, cx: 170, cy: 124, z: 1.2 }],
  ['他落在香树底下', 'scented', 7, { gold: 1, cx: 150, cy: 150, z: 1.5 }],
  ['都放下了碗', 'table', 6, { down: 1, cx: 190, cy: 190, z: 1.9 }],
  ['在很远很远的下面', 'below', 8, { cx: 200, cy: 160, z: 1.2 }],
  ['拿起自己的钵', 'give', 8, { t: 1, cx: 200, cy: 160, z: 1.9 }],
  ['九万位菩萨要跟着一起去', 'leave', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['也收起你们好看的样子', 'leave', 7, { wrap: 1, cx: 250, cy: 150, z: 1.4 }],
  ['眨一下眼的工夫', 'back', 6, { gx: 160, gy: 140, cx: 176, cy: 146, z: 1.4 }],
  ['又多了九万张大椅子', 'rows', 6, { cx: 200, cy: 130, z: 0.9 }],
  ['香味从门缝里跑了出去', 'street', 7, { cx: 150, cy: 160, z: 1.2 }],
  ['卖鱼的停了刀', 'street', 7, { cx: 250, cy: 172, z: 1.65 }],
  ['顺着香味找来了', 'gate', 8, { cx: 200, cy: 134, z: 1.08 }],
  ['把饭捧给维摩诘', 'offer', 7, { gx: 206, gy: 138, cx: 240, cy: 150, z: 1.9 }],
  ['就一碗', 'one', 5, { cx: 200, cy: 190, z: 2.7 }],
  ['好几个弟子都在心里算账', 'meal', 7, { nod: 0.2, turn: 1, cx: 74, cy: 146, z: 2 }],
  ['四大海可能会干涸', 'dry', 8, { cx: 220, cy: 168, z: 1.35 }],
  ['舍利弗伸出自己的钵', 'meal', 6, { nod: 0.06, turn: 0, eat: 1, cx: 108, cy: 148, z: 2.8 }],
  ['这个味道，他从来没有尝过', 'meal', 6, { scent: 0.5, nod: -0.2, cx: 116, cy: 146, z: 2.1 }],
  ['碗传过一排，又传过一排', 'feast', 9, { cx: 320, cy: 160, z: 1.4 }],
  ['舍利弗伸头一看', 'look', 7, { lean: 1, cx: 190, cy: 176, z: 2.1 }],
  ['他偷偷闻了闻自己的胳膊', 'meal', 7, { scent: 1, eat: 0, sniff: 1, nod: 0.3, cx: 110, cy: 148, z: 2.6 }],
  ['两边的人聊了起来', 'talk', 6, { point: 0.7, cx: 330, cy: 140, z: 1.35 }],
  ['他们只要在一棵香树下坐着', 'under', 8, { cx: 200, cy: 160, z: 1.6 }],
  ['像没有驯过的野马', 'horses', 8, { cx: 220, cy: 160, z: 1.25 }],
  ['释迦牟尼佛只好一样一样地讲', 'teach', 8, { cx: 224, cy: 156, z: 1.45 }],
  ['半天才说出话来', 'talk', 6, { point: 0, cx: 452, cy: 142, z: 1.7 }],
  ['陪着这些人', 'teach', 7, { cx: 268, cy: 142, z: 1.9 }],
  ['因为这里有穷人', 'here', 9, { cx: 300, cy: 164, z: 1.5 }],
  ['却不向他们求任何利益', 'jar', 8, { cx: 216, cy: 176, z: 1.7 }],
  ['多看自己的过错', 'end', 6, { nod: 0.24, cx: 110, cy: 146, z: 2.2 }],
  ['有一千个人立了心愿', 'gateLate', 8, { cx: 200, cy: 150, z: 1.25 }],
  ['要不是他动了那个念头', 'end', 6, { nod: 0.4, cx: 104, cy: 146, z: 2.9 }],
  ['他把自己的碗洗干净', 'end', 8, { nod: 0.2, bowl: 1, cx: 130, cy: 146, z: 1.7 }],
]);

const EXTRA = { chief: { skin: '#a26a44', hair: '#241b20', top: '#3f6f9a', cloth: '#2f567c', shade: '#223f5e', sash: '#f4cf7d', edge: '#f4cf7d', gown: 1, crown: 1, beard: '#241b20' } };
const sets = (K) => {
  const { g } = K, S = vimalaStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, u1, curve, shape, flat, bodhi, buddha } = S;
  // ── 维摩诘那间变大了的屋子：右边病床，文殊的光在床前，大座椅上坐着弟子和菩萨 ──
  const mote = (x, y, r, c = '255,236,190', a = 1) => { glow(x, y, r * 5, 0.7 * a, c); oval(x, y, r, r, `rgba(255,252,238,${a})`); };
  /** 坐在大座椅上的人：座椅底边中点 (x, 230) */
  const chair = (who, x, now, i = 0, o = {}, k = 0.6) => { S.highseat(x, 230, k, now, i); if (who) person(who, x + 2, 230 - 97 * k, { k: 0.84, sit: 1, seat: 8, legs: 'cross', breath: Math.sin(now * 1.1 + x) * 0.5, ...o }); };
  /** 屋里的大座椅连人一起架高 LIFT；镜头凑近左边那两张椅子时跟着抬上去 */
  const LIFT = 40, near = (p) => cl((150 - p.cx) / 40) * cl((p.z - 1) / 0.6), hcam = (p, now) => cam({ ...p, cy: p.cy - LIFT * near(p) }, now);
  const seats = (list, f) => { for (const [x, i] of list) S.plinth(x, 230, 0.6, i, LIFT); put(0, -LIFT, 1, f); };
  const house = (now, p, { back = 1, front } = {}) => {
    const v = hcam(p, now); S.room(v, now, { empty: 1, big: 0.85, bed: 0, time: p.dusk > 0.5 ? 'dusk' : 'day' });
    lens(v, 0.82, () => { if (back) [[-262, 1, 'rose'], [-176, 2, 'green'], [-92, 0, 'violet'], [410, 1, 'white'], [492, 2, 'rose'], [574, 0, 'green']].forEach(([x, i, c]) => { S.plinth(x, 222, 0.62, i, LIFT); S.highseat(x, 222 - LIFT, 0.62, now, i); bodhi(x, 222 - LIFT - 84, now, { c, r: 7.4, seat: 0 }); }); });
    lens(v, 1, () => { front?.(); S.sickbed(ROOM.bed, 230, 1, now, { up: p.up ?? 0, point: p.point ?? 0, nod: p.vnod ?? 0 }); if (p.mj > 0.01) bodhi(168, 168, now, { c: 'manjushri', r: 11 + 3 * p.mj, a: 1 }); });
    return v;
  };
  const GOLDEN = '255,206,84';
  /** 一缕香：从 (x, y) 往 (x + w, y + h) 飘的软带子 */
  const wisp = (x, y, w, h, now, c = '246,170,196', a = 0.7, o = 0, lw = 3.4) => { const m = 14, P = [], Q = [], f = (t) => [x + w * t + Math.sin(t * 7 + now * 1.3 + o) * 7 * (0.3 + t), y + h * t + Math.cos(t * 6 + now * 1.1 + o) * 8 * (0.3 + t)]; for (let n = 0; n <= m; n++) { const u = n / m, [p0, p1] = f(u), [q0, q1] = f(u + 0.02), d = Math.hypot(q0 - p0, q1 - p1) || 1, k = lw * 0.75 * Math.sin(Math.PI * lerp(0.04, 0.96, u)); P.push([p0 - ((q1 - p1) / d) * k, p1 + ((q0 - p0) / d) * k]); Q.unshift([p0 + ((q1 - p1) / d) * k, p1 - ((q0 - p0) / d) * k]); } poly([...P, ...Q], `rgba(${c},${a})`); };
  const WC = ['246,170,196', '255,214,130', '176,220,200', '200,180,240'];
  /** 一碗香饭，碗底 (x, y)；h 0–1 饭有多满 */
  const rice = (x, y, k, now, h = 1) => { S.bowl(x, y, k, 1); if (h > 0.02) put(x, y, k, () => { shape('#fffdf6', () => { g.moveTo(-12.4, -11); g.quadraticCurveTo(-9, -11 - 12 * h, 0, -11 - 13 * h); g.quadraticCurveTo(9, -11 - 12 * h, 12.4, -11); g.quadraticCurveTo(0, -7.4, -12.4, -11); }); for (let n = 0; n < 11; n++) oval(-8 + n * 1.6, -13 - (n % 3) * 3 * h, 1.4, 0.8, n % 2 ? '#f3e6c6' : '#fff', n); }); for (let n = 0; n < 2; n++) wisp(x - 3 * k + n * 6 * k, y - 22 * k, 4 * k, -30 * k, now, WC[n], 0.55, n * 2 + x, 2 * Math.min(1.6, k)); };
  const shari = (now, p) => { const b = p.belly, w = p.sniff, e = p.eat, f = p.turn > 0.5 ? -1 : 1, q = b * Math.sin(now * 9) * 0.5, chew = e > 0.9 ? Math.sin(now * 7) * 0.05 : 0; S.highseat(108, 230, 0.6, now, 2); if (p.scent > 0.02) for (let n = 0; n < 4; n++) wisp(92 + n * 10, 146 - n * 3, (n - 1.5) * 20, -50, now, WC[n], 0.8 * p.scent, n * 1.7);
    person('shariputra', 109 + p.lean * 14, 172, { k: 0.84, face: f, sit: 1, seat: 8, legs: 'cross', nod: p.nod + chew, lean: p.lean, breath: Math.sin(now * 1.2) * 0.5 + q, h1: w > 0.02 ? [lerp(16, 27, w), lerp(-16, -52, w)] : b > 0.02 ? [lerp(16, 9, b), lerp(-16, -21, b)] : e > 0.02 ? [lerp(16, 19, e), lerp(-16, -54, e)] : p.bowl > 0.02 ? [21, -18] : [16, -16], h2: b > 0.02 ? [7, -17] : p.bowl > 0.02 ? [27, -14] : undefined });
    if (e > 0.5) S.bowl(134, 174, 0.6, 1); if (p.bowl > 0.02) { S.bowl(131, 166, 0.66, 0); for (let n = 0; n < 3; n++) { const u = u1(now * 0.7 + n / 3); oval(133 + n * 2, 168 + u * 14, 1.2, 2, `rgba(150,210,220,${1 - u})`); } } };
  const inHouse = ({ now, p }) => { const v = house(now, p, { front: () => seats([[40, 1], [108, 2]], () => { S.highseat(40, 230, 0.6, now, 1); if (p.scent > 0.02) for (let n = 0; n < 3; n++) wisp(30 + n * 10, 144, (n - 1) * 24, -46, now, WC[n + 1], 0.7 * p.scent, n * 2 + 5); person('kashyapa', 42, 172, { k: 0.84, sit: 1, seat: 8, legs: 'cross', nod: 0.1, breath: Math.sin(now * 1.1) * 0.5 }); shari(now, p); }) });
    lens(v, 1, () => { if (p.many > 0.4) for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const x = -96 + n * 74 + r * 34, y = 262 + r * 20; oval(x, y - 10, 13, 13, 'rgba(255,226,170,.4)'); oval(x, y - 10, 7, 7, '#fffaf0'); oval(x, y + 2, 11, 2.6, 'rgba(250,200,206,.8)'); }
      if (p.gold > 0.02) { const l = p.lift, y = p.gy - l * l * 260; if (l < 0.98) bodhi(p.gx, y, now, { c: GOLDEN, r: 17 * p.gold, a: 1 - l * 0.4 }); if (l > 0.02) for (let n = 0; n < 14; n++) { const u = u1(RN[n] - now * 0.3); oval(p.gx - 14 + RN[n + 20] * 28, 200 - u * 240, 2, 3, `rgba(255,226,140,${l * Math.sin(Math.PI * u)})`); } } }); return v; };
  /** 香树：金色的枝，树冠是一圈圈卷起来的香 */
  const tree = (x, y, k, now, i = 0) => put(x, y, k, () => { const [c, d, e] = [['#f3b3c6', '#e295ae', '#fbd9e2'], ['#f6d08a', '#e6b566', '#fdeabf'], ['#a9dccb', '#86c4b2', '#d3f0e4'], ['#cbb6ea', '#ad95d4', '#e6daf8']][((i % 4) + 4) % 4], w = Math.sin(now * 0.7 + x) * 2; shape('#d8a45c', () => { g.moveTo(-11, 1); g.quadraticCurveTo(-4, -30, -7, -66); g.lineTo(6, -66); g.quadraticCurveTo(5, -30, 13, 1); }); limb([[0, -58], [-24, -84]], '#d8a45c', 5); limb([[1, -58], [26, -86]], '#d8a45c', 5); for (const [u, v, r, q] of [[-36, -92, 27, d], [38, -94, 27, d], [0, -122, 31, d], [-16, -100, 26, c], [20, -104, 26, c]]) { oval(u + w, v, r, r * 0.92, q); curve(e, 2.6, () => { for (let t = 0; t < 9; t += 0.4) g.lineTo(u + w + Math.cos(t + i) * r * (0.82 - t * 0.08), v + Math.sin(t + i) * r * (0.74 - t * 0.07)); }); } });
  /** 缩小的房子 */
  const cot = (x, y, w, i) => put(x + w / 2, y, w / 48, () => S.townhouse(-24, 0, 48, 50 + RN[i + 3] * 22, i));
  /** 香做的楼：软软的云边屋顶 */
  const pavilion = (x, y, k, i = 0) => put(x, y, k, () => { const c = ['#fbe6ec', '#fdf0d2', '#e3f3ea'][i % 3], d = ['#e7a6bb', '#e6bb70', '#93c9b6'][i % 3]; for (let f = 0; f < 3; f++) { const w = 48 - f * 13, y0 = -f * 40; box(-w + 6, y0 - 34, w * 2 - 12, 34, c); for (let n = 0; n < 3 - f; n++) S.arch((n - (2 - f) / 2) * 22, y0 - 2, 6, 24, d); shape(d, () => { g.moveTo(-w - 10, y0 - 34); g.quadraticCurveTo(-w - 16, y0 - 44, -w - 4, y0 - 43); g.quadraticCurveTo(-w * 0.5, y0 - 54, 0, y0 - 55); g.quadraticCurveTo(w * 0.5, y0 - 54, w + 4, y0 - 43); g.quadraticCurveTo(w + 16, y0 - 44, w + 10, y0 - 34); }); } oval(0, -140, 4, 6, '#f0c25c'); });
  const heaven = (v, now) => { wash(['#b9a2dc', '#f0b9cc', '#fbdcc0', '#fdf2d8'], -120, 230); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) { const x = -330 + n * 130; oval(x, 196, 90, 22, 'rgba(255,250,246,.8)'); oval(x + 40, 182, 50, 20, 'rgba(255,250,246,.7)'); } for (const [x, k, i] of [[-190, 0.9, 1], [-60, 0.75, 0], [90, 0.95, 2], [330, 0.95, 0], [470, 0.8, 1]]) pavilion(x, 206, k, i); }); lens(v, 1, () => { flat(216, '#f7e2c6'); limb([[-1500, 216], [1900, 216]], '#ecc6a4', 3); poly([[170, 216], [240, 216], [330, 420], [60, 420]], '#fdf3e0'); for (const [x, k, i] of [[-260, 1.4, 3], [-120, 1.3, 1], [28, 1.15, 0], [386, 1.25, 2], [520, 1.4, 3], [660, 1.3, 0]]) tree(x, 226, k, now, i); for (let n = 0; n < 7; n++) wisp(-180 + n * 96, 120 + (n % 3) * 18, 92, -16 + (n % 2) * 26, now, WC[n % 4], 0.75, n * 2.1, 4.4); }); };
  const seat = (x, y, now, c, r = 9) => { oval(x, y + r * 1.9, r * 1.9, r * 0.5, 'rgba(232,166,186,.55)'); bodhi(x, y, now, { c, r, seat: 0 }); };
  const dinner = (now, down = 0) => { seat(92, 178, now, 'rose'); seat(128, 168, now, 'white'); seat(276, 168, now, 'green'); seat(312, 178, now, 'violet'); buddha(202, 140, now, { r: 19 }); oval(202, 216, 122, 13, '#e2b27c'); oval(202, 212, 120, 12, '#fbeed6'); curve('#e7a6bb', 2.4, () => { g.ellipse(202, 212, 110, 9.4, 0, 0, TAU); }); for (const [x, y, k] of [[118, 211, 0.8], [160, 208, 0.8], [202, 214, 1.15], [246, 208, 0.8], [288, 211, 0.8]]) rice(x, y, k, now + x, 1); };
  return {
    open: inHouse, house: inHouse, golden: inHouse, back: inHouse, meal: inHouse, talk: inHouse, end: inHouse,
    offer({ now, p }) { const v = inHouse({ now, p }); lens(v, 1, () => rice(p.gx + 18, p.gy + 24, 0.95, now)); },
    noon({ s, now, p }) {
      const v = cam(p, now), y = lerp(70, 34, ramp(s, 0, 6)); wash(['#f0cd9a', '#fae7c4'], -80, 260);
      lens(v, 1, () => { S.arch(200, 236, 96, 236, '#fdf6e6'); g.save(); g.beginPath(); g.rect(100, -60, 200, 286); g.clip(); S.arch(200, 226, 82, 216, '#7fc3d3'); g.save(); S.arch(200, 226, 82, 216, 'rgba(0,0,0,0)'); g.clip(); glow(200, y, 110, 0.9, '255,240,190'); oval(200, y, 15, 15, '#fff6d4'); oval(150, 96, 26, 5, 'rgba(255,252,240,.8)'); for (let n = 0; n < 5; n++) S.townhouse(112 + n * 36, 222, 32, 38 + RN[n] * 20, n); g.restore(); g.restore(); box(92, 224, 216, 9, '#c4633f', 2); box(84, 233, 232, 8, '#a8543a', 2); });
    },
    /** 屋顶没了，一层一层往上：每一层是一个浮着的世界 */
    rise({ now, p }) {
      const v = cam(p, now), H = p.h * 1500; wash([`rgb(${Math.round(lerp(70, 200, p.h))},${Math.round(lerp(120, 160, p.h))},${Math.round(lerp(170, 214, p.h))})`, `rgb(${Math.round(lerp(150, 250, p.h))},${Math.round(lerp(196, 206, p.h))},${Math.round(lerp(214, 214, p.h))})`], -60, 280);
      lens(v, 1, () => { for (let n = 0; n < 40; n++) { const y = u1(RN[n + 30] + H / 900) * 420 - 60; oval(-240 + RN[n] * 880, y, 1.6, 1.6 + p.h * 0, 'rgba(255,252,236,.85)'); }
        for (let n = 1; n < 10; n++) { const y = 250 - n * 165 + H, x = 200 + [-96, 104, -30, 120, -118, 60][n % 6]; if (y < -110 || y > 380) continue; const k = 1 - (n % 3) * 0.12; put(x, y + Math.sin(now * 0.7 + n) * 3, k, () => { glow(0, -10, 96, 0.55, '255,244,214'); shape('#8a6a5a', () => { g.moveTo(-62, 0); g.quadraticCurveTo(-30, 44, 4, 52); g.quadraticCurveTo(36, 40, 62, 0); }); oval(0, 0, 63, 12, ['#8cc282', '#d8b777', '#7fb8c8', '#c9a0c4'][n % 4]); if (n % 3 === 0) S.mansion(-6, 2, 0.34); else if (n % 3 === 1) { S.tree(-24, 3, 0.42); S.tree(20, 5, 0.5, '#5d9a68', '#4a8252'); } else { cot(-36, 2, 26, n); cot(4, 3, 28, n + 1); } oval(0, -26, 5.4, 5.4, '#fffbe8'); }); }
        const top = 250 - 10.2 * 165 + H; if (top > -260) { glow(200, top, 240, 0.8, '255,206,214'); tree(130, top + 26, 0.9, now, 0); tree(276, top + 26, 1, now, 1); pavilion(204, top + 28, 0.8, 1); for (let n = -3; n <= 3; n++) oval(200 + n * 52, top + 34, 58, 16, 'rgba(255,248,244,.95)'); }
        const wy = 230 + H; if (wy < 460) { box(-1500, wy - 58, 1540, 300, '#e8c08e'); box(360, wy - 58, 1700, 300, '#e8c08e'); limb([[-1500, wy - 58], [40, wy - 58]], '#c4633f', 9); limb([[360, wy - 58], [1900, wy - 58]], '#c4633f', 9); flat(wy, '#b9805a'); put(0, H, 1, () => { seats([[108, 2]], () => chair('shariputra', 108, now, 2, { nod: -0.5 })); S.sickbed(ROOM.bed, 230, 1, now, { up: 1, nod: -0.2 }); }); } });
    },
    scented({ s, now, p }) { const v = cam(p, now); heaven(v, now); lens(v, 1, () => { dinner(now); const t = p.gold; if (t > 0.02) { bodhi(lerp(20, 46, t), lerp(20, 176, t) + 5 * Math.max(0, Math.sin(now * 1.4)), now, { c: GOLDEN, r: 14 }); } }); },
    table({ now, p }) { const v = cam(p, now); heaven(v, now); lens(v, 1, () => { dinner(now, p.down); if (p.down > 0.02) bodhi(46, 176, now, { c: GOLDEN, r: 14 }); }); },
    /** 从香的世界边上往下看：底下灰灰的一个小世界 */
    below({ s, now, p }) {
      const v = cam(p, now); wash(['#f7cbd2', '#b9a2dc', '#5a5a96', '#2a2c5c'], -60, 270);
      lens(v, 1, () => { for (let n = 0; n < 36; n++) oval(-220 + RN[n] * 840, 60 + RN[n + 40] * 200, 1.4, 1.4, 'rgba(255,250,236,.8)'); for (let n = -4; n <= 6; n++) oval(200 + n * 84, 22 + (n % 2) * 8, 74, 22, 'rgba(255,246,244,.95)'); tree(60, 14, 0.8, now, 0); tree(346, 14, 0.8, now, 2); buddha(204, 0, now, { r: 17 }); for (const [x, c] of [[132, 'rose'], [160, 'white'], [246, 'green'], [276, 'violet']]) bodhi(x, 12, now, { c, r: 8, seat: 0 }); for (let n = 0; n < 9; n++) oval(202 + Math.sin(n) * 3, 60 + n * 15, 1.6, 2.4, `rgba(255,240,200,${0.8 - n * 0.06})`);
        put(204, 222, 1, () => { glow(0, -4, 90, 0.5, '255,206,140'); shape('#5d4a4e', () => { g.moveTo(-76, 0); g.quadraticCurveTo(-36, 44, 4, 50); g.quadraticCurveTo(40, 40, 76, 0); }); oval(0, 0, 77, 13, '#8a8468'); for (let n = 0; n < 5; n++) cot(-62 + n * 25, 3, 22, n); for (const [x, r] of [[-60, 13], [-34, 16], [52, 14], [66, 10]]) oval(x + Math.sin(now * 0.5 + x) * 4, -16, r * 1.5, r * 0.5, 'rgba(110,100,120,.7)'); buddha(-4, -34, now, { r: 7 }); }); });
    },
    give({ now, p }) { const v = cam(p, now), t = p.t; heaven(v, now); lens(v, 1, () => { buddha(270, 136, now, { r: 21 }); bodhi(138, 146, now, { c: GOLDEN, r: 16 }); const x = lerp(250, 158, t), y = lerp(188, 192, t) - Math.sin(Math.PI * t) * 8; glow(x, y - 8, 50, 0.8, '255,246,220'); rice(x, y, 1.5, now); }); },
    /** 九万位菩萨排着队；wrap 香收起来、光变小 */
    leave({ now, p }) {
      const v = cam(p, now), w = p.wrap; heaven(v, now);
      lens(v, 1, () => { for (let r = 3; r >= 0; r--) for (let n = 0; n < 11; n++) { const x = -90 + n * 56 + (r % 2) * 26, y = 244 - r * 25 + Math.sin(now + n + r) * 2, q = lerp(11, 5, w) * (1 - r * 0.12); oval(x, y, q * 1.9, q * 1.9, `rgba(${['255,190,200', '255,226,150', '190,236,210', '214,196,255'][(n + r) % 4]},${lerp(0.55, 0.25, w)})`); oval(x, y, q, q, '#fffcf2'); if (w < 0.9 && r < 2 && n % 2) wisp(x, y - 8, 8, -34 * (1 - w), now, WC[(n + r) % 4], 0.7 * (1 - w), n); } bodhi(318, 122, now, { c: GOLDEN, r: 14 }); rice(338, 146, 0.8, now); buddha(212, 88, now, { r: 18 }); });
    },
    rows({ now, p }) { const v = cam(p, now); S.room(v, now, { empty: 1, big: 1, bed: 0 }); lens(v, 1, () => { for (let r = 0; r < 4; r++) { const k = [0.22, 0.3, 0.4, 0.54][r], y = [198, 208, 222, 244][r], m = [19, 15, 11, 9][r]; for (let n = 0; n < m; n++) { const x = 200 + (n - (m - 1) / 2) * k * 150; if (k > 0.39) S.highseat(x, y, k, now, n + r); else put(x, y, k, () => { box(-52, -98, 104, 98, ['#842c38', '#22616e', '#5e4480'][(n + r) % 3]); shape(['#a8404a', '#2f7f8f', '#7a5aa0'][(n + r) % 3], () => { g.moveTo(-44, -92); g.lineTo(-46, -186); g.quadraticCurveTo(0, -270, 46, -186); g.lineTo(44, -92); }); box(-60, -98, 120, 12, '#f0c25c'); }); oval(x, y - 116 * k, 24 * k, 24 * k, 'rgba(255,240,206,.6)'); oval(x, y - 116 * k, 15 * k, 15 * k, '#fffcf2'); } } }); },
    street({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0, 3), stop = p.z > 1.3 ? ramp(s, 0.4, 1.6) : 0; S.market(v, now, { shift: 40, stalls: 0 });
      lens(v, 1, () => { box(-1500, 120, 1540, 110, '#fdf6e6'); box(-1500, 112, 1546, 9, '#c4633f'); box(0, 142, 34, 88, '#8a4a34'); limb([[17, 142], [17, 230]], '#e0b050', 2); box(220, 198, 84, 8, '#a8693c', 2); box(224, 206, 76, 34, '#5b86a4'); for (const [x, q] of [[240, 0], [266, 1]]) { oval(x, 193, 12, 4.6, q ? '#c9d6dc' : '#a9bcc6'); poly([[x + 10, 193], [x + 18, 188], [x + 18, 198]], q ? '#a9bcc6' : '#8ea4b0'); } person('farmer', 210, 238, { nod: lerp(0.24, -0.24, stop), h1: [40, stop > 0.05 ? -70 : -62 - 14 * Math.abs(Math.sin(now * 7))], h2: [30, -46] }); { const hx = 250, hy = 238 + (stop > 0.05 ? -70 : -62 - 14 * Math.abs(Math.sin(now * 7))); poly([[hx, hy - 3], [hx + 22, hy - 4], [hx + 22, hy + 6], [hx + 3, hy + 2]], '#cfd8dc'); }
        person('man2', 324, 240, { lean: 0.14 * (1 - stop), nod: -0.3 * stop, h1: [lerp(34, 14, stop), lerp(-66, -42, stop)] }); person('merchant', 384, 240, { face: -1, lean: 0.14 * (1 - stop), nod: -0.3 * stop, h1: [lerp(34, 14, stop), lerp(-62, -42, stop)] }); person('child', 150, 244, { k: 0.7, nod: -0.2, face: -1 }); for (let n = 0; n < 8; n++) wisp(20 + n * 40, 214 - (n % 4) * 28 - n * 3, 74 * t, -14 + (n % 3) * 10, now, WC[n % 4], 0.95, n * 1.9, 5); });
    },
    gate({ s, now, p }) {
      const v = cam(p, now), t = cl(s / 7), w = s < 7.9; S.manor(v, now);
      lens(v, 1, () => { for (let n = 0; n < 3; n++) { const x = 60 + n * 130, y = lerp(-60, 72, ramp(s, n * 0.4, 3 + n * 0.4)) + Math.sin(now + n) * 3; glow(x, y - 20, 60, 0.6, '255,240,206'); for (const [u, r] of [[-22, 24], [18, 26], [0, 32]]) oval(x + u, y + 8, r, 8, 'rgba(255,252,244,.95)'); person(['brahma', 'nymph', 'shakra'][n], x, y + 4, { k: 0.54, face: x > 236 ? -1 : 1, nod: 0.24 }); } for (let n = 0; n < 5; n++) wisp(236, 200 - n * 14, (n % 2 ? 1 : -1) * (60 + n * 14), 14 - n * 9, now, WC[n % 4], 0.85, n * 2, 4.6); S.crowd(-90, 60, 252, 9, 1, now, { rows: 2 }); S.crowd(330, 470, 252, 8, 1, now, { rows: 2, o: 30 }); person('chief', lerp(40, 172, t), 250, { step: w ? now * 4.6 : null, nod: -0.12, h1: [16, -42] }); person('licchavi3', lerp(-6, 126, t), 254, { step: w ? now * 4.6 + 1 : null }); person('sudatta', lerp(-50, 82, t), 250, { step: w ? now * 4.6 + 2 : null }); });
    },
    one({ now, p }) { const v = cam(p, now); S.room(v, now, { empty: 1, big: 0.85, bed: 0 }); lens(v, 1, () => { box(150, 214, 100, 7, '#a8693c', 3); limb([[160, 220], [156, 244]], '#8a5a34', 5); limb([[240, 220], [244, 244]], '#8a5a34', 5); glow(200, 200, 90, 0.7, '255,244,214'); rice(200, 214, 1.7, now); S.crowd(-20, 130, 246, 7, 0.9, now, { rows: 2 }); S.crowd(272, 430, 246, 7, 0.9, now, { rows: 2, o: 20 }); }); },
    /** 海干了，船歪在裂开的海底，碗还是满的 */
    dry({ s, now, p }) {
      const v = cam(p, now); S.sky('pale', v, now, { sun: [80, 40, 22], hills: ['#c9b48a', '#b99f70'], y: 190 });
      lens(v, 1, () => { flat(204, '#cfa974'); for (let n = 0; n < 40; n++) { const x = -260 + (n % 10) * 88 + RN[n] * 40, y = 214 + ((n / 10) | 0) * 17; limb([[x, y], [x + 18, y + 6], [x + 10, y + 15]], '#a9834f', 2); limb([[x + 18, y + 6], [x + 38, y + 3]], '#a9834f', 1.8); } put(84, 226, 1, () => { shape('#7a5238', () => { g.moveTo(-66, -22); g.quadraticCurveTo(-46, 8, 0, 8); g.quadraticCurveTo(46, 8, 70, -26); g.quadraticCurveTo(0, -10, -66, -22); }); curve('#b0835a', 3, () => { g.moveTo(-66, -22); g.quadraticCurveTo(0, -10, 70, -26); }); limb([[0, -12], [6, -96]], '#7a5238', 4); poly([[6, -92], [40, -40], [8, -34]], '#d8c6a0'); limb([[-60, 6], [-40, -4]], '#7a5238', 4); }, 0.24); for (const [x, y] of [[176, 252], [352, 240], [20, 262]]) { limb([[x - 9, y], [x + 9, y]], '#f3ead6', 2.4); for (let n = -2; n <= 2; n++) limb([[x + n * 3.6, y - 4], [x + n * 3.6, y + 4]], '#f3ead6', 1.4); oval(x + 12, y, 4, 3.4, '#f3ead6'); } S.rock(278, 244, 1.5, '#a08468', '#836a52'); glow(278, 196, 70, 0.8, '255,248,222'); rice(278, 214, 1.5, now); });
    },
    /** 一只碗沿着一排人传过去 */
    feast({ s, now, p }) {
      const v = cam(p, now), Q = ['mulian', 'subhuti', 'purna', 'shakra', 'brahma', 'licchavi2', 'farmer', 'man2', 'merchant'], X = (n) => -20 + n * 52; S.room(v, now, { empty: 1, big: 0.85, bed: 0 }); const at = cl((s - 0.4) / 8) * (Q.length - 1);
      lens(v, 1, () => { Q.forEach((w, n) => { const d = at - n, has = Math.abs(d) < 0.5, ate = d >= 0.5; if (ate) for (let m = 0; m < 2; m++) wisp(X(n) - 6 + m * 12, 138, (m - 0.5) * 16, -44, now, WC[(n + m) % 4], 0.8 * cl(d - 0.4), n + m * 2); person(w, X(n), 244, { nod: has ? 0.24 : ate ? -0.08 : 0.06, breath: Math.sin(now + n) * 0.5, h1: has ? [20, -56] : ate ? [15, -48] : [15, -42], h2: has ? [22, -52] : undefined }); }); const n = Math.floor(at), f = ramp(at - n, 0.6, 1), x = lerp(X(n), X(Math.min(Q.length - 1, n + 1)), f) + 24; glow(x, 184, 40, 0.7, '255,246,220'); rice(x, 194 - Math.sin(Math.PI * f) * 8, 0.95, now); });
    },
    look({ now, p }) { const v = cam(p, now), l = p.lean; S.room(v, now, { empty: 1, big: 0.85, bed: 0 }); lens(v, 1, () => { box(168, 204, 104, 7, '#a8693c', 3); limb([[178, 210], [174, 240]], '#8a5a34', 5); limb([[262, 210], [266, 240]], '#8a5a34', 5); glow(222, 188, 80, 0.7, '255,244,214'); rice(222, 204, 1.7, now); person('shariputra', 146, 242, { lean: 0.44 * l, nod: 0.34 * l, h1: [lerp(12, 34, l), lerp(-42, -40, l)], h2: [lerp(8, 28, l), lerp(-42, -38, l)] }); person('kashyapa', 304, 242, { face: -1, nod: 0.2, h1: [15, -44], h2: [12, -42] }); person('mulian', 84, 242, { nod: 0.05 }); }); },
    under({ now, p }) { const v = cam(p, now); heaven(v, now); lens(v, 1, () => { tree(202, 236, 1.75, now, 0); for (const [x, c, y] of [[132, 'white', 214], [270, 'green', 216], [84, 'violet', 226]]) { seat(x, y, now, c, 12); for (let n = 0; n < 2; n++) wisp(lerp(202, x, 0.3), 96 + n * 16, (x - 202) * 0.66, y - 118 - n * 10, now, WC[(n + (x > 200 ? 2 : 0)) % 4], 0.9, n * 2 + x, 4); } }); },
    horses({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { for (let n = 0; n < 14; n++) { const u = u1(RN[n] + now * 0.4); oval(20 + RN[n + 9] * 380 - u * 60, 246 - u * 20, 9 * u + 3, 5 * u + 2, `rgba(226,196,160,${0.6 * (1 - u)})`); } S.kanthaka(330, 240, 0.95, now, { go: 1, saddle: 0, rein: 0, pace: 10, c: '#8a5a3c', d: '#6c4430' }); S.kanthaka(196, 248, 1.15, now + 0.4, { go: 1, saddle: 0, rein: 0, pace: 10, c: '#c9a27a', d: '#a88260' }); S.kanthaka(60, 240, 1, now + 1.1, { go: 1, saddle: 0, rein: 0, pace: 10, c: '#5a4248', d: '#443036' }); }); },
    teach({ now, p }) { const v = cam(p, now); S.amra(v, now, {}); lens(v, 1, () => { [['man2', 196, 1], ['poorwoman', 156, 1], ['merchant', 116, 1], ['child', 226, 0.7]].forEach(([w, x, k], n) => person(w, x, 244, { k, sit: 1, seat: 12, nod: [-0.16, -0.1, 0.24, -0.3][n], lean: 0.06, breath: Math.sin(now + n) * 0.6, h1: [23, -24], h2: [19, -20] })); }); },
    here({ s, now, p }) { const v = cam(p, now), t = ramp(s, 0.6, 2.4), j = Math.sin(now * 8); S.market(v, now, { shift: 80, stalls: 0 }); lens(v, 1, () => { person('servant', 66, 240, { h1: [34, -52], h2: [28, -48], nod: 0.14 }); person('oldman', 134, 240, { face: -1, lean: 0.2, h1: [30, -50], h2: [24, -46] }); S.bowl(102, 192, 0.95, 1); if (t > 0) glow(102, 184, 40 * t, 0.7); person('man2', 268, 240, { lean: 0.18, nod: 0.06 * j, h1: [38, -70 + j * 6], h2: [20, -58] }); for (let n = 0; n < 4; n++) limb([[300 + n * 2 + j, 128 + n * 9], [311 + n * 2 + j, 126 + n * 9]], 'rgba(194,65,60,.9)', 3); person('householder', 344, 240, { face: -1, nod: 0.12, h1: [13, -42], h2: [10, -41], breath: Math.sin(now) * 0.6 }); }); },
    /** 路边摆一罐水给过路的人，摆好就走 */
    jar({ s, now, p }) { const v = cam(p, now), t = ramp(s, 2, 7.4); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { poly([[-1500, 250], [1900, 250], [1900, 272], [-1500, 272]], '#c9a27a'); S.mango(196, 234, 1, now, { c: '#74805a', d: '#5f6e4e', e: '#93945f' }); oval(228, 226, 15, 18, '#b8652f'); box(221, 200, 14, 12, '#92481c', 2); oval(228, 200, 9, 2.6, '#5fb0c0'); limb([[214, 246], [242, 246]], '#8a5a34', 5); person('servant', lerp(196, 60, t), 254, { face: t > 0.01 ? -1 : 1, step: t > 0.01 && t < 0.99 ? now * 4.6 : null, h1: t > 0.01 ? [13, -42] : [26, -50] }); const q = ramp(s, 3.4, 7.4); person('poorwoman', lerp(470, 262, q), 254, { face: -1, step: q > 0.01 && q < 0.99 ? now * 4.6 : null, lean: 0.08, h1: [lerp(14, 27, ramp(q, 0.85, 1)), lerp(-42, -56, ramp(q, 0.85, 1))] }); }); },
    gateLate({ now, p }) { const v = cam(p, now); S.manor(v, now, { time: 'day' }); lens(v, 1, () => { S.crowd(-90, 130, 250, 11, 1, now, { rows: 2 }); S.crowd(290, 480, 250, 9, 1, now, { rows: 2, o: 30 }); for (let n = 0; n < 20; n++) { const f = n < 11, x = f ? -80 + n * 20 : 296 + (n - 11) * 21, y = 230 + (n % 3) * 7; oval(x, y, 5.4, 5.4, 'rgba(255,226,150,.55)'); oval(x, y, 2.6, 2.6, '#fffbe6'); } person('farmer', 160, 252, { h1: [12, -62], h2: [9, -60], nod: 0.1 }); person('chief', 200, 254, { h1: [12, -62], h2: [9, -60], nod: 0.1 }); person('merchant', 262, 252, { face: -1, h1: [12, -62], h2: [9, -60], nod: 0.1 }); for (const x of [160, 200, 262]) mote(x + (x > 236 ? -10 : 10), 190, 4, '255,226,150'); for (let n = 0; n < 4; n++) wisp(236, 190 - n * 14, (n % 2 ? 1 : -1) * 70, -20, now, WC[n], 0.8, n * 2, 4); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
