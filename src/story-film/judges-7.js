// 《士师记》第 7 章，「讲成故事」的写法：三万两千人一层一层走掉，只剩三百个；夜里，三百个罐子一起打碎，火把绕着山谷亮成一圈。
// 上帝说话只用上面来的光。打仗只画火把、倒下的帐篷、乱跑的骆驼。镜头：p 里的 cx、cy、z。人物长相在 bible-stage.js 的 FOLK，这里只加普拉和米甸人（和第 6 章同一套颜色）。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  purah: { ...FOLK.servant, top: '#6f8a78', cloth: '#6f8a78', shade: '#546c5c', sash: '#d9b060' },
  ephraim: { ...FOLK.man, top: '#6f8a4a', cloth: '#6f8a4a', shade: '#546a36', sash: '#e0b060', wrap: '#d9cf9a', band: '#546a36' }, // 和 8、12 章一样
  ephraim2: { ...FOLK.man2, top: '#8a5a3a', cloth: '#8a5a3a', shade: '#6a4229', sash: '#d9cf9a', wrap: '#c9a87a', band: '#6a4229', beard: '#3a2a22' },
  foe: { ...FOLK.man, skin: '#a0653f', hair: '#1d1518', beard: '#1d1518', top: '#7a2f3a', cloth: '#7a2f3a', shade: '#5b2230', sash: '#e0a850', turban: '#c98a3c' },
  foe2: { ...FOLK.man, skin: '#94603d', hair: '#1d1518', beard: '#1d1518', top: '#54446a', cloth: '#54446a', shade: '#403352', sash: '#e0a850', turban: '#a5485a' },
};
const HILL = { cx: 200, cy: 140, z: 0.9, men: 3, n: 0, d: 0, light: 0, call: 0, nod: 0 };
const RING = { cx: 200, cy: 150, z: 0.68, lit: 0, blow: 0, smash: 0, run: 0 };
const EDGE = { cx: 200, cy: 160, z: 1, talk: 0, bow: 0, fear: 0, crawl: 1 };
const MORN = { cx: 200, cy: 150, z: 0.9 };
const START = {
  hill: { ...HILL, d: 1 }, hillB: { ...HILL, men: 2.7, d: 0 }, hillC: { ...HILL, men: 1.4, n: 0 }, hillN: { ...HILL, men: 0, n: 1, cx: 260, z: 1.6 }, hillR: { ...HILL, men: 0, n: 1, cx: 200, z: 1.2, call: 0 },
  horns: { cx: 200, cy: 160, z: 1.1 }, pack: { cx: 200, cy: 170, z: 1.2, go: 0, many: 0 }, water: { cx: 200, cy: 170, z: 1, drink: 1, pick: 0 }, waterB: { cx: 200, cy: 170, z: 1, drink: 1, pick: 1 },
  crawl: { cx: 180, cy: 180, z: 1.2, x: 60 }, spread: { cx: 200, cy: 150, z: 1.3, n: 0 }, spreadN: { cx: 230, cy: 150, z: 1.5, n: 1 }, march: { cx: 200, cy: 170, z: 1.3 }, edge: EDGE, edge2: { ...EDGE, talk: 1 },
  dream: { cx: 120, cy: 120, z: 1, roll: 0, fall: 0 },
  jars: { cx: 200, cy: 150, z: 1, give: 0, dark: 0 }, jar1: { cx: 200, cy: 140, z: 0.95, inn: 0 }, jars2: { cx: 200, cy: 150, z: 1.1, give: 1, dark: 1 },
  watch: { cx: 200, cy: 150, z: 1 }, ring: RING, ring2: { ...RING, lit: 1.2, smash: 1, blow: 1 }, panic: { cx: 200, cy: 150, z: 1 },
  morn: MORN, chase: { cx: 200, cy: 150, z: 1 }, river: { cx: 200, cy: 150, z: 0.9, caught: 0 }, wine: { cx: 200, cy: 160, z: 1 }, meet: { cx: 200, cy: 150, z: 1, near: 0 },
};
export const BEATS = chain(START, [
  ['天刚亮，基甸就起来了', 'hill', 6, { cx: 292, cy: 150, z: 1.5 }],
  ['他在哈律泉旁边数火堆', 'hill', 7, { cx: 150, cy: 170, z: 1.05 }],
  ['往北看，平原里是米甸人的营', 'spread', 6, { cx: 230, cy: 140, z: 0.85 }],
  ['他心里刚踏实一点', 'hill', 7, { cx: 280, cy: 128, z: 1.15, light: 1 }],
  ['太多？基甸又看了一眼', 'hill', 5, { cx: 262, cy: 160, z: 1.9, light: 0.3, nod: 0.25 }],
  ['基甸站到石头上，对着三万多人喊', 'hill', 7, { cx: 230, cy: 150, z: 1.2, light: 0, call: 1, nod: 0 }],
  ['人人都看着旁边的人', 'pack', 6, { cx: 196, cy: 190, z: 1.9 }],
  ['一个，又一个，接着是一群', 'pack', 7, { cx: 190, cy: 150, z: 0.95, go: 1, many: 1 }],
  ['基甸由他们走', 'hillB', 7, { cx: 200, cy: 150, z: 0.85, men: 2, d: 0 }],
  ['人还是太多。」', 'hillB', 6, { cx: 280, cy: 130, z: 1.35, light: 1, men: 2 }],
  ['太阳很毒，大家渴坏了', 'water', 7, { cx: 200, cy: 180, z: 1.15 }],
  ['只有一小部分人不一样', 'water', 7, { cx: 222, cy: 168, z: 2.3 }],
  ['基甸把他们都叫到旁边', 'waterB', 7, { cx: 250, cy: 150, z: 0.95, pick: 1, drink: 0.6 }],
  ['我要靠这三百个舔水的人救你们', 'hillC', 7, { cx: 230, cy: 130, z: 1, light: 1, men: 0.6 }],
  ['其余的人都回去了', 'horns', 6, { cx: 200, cy: 180, z: 1.5 }],
  ['天黑的时候，山坡空了', 'hillC', 8, { cx: 190, cy: 150, z: 0.75, n: 1, light: 0, men: 0 }],
  ['就在那一夜，耶和华对他说', 'hillN', 7, { cx: 290, cy: 130, z: 1.4, light: 1 }],
  ['你若怕下去，就和你的仆人', 'hillN', 7, { cx: 292, cy: 162, z: 2.2, light: 0.6, nod: 0.4 }],
  ['两个人趴在草里', 'crawl', 8, { x: 190, cx: 230, cy: 196, z: 1.45 }],
  ['到了近处，才知道有多少', 'spreadN', 8, { cx: 150, cy: 150, z: 0.9 }],
  ['最边上的一顶帐篷里', 'edge', 7, { cx: 250, cy: 160, z: 1.25, talk: 0 }],
  ['我做了个梦：看哪', 'edge', 6, { cx: 300, cy: 180, z: 2, talk: 1 }],
  ['大麦饼，是最穷的人吃的东西', 'dream', 9, { cx: 250, cy: 156, z: 0.95, roll: 1, fall: 1 }],
  ['那个同伴愣了半天', 'edge2', 7, { cx: 306, cy: 184, z: 2.2, talk: 0.2, fear: 1 }],
  ['草里的基甸，连气也不敢出', 'edge2', 6, { cx: 96, cy: 208, z: 2.5 }],
  ['那个人的声音在发抖', 'edge2', 6, { cx: 260, cy: 170, z: 1.35, fear: 1, talk: 0.4 }],
  ['基甸就在那片湿草里俯伏下拜', 'edge2', 7, { cx: 110, cy: 196, z: 1.9, bow: 1 }],
  ['他跑回山上，把人一个个叫醒', 'hillR', 7, { cx: 236, cy: 160, z: 1.35, call: 1 }],
  ['三百人站起来，等着他发刀剑', 'jars', 6, { cx: 190, cy: 150, z: 1.05 }],
  ['他发给每个人一把号角', 'jars', 6, { cx: 150, cy: 166, z: 1.7, give: 1 }],
  ['火把点着了，放进罐子里', 'jar1', 8, { cx: 200, cy: 150, z: 1.15, inn: 1 }],
  ['号角一把，罐子一个', 'jars2', 6, { cx: 234, cy: 164, z: 1.9 }],
  ['他把人分成三队', 'march', 7, { cx: 200, cy: 150, z: 0.9 }],
  ['从前最怕被人看见的那个人', 'jars2', 6, { cx: 270, cy: 158, z: 2.2 }],
  ['半夜，米甸人刚换了哨兵', 'watch', 6, { cx: 190, cy: 160, z: 1.6 }],
  ['他们看见的，是一片黑的山', 'watch', 6, { cx: 230, cy: 120, z: 0.85 }],
  ['营边上，每隔几步就站着一个人', 'ring', 7, { cx: 142, cy: 224, z: 2.6, blow: 1 }],
  ['他把罐子往石头上一摔', 'ring', 4.5, { cx: 134, cy: 232, z: 3, smash: 1, lit: 0.06 }],
  ['一百个罐子跟着碎了', 'ring', 9, { cx: 200, cy: 172, z: 0.72, lit: 1.2 }],
  ['整个平原都亮了', 'ring', 7, { cx: 200, cy: 176, z: 0.95 }],
  ['三百把号角一起吹', 'ring2', 8, { cx: 196, cy: 226, z: 1.9 }],
  ['米甸人从梦里跳起来', 'panic', 8, { cx: 190, cy: 160, z: 1.15 }],
  ['黑暗里，谁也认不出谁', 'panic', 6, { cx: 296, cy: 196, z: 2.1 }],
  ['那三百人，「每个人都站在', 'ring2', 7, { cx: 260, cy: 224, z: 1.5 }],
  ['像蝗虫一样多的人', 'ring2', 8, { cx: 230, cy: 170, z: 0.7, run: 1 }],
  ['天亮了，平原上是倒下的帐篷', 'morn', 7, { cx: 200, cy: 156, z: 1.1 }],
  ['基甸派人跑去找以法莲人', 'chase', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['以法莲人赶到了', 'river', 8, { cx: 220, cy: 150, z: 1.05 }],
  ['把西伊伯杀在一个酒榨那里', 'wine', 7, { cx: 190, cy: 176, z: 1.4 }],
  ['他们把两个首领的头带到', 'meet', 6, { cx: 220, cy: 150, z: 1.05, near: 1 }],
  ['打赢了，应该高兴才对', 'meet', 7, { cx: 206, cy: 154, z: 1.75 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, beards(K, MORE)), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, cam, stars, ridge, flat, sky, tent, bush, rock, camel, soldier } = S;
  const dim = (a, c = '10,12,42') => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -900, 4000, 2600); } };
  const frac = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.6, COL = ['#7a8a62', '#a07a52', '#5f8090', '#b09a72', '#8a5a6a'];
  const mixSky = (v, now, n, d, o) => { if (n < 0.99) sky(d > 0.5 ? 'dawn' : 'day', v, now, o); if (n > 0.01) fade(n, () => sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: o.y })); };
  const host = (y, h, lit, now, dark = 0, x0 = -640, x1 = 1060) => { for (let r = 0; r < 6; r++) { const k = 0.1 + r * 0.032, yy = y + h * Math.pow(r / 5, 1.5), gap = 150 * k + 7; for (let x = x0 + (r % 2) * gap * 0.5, i = 0; x < x1; x += gap, i++) { const q = RN[(i * 7 + r * 41) % 600]; if (q > 0.86) continue; const w = 72 * k, c = dark ? ['#2c2744', '#352d4e'][i % 2] : ['#5b4450', '#6e4a4c', '#4c4058'][i % 3]; poly([[x - w, yy], [x - w * 0.5, yy - 42 * k], [x + w * 0.4, yy - 48 * k], [x + w, yy]], c); if (lit > 0.02 && q < 0.2) oval(x + w * 1.2, yy - 2, 1.3 + k * 3, 1.6 + k * 4, `rgba(255,176,92,${lit * (0.75 + 0.25 * Math.sin(now * 5 + i))})`); } } };
  /** 羊角号：吹口在 (x, y)，朝前上方弯 */
  const horn = (x, y, k = 1, rot = 0, face = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(0, -2); g.quadraticCurveTo(22, 5, 34, -17); g.lineTo(46, -13); g.quadraticCurveTo(32, 18, 0, 5); g.closePath(); g.fillStyle = '#e6cf9a'; g.fill(); oval(40, -15.4, 6.4, 3, '#8a6a44', 0.3); limb([[13, 1], [13, 8]], '#a97f4a', 2); }, rot, face);
  /** 火把：手握的地方在 (x, y)，往上 */
  const torch = (x, y, k, now, on = 1, rot = 0) => put(x, y, k, () => { limb([[0, 10], [0, -28]], '#7a5030', 4.4); box(-4, -36, 8, 12, '#4a3024', 2); if (on > 0.02) blaze(0, -33, 15, 26 * on, now + x); }, rot);
  /** 抱着的罐子；red 是罐口透出来的一点红 */
  const jug = (x, y, k, red = 0) => { S.jar(x, y, k, '#a8623c'); if (red > 0.02) { oval(x, y - 30 * k, 6 * k, 2 * k, `rgba(255,126,64,${red})`); glow(x, y - 32 * k, 24 * k, 0.55 * red, '255,120,60'); } };
  const grass = (x0, x1, y, h, now, c) => { for (let x = x0, i = 0; x < x1; x += 7, i++) { const k = 0.6 + RN[i % 300] * 0.6, w = Math.sin(now * 1.2 + x * 0.05) * 3; limb([[x, y + RN[(i + 90) % 600] * 8], [x + w * 0.5 + (RN[i % 300] - 0.5) * 6, y - h * k * 0.6], [x + w + (RN[i % 300] - 0.5) * 14, y - h * k]], c[i % c.length], 2.6); } };
  /** 趴着往前爬的人，脚在后面 */
  const prone = (who, x, y, now, o = 0, low = 0) => { const q = Math.sin(now * 2.2 + o) * 5; put(x, y, 1, () => person(who, 0, 0, { nod: -0.62 + low * 0.5, h1: [16, -104 - q], h2: [20, -100 + q], step: now * 2.2 + o }), 1.42); };

  /** 山坡：men 3 = 三万二千，2 = 两万两千走了，1 = 一万，0 = 只剩几堆火 */
  const hill = ({ s, now, p }) => {
    const v = cam(p, now), n = p.n; mixSky(v, now, n, p.d, { sun: p.d > 0.5 ? [90, 120, 15] : [90, 30, 15], hills: p.d > 0.5 ? ['#9a7690', '#7d6280'] : ['#a3b598', '#8ea680'], y: 186 });
    lens(v, 0.5, () => { flat(182, n > 0.5 ? '#2f2c52' : '#a59a72'); });
    lens(v, 1, () => {
      const C = n > 0.5 ? '#3f3a60' : p.d > 0.5 ? '#94805a' : '#a99a62', C2 = n > 0.5 ? '#4a4570' : p.d > 0.5 ? '#a5906a' : '#b9aa72'; poly([[-1500, 214], [-200, 206], [120, 204], [260, 196], [420, 170], [1900, 90], [1900, 1300], [-1500, 1300]], C); poly([[-1500, 262], [0, 258], [240, 262], [420, 250], [1900, 230], [1900, 1300], [-1500, 1300]], C2);
      // 人：一层一层走掉
      for (let r = 0; r < 7; r++) for (let k = 0; k < 24; k++) { const i = (k * 11 + r * 37) % 600, u = RN[i], g0 = u < 0.66 ? 2 : u < 0.985 ? 1 : 0, off = cl(g0 === 2 ? 3 - p.men : g0 === 1 ? 2 - p.men - RN[(i + 5) % 600] * 0.35 : 0) - (g0 === 2 ? RN[(i + 5) % 600] * 0.35 * (p.men < 3 ? 1 : 0) : 0), a = cl(1 - off * 1.6); if (a < 0.03) continue; const x = 232 - k * 23 + (r % 2) * 11 + RN[(i + 9) % 600] * 9 - (1 - a) * 260, y = 218 + r * 12 + u * 5, c = COL[i % 5]; if (p.d > 0.5 && u < 0.6 && p.call < 0.3) { oval(x, y - 3, 11, 4, c); oval(x + 11, y - 4, 3, 3, '#8f5c3c'); } else { const K0 = 1.1 + r * 0.1; box(x - 3 * K0, y - 13 * K0, 6 * K0, 13 * K0, c, 2.4); oval(x, y - 16 * K0, 2.8 * K0, 3 * K0, '#8f5c3c'); } }
      const F = p.d > 0.5 || n > 0.2; if (F) for (let k = 0; k < 11; k++) { const x = 206 - k * 49 + RN[k] * 20, y = 226 + (k % 4) * 17; if (n > 0.5 && k % 2) { oval(x, y, 7, 2, '#2f2a44'); continue; } limb([[x - 6, y + 1], [x + 6, y + 1]], '#4a3024', 3); blaze(x, y, 9, 12, now); }
      const X = 296, Y = 222, c = p.call; poly([[X - 34, 262], [X - 28, 232], [X - 12, 222], [X + 20, 221], [X + 34, 238], [X + 40, 262]], n > 0.5 ? '#5d577c' : '#8f7f6c'); poly([[X + 8, 262], [X + 10, 222], [X + 20, 221], [X + 34, 238], [X + 40, 262]], n > 0.5 ? '#4c4769' : '#77685a');
      if (p.light > 0.02) S.above(X, Y, p.light, now);
      person('gideon', X, Y, { face: -1, nod: p.nod - 0.12 * p.light, h1: c > 0.05 ? [lerp(8, 24, c), lerp(-42, -92 + Math.sin(now * 5) * 2, c)] : null, h2: c > 0.05 ? [lerp(-5, -26, c), lerp(-40, -72, c)] : null, breath: br(now) }); dim(0.12 * n);
    });
  };
  const edge = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 176 }); lens(v, 0.5, () => { flat(178, '#2f2c52'); host(184, 34, 1, now, 1); });
    lens(v, 1, () => {
      flat(226, '#3c3860'); oval(330, 250, 190, 18, '#5a4a58');
      // 掀开一面的帐篷，里面点着火
      poly([[196, 240], [222, 148], [300, 116], [384, 126], [448, 160], [478, 240]], '#4a3440'); glow(320, 214, 130, 0.55); poly([[226, 240], [244, 166], [306, 138], [376, 146], [426, 174], [444, 240]], '#8a5238'); poly([[196, 240], [222, 148], [300, 116], [244, 166], [226, 240]], '#39293a'); box(304, 120, 6, 120, '#5a3a2c'); limb([[306, 118], [306, 104]], '#b98d5a', 4); limb([[196, 240], [168, 248]], '#b98d5a', 1.6); limb([[478, 240], [506, 248]], '#b98d5a', 1.6);
      limb([[318, 246], [344, 240]], '#4a3024', 5); limb([[320, 239], [344, 246]], '#4a3024', 5); blaze(331, 244, 22, 25, now); const sh = p.fear * Math.sin(now * 16) * 0.7, t = p.talk;
      person('foe', 272, 246, { face: 1, sit: 1, seat: 14, legs: 'cross', lean: 0.12 * t, h1: t > 0.05 ? [lerp(17, 33, t), lerp(-25, -52 + Math.sin(now * 3) * 6, t)] : null, breath: br(now) }); person('foe2', 392 + sh, 246, { face: -1, sit: 1, seat: 14, legs: 'cross', nod: 0.2 * p.fear, h1: p.fear > 0.05 ? [lerp(17, 22, p.fear), lerp(-25, -48, p.fear)] : null, h2: p.fear > 0.05 ? [lerp(12, 15, p.fear), lerp(-22, -44, p.fear)] : null, breath: br(now, 1) });
      // 草里的两个人
      const b = p.bow; grass(-420, 190, 246, 22, now, ['#3f4a5e', '#46526a', '#38435a']); if (b > 0.5) person('gideon', 92, 256, { face: 1, sit: 1, seat: 12, legs: 'cross', lean: lerp(0.4, 1.15, b), nod: 0.4, h1: [44, -6], h2: [38, -5] }); else prone('gideon', 20, 254, 0, 0, 0); if (b > 0.5) person('purah', 34, 258, { face: 1, sit: 1, seat: 12, legs: 'cross', nod: 0.2, breath: br(now, 2) }); else prone('purah', -72, 258, 0, 1, 0); grass(-420, 196, 268, 26, now + 1, ['#4c5a72', '#53627c', '#445068']); for (let k = 0; k < 16; k++) oval(-60 + RN[k] * 250, 244 + RN[k + 9] * 18, 1.4, 1.6, `rgba(214,232,255,${0.4 + 0.4 * Math.sin(now * 2 + k)})`); dim(0.06);
    });
  };
  /** 发号角、罐子、火把；dark 1 火把已经藏进罐子 */
  const jars = ({ now, p }) => {
    const v = cam(p, now), D = p.dark; sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 200 });
    lens(v, 1, () => {
      flat(222, '#403b62'); oval(180, 252, 420, 26, '#4c4670'); if (D > 0.5) for (let r = 0; r < 3; r++) for (let k = 0; k < 22; k++) { const x = -260 + k * 34 + (r % 2) * 16, y = 218 + r * 5; box(x - 3, y - 15, 6, 15, ['#353056', '#3b365e'][k % 2], 2); oval(x, y - 18, 3, 3.2, '#4c3a4c'); oval(x + 4, y - 9, 1.4, 1, 'rgba(255,120,60,.8)'); }
      const G = 262, M = [['man', 170], ['servant', 128], ['man2', 86], ['man', 44], ['servant', 2], ['man2', -40], ['man', -82]], gv = p.give;
      if (D < 0.5) { limb([[318, 254], [350, 246]], '#4a3024', 6); limb([[320, 245], [350, 254]], '#4a3024', 6); blaze(334, 250, 26, 34, now); for (let k = 0; k < 5; k++) S.jar(384 + k * 21, 252 + (k % 2) * 6, 0.62, '#a8623c'); for (let k = 0; k < 3; k++) horn(286 + k * 10, 262 + k * 3, 0.6, 0.2); }
      M.forEach(([w, x], i) => { const y = 252 + (i % 2) * 5, has = D > 0.5 || (gv > 0.5 && i < 7), o = br(now, i); if (has) { person(w, x, y, { face: 1, h1: [22, -56], h2: [10, -44], breath: o }); if (D < 0.5) torch(x + 26, y - 56, 0.8, now, 0, 0.1); jug(x + (D > 0.5 ? 20 : 12), y - 34, 0.6, D); if (D > 0.5) horn(x + 23, y - 58, 0.4, -0.2); else limb([[x - 6, y - 40], [x + 2, y - 28]], '#e6cf9a', 4); } else person(w, x, y, { face: 1, h1: [30, -52], h2: [24, -46], breath: o }); });
      if (D < 0.5) { person('gideon', G, 254, { face: -1, h1: [36, -60], h2: [28, -50], breath: br(now) }); if (gv > 0.2) { jug(G - 38, 200, 0.55); } } else { const Q = 290; person('gideon', Q, 254, { face: -1, h1: [26, -62], h2: [12, -46], breath: br(now) }); jug(Q - 20, 222, 0.6, 1); horn(Q - 25, 192, 0.42, 0.2, -1); }
      dim(0.1 + 0.12 * D);
    });
  };
  const A0 = 2.05; // 基甸站在圈上的哪里
  const spots = Array.from({ length: 290 }, (_, i) => { const t = (i / 290) * TAU, y = Math.sin(t); let d = Math.abs(t - A0); d = Math.min(d, TAU - d) / Math.PI; return { x: 200 + 276 * Math.cos(t) + (RN[i] - 0.5) * 7, y: 196 + 64 * y + (RN[i + 300] - 0.5) * 6, k: lerp(0.3, 1, (y + 1) / 2), d, c: i, front: y > 0.35 }; }).sort((a, b) => a.y - b.y);
  /** 三百个人围着山谷站一圈。lit 火从基甸那里往两边跑 */
  const ring = ({ s, now, p }) => {
    const v = cam(p, now), L = cl(p.lit), run = p.run; sky('night', v, now, { hills: null }); lens(v, 0.4, () => { ridge(126, 34, '#2b2850', 0.011, 1); });
    lens(v, 1, () => {
      if (L > 0.02) { g.save(); g.translate(200, 150); g.scale(1.9, 0.8); glow(0, 0, 230, 0.5 * L, '255,140,70'); g.restore(); }
      const HC = L > 0.4 ? '#4a3450' : '#302b52'; { const q = [[-1500, 1100], [-1500, 150]]; for (let x = -1500; x <= 1900; x += 24) q.push([x, 140 - 16 * Math.exp(-(((x - 60) / 120) ** 2)) - 20 * Math.exp(-(((x - 330) / 100) ** 2)) - 5 * Math.sin(x * 0.02)]); q.push([1900, 1100]); poly(q, HC); }
      oval(200, 198, 282, 60, '#3a3356'); oval(200, 200, 262, 52, `rgb(${Math.round(lerp(50, 142, L))},${Math.round(lerp(46, 88, L))},${Math.round(lerp(80, 84, L))})`);
      // 营
      const FI = [];
      for (let r = 0; r < 7; r++) { const yy = 164 + r * 11.5, half = 236 * Math.sqrt(Math.max(0, 1 - ((yy - 200) / 52) ** 2)) - 14, k = 0.14 + r * 0.022; for (let x = 200 - half + (r % 2) * 8, i = 0; x < 200 + half; x += 20 + r * 2.4, i++) { const q = RN[(i * 13 + r * 29) % 600]; if (q > 0.9) continue; const w = 72 * k * 0.8, f = run * q, c = L > 0.4 ? ['#5e3a48', '#6d4048', '#503a54'][i % 3] : ['#26223e', '#2e2846'][i % 2]; poly([[x - w, yy], [x - w * 0.5, yy - 42 * k * (1 - f)], [x + w * 0.4, yy - 48 * k * (1 - f)], [x + w, yy]], c); if (q < 0.16 && L < 0.6) FI.push([x + w * 1.3, yy - 1.5]); } }
      for (const [x, y] of FI) oval(x, y, 1.3, 1.8, '#ffb060');
      if (L > 0.5) for (let n = 0; n < 90; n++) { const u = frac(RN[n] + now * (0.03 + 0.05 * run)), y = 168 + RN[n + 90] * 66, x = run > 0.05 ? lerp(60 + RN[n + 200] * 300, 420 + u * 300, run) : 40 + RN[n + 200] * 320 + Math.sin(now * 2.4 + n) * 9, k = 0.55 + (y - 168) / 110; if (n % 9 === 0) camel(x, y, 0.17 + k * 0.05, now * 1.4 + n, { go: 1, c: '#5a3a3c', d: '#482e34' }); else { box(x - 1.6 * k, y - 8 * k, 3.2 * k, 8 * k, '#2a1c30', 1); oval(x, y - 9.6 * k, 1.7 * k, 1.8 * k, '#2a1c30'); } }
      const one = ({ x, y, k, d, c }) => { const on = ramp(p.lit, d * 0.95, d * 0.95 + 0.05), h = 13 * k; box(x - 2.6 * k, y - h, 5.2 * k, h, on > 0.5 ? ['#8a5a4a', '#7a6a58', '#6a5a6a'][c % 3] : ['#1f1b38', '#25203f'][c % 2], 1.6 * k); oval(x, y - h - 2.6 * k, 2.5 * k, 2.7 * k, on > 0.5 ? '#b0704a' : '#2b2440'); if (on > 0.02) { const f = 1 + 0.18 * Math.sin(now * 9 + c * 2.3), fy = y - h - 7 * k, bx = x - 4.6 * k, big = 1 + 1.4 * Math.sin(Math.PI * on) * (on < 1 ? 1 : 0); limb([[bx, y - h * 0.5], [bx, fy + 3 * k]], '#7a5030', 1 * k); oval(bx, fy, 8.5 * k * f, 9.5 * k * f, `rgba(255,150,66,${0.2 * on})`); oval(bx, fy, 2.7 * k * big, 4.7 * k * f * big, '#f58a36'); oval(bx, fy + 1.1 * k, 1.5 * k * big, 2.8 * k * f * big, '#ffe6a0'); } else if (k > 0.55) oval(x + 2.6 * k, y - h * 0.75, 1.1 * k, 0.8 * k, 'rgba(255,110,56,.7)'); };
      spots.forEach((q) => { if (!q.front) one(q); });
      if (L > 0.3) for (const [x, y, r] of [[-60, 190, 90], [460, 190, 90], [200, 140, 130], [60, 150, 90], [340, 150, 90], [200, 236, 130]]) glow(x, y, r, 0.28 * L, '255,150,70');
      // 近处的山头，站在上面的人
      { const q = [[-1500, 1100], [-1500, 210]]; for (let x = -1500; x <= 1900; x += 20) { const t = (x - 200) / 276; q.push([x, Math.abs(t) < 0.999 ? 198 + 64 * Math.sqrt(1 - t * t) * 1.0 : 198 - Math.min(60, (Math.abs(t) - 1) * 60)]); } q.push([1900, 1100]); poly(q, L > 0.4 ? '#3a2844' : '#231f3e'); }
      spots.forEach((q) => { if (q.front && !(q.x > 60 && q.x < 352)) one(q); });
      const top = (x) => 199 + 64 * Math.sqrt(Math.max(0, 1 - ((x - 200) / 276) ** 2)), P = 0.42, near = p.z > 1.2; ['man2', 'man', 'gideon', 'servant', 'man2', 'man', 'servant', 'man2', 'man'].forEach((w, i) => { const G = w === 'gideon', x = G ? 136 : 60 + i * 35, y = top(x) + 3, d = Math.abs(x - 136) / 760, on = ramp(p.lit, d, d + 0.05), b = G ? p.blow : cl(on * 1.5), sm = G ? p.smash : on;
        const up = G ? cl(b) : on, thr = G ? ramp(sm, 0.15, 0.55) : sm, hJ = [lerp(14, -16, ramp(sm, 0.5, 0.95)), lerp(-46, -92, ramp(sm, 0.5, 0.95))];
        person(w, x, y, { k: P, face: 1, h2: sm > 0.02 ? hJ : [12, -46], h1: [lerp(20, 27, up), lerp(-60, -90, up)], nod: -0.14 * up, lean: -0.06 * up, breath: br(now, i), rim: 0 }); horn(x + lerp(24, 10, up) * P, y + lerp(-58, -90, up) * P, 0.32 * lerp(0.8, 1, up), lerp(0.5, 0, up));
        if (sm < 0.5) jug(x + lerp(14, 26, thr) * P, y - lerp(32, -2, thr) * P, 0.62 * P * 1.05, 1); else { const a = ramp(sm, 0.5, 0.95); torch(x + hJ[0] * P, y + hJ[1] * P, 0.42 * 0.85, now, a, -0.12); if (near || G) for (let n = 0; n < 7; n++) { const u = ramp(sm, 0.5, 1), t = -2.9 + n * 0.45, r = 16 * u; put(x + 11 + Math.cos(t) * r, y + 1 + Math.sin(t) * r * Math.sin(Math.PI * u) - 1, 0.42, () => poly([[-6, -4], [5, -6], [7, 3], [-3, 5]], n % 2 ? '#a8623c' : '#8f4a2a'), n * 1.3 + u * 3); } if (G && sm < 0.98) glow(x + 8, y - 8, 60, Math.sin(Math.PI * cl((sm - 0.4) * 1.7)), '255,170,80'); } });
      dim(0.1 * (1 - L));
    });
  };
  const all = {
    hill, hillB: hill, hillC: hill, hillN: hill, hillR: hill, edge, edge2: edge, jars, jars2: jars, ring, ring2: ring,
    /** 米甸人的营，铺到天边 */
    spread({ now, p }) { const v = cam(p, now), n = p.n; if (n) sky('night', v, now, { sun: [330, 20, 11], hills: ['#3d3a66', '#332f58'], y: 170 }); else sky('dawn', v, now, { sun: [90, 120, 15], hills: ['#9a7690', '#7d6280'], y: 170 });
      lens(v, 0.6, () => { flat(168, n ? '#2f2c52' : '#a08a72'); host(174, 60, 1, now, n); }); lens(v, 1, () => { for (let r = 0; r < 2; r++) for (let k = 0; k < 13; k++) { const x = -150 + k * 58 + r * 27, y = 236 + r * 20, u = RN[k + r * 20]; if (u < 0.62) camel(x, y, 0.34 + r * 0.07, now + k, { face: u < 0.3 ? 1 : -1, c: n ? '#5a4a62' : '#a87c56', d: n ? '#4a3c56' : '#8f6644' }); else tent(x, y, 0.34 + r * 0.08, u > 0.85 ? 0.8 : 0, n ? '#37304e' : '#5a3f48', n ? '#2c2642' : '#432f3a'); } if (n) grass(-420, 900, 282, 26, now, ['#3a4560', '#424e6a']); }); },
    /** 近看：卷铺盖的人 */
    pack({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [90, 30, 15], hills: ['#a3b598', '#8ea680'], y: 190 });
      lens(v, 1, () => { flat(218, '#a99a62'); oval(200, 262, 420, 32, '#b9aa72'); const go = p.go, roll = ramp(s, 1.6, 4.6) * (go < 0.05 ? 1 : 0) + (go >= 0.05 ? 1 : 0);
        if (p.many > 0.02) for (let r = 0; r < 4; r++) for (let k = 0; k < 20; k++) { const x = 480 - k * 40 - r * 13 - ((now * 9) % 40) * p.many, y = 214 + r * 7, c = COL[(k + r) % 5]; box(x - 4, y - 20, 8, 20, c, 3); oval(x, y - 24, 4, 4.4, '#8f5c3c'); oval(x + 6, y - 17, 4.4, 5, '#d8c79a'); }
        [['man2', 66, 1], ['servant', 112, 1], ['man', 286, -1], ['man2', 338, -1]].forEach(([w, x, f], i) => { const a = go > 0.05 ? (i % 2 ? 1 : 0) : 0; if (a && go > 0.05) { const X = x - go * 24 - (s * 9) * 1; person(w, X, 250, { face: -1, step: now * 5 + i, h1: [12, -72] }); oval(X + 13, 176, 10, 13, '#d8c79a'); limb([[X + 5, 176], [X + 22, 176]], '#8a5a34', 2); } else person(w, x, 252, { face: f, sit: 1, seat: 14, legs: 'cross', nod: go > 0.05 ? 0.35 : f * 0.05 + 0.12, breath: br(now, i) }); limb([[x - 9, 258], [x + 18, 258]], '#8a7a52', 2); });
        const X = 176 - go * 20 - (go > 0.05 ? s * 12 : 0); if (go < 0.05) { person('man', 170, 254, { face: 1, lean: 0.95, nod: 0.1, h1: [48, -8], h2: [42, -8] }); const w = lerp(74, 4, roll); if (w > 6) poly([[222, 258], [222 + w, 258], [226 + w, 264], [218, 264]], '#c0705a'); const R = lerp(4, 11, roll); box(205, 262 - R * 2, 26, R * 2, '#a85a48', R * 0.8); limb([[212, 263 - R * 2], [212, 261]], '#e6cf9a', 2); limb([[224, 263 - R * 2], [224, 261]], '#e6cf9a', 2); } else { person('man', X, 254, { face: -1, step: now * 5, h1: [12, -74], nod: 0.2 }); put(X + 14, 178, 1, () => { oval(0, 0, 12, 15, '#c0705a'); limb([[-9, 0], [11, 0]], '#8a5a34', 2.4); }); } });
    },
    /** 哈律泉：跪着喝的，和用手捧着舔的 */
    water, waterB: water,
    /** 三百把号角堆在地上 */
    horns({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 150, 16], hills: ['#8a5070', '#6a4260'], y: 190 }); lens(v, 1, () => { flat(216, '#7d6250'); oval(200, 262, 400, 34, '#8f7058'); for (let k = 0; k < 9; k++) { const x = 470 + k * 22 + s0(now, k), y = 222; box(x - 4, y - 22, 8, 22, COL[k % 5], 3); oval(x, y - 26, 4, 4.4, '#8f5c3c'); } put(200, 262, 1, () => { oval(0, 2, 104, 12, 'rgba(60,34,40,.35)'); for (let k = 0; k < 34; k++) { const r = Math.floor(k / 12), x = -78 + (k % 12) * 13 + r * 9, y = -6 - r * 13 + RN[k] * 6; if (r === 2 && (k % 12 < 1 || k % 12 > 9)) continue; horn(x, y, 0.72, (RN[k + 40] - 0.5) * 1.6, RN[k + 70] < 0.5 ? 1 : -1); } }); for (const [x, c] of [[72, '#c9b07e'], [52, '#b99a66'], [334, '#c9b07e']]) put(x, 264, 1, () => { poly([[-17, 0], [-20, -22], [-7, -32], [8, -32], [20, -20], [17, 0]], c); limb([[-9, -30], [10, -30]], '#8a6a44', 3); }); person('gideon', 278, 258, { face: -1, nod: 0.35, h1: [28, -50], breath: br(now) }); }); },
    /** 两个人趴在草里 */
    crawl({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [330, 30, 11], hills: ['#3d3a66', '#332f58'], y: 186 }); lens(v, 0.5, () => { flat(186, '#2f2c52'); host(192, 30, 1, now, 1); }); lens(v, 1, () => { poly([[-1500, 60], [-200, 200], [120, 232], [500, 250], [1900, 280], [1900, 1300], [-1500, 1300]], '#3c3860'); grass(-420, 760, 244, 26, now, ['#3f4a5e', '#46526a', '#38435a']); prone('purah', p.x - 104, 256, now, 1.4); prone('gideon', p.x - 4, 262, now, 0); grass(-420, 760, 276, 26, now + 1, ['#4c5a72', '#53627c', '#445068']); for (let k = 0; k < 26; k++) oval(-60 + RN[k] * 520, 240 + RN[k + 9] * 28, 1.4, 1.6, `rgba(214,232,255,${0.4 + 0.4 * Math.sin(now * 2 + k)})`); }); },
    /** 梦：一个大麦饼滚下山，撞翻帐篷 */
    dream({ s, now, p }) { const v = cam(p, now), w = cl((s - 0.3) / 3.6); v.cx = lerp(-60, 250, w * w * (3 - 2 * w) * 0.35 + w * w * 0.65); v.cy = lerp(96, 158, w); v.z = lerp(1.25, 1, w); wash(['#3a1f4c', '#7a3a6a', '#d98a6a', '#f3cf9a']); lens(v, 0.12, () => { for (let n = 0; n < 40; n++) oval(-280 + RN[n] * 960, -120 + RN[n + 80] * 220, 1.2, 1.2, 'rgba(255,244,214,.6)'); }); lens(v, 0.45, () => ridge(196, 24, '#a05a76', 0.013, 2));
      lens(v, 1, () => { const hy = (x) => (x < 210 ? 236 - 0.0021 * (210 - x) ** 2 : 236), q = [[-1500, 1300], [-1500, -2000]]; for (let x = -420; x <= 210; x += 14) q.push([x, hy(x)]); q.push([1900, 236], [1900, 1300]); poly(q, '#8a5070'); poly([[-1500, 250], [160, 248], [1900, 250], [1900, 1300], [-1500, 1300]], '#9a5e74');
        for (const [x, k] of [[480, 0.8], [560, 1], [440, 0.6]]) tent(x, 236, k, 0, '#5a3450', '#452840');
        const u = cl((s - 0.3) / 3.6), x = lerp(-130, 262, u * u * (3 - 2 * u) * 0.35 + u * u * 0.65), hop = u < 1 ? Math.abs(Math.sin(u * 13)) * 13 * (1 - u * 0.5) : 0, R = 27, y = hy(x) - R * 0.86 - hop, f = ramp(s, 3.7, 4.7) * p.fall; if (u < 1) for (let n = 1; n < 6; n++) oval(x - n * 17, hy(x - n * 17) - 4 - n, 7 - n, 4, `rgba(255,226,190,${0.4 - n * 0.06})`);
        put(lerp(340, 372, f), 240 - Math.sin(Math.PI * f) * 40 - f * 6, 1.25, () => { if (f < 0.5) tent(0, 0, 1, 0.6, '#6a3a4c', '#512c40'); else { poly([[-80, 6], [-52, -10], [-16, -18], [22, -12], [56, -16], [86, 6]], '#6a3a4c'); poly([[-80, 6], [-52, -10], [-16, -18], [-30, 6]], '#512c40'); limb([[-22, -16], [-40, -46]], '#b98d5a', 4); limb([[30, -12], [58, -40]], '#b98d5a', 4); limb([[4, -14], [10, -34]], '#b98d5a', 4); } }, f < 0.5 ? f * 2.4 : (1 - f) * 0.8); if (f > 0.02 && f < 1) for (let n = 0; n < 8; n++) oval(280 + n * 22, 236 - RN[n] * 26, 22, 11, `rgba(255,226,196,${0.5 * Math.sin(Math.PI * f)})`);
        put(x, y, 1, () => { oval(0, 0, R * 1.08, R * 0.96, '#a86a34'); oval(-1, -2, R * 0.98, R * 0.85, '#c98a48'); for (let n = 0; n < 9; n++) { const t = n * 2.4, r = 5 + (n % 3) * 7; oval(Math.cos(t) * r, Math.sin(t) * r * 0.9, 2.4, 1.7, n % 2 ? '#8f5628' : '#e6b878'); } limb([[-12, -8], [-2, -13], [10, -9]], '#8f5628', 2.4); limb([[-9, 9], [4, 7]], '#8f5628', 2.4); }, u < 1 ? (x + 130) / 24 : 16.4); }); },
    /** 三队人从山坡上分开走，罐口一点点红 */
    march({ s, now, p }) { const v = cam(p, now); sky('night', v, now, { hills: ['#3d3a66', '#332f58'], y: 150 }); lens(v, 0.6, () => { flat(150, '#2f2c52'); host(154, 26, 0.9, now, 1); }); lens(v, 1, () => { poly([[-1500, 120], [-160, 172], [0, 184], [200, 176], [400, 186], [560, 170], [1900, 110], [1900, 1300], [-1500, 1300]], '#3c3860');
      const go = 0.25 + 0.75 * ramp(s, 0, 6), P = [[[200, 268], [90, 262], [-20, 236], [-130, 190]], [[200, 268], [120, 244], [290, 214], [206, 186]], [[200, 268], [310, 262], [420, 236], [530, 188]]], pt = (q, u) => { const a = (1 - u) ** 3, b = 3 * u * (1 - u) ** 2, c = 3 * u * u * (1 - u), d = u ** 3; return [0, 1].map((k) => a * q[0][k] + b * q[1][k] + c * q[2][k] + d * q[3][k]); };
      P.forEach((q) => { g.beginPath(); g.moveTo(...q[0]); g.bezierCurveTo(...q[1], ...q[2], ...q[3]); g.strokeStyle = '#524c78'; g.lineWidth = 15; g.lineCap = 'round'; g.stroke(); });
      const M = []; P.forEach((q, r) => { for (let k = 0; k < 26; k++) { const u = go - k * (r === 1 ? 0.07 : 0.034); if (u < 0.01) continue; const [x, y] = pt(q, u); M.push([x + (k % 2) * 5 - 2, y + (k % 2) * 3, lerp(1.5, 0.85, u), k + r]); } }); for (let k = 0; k < 40; k++) { const u = RN[k]; if (go * 1.1 > 0.3 + u) continue; M.push([170 + RN[k + 40] * 60, 262 + RN[k + 80] * 22, 1.6, k]); } M.sort((a, b) => a[1] - b[1]).forEach(([x, y, k, c]) => { const b = Math.abs(Math.sin(now * 5 + c)) * 0.8; box(x - 3 * k, y - 14 * k - b, 6 * k, 14 * k, ['#6a5a5e', '#54607a', '#7a6a62'][c % 3], 2 * k); oval(x, y - 17 * k - b, 2.8 * k, 3 * k, '#7a5444'); oval(x + 2.4 * k, y - 9 * k - b, 1.7 * k, 1.2 * k, '#ff7a3c'); oval(x + 2.4 * k, y - 9 * k - b, 4.6 * k, 3.6 * k, 'rgba(255,120,60,.18)'); }); dim(0.06); }); },
    /** 近看：点着的火把放进空罐子 */
    jar1({ s, now, p }) { const v = cam(p, now), t = ramp(s, 1.8, 4.6) * p.inn, dk = ramp(t, 0.5, 1); wash(['#0b0f2c', '#1a2350', '#2f2c58']); lens(v, 0.12, () => stars(0.8, now)); lens(v, 1, () => { flat(236, '#2f2b50'); glow(200, lerp(20, 120, t), 260, 0.6 * (1 - dk), '255,160,80');
        const ty = lerp(116, 226, t), J = () => { g.beginPath(); g.moveTo(162, 122); g.bezierCurveTo(110, 150, 112, 226, 158, 246); g.lineTo(242, 246); g.bezierCurveTo(288, 226, 290, 150, 238, 122); g.closePath(); g.fillStyle = `rgb(${Math.round(lerp(176, 96, dk))},${Math.round(lerp(100, 56, dk))},${Math.round(lerp(62, 58, dk))})`; g.fill(); limb([[126, 172], [200, 184], [274, 172]], dk > 0.5 ? '#8a5a4a' : '#e9b478', 4); };
        oval(200, 120, 42, 10, '#2a1620'); limb([[200, ty], [200, ty - 104]], '#7a5030', 13); 
        J(); oval(200, 121, 43, 11, dk > 0.3 ? `rgba(255,110,52,${0.5 + 0.12 * Math.sin(now * 7)})` : '#3a1f22'); oval(200, 123, 34, 7, dk > 0.3 ? `rgba(255,170,90,${0.55 + 0.15 * Math.sin(now * 6)})` : '#241318');
        if (t < 0.98) { g.save(); g.beginPath(); g.rect(-200, -400, 800, 523); g.clip(); limb([[200, ty - 10], [200, ty - 130]], '#7a5030', 13); box(188, ty - 30, 24, 34, '#4a3024', 5); g.restore(); if (ty < 132) blaze(200, ty - 16, 42, 58, now); }
        g.beginPath(); g.ellipse(200, 121, 43, 11, 0, 0, TAU); g.strokeStyle = dk > 0.5 ? '#7a4a40' : '#8f4a2a'; g.lineWidth = 6; g.stroke(); if (dk > 0.2) { glow(200, 104, 80, 0.6 * dk, '255,120,60'); }
        const hx = 200, hy = ty - 128; if (hy > -200) { limb([[hx + 150, hy - 70], [hx + 12, hy + 2]], '#a56b45', 30); limb([[hx + 150, hy - 70], [hx + 74, hy - 31]], '#b98a4a', 44); oval(hx, hy + 4, 18, 20, '#a56b45'); for (let n = 0; n < 4; n++) limb([[hx + 10, hy - 9 + n * 9], [hx - 13, hy - 7 + n * 9]], n % 2 ? '#a56b45' : '#9a623f', 8.4); } }); },
    /** 营边上，刚换班的哨兵，望着黑的山 */
    watch({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: null }); lens(v, 0.4, () => { ridge(172, 62, '#1d1a38', 0.012, 2); }); lens(v, 0.6, () => ridge(204, 38, '#262244', 0.016, 5)); lens(v, 1, () => { flat(226, '#3a3558'); oval(180, 256, 300, 22, '#4a4262'); tent(20, 240, 1.15, 0, '#37304e', '#2c2642'); tent(-160, 244, 1.2, 0, '#37304e', '#2c2642'); tent(470, 246, 1.1, 0, '#37304e', '#2c2642'); limb([[262, 256], [288, 249]], '#4a3024', 5); limb([[264, 249], [288, 256]], '#4a3024', 5); blaze(275, 253, 17, 18, now); const r = Math.sin(now * 3) * 2; person('foe', 168, 254, { face: 1, nod: 0.12, h1: [15 + r, -84], breath: br(now) }); person('foe2', 222, 252, { face: 1, nod: 0.02, h1: [18, -58], breath: br(now, 1) }); limb([[241, 252], [241, 138]], '#b98d5a', 3); poly([[237, 140], [241, 124], [245, 140]], '#cfd6da'); limb([[148, 254], [148, 140]], '#b98d5a', 3); poly([[144, 142], [148, 126], [152, 142]], '#cfd6da'); limb([[148, 200], [160, 204]], '#a0653f', 6); person('foe', 336, 254, { face: 1, step: now * 3, nod: 0.3 }); }); },
    /** 营里：四面是火，骆驼乱跑 */
    panic({ s, now, p }) { const v = cam(p, now); wash(['#120f2e', '#3a1f3a', '#8a3f34', '#d9783a']); lens(v, 0.12, () => stars(0.4, now)); lens(v, 0.4, () => { ridge(176, 40, '#4a2636', 0.012, 2); for (let n = 0; n < 60; n++) { const x = -340 + n * 18, y = 176 - 40 * (0.6 + 0.4 * Math.sin(x * 0.012 + 2) + 0.22 * Math.sin(x * 0.0324 + 4)), f = 1 + 0.2 * Math.sin(now * 9 + n * 2); oval(x, y - 7, 8, 9 * f, 'rgba(255,150,66,.25)'); oval(x, y - 7, 2.4, 4.6 * f, '#ff9a40'); oval(x, y - 6, 1.3, 2.6 * f, '#ffe9a8'); limb([[x, y], [x, y - 3]], '#2a1420', 2); } });
      lens(v, 1, () => { flat(218, '#5a3038'); oval(200, 262, 460, 36, '#6e3c3e'); tent(-10, 236, 1.15, 0, '#4a2838', '#371e2e'); put(420, 240, 1.2, () => { poly([[-80, 6], [-52, -14], [-16, -30], [22, -16], [56, -20], [86, 6]], '#4a2838'); limb([[-16, -28], [-34, -58]], '#8a6444', 4); limb([[30, -16], [52, -46]], '#8a6444', 4); });
        for (let n = 0; n < 26; n++) { const f = n % 2 ? 1 : -1, x = 200 + f * (((RN[n] * 700 + now * (34 + RN[n + 9] * 30)) % 700) - 350), y = 224 + RN[n + 30] * 12, q = Math.sin(now * 11 + n) * 4; limb([[x - q, y], [x, y - 11], [x + q, y]], '#2a1622', 3); box(x - 4, y - 27, 8, 17, '#2a1622', 3); oval(x + f * 2, y - 31, 4, 4.4, '#2a1622'); }
        camel(86 + Math.sin(now * 0.7) * 22, 240, 0.8, now * 2, { go: 1, c: '#7a4a38', d: '#633a30' }); camel(462 + Math.sin(now * 0.6) * 18, 244, 0.85, now * 2.2, { face: -1, go: 1, c: '#8a5640', d: '#6d4234' });
        const X = 236 + Math.sin(now * 1.4) * 8; person('foe', X, 262, { face: 1, step: now * 8, lean: 0.2, h1: [30, -88], h2: [-20, -70] }); person('foe2', 344, 266, { face: -1, lean: -0.22, nod: 0.1, h1: [26, -84], h2: [22, -70], breath: br(now) }); for (const [hx, hy, tx, ty] of [[X + 30, 174, X + 52, 146], [318, 182, 296, 152]]) { limb([[hx, hy], [tx, ty]], '#dfe5e8', 3.6); limb([[hx - (ty - hy) * 0.16, hy + (tx - hx) * 0.16], [hx + (ty - hy) * 0.16, hy - (tx - hx) * 0.16]], '#e0a850', 3); } for (const [x, y, r] of [[286, 270, 0.3], [310, 276, -0.5], [180, 274, 0.1]]) put(x, y, 1, () => { limb([[-20, 0], [16, 0]], '#cfd6da', 3.4); limb([[17, -5], [17, 5]], '#e0a850', 3); limb([[18, 0], [25, 0]], '#7a4a30', 4); }, r); S.dust(236, now, 0.14, '255,170,110'); }); },
    morn({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [250, 160, 18], hills: ['#a87a86', '#8a6478'], y: 196 }); lens(v, 0.6, () => { flat(200, '#a08468'); for (let n = 0; n < 22; n++) { const x = -330 + n * 48 + RN[n] * 20, y = 206 + RN[n + 9] * 12; poly([[x - 16, y], [x - 9, y - 5], [x + 2, y - 9], [x + 17, y]], ['#6e4a54', '#5d4258'][n % 2]); limb([[x, y - 7], [x + 6, y - 18]], '#8a6444', 1.6); } }); lens(v, 1, () => { flat(222, '#b4936c'); for (const [x, k, f] of [[60, 1.05, 1], [372, 1.2, -1], [-150, 1.2, 1]]) put(x, 248, k, () => { poly([[-80, 6], [-52, -12], [-16, -24], [22, -12], [56, -17], [86, 6]], '#5a3f48'); poly([[-80, 6], [-52, -12], [-16, -24], [-30, 6]], '#432f3a'); limb([[-16, -22], [-36, -54]], '#b98d5a', 4); limb([[30, -13], [54, -42]], '#b98d5a', 4); }, 0, f); camel(216 + Math.sin(now * 0.2) * 14, 252, 1.05, now); limb([[262, 176], [270, 214], [258, 246], [282, 254]], '#d9c08a', 2); camel(130, 226, 0.6, now + 2, { face: -1 }); for (let n = 0; n < 5; n++) { const u = frac(now * 0.07 + n / 5); oval(310 + u * 24, 230 - u * 110, 6 + u * 14, 6 + u * 9, `rgba(120,96,104,${0.3 * (1 - u)})`); } for (const [x, r] of [[150, 0.2], [300, -0.3]]) put(x, 268, 1, () => { limb([[-26, 0], [30, 0]], '#8a5a34', 3); poly([[30, -4], [44, 0], [30, 4]], '#cfd6da'); }, r); }); },
    /** 送信的人在山脊上跑 */
    chase({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [100, 90, 16], hills: ['#a87a86', '#8a6478'], y: 206 }); lens(v, 1, () => { const y = (x) => 236 - 14 * Math.sin((x + now * 40) * 0.012), q = [[-1500, 1300]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, y(x)]); q.push([1900, 1300]); lens({ ...v, cx: 200, cy: 138, z: 1 }, 0, () => {}); poly(q, '#8a7a5a'); for (let n = 0; n < 9; n++) { const x = 640 - frac(RN[n] + now * 0.045) * 900; bush(x, y(x) + 5 + RN[n + 9] * 8, 0.7 + RN[n] * 0.5, '#6d7f55'); } person('purah', 206, y(206) + 2, { face: 1, step: now * 9, lean: 0.28, nod: -0.1, h1: [24, -62 + Math.sin(now * 9) * 8], h2: [-10, -56 - Math.sin(now * 9) * 8] }); person('servant', 128, y(128) + 2, { face: 1, step: now * 9 + 1.5, lean: 0.26, nod: -0.1, h1: [24, -62 - Math.sin(now * 9) * 8], h2: [-10, -56 + Math.sin(now * 9) * 8] }); for (let n = 0; n < 5; n++) { const u = frac(now * 0.9 + n / 5); oval(110 - u * 60, y(100) - 2 - u * 10, 5 + u * 8, 3 + u * 4, `rgba(236,214,180,${0.5 * (1 - u)})`); } }); },
    /** 约旦河的渡口 */
    river({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [90, 30, 15], hills: ['#a3b598', '#8ea680'], y: 190 }); lens(v, 1, () => { flat(206, '#9aa066'); poly([[-1500, 232], [1900, 226], [1900, 1300], [-1500, 1300]], '#4f93ab'); for (let n = 0; n < 24; n++) { const x = -420 + frac(RN[n] + now * 0.02) * 1240, y = 240 + RN[n + 9] * 60; limb([[x, y], [x + 26, y - 1]], 'rgba(226,244,244,.45)', 2); } for (let n = 0; n < 9; n++) S.bush(-380 + n * 140 + RN[n] * 40, 230, 0.8, '#5f7f4e');
        for (let k = 0; k < 24; k++) soldier(150 + k * 15, 222 + (k % 3) * 4, 1.6, COL[k % 5], '#8f5c3c'); ['ephraim', 'ephraim2', 'ephraim'].forEach((w, i) => { const x = 270 + i * 46; person(w, x, 246 + i * 3, { face: -1, h1: [28, -60], breath: br(now, i) }); limb([[x - 28, 250 + i * 3], [x - 28, 132 + i * 3]], '#b98d5a', 3); poly([[x - 32, 134 + i * 3], [x - 28, 118 + i * 3], [x - 24, 134 + i * 3]], '#cfd6da'); });
        person('foe', 176, 262, { face: 1, nod: 0.45, h1: [14, -48], h2: [10, -46], breath: br(now) }); person('foe2', 128, 264, { face: 1, nod: 0.45, h1: [14, -48], h2: [10, -46], breath: br(now, 2) }); poly([[-1500, 254], [220, 252], [320, 262], [1900, 268], [1900, 1300], [-1500, 1300]], '#458aa3'); for (const x of [128, 176]) limb([[x - 24, 257], [x + 24, 257]], 'rgba(226,244,244,.7)', 2.4); }); },
    /** 酒榨：空的石坑，石沿上搭着一块头巾，旁边一把剑 */
    wine({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [300, 150, 17], hills: ['#8a5070', '#6a4260'], y: 196 }); lens(v, 1, () => { flat(220, '#7d6250'); for (const x of [-60, 380, 450]) { limb([[x, 236], [x + 4, 176]], '#5d4034', 6); limb([[x - 34, 180], [x + 40, 176]], '#5d4034', 4); for (let n = 0; n < 6; n++) oval(x - 30 + n * 13, 178 + (n % 2) * 6, 10, 8, n % 2 ? '#5f7f4e' : '#4f6f46'); for (let n = 0; n < 7; n++) oval(x + 12 + (n % 3) * 5, 192 + Math.floor(n / 3) * 5, 3, 3, '#6a3558'); }
        poly([[40, 262], [58, 214], [300, 210], [330, 262]], '#a08a7a'); poly([[78, 252], [92, 220], [268, 218], [290, 252]], '#4a3438'); poly([[78, 252], [84, 238], [284, 236], [290, 252]], '#6a3a4c'); poly([[330, 262], [346, 236], [392, 238], [398, 266]], '#8f7a6c'); oval(366, 240, 18, 5, '#4a3438'); limb([[40, 262], [58, 214], [300, 210], [330, 262]], '#b9a490', 4);
        put(262, 259, 1, () => { oval(0, 3, 40, 5, 'rgba(40,24,30,.3)'); poly([[-36, 2], [-30, -5], [-14, -8], [2, -5], [16, -9], [32, -4], [38, 2], [24, 6], [8, 4], [-8, 8], [-24, 5]], '#c9b79c'); limb([[-26, 0], [-12, -3], [0, 1]], '#9f8c74', 1.4); limb([[6, -1], [18, -4], [28, 0]], '#9f8c74', 1.4); limb([[-20, 5], [-4, 0], [12, 2], [26, -2]], '#6a4a3a', 2); }); put(140, 266, 1, () => { limb([[-26, 0], [18, 0]], '#cfd6da', 4); limb([[19, -6], [19, 6]], '#e0a850', 3.4); limb([[20, 0], [29, 0]], '#7a4a30', 5); }, -0.12); dim(0.14); }); },
    /** 约旦河那边：累坏了的基甸，和走过来的以法莲人 */
    meet({ now, p, B }) { const v = cam(p, now); sky('dusk', v, now, { sun: [90, 152, 17], hills: ['#a0586a', '#7a4460'], y: 196 }); lens(v, 0.6, () => { flat(200, '#7a5a5a'); poly([[-1500, 212], [1900, 206], [1900, 224], [-1500, 228]], '#6f8fa8'); }); lens(v, 1, () => { flat(226, '#8f6a58'); const go = Math.abs(p.near - B.p.near) > 0.05, x = lerp(420, 262, p.near);
        for (let k = 0; k < 16; k++) soldier(x + 100 + k * 17, 234 + (k % 3) * 5, 1.9, COL[(k + 2) % 5], '#8f5c3c');
        person('man2', 24, 246, { sit: 1, seat: 14, legs: 'cross', nod: 0.5, breath: br(now, 1) }); person('servant', 72, 250, { sit: 1, seat: 14, legs: 'cross', nod: 0.35, breath: br(now, 2) }); limb([[88, 256], [122, 252]], '#7a5030', 4); oval(124, 251, 6, 4, '#2f2024'); person('gideon', 150, 250, { face: 1, nod: 0.05, breath: Math.sin(now * 2.4) * 1.4 });
        for (const [o, c] of [[14, '#7a2f3a'], [58, '#54446a']]) { const X = x + o; limb([[X, 246], [X + 6, 112]], '#b98d5a', 3); poly([[X + 6, 114], [X + 30, 122], [X + 24, 146], [X + 5, 140]], c); }
        [['ephraim', 0], ['ephraim2', 40], ['ephraim', 82]].forEach(([w, o], i) => person(w, x + o, 250 + i * 3, { face: -1, step: go ? now * 5 + i : null, h1: i === 0 ? [32, -58] : [10, -58], h2: i === 0 ? [-9, -46] : [14, -54], nod: 0.04, breath: br(now, i) }));
        dim(0.05); }); },
  };
  return { ...all, spreadN: all.spread };
  function s0(now, k) { return ((now * 7 + k * 3) % 40); }
  function water({ s, now, p }) {
    const v = cam(p, now); sky('noon', v, now, { sun: [90, 24, 17], hills: ['#a3b598', '#8ea680'], y: 186 });
    lens(v, 0.6, () => { flat(196, '#b9ab70'); }); lens(v, 1, () => {
      flat(214, '#bba86c'); if (p.pick < 0.5) for (let r = 0; r < 3; r++) for (let k = 0; k < 30; k++) { const x = -420 + k * 36 + r * 13, y = 214 + r * 6; box(x - 4, y - 18, 8, 18, COL[(k + r) % 5], 3); oval(x, y - 22, 4, 4.4, '#8f5c3c'); }
      const W0 = ['man', 'servant', 'man2', 'man', 'servant', 'man2', 'man', 'servant']; [-96, -48, 0, 48, 96, 146, 372, 420].forEach((x, i) => { const bob = Math.sin(now * 1.6 + i * 1.3) * 0.06, f = i > 5 ? -1 : 1; person(W0[i], x, 250 + (i % 2) * 4, { face: f, sit: 1, seat: 13, legs: 'cross', lean: 1.12 + bob, nod: 0.45, h1: [42, 2], h2: [36, 3] }); });
      const lap = (w, x, y, o, f) => { const u = 0.5 + 0.5 * Math.sin(now * 1.5 + o); person(w, x, y, { face: f, lean: 0.34 + 0.04 * u, nod: 0.22, h1: [31, -84 - u * 2], h2: [27, -80 - u * 2], breath: 0 }); oval(x + f * 36, y - 86 - u * 2, 6, 2.6, '#cfeaf4'); for (let n = 0; n < 5; n++) { const q = frac(now * 0.9 + n / 5 + o); oval(x + f * (29 + (n % 3) * 3), y - 80 + q * 74, 1.4, 2.6, `rgba(196,230,244,${1 - q * 0.6})`); } };
      if (p.pick < 0.5) { lap('servant', 200, 248, 0, 1); lap('man2', 322, 250, 1.7, -1); } else { person('gideon', 240, 238, { face: 1, h1: [36, -70 + Math.sin(now * 2) * 4], breath: br(now) }); ['servant', 'man2', 'man', 'servant', 'man2'].forEach((w, i) => person(w, 304 + i * 34, 234 + (i % 2) * 5, { face: -1, k: 0.96, h1: [15, -50], nod: 0.04, breath: br(now, i) })); for (let r = 0; r < 2; r++) for (let k = 0; k < 14; k++) { const x = 330 + k * 20 + r * 9, y = 212 + r * 6; box(x - 4, y - 18, 8, 18, COL[(k + r) % 5], 3); oval(x, y - 22, 4, 4.4, '#8f5c3c'); } }
      poly([[-1500, 262], [-100, 252], [120, 256], [300, 254], [480, 257], [1900, 262], [1900, 1300], [-1500, 1300]], '#4f9ab4'); limb([[-1500, 262], [-100, 252], [120, 256], [300, 254], [480, 257], [1900, 262]], '#d9f0f0', 3); for (let n = 0; n < 26; n++) { const x = -420 + frac(RN[n] + now * 0.012) * 1240, y = 264 + RN[n + 9] * 50; limb([[x, y], [x + 24, y]], 'rgba(226,244,244,.45)', 2); } if (p.pick < 0.5) for (const [x, o] of [[8, 0], [104, 0.4], [202, 0.7]]) { const u = frac(now * 0.5 + o); g.beginPath(); g.ellipse(x, 262, 6 + u * 24, 2 + u * 5, 0, 0, TAU); g.strokeStyle = `rgba(230,246,250,${0.7 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); } rock(450, 254, 1.6); rock(-150, 256, 1.2);
    });
  }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
