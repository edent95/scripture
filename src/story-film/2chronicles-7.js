// 《历代志下》第 7 章，「讲成故事」的写法：祷告刚完，火就降下来；夜里上帝回话，把他求过的一样一样说回来，还多给了「医治」和「我的心」，也说了「如果你们转去」。
// 骑在父亲肩上讲火的孩子、早上挑水的人是加的。上帝只用火和光；拔出去、扔出去只画一棵树、一座空城。
// 布景在 kings-stage.js、judah-stage.js；坛上的火、伏在石板上的人、拔起的树写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
const LOOKS = {
  priest1: Q('man', { ...WHITE, skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', turban: '#fbf5e6', sash: '#b8433a' }),
  priest3: Q('man', { ...WHITE, skin: '#8a563a', hair: '#1d1518', beard: '#1d1518', turban: '#fbf5e6', sash: '#b8433a' }),
  levite: Q('man', { ...WHITE, skin: '#b07850', hair: '#3a2a22', beard: '#3a2a22', sash: '#3f6f9f' }),
  levite2: Q('man', { ...WHITE, skin: '#8a563a', hair: '#2a1c1a', beard: 0, sash: '#3f6f9f', wrap: '#f7f1e2', band: '#3f6f9f' }),
  trader: Q('man', { skin: '#a56b45', cloth: '#b98a3f', top: '#b98a3f', shade: '#93692c', sash: '#7a2f4a', turban: '#e9dcc0' }),
  farmer: Q('man', { skin: '#94603d', hair: '#3a2a22', beard: '#3a2a22', cloth: '#a8683f', top: '#a8683f', shade: '#844d2c', sash: '#5a6f4a' }),
};
const LIE = { x: 268, y: 236, f: -1, sit: 1, seat: 34 };
const BASE = { plat: {}, altar: { u: 0 }, heat: {}, yard: { li: 0 }, floor: { li: 0 }, herd: {}, choir: {}, meal: {}, home: {}, court: {}, room: { li: 0 }, land: { r: 0 }, over: { li: 0 }, hill: {}, root: { u: 0 }, ruin: {}, dawn: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['所罗门王跪在铜台上', 'plat', 8, { cx: 200, cy: 144, z: 1.3, cast: { solomon: { x: 200, y: 206, k: 0.86, f: -1, sit: 1, seat: 22, h1: [26, -80], h2: [-14, -82], nod: -0.24 } } }],
  ['坛上堆着祭物', 'altar', 7, { cx: 200, cy: 164, z: 1.4 }],
  ['就有火从天上降下来', 'altar', 8, { cx: 200, cy: 132, z: 1.02, u: 1 }],
  ['热气扑过来', 'heat', 7, { cx: 200, cy: 152, z: 1.6 }],
  ['殿里也满了光', 'yard', 8, { cx: 206, cy: 140, z: 1.35, li: 1, back: 1 }],
  ['院子的地是石头铺的', 'floor', 8, { cx: 200, cy: 150, z: 1.05, li: 0.7 }],
  ['刚才唱歌的人唱过一首歌', 'floor', 8, { cx: 200, cy: 212, z: 2.1, li: 0.9, sing: 1 }],
  ['王献上牛二万二千头', 'herd', 9, { cx: 200, cy: 152, z: 1.1 }],
  ['铜坛太小，放不下了', 'yard', 8, { cx: 200, cy: 158, z: 1.2, fires: 1, cast: { solomon: { x: 104, y: 246, f: 1, h1: [32, -66] } } }, true],
  ['利未人手里的琴', 'choir', 8, { cx: 200, cy: 158, z: 1.6, cast: { levite: { x: 130, y: 250, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] }, levite2: { x: 184, y: 250, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] }, priest1: { x: 244, y: 250, f: 1, hold: 'trumpet', h1: [22, -84], h2: [16, -80] } } }],
  ['从最北边的哈马口', 'meal', 8, { cx: 200, cy: 156, z: 1.15 }],
  ['七月二十三日，王让大家', 'home', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['一个孩子骑在父亲肩膀上', 'home', 9, { cx: 200, cy: 150, z: 1.65, kid: 1 }, true],
  ['后来，王宫也盖好了', 'court', 8, { cx: 280, cy: 134, z: 1.5, cast: { solomon: { x: 322, y: 192, f: -1, sit: 1, seat: 32, h1: [18, -60] } } }],
  ['可是那天他在铜台上说了', 'room', 8, { cx: 236, cy: 146, z: 1.4, cast: { solomonprince: { ...LIE, nod: 0.2, h1: [22, -44] } } }],
  ['有一天夜里，「耶和华', 'room', 8, { cx: 232, cy: 142, z: 1.2, li: 0.7 }],
  ['我听见了你的祷告', 'room', 7, { cx: 256, cy: 156, z: 2.1, li: 0.9, cast: { solomonprince: { nod: -0.24, h1: [16, -60] } } }],
  ['接着，上帝把他那天说过的', 'land', 9, { cx: 200, cy: 150, z: 1.15 }],
  ['那时候，百姓「如果谦卑', 'land', 9, { cx: 200, cy: 158, z: 1.35, r: 1, kneel: 1 }],
  ['垂听，他求过。赦免', 'land', 8, { cx: 200, cy: 206, z: 2.2, r: 1, grow: 1 }, { r: 1 }],
  ['他还求过，愿你的眼睛', 'over', 9, { cx: 200, cy: 134, z: 1.25, li: 1 }],
  ['心，他也没有求过', 'room', 7, { cx: 262, cy: 154, z: 2.4, li: 0.9, cast: { solomonprince: { ...LIE, nod: 0.1, h1: [9, -58] } } }, true],
  ['话还没有完', 'room', 6, { cx: 250, cy: 146, z: 1.6, li: 0.5, cast: { solomonprince: { nod: -0.1, h1: [16, -44] } } }],
  ['至于你」，上帝说', 'court', 8, { cx: 302, cy: 128, z: 1.8, time: 'night', empty: 1 }, true],
  ['但如果你们转去', 'hill', 8, { cx: 200, cy: 146, z: 1.2 }],
  ['我就要把他们从我赐给', 'root', 9, { cx: 200, cy: 158, z: 1.35, u: 1 }],
  ['连这座归在他名下的殿', 'ruin', 8, { cx: 230, cy: 130, z: 1.4 }],
  ['到那一天，路过的人', 'ruin', 8, { cx: 200, cy: 160, z: 1.3, cast: { traveler: { w: 'trader', x: 140, y: 250, from: 40, t: 3.6, f: 1, h1: [28, -78] } } }],
  ['有人会回答', 'ruin', 8, { cx: 190, cy: 160, z: 1.8, cast: { traveler: { w: 'trader', x: 140, y: 250, f: 1, h1: [12, -42] }, elder: { x: 214, y: 250, f: -1, h1: [22, -56] } } }],
  ['天快亮的时候，所罗门', 'dawn', 8, { cx: 200, cy: 146, z: 1.2, cast: { solomon: { x: 120, y: 246, from: -10, t: 7, f: 1 } } }],
  ['殿好好地立在那里', 'dawn', 8, { cx: 206, cy: 128, z: 1.25, cast: { solomon: { nod: -0.14 } } }],
  ['一个挑水的人从路上过来', 'dawn', 8, { cx: 206, cy: 160, z: 1.6, water: 1, cast: { solomon: { x: 120, y: 246, f: 1, nod: 0 } } }],
  ['他朝殿门弯了弯腰', 'dawn', 9, { cx: 216, cy: 146, z: 1.3, water: 2, cast: { solomon: { x: 120, y: 246, f: 1 } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...LOOKS }), { S, G, br, mini, crowd, file } = P, { poly, limb, box, oval, glow, put, lens, person, cam, blaze, sky, flat } = S;
  const lyre = (x, y, k = 1, f = 1) => put(x, y, k, () => { poly([[-9, 8], [9, 8], [11, 18], [0, 22], [-11, 18]], '#a8703c'); limb([[-9, 10], [-13, -12], [-9, -20]], '#a8703c', 3); limb([[9, 10], [13, -12], [9, -20]], '#a8703c', 3); limb([[-14, -18], [14, -18]], '#d9a55a', 3); for (const u of [-6, -2, 2, 6]) limb([[u, -17], [u * 0.8, 11]], '#fbf5e6', 0.9); }, f * 0.12);
  const trumpet = (x, y, k = 1, f = 1) => put(x, y, k, () => { limb([[-8, 2], [28, -13]], '#d9dbe0', 3); poly([[26, -17], [39, -27], [42, -10], [28, -9]], '#eef0f4'); }, 0, f);
  const cloud = (x, y, w, h, a, now, n1 = 26) => { if (a < 0.02) return; glow(x, y, Math.max(w, h) * 1.1, 0.5 * a, '255,244,214'); for (let n = 0; n < n1 + 12; n++) { const u = m1(n * 0.618 + 0.1) - 0.5, d = m1(n * 0.7549 + 0.3) - 0.5, r = (0.13 + RN[n + 310] * 0.13) * Math.min(w, h) * (0.7 + 0.5 * a), q = Math.sin(now * 0.35 + n * 1.7) * r * 0.16; oval(x + u * w * a + q, y + d * h * a - q * 0.6, r * 1.35, r, `rgba(${n % 3 ? '253,248,234' : '246,237,218'},${0.3 + 0.55 * a})`); } };
  /** 前景：一排排背对着我们的人头 */
  const throng = (y, rows, k, now, { gap = 0, mid = 200, bow = 0 } = {}) => { const C = ['#5a7aa0', '#a88a62', '#96627a', '#7a8f7a', '#c9b48a', '#b8704a']; for (let r = 0; r < rows; r++) for (let n = -16; n < 32; n++) { const q = k * (1 + r * 0.12), x = n * 25 + (r % 2) * 12 + RN[(n + 16 + r * 48) % 500] * 8; if (Math.abs(x - mid) < gap) continue; const yy = y + r * 11 + Math.sin(now * 0.8 + n + r) * 0.4, c = C[(n * 5 + r * 2 + 96) % 6], h = ['#3a2a24', '#d8c9a8', '#5a4032', '#a9c0c4', '#dcb0ba'][(n * 2 + r + 64) % 5]; if (bow) { oval(x, yy, 12 * q, 8 * q, c); oval(x + 11 * q, yy + 4 * q, 5.6 * q, 5 * q, h); } else { box(x - 6.5 * q, yy - 25 * q, 13 * q, 34 * q, c, 5 * q); oval(x, yy - 31 * q, 5.6 * q, 6.2 * q, h); } } };
  /** 穿细麻布的利未人或祭司（中景）：inst lyre / horn / cymb / sing */
  const wman = (x, y, k, i, now, { face = 1, inst = 'sing', walk = null, t = (c) => c } = {}) => put(x, y, k, () => { const w = walk === null ? 0 : Math.sin(walk + i) * 5, sw = Math.sin(now * 1.6 + i * 0.4) * 1.2; limb([[-3, -8], [-3 - w, -1]], t('#8a5a3a'), 4); limb([[3, -8], [3 + w, -1]], t('#8a5a3a'), 4); poly([[-8, -44], [7, -44], [11, -4], [-11, -4]], t('#f4eddd')); poly([[-8, -44], [-3, -44], [-5, -4], [-11, -4]], t('#cfc5b2')); limb([[-8, -26], [8, -26]], t(inst === 'horn' ? '#b8433a' : '#3f6f9f'), 3.4); oval(1 + sw * 0.4, -52, 6.4, 7.4, t(i % 3 ? '#a26a44' : '#8a563a')); oval(-0.6 + sw * 0.4, -57, 7.6, 5, t('#fbf5e6')); if (i % 2) oval(3.6 + sw * 0.4, -46, 4.6, 4.6, t(i % 4 === 1 ? '#e6dfd2' : '#2a1c1a'));
    if (inst === 'horn') { limb([[4, -40], [14, -46]], t('#f4eddd'), 4.4); limb([[7, -49], [28, -58 + sw]], t('#d9dbe0'), 2.4); poly([[26, -61 + sw], [35, -68 + sw], [37, -55 + sw], [28, -56 + sw]], t('#eef0f4')); } else if (inst === 'lyre') { lyre(11, -36, 0.62, 1); limb([[4, -40], [12, -32]], t('#f4eddd'), 4.4); } else if (inst === 'cymb') { for (const e of [-1, 1]) oval(15 + e * (2.4 + Math.abs(sw) * 2.4), -46, 2, 6.4, t('#e0a860')); limb([[4, -40], [13, -44]], t('#f4eddd'), 4.4); } else limb([[4, -40], [12, inst === 'none' ? -28 : -46 + sw * 2]], t('#f4eddd'), 4.4); }, 0, face);
  const choir = (x0, x1, y, k, now, { rows = 2, step = 24, face = 1, inst = ['sing', 'lyre', 'sing', 'lyre'], t } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * step * 0.5, n = 0; x < x1; x += step, n++) wman(x, y + r * 11, k * (1 + r * 0.08), n + r * 3, now, { face, inst: inst[(n + r) % inst.length], t }); };
  /** 歌声：一点一点往上走的光 */
  const notes = (x0, x1, y, a, now, N = 14) => { for (let n = 0; n < N; n++) { const u = m1(now * 0.09 + n / N); oval(lerp(x0, x1, RN[n + 60]) + Math.sin(u * 6 + n) * 8, y - u * 120, 2, 2, `rgba(255,240,200,${0.85 * a * Math.sin(Math.PI * u)})`); } };
  /** 铜台：两米半见方，一个孩子那么高。人站在 y - 46 */
  const platform = (x, y, k = 1, t = (c) => c) => put(x, y, k, () => { box(-56, -46, 112, 46, t('#b8743a'), 2); box(26, -44, 30, 44, t('#93592c')); box(-60, -50, 120, 7, t('#e0a058'), 2); box(-58, -8, 116, 8, t('#cf8f50'), 1); for (let n = 0; n < 6; n++) oval(-45 + n * 18, -26, 3, 3, t('#e0a860')); for (let n = 0; n < 3; n++) box(-78 + n * 8, -14 - n * 14, 30, 14 + n * 14, t(n % 2 ? '#c4854a' : '#b0713a'), 1); });
  const ox = (x, y, k, now, c = '#8a5a3c', f = 1) => put(x, y, k, () => { for (const [i, u] of [-20, -13, 14, 21].entries()) limb([[u, -20], [u + Math.sin(now * 2 + i * 1.6) * 2, -1]], c, 6); oval(0, -32, 30, 14, c); oval(30, -38, 11, 10, c); oval(38, -34, 7, 6, c); limb([[26, -46], [20, -54], [28, -58]], '#efe0c0', 3); }, 0, f);
  const seated = (x, y, k, n, now, t, face) => put(x, y, k, () => { const C = ['#8f5a6f', '#5a8a94', '#b98a5a', '#7f8f5a', '#c9b48a', '#46618a', '#a8683f'][n % 7]; oval(0, -3, 13, 6, t(C)); poly([[-7, -4], [-6, -22], [6, -22], [8, -4]], t(C)); limb([[4, -17], [13, -11 - Math.max(0, Math.sin(now * 1.4 + n)) * 7]], t(C), 4); oval(1, -28, 5, 6, t('#a26a44')); if (n % 3) poly([[-5, -26], [-4, -35], [3, -36], [6, -31], [0, -30], [-2, -22], [-6, -20]], t(['#2a1c1a', '#e9dcc0', '#d9a0a0'][n % 3])); else oval(-0.6, -31, 5.4, 4.4, t('#2a1c1a')); }, 0, face);
  const weeds = (x0, x1, y, now, h = 14, c = '#7f9a5a') => { for (let x = x0, n = 0; x < x1; x += 7, n++) for (const e of [-1, 0, 1]) limb([[x, y], [x + e * 4 + Math.sin(now * 1.2 + n) * 1.4, y - h * (0.6 + RN[(n + e + 9) % 300] * 0.7)]], n % 2 ? c : '#a3b06a', 2); };
  /** 圣殿正面；c 云 0–1：先从门里涌出来，再漫过整座殿 */
  const house = (v, now, { time = 'day', doors = 0.7, c = 0, smoke = 0.6, light = 0.7, li = 0, ...o } = {}) => { G.temple(v, now, { time, doors, smoke, light, ...o }); if (c > 0.02) lens(v, 0.7, () => { cloud(210, 150, 62, 116, cl(c * 2), now, 16); if (c > 0.45) { const a = cl((c - 0.45) * 1.8); cloud(210, 118, 128 * a + 20, 150, a * 0.9, now + 9, 22); } }); if (li > 0.02) lens(v, 0.7, () => S.above(210, 180, li, now)); };
  /** 人群后面的院墙，一层石头一层香柏木 */
  const wall6 = (y0, y1) => { box(-1600, y0, 3600, y1 - y0, '#d2bd92'); for (let r = 0, y = y0 + 8; y < y1 - 4; y += 26, r++) for (let n = -14; n < 22; n++) box(n * 58 + (r % 2) * 27, y, 54, 23, (n + r) % 3 ? '#e2cfab' : '#d9c49c', 2); box(-1600, y0 - 8, 3600, 12, '#8f5634'); };
  const after = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (h === 'lyre') lyre(x + f * 3, y - 2, 0.95, f);
    else if (h === 'trumpet') trumpet(x, y, 1, f);
    else P.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now, o = {}) => G.players(B.p, s, now, { after, ...o });
  const bearer = (x, y, now, o = {}) => { const b = o.bow ?? 0; person('worker', x, y, { face: o.f ?? 1, step: o.go ? now * 5 : null, lean: b * 0.7, nod: b * 0.3, h1: b > 0.1 ? [12, -44] : [12, -74], breath: 0 }); if (b < 0.1) { limb([[x - 40, y - 82], [x + 40, y - 82]], '#8a5a34', 3.4); for (const e of [-36, 36]) { const w = Math.sin(now * 5 + e) * (o.go ? 2 : 0.4); limb([[x + e, y - 82], [x + e + w, y - 44]], '#caa86a', 1.6); S.jar(x + e + w, y - 18, 0.86, '#c2713f'); } } else for (const e of [-36, 36]) S.jar(x + e, y, 0.86, '#c2713f'); };
  const all = {
    plat: (v, now, p, B, s) => { house(v, now, { doors: 0.9 }); lens(v, 1, () => { crowd(-300, 104, 238, 0.78, now, { rows: 2 }); crowd(300, 700, 238, 0.78, now, { rows: 2, face: -1 }); platform(200, 252); act(B, s, now); throng(286, 2, 0.95, now); }); },
    /** 铜坛近景；u 1 火从天上下来 */
    altar: (v, now, p, B, s) => { const u = p.u, f = u > 0.01 ? ramp(s, 0.6, 1.6) : 0; sky('day', v, now, { sun: null, hills: ['#a9b596', '#8c9f78'], y: 190 }); lens(v, 0.8, () => { wall6(176, 214); }); lens(v, 1, () => { flat(222, '#d8c59b'); poly([[96, 246], [104, 172], [296, 172], [304, 246]], '#b8743a'); box(92, 166, 216, 9, '#e0a058', 2); for (const e of [-1, 1]) poly([[200 + e * 108, 168], [200 + e * 112, 148], [200 + e * 88, 168]], '#e0a058'); limb([[100, 206], [300, 206]], '#8a5228', 4); for (let n = 0; n < 6; n++) limb([[116 + n * 34, 214], [116 + n * 34, 240]], '#a2622e', 3); for (let n = 0; n < 7; n++) limb([[112 + n * 14, 164 - (n % 2) * 6], [196 + n * 14, 162 - (n % 2) * 6]], n % 2 ? '#8f5634' : '#6d3f27', 8); if (f < 0.9) for (const [x, y, c] of [[150, 148, '#e8dac0'], [188, 144, '#a8683f'], [228, 147, '#d9b080'], [252, 150, '#c98a52'], [206, 136, '#f1ead8']]) oval(x, y, 24, 10, c);
      if (f > 0.02) { const h = lerp(-260, 150, f); glow(200, 130, 200, 0.4 * f); for (let n = 0; n < 5; n++) { const x = 200 + (n - 2) * 16, w = Math.sin(now * 7 + n) * 6; poly([[x - 26, -400], [x + 26, -400], [x + 15 + w, h * 0.4], [x + 3 + w, h], [x - 13 + w, h * 0.5]], `rgba(255,${150 + n * 16},${60 + n * 24},.5)`); } poly([[188, -400], [212, -400], [207, h * 0.7], [200, h], [193, h * 0.7]], 'rgba(255,250,224,.85)'); if (f > 0.9) for (const [x, w, k] of [[140, 50, 90], [180, 60, 130], [222, 62, 124], [262, 50, 86]]) blaze(x, 162, w, k, now + x, 1); } }); },
    /** 前排的人用袖子挡住脸 */
    heat: (v, now, p, B, s) => { sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.8, () => wall6(140, 214)); lens(v, 1, () => { flat(226, '#e0b98a'); glow(20, 150, 300, 0.9, '255,170,90'); crowd(60, 640, 234, 0.84, now, { rows: 1, step: 30, face: -1 }); [['man2', 116], ['woman', 164], ['farmer', 212], ['elder', 260], ['woman2', 306]].forEach(([w, x], i) => { const u = ramp(s, 0.4 + i * 0.25, 1.1 + i * 0.25); person(w, x, 252, { face: -1, lean: -0.14 * u, nod: 0.2 * u, h1: [lerp(8, 15, u), lerp(-40, -88, u)], h2: [lerp(4, 9, u), lerp(-40, -84, u)], breath: br(now, x) }); }); for (let n = 0; n < 12; n++) { const u = m1(now * 0.3 + n / 12); oval(40 + u * 320, 190 - RN[n] * 90 - u * 20, 2, 2, `rgba(255,200,110,${1 - u})`); } }); },
    yard: (v, now, p, B, s) => { const q = B.p; house(v, now, { doors: q.fires ? 0.6 : 1, li: p.li, light: q.fires ? 0.4 : 1 }); if (p.li > 0.02) lens(v, 0.7, () => { glow(210, 130, 190, 0.9 * p.li); for (const y of [30, 42]) for (let n = 0; n < 5; n++) box(166 + n * 20, y, 8, 7, '#fff0c0'); }); lens(v, 1, () => { if (q.back) for (const [n, x, X] of [[0, 180, 116], [1, 220, 292], [2, 200, 160]]) { const u = ramp(s, 1.4 + n * 0.3, 4.4 + n * 0.3); person(n % 2 ? 'priest3' : 'priest1', lerp(x, X, u), lerp(222, 246, u), { k: lerp(0.66, 0.9, u), face: 1 - 2 * (n % 2), lean: -0.12, h1: [14, -86], step: u > 0 && u < 1 ? now * 5 : null, breath: 0 }); }
      if (q.fires) { crowd(-300, 50, 236, 0.78, now, { rows: 2 }); crowd(340, 700, 236, 0.78, now, { rows: 2, face: -1 }); for (const [x, y, k] of [[170, 238, 0.6], [236, 236, 0.6], [200, 256, 0.8], [288, 256, 0.8]]) S.altar(x, y, k, now + x, 26); person('priest1', 250, 262, { face: 1, h1: [30, -56], breath: br(now) }); } act(B, s, now); }); },
    /** 一院子的人伏在石板上 */
    floor: (v, now, p, B, s) => { house(v, now, { doors: 1, li: p.li, light: 1 }); lens(v, 1, () => { box(-1600, 206, 3600, 900, '#dcc79a'); for (let r = 0; r < 6; r++) { limb([[-1600, 208 + r * 15], [2000, 208 + r * 15]], '#c4ab7c', 1.4); for (let n = -14; n < 24; n++) limb([[n * 60 + (r % 2) * 30, 208 + r * 15], [n * 60 + (r % 2) * 30, 223 + r * 15]], '#c4ab7c', 1.4); } throng(218, 4, 0.9, now, { bow: 1 }); if (B.p.sing) { G.bowing('farmer', 162, 262, 1, { face: 1 }); G.bowing('woman2', 246, 264, 1, { face: 1 }); } notes(20, 380, 226, 0.9, now, B.p.sing ? 22 : 8); }); },
    herd: (v, now, p, B, s) => { P.city(v, now, { time: 'day' }); lens(v, 1, () => { const d = s * 5; for (let r = 0; r < 4; r++) for (let n = 0; n < 20; n++) { const x = -420 + n * 42 + r * 17 + d, y = 228 + r * 12; if ((n + r) % 5 === 0) ox(x, y, 0.62 + r * 0.08, now + n, ['#8a5a3c', '#a8734a', '#5f4030'][n % 3]); else S.sheep(x, y, 0.62 + r * 0.1, now + n, n % 5 ? '#f2ead9' : '#e0d2b8', 1, 0.1); } }); },
    choir: (v, now, p, B, s) => { G.temple(v, now, { doors: 0.6 }); lens(v, 1, () => { choir(-240, 640, 234, 0.76, now, { rows: 2, inst: ['lyre', 'sing'] }); act(B, s, now); notes(110, 300, 190, 1, now, 16); }); },
    meal: (v, now, p, B, s) => { const t = G.tone('dusk'); G.temple(v, now, { time: 'dusk', doors: 0.8 }); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) seated(-420 + n * 46 + r * 22, 224 + r * 14, 0.76 + r * 0.12, n * 5 + r * 3, now, t, n % 2 ? 1 : -1); for (let n = 0; n < 8; n++) S.oil(-330 + n * 104, 234, 0.6, now + n); for (const [x, w] of [[96, 30], [204, 36], [312, 30]]) { oval(x, 272, w, 9, '#b84a3f'); for (const e of [-14, 0, 14]) oval(x + e, 268, 7, 4.6, '#d99a4a'); } }); },
    /** 回家的路；kid 骑在肩上比画火的孩子 */
    home: (v, now, p, B, s) => { P.road(v, now, { time: 'day', dry: 0.1, village: 1 }); lens(v, 1, () => { if (!B.p.kid) { file(150 + s * 8, 242, 0.84, now, 10, { gap: 30, load: 0.5 }); file(330 - s * 4, 262, 1, now, 4, { gap: 44, load: 0.6, face: -1 }); return; } const x = lerp(120, 200, cl(s / 9)), y = 252, u = m1(now * 0.22), w = Math.abs(Math.sin(now * 5)) * 1.4; mini(x + 80, 240, 0.86, 5, { face: -1 }); mini(x + 104, 244, 0.86, 8, { face: -1 }); person('child', x - 2, y - 74 - w, { k: 0.7, face: 1, sit: 1, seat: 12, h1: [lerp(14, 24, Math.sin(u * 6.28) * 0.5 + 0.5), -88], h2: [-lerp(10, 22, Math.sin(u * 6.28) * 0.5 + 0.5), -88], breath: 0 }); person('farmer', x, y, { face: 1, step: now * 5, h1: [12, -78], h2: [8, -80], breath: 0 }); person('woman', x - 48, y, { face: 1, step: now * 5 + 1, breath: 0 }); }); },
    court: (v, now, p, B, s) => { G.court(v, now, { time: B.p.time ?? 'day' }); lens(v, 1, () => { if (B.p.empty) S.above(322, 192, 0.8, now); act(B, s, now); if (!B.p.empty) for (const [w, x] of [['courtier', 208], ['courtier2', 170]]) person(w, x, 240, { face: 1, breath: br(now, x) }); }); },
    room: (v, now, p, B, s) => { G.chamber(v, now, { time: 'night', lamp: 1 - p.li * 0.6 }); lens(v, 1, () => { if (p.li > 0.02) S.above(268, 226, p.li, now); act(B, s, now); }); },
    /** 一块地：旱、蝗虫；r 1 雨来了，草绿了 */
    land: (v, now, p, B, s) => { const r = B.p.grow ? 1 : p.r; G.hills(v, now, { time: 'day', dry: 1 - r, storm: B.p.grow ? 0 : r * 0.8 }); lens(v, 1, () => { if (r < 0.6) { for (let n = 0; n < 46; n++) { const x = m1(n * 0.0618 + s * 0.06) * 620 - 110, y = 90 + RN[n] * 120 + Math.sin(now * 5 + n) * 4; oval(x, y, 3.4, 1.7, '#5a4a30', -0.3); limb([[x, y], [x - 3, y - 5 - Math.sin(now * 20 + n) * 2]], 'rgba(240,230,200,.8)', 1.3); } } if (r > 0.05) weeds(-300, 700, 262, now, 16 * r, '#6f9a4a'); if (B.p.kneel) { for (const [w, x, d] of [['elder', 118, 0], ['woman2', 172, 0.5], ['farmer', 232, 0.2], ['woman', 288, 0.8]]) { const u = ramp(s, d, d + 1.2); G.bowing(w, x, 254, u, { face: 1, breath: br(now, x) }); } if (s > 1.6) S.rain(now, 0.5 * ramp(s, 1.6, 3)); S.above(200, 240, 0.6 * ramp(s, 1, 3), now); } if (B.p.grow) for (let n = 0; n < 9; n++) { const u = ramp(s, 0.6 + n * 0.3, 3 + n * 0.3), x = 90 + n * 27; limb([[x, 250], [x + 2, 250 - 34 * u]], '#6f9a4a', 3); for (const e of [-1, 1]) if (u > 0.4) oval(x + 1 + e * 6 * u, 250 - 22 * u - e * 3, 6 * u, 2.6 * u, '#8fb85a', e * -0.5); if (u > 0.9) oval(x + 2, 214, 4, 5, '#e8bf5c'); } }); },
    /** 夜里的城，光在殿上面 */
    over: (v, now, p) => { P.city(v, now, { time: 'night', lit: 0.4 }); lens(v, 0.62, () => S.above(246, 140, p.li, now)); lens(v, 1, () => { for (let n = 0; n < 9; n++) G.block(-90 + n * 74, 268, 1, { t: G.tone('night'), lit: n % 3 ? 0 : 1 }); }); },
    hill: (v, now, p, B, s) => { G.hills(v, now, { time: 'dusk', village: 1, dry: 0.4 }); lens(v, 1, () => { const t = G.tone('dusk'); P.idol(240, 244, 1.1, t); P.idol(318, 240, 0.86, t); P.incense(280, 248, 1.1, now, t); file(120 + s * 7, 252, 0.9, now, 8, { gap: 28, load: 0.3, t }); }); },
    /** 一棵树连根拔起来 */
    root: (v, now, p, B, s) => { const u = ramp(s, 1, 6); G.hills(v, now, { time: 'dusk', village: 0, dry: 0.7, storm: 0.6 }); lens(v, 1, () => { flat(236, '#6a4a48'); oval(200, 240, 66 * (0.4 + u * 0.6), 12, '#3a262c'); put(200, 236 - 52 * u, 1, () => { for (let n = -4; n < 5; n++) { const a = n * 0.34; limb([[0, 0], [Math.sin(a) * 26, 22], [Math.sin(a) * 52 + Math.sin(now * 2 + n) * 2, 34 + Math.cos(a) * 18]], '#7a5038', 5 - Math.abs(n) * 0.5); } limb([[0, 4], [-3, -44], [2, -72]], '#7a5038', 17); limb([[0, -46], [-28, -74]], '#7a5038', 7); limb([[2, -50], [30, -78]], '#7a5038', 7); for (const [x, y, r] of [[-32, -88, 30], [0, -108, 38], [34, -92, 30], [4, -78, 30]]) oval(x, y, r, r * 0.8, '#5f7f4a'); }, 0.16 * u + Math.sin(now * 9) * 0.01 * u); for (let n = 0; n < 9; n++) { const q = m1(now * 0.7 + n / 9); if (u > 0.1) oval(160 + n * 10, 206 + q * 36, 3, 3, `rgba(80,52,48,${1 - q})`); } for (let n = 0; n < 14; n++) { const q = m1(now * 0.3 + n / 14); limb([[-100 + q * 640, 60 + n * 12], [-60 + q * 640, 58 + n * 12]], `rgba(240,220,210,${0.25 * Math.sin(Math.PI * q)})`, 1.6); } }); },
    ruin: (v, now, p, B, s) => { P.city(v, now, { time: 'dusk', ruin: 1, lit: 0 }); lens(v, 1, () => { for (const [x, y, k] of [[20, 246, 0.6], [330, 250, 0.8], [360, 262, 0.6]]) S.rock(x, y, k); weeds(290, 390, 254, now, 14, '#8a7a4a'); act(B, s, now); }); },
    dawn: (v, now, p, B, s) => { const w = B.p.water; house(v, now, { time: 'dawn', doors: 0.6 }); lens(v, 1, () => { act(B, s, now); if (w === 1) bearer(lerp(420, 250, cl(s / 4)), lerp(248, 254, cl(s / 4)), now, { f: -1, go: s < 4 }); if (w === 2) { const b = ramp(s, 0.4, 1.2) * (1 - ramp(s, 2.4, 3.2)), u = cl((s - 3.6) / 5.6); bearer(lerp(250, 176, u), 258, now, { f: -1, bow: b, go: u > 0 }); } }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
