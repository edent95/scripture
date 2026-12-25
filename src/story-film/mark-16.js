// 《马可福音》第 16 章，「讲成故事」：三个女人抱着香料去墓地，问谁来滚石头；石头开了，里面空了。后半（9–20 节）照多数抄本平实收尾，最后跟着彼得走上路。
// 墓里那位穿白袍的年轻人只画成偏白的光，耶稣是暖金色的光。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';
import { GOSPEL_FOLK, HILL, HOUSE, JORDAN, LAKE, LIGHT, SUPPER, TOMB, VAULT, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const wrap = (n, m) => ((n % m) + m) % m;
const V = (from, c, d, s, more = {}) => ({ ...GOSPEL_FOLK[from] ?? ACTS_FOLK[from] ?? FOLK[from], top: c, cloth: c, shade: d, sash: s, ...more });
/** 本章的配角：mary2 另一个马利亚、salome 撒罗米（和第 15 章同一个样子）、seller 卖香料的人、w1 w2 往乡下去的两个人、sick 病人 */
const MORE = {
  mary2: { ...FOLK.woman, top: '#5f8f7a', cloth: '#5f8f7a', shade: '#46705e', sash: '#e9dcc0', wrap: '#c9dfd2', band: '#46705e', skin: '#a26a44' }, salome: { ...FOLK.woman, top: '#8f5f8a', cloth: '#8f5f8a', shade: '#6e466a', wrap: '#e0cbe0', band: '#6e466a', hair: '#8a8078' },
  seller: V('taxman', '#8a5a3a', '#69422a', '#f0c46a', { turban: '#e6d3a0' }), w1: V('brother', '#7a8a5a', '#5d6b43', '#d9b060'), w2: V('taxman', '#a8705a', '#825241', '#e9dcc0'), sick: V('paralytic', '#cdbf9f', '#a89a7b', '#8a7a60'),
};
const cam = (cx, cy, z) => ({ cx, cy, z });
const START = {
  stall: { ...cam(180, 140, 1.05) }, far: { ...cam(230, 130, 1.1) }, way: { ...cam(200, 130, 1) }, way2: { ...cam(190, 150, 1.6) }, way3: { ...cam(200, 190, 1.8) }, shut: { ...cam(220, 130, 1.2) }, roll: { ...cam(270, 150, 1.1), open: 1 }, garden: { ...cam(200, 130, 0.95), x: 20 }, door: { ...cam(240, 150, 1.4), in: 0 },
  vault: { ...cam(200, 140, 1), back: 0, br: 0.9 }, night: { ...cam(200, 140, 1.2) }, lake: { ...cam(180, 140, 1.05), a: 0 }, run: { ...cam(200, 140, 1.1), x: 220, drop: 0 }, hush: { ...cam(200, 140, 1.3) }, book: { ...cam(200, 130, 1), add: 0 }, book2: { ...cam(200, 140, 1.25), add: 0 },
  seen: { ...cam(180, 140, 1.1), a: 0 }, follow: { ...cam(200, 140, 1.2) }, room: { ...cam(200, 140, 1), x: 30, tell: 0, off: 0 }, two: { ...cam(200, 140, 1.1), a: 0 }, sup: { ...cam(200, 150, 1), a: 0, nod: 0, br: 1 },
  river: { ...cam(180, 140, 1.1), dip: 0 }, heal: { ...cam(200, 150, 1.3), up: 0 }, sky: { ...cam(200, 130, 1), up: 0 }, out: { ...cam(150, 140, 1.1), go: 0 }, city: { ...cam(200, 140, 1.1) }, last: { ...cam(200, 140, 1.15) },
};
export const BEATS = chain(START, [
  ['三个女人就去买了香料', 'stall', 8, cam(190, 150, 1.35)],
  ['一直站在远处看着', 'far', 7, cam(250, 134, 1.3)],
  ['下葬得大概很匆忙', 'stall', 6, cam(214, 184, 2.6)],
  ['抱着罐子出了城', 'way', 7, cam(190, 140, 1.15)],
  ['有人说出了三个人都在想的事', 'way2', 6, cam(186, 146, 1.9)],
  ['谁来替我们把墓门口', 'shut', 6, cam(256, 150, 1.6)],
  ['前天傍晚，她亲眼看着', 'roll', 8, { ...cam(290, 160, 1.4), open: 0 }],
  ['可是谁也没有停下来', 'way3', 6, cam(200, 206, 2.2)],
  ['已经滚开了', 'garden', 8, { ...cam(220, 140, 1.15), x: 96 }],
  ['弯下腰，走了进去', 'door', 7, { ...cam(250, 160, 1.8), in: 1 }],
  ['坐着一个年轻人', 'vault', 7, { ...cam(200, 150, 1.1), back: 1 }],
  ['你们找的是那位', 'vault', 7, { ...cam(280, 140, 1.5), back: 0.6 }],
  ['他已经复活了，不在这里', 'vault', 7, { ...cam(210, 130, 1.25), br: 1.4 }],
  ['石台是空的', 'vault', 7, { ...cam(200, 180, 2.3), br: 1 }],
  ['告诉他的门徒和彼得', 'vault', 6, { ...cam(70, 146, 2), back: 0.2 }],
  ['就是那一夜说了三次', 'night', 7, cam(214, 170, 1.8)],
  ['他要比你们先到加利利去', 'lake', 9, { ...cam(200, 130, 1.1), a: 1 }],
  ['一只罐子掉在路上', 'run', 7, { ...cam(136, 172, 1.35), x: 90, drop: 1 }],
  ['什么也没有对任何人说', 'hush', 7, cam(196, 150, 1.9)],
  ['写到这一句就停了', 'book', 7, cam(200, 150, 1.35)],
  ['一般认为是后来加上去的', 'book2', 7, { ...cam(224, 158, 1.15), add: 1 }],
  ['他先让抹大拉的马利亚看见他', 'seen', 8, { ...cam(150, 150, 1.6), a: 1 }],
  ['从那以后，她一直跟着他', 'follow', 7, cam(200, 146, 1.5)],
  ['她去找那些跟过他的人', 'room', 7, { ...cam(200, 150, 1.2), x: 92 }],
  ['他活着，她说', 'room', 6, { ...cam(120, 146, 1.9), tell: 1 }],
  ['没有人信她。', 'room', 6, { ...cam(190, 150, 1.45), tell: 0.2, off: 1 }],
  ['后来有两个人往乡下去', 'two', 8, { ...cam(200, 150, 1.4), a: 1 }],
  ['桌边空着一个位子', 'sup', 8, { ...cam(240, 156, 1.3), a: 1 }],
  ['他责备他们不信', 'sup', 7, { ...cam(180, 176, 1.9), nod: 1 }],
  ['你们到全世界去', 'sup', 7, { ...cam(200, 150, 1.25), nod: 0, br: 1.4 }],
  ['相信并且受洗的人必定得救', 'river', 8, { ...cam(210, 160, 1.5), dip: 1 }],
  ['他们把手按在病人身上', 'heal', 8, { ...cam(200, 160, 1.6), up: 1 }],
  ['就被接到天上', 'sky', 8, { ...cam(210, 90, 1.05), up: 1 }],
  ['十一个人站起来', 'out', 6, { ...cam(110, 150, 1.4), go: 1 }],
  ['走到哪里，就讲到哪里', 'city', 8, cam(210, 150, 1.4)],
  ['路边有一只鸡叫了', 'last', 11, cam(200, 150, 1.4)],
]);

const sets = (K) => {
  const S = bibleStage(K, { ...ACTS_FOLK, ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, jar, wash, oil } = S, { A, jesus, angel, tone, rooster, cup } = X, { crowd, loaf } = A, { g } = K, R = LIGHT.rim;
  const lit = (r = 0.5, c = R) => ({ rim: r, rimC: c }), br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.7, go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const spice = (x, y, k = 1, c = '#c98a5a') => put(x, y, k, () => { poly([[-8, -4], [-10, -14], [-5, -21], [5, -21], [10, -14], [8, -4], [5, 0], [-5, 0]], c); limb([[-6, -22], [6, -22]], '#f0d9a0', 3); limb([[-9, -12], [9, -12]], '#8a4f3a', 1.8); });
  /** 抱着罐子的女人 */
  const bearer = (w, x, y, now, o = {}, c = '#c98a5a') => { const f = o.face ?? 1; person(w, x, y, { h1: [17, -56], h2: [13, -50], ...o }); if (c) { spice(x + f * 18, y - 48, 0.9, c); limb([[x + f * 11, y - 47], [x + f * 21, y - 47]], '#a8714a', 5); } };
  /** 往前走的路：树和草往后退 */
  const walkway = (v, now, time, mv, tomb = 0) => { const m = now * mv; X.road(v, now, { time, city: 0 }); lens(v, 0.7, () => { for (let n = 0; n < 7; n++) X.olive(wrap(n * 230 - m * 0.7, 1610) - 600, 226, 0.95, now, time); }); lens(v, 1, () => { box(-1600, 234, 3600, 34, tone('#dcc294', time)); for (let n = 0; n < 30; n++) { const x = wrap(RN[n] * 1300 - m, 1300) - 500; oval(x, 240 + RN[n + 40] * 24, 5 + RN[n + 9] * 6, 1.8, tone('#c4a878', time)); limb([[x + 30, 280], [x + 33, 268]], tone('#8f9450', time), 2.2); if (n % 3 === 0) oval(x + 34, 267, 2.4, 2.4, tone('#f3e6c0', time)); } }); };
  const trio = (now, x, y, st, o = {}) => { bearer('salome', x - 74, y - 2, now, { face: 1, step: st && st + 2, breath: br(now, 2), ...o }, '#8f6a9a'); bearer('mary2', x - 38, y, now, { face: 1, step: st && st + 1, breath: br(now, 1), ...o }, '#7a9a8a'); bearer('magdalene', x, y + 2, now, { face: 1, step: st, breath: br(now), ...o }); };
  const way = (z) => ({ p, now }) => { const v = S.cam(p, now); walkway(v, now, 'dawn', 30); lens(v, 1, () => { const say = z === 2; bearer('salome', 130, 250, now, { face: 1, step: now * 4.2 + 2 }, '#8f6a9a'); bearer('mary2', 180, 252, now, { face: say ? -1 * 0 + 1 : 1, step: now * 4.2 + 1, nod: say ? -0.05 : 0 }, '#7a9a8a'); bearer('magdalene', 232, 254, now, { face: 1, step: now * 4.2, nod: say ? 0.14 : 0 }); }); };
  const stall = ({ p, now }) => { const v = S.cam(p, now); A.street(v, now, { time: 'dusk', lit: 0.9 }); lens(v, 1, () => { limb([[196, 250], [196, 104]], '#6b4a32', 4); limb([[300, 250], [300, 104]], '#6b4a32', 4); person('seller', 262, 244, { face: -1, breath: br(now, 3), h1: [30, -62] }); poly([[184, 100], [312, 100], [322, 122], [174, 122]], '#a8503f'); for (let n = 0; n < 4; n++) poly([[184 + n * 34, 100], [201 + n * 34, 100], [193 + n * 37, 122], [174 + n * 37, 122]], '#e6cfa0'); box(190, 206, 118, 8, '#8a6442', 2); box(196, 212, 106, 38, '#6f4c34'); for (const [x, c] of [[204, '#c98a5a'], [252, '#8f6a9a'], [276, '#7a9a8a'], [296, '#b8a05a']]) spice(x, 206, 0.95, c); for (let n = 0; n < 7; n++) { const u = 228 + (n % 4) * 4 - Math.floor(n / 4) * 0; oval(u, 204 - Math.floor(n / 4) * 3, 3.4, 2.4, n % 2 ? '#e0a860' : '#c98444'); } oil(290, 172, 0.9, now, 1); limb([[290, 122], [290, 166]], '#5a4030', 1.2); person('salome', 86, 248, { face: 1, breath: br(now, 2) }); person('mary2', 120, 250, { face: 1, breath: br(now, 1) }); person('magdalene', 164, 252, { face: 1, breath: br(now), h1: [34, -58] }); }); };
  const seated = (now, off, tell) => { const Q = [['john', 206, 0.35], ['andrew', 252, 0.5], ['james', 296, 0.4], ['peter', 344, 0.6]]; for (const [w, x, n] of Q) person(w, x, 244, { face: off > 0.5 && w !== 'john' ? 1 : -1, sit: 1, seat: 12, legs: 'cross', nod: n * (1 - 0.7 * tell) + 0.1 * off, lean: 0.12, breath: Math.abs(Math.sin(now * 1.8 + x)) * 1.2, h1: w === 'andrew' || w === 'peter' ? [16, -50] : undefined }); };
  /** 摊开的书卷：下半截空着；add 1 后面又接上一张 */
  const book = ({ p, now }) => { const v = S.cam(p, now); wash(['#2a1f2c', '#4a3434', '#6a4a3a'], -120, 260); lens(v, 1, () => { box(-1600, 236, 3600, 900, '#5a3a2a'); box(-1600, 232, 3600, 6, '#8a5f42'); for (let n = 0; n < 30; n++) limb([[-600 + n * 60, 252 + (n % 3) * 14], [-560 + n * 60, 252 + (n % 3) * 14]], 'rgba(40,20,20,.3)', 2); glow(330, 150, 220, 0.5); const a = p.add, W0 = 74; const sheet = (x, w, c, lines, seed) => { box(x, 78, w, 150, c, 2); for (let k = 0; k < 2; k++) for (let n = 0; n < 11; n++) { if (n >= lines - k * 5 && k === 1) continue; if (n >= lines + 4) continue; let u = x + 10 + k * (w / 2); const end = x + (k + 1) * (w / 2) - 6; for (let q = 0; u < end - 4; q++) { const l = 4 + RN[(n * 17 + q * 5 + k * 41 + seed) % 590] * 9; limb([[u, 92 + n * 11], [Math.min(end, u + l), 92 + n * 11 + (q % 2) * 0.6]], 'rgba(74,44,34,.72)', 2.2); u += l + 5; } } };
    sheet(60, 176, '#ecdcb4', 9, 3); if (a > 0.02) put(lerp(320, 0, a), 0, 1, () => { sheet(238, 130, '#f6ecd0', 11, 90); for (let n = 0; n < 10; n++) limb([[232, 86 + n * 15], [243, 92 + n * 15]], '#a8503f', 2); }); for (const x of [56, lerp(238, 372, a)]) { box(x - 5, 66, 10, 174, '#8a5a34', 3); oval(x, 64, 7, 6, '#b98a5a'); oval(x, 242, 7, 6, '#b98a5a'); } oil(lerp(300, 398, a), 238, 1.7, now, 1); }); };
  const supper = ({ p, now }) => { const v = S.cam(p, now); X.supper(v, now, { bread: 1, cup: 1, guests: () => { if (p.a > 0.02) jesus(SUPPER.x, SUPPER.seat, now, { h: 90, a: p.a, bright: p.br }); const who = ['simonz', 'thaddaeus', 'philipg', 'andrew', 'john', 'peter', 'james', null, 'thomas', 'levi', 'bartholomew', 'jamesalph'], xs = [22, 50, 78, 106, 134, 162, 238, 268, 298, 326, 354, 382]; for (const n of [0, 11, 1, 10, 2, 9, 3, 8, 4, 5, 6]) person(who[n], xs[n], SUPPER.seat, { face: n < 6 ? 1 : -1, sit: 1, seat: 12, legs: 'cross', nod: (0.35 + (n % 3) * 0.08) * p.nod, breath: br(now, n), ...lit(n > 3 && n < 9 ? 0.35 * p.a : 0) }); } }); };
  const vault = ({ p, now }) => { const v = S.cam(p, now); X.vault(v, now, { glow: 0.8, linen: 1 }); lens(v, 1, () => { const b = p.back; angel(312, 243, now, { h: 82, bright: p.br }); const C = '220,230,255'; person('salome', 4 - 18 * b, 244, { face: 1, lean: -0.12 * b, h1: [13, -64], breath: br(now, 2), ...lit(0.3, C) }); person('mary2', 40 - 18 * b, 246, { face: 1, lean: -0.14 * b, h1: b > 0.4 ? [18, -76] : [14, -56], breath: br(now, 1), ...lit(0.35, C) }); person('magdalene', 92 - 24 * b, 248, { face: 1, lean: -0.12 * b, h1: b > 0.4 ? [24, -78] : [15, -58], h2: b > 0.4 ? [20, -70] : [12, -54], breath: br(now), ...lit(0.5, C) }); }); };
  return {
    stall, way: way(1), way2: way(2), way3: way(3), vault, book, book2: book, sup: supper,
    far: ({ p, now }) => { const v = S.cam(p, now); X.skull(v, now, { posts: 1, crowd: 5, dark: 0.7 }); lens(v, 1, () => { for (const [w, x, n] of [['salome', 236, 2], ['mary2', 272, 1], ['magdalene', 312, 0]]) person(w, x, 248 + (n === 0 ? 2 : 0), { face: -1, breath: br(now, n), h1: n ? undefined : [13, -64], h2: n ? undefined : [11, -60] }); }); A.dim(0.18, '10,9,26'); },
    shut: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'night', open: 0 }); lens(v, 1, () => glow(262, 190, 90, 0.16, '190,206,255')); },
    roll: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'dusk', open: p.open }); lens(v, 1, () => { const sx = TOMB.door + 92 * p.open; person('arimathea', sx + 66, 246, { face: -1, lean: 0.5, step: p.open > 0.03 && p.open < 0.97 ? now * 4 : null, h1: [30, -62], h2: [28, -52] }); person('magdalene', 150, 250, { face: 1, breath: br(now), h1: [13, -64], h2: [11, -60] }); }); },
    garden: ({ p, now, B }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'dawn', open: 1, glow: 0.25 }); lens(v, 1, () => trio(now, p.x + 30, 250, go(p, B, 'x', now), { nod: -0.08 })); },
    door: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'dawn', open: 1, glow: 0.35 }); lens(v, 1, () => { const u = p.in, m = u > 0.03 && u < 0.97; bearer('salome', 128, 250, now, { face: 1, breath: br(now, 2) }, '#8f6a9a'); bearer('mary2', 166, 251, now, { face: 1, breath: br(now, 1) }, '#7a9a8a'); bearer('magdalene', lerp(200, 244, u), lerp(252, 244, u), now, { face: 1, lean: 0.4 * u, step: m ? now * 5 : null }); }); },
    night: ({ p, now }) => { const v = S.cam(p, now); X.house(v, now, { time: 'night', lit: 0.5 }); lens(v, 1, () => { person('peter', 214, 244, { face: 1, sit: 1, seat: 12, lean: 0.3, nod: 0.6, breath: Math.sin(now * 1.1) * 1.4, h1: [20, -38], h2: [18, -34] }); }); },
    lake: ({ p, now }) => { const v = S.cam(p, now); X.lake(v, now, { time: 'dawn' }); lens(v, 1, () => { jesus(196, LAKE.floor, now, { a: p.a, bright: 1.1 }); X.netHeap(120, 258, 1, 'dawn'); X.basket(66, 256, 0.9, { time: 'dawn' }); }); },
    run: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'dawn', open: 1, glow: 0.35 }); lens(v, 1, () => { const x = p.x, d = p.drop, o = { face: -1, step: now * 9.5, lean: 0.26 }; bearer('salome', x - 62, 246, now, o, '#8f6a9a'); bearer('mary2', x + 58, 247, now, { ...o, step: now * 9.5 + 1 }, null); bearer('magdalene', x, 251, now, { ...o, step: now * 9.5 + 2 }); const q = cl(d * 2.2 - 0.5); if (q > 0.02) { put(lerp(180, 206, q), lerp(206, 262, q * q), 1, () => spice(0, 0, 0.95, '#7a9a8a'), 1.7 * q); if (q > 0.95) for (let n = 0; n < 7; n++) oval(224 + n * 5, 262 + (n % 3) * 2, 3, 2, '#c98444'); } }); },
    hush: ({ p, now }) => { const v = S.cam(p, now); A.street(v, now, { time: 'day' }); lens(v, 0.86, () => crowd(-120, 340, 228, 12, now, { k: 1.4, seed: 8, spread: 6 })); lens(v, 1, () => { person('salome', 158, 250, { face: 1, nod: 0.24, breath: Math.sin(now * 4) * 0.9, h1: [15, -58] }); person('magdalene', 198, 252, { face: 1, nod: 0.16, breath: Math.sin(now * 4 + 1) * 0.9, h1: [15, -80], h2: [12, -60] }); person('mary2', 240, 250, { face: -1, nod: 0.24, breath: Math.sin(now * 4 + 2) * 0.9, h1: [14, -60], h2: [12, -56] }); }); },
    seen: ({ p, now }) => { const v = S.cam(p, now); X.tomb(v, now, { time: 'dawn', open: 1, glow: 0.15 }); lens(v, 1, () => { jesus(118, 246, now, { a: p.a, bright: 1.25 }); person('magdalene', 188, 250, { face: -1, breath: br(now), h1: [lerp(13, 28, p.a), -64], h2: [12, -60], ...lit(0.8 * p.a) }); }); },
    follow: ({ p, now }) => { const v = S.cam(p, now); walkway(v, now, 'day', 30); lens(v, 1, () => { person('john', 104, 250, { face: 1, step: now * 4.2 + 2 }); person('magdalene', 172, 252, { face: 1, step: now * 4.2, ...lit(0.5) }); jesus(244, 252, now, { lean: 0.18 }); }); },
    room: ({ p, now, B }) => { const v = S.cam(p, now); X.house(v, now, { time: 'day' }); lens(v, 1, () => { seated(now, p.off, p.tell); const t = p.tell; person('magdalene', p.x, 246, { face: 1, step: go(p, B, 'x', now), lean: 0.1 * t, nod: 0.3 * p.off, breath: br(now), h1: t > 0.4 ? [32, -74 + Math.sin(now * 3) * 3] : undefined, h2: t > 0.4 ? [26, -58] : undefined, ...lit(0.25) }); }); },
    two: ({ p, now }) => { const v = S.cam(p, now); walkway(v, now, 'dusk', 22); lens(v, 1, () => { person('w1', 150, 250, { face: 1, step: now * 3.6, ...lit(0.3 * p.a) }); person('w2', 194, 252, { face: 1, step: now * 3.6 + 1.4, ...lit(0.5 * p.a) }); jesus(250, 252, now, { a: p.a, bright: 0.62, h: 98, lean: 0.12 }); }); },
    river: ({ p, now }) => { const v = S.cam(p, now); X.jordan(v, now, { crowd: 10, wade: () => { const d = p.dip; person('peter', 172, JORDAN.bed, { face: 1, lean: 0.1, h1: [36, -66], h2: [32, -58], breath: br(now) }); person('w1', 222, JORDAN.bed + 16 * Math.sin(Math.PI * cl(d)), { face: -1, nod: 0.3, h1: [12, -60], h2: [10, -56] }); if (d > 0.2) for (let n = 0; n < 7; n++) { const q = wrap(now * 0.7 + n * 0.14, 1); oval(214 + n * 3, 166 + q * 54, 1.4, 2.6, `rgba(226,244,250,${0.9 * (1 - q)})`); } } }); },
    heal: ({ p, now }) => { const v = S.cam(p, now); X.house(v, now, { time: 'day' }); lens(v, 1, () => { const u = p.up, x = 226; X.couch(226, 248, 110); person('sick', x, 246, { face: -1, sit: 1, seat: 24, nod: lerp(0.6, 0, u), lean: lerp(0.4, 0.02, u), breath: br(now) }); person('john', 158, 248, { face: 1, lean: 0.24, h1: [38, -74], h2: [34, -66], breath: br(now, 1), ...lit(0.3) }); glow(200, 176, 60, 0.55 * u, '255,226,150'); }); },
    sky: ({ p, now }) => { const v = S.cam(p, now); X.hillside(v, now, { time: 'day', crowd: 0, lake: 0 }); const y = lerp(HILL.y(200) + 2, -20, p.up); S.lens(v, 1, () => { S.above(200, 60, 0.75 * p.up, now); jesus(200, y, now, { bright: 1.4 }); }); },
    out: ({ p, now }) => { const v = S.cam(p, now); X.house(v, now, { time: 'day' }); lens(v, 1, () => { glow(HOUSE.door, 180, 150, 0.35 * p.go, '255,244,206'); const who = ['peter', 'andrew', 'james', 'john', 'thomas', 'levi', 'bartholomew', 'philipg', 'jamesalph', 'thaddaeus', 'simonz']; for (let n = 10; n >= 0; n--) { const x = 150 + n * 27 - 104 * p.go, m = p.go > 0.03 && p.go < 0.985; person(who[n], x, 246 + (n % 2) * 3, { face: -1, step: m ? now * 5 + n * 1.3 : null, breath: br(now, n), ...lit(n < 3 ? 0.3 : 0, '255,240,200') }); } }); },
    city: ({ p, now }) => { const v = S.cam(p, now); A.city(v, now, { time: 'day' }); lens(v, 0.86, () => crowd(-60, 170, 230, 9, now, { k: 1.5, seed: 31, spread: 6, face: 1 })); lens(v, 1, () => { person('man2', 112, 250, { face: 1, breath: br(now, 1) }); person('woman2', 150, 252, { face: 1, breath: br(now, 2) }); person('child', 180, 254, { k: 0.66, face: 1, nod: -0.1 }); jesus(292, 249, now, { bright: 0.5, a: 0.6 }); person('andrew', 268, 251, { face: -1, breath: br(now, 3), ...lit(0.5) }); person('peter', 230, 252, { face: -1, h1: [30, -74 + Math.sin(now * 2.2) * 5], breath: br(now), ...lit(0.5) }); }); },
    last: ({ s, p, now, B }) => { const v = S.cam(p, now); X.road(v, now, { time: 'dawn', city: 0 }); lens(v, 1, () => { box(240, 208, 1700, 34, tone('#b9a184', 'dawn')); box(232, 200, 1700, 10, tone('#d8c3a0', 'dawn'), 2); for (let r = 0; r < 2; r++) for (let n = 0; n < 30; n++) limb([[250 + n * 40 + (r % 2) * 20, 212 + r * 14], [250 + n * 40 + (r % 2) * 20, 225 + r * 14]], 'rgba(80,54,46,.2)', 1.4); const c = s > 0.8 && s < 4.2 ? 0.75 + 0.25 * Math.sin(now * 6) : 0; rooster(276, 200, 1.25, now, c); const w = cl(s - 5, 0, 5.6), mv = s > 5 && s < 10.6; person('peter', 160 + w * 36, 254, { face: 1, step: mv ? now * 4.2 : null, nod: s < 5 ? 0.12 : 0, breath: br(now) }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
