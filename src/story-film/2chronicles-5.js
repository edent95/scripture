// 《历代志下》第 5 章，「讲成故事」的写法：约柜进殿这一天，从外面听。亚萨、希幔、耶杜顿三家分在两地唱了几十年，这一天和一百二十支号合成一个声音，云就来了。
// 亚萨担心合不到一起、他在歌里找自己的声音、云漫到他脚边是加的。上帝只用云和光。
// 布景在 kings-stage.js、judah-stage.js、shiloh-stage.js（约柜、旧帐篷）；歌队、云、合成一股的声音写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { storyboard } from './kings-stage.js';
import { judahStage, m1, treasury } from './judah-stage.js';
import { shilohStage } from './shiloh-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
// 三个老人都穿白麻布，各带一点自己的颜色；胡子画成银灰，不然和袍子糊成一片
const ROBE = { a: { cloth: '#f3e6c8', top: '#f3e6c8', shade: '#d3c199' }, b: { cloth: '#e2ebf1', top: '#e2ebf1', shade: '#bccad5' }, c: { cloth: '#ece2f0', top: '#ece2f0', shade: '#cbbbd2' } };
const LOOKS = {
  priest1: Q('man', { ...WHITE, skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', turban: '#fbf5e6', sash: '#b8433a' }),
  priest3: Q('man', { ...WHITE, skin: '#8a563a', hair: '#1d1518', beard: '#1d1518', turban: '#fbf5e6', sash: '#b8433a' }),
  levite: Q('man', { ...WHITE, skin: '#b07850', hair: '#3a2a22', beard: '#3a2a22', sash: '#3f6f9f' }),
  levite2: Q('man', { ...WHITE, skin: '#8a563a', hair: '#2a1c1a', beard: 0, sash: '#3f6f9f', wrap: '#f7f1e2', band: '#3f6f9f' }),
  asaph: Q('elder', { ...WHITE, ...ROBE.a, skin: '#a26a44', hair: '#efe9dd', beard: '#aaa39b', wrap: '#e2d6bb', band: '#b8743a', sash: '#b8743a' }),
  heman: Q('elder', { ...WHITE, ...ROBE.b, skin: '#8a563a', hair: '#efe9dd', beard: '#aaa39b', wrap: '#c5d6e4', band: '#3f6f9f', sash: '#3f6f9f' }),
  jeduthun: Q('elder', { ...WHITE, ...ROBE.c, skin: '#b07850', hair: '#e6dfd2', beard: '#aaa39b', wrap: '#d6c4dc', band: '#6f5a8f', sash: '#6f5a8f' }),
  asaphyoung: Q('man', { ...WHITE, skin: '#a26a44', hair: '#3a2419', beard: '#3a2419', wrap: '#e2d6bb', band: '#b8743a', sash: '#b8743a' }),
};
const A = { hold: 'cymb', h1: [22, -58], h2: [16, -56] };
const BASE = { store: {}, debir: { li: 0 }, city: {}, folk: {}, david: {}, old: {}, climb: {}, meet: {}, yard: { c: 0, li: 0 }, tablets: {}, east: { li: 0, c: 0 }, one: { u: 0 }, feet: { u: 0 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['殿盖好了，用了七年', 'store', 8, { cx: 214, cy: 146, z: 1.25, cast: { solomon: { x: 118, f: 1, h1: [32, -70] }, levite: { x: 210, from: 60, t: 4, f: 1, hold: 'gold', carry: 1, h1: [16, -56] }, levite2: { x: 258, f: 1, hold: 'box', h1: [18, -50] } } }],
  ['最里面那一间还空着', 'debir', 8, { cx: 200, cy: 130, z: 1.15, li: 0.75 }],
  ['七月，全国的人', 'city', 8, { cx: 200, cy: 146, z: 1.1 }],
  ['人群里有一个老人', 'folk', 8, { cx: 206, cy: 160, z: 1.8, cast: { asaph: { x: 204, y: 246, f: 1, nod: 0.05, hold: 'cymb', h1: [9, -40], h2: [4, -40] }, man2: { x: 128, y: 242, f: 1 }, woman: { x: 282, y: 242, f: 1 } } }],
  ['很多年前，大卫把约柜', 'david', 9, { cx: 200, cy: 152, z: 1.25, cast: { asaphyoung: { x: 96, from: 170, t: 9, y: 248, f: -1, go: 1, carry: 1, pace: 5, ...A, play: 1 } } }],
  ['还有两家也会唱', 'old', 8, { cx: 190, cy: 150, z: 1.3, cast: { heman: { x: 142, y: 246, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] }, jeduthun: { x: 214, y: 246, f: -1, hold: 'lyre', h1: [19, -54], h2: [15, -60] } } }],
  ['同一首歌，几十年来', 'david', 7, { cx: 214, cy: 150, z: 1.35, alone: 1, cast: { asaph: { x: 206, y: 246, f: 1, ...A, play: 1 } } }, true],
  ['这一天，利未人把约柜', 'climb', 8, { cx: 200, cy: 146, z: 1.2, ark: 1 }],
  ['后面还跟着一队人', 'climb', 8, { cx: 200, cy: 170, z: 1.5, cloth: 1 }, true],
  ['帐篷来了，守帐篷的人', 'meet', 8, { cx: 206, cy: 160, z: 1.7, cast: { asaph: { x: 156, y: 246, f: 1, h1: [34, -62] }, heman: { x: 212, y: 246, from: 280, t: 2.5, f: -1, h1: [32, -62] }, jeduthun: { x: 252, y: 246, from: 330, t: 3, f: -1, h1: [22, -58] } } }],
  ['王和百姓一路献祭', 'climb', 8, { cx: 200, cy: 162, z: 1.15, herd: 1, cast: { solomon: { x: 128, y: 246, f: 1, h1: [28, -80] }, zadok: { x: 168, y: 244, f: 1, h1: [26, -66] } } }, true],
  ['到了殿门口，祭司接过', 'yard', 9, { cx: 208, cy: 146, z: 1.35, enter: 1, cast: { asaph: { x: 96, y: 250, f: 1 }, heman: { x: 66, y: 252, f: 1 }, jeduthun: { x: 334, y: 250, f: -1 } } }],
  ['里面是什么样子', 'debir', 8, { cx: 200, cy: 150, z: 1.4, li: 0.9, ark: 1 }],
  ['抬箱子的杠很长', 'yard', 8, { cx: 196, cy: 156, z: 1.75, cast: { asaph: { x: 142, y: 244, f: 1, nod: -0.2, h1: [16, -72], tip: 1 } } }, true],
  ['箱子里有什么，他倒是', 'tablets', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['平常，祭司是轮班来的', 'yard', 8, { cx: 200, cy: 158, z: 1.2, all: 1 }, true],
  ['唱歌的人走到坛的东边', 'east', 8, { cx: 200, cy: 150, z: 1.25, cast: { asaph: { x: 118, y: 250, f: 1, hold: 'cymb', h1: [14, -44], h2: [8, -44] }, heman: { x: 160, y: 250, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] }, jeduthun: { x: 202, y: 250, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] } } }],
  ['拿号的站到他们旁边', 'east', 8, { cx: 252, cy: 158, z: 1.35, horns: 1 }],
  ['亚萨心里没有底', 'east', 7, { cx: 122, cy: 158, z: 2.2, horns: 1, cast: { asaph: { nod: 0.2 } } }],
  ['分开了几十年，还合得', 'east', 7, { cx: 164, cy: 158, z: 1.9, horns: 1, cast: { asaph: { nod: 0 }, heman: { nod: 0.1 } } }],
  ['殿门那边有了脚步声', 'yard', 8, { cx: 206, cy: 150, z: 1.6, out: 1 }, true],
  ['约柜放好了', 'debir', 6, { cx: 200, cy: 176, z: 2.1, li: 1, ark: 1 }],
  ['亚萨举起两片铜钹', 'east', 7, { cx: 126, cy: 150, z: 2.3, horns: 1, clash: 1, cast: { asaph: { x: 118, y: 250, f: 1, hold: 'cymb', h1: [24, -78], h2: [18, -78] }, heman: { x: 170, y: 250, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] }, jeduthun: { x: 212, y: 250, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] } } }, true],
  ['一百二十支号响了', 'east', 9, { cx: 206, cy: 146, z: 1.08, horns: 1, song: 1, li: 0.2, cast: { asaph: { play: 1 } } }],
  ['耶和华是美善的，他的', 'east', 9, { cx: 262, cy: 156, z: 1.6, horns: 1, song: 1, li: 0.3 }],
  ['亚萨在里面找自己的声音', 'east', 7, { cx: 140, cy: 156, z: 2, horns: 1, song: 1, li: 0.3, cast: { asaph: { nod: -0.1 }, heman: { nod: -0.08 } } }],
  ['号声也分不出来了', 'one', 9, { cx: 200, cy: 140, z: 1.05, u: 1 }],
  ['他眼泪下来了', 'east', 7, { cx: 124, cy: 154, z: 2.7, horns: 1, song: 1, li: 0.4, tear: 1, cast: { asaph: { x: 118, y: 250, f: 1, ...A, h1: [24, -62], h2: [18, -62], play: 1, nod: -0.12 }, heman: { x: 170, y: 250, f: 1, hold: 'lyre', h1: [19, -54], h2: [15, -60] } } }, true],
  ['就在他们唱的时候', 'yard', 8, { cx: 208, cy: 140, z: 1.5, c: 0.3, li: 0.3 }, true],
  ['云从门里涌出来', 'yard', 8, { cx: 208, cy: 138, z: 1.15, c: 1, li: 0.6 }],
  ['刚出来的祭司转身', 'yard', 8, { cx: 206, cy: 172, z: 1.45, c: 0.55, li: 0.6, fall: 1 }, { c: 0.5 }],
  ['的荣光充满了上帝的殿', 'yard', 9, { cx: 206, cy: 128, z: 0.95, c: 1, li: 1, choir: 1 }, { c: 0.7, li: 0.5 }],
  ['亚萨唱了一辈子', 'david', 7, { cx: 226, cy: 150, z: 1.6, alone: 1, cast: { asaph: { x: 206, y: 246, f: 1, h1: [16, -44] } } }, true],
  ['这一天他还是站在外面', 'feet', 9, { cx: 200, cy: 156, z: 1.6, u: 1, cast: { asaph: { x: 250, y: 244, f: -1, nod: 0.1, hold: 'cymb', h1: [10, -42], h2: [5, -42] } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...LOOKS }), { S, G, crowd, file } = P, { poly, limb, box, oval, glow, put, lens, person, cam } = S;
  const lyre = (x, y, k = 1, f = 1) => put(x, y, k, () => { poly([[-9, 8], [9, 8], [11, 18], [0, 22], [-11, 18]], '#a8703c'); limb([[-9, 10], [-13, -12], [-9, -20]], '#a8703c', 3); limb([[9, 10], [13, -12], [9, -20]], '#a8703c', 3); limb([[-14, -18], [14, -18]], '#d9a55a', 3); for (const u of [-6, -2, 2, 6]) limb([[u, -17], [u * 0.8, 11]], '#fbf5e6', 0.9); }, f * 0.12);
  const cloud = (x, y, w, h, a, now, n1 = 26) => { if (a < 0.02) return; glow(x, y, Math.max(w, h) * 1.1, 0.5 * a, '255,244,214'); for (let n = 0; n < n1 + 12; n++) { const u = m1(n * 0.618 + 0.1) - 0.5, d = m1(n * 0.7549 + 0.3) - 0.5, r = (0.13 + RN[n + 310] * 0.13) * Math.min(w, h) * (0.7 + 0.5 * a), q = Math.sin(now * 0.35 + n * 1.7) * r * 0.16; oval(x + u * w * a + q, y + d * h * a - q * 0.6, r * 1.35, r, `rgba(${n % 3 ? '253,248,234' : '246,237,218'},${0.3 + 0.55 * a})`); } };
  /** 穿细麻布的利未人或祭司（中景）：inst lyre / horn / cymb / sing */
  const wman = (x, y, k, i, now, { face = 1, inst = 'sing', walk = null, t = (c) => c } = {}) => put(x, y, k, () => { const w = walk === null ? 0 : Math.sin(walk + i) * 5, sw = Math.sin(now * 1.6 + i * 0.4) * 1.2; limb([[-3, -8], [-3 - w, -1]], t('#8a5a3a'), 4); limb([[3, -8], [3 + w, -1]], t('#8a5a3a'), 4); poly([[-8, -44], [7, -44], [11, -4], [-11, -4]], t('#f4eddd')); poly([[-8, -44], [-3, -44], [-5, -4], [-11, -4]], t('#cfc5b2')); limb([[-8, -26], [8, -26]], t(inst === 'horn' ? '#b8433a' : '#3f6f9f'), 3.4); oval(1 + sw * 0.4, -52, 6.4, 7.4, t(i % 3 ? '#a26a44' : '#8a563a')); oval(-0.6 + sw * 0.4, -57, 7.6, 5, t('#fbf5e6')); if (i % 2) oval(3.6 + sw * 0.4, -46, 4.6, 4.6, t(i % 4 === 1 ? '#e6dfd2' : '#2a1c1a'));
    if (inst === 'horn') { limb([[4, -40], [14, -46]], t('#f4eddd'), 4.4); limb([[7, -49], [28, -58 + sw]], t('#d9dbe0'), 2.4); poly([[26, -61 + sw], [35, -68 + sw], [37, -55 + sw], [28, -56 + sw]], t('#eef0f4')); } else if (inst === 'lyre') { lyre(11, -36, 0.62, 1); limb([[4, -40], [12, -32]], t('#f4eddd'), 4.4); } else if (inst === 'cymb') { for (const e of [-1, 1]) oval(15 + e * (2.4 + Math.abs(sw) * 2.4), -46, 2, 6.4, t('#e0a860')); limb([[4, -40], [13, -44]], t('#f4eddd'), 4.4); } else limb([[4, -40], [12, inst === 'none' ? -28 : -46 + sw * 2]], t('#f4eddd'), 4.4); }, 0, face);
  const choir = (x0, x1, y, k, now, { rows = 2, step = 24, face = 1, inst = ['sing', 'lyre', 'sing', 'lyre'], t } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * step * 0.5, n = 0; x < x1; x += step, n++) wman(x, y + r * 11, k * (1 + r * 0.08), n + r * 3, now, { face, inst: inst[(n + r) % inst.length], t }); };
  /** 歌声：一点一点往上走的光 */
  const notes = (x0, x1, y, a, now, N = 14) => { for (let n = 0; n < N; n++) { const u = m1(now * 0.09 + n / N); oval(lerp(x0, x1, RN[n + 60]) + Math.sin(u * 6 + n) * 8, y - u * 120, 2, 2, `rgba(255,240,200,${0.85 * a * Math.sin(Math.PI * u)})`); } };
  const ox = (x, y, k, now, c = '#8a5a3c', f = 1) => put(x, y, k, () => { for (const [i, u] of [-20, -13, 14, 21].entries()) limb([[u, -20], [u + Math.sin(now * 2 + i * 1.6) * 2, -1]], c, 6); oval(0, -32, 30, 14, c); oval(30, -38, 11, 10, c); oval(38, -34, 7, 6, c); limb([[26, -46], [20, -54], [28, -58]], '#efe0c0', 3); }, 0, f);
  /** 圣殿正面；c 云 0–1：先从门里涌出来，再漫过整座殿 */
  const house = (v, now, { time = 'day', doors = 0.7, c = 0, smoke = 0.6, light = 0.7, li = 0, ...o } = {}) => { G.temple(v, now, { time, doors, smoke, light, ...o }); if (c > 0.02) lens(v, 0.7, () => { cloud(210, 150, 62, 116, cl(c * 2), now, 16); if (c > 0.45) { const a = cl((c - 0.45) * 1.8); cloud(210, 118, 128 * a + 20, 150, a * 0.9, now + 9, 22); } }); if (li > 0.02) lens(v, 0.7, () => S.above(210, 180, li, now)); };
  let clock = 0;
  const after = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (h === 'lyre') lyre(x + f * 3, y - 2, 0.95, f);
    else if (h === 'cymb') { const d = 4 + Math.abs(Math.sin(clock * 2.4)) * 9 * (c.play ?? 0); for (const e of [-1, 1]) oval(x + e * d, y - 3, 3, 13, e < 0 ? '#c98a45' : '#e0a860'); }
    else P.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now, o = {}) => { clock = now; G.players(B.p, s, now, { after, ...o }); };
  const L = shilohStage(S), full = treasury(S, G), white = (x, y, k, f, now, o) => wman(x, y, k, Math.round(x), now, { face: f, ...o });
  const all = {
    store: (v, now, p, B, s) => { full(v, now, { full: 0.7 }); lens(v, 1, () => act(B, s, now)); },
    /** 内殿：两个基路伯；ark 1 约柜已经放在翅膀底下 */
    debir: (v, now, p, B) => { G.debir(v, now, { light: p.li, lx: 200, ly: 190 }); if (B.p.ark) lens(v, 1, () => L.ark(200, 238, 0.78, { shine: 0.8, pole: 82 })); },
    city: (v, now, p, B, s) => { P.city(v, now, { time: 'day' }); lens(v, 1, () => { crowd(-420, 170, 238, 0.82, now, { rows: 3, step: 25 }); crowd(236, 780, 238, 0.82, now, { rows: 3, step: 25, face: -1 }); file(lerp(100, 210, cl(s / 9)), 268, 1, now, 8, { gap: 34, load: 0.5 }); }); },
    folk: (v, now, p, B, s) => { P.city(v, now, { time: 'day' }); lens(v, 1, () => { crowd(-300, 700, 234, 0.8, now, { rows: 2, step: 29 }); act(B, s, now); }); },
    /** 大卫的帐篷；alone 1 = 傍晚，只剩亚萨一家在唱 */
    david: (v, now, p, B, s) => { G.tentyard(v, now, { time: B.p.alone ? 'dusk' : 'day', fire: 0.5 }); lens(v, 1, () => { if (!B.p.alone) { L.carried(lerp(330, 256, cl(s / 9)), 250, now, { k: 0.86, face: -1, who: ['levite', 'levite2', 'levite', 'levite2'] }); crowd(-260, 60, 238, 0.76, now, { rows: 2 }); } act(B, s, now); if (B.p.alone) notes(180, 330, 190, 0.8, now, 9); }); },
    old: (v, now, p, B, s) => { L.court(v, now, { kind: 'dawn', sun: [70, 110, 16], hills: ['#a8909a', '#8c7f7c'], altar: false, chair: false }); lens(v, 1, () => { L.bronze(50, 238, 0.9, now, 12); act(B, s, now); notes(130, 260, 180, 0.7, now, 8); }); },
    /** 上殿的路：ark 抬约柜，cloth 扛旧帐篷，herd 一路献祭 */
    climb: (v, now, p, B, s) => { const q = B.p; P.city(v, now, { time: 'day' }); lens(v, 1, () => { crowd(-300, 60, 236, 0.7, now, { rows: 2 }); crowd(330, 640, 236, 0.7, now, { rows: 2, face: -1 });
      if (q.ark) L.carried(lerp(120, 236, cl(s / 8)), 254, now, { k: 0.95, who: ['levite', 'levite2', 'levite', 'levite2'] });
      if (q.cloth) for (let n = 0; n < 3; n++) { const x = lerp(-20, 80, cl(s / 8)) + n * 112; for (const d of [-34, 34]) person(d < 0 ? 'levite' : 'levite2', x + d, 252, { step: now * 5 + n + d, h1: [4, -82] }); if (n === 1) { for (let i = 0; i < 4; i++) limb([[x - 52, 166 - i * 6], [x + 52, 164 - i * 6]], i % 2 ? '#a87842' : '#e0a94c', 5); } else { box(x - 50, 146, 100, 24, n ? '#a8483c' : '#4a3a42', 11); for (const [u, c] of [[-30, '#3f6aa8'], [-10, '#7a4a8c'], [10, '#b8433a'], [30, '#3f6aa8']]) box(x + u - 5, 146, 9, 24, c); oval(x + 50, 158, 6, 12, '#d9be8c'); oval(x + 50, 158, 3, 7, '#a8895c'); } }
      if (q.herd) { S.altar(224, 246, 0.9, now, 30); for (let n = 0; n < 8; n++) S.sheep(290 + (n % 4) * 26, 244 + Math.floor(n / 4) * 14, 0.8, now + n, n % 3 ? '#f2ead9' : '#e0d2b8', -1); for (let n = 0; n < 4; n++) ox(-20 + n * 30, 262, 0.8, now + n, ['#8a5a3c', '#a8734a', '#5f4030'][n % 3], 1); } act(B, s, now); }); },
    meet: (v, now, p, B, s) => { P.road(v, now, { time: 'day', dry: 0.2 }); lens(v, 1, () => { file(60 + s * 8, 236, 0.74, now, 6, { gap: 30, load: 1 }); act(B, s, now); }); },
    /** 圣殿的院子 */
    yard: (v, now, p, B, s) => { const q = B.p; house(v, now, { doors: q.enter || q.out ? 1 : 0.55, c: p.c, li: p.li, light: 0.8 }); lens(v, 1, () => {
      if (q.enter) { const u = cl(s / 7), x = lerp(100, 208, u), k = lerp(0.62, 0.4, u); L.carried(x, lerp(244, 206, u), now, { k, who: ['priest1', 'priest3', 'priest1', 'priest3'] }); choir(-200, 60, 238, 0.86, now, { rows: 1, inst: ['none'] }); choir(300, 620, 238, 0.86, now, { rows: 1, face: -1, inst: ['none'] }); }
      if (q.all) for (let r = 0; r < 4; r++) for (let n = -9; n < 18; n++) white(n * 27 + (r % 2) * 13, 222 + r * 13, 0.72 + r * 0.08, n % 2 ? 1 : -1, now, { inst: 'none' });
      if (q.out) for (let n = 0; n < 5; n++) { const u = cl((s - n * 0.9) / 5); if (u > 0.01) person(n % 2 ? 'priest3' : 'priest1', lerp(208, [120, 290, 160, 256, 206][n], u), lerp(206, 246, u), { k: lerp(0.5, 0.86, u), face: n % 2 ? 1 : -1, step: u < 1 ? now * 6 + n : null, breath: 0 }); }
      if (q.fall) for (const [n, x, y, f] of [[0, 142, 240, 1], [1, 206, 250, 1], [2, 268, 240, -1]]) { const u = ramp(s, 0.8 + n * 0.7, 2.6 + n * 0.7); G.bowing(n % 2 ? 'priest3' : 'priest1', x, y, u, { k: 0.86, face: f }); }
      if (q.choir) { choir(-260, 120, 246, 0.92, now, { rows: 2, inst: ['sing', 'lyre', 'cymb'] }); choir(290, 680, 246, 0.92, now, { rows: 2, face: -1, inst: ['horn'] }); }
      act(B, s, now); }); },
    /** 约柜里面：两块石版 */
    tablets: (v, now) => { S.wash(['#2f2230', '#1f1726']); lens(v, 1, () => { glow(200, 150, 220, 0.5); box(70, 66, 260, 158, '#c08a34', 4); box(82, 78, 236, 134, '#5f3f22', 2); box(60, 54, 280, 16, '#f7d58a', 4); box(60, 212, 280, 14, '#f7d58a', 4); for (const x of [40, 360]) limb([[x < 200 ? -200 : 330, 196], [x < 200 ? 70 : 600, 196]], '#d99a3e', 9); for (const [x, f] of [[150, -1], [250, 1]]) { put(x, 206, 1, () => { poly([[-34, 0], [-34, -84], [-24, -102], [0, -110], [24, -102], [34, -84], [34, 0]], '#b9b2a4'); poly([[-28, -4], [-28, -82], [-20, -97], [0, -103], [20, -97], [28, -82], [28, -4]], '#cfc8b8'); for (let n = 0; n < 5; n++) limb([[-18, -80 + n * 16], [18 - (n % 3) * 6, -80 + n * 16]], '#9a9284', 2.6); }, f * 0.03); } for (let n = 0; n < 9; n++) { const u = m1(now * 0.06 + n / 9); oval(90 + RN[n] * 220, 210 - u * 130, 1.4, 1.4, `rgba(255,232,180,${0.7 * Math.sin(Math.PI * u)})`); } }); },
    /** 坛的东边：三家人和一百二十支号 */
    east: (v, now, p, B, s) => { const q = B.p, inst = ['sing', 'lyre', 'sing', 'lyre']; house(v, now, { doors: 0.6, li: p.li }); lens(v, 1, () => { choir(-240, 210, 226, 0.74, now, { rows: 2, inst: q.song ? inst : ['none', 'lyre'] }); if (q.horns) { const N = q.song ? 1 : cl(s / 6); choir(222, 222 + 460 * N, 224, 0.78, now, { rows: 3, face: q.song ? -1 : 1, step: 23, inst: [q.song ? 'horn' : 'none'] }); } if (q.clash) { const a = ramp(s, 1, 2.4), w = lerp(16, 0, a); B.p.cast.asaph.h1 = [24 + w, -78]; B.p.cast.asaph.h2 = [22 - w, -78]; if (a > 0.98) { const u = cl((s - 2.4) / 1.4); for (let n = 0; n < 8; n++) { const g1 = -2.9 + n * 0.37; limb([[140 + Math.cos(g1) * (12 + u * 30), 170 + Math.sin(g1) * (12 + u * 30)], [140 + Math.cos(g1) * (18 + u * 42), 170 + Math.sin(g1) * (18 + u * 42)]], `rgba(255,236,180,${1 - u})`, 2.4); } } } act(B, s, now); if (q.tear) { const u = m1(now * 0.3); oval(125, 146 + u * 12, 1.7, 2.6, `rgba(190,226,246,${Math.sin(Math.PI * u)})`); } if (q.song) notes(30, 370, 200, 1, now, 22); }); },
    /** 几十股声音合成一股 */
    one: (v, now, p, B, s) => { S.wash(['#2a2a58', '#5a3a68', '#8a4f5f']); lens(v, 1, () => { const u = p.u, C = ['#f0b451', '#9fc3e6', '#e6a0b0', '#c5e0b0', '#fbf5e6', '#d9b0e6', '#e8c98a']; glow(330, 140, 190, 0.6 * u); for (let n = 0; n < 21; n++) { const y0 = 20 + n * 12.4, pts = []; for (let i = 0; i <= 34; i++) { const x = -160 + i * 22, m = cl((x - 20) / lerp(700, 200, u)), e = m * m * (3 - 2 * m); pts.push([x, lerp(y0 + Math.sin(x * 0.03 + n * 1.7 + now * 1.4) * 9, 140 + (n - 10) * 0.9 + Math.sin(x * 0.02 + now * 1.4) * 7, e)]); } limb(pts, C[n % 7], 2.6); } }); },
    /** 云贴着地漫过来，漫到他脚边 */
    feet: (v, now, p, B, s) => { house(v, now, { c: 1, li: 0.7 }); lens(v, 1, () => { act(B, s, now); const X = lerp(20, 236, p.u); for (let r = 0; r < 3; r++) for (let n = 0; n < 18; n++) { const x = X - n * 24 - r * 9; oval(x + Math.sin(now * 0.7 + n + r) * 4, 240 + r * 9 + Math.sin(now * 0.5 + n * 2) * 2, 26, 12, `rgba(${n % 2 ? '253,248,234' : '246,237,218'},.8)`); } }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
