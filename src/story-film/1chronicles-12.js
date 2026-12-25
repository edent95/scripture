// 《历代志上》第 12 章，「讲成故事」的写法：一批一批的人来投奔大卫。便雅悯的弓箭手射两箭给守门的看；十一个湿透的人过了涨水的约旦河；大卫一个人走下坡，不知道来的人安的什么心，把两只空手摊开；最后全国的人在希伯仑坐在一张席子上吃了三天。
// 大卫作王以前没有冠冕。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const PHIL = { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' };
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK, phil: PHIL, phil3: { ...PHIL, skin: '#9a623f', hair: '#2a1c1a' },
  ben1: C(FOLK.brother, '#6f7a3f', '#565f2f', { gown: 0, sash: '#e0b060', beard: '#2a1c1a', hair: '#2a1c1a' }), ben2: C(FOLK.brother, '#8c5a3c', '#6d442c', { gown: 0, sash: '#d8c9a8' }), ben3: C(FOLK.servant, '#a8893f', '#80682d', { sash: '#5a3a2a' }),
  guard: C(FOLK.servant, '#7a5a3f', '#5d432e', { sash: '#b8433a', turban: '#c9b48a', beard: '#2a1c1a' }), guard2: C(FOLK.servant, '#5f7f4a', '#486238', { sash: '#d8c9a8' }),
  gad1: C(FOLK.brother, '#5f6a6e', '#495256', { gown: 0, hair: '#17131a', beard: '#17131a', sash: '#a8743f' }), gad2: C(FOLK.brother, '#7a6650', '#5e4e3c', { gown: 0, sash: '#4a3a30' }), gad3: C(FOLK.servant, '#8a7a66', '#6b5e4d', { hair: '#2a1c1a', sash: '#5a3a2a' }), gadcloak: C(FOLK.servant, '#c9973f', '#a37628', { gown: 1, hair: '#2a1c1a', sash: '#a8432f' }),
  amasai: C(FOLK.man, '#a5583c', '#80422c', { hair: '#5a4636', beard: '#5a4636', sash: '#e6d3a0', turban: '#e6d3a0' }), jud1: C(FOLK.brother, '#8f3f3a', '#6f2e2c', { gown: 0, sash: '#e0b860', beard: '#33221c' }), jud2: C(FOLK.man2, '#7f8f9a', '#64727c', { gown: 0 }),
  lord1: C(FOLK.man, '#2f7a74', '#225c58', { sash: '#e0a040', turban: '#c9954a', skin: '#a0653f' }), lord2: C(FOLK.man, '#8a4f6a', '#6a3a50', { sash: '#e0a040', turban: '#c9954a', skin: '#9a623f' }),
  man1: C(FOLK.brother, '#4f7a72', '#3b5e58', { gown: 0, sash: '#e0b060' }), man2x: C(FOLK.brother, '#a9813c', '#85632b', { gown: 0, sash: '#5a3a2a', beard: '#2f1d18' }), man3: C(FOLK.man2, '#6a7f9c', '#50627b', { gown: 0, sash: '#e0c890' }),
  iss1: C(FOLK.elder, '#7a6f8a', '#5d546c', { sash: '#e0dccb' }), iss2: C(FOLK.elder, '#6f7f5a', '#566345', { hair: '#6a5a4c', beard: '#6a5a4c' }),
};
const BASE = { ziklag: { shot: 0, open: 0 }, river: {}, fort: { night: 0 }, meet: { down: 0, night: 0 }, road: {}, tents: { n: 6 }, hebron: { go: 1 }, top: {}, feast: { night: 0 }, train: {} };
const ARCH = { a: { w: 'ben1', x: 156, y: 248, f: 1, hold: 'bow', h1: [16, -56] }, b: { w: 'ben2', x: 108, y: 244, f: 1, hold: 'bow', h1: [16, -56] }, c: { w: 'ben3', x: 68, y: 250, f: 1, hold: 'bow', h1: [16, -56] } };
const BAND = { m: { w: 'amasai', x: 292, y: 250, f: -1, hold: 'spear', h1: [18, -58] }, j: { w: 'jud1', x: 330, y: 246, f: -1, hold: 'spear', h1: [18, -58] }, b: { w: 'ben1', x: 366, y: 250, f: -1, hold: 'spear', h1: [18, -58] }, e: { w: 'jud2', x: 400, y: 246, f: -1, hold: 'spear', h1: [18, -58] } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['有一天，城外来了一群背弓的人', 'ziklag', 7, { cx: 200, cy: 148, z: 1.05, cast: { ...ARCH, g: { w: 'guard', x: 268, y: 242, f: -1 } } }],
  ['他们是便雅悯人', 'ziklag', 6, { cx: 236, cy: 156, z: 1.8, cast: { g: { h1: [14, -46], h2: [-8, -50], blade: 1 }, a: { x: 192, t: 2 } } }],
  ['领头的没有辩解', 'ziklag', 9, { cx: 184, cy: 156, z: 1.25, shot: 1, cast: { a: { x: 116, f: 1, draw: 1, h1: [30, -72], h2: [-2, -74], hold: undefined }, b: { x: 62 }, c: { x: 26 }, g: { x: 322, blade: 0, h1: undefined, h2: undefined } } }],
  ['大卫叫人开门', 'ziklag', 7, { cx: 224, cy: 152, z: 1.3, shot: 2, open: 1, cast: { a: { x: 168, draw: 0, hold: 'bow', h1: [16, -56], h2: undefined }, d: { w: 'david', x: 226, from: 250, y: 240, f: -1, t: 3, h1: [24, -60] }, g: { x: 330, y: 246 } } }],
  ['更早的时候，大卫躲在', 'river', 7, { cx: 200, cy: 132, z: 0.85 }],
  ['河东边迦得支派的十一个人', 'river', 8, { cx: 206, cy: 168, z: 1.45, cast: {} }],
  ['书上说，他们「最小的一个', 'fort', 9, { cx: 176, cy: 160, z: 1.4, cast: { d: { w: 'david', x: 122, from: 80, y: 246, f: 1, t: 2, h1: [32, -72], h2: [28, -64] }, g3: { w: 'gadcloak', x: 176, y: 248, f: -1, k: 0.92, nod: 0.16, h1: [10, -58], h2: [6, -52], shake: 1 }, g1: { w: 'gad1', x: 226, y: 250, f: -1, h1: [8, -56], h2: [4, -50], shake: 1 }, g2: { w: 'gad2', x: 262, y: 246, f: -1, h1: [8, -56], h2: [4, -50], shake: 1 } } }],
  ['那时候他没有国，也没有粮', 'fort', 6, { cx: 142, cy: 142, z: 2.2, cast: { d: { h1: undefined, h2: undefined, nod: 0.14 } } }],
  ['又有一队人往山寨来', 'meet', 7, { cx: 180, cy: 134, z: 0.82, cast: { s: { w: 'guard', x: 66, y: 166, f: 1, h1: [32, -84] }, d: { w: 'david', x: 24, y: 166, f: 1 }, m: { ...BAND.m, x: 300, from: 470 }, j: { ...BAND.j, x: 338, from: 508 }, b: { ...BAND.b, x: 374, from: 544 }, e: { ...BAND.e, x: 408, from: 580 } } }],
  ['大卫的人叫他别出去', 'meet', 6, { cx: 50, cy: 112, z: 1.9, cast: { s: { x: 72, f: -1, h1: [26, -58], h2: [22, -50] }, g: { w: 'guard2', x: -14, y: 166, f: 1, h1: [26, -56] } } }],
  ['大卫还是出去了', 'meet', 9, { cx: 170, cy: 146, z: 1, cast: { d: { x: 232, y: 250, slope: 1, t: 8, pace: 6.5 }, s: { x: 52, y: 166, h1: undefined, h2: undefined, f: 1 }, g: { x: 10 } } }],
  ['他们都带着矛', 'meet', 6, { cx: 328, cy: 128, z: 1.8 }],
  ['他把两只手摊开', 'meet', 7, { cx: 240, cy: 168, z: 2, cast: { d: { h1: [28, -58], h2: [-24, -58] } } }],
  ['一根矛放倒在地上', 'meet', 8, { cx: 260, cy: 164, z: 1.45, down: 1, cast: { m: { hold: undefined, h1: [22, -24], h2: [16, -20], lean: 0.5, x: 288 } } }],
  ['「大卫啊，我们是你的人', 'meet', 7, { cx: 266, cy: 156, z: 1.6, down: 1, cast: { m: { x: 284, lean: 0, h1: [26, -84], h2: [-20, -80], nod: -0.12 } } }],
  ['大卫问的是，你们是不是', 'meet', 7, { cx: 270, cy: 146, z: 1.05, down: 2, cast: { d: { h1: undefined, h2: undefined }, m: { h1: undefined, h2: undefined, nod: 0 }, j: { hold: undefined, h1: undefined }, b: { hold: undefined, h1: undefined }, e: { hold: undefined, h1: undefined } } }],
  ['他走上前去', 'meet', 9, { cx: 262, cy: 170, z: 2, down: 2, cast: { d: { x: 250, t: 1.6, h1: [22, -72], h2: [20, -60] }, m: { x: 280, t: 1.6, h1: [22, -74], h2: [18, -62] } } }],
  ['后来非利士人去打扫罗', 'road', 7, { cx: 214, cy: 148, z: 1.05, cast: { l1: { w: 'lord1', x: 262, y: 246, f: -1, h1: [34, -66] }, l2: { w: 'lord2', x: 304, y: 242, f: -1 }, p: { w: 'phil', x: 344, y: 246, f: -1, hold: 'spear', h1: [18, -56] }, d: { w: 'david', x: 150, y: 248, f: 1 } } }],
  ['往回走的路上', 'road', 8, { cx: 170, cy: 150, z: 1.15, cast: { l1: null, l2: null, p: null, d: { w: 'david', x: 126, from: 170, y: 248, f: 1, t: 1 }, a: { w: 'man1', x: 190, from: 420, y: 250, f: -1, t: 6, pace: 11, h1: [24, -78] }, b: { w: 'man2x', x: 228, from: 470, y: 244, f: -1, t: 6, pace: 11 }, c: { w: 'man3', x: 264, from: 520, y: 250, f: -1, t: 6, pace: 11 }, e: { w: 'ben3', x: 302, from: 565, y: 246, f: -1, t: 6, pace: 11 } } }, true],
  ['慢慢地，坡上搭满了', 'tents', 9, { cx: 200, cy: 140, z: 0.85, n: 40, cast: { d: { w: 'david', x: 90, y: 262, f: 1 } } }],
  ['扫罗就死在非利士人', 'hebron', 7, { cx: 190, cy: 136, z: 0.75 }],
  ['书上一队一队地记', 'hebron', 7, { cx: 120, cy: 200, z: 1.5 }],
  ['以萨迦支派来了两百个头领', 'hebron', 8, { cx: 172, cy: 156, z: 1.5, go: 0, cast: { a: { w: 'iss1', x: 140, from: 60, y: 250, f: 1, t: 6, pace: 6, h1: [22, -66], nod: -0.2 }, b: { w: 'iss2', x: 180, from: 100, y: 246, f: 1, t: 6, pace: 6, h1: [16, -48] } } }],
  ['又有便雅悯人，来了三千', 'hebron', 8, { cx: 220, cy: 154, z: 1.35, go: 0, cast: { a: { w: 'ben1', x: 196, from: 90, y: 250, f: 1, t: 6, h1: [16, -56], hold: 'bow' }, b: { w: 'ben2', x: 154, from: 48, y: 246, f: 1, t: 6, h1: [16, -56], hold: 'bow' }, g: { w: 'guard', x: 286, y: 244, f: -1, h1: [30, -50] } } }, true],
  ['大卫站在城门上看', 'top', 9, { cx: 210, cy: 128, z: 1.15, cast: { d: { w: 'davidking', x: 282, y: 262, f: -1, h1: [20, -50] } } }],
  ['他们「和大卫一起', 'feast', 7, { cx: 200, cy: 146, z: 0.88 }],
  ['近的远的都来了', 'train', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['便雅悯的弓箭手和犹大人', 'feast', 7, { cx: 118, cy: 188, z: 2.3 }],
  ['大卫坐在他们中间', 'feast', 6, { cx: 206, cy: 176, z: 1.7 }],
  ['「以色列人正在欢乐', 'feast', 9, { cx: 200, cy: 146, z: 0.9, night: 1 }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, soldier, blaze, sky, ridge, tent } = S;
  const md = (x) => ((x % 1) + 1) % 1;
  const COATS = ['#a8543a', '#5f8fae', '#c9a46a', '#7f8f5a', '#8a6a86', '#d8c9a8', '#4f7a72', '#b98a4a'], SKINS = ['#a26a44', '#94603d', '#b57c55'];
  /** 远处的一个人：一小块袍子加一个头；up 举着手 */
  const tiny = (x, y, k, n = 0, up = 0) => { const c = COATS[n % 8]; poly([[x - 3 * k, y - 14 * k], [x + 3 * k, y - 14 * k], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); if (up) for (const e of [-1, 1]) limb([[x + e * 3 * k, y - 13 * k], [x + e * 6 * k, y - (17 + 3 * up) * k]], c, 1.8 * k); oval(x, y - 17.4 * k, 3 * k, 3.4 * k, SKINS[n % 3]); oval(x - 0.8 * k, y - 18.8 * k, 2.9 * k, 2.4 * k, n % 2 ? '#2a1c1a' : '#d9cdb0'); };
  /** 一片人：几排，从 x0 到 x1；bob 跟着音乐动，up 举手 */
  const crowd = (x0, x1, y, k, now, { rows = 2, gap = 15, bob = 0, up = 0, slope = 0 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * gap * 0.5, n = r * 5; x < x1; x += gap, n++) { const q = RN[(n * 7 + r) % 400]; tiny(x + q * 5, y - r * 8 * k + q * 3 - (x - x0) * slope - bob * Math.abs(Math.sin(now * 5 + q * 6)) * 4, k * (0.92 + q * 0.16), n * 3 + r, up && q > 0.4 ? up * (0.6 + 0.4 * Math.sin(now * 5 + n)) : 0); } };
  /** 一排排小兵，从 x0 往右 n 列 */
  const troop = (x0, y, n, cols, now, { rows = 3, k = 1.45, go = 0, gap = 15 } = {}) => { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) soldier(x0 + i * gap + (r % 2) * 7, y + r * 8 - (go ? Math.abs(Math.sin(now * 5 + i * 1.3 + r)) * 1.7 : 0), k + r * 0.1, cols[(i + r) % cols.length], SKN[(i * 2 + r) % 3]); };
  const SKN = ['#a26a44', '#94603d', '#8f5a3a'];
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  const sword = (x, y, rot, h = 44) => put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); }, rot);
  const skin = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -13); g.bezierCurveTo(-6, -8, -15 * full - 2, -4, -12 * full - 1, 8); g.bezierCurveTo(-8, 17, 8, 17, 12 * full + 1, 8); g.bezierCurveTo(15 * full + 2, -4, 6, -8, 3, -13); g.closePath(); g.fillStyle = '#8a5636'; g.fill(); limb([[-4, -12], [4, -12]], '#e8cf9a', 2.4); limb([[-6 * full, 2], [-5 * full, 9]], '#b47c54', 2); });
  const flower = (x, y, k = 1) => put(x, y, k, () => { limb([[0, 8], [0, -4]], '#5f8a4a', 1.8); for (let n = 0; n < 5; n++) oval(Math.cos(n * 1.257) * 4, -6 + Math.sin(n * 1.257) * 4, 3, 3, '#c9445a'); oval(0, -6, 2.2, 2.2, '#f0c46a'); });
  /** 手里的东西，画在每个人后面；(x, y) 手，f 朝向，k 大小，(X, Y) 脚 */
  const heldBy = (now) => (id, x, y, f, k, c, X, Y) => { const h = c.hold; if (!h) return;
    if (h === 'spear') { limb([[x, y + 58 * k], [x, y - 56 * k]], '#8a5a34', 3.2 * k); poly([[x - 5 * k, y - 54 * k], [x, y - 74 * k], [x + 5 * k, y - 54 * k]], '#dfe5e8'); }
    if (h === 'staff') limb([[x, Y - 2], [x, y - 30 * k]], '#8a5a34', 3); if (h === 'goad') limb([[x - f * 6, y + 12], [x + f * 34, y - 34]], '#8a5a34', 3);
    if (h === 'bow') S.heldBow(x, y, 74 * k, f < 0 ? 1 : 0); if (h === 'sword') sword(x, y, f * 0.7); if (h === 'swordlow') sword(x, y, f * 2.5);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.8 * k, 1, f * 0.12); if (h === 'rolled') G.scroll(x, y + 1, 0.8 * k, 0, 0.5);
    if (h === 'skin') skin(x, y + 6, k); if (h === 'flower') flower(x, y - 3, 1.2);
    if (h === 'loaf') { oval(x + f * 3, y - 4, 10 * k, 5.4 * k, '#c98a45'); oval(x + f * 2, y - 5.6, 8 * k, 3.6 * k, '#e6b066'); }
    if (h === 'cake') { oval(x + f * 3, y - 4, 7 * k, 4 * k, '#8a4a5a'); for (const u of [-3, 1, 4]) oval(x + f * 3 + u, y - 5, 1.4, 1.2, '#4a2338'); }
    if (h === 'cord') { limb([[x, y], [x + f * 5, y + 14], [x + f * 2, y + 30]], '#e9d9a8', 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + f * 2, y + 3, 5 + n * 1.6, 8 + n, 0.3, 0, 6.28); g.strokeStyle = '#d9c68e'; g.lineWidth = 2; g.stroke(); } }
    if (h === 'lyre') lyre(X + f * 21 * k, Y - 44 * k, 0.9 * k, now, 0, f * 0.12); if (h === 'babe') { oval(x - f * 4, y - 3, 14, 8, '#efe5cf', -0.3 * f); oval(x + f * 7, y - 9, 6, 6.4, '#b57c55'); oval(x + f * 6, y - 13, 5, 3, '#2a1a18'); }
    if (h === 'comb') { box(x - 2, y - 9, 5, 12, '#e9dcc0', 1); for (let n = 0; n < 4; n++) limb([[x + f * 3, y - 8 + n * 3], [x + f * 8, y - 8 + n * 3]], '#e9dcc0', 1.4); }
    if (h === 'jar') S.jar(x + f * 4, y + 14, 0.6 * k); };
  const slopeY = (x) => (x < 40 ? 166 : x < 200 ? lerp(166, 250, (x - 40) / 160) : 250);
  const extra = (now, s) => { const f0 = heldBy(now); return (id, x, y, f, k, c, X, Y) => { if (c.blade) { limb([[X - f * 16, Y - 56], [X + f * 6, Y - 20]], '#5a3626', 6); limb([[X - f * 16, Y - 56], [X - f * 22, Y - 66]], '#e0a040', 4); }
    if (c.draw) { if (s < 2.1) S.heldBow(x, y, 74, f < 0 ? 1 : 0); else { const r = s < 4 ? s - 1.7 : s - 4, pull = ramp(r, 0.4, 1.8) * (r < 2.2 ? 1 : 0); S.heldBow(x, y, 78, 0); limb([[x - f * 8, y - 36], [x - f * (8 + 22 * pull), y], [x - f * 8, y + 36]], '#f0e2c0', 1.4); if (r < 2.2) { limb([[x - f * (8 + 22 * pull), y], [x + f * 18, y]], '#c9a26a', 2.4); poly([[x + f * 16, y - 3], [x + f * 25, y], [x + f * 16, y + 3]], '#dfe5e8'); } } }
    f0(id, x, y, f, k, c, X, Y); }; };
  const all = (B, s, now, o = {}) => G.players(B.p, s, now, { after: extra(now, s), ...o });
  return paint({
    ziklag({ s, now, p, B }) { // 门外一根木桩；shot 1 两箭
      const v = cam(p, now); G.gate(v, now, { time: 'day' });
      lens(v, 1, () => { if (p.open < 0.98) { const w = 38 * (1 - p.open); box(194, 142, w, 96, '#6e4632'); box(270 - w, 142, w, 96, '#6e4632'); for (const y of [160, 210]) { box(194, y, w, 5, '#4a2e22'); box(270 - w, y, w, 5, '#4a2e22'); } }
        const post = 258, st = B.p.shot; limb([[post, 256], [post, 158]], '#7a5236', 11); limb([[post - 3, 250], [post - 3, 164]], '#94694a', 2); const hit = (x0, y0, r) => { const u = ramp(r, 2.2, 2.55); if (u <= 0) return; const x = lerp(x0, post - 16, u); limb([[x - 14, y0], [x + 11, y0]], '#c9a26a', 2.4); for (const e of [-1, 1]) limb([[x - 15, y0 + e * 4], [x - 9, y0]], '#e9dcc0', 2.2); };
        if (st === 1) { hit(160, 172, s - 1.7); if (s > 4) hit(160, 182, s - 4); } if (st === 2) { hit(0, 172, 9); hit(0, 182, 9); }
        if (st === 1 && s >= 4) { // 换左手：整个人转个架势，弓换到另一只手
          const P = { ...B.p, cast: { ...B.p.cast, a: { ...B.p.cast.a, h2: [-2, -72], h1: [32, -64] } } }; G.players(P, s, now, { after: extra(now, s) }); } else all(B, s, now); });
    },
    river({ s, now, p, B }) { // 涨了水的约旦河：他们一个拉着一个，从右岸往左走
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 120, 16], hills: ['#a8909a', '#8c7f7c'], y: 176 });
      lens(v, 1, () => { poly([[-1600, 196], [1900, 190], [1900, 330], [-1600, 330]], '#8f9a72'); for (let n = 0; n < 30; n++) { const x = -420 + n * 40 + RN[n] * 16; S.bush(x, 200 - RN[n + 20] * 4, 0.7 + RN[n + 50] * 0.5, n % 2 ? '#6f8a5a' : '#7f9a66'); }
        box(-1600, 206, 3600, 900, '#5f8f9f'); const wave = (y0, y1, c, m) => { for (let n = 0; n < m; n++) { const x = -420 + md(RN[n + m] + now * (0.05 + RN[n] * 0.03)) * 1300, y = y0 + RN[n + 90] * (y1 - y0); limb([[x, y], [x + 16, y - 2], [x + 34, y]], c, 2); } }; wave(208, 236, '#8fc0c8', 34);
        const cols = ['gad3', 'gad1', 'gad2'], x0 = lerp(20, 4, ramp(s, 0, 8)); for (let i = 0; i < 11; i++) { const x = x0 + i * 36, y = 262 + (i % 2) * 5 + Math.sin(now * 1.6 + i) * 2; person(cols[i % 3], x, y, { k: 0.86, face: -1, lean: 0.14, h1: [20, -58 + Math.sin(now * 2 + i) * 3], h2: [-20, -56], step: now * 2 + i }); }
        g.beginPath(); g.moveTo(-1600, 238); for (let x = -420; x < 900; x += 20) g.lineTo(x, 236 + Math.sin(x * 0.06 + now * 2.2) * 2.6); g.lineTo(1900, 238); g.lineTo(1900, 1200); g.lineTo(-1600, 1200); g.closePath(); g.fillStyle = '#4f7f92'; g.fill(); wave(244, 300, '#7fb0bc', 40); for (let n = 0; n < 5; n++) { const x = md(RN[n + 7] - now * -0.06) * 700 - 150; limb([[x, 262 + n * 9], [x + 30, 258 + n * 9]], '#6b4a38', 5); } });
    },
    fort({ s, now, p, B }) { // 山寨里：石墙、火、晾着的东西
      const v = cam(p, now); sky('dawn', v, now, { sun: [330, 118, 16], hills: ['#a8909a', '#8c7f7c'], y: 190 }); lens(v, 1, () => { box(-1600, 238, 3600, 1100, '#b89a78'); for (let r = 0; r < 5; r++) for (let n = -16; n < 26; n++) { const x = n * 32 + (r % 2) * 14; if (x > 236 && r > 2 && x < 420) continue; box(x, 214 - r * 20, 30, 18, (n * 3 + r) % 4 ? '#a88f78' : '#97806a', 5); } S.rock(-20, 246, 2, '#a08a76', '#806c5c'); oval(230, 256, 74, 8, 'rgba(70,90,100,.3)'); blaze(302, 252, 20, 34, now);
        const q = B.p.cast, sh = {}; for (const i in q) { const c = q[i]; sh[i] = c?.shake ? { ...c, x: c.x + Math.sin(now * 26 + c.x) * 0.7 } : c; } G.players({ ...B.p, cast: sh }, s, now, { after: (id, x, y, f, k, c, X, Y) => { if (c.shake) for (let n = 0; n < 3; n++) { const u = md(now * 0.7 + n / 3 + X * 0.01); oval(X - 12 + n * 11, Y - 56 + u * 54, 1.6, 2.8, '#bfe0e8'); } } }); });
    },
    meet({ s, now, p, B }) { // 左边坡上的山寨，坡底下来的人
      const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 15], hills: ['#b9ab84', '#a39670'], y: 200 });
      lens(v, 1, () => { box(-1600, 236, 3600, 1100, '#c4a878'); poly([[-1600, 160], [44, 160], [120, 196], [206, 240], [300, 252], [-1600, 1100]], '#ad8f68'); poly([[-1600, 160], [44, 160], [60, 168], [-1600, 172]], '#c9ab80'); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) box(-200 + n * 30 - r * 3 + (r % 2) * 12, 142 - r * 19, 28, 18, (n + r) % 3 ? '#b0977c' : '#9d866d', 4); for (const [x, y, k] of [[100, 208, 0.6], [150, 238, 0.7], [20, 200, 0.7], [390, 262, 0.7]]) S.rock(x, y, k, '#a08a70', '#806c56'); for (let n = 0; n < 20; n++) { const x = 210 + RN[n] * 500, y = 246 + RN[n + 30] * 40; limb([[x, y], [x + 1, y - 7]], '#8a9a5a', 1.8); }
        for (let i = 0; i < 15; i++) { const x = 430 + i * 15 + (B.beat, 0), y = 238 + (i % 3) * 6; limb([[x + 5, y], [x + 5, y - 48]], '#8a5a34', 1.6); tiny(x, y, 2.1, i); }
        const dn = B.p.down; if (dn) { const u = dn === 1 ? ramp(s, 0.6, 2) : 1; if (u > 0.98) limb([[214, 262], [330, 266]], '#8a5a34', 3.4), poly([[216, 258], [196, 261], [216, 266]], '#dfe5e8'); else put(276, 256, 1, () => { limb([[0, 0], [0, -110]], '#8a5a34', 3.4); poly([[-5, -108], [0, -128], [5, -108]], '#dfe5e8'); }, -1.5 * u); if (dn === 2) for (const [x, w] of [[330, 268], [372, 262], [410, 270]]) { limb([[x - 40, w], [x + 50, w + 2]], '#8a5a34', 3.2); poly([[x - 38, w - 4], [x - 56, w], [x - 38, w + 4]], '#dfe5e8'); } }
        const P = {}; for (const i in B.p.cast) { const c = B.p.cast[i]; if (c?.slope) { const pr = c.from ?? 24, u = ramp(s, 0, c.t ?? 8), x = lerp(pr, c.x, u); P[i] = { ...c, x, from: undefined, y: slopeY(x), fromY: undefined, go: u < 1 ? 1 : 0, slope: 0 }; } else P[i] = c; }
        G.players({ ...B.p, cast: P }, s, now, { after: extra(now, s) }); });
    },
    road({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0, dry: 0.5 }); lens(v, 1, () => { box(-1600, 252, 3600, 24, 'rgba(230,205,150,.5)'); if (B.p.cast.l1) troop(330, 224, 12, ['#5f7590', '#56698a', '#6a7f98'], now); else S.dust(300, now, 0.16); all(B, s, now); }); },
    tents({ s, now, p, B }) { // 一顶一顶，搭满了坡
      const v = cam(p, now), t = G.tone('night'); sky('night', v, now, { sun: [320, 28, 11], hills: ['#28305a', '#20274b'], y: 160 }); lens(v, 1, () => { poly([[-1600, 300], [-100, 220], [120, 160], [330, 150], [1900, 120], [1900, 1100], [-1600, 1100]], '#2c3158'); const N = Math.floor(lerp(B.p.n > 10 ? 5 : 3, B.p.n, ramp(s, 0.4, 7.5))); const L = []; for (let n = 0; n < 40; n++) { const r = n % 5, x = -130 + ((n * 137) % 640), y = 186 + r * 17 + RN[n] * 6; L.push([x, y, n]); } L.filter((a) => a[2] < N).sort((a, b) => a[1] - b[1]).forEach(([x, y, n]) => tent(x, y, 0.3 + (y - 180) * 0.0022, n % 3 === 0 ? 1 : 0, n % 2 ? '#6a6488' : '#7a6a7e', n % 2 ? '#534e70' : '#5e5066')); for (const [x, y] of [[10, 226], [180, 214], [290, 240], [380, 204]]) blaze(x, y, 9, 16, now + x); box(-1600, 258, 3600, 1000, '#232850'); all(B, s, now); });
    },
    hebron({ s, now, p, B }) { const v = cam(p, now); G.gate(v, now, { time: 'day' }); lens(v, 1, () => { if (B.p.go) for (let r = 0; r < 4; r++) for (let i = 0; i < 30; i++) { const x = -420 + i * 21 + r * 9 + md(now * 0.35) * 21; if (x > 200) continue; const y = 246 + r * 10, h = Math.abs(Math.sin(now * 5 + i + r)) * 1.6; limb([[x + 5, y - h], [x + 5, y - 50 - h]], '#8a5a34', 1.6); tiny(x, y - h, 2.2, i * 3 + r); } else for (let i = 0; i < 26; i++) { const x = -300 + i * 15; if (x > 60) break; tiny(x, 244 + (i % 3) * 6, 2.2, i); } if (B.p.go) for (const [x, c] of [[-80, '#a8543a'], [40, '#4f7a72'], [150, '#c9a03f']]) S.banner(x, 246, 78, c, now, 1); all(B, s, now); }); },
    top({ s, now, p, B }) { // 从城门顶上看出去：路上的人和尘土连到天边
      const v = cam(p, now); sky('noon', v, now, { sun: [80, 40, 15], hills: ['#b7a680', '#a3926c'], y: 150 }); lens(v, 1, () => { box(-1600, 158, 3600, 1100, '#c9b07c'); poly([[96, 158], [110, 158], [250, 330], [-60, 330]], '#dcc697'); for (let r = 0; r < 15; r++) { const u = r / 14, y = lerp(162, 262, u * u), k = lerp(0.32, 1.7, u * u), w = lerp(6, 120, u * u), m = 5; for (let i = 0; i < m; i++) tiny(lerp(104, 84, u) - w * 0.5 + (i / (m - 1)) * w + RN[r * 5 + i] * 4, y - Math.abs(Math.sin(now * 5 + i + r)) * k, k, r + i * 3); } for (let n = 0; n < 9; n++) { const u = md(now * 0.05 + n / 9); oval(104 + Math.sin(n * 2) * 60 * (0.3 + u), 160 - u * 26, 24 + u * 40, 6 + u * 12, `rgba(236,214,164,${0.4 * (1 - u)})`); }
        all(B, s, now); box(180, 216, 1800, 900, '#d3b586'); for (let x = 180; x < 900; x += 30) box(x, 200, 18, 18, '#d3b586', 1); box(180, 218, 1800, 5, '#b3946a'); for (let n = 0; n < 24; n++) box(190 + RN[n] * 300, 232 + RN[n + 40] * 60, 24, 3, 'rgba(96,68,42,.25)', 1); });
    },
    feast({ s, now, p, B }) { const nt = B.p.night, v = cam(p, now); G.hills(v, now, { time: nt ? 'night' : 'dusk', village: 1 }); lens(v, 1, () => { for (let i = 0; i < 20; i++) tiny(-300 + i * 44, 232 + (i % 2) * 4, 1.9, i, nt ? Math.max(0, Math.sin(now * 4 + i)) : 0); for (const x of [-120, 330, 560]) blaze(x, 238, 20, 36, now + x); limb([[262, 250], [262, 150]], '#6e4632', 7); limb([[262, 160], [276, 160]], '#6e4632', 5); limb([[274, 160], [274, 172]], '#c9a26a', 2); put(274, 176, 1, () => { limb([[0, 0], [0, 46]], '#5a3626', 7); limb([[-7, 0], [7, 0]], '#e0a040', 3.6); limb([[0, 0], [0, -8]], '#5a3626', 4); });
      const seat = (w, x, y, f, h1, h2, nod = 0) => person(w, x, y, { sit: 1, seat: 14, legs: 'cross', face: f, h1, h2, nod, breath: Math.sin(now * 1.8 + x) }); const b = Math.sin(now * 2);
      seat('davidking', 206, 252, -1, [28, -52 + b * 3], [18, -40]); seat('jud1', 92, 252, 1, [30, -40], [22, -34], 0.1); seat('ben1', 148, 252, -1, [30, -40], [22, -34], 0.1); seat('amasai', 40, 254, 1, [26, -46 - b * 4], [16, -34]); seat('man1', 326, 254, -1, [26, -44 + b * 4], [16, -34]);
      poly([[20, 256], [350, 256], [376, 282], [-6, 282]], nt ? '#6a3f52' : '#a8543a'); limb([[16, 262], [356, 262]], '#e0b060', 2); for (const [x, w, c, d] of [[70, 9, '#c98a45', '#e6b066'], [182, 9, '#c98a45', '#e6b066'], [240, 9, '#c98a45', '#e6b066'], [300, 9, '#c98a45', '#e6b066']]) { oval(x, 268, w + 5, 4, '#8a5a34'); oval(x, 265, w, 4.4, c); oval(x - 1, 264, w - 2, 3, d); } S.jar(214, 278, 0.5); S.jar(20, 278, 0.5); for (const e of [-1, 1]) { oval(120 + e * (3 + b), 214, 8, 5, '#c98a45'); oval(120 + e * (3 + b), 212.6, 6, 3, '#e6b066'); }
      seat('ben3', -26, 296, 1, [24, -40 + b * 2]); seat('iss2', 372, 300, -1, [24, -44 - b * 3]); if (nt) glow(200, 250, 190, 0.35, '255,180,100'); }); },
    train({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 1 }); lens(v, 1, () => { const X = lerp(0, 90, ramp(s, 0, 8)); S.dust(140, now, 0.18); S.camel(X - 130, 250, 1, now, { face: 1, load: 1, go: 1 }); S.donkey(X - 14, 252, 1, now, { face: 1, load: 1, go: 1 }); S.camel(X + 90, 248, 1.02, now + 1, { face: 1, load: 1, go: 1, c: '#b98a55', d: '#98703f' }); S.donkey(X + 200, 252, 1.05, now + 2, { face: 1, load: 1, go: 1, c: '#8a7060' }); person('man2x', X + 40, 262, { face: 1, step: now * 5, h1: [18, -56] }); person('jud2', X + 250, 258, { face: 1, step: now * 5 + 1, h1: [20, -50] }); person('man3', X - 70, 262, { face: 1, step: now * 5 + 2, h1: [16, -50] }); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
