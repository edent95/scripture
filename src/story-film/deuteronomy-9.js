// 《申命记》第 9 章，「讲成故事」的写法：摩西对快要过河的人说，得那块地不是因为你们好；他讲金牛犊的事，讲自己怎样摔石版、怎样趴在山上四十昼夜。听的人里有一个头发花白的女人，那年四岁，在山脚下。
// 《出埃及记》第 32 章演过的场面这里只远远一瞥。上帝只有上面来的光。现在是蓝天；往事四周压一圈棕色。
import { cl, lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { EGYPT_FOLK } from './egypt-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...JOSHUA_FOLK,
  egyptman: EGYPT_FOLK.egyptman, scribe: EGYPT_FOLK.scribe,
  gran: { ...FOLK.woman, hair: '#a79c92', top: '#5f7f9a', cloth: '#5f7f9a', shade: '#476178', sash: '#e8cf9a', wrap: '#d9dfe2', band: '#476178' },
  girl: { ...FOLK.child, top: '#5f7f9a', cloth: '#5f7f9a', shade: '#476178', sash: '#e8cf9a' },
  mum: { ...FOLK.woman, top: '#a5566a', cloth: '#a5566a', shade: '#7f3f52', sash: '#f0d9a0', wrap: '#eec9b8', band: '#7f3f52' },
  grand: { ...FOLK.child, top: '#c98a3c', cloth: '#c98a3c', shade: '#9f6b2a' },
  young: { ...FOLK.man, hair: '#2a1c1a', beard: undefined, top: '#b8673f', cloth: '#b8673f', shade: '#91502f', sash: '#f0d9a0', gown: 0 },
  young2: { ...FOLK.brother, beard: undefined, top: '#6f7f9a', cloth: '#6f7f9a', shade: '#556379', sash: '#e0c890', gown: 0 },
};
/** 申命记 1、3、9 章同一套：河东平地上听讲的人（现在，蓝天），和摩西讲的往事（画面四周压一圈棕色，像旧东西）。 */
const parts = (K, MORE) => {
  const { g } = K, S = bibleStage(K, MORE), J = joshuaStage(S, K), H = J.H, Z = sinaiStage(S), { poly, limb, box, oval, glow, lens, person, sky, flat, wash } = S;
  const ov = (x) => ((x % 1) + 1) % 1, br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,30,34,.2)'); person(w, x, y, { breath: br(now, x), ...o }); };
  const rod = (x, y, h = 98) => S.staff(x, y, h, 0);
  const moses = (x, y, now, { face = -1, say = 0, open = 0, ...o } = {}) => { const w = Math.sin(now * 2.2) * 3; rod(x + 17 * face, y + 2); man('mosesold', x, y, now, { face, h2: [17, -54], h1: open > 0.02 ? [lerp(8, 33, open), lerp(-42, -84 + w, open)] : say > 0.02 ? [lerp(8, 30, say), lerp(-42, -66 + w, say)] : [8, -42], ...o }); };
  const kid = (x, y, now, k = 0.56, f = 1, o = {}) => person(o.who ?? 'child', x, y, { k, face: f, sit: 1, seat: 11, legs: 'cross', breath: br(now, x), ...o });
  /** 往事：四周压暗一圈 */
  const past = (c = '84,40,26', a = 0.5) => { const q = g.createRadialGradient(200, 126, 130, 200, 126, 430); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${a})`); box(-1600, -900, 3800, 2400, `rgba(${c},.07)`); g.fillStyle = q; g.fillRect(-1600, -900, 3800, 2400); };
  /** 往西看：河在中间，对岸是山；和第 31 章同一个地方 */
  const west = (v, now, kind = 'day', near = '#cda772') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [300, 118, 21] : [330, 30, 16], hills: d ? ['#7f6a80', '#6f7058'] : ['#8fa8b2', '#7f9a78'], y: 176 }); lens(v, 0.5, () => { S.ridge(186, 12, d ? '#7c8054' : '#94ad62', 0.02, 2); for (let n = 0; n < 40; n++) oval(-500 + n * 44 + RN[n] * 20, 176 + RN[n + 7] * 12, 7, 5, d ? '#5a6a48' : '#5f8a48'); flat(191, d ? '#8a8258' : '#a9b86c'); poly([[-1500, 197], [40, 194], [200, 199], [360, 194], [1900, 198], [1900, 213], [360, 210], [200, 214], [40, 209], [-1500, 212]], d ? '#d9a27c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ov((q * 61 + now * 5) / 1300) * 1300, 200 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(213, d ? '#a5735a' : '#bfa870'); }); lens(v, 1, () => flat(224, near)); };
  const mound = (x, w = 112) => { poly([[x - w * 0.52, 254], [x - w * 0.45, 240], [x + w * 0.45, 240], [x + w * 0.55, 254]], '#b0906a'); poly([[x - w * 0.45, 240], [x + w * 0.45, 240], [x + w * 0.38, 236], [x - w * 0.36, 236]], '#cbaa80'); };
  /** 抱孩子：arm 0 骑在肩上 → 1 抱在怀里。o 给大人 */
  const carry = (who, kidWho, x, y, now, { face = 1, arm = 0, k = 1, step = null, nod = 0, kn = 0 } = {}) => { const f = face, inArm = arm > 0.5, W = S.LOOK?.[who]; oval(x, y + 2, 18 * k, 3.4, 'rgba(50,30,34,.2)');
    S.put(x, y, k, () => { const bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6; if (!inArm) { const e = arm * 2; person(kidWho, lerp(-7, 12, e), lerp(-78, -62, e) - bob, { k: 0.58, face: 1, sit: 1, seat: 30, nod: kn, breath: br(now), h1: [18, -44] }); person(who, 0, 0, { face: 1, step, nod, breath: br(now), h1: [15, -57], h2: [9, -54] }); if (e < 0.5) { limb([[2, -80 - bob], [12, -72 - bob], [13, -57 - bob]], '#b57c55', 5); } } else { const e = (arm - 0.5) * 2; person(who, 0, 0, { face: 1, step, nod, breath: br(now), h2: [20, -58] }); person(kidWho, lerp(18, 17, e), lerp(-54, -45, e) - bob, { k: 0.56, face: -1, sit: 1, seat: 13, lean: 0.24, nod: 0.3 + kn, breath: br(now), h1: [16, -46] }); limb([[5, -77 - bob], [12, -58 - bob], [27, -56 - bob]], C1[who] ?? '#c9b48a', 8.5); oval(28, -56 - bob, 4, 4, '#a26a44'); } }, 0, f); };
  const C1 = Object.fromEntries(Object.entries({ ...FOLK, ...MORE }).map(([n, c]) => [n, c.top ?? c.cloth]));
  /** 帐棚里 */
  const room = (v, now, lamp = 1) => { wash(['#1f1a30', '#352638', '#4a3238']); lens(v, 0.9, () => { for (let n = -10; n < 18; n++) limb([[200 + n * 30, -260], [200 + n * 96, 232]], 'rgba(220,190,150,.07)', 3); }); lens(v, 1, () => { for (const x of [-40, 380]) limb([[x, 240], [x, -300]], '#6b4530', 6); box(-1600, 226, 3600, 900, '#4a323a'); glow(280, 196, 200, 0.55 * lamp); }); };
  const north = (v, h = 46, c = '#7f9dbd', d = '#6785aa') => { lens(v, 0.3, () => S.ridge(206, h, c, 0.012, 2.2)); lens(v, 0.36, () => S.ridge(212, h * 0.5, d, 0.019, 0.6)); };
  const ground = (y, c, d = 'rgba(110,70,40,.16)') => { flat(y, c); for (let n = 0; n < 34; n++) oval(-500 + RN[n + 3] * 1400, y + 12 + RN[n + 70] * 80, 12 + RN[n + 90] * 14, 2, d); };
  return { S, J, H, Z, ov, br, man, rod, moses, kid, past, west, mound, carry, room, north, ground };
};
const PLAIN = { cx: 200, cy: 146, z: 0.85, say: 0, open: 0, proud: 0, blush: 0, palms: 0, near: 0 };
const TOP = { cx: 200, cy: 150, z: 1, light: 0.5, stone: 0, low: 0 };
const START = {
  plain: PLAIN, plainB: { ...PLAIN, z: 1.1, proud: 0 }, plainC: { ...PLAIN, z: 1.1, cx: 230, proud: 1 }, plainD: { ...PLAIN, z: 1.2, proud: 0, blush: 1 }, plainE: { ...PLAIN, cx: 140, z: 1.1 }, plainF: { ...PLAIN, cx: 180, z: 1.1, near: 0 }, plainG: { ...PLAIN, cx: 280, cy: 160, z: 1.5, palms: 0 }, plainH: { ...PLAIN, cx: 280, cy: 170, z: 1.7, palms: 1 }, plainI: { ...PLAIN, cx: 250, z: 1.2 }, plainJ: { ...PLAIN, z: 1 },
  wall: { cx: 200, cy: 190, z: 1.3 }, cry: { cx: 200, cy: 150, z: 0.95 }, ahead: { cx: 160, cy: 150, z: 0.95 }, stars: { cx: 200, cy: 150, z: 1 },
  mount: { cx: 180, cy: 190, z: 1.5 }, top: TOP, topB: { ...TOP, stone: 1, light: 1, z: 1.3 }, topC: { ...TOP, stone: 1, light: 0.8 }, drums: { cx: 170, cy: 170, z: 1.2, eat: 0 }, calf: { cx: 190, cy: 180, z: 1.5 }, shard: { cx: 230, cy: 180, z: 1.2, fall: 0, roll: 0 }, shardB: { cx: 160, cy: 200, z: 1.7, fall: 1, roll: 1, pull: 0 },
  lie: { ...TOP, z: 0.95, light: 0.3 }, lieB: { ...TOP, low: 1, z: 1.4, light: 0.3 }, lieC: { ...TOP, low: 1, z: 1.1, light: 0.8 }, hor: { cx: 200, cy: 150, z: 0.95 }, stream: { cx: 180, cy: 150, z: 1, clear: 0 }, graves: { cx: 80, cy: 150, z: 1 }, cut: { cx: 200, cy: 70, z: 1.5 }, cutB: { cx: 200, cy: 190, z: 1.4 }, nile: { cx: 200, cy: 150, z: 0.95 }, dusk: { cx: 170, cy: 156, z: 1.4, tie: 0 },
};
export const BEATS = chain(START, [
  ['「以色列啊，你要听！」', 'plain', 7, { cx: 284, cy: 150, z: 1.6, say: 1 }],
  ['城墙高到天上的城', 'wall', 8, { cx: 200, cy: 70, z: 0.85 }],
  ['谁能在亚衲的子孙面前', 'cry', 7, { cx: 200, cy: 166, z: 1.25 }],
  ['摩西没有说那些人其实不高', 'ahead', 8, { cx: 214, cy: 146, z: 1.1 }],
  ['前排几个年轻人把腰挺直', 'plainB', 7, { cx: 196, cy: 160, z: 1.9, proud: 1 }],
  ['你心里不要说', 'plainC', 7, { cx: 268, cy: 150, z: 1.4, say: 1 }],
  ['有一个年轻人正好在心里', 'plainC', 7, { cx: 190, cy: 140, z: 2.5, blush: 1, say: 0 }],
  ['说出口的，他要守住', 'stars', 9, { cx: 200, cy: 130, z: 0.95 }],
  ['「你是脖子硬的百姓，」', 'plainD', 7, { cx: 206, cy: 156, z: 1.7 }],
  ['人群里有几个头发花白的', 'plainE', 7, { cx: 108, cy: 158, z: 2 }],
  ['有个女人那时候四岁', 'mount', 9, { cx: 206, cy: 134, z: 0.95 }],
  ['那上面是什么样子，今天他自己讲了', 'top', 8, { cx: 196, cy: 150, z: 1.15, light: 0.8 }],
  ['上帝交给他两块石版', 'topB', 8, { cx: 216, cy: 164, z: 1.9 }],
  ['起来，赶快从这里下去', 'topC', 7, { cx: 200, cy: 140, z: 1, light: 1 }],
  ['那几天她在山下，只记得有鼓声', 'drums', 8, { cx: 146, cy: 206, z: 1.8, eat: 1 }],
  ['山正被火烧着', 'plainG', 7, { palms: 1, cx: 280, cy: 160, z: 1.9 }],
  ['她记得那头牛犊', 'calf', 8, { cx: 214, cy: 160, z: 1.25 }],
  ['我就抓住那两块版', 'plainH', 6, { palms: 2, cx: 276, cy: 176, z: 2.2 }],
  ['有一小块石头滚到她脚边', 'shard', 7, { fall: 1, roll: 1, cx: 200, cy: 170, z: 1.35 }],
  ['她弯腰去捡，母亲', 'shardB', 7, { pull: 1, cx: 130, cy: 206, z: 2 }],
  ['我像头一次那样，俯伏在', 'lie', 8, { low: 1, cx: 200, cy: 160, z: 1.2 }],
  ['这一回他脸贴着地', 'lieB', 7, { cx: 210, cy: 204, z: 2.3 }],
  ['因为我害怕耶和华向你们发的', 'plainI', 7, { cx: 282, cy: 146, z: 1.9 }],
  ['那时我也为亚伦祈求', 'lieC', 8, { cx: 200, cy: 170, z: 1.4, light: 0.4 }],
  ['亚伦几个月前死了', 'hor', 8, { cx: 210, cy: 150, z: 1.15 }],
  ['撒进山上流下来的溪水里', 'stream', 9, { clear: 1, cx: 214, cy: 164, z: 1.3 }],
  ['不止这一座山。他备拉', 'graves', 9, { cx: 220, cy: 150, z: 1 }],
  ['摩西每说一个地名', 'graves', 8, { cx: 330, cy: 170, z: 1.4 }],
  ['自从我认识你们的那天起', 'plainJ', 7, { cx: 250, cy: 146, z: 1.3 }],
  ['那四十天，他趴在地上', 'cut', 8, { cx: 200, cy: 96, z: 1.1 }],
  ['他没有说他们会改', 'lieC', 8, { cx: 196, cy: 190, z: 1.9, light: 0.7 }],
  ['不要让埃及那边的人讲', 'nile', 8, { cx: 206, cy: 160, z: 1.25 }],
  ['那些日子，山下的人照样烧火', 'cutB', 10, { cx: 200, cy: 130, z: 0.85 }],
  ['「他们是你的百姓、你的产业', 'plainF', 7, { cx: 210, cy: 146, z: 0.95, open: 1 }],
  ['那个四岁的孩子，现在牵着孙子', 'dusk', 8, { cx: 110, cy: 160, z: 1.8 }],
  ['太阳偏西，对岸的城墙', 'dusk', 10, { tie: 1, cx: 208, cy: 146, z: 1.05 }],
]);

const sets = (K) => {
  const { S, J, H, Z, ov, br, man, rod, moses, kid, past, west, mound, carry, room, north, ground } = parts(K, MORE), { poly, limb, box, oval, glow, put, lens, person, cam, flat, sky, above, tent, blaze, wash } = S;
  /** 趴在地上的摩西：脸朝下，两手伸在前面。x = 腰 */
  const prone = (x, y, k, now) => put(x, y, k, () => { const b = Math.sin(now * 1.3) * 0.7, c = FOLK.mosesold ?? {}; const r = c.cloth ?? '#a8503a', d = c.shade ?? '#8a3d2c'; oval(6, 2, 66, 5, 'rgba(20,14,30,.3)'); oval(-60, -4, 9, 4.4, '#8a5a3c'); poly([[-58, 0], [-54, -13], [-20, -20 - b], [14, -23 - b], [30, -17], [36, 0]], r); poly([[-58, 0], [-54, -13], [-30, -18 - b], [-26, 0]], d); limb([[-14, -20 - b], [-10, -1]], '#ece0c4', 6); limb([[24, -13], [44, -4], [66, -3]], r, 11); limb([[52, -3.6], [68, -3]], '#8a5a3c', 6.4); oval(73, -3, 5, 3.6, '#8a5a3c'); oval(43, -10, 12, 10.5, '#d9c69c'); poly([[32, -14], [30, -4], [22, -2], [26, -18]], '#cbb68a'); limb([[42, -20.5], [54, -13]], '#a8452f', 3); oval(51, -4, 6, 4, '#ece6da'); });
  const summit = (v, now, p) => { Z.summit(v, now, { light: p.light, lx: 220, ly: 40, fire: 0.35 }); };
  const plain = ({ now, p, B }) => { const v = cam(p, now); west(v, now); lens(v, 0.5, () => { J.town(330, 196, 0.34, { now }); J.town(60, 192, 0.24, { now }); }); lens(v, 1, () => {
    Z.camp(now, { x0: -1000, x1: 20, y: 232, rows: 2, k: 0.7, people: 0.2 }); Z.crowd(now, { x0: -900, x1: 180, y: 240, rows: 4, n: 54, k: 1.25 });
    const u = p.proud; man('elder', 24, 246, now, { face: 1 }); man('mum', 58, 244, now, { face: 1 }); man('gran', 100, 252, now, { face: 1, nod: 0.04, h1: [12, -44] }); person('grand', 122, 260, { k: 0.54, face: 1, breath: br(now) }); [['young2', 158, 0], ['young', 194, 1], ['officer', 228, 2]].forEach(([w, x], i) => man(w, x, 250 + (i % 2) * 4, now, { face: 1, lean: -0.05 * u, nod: lerp(0.16, -0.2, u) + p.blush * 0.5, k: 1 + 0.02 * u })); if (p.blush > 0.02 && u > 0.5) glow(202, 159, 7, 0.6 * p.blush, '235,80,60');
    man('joshua', 344, 244, now, { k: 1.04, face: -1 }); mound(290);
    if (p.palms > 0.01) { const a = cl(p.palms), d = cl(p.palms - 1), X = 288; limb([[X + 4, 242], [X + 14, 146]], '#8a5a34', 3.6); man('mosesold', X, 240, now, { face: -1, nod: lerp(0.2, 0.5, d), h1: [lerp(10, 33, a), lerp(-44, lerp(-58, -40, d), a)], h2: [lerp(8, 28, a), lerp(-42, lerp(-54, -36, d), a)] }); }
    else moses(288, 240, now, { say: p.say, open: p.open, nod: 0.04 });
  }); };
  const top = ({ now, p }) => { const v = cam(p, now); summit(v, now, p); lens(v, 1, () => { rod(130, 240, 90); if (p.stone > 0.5) { person('mosesold', 200, 240, { face: 1, nod: 0.2, breath: br(now), h1: [27, -52], h2: [20, -48] }); Z.tablets(228, 196, 0.74, { glowing: 1 }); } else person('mosesold', 192, 240, { face: 1, sit: 0.76, seat: 18, nod: -0.2, breath: br(now), h1: [24, -56], h2: [18, -52] }); }); past('60,20,20', 0.45); };
  const lie = ({ now, p }) => { const v = cam(p, now); summit(v, now, p); lens(v, 1, () => { rod(96, 240, 90); const l = p.low; if (l < 0.55) person('mosesold', 176, 240, { face: 1, sit: cl(l * 2) * 0.8, seat: lerp(47, 14, cl(l * 2)), lean: l * 1.2, nod: l, breath: br(now), h1: [30, lerp(-44, -10, cl(l * 2))] }); else prone(190, 240, 1, now); }); past('60,20,20', 0.45); };
  const cut = ({ now, p }) => { const v = cam(p, now); sky('night', v, now, { sun: [330, 0, 12], hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 236], [-60, 232], [40, 190], [90, 120], [130, 104], [160, 82], [262, 80], [286, 110], [330, 150], [380, 214], [500, 236], [1900, 240], [1900, 900]], '#3a3560'); poly([[262, 80], [286, 110], [330, 150], [380, 214], [500, 236], [320, 236], [290, 170]], '#2c294f'); for (const q of [[[130, 104], [118, 160], [140, 220]], [[200, 84], [206, 140], [190, 200]]]) limb(q, 'rgba(200,190,255,.14)', 2); above(212, 82, 0.7, now); prone(208, 81, 0.4, now); flat(232, '#26274e'); Z.camp(now, { x0: -900, x1: 1300, y: 262, rows: 3, k: 0.72, lit: 1, people: 0.2, c: '#4a4058', d: '#3a3248' }); for (const [x, w, f] of [[60, 'mum', 1], [300, 'man2', -1]]) { blaze(x + f * 26, 268, 16, 18, now, 1); glow(x + f * 26, 258, 50, 0.6); person(w, x, 270, { k: 0.5, face: f, sit: 1, seat: 14, legs: 'cross', breath: br(now), h1: [24, -34] }); } person('servant', 180, 272, { k: 0.5, face: 1, step: now * 3, h1: [16, -40] }); S.jar(190, 252, 0.5); }); past('24,14,44', 0.45); };
  const shard = ({ now, p, B }) => { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.6, () => Z.mount(now, { x: 250, y: 214, k: 0.95, tone: 'dusk', cloud: 0.8, fire: 0.7, smoke: 0.4 })); lens(v, 1, () => { ground(222, '#8a5f52'); const f = p.fall; moses(300, 244, now, { face: -1, k: 0.86 }); for (let i = 0; i < 12; i++) { const X = 262 + (RN[i] - 0.5) * 56 * f, y = lerp(180, 246 + RN[i + 9] * 8, cl(f * 1.4 - RN[i + 20] * 0.3)); put(X, y, 0.8 + RN[i + 30] * 0.7, () => poly([[-6, 0], [-3, -7], [5, -5], [7, 1], [0, 3]], i % 2 ? '#cfc6b8' : '#a89f94'), i); }
      const r = p.roll, x = lerp(250, 158, r); put(x, 262, 1.25, () => { poly([[-7, 1], [-5, -7], [3, -9], [8, -2], [5, 3]], '#d9d0c2'); limb([[-3, -4], [3, -5.6]], '#8f857a', 1.3); limb([[-2, -1], [4, -2]], '#8f857a', 1.3); }, B.set === 'shard' ? (1 - r) * 9 : 0); const u = p.pull ?? 0, gx = lerp(136, 112, u); person('girl', gx, 264, { k: 0.52, face: 1, lean: lerp(0.5, -0.1, u) * (B.set === 'shardB' ? 1 : 0.2), nod: lerp(0.4, 0.1, u), breath: br(now), h1: B.set === 'shardB' ? [lerp(34, 26, u), lerp(-16, -46, u)] : [14, -40] }); man('mum', 84, 262, now, { face: 1, lean: 0.12, nod: 0.2, h1: [lerp(24, 26, u), lerp(-54, -40, u)] }); }); past('70,24,24', 0.5); };
  const FN = { plain, plainB: plain, plainC: plain, plainD: plain, plainE: plain, plainF: plain, plainG: plain, plainH: plain, plainI: plain, plainJ: plain, top, topB: top, topC: top, lie, lieB: lie, lieC: lie, cut, cutB: cut, shard, shardB: shard };
  return { ...FN,
    wall({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [60, 0, 16], hills: ['#a9b088', '#93a06c'] }); lens(v, 1, () => { flat(228, '#c9a873'); const c = '#b98a62', d = '#96694a'; box(40, -190, 320, 424, c); for (let r = 0; r < 22; r++) for (let n = 0; n < 9; n++) if ((r * 7 + n * 5) % 4 === 0) box(48 + n * 36 + (r % 2) * 12, -170 + r * 18, 26, 8, d, 1); for (const x of [16, 320]) { box(x, -250, 66, 484, '#c69a70'); box(x + 46, -250, 20, 484, d); for (let n = 0; n < 4; n++) box(x + n * 18, -266, 11, 18, '#c69a70'); box(x + 26, -190, 9, 26, '#4a3028', 4); } for (let n = 0; n < 9; n++) box(92 + n * 26, -204, 14, 16, c); box(168, 150, 64, 84, '#5a3a28', 2); for (let n = 0; n < 4; n++) limb([[168, 166 + n * 18], [232, 166 + n * 18]], '#c98f3f', 3); for (const [x, y, w] of [[80, -96, 60], [300, -60, 74], [180, -130, 50]]) oval(x + Math.sin(now * 0.2) * 8, y, w, 9, 'rgba(255,250,240,.75)'); J.folk(130, 270, 250, 7, now, { k: 0.8, spread: 5 }); }); past(undefined, 0.35); },
    cry({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [330, 10, 11], hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { flat(222, '#34305a'); Z.camp(now, { x0: -900, x1: 1300, y: 238, rows: 3, k: 0.8, lit: 0.9, people: 0, c: '#4a4058', d: '#3a3248' }); blaze(206, 258, 26, 28, now, 1); glow(206, 240, 120, 0.7); [['man2', 90, 1], ['mum', 138, 1], ['brother', 274, -1], ['woman2', 322, -1]].forEach(([w, x, f], i) => person(w, x, 262, { face: f, sit: 1, seat: 16, legs: 'cross', lean: 0.4 + 0.04 * Math.sin(now * 1.7 + i), nod: 0.5, breath: br(now, i), h1: [20, -58], h2: [16, -56] })); }); past('24,14,44', 0.5); },
    /** 走在前面的火 */
    ahead({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#a5735a'); lens(v, 0.5, () => J.town(330, 196, 0.4, { time: 'dusk', now })); lens(v, 1, () => { glow(290, 170, 190, 0.85, '255,170,80'); blaze(290, 238, 74, 150, now, 1); Z.crowd(now, { x0: -900, x1: 60, y: 246, rows: 4, n: 60, k: 1.5 }); for (const [w, x] of [['young2', 84], ['young', 122], ['officer', 160]]) man(w, x, 256, now, { face: 1, nod: -0.1 }); }); },
    /** 很老的一句话：亚伯拉罕在星星底下 */
    stars({ now, p }) { const v = cam(p, now); wash(['#0b102e', '#1b2456', '#4a4478']); lens(v, 0.4, () => { for (let n = 0; n < 220; n++) { const x = -600 + RN[n] * 1600, y = -200 + RN[(n + 200) % 600] * 400, r = 0.8 + RN[(n + 90) % 600] * 1.7; oval(x, y, r, r, `rgba(244,238,255,${0.5 + 0.4 * Math.sin(now * 1.4 + n)})`); } S.ridge(216, 18, '#2e3060', 0.012, 1); }); lens(v, 1, () => { flat(226, '#2a2b54'); tent(80, 246, 1.4, 0.8, '#4a4058', '#3a3248'); above(214, 244, 0.6, now); S.staff(230, 256, 98, 1); person('elder', 212, 256, { face: 1, nod: -0.3, breath: br(now), h1: [18, -54] }); }); past('24,14,44', 0.45); },
    /** 四岁的孩子看那座山 */
    mount({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: null }); lens(v, 0.6, () => Z.mount(now, { x: 226, y: 216, k: 1.05, tone: 'dusk', cloud: 0.9, fire: 1, smoke: 0.6 })); lens(v, 1, () => { ground(224, '#8a5f52'); Z.camp(now, { x0: -900, x1: 60, y: 238, rows: 2, k: 0.8, lit: 0.5 }); Z.camp(now, { x0: 330, x1: 1200, y: 238, rows: 2, k: 0.8, lit: 0.5 }); man('mum', 146, 262, now, { face: 1, nod: -0.16, h1: [18, -44] }); person('girl', 180, 264, { k: 0.5, face: 1, nod: -0.34, breath: br(now), h1: [-20, -72] }); }); past('70,24,24', 0.4); },
    /** 山下：只看得见大人的背，后面有鼓声和火光 */
    drums({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6f4a68', '#573a58'] }); lens(v, 1, () => { ground(222, '#8a5a50'); glow(300, 200, 150, 0.9, '255,180,80'); blaze(330, 236, 44, 60, now, 1); Z.crowd(now, { x0: 190, x1: 900, y: 238, rows: 3, n: 40, k: 1.7, arms: 0.6 }); for (const [w, x] of [['man2', 236], ['elder', 282], ['woman2', 326]]) man(w, x, 262, now, { face: 1 }); const h = Math.abs(Math.sin(now * 5)); person('brother', 372, 262, { face: -1, breath: br(now), h1: [26, -56 - h * 9], h2: [22, -50 + h * 5] }); put(346, 214, 1, () => { oval(0, 0, 14, 5.6, '#e0c79a'); poly([[-14, 0], [14, 0], [10, 20], [-10, 20]], '#8a4a34'); }); person('servant', 194, 262, { face: -1, lean: 0.3, nod: 0.3, breath: br(now), h1: [30, -30] }); const e = p.eat; person('girl', 126, 264, { k: 0.54, face: 1, nod: 0.1 + 0.1 * Math.sin(now * 5) * e, breath: br(now), h1: [lerp(36, 14, e), lerp(-48, -72, e)], h2: [lerp(30, 12, e), lerp(-46, -68, e)] }); put(lerp(152, 137, e), lerp(236, 224, e), 1, () => { oval(0, 0, 6, 4, '#9a4f32'); limb([[4, 0], [10, 2]], '#f2e6cc', 2.4); }); }); past('70,24,24', 0.5); },
    calf({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 80, 18], hills: ['#a87a70', '#8f6460'] }); lens(v, 1, () => { ground(222, '#b98a64'); S.altar(286, 246, 1, now, 0); glow(286, 180, 80, 0.7, '255,220,120'); put(286, 210, 0.9, () => { for (const x of [-20, -13, 14, 21]) box(x - 3, -22, 6, 22, '#d9a032', 2); oval(0, -29, 28, 11.5, '#edb945'); oval(-2, -33, 20, 4.4, '#ffe08a'); poly([[18, -36], [32, -48], [40, -36], [22, -22]], '#edb945'); oval(39, -42, 9.4, 6.6, '#edb945', 0.4); limb([[34, -48], [30, -55]], '#fff0c0', 2.6); limb([[39, -49], [42, -56]], '#fff0c0', 2.6); limb([[-27, -33], [-33, -14]], '#d9a032', 2.6); }, 0, -1); const w = (Math.sin(now * 2) + 1) / 2; for (const [x, y] of [[272, 172], [306, 186], [258, 184]]) oval(x, y, 1.4 + w * 1.6, 1.4 + w * 1.6, '#fffbe6'); man('mum', 104, 262, now, { face: 1, h1: [18, -44] }); person('girl', 146, 264, { k: 0.52, face: 1, nod: -0.3, breath: br(now), h1: [26, -64] }); }); past('70,24,24', 0.45); },
    /** 何珥山顶：只有两个人走下来，亚伦的衣服穿在儿子身上 */
    hor({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [310, 110, 21], hills: ['#7f5a80', '#64456a'] }); lens(v, 0.7, () => { S.ridge(230, 26, '#7a5468', 0.012, 2); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 330], [-100, 280], [60, 214], [150, 190], [240, 190], [330, 236], [460, 290], [1900, 340], [1900, 900]], '#94606a'); poly([[240, 190], [330, 236], [460, 290], [1900, 340], [1900, 900], [300, 900]], '#744a5a'); for (const [x, y, r] of [[172, 190, 9], [188, 190, 10], [204, 190, 9], [180, 179, 9], [196, 179, 9], [188, 169, 8]]) oval(x, y - 4, r, r * 0.72, '#b59a8e'); moses(118, 206, now, { face: 1, k: 0.8, nod: 0.36 }); person('eleazar', 262, 204, { k: 0.8, face: -1, nod: 0.4, breath: br(now), h1: [14, -48], h2: [10, -46] }); }); past('50,16,40', 0.4); },
    stream({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [60, 20, 15], hills: null }); lens(v, 0.6, () => Z.mount(now, { x: 290, y: 212, k: 0.95, tone: 'day', cloud: 0.5 })); lens(v, 1, () => { ground(222, '#cda06c'); const c = p.clear, col = c < 0.5 ? '#c9a548' : '#79aebc'; const W = [[268, 214], [282, 214], [262, 230], [288, 244], [250, 262], [220, 300], [90, 300], [190, 258], [240, 242], [236, 230]]; poly(W, '#79aebc'); S.fade(1 - c, () => poly(W, '#d3ac44')); for (let n = 0; n < 16; n++) { const u = ov(n / 16 + now * 0.12), x = lerp(272, 170, u) + Math.sin(n * 3) * 8 * u, y = lerp(216, 292, u); limb([[x - 8 * u + (n % 3) * 9 * u, y], [x - 2 * u + (n % 3) * 9 * u, y + 5 * u + 1]], 'rgba(255,255,240,.5)', 1.4); if (c < 0.7) oval(x + 8, y + 3, 1.6, 1.2, '#fff0b0'); } for (const [x, y, k] of [[300, 252, 0.9], [170, 252, 0.7], [226, 226, 0.5]]) S.rock(x, y, k); person('mosesold', 150, 252, { face: 1, lean: 0.24, nod: 0.36, breath: br(now), h1: [38, -48], h2: [26, -44] }); S.fade(1 - c, () => { for (let n = 0; n < 40; n++) { const u = ov(RN[n] + now * 0.7); oval(188 + u * 34 + RN[n + 40] * 14, 206 + u * u * 42, 1.5, 1.5, '#e9c25a'); } }); put(190, 204, 1, () => { oval(0, 0, 11, 4, '#7a5236'); poly([[-11, 0], [11, 0], [7, 8], [-7, 8]], '#8f6240'); }); }); past(undefined, 0.4); },
    /** 路边的一堆堆石头 */
    graves({ now, p }) { const v = cam(p, now); wash(['#a9857a', '#cfa88a', '#ecd0a4']); lens(v, 0.4, () => S.ridge(204, 26, '#b08a78', 0.012, 2)); lens(v, 1, () => { ground(224, '#cda476'); poly([[-1500, 268], [-1500, 252], [100, 244], [400, 248], [1900, 240], [1900, 262], [400, 274], [100, 266]], '#e0c092'); for (const [x, y, k] of [[-60, 240, 0.9], [40, 238, 1], [132, 236, 0.8], [226, 238, 1.1], [330, 236, 0.9], [430, 238, 1], [540, 236, 0.9]]) put(x, y, k, () => { oval(0, 1, 26, 4, 'rgba(90,50,40,.24)'); for (const [a, b, r] of [[-15, -4, 8], [0, -4, 9], [14, -4, 8], [-7, -12, 8], [7, -12, 8], [0, -19, 7]]) oval(a, b, r, r * 0.74, a > 5 ? '#a58c80' : '#c2aa9a'); }); man('gran', 318, 262, now, { face: 1, nod: 0.4, h1: [13, -46] }); person('grand', 344, 266, { k: 0.54, face: -1, nod: -0.2, breath: br(now) }); S.dust(262, now, 0.2); }); past(undefined, 0.45); },
    /** 埃及河边的人在议论 */
    nile({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 120, 22], hills: null }); lens(v, 0.4, () => { for (const [x, w] of [[250, 90], [390, 64], [140, 50]]) { poly([[x - w, 212], [x, 212 - w * 1.05], [x + w, 212]], '#a8685a'); poly([[x, 212 - w * 1.05], [x + w, 212], [x + w * 0.2, 212]], '#824c50'); } flat(212, '#7a5058'); }); lens(v, 1, () => { box(-1600, 222, 3600, 20, '#d9946c'); for (let n = 0; n < 20; n++) box(ov((n * 53 + now * 6) / 900) * 900 - 250, 226 + (n % 4) * 4, 18, 1.4, 'rgba(255,236,200,.6)', 1); flat(240, '#6d4a44'); for (const x of [40, 56, 350, 366]) limb([[x, 262], [x + 2 + Math.sin(now + x) * 2, 200]], '#4f6a48', 2.6); [['egyptman', 158, 1], ['scribe', 252, -1]].forEach(([w, x, f]) => man(w, x, 262, now, { face: f, h1: [27, -62 + Math.sin(now * 2.4 + x) * 5] })); man('servant', 300, 264, now, { face: -1, nod: 0.1 }); }); past('70,20,30', 0.4); },
    /** 收尾：太阳偏西，看得见对岸的城墙 */
    dusk({ now, p }) { const v = cam(p, now); west(v, now, 'dusk', '#a5735a'); lens(v, 0.5, () => { J.town(270, 196, 0.5, { time: 'dusk', now }); }); lens(v, 1, () => { man('gran', 92, 256, now, { face: 1, nod: -0.06, h1: [20, -42] }); person('grand', 124, 262, { k: 0.56, face: 1, breath: br(now), nod: -0.16, h1: [-20, -72] }); const t = p.tie; person('young', 206, 260, { face: 1, sit: t, seat: lerp(47, 15, t), lean: 0.46 * t, nod: 0.44 * t, breath: br(now), h1: [lerp(12, 24, t), lerp(-44, -7 - Math.abs(Math.sin(now * 2)) * 4, t)], h2: [lerp(10, 19, t), lerp(-44, -6, t)] }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
