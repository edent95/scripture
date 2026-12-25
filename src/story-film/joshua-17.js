// 《约书亚记》第 17 章，「讲成故事」的写法：西罗非哈的五个女儿拿到了地，最小的得撒背着自己的孩子，光脚踩上去；约瑟的子孙嫌地少，约书亚叫他们上山砍树；最后倒下第一棵橡树，林子里照进了光。
// 五个姐妹和《民数记》第 27、36 章同一套；吉甲的营地和花白头发的约书亚，和前面几章同一套。迦南人服劳役那一刻，后面接的是以色列人自己在埃及做砖。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { wildStage } from './numbers-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { egyptStage } from './egypt-stage.js';
import { RN, chain } from './people.js';

const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];
const girl = (skin, cloth, shade, sash, wrap) => ({ ...FOLK.woman, skin, cloth, top: cloth, shade, sash, wrap, band: shade });
const MORE = {
  mahlah: girl('#ad7449', '#a83f4f', '#842f3c', '#f0d9a0', '#e9a9a4'), noah5: girl('#b07850', '#3f7f8f', '#2e606d', '#f0d9a0', '#a9d3da'), hoglah: girl('#a26a44', '#c98a3c', '#a06c2a', '#7a2f3a', '#f0d09a'),
  milcah: girl('#b57c55', '#7a5a9a', '#5c4276', '#f0d9a0', '#cdb9e2'), tirzah: girl('#b57c55', '#6f9a5a', '#547642', '#f0d9a0', '#c9e0b4'),
  priest1: JOSHUA_FOLK.priest1, eleazar: JOSHUA_FOLK.eleazar, joshuagray: JOSHUA_FOLK.joshuagray, eastman: JOSHUA_FOLK.eastman, l1: JOSHUA_FOLK.l1, l2: JOSHUA_FOLK.l2, l3: JOSHUA_FOLK.l3, l4: JOSHUA_FOLK.l4, l5: JOSHUA_FOLK.l5,
  chief: { ...FOLK.man, cloth: '#7f93a0', top: '#7f93a0', shade: '#61747f', sash: '#4a4038', wrap: '#e6e4da', band: '#4a4038' }, chief2: { ...FOLK.brother2, cloth: '#8a5a6a', top: '#8a5a6a', shade: '#6b4351', sash: '#e6d3a0' },
  canaan: { ...FOLK.man, cloth: '#7a4038', top: '#7a4038', shade: '#5c2f2a', sash: '#d9a24a', gown: 0, turban: '#4a3a4a', edge: '#e0b060' },
};
const at = (cx, cy, z, o) => ({ cx, cy, z, ...o }), C0 = at(200, 150, 0.95);
const SIX = { ...C0, x: 0, say: 0 }, SONS = { ...C0, say: 0, point: 0, turn: 0, x: 1 }, OAK = { ...C0, cut: 0, fall: 0 };
/** 这一章用到的零件 */
const parts = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), H = wildStage(S), Z = sinaiStage(S), last = {}, { poly, limb, box, oval, fade, put, lens, person, sky, flat, cam } = S;
  const ov = (x) => ((x % 1) + 1) % 1;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,30,34,.2)'); person(w, x, y, { breath: br(now, x), ...o }); };
  const rod = (x, y, h = 98) => S.staff(x, y, h, 0);
  const moses = (x, y, now, { face = -1, say = 0, open = 0, ...o } = {}) => { const w = Math.sin(now * 2.2) * 3; rod(x + 17 * face, y + 2); man('mosesold', x, y, now, { face, h2: [17, -54], h1: open > 0.02 ? [lerp(8, 33, open), lerp(-42, -84 + w, open)] : say > 0.02 ? [lerp(8, 30, say), lerp(-42, -66 + w, say)] : [8, -42], ...o }); };
  /** 往事：四周压暗一圈 */
  const past = (c = '84,40,26', a = 0.5) => { const q = g.createRadialGradient(200, 126, 130, 200, 126, 430); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${a})`); box(-1600, -900, 3800, 2400, `rgba(${c},.07)`); g.fillStyle = q; g.fillRect(-1600, -900, 3800, 2400); };
  /** 往西看：河在中间，对岸是山；和第 31 章同一个地方 */
  const west = (v, now, kind = 'day', near = '#cda772') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [300, 118, 21] : [330, 30, 16], hills: d ? ['#7f6a80', '#6f7058'] : ['#8fa8b2', '#7f9a78'], y: 176 }); lens(v, 0.5, () => { S.ridge(186, 12, d ? '#7c8054' : '#94ad62', 0.02, 2); for (let n = 0; n < 40; n++) oval(-500 + n * 44 + RN[n] * 20, 176 + RN[n + 7] * 12, 7, 5, d ? '#5a6a48' : '#5f8a48'); flat(191, d ? '#8a8258' : '#a9b86c'); poly([[-1500, 197], [40, 194], [200, 199], [360, 194], [1900, 198], [1900, 213], [360, 210], [200, 214], [40, 209], [-1500, 212]], d ? '#d9a27c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ov((q * 61 + now * 5) / 1300) * 1300, 200 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(213, d ? '#a5735a' : '#bfa870'); }); lens(v, 1, () => flat(224, near)); };
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8], q = FACE[i % 5]; oval(-3, 1.6, 6, 3, q); oval(6, 2, 6, 3, q); put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (arm > 0) { const hy = lerp(-44, -104, arm); limb([[6, -74], [16, lerp(-58, -84, arm)], [22, hy]], c, 7); oval(23, hy - 1, 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const ox = (x, y, k, now, { c = '#9a5f3c', d = '#7a482c', young = 0, face = 1 } = {}) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-15, c], [23, c]]) limb([[u, -24], [u, -1]], q, 6.4); oval(0, -35, 30, 15.5, c); poly([[14, -47], [32, -52], [36, -32], [18, -24]], c); const h = -46 + Math.sin(now * 0.9 + x) * 1.2; limb([[26, -40], [38, h]], c, 13); oval(42, h + 1, 11, 7.4, c, 0.4); oval(50, h + 5, 4.6, 4, '#d8b290'); if (!young) { limb([[36, h - 5], [32, h - 15], [38, h - 20]], '#efe3c8', 3); limb([[41, h - 6], [44, h - 16], [51, h - 18]], '#efe3c8', 3); } limb([[33, h - 1], [25, h + 1]], d, 4); limb([[-29, -40], [-35, -28], [-34, -14 + Math.sin(now * 1.6 + x) * 2]], d, 3); }, 0, face);
  /** 平常的旷野 */
  const wild = (v, now, kind = 'day', { land, hills, sun } = {}) => { const d = kind === 'dusk', n = kind === 'night', w = kind === 'dawn'; sky(kind, v, now, { sun: sun === undefined ? (n ? [80, 20, 13] : d ? [320, 126, 19] : w ? [80, 100, 18] : [80, 28, 16]) : sun, hills: hills ?? (n ? ['#2c3160', '#232650'] : d ? ['#7f5a80', '#64456a'] : ['#b9a08a', '#a98c70']) }); lens(v, 1, () => { flat(222, land ?? (n ? '#34345a' : d ? '#9a6a56' : '#d2aa78')); grit(226, n ? 'rgba(16,14,40,.3)' : 'rgba(110,70,40,.2)'); }); };
  /** 在埃及做砖 */
  const bricks = (now, p) => { const v = cam(p, now); sky('noon', v, now, { sun: [320, 6, 16], hills: ['#d3ab78', '#c69863'] }); lens(v, 1, () => { flat(220, '#c99c63'); for (let r = 0; r < 7; r++) for (let n = 0; n < 9 - (r % 2); n++) box(262 + n * 26 + (r % 2) * 13, 226 - r * 14, 24, 12, (n + r) % 3 ? '#a87850' : '#94683f', 1); for (const [w, x, o] of [['servant', 74, 0], ['man', 138, 2], ['man2', 202, 1]]) { man(w, x, 254, now, { face: 1, step: now * 2.4 + o, lean: 0.34, nod: 0.3, h1: [16, -72], h2: [10, -70] }); for (let n = 0; n < 3; n++) box(x - 2, 166 - n * 10, 24, 9, n % 2 ? '#a87850' : '#94683f', 1); } const u = Math.sin(now * 1.6); man('taskmaster', 22, 256, now, { face: 1, h1: [28, -92 + u * 6] }); limb([[50, 164 + u * 6], [68, 148 + u * 10], [92, 156 + u * 4], [106, 176 - u * 6]], '#4a3028', 2.2); }); past(undefined, 0.35); };
  const GIRL = ['mahlah', 'noah5', 'hoglah', 'milcah', 'tirzah'];
  const KG = [1, 0.97, 0.95, 0.93, 0.93];
  /** 五个姐妹：xs 五个人的脚底 x，f 朝向，o(n) 给每个人的姿势 */
  const five = (now, xs, y, f = 1, o = () => ({})) => [3, 1, 2, 0, 4].forEach((n) => man(GIRL[n], xs[n], y + [0, -5, 2, -4, 6][n], now, { k: KG[n], face: f, ...o(n) }));
  /** 山坡上的地：一块块梯田，lit 前面几块亮着 */
  const fields = (now, lit, C, n = 10) => { for (let i = 0; i < n; i++) { const c = i % 5, r = Math.floor(i / 5), a = cl(lit * n - i), x = 40 + c * 66 + r * 14, y = 176 + r * 34, q = [[x, y], [x + 60, y - 4], [x + 68, y + 24], [x + 4, y + 28]]; poly(q, '#8f9c66'); if (a > 0.01) { fade(a, () => { poly(q, C[i % C.length]); for (let m = 0; m < 3; m++) limb([[x + 6 + m, y + 6 + m * 7], [x + 60 + m, y + 2 + m * 7]], 'rgba(255,250,220,.4)', 1.6); }); } } };
  return { S, J, H, Z, ov, br, man, moses, past, west, gait, folk, grit, ox, wild, bricks, GIRL, KG, five, fields };
};
const START = {
  lots: { ...C0, u: 0 }, machir: { ...C0, u: 0 }, five: SIX, tirzah: C0, five2: { ...SIX, x: 1 }, moses: C0, door: C0, plots: { ...C0, n: 0 }, step: { ...C0, u: 0 }, own: { ...C0, u: 0 }, sea: { ...C0, u: 0 }, tappuah: C0, plain: C0, stay: { ...C0, u: 0 }, toil: C0, egypt: C0,
  sons: { ...SONS, x: 0 }, sons2: SONS, kin: { ...SONS, cx: 270, cy: 170, z: 1.4 }, point: SONS, wood: C0, iron: { ...C0, x: 0 }, ten: C0, wander: C0, back: { ...SONS, cx: 230 }, hill: { ...C0, u: 0 }, iron2: C0, hug: { ...C0, u: 0 }, swing: OAK, fell: { ...OAK, cut: 1 },
};
export const BEATS = chain(START, [
  ['签还在一支一支地抽', 'lots', 8, at(206, 170, 1.4, { u: 1 })],
  ['玛吉那一支会打仗', 'machir', 7, at(200, 150, 1.12, { u: 1 })],
  ['五个女人从人群里走了出来', 'five', 9, at(196, 160, 1.15, { x: 1 })],
  ['背上背着自己的孩子', 'tirzah', 8, at(196, 184, 2)],
  ['答应她们的是摩西', 'moses', 7, at(200, 166, 1.4)],
  ['玛拉说：「耶和华', 'five2', 8, at(214, 162, 1.3, { say: 1 })],
  ['那一天，他就在会幕门口', 'door', 7, at(200, 156, 1.15)],
  ['玛拿西在河西分到十份地', 'plots', 9, at(200, 176, 1.12, { n: 1 })],
  ['自己先脱了鞋，踩上去', 'step', 9, at(200, 204, 2, { u: 1 })],
  ['在河边她问过姐姐', 'own', 9, at(200, 156, 1.1, { u: 1 })],
  ['西边一直到大海', 'sea', 7, at(200, 150, 1.1, { u: 1 })],
  ['有一座城叫他普亚', 'tappuah', 7, at(200, 160, 1.2)],
  ['北边的平原里还有几座大城', 'plain', 8, at(206, 150, 1.12)],
  ['玛拿西的人「没能', 'stay', 8, at(204, 164, 1.2, { u: 1 })],
  ['就叫迦南人服劳役', 'toil', 8, at(176, 166, 1.2)],
  ['在埃及干的就是这个', 'egypt', 8, at(170, 170, 1.3)],
  ['约瑟的子孙一大群人来找', 'sons', 8, at(200, 156, 1.1, { x: 1 })],
  ['我是个人口很多的大族', 'sons2', 7, at(170, 172, 1.7, { say: 1 })],
  ['约书亚自己就是以法莲人', 'kin', 7, at(284, 176, 2)],
  ['指了指他们身后的山', 'point', 8, at(200, 146, 1.05, { point: 1, turn: 1 })],
  ['山上全是树，黑压压', 'wood', 8, at(200, 150, 1.12)],
  ['铁车是打仗用的马车', 'iron', 8, at(200, 166, 1.2, { x: 1 })],
  ['十个人说，那里的人太强', 'ten', 7, at(200, 172, 1.35)],
  ['上帝叫他们在旷野里走了四十年', 'wander', 7, at(200, 156, 1.15)],
  ['他把他们的话还给了他们', 'back', 7, at(236, 166, 1.5, { point: 0.2 })],
  ['那山地也要归你们', 'hill', 8, at(200, 140, 1.12, { u: 1 })],
  ['即使他们有铁车', 'iron2', 7, at(200, 150, 1.12)],
  ['最外面那棵橡树', 'hug', 8, at(200, 160, 1.15, { u: 1 })],
  ['抡起了斧子', 'swing', 9, at(200, 176, 1.4, { cut: 1 })],
  ['林子里头一回照进了光', 'fell', 12, at(200, 150, 1, { fall: 1 })],
]);
const sets = (K) => {
  const { S, J, H, Z, ov, br, man, moses, past, west, gait, folk, grit, ox, wild, bricks, GIRL, KG, five, fields } = parts(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, sky, flat, cam } = S;
  const E = egyptStage(S, K), IRON = '#8a8f9a', LAND = ['#e0b25a', '#a9c07a', '#c98a9a', '#7fa8b2', '#c9a06a', '#d97a5a', '#a890c4', '#e8cf7a', '#6f9a8a', '#d9a0b4'];
  /** 吉甲营地的地面 */
  const gil = (v, now, time = 'day') => { J.gilgal(v, now, { time, stones: 0, city: 0, tents: 1 }); lens(v, 1, () => { flat(222, time === 'dusk' ? '#a5735a' : '#cdae74'); grit(228); }); };
  /** 背在背上的孩子 */
  const babe = (x, y, k, f = 1, now = 0) => put(x, y, k, () => { oval(-13, -62 + Math.sin(now * 1.3) * 0.4, 11, 15, '#e6d3a0'); limb([[-20, -72], [8, -76]], '#c9ae78', 3.4); oval(-14, -80, 7.4, 8, '#b57c55'); poly([[-22, -80], [-20, -88], [-10, -90], [-7, -84], [-14, -84]], '#3a2620'); }, 0, f);
  /** 密密的林子：n 棵，y 山脚；lit 亮一点 */
  const forest = (v, now, z, y, n, k, c1, c2, off = 0) => lens(v, z, () => { for (let i = 0; i < n; i++) { const x = -420 + (i * 1240) / n + RN[(i + off) % 400] * 20; S.tree(x, y + RN[(i + off + 60) % 400] * 8, k * (0.86 + RN[(i + off + 9) % 400] * 0.3), i % 2 ? c1 : c2, i % 2 ? c2 : c1); } });
  /** 橡树：很粗的树干。r 倒下的角度，cut 砍口多深 */
  const oak = (x, y, r = 0, cut = 0) => { poly([[x - 40, y + 4], [x - 30, y - 24], [x + 30, y - 24], [x + 42, y + 4], [x + 18, y], [x, y + 6], [x - 18, y]], '#6d4a34'); put(x, y - 22, 1, () => { poly([[-30, 0], [-25, -70], [-30, -130], [30, -130], [25, -70], [30, 0]], '#7a543a'); poly([[6, 0], [8, -130], [30, -130], [25, -70], [30, 0]], '#5f402c'); for (const u of [-16, -4, 14]) limb([[u, -6], [u + 2, -50], [u - 2, -100]], '#4f3424', 1.6); for (const f of [-1, 1]) limb([[f * 16, -118], [f * 52, -160]], '#6d4a34', 14); for (const [a, b, q] of [[-70, -168, 44], [-26, -196, 52], [30, -198, 54], [74, -166, 44], [0, -158, 48]]) oval(a, b, q, q * 0.72, '#5f7a4a'); for (const [a, b, q] of [[-46, -186, 28], [14, -212, 32], [58, -184, 24]]) oval(a, b, q, q * 0.66, '#7d9468'); if (cut > 0.02) { poly([[-31, -10], [-31 + 40 * cut, -18], [-30, -28]], '#e0b884'); limb([[-30, -12], [-31 + 38 * cut, -18]], '#b98a56', 1.6); } }, r); };
  /** 斧子：手在 (x, y)，角度 r */
  const axe = (x, y, r) => put(x, y, 1, () => { limb([[0, 14], [0, -34]], '#8a5a34', 3.6); poly([[-1, -36], [13, -40], [15, -24], [-1, -28]], '#9aa0ac'); }, r);
  const six = ({ now, p, B }) => { const v = cam(p, now), t = p.x; gil(v, now); lens(v, 1, () => { J.folk(-560, 40, 238, 30, now, { k: 1.5, spread: 10 }); const st = gait('six', t * 60), w = st === null ? null : now * 4;
    five(now, [44, 18, -8, 70, 96].map((x, n) => x + t * [112, 78, 48, 86, 90][n]), 256, 1, (n) => ({ step: w === null ? null : w + n, ...(n === 0 ? { h1: [lerp(8, 27, p.say), lerp(-42, -64 - Math.sin(now * 2.4) * 3, p.say)] } : {}) })); babe(96 + t * 90, 262, 0.93, 1, now);
    man('eleazar', 270, 250, now, { face: -1, nod: 0.08 }); man('joshuagray', 312, 252, now, { k: 1.03, face: -1, nod: 0.06 }); man('chief', 350, 248, now, { face: -1 }); }); };
  /** 约瑟的子孙和约书亚；身后是山 */
  const sons = ({ now, p }) => { const v = cam(p, now), q = p.point, T = p.turn > 0.5; J.air(v, now, 'day'); lens(v, 0.6, () => { poly([[-900, 230], [-300, 180], [-120, 120], [-10, 76], [80, 70], [170, 112], [250, 170], [360, 204], [1500, 230]], '#6f8a58'); for (let n = 0; n < 70; n++) { const x = -240 + n * 8.4, h = 74 + Math.pow(Math.abs(x - 40) / 210, 1.5) * 130; if (h < 216) oval(x, h + 8 + RN[n] * 34, 12, 10, n % 2 ? '#4f6b44' : '#5f7d4c'); } }); lens(v, 1, () => { flat(222, '#cdae74'); grit(228); const go = (1 - p.x) * 90, st = go > 1 ? now * 3.4 : null; J.folk(-560 - go, 30 - go, 240, 44, now, { k: 1.5, spread: 14, walk: go > 1 ? 1 : 0 });
    [['l5', 40, 246, 1], ['l2', 74, 252, 2], ['chief2', 112, 246, 3], ['chief', 154, 254, 0]].forEach(([w, x, y, o]) => man(w, x - go, y, now, { face: T ? -1 : 1, nod: T ? -0.1 : 0.02, step: st === null ? null : st + o, ...(o === 0 && !T ? { h1: [lerp(8, 27, p.say), lerp(-42, -66 - Math.sin(now * 2.6) * 3, p.say)] } : {}) }));
    man('joshuagray', 284, 254, now, { k: 1.03, face: -1, nod: -0.04 * q, h1: [lerp(8, 34, q), lerp(-42, -92, q)] }); man('eleazar', 330, 250, now, { face: -1 }); }); };
  return {
    lots: ({ now, p }) => { const v = cam(p, now), u = p.u; gil(v, now); lens(v, 1, () => { for (let n = 0; n < 4; n++) folk(40 + n * 38, 246 - (n % 2) * 5, 0.98, n * 3 + 1); man('eleazar', 212, 254, now, { face: 1, nod: 0.12, h1: [26, lerp(-40, -78, u)], h2: [22, -36] }); put(238, 226, 1, () => { oval(0, 1, 17, 4, 'rgba(90,60,34,.3)'); poly([[-8, -22], [8, -22], [17, -5], [13, 2], [-13, 2], [-17, -5]], '#8a5a3a'); limb([[-9, -20], [9, -20]], '#e0b860', 2.6); }); box(236, lerp(204, 162, u), 5, 18, '#f0dcae', 2); man('joshuagray', 296, 254, now, { k: 1.03, face: -1, nod: 0.08 }); man('chief', 338, 250, now, { face: -1 }); }); },
    five: six, five2: six, sons, sons2: sons, kin: sons, point: sons, back: sons,
    /** 河东的基列和巴珊 */
    machir({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { sun: [320, 96, 18], land: '#a9b06c', hills: ['#94ad62', '#7f9a58'] }); lens(v, 1, () => { for (let n = 0; n < 6; n++) J.olive(210 + n * 38, 232 + (n % 2) * 4, 0.6, 'day'); const x = 60 + p.u * 60; for (const [w, d, o] of [['l1', 0, 0], ['l3', -40, 1.4], ['l4', -80, 2.8]]) { man(w, x + d, 256, now, { face: 1, step: now * 3.2 + o, h1: [16, -58] }); limb([[x + d + 16, 258], [x + d + 16, 144]], '#7a5236', 3); poly([[x + d + 11, 144], [x + d + 16, 127], [x + d + 21, 144]], '#aab0ba'); } ox(286, 262, 0.9, now); S.sheep(346, 262, 1, now); }); },
    tirzah({ now, p }) { const v = cam(p, now); gil(v, now); lens(v, 1, () => { J.folk(-500, 60, 236, 26, now, { k: 1.4, spread: 10 }); man('mahlah', 222, 256, now, { face: 1, nod: 0.02 }); man('tirzah', 172, 260, now, { k: 0.95, face: 1, nod: -0.02, h1: [10, -62], h2: [6, -58] }); babe(172, 260, 0.95, 1, now); }); },
    /** 从前：摩西对她们说 */
    moses({ now, p }) { const v = cam(p, now); west(v, now); lens(v, 1, () => { five(now, [130, 100, 70, 158, 114], 256, 1, (n) => (n === 4 ? { h1: [20, -58] } : {})); man('mosesold', 262, 254, now, { face: -1, h2: [28, -60 + Math.sin(now * 2.2) * 3] }); S.staff(276, 256, 94, 1); }); past(); },
    door({ now, p }) { const v = cam(p, now); H.court(v, now, { kind: 'day', open: 0.7, lit: 0.35, fire: 8, chair: false }); lens(v, 1, () => { five(now, [96, 68, 40, 124, 82], 256, 1); man('mosesold', 236, 250, now, { face: -1, nod: 0.06 }); S.staff(250, 252, 94, 1); man('joshua', 300, 252, now, { k: 1.05, face: -1, nod: 0.02 }); }); past(); },
    /** 十份地，一份一份亮起来 */
    plots({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#a9b06c', hills: ['#94ad62', '#7f9a58'] }); lens(v, 1, () => { poly([[-1500, 200], [-40, 172], [420, 166], [1900, 200], [1900, 900], [-1500, 900]], '#9fae66'); fields(now, p.n, LAND, 10); for (let n = 0; n < 5; n++) { const a = cl(p.n * 10 - 5 - n); if (a > 0.02) fade(a, () => person(GIRL[n], 40 + n * 66 + 48, 240, { k: 0.44 * KG[n], face: 1, breath: br(now, n) })); } }); },
    /** 得撒脱了鞋，踩上自己的地 */
    step({ now, p }) { const v = cam(p, now), u = p.u, x = lerp(128, 206, u), st = gait('tz', x); wild(v, now, 'day', { land: '#a9b06c', hills: ['#94ad62', '#7f9a58'] }); lens(v, 1, () => { poly([[158, 238], [1900, 232], [1900, 900], [120, 900], [140, 270]], '#a86f48'); for (let n = 0; n < 6; n++) limb([[156 - n * 3, 243 + n * 7], [620, 239 + n * 7]], 'rgba(80,46,28,.32)', 2); for (let n = 0; n < 16; n++) { const X = 236 + (n % 8) * 24, Y = 246 + Math.floor(n / 8) * 16; limb([[X, Y], [X - 3, Y - 8]], '#8fae5a', 2); limb([[X, Y], [X + 3, Y - 8]], '#8fae5a', 2); } for (const q of [100, 112]) { oval(q, 264, 7, 3, '#8a5a3a'); limb([[q - 3, 263], [q + 3, 261]], '#e0c890', 1.4); } person('child', 66, 262, { k: 0.4, sit: 1, seat: 12, legs: 'cross', face: 1, nod: -0.1, breath: br(now, 1), h1: [18, -44] }); man('tirzah', x, 262, now, { k: 0.95, face: 1, nod: 0.24, step: st === null ? null : st * 0.8 }); }); },
    own({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { land: '#8f8a58', hills: ['#7f7a5a', '#6a6648'] }); lens(v, 1, () => { for (const [x, k] of [[330, 0.9], [376, 1.1]]) J.olive(x, 240, k, 'dusk'); poly([[196, 236], [330, 234], [420, 300], [150, 300]], '#94603f'); five(now, [150, 118, 86, 178, 224], 258, 1); babe(224, 264, 0.93, 1, now); glow(250, 244, 110, 0.34 * p.u, '255,226,160'); }); },
    sea({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [120, 128, 21], hills: null }); lens(v, 0.7, () => { box(-1600, 176, 3600, 60, '#5f7fa0', 0); for (let n = 0; n < 30; n++) box(-400 + ov((n * 61 + now * 5) / 1200) * 1200, 182 + (n % 5) * 6, 26, 1.6, 'rgba(255,226,180,.5)', 1); }); lens(v, 1, () => { poly([[-1500, 226], [60, 216], [200, 224], [420, 204], [1900, 190], [1900, 900], [-1500, 900]], '#94905a'); for (const [x, y, k] of [[300, 226, 0.8], [350, 222, 1], [30, 240, 0.7]]) J.olive(x, y, k, 'dusk'); man('chief', 186, 250, now, { face: -1, nod: -0.04 }); man('l2', 224, 254, now, { face: -1 }); }); },
    /** 他普亚：墙里一家，墙外一家 */
    tappuah({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#a9b06c', hills: ['#94ad62', '#7f9a58'] }); lens(v, 1, () => { box(214, 170, 180, 64, '#c9a878', 2); for (let n = 0; n < 9; n++) box(214 + n * 20, 160, 12, 12, '#c9a878', 1); box(286, 196, 30, 38, '#4a3030', 2); for (const [x, k] of [[250, 0.5], [340, 0.55]]) S.house(x, 172, k, 0); for (const [x, y] of [[40, 240], [92, 236], [140, 242], [66, 262], [120, 264]]) { S.tree(x, y, 0.62, '#7d9468', '#647a53'); for (const [a, b] of [[-10, -46], [6, -52], [14, -40]]) oval(x + a, y + b, 2.6, 2.6, '#c8564a'); } man('chief', 176, 256, now, { face: 1 }); man('chief2', 250, 256, now, { face: -1 }); }); },
    plain({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#c2b46a', hills: ['#9fae8e', '#8a9f7a'] }); lens(v, 0.85, () => { J.town(296, 226, 0.9, { now }); J.town(120, 220, 0.56, { now }); }); lens(v, 1, () => { S.wheat(-300, 700, 256, 20, now); S.wheat(-300, 700, 274, 26, now); }); },
    /** 城门口的迦南人不走 */
    stay({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#c2b46a', hills: ['#9fae8e', '#8a9f7a'] }); lens(v, 1, () => { box(232, 130, 900, 110, '#b98d68', 2); for (let n = 0; n < 14; n++) box(232 + n * 30, 118, 18, 14, '#b98d68', 1); box(290, 168, 54, 72, '#3a2430', 2); for (const [w, x, o] of [['canaan', 262, 0], ['canaan', 372, 1], ['eastman', 318, 2]]) { man(w, x, 252, now, { face: -1, nod: -0.02, h1: [16, -58] }); limb([[x - 16, 254], [x - 16, 146]], '#5a4034', 3); poly([[x - 21, 146], [x - 16, 130], [x - 11, 146]], '#8a8f9a'); } for (const [w, x] of [['chief', 118], ['l1', 78], ['l3', 40]]) man(w, x - p.u * 26, 256, now, { face: 1, step: p.u > 0.03 && p.u < 0.97 ? -now * 2.4 : null }); }); },
    toil({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#c2b46a', hills: ['#9fae8e', '#8a9f7a'] }); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - r; n++) box(272 + n * 30 + r * 14, 228 - r * 18, 28, 16, (n + r) % 2 ? '#b3a27f' : '#a08f70', 2); for (const [x, o] of [[96, 0], [156, 1.6], [216, 3]]) { man('canaan', x, 256, now, { face: 1, lean: 0.34, nod: 0.3, step: now * 2.4 + o, h1: [2, -80], h2: [-4, -78] }); box(x - 14, 160, 28, 17, '#b3a27f', 2); } man('l1', 36, 254, now, { face: 1, h1: [28, -84] }); limb([[62, 172], [70, 150]], '#8a5a34', 3); }); },
    egypt({ now, p }) { bricks(now, p); },
    wood({ now, p }) { const v = cam(p, now); J.air(v, now, 'dusk'); forest(v, now, 0.5, 170, 34, 0.9, '#3f5a44', '#34503e', 0); forest(v, now, 0.7, 214, 28, 1.2, '#35503c', '#2c4636', 40); lens(v, 1, () => { flat(238, '#2f4434'); for (let n = 0; n < 5; n++) glow(70 + n * 66, 226 - (n % 2) * 8, 9, 0.9, '255,190,100'); }); forest(v, now, 1, 290, 14, 1.4, '#284034', '#22382e', 90); },
    iron({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#c2a66a', hills: ['#9fae8e', '#8a9f7a'] }); lens(v, 1, () => { const x = lerp(-60, 170, p.x); for (const [d, y, k] of [[-150, 244, 0.8], [0, 262, 1.05]]) E.chariot(x + d, y, k, now, { go: 1, c: IRON, riders: () => { person('canaan', -4, 0, { k: 0.8, face: 1, lean: 0.1, breath: br(now), h1: [30, -46] }); } }); S.dust(262, now * 3, 0.34); }); past(undefined, 0.3); },
    /** 四十年前：十个探子报告，年轻的约书亚站在一边 */
    ten({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 236, rows: 2, k: 0.8, people: 0.2, lit: 0.4 }); for (let n = 0; n < 10; n++) folk(30 + (n % 5) * 36 + Math.floor(n / 5) * 16, 246 + Math.floor(n / 5) * 14, 0.92, n * 3 + 1, { face: 1, arm: n % 4 === 1 ? 1 : 0 }); man('joshua', 304, 256, now, { k: 1.05, face: -1, nod: 0.1 }); }); past('60,24,40', 0.45); },
    wander({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { land: '#d8a878' }); lens(v, 1, () => { S.ridge(234, 14, '#cf9b68', 0.012, 4); J.folk(60, 340, 236, 40, now, { k: 0.7, walk: 1, spread: 8 }); S.ridge(270, 16, '#bf8a5c', 0.01, 2); S.dust(244, now, 0.2); }); past(undefined, 0.4); },
    hill({ now, p }) { const v = cam(p, now); J.air(v, now, 'dawn'); lens(v, 0.7, () => { poly([[-900, 240], [-200, 200], [20, 120], [130, 70], [230, 66], [340, 126], [520, 200], [1500, 240]], '#7f9a58'); for (let n = 0; n < 90; n++) { const x = -160 + n * 7.4, h = 66 + Math.pow(Math.abs(x - 180) / 250, 1.5) * 140; if (h < 214) oval(x, h + 8 + RN[n] * 60, 11, 9, n % 2 ? '#5f7d4c' : '#6f8f58'); } glow(180, 90, 170, 0.4 * p.u, '255,236,180'); }); lens(v, 1, () => { flat(228, '#a9b06c'); J.folk(-500, 150, 252, 34, now, { k: 1.4, spread: 14 }); man('chief', 186, 256, now, { face: 1, nod: -0.12 }); }); },
    /** 平原上停着的一排铁车 */
    iron2({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { land: '#94805a', hills: ['#6f6a78', '#5f6058'] }); lens(v, 1, () => { box(-1600, 150, 1840, 80, '#7a5a58', 2); for (let n = 0; n < 9; n++) box(-20 + n * 30, 138, 18, 14, '#7a5a58', 1); for (const [x, y, k] of [[250, 238, 0.62], [130, 246, 0.72], [10, 256, 0.93], [210, 268, 0.9]]) E.chariot(x, y, k, now, { go: 0, c: IRON }); }); },
    hug({ now, p }) { const v = cam(p, now), u = p.u; J.air(v, now, 'day'); forest(v, now, 0.6, 226, 30, 1.1, '#4f6b44', '#43603e', 20); lens(v, 1, () => { flat(236, '#7f8f58'); person('l1', lerp(168, 180, u), 258, { face: 1, breath: br(now), h1: [lerp(10, 26, u), -70], h2: [lerp(8, 22, u), -60] }); oak(220, 252); person('l3', 218, 262, { face: 1, breath: br(now, 1), h1: [lerp(10, 26, u), -66], h2: [lerp(-8, -24, u), -66] }); person('l4', lerp(272, 262, u), 258, { face: -1, breath: br(now, 2), h1: [lerp(10, 26, u), -70], h2: [lerp(8, 22, u), -60] }); man('chief', 110, 256, now, { face: 1, nod: -0.14 }); for (const [x, y] of [[60, 256], [26, 250]]) { man('l2', x, y, now, { face: 1 }); axe(x + 14, y - 50, 0.3); } }); },
    /** 第一斧 */
    swing({ now, p }) { const v = cam(p, now), t = ov(now * 0.45), sw = t < 0.6 ? t / 0.6 : 1 - (t - 0.6) / 0.12, a = cl(sw), hit = t > 0.7 && t < 0.8; J.air(v, now, 'day'); forest(v, now, 0.6, 226, 30, 1.1, '#4f6b44', '#43603e', 20); lens(v, 1, () => { flat(236, '#7f8f58'); J.folk(-500, 60, 244, 24, now, { k: 1.5, spread: 10 }); oak(262, 254, hit ? 0.006 : 0, 0.15 + 0.5 * p.cut); const hx = lerp(38, -4, a), hy = lerp(-50, -102, a); man('chief', 180, 258, now, { face: 1, lean: lerp(0.16, -0.12, a), nod: 0.06, h1: [hx, hy], h2: [hx - 5, hy + 7] }); axe(180 + hx, 258 + hy, lerp(1.5, -0.7, a)); if (hit) for (let n = 0; n < 5; n++) oval(232 - n * 7, 206 - RN[n] * 22, 3, 2, '#e0b884'); for (let n = 0; n < 7; n++) oval(206 + n * 8, 262 + (n % 3) * 3, 4, 1.8, '#e0b884'); }); },
    /** 树倒了，一小块平地亮起来，够搭一顶帐棚 */
    fell({ now, p }) { const v = cam(p, now), f = p.fall, r = 1.42 * cl(f * 1.7) ** 2, lit = cl(f * 1.7 - 0.7); J.air(v, now, 'dusk'); forest(v, now, 0.6, 226, 30, 1.1, '#43583e', '#3a4e38', 20); lens(v, 1, () => { flat(236, '#5f6a44'); fade(lit, () => { poly([[60, -200], [170, -200], [292, 250], [110, 250]], 'rgba(255,224,150,.26)'); oval(202, 258, 104, 20, '#d9b866'); oval(202, 256, 74, 13, '#f0d488'); }); oak(292, 250, r, 1); for (const [w, x, y, n] of [['chief', 160, 258, 0], ['l1', 118, 254, 1], ['l3', 78, 258, 2]]) { man(w, x, y, now, { face: 1, nod: lit > 0.4 ? 0.1 : -0.12 }); axe(x + 14, y - 40, 0.2); } J.folk(-500, 40, 246, 22, now, { k: 1.5, spread: 10, time: 'dusk' }); if (r > 1.3 && lit < 0.9) S.dust(256, now * 3, 0.4 * (1 - lit)); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
