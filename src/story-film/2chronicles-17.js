// 《历代志下》第 17 章，「讲成故事」的写法：约沙法派人带着律法书走遍各城。背书的是名单上最后一个利未人驼巴多尼雅；有个放债的听到一条，日落以前把人家押的外衣还了回去。
// 鸡、放债的、外衣、王听着听着不困了，都是加的；外衣那一条照《出埃及记》第 22 章。上帝只用光。
// 布景在 kings-stage.js、judah-stage.js；城门口听书的人、过河、押外衣的人家写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, m1, ASSYRIANS, assyria } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
const LOOKS = {
  priest1: Q('man', { ...WHITE, skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', turban: '#fbf5e6', sash: '#b8433a' }),
  priest2: Q('elder', { ...WHITE, wrap: undefined, turban: '#fbf5e6', sash: '#6f5a8f' }),
  levite: Q('man', { ...WHITE, skin: '#b07850', hair: '#3a2a22', beard: '#3a2a22', sash: '#3f6f9f' }),
  levite2: Q('man', { ...WHITE, skin: '#8a563a', hair: '#2a1c1a', beard: 0, sash: '#3f6f9f', wrap: '#f7f1e2', band: '#3f6f9f' }),
  foreman: Q('man', { cloth: '#5f7f9a', top: '#5f7f9a', shade: '#486279', sash: '#e0c07a', wrap: '#e9dcc4', band: '#486279' }),
  judahman: Q('man', { cloth: '#46618a', top: '#46618a', shade: '#344a6b', sash: '#e0c07a' }),
  farmer: Q('man', { skin: '#94603d', hair: '#3a2a22', beard: '#3a2a22', cloth: '#a8683f', top: '#a8683f', shade: '#844d2c', sash: '#5a6f4a' }),
  pwriter: Q('man', { cloth: '#d8cfb8', top: '#d8cfb8', shade: '#b3a98f', sash: '#4f6388', wrap: '#4f6388', band: '#d8cfb8', beard: undefined }),
  israelman: Q('joab', { cloth: '#8a6a44', top: '#8a6a44', shade: '#6b5033', sash: '#c9a26a', turban: 0 }),
  asaold: Q('hezekiah', { hair: '#e9e4da', beard: 1, cloth: '#2f8a94', top: '#2f8a94', shade: '#226a72' }),
  tob: Q('man', { ...WHITE, skin: '#96603c', hair: '#4a3a30', beard: '#4a3a30', sash: '#3f6f9f', wrap: '#e6dcc8', band: '#3f6f9f' }),
  offic: Q('man', { hair: '#3a2a22', beard: '#3a2a22', cloth: '#7a4a6a', top: '#7a4a6a', shade: '#5c364f', sash: '#e0b060', edge: '#f4cf7d', turban: '#d9c49a' }),
  lender: Q('man', { hair: '#5a4a40', beard: '#5a4a40', cloth: '#8a7a3f', top: '#8a7a3f', shade: '#6b5e2f', sash: '#c9543f', wrap: '#e0cfa4', band: '#8a7a3f' }),
  poorman: Q('servant', { skin: '#94603d', hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#d8cdb6', top: '#d8cdb6', shade: '#b5a98f', sash: '#8a6a44' }),
  philman: Q('man', { hair: '#3a231b', beard: '#3a231b', cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' }),
  arab: Q('man', { skin: '#a0653f', hair: '#1d1518', beard: '#1d1518', cloth: '#e6dcc2', top: '#c9a26a', shade: '#bfb390', sash: '#8c3a34', wrap: '#f4efe2', band: '#3a2a22' }),
};
const KG = { w: 'jehoshaphat', x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH };
const PR = { w: 'priest1', x: 222, y: 238, f: -1, hold: 'open', h1: [24, -58], h2: [18, -56] }, LEN = { w: 'lender', hold: 'coat', h1: [16, -56] };
const BASE = { court: {}, wall: {}, night: { li: 0 }, hill: {}, road: {}, ford: {}, street: {}, gate: {}, round: { u: 0 }, cold: {}, door: { u: 0 }, peace: { li: 0 }, tribute: {}, flock: {}, site: { u: 0 }, muster: {}, one: { li: 0 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['亚撒死了，他的儿子', 'court', 7, { cx: 266, cy: 142, z: 1.35, cast: { k: KG, kguard: { x: 190, f: 1, hold: 'spear', h1: [18, -58] } } }],
  ['他在各座有城墙的城', 'wall', 8, { cx: 200, cy: 148, z: 1.15, cast: { k: { w: 'jehoshaphat', x: 250, y: 242, f: -1, h1: [28, -66] }, kguard: { x: 100, y: 242, f: 1, hold: 'spear', h1: [18, -58] }, g2: { w: 'kguard', x: 330, y: 242, f: -1, hold: 'spear', h1: [18, -58] } } }],
  ['他父亲到了晚年，把', 'court', 9, { cx: 236, cy: 146, z: 1.2, time: 'dusk', cast: { a: { w: 'asaold', x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH, h1: [36, -80] }, prophet: { x: 90, from: 200, t: 7, f: -1, nod: 0.12 }, kguard: { x: 124, from: 234, t: 7, f: -1, hold: 'spear', carry: 1, h1: [18, -58] } } }, true],
  ['寻求他父亲的上帝，', 'night', 8, { cx: 200, cy: 146, z: 1.5, li: 0.6, cast: { k: { w: 'jehoshaphat', x: 176, y: 242, f: 1, sit: 1, seat: 22, h1: [24, -78], h2: [15, -80], nod: -0.24 } } }],
  ['诫命写在一卷书上，', 'hill', 10, { cx: 200, cy: 148, z: 1.15 }],
  ['他作王第三年，派出', 'road', 9, { cx: 200, cy: 150, z: 1.15, cast: {} }],
  ['利未人的名字排成一', 'road', 8, { cx: 150, cy: 152, z: 1.8, last: 1, cast: { t: { w: 'tob', x: 176, from: 80, t: 8, y: 252, f: 1, go: 1, pace: 5, hold: 'bbook' } } }, true],
  ['书外面裹着两层布。', 'ford', 9, { cx: 200, cy: 146, z: 1.3 }],
  ['到了头一座城，街上', 'street', 9, { cx: 200, cy: 152, z: 1.25, cast: { woman: { x: 190, y: 250, f: -1, lean: 0.4, h1: [28, -34], h2: [24, -30] }, o1: { w: 'offic', x: 62, y: 246, from: -30, t: 4, f: 1 }, o2: { w: 'courtier2', x: 26, y: 250, from: -66, t: 4, f: 1 } } }],
  ['祭司在城门口站定，', 'gate', 9, { cx: 206, cy: 150, z: 1.3, hens: 1, cast: { p: PR, t: { w: 'tob', x: 262, y: 246, f: -1 } } }],
  ['念完一段，利未人就', 'gate', 9, { cx: 180, cy: 156, z: 1.5, talk: 1, cast: { p: { ...PR, x: 292, f: -1, hold: 'roll', h1: [16, -48], h2: undefined }, l1: { w: 'levite', x: 150, y: 252, from: 230, t: 3, f: -1, h1: [30, -62] }, l2: { w: 'levite2', x: 206, y: 256, from: 240, t: 2, f: 1, h1: [26, -56] } } }, true],
  ['走遍犹大所有的城，', 'round', 10, { cx: 200, cy: 148, z: 1.1, u: 1 }],
  ['不妨想一想其中一座小城', 'gate', 8, { cx: 190, cy: 154, z: 1.5, ring: 1, cast: { p: PR, l: { ...LEN, x: 176, y: 252, f: 1 } } }, true],
  ['外衣是别人押给他的', 'gate', 8, { cx: 96, cy: 156, z: 2, ring: 1, breeze: 1, cast: { p: PR, l: { ...LEN, x: 176, y: 252, f: 1 }, b: { w: 'poorman', x: 82, y: 250, f: 1, h1: [6, -60], h2: [10, -52], nod: 0.16 } } }, true],
  ['祭司正好念到借钱的', 'cold', 11, { cx: 200, cy: 150, z: 1.25 }],
  ['祭司往下念了三条。', 'gate', 8, { cx: 196, cy: 146, z: 2, ring: 1, cast: { p: PR, l: { ...LEN, x: 176, y: 252, f: 1, nod: 0.3 } } }, true],
  ['傍晚，驼巴多尼雅坐', 'gate', 10, { cx: 196, cy: 152, z: 1.25, time: 'dusk', pace: 1, cast: { t: { w: 'tob', x: 314, y: 248, f: -1, sit: 1, seat: 22, hold: 'wbook', h1: [22, -40], h2: [14, -38], nod: 0.06 } } }, true],
  ['太阳剩下一条边的时', 'door', 8, { cx: 200, cy: 150, z: 1.35, cast: { l: { ...LEN, x: 208, y: 248, from: 120, t: 3, f: 1, h1: [16, -56], h2: [26, -66], carry: 1 } } }],
  ['门开了。他把外衣往', 'door', 10, { cx: 232, cy: 152, z: 1.9, u: 1, cast: { l: { h1: [30, -56], h2: [10, -44], carry: 0, nod: 0.14 }, b: { w: 'poorman', x: 268, y: 246, f: -1, h1: [14, -46], nod: 0.14 } } }],
  ['第二天一早，放债的', 'gate', 9, { cx: 190, cy: 154, z: 1.45, time: 'dawn', ring: 1, own: 1, cast: { p: PR, l: { w: 'lender', x: 184, y: 252, f: 1, nod: -0.1 } } }, true],
  ['那几年，仗一直没有', 'peace', 9, { cx: 200, cy: 146, z: 1.1, li: 1 }],
  ['非利士人送来了礼物', 'tribute', 9, { cx: 200, cy: 150, z: 1.2 }],
  ['亚拉伯人赶来了羊。', 'flock', 10, { cx: 200, cy: 150, z: 1.1 }],
  ['约沙法一天比一天强', 'site', 9, { cx: 200, cy: 146, z: 1.1, u: 1 }],
  ['他的兵也写成了名册', 'muster', 9, { cx: 200, cy: 146, z: 1.05 }],
  ['领兵的五个人里，有', 'one', 9, { cx: 200, cy: 150, z: 1.4, li: 0.7 }],
  ['念名册的人念了一上', 'court', 9, { cx: 266, cy: 140, z: 1.4, drowse: 1, cast: { k: KG, sc: { w: 'pwriter', x: 204, y: 246, f: 1, hold: 'open', h1: [24, -58], h2: [18, -56] } } }, true],
  ['下午，驼巴多尼雅回', 'court', 9, { cx: 220, cy: 148, z: 1.4, cast: { k: KG, t: { w: 'tob', x: 196, y: 246, from: 60, t: 4, f: 1, hold: 'wbook', carry: 1, h1: [24, -56], h2: [16, -48] } } }, true],
  ['王问他，走了那么多', 'court', 7, { cx: 268, cy: 138, z: 1.8, cast: { k: { h1: [32, -62] } } }],
  ['他本来备好了一篇话', 'round', 8, { cx: 200, cy: 148, z: 1.3, count: 1, u: 1 }, { u: 1 }],
  ['到了嘴边，他说起的', 'court', 13, { cx: 256, cy: 140, z: 1.6, coat: 1, cast: { k: { ...KG, lean: 0.24, nod: 0.06, h1: [18, -46] }, t: { w: 'tob', x: 200, y: 246, f: 1, h1: [30, -70], h2: [22, -58] } } }, true],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...ASSYRIANS, ...LOOKS }), { S, G, br, mini } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, fade } = S;
  const goat = (x, y, k, now, f = 1) => put(x, y, k, () => { for (const u of [-13, -8, 9, 14]) limb([[u, -20], [u, 0]], '#5a4438', 3.4); oval(0, -25, 19, 9.6, '#8a6a54'); poly([[13, -30], [22, -46], [29, -42], [20, -22]], '#8a6a54'); oval(27, -44 + Math.sin(now * 1.6) * 0.8, 8, 5.4, '#7a5a46', 0.3); limb([[23, -49], [15, -58]], '#e0d2b8', 2.6); limb([[33, -40], [32, -32]], '#5a4438', 3); limb([[-18, -29], [-23, -33]], '#5a4438', 3); }, 0, f);
  const plume = (x, y, a, now, c = '60,50,56') => { for (let n = 0; n < 7; n++) { const u = m1(n / 7 + now * 0.05); oval(x + u * 34 + Math.sin(n) * 5, y - u * 110, 7 + u * 18, 6 + u * 12, `rgba(${c},${0.42 * a * (1 - u)})`); } };
  const hen = (x, y, k, now, c = '#c9824a', f = 1) => put(x, y, k, () => { const b = Math.sin(now * 3 + x) * 1.4; limb([[-2, -5], [-2, 0]], '#d9a04a', 1.6); limb([[3, -5], [3, 0]], '#d9a04a', 1.6); oval(0, -11, 9, 7.4, c); poly([[-7, -13], [-15, -21], [-12, -8]], c); limb([[6, -14], [9, -22 + b]], c, 5); oval(10, -24 + b, 3.6, 3.6, c); poly([[13, -24 + b], [17, -22.6 + b], [13, -21.6 + b]], '#e0a840'); oval(10, -28 + b, 2.4, 1.8, '#c2413c'); }, 0, f);
  /** 折起来搭着的旧外衣 */
  const coat = (x, y, k = 1, now = 0) => put(x, y, k, () => { const w = Math.sin(now * 1.4) * 1.2; poly([[-11, -4], [11, -5], [13 + w, 24], [6, 20], [0, 26], [-7, 21], [-13 + w, 25]], '#7d6a8a'); poly([[2, -5], [11, -5], [13 + w, 24], [6, 20]], '#61516c'); limb([[-12 + w * 0.6, 17], [12 + w * 0.6, 16]], '#d9c49a', 2.4); box(-8, 5, 7, 7, '#a8927a', 1); });
  /** 裹着布的律法书卷 */
  const wrapbook = (x, y, k = 1, rot = 0, open = 0) => put(x, y, k, () => { box(-9, -24, 18, 48, open ? '#8f7a9a' : '#3f6f9f', 6); limb([[-9, -12], [9, -8]], '#d9b060', 2.6); limb([[-9, 10], [9, 14]], '#d9b060', 2.6); for (const e of [-1, 1]) { limb([[0, e * 24], [0, e * 31]], '#7a4a2c', 4.4); oval(0, e * 32, 4, 3, '#a8703c'); } }, rot);
  let clock = 0;
  const after = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (h === 'wbook') wrapbook(x + f * 6, y - 4, 0.72, 0.1 * f);
    else if (h === 'bbook') wrapbook(X - f * 14 * k, Y - 66 * k, 0.86 * k, 0.16 * f);
    else if (h === 'coat') coat(x, y, 0.9, clock);
    else P.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now, o = {}) => { clock = now; G.players(B.p, s, now, { after, ...o }); };
  const A = assyria(S, G);
  /** 犹大各城，从高处看的位置 */
  const TOWNS = [[70, 96], [138, 70], [214, 92], [300, 74], [342, 128], [268, 146], [188, 156], [96, 150], [66, 210], [146, 220], [232, 214], [322, 206]];
  const all = {
    court: (v, now, p, B, s) => { const q = B.p; G.court(v, now, { time: q.time ?? 'day', shields: 'bronze' }); lens(v, 1, () => { if (q.drowse) { q.cast.k.nod = 0.12 + 0.2 * (0.5 - 0.5 * Math.cos(s * 1.5)) * cl(s / 3); for (let n = 0; n < 5; n++) { poly([[214 + n * 1, 188 + n * 9], [236, 187 + n * 9], [236, 196 + n * 9], [214, 197 + n * 9]], n % 2 ? '#e6d6ac' : '#efe0bb'); } } act(B, s, now); if (q.coat) { const u = ramp(s, 0.6, 3); glow(236, 128, 60 * u + 1, 0.55 * u, '255,226,170'); fade(u, () => coat(236, 118 + Math.sin(now) * 2, 1.1, now)); } }); },
    wall: (v, now, p, B, s) => { P.rampart(v, now, { time: 'day', bands: 0 }); lens(v, 1, () => { for (let n = 0; n < 5; n++) { const [x, c] = [[166, '#c2713f'], [184, '#d9c49a'], [204, '#c2713f'], [148, '#b98a4a'], [220, '#7f9f8a']][n]; if (n % 2) S.jar(x, 256, 0.9, c); else oval(x, 246, 14, 12, c); } person('farmer', 186, 246, { face: 1, lean: 0.2, h1: [28, -56], breath: br(now) }); act(B, s, now); }); },
    night: (v, now, p, B, s) => { P.roof(v, now, { time: 'night' }); lens(v, 1, () => { S.above(190, 238, p.li, now); act(B, s, now); }); },
    /** 山沟里放羊的、烧炭的 */
    hill: (v, now, p, B, s) => { G.hills(v, now, { time: 'day', dry: 0.35, village: 0 }); lens(v, 0.7, () => A.hillcity(330, 150, 0.3, now, { temple: 1 })); lens(v, 1, () => { person('farmer', 96, 250, { face: 1, h1: [16, -50], breath: br(now) }); S.staff(112, 250, 84, 1); for (const [x, y] of [[140, 252], [166, 260], [64, 262], [36, 252]]) S.sheep(x, y, 1, now + x, '#f2ead9', x > 100 ? -1 : 1, 0.8); poly([[236, 256], [250, 216], [280, 202], [312, 216], [328, 256]], '#5a4a40'); poly([[290, 256], [284, 204], [312, 216], [328, 256]], '#463a34'); for (let n = 0; n < 5; n++) oval(256 + n * 15, 240 - (n % 2) * 14, 4, 3, '#ff9f4a'); plume(282, 200, 0.8, now, '110,100,104'); person('worker2', 218, 256, { face: 1, lean: 0.24, h1: [30, -44], h2: [24, -40], breath: br(now, 2) }); limb([[242, 194], [252, 250]], '#8a5a34', 3); }); },
    /** 五个大臣，两个祭司，九个利未人；last 名单上最后一个 */
    road: (v, now, p, B, s) => { P.road(v, now, { time: 'day', dry: 0.3, village: 1 }); lens(v, 1, () => { if (!B.p.last) { const x0 = 330 + s * 7; ['offic', 'courtier', 'courtier2', 'offic', 'courtier', 'priest1', 'priest2', 'levite', 'levite2', 'levite', 'levite2', 'levite', 'levite2', 'levite', 'levite2', 'tob'].forEach((w, n) => { const x = x0 - n * 24 - (n > 4 ? 10 : 0) - (n > 6 ? 10 : 0); person(w, x, 246 + (n % 2) * 7, { k: 0.86, face: 1, step: now * 5 + n, breath: 0 }); if (w === 'tob') wrapbook(x - 13, 192 + (n % 2) * 7, 0.74, 0.16); }); } else { for (let n = 0; n < 4; n++) { const x = 214 + n * 40 + s * 11; person(n % 2 ? 'levite' : 'levite2', x, 248 + (n % 2) * 6, { face: 1, step: now * 5 + n, breath: 0 }); } act(B, s, now); } }); },
    /** 过河，书顶在头上 */
    ford: (v, now, p, B, s) => { G.hills(v, now, { time: 'day', dry: 0.2, village: 0 }); lens(v, 1, () => { box(-1600, 212, 3600, 900, '#6fa8bc'); for (const [w, x] of [['levite', 268], ['priest1', 322]]) person(w, x + s * 4, 262, { face: 1, step: now * 3 + x, h1: [16, -66], breath: 0 }); const x = 158 + s * 6; person('tob', x, 266, { face: 1, step: now * 3, h1: [19, -108], h2: [-17, -106], breath: 0 }); wrapbook(x + 1, 146, 1, Math.PI / 2 + Math.sin(now * 3) * 0.04); box(-1600, 236, 3600, 900, '#5f9ab0'); for (let n = 0; n < 26; n++) { const u = m1(n / 26 + now * 0.05), X = -60 + u * 520; limb([[X, 222 + (n % 7) * 10], [X + 20, 222 + (n % 7) * 10]], 'rgba(230,246,250,.7)', 1.8); } for (const X of [x, 268 + s * 4, 322 + s * 4]) for (let n = 0; n < 3; n++) limb([[X - 16 - n * 6, 238 + n * 4], [X + 12, 238 + n * 4]], 'rgba(240,250,252,.8)', 1.8); }); },
    /** 大臣来了，把鸡藏进篮子 */
    street: (v, now, p, B, s) => { G.street(v, now, { time: 'day' }); lens(v, 1, () => { act(B, s, now); const u = ramp(s, 3.4, 5.4); flatbasketB(224, 256); hen(lerp(262, 224, u), 254 - Math.sin(u * Math.PI) * 26, 1.1, now * 2, '#c9824a', -1); hen(310 + Math.sin(now * 5) * 5, 262, 1.1, now * 3, '#e6d3b0', 1); hen(286 - s * 3, 250, 1, now * 3, '#8a4a34', -1); person('child', 344, 252, { k: 0.66, face: -1, lean: 0.3, h1: [24, -40], step: now * 7, breath: 0 }); poly([[200, 256], [206, 234], [246, 234], [252, 256]], '#a87a3c'); for (const y of [241, 248]) limb([[204, y], [249, y]], '#7d5528', 1.8); }); function flatbasketB(x, y) { oval(x, y - 22, 22, 5, '#7d5528'); } },
    /** 城门口：祭司念，百姓听。ring 围了三层；hens 篮子里的鸡；own 押外衣的人今天披着自己的 */
    gate: (v, now, p, B, s) => { const q = B.p; G.gate(v, now, { time: q.time ?? 'day' }); lens(v, 1, () => { const t = G.tone(q.time ?? 'day'), n0 = q.ring ? 9 : 5; for (let r = 0; r < (q.ring ? 3 : 2); r++) for (let n = 0; n < n0; n++) { const x = 158 - n * 23 - r * 11; if (q.ring && r === 2 && Math.abs(x - 82) < 14) continue; mini(x, 240 + r * 7, 1.5, n * 3 + r + 1, { face: 1, t }); } for (let n = 0; n < (q.ring ? 4 : 2); n++) mini(292 + n * 24, 244 + (n % 2) * 6, 1.5, n * 3 + 2, { face: -1, t }); if (q.pace) { const u = s / 3, m = m1(u / 2) * 2, x = m < 1 ? 60 + m * 190 : 250 - (m - 1) * 190, f = m < 1 ? 1 : -1; person('lender', x, 256, { face: f, step: now * 5, h1: [16, -56], breath: 0 }); coat(x + 16 * f, 200, 0.9, now); } if (q.own) { person('poorman', 82, 250, { face: 1, breath: br(now) }); poly([[68, 166], [94, 166], [100, 226], [62, 226]], t('#7d6a8a')); poly([[68, 166], [78, 166], [74, 226], [62, 226]], t('#61516c')); limb([[62, 220], [100, 220]], t('#d9c49a'), 2.6); } act(B, s, now); if (q.hens) { for (const x of [104, 150]) { poly([[x - 18, 260], [x - 14, 240], [x + 14, 240], [x + 18, 260]], '#a87a3c'); limb([[x - 16, 249], [x + 16, 249]], '#7d5528', 1.8); hen(x + 2, 246 - Math.max(0, Math.sin(now * 4 + x)) * 5, 1, now * 2, x > 120 ? '#c9824a' : '#e6d3b0'); box(x - 15, 241, 30, 8, '#a87a3c', 1); } } if (q.breeze) for (let n = 0; n < 6; n++) { const u = m1(now * 0.3 + n / 6), X = -20 + u * 260; limb([[X, 150 + n * 15], [X + 18, 148 + n * 15], [X + 34, 151 + n * 15]], `rgba(255,255,255,${0.6 * Math.sin(Math.PI * u)})`, 2); } }); },
    /** 从高处看：一卷书走遍各城，到过的城亮起来 */
    round: (v, now, p, B, s) => { const u = B.p.count ? 1 : ramp(s, 0.4, 9) * p.u, N = TOWNS.length - 1; S.wash(['#a8b080', '#93a06c']); lens(v, 1, () => { for (let n = 0; n < 26; n++) oval(-60 + RN[n] * 520, 20 + RN[n + 30] * 260, 30, 9, 'rgba(90,110,60,.22)'); const w = u * N, i = Math.min(N - 1, Math.floor(w)), f = w - i; for (let n = 0; n < N; n++) { const a = TOWNS[n], b = TOWNS[n + 1]; for (let q = 1; q < 9; q++) oval(lerp(a[0], b[0], q / 9), lerp(a[1], b[1], q / 9) + Math.sin(q) * 3, 2, 1.6, n + q / 9 < w ? '#fbf0cc' : 'rgba(110,96,60,.4)'); } TOWNS.forEach(([x, y], n) => { const on = cl((w - n) * 3 + (n === 0 ? 1 : 0)); if (on > 0.05) glow(x, y - 8, 34, 0.5 * on * (B.p.count ? 0.6 + 0.4 * Math.sin(now * 2 + n) : 1), '255,240,190'); for (const [d, e, k] of [[-13, 0, 0.42], [0, -5, 0.5], [13, 1, 0.42]]) G.block(x + d, y + e, k, {}); }); if (!B.p.count) { const x = lerp(TOWNS[i][0], TOWNS[i + 1][0], f), y = lerp(TOWNS[i][1], TOWNS[i + 1][1], f); for (let n = 3; n >= 0; n--) mini(x - n * 8, y + 12 + (n % 2) * 3, 0.42, n * 3 + 1, { face: TOWNS[i + 1][0] > TOWNS[i][0] ? 1 : -1, walk: now * 5 }); wrapbook(x, y - 28, 0.5, 0.2 + Math.sin(now * 3) * 0.05); } }); },
    /** 没有外衣的夜里 */
    cold: (v, now, p, B, s) => { const u = ramp(s, 1.4, 4); G.cottage(v, now, { time: 'night', lamp: 0, fire: 0 }); lens(v, 1, () => { box(104, 96, 38, 34, '#1c2a5e', 2); limb([[123, 96], [123, 130]], '#2a2228', 3); poly([[104, 130], [142, 130], [300, 256], [120, 256]], 'rgba(150,170,230,.16)'); glow(204, 214, 170, 0.5, '150,170,230'); box(120, 238, 160, 8, '#8a6a44', 3); G.lying('poorman', 142, 226, { face: 1, breath: br(now) }); const w = Math.sin(now * 9) * 0.7 * u; limb([[190 + w, 220], [206 + w, 232], [222 + w, 222]], '#94603d', 5); fade(1 - u, () => { poly([[150, 214], [226, 210], [232, 238], [146, 240]], '#7d6a8a'); limb([[148, 234], [231, 232]], '#d9c49a', 2.6); }); for (let n = 0; n < 6; n++) { const q = m1(now * 0.22 + n / 6), X = 60 + q * 260; limb([[X, 160 + n * 9], [X + 16, 158 + n * 9], [X + 30, 161 + n * 9]], `rgba(190,210,240,${0.5 * u * Math.sin(Math.PI * q)})`, 1.8); } }); },
    /** 太阳剩一条边，他敲门 */
    door: (v, now, p, B, s) => { const t = G.tone('dusk'), u = p.u; sky('dusk', v, now, { sun: [66, 176, 20], hills: null }); lens(v, 0.8, () => { box(-1600, 194, 3600, 900, t('#9a8a5a')); for (let n = 0; n < 5; n++) G.block(20 + n * 40, 206, 0.8, { t }); }); lens(v, 1, () => { box(-1600, 236, 3600, 900, t('#c2a171')); box(226, 96, 230, 144, t('#d2b182')); box(216, 88, 250, 11, t('#8f6a42'), 2); box(242, 140, 52, 100, u > 0.02 ? G.blend('#4a352c', '#ffcf82', u) : t('#4a352c'), 1); if (u > 0.02) glow(268, 190, 80, 0.4 * u); box(242, 140, 52 * (1 - 0.8 * u), 100, t('#6d3f27'), 1); if (u < 0.1) { const k = s > 3.4 ? Math.max(0, Math.sin(now * 8)) * 3 : 0; for (let n = 0; n < 2; n++) if (k > 1) limb([[232 - n * 7, 176 - n * 3], [228 - n * 7, 170 - n * 5]], '#ffe6b0', 2); } act(B, s, now); }); },
    peace: (v, now, p, B, s) => { sky('day', v, now, { sun: null, hills: ['#a9b596', '#8c9f78'], y: 176 }); lens(v, 1, () => { box(-1600, 190, 3600, 900, '#9cab6a'); S.above(200, 200, p.li, now); A.hillcity(200, 208, 0.7, now, { temple: 1 }); S.wheat(110, 300, 250, 24, now); for (const f of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 8; n++) S.soldier(200 + f * (150 + n * 13 + r * 5 + ramp(s, 3, 8) * 26), 236 + r * 9, 1.05, f < 0 ? '#8a5a6a' : '#5f7590', '#3a2a22'); }); },
    /** 非利士人牵着驴，规规矩矩排队 */
    tribute: (v, now, p, B, s) => { G.gate(v, now, { time: 'day' }); lens(v, 1, () => { person('kguard', 292, 246, { face: -1, h1: [18, -58], breath: br(now) }); P.spear(274, 246, 112); for (let n = 0; n < 3; n++) { const x = 212 - n * 92 + Math.min(s, 6) * 4; S.donkey(x - 44, 256, 1.05, now, { load: 1, go: s < 6 ? 1 : 0 }); person('philman', x, 254, { face: 1, step: s < 6 ? now * 4 + n : null, lean: 0.08, h1: [16, -46], breath: 0 }); box(x - 58, 206, 24, 13, '#7a4a2f', 2); for (let q = 0; q < 3; q++) oval(x - 53 + q * 7, 205, 4.6, 3, '#dfe3e6'); } }); },
    /** 羊多得数不完 */
    flock: (v, now, p, B, s) => { G.hills(v, now, { time: 'day', dry: 0.3, village: 0 }); lens(v, 0.8, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 24; n++) oval(-50 + n * 21 + (r % 2) * 9 + s * 3, 200 + r * 9 + Math.sin(now * 3 + n + r) * 0.8, 7, 4.8, (n + r) % 3 ? '#f2ead9' : '#8a6a54'); }); lens(v, 1, () => { box(300, 130, 700, 120, '#d8c196'); G.merlons(300, 1000, 131, 1.1, '#d8c196'); for (let n = 0; n < 9; n++) { const x = m1(n / 9 + s * 0.02) * 360 - 60; if (n % 2) goat(x, 254 + (n % 3) * 6, 1, now); else S.sheep(x, 254 + (n % 3) * 6, 1.1, now + n, '#f2ead9', 1); } person('arab', 66, 250, { face: 1, h1: [20, -60], breath: br(now) }); S.staff(86, 250, 90, 1); const u = ramp(s, 3, 6); person('kguard', 306, 252, { face: -1, lean: -0.16 * u, nod: 0.24 * u, h1: [lerp(30, 14, u), lerp(-70, -44, u)], breath: br(now) }); }); },
    site: (v, now, p, B, s) => { const u = ramp(s, 0.4, 7) * p.u; G.hills(v, now, { time: 'day', dry: 0.2, village: 0 }); lens(v, 1, () => { const top = lerp(206, 112, u); box(196, top, 170, 240 - top, '#d8c196'); for (let y = 226, r = 0; y > top; y -= 16, r++) for (let n = 0; n < 6; n++) box(199 + n * 28 + (r % 2) * 6, y, 24, 12, '#c4a97c', 2); if (u > 0.9) G.merlons(196, 366, top + 1, 1, '#d8c196'); box(262, 180, 40, 60, '#4a352c', 2); for (const x of [214, 346]) limb([[x, 240], [x, 80]], '#8a6442', 4); for (const y of [140, 190]) box(204, y, 152, 5, '#a8794c', 1); for (let n = 0; n < 4; n++) { const x = m1(n / 4 + s * 0.05) * 250 + 10; mini(x, 256, 1.5, n * 3 + 1, { face: 1, walk: now * 5, load: 1 }); } person('jehoshaphat', 90, 250, { face: 1, h1: [32, -74], breath: br(now) }); }); },
    /** 五队人；左边三队是犹大，右边两队是便雅悯 */
    muster: (v, now, p, B, s) => { sky('day', v, now, { sun: [330, 26, 14], hills: ['#a9b596', '#8c9f78'], y: 98 }); lens(v, 1, () => { box(-1600, 94, 3600, 1200, '#bfae78'); [[14, 0], [88, 0], [162, 0], [250, 1], [324, 1]].forEach(([x, k], i) => { const a = ramp(s, 0.3 + i * 0.9, 1.3 + i * 0.9); fade(a, () => { for (let r = 0; r < 11; r++) for (let n = 0; n < 5; n++) S.soldier(x + n * 13, 122 + r * 14, 0.56 + r * 0.05, k ? '#7f8f5a' : '#4f6a86', '#3a2a22'); S.banner(x + 26, 122, 34, k ? '#e0b060' : '#3f6f9f', now + i); }); }); }); },
    /** 五个领兵的，有一个是自愿的 */
    one: (v, now, p, B, s) => { G.hills(v, now, { time: 'dawn', dry: 0.3, village: 0 }); lens(v, 1, () => { S.above(200, 250, p.li * ramp(s, 1, 3), now); [['judahman', 84], ['foreman', 142], ['israelman', 200], ['farmer', 258], ['man2', 316]].forEach(([w, x], i) => { const m = i === 2; person(w, x + (m ? ramp(s, 1.4, 3) * 6 : 0), m ? 256 : 246, { k: m ? 1.04 : 0.94, face: 1, nod: m ? -0.14 : 0, h1: m ? [24, -72] : [18, -58], breath: br(now, i) }); if (!m) P.spear(x + 17, 246, 108); }); }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
