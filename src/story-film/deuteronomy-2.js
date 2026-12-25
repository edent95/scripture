// 《申命记》第 2 章，「讲成故事」的写法：摩西讲绕山的三十八年，和走进那片地以前的头一仗。花白头发的男人抱着小儿子听：他是在路上长大的，过撒烈溪、打雅杂那一仗，他都在。
// 讲话的摩西、听的人、河东的平地，和第 1、3、9 章同一套。上帝只有上面来的光；打仗只画出发和城门，不画死者，也不画打斗。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { FAMILY } from './numbers-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const ROBE = [['#c9b48a', '#a6916a', '#d9cdb0'], ['#8a9a8f', '#6a7a70', '#d8d2c0'], ['#a86a7a', '#86505f', '#dcb0ba'], ['#5a8a94', '#437079', '#b4d0d4'], ['#a08358', '#7f6640', '#e6d8b4'], ['#8f5f3a', '#6f482b', '#caa86a'], ['#6f7f5a', '#566344', '#c5cfae'], ['#7a5f8a', '#5e486c', '#cfc0dc']];
const FACE = ['#a26a44', '#94603d', '#ad7449', '#b07850', '#8a563a'];
const MORE = {
  ...JOSHUA_FOLK, ...FAMILY,
  son: { ...FOLK.child, top: '#5f9f8f', cloth: '#5f9f8f', shade: '#47796d', sash: '#e9dcc0' },
  young: { ...FOLK.man, hair: '#2a1c1a', beard: undefined, top: '#b8673f', cloth: '#b8673f', shade: '#91502f', sash: '#f0d9a0', gown: 0 },
  sihon: { ...FOLK.balak, cloth: '#7a3346', top: '#7a3346', shade: '#5c2434', sash: '#e0a040', edge: '#f4cf7d' }, grown: { ...FAMILY.kidman, hair: '#2f2226', beard: '#2f2226', wrap: undefined, band: undefined }, grandpa: { ...FOLK.man, beard: '#8a7f78', hair: '#8a7f78', wrap: '#d8cbb0', band: '#7a6a54' },
};
const at = (cx, cy, z, o) => ({ cx, cy, z, ...o }), C0 = at(200, 150, 0.95);
const HEAR = { ...C0, say: 0, open: 0, look: 0, foot: 0, side: 0, nod: 0, kn: -0.1, back: 0, bow: 0 }, LAP = { ...HEAR, cx: 130, cy: 196, z: 1.7 };
/** 这一章用到的零件 */
const parts = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), Z = sinaiStage(S), last = {}, { poly, limb, box, oval, put, lens, person, sky, flat, cam } = S;
  const ov = (x) => ((x % 1) + 1) % 1;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,30,34,.2)'); person(w, x, y, { breath: br(now, x), ...o }); };
  const rod = (x, y, h = 98) => S.staff(x, y, h, 0);
  const moses = (x, y, now, { face = -1, say = 0, open = 0, ...o } = {}) => { const w = Math.sin(now * 2.2) * 3; rod(x + 17 * face, y + 2); man('mosesold', x, y, now, { face, h2: [17, -54], h1: open > 0.02 ? [lerp(8, 33, open), lerp(-42, -84 + w, open)] : say > 0.02 ? [lerp(8, 30, say), lerp(-42, -66 + w, say)] : [8, -42], ...o }); };
  const kid = (x, y, now, k = 0.56, f = 1, o = {}) => person(o.who ?? 'child', x, y, { k, face: f, sit: 1, seat: 11, legs: 'cross', breath: br(now, x), ...o });
  /** 往事：四周压暗一圈 */
  const past = (c = '84,40,26', a = 0.5) => { const q = g.createRadialGradient(200, 126, 130, 200, 126, 430); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${a})`); box(-1600, -900, 3800, 2400, `rgba(${c},.07)`); g.fillStyle = q; g.fillRect(-1600, -900, 3800, 2400); };
  /** 往西看：河在中间，对岸是山；和第 31 章同一个地方 */
  const west = (v, now, kind = 'day', near = '#cda772') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [300, 118, 21] : [330, 30, 16], hills: d ? ['#7f6a80', '#6f7058'] : ['#8fa8b2', '#7f9a78'], y: 176 }); lens(v, 0.5, () => { S.ridge(186, 12, d ? '#7c8054' : '#94ad62', 0.02, 2); for (let n = 0; n < 40; n++) oval(-500 + n * 44 + RN[n] * 20, 176 + RN[n + 7] * 12, 7, 5, d ? '#5a6a48' : '#5f8a48'); flat(191, d ? '#8a8258' : '#a9b86c'); poly([[-1500, 197], [40, 194], [200, 199], [360, 194], [1900, 198], [1900, 213], [360, 210], [200, 214], [40, 209], [-1500, 212]], d ? '#d9a27c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ov((q * 61 + now * 5) / 1300) * 1300, 200 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(213, d ? '#a5735a' : '#bfa870'); }); lens(v, 1, () => flat(224, near)); };
  const mound = (x, w = 112) => { poly([[x - w * 0.52, 254], [x - w * 0.45, 240], [x + w * 0.45, 240], [x + w * 0.55, 254]], '#b0906a'); poly([[x - w * 0.45, 240], [x + w * 0.45, 240], [x + w * 0.38, 236], [x - w * 0.36, 236]], '#cbaa80'); };
  const north = (v, h = 46, c = '#7f9dbd', d = '#6785aa') => { lens(v, 0.3, () => S.ridge(206, h, c, 0.012, 2.2)); lens(v, 0.36, () => S.ridge(212, h * 0.5, d, 0.019, 0.6)); };
  const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const wisp = (x, y, h, now, a = 1, w = 1, c = '246,238,226') => { if (a <= 0.02) return; const at = (t) => x + (Math.sin(t * 6 - now * 1.1 + x) * 9 * t + Math.sin(t * 11 - now * 0.7) * 3 * t + t * t * 14) * w; for (const [e, q, o] of [[1, 11, 0.12], [0.85, 7, 0.15], [0.68, 4, 0.2], [0.5, 2.4, 0.26]]) { const l = [], r = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * e, k = (0.8 + t * q) * Math.min(1, (1 - i / 12) * 3) * w; l.push([at(t) - k, y - t * h]); r.push([at(t) + k, y - t * h]); } poly([...l, ...r.reverse()], `rgba(${c},${o * a})`); } };
  const folk = (x, y, k, i, { face = 1, arm = 0, bend = 0 } = {}) => put(x, y, k, () => { const [c, d, w] = ROBE[i % 8], q = FACE[i % 5]; oval(-3, 1.6, 6, 3, q); oval(6, 2, 6, 3, q); put(0, 0, 1, () => { poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [6, -82], [11, -76], [9, -46], [12, 0]], c); poly([[-11, 0], [-9, -46], [-11, -76], [-5, -82], [-2, -46], [-3, 0]], d); limb([[-9, -46], [9, -46]], '#5a4636', 3.4); oval(-2.4, -95, 11, 12.4, w); poly([[-13, -94], [-4, -88], [-6, -72], [-14, -74]], w); oval(2.4, -94, 8.4, 9.6, q); poly([[-9, -97], [-4, -105], [5, -106], [11, -100], [3, -100.6], [-3, -96]], w); if (arm > 0) { const hy = lerp(-44, -104, arm); limb([[6, -74], [16, lerp(-58, -84, arm)], [22, hy]], c, 7); oval(23, hy - 1, 4, 4, q); } else limb([[5, -74], [9, -58], [8, -42]], d, 6); }, bend); }, 0, face);
  const grit = (y, c = 'rgba(90,60,40,.2)') => { for (let n = 0; n < 46; n++) limb([[-420 + RN[n] * 1240, y + 6 + RN[n + 50] * 80], [-410 + RN[n] * 1240 + RN[n + 90] * 12, y + 6 + RN[n + 50] * 80]], c, 1.8); };
  const ox = (x, y, k, now, { c = '#9a5f3c', d = '#7a482c', young = 0, face = 1 } = {}) => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-15, c], [23, c]]) limb([[u, -24], [u, -1]], q, 6.4); oval(0, -35, 30, 15.5, c); poly([[14, -47], [32, -52], [36, -32], [18, -24]], c); const h = -46 + Math.sin(now * 0.9 + x) * 1.2; limb([[26, -40], [38, h]], c, 13); oval(42, h + 1, 11, 7.4, c, 0.4); oval(50, h + 5, 4.6, 4, '#d8b290'); if (!young) { limb([[36, h - 5], [32, h - 15], [38, h - 20]], '#efe3c8', 3); limb([[41, h - 6], [44, h - 16], [51, h - 18]], '#efe3c8', 3); } limb([[33, h - 1], [25, h + 1]], d, 4); limb([[-29, -40], [-35, -28], [-34, -14 + Math.sin(now * 1.6 + x) * 2]], d, 3); }, 0, face);
  const backman = (x, y, k, t, i, [c, d, w, b]) => put(x, y + Math.abs(Math.sin(t)) * -1.6, k, () => { for (const f of [-1, 1]) { const up = Math.max(0, Math.sin(t) * f) * 4; oval(f * 5, 1 - up, 5, 3.2, '#6f4a34'); } poly([[-13, -3], [-11, -46], [-14, -74], [-7, -82], [7, -82], [14, -74], [11, -46], [13, -3]], c); poly([[-1, -44], [2, -44], [5 + Math.sin(t) * 2, -3], [-4 + Math.sin(t) * 2, -3]], d); limb([[-10.6, -46], [10.6, -46]], b, 4); limb([[i * -11, -74], [i * -16, -58], [i * -14, -44]], d, 7); limb([[i * 11, -74], [i * 17, -58], [i * 19, -45]], d, 7); oval(i * -14, -41, 3.6, 3.8, '#a26a44'); oval(i * 19, -42, 3.8, 4, '#a26a44'); oval(0, -95, 11.4, 12.6, w); poly([[-11.4, -95], [11.4, -95], [10, -72], [0, -67], [-10, -72]], w); limb([[-11, -97], [11, -97]], b, 3); });
  const SIT = { sit: 1, seat: 12, legs: 'cross' };
  /** 申命记的现在：河东平地上，摩西在土台上讲，花白头发的男人抱着小儿子坐在下面 */
  const hear = (now, p, { alien = 0, eleazar = 0, solo = 0 } = {}) => { const v = cam(p, now); west(v, now); lens(v, 1, () => {
    Z.camp(now, { x0: -1000, x1: 60, y: 232, rows: 2, k: 0.7, people: 0.2 }); Z.crowd(now, { x0: -900, x1: 160, y: 240, rows: 4, n: 50, k: 1.25 });
    if (alien) for (const [w, x, y] of [['man2', 56, 6], ['woman2', 26, 0], ['woman', -2, 8]]) person(w, x, 246 + y, { ...SIT, face: 1, nod: -0.04, breath: br(now, x) }); else if (!solo) for (const [w, x, y] of [['woman2', 20, -4], ['man2', 52, 2], ['woman', 86, -4]]) man(w, x, 244 + y, now, { face: 1, nod: -0.04 + 0.3 * (p.bow ?? 0) });
    man('joshua', 338, 244, now, { k: 1.04, face: -1 }); if (eleazar) man('eleazar', 372, 246, now, { face: -1 }); mound(288); if (!solo && (!alien || eleazar)) man('caleb', 226, 246, now, { face: 1, nod: -0.05 + 0.25 * (p.bow ?? 0) }); moses(286, 240, now, { say: p.say, open: p.open, nod: 0.05 });
    if (alien) person('young', 186, 256, { ...SIT, face: 1, nod: -0.04, breath: br(now, 4) }); else if (!solo) man('young', 186, 250, now, { face: p.look > 0.25 && p.look < 0.75 ? -1 : 1, nod: 0.3 * (p.bow ?? 0) });
    const s = p.side ?? 0; oval(122, 264, 30, 4, 'rgba(50,30,34,.2)'); person('kidman', 118, 262, { ...SIT, face: 1, nod: p.nod ?? 0, breath: br(now), h1: [24, -26], h2: s > 0.02 ? [lerp(16, -30, s), lerp(-24, -54 + Math.sin(now * 3) * 3, s)] : [18, -20] }); const f = p.foot ?? 0; person('son', lerp(138, 134, s), 254, { k: 0.56, ...SIT, face: p.back ? -1 : 1, nod: p.kn ?? -0.1, breath: br(now, 2), h1: [18, -30] }); if (f > 0.02) { limb([[146, 249], [lerp(150, 166, f), lerp(252, 246, f)]], '#b57c55', 6); oval(lerp(152, 169, f), lerp(252, 243, f), 4, 6.4, '#b57c55', 0.2); }
    if (alien) { const u = p.come ?? 0, x = lerp(-46, 84, u), st = gait('al', x), B = u > 0.97 ? 58 : u > 0.03 ? x - 16 : -70; oval(B, u > 0.03 && u < 0.97 ? 216 : 268, 13, 9, '#a08358'); limb([[B - 6, u > 0.03 && u < 0.97 ? 210 : 262], [B + 6, u > 0.03 && u < 0.97 ? 210 : 262]], '#6d5030', 2.4); if (u > 0.97) person('alien', x, 264, { ...SIT, face: 1, nod: -0.06, breath: br(now, 5) }); else if (st === null) person('alien', x, 266, { sit: 0.9, seat: 16, face: 1, nod: -0.1 + 0.1 * Math.sin(now * 1.5), breath: br(now, 5) }); else man('alien', x, 264, now, { face: 1, step: st }); }
    else if (!solo) kid(206, 268, now, 0.54, 1, { nod: -0.2 });
  }); };
  /** 西奈山下：山在远处，左右帐篷 */
  const foot = (v, now, kind = 'day', { fire = 0, x = 300, light = 0, camp = 1, people = 0.3, cloud = 0.8 } = {}) => { const d = kind === 'dusk', n = kind === 'night'; sky(kind, v, now, { sun: n ? [70, 20, 13] : d ? [70, 118, 19] : [70, 34, 15], hills: null }); lens(v, 0.6, () => Z.mount(now, { x, y: 216, k: 0.86, tone: n ? 'night' : d ? 'dusk' : 'day', cloud, fire, smoke: fire * 0.6, light })); lens(v, 1, () => { flat(222, n ? '#34345a' : d ? '#9a6a56' : '#cda06c'); grit(226, n ? 'rgba(16,14,40,.3)' : 'rgba(110,70,40,.2)'); if (camp) Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 2, k: 0.8, people: n ? 0 : people, lit: n || d ? 0.5 : 0 }); }); };
  /** 平常的旷野 */
  const wild = (v, now, kind = 'day', { land, hills, sun } = {}) => { const d = kind === 'dusk', n = kind === 'night', w = kind === 'dawn'; sky(kind, v, now, { sun: sun === undefined ? (n ? [80, 20, 13] : d ? [320, 126, 19] : w ? [80, 100, 18] : [80, 28, 16]) : sun, hills: hills ?? (n ? ['#2c3160', '#232650'] : d ? ['#7f5a80', '#64456a'] : ['#b9a08a', '#a98c70']) }); lens(v, 1, () => { flat(222, land ?? (n ? '#34345a' : d ? '#9a6a56' : '#d2aa78')); grit(226, n ? 'rgba(16,14,40,.3)' : 'rgba(110,70,40,.2)'); }); };
  return { S, J, ov, br, man, moses, kid, past, north, gait, wisp, folk, grit, ox, backman, SIT, hear, foot, wild };
};
const START = {
  hear: { ...HEAR, say: 1 }, seir: { ...C0, x: 0 }, camel: C0, lap: LAP, north: { ...C0, light: 0 }, esau: C0, foot: LAP, silver: { ...C0, u: 0 }, wide: { ...C0, light: 0 }, moab: { ...C0, u: 0 }, tall: { ...C0, u: 0 }, elders: C0, zered: { ...C0, light: 0 },
  staves: { ...C0, u: 0 }, mid: { ...C0, turn: 0 }, ammon: C0, gorge: C0, word: { ...C0, light: 0 }, envoy: { ...C0, x: 90 }, road: { ...C0, x: 0 }, sihon: { ...C0, hard: 0 }, hone: C0, jahaz: { ...C0, u: 0 }, front: { ...C0, x: 60 }, city: C0, gate: C0, herd: C0, line: C0, ask: { ...LAP, back: 1, kn: 0.1 }, drew: { ...LAP, foot: 1, back: 1, kn: 0 },
};
export const BEATS = chain(START, [
  ['不肯上去的那一代人', 'hear', 7, at(206, 150, 1.08)],
  ['绕着西珥山走了很多日子', 'seir', 9, at(200, 150, 1.1, { x: 1 })],
  ['哪块石头像骆驼', 'camel', 7, at(206, 160, 1.3)],
  ['走到我长了胡子', 'lap', 6, at(130, 208, 2.2, { kn: -0.24, nod: 0.12 })],
  ['转向北去吧', 'north', 8, at(200, 142, 1.15, { light: 1 })],
  ['第一家就是亲戚', 'esau', 7, at(200, 160, 1.25)],
  ['伸出一只光脚，比了比', 'foot', 7, at(144, 220, 2.8, { foot: 1, nod: 0.2 })],
  ['用银子', 'silver', 7, at(200, 176, 1.6, { u: 1 })],
  ['你走过这大旷野，他都知道', 'wide', 9, at(200, 156, 1.35, { light: 1 })],
  ['亚伯拉罕的侄儿罗得', 'moab', 7, at(200, 156, 1.15, { u: 1 })],
  ['像亚衲人一样高大', 'tall', 8, at(200, 136, 1.05, { u: 1 })],
  ['他们的父母听说那地有高大的人', 'elders', 7, at(200, 176, 1.45)],
  ['他们走到一条溪边', 'zered', 7, at(210, 156, 1.15, { light: 0.8 })],
  ['直到那一代能打仗的人', 'staves', 9, at(200, 166, 1.25, { u: 1 })],
  ['踩着水走到一半，回过头去', 'mid', 9, at(196, 176, 1.6, { turn: 1 })],
  ['这已经是第三家了', 'ammon', 6, at(200, 156, 1.15)],
  ['谷很深，水在底下响', 'gorge', 8, at(196, 196, 1.2)],
  ['我已经把希实本的王', 'word', 7, at(150, 146, 1.4, { light: 1 })],
  ['摩西先派了使者', 'envoy', 8, at(210, 156, 1.15, { x: 290 })],
  ['我只顺着大路走', 'road', 8, at(200, 150, 1.12, { x: 1 })],
  ['西宏不肯', 'sihon', 8, at(210, 156, 1.35, { hard: 1 })],
  ['把矛头磨了又磨', 'hone', 8, at(200, 190, 1.9)],
  ['到雅杂迎战我们', 'jahaz', 8, at(200, 150, 1.12, { u: 1 })],
  ['今天轮到他们自己站到前面', 'front', 8, at(210, 160, 1.4, { x: 180 })],
  ['然后是城', 'city', 8, at(206, 146, 1.12)],
  ['攻进城里动手的，是他们自己', 'gate', 8, at(200, 160, 1.4)],
  ['牲畜和财物，他们带走了', 'herd', 7, at(200, 162, 1.2)],
  ['一步也没有踏进去', 'line', 7, at(206, 166, 1.25)],
  ['那些城里也有小孩吗', 'ask', 7, at(128, 208, 2.4, { kn: -0.26 })],
  ['孩子把那只光脚缩了回来', 'drew', 7, at(142, 218, 2.7, { foot: 0, kn: 0.16, nod: 0.24 })],
]);
const sets = (K) => {
  const { S, J, ov, br, man, moses, kid, past, north, gait, wisp, folk, grit, ox, backman, SIT, hear, foot, wild } = parts(K, MORE), { poly, limb, box, oval, fade, put, lens, person, sky, flat, wash, tent, above, blaze, cam } = S;
  const hearing = ({ now, p }) => hear(now, p), alone = ({ now, p }) => hear(now, p, { solo: 1 }), WATER = '#6fa6b8';
  /** 横过画面的溪：y 上沿，h 多宽 */
  const brook = (y, h, now, c = WATER) => { poly([[-1500, y + 4], [60, y], [230, y + 6], [420, y], [1900, y + 5], [1900, y + h], [380, y + h - 5], [180, y + h + 4], [-1500, y + h]], c); for (let q = 0; q < 26; q++) box(-460 + ov((q * 61 + now * 16) / 1400) * 1400, y + 8 + ((q * 7) % Math.max(4, h - 14)), 22, 1.6, 'rgba(255,250,230,.5)', 1); };
  /** 一支矛 */
  const spear = (x, y, h = 118, r = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#7a5236', 3); poly([[-4.4, -h], [0, -h - 17], [4.4, -h]], '#aab0ba'); }, r);
  /** 走在路上的那一家：男人这时候比讲话那天年轻一点，没有孩子 */
  const line2 = (now, x0, x1, y, n, k, seed = 0, walk = 1) => J.folk(x0, x1, y, n, now, { k, walk, spread: 8, seed });
  /** 城墙和门：open 门开多大 */
  const wall = (x, y, k, open = 0, c = '#b98d68', d = '#9a7254') => put(x, y, k, () => { box(-420, -92, 840, 92, c); for (let n = 0; n < 28; n++) box(-420 + n * 30, -104, 18, 13, c, 1); for (const u of [-62, 62]) { box(u - 24, -132, 48, 132, d); for (const m of [-20, -4, 12]) box(u + m, -142, 9, 11, d, 1); } box(-30, -70, 60, 70, '#3a2430'); for (const f of [-1, 1]) { const w = lerp(29, 8, open); box(f > 0 ? 30 - w : -30, -70, w, 70, '#7a4e2c', 1); } for (let r = 0; r < 5; r++) for (let n = 0; n < 18; n++) if (RN[(r * 18 + n) % 200] > 0.6) box(-410 + n * 46 + r * 9, -82 + r * 17, 24, 3, d, 1); });
  return {
    hear: hearing, lap: alone, foot: alone, ask: alone, drew: alone,
    /** 绕着一座山走，一圈又一圈 */
    seir({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [320, 100, 19], hills: null }); lens(v, 0.7, () => { poly([[-300, 230], [-60, 176], [30, 120], [96, 92], [140, 60], [196, 52], [238, 86], [300, 108], [352, 160], [470, 196], [700, 230]], '#8f5550'); poly([[196, 52], [238, 86], [300, 108], [352, 160], [470, 196], [700, 230], [250, 230], [222, 150]], '#6d3f46'); poly([[140, 60], [196, 52], [180, 96], [146, 120]], '#c07a5c'); }); lens(v, 1, () => { flat(216, '#a8705a'); grit(222); const q = []; for (let n = 0; n <= 40; n++) { const a = (n / 40) * 6.283; q.push([200 + Math.cos(a) * 230, 238 + Math.sin(a) * 22]); } limb(q, 'rgba(90,46,46,.36)', 5); for (let n = 0; n < 30; n++) { const a = 0.5 + p.x * 2.4 - n * 0.055, y = 238 + Math.sin(a) * 22; J.wee(200 + Math.cos(a) * 230, y, 0.8 + (y - 238) * 0.012, ROBE[n % 8][0], now + n, { walk: 1, face: Math.sin(a) > 0 ? -1 : 1 }); } }); past('70,26,30', 0.35); },
    camel({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { sun: [70, 34, 15], hills: ['#b98a78', '#9d6f60'] }); lens(v, 1, () => { poly([[196, 250], [206, 196], [218, 168], [238, 158], [254, 176], [270, 178], [286, 152], [306, 150], [318, 176], [334, 170], [338, 138], [330, 118], [344, 104], [364, 108], [372, 118], [354, 126], [352, 176], [340, 206], [338, 250], [318, 250], [312, 214], [236, 214], [228, 250]], '#a8705a'); poly([[306, 150], [318, 176], [334, 170], [338, 138], [344, 126], [352, 126], [352, 176], [340, 206], [338, 250], [318, 250], [312, 214], [280, 214]], '#8a5649'); man('grown', 100, 256, now, { face: 1, nod: -0.06, h1: [24, -74] }); line2(now, -500, 60, 240, 16, 1); }); past(); },
    /** 转向北去 */
    north({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { sun: null }); lens(v, 1, () => { poly([[176, 236], [196, 236], [420, 300], [330, 300]], 'rgba(255,236,196,.35)'); above(150, 246, p.light, now); moses(150, 246, now, { face: 1, nod: -0.12 }); J.folk(-560, 100, 240, 40, now, { k: 1.4, spread: 18 }); for (const [x, y] of [[250, 236], [300, 234], [344, 236]]) S.bush(x, y, 0.5, '#8a9a5f'); }); past(undefined, 0.3); },
    esau({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { hills: ['#b98a78', '#9d6f60'] }); lens(v, 1, () => { S.house(300, 234, 1, 0); S.house(362, 238, 1.15, 0); man('elder', 262, 250, now, { face: -1, nod: 0.02 }); man('man2', 300, 254, now, { face: -1 }); man('kidman', 122, 252, now, { face: 1, step: now * 3.6 }); man('young', 76, 256, now, { face: 1, step: now * 3.6 + 2 }); line2(now, -560, 40, 246, 18, 1.5); }); past(); },
    /** 买粮食和水：银子递过去 */
    silver({ now, p }) { const v = cam(p, now), u = p.u; wild(v, now, 'day', { hills: ['#b98a78', '#9d6f60'] }); lens(v, 1, () => { S.well(292, 252, 1); S.jar(330, 258, 0.9); man('kidman', 156, 256, now, { face: 1, h1: [lerp(16, 34, u), -56] }); man('elder', 232, 256, now, { face: -1, h1: [lerp(14, 33, u), -50] }); for (let n = 0; n < 3; n++) { const y = lerp(198, 203, u) - n * 2.4; oval(lerp(176, 194, u), y, 5.6, 2.8, n % 2 ? '#c3c9d2' : '#e8ecf0'); } box(106, 236, 30, 22, '#d8c6a4', 7); limb([[112, 238], [130, 238]], '#a08358', 2.4); }); past(); },
    wide({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { sun: [70, 90, 17], land: '#d8a878' }); lens(v, 1, () => { S.ridge(236, 14, '#cf9b68', 0.012, 4); line2(now, 70 + ov(now * 0.004) * 20, 300, 236, 34, 0.55); above(200, 240, p.light * 0.9, now); S.ridge(272, 16, '#bf8a5c', 0.01, 2); }); past(undefined, 0.3); },
    moab({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#b7b06c', hills: ['#9fae66', '#8a9a5a'] }); lens(v, 1, () => { for (const [x, y, k] of [[250, 226, 0.6], [292, 222, 0.7], [338, 228, 0.6], [384, 224, 0.8]]) S.house(x, y, k, 0); S.wheat(226, 420, 246, 20, now); for (let n = 0; n < 8; n++) S.rock(206 + (n % 2) * 6, 236 + n * 6, 0.4); line2(now, -600, lerp(110, 176, p.u), 262, 26, 1.5); }); past(); },
    /** 从前的高个子，只是影子 */
    tall({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { fade(0.32 + 0.4 * p.u, () => { for (const [x, k] of [[70, 2], [152, 2.3], [240, 2.15], [324, 2.4]]) put(x, 252, k, () => { poly([[-12, 0], [-10, -46], [-15, -72], [-6, -80], [6, -80], [15, -72], [10, -46], [12, 0]], '#5a3a56'); oval(0, -91, 9, 11, '#5a3a56'); limb([[15, -72], [20, -46], [16, -28]], '#5a3a56', 6); }); }); J.folk(-300, 700, 262, 40, now, { k: 1.2, walk: 1, spread: 8, time: 'dusk' }); }); past('60,24,50', 0.45); },
    elders({ now, p }) { const v = cam(p, now); wild(v, now, 'night'); lens(v, 1, () => { tent(330, 246, 1.4, 0.4, '#4a4058', '#3a3248'); blaze(206, 262, 18, 24, now, 1); for (const [w, x, f, o] of [['grandpa', 138, 1, 0], ['elder', 262, -1, 2]]) person(w, x, 264, { ...SIT, face: f, nod: 0.24, breath: br(now, o), h1: [24, -24] }); person('kid', 92, 262, { ...SIT, k: 0.9, face: 1, nod: -0.06, breath: br(now, 1), h1: [18, -28] }); }); past('20,14,44', 0.4); },
    zered({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#c9ab74', hills: ['#a9a878', '#93966c'] }); lens(v, 1, () => { brook(238, 26, now); for (const [x, y] of [[26, 238], [346, 236], [378, 270], [60, 272]]) S.bush(x, y, 0.8, '#7f9a58'); above(140, 236, p.light, now); moses(140, 236, now, { face: 1, nod: -0.1 }); J.folk(-560, 96, 234, 34, now, { k: 1.5, spread: 6 }); }); past(undefined, 0.3); },
    /** 那一代人的手杖还插在地上，拿着它走路的人不在了 */
    staves({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { const U = p.u * 9; for (let n = 0; n < 9; n++) { const x = 40 + n * 40, y = 244 + (n % 3) * 9, h = 74 + RN[n] * 20; S.staff(x, y, h, n % 2); fade(1 - cl(U - n * 0.9), () => folk(x - 12, y, 0.86, n * 3 + 1, { face: n % 2 ? 1 : -1 })); } S.dust(256, now, 0.2); }); past('60,24,40', 0.4); },
    /** 过溪过到一半回过头去：跟上来的差不多都比他年轻 */
    mid({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#c9ab74', hills: ['#a9a878', '#93966c'] }); lens(v, 1, () => { brook(228, 46, now); for (const [w, x, y, o] of [['young', 90, 262, 0], ['l3', 132, 258, 1.2], ['brother', 44, 258, 2.1]]) { man(w, x, y, now, { face: 1, step: now * 3 + o }); } man('kidman', 236, 262, now, { face: p.turn > 0.45 ? -1 : 1, nod: p.turn > 0.45 ? 0.1 : 0.04, step: p.turn > 0.2 ? null : now * 3 }); fade(0.86, () => brook(247, 30, now)); }); past(undefined, 0.35); },
    ammon({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { sun: [330, 30, 15], hills: ['#a99a80', '#96866c'] }); lens(v, 1, () => { S.ridge(214, 18, '#a89468', 0.014, 6); for (let n = 0; n < 7; n++) box(196 + n * 26, 176 - Math.sin(n * 0.7) * 6, 22, 30, n % 2 ? '#c9ab7c' : '#b9996a', 1); box(262, 152, 30, 54, '#b08d60', 1); line2(now, -500, 900, 252, 60, 1.3); S.dust(262, now, 0.16); }); past(); },
    /** 亚嫩谷：很深，底下一条水 */
    gorge({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { land: '#b98060' }); lens(v, 1, () => { poly([[150, 226], [400, 224], [1500, 230], [1500, 900], [40, 900], [104, 330]], '#5f3648'); poly([[330, 224], [1500, 230], [1500, 900], [236, 900], [262, 330], [300, 262]], '#a5694f'); poly([[330, 224], [300, 262], [262, 330], [250, 420], [300, 330], [340, 268]], '#c98a62'); poly([[150, 226], [104, 330], [60, 640], [150, 330], [176, 262]], '#7d4650'); limb([[222, 252], [236, 266], [214, 284], [240, 306], [216, 340], [236, 380]], '#8fb8c8', 9); for (let n = 0; n < 5; n++) { const t = ov(now * 0.22 + n / 5) * 3, m = Math.floor(t), Q = [[222, 252], [236, 266], [214, 284], [240, 306]], f = t - m; oval(lerp(Q[m][0], Q[m + 1][0], f), lerp(Q[m][1], Q[m + 1][1], f), 3.4, 1.3, '#eef6f6'); } man('kidman', 118, 228, now, { face: 1, nod: 0.2, k: 0.9 }); J.folk(-400, 86, 228, 20, now, { k: 1.3, time: 'dusk' }); }); past('60,24,40', 0.35); },
    word({ now, p }) { const v = cam(p, now); wild(v, now, 'dawn', { sun: null }); lens(v, 1, () => { poly([[250, 224], [1500, 230], [1500, 900], [210, 900], [226, 280]], '#8a5a58'); above(140, 246, p.light, now); moses(140, 246, now, { face: 1, nod: -0.16, open: 0.4 * p.light }); }); past(undefined, 0.35); },
    envoy({ now, p }) { const v = cam(p, now), st = gait('en', p.x); wild(v, now, 'day', { land: '#c9ab74', hills: ['#a9a878', '#93966c'] }); lens(v, 1, () => { poly([[-900, 244], [380, 238], [380, 246], [-900, 272]], '#e2c896'); wall(520, 236, 0.62); moses(44, 252, now, { face: 1, nod: 0.02 }); man('brother2', p.x, 252, now, { face: 1, step: st }); man('young', p.x - 40, 258, now, { face: 1, step: st === null ? null : st + 1.6 }); limb([[p.x + 14, 206], [p.x + 14, 160]], '#8a5a34', 2.6); poly([[p.x + 14, 160], [p.x + 40, 166], [p.x + 14, 176]], '#f3eee0'); }); past(undefined, 0.35); },
    /** 一条大路，不偏左也不偏右 */
    road({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#b7b06c', sun: [200, 40, 16], hills: ['#9fae66', '#8a9a5a'] }); lens(v, 1, () => { poly([[196, 222], [206, 222], [330, 420], [70, 420]], '#e2c896'); S.wheat(-300, 130, 250, 24, now); S.wheat(274, 760, 250, 24, now); S.wheat(-300, 80, 278, 30, now); S.wheat(330, 760, 278, 30, now); for (let n = 29; n >= 0; n--) { const t = cl(0.98 - Math.floor(n / 3) * 0.09 - (1 - p.x) * 0.08), y = 224 + t * t * 44, k = 0.12 + t * t * 0.56; backman(201 + ((n % 3) - 1) * (3 + t * 27) + (Math.floor(n / 3) % 2 ? t * 7 : 0), y, k, now * 3.4 + n * 1.7, n % 2 ? 1 : -1, [ROBE[n % 8][0], ROBE[n % 8][1], ROBE[n % 8][2], '#5a4636']); } }); fade(0.3, () => past()); },
    /** 西宏坐在自己的城里 */
    sihon({ now, p }) { const v = cam(p, now), u = p.hard; wash(['#4a3040', '#6d4650', '#94685c']); lens(v, 1, () => { box(-1600, 236, 3600, 900, '#7a4f48'); for (const x of [30, 128, 330]) { box(x - 13, -300, 26, 536, '#8a5f58', 2); box(x - 18, 226, 36, 12, '#a87868', 2); } poly([[204, 252], [330, 252], [320, 236], [214, 236]], '#5c3440'); box(292, 150, 14, 88, '#a86f3c', 3); box(232, 200, 66, 38, '#a86f3c', 3); person('sihon', 262, 238, { sit: 1, seat: 38, face: -1, nod: lerp(0.06, -0.06, u), breath: br(now), h1: [lerp(24, 34, u), lerp(-40, -66, u)], h2: [16, -34] }); man('brother2', 128, 256, now, { face: 1, nod: 0.12 }); man('young', 86, 260, now, { face: 1, nod: 0.08 }); man('eastman', 344, 256, now, { face: -1 }); spear(362, 258); }); past('60,16,24', 0.45); },
    /** 帐棚外面磨矛头 */
    hone({ now, p }) { const v = cam(p, now), u = Math.sin(now * 2.6) * 7; wild(v, now, 'night'); lens(v, 1, () => { tent(320, 248, 1.6, 0.6, '#4a4058', '#3a3248'); blaze(116, 262, 14, 20, now, 1); person('kidman', 178, 262, { sit: 0.9, seat: 20, face: 1, nod: 0.28, breath: br(now), h1: [36 + u * 0.6, -30], h2: [16 + u * 0.6, -36] }); S.rock(226, 264, 0.8, '#8c8494', '#6c6478'); limb([[160 + u * 0.6, 226], [216 + u * 0.6, 240]], '#7a5236', 3.4); poly([[215 + u * 0.6, 235], [236 + u * 0.6, 245], [213 + u * 0.6, 245]], '#c3c9d2'); }); past('20,14,44', 0.35); },
    jahaz({ now, p }) { const v = cam(p, now), u = p.u; wild(v, now, 'dawn', { sun: null, land: '#c99a6c' }); lens(v, 1, () => { wall(560, 226, 0.7, 1); J.folk(lerp(330, 236, u), 760, 238, 50, now, { k: 1.5, walk: 1, face: -1, spears: 0.8, spread: 20, seed: 11, time: 'dusk' }); J.folk(-500, 90, 246, 40, now, { k: 1.6, spears: 0.6, spread: 18 }); S.dust(248, now * 2, 0.24); }); past('70,24,24', 0.35); },
    /** 今天他自己站到前面 */
    front({ now, p }) { const v = cam(p, now), x = p.x, st = gait('fr', x); wild(v, now, 'dawn', { sun: [330, 90, 18], land: '#c99a6c' }); lens(v, 1, () => { [['brother', -112, 246], ['l3', -78, 250], ['young', -46, 246]].forEach(([w, d, y], n) => { man(w, x * 0.75 + 30 + d, y, now, { face: 1, step: st === null ? null : st + n }); spear(x * 0.75 + 46 + d, y); }); man('kidman', x, 256, now, { face: 1, step: st, h1: [16, -58] }); spear(x + 16, 258); }); past('70,24,24', 0.3); },
    city({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { sun: [70, 110, 18] }); lens(v, 1, () => { wall(206, 236, 1.05, 0); J.folk(-500, 900, 262, 60, now, { k: 1.2, spears: 0.7, spread: 14, time: 'dusk' }); }); past('60,16,24', 0.45); },
    /** 门开着，城里没有人了 */
    gate({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk', { sun: null }); lens(v, 1, () => { wall(200, 246, 1.35, 1); for (const [x, h, o] of [[60, 120, 0], [312, 150, 2]]) wisp(x, 122, h, now + o, 0.55, 1.5, '90,70,84'); S.jar(262, 262, 0.7); put(140, 264, 1, () => { oval(0, -4, 11, 7, '#c79a64'); limb([[-10, -5], [10, -5]], '#7a2f3a', 2); }); }); past('60,16,24', 0.5); },
    herd({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { land: '#c9ab74', hills: ['#a9a878', '#93966c'] }); lens(v, 1, () => { for (let n = 0; n < 9; n++) S.sheep(ov((n * 61 + now * 8) / 560) * 560 - 80, 240 + (n % 3) * 8, 1, now + n, n % 3 ? '#f2ead9' : '#c9b9a4'); for (let n = 0; n < 3; n++) ox(ov((n * 190 + 60 + now * 8) / 560) * 560 - 80, 266, 0.9, now + n); S.donkey(ov((330 + now * 8) / 560) * 560 - 80, 262, 1.1, now, { load: 1, go: 1 }); man('young', 60, 250, now, { face: 1, step: now * 3.6 }); S.dust(270, now * 2, 0.18); }); past(); },
    line({ now, p }) { const v = cam(p, now); wild(v, now, 'day', { sun: [330, 30, 15], hills: ['#a99a80', '#96866c'] }); lens(v, 1, () => { poly([[214, 222], [1900, 222], [1900, 900], [150, 900], [196, 262]], '#a8a868'); for (let n = 0; n < 9; n++) S.rock(214 - n * 5, 228 + n * 8, 0.42 + n * 0.03); for (const [x, k] of [[290, 0.7], [336, 0.85], [392, 0.7]]) S.house(x, 230, k, 0); man('kidman', 150, 254, now, { face: 1, nod: 0.1 }); spear(166, 256); man('young', 104, 250, now, { face: 1 }); spear(120, 252); J.folk(-400, 70, 246, 22, now, { k: 1.5, spears: 0.5 }); }); past(); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
