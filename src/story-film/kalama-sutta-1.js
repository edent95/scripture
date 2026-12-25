// 《卡拉玛经》，「讲成故事」：镇口卖米的女人听过太多老师各说各话，这一回被问的是她自己；她回去把量米升子底下那块木片丢进了灶里。
// 佛只画光（siddhartha）。卖米的女人（seller）是虚构的无名旁观者：绿上衣、赭黄长裙、灰白发髻，整章一个样子。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  shop: { cx: 200, cy: 150, z: 1, run: 0, up: 0 },
  shopNext: { cx: 200, cy: 150, z: 1.05, run: -1, up: 0 },
  box: { cx: 200, cy: 150, z: 1, slip: 0, heap: 0 },
  boxHeap: { cx: 200, cy: 140, z: 1.1, slip: 0, heap: 0 },
  road: { cx: 230, cy: 150, z: 1.1, x: 380 },
  street: { cx: 140, cy: 160, z: 1.2, x: 60 },
  meet: { cx: 200, cy: 150, z: 1, come: 1, ans: 0, bright: 1.2, shy: 0, turn: 0 },
  pm: { cx: 200, cy: 150, z: 1, come: 1, ans: 0, bright: 1.4, shy: 0, turn: 0 },
  first: { cx: 200, cy: 150, z: 1, come: 0, ans: 0, bright: 1.2, shy: 0, turn: 0 },
  late: { cx: 200, cy: 150, z: 0.95, come: 1, ans: 0, bright: 1.6, shy: 0, turn: 0 },
  tree1: { cx: 200, cy: 150, z: 1 },
  tree2: { cx: 200, cy: 150, z: 1.25 },
  tree0: { cx: 200, cy: 160, z: 1.3 },
  dinner: { cx: 200, cy: 160, z: 1.15 },
  whisper: { cx: 60, cy: 160, z: 1.3, go: 0 },
  leaves: { cx: 200, cy: 160, z: 1.1, up: 0 },
  bite: { cx: 200, cy: 150, z: 1, go: 0 },
  theft: { cx: 180, cy: 150, z: 1.1, go: 0 },
  ditch: { cx: 200, cy: 150, z: 1 },
  spread: { cx: 200, cy: 190, z: 1.9, r: 0 },
  forks: { cx: 200, cy: 160, z: 1.1, on: 0 },
  sleep: { cx: 200, cy: 150, z: 1 },
  stove: { cx: 200, cy: 150, z: 1.05, go: 0 },
};
export const BEATS = chain(START, [
  ['卖米的女人听见外面有人在跑', 'shop', 7, { run: 0.45, cx: 194, cy: 150, z: 1.02 }],
  ['镇上住的都是卡拉玛人', 'road', 9, { x: 236, cx: 216, cy: 154, z: 0.98 }],
  ['跑过去的人说', 'shop', 7, { run: 1, cx: 250, cy: 164, z: 1.35 }],
  ['卖米的女人没有抬头', 'shop', 6, { run: 1, cx: 146, cy: 172, z: 2.1 }],
  ['她正在擦量米的升子', 'box', 9, { cx: 200, cy: 166, z: 1.35 }],
  ['她还是关上铺门', 'street', 7, { x: 220, cx: 214, cy: 162, z: 1.2 }],
  ['有人行了礼才坐下', 'first', 8, { come: 0.55, cx: 184, cy: 158, z: 1.1 }],
  ['卖米的女人就是一声不响的那一个', 'first', 7, { come: 1, cx: 46, cy: 186, z: 1.9 }],
  ['镇上的人把憋了很久的话', 'meet', 7, { ans: 0.4, cx: 178, cy: 172, z: 1.55 }],
  ['头一个站在大树下', 'tree1', 8, { cx: 206, cy: 146, z: 1.12 }],
  ['过些日子又来一个', 'tree2', 8, { cx: 196, cy: 146, z: 1.05 }],
  ['一家人坐下来吃饭', 'dinner', 8, { cx: 200, cy: 178, z: 1.45 }],
  ['他们问佛', 'meet', 7, { ans: 0, cx: 236, cy: 160, z: 1.3 }],
  ['卖米的女人等着', 'meet', 6, { shy: 0, cx: 40, cy: 182, z: 2.4 }],
  ['「你们犹豫是应该的', 'meet', 7, { bright: 1.8, cx: 300, cy: 176, z: 1.9 }],
  ['一句话从街头传到街尾', 'whisper', 9, { go: 1, cx: 214, cy: 158, z: 1.05 }],
  ['和经典里说的一样', 'leaves', 8, { up: 1, cx: 176, cy: 182, z: 1.7 }],
  ['最后一样，佛说', 'meet', 7, { bright: 1.6, turn: 1, cx: 196, cy: 154, z: 1.12 }],
  ['那他自己呢', 'meet', 6, { turn: 0, cx: 60, cy: 178, z: 1.75 }],
  ['买米的人从来不问', 'bite', 8, { go: 1, cx: 214, cy: 162, z: 1.55 }],
  ['佛开始问他们', 'pm', 7, { bright: 1.5, cx: 256, cy: 164, z: 1.4 }],
  ['一场的人都答了', 'pm', 6, { ans: 1, cx: 170, cy: 170, z: 1.3 }],
  ['心被贪心占满的人', 'theft', 8, { go: 1, cx: 214, cy: 162, z: 1.3 }],
  ['她想到升子底下那块木片', 'boxHeap', 10, { heap: 1, cx: 214, cy: 136, z: 0.96 }],
  ['这一次，她没有出声', 'pm', 7, { ans: 1, shy: 1, cx: 48, cy: 192, z: 2.5 }],
  ['前排有两兄弟', 'ditch', 9, { cx: 200, cy: 170, z: 1.3 }],
  ['「这些事是好的，还是不好的？」「是不好的', 'pm', 7, { ans: 1, shy: 0.6, cx: 214, cy: 176, z: 1.75 }],
  ['一句接一句', 'pm', 7, { ans: 0, cx: 200, cy: 146, z: 0.92 }],
  ['他从头再问', 'pm', 6, { bright: 1.8, cx: 316, cy: 180, z: 2.3 }],
  ['卖米的女人答得很轻', 'pm', 7, { shy: 0, ans: 0.6, cx: 54, cy: 184, z: 2.1 }],
  ['刚坐下的时候', 'tree0', 7, { cx: 200, cy: 146, z: 1 }],
  ['心里愿别人过得好', 'spread', 7, { r: 0.3, cx: 200, cy: 180, z: 1.6 }],
  ['她想着自己的铺子', 'spread', 10, { r: 0.75, cx: 200, cy: 150, z: 1.08 }],
  ['「他对所有的生命', 'spread', 8, { r: 1, cx: 200, cy: 134, z: 0.82 }],
  ['还有一件事，镇上的人没有问出口', 'late', 7, { bright: 1.3, cx: 150, cy: 120, z: 1 }],
  ['佛两边都说了', 'forks', 9, { on: 0.5, cx: 200, cy: 156, z: 1.15 }],
  ['做坏事，会不会有报应', 'forks', 8, { on: 1, cx: 200, cy: 138, z: 0.95 }],
  ['两个问题，四种答案', 'sleep', 7, { cx: 190, cy: 176, z: 1.5 }],
  ['镇上的人把这四样安心', 'late', 7, { ans: 1, bright: 1.8, cx: 190, cy: 166, z: 1.35 }],
  ['他们不出家，明天还要种地', 'late', 8, { ans: 0, turn: 0, cx: 200, cy: 150, z: 0.95 }],
  ['她把升子翻过来', 'stove', 9, { go: 1, cx: 218, cy: 170, z: 1.45 }],
  ['第二天，头一个来买米的人', 'shopNext', 9, { up: 1, cx: 204, cy: 170, z: 1.7 }],
]);

const dim = (c, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
const FOLK = {
  seller: { skin: '#a26a44', hair: '#8f8780', top: '#4f8a66', edge: '#f4cf7d', cloth: '#d39a3f', shade: '#b07c2c', sash: '#8c3340', gown: 1, bun: 1 },
  broA: { skin: '#94603d', hair: '#241b20', top: '#4f7fa8', edge: '#e8d3a0', cloth: '#e8dcc2', shade: '#c6b894', sash: '#c25b3a' },
  broB: { skin: '#94603d', hair: '#241b20', top: '#b8543f', edge: '#e8d3a0', cloth: '#e8dcc2', shade: '#c6b894', sash: '#4f7fa8', beard: '#241b20' },
  teach1: { skin: '#a56b45', hair: '#e6dfd2', top: null, edge: '#f0b451', cloth: '#e07a34', shade: '#b85c20', sash: '#f0b451', beard: '#e6dfd2', bun: 1, robe: 1 },
  teach2: { skin: '#a56b45', hair: '#241b20', top: null, edge: '#e8d3a0', cloth: '#f4efe2', shade: '#cfc6b0', sash: '#7a62a8', beard: '#241b20', bun: 1, robe: 1, thread: 1 },
};

const sets = (K) => {
  const S = bcStage(K, FOLK), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, tree, cam, u1, curve, shape, flat, siddhartha, blaze, oil } = S;
  const moving = (p, B, k, e = 3) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const SKIN = '#a26a44', DARK = '#865636', ROBE = ['#d08a3c', '#c26f4a', '#b8602e', '#dba04e'];
  const mm = (x, y, k, i) => { const c = ROBE[i % 4]; oval(x, y - 3 * k, 11 * k, 5 * k, dim(c, 0.86)); shape(c, () => { g.moveTo(x - 8 * k, y - 3 * k); g.quadraticCurveTo(x - 7 * k, y - 21 * k, x, y - 21 * k); g.quadraticCurveTo(x + 7 * k, y - 21 * k, x + 8 * k, y - 3 * k); }); oval(x - k, y - 26 * k, 4.6 * k, 5.4 * k, ['#a26a44', '#b07850', '#8f5a3a'][i % 3]); };
  const monkWalk = (x, y, k, i, now) => { const c = ROBE[i % 4], b = Math.abs(Math.sin(now * 4 + i)) * 1.4 * k; shape(c, () => { g.moveTo(x - 8 * k, y); g.lineTo(x - 5 * k, y - 34 * k - b); g.lineTo(x + 5 * k, y - 34 * k - b); g.lineTo(x + 8 * k, y); }); oval(x - k, y - 39 * k - b, 4.6 * k, 5.4 * k, ['#a26a44', '#b07850', '#8f5a3a'][i % 3]); };
  const sitter = (who, x, y, now, o = {}) => person(who, x, y, { sit: 1, seat: 11, legs: 'cross', h1: [20, -25], h2: [15, -21], breath: Math.sin(now * 1.2 + x) * 0.5, ...o });
  /** 升子（木头量米的方斗），底中点 (x, y)；rice 米装到多满 */
  const measure = (x, y, k, rice = 1, r = 0) => put(x, y, k, () => { if (rice) shape('#fffaf0', () => { g.moveTo(-14, -24); g.quadraticCurveTo(0, -24 - 13 * rice, 14, -24); }); poly([[-16, -25], [16, -25], [13, 0], [-13, 0]], '#b5793f'); limb([[-16, -25], [16, -25]], '#d9a35f', 3); limb([[-14, -9], [14, -9]], '#8a5632', 2); }, r);
  const sack = (x, y, k, open = 1) => put(x, y, k, () => { shape('#d9bd8c', () => { g.moveTo(-20, 0); g.quadraticCurveTo(-27, -22, -17, -36); g.lineTo(17, -36); g.quadraticCurveTo(27, -22, 20, 0); }); if (open) { oval(0, -36, 18, 6, '#fffaf0'); limb([[-18, -36], [-20, -31]], '#b8986a', 4); limb([[18, -36], [20, -31]], '#b8986a', 4); } else { limb([[-7, -37], [0, -46], [7, -37]], '#d9bd8c', 7); limb([[-7, -38], [7, -38]], '#a8543a', 2.6); } });
  /** 米铺：左边是柜台里的她，右边是街 */
  const shop = (v, now, time = 'day') => {
    S.sky(time, v, now, { sun: time === 'dawn' ? [330, 120, 18] : [330, 26, 16], hills: ['#9ab4a8', '#86a488'], y: 190 }); lens(v, 0.6, () => { flat(196, '#d9bd8c'); for (let n = 0; n < 9; n++) S.townhouse(236 + n * 54, 214, 48, 52 + RN[n + 4] * 26, n); });
    lens(v, 1, () => { flat(226, '#e0c08e'); limb([[-1500, 226], [1900, 226]], '#c49c66', 3); box(-1500, 34, 1716, 204, '#d8ac78'); S.vault(-1490, 212, 34, 40, '#c4633f', '#9f4a30'); box(-40, 72, 250, 166, '#8a5a42'); box(-40, 72, 250, 10, '#6a4030'); for (let n = 0; n < 11; n++) poly([[-56 + n * 26, 52], [-30 + n * 26, 52], [-28 + n * 26, 82], [-60 + n * 26, 82]], n % 2 ? '#fdf3de' : '#5f9a86'); for (const x of [-44, 206]) box(x, 60, 10, 180, '#6a4030'); for (let r = 0; r < 2; r++) { box(-20, 118 + r * 34, 88, 5, '#b5793f'); for (let n = 0; n < 4; n++) oval(-8 + n * 22, 118 + r * 34 - 9, 8, 9, ['#c9803a', '#a8643c', '#d99a5a'][(n + r) % 3]); } });
  };
  const counter = () => { box(56, 196, 146, 44, '#a86f3c'); box(50, 190, 158, 8, '#c98f55', 2); for (let n = 0; n < 4; n++) limb([[72 + n * 38, 202], [72 + n * 38, 236]], '#8a5632', 2.4); };
  const town = (v, now, p, time) => {
    S.wild(v, now, { time, sun: time === 'dusk' ? [80, 140, 20] : [70, 26, 17] }); const c = time === 'dusk' ? ['#6f8f62', '#587650'] : ['#5f9f63', '#4a8553'];
    lens(v, 0.8, () => { for (let n = 0; n < 6; n++) S.townhouse(-210 + n * 48, 222, 42, 44 + RN[n] * 20, n); for (const [x, k] of [[470, 1.15], [590, 1.3], [120, 0.7]]) tree(x, 222, k, ...c); });
    lens(v, 1, () => { oval(320, 236, 160, 10, time === 'dusk' ? '#767a58' : '#7ea466'); tree(356, 236, 2, ...c); for (let r = 0; r < 3; r++) for (let n = 0; n < 6; n++) mm(372 + n * 24 + (r % 2) * 11, 232 + r * 11, 0.8 + r * 0.06, n + r * 2); S.grass(316, 246, 1); siddhartha(316, 198, now, { r: 16.5, bright: p.bright, cool: 1 });
      const q = p.come, a = p.ans, bob = (n) => Math.sin(now * 2.3 + n * 1.7);
      // 后排
      [['farmer', 62, 0], ['woman', 104, 1], ['man', 146, 2], ['woman2', 188, 3]].forEach(([w, x, n]) => { const d = cl(q * 2 - n * 0.25); person(w, lerp(x - 60, x, d), 238, { k: 0.9, sit: d > 0.96 ? 1 : 0, seat: 11, legs: 'cross', step: d < 0.96 && d > 0.02 ? now * 4 + n : null, face: p.turn > 0.5 && n % 2 ? -1 : 1, nod: a * 0.12 * Math.max(0, bob(n)), h1: d > 0.96 ? (a > 0.8 && n % 2 ? [26, -58 + bob(n) * 3] : [20, -25]) : undefined, h2: d > 0.96 ? [15, -21] : undefined }); });
      // 前排：行礼的、合掌的、两兄弟；最边上是卖米的女人
      const bow = q < 0.9; [['merchant', 128, 0], ['broA', 172, 1], ['broB', 222, 2], ['oldman', 84, 3]].forEach(([w, x, n]) => { const pose = bow ? [{ sit: 0, lean: 0.5 + 0.1 * bob(n), nod: 0.4, h1: [30, -56], h2: [28, -55] }, { sit: 0, h1: [18, -64], h2: [17, -62], nod: 0.2 }, { sit: 0, h1: [28, -60 + bob(2) * 4], nod: 0.04 }, { sit: 1, seat: 11, legs: 'cross', h1: [17, -46], h2: [16, -44], nod: 0.2 }][n] : { sit: 1, seat: 11, legs: 'cross', nod: a * 0.14 * Math.max(0, bob(n + 4)), h1: (a > 0.2 && n === 1 ? [30, -52 + bob(1) * 4] : a > 0.8 && n === 0 ? [26, -58 + bob(3) * 3] : [20, -25]), h2: [15, -21], face: p.turn > 0.5 && (n === 0 || n === 1) ? (n ? -1 : 1) : 1 }; person(w, x, 256 + (n % 2) * 4, pose); });
      const d = cl(q * 2 - 1); if (d > 0.02) { const sh = p.shy; person('seller', lerp(-60, 30, d), 258, { sit: d > 0.96 ? 1 : 0, seat: 11, legs: 'cross', step: d < 0.96 ? now * 4 : null, nod: 0.5 * sh, lean: 0.14 * sh, h1: d > 0.96 ? [lerp(20, 17, sh), lerp(-25, -22, sh)] : undefined, h2: d > 0.96 ? [15, -21] : undefined, breath: Math.sin(now) * 0.5 }); } });
  };
  /** 大树下轮流来的老师。who 0 空石头 */
  const teacher = (v, now, who) => {
    const time = who === 1 ? 'day' : who === 2 ? 'dawn' : 'dusk'; S.wild(v, now, { time, sun: [70, who === 1 ? 26 : 120, 17] }); const c = who === 1 ? ['#5f9f63', '#4a8553'] : who === 2 ? ['#a8a04f', '#8c853c'] : ['#6f8f62', '#587650'];
    lens(v, 0.8, () => { for (let n = 0; n < 6; n++) S.townhouse(-230 + n * 48, 222, 42, 44 + RN[n] * 20, n); });
    lens(v, 1, () => { oval(290, 238, 140, 10, '#7a8a5a'); tree(300, 238, 2.1, ...c); S.rock(262, 250, 1.5); const w = Math.sin(now * 3); if (who) person(who === 1 ? 'teach1' : 'teach2', 264, 220, { face: -1, lean: 0.1, nod: 0.05 * w, h1: who === 1 ? [30, -88 + w * 5] : [40, -66 + w * 4], h2: who === 1 ? [22, -50] : [-20, -72 - w * 4] }); else for (let n = 0; n < 5; n++) { const u = u1(now * 0.08 + n / 5); put(230 + n * 18 + Math.sin(now + n) * 8, 100 + u * 140, 1, () => oval(0, 0, 5, 2.4, '#8fa860'), now + n); }
      if (who) [['farmer', 60], ['woman', 100], ['merchant', 142], ['broA', 182]].forEach(([q, x], n) => person(q, x, 250 + (n % 2) * 6, { k: 0.95, nod: 0.28 * Math.max(0, Math.sin(now * 3.2 + (who === 1 ? 0 : 0.4) + n * 0.2)), h1: n === 2 ? [18, -58] : undefined })); if (who === 2) person('seller', 16, 256, { k: 0.95, h1: [16, -56], h2: [20, -52] }); });
  };
  /** 升子剖开看：底下垫着木片。slip 木片抽走；heap 一小把一小把堆成山 */
  const bigbox = (v, now, p) => {
    wash(['#6a4030', '#a8704a', '#d9a877'], -80, 260); const h = p.heap;
    lens(v, 1, () => { flat(228, '#b8804f'); limb([[-1500, 228], [1900, 228]], '#d9a877', 4); for (let r = 0; r < 3; r++) limb([[-1500, 246 + r * 18], [1900, 246 + r * 18]], '#a06a40', 2); const x = 200 - h * 96, sl = p.slip; if (h < 0.03) { sack(330, 230, 1.7); sack(62, 230, 1.5); }
      put(x, 0, lerp(1, 0.72, h), () => { const y0 = h ? lerp(0, 88, h) : 0; g.translate(0, y0); oval(0, 230, 88, 8, 'rgba(60,30,20,.35)'); poly([[-78, 96], [78, 96], [70, 228], [-70, 228]], '#8a5632'); poly([[-66, 100], [66, 100], [60, 216], [-60, 216]], '#5d3828'); const top = 122; poly([[-64, top], [64, top], [60.4, 204], [-60.4, 204]], '#fbf3df'); for (let n = 0; n < 60; n++) oval(-56 + RN[n] * 112, top + 6 + RN[n + 70] * 72, 2.8, 1.5, n % 2 ? '#e6d8b4' : '#ffffff', RN[n + 9] * 3); if (sl < 0.98) { put(sl * 150, -sl * 40, 1, () => { box(-60, 203, 120, 14, '#e0903f', 2); limb([[-52, 208], [40, 208]], '#f0b870', 1.8); limb([[-30, 213], [54, 213]], '#b86c28', 1.8); }, sl * 0.3); if (h < 0.5) glow(0, 200, 74, 0.55 * (0.7 + 0.3 * Math.sin(now * 2)), '255,190,90'); } limb([[-80, 95], [80, 95]], '#d9a35f', 7); limb([[-76, 98], [-68, 228], [68, 228], [76, 98]], '#a86f3c', 7); });
      if (h < 0.03) { limb([[-30, 60], [92, 128]], '#4f8a66', 40); limb([[70, 116], [118, 136]], SKIN, 24); const w = Math.sin(now * 2.4) * 5; shape('#f3ead9', () => { g.moveTo(108 + w, 118); g.quadraticCurveTo(140 + w, 110, 152 + w, 130); g.quadraticCurveTo(140 + w, 168, 118 + w, 162); }); for (let n = 0; n < 4; n++) limb([[114 + w, 126 + n * 8], [136 + w, 128 + n * 8]], n % 2 ? DARK : SKIN, 8); }
      if (h > 0.02) { const m = Math.floor(h * 60), H = 128 * h; shape('#e8dbb8', () => { g.moveTo(146, 230); g.bezierCurveTo(216, 226, 244, 230 - H * 1.12, 276, 230 - H * 1.12); g.bezierCurveTo(308, 230 - H * 1.12, 336, 226, 406, 230); }); shape('#fbf3df', () => { g.moveTo(160, 230); g.bezierCurveTo(222, 226, 244, 230 - H * 1.06, 270, 230 - H * 1.06); g.bezierCurveTo(294, 230 - H * 1.06, 312, 226, 366, 230); }); for (let n = 0; n < m; n++) { const u = RN[n + 5], w = (1 - u) * 88; oval(276 + (RN[n + 90] - 0.5) * 2 * w, 226 - u * H * 0.9, 2.8, 1.5, n % 2 ? '#d9c898' : '#ffffff', RN[n] * 3); } for (let n = 0; n < 7; n++) { const u = u1(now * 0.8 + n / 7); oval(274 + Math.sin(n * 5) * 7, 40 + u * (190 - H), 2.6, 3.4, '#fffaf0'); } limb([[420, -20], [308, 24]], '#4f8a66', 34); limb([[330, 16], [296, 30]], SKIN, 22); oval(282, 34, 17, 12, SKIN); } });
  };

  return {
    /** run 0–1 跑过去的人；停在柜台前说话 */
    shop({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'run', 0.02), r = p.run; shop(v, now);
      lens(v, 1, () => { sack(28, 238, 1.05); person('seller', 130, 238, { nod: 0.36, lean: 0.12, h1: [24, -56 + Math.sin(now * 3) * 2], h2: [28, -54] }); counter(); measure(160, 190, 0.72, 0); sack(92, 191, 0.62); const x = lerp(-60, 268, cl(r * 1.0)) + 60 * (r < 0.99 ? 0.4 : 0); [['page', x, 0], ['man', x + 62, 1], ['child', x - 40, 2]].forEach(([w, X, n]) => person(w, X, 256 + n * 3, { k: w === 'child' ? 0.64 : 0.98, face: !st && n < 2 && r > 0.9 ? -1 : 1, step: st ? now * 8 + n * 1.3 : null, lean: st ? 0.24 : 0.06, h1: !st && n === 0 ? [32, -66 + Math.sin(now * 4) * 5] : [22, -58] })); });
    },
    shopNext({ now, p }) {
      const v = cam(p, now), u = p.up; shop(v, now, 'dawn');
      lens(v, 1, () => { sack(28, 238, 1.05); person('seller', 126, 238, { nod: 0.08, h1: [46, lerp(-52, -60, u)], h2: [34, -50] }); counter(); sack(88, 191, 0.62); measure(174, lerp(190, 180, u), 0.86, lerp(0.2, 1.15, ramp(u, 0.1, 0.8))); if (u > 0.05 && u < 0.85) for (let n = 0; n < 8; n++) { const q = u1(now * 1.4 + n / 8); oval(174 + Math.sin(n * 3) * 5, 132 + q * 26, 1.8, 2.6, '#fffaf0'); } person('woman', 250, 250, { face: -1, h1: [16, -80 + Math.sin(now * 5) * 1.6], h2: [20, -46], nod: 0.06 }); shape('#c25b3a', () => { g.moveTo(218, 206); g.quadraticCurveTo(216, 226, 230, 228); g.quadraticCurveTo(246, 226, 244, 206); }); glow(174, 164, 50, 0.6 * u, '255,236,180'); });
    },
    box({ now, p }) { bigbox(cam(p, now), now, p); },
    /** 来的路上：一大群弟子跟着那团光 */
    road({ now, p }) {
      const v = cam(p, now), x = p.x; S.wild(v, now, { time: 'pale', sun: [70, 40, 17] }); lens(v, 0.8, () => { for (let n = 0; n < 5; n++) S.townhouse(-190 + n * 50, 224, 44, 48 + RN[n] * 20, n); });
      lens(v, 1, () => { poly([[-1500, 266], [-1500, 246], [1900, 230], [1900, 262]], '#dcc394'); tree(20, 240, 1.4); for (let r = 0; r < 2; r++) for (let n = 0; n < 11; n++) monkWalk(x + 48 + n * 27 + r * 13, 244 + r * 11 - n * 0.6, 1.25 + r * 0.12, n + r * 3, now); siddhartha(x, 194, now, { r: 17, cool: 1, bright: 1.3 }); person('child', 92, 254, { k: 0.62, h1: [24, -88 + Math.sin(now * 6) * 5] }); person('farmer', 58, 254, { k: 0.94, h1: [18, -84] }); });
    },
    street({ now, p, B }) { const v = cam(p, now), st = moving(p, B, 'x'); S.street(v, now, { deck: 0 }); lens(v, 1, () => { S.crowd(300, 420, 238, 6, 0.9, now, { rows: 1 }); person('farmer', p.x + 84, 246, { k: 0.95, step: st ? now * 5 + 2 : null }); person('woman2', p.x + 46, 244, { k: 0.92, step: st ? now * 5 + 1 : null }); person('seller', p.x, 254, { step: st ? now * 4 : null, nod: 0.1 }); }); },
    meet({ now, p }) { town(cam(p, now), now, p, 'day'); },
    pm({ now, p }) { town(cam(p, now), now, p, 'pale'); },
    late({ now, p }) { town(cam(p, now), now, p, 'dusk'); },
    tree1({ now, p }) { teacher(cam(p, now), now, 1); }, tree2({ now, p }) { teacher(cam(p, now), now, 2); }, tree0({ now, p }) { teacher(cam(p, now), now, 0); },
    /** 一家人吃饭吃到吵起来 */
    dinner({ now, p }) {
      const v = cam(p, now); wash(['#3a2448', '#7a4448', '#c98058'], -60, 230);
      lens(v, 1, () => { box(-1500, -300, 3400, 540, '#a8684a'); S.arch(330, 178, 26, 96, '#26305e'); box(-40, 122, 120, 6, '#6a4030'); for (let n = 0; n < 5; n++) oval(-26 + n * 24, 112, 9, 10, ['#c9803a', '#8a5632'][n % 2]); flat(234, '#7a4638'); S.lampstand(24, 238, 1, now); box(110, 236, 180, 9, '#c9b478', 3); const w = Math.sin(now * 3.4); sitter('merchant', 112, 256, now, { lean: 0.16, h1: [44, -58 + w * 5], h2: [22, -30] }); sitter('page', 290, 256, now, { face: -1, lean: 0.16, h1: [40, -66 - w * 5], h2: [-6, -52] }); sitter('woman', 200, 238, now, { k: 0.94, nod: 0.5, h1: [16, -22] }); for (const x of [160, 238]) S.bowl(x, 258, 1, 1); S.bowl(200, 266, 1.3, 1); });
    },
    /** 一句话一个传一个，布条的颜色一站一站变了 */
    whisper({ now, p }) {
      const v = cam(p, now), q = p.go * 6, W = ['farmer', 'woman', 'broA', 'woman2', 'merchant', 'lady3', 'oldman'], C = ['#f0c868', '#e9a53f', '#d9713f', '#c94a68', '#8a62a8', '#4a86a8', '#3a979c']; S.street(v, now, { deck: 0 });
      lens(v, 1, () => { W.forEach((w, n) => { const x = 20 + n * 58, say = n < q && n < 6, hear = n > 0 && n <= q + 0.3; person(w, x, 250 + (n % 2) * 3, { face: 1, lean: say ? 0.2 : hear && n === 6 ? -0.1 : 0.02, nod: say ? 0.12 : 0, h1: say ? [27, -84] : undefined }); }); for (let n = 0; n < 6; n++) { const o = cl(q - n); if (o < 0.05) continue; const x = 44 + n * 58, y = 122 - (n % 2) * 6; fade(o, () => { const k = 1 + n * 0.17, f = Math.sin(now * 2 + n) * 2; shape(C[n], () => { g.moveTo(x - 13 * k, y); for (let a = 1; a <= 4 + n * 2; a++) { const t = (a / (4 + n * 2)) * TAU, r = (a % 2 ? 1 : 1 - n * 0.09) * 12 * k; g.lineTo(x - Math.cos(t) * r * 1.2, y - Math.sin(t) * r + f * 0.3); } }); }); } });
    },
    /** 一叠叠贝叶经，一个人想来想去 */
    leaves({ now, p }) {
      const v = cam(p, now); wash(['#2b2244', '#6a4456', '#b87a58'], -60, 230);
      lens(v, 1, () => { box(-1500, -300, 3400, 540, '#8a5a4a'); for (let n = -8; n < 12; n++) box(n * 90, -300, 8, 540, '#7a4c3e'); flat(238, '#5d3a34'); S.lampstand(330, 242, 1.05, now); const pile = (x, m) => { for (let n = 0; n < m; n++) { const y = 244 - n * 10, o = (RN[n + x] - 0.5) * 10; box(x - 40 + o, y - 9, 80, 9, n % 2 ? '#dfc186' : '#cfae72', 2); limb([[x - 34 + o, y - 5], [x + 34 + o, y - 5]], '#a8854c', 1.2); oval(x + o, y - 4.5, 2, 2, '#6a4030'); } }; pile(70, 9); pile(276, 6); pile(330, 4); const t = Math.sin(now * 0.8); sitter('brahmin', 176, 250, now, { nod: 0.2 + 0.1 * t, lean: 0.1, h1: [16, -72 + t * 2], h2: [28, -26] }); box(178, 218, 62, 8, '#ecd29c', 2); for (let n = 0; n < 2; n++) limb([[183, 220.5 + n * 3], [235, 220.5 + n * 3]], '#a8854c', 1);
      });
    },
    /** 买米的人咬一咬 */
    bite({ now, p }) {
      const v = cam(p, now), u = p.go * (0.5 - 0.5 * Math.cos(now * 1.4)); shop(v, now); lens(v, 1, () => { sack(28, 238, 1.05); person('seller', 122, 238, { h1: [26, -50], h2: [30, -50], nod: 0.04 }); counter(); sack(172, 192, 0.8); measure(116, 190, 0.8, 0.3); person('oldman', 246, 252, { face: -1, nod: lerp(0.3, 0, u), lean: lerp(0.18, 0.02, u), h1: [lerp(56, 14, u), lerp(-84, -86, u)], h2: [-16, -48] }); limb([[262, 252], [262, 194]], '#8a5a34', 3.4); if (u > 0.3) for (let n = 0; n < 3; n++) oval(231 + n * 2.5, 166 - n, 1.8, 1.3, '#fffaf0'); });
    },
    /** 夜里拿别人的东西 */
    theft({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'go', 0.03), x = lerp(120, 262, p.go); S.street(v, now, { time: 'night', deck: 0, lit: 0 }); lens(v, 1, () => { S.townhouse(16, 238, 128, 132, 0, { night: 1 }); box(52, 176, 40, 62, '#14122e'); person('thug', x, 252, { step: st ? now * 4 : null, lean: 0.34, nod: 0.05, h1: [22, -60], h2: [16, -56] }); put(x + 26, 204, 1, () => { oval(0, 0, 16, 17, '#c9803a'); box(-7, -22, 14, 8, '#c9803a'); limb([[-14, -3], [14, -3]], '#f0b451', 2); }); }); S.dusky(0.45);
    },
    /** 一条水沟，两兄弟背对背 */
    ditch({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [70, 26, 17] });
      lens(v, 1, () => { box(-1500, 226, 1676, 900, '#a9c46a'); box(224, 226, 1676, 900, '#c9b85a'); for (let n = 0; n < 60; n++) { const x = -160 + n * 12, y = 238 + (n % 4) * 14; if (x > 164 && x < 236) continue; limb([[x, y], [x - 2, y - 10]], x < 200 ? '#6f9a4a' : '#a8923a', 2.4); limb([[x, y], [x + 3, y - 10]], x < 200 ? '#86b05a' : '#c4a84a', 2.4); } poly([[176, 226], [224, 226], [252, 900], [148, 900]], '#8a6a48'); poly([[184, 226], [216, 226], [236, 900], [164, 900]], '#5aa6b4'); for (let n = 0; n < 7; n++) { const u = u1(now * 0.14 + n / 7); limb([[200 - 7, 230 + u * 80], [200 + 7, 230 + u * 80]], 'rgba(236,250,240,.7)', 1.8); } S.hut(24, 226, 0.9); S.hut(376, 226, 0.9); person('broA', 122, 252, { face: -1, nod: 0.06, h1: [18, -56], h2: [22, -52] }); person('broB', 280, 252, { face: 1, nod: 0.06, h1: [18, -56], h2: [22, -52] }); });
    },
    /** 从铺子铺开去：街、田、没去过的村子。r 铺到多远 */
    spread({ now, p }) {
      const v = cam(p, now), r = p.r * 360; wash(['#3a4a7a', '#7a86a8', '#e8c8a0'], -160, 90); lens(v, 0.4, () => S.ridge(74, 26, '#6a7698', 0.012, 2));
      lens(v, 1, () => { flat(72, '#5f7480'); const near = (x, y) => cl((r - Math.hypot(x - 200, (y - 200) * 1.6)) / 40 + 0.5); for (let n = 0; n < 40; n++) { const x = -240 + (n % 10) * 88 + (Math.floor(n / 10) % 2) * 30, y = 90 + Math.floor(n / 10) * 46, on = near(x, y), c = [[116, 140, 110], [130, 146, 104], [104, 132, 120]][n % 3], h = [[176, 204, 118], [226, 206, 112], [150, 196, 128]][n % 3]; poly([[x, y], [x + 74, y], [x + 84, y + 36], [x - 10, y + 36]], `rgb(${c.map((q, i) => Math.round(lerp(q * 0.8, h[i], on))).join(',')})`); }
        curve('#cdb98a', 9, () => { g.moveTo(200, 400); g.bezierCurveTo(190, 220, 260, 170, 210, 120); g.quadraticCurveTo(196, 96, 230, 72); }); glow(200, 200, Math.max(1, r * 1.05), 0.6, '255,232,160');
        const V = [[200, 206, 1.1], [150, 214, 0.9], [248, 218, 0.95], [118, 160, 0.66], [292, 156, 0.66], [40, 190, 0.8], [368, 196, 0.8], [172, 122, 0.5], [262, 112, 0.46], [82, 112, 0.46], [346, 114, 0.48], [222, 84, 0.32], [128, 84, 0.32]]; for (const [x, y, k] of V) { const on = near(x, y); S.hut(x, y, k * 0.62, on); if (on > 0.4) { S.mini(x + 24 * k, y + 2, 0.72 * k, Math.round(x), 0); S.mini(x - 26 * k, y + 2, 0.6 * k, Math.round(y), 0); } } put(94, 226, 0.5, () => { for (const u of [-22, -14, 16, 24]) limb([[u, -22], [u, 0]], '#cdbd9e', 6); box(-32, -48, 60, 28, '#efe4ce', 12); limb([[26, -40], [42, -20]], '#efe4ce', 13); oval(46, -16, 12, 7, '#efe4ce', 0.5); }); S.deer(316, 234, 0.5, now, -1); for (let n = 0; n < 5; n++) { const x = 130 + n * 36 + Math.sin(now * 0.6 + n) * 16, y = 44 + (n % 3) * 10, w = Math.sin(now * 7 + n) * 4; limb([[x - 8, y - w], [x, y], [x + 8, y - w]], '#fff4dc', 2.2); } person('seller', 200, 262, { k: 0.62, h1: [15, -54], h2: [14, -52] }); });
    },
    /** 四条岔路。on 亮起来 */
    forks({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { sun: [320, 30, 14], hills: ['#2a3166', '#262a58'], y: 150 });
      lens(v, 1, () => { flat(152, '#26345c'); const E = [[40, '#f0c868'], [146, '#e98a7a'], [254, '#7fc0a4'], [360, '#8fb0f0']]; E.forEach(([x, c], n) => { const on = cl(p.on * 4 - n); poly([[186, 262], [214, 262], [x + 6, 154], [x - 6, 154]], `rgba(214,196,150,${0.35 + 0.6 * on})`); if (on > 0.02) { glow(x, 146, 50, 0.8 * on); fade(on, () => { if (n === 0) { S.mansion(x, 154, 0.32, { lit: 1 }); oval(x - 16, 156, 26, 6, '#fff4e0'); oval(x + 18, 157, 22, 5, '#fff4e0'); } else if (n === 1) S.hut(x, 154, 0.62, 1); else if (n === 2) { tree(x, 154, 0.52); } else { S.lotus(x, 156, 1.3); } oval(x, 116 - (n === 0 ? 14 : 0), 3, 3, c); }); } }); poly([[168, 900], [186, 262], [214, 262], [232, 900]], '#d6c496'); person('seller', 200, 274, { k: 0.8, nod: -0.05, h1: [15, -45] }); });
    },
    /** 睡得着的人 */
    sleep({ now, p }) {
      const v = cam(p, now); wash(['#0e1236', '#232a5c', '#3f4078'], -80, 230); lens(v, 0.12, () => S.stars(0.9, now)); lens(v, 1, () => { box(-1500, 30, 3400, 212, '#3d3a68'); g.save(); S.arch(290, 176, 42, 124, '#1b2358'); for (let n = 0; n < 9; n++) oval(264 + RN[n] * 52, 74 + RN[n + 9] * 78, 1.2, 1.2, '#f0ecff'); oval(300, 96, 11, 11, '#f3eedb'); g.restore(); poly([[256, 176], [326, 176], [250, 244], [140, 244]], 'rgba(200,214,255,.12)'); flat(238, '#2f2c56'); glow(180, 200, 120, 0.5, '255,226,170'); S.couch(180, 240, 1.25, '#d9a06a', '#a86a44'); S.sleeper('seller', 184, 201, 1.2, now); oil(52, 238, 1, now, 0.35); });
    },
    /** 敲出木片，丢进灶里 */
    stove({ now, p }) {
      const v = cam(p, now), u = p.go, f = ramp(u, 0.45, 0.95); wash(['#3a2030', '#7a4038', '#b8704a'], -60, 230);
      lens(v, 1, () => { box(-1500, -300, 3400, 540, '#8a5a42'); for (let r = 0; r < 2; r++) { box(-20, 118 + r * 34, 88, 5, '#b5793f'); for (let n = 0; n < 4; n++) oval(-8 + n * 22, 109 + r * 34, 8, 9, ['#c9803a', '#a8643c', '#d99a5a'][(n + r) % 3]); } flat(238, '#6a4034'); sack(60, 244, 1.15); sack(98, 248, 1, 0); shape('#b8805a', () => { g.moveTo(236, 244); g.lineTo(242, 178); g.quadraticCurveTo(292, 164, 342, 178); g.lineTo(350, 244); }); oval(292, 176, 40, 8, '#4a2c28'); oval(292, 170, 34, 12, '#33262a'); S.arch(292, 243, 23, 48, '#2a1418'); glow(292, 230, 90, 0.8 + 0.3 * f, '255,150,70'); blaze(292, 242, 32, 26 + 16 * f, now); const tx = lerp(214, 288, f), ty = lerp(196, 226, f) - Math.sin(f * Math.PI) * 26; person('seller', 176, 252, { lean: 0.2, nod: 0.18, h1: [lerp(34, 52, f), lerp(-56, -48, f)], h2: [22, -54] }); measure(204, 210, 0.85, 0, 2.7 - 0.4 * f); if (f < 0.97) put(tx, ty, 1, () => { box(-11, -2.4, 22, 5, '#e0903f', 1); }, f * 5); for (let n = 0; n < 8; n++) { const q = u1(now * 0.4 + n / 8); oval(292 + Math.sin(n * 3 + q * 4) * 16, 214 - q * 60, 1.8, 1.8, `rgba(255,190,100,${(1 - q) * f})`); } });
    },
  };
};
const twin = (K) => { const a = sets(K); return { ...a, first: a.meet, boxHeap: a.box }; };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: twin }, opt);
