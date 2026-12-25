// 《历代志下》第 31 章，「讲成故事」的写法：管收东西的利未人歌楠雅扫出墙角摆了三只筐，百姓从三月送到七月，堆成一堆一堆；分的时候连三岁的孩子也有一行名字。
// 三只筐、看不见的老祭司、伸出两只手的孩子、冬天的麻雀是加的。拆石柱只画推倒的柱子。
// 布景在 kings-stage.js、judah-stage.js；越堆越高的墙角、名册、压扁的筐写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, m1, treasury } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
const LOOKS = {
  priest1: Q('man', { ...WHITE, skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', turban: '#fbf5e6', sash: '#b8433a' }),
  levite: Q('man', { ...WHITE, skin: '#b07850', hair: '#3a2a22', beard: '#3a2a22', sash: '#3f6f9f' }),
  levite2: Q('man', { ...WHITE, skin: '#8a563a', hair: '#2a1c1a', beard: 0, sash: '#3f6f9f', wrap: '#f7f1e2', band: '#3f6f9f' }),
  judahman: Q('man', { cloth: '#46618a', top: '#46618a', shade: '#344a6b', sash: '#e0c07a' }),
  farmer: Q('man', { skin: '#94603d', hair: '#3a2a22', beard: '#3a2a22', cloth: '#a8683f', top: '#a8683f', shade: '#844d2c', sash: '#5a6f4a' }),
  conaniah: Q('man', { ...WHITE, skin: '#a8714a', hair: '#5a4a40', beard: '#5a4a40', sash: '#5a7f4a', wrap: '#dfe6cf', band: '#5a7f4a' }),
  shimei: Q('man', { ...WHITE, skin: '#a8714a', hair: '#3a2a22', beard: 0, sash: '#5a7f4a' }),
  roundpriest: Q('elder', { ...WHITE, wrap: undefined, turban: '#fbf5e6', sash: '#c96a4c', skin: '#b57c55', hair: '#8a8078', beard: '#8a8078' }),
  blind: Q('elder', { ...WHITE, cloth: '#d8cdb6', top: '#d8cdb6', shade: '#b5a98f', skin: '#a26a44', hair: '#efe9dd', beard: '#efe9dd', wrap: undefined, sash: '#8a7a64' }),
  girl: Q('child', { cloth: '#d98a5a', top: '#d98a5a', shade: '#b36c40', sash: '#f0d9a0' }),
  keeper: Q('elder', { ...WHITE, skin: '#a26a44', hair: '#8a8078', beard: '#8a8078', sash: '#3f6f9f', wrap: '#e6dcc8', band: '#3f6f9f' }),
};
const SIT = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, CON = { conaniah: { x: 92, y: 248, f: 1 } };
const BASE = { push: { u: 0 }, tops: {}, court: {}, bare: {}, yard: {}, street: {}, corner: { h: 0 }, queue: {}, heaps: { li: 0 }, store: { full: 0 }, list: {}, under: {}, gate: {}, road: {}, blind: {}, kids: {}, hands: { u: 0 }, city: {}, winter: {}, walk: {}, mend: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['节过完了，人们往家里走', 'push', 9, { cx: 206, cy: 152, z: 1.3, u: 1 }],
  ['犹大的，便雅悯的，连北边', 'tops', 8, { cx: 200, cy: 148, z: 1.1 }],
  ['留在耶路撒冷的希西家王', 'court', 8, { cx: 232, cy: 144, z: 1.2, cast: { hezekiah: { ...SIT, h1: [30, -64] } } }],
  ['还有一件事没有着落', 'bare', 8, { cx: 196, cy: 158, z: 1.5 }],
  ['王先从自己家里拿', 'yard', 8, { cx: 196, cy: 152, z: 1.3, cast: { hezekiah: { x: 214, y: 246, f: -1, h1: [34, -66] }, priest1: { x: 116, y: 244, f: 1, h1: [24, -56] } } }],
  ['然后他吩咐住在城里的百姓', 'street', 8, { cx: 190, cy: 150, z: 1.3, cast: { hezekiah: { x: 236, y: 244, f: -1, h1: [32, -76] } } }],
  ['管收东西的利未人，叫歌楠雅', 'corner', 8, { cx: 170, cy: 164, z: 1.6, three: 1, cast: { conaniah: { x: 116, y: 248, f: 1, lean: 0.12, hold: 'broom', h1: [28, -34], h2: [18, -48] } } }],
  ['他心想，应该够了吧', 'corner', 6, { cx: 168, cy: 186, z: 1.9, three: 1, cast: { conaniah: { hold: '', lean: 0, nod: 0.1, h1: [16, -42], h2: [10, -40] } } }],
  ['三月，麦子熟了', 'corner', 8, { cx: 208, cy: 182, z: 1.6, three: 1, cast: { ...CON, farmer: { x: 276, y: 248, from: 390, t: 3, f: -1, lean: 0.14, hold: 'sheaf', carry: 1, h1: [28, -48], h2: [20, -44] } } }, true],
  ['他后面还有一个。再后面', 'queue', 8, { cx: 206, cy: 154, z: 1.1 }],
  ['五谷，新酒，油，蜜', 'corner', 8, { cx: 200, cy: 158, z: 1.3, h: 0.35, cast: { ...CON, farmer: { x: 328, y: 250, f: -1, hold: 'sack', h1: [20, -48] } } }, { h: 0.1 }],
  ['三只筐早就看不见了', 'corner', 8, { cx: 204, cy: 154, z: 1.2, h: 0.65 }],
  ['四月，五月，六月', 'corner', 9, { cx: 200, cy: 148, z: 1.1, h: 1, cast: { conaniah: { x: 74, y: 250, f: 1, h1: [22, -92], nod: -0.2 }, farmer: { x: 344, y: 252, f: -1, hold: 'basket', h1: [20, -46] } } }],
  ['从三月开始堆，', 'heaps', 8, { cx: 200, cy: 142, z: 0.95 }],
  ['希西家带着首领来看', 'heaps', 8, { cx: 170, cy: 152, z: 1.4, cast: { hezekiah: { x: 84, y: 254, from: -30, t: 2.6, f: 1 }, courtier: { x: 46, y: 256, from: -70, t: 2.8, f: 1 } } }],
  ['看见那些堆，就称颂', 'heaps', 8, { cx: 180, cy: 142, z: 1.3, li: 0.6, cast: { hezekiah: { h1: [26, -92], h2: [14, -94], nod: -0.2 } } }],
  ['接着，王绕着那些堆', 'heaps', 9, { cx: 200, cy: 158, z: 1.3, cast: { hezekiah: { x: 206, y: 268, from: 40, t: 5, f: 1, h1: [30, -62] }, roundpriest: { x: 300, y: 266, from: 400, t: 5, f: -1 } } }, true],
  ['大祭司亚撒利雅回答他', 'heaps', 7, { cx: 258, cy: 176, z: 2, cast: { hezekiah: { x: 206, y: 268, f: 1 }, roundpriest: { x: 288, y: 266, f: -1, h1: [12, -46], h2: [8, -44], nod: 0.04 } } }],
  ['因为耶和华赐福给他', 'heaps', 8, { cx: 206, cy: 144, z: 1.1, li: 0.8, cast: { roundpriest: { h1: [34, -76] } } }],
  ['王看看那座小山，又看看', 'heaps', 8, { cx: 256, cy: 180, z: 2.3, cast: { hezekiah: { x: 214, y: 268, f: 1, nod: -0.03, h1: [10, -70] }, roundpriest: { x: 288, y: 266, f: -1, h1: [12, -46], h2: [8, -44] } } }, true],
  ['王叫人在殿里收拾出仓房', 'store', 7, { cx: 206, cy: 152, z: 1.2, full: 0.05, cast: { levite: { x: 150, y: 244, f: 1, lean: 0.2, hold: 'broom', h1: [28, -34], h2: [18, -48] }, levite2: { x: 266, y: 244, f: -1, h1: [20, -90] } } }],
  ['歌楠雅和弟弟示每', 'store', 9, { cx: 200, cy: 154, z: 1.25, full: 0.7, cast: { conaniah: { x: 86, y: 248, f: 1, hold: 'tablet', h1: [18, -56] }, shimei: { x: 330, y: 248, from: 120, t: 5, f: 1, hold: 'basket', carry: 1, h1: [18, -50] }, levite: { x: 226, y: 252, from: 30, t: 5, f: 1, hold: 'sack', carry: 1, h1: [18, -48] } } }, { full: 0.05 }],
  ['不是自己的东西，一粒', 'list', 7, { cx: 206, cy: 146, z: 1.2 }],
  ['搬到最底下，露出了', 'under', 8, { cx: 200, cy: 166, z: 1.4 }],
  ['粮食放着会坏', 'gate', 8, { cx: 200, cy: 152, z: 1.2 }],
  ['祭司不都住在耶路撒冷', 'road', 9, { cx: 200, cy: 152, z: 1.2 }],
  ['有个老祭司，眼睛看不见', 'blind', 9, { cx: 194, cy: 158, z: 1.6, cast: { blind: { x: 232, y: 244, f: -1, sit: 1, seat: 22, lean: 0.16, h1: [30, -26] }, worker: { x: 140, y: 246, from: 40, t: 2.6, f: 1, lean: 0.2, h1: [28, -36] } } }],
  ['他说，你们走错门了', 'blind', 6, { cx: 224, cy: 156, z: 2.1, cast: { blind: { lean: 0, nod: -0.08, h1: [18, -58] }, worker: { lean: 0, h1: [12, -42] } } }],
  ['没有走错，名册上有', 'blind', 7, { cx: 188, cy: 156, z: 1.7, cast: { worker: { hold: 'open', h1: [24, -58], h2: [18, -56] }, blind: { h1: [12, -34], h2: [8, -32], nod: 0.1 } } }],
  ['名册上写着他们', 'kids', 9, { cx: 200, cy: 158, z: 1.35 }],
  ['有个刚满三岁的', 'hands', 9, { cx: 200, cy: 150, z: 1.25, u: 1 }],
  ['希西家在犹大全地都这样做', 'city', 8, { cx: 200, cy: 144, z: 1.1 }],
  ['冬天来了。院子里的那些堆', 'winter', 9, { cx: 200, cy: 166, z: 1.4 }],
  ['歌楠雅锁好仓房的门', 'walk', 8, { cx: 200, cy: 152, z: 1.4, cast: { conaniah: { x: 150, y: 246, from: 262, t: 8, f: -1, go: 1, pace: 4, carry: 1, h1: [16, -44] } } }],
  ['明年，他打算多摆几只', 'mend', 9, { cx: 204, cy: 156, z: 1.6, cast: { conaniah: { x: 176, y: 244, f: 1, sit: 1, seat: 22, nod: 0.2, h1: [26, -36], h2: [20, -30] } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...LOOKS }), { S, G, br, veil, mini, crowd, file } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, flat, ridge } = S;
  const lyre = (x, y, k = 1, f = 1) => put(x, y, k, () => { poly([[-9, 8], [9, 8], [11, 18], [0, 22], [-11, 18]], '#a8703c'); limb([[-9, 10], [-13, -12], [-9, -20]], '#a8703c', 3); limb([[9, 10], [13, -12], [9, -20]], '#a8703c', 3); limb([[-14, -18], [14, -18]], '#d9a55a', 3); for (const u of [-6, -2, 2, 6]) limb([[u, -17], [u * 0.8, 11]], '#fbf5e6', 0.9); }, f * 0.12);
  const sheaf = (x, y, k = 1, r = 0) => put(x, y, k, () => { for (let n = -3; n < 4; n++) { limb([[n * 1.6, 16], [n * 0.6, 0], [n * 4, -17]], n % 2 ? '#d9a63f' : '#e8bf5c', 2.6); oval(n * 4.3, -20, 2.6, 5, '#f0cf78', n * 0.16); } limb([[-6, 0], [6, 0]], '#a8743a', 3.4); }, r);
  const basket = (x, y, k = 1, full = 1, t = (c) => c) => put(x, y, k, () => { if (full) for (const [a, b, c] of [[-8, -19, '#7a3f6a'], [0, -22, '#c9543f'], [8, -19, '#e8bf5c'], [-3, -17, '#8a9a4a'], [5, -16, '#7a3f6a']]) oval(a, b, 6, 5.4, t(c)); poly([[-17, -17], [17, -17], [13, 0], [-13, 0]], t('#b98a4a')); for (const q of [-12, -6]) limb([[-15, q], [15, q]], t('#8f6430'), 1.8); for (let n = -2; n < 3; n++) limb([[n * 6, -16], [n * 5, -1]], t('#a0743a'), 1.6); limb([[-18, -17], [18, -17]], t('#d9b06a'), 3.4); });
  /** 一堆收上来的东西：麦捆垒成山，前面摆着筐和坛子。w 半宽，h 高 */
  const heap = (x, y, w, h, i = 0) => { poly([[x - w, y], [x - w * 0.72, y - h * 0.45], [x - w * 0.2, y - h], [x + w * 0.24, y - h * 0.96], [x + w * 0.76, y - h * 0.42], [x + w, y]], '#c9922f'); for (let r = 0; r < 9; r++) { const u = r / 9, q = w * (1 - u) * 0.94, N = Math.max(2, Math.round(q / 9)); for (let n = 0; n <= N; n++) sheaf(x - q + (n * 2 * q) / N + RN[(n + r * 13 + i * 7) % 400] * 5, y - 10 - u * (h - 14), 0.62, (RN[(n * 3 + r * 5 + i) % 400] - 0.5) * 0.9); } };
  const cloud = (x, y, w, h, a, now, n1 = 26) => { if (a < 0.02) return; glow(x, y, Math.max(w, h) * 1.1, 0.5 * a, '255,244,214'); for (let n = 0; n < n1 + 12; n++) { const u = m1(n * 0.618 + 0.1) - 0.5, d = m1(n * 0.7549 + 0.3) - 0.5, r = (0.13 + RN[n + 310] * 0.13) * Math.min(w, h) * (0.7 + 0.5 * a), q = Math.sin(now * 0.35 + n * 1.7) * r * 0.16; oval(x + u * w * a + q, y + d * h * a - q * 0.6, r * 1.35, r, `rgba(${n % 3 ? '253,248,234' : '246,237,218'},${0.3 + 0.55 * a})`); } };
  /** 穿细麻布的利未人或祭司（中景）：inst lyre / horn / cymb / sing */
  const wman = (x, y, k, i, now, { face = 1, inst = 'sing', walk = null, t = (c) => c } = {}) => put(x, y, k, () => { const w = walk === null ? 0 : Math.sin(walk + i) * 5, sw = Math.sin(now * 1.6 + i * 0.4) * 1.2; limb([[-3, -8], [-3 - w, -1]], t('#8a5a3a'), 4); limb([[3, -8], [3 + w, -1]], t('#8a5a3a'), 4); poly([[-8, -44], [7, -44], [11, -4], [-11, -4]], t('#f4eddd')); poly([[-8, -44], [-3, -44], [-5, -4], [-11, -4]], t('#cfc5b2')); limb([[-8, -26], [8, -26]], t(inst === 'horn' ? '#b8433a' : '#3f6f9f'), 3.4); oval(1 + sw * 0.4, -52, 6.4, 7.4, t(i % 3 ? '#a26a44' : '#8a563a')); oval(-0.6 + sw * 0.4, -57, 7.6, 5, t('#fbf5e6')); if (i % 2) oval(3.6 + sw * 0.4, -46, 4.6, 4.6, t(i % 4 === 1 ? '#e6dfd2' : '#2a1c1a'));
    if (inst === 'horn') { limb([[4, -40], [14, -46]], t('#f4eddd'), 4.4); limb([[7, -49], [28, -58 + sw]], t('#d9dbe0'), 2.4); poly([[26, -61 + sw], [35, -68 + sw], [37, -55 + sw], [28, -56 + sw]], t('#eef0f4')); } else if (inst === 'lyre') { lyre(11, -36, 0.62, 1); limb([[4, -40], [12, -32]], t('#f4eddd'), 4.4); } else if (inst === 'cymb') { for (const e of [-1, 1]) oval(15 + e * (2.4 + Math.abs(sw) * 2.4), -46, 2, 6.4, t('#e0a860')); limb([[4, -40], [13, -44]], t('#f4eddd'), 4.4); } else limb([[4, -40], [12, inst === 'none' ? -28 : -46 + sw * 2]], t('#f4eddd'), 4.4); }, 0, face);
  const ox = (x, y, k, now, c = '#8a5a3c', f = 1) => put(x, y, k, () => { for (const [i, u] of [-20, -13, 14, 21].entries()) limb([[u, -20], [u + Math.sin(now * 2 + i * 1.6) * 2, -1]], c, 6); oval(0, -32, 30, 14, c); oval(30, -38, 11, 10, c); oval(38, -34, 7, 6, c); limb([[26, -46], [20, -54], [28, -58]], '#efe0c0', 3); }, 0, f);
  /** 圣殿正面；c 云 0–1：先从门里涌出来，再漫过整座殿 */
  const house = (v, now, { time = 'day', doors = 0.7, c = 0, smoke = 0.6, light = 0.7, li = 0, ...o } = {}) => { G.temple(v, now, { time, doors, smoke, light, ...o }); if (c > 0.02) lens(v, 0.7, () => { cloud(210, 150, 62, 116, cl(c * 2), now, 16); if (c > 0.45) { const a = cl((c - 0.45) * 1.8); cloud(210, 118, 128 * a + 20, 150, a * 0.9, now + 9, 22); } }); if (li > 0.02) lens(v, 0.7, () => S.above(210, 180, li, now)); };
  /** 人群后面的院墙，一层石头一层香柏木 */
  const wall6 = (y0, y1) => { box(-1600, y0, 3600, y1 - y0, '#d2bd92'); for (let r = 0, y = y0 + 8; y < y1 - 4; y += 26, r++) for (let n = -14; n < 22; n++) box(n * 58 + (r % 2) * 27, y, 54, 23, (n + r) % 3 ? '#e2cfab' : '#d9c49c', 2); box(-1600, y0 - 8, 3600, 12, '#8f5634'); };
  const flatbasket = (x, y, k) => put(x, y, k, () => { poly([[-20, -7], [18, -9], [24, 0], [-24, 0]], '#a87a3c'); limb([[-20, -5], [20, -6]], '#7d5528', 1.8); for (let n = -3; n < 4; n++) limb([[n * 6, -7], [n * 6.6, -1]], '#8f6430', 1.6); limb([[-21, -7], [2, -11], [19, -9]], '#d9b06a', 2.6); });
  /** 近看：一卷摊开的名册，只有一行行墨道 */
  const list = (now, rows, hot = -1) => { const w = Math.sin(now * 0.9) * 1.6; poly([[104, 62 + w], [296, 62 - w], [300, 224 - w], [100, 224 + w]], '#efe0bb'); for (let r = 0; r < rows; r++) { let x = 282; for (let n = 0; n < 8 && x > 124; n++) { const L = 9 + RN[r * 9 + n + 20] * 13; limb([[x, 82 + r * 15], [x - L, 82 + r * 15 + (RN[r + n] - 0.5) * 2]], r === hot ? '#b8433a' : 'rgba(92,60,44,.72)', 2.6); x -= L + 7; } } for (const y of [54, 218]) { box(84, y, 232, 14, '#d9c08c', 6); for (const x of [76, 316]) box(x, y + 2, 10, 10, '#8a5a34', 3); } };
  const after = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (h === 'sheaf') sheaf(x + f * 4, y - 4, 1.2, f * 0.3);
    else if (h === 'basket') basket(x + f * 4, y + 10, 1.05);
    else if (h === 'broom') { limb([[x - f * 14, y - 36], [x + f * 16, y + 22]], '#8a5a34', 3); poly([[x + f * 13, y + 16], [x + f * 20, y + 13], [x + f * 32, y + 31], [x + f * 13, y + 33]], '#d9b566'); }
    else if (h === 'sack') { oval(x + f * 4, y - 8, 13, 15, '#d9c49a'); limb([[x + f * 4 - 5, y - 21], [x + f * 4 + 5, y - 21]], '#8a5a34', 3); }
    else if (h === 'tablet') { box(x - 9 + f * 4, y - 14, 18, 14, '#e9d7ac', 1); for (const q of [-10, -6]) limb([[x - 5 + f * 4, y + q], [x + 5 + f * 4, y + q]], '#8a6a4a', 1.4); }
    else P.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now, o = {}) => G.players(B.p, s, now, { after, ...o });
  const store = treasury(S, G);
  /** 院墙的角落：h 0–1 堆了多高；three 1 只有三只筐 */
  const nook = (v, now, h, three) => { sky('day', v, now, { sun: [330, 26, 15], hills: null }); lens(v, 1, () => { wall6(78, 232); flat(230, '#d8c59b'); for (const q of [250, 276]) limb([[-1600, q], [2000, q]], '#c0aa7e', 1.4); if (three) for (const x of [176, 212, 248]) basket(x, 246, 0.9, 0); if (h > 0.02) { heap(208, 246, 40 + h * 84, 26 + h * 108, 3); if (h > 0.5) { heap(66, 238, 60 * h, 66 * h, 9); heap(352, 240, 66 * h, 78 * h, 5); } for (const [x, y, c] of [[116, 256, '#c2713f'], [138, 260, '#e9dcc0'], [292, 258, '#7f9f8a'], [272, 262, '#a8544a']]) if (h > 0.2) S.jar(x, y, 0.8, c); basket(178, 262, 0.9); basket(232, 264, 1); } }); };
  const all = {
    /** 推倒路边的石柱 */
    push: (v, now, p, B, s) => { const u = ramp(s, 2.6, 4.2); P.road(v, now, { time: 'day', dry: 0.2, village: 1 }); lens(v, 1, () => { file(-10 + s * 8, 238, 0.76, now, 5, { gap: 30, load: 0.6 }); put(238, 248, 1, () => { poly([[-14, 0], [-12, -96], [0, -112], [12, -96], [14, 0]], '#b5a585'); poly([[4, 0], [4, -106], [12, -96], [14, 0]], '#94866a'); limb([[-12, -70], [12, -70]], '#8a7c60', 3); limb([[-12, -40], [12, -40]], '#8a7c60', 3); }, 1.45 * u * u); if (u > 0.95) { const q = cl((s - 4.2) / 1.6); for (let n = 0; n < 9; n++) oval(250 + n * 12, 246 - q * 16, 6 + q * 14, 4 + q * 8, `rgba(226,206,170,${0.5 * (1 - q)})`); } for (const [w, x, l] of [['farmer', 196, 0.34], ['judahman', 164, 0.3], ['man2', 130, 0.24]]) person(w, x + u * 8, 250, { face: 1, lean: l * (1 - u), h1: [30, -70 + u * 24], h2: [26, -60 + u * 20], breath: br(now, x) }); }); },
    tops: (v, now, p, B, s) => { sky('day', v, now, { sun: [330, 32, 15], hills: null }); lens(v, 0.5, () => ridge(130, 24, '#a9b596', 0.012, 1)); lens(v, 0.8, () => { ridge(170, 20, '#9caa78', 0.016, 3); }); lens(v, 1, () => { flat(228, '#b5a875'); for (const [x, y, k, d] of [[70, 168, 0.5, 0], [180, 176, 0.56, 1.4], [306, 162, 0.5, 2.6], [120, 236, 0.9, 3.4], [286, 238, 0.9, 4.6]]) { const u = ramp(s, d, d + 1.2); put(x, y, k, () => { poly([[-12, 0], [-10, -80], [0, -94], [10, -80], [12, 0]], '#b5a585'); poly([[3, 0], [3, -90], [10, -80], [12, 0]], '#94866a'); }, 1.5 * u * u); mini(x - 26 * k, y + 2, 0.7 * k, x, { bow: 0.7 * (1 - u) }); mini(x - 46 * k, y + 3, 0.7 * k, x + 3, { bow: 0.7 * (1 - u) }); } }); },
    court: (v, now, p, B, s) => { G.court(v, now, { shields: 'bronze' }); lens(v, 1, () => { for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) wman(208 - n * 27 - r * 9, 238 + r * 14, 0.96, n + r * 4, now, { face: 1, inst: n % 3 ? 'none' : 'lyre' }); act(B, s, now); }); },
    /** 没有人送东西来的那些年 */
    bare: (v, now) => { store(v, now, { full: 0.03, room: 1 }); lens(v, 1, () => { person('keeper', 170, 246, { face: 1, nod: 0.24, h1: [20, -40], h2: [14, -38], breath: br(now) }); put(192, 206, 1, () => { poly([[-13, -9], [13, -9], [8, 0], [-8, 0]], '#b8683f'); oval(0, -9, 13, 3.6, '#6d3f27'); }); person('child', 210, 248, { k: 0.62, face: -1, nod: -0.16, breath: br(now, 2) }); }); },
    yard: (v, now, p, B, s) => { house(v, now, { time: 'dawn', doors: 0.8, smoke: 1 }); lens(v, 1, () => { ox(286, 250, 1, now, '#8a5a3c', -1); for (let n = 0; n < 4; n++) S.sheep(262 + n * 26, 264, 0.95, now + n, n % 2 ? '#f2ead9' : '#e0d2b8', -1); act(B, s, now); }); },
    street: (v, now, p, B, s) => { G.street(v, now, { time: 'day' }); lens(v, 1, () => { crowd(-200, 176, 240, 0.86, now, { rows: 2 }); act(B, s, now); }); },
    corner: (v, now, p, B, s) => { nook(v, now, p.h, B.p.three); lens(v, 1, () => act(B, s, now)); },
    queue: (v, now, p, B, s) => { G.gate(v, now, { time: 'day' }); lens(v, 1, () => { for (let n = 0; n < 5; n++) mini(230 - n * 6, 238 - n * 3, 0.6 - n * 0.05, n * 3, { face: -1, load: 1 }); for (const [w, x, h] of [['farmer', 100, 0], ['woman', 146, 1], ['man2', 236, 0], ['elder', 282, 1], ['woman2', 326, 0]]) { const u = s * 3, f = -1; person(w, x - u, 252, { face: f, step: now * 3, h1: [18, -50], breath: 0 }); if (h) basket(x - u - 20, 206, 0.9); else sheaf(x - u - 20, 200, 1.1, -0.3); } S.donkey(190 - s * 3, 262, 1, now, { face: -1, go: 1, load: 1 }); S.jar(182 - s * 3, 222, 0.6, '#c2713f'); }); },
    /** 殿前院子里一堆一堆的 */
    heaps: (v, now, p, B, s) => { house(v, now, { doors: 0.8, li: p.li }); lens(v, 1, () => { heap(130, 238, 58, 74, 2); heap(226, 236, 66, 88, 7); heap(322, 240, 60, 72, 4); heap(30, 240, 54, 60, 8); heap(420, 238, 60, 80, 1); for (const [x, c] of [[176, '#c2713f'], [272, '#e9dcc0'], [288, '#7f9f8a'], [80, '#a8544a']]) S.jar(x, 250, 0.8, c); basket(190, 256, 0.8); basket(254, 254, 0.8); act(B, s, now); }); },
    store: (v, now, p, B, s) => { store(v, now, { full: p.full, room: 1 }); lens(v, 1, () => act(B, s, now)); },
    /** 近看：记一笔，一行接一行 */
    list: (v, now, p, B, s) => { S.wash(['#a87a4a', '#7a5236']); lens(v, 1, () => { glow(200, 130, 230, 0.3); const N = Math.min(9, 4 + Math.floor(s * 0.8)); list(now, N); const y = 82 + (N - 1) * 15, x = 170 + Math.sin(now * 5) * 8; P.arm([470, 340], [x + 58, y + 44], '#f1eadb', '#5a7f4a', '#a8714a', 40); limb([[x, y], [x + 60, y + 34]], '#8a5a34', 4); for (let n = 0; n < 4; n++) limb([[x + 30 + n * 7, y + 26 + n * 6], [x + 48 + n * 5, y + 22 + n * 7]], '#a8714a', 8); }); },
    under: (v, now, p, B, s) => { nook(v, now, 0, 0); lens(v, 1, () => { for (let n = 0; n < 30; n++) limb([[110 + RN[n] * 190, 244 + RN[n + 30] * 18], [118 + RN[n] * 190, 242 + RN[n + 30] * 18]], '#e0b04a', 2); for (const x of [158, 206, 254]) flatbasket(x, 250, 1); person('conaniah', 96, 250, { face: 1, lean: 0.3, nod: 0.1, h1: [26, -36], breath: br(now) }); person('shimei', 306, 250, { face: -1, h1: [9, -78], breath: br(now, 2) }); }); },
    gate: (v, now, p, B, s) => { G.gate(v, now, { time: 'dawn' }); lens(v, 1, () => { person('keeper', 268, 246, { face: -1, h1: [30, -72], breath: br(now) }); for (let n = 0; n < 3; n++) { const x = 206 - n * 74 - s * 4; S.donkey(x, 254, 1.1, now + n, { face: -1, go: 1, load: 1 }); for (const e of [-14, 6]) { oval(x + e, 214, 11, 12, n % 2 ? '#c9a878' : '#d9c49a'); limb([[x + e - 4, 204], [x + e + 4, 204]], '#8a5a34', 2.6); } } person('worker', 162 - s * 4, 258, { face: -1, step: now * 5, h1: [20, -50], breath: 0 }); }); },
    road: (v, now, p, B, s) => { P.road(v, now, { time: 'day', dry: 0.3, village: 1 }); lens(v, 1, () => { for (let n = 0; n < 4; n++) { const x = lerp(20, 110, cl(s / 9)) + n * 82; S.donkey(x, 250, 1.05, now + n, { face: 1, go: 1, load: 1 }); for (const e of [-12, 8]) { oval(x + e, 212, 10, 11, n % 2 ? '#c9a878' : '#d9c49a'); limb([[x + e - 4, 203], [x + e + 4, 203]], '#8a5a34', 2.6); } if (n % 2) person('worker2', x - 40, 254, { face: 1, step: now * 5 + n, h1: [18, -52], breath: 0 }); } }); },
    blind: (v, now, p, B, s) => { G.cottage(v, now, { time: 'day', fire: 0.3 }); lens(v, 1, () => { box(218, 222, 34, 6, '#8f5634', 2); act(B, s, now); if (s > 2.2 || !B.at.startsWith('有个老')) put(192, 246, 1.1, () => { oval(0, -14, 15, 15, '#d9c49a'); limb([[-6, -28], [6, -28]], '#8a5a34', 3.4); limb([[-9, -14], [-3, -4]], '#c4ac7c', 2); }); }); },
    /** 名册上的一家：老的小的，一个接一个 */
    kids: (v, now, p, B, s) => { G.street(v, now, { time: 'day' }); lens(v, 1, () => { [['elder', 82, 1], ['woman', 128, 1], ['shimei', 172, 1], ['girl', 212, 0.7], ['child', 244, 0.6], ['girl', 274, 0.48], ['child', 300, 0.38]].forEach(([w, x, k], i) => { const u = ramp(s, i * 0.5, i * 0.5 + 0.7); person(w, x, 250 + (1 - u) * 2, { k: k * 1.04, face: 1, h1: k < 0.6 ? [16, -70] : null, nod: -0.04 + 0.1 * (1 - u), breath: br(now, i) }); if (u > 0.9) oval(x, 262, 5, 2.4, '#e8bf5c'); }); }); },
    /** 近看：两只小手，刚好装下一把 */
    hands: (v, now, p, B, s) => { const u = ramp(s, 1.4, 4); S.wash(['#8f6a4a', '#c49a62']); lens(v, 1, () => { glow(200, 90, 220, 0.5); limb([[90, 420], [168, 208]], '#d98a5a', 38); limb([[310, 420], [232, 208]], '#d98a5a', 38); poly([[150, 170], [172, 158], [200, 166], [228, 158], [250, 170], [244, 204], [222, 222], [178, 222], [156, 204]], '#b57c55'); oval(200, 176, 42, 14, '#94603d'); for (let n = 0; n < 54 * u; n++) oval(168 + RN[n] * 64, 176 - RN[n + 60] * (8 + 20 * u) * (1 - Math.abs(RN[n] - 0.5) * 1.5), 5, 3, n % 2 ? '#e8bf5c' : '#d9a63f', n); for (let n = 0; n < 5; n++) for (const f of [-1, 1]) limb([[200 + f * (50 - n * 9), 168 - Math.abs(2 - n)], [200 + f * (46 - n * 9), 190]], '#b57c55', 8); if (u < 0.98) for (let n = 0; n < 12; n++) { const q = m1(now * 0.9 + n / 12); oval(200 + Math.sin(n * 2) * 12, 92 + q * 74, 5, 3, '#e8bf5c', n); } const y = -30 * ramp(s, 4, 6); P.arm([340, -120], [212, 78 + y], '#f1eadb', '#3f6f9f', '#a26a44', 54); for (let n = 0; n < 4; n++) limb([[190 + n * 10, 74 + y], [190 + n * 7, 94 + y]], '#a26a44', 10); }); },
    city: (v, now, p, B, s) => { P.city(v, now, { time: 'dawn' }); lens(v, 1, () => { S.wheat(-300, 700, 268, 34, now); person('hezekiah', 176, 252, { face: 1, h1: [16, -42], breath: br(now) }); S.wheat(-300, 700, 282, 30, now + 2); }); },
    winter: (v, now) => { house(v, now, { time: 'dawn', doors: 0.3 }); lens(v, 1, () => { veil(0.16, '70,90,130'); for (let n = 0; n < 16; n++) oval(90 + RN[n] * 220, 226 + RN[n + 30] * 30, 2.4, 1.5, '#d9a63f', n); for (let n = 0; n < 7; n++) { const x = 100 + n * 34 + Math.sin(now * 0.4 + n * 2) * 10, h = Math.max(0, Math.sin(now * 5 + n * 1.7)) * 7, f = n % 2 ? 1 : -1; put(x, 236 + (n % 3) * 9 - h, 1.1, () => { limb([[-2, -3], [-2, 0]], '#5a463c', 1.2); limb([[2, -3], [2, 0]], '#5a463c', 1.2); oval(0, -7, 7, 5, '#8a6a50'); oval(6, -11, 3.8, 3.6, '#6d4f3a'); poly([[9, -12], [13, -11], [9, -10]], '#e0b060'); limb([[-6, -8], [-13, -10]], '#5a463c', 3); }, 0, f); } }); },
    walk: (v, now, p, B, s) => { G.street(v, now, { time: 'dusk' }); lens(v, 1, () => { act(B, s, now); const x = lerp(262, 150, cl(s / 8)); for (let n = 0; n < 3; n++) flatbasket(x - 18, 206 - n * 9, 0.86); }); },
    mend: (v, now, p, B, s) => { G.cottage(v, now, { time: 'night', lamp: 1, fire: 0.5 }); lens(v, 1, () => { act(B, s, now); basket(206, 216, 0.95, 0); limb([[204 + Math.sin(now * 3) * 4, 204], [196, 214]], '#d9b06a', 2); flatbasket(246, 246, 0.9); basket(284, 246, 1, 0); for (let n = 0; n < 6; n++) limb([[222 + n * 5, 248], [230 + n * 5, 240]], '#d9b06a', 1.8); }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
