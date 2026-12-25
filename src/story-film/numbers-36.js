// 《民数记》第 36 章，「讲成故事」的写法：上一回是五个姐妹去要地，这一回是叔伯们来说他们的担心；摩西说他们也说得对，地照样是她们的。最后停在约旦河边，这卷书在这里收尾。
// 五个姐妹、父亲的外衣、夜里的灯、会幕的院子，和第 27 章同一套。上帝只有从上面落下来的光。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { wildStage } from './numbers-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];
const girl = (skin, cloth, shade, sash, wrap) => ({ ...FOLK.woman, skin, cloth, top: cloth, shade, sash, wrap, band: shade });
const MORE = {
  mahlah: girl('#ad7449', '#a83f4f', '#842f3c', '#f0d9a0', '#e9a9a4'), noah5: girl('#b07850', '#3f7f8f', '#2e606d', '#f0d9a0', '#a9d3da'), hoglah: girl('#a26a44', '#c98a3c', '#a06c2a', '#7a2f3a', '#f0d09a'),
  milcah: girl('#b57c55', '#7a5a9a', '#5c4276', '#f0d9a0', '#cdb9e2'), tirzah: girl('#b57c55', '#6f9a5a', '#547642', '#f0d9a0', '#c9e0b4'),
  zelo: { ...FOLK.man, cloth: '#8a6a4a', top: '#8a6a4a', shade: '#6b5036', sash: '#d9b060', wrap: '#e0d2b4', band: '#6b5036', beard: '#6a5a4c' }, eleazar: { ...JOSHUA_FOLK.eleazar },
  young: { ...FOLK.man, beard: undefined, top: '#b8673f', cloth: '#b8673f', shade: '#91502f', sash: '#f0d9a0', gown: 0 }, lad: { ...FOLK.man, beard: undefined, top: '#5f7486', cloth: '#5f7486', shade: '#475a69', sash: '#d9b060', gown: 0 }, priest1: JOSHUA_FOLK.priest1,
  uncle: { ...FOLK.man, cloth: '#6f7f5a', top: '#6f7f5a', shade: '#566344', sash: '#e0c890', wrap: '#e6dcc4', band: '#566344', beard: '#9a8f86', hair: '#9a8f86' }, uncle2: { ...FOLK.brother2, beard: '#b8aea4', hair: '#b8aea4', wrap: '#d8cbb0', band: '#7a5a48' }, uncle3: { ...FOLK.brother, beard: '#8a7f78', hair: '#8a7f78', wrap: '#efe3c4', band: '#8a6a36' },
};
const at = (cx, cy, z, o) => ({ cx, cy, z, ...o }), C0 = at(200, 150, 0.95);
const TALK = { ...C0, say: 0, them: 0, step: 0, tug: 0, light: 0 }, RING = { ...C0, out: 0, back: 0 }, LAMP = { ...C0, laugh: 0 };
/** 这一章用到的零件 */
const parts = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), H = wildStage(S), Z = sinaiStage(S), last = {}, { poly, limb, box, oval, glow, put, lens, person, sky, flat, wash } = S;
  const ov = (x) => ((x % 1) + 1) % 1;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,30,34,.2)'); person(w, x, y, { breath: br(now, x), ...o }); };
  /** 往事：四周压暗一圈 */
  const past = (c = '84,40,26', a = 0.5) => { const q = g.createRadialGradient(200, 126, 130, 200, 126, 430); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${a})`); box(-1600, -900, 3800, 2400, `rgba(${c},.07)`); g.fillStyle = q; g.fillRect(-1600, -900, 3800, 2400); };
  /** 往西看：河在中间，对岸是山；和第 31 章同一个地方 */
  const west = (v, now, kind = 'day', near = '#cda772') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [300, 118, 21] : [330, 30, 16], hills: d ? ['#7f6a80', '#6f7058'] : ['#8fa8b2', '#7f9a78'], y: 176 }); lens(v, 0.5, () => { S.ridge(186, 12, d ? '#7c8054' : '#94ad62', 0.02, 2); for (let n = 0; n < 40; n++) oval(-500 + n * 44 + RN[n] * 20, 176 + RN[n + 7] * 12, 7, 5, d ? '#5a6a48' : '#5f8a48'); flat(191, d ? '#8a8258' : '#a9b86c'); poly([[-1500, 197], [40, 194], [200, 199], [360, 194], [1900, 198], [1900, 213], [360, 210], [200, 214], [40, 209], [-1500, 212]], d ? '#d9a27c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ov((q * 61 + now * 5) / 1300) * 1300, 200 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(213, d ? '#a5735a' : '#bfa870'); }); lens(v, 1, () => flat(224, near)); };
  /** 帐棚里 */
  const room = (v, now, lamp = 1) => { wash(['#1f1a30', '#352638', '#4a3238']); lens(v, 0.9, () => { for (let n = -10; n < 18; n++) limb([[200 + n * 30, -260], [200 + n * 96, 232]], 'rgba(220,190,150,.07)', 3); }); lens(v, 1, () => { for (const x of [-40, 380]) limb([[x, 240], [x, -300]], '#6b4530', 6); box(-1600, 226, 3600, 900, '#4a323a'); glow(280, 196, 200, 0.55 * lamp); }); };
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8], q = FACE[i % 5]; oval(-3, 1.6, 6, 3, q); oval(6, 2, 6, 3, q); put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (arm > 0) { const hy = lerp(-44, -104, arm); limb([[6, -74], [16, lerp(-58, -84, arm)], [22, hy]], c, 7); oval(23, hy - 1, 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const SIT = { sit: 1, seat: 12, legs: 'cross' };
  /** 西奈山下：山在远处，左右帐篷 */
  const foot = (v, now, kind = 'day', { fire = 0, x = 300, light = 0, camp = 1, people = 0.3, cloud = 0.8 } = {}) => { const d = kind === 'dusk', n = kind === 'night'; sky(kind, v, now, { sun: n ? [70, 20, 13] : d ? [70, 118, 19] : [70, 34, 15], hills: null }); lens(v, 0.6, () => Z.mount(now, { x, y: 216, k: 0.86, tone: n ? 'night' : d ? 'dusk' : 'day', cloud, fire, smoke: fire * 0.6, light })); lens(v, 1, () => { flat(222, n ? '#34345a' : d ? '#9a6a56' : '#cda06c'); grit(226, n ? 'rgba(16,14,40,.3)' : 'rgba(110,70,40,.2)'); if (camp) Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 2, k: 0.8, people: n ? 0 : people, lit: n || d ? 0.5 : 0 }); }); };
  /** 平常的旷野 */
  const wild = (v, now, kind = 'day', { land, hills, sun } = {}) => { const d = kind === 'dusk', n = kind === 'night', w = kind === 'dawn'; sky(kind, v, now, { sun: sun === undefined ? (n ? [80, 20, 13] : d ? [320, 126, 19] : w ? [80, 100, 18] : [80, 28, 16]) : sun, hills: hills ?? (n ? ['#2c3160', '#232650'] : d ? ['#7f5a80', '#64456a'] : ['#b9a08a', '#a98c70']) }); lens(v, 1, () => { flat(222, land ?? (n ? '#34345a' : d ? '#9a6a56' : '#d2aa78')); grit(226, n ? 'rgba(16,14,40,.3)' : 'rgba(110,70,40,.2)'); }); };
  const GIRL = ['mahlah', 'noah5', 'hoglah', 'milcah', 'tirzah'];
  const KG = [1, 0.97, 0.95, 0.93, 0.93];
  /** 五个姐妹：xs 五个人的脚底 x，f 朝向，o(n) 给每个人的姿势 */
  const five = (now, xs, y, f = 1, o = () => ({})) => [3, 1, 2, 0, 4].forEach((n) => man(GIRL[n], xs[n], y + [0, -5, 2, -4, 6][n], now, { k: KG[n], face: f, ...o(n) }));
  return { S, J, H, Z, ov, br, man, past, west, room, gait, folk, SIT, foot, wild, five };
};
const START = {
  road: { ...C0, x: 0 }, zelo: C0, tug: { ...C0, u: 0 }, plea: TALK, worry: TALK, wed0: { ...C0, u: 0 }, ring: RING, horn: { ...C0, u: 0 }, girl: C0, right: { ...TALK, light: 0.6 }, guard: { ...TALK, cx: 96, cy: 180, z: 1.5 }, turn: { ...TALK, step: 1, them: 0 }, tribes: { ...C0, u: 0 }, after: C0, ring2: { ...RING, out: 1 },
  lamp: LAMP, ask: { ...LAMP, cx: 170 }, manna: C0, wed: { ...C0, x: 0 }, names: { ...C0, u: 0 }, coat: C0, count: { ...C0, x: 0 }, two: C0, plain: C0, dip: { ...C0, u: 0 }, look: { ...C0, u: 0 },
};
export const BEATS = chain(START, [
  ['今天轮到她们站在路边看了', 'road', 7, at(200, 156, 1.1, { x: 0.4 })],
  ['往会幕走的是几个上了年纪', 'road', 7, at(244, 170, 1.6, { x: 1 })],
  ['她们的父亲叫西罗非哈', 'zelo', 7, at(200, 170, 1.35)],
  ['攥住了姐姐的衣角', 'tug', 7, at(196, 190, 2.1, { u: 1 })],
  ['家长们站到摩西和众首领面前', 'plea', 8, at(214, 150, 1.05, { say: 1 })],
  ['他们愁的是以后', 'worry', 7, at(170, 166, 1.7, { say: 0.6 })],
  ['女人嫁了人，就算丈夫', 'wed0', 8, at(200, 160, 1.2, { u: 1 })],
  ['用石子在地上围了一圈', 'ring', 9, at(200, 206, 1.9, { out: 1 })],
  ['每五十年有一个禧年', 'horn', 8, at(200, 160, 1.25, { u: 1 })],
  ['得撒听得懂那颗石子', 'girl', 7, at(238, 196, 1.7)],
  ['摩西照耶和华的话回答', 'right', 8, at(236, 150, 1.3, { say: 0, them: 1, light: 0.9 })],
  ['玛拉往前站了半步', 'guard', 7, at(80, 178, 1.9, { step: 1 })],
  ['对着她们说，耶和华', 'turn', 8, at(150, 158, 1.25, { them: -1 })],
  ['十二个支派的男人', 'tribes', 8, at(200, 166, 1.3, { u: 1 })],
  ['往后也不止她们五个', 'after', 8, at(200, 160, 1.15)],
  ['把手里的石子放回了圈子中间', 'ring2', 8, at(200, 210, 2.2, { back: 1 })],
  ['五个人又围着那盏灯', 'lamp', 9, at(200, 190, 1.55, { laugh: 1 })],
  ['玛拉没有笑', 'ask', 7, at(150, 206, 2.2)],
  ['一起在沙地上捡吗哪', 'manna', 8, at(200, 176, 1.35)],
  ['叔叔牵来了一只羊', 'wed', 8, at(200, 166, 1.25, { x: 1 })],
  ['书上把五个名字又写了一遍', 'names', 9, at(200, 160, 1.15, { u: 1 })],
  ['父亲的名字，也留在那里', 'coat', 7, at(200, 176, 1.5)],
  ['这本书是从数人开始的', 'count', 8, at(200, 156, 1.15, { x: 1 })],
  ['只剩下迦勒和约书亚', 'two', 8, at(200, 160, 1.3)],
  ['上帝借着摩西吩咐的话', 'plain', 8, at(200, 140, 1.05)],
  ['把脚伸进水里', 'dip', 9, at(210, 190, 1.8, { u: 1 })],
  ['玛拉望着对岸', 'look', 11, at(206, 146, 1.1, { u: 1 })],
]);
const sets = (K) => {
  const { S, J, H, Z, ov, br, man, past, west, room, gait, folk, SIT, foot, wild, five } = parts(K, MORE), { poly, limb, box, oval, glow, fade, put, lens, person, flat, wash, tent, above, blaze, cam } = S;
  const C5 = ['#c98a9a', '#7fa8b2', '#e0b25a', '#a890c4', '#a9c07a'];
  /** 父亲的外衣 */
  const coat = (x, y) => put(x, y, 1, () => { poly([[-18, 0], [18, 0], [23, 56], [-22, 56]], '#8a6a4a'); poly([[-18, 0], [-6, 0], [-9, 56], [-22, 56]], '#6b5036'); limb([[-21, 53], [22, 53]], '#e8cf9a', 2); });
  /** 会幕的院子：左边远一点是五个姐妹，中间是叔伯们，右边是摩西和首领 */
  const plea = ({ now, p }) => { const v = cam(p, now), t = p.them; H.court(v, now, { kind: 'day', open: 0.8, lit: 0.35, fire: 8, chair: false }); lens(v, 1, () => {
    Z.crowd(now, { x0: -420, x1: 10, y: 234, rows: 2, n: 22, k: 1.1 }); man('eleazar', 344, 244, now, { face: -1 }); man('elder', 380, 246, now, { face: -1 }); if (p.light) above(292, 250, p.light, now);
    man('mosesold', 292, 250, now, { face: -1, nod: t < -0.3 ? 0.12 : 0.02, h2: [lerp(16, 30, Math.abs(t)), lerp(-56, -64 + Math.sin(now * 2.2) * 3, Math.abs(t))], h1: [9, -42] }); S.staff(306, 252, 94, 1);
    const f = t < -0.3 ? -1 : 1; man('uncle2', 170, 244, now, { face: f }); man('uncle3', 232, 246, now, { face: f, nod: 0.06 }); man('uncle', 202, 252, now, { face: f, h1: [lerp(8, 27, p.say), lerp(-44, -62 - Math.sin(now * 2.4) * 3, p.say)] });
    const s = p.step; five(now, [70 + s * 54, 40, 14, 100 - s * 18, 56 + s * 6], 254, 1, (n) => (n === 0 ? { h2: [lerp(-6, -22, s), lerp(-42, -46, s)] } : n === 4 ? { nod: 0.1, h1: [16, -56] } : n === 3 ? { nod: 0.06 } : {})); }); };
  /** 地上的一圈石子 */
  const ring = ({ now, p }) => { const v = cam(p, now); west(v, now); lens(v, 0.7, () => box(-1600, 212, 3600, 900, '#bd9868')); lens(v, 1, () => { flat(222, '#c9a26e'); const o = p.out, b = p.back, Q = []; for (let n = 0; n <= 24; n++) { const a = (n / 24) * 6.283; Q.push([226 + Math.cos(a) * 58, 254 + Math.sin(a) * 15]); } limb(Q, 'rgba(110,70,40,.35)', 2); for (let n = 0; n < 11; n++) { const a = (n / 11) * 6.283; oval(226 + Math.cos(a) * 58, 253 + Math.sin(a) * 15, 6, 4.4, n % 2 ? '#8f7f78' : '#a8988c'); }
    const h = o * (1 - b); person('uncle', 136, 264, { sit: 0.7, seat: 18, face: 1, lean: lerp(0.4, 0.28, h), nod: 0.26, breath: br(now), h1: [lerp(76, 44, h), lerp(-18, -50, h)], h2: [28, -34] }); const x = lerp(222, 182, h), y = lerp(250, 212, h); if (h > 0.4) oval(224, 254, 7, 3, 'rgba(90,56,34,.4)'); oval(x, y, 7, 5.2, '#c8564a'); oval(x - 2, y - 1.6, 2.2, 1.4, '#f0a898'); man('uncle3', 306, 250, now, { face: -1, nod: 0.24 }); man('uncle2', 344, 254, now, { face: -1, nod: 0.2 }); }); };
  const lamp = ({ now, p }) => { const v = cam(p, now), l = p.laugh, w = Math.sin(now * 6) * 0.03 * l; room(v, now, 1); lens(v, 1, () => { box(292, 128, 44, 4, '#8a5a34', 2); coat(314, 132); poly([[80, 262], [104, 240], [298, 240], [322, 262]], '#7a2f3a'); limb([[86, 258], [316, 258]], '#d9a04a', 1.8);
    for (const [q, x, y, f, k, n, o] of [['noah5', 176, 244, -1, 0.97, 0.1, {}], ['milcah', lerp(236, 206, l), 246, -1, 0.9, 0.1 + w, { lean: 0.1 + 0.42 * l }], ['mahlah', 112, 258, 1, 1, 0.12, {}], ['hoglah', 292, 258, -1, 0.95, 0.06, { h1: [28, -52 + Math.sin(now * 2.4) * 3], h2: [22, -46] }], ['tirzah', 250, 268, -1, 0.93, 0.16 - w * 2, {}]]) person(q, x, y, { k, face: f, ...SIT, lean: 0.06, nod: n, breath: br(now, x), ...o }); box(150, 252, 32, 6, '#8a5a3a', 3); S.oil(164, 251, 1.2, now); }); };
  return {
    plea, worry: plea, right: plea, guard: plea, turn: plea, ring, ring2: ring, lamp, ask: lamp,
    /** 站在路边看叔伯们走过去 */
    road({ now, p }) { const v = cam(p, now); west(v, now); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 2, k: 0.9, people: 0.5 }); for (const [w, d, o] of [['uncle', 0, 0], ['uncle2', -44, 1.4], ['uncle3', -88, 2.6]]) man(w, 210 + p.x * 74 + d, 246, now, { face: 1, step: now * 3.2 + o }); five(now, [120, 88, 56, 24, 152], 268, 1); }); },
    /** 父亲的坟：旷野里一堆石头，五个女儿 */
    zelo({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { for (const [x, y, r] of [[262, 246, 13], [286, 246, 14], [310, 246, 13], [274, 232, 13], [298, 232, 13], [286, 219, 11]]) oval(x, y, r, r * 0.74, '#b59a8e'); five(now, [206, 172, 138, 104, 226], 258, 1, () => ({ nod: 0.26 })); }); past('60,24,40', 0.4); },
    tug({ now, p }) { const v = cam(p, now), u = p.u; west(v, now); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 2, k: 0.9, people: 0.4 }); for (const [w, x, i] of [['uncle', 330, 0], ['uncle2', 360, 1]]) man(w, x, 240, now, { face: 1, k: 0.86, step: now * 3 + i }); man('mahlah', 206, 258, now, { face: 1, nod: 0.02 }); man('tirzah', 172, 264, now, { k: 0.93, face: 1, nod: 0.04, h1: [lerp(10, 30, u), lerp(-42, -60, u)] }); if (u > 0.5) poly([[194, 206], [204, 204], [204, 216]], '#842f3c'); }); },
    /** 出嫁：从自己家走到丈夫那一家，脚下的地也换了颜色 */
    wed0({ now, p }) { const v = cam(p, now), u = p.u, x = lerp(110, 262, u), st = gait('w0', x); wild(v, now, 'day', { land: '#b7b06c', hills: ['#9fae66', '#8a9a5a'] }); lens(v, 1, () => { poly([[-1500, 236], [190, 236], [170, 420], [-1500, 420]], '#c98a9a'); poly([[190, 236], [1900, 236], [1900, 420], [170, 420]], '#7fa8b2'); fade(u, () => poly([[60, 240], [188, 240], [180, 262], [44, 262]], '#7fa8b2')); limb([[190, 236], [170, 420]], '#f0e2c0', 3); S.house(44, 238, 1, 0); S.house(350, 238, 1.1, 0); man('uncle2', 92, 250, now, { face: 1 }); man('young', 312, 254, now, { face: -1 }); man('noah5', x, 256, now, { face: 1, step: st }); }); past(undefined, 0.3); },
    horn({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { sun: [320, 100, 18], land: '#a9b06c', hills: ['#94ad62', '#7f9a58'] }); lens(v, 1, () => { man('priest1', 110, 252, now, { face: 1, nod: -0.12, h1: [22, -88], h2: [16, -84] }); limb([[126, 166], [142, 162], [156, 150], [162, 134]], '#e6d3a0', 6); for (let n = 0; n < 3; n++) { const a = ov(now * 0.4 + n / 3); fade((1 - a) * 0.6, () => limb([[170 + a * 34, 118 - a * 16], [180 + a * 38, 132], [174 + a * 36, 148 + a * 10]], '#fff0c0', 2)); } S.house(330, 238, 1.1, 0.4); man('servant', 214 + p.u * 40, 256, now, { face: 1, step: p.u > 0.02 && p.u < 0.98 ? now * 3.4 : null }); person('child', 190 + p.u * 40, 260, { k: 0.56, face: 1, step: p.u > 0.02 && p.u < 0.98 ? now * 5 : null, breath: br(now) }); }); past(undefined, 0.3); },
    /** 近看得撒：她望着地上那颗石子 */
    girl({ now, p }) { const v = cam(p, now); west(v, now); lens(v, 0.7, () => box(-1600, 212, 3600, 900, '#bd9868')); lens(v, 1, () => { flat(222, '#c9a26e'); man('mahlah', 128, 254, now, { face: 1, nod: 0.12 }); man('milcah', 96, 250, now, { k: 0.9, face: 1, nod: 0.14 }); man('tirzah', 182, 260, now, { k: 0.93, face: 1, nod: 0.3, h1: [12, -50], h2: [8, -48] }); for (let n = 0; n < 11; n++) { const a = (n / 11) * 6.283; oval(284 + Math.cos(a) * 44, 256 + Math.sin(a) * 11, 5, 3.6, n % 2 ? '#8f7f78' : '#a8988c'); } man('uncle', 352, 254, now, { face: -1, h1: [30, -44] }); oval(320, 208, 6, 4.6, '#c8564a'); }); },
    /** 十二个支派，一个支派走到前面 */
    tribes({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#a5735a'); lens(v, 1, () => { for (let n = 0; n < 12; n++) { const x = 34 + n * 30, on = n === 6, y = on ? 244 + 16 * p.u : 240; limb([[x, y], [x, y - 74]], '#6d4530', 2.6); poly([[x, y - 74], [x + 20, y - 68], [x, y - 58]], on ? '#e0b25a' : ['#8f7a72', '#7f7a80', '#8a806a'][n % 3]); for (let m = 0; m < 3; m++) J.wee(x - 9 + m * 9, y + (m % 2) * 4, 1.3, on ? '#c98a3c' : ['#8f7a72', '#7f7a80', '#8a806a'][n % 3], now + n + m, { time: 'dusk' }); } glow(214, 236, 60, 0.4 * p.u, '255,226,150'); }); },
    /** 往后别家的女儿也照这样办：一户一户的灯 */
    after({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { land: '#8f8a58', hills: ['#7f7a5a', '#6a6648'] }); lens(v, 1, () => { for (const [x, y, k] of [[64, 232, 0.8], [160, 228, 0.7], [258, 230, 0.75], [350, 234, 0.85]]) S.house(x, y, k, 0.8); for (const [w, x, y, k] of [['woman', 96, 250, 0.9], ['woman2', 192, 246, 0.82], ['naomi', 290, 248, 0.86]]) man(w, x, y, now, { k, face: 1 }); S.wheat(-300, 60, 262, 24, now); S.wheat(210, 270, 264, 22, now); S.wheat(320, 700, 264, 24, now); }); past(undefined, 0.3); },
    /** 小时候：天刚亮，一群孩子在地上捡吗哪 */
    manna({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn'); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 60, y: 236, rows: 2, k: 0.8, people: 0.1, lit: 0.3 }); for (let n = 0; n < 90; n++) oval(-100 + RN[n] * 600, 232 + RN[n + 90] * 46, 3, 1.8, '#fbf6e6'); [['mahlah', 100, 254, 1, 0.7], ['hoglah', 152, 262, 1, 0.62], ['young', 214, 254, -1, 0.68], ['tirzah', 262, 264, -1, 0.46], ['lad', 312, 256, -1, 0.62]].forEach(([w, x, y, f, k], n) => { person(w, x, y, { k, face: f, sit: 0.7, seat: 18, lean: 0.36, nod: 0.24, breath: br(now, n), h1: [30, -10 + Math.sin(now * 2 + n) * 5], h2: [22, -26] }); }); S.jar(184, 264, 0.6); S.jar(340, 262, 0.6); }); past(undefined, 0.35); },
    /** 出嫁那天，叔叔牵来一只羊 */
    wed({ now, p }) { const v = cam(p, now), x = 20 + p.x * 74, st = gait('ucl', x); west(v, now); lens(v, 1, () => { Z.camp(now, { x0: 330, x1: 1300, y: 238, rows: 2, k: 0.9, people: 0.5 }); for (let n = 0; n < 9; n++) { const X = 150 + n * 24, Y = 132 + Math.sin((n / 8) * Math.PI) * 16; oval(X, Y + 4, 6, 4, n % 2 ? '#7f9a58' : '#a9c07a'); oval(X, Y, 3.4, 3.4, C5[n % 5]); } limb([[146, 258], [146, 132]], '#8a5a34', 3.4); limb([[346, 258], [346, 132]], '#8a5a34', 3.4); five(now, [196, 226, 256, 286, 318], 254, -1); man('uncle', x, 256, now, { face: 1, step: st, h1: [20, -46] }); limb([[x + 20, 210], [x + 48, 232]], '#d8b777', 1.8); S.sheep(x + 38, 262, 1.2, now); }); },
    /** 五个名字：五盏灯依次亮 */
    names({ now, p }) { const v = cam(p, now), O = ['mahlah', 'tirzah', 'hoglah', 'milcah', 'noah5'], CC = [0, 4, 2, 3, 1]; wash(['#241a30', '#3a2838', '#5a3a42']); lens(v, 1, () => { box(-1600, 250, 3600, 700, '#4f353a'); O.forEach((w, n) => { const a = cl(p.u * 6 - n), x = 64 + n * 68; fade(0.25 + 0.75 * a, () => { glow(x, 176, 60, 0.5 * a, '255,220,150'); man(w, x, 262, now, { k: w === 'tirzah' ? 0.93 : 0.95, face: 1 }); }); if (a > 0.02) { blaze(x, 140, 5, 10 * a, now + n, 1); poly([[x - 12, 142], [x + 13, 142], [x + 7, 149], [x - 7, 149]], C5[CC[n]]); } }); }); },
    coat({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { land: '#a87858' }); lens(v, 1, () => { tent(80, 252, 1.6, 0.6); limb([[186, 256], [186, 150]], '#8a5a34', 3); limb([[262, 256], [262, 150]], '#8a5a34', 3); limb([[180, 154], [268, 154]], '#8a5a34', 3); coat(224, 156); glow(224, 184, 80, 0.4, '255,226,160'); man('mahlah', 304, 256, now, { face: -1, nod: 0.06 }); man('tirzah', 334, 260, now, { k: 0.93, face: -1, nod: -0.04 }); }); },
    /** 四十年前在西奈，一家一家地数 */
    count({ now, p }) { const v = cam(p, now); foot(v, now, 'day', { x: 330 }); lens(v, 1, () => { man('mosesold', 74, 252, now, { face: 1 }); box(104, 234, 48, 6, '#8a5a3a', 2); for (const x of [108, 144]) box(x, 240, 5, 18, '#6d4530'); S.jar(128, 236, 0.7); for (let n = 0; n < 9; n++) { const x = 176 + n * 40 - p.x * 20; folk(x, 256 - (n % 2) * 5, 0.98, n * 3 + 1, { face: -1 }); } for (let n = 0; n < 9; n++) oval(98 + (n % 5) * 7, 262 + Math.floor(n / 5) * 4, 2.6, 2, '#6d5a50'); }); past(); },
    /** 剩下的两个老人，和他们身后的孩子们 */
    two({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#a5735a'); lens(v, 1, () => { J.folk(-500, 130, 244, 46, now, { k: 1.4, spread: 18, time: 'dusk' }); man('caleb', 186, 254, now, { face: 1 }); man('joshua', 226, 256, now, { face: 1, k: 1.03 }); }); },
    plain({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#a5735a'); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 3, k: 0.85, people: 0.5, lit: 0.6 }); above(200, 256, 0.8, now); man('mosesold', 200, 260, now, { face: 1, nod: -0.06 }); S.staff(218, 262, 94, 1); }); },
    /** 得撒把脚伸进水里 */
    dip({ now, p }) { const v = cam(p, now), u = p.u; west(v, now, 'dusk', '#a5735a'); lens(v, 1, () => { poly([[196, 252], [420, 238], [1900, 238], [1900, 900], [150, 900], [170, 290]], '#c98f7c'); for (let n = 0; n < 9; n++) box(230 + ov((n * 61 + now * 12) / 420) * 420, 250 + (n % 4) * 9, 22, 1.6, 'rgba(255,240,214,.5)', 1); person('tirzah', 182, 256, { k: 0.92, face: 1, sit: 0.9, seat: 12, lean: 0.06, nod: 0.14, breath: br(now), h1: [6, -14], h2: [-8, -10] }); for (const e of [0, 1]) { const r = ov(now * 0.35 + e * 0.5); fade((1 - r) * 0.8 * u, () => { const q = []; for (let n = 0; n <= 16; n++) { const a = (n / 16) * 6.283; q.push([214 + Math.cos(a) * (6 + r * 22), 260 + Math.sin(a) * (2 + r * 6)]); } limb(q, '#ffe9c8', 1.4); }); } for (const x of [142, 154]) { oval(x, 262, 7, 3, '#8a5a3a'); limb([[x - 3, 261], [x + 3, 259]], '#e0c890', 1.4); } man('mahlah', 98, 254, now, { face: 1, nod: 0.04, h2: [4, -44] }); S.jar(122, 262, 0.8); }); },
    /** 五个人望着对岸 */
    look({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#a5735a'); lens(v, 0.5, () => { glow(230, 176, 150, 0.4 * p.u, '255,226,160'); }); lens(v, 1, () => { poly([[-1500, 268], [120, 266], [300, 260], [1900, 262], [1900, 900], [-1500, 900]], '#8a5a4a'); five(now, [208, 174, 142, 242, 270], 262, 1, (n) => (n === 4 ? { nod: -0.1 } : {})); for (const [x, y] of [[104, 264], [306, 264]]) S.jar(x, y, 0.8); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
