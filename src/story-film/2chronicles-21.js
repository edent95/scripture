// 《历代志下》第 21 章，「讲成故事」的写法：一张长桌，从前坐七个兄弟，后来空着六个座位；最后坐到桌边的是最小的儿子和他的母亲。
// 杀人不画，只画走廊上六扇门里的灯灭了、六把空椅子。长桌、走廊、被围的夜、分开的坟写在本章；其余在 kings-stage.js、judah-stage.js。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, IVORY, storyboard } from './kings-stage.js';
import { assyria, judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const pal = (b, cloth, shade, sash, more) => Q(b, { cloth, top: cloth, shade, sash, ...more }), JEHO = { ...FOLK.rehoboam, beard: '#3a241c', top: '#3f5f8f', cloth: '#3f5f8f', shade: '#2d466b', sash: '#e0b060' };
const LOOKS = {
  jehoram: JEHO, jehorbare: { ...JEHO, crown: 0 }, athaliah: { ...FOLK.jezebel, top: '#8a2f6f', cloth: '#8a2f6f', shade: '#682254' }, asa: Q('hezekiah', { hair: '#e9e4da', beard: 1 }),
  b1: pal('man', '#c98a3c', '#a06c2c', '#4f6a86', { hair: '#3a241c', beard: '#3a241c' }), b2: pal('man', '#5f8f7a', '#47705e', '#e0b060', { hair: '#2a1a18', beard: '#2a1a18' }), b3: pal('man', '#a8606a', '#844852', '#f0d9a0', { hair: '#4a3024', beard: '#4a3024' }), b4: pal('man', '#8a76a8', '#6b5b86', '#f0c46a', { beard: undefined, hair: '#33201a' }), b5: pal('man', '#b8a060', '#917d48', '#a8433f', { beard: undefined, hair: '#241a1a' }), b6: pal('child', '#7f9a5a', '#617845', '#ead9b0', {}),
  edomite: Q('man', { skin: '#a86f48', hair: '#6a2a1a', beard: '#6a2a1a', cloth: '#a8432f', top: '#a8432f', shade: '#803120', sash: '#e0b060' }), scribe: Q('elder', { skin: '#a26a44', hair: '#6f655c', beard: '#6f655c', cloth: '#7f6a9a', top: '#7f6a9a', shade: '#614f78', sash: '#e0c07a', wrap: '#e6dcc8', band: '#614f78' }),
  raider: Q('man', { cloth: '#c9b48a', top: '#c9b48a', shade: '#a08c64', sash: '#a8433f', turban: '#f1e6cc' }), boyking: Q('child', { cloth: '#4f8a94', top: '#4f8a94', shade: '#3a6870', sash: '#f0b451' }), messenger: Q('man', { cloth: '#9a8a6a', top: '#9a8a6a', shade: '#776a4c', sash: '#6b4a2c' }),
};
const KING = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, AT = (x, f = 1, o) => ({ x, y: 236, f, ...o });
const SEVEN = { jehorbare: AT(70), b1: AT(112), b2: AT(152), b3: AT(192, -1), b4: AT(232, -1), b5: AT(272, -1), b6: AT(312, -1, { k: 0.86 }) }, NONE = { b1: null, b2: null, b3: null, b4: null, b5: null, b6: null };
const BASE = { table: { seats: 0, cup: 1 }, court: {}, doors: { u: 0 }, ivory: {}, david: { li: 0 }, lamp: {}, sela: {}, ring: {}, libnah: {}, high: {}, front: {}, elijah: {}, city: { burn: 0 }, bed: {}, fire: {}, dusk: {}, tombs: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['留下七个儿子', 'tombs', 8, { cx: 200, cy: 148, z: 1.15, one: 1, cast: { jehorbare: { x: 196, f: 1, nod: 0.24 }, b1: { x: 158, f: 1, nod: 0.24 }, b2: { x: 124, f: 1, nod: 0.24 }, b3: { x: 90, f: 1, nod: 0.24 }, b4: { x: 56, f: 1, nod: 0.24 }, b5: { x: 22, f: 1, nod: 0.24 }, b6: { x: 228, y: 252, k: 0.86, f: 1, nod: 0.24 } } }],
  ['早就把东西分好了', 'court', 8, { cx: 200, cy: 148, z: 1.15, cast: { jehoshaphat: { ...KING, h1: [32, -60] }, b1: { x: 196, f: 1, hold: 'gold', h1: [22, -56] }, b2: { x: 152, f: 1, hold: 'box', h1: [22, -52] }, b3: { x: 108, f: 1, hold: 'bowl', h1: [22, -56] }, b4: { x: 64, f: 1, hold: 'key', h1: [22, -56] } } }],
  ['七个人坐在一张长桌旁边', 'table', 8, { cx: 192, cy: 150, z: 1.15, cast: { ...SEVEN, b1: AT(112, -1, { hold: 'jug', h1: [22, -56] }) } }],
  ['用刀杀了他所有的兄弟', 'doors', 9, { cx: 206, cy: 146, z: 1.1, u: 1 }],
  ['为什么要这样做', 'court', 7, { cx: 262, cy: 138, z: 1.7, time: 'night', cast: { jehoram: { ...KING, nod: 0.12, h1: [16, -42] } } }, true],
  ['旁边空着六个座位', 'table', 9, { cx: 192, cy: 152, z: 1.1, seats: 6, dark: 1, cast: { jehoram: AT(70, 1, { nod: 0.12 }) } }, true],
  ['他的妻子叫亚他利雅', 'court', 7, { cx: 280, cy: 140, z: 1.6, time: 'day', cast: { jehoram: { ...KING }, athaliah: { x: 268, y: 216, f: 1, h1: [24, -58] } } }, true],
  ['越来越像亚哈的王宫', 'ivory', 7, { cx: 214, cy: 146, z: 1.15, cast: { jehoram: { x: IVORY.seat, y: IVORY.dais, f: -1, sit: 1, seat: IVORY.sitH }, athaliah: { x: 232, f: -1, h1: [32, -70] }, courtier: { x: 150, f: 1, bow: 0.4 }, courtier2: { x: 104, f: 1, bow: 0.4 } } }],
  ['这一家的祖先是大卫王', 'david', 8, { cx: 204, cy: 144, z: 1.35, li: 0.9, cast: { david: { x: 206, f: 1, h1: [22, -86], h2: [14, -82], nod: -0.2 } } }],
  ['灯还点着', 'lamp', 7, { cx: 204, cy: 150, z: 1.7 }],
  ['以东人反了，自己立了王', 'sela', 7, { cx: 206, cy: 146, z: 1.2, cast: { edomite: { x: 214, y: 214, f: -1, crowned: 1, h1: [24, -96], hold: 'spear', carry: 1 } } }],
  ['反被人围在中间', 'ring', 9, { cx: 206, cy: 146, z: 1.05 }],
  ['接着立拿也反了', 'libnah', 7, { cx: 206, cy: 148, z: 1.2, cast: { jehoram: { x: 88, y: 250, f: 1, h1: [24, -56] }, kguard: { x: 44, y: 250, f: 1, hold: 'spear', h1: [18, -58] } } }],
  ['又盖起了拜别神的地方', 'high', 8, { cx: 206, cy: 148, z: 1.2, cast: { jehoram: { x: 150, f: 1, h1: [28, -72] }, man2: { x: 96, y: 248, f: 1, nod: 0.2 }, woman: { x: 58, y: 250, f: 1, nod: 0.2 } } }],
  ['王宫里送进来一封信', 'front', 7, { cx: 206, cy: 148, z: 1.3, cast: { messenger: { x: 170, from: 20, t: 4, f: 1, hold: 'roll', carry: 1, h1: [24, -58] }, kguard: { x: 262, f: -1, hold: 'spear', h1: [18, -58] } } }],
  ['写信的人是以利亚', 'elijah', 8, { cx: 210, cy: 148, z: 1.5, cast: { elijah: { x: 196, f: 1, sit: 1, seat: 20, h1: [26, -42], h2: [18, -36], nod: 0.24, hold: 'open' } } }],
  ['约兰叫人念', 'court', 7, { cx: 230, cy: 148, z: 1.35, time: 'day', cast: { jehoram: { ...KING, h1: [32, -58] }, scribe: { x: 178, f: 1, hold: 'open', h1: [24, -56], h2: [18, -52] }, courtier: { x: 112, f: 1 }, courtier2: { x: 70, f: 1 } } }, true],
  ['念信的人往下看了一行', 'court', 7, { cx: 182, cy: 138, z: 2.4, cast: { scribe: { nod: 0.3 }, jehoram: { ...KING, h1: undefined } } }],
  ['六个人死了以后，宫里没有谁', 'table', 7, { cx: 232, cy: 150, z: 1.55, seats: 6, dark: 1, cast: {} }, true],
  ['后面写的，是要来的事', 'court', 7, { cx: 272, cy: 138, z: 1.9, time: 'day', cast: { jehoram: { ...KING, lean: 0.14, nod: 0.16, h1: [18, -44], h2: [12, -40] }, scribe: { x: 178, f: 1, hold: 'open', h1: [24, -56], h2: [18, -52], nod: 0.24 } } }, true],
  ['约兰的眼睛落在那张长桌上', 'table', 7, { cx: 130, cy: 142, z: 1.6, seats: 6, dark: 0, cup: 0, cast: { jehoram: { x: 22, y: 250, f: 1, nod: 0.16 } } }, true],
  ['一直打进王宫', 'city', 8, { cx: 206, cy: 146, z: 1.1, burn: 0.5 }],
  ['他们搬走了王宫里的财物', 'front', 8, { cx: 200, cy: 150, z: 1.1, loot: 1, cast: { raider: { x: 60, from: 230, t: 9, f: -1, go: 1, pace: 5, hold: 'gold', carry: 1, h1: [22, -58] }, r2: { w: 'raider', x: 176, from: 340, t: 9, f: -1, go: 1, pace: 5, hold: 'box', carry: 1, h1: [22, -54] } } }, true],
  ['他有六个弟弟，自己一个', 'court', 7, { cx: 246, cy: 152, z: 1.6, time: 'dusk', cast: { jehoram: { ...KING, nod: 0.24 }, boyking: { x: 210, k: 0.8, f: 1 } } }, true],
  ['耶和华用信上说的那种病', 'bed', 7, { cx: 230, cy: 152, z: 1.35, cast: { courtier2: { x: 156, f: 1, hold: 'bowl', h1: [24, -54], nod: 0.2 }, athaliah: { x: 98, f: 1 } } }],
  ['烧了一堆很大的香料', 'fire', 8, { cx: 206, cy: 142, z: 1.05 }],
  ['照常打水，照常做饭', 'dusk', 9, { cx: 206, cy: 150, z: 1.2, cast: { woman: { x: 176, from: 60, t: 8, f: 1, go: 1, pace: 4, hold: 'jug', carry: 1, h1: [18, -52], h2: [12, -48] }, woman2: { x: 316, y: 236, f: -1, h1: [30, -78] }, child: { x: 246, from: 80, t: 4, k: 0.6, f: 1 }, man2: { x: 96, y: 250, f: 1, sit: 1, seat: 10 } } }],
  ['却不在列王的坟墓里', 'tombs', 8, { cx: 214, cy: 154, z: 1.25, cast: { courtier: { x: 296, f: 1, nod: 0.2 } } }, true],
  ['那个最小的儿子坐到了长桌的一头', 'table', 10, { cx: 134, cy: 144, z: 1.5, seats: 5, dark: 0, cast: { boyking: AT(70, 1, { y: 226, k: 0.92, crowned: 1 }), athaliah: AT(118, -1, { h1: [28, -62] }) } }, true],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g, mini, crowd } = P, { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, rock, blaze } = S;
  /** 一片兵：矛尖在动 */
  const host = (x0, x1, y, k, now, [c, d, b], { rows = 3, step = 13, walk = 0, t = (q) => q } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + r * 5, n = 0; x < x1; x += step * k, n++) S.soldier(x + RN[(n + r * 40) % 400] * 3, y + r * 7 * k - (walk ? Math.abs(Math.sin(now * 5 + n)) * 1.2 : 0), k, t(c), t(d)); if (b) for (let x = x0 + 20; x < x1; x += 130 * k) S.banner(x, y, 40 * k, t(b), now + x); };
  /** 大盾牌，正中 (x, y) */
  const shield = (x, y, k = 1, c = '#8c5a34') => put(x, y, k, () => { box(-15, -27, 30, 54, '#4a2f24', 9); box(-12.4, -24.4, 24.8, 48.8, c, 7); limb([[0, -22], [0, 22]], '#d9b060', 2.6); limb([[-11, 0], [11, 0]], '#d9b060', 2.6); oval(0, 0, 6, 6, '#e8c47a'); });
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
  /** 一张长桌，人坐在后面；桌面 y = 196 */
  const longtable = (x0, w, cloth = '#ead9b4') => { poly([[x0 + 2, 200], [x0 + w - 2, 200], [x0 + w + 4, 244], [x0 - 4, 244]], cloth); for (let q = x0 + 16; q < x0 + w - 8; q += 26) limb([[q, 206], [q - 1, 241]], '#cdb98e', 2); limb([[x0 - 4, 240], [x0 + w + 4, 240]], '#a83f4c', 3); box(x0 - 8, 194, w + 16, 8, '#8f5634', 3); };
  const AS = assyria(S, G);
  /** 长桌。seats 空着的椅子数（从右边数） */
  const chair = (x, t) => { box(x - 15, 134, 6, 106, t('#6d3f27'), 2); box(x + 9, 134, 6, 106, t('#6d3f27'), 2); box(x - 15, 138, 30, 26, t('#8f5634'), 3); box(x - 15, 172, 30, 6, t('#8f5634'), 1); oval(x - 12, 132, 4, 4, t('#e0b060')); oval(x + 12, 132, 4, 4, t('#e0b060')); };
  return paint({
    table: ({ s, now, p, B }) => { const v = cam(p, now), q = B.p, d = q.dark, t = G.tone(d ? 'night' : 'dusk'); lens(v, 1, () => { d ? cellar('#3d3850', '#35304a', '#2f2a40') : cellar('#a8785a', '#98694e', '#7a523c'); for (const x of [92, 192, 292]) { poly([[x - 26, 20], [x + 26, 20], [x + 22, 112], [x, 124], [x - 22, 112]], d ? '#4a3a68' : '#8a3f4a'); limb([[x - 22, 112], [x, 124], [x + 22, 112]], d ? '#8a744a' : '#f0b451', 3); }
      const sl = [312, 272, 232, 192, 152, 112]; for (let n = 0; n < 6; n++) chair(sl[n], n < q.seats ? t : t); chair(70, t); act(B, s, now); longtable(44, 296, d ? '#6a6480' : '#ead9b4'); for (let n = 0; n < 7; n++) { const x = 70 + n * 40; oval(x, 193, 12, 3, d ? '#6f6a78' : '#d8a86a'); if (q.cup && (!q.seats || !n)) G.cup(x + 14, 193, 0.62); else if (q.seats) { put(x + 14, 194, 0.62, () => G.cup(0, 0, 1), 0); } } if (d) { G.lampstand(8, 240, 96, now, 1); glow(60, 150, 150, 0.36); } else glow(200, 150, 220, 0.2); }); },
    /** 走廊上六扇门，门缝里的灯灭了 */
    doors: ({ s, now, p }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#3d3850', '#35304a', '#2f2a40'); for (let n = 0; n < 6; n++) { const x = 26 + n * 62, off = ramp(s, 0.8 + n * 0.9, 1.2 + n * 0.9), a = 1 - off; box(x - 4, 118, 50, 122, '#2a2238', 2); box(x, 122, 42, 118, '#4a3440', 1); for (const y of [146, 180, 214]) limb([[x + 3, y], [x + 39, y]], '#5d4450', 2.4); if (a > 0.02) { fade(a, () => { box(x + 39, 122, 4, 118, '#ffcf82'); poly([[x + 39, 240], [x + 44, 240], [x + 66, 284], [x + 26, 284]], 'rgba(255,207,130,.3)'); }); glow(x + 42, 180, 60, 0.55 * a); } } }); },
    court: ({ s, now, p, B }) => { const v = cam(p, now), time = B.p.time ?? 'day'; G.court(v, now, { time, shields: 'bronze', lamps: time === 'night' ? 1 : 0 }); lens(v, 1, () => act(B, s, now)); },
    ivory: ({ s, now, p, B }) => { const v = cam(p, now); G.ivory(v, now, { time: 'dusk', lamps: 1, seat: 'throne' }); lens(v, 1, () => act(B, s, now)); },
    david: ({ s, now, p, B }) => { const v = cam(p, now); P.roof(v, now, { time: 'night' }); lens(v, 1, () => { S.above(206, 240, p.li, now); act(B, s, now); }); },
    /** 一盏小灯 */
    lamp: ({ now, p }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#2c2840', '#262238', '#201c30'); glow(204, 150, 210, 0.9); glow(204, 142, 70, 0.8, '255,236,180'); box(150, 196, 108, 44, '#4a4058', 3); box(142, 188, 124, 10, '#5a4e6a', 2); poly([[172, 188], [166, 172], [184, 164], [222, 164], [244, 170], [232, 188]], '#c2713f'); poly([[172, 188], [168, 178], [238, 178], [232, 188]], '#9a5530'); const w = Math.sin(now * 5) * 2; poly([[236, 168], [231, 150], [239 + w, 128], [248, 150], [244, 168]], '#ffb347'); poly([[238, 167], [235, 154], [240 + w * 0.6, 141], [245, 154], [242, 167]], '#fff1c0'); }); },
    /** 以东的红岩石 */
    sela: ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 1, village: 0 }); lens(v, 0.8, () => { poly([[-1500, 1000], [-1500, 90], [-60, 60], [20, 130], [70, 110], [110, 220], [130, 1000]], '#b8603f'); poly([[300, 1000], [310, 200], [350, 90], [420, 120], [500, 50], [1900, 70], [1900, 1000]], '#a85236'); }); lens(v, 1, () => { flat(232, '#c98a5a'); poly([[140, 250], [152, 214], [276, 214], [290, 250]], '#a85236'); limb([[152, 214], [276, 214]], '#d98a62', 3); crowd(-260, 130, 238, 0.8, now, { rows: 2, step: 27 }); crowd(300, 640, 238, 0.8, now, { rows: 2, step: 27, face: -1 }); act(B, s, now); }); },
    /** 夜里被火把围住，中间一队车冲出去 */
    ring: ({ s, now, p }) => { const v = cam(p, now), t = G.tone('night'), u = ramp(s, 3, 9); G.hills(v, now, { time: 'night', dry: 1, village: 0 }); lens(v, 1, () => { flat(218, t('#b09060')); const N = 18; for (let n = 0; n < N; n++) { const a = n / N * Math.PI * 2 + 0.17, gapd = Math.cos(a) > 0.86 ? u : 0, x = 200 + Math.cos(a) * 176, y = 236 + Math.sin(a) * 34 + (Math.sin(a) > 0 ? gapd * 20 : -gapd * 14); if (Math.sin(a) > 0.2) continue; mini(x, y, 0.72, n * 3, { face: Math.cos(a) > 0 ? -1 : 1, t }); glow(x + 6, y - 30, 26, 0.7); oval(x + 6, y - 28, 2.6, 3.6, '#ffd98a'); } for (let n = 0; n < 2; n++) G.chariot(166 - n * 150 + u * 170, 250, 0.92, now, { go: 1, c: '#3f5f8f', horse: '#6a4632', rider: () => person(n ? 'kguard' : 'jehoram', 2, 0, { lean: 0.26, h1: [30, -54], breath: 0 }) }); for (let n = 0; n < 9; n++) { const x = -20 + n * 54 + (n > 6 ? u * 40 : 0); mini(x, 282, 1, n * 3 + 1, { face: x > 200 ? -1 : 1, t }); glow(x + 8, 244, 34, 0.7); oval(x + 8, 246, 3.4, 4.6, '#ffd98a'); } }); },
    libnah: ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 0 }); lens(v, 1, () => { AS.hillcity(262, 226, 1, now, { time: 'dusk', lit: 0.4 }); flat(240, G.tone('dusk')('#b5a46c')); act(B, s, now); }); },
    high: ({ s, now, p, B }) => { const v = cam(p, now), t = G.tone('dusk'); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 0 }); lens(v, 1, () => { poly([[-1600, 1000], [-1600, 250], [100, 244], [180, 226], [380, 226], [460, 244], [1900, 250], [1900, 1000]], t('#a3a266')); box(300, 96, 14, 132, t('#8a5a38'), 2); poly([[295, 96], [307, 80], [319, 96]], t('#6d3f27')); P.idol(352, 228, 0.9, t); P.incense(250, 228, 1, now, t); act(B, s, now); }); },
    front: ({ s, now, p, B }) => { const v = cam(p, now); G.front(v, now, { time: B.p.loot ? 'dusk' : 'day', open: B.p.loot ? 1 : 0.4 }); lens(v, 1, () => { if (B.p.loot) { P.cart(320 - s * 20, 268, 1.05, now, { face: -1, go: 1, load: 'chest' }); for (let n = 0; n < 6; n++) mini(330 + n * 22 - s * 14, 238 + (n % 2) * 4, n % 2 ? 0.7 : 1, n * 4 + 2, { face: -1, walk: now * 4, t: G.tone('dusk') }); } act(B, s, now); }); },
    elijah: ({ s, now, p, B }) => { const v = cam(p, now); G.wadi(v, now, { time: 'dusk' }); lens(v, 1, () => { rock(196, 244, 0.7, '#a88a72', '#8a6e5a'); act(B, s, now); }); },
    city: ({ now, p }) => { const v = cam(p, now); P.city(v, now, { time: 'dusk', burn: p.burn, fall: 0 }); lens(v, 1, () => host(-420, 120, 262, 1.7, now, ['#c9b48a', '#3a2a22', '#a8433f'], { rows: 2, step: 14, walk: now * 4, t: G.tone('dusk') })); },
    bed: ({ s, now, p, B }) => { const v = cam(p, now); G.chamber(v, now, { time: 'night', lamp: 1, bed: 1 }); lens(v, 1, () => { G.lying('jehorbare', 250, 206, {}); act(B, s, now); }); },
    /** 为老王亚撒烧的那堆香料 */
    fire: ({ now, p }) => { const v = cam(p, now), t = G.tone('night'); sky('night', v, now, { sun: null, hills: ['#28305a', '#20274b'], y: 190 }); lens(v, 0.7, () => { for (let n = 0; n < 18; n++) G.block(-190 + n * 44, 214 - (n % 3) * 9, 0.8, { t, lit: n % 3 === 0 }); }); lens(v, 1, () => { flat(222, t('#a08a68')); glow(206, 160, 230, 1, '255,180,90'); for (let n = 0; n < 7; n++) limb([[158 + n * 4, 246 - n * 7], [252 - n * 4, 246 - n * 7]], n % 2 ? '#7a4a30' : '#5d3a28', 8); blaze(206, 206, 92, 96, now); puff(206, 130, now, { a: 0.3, c: '236,210,190', h: 150, w: 26 }); crowd(-260, 130, 250, 0.8, now, { rows: 2, step: 26, t }); crowd(286, 680, 250, 0.8, now, { rows: 2, step: 26, face: -1, t }); }); },
    dusk: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'dusk', lit: 1 }); lens(v, 1, () => { act(B, s, now); blaze(130, 250, 18, 20, now); oval(130, 236, 14, 9, '#4a3f3c'); }); },
    /** 列王的坟在左边一排，另一座单独在右边 */
    tombs: ({ s, now, p, B }) => { const v = cam(p, now), t = G.tone('dusk'); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 1 }); lens(v, 1, () => { flat(228, t('#b5a46c')); if (B.p.one) tombDoor(296, 242, 1.1, t); else { for (const x of [-20, 62, 144]) tombDoor(x, 238, 0.8, t); tombDoor(362, 246, 0.78, t); } act(B, s, now); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
