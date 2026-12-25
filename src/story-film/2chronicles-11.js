// 《历代志下》第 11 章，「讲成故事」的写法：罗波安怕北边来兵，来的却是丢下田地往南走的利未人；一家人锁上门，把钥匙带在身上。
// 上帝说话只用上面来的光。布景在 kings-stage.js、judah-stage.js；修城的工地、利未人的院子、伯特利的路、墙上的钥匙写在本章。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, treasury } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const pal = (cloth, shade, sash, more) => Q('man', { beard: undefined, cloth, top: cloth, shade, sash, ...more });
const BOY = { cloth: '#8fb27a', top: '#8fb27a', shade: '#6e905a', sash: '#e9dcc0' };
const LOOKS = {
  shemaiah: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#e6dcc2', top: '#e6dcc2', shade: '#bfb390', sash: '#7a5236', wrap: undefined }),
  levite: Q('man', { skin: '#a56b45', hair: '#3a2a22', beard: '#3a2a22', cloth: '#d9cfb4', top: '#d9cfb4', shade: '#b3a888', sash: '#4f7f8a' }), leviwhite: Q('man', { skin: '#a56b45', hair: '#3a2a22', beard: '#3a2a22', cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', sash: '#4f7f8a' }),
  boy: Q('child', BOY), sister: Q('child', { cloth: '#d08a7a', top: '#d08a7a', shade: '#a86a5c' }), teen: Q('man', { ...BOY, beard: undefined }),
  envoy: Q('man', { hair: '#241a1a', beard: '#241a1a', cloth: '#4f7f6a', top: '#4f7f6a', shade: '#3a6150', sash: '#f0b451', edge: '#f4cf7d', turban: '#d9c49a' }), newpriest: Q('man', { cloth: '#f4efe2', top: '#f4efe2', shade: '#d0c8b4', sash: '#c9762f', turban: '#f4efe2' }),
  maacah: Q('woman', { skin: '#a8714a', cloth: '#6f3f6f', top: '#6f3f6f', shade: '#532d53', sash: '#f0b451', edge: '#f4cf7d', wrap: '#c9a9cf', band: '#f0b451', crown: 1 }), abijah: Q('rehoboam', { hair: '#241a1a', cloth: '#b0793a', top: '#b0793a', shade: '#8a5c28', crown: 0 }),
  s1: pal('#6f9a5a', '#547a42', '#c96a4c'), s2: pal('#4f86a8', '#3a6885', '#f0c46a'), s3: pal('#8f5f9f', '#6f467d', '#f0d9a0'),
};
const POT = { hold: 'pot', carry: 1, h1: [18, -46] }, KING = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH };
const FAM = (x, f = 1) => ({ levite: { x, from: x - f * 130, t: 9, f, go: 1, pace: 5, pack: 1 }, woman2: { x: x - f * 46, from: x - f * 176, t: 9, f, go: 1, pace: 5, ...POT }, boy: { x: x - f * 82, from: x - f * 212, t: 9, f, go: 1, pace: 8, k: 0.6 }, sister: { x: x - f * 106, from: x - f * 236, t: 9, f, go: 1, pace: 9, k: 0.5 } });
const BASE = { muster: { li: 0 }, homeward: {}, site: { u: 0 }, store: {}, look: { u: 0 }, farm: {}, goats: {}, night: {}, key: {}, bethel: {}, road: {}, gate: {}, temple: {}, hall: {}, sons: {}, roof: {}, home: {}, leave: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['头一件事是召兵', 'muster', 8, { cx: 204, cy: 148, z: 1.02, cast: { rehoboam: { x: 268, from: 330, t: 2.4, f: -1, h1: [32, -74] }, kguard: { x: 310, f: -1, hold: 'spear', h1: [18, -58] } } }],
  ['矛发下去了，干粮也发下去了', 'muster', 8, { cx: 190, cy: 160, z: 1.55, cast: { rehoboam: { h1: undefined }, shemaiah: { x: 180, from: 20, t: 4, y: 252, f: 1 } } }],
  ['你们不可以上去', 'muster', 8, { cx: 200, cy: 146, z: 1.75, li: 0.8, cast: { shemaiah: { h1: [30, -76], h2: [18, -56] } } }],
  ['这一次，罗波安听了', 'homeward', 8, { cx: 200, cy: 152, z: 1.15, cast: { kguard: { x: 250, from: 120, t: 9, f: 1, go: 1, pack: 1 }, g2: { w: 'kguard', x: 196, from: 66, t: 9, f: 1, go: 1, pack: 1 }, g3: { w: 'kguard', x: 140, from: 10, t: 9, f: 1, go: 1, pack: 1 } } }],
  ['仗不打了，他就修墙', 'site', 9, { cx: 206, cy: 142, z: 1, u: 1, cast: { rehoboam: { x: 92, f: 1, h1: [30, -72] }, worker: { x: 300, f: -1, lean: 0.4, h1: [28, -40] }, worker2: { x: 160, f: 1, lean: 0.5, h1: [30, -34], h2: [26, -30] } } }],
  ['每座城里都存了粮食', 'store', 8, { cx: 236, cy: 146, z: 1.15, cast: { worker: { x: 142, from: 40, t: 3, f: 1, hold: 'bundle', carry: 1, h1: [20, -58] }, rehoboam: { x: 92, f: 1 } } }],
  ['他天天等消息', 'look', 8, { cx: 200, cy: 140, z: 1.12, cast: { rehoboam: { x: 164, f: 1, h1: [10, -92], nod: -0.06 }, kguard: { x: 96, f: 1, hold: 'spear', h1: [18, -58] } } }],
  ['北边果然有人来了', 'look', 7, { cx: 224, cy: 128, z: 1.7, u: 1 }],
  ['在北边的一个小镇上', 'farm', 8, { cx: 200, cy: 144, z: 1, cast: { levite: { x: 150, f: 1, lean: 0.2, h1: [26, -44], hold: 'broom' }, boy: { x: 262, from: 320, t: 3, y: 250, k: 0.6, f: -1 }, woman2: { x: 332, y: 238, f: -1, ...POT } } }],
  ['院子里的无花果树', 'farm', 8, { cx: 116, cy: 136, z: 1.75, cast: { levite: { x: 128, f: -1, lean: 0, h1: [24, -92], hold: 0 }, boy: { x: 160, y: 250, f: -1, k: 0.6, h1: [18, -84] } } }],
  ['北边的新王耶罗波安派人来说', 'farm', 7, { cx: 214, cy: 152, z: 1.6, cast: { envoy: { x: 250, from: 420, t: 3.4, f: -1, hold: 'roll', carry: 1, h1: [24, -58] }, levite: { x: 176, f: 1, h1: undefined, hold: 0 }, boy: { x: 146, y: 250, f: 1, k: 0.6 }, woman2: { x: 112, y: 244, f: 1, hold: 0, h1: undefined } } }, true],
  ['耶罗波安「为自己设立了祭司」', 'goats', 8, { cx: 204, cy: 148, z: 1.15, cast: { newpriest: { x: 172, from: 100, t: 3, y: 232, f: 1, h1: [26, -78], h2: [18, -76] }, np2: { w: 'newpriest', x: 330, y: 236, f: -1, h1: [24, -70] } } }],
  ['他要是留下来，羊还是他的', 'farm', 8, { cx: 160, cy: 160, z: 1.6, time: 'dusk', cast: { levite: { x: 196, y: 246, f: -1, nod: 0.24 } } }, true],
  ['那天夜里，他去羊圈添了水', 'night', 9, { cx: 214, cy: 154, z: 1.35, cast: { levite: { x: 204, from: 60, t: 3.4, f: 1, sit: 1, seat: 24, nod: 0.16 }, woman2: { x: 286, f: -1, lean: 0.4, h1: [28, -36], h2: [24, -32] } } }],
  ['羊带不走，托给了邻居', 'farm', 8, { cx: 130, cy: 146, z: 1.35, time: 'dawn', cast: { levite: { x: 122, from: 250, t: 4.5, f: -1, pack: 1, h1: [22, -70] }, woman2: { x: 286, f: 1, ...POT }, boy: { x: 318, y: 248, f: 1, k: 0.6 }, sister: { x: 340, y: 250, f: 1, k: 0.5 }, man: { x: 40, y: 250, f: 1 } } }, true],
  ['钥匙他带在身上', 'key', 6, { cx: 200, cy: 150, z: 1.25 }],
  ['路过伯特利，金牛犊立在', 'bethel', 9, { cx: 214, cy: 150, z: 1.1, cast: { ...FAM(232), boy: { x: 196, from: 40, t: 9, y: 246, k: 0.6, f: 1, nod: -0.24, go: 1, pace: 8 }, sister: { x: 126, from: -20, t: 9, k: 0.5, f: 1, go: 1, pace: 9 }, woman2: { x: 158, from: 6, t: 9, f: 1, go: 1, pace: 5, ...POT } } }],
  ['前面也有一家人', 'road', 8, { cx: 204, cy: 146, z: 1.12, fam: 1, cast: FAM(186) }],
  ['后来连不是利未人的也来了', 'road', 9, { cx: 214, cy: 138, z: 0.86, many: 1, cast: { ...FAM(196), man: { x: 316, from: 186, t: 9, f: 1, go: 1, pace: 5, pack: 1 }, elder: { x: 276, from: 146, t: 9, f: 1, go: 1, pace: 4, hold: 'staff', carry: 1, h1: [20, -50] } } }, true],
  ['罗波安的兵在新墙上看见', 'look', 8, { cx: 206, cy: 146, z: 1.15, u: 1, near: 1, cast: { kguard: { x: 150, from: 60, t: 1.4, f: 1, hold: 'spear', carry: 1, h1: [22, -62], lean: 0.12 }, g2: { w: 'kguard', x: 96, from: 6, t: 1.6, f: 1, hold: 'spear', carry: 1, h1: [22, -62] } } }, true],
  ['城门开了。十八万人', 'gate', 9, { cx: 196, cy: 150, z: 1.2, cast: { rehoboam: { x: 300, y: 242, f: -1, h1: [26, -60] }, levite: { x: 210, from: 40, t: 5, f: 1, pack: 1 }, woman2: { x: 160, from: -10, t: 5, f: 1, ...POT }, boy: { x: 126, from: -44, t: 5, k: 0.6, f: 1 }, sister: { x: 100, from: -70, t: 5, k: 0.5, f: 1 }, elder: { x: 60, from: -110, t: 5, f: 1, hold: 'staff', carry: 1, h1: [20, -50] } } }],
  ['利未人又排上了班', 'temple', 9, { cx: 170, cy: 156, z: 1.25, cast: { leviwhite: { x: 118, from: 250, t: 5, y: 244, f: -1, hold: 'wood', carry: 1, h1: [22, -58], h2: [16, -56] }, l2: { w: 'leviwhite', x: 278, y: 246, f: -1, hold: 'broom', lean: 0.16, h1: [22, -46] } } }],
  ['这样过了三年', 'temple', 8, { cx: 206, cy: 132, z: 0.95, folk: 1, cast: { rehoboam: { x: 226, y: 240, from: 330, t: 4, f: -1, nod: 0.14 }, leviwhite: { x: 128, y: 246, f: 1 }, l2: null } }],
  ['王宫里也越来越挤', 'hall', 8, { cx: 208, cy: 146, z: 1.08, kids: 1, cast: { rehoboam: { ...KING }, maacah: { x: 212, f: 1 } } }],
  ['他最爱的是玛迦', 'hall', 7, { cx: 232, cy: 146, z: 1.7, cast: { rehoboam: { ...KING, h1: [30, -56] }, maacah: { x: 212, f: 1, h1: [24, -54] }, abijah: { x: 168, from: 110, t: 2, f: 1 } } }],
  ['把他们分到各座城里去', 'sons', 9, { cx: 206, cy: 152, z: 1.1 }],
  ['从王宫的屋顶上看出去', 'roof', 8, { cx: 200, cy: 142, z: 1.15, cast: { rehoboam: { x: 250, f: -1, h1: [22, -52] }, maacah: { x: 296, f: -1 } } }],
  ['城的另一头，利未人的孩子', 'home', 8, { cx: 214, cy: 150, z: 1.35, cast: { teen: { x: 258, f: -1, k: 0.86, h1: [28, -70] }, levite: { x: 190, f: 1, sit: 1, seat: 24 } } }],
  ['他披上外衣，往圣殿去了', 'leave', 10, { cx: 156, cy: 146, z: 1.3, cast: { levite: { x: 70, from: 176, t: 7, f: -1, sit: 0, seat: 0, d: 0, go: 1, pace: 4, h1: [16, -44] }, teen: { x: 232, f: -1, k: 0.86, h1: undefined } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g, mini, crowd } = P, { poly, limb, box, oval, glow, put, lens, person, cam } = S;
  /** 一片兵：矛尖在动 */
  const host = (x0, x1, y, k, now, [c, d, b], { rows = 3, step = 13, walk = 0, t = (q) => q } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + r * 5, n = 0; x < x1; x += step * k, n++) S.soldier(x + RN[(n + r * 40) % 400] * 3, y + r * 7 * k - (walk ? Math.abs(Math.sin(now * 5 + n)) * 1.2 : 0), k, t(c), t(d)); if (b) for (let x = x0 + 20; x < x1; x += 130 * k) S.banner(x, y, 40 * k, t(b), now + x); };
  /** 大盾牌，正中 (x, y) */
  const shield = (x, y, k = 1, c = '#8c5a34') => put(x, y, k, () => { box(-15, -27, 30, 54, '#4a2f24', 9); box(-12.4, -24.4, 24.8, 48.8, c, 7); limb([[0, -22], [0, 22]], '#d9b060', 2.6); limb([[-11, 0], [11, 0]], '#d9b060', 2.6); oval(0, 0, 6, 6, '#e8c47a'); });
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
  /** 老式的木头钥匙，柄在 (x, y)，朝右 */
  const woodkey = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[0, 0], [58, 0]], '#8a6442', 8); limb([[0, -2], [56, -2]], '#b98d5a', 2.4); for (const u of [40, 48, 56]) limb([[u, 0], [u, -13]], '#8a6442', 5); oval(-6, 0, 9, 9, '#8a6442'); oval(-6, 0, 4, 4, '#4a3426'); limb([[-12, 4], [-20, 14], [-14, 22]], '#b8433a', 2); }, rot);
  /** 两家中间的矮石墙，靠树这头有个墩子；第 11、13 章画的是同一道 */
  const yardwall = (t) => { box(-420, 214, 474, 30, t('#97825f'), 3); for (let r = 0; r < 3; r++) for (let n = 0; n < 21; n++) box(-418 + n * 22 + (r % 2) * 9, 215 + r * 10, 20, 8.6, t((n + r) % 3 ? '#b09a7a' : '#a38d6c'), 3); box(46, 206, 15, 39, t('#bda786'), 3); };
  const figtree = (x, y, k, t, now) => put(x, y, k, () => { limb([[0, 0], [-3, -34], [-16, -66]], t('#7a5a44'), 11); limb([[-3, -34], [16, -70]], t('#7a5a44'), 8); limb([[-3, -44], [2, -84]], t('#7a5a44'), 7); for (const [u, w, r] of [[-34, -78, 25], [32, -80, 26], [0, -104, 30], [-20, -98, 24], [22, -100, 23]]) oval(u + Math.sin(now * 0.8 + u) * 0.8, w, r * 1.1, r * 0.86, t(u === 32 || u === -20 ? '#57784a' : '#688a54')); for (let n = 0; n < 11; n++) { const u = -44 + n * 9, w = -70 - RN[n] * 44; oval(u, w, 3.4, 4, t('#6b3f63')); } });
  const load = (id, x, y, f, k, c, X, Y) => { if (c.hold === 'wood') { for (let n = 0; n < 4; n++) limb([[x - 16, y - n * 5], [x + 18, y - 3 - n * 5]], n % 2 ? '#8a5a38' : '#a8744a', 5); } else extra(id, x, y, f, k, c, X, Y); };
  const minis = (x0, n, y, k, now, s, f = 1) => { for (let i = 0; i < n; i++) mini(x0 - i * 26 * f + s * 13 * f + RN[i] * 8, y + (i % 3) * 4, k * (i % 4 === 3 ? 0.66 : 1), i * 3 + 1, { face: f, walk: now * 4.6, load: i % 2 }); };
  const vault = treasury(S, G);
  return paint({
    muster: ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { host(-500, 150, 236, 2.2, now, ['#4f6a86', '#3a2a22', '#3f6f9f'], { rows: 3, step: 12 }); S.above(p.li ? 180 : 0, 240, p.li, now); act(B, s, now); }); },
    homeward: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'dusk', dry: 0.3, village: 1 }); lens(v, 1, () => { for (let n = 0; n < 6; n++) { const x = (n < 3 ? 92 - n * 42 : 300 + (n - 3) * 42) + (s - 9) * 14; mini(x, 240, 1.62, n * 3 + 1, { face: 1, walk: now * 4.6 + n, load: 1 }); } act(B, s, now); }); },
    /** 修城：墙一层层高起来 */
    site: ({ s, now, p, B }) => { const v = cam(p, now), t = G.tone('day'), u = ramp(s, 0.4, 7) * p.u; G.hills(v, now, { time: 'day', dry: 0.2, village: 0 }); lens(v, 0.85, () => { const top = lerp(196, 112, u); box(190, top, 900, 240 - top, '#d8c196'); for (let y = 226; y > top; y -= 15) for (let n = 0; n < 16; n++) if (RN[(n + y) % 300] > 0.4) box(194 + n * 30 + (y % 2) * 12, y, 25, 11, '#c4a97c', 2); if (u > 0.9) G.merlons(190, 1090, top + 1, 1, '#d8c196'); for (const x of [186, 330]) { const T = lerp(190, 76, u); box(x, T, 48, 240 - T, '#e2cfa6'); box(x + 34, T, 14, 240 - T, '#b89d72'); if (u > 0.9) G.merlons(x - 3, x + 54, T + 1, 1, '#e2cfa6'); } for (const x of [246, 312]) limb([[x, 240], [x, 70]], '#8a6442', 4); for (const y of [104, 150, 196]) box(238, y, 86, 5, '#a8794c', 1); }); lens(v, 1, () => { P.cart(lerp(-60, 84, cl(s / 8)), 262, 0.92, now, { load: 'stone' }); act(B, s, now); }); },
    store: ({ s, now, p, B }) => { const v = cam(p, now); vault(v, now, { room: 1, full: 1 }); lens(v, 1, () => { for (const [x, k] of [[182, 1.1], [214, 0.9]]) S.jar(x, 240, k, '#c2713f'); for (const x of [256, 292]) { oval(x, 226, 17, 15, '#c9a878'); limb([[x - 7, 212], [x + 7, 212]], '#8a6442', 3); } for (let n = 0; n < 7; n++) { const x = 326 + n * 15; limb([[x, 238], [x + 7, 74]], '#8a5a34', 3); poly([[x + 7, 56], [x + 3, 76], [x + 12, 76]], '#d9dbe0'); } for (let n = 0; n < 3; n++) shield(338 + n * 40, 206, 1.25, ['#8c5a34', '#a8433f', '#7a5a3a'][n]); act(B, s, now); }); },
    look: ({ s, now, p, B }) => { const v = cam(p, now), u = p.u, near = B.p.near; P.rampart(v, now, { time: near ? 'dawn' : 'day' }); lens(v, 0.55, () => { if (u > 0.02) for (let n = 0; n < 16; n++) { const q = cl(near ? 0.42 + n * 0.035 + s * 0.012 : u * 0.42 - n * 0.022 + s * 0.008), C = [[295, 110], [262, 124], [236, 140], [204, 160], [168, 186]], w = q * 4, i = Math.min(3, Math.floor(w)), f = w - i; if (q <= 0.02) continue; mini(lerp(C[i][0], C[i + 1][0], f) + (n % 2) * 7, lerp(C[i][1], C[i + 1][1], f), 0.14 + q * 0.42, n * 3 + 1, { face: -1, walk: now * 5, load: n % 2 }); } }); lens(v, 1, () => { box(-60, 206, 700, 34, near ? '#d9b09e' : '#d9c197'); act(B, s, now); }); },
    /** 利未人的院子：房子、羊圈、无花果树 */
    farm: ({ s, now, p, B }) => { const v = cam(p, now), time = B.p.time ?? 'day', t = G.tone(time); G.hills(v, now, { time, dry: 0.15, village: 1 }); lens(v, 1, () => { box(-1600, 232, 3600, 1100, t('#c9ad7c')); box(268, 120, 150, 118, t('#d8bd92')); box(396, 120, 24, 118, t('#b99b70')); box(260, 112, 168, 11, t('#b99b70'), 2); box(312, 160, 42, 78, time === 'dawn' ? t('#6d3f27') : t('#4a352c'), 2); if (time === 'dawn') { limb([[312, 198], [354, 198]], t('#a8843f'), 3); oval(346, 198, 4, 4, t('#e0b060')); } box(372, 146, 17, 17, time === 'dusk' ? '#ffcf82' : t('#4a352c'), 1); for (let n = 0; n < 12; n++) box(272 + RN[n] * 116, 130 + RN[n + 20] * 92, 14, 3, t('#c4a678'), 1);
      for (const [x, g0] of [[-86, 0], [-46, 1], [-8, 0]]) S.sheep(x, 230, 1, now, t('#f2ead9'), 1, g0); yardwall(t); figtree(88, 242, 1.05, t, now); act(B, s, now, { after: load }); }); },
    /** 山上的公山羊和金牛犊 */
    goats: ({ s, now, p, B }) => { const v = cam(p, now), t = G.tone('dusk'); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 0 }); lens(v, 1, () => { poly([[-1600, 1000], [-1600, 246], [40, 240], [120, 226], [380, 226], [470, 240], [1900, 246], [1900, 1000]], t('#a3a266')); G.calf(268, 228, 1.05, now); /* 石头刻的山羊像，立在高台上 */ put(84, 232, 1, () => { box(-32, -10, 64, 10, t('#b59c74'), 2); box(-26, -34, 52, 26, t('#d2bb92'), 2); limb([[-26, -34], [26, -34]], t('#eedcb6'), 3); g.translate(0, -18); for (const u of [-12, -5, 7, 13]) limb([[u, -36], [u, -17]], t('#b8b2a6'), 5); box(-18, -20, 38, 4, t('#a39c90')); oval(0, -42, 20, 10, t('#b8b2a6')); poly([[10, -46], [18, -66], [30, -62], [24, -40]], t('#b8b2a6')); oval(27, -63, 9, 6.4, t('#c9c3b6')); limb([[22, -68], [14, -84], [2, -86]], '#e6d3a4', 4); limb([[26, -69], [22, -88], [10, -94]], '#e6d3a4', 4); limb([[31, -58], [29, -46]], t('#a39c90'), 3); }); P.incense(136, 232, 0.8, now, t); act(B, s, now); crowd(-260, 40, 262, 0.8, now, { rows: 1, step: 34, t }); }); },
    night: ({ s, now, p, B }) => { const v = cam(p, now); G.cottage(v, now, { time: 'night', lamp: 1, fire: 0.2 }); lens(v, 1, () => { G.stool(204, 241); box(228, 206, 40, 5, '#8a6040', 2); limb([[248, 210], [248, 240]], '#6d3f27', 5); for (const [x, k] of [[318, 1], [342, 0.8]]) { oval(x, 230, 17 * k, 13 * k, '#5a4a44'); box(x - 17 * k, 216, 34 * k, 5, '#7a6a60', 2); } poly([[262, 240], [256, 218], [268, 208], [298, 210], [308, 222], [302, 240]], '#a88a5a'); limb([[262, 212], [300, 214]], '#6b4a2c', 3); act(B, s, now); }); },
    /** 手掌里的钥匙 */
    key: ({ now, p }) => { const v = cam(p, now); S.wash(['#e6bd98', '#c99a70']); lens(v, 1, () => { box(-1600, -900, 3600, 2300, '#53301f'); for (let n = -10; n < 18; n++) { box(n * 60, -100, 56, 420, n % 2 ? '#6d4430' : '#764b35'); } box(206, 40, 46, 66, '#8a6442', 3); box(214, 50, 30, 9, '#6b4a2e', 2); box(219, 70, 20, 14, '#3a2a22', 4); limb([[176, 96], [262, 96]], '#6b4a2e', 9); P.arm([-60, 330], [140, 190], '#d9cfb4', '#4f7f8a', '#a56b45', 62); const sk = '#a56b45'; oval(170, 182, 40, 27, sk, -0.3); for (let n = 0; n < 4; n++) limb([[186 + n * 5, 194 - n * 8], [222 + n * 6, 182 - n * 11], [244 + n * 3, 174 - n * 12]], n % 2 ? '#9a603c' : sk, 14); woodkey(158, 164 + Math.sin(now * 1.1), 1.5, -0.2); limb([[146, 178], [160, 152], [184, 148]], '#b0744c', 14); }); },
    bethel: ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.3, village: 1 }); lens(v, 0.9, () => { box(250, 176, 200, 60, '#d6c298', 2); box(238, 212, 224, 26, '#c4ac84', 2); for (let n = 0; n < 9; n++) box(244 + n * 24, 218, 19, 8, '#ad9468', 1); G.calf(346, 178, 1.15, now); glow(362, 96, 120, 0.42 + 0.14 * Math.sin(now * 1.7), '255,246,206'); for (let n = 0; n < 8; n++) { const a = n * Math.PI / 4 + now * 0.05; limb([[362 + Math.cos(a) * 24, 92 + Math.sin(a) * 24], [362 + Math.cos(a) * 46, 92 + Math.sin(a) * 46]], 'rgba(255,248,214,.55)', 2.4); } }); lens(v, 1, () => { box(-1600, 236, 3600, 34, '#dcc594'); act(B, s, now); }); },
    road: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: B.p.many ? 'dawn' : 'day', dry: 0.3 }); lens(v, 1, () => { if (B.p.many) { minis(620, 18, 232, 0.62, now, s); minis(560, 14, 264, 0.95, now, s); } else minis(330, 4, 236, 0.8, now, s); act(B, s, now); }); },
    gate: ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: 'dawn', open: 1 }); lens(v, 1, () => { minis(10, 9, 238, 0.7, now, s * 0.6); act(B, s, now); }); },
    temple: ({ s, now, p, B }) => { const v = cam(p, now), f = B.p.folk; G.temple(v, now, { time: f ? 'day' : 'dawn', doors: 0.5, smoke: 0.8 }); lens(v, 1, () => { if (f) { crowd(-300, 90, 236, 0.72, now, { rows: 2, step: 27 }); crowd(290, 700, 236, 0.72, now, { rows: 2, step: 27, face: -1 }); } act(B, s, now, { after: load }); }); },
    hall: ({ s, now, p, B }) => { const v = cam(p, now); G.court(v, now, { time: 'day' }); lens(v, 1, () => { for (let n = 0; n < 15; n++) mini(-110 + n * 20, 240 + (n % 3) * 5, 0.62 + RN[n] * 0.4, n * 3 + 1, { face: n % 5 === 2 ? -1 : 1, walk: n % 4 === 0 ? now * 5 : null }); act(B, s, now); }); },
    /** 儿子们骑着驴，往各条路上散开 */
    sons: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.25, village: 1 }); lens(v, 0.8, () => { box(150, 112, 90, 100, '#d8c196'); G.merlons(148, 244, 113, 0.9, '#d8c196'); for (const x of [140, 222]) { box(x, 92, 30, 120, '#e2cfa6'); G.merlons(x - 2, x + 34, 93, 0.7, '#e2cfa6'); } box(180, 164, 32, 48, '#6d3f27', 2); }); lens(v, 1, () => { box(-1600, 230, 3600, 40, '#dcc594'); const u = s * 13; for (const [w, x, y, f, k] of [['s1', 150 - u * 0.8, 238, -1, 1], ['s2', 236 + u * 0.8, 238, 1, 1], ['s3', 176 - u * 0.25, 264, -1, 1.16]]) { G.rider(w, x, y, { k: 1.1 * k, now, face: f, go: 1 }); S.donkey(x - f * 70, y + 2, 0.95, now, { face: f, go: 1, load: 1 }); } }); },
    roof: ({ s, now, p, B }) => { const v = cam(p, now); P.roof(v, now, { time: 'dusk' }); lens(v, 1, () => act(B, s, now)); },
    /** 利未人在耶路撒冷的屋子。墙上挂着钥匙 */
    home: ({ s, now, p, B }) => { const v = cam(p, now); G.cottage(v, now, { time: 'day', fire: 0.4 }); lens(v, 1, () => { limb([[200, 124], [200, 132]], '#6d3f27', 3); woodkey(200, 136, 0.46, Math.PI / 2); G.stool(190, 241); act(B, s, now); }); },
    /** 他出门去当班，孩子留在屋里 */
    leave: ({ s, now, p, B }) => { const v = cam(p, now); G.cottage(v, now, { time: 'day', fire: 0.4 }); lens(v, 1, () => { limb([[200, 124], [200, 132]], '#6d3f27', 3); woodkey(200, 136, 0.46, Math.PI / 2); G.stool(190, 241); act(B, s, now); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
