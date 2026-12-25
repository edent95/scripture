// 《历代志下》第 1 章，「讲成故事」的写法：约柜在耶路撒冷的帐篷里，摩西的旧帐篷和比撒列的铜坛却在基遍；所罗门去坛前求智慧和知识，正是当年做坛的人得着的两样。
// 上帝只用上面来的光。睡在山坡上的人、梦里喊妈妈的孩子、桌上的石子是加的。
// 布景在 kings-stage.js、judah-stage.js、shiloh-stage.js（旧帐篷、铜坛、约柜）；两顶帐篷的山、敲铜、石子写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';
import { shilohStage } from './shiloh-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
const LOOKS = {
  levite: Q('man', { ...WHITE, skin: '#b07850', hair: '#3a2a22', beard: '#3a2a22', sash: '#3f6f9f' }),
  asaphyoung: Q('man', { ...WHITE, skin: '#a26a44', hair: '#3a2419', beard: '#3a2419', wrap: '#e2d6bb', band: '#b8743a', sash: '#b8743a' }),
  bezalel: Q('servant', { skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#a8683f', top: '#a8683f', shade: '#844d2c', sash: '#3f6f9f' }),
  trader: Q('man', { skin: '#a56b45', cloth: '#b98a3f', top: '#b98a3f', shade: '#93692c', sash: '#7a2f4a', turban: '#e9dcc0' }),
  nking: Q('man', { hair: '#17131a', beard: '#17131a', cloth: '#3f7f7a', top: '#3f7f7a', shade: '#2e605c', sash: '#f0b451', crown: 1, edge: '#f4cf7d' }),
  nking2: Q('man', { skin: '#9a623f', hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#8f4a3a', top: '#8f4a3a', shade: '#6d362a', sash: '#f0b451', crown: 1, edge: '#f4cf7d' }),
};
const SIT = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, KNEEL = { w: 'solomon', x: 176, y: 250, f: -1, sit: 1, seat: 22, h1: [24, -78], h2: [15, -80], nod: -0.24 };
const BASE = { court: {}, march: {}, old: { fire: 4 }, wild: {}, empty: {}, ark: {}, city: {}, two: { g: 0 }, hammer: {}, palm: { u: 0 }, camp: {}, night: { li: 0 }, david: {}, far: {}, gifts: { u: 0 }, chariots: {}, cedar: {}, herd: {}, market: {}, scale: {}, roof: { g: 0 }, table: { u: 0 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['所罗门坐稳了王位', 'court', 8, { cx: 292, cy: 134, z: 1.7, cast: { solomon: { ...SIT, h1: [16, -70] } } }],
  ['出了耶路撒冷，往西北走', 'march', 9, { cx: 196, cy: 152, z: 1.15, cast: { solomon: { x: 176, from: 262, t: 9, f: -1, go: 1, pace: 5 }, kguard: { x: 232, from: 318, t: 9, f: -1, go: 1, pace: 5 }, courtier: { x: 278, from: 364, t: 9, f: -1, go: 1, pace: 5 } } }],
  ['他们去基遍', 'old', 8, { cx: 214, cy: 128, z: 1.05, cast: { solomon: { x: 186, y: 246, from: 330, t: 5, f: -1 } } }],
  ['四百多年前', 'wild', 9, { cx: 200, cy: 148, z: 1.1, cast: { moses: { x: 104, y: 244, f: 1, hold: 'staff', h1: [18, -50] } } }],
  ['可是帐篷里最要紧的', 'empty', 8, { cx: 326, cy: 150, z: 1.9 }],
  ['他在耶路撒冷为它搭了', 'ark', 8, { cx: 206, cy: 150, z: 1.25, cast: { davidking: { x: 112, y: 244, f: 1, h1: [30, -72] } } }],
  ['于是箱子在一头', 'two', 9, { cx: 200, cy: 160, z: 1 }],
  ['旧帐篷前面', 'old', 7, { cx: 132, cy: 174, z: 1.75, cast: { solomon: { x: 196, y: 246, f: -1, nod: 0.12 } } }],
  ['做坛的人叫比撒列', 'hammer', 8, { cx: 196, cy: 164, z: 1.45, cast: { bezalel: { x: 142, y: 246, f: 1, lean: 0.2 } } }],
  ['铜面上全是锤子敲过', 'palm', 8, { cx: 206, cy: 152, z: 1.15, u: 1 }],
  ['他是来求问上帝的', 'old', 7, { cx: 178, cy: 156, z: 2, cast: { solomon: { x: 184, y: 246, f: -1, nod: -0.1, h1: [18, -76] } } }],
  ['在坛上献了一千份', 'old', 8, { cx: 200, cy: 150, z: 1.12, fire: 34, full: 1, cast: { zadok: { x: 176, y: 244, f: -1, h1: [30, -74] }, solomon: { x: 226, y: 248, f: -1, h1: [20, -60] } } }, true],
  ['火一直烧到太阳落山', 'old', 8, { cx: 128, cy: 158, z: 1.5, fire: 30, time: 'dusk', cast: { solomon: { x: 206, y: 248, f: -1 } } }, { fire: 30 }],
  ['天黑了。跟他来的人', 'camp', 8, { cx: 200, cy: 170, z: 1.15 }],
  ['那天夜里，上帝向', 'night', 8, { cx: 190, cy: 150, z: 1.15, li: 0.5, cast: { solomon: { x: 176, y: 250, f: -1, nod: -0.1 } } }],
  ['你求吧，要我给你', 'night', 7, { cx: 178, cy: 164, z: 1.9, li: 0.9, cast: { solomon: KNEEL } }],
  ['所罗门先想到的是父亲', 'david', 8, { cx: 262, cy: 150, z: 1.6, cast: { davidold: { x: 326, y: 214, f: -1, sit: 1, seat: 32, h1: [24, -54] }, solomonprince: { x: 256, y: 240, f: 1, k: 0.74, h1: [18, -62] } } }],
  ['山坡上有人翻了个身', 'camp', 7, { cx: 178, cy: 214, z: 2.3, near: 1 }, true],
  ['再往远处，黑地里', 'far', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['尘土怎么数呢', 'camp', 8, { cx: 200, cy: 160, z: 0.85 }, { z: 1.6 }],
  ['现在求你赐我智慧', 'night', 8, { cx: 172, cy: 166, z: 2.2, li: 0.8, cast: { solomon: KNEEL } }, true],
  ['不然，谁能治理', 'night', 7, { cx: 186, cy: 150, z: 1.4, li: 0.8, cast: { solomon: { h1: [26, -66], h2: [18, -62], nod: 0.1 } } }],
  ['他求的，正是做坛', 'hammer', 8, { cx: 170, cy: 160, z: 1.7, glow: 1, cast: { bezalel: { x: 142, y: 246, f: 1, lean: 0.06, nod: 0.2 } } }],
  ['他没有求的，上帝替他', 'gifts', 9, { cx: 200, cy: 150, z: 1.1, u: 1 }],
  ['智慧和知识已经赐给你', 'night', 8, { cx: 178, cy: 158, z: 1.7, li: 1, cast: { solomon: KNEEL } }, true],
  ['已经。他还跪在地上', 'night', 7, { cx: 206, cy: 132, z: 0.95, li: 1, cast: { solomon: { nod: 0.24, h1: [16, -40], h2: [12, -38] } } }],
  ['没有求的那些，上帝也要', 'gifts', 7, { cx: 200, cy: 160, z: 1.5, u: 2 }, { u: 1 }],
  ['天亮以后，他离开旧帐篷', 'march', 8, { cx: 200, cy: 150, z: 1.25, home: 1, cast: { solomon: { x: 226, from: 140, t: 9, f: 1, go: 1, pace: 5 }, kguard: { x: 164, from: 78, t: 9, f: 1, go: 1, pace: 5 } } }],
  ['没有求的那些，真的来了', 'chariots', 8, { cx: 200, cy: 158, z: 1.1 }],
  ['香柏木本来要从远方运', 'cedar', 8, { cx: 200, cy: 156, z: 1.2, cast: { worker: { x: 150, f: 1, lean: 0.2, h1: [30, -48] }, worker2: { x: 286, f: -1, h1: [24, -66] } } }],
  ['王的商人到埃及去买马', 'herd', 9, { cx: 200, cy: 160, z: 1.15 }],
  ['商人也替北边的王买', 'market', 8, { cx: 204, cy: 150, z: 1.35, cast: { trader: { x: 120, f: 1, h1: [30, -62] }, nking: { x: 292, f: -1, h1: [26, -56] }, nking2: { x: 330, f: -1 } } }],
  ['智慧多少钱', 'scale', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['银子有了，木头也有了', 'roof', 7, { cx: 150, cy: 160, z: 1.7, cast: { solomon: { x: 128, y: 240, f: 1, nod: 0.05 } } }],
  ['一头有箱子，没有比撒列的坛', 'two', 8, { cx: 200, cy: 158, z: 1.12, dusk: 1 }],
  ['他说，他要造一座殿', 'roof', 8, { cx: 206, cy: 142, z: 1.15, g: 0.7, cast: { solomon: { x: 128, y: 240, f: 1, h1: [34, -82] } } }, true],
  ['房子要用石头造', 'two', 9, { cx: 200, cy: 146, z: 1.2, dusk: 1, g: 1 }, true],
  ['那天晚上他没有睡', 'table', 8, { cx: 204, cy: 150, z: 1.05 }],
  ['石子不够用了', 'table', 7, { cx: 222, cy: 156, z: 1.35, u: 1 }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...LOOKS }), { S, G, br, mini, crowd, file, act } = P, { poly, limb, box, oval, glow, put, lens, person, cam, blaze, sky, flat, ridge } = S;
  const lyre = (x, y, k = 1, f = 1) => put(x, y, k, () => { poly([[-9, 8], [9, 8], [11, 18], [0, 22], [-11, 18]], '#a8703c'); limb([[-9, 10], [-13, -12], [-9, -20]], '#a8703c', 3); limb([[9, 10], [13, -12], [9, -20]], '#a8703c', 3); limb([[-14, -18], [14, -18]], '#d9a55a', 3); for (const u of [-6, -2, 2, 6]) limb([[u, -17], [u * 0.8, 11]], '#fbf5e6', 0.9); }, f * 0.12);
  /** 穿细麻布的利未人或祭司（中景）：inst lyre / horn / cymb / sing */
  const wman = (x, y, k, i, now, { face = 1, inst = 'sing', walk = null, t = (c) => c } = {}) => put(x, y, k, () => { const w = walk === null ? 0 : Math.sin(walk + i) * 5, sw = Math.sin(now * 1.6 + i * 0.4) * 1.2; limb([[-3, -8], [-3 - w, -1]], t('#8a5a3a'), 4); limb([[3, -8], [3 + w, -1]], t('#8a5a3a'), 4); poly([[-8, -44], [7, -44], [11, -4], [-11, -4]], t('#f4eddd')); poly([[-8, -44], [-3, -44], [-5, -4], [-11, -4]], t('#cfc5b2')); limb([[-8, -26], [8, -26]], t(inst === 'horn' ? '#b8433a' : '#3f6f9f'), 3.4); oval(1 + sw * 0.4, -52, 6.4, 7.4, t(i % 3 ? '#a26a44' : '#8a563a')); oval(-0.6 + sw * 0.4, -57, 7.6, 5, t('#fbf5e6')); if (i % 2) oval(3.6 + sw * 0.4, -46, 4.6, 4.6, t(i % 4 === 1 ? '#e6dfd2' : '#2a1c1a'));
    if (inst === 'horn') { limb([[4, -40], [14, -46]], t('#f4eddd'), 4.4); limb([[7, -49], [28, -58 + sw]], t('#d9dbe0'), 2.4); poly([[26, -61 + sw], [35, -68 + sw], [37, -55 + sw], [28, -56 + sw]], t('#eef0f4')); } else if (inst === 'lyre') { lyre(11, -36, 0.62, 1); limb([[4, -40], [12, -32]], t('#f4eddd'), 4.4); } else if (inst === 'cymb') { for (const e of [-1, 1]) oval(15 + e * (2.4 + Math.abs(sw) * 2.4), -46, 2, 6.4, t('#e0a860')); limb([[4, -40], [13, -44]], t('#f4eddd'), 4.4); } else limb([[4, -40], [12, inst === 'none' ? -28 : -46 + sw * 2]], t('#f4eddd'), 4.4); }, 0, face);
  const ox = (x, y, k, now, c = '#8a5a3c', f = 1) => put(x, y, k, () => { for (const [i, u] of [-20, -13, 14, 21].entries()) limb([[u, -20], [u + Math.sin(now * 2 + i * 1.6) * 2, -1]], c, 6); oval(0, -32, 30, 14, c); oval(30, -38, 11, 10, c); oval(38, -34, 7, 6, c); limb([[26, -46], [20, -54], [28, -58]], '#efe0c0', 3); }, 0, f);
  const horse = (x, y, k, now, c, f = 1, go = 1) => put(x, y, k, () => { [-22, -16, 16, 22].forEach((u, i) => { const w = go ? Math.sin(now * 8 + i * 1.7) * 11 : 0; limb([[u, -36], [u + w * 0.4, -19], [u + w, -1]], c, 5.4); }); oval(0, -44, 31, 13, c); poly([[16, -50], [30, -80], [44, -74], [30, -40]], c); oval(43, -74, 12, 6, c, 0.4); limb([[17, -54], [28, -82]], '#2a1c1a', 6); limb([[-30, -48], [-42, -38], [-40, -20]], '#2a1c1a', 5); }, 0, f);
  /** 睡在山坡上的人：毯子里一个头 */
  const wool = (x, y, k, i, now, f = 1) => put(x, y, k, () => { const b = Math.sin(now * 1.2 + i) * 0.8, c = ['#5a5f8a', '#6a4f7a', '#4a6a8a', '#7a5a6a'][i % 4]; oval(-24, -7, 7, 6.4, i % 3 ? '#1d1830' : '#8a88a4'); poly([[-20, 0], [-18, -11], [-4, -15 - b], [14, -13], [30, -8], [32, 0]], c); limb([[-19, -3], [-17, -11], [-5, -14 - b]], '#9a9cc4', 2); }, 0, f);
  const scale = (x, y, k, r) => put(x, y, k, () => { limb([[0, 0], [0, -120]], '#a8843f', 6); poly([[-26, 4], [26, 4], [14, -6], [-14, -6]], '#a8843f'); const d = Math.sin(r) * 78, c = Math.cos(r) * 78; limb([[-c, -116 - d], [c, -116 + d]], '#e0b060', 5); oval(0, -118, 6, 6, '#fbe3a0'); for (const e of [-1, 1]) { const a = e * c, b = -116 + e * d; limb([[a, b], [a - 26, b + 56]], '#caa86a', 1.4); limb([[a, b], [a + 26, b + 56]], '#caa86a', 1.4); poly([[a - 32, b + 56], [a + 32, b + 56], [a + 20, b + 68], [a - 20, b + 68]], '#d9a24a'); } });
  const pile = (x, y, k, now) => put(x, y, k, () => { glow(0, -16, 60, 0.4); for (const [a, b, r] of [[-22, -6, 12], [0, -8, 14], [22, -6, 12], [-11, -18, 11], [11, -18, 11], [0, -28, 10]]) { oval(a, b, r, r * 0.6, '#e0a030'); oval(a - 2, b - 2, r * 0.7, r * 0.34, '#ffdf8a'); } for (let n = 0; n < 4; n++) { const u = m1(now * 0.4 + n / 4); oval(-18 + n * 13, -14 - n % 2 * 12, 1.6 * Math.sin(Math.PI * u), 1.6 * Math.sin(Math.PI * u), '#fffbe0'); } });
  const L = shilohStage(S);
  const box2 = (x, y, k, now, night) => { S.tent(x, y, k, night ? 0.6 : 0.2, '#e2d3b0', '#c4b08a'); L.ark(x + 4 * k, y - 2, 0.36 * k, { shine: 0.5 + 0.1 * Math.sin(now), pole: 60 }); };
  const all = {
    court: (v, now, p, B, s) => { G.court(v, now, { time: 'day' }); lens(v, 1, () => { act(B, s, now); for (const [w, x] of [['courtier2', 216], ['kguard', 178]]) person(w, x, COURT.floor, { face: 1, nod: 0.1, breath: br(now, x) }); }); },
    /** 出城去基遍；home 1 = 第二天早上回来 */
    march: (v, now, p, B, s) => { const h = B.p.home, f = h ? 1 : -1; P.road(v, now, { time: h ? 'dawn' : 'day', dry: 0.2 }); lens(v, 1, () => { file(h ? 60 + s * 9 : 340 - s * 9, 238, 0.76, now, 11, { face: f, gap: 27, load: 0.4 }); act(B, s, now); file(h ? 20 + s * 9 : 420 - s * 9, 264, 1, now, 6, { face: f, gap: 38, load: 0.4 }); }); },
    /** 摩西的旧帐篷和铜坛；fire 坛上的火，full 一院子人 */
    old: (v, now, p, B, s) => { const dusk = B.p.time === 'dusk', t = G.tone(dusk ? 'dusk' : 'day'); L.court(v, now, { kind: dusk ? 'dusk' : 'day', sun: dusk ? [70, 124, 18] : [70, 34, 16], altar: false, chair: false, lit: dusk ? 0.7 : 0.3 }); lens(v, 1, () => { L.bronze(112, 240, 1.1, now, p.fire); if (B.p.full || dusk) { crowd(-260, 60, 238, 0.76, now, { rows: 2, t }); crowd(300, 640, 240, 0.76, now, { rows: 2, face: -1, t }); } if (p.fire > 10) { glow(112, 180, 120, 0.5); for (let n = 0; n < 9; n++) { const u = m1(n / 9 + now * 0.06); oval(112 + Math.sin(now * 0.4 + n) * 6 + u * 30, 168 - u * 150, 7 + u * 20, 6 + u * 13, `rgba(230,214,206,${0.36 * (1 - u)})`); } } if (B.p.full) for (const [x, c] of [[262, '#a8734a'], [330, '#5f4030']]) ox(x, 262, 0.8, now, c, -1); act(B, s, now); }); },
    /** 旷野里，帐篷中间的帐幕 */
    wild: (v, now, p, B, s) => { sky('day', v, now, { sun: [320, 40, 15], hills: ['#d8b98a', '#c9a474'], y: 170 }); lens(v, 0.6, () => { flat(196, '#dcbd88'); for (let n = -6; n < 13; n++) S.tent(n * 52 + (n % 2) * 14, 204 + (((n % 3) + 3) % 3) * 9, 0.24, 0, n % 2 ? '#8a6a5a' : '#6a5a60', '#4f434a'); }); lens(v, 1, () => { box(-1600, 226, 3600, 900, '#d3b27c'); L.tabernacle(244, 232, 0.56, { now, open: 1, lit: 0.6 }); L.bronze(170, 238, 0.5, now, 8); S.dust(230, now, 0.12); act(B, s, now); for (const [x, y, k] of [[20, 262, 0.62], [336, 262, 0.7], [440, 258, 0.6]]) S.tent(x, y, k, 0, '#8a6a5a', '#6a4f48'); }); },
    /** 旧帐篷最里面：帘子拉开，什么也没有 */
    empty: (v, now) => { L.inside(v, now, { night: 0.5, lamp: 0.8, veil: 0.9, shine: 0 }); lens(v, 1, () => { box(293, 64, 74, 162, '#1c1630'); poly([[296, 226], [364, 226], [372, 238], [288, 238]], '#3a2c48'); box(306, 214, 48, 3, '#54466a', 1); for (let n = 0; n < 12; n++) { const u = m1(now * 0.05 + n / 12); oval(300 + RN[n] * 60, 90 + u * 120, 1.2, 1.2, `rgba(240,220,180,${0.6 * Math.sin(Math.PI * u)})`); } }); },
    ark: (v, now, p, B, s) => { G.tentyard(v, now, { time: 'day', fire: 0.4 }); lens(v, 1, () => { poly([[306, 226], [310, 104], [350, 104], [354, 226]], '#3a2c48'); L.ark(330, 226, 0.42, { shine: 0.7, pole: 50 }); act(B, s, now); for (const [w, x] of [['levite', 226], ['asaphyoung', 268]]) person(w, x, 246, { face: 1, h1: [20, -62], breath: br(now, x) }); }); },
    /** 两座山头：左边箱子，右边旧帐篷和坛；g 中间长出一座殿 */
    two: (v, now, p, B, s) => { const d = B.p.dusk, k = d ? 'dusk' : 'day', t = G.tone(k); sky(k, v, now, { sun: [200, d ? 120 : 46, 17], hills: null }); lens(v, 0.5, () => ridge(170, 16, t('#a9b596'), 0.012, 1)); lens(v, 1, () => { poly([[-1600, 1000], [-1600, 190], [20, 186], [140, 190], [186, 232], [200, 1000]], t('#a8a868')); poly([[1900, 1000], [1900, 176], [380, 172], [262, 180], [214, 232], [200, 1000]], t('#b5a067')); box(-1600, 232, 3600, 900, t('#93905a')); poly([[132, 192], [150, 192], [206, 240], [262, 184], [280, 184], [212, 258], [196, 258]], t('#e2cf9e'));
      for (let n = 0; n < 5; n++) G.block(-30 + n * 26, 190 - (n % 2) * 5, 0.5, { t, lit: d ? 0.7 : 0 }); if (p.g < 0.99) { box2(104, 190, 0.62, now, d); L.tabernacle(312, 182, 0.42, { now, open: 1, lit: 0.6, night: 0 }); L.bronze(262, 190, 0.38, now, 9); }
      for (const [x, f] of [[60, 1], [44, 1], [356, -1], [372, -1]]) wman(x, x < 200 ? 196 : 188, 0.44, x, now, { face: f, inst: x % 3 ? 'sing' : 'lyre', t }); if (p.g < 0.3) for (let n = 0; n < 6; n++) { const u = m1(now * 0.05 + n / 6), x = u < 0.5 ? lerp(140, 206, u * 2) : lerp(206, 270, u * 2 - 1), y = u < 0.5 ? lerp(196, 246, u * 2) : lerp(246, 188, u * 2 - 1); mini(x, y, 0.32, n * 3, { face: 1, walk: now * 4, load: n % 2, t }); }
      if (p.g > 0.02) { const q = cl(p.g * 1.4), h = 150 * q; glow(206, 160, 150, 0.5 * p.g); box(150, 246 - h, 112, h, t('#efe2c4'), 1); for (let r = 0; r < 7; r++) for (let n = 0; n < 5; n++) if ((r + 1) * 20 < h) box(153 + n * 22 + (r % 2) * 4, 246 - (r + 1) * 21, 18, 17, t('#dcc7a0'), 2); if (q > 0.8) { box(142, 240 - h, 128, 8, t('#f0b451')); box(186, 166, 40, 80, '#ffd890'); } box(134, 244, 144, 9, t('#c4ac84')); } }); },
    /** 比撒列敲铜 */
    hammer: (v, now, p, B, s) => { const u = Math.abs(Math.sin(now * 2.2)); sky('dawn', v, now, { sun: [320, 110, 15], hills: ['#c99a86', '#b08474'], y: 180 }); lens(v, 0.6, () => { flat(198, '#c99c6c'); for (let n = -5; n < 12; n++) S.tent(n * 56, 210, 0.26, n % 2 ? 0.5 : 0, '#6a5a60', '#4f434a'); }); lens(v, 1, () => { box(-1600, 230, 3600, 900, '#b98a5c'); blaze(326, 246, 26, 34, now, 1); glow(326, 230, 110, 0.4); box(196, 214, 72, 34, '#6d4a34', 3); poly([[180, 200], [286, 196], [290, 214], [184, 218]], '#b8743a'); poly([[180, 200], [286, 196], [287, 201], [181, 205]], '#e0a058'); for (let n = 0; n < 8; n++) oval(192 + n * 12, 209 - n * 0.4, 3, 2, '#d08f4c'); if (B.p.glow) S.above(142, 236, 0.6, now); const h1 = B.p.glow ? [38, -52] : [40, lerp(-54, -86, u)]; B.p.cast.bezalel.h1 = h1; B.p.cast.bezalel.h2 = [34, -40]; act(B, s, now); const hx = 142 + h1[0], hy = 246 + h1[1]; put(hx, hy, 1, () => { limb([[-6, 4], [14, -6]], '#8a5a34', 4); box(8, -18, 14, 20, '#8f8f94', 2); }, u * -0.5); if (!B.p.glow && u < 0.2) for (let n = 0; n < 5; n++) limb([[202 + n * 6, 196 - n % 2 * 4], [198 + n * 9, 182 - (n % 3) * 6]], '#ffd890', 2); }); },
    /** 近看：满是锤印的铜面，手掌贴上去 */
    palm: (v, now, p) => { S.wash(['#c4854a', '#8a5228']); lens(v, 1, () => { box(-400, -300, 1200, 1000, '#7d4726'); for (let r = -6; r < 16; r++) for (let n = -14; n < 26; n++) { const x = n * 30 + (r & 1) * 15 + RN[(n + 14 + r * 40 + 300) % 500] * 6, y = r * 25; oval(x, y, 12, 10, '#6b3c20'); oval(x + 1.6, y + 2, 9.6, 7.6, '#96582c'); } poly([[-200, -300], [60, -300], [260, 600], [-60, 600]], 'rgba(255,236,190,.10)'); const x = lerp(420, 214, ramp(p.u, 0, 1)); P.arm([x + 330, 330], [x + 52, 178], '#7a4fa0', '#f0b451', '#c08a62', 62); put(x, 150, 1, () => { oval(6, 34, 44, 30, 'rgba(70,34,16,.35)'); poly([[-10, 2], [44, -4], [66, 40], [40, 62], [0, 54]], '#c08a62'); for (const [a, b, c, d] of [[-4, 12, -58, -14], [2, 4, -48, -38], [16, 0, -20, -56], [32, 0, 14, -54]]) limb([[a, b], [c, d]], '#c08a62', 15); limb([[20, 52], [-26, 62]], '#c08a62', 15); }); }); },
    /** 山坡上睡着的人；near 近看一个孩子 */
    camp: (v, now, p, B) => { G.hills(v, now, { time: 'night', village: 0 }); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let n = -8; n < 16; n++) { const q = (n + 8) * 4 + r; if (RN[q] < 0.2) continue; wool(n * 62 + r * 27 + RN[q + 90] * 14, 206 + r * 20, 0.62 + r * 0.16, q, now + r, n % 2 ? 1 : -1); } for (const x of [40, 268, 420]) { blaze(x, 238, 13, 15, now + x, 1); glow(x, 232, 56, 0.5); } if (B.p.near) { L.sleeper(196, 250, 0.8, now, { hair: '#1d1518', blanket: '#a86a7a', edge: '#e8c5cc' }); L.sleeper(186, 262, 0.5, now * 1.3, { hair: '#2a1a18', blanket: '#d9b566', edge: '#f4e2b0' }); } }); },
    /** 夜里，旧帐篷前，上面来的光 */
    night: (v, now, p, B, s) => { L.court(v, now, { kind: 'night', sun: [330, 30, 11], altar: false, chair: false, lit: 0.5 }); lens(v, 1, () => { L.bronze(92, 240, 1, now, 7); S.above(176, 246, p.li, now); act(B, s, now); }); },
    david: (v, now, p, B, s) => { G.hall(v, now, { time: 'dawn' }); lens(v, 1, () => act(B, s, now)); },
    /** 黑地里数不完的村子 */
    far: (v, now) => { sky('night', v, now, { sun: [320, 20, 11], hills: null }); for (const [d, y, k, N] of [[0.3, 130, 0.22, 60], [0.45, 156, 0.34, 44], [0.65, 190, 0.5, 34], [0.9, 232, 0.72, 26]]) lens(v, d, () => { ridge(y, 10, ['#2a3260', '#262c56', '#22274c', '#1d2142'][Math.round((d - 0.3) * 4)] ?? '#22274c', 0.014, d * 9); for (let n = 0; n < N; n++) { const q = (n * 7 + Math.round(d * 100)) % 400, x = -300 + (n / N) * 1000 + RN[q] * 20, yy = y + 8 + RN[q + 50] * 16; G.block(x, yy, k, { t: G.tone('night'), lit: RN[q + 90] < 0.6 ? 1 : 0 }); } }); },
    /** 他没有求的：财宝、刀剑、老人的拐杖，一样一样过去 */
    gifts: (v, now, p, B, s) => { sky('night', v, now, { sun: null, hills: ['#28305a', '#20274b'], y: 210 }); lens(v, 1, () => { flat(236, '#20264a'); const a = (d) => (p.u > 1.02 ? 1 : ramp(s, d, d + 1)); if (a(0.6) > 0.02) pile(110, 238, 1.5 * a(0.6), now); { const q = a(2.6); put(214, 238, q || 0.001, () => { P.sword(-10, -4, 1.5, -0.3); box(-34, -10, 68, 10, '#4a4668', 2); }); const r = a(4.6); if (r > 0.02) { person('elder', 306, 240, { k: Math.max(0.05, r), face: -1, nod: 0.2, h1: [18, -50], breath: br(now) }); S.staff(288, 240, 80 * r); } } if (p.u > 1.02) { glow(200, 190, 200, 0.5 * (p.u - 1)); G.crown(200, 180, 1.7 * (p.u - 1) + 0.01); } }); },
    chariots: (v, now, p, B, s) => { P.road(v, now, { time: 'day', dry: 0.2 }); lens(v, 1, () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) { const x = lerp(-140, 700, m1((n + r * 0.5) / 5 + s * 0.03)); G.chariot(x, 244 + r * 24, 0.74 + r * 0.16, now + n, { horse: ['#8a5a3c', '#e8dfd0', '#5a4038', '#a8734a'][(n + r) % 4], c: r ? '#7a4fa0' : '#a8443a' }); } S.dust(262, now, 0.14); }); },
    cedar: (v, now, p, B, s) => { G.street(v, now, { time: 'day' }); lens(v, 1, () => { for (let r = 0; r < 6; r++) for (let n = 0; n < 7 - r; n++) { const x = 176 + n * 15 + r * 7.5; oval(x, 240 - 7 - r * 13, 7.4, 7.4, '#8f5634'); oval(x, 240 - 7 - r * 13, 5, 5, '#d9a878'); oval(x, 240 - 7 - r * 13, 2, 2, '#b9774a'); } act(B, s, now); P.cart(80, 252, 0.9, now, { go: 0, load: 'timber', face: -1 }); }); },
    herd: (v, now, p, B, s) => { sky('day', v, now, { sun: [330, 36, 15], hills: null }); lens(v, 0.4, () => { for (const [x, h] of [[70, 74], [150, 50]]) { poly([[x - h, 184], [x, 184 - h], [x + h, 184]], '#d9b878'); poly([[x, 184 - h], [x + h, 184], [x + h * 0.3, 184]], '#b8955a'); } }); lens(v, 0.6, () => { flat(184, '#e2c68e'); box(-1600, 196, 3600, 10, '#6fa9b8'); for (const x of [-60, 60, 230, 330, 460]) S.palm(x, 200, 0.6); }); lens(v, 1, () => { flat(222, '#d9b87e'); for (let n = 0; n < 7; n++) horse(lerp(-160, 560, m1(n / 7 + s * 0.045)), 238 + (n % 3) * 11, 0.86 + (n % 3) * 0.08, now + n, ['#8a5a3c', '#e8dfd0', '#5a4038', '#a8734a', '#c9b48a'][n % 5]); person('trader', 58, 266, { face: 1, step: now * 6, h1: [30, -88] }); S.dust(256, now, 0.16, '235,205,160'); }); },
    market: (v, now, p, B, s) => { G.gate(v, now, { time: 'day' }); lens(v, 1, () => { horse(208, 244, 1.15, now * 0.2, '#e8dfd0', 1, 0); act(B, s, now); for (let n = 0; n < 3; n++) box(140 + n * 8, 236 - (n % 2) * 4, 12, 5, '#d5d9de', 1); }); },
    /** 秤：一边是银子，一边空着 */
    scale: (v, now) => { S.wash(['#7a5240', '#4a3034']); lens(v, 1, () => { glow(200, 130, 240, 0.35); box(-600, 232, 1600, 400, '#8f5634'); box(-600, 232, 1600, 5, '#b9774a'); scale(200, 232, 1.15, -0.16 + Math.sin(now * 0.9) * 0.02); const c = Math.cos(-0.16) * 78, d = Math.sin(-0.16) * 78; for (const [a, b] of [[-14, 0], [2, 0], [16, 0], [-6, -8], [9, -8]]) box(200 + (-c + a) * 1.15 - 8, 232 + (-116 - d + 48 + b) * 1.15, 17, 9, '#dfe3e8', 2); }); },
    /** 宫顶：对面山上的殿还只在他心里 */
    roof: (v, now, p, B, s) => { G.roof(v, now, { time: 'dusk' }); if (p.g > 0.02) lens(v, 0.8, () => { const a = p.g; glow(268, 120, 130, 0.5 * a); g3(a); }); lens(v, 1, () => act(B, s, now)); function g3(a) { const c = `rgba(255,236,190,${0.9 * a})`; for (const l of [[[226, 176], [226, 74], [310, 74], [310, 176]], [[218, 72], [318, 72]], [[252, 176], [252, 112], [284, 112], [284, 176]], [[238, 176], [238, 102]], [[298, 176], [298, 102]], [[206, 180], [330, 180]]]) limb(l, c, 3); } },
    /** 灯下的石子：一颗当一百个工人 */
    table: (v, now, p, B, s) => { S.wash(['#4a3034', '#33222c']); lens(v, 1, () => { box(-600, 96, 1600, 700, '#8f5634'); for (let n = 0; n < 7; n++) limb([[-600, 116 + n * 34], [1000, 112 + n * 34]], '#7d4a2c', 2); glow(92, 96, 230, 0.7, '255,196,110'); S.oil(92, 118, 2, now, 1); const N = 60 + Math.floor(ramp(p.u, 0.2, 1) * 14); for (let n = 0; n < N; n++) { const x = 130 + (n % 12) * 15 + RN[n] * 4, y = 132 + Math.floor(n / 12) * 17 + RN[n + 60] * 4; oval(x + 1.4, y + 2.6, 6, 4, 'rgba(50,24,20,.4)'); oval(x, y, 6, 4.6, ['#d9d2c4', '#b8ae9e', '#c9a878'][n % 3]); } poly([[318, 170], [336, 150], [372, 152], [388, 178], [380, 214], [326, 212]], '#a8683f'); oval(352, 156, 19, 7, '#5f3222'); const u = ramp(p.u, 0, 1), hx = lerp(250, 344, Math.sin(Math.PI * Math.min(u, 0.6) / 1.2)), hy = lerp(196, 162, u); P.arm([hx + 110, 420], [hx, hy], '#7a4fa0', '#f0b451', '#b07850', 40); for (let n = 0; n < 4; n++) limb([[hx - 4 + n * 5, hy], [hx - 13 + n * 5, hy - 12]], '#b07850', 7); }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
