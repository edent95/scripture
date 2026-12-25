// 《申命记》第 34 章，「讲成故事」的写法：摩西一个人上山，看见整块地，不能过去；没有人知道他的坟在哪里；约书亚往河边走去。整个摩西故事的收尾，写得安静。
// 上帝只有光。摩西的死不画：只有靠在石头上的杖。山用 sinai-stage.js，约旦河用 joshua-stage.js，法老的大殿用 exodus-stage.js；从山上看下去的那块地画在这里（land）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { EXODUS_FOLK, PALACE, exodusStage } from './exodus-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...EXODUS_FOLK, ...JOSHUA_FOLK,
  mum: { ...FOLK.woman, cloth: '#96528a', top: '#96528a', shade: '#743d6c', sash: '#f3c9b0', wrap: '#f2cddb', band: '#c9748f' },
  dad: { ...FOLK.brother, cloth: '#6f7f9a', top: '#6f7f9a', shade: '#556379', sash: '#e0c890' },
  sister: { ...FOLK.woman, cloth: '#4f8f8a', top: '#4f8f8a', shade: '#3a6f6b', sash: '#f0c46a', wrap: '#a9d0c8', band: '#4f8f8a' },
};
const PEAK = { cx: 200, cy: 150, z: 0.85, light: 0, nod: 0, wind: 0.5 };
const TRAIL = { cx: 200, cy: 160, z: 0.95, u: 0.02 };
const LAND = { cx: 200, cy: 150, z: 1, sun: 0 };
const START = {
  camp: { cx: 200, cy: 150, z: 0.9, x: 40 }, campB: { cx: 200, cy: 160, z: 1.2, x: 176 }, nebo: { cx: 160, cy: 150, z: 1 }, neboW: { cx: 200, cy: 140, z: 0.85 }, trail: TRAIL, trailB: { ...TRAIL, cx: 200, cy: 180, z: 1.4, u: 0.24 }, before: { cx: 180, cy: 150, z: 0.9 },
  top: { ...PEAK, cx: 220, z: 0.75 }, topB: { ...PEAK, cx: 220, cy: 130, z: 0.9 }, land: { ...LAND, cx: 640, cy: 130, z: 0.95 }, landB: { ...LAND, cx: 60, cy: 160, z: 1.1 },
  oath: { ...PEAK, z: 1.1, light: 0.3 }, abram: { cx: 200, cy: 150, z: 0.9 }, below: { cx: 200, cy: 150, z: 1.2 }, near: { ...PEAK, cx: 190, cy: 160, z: 1.6, light: 0.6 }, cross: { ...LAND, cx: 200, cy: 170, z: 1.5 }, beg: { cx: 200, cy: 150, z: 0.95 }, long: { ...PEAK, z: 1.2 },
  back: { cx: 200, cy: 150, z: 1 }, nile: { cx: 200, cy: 150, z: 0.95 }, thorn: { cx: 200, cy: 150, z: 0.95 }, sea: { cx: 200, cy: 130, z: 0.85 }, slabs: { cx: 200, cy: 150, z: 0.95 }, turn: { ...PEAK, cx: 190, cy: 160, z: 1.5, wind: 1 }, gone: { ...PEAK, z: 1.1, light: 1 }, goneB: { ...PEAK, cx: 230, cy: 180, z: 1.6, light: 0.5 },
  valley: { cx: 200, cy: 150, z: 0.85, dry: 0 }, valleyB: { cx: 200, cy: 170, z: 1.2, dry: 0 }, strong: { cx: 200, cy: 150, z: 1.2 },
  watch: { cx: 200, cy: 150, z: 0.9 }, mourn: { cx: 200, cy: 160, z: 0.95 }, noise: { cx: 200, cy: 150, z: 1 }, ask: { cx: 200, cy: 150, z: 0.95 }, days: { cx: 200, cy: 150, z: 0.9 },
  lost: { cx: 200, cy: 150, z: 0.9 }, hands: { cx: 200, cy: 150, z: 1.1 }, wise: { cx: 200, cy: 150, z: 1.4, light: 0 }, face: { cx: 200, cy: 140, z: 0.9, turn: 0 }, hear: { cx: 180, cy: 150, z: 0.95 },
  none: { cx: 200, cy: 140, z: 1.05 }, king: { cx: 200, cy: 150, z: 0.9 }, seen: { cx: 200, cy: 130, z: 1 }, alone: { cx: 200, cy: 90, z: 0.9 }, shine: { ...LAND, cx: 330, cy: 160, z: 1.1 }, river: { cx: 160, cy: 150, z: 0.85, x: -60 },
};
export const BEATS = chain(START, [
  ['天还没有亮，摩西拿起杖', 'camp', 8, { cx: 150, cy: 168, z: 1.25, x: 116 }],
  ['经过约书亚的帐篷', 'campB', 7, { cx: 226, cy: 176, z: 1.75 }],
  ['也告诉过他，他会死在山上', 'nebo', 7, { cx: 216, cy: 136, z: 0.85 }],
  ['山叫尼波山，最高的地方叫', 'neboW', 7, { cx: 256, cy: 72, z: 1.35 }],
  ['路上全是石头。他用杖点一点', 'trailB', 8, { cx: 176, cy: 182, z: 1.95, u: 0.3 }],
  ['从前他上山，山下总有人等他回来', 'before', 7, { cx: 230, cy: 156, z: 1.15 }],
  ['太阳出来的时候，他站到了山顶上', 'top', 8, { cx: 206, cy: 146, z: 1.05, wind: 1 }],
  ['耶和华（上帝的名字）就在那里', 'topB', 8, { cx: 240, cy: 134, z: 1.1, light: 1 }],
  ['先是北边。山一层叠着一层', 'land', 9, { cx: 880, cy: 118, z: 1.2 }],
  ['近一些是青青的坡和谷', 'land', 8, { cx: 620, cy: 158, z: 1.35 }],
  ['山的后面有一道亮亮的线', 'land', 8, { cx: 380, cy: 104, z: 1.75 }],
  ['南边是一大片干旱的黄土地', 'land', 8, { cx: -260, cy: 140, z: 1.1 }],
  ['棕树小得像草', 'landB', 8, { cx: 236, cy: 180, z: 3 }],
  ['河从中间流过去', 'landB', 8, { cx: 240, cy: 150, z: 0.85 }],
  ['耶和华对他说，这就是起过誓', 'oath', 7, { cx: 206, cy: 156, z: 1.5, light: 1, nod: -0.1 }],
  ['那时候，他只有几顶帐篷', 'abram', 8, { cx: 200, cy: 160, z: 1.2 }],
  ['他们的帐篷已经数不清了', 'below', 8, { cx: 200, cy: 150, z: 0.8 }],
  ['「我让你亲眼看见了，」', 'near', 7, { cx: 196, cy: 154, z: 2.7, light: 0.8 }],
  ['「你却不能过到那里去。」', 'cross', 8, { cx: 200, cy: 158, z: 0.82 }],
  ['从前，摩西求过他', 'beg', 7, { cx: 196, cy: 174, z: 1.45 }],
  ['他站在风里，看了很久', 'long', 9, { cx: 216, cy: 130, z: 0.68, wind: 1 }],
  ['后来他转过身，朝来的那一边', 'back', 8, { cx: 180, cy: 146, z: 0.85 }],
  ['芦苇里漂着一只箱子', 'nile', 9, { cx: 186, cy: 170, z: 1.3 }],
  ['一丛荆棘着了火', 'thorn', 9, { cx: 214, cy: 166, z: 1.35 }],
  ['一片海，在夜里分开了', 'sea', 9, { cx: 206, cy: 164, z: 1.2 }],
  ['一座冒烟的山。他抱着两块石版', 'slabs', 9, { cx: 190, cy: 168, z: 1.45 }],
  ['风把他的衣角吹了起来', 'turn', 7, { cx: 200, cy: 158, z: 1.9 }],
  ['耶和华的仆人摩西就死在那里', 'gone', 9, { cx: 214, cy: 146, z: 0.95, light: 0.7 }],
  ['山顶上，风还在吹', 'goneB', 8, { cx: 236, cy: 190, z: 2.1, light: 0.2 }],
  ['埋葬他的，是耶和华', 'valley', 8, { cx: 200, cy: 158, z: 1.1 }],
  ['草长起来，又黄了，又长起来', 'valleyB', 9, { cx: 220, cy: 186, z: 1.9, dry: 1 }],
  ['他的眼睛没有昏花', 'strong', 8, { cx: 210, cy: 160, z: 1.8 }],
  ['山下的人望着那条路', 'watch', 8, { cx: 216, cy: 142, z: 1.1 }],
  ['在摩押平原为摩西哀哭了三十天', 'mourn', 8, { cx: 200, cy: 180, z: 1.3 }],
  ['从前没有水喝，他们围着他吵', 'noise', 7, { cx: 216, cy: 166, z: 1.4 }],
  ['一个孩子指着那座山', 'ask', 8, { cx: 176, cy: 176, z: 1.5 }],
  ['一天，又一天。三十天满了', 'days', 9, { cx: 200, cy: 158, z: 1.1 }],
  ['早上，帐篷前面的人都站着', 'lost', 7, { cx: 216, cy: 160, z: 1.2 }],
  ['摩西曾经把双手按在他身上', 'hands', 8, { cx: 206, cy: 158, z: 2.4 }],
  ['经文说，约书亚「满有智慧的灵」', 'wise', 7, { cx: 200, cy: 156, z: 2.2, light: 1 }],
  ['约书亚转过身，朝着河', 'face', 8, { cx: 190, cy: 150, z: 1.15, turn: 1 }],
  ['「以色列人就听从他，」', 'hear', 7, { cx: 206, cy: 160, z: 1.2 }],
  ['以后以色列再没有兴起一个像摩西', 'none', 8, { cx: 210, cy: 120, z: 0.72 }],
  ['在埃及，耶和华派他站到法老面前', 'king', 8, { cx: 226, cy: 160, z: 1.2 }],
  ['那些事，是「在全体以色列人眼前」做的', 'seen', 7, { cx: 200, cy: 144, z: 0.85 }],
  ['山顶上的那个早晨，没有人看见', 'alone', 9, { cx: 214, cy: 62, z: 1.7 }],
  ['现在，太阳照到了河那边', 'shine', 8, { cx: 250, cy: 166, z: 1.5, sun: 1 }],
  ['约书亚一个人往河边走去', 'river', 10, { cx: 120, cy: 146, z: 0.95, x: 70 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), X = exodusStage(S, K), H = J.H, Z = sinaiStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, above, tent, blaze, wash, ridge, rock, bush } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,30,34,.2)'); person(w, x, y, { breath: br(now, x), ...o }); };
  const rod = (x, y, h = 98) => S.staff(x, y, h, 0);
  const moses = (x, y, now, { face = 1, step = null, wind = 0, ...o } = {}) => { if (wind) { const t = Math.sin(now * 3.4), f = -face; poly([[x + 2 * f, y - 80], [x + 4 * f, y - 26], [x + (12 + 16 * wind) * f, y - 14 + t * 3], [x + (13 + 25 * wind) * f, y - 24 - t * 4], [x + (12 + 15 * wind) * f, y - 50 + t * 2]], '#823d2a'); } rod(x + 18 * face, y + 2); man('mosesold', x, y, now, { face, step, h1: [18, -56], ...o }); };

  /** 从山顶往西看见的整块地。x 往右是北：-500 干旱的南地、-240–60 盐海、230 耶利哥、380 犹大山地与大海、600 青坡、900 最北边的雪山 */
  const land = (now, sun = 0) => {
    // 大海，最远的一条亮线
    box(-1600, 104, 3700, 60, '#c9c2b0'); box(-1600, 101, 3700, 9, '#a9d3dc'); box(-1600, 101, 3700, 3, '#f6f3dc'); for (let n = 0; n < 16; n++) box(90 + n * 42 + Math.sin(now * 0.6 + n) * 6, 104 + (n % 3) * 1.6, 18, 1, 'rgba(255,255,240,.8)');
    const hill = (x0, x1, y, h, c, f, o) => { const q = [[x0, 420]]; for (let x = x0; x <= x1; x += 14) { const e = cl(Math.min(x - x0, x1 - x) / 120); q.push([x, y + (1 - e) * (1 - e) * 60 - e * h * (0.55 + 0.35 * Math.sin(x * f + o) + 0.2 * Math.sin(x * f * 2.3 + o * 3))]); } q.push([x1, 420]); poly(q, c); };
    // 北边：越远越淡
    poly([[760, 130], [840, 92], [884, 70], [916, 48], [948, 64], [990, 90], [1090, 132]], '#c3c6d0'); poly([[884, 70], [916, 48], [948, 64], [962, 74], [938, 74], [920, 66], [902, 78]], '#f6f2ea');
    hill(560, 2300, 118, 26, '#b9c0bd', 0.02, 1); hill(520, 2100, 138, 28, '#a6b3a2', 0.017, 3); hill(500, 2100, 152, 26, '#93a886', 0.021, 5); hill(470, 2100, 168, 24, '#83a06c', 0.018, 2);
    // 犹大山地
    hill(-140, 640, 126, 20, '#c2b196', 0.024, 2); hill(-160, 620, 140, 22, '#b3a27c', 0.02, 4); hill(-180, 600, 154, 18, '#a89a6c', 0.026, 1);
    // 南边的黄土
    hill(-1900, 60, 122, 30, '#e0c390', 0.016, 1); hill(-1700, 10, 146, 20, '#d9b578', 0.02, 3); hill(-1700, 20, 164, 16, '#cfa566', 0.024, 2); for (let n = 0; n < 12; n++) limb([[-760 + n * 62, 168 + (n % 3) * 9], [-730 + n * 62, 160 + (n % 3) * 9], [-690 + n * 62, 170 + (n % 3) * 9]], 'rgba(140,92,50,.3)', 2);
    // 河谷
    box(-1600, 172, 3700, 300, '#c9b27c'); poly([[-1600, 172], [-280, 172], [-200, 230], [-1600, 230]], '#d3ad6c'); poly([[120, 172], [2100, 172], [2100, 206], [300, 206]], '#b4b272'); for (let n = 0; n < 60; n++) oval(300 + RN[n] * 900, 176 + RN[n + 60] * 26, 7 + RN[n + 30] * 9, 2.2, n % 2 ? '#8fa662' : '#a3ac66');
    // 盐海和约旦河
    poly([[-300, 186], [-200, 178], [-40, 176], [40, 182], [66, 192], [30, 206], [-90, 214], [-230, 210]], '#5f9db4'); for (let n = 0; n < 9; n++) box(-240 + n * 30 + Math.sin(now * 0.7 + n) * 5, 184 + (n % 4) * 6, 18, 1.2, 'rgba(240,248,246,.6)');
    const R = [[60, 191], [110, 198], [150, 192], [196, 201], [240, 196], [290, 205], [340, 198], [400, 203], [460, 193], [530, 196], [600, 187], [700, 186], [820, 181], [1000, 184], [1300, 180], [2100, 182]]; const flow = (c, w, dy = 0) => { g.beginPath(); g.moveTo(R[0][0], R[0][1] + dy); for (let n = 1; n < R.length - 1; n++) g.quadraticCurveTo(R[n][0], R[n][1] + dy, (R[n][0] + R[n + 1][0]) / 2, (R[n][1] + R[n + 1][1]) / 2 + dy); g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); }; flow('#7d9a58', 9); flow('#5aa0b8', 4.6); flow('rgba(236,248,246,.5)', 1, -1);
    if (sun) { glow(300, 176, 260, 0.6 * sun, '255,226,150'); }
    // 耶利哥：细细的一圈墙，草一样的棕树
    put(236, 184, 1, () => { oval(0, 3, 44, 5, '#8fa65c'); for (let n = 0; n < 6; n++) box(-11 + n * 4, -9 - (n % 3) * 1.4, 3.6, 8, n % 2 ? '#d9b27c' : '#c99f66'); box(-15, -5.4, 30, 5.4, '#dcb47c'); for (const u of [-15, -2, 11]) box(u, -7.4, 4, 7.4, '#b98d58'); for (let n = 0; n < 19; n++) { const x = -40 + n * 4.6, y = 3 + (n % 3) * 1.8; if (Math.abs(x) < 16 && n % 3 < 1) continue; limb([[x, y], [x + 0.4, y - 6]], '#7a5a3a', 0.8); for (const u of [-1, 0, 1]) limb([[x + 0.4, y - 6], [x + 0.4 + u * 2.4, y - 6.6 + Math.abs(u) * 1.4]], '#4f8a4f', 1); } });
    // 河这一边：营地
    box(-1600, 226, 3700, 300, '#c2a26e'); for (let r = 0; r < 3; r++) for (let n = 0; n < 60; n++) { const x = -300 + n * 19 + (r % 2) * 9, y = 221 + r * 7; poly([[x - 5, y], [x, y - 5], [x + 6, y]], (n + r) % 4 ? '#5e4a4a' : '#8a6a52'); }
    ridge(262, 12, '#ab8260', 0.02, 1); ridge(284, 12, '#94694f', 0.016, 4);
  };
  /** 山顶的石台；人站在 y 240，石台右边是悬空的 */
  const ledge = (now) => { poly([[-1600, 900], [-1600, 190], [-300, 214], [-120, 206], [-40, 230], [40, 240], [262, 240], [296, 250], [310, 276], [352, 300], [380, 360], [470, 430], [520, 900]], '#a87a5c'); poly([[262, 240], [296, 250], [310, 276], [352, 300], [380, 360], [470, 430], [520, 900], [330, 900], [286, 330], [270, 280]], '#835a4a'); poly([[-300, 214], [-120, 206], [-40, 230], [-90, 250], [-240, 246]], '#c49672'); for (const [a, b, c, d] of [[70, 250, 130, 256], [160, 262, 230, 258], [20, 276, 90, 282], [200, 288, 250, 300]]) limb([[a, b], [c, d]], 'rgba(90,54,44,.35)', 2); for (const [x, k] of [[-14, 0.7], [44, 0.5], [250, 0.46]]) for (let n = 0; n < 6; n++) limb([[x + (n - 3) * 3, 242], [x + (n - 3) * 4.4 + (6 + Math.sin(now * 3 + n) * 3) * k * 1.6, 242 - (15 + RN[n] * 12) * k]], n % 2 ? '#8f8a52' : '#a9a060', 1.8); };
  const gust = (now, a) => { for (let n = 0; n < 7; n++) { const u = ov(now * 0.16 + RN[n + 5]), x = 560 - u * 900, y = 60 + RN[n + 15] * 150; limb([[x, y], [x + 40, y - 3], [x + 86, y + 1]], `rgba(255,250,236,${0.34 * a * Math.sin(Math.PI * u)})`, 1.6); } };
  const high = (v, now, p, f, kind = 'day') => { sky(kind, v, now, { sun: null, hills: null }); lens(v, 0.45, () => put(0, 0, 1, () => land(now))); if (p.light) { lens(v, 0.6, () => glow(330, 90, 280, 0.6 * p.light, '255,242,204')); } lens(v, 1, () => { ledge(now); f(); if (p.light) above(190, 240, 0.75 * p.light, now); gust(now, p.wind); }); };
  const peak = ({ now, p, B }) => { const v = cam(p, now); high(v, now, p, () => { rock(120, 246, 1.5, '#b98c6c', '#94694f'); moses(190, 240, now, { nod: p.nod, wind: p.wind }); }, B.set.startsWith('top') ? 'dawn' : 'day'); };
  const gone = ({ now, p }) => { const v = cam(p, now); high(v, now, p, () => { rock(250, 246, 1.9, '#b98c6c', '#94694f'); limb([[196, 244], [239, 158]], '#8a5a34', 3.4); }); };
  const landSet = ({ now, p }) => { const v = cam(p, now); sky('day', v, now, { sun: null, hills: null }); lens(v, 1, () => land(now, p.sun)); };
  const dim = { x0: -900, x1: 1300 };
  /** 天没亮的营地 */
  const camp = ({ now, p, B }) => { const v = cam(p, now), stop = B.set === 'campB'; sky('night', v, now, { sun: [80, 40, 12], hills: ['#2c3160', '#232650'] }); lens(v, 0.6, () => Z.mount(now, { x: 390, y: 220, k: 0.7, tone: 'night' })); lens(v, 1, () => { flat(222, '#3a3a60'); Z.camp(now, { ...dim, y: 240, rows: 3, k: 1, lit: 0.15, people: 0, c: '#4a4464', d: '#363250' }); tent(stop ? 296 : -30, 250, 1.35, stop ? 0.22 : 0, '#54486a', '#3d3552'); if (!stop) tent(330, 250, 1.2, 0, '#4a4260', '#363050'); glow(p.x, 190, 90, 0.4, '200,215,255'); if (stop) { limb([[214, 254], [220, 156]], '#7a5236', 3); poly([[214, 158], [220, 142], [225, 158]], '#a9b0c4'); } const mv = Math.abs(B.p.x - p.x) > 0.8; moses(p.x, 258, now, { step: mv ? now * 4 : null, nod: stop ? 0.1 : 0.06 }); }); };
  const PATH = [[96, 246], [172, 206], [150, 178], [214, 140], [236, 108], [262, 60]], pathAt = (u) => { const q = cl(u, 0, 0.999) * 5, i = Math.floor(q), t = q - i; return [lerp(PATH[i][0], PATH[i + 1][0], t), lerp(PATH[i][1], PATH[i + 1][1], t)]; };
  /** 尼波山：山在右边，路折上去；u 摩西走到哪（null 没有人） */
  const nebo = (v, now, tone, kind, u, o = {}) => { sky(kind, v, now, { sun: o.sun ?? null, hills: kind === 'night' ? ['#2c3160', '#232650'] : kind === 'dusk' ? ['#7f5a80', '#64456a'] : ['#b5a08c', '#a58d78'] }); lens(v, 1, () => { flat(224, o.ground ?? '#c08f70'); Z.mount(now, { x: 262, y: 246, k: 0.92, tone, light: o.light ?? 0 }); limb(PATH, tone === 'night' ? 'rgba(170,176,220,.5)' : 'rgba(250,214,168,.65)', 4); if (u !== null) { const [x, y] = pathAt(u); person('mosesold', x, y, { k: 0.3, face: 1, step: now * 3, lean: 0.12, h1: [18, -56] }); limb([[x + 6, y], [x + 6, y - 30]], '#8a5a34', 1.2); } }); };
  const court = (v, now, kind, o = {}) => H.court(v, now, { kind, open: 1, lit: 0.45, fire: 10, chair: false, sun: [70, 60, 16], ...o });
  /** 坐在地上哭的人 */
  const weep = (w, x, y, f, now, n) => person(w, x, y, { face: f, sit: 0.72, seat: 18, lean: 0.36 + 0.04 * Math.sin(now * 1.1 + n), nod: 0.5, h1: n % 2 ? [19, -50] : [24, -14], h2: n % 2 ? [16, -46] : [20, -12] });
  const valley = ({ s, now, p, B }) => { const v = cam(p, now), y = B.set === 'valleyB' ? 0.5 - 0.5 * Math.cos(cl(s / 7) * Math.PI * 2) : 0, mix = (a, b) => J.mix(a, b, y); sky('day', v, now, { sun: [300, 34, 15], hills: ['#b9ac96', '#a8967c'] }); lens(v, 0.8, () => { poly([[-1500, 400], [-1500, 90], [-200, 120], [-40, 96], [90, 176], [190, 226], [240, 400]], '#a8866a'); poly([[1900, 400], [1900, 80], [560, 104], [420, 88], [320, 164], [214, 226], [160, 400]], '#927058'); poly([[-40, 96], [90, 176], [190, 226], [120, 226], [20, 170]], '#c4a07e'); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [60, 226], [200, 220], [340, 226], [1900, 236], [1900, 900]], mix('#8fa65c', '#cfae64')); glow(210, 210, 200, 0.35, '255,244,206'); for (let r = 0; r < 5; r++) for (let n = 0; n < 64; n++) { const i = r * 64 + n, x = -340 + n * 17 + RN[i] * 12, yy = 232 + r * 13, h = (9 + r * 4) * (0.7 + RN[i + 100] * 0.6), w = Math.sin(now * 1.7 + x * 0.025 + r) * (3 + r); limb([[x, yy], [x + w * 0.4, yy - h * 0.5], [x + w, yy - h]], mix(['#7f9a50', '#97b062', '#6d8a48'][i % 3], ['#c9a04c', '#e2c070', '#b98f42'][i % 3]), 1.8); } }); };
  return {
    camp, campB: camp, top: peak, topB: peak, oath: peak, near: peak, long: peak, turn: peak, gone, goneB: gone, land: landSet, landB: landSet, cross: landSet, shine: landSet, valley, valleyB: valley,
    nebo({ s, now, p }) { nebo(cam(p, now), now, 'night', 'night', 0.02 + s * 0.012, { sun: [70, 30, 12], ground: '#34365a' }); },
    neboW({ s, now, p }) { nebo(cam(p, now), now, 'dawn', 'dawn', 0.3 + s * 0.012); },
    trailB({ now, p }) { const v = cam(p, now); Z.trail(v, now, { tone: 'dawn', cloud: 0 }); lens(v, 1, () => { const a = Z.trailAt(p.u), k = a.k * 1.05, st = now * 2.6, q = 24 + Math.sin(st) * 6; person('mosesold', a.x, a.y, { k, face: a.face, step: st, lean: 0.18, nod: 0.14, h1: [q - 3, -52] }); limb([[a.x + (q + 4) * k * a.face, a.y + 1], [a.x + (q - 5) * k * a.face, a.y - 92 * k]], '#8a5a34', 2.6); }); },
    /** 从前：山下的人等他回来 */
    before({ s, now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [60, 30, 15], hills: ['#b5a08c', '#a58d78'] }); lens(v, 0.7, () => Z.mount(now, { x: 300, y: 222, k: 0.9, tone: 'day', cloud: 1, light: 0.3 })); lens(v, 1, () => { flat(226, '#d2aa74'); Z.crowd(now, { x0: -700, x1: 90, y: 246, rows: 3, n: 40, k: 1.25 }); person('joshua', 214, 256, { k: 1.04, face: 1, sit: 1, seat: 20, nod: -0.24, breath: br(now) }); rock(208, 258, 1.1, '#b08a70', '#8f6c58'); for (const [w, x] of [['elder', 110], ['aaron', 146]]) man(w, x, 252, now, { face: 1, nod: -0.2 }); }); },
    abram({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { flat(224, '#34365a'); tent(80, 246, 1.15, 0.6, '#5a4a62', '#43384e'); tent(-70, 238, 0.8, 0.2, '#4f4560', '#3c344c'); glow(236, 170, 100, 0.3, '200,215,255'); man('abraham', 236, 256, now, { face: 1, nod: -0.34, h1: [15, -52] }); }); },
    /** 从山上往下看：营地 */
    below({ now, p }) { const v = cam(p, now); lens(v, 1, () => { box(-1700, -500, 3800, 570, '#b9b274'); poly([[-1700, 10], [0, 26], [260, 6], [2100, 34], [2100, 58], [260, 34], [0, 52], [-1700, 38]], '#5aa0b8'); for (let n = 0; n < 24; n++) box(-500 + n * 60 + Math.sin(now * 0.7 + n) * 6, 28 + (n % 3) * 4, 24, 1.4, 'rgba(240,248,246,.55)'); box(-1700, 62, 3800, 900, '#cda772'); for (let r = 0; r < 11; r++) { const k = 0.34 + r * 0.07, y = 78 + r * r * 1.1 + r * 10; for (let n = 0; n < 34 - r; n++) { const w = 46 * k * 1.12, x = 200 + (n - (33 - r) / 2) * w * 1.5 + (r % 2) * w * 0.6; Z.tentlet(x, y, k * 1.25, 0, (n * 3 + r) % 5 ? '#5e4a4a' : '#8a6a52', (n * 3 + r) % 5 ? '#43363f' : '#6b5040'); if (RN[(r * 34 + n) % 400] > 0.7) Z.tiny(x + w * 0.7, y + 3, k * 0.7, n + r); } } for (let n = 0; n < 6; n++) for (let m = 0; m < 5; m++) { const u = ov(m / 5 + now * 0.07 + RN[n]); oval(20 + n * 74 + u * 10, 130 + (n % 3) * 30 - u * 46, 3 + u * 8, 2 + u * 6, `rgba(246,238,226,${0.35 * Math.sin(Math.PI * u)})`); } }); },
    beg({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [300, 24, 13], hills: ['#2c3160', '#232650'] }); lens(v, 0.8, () => { flat(208, '#2b2d56'); Z.camp(now, { ...dim, y: 236, rows: 4, k: 0.6, lit: 0.8, people: 0, c: '#3f3a58', d: '#2f2b48' }); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 266], [40, 254], [150, 240], [270, 240], [330, 262], [1900, 330], [1900, 900]], '#23244a'); limb([[120, 243], [62, 250]], '#8a5a34', 3); glow(196, 176, 90, 0.35, '200,215,255'); person('mosesold', 184, 244, { face: 1, sit: 0.76, seat: 18, lean: 0.08, nod: -0.24, breath: br(now), h1: [30, -72 + Math.sin(now) * 1.4], h2: [26, -68] }); }); },
    /** 往东看：来的那一边，只有旷野 */
    back({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [70, 120, 22], hills: ['#d3a487', '#c4906e'] }); lens(v, 0.45, () => { for (let r = 0; r < 4; r++) ridge(190 + r * 15, 13, ['#c99a72', '#c08c62', '#b67f56', '#aa734d'][r], 0.012 + r * 0.004, r * 2); }); lens(v, 1, () => { put(400, 0, 1, () => ledge(now), 0, -1); moses(214, 240, now, { face: -1, wind: 0.7 }); gust(now, 0.8); }); },
    nile({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 112, 18], hills: ['#c9a08a', '#b98f70'] }); lens(v, 0.7, () => { for (const [x, k] of [[-120, 0.7], [40, 0.6], [290, 0.66], [470, 0.7]]) S.palm(x, 202, k, now); }); lens(v, 1, () => { box(-1600, 200, 3600, 900, '#4f9ab0'); box(-1600, 222, 3600, 900, '#418aa4'); for (let n = 0; n < 34; n++) limb([[-460 + n * 40 + Math.sin(now * 0.7 + n) * 8, 208 + (n % 6) * 11], [-438 + n * 40 + Math.sin(now * 0.7 + n) * 8, 208 + (n % 6) * 11]], 'rgba(232,246,246,.45)', 1.8); poly([[-1600, 900], [-1600, 236], [30, 244], [84, 262], [110, 330], [110, 900]], '#c9a06c'); person('sister', 50, 254, { k: 0.72, face: 1, lean: 0.08, breath: br(now), h1: [13, -62], h2: [10, -60] });
      for (const [x, y, k] of [[96, 266, 0.9], [184, 236, 0.9], [330, 240, 1]]) X.reeds(x, y, k, now); const b = Math.sin(now * 1.1) * 1.6; put(236, 246 + b, 1, () => { oval(0, 3, 38, 5, 'rgba(24,70,92,.4)'); poly([[-28, -20], [28, -20], [23, 2], [-23, 2]], '#4a3428'); poly([[-28, -20], [28, -20], [26, -12], [-26, -12]], '#c9a75c'); oval(4, -22, 17, 6, '#f3e8cc'); oval(-13, -24, 6.6, 6.6, '#b57c55'); oval(-14, -28.4, 5, 3, '#2a1a18'); const q = Math.sin(now * 3); limb([[-4, -24], [-2 + q * 2, -35 + q]], '#b57c55', 3.6); }, Math.sin(now * 0.9) * 0.04); for (const [x, y, k] of [[300, 270, 1], [142, 274, 0.8], [390, 264, 1.2]]) X.reeds(x, y, k, now); }); },
    thorn({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6a4668', '#553858'] }); lens(v, 0.6, () => Z.mount(now, { x: 330, y: 224, k: 0.8, tone: 'dusk' })); lens(v, 1, () => { flat(222, '#8f5f52'); glow(268, 190, 180, 0.7, '255,184,96'); for (const [u, w, h, c] of [[-20, 44, 84, '#e8622c'], [18, 46, 92, '#e8622c'], [0, 50, 112, '#ef7a34'], [-10, 34, 74, '#f7a03c'], [14, 32, 78, '#f7a03c'], [2, 26, 60, '#ffe09a']]) { const q = Math.sin(now * 5 + u) * 4; g.beginPath(); g.moveTo(268 + u - w / 2, 250); g.quadraticCurveTo(268 + u - w * 0.6, 250 - h * 0.45, 268 + u + q, 250 - h * (0.92 + 0.08 * Math.sin(now * 7 + u))); g.quadraticCurveTo(268 + u + w * 0.62, 250 - h * 0.4, 268 + u + w / 2, 250); g.closePath(); g.fillStyle = c; g.fill(); }
      oval(268, 253, 66, 6, '#7d5248'); for (let n = 0; n < 11; n++) { const t = -Math.PI * (0.12 + 0.076 * n), l = 50 + RN[n] * 22, x = 268 + Math.cos(t) * l, y = 250 + Math.sin(t) * l; limb([[268, 250], [268 + Math.cos(t) * l * 0.5 + 3, 250 + Math.sin(t) * l * 0.5], [x, y]], '#4a2c26', 2.6); for (const m of [0.55, 0.75, 1]) { oval(268 + Math.cos(t) * l * m + 4, 250 + Math.sin(t) * l * m, 4.6, 2.5, '#4f8a4a', t + 0.6); oval(268 + Math.cos(t) * l * m - 3, 250 + Math.sin(t) * l * m - 3, 4.4, 2.4, '#6aa85a', t - 0.6); } }
      for (const x of [98, 114]) put(x, 262, 1.2, () => { limb([[-6, 1.6], [8, 1.6]], '#5a3524', 2.8); limb([[-4, 1], [-3, -4], [2, -3.4], [5, 1]], '#6d4530', 1.6); }); man('mosesold', 166, 254, now, { face: 1, lean: -0.05, nod: 0.12, h1: [22, -92], h2: [15, -50] }); }); },
    /** 水立在两边：后面一道墙，前面低低一道 */
    sea({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [310, -30, 13], hills: null }); lens(v, 1, () => { const top = [[-1600, 900]]; for (let x = -1600; x <= 1900; x += 24) top.push([x, 58 + Math.sin(x * 0.02 + now * 1.2) * 7 + Math.sin(x * 0.05 - now) * 3]); top.push([1900, 900]); poly(top, '#2a7a94'); for (let r = 0; r < 4; r++) box(-1600, 100 + r * 32, 3600, 60, ['#256f8a', '#20627e', '#1b5570', '#174a63'][r]); limb(top.slice(1, -1), 'rgba(236,246,246,.9)', 5); for (let n = 0; n < 60; n++) { const x = -900 + n * 34; limb([[x, 74 + RN[n] * 30], [x + Math.sin(now + n) * 3, 130 + RN[n + 9] * 90]], 'rgba(190,226,232,.16)', 3); } for (let n = 0; n < 7; n++) { const x = ov(RN[n] + now * 0.012 * (n % 2 ? 1 : -1)) * 900 - 250, y = 92 + RN[n + 30] * 50; put(x, y, 0.8, () => { oval(0, 0, 10, 4.4, n % 2 ? '#e8926a' : '#a9d3dc'); poly([[-8, 0], [-16, -5], [-15, 5]], n % 2 ? '#d9764f' : '#86b8c4'); }, 0, n % 2 ? 1 : -1); }
      box(-1600, 226, 3600, 900, '#7a6656'); for (let n = 0; n < 30; n++) oval(-500 + n * 40, 236 + (n % 4) * 9, 16, 2.4, 'rgba(40,40,60,.25)'); const d = now * 9; Z.crowd(now, { x0: -760, x1: 60, y: 240, rows: 2, n: 40, k: 1.25 }); Z.crowd(now, { x0: 330, x1: 1100, y: 240, rows: 2, n: 36, k: 1.25 }); [['elder', 24, 1, 0], ['mum', 82, 1, 1], ['child', 114, 0.6, 2], ['dad', 166, 1, 3], ['child', 200, 0.54, 4], ['woman2', 250, 1, 5], ['brother', 300, 1, 6]].forEach(([w, x, k, f]) => person(w, x + Math.sin(d * 0.02) * 4, 256, { k, face: 1, step: now * 4 + f, h1: w === 'child' ? [-16, -74] : [16, -52], h2: w === 'mum' || w === 'dad' ? [24, -46] : null }));
      const low = [[-1600, 900]]; for (let x = -1600; x <= 1900; x += 24) low.push([x, 276 + Math.sin(x * 0.03 - now * 1.4) * 4]); low.push([1900, 900]); poly(low, '#1b5570'); limb(low.slice(1, -1), 'rgba(236,246,246,.85)', 4); }); },
    slabs({ now, p }) { const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#4a4454', '#3c3646'] }); lens(v, 0.6, () => Z.mount(now, { x: 270, y: 226, k: 1.05, tone: 'storm', cloud: 0.8, smoke: 0.9, fire: 0.6 })); lens(v, 1, () => { poly([[-1500, 900], [-1500, 300], [40, 276], [150, 256], [280, 236], [420, 196], [1900, 60], [1900, 900]], '#75645c'); poly([[40, 276], [150, 256], [280, 236], [420, 196], [420, 210], [286, 250], [150, 270]], '#94827a'); const x = 186, y = 256; glow(x, 180, 90, 0.5, '255,232,164'); person('mosesold', x, y, { face: -1, step: now * 2.8, lean: -0.08, nod: 0.18, h2: [22, -46] }); const bob = Math.abs(Math.cos(now * 2.8)) * 1.6; put(x - 15, y - 45 - bob, 0.92, () => Z.tablets(0, 0, 1, { glowing: 0.3 })); limb([[x - 2, y - 74 - bob], [x - 5, y - 50 - bob], [x - 28, y - 44 - bob]], '#a8543a', 8); oval(x - 30, y - 45 - bob, 4.6, 4.4, '#a26a44'); }); },
    strong({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [310, 96, 21], hills: ['#a87f92', '#8a6478'] }); lens(v, 1, () => { flat(228, '#b58468'); for (let n = 0; n < 12; n++) { const x = ov((n * 170 - now * 34) / 2040) * 2040 - 760; rock(x, 238 + (n % 3) * 14, 0.4 + RN[n] * 0.4, '#a07460', '#83594e'); } person('mosesold', 200, 256, { face: 1, step: now * 5.4, lean: 0.04, nod: -0.06, h1: [20 + Math.sin(now * 5.4) * 3, -58] }); rod(221 + Math.sin(now * 5.4) * 3, 257, 100); }); box(-1600, -900, 3800, 2400, 'rgba(250,226,176,.36)'); },
    /** 天黑了，路上没有人下来 */
    watch({ now, p }) { const v = cam(p, now); nebo(v, now, 'dusk', 'dusk', null, { ground: '#8f5f52' }); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 60, y: 246, rows: 3, k: 0.8, lit: 0.7, people: 0, c: '#5a4454', d: '#433244' }); Z.crowd(now, { x0: -500, x1: 330, y: 262, rows: 2, n: 32, k: 1.2 }); for (const [w, x, k] of [['elder', 40, 1], ['mum', 78, 1], ['child', 104, 0.58], ['joshua', 160, 1.04]]) man(w, x, 268, now, { k, face: 1, nod: -0.24 }); }); },
    mourn({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 130, 20], hills: ['#7f5a80', '#64456a'] }); lens(v, 1, () => { flat(222, '#8f5f52'); Z.camp(now, { ...dim, y: 240, rows: 3, k: 0.9, lit: 0.6, people: 0, c: '#5a4454', d: '#433244' }); Z.crowd(now, { x0: -500, x1: 900, y: 250, rows: 2, n: 54, k: 1.2, bow: 1 }); blaze(202, 260, 22, 24, now); [['elder', 74, 1], ['woman2', 130, 1], ['brother', 26, 1], ['mum', 270, -1], ['dad', 326, -1], ['man2', 378, -1]].forEach(([w, x, f], n) => weep(w, x, 264, f, now, n)); }); },
    /** 从前：围着他吵 */
    noise({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [80, 6, 16], hills: ['#c9a888', '#b8936f'] }); lens(v, 1, () => { flat(218, '#d8b27c'); Z.crowd(now, { x0: -500, x1: 130, y: 240, rows: 3, n: 30, k: 1.3, arms: 1 }); Z.crowd(now, { x0: 300, x1: 900, y: 240, rows: 3, n: 30, k: 1.3, arms: 1 }); moses(216, 252, now, { face: -1, nod: 0.12 }); [['man', 142, 1], ['woman', 100, 1], ['brother', 58, 1], ['dad', 290, -1], ['man2', 330, -1]].forEach(([w, x, f], n) => man(w, x, 258 - (n % 2) * 5, now, { face: f, lean: 0.1, h1: [26, -86 + Math.sin(now * 5 + n) * 5], h2: n % 2 ? [20, -60] : null })); S.jar(182, 266, 0.55); }); },
    ask({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [60, 34, 15], hills: ['#b5a08c', '#a58d78'] }); lens(v, 0.8, () => Z.mount(now, { x: 340, y: 228, k: 0.78, tone: 'day' })); lens(v, 1, () => { flat(226, '#cda772'); Z.camp(now, { ...dim, y: 244, rows: 2, k: 0.8, people: 0.3 }); tent(20, 252, 1.2, 0); const sw = Math.sin(now * 1.3) * 1.5; poly([[132, 164], [124, 176], [119 + sw, 206], [121 + sw, 226], [134, 222], [140, 184]], '#e0b1c4');
      man('mum', 142, 260, now, { face: 1, nod: -0.16, h1: [16, -48] }); poly([[132, 215], [152, 215], [163 + sw * 0.5, 255], [123 + sw * 0.5, 255]], '#96528a'); poly([[132, 215], [138, 215], [133, 255], [123 + sw * 0.5, 255]], '#743d6c'); limb([[124 + sw * 0.5, 253], [162 + sw * 0.5, 253]], '#f3c9b0', 3); man('child', 182, 262, now, { k: 0.62, face: 1, nod: -0.2, h1: [32, -84] }); }); },
    /** 日子一天天过去：天亮、天黑，火灭了，人站起来 */
    days({ s, now, p }) { const v = cam(p, now), t = cl(s / 7.5), n = ov(t * 2.999), dark = t < 0.98 ? Math.max(0, Math.sin(n * Math.PI * 2 + Math.PI)) : 0; sky('dawn', v, now, { sun: [lerp(40, 380, cl(n * 2)), 70 - Math.sin(cl(n * 2) * Math.PI) * 60, 16], hills: ['#a89a8c', '#94806f'] }); lens(v, 1, () => { flat(222, '#b98f68'); Z.camp(now, { ...dim, y: 240, rows: 3, k: 0.9, people: 0.1 }); const up = ramp(s, 5.8, 7.6); [['elder', 80, 1], ['woman2', 134, 1], ['mum', 262, -1], ['dad', 316, -1]].forEach(([w, x, f], i) => person(w, x, 262, { face: f, sit: 0.72 * (1 - up), seat: 18, lean: 0.34 * (1 - up), nod: 0.45 * (1 - up), breath: br(now, i), h1: up < 0.5 ? [22, -22] : null })); if (up < 0.7) blaze(200, 262, 18, 20 * (1 - up), now); for (const u of [-1, 1]) limb([[200 - u * 14, 264], [200 + u * 12, 260]], '#5a3a2c', 4.6); }); if (dark > 0.01) box(-1600, -900, 3800, 2400, `rgba(18,18,52,${0.62 * dark})`); },
    lost({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [60, 110, 19], hills: ['#a89a8c', '#94806f'] }); lens(v, 1, () => { flat(222, '#c09a70'); Z.camp(now, { ...dim, y: 238, rows: 3, k: 0.9, people: 0.2, smoke: 0.4 }); tent(20, 250, 1.3, 0); tent(384, 250, 1.3, 0); Z.crowd(now, { x0: -500, x1: 60, y: 252, rows: 2, n: 24, k: 1.25 }); [['elder', 74, 1], ['mum', 108, 1], ['officer', 142, 1], ['dad', 316, -1], ['woman2', 350, -1]].forEach(([w, x, f], n) => man(w, x, 258 + (n % 2) * 4, now, { face: f })); person('child', 172, 264, { k: 0.56, face: 1, breath: br(now) }); man('joshua', 240, 256, now, { k: 1.04, face: -1, nod: 0.24 }); }); },
    hands({ now, p }) { const v = cam(p, now); court(v, now, 'dawn'); lens(v, 1, () => { Z.crowd(now, { x0: -460, x1: 100, y: 240, rows: 3, n: 30, k: 1.15 }); Z.crowd(now, { x0: 330, x1: 860, y: 240, rows: 3, n: 28, k: 1.15 }); glow(206, 160, 90, 0.35, '255,236,190'); man('joshua', 180, 254, now, { k: 1.05, face: 1, lean: 0.3, nod: 0.42 }); limb([[256, 258], [256, 164]], '#8a5a34', 3); man('mosesold', 232, 254, now, { face: -1, lean: 0.1, nod: 0.14, h1: [34, -108], h2: [26, -109] }); }); },
    wise({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#a89a8c', '#94806f'] }); lens(v, 1, () => { flat(224, '#c09a70'); Z.camp(now, { ...dim, y: 240, rows: 2, k: 0.8, people: 0.2 }); above(200, 252, p.light, now); man('joshua', 200, 256, now, { k: 1.04, face: 1, nod: -0.12 }); }); },
    /** 先看山，再转过来朝着河 */
    face({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#b5a08c', '#a58d78'] }); lens(v, 0.7, () => { Z.mount(now, { x: 350, y: 226, k: 0.82, tone: 'dawn' }); poly([[-1600, 202], [-20, 204], [130, 213], [80, 224], [-1600, 230]], '#7fa8ba'); }); lens(v, 1, () => { flat(224, '#c09a70'); const f = p.turn > 0.6 ? -1 : 1; man('joshua', 200, 256, now, { k: 1.04, face: f, nod: f > 0 ? -0.3 : 0 }); }); },
    hear({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [60, 34, 15], hills: ['#a9a58c', '#94906f'] }); lens(v, 1, () => { flat(222, '#cda772'); Z.camp(now, { x0: 380, x1: 1300, y: 238, rows: 2, k: 0.8 }); Z.crowd(now, { x0: 210, x1: 1000, y: 250, rows: 3, n: 46, k: 1.25 }); [['officer', 218, 0], ['elder', 254, 1], ['mum', 290, 2], ['dad', 326, 3], ['eleazar', 362, 4]].forEach(([w, x, n]) => man(w, x, 258 + (n % 2) * 4, now, { face: -1, h1: n === 0 ? [15, -64] : null })); man('joshua', 140, 256, now, { k: 1.04, face: 1, h1: [30, -72 + Math.sin(now * 2.2) * 3] }); }); },
    none({ now, p }) { const v = cam(p, now); nebo(v, now, 'night', 'night', null, { sun: [70, 20, 13], ground: '#34365a' }); lens(v, 1, () => Z.camp(now, { ...dim, y: 268, rows: 2, k: 0.7, lit: 0.8, people: 0, c: '#4a4464', d: '#363250' })); },
    king({ now, p }) { const v = cam(p, now); X.palace(v, now, {}); lens(v, 1, () => { X.king({ lean: -0.06, h1: [20, -40] }); man('official', 246, PALACE.floor, now, { face: -1 }); man('aaron', 104, 246, now, { face: 1 }); rod(177, 250, 102); man('mosesold', 158, 248, now, { face: 1, h1: [19, -62], nod: -0.1 }); }); },
    seen({ now, p }) { const v = cam(p, now); sky('storm', v, now, { sun: null, hills: ['#4a4454', '#3c3646'] }); Z.flashSky(now, 0.4); lens(v, 0.7, () => Z.mount(now, { x: 200, y: 226, k: 1, tone: 'storm', cloud: 1, smoke: 0.8, fire: 1, flash: 0.5 })); lens(v, 1, () => { flat(230, '#75645c'); Z.crowd(now, { x0: -600, x1: 1000, y: 262, rows: 4, n: 76, k: 1.35 }); }); },
    /** 山顶很小的一个人，和光 */
    alone({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#a87f92', '#8a6478'] }); lens(v, 1, () => { flat(236, '#b58468'); Z.mount(now, { x: 212, y: 250, k: 0.92, tone: 'dawn', light: 0.7 }); above(214, 64, 0.8, now); person('mosesold', 213, 62, { k: 0.34, face: 1, breath: br(now), h1: [18, -56] }); limb([[219.4, 62], [219.4, 30]], '#8a5a34', 1.4); }); },
    river({ now, p, B }) { const v = cam(p, now); J.jordan(v, now, { time: 'dawn', flood: 0.6 }); lens(v, 1, () => { const mv = B.p.x - p.x > 0.8; person('joshua', p.x, 246, { k: 1, face: 1, step: mv ? now * 5 : null, breath: br(now) }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
