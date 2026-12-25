// 《佛所行赞》第 7 章，「讲成故事」：王子走进苦行林，问了一句「为了什么」；答案不够，他住了几夜，还是走了。
// 王子不画样子，只画一团光。人物、林子、雪山都在 buddhacarita-stage.js；苦行只画吃草、捣谷、泡水这些样子，不渲染痛苦。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const TREE = { cx: 210, cy: 150, z: 1.1, lx: 214, come: 1, talk: 0, ash: 0, point: 0, bow: 0, left: 0 };
const START = {
  path: { cx: 200, cy: 150, z: 1, lx: 30 },
  yard: { cx: 200, cy: 150, z: 1, lx: -60, run: 0, awe: 0, bow: 0 },
  works: { cx: 60, cy: 150, z: 1.1, x: 20, tell: 0 },
  heaven: { cx: 200, cy: 130, z: 1.1, fade: 0 },
  pens: { cx: 150, cy: 180, z: 2 },
  ring: { cx: 200, cy: 160, z: 1.2 },
  low: { cx: 200, cy: 160, z: 1.4, up: 0 },
  mind: { cx: 200, cy: 160, z: 1.2, off: 0 },
  graze: { cx: 200, cy: 180, z: 1.3 },
  ford: { cx: 200, cy: 160, z: 1.1 },
  night: { cx: 200, cy: 150, z: 1, days: 0, lx: 214, dusk: 1 },
  leave: { cx: 200, cy: 150, z: 1.1, lx: 150, f: 0 },
  tree: { ...TREE, come: 0, lx: 40 },
  treeStay: { ...TREE }, treeAsh: { ...TREE }, treeLast: { ...TREE, ash: 1 },
  north: { cx: 200, cy: 130, z: 0.95 },
  nightFire: { lx: 214, days: 0, dusk: 0, cx: 230, cy: 156, z: 1.2 }, climb: { cx: 160, cy: 170, z: 1.3 }, hollow: { cx: 200, cy: 156, z: 1.35, off: 0 }, bye: { cx: 170, cy: 170, z: 1.7 }, roads: { cx: 200, cy: 160, z: 1.2 },
  arada: { cx: 200, cy: 150, z: 1.3 },
  teach: { cx: 200, cy: 150, z: 1.2 },
  south: { cx: 200, cy: 150, z: 1 },
  back: { cx: 120, cy: 150, z: 1.1 },
  empty: { cx: 200, cy: 150, z: 1.1, x: 330 },
};
export const BEATS = chain(START, [
  ['车匿哭着走了', 'path', 7, { lx: 150, cx: 180, cy: 156, z: 1.25 }],
  ['他走路稳得像狮子', 'yard', 7, { lx: 96, cx: 170, cy: 160, z: 1.3 }],
  ['可是所有的人都在看他', 'yard', 6, { lx: 130, cx: 250, cy: 156, z: 1.45 }],
  ['扛着担子的修行人', 'yard', 7, { run: 1, cx: 330, cy: 158, z: 1.25 }],
  ['孔雀叫了起来', 'yard', 7, { cx: 672, cy: 170, z: 1.5 }],
  ['有人喊：他是天上掉下来的神吧', 'yard', 5, { awe: 1, lx: 176, cx: 236, cy: 140, z: 2 }],
  ['整片林子都亮了', 'yard', 7, { awe: 1, cx: 200, cy: 140, z: 0.82 }],
  ['大家照规矩迎接他', 'yard', 6, { awe: 0, bow: 1, cx: 236, cy: 162, z: 1.6 }],
  ['王子在林子里走了一圈', 'works', 7, { x: 60, cx: 90, cy: 156, z: 1.2 }],
  ['他问身边的一位苦行者', 'works', 6, { x: 60, cx: 82, cy: 148, z: 2.1 }],
  ['有的人像鸟一样', 'works', 8, { x: 190, tell: 1, cx: 262, cy: 168, z: 1.35 }],
  ['像一座蚁冢', 'works', 7, { x: 400, cx: 478, cy: 172, z: 1.75 }],
  ['有的人用石头捣碎东西吃', 'works', 8, { x: 590, cx: 672, cy: 170, z: 1.4 }],
  ['有的人顶着湿漉漉的发辫', 'works', 7, { x: 800, cx: 876, cy: 162, z: 1.7 }],
  ['水里也有人', 'works', 8, { x: 960, cx: 1062, cy: 172, z: 1.5 }],
  ['修得高的，死后升天', 'climb', 8, { cx: 232, cy: 124, z: 1.08 }],
  ['王子听完了，没有点头', 'low', 6, { cx: 226, cy: 156, z: 1.9 }],
  ['他慢慢地对自己说', 'heaven', 8, { fade: 1, cx: 200, cy: 134, z: 1.02 }],
  ['有人抛下心爱的亲人到这里来', 'pens', 9, { cx: 214, cy: 148, z: 0.86 }],
  ['他没有责怪他们', 'low', 6, { up: 1, cx: 250, cy: 152, z: 1.5 }],
  ['那件事是什么', 'low', 5, { up: 1, cx: 183, cy: 152, z: 3.1 }],
  ['他又想到身体', 'mind', 8, { off: 1, cx: 204, cy: 176, z: 1.6 }],
  ['吃草的人旁边', 'graze', 7, { cx: 214, cy: 192, z: 1.75 }],
  ['河边有人一遍一遍地洗', 'ford', 8, { cx: 206, cy: 172, z: 1.35 }],
  ['说着说着，太阳落山了', 'night', 6, { cx: 200, cy: 142, z: 0.95 }],
  ['林子里点起了祭火', 'nightFire', 7, { cx: 256, cy: 166, z: 1.5 }],
  ['王子住了下来', 'nightFire', 9, { days: 1, cx: 200, cy: 136, z: 0.9 }],
  ['然后他走了', 'leave', 5, { lx: 236, cx: 236, cy: 158, z: 1.8 }],
  ['有人放下柴', 'leave', 7, { lx: 330, f: 1, cx: 216, cy: 158, z: 1.15 }],
  ['王子看见这些束着发辫', 'tree', 7, { lx: 214, come: 1, cx: 206, cy: 142, z: 1 }],
  ['最年长的那一位先开口', 'tree', 6, { talk: 1, cx: 174, cy: 156, z: 1.9 }],
  ['你一来，修行林就好像满了', 'hollow', 8, { off: 1, cx: 200, cy: 150, z: 1.02 }],
  ['老人指给他看近处的雪山', 'north', 8, { cx: 200, cy: 144, z: 1.15 }],
  ['就算要走，也该往北走', 'treeStay', 6, { point: 1, talk: 1, cx: 160, cy: 148, z: 1.7 }],
  ['老人又想，是不是这里有谁', 'treeStay', 6, { point: 0, talk: 0.4, bow: 1, cx: 128, cy: 158, z: 2.1 }],
  ['王子说，他们待他这个客人', 'treeStay', 6, { bow: 0, talk: 0, cx: 236, cy: 154, z: 1.55 }],
  ['一想到我要离开你们走了', 'treeStay', 6, { cx: 214, cy: 150, z: 2.8 }],
  ['他才刚刚离开过一次亲人', 'bye', 7, { cx: 200, cy: 150, z: 1.25 }],
  ['可是你们的法是为了升天', 'roads', 9, { cx: 210, cy: 146, z: 1.05 }],
  ['没有人生气', 'treeAsh', 6, { bow: 1, cx: 200, cy: 160, z: 1.35 }],
  ['人群里有一个很高的婆罗门', 'treeAsh', 7, { bow: 0, ash: 1, cx: 306, cy: 144, z: 2.1 }],
  ['聪明人，你的决心真是了不起', 'treeAsh', 6, { talk: 2, cx: 268, cy: 146, z: 1.6 }],
  ['他抬起手，指的是南边', 'treeAsh', 7, { point: 2, cx: 330, cy: 140, z: 1.25 }],
  ['然后他又看了王子一眼', 'arada', 9, { cx: 214, cy: 150, z: 1.1 }],
  ['有一天王子自己会做世人的老师', 'teach', 8, { cx: 200, cy: 142, z: 1 }],
  ['好极了，', 'treeLast', 7, { lx: 512, left: 1, bow: 0.6, cx: 396, cy: 152, z: 1.25 }],
  ['人们送走了他，又回到林子里', 'back', 7, { cx: 190, cy: 160, z: 1.15 }],
  ['那条往南的路上', 'south', 8, { cx: 200, cy: 146, z: 1.2 }],
  ['另一条路上，车匿牵着', 'empty', 8, { x: 230, cx: 200, cy: 156, z: 1.25 }],
]);

/** 本章的配角：苦行林里的人和他们的妻子 */
const P = (skin, hair, cloth, shade, sash, more) => ({ skin, hair, top: null, edge: '#e0c48a', cloth, shade, sash, gown: 0, ...more });
const CAST = {
  guide: P('#9c6641', '#6b4a36', '#c98a4a', '#a06a34', '#6f7f4a', { bun: 1, beard: '#6b4a36', robe: 1 }), // 带路的那位苦行者
  elder0: P('#a8714a', '#efe9dd', '#b98a5a', '#94693f', '#8a5a34', { bun: 1, beard: 1, robe: 1 }), // 最年长的那位
  ashman: P('#a89a8c', '#7a6a5c', '#8f7a5a', '#705e44', '#b9ad98', { bun: 1, robe: 1 }), // 睡在灰里的高个子婆罗门
  wife: P('#a87048', '#2a1c20', '#b58a5c', '#937044', '#7f8a56', { top: '#c9a274', bun: 1, gown: 1 }), wife2: P('#94603d', '#5a4a42', '#8f9a6a', '#727c50', '#c98a4a', { top: '#a6b080', bun: 1, gown: 1 }),
};
const CROWD = ['ascetic', 'wife', 'ascetic3', 'ascetic2', 'brahmin', 'wife2'];

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, tree, cam, u1, curve, shape, flat, siddhartha, kanthaka, deer, leafhut, rock, dusky, baby, grass, petals } = S;
  const moving = (p, B, k, e = 1.5) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  /** 王子：一团光，和落在地上的一圈亮 */
  const prince = (x, y, now, { r = 13, bright = 1, ground = 236 } = {}) => { if (ground) { g.save(); g.translate(x, ground); g.scale(1, 0.24); glow(0, 0, r * 4.8, 0.75); g.restore(); } siddhartha(x, y, now, { r, bright, cool: 1 }); };
  const peacock = (x, y, k, now, f = 1) => put(x, y, k, () => { const c = Math.max(0, Math.sin(now * 1.6)); for (let n = 0; n < 9; n++) { const t = -2.95 + n * 0.2, l = 62 + (n % 2) * 6; limb([[-6, -26], [-6 + Math.cos(t) * l, -26 + Math.sin(t) * l * 0.85]], '#3a8a6a', 5); oval(-6 + Math.cos(t) * l, -26 + Math.sin(t) * l * 0.85, 6, 5, '#e0b04a'); oval(-6 + Math.cos(t) * l + 1, -26 + Math.sin(t) * l * 0.85, 3.2, 2.8, '#2a5fb0'); } limb([[-1, -14], [-2, 0]], '#8a6a4a', 2.2); limb([[5, -14], [5, 0]], '#8a6a4a', 2.2); oval(0, -22, 15, 9.6, '#2a78a8', -0.2); limb([[9, -26], [15, -44], [16, -52 - c * 3]], '#2a6fb0', 6); oval(17, -54 - c * 3, 5, 4.6, '#2a6fb0'); poly([[21, -56 - c * 3], [28, -54 - c * 5], [21, -52 - c * 2]], '#e0b04a'); for (const d of [-3, 0, 3]) limb([[16, -58 - c * 3], [16 + d, -66 - c * 3]], '#3a8a6a', 1.4); }, 0, f);
  const cow = (x, y, k, now, f = 1, milk = 0) => put(x, y, k, () => { const h = Math.sin(now * 0.9 + x) * 1.5; for (const [u, q] of [[-20, '#d8ccb6'], [15, '#d8ccb6'], [-15, '#f7f0e2'], [21, '#f7f0e2']]) { limb([[u, -26], [u, -2]], q, 6.4); limb([[u, -1], [u + 2, -1]], '#6a5a52', 4.6); } if (milk) { oval(-4, -20, 8, 6, '#eebfb0'); for (const u of [-7, -1]) { limb([[u, -15], [u, -4]], '#ffffff', 1.8); } shape('#b8743f', () => { g.moveTo(-17, -9); g.lineTo(9, -9); g.lineTo(5, 1); g.lineTo(-13, 1); }); oval(-4, -9, 13, 3.4, '#fffaf0'); } oval(0, -35, 30, 15, '#f7f0e2'); limb([[-29, -40], [-35, -18 + Math.sin(now * 2 + x) * 2]], '#d8ccb6', 3); poly([[14, -44], [30, -54 + h], [36, -40 + h], [24, -28]], '#f7f0e2'); oval(35, -47 + h, 10, 8, '#f7f0e2'); oval(42, -43 + h, 5, 4.6, '#e3b9a6'); limb([[27, -50 + h], [20, -51 + h]], '#d8ccb6', 4); for (const u of [0, 7]) curve('#cbb68e', 3.4, () => { g.moveTo(30 + u, -54 + h); g.quadraticCurveTo(27 + u * 2, -63 + h, 32 + u, -69 + h); }); }, 0, f);
  const wood = (x, y, k = 1) => put(x, y, k, () => { for (let n = 0; n < 5; n++) limb([[-22, -3 - n * 3.4], [22, -4 - n * 3.2 + (n % 2) * 2]], n % 2 ? '#8a5a34' : '#a8743f', 4); limb([[-6, 1], [-6, -18]], '#d8c09a', 2); for (const u of [10, 16]) oval(u, -20, 3.4, 3, '#f7b7c0'); });
  /** 祭坛：三层砖，上面一堆火 */
  const altar = (x, y, k, now, h = 34) => { put(x, y, k, () => { for (let n = 0; n < 3; n++) box(-32 + n * 5, -9 - n * 9, 64 - n * 10, 9, ['#96603c', '#b07548', '#c98a5a'][n]); }); blaze(x, y - 26 * k, 30 * k, h * k, now); for (let n = 0; n < 5; n++) { const u = u1(now * 0.13 + n / 5); oval(x + Math.sin(now * 0.7 + n * 2) * 8 + u * 22, y - 66 * k - u * 130, 7 + u * 18, 5 + u * 11, `rgba(120,110,112,${0.24 * (1 - u)})`); } };
  const sitter = (who, x, y, now, o = {}) => person(who, x, y, { sit: 1, seat: 14, legs: 'cross', breath: Math.sin(now * 1.1 + x) * 0.7, ...o });
  const smokeTrees = () => { for (const x of [-60, 330]) shape('rgba(60,50,56,.35)', () => { g.moveTo(x - 9, 230); g.lineTo(x - 7, 60); g.lineTo(x + 9, 60); g.lineTo(x + 12, 230); }); };

  /** 大树下送别 */
  const farewell = ({ now, p, B }) => {
    const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [60, 26, 16] });
    lens(v, 1, () => {
      put(246, 234, 2.1, () => tree(0, 0, 1, '#5f9f68', '#4a8455')); for (let n = 0; n < 16; n++) oval(180 + RN[n] * 130, 16 + RN[n + 9] * 88, 4, 3.6, n % 2 ? '#f7dfa0' : '#fdf3de');
      if (p.left >= 0.01) prince(p.lx, 158 - 10 * p.left, now, { r: 13 - 2 * p.left });
      const c = p.come, st = c < 0.97 ? now * 5 : null, who = [['ascetic', 60, 1, 0], ['wife', 24, 1, 1], ['ascetic2', -14, 1, 2], ['brahmin', 374, -1, 3], ['ascetic3', 410, -1, 4], ['wife2', 448, -1, 5]];
      for (const [w, x, f, n] of who) person(w, x - (1 - c) * 190, 236 + (n % 3) * 3, { face: c < 0.97 || p.left > 0.7 ? 1 : f, step: st === null ? null : st + n, nod: 0.06 + 0.3 * p.bow, lean: 0.04 + 0.12 * p.bow, h1: p.bow > 0.3 ? [20, -64] : [12, -46], h2: p.bow > 0.3 ? [18, -62] : undefined, breath: Math.sin(now * 1.2 + n) * 0.6 });
      const t1 = p.talk > 0.05 && p.talk < 1.5 ? Math.min(1, p.talk) : 0, pt = p.point > 0.05 && p.point <= 1.01 ? p.point : 0; person('elder0', 118 - (1 - c) * 190, 240, { step: st, lean: 0.1 + 0.1 * p.bow, nod: 0.06 + 0.22 * p.bow, h1: pt ? [lerp(24, -22, pt), lerp(-60, -78, pt)] : t1 ? [32, -60 - Math.sin(now * 1.8) * 4] : [18, -48], h2: [15, -46] });
      if (!pt) limb([[118 - (1 - c) * 190 + 16, 241], [118 - (1 - c) * 190 + 16, 176]], '#8a5a34', 3.2);
      if (p.ash > 0.02) { const x = lerp(520, 308, p.ash), go = p.ash < 0.97, q = p.point > 1.02 ? ramp(p.point, 1, 2) : 0; person('ashman', x, 241, { k: 1.17, face: -1, step: go ? now * 5 : null, nod: 0.06 * (1 - q), h1: q > 0.02 ? [lerp(26, -34, q), lerp(-50, -76, q)] : p.talk > 1.4 ? [32, -62 - Math.sin(now * 1.8) * 4] : [13, -46], h2: [16, -44] }); const bx = x - 22, by = 200; put(bx, by, 1, () => { shape('#9a5a34', () => { g.moveTo(-5, -11); g.lineTo(5, -11); g.quadraticCurveTo(4, -6, 10, 0); g.quadraticCurveTo(11, 11, 0, 11); g.quadraticCurveTo(-11, 11, -10, 0); g.quadraticCurveTo(-4, -6, -5, -11); }); limb([[-6, -11], [6, -11]], '#c98a5a', 2.4); curve('#c98a5a', 1.8, () => { g.moveTo(-5, -11); g.quadraticCurveTo(0, -21, 5, -11); }); }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.3 + n / 5); oval(x - 14 + RN[n] * 30, 150 + u * 80, 1.4, 1.4, `rgba(214,206,196,${0.8 * (1 - u)})`); } }
      if (p.left < 0.01) prince(p.lx, 158, now);
    });
  };
  /** 祭火照着的林子；days 一夜一夜过去 */
  const night = ({ now, p, B }) => {
    const v = cam(p, now), dusk = p.dusk > 0.5, d = p.days; S.forest(v, now, { time: dusk ? 'dusk' : 'night', deep: 0.3, ground: dusk ? '#7a6a56' : '#2f3a58' });
    if (!dusk && d > 0.001) lens(v, 0.14, () => { for (const [o, r] of [[0, 14], [1, 13], [2, 11]]) { const x = 40 + (d * 3 - o) * 340, y = 60 - Math.sin(cl((x - 40) / 340) * Math.PI) * 40; if (x > 20 && x < 400) { glow(x, y, 80, 0.5, '200,215,255'); oval(x, y, r, r, '#f3eedb'); } } });
    lens(v, 1, () => { smokeTrees(); if (dusk) { glow(330, 196, 170, 0.7, '255,170,90'); } leafhut(30, 232, 1.2, dusk ? 0 : 1); leafhut(430, 232, 1.3, dusk ? 0 : 1); if (dusk) { person('guide', 268, 236, { face: -1, nod: 0.1 }); prince(206, 160, now); person('ascetic', 92, 236, { h1: [14, -46], step: now * 3 }); person('wife', 366, 238, { face: -1, h1: [18, -50], h2: [14, -48] }); return; }
      altar(296, 238, 1.05, now, 44); altar(110, 238, 0.8, now, 34); const ch = Math.sin(now * 2.6) * 0.05; sitter('ascetic2', 248, 244, now, { nod: 0.1 + ch, h1: [22, -42], h2: [20, -40] }); sitter('ascetic', 346, 246, now, { face: -1, nod: 0.1 - ch, h1: [22, -42], h2: [20, -40] }); sitter('ascetic3', 386, 250, now, { face: -1, nod: 0.1 + ch }); person('brahmin', 74, 240, { h1: [30, -58 + Math.sin(now * 2) * 3], h2: [24, -54] }); sitter('guide', 146, 247, now, { face: -1, nod: 0.12 - ch, h1: [22, -42], h2: [20, -40] }); prince(206, 176, now); for (let n = 0; n < 14; n++) { const u = u1(RN[n] + now * 0.2); oval(296 + (RN[n + 9] - 0.5) * 50 + Math.sin(now * 2 + n) * 6, 200 - u * 150, 1.6, 1.6, `rgba(255,190,100,${1 - u})`); } });
  };

  return {
    path({ now, p, B }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.8 });
      lens(v, 1, () => { poly([[-1500, 236], [1900, 236], [1900, 256], [-1500, 256]], '#d8c08f'); for (let n = 0; n < 30; n++) oval(-400 + n * 40, 241 + RN[n] * 11, 5, 2, '#c4a873'); prince(p.lx, 164, now); leafhut(360, 232, 1); deer(290, 236, 1.05, now, -1, 0); deer(326, 240, 0.9, now, -1, 1); });
    },
    /** 院子：鹿、叶子屋、扛担子的人、孔雀和牛 */
    yard({ now, p, B }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.3, ground: '#c2b482' }); const lit = p.awe;
      lens(v, 1, () => { oval(240, 262, 620, 26, '#cdbf8e'); leafhut(66, 230, 1.15); leafhut(462, 230, 1.35); leafhut(880, 230, 1.2); tree(560, 230, 1.4, '#5fa06a', '#4d8a58');
        if (lit > 0.02) glow(p.lx, 160, 420, 0.6 * lit, '255,232,160');
        for (const [x, y, k, f, q] of [[40, 240, 1, 1, 1], [4, 246, 1.1, 1, 0], [178, 238, 0.9, -1, 0], [216, 252, 1, -1, 0], [-50, 240, 1, 1, 1]]) deer(x, y, k, now, f, q && p.lx < 60 ? 1 : 0);
        const nd = 0.04 + 0.34 * p.bow, pr = p.bow > 0.4, hand = pr ? { h1: [20, -64], h2: [18, -62] } : lit > 0.4 ? { h1: [24, -74], h2: [18, -60] } : null;
        person('ascetic', 262, 236, { face: -1, nod: nd, lean: 0.12 * p.bow, ...(hand ?? { h1: [8, -76], h2: [-6, -76] }) }); if (!pr) { limb([[224, 160], [300, 160]], '#8a5a34', 4); for (const x of [226, 298]) { limb([[x, 160], [x - 5, 184]], '#d8c09a', 1.4); limb([[x, 160], [x + 5, 184]], '#d8c09a', 1.4); shape('#b8743f', () => { g.moveTo(x - 11, 183); g.lineTo(x + 11, 183); g.quadraticCurveTo(x + 9, 199, x, 199); g.quadraticCurveTo(x - 9, 199, x - 11, 183); }); } } else for (const x of [292, 314]) S.bowl(x, 246, 1);
        person('wife', 330, 238, { face: -1, nod: nd, ...(hand ?? { h1: [16, -48], h2: [13, -46] }) }); person('guide', 404, 240, { face: -1, nod: nd, ...(hand ?? {}) });
        for (const [w, x, q] of [['brahmin', 356, 0], ['ascetic3', 440, 1], ['ascetic2', 482, 2]]) { const xx = x + 80 + (1 - p.run) * 190, go = p.run > 0.02 && p.run < 0.97; person(w, xx, 242, { face: -1, step: go ? now * 9 + q : null, lean: go ? 0.18 : 0.04, nod: nd, h1: [25, -48], h2: [18, -45] }); if (p.run > 0.02) wood(xx - 24, 199, 0.8); }
        cow(738, 244, 1.05, now, -1, p.run > 0.9 ? 1 : 0); peacock(610, 250, 1.05, now, -1); peacock(830, 252, 0.85, now, -1); prince(p.lx, 162, now, { bright: 1 + 0.5 * lit }); });
    },
    /** 一处一处走过去看。x 王子走到哪，带路的人在他左边 */
    works({ now, p, B }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.2, ground: '#a9b878' });
      lens(v, 1, () => { for (let n = 7; n < 16; n++) if (n < 13) tree(n * 118 - 40, 228, 1.1 + RN[n] * 0.4, '#5fa06a', '#4d8a58'); leafhut(-40, 230, 1.2); leafhut(730, 230, 1.15);
        // 拾谷粒的、吃草的
        for (let n = 0; n < 14; n++) oval(236 + n * 6, 244 + RN[n] * 7, 2, 1.4, '#e9c860'); person('ascetic3', 262, 238, { sit: 0.9, seat: 17, lean: 0.5, nod: 0.3, h1: [38 + Math.sin(now * 2.4) * 3, -5 - Math.max(0, Math.sin(now * 2.4)) * 10], h2: [16, -26] }); for (const [x, o] of [[312, 0], [222, 2]]) { const pk = Math.max(0, Math.sin(now * 4 + o)); put(x, 246, 1.2, () => { oval(0, -6, 7, 4.6, '#fdf3de'); oval(6, -9 + pk * 6, 3.4, 3.2, '#fdf3de'); limb([[-1, -2], [-1, 1]], '#c9803a', 1.4); limb([[2, -2], [2, 1]], '#c9803a', 1.4); poly([[-6, -7], [-14, -4], [-6, -3]], '#d9b48a'); }, 0, o ? 1 : -1); }
        deer(352, 240, 1, now, -1, 1);
        // 坐成蚁冢的人
        shape('#a5794e', () => { g.moveTo(446, 242); g.quadraticCurveTo(452, 196, 474, 178); g.quadraticCurveTo(486, 158, 500, 180); g.quadraticCurveTo(530, 196, 540, 242); }); sitter('ascetic2', 492, 236, now, { nod: 0.02 }); shape('#b98a5a', () => { g.moveTo(438, 246); g.quadraticCurveTo(450, 208, 470, 204); g.quadraticCurveTo(482, 210, 494, 207); g.quadraticCurveTo(526, 206, 546, 246); }); for (let n = 0; n < 12; n++) oval(456 + RN[n] * 76, 216 + RN[n + 20] * 24, 2.2, 1.8, '#8a6038'); for (let n = 0; n < 10; n++) { const u = u1(now * 0.05 + n / 10); oval(432 + u * 120, 247 - Math.sin(u * Math.PI) * 38, 1.7, 1.2, '#4a2e22'); } for (let n = 0; n < 4; n++) curve('rgba(255,255,244,.55)', 2, () => { const u = u1(now * 0.3 + n / 4), x = 410 + u * 120, y = 140 + n * 15; g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 7, x + 36, y); });
        // 用石头捣的、给别人做饭的
        const hit = Math.abs(Math.sin(now * 2.6)); sitter('ascetic', 650, 240, now, { lean: 0.24, nod: 0.24, h1: [36, -26 - hit * 24], h2: [30, -24 - hit * 24] }); rock(692, 243, 0.9); oval(684, 213 - hit * 24, 9, 7, '#7a6c62'); for (let n = 0; n < 5; n++) oval(680 + n * 5, 224, 2, 1.6, '#e9c860'); person('wife2', 744, 240, { h1: [26, -44 + Math.sin(now * 2) * 3], h2: [20, -40] }); blaze(776, 244, 22, 16, now); put(776, 226, 1, () => { shape('#7a4a34', () => { g.moveTo(-15, -14); g.quadraticCurveTo(-20, 3, 0, 4); g.quadraticCurveTo(20, 3, 15, -14); }); oval(0, -14, 15, 4, '#f3ead9'); }); for (let n = 0; n < 3; n++) S.bowl(800 + n * 17, 247, 0.62);
        // 火供
        altar(904, 240, 1, now, 40); person('ascetic3', 850, 240, { nod: 0.12, h1: [34, -56 + Math.sin(now * 1.8) * 4], h2: [28, -52] }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.8 + n / 5); oval(842 + (n % 3) * 5, 148 + u * 80, 1.7, 2.6, `rgba(170,220,236,${0.95 * (1 - u)})`); }
        // 住在水里的人
        box(1000, 236, 900, 700, '#4fa3ae'); oval(1004, 252, 30, 17, '#a9b878'); for (let n = 0; n < 16; n++) limb([[1016 + n * 30 + Math.sin(now + n) * 5, 244 + RN[n] * 40], [1032 + n * 30 + Math.sin(now + n) * 5, 244 + RN[n] * 40]], '#a9d8d2', 2); g.save(); g.beginPath(); g.rect(990, -200, 400, 442); g.clip(); person('ascetic2', 1062, 280, { nod: 0.05, breath: Math.sin(now) }); person('brahmin', 1116, 286, { face: -1, nod: 0.05 }); g.restore(); for (const x of [1062, 1116]) curve('#d3ecdc', 2, () => g.ellipse(x, 243, 20 + Math.sin(now * 2 + x) * 2, 4, 0, 0, TAU)); for (const [x, y, f] of [[1034, 252, 1], [1090, 258, -1]]) put(x + Math.sin(now * 0.7 + y) * 6, y, 1, () => { oval(0, 0, 12, 7, '#5f7a48'); oval(0, -2, 8, 4, '#7f9a5a'); oval(14, -1, 4.4, 3.4, '#8fa868'); limb([[-7, 5], [-11, 8]], '#8fa868', 3); limb([[7, 5], [10, 8]], '#8fa868', 3); }, 0, f); for (let n = 0; n < 3; n++) { const u = u1(now * 0.22 + n / 3); fade(Math.sin(Math.PI * u), () => { oval(1020 + n * 48 + u * 24, 266 + n * 3, 8, 3, '#dfeee6'); poly([[1013 + n * 48 + u * 24, 266 + n * 3], [1006 + n * 48 + u * 24, 262 + n * 3], [1006 + n * 48 + u * 24, 270 + n * 3]], '#dfeee6'); }); }
        const go = moving(p, B, 'x'); person('guide', p.x - 34, 242, { step: go ? now * 7 : null, nod: 0.02, h1: p.tell > 0.4 && !go ? [32, -62 - Math.sin(now * 1.8) * 3] : [10, -44], h2: undefined }); prince(p.x + 14, 160, now, { r: 12 }); });
    },
    /** 往上走的台阶：高的上天，差一点的回到人间 */
    climb({ now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { hills: null, sun: [320, 60, 20] });
      lens(v, 1, () => { flat(232, '#9cb87a'); for (let n = 0; n < 9; n++) box(60 + n * 27, 224 - n * 17, 420, 700, n % 2 ? '#ecd6ae' : '#f3e2c0'); for (let n = 0; n < 9; n++) limb([[60 + n * 27, 224 - n * 17], [87 + n * 27, 224 - n * 17]], '#d0ae78', 3); for (let n = 0; n < 6; n++) { oval(300 + n * 44, 86 + (n % 2) * 8, 44, 17, '#fff6e8'); oval(310 + n * 44, 74, 26, 14, '#fffaf0'); } S.mansion(382, 78, 0.42, { floors: 2 }); glow(382, 50, 90, 0.7);
        for (let n = 0; n < 5; n++) { const u = u1(now * 0.035 + n * 0.21), i = u * 8, x = 74 + i * 27; person(CROWD[n], x, 224 - Math.floor(i + 0.35) * 17, { k: 0.62, step: now * 3.6 + n, lean: 0.12 }); } leafhut(-14, 236, 1); person('man', 34, 240, { k: 0.7, face: -1, step: now * 3, nod: 0.1 }); person('woman', 6, 242, { k: 0.7, nod: 0.05 }); });
    },
    /** 王子站着，苦行者还等他点头；up 1 他低声说到该做的事 */
    low({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { time: 'day', deep: 0.6 });
      lens(v, 1, () => { leafhut(420, 232, 1.2); rock(300, 240, 1); prince(172, 160, now); person('guide', 262, 238, { face: -1, nod: p.up > 0.5 ? 0.16 : -0.02, lean: 0.05, h1: p.up > 0.5 ? [15, -56] : [26, -52], h2: [12, -45], breath: Math.sin(now * 1.2) * 0.7 }); person('ascetic3', 366, 236, { face: -1, k: 0.96, h1: [25, -48], h2: [18, -45] }); wood(342, 192, 0.8); deer(82, 240, 1, now, 1, 0); });
    },
    /** 天上的日子用完了：灯一盏盏暗下去，人往下落 */
    heaven({ now, p }) {
      const v = cam(p, now), f = p.fade; S.sky('dusk', v, now, { hills: null }); dusky(0.4 * f);
      lens(v, 0.6, () => { for (let n = 0; n < 10; n++) oval(-300 + n * 110, 246 + (n % 2) * 10, 90, 22, 'rgba(90,60,110,.55)'); });
      lens(v, 1, () => { glow(200, 100, 230, 0.6 * (1 - f)); S.mansion(200, 148, 0.86, { night: f > 0.6 ? 1 : 0, lit: f > 0.6 ? 1 - f : 0 }); const T = [[70, 158], [330, 160], [132, 176], [270, 178], [200, 186]]; for (let n = 0; n < 12; n++) { const x = -120 + n * 58; oval(x, 172 + (n % 3) * 9, 54, 18, f > 0.6 ? '#b48aa8' : '#fbe3cc'); oval(x + 20, 162 + (n % 2) * 8, 32, 14, f > 0.6 ? '#c29ab4' : '#fff1de'); }
        T.forEach(([x, y], n) => { const u = ramp(f, 0.22 + n * 0.11, 0.62 + n * 0.09), on = 1 - ramp(f, 0.1 + n * 0.1, 0.3 + n * 0.1), dy = u * u * 72; glow(x, y - 44 + dy, 46, 0.85 * on, '255,240,190'); sitter(['lady3', 'udayin', 'lady', 'man', 'lady2'][n], x + Math.sin(now + n) * 2 * u, y + dy, now, { k: 0.72, face: x > 200 ? -1 : 1, nod: 0.36 * u, h1: u > 0.05 && u < 1 ? [20, -76] : undefined, h2: u > 0.05 && u < 1 ? [-14, -74] : undefined }); }); });
    },
    /** 从小围栏里走出来，走进一圈更大的围栏 */
    pens({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 1.2, 7); S.sky('pale', v, now, { hills: ['#9ab4bc', '#8fae92'], y: 190 });
      const rail = (x0, x1, y, h, c, d) => { limb([[x0, y - h * 0.72], [x1, y - h * 0.72]], d, 3.4); limb([[x0, y - h * 0.32], [x1, y - h * 0.32]], d, 3.4); for (let x = x0; x <= x1 + 1; x += 22) { limb([[x, y], [x, y - h]], c, 6); oval(x, y - h, 4, 4, c); } };
      lens(v, 1, () => { flat(206, '#a3bf86'); rail(-60, 446, 208, 84, '#e0b04a', '#c08f34'); leafhut(330, 226, 1); S.townhouse(66, 226, 54, 50, 1); rail(40, 194, 218, 26, '#8a5a34', '#a8743f'); person('woman', 88, 240, { k: 0.8, h1: [24, -62 - Math.sin(now * 2.4) * 5] }); person('child', 112, 242, { k: 0.56, h1: [18, -70] }); const x = lerp(132, 300, t); person('ascetic', x, 244, { k: 0.86, step: t > 0.01 && t < 0.99 ? now * 5 : null, nod: 0.02 }); for (const u of [40, 194]) { limb([[u, 218], [u - (u < 100 ? 12 : -12), 256]], '#8a5a34', 5); } limb([[28, 258], [118, 258]], '#a8743f', 5); limb([[28, 250], [118, 250]], '#a8743f', 4); for (let q = 28; q <= 118; q += 18) limb([[q, 266], [q, 240]], '#8a5a34', 5); const cg = ramp(s, 6.6, 8); rail(-150, 560, 306, 60, '#f0c25a', '#c08f34'); for (const [a, b] of [[-60, -150], [446, 560]]) { limb([[a, 144], [b, 260]], '#c08f34', 4); limb([[a, 180], [b, 286]], '#c08f34', 4); } if (cg > 0.02) glow(x, 190, 50 * cg, 0.3); });
    },
    /** 一条绕圈的路：小孩、大人、老人，走到暗处不见了，又从亮处出来 */
    ring({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: [60, 118, 20], hills: ['#94688a', '#80627c'], y: 170 });
      lens(v, 1, () => { flat(176, '#8f8a6a'); const X = 204, Y = 214, RX = 176, RY = 40; g.beginPath(); g.ellipse(X, Y, RX, RY, 0, 0, TAU); g.strokeStyle = '#dcb98c'; g.lineWidth = 21; g.stroke(); for (const [x, y, k] of [[156, 216, 0.8], [232, 208, 0.62], [262, 224, 0.75]]) tree(x, y, k, '#6f8f62', '#5a7a52'); S.bush(196, 226, 0.9, '#7f9a5a');
        shape('#2a1f3c', () => { g.moveTo(336, 222); g.quadraticCurveTo(334, 128, 376, 122); g.quadraticCurveTo(424, 128, 426, 222); }); shape('#120c24', () => { g.moveTo(350, 222); g.quadraticCurveTo(350, 146, 377, 142); g.quadraticCurveTo(406, 146, 408, 222); }); glow(28, 196, 74, 0.9, '255,232,170');
        const q = []; for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.026), t = Math.PI - u * TAU; q.push([t, u, n]); } q.sort((a, b) => Math.sin(a[0]) - Math.sin(b[0])); for (const [t, u, n] of q) { const x = X + Math.cos(t) * RX, y = Y + Math.sin(t) * RY, k = 0.62 + 0.22 * (Math.sin(t) + 1) / 2; if (u > 0.46 && u < 0.54) continue; if (u > 0.54) { glow(x, y - 16, 12, 0.7, '226,226,255'); oval(x, y - 16, 2.4, 2.4, '#f3f1ff'); continue; } const j = Math.min(2, Math.floor(u / 0.155)); person(['child', 'man', 'oldman'][j], x, y + 5, { k: k * [0.66, 1, 0.95][j], face: 1, step: now * [6, 4, 3][j] + n, lean: [0, 0.02, 0.24][j], nod: j === 2 ? 0.1 : 0 }); } });
    },
    /** 心走了，身体就像一块木头 */
    mind({ now, p }) {
      const v = cam(p, now), o = p.off, on = 1 - o; S.forest(v, now, { time: 'day', deep: 0.6 }); dusky(0.25 + 0.3 * o);
      lens(v, 1, () => { glow(158, 196, 90, 0.8 * on); sitter('man', 158, 242, now, { nod: 0.62 * o, lean: 0.24 * o, h1: on > 0.5 ? [30, -52 - Math.sin(now * 2) * 5] : [15, -14], h2: [10, -13], breath: Math.sin(now * 1.2) * on }); const fx = lerp(162, 214, o), fy = lerp(204, 96, o); glow(fx, fy, 34, 0.9, '255,240,190'); oval(fx, fy, 5, 5, '#fff8dc'); put(268, 244, 1, () => { box(-40, -22, 80, 22, '#8a5f40', 10); limb([[-28, -15], [20, -16]], '#6d472f', 2); limb([[-14, -8], [30, -9]], '#6d472f', 2); oval(38, -11, 9, 11, '#d3a878'); oval(38, -11, 5, 6.4, '#b98a5a'); limb([[-12, -22], [-17, -34]], '#8a5f40', 6); }); });
    },
    /** 人吃草，鹿也吃草 */
    graze({ now, p }) {
      const v = cam(p, now); S.forest(v, now, { deep: 0.3, ground: '#8fb26a' });
      lens(v, 1, () => { person('ascetic3', 150, 242, { sit: 0.9, seat: 17, lean: 0.42, nod: 0.3, h1: [34, -30 + Math.sin(now * 1.6) * 9], h2: [22, -16] }); limb([[184, 212 + Math.sin(now * 1.6) * 9], [190, 200 + Math.sin(now * 1.6) * 9]], '#4f8a42', 2.4); limb([[184, 212 + Math.sin(now * 1.6) * 9], [182, 198 + Math.sin(now * 1.6) * 9]], '#5f9a4a', 2.4); deer(270, 242, 1.35, now, -1, 0.94 + Math.sin(now * 1.6) * 0.06); deer(352, 238, 1, now, -1, 1); for (let n = 0; n < 40; n++) { const x = 100 + n * 6.4, y = 246 + RN[n] * 10; poly([[x - 2, y], [x + Math.sin(now + n) * 1.5, y - 11 - RN[n + 40] * 7], [x + 2, y]], n % 2 ? '#4f8a42' : '#6fa850'); } });
    },
    /** 河边洗罪的人：洗了又洗，水只是流过去 */
    ford({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day' });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#5aa6b4'); limb([[-1600, 226], [1900, 226]], '#d3ecdc', 3); for (let n = 0; n < 34; n++) { const x = -500 + u1(RN[n] + now * 0.03) * 1400, y = 232 + RN[n + 50] * 60; limb([[x, y], [x + 22, y]], 'rgba(236,250,240,.6)', 2); } g.save(); g.beginPath(); g.rect(-600, -300, 1700, 542); g.clip(); for (const [w, x, y, f, o] of [['man', 128, 276, 1, 0], ['brahmin', 212, 282, -1, 1.4], ['farmer', 290, 274, -1, 2.6]]) { const u = 0.5 + 0.5 * Math.sin(now * 1.5 + o); person(w, x, y, { face: f, nod: 0.24 - 0.2 * u, lean: 0.16 * (1 - u), h1: [lerp(24, 9, u), lerp(-36, -96, u)], h2: [lerp(19, 2, u), lerp(-34, -94, u)] }); if (u > 0.5) for (let n = 0; n < 5; n++) { const q = u1(now * 1.4 + n / 5); oval(x + f * (4 + (n - 2) * 4), y - 96 + q * 60, 2, 3, `rgba(206,238,248,${1 - q})`); } } g.restore(); for (const x of [128, 212, 290]) curve('#d3ecdc', 2, () => g.ellipse(x, 243, 21 + Math.sin(now * 2 + x) * 2, 4, 0, 0, TAU)); S.bush(-10, 230, 1.4); S.bush(410, 230, 1.5); });
    },
    night, nightFire: night,
    /** 王子走了，林子里的人放下手里的东西跟上去 */
    leave({ now, p, B }) {
      const v = cam(p, now); S.forest(v, now, { time: 'day', deep: 0.3, ground: '#b4b87c' });
      lens(v, 1, () => { box(-1500, 238, 3400, 20, '#d8c08f'); leafhut(20, 230, 1.2); leafhut(110, 228, 0.9); altar(-40, 238, 0.7, now, 20); const f = p.f, go = f > 0.02 && f < 0.98; wood(70, 246, 1); rock(150, 246, 0.8); [['ascetic', 246, 0], ['guide', 208, 1], ['elder0', 168, 2], ['wife', 130, 3], ['ascetic3', 92, 4], ['ascetic2', 52, 5], ['brahmin', 12, 6]].forEach(([w, x, n]) => { const xx = x - (1 - f) * (150 + n * 12); person(w, xx, 246 + (n % 2) * 4, { step: go ? now * 5.4 + n : null, lean: 0.06, nod: 0.02, h1: [16, -48] }); }); prince(p.lx, 162, now); });
    },
    tree: farewell, treeStay: farewell, treeAsh: farewell, treeLast: farewell,
    /** 他走了以后的院子，空了 */
    hollow({ now, p }) {
      const v = cam(p, now), o = p.off, e = o > 0.6; S.forest(v, now, { time: 'day', deep: 0.3, ground: '#c2b482' });
      lens(v, 1, () => { oval(220, 262, 520, 26, '#cdbf8e'); leafhut(60, 230, 1.2); leafhut(350, 230, 1.3); const x = lerp(200, 520, o); glow(200, 180, 180, 0.6 * (1 - o)); [['ascetic2', 118, 1], ['wife', 152, 1], ['ascetic', 252, -1], ['brahmin', 288, -1], ['wife2', 320, -1]].forEach(([w, px, f], n) => person(w, px, 238 + (n % 2) * 4, { face: o > 0.1 ? 1 : f, nod: lerp(-0.04, 0.34, o), h1: o < 0.3 ? [22, -66] : undefined, breath: Math.sin(now + n) * 0.6 })); prince(x, 162, now, { r: 13 - 4 * o }); if (e) for (let n = 0; n < 6; n++) { const u = u1(now * 0.12 + n / 6); put(140 + n * 26 + u * 60, 244 - Math.abs(Math.sin(u * 9)) * 8, 1, () => oval(0, 0, 4.6, 2.2, '#b98a4a'), now * 2 + n); } }); dusky(0.45 * o);
    },
    /** 雪山和像台阶一样的渡口 */
    north({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { hills: null, sun: [70, 24, 16] });
      lens(v, 0.5, () => { for (const [x, h, w] of [[-240, 130, 150], [-60, 170, 170], [120, 215, 190], [310, 185, 180], [480, 150, 160], [650, 175, 180]]) { poly([[x - w, 214], [x, 214 - h], [x + w, 214]], '#9fb4c8'); poly([[x, 214 - h], [x + w, 214], [x + w * 0.24, 214]], '#88a0ba'); poly([[x - w * 0.36, 214 - h * 0.64], [x, 214 - h], [x + w * 0.38, 214 - h * 0.62], [x + w * 0.18, 214 - h * 0.56], [x + 4, 214 - h * 0.68], [x - w * 0.16, 214 - h * 0.54]], '#fbf8ef'); } });
      lens(v, 1, () => { flat(214, '#9cb87a'); box(-1600, 236, 3600, 900, '#5aa6b4'); for (let n = 0; n < 5; n++) box(132 - n * 9, 208 + n * 8, 136 + n * 18, 9, n % 2 ? '#e2d2b2' : '#f3e6cc'); for (let n = 0; n < 24; n++) { const x = -300 + u1(RN[n] + now * 0.02) * 1000, y = 252 + RN[n + 9] * 40; limb([[x, y], [x + 18, y]], 'rgba(236,250,240,.6)', 2); } person('brahmin', 166, 218, { k: 0.62, h1: [20, -64], h2: [18, -62] }); person('ascetic2', 238, 226, { k: 0.66, face: -1, h1: [20, -64], h2: [18, -62] }); person('ascetic', 206, 234, { k: 0.68, nod: 0.2, h1: [24, -40] }); for (const [x, k] of [[60, 0.9], [330, 1], [392, 1.2], [6, 1.2]]) tree(x, 232, k, '#5d9a68', '#4a8455'); });
    },
    /** 那一夜的宫里：他看了一眼睡着的母子，走了 */
    bye({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0.5 });
      lens(v, 1, () => { S.couch(150, 232, 1.2); S.sleeper('yasodhara', 146, 196, 1, now); baby(182, 190, 0.8, now, '#f3c25a', '#d39c38'); S.curtain(250, 40, 96, 190, now, { open: 0.8, c: '#7a3552', d: '#5c2540' }); siddhartha(300, 158, now, { r: 13, cool: 1, bright: 0.9 }); }); dusky(0.3);
    },
    /** 两条路：一条上到亮处又绕回来，一条平平地往远处去 */
    roads({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 1.5, 8); S.sky('dawn', v, now, { sun: null, hills: ['#a0789a', '#8a7a8a'], y: 200 });
      lens(v, 1, () => { flat(212, '#93a274'); shape('#a9b480', () => { g.moveTo(-60, 226); g.quadraticCurveTo(30, 84, 110, 84); g.quadraticCurveTo(190, 84, 250, 226); }); const R = (u) => { const a = Math.PI * (1 + u); return [98 + Math.cos(a) * 118, 214 + Math.sin(a) * 120]; }; const L1 = []; for (let i = 0; i <= 20; i++) L1.push(R(i / 20)); limb([[-8, 250], ...L1, [214, 250]], '#f0d8a4', 13); glow(98, 70, 90, 0.8); for (let n = 0; n < 5; n++) oval(66 + n * 17, 70 + (n % 2) * 4, 19, 9, '#fff6e8'); for (let n = 0; n < 6; n++) { const u = u1(n / 6 + now * 0.04), [x, y] = R(u); person(CROWD[n], x, y + 3, { k: 0.44, step: now * 4 + n, lean: u < 0.5 ? 0.12 : -0.06 }); } curve('#f0d8a4', 13, () => { g.moveTo(-8, 250); g.lineTo(212, 250); });
        poly([[214, 268], [276, 268], [352, 208], [340, 208]], '#f6e6bd'); const x = lerp(236, 344, t), y = lerp(214, 196, t); glow(346, 200, 60, 0.5 * t); prince(x, y - 30 * (1 - t), now, { r: lerp(12, 5, t), ground: 0 }); });
    },
    /** 往南：一位老师坐着，王子听过了，又往前走 */
    arada({ s, now, p }) {
      const v = cam(p, now), a = ramp(s, 0.2, 2.8), b = ramp(s, 5, 8.6); S.forest(v, now, { time: 'dusk', deep: 0.6, ground: '#8a7a5c' });
      lens(v, 1, () => { grass(150, 236, 1.3); sitter('arada', 150, 232, now, { h1: b < 0.2 ? [32, -46 - Math.sin(now * 1.8) * 3] : [17, -16], h2: [12, -15], nod: 0.06 }); for (const [w, x, n] of [['ascetic3', 74, 0], ['brahmin', 34, 1]]) sitter(w, x, 244, now, { nod: 0.1, h1: [20, -40], h2: [18, -38] }); const x = lerp(lerp(-60, 226, a), 356, b); box(-1500, 250, 3400, 12, '#b89a6c'); prince(x, 172 - 8 * b, now, { r: 12 - 3 * b }); });
    },
    /** 有一天：许多人围着那团光坐着听 */
    teach({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dawn', sun: [200, 150, 26] });
      lens(v, 1, () => { glow(200, 140, 260, 0.6, '255,236,180'); prince(200, 142, now, { r: 17, bright: 1.4, ground: 224 }); for (let n = 0; n < 8; n++) S.mini(-60 + n * 74, 224, 0.62, n); [['king', 62, 1], ['ascetic', 96, 1], ['woman', 128, 1], ['farmer', 272, -1], ['merchant', 306, -1], ['lady2', 340, -1]].forEach(([w, x, f], n) => sitter(w, x, 240 + (n % 2) * 5, now, { face: f, k: 0.8, nod: -0.08, h1: [22, -42], h2: [20, -40] })); for (const [w, x, f] of [['child', 164, 1], ['oldman', 238, -1]]) sitter(w, x, 256, now, { face: f, k: w === 'child' ? 0.56 : 0.8, nod: -0.12 }); petals(now, 0.7, undefined, 14); });
    },
    /** 大家回到火边、水里、石头旁边 */
    back({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0.2, 5), go = t < 0.98; S.forest(v, now, { time: 'day', deep: 0.3, ground: '#a9b878' });
      lens(v, 1, () => { leafhut(-20, 230, 1.2); leafhut(420, 230, 1.3); altar(96, 238, 0.85, now, 32); oval(330, 254, 92, 15, '#4fa3ae'); limb([[270, 251], [312, 251]], '#a9d8d2', 2); limb([[336, 259], [380, 259]], '#a9d8d2', 2); rock(216, 246, 0.9); const step = (n) => (go ? now * 5 + n : null); person('ascetic3', lerp(-90, 54, t), 240, { step: step(0), h1: go ? undefined : [32, -56], nod: 0.1 }); if (go) person('ascetic', lerp(40, 178, t), 242, { step: step(1), nod: 0.1 }); else { const hit = Math.abs(Math.sin(now * 2.6)); sitter('ascetic', 176, 242, now, { lean: 0.24, nod: 0.24, h1: [36, -26 - hit * 22], h2: [30, -24 - hit * 22] }); oval(210, 215 - hit * 22, 9, 7, '#7a6c62'); } g.save(); g.beginPath(); g.rect(-400, -200, 1200, 456); g.clip(); person('ascetic2', lerp(150, 330, t), lerp(242, 288, ramp(t, 0.7, 1)), { step: step(2), nod: 0.08 }); g.restore(); if (!go) curve('#d3ecdc', 2, () => g.ellipse(330, 256, 21 + Math.sin(now * 2) * 2, 4, 0, 0, TAU)); });
    },
    /** 往南的路 */
    south({ s, now, p }) {
      const v = cam(p, now), t = ramp(s, 0, 8); S.wild(v, now, { time: 'dusk', sun: [90, 118, 18] });
      lens(v, 1, () => { shape('#dcb98c', () => { g.moveTo(90, 330); g.bezierCurveTo(150, 262, 330, 256, 250, 236); g.quadraticCurveTo(206, 226, 226, 213); g.lineTo(232, 213); g.quadraticCurveTo(222, 226, 276, 234); g.bezierCurveTo(390, 256, 250, 268, 220, 330); }); const Q = [[150, 208], [246, 200], [262, 196], [229, 204]], i = Math.min(2, Math.floor(t * 3)), u = t * 3 - i, x = lerp(Q[i][0], Q[i + 1][0], u), y = lerp(Q[i][1], Q[i + 1][1], u); prince(x, y - 18 * (1 - t), now, { r: lerp(12, 4, t), ground: 0 }); tree(40, 244, 1.5, '#7f8f62', '#6a7a56'); tree(372, 246, 1.7, '#7f8f62', '#6a7a56'); deer(108, 246, 1, now, 1, 0); deer(330, 250, 0.95, now, -1, 0); });
    },
    /** 另一条路上：车匿和空了鞍的白马 */
    empty({ now, p, B }) {
      const v = cam(p, now), X = p.x, go = moving(p, B, 'x') ? 1 : 0; S.wild(v, now, { time: 'night', sun: [70, 34, 15] });
      lens(v, 1, () => { box(-1600, 228, 3600, 24, '#46507a'); for (let n = 0; n < 26; n++) limb([[-500 + n * 48, 233 + RN[n + 9] * 15], [-488 + n * 48, 233 + RN[n + 9] * 15]], '#5a6692', 2.4); kanthaka(X, 240, 1.05, now, { face: -1, go: go * 0.42, pace: 5, nod: 0.5, night: 1, hand: [98, -44] }); glow(X - 126, 186, 46, 0.6, '255,240,196'); person('chandaka', X - 106, 243, { face: -1, step: go ? now * 5 : null, lean: 0.14, nod: 0.36, h1: [25, -50], h2: [15, -47] }); S.cloth(X - 127, 200, 0.5, '#e3bf94', '#c09a6c'); oval(X - 126, 189, 4, 4, '#fffdf2'); }); dusky(0.3);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
