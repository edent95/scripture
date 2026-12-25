// 《历代志下》第 23 章，「讲成故事」的写法：第七年，利未人拿着矛守门；一个守了一辈子门的老人跟着这一天从早到晚，夜里看见门框上刻着六道线。
// 亚他利雅的死不画，只画她从让开的队伍中间走出去、空的马门。库房、院墙上的一道门写在本章；圣殿、王宫在 kings-stage.js，其余在 judah-stage.js。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', sash: '#4f7f8a' };
const LOOKS = {
  athaliah: { ...FOLK.jezebel, top: '#8a2f6f', cloth: '#8a2f6f', shade: '#682254' }, priest: Q('highpriest', { hair: '#efe9dd', beard: 1, cloth: '#efe8d6', top: '#3f5f9f', shade: '#cfc5aa', sash: '#c2713f' }),
  joash: Q('child', { cloth: '#e6d3a0', top: '#e6d3a0', shade: '#c2ad78', sash: '#4f8f9f' }), joashking: Q('child', { cloth: '#8f3f5f', top: '#8f3f5f', shade: '#6d2e47', sash: '#f0b451', edge: '#f4cf7d' }),
  cap1: Q('joab', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#4f6a86', top: '#4f6a86', shade: '#3a5068', sash: '#c9a26a' }), cap2: Q('joab', { hair: '#6a5a4c', beard: '#6a5a4c', cloth: '#6f5a3f', top: '#6f5a3f', shade: '#54432e', sash: '#b8433a' }), cap3: Q('joab', { hair: '#17131a', beard: '#17131a', cloth: '#5f7a5a', top: '#5f7a5a', shade: '#485e44', sash: '#d9b060', turban: '#c9b48a' }), cap4: Q('joab', { hair: '#4a3024', beard: '#4a3024', cloth: '#7a4a4f', top: '#7a4a4f', shade: '#5c363b', sash: '#e0c07a' }), cap5: Q('joab', { hair: '#3a2a22', beard: undefined, cloth: '#6a6a86', top: '#6a6a86', shade: '#505068', sash: '#c9a26a' }),
  keeper: Q('elder', { hair: '#efe9dd', beard: '#efe9dd', ...WHITE, sash: '#8a5a34', wrap: '#cfd8d2', band: '#6f8a86' }), lev1: Q('man', { hair: '#3a2a22', beard: '#3a2a22', ...WHITE }), lev2: Q('man', { skin: '#a26a44', hair: '#6a5a4c', beard: '#6a5a4c', ...WHITE, sash: '#b8433a' }), lev3: Q('man', { hair: '#241a1a', beard: undefined, ...WHITE, sash: '#c98a3c' }),
};
const SP = { hold: 'spear', h1: [18, -58] }, SS = { hold: 'spsh', h1: [15, -58] }, BY = { x: 210, y: 232 };
const LINE = (o = {}) => ({ lev1: { x: 96, y: 246, f: 1, ...SS }, lev2: { x: 58, y: 246, f: 1, ...SS }, l3: { w: 'lev3', x: 134, y: 246, f: 1, ...SS }, l4: { w: 'lev1', x: 288, y: 246, f: -1, ...SS }, l5: { w: 'lev2', x: 326, y: 246, f: -1, ...SS }, l6: { w: 'lev3', x: 364, y: 246, f: -1, ...SS }, ...o });
const BASE = { post: { night: 0 }, court: {}, temple: {}, vow: {}, road: {}, street: {}, map: { u: 0 }, gate: {}, store: {}, close: {}, horse: {}, baal: {}, town: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['孩子已经七岁了', 'post', 8, { cx: 190, cy: 168, z: 1.55, cast: { joash: { x: 200, y: 239, k: 0.55, f: -1, h1: [18, -60] }, priest: { x: 138, f: 1, nod: 0.24 } } }],
  ['以为一个也没有剩下', 'court', 7, { cx: 270, cy: 140, z: 1.55, cast: { athaliah: { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH } } }],
  ['耶何耶大壮起胆来', 'temple', 7, { cx: 206, cy: 146, z: 1.3, time: 'dusk', cast: { priest: { ...BY, f: -1, nod: -0.1 } } }],
  ['他请来五个百夫长', 'vow', 8, { cx: 204, cy: 152, z: 1.3, cast: { priest: { x: 300, f: -1, h1: [26, -60] }, cap1: { x: 216, from: 60, t: 2.6, f: 1 }, cap2: { x: 172, from: 16, t: 2.8, f: 1 }, cap3: { x: 130, from: -26, t: 3, f: 1 }, cap4: { x: 88, from: -68, t: 3.2, f: 1 }, cap5: { x: 46, from: -110, t: 3.4, f: 1 } } }],
  ['五个人都立了约', 'vow', 7, { cx: 176, cy: 134, z: 1.7, cast: { cap1: { h1: [14, -112] }, cap2: { h1: [14, -112] }, cap3: { h1: [14, -112] }, cap4: { h1: [14, -112] }, cap5: { h1: [14, -112] }, priest: { h1: [16, -110] } } }],
  ['他们脱下盔甲，分头出城', 'road', 8, { cx: 206, cy: 148, z: 1.2, cast: { cap1: { x: 262, from: 180, t: 9, f: 1, go: 1, pace: 4, pack: 1 }, cap2: { x: 128, from: 200, t: 9, f: -1, go: 1, pace: 4, pack: 1 }, cap4: { x: 340, from: 200, y: 256, t: 9, f: 1, go: 1, pace: 5 } } }],
  ['话是压低了声音说的', 'street', 7, { cx: 268, cy: 146, z: 1.7, cast: { cap1: { x: 254, f: 1, lean: 0.24, h1: [22, -80] }, lev1: { x: 302, y: 236, f: -1, lean: 0.14 } } }],
  ['有一个老利未人', 'street', 8, { cx: 250, cy: 138, z: 2.1, cast: { cap1: { x: 224, lean: 0, h1: [14, -44] }, lev1: null, keeper: { x: 280, y: 242, f: -1, hold: 'keys', h1: [22, -56] } } }, true],
  ['把孩子领到大家面前', 'temple', 8, { cx: 204, cy: 150, z: 1.35, time: 'dusk', cast: { priest: { x: 232, y: 232, f: -1, h1: [30, -52] }, joash: { x: 196, y: 232, k: 0.55, f: -1 }, keeper: { x: 122, f: 1, nod: 0.16 }, lev1: { x: 84, f: 1 }, lev2: { x: 300, f: -1 }, l3: { w: 'lev3', x: 338, f: -1 } } }, true],
  ['那天街上人来人往', 'gate', 8, { cx: 220, cy: 148, z: 1.2, busy: 1, cast: { keeper: { x: 186, f: 1, hold: 'keys', h1: [22, -56] } } }],
  ['进来的人分成三份', 'map', 8, { cx: 206, cy: 146, z: 1.15, u: 1 }],
  ['利未人要围着王', 'map', 7, { cx: 246, cy: 142, z: 1.8, u: 2 }],
  ['百姓只能站在院子里', 'temple', 7, { cx: 206, cy: 142, z: 1.05, time: 'day', folk: 1, cast: { priest: { ...BY, f: -1, h1: [32, -72] } } }, true],
  ['还是他原来那道门', 'gate', 7, { cx: 214, cy: 146, z: 1.55, cast: { keeper: { x: 186, f: 1, ...SP }, lev1: { x: 280, from: 100, t: 2.4, f: 1, y: 246 } } }, true],
  ['下班的一个也没有走', 'temple', 8, { cx: 206, cy: 140, z: 0.98, time: 'dawn', folk: 1, cast: { lev1: { x: 80, from: -60, t: 4, f: 1 }, lev2: { x: 122, from: -20, t: 4, f: 1 }, l3: { w: 'lev3', x: 290, f: -1 }, l4: { w: 'lev1', x: 330, f: -1 } } }, true],
  ['搬出大卫王留下的矛和盾牌', 'store', 8, { cx: 206, cy: 150, z: 1.35, cast: { priest: { x: 238, f: -1, ...SP, h1: [28, -62] }, lev1: { x: 176, f: 1, h1: [28, -62] }, lev2: { x: 130, f: 1, ...SS }, keeper: { x: 84, f: 1, ...SP } } }],
  ['有人把矛拿倒了', 'store', 8, { cx: 170, cy: 154, z: 1.9, cast: { priest: null, lev3: { x: 186, f: -1, hold: 'upside', h1: [18, -58] }, lev1: null, lev2: { x: 132, f: 1, h1: [32, -64] }, keeper: { x: 78 } } }, true],
  ['从殿的右边站到左边', 'temple', 8, { cx: 206, cy: 142, z: 1.02, time: 'day', cast: { ...LINE() } }, true],
  ['给他戴上冠冕', 'temple', 9, { cx: 206, cy: 150, z: 1.75, crown: 1, cast: { ...LINE(), l3: null, l4: null, priest: { x: 238, y: 232, f: -1, h1: [32, -76], h2: [26, -78], nod: 0.16 }, joashking: { ...BY, x: 204, k: 0.58, f: 1, hold: 'roll', h1: [18, -56], h2: [12, -52] } } }, true],
  ['「愿王万岁！」', 'temple', 7, { cx: 206, cy: 146, z: 1.2, crown: 2, folk: 1, up: 1, cast: { ...LINE(), priest: { x: 240, y: 232, f: -1, h1: [16, -112] }, joashking: { x: 206, y: 232, k: 0.58, f: -1, hold: 'roll', h1: [18, -56] } } }],
  ['夫妻俩小声说了六年', 'temple', 7, { cx: 206, cy: 184, z: 2.6, cast: { priest: { h1: [26, -56], nod: 0.24 } } }],
  ['号吹了起来', 'temple', 7, { cx: 200, cy: 146, z: 1.3, crown: 2, folk: 1, up: 1, cast: { joashking: { x: 206, y: 232, k: 0.58, f: -1 }, priest: { x: 240, y: 232, f: -1 }, lev1: { x: 128, f: 1, hold: 'trumpet', h1: [20, -92], nod: -0.1 }, lev2: { x: 88, f: 1, hold: 'trumpet', h1: [20, -92], nod: -0.1 }, l3: { w: 'lev3', x: 296, f: -1, hold: 'lyre', h1: [18, -58], h2: [22, -62] }, l4: { w: 'lev1', x: 336, f: -1, hold: 'lyre', h1: [18, -58], h2: [22, -62] } } }, true],
  ['亚他利雅自己来了', 'gate', 8, { cx: 220, cy: 148, z: 1.5, cast: { keeper: { x: 180, f: 1, h1: [26, -68], hold: 'spear' }, athaliah: { x: 350, y: 246, from: 60, t: 5, f: 1, go: 1, pace: 8, lean: 0.12 } } }, true],
  ['她一抬眼', 'temple', 8, { cx: 196, cy: 146, z: 1.35, crown: 2, time: 'day', cast: { joashking: { x: 176, y: 232, k: 0.58, f: -1, hold: 'roll', h1: [18, -56] }, priest: { x: 214, y: 232, f: -1 }, athaliah: { x: 66, y: 250, f: 1 }, l4: { w: 'lev1', x: 288, f: -1, ...SS }, l5: { w: 'lev2', x: 326, f: -1, ...SS }, lev2: { x: 112, y: 244, f: 1, ...SS } } }, true],
  ['她数过的', 'close', 7, { cx: 206, cy: 128, z: 2.3, cast: { athaliah: { x: 206, y: 240, f: 1 } } }],
  ['亚他利雅撕裂了自己的衣服', 'close', 7, { cx: 206, cy: 146, z: 1.7, cast: { athaliah: { h1: [24, -88], h2: [-18, -84], nod: -0.2, torn: 1 } } }],
  ['「不可在耶和华的殿里杀她', 'temple', 7, { cx: 200, cy: 142, z: 1.8, crown: 2, cast: { priest: { x: 214, y: 232, f: -1, h1: [34, -78] }, joashking: { x: 246, y: 232, k: 0.58, f: -1 }, l3: { w: 'lev3', x: 140, y: 246, f: -1, ...SP, h1: [28, -58], lean: 0.1 }, lev1: { x: 104, y: 246, f: -1, ...SP, h1: [28, -58], lean: 0.1 } } }, true],
  ['拿矛的人往两边让开', 'horse', 9, { cx: 206, cy: 150, z: 1.25, cast: { lev1: { x: 88, from: 170, t: 2.4, f: 1, ...SP, carry: 1 }, lev2: { x: 46, from: 130, t: 2.4, f: 1, ...SP, carry: 1 }, l3: { w: 'lev3', x: 330, y: 236, from: 250, t: 2.4, f: -1, ...SP, carry: 1 }, l4: { w: 'lev1', x: 372, y: 236, from: 292, t: 2.4, f: -1, ...SP, carry: 1 }, athaliah: { x: 262, y: 246, from: 124, t: 7.5, d: 1.6, f: 1, go: 1, pace: 4, torn: 1 } } }],
  ['替自己、百姓和王立了一个约', 'temple', 8, { cx: 206, cy: 144, z: 1.2, crown: 2, folk: 1, cast: { joashking: { x: 206, y: 232, k: 0.58, f: -1, h1: [16, -80] }, priest: { x: 240, y: 232, f: -1, h1: [20, -106], h2: [-14, -100] }, lev1: { x: 100, f: 1, nod: 0.16 }, lev2: { x: 316, f: -1, nod: 0.16 } } }, true],
  ['把庙拆了', 'baal', 8, { cx: 206, cy: 148, z: 1.15, cast: { man: { x: 120, from: 40, t: 3, f: 1, h1: [32, -78], lean: 0.14 }, man2: { x: 300, f: -1, h1: [32, -70], lean: 0.2 }, woman: { x: 70, f: 1 } } }],
  ['又照大卫当年排好的班', 'temple', 8, { cx: 200, cy: 148, z: 1.35, time: 'dusk', cast: { lev1: { x: 116, f: 1, hold: 'lyre', h1: [18, -58], h2: [22, -62] }, lev3: { x: 156, f: 1, hold: 'lyre', h1: [18, -58], h2: [22, -62] }, lev2: { x: 272, f: -1, hold: 'broom', h1: [22, -46] } } }, true],
  ['拿回了他的钥匙', 'store', 7, { cx: 172, cy: 150, z: 1.75, lean: 1, cast: { lev1: { x: 204, f: -1, h1: [22, -58] }, keeper: { x: 150, f: 1, hold: 'keys', h1: [24, -62] } } }, true],
  ['让王坐在王国的宝座上', 'court', 8, { cx: 236, cy: 144, z: 1.3, cast: { joashking: { x: COURT.seat, y: COURT.dais, k: 0.62, f: -1, sit: 1, seat: 50, crowned: 1 }, priest: { x: 262, y: 222, f: 1 }, cap1: { x: 168, f: 1, bow: 0.3 }, cap2: { x: 124, f: 1, bow: 0.3 }, cap3: { x: 80, f: 1, bow: 0.3 } } }, true],
  ['老守门人没有跟去看', 'gate', 8, { cx: 216, cy: 148, z: 1.3, time: 'dusk', far: 1, cast: { keeper: { x: 184, f: 1, hold: 'keys', h1: [22, -56] } } }, true],
  ['看见门框上刻着六道线', 'post', 9, { cx: 196, cy: 164, z: 1.7, night: 1, cast: { keeper: { x: 164, from: 40, t: 3, f: 1, hold: 'lamp', carry: 1, h1: [26, -62], nod: 0.16 } } }, true],
  ['最高的那一道，到他的胸口', 'post', 9, { cx: 204, cy: 186, z: 2.6, night: 1, cast: { keeper: { x: 178, d: 0.4, t: 1, f: 1, hold: 0, h1: [30, -64], h2: [22, -58], nod: 0.24 } } }],
  ['城里也平静了', 'town', 7, { cx: 206, cy: 140, z: 1.05 }],
  ['慢慢走了回去', 'gate', 10, { cx: 176, cy: 150, z: 1.3, time: 'night', shut: 1, cast: { keeper: { x: 60, from: 190, t: 11, d: 1, f: -1, go: 1, pace: 3, hold: 'lamp', carry: 1, h1: [22, -40], lean: 0.08 } } }, true],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g, mini, crowd } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, flat, rock } = S;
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
  /** 平常的石头屋子，盖满；(c 墙 d 石缝 f 地) */
  const cellar = (c = '#c4a47c', d = '#b3936a', f = '#9c7a56') => { box(-1600, -900, 3600, 1140, c); for (let r = 0; r < 8; r++) for (let n = -14; n < 26; n++) if (RN[(n + 14) * 8 + r] > 0.42) box(n * 58 + (r % 2) * 28, 22 + r * 27, 48, 21, d, 3); box(-1600, -900, 3600, 914, '#4c342a'); for (let n = -14; n < 26; n++) box(n * 60, 10, 16, 12, '#6d4a38', 1); box(-1600, 236, 3600, 1100, f); box(-1600, 236, 3600, 3, '#6a4e38'); for (let n = 0; n < 24; n++) oval(-500 + RN[n + 8] * 1400, 250 + RN[n + 44] * 40, 20, 2, 'rgba(60,40,30,.16)'); };
  /** 圣殿库房的门框，刻着一道道身高；marks 刻了几道，门框内侧 x = 232 */
  const post = (marks, lit = 1) => { cellar('#a98d78', '#9a7e6a', '#80644e'); box(232, 70, 92, 168, '#33262c'); box(214, 62, 20, 176, '#8f5634'); box(228, 62, 6, 176, '#6d3f27'); box(322, 62, 20, 176, '#8f5634'); box(206, 50, 144, 14, '#7a4a2f', 2); for (let n = 0; n < marks; n++) { const y = 206 - n * 6.4; limb([[214, y], [227, y]], '#f3dcae', 2); } for (const [x, k, c] of [[30, 1, '#c2713f'], [62, 0.8, '#a8744a'], [-30, 1.1, '#b98a5a'], [384, 1, '#a8744a']]) S.jar(x, 239, k, c); box(-20, 96, 110, 6, '#7a4a2f', 1); for (let n = 0; n < 4; n++) S.jar(-6 + n * 26, 97, 0.5, ['#c2713f', '#d8b080', '#8f9a7a', '#a8544a'][n]); for (let n = 0; n < 3; n++) G.scroll(262 + n * 14, 214 - (n % 2) * 9, 0.4, 0); if (lit) glow(150, 130, 190, 0.3 * lit, '255,196,120'); };
  /** 车马扬起的土：几团淡黄的影子慢慢散开 */
  const haze = (x, y, k, now, a = 0.3, c = '236,208,164') => { for (let i = 0; i < 4; i++) { const u = m1(i / 4 + now * 0.13); oval(x + (i - 1.5) * 16 * k, y - u * 34 * k, (16 + u * 26) * k, (7 + u * 13) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  /** 圣殿院墙上的一道门：门扇在 222–318；open 开多少，外面的天按时辰；keeper 站在左边 x≈190 */
  const portal = (v, now, { time = 'day', open = 1 } = {}) => { const t = G.tone(time); sky(time, v, now, { sun: null, hills: ['#a9b596', '#8c9f78'].map(t), y: 196 }); lens(v, 0.8, () => { box(150, 200, 240, 100, t('#c4ad76')); for (let n = 0; n < 5; n++) G.block(226 + n * 20, 206 - (n % 2) * 6, 0.5, { t, lit: time === 'night' && n % 2 }); }); lens(v, 1, () => { const w = t('#d8c39a'), d = t('#bfa67c'); box(-1600, -900, 1822, 1140, w); box(318, -900, 1700, 1140, w); box(210, -900, 120, 968, w); for (let r = 0; r < 9; r++) for (let n = -14; n < 26; n++) { const x = n * 58 + (r % 2) * 28, y = -20 + r * 28; if (RN[(n + 14) * 9 + r] > 0.45 && (x + 48 < 206 || x > 336 || y < 26)) box(x, y, 48, 22, d, 3); } box(206, 62, 16, 178, t('#a3805a')); box(318, 62, 16, 178, t('#a3805a')); box(196, 50, 148, 15, t('#8a6442'), 2); if (open < 1) { const u = 48 * (1 - open); box(222, 65, u, 175, t('#8f5634')); box(318 - u, 65, u, 175, t('#8f5634')); for (const y of [92, 140, 188]) { box(222, y, u, 5, t('#c99a4a')); box(318 - u, y, u, 5, t('#c99a4a')); } } else { box(222, 65, 9, 175, t('#8f5634')); box(309, 65, 9, 175, t('#8f5634')); } box(-1600, 238, 3600, 1100, t('#c9b187')); for (let n = 0; n < 9; n++) limb([[270 + (n - 4) * 30, 240], [270 + (n - 4) * 96, 330]], t('#ad9468'), 1.6); }); return t; };
  return paint({
    /** 库房的门框，六道刻痕。night 只有老人手里的灯 */
    post: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { post(6, 1 - B.p.night); if (B.p.night) { box(-1600, -900, 3600, 2300, 'rgba(24,20,48,.56)'); glow(B.p.cast.keeper.hold === 'lamp' ? 200 : 208, 178, 150, 0.8); for (let n = 0; n < 6; n++) limb([[214, 206 - n * 6.4], [227, 206 - n * 6.4]], '#ffe9bb', 2); } act(B, s, now); }); },
    court: ({ s, now, p, B }) => { const v = cam(p, now); G.court(v, now, { time: 'day', shields: 'bronze' }); lens(v, 1, () => act(B, s, now)); },
    /** 圣殿的院子。crown 1 正戴上冠冕、2 已经戴着；folk 院子里的百姓 */
    temple: ({ s, now, p, B }) => { const v = cam(p, now), q = B.p, t = G.tone(q.time ?? 'day'); G.temple(v, now, { time: q.time ?? 'day', doors: q.crown ? 0.7 : 0.4, smoke: 0.7 }); lens(v, 1, () => { act(B, s, now); if (q.crown) { const c = q.cast.joashking, u = q.crown > 1 ? 1 : ramp(s, 1.6, 4), x = c.x + c.f, y = c.y - 108 * c.k; put(x, lerp(y - 34, y, u), 0.72, () => { poly([[-13, 2], [-15, -11], [-8, -5], [0, -15], [8, -5], [15, -11], [13, 2]], '#f0b451'); limb([[-13, 1], [13, 1]], '#fbe3a0', 3); oval(0, -3, 2, 2, '#c2413c'); }); } if (q.folk) for (const [a, b, f] of [[-300, 150, 1], [264, 700, -1]]) { crowd(a, b, 276, 0.92, now, { rows: 1, step: 30, face: f, t }); if (q.up) for (let x = a + 12, n = 0; x < b; x += 30, n++) limb([[x, 238], [x + 6 * f, 216 + Math.sin(now * 5 + n) * 4]], t('#9a6040'), 3.4); } }); },
    /** 圣殿里一间屋子，灯下 */
    vow: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#8a7468', '#7d685d', '#66544c'); G.lampstand(262, 240, 96, now, 1); act(B, s, now); }); },
    road: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'dawn', dry: 0.3, village: 1 }); lens(v, 1, () => act(B, s, now)); },
    street: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => act(B, s, now)); },
    /** 桌上的一张图：三队人各去一处；然后把王围在中间 */
    map: ({ s, now, p, B }) => { const v = cam(p, now); S.wash(['#8a5a3c', '#74482f']); lens(v, 1, () => { box(-1600, -900, 3600, 2300, '#8a5a3c'); for (let n = -20; n < 30; n++) limb([[-1600, n * 26], [2000, n * 26]], '#7a4c32', 1.6); box(56, 40, 306, 208, '#e6d6ae', 4); box(62, 46, 294, 196, '#eddfba', 3); box(190, 84, 122, 112, '#cdb884', 3); box(228, 102, 46, 62, '#b49b66', 2); box(84, 96, 62, 88, '#cdb884', 3); box(146, 134, 44, 12, '#d9c796'); box(234, 196, 34, 9, '#7a4a2f'); box(190, 130, 6, 20, '#7a4a2f'); box(142, 130, 6, 20, '#7a4a2f'); const u = B.p.u > 1 ? 1 : ramp(s, 0.8, 4.4), w = B.p.u > 1 ? ramp(s, 0.4, 3.4) : 0; for (let g0 = 0; g0 < 3; g0++) for (let n = 0; n < 7; n++) { const a = n / 7 * Math.PI * 2, C = [[251, 214], [115, 140], [168, 122]][g0], r = 13, ring = (g0 * 7 + n) / 21 * Math.PI * 2, x0 = 251 + (n - 3) * 9, y0 = 232 + g0 * 7 - 8, x1 = C[0] + Math.cos(a) * r * (g0 ? 1 : 1.7), y1 = C[1] + Math.sin(a) * r * (g0 ? 1 : 0.4); let x = lerp(x0, x1, u), y = lerp(y0, y1, u); if (g0 === 0 || n % 2) { x = lerp(x, 251 + Math.cos(ring) * 34, w); y = lerp(y, 133 + Math.sin(ring) * 38, w); } oval(x, y, 4, 4, ['#3f5f86', '#8a4a3a', '#5f7a4a'][g0]); } if (w > 0.02) { glow(251, 133, 40, 0.9 * w); oval(251, 133, 5, 5, '#f0b451'); } P.arm([470, 330], [lerp(300, 292, w), lerp(196, 170, w) + Math.sin(now * 1.3) * 2], '#efe8d6', '#c2713f', '#a56b45', 30); }); },
    /** 老人守的那道门。busy 街上人来人往；far 远处的欢呼；shut 关上了 */
    gate: ({ s, now, p, B }) => { const v = cam(p, now), q = B.p, time = q.time ?? 'day', t = portal(v, now, { time, open: q.shut ? 0 : 1 }); lens(v, 1, () => { if (q.busy) for (let n = 0; n < 9; n++) { const f = n % 2 ? 1 : -1, u = m1(n / 9 + now * 0.05); mini(f > 0 ? lerp(234, 420, u) : lerp(306, 100, u), 242 + (n % 3) * 7, 0.94, n * 4 + 1, { face: f, walk: now * 5, load: n % 3 === 0, t }); } if (q.far) for (let n = 0; n < 8; n++) mini(236 + n * 10, 222 + (n % 2) * 3, 0.4, n * 3, { face: 1, walk: now * 4, t }); act(B, s, now); }); },
    /** 兵器库。lean 矛都放回来了 */
    store: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#8f7a6a', '#826d5e', '#66544a'); poly([[-40, 20], [40, 20], [150, 240], [20, 240]], 'rgba(255,240,200,.14)'); for (let n = 0; n < 12; n++) P.spear(268 + n * 13, 239, 132 + (n % 3) * 6); box(256, 176, 180, 7, '#5d3a28', 1); for (let n = 0; n < 4; n++) shield(282 + n * 34, 82, 1, n % 2 ? '#c99a4a' : '#b98a3c'); for (let n = 0; n < 14; n++) { const u = m1(n / 14 + now * 0.05); oval(90 + RN[n] * 220, 60 + u * 170, 1.3, 1.3, 'rgba(255,240,206,.6)'); } act(B, s, now); }); },
    /** 只有她一个人，后面是殿口的柱子 */
    close: ({ s, now, p, B }) => { const v = cam(p, now); G.temple(v, now, { time: 'day', doors: 0.7, smoke: 0.5, pillars: 1 }); lens(v, 1, () => { crowd(-300, 130, 250, 0.9, now, { rows: 1, step: 32 }); crowd(292, 700, 250, 0.9, now, { rows: 1, step: 32, face: -1 }); act(B, s, now); }); },
    /** 王宫的马门，空着 */
    horse: ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { for (const x of [340, 372]) { limb([[x, 240], [x, 206]], '#7a5236', 4); } limb([[334, 214], [380, 214]], '#7a5236', 4); act(B, s, now); }); },
    /** 巴力的庙拆成了碎石 */
    baal: ({ s, now, p, B }) => { const v = cam(p, now), t = G.tone('dusk'); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 1 }); const u = ramp(s, 1.4, 4); lens(v, 1, () => { flat(230, t('#b5a46c')); box(156, 214, 124, 24, t('#c4ac84'), 2); for (const x of [168, 262]) { box(x - 9, x === 168 ? 128 : 178, 18, x === 168 ? 88 : 38, t('#d6c298'), 2); } put(216, 214, 1, () => { box(-12, -76, 24, 76, t('#8a6a5a'), 3); oval(0, -84, 12, 12, t('#8a6a5a')); limb([[-8, -92], [-16, -106]], t('#e0b060'), 4); limb([[8, -92], [16, -106]], t('#e0b060'), 4); }, u * 1.45); for (let n = 0; n < 20; n++) rock(130 + RN[n] * 190, 240 + RN[n + 20] * 26, 0.24 + RN[n + 40] * 0.3, t('#d6c298'), t('#a8946e')); if (u > 0.9) for (let n = 0; n < 3; n++) haze(270 + n * 26, 236, 1, now + n, 0.4); act(B, s, now); }); },
    town: ({ s, now, p, B }) => { const v = cam(p, now); P.roof(v, now, { time: 'night' }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
