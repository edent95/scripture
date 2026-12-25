// 《历代志下》第 22 章，「讲成故事」的写法：亚哈谢一辈子听左右的人出主意；他死后，姑姑约示巴没有问谁，抱走了一个孩子；祭司每年在门框上刻一道。
// 杀人不画，只画空椅子、黑下来的走廊。门框上的刻痕、隔着一道墙的王宫和圣殿、夜里的侧门写在本章；其余在 kings-stage.js、judah-stage.js。
// 镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more });
const LOOKS = {
  ahaz: { ...FOLK.rehoboam, top: '#4f8a94', cloth: '#4f8a94', shade: '#3a6870', sash: '#f0b451' }, ahazbare: { ...FOLK.rehoboam, top: '#4f8a94', cloth: '#4f8a94', shade: '#3a6870', sash: '#f0b451', crown: 0 }, joram: Q('man', { hair: '#2a1a18', beard: '#2a1a18', top: '#7c4a8c', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d' }),
  athaliah: { ...FOLK.jezebel, top: '#8a2f6f', cloth: '#8a2f6f', shade: '#682254' }, c1: Q('man', { hair: '#4a3a30', beard: '#4a3a30', cloth: '#6f4a7f', top: '#6f4a7f', shade: '#543762', sash: '#e0b060', turban: '#d9c49a' }), c2: Q('elder', { hair: '#8a8078', beard: '#8a8078', cloth: '#a8543a', top: '#a8543a', shade: '#823e2a', sash: '#e0c07a', wrap: '#ead9b8', band: '#823e2a' }),
  aunt: Q('woman', { cloth: '#4f8f9f', top: '#4f8f9f', shade: '#3a6f7d', sash: '#f0d9a0', wrap: '#bcdce2', band: '#4f8f9f' }), nurse: Q('woman', { cloth: '#b98a5a', top: '#b98a5a', shade: '#936b42', sash: '#7a4f3a', wrap: '#ead8bc', band: '#936b42' }),
  priest: Q('highpriest', { hair: '#efe9dd', beard: 1, cloth: '#efe8d6', top: '#3f5f9f', shade: '#cfc5aa', sash: '#c2713f' }), joash: Q('child', { cloth: '#e6d3a0', top: '#e6d3a0', shade: '#c2ad78', sash: '#4f8f9f' }), keeper: Q('man', { hair: '#3a2a22', beard: '#3a2a22', cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', sash: '#4f7f8a' }),
};
const KING = { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, SP = { hold: 'spear', h1: [18, -58] };
const BASE = { court: {}, march: {}, field: {}, road: {}, bed: {}, race: {}, flee: {}, hide: { found: 0 }, tomb: {}, vill: {}, hall: {}, nursery: {}, side: { open: 0 }, temple: {}, wall2: {}, post: { marks: 1 }, count: { u: 0 } };
const { BEATS, START, paint } = storyboard(BASE, [
  ['犹大的新王叫亚哈谢', 'court', 8, { cx: 214, cy: 146, z: 1.15, cast: { ahaz: { ...KING }, courtier: { x: 170, f: 1, bow: 0.3 }, courtier2: { x: 124, f: 1, bow: 0.3 } } }],
  ['才二十二岁', 'court', 7, { cx: 290, cy: 128, z: 2.3, cast: { ahaz: { h1: [16, -42], nod: 0.1 } } }],
  ['他没有哥哥可以问，就问母亲', 'court', 7, { cx: 280, cy: 138, z: 1.75, cast: { ahaz: { ...KING, nod: 0 }, athaliah: { x: 266, y: 216, f: 1, h1: [28, -72] }, courtier: null, courtier2: null } }],
  ['他先看左边，再看右边', 'court', 8, { cx: 284, cy: 142, z: 1.6, turn: 1, cast: { ahaz: { ...KING }, athaliah: null, c1: { x: 258, y: 226, f: 1, h1: [28, -66] }, c2: { x: 374, y: 214, f: -1, h1: [28, -66] } } }, true],
  ['使他败亡', 'court', 7, { cx: 236, cy: 140, z: 1.15, turn: 0, time: 'dusk', cast: { ahaz: { ...KING, nod: 0.12 }, c1: { x: 258, y: 226, f: 1 }, c2: { x: 374, y: 214, f: -1 }, athaliah: { x: 212, f: 1 } } }],
  ['去帮你舅舅打仗', 'march', 8, { cx: 206, cy: 148, z: 1.12 }],
  ['他祖父约沙法也跟着别人去过那里', 'field', 7, { cx: 206, cy: 146, z: 1.2 }],
  ['受伤的是舅舅', 'bed', 7, { cx: 246, cy: 160, z: 1.6, cast: { servant: { x: 196, f: 1, hold: 'bowl', h1: [24, -54], nod: 0.2 } } }],
  ['他就去了', 'road', 7, { cx: 206, cy: 150, z: 1.2 }],
  ['他坐在亚哈家里', 'bed', 8, { cx: 200, cy: 152, z: 1.35, cast: { servant: null, ahaz: { x: 168, f: 1, sit: 1, seat: 24, h1: [22, -46] }, c1: { x: 112, f: 1 }, c2: { x: 72, f: 1 } } }],
  ['来了一个赶车赶得很猛的人', 'race', 8, { cx: 206, cy: 148, z: 1.2 }],
  ['亚哈谢逃走了', 'flee', 7, { cx: 206, cy: 148, z: 1.25 }],
  ['他左边没有人，右边也没有人', 'hide', 8, { cx: 204, cy: 156, z: 1.35, cast: { ahazbare: { x: 206, f: -1, sit: 1, seat: 10, nod: 0.3, lean: 0.14 } } }],
  ['他们把他搜了出来', 'hide', 7, { cx: 190, cy: 160, z: 1.2, found: 1, cast: {} }, true],
  ['把他好好埋了', 'tomb', 7, { cx: 206, cy: 150, z: 1.25, cast: { kguard: { x: 140, f: 1, nod: 0.24, ...SP }, g2: { w: 'northguard', x: 98, f: 1, nod: 0.24, ...SP }, g3: { w: 'northguard', x: 56, f: 1, nod: 0.24, ...SP } } }],
  ['约沙法是全心寻求耶和华的人', 'vill', 7, { cx: 200, cy: 150, z: 1.4, cast: { jehoshaphat: { x: 206, from: 130, t: 8, f: 1, go: 1, pace: 4, hold: 'staff', carry: 1, h1: [22, -58] }, man: { x: 290, y: 246, f: -1, h1: [24, -60] }, woman: { x: 328, y: 248, f: -1 } } }],
  ['替他换来一座坟的', 'tomb', 7, { cx: 270, cy: 176, z: 2.1, cast: {} }, true],
  ['消息传到耶路撒冷', 'court', 8, { cx: 226, cy: 146, z: 1.25, time: 'night', cast: { athaliah: { x: 258, y: 226, f: -1, h1: [32, -74] }, kguard: { x: 60, from: 180, t: 6, f: -1, go: 1, pace: 4, ...SP, carry: 1 }, g2: { w: 'kguard', x: 14, from: 134, t: 6, f: -1, go: 1, pace: 4, ...SP, carry: 1 } } }, true],
  ['一个祖母怎么会', 'hall', 8, { cx: 206, cy: 146, z: 1.15, cast: { athaliah: { x: 196, from: 330, t: 9, f: -1, go: 1, pace: 4 } } }],
  ['宫里长大的还有一个公主', 'temple', 7, { cx: 206, cy: 150, z: 1.4, time: 'dusk', cast: { aunt: { x: 178, f: 1 }, priest: { x: 236, f: -1 } } }],
  ['那一天，没有人给她出主意', 'nursery', 9, { cx: 206, cy: 162, z: 1.5, cast: { aunt: { x: 196, from: 80, t: 3, f: 1, hold: 'babe', h1: [24, -56], h2: [16, -50], nod: 0.2 } } }],
  ['听见有人轻轻敲门', 'side', 7, { cx: 206, cy: 150, z: 1.4, cast: { priest: { x: 200, from: 300, t: 4, f: -1, hold: 'lamp', carry: 1, h1: [24, -62] } } }],
  ['他打开门。妻子站在外面', 'side', 8, { cx: 132, cy: 150, z: 1.6, open: 1, cast: { priest: { x: 198, f: -1, hold: 'lamp', h1: [24, -62] }, aunt: { x: 118, y: 238, f: 1, hold: 'babe', h1: [24, -56], h2: [16, -50] }, nurse: { x: 76, y: 238, f: 1 } } }],
  ['约示巴只说了一个名字', 'side', 7, { cx: 140, cy: 166, z: 2.7, cast: { aunt: { nod: 0.24 } } }],
  ['他们一家都活不成', 'side', 6, { cx: 188, cy: 138, z: 2.5, cast: { priest: { nod: 0.16 } } }],
  ['闩上了门', 'side', 8, { cx: 190, cy: 152, z: 1.45, open: 0, cast: { priest: { x: 158, y: 242, from: 198, t: 1.6, d: 0.4, f: -1, hold: 0, h1: [30, -66], h2: [24, -60] }, aunt: { x: 238, y: 242, from: 118, t: 2, f: 1, hold: 'babe', h1: [24, -56], h2: [16, -50] }, nurse: { x: 290, y: 242, from: 76, t: 2.2, f: -1 } } }],
  ['在上帝的殿里躲了六年', 'temple', 9, { cx: 206, cy: 138, z: 0.95, time: 'day', cast: { priest: { x: 210, y: 236, f: 1 } } }],
  ['只隔着一道墙', 'wall2', 9, { cx: 206, cy: 148, z: 1.12, cast: { athaliah: { x: 86, f: 1, sit: 1, seat: 30 }, joash: { x: 300, k: 0.42, f: -1 }, nurse: { x: 356, f: -1, sit: 1, seat: 12 } } }],
  ['在他头顶上的木头上刻一道', 'post', 9, { cx: 196, cy: 176, z: 1.75, marks: 2, cast: { joash: { x: 200, y: 239, k: 0.4, f: -1 }, priest: { x: 158, f: 1, lean: 0.4, nod: 0.2, hold: 'knife', h1: [40, -46] } } }],
  ['有一个换班的守殿人看见了', 'post', 8, { cx: 160, cy: 152, z: 1.45, marks: 4, cast: { joash: null, priest: { x: 178, f: -1, lean: 0, nod: 0, hold: 'knife', h1: [22, -50] }, keeper: { x: 100, from: 20, t: 2.4, f: 1, h1: [26, -58] } } }],
  ['刻到第六道', 'post', 8, { cx: 208, cy: 186, z: 2.6, marks: 6, cast: { keeper: null, joash: { x: 200, y: 239, k: 0.53, f: -1 }, priest: { x: 148, f: 1, lean: 0.3, nod: 0.2, hold: 'knife', h1: [44, -60] } } }, true],
  ['他开始数另外一样东西', 'count', 10, { cx: 206, cy: 146, z: 1.1, u: 1, cast: { priest: { x: 96, y: 240, f: 1, h1: [30, -70] } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, LOOKS), { S, G, g, mini } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, flat, rock } = S;
  /** 一片兵：矛尖在动 */
  const host = (x0, x1, y, k, now, [c, d, b], { rows = 3, step = 13, walk = 0, t = (q) => q } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + r * 5, n = 0; x < x1; x += step * k, n++) S.soldier(x + RN[(n + r * 40) % 400] * 3, y + r * 7 * k - (walk ? Math.abs(Math.sin(now * 5 + n)) * 1.2 : 0), k, t(c), t(d)); if (b) for (let x = x0 + 20; x < x1; x += 130 * k) S.banner(x, y, 40 * k, t(b), now + x); };
  /** 大盾牌，正中 (x, y) */
  const shield = (x, y, k = 1, c = '#8c5a34') => put(x, y, k, () => { box(-15, -27, 30, 54, '#4a2f24', 9); box(-12.4, -24.4, 24.8, 48.8, c, 7); limb([[0, -22], [0, 22]], '#d9b060', 2.6); limb([[-11, 0], [11, 0]], '#d9b060', 2.6); oval(0, 0, 6, 6, '#e8c47a'); });
  /** 坟墓的石门 */
  const tombDoor = (x, y, k, t, open = 0) => put(x, y, k, () => { poly([[-44, 0], [-38, -40], [-18, -58], [20, -60], [40, -40], [46, 0]], t('#a8947a')); poly([[8, -60], [20, -60], [40, -40], [46, 0], [18, 0]], t('#8f7c64')); box(-18, -36, 32, 36, '#33262c', 2); if (!open) { oval(-2, -16, 17, 17, t('#c4ae8c')); oval(-2, -16, 12, 12, t('#b39c7a')); } else { oval(24, -14, 14, 14, t('#c4ae8c')); } });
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
  return paint({
    /** 宫里。turn 左看看，右看看 */
    court: ({ s, now, p, B }) => { const v = cam(p, now), q = B.p, time = q.time ?? 'day'; G.court(v, now, { time, shields: 'bronze', lamps: time === 'night' ? 1 : 0 }); if (q.turn) { const f = m1(s / 5) < 0.5 ? -1 : 1; B = { ...B, p: { ...q, cast: { ...q.cast, ahaz: { ...q.cast.ahaz, f }, c1: { ...q.cast.c1, h1: f < 0 ? [30, -68] : [13, -44] }, c2: { ...q.cast.c2, h1: f > 0 ? [30, -68] : [13, -44] } } } }; } lens(v, 1, () => act(B, s, now)); },
    march: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dawn', dry: 0.5, village: 0 }); const t = G.tone('dawn'); lens(v, 1, () => { box(-1600, 236, 3600, 32, t('#dcc594')); host(-460, 60, 236, 1.8, now, ['#4f6a86', '#3a2a22', '#3f6f9f'], { rows: 2, step: 14, walk: now * 5, t }); G.chariot(116 + s * 4, 256, 1.05, now, { c: '#4f8a94', rider: () => person('ahaz', 2, 0, { h1: [28, -52], breath: 0 }) }); G.chariot(290 + s * 4, 256, 1.05, now, { c: '#7c4a8c', horse: '#4a3228', rider: () => { person('joram', 2, 0, { h1: [28, -52], breath: 0 }); G.crown(4, -108, 0.9); } }); }); },
    /** 祖父当年被战车围住的样子 */
    field: ({ now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.85, village: 0 }); lens(v, 1, () => { flat(222, '#cdb27a'); const car = (x, y, k, f) => G.chariot(x, y, k, 0, { face: f, go: 0, c: '#b0692f', horse: '#4a3228', rider: () => person('northguard', 2, 0, { lean: 0.2, h1: [30, -62], breath: 0 }) }); car(70, 214, 0.6, 1); car(346, 216, 0.62, -1); G.chariot(182, 236, 1, now, { go: 0, c: '#b8433a', rider: () => person('jehoshaphat', 2, 0, { nod: -0.4, h1: [20, -112], h2: [-14, -108], breath: 1 }) }); car(56, 270, 0.84, 1); car(356, 272, 0.86, -1); for (let n = 0; n < 7; n++) haze(n * 66, 262, 1, now + n, 0.35); }); },
    road: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', dry: 0.2, village: 1 }); lens(v, 1, () => { box(-1600, 236, 3600, 32, '#dcc594'); for (let n = 0; n < 14; n++) rock(700 - m1(n / 14 + s * 0.05) * 1200, 238 + (n % 3) * 16, 0.3, '#c4b094', '#9a876e'); G.chariot(176, 256, 1.1, now, { c: '#4f8a94', rider: () => person('ahaz', 2, 0, { h1: [28, -52], breath: 0 }) }); for (const [w, x] of [['c1', 40], ['c2', -20]]) G.rider(w, x, 256, { k: 1.1, now, face: 1, go: 1 }); }); },
    bed: ({ s, now, p, B }) => { const v = cam(p, now); G.chamber(v, now, { time: 'day', bed: 1 }); lens(v, 1, () => { G.lying('joram', 250, 206, {}); if (B.p.cast.ahaz) G.stool(168, 241); act(B, s, now); }); },
    race: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.6, village: 0 }); const t = G.tone('dusk'); lens(v, 1, () => { box(-1600, 236, 3600, 34, t('#dcc594')); for (let n = 0; n < 16; n++) rock(700 - m1(n / 16 + s * 0.22) * 1200, 238 + (n % 3) * 16, 0.32, t('#c4b094'), t('#9a876e')); for (let n = 0; n < 7; n++) haze(140 - n * 46, 254 - (n % 2) * 8, 1.1 + n * 0.14, now * 2 + n, 0.55); G.chariot(178, 254, 1.2, now * 1.4, { c: '#5a4a6a', horse: '#3a2620', rider: () => person('jehu', 2, 0, { lean: 0.34, h1: [32, -56], h2: [26, -50], breath: 0 }) }); }); },
    flee: ({ s, now, p }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 0 }); const t = G.tone('dusk'); lens(v, 1, () => { box(-1600, 236, 3600, 32, t('#dcc594')); for (let n = 0; n < 14; n++) rock(-300 + m1(n / 14 + s * 0.2) * 1200, 238 + (n % 3) * 16, 0.3, t('#c4b094'), t('#9a876e')); for (let n = 0; n < 4; n++) haze(280 + n * 44, 252, 1, now * 2 + n, 0.5); G.chariot(232, 254, 1.12, now * 1.3, { face: -1, c: '#4f8a94', rider: () => person('ahaz', 2, 0, { lean: 0.34, h1: [32, -52], h2: [26, -46], breath: 0 }) }); }); },
    /** 撒玛利亚一间黑屋子。found 门开了，人已经不在 */
    hide: ({ s, now, p, B }) => { const v = cam(p, now), f = B.p.found; lens(v, 1, () => { cellar('#4a4356', '#403a4c', '#38323f'); box(48, 96, 72, 144, '#2a2430', 2); if (f) { box(54, 102, 60, 138, '#ffd08a'); poly([[54, 240], [114, 240], [252, 300], [90, 300]], 'rgba(255,208,138,.4)'); poly([[54, 102], [70, 112], [70, 252], [54, 240]], '#6d4a38'); } else { box(54, 102, 60, 138, '#5a4238'); for (const y of [130, 170, 210]) limb([[54, y], [114, y]], '#3f2e2a', 3); poly([[280, 60], [300, 60], [230, 240], [180, 240]], 'rgba(160,170,220,.14)'); box(278, 44, 24, 26, '#6f7ab0', 2); } for (const [x, k] of [[290, 1.2], [326, 0.9], [354, 1.1]]) S.jar(x, 240, k, '#7a5a5a'); if (f) { box(190, 230, 34, 10, '#8a7a5a', 3); limb([[196, 236], [226, 240]], '#4f8a94', 7); } act(B, s, now); }); },
    tomb: ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'dusk', dry: 0.4, village: 1 }); lens(v, 1, () => { flat(228, G.tone('dusk')('#b5a46c')); tombDoor(270, 242, 1.15, G.tone('dusk')); act(B, s, now); }); },
    vill: ({ s, now, p, B }) => { const v = cam(p, now); P.road(v, now, { time: 'day', dry: 0.2, village: 1 }); lens(v, 1, () => act(B, s, now)); },
    /** 王宫的走廊，灯一段一段黑下去 */
    hall: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#3d3850', '#35304a', '#2f2a40'); const c = B.p.cast.athaliah, X = lerp(c.from, c.x, cl(s / c.t)); for (let n = 0; n < 7; n++) { const x = -30 + n * 74, on = x < X + 10; box(x - 14, 128, 28, 7, '#5a4a5a', 1); poly([[x - 9, 128], [x + 9, 128], [x + 6, 120], [x - 6, 120]], '#8a5a3a'); if (on) { glow(x, 112, 78, 0.8); oval(x, 113, 3, 6.5, '#ffe0a0'); } } for (const x of [66, 214, 362]) { box(x - 24, 150, 48, 90, '#2a2238', 2); box(x - 20, 154, 40, 86, '#4a3440', 1); } act(B, s, now); }); },
    /** 孩子们睡的屋子：几张小床，只抱走了一个 */
    nursery: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#4d4660', '#443e56', '#3a3448'); G.lampstand(330, 240, 90, now, 1); for (const [x, c] of [[70, '#8a6a7a'], [226, '#6a8a8a'], [288, '#8a7a5a']]) { box(x - 24, 214, 48, 20, '#7a5236', 4); for (const e of [-18, 18]) limb([[x + e, 232], [x + e, 241]], '#5d3a28', 4); oval(x, 213, 20, 7, x === 226 ? '#5a5468' : c); if (x !== 226) oval(x + 14, 208, 6, 6, '#a87450'); } act(B, s, now); }); },
    /** 圣殿的侧门。open 门开了，外面是夜 */
    side: ({ s, now, p, B }) => { const v = cam(p, now), o = p.open; lens(v, 1, () => { cellar('#6a5a5e', '#5e4f54', '#4a3e44'); box(52, 92, 96, 148, '#4a3430', 2); box(58, 98, 84, 142, '#1c2654'); for (let n = 0; n < 9; n++) oval(62 + RN[n] * 74, 102 + RN[n + 9] * 60, 1, 1, '#f1ecd8'); const w = 84 * (1 - o * 0.86); box(142 - w, 98, w, 142, '#8f5634'); for (const y of [120, 164, 208]) box(142 - w, y, w, 5, '#6d3f27'); if (o < 0.3 && B.p.cast.aunt) { const b = ramp(s, 2.4, 3.6); box(lerp(170, 46, b), 170, 108, 9, '#b98d5a', 2); } for (const [x, k] of [[322, 1.1], [356, 0.9]]) S.jar(x, 240, k, '#a8603a'); glow(p.open > 0.5 ? 180 : 230, 160, 170, 0.34); act(B, s, now); }); },
    temple: ({ s, now, p, B }) => { const v = cam(p, now); G.temple(v, now, { time: B.p.time, doors: 0.3, smoke: 0.8 }); lens(v, 1, () => act(B, s, now)); },
    /** 剖开来看：左边王宫，右边圣殿的库房，中间一道墙 */
    wall2: ({ s, now, p, B }) => { const v = cam(p, now); lens(v, 1, () => { cellar('#54402f', '#604a37', '#54402f'); box(-200, 60, 396, 180, '#7a3f5a'); for (let n = 0; n < 9; n++) poly([[-190 + n * 44, 60], [-168 + n * 44, 60], [-168 + n * 44, 196], [-179 + n * 44, 206], [-190 + n * 44, 196]], '#8a4a68'); box(216, 60, 260, 180, '#c4a47c'); for (let r = 0; r < 6; r++) for (let n = 0; n < 5; n++) if (RN[n * 6 + r + 40] > 0.4) box(222 + n * 50 + (r % 2) * 14, 70 + r * 27, 40, 20, '#b3936a', 3); box(196, 44, 20, 200, '#e2cfa6'); for (let r = 0; r < 8; r++) limb([[196, 58 + r * 24], [216, 58 + r * 24]], '#a88f6a', 1.6); box(66, 210, 44, 30, '#8f5634', 3); box(48, 130, 9, 110, '#a8703c', 2); box(62, 206, 50, 7, '#a83f4c', 2); G.lampstand(150, 240, 92, now, 1); for (const [x, k] of [[238, 0.9], [396, 1]]) S.jar(x, 240, k, '#c2713f'); box(262, 122, 70, 5, '#7a4a2f', 1); for (let n = 0; n < 3; n++) S.jar(274 + n * 22, 123, 0.44, ['#c2713f', '#8f9a7a', '#d8b080'][n]); act(B, s, now); oval(286 + Math.sin(now * 1.6) * 6, 236, 4.6, 4.6, '#b8433a'); }); },
    post: ({ s, now, p, B }) => { const v = cam(p, now), m = B.p.marks; lens(v, 1, () => { post(s > 2.6 ? m : m - 1); act(B, s, now); }); },
    /** 夜里他一个一个数：墙头的卫兵、圣殿的门 */
    count: ({ s, now, p, B }) => { const v = cam(p, now), t = G.tone('night'); sky('night', v, now, { sun: [330, 40, 11], hills: ['#28305a', '#20274b'], y: 176 }); lens(v, 0.9, () => { box(150, 120, 620, 130, t('#cbb48a')); G.merlons(150, 780, 121, 1, t('#cbb48a')); for (let n = 0; n < 5; n++) { const x = 176 + n * 44, u = ramp(s, 0.8 + n * 0.8, 1.4 + n * 0.8); box(x - 11, 178, 22, 72, t('#5a3a28'), 2); mini(x + 22, 120, 0.62, n * 3, { face: -1, t }); limb([[x + 28, 122], [x + 28, 74]], t('#8a6442'), 1.8); if (u > 0) { glow(x, 172, 26 * u + 4, 0.9 * u); oval(x, 171, 3.4 * u, 4.6 * u, '#ffe0a0'); } } }); lens(v, 1, () => { box(-1600, 238, 3600, 1100, t('#a08c68')); act(B, s, now); }); },
  });
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
