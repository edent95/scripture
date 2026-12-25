// 《出埃及记》第 24 章，「讲成故事」的写法：百姓答应得很快，血立了约；七十个人看见了，又吃又喝；摩西一个人走进云里，山下的人开始数日子。
// 山在右边和高处，营地在左边和低处。演员与布景在 bible-stage.js、sinai-stage.js；p 里的 cx、cy、z 是镜头。上帝不画，只有光、云、火。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { SINAI, sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const SPEAK = { cx: 200, cy: 150, z: 1, come: 0, tell: 0, arms: 0 };
const ALTAR = { cx: 200, cy: 150, z: 1, carry: 0, n: 0, day: 0, fire: 0, folk: 0, basin: 0, read: 0, arms: 0, throw: 0, look: 0 };
const BLUE = { cx: 170, cy: 160, z: 1.2, blue: 0, bow: 0, sit: 0, eat: 0 };
const LEDGE = { cx: 200, cy: 150, z: 1.1, call: 0, up: 0, tell: 0, point: 0, nod: 0 };
const EDGE = { cx: 190, cy: 150, z: 1, day: 0, fire: 0, call: 0, go: 0 };
const START = {
  foot: { cx: 200, cy: 118, z: 0.72, near: 0 }, footLine: { cx: 200, cy: 160, z: 1, near: 1 },
  cloud: { cx: 200, cy: 130, z: 1, bend: 0 },
  plan: { cx: 200, cy: 170, z: 0.95, u: 0.06, bow: 0, solo: 0 }, planUp: { cx: 200, cy: 170, z: 1.2, u: 0.34, bow: 1, solo: 0 },
  down: { cx: 230, cy: 110, z: 1.8, u: 0.72 },
  speak: SPEAK, answer: { ...SPEAK, come: 1, z: 1.3 },
  tent: { cx: 200, cy: 150, z: 1.1 },
  altar: ALTAR, vow: { ...ALTAR, n: 12, day: 1, fire: 1, folk: 1 },
  cross: { cx: 180, cy: 160, z: 1, w: 0 }, climb: { cx: 200, cy: 160, z: 0.9, u: 0.55 },
  blue: BLUE,
  ledge: LEDGE, ledgeUp: { ...LEDGE, up: 1 }, gift: { cx: 200, cy: 130, z: 1 },
  leave: { cx: 200, cy: 150, z: 1.2, u: 0.42 },
  edge: EDGE, edgeIn: { ...EDGE, day: 7, call: 1, z: 1.2 },
  below: { cx: 200, cy: 130, z: 0.9, hide: 0 },
  count: { cx: 200, cy: 150, z: 1.2 }, inside: { cx: 200, cy: 120, z: 1.3 }, last: { cx: 150, cy: 170, z: 1.5, out: 0 },
};
export const BEATS = chain(START, [
  ['山还在冒烟。百姓站得远远的', 'foot', 7, { z: 0.98, cy: 132 }],
  ['摩西一个人在浓云里', 'cloud', 7, { cx: 178, cy: 156, z: 1.6 }],
  ['这回要带着人', 'plan', 8, { u: 0.34, cx: 196, cy: 178, z: 1.25 }],
  ['到了半路，他们就得停下', 'plan', 6, { bow: 1, cx: 220, cy: 188, z: 1.8 }],
  ['只有摩西一个人可以走近', 'planUp', 7, { solo: 1, cx: 206, cy: 112, z: 1.45 }],
  ['别的百姓，连山也不能上', 'footLine', 6, { cx: 190, cy: 192, z: 1.7 }],
  ['嘴里把听到的话又念了一遍', 'down', 8, { u: 0.1, cx: 190, cy: 176, z: 1.05 }],
  ['他在营地前面站定', 'speak', 7, { come: 1, cx: 214, cy: 146, z: 0.92 }],
  ['摩西从头讲起', 'speak', 7, { tell: 1, cx: 142, cy: 152, z: 2 }],
  ['他讲完了。全体百姓', 'speak', 6, { tell: 0, arms: 1, cx: 292, cy: 158, z: 1.45 }],
  ['那么多人，一个声音', 'speak', 6, { arms: 1, cx: 250, cy: 128, z: 0.72 }],
  ['摩西听着。这些人一路上', 'speak', 6, { arms: 0, cx: 124, cy: 146, z: 2.3 }],
  ['他帐篷里的灯一直亮着', 'tent', 7, { cx: 196, cy: 172, z: 1.5 }],
  ['写下来，就可以再念一遍', 'tent', 5, { cx: 214, cy: 204, z: 2.9 }],
  ['他就到山脚下搬石头', 'altar', 7, { carry: 1, cx: 150, cy: 176, z: 1.55 }],
  ['他立起十二根石柱', 'altar', 8, { n: 12, day: 0.35, cx: 196, cy: 158, z: 1 }],
  ['太阳出来了。十二道影子', 'altar', 6, { day: 1, cx: 214, cy: 184, z: 1.35 }],
  ['年轻人牵来公牛', 'altar', 7, { fire: 1, cx: 130, cy: 134, z: 0.95 }],
  ['摩西把祭牲的血分成两半', 'vow', 7, { basin: 1, cx: 158, cy: 204, z: 2.1 }],
  ['他打开写好的那一卷', 'vow', 7, { read: 1, cx: 220, cy: 156, z: 1.25 }],
  ['他念得很慢', 'vow', 5, { read: 1, cx: 206, cy: 176, z: 2.3 }],
  ['百姓又回答了', 'vow', 6, { read: 0.6, arms: 1, cx: 292, cy: 156, z: 1.25 }],
  ['摩西端起盆', 'vow', 7, { read: 0, arms: 0, throw: 1, cx: 234, cy: 152, z: 1.7 }],
  ['前排的人，衣服上', 'vow', 6, { look: 1, throw: 0, cx: 296, cy: 178, z: 2.3 }],
  ['坛上一半，人身上一半', 'vow', 6, { cx: 200, cy: 130, z: 0.78 }],
  ['然后，他们上山了', 'climb', 8, { u: 0.8, cx: 206, cy: 142, z: 1.1 }],
  ['不久以前，山脚下还划着界线', 'cross', 8, { w: 1, cx: 206, cy: 184, z: 1.6 }],
  ['踩在碎石上', 'cross', 5, { w: 1.3, cx: 352, cy: 158, z: 2 }],
  ['前面的人忽然停住', 'blue', 6, { blue: 0.12, cx: 176, cy: 164, z: 1.6 }],
  ['他们看见了以色列的上帝', 'blue', 7, { blue: 1, cx: 240, cy: 122, z: 0.86 }],
  ['经文没有说上帝是什么样子', 'blue', 8, { cx: 336, cy: 196, z: 1.9 }],
  ['长老们伏在地上', 'blue', 6, { bow: 1, cx: 140, cy: 186, z: 1.7 }],
  ['什么事也没有发生', 'blue', 6, { bow: 1, cx: 220, cy: 130, z: 0.84 }],
  ['有人抬起了头', 'blue', 7, { sit: 1, eat: 0.5, cx: 132, cy: 186, z: 1.9 }],
  ['就在那片蓝色的前面', 'blue', 7, { eat: 1, cx: 224, cy: 156, z: 1.12 }],
  ['后来，上帝又叫摩西', 'ledge', 7, { call: 1, cx: 220, cy: 156, z: 1.45 }],
  ['上帝要把石版交给他', 'gift', 7, { cx: 200, cy: 118, z: 1.9 }],
  ['留多久，上帝没有说', 'ledgeUp', 5, { cx: 236, cy: 172, z: 2.3 }],
  ['约书亚也站了起来', 'ledgeUp', 6, { cx: 272, cy: 160, z: 1.7 }],
  ['摩西对长老们说', 'ledgeUp', 6, { tell: 1, cx: 140, cy: 172, z: 1.35 }],
  ['他指了指哥哥', 'ledgeUp', 6, { tell: 0.4, point: 1, cx: 188, cy: 152, z: 1.75 }],
  ['亚伦点了点头', 'ledgeUp', 6, { point: 0, nod: 1, cx: 172, cy: 172, z: 2.4 }],
  ['两个人往上走', 'leave', 8, { u: 0.92, cx: 222, cy: 132, z: 1.25 }],
  ['摩西停在云的外面', 'edge', 7, { day: 2, cx: 200, cy: 146, z: 1.1 }],
  ['约书亚生了一小堆火', 'edge', 7, { day: 3.5, fire: 1, cx: 176, cy: 176, z: 1.7 }],
  ['还要等多久', 'edge', 6, { day: 5.5, cx: 204, cy: 198, z: 2.5 }],
  ['到了第七天', 'edge', 7, { day: 7, call: 1, cx: 246, cy: 138, z: 1.15 }],
  ['从山下看，是另一个样子', 'below', 7, { cx: 200, cy: 112, z: 1.05 }],
  ['摩西就朝那里面走去', 'edgeIn', 8, { day: 7, call: 1, go: 0.62, cx: 262, cy: 156, z: 1.6 }],
  ['云合上了', 'edgeIn', 5, { go: 1, cx: 214, cy: 146, z: 1 }],
  ['那个父亲也在看', 'below', 6, { hide: 1, cx: 206, cy: 186, z: 1.9 }],
  ['山下的人开始数日子', 'count', 9, { cx: 200, cy: 122, z: 0.95 }],
  ['摩西在山上四十天四十夜', 'inside', 7, { cx: 200, cy: 134, z: 0.9 }],
  ['有人走出帐篷，又看了一眼', 'last', 8, { out: 1, cx: 200, cy: 134, z: 0.98 }],
]);

const F = FOLK, dye = (b, c, d, e, w = {}) => ({ ...b, cloth: c, top: c, shade: d, sash: e, ...w }), MORE = {
  nadab: dye({ ...F.brother, skin: '#a26a44', hair: '#2a1c1a', beard: '#2a1c1a' }, '#8f5f3a', '#6f482b', '#b8433a'), abihu: dye({ ...F.brother2, hair: '#6a3a22', beard: '#6a3a22' }, '#7f9f8a', '#61806c', '#e0b860'),
  hur: { ...FOLK.man, top: '#5f6f9a', cloth: '#5f6f9a', shade: '#475378', sash: '#e0b060', beard: '#8a7a6a', hair: '#8a7a6a', wrap: '#d9cdb0', band: '#475378' },
  elder2: dye(F.elder, '#7f8fa0', '#627284', '#5a4636', { wrap: '#dfe0da', band: '#627284' }), elder3: dye(F.elder, '#a8785a', '#875c42', '#e0c07a', { wrap: '#ecd9b8', band: '#875c42' }),
  youth: dye(F.servant, '#b7c08a', '#939c68', '#7a5a3a'), youth2: dye(F.servant, '#d0a878', '#ac8656', '#4f6f7f'),
};
const OLD = ['elder', 'elder2', 'elder3'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, altar, rock, oil, blaze, staff } = S;
  /** 伏在地上。b 0 站着 → 1 伏着；up 0 伏着 → 1 盘腿坐直 */
  const bowing = (who, x, y, b, up = 0, o = {}) => { const q = cl(b), u = cl(up); if (q < 0.04) return person(who, x, y, o); person(who, x, y, { ...o, sit: q, seat: lerp(24, 13, q), legs: q > 0.5 ? 'cross' : 'front', lean: lerp(1.42 * q, 0.08, u), nod: lerp(0.42 * q, 0.06, u), h1: u > 0.5 && o.h1 ? o.h1 : [lerp(lerp(8, 47, q), 18, u), lerp(lerp(-40, -3, q), -22, u)], h2: [lerp(lerp(4, 43, q), 12, u), lerp(lerp(-40, -3, q), -20, u)] }); };
  /** 公牛，头朝右 */
  const ox = (x, y, k, now, face = 1, c = '#8a5a3e', d = '#6b4430') => put(x, y, k, () => { for (const [u, q] of [[-22, d], [16, d], [-16, c], [22, c]]) { limb([[u, -26], [u, -3]], q, 7); limb([[u, -1], [u + 2, -1]], '#3a2a26', 5); } oval(0, -38, 31, 15, c); oval(18, -44, 14, 13, c); limb([[-30, -42], [-36, -20 + Math.sin(now * 2) * 2]], d, 2.6); const hy = Math.sin(now * 0.9) * 1.4; oval(38, -42 + hy, 11, 8, c, 0.35); oval(45, -38 + hy, 6, 5, d, 0.35); limb([[32, -49 + hy], [30, -60 + hy], [36, -64 + hy]], '#efe3c8', 3); limb([[38, -49 + hy], [43, -58 + hy], [50, -59 + hy]], '#efe3c8', 3); limb([[28, -46 + hy], [22, -43 + hy]], d, 4); }, 0, face);
  /** 展开的书卷，中间在 (x, y)；上面只有几道墨痕，不是字 */
  const scroll = (x, y, k, rot = 0) => put(x, y, k, () => { box(-17, -10, 34, 20, '#f0e2c0', 1); for (let n = 0; n < 4; n++) limb([[-12, -6 + n * 4], [n % 2 ? 6 : 11, -6 + n * 4]], '#9a7f5a', 1.1); for (const u of [-18, 18]) { box(u - 3, -13, 6, 26, '#d8c08c', 3); limb([[u, -15], [u, 15]], '#8a5a34', 1.8); } }, rot);
  const basin = (x, y, k = 1) => put(x, y, k, () => { poly([[-15, -11], [15, -11], [9, 0], [-9, 0]], '#b87a44'); oval(0, -11, 15, 3.6, '#e2ac6c'); oval(0, -10.6, 12, 2.4, '#6b4430'); });
  const loaf = (x, y, k = 1) => { oval(x, y, 9 * k, 3.8 * k, '#c98f4a'); oval(x, y - 1.2 * k, 7.4 * k, 2.6 * k, '#e8bd78'); };
  const pillar = (x, y, k, i, day) => { const sh = 80 * day; if (day > 0.02) poly([[x - 6 * k, y], [x + 7 * k, y], [x + sh * k + 10, y + 34 * day * k + 3], [x + sh * k - 4, y + 34 * day * k + 3]], `rgba(70,40,60,${0.3 * day})`); const h = 46 + RN[i + 70] * 12; put(x, y, k, () => { poly([[-9, 0], [-8, -h + 7], [-3, -h], [5, -h + 2], [9, -h + 10], [10, 0]], day > 0.6 ? '#d3b792' : '#a88c84'); poly([[2, 0], [3, -h + 5], [5, -h + 2], [9, -h + 10], [10, 0]], day > 0.6 ? '#a88a6c' : '#7f6470'); }); };
  const bag = (x, y, f) => { limb([[x - f * 5, y - 84], [x + f * 9, y - 56]], '#7a5236', 2.4); oval(x + f * 11, y - 50, 8, 11, '#8a5a3c', -0.3 * f); limb([[x + f * 9, y - 61], [x + f * 7, y - 66]], '#5a3a28', 4); };
  const shine = (x, y, a, now) => S.above(x, y, a, now);
  /** 山脚：整座山 + 地 */
  const base = (v, now, tone, skyName, o = {}, sun = null) => { const C = SINAI[tone]; sky(skyName, v, now, { sun, hills: [C.shade, C.face], y: 206 }); if (o.flash) Z.flashSky(now, o.flash); lens(v, 0.6, () => Z.mount(now, { x: 200, y: 216, tone, ...o })); return C; };
  /** 前面一排人，脸朝 face；fn 给每个人的姿势 */
  const row = (list, y, fn) => list.forEach(([w, x, k = 1], i) => person(w, x, y + (i % 3) * 3, { k, ...fn(i, x) }));

  const foot = ({ now, p }) => {
    const v = cam(p, now), C = base(v, now, 'storm', 'storm', { cloud: 1, smoke: 1, fire: 0.8, flash: 0.5 });
    lens(v, 1, () => { flat(222, C.ground); poly([[-1600, 226], [2000, 226], [2000, 234], [-1600, 234]], C.edge); Z.bounds(now, { x0: -500, x1: 900, y: 236 }); Z.crowd(now, p.near > 0.5 ? { x0: -500, x1: 900, y: 256, rows: 2, n: 46, k: 2, tremble: 0.6 } : { x0: -420, x1: 820, y: 292, rows: 3, n: 62, k: 1.35, tremble: 0.6 }); if (p.near > 0.5) row([['man', 116], ['woman', 158, 0.95], ['child', 190, 0.6], ['man2', 236], ['woman2', 272, 0.95]], 270, (i) => ({ nod: -0.1 + 0.03 * i, face: i > 2 ? -1 : 1, lean: -0.08 })); });
  };
  const plan = ({ now, p }) => {
    const v = cam(p, now); Z.trail(v, now, { tone: 'dusk', cloud: 1, light: 0.9 });
    lens(v, 1, () => { const who = ['aaron', 'nadab', 'abihu', ...Array.from({ length: 9 }, (_, i) => OLD[i % 3])], m = p.solo > 0.02 ? p.u + 0.05 + p.solo * 0.44 : p.u + 0.05;
      for (let i = who.length - 1; i >= 0; i--) { const u = p.u - i * 0.024; if (u < 0) continue; const a = Z.trailAt(u); bowing(who[i], a.x, a.y, p.bow, 0, { k: a.k * 0.62, face: a.face, step: p.bow < 0.05 && p.u < 0.33 ? now * 6 + i : null }); }
      const a = Z.trailAt(m); person('mosesold', a.x, a.y, { k: a.k * 0.72, face: a.face, step: (p.solo > 0.03 && p.solo < 0.97) || p.u < 0.33 ? now * 6 : null, nod: -0.1 }); });
  };
  const speak = ({ now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [330, 22, 17], hills: ['#b99a86', '#a8846c'], y: 206 }); lens(v, 0.6, () => Z.mount(now, { x: -10, y: 214, k: 0.72, tone: 'day', cloud: 1, smoke: 0.4 }));
    lens(v, 1, () => {
      flat(218, SINAI.day.ground); Z.camp(now, { x0: 170, x1: 1300, y: 236, rows: 3, k: 0.95, people: 0.4, smoke: 1 }); const c = p.come;
      Z.crowd(now, { x0: lerp(330, 236, c), x1: 1200, y: 262, rows: 4, n: 40, k: 2, arms: p.arms, gap: 7 });
      rock(114, 264, 1.35, '#a88468', '#8a6852'); person('mosesold', 112, 240, { lean: 0.05 + 0.05 * Math.sin(now * 1.2) * p.tell, h1: p.tell > 0.5 ? [30, -68 + Math.sin(now * 2) * 6] : [13, -44], h2: p.tell > 0.5 ? [20, -48] : undefined, nod: p.arms > 0.4 ? 0.02 : 0.08 });
      row([['man', 222], ['woman', 262, 0.95], ['child', 290, 0.6], ['elder2', 322], ['man2', 364], ['woman2', 402, 0.95], ['youth', 442]], 268, (i, x) => ({ face: -1, step: c > 0.03 && c < 0.96 ? now * 6 + i : null, nod: -0.06, h1: p.arms > 0.4 && i !== 2 ? [lerp(12, 27, p.arms), lerp(-40, -98, p.arms) + Math.sin(now * 4 + i) * 2] : undefined }));
    });
  };
  const altarSet = ({ now, p }) => {
    const v = cam(p, now), d = p.day; sky(d > 0.55 ? 'day' : 'dawn', v, now, { sun: [-10, lerp(190, 84, d), 18], hills: ['#a07a86', '#8c6470'], y: 206 }); const tone = d > 0.55 ? 'day' : 'dawn';
    lens(v, 0.6, () => Z.mount(now, { x: 262, y: 214, k: 0.86, tone, cloud: 1, smoke: 0.3 }));
    lens(v, 1, () => {
      flat(220, SINAI[tone].ground); if (p.folk > 0.5) Z.camp(now, { x0: 420, x1: 1400, y: 232, rows: 2, k: 0.8, people: 0.3 });
      for (let i = 0; i < 12; i++) { const q = cl(p.n - i); if (q > 0.01) pillar(-46 + i * 38, 232 + (1 - q) * 4, 0.95 * q, i, d * q); }
      const ck = p.carry < 0.5 && p.n < 0.5 ? 0.55 : 1; altar(70, 252, 1.25 * ck + 0.1, now, p.fire * 32); if (p.fire > 0.05) for (let n = 0; n < 9; n++) { const u = (((n / 9 + now * 0.07) % 1) + 1) % 1; oval(70 + u * 74 + Math.sin(u * 6 + n) * 8, 196 - u * 190, 9 + u * 22, 7 + u * 15, `rgba(240,232,226,${0.34 * p.fire * Math.sin(Math.PI * u)})`); }
      if (p.folk > 0.5) {
        Z.crowd(now, { x0: 330, x1: 1300, y: 262, rows: 4, n: 36, k: 2, arms: p.arms, gap: 7 });
        basin(136, 262, 1.1); if (p.throw < 0.5) basin(162, 264, 1.1);
        const t = p.throw, R0 = p.read; person('mosesold', 192, 262, { lean: p.basin > 0.4 && R0 < 0.3 && t < 0.3 ? 0.1 : 0.02 + 0.1 * t, nod: R0 > 0.3 ? 0.2 : 0, face: p.basin > 0.4 && R0 < 0.2 && t < 0.2 && p.look < 0.3 && p.arms < 0.3 ? -1 : 1, h1: t > 0.2 ? [32, -84] : R0 > 0.2 ? [30, -54] : p.basin > 0.3 ? [24, -34] : undefined, h2: t > 0.2 ? [20, -80] : R0 > 0.2 ? [14, -50] : undefined });
        if (R0 > 0.2 && t < 0.2) scroll(216, 206, 0.86, -0.08 + Math.sin(now) * 0.02); if (t > 0.2) put(220, 180, 0.9, () => basin(0, 0, 1), 0.5 * t);
        row([['man', 276], ['woman', 312, 0.95], ['child', 338, 0.6], ['man2', 372], ['elder3', 410], ['woman2', 448, 0.95]], 268, (i) => ({ face: -1, nod: p.look > 0.3 ? 0.42 : -0.04, lean: t * -0.1, h1: p.arms > 0.4 && i !== 2 ? [27, -97 + Math.sin(now * 4 + i) * 2] : p.look > 0.3 && i % 2 === 0 ? [15, -58] : undefined, h2: p.look > 0.3 && i % 2 ? [15, -50] : undefined }));
      } else if (p.fire > 0.05) { ox(196, 262, 1.15, now, -1); person('youth', 236, 262, { face: -1, h1: [26, -48] }); limb([[210, 214], [168, 226]], '#8a6a44', 2); person('youth2', 128, 260, { face: -1, lean: 0.16, h1: [30, -56] }); person('mosesold', 14, 258, { nod: 0.04, h1: [16, -52] }); ox(330, 260, 1.05, now + 2, -1, '#b98a5c', '#94693f'); person('servant', 376, 262, { face: -1, h1: [24, -46] }); }
      else { const b = p.n > 0.5, x = b ? lerp(40, 330, cl(p.n / 12)) : lerp(190, 122, p.carry), mv = b ? p.n < 11.7 : p.carry < 0.94; person('mosesold', x, 262, { face: b ? 1 : -1, step: mv ? now * 5 : null, lean: b && !mv ? 0 : 0.24, h1: [22, -48], h2: [18, -42] }); if (!b || mv) rock(x + (b ? 1 : -1) * 23, 222, 0.62, '#c0a486', '#94796a'); }
      if (d < 0.5) { g.fillStyle = `rgba(40,30,80,${0.26 * (1 - d * 2)})`; g.fillRect(-1600, -900, 3800, 2400); }
    });
  };
  /** 盘腿坐着、看见蓝宝石地面的那一群人；蓝色的地面在右边 */
  const blueSet = ({ now, p }) => {
    const v = cam(p, now), b = p.blue; Z.summit(v, now, { light: 0.35 + 0.65 * b, lx: 330, ly: 60, dark: 0.32 * (1 - b) });
    lens(v, 1, () => {
      // 明净的蓝：像天铺在地上
      fade(b, () => { const q = g.createLinearGradient(0, 196, 0, 262); q.addColorStop(0, '#bfe4f4'); q.addColorStop(0.35, '#5fa8dc'); q.addColorStop(1, '#2458ae'); g.beginPath(); for (const [i, [x, y]] of [[286, 200], [2000, 200], [2000, 262], [236, 262]].entries()) i ? g.lineTo(x, y) : g.moveTo(x, y); g.closePath(); g.fillStyle = q; g.fill();
        for (const y of [207, 219, 237]) limb([[286 - (y - 200) * 0.8, y], [2000, y]], 'rgba(230,246,255,.5)', 1.1); for (let n = 0; n < 24; n++) limb([[300 + n * 34, 200], [250 + n * 52, 262]], 'rgba(230,246,255,.42)', 1.1);
        for (let n = 0; n < 22; n++) { const a = 0.5 + 0.5 * Math.sin(now * 1.6 + n * 2.1); oval(270 + RN[n] * 420, 206 + RN[n + 30] * 50, 5 * a + 1, 1.3, `rgba(255,255,255,${0.75 * a})`); } });
      shine(370, 216, 1.15 * b, now); glow(370, 196, 170, 0.55 * b, '190,230,255');
      const who = ['elder2', 'elder', 'elder3', 'hur', 'elder2', 'elder', 'abihu', 'nadab', 'aaron'], e = p.eat;
      for (let r = 1; r >= 0; r--) for (let i = 0; i < 9; i++) { const x = (r ? -196 : -176) + i * 42, y = r ? 238 : 262, w = r ? OLD[(i + 1) % 3] : who[i], up = cl(p.sit * 2.4 - RN[i + r * 9] * 1.2), pass = e > 0.3 && up > 0.6 && (i + r) % 2 === 0; bowing(w, x, y, p.bow, up, { k: r ? 0.9 : 1, h1: pass ? [30, -36 + Math.sin(now * 1.6 + i) * 4] : undefined, breath: 0.4 * Math.sin(now * 1.5 + i) }); if (pass) loaf(x + 31 * (r ? 0.9 : 1), y - (r ? 34 : 39) - Math.sin(now * 1.6 + i) * -4, 0.9); }
      bowing('mosesold', 212, 260, p.bow, p.sit, { breath: 0.4 * Math.sin(now * 1.4), h1: e > 0.8 ? [16, -44 + Math.sin(now * 1.8) * 5] : undefined }); if (e > 0.8) loaf(228, 215 + Math.sin(now * 1.8) * 5, 0.8);
      if (e > 0.6) { poly([[96, 268], [150, 268], [158, 276], [88, 276]], '#d9a05a'); loaf(110, 270); loaf(126, 272); loaf(138, 269); }
    });
  };
  /** 半山的平台：长老们在左边等，山路在右边往上 */
  const ledgeSet = ({ now, p }) => {
    const v = cam(p, now); sky('day', v, now, { sun: null, hills: ['#b99a94', '#a88474'], y: 226 });
    lens(v, 0.6, () => { box(-1600, 226, 3600, 500, '#d2aa74'); Z.camp(now, { x0: -900, x1: 400, y: 246, rows: 3, k: 0.46, people: 0.6, smoke: 1 }); });
    lens(v, 0.85, () => { poly([[250, 400], [286, 200], [330, 150], [366, 90], [420, 40], [520, 10], [1900, -60], [1900, 900]], SINAI.day.face); poly([[330, 400], [352, 220], [420, 130], [450, 60], [520, 10], [1900, -60], [1900, 900]], SINAI.day.shade); poly([[286, 200], [330, 150], [366, 90], [380, 110], [340, 176], [310, 214]], SINAI.day.lit); Z.cloudBank(430, 10, 420, 90, now, 1); if (p.call) glow(400, 20, 200, 0.7 * p.call, '255,240,196'); });
    lens(v, 1, () => {
      poly([[-1500, 1000], [-1500, 236], [-60, 232], [300, 232], [420, 206], [1900, 150], [1900, 1000]], '#c99a70'); poly([[-1500, 1000], [-1500, 268], [420, 262], [1900, 260], [1900, 1000]], '#b0805c'); rock(334, 238, 1); rock(-20, 236, 0.8);
      if (p.call > 0.02) shine(228, 216, 0.9 * p.call, now);
      const sit = (w, x, y, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', ...o });
      OLD.forEach((w, i) => sit(w, -26 + i * 38, 246, { k: 0.92, nod: -0.08 })); [['elder3', -44], ['elder', -2], ['elder2', 40], ['abihu', 82]].forEach(([w, x], i) => sit(w, x, 264, { nod: -0.1 + 0.02 * i }));
      person('hur', 118, 256, { nod: 0.03 }); person('aaron', 152, 262, { nod: 0.03 + 0.26 * Math.max(0, Math.sin(cl(p.nod) * Math.PI * 1.0)) + 0.16 * p.nod, h1: [12, -50] });
      const back = p.tell > 0.3 || p.nod > 0.3; person('mosesold', 226, 262, p.up > 0.5 ? { face: back ? -1 : 1, nod: back ? 0.02 : -0.2, h1: p.point > 0.3 ? [38, -66] : p.tell > 0.3 ? [26, -62] : undefined } : { sit: 1 - cl((p.call - 0.35) * 2), seat: 13, face: 1, nod: -0.16, legs: 'front' });
      const ju = p.up > 0.5; if (ju) { person('joshua', 288, 264, { face: back ? -1 : 1, nod: -0.02 }); bag(288, 264, back ? 1 : -1); staff(back ? 262 : 312, 264, 78); } else sit('joshua', 292, 264, { face: -1, nod: 0.05 });
    });
  };
  /** 云的边上：右边是一堵云。day 数日子，整数是白天，半数是夜里 */
  const edgeSet = ({ now, p }) => {
    const v = cam(p, now), nt = 0.5 - 0.5 * Math.cos(p.day * TAU), C = SINAI.day; sky('day', v, now, { hills: ['#a99096', '#977a7c'], y: 222 });
    lens(v, 1, () => {
      poly([[-1500, 1000], [-1500, 320], [-300, 270], [-60, 240], [260, 238], [330, 200], [1900, 60], [1900, 1000]], C.face); poly([[-1500, 1000], [-1500, 360], [-300, 296], [-40, 262], [420, 262], [1900, 240], [1900, 1000]], C.shade); rock(36, 246, 1.1, C.lit, C.shade); rock(-60, 262, 0.8, C.lit, C.shade);
      if (nt > 0.02) { g.fillStyle = `rgba(16,18,58,${0.62 * nt})`; g.fillRect(-1600, -900, 3800, 2400); fade(nt, () => S.stars(1, now)); }
      const f = p.fire, lt = 0.35 + 0.65 * p.call, puff = (x0, a) => { for (let n = 0; n < 26; n++) { const x = x0 + RN[n] * 330 + Math.sin(now * 0.4 + n) * 5, y = 262 - RN[n + 40] * 330; oval(x, y, 50 + RN[n + 80] * 34, 34 + RN[n + 90] * 20, n % 3 ? `rgba(246,238,222,${a})` : `rgba(206,196,200,${a})`); } box(x0 + 230, -900, 2400, 2200, `rgba(238,228,214,${a})`); };
      puff(330, 0.95); glow(420, 120, 260, 0.8 * lt, p.call > 0.3 ? '255,206,120' : '255,226,170');
      if (f > 0.02) { limb([[112, 260], [138, 256]], '#6b4530', 5); limb([[114, 256], [136, 261]], '#57382a', 5); blaze(125, 256, 22, 26 * f, now); }
      const gone = p.go, x = lerp(196, 372, ramp(gone, 0, 0.9)), st = gone < 0.03 && p.call < 0.5;
      person('joshua', 76, 262, st && f > 0.3 ? { sit: 1, seat: 12, legs: 'cross', h1: [26, -30] } : { nod: -0.06 });
      if (gone < 0.94) person('mosesold', x, 260, st ? (f > 0.3 ? { sit: 1, seat: 12, legs: 'cross', nod: -0.16 } : { nod: -0.14 }) : { nod: -0.08, step: gone > 0.02 && gone < 0.84 ? now * 5 : null });
      // 前面的云一层一层盖过来，人就淡下去
      if (gone > 0.05) for (let l = 0; l < 5; l++) { const a = cl(gone * 1.25 - l * 0.13) * 0.42; if (a > 0.01) for (let n = 0; n < 9; n++) oval(300 + l * 4 + (n % 3) * 46 + Math.sin(now * 0.5 + n + l) * 6 + RN[n + l * 9] * 40, 262 - (n * 24) % 150, 44, 32, `rgba(248,240,224,${a})`); }
      if (gone > 0.05) glow(400, 170, 200, 0.5 * gone, '255,214,140');
    });
  };
  return {
    foot, footLine: foot, plan, planUp: plan, speak, answer: speak, altar: altarSet, vow: altarSet, blue: blueSet, ledge: ledgeSet, ledgeUp: ledgeSet, edge: edgeSet, edgeIn: edgeSet,
    /** 山顶的云里，摩西一个人在听 */
    cloud({ now, p }) { const v = cam(p, now); Z.summit(v, now, { light: 1, lx: 280, ly: 70, dark: 0.55, flash: 0.3 }); lens(v, 1, () => { shine(240, 206, 0.7, now); person('mosesold', 172, 242, { nod: -0.2, h1: [14, -50], breath: 0.5 * Math.sin(now * 1.4) }); staff(146, 246, 92, 0); }); },
    down({ now, p }) { const v = cam(p, now); Z.trail(v, now, { tone: 'day', cloud: 1, smoke: 0.4 }); lens(v, 1, () => { const a = Z.trailAt(p.u); person('mosesold', a.x, a.y, { k: a.k * 0.85, face: -a.face, step: p.u > 0.13 ? now * 6.5 : null, nod: 0.06 }); }); },
    /** 夜里的帐棚：一盏灯，一卷书 */
    tent({ now, p }) {
      const v = cam(p, now); S.wash(['#171329', '#2c2138', '#46303c']);
      lens(v, 0.8, () => { poly([[-1500, 260], [-60, 210], [70, 20], [330, 20], [460, 210], [1900, 260], [1900, -900], [-1500, -900]], '#3a2a34'); for (let n = 0; n < 9; n++) limb([[70 + n * 32, 20], [-60 + n * 65, 214]], 'rgba(120,86,76,.35)', 2.4); limb([[70, 20], [330, 20]], '#7a5236', 6); limb([[200, 20], [200, 222]], '#7a5236', 6); poly([[318, 214], [336, 90], [378, 100], [404, 214]], '#1b2350'); S.oval(362, 128, 1.4, 1.4, '#f1ecd8'); S.oval(350, 158, 1, 1, '#f1ecd8'); S.oval(376, 176, 1.2, 1.2, '#f1ecd8'); });
      lens(v, 1, () => { flat(222, '#4a3338'); poly([[70, 236], [340, 236], [372, 270], [40, 270]], '#8a4a44'); for (let n = 0; n < 9; n++) limb([[84 + n * 30, 238], [62 + n * 36, 268]], '#c98a5c', 1.8); S.jar(92, 236, 0.9); glow(238, 206, 170, 0.6); const q = Math.sin(now * 3) * 2; person('mosesold', 184, 256, { sit: 1, seat: 12, legs: 'cross', lean: 0.3, nod: 0.3, h1: [38 + q, -22], h2: [22, -18] }); box(200, 240, 52, 6, '#6b4530', 2); scroll(226, 232, 0.8); limb([[221 + q, 232], [228 + q, 216]], '#e8cf9a', 2); oil(270, 246, 1.35, now); });
    },
    /** 一个接一个跨过山脚的石头界线 */
    cross({ now, p }) {
      const v = cam(p, now); base(v, now, 'day', 'day', { x: 330, k: 1.35, cloud: 1, smoke: 0.3 }, [40, 30, 15]);
      lens(v, 1, () => { flat(222, SINAI.day.ground); poly([[214, 222], [1900, 210], [1900, 1000], [170, 1000]], '#c0906a'); for (const [x, y, k] of [[214, 226, 0.8], [208, 238, 1]]) Z.bounds(now, { x0: x, x1: x + 27 * k, y, k }); const who = ['mosesold', 'aaron', 'nadab', 'abihu', 'elder', 'elder2', 'elder3', 'hur', 'elder2', 'elder', 'elder3', 'elder2', 'elder', 'elder3']; for (let i = who.length - 1; i >= 0; i--) { const x = 206 + p.w * 110 - i * 45; person(who[i], x, 256 + (i % 2) * 3, { step: now * 5 + i * 1.3, lean: OLD.includes(who[i]) ? 0.12 : 0.04 }); if (i % 4 === 0) staff(x + 18, 258, 66); } for (const [x, y, k] of [[196, 270, 1.35], [180, 292, 1.7]]) Z.bounds(now, { x0: x, x1: x + 27 * k, y, k }); });
    },
    climb({ now, p }) { const v = cam(p, now); Z.trail(v, now, { tone: 'day', cloud: 1, light: 0.4 }); lens(v, 1, () => { const who = ['mosesold', 'aaron', 'nadab', 'abihu']; for (let i = 23; i >= 0; i--) { const u = p.u - i * 0.032; if (u < 0) continue; const a = Z.trailAt(u); person(who[i] ?? OLD[i % 3], a.x, a.y, { k: a.k * 0.6, face: a.face, step: now * 5 + i * 1.7, lean: 0.1 }); } }); },
    /** 云里的两块石版 */
    gift({ now, p }) { const v = cam(p, now); Z.summit(v, now, { light: 1, lx: 200, ly: 90, dark: 0.35 }); lens(v, 1, () => { shine(200, 190, 1, now); Z.tablets(200, 156 + Math.sin(now * 0.9) * 2, 1.9, { glowing: 1 }); for (let n = 0; n < 8; n++) oval(60 + n * 42 + Math.sin(now * 0.5 + n) * 6, 176 + (n % 3) * 7, 46, 16, 'rgba(250,244,234,.5)'); }); },
    /** 两个人往云里去，长老们在半路看着 */
    leave({ now, p }) { const v = cam(p, now); Z.trail(v, now, { tone: 'dusk', cloud: 1, light: 0.8 }); lens(v, 1, () => { for (let i = 9; i >= 0; i--) { const a = Z.trailAt(0.2 + i * 0.019); person(i === 9 ? 'aaron' : i === 8 ? 'hur' : OLD[i % 3], a.x, a.y, { k: a.k * 0.62, nod: -0.3 }); } const go = p.u < 0.9; for (const [w, d] of [['joshua', 0.045], ['mosesold', 0]]) { const a = Z.trailAt(p.u - d); person(w, a.x, a.y, { k: a.k * 0.72, face: a.face, step: go ? now * 6 + d * 40 : null }); } }); },
    /** 从营地看山顶的火 */
    below({ now, p }) {
      const v = cam(p, now), C = base(v, now, 'dusk', 'dusk', { cloud: 1, fire: 1, smoke: 0.4 });
      lens(v, 1, () => { flat(220, C.ground); Z.camp(now, { x0: -500, x1: 900, y: 240, rows: 3, k: 0.9, people: 0.4, lit: 0.7 }); Z.crowd(now, { x0: -400, x1: 800, y: 262, rows: 2, n: 40, k: 1.6 });
        const h = p.hide; person('woman', 138, 270, { nod: -0.22 }); person('man', 222, 270, { nod: lerp(-0.24, -0.1, h), h1: h > 0.05 ? [lerp(16, -20, h), lerp(-88, -64, h)] : [16, -88] }); person('child', 188, 272, { k: 0.62, nod: -0.25, h1: h > 0.05 ? [lerp(12, 26, h), lerp(-40, -88, h)] : undefined }); person('elder2', 262, 268, { face: -1, nod: -0.2 }); person('youth', 60, 268, { nod: -0.22 }); person('woman2', 326, 270, { face: -1, nod: -0.2 }); });
    },
    /** 营地的夜，月亮圆了又缺 */
    count({ now, s, p }) {
      const v = cam(p, now), m = cl(s / 8), C = SINAI.night; sky('night', v, now, { hills: [C.shade, C.face], y: 206 });
      lens(v, 0.14, () => { const x = lerp(8, 52, m), y = 72 - Math.sin(m * Math.PI) * 22, w = m < 0.5 ? 1 : -1, c = Math.cos(m * TAU) * 0.86, q = []; for (let n = 0; n <= 16; n++) { const t = -Math.PI / 2 + (n / 16) * Math.PI; q.push([x + w * Math.cos(t) * 15, y + Math.sin(t) * 15]); } for (let n = 16; n >= 0; n--) { const t = -Math.PI / 2 + (n / 16) * Math.PI; q.push([x + w * c * Math.cos(t) * 15, y + Math.sin(t) * 15]); } glow(x, y, 80, 0.4, '200,215,255'); poly(q, '#f1ecd8'); });
      lens(v, 0.6, () => Z.mount(now, { x: 236, y: 216, k: 0.92, tone: 'night', cloud: 1, fire: 0.75 }));
      lens(v, 1, () => { flat(220, SINAI.night.ground); Z.camp(now, { x0: -600, x1: 1000, y: 262, rows: 4, k: 1.15, people: 0.2, lit: lerp(1, 0.35, m) }); person('man', 96, 276, { k: 0.95, nod: -0.24 }); });
    },
    inside({ now, p }) { const v = cam(p, now); Z.summit(v, now, { light: 1, lx: 250, ly: 60, fire: 0.6, dark: 0.45 }); lens(v, 1, () => { shine(236, 200, 1, now); person('mosesold', 196, 242, { sit: 1, seat: 12, legs: 'cross', nod: -0.2, breath: 0.5 * Math.sin(now * 1.2) }); }); },
    /** 早上，有人出来看山 */
    last({ now, p }) { const v = cam(p, now); base(v, now, 'dawn', 'dawn', { cloud: 1, fire: 0.45, smoke: 0.2 }, [360, 150, 15]); lens(v, 1, () => { flat(220, SINAI.dawn.ground); Z.camp(now, { x0: -600, x1: 1000, y: 240, rows: 3, k: 0.95, people: 0, smoke: 1 }); S.tent(76, 262, 1.15, 0.4, '#5e4a4a', '#43363f'); const x = lerp(100, 172, p.out); person('man2', x, 266, { step: p.out < 0.95 ? now * 5 : null, nod: -0.24, h1: p.out > 0.9 ? [17, -88] : undefined }); person('woman', 300, 270, { sit: 1, seat: 12, legs: 'cross', face: -1, nod: 0.2 }); S.jar(332, 270, 0.8); }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
