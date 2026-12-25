// 《历代志下》第 10 章，「讲成故事」的写法：罗波安问了两批人，学了一句别人教他的狠话；一位拄拐杖的老人从头听到尾，自己走两天路回家，路上头一回有人问他是哪一边的。
// 哈多兰的死不画，只画地上的石头和倒了的手杖。示剑城外的谷和石台照《列王纪上》第 12 章；隔着一道墙的两间屋写在本章。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const pal = (cloth, shade, sash, more) => Q('man', { beard: undefined, cloth, top: cloth, shade, sash, ...more });
const LOOKS = {
  jero: Q('jeroboam', { crown: 0 }), rehoboy: Q('child', { cloth: '#a8503f', top: '#a8503f', shade: '#83392c', sash: '#f0b451' }),
  y1: pal('#d9923c', '#b0732a', '#3f6f9f'), y2: pal('#4f86a8', '#3a6885', '#f0c46a', { hair: '#17131a', skin: '#a26a44' }), y3: pal('#8f5f9f', '#6f467d', '#f0d9a0', { hair: '#5a3020' }), y4: pal('#6f9a5a', '#547a42', '#c96a4c', { skin: '#9a623f' }),
  old1: Q('elder', {}), old1mid: Q('elder', { hair: '#5a4a40', beard: '#5a4a40' }), old2: Q('elder', { cloth: '#8a5f6f', top: '#8a5f6f', shade: '#6a4654', wrap: '#e9dcc4', band: '#6a4654' }), old3: Q('elder', { cloth: '#5f7f9a', top: '#5f7f9a', shade: '#486279', wrap: undefined }),
  ahijah: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#a08a68', top: '#a08a68', shade: '#7f6c4e', sash: '#5a4030', wrap: '#d8cbae', band: '#7f6c4e' }),
};
const CANE = { hold: 'staff', carry: 1, h1: [20, -50] }, STAND = { x: 326, y: 200, f: -1 };
const FOLKS = { man: { x: 134, y: 246, f: 1, h1: [28, -46] }, child: { x: 170, y: 232, k: 0.56, f: 1, h1: [10, -62] }, woman: { x: 88, y: 252, f: 1 }, man2: { x: 48, y: 246, f: 1 }, elder: { x: 8, y: 252, f: 1 }, woman2: { x: -34, y: 248, f: 1 } };
const YS = { y1: { x: 24, f: 1, lean: 0.1, h1: [26, -56], hold: 'cup' }, rehoboam: { x: 82, f: 1, sit: 1, seat: 26 }, y3: { x: 128, f: -1, h1: [22, -58], hold: 'cup' }, y2: { x: 166, f: -1, h1: [24, -54], hold: 'cup' }, y4: { x: -20, f: 1, h1: [20, -58] } };
const OLDS = { old1: { x: 262, f: -1, sit: 1, seat: 24, ...CANE, h1: [24, -44] }, old2: { x: 318, f: -1, sit: 1, seat: 24 }, old3: { x: 366, f: -1, sit: 1, seat: 24, nod: 0.1 } };
const TIRED = { old1: { x: 226, y: 246, from: 150, t: 9, f: -1, go: 1, pace: 4, lean: 0.14, ...CANE }, old2: { x: 280, y: 242, from: 204, t: 9, f: 1, go: 1, pace: 4 }, old3: { x: 322, y: 250, from: 246, t: 9, f: 1, go: 1, pace: 4 } };
const BASE = { road: {}, shechem: { away: 0 }, work: {}, house: { say: 0 }, lane: {}, tear: { u: 0 }, pack: { u: 0 }, ash: {}, flee: {}, dusty: {}, village: {}, border: {}, leave: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['罗波安往北走了两天路', 'road', 8, { cx: 206, cy: 146, z: 1.05, file: 1, cast: { rehoboam: { x: 262, from: 130, t: 9, f: 1, go: 1, pace: 5 }, kguard: { x: 318, from: 186, t: 9, f: 1, go: 1, pace: 5, hold: 'spear', carry: 1, h1: [18, -58] } } }],
  ['跟他一起去的有几位老人', 'road', 8, { cx: 170, cy: 156, z: 1.55, cast: { old3: { x: 236, from: 146, t: 9, f: 1, go: 1, pace: 4 }, old2: { x: 188, from: 98, t: 9, f: 1, go: 1, pace: 4 }, old1: { x: 126, from: 36, t: 9, f: 1, go: 1, pace: 4, lean: 0.14, ...CANE } } }, true],
  ['从前为了躲所罗门王', 'shechem', 8, { cx: 196, cy: 146, z: 1.02, cast: { rehoboam: STAND, ...FOLKS, man: { x: 122, y: 246, f: 1 }, jero: { x: 210, from: 60, t: 4, y: 256, f: 1 }, old1: { x: 432, y: 250, f: -1, ...CANE } } }],
  ['你父亲加重了我们的轭', 'shechem', 8, { cx: 206, cy: 160, z: 1.7, cast: { jero: { h1: [32, -72], h2: [20, -46], nod: -0.1 } } }],
  ['盖圣殿、盖王宫的那些年', 'work', 9, { cx: 206, cy: 150, z: 1.15, cast: { old1mid: { x: 326, from: 372, t: 8, f: -1, go: 1, pace: 3, nod: 0.12 }, worker: { x: 236, from: 60, t: 9, f: 1, go: 1, pace: 4, lean: 0.3, nod: 0.2, hold: 'stone', carry: 1, h1: [6, -104], h2: [-4, -102] }, worker2: { x: 156, from: -20, t: 9, f: 1, go: 1, pace: 4, lean: 0.34, nod: 0.24, hold: 'stone', carry: 1, h1: [6, -104], h2: [-4, -102] }, w3: { w: 'worker', x: 76, from: -100, t: 9, f: 1, go: 1, pace: 4, lean: 0.28, nod: 0.2, hold: 'stone', carry: 1, h1: [6, -104], h2: [-4, -102] } } }],
  ['罗波安说：「过三天', 'shechem', 7, { cx: 306, cy: 118, z: 1.75, cast: { rehoboam: { ...STAND, h1: [30, -70] }, jero: { x: 226, y: 256, f: 1 }, old1: { x: 412, y: 250, f: -1, ...CANE } } }, true],
  ['罗波安把老人们请来', 'house', 7, { cx: 86, cy: 156, z: 1.4, cast: { rehoboam: { x: 24, f: 1, sit: 1, seat: 26, h1: [28, -50] }, old1: { x: 100, from: 176, t: 2, f: -1, ...CANE }, old2: { x: 138, from: 186, t: 1.6, f: -1 }, old3: { x: 170, f: -1 } } }],
  ['老人说得很慢', 'house', 8, { cx: 86, cy: 146, z: 2.05, cast: { old1: { h1: [20, -50], h2: [30, -62], nod: 0.04 }, rehoboam: { h1: undefined } } }],
  ['还扶了拄拐杖的老人一把', 'house', 7, { cx: 142, cy: 154, z: 1.6, cast: { rehoboam: { x: 118, y: 242, from: 60, t: 2, f: 1, sit: 0, h1: [26, -52] }, old1: { x: 152, f: 1, ...CANE }, old2: null, old3: null } }],
  ['就听见王在身后打发人', 'lane', 8, { cx: 214, cy: 156, z: 1.5, cast: { old1: { x: 190, from: 262, t: 3.4, f: 1, ...CANE }, rehoboam: { x: 316, y: 236, k: 0.96, f: 1, h1: [32, -74] }, servant: { x: 396, from: 340, t: 3, f: 1 } } }],
  ['他们挨着他坐下', 'house', 7, { cx: 72, cy: 156, z: 1.45, nt: 1, cast: { ...YS } }, true],
  ['现在他说「我们」', 'house', 7, { cx: 80, cy: 148, z: 2, cast: { rehoboam: { h1: [26, -48], h2: [-20, -46], nod: -0.04 } } }],
  ['他们一句一句地教他', 'house', 7, { cx: 110, cy: 146, z: 1.65, cast: { rehoboam: { h1: [17, -38], h2: [12, -36], nod: 0.06 }, y3: { x: 128, lean: 0.16, hold: 0, h1: [28, -78] } } }],
  ['我要用蝎子鞭责打你们。」（', 'house', 7, { cx: 140, cy: 142, z: 1.95, cast: { y2: { x: 176, hold: 'whip', h1: [16, -94] }, y3: { x: 126, lean: 0, h1: [20, -52] } } }],
  ['笑声传到外面', 'house', 8, { cx: 204, cy: 146, z: 1.08, say: 1, cast: { ...OLDS, y1: { nod: -0.24 }, y3: { nod: -0.2 }, rehoboam: { nod: -0.14 } } }],
  ['听过罗波安小时候学说话', 'work', 8, { cx: 206, cy: 176, z: 1.9, kid: 1, cast: { old1mid: { x: 172, f: 1, sit: 1, seat: 24, h1: [30, -44], nod: 0.16 }, rehoboy: { x: 232, f: -1, k: 0.6, h1: [22, -58] } } }, true],
  ['有个孩子站到路边的石头上', 'shechem', 8, { cx: 140, cy: 150, z: 1.3, time: 'dawn', cast: { ...FOLKS, jero: { x: 206, y: 256, f: 1 }, old1: { x: 408, y: 250, f: -1, ...CANE } } }, true],
  ['老人往前挪了一步', 'shechem', 7, { cx: 340, cy: 154, z: 1.65, cast: { old1: { x: 384, y: 250, f: -1, ...CANE, h2: [14, -52] }, rehoboam: { x: 306, y: 200, from: 330, t: 2.4, f: -1 } } }],
  ['罗波安开口了', 'shechem', 7, { cx: 286, cy: 126, z: 1.7, cast: { rehoboam: { x: 306, y: 200, f: -1, h1: [34, -76] }, y1: { x: 352, y: 200, f: -1 }, y2: { x: 388, y: 200, f: -1 }, old1: null } }],
  ['都是别人教他的话', 'house', 6, { cx: 104, cy: 146, z: 1.9, nt: 1, cast: { ...YS, y3: { x: 128, f: -1, h1: [28, -78], lean: 0.14 }, y2: null } }, true],
  ['这一次没有笑声', 'shechem', 8, { cx: 184, cy: 140, z: 0.95, time: 'dawn', cast: { ...FOLKS, jero: { x: 206, y: 256, f: 1 }, rehoboam: { x: 306, y: 200, f: -1, h1: [34, -76] }, y1: { x: 352, y: 200, f: -1 }, y2: { x: 388, y: 200, f: -1 } } }, true],
  ['孩子从石头上下来', 'shechem', 7, { cx: 134, cy: 168, z: 2.05, cast: { man: { x: 134, h1: [16, -44], nod: 0.2 }, child: { x: 158, y: 250, t: 1.6, k: 0.56, f: -1, h1: [24, -58] } } }],
  ['有位先知叫亚希雅', 'tear', 9, { cx: 200, cy: 156, z: 1.45, u: 1, cast: { ahijah: { x: 158, f: 1, h1: [30, -62], h2: [24, -54] }, jero: { x: 246, f: -1, h1: [24, -56], h2: [20, -50] } } }],
  ['各回你的帐篷去', 'shechem', 8, { cx: 170, cy: 142, z: 1, away: 1, cast: { ...FOLKS, man: { x: -60, from: 134, t: 5, y: 246, f: -1, h1: undefined }, child: { x: -30, from: 164, t: 5, y: 250, k: 0.56, f: -1, h1: [24, -58] }, woman: { x: -110, from: 88, t: 5, y: 252, f: -1 }, man2: { x: -150, from: 48, t: 5, y: 246, f: -1 }, elder: { x: -190, from: 8, t: 5, y: 252, f: -1 }, woman2: { x: -230, from: -34, t: 5, y: 248, f: -1 }, jero: { x: 40, from: 206, t: 5, y: 256, f: -1 }, rehoboam: { x: 306, y: 200, f: -1 }, y1: { x: 352, y: 200, f: -1 } } }, true],
  ['篷布卷起来', 'pack', 9, { cx: 200, cy: 156, z: 1.2, u: 1, cast: { man: { x: 138, y: 248, f: 1, lean: 0.6, h1: [28, -18], h2: [22, -16] }, woman: { x: 262, y: 246, f: -1, hold: 'pot', h1: [18, -44] }, child: { x: 296, y: 252, k: 0.56, f: -1 } } }],
  ['罗波安派哈多兰去追', 'ash', 7, { cx: 204, cy: 186, z: 1.35 }],
  ['罗波安王急忙上了战车', 'flee', 8, { cx: 206, cy: 156, z: 1.2 }],
  ['他走得太急，忘了老人们', 'dusty', 8, { cx: 226, cy: 154, z: 1.35, cast: { ...TIRED, old1: { ...TIRED.old1, f: 1 } } }],
  ['有个女人抱着水罐', 'village', 8, { cx: 206, cy: 156, z: 1.3, cast: { old1: { x: 214, from: 120, t: 3, f: 1, ...CANE }, old2: { x: 160, from: 66, t: 3, f: 1 }, old3: { x: 118, from: 24, t: 3, f: 1 }, woman2: { x: 300, y: 238, f: -1, hold: 'jug', h1: [18, -52], h2: [12, -48] } } }],
  ['那时候没有人这样问', 'village', 7, { cx: 262, cy: 146, z: 2, cast: { woman2: { nod: 0 }, old1: { nod: 0.1 } } }],
  ['从这一天起，北边叫', 'border', 9, { cx: 200, cy: 142, z: 1.05 }],
  ['女人想了想', 'village', 8, { cx: 256, cy: 160, z: 1.75, cast: { old1: { x: 236, f: 1, h1: [24, -56], hold: 'cup' }, woman2: { x: 288, y: 240, f: -1, hold: 'jug', h1: [24, -58], h2: [16, -50], lean: 0.12 }, old2: { x: 180, f: 1 } } }, true],
  ['拄着拐杖往南走了', 'leave', 10, { cx: 176, cy: 150, z: 1.2, cast: { old1: { x: 96, from: 240, t: 12, f: -1, go: 1, pace: 4, lean: 0.14, ...CANE }, old2: { x: 40, from: 184, t: 12, f: -1, go: 1, pace: 4 }, old3: { x: 0, from: 144, t: 12, f: -1, go: 1, pace: 4 }, woman2: { x: 316, y: 236, f: -1, hold: 'jug', h1: [18, -52], h2: [12, -48] } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g, mini, crowd, file } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, flat, ridge, rock } = S;
  /** 大盾牌，正中 (x, y) */
  const shield = (x, y, k = 1, c = '#8c5a34') => put(x, y, k, () => { box(-15, -27, 30, 54, '#4a2f24', 9); box(-12.4, -24.4, 24.8, 48.8, c, 7); limb([[0, -22], [0, 22]], '#d9b060', 2.6); limb([[-11, 0], [11, 0]], '#d9b060', 2.6); oval(0, 0, 6, 6, '#e8c47a'); });
  /** 演员手里、头上、肩上的东西 */
  const extra = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (c.crowned) put(X + f * (c.sit ? -3 : 1) * k, Y - (c.sit ? (c.seat ?? 14) + 61 : 108) * k, k * 0.98, () => { poly([[-13, 2], [-15, -11], [-8, -5], [0, -15], [8, -5], [15, -11], [13, 2]], '#f0b451'); limb([[-13, 1], [13, 1]], '#fbe3a0', 3); oval(0, -3, 2, 2, '#c2413c'); }, 0.14 * f);
    if (c.pack) { oval(X - f * 15, Y - 70 * k, 14 * k, 17 * k, '#a88a5a'); limb([[X - f * 22, Y - 82 * k], [X + f * 5, Y - 74 * k]], '#6b4a2c', 2.4); }
    if (h === 'babe') { oval(x - f * 3, y - 1, 13 * k, 7.6 * k, '#f1ead8', -0.25 * f); oval(x + f * 7, y - 7, 5 * k, 5 * k, '#b57c55'); }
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
  const act2 = (B, s, now, o) => { if (B.p.cast.jero?.x) act(B, s, now, { ...o, skip: ['jero'] }); else act(B, s, now, o); if (B.p.cast.jero) act(B, s, now, { only: ['jero'] }); };
  const tents = (x0, x1, y, k, t, u = 0) => { for (let x = x0, n = 0; x < x1; x += 74 * k * 1.5, n++) { if (RN[n + 60] < u * 1.02) { oval(x, y, 22 * k, 5 * k, t('#8a7a5a')); oval(x, y - 1, 12 * k, 2.6 * k, t('#5a5048')); } else S.tent(x + RN[n] * 14, y + (n % 2) * 4, k * 0.62, 0, t(n % 2 ? '#4a3a40' : '#6a4f48'), t('#352a32')); } };
  /** 示剑城外：两座山夹着的谷，右边是石台 */
  const vale = (v, now, time, u = 0) => { const t = G.tone(time); sky(time, v, now, { sun: time === 'day' ? [204, 40, 15] : time === 'dawn' ? [204, 122, 17] : [204, 120, 18], hills: null }); lens(v, 0.4, () => { poly([[-1500, 1000], [-1500, 40], [-140, 70], [20, 44], [120, 96], [200, 190], [220, 1000]], t('#8f9f74')); poly([[180, 1000], [190, 190], [280, 100], [390, 36], [520, 60], [1900, 40], [1900, 1000]], t('#a39a74')); }); lens(v, 0.65, () => { box(-1600, 196, 3600, 400, t('#b0a570')); for (let n = 0; n < 12; n++) G.block(262 + (n % 6) * 30, 196 - Math.floor(n / 6) * 14, 0.6, { t }); for (let n = 0; n < 7; n++) S.tree(-260 + n * 74, 200, 0.4, t('#6f8a5a'), t('#587048')); tents(-600, 240, 208, 0.62, t, u); }); lens(v, 1, () => { box(-1600, 214, 3600, 1100, t('#c4ad76')); for (let n = 0; n < 30; n++) oval(-560 + n * 56, 240 + RN[n] * 60, 16, 2, t('#ab935e')); }); return t; };
  const stand = (t) => { box(280, 200, 150, 44, t('#d9c49a'), 2); box(272, 220, 166, 26, t('#c4ac7e'), 2); for (let n = 0; n < 7; n++) box(284 + n * 21, 224 + (n % 2) * 9, 17, 7, t('#ad9468'), 1); limb([[280, 200], [430, 200]], t('#efe0bd'), 3); };
  return paint({
    road: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'day', dry: 0.3 }); lens(v, 1, () => { if (B.p.file) file(150 + s * 14, 240, 0.8, now, 9, { gap: 34, load: 0.7 }); act(B, s, now); }); },
    shechem: ({ s, now, p, B }) => { const v = cam(p, now), t = vale(v, now, B.p.time ?? 'day'), u = B.p.away ? ramp(s, 0, 6) : 0; lens(v, 1, () => { stand(t); if (u < 0.98) for (let r = 0; r < 2; r++) for (let n = 0; n < 24; n++) { const x = -420 + n * 27 + r * 13 + RN[n + r * 30] * 8; if (x > 236) continue; mini(x - u * (300 + RN[n + 90] * 300), 226 + r * 8, 0.66 + r * 0.05, n * 3 + r, { face: u ? -1 : 1, walk: u ? now * 6 : null, t }); } if (B.p.cast.child) { poly([[148, 252], [152, 236], [160, 230], [186, 230], [194, 238], [197, 252]], t('#a8987c')); poly([[152, 236], [160, 230], [186, 230], [194, 238]], t('#cdbd9c')); } act2(B, s, now); }); },
    work: ({ s, now, p, B }) => { const v = cam(p, now); if (B.p.kid) { G.court(v, now, { time: 'day', throne: 0 }); lens(v, 1, () => { G.stool(172, 240); act(B, s, now); }); return; } G.temple(v, now, { time: 'dawn', doors: 1, smoke: 0, pillars: 0, sea: 0 }); lens(v, 1, () => { for (const x of [130, 296]) limb([[x, 250], [x, 30]], '#8a6442', 5); for (const y of [60, 118, 176]) box(118, y, 190, 6, '#a8794c', 1); for (const [x, y] of [[372, 256], [398, 256], [385, 238]]) { box(x - 14, y - 18, 28, 18, '#dcc7a0', 2); box(x - 14, y - 5, 28, 5, '#bfa67c', 2); } act(B, s, now); }); },
    /** 左边王的屋；右边白天是隔间，夜里（nt）是屋外，老人们坐在墙根。say 笑声传到外面 */
    house: ({ s, now, p, B }) => { const v = cam(p, now), nt = B.p.nt; S.wash(['#4a382e', '#4a382e']); lens(v, 1, () => { box(-1600, -900, 3600, 2300, '#54402f'); for (let r = 0; r < 14; r++) for (let n = -20; n < 30; n++) if (RN[(n * 5 + r * 23 + 400) % 500] > 0.6) box(n * 46 + (r % 2) * 20, -80 + r * 28, 40, 22, '#604a37', 3);
      box(-190, 40, 388, 200, nt ? '#b0764c' : '#d2b084'); for (let n = 0; n < 30; n++) box(-184 + RN[n] * 356, 56 + RN[n + 30] * 150, 18 + RN[n + 60] * 16, 3, nt ? '#9c6540' : '#bd9a6e', 1); if (nt) { box(212, -900, 1800, 1140, '#1c2654'); for (let n = 0; n < 60; n++) oval(222 + RN[n] * 700, -20 + RN[n + 9] * 170, 1.1, 1.1, '#f1ecd8'); poly([[212, 196], [270, 178], [350, 190], [440, 168], [560, 186], [760, 170], [2000, 190], [2000, 240], [212, 240]], '#28305a'); for (const [x, w, h] of [[300, 44, 26], [352, 36, 20], [420, 50, 28]]) { box(x, 236 - h, w, h, '#343a66', 1); box(x + 10, 244 - h, 7, 8, '#e8b968', 1); } box(212, 236, 1800, 1200, '#3a3550'); } else { box(212, 40, 250, 200, '#b89a78'); for (let n = 0; n < 20; n++) box(218 + RN[n + 9] * 220, 56 + RN[n + 39] * 150, 20, 3, '#a5886a', 1); }
      if (!nt) { box(-96, 84, 44, 52, '#a8d0dc', 2); poly([[-96, 136], [-52, 136], [20, 238], [-40, 238]], 'rgba(255,240,200,.18)'); }
      for (let n = 0; n < 7; n++) { oval(-160 + n * 56, 42, 9, 8, '#7a5236'); if (n < 5 && !nt) oval(240 + n * 50, 42, 9, 8, '#5a3d30'); } box(198, 32, 14, 212, '#d8c4a0'); for (let r = 0; r < 8; r++) limb([[198, 58 + r * 25], [212, 58 + r * 25]], '#a88f6a', 1.6); box(-190, 238, nt ? 402 : 652, 8, '#7a5a42'); poly([[-120, 240], [176, 240], [186, 252], [-134, 252]], '#8a3f3a'); for (const q of [241.6, 250.4]) limb([[-126, q], [180, q]], '#f0b451', 1.6);
      G.stool(B.p.cast.rehoboam?.sit ? B.p.cast.rehoboam.x : 24, 242); if (nt) { G.lampstand(-58, 240, 96, now, 1); box(48, 214, 22, 5, '#8f5634', 2); limb([[59, 218], [59, 240]], '#6d3f27', 4); S.jar(59, 215, 0.6, '#a8443a'); glow(60, 120, 190, 0.28, '255,190,110'); for (const x of [262, 318, 366]) if (B.p.say) G.stool(x, 241); }
      if (B.p.say) for (let n = 0; n < 6; n++) { const u = m1(now * 0.28 + n / 6), x = 150 + u * 130, y = 116 + (n % 3) * 22; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 7, x + 12, y); g.quadraticCurveTo(x + 18, y + 7, x + 24, y); g.strokeStyle = `rgba(255,226,160,${0.75 * Math.sin(Math.PI * u)})`; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(); }
      act(B, s, now); }); },
    lane: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => act(B, s, now)); },
    /** 亚希雅把外衣撕成十二块，十块给了耶罗波安 */
    tear: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'dusk', dry: 0.6 }); lens(v, 1, () => { act(B, s, now); for (let n = 0; n < 12; n++) { const u = ramp(s, 0.6 + n * 0.14, 2.6 + n * 0.14), far = n < 10, a = [190, 180], b = far ? [228 - (n % 5) * 5, 176 + Math.floor(n / 5) * 9] : [170 + (n - 10) * 9, 190], x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * (24 + (n % 4) * 9); put(x, y, 0.8, () => { poly([[-9, -6], [8, -7], [10, 0], [7, 7], [-8, 6], [-11, 0]], n % 2 ? '#f4e7bd' : '#e3d2a0'); limb([[-8, -5], [7, -6]], '#3f6fa8', 2); }, n * 0.5 + Math.sin(now * 2 + n) * 0.1); } }); },
    /** 收帐篷：一座塌下来卷成一捆 */
    pack: ({ s, now, p, B }) => { const v = cam(p, now), t = vale(v, now, 'day', ramp(s, 0, 7) * 0.8), u = ramp(s, 1, 5); lens(v, 1, () => { crowd(-300, 60, 230, 0.7, now, { rows: 1, step: 46, face: -1 }); S.tent(-40, 244, 0.8, 0, '#6a4f48', '#4a3a36'); if (u < 0.6) put(200, 246, 1, () => { g.scale(1, 1 - u * 1.3); S.tent(0, 0, 0.94); }); else { poly([[158, 246], [162, 232], [236, 230], [242, 246]], '#4a3a40'); limb([[160, 238], [240, 238]], '#352a32', 9); oval(241, 238, 6, 7, '#6a5560'); for (const x of [178, 220]) limb([[x, 230], [x, 246]], '#d8be8c', 2.4); } S.donkey(344, 250, 1.15, now, { load: 1, face: -1 }); act(B, s, now); }); },
    /** 石头和倒了的手杖，后面一圈圈的灰 */
    ash: ({ now, p }) => { const v = cam(p, now); vale(v, now, 'dusk', 1); const t = G.tone('dusk'); lens(v, 1, () => { for (const [x, y] of [[90, 236], [330, 232], [20, 262], [394, 258], [-70, 240]]) { oval(x, y, 24, 6, t('#8a7a5e')); oval(x, y, 15, 3.8, '#4a4048'); } limb([[166, 246], [250, 232]], t('#8a5a34'), 4); oval(252, 231, 5, 5, t('#e0b060')); for (let n = 0; n < 16; n++) rock(140 + RN[n + 3] * 150, 238 + RN[n + 23] * 30, 0.22 + RN[n + 43] * 0.24, t('#c4b094'), t('#9a876e')); S.dust(266, now, 0.12); }); },
    flee: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.5, village: 0 }); const t = G.tone('dusk'); lens(v, 1, () => { box(-1600, 238, 3600, 28, t('#dcc594')); for (let n = 0; n < 22; n++) rock(900 - m1(n / 22 + s * 0.16) * 1500, 238 + (n % 3) * 16, 0.3, t('#b8a688'), t('#988668')); for (let n = 0; n < 6; n++) { const u = m1(now * 0.8 + n / 6); oval(140 - u * 150, 246 - u * 22, 14 + u * 26, 7 + u * 13, `rgba(236,204,160,${0.4 * (1 - u)})`); } G.chariot(178, 250, 1.15, now, { rider: () => person('rehoboam', 2, 0, { lean: 0.3, h1: [32, -50], h2: [26, -46], breath: 0 }) }); }); },
    dusty: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'dusk', dry: 0.5 }); lens(v, 0.7, () => { for (let n = 0; n < 5; n++) oval(396 + n * 15 + s * 3, 206 - (n % 3) * 7, 20, 9, 'rgba(246,206,160,.32)'); }); lens(v, 1, () => act(B, s, now)); },
    village: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => act(B, s, now)); },
    /** 中间一块新立的界石，两边各有灯 */
    border: ({ s, now, p }) => { const v = cam(p, now), u = ramp(s, 0.8, 3), t = G.tone('dusk'); sky('dusk', v, now, { sun: [204, 130, 17], hills: ['#7f4d68', '#64405f'], y: 176 }); lens(v, 0.6, () => { ridge(206, 18, t('#a3a266'), 0.012, 1); for (let n = 0; n < 6; n++) { G.block(-10 + n * 22, 196 - (n % 2) * 6, 0.6, { t, lit: n % 2 }); G.block(290 + n * 22, 194 - (n % 2) * 6, 0.6, { t, lit: (n + 1) % 2 }); } }); lens(v, 1, () => { flat(220, t('#b5a46c')); poly([[-1600, 262], [2000, 262], [2000, 282], [-1600, 282]], t('#d6bf8c')); const y = 250 + (1 - u) * 60; poly([[180, y], [184, y - 78], [202, y - 88], [218, y - 76], [222, y]], t('#d8c6a2')); poly([[206, y], [208, y - 84], [218, y - 76], [222, y]], t('#a8947a')); for (let n = 0; n < 9; n++) rock(168 + n * 8, 254 + (n % 2) * 4, 0.34, t('#c4b094'), t('#9a876e')); mini(lerp(160, 60, cl(s / 9)), 258, 0.9, 1, { face: -1, walk: now * 4, load: 1, t }); mini(lerp(240, 340, cl(s / 9)), 258, 0.9, 3, { face: 1, walk: now * 4, load: 1, t }); }); },
    leave: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => act(B, s, now)); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
