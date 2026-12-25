// 《撒母耳记下》第 3 章，「讲成故事」的写法：立王的人要把王位拿走；一个跟在后面哭的丈夫；一场筵席；城门洞里很暗，只出来了一个人；王跟在棺架后面走，说自己软弱。
// 镜头：p 里的 cx、cy、z。约押腰上那条红腰带是弟弟亚撒黑的（第 2 章结尾拿在手里的那条）。门洞里的事不画：只画暗下去的门洞、靠在墙上没有人来拿的矛。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { DAVID_FOLK } from './david-stage.js';

const SACK = { top: '#8a765c', cloth: '#8a765c', shade: '#6a5a46', sash: '#54463a' };
const MORE = {
  // 洗鲁雅的另一个儿子、扫罗的儿子伊施波设（和第 2 章同一个样子）
  abishai: DAVID_FOLK.abishai, ishbosheth: { ...FOLK.saul, skin: '#a8714a', hair: '#4a3830', top: '#b0985e', cloth: '#b0985e', shade: '#8a7544', sash: '#7a4a6a', beard: '#4a3830' },
  north1: { ...FOLK.brother2, top: '#7a5a6a', cloth: '#7a5a6a', shade: '#5d4350', sash: '#c9a26a', gown: 0 }, north2: { ...FOLK.brother, top: '#94785a', cloth: '#94785a', shade: '#735c43', sash: '#6f5a7a', gown: 0 },
  south1: { ...FOLK.brother2, top: '#4f7396', cloth: '#4f7396', shade: '#3b5873', sash: '#e0c48a', gown: 0 }, south2: { ...FOLK.brother, top: '#6f8f6a', cloth: '#6f8f6a', shade: '#546f50', sash: '#c98a4a', gown: 0 },
  rizpah: { ...FOLK.woman2, top: '#5a4a78', cloth: '#5a4a78', shade: '#43375c', sash: '#c9a26a', wrap: '#9a8ab4', band: '#5a4a78' }, paltiel: { ...FOLK.man, hair: '#5a4030', top: '#7f9a84', cloth: '#7f9a84', shade: '#617866', sash: '#a8643c', beard: '#5a4030' },
  kingsack: { ...FOLK.davidking, ...SACK }, joabsack: { ...FOLK.joab, ...SACK, armour: 0, sash: '#c9382f' }, abisack: { ...DAVID_FOLK.abishai, ...SACK, armour: 0 }, mansack: { ...FOLK.man, ...SACK, top: '#94826a', cloth: '#94826a' }, womansack: { ...FOLK.woman, ...SACK, wrap: '#b8a88e', band: '#6a5a46' },
};
const START = {
  war: { cx: 200, cy: 150, z: 0.9, turn: 0 }, yard: { cx: 200, cy: 150, z: 0.9 }, hall: { cx: 200, cy: 150, z: 0.9, in: 0 }, rizpah: { cx: 200, cy: 150, z: 1 }, quarrel: { cx: 200, cy: 150, z: 0.9, rage: 0, vow: 0, shrink: 0 },
  courtMsg: { cx: 200, cy: 150, z: 0.9, ask: 0 }, window: { cx: 200, cy: 150, z: 0.9 }, take: { cx: 200, cy: 150, z: 0.9 }, road: { cx: 200, cy: 150, z: 0.9, go: 0 }, turnBack: { cx: 200, cy: 150, z: 1.1, stop: 0 }, alone: { cx: 200, cy: 150, z: 1.2 },
  elders: { cx: 200, cy: 150, z: 0.9 }, feast: { cx: 200, cy: 150, z: 0.85, rise: 0 }, bye: { cx: 200, cy: 150, z: 0.8, out: 0 },
  back: { cx: 200, cy: 150, z: 0.9, tell: 0 }, courtJoab: { cx: 200, cy: 150, z: 1, push: 0, leave: 0 }, well: { cx: 200, cy: 150, z: 0.9 }, gateIn: { cx: 200, cy: 150, z: 0.8, ab: 0, jo: 0, dark: 0 }, dark: { cx: 200, cy: 160, z: 1.2 }, gateOut: { cx: 200, cy: 150, z: 1.4 },
  courtNews: { cx: 200, cy: 150, z: 1, up: 0, point: 0 }, call: { cx: 200, cy: 150, z: 0.9 }, bier: { cx: 200, cy: 150, z: 0.8 }, grave: { cx: 200, cy: 150, z: 0.9, sing: 0 }, bonds: { cx: 200, cy: 190, z: 1.3 },
  bread: { cx: 200, cy: 150, z: 0.9, give: 0, no: 0 }, crowd: { cx: 200, cy: 150, z: 1 }, lamp: { cx: 200, cy: 150, z: 0.9 }, fold: { cx: 200, cy: 150, z: 0.9 }, empty: { cx: 200, cy: 150, z: 1.5 },
};
export const BEATS = chain(START, [
  ['仗没有打完', 'war', 6, { cx: 200, cy: 146, z: 0.85 }],
  ['大卫越来越强', 'war', 7, { cx: 230, cy: 150, z: 1.05, turn: 1 }],
  ['大卫在希伯仑生了六个儿子', 'yard', 7, { cx: 204, cy: 164, z: 1.4 }],
  ['河那边的玛哈念，王宫里很安静', 'hall', 7, { cx: 210, cy: 146, z: 0.95 }],
  ['先看押尼珥的脸', 'hall', 6, { cx: 220, cy: 150, z: 1.8, in: 1 }],
  ['扫罗留下一个妾', 'rizpah', 7, { cx: 206, cy: 154, z: 1.4 }],
  ['有一天，伊施波设问押尼珥', 'quarrel', 6, { cx: 220, cy: 156, z: 1.4 }],
  ['「我是犹大的狗头吗？」', 'quarrel', 6, { cx: 164, cy: 146, z: 2.1, rage: 1 }],
  ['他说，他一直护着扫罗家', 'quarrel', 6, { cx: 216, cy: 156, z: 1.7, rage: 1, shrink: 0.6 }],
  ['他当着王的面起誓', 'quarrel', 7, { cx: 180, cy: 130, z: 1.35, rage: 0.2, vow: 1, shrink: 0.6 }],
  ['伊施波设一句话也没有回答', 'quarrel', 6, { cx: 268, cy: 162, z: 2.3, vow: 0, rage: 0.3, shrink: 1 }],
  ['押尼珥派人去见大卫', 'courtMsg', 7, { cx: 196, cy: 158, z: 1.4 }],
  ['若不先把扫罗的女儿米甲', 'courtMsg', 6, { cx: 220, cy: 148, z: 2.1, ask: 1 }],
  ['米甲是大卫的第一个妻子', 'window', 8, { cx: 200, cy: 150, z: 1.15 }],
  ['把米甲从帕铁家里接走了', 'take', 6, { cx: 206, cy: 160, z: 1.4 }],
  ['她走在前面', 'road', 7, { cx: 268, cy: 162, z: 1.6, go: 1 }],
  ['帕铁跟在后面，一路走', 'road', 7, { cx: 96, cy: 162, z: 1.6, go: 1 }],
  ['走到巴户琳', 'turnBack', 6, { cx: 206, cy: 160, z: 1.6, stop: 1 }],
  ['帕铁站住了', 'alone', 8, { cx: 200, cy: 146, z: 0.85 }],
  ['押尼珥去见以色列的长老', 'elders', 7, { cx: 200, cy: 158, z: 1.35 }],
  ['他带着二十个人', 'feast', 7, { cx: 200, cy: 152, z: 0.95 }],
  ['打了这么多年的两边', 'feast', 7, { cx: 204, cy: 186, z: 2 }],
  ['押尼珥站起来说', 'feast', 6, { cx: 172, cy: 150, z: 1.6, rise: 1 }],
  ['大卫送他到城门口', 'bye', 6, { cx: 214, cy: 158, z: 1.5 }],
  ['「他平平安安地走了。」', 'bye', 8, { cx: 150, cy: 148, z: 0.85, out: 1 }],
  ['押尼珥刚走，约押就带着兵', 'back', 7, { cx: 196, cy: 154, z: 1.05 }],
  ['有人告诉他，押尼珥来过', 'back', 6, { cx: 226, cy: 156, z: 1.7, tell: 1 }],
  ['约押腰上系着一条旧腰带', 'back', 7, { cx: 200, cy: 206, z: 3, tell: 0.6 }],
  ['他去见王', 'courtJoab', 6, { cx: 200, cy: 154, z: 1.4, push: 0.5 }],
  ['让他走得无影无踪了呢', 'courtJoab', 6, { cx: 176, cy: 146, z: 2, push: 1 }],
  ['约押转身出去了', 'courtJoab', 6, { cx: 170, cy: 152, z: 1.15, push: 0, leave: 1 }],
  ['在西拉井旁边追上了', 'well', 7, { cx: 206, cy: 158, z: 1.3 }],
  ['押尼珥走回希伯仑的城门', 'gateIn', 7, { cx: 190, cy: 142, z: 1.05, ab: 0.5 }],
  ['约押把他拉到门洞里', 'gateIn', 6, { cx: 226, cy: 156, z: 1.7, ab: 1, jo: 1, dark: 0.55 }],
  ['门洞里很暗', 'dark', 7, { cx: 200, cy: 150, z: 2.1 }],
  ['从门洞里走出来的', 'gateOut', 8, { cx: 176, cy: 156, z: 1.2 }],
  ['大卫听见了，站了起来', 'courtNews', 7, { cx: 210, cy: 154, z: 1.6, up: 1 }],
  ['愿这罪落在约押头上', 'courtNews', 6, { cx: 206, cy: 140, z: 2.2, up: 1, point: 1 }],
  ['他叫约押来，也叫所有的人来', 'call', 7, { cx: 200, cy: 158, z: 1.3 }],
  ['棺架抬出来了', 'bier', 6, { cx: 300, cy: 156, z: 1.35 }],
  ['大卫王自己跟在棺架后面', 'bier', 8, { cx: 172, cy: 158, z: 1.5 }],
  ['他们把押尼珥埋在希伯仑', 'grave', 7, { cx: 196, cy: 152, z: 1.05 }],
  ['大卫为押尼珥唱哀歌', 'grave', 6, { cx: 168, cy: 156, z: 1.9, sing: 1 }],
  ['你的手没有被捆住', 'bonds', 6, { cx: 200, cy: 200, z: 1.9 }],
  ['天还亮着，大家端着饼', 'bread', 6, { cx: 200, cy: 164, z: 1.4, give: 1 }],
  ['大卫起誓说', 'bread', 6, { cx: 214, cy: 160, z: 1.7, give: 0.6, no: 1 }],
  ['百姓都看见了', 'crowd', 7, { cx: 200, cy: 140, z: 0.8 }],
  ['王对他的臣仆说', 'lamp', 6, { cx: 190, cy: 160, z: 1.35 }],
  ['我今天虽然受了膏立作王', 'lamp', 8, { cx: 226, cy: 150, z: 2.3 }],
  ['夜里，约押一个人坐在城墙下', 'fold', 8, { cx: 196, cy: 178, z: 1.9 }],
  ['河那边，消息还没有传到', 'empty', 8, { cx: 200, cy: 142, z: 0.9 }],
]);

/** 这几章共用的小道具（撒母耳记下 1–3 各带一份，不互相 import） */
const kitOf = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, put, person, lens } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, ov = (x) => ((x % 1) + 1) % 1;
  /** 远处的一个人：长袍、头；stick 1 拿矛 */
  const mini = (x, y, k, c, stick = 0, lean = 0) => { poly([[x - 2.6 * k + lean, y - 14 * k], [x + 2.6 * k + lean, y - 14 * k], [x + 4 * k, y], [x - 4 * k, y]], c); oval(x + lean * 1.2, y - 16.6 * k, 2.6 * k, 2.8 * k, '#9a623f'); oval(x + lean * 1.2 - 0.5 * k, y - 18 * k, 2.8 * k, 1.9 * k, '#2e2020'); if (stick) limb([[x + 4.6 * k, y], [x + 5.4 * k, y - 25 * k]], '#c9a26a', 0.9 * k); };
  const ROBE = ['#c9b48a', '#8a9a8f', '#a86a5a', '#5f7f8f', '#b98a4a', '#7a6a86', '#d8c9a8'];
  /** 一群小人：x0–x1，从 y 起 rows 排，gap 一个多宽 */
  const throng = (x0, x1, y, rows, gap, now, { k = 0.9, step = 9, stick = 0, move = 0, o = 0, robe = ROBE, lean = 0 } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * gap * 0.5, n = 0; x < x1; x += gap, n++) { const i = (r * 37 + n * 7 + o) % 300; mini(x + (RN[i] - 0.5) * gap * 0.7, y + r * step + RN[i + 200] * 3 - (move ? Math.abs(Math.sin(now * 5 + i)) * 1.6 : 0), k * (1 + r * 0.09), robe[i % robe.length], stick && i % 2 === 0, lean); } };
  /** 矛，底在 (x, y)，长 h */
  const spear = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#8a5a34', 3); poly([[-4, -h + 1], [0, -h - 15], [4, -h + 1]], '#dfe3e2'); limb([[-3, -h + 3], [3, -h + 3]], '#e0b060', 2); }, rot);
  /** 短剑，柄在 (x, y)，尖朝上 */
  const sword = (x, y, k = 1, rot = 0) => put(x, y, k, () => { poly([[-3.4, -6], [-3, -44], [0, -52], [3, -44], [3.4, -6]], '#dfe5e6'); poly([[0, -6], [0, -52], [3, -44], [3.4, -6]], '#b4bec2'); limb([[-8, -5], [8, -5]], '#e0b060', 3.4); limb([[0, -4], [0, 8]], '#6b3a26', 4.4); oval(0, 10, 3.4, 3.4, '#e0b060'); }, rot);
  const night = (a, c = '8,10,34') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1600, -900, 3600, 2200); } };
  /** 王冠，底边中点 (x, y)，宽约 30 */
  const crown = (x, y, k = 1, rot = 0) => put(x, y, k, () => { oval(0, -9, 14, 3.6, '#8a5f22'); poly([[-15, 0], [-15, -10], [-9, -7], [-7.5, -16], [-2.5, -9], [0, -20], [2.5, -9], [7.5, -16], [9, -7], [15, -10], [15, 0]], '#f4cf7d'); g.beginPath(); g.ellipse(0, 0, 15, 4, 0, 0, Math.PI); g.fillStyle = '#f4cf7d'; g.fill(); limb([[-14, -2.5], [0, 0.6], [14, -2.5]], '#c98f34', 2); oval(0, -6, 2.4, 2.4, '#c2413c'); for (const u of [-9, 9]) oval(u, -4.6, 1.7, 1.7, '#3f8f8a'); for (const [u, v] of [[-7.5, -16], [0, -20], [7.5, -16]]) oval(u, v, 1.8, 1.8, '#fff1c0'); }, rot);
  /** 小竖琴：底在 (x, y) */
  const lyre = (x, y, k, now, play = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-11, -4); g.quadraticCurveTo(-22, -26, -13, -42); g.moveTo(11, -4); g.quadraticCurveTo(22, -26, 13, -42); g.strokeStyle = '#8a4f2a'; g.lineWidth = 4.4; g.lineCap = 'round'; g.stroke(); limb([[-18, -41], [18, -41]], '#a8683c', 4); for (let n = -2; n <= 2; n++) { const w = play * Math.sin(now * 19 + n * 2) * 0.7 * (0.5 + 0.5 * Math.sin(now * 2 + n)); g.beginPath(); g.moveTo(n * 4, -40); g.quadraticCurveTo(n * 4 + w * 2, -22, n * 3.4, -8); g.strokeStyle = '#f7eccb'; g.lineWidth = 0.9; g.stroke(); } box(-14, -10, 28, 13, '#8a4f2a', 6); limb([[-10, -3], [10, -3]], '#e0b060', 1.4); });
  /** 坐在石头上弹琴的人：脚底 (x, y) */
  const harper = (who, x, y, now, { k = 1, face = 1, nod = 0.1, play = 1, seat = 24 } = {}) => { person(who, x, y, { k, face, sit: 1, seat, nod: nod + Math.sin(now * 0.9) * 0.03, lean: 0.06, breath: br(now), h2: [31, -seat - 33], h1: [18, -seat - 25] }); lyre(x + face * 26 * k, y - (seat + 11) * k, 0.92 * k, now, play); const q = play * Math.sin(now * 2.6) * 6; limb([[x + face * 9 * k, y - (seat + 18) * k], [x + face * (21 + q * 0.6) * k, y - (seat + 29 + q * 0.3) * k]], FO(who).top, 8 * k); oval(x + face * (24 + q * 0.6) * k, y - (seat + 30 + q * 0.3) * k, 4 * k, 4 * k, FO(who).skin); };
  const FO = (w) => MORE[w] ?? FOLK[w];
  /** 衣服上撕开的口子：u 0 → 1 */
  const rip = (x, y, k, u, face = 1) => { if (u <= 0.02) return; put(x, y, k, () => { poly([[1, -83], [9 * u, -82], [5 * u, -70], [9 * u, -64], [2, -82 + 34 * u], [-3 * u, -66], [0, -72]], '#ecd9b6'); limb([[9 * u, -82], [5 * u, -70], [9 * u, -64], [2, -82 + 34 * u]], 'rgba(40,24,30,.5)', 1.2); }, 0, face); };
  /** 俯伏在地 / 跪着：u 0 站 → 1 伏下 */
  const bowDown = (who, x, y, u, now, { k = 1, face = 1, step = null } = {}) => person(who, x, y, { k, face, step, sit: ramp(u, 0, 0.5), seat: 15, lean: 1.02 * ramp(u, 0.35, 1), nod: 0.35 * ramp(u, 0.35, 1), breath: br(now), h1: u > 0.3 ? [lerp(14, 42, u), lerp(-40, -22, u)] : null, h2: u > 0.3 ? [lerp(8, 38, u), lerp(-38, -20, u)] : null });
  /** 站着哭、双手捂脸 */
  const weep = (who, x, y, now, { k = 1, face = 1, u = 1, o = 0 } = {}) => person(who, x, y, { k, face, lean: 0.14 * u, nod: (0.36 + Math.sin(now * 3 + o) * 0.04) * u, breath: br(now, o), h1: u > 0.3 ? [15, -86] : null, h2: u > 0.3 && o % 2 ? [13, -84] : null });
  /** 鹰，展翅朝右飞 */
  const eagle = (x, y, k, now, o = 0) => put(x, y, k, () => { const f = Math.sin(now * 2.1 + o) * 9; for (const [d, c] of [[-0.8, '#4a3228'], [1, '#6b4a36']]) { g.beginPath(); g.moveTo(9, -3); g.quadraticCurveTo(-2 - d * 6, -24 - f * d, -34 - d * 8, -31 - f * 1.6 * d); g.quadraticCurveTo(-24, -14 - f * 0.5 * d, -30, -8 - f * 0.4); g.quadraticCurveTo(-18, 0, -8, 4); g.closePath(); g.fillStyle = c; g.fill(); } poly([[-16, 0], [-34, 5], [-32, 10], [-12, 6]], '#4a3228'); oval(0, 1, 18, 6.4, '#7a5640'); oval(17, -2.4, 6.6, 5.4, '#efe6d2'); poly([[22, -4], [30, -1], [22, 1.4]], '#e0a040'); });
  return { ...S, br, ov, mini, throng, spear, sword, night, crown, lyre, harper, rip, bowDown, weep, eagle, ROBE };
};
/** 希伯仑的城门：两座方塔夹着一个拱门洞，(x, y) 是门洞底的中点；open 门开多少；lit 门洞里有灯 */
const gateOf = (K, S) => { const { g } = K, { poly, box, limb, glow, put } = S;
  return (x, y, k, { open = 1, lit = 0, c = '#d3b484', d = '#ae8d60', e = '#8f7250', hole = '#4a3a38' } = {}) => put(x, y, k, () => {
    box(-1500, -104, 3000, 104, c); for (let u = -1480; u < 1480; u += 34) if (Math.abs(u + 10) > 62) box(u, -118, 20, 15, c); box(-1500, -104, 3000, 5, d);
    for (let r = 0; r < 4; r++) for (let n = -16; n < 17; n++) box(n * 62 + (r % 2) * 28, -90 + r * 23, 26, 9, 'rgba(110,76,46,.14)', 2);
    for (const u of [-62, 34]) { box(u - 4, -144, 36, 144, c); box(u + 22, -144, 10, 144, d); box(u - 8, -148, 44, 9, d); for (const q of [-6, 9, 24]) box(u + q, -158, 10, 11, c); box(u + 7, -122, 9, 17, e, 3); }
    box(-34, -110, 68, 110, d); const arch = (w, h) => { g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w, -h + w); g.quadraticCurveTo(-w, -h, 0, -h); g.quadraticCurveTo(w, -h, w, -h + w); g.lineTo(w, 0); g.closePath(); }; arch(29, 92); g.fillStyle = e; g.fill(); arch(24, 86); g.fillStyle = hole; g.fill(); if (lit) glow(0, -30, 44, 0.8 * lit, '255,190,110');
    const w = 24 * (1 - open * 0.8); if (open < 0.99) { g.save(); arch(24, 86); g.clip(); box(-24, -90, w, 90, '#8a5a38'); box(24 - w, -90, w, 90, '#7a4e30'); for (const q of [-66, -40, -14]) limb([[-24, q], [24, q]], '#5a3822', w > 20 ? 2.4 : 0.1); g.restore(); }
  }); };
/** 羊毛腰带，从手 (x, y) 垂下来 */
const beltOf = (S) => (x, y, k, now) => S.put(x, y, k, () => { const w = Math.sin(now * 1.7) * 2.4; for (const [o, c] of [[0, '#c9382f'], [6, '#d8483a']]) S.limb([[o - 3, -1], [o - 6 + w * 0.4, 15], [o - 2 + w, 34 + o]], c, 6); for (const q of [10, 20, 29]) S.limb([[-8 + w * 0.5, q], [-1 + w * 0.5, q]], '#f4e2b8', 1.8); for (const q of [-3, 0, 3]) S.limb([[-2 + w + q, 35], [-2 + w + q * 1.5, 42]], '#f4e2b8', 1.4); });

const sets = (K) => {
  const { g } = K, S = kitOf(K, MORE), { poly, limb, box, oval, glow, put, lens, person, blaze, oil, tree, cam, flat, sky, house, bush, rock, donkey, br, ov, mini, throng, spear, sword, night, bowDown, weep, rip, ROBE } = S, gate = gateOf(K, S), belt = beltOf(S);
  const NORTH = ['#7a5a6a', '#94785a', '#6f5a7a', '#8a6a5a'], SOUTH = ['#4f7396', '#6f8f6a', '#3f6f9f', '#7a8f9a'], GREY = ['#8a765c', '#94826a', '#7a6a56', '#a08e74'], DIM = { c: '#5c5872', d: '#4a465e', e: '#403c54', hole: '#2a2638' };
  const tk = (now, a = 3) => Math.sin(now * 2) * a;
  /** 约押系在腰上的那条红腰带：垂下来的两股 */
  const hang = (x, y, k, face, now) => put(x, y, k, () => { limb([[-9, -48], [9, -48]], '#c9382f', 7); limb([[-7, -50], [7, -50]], '#f4e2b8', 1.4); const w = Math.sin(now * 1.7) * 1.4; for (const [o, l] of [[4, 24], [9, 19]]) { limb([[o, -46], [o + 2 + w, -46 + l]], '#d8483a', 5.4); limb([[o + w * 0.6 - 1, -34 + (o - 4)], [o + 4 + w * 0.6, -34 + (o - 4)]], '#f4e2b8', 1.5); for (const q of [-2, 0, 2]) limb([[o + 2 + w + q, -45 + l], [o + 2 + w + q * 1.4, -39 + l]], '#f4e2b8', 1.1); } }, 0, face);
  const joab = (x, y, o, now) => { person('joab', x, y, o); if (!o.bare) hang(x, y, o.k ?? 1, o.face ?? 1, now); };
  const bread = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 11, 4.4, '#b8783c'); oval(0, -1.4, 9.4, 3.4, '#e0a862'); limb([[-4, -2], [3, -1]], '#b8783c', 1); });
  /** 玛哈念的王宫 */
  const palace = (v, now, fire = 1) => { S.wash(['#2f2a44', '#54466a', '#8f7a86']); lens(v, 0.7, () => { for (let n = -5; n < 11; n++) { box(n * 92 - 30, -60, 24, 290, '#6d5a78'); box(n * 92 - 37, -4, 38, 9, '#8a7392'); } }); return () => { flat(228, '#5a4860'); poly([[40, 240], [380, 240], [470, 320], [-50, 320]], '#7a3f52'); limb([[42, 241], [378, 241]], '#c9a26a', 2); if (fire) for (const x of [20, 384]) { box(x - 3, 180, 6, 58, '#b98a4a'); blaze(x, 180, 18, 24, now); } }; };
  const throne = (x, f = -1) => { box(x - f * 22 - 26, 176, 52, 62, '#6b3a34', 4); box(x - f * 24 - 7, 126, 14, 112, '#7a4438', 4); oval(x - f * 24, 122, 8, 8, '#e0b060'); box(x - f * 8 - 40, 236, 80, 8, '#5a302c', 2); };
  /** 希伯仑：大卫坐着的院子 */
  const yardBack = (v, now, kind = 'noon') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [80, 120, 17] : [300, 30, 14], hills: null }); lens(v, 0.85, () => { box(-1500, 116, 3600, 112, d ? '#b08a6c' : '#d3b484'); for (let n = -20; n < 36; n++) box(n * 34, 103, 20, 14, d ? '#b08a6c' : '#d3b484'); box(-1500, 116, 3600, 5, d ? '#8f6c54' : '#ae8d60'); for (let n = -9; n < 18; n++) box(n * 52 + (n % 2) * 9, 140 + (Math.abs(n) % 3) * 22, 24, 9, 'rgba(110,76,46,.13)', 2); house(20, 220, 1.3, 0, d ? '#b8917a' : undefined, d ? '#957060' : undefined); house(420, 220, 1.4, 0, d ? '#b8917a' : undefined, d ? '#957060' : undefined); }); return d ? '#9c7660' : '#c9ad7c'; };
  const seatOf = (x, f = -1) => { box(x - f * 4 - 22, 214, 44, 40, '#a0764c', 3); box(x - f * 20 - 5, 170, 10, 84, '#8a5f3c', 3); };
  const bierOf = (x, y, b, now, men) => { const at = (o) => x + o; men.slice(0, 2).forEach(([o, w], n) => person(w, at(o), y - 10, { k: 0.96, face: 1, nod: 0.24, step: now * 3 + n, h1: [4, -84] })); limb([[x - 96, y - 86 - b], [x + 98, y - 86 - b]], '#7a5236', 5); poly([[x - 66, y - 88 - b], [x - 60, y - 100 - b], [x - 40, y - 106 - b], [x + 20, y - 103 - b], [x + 44, y - 108 - b], [x + 60, y - 98 - b], [x + 64, y - 88 - b]], '#6f5a7a'); poly([[x - 66, y - 88 - b], [x + 64, y - 88 - b], [x + 58, y - 74 - b], [x - 60, y - 74 - b]], '#54435d'); limb([[x - 98, y - 80 - b], [x + 100, y - 80 - b]], '#8a6042', 5); men.slice(2).forEach(([o, w], n) => person(w, at(o), y, { face: 1, nod: 0.24, step: now * 3 + n + 2, h1: [6, -82] })); };
  const roadScene = (v, now, kind = 'day') => { sky(kind, v, now, { sun: kind === 'dusk' ? [70, 150, 18] : [310, 44, 14], hills: kind === 'dusk' ? ['#8a5668', '#6a4458'] : ['#a2ac86', '#849468'], y: 196 }); lens(v, 0.7, () => { for (let n = 0; n < 6; n++) tree(-160 + n * 128, 214, 0.55, kind === 'dusk' ? '#5a4a4c' : '#7f9a5c', kind === 'dusk' ? '#4a3c42' : '#667f48'); }); };
  const roadGround = (kind = 'day') => { flat(216, kind === 'dusk' ? '#7f6250' : '#b3a26c'); poly([[-1500, 236], [1900, 232], [1900, 268], [-1500, 274]], kind === 'dusk' ? '#a08068' : '#d6c192'); };
  return {
    /** 两座山上两面旗：右边的越来越高，左边的垂下来 */
    war({ now, p }) {
      const v = cam(p, now), t = p.turn; sky('dusk', v, now, { sun: [200, 150, 20], hills: ['#8a5060', '#6a3c4e'], y: 200 }); lens(v, 1, () => { flat(238, '#7a5248'); poly([[-1500, 900], [-300, 214], [-60, 190], [70, 186], [140, 214], [186, 262], [186, 900]], '#5f4454'); poly([[1900, 900], [700, 214], [460, 186], [330, 182], [262, 210], [214, 262], [214, 900]], '#6f5040');
        const nL = Math.round(lerp(34, 10, t)), nR = Math.round(lerp(20, 46, t)); for (let n = 0; n < nL; n++) mini(108 - (n % 17) * 13, 194 + (n % 3) * 9, 1.15, NORTH[n % 4], n % 2 === 0); for (let n = 0; n < nR; n++) mini(296 + (n % 20) * 13, 192 + (n % 4) * 8, 1.2, SOUTH[n % 4], n % 2 === 0); S.banner(94, 190, lerp(96, 60, t), '#8f6fa8', now, lerp(1, 0.12, t)); S.banner(306, 188, lerp(70, 118, t), '#3f7fc0', now, 1); for (let n = 0; n < 9; n++) limb([[120 + n * 19, 262 + (n % 3) * 9], [134 + n * 19, 258 + (n % 3) * 9]], '#c9a26a', 2); });
    },
    /** 院子里六个孩子 */
    yard({ now, p }) {
      const v = cam(p, now), gr = yardBack(v, now); lens(v, 1, () => { flat(218, gr); tree(330, 236, 1.5, '#5f8a58', '#4a7046'); box(196, 226, 40, 28, '#a0764c', 3); person('davidking', 214, 254, { face: -1, sit: 1, seat: 28, lean: 0.12, nod: 0.12, breath: br(now), h1: [30, -44] }); [['child', 170, 1, 0.7], ['child', 146, 1, 0.62], ['child', 262, -1, 0.56], ['child', 120, 1, 0.52]].forEach(([w, x, f, k], n) => person(w, x + Math.sin(now * 1.6 + n * 2) * (n > 1 ? 7 : 0), 256 + (n % 2) * 5, { k, face: f, step: n > 1 ? now * 5 + n : null, breath: br(now, n), h1: [20, -62] })); person('abigail', 290, 250, { face: -1, breath: br(now, 3), h1: [18, -58], h2: [16, -54] }); oval(290 - 22, 250 - 60, 7, 6, '#f1ead8'); oval(290 - 25, 250 - 62, 3.6, 3.8, '#b57c55'); person('woman', 84, 250, { face: 1, breath: br(now, 5), h1: [18, -58], h2: [16, -54] }); oval(106, 190, 7, 6, '#f1ead8'); oval(109, 188, 3.6, 3.8, '#b57c55'); });
    },
    hall({ now, p }) {
      const v = cam(p, now), G = palace(v, now); lens(v, 1, () => { G(); person('abner', 272, 236, { k: 1.18, face: -1, breath: br(now, 1), nod: 0.12, h1: [26, -88] }); throne(212); person('ishbosheth', 212, 240, { k: 0.98, face: -1, sit: 1, seat: 42, lean: 0.06, nod: 0.12, breath: br(now) }); const u = p.in; if (u > 0.02) [['elder', 0], ['north1', 40]].forEach(([w, o], n) => { const x = lerp(-60, 150, u) - o; person(w, x, 250, { face: 1, step: u < 0.97 ? now * 5 + n : null, lean: 0.12 * u, nod: lerp(0, -0.12, u), breath: br(now, n + 2), h1: [14, -50] }); }); });
    },
    rizpah({ now, p }) {
      const v = cam(p, now), G = palace(v, now, 0); lens(v, 1, () => { G(); box(250, 92, 74, 96, '#4a3c5c', 4); box(256, 98, 62, 84, '#2a3160', 3); for (let n = 0; n < 7; n++) oval(262 + RN[n] * 50, 104 + RN[n + 9] * 60, 1, 1, '#f0ecff'); oval(300, 116, 7, 7, '#f1ecd8'); limb([[287, 98], [287, 182]], '#4a3c5c', 3); poly([[256, 182], [318, 182], [260, 250], [160, 250]], 'rgba(190,205,250,.16)'); person('rizpah', 222, 246, { face: 1, breath: br(now), nod: 0.14 }); box(96, 196, 56, 44, '#6b3a34', 4); box(92, 134, 12, 106, '#7a4438', 4); oval(98, 130, 8, 8, '#a8844a'); S.crown(124, 195, 0.8); oil(176, 236, 1.3, now); });
    },
    /** 伊施波设问，押尼珥大怒 */
    quarrel({ now, p }) {
      const v = cam(p, now), G = palace(v, now), r = p.rage, w = p.vow, k = p.shrink; lens(v, 1, () => { G(); throne(282); person('ishbosheth', 282, 240, { k: 0.98, face: -1, sit: 1, seat: 42, lean: lerp(0.12, -0.12, k), nod: lerp(0, 0.34, k), breath: br(now) * (1 + k), h1: k > 0.5 ? [12, -62] : [lerp(30, 14, k), lerp(-72 + tk(now), -62, k)], h2: k > 0.5 ? [9, -60] : null }); person('abner', lerp(150, 168, r), 250, { k: 1.16, face: 1, lean: lerp(0, 0.16, r), nod: -0.04 * r, breath: br(now, 1) * (1 + r * 2), h1: w > 0.05 ? [lerp(8, 17, w), lerp(-42, -108, w)] : r > 0.5 ? [36, -66 + tk(now, 5)] : [8, -42], h2: r > 0.5 ? [-22, -50] : null }); for (const [q, x, f] of [['north1', 40, 1], ['north2', 72, 1]]) person(q, x, 246, { k: 0.96, face: f, breath: br(now, x), nod: 0.3 * r }); });
    },
    /** 信使站在大卫面前 */
    courtMsg({ now, p }) {
      const v = cam(p, now), gr = yardBack(v, now), a = p.ask; lens(v, 1, () => { flat(218, gr); throng(-280, 60, 222, 2, 15, now, { k: 1.05 }); seatOf(236); person('davidking', 236, 256, { face: -1, sit: 1, seat: 38, breath: br(now), nod: 0.04, h1: a > 0.05 ? [lerp(17, 30, a), lerp(-49, -72 + tk(now), a)] : null }); person('north1', 146, 256, { face: 1, lean: 0.1, nod: 0.06, breath: br(now, 1), h1: a > 0.5 ? null : [30, -56 + tk(now)] }); person('north2', 112, 252, { face: 1, breath: br(now, 2) }); person('south1', 304, 252, { face: -1, breath: br(now, 3) }); person('elder', 334, 256, { face: -1, breath: br(now, 4) }); });
    },
    /** 从前：夜里，米甲用绳子把大卫从窗户放下去 */
    window({ s, now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [80, 34, 12], hills: ['#2a3158', '#20264a'], y: 210 }); lens(v, 1, () => { flat(246, '#2c3350'); box(196, 20, 700, 232, '#5a5472'); box(196, 20, 8, 232, '#6d6688'); for (let n = 0; n < 12; n++) box(216 + (n * 47) % 170, 40 + ((n * 31) % 190), 24, 9, 'rgba(30,26,50,.25)', 2); box(188, 14, 720, 9, '#6d6688'); glow(236, 90, 60, 0.6); g.save(); g.beginPath(); g.rect(210, 48, 58, 78); g.clip(); box(210, 48, 58, 78, '#f0b868'); person('michal', 250, 158, { face: -1, lean: 0.3, nod: 0.2, breath: br(now) }); g.restore(); limb([[210, 126], [268, 126]], '#7a7394', 6); limb([[238, 116], [208, 118]], '#8a563a', 6); const y = lerp(176, 236, ramp(s, 0.4, 6.5)); limb([[210, 122], [190, 126], [186, y - 70]], '#d8c39a', 3); limb([[186, y - 70], [184, y - 8]], '#d8c39a', 3); person('david', 178, y, { face: 1, nod: -0.2, h1: [8, -92 + Math.sin(now * 3) * 4], h2: [8, -78 - Math.sin(now * 3) * 4], breath: br(now) }); for (let n = 0; n < 5; n++) bush(20 + n * 34, 262, 0.8, '#242b46'); });
    },
    /** 帕铁家门口 */
    take({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [310, 40, 14], y: 198 }); lens(v, 1, () => { flat(220, '#bba878'); house(120, 236, 2.2, 0); S.jar(196, 246, 0.9); const x = s * 6; person('paltiel', 150, 250, { face: 1, lean: 0.24, breath: br(now, 1) * 2, h1: [36, -66 + tk(now)] }); person('michal', 208 + x, 250, { face: 1, step: now * 3, nod: 0.3 }); [['north1', 252, 246], ['north2', 178, 262]].forEach(([w, u, y], n) => { person(w, u + x, y, { face: 1, step: now * 3 + n + 1, h1: [20, -64] }); spear(u + x + 21, y + 4, 116); }); });
    },
    /** 路上：米甲在前，帕铁在后面哭 */
    road({ s, now, p }) {
      const v = cam(p, now); roadScene(v, now); lens(v, 1, () => { roadGround(); const q = s * 4 - 14; person('abner', 330 + q, 252, { k: 1.06, face: 1, step: now * 4 + 1 }); person('north1', 236 + q, 246, { k: 0.97, face: 1, step: now * 4 + 2, h1: [20, -64] }); spear(256 + q, 248, 116); person('michal', 276 + q, 256, { face: 1, step: now * 4, nod: 0.34 }); person('north2', 210 + q, 262, { face: 1, step: now * 4 + 3, h1: [20, -64] }); spear(231 + q, 266, 116); person('paltiel', 92 + q, 256, { face: 1, step: now * 4 + 1.4, lean: 0.18, nod: 0.36, h1: [15, -84], breath: br(now) * 3 }); for (let n = 0; n < 8; n++) bush(-120 + n * 92, 288, 0.8, '#8a9458'); });
    },
    turnBack({ now, p }) {
      const v = cam(p, now); roadScene(v, now); lens(v, 1, () => { roadGround(); person('michal', 344, 252, { face: 1, nod: 0.4, breath: br(now, 2) }); person('north1', 306, 246, { k: 0.97, face: 1, breath: br(now, 3), h1: [20, -64] }); spear(326, 248, 116); person('abner', 250, 256, { k: 1.08, face: -1, breath: br(now, 1), h1: [lerp(9, 36, p.stop), lerp(-42, -72, p.stop)] }); person('paltiel', 156, 256, { face: 1, lean: 0.06, nod: 0.24, breath: br(now) * 3, h1: [22, -58], h2: [17, -54] }); });
    },
    alone({ s, now, p }) {
      const v = cam(p, now); roadScene(v, now, 'dusk'); lens(v, 1, () => { roadGround('dusk'); const q = s * 5; for (let n = 0; n < 5; n++) mini(330 + n * 17 + q, 236, 1.5 - n * 0.02, ['#94785a', '#a03f5f', '#7a5a6a', '#6f5a7a', '#94785a'][n], n % 2); const f = s > 3.2 ? -1 : 1; person('paltiel', f < 0 ? 150 - (s - 3.2) * 8 : 150, 258, { face: f, step: f < 0 ? now * 3.4 : null, nod: 0.34, lean: 0.06, breath: br(now) * 2 }); });
    },
    elders({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 44, 14], hills: ['#a2ac86', '#849468'], y: 198 }); lens(v, 0.8, () => { house(30, 218, 0.9, 0); house(430, 218, 1, 0); }); lens(v, 1, () => { flat(220, '#b3a26c'); tree(60, 236, 1.7, '#6f8a58', '#587046'); person('abner', 154, 254, { k: 1.08, face: 1, breath: br(now), lean: 0.05, h1: [33, -62 + tk(now, 5)] }); [['elder', 226, 0], ['man2', 256, 1], ['elder', 288, 2], ['man', 320, 3]].forEach(([w, x, n]) => person(w, x, 250 + (n % 2) * 9, { face: -1, sit: 1, seat: 16, breath: br(now, n), nod: 0.04 + Math.max(0, Math.sin(now * 1.4 + n * 1.7)) * 0.2 })); });
    },
    /** 筵席：两边的人坐在一张席上 */
    feast({ now, p }) {
      const v = cam(p, now), r = p.rise; sky('night', v, now, { sun: [320, 26, 11], hills: null }); lens(v, 0.85, () => { box(-1500, 116, 3600, 112, '#6a5a6a'); for (let n = -20; n < 36; n++) box(n * 34, 103, 20, 14, '#6a5a6a'); limb([[-100, 112], [120, 136], [330, 110], [560, 134]], '#4a3e50', 1.6); for (let n = 0; n < 9; n++) { const x = -60 + n * 66, y = 124 + Math.sin(n * 1.5) * 8; glow(x, y + 7, 30, 0.7); oval(x, y + 6, 4, 6, '#ffd98a'); } }); lens(v, 1, () => { flat(218, '#6f5850'); glow(200, 226, 240, 0.4, '255,190,110');
        [['north1', 62, 1], ['south1', 96, 1], ['north2', 310, -1], ['south2', 346, -1]].forEach(([w, x, f], n) => person(w, x, 238, { k: 0.96, face: f, sit: 1, seat: 12, legs: 'cross', breath: br(now, n), nod: 0.08 + 0.06 * Math.sin(now + n), h1: [26, -36 + Math.sin(now * 1.7 + n) * 5] })); person('abner', 158, 242 + 0, { k: 1.06, face: 1, sit: 1 - r, seat: 13, legs: r > 0.4 ? 'front' : 'cross', breath: br(now, 5), h1: r > 0.5 ? [32, -68 + tk(now)] : [34, -34] }); person('davidking', 252, 244, { k: 1.02, face: -1, sit: 1, seat: 13, legs: 'cross', breath: br(now, 6), nod: -0.12 * r, h1: r > 0.5 ? null : [34, -34] });
        poly([[70, 252], [334, 252], [372, 286], [30, 286]], '#a8463c'); limb([[72, 254], [332, 254]], '#f0c46a', 2); limb([[34, 283], [368, 283]], '#f0c46a', 2); if (r < 0.5) { bread(200, 211, 0.9); bread(209, 210, 0.9); } for (const [x, y] of [[120, 264], [172, 272], [236, 264], [292, 272]]) bread(x, y, 1.2); for (const [x, y] of [[146, 262], [264, 270], [208, 264]]) { oval(x, y, 10, 4, '#7a4a30'); for (let n = 0; n < 5; n++) oval(x - 5 + n * 2.6, y - 2 - (n % 2) * 2, 2.4, 2.4, '#6f3f6f'); } oil(200, 284, 1.2, now); S.jar(96, 278, 0.7); S.jar(320, 268, 0.6); });
    },
    /** 城门口，大卫送押尼珥走 */
    bye({ s, now, p }) {
      const v = cam(p, now), o = p.out; sky('dawn', v, now, { sun: [40, 140, 17], hills: ['#a87a7a', '#8a6464'], y: 206 }); lens(v, 1, () => { flat(222, '#c4a67c'); poly([[214, 236], [276, 236], [200, 420], [-300, 420], [-400, 262], [-400, 246]], '#dcc096'); gate(246, 236, 1.2); person('davidking', 268, 250, { face: -1, breath: br(now), h1: o > 0.3 ? [30, -84 + tk(now)] : [28, -58] }); person('south1', 304, 252, { face: -1, breath: br(now, 1) }); const go = o > 0.02, x = lerp(216, 96, o) - (o > 0.98 ? (s - 3.2) * 9 : 0); person('abner', x, 256, { k: 1.06, face: go ? -1 : 1, step: go ? now * 4 : null, breath: br(now, 2), h1: go ? [20, -64] : [28, -58] }); if (go) spear(x - 21, 260, 124); else spear(192, 260, 124); throng(x - 210, x - 24, 250, 2, 21, now, { k: 1.8, robe: NORTH, step: 10, move: go ? 1 : 0 }); });
    },
    /** 约押带着兵回来 */
    back({ s, now, p }) {
      const v = cam(p, now), t = p.tell; sky('noon', v, now, { sun: [80, 30, 15], hills: ['#c0a47c', '#a98a62'], y: 202 }); lens(v, 1, () => { flat(222, '#c9ad7c'); gate(372, 234, 1.15); throng(-300, 70, 232, 3, 17, now, { k: 1.3, robe: SOUTH, stick: 1, move: t > 0.1 ? 0 : 1 }); donkey(58, 252, 1.15, now, { load: 1, go: t < 0.1 }); donkey(4, 262, 1.15, now + 1, { load: 1, go: t < 0.1 }); person('abishai', 140, 248, { face: 1, step: t < 0.1 ? now * 4 + 1 : null, breath: br(now, 1) }); joab(198, 256, { k: 1.06, face: 1, step: t < 0.1 ? now * 4 : null, breath: br(now), nod: 0.04 * t, h1: [-8, -52], h2: [-12, -44] }, now); if (t > 0.02) person('servant', lerp(340, 254, t), 254, { face: -1, step: t < 0.5 ? now * 6 : null, lean: 0.1, breath: br(now, 2), h1: [29, -62 + tk(now)] }); });
    },
    /** 约押对王喊 */
    courtJoab({ s, now, p }) {
      const v = cam(p, now), gr = yardBack(v, now), q = p.push, l = p.leave; lens(v, 1, () => { flat(218, gr); seatOf(250); person('davidking', 250, 256, { face: -1, sit: 1, seat: 38, breath: br(now), nod: lerp(0, 0.2, l), lean: -0.05 * q }); person('elder', 326, 252, { face: -1, breath: br(now, 4) }); const x = l > 0.02 ? lerp(164, 70, l) : 164; joab(x, 256, { k: 1.08, face: l > 0.02 ? -1 : 1, step: l > 0.02 && l < 0.98 ? now * 6 : null, lean: 0.14 * q, breath: br(now, 1) * (1 + q * 3), h1: q > 0.1 ? [lerp(12, 36, q), -70 + tk(now, 7)] : null, h2: q > 0.6 ? [-20, -56] : null }, now); if (l < 0.1) person('servant', 88, 252, { face: 1, nod: 0.3, breath: br(now, 5) }); });
    },
    well({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 140, 18], hills: ['#a0785e', '#84604c'], y: 200 }); lens(v, 1, () => { flat(220, '#a88058'); poly([[-1500, 240], [1900, 236], [1900, 268], [-1500, 272]], '#bf9a6c'); S.well(264, 250, 1.15); S.palm(330, 244, 1.1, now); throng(300, 420, 236, 2, 18, now, { k: 1.4, robe: NORTH }); person('abner', 214, 254, { k: 1.06, face: -1, breath: br(now), h1: [10, -46] }); const u = ramp(s, 0.2, 2.6); [['south1', 0], ['south2', -34]].forEach(([w, o], n) => person(w, lerp(-40, 142, u) + o, 256 + n * 4, { face: 1, step: u < 0.98 ? now * 8 + n : null, lean: 0.16, breath: br(now, n) * 3, h1: n ? null : [30, -60 + tk(now)] })); });
    },
    /** 城门：约押等着，把押尼珥拉进门洞 */
    gateIn({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [40, 150, 18], hills: ['#8a5668', '#6a4458'], y: 206 }); const ax = p.ab <= 0.5 ? lerp(-70, 150, p.ab * 2) : lerp(150, 232, (p.ab - 0.5) * 2), jx = lerp(206, 258, p.jo), inn = p.jo > 0.3; lens(v, 1, () => { flat(222, '#a07c62'); poly([[200, 238], [292, 238], [260, 420], [-400, 420], [-400, 246], [90, 246]], '#b8937a'); gate(246, 238, 1.62, { c: '#b89072', d: '#946f58', e: '#7a5a4a', hole: '#33262e' });
        const two = () => { joab(jx, lerp(256, 242, p.jo), { k: lerp(1.06, 0.98, p.jo), face: -1 + (p.jo > 0.02 && p.jo < 0.9 ? 2 : 0), step: p.jo > 0.02 && p.jo < 0.95 ? now * 4 : null, breath: br(now), h1: [28, -52], nod: 0.04 }, now); const mv = Math.abs(p.ab - 0.5) > 0.02 && p.ab < 0.97; person('abner', ax, lerp(258, 242, p.jo), { k: lerp(1.06, 0.98, p.jo), face: 1, step: mv ? now * 4 : null, breath: br(now, 1), h1: p.jo < 0.02 ? [21, -64] : null }); };
        two(); if (p.jo < 0.02) spear(ax + 22, 262, 124); else spear(178, 252, 124, 0.12); if (p.dark > 0.01) { g.beginPath(); g.moveTo(207, 238); g.lineTo(207, 138); g.quadraticCurveTo(207, 98, 246, 98); g.quadraticCurveTo(285, 98, 285, 138); g.lineTo(285, 238); g.lineTo(290, 246); g.lineTo(202, 246); g.closePath(); g.fillStyle = `rgba(28,20,30,${p.dark})`; g.fill(); } });
    },
    /** 只有黑的门洞 */
    dark({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#8a5668', '#6a4458'], y: 206 }); lens(v, 1, () => { flat(236, '#8a6a58'); gate(200, 246, 1.62, { c: '#a8826a', d: '#866452', e: '#6c5044', hole: '#160f18' }); spear(134, 262, 124, 0.12); poly([[161, 246], [239, 246], [262, 290], [140, 290]], 'rgba(22,15,24,.5)'); });
    },
    gateOut({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6a4458', '#54364a'], y: 206 }); lens(v, 1, () => { flat(236, '#7a5c50'); gate(236, 246, 1.62, { c: '#957060', d: '#775548', e: '#5f453e', hole: '#160f18' }); spear(170, 262, 124, 0.12); const u = ramp(s, 0.3, 3); joab(lerp(232, 118, u) - Math.max(0, s - 3) * 6, lerp(248, 262, u), { k: 1.06, face: -1, step: now * 3.4, nod: 0.24, breath: br(now) }, now); });
    },
    courtNews({ now, p }) {
      const v = cam(p, now), gr = yardBack(v, now, 'dusk'), u = p.up, q = p.point; lens(v, 1, () => { flat(218, gr); seatOf(240); person('davidking', lerp(240, 214, u), 256, { face: -1, sit: 1 - u, seat: 38, breath: br(now) * 2, lean: 0.04, h1: q > 0.1 ? [lerp(10, 22, q), lerp(-42, -100, q)] : [14, -58] }); bowDown('servant', 132, 262, 0.62, now, { face: 1 }); person('south1', 300, 252, { face: -1, breath: br(now, 3), nod: 0.24 }); person('elder', 330, 256, { face: -1, breath: br(now, 4), nod: 0.2 }); person('south2', 86, 254, { face: 1, breath: br(now, 5), nod: 0.24 }); });
    },
    /** 换上麻布 */
    call({ now, p }) {
      const v = cam(p, now), gr = yardBack(v, now, 'dusk'); lens(v, 1, () => { flat(218, gr); throng(-300, 660, 224, 2, 16, now, { k: 1.1, robe: GREY }); person('kingsack', 222, 256, { face: -1, breath: br(now), h1: [30, -58 + tk(now)] }); rip(222, 256, 1, 1, -1); joab(150, 258, { k: 1.04, face: 1, nod: 0.3, breath: br(now, 1), h1: [18, -62], h2: [-10, -64] }, now); rip(150, 258, 1.04, 1, 1); person('abishai', 116, 254, { face: 1, nod: 0.24, breath: br(now, 2) }); [['mansack', 290, -1], ['womansack', 322, -1], ['mansack', 78, 1]].forEach(([w, x, f], n) => weep(w, x, 254 + n * 2, now, { face: f, o: n })); });
    },
    /** 棺架在前，王跟在后面 */
    bier({ s, now, p }) {
      const v = cam(p, now), q = s * 3; roadScene(v, now, 'dusk'); lens(v, 1, () => { roadGround('dusk'); throng(-320, 60 + q, 230, 3, 17, now, { k: 1.35, robe: GREY, move: 1 }); bierOf(300 + q, 256, Math.abs(Math.sin(now * 3)) * 1.4, now, [[-62, 'mansack'], [58, 'mansack'], [-78, 'mansack'], [76, 'mansack']]); person('kingsack', 168 + q, 256, { k: 1.03, face: 1, step: now * 3, nod: 0.4, lean: 0.1, breath: br(now) * 2, h1: [14, -62] }); rip(168 + q, 256, 1.03, 1, 1); person('joabsack', 116 + q, 262, { k: 1.05, face: 1, step: now * 3 + 1, nod: 0.12 }); person('abisack', 82 + q, 254, { face: 1, step: now * 3 + 2, nod: 0.2 }); });
    },
    grave({ now, p }) {
      const v = cam(p, now), u = p.sing; sky('dusk', v, now, { sun: [90, 110, 17], hills: ['#8a5668', '#6a4458'], y: 196 }); lens(v, 1, () => { flat(220, '#8a6a56'); throng(-300, 150, 226, 2, 17, now, { k: 1.2, robe: GREY }); poly([[230, 240], [244, 150], [284, 112], [350, 96], [440, 106], [540, 168], [580, 240]], '#8f7466'); poly([[350, 96], [440, 106], [540, 168], [580, 240], [460, 240]], '#755c52'); g.beginPath(); g.moveTo(290, 240); g.lineTo(290, 192); g.quadraticCurveTo(320, 164, 350, 192); g.lineTo(350, 240); g.closePath(); g.fillStyle = '#2a1e24'; g.fill(); oval(372, 208, 33, 34, '#a08878'); oval(368, 208, 30, 32, '#b89e8a'); spear(268, 244, 124, 0.06); if (u > 0.5) person('kingsack', 190, 256, { face: 1, nod: 0.02, breath: br(now) * 2, h1: [28, -58 + tk(now)], h2: [18, -52] }); else weep('kingsack', 190, 256, now, { face: 1, o: 1 }); rip(190, 256, 1, 1, 1); [['womansack', 120, 1], ['mansack', 88, 1], ['mansack', 52, 1]].forEach(([w, x, f], n) => weep(w, x, 254 + (n % 2) * 6, now, { face: f, o: n + 2 })); });
    },
    /** 没有用过的绳子和铜链 */
    bonds({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 140, 17], hills: ['#8a5668', '#6a4458'], y: 190 }); lens(v, 1, () => { flat(210, '#8a6a56'); box(110, 222, 190, 16, '#7a5640', 3); box(122, 238, 12, 40, '#5f4232'); box(276, 238, 12, 40, '#5f4232'); for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(160, 218 - n * 4.4, 25 - n, 7, 0, 0, Math.PI * 2); g.strokeStyle = n % 2 ? '#c9a878' : '#dcbd8c'; g.lineWidth = 4.6; g.stroke(); } limb([[184, 218], [198, 224], [200, 240 + Math.sin(now) * 1]], '#dcbd8c', 4.4); for (let n = 0; n < 6; n++) { g.beginPath(); g.ellipse(222 + n * 11, 217 + (n % 2) * 2, 7, n % 2 ? 2.6 : 4.4, 0, 0, Math.PI * 2); g.strokeStyle = n % 2 ? '#a86c34' : '#d8964c'; g.lineWidth = 3; g.stroke(); } for (const x of [214, 288]) { g.beginPath(); g.arc(x, 210, 10, 0.5, Math.PI * 2 - 0.1); g.strokeStyle = '#d8964c'; g.lineWidth = 5; g.stroke(); } });
    },
    /** 百姓端着饼来劝他 */
    bread({ now, p }) {
      const v = cam(p, now), u = p.give, n0 = p.no; const gr = yardBack(v, now, 'dusk'); lens(v, 1, () => { flat(218, gr); person('kingsack', 236, 262, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: lerp(0.4, 0.1, n0), breath: br(now), h1: n0 > 0.1 ? [lerp(17, 24, n0), lerp(-23, -70, n0)] : null }); [['mansack', 158, 1], ['womansack', 122, 1], ['mansack', 310, -1]].forEach(([w, x, f], n) => { person(w, x, 256 + (n % 2) * 5, { face: f, lean: 0.24 * u, nod: 0.14, breath: br(now, n), h1: [lerp(14, 34, u), lerp(-46, -46, u)], h2: [lerp(10, 30, u), -44] }); bread(x + f * lerp(16, 36, u), 256 + (n % 2) * 5 - 50, 1.1); }); person('elder', 86, 254, { face: 1, breath: br(now, 4), nod: 0.14 }); });
    },
    /** 太阳正在落，百姓都看着王 */
    crowd({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 146 + ramp(s, 0, 7) * 34, 24], hills: ['#8a5060', '#6a3c4e'], y: 192 }); lens(v, 1, () => { flat(214, '#7f5c50'); oval(200, 236, 90, 14, 'rgba(255,190,120,.25)'); person('kingsack', 200, 240, { k: 0.8, face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.2, breath: br(now) }); throng(-340, 128, 226, 4, 17, now, { k: 1.35, robe: GREY, step: 14 }); throng(272, 740, 226, 4, 17, now, { k: 1.35, robe: GREY, step: 14, o: 11 }); throng(90, 320, 284, 1, 19, now, { k: 1.7, robe: GREY }); });
    },
    /** 天黑了，王对臣仆说话 */
    lamp({ now, p }) {
      const v = cam(p, now), low = p.z > 1.9; S.wash(['#1c1830', '#3a2c40', '#6f4c48']); lens(v, 0.8, () => { for (let r = 0; r < 6; r++) for (let n = -7; n < 14; n++) box(n * 62 + (r % 2) * 30, 20 + r * 34, 40, 14, 'rgba(200,150,110,.08)', 3); box(110, 70, 44, 62, '#141a3a', 3); for (let n = 0; n < 6; n++) oval(114 + RN[n] * 36, 76 + RN[n + 5] * 48, 1, 1, '#f0ecff'); }); lens(v, 1, () => { flat(226, '#4f3a3c'); glow(180, 214, 200, 0.45, '255,190,110'); box(166, 226, 30, 26, '#6b4a38', 3); oil(180, 224, 1.6, now); box(232, 216, 44, 40, '#7a5640', 3); person('kingsack', 246, 256, { face: -1, sit: 1, seat: 40, nod: low ? 0.36 : 0.1, lean: low ? 0.16 : 0.04, breath: br(now), h1: low ? [17, -62] : [26, -64 + tk(now)], h2: low ? [15, -60] : null }); [['servant', 118, 1], ['south1', 86, 1], ['elder', 54, 1]].forEach(([w, x, f], n) => person(w, x, 254 + (n % 2) * 5, { face: f, breath: br(now, n), nod: 0.2 })); });
    },
    /** 约押坐在城墙下，膝上放着叠好的腰带 */
    fold({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [80, 40, 13], hills: null }); lens(v, 1, () => { gate(420, 232, 1.2, { ...DIM, open: 0 }); flat(230, '#3f3c54'); rock(196, 254, 1.4, '#6d6880', '#565068'); person('joab', 196, 258, { k: 1.04, face: 1, sit: 1, seat: 26, lean: 0.16, nod: 0.42, breath: br(now), h1: [27, -35], h2: [15, -36] }); put(217, 224, 1, () => { box(-13, -8, 27, 9, '#c9382f', 3); box(-13, -13, 27, 6, '#d8483a', 3); for (const q of [-7, 0, 7]) limb([[q, -13], [q, 0]], '#f4e2b8', 1.7); }); oval(196 + 28, 258 - 38, 4.2, 4.2, '#8f5a3a'); });
    },
    /** 王位后面没有人 */
    empty({ now, p }) {
      const v = cam(p, now), G = palace(v, now); lens(v, 1, () => { G(); throne(200); person('ishbosheth', 200, 240, { k: 0.98, face: -1, sit: 1, seat: 42, nod: 0.12 + Math.sin(now * 0.6) * 0.06, breath: br(now) }); poly([[232, 238], [286, 238], [330, 262], [262, 262]], 'rgba(20,14,30,.22)'); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
