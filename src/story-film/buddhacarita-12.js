// 《佛所行赞》第 12 章，「讲成故事」：王子只问一件事，两位老师都教到了头；六年断食，一碗乳粥，五个同伴走了，他一个人坐到大树底下。
// 王子只画成一团光。白鸟就是老师说的「看着田的那一位」：在田边、在笼子里、在枝头，是同一只。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  yard: { cx: 200, cy: 150, z: 1, sx: 430, call: 0, talk: 0, fire: 0, lean: 0, dim: 0 },
  yardSit: { cx: 200, cy: 155, z: 1.2, sx: 270, call: 0, talk: 0, fire: 0, lean: 0, dim: 0 },
  tether: { cx: 200, cy: 160, z: 1, snap: 0 },
  oldking: { cx: 200, cy: 160, z: 1.1, x: 150, drop: 0 },
  field: { cx: 200, cy: 170, z: 1, mud: 0.1, storm: 0, dark: 0, altar: 0, say: 0, out: 0, turn: 0 },
  steps: { cx: 120, cy: 170, z: 1, lv: 0, crowd: 0, hollow: 0 },
  cage: { cx: 200, cy: 130, z: 1.1, open: 0, fly: 0 },
  seed: { cx: 200, cy: 160, z: 1, rain: 0, up: 0 },
  lamp: { cx: 200, cy: 160, z: 1.1, on: 1, sx: 292, wind: 0 },
  river: { cx: 200, cy: 160, z: 1, sx: 420, thin: 0, yr: 0, five: 0 },
  riverYears: { cx: 200, cy: 165, z: 1.1, sx: 200, thin: 0, yr: 0, five: 1 },
  riverLate: { cx: 200, cy: 170, z: 1.2, sx: 200, thin: 1, yr: 6, five: 1 },
  grain: { cx: 200, cy: 150, z: 1, n: 0 },
  jambu: { cx: 200, cy: 150, z: 1, calm: 0 },
  milk: { cx: 200, cy: 170, z: 1, wade: 0, bend: 0, nx: 480, give: 0, eat: 0, leave: 0 },
  earth: { cx: 200, cy: 150, z: 1, x: 40, wake: 0, birds: 0 },
  tree: { cx: 200, cy: 140, z: 0.9, sx: 420, grass: 0, sit: 0, hush: 0, gods: 0, dark: 0 },
};
export const BEATS = chain(START, [
  ['林子深处住着一位老师', 'yard', 6, { cx: 130, cy: 158, z: 1.35 }],
  ['看见树中间走来一个人', 'yard', 6, { sx: 380, cx: 235, cy: 150, z: 1.05 }],
  ['「欢迎！」', 'yard', 5, { call: 1, cx: 128, cy: 146, z: 2 }],
  ['两个人互相问了好', 'yard', 7, { call: 0, sx: 270, lean: 1, cx: 196, cy: 162, z: 1.35 }],
  ['他割断了情爱的绳索', 'tether', 7, { snap: 1, cx: 235, cy: 160, z: 1.15 }],
  ['国王老了，把王位交给孩子', 'oldking', 7, { x: 275, drop: 1, cx: 220, cy: 165, z: 1.3 }],
  ['我觉得稀奇的是', 'yardSit', 6, { sx: 270, lean: 1, cx: 262, cy: 170, z: 2.3 }],
  ['我不必考验你', 'yardSit', 6, { talk: 0.7, lean: 0.3, cx: 132, cy: 160, z: 2.1 }],
  ['王子听了很高兴', 'yardSit', 6, { talk: 0, lean: 0, cx: 205, cy: 160, z: 1.2 }],
  ['然后他问了', 'yardSit', 6, { cx: 252, cy: 166, z: 1.8 }],
  ['请听我们的定论', 'yardSit', 6, { talk: 1, cx: 150, cy: 156, z: 1.55 }],
  ['他说起一块田', 'field', 6, { cx: 200, cy: 172, z: 0.85 }],
  ['还有一个看着田的', 'field', 6, { cx: 312, cy: 178, z: 2.1 }],
  ['他天天在田里踩', 'field', 7, { mud: 0.75, cx: 190, cy: 196, z: 1.7 }],
  ['田里有一点动静', 'field', 6, { say: 1, mud: 0.85, cx: 186, cy: 178, z: 1.25 }],
  ['一场大雨把庄稼打倒了', 'field', 7, { say: 0, storm: 1, cx: 195, cy: 188, z: 1.4 }],
  ['他拜火，洒水', 'field', 6, { storm: 0.3, altar: 1, turn: 1, cx: 150, cy: 196, z: 1.8 }],
  ['天黑下来了', 'field', 7, { storm: 0, altar: 0, dark: 1, turn: 0, cx: 200, cy: 158, z: 0.95 }],
  ['他得先看清楚', 'field', 6, { dark: 0.35, mud: 0.45, cx: 225, cy: 192, z: 1.7 }],
  ['他就能走上田埂', 'field', 7, { dark: 0, mud: 0, out: 1, cx: 285, cy: 172, z: 1.35 }],
  ['王子听得很仔细', 'yardSit', 6, { sx: 270, cx: 225, cy: 158, z: 1.4 }],
  ['然后往上走', 'steps', 6, { lv: 0.4, cx: 250, cy: 120, z: 0.75 }],
  ['第一层，欲望放下了', 'steps', 7, { lv: 1, crowd: 1, cx: 196, cy: 142, z: 1.5 }],
  ['第二层，乱跑的念头停了', 'steps', 6, { lv: 2, crowd: 2, cx: 332, cy: 74, z: 1.5 }],
  ['第三层，连欢喜也放下', 'steps', 7, { lv: 4, crowd: 3, cx: 585, cy: -46, z: 1.2 }],
  ['有些人到了这里', 'steps', 5, { crowd: 4, cx: 592, cy: -58, z: 2 }],
  ['再往上，身体不见了', 'steps', 7, { lv: 5, hollow: 1, cx: 740, cy: -106, z: 1.15 }],
  ['像鸟从笼子里飞出', 'cage', 7, { open: 1, fly: 1, cx: 215, cy: 128, z: 1.25 }],
  ['他看着王子，等他点头', 'yardSit', 5, { sx: 270, lean: 0.6, cx: 170, cy: 156, z: 1.6 }],
  ['王子没有马上回答', 'yardSit', 5, { cx: 268, cy: 172, z: 2.6 }],
  ['我听到了这套精微的知识', 'yardSit', 6, { cx: 200, cy: 160, z: 1.15 }],
  ['鸟是飞出来了', 'cage', 6, { open: 1, fly: 1, cx: 300, cy: 104, z: 2.3 }],
  ['那是一粒种子', 'seed', 6, { cx: 200, cy: 176, z: 1.5 }],
  ['雨一来，它又发芽了', 'seed', 7, { rain: 1, up: 1, cx: 200, cy: 150, z: 1.2 }],
  ['院子里烧着一堆火', 'yardSit', 6, { sx: 270, fire: 1, cx: 200, cy: 206, z: 2.4 }],
  ['他说，要走到头', 'yardSit', 6, { fire: 0.4, cx: 262, cy: 166, z: 1.7 }],
  ['王子起身告辞了', 'yardSit', 6, { sx: 470, cx: 235, cy: 156, z: 1.15 }],
  ['对面那一张空了', 'yardSit', 6, { fire: 0, dim: 1, cx: 200, cy: 172, z: 1.7 }],
  ['王子又去找第二位老师', 'lamp', 6, { cx: 200, cy: 158, z: 1.15 }],
  ['像一盏灯，火苗缩到最小', 'lamp', 7, { on: 0, cx: 196, cy: 172, z: 2.7 }],
  ['风一吹，火又着了', 'lamp', 5, { on: 1, wind: 1, cx: 200, cy: 168, z: 2 }],
  ['两位老师都教到了头', 'lamp', 6, { wind: 0, sx: 480, cx: 215, cy: 155, z: 1.1 }],
  ['尼连禅河边', 'river', 6, { sx: 200, cx: 200, cy: 160, z: 0.9 }],
  ['五个修行人早就在那里了', 'river', 6, { five: 1, cx: 200, cy: 172, z: 1.3 }],
  ['或者一粒芝麻', 'grain', 7, { n: 3, cx: 204, cy: 166, z: 1.22 }],
  ['河水涨了，又落了', 'riverYears', 9, { sx: 200, five: 1, yr: 6, thin: 0.7, cx: 200, cy: 158, z: 0.95 }],
  ['只剩皮包骨', 'riverYears', 7, { thin: 1, cx: 200, cy: 184, z: 2 }],
  ['他想起很久以前的一天', 'jambu', 7, { calm: 1, cx: 200, cy: 150, z: 1.05 }],
  ['那时我在阎浮树下得到的方法', 'jambu', 6, { cx: 250, cy: 172, z: 2 }],
  ['这个方法的根本在于饮食', 'riverLate', 6, { sx: 200, five: 1, yr: 6, thin: 1, cx: 205, cy: 176, z: 1.5 }],
  ['他下到河里洗了澡', 'milk', 8, { wade: 1, bend: 1, cx: 190, cy: 184, z: 1.35 }],
  ['牧牛人首领的女儿来了', 'milk', 6, { nx: 268, bend: 0, cx: 240, cy: 168, z: 1.3 }],
  ['她低下头，把一碗乳粥', 'milk', 6, { nx: 246, give: 1, cx: 214, cy: 184, z: 2.4 }],
  ['他接过来，吃了', 'milk', 6, { eat: 1, cx: 200, cy: 176, z: 1.7 }],
  ['五个修行人在远处看见了', 'milk', 6, { nx: 480, give: 0, cx: 60, cy: 170, z: 1.6 }],
  ['他们一个接一个站起来', 'milk', 7, { leave: 1, cx: 60, cy: 162, z: 1 }],
  ['几行脚印，一只空碗', 'milk', 6, { cx: 150, cy: 196, z: 1.7 }],
  ['他往前走。', 'earth', 5, { x: 130, cx: 180, cy: 134, z: 1.1 }],
  ['他每走一步', 'earth', 8, { x: 170, wake: 0.35, cx: 240, cy: 190, z: 1.35 }],
  ['它抬起头来唱', 'earth', 7, { wake: 1, cx: 238, cy: 122, z: 1.4 }],
  ['蓝色的鸟一群一群飞来', 'earth', 7, { birds: 1, cx: 185, cy: 110, z: 1.1 }],
  ['前面有一棵大树', 'tree', 7, { sx: 286, cx: 240, cy: 145, z: 0.95 }],
  ['他坐了下来，稳得像', 'tree', 6, { sx: 200, grass: 1, sit: 1, cx: 200, cy: 186, z: 1.8 }],
  ['我在这地上决不松开', 'tree', 7, { cx: 200, cy: 194, z: 2.8 }],
  ['鸟不叫了，野兽也不叫了', 'tree', 7, { hush: 1, cx: 200, cy: 150, z: 1 }],
  ['天上的众神欢喜极了', 'tree', 8, { gods: 1, dark: 1, cx: 215, cy: 118, z: 0.8 }],
]);

const FOLK = {
  elderking: { skin: '#a56b45', hair: '#b9b0a6', top: '#5f8a5a', edge: '#f4cf7d', cloth: '#4a7048', shade: '#385838', sash: '#f0b451', crown: 1, gown: 1, beard: '#b9b0a6' }, // 比方里那位传位的老国王，不是净饭王
  asc4: { skin: '#a56b45', hair: '#4a3a34', top: null, edge: '#e0c48a', cloth: '#a8643c', shade: '#854c2c', sash: '#d9b27a', bun: 1, robe: 1 },
  asc5: { skin: '#a26a44', hair: '#8f8478', top: null, edge: '#e0c48a', cloth: '#c08a4a', shade: '#9a6c36', sash: '#e8d3a0', beard: '#8f8478', bun: 1 },
};
const FIVE = ['ascetic', 'ascetic2', 'asc4', 'ascetic3', 'asc5'];

const sets = (K) => {
  const S = bcStage(K, FOLK), { g } = K;
  const { poly, limb, box, oval, glow, put, lens, person, blaze, wash, tree, cam, u1, curve, shape, sky, flat, siddhartha, bodhi, grass, rock, leafhut, bowl, dusky, devas, tusker } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const stool = (x, y, c = '#a8703c', d = '#855429') => { for (const u of [-18, 18]) limb([[x + u, y - 16], [x + u * 1.1, y]], d, 6); box(x - 27, y - 23, 54, 8, c, 3); limb([[x - 24, y - 22], [x + 24, y - 22]], '#d09a5c', 1.8); };
  /** 白鸟；flap 拍翅膀 */
  const bird = (x, y, k, now, { flap = 0, face = 1, c = '#fffaf0', d = '#d9d2c4' } = {}) => put(x, y, k, () => {
    const w = Math.sin(now * 11);
    poly([[-9, -4], [-22, -1], [-20, 4], [-7, 2]], d); oval(0, -3, 10, 6.4, c, -0.2); oval(9, -10, 5, 4.8, c); poly([[13, -11], [19, -9], [13, -7.6]], '#e8a23c'); oval(10.4, -11, 0.9, 0.9, '#2a2030');
    if (flap > 0.05) { shape(d, () => { g.moveTo(-6, -5); g.quadraticCurveTo(-10, -5 - 20 * w, -20, -9 - 25 * w); g.quadraticCurveTo(-1, -9 - 15 * w, 5, -4); }); shape(c, () => { g.moveTo(-5, -4); g.quadraticCurveTo(-2, -7 - 22 * w, -9, -11 - 29 * w); g.quadraticCurveTo(8, -10 - 16 * w, 7, -3); }); } else { shape(d, () => { g.moveTo(5, -5); g.quadraticCurveTo(-4, -10, -15, 0); g.quadraticCurveTo(-3, 4, 5, -5); }); for (const u of [-1, 3]) limb([[u, 2], [u, 8]], '#e8a23c', 1.4); }
  }, 0, face);
  const rainfall = (a, now, c = '200,220,240', m = 60) => { for (let n = 0; n < m; n++) { const u = u1(RN[n] + now * (1.1 + RN[n + 60] * 0.5)), x = -200 + RN[n + 120] * 800 - u * 30, y = -120 + u * 420; limb([[x, y], [x - 4, y + 15]], `rgba(${c},${0.55 * a})`, 1.5); } };
  const sitter = (who, x, y, f, k = 0.86, more = {}) => person(who, x, y, { k, face: f, sit: 1, seat: 12, legs: 'cross', h1: [20, -26], h2: [15, -22], ...more });

  /** 尼连禅河边的沙岸 */
  function bank(v, now, { rise = 0, dark = 0, sun = [320, 40, 16] } = {}) {
    sky('pale', v, now, { sun, snow: 1, hills: ['#a9bcc0', '#8fb09a'], y: 196 });
    lens(v, 0.7, () => { flat(206, '#a8c08a'); for (let n = -5; n < 12; n++) tree(n * 88 + RN[n + 12] * 40, 213, 0.5, '#6f9f74', '#5a8862'); });
    if (dark > 0.02) { g.fillStyle = `rgba(20,24,66,${0.66 * dark})`; g.fillRect(-1600, -900, 3600, 2200); }
    lens(v, 1, () => { flat(220, '#ead9ae'); oval(200, 226, 620, 8, '#f3e6c2'); for (let n = 0; n < 26; n++) oval(-300 + RN[n + 40] * 1000, 226 + RN[n + 70] * 22, 5, 1.2, '#d6c08e');
      const y = 262 - rise * 14; oval(200, y + 4, 1700, 8, '#cdb886'); S.river(y, 120, now); if (dark > 0.02) { g.fillStyle = `rgba(20,24,66,${0.42 * dark})`; g.fillRect(-1600, 200, 3600, 700); } });
  }

  const all = {
    /** 阿罗蓝的院子 */
    yard({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'sx', 3); S.forest(v, now, { time: 'day', deep: 0.6 });
      lens(v, 0.8, () => { for (const [x, f, w] of [[186, -1, 'ascetic3'], [222, -1, 'brahmin'], [20, 1, 'ascetic']]) sitter(w, x, 218, f, 0.52); });
      lens(v, 1, () => {
        leafhut(-24, 236, 1.5); leafhut(470, 234, 1.2); stool(122, 236); stool(274, 236);
        for (const u of [-13, 0, 13]) box(194 + u, 233, 12, 7, '#a8543a', 2); if (p.fire > 0.02) blaze(200, 234, 22 + 6 * p.fire, 16 + 30 * p.fire, now); else { limb([[190, 233], [210, 229]], '#5d3d33', 4); limb([[191, 229], [209, 233]], '#6d4a3c', 4); }
        const up = p.call, t = p.talk * Math.sin(now * 1.7) * 3;
        person('arada', 122, 236, { sit: 1 - up, seat: 27, lean: 0.03 + 0.15 * p.lean, nod: p.dim * 0.3 - 0.05 * up, breath: Math.sin(now * 1.3) * 0.6, h1: up > 0.4 ? [27, -92 + Math.sin(now * 4) * 5] : p.talk > 0.1 ? [lerp(17, 34, p.talk), lerp(-38, -62, p.talk) + t] : undefined });
        if (p.sx < 460) { siddhartha(p.sx, 176 - (go ? Math.abs(Math.sin(now * 4)) * 2 : 0), now, { r: 13, cool: 1 }); oval(p.sx, 240, 26, 4, 'rgba(255,240,180,.35)'); }
      });
      dusky(0.6 * p.dim);
    },
    /** 大象挣断绳子 */
    tether({ now, p }) {
      const v = cam(p, now), k = ramp(p.snap, 0.35, 0.6), x = lerp(178, 292, ramp(p.snap, 0.35, 1)); S.wild(v, now, { time: 'dawn' });
      lens(v, 1, () => { for (let n = 0; n < 6; n++) { const u = u1(now * 0.8 + n / 6); oval(x - 60 - u * 40, 236 - u * 14, 8 + u * 10, 5 + u * 6, `rgba(230,205,170,${0.5 * k * (1 - u)})`); }
        limb([[92, 240], [92, 186]], '#6d4a3c', 11); for (const y of [204, 210]) limb([[86, y], [98, y]], '#e0c48a', 4);
        put(x, 240, 1.9, () => { const w = Math.sin(now * 7) * k * 6; for (const [u, q] of [[-18, w], [-7, -w], [10, -w], [19, w]]) limb([[u, -20], [u + q, -3]], '#6f6a80', 9); oval(0, -32, 28, 18, '#7d7890'); oval(27, -40 - k * 4, 13, 13, '#7d7890'); limb([[37, -40 - k * 4], [48, -40 - k * 16], [52, -46 - k * 24]], '#7d7890', 6); oval(20, -39 - k * 4, 8, 11, '#66617a'); limb([[37, -32 - k * 4], [48, -33 - k * 7]], '#fff6e0', 3); oval(32, -44 - k * 4, 1.3, 1.5, '#241b20'); limb([[-27, -36], [-34, -22]], '#66617a', 3); });
        const lx = x - 34, tight = 1 - k; curve('#e0c48a', 4, () => { g.moveTo(97, 207); if (tight > 0.5) g.quadraticCurveTo((97 + lx) / 2, 212, lx, 226); else g.bezierCurveTo(118, 214, 120, 236, 146 + Math.sin(now * 3) * 2, 240); }); if (tight <= 0.5) curve('#e0c48a', 4, () => { g.moveTo(lx, 226); g.quadraticCurveTo(lx - 16, 224 + Math.sin(now * 8) * 4, lx - 32, 236); }); });
    },
    /** 老国王进山 */
    oldking({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2); S.wild(v, now, { time: 'dusk' });
      lens(v, 1, () => { poly([[-60, 262], [90, 236], [420, 232], [470, 240], [150, 262]], '#c9a878'); for (const [x, k] of [[380, 1.7], [450, 2], [330, 1.25]]) tree(x, 238, k, '#5f6a5c', '#4d584e'); person('page', 96, 246, { h1: [18, -56], h2: [15, -52] }); put(114, 186, 0.7, () => { poly([[-13, 0], [-15, -17], [-7, -8], [0, -21], [7, -8], [15, -17], [13, 0]], '#f0b451'); oval(0, -5, 2.6, 2.6, '#c2413c'); });
        person('elderking', p.x, 248, { step: go ? now * 4.6 : null, lean: 0.12, nod: 0.1, h1: [22, -56] }); limb([[p.x + 22, 250], [p.x + 22, 172]], '#8a5a34', 3.4);
        const d = p.drop, y = lerp(196, 252, ramp(d, 0, 0.4)); if (d > 0.02) for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU; oval(178 + Math.cos(t) * 19, y + Math.sin(t) * 7, 4.4, 3.6, n % 2 ? '#a8746a' : '#b59a62'); } });
    },
    /** 一块田，一个陷在里面的人 */
    field({ now, p }) {
      const v = cam(p, now), st = p.storm, dk = p.dark; sky(st > 0.5 ? 'dusk' : 'day', v, now, { sun: [300, 34, 17], hills: ['#9ab4bc', '#7fa892'], y: 190 }); if (st > 0.02) wash([`rgba(46,58,84,${st})`, `rgba(98,112,128,${st})`]);
      lens(v, 0.7, () => { flat(200, '#a3bf86'); for (let n = -5; n < 11; n++) tree(n * 96 + RN[n + 30] * 40, 206, 0.5, '#6fae72', '#589a62'); });
      lens(v, 1, () => {
        flat(212, '#8fb274'); poly([[-1500, 222], [1900, 222], [1900, 900], [-1500, 900]], '#80553a'); for (let r = 0; r < 5; r++) curve('#6b4530', 4, () => { const y = 230 + r * r * 4 + r * 9; g.moveTo(-1500, y); for (let x = -1500; x < 1900; x += 60) g.quadraticCurveTo(x + 30, y + (x % 120 ? 4 : -4), x + 60, y); });
        for (let n = -16; n < 28; n++) for (const r of [0, 1]) { const x = n * 27 + r * 13 + RN[(n + 40) * 2 + r] * 8, y = 226 + r * 9; if (Math.abs(x - 190) < 46 && r) continue; if (x > 272 && x < 420) continue; const w = lerp(Math.sin(now * 1.4 + n) * 3, 17, st), h = lerp(24, 9, st); limb([[x, y], [x + w * 0.5, y - h * 0.6], [x + w, y - h]], '#7fae4c', 2.6); oval(x + w, y - h - 2, 2.4, 5, '#e2c45c', lerp(0, 1.2, st)); }
        // 田埂，埂上的木桩和白鸟
        shape('#a9c07a', () => { g.moveTo(262, 262); g.quadraticCurveTo(290, 212, 330, 210); g.lineTo(440, 212); g.quadraticCurveTo(480, 230, 500, 262); }); limb([[352, 214], [352, 176]], '#8a5a34', 6); bird(352, 167, 0.95, now, { face: -1 });
        if (p.altar > 0.02) { box(92, 236, 40, 9, '#a8543a', 2); blaze(112, 236, 24 * p.altar, 34 * p.altar, now); }
        const o = p.out, x = lerp(190, 312, ramp(o, 0.05, 0.9)), y = lerp(262, 224, ramp(o, 0.2, 0.7)), walk = o > 0.04 && o < 0.9, f = p.turn > 0.5 ? -1 : 1, spin = dk > 0.6 ? Math.sin(now * 1.3) : 1;
        person('farmer', x, y, { k: 1.06, face: dk > 0.6 ? (spin > 0 ? 1 : -1) : f, step: walk ? now * 5 : null, lean: 0.05 + st * 0.35, nod: lerp(0.1, 0.4, st) + (o > 0.9 ? -0.15 : 0), h1: p.altar > 0.5 ? [26, -60] : p.say > 0.3 ? [10, -58 + Math.sin(now * 5) * 3] : dk > 0.6 ? [28, -60 + Math.sin(now * 2) * 8] : st > 0.4 ? [24, -26] : undefined, h2: p.altar > 0.5 ? [22, -57] : p.say > 0.3 ? [26, -88] : dk > 0.6 ? [22, -78] : undefined });
        const m = p.mud * 1.06; if (m > 0.02) { const h = 66 * m; shape('#80553a', () => { g.moveTo(x - 46, y + 10); g.quadraticCurveTo(x - 16, y - 4, x - 13, y - h); g.quadraticCurveTo(x - 7, y - h - 5, x, y - h + 1); g.quadraticCurveTo(x + 8, y - h - 6, x + 14, y - h); g.quadraticCurveTo(x + 17, y - 4, x + 48, y + 10); }); for (let n = 0; n < 6; n++) oval(x - 10 + RN[n] * 22, y - h + 5 + RN[n + 9] * h * 0.8, 3.4, 2, '#6b4530'); }
        if (o > 0.6) for (let n = 0; n < 4; n++) oval(x - 26 - n * 17, 230 + n * 7, 4.4, 2, '#6b4530');
      });
      if (st > 0.05) lens(v, 1, () => rainfall(st, now, '214,228,240'));
      if (dk > 0.01) for (let n = 0; n < 5; n++) { const a = ramp(dk, n * 0.17, n * 0.17 + 0.25); if (a <= 0) continue; const y = -200 + n * 52 + a * 88; g.fillStyle = `rgba(16,10,38,${0.34 * a})`; g.beginPath(); g.moveTo(-1500, -900); g.lineTo(1900, -900); g.lineTo(1900, y); for (let x = 1900; x >= -1500; x -= 80) g.quadraticCurveTo(x - 40, y + (((x / 80) | 0) % 2 ? 22 : -8) + Math.sin(now * 0.7 + n + x) * 4, x - 80, y); g.closePath(); g.fill(); g.fillStyle = `rgba(16,10,38,${0.13 * a})`; g.fillRect(-1500, -900, 3400, 2100); }
    },
    /** 一层一层的石阶 */
    steps({ now, p, B }) {
      const v = cam(p, now), LX = (n) => 70 + n * 136, LY = (n) => 236 - n * 66, h = cl((170 - p.cy) / 320), hl = p.hollow;
      const mix = (a, b, t) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], t))).join(',')})`; wash([mix([90, 163, 196], [10, 14, 44], h), mix([163, 210, 208], [46, 50, 112], h), mix([242, 230, 191], [150, 128, 170], h)]); if (h > 0.35) lens(v, 0.12, () => S.stars((h - 0.35) * 1.5, now));
      lens(v, 0.3, () => { for (let n = 0; n < 9; n++) { const x = -260 + n * 110, y = 226 + RN[n] * 30; oval(x, y, 74, 13, 'rgba(255,252,240,.55)'); oval(x + 24, y - 11, 40, 12, 'rgba(255,252,240,.5)'); } });
      const lit = (n) => mix([196, 170, 136], [120, 112, 166], cl(n / 5));
      lens(v, 1, () => {
        const top = [[-1500, 1000], [-1500, 236]]; for (let n = 0; n < 7; n++) { const x = LX(n), y = LY(n); top.push([x - 58, y], [x + 24, y]); for (let q = 0; q < 6; q++) top.push([x + 24 + q * 9, y - q * 11 - 11], [x + 33 + q * 9, y - q * 11 - 11]); } top.push([LX(7) + 400, LY(7)], [1900, 1000]);
        poly(top, mix([172, 142, 116], [92, 86, 142], h)); for (let n = 0; n < 60; n++) { const x = 60 + RN[n + 200] * 900, y = LY((x - 70) / 136) + 30 + RN[n + 260] * 130; oval(x, y, 12 + RN[n + 300] * 14, 5 + RN[n + 320] * 5, mix([156, 126, 102], [80, 74, 128], h)); }
        for (let n = 0; n < 7; n++) { const x = LX(n), y = LY(n), c = lit(n); box(x - 60, y, 86, 9, c, 3); for (let q = 0; q < 6; q++) { box(x + 24 + q * 9, y - q * 11 - 11, 12, 4, '#fff0d0'); box(x + 24 + q * 9, y - q * 11 - 7, 3, 8, c); }
          if (n === 5 && hl > 0.05) for (const [ax, ay, ar] of [[-34, 40, 24], [18, 58, 30], [62, 20, 26]]) { const pts = Array.from({ length: 8 }, (_, q) => { const t = (q / 8) * TAU, z = ar * (0.8 + 0.3 * RN[q + n * 9 + ar]); return [x + ax + Math.cos(t) * z * 1.2, y + ay + Math.sin(t) * z]; }); poly(pts, `rgba(20,22,66,${hl})`); limb([...pts, pts[0]], `rgba(214,210,250,${hl})`, 1.6); for (let q = 0; q < 6; q++) oval(x + ax - 16 + RN[q + ar] * 32, y + ay - 12 + RN[q + 40 + ar] * 24, 1, 1, `rgba(240,236,255,${hl})`); } }
        const seat = [['brahmin', 1, -26], ['man', 1, -46], ['merchant', 2, -30], ['priest', 2, -48], ['ascetic', 3, -36], ['ascetic2', 4, -28], ['asc4', 4, -50]];
        for (const [w, n, dx] of seat) { const on = p.crowd >= n - 0.5; if (on) { if (n === 1 || n === 2) glow(LX(n) + dx, LY(n) - 24, 40, 0.5, n === 1 ? '255,190,170' : '255,240,190'); sitter(w, LX(n) + dx, LY(n), 1, 0.62, { nod: 0.12, h1: n === 4 ? [12, -44] : [20, -24] }); } }
        const lv = p.lv, i = Math.min(4, Math.floor(lv)), u = lv - i, cxx = lerp(LX(i) + 6, LX(i + 1) + 6, u), cyy = u < 0.12 ? LY(i) : LY(i) - 66 * ramp(u, 0.15, 0.85), go = moving(p, B, 'lv', 0.03);
        if (hl > 0.3) { glow(cxx, cyy - 38, 60, 0.5 * hl, '230,232,255'); bird(cxx, cyy - 40 + Math.sin(now * 1.4) * 2, 0.8, now, { flap: 1 }); } else person('ascetic3', cxx, cyy, { k: 0.66, step: go ? now * 6 : null, lean: go ? 0.16 : 0.02, nod: -0.1 });
      });
    },
    /** 笼子和鸟 */
    cage({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [80, 120, 22], hills: ['#a0708c', '#8a7484'], y: 226 }); lens(v, 0.6, () => flat(232, '#7f8f74'));
      lens(v, 1, () => {
        curve('#5d3d33', 12, () => { g.moveTo(520, 40); g.quadraticCurveTo(360, 78, 240, 46); g.quadraticCurveTo(160, 28, 60, 44); }); curve('#5d3d33', 6, () => { g.moveTo(330, 64); g.quadraticCurveTo(320, 110, 262, 122); }); for (let n = 0; n < 16; n++) { const x = 60 + n * 28; oval(x, 38 + Math.sin(n * 1.7) * 14, 15, 7, n % 2 ? '#5f8f62' : '#76a873', Math.sin(n) * 0.6); }
        const sw = Math.sin(now * 1.1) * 0.05; put(130, 40, 1, () => { limb([[0, 0], [0, 40]], '#c98a3c', 2.4); for (let n = -3; n <= 3; n++) curve('#d8a045', 2.6, () => { g.moveTo(0, 40); g.bezierCurveTo(n * 13, 46, n * 13, 70, n * 12, 128); }); box(-42, 124, 84, 9, '#a8693c', 3); limb([[-36, 90], [36, 90]], '#d8a045', 2.4);
          const o = p.open; put(37, 128, 1, () => { for (let n = 0; n < 4; n++) limb([[0, -4 - n * 11], [26, -4 - n * 11]], '#f0c868', 2.2); for (const u of [0, 13, 26]) limb([[u, 0], [u, -40]], '#f0c868', 2.2); }, -0.2 + o * 0.7); }, sw);
        const f = p.fly, x = f < 0.02 ? 130 : lerp(134, 300, ramp(f, 0.1, 0.95)), y = f < 0.02 ? 154 : 154 - Math.sin(ramp(f, 0.1, 0.95) * Math.PI) * 70 + ramp(f, 0.1, 0.95) * -50, fl = f > 0.08 && f < 0.97; if (fl) glow(x, y, 50, 0.5, '255,246,220'); bird(x, y, 1.25, now, { flap: fl ? 1 : 0, face: f > 0.97 ? -1 : 1 });
      });
    },
    /** 土里的一粒种子 */
    seed({ now, p }) {
      const v = cam(p, now), r = p.rain, dry = 1 - r; sky('pale', v, now, { sun: [310, 30, 18], hills: ['#b9b09a', '#a89c80'], y: 122 }); if (r > 0.02) wash([`rgba(70,90,116,${0.85 * r})`, `rgba(140,160,168,${0.85 * r})`]);
      lens(v, 1, () => { if (r > 0.05) rainfall(r, now); const E = `rgb(${Math.round(lerp(196, 104, r))},${Math.round(lerp(158, 72, r))},${Math.round(lerp(110, 52, r))})`; flat(132, E); box(-1600, 132, 3600, 7, r > 0.5 ? '#6f8f4c' : '#dcc08c'); for (let q = 0; q < 26; q++) oval(-200 + RN[q] * 800, 156 + RN[q + 30] * 130, 5 + RN[q + 60] * 9, 3 + RN[q + 90] * 5, r > 0.5 ? '#7d5a40' : '#b08a5c');
        for (let n = 0; n < 7; n++) { const x = -60 + n * 86; if (dry > 0.4) curve(`rgba(120,86,54,${dry})`, 3, () => { g.moveTo(x, 134); g.lineTo(x + 8, 150); g.lineTo(x - 3, 166); g.lineTo(x + 5, 184); }); }
        const u = p.up, sx = 200, sy = 214; if (u > 0.05) { const t = ramp(u, 0.35, 1); for (const [a, b, c] of [[-26, 34, 0], [0, 44, 0.1], [24, 30, 0.2]]) { const q = ramp(u, 0.15 + c, 0.7 + c); curve('#efe0bf', 3, () => { g.moveTo(sx, sy + 8); g.quadraticCurveTo(sx + a * 0.3 * q, sy + b * 0.6 * q, sx + a * q, sy + 8 + b * q); }); } curve('#8fc25c', 6, () => { g.moveTo(sx, sy - 6); g.quadraticCurveTo(sx - 9, lerp(sy - 6, 150, t), sx + Math.sin(now * 1.2) * 2 * t, lerp(sy - 6, 92, t)); }); if (t > 0.5) { const l = ramp(t, 0.5, 1), y = lerp(sy - 6, 92, t); for (const d of [-1, 1]) put(sx, y + 2, l, () => shape(d > 0 ? '#a6d86c' : '#8fc25c', () => { g.moveTo(0, 0); g.quadraticCurveTo(d * 10, -24, d * 38, -20); g.quadraticCurveTo(d * 26, 5, 0, 0); })); } }
        glow(sx, sy, 44, 0.35 + 0.4 * u, '255,236,180'); oval(sx, sy, 17, 12, '#8a4a2a', -0.3); oval(sx - 3, sy - 3, 10, 5.4, '#c07a45', -0.3); if (u > 0.1) limb([[sx - 2, sy - 11], [sx + 3, sy - 2]], '#efe0bf', 2.6);
        if (r > 0.3) for (let n = 0; n < 9; n++) { const q = u1(now * 0.4 + RN[n]); oval(60 + n * 34, 144 + q * 60, 1.8, 4, `rgba(170,210,236,${0.8 * r * (1 - q)})`); } });
    },
    /** 郁陀迦的灯 */
    lamp({ now, p, B }) {
      const v = cam(p, now); S.forest(v, now, { time: 'night', deep: 0.8 });
      lens(v, 1, () => { leafhut(24, 236, 1.5, 0.25); rock(112, 240, 1.35, '#6f7096', '#575880'); person('udraka', 116, 236, { sit: 1, seat: 26, lean: 0.08, nod: 0.1, breath: Math.sin(now * 1.1) * 0.5, h1: [19, -34], h2: [14, -32] });
        for (const u of [-12, 12]) limb([[196 + u * 0.4, 206], [196 + u, 240]], '#8a5a34', 4); box(180, 202, 32, 6, '#a8703c', 2);
        const o = p.on, w = p.wind * Math.sin(now * 5) * 3; glow(200, 184, lerp(26, 120, o), lerp(0.35, 0.8, o), o < 0.3 ? '255,120,70' : '255,206,130'); put(194, 202, 1.7, () => { poly([[-10, -7], [11, -8], [6, 0], [-5, 0]], '#c07a45'); limb([[-10, -7], [11, -8]], '#f0b451', 1.4); limb([[6, -6], [8, -10]], '#f3ead9', 1.8); oval(8, -10.6, 1.8, 1.8, '#ff6a3c'); if (o > 0.04) shape('#ffe3a0', () => { g.moveTo(8 + w, -9 - 18 * o); g.quadraticCurveTo(14, -12, 8, -8); g.quadraticCurveTo(2, -12, 8 + w, -9 - 18 * o); }); });
        if (p.wind > 0.05) for (let n = 0; n < 4; n++) { const u = u1(now * 0.6 + n / 4); curve(`rgba(220,232,255,${0.5 * p.wind * Math.sin(Math.PI * u)})`, 2, () => { const x = 60 + u * 220, y = 168 + n * 9; g.moveTo(x - 40, y); g.quadraticCurveTo(x - 10, y - 8, x + 24, y); }); }
        siddhartha(p.sx, 182, now, { r: 13, cool: 1, bright: 1 }); oval(p.sx, 240, 26, 4, 'rgba(255,240,180,.25)'); });
    },
    /** 河边六年 */
    river({ now, p, B }) {
      const v = cam(p, now), y6 = p.yr, turn = moving(p, B, 'yr', 0.05), d = turn ? 0.5 - 0.5 * Math.cos(y6 * TAU) : 0, a = turn ? u1(y6) : 0.68, rise = 0.5 + 0.5 * Math.sin(y6 * TAU * 0.5 + 0.6); bank(v, now, { rise, dark: d, sun: [lerp(-60, 460, a), 128 - Math.sin(a * Math.PI) * 96, 16] });
      lens(v, 1, () => { grass(200, 238, 0.9); if (p.five > 0.02) FIVE.forEach((w, n) => { const L = n < 3, x = L ? 62 + n * 38 - (n === 1 ? 6 : 0) : 266 + (n - 3) * 48, f = L ? 1 : -1, e = L ? -60 : 470, q = ramp(p.five, n * 0.08, 0.6 + n * 0.08), px = lerp(e, x, q); if (q > 0.98) sitter(w, px, n % 2 ? 236 : 244, f, 0.92, { nod: 0.1, lean: 0.08, breath: Math.sin(now * 1.2 + n) * 0.5 }); else if (q > 0.01) person(w, px, 240, { k: 0.92, face: f, step: now * 5 + n }); });
        siddhartha(p.sx, lerp(178, 196, p.sx < 210 ? 1 : 0), now, { r: lerp(13, 8.4, p.thin), cool: 1, bright: lerp(1, 1.7, p.thin) }); });
    },
    /** 一颗枣子，一粒芝麻，一粒米 */
    grain({ now, p }) {
      const v = cam(p, now); wash(['#8a6a4c', '#c49a68', '#e6c690'], -60, 260);
      lens(v, 1, () => { flat(96, '#dcbf8a'); for (let n = 0; n < 34; n++) oval(-200 + RN[n] * 800, 104 + RN[n + 40] * 180, 7, 2, '#cba974'); glow(200, 20, 230, 0.7, '255,240,190');
        [[98, 178], [204, 186], [306, 176]].forEach(([x, y], n) => { const q = ramp(p.n, n * 0.8, n * 0.8 + 0.8), yy = y - (1 - q) * 46; oval(x, y + 9, 46, 9, 'rgba(110,74,40,.3)'); put(x, y, 1, () => { shape('#5d9a62', () => { g.moveTo(-50, 4); g.quadraticCurveTo(-22, -24, 22, -14); g.quadraticCurveTo(42, -8, 54, 6); g.quadraticCurveTo(20, 24, -14, 17); g.quadraticCurveTo(-38, 14, -50, 4); }); curve('#87bd80', 2, () => { g.moveTo(-48, 4); g.quadraticCurveTo(0, -8, 52, 6); }); for (let m = -2; m <= 2; m++) limb([[m * 16 - 3, 0], [m * 16 + 7, m % 2 ? 11 : -9]], '#7bb075', 1.4); }, n === 1 ? 0.1 : -0.05); if (q <= 0) return;
          if (n === 0) { oval(x, yy - 4, 12, 15, '#a8432c'); oval(x - 4, yy - 9, 4, 6, '#d3785a'); limb([[x, yy - 18], [x + 3, yy - 25]], '#5d3d33', 2.4); } else if (n === 1) { shape('#fdf3de', () => { g.moveTo(x - 6, yy); g.quadraticCurveTo(x, yy - 7, x + 5, yy); g.quadraticCurveTo(x, yy + 5, x - 6, yy); }); } else oval(x, yy - 1, 9, 3.6, '#fffdf4', -0.3); }); });
    },
    /** 很久以前，犁地的那天 */
    jambu({ now, p }) {
      const v = cam(p, now), x = 96 + Math.sin(now * 0.25) * 16; sky('day', v, now, { sun: [70, 26, 17], hills: ['#a8c4b8', '#8fb79a'], y: 190 });
      const ox = (u, y, k, c, d) => put(u, y, k, () => { for (const [q, h] of [[-20, 1], [-12, -1], [14, -1], [22, 1]]) limb([[q, -22], [q + Math.sin(now * 3) * 4 * h, 0]], d, 5); box(-27, -44, 54, 26, c, 11); oval(18, -45, 9, 6, c); limb([[24, -38], [38, -42]], c, 11); oval(43, -39, 9, 6, c, 0.4); limb([[37, -46], [36, -58], [42, -62]], '#6d4a3c', 2.4); limb([[-27, -38], [-33, -20]], d, 2.6); });
      lens(v, 0.8, () => { flat(200, '#b58a5c'); for (let r = 0; r < 5; r++) limb([[-900, 206 + r * 8], [1300, 206 + r * 8]], '#966c44', 2.6); ox(x + 6, 212, 0.8, '#f0e6d2', '#cdbfa4'); ox(x - 4, 220, 0.86, '#d9a878', '#b98858'); limb([[x - 24, 190], [x - 62, 222]], '#6d4a3c', 4); limb([[x - 62, 222], [x - 70, 186]], '#6d4a3c', 4); person('farmer', x - 88, 226, { k: 0.72, lean: 0.16, step: now * 3, h1: [24, -50], h2: [20, -48] }); });
      lens(v, 1, () => { shape('#8fbf72', () => { g.moveTo(130, 420); g.quadraticCurveTo(150, 226, 260, 222); g.lineTo(1900, 218); g.lineTo(1900, 900); g.lineTo(130, 900); }); flat(262, '#8fbf72'); oval(262, 240, 96, 13, '#6fa35e');
        shape('#7a5444', () => { g.moveTo(268, 242); g.quadraticCurveTo(286, 200, 280, 70); g.lineTo(306, 70); g.quadraticCurveTo(306, 200, 328, 242); }); for (const [a, b, r, c] of [[196, 78, 44, '#3f7d58'], [372, 74, 48, '#3f7d58'], [240, 50, 52, '#4f9562'], [334, 44, 54, '#4f9562'], [288, 26, 52, '#5fa870'], [224, 92, 30, '#4f9562'], [350, 96, 30, '#4f9562']]) oval(a + Math.sin(now * 0.6) * 1.5, b, r * 1.2, r, c); for (let n = 0; n < 22; n++) oval(176 + RN[n + 2] * 220, 40 + RN[n + 32] * 74, 4, 5, '#5a3a78');
        siddhartha(250, 206, now, { r: 11, bright: lerp(0.8, 1.25, p.calm) }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.1 + n / 5); oval(190 + n * 30 + Math.sin(now + n) * 6, 110 + u * 120, 4, 2, '#76b272', now + n); } });
    },
    /** 乳粥 */
    milk({ now, p, B }) {
      const v = cam(p, now); bank(v, now, { rise: 0.5, sun: [70, 60, 17] });
      lens(v, 1, () => {
        // 岸边两棵树，枝梢垂下来扶他
        const w = p.wade, lx = lerp(232, 178, ramp(w, 0.35, 1)), ly = lerp(262, 194, ramp(w, 0.35, 1)), b = p.bend; for (const [x, d] of [[112, 1], [330, -1]]) { put(x, 0, 1, () => shape('#7a5a44', () => { g.moveTo(-13, 240); g.quadraticCurveTo(2, 190, 6, 110); g.lineTo(18, 112); g.quadraticCurveTo(16, 190, 16, 240); }), 0, d); for (const [u, q, r, c] of [[-20, 84, 34, '#4f9562'], [26, 80, 34, '#4f9562'], [2, 58, 38, '#5fa870']]) oval(x + u + d * 8, q, r * 1.2, r, c); for (let n = 0; n < 4; n++) { const ex = x + d * (46 + n * 9), ey = lerp(112 + n * 7, 172 + n * 7, b) + Math.sin(now * 1.1 + n) * 2; curve('#6d8f4c', 3, () => { g.moveTo(x + d * 16, 92 + n * 4); g.quadraticCurveTo(x + d * (44 + n * 6), 84 + n * 4, ex, ey); }); for (let m = 1; m < 5; m++) { const t = m / 5; oval(lerp(x + d * 30, ex, t), lerp(90 + n * 4, ey, t * t) - 2, 6, 3.4, m % 2 ? '#6fae72' : '#5fa870', d * (0.4 + t)); } } }
        grass(178, 238, 0.9);
        const lv = p.leave; if (lv > 0.02) S.footprints(30, -190, 248, Math.round(ramp(lv, 0.1, 1) * 14), 'rgba(140,108,66,.75)'), S.footprints(60, -150, 240, Math.round(ramp(lv, 0.3, 1) * 13), 'rgba(140,108,66,.6)');
        FIVE.forEach((c, n) => { const x = [18, 48, 74, -14, 100][n], y = n % 2 ? 238 : 246, q = ramp(lv, n * 0.07, 0.72 + n * 0.07); if (lv < 0.02) sitter(c, x, y, 1, 0.9, { nod: p.eat > 0.5 ? -0.02 : 0.12, h1: n === 1 && p.eat > 0.5 ? [32, -54] : [20, -26] }); else person(c, lerp(x, -330 - n * 36, q), y, { k: 0.9, face: -1, step: now * 5 + n * 1.3, nod: 0.12 }); });
        if (w > 0.02 && w < 0.95) for (let n = 0; n < 5; n++) oval(lx - 20 + n * 10, ly + 24 + (n % 2) * 6, 3, 1.4, 'rgba(236,250,240,.8)');
        siddhartha(lx, ly, now, { r: lerp(8.6, 13, p.eat), cool: 1, bright: lerp(0.9, 1.5, p.eat) }); if (w < 0.6) { oval(lx, ly + 16, 34, 5, 'rgba(255,246,206,.75)'); }
        const gv = p.give, go = moving(p, B, 'nx', 2); if (p.nx < 470) { const nf = B.p.nx > p.nx + 2 ? 1 : -1; person('milkmaid', p.nx, 242, { face: nf, step: go ? now * 5 : null, lean: 0.05 + 0.3 * gv, nod: 0.08 + 0.32 * gv, h1: [lerp(20, 36, gv), lerp(-52, -46, gv)], h2: [lerp(17, 32, gv), lerp(-50, -43, gv)] }); if (p.eat < 0.05 && nf < 0) { const X = p.nx - lerp(20, 37, gv), Y = 242 - lerp(48, 42, gv); bowl(X, Y, 0.95); if (gv > 0.3) glow(X, Y - 10, 30, 0.4 * gv, '255,250,230'); } }
        if (p.eat > 0.05) bowl(214, 246, 0.95, p.eat < 0.6);
      });
      if (lv0(p) > 0.02) dusky(0.35 * lv0(p));
    },
    /** 大地响，蛇王醒 */
    earth({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2), G = 168; sky('dawn', v, now, { sun: [70, 96, 20], snow: 1, hills: ['#a0788c', '#7f8074'], y: 150 });
      lens(v, 0.75, () => { flat(154, '#8f9a6c'); for (let n = -5; n < 11; n++) tree(n * 94 + RN[n + 12] * 50, 160, 0.46, '#7f9a6a', '#6a8658'); });
      lens(v, 1, () => {
        flat(G, '#5f4038'); box(-1600, G - 2, 3600, 9, '#8aa860'); for (let n = 0; n < 40; n++) oval(-300 + RN[n + 5] * 1000, G + 18 + RN[n + 55] * 170, 6 + RN[n + 105] * 9, 3 + RN[n + 155] * 5, n % 2 ? '#6f4d42' : '#4f342f');
        for (const [a, l] of [[0.35, 52], [0.9, 64], [1.5, 78], [2.1, 66], [2.75, 54]]) { const q = 0.35 + 0.65 * Math.abs(Math.sin(now * 3)), pts = [[p.x, G + 8]]; for (let n = 1; n < 6; n++) pts.push([p.x + (Math.cos(a) * l * n) / 5 + (n % 2 ? 5 : -5), G + 8 + (Math.sin(a) * l * n) / 5]); limb(pts, `rgba(255,206,130,${0.6 * q})`, 2.6); } for (let n = 0; n < 14; n++) { const x = p.x - 70 + RN[n + 8] * 140; oval(x, G - 3 - Math.abs(Math.sin(now * 6 + n * 1.7)) * 9, 2.6, 2.1, '#a07a5c'); }
        for (let n = 0; n * 26 + 40 < p.x + 4; n++) { const x = 40 + n * 26 - 90; oval(x + 90, G + 1, 7, 2.2, 'rgba(255,238,180,.85)'); }
        // 蛇王：盘在地下的洞里，头从地面探出来
        oval(300, 246, 82, 40, '#2f1f2c'); poly([[284, G - 1], [322, G - 1], [330, 222], [276, 222]], '#2f1f2c'); const C = '#3a979c', D = '#2b777c', E = '#f0c868', wk = p.wake;
        for (const [y, r, c] of [[272, 60, D], [260, 54, C], [249, 46, D], [239, 37, C]]) { oval(300, y, r, 11, c); for (let n = -3; n <= 3; n++) oval(300 + (n * r) / 4, y + 3, 4, 3, E); }
        const hy = lerp(232, 92, ramp(wk, 0.25, 1)), hx = lerp(278, 288, wk) + Math.sin(now * 1.2) * 4 * wk; curve(C, 17, () => { g.moveTo(304, 238); g.bezierCurveTo(330, 214, 294, lerp(230, 150, wk), hx + 8, hy + 14); }); curve(E, 5, () => { g.moveTo(300, 236); g.bezierCurveTo(324, 214, 288, lerp(230, 150, wk), hx + 3, hy + 14); });
        put(hx, hy, 1, () => { const h = ramp(wk, 0.4, 1); shape(D, () => { g.moveTo(8, 50); g.bezierCurveTo(12 + 24 * h, 34, 12 + 24 * h, -12, 6, -16); g.lineTo(-2, -16); g.bezierCurveTo(-8 - 22 * h, -12, -8 - 22 * h, 34, 0, 50); }); if (h > 0.3) { shape(C, () => { g.moveTo(5, 44); g.bezierCurveTo(4 + 18 * h, 30, 4 + 18 * h, 0, 4, -4); g.bezierCurveTo(-16 * h, 0, -16 * h, 30, 2, 44); }); for (let n = 0; n < 4; n++) limb([[-6 + n, 6 + n * 8], [12 - n, 6 + n * 8]], E, 2.6); } oval(0, -12, 13, 9.6, C); oval(-10, -9, 10, 6.4, C); poly([[0, -19], [4, -30], [9, -19]], E); oval(3, -25, 2, 2, '#c2413c'); if (wk > 0.15) { oval(-8, -12, 2.6, 2.6, '#fff4dc'); oval(-8.6, -12, 1.2, 1.4, '#241b20'); } else limb([[-11, -11], [-5, -11]], D, 1.6); });
        siddhartha(p.x, G - 62 - (go ? Math.abs(Math.sin(now * 3)) * 2 : 0), now, { r: 14, cool: 1, bright: 1.45 });
        if (p.birds > 0.02) for (let n = 0; n < 14; n++) { const t = now * 0.55 + (n / 14) * TAU, R = lerp(300, 104 + (n % 3) * 15, p.birds); put(p.x + Math.cos(t) * R, 92 + Math.sin(t) * R * 0.42, 0.62, () => { bird(0, 0, 1, now + n, { flap: 1, face: Math.sin(t) > 0 ? -1 : 1, c: '#4a86c8', d: '#2f62a0' }); }); }
      });
    },
    /** 菩提树下 */
    tree({ now, p, B }) {
      const v = cam(p, now), hs = p.hush > 0.3, t = hs ? 20 : now, go = moving(p, B, 'sx', 3); S.wild(v, hs ? 20 : now, { time: 'dusk', sun: [lerp(330, 340, p.dark), lerp(120, 176, p.dark), 20] });
      if (p.dark > 0.02) lens(v, 0.5, () => { for (let n = 0; n < 7; n++) oval(470 + n * 58 - p.dark * 90, 176 - RN[n] * 36, 66, 26 + RN[n + 9] * 16, `rgba(38,16,48,${0.8 * p.dark})`); });
      lens(v, 1, () => { oval(200, 240, 150, 14, '#7a8f5c'); bodhi(200, 236, 1.02, t, { a: 0.5 * p.sit + 0.3 * p.gods, leaves: hs ? 0 : 1 });
        for (const [x, f, k] of [[62, 1, 0.92], [30, 1, 0.8], [346, -1, 0.9]]) if (x < 100 || p.sit > 0.5) S.deer(x, 246, k, hs ? 1 : now, f, hs || p.sit > 0.5 ? 0 : 1);
        if (p.grass > 0.3) grass(200, 244, 1.25, '#a9c46a', '#86a34e'); if (p.sit < 0.6) { person('farmer', 338, 246, { face: -1, lean: 0.18, nod: 0.16, h1: [30, -52], h2: [26, -48] }); for (let n = 0; n < 9; n++) limb([[308 + n, 206], [298 + n * 3, 180 - RN[n] * 6]], n % 2 ? '#a9c46a' : '#86a34e', 2.4); limb([[306, 200], [320, 200]], '#c25b3a', 3); }
        siddhartha(p.sx, lerp(186, 204, p.sit), now, { r: lerp(14, 16, p.sit), cool: 1, bright: lerp(1.2, 1.6, p.sit) }); if (p.gods > 0.02) { devas(200, -34, p.gods, now, 7, 62); } });
      if (p.dark > 0.02) dusky(0.35 * p.dark);
    },
  };
  // 同一个画法，再回来时从自己的样子开始（START 不一样）
  return { ...all, yardSit: all.yard, riverYears: all.river, riverLate: all.river };
};
const lv0 = (p) => p.leave;

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
