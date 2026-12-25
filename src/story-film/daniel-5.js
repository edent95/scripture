// 《但以理书》第 5 章，「讲成故事」的写法：一千个客人的宴席，墙上写下来的光，一个不要礼物的老人，和一个早就知道的王。
// 布景在 babylon-stage.js。p 里的 cx、cy、z 是镜头；m 是正在演哪一段，w: [从, 到] 是墙上的字写了多少，g 是客人（0 在喝、1 不动、2 走了），都直接换。写字的手只画成一道光，笔画不是可认的字。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, HALL, babylonStage } from './babylon-stage.js';

const START = {
  night: { cx: 200, cy: 110, z: 0.85, lit: 1, army: 0 },
  road: { cx: 200, cy: 150, z: 1.1, x: 0 },
  hall: { cx: 200, cy: 146, z: 0.95, x: 0, t: 0 },
  store: { cx: 100, cy: 150, z: 1.2, x: 0 },
  cups: { cx: 200, cy: 150, z: 1, t: 0 },
  robe: { cx: 200, cy: 150, z: 1 },
  past: { cx: 240, cy: 146, z: 1.1, t: 0 },
  walk: { cx: 0, cy: 150, z: 1.2, x: 0 },
  grass: { cx: 200, cy: 150, z: 1, up: 0 },
  silver: { cx: 200, cy: 150, z: 1.05, t: 0 },
  scale: { cx: 200, cy: 130, z: 1, t: 0 },
  split: { cx: 200, cy: 140, z: 1.1, t: 0 },
};
export const BEATS = chain(START, [
  ['那天晚上，巴比伦的王宫', 'night', 7, { cx: 200, cy: 132, z: 1.05 }],
  ['很多年以前', 'road', 9, { x: 1, cx: 200, cy: 156, z: 1.25 }],
  ['喝到高兴的时候', 'hall', 7, { m: 0, g: 0, w: [0, 0], cx: 300, cy: 142, z: 1.65 }],
  ['库房的门开了', 'store', 8, { x: 1, cx: 220, cy: 142, z: 1.15 }],
  ['酒倒了进去', 'cups', 7, { m: 0, t: 1, cx: 205, cy: 156, z: 1.25 }],
  ['他们一边喝，一边赞美', 'hall', 7, { m: 0, g: 0, w: [0, 0], cx: 520, cy: 142, z: 1.2 }],
  ['一千个人一起笑', 'hall', 7, { cx: 150, cy: 176, z: 0.66 }],
  ['就在这时候，王不笑了', 'hall', 5, { m: 1, cx: 300, cy: 140, z: 2 }],
  ['灯台对面那片灰泥墙上', 'hall', 7, { m: 1, w: [0, 0.3], cx: 70, cy: 112, z: 1.35 }],
  ['看不出是谁的手', 'hall', 8, { w: [0.3, 0.8], cx: 40, cy: 84, z: 2 }],
  ['王一直看着它写', 'hall', 7, { m: 1, t: 1, w: [0.8, 0.9], cx: 286, cy: 154, z: 2.4 }],
  ['两个膝盖互相碰撞', 'hall', 6, { m: 2, t: 1, cx: 304, cy: 176, z: 2.3 }],
  ['笑声从前排停下来', 'hall', 8, { m: 2, g: 1, w: [0.9, 1], cx: 110, cy: 164, z: 0.72 }],
  ['手不见了。字还在', 'hall', 6, { w: [1, 1], cx: 40, cy: 80, z: 2.2 }],
  ['王大声喊人', 'hall', 6, { m: 3, cx: 250, cy: 146, z: 1.15 }],
  ['谁能读这些字', 'hall', 7, { m: 3, cx: 288, cy: 128, z: 1.9 }],
  ['紫色的布在那时候', 'robe', 7, { cx: 200, cy: 140, z: 1.25 }],
  ['巴比伦的智者都来了', 'hall', 8, { m: 4, g: 1, w: [1, 1], cx: 90, cy: 130, z: 1.15 }],
  ['一个人摇头。又一个人摇头', 'hall', 7, { m: 4, t: 1, cx: 96, cy: 158, z: 1.9 }],
  ['墙上的字还在', 'hall', 7, { m: 4, cx: 220, cy: 150, z: 0.95 }],
  ['外面的人也听见了', 'hall', 7, { m: 5, x: 1, cx: 150, cy: 154, z: 1.2 }],
  ['愿王万岁！」她说', 'hall', 6, { m: 5, x: 1, cx: 262, cy: 146, z: 1.6 }],
  ['在你的国里有一个人', 'hall', 7, { m: 5, x: 1, t: 1, cx: 200, cy: 152, z: 2.3 }],
  ['她还记得从前', 'past', 8, { m: 0, cx: 250, cy: 150, z: 1.35 }],
  ['这个人叫但以理', 'past', 7, { m: 0, cx: 188, cy: 156, z: 2.2 }],
  ['王往席上看', 'hall', 7, { m: 6, cx: -60, cy: 164, z: 1.05 }],
  ['现在把但以理叫来', 'hall', 6, { m: 6, cx: 210, cy: 148, z: 1.5 }],
  ['一个老人跟着仆人', 'walk', 8, { x: 1, cx: 200, cy: 146, z: 1 }],
  ['他被带到这座城的时候', 'walk', 7, { x: 1.35, cx: 236, cy: 152, z: 2 }],
  ['他走进大厅，先看见了', 'cups', 7, { m: 1, cx: 200, cy: 140, z: 1.1 }],
  ['你就是那个从犹大被掳来', 'hall', 7, { m: 7, cx: 226, cy: 150, z: 1.25 }],
  ['王说，巴比伦的智者都读不出来', 'hall', 7, { m: 7, t: 1, cx: 292, cy: 142, z: 1.9 }],
  ['仆人把袍子捧到老人面前', 'hall', 6, { m: 8, cx: 214, cy: 166, z: 1.75 }],
  ['但以理没有伸手', 'hall', 6, { m: 8, cx: 186, cy: 160, z: 2.6 }],
  ['他没有马上去看墙', 'hall', 6, { m: 7, t: 0, cx: 130, cy: 134, z: 1.1 }],
  ['至高的上帝把国、伟大', 'past', 7, { m: 1, cx: 306, cy: 136, z: 1.5 }],
  ['各族各国的人都在他面前发抖', 'past', 7, { m: 1, cx: 180, cy: 160, z: 0.75 }],
  ['可是他心高气傲', 'past', 7, { m: 2, t: 1, cx: 268, cy: 166, z: 1.5 }],
  ['他被赶出了人群', 'grass', 8, { cx: 210, cy: 164, z: 1.3 }],
  ['一直到有一天，他知道了', 'grass', 9, { up: 1, cx: 200, cy: 136, z: 1.05 }],
  ['伯沙撒坐着不动', 'hall', 7, { m: 7, cx: 160, cy: 164, z: 0.75 }],
  ['但以理转过身，看着王', 'hall', 6, { m: 7, cx: 214, cy: 156, z: 2 }],
  ['他指着桌上的杯子', 'hall', 7, { m: 9, cx: 236, cy: 164, z: 1.6 }],
  ['他指着靠墙那一排神像', 'hall', 7, { m: 9, cx: 470, cy: 140, z: 1.1 }],
  ['那些神像立在那里', 'hall', 6, { m: 9, cx: 560, cy: 160, z: 2.1 }],
  ['至于那手里握着你的气息', 'hall', 7, { m: 7, t: 0, cx: 250, cy: 146, z: 1.5 }],
  ['王听见自己在喘气', 'hall', 7, { m: 10, cx: 310, cy: 146, z: 2.9 }],
  ['所以从他那里差来了那只手', 'hall', 7, { m: 7, t: 0, cx: 60, cy: 96, z: 1.6 }],
  ['但以理这才走到墙跟前', 'hall', 7, { m: 11, x: 1, cx: 96, cy: 134, z: 1.25 }],
  ['弥尼，弥尼，提客勒，乌法珥新', 'hall', 7, { m: 11, x: 1, t: 1, cx: 60, cy: 98, z: 1.75 }],
  ['弥尼，是数过了', 'silver', 8, { t: 1, cx: 206, cy: 188, z: 1.5 }],
  ['提客勒，是称过了', 'scale', 8, { t: 1, cx: 214, cy: 140, z: 1.15 }],
  ['毗勒斯，是分开了', 'split', 8, { t: 1, cx: 200, cy: 146, z: 1 }],
  ['几个词都读完了', 'hall', 6, { m: 11, x: 1, t: 0, cx: 190, cy: 160, z: 0.8 }],
  ['伯沙撒还是照他许下的做了', 'hall', 7, { m: 12, cx: 206, cy: 158, z: 1.7 }],
  ['有人向满屋子的客人', 'hall', 7, { m: 12, cx: 130, cy: 156, z: 1 }],
  ['可是墙上的字也在那里', 'hall', 7, { m: 12, cx: 76, cy: 100, z: 1.45 }],
  ['客人都走了', 'cups', 7, { m: 2, t: 1, cx: 200, cy: 160, z: 1.2 }],
  ['就在那一夜，迦勒底王', 'night', 9, { lit: 0, army: 1, cx: 200, cy: 146, z: 0.95 }],
  ['天亮了，王位空着', 'hall', 9, { m: 13, g: 2, cx: 236, cy: 150, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...BABYLON_FOLK,
    queen: { ...FOLK.vashti, hair: '#a89c94', top: '#4a5f9a', cloth: '#4a5f9a', shade: '#374876', sash: '#f4cf7d', wrap: '#c3cbe6', band: '#f4cf7d' },
    danielpurple: { ...FOLK.danielold, top: '#7a3f9a', cloth: '#7a3f9a', shade: '#5a2c75', sash: '#f4cf7d', edge: '#f4cf7d' },
    wild: { ...FOLK.nebuchadnezzar, crown: 0, top: '#5f6684', cloth: '#5f6684', shade: '#494f6a', sash: '#4a4038', edge: '#6a6f8a', gown: 0 },
  });
  const Y = babylonStage(S, K);
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, cam, flat, sky, above, donkey, soldier } = S;

  /** 墙上的字：四簇高高低低、互相缠着的光，每簇三条顺着走的波浪（不交叉，免得像字母）；u 写到哪里，tip 笔尖那道光还在不在 */
  const strokes = []; for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) { const o = k * 3 + j, q = []; const y0 = 60 + RN[o + 3] * 14, y1 = 104 + RN[o + 23] * 18; for (let n = 0; n <= 22; n++) { const t = n / 22; q.push([51 + k * 27.5 + j * 5.8 + Math.sin(t * 9.5 + k * 0.5 + j * 0.3) * (1.2 + 2.2 * t) + (0.5 - t) * 4, lerp(y0, y1, t)]); } strokes.push(q); }
  const writing = (now, u, tip, hot = 0) => {
    const all = u * strokes.length; if (u > 0.01) glow(97, 92, 86, 0.42 * cl(u * 1.5) + 0.25 * hot, '255,226,150'); let end = null;
    for (const [c, w] of [['rgba(110,54,44,.5)', 4.2], ['rgba(255,214,120,.9)', 3], [hot ? '#ffffff' : '#fff6d2', 1.7]]) strokes.forEach((q, i) => { const f = cl(all - i); if (f <= 0) return; const m = f * 22, full = Math.floor(m), pts = q.slice(0, full + 1); if (full < 22) pts.push([lerp(q[full][0], q[full + 1][0], m - full), lerp(q[full][1], q[full + 1][1], m - full)]); if (pts.length > 1) limb(pts, c, w * (0.8 + 0.2 * Math.sin(now * 2 + i))); if (f < 1 || i === strokes.length - 1) end = pts.at(-1); });
    if (tip > 0.02) { const [x, y] = end ?? strokes[0][0]; glow(x, y, 46, 0.95 * tip, '255,246,214'); for (let n = 0; n < 5; n++) limb([[x + 1 + n * 2.2, y - 1 - n * 1.6], [x + 15 + n * 5, y - 17 - n * 2 + Math.sin(now * 4 + n) * 1.2]], `rgba(255,250,228,${0.75 * tip})`, 3); oval(x, y, 3.2, 3.2, '#ffffff'); }
  };
  const COL = ['#7a4f8f', '#3f7f7a', '#b0563f', '#c9984a', '#4f6fa8', '#8f3f55', '#6f8a4a'], SKIN = ['#a26a44', '#94603d', '#b07850'];
  /** 坐在席上的客人；dir 脸朝哪；cheer 举着杯子 */
  const guest = (x, y, n, dir, cheer, now, back = 0) => { const c = COL[n % 7], b = cheer ? Math.abs(Math.sin(now * 2.6 + n)) * 3 : 0; box(x - 11, y - 46 - b, 22, 48 + b, c, 8); if (cheer && n % 2) { limb([[x + dir * 8, y - 36 - b], [x + dir * 18, y - 46], [x + dir * 17, y - 66 - b * 2]], c, 6); poly([[x + dir * 17 - 5, y - 78 - b * 2], [x + dir * 17 + 5, y - 78 - b * 2], [x + dir * 17 + 2, y - 68 - b * 2], [x + dir * 17 - 2, y - 68 - b * 2]], '#eebb4e'); } oval(x, y - 56 - b, 9, 10, back ? '#241a1e' : SKIN[n % 3]); if (!back) oval(x - dir * 3, y - 60 - b, 9, 7.6, ['#241a1e', '#3a2a22', '#d9c49a'][n % 3]); };
  const board = (x0, x1, y) => { box(x0, y - 26, x1 - x0, 7, '#7a4a30', 2); box(x0, y - 20, x1 - x0, 20, '#b04a40'); for (let x = x0 + 14; x < x1; x += 28) poly([[x - 14, y - 20], [x + 14, y - 20], [x, y - 11]], '#e0b45c'); };
  const small = (x, y, n) => { const c = n % 3 ? '#eebb4e' : '#d3dde6'; poly([[x - 4, y - 10], [x + 4, y - 10], [x + 1.5, y - 4], [x + 3, y], [x - 3, y], [x - 1.5, y - 4]], c); };
  const feast = (now, q, dirWall) => {
    if (q.g === 2) { board(-640, 100, 238); return; } const ch = q.g === 0;
    for (let n = 0; n < 24; n++) guest(-626 + n * 31, 236, n + 2, dirWall && n < 21 ? 1 : dirWall ? -1 : 1, ch, now); board(-640, 116, 238); for (let n = 0; n < 34; n++) small(-630 + n * 22, 212, n);
  };
  const front = (now, q, v) => { if (q.g === 2 || v.z > 1.12) return; for (const y of [352, 424]) { for (let n = 0; n < 50; n++) guest(-640 + n * 34 + (y % 5) * 6, y, n + 3, 1, q.g === 0, now + y, 1); board(-700, 1100, y + 26); } };
  /** 靠墙的神像：金、银、铜、木、石。都不动 */
  const idols = () => [['#e8b44a', '#b9862c'], ['#cfd8e0', '#98a6b4'], ['#b0713f', '#86532c'], ['#7a4f36', '#5a3826'], ['#9a9488', '#767064'], ['#e8b44a', '#b9862c'], ['#cfd8e0', '#98a6b4']].forEach(([c, d], n) => put(480 + n * 54, 214, 1, () => { box(-17, -24, 34, 24, '#8a6a5a', 2); box(-20, -28, 40, 6, '#a88470', 1); if (n % 3 === 2) { box(-12, -62, 24, 34, c, 5); oval(0, -70, 9, 10, c); poly([[-9, -76], [-16, -90], [-5, -80]], d); poly([[9, -76], [16, -90], [5, -80]], d); box(-15, -46, 30, 7, d, 3); } else { box(-9, -78, 18, 50, c, 5); box(2, -78, 7, 50, d, 4); oval(0, -86, 8, 9, c); poly([[-8, -91], [8, -91], [5, -104], [-5, -104]], d); limb([[-8, -66], [-14, -52], [-2, -52]], d, 5); limb([[8, -66], [14, -80]], c, 5); } }));
  const chainOn = (x, y, k, f) => put(x, y, k, () => { limb([[-8, -80], [-4, -68], [2, -63], [8, -69], [10, -80]], '#ffd76a', 3); oval(2, -61, 3.6, 3.6, '#ffe9a8'); }, 0, f);
  /** 捧在手里的紫袍和金链子，左上角在 (x, y) */
  const robeHeld = (x, y, k, now) => put(x, y, k, () => { const w = Math.sin(now * 1.2) * 1.2; poly([[-20, -4], [18, -6], [21, 30 + w], [9, 25], [-2, 32 - w], [-13, 26], [-23, 30]], '#7a3f9a'); poly([[2, -5], [18, -6], [21, 30 + w], [9, 25]], '#5a2c75'); limb([[-20, -4], [18, -6]], '#a86fc4', 4); limb([[-12, -5], [-8, 6], [0, 10], [8, 5], [11, -6]], '#ffd76a', 3); });

  return {
    night({ now, p }) {
      const v = cam(p, now); Y.city(v, now, { kind: 'night', night: 1, lit: p.lit, sun: [330, 20, 12] });
      lens(v, 0.8, () => { for (let n = 0; n < 12; n++) { const x = -260 + n * 84; if (Math.abs(x - 200) < 100) continue; glow(x, 138, 40, 0.6 * p.lit); } glow(200, 180, 110, 0.7 * p.lit); });
      lens(v, 1, () => { if (p.lit > 0.05) { fade(p.lit, () => { for (const x of [118, 282]) blaze(x, 226, 16, 30, now); }); } const a = p.army; if (a > 0.01) for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1; soldier(200 + e * (lerp(620, 56 + r * 10, a) + Math.floor(n / 2) * 19), 246 + r * 17 + Math.sin(now * 5 + n) * 0.7, 1.5 + r * 0.16, '#141530', '#1c1d3c'); } });
      Y.dim(0.28 * (1 - p.lit));
    },
    /** 从耶路撒冷搬走的器皿，和跟在后面的少年 */
    road({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 120, 16], hills: ['#6f4a6a', '#573a58'], y: 200 }); lens(v, 0.45, () => put(60, 176, 0.62, () => { box(-80, -40, 160, 50, '#4a3350'); for (let n = 0; n < 8; n++) box(-80 + n * 21, -48, 12, 10, '#4a3350'); box(-26, -84, 52, 50, '#5a3f5c'); box(-32, -90, 64, 8, '#6a4c68'); for (let n = 0; n < 3; n++) oval(-30 + n * 34, -96 - n * 16, 22 + n * 6, 12, 'rgba(50,34,56,.55)'); }));
      lens(v, 1, () => { flat(222, '#8a5a54'); poly([[-1500, 238], [1900, 238], [1900, 272], [-1500, 272]], '#a8705e'); const X = p.x * 70 + now * 5 % 0.001, st = now * 5;
        const W = [['soldier', 'basin', 0], ['soldier', 'jug', 1], ['soldier', 'cup', 0], ['soldier', 'bowl', 0], ['friend1', null], ['daniel', null], ['friend3', null], ['friend2', null], ['soldier', null]];
        W.forEach(([w, k, sv], n) => { const x = 360 - n * 46 + X - 10; person(w, x, 256 + (n % 2) * 6, { step: st + n * 1.3, nod: k ? 0 : 0.3, h1: k ? [20, -66] : null, h2: k ? [15, -63] : null }); if (k) Y.vessel(k, x + 23, 256 + (n % 2) * 6 - 66, 1.05, sv); }); });
    },
    hall({ s, now, p, B }) {
      const v = cam(p, now), q = B.p, m = q.m, dawn = m === 13, [w0, w1] = q.w ?? [1, 1], u = lerp(w0, w1, cl(s / 5)), wall = u > 0.01, br = Math.sin(now * 1.4) * 0.6;
      Y.hall(v, now, { night: dawn ? 0.1 : 0.85, lamps: dawn ? 0 : 1 });
      if (dawn) lens(v, 0.62, () => fade(0.6, () => writing(now, 1, 0))); else lens(v, 0.62, () => writing(now, u, w0 < 1 && w1 > 0 ? (w1 === 1 ? 1 - ramp(s, 4.6, 5.6) : 1) : 0, m === 11 ? p.t : 0));
      lens(v, 1, () => {
        idols(); feast(now, { g: q.g ?? 1 }, wall);
        // 王桌
        box(262, 184, 34, 5, '#8a5a3a', 1); limb([[268, 189], [266, 213]], '#6b4530', 4); limb([[290, 189], [292, 213]], '#6b4530', 4); if (!dawn) { Y.vessel('jug', 270, 184, 0.62, 0, 0.4); Y.vessel('cup', 284, 184, 0.7, 1, 0.3); }
        if (!dawn) { person('lady', 384, 214, { face: -1, nod: wall ? 0.1 : 0, h1: wall ? [10, -76] : [22, -66] }); person('vashti', 448, 214, { face: -1, h1: wall ? [10, -76] : [20, -64] }); }
        const KX = 322, king = (o) => person('belshazzar', KX, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, breath: br, ...o });
        const cup = (hx, hy, rot, wine) => { put(KX - hx - 2, HALL.dais + hy + 3, 0.95, () => Y.vessel('cup', 0, 4, 1, 0, 0.3), rot); if (wine > 0.02) { const x = KX - hx - 9, y = HALL.dais + hy - 5; limb([[x, y], [x - 4, y + 8], [x - 5, y + lerp(4, 46, wine)]], '#7a1f3a', 2.6); oval(x - 6, HALL.dais - 1, 16 * wine, 3 * wine, '#7a1f3a'); } };
        if (m === 0) { const h = [30, -78 + Math.sin(now * 2) * 3]; king({ h1: h, lean: -0.04, nod: -0.06 }); cup(h[0], h[1], 0, 0); person('cupbearer', 232, 240, { h1: [22, -60], h2: [16, -56] }); Y.vessel('jug', 256, 182, 0.9, 0, 0.3); }
        if (m === 1) { king({ h1: [28, -56], lean: -0.1, nod: -0.16 }); cup(28, -56, -1.15 * p.t, ramp(p.t, 0.6, 1)); person('cupbearer', 222, 240, { face: -1 }); }
        if (m === 2) { const j = Math.sin(now * 21); king({ sit: 0.95 + j * 0.035, lean: -0.14, nod: -0.05, h1: [22, -84], h2: [16, -34 + j] }); put(296, 212, 0.8, () => Y.vessel('cup', 0, 0, 1, 0, 0.2), -1.5); oval(284, 213, 15, 2.6, '#7a1f3a'); person('cupbearer', 222, 240, { face: -1, lean: -0.08 }); }
        if (m === 3) { person('belshazzar', 306, 214, { face: -1, lean: 0.16, h1: [34, -92 + Math.sin(now * 5) * 3], h2: [22, -58] }); person('cupbearer', 206, 240, { face: -1, step: now * 6 }); }
        if (m === 4) { king({ lean: 0.2, h1: [30, -50], h2: [24, -42] }); [['wise1', 8], ['wiseman', 62], ['wise2', 116], ['wise3', 170]].forEach(([w, x], n) => { const no = p.t > 0.4; person(w, x, 250, { face: n > 1 ? -1 : 1, nod: no ? 0.24 : -0.3, lean: -0.03, h1: n % 2 ? [22, no ? -48 : -92] : [14, no ? -50 : -72] }); if (n % 2) oil(x + (n > 1 ? -1 : 1) * 24, 250 + (no ? -52 : -97), 0.9, now); }); }
        if (m === 5 || m === 6) { const x = m === 6 ? 196 : lerp(-90, 196, p.x); king({ lean: 0.14, nod: m === 6 ? 0.02 : 0.1, h1: m === 6 ? [34, -40] : null }); person('wise1', 40, 250, { nod: 0.3 }); person('wise3', 82, 254, { face: -1, nod: 0.3 }); person('queen', x, 246, { step: m === 5 && p.x < 0.98 ? now * 5.5 : null, h1: m === 6 ? [28, -84] : p.t > 0.3 ? [24, -66 + Math.sin(now * 1.5) * 2] : null, h2: p.t > 0.3 ? [18, -58] : null }); }
        const dan = (x, o = {}) => person('danielold', x, 248, o);
        if (m === 7) { king({ lean: 0.16, nod: 0.02, h1: p.t > 0.4 ? [34, -66 + Math.sin(now * 1.6) * 2] : [24, -44] }); person('queen', 108, 244, {}); dan(190, { h1: [16, -58], h2: [14, -55] }); }
        if (m === 8) { king({ lean: 0.18, h1: [32, -60] }); dan(172, { nod: -0.03 }); person('cupbearer', 244, 238, { face: -1, lean: 0.14, h1: [36, -56], h2: [30, -54] }); robeHeld(210, 184, 0.95, now); }
        if (m === 9) { king({ lean: -0.02, nod: 0.12, h1: [22, -42] }); dan(204, { h1: [36, -72], lean: 0.05 }); person('queen', 108, 244, {}); }
        if (m === 10) { const b = Math.sin(now * 2.6); king({ lean: 0.3 + b * 0.03, nod: 0.4, breath: b * 2.2, h1: [27, -48 - b], h2: [22, -42 - b] }); }
        if (m === 11) { king({ lean: 0.24, nod: 0.1, h1: [26, -44] }); const x = lerp(190, 128, p.x), on = p.x > 0.95; person('servant', x + 44, 252, { face: -1, h1: [20, -98], step: on ? null : now * 5 }); oil(x + 24, 149, 0.95, now); person('danielold', x, 250, { face: -1, step: on ? null : now * 5, nod: -0.26, h1: p.t > 0.3 ? [26, -92] : null }); }
        if (m === 12) { king({ lean: 0.1, nod: 0.24, h1: [24, -44] }); person('danielpurple', 200, 248, { nod: 0.1 }); chainOn(200, 248, 1, 1); person('servant', 158, 244, { lean: 0.12, h1: [30, -76], h2: [26, -60] }); person('ashpenaz', 84, 252, { face: -1, h1: [26, -92 + Math.sin(now * 2) * 2], h2: [22, -88] }); }
        if (m === 13) { for (const [x, r] of [[40, 1.4], [150, -1.4], [286, 1.5]]) put(x, x > 260 ? 214 : 252, 0.9, () => Y.vessel('cup', 0, 0, 1, 0, 0.1), r); dan(96, { nod: 0.06 }); }
      });
      if (m !== 13) lens(v, 1, () => front(now, { g: q.g ?? 1 }, v));
    },
    /** 库房：灯照到哪里，金子亮到哪里 */
    store({ now, p }) {
      const v = cam(p, now), X = lerp(20, 210, p.x); wash(['#120e1e', '#1c1526']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1130, '#2c2234'); for (let n = 0; n < 60; n++) box(-500 + RN[n] * 1500, -80 + RN[n + 70] * 290, 26, 7, 'rgba(0,0,0,.16)', 2); box(-90, 60, 74, 172, '#6a5040', 4); box(-82, 68, 58, 164, '#c98f5e'); poly([[-24, 232], [-82, 232], [-60, 300], [60, 300]], 'rgba(255,200,130,.16)'); flat(230, '#1f1826'); glow(X + 24, 150, 210, 0.7, '255,196,110');
        for (let r = 0; r < 3; r++) { box(70, 88 + r * 50, 760, 6, '#6b4530', 1); for (let n = 0; n < 19; n++) { const x = 92 + n * 39, near = cl(1.25 - Math.abs(x - X - 24) / 170), kind = ['cup', 'jug', 'bowl', 'cup', 'basin'][(n * 2 + r) % 5]; Y.vessel(kind, x, 88 + r * 50, 0.95, (n + r) % 4 === 0 ? 1 : 0, x > X + 330 ? 0 : 0.7 * near * (n % 2)); if (near < 1) { g.fillStyle = `rgba(28,20,36,${0.8 * (1 - near)})`; g.fillRect(x - 19.5, 88 + r * 50 - 42, 39, 42); } } }
        person('cupbearer', X, 242, { step: p.x < 0.98 ? now * 5 : null, h1: [24, -84], nod: -0.05 }); oil(X + 26, 154, 1.05, now); person('servant', X - 62, 246, { step: p.x < 0.98 ? now * 5 + 1 : null });
      });
    },
    /** 桌上的杯子，近看。m 0 倒酒；1 老人走进来看见；2 席散了 */
    cups({ now, p, B }) {
      const v = cam(p, now), m = B.p.m, off = m === 2 ? p.t : 0; wash(m === 2 ? ['#1c1526', '#3a2a34'] : ['#4a2f3a', '#a06a4c']);
      lens(v, 0.5, () => { for (let n = -5; n < 9; n++) box(n * 110, -60, 34, 320, 'rgba(30,60,110,.55)'); for (const [x, y] of [[40, 60], [330, 50], [-140, 70], [520, 60]]) { glow(x, y, 80, 0.8 * (1 - off)); oval(x, y, 5, 8, `rgba(255,226,150,${1 - off})`); } });
      lens(v, 1, () => {
        if (m === 1) { person('servant', 146, 232, { k: 1.02, h1: [22, -78] }); oil(170, 150, 0.9, now); person('danielold', 212, 226, { k: 1.12, nod: 0.34 }); }
        box(-1500, 206, 3400, 500, '#8c3f3a'); box(-1500, 200, 3400, 10, '#c98a4a'); for (let x = -1500; x < 1900; x += 60) poly([[x, 210], [x + 60, 210], [x + 30, 236]], '#e0b45c');
        if (m === 2) { const L = (k, x, y, r, z, sv) => put(x, y, z, () => Y.vessel(k, 0, 0, 1, sv, 0.15), r); oval(214, 206, 58, 4, '#5a1628'); L('cup', 150, 196, 1.5, 2, 0); L('jug', 262, 196, -1.45, 1.8, 1); L('bowl', 90, 206, 0, 1.8, 0); L('cup', 330, 206, 0, 2, 0); limb([[232, 205], [228, 232], [230, 246]], '#5a1628', 5); oil(40, 200, 1.5, now, 1 - p.t); } else { for (const [k, x, z, sv] of [['jug', 82, 1.9, 0], ['cup', 142, 2.1, 1], ['cup', m === 1 ? 276 : 262, 2.1, 0], ['bowl', m === 1 ? 420 : 200, 2, 0], ['jug', 322, 1.8, 1], ['cup', 384, 2, 0], ['basin', 10, 1.9, 0]]) Y.vessel(k, x, 204, z, sv, 0.6); }
        if (m === 0) { const t = p.t; limb([[420, 40], [340, 84], [292, 104]], '#e6d6b4', 24); limb([[312, 96], [290, 108]], '#94603d', 15); put(262, 108, 1.7, () => Y.vessel('jug', 0, 14, 1, 0, 0.4), -1.1 * t); if (t > 0.5) limb([[216, 104], [207, 118], [204, 172]], '#8f2440', 6 + Math.sin(now * 9)); oval(200, 172, 28 * t, 4.6 * t, '#8f2440'); }
      });
      if (m === 2) Y.dim(0.3 * p.t);
    },
    /** 许下的赏赐 */
    robe({ now, p }) {
      const v = cam(p, now); wash(['#3a2438', '#7a4a4a']); lens(v, 1, () => {
        glow(200, 120, 230, 0.5); limb([[90, 46], [310, 46]], '#c9963c', 7); for (const x of [90, 310]) { oval(x, 46, 8, 8, '#f0c46a'); limb([[x, 46], [x, 250]], '#a8742c', 6); } flat(246, '#5a3440');
        const w = (n) => Math.sin(now * 1.1 + n * 0.8) * 3, X = 7; for (let n = 0; n < X; n++) { const a = 112 + n * 25, c = n % 2 ? '#6a3488' : '#844aa6'; poly([[a, 46], [a + 26, 46], [a + 29 + w(n + 1), 214], [a - 3 + w(n), 214]], c); } limb(Array.from({ length: 8 }, (_, n) => [110 + n * 25.6 + w(n), 214]), '#f0c46a', 6);
        const pts = Array.from({ length: 15 }, (_, n) => { const t = n / 14; return [140 + t * 120, 60 + Math.sin(t * Math.PI) * 88]; }); pts.forEach(([x, y], n) => { if (n % 2) oval(x, y, 7, 5, '#ffd76a', 0.4); else oval(x, y, 5, 7, '#e0a840', 0.4); }); oval(200, 158, 13, 13, '#ffd76a'); poly([[200, 148], [208, 158], [200, 168], [192, 158]], '#a8433f');
      });
    },
    /** 尼布甲尼撒的时候。m 0 解梦的年轻人；1 万人下拜；2 王位空了 */
    past({ now, p, B }) {
      const v = cam(p, now), m = B.p.m; Y.hall(v, now, { night: 0, lamps: 0.7 }); lens(v, 1, () => {
        if (m < 2) person('nebuchadnezzar', 322, 214, { face: -1, sit: 1, seat: HALL.sitH, lean: m ? -0.03 : 0.16, h1: m ? [30, -70] : [22, -46], breath: Math.sin(now * 1.3) * 0.5 });
        if (m === 0) { person('daniel', 186, 246, { h1: [28, -74 + Math.sin(now * 1.6) * 3] }); person('wise1', 96, 242, { nod: 0.05 }); person('wise2', 56, 246, {}); }
        if (m === 1) { above(322, 190, 0.6, now); for (let r = 0; r < 5; r++) for (let n = 0; n < 24; n++) { const x = 200 - n * 34 - r * 9 + (r > 1 ? 480 : 0) - (r > 1 ? n * 6 : 0), y = 246 + r * 24, sh = Math.sin(now * 13 + n * 3) * 0.7; oval(x + sh, y - 9, 15, 9, COL[(n * 3 + r) % 7]); limb([[x + 8 + sh, y - 6], [x + 22 + sh, y - 1]], COL[(n * 3 + r) % 7], 5); oval(x + 14 + sh, y - 7, 6, 6, ['#241a1e', '#5a4636', '#d9c49a', '#8a3f3a'][(n + r) % 4]); } }
        if (m === 2) { const f = ramp(p.t, 0, 0.7), x = lerp(322, 228, f), y = lerp(150, 240, f * f); put(x, y, 1.5, () => { poly([[-11, 0], [11, 0], [13, -9], [6, -5], [0, -14], [-6, -5], [-13, -9]], '#f4cf7d'); oval(0, -4, 2, 2, '#c2413c'); }, -6.7 * f); person('guard', 90, 244, { nod: 0.1 }); person('steward', 50, 244, { nod: 0.1 }); }
      }); if (m === 2) Y.dim(0.34 * p.t);
    },
    /** 走廊 */
    walk({ now, p }) {
      const X = lerp(-60, 210, p.x), v = { ...cam(p, now), cx: X + 26 }; wash(['#1a1730', '#2c2440']); lens(v, 1, () => {
        box(-1600, -900, 3600, 1130, '#4a3a52'); Y.glaze(-1500, 6, 3400, 40, 0.5, 10); Y.rosettes(-1500, 1900, 52, 5, 24, 0.4); for (let n = -8; n < 14; n++) { const x = n * 130; box(x - 24, 74, 48, 100, '#2a2442', 24); g.save(); g.beginPath(); g.roundRect(x - 18, 80, 36, 92, 18); g.clip(); box(x - 20, 78, 40, 96, '#18204e'); for (let k = 0; k < 5; k++) oval(x - 16 + RN[k + n + 20] * 32, 86 + RN[k + n + 50] * 74, 0.9, 0.9, '#f0ecff'); g.restore(); if (n % 2) { oval(x + 65, 108, 4, 5, '#c9963c'); blaze(x + 65, 104, 10, 16, now); } } flat(228, '#3a2c40'); box(-1500, 240, 3400, 26, '#7a3438'); for (const y of [241, 265]) limb([[-1500, y], [1900, y]], '#c9963c', 1.6);
        person('servant', X + 74, 252, { step: now * 5.2, h1: [22, -76] }); oil(X + 98, 172, 1.05, now); person('danielold', X, 254, { step: now * 5.2 + 1, lean: 0.07 });
      });
    },
    /** 离开人群的王 */
    grass({ now, p }) {
      const v = cam(p, now), u = p.up; sky(u > 0.5 ? 'dawn' : 'night', v, now, { sun: u > 0.5 ? [90, 128, 15] : [320, 30, 12], hills: u > 0.5 ? ['#7a6a86', '#5f5670'] : ['#1c2248', '#161a38'], y: 196 });
      lens(v, 1, () => { const c = u > 0.5 ? '#6f7f5a' : '#26334a', d = u > 0.5 ? '#879a66' : '#3a4c60'; flat(218, c); donkey(60, 232, 1, now, { c: u > 0.5 ? '#a8988c' : '#565870' }); donkey(330, 226, 0.92, now, { face: -1, c: u > 0.5 ? '#9a8a80' : '#4c4e66' }); donkey(400, 240, 1.05, now, { face: -1, c: u > 0.5 ? '#a8988c' : '#565870' });
        if (u > 0.5) above(200, 200, ramp(u, 0.6, 1) * 0.7, now); if (u > 0.5) person('wild', 196, 252, { sit: 0.46, seat: 14, nod: -0.42 * u, lean: -0.08, h1: [15, -44], h2: [12, -42] }); else Y.bowing('wild', 186, 252, 0.94);
        for (let n = 0; n < 130; n++) { const x = -420 + n * 9.6, y = 244 + RN[n] * 44, h = 9 + RN[n + 150] * 13, w = Math.sin(now * 1.3 + x * 0.04) * 2.4; limb([[x, y], [x + w, y - h]], d, 2); if (n % 3 === 0) oval(x + w, y - h, 1.7, 1.7, `rgba(226,240,255,${0.55 + 0.35 * Math.sin(now * 2 + n)})`); } });
    },
    /** 灯下数银子 */
    silver({ now, p }) {
      const v = cam(p, now), N = 9, t = p.t * N; wash(['#1c1526', '#3a2834']); lens(v, 1, () => {
        glow(120, 150, 240, 0.6, '255,190,110'); box(-1500, 212, 3400, 500, '#6b4530'); limb([[-1500, 212], [1900, 212]], '#94603d', 5); oil(74, 214, 2, now); oval(384, 214, 40, 26, '#8a6a44'); oval(384, 196, 22, 6, '#3a2a24'); limb([[364, 192], [404, 192]], '#c9a26a', 4);
        const lump = (x, y, n) => { poly([[x - 11, y], [x - 9, y - 8], [x - 2, y - 11], [x + 8, y - 9], [x + 11, y - 2], [x + 9, y + 1]], n % 2 ? '#c3ced8' : '#d8e0e8'); poly([[x + 1, y - 10], [x + 8, y - 9], [x + 11, y - 2], [x + 9, y + 1], [x + 3, y]], '#93a2b2'); limb([[x - 7, y - 6], [x - 2, y - 8]], '#f6fafc', 1.6); };
        const at = (n) => [122 + n * 20, 236 - (n % 2) * 3]; for (let n = 0; n < N; n++) if (n < Math.floor(t) || p.t > 0.99) lump(...at(n), n); const k = Math.min(N - 1, Math.floor(t)), f = cl(t - k), [tx, ty] = at(k), hx = lerp(352, tx, ramp(f, 0, 0.8)), hy = lerp(204, ty - 6, ramp(f, 0, 0.8)) - Math.sin(Math.PI * cl(f)) * 16, end = p.t > 0.99; const X = end ? tx + 4 : hx, Z = end ? ty - 12 : hy; if (!end) lump(X, Z + 6, k);
        limb([[X + 190, Z - 120], [X + 96, Z - 62], [X + 36, Z - 22]], '#5f7f98', 34); limb([[X + 40, Z - 25], [X + 16, Z - 12]], '#a26a44', 19); limb([[X + 18, Z - 14], [X + 2, Z - 3]], '#a26a44', 8); limb([[X + 20, Z - 8], [X + 7, Z + 1]], '#8a5636', 7);
      });
    },
    /** 天平：一头是砝码，一头是坐着的王 */
    scale({ now, p }) {
      const v = cam(p, now), a = 0.34 * ramp(p.t, 0.1, 0.8) + Math.sin(now * 1.5) * 0.012; wash(['#1a1736', '#4a2f55', '#a8604f']); lens(v, 1, () => {
        glow(200, 90, 240, 0.4); flat(246, '#3a2438'); poly([[150, 248], [250, 248], [226, 232], [174, 232]], '#c9963c'); limb([[200, 236], [200, 48]], '#e0a840', 8); oval(200, 44, 9, 9, '#f7d271');
        const c = Math.cos(a) * 112, q = Math.sin(a) * 112, L = [200 - c, 58 + q], R = [200 + c, 58 - q]; limb([L, [200, 52], R], '#f0c46a', 7); for (const [x, y] of [L, R]) { limb([[x, y], [x - 42, y + 96]], '#d8b777', 1.8); limb([[x, y], [x + 42, y + 96]], '#d8b777', 1.8); }
        const pan = ([x, y]) => { g.beginPath(); g.moveTo(x - 48, y + 96); g.quadraticCurveTo(x, y + 126, x + 48, y + 96); g.closePath(); g.fillStyle = '#e0a840'; g.fill(); limb([[x - 48, y + 96], [x + 48, y + 96]], '#ffe39a', 4); };
        put(L[0], L[1] + 95, 1, () => { box(-28, -22, 56, 22, '#8f8478', 8); box(-20, -40, 40, 19, '#a39888', 7); box(-12, -54, 24, 15, '#8f8478', 6); limb([[-6, -56], [0, -62], [6, -56]], '#75695e', 4); }); pan(L); person('belshazzar', R[0] + 4, R[1] + 95, { k: 0.74, face: -1, sit: 1, seat: 13, lean: 0.1, nod: 0.2, h1: [26, -14], h2: [22, -10] }); pan(R);
      });
    },
    /** 国分成两半 */
    split({ now, p }) {
      const v = cam(p, now), d = ramp(p.t, 0.15, 1) * 44; wash(['#2f2352', '#7d4672', '#df7f58']); lens(v, 1, () => {
        glow(200, 160, 240, 0.45, '255,180,110'); const E = [[0, 60], [-9, 120], [7, 152], [-8, 186], [6, 214], [-6, 262], [0, 300]];
        const land = () => { oval(200, 232, 168, 34, '#7a4e44'); oval(200, 224, 168, 34, '#c99a6c'); Y.roofs(74, 326, 222, 26, 0.25, 0.7, 11); put(200, 222, 0.62, () => Y.ziggurat(0, 0, 1, 0.15)); };
        const half = (e) => { g.save(); g.translate(e * d, d * 0.12); g.beginPath(); g.moveTo(200 + e * 260, -40); g.lineTo(200, -40); for (const [x, y] of E) g.lineTo(200 + x, y); g.lineTo(200 + e * 260, 300); g.closePath(); g.clip(); land(); g.restore(); };
        half(-1); half(1);
        flat(258, '#4f2f40'); for (let n = 0; n < 11; n++) for (const e of [-1, 1]) soldier(200 + e * (lerp(300, 44, ramp(p.t, 0.1, 0.9)) + n * 16 + d * 0.6), 268 + (n % 3) * 9, 1.6, e < 0 ? '#3f7f5f' : '#5f3f8f', '#a26a44');
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
