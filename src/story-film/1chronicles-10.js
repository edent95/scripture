// 《历代志上》第 10 章，「讲成故事」的写法：扫罗的最后一天，从替他拿兵器的那个年轻人看；非利士人把消息先报给偶像；雅比的人把遗体抬回橡树底下；最后书回答扫罗为什么死：他敲错了门。
// 死亡不画：只画靠在石头上的盾牌和矛。扫罗的头不画。非利士兵和第 28、31 章（撒母耳记上）一样；大衮的石像照撒母耳记上第 5 章。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';
import { shilohStage } from './shiloh-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const PHIL = { ...FOLK.soldier, cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#d9b060', turban: '#c9954a' };
const MORE = {
  ...KINGS_FOLK, phil: PHIL, phil2: { ...PHIL, skin: '#a56b45' }, phil3: { ...PHIL, skin: '#9a623f', hair: '#2a1c1a' },
  bearer: C(FOLK.servant, '#c08a4a', '#97693a', { hair: '#3a231b', skin: '#b07850', sash: '#7a2f4a' }),
  sauldis: { ...FOLK.saul, crown: 0, cloth: '#8a7256', top: '#8a7256', shade: '#6b5842', sash: '#4a3a30', edge: '#b59a6e', wrap: '#75624c', band: '#4a3a30' },
  j1: { ...FOLK.man, top: '#8c4f42', cloth: '#6a5a4a', shade: '#514436', sash: '#d9b060', beard: '#3a2a22', gown: 0 }, j2: { ...FOLK.man2, gown: 0 }, j3: { ...FOLK.brother2, gown: 0 }, j4: { ...FOLK.man, gown: 0, cloth: '#b08a56', top: '#b08a56', shade: '#8a6a3e', sash: '#4f6f7f' },
};
const BASE = { mount: { push: 0 }, top: { d: 0 }, village: {}, strip: {}, run: {}, shrine: { fall: 0, gear: 0 }, jabesh: { back: 0 }, oak: {}, witch: { lit: 0 }, south: {} };
const SAUL = { w: 'saul', k: 1.16 };
const { BEATS, START, paint } = storyboard(BASE, [
  ['一开始，就是扫罗的最后一天', 'mount', 7, { cx: 200, cy: 140, z: 0.78, cast: { s: { ...SAUL, x: 172, from: 70, y: 214, fromY: 246, f: 1, t: 8, lean: 0.2 }, b: { w: 'bearer', x: 122, from: 20, y: 230, fromY: 258, f: 1, t: 8, lean: 0.3, back: 1 } } }],
  ['非利士人从海边攻上来', 'mount', 7, { cx: 60, cy: 170, z: 1, push: 1 }],
  ['有一个年轻人一步也没有离开', 'mount', 7, { cx: 214, cy: 146, z: 1.7, push: 1, cast: { s: { x: 244, y: 192, t: 6 }, b: { x: 196, y: 207, t: 6 } } }],
  ['盾牌很重', 'mount', 6, { cx: 226, cy: 146, z: 2.3, push: 1, cast: { b: { x: 216, y: 201, t: 5 }, s: { x: 266, y: 186, t: 5 } } }],
  ['后面有人喊，约拿单倒下了', 'mount', 8, { cx: 214, cy: 160, z: 1.05, push: 1, cast: { b: { x: 262, y: 187, t: 7 }, s: { x: 312, y: 171, t: 7 } } }],
  ['扫罗听见一个', 'mount', 6, { cx: 302, cy: 120, z: 2.2, push: 1, cast: { s: { nod: 0.34, x: 322, y: 169 } } }],
  ['弓箭手发现了他', 'top', 7, { cx: 206, cy: 150, z: 1.35, d: 0.2, arrows: 1, cast: { s: { ...SAUL, x: 236, y: 240, f: -1, lean: 0.16, h1: [10, -62] }, b: { w: 'bearer', x: 186, from: 226, y: 246, f: -1, t: 0.9, h1: [24, -58], h2: [22, -50], guard: 1, lean: 0.12 } } }],
  ['扫罗靠着石头坐下', 'top', 8, { cx: 232, cy: 166, z: 1.75, d: 0.35, cast: { s: { ...SAUL, x: 282, y: 244, f: -1, sit: 1, seat: 20, lean: -0.2, nod: 0.1, h1: [32, -48], h2: undefined }, b: { w: 'bearer', x: 204, y: 246, f: 1, lean: 0.24, nod: 0.24, h1: undefined, h2: undefined } } }, true],
  ['往常王要什么', 'top', 6, { cx: 206, cy: 176, z: 2.5, d: 0.35, cast: { b: { h1: [22, -50], hold: 'sheathed' } } }],
  ['这一次他往后退', 'top', 7, { cx: 210, cy: 156, z: 1.4, d: 0.5, cast: { b: { x: 142, f: 1, lean: -0.14, nod: 0.12, h1: [20, -76], h2: [16, -72], hold: undefined } } }],
  ['扫罗死在自己的刀上', 'top', 8, { cx: 252, cy: 176, z: 1.7, d: 1, left: 1, cast: {} }, true],
  ['山谷里的以色列人连夜逃走', 'village', 9, { cx: 200, cy: 156, z: 1.2, cast: { a: { w: 'phil', x: 78, y: 242, f: 1, sit: 1, seat: 20, h1: [28, -50], h2: [20, -40], hold: 'loaf' }, b: { w: 'phil2', x: 172, y: 244, f: -1, sit: 1, seat: 20, h1: [30, -34], h2: [18, -36] }, c: { w: 'phil3', x: 262, from: 34, y: 240, f: -1, t: 4 } } }],
  ['第二天他们上山', 'run', 8, { cx: 200, cy: 146, z: 1, cast: { a: { w: 'phil', x: 300, from: 90, y: 246, f: 1, go: 1, t: 8, pace: 9, lean: 0.16 }, b: { w: 'phil3', x: 226, from: 10, y: 250, f: 1, go: 1, t: 8, pace: 9, lean: 0.16, h1: [10, -80] }, c: { w: 'phil2', x: 158, from: -58, y: 250, f: 1, go: 1, t: 8, pace: 9, lean: 0.16, h1: [10, -80] } } }],
  ['偶像排在前面', 'shrine', 7, { cx: 214, cy: 142, z: 0.98, cast: { a: { w: 'phil', x: 206, from: 30, y: 262, k: 0.8, f: 1, t: 3, pace: 11, lean: 0.1, h1: [26, -92], h2: [20, -86] } } }],
  ['石像的眼睛是刻出来的', 'shrine', 7, { cx: 306, cy: 96, z: 2.2 }],
  ['扫罗的盔甲摆进了神庙', 'shrine', 9, { cx: 252, cy: 156, z: 1.3, gear: 1, cast: { a: { x: -60, y: 262, f: -1, h1: undefined, h2: undefined, t: 4 } } }],
  ['河东边有一座小城', 'jabesh', 7, { cx: 200, cy: 146, z: 1.02, cast: { a: { w: 'j1', x: 176, y: 242, f: 1, h1: [26, -56] }, b: { w: 'man', x: 284, y: 242, f: -1 }, c: { w: 'woman', x: 322, y: 246, f: -1 }, d: { w: 'elder', x: 96, y: 238, f: 1, sit: 1, seat: 22 } } }],
  ['听见消息，城里', 'jabesh', 9, { cx: 170, cy: 150, z: 1.05, back: 1, cast: {} }, true],
  ['城里有一棵老橡树', 'oak', 8, { cx: 200, cy: 140, z: 0.95, cast: { a: { w: 'j1', x: 138, y: 246, f: 1, sit: 1, seat: 15, legs: 'cross', nod: 0.4 }, b: { w: 'woman2', x: 292, y: 248, f: -1, sit: 1, seat: 15, legs: 'cross', nod: 0.4 }, c: { w: 'elder', x: 88, y: 252, f: 1, sit: 1, seat: 15, legs: 'cross', nod: 0.3 }, d: { w: 'j4', x: 338, y: 254, f: -1, sit: 1, seat: 15, legs: 'cross', nod: 0.4 } } }],
  ['大人们禁食七天', 'oak', 9, { cx: 176, cy: 180, z: 1.9, cast: { k: { w: 'child', x: 178, from: 250, y: 252, k: 0.56, f: -1, t: 3, nod: -0.2 }, a: { nod: 0.1, h1: [28, -44] } } }],
  ['故事讲到这里停住了', 'top', 6, { cx: 214, cy: 128, z: 0.85, d: 0.7, left: 1, cast: {} }, true],
  ['还有一件事。开战前', 'witch', 9, { cx: 220, cy: 150, z: 1.1, cast: { s: { w: 'sauldis', k: 1.16, x: 278, from: 90, y: 244, f: 1, t: 6, lean: 0.1, h1: [26, -80] } } }],
  ['那扇门他敲了', 'witch', 8, { cx: 300, cy: 168, z: 2.1, lit: 1, cast: { s: { nod: 0.3 } } }],
  ['所以耶和华使他死了', 'south', 7, { cx: 290, cy: 156, z: 1.6, cast: { d: { w: 'david', x: 292, y: 240, f: -1 } } }],
  ['基利波山往南', 'south', 9, { cx: 214, cy: 138, z: 0.95, cast: { d: { nod: 0.08 } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), H = shilohStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, soldier, blaze, flat, sky, ridge } = S;
  const md = (x) => ((x % 1) + 1) % 1;
  /** 一排排小兵，从 x0 往右 n 列 */
  const troop = (x0, y, n, cols, now, { rows = 3, k = 1.45, go = 0, gap = 15 } = {}) => { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) soldier(x0 + i * gap + (r % 2) * 7, y + r * 8 - (go ? Math.abs(Math.sin(now * 5 + i * 1.3 + r)) * 1.7 : 0), k + r * 0.1, cols[(i + r) % cols.length], SKN[(i * 2 + r) % 3]); };
  const SKN = ['#a26a44', '#94603d', '#8f5a3a'];
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  const sword = (x, y, rot, h = 44) => put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); }, rot);
  const skin = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -13); g.bezierCurveTo(-6, -8, -15 * full - 2, -4, -12 * full - 1, 8); g.bezierCurveTo(-8, 17, 8, 17, 12 * full + 1, 8); g.bezierCurveTo(15 * full + 2, -4, 6, -8, 3, -13); g.closePath(); g.fillStyle = '#8a5636'; g.fill(); limb([[-4, -12], [4, -12]], '#e8cf9a', 2.4); limb([[-6 * full, 2], [-5 * full, 9]], '#b47c54', 2); });
  const flower = (x, y, k = 1) => put(x, y, k, () => { limb([[0, 8], [0, -4]], '#5f8a4a', 1.8); for (let n = 0; n < 5; n++) oval(Math.cos(n * 1.257) * 4, -6 + Math.sin(n * 1.257) * 4, 3, 3, '#c9445a'); oval(0, -6, 2.2, 2.2, '#f0c46a'); });
  /** 手里的东西，画在每个人后面；(x, y) 手，f 朝向，k 大小，(X, Y) 脚 */
  const heldBy = (now) => (id, x, y, f, k, c, X, Y) => { const h = c.hold; if (!h) return;
    if (h === 'spear') { limb([[x, y + 58 * k], [x, y - 56 * k]], '#8a5a34', 3.2 * k); poly([[x - 5 * k, y - 54 * k], [x, y - 74 * k], [x + 5 * k, y - 54 * k]], '#dfe5e8'); }
    if (h === 'staff') limb([[x, Y - 2], [x, y - 30 * k]], '#8a5a34', 3); if (h === 'goad') limb([[x - f * 6, y + 12], [x + f * 34, y - 34]], '#8a5a34', 3);
    if (h === 'bow') S.heldBow(x, y, 74 * k, f < 0 ? 1 : 0); if (h === 'sword') sword(x, y, f * 0.7); if (h === 'swordlow') sword(x, y, f * 2.5); if (h === 'sheathed') put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-4, -2], [4, -2], [3.4, -36], [0, -43], [-3.4, -36]], '#6e3f2a'); limb([[-4, -8], [4, -8]], '#e0a040', 2); limb([[-3, -34], [3, -34]], '#e0a040', 2); }, f * 2.5);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.8 * k, 1, f * 0.12); if (h === 'rolled') G.scroll(x, y + 1, 0.8 * k, 0, 0.5);
    if (h === 'skin') skin(x, y + 6, k); if (h === 'flower') flower(x, y - 3, 1.2);
    if (h === 'loaf') { oval(x + f * 3, y - 4, 10 * k, 5.4 * k, '#c98a45'); oval(x + f * 2, y - 5.6, 8 * k, 3.6 * k, '#e6b066'); }
    if (h === 'cake') { oval(x + f * 3, y - 4, 7 * k, 4 * k, '#8a4a5a'); for (const u of [-3, 1, 4]) oval(x + f * 3 + u, y - 5, 1.4, 1.2, '#4a2338'); }
    if (h === 'cord') { limb([[x, y], [x + f * 5, y + 14], [x + f * 2, y + 30]], '#e9d9a8', 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + f * 2, y + 3, 5 + n * 1.6, 8 + n, 0.3, 0, 6.28); g.strokeStyle = '#d9c68e'; g.lineWidth = 2; g.stroke(); } }
    if (h === 'lyre') lyre(X + f * 21 * k, Y - 44 * k, 0.9 * k, now, 0, f * 0.12); if (h === 'babe') { oval(x - f * 4, y - 3, 14, 8, '#efe5cf', -0.3 * f); oval(x + f * 7, y - 9, 6, 6.4, '#b57c55'); oval(x + f * 6, y - 13, 5, 3, '#2a1a18'); }
    if (h === 'comb') { box(x - 2, y - 9, 5, 12, '#e9dcc0', 1); for (let n = 0; n < 4; n++) limb([[x - f * 3, y - 8 + n * 3], [x - f * 8, y - 8 + n * 3]], '#e9dcc0', 1.4); }
    if (h === 'jar') S.jar(x + f * 4, y + 14, 0.6 * k); };
  /** 担架：盖着外衣，两头各有人抬 */
  const litter = (x, y, k, c = '#8c4f42', d = '#6d3a30') => put(x, y, k, () => { limb([[-66, 0], [66, 0]], '#7a5236', 4.4); g.beginPath(); g.moveTo(-46, -1); g.quadraticCurveTo(-46, -14, -32, -14); g.quadraticCurveTo(-10, -18, 12, -14); g.quadraticCurveTo(36, -12, 48, -1); g.closePath(); g.fillStyle = c; g.fill(); poly([[-46, -2], [48, -2], [44, 10], [20, 7], [-4, 11], [-28, 7], [-44, 10]], d); });
  const ST = '#a29c93', SD = '#857e77', SL = '#c4beb3', CUTC = '#dcd6ca';
  /** 大衮的头，侧面朝左，脖子的断口在 (0, 0) */
  const head = (x, y, k, rot = 0) => put(x, y, k, () => { box(-9, -10, 18, 11, SD); oval(-3, -22, 14, 16, ST); poly([[-15, -21], [4, -21], [5, -2], [-4, 6], [-17, 2]], SD); for (let n = 0; n < 3; n++) limb([[-13 + n * 5, -16], [-14 + n * 5, 1]], ST, 1.4); poly([[1, -34], [13, -34], [15, -8], [5, -6]], SD); poly([[-18, -31], [15, -31], [17, -50], [-19, -50]], ST); box(-18, -36, 33, 5, SL); limb([[-12, -47], [-12, -39]], SD, 2); limb([[-3, -47], [-3, -39]], SD, 2); limb([[6, -47], [6, -39]], SD, 2); }, rot);
  /** 大衮的石像，侧面朝左，脚底中点在 (x, y)，高约 172。cut 1：没有头和手 */
  const dagon = (x, y, k = 1, rot = 0, cut = 0) => put(x, y, k, () => {
    limb([[4, -112], [10, -92], [-8, -86]], SD, 11);
    poly([[-22, 0], [24, 0], [19, -80], [-15, -80]], ST); poly([[6, 0], [24, 0], [19, -80], [8, -80]], SD); for (const y0 of [-10, -30, -50]) { limb([[-21 - y0 * 0.1, y0], [22 + y0 * 0.05, y0]], SL, 2.4); for (let n = 0; n < 6; n++) limb([[-17 + n * 7, y0 + 2], [-17 + n * 7, y0 + 8]], SD, 1.4); }
    poly([[-15, -78], [19, -78], [22, -118], [10, -126], [-10, -126], [-19, -114]], ST); poly([[8, -78], [19, -78], [22, -118], [10, -126]], SD); box(-16, -84, 36, 8, SL);
    limb([[2, -114], [7, -92], [-14, -92]], ST, 12); limb([[2, -114], [7, -92], [-14, -92]], 'rgba(60,50,50,.12)', 3);
    if (cut > 0.5) { oval(0, -127, 10, 3.4, CUTC); oval(-20, -92, 3, 6.4, CUTC); } else { head(0, -126, 1); box(-29, -98, 13, 11, ST, 3); limb([[-20, -98], [-24, -103]], ST, 3.4); }
  }, rot);
  const PC = ['#5f7590', '#56698a', '#6a7f98', '#4f627c'], IC = ['#a08358', '#8a9a8f', '#8c5a3c', '#c9b48a'];
  /** 扫罗的大盾牌，正中 (x, y)，高 72：木框、皮面、铜钉 */
  const shield = (x, y, k = 1, rot = 0) => put(x, y, k, () => { g.beginPath(); g.moveTo(-19, -34); g.quadraticCurveTo(0, -44, 19, -34); g.lineTo(21, 18); g.quadraticCurveTo(12, 36, 0, 40); g.quadraticCurveTo(-12, 36, -21, 18); g.closePath(); g.fillStyle = '#5c2137'; g.fill(); g.strokeStyle = '#e0a94c'; g.lineWidth = 4; g.stroke(); limb([[0, -36], [0, 34]], '#8c4a5c', 3); oval(0, -2, 9, 9, '#e0a94c'); oval(0, -2, 5, 5, '#a8742e'); for (const [u, w] of [[-12, -24], [12, -24], [-13, 16], [13, 16]]) oval(u, w, 2, 2, '#f7d58a'); }, rot);
  const kspear = (x, y, h, rot) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#a87a48', 3); limb([[0, -h * 0.4], [0, -h * 0.52]], '#c9a04a', 4.4); poly([[-4, -h + 1], [0, -h - 15], [4, -h + 1]], '#dfe3e2'); }, rot);
  const gearOf = (now) => { const f0 = heldBy(now); return (id, x, y, f, k, c, X, Y) => { if (c.back) { shield(X - f * 15, Y - 62, 0.95, f * 0.3); kspear(X + f * 4, Y - 18, 96, f * 0.35); } if (c.guard) shield(x + f * 8, y - 2, 1.05, f * 0.05); f0(id, x, y, f, k, c, X, Y); }; };
  const all = (B, s, now) => G.players(B.p, s, now, { after: gearOf(now) });
  const TIP = (d) => (d > 0.65 ? 'night' : 'dusk');
  return paint({
    mount({ s, now, p, B }) { // 往右上的山坡
      const v = cam(p, now); sky('dusk', v, now, { sun: [70, 132, 19], hills: ['#7f4d68', '#64405f'], y: 214 });
      lens(v, 0.7, () => { poly([[-1600, 300], [-60, 262], [160, 200], [330, 138], [470, 108], [1900, 60], [1900, 1100], [-1600, 1100]], '#7a4a4c'); });
      lens(v, 1, () => { poly([[-1600, 290], [20, 260], [170, 214], [330, 166], [460, 140], [1900, 90], [1900, 1100], [-1600, 1100]], '#8d5a4c'); poly([[-1600, 316], [20, 288], [190, 246], [350, 204], [480, 182], [1900, 140], [1900, 1100], [-1600, 1100]], '#774a44');
        for (const [x, y, k] of [[40, 272, 0.6], [138, 244, 0.5], [356, 170, 0.9], [410, 168, 0.6], [300, 232, 0.7], [220, 262, 0.9], [90, 300, 0.8]]) S.rock(x, y, k, '#7d6058', '#5f4648');
        const q = B.p.push ? ramp(s, 0, 8) * 26 : 0; for (let r = 0; r < 4; r++) for (let i = 0; i < 17; i++) { const x = -190 + i * 14 + r * 5 + q, y = 292 + r * 9 - (x + 190) * 0.1; soldier(x, y - Math.abs(Math.sin(now * 5 + i + r)) * 1.6, 1.4, PC[(i + r) % 4], '#a26a44'); }
        for (let i = 0; i < 9; i++) { const x = 30 + i * 21 + ((s * 9) % 40) * 0.6, y = 270 - (x - 20) * 0.3 + (i % 3) * 5; soldier(x, y - Math.abs(Math.sin(now * 7 + i)) * 2, 1.35, IC[i % 4], '#a26a44'); }
        S.dust(290, now, 0.14, '240,180,140'); all(B, s, now); });
    },
    top({ s, now, p, B }) { // 山顶的大石头；left 只剩盾牌和矛
      const v = cam(p, now), nt = p.d > 0.65; sky(nt ? 'night' : 'dusk', v, now, { sun: nt ? [320, 34, 10] : [80, lerp(120, 170, p.d), 18], hills: nt ? ['#28305a', '#20274b'] : ['#7f4d68', '#64405f'], y: 208 }); const t = nt ? G.tone('night') : (c) => c;
      lens(v, 1, () => { ridge(230, 9, t('#8a584c'), 0.012, 1); box(-1600, 236, 3600, 1100, t('#7d4e46')); S.rock(318, 250, 2.7, t('#a08478'), t('#7a5f5a')); S.rock(108, 246, 0.8, t('#957a6e'), t('#735a56')); for (let n = 0; n < 40; n++) { const x = -420 + n * 26, y = 240 + RN[n] * 40, w = Math.sin(now * 1.4 + n) * 2.4; limb([[x, y], [x + w, y - 9 - RN[n + 60] * 6]], t('#a8745a'), 1.8); }
        if (B.p.left) { shield(258, 218, 1.1, 0.2); kspear(292, 250, 112, -0.2); }
        if (B.p.arrows) for (let n = 0; n < 9; n++) { const u = md(now * 0.55 + n / 9), x = lerp(-140, 150 + RN[n] * 20, u), y = 160 - Math.sin(u * Math.PI) * 60 + u * 26 + n * 4; put(x, y, 1, () => { limb([[-13, 0], [11, 0]], '#e9d9b8', 1.8); poly([[10, -2.6], [18, 0], [10, 2.6]], '#dfe5e8'); }, -0.5 + u * 1.1); }
        all(B, s, now); if (!B.p.left && B.p.cast.s?.sit) kspear(334, 250, 100, 0.24); if (!B.p.left && B.p.cast.s?.sit) shield(172 - 44, 226, 0.95, -0.35); });
    },
    village({ s, now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'night', lamp: 1, fire: 1 }); lens(v, 1, () => { S.jar(122, 212, 0.9, '#5a4a48'); for (let n = 0; n < 3; n++) { const u = md(now * 0.3 + n / 3); oval(122 + Math.sin(now + n * 2) * 5, 178 - u * 34, 5 + u * 6, 4 + u * 5, `rgba(236,226,214,${0.3 * (1 - u)})`); } all(B, s, now); limb([[300, 240], [312, 132]], '#a87a48', 3); poly([[308, 132], [313, 114], [317, 133]], '#dfe3e2'); box(330, 232, 26, 7, '#8f5a3a', 2); limb([[348, 236], [354, 226]], '#c9a26a', 3); }); },
    run({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 1 }); lens(v, 1, () => { S.dust(250, now, 0.2); G.players(B.p, s, now, { after: (id, x, y, f, k, c, X, Y) => { if (id === 'b') { const x2 = X - 68; limb([[x2 - 14, Y - 84], [X + 24, Y - 84]], '#7a5030', 4); const cx = (X + x2) / 2 + 4, w = Math.sin(now * 9) * 2; poly([[cx - 17, Y - 80], [cx + 17, Y - 80], [cx + 15 + w, Y - 42], [cx - 15 + w, Y - 42]], '#7a2f4a'); limb([[cx - 16, Y - 64], [cx + 16, Y - 64]], '#e0a94c', 3); limb([[cx - 15 + w, Y - 46], [cx + 15 + w, Y - 46]], '#e0a94c', 3); } if (id === 'a') S.banner(X + 14, Y - 40, 60, '#c9503f', now, -1); } }); }); },
    shrine({ s, now, p, B }) {
      const v = cam(p, now); wash(['#3a2238', '#6e3a48', '#8f5048']);
      lens(v, 0.8, () => { for (let x = -1460; x < 1900; x += 120) { box(x, -500, 26, 730, '#7d4247'); box(x - 6, 20, 38, 12, '#c98a4a'); box(x - 3, 32, 32, 5, '#2f7f7a'); } box(-1500, -30, 3400, 14, '#c98a4a'); box(-1500, -14, 3400, 7, '#2f7f7a'); });
      lens(v, 1, () => { flat(226, '#6a4448'); for (let n = -12; n < 18; n++) limb([[n * 70, 226], [(n * 70 - 200) * 1.7 + 200, 380]], 'rgba(40,16,30,.22)', 1.6);
        box(-10, 96, 88, 132, '#c98a4a', 2); box(-2, 104, 72, 124, '#f3c990'); poly([[0, 232], [68, 232], [250, 330], [40, 330]], 'rgba(255,214,150,.24)'); glow(34, 170, 150, 0.4, '255,206,140');
        box(282, 212, 84, 20, '#8c7a78', 2); box(276, 206, 96, 8, '#b0a09a', 2); oval(322, 207, 30, 4, 'rgba(30,12,24,.25)'); dagon(322, 206, 1); limb([[307, 57], [313, 57]], '#4f4845', 2.6);
        limb([[234, 232], [234, 176]], '#c08a34', 4); poly([[222, 234], [246, 234], [234, 224]], '#c08a34'); S.oil(233, 176, 1, now, 1);
        if (B.p.gear) { const u = ramp(s, 2.4, 4); fade(ramp(s, 0.4, 1.6), () => { limb([[176, 244], [176, 172]], '#5a3626', 5); limb([[156, 180], [196, 180]], '#5a3626', 5); poly([[156, 178], [196, 178], [193, 222], [159, 222]], '#7a2f4a'); limb([[158, 196], [194, 196]], '#e0a94c', 3.4); limb([[159, 218], [193, 218]], '#e0a94c', 3.4); shield(206, 226, 0.6, 0.16); kspear(146, 246, 88, -0.08); }); }
        all(B, s, now); });
    },
    jabesh({ s, now, p, B }) { // back：抬着四副担架走回来
      const v = cam(p, now), t = B.p.back ? 'dawn' : 'day'; G.gate(v, now, { time: t }); if (B.p.back) lens(v, 1, () => { const X = lerp(-250, -20, ramp(s, 0, 9)); [['j3', 'j2', '#5f7a6a', '#486050'], ['j1', 'j4', '#a0603f', '#7d482d'], ['j2', 'j3', '#dba83a', '#b1822a'], ['j4', 'j1', '#7a2f4a', '#5c2137']].forEach(([a, b, c, d], i) => { const x = X + i * 142 - 100, y = 250 + (i % 2) * 6; for (const [w, u] of [[a, -56], [b, 56]]) person(w, x + u, y, { k: 0.92, face: 1, step: now * 4 + u + i, nod: 0.22, h1: [6, -80], h2: [3, -78] }); litter(x, y - 75, 0.92, c, d); }); }); lens(v, 1, () => all(B, s, now));
    },
    oak({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 0 }); lens(v, 1, () => { for (const [x, k] of [[-80, 1.1], [420, 1.2], [470, 1]]) S.house(x, 236, k, 0, '#c9a78a', '#a88670'); poly([[196, 246], [206, 150], [200, 60], [232, 60], [234, 150], [248, 246]], '#5d3d33'); limb([[214, 128], [150, 74]], '#5d3d33', 12); limb([[222, 120], [286, 66]], '#5d3d33', 12); for (const [x, y, r, c] of [[120, 60, 46, '#3f6a4c'], [312, 56, 48, '#3f6a4c'], [170, 26, 54, '#4a7a56'], [264, 22, 56, '#4a7a56'], [216, 0, 60, '#54885f'], [216, 58, 44, '#467352']]) oval(x + Math.sin(now * 0.7 + x) * 1.2, y, r * 1.1, r * 0.8, c); oval(222, 250, 34, 6, '#8a6a4a'); for (let n = 0; n < 9; n++) oval(196 + n * 6.4, 248 - (n % 3) * 3, 5, 3.6, n % 2 ? '#b09a7a' : '#97825f'); for (let n = 0; n < 5; n++) { const u = md(now * 0.07 + n / 5); oval(110 + n * 52 + Math.sin(now + n) * 12, 90 + u * 160, 3, 2, '#7f9a5a', now + n); } all(B, s, now); }); },
    witch({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'night', lit: B.p.lit ? 1 : 0 }); lens(v, 1, () => { if (B.p.lit) { poly([[296, 238], [334, 238], [330, 262], [252, 262]], 'rgba(255,206,130,.25)'); } all(B, s, now); }); },
    south({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'dusk' }); lens(v, 1, () => { S.well(150, 246, 0.9); for (const [x, y, k, f] of [[60, 254, 0.95, 1], [88, 260, 1, 1], [24, 262, 1, 1]]) S.sheep(x, y, k, now, '#e6c9b0', f, 0.5); all(B, s, now); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
