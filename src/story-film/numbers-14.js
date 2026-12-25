// 《民数记》第 14 章，「讲成故事」的写法：只差一步，全营哭了一夜要回埃及；摩西站在中间求情；赦免了，但这一代人进不去；第二天他们硬要上山，太晚了。
// 接第 13 章，还是那个无名的孩子和他父亲。人是平涂的（people.js），上帝只用光和云。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { wildStage } from './numbers-stage.js';
import { EXODUS_FOLK, exodusStage, mix } from './exodus-stage.js';

const MORE = {
  ...EXODUS_FOLK, kidteen: { ...FOLK.child, gown: 0 }, kidman: { ...FOLK.child, hair: '#8a8078', beard: '#8a8078', wrap: '#e6d8b4', band: '#8a5a34' },
  // 迦勒这一年四十岁：衣服和《约书亚记》里一样，头发胡子还是黑的
  calebyoung: { ...FOLK.caleb, hair: '#2f211c', beard: '#2f211c' }, father: { ...FOLK.brother, top: '#7a5478', cloth: '#7a5478', shade: '#5c3e5b', sash: '#e0c890' }, mother: { ...FOLK.woman2, top: '#b07a48', cloth: '#b07a48', shade: '#8c5e35', sash: '#f1ead8', wrap: '#4fa39a', band: '#f0d489' }, kid: FOLK.child,
  scout1: { ...FOLK.brother, gown: 0 }, scout2: { ...FOLK.brother2, gown: 0 }, scout3: { ...FOLK.man2, gown: 0 }, scout4: { ...FOLK.simeon, gown: 0 }, scout5: { ...FOLK.reuben, gown: 0, wrap: '#d8c79a', band: '#55632c' },
};
const TEN = ['scout1', 'scout2', 'scout3', 'scout4', 'scout5'], FOLKS = ['man2', 'woman', 'elder', 'brother2', 'woman2', 'man', 'reuben', 'judah', 'woman', 'brother'], un = (x) => ((x % 1) + 1) % 1;
const parts = (S) => {
  const { poly, limb, box, oval, glow, put, lens, person } = S;
  /** 一大挂葡萄，从 (x, y) 垂下来，k 1 时高约 84；wilt 叶子蔫了 */
  const grapes = (x, y, k = 1, wilt = 0, rot = 0) => put(x, y, k, () => { limb([[-26, -5], [0, 0], [24, -6]], '#7a5232', 5); for (const [u, w, f] of [[-24, -4, -1], [22, -6, 1], [2, -8, 1]]) put(u, w, 1, () => { const c = wilt > 0.5 ? '#8a8448' : '#5f9150', d = wilt > 0.5 ? '#6d6838' : '#477540'; poly([[0, 0], [10, -12], [22, -9], [20, 1], [27, 9], [14, 11], [8, 18], [2, 9]], c); limb([[1, 1], [19, 3]], d, 1.6); }, wilt * 0.9, f); for (let r = 0; r < 9; r++) { const m = [4, 6, 6, 6, 5, 4, 3, 2, 1][r]; for (let n = 0; n < m; n++) { const u = (n - (m - 1) / 2) * 11.4 + (RN[r * 7 + n] - 0.5) * 3, w = 8 + r * 9; oval(u, w, 7, 7, ['#6b3a80', '#5a2f70', '#7d4892'][(r + n) % 3]); oval(u - 2, w - 2.4, 2, 1.7, 'rgba(236,206,250,.75)'); } } }, rot);
  /** 摊在布上的果子：葡萄横放着，旁边石榴、无花果。中点 (x, y) */
  const heap = (x, y, k = 1, wilt = 0) => put(x, y, k, () => { poly([[-62, -2], [-48, -12], [54, -12], [68, 0], [52, 7], [-50, 7]], '#e6d8b4'); limb([[-60, -2], [-50, 6], [52, 6], [66, 0]], '#b8433a', 2); grapes(-30, -18, 0.82, wilt, -1.25); for (const [u, w] of [[46, -9], [34, -5]]) { oval(u, w, 7.4, 7, '#c23f3a'); poly([[u - 3, w - 6], [u - 3, w - 11], [u, w - 8], [u + 3, w - 11], [u + 3, w - 6]], '#a8322c'); } for (const [u, w] of [[52, 0], [43, 2]]) oval(u, w, 5, 5.4, '#5d3f68'); });
  /** 北边那道山（往里看，在天边），h 有多高 */
  const north = (v, h = 46, c = '#7f9dbd', d = '#6785aa') => { lens(v, 0.3, () => S.ridge(206, h, c, 0.012, 2.2)); lens(v, 0.36, () => S.ridge(212, h * 0.5, d, 0.019, 0.6)); };
  /** 一群站着的百姓（大人），x 列表 */
  const people = (xs, y, now, { k = 0.94, face = 1, nod = 0, o = 0, f = () => ({}) } = {}) => xs.forEach((x, i) => person(FOLKS[(i + o) % 10], x, y - (i % 2) * 7, { k: k * (0.94 + RN[i + 7] * 0.1), face, nod, breath: Math.sin(now * 1.3 + i) * 0.5, ...f(i) }));
  const sand = (y, c, d) => { S.flat(y, c); for (let n = 0; n < 34; n++) oval(-500 + RN[n + 3] * 1400, y + 12 + RN[n + 70] * 80, 12 + RN[n + 90] * 14, 2, d); };
  return { grapes, heap, north, people, sand };
};
const CROWD = { cx: 200, cy: 150, z: 0.9, lift: 0, down: 0, cj: 0, tear: 0, point: 0, pick: 0, raise: 0, glory: 0, sad: 0, shout: 0 };
const TENT = { cx: 200, cy: 140, z: 0.8, walk: 1, light: 1, hand: 0, drop: 0, nod: 0 };
const GATE = { cx: 160, cy: 150, z: 1, stop: 0, grab: 0, loose: 0, pass: 0 };
const LEAVE = { cx: 200, cy: 150, z: 0.9, far: 0, last: 0 };
const START = {
  camp: { cx: 200, cy: 180, z: 1.5, cry: 0.1 }, bed: { cx: 200, cy: 170, z: 1.2, up: 0 },
  back: { cx: 200, cy: 150, z: 1 },
  crowd: CROWD, crowd2: { ...CROWD, down: 1, cj: 0, z: 1.1 }, crowdT: { ...CROWD, z: 1.1, sad: 0 },
  egypt: { cx: 160, cy: 150, z: 0.85 },
  tent: { ...TENT, walk: 0 }, tent2: TENT, tent3: { ...TENT, hand: 0.4 }, tent4: { ...TENT, light: 0.8 },
  empty: { cx: 200, cy: 150, z: 0.9, gone: 0 }, nile: { cx: 160, cy: 150, z: 1 }, sinai: { cx: 200, cy: 130, z: 0.75, light: 0 },
  view: { cx: 200, cy: 150, z: 1.5, lookup: 0 }, sleep: { cx: 200, cy: 150, z: 1.4 },
  years: { cx: 60, cy: 160, z: 1.2 }, empties: { cx: 40, cy: 160, z: 1.1, who: 0 }, knee: { cx: 200, cy: 180, z: 1.4, hug: 0 },
  gate: GATE, gate2: { ...GATE, stop: 1, cx: 200 },
  rout: { cx: 200, cy: 150, z: 0.9, up: 0, hit: 0 }, ret: { cx: 200, cy: 150, z: 0.9, come: 0, run: 0 },
  strike: { cx: 200, cy: 150, z: 1, fold: 0 }, leave: LEAVE,
};
export const BEATS = chain(START, [
  ['哭声从一顶帐篷传到', 'camp', 7, { cx: 200, cy: 140, z: 0.72, cry: 1 }],
  ['孩子被吵醒了', 'bed', 7, { cx: 200, cy: 190, z: 1.7, up: 1 }],
  ['派去看迦南地的人回来了', 'back', 7, { cx: 210, cy: 138, z: 0.86 }],
  ['挤到了摩西和亚伦面前', 'crowd', 7, { cx: 210, cy: 136, z: 0.76 }],
  ['巴不得我们早死在埃及地', 'crowd', 6, { cx: 60, cy: 152, z: 1.45, shout: 1 }],
  ['父亲把孩子举起来', 'crowd', 7, { cx: 196, cy: 140, z: 1.7, lift: 1 }],
  ['天天给人做砖', 'egypt', 7, { cx: 170, cy: 150, z: 1.05 }],
  ['我们立一个头领', 'crowd', 6, { cx: 110, cy: 146, z: 1.05, lift: 0, shout: 1 }],
  ['他和亚伦趴下去', 'crowd', 6, { cx: 318, cy: 196, z: 1.8, down: 1, shout: 0.3 }],
  ['嘶的一声', 'crowd2', 6, { cx: 270, cy: 158, z: 2, cj: 1, tear: 1 }],
  ['那地他们也走遍了', 'crowd2', 6, { cx: 220, cy: 146, z: 1.15 }],
  ['迦勒指着地上那挂葡萄', 'crowd2', 7, { cx: 222, cy: 206, z: 2.2, point: 1 }],
  ['捡起一块石头', 'crowd2', 6, { cx: 96, cy: 180, z: 1.7, pick: 1, point: 0 }],
  ['石头举起来了', 'crowd2', 6, { cx: 200, cy: 144, z: 1.05, raise: 1 }],
  ['会幕那边亮了', 'tent', 7, { cx: 250, cy: 120, z: 0.8, light: 1 }],
  ['都停在半空', 'crowd2', 6, { cx: 90, cy: 140, z: 1.5, glory: 1 }],
  ['摩西走到光前面', 'tent2', 7, { cx: 180, cy: 132, z: 0.72 }],
  ['这百姓藐视我要到什么时候', 'tent2', 6, { cx: 230, cy: 150, z: 1.2 }],
  ['从他一个人重新开始', 'empty', 8, { cx: 200, cy: 130, z: 0.75, gone: 1 }],
  ['摩西没有答应', 'tent2', 6, { cx: 164, cy: 166, z: 2.1, nod: -0.05 }],
  ['各族的人会说', 'nile', 7, { cx: 180, cy: 156, z: 1.3 }],
  ['把耶和华自己说过的话', 'sinai', 8, { cx: 190, cy: 120, z: 0.86, light: 1 }],
  ['求你照你的大慈爱', 'tent3', 7, { cx: 200, cy: 158, z: 1.6, hand: 1, nod: -0.2 }],
  ['他说完了，等着', 'tent3', 5, { cx: 170, cy: 124, z: 0.7, hand: 0 }],
  ['摩西闭上了眼睛', 'tent4', 6, { cx: 158, cy: 168, z: 2.4, drop: 1 }],
  ['看见过旷野里的事', 'tent4', 6, { cx: 240, cy: 130, z: 1, drop: 0 }],
  ['只有我的仆人迦勒', 'crowdT', 6, { cx: 280, cy: 156, z: 2, cj: 1, tear: 1, down: 1 }],
  ['摩西抬起头', 'view', 8, { cx: 214, cy: 118, z: 0.85, lookup: 1 }],
  ['二十岁以上发过怨言的人', 'crowdT', 6, { cx: 60, cy: 150, z: 1, cj: 1, tear: 1, down: 1, sad: 0.3 }],
  ['那个孩子趴在父亲肩上', 'sleep', 7, { cx: 206, cy: 152, z: 2.2 }],
  ['孩子们要在旷野里放羊', 'years', 9, { cx: 330, cy: 150, z: 0.95 }],
  ['比他父亲现在还要老', 'years', 7, { cx: 586, cy: 162, z: 1.6 }],
  ['十顶帐篷，门帘垂着', 'empties', 7, { cx: 214, cy: 176, z: 0.64 }],
  ['活着的只剩约书亚和迦勒', 'empties', 6, { cx: 320, cy: 160, z: 1.6, who: 1 }],
  ['这一次，喊声没有了', 'crowdT', 7, { cx: 180, cy: 146, z: 0.95, sad: 1 }],
  ['把孩子抱在膝上', 'knee', 7, { cx: 200, cy: 188, z: 1.9, hug: 1 }],
  ['有人在扎腰带', 'gate', 6, { cx: 60, cy: 158, z: 1.4 }],
  ['昨天叫他们上去', 'gate', 6, { cx: 230, cy: 120, z: 0.72 }],
  ['摩西拦在路口', 'gate', 6, { cx: 236, cy: 152, z: 1.6, stop: 1 }],
  ['孩子拉住父亲的衣角', 'gate', 7, { cx: 142, cy: 186, z: 2.3, grab: 1, loose: 1 }],
  ['他们从摩西身边绕过去', 'gate2', 8, { cx: 80, cy: 140, z: 0.74, pass: 1 }],
  ['住在山上的人冲了下来', 'rout', 8, { cx: 110, cy: 160, z: 0.95, up: 1, hit: 1 }],
  ['孩子站在路口', 'ret', 7, { cx: 170, cy: 144, z: 0.95, come: 0.55 }],
  ['父亲在最后面', 'ret', 7, { cx: 230, cy: 160, z: 1.55, come: 1, run: 1 }],
  ['帐篷都拆了', 'strike', 7, { cx: 200, cy: 146, z: 0.8, fold: 1 }],
  ['孩子趴在父亲肩上，脸朝着后面', 'leave', 9, { cx: 150, cy: 148, z: 1.45, far: 0.7 }],
  ['队伍最后面还有一个人', 'leave', 8, { cx: 330, cy: 134, z: 0.95, far: 1, last: 1 }],
]);

const sets = (K) => {
  const S = bibleStage(K, MORE), Z = sinaiStage(S), H = wildStage(S), X = exodusStage(S, K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, tent, rock, staff } = S, { heap, north, people, sand } = parts(S);
  const SAND = ['#cfa274', 'rgba(120,70,50,.2)'], NSAND = ['#3b3a5e', 'rgba(16,14,40,.3)'], NT = ['#35304f', '#272340'];
  const desk = (v, now, kind, h, back, lit = 0, tents = 1) => { S.sky(kind, v, now, { sun: kind === 'dawn' ? [90, 120, 17] : kind === 'dusk' ? [60, 140, 19] : kind === 'night' ? [90, 10, 12] : [320, 24, 15], hills: null }); const n = kind === 'night', d = kind === 'dusk'; north(v, h, n ? '#2b3568' : d ? '#8a6a92' : kind === 'dawn' ? '#8a86b0' : '#7f9dbd', n ? '#222a58' : d ? '#73567f' : kind === 'dawn' ? '#73709c' : '#6785aa'); lens(v, 0.6, () => { box(-1600, 212, 3600, 900, back); if (tents) Z.camp(now, { y: 228, rows: 2, k: 0.75, people: 0, lit, ...(n ? { c: '#3b3454', d: '#2b2744' } : {}) }); }); };
  /** 趴下去，脸贴着地 */
  const bow = (who, x, y, q, o = {}) => (q < 0.04 ? person(who, x, y, o) : person(who, x, y, { ...o, sit: q, seat: lerp(24, 15, q), legs: q > 0.5 ? 'cross' : 'front', lean: 1.42 * q, nod: 0.42 * q, step: null, h1: [lerp(8, 47, q), lerp(-40, -3, q)], h2: [lerp(4, 43, q), lerp(-40, -3, q)] }));
  /** 父亲抱着孩子：孩子趴在他肩上，脸朝他背后。f 父亲脸朝哪边 */
  const carry = (x, y, now, { f = 1, step = null, nod = 0, asleep = 0, k = 1 } = {}) => put(x, y, k, () => { const b = step === null ? Math.sin(now * 1.2) * 0.6 : -Math.abs(Math.cos(step)) * 1.6; person('father', 0, 0, { step, nod, h1: [20, -58] }); person('kid', 15, -40 + b, { k: 0.58, face: -1, lean: lerp(0.16, 0.3, asleep), nod: asleep * 0.45, h1: [22, -52], h2: [18, -48] }); limb([[3, -76 + b], [9, -57 + b], [26, -60 + b]], '#7a5478', 9); oval(28, -60 + b, 4.4, 4.4, '#a56b45'); }, 0, f);
  const torn = (x, y, f, a) => { if (a < 0.05) return; put(x, y, 1, () => { poly([[-5, -80], [6, -80], [5, -72 + 6 * a], [2, -80 + 26 * a], [-2, -72 + 8 * a]], '#96603c'); limb([[-6, -80], [-2, -71 + 6 * a], [2, -80 + 28 * a], [6, -72], [7, -80]], '#f1e2c0', 1.8); }, 0, f); };
  const crowd = ({ now, p }) => {
    const v = cam(p, now), st = (x, y) => { oval(x, y, 7, 6, '#8a7a70'); oval(x - 2, y - 2, 3, 2, '#b0a090'); }, sh = p.shout * (1 - p.raise), gl = p.glory;
    desk(v, now, 'dawn', 62, '#c0926c'); if (gl) lens(v, 0.8, () => glow(420, 120, 420, 0.7 * gl, '255,240,200'));
    lens(v, 1, () => {
      sand(222, ...SAND); if (gl) glow(330, 190, 300, 0.45 * gl, '255,240,200'); Z.crowd(now, { x0: -460, x1: 70, y: 228, rows: 3, n: 42, k: 1.3, gap: 5, arms: sh > 0.5 ? 1 : 0, bow: p.sad });
      const arm = (i) => { if (p.raise > 0.02 && i % 2 === 0) return { h1: [lerp(10, 14, p.raise), lerp(-42, -112, p.raise)] }; if (sh > 0.05) return { h1: [lerp(8, 20, sh), lerp(-42, -100 + Math.sin(now * 5 + i) * 6, sh * (i % 3 ? 1 : 0.5))] }; return {}; };
      const xs = [54, 24, -8, -40, -72, -106]; people(xs, 238, now, { f: (i) => ({ nod: 0.4 * p.sad, ...arm(i) }) }); if (p.raise > 0.3) xs.forEach((x, i) => { if (i % 2 === 0) { const y = 238 - (i % 2) * 7; st(x + 11, y - 111); } });
      const pk = p.pick * (1 - p.raise); person('scout4', 112, 246, p.raise > 0.02 ? { h1: [lerp(10, 14, p.raise), lerp(-42, -112, p.raise)] } : { lean: 1.1 * pk, nod: 0.2 * pk, h1: pk > 0.02 ? [lerp(8, 40, pk), lerp(-42, -6, pk)] : undefined, ...(pk < 0.02 ? arm(1) : {}) }); if (p.raise > 0.3) st(126, 134); else if (p.pick > 0.02) st(152, 240);
      const L = p.lift; if (p.cj < 0.05 || p.sad > 0.05) { person('mother', 134, 240, { nod: 0.3 * p.sad }); if (L > 0.02) { person('kid', 192, lerp(248, 178, L), { k: 0.6, face: 1, nod: 0.1 }); person('father', 168, 246, { h1: [22, lerp(-44, -92, L)], h2: [18, lerp(-40, -88, L)] }); limb([[186, 246 - lerp(44, 92, L)], [194, 246 - lerp(44, 92, L)]], '#a56b45', 6); } else { person('father', 168, 246, { nod: 0.4 * p.sad, ...(sh > 0.05 ? arm(2) : {}) }); person('kid', 192, 250, { k: 0.6 }); } }
      if (p.sad < 0.05 || p.cj) { if (p.sad < 0.6) heap(226, 256, 0.62, 1); }
      const mv = p.cj > 0.02 && p.cj < 0.98 ? now * 7 : null; if (p.cj > 0.01) { const a = lerp(470, 276, p.cj), b = lerp(510, 306, p.cj), t = p.tear, hh = t > 0.02 && t < 0.98 ? { h1: [10, -72], h2: [2, -72] } : {}; person('joshua', b, 240, { face: -1, step: mv, nod: gl ? 0 : 0.05, ...hh }); torn(b, 240, -1, t); person('calebyoung', a, 246, { face: -1, step: mv, ...hh, ...(p.point > 0.02 ? { h1: [lerp(8, 32, p.point), lerp(-42, -40, p.point)], nod: 0.2 * p.point } : {}) }); torn(a, 246, -1, t); }
      const D = p.down * (1 - (p.sad > 0.05 ? 1 : 0)); if (D > 0.04) { bow('aaron', 404, 238, D, { face: -1 }); bow('mosesold', 366, 250, D, { face: -1 }); } else { person('aaron', 386, 238, { face: -1, nod: 0.2 * p.sad }); person('mosesold', 344, 244, { face: -1, h1: p.sad ? [20, -58] : undefined, nod: 0.15 * p.sad }); staff(326, 244, 98); }
    });
  };
  /** 会幕：一圈细麻布围着，当中大帐幕，上面停着云 */
  const mishkan = (x, y, k, now, light) => {
    glow(x, y - 120 * k, 260 * k, 0.75 * light, '255,238,190'); H.fence(x - 520 * k, x + 1400 * k, y - 4); H.tabernacle(x, y, 0.68 * k, { now, open: 1, lit: 0.35 + 0.65 * light });
    Z.cloudBank(x, y - 172 * k, 200 * k, 70 * k, now, 1, mix('#e9e2d4', '#fff4d2', light), mix('#bdb6b8', '#f3d9a0', light), 9); glow(x, y - 90 * k, 170 * k, 0.6 * light * (0.94 + 0.06 * Math.sin(now * 2)), '255,248,220');
  };
  const meeting = ({ now, p }) => {
    const v = cam(p, now); desk(v, now, 'dawn', 62, '#c0926c'); lens(v, 1, () => { sand(222, ...SAND); mishkan(310, 238, 1, now, p.light); oval(250, 254, 210, 18, `rgba(255,240,196,${0.35 * p.light})`); Z.crowd(now, { x0: -520, x1: -110, y: 240, rows: 3, n: 26, k: 1.35, gap: 7 }); tent(-250, 238, 0.8); tent(-90, 230, 0.55);
      if (p.walk > 0.01) { const x = 140, h = p.hand, d = p.drop; person('mosesold', x, 250, { nod: p.nod + 0.16 * d, lean: 0.07 * d, breath: -3 * d + (1 - d) * 1.5, h1: h > 0.02 ? [lerp(8, 30, h), lerp(-42, -78, h)] : [9, -40], h2: h > 0.02 ? [lerp(4, 26, h), lerp(-42, -72, h)] : undefined, rim: 0.5 * p.light, rimC: '255,238,190' }); limb([[124, 252], [120, 154]], '#8a5a34', 3); }
    }); };
  const gate = ({ now, p }) => {
    const v = cam(p, now); desk(v, now, 'dawn', 40, '#c0926c'); lens(v, 0.8, () => { poly([[280, 240], [360, 150], [430, 96], [520, 20], [620, -30], [1900, -80], [1900, 900], [280, 900]], '#a8806a'); poly([[430, 96], [520, 20], [620, -30], [700, 40], [560, 120], [520, 240], [440, 240]], '#8f6a5a'); });
    lens(v, 1, () => {
      sand(224, ...SAND); poly([[240, 252], [330, 236], [420, 178], [500, 128], [520, 134], [450, 196], [370, 250], [260, 272]], '#e2be8e'); tent(-250, 238, 1.5); H.ark(-96, 240, 0.8, { cover: 0, shine: 0.15 });
      const P = p.pass, go = P > 0.02 && P < 0.98 ? now * 7 : null, ARM = ['scout1', 'scout4', 'scout2', 'scout5', 'scout3', 'brother2', 'man2'];
      const walkTo = (x, y, i) => { const t = cl(P * 1.5 - i * 0.07), a = ramp(t, 0, 0.45), b = ramp(t, 0.4, 1); return [lerp(lerp(x, 300, a), 480 - i * 14, b), lerp(lerp(y, 232, a), 132 + i * 9, b), lerp(1, 0.5, b)]; };
      ARM.forEach((w, i) => { const [x, y, k] = walkTo([96, 62, 28, -4, -36, 46, 10][i], i > 4 ? 252 : 236 - (i % 2) * 6, i); const o = i === 0 && !go ? { h1: [14, -50], h2: [12, -48 + Math.sin(now * 3)] } : i === 1 && !go ? { nod: 0.3, h1: [26, -52], h2: [18 + Math.sin(now * 5) * 7, -56] } : { h1: [15, -56] }; person(w, x, y, { k, step: go, ...o }); if (i === 1 && !go) { limb([[x + 14, y - 54], [x + 46, y - 60]], '#d9dce2', 4); } else if (i) { limb([[x + 15 * k, y - 50 * k], [x + 19 * k, y - 104 * k]], '#8a5a34', 3 * k); poly([[x + 16 * k, y - 104 * k], [x + 20 * k, y - 118 * k], [x + 23 * k, y - 104 * k]], '#d9dce2'); } });
      const [fx, fy, fk] = walkTo(134, 250, 1); person('mother', 104, 254, { a: P > 0.02 ? 1 : 0 }); person('father', fx, fy, { k: fk, face: P < 0.02 && p.grab > 0.05 ? -1 : 1, step: go, lean: P < 0.02 ? 0.24 * p.grab : 0, nod: P < 0.02 ? 0.3 * p.grab : 0, h1: P < 0.02 && p.grab > 0.05 ? [25, -32] : [15, -50] }); if (P < 0.02) limb([[140, 210], [158, 190]], '#d9dce2', 3.6);
      const gb = P < 0.02 ? p.grab : 0; person('kid', lerp(92, 100, gb), 256, { k: 0.6, nod: -0.2, h1: [lerp(10, 24, gb), lerp(-42, -56, gb)], h2: [lerp(4, 20, gb), lerp(-42, -50, gb)] });
      const s2 = p.stop; person('mosesold', 262, 246, { face: P > 0.3 ? 1 : -1, h1: P > 0.3 ? undefined : [lerp(10, 34, s2), lerp(-42, -76, s2)], h2: P > 0.3 ? undefined : [lerp(-6, -28, s2), lerp(-42, -66, s2)], nod: P > 0.3 ? -0.05 : 0 }); staff(P > 0.3 ? 246 : 292, 246, 98);
    });
  };
  return {
    crowd, crowd2: crowd, crowdT: crowd, tent: meeting, tent2: meeting, tent3: meeting, tent4: meeting, gate, gate2: gate,
    camp({ now, p }) { const v = cam(p, now); desk(v, now, 'night', 46, '#2f3058', p.cry * 0.9); lens(v, 1, () => { sand(226, ...NSAND); [[200, 236, 1.1], [330, 238, 1.15], [70, 238, 1.1], [462, 236, 1.1], [-66, 236, 1.1], [600, 238, 1.2], [-210, 238, 1.2]].forEach(([x, y, k], i) => tent(x, y, k, ramp(p.cry, i * 0.12, 0.2 + i * 0.12) * (0.9 + 0.1 * Math.sin(now * 5 + i)), ...NT)); heap(150, 268, 0.7); }); },
    bed({ now, p }) {
      const v = cam(p, now), sob = Math.sin(now * 5) * 1.2, u = p.up; wash(['#1b1730', '#2f2540', '#4a3548']); lens(v, 0.6, () => { for (let n = -9; n < 14; n++) limb([[200, -120], [200 + n * 90, 240]], 'rgba(20,14,34,.45)', 3); }); lens(v, 1, () => { S.flat(232, '#4a3444'); glow(292, 190, 200, 0.55, '255,190,110'); poly([[90, 244], [310, 244], [330, 264], [70, 264]], '#8a4a4a'); limb([[84, 250], [316, 250]], '#d9a860', 2); S.oil(300, 238, 1.3, now);
        person('mother', 118, 250, { sit: 1, seat: 10, legs: 'cross', lean: 0.24, nod: 0.5, breath: sob, h1: [21, -52], h2: [18, -50] }); person('father', 276, 250, { face: -1, sit: 1, seat: 10, legs: 'cross', lean: 0.32, nod: 0.6, breath: -sob, h1: [24, -46], h2: [21, -44] });
        const L = lerp(-1.25, 0, u); put(192, 252, 1, () => person('kid', 0, 0, { k: 0.66, sit: 1, seat: 8, lean: L, nod: u * -0.05 })); poly([[186, 256], [190, 240], [212, 236], [232, 246], [234, 257]], '#5a7f9a'); limb([[190, 242], [212, 238], [230, 247]], '#a9c4d4', 2.4); }); },
    back({ now, p }) { const v = cam(p, now); desk(v, now, 'dusk', 80, '#b07c62'); lens(v, 1, () => { sand(224, '#b3785a', 'rgba(80,40,46,.22)'); people([-70, -36, -4], 238, now, {}); person('father', 40, 244, {}); person('kid', 66, 250, { k: 0.6 }); person('mosesold', 98, 246, {}); staff(114, 246, 98); for (const [i, x] of [[0, 210], [3, 316], [1, 350], [2, 386], [4, 420]]) person(TEN[i], x, 242, { face: -1, step: null, h1: i === 0 ? [30, -80 + Math.sin(now * 3) * 5] : i === 3 ? [18, -106] : undefined, h2: i === 3 ? [8, -106] : undefined }); heap(262, 252, 0.95); }); },
    egypt({ now, p }) { const v = cam(p, now); X.brickyard(v, now, { time: 'noon' }); lens(v, 1, () => { person('slavewoman', -20, 242, { lean: 0.5, nod: 0.2, h1: [34, -14], h2: [28, -14] }); person('slave', 118, 244, { lean: 0.75, nod: 0.2, h1: [42, -8 + Math.sin(now * 2.4) * 4], h2: [36, -8] }); X.mould(168, 246, 1, 1); person('father', 236, 246, { lean: 0.22, step: now * 3.4, h1: [20, -58], h2: [16, -58] }); X.stack(240, 190, 2, 3, 0.62); person('xguard', 350, 240, { face: -1, h1: [20, -64] }); X.rod(330, 176, 50, -0.5); }); },
    empty({ now, p }) { const v = cam(p, now), q = p.gone; desk(v, now, 'dusk', 50, '#b07c62', 0, 0); lens(v, 0.6, () => fade(1 - ramp(q, 0.1, 0.7), () => Z.camp(now, { y: 230, rows: 3, k: 0.85, people: 0.6 }))); lens(v, 1, () => { sand(226, '#b3785a', 'rgba(80,40,46,.22)'); for (let i = 0; i < 5; i++) { const a = 1 - ramp(q, 0.1 + i * 0.1, 0.4 + i * 0.1); fade(a, () => tent([-60, 30, 380, 480, -170][i], 238, 1)); limb([[[-60, 30, 380, 480, -170][i] - 60, 242], [[-60, 30, 380, 480, -170][i] + 60, 242]], `rgba(90,46,46,${0.3 * (1 - a)})`, 4); } tent(268, 240, 1.05); person('mosesold', 176, 246, { face: q > 0.5 ? -1 : 1, nod: 0.1 }); staff(q > 0.5 ? 162 : 190, 246, 98); }); },
    nile({ now, p }) { const v = cam(p, now); X.river(v, now, { time: 'day' }); lens(v, 1, () => { person('official', 168, 244, { h1: [26, -66 + Math.sin(now * 2.6) * 4], lean: 0.1 }); person('xguard', 222, 244, { face: -1, h1: [14, -52], nod: 0.05 }); person('official', 112, 240, { lean: 0.14, h1: [10, -50] }); person('egyptwoman', 272, 246, { face: -1, h1: [12, -82] }); }); },
    sinai({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { hills: ['#b98a86', '#a87878'] }); lens(v, 0.6, () => Z.mount(now, { x: 236, y: 220, tone: 'dawn', cloud: 1, light: p.light })); lens(v, 1, () => { sand(224, '#c08f70', 'rgba(110,60,50,.2)'); rock(40, 246, 1.3); rock(380, 250, 1); S.above(196, 236, 0.8 * p.light, now); person('mosesold', 178, 248, { nod: -0.25, h1: [22, -48], h2: [18, -44], rim: 0.6 * p.light, rimC: '255,238,190' }); Z.tablets(204, 206, 0.85); limb([[190, 203], [214, 204]], '#a26a44', 5); }); },
    view({ now, p }) { const v = cam(p, now); S.sky('day', v, now, { sun: [70, 30, 15], hills: null }); lens(v, 0.4, () => { S.ridge(206, 120, '#8a9fb5', 0.011, 2.4); S.ridge(212, 72, '#7f9a78', 0.016, 0.8); for (let n = 0; n < 24; n++) { const x = -300 + n * 46, y = 182 + (n % 3) * 9; limb([[x, y - 26], [x + 8, y - 12], [x + 4, y + 8]], 'rgba(50,80,80,.28)', 2.4); S.bush(x + 20, y + 14, 0.28, '#55804f'); } }); lens(v, 0.7, () => box(-1600, 214, 3600, 900, '#d2ab78')); lens(v, 1, () => { sand(228, '#cfa274', SAND[1]); person('mosesold', 190, 250, { nod: lerp(0.45, -0.18, p.lookup) }); staff(208, 250, 98); rock(330, 252, 0.8); rock(60, 256, 1.1); }); },
    sleep({ now, p }) { const v = cam(p, now); desk(v, now, 'day', 56, '#c79c6c'); lens(v, 1, () => { sand(224, ...SAND); people([60, 88, 320, 352], 236, now, { nod: 0.1 }); person('mother', 146, 244, { nod: 0.1 }); carry(200, 250, now, { asleep: 1 }); }); },
    /** 四十年：孩子牵着父亲走 → 少年放羊 → 他自己也有了胡子，父亲不在了 */
    years({ now, p }) { const v = cam(p, now); S.sky('noon', v, now, { sun: [330, 20, 15], hills: ['#c09a80', '#ad8468'] }); lens(v, 0.6, () => box(-1600, 212, 3600, 900, '#d8b07a')); lens(v, 1, () => { sand(224, '#d2a56c', SAND[1]); for (let n = 0; n < 34; n++) oval(-60 + n * 20, 264 + (n % 2) * 6, 4.6, 1.8, 'rgba(110,70,44,.3)'); person('father', 46, 246, { step: now * 4, h1: [20, -44] }); person('kid', 82, 248, { k: 0.6, step: now * 5, h1: [-8, -66] }); for (const [x, y] of [[196, 240], [232, 250], [262, 238]]) S.sheep(x, y, 0.95, now, '#f2ead9', 1, 0.6); person('father', 290, 240, { sit: 1, seat: 12, lean: 0.3, nod: 0.3 }); rock(286, 244, 0.5); person('kidteen', 336, 248, { k: 0.86, step: now * 4, h1: [18, -58] }); staff(352, 246, 80, 1); for (const [x, y] of [[470, 240], [502, 252], [532, 238], [660, 250], [694, 240]]) S.sheep(x, y, 1, now, '#f2ead9', 1, x % 3 ? 0.7 : 0); for (const [x, k] of [[430, 0.36], [452, 0.3]]) rock(x, 236, k, '#c9b8a0', '#a8967e'); person('kidman', 590, 250, { k: 1, nod: 0.05, h1: [17, -60] }); staff(607, 250, 100, 1); }); },
    empties({ now, p }) { const v = cam(p, now); desk(v, now, 'dusk', 46, '#a8705a', 0, 0); lens(v, 0.7, () => {  }); lens(v, 1, () => { sand(230, '#a86f56', 'rgba(70,36,44,.25)'); for (let i = 0; i < 5; i++) { const w = Math.sin(now * 0.9 + i) * 1.6; for (const [x, y, k, c, d] of [[10 + i * 116, 234, 0.5, '#6b505a', '#523d48'], [-46 + i * 116, 262, 0.6, '#54404a', '#3d2f3a']]) { tent(x, y, k, 0, c, d); put(x, y, k / 0.95, () => { poly([[-4, 0], [4, -36], [28, -38], [37 + w, 0]], '#7a5c50'); limb([[14, -36], [16 + w, -2]], '#5f463f', 1.8); }); } } S.dust(262, now, 0.14); if (p.who > 0.01) { const m = p.who < 0.98 ? now * 6 : null; person('joshua', lerp(560, 344, p.who), 256, { face: -1, step: m, nod: 0.3 }); person('calebyoung', lerp(530, 300, p.who), 260, { face: -1, step: m, nod: 0.25 }); } }); },
    knee({ now, p }) { const v = cam(p, now), h = p.hug; desk(v, now, 'dusk', 46, '#a8705a', 0.6); lens(v, 1, () => { sand(226, '#a86f56', 'rgba(70,36,44,.25)'); tent(290, 240, 1.4, 0.35); person('mother', 128, 248, { sit: 1, seat: 10, legs: 'cross', nod: 0.35 }); person('father', 190, 252, { sit: 1, seat: 12, legs: 'cross', nod: lerp(0.15, 0.42, h), lean: 0.12, h1: [30, -30], h2: [28, -26] }); person('kid', 210, 240, { k: 0.6, face: -1, sit: 1, seat: 8, legs: 'cross', nod: -0.22, lean: 0.12 * h }); limb([[194, 206], [208, 220], [226, 219]], '#7a5478', 9); oval(228, 219, 4.4, 4.4, '#a56b45'); }); },
    rout({ now, p }) {
      const v = cam(p, now), h = ramp(p.hit, 0.35, 1), slope = (x) => 252 - cl((x - 40) / 380) * 150; S.sky('noon', v, now, { sun: [60, 24, 15], hills: ['#a9a58c', '#94906f'] }); lens(v, 1, () => {
        S.flat(250, '#c99a68'); poly([[-1500, 900], [-1500, 256], [40, 252], [160, 208], [260, 160], [420, 102], [560, 60], [760, 40], [1900, 20], [1900, 900]], '#a8866a'); poly([[420, 102], [560, 60], [760, 40], [1900, 20], [1900, 900], [520, 900], [470, 240]], '#8f7058'); for (let n = 0; n < 14; n++) { const x = 70 + RN[n] * 420; rock(x, slope(x) + 20 + RN[n + 9] * 70, 0.4 + RN[n + 5] * 0.4, '#b8977a', '#937559'); }
        for (let i = 0; i < 26; i++) { const u = ramp(p.up, 0, 0.6), x0 = lerp(-60, 70, RN[i]) + u * (90 + RN[i + 30] * 90), x = x0 - h * (120 + RN[i + 60] * 150), y = slope(x) + 6 + RN[i + 90] * 34, k = 1.5; const run = h > 0.02 && h < 0.98; put(x, y - (run ? Math.abs(Math.sin(now * 9 + i)) * 3 : 0), 1, () => S.soldier(0, 0, k, ['#e2d2aa', '#8a9a8f', '#c9a26a'][i % 3], '#6b4530'), h > 0.1 ? -0.18 : 0); }
        for (let i = 0; i < 34; i++) { const q = ramp(p.hit, 0, 1), x = lerp(430 + RN[i + 100] * 230, 120 + RN[i + 100] * 230, q), y = slope(x) + 2 + RN[i + 140] * 40; S.soldier(x, y - (q > 0.02 && q < 0.98 ? Math.abs(Math.sin(now * 9 + i)) * 3 : 0), 1.55, i % 2 ? '#8c3a34' : '#5a4a7a', '#3a2420'); if (i % 9 === 0) S.banner(x, y, 58, '#8c3a34', now); } for (let n = 0; n < 7; n++) oval(lerp(420, 150, h) + (n - 3) * 44, 216 + (n % 3) * 12, 50, 12, `rgba(236,206,164,${0.32 * cl(p.hit * 2)})`); for (let n = 0; n < 4; n++) if (h > 0.3) limb([[40 + n * 38, 262 + (n % 2) * 14], [66 + n * 38, 258 + (n % 2) * 14]], '#8a5a34', 2.6); }); },
    ret({ now, p }) { const v = cam(p, now); desk(v, now, 'dusk', 70, '#a8705a', 0.4); lens(v, 0.8, () => poly([[330, 250], [420, 160], [520, 70], [640, 20], [1900, -40], [1900, 900], [330, 900]], '#7d5160')); lens(v, 1, () => { sand(226, '#a86f56', 'rgba(70,36,44,.25)'); poly([[180, 262], [330, 238], [430, 190], [520, 120], [540, 126], [470, 206], [370, 258], [200, 290]], '#c99072'); const c = p.come, w = c > 0.02 && c < 0.98 ? now * 4.4 : null; for (const [who, a, b, y] of [['scout3', 210, -40, 240], ['scout1', 250, 6, 244], ['brother2', 340, 60, 236]]) person(who, lerp(a, b, ramp(c, 0, 0.9)), y, { face: -1, step: w, nod: 0.35, lean: 0.14 }); const r = p.run, fx = lerp(470, 288, c), fy = lerp(196, 252, ramp(c, 0, 0.8)); person('father', fx, fy, { k: lerp(0.75, 1, ramp(c, 0, 0.8)), face: -1, step: w, lean: 0.2 + 0.12 * r, nod: 0.25, h1: r > 0.5 ? [30, -44] : undefined, h2: r > 0.5 ? [26, -38] : undefined }); if (c > 0.97) { limb([[fx - 6, fy + 1.4], [fx - 17, fy + 1.4]], '#4a2f24', 3.4); limb([[fx - 9, fy - 1], [fx - 11, fy - 7]], '#4a2f24', 2); } person('kid', lerp(150, 250, r), 256, { k: 0.6, step: r > 0.02 && r < 0.98 ? now * 9 : null, lean: r > 0.02 && r < 0.98 ? 0.2 : 0, h1: r > 0.4 ? [26, -58] : [10, -44], nod: -0.1 }); person('mother', 108, 246, { h1: r < 0.5 ? [16, -82] : undefined }); }); },
    strike({ now, p }) { const v = cam(p, now), f = p.fold; desk(v, now, 'dawn', 62, '#c0926c'); lens(v, 1, () => { sand(224, ...SAND); [[60, 0], [350, 0.25], [-110, 0.1], [510, 0.35]].forEach(([x, d]) => { const t = ramp(f, d, d + 0.6); if (t < 0.97) put(x, 240, 1, () => { K.g.scale(1 + t * 0.12, 1 - t * 0.86); tent(0, 0, 1.15); }); else { poly([[x - 60, 240], [x - 46, 228], [x + 40, 226], [x + 62, 240]], '#4a3a40'); limb([[x - 20, 228], [x - 18, 240]], '#b98d5a', 3); limb([[x + 22, 227], [x + 22, 240]], '#b98d5a', 3); } }); person('man', 140, 244, { face: -1, lean: 0.4 * f, h1: [30, lerp(-60, -24, f)] }); person('woman2', -20, 246, { lean: 0.35, h1: [32, -24] }); person('brother2', 286, 244, { lean: 0.4 * f, h1: [30, lerp(-60, -24, f)] }); S.donkey(206, 250, 1.05, now, { face: -1, load: 1 }); S.donkey(430, 252, 1.05, now, { face: -1, load: 1 }); }); },
    /** 往旷野里走，山在背后越来越小 */
    leave({ now, p }) { const v = cam(p, now), f = p.far; S.sky('day', v, now, { sun: [70, 26, 15], hills: null }); lens(v, 0.3, () => { S.ridge(208, lerp(110, 30, f), mix('#7f9a88', '#8fb0d0', f), 0.012, 2.2); S.ridge(212, lerp(64, 14, f), mix('#6b8a6c', '#7c9fc4', f), 0.019, 0.6); }); lens(v, 0.6, () => { box(-1600, 212, 3600, 900, '#dcb684'); Z.crowd(now, { x0: -700, x1: 250, y: 224, rows: 2, n: 44, k: 0.9 }); }); lens(v, 1, () => { sand(226, ...SAND); const st = now * 4.6; S.donkey(-150, 246, 1.05, now, { face: -1, load: 1, go: 1 }); for (const [w, x, i] of [['elder', -90, 0], ['woman', -54, 1], ['brother', -16, 2], ['man2', 26, 3], ['man', 68, 4]]) person(w, x, 240 - (i % 2) * 5, { face: -1, step: st + i, nod: 0.12, k: 0.96 }); person('mother', 112, 244, { face: -1, step: st + 2 }); carry(158, 250, now, { f: -1, step: st, nod: 0.12 }); for (let n = 0; n < 16; n++) oval(200 + n * 22, 262 + (n % 2) * 6, 4.6, 1.8, 'rgba(110,70,44,.3)'); const c = p.last, x = 356; person('calebyoung', x, 250, { face: c > 0.5 ? 1 : -1, step: c > 0.5 ? null : st, nod: c > 0.5 ? -0.06 : 0 }); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
