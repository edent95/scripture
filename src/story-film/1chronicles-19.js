// 《历代志上》第 19 章，「讲成故事」的写法：从那个去报丧慰问的老臣看这场仗。他一路练着一句话，进了门没有机会说，胡子被剃掉；他在耶利哥等胡子长，仗一场一场从他身边过去；胡子长齐的时候，那句话他还记得。
// 割衣服那一段不画人，只画地上的布和关上的门。使者、哈嫩、首领、亚扪人和亚兰人照撒母耳记下第 10 章。阵亡只画空了的战场。演员表的写法见 kings-stage 的 storyboard。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const env = (cloth, shade, sash, more = {}) => ({ ...FOLK.man, cloth, top: cloth, shade, sash, ...more });
const ENV = { env1: env('#e3e0d2', '#bdb8a4', '#3f6f9f', { hair: '#5a4636', beard: '#5a4636' }), env2: env('#a9c0cf', '#8199a9', '#b8573f'), env3: env('#cdb27a', '#a78d58', '#4f7a5a', { hair: '#6b3f28', beard: '#6b3f28' }) };
const C = (base, cloth, shade, more = {}) => ({ ...base, cloth, top: cloth, shade, ...more });
const MORE = {
  ...DAVID_FOLK, ...KINGS_FOLK, ...ENV, cut1: { ...ENV.env1, beard: 0 }, cut2: { ...ENV.env2, beard: 0 }, cut3: { ...ENV.env3, beard: 0 },
  // 胡子长齐以后，比从前白
  env1w: { ...ENV.env1, beard: '#a89a8c', hair: '#7a6a5c', cloth: '#8fae7a', top: '#8fae7a', shade: '#6e8a5c' }, new1: { ...ENV.env1, beard: 0, cloth: '#8fae7a', top: '#8fae7a', shade: '#6e8a5c' }, new2: { ...ENV.env2, beard: 0, cloth: '#c98a5a', top: '#c98a5a', shade: '#a06a40' }, new3: { ...ENV.env3, beard: 0, cloth: '#8a7aa8', top: '#8a7aa8', shade: '#6b5d86' },
  half1: { ...ENV.env1, cloth: '#8fae7a', top: '#8fae7a', shade: '#6e8a5c' }, half2: { ...ENV.env2, cloth: '#c98a5a', top: '#c98a5a', shade: '#a06a40' }, half3: { ...ENV.env3, cloth: '#8a7aa8', top: '#8a7aa8', shade: '#6b5d86' },
  hanun: { ...FOLK.man, hair: '#1d1518', beard: 0, cloth: '#b5632f', top: '#b5632f', shade: '#8f4a20', sash: '#e9c46a', crown: 1, edge: '#f4cf7d' },
  chief1: { ...FOLK.man, hair: '#8a8078', beard: '#8a8078', cloth: '#5a4a5f', top: '#5a4a5f', shade: '#443649', sash: '#c9a26a', turban: '#7a3a44' }, chief2: { ...FOLK.man, cloth: '#4f5f4a', top: '#4f5f4a', shade: '#3b4837', sash: '#c96a4c' }, chief3: { ...FOLK.man2, cloth: '#7a5a3a', top: '#7a5a3a', shade: '#5d432a', sash: '#d9b060', wrap: undefined, beard: '#3a2a22' },
  amman: { ...FOLK.soldier, cloth: '#6f7a3a', top: '#6f7a3a', shade: '#545d2a', sash: '#c96a4c', turban: '#8f5a2f', beard: '#1d1518' },
  trader: C(FOLK.man, '#a8733f', '#80562b', { turban: '#d9c08a', sash: '#4f7a72' }), wifey: C(FOLK.woman, '#8a5a6a', '#6b4452', { wrap: '#e0c8cc', band: '#6b4452' }), king1: { ...FOLK.man, cloth: '#7f5f8f', top: '#7f5f8f', shade: '#61466f', crown: 1, edge: '#f4cf7d' },
};
const BASE = { ammon: { mourn: 0, cut: 0, silver: 0 }, hall: {}, home: {}, ride: {}, gate: {}, ditch: {}, meet: {}, jer: { day: 0, army: 0, camel: 0 }, field: { m: 0 }, ford: {}, after: {}, pack: {} };
const COURT = { h: { w: 'hanun', x: 92, y: 228, f: 1, sit: 1, seat: 36 }, c1: { w: 'chief1', x: 150, y: 244, f: 1 }, c2: { w: 'chief2', x: 34, y: 246, f: 1 }, e1: { w: 'env1', x: 252, y: 248, f: -1 }, e2: { w: 'env2', x: 292, y: 244, f: -1 }, e3: { w: 'env3', x: 330, y: 248, f: -1 } };
const OASIS = (a, b, c) => ({ e1: { w: a, x: 150, y: 248, f: 1, sit: 1, seat: 17 }, e2: { w: b, x: 74, y: 246, f: 1, sit: 1, seat: 17 }, e3: { w: c, x: 262, y: 246, f: -1, sit: 1, seat: 17 } });
const { BEATS, START, paint } = storyboard(BASE, [
  ['亚扪人的王拿辖死了', 'ammon', 7, { cx: 130, cy: 146, z: 1.2, mourn: 1, cast: { h: { w: 'hanun', x: 138, y: 242, f: -1, nod: 0.3 }, c1: { w: 'chief1', x: 190, y: 246, f: -1, nod: 0.2 } } }],
  ['「我要善待拿辖的儿子', 'hall', 8, { cx: 224, cy: 148, z: 1.25, cast: { d: { w: 'davidking', x: 316, y: 236, f: -1, sit: 1, seat: 32, h1: [28, -58] }, e1: { w: 'env1', x: 210, y: 246, f: 1, nod: 0.12 }, e2: { w: 'env2', x: 170, y: 242, f: 1 }, e3: { w: 'env3', x: 130, y: 247, f: 1 } } }],
  ['他派了几个人去安慰哈嫩', 'home', 7, { cx: 196, cy: 158, z: 2, cast: { e1: { w: 'env1', x: 186, y: 246, f: 1, comb: 1 }, w: { w: 'wifey', x: 236, y: 244, f: -1, h1: [24, -84], mirror: 1 } } }],
  ['骑在驴上，他一路练着', 'ride', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['新王哈嫩坐在父亲的位子上', 'ammon', 7, { cx: 190, cy: 146, z: 1.05, cast: { ...COURT, e1: { ...COURT.e1, from: 330, t: 3, h1: [20, -58] }, e2: { ...COURT.e2, from: 370, t: 3 }, e3: { ...COURT.e3, from: 410, t: 3 } } }, true],
  ['首领们先开了口', 'ammon', 8, { cx: 142, cy: 150, z: 1.6, cast: { c1: { x: 136, y: 242, f: -1, h1: [24, -74], lean: 0.2 }, c2: { h1: [26, -72], lean: 0.12 }, e1: { h1: undefined } } }],
  ['哈嫩看着老臣的脸', 'ammon', 7, { cx: 178, cy: 146, z: 1.75, cast: { c1: { x: 60, y: 250, f: 1, lean: 0, h1: undefined }, c2: { x: 14, lean: 0, h1: undefined }, h: { nod: 0, lean: 0.12, h1: [12, -52] }, e1: { x: 232, nod: 0 } } }],
  ['兵上来按住他们，剃掉', 'ammon', 8, { cx: 214, cy: 200, z: 2.1, cut: 1, cast: {} }, true],
  ['又把他们的衣服', 'gate', 6, { cx: 210, cy: 150, z: 1.15 }],
  ['他们不敢走大路', 'ditch', 8, { cx: 200, cy: 160, z: 1.35, cast: { e1: { w: 'cut1', x: 214, from: 130, y: 268, f: -1, t: 7, pace: 7, h1: [10, -86] }, e2: { w: 'cut2', x: 258, from: 174, y: 270, f: -1, t: 7, pace: 7, lean: 0.14 }, e3: { w: 'cut3', x: 170, from: 86, y: 270, f: -1, t: 7, pace: 7, lean: 0.14 } } }],
  ['来迎他们的人，是大卫派来的', 'meet', 8, { cx: 200, cy: 150, z: 1.25, cast: { m: { w: 'servant', x: 142, y: 248, f: 1, h1: [30, -58], h2: [26, -52], robe: 1 }, e1: { w: 'cut1', x: 208, y: 250, f: -1, h1: [10, -86] }, e2: { w: 'cut2', x: 256, y: 246, f: -1, nod: 0.24 }, e3: { w: 'cut3', x: 294, y: 250, f: -1, nod: 0.24 } } }],
  ['老臣把袍子裹紧', 'meet', 7, { cx: 212, cy: 146, z: 2.2, cast: { m: { x: 120, robe: 0, h1: undefined, h2: undefined }, e1: { w: 'new1', x: 210, h1: [10, -88], h2: [6, -80], nod: 0.4 }, e2: { w: 'new2' }, e3: { w: 'new3' } } }],
  ['耶利哥在河谷里', 'jer', 8, { cx: 200, cy: 150, z: 1.05, cast: { ...OASIS('new1', 'new2', 'new3'), e1: { ...OASIS('new1').e1, h1: [12, -62] } } }],
  ['过路的商人说', 'jer', 8, { cx: 214, cy: 154, z: 1.45, cast: { t: { w: 'trader', x: 214, from: 380, y: 252, f: -1, t: 4, h1: [26, -60] }, e1: { h1: [24, -42], h2: undefined } }, camel: 1 }],
  ['花了「一千他连得银子', 'ammon', 8, { cx: 200, cy: 168, z: 1.5, silver: 1, cast: { c1: { w: 'chief1', x: 144, y: 246, f: 1, lean: 0.2, h1: [34, -46], h2: [30, -40] }, k: { w: 'king1', x: 270, y: 246, f: -1, h1: [30, -40] } } }],
  ['（《撒母耳记》记的是', 'jer', 6, { cx: 148, cy: 178, z: 2.4, cast: { ...OASIS('new1', 'new2', 'new3'), e1: { ...OASIS('new1').e1, h1: [22, -52], h2: [18, -46], nod: 0.24, count: 1 } } }],
  ['大卫派约押带着全军过河', 'jer', 9, { cx: 190, cy: 150, z: 1.15, army: 1, cast: { e1: { w: 'new1', x: 186, y: 262, f: 1, sit: 0, hide: 1, nod: 0.3, h1: [14, -84] } } }, true],
  ['胡子盖住下巴的时候', 'field', 7, { cx: 200, cy: 146, z: 0.85, m: 1 }],
  ['约押挑出一批精兵', 'field', 8, { cx: 200, cy: 158, z: 1.3, m: 2, cast: { j: { w: 'joab', x: 178, y: 256, f: 1, h1: [26, -72] }, a: { w: 'abishai', x: 226, y: 256, f: -1 } } }],
  ['他还说：「愿耶和华照他', 'field', 6, { cx: 202, cy: 146, z: 2.3, m: 2, cast: { j: { x: 188, h1: [26, -62], h2: undefined }, a: { x: 220, h1: [22, -60] } } }],
  ['那天夜里老臣睡不着', 'jer', 9, { cx: 170, cy: 158, z: 1.6, day: 2, cast: { e1: { w: 'half1', x: 150, y: 248, f: 1, sit: 1, seat: 17, h1: [14, -60], h2: [16, -36] } } }, true],
  ['第二天又来了人', 'field', 8, { cx: 220, cy: 146, z: 1, m: 3, cast: {} }, true],
  ['事情到这里还不算完', 'ford', 8, { cx: 200, cy: 146, z: 1, cast: { d: { w: 'davidking', x: 214, from: 120, y: 262, f: 1, t: 8, pace: 5, h1: [22, -52], hold: 'spear' }, a: { w: 'abishai', x: 168, from: 74, y: 258, f: 1, t: 8, pace: 5 }, j: { w: 'joab', x: 262, from: 168, y: 258, f: 1, t: 8, pace: 5, h1: [18, -56], hold: 'spear' } } }],
  ['王的队伍经过耶利哥', 'jer', 9, { cx: 228, cy: 152, z: 1.15, army: 2, cast: { e1: { w: 'half1', x: 334, y: 268, f: -1, nod: 0.1 } } }],
  ['亚兰人又败了', 'after', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['老臣听完，坐在棕树下', 'jer', 9, { cx: 214, cy: 146, z: 0.95, day: 3, cast: { e1: { w: 'half1', x: 150, y: 248, f: 1, sit: 1, seat: 17, nod: 0.26, h1: [16, -34], h2: [12, -32] } } }],
  ['剩下的亚兰人来跟大卫讲和', 'hall', 6, { cx: 230, cy: 148, z: 1.3, cast: { d: { w: 'davidking', x: 316, y: 236, f: -1, sit: 1, seat: 32, h1: [26, -48] }, k: { w: 'king1', x: 212, y: 246, f: 1, lean: 0.5, nod: 0.3 }, m: { w: 'trader', x: 168, y: 244, f: 1, lean: 0.4, nod: 0.2 } } }],
  ['胡子长齐了，比从前白', 'pack', 7, { cx: 200, cy: 150, z: 1.15, cast: { e1: { w: 'env1w', x: 214, y: 252, f: -1 }, e2: { w: 'half2', x: 74, y: 250, f: 1, h1: [28, -52], h2: [24, -46] }, e3: { w: 'half3', x: 300, y: 248, f: -1, h1: [28, -54] } } }],
  ['上路以前，老臣又梳了', 'pack', 9, { cx: 214, cy: 150, z: 2.1, cast: { e1: { comb: 1, f: -1 } } }],
]);
export { BEATS };

const sets = (K) => {
  const S = bibleStage(K, MORE), G = kingsStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, cam, wash, person, soldier, sky, ridge, blaze, flat, palm } = S;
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
    if (h === 'bow') S.heldBow(x, y, 74 * k, f < 0 ? 1 : 0); if (h === 'sword') sword(x, y, f * 0.7); if (h === 'swordlow') sword(x, y, f * 2.5);
    if (h === 'list') G.scroll(x - f * 2, y + 2, 0.8 * k, 1, f * 0.12); if (h === 'rolled') G.scroll(x, y + 1, 0.8 * k, 0, 0.5);
    if (h === 'skin') skin(x, y + 6, k); if (h === 'flower') flower(x, y - 3, 1.2);
    if (h === 'loaf') { oval(x + f * 3, y - 4, 10 * k, 5.4 * k, '#c98a45'); oval(x + f * 2, y - 5.6, 8 * k, 3.6 * k, '#e6b066'); }
    if (h === 'cake') { oval(x + f * 3, y - 4, 7 * k, 4 * k, '#8a4a5a'); for (const u of [-3, 1, 4]) oval(x + f * 3 + u, y - 5, 1.4, 1.2, '#4a2338'); }
    if (h === 'cord') { limb([[x, y], [x + f * 5, y + 14], [x + f * 2, y + 30]], '#e9d9a8', 2.6); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(x + f * 2, y + 3, 5 + n * 1.6, 8 + n, 0.3, 0, 6.28); g.strokeStyle = '#d9c68e'; g.lineWidth = 2; g.stroke(); } }
    if (h === 'lyre') lyre(X + f * 21 * k, Y - 44 * k, 0.9 * k, now, 0, f * 0.12); if (h === 'babe') { oval(x - f * 4, y - 3, 14, 8, '#efe5cf', -0.3 * f); oval(x + f * 7, y - 9, 6, 6.4, '#b57c55'); oval(x + f * 6, y - 13, 5, 3, '#2a1a18'); }
    if (h === 'comb') { box(x - 2, y - 9, 5, 12, '#e9dcc0', 1); for (let n = 0; n < 4; n++) limb([[x - f * 3, y - 8 + n * 3], [x - f * 8, y - 8 + n * 3]], '#e9dcc0', 1.4); }
    if (h === 'jar') S.jar(x + f * 4, y + 14, 0.6 * k); };
  const ammonRoom = (v, now, fresh = 0) => lens(v, 1, () => {
    box(-1600, -900, 3600, 1140, '#8b9187'); for (let r = 0; r < 7; r++) for (let n = -16; n < 24; n++) if (RN[(n + 20) * 7 + r * 3] > 0.35) box(n * 58 + (r % 2) * 28, 30 + r * 30, 52, 25, '#969c91', 3); box(-1600, -900, 3600, 924, '#3a3634'); box(-1600, 14, 3600, 12, '#5f4a38'); box(-1600, 238, 3600, 900, '#6d6a62'); box(-1600, 238, 3600, 3, '#4f4c46'); for (let n = -10; n < 16; n++) limb([[n * 80, 241], [(n * 80 - 200) * 1.8 + 200, 360]], '#5d5a53', 1.4);
    poly([[40, 26], [156, 26], [152, 180], [44, 180]], fresh ? '#4a4550' : '#b27a35'); for (let n = 0; n < 6; n++) limb([[52 + n * 18.6, 28], [53 + n * 18, 178]], fresh ? '#3b3741' : '#94622a', 3); limb([[44, 180], [152, 180]], '#e9c46a', 3);
    for (const x of [-140, 214, 390, 560]) { box(x - 12, 26, 24, 212, '#a6aba0'); box(x + 3, 26, 9, 212, '#7d8379'); box(x - 19, 26, 38, 11, '#b7bbb0'); box(x - 19, 228, 38, 11, '#7d8379'); limb([[x - 12, 60], [x + 12, 60]], '#b5743a', 4); }
    for (const x of [266, 338]) { box(x - 20, 70, 36, 48, '#cfdcd6', 14); box(x - 20, 100, 36, 18, '#cfdcd6'); }
    for (const x of [22, 176]) { limb([[x, 238], [x, 158]], '#9a6433', 4); poly([[x - 14, 150], [x + 14, 150], [x + 7, 162], [x - 7, 162]], '#c0803f'); blaze(x, 152, 15, 22, now); }
    box(36, 226, 130, 12, '#7d8379', 1); box(68, 134, 11, 94, '#5a4030', 3); poly([[66, 136], [73, 122], [80, 136]], '#c0803f'); box(70, 196, 48, 32, '#5a4030', 3); box(68, 190, 54, 8, '#7a3a44', 3);
  });
  const ISR = ['#4f6a86', '#5a5f6a', '#6f7f8f'], ARA = ['#8a5f9a', '#a8743f', '#6a4578'], AMM = ['#6f7a3a', '#545d2a', '#7f8a4a'];
  const tuft = (x, y, c, k = 1, r = 0) => put(x, y, k, () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-9 + n, -2 + n * 1.4); g.quadraticCurveTo(0, -7 + n * 2.4, 9 - n, 1 + n); g.strokeStyle = c; g.lineWidth = 2.6; g.lineCap = 'round'; g.stroke(); } }, r);
  const extra = (now, s) => { const f0 = heldBy(now); return (id, x, y, f, k, c, X, Y) => {
    if (c.mirror) { oval(x + 1, y - 9, 8, 9.4, '#a8742e'); oval(x + 1, y - 9, 6.2, 7.6, '#f3dca4'); limb([[x + 1, y], [x + 1, y + 9]], '#a8742e', 3); }
    if (c.robe) { poly([[x - 12, y - 8], [x + 14, y - 8], [x + 16, y + 6], [x - 12, y + 6]], '#8fae7a'); poly([[x - 10, y - 14], [x + 14, y - 14], [x + 14, y - 7], [x - 11, y - 7]], '#c98a5a'); poly([[x - 9, y - 19], [x + 13, y - 19], [x + 14, y - 13], [x - 10, y - 13]], '#8a7aa8'); }
    if (c.count) { const n = Math.floor(s * 1.6) % 4; for (let i = 0; i <= n; i++) limb([[x + f * 1, y - 2 + i * 1.8], [x + f * (8 - i), y - 5 + i * 2.6]], '#a26a44', 2.2); }
    f0(id, x, y, f, k, c, X, Y); }; };
  /** 梳胡子的人单独画：手从下巴往下一遍一遍地走 */
  const all = (B, s, now, o = {}) => { const P = {}; for (const i in B.p.cast) { const c = B.p.cast[i]; if (c?.comb) { const u = md(now * 0.45), q = u < 0.75 ? u / 0.75 : 1 - (u - 0.75) / 0.25; P[i] = { ...c, h1: [18, lerp(-84, -66, q)], hold: 'comb', nod: -0.04 }; } else P[i] = c; } G.players({ ...B.p, cast: P }, s, now, { after: extra(now, s), ...o }); };
  return paint({
    ammon({ s, now, p, B }) { // 亚扪人的宫。cut 地上的胡子；silver 数银子
      const v = cam(p, now); ammonRoom(v, now, B.p.mourn); lens(v, 1, () => { all(B, s, now);
        if (B.p.cut) { for (const [x, w] of [[150, 'amman'], [286, 'amman']]) person(w, x, 246, { face: x < 200 ? 1 : -1 }); const L = [['#5a4636', 206, 252], ['#5a4636', 226, 258], ['#2a1c1a', 246, 250], ['#5a4636', 190, 262], ['#6b3f28', 262, 260], ['#5a4636', 214, 266], ['#2a1c1a', 240, 268], ['#6b3f28', 178, 254], ['#5a4636', 234, 246]]; L.forEach(([c, x, y], n) => { const u = ramp(s, n * 0.6, n * 0.6 + 1.6); if (u <= 0) return; tuft(x + Math.sin(u * 5 + n) * 9 * (1 - u), lerp(110, y, u), c, 1, Math.sin(u * 6 + n) * 0.9 * (1 - u) + n); }); limb([[196, 240], [214, 243]], '#dfe5e8', 3.4); limb([[214, 243], [224, 245]], '#5a3626', 4); }
        if (B.p.silver) { box(178, 222, 62, 30, '#8a5a34', 3); box(178, 232, 62, 5, '#c0803f'); poly([[178, 222], [240, 222], [246, 200], [184, 200]], '#6b4530'); for (let n = 0; n < 22; n++) { const u = ramp(s, n * 0.25, n * 0.25 + 0.7); if (u > 0) oval(184 + RN[n] * 50, lerp(190, 221 - RN[n + 9] * 9, u), 5.4, 3.4, n % 2 ? '#dfe5ea' : '#b9c3cb'); } } });
    },
    hall({ s, now, p, B }) { const v = cam(p, now); G.hall(v, now, { time: 'day' }); lens(v, 1, () => all(B, s, now)); },
    home({ s, now, p, B }) { const v = cam(p, now); G.cottage(v, now, { time: 'dawn', lamp: 0, fire: 0.5 }); lens(v, 1, () => { S.jar(150, 240, 0.5, '#8a5a34'); all(B, s, now); }); },
    ride({ s, now, p }) { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0, dry: 0.4 }); lens(v, 1, () => { const X = lerp(-20, 70, ramp(s, 0, 8)); box(-1600, 250, 3600, 22, 'rgba(230,205,150,.55)'); S.dust(X, now, 0.14); G.rider('env3', X + 30, 256, { now: now + 1, face: 1, go: 1, c: '#7a6a60' }); G.rider('env2', X + 122, 250, { now: now + 2, face: 1, go: 1, c: '#a8988a' }); G.rider('env1', X + 218, 258, { now, face: 1, go: 1, h1: [24, -62 + Math.sin(now * 2.4) * 8], nod: 0.06 * Math.sin(now * 2.4) }); }); },
    gate({ s, now, p }) { // 门关上了，地上只有一块割下来的布
      const v = cam(p, now); G.gate(v, now, { time: 'dusk' }); const t = G.tone('dusk'); lens(v, 1, () => { const w = 38 * ramp(s, 0.3, 1.6); box(194, 142, w, 96, t('#6e4632')); box(270 - w, 142, w, 96, t('#6e4632')); for (const y of [160, 210]) { box(194, y, w, 5, t('#4a2e22')); box(270 - w, y, w, 5, t('#4a2e22')); } const q = Math.sin(now * 2) * 3; poly([[214, 252], [246, 248 + q * 0.3], [272, 255], [262, 264 + q * 0.4], [232, 261], [208, 264]], t('#e3e0d2')); poly([[246, 248 + q * 0.3], [272, 255], [262, 264 + q * 0.4], [250, 258]], t('#bdb8a4')); poly([[180, 262], [202, 258], [206, 268], [186, 272]], t('#a9c0cf')); for (const [x, y] of [[150, 256], [132, 262], [112, 257], [92, 263], [70, 258]]) oval(x, y, 5, 2.2, t('#a8845a')); });
    },
    ditch({ s, now, p, B }) { // 夜里走在沟里，只露出上半身
      const v = cam(p, now); sky('night', v, now, { sun: [320, 34, 11], hills: ['#28305a', '#20274b'], y: 190 }); lens(v, 1, () => { ridge(208, 8, '#2c3158', 0.013, 2); box(-1600, 216, 3600, 1100, '#2a2f54'); for (let n = -8; n < 14; n++) oval(n * 62, 216, 24, 3, '#363c66'); box(-1600, 214, 3600, 30, '#1b2042'); all(B, s, now); g.beginPath(); g.moveTo(-1600, 240); for (let x = -420; x < 900; x += 26) g.lineTo(x, 236 + RN[Math.abs(Math.round(x / 26)) + 5] * 7); g.lineTo(1900, 240); g.lineTo(1900, 1200); g.lineTo(-1600, 1200); g.closePath(); g.fillStyle = '#343a60'; g.fill(); for (let n = 0; n < 40; n++) { const x = -400 + n * 30, q = Math.sin(now * 1.3 + n) * 3; for (const e of [-3, 0, 4]) limb([[x + e, 244], [x + e * 2 + q, 228 - RN[n] * 6]], '#454c78', 2); } S.rock(318, 262, 1, '#454c70', '#363c5c'); });
    },
    meet({ s, now, p, B }) { const v = cam(p, now); G.hills(v, now, { time: 'dawn', village: 0, dry: 0.3 }); lens(v, 1, () => { box(-1600, 252, 3600, 22, 'rgba(230,205,170,.4)'); S.donkey(70, 250, 1.05, now, { face: 1, load: 1 }); const cv = (B.p.cast.e1.w === 'cut1'); all(B, s, now); if (cv) { S.bush(276, 262, 1.5, '#8f9468'); S.bush(236, 264, 1.2, '#9aa070'); S.bush(312, 264, 1.4, '#8f9468'); } }); },
    jer({ s, now, p, B }) { // 耶利哥的棕树下。day 2 夜里 3 傍晚；army 1 约押的军队 2 大卫自己
      const d = B.p.day, A = B.p.army, tm = d === 2 ? 'night' : d === 3 ? 'dusk' : 'day', v = cam(p, now), t = G.tone(tm); sky(tm, v, now, { sun: d === 2 ? [320, 34, 11] : d === 3 ? [80, 128, 19] : [330, 40, 15], hills: [t('#c9a98a'), t('#b58f6c')], y: 186 });
      lens(v, 0.7, () => { for (let n = -4; n < 12; n++) { const x = n * 44 + RN[n + 9] * 12; G.block(x, 206 + RN[n + 30] * 6, 0.7 + RN[n + 20] * 0.3, { t, lit: d > 1 && (d === 3 || n % 3 === 0) ? 1 : 0 }); } if (d === 3) for (let n = 0; n < 40; n++) { const u = ramp(s, 0.5 + n * 0.12, 1.2 + n * 0.12), x = -160 + n * 17 + RN[n] * 9, y = 158 + RN[n + 50] * 18; if (u > 0) { oval(x, y, 4.6 * u, 4.6 * u, 'rgba(255,200,120,.3)'); oval(x, y, 2.2 * u, 2.2 * u, '#ffe0a0'); } } });
      lens(v, 1, () => { box(-1600, 210, 3600, 1100, t('#a9b06a')); for (const [x, k] of [[36, 1.1], [330, 1.35], [388, 1], [-60, 1.3], [480, 1.2]]) palm(x, 230, k, now); if (A === 2) { } else if (d < 2) { oval(320, 262, 90, 12, '#5f9db0'); for (let n = 0; n < 4; n++) limb([[266 + n * 30, 260 + (n % 2) * 4], [284 + n * 30, 260 + (n % 2) * 4]], 'rgba(240,250,250,.55)', 1.6); } else { oval(320, 262, 90, 12, t('#5f9db0')); limb([[290, 262], [330, 262]], 'rgba(230,236,250,.5)', 1.6); }
        if (A) { const X = lerp(-300, 40, ramp(s, 0, 9)); troop(X - 180, 232, 26, ISR, now, { rows: 3, k: 2, go: 1, gap: 17 }); S.banner(X + 120, 236, 84, '#3f6f9f', now, 1); S.dust(100, now, 0.26); if (A === 1) { person('joab', X + 240, 246, { face: 1, step: now * 4.4, h1: [18, -56] }); } else { person('davidking', X + 250, 248, { face: 1, step: now * 4.4, h1: [20, -50] }); person('joab', X + 206, 244, { face: 1, step: now * 4.4 + 1 }); } }
        const hide = B.p.cast.e1?.hide; if (!hide) { palm(186, 236, 1.65, now); oval(186, 244, 110, 7, 'rgba(60,70,30,.18)'); for (const [x, y] of [[146, 250], [70, 248], [266, 248]]) if (!A) S.rock(x, y, 0.8, t('#b39a78'), t('#94805f')); }
        if (B.p.camel) S.camel(lerp(420, 268, ramp(s, 0, 4)), 256, 1, now, { face: -1, load: 1, go: s < 4 ? 1 : 0 }); all(B, s, now);
        if (hide) { palm(196, 268, 1.75, now); oval(196, 270, 60, 5, 'rgba(60,70,30,.2)'); }
        if (d === 2) glow(150, 200, 120, 0.12, '200,214,255'); });
    },
    field({ s, now, p, B }) { // 1 夹在中间 2 分成两半 3 两边都散了
      const m = B.p.m, v = cam(p, now); G.hills(v, now, { time: m === 3 ? 'dusk' : 'day', village: 0, dry: 0.6 }); lens(v, 1, () => { if (m !== 3) { const sp = m === 2 ? ramp(s, 1.5, 6) * 26 : 0; troop(120 - sp, 240, 5, ISR, now, { rows: 4, k: 1.9, gap: 16, go: m === 2 }); troop(206 + sp, 240, 5, ISR, now, { rows: 4, k: 1.9, gap: 16, go: m === 2 }); const near = m === 1 ? ramp(s, 0, 7) * 34 : 34; troop(-268 + near, 240, 18, AMM, now, { rows: 3, k: 1.9, gap: 17, go: 1 }); troop(360 - near, 240, 18, ARA, now, { rows: 3, k: 1.9, gap: 17, go: 1 }); for (const x of [430, 560]) G.chariot(x - near, 262, 0.8, now, { face: -1, go: 1, c: '#6a3f7f' }); S.dust(-60, now, 0.2); S.dust(430, now, 0.2); }
        else { S.rock(-90, 238, 1, '#8a6a5a', '#6b5048'); for (const [x, w] of [[-250, 120], [-120, 160]]) box(x, 120, w, 120, '#7a5248'); for (let x = -250; x < 40; x += 22) box(x, 108, 13, 13, '#7a5248'); box(-20, 176, 40, 64, '#3a2430'); const q = ramp(s, 0, 8); troop(lerp(70, -30, q), 244, 6, AMM, now, { rows: 2, k: 1.9, gap: 15, go: 1 }); for (let i = 0; i < 12; i++) soldier(lerp(250, 480, q) + i * 19, 244 + (i % 3) * 8 - Math.abs(Math.sin(now * 7 + i)) * 2, 1.9, ARA[i % 3], SKN[i % 3]); S.dust(360, now, 0.24, '240,190,150'); person('joab', 176, 262, { face: 1 }); person('abishai', 216, 260, { face: -1 }); } all(B, s, now); });
    },
    ford({ s, now, p, B }) { const v = cam(p, now); sky('dawn', v, now, { sun: [320, 100, 18], hills: ['#a8909a', '#8f8479'], y: 184 }); lens(v, 1, () => { flat(206, '#a89a66'); troop(-200 + s * 6, 218, 34, ISR, now, { rows: 2, k: 1.8, go: 1, gap: 17 }); S.banner(30 + s * 6, 222, 74, '#3f6f9f', now, 1); S.banner(-70 + s * 6, 222, 74, '#b8573f', now, 1); box(-1600, 234, 3600, 900, '#5f9db0'); all(B, s, now); box(-1600, 251, 3600, 900, 'rgba(95,157,176,.86)'); for (let n = 0; n < 30; n++) { const x = -260 + n * 28 + Math.sin(now + n) * 6; limb([[x, 240 + (n % 6) * 9], [x + 20, 240 + (n % 6) * 9]], 'rgba(235,248,248,.5)', 1.7); } }); },
    after({ s, now, p }) { // 空了的战场
      const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 0, dry: 0.8 }); lens(v, 1, () => { const wh = (x, y, k, r) => put(x, y, k, () => { g.beginPath(); g.ellipse(0, 0, 26, 24, 0, 0, 6.28); g.strokeStyle = '#5a3626'; g.lineWidth = 5; g.stroke(); for (let n = 0; n < 3; n++) limb([[Math.cos(n * 1.05) * 24, Math.sin(n * 1.05) * 22], [-Math.cos(n * 1.05) * 24, -Math.sin(n * 1.05) * 22]], '#6e4632', 3); }, r); poly([[196, 254], [288, 236], [296, 212], [240, 204], [206, 226]], '#5a3a62'); limb([[204, 228], [240, 206], [294, 214]], '#c9924a', 3); limb([[286, 240], [372, 256]], '#5a3626', 5); wh(214, 240, 1, 0); wh(330, 246, 0.8, 0.5); limb([[96, 262], [150, 254]], '#7a5236', 3.4); limb([[60, 250], [48, 190]], '#7a5236', 3.4); poly([[43, 192], [46, 172], [53, 191]], '#dfe5e8'); poly([[112, 250], [138, 246], [142, 258], [116, 262]], '#8a5f9a'); const q = Math.sin(now * 2) * 5; poly([[50, 200], [84, 204 + q], [82, 220 + q], [51, 218]], '#6a4578'); S.dust(200, now, 0.08, '240,180,140'); });
    },
    pack({ s, now, p, B }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 120, 17], hills: ['#a8909a', '#8c7f7c'], y: 186 }); lens(v, 1, () => { box(-1600, 210, 3600, 1100, '#a89c6a'); for (const [x, k] of [[-40, 1.2], [160, 1.5], [404, 1.3]]) palm(x, 232, k, now); box(-1600, 254, 3600, 24, 'rgba(230,205,170,.4)'); S.donkey(120, 252, 1.15, now, { face: -1, load: 1 }); S.donkey(344, 252, 1.15, now + 1, { face: -1, load: 1, c: '#a8988a' }); all(B, s, now); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
