// 《申命记》第 1 章，「讲成故事」的写法：河东的平地上，摩西讲四十年前不肯上去的那一天；听的人里有一个头发花白的男人，那一年他还是父亲怀里的孩子（《民数记》第 13、14、21 章的那个孩子）。
// 上帝只有上面来的光。现在是蓝天；往事四周压一圈棕色。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { JOSHUA_FOLK, joshuaStage } from './joshua-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { FAMILY } from './numbers-stage.js';
import { RN, chain } from './people.js';

const MORE = {
  ...JOSHUA_FOLK, ...FAMILY,
  son: { ...FOLK.child, top: '#5f9f8f', cloth: '#5f9f8f', shade: '#47796d', sash: '#e9dcc0' },
  young: { ...FOLK.man, hair: '#2a1c1a', beard: undefined, top: '#b8673f', cloth: '#b8673f', shade: '#91502f', sash: '#f0d9a0', gown: 0 },
  rich: { ...FOLK.man, top: '#6a3f7a', cloth: '#6a3f7a', shade: '#4f2d5d', sash: '#e0a040', edge: '#f4cf7d', wrap: '#efe6d2', band: '#e0a040' },
  alien: { ...FOLK.servant, skin: FOLK.man.skin, top: '#a8926a', cloth: '#b5a582', shade: '#948566', sash: '#7a5a3a', turban: '#8a5a48' },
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
const PLAIN = { cx: 200, cy: 146, z: 0.85, say: 0, open: 0, arm: 0, look: 0, tap: 0, kn: 0, wake: 0 };
const TENT = { cx: 200, cy: 150, z: 1, pull: 0 };
const KAD = { cx: 200, cy: 146, z: 0.9, near: 0, go: 0, point: 0 };
const START = {
  plain: PLAIN, plainB: { ...PLAIN, z: 1.1 }, plainC: { ...PLAIN, cx: 160, cy: 160, z: 1.3 }, plainD: { ...PLAIN, cx: 160, cy: 160, z: 1.2 }, plainE: { ...PLAIN, arm: 1, cx: 220, cy: 150, z: 1.1 }, plainF: { ...PLAIN, arm: 1, cx: 150, cy: 160, z: 1.3 }, plainG: { ...PLAIN, arm: 1, cx: 260, cy: 150, z: 1.2 },
  out: { cx: 160, cy: 150, z: 0.95, arm: 0 }, carried: { cx: 200, cy: 150, z: 1, arm: 1 }, eleven: { cx: 200, cy: 150, z: 0.85, n: 0, more: 0 },
  horeb: { cx: 200, cy: 110, z: 0.8, light: 0 }, stars: { cx: 200, cy: 190, z: 1.1 }, queue: { cx: 200, cy: 150, z: 0.95, late: 0 }, queueN: { cx: 260, cy: 150, z: 1.1, late: 1 }, heads: { cx: 200, cy: 150, z: 0.9 }, judge: { cx: 200, cy: 150, z: 0.95 },
  wild: { cx: 160, cy: 130, z: 0.8 }, kad: KAD, kadAsk: { ...KAD, near: 0 }, kadGo: { ...KAD, near: 1 }, tent: TENT, tentB: { ...TENT, cx: 150, cy: 180, z: 1.6 },
  fire: { cx: 200, cy: 130, z: 0.85, day: 0 }, heard: { cx: 200, cy: 170, z: 1.2, light: 0 }, lift: { cx: 200, cy: 150, z: 1, up: 0 }, arms: { cx: 200, cy: 150, z: 0.9, pass: 0, stop: 0 }, bees: { cx: 200, cy: 150, z: 0.9 }, shoe: { cx: 200, cy: 160, z: 1.1 }, weep: { cx: 200, cy: 140, z: 0.85 }, years: { cx: 220, cy: 150, z: 0.95 }, bank: { cx: 180, cy: 160, z: 1.7, up: 0 },
};
export const BEATS = chain(START, [
  ['那个男人把小儿子放到肩上', 'plain', 7, { cx: 150, cy: 152, z: 1.25 }],
  ['以色列人离开埃及的那一年', 'out', 7, { cx: 206, cy: 146, z: 1.3 }],
  ['东岸有两个王拦过他们', 'plainB', 7, { cx: 330, cy: 130, z: 0.95 }],
  ['可是摩西没有先讲过河', 'plainB', 7, { cx: 284, cy: 160, z: 1.7 }],
  ['走到那地的门口加低斯', 'eleven', 8, { n: 1, cx: 200, cy: 140, z: 0.98 }],
  ['十一天的路，后来走成了', 'eleven', 8, { more: 1, cx: 210, cy: 160, z: 1.15 }],
  ['他从何烈山讲起', 'horeb', 7, { light: 1, cx: 200, cy: 130, z: 0.95 }],
  ['你们今天多得像天上的星星', 'stars', 8, { cx: 200, cy: 90, z: 0.8 }],
  ['那个男人记得那条队', 'queue', 8, { cx: 172, cy: 176, z: 1.6 }],
  ['你们的麻烦、你们的担子', 'queueN', 7, { cx: 300, cy: 164, z: 1.7 }],
  ['摩西叫各支派推出', 'heads', 7, { cx: 196, cy: 156, z: 1.15 }],
  ['小人物、大人物的话一样地听', 'judge', 8, { cx: 204, cy: 160, z: 1.3 }],
  ['然后他们拔营，走进了', 'wild', 8, { cx: 240, cy: 150, z: 1.1 }],
  ['到了加低斯，北边横着', 'kad', 7, { cx: 230, cy: 130, z: 1.05, point: 1 }],
  ['百姓却围过来说', 'kadAsk', 7, { near: 1, cx: 212, cy: 156, z: 1.3 }],
  ['这话我看着很好', 'plainC', 6, { cx: 270, cy: 176, z: 2, tap: 1 }],
  ['十二个人上了山地', 'kadGo', 8, { go: 1, cx: 260, cy: 140, z: 1 }],
  ['那个男人记得那挂葡萄', 'plainC', 7, { cx: 132, cy: 160, z: 2.2, tap: 0 }],
  ['「你们却不肯上去，」', 'plainD', 6, { cx: 270, cy: 150, z: 1.5, say: 1 }],
  ['前面有个年轻人左右看了看', 'plainD', 7, { cx: 178, cy: 160, z: 1.9, look: 1, say: 0 }],
  ['那天夜里他躺在帐篷里', 'tent', 8, { cx: 186, cy: 176, z: 1.3 }],
  ['耶和华是因为恨我们', 'tent', 7, { cx: 260, cy: 172, z: 1.8 }],
  ['父亲每说一句，母亲就把毯子', 'tent', 7, { cx: 158, cy: 190, z: 1.8, pull: 1 }],
  ['孩子在黑暗里想', 'tentB', 7, { cx: 104, cy: 214, z: 2.6 }],
  ['那年摩西对他们说', 'plainC', 6, { cx: 250, cy: 150, z: 1.25, say: 1 }],
  ['肩上的孩子困了', 'plainD', 7, { cx: 130, cy: 156, z: 2, arm: 1, kn: 0.2 }],
  ['四十年前有一段路', 'carried', 9, { cx: 210, cy: 150, z: 1.7 }],
  ['扎营的地方，是谁找的呢', 'fire', 9, { day: 1, cx: 220, cy: 140, z: 1 }],
  ['那些话，是在帐篷里小声说的', 'heard', 8, { light: 1, cx: 200, cy: 120, z: 0.9 }],
  ['迦勒是十二个探子里的一个', 'plainE', 7, { cx: 222, cy: 156, z: 2 }],
  ['因为你们的缘故，耶和华也对我发怒', 'plainG', 7, { cx: 292, cy: 152, z: 1.8 }],
  ['河水在他背后流着', 'plainG', 7, { cx: 330, cy: 124, z: 0.9 }],
  ['能进去的，是站在他旁边', 'plainG', 7, { cx: 316, cy: 156, z: 1.9 }],
  ['那年有个父亲把孩子举到', 'lift', 8, { up: 1, cx: 206, cy: 136, z: 1.3 }],
  ['现在他比父亲那时候还老了', 'plainF', 7, { cx: 124, cy: 156, z: 2 }],
  ['上帝的话说出来了，他们才改口', 'arms', 7, { cx: 130, cy: 160, z: 1.4 }],
  ['上帝叫摩西拦住他们', 'arms', 7, { stop: 1, cx: 216, cy: 150, z: 1.15 }],
  ['我告诉了你们，你们却不听', 'arms', 7, { pass: 1, cx: 250, cy: 140, z: 0.95 }],
  ['住在山地的亚摩利人冲出来', 'bees', 8, { cx: 206, cy: 156, z: 1.3 }],
  ['父亲那天傍晚回来', 'shoe', 7, { cx: 206, cy: 198, z: 1.9 }],
  ['你们回来，在耶和华面前哭', 'weep', 7, { cx: 206, cy: 160, z: 1.15 }],
  ['那道青色的山，父亲', 'years', 8, { cx: 190, cy: 150, z: 1.2 }],
  ['怀里的孩子醒了，问他', 'plainF', 7, { cx: 132, cy: 150, z: 2.3, wake: 1 }],
  ['孩子又问，那你怕不怕', 'bank', 6, { cx: 178, cy: 156, z: 2.3 }],
  ['对岸的山也是青的', 'bank', 10, { cx: 222, cy: 134, z: 1.05, up: 1 }],
]);

const sets = (K) => {
  const { S, J, H, Z, ov, br, man, rod, moses, kid, past, west, mound, carry, room, north, ground } = parts(K, MORE), { poly, limb, box, oval, glow, put, lens, person, cam, flat, sky, above, tent, blaze, wash } = S;
  const plain = ({ now, p, B }) => { const v = cam(p, now); west(v, now); lens(v, 1, () => {
    Z.camp(now, { x0: -1000, x1: 60, y: 232, rows: 2, k: 0.7, people: 0.2 }); Z.crowd(now, { x0: -900, x1: 190, y: 240, rows: 4, n: 54, k: 1.25 });
    for (const [w, x, y] of [['woman2', 20, -4], ['man2', 52, 2], ['woman', 86, -4]]) man(w, x, 246 + y, now, { face: 1, nod: -0.04 });
    man('joshua', 334, 244, now, { k: 1.04, face: -1 }); mound(286); man('caleb', 216, 248, now, { face: 1, nod: -0.05 });
    moses(284, 240 , now, { say: p.say, open: p.open, nod: 0.2 * p.tap });
    man('young', 176, 252, now, { face: p.look > 0.25 && p.look < 0.75 ? -1 : 1, nod: p.look > 0.02 && p.look < 0.98 ? 0.16 : 0 });
    carry('kidman', 'son', 128, 258, now, { arm: p.arm, nod: p.wake * 0.12, kn: p.kn * (1 - p.wake) * 1.2 - p.wake * 0.3 });
    for (const [x, y, k] of [[160, 272, 0.5], [206, 268, 0.54], [40, 270, 0.52]]) kid(x, y, now, k, 1, { nod: -0.2 });
  }); };
  /** 一家人走路：父亲带着孩子 */
  const walk = (kind, hills, land) => ({ now, p, B }) => { const v = cam(p, now), arm = p.arm; sky(kind, v, now, { sun: kind === 'dusk' ? [70, 118, 20] : [80, 60, 17], hills }); lens(v, 1, () => { flat(218, land); for (let n = 0; n < 40; n++) { const x = ov((n * 47 - now * 24) / 1880) * 1880 - 740; oval(x, 226 + RN[n] * 90, 24, 2.4, 'rgba(120,74,46,.2)'); if (n % 6 === 0) S.rock(x, 230 + RN[n] * 8, 0.6, '#b98a68', '#96694f'); }
    J.folk(-760, 100, 234, 44, now, { k: 1.15, walk: 1, spread: 24 }); J.folk(300, 1100, 230, 40, now, { k: 0.95, walk: 1, spread: 18 }); man('mother', 146, 250, now, { face: 1, step: now * 4.6 + 2, h1: [15, -56] }); carry('father', 'kid', 210, 256, now, { arm, step: now * 4.4, kn: arm ? 0.2 : 0 }); S.dust(270, now, 0.16); }); past(); };
  const kad = ({ now, p, B }) => { const v = cam(p, now); sky('day', v, now, { sun: [80, 26, 15], hills: null }); north(v); lens(v, 1, () => { ground(224, '#d8b27a'); Z.camp(now, { x0: -900, x1: 150, y: 236, rows: 3, k: 0.8, people: 0.4 });
    if (B.set === 'kadGo') { for (let i = 0; i < 12; i++) { const u = p.go, k = lerp(0.62, 0.26, u), x = lerp(210, 330, u) + (i - 5.5) * 20 * k, y = lerp(250, 226, u); person(['spy1', 'spy2', 'officer', 'brother', 'joshua', 'calebyoung'][i % 6], x + (i % 2) * 4, y + (i % 2) * 5 * k, { k, face: 1, step: u < 0.97 ? now * 5 + i : null }); } moses(120, 256, now, { face: 1 }); for (const [w, x] of [['father', 60], ['mother', 24]]) man(w, x, 254, now, { face: 1 }); person('kid', 88, 260, { k: 0.52, face: 1, h1: [16, -76 + Math.sin(now * 6) * 5], breath: br(now) }); }
    else { const n = p.near; const X = lerp(-20, 96, n); [['man2', 0], ['brother', 34], ['father', 66], ['mother', -34]].forEach(([w, o], i) => man(w, X + o, 252 + (i % 2) * 5, now, { face: 1, step: B.set === 'kadAsk' && n < 0.97 ? now * 5 + i : null, h1: B.set === 'kadAsk' && i < 3 ? [28, -66 + Math.sin(now * 3 + i) * 5] : undefined })); if (B.set === 'kadAsk') Z.crowd(now, { x0: -500, x1: X - 50, y: 250, rows: 3, n: 30, k: 1.6 }); moses(232, 254, now, { face: B.set === 'kad' ? 1 : -1, open: B.set === 'kad' ? p.point : 0 }); }
  }); past(); };
  const tentNight = ({ now, p, B }) => { const v = cam(p, now); room(v, now, 0.9); lens(v, 1, () => {
    poly([[230, 262], [250, 240], [360, 240], [384, 262]], '#7a2f3a'); limb([[236, 258], [378, 258]], '#d9a04a', 1.8); S.jar(214, 238, 0.7);
    H.sleeper(100, 254, 1, now, { hair: '#1f1820', skin: '#b57c55', blanket: '#5a7a94', edge: '#b4cad8' });
    const u = Math.sin(now * 1.1) * 0.5 + 0.5; if (B.set === 'tentB') { oval(63, 238, 1.4, 1, '#2a1a18'); return void 0; }
    person('mother', 196, 254, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.24 + 0.1 * p.pull, nod: 0.3, breath: br(now, 1), h1: [lerp(24, 44 + u * 5, p.pull), lerp(-26, -20, p.pull)] });
    person('father', 330, 254, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.3, nod: 0.24, breath: br(now), h1: [27, -46 + Math.sin(now * 2.4) * 3], h2: [22, -30] }); S.oil(276, 254, 1.4, now, 1); }); past('30,14,40', 0.6); };
  return {
    plain, plainB: plain, plainC: plain, plainD: plain, plainE: plain, plainF: plain, plainG: plain, kad, kadAsk: kad, kadGo: kad, tent: tentNight, tentB: tentNight,
    out: walk('dawn', ['#b98a86', '#a07468'], '#d2a06e'), carried: walk('dusk', ['#7f5a80', '#64456a'], '#a5735a'),
    /** 十一天，十一处营火；more：四十年，火点得到处都是 */
    eleven({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [320, 6, 11], hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { flat(206, '#2b2a50'); Z.mount(now, { x: 10, y: 214, k: 0.36, tone: 'night', cloud: 0.8, light: 0.5 }); poly([[300, 212], [330, 184], [362, 194], [392, 172], [430, 188], [480, 168], [560, 190], [700, 176], [1900, 190], [1900, 212]], '#3f6a62'); poly([[320, 214], [360, 200], [420, 206], [520, 194], [1900, 206], [1900, 216]], '#335850');
      const at = (i) => [44 + i * 25, 222 + Math.sin(i * 0.9) * 5]; for (let i = 0; i < 10; i++) { const [a, b] = at(i), [c, d] = at(i + 1); if (i + 1 < p.n * 11 + 0.5) for (let q = 0; q < 4; q++) oval(lerp(a, c, (q + 0.5) / 4), lerp(b, d, (q + 0.5) / 4), 1.6, 0.9, '#8f86a8'); }
      const spark = (x, y, k, a) => { glow(x, y - 3 * k, 20 * k, 0.7 * a, '255,180,90'); S.fade(a, () => { poly([[x - 3 * k, y], [x, y - (8 + Math.sin(now * 7 + x) * 1.4) * k], [x + 3 * k, y]], '#ffc76a'); poly([[x - 9 * k, y + 2], [x - 5 * k, y - 5 * k], [x - 1 * k, y + 2]], '#5a4a68'); }); };
      for (let i = 0; i < 11; i++) spark(...at(i), 1, cl(p.n * 11 - i)); for (let i = 0; i < 40; i++) { const t = i / 40, a = i * 2.4, x = 200 + Math.cos(a) * (30 + t * 190), y = 262 + Math.sin(a) * (8 + t * 24); spark(x, y, 0.9, 0.9 * cl(p.more * 44 - i)); } }); past('24,14,44', 0.5); },
    horeb({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 24, 15], hills: null }); lens(v, 0.6, () => Z.mount(now, { x: 200, y: 214, k: 1.05, tone: 'day', cloud: 1, light: p.light })); lens(v, 1, () => { flat(222, '#d2aa74'); Z.camp(now, { x0: -900, x1: 1300, y: 256, rows: 4, k: 0.8, people: 0.6, smoke: 0.8 }); above(200, 230, p.light * 0.8, now); Z.crowd(now, { x0: -300, x1: 700, y: 268, rows: 2, n: 40, k: 1.3, bow: 0.1 }); }); past(); },
    stars({ now, p }) { const v = cam(p, now); wash(['#090d28', '#151d48', '#343a6c']); lens(v, 0.5, () => { for (let n = 0; n < 260; n++) { const x = -700 + RN[n] * 1800, y = -260 + RN[(n + 200) % 600] * 460, r = 0.7 + RN[(n + 90) % 600] * 1.7; oval(x, y, r, r, `rgba(244,238,255,${0.5 + 0.4 * Math.sin(now * 1.5 + n)})`); } }); lens(v, 1, () => { flat(214, '#23244a'); Z.camp(now, { x0: -900, x1: 1300, y: 262, rows: 6, k: 0.62, lit: 1, people: 0, c: '#3f3a58', d: '#2f2b48' }); }); past('16,10,40', 0.5); },
    /** 大人的腿中间 */
    queue({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [80, 30, 15], hills: ['#b5a08c', '#a58d78'] }); lens(v, 1, () => { ground(222, '#d2aa74'); Z.camp(now, { x0: -900, x1: 200, y: 234, rows: 2, k: 0.9, people: 0.3 }); tent(400, 240, 1.2); J.folk(-600, 20, 236, 24, now, { k: 1.9, spread: 10 }); S.rock(330, 250, 1.1); person('mosesold', 326, 252, { face: -1, sit: 1, seat: 24, lean: 0.12, nod: 0.2, breath: br(now), h1: [24, -44] });
      man('woman2', 40, 248, now, { face: 1 }); man('man2', 246, 250, now, { face: 1, h1: [28, -62 + Math.sin(now * 3) * 4] }); man('brother', 206, 256, now, { face: -1, lean: 0.1, h1: [30, -70 + Math.sin(now * 4) * 5] }); man('rich', 112, 256, now, { face: 1, lean: 0.1, h1: [30, -60 + Math.cos(now * 4) * 5], h2: [22, -40] }); S.sheep(160, 262, 1.1, now, '#f2ead9', 1); limb([[168, 246], [186, 214]], '#8a5a34', 1.6);
      person('kid', 78 + Math.sin(now * 0.9) * 5, 266, { k: 0.52, face: 1, sit: 0.4, seat: 26, lean: 0.5, nod: -0.3, step: now * 4, h1: [22, -30] }); }); past(); },
    queueN({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#5f486c', '#4c3a5c'] }); lens(v, 1, () => { ground(222, '#7a5358'); J.folk(-700, 210, 246, 40, now, { k: 1.9, time: 'dusk', spread: 12 }); tent(410, 240, 1.2, 0.5); S.rock(312, 252, 1.1, '#7d6058', '#644a48'); man('man2', 226, 252, now, { face: 1, h1: [28, -66 + Math.sin(now * 3) * 5] }); man('woman2', 192, 250, now, { face: 1, h1: [26, -60 + Math.cos(now * 2.6) * 5] }); person('mosesold', 308, 252, { face: -1, sit: 1, seat: 24, lean: 0.34, nod: 0.46, breath: br(now), h1: [20, -58], h2: [16, -56] }); S.oil(352, 254, 1.3, now); }); past('40,16,44', 0.5); },
    heads({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [320, 26, 15], hills: ['#b5a08c', '#a58d78'] }); lens(v, 1, () => { ground(222, '#d2aa74'); Z.camp(now, { x0: -900, x1: 1300, y: 234, rows: 2, k: 0.8, people: 0.2 }); Z.crowd(now, { x0: -600, x1: 380, y: 244, rows: 3, n: 50, k: 1.5 }); ['l2', 'reuben', 'judah', 'man2', 'l3'].forEach((w, i) => man(w, 60 + i * 42, 256 + (i % 2) * 4, now, { face: 1, step: null })); moses(312, 254, now, { say: 1 }); }); past(); },
    judge({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [60, 70, 17], hills: ['#a87f92', '#8a6478'] }); lens(v, 1, () => { ground(222, '#c89a72'); tent(-60, 238, 1); tent(470, 238, 1.1); S.rock(204, 252, 1.2); person('judah', 200, 252, { face: -1, sit: 1, seat: 24, nod: 0.12, lean: 0.16, breath: br(now), h1: [22, -40] }); man('alien', 112, 256, now, { face: 1, nod: 0.24, lean: 0.1, h1: [24, -52 + Math.sin(now * 2) * 3] }); man('rich', 292, 254, now, { face: -1, nod: -0.1, h1: [16, -46] }); man('servant', 326, 252, now, { face: -1 }); }); past(); },
    /** 又大又可怕的旷野：人像一串蚂蚁 */
    wild({ s, now, p }) { const v = cam(p, now); wash(['#c98a5a', '#e2b07a', '#f3d9a4'], -140, 220); lens(v, 0.15, () => { glow(280, 10, 170, 0.8, '255,244,210'); oval(280, 10, 20, 20, '#fff6da'); }); lens(v, 0.4, () => { poly([[-1500, 400], [-1500, 150], [-200, 120], [-120, 40], [-20, 36], [0, 150], [70, 166], [100, 60], [190, 52], [214, 168], [330, 172], [360, 84], [470, 78], [500, 170], [1900, 150], [1900, 400]], '#bd7c56'); for (const [a, b] of [[-20, 36], [190, 52], [470, 78]]) poly([[a, b], [a + 22, b + 118], [a - 30, b + 116]], '#9c6047'); }); lens(v, 0.7, () => { S.ridge(210, 20, '#cf9560', 0.012, 2); }); lens(v, 1, () => { S.ridge(236, 18, '#dcab72', 0.014, 5); const X = -240 + s * 7; J.folk(X, X + 560, 232, 70, now, { k: 0.5, walk: 1, spread: 6 }); S.ridge(278, 22, '#c98f5c', 0.011, 1); for (let n = 0; n < 6; n++) limb([[-60 + n * 90, 262 + (n % 2) * 8], [-20 + n * 90, 256 + (n % 2) * 8], [20 + n * 90, 264 + (n % 2) * 8]], 'rgba(120,70,40,.28)', 2); S.dust(236, now * 2, 0.22); }); past(); },
    /** 夜里的火柱，天亮以后的云柱 */
    fire({ now, p }) { const v = cam(p, now), d = cl(p.day * 1.6 - 0.5); sky('night', v, now, { sun: null, hills: ['#2c3160', '#232650'] }); if (d > 0.01) S.fade(d, () => sky('dawn', v, now, { sun: null, hills: ['#b98a86', '#a07468'] })); lens(v, 1, () => { flat(220, d > 0.5 ? '#c89a72' : '#34305a'); const x = 296; glow(x, 120, 190, 0.8 * (1 - d) + 0.3, d > 0.5 ? '255,244,220' : '255,150,70'); for (let n = 0; n < 18; n++) { const y = 208 - n * 19, r = 15 + RN[n + 9] * 9 + n * 0.7, X = x + Math.sin(now * (1 - d * 0.6) * 1.6 + n * 1.1) * 5; oval(X, y, r, r * 0.95, d > 0.5 ? (n % 2 ? '#f5efe2' : '#e3dccf') : ['#e8602c', '#f59a3a', '#f7b85a'][n % 3]); if (d <= 0.5) oval(X, y, r * 0.5, r * 0.7, '#ffe19a'); }
      Z.camp(now, { x0: -800, x1: 230, y: 246, rows: 3, k: 0.9, lit: 1 - d, people: d }); carry('father', 'kid', 176, 260, now, { arm: 0 }); man('mother', 138, 258, now, { face: 1 }); }); past('50,24,34', 0.45); },
    heard({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { flat(214, '#2b2a50'); Z.camp(now, { x0: -900, x1: 1300, y: 240, rows: 4, k: 0.8, lit: 0.15, people: 0, c: '#3f3a58', d: '#2f2b48' }); tent(200, 254, 1, 0.9, '#4a4058', '#3a3248'); above(210, 236, p.light, now, '255,196,140'); }); past('24,12,40', 0.5); },
    lift({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [60, 100, 18], hills: null }); north(v, 46, '#8a86a8', '#75719a'); lens(v, 1, () => { ground(224, '#c89a72'); Z.camp(now, { x0: 60, x1: 1200, y: 236, rows: 2, k: 0.8 }); Z.crowd(now, { x0: -600, x1: 120, y: 250, rows: 4, n: 34, k: 1.8, arms: 1 }); const u = p.up, y = lerp(-46, -92, u); man('brother2', 104, 254, now, { face: 1, h1: [24, -92] }); man('mother', 138, 256, now, { face: 1, nod: 0.36, h1: [12, -84], h2: [9, -82] }); person('father', 180, 258, { face: 1, breath: br(now), nod: -0.16 * u, h2: [21, y - 0] }); person('kid', 206, 258 + y + 12, { k: 0.54, face: 1, sit: 0.5, seat: 24, breath: br(now), h1: [14, -40] }); limb([[184, 178], [194, 172 + y * 0.2 + 12], [203, 258 + y - 14]], '#7a5478', 8.5); oval(204, 258 + y - 16, 4, 4, '#a56b45'); moses(268, 256, now, { face: -1, nod: 0.1 }); }); past(); },
    /** 第二天早上：扎腰带，摩西拦在路口，人从旁边走过去 */
    arms({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [40, 90, 18], hills: null }); north(v, 56, '#7f8fb4', '#6a7aa4'); lens(v, 1, () => { ground(224, '#c89a72'); Z.camp(now, { x0: -900, x1: 60, y: 236, rows: 2, k: 0.9 }); const g0 = p.pass; if (g0 > 0.02) for (let i = 0; i < 26; i++) { const u = cl(g0 * 1.5 - i * 0.02), x = lerp(150, 330, u) + (i % 9) * 7, y = lerp(238, 214, u); S.soldier(x, y - (i % 3) * 3, lerp(1.5, 0.8, u), ['#7a5478', '#8f7350', '#5f7a86'][i % 3], '#2f211c'); }
      const st = g0 > 0.02 && g0 < 0.97; [['spy1', 34], ['spy2', 84], ['father', 134]].forEach(([w, x0], i) => { const x = x0 + g0 * 84; man(w, x, 258 - g0 * 8 + (i % 2) * 5, now, { face: 1, step: st ? now * 5 + i : null, nod: g0 < 0.1 && p.stop < 0.5 ? 0.3 : 0, h1: p.stop < 0.5 && g0 < 0.1 ? [12 + Math.sin(now * 3 + i) * 3, -50] : [15, -54], h2: [10, -50] }); if (p.stop > 0.4 || i === 1) { S.staff(x + 15, 258 - g0 * 8, 104, 0); poly([[x + 11, 154], [x + 15, 140], [x + 19, 154]], '#d3d8da'); } });
      moses(262, 250, now, { face: -1, open: p.stop, nod: g0 * 0.3 }); }); past(); },
    /** 像蜜蜂：两只手护着头跑 */
    bees({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [60, 10, 15], hills: ['#a9b088', '#93a06c'] }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 280], [60, 262], [240, 238], [420, 176], [560, 130], [1900, 60], [1900, 900]], '#b9a468'); poly([[-1500, 900], [-1500, 300], [120, 284], [420, 262], [1900, 230], [1900, 900]], '#cbae74'); for (let i = 0; i < 34; i++) { const u = ov(RN[i] + now * 0.05), x = lerp(520, 300, u) + (i % 6) * 16; S.soldier(x, 236 - (x - 250) * 0.34 + (i % 3) * 5, 1.1, '#6a4a5a', '#2f211c'); }
      for (const [w, x, y, o] of [['brother', 244, 262, 1], ['father', 188, 270, 0], ['spy2', 126, 264, 2]]) man(w, x, y, now, { face: -1, step: now * 9 + o, lean: 0.42, nod: 0.3, h1: [30, -100 + Math.sin(now * 9) * 2], h2: [10, -112] });
      for (let i = 0; i < 90; i++) { const a = now * (3 + RN[i] * 3) + i, x = 196 + (RN[i + 90] - 0.5) * 210 + Math.cos(a) * 16, y = 168 + (RN[i + 180] - 0.5) * 78 + Math.sin(a * 1.3) * 12; oval(x, y, 2.3, 1.5, i % 2 ? '#3a2a1c' : '#d99a2c'); oval(x - 0.6, y - 1.6, 1.6, 0.9, 'rgba(255,255,255,.6)'); } S.dust(276, now * 4, 0.22); }); past(); },
    shoe({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 128, 20], hills: null }); north(v, 46, '#6f5a88', '#5c4a78'); lens(v, 1, () => { ground(222, '#94655a'); Z.camp(now, { x0: -900, x1: 100, y: 234, rows: 2, k: 0.8, lit: 0.3 }); tent(300, 244, 1.2, 0.3); S.rock(214, 256, 0.9, '#8f6a60', '#735049'); person('father', 210, 258, { face: -1, sit: 1, seat: 20, lean: 0.4, nod: 0.5, breath: br(now), h1: [24, -26], h2: [18, -24] }); poly([[176, 259], [194, 259], [195, 256], [186, 255], [178, 256.4]], '#5a3a26'); limb([[182, 256], [186, 251], [190, 256]], '#5a3a26', 1.8); person('kid', 134, 260, { k: 0.56, face: 1, nod: 0.34, breath: br(now, 2) }); man('mother', 268, 258, now, { face: -1, nod: 0.36, h1: [16, -58], h2: [12, -56] }); }); past('50,20,40', 0.45); },
    /** 哭，天上没有回应 */
    weep({ now, p }) { const v = cam(p, now); wash(['#7d8088', '#a19d9c', '#c4b7a8']); lens(v, 0.3, () => { S.ridge(206, 30, '#8f8b90', 0.012, 2); }); lens(v, 1, () => { ground(222, '#b0957a'); Z.camp(now, { x0: -900, x1: 1300, y: 234, rows: 3, k: 0.8 }); Z.crowd(now, { x0: -700, x1: 1100, y: 246, rows: 2, n: 60, k: 1.3, bow: 0.8 }); [['father', 120, 1], ['mother', 164, 1], ['brother2', 214, -1], ['woman', 262, -1], ['man2', 310, -1]].forEach(([w, x, f], i) => person(w, x, 260 + (i % 2) * 5, { face: f, sit: 0.8, seat: 17, lean: 0.5 + 0.05 * Math.sin(now * 1.4 + i), nod: 0.5, breath: br(now, i), h1: [22, -40], h2: [18, -38] })); }); past(); },
    years({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [340, 30, 15], hills: null }); north(v, 58); lens(v, 1, () => { ground(224, '#d8b27a'); Z.camp(now, { x0: -900, x1: 80, y: 236, rows: 2, k: 0.8, people: 0.3 }); for (const [x, k, c] of [[270, 1, '#f2ead9'], [310, 0.9, '#8a7666'], [346, 1, '#f2ead9'], [396, 0.95, '#f2ead9']]) S.sheep(x, 250 + (x % 7), k, now, c, 1, 0.9); man('father', 130, 258, now, { face: -1, nod: 0.3, h1: [15, -50] }); person('kid', 200, 258, { k: 0.8, face: 1, breath: br(now), h1: [18, -52] }); S.staff(217, 260, 84, 1); }); past(); },
    /** 收尾：男人抱着儿子，看对岸 */
    bank({ now, p }) { const v = cam(p, now); west(v, now); lens(v, 1, () => { for (const [x, y, k] of [[20, 246, 1.2], [318, 250, 1], [372, 244, 1.4]]) S.bush(x, y, k, '#7f9a58'); carry('kidman', 'son', 156, 254 - p.up * Math.max(0, Math.sin(now * 1.2)) * 0.6, now, { arm: 1, kn: -0.36, nod: -0.05 }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
