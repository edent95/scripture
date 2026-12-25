// 《历代志下》第 19 章，「讲成故事」的写法：先知哈拿尼的儿子拦住亚撒的儿子，牢房的门这一次没有开；约沙法自己走遍各村，设立审判官。
// 寡妇和有钱人的案子是想象出来的，正文里说明了。上帝同在只画门洞上面来的一点光。牢房、村里的院子、挪动的界石、城门口的石凳写在本章；其余在 kings-stage.js、judah-stage.js。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, KINGS_FOLK, storyboard } from './kings-stage.js';
import { assyria, judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const LOOKS = {
  seer: Q('man', { skin: '#96603c', hair: '#3a2c26', beard: '#3a2c26', cloth: '#8f7a5a', top: '#8f7a5a', shade: '#6d5c42', sash: '#3a2a22' }), hanani: Q('man', { skin: '#96603c', hair: '#cfc6b4', beard: '#cfc6b4', cloth: '#8f7a5a', top: '#8f7a5a', shade: '#6d5c42', sash: '#3a2a22' }),
  asa: Q('hezekiah', { hair: '#e9e4da', beard: 1, cloth: '#2f8a94', top: '#2f8a94', shade: '#226a72' }), jehobare: { ...KINGS_FOLK.jehoshaphat, crown: 0 },
  judge: Q('elder', { hair: '#6f655c', beard: '#6f655c', cloth: '#6f7f8f', top: '#6f7f8f', shade: '#55626f', sash: '#d9b060', wrap: '#e6dcc8', band: '#55626f' }), widow: Q('woman', { cloth: '#6a5f6f', top: '#6a5f6f', shade: '#514856', sash: '#8a7d8c', wrap: '#8a7f8f', band: '#514856' }), rich: Q('man', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#b0486a', top: '#b0486a', shade: '#883550', sash: '#f0c46a', edge: '#f4cf7d', turban: '#f0d9a0' }),
  granny: Q('woman2', { hair: '#e6e0d4', cloth: '#a8765a', top: '#a8765a', shade: '#855a42', sash: '#ead9b0', wrap: '#f1e6cc', band: '#855a42' }), farmer: Q('man', { hair: '#5a4a40', beard: '#5a4a40', cloth: '#9a8a5a', top: '#9a8a5a', shade: '#776a42', sash: '#6b4a2c' }),
  amariah: Q('highpriest', { hair: '#8a8078', beard: '#8a8078' }), zebadiah: Q('man', { hair: '#3a2a22', beard: '#3a2a22', cloth: '#3f7f6f', top: '#3f7f6f', shade: '#2d6054', sash: '#f0b451', turban: '#e9dcc0' }), leviwhite: Q('man', { hair: '#3a2a22', beard: '#3a2a22', cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', sash: '#4f7f8a' }),
  seamstress: Q('woman', { cloth: '#8f6f9f', top: '#8f6f9f', shade: '#6f547d', sash: '#ead9b0', wrap: undefined }),
};
const SP = { hold: 'spear', h1: [18, -58] }, CANE = { hold: 'staff', carry: 1, h1: [22, -58] }, JUDGE = { x: 262, y: 240, f: -1, sit: 1, seat: 24 };
const BASE = { gate: { li: 0 }, jail: {}, pole: { fall: 0 }, sew: {}, front: {}, walk: {}, door: {}, yard: {}, stone: { u: 0 }, bench: { li: 0, bag: 0 }, court: {}, towns: { u: 0 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['跟他一起去打仗的亚哈，死在那里了', 'gate', 8, { cx: 204, cy: 146, z: 1.05, time: 'dusk', cast: { jehoshaphat: { x: 164, from: 20, t: 6, f: 1, go: 1, pace: 4, nod: 0.16 }, kguard: { x: 102, from: -42, t: 6, f: 1, go: 1, pace: 4, ...SP, carry: 1 }, g2: { w: 'kguard', x: 58, from: -86, t: 6, f: 1, go: 1, pace: 4, ...SP, carry: 1 } } }],
  ['有一个人迎着他走过来', 'gate', 7, { cx: 206, cy: 148, z: 1.45, cast: { seer: { x: 246, from: 340, t: 4, f: -1, go: 1, pace: 4 } } }],
  ['长得一样', 'gate', 6, { cx: 234, cy: 134, z: 2.6, cast: { seer: { x: 236, d: 1, t: 2 } } }],
  ['很多年前，哈拿尼说了一句', 'jail', 8, { cx: 206, cy: 150, z: 1.35, cast: { hanani: { x: 272, f: -1, h1: [22, -60] }, asa: { x: 160, f: 1, h1: [32, -70] }, kguard: { x: 100, f: 1, ...SP } } }],
  ['站在另一个儿子面前', 'gate', 7, { cx: 204, cy: 144, z: 1.75, time: 'dusk', cast: { jehoshaphat: { x: 172, f: 1 }, seer: { x: 236, f: -1 }, kguard: { x: 102, f: 1, ...SP }, g2: { w: 'kguard', x: 58, f: 1, ...SP } } }, true],
  ['你竟要去帮助恶人', 'gate', 7, { cx: 216, cy: 142, z: 2, cast: { seer: { h1: [32, -76] }, jehoshaphat: { nod: 0.14 } } }],
  ['两个护卫往前走了一步', 'gate', 6, { cx: 164, cy: 150, z: 1.6, cast: { kguard: { x: 130, from: 102, t: 1, d: 0.6, f: 1, lean: 0.12, h1: [26, -64] }, g2: { w: 'kguard', x: 88, from: 58, t: 1, d: 0.6, f: 1, lean: 0.12, h1: [26, -64] } } }],
  ['约沙法摆了摆手', 'gate', 7, { cx: 160, cy: 146, z: 1.9, cast: { jehoshaphat: { h1: [22, -52], h2: [-30, -62], nod: 0.1 }, kguard: { x: 100, d: 1.4, t: 2, lean: 0, h1: [18, -58] }, g2: { w: 'kguard', x: 54, d: 1.4, t: 2, lean: 0, h1: [18, -58] } } }],
  ['他拆掉过拜别神的木柱', 'pole', 8, { cx: 206, cy: 146, z: 1.2, fall: 1, cast: { jehobare: { x: 96, f: 1, h1: [32, -78] }, farmer: { x: 158, f: 1, lean: 0.24, h1: [30, -66], h2: [26, -58] }, servant: { x: 128, y: 250, f: 1, lean: 0.24, h1: [30, -62], h2: [26, -54] } } }],
  ['牢房的门没有开', 'jail', 8, { cx: 236, cy: 150, z: 1.4, cast: {} }, true],
  ['有人替他补好了', 'sew', 7, { cx: 200, cy: 158, z: 1.7, cast: { seamstress: { x: 178, f: 1, sit: 1, seat: 24, nod: 0.24 } } }],
  ['后来他又出门了', 'front', 7, { cx: 200, cy: 148, z: 1.2, cast: { jehobare: { x: 250, from: 200, t: 7, f: 1, go: 1, pace: 4, ...CANE }, courtier: { x: 190, from: 140, t: 7, f: 1, go: 1, pace: 4, pack: 1 } } }],
  ['一个村子一个村子地走', 'walk', 9, { cx: 206, cy: 146, z: 1.05, cast: { jehobare: { x: 236, from: 120, t: 10, f: 1, go: 1, pace: 4, ...CANE }, courtier: { x: 180, from: 64, t: 10, f: 1, go: 1, pace: 4, pack: 1 } } }],
  ['有个老太太出来开门', 'door', 8, { cx: 256, cy: 150, z: 1.75, cast: { jehoshaphat: { x: 246, from: 150, t: 2, f: 1, ...CANE }, granny: { x: 316, y: 236, f: -1, hold: 'dough', h1: [22, -46], h2: [16, -44], lean: 0.06 } } }],
  ['他坐在他们的院子里', 'yard', 8, { cx: 206, cy: 156, z: 1.45, cast: { jehoshaphat: { x: 190, f: 1, sit: 1, seat: 18, h1: [30, -46] }, granny: { x: 262, y: 246, f: -1, sit: 1, seat: 10 }, farmer: { x: 310, y: 250, f: -1, sit: 1, seat: 10 }, child: { x: 146, y: 250, k: 0.62, f: 1, sit: 1, seat: 6 }, man2: { x: 100, y: 246, f: 1 } } }],
  ['谁家的地界被人挪了', 'stone', 8, { cx: 206, cy: 160, z: 1.4, u: 1, cast: {} }],
  ['一城一城地设立了审判官', 'bench', 8, { cx: 216, cy: 148, z: 1.25, cast: { judge: JUDGE, jehoshaphat: { x: 186, y: 244, f: 1, h1: [32, -66] }, courtier: { x: 128, f: 1 } } }],
  ['你们审判不是替人', 'bench', 7, { cx: 220, cy: 140, z: 2, li: 0.4, cast: { jehoshaphat: { h1: [24, -92], nod: -0.1 }, judge: { ...JUDGE, nod: 0.12 } } }],
  ['告状的是一个寡妇', 'bench', 7, { cx: 160, cy: 152, z: 1.35, li: 0, time: 'dawn', cast: { judge: JUDGE, widow: { x: 70, y: 248, f: 1, nod: 0.12, h1: [16, -48], h2: [14, -46] } } }, true],
  ['有钱人先到。他弯下腰', 'bench', 8, { cx: 232, cy: 164, z: 1.8, bag: 1, cast: { rich: { x: 184, from: 90, t: 2.6, f: 1, lean: 0.3, h1: [36, -46], hold: 0 } } }],
  ['审判官看着那只口袋', 'bench', 7, { cx: 246, cy: 172, z: 2.6, cast: { rich: { x: 172, from: 184, t: 1, lean: 0, h1: [14, -44] }, judge: { ...JUDGE, nod: 0.36 } } }],
  ['判案的时候，还有一位也在', 'bench', 8, { cx: 224, cy: 134, z: 1.5, li: 0.7, cast: { judge: { ...JUDGE, nod: -0.24 } } }],
  ['他把口袋推了回去', 'bench', 8, { cx: 196, cy: 154, z: 1.55, li: 0.3, bag: 2, cast: { judge: { ...JUDGE, h1: [40, -42], lean: 0.2 }, rich: { x: 170, nod: 0.2 }, widow: { x: 116, from: 70, t: 3, y: 248, f: 1, h1: [24, -62] } } }],
  ['又挑了一些祭司、利未人', 'court', 8, { cx: 206, cy: 148, z: 1.15, cast: { jehoshaphat: { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, amariah: { x: 196, f: 1 }, zebadiah: { x: 152, f: 1 }, leviwhite: { x: 106, f: 1 }, elder: { x: 62, f: 1 } } }],
  ['两样分得清清楚楚', 'court', 8, { cx: 214, cy: 148, z: 1.55, cast: { jehoshaphat: { x: 206, y: 240, from: 206, sit: 0, f: -1, h1: [30, -70], h2: [-30, -70] }, amariah: { x: 268, y: 246, f: -1, hold: 'roll', h1: [22, -54] }, zebadiah: { x: 144, y: 244, f: 1, hold: 'key', h1: [22, -54] }, leviwhite: null, elder: null } }, true],
  ['约沙法在每一座城里', 'towns', 10, { cx: 206, cy: 140, z: 1.05, u: 1 }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, flat, ridge } = S;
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
  /** 车马扬起的土：几团淡黄的影子慢慢散开 */
  const haze = (x, y, k, now, a = 0.3, c = '236,208,164') => { for (let i = 0; i < 4; i++) { const u = m1(i / 4 + now * 0.13); oval(x + (i - 1.5) * 16 * k, y - u * 34 * k, (16 + u * 26) * k, (7 + u * 13) * k, `rgba(${c},${a * Math.sin(Math.PI * u)})`); } };
  /** 王宫底下的牢房：铁栏在 222–326；open 门开着 */
  const jail = (now, draw, open = 0) => { cellar('#7f7468', '#70665b', '#5c5148'); box(222, 74, 104, 166, '#2c2526'); draw(); for (let n = 0; n < 8; n++) { const x = open ? 326 + n * 4 : 226 + n * 14; limb([[x, 74], [x, 240]], '#4f4a4c', open ? 2.4 : 4); } for (const y of [74, 156, 238]) limb([[open ? 324 : 220, y], [open ? 358 : 328, y]], '#5f595b', 5); G.lampstand(52, 240, 92, now, 1); };
  const hands = (id, x, y, f, k, c, X, Y) => { if (c.hold === 'dough') { poly([[x - 17, y - 8], [x + 17, y - 8], [x + 11, y + 6], [x - 11, y + 6]], '#a8603a'); oval(x, y - 10, 14, 7, '#f4ead2'); } else extra(id, x, y, f, k, c, X, Y); };
  const AS = assyria(S, G);
  return paint({
    gate: ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: B.p.time, open: 1 }); lens(v, 1, () => act(B, s, now)); },
    jail: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { jail(now, () => act(B, s, now, { only: ['hanani'] })); act(B, s, now, { skip: ['hanani'] }); if (!Object.keys(B.p.cast).length) { limb([[320, 150], [320, 166]], '#8a7a5a', 6); S.jar(120, 240, 0.8, '#8a6a54'); P.spear(172, 240, 124); } }); },
    /** 山上拜别神的木柱被推倒 */
    pole: ({ s, now, p, B }) => { const v = cam(p, now), u = ramp(s, 1.6, 4.6); G.hills(v, now, { time: 'day', dry: 0.3, village: 0 }); lens(v, 1, () => { poly([[-1600, 1000], [-1600, 252], [20, 246], [120, 238], [340, 238], [440, 248], [1900, 252], [1900, 1000]], '#a9a066'); const a = u * u * 1.42; put(214, 238, 1, () => { box(-9, -140, 18, 140, '#8a5a38', 2); for (const y of [-118, -92, -66]) { limb([[-9, y], [9, y]], '#e0b060', 4); } poly([[-14, -140], [0, -158], [14, -140]], '#6d3f27'); oval(0, -128, 4, 5, '#e0b060'); }, a); if (u > 0.9) haze(300, 240, 1, now, 0.5); act(B, s, now); if (s < 4) limb([[186, 180], [214 + a * 40, 160]], '#d8c39a', 2); }); },
    /** 女人在灯下补朝服 */
    sew: ({ s, now, p, B }) => { const v = cam(p, now); G.chamber(v, now, { time: 'night', lamp: 1 }); lens(v, 1, () => { G.stool(178, 241); G.lampstand(120, 240, 92, now, 1); act(B, s, now); poly([[172, 212], [214, 206], [240, 214], [262, 240], [196, 242], [176, 228]], '#4a6fa0'); limb([[198, 241], [260, 239]], '#f0b451', 4); limb([[214, 212], [228, 234]], '#f1ead8', 2); const u = Math.sin(now * 2.2); limb([[196, 196], [216, 208 - u * 8]], '#b57c55', 7); limb([[218, 206 - u * 8], [226, 214]], '#f8f2dc', 1.4); }); },
    front: ({ s, now, p, B }) => { const v = cam(p, now); G.front(v, now, { time: 'dawn', open: 0.6 }); lens(v, 1, () => act(B, s, now)); },
    walk: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'day', dry: 0.2, village: 1 }); lens(v, 0.8, () => { for (let n = 0; n < 5; n++) G.block(40 + n * 17, 190 - (n % 2) * 8, 0.5); }); lens(v, 1, () => act(B, s, now)); },
    door: ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'day' }); lens(v, 1, () => act(B, s, now, { after: hands })); },
    yard: ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.2, village: 1 }); const t = G.tone('dusk'); lens(v, 1, () => { box(-1600, 232, 3600, 1100, t('#c9ad7c')); S.tree(66, 240, 1.35, t('#6f8a5a'), t('#587048')); box(330, 124, 160, 112, t('#d8bd92')); box(322, 116, 180, 11, t('#b99b70'), 2); box(362, 164, 36, 72, '#ffcf82', 1); G.stool(190, 241); oval(228, 252, 20, 5, t('#a8603a')); for (let n = 0; n < 4; n++) P.bread(218 + n * 7, 249 - (n % 2) * 3, 0.7); act(B, s, now); }); },
    /** 夜里有人挪界石 */
    stone: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'night', dry: 0.3, village: 0 }); const t = G.tone('night'), u = ramp(s, 1, 6.5), x = lerp(170, 236, u); lens(v, 1, () => { flat(226, t('#9a8a58')); for (let n = 0; n < 9; n++) limb([[-60 + n * 24, 236], [-90 + n * 22, 290]], t('#7a6a42'), 3); for (let n = 0; n < 22; n++) limb([[216 + n * 14, 246 + (n % 3) * 10], [216 + n * 14 + Math.sin(now + n) * 2, 226 + (n % 3) * 10]], t('#c9a85a'), 2.4); oval(166, 250, 20, 5, t('#5a4a3a')); poly([[x - 17, 250], [x - 14, 196], [x + 2, 186], [x + 16, 198], [x + 18, 250]], t('#d8c6a2')); poly([[x + 4, 250], [x + 6, 192], [x + 16, 198], [x + 18, 250]], t('#a8947a')); person('rich', x - 34, 252, { face: 1, k: 1, lean: 0.5, step: u > 0.01 && u < 0.99 ? now * 3 : null, h1: [30, -50], h2: [28, -40] }); }); },
    /** 城门洞里的石凳。bag 1 口袋放上来，2 推回去 */
    bench: ({ s, now, p, B }) => { const v = cam(p, now); G.gate(v, now, { time: B.p.time ?? 'day', open: 1 }); lens(v, 1, () => { box(212, 214, 92, 28, '#cbb48a', 3); box(206, 208, 104, 9, '#e2cfa6', 3); if (p.li > 0.02) S.above(240, 240, p.li, now); act(B, s, now); const b = B.p.bag; if (b) { const x = b > 1 ? lerp(226, 206, ramp(s, 1, 2.4)) : 224; if (b > 1 || !B.p.cast.rich.from || s > 2.6 || B.p.cast.rich.from !== 90) { poly([[x - 12, 209], [x + 12, 209], [x + 8, 192], [x - 8, 192]], '#8a5a34'); oval(x, 206, 14, 7, '#8a5a34'); limb([[x - 8, 192], [x + 8, 192]], '#e0b060', 3); poly([[x - 7, 192], [x, 184], [x + 7, 192]], '#a8744a'); } } }); },
    court: ({ s, now, p, B }) => { const v = cam(p, now); G.court(v, now, { time: 'day', shields: 'bronze' }); lens(v, 1, () => act(B, s, now)); },
    /** 傍晚，一座座城的门口都有一点光 */
    towns: ({ s, now, p }) => { const v = cam(p, now); sky('dusk', v, now, { sun: [204, 118, 17], hills: ['#7f4d68', '#64405f'], y: 170 }); const t = G.tone('dusk'); lens(v, 0.9, () => { flat(168, t('#a3a266')); ridge(214, 14, t('#8f9458'), 0.014, 2); for (const [x, y, k, a] of [[132, 180, 0.2, 0.4], [276, 178, 0.2, 1.2], [58, 206, 0.27, 2], [354, 204, 0.27, 2.8], [206, 222, 0.34, 3.6], [96, 246, 0.42, 4.6], [324, 248, 0.42, 5.4]]) { AS.hillcity(x, y, k, now, { time: 'dusk', lit: 0 }); const u = ramp(s, a, a + 1); if (u > 0) { glow(x, y - 26 * k, 40 * k + 18, 0.95 * u); box(x - 9 * k, y - 34 * k, 18 * k, 22 * k, '#ffe3a0', 1); } } }); lens(v, 1, () => { flat(272, t('#7a7a48')); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
