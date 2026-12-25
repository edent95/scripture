// 《历代志下》第 18 章，「讲成故事」的写法：约沙法一句「我和你一样」说出口，就再也收不回来；战场上他真的被当成了亚哈，一喊，圈子就开了。
// 亚哈的死不画，只画太阳落下、一辆不再动的车。异象用散开的羊和上面来的光。打谷场、天上的光、战车的圈子写在本章；其余在 kings-stage.js、judah-stage.js。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const LOOKS = {
  micaiah: Q('man', { skin: '#a26a44', hair: '#5a4636', beard: '#5a4636', cloth: '#e3d3a8', top: '#e3d3a8', shade: '#bda97a', sash: '#7a5a3a' }), zedekiah: Q('man', { hair: '#241a1a', beard: '#241a1a', cloth: '#c06a34', top: '#c06a34', shade: '#944e24', sash: '#3f4650', turban: '#7a3a24' }),
  ahabplain: Q('ahab', { crown: 0, top: '#8a6a4a', cloth: '#7a5a40', shade: '#5c432f', sash: '#4a3a30', edge: '#a8875a', armour: 1, gown: 0 }), asa: Q('hezekiah', { hair: '#e9e4da', beard: 1, cloth: '#2f8a94', top: '#2f8a94', shade: '#226a72' }), hanani: Q('man', { skin: '#96603c', hair: '#cfc6b4', beard: '#cfc6b4', cloth: '#8f7a5a', top: '#8f7a5a', shade: '#6d5c42', sash: '#3a2a22' }),
  jehoram: { ...FOLK.rehoboam, beard: '#3a241c', top: '#3f5f8f', cloth: '#3f5f8f', shade: '#2d466b', sash: '#e0b060', crown: 0 }, jehoyoung: Q('hezekiah', { crown: 0, hair: '#3a2a22', beard: '#3a2a22', cloth: '#3f6f9f', top: '#3f6f9f', shade: '#2f557c' }),
  athaliah: { ...FOLK.jezebel, top: '#8a2f6f', cloth: '#8a2f6f', shade: '#682254' }, aram: Q('man', { hair: '#241a1a', beard: '#241a1a', cloth: '#b0692f', top: '#b0692f', shade: '#8a4f1e', sash: '#3f8f8a', turban: '#d8c9a4' }),
  p1: Q('man', { hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#9a7a5a', top: '#9a7a5a', shade: '#775c42', sash: '#c06a34' }), p2: Q('man', { skin: '#94603d', cloth: '#a8655a', top: '#a8655a', shade: '#824a42', sash: '#e0c07a', turban: '#e6d7b4' }),
};
const SE = { x: 330, y: 206, f: -1, sit: 1, seat: 26 }, SW = { x: 262, y: 206, f: -1, sit: 1, seat: 26 }, TWO = { ahab: SE, jehoshaphat: SW }, SP = { hold: 'spear', h1: [18, -58] };
const BASE = { feast: { pro: 0 }, floor: { li: 0, crowd: 1 }, ask: {}, prison: {}, sheep: { u: 0 }, heaven: { spirit: 0 }, tent: {}, road: {}, field: { ring: 0, open: 0, crown: 1 }, dusk: {}, home: {}, front: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['犹大王约沙法有钱，有名望', 'front', 8, { cx: 200, cy: 148, z: 1.15, cast: { jehoshaphat: { x: 176, from: 40, t: 5, f: 1, go: 1, pace: 4 }, courtier: { x: 122, from: -10, t: 5, f: 1, go: 1, pace: 4 }, courtier2: { x: 78, from: -54, t: 5, f: 1, go: 1, pace: 4 } } }],
  ['让儿子娶了以色列王亚哈的女儿', 'front', 7, { cx: 214, cy: 148, z: 1.55, cast: { jehoshaphat: { x: 142, f: 1, h1: [28, -58] }, athaliah: { x: 258, f: -1, h1: [22, -56] }, jehoram: { x: 206, f: 1, h1: [24, -54] }, courtier: null, courtier2: null } }],
  ['连牵马的人都坐上了席', 'feast', 8, { cx: 204, cy: 150, z: 1.2, cast: { ahab: { x: 262, y: 236, f: -1, h1: [26, -56], hold: 'cup' }, jehoshaphat: { x: 158, y: 236, f: 1 }, courtier2: { x: 98, y: 236, f: 1 }, courtier: { x: 330, y: 236, f: -1 } } }],
  ['肉是人家的，酒也是人家的', 'feast', 7, { cx: 178, cy: 146, z: 2.1, cast: { jehoshaphat: { nod: 0.2, h1: [22, -52], hold: 'cup' } } }],
  ['四百个人，声音齐得像一个人', 'feast', 8, { cx: 120, cy: 146, z: 0.98, pro: 1, cast: { p1: { x: 34, y: 250, f: 1, h1: [26, -80] }, p2: { x: -8, y: 254, f: 1, h1: [24, -74] }, zedekiah: { x: -50, y: 250, f: 1, h1: [26, -70] } } }],
  ['心里反而不踏实', 'feast', 7, { cx: 134, cy: 146, z: 1.9, cast: { jehoshaphat: { f: -1, nod: 0.12, h1: [14, -44], hold: undefined } } }],
  ['有是有一个，叫米该雅', 'feast', 7, { cx: 222, cy: 146, z: 2, cast: { jehoshaphat: { f: 1, nod: 0.04 }, ahab: { h1: [30, -44], hold: undefined, lean: 0.1 } } }],
  ['举着一对铁角跑来跑去', 'floor', 8, { cx: 170, cy: 148, z: 1.6, horns: 1, cast: { jehoshaphat: SW, ahab: SE, p1: { x: 70, y: 250, f: 1, h1: [24, -78] }, p2: { x: 34, y: 248, f: 1, h1: [24, -74] }, zedekiah: { x: 158, y: 244, from: 100, t: 2, f: 1, lean: 0.3, nod: 0.3, h1: [30, -96], h2: [24, -98], hold: 'horns' } } }],
  ['路上有人劝他', 'ask', 7, { cx: 200, cy: 150, z: 1.5, cast: { courtier2: { x: 164, from: 96, t: 6, f: 1, go: 1, pace: 4, h1: [28, -58] }, micaiah: { x: 226, from: 158, t: 6, f: 1, go: 1, pace: 4 } } }],
  ['起先他也说，上去吧', 'floor', 7, { cx: 246, cy: 146, z: 1.4, cast: { ...TWO, micaiah: { x: 186, y: 246, from: 60, t: 2.6, f: 1, h1: [26, -60] }, zedekiah: { x: 122, y: 246, f: 1 }, p1: { x: 78, y: 250, f: 1 } } }, true],
  ['散在山上，好像没有牧人', 'sheep', 9, { cx: 204, cy: 146, z: 1.12, u: 1 }],
  ['亚哈转过来对约沙法说', 'floor', 7, { cx: 296, cy: 138, z: 2, cast: { jehoshaphat: { ...SW, nod: 0.12 }, ahab: { ...SE, h1: [30, -62], lean: 0.12 }, micaiah: { x: 186, y: 246, f: 1 } } }, true],
  ['羊还在，牧人哪里去了', 'floor', 7, { cx: 300, cy: 140, z: 2.6, cast: { jehoshaphat: { ...SW, f: 1, nod: 0.06 }, ahab: { ...SE, h1: undefined, lean: 0 } } }],
  ['米该雅还没有说完', 'heaven', 9, { cx: 206, cy: 134, z: 1.1, cast: { micaiah: { x: 190, y: 246, f: 1, h1: [24, -84], h2: [16, -80], nod: -0.2 } } }],
  ['有一个灵站了出来', 'heaven', 9, { cx: 214, cy: 128, z: 1.35, spirit: 1 }],
  ['打了米该雅一个耳光', 'floor', 7, { cx: 168, cy: 142, z: 1.75, cast: { ...TWO, micaiah: { x: 188, y: 246, f: -1, lean: -0.16, nod: -0.14 }, zedekiah: { x: 146, y: 246, from: 96, t: 1.4, f: 1, h1: [32, -86] } } }, true],
  ['两个兵夹着米该雅', 'floor', 8, { cx: 170, cy: 146, z: 1.4, cast: { zedekiah: null, ahab: { ...SE, h1: [34, -74] }, micaiah: { x: 64, y: 246, from: 176, t: 7, f: -1, go: 1, pace: 4 }, g1: { w: 'northguard', x: 110, y: 246, from: 222, t: 7, f: -1, go: 1, pace: 4, h1: [28, -58] }, g2: { w: 'northguard', x: 16, y: 246, from: 128, t: 7, f: -1, go: 1, pace: 4, ...SP, carry: 1 } } }],
  ['约沙法知道这样的事', 'prison', 8, { cx: 206, cy: 150, z: 1.4, cast: { hanani: { x: 270, f: 1, nod: 0.12 }, asa: { x: 150, f: 1, h1: [32, -66] }, jehoyoung: { x: 96, f: 1, nod: 0.16 } } }],
  ['他的手抬了一下', 'floor', 7, { cx: 252, cy: 150, z: 2.3, hand: 1, cast: { jehoshaphat: { ...SW, h1: [16, -42], nod: 0.24 }, ahab: SE } }, true],
  ['米该雅回过头来喊', 'floor', 7, { hand: 0, cx: 130, cy: 144, z: 1.9, cast: { micaiah: { x: 128, y: 246, f: 1, h1: [28, -92], h2: [-14, -84], nod: -0.2 }, g1: { w: 'northguard', x: 164, y: 248, f: -1, h1: [30, -60] }, g2: { w: 'northguard', x: 78, y: 248, f: 1, h1: [30, -60] }, ahab: SE } }],
  ['约沙法听见了，还是去了', 'road', 8, { cx: 206, cy: 150, z: 1.15 }],
  ['亚哈换上一身普通的甲', 'tent', 8, { cx: 206, cy: 150, z: 1.5, cast: { ahabplain: { x: 250, f: -1, h1: [28, -58] }, jehoshaphat: { x: 160, f: 1, nod: 0.1 } } }],
  ['对面的亚兰王下过一道命令', 'field', 7, { cx: 206, cy: 146, z: 1.25, order: 1, cast: { benhadad: { x: 236, f: -1, h1: [32, -74] }, aram: { x: 160, f: 1, ...SP }, a2: { w: 'aram', x: 118, f: 1, ...SP }, a3: { w: 'aram', x: 76, f: 1, ...SP } } }],
  ['整片战场上，只有一个人穿着朝服', 'field', 8, { cx: 206, cy: 140, z: 0.95, ring: 0.3 }, true],
  ['战车一辆接一辆掉过头来', 'field', 9, { cx: 206, cy: 146, z: 1.15, ring: 1 }],
  ['它们围成一个圈', 'field', 6, { cx: 204, cy: 134, z: 2, ring: 1, cry: 0 }],
  ['在酒席上，他对亚哈说', 'feast', 7, { pro: 0, cx: 208, cy: 146, z: 1.9, cast: { ahab: { x: 262, y: 236, f: -1, h1: [30, -62], hold: 'cup' }, jehoshaphat: { x: 158, y: 236, f: 1, h1: [30, -62], hold: 'cup' } } }, true],
  ['约沙法喊了出来', 'field', 8, { cx: 204, cy: 130, z: 1.7, ring: 1, cry: 1, li: 0.6 }],
  ['「耶和华帮助了他', 'field', 7, { cx: 204, cy: 142, z: 1.2, li: 1 }],
  ['车轮擦着他过去了', 'field', 7, { cx: 200, cy: 190, z: 2.3, wheel: 1 }],
  ['圈子散开，他们都转了回去', 'field', 8, { cx: 206, cy: 142, z: 1.05, ring: 1, open: 1, cry: 0, li: 0.4, wheel: 0 }],
  ['有个兵「随手拉弓」', 'dusk', 7, { cx: 206, cy: 146, z: 1.35, bow: 1, cast: { aram: { x: 150, f: 1, h1: [30, -72], h2: [8, -72] } } }],
  ['亚哈撑着站在车上', 'dusk', 9, { cx: 214, cy: 140, z: 1.1 }, true],
  ['约沙法叫人掉转马头', 'home', 9, { cx: 178, cy: 172, z: 1.7, cast: { jehoshaphat: { x: 176, from: 280, t: 9, f: -1, go: 1, pace: 4, nod: 0.18, rip: 1 }, kguard: { x: 262, from: 366, t: 9, f: -1, go: 1, pace: 4, nod: 0.2 } } }],
  ['儿媳妇会出来迎接他', 'front', 9, { cx: 214, cy: 148, z: 1.35, time: 'dusk', cast: { athaliah: { x: 224, f: -1, h1: [22, -58], h2: [18, -56] }, jehoshaphat: { x: 128, from: 30, t: 4, f: 1, nod: 0.2 } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g, crowd } = P, { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat } = S;
  /** 一片兵：矛尖在动 */
  const host = (x0, x1, y, k, now, [c, d, b], { rows = 3, step = 13, walk = 0, t = (q) => q } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + r * 5, n = 0; x < x1; x += step * k, n++) S.soldier(x + RN[(n + r * 40) % 400] * 3, y + r * 7 * k - (walk ? Math.abs(Math.sin(now * 5 + n)) * 1.2 : 0), k, t(c), t(d)); if (b) for (let x = x0 + 20; x < x1; x += 130 * k) S.banner(x, y, 40 * k, t(b), now + x); };
  /** 大盾牌，正中 (x, y) */
  const shield = (x, y, k = 1, c = '#8c5a34') => put(x, y, k, () => { box(-15, -27, 30, 54, '#4a2f24', 9); box(-12.4, -24.4, 24.8, 48.8, c, 7); limb([[0, -22], [0, 22]], '#d9b060', 2.6); limb([[-11, 0], [11, 0]], '#d9b060', 2.6); oval(0, 0, 6, 6, '#e8c47a'); });
  /** 散在地上的盾、矛、盔 */
  const strewn = (x0, x1, y0, y1, n, k, t = (c) => c) => { for (let i = 0; i < n; i++) { const x = lerp(x0, x1, RN[i + 10]), y = lerp(y0, y1, RN[i + 70]), q = k * (0.7 + (y - y0) / (y1 - y0 + 1) * 0.5), z = i % 4; put(x, y, q, () => { if (z === 0) { oval(0, 0, 13, 5, t('#8a5a34')); oval(0, -1.4, 10, 3.6, t('#b98a4a')); oval(0, -2, 3, 1.4, t('#e0b060')); } else if (z === 1) { limb([[-28, 2], [26, -3]], t('#7a5236'), 2.4); poly([[26, -6], [36, -3.6], [26, 0]], t('#e6dcc0')); } else if (z === 2) { limb([[-20, 0], [18, -9]], t('#d8b777'), 2); poly([[18, -9], [30, 2], [8, 3], [2, -5]], t('#a8433f')); } else { oval(0, -4, 8, 6, t('#b88f42')); limb([[-8, -2], [8, -2]], t('#8a6430'), 2); } }, (RN[i + 130] - 0.5) * 0.5); } };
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
  /** 一张长桌，人坐在后面；桌面 y = 196 */
  const longtable = (x0, w, cloth = '#ead9b4') => { poly([[x0 + 2, 200], [x0 + w - 2, 200], [x0 + w + 4, 244], [x0 - 4, 244]], cloth); for (let q = x0 + 16; q < x0 + w - 8; q += 26) limb([[q, 206], [q - 1, 241]], '#cdb98e', 2); limb([[x0 - 4, 240], [x0 + w + 4, 240]], '#a83f4c', 3); box(x0 - 8, 194, w + 16, 8, '#8f5634', 3); };
  /** 车马扬起的土：几团淡黄的影子慢慢散开 */
  const haze = (x, y, k, now, a = 0.3, c = '236,208,164') => { for (let i = 0; i < 4; i++) { const u = m1(i / 4 + now * 0.13); oval(x + (i - 1.5) * 16 * k, y - u * 34 * k, (16 + u * 26) * k, (7 + u * 13) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  /** 王宫底下的牢房：铁栏在 222–326；open 门开着 */
  const jail = (now, draw, open = 0) => { cellar('#7f7468', '#70665b', '#5c5148'); box(222, 74, 104, 166, '#2c2526'); draw(); for (let n = 0; n < 8; n++) { const x = open ? 326 + n * 4 : 226 + n * 14; limb([[x, 74], [x, 240]], '#4f4a4c', open ? 2.4 : 4); } for (const y of [74, 156, 238]) limb([[open ? 324 : 220, y], [open ? 358 : 328, y]], '#5f595b', 5); G.lampstand(52, 240, 92, now, 1); };
  /** 撒玛利亚城门口的打谷场：两张王座，下面一片人 */
  const seats = () => { box(226, 206, 156, 36, '#c9b184', 3); box(218, 226, 172, 18, '#b09568', 2); limb([[226, 206], [382, 206]], '#ecdcb8', 3); for (const x of [270, 340]) { box(x - 18, 178, 36, 28, '#8f5634', 3); box(x + 12, 128, 9, 78, '#a8703c', 2); box(x - 20, 174, 40, 7, '#a83f4c', 2); oval(x + 16, 126, 7, 7, '#f0b451'); } };
  const torn = (id, x, y, f, k, c, X, Y) => { extra(id, x, y, f, k, c, X, Y); if (c.hold === 'horns') { for (const e of [0, 13]) { limb([[x + e - 6, y - 2], [x + e + 8, y - 12], [x + e + 14, y - 32]], '#565b64', 6); limb([[x + e - 5, y - 3], [x + e + 8, y - 13]], '#9aa2ac', 2); } box(x - 12, y - 4, 28, 8, '#3f4650', 2); } if (c.rip) { poly([[X - f * 13, Y - 5], [X - f * 7, Y - 40], [X - f * 1, Y - 5]], '#f1ead8'); for (let n = 0; n < 3; n++) limb([[X - f * (12 - n * 5), Y - 6], [X - f * (13 - n * 5), Y + 2]], '#3a5f94', 1.6); } };

  const aramcar = (x, y, k, now, f, go = 1) => G.chariot(x, y, k, now, { face: f, go, c: '#b0692f', d: '#7a4520', horse: '#4a3228', rider: () => person('aram', 2, 0, { lean: 0.2, h1: [30, -62], breath: 0 }) });
  /** 他的手抬起来，又放回膝盖上 */
  const hand = (B, s) => { if (!B.p.hand) return B; const u = ramp(s, 0.6, 1.8) - ramp(s, 3.4, 4.6), c = B.p.cast; return { ...B, p: { ...B.p, cast: { ...c, jehoshaphat: { ...c.jehoshaphat, h1: [18 + 12 * u, -40 - 34 * u] } } } }; };
  return paint({
    front: ({ s, now, p, B }) => { const v = cam(p, now); G.front(v, now, { time: B.p.time ?? 'day', open: 0.6 }); lens(v, 1, () => act(B, s, now)); },
    /** 撒玛利亚的象牙宫，摆满了菜 */
    feast: ({ s, now, p, B }) => { const v = cam(p, now); G.ivory(v, now, { time: 'dusk', lamps: 1, seat: 'none' }); lens(v, 1, () => { act(B, s, now, { only: Object.keys(B.p.cast).filter((id) => !/^(p\d|zed)/.test(id)) }); longtable(70, 290, '#7f2f4a'); for (const [x, c] of [[104, '#a8603a'], [186, '#b8703f'], [262, '#a8603a'], [330, '#b8703f']]) { oval(x, 194, 27, 5, '#f0c46a'); oval(x, 185, 21, 10, c); oval(x + 16, 181, 9, 6, c); limb([[x + 22, 180], [x + 32, 174]], '#f1e6cc', 3); } for (const x of [142, 224, 298]) { P.bread(x, 192, 0.9); G.cup(x + 14, 192, 0.8); } if (B.p.pro) { crowd(-460, 20, 262, 0.8, now, { rows: 2, step: 25 }); act(B, s, now, { only: ['zedekiah', 'p2', 'p1'] }); } }); },
    floor: ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { oval(160, 252, 360, 30, '#e0c88e'); for (let n = 0; n < 26; n++) limb([[-160 + n * 25, 246 + (n % 4) * 7], [-150 + n * 25, 244 + (n % 4) * 7]], '#c9a85e', 2); seats(); const cry = B.p.horns || !B.p.cast.micaiah; crowd(-420, 90, 234, 0.8, now, { rows: 3, step: 25 }); if (cry) for (let n = 0; n < 14; n++) { const x = -190 + n * 20, y = 188 + (n % 3) * 8; limb([[x, y + 12], [x + 5, y - 8 + Math.sin(now * 5 + n) * 5]], '#9a6040', 3.2); } act(hand(B, s), s, now, { after: torn }); }); },
    ask: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => act(B, s, now)); },
    prison: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { jail(now, () => act(B, s, now)); }); },
    /** 山坡上散开的羊，牧人的杖倒在地上 */
    sheep: ({ s, now, p }) => { const v = cam(p, now), u = ramp(s, 0.4, 8); G.hills(v, now, { time: 'dusk', dry: 0.5, village: 0 }); const t = G.tone('dusk'); lens(v, 1, () => { limb([[190, 250], [262, 238]], t('#8a5a34'), 4); g.beginPath(); g.arc(266, 232, 7, -2.6, 1.6); g.strokeStyle = t('#8a5a34'); g.lineWidth = 4; g.stroke(); for (let n = 0; n < 17; n++) { const a = n * 2.399, r = lerp(18, 60 + (n % 6) * 36, u), x = 210 + Math.cos(a) * r * 1.35, y = 226 + Math.sin(a) * r * 0.3, k = 0.62 + (y - 190) * 0.007; S.sheep(x, y, Math.max(0.4, k), now * (1 - u) + n, t('#f2ead9'), Math.cos(a) > 0 ? 1 : -1, n % 3 === 0 ? 1 : 0); } }); },
    /** 天上的光：不画宝座上的那一位，只有光和两边站着的一排排光 */
    heaven: ({ s, now, p, B }) => { const v = cam(p, now); sky('night', v, now, { sun: null, hills: ['#28305a', '#20274b'], y: 200 }); lens(v, 0.7, () => { glow(206, 60, 230, 0.9, '255,228,160'); glow(206, 50, 90, 0.9, '255,250,226'); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const x = 206 + e * (52 + n * 25), y = 84 + n * 5 + Math.sin(now * 1.2 + n) * 1.6, a = ramp(s, n * 0.18, n * 0.18 + 1); fade(a * (0.85 - n * 0.06), () => { oval(x, y, 7, 26, '#ffe7ae'); oval(x, y - 32, 6, 6, '#fff6da'); }); } if (B.p.spirit) { const u = ramp(s, 0.8, 4.5), x = lerp(258, 226, u), y = lerp(84, 118, u); oval(x, y, 8, 28, '#fff1c4'); oval(x, y - 34, 7, 7, '#fffaf0'); } }); lens(v, 1, () => { flat(232, '#39436a'); act(B, s, now); }); },
    road: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dawn', dry: 0.5, village: 0 }); const t = G.tone('dawn'); lens(v, 1, () => { box(-1600, 236, 3600, 32, t('#dcc594')); host(-420, 40, 236, 1.8, now, ['#4f6a86', '#3a2a22', '#3f6f9f'], { rows: 2, step: 14, walk: now * 5, t }); for (const [w, x, c] of [['ahab', 96 + s * 4, '#7c4a8c'], ['jehoshaphat', 252 + s * 4, '#b8433a']]) G.chariot(x, 256, 1.02, now, { c, rider: () => person(w, 2, 0, { h1: [28, -52], breath: 0 }) }); }); },
    /** 军营的帐篷里：一件旧袍，一件朝服 */
    tent: ({ s, now, p, B }) => { const v = cam(p, now); S.wash(['#4a2430', '#7a3f3a', '#a8643f']); lens(v, 1, () => { for (let n = -16; n < 24; n++) poly([[200 + n * 26, -200], [200 + n * 26 + 13, -200], [200 + n * 62 + 31, 240], [200 + n * 62, 240]], 'rgba(236,196,130,.16)'); poly([[-1600, -600], [1900, -600], [1900, 24], [200, -14], [-1600, 24]], '#5a2a34'); for (const x of [40, 366]) box(x - 5, 10, 10, 232, '#8f5634'); box(-1600, 238, 3600, 1100, '#8a5a48'); G.lampstand(76, 240, 96, now, 1); box(300, 210, 60, 30, '#6d3f27', 3); poly([[296, 210], [302, 200], [352, 200], [364, 212], [358, 232], [340, 214], [306, 216]], '#7c4a8c'); limb([[302, 202], [352, 202]], '#f0b451', 3); G.crown(330, 200, 0.9); act(B, s, now); }); },
    /** 战场。ring 圈子合拢，open 又散开；cry 约沙法在喊；wheel 近看两只轮子 */
    field: ({ s, now, p, B }) => { const v = cam(p, now), q = B.p; G.hills(v, now, { time: 'day', dry: 0.85, village: 0 }); if (q.wheel) { lens(v, 1, () => { flat(232, '#cdb27a'); const wheel = (x, y, r, a, c) => { oval(x, y, r, r, '#4a2e22'); oval(x, y, r - 6, r - 6, '#cdb27a'); for (let n = 0; n < 6; n++) limb([[x, y], [x + Math.cos(a + n * Math.PI / 3) * (r - 4), y + Math.sin(a + n * Math.PI / 3) * (r - 4)]], '#6b4530', 5); oval(x, y, 9, 9, c); }; box(110, 128, 78, 56, '#b8433a', 8); limb([[112, 132], [186, 132]], '#f0b451', 4); box(214, 124, 82, 58, '#b0692f', 8); limb([[216, 128], [294, 128]], '#e0c07a', 4); wheel(152, 200, 40, now * 5, '#f0b451'); wheel(231, 198, 41, -now * 6, '#e0c07a'); for (let n = 0; n < 9; n++) { const u = m1(now * 2.2 + n / 9), a = -1.5 + (n - 4) * 0.28; oval(191 + Math.cos(a) * u * 52, 196 + Math.sin(a) * u * 52, 2.4 * (1 - u) + 0.4, 2.4 * (1 - u) + 0.4, '#ffe19a'); } for (let n = 0; n < 6; n++) haze(100 + n * 38, 250, 1, now, 0.4); }); return; }
      lens(v, 1, () => { flat(222, '#cdb27a'); for (let n = 0; n < 9; n++) haze(-60 + n * 66, 238, 1, now + n, 0.4); if (q.order) { host(-420, 40, 236, 1.8, now, ['#b0692f', '#3a2a22', '#3f8f8a'], { rows: 2, step: 14 }); for (let n = 0; n < 2; n++) aramcar(304 + n * 84, 250, 0.9, 0, 1, 0); act(B, s, now); return; }
        const c = q.open ? 1 : q.ring >= 1 ? (q.cry === undefined && !q.li ? ramp(s, 0.4, 7) : 1) : ramp(s, 1, 8) * 0.35, o = q.open ? ramp(s, 0.6, 7) : 0, R = lerp(330, 118, c) + o * 330; const car = (i) => { const a = i * Math.PI / 3 + 0.5 + now * 0.05, x = 206 + Math.cos(a) * R * 1.05, y = 216 + Math.sin(a) * Math.min(R, 118 + (R - 118) * 0.1) * 0.32, f = (Math.cos(a) > 0 ? -1 : 1) * (o > 0.04 ? -1 : 1); aramcar(x, y, 0.62 + (y - 180) * 0.0032, now + i, f); }; const ys = [0, 1, 2, 3, 4, 5].map((i) => [i, Math.sin(i * Math.PI / 3 + 0.5 + now * 0.05)]).sort((a, b) => a[1] - b[1]); for (const [i, y] of ys) if (y < 0) car(i); if (q.li) S.above(200, 214, q.li * 0.7, now); G.chariot(186, 226, 0.98, now, { go: c < 1 && !q.open ? 1 : 0, c: '#b8433a', horse: '#6a4632', rider: () => person('jehoshaphat', 2, 0, q.cry ? { nod: -0.4, h1: [20, -112], h2: [-14, -108], breath: 1.4 } : { h1: [26, -54], breath: 0, nod: q.open ? 0.2 : 0 }) }); for (const [i, y] of ys) if (y >= 0) car(i); }); },
    /** 日落。bow 有人随手拉弓；另一刻是亚哈的车，人靠着，影子里 */
    dusk: ({ s, now, p, B }) => { const v = cam(p, now), t = G.tone('dusk'), u = ramp(s, 0, 9); sky('dusk', v, now, { sun: [B.p.bow ? 300 : 300, B.p.bow ? 90 : lerp(118, 186, u), 20], hills: ['#7f4d68', '#64405f'], y: 172 }); lens(v, 1, () => { flat(208, t('#a88f5e')); if (B.p.bow) { host(210, 640, 226, 1.4, now, ['#5a4a4a', '#3a2a22', '#3f8f8a'], { rows: 2, step: 13, face: -1, t }); act(B, s, now); g.beginPath(); g.moveTo(180, 134); g.quadraticCurveTo(204, 168, 180, 204); g.strokeStyle = '#6b4530'; g.lineWidth = 4; g.stroke(); const r = s < 2.4 ? 1 : 0; limb([[180, 134], [180 - r * 20, 169], [180, 204]], '#f1ead8', 1.4); const ax = s < 2.4 ? 160 : 160 + (s - 2.4) * 420; if (ax < 560) limb([[ax, 169 - (s > 2.4 ? (s - 2.4) * 26 : 0)], [ax + 34, 167 - (s > 2.4 ? (s - 2.4) * 28 : 0)]], '#e6d3a4', 2.4); } else { host(-460, 40, 226, 1.4, now, ['#5a4a5a', '#3a2a22', '#5f4a78'], { rows: 2, step: 13, t }); host(360, 800, 226, 1.4, now, ['#5a4a4a', '#3a2a22', '#3f8f8a'], { rows: 2, step: 13, face: -1, t }); G.chariot(178, 250, 1.1, 0, { go: 0, c: '#6a4a3a', horse: '#4a3228', rider: () => person('ahabplain', 0, 0, { lean: -0.2, nod: 0.06, h1: [22, -52], breath: 0 }) }); strewn(60, 330, 258, 270, 4, 1, t); } }); },
    home: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'dusk', dry: 0.4 }); lens(v, 1, () => { G.chariot(300 - s * 7, 246, 0.9, now, { face: -1, c: '#b8433a', horse: '#6a4632' }); act(B, s, now, { after: torn }); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
