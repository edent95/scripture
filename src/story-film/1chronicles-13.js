// 《历代志上》第 13 章，「讲成故事」的写法：从路边一户人家看约柜出事的那一天。大家都说好；俄别以东把最小的孩子从屋顶上抱下来；鼓先停，一支号还在后面吹；然后那几个人朝他开着的门走来。三个月，他从怕它进来，到怕人把它接走。
// 约柜照示罗的舞台（shiloh-stage）；乌撒、亚希约、俄别以东的长相和撒母耳记下第 6 章一样。乌撒的死不画，只画停住的车。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';
import { shilohStage } from './shiloh-stage.js';

const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const lad = (cloth, shade, sash, more = {}) => C(FOLK.servant, cloth, shade, { sash, ...more });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK, uzzah: C(FOLK.brother, '#a8693a', '#82502b', { sash: '#e6d3a0', gown: 0 }), ahio: lad('#6f8f6a', '#547050', '#e6d3a0', { hair: '#3a231b' }), play1: lad('#8a6a86', '#6b5068', '#e0c890'), play2: lad('#c08a5a', '#9a6b42', '#3f5f6f'), play3: lad('#5f8fae', '#456f8c', '#f0c46a'),
  obed: C(FOLK.man, '#7f8f4a', '#626f37', { sash: '#c25b3a', wrap: '#e6d8b4', band: '#626f37', hair: '#5a4636', beard: '#5a4636' }), wife: C(FOLK.woman2, '#b8705a', '#935443', { wrap: '#eed9b8', band: '#935443' }),
  kid1: C(FOLK.child, '#c9a04a', '#a17d34', { gown: 0 }), kid2: C(FOLK.child, '#5f8f9a', '#48707a', { gown: 0 }), kid3: C(FOLK.child, '#d98a72', '#b06a55', {}), priestman: C(FOLK.servant, '#efe6d2', '#cabfa4', { sash: '#3f6aa8', turban: '#e9dcc0' }), old: C(FOLK.elder, '#7f6a4a', '#614f35', {}),
};
const BASE = { hall: { up: 0 }, road: { go: 0, roof: 1 }, spot: { trip: 0, go: 0, cx0: 0, far: 0 }, past: {}, rooms: { day: 0 }, yard: {}, door: { lamp: 0 } };
const KIDS = { a: { w: 'kid1', x: 296, y: 113, k: 0.62, f: -1, h1: [22, -86] }, b: { w: 'kid2', x: 330, y: 113, k: 0.56, f: -1 }, c: { w: 'kid3', x: 362, y: 113, k: 0.44, f: -1 } };
const SLEEP = { o: { w: 'obed', x: 206, y: 240, f: -1, sit: 1, seat: 18, nod: 0.1 }, w: { w: 'wife', x: 352, y: 242, f: -1, sit: 1, seat: 15, legs: 'cross', nod: 0.3 } };
const COUNCIL = { d: { w: 'davidking', x: 316, y: 236, f: -1, sit: 1, seat: 32, h1: [26, -44] }, a: { w: 'benaiah', x: 88, y: 246, f: 1 }, b: { w: 'joab', x: 132, y: 242, f: 1 }, c: { w: 'old', x: 184, y: 248, f: 1 }, e: { w: 'man', x: 44, y: 250, f: 1 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['大卫请来了千夫长', 'hall', 7, { cx: 200, cy: 146, z: 0.95, cast: COUNCIL }],
  ['上帝的约柜，在基列耶琳', 'past', 7, { cx: 200, cy: 158, z: 1.4 }],
  ['满屋子的人都点头', 'hall', 6, { cx: 128, cy: 144, z: 1.6, up: 1, cast: COUNCIL }],
  ['该怎么抬，那一天没有人问', 'hall', 7, { cx: 214, cy: 146, z: 1.15, up: 1, cast: { c: { h1: [24, -72] }, b: { h1: [26, -56] } } }],
  ['约柜要走的那条路边', 'road', 7, { cx: 236, cy: 156, z: 1.15, cast: { o: { w: 'obed', x: 206, y: 246, f: -1, h1: [18, -54], hold: 'staff' }, w: { w: 'wife', x: 318, y: 238, f: -1 } } }],
  ['孩子们爬上屋顶', 'road', 8, { cx: 316, cy: 96, z: 1.75, cast: { ...KIDS, o: { h1: [18, -54] } } }],
  ['大卫和以色列众人在上帝面前', 'road', 9, { cx: 180, cy: 156, z: 0.85, go: 1, cast: { ...KIDS, o: null, w: { w: 'wife', x: 318, y: 238, f: -1 } } }],
  ['俄别以东没有挥手', 'road', 8, { cx: 318, cy: 134, z: 1.75, cast: { ...KIDS, c: { w: 'kid3', x: 283, y: 138, k: 0.44, f: -1, h1: [14, -70] }, b: { ...KIDS.b, x: 346 }, a: { ...KIDS.a, x: 318, h1: undefined }, o: { w: 'obed', x: 262, y: 236, f: 1, h1: [16, -92], h2: [18, -100], nod: -0.14, stool: 1 } } }, true],
  ['队伍走到基顿的禾场', 'spot', 6, { cx: 214, cy: 150, z: 1, go: 1 }],
  ['牛绊了一下，车歪了', 'spot', 7, { cx: 196, cy: 166, z: 1.7, trip: 1, go: 0 }],
  ['从屋顶上看，先停的是', 'spot', 9, { cx: 150, cy: 156, z: 0.95, trip: 2 }],
  ['乌撒死在约柜旁边', 'spot', 6, { cx: 200, cy: 176, z: 1.6, trip: 3 }],
  ['大卫发怒了', 'spot', 7, { cx: 84, cy: 154, z: 1.7, trip: 3, cast: { d: { w: 'davidking', x: 66, y: 250, f: 1, h1: [10, -50], nod: 0.22 } } }],
  ['太阳往下落，那辆车还停在', 'spot', 7, { cx: 214, cy: 138, z: 0.72, trip: 3, far: 1, cast: {} }, true],
  ['大卫站得很远', 'spot', 7, { cx: 30, cy: 158, z: 1.5, trip: 3, far: 1, cast: { d: { w: 'davidking', x: 14, y: 254, f: 1, nod: 0.1 } } }],
  ['几个人离开路', 'door', 6, { cx: 226, cy: 150, z: 1.05, cast: { a: { w: 'benaiah', x: 176, from: 40, y: 248, f: 1, t: 5, pace: 6 }, b: { w: 'priestman', x: 132, from: -4, y: 244, f: 1, t: 5, pace: 6 }, d: { w: 'man', x: 92, from: -44, y: 250, f: 1, t: 5, pace: 6 }, o: { w: 'obed', x: 318, y: 238, f: -1 } } }],
  ['他身后是妻子，孩子', 'yard', 6, { cx: 200, cy: 152, z: 1.05, cast: { o: { w: 'obed', x: 130, y: 246, f: -1 }, w: { w: 'wife', x: 176, y: 242, f: -1 }, a: { w: 'kid1', x: 206, y: 246, k: 0.68, f: -1 }, b: { w: 'kid2', x: 230, y: 250, k: 0.6, f: -1 }, c: { w: 'kid3', x: 160, y: 252, k: 0.46, f: -1 } } }],
  ['他可以关门。书上记下来的', 'door', 9, { cx: 262, cy: 160, z: 1.5, cast: { a: null, b: null, d: null, o: { w: 'obed', x: 276, y: 246, f: -1, h1: [-26, -60] } } }],
  ['头一个晚上', 'rooms', 8, { cx: 206, cy: 146, z: 0.95, cast: SLEEP }],
  ['天亮了，他去数孩子', 'rooms', 7, { cx: 316, cy: 168, z: 1.7, day: 1, cast: { o: { w: 'obed', x: 262, y: 244, f: 1, sit: 0, lean: 0.3, h1: [34, -50 + 8] }, w: SLEEP.w } }],
  ['过了十天，两头母牛', 'yard', 8, { cx: 224, cy: 158, z: 1.25, calf: 1, cast: { b: { w: 'kid2', x: 150, y: 250, k: 0.6, f: 1, h1: [26, -60] }, a: { w: 'kid1', x: 118, y: 246, k: 0.68, f: 1 } } }, true],
  ['孩子们跑过那间屋子', 'rooms', 8, { cx: 110, cy: 164, z: 1.6, day: 1, cast: { c: { w: 'kid3', x: 142, from: 196, y: 246, k: 0.46, f: -1, t: 3, pace: 5, h1: [24, -34], lean: 0.2, hold: 'flower' } } }, true],
  ['过路的人看见他的牛', 'yard', 7, { cx: 200, cy: 148, z: 0.95, calf: 1, cast: { p: { w: 'man2', x: 60, y: 252, f: 1, h1: [30, -66] }, q: { w: 'man', x: 22, y: 248, f: 1 } } }, true],
  ['俄别以东把门口的灯添满油', 'door', 9, { cx: 262, cy: 152, z: 1.45, lamp: 1, cast: { o: { w: 'obed', x: 262, y: 242, f: 1, h1: [26, -76], hold: 'jug', t: 1 } } }, true],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), H = shilohStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, blaze, sky } = S;
  const md = (x) => ((x % 1) + 1) % 1;
  const COATS = ['#a8543a', '#5f8fae', '#c9a46a', '#7f8f5a', '#8a6a86', '#d8c9a8', '#4f7a72', '#b98a4a'], SKINS = ['#a26a44', '#94603d', '#b57c55'];
  /** 远处的一个人：一小块袍子加一个头；up 举着手 */
  const tiny = (x, y, k, n = 0, up = 0) => { const c = COATS[n % 8]; poly([[x - 3 * k, y - 14 * k], [x + 3 * k, y - 14 * k], [x + 4.4 * k, y], [x - 4.4 * k, y]], c); if (up) for (const e of [-1, 1]) limb([[x + e * 3 * k, y - 13 * k], [x + e * 6 * k, y - (17 + 3 * up) * k]], c, 1.8 * k); oval(x, y - 17.4 * k, 3 * k, 3.4 * k, SKINS[n % 3]); oval(x - 0.8 * k, y - 18.8 * k, 2.9 * k, 2.4 * k, n % 2 ? '#2a1c1a' : '#d9cdb0'); };
  /** 一片人：几排，从 x0 到 x1；bob 跟着音乐动，up 举手 */
  const crowd = (x0, x1, y, k, now, { rows = 2, gap = 15, bob = 0, up = 0, slope = 0 } = {}) => { for (let r = rows - 1; r >= 0; r--) for (let x = x0 + (r % 2) * gap * 0.5, n = r * 5; x < x1; x += gap, n++) { const q = RN[(n * 7 + r) % 400]; tiny(x + q * 5, y - r * 8 * k + q * 3 - (x - x0) * slope - bob * Math.abs(Math.sin(now * 5 + q * 6)) * 4, k * (0.92 + q * 0.16), n * 3 + r, up && q > 0.4 ? up * (0.6 + 0.4 * Math.sin(now * 5 + n)) : 0); } };
  /** 琴：底在 (x, y)，高约 42 */
  const lyre = (x, y, k, now, play = 0, rot = 0) => put(x, y, k, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -10); g.bezierCurveTo(e * 19, -20, e * 9, -32, e * 15, -44); g.strokeStyle = '#8a5030'; g.lineWidth = 4; g.lineCap = 'round'; g.stroke(); } limb([[-18, -41], [18, -41]], '#a8683a', 3.4); box(-13, -14, 26, 14, '#b8743f', 5); for (let n = 0; n < 6; n++) { const u = -7.5 + n * 3; limb([[u, -8], [u + play * Math.sin(now * 38 + n * 2) * 0.8, -25], [u, -41]], '#fbf0d0', 0.8); } }, rot);
  const drum = (x, y, k) => put(x, y, k, () => { oval(0, 0, 13, 13, '#8a4a2a'); oval(0, 0, 10.5, 10.5, '#f0dfbe'); });
  /** 银号，嘴在 (x, y)，往 f 那边斜着朝上 */
  const horn = (x, y, f = 1, k = 1) => put(x, y, k, () => { limb([[0, 0], [38, -14]], '#d9dee0', 3); poly([[34, -10], [47, -25], [52, -11], [36, -15]], '#eef1f0'); limb([[18, -7], [18, -1]], '#a83f4c', 2.4); }, 0, f);
  const shofar = (x, y, f = 1) => put(x, y, 1, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(20, 4, 30, -20); g.lineTo(39, -14); g.quadraticCurveTo(28, 14, 0, 3); g.closePath(); g.fillStyle = '#e6cf9c'; g.fill(); limb([[22, -4], [29, 1]], '#8a5a34', 2); }, 0, f);
  const disc = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 4, 11.4, '#c98a34'); oval(-0.8, 0, 2.6, 9.4, '#f0c46a'); });
  /** 乐手：kind lyre 琴、harp 瑟、drum 鼓、cym 钹、horn 号、shofar 羊角号；play 在奏 */
  const player = (kind, who, x, y, now, { f = 1, k = 1, step = null, play = 1, nod = 0 } = {}) => { const q = play * Math.sin(now * 6 + x * 0.05); put(x, y, k, () => {
    if (kind === 'cym') { const w = 5 + 5 * q; person(who, 0, 0, { step, h1: [22 + w, -80], h2: [20 - w, -78], nod: nod - 0.06 * play }); disc(23 + w, -82); disc(19 - w, -80); }
    else if (kind === 'horn' || kind === 'shofar') { person(who, 0, 0, { step, h1: [26, -88], h2: [18, -84], nod: nod - 0.14 }); (kind === 'horn' ? horn : shofar)(13, -90); }
    else if (kind === 'drum') { drum(20, -62, 1); person(who, 0, 0, { step, h1: [12 + 6 * q, -56], h2: [24, -52], nod }); }
    else { if (kind === 'harp') G.harp(20, -42, 0.95, 0.12); else lyre(20, -44, 0.9, now, play, 0.12); person(who, 0, 0, { step, h1: [15 + 4 * q, -60], h2: [13, -48], nod: nod + 0.08 * play * Math.sin(now * 3.4 + x) }); } }, 0, f); };
  const sword = (x, y, rot, h = 44) => put(x, y, 1, () => { limb([[0, 8], [0, 0]], '#5a3626', 4); limb([[-6, -1], [6, -1]], '#e0a040', 3.4); poly([[-3, -2], [3, -2], [2.6, -h + 6], [0, -h], [-2.6, -h + 6]], '#dfe6ea'); }, rot);
  const skin = (x, y, k = 1, full = 1) => put(x, y, k, () => { g.beginPath(); g.moveTo(-3, -13); g.bezierCurveTo(-6, -8, -15 * full - 2, -4, -12 * full - 1, 8); g.bezierCurveTo(-8, 17, 8, 17, 12 * full + 1, 8); g.bezierCurveTo(15 * full + 2, -4, 6, -8, 3, -13); g.closePath(); g.fillStyle = '#8a5636'; g.fill(); limb([[-4, -12], [4, -12]], '#e8cf9a', 2.4); limb([[-6 * full, 2], [-5 * full, 9]], '#b47c54', 2); });
  const flower = (x, y, k = 1) => put(x, y, k, () => { limb([[0, 8], [0, -4]], '#5f8a4a', 1.8); for (let n = 0; n < 5; n++) oval(Math.cos(n * 1.257) * 4, -6 + Math.sin(n * 1.257) * 4, 3, 3, '#c9445a'); oval(0, -6, 2.2, 2.2, '#f0c46a'); });
  /** 手里的东西，画在每个人后面；(x, y) 手，f 朝向，k 大小，(X, Y) 脚 */
  const heldBy = (now) => (id, x, y, f, k, c, X, Y) => { const h = c.hold; if (!h) return;
    if (h === 'spear') { limb([[x, y + 58 * k], [x, y - 56 * k]], '#8a5a34', 3.2 * k); poly([[x - 5 * k, y - 54 * k], [x, y - 74 * k], [x + 5 * k, y - 54 * k]], '#dfe5e8'); }
    if (h === 'staff') limb([[x, Y - 2], [x, y - 30 * k]], '#8a5a34', 3); if (h === 'goad') limb([[x - f * 6, y + 12], [x + f * 34, y - 34]], '#8a5a34', 3);
    if (h === 'bow') S.heldBow(x, y, 74 * k, f < 0 ? 1 : 0); if (h === 'sword') sword(x, y, f * 0.7); if (h === 'swordlow') sword(x, y, f * 2.5);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.8 * k, 1, f * 0.12); if (h === 'rolled') G.scroll(x, y + 1, 0.8 * k, 0, 0.5);
    if (h === 'skin') skin(x, y + 6, k); if (h === 'flower') flower(x, y - 3, 1.2);
    if (h === 'loaf') { oval(x + f * 3, y - 4, 10 * k, 5.4 * k, '#c98a45'); oval(x + f * 2, y - 5.6, 8 * k, 3.6 * k, '#e6b066'); }
    if (h === 'cake') { oval(x + f * 3, y - 4, 7 * k, 4 * k, '#8a4a5a'); for (const u of [-3, 1, 4]) oval(x + f * 3 + u, y - 5, 1.4, 1.2, '#4a2338'); }
    if (h === 'cord') { limb([[x, y], [x + f * 5, y + 14], [x + f * 2, y + 30]], '#e9d9a8', 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + f * 2, y + 3, 5 + n * 1.6, 8 + n, 0.3, 0, 6.28); g.strokeStyle = '#d9c68e'; g.lineWidth = 2; g.stroke(); } }
    if (h === 'lyre') lyre(X + f * 21 * k, Y - 44 * k, 0.9 * k, now, 0, f * 0.12); if (h === 'babe') { oval(x - f * 4, y - 3, 14, 8, '#efe5cf', -0.3 * f); oval(x + f * 7, y - 9, 6, 6.4, '#b57c55'); oval(x + f * 6, y - 13, 5, 3, '#2a1a18'); }
    if (h === 'comb') { box(x - 2, y - 9, 5, 12, '#e9dcc0', 1); for (let n = 0; n < 4; n++) limb([[x + f * 3, y - 8 + n * 3], [x + f * 8, y - 8 + n * 3]], '#e9dcc0', 1.4); }
    if (h === 'jar') S.jar(x + f * 4, y + 14, 0.6 * k); };
  const cart = (x, y, t, { shine = 0.4, load = 1 } = {}) => { const wheel = (u) => put(u, -17, 1, () => { oval(0, 0, 17, 17, '#8a5a34'); oval(0, 0, 14, 14, '#c2925c'); limb([[-13, 0], [13, 0]], '#8a5a34', 2.6); limb([[-5, -13], [-5, 13]], '#a87a48', 1.8); limb([[5, -13], [5, 13]], '#a87a48', 1.8); }, x * 0.058); put(x, y, 1, () => { wheel(32); box(-58, -36, 122, 9, '#d6a86c', 2); limb([[-57, -28], [62, -28]], '#a87a48', 2.4); for (const u of [-54, 58]) limb([[u, -36], [u, -48]], '#c2925c', 4); limb([[62, -32], [104, -40]], '#a87a48', 5); if (load) put(4 + t * 26, -36, 1, () => H.ark(0, 2, 0.86, { shine, pole: 58 }), t * 0.9); wheel(-30); }, t); };
  /** 牛，头朝右；q 前腿跪下去多少 */
  const ox = (x, y, k, now, go = null, q = 0, c = '#b8713f', d = '#8f5530', face = 1) => put(x, y, k, () => {
    const w = (n) => (go === null ? 0 : Math.sin(go + n) * 7); for (const [u, n, f] of [[-26, 0, 0], [18, 3, 1]]) limb([[u, -28 + 9 * q * f], [u + w(n) - 3 * q * f, -15 + 7 * q * f], [u + w(n) - 14 * q * f, -2]], d, 7.4);
    put(-26, -38, 1, () => { oval(28, 0, 36, 16, c); poly([[50, -13], [70, -24], [77, -7], [58, 13]], c); limb([[74, -19], [87, -8]], c, 13); oval(89, -6, 5.4, 5.4, '#e2bb9c'); limb([[70, -26], [68, -34], [73, -39]], '#efe3c8', 3.2); limb([[76, -25], [79, -33], [85, -36]], '#efe3c8', 3.2); oval(64, -20, 7.4, 3.4, d, 0.4); oval(24, -5, 12, 7, '#e8cfae'); limb([[-6, -6], [-13, 8], [-12, 24 + Math.sin(now * 1.4) * 3]], d, 3); }, 0.2 * q);
    for (const [u, n, f] of [[-18, 2, 0], [26, 5, 1]]) limb([[u, -28 + 9 * q * f], [u + w(n) + 5 * q * f, -14 + 8 * q * f], [u + w(n) - 10 * q * f, -2]], c, 7.4);
  }, 0, face);
  const hand = (now) => { const f0 = heldBy(now); return (id, x, y, f, k, c, X, Y) => { if (c.hold === 'jug') put(x + f * 4, y - 6, 1, () => S.jar(0, 14, 0.42), f * 1.2); if (c.stool) box(X - 18, Y, 36, 14, '#7a5236', 2); f0(id, x, y, f, k, c, X, Y); }; };
  const all = (B, s, now) => G.players(B.p, s, now, { after: hand(now) });
  const pome = (x, y, k, now) => put(x, y, k, () => { limb([[0, 0], [2, -40]], '#6b4a34', 8); limb([[2, -34], [-24, -60]], '#6b4a34', 4); limb([[2, -34], [28, -58]], '#6b4a34', 4); for (const [u, w, r] of [[-24, -62, 22], [26, -60, 23], [0, -78, 26], [-40, -40, 14], [42, -38, 15]]) oval(u + Math.sin(now + u) * 0.8, w, r, r * 0.86, '#5f8a4f'); for (const [u, w] of [[-34, -50], [-18, -56], [4, -62], [22, -48], [36, -56], [-44, -30], [46, -28], [-8, -88], [18, -80], [40, -18], [-40, -16]]) { limb([[u, w - 8], [u, w]], '#5a7a44', 1.6); oval(u, w + 3, 5.4, 5.6, '#c23f45'); poly([[u - 2, w + 7], [u, w + 12], [u + 2, w + 7]], '#e0706a'); } });
  const SPOT = { x: 150, y: 250 };
  return paint({
    hall({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: 'day' }); lens(v, 1, () => { const P = {}; for (const i in B.p.cast) { const c = B.p.cast[i]; P[i] = c && B.p.up && i !== 'd' ? { ...c, nod: 0.12 + 0.16 * Math.max(0, Math.sin(now * 3.2 + c.x)) } : c; } G.players({ ...B.p, cast: P }, s, now); }); },
    past({ s, now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'day', lamp: 0, fire: 0, door: 1 }); lens(v, 1, () => { H.ark(222, 238, 1, { shine: 0.45 }); for (let n = 0; n < 24; n++) { const u = md(now * 0.03 + RN[n]); oval(110 + RN[n + 20] * 200 + Math.sin(now * 0.5 + n) * 8, 90 + u * 150, 1.4, 1.4, 'rgba(255,236,190,.6)'); } limb([[288, 96], [326, 124]], 'rgba(230,226,216,.5)', 1.2); limb([[300, 88], [318, 132]], 'rgba(230,226,216,.5)', 1.2); limb([[286, 116], [330, 104]], 'rgba(230,226,216,.5)', 1.2); }); },
    road({ s, now, p, B }) { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => { all(B, s, now); if (B.p.go) { const X = lerp(-170, 30, ramp(s, 0, 9)); S.dust(40, now, 0.12); crowd(X - 420, X - 110, 262, 2.3, now, { rows: 3, gap: 19, bob: 1, up: 1 }); player('drum', 'play2', X + 236, 266, now, { step: now * 5 }); player('lyre', 'play1', X + 196, 262, now + 1, { step: now * 5 + 1 }); ox(X + 112, 268, 0.95, now, now * 5); cart(X, 268, 0, { shine: 0.5 }); person('uzzah', X + 40, 274, { face: 1, step: now * 5, h1: [22, -56] }); player('cym', 'play3', X - 96, 272, now, { step: now * 5 + 2 }); player('horn', 'priestman', X - 140, 268, now, { step: now * 5 + 3 }); } }); },
    spot({ s, now, p, B }) { // 禾场旁边的路。trip 1 绊倒 2 停住,一支号还在吹 3 空了
      const T = B.p.trip, far = B.p.far, v = cam(p, now); G.hills(v, now, { time: far ? 'dusk' : 'day', village: 1 }); const t = far ? G.tone('dusk') : (c) => c;
      lens(v, 1, () => { oval(330, 262, 120, 15, t('#dcc088')); for (const [x, k] of [[380, 1], [420, 0.8]]) poly([[x - 34 * k, 256], [x, 256 - 40 * k], [x + 34 * k, 256]], t('#e0b95a'));
        const go = B.p.go, X = go ? lerp(60, SPOT.x, ramp(s, 0, 6)) : SPOT.x, q = T === 1 ? ramp(s, 0.6, 1.4) : T ? 1 : 0, tilt = T === 1 ? 0.13 * ramp(s, 0.7, 1.5) : T >= 2 ? 0.05 : 0, step = go ? now * 5 : null;
        if (T < 3) { crowd(-420, X - 120, 252, 2.2, now, { rows: 3, gap: 19, bob: go, up: go }); }
        else { for (const [a, b] of [[-420, far ? -120 : 10], [far ? 350 : 330, 760]]) crowd(a, b, 246, 2.1, now, { rows: 2, gap: 18 }); }
        ox(X + 112, 252, 0.95, now, step, T === 1 ? q * (1 - 0.6 * ramp(s, 3, 5)) : 0); cart(X, 252, tilt, { shine: T === 1 ? 0.5 + 0.4 * ramp(s, 3, 5) : 0.5 });
        if (go) { person('uzzah', X - 4, 262, { face: 1, step, h1: [20, -56] }); person('ahio', X + 178, 258, { face: 1, step: now * 5 + 1, h1: [16, -56] }); player('drum', 'play2', X + 214, 262, now, { step: now * 5 + 2 }); }
        if (T === 1) { const r = ramp(s, 1.4, 2.6); person('uzzah', X + 6, 264, { face: 1, lean: 0.16 * r, h1: [lerp(20, 32, r), lerp(-56, -78, r)], h2: [lerp(14, 26, r), lerp(-50, -70, r)] }); person('ahio', X + 178, 258, { face: -1, h1: [26, -70 * r - 20], h2: [20, -58] }); }
        if (T === 2) { player('drum', 'play2', X + 214, 262, now, { play: 0 }); player('lyre', 'play1', X + 174, 258, now, { play: s < 2.4 ? 1 : 0 }); player('cym', 'play3', X - 92, 262, now, { play: s < 3.4 ? 1 : 0 }); if (s < 6.4) player('horn', 'priestman', X - 190, 264, now, { play: 1 }); else person('priestman', X - 190, 264, { face: 1, h1: [24, -44], nod: 0.1 }); if (s < 6.4) for (let n = 0; n < 3; n++) { const u = md(now * 0.8 + n / 3); limb([[X - 132 + u * 26, 150 - u * 9 - 7], [X - 124 + u * 26, 150 - u * 9 + 1]], `rgba(255,240,190,${0.8 * (1 - u)})`, 2.4); } }
        if (T === 3) { limb([[X + 150, 266], [X + 196, 262]], t('#8a5a34'), 3); disc(X - 60, 266, 0.9); }
        all(B, s, now); });
    },
    rooms({ s, now, p, B }) { // 剖开的屋子：左边约柜，右边一家人
      const day = p.day > 0.5, v = cam(p, now), t = day ? (c) => c : G.tone('night'); sky(day ? 'dawn' : 'night', v, now, { sun: day ? [40, 60, 14] : [40, 30, 10], hills: day ? ['#a8909a', '#8c7f7c'] : ['#28305a', '#20274b'] });
      lens(v, 1, () => { box(-1600, 238, 3600, 1100, t('#a8875f')); box(30, 78, 366, 162, t('#c9a980')); box(22, 66, 382, 15, t('#8a6442'), 2); box(30, 78, 11, 162, t('#8f6f4c')); box(385, 78, 11, 162, t('#8f6f4c')); box(228, 78, 10, 72, t('#8f6f4c')); box(228, 150, 10, 90, t('#a88560')); box(174, 78, 9, 72, t('#8f6f4c')); for (let n = 0; n < 14; n++) box(52 + RN[n] * 320, 92 + RN[n + 30] * 120, 20, 3, 'rgba(90,60,40,.18)', 1); box(70, 116, 24, 26, day ? '#f6d6a0' : '#22305c', 1); box(320, 112, 22, 24, day ? '#f6d6a0' : '#22305c', 1);
        H.ark(104, 238, 0.86, { shine: day ? 0.4 : 0.7, pole: 60 }); S.oil(196, 128, 0.9, now, day ? 0 : 1); if (day) { flower(152, 234, 1); flower(160, 236, 0.9); poly([[70, 142], [94, 142], [150, 238], [96, 238]], 'rgba(255,230,170,.22)'); }
        poly([[272, 240], [388, 240], [384, 232], [280, 232]], t('#7a4f5c')); if (B.p.cast.w) { for (const [x, c, d, k] of [[290, '#c9a04a', '#a17d34', 1], [316, '#5f8f9a', '#48707a', 0.9], [340, '#d98a72', '#b06a55', 0.7]]) { oval(x, 230 - 3 * k, 15 * k, (8 + Math.sin(now * 1.6 + x) * 0.6) * k, t(c)); oval(x - 14 * k, 228 - 3 * k, 6.4 * k, 6.4 * k, t('#a26a44')); oval(x - 15 * k, 225 - 3 * k, 6 * k, 4 * k, t('#2a1c1a')); } }
        all(B, s, now); if (!day) glow(196, 124, 130, 0.4); });
    },
    yard({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { S.house(-20, 240, 1.7, 0); limb([[-90, 230], [470, 230]], '#8a6442', 4); for (let x = -80; x < 480; x += 46) limb([[x, 240], [x, 218]], '#8a6442', 5); if (B.p.calf) pome(330, 246, 1.05, now); else { limb([[330, 246], [332, 204]], '#6b4a34', 8); for (const e of [-1, 1]) { limb([[332, 210], [332 + e * 28, 182]], '#6b4a34', 4); limb([[332 + e * 14, 196], [332 + e * 10, 170]], '#6b4a34', 3); oval(332 + e * 28, 178, 10, 8, '#7f9a66'); } } ox(270, 252, 0.95, now, null, 0, '#b8713f', '#8f5530', 1); if (!B.p.calf) ox(330, 266, 1, now, null, 0, '#a8623a', '#7f482b', -1); else { ox(214, 256, 0.5, now, now * 2, 0, '#c98650', '#a0643a', 1); ox(196, 268, 0.52, now + 1, null, 0, '#d9a066', '#b07a48', 1); } all(B, s, now); }); },
    door({ s, now, p, B }) { const v = cam(p, now), L = B.p.lamp; G.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { all(B, s, now); if (L) { box(282, 176, 16, 5, '#8a6442', 1); S.oil(290, 172, 1.2, now, 1); for (let n = 0; n < 3; n++) flower(300 + n * 9, 238 + (n % 2) * 3, 0.9); person('man2', lerp(-60, 60, ramp(s, 1, 9)), 262, { face: 1, step: now * 5 }); S.donkey(lerp(-130, -10, ramp(s, 1, 9)), 262, 1, now, { face: 1, load: 1, go: 1 }); } }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
