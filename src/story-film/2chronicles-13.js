// 《历代志下》第 13 章，「讲成故事」的写法：亚比雅站在山上讲了很长的话，伏兵趁这工夫绕到了背后。听的人里有个利未人的儿子（第 11 章搬到南边的那一家），口袋里带着北边老屋的钥匙；仗打完，他发现邻居一直替他们浇着那棵无花果树。
// 儿子、父亲、邻居夫妻、钥匙和树是加的；老屋定在耶沙拿也是加的。五十万人倒下不画，只画空了的山坡和地上的盾牌；上帝只用光。
// 布景在 kings-stage.js、judah-stage.js；山头、两军、老屋和无花果树写在本章。镜头：p 里的 cx、cy、z，cast 是演员表（写法见 kings-stage.js 的 storyboard）。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK } from './bible-stage.js';
import { RN } from './people.js';
import { COURT, storyboard } from './kings-stage.js';
import { judahStage, m1 } from './judah-stage.js';
import { DAVID_FOLK } from './david-stage.js';

const Q = (base, more) => ({ ...FOLK[base], ...more }), WHITE = { cloth: '#f1eadb', top: '#f1eadb', shade: '#cfc5b2', edge: '#e8cf9a' };
const LOOKS = {
  priest1: Q('man', { ...WHITE, skin: '#96603c', hair: '#2a1c1a', beard: '#2a1c1a', turban: '#fbf5e6', sash: '#b8433a' }),
  priest2: Q('elder', { ...WHITE, wrap: undefined, turban: '#fbf5e6', sash: '#6f5a8f' }),
  priest3: Q('man', { ...WHITE, skin: '#8a563a', hair: '#1d1518', beard: '#1d1518', turban: '#fbf5e6', sash: '#b8433a' }),
  trader: Q('man', { skin: '#a56b45', cloth: '#b98a3f', top: '#b98a3f', shade: '#93692c', sash: '#7a2f4a', turban: '#e9dcc0' }),
  judahman: Q('man', { cloth: '#46618a', top: '#46618a', shade: '#344a6b', sash: '#e0c07a' }),
  farmer: Q('man', { skin: '#94603d', hair: '#3a2a22', beard: '#3a2a22', cloth: '#a8683f', top: '#a8683f', shade: '#844d2c', sash: '#5a6f4a' }),
  maid: Q('woman', { cloth: '#b84f74', top: '#b84f74', shade: '#8f3a59', sash: '#f0d9a0', wrap: '#e6a9b8', band: '#8f3a59' }),
  bigmom: Q('woman2', { skin: '#a26a44', cloth: '#5f6f8a', top: '#5f6f8a', shade: '#48546b', sash: '#c9a26a' }),
  giantkid: Q('child', { skin: '#a26a44', cloth: '#5f7590', top: '#5f7590', shade: '#495c74', sash: '#c9543f' }),
  levson: Q('man', { beard: undefined, cloth: '#8fb27a', top: '#8fb27a', shade: '#6e905a', sash: '#e9dcc0', gown: 0 }),
  levboy: Q('child', { cloth: '#8fb27a', top: '#8fb27a', shade: '#6e905a', sash: '#e9dcc0' }),
  levold: Q('man', { skin: '#a56b45', hair: '#cfc6b8', beard: '#cfc6b8', cloth: '#d9cfb4', top: '#d9cfb4', shade: '#b3a888', sash: '#4f7f8a' }),
  levolder: Q('man', { ...WHITE, skin: '#a56b45', hair: '#cfc6b8', beard: '#cfc6b8', sash: '#4f7f8a' }),
  levdad: Q('man', { skin: '#a56b45', hair: '#3a2a22', beard: '#3a2a22', cloth: '#d9cfb4', top: '#d9cfb4', shade: '#b3a888', sash: '#4f7f8a' }),
  abijam: Q('rehoboam', { hair: '#241a1a', beard: '#241a1a', cloth: '#b0793a', top: '#b0793a', shade: '#8a5c28' }),
  vet1: Q('man', { hair: '#cfc6b4', beard: '#cfc6b4', cloth: '#7f8a90', top: '#7f8a90', shade: '#5f6a70', sash: '#8a5a34' }),
  vet2: Q('man', { skin: '#a26a44', hair: '#a59a8e', beard: '#a59a8e', cloth: '#9a8468', top: '#9a8468', shade: '#77644c', sash: '#4f5f6a' }),
  neighwife: Q('woman', { hair: '#e6dfd2', cloth: '#a87a8a', top: '#a87a8a', shade: '#835d6b', sash: '#e6d3a0', wrap: undefined }),
  asa: Q('hezekiah', { hair: '#2a1c1a', beard: '#2a1c1a', cloth: '#2f8a94', top: '#2f8a94', shade: '#226a72' }),
};
const ME = { w: 'levson' }, KG = { w: 'abijam', x: 250, y: 178, f: 1 };
const FAM = { l: { w: 'levdad', x: 214, from: 84, t: 9, f: 1, go: 1, pace: 5, hold: 'pack' }, w: { w: 'woman2', x: 168, from: 38, t: 9, f: 1, go: 1, pace: 5 }, b: { w: 'levboy', x: 132, from: 2, t: 9, f: 1, go: 1, pace: 8, k: 0.6 } };
const BASE = { road: {}, calf: {}, farm: { fig: 1 }, court: {}, lines: {}, home: {}, hill: { li: 0 }, salt: {}, mob: {}, ranks: {}, bull: {}, lamps: { u: 0 }, yardx: {}, creep: { u: 0 }, front: {}, cry: { li: 0 }, shout: { li: 0 }, field: {}, gate: {}, lock: { u: 0 }, end: {}, sons: {}, calm: {}, table: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['队伍里有个利未人的', 'road', 8, { cx: 190, cy: 150, z: 1.3, cast: FAM }],
  ['那时候国家刚刚分成', 'calf', 8, { cx: 206, cy: 148, z: 1.15, cast: { jeroboam: { x: 150, y: 246, f: 1, h1: [30, -80] } } }],
  ['老屋在北边一个叫耶', 'farm', 8, { cx: 176, cy: 146, z: 1.15, time: 'dawn', shut: 1, cast: { l: { w: 'levdad', x: 252, y: 248, f: 1, h1: [30, -52] }, b: { w: 'levboy', x: 152, y: 250, f: -1, k: 0.6, nod: -0.2 } } }],
  ['现在南边是亚比雅作', 'court', 7, { cx: 266, cy: 142, z: 1.4, cast: { abijam: { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH }, kguard: { x: 190, f: 1, hold: 'spear', h1: [18, -58] } } }],
  ['亚比雅带着四十万人', 'lines', 9, { cx: 200, cy: 146, z: 1.05 }],
  ['那八十万人里，也许', 'farm', 9, { cx: 100, cy: 150, z: 1.5, sheep: 1, cast: { n: { w: 'man2', x: 52, y: 248, f: 1, h1: [24, -58] }, l: { w: 'levdad', x: 118, y: 248, f: -1, h1: [24, -54] } } }, true],
  ['出门那天早上，父亲', 'home', 8, { cx: 200, cy: 150, z: 1.6, cast: { f: { w: 'levold', x: 170, y: 246, f: 1, h1: [32, -62] }, me: { ...ME, x: 224, y: 248, f: -1, h1: [18, -44] } } }],
  ['亚比雅爬上洗玛脸山', 'hill', 9, { cx: 200, cy: 140, z: 1.08, cast: { k: { ...KG, h1: [30, -88], h2: [-18, -80] } } }],
  ['他说，上帝把这个国', 'salt', 9, { cx: 200, cy: 148, z: 1.2 }],
  ['他说，一群无赖聚到', 'mob', 8, { cx: 200, cy: 150, z: 1.25, cast: { rehoboam: { x: 262, y: 244, f: -1, lean: -0.08, h1: [10, -74] }, jeroboam: { x: 176, y: 246, from: 90, t: 4, f: 1, h1: [30, -78] } } }],
  ['队伍里几个老兵互相', 'ranks', 7, { cx: 190, cy: 150, z: 1.8, vets: 1, cast: { me: { ...ME, x: 128, y: 250, f: 1, nod: -0.16 }, v1: { w: 'vet1', x: 178, y: 248, f: 1 }, v2: { w: 'vet2', x: 224, y: 250, f: -1 } } }],
  ['对面的八十万人听着', 'hill', 8, { cx: 210, cy: 136, z: 1.25, cast: { k: { ...KG, h1: [34, -94], h2: [-22, -86], nod: -0.1 } } }, true],
  ['他说到北边的祭司。', 'bull', 9, { cx: 200, cy: 150, z: 1.2 }],
  ['利未人的儿子想起父', 'farm', 9, { cx: 226, cy: 154, z: 1.6, time: 'dawn', shut: 1, cast: { l: { w: 'levdad', x: 262, y: 248, f: 1, h1: [32, -52], nod: 0.24 } } }, true],
  ['至于我们，耶和华是', 'hill', 7, { cx: 246, cy: 122, z: 1.9, li: 0.5, cast: { k: { ...KG, h1: [16, -100], nod: -0.2 } } }, true],
  ['王一样一样地数。早', 'lamps', 9, { cx: 200, cy: 148, z: 1.2, u: 1 }],
  ['这时候，正是傍晚。', 'yardx', 8, { cx: 170, cy: 148, z: 1.3, cast: { priest1: { x: 226, y: 246, f: -1, h1: [26, -54] }, f: { w: 'levolder', x: 158, y: 248, from: 50, t: 4, f: 1, hold: 'jug', carry: 1, h1: [22, -46] } } }],
  ['后面的山坡上滚下来', 'creep', 8, { cx: 180, cy: 146, z: 1.4, u: 0.15, cast: { me: { ...ME, x: 116, y: 252, f: -1, nod: -0.16 } } }],
  ['以色列人哪，不要与', 'hill', 9, { cx: 214, cy: 138, z: 1.3, time: 'dusk', cast: { k: { ...KG, h1: [28, -80] } } }, true],
  ['回答从背后来了。亚', 'creep', 9, { cx: 200, cy: 142, z: 1.15, u: 1 }, { u: 0.15 }],
  ['那篇话有多长，那条', 'creep', 6, { cx: 230, cy: 128, z: 1.6, u: 1 }],
  ['四十万人转过身，', 'ranks', 8, { cx: 200, cy: 150, z: 1.3, both: 1, cast: { me: { ...ME, x: 200, y: 252, f: -1, h1: [16, -56] }, v1: { w: 'vet1', x: 156, y: 250, f: -1 }, v2: { w: 'vet2', x: 246, y: 250, f: 1 } } }, true],
  ['王还站在山上。他说', 'hill', 8, { cx: 226, cy: 130, z: 1.6, time: 'dusk', alone: 1, cast: { k: { ...KG, f: -1, nod: 0.12 } } }, true],
  ['他们就向耶和华呼求', 'cry', 9, { cx: 200, cy: 146, z: 1.2, li: 0.5 }],
  ['利未人的儿子也跟着', 'cry', 8, { cx: 176, cy: 150, z: 1.9, li: 0.7, near: 1 }],
  ['犹大人一呐喊，上帝', 'shout', 10, { cx: 200, cy: 146, z: 1.1, li: 1 }],
  ['犹大人追上去击杀他', 'field', 8, { cx: 200, cy: 150, z: 1.1 }],
  ['犹大得了胜，', 'field', 8, { cx: 220, cy: 152, z: 1.4, night: 0 }],
  ['天黑以前，利未人的', 'field', 9, { cx: 170, cy: 156, z: 1.6, cast: { me: { ...ME, x: 214, y: 250, from: 90, t: 9, f: 1, go: 1, pace: 3.4, nod: 0.3 } } }, true],
  ['亚比雅一路往北追，', 'gate', 9, { cx: 200, cy: 148, z: 1.15, cast: { abijam: { x: 206, y: 246, from: 70, t: 5, f: 1, h1: [30, -76] } } }],
  ['街还是那条街，比他', 'lock', 9, { cx: 200, cy: 148, z: 1.2, u: 1 }],
  ['屋里全是灰。院子里', 'farm', 9, { cx: 112, cy: 152, z: 1.6, wet: 1, dusty: 1, cast: { me: { ...ME, x: 158, y: 250, from: 260, t: 4, f: -1 } } }, true],
  ['墙那边站着邻居的妻', 'farm', 8, { cx: 84, cy: 150, z: 1.7, wet: 1, wall: 1, cast: { me: { ...ME, x: 146, y: 250, f: -1 }, n: { w: 'neighwife', x: 24, y: 238, f: 1, hold: 'jug', h1: [22, -46] } } }, true],
  ['他问，这些年都是你', 'farm', 6, { cx: 104, cy: 152, z: 2, wet: 1, wall: 1, cast: { me: { h1: [28, -56] } } }],
  ['她说，是我丈夫浇的', 'farm', 9, { cx: 60, cy: 148, z: 1.8, wet: 1, wall: 1, cast: { me: { h1: undefined }, n: { h1: [22, -46], nod: 0.1 } } }],
  ['他没有告诉她，自己', 'farm', 9, { cx: 92, cy: 156, z: 1.7, wet: 1, wall: 1, knife: 1, cast: { me: { ...ME, x: 146, y: 250, f: -1, nod: 0.36 }, n: { w: 'neighwife', x: 24, y: 238, f: 1, hold: 'jug', h1: [22, -46], nod: 0.16 } } }, true],
  ['耶罗波安从此再没有', 'end', 8, { cx: 210, cy: 148, z: 1.3 }],
  ['亚比雅强盛了一阵，', 'sons', 10, { cx: 200, cy: 148, z: 1.1, cast: { abijam: { x: COURT.seat, y: COURT.dais, f: -1, sit: 1, seat: COURT.sitH } } }],
  ['他的儿子亚撒接着作', 'calm', 9, { cx: 200, cy: 148, z: 1.1, cast: { asa: { x: 96, y: 252, f: 1, h1: [26, -60] } } }],
  ['利未人的儿子带了一', 'road', 9, { cx: 200, cy: 152, z: 1.45, city: 1, cast: { me: { ...ME, x: 232, from: 100, t: 9, y: 250, f: 1, go: 1, pace: 4.6, hold: 'basket', carry: 1, h1: [20, -46], h2: [14, -44] } } }, true],
  ['现在他知道了。他把', 'table', 13, { cx: 200, cy: 158, z: 1.5, cast: { f: { w: 'levold', x: 268, y: 248, f: -1, sit: 1, seat: 24 }, me: { ...ME, x: 134, y: 248, f: 1, nod: 0.16 } } }],
]);
export { BEATS };

const sets = (K) => {
  const P = judahStage(K, { ...DAVID_FOLK, ...LOOKS }), { S, G, br, mini, crowd } = P, { poly, limb, box, oval, glow, put, lens, person, cam, sky, fade } = S;
  const trumpet = (x, y, k = 1, f = 1) => put(x, y, k, () => { limb([[-8, 2], [28, -13]], '#d9dbe0', 3); poly([[26, -17], [39, -27], [42, -10], [28, -9]], '#eef0f4'); }, 0, f);
  const basket = (x, y, k = 1, full = 1, t = (c) => c) => put(x, y, k, () => { if (full) for (const [a, b, c] of [[-8, -19, '#7a3f6a'], [0, -22, '#c9543f'], [8, -19, '#e8bf5c'], [-3, -17, '#8a9a4a'], [5, -16, '#7a3f6a']]) oval(a, b, 6, 5.4, t(c)); poly([[-17, -17], [17, -17], [13, 0], [-13, 0]], t('#b98a4a')); for (const q of [-12, -6]) limb([[-15, q], [15, q]], t('#8f6430'), 1.8); for (let n = -2; n < 3; n++) limb([[n * 6, -16], [n * 5, -1]], t('#a0743a'), 1.6); limb([[-18, -17], [18, -17]], t('#d9b06a'), 3.4); });
  /** 前景：一排排背对着我们的人头 */
  const throng = (y, rows, k, now, { gap = 0, mid = 200, bow = 0 } = {}) => { const C = ['#5a7aa0', '#a88a62', '#96627a', '#7a8f7a', '#c9b48a', '#b8704a']; for (let r = 0; r < rows; r++) for (let n = -16; n < 32; n++) { const q = k * (1 + r * 0.12), x = n * 25 + (r % 2) * 12 + RN[(n + 16 + r * 48) % 500] * 8; if (Math.abs(x - mid) < gap) continue; const yy = y + r * 11 + Math.sin(now * 0.8 + n + r) * 0.4, c = C[(n * 5 + r * 2 + 96) % 6], h = ['#3a2a24', '#d8c9a8', '#5a4032', '#a9c0c4', '#dcb0ba'][(n * 2 + r + 64) % 5]; if (bow) { oval(x, yy, 12 * q, 8 * q, c); oval(x + 11 * q, yy + 4 * q, 5.6 * q, 5 * q, h); } else { box(x - 6.5 * q, yy - 25 * q, 13 * q, 34 * q, c, 5 * q); oval(x, yy - 31 * q, 5.6 * q, 6.2 * q, h); } } };
  const ox = (x, y, k, now, c = '#8a5a3c', f = 1) => put(x, y, k, () => { for (const [i, u] of [-20, -13, 14, 21].entries()) limb([[u, -20], [u + Math.sin(now * 2 + i * 1.6) * 2, -1]], c, 6); oval(0, -32, 30, 14, c); oval(30, -38, 11, 10, c); oval(38, -34, 7, 6, c); limb([[26, -46], [20, -54], [28, -58]], '#efe0c0', 3); }, 0, f);
  /** 两家中间的矮石墙，靠树这头有个墩子；第 11、13 章画的是同一道 */
  const yardwall = (t) => { box(-420, 214, 474, 30, t('#97825f'), 3); for (let r = 0; r < 3; r++) for (let n = 0; n < 21; n++) box(-418 + n * 22 + (r % 2) * 9, 215 + r * 10, 20, 8.6, t((n + r) % 3 ? '#b09a7a' : '#a38d6c'), 3); box(46, 206, 15, 39, t('#bda786'), 3); };
  /** 无花果树，和第 11 章是同一棵 */
  const fig = (x, y, k, t, now) => put(x, y, k, () => { limb([[0, 0], [-3, -34], [-16, -66]], t('#7a5a44'), 11); limb([[-3, -34], [16, -70]], t('#7a5a44'), 8); limb([[-3, -44], [2, -84]], t('#7a5a44'), 7); for (const [u, w, r] of [[-34, -78, 25], [32, -80, 26], [0, -104, 30], [-20, -98, 24], [22, -100, 23]]) oval(u + Math.sin(now * 0.8 + u) * 0.8, w, r * 1.1, r * 0.86, t(u === 32 || u === -20 ? '#57784a' : '#688a54')); for (let n = 0; n < 11; n++) { const u = -44 + n * 9, w = -70 - RN[n] * 44; oval(u, w, 3.4, 4, t('#6b3f63')); } });
  /** 老式的木头钥匙，柄在 (x, y)，朝右；和第 11 章是同一把 */
  const woodkey = (x, y, k = 1, rot = 0) => put(x, y, k, () => { limb([[0, 0], [58, 0]], '#8a6442', 8); limb([[0, -2], [56, -2]], '#b98d5a', 2.4); for (const u of [40, 48, 56]) limb([[u, 0], [u, -13]], '#8a6442', 5); oval(-6, 0, 9, 9, '#8a6442'); oval(-6, 0, 4, 4, '#4a3426'); limb([[-12, 4], [-20, 14], [-14, 22]], '#b8433a', 2); }, rot);
  /** 一片兵：矛尖在动；[衣服, 深色, 旗子] */
  const host = (x0, x1, y, k, now, [c, d, b], { rows = 3, step = 13, walk = 0, t = (q) => q } = {}) => { for (let r = 0; r < rows; r++) for (let x = x0 + r * 5, n = 0; x < x1; x += step * k, n++) S.soldier(x + RN[(n + r * 40) % 400] * 3, y + r * 7 * k - (walk ? Math.abs(Math.sin(now * 5 + n)) * 1.2 : 0), k, t(c), t(d)); if (b) for (let x = x0 + 20; x < x1; x += 130 * k) S.banner(x, y, 40 * k, t(b), now + x); };
  const after = (id, x, y, f, k, c, X, Y) => { const h = c.hold;
    if (h === 'jug') S.jar(x + f * 2, y + 14 * k, 0.72 * k);
    else if (h === 'basket') basket(x + f * 4, y + 10, 1.05);
    else if (h === 'pack') { oval(X - f * 15 * k, Y - 62 * k, 15 * k, 19 * k, '#a8683f'); limb([[X - f * 24 * k, Y - 70 * k], [X - f * 6 * k, Y - 56 * k]], '#e6cf9a', 2.6); }
    else P.after(id, x, y, f, k, c, X, Y); };
  const act = (B, s, now, o = {}) => G.players(B.p, s, now, { after, ...o });
  const NO = ['#7a5a8a', '#3a2a22', '#b08a44'], JU = ['#4f6a86', '#3a2a22', '#3f6f9f'];
  /** 洗玛脸山：右边一个山头，亚比雅站在 (250, 178) */
  const mount = (v, now, time) => { const t = G.tone(time); G.hills(v, now, { time, dry: 0.4, village: 0 }); lens(v, 1, () => { poly([[-1600, 1000], [-1600, 262], [90, 246], [170, 204], [214, 180], [292, 176], [340, 206], [430, 244], [1900, 250], [1900, 1000]], t('#a39a62')); poly([[250, 178], [292, 176], [340, 206], [430, 244], [300, 250]], t('#8a8350')); for (const [x, y, k] of [[150, 232, 0.7], [312, 214, 0.6], [204, 214, 0.5]]) S.rock(x, y, k, t('#b8a688'), t('#988668')); }); return t; };
  const all = {
    road: (v, now, p, B, s) => { P.road(v, now, { time: B.p.city ? 'dusk' : 'day', dry: 0.35, village: 1 }); lens(v, 1, () => act(B, s, now)); },
    calf: (v, now, p, B, s) => { G.hills(v, now, { time: 'dusk', dry: 0.4, village: 0 }); lens(v, 1, () => { const t = G.tone('dusk'); G.calf(262, 250, 1.25, now); act(B, s, now); for (let n = 0; n < 6; n++) mini(104 - n * 24, 250 + (n % 2) * 9, 1.4, n * 3 + 1, { face: 1, bow: 0.3, t }); person('levdad', 372 + s * 3, 252, { face: 1, step: now * 4, nod: 0.24, breath: 0 }); }); },
    /** 老屋：房子、院墙、无花果树。shut 门锁着；wet 树根是湿的；dusty 屋里全是灰 */
    farm: (v, now, p, B, s) => { const q = B.p, time = q.time ?? 'day', t = G.tone(time); G.hills(v, now, { time, dry: 0.15, village: 1 }); lens(v, 1, () => { box(-1600, 232, 3600, 1100, t('#c9ad7c')); box(268, 120, 150, 118, t('#d8bd92')); box(396, 120, 24, 118, t('#b99b70')); box(260, 112, 168, 11, t('#b99b70'), 2); box(312, 160, 42, 78, q.shut ? t('#6d3f27') : t('#3a2a26'), 2); if (q.shut) { limb([[312, 198], [354, 198]], t('#a8843f'), 3); oval(346, 198, 4, 4, t('#e0b060')); } else { poly([[312, 160], [300, 152], [300, 246], [312, 238]], t('#6d3f27')); } box(372, 146, 17, 17, t('#4a352c'), 1); for (let n = 0; n < 12; n++) box(272 + RN[n] * 116, 130 + RN[n + 20] * 92, 14, 3, t('#c4a678'), 1); if (q.dusty) for (let n = 0; n < 9; n++) { const u = m1(now * 0.08 + n / 9); oval(306 - u * 40 + RN[n] * 20, 230 - u * 40, 3 + u * 5, 2 + u * 4, `rgba(236,224,200,${0.5 * (1 - u)})`); }
      if (!q.wall) yardwall(t); if (q.wet) { oval(88, 246, 46, 9, '#8a6440'); oval(84, 246, 30, 5, '#6d4d30'); for (let n = 0; n < 5; n++) limb([[64 + n * 11, 245 + (n % 2) * 3], [71 + n * 11, 245 + (n % 2) * 3]], 'rgba(214,236,242,.6)', 1.6); } fig(88, 242, 1.05, t, now); if (q.sheep) for (const [x, g0] of [[-14, 0], [22, 1], [164, 0], [196, 1]]) S.sheep(x, 252, 1, now, '#f2ead9', x > 90 ? -1 : 1, g0); if (q.wall) { act({ p: { ...B.p, cast: { n: q.cast.n }, was: B.p.was && B.p.was.n ? { n: B.p.was.n } : undefined } }, s, now); yardwall(t); act({ p: { ...B.p, cast: { me: q.cast.me }, was: B.p.was && B.p.was.me ? { me: B.p.was.me } : undefined } }, s, now); } else act(B, s, now); if (q.knife) { limb([[146 + 10, 199], [146 + 22, 226]], '#5d3d33', 5.4); limb([[146 + 9, 197], [146 + 6, 190]], '#c9a24a', 4); } }); },
    court: (v, now, p, B, s) => { G.court(v, now, { shields: 'bronze' }); lens(v, 1, () => act(B, s, now)); },
    /** 从高处看：两边的阵，右边的宽一倍 */
    lines: (v, now, p, B, s) => { P.rampart(v, now, { time: 'day', empty: 1 }); sky('day', v, now, { sun: [330, 24, 14], hills: ['#a9b596', '#8c9f78'], y: 96 }); lens(v, 1, () => { box(-1600, 92, 3600, 1200, '#bfae78'); for (let n = 0; n < 30; n++) oval(-60 + RN[n] * 520, 106 + RN[n + 30] * 170, 24, 5, 'rgba(120,110,60,.25)'); const u = ramp(s, 0.4, 5); for (let r = 0; r < 9; r++) for (let n = 0; n < 9; n++) S.soldier(lerp(-90, 24, u) + n * 13 + (r % 2) * 5, 142 + r * 14, 0.62 + r * 0.05, JU[0], JU[1]); for (let r = 0; r < 11; r++) for (let n = 0; n < 15; n++) S.soldier(lerp(420, 204, u) + n * 13 + (r % 2) * 5, 122 + r * 14, 0.56 + r * 0.05, NO[0], NO[1]); for (const x of [30, 100]) S.banner(x, 152, 34, JU[2], now + x); for (const x of [230, 300, 370]) S.banner(x, 130, 34, NO[2], now + x); }); },
    home: (v, now, p, B, s) => { G.cottage(v, now, { time: 'dawn', fire: 0.4 }); lens(v, 1, () => { limb([[196, 128], [196, 136]], '#6d3f27', 3); const u = ramp(s, 1.4, 3), w = ramp(s, 4.6, 5.8); if (u < 0.02) woodkey(196, 138, 0.46, Math.PI / 2); act(B, s, now); if (u >= 0.02 && w < 0.98) woodkey(lerp(196, 206, u) + w * 8, lerp(138, 184, u) + w * 20, 0.44, lerp(Math.PI / 2, 0.1, u)); P.spear(256, 246, 112); }); },
    /** 山头上喊话；alone 底下已经乱了 */
    hill: (v, now, p, B, s) => { const q = B.p, t = mount(v, now, q.time ?? 'day'); lens(v, 1, () => { S.above(250, 180, p.li, now); act(B, s, now); host(-90, q.alone ? 150 : 160, 256, 1.2, now, q.alone ? [JU[0], JU[1]] : JU, { rows: 3, walk: q.alone ? 1 : 0, t }); host(306, 520, 256, 1.2, now, NO, { rows: 3, walk: q.alone ? 1 : 0, t }); if (q.alone) for (let n = 0; n < 10; n++) { const u = m1(now * 0.12 + n / 10); oval(60 + n * 34, 262 - u * 40, 16 + u * 16, 7 + u * 8, `rgba(240,214,180,${0.4 * (1 - u)})`); } }); },
    /** 盐约：一碗盐，一代一代往下传 */
    salt: (v, now, p, B, s) => { S.wash(['#4a3a5a', '#352a45']); lens(v, 1, () => { glow(200, 170, 240, 0.45); ['davidking', 'solomon', 'rehoboam', 'abijam'].forEach((w, i) => { const a = ramp(s, 0.3 + i * 1.2, 1.2 + i * 1.2); if (a > 0.02) person(w, 62 + i * 92, 216, { a, face: 1, k: 0.94, h1: [24, -58], breath: br(now, i) }); }); box(-1600, 216, 3600, 900, '#5a4038'); box(-1600, 214, 3600, 5, '#a8703f'); poly([[150, 226], [250, 226], [228, 262], [172, 262]], '#c2713f'); poly([[154, 228], [178, 206], [200, 200], [224, 207], [246, 228]], '#f6f2ea'); poly([[200, 200], [224, 207], [246, 228], [210, 228]], '#dcd8d2'); for (let n = 0; n < 11; n++) { const u = Math.max(0, Math.sin(now * 2 + n * 1.9)); oval(164 + n * 7.4, 222 - Math.abs(5 - n) * -1.6 - 12, 1.7 * u + 0.4, 1.7 * u + 0.4, '#ffffff'); } }); },
    /** 一群人围上来 */
    mob: (v, now, p, B, s) => { G.court(v, now, { shields: 'gold', throne: 0, time: 'dusk' }); lens(v, 1, () => { const t = G.tone('dawn'); for (let n = 0; n < 9; n++) { const x = 144 - n * 22 + ramp(s, 0, 4) * 14; mini(x, 246 + (n % 3) * 8, 1.5, n * 3 + 1, { face: 1, walk: s < 4 ? now * 5 : null, t }); } act(B, s, now); person('elder', 316, 246, { face: -1, nod: 0.2, breath: br(now) }); }); },
    /** 队伍里面；both 前后都有敌人 */
    ranks: (v, now, p, B, s) => { const q = B.p; if (q.vets) { const a = ramp(s, 1.4, 2.2); q.cast.v1.nod = 0.1 * a; } G.hills(v, now, { time: q.both ? 'dusk' : 'day', dry: 0.4, village: 0 }); const t = G.tone(q.both ? 'dusk' : 'day'); lens(v, 1, () => { if (q.both) { host(-110, 74, 244, 1.5, now, NO, { rows: 3, walk: 1, t }); host(330, 520, 244, 1.5, now, NO, { rows: 3, walk: 1, t }); S.dust(262, now, 0.2, '240,200,160'); } for (const [w, x, f] of [['kguard', 84, 1], ['judahman', 274, q.both ? 1 : 1], ['kguard', 312, 1], ['farmer', 104, q.both ? -1 : 1]]) { person(w, x, 242, { k: 0.94, face: f, h1: [18, -58], breath: br(now, x) }); P.spear(x + 17 * f, 242, 110); } act(B, s, now); for (const c of ['me', 'v1', 'v2']) { const k = q.cast[c]; if (k) P.spear(k.x - 16 * k.f, 252, 112); } }); },
    /** 一头公牛犊、七只公绵羊，就能当祭司 */
    bull: (v, now, p, B, s) => { G.hills(v, now, { time: 'day', dry: 0.4, village: 1 }); lens(v, 1, () => { G.calf(330, 246, 0.95, now); person('priest3', 268, 248, { face: -1, h1: [32, -72], breath: br(now) }); const o = ramp(s, 0, 6) * 110; person('trader', 82 + o, 250, { face: 1, step: s < 6 ? now * 4 : null, h1: [-18, -52], breath: 0 }); ox(34 + o, 252, 0.86, now * (s < 6 ? 1.6 : 0.2), '#a8744a', 1); limb([[62 + o, 214], [66 + o, 200]], '#e6d6a8', 2); for (let n = 0; n < 7; n++) S.sheep(-20 - n * 22 + o + (n % 2) * 6, 256 + (n % 2) * 7, 0.95, now + n, '#f2ead9', 1); }); },
    /** 圣殿里的金灯台，傍晚一盏盏点起来 */
    lamps: (v, now, p, B, s) => { G.nave(v, now, { lamp: 0, dim: 0.62, chain: 1 }); const u = p.u * 7; lens(v, 1, () => { put(230, 238, 1, () => { box(-24, -8, 48, 8, '#c98a2c', 2); limb([[0, -6], [0, -108]], '#eebb4e', 6); for (let n = 1; n < 4; n++) { const w = n * 20, q = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; q.push([Math.cos(a) * w, -104 + Math.sin(a) * w * 0.9]); } limb(q, '#eebb4e', 5); } for (let n = -3; n < 4; n++) { const on = cl(Math.min(u, s * 1.1 + (B.p.cast.f ? 9 : 0)) - (n + 3)); poly([[n * 20 - 8, -108], [n * 20 + 8, -108], [n * 20 + 4, -100], [n * 20 - 4, -100]], '#fbe0a0'); if (on > 0.02) { glow(n * 20, -114, 40 * on + 1, 0.55 * on, '255,214,130'); poly([[n * 20 - 3.4, -109], [n * 20 + Math.sin(now * 7 + n) * 0.9, -109 - 14 * on], [n * 20 + 3.4, -109]], '#fff3c0'); } } }); box(300, 196, 74, 8, '#eebb4e', 1); for (const x of [306, 364]) limb([[x, 204], [x, 238]], '#c98a2c', 5); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) oval(320 + r * 32, 192 - n * 5, 13, 3.6, n % 2 ? '#e0b070' : '#c98f4c'); act(B, s, now); }); },
    /** 殿外的院子，傍晚：把油交给点灯的祭司 */
    yardx: (v, now, p, B, s) => { G.temple(v, now, { time: 'dusk' }); lens(v, 1, () => act(B, s, now)); },
    /** 伏兵绕山 */
    creep: (v, now, p, B, s) => { const t = mount(v, now, 'dusk'), u = p.u; lens(v, 1, () => { for (let n = 0; n < 30; n++) { const q = u * 1.25 - n * 0.022; if (q < 0.03 || q > 1) continue; const x = lerp(392, 128, q), y = 214 - Math.sin(q * Math.PI) * 58 + q * 30; mini(x, y + (n % 2) * 6, 0.62 + q * 0.2, n, { face: -1, walk: now * 6, bow: 0.3, t: () => t(n % 2 ? NO[0] : '#5f466c') }); } for (let n = 0; n < 4; n++) { const q = m1(now * 0.36 + n / 4); oval(160 - q * 40 + n * 6, 206 + q * 40 - Math.abs(Math.sin(q * 9)) * 8, 4, 3, t('#988668')); } act(B, s, now); }); },
    cry: (v, now, p, B, s) => { G.hills(v, now, { time: 'dusk', dry: 0.4, village: 0 }); lens(v, 1, () => { S.above(200, 246, p.li, now); if (!B.p.near) { for (const [w, x, f] of [['priest1', 100, -1], ['priest3', 300, 1], ['priest2', 264, 1]]) { person(w, x, 248, { face: f, h1: [20, -84], h2: [14, -80], nod: -0.14, breath: br(now, x) }); trumpet(x + f * 20, 164, 1, f); } } [['levson', 166, 1], ['vet1', 208, -1], ['farmer', 134, 1], ['judahman', 238, -1]].forEach(([w, x, f], i) => person(w, x, 256 + (i % 2) * 4, { face: f, nod: -0.32, h1: [14, -98 + Math.sin(now * 3 + i) * 2], h2: [-8, -94], breath: br(now, i) })); if (!B.p.near) throng(286, 2, 1.1, now); }); },
    /** 光落下来，前后两边的人都散开 */
    shout: (v, now, p, B, s) => { const u = ramp(s, 1.6, 7); sky('dusk', v, now, { sun: null, hills: ['#7f4d68', '#64405f'], y: 190 }); const t = G.tone('dawn'); lens(v, 1, () => { box(-1600, 204, 3600, 900, '#a8765a'); S.above(200, 244, p.li * ramp(s, 0.4, 2), now, '255,246,220'); glow(200, 200, 90 + u * 220, 0.5 * ramp(s, 0.4, 2), '255,246,220'); for (const f of [-1, 1]) for (let n = 0; n < 34; n++) { const x = 200 + f * (92 + (n % 9) * 14 + u * (70 + RN[n] * 130)); mini(x, 214 + Math.floor(n / 9) * 14, 0.72 + Math.floor(n / 9) * 0.12, n, { face: f, walk: u > 0.02 && u < 0.99 ? now * 9 : null, t: () => t(n % 2 ? NO[0] : '#5f466c') }); } crowd(140, 262, 238, 1.05, now, { rows: 3, step: 22, t }); }); },
    /** 傍晚的山坡：只剩盾牌和矛 */
    field: (v, now, p, B, s) => { const t = G.tone('dusk'); G.hills(v, now, { time: 'dusk', dry: 0.6, village: 0 }); lens(v, 1, () => { for (let n = 0; n < 20; n++) { const x = -40 + n * 25 + RN[n] * 10, y = 240 + RN[n + 20] * 34; if (n % 3 === 0) { oval(x, y, 15, 6, t('#7a5a8a')); oval(x, y - 1, 11, 4, t('#96789f')); } else limb([[x - 20, y], [x + 22, y - 5 + RN[n] * 9]], t('#8a5a38'), 2.8); } S.banner(320, 246, 40, '#8f6f3a', now * 0.5); if (B.p.cast.me) act(B, s, now); else for (let n = 0; n < 8; n++) mini(180 + n * 26 + s * 7, 232, 0.52, n * 3 + 1, { face: 1, walk: now * 6, t }); for (let n = 0; n < 5; n++) { const x = 90 + n * 62 + Math.sin(now * 0.4 + n) * 16, y = 78 + (n % 3) * 17, w = Math.sin(now * 5 + n) * 4; limb([[x - 7, y - w], [x, y], [x + 7, y - w]], '#5a3a4a', 2.2); } }); },
    gate: (v, now, p, B, s) => { G.gate(v, now, { time: 'day' }); lens(v, 1, () => { for (let n = 0; n < 7; n++) mini(40 - n * 26 + Math.min(s, 5) * 14, 254 + (n % 2) * 7, 1.45, n * 3 + 2, { face: 1, walk: s < 5 ? now * 5 : null }); act(B, s, now); }); },
    /** 近看：木钥匙在积了灰的木锁里转；门和锁跟第 11 章「钥匙」那一格是同一扇 */
    lock: (v, now, p, B, s) => { S.wash(['#e6bd98', '#c99a70']); lens(v, 1, () => { box(-1600, -900, 3600, 2300, '#53301f'); for (let n = -10; n < 18; n++) box(n * 60, -100, 56, 420, n % 2 ? '#6d4430' : '#764b35'); put(250, 158, 1.6, () => { box(-23, -37, 46, 66, '#8a6442', 3); box(-15, -27, 30, 9, '#6b4a2e', 2); box(-10, -7, 20, 14, '#3a2a22', 4); limb([[-53, 19], [33, 19]], '#6b4a2e', 9); }); for (let n = 0; n < 14; n++) oval(216 + RN[n] * 68, 104 + RN[n + 20] * 90, 5 + RN[n + 9] * 6, 2.4 + RN[n + 5] * 2, 'rgba(226,210,180,.5)'); const k = [0.9, 2.6, 4.4].reduce((a, d, i) => a + (i < 2 ? 0.34 * Math.sin(Math.PI * cl((s - d) / 1.2)) : 1.5 * ramp(s, d, d + 1.6)), 0) * p.u; put(176, 160, 1, () => { woodkey(0, -Math.sin(k) * 4, 1.5, 0); limb([[-8, -13 - k * 3], [-8, 13 + k * 3]], '#a8744a', 9); }, 0); P.arm([-60, 350], [158, 178], '#8fb27a', '#e9dcc0', '#a56b45', 54); oval(166, 172, 22, 18, '#a56b45', -0.3 + k * 0.3); for (let n = 0; n < 3; n++) limb([[164 + n * 5, 178 - n * 6], [184 + n * 2, 164 - n * 6 + k * 3]], n % 2 ? '#96603c' : '#a56b45', 10); for (let n = 0; n < 9; n++) { const u = m1(now * 0.5 + n / 9); if (s > 0.9) oval(250 + RN[n] * 20, 170 + u * 90, 2, 2, `rgba(236,222,192,${1 - u})`); } }); },
    /** 北边的王座空了 */
    end: (v, now, p, B, s) => { const u = ramp(s, 2, 5); G.court(v, now, { time: 'dusk', shields: 'none', lamps: 0 }); lens(v, 1, () => { fade(1 - u, () => person('jeroboam', COURT.seat, COURT.dais, { face: -1, sit: 1, seat: COURT.sitH, nod: 0.3, lean: 0.1, breath: br(now) })); if (u > 0.4) G.crown(COURT.seat - 4, COURT.dais - 30, 0.9); person('courtier', 176, 246, { face: 1, nod: 0.24, breath: br(now) }); }); },
    sons: (v, now, p, B, s) => { G.court(v, now, { shields: 'bronze' }); lens(v, 1, () => { act(B, s, now); const C = ['woman', 'woman2', 'maid', 'bigmom']; for (let n = 0; n < 7; n++) person(C[n % 4], 30 + n * 27, 246, { face: 1, k: 0.96, breath: br(now, n) }); for (let n = 0; n < 9; n++) person(['child', 'giantkid', 'levboy'][n % 3], 24 + n * 22, 258 + (n % 2) * 6, { k: 0.42 + RN[n] * 0.2, face: n % 4 === 2 ? -1 : 1, step: n % 2 ? now * 6 + n : null, breath: 0 }); }); },
    /** 十年太平：麦田、羊群、小王 */
    calm: (v, now, p, B, s) => { P.city(v, now, { time: 'day' }); lens(v, 1, () => { S.wheat(150, 700, 252, 34, now); for (let n = 0; n < 4; n++) S.sheep(150 + n * 40, 262 + (n % 2) * 6, 1, now + n, '#f2ead9', n % 2 ? 1 : -1, 0.6); act(B, s, now); }); },
    /** 一篮无花果放在桌上 */
    table: (v, now, p, B, s) => { G.cottage(v, now, { time: 'dusk', fire: 0.3 }); lens(v, 1, () => { limb([[212, 120], [212, 128]], '#6d3f27', 3); act(B, s, now); box(168, 210, 74, 6, '#8a6040', 2); for (const x of [176, 234]) limb([[x, 216], [x, 248]], '#6d3f27', 5); poly([[182, 194], [228, 194], [222, 211], [188, 211]], '#b98a4a'); for (const q of [199, 205]) limb([[184, q], [226, q]], '#8a6230', 1.8); for (const [x, y] of [[188, 190], [198, 187], [209, 190], [220, 188], [203, 182], [214, 182]]) { oval(x, y, 6.4, 6.8, '#6b3f63'); limb([[x, y - 6], [x + 1, y - 9]], '#57784a', 2); } woodkey(174, 206, 0.3, 0); glow(204, 190, 90, 0.3, '255,214,150'); }); },
  };
  return paint(Object.fromEntries(Object.entries(all).map(([k, f]) => [k, ({ s, now, p, B }) => f(cam(p, now), now, p, B, s)])));
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
