// 《历代志下》第 12 章，「讲成故事」的写法：埃及打来，罗波安走下台阶跪了下去；城保住了，墙上的金盾牌是他自己说出去的。
// 上帝说话只用上面来的光；攻城只画扬起的尘土和空了的城。布景在 kings-stage.js、judah-stage.js；埃及的队伍、搬空的院子、打铜的作坊写在本章。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { assyria, judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const LOOKS = {
  shemaiah: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#e6dcc2', top: '#e6dcc2', shade: '#bfb390', sash: '#7a5236', wrap: undefined }), abijam: Q('rehoboam', { hair: '#241a1a', beard: '#241a1a', cloth: '#b0793a', top: '#b0793a', shade: '#8a5c28' }),
  jero: Q('jeroboam', {}), egyptian: Q('taskmaster', {}), shishak: Q('pharaoh', {}), smith: Q('servant', { cloth: '#7c6a5a', top: '#705f51', shade: '#63533f', sash: '#c25b3a' }), rehobare: Q('rehoboam', { crown: 0 }),
  c1: Q('man', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#7f8a90', top: '#7f8a90', shade: '#5f6a70', sash: '#8a5a34' }), c2: Q('man', { skin: '#a26a44', hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#9a8468', top: '#9a8468', shade: '#77644c', sash: '#4f5f6a' }), c3: Q('man', { hair: '#4a3024', beard: '#4a3024', cloth: '#8a7f74', top: '#8a7f74', shade: '#6a6058', sash: '#a8543a', turban: '#b9a88a' }),
  scribe: Q('taskmaster', { cloth: '#f1ead8', top: '#f1ead8', shade: '#cfc5ae' }),
};
const KING = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, CAPS = { c1: { x: 170, f: 1, nod: 0.2 }, c2: { x: 128, f: 1, nod: 0.24 }, c3: { x: 88, f: 1, nod: 0.18 } };
const KNEEL = { sit: 1, seat: 7, lean: 0.24, nod: 0.3 }, BSH = { hold: 'bsh', carry: 1, h1: [18, -50] };
const BASE = { court: { gold: 1, li: 0 }, egypt: { x: 0 }, wall: {}, fall: { n: 0 }, shechem: {}, gate: {}, haul: { gone: 0 }, forge: {}, walk: {}, guard: {}, street: {}, war: {}, tomb: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['犹大王罗波安现在什么都有了', 'court', 7, { cx: 214, cy: 142, z: 1.05, cast: { rehoboam: { ...KING }, courtier: { x: 170, f: 1 }, courtier2: { x: 124, f: 1 } } }],
  ['擦得能照见人', 'court', 7, { cx: 146, cy: 96, z: 2.3, shine: 1 }],
  ['第五年，南边扬起了尘土', 'egypt', 9, { cx: 206, cy: 146, z: 1.05 }],
  ['罗波安的城就是为了这一天修的', 'wall', 7, { cx: 200, cy: 150, z: 1.2, cast: { kguard: { x: 210, f: 1, hold: 'spsh', h1: [15, -58] }, g2: { w: 'kguard', x: 154, f: 1, hold: 'spsh', h1: [15, -58] }, g3: { w: 'kguard', x: 98, f: 1, hold: 'spsh', h1: [15, -58] } } }],
  ['早上来报，丢了一座', 'fall', 9, { cx: 204, cy: 146, z: 1.1, n: 1 }],
  ['来到耶路撒冷', 'egypt', 8, { cx: 214, cy: 146, z: 1.2, city: 1 }, true],
  ['各城的首领逃进了王宫', 'court', 7, { cx: 170, cy: 152, z: 1.45, gold: 1, cast: { rehoboam: { ...KING }, c1: { x: 190, from: 40, t: 3, f: 1 }, c2: { x: 146, from: 0, t: 3.2, f: 1 }, c3: { x: 100, from: -40, t: 3.4, f: 1 } } }, true],
  ['先知示玛雅进来了', 'court', 7, { cx: 178, cy: 150, z: 1.2, cast: { c1: { x: 62, d: 0, f: 1 }, c2: { x: 24, f: 1 }, c3: { x: 262, y: 246, f: -1 }, shemaiah: { x: 170, from: -60, t: 4, f: 1 } } }],
  ['你们离弃了我', 'court', 8, { cx: 200, cy: 144, z: 1.75, li: 0.8, cast: { shemaiah: { h1: [28, -78], h2: [18, -56] } } }],
  ['他想起了示剑', 'shechem', 8, { cx: 256, cy: 146, z: 1.35, cast: { rehoboam: { x: 326, y: 200, f: -1, h1: [34, -76] }, jero: { x: 204, y: 252, f: 1, h1: [28, -66], h2: [22, -62] }, elder: { x: 156, y: 248, f: 1, h1: [24, -62] } } }],
  ['现在他站起来，走下台阶', 'court', 9, { cx: 218, cy: 160, z: 1.45, down: 1, cast: { c1: { x: 122, f: 1, ...KNEEL, d: 5, t: 1 }, c2: { x: 78, f: 1, ...KNEEL }, c3: { x: 268, y: 246, f: -1, ...KNEEL }, shemaiah: { x: 164, f: 1 } } }, true],
  ['「耶和华是公义的。」他和首领们', 'court', 8, { cx: 206, cy: 186, z: 2.3, down: 2, cast: { c1: { x: 122, f: 1, ...KNEEL }, c2: { x: 78, f: 1, ...KNEEL }, c3: { x: 268, y: 246, f: -1, ...KNEEL }, shemaiah: null } }],
  ['又有话临到示玛雅', 'court', 8, { cx: 176, cy: 144, z: 1.35, down: 2, li: 1, cast: { c1: { x: 78, f: 1, ...KNEEL }, c2: { x: 34, f: 1, ...KNEEL }, c3: { x: 280, y: 246, f: -1, ...KNEEL }, shemaiah: { x: 142, f: 1, h1: [22, -58], h2: [18, -54] } } }, true],
  ['城门一打开', 'gate', 8, { cx: 206, cy: 148, z: 1.12, cast: { rehobare: { x: 158, f: 1, nod: 0.24 }, shishak: { x: 246, from: 330, t: 5, f: -1, go: 1, pace: 3 }, e1: { w: 'egyptian', x: 296, from: 380, t: 5, f: -1, go: 1, pace: 3, hold: 'spear', carry: 1, h1: [18, -58] }, e2: { w: 'egyptian', x: 338, from: 422, t: 5, f: -1, go: 1, pace: 3, hold: 'spear', carry: 1, h1: [18, -58] } } }],
  ['埃及人先搬圣殿的库房', 'haul', 9, { cx: 206, cy: 148, z: 1.05, gone: 1, cast: { e1: { w: 'egyptian', x: 40, from: 250, t: 9, f: -1, go: 1, pace: 5, hold: 'gold', carry: 1, h1: [22, -58] }, e2: { w: 'egyptian', x: 106, from: 316, t: 9, f: -1, go: 1, pace: 5, hold: 'box', carry: 1, h1: [22, -54] }, e3: { w: 'egyptian', x: 176, from: 386, t: 9, f: -1, go: 1, pace: 5, hold: 'gold', carry: 1, h1: [22, -58] } } }],
  ['示撒的官员拿着单子', 'court', 7, { cx: 190, cy: 146, z: 1.6, bare: 1, cast: { rehobare: { x: 236, f: -1 }, scribe: { x: 168, f: 1, hold: 'roll', h1: [24, -56], h2: [18, -52], nod: 0.2 }, e1: { w: 'egyptian', x: 110, f: 1, hold: 'spear', h1: [18, -58] } } }, true],
  ['还有墙上的金盾牌', 'court', 8, { cx: 176, cy: 112, z: 1.5, cast: { rehobare: { h1: [30, -98], nod: -0.12 }, scribe: { f: -1, nod: -0.2 } } }],
  ['罗波安叫人打了一批铜盾牌', 'forge', 8, { cx: 204, cy: 154, z: 1.35, cast: { smith: { x: 158, f: 1, lean: 0.24 }, kguard: { x: 306, f: -1, ...BSH } } }],
  ['王上圣殿的时候才拿出来', 'walk', 8, { cx: 206, cy: 146, z: 1.12, cast: { rehoboam: { x: 226, from: 110, t: 9, f: 1, go: 1, pace: 4 }, kguard: { x: 290, from: 174, t: 9, f: 1, go: 1, pace: 4, ...BSH }, g2: { w: 'kguard', x: 162, from: 46, t: 9, f: 1, go: 1, pace: 4, ...BSH }, g3: { w: 'kguard', x: 112, from: -4, t: 9, f: 1, go: 1, pace: 4, ...BSH } } }],
  ['铜要常常擦', 'guard', 7, { cx: 196, cy: 152, z: 1.7, cast: { kguard: { x: 170, f: 1, sit: 1, seat: 24, nod: 0.2 } } }],
  ['清早的街上，还有人在磨面', 'street', 8, { cx: 196, cy: 152, z: 1.2, cast: { woman: { x: 236, f: -1, sit: 1, seat: 8, lean: 0.3, nod: 0.2 }, man2: { x: 100, from: 170, t: 8, f: -1, go: 1, pace: 4, hold: 'staff', carry: 1, h1: [20, -56] } } }],
  ['罗波安一共作王十七年', 'court', 7, { cx: 256, cy: 138, z: 1.45, bare: 2, time: 'dusk', cast: { rehoboam: { ...KING, h1: [16, -40] } } }, true],
  ['示玛雅来过两次', 'gate', 7, { cx: 196, cy: 150, z: 1.5, five: 1, cast: { shemaiah: { x: 176, f: 1, h1: [30, -76] }, rehoboam: { x: 256, f: -1, nod: 0.14 } } }, true],
  ['其余的日子，他是怎么过的', 'court', 8, { cx: 200, cy: 138, z: 1.1, bare: 2, time: 'night', cast: { rehoboam: { ...KING, nod: 0.16 } } }, true],
  ['打打停停，一直到老', 'war', 7, { cx: 206, cy: 146, z: 1.1 }],
  ['他死了，葬在大卫城里', 'tomb', 7, { cx: 206, cy: 148, z: 1.25, cast: { abijam: { x: 156, f: 1, nod: 0.24 }, courtier: { x: 104, f: 1, nod: 0.24 } } }],
  ['新王登基那天', 'court', 8, { cx: 196, cy: 146, z: 1.2, bare: 2, up: 1, cast: { courtier: { x: 118, f: 1, bow: 0.3 }, courtier2: { x: 72, f: 1, bow: 0.3 } } }, true],
  ['从上面踩了过去', 'court', 9, { cx: 214, cy: 214, z: 2.6, bare: 2, up: 2, li: 0 }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g, crowd } = P, { poly, limb, box, oval, glow, put, lens, person, cam, flat, blaze } = S;
  /** 一片兵：矛尖在动 */
  const host = (x0, x1, y, k, now, [c, d, b], { rows = 3, step = 13, walk = 0, t = (q) => q } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + r * 5, n = 0; x < x1; x += step * k, n++) S.soldier(x + RN[(n + r * 40) % 400] * 3, y + r * 7 * k - (walk ? Math.abs(Math.sin(now * 5 + n)) * 1.2 : 0), k, t(c), t(d)); if (b) for (let x = x0 + 20; x < x1; x += 130 * k) S.banner(x, y, 40 * k, t(b), now + x); };
  /** 大盾牌，正中 (x, y) */
  const shield = (x, y, k = 1, c = '#8c5a34') => put(x, y, k, () => { box(-15, -27, 30, 54, '#4a2f24', 9); box(-12.4, -24.4, 24.8, 48.8, c, 7); limb([[0, -22], [0, 22]], '#d9b060', 2.6); limb([[-11, 0], [11, 0]], '#d9b060', 2.6); oval(0, 0, 6, 6, '#e8c47a'); });
  /** 散在地上的盾、矛、盔 */
  const strewn = (x0, x1, y0, y1, n, k, t = (c) => c) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, RN[i + 10]), y = lerp(y0, y1, RN[i + 70]), q = k * (0.7 + (y - y0) / (y1 - y0 + 1) * 0.5), z = i % 4; put(x, y, q, () => { if (z === 0) { oval(0, 0, 13, 5, t('#8a5a34')); oval(0, -1.4, 10, 3.6, t('#b98a4a')); oval(0, -2, 3, 1.4, t('#e0b060')); } else if (z === 1) { limb([[-28, 2], [26, -3]], t('#7a5236'), 2.4); poly([[26, -6], [36, -3.6], [26, 0]], t('#e6dcc0')); } else if (z === 2) { limb([[-20, 0], [18, -9]], t('#d8b777'), 2); poly([[18, -9], [30, 2], [8, 3], [2, -5]], t('#a8433f')); } else { oval(0, -4, 8, 6, t('#b88f42')); limb([[-8, -2], [8, -2]], t('#8a6430'), 2); } }, (RN[i + 130] - 0.5) * 0.5); } };
  /** 坟墓的石门 */
  const tombDoor = (x, y, k, t, open = 0) => put(x, y, k, () => { poly([[-44, 0], [-38, -40], [-18, -58], [20, -60], [40, -40], [46, 0]], t('#a8947a')); poly([[8, -60], [20, -60], [40, -40], [46, 0], [18, 0]], t('#8f7c64')); box(-18, -36, 32, 36, '#33262c', 2); if (!open) { oval(-2, -16, 17, 17, t('#c4ae8c')); oval(-2, -16, 12, 12, t('#b39c7a')); } else { oval(24, -14, 14, 14, t('#c4ae8c')); } });
  /** 往上飘的烟 */
  const puff = (x, y, now, { n = 7, h = 130, w = 20, a = 0.4, c = '90,74,74', drift = 26 } = {}) => { for (let i = 0; i < n; i++) { const u = m1(i / n + now * 0.07); oval(x + u * drift + Math.sin(now * 0.5 + i) * 4, y - u * h, w * (0.4 + u), w * (0.32 + u * 0.7), `rgba(${c},${a * (1 - u)})`); } };
  /** 演员手里、头上、肩上的东西 */
  const extra = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (c.crowned) put(X + f * (c.sit ? -3 : 1) * k, Y - (c.sit ? (c.seat ?? 14) + 61 : 108) * k, k * 0.98, () => { poly([[-13, 2], [-15, -11], [-8, -5], [0, -15], [8, -5], [15, -11], [13, 2]], '#f0b451'); limb([[-13, 1], [13, 1]], '#fbe3a0', 3); oval(0, -3, 2, 2, '#c2413c'); }, 0.14 * f);
    if (c.pack) { oval(X - f * 15, Y - 70 * k, 14 * k, 17 * k, '#a88a5a'); limb([[X - f * 22, Y - 82 * k], [X + f * 5, Y - 74 * k]], '#6b4a2c', 2.4); }
    if (h === 'babe') { oval(x - f * 3, y - 1, 13 * k, 7.6 * k, '#f1ead8', -0.25 * f); oval(x + f * 7, y - 7, 5 * k, 5 * k, '#b57c55'); }
    else if (h === 'kid') person('child', X - f * 2, Y - 88 * k, { k: 0.5, face: f, sit: 1, seat: 5, h1: [19, -34], breath: 0 });
    else if (h === 'stone') { box(X - 24, Y - 128 * k, 48, 26, '#dcc7a0', 3); box(X - 24, Y - 109 * k, 48, 7, '#bfa67c', 2); }
    else if (h === 'pot') { oval(x + f * 3, y - 6, 13 * k, 11 * k, '#5a4a44'); box(x + f * 3 - 13 * k, y - 16 * k, 26 * k, 4, '#7a6a60', 2); g.beginPath(); g.arc(x + f * 3, y - 15 * k, 10 * k, Math.PI, Math.PI * 2); g.strokeStyle = '#7a6a60'; g.lineWidth = 2; g.stroke(); }
    else if (h === 'jug') S.jar(x + f * 2, y + 14 * k, 0.72 * k); else if (h === 'cup') G.cup(x + f * 3, y + 3, 0.9 * k);
    else if (h === 'whip') { limb([[x, y + 5], [x + f * 9, y - 16]], '#5d3a28', 4); g.beginPath(); g.moveTo(x + f * 9, y - 16); g.bezierCurveTo(x + f * 40, y - 52, x + f * 52, y + 6, x + f * 30, y + 22); g.strokeStyle = '#3a2620'; g.lineWidth = 2.4; g.stroke(); for (const [a, b] of [[30, -26], [40, -12], [40, 6]]) limb([[x + f * a - 3, y + b - 3], [x + f * a + 3, y + b + 3]], '#c9cdd2', 2); }
    else if (h === 'lyre') put(x + f * 3, y - 2, 0.95 * k, () => { poly([[-9, 8], [9, 8], [11, 18], [0, 22], [-11, 18]], '#a8703c'); limb([[-9, 10], [-13, -12], [-9, -20]], '#a8703c', 3); limb([[9, 10], [13, -12], [9, -20]], '#a8703c', 3); limb([[-14, -18], [14, -18]], '#d9a55a', 3); for (const u of [-6, -2, 2, 6]) limb([[u, -17], [u * 0.8, 11]], '#fbf5e6', 0.9); }, f * 0.12);
    else if (h === 'trumpet') { limb([[x - f * 8, y - 2], [x + f * 26, y - 14]], '#d9dbe0', 3); poly([[x + f * 24, y - 18], [x + f * 38, y - 26], [x + f * 40, y - 10], [x + f * 26, y - 10]], '#d9dbe0'); }
    else if (h === 'bag') { poly([[x - 9 * k, y + 4 * k], [x + 9 * k, y + 4 * k], [x + 6 * k, y - 8 * k], [x - 6 * k, y - 8 * k]], '#8a5a34'); oval(x, y + 3 * k, 10 * k, 6 * k, '#8a5a34'); limb([[x - 6 * k, y - 8 * k], [x + 6 * k, y - 8 * k]], '#e0b060', 2.4); }
    else if (h === 'keys') { g.beginPath(); g.arc(x, y + 5, 6, 0, Math.PI * 2); g.strokeStyle = '#c9a24a'; g.lineWidth = 2; g.stroke(); for (const u of [-6, 0, 6]) { limb([[x + u * 0.6, y + 10], [x + u * 1.3, y + 26]], '#a8843f', 2.6); limb([[x + u * 1.3, y + 25], [x + u * 1.3 + 5, y + 24]], '#a8843f', 2.4); } }
    else if (h === 'knife') { limb([[x, y], [x + f * 5, y - 3]], '#6b4530', 4); limb([[x + f * 5, y - 3], [x + f * 15, y - 9]], '#dfe3e6', 3); }
    else if (h === 'gsh' || h === 'bsh') shield(x + f * 2, y + 4, 0.8 * k, h === 'gsh' ? '#f0b451' : '#a85a34');
    else if (h === 'spsh') { P.spear(x, Y, 118 * k); shield(X - f * 1, Y - 52 * k, 0.86 * k, c.shc ?? '#8c5a34'); }
    else if (h === 'upside') { limb([[x, Y - 8], [x, Y - 122 * k]], '#7a5236', 2.8); poly([[x, Y + 8], [x + 5, Y - 9], [x - 5, Y - 9]], '#e6dcc0'); }
    else if (h === 'broom') { limb([[x - f * 4, y - 26], [x + f * 8, y + 32]], '#8a6442', 3); poly([[x + f * 6, y + 28], [x + f * 12, y + 28], [x + f * 20, y + 48], [x + f * 2, y + 48]], '#d0ac5c'); }
    else P.after(id, x, y, f, k, c, X, Y); };
  /** 画演员表 */
  const act = (B, s, now, o = {}) => G.players(B.p, s, now, { after: extra, ...o });
  /** 平常的石头屋子，盖满；(c 墙 d 石缝 f 地) */
  const cellar = (c = '#c4a47c', d = '#b3936a', f = '#9c7a56') => { box(-1600, -900, 3600, 1140, c); for (let r = 0; r < 8; r++) for (let n = -14; n < 26; n++) if (RN[(n + 14) * 8 + r] > 0.42) box(n * 58 + (r % 2) * 28, 22 + r * 27, 48, 21, d, 3); box(-1600, -900, 3600, 914, '#4c342a'); for (let n = -14; n < 26; n++) box(n * 60, 10, 16, 12, '#6d4a38', 1); box(-1600, 236, 3600, 1100, f); box(-1600, 236, 3600, 3, '#6a4e38'); for (let n = 0; n < 24; n++) oval(-500 + RN[n + 8] * 1400, 250 + RN[n + 44] * 40, 20, 2, 'rgba(60,40,30,.16)'); };
  /** 车马扬起的土：几团淡黄的影子慢慢散开 */
  const haze = (x, y, k, now, a = 0.3, c = '236,208,164') => { for (let i = 0; i < 4; i++) { const u = m1(i / 4 + now * 0.13); oval(x + (i - 1.5) * 16 * k, y - u * 34 * k, (16 + u * 26) * k, (7 + u * 13) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  const AS = assyria(S, G);
  /** 走上（下）宝座的台阶：先平地，再一级级 */
  const stairs = (u) => { const x = lerp(196, COURT.seat - 10, u), q = cl((x - 224) / 70); return [x, lerp(COURT.floor, COURT.dais, Math.ceil(q * 6) / 6)]; };
  return paint({
    /** 宫里。bare 1 还挂着金盾牌、2 换成空墙；down 罗波安走下来跪；up 新王走上去 */
    court: ({ s, now, p, B }) => { const v = cam(p, now), q = B.p; G.court(v, now, { time: q.time ?? 'day', shields: q.bare === 2 ? 'none' : 'gold', lamps: q.time === 'night' ? 1 : 0 }); lens(v, 1, () => { if (q.shine) { const u = m1(now * 0.22) * 520 - 100; for (let n = 0; n < 3; n++) { g.save(); g.globalAlpha = 0.24; poly([[u + n * 26, -40], [u + n * 26 + 12, -40], [u + n * 26 - 40, 240], [u + n * 26 - 52, 240]], '#fff4c8'); g.restore(); } } if (q.li) S.above(q.cast.shemaiah?.x ?? 170, 240, p.li, now);
      if (q.down) { const u = q.down > 1 ? 1 : ramp(s, 1, 4.6), [x, y] = stairs(1 - u), k = q.down > 1 ? 1 : ramp(s, 5, 6); if (q.down === 1 && s < 1) person('rehoboam', KING.x, KING.y, { face: -1, k: 1.04, h1: [14, -44] }); else person('rehoboam', x + 14, y, { face: -1, k: 1.04, step: u > 0.01 && u < 0.99 ? now * 5 : null, sit: k > 0.5 ? 1 : 0, seat: 7, lean: 0.26 * k, nod: 0.34 * k, h1: [18, -44], h2: [14, -40] }); }
      act(B, s, now);
      if (q.up) { const one = q.up > 1, u = one ? 0 : ramp(s, 1, 6.5), x = one ? lerp(130, 330, cl(s / 9)) : 0, [a, b] = stairs(u), X = one ? Math.min(x, 268) : a, Y = one ? stairs((X - 196) / (COURT.seat - 206))[1] : b; if (one) { oval(210, 243, 34, 4.4, 'rgba(255,240,196,.5)'); limb([[178, 243], [242, 243]], 'rgba(120,84,50,.4)', 1.4); } person('abijam', X, X < 224 ? 240 : Y, { face: 1, k: 1.05, step: (one ? x < 268 : u < 0.99 && u > 0.01) ? now * 4.6 : null, h1: [14, -44] }); } }); },
    /** 埃及的队伍，前面战车，后面数不清的人；city 到了耶路撒冷 */
    egypt: ({ s, now, p, B }) => { const v = cam(p, now), c = B.p.city; G.hills(v, now, { time: c ? 'dusk' : 'day', dry: 0.9, village: 0 }); const t = G.tone(c ? 'dusk' : 'day'); lens(v, 0.7, () => { for (let n = 0; n < 12; n++) oval(-240 + n * 56 + Math.sin(now * 0.5 + n) * 7, 192 - (n % 3) * 12, 54, 24, `rgba(233,208,166,${0.22 + 0.05 * (n % 3)})`); if (c) { box(336, 92, 220, 118, t('#d8c196')); G.merlons(334, 560, 93, 1, t('#d8c196')); box(328, 72, 34, 138, t('#e2cfa6')); G.merlons(326, 366, 73, 0.8, t('#e2cfa6')); box(400, 150, 34, 60, t('#6d3f27'), 2); } }); lens(v, 1, () => { flat(228, t('#cdb27a')); host(-420, c ? 250 : 420, 234, 1.7, now, ['#f1ead8', '#3a2a22', '#c2413c'], { rows: 3, step: 13, walk: c ? null : now * 5, t }); for (let n = 0; n < 3; n++) { const x = (c ? 90 : 60) + n * 118 + (c ? 0 : s * 9) - 60; if (c && n > 1) continue; G.chariot(x, 258, 0.86, c ? 0 : now, { go: c ? 0 : 1, c: n % 2 ? '#c2413c' : '#e0a040', horse: '#5a3a2e', rider: () => person(n === 1 ? 'shishak' : 'egyptian', 2, 0, { lean: 0.16, h1: [28, -52], breath: 0 }) }); } for (let n = 0; n < 6; n++) haze(-20 + n * 70, 264, 0.9, now + n, 0.4); }); },
    wall: ({ s, now, p, B }) => { const v = cam(p, now); P.rampart(v, now, { time: 'day' }); lens(v, 1, () => { box(-60, 206, 700, 34, '#d9c197'); act(B, s, now); }); },
    /** 山上三座城，一座接一座暗下去；送信的人往这边跑 */
    fall: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 0 }); lens(v, 1, () => { for (const [x, y, k, a] of [[76, 184, 0.62, 1.2], [206, 172, 0.56, 4.4], [332, 184, 0.62, 99]]) { const u = ramp(s, a, a + 1.4); AS.hillcity(x, y, k, now, { time: 'dusk', lit: u < 0.5, ruin: u > 0.5 }); if (u > 0) for (let n = 0; n < 3; n++) puff(x - 20 + n * 20, y - 20, now + n * 3, { a: u * 0.4, h: 90, w: 13 }); } box(-1600, 238, 3600, 30, G.tone('dusk')('#dcc594')); for (const [w, a, x0, x1] of [['c1', 0.4, 60, 300], ['c2', 4, 20, 214]]) { const u = cl((s - a) / 5); if (s > a) person(w, lerp(x0, x1, u), 256, { face: 1, k: 1, step: u < 1 ? now * 8 : null, lean: u < 1 ? 0.22 : 0.3, h1: [24, -58] }); } }); },
    shechem: ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.3, village: 1 }); lens(v, 1, () => { flat(222, '#c4ad76'); box(280, 200, 150, 44, '#d9c49a', 2); box(272, 220, 166, 26, '#c4ac7e', 2); for (let n = 0; n < 7; n++) box(284 + n * 21, 224 + (n % 2) * 9, 17, 7, '#ad9468', 1); limb([[280, 200], [430, 200]], '#efe0bd', 3); crowd(-320, 240, 230, 0.72, now, { rows: 2, step: 27 }); act(B, s, now); }); },
    gate: ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { if (B.p.five) host(-460, 116, 236, 2, now, ['#4f6a86', '#3a2a22', '#3f6f9f'], { rows: 2, step: 13 }); act(B, s, now); }); },
    /** 圣殿的院子，东西一车一车往外走 */
    haul: ({ s, now, p, B }) => { const v = cam(p, now); G.temple(v, now, { time: 'dusk', doors: 1, smoke: 0 }); lens(v, 1, () => { P.cart(330 - s * 22, 268, 1.05, now, { face: -1, go: 1, load: 'chest' }); act(B, s, now); }); },
    /** 打铜的作坊 */
    forge: ({ s, now, p, B }) => { const v = cam(p, now); cellar('#8a6a54', '#7a5c48', '#6a4c3a'); lens(v, 1, () => {}); lens(v, 1, () => { glow(70, 200, 170, 0.55, '255,170,80'); poly([[30, 240], [38, 176], [104, 176], [112, 240]], '#5a4438'); box(54, 202, 34, 38, '#2a1c18', 3); blaze(71, 238, 26, 26, now); for (let n = 0; n < 4; n++) shield(262 + n * 38, 96, 1.05, '#a85a34'); box(240, 118, 160, 5, '#5a3a28', 1); box(186, 214, 40, 28, '#6d4a34', 3); box(180, 206, 52, 9, '#4f4a4c', 2); shield(206, 200, 0.9, '#c8703e'); const u = Math.max(0, Math.sin(now * 5)); act(B, s, now); const hx = 178, hy = 178 - u * 40; limb([[166, 176], [hx, hy + 6]], '#a26a44', 8); limb([[hx, hy + 6], [hx + 26, hy + 6]], '#8a6442', 4); box(hx + 22, hy - 3, 11, 19, '#6a6468', 2); if (u < 0.12) for (let n = 0; n < 5; n++) oval(206 + Math.cos(n * 1.3 + 3.4) * 20, 192 - RN[n] * 20, 1.7, 1.7, '#ffe19a'); }); },
    walk: ({ s, now, p, B }) => { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 0.6, smoke: 0.7 }); lens(v, 1, () => act(B, s, now)); },
    /** 护卫房：架子上一排铜盾牌，有人在擦 */
    guard: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#a98d78', '#9a7e6a', '#80644e'); for (const y of [104, 158]) { box(222, y + 20, 200, 6, '#6d3f27', 1); for (let n = 0; n < 5; n++) shield(244 + n * 38, y, 1.05, (n + (y > 120)) % 3 ? '#8a4c30' : '#b8683c'); } G.stool(170, 241); act(B, s, now); shield(208, 196, 1.35, '#b8683c'); const u = Math.sin(now * 4); limb([[182, 180], [206 + u * 8, 194 + Math.cos(now * 4) * 5]], '#a26a44', 8); oval(209 + u * 8, 194 + Math.cos(now * 4) * 5, 8, 6, '#ead9b0'); }); },
    street: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'dawn', lit: 0 }); lens(v, 1, () => { oval(200, 243, 26, 8, '#8f8478'); oval(200, 238, 20, 6, '#b5a898'); limb([[208, 236], [212, 222]], '#7a5236', 3.4); for (let n = 0; n < 5; n++) S.sheep(-20 + n * 26 - s * 9 + 50, 250 + (n % 2) * 9, 0.84, now, '#f2ead9', -1, 0); act(B, s, now); }); },
    war: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.6, village: 0 }); const t = G.tone('dusk'), u = Math.sin(now * 0.7) * 16; lens(v, 1, () => { flat(228, t('#b5a46c')); host(-460, 116 + u, 240, 2, now, ['#4f6a86', '#3a2a22', '#3f6f9f'], { rows: 3, step: 13, walk: now * 3, t }); host(300 - u, 860, 240, 2, now, ['#7a5a3a', '#3a2a22', '#2f8a6a'], { rows: 3, step: 13, face: -1, walk: now * 3, t }); strewn(140, 270, 250, 268, 5, 1, t); }); },
    tomb: ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 1 }); lens(v, 1, () => { flat(228, G.tone('dusk')('#b5a46c')); tombDoor(270, 242, 1.1, G.tone('dusk')); act(B, s, now); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
