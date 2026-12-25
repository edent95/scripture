// 《列王纪上》第 5 章，「讲成故事」的写法：年轻的王想建父亲没建成的殿，可是没有人会砍香柏树；推罗王希兰把木头从海上漂过来；最后一个石匠离开自家的葡萄树，上山凿一块没人看得见的石头。
// 大殿、城门这些用 david-stage（新宫还没盖），山坡、村街用 kings-stage；葡萄架、推罗、黎巴嫩、海、采石场画在这里。石匠是虚构的，第 6 章是同一个人。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL } from './david-stage.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';
import { RN } from './people.js';

const KING = { w: 'solomon', x: HALL.seat, y: HALL.dais, f: -1, sit: 1, seat: HALL.sitH }, SEAT = { w: 'mason', x: 214, y: 242, f: 1, sit: 1, seat: 24 };
const BASE = { yard: { dawn: 0 }, land: {}, table: {}, hall: {}, cedars: { fall: 0, fell: 0 }, wall: {}, beasts: {}, room: {}, tyre: {}, shore: {}, sea: { grain: 0 }, street: {}, march: {}, haul: {}, quarry: { near: 0 }, road: {} };
const { BEATS, START, paint } = storyboard(BASE, [
  ['坐在自家的葡萄树下', 'yard', 7, { cx: 196, cy: 146, z: 1.05, cast: { m: SEAT } }],
  ['天天都怕听见号角', 'yard', 6, { cx: 226, cy: 172, z: 2, cast: { m: { nod: -0.12, h1: [20, -34] } } }],
  ['从最北边的但', 'land', 8, { cx: 200, cy: 168, z: 1.15 }],
  ['作王的是所罗门', 'hall', 6, { cx: 296, cy: 138, z: 1.7, cast: { sol: KING, g: { w: 'kguard', x: 250, y: 240, f: -1 } } }],
  ['王的饭桌很长', 'table', 8, { cx: 200, cy: 158, z: 1.05 }],
  ['只为听他说话', 'hall', 7, { cx: 200, cy: 148, z: 1.0, cast: { sol: { ...KING, h1: [30, -56] }, a: { w: 'trader', x: 176, y: 243, from: 60 }, b: { w: 'east', x: 132, y: 243, from: 10 }, c: { w: 'egyptwoman', x: 86, y: 243, from: -40 }, d: { w: 'elder', x: 42, y: 243, from: -80 } } }],
  ['他讲树', 'cedars', 7, { cx: 200, cy: 130, z: 0.86 }],
  ['他弯下腰，指给人看', 'wall', 7, { cx: 232, cy: 176, z: 1.7, cast: { sol: { w: 'solomon', x: 206, y: 242, lean: 0.62, nod: 0.12, h1: [40, -34], h2: [18, -30] }, a: { w: 'trader', x: 150, y: 243, lean: 0.24, nod: 0.2 }, c: { w: 'child', x: 292, y: 246, f: -1, k: 0.7, lean: 0.2, nod: 0.2 } } }],
  ['走兽、飞鸟、鱼', 'beasts', 7, { cx: 200, cy: 146, z: 1.05, cast: { sol: { w: 'solomon', x: 168, y: 242, h1: [30, -78], nod: -0.1 }, k1: { w: 'child', x: 216, y: 246, f: -1, k: 0.7, nod: -0.2 }, k2: { w: 'child', x: 122, y: 246, k: 0.62, nod: -0.2 } } }],
  ['客人散了', 'room', 7, { cx: 190, cy: 146, z: 1.05, cast: { sol: { w: 'solomon', x: 256, y: 242, f: -1, sit: 1, seat: 24 } } }],
  ['可是他听得见风', 'room', 7, { cx: 106, cy: 116, z: 2.1, cast: { sol: { x: 152, sit: 0, nod: -0.05 } } }],
  ['还靠着几块旧木头', 'room', 7, { cx: 284, cy: 198, z: 2.3, cast: { sol: { x: 250, f: 1, sit: 1, seat: 18, lean: 0.3, nod: 0.25, h1: [38, -26] } } }],
  ['推罗王希兰的使者到了', 'hall', 7, { cx: 190, cy: 148, z: 1.05, cast: { sol: KING, t1: { w: 'tyrian', x: 184, y: 243, from: 20, h1: [22, -52] }, t2: { w: 'tyrian2', x: 134, y: 243, from: -30, h1: [22, -46], hold: 'purple', carry: 1 } } }],
  ['所罗门看着这几个海边来的人', 'hall', 6, { cx: 306, cy: 132, z: 2.4, cast: { sol: { nod: 0.1, h1: [14, -66], lean: 0.12 } } }],
  ['你知道我父亲大卫', 'hall', 7, { cx: 252, cy: 142, z: 1.5, cast: { sol: { nod: 0, lean: 0.05, h1: [32, -56] } } }],
  ['四围得享安息', 'land', 6, { cx: 96, cy: 196, z: 2.1 }],
  ['那个儿子就是他', 'hall', 7, { cx: 316, cy: 126, z: 2.7, cast: { sol: { ...KING, h1: [10, -56], nod: 0.16 }, t1: { w: 'tyrian', x: 184, y: 243 }, t2: { w: 'tyrian2', x: 134, y: 243 } } }],
  ['让人在黎巴嫩为我砍香柏木', 'hall', 7, { cx: 236, cy: 150, z: 1.35, cast: { sol: { ...KING, sit: 0, x: 300, y: 214, h1: [34, -60], h2: [24, -52], nod: 0 } } }],
  ['他砍不倒一棵', 'room', 6, { cx: 260, cy: 168, z: 1.7, cast: { sol: { w: 'solomon', x: 236, y: 242, f: 1, nod: 0.3, h1: [22, -56], h2: [15, -50], hold: 'chip' } } }],
  ['高兴得站了起来', 'tyre', 7, { cx: 214, cy: 146, z: 1.2, cast: { hi: { w: 'hiram', x: 262, y: 230, f: -1, sit: 0, h1: [28, -88], h2: [18, -84], nod: -0.15 }, t1: { w: 'tyrian', x: 158, y: 243, h1: [22, -52] }, t2: { w: 'tyrian2', x: 108, y: 243 } } }],
  ['顶上有雪', 'cedars', 7, { cx: 200, cy: 136, z: 1.05, men: 1 }],
  ['整座山都听见它倒下', 'cedars', 7, { cx: 216, cy: 142, z: 0.92, men: 1, fall: 1 }],
  ['怎么运到耶路撒冷去', 'cedars', 6, { cx: 176, cy: 186, z: 1.6, men: 0, fell: 1, cast: { t1: { w: 'tyrian2', x: 120, y: 236, h1: [9, -74] } } }, { fell: 1 }],
  ['希兰早就想好了', 'shore', 8, { cx: 200, cy: 150, z: 0.95 }],
  ['它就不重了', 'sea', 8, { cx: 200, cy: 164, z: 1.25 }],
  ['希兰要的回报，是吃的', 'tyre', 6, { cx: 262, cy: 142, z: 1.9, cast: { hi: { w: 'hiram', x: 292, y: 230, f: -1, sit: 1, seat: 32, h1: [28, -50], h2: [20, -44] }, t1: { w: 'tyrian', x: 158, y: 243 } } }],
  ['木头往南漂，麦子往北走', 'sea', 8, { cx: 200, cy: 150, z: 0.82, grain: 1 }, { grain: 1 }],
  ['两个王成了朋友', 'hall', 7, { cx: 232, cy: 156, z: 1.7, cast: { sol: { w: 'solomon', x: 258, y: 243, f: -1, h1: [26, -58] }, t1: { w: 'tyrian', x: 206, y: 243, h1: [24, -58] }, t2: { w: 'tyrian2', x: 150, y: 243 }, z: { w: 'zadok', x: 312, y: 243, f: -1 } } }],
  ['手里拿着名单', 'street', 7, { cx: 180, cy: 150, z: 1.1, cast: { o: { w: 'officer', x: 168, y: 243, from: 20, h1: [24, -56], h2: [18, -50], hold: 'list', carry: 1 }, g: { w: 'kguard', x: 116, y: 243, from: -40 }, v: { w: 'elder', x: 262, y: 243, f: -1 }, v2: { w: 'woman', x: 302, y: 243, f: -1 } } }],
  ['一万人一批，轮着去', 'march', 8, { cx: 200, cy: 146, z: 0.95 }],
  ['另外还有七万人扛东西', 'haul', 7, { cx: 200, cy: 160, z: 1.2 }],
  ['他包好锤子和凿子', 'yard', 7, { cx: 170, cy: 156, z: 1.3, dawn: 1, cast: { m: { w: 'mason', x: 96, from: 262, t: 6, y: 244, f: -1, h1: [16, -56], hold: 'pack', carry: 1 } } }, { dawn: 1 }],
  ['他问差役要去多久', 'street', 6, { cx: 196, cy: 146, z: 1.7, dawn: 1, cast: { m: { w: 'mason', x: 220, y: 243, f: -1, h1: [16, -56], hold: 'pack', carry: 1 }, o: { w: 'officer', x: 160, y: 243, f: -1, h1: [22, -56], hold: 'list' } } }, true],
  ['葡萄树下的位子是空的', 'yard', 6, { cx: 220, cy: 176, z: 1.7 }],
  ['满山都是锤子的声音', 'quarry', 8, { cx: 200, cy: 128, z: 0.8 }],
  ['拿去给殿打地基', 'quarry', 6, { cx: 200, cy: 168, z: 1.3 }],
  ['地基是要埋进土里的', 'quarry', 7, { cx: 206, cy: 184, z: 1.9, rest: 1 }],
  ['他把手掌贴上去', 'quarry', 7, { cx: 224, cy: 200, z: 2.9, rest: 2 }],
  ['海边迦巴勒城来的人', 'quarry', 7, { cx: 200, cy: 172, z: 1.1, mix: 1, cast: { a: { w: 'tyrian', x: 318, y: 246, f: -1, h1: [24, -54] }, b: { w: 'man', x: 268, y: 246, h1: [24, -50] }, c: { w: 'gebal', x: 78, y: 246, h1: [26, -46], lean: 0.12 }, d: { w: 'man2', x: 124, y: 246, f: -1, h1: [24, -46], lean: 0.12 } } }, true],
  ['石匠那一块装上了牛车', 'road', 8, { cx: 190, cy: 160, z: 1.2 }],
  ['它会放在哪里', 'road', 8, { cx: 220, cy: 140, z: 0.85, far: 1 }],
]);
export { BEATS };

const sets = (K) => {
  const Q = (b, m) => ({ ...FOLK[b], ...m });
  const S = bibleStage(K, { ...DAVID_FOLK, ...KINGS_FOLK,
    mason: Q('servant', { skin: '#a26a44', hair: '#2a1c1a', cloth: '#bfae94', top: '#bfae94', shade: '#978770', sash: '#b8553a', band: '#b8553a' }),
    hiram: Q('elder', { hair: '#8a8078', beard: '#8a8078', wrap: undefined, crown: 1, cloth: '#9a2f4f', top: '#9a2f4f', shade: '#76223b', sash: '#3f8f9a', edge: '#f4cf7d' }),
    tyrian: Q('man', { cloth: '#3f7f8f', top: '#3f7f8f', shade: '#2e606d', sash: '#c9506a', turban: '#c9506a', edge: '#f4cf7d' }), tyrian2: Q('man2', { cloth: '#c98a5a', top: '#c98a5a', shade: '#a36c42', sash: '#3f7f8f', wrap: undefined, turban: '#e6dcc4' }),
    gebal: Q('man2', { cloth: '#7a6f9a', top: '#7a6f9a', shade: '#5d5479', sash: '#e0b060', wrap: undefined, gown: 0 }), trader: Q('man', { cloth: '#b86a3a', top: '#b86a3a', shade: '#8f502a', sash: '#e9dcc0', turban: '#f1ead8' }), east: Q('man2', { skin: '#a0653f', cloth: '#5f8f6a', top: '#5f8f6a', shade: '#46704f', sash: '#e0b060' }),
    officer: Q('courtier', { ...KINGS_FOLK.courtier, cloth: '#7a5a8f', top: '#7a5a8f', shade: '#5d446d', wrap: '#e9dcc4', band: '#5d446d' }) });
  const G = kingsStage(S), { poly, limb, box, oval, glow, put, lens, cam, person } = S, GOLD = '#f0b451', cyc = (x) => ((x % 1) + 1) % 1;
  const LOG = '#a8683f', LOG2 = '#8a5232', CUT = '#e0b27c';
  /** 横放的一根木头：左端 (x, y)，长 w，粗 h */
  const log = (x, y, w, h, c = LOG) => { box(x, y - h, w, h, c, h / 2); limb([[x + h * 0.6, y - h * 0.32], [x + w - h, y - h * 0.32]], LOG2, h * 0.16); oval(x + w - h * 0.2, y - h / 2, h * 0.36, h / 2, CUT); oval(x + w - h * 0.2, y - h / 2, h * 0.16, h * 0.24, '#b98450'); };
  /** 黎巴嫩的香柏树：粗干，枝子一层一层平着伸出去 */
  const cedar = (x, y, k = 1, rot = 0, c = '#3f6f55', d = '#2f5845') => put(x, y, k, () => { poly([[-12, 0], [-7, -70], [-3, -178], [4, -178], [8, -70], [14, 0]], '#6d4632'); poly([[3, 0], [3, -178], [4, -178], [8, -70], [14, 0]], '#543426'); [[-52, 74], [-78, 66], [-104, 56], [-128, 44], [-150, 32], [-170, 20]].forEach(([yy, w], n) => { const e = n % 2 ? 8 : -8; limb([[0, yy + 12], [-w * 0.6 + e, yy + 2]], '#6d4632', 4); limb([[0, yy + 12], [w * 0.6 + e, yy + 2]], '#6d4632', 4); oval(e, yy + 4, w, 8, d); oval(e - w * 0.45, yy - 1, w * 0.46, 8, c); oval(e + w * 0.4, yy - 2, w * 0.5, 9, c); oval(e, yy - 5, w * 0.4, 8, c); }); }, rot);
  const mite = (x, y, k, c, swing, tool = 1) => put(x, y, k, () => { limb([[0, -12], [-4, 0]], '#8f5c3c', 3); limb([[0, -12], [4, 0]], '#8f5c3c', 3); limb([[0, -12], [2, -24]], c, 7); oval(3, -31, 4, 4.4, '#33221c'); const a = -0.9 + swing * 1.1, hx = 2 + Math.cos(a) * 13, hy = -22 + Math.sin(a) * 13; limb([[2, -22], [hx, hy]], '#8f5c3c', 3); if (tool) { limb([[hx, hy], [hx + 5, hy - 6]], '#6b4530', 1.8); box(hx + 2, hy - 10, 8, 5, '#6a6f78', 1); } });
  const hit = (now, n) => { const u = cyc(now * 0.85 + n * 0.37); return u < 0.7 ? 1 - ramp(u, 0, 0.7) : ramp(u, 0.7, 0.82); };
  /** 凿方的石头，正面左上角 (x, y) */
  const stone = (x, y, w, h, c = '#e6d6b4') => { box(x, y, w, h, c, 1); poly([[x, y], [x + 9, y - 9], [x + w + 9, y - 9], [x + w, y]], '#f3e8cf'); poly([[x + w, y], [x + w + 9, y - 9], [x + w + 9, y + h - 9], [x + w, y + h]], '#bfa67c'); limb([[x, y], [x + w, y]], '#fbf3de', 1.4); };
  const ox = (x, y, k, now, go = 1, c = '#a8744a') => put(x, y, k, () => { [-20, -13, 14, 21].forEach((u, i) => { const w = go ? Math.sin(now * 3.4 + i * 1.8) * 5 : 0; limb([[u, -24], [u + w * 0.4, -12], [u + w, -1]], i % 2 ? c : '#7f5232', 6); }); oval(0, -32, 29, 14, c); oval(16, -40, 12, 10, c); oval(33, -36, 11, 9, c); oval(41, -33, 6, 5.4, '#d9b48c'); limb([[30, -44], [35, -54]], '#efe3c8', 3); limb([[36, -44], [43, -52]], '#efe3c8', 3); limb([[-28, -38], [-35, -26], [-34, -14]], '#7f5232', 2.6); });
  const sack = (x, y, k = 1) => put(x, y, k, () => { oval(0, -9, 12, 10, '#d9c295'); poly([[-5, -16], [5, -16], [8, -24], [-8, -24]], '#e6d6b4'); limb([[-5, -17], [5, -17]], '#a8683f', 2); });
  const held = (id, x, y, f, k, c) => {
    if (c.hold === 'list') G.scroll(x + 3 * f, y - 5, 0.72, 1, 0.05); if (c.hold === 'purple') { box(x - 15, y - 9, 30, 8, '#8a2f6a', 3); box(x - 13, y - 16, 26, 8, '#a83f5f', 3); }
    if (c.hold === 'pack') { oval(x, y + 2, 11, 9, '#8a6a4a'); limb([[x - 5, y - 5], [x + 6, y - 6]], '#5d4636', 3); limb([[x + 3, y], [x + 11, y - 17]], '#6b4530', 3); box(x + 5, y - 24, 14, 8, '#6a6f78', 1); } if (c.hold === 'chip') { box(x - 14, y - 6, 28, 8, '#a8683f', 1); box(x - 14, y - 6, 28, 2.4, '#c98a5a', 1); }
  };
  const act = (q, o = {}) => G.players(q.B.p, q.s, q.now, { after: held, ...o });
  /** 屋旁边的葡萄架：架子、叶子、一串一串葡萄；右边一棵无花果树 */
  const arbor = (now, t) => {
    for (const x of [120, 206, 296]) limb([[x, 240], [x, 116]], t('#7a5236'), 5); for (const y of [116, 126]) limb([[104, y], [312, y]], t('#8a6442'), 4); limb([[300, 240], [290, 190], [302, 150], [288, 118]], t('#6b4a34'), 6);
    for (let n = 0; n < 19; n++) oval(104 + n * 11.4, 112 + (n % 3) * 7 + Math.sin(now * 0.8 + n) * 0.8, 13, 9, t(n % 2 ? '#5d8a4a' : '#4b763f')); for (const x of [138, 176, 238, 272]) for (const [a, b] of [[-5, 0], [5, 0], [0, 1], [-3, 7], [3, 7], [0, 14]]) oval(x + a, 137 + b, 4, 4, t(b > 5 ? '#6b2f66' : '#7d3a76'));
  };
  const coast = (v, now, time = 'day') => { S.sky(time, v, now, { sun: [90, 40, 15], hills: null }); lens(v, 0.45, () => { poly([[-1500, 1000], [150, 1000], [196, 176], [260, 120], [330, 60], [400, 14], [470, 40], [560, -14], [660, 30], [1900, -40], [1900, 1000]], '#8fa3b5'); for (const [x, y, w] of [[400, 14, 34], [560, -14, 46]]) poly([[x - w, y + w * 0.8], [x, y], [x + w, y + w * 0.7], [x + w * 0.4, y + w * 0.5], [x, y + w * 0.8], [x - w * 0.4, y + w * 0.5]], '#f4f4ee'); }); };
  const raft = (x, y, k, now, man = 1) => put(x, y + Math.sin(now * 1.1 + x * 0.01) * 2, k, () => { for (let n = 0; n < 4; n++) log(-64 + n * 5, -9 + n * 5, 128, 9, n % 2 ? LOG : '#b8764a'); for (const u of [-36, 34]) limb([[u, -18], [u + 16, 8]], '#e6d6a8', 3); if (man) { limb([[30, -76], [48, 26]], '#7a5236', 3); person('tyrian2', 8, -4, { k: 0.8, h1: [30, -56], h2: [24, -46] }); } });
  const temple = (x, y, k) => put(x, y, k, () => { for (const [u, w, h, c] of [[-86, 60, 40, '#e0caa0'], [-22, 42, 62, '#efe0bd'], [24, 66, 34, '#d9c094']]) { box(u, -h, w, h, c); G.merlons(u, u + w, -h, 0.8, c); for (let n = 0; n < 3; n++) box(u + 8 + n * w * 0.3, -h + 12, 6, 10, '#6a4f3a', 1); } });
  return paint({
    yard({ now, p, B, s }) {
      const v = cam(p, now), time = p.dawn > 0.5 ? 'dawn' : 'dusk', t = G.tone(p.dawn > 0.5 ? 'dawn' : 'day'); G.hills(v, now, { time });
      lens(v, 1, () => { box(-130, 104, 196, 136, t('#d2b182')); box(-138, 94, 212, 13, t('#b08c60'), 2); box(6, 154, 36, 86, t('#5d3a2c'), 1); box(-70, 146, 20, 20, t('#4a352c'), 1); S.jar(80, 242, 0.86, t('#c2713f')); S.tree(372, 236, 1.05, t('#6f8a5a'), t('#587048')); arbor(now, t); box(188, 218, 62, 7, t('#8a6040'), 2); for (const q of [192, 240]) box(q, 224, 6, 18, t('#6d3f27')); act({ B, s, now }); });
    },
    land({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day' });
      lens(v, 1, () => { [[62, 246, 0.8], [196, 236, 0.62], [300, 250, 0.84], [430, 238, 0.7], [-80, 240, 0.74], [560, 246, 0.8]].forEach(([x, y, k], n) => put(x, y, k, () => { if (n % 2) S.tree(10, 0, 1.15, '#6f8a5a', '#587048'); else { G.vine(-24, 0, 1.9, 1, undefined, now); G.vine(34, 0, 1.9, 1, undefined, now); } person(['man', 'elder', 'man2', 'man', 'elder', 'man2'][n], -4, 2, { sit: 1, seat: 12, breath: Math.sin(now + n) * 0.5, h1: [24, -26] }); person(['woman', 'woman2', 'woman', 'woman2', 'woman', 'woman2'][n], 46, 2, { sit: 1, seat: 12, face: -1, h1: [22, -30] }); person('child', 92 + Math.sin(now * 0.9 + n) * 14, 4, { k: 0.62, step: now * 5 + n, face: Math.cos(now * 0.9 + n) > 0 ? 1 : -1 }); })); });
    },
    table({ now, p }) {
      const v = cam(p, now); G.hall(v, now, { time: 'day', seat: 0, rug: 0 });
      lens(v, 1, () => { for (let n = 0; n < 4; n++) { const x = cyc((now * 20 + n * 160) / 640) * 640 - 120; person('servant', x, 234, { k: 0.95, step: now * 5 + n, h1: [24, -56], h2: [18, -54] }); oval(x + 24, 178, 17, 3.6, '#f0e2c0'); if (n % 2) { oval(x + 24, 171, 13, 7, '#a8602f'); limb([[x + 34, 170], [x + 42, 166]], '#efe3c8', 2.6); } else for (const u of [-7, 0, 7]) oval(x + 24 + u, 172, 5, 5, '#d9a05a'); }
        ['courtier', 'courtier2', 'man', 'elder', 'courtier', 'man2'].forEach((w, n) => person(w, 34 + n * 52, 252, { sit: 1, seat: 30, face: n < 3 ? 1 : -1, h1: [22, -48 - Math.max(0, Math.sin(now * 1.4 + n * 2)) * 18] })); person('solomon', 356, 252, { sit: 1, seat: 34, face: -1, k: 1.04, h1: [22, -50] }); G.table(6, 266, 390); });
    },
    hall(q) { const v = cam(q.p, q.now); G.hall(v, q.now, { time: 'day' }); lens(v, 1, () => act(q)); },
    cedars({ s, now, p, B }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [330, 36, 14], hills: null });
      lens(v, 0.3, () => { poly([[-1500, 1000], [-1500, 90], [-160, 110], [-40, 40], [60, 84], [170, -6], [270, 62], [370, 16], [480, 84], [1900, 60], [1900, 1000]], '#8ea6ba'); for (const [x, y, w] of [[-40, 40, 44], [170, -6, 62], [370, 16, 48]]) poly([[x - w, y + w * 0.72], [x, y], [x + w, y + w * 0.66], [x + w * 0.5, y + w * 0.46], [x + w * 0.12, y + w * 0.8], [x - w * 0.4, y + w * 0.5]], '#f6f6f0'); });
      lens(v, 0.55, () => { S.ridge(190, 26, '#7d9a82', 0.012, 2); for (let n = -6; n < 14; n++) cedar(n * 58 + RN[n + 20] * 20, 208 + (n % 2) * 6, 0.52 + RN[n + 40] * 0.14, 0, '#5d8570', '#4b705d'); });
      lens(v, 1, () => {
        S.ridge(236, 9, '#8f9a68', 0.012, 3); box(-1600, 240, 3600, 900, '#7f8a5a'); for (const [x, k] of [[-190, 1.1], [-60, 1.24], [440, 1.2], [590, 1.05]]) cedar(x, 240, k);
        if (p.fell > 0.5) { for (let n = 0; n < 5; n++) oval(214 + n * 40, 206 - (n % 2) * 10, 34, 13, n % 2 ? '#3f6f55' : '#2f5845'); log(60, 240, 236, 26); poly([[8, 240], [12, 220], [38, 218], [44, 240]], '#6d4632'); oval(26, 219, 14, 4, CUT); act({ s, now, B, p }); return; }
        const u = B.p.fall ? ramp(s, 1.2, 4) ** 2 : 0; if (!B.p.men && !B.p.fall) cedar(64, 238, 1.05); cedar(200, 238 + 8 * u, 1.22, 1.5 * u); if (u > 0) { box(-1600, 245, 3600, 900, '#7f8a5a'); poly([[186, 246], [190, 226], [212, 224], [216, 246]], '#6d4632'); oval(201, 225, 11, 3.4, CUT); } if (u > 0.96) for (let n = 0; n < 6; n++) { const w = cl((s - 4) / 2.4); oval(230 + n * 36 + w * 20, 232 - w * 14, 20 + w * 26, 9 + w * 12, `rgba(214,200,160,${0.5 * (1 - w)})`); }
        if (B.p.men) { const go = B.p.fall ? 0 : 1; if (go) { mite(152, 244, 1.5, '#c98a5a', hit(now, 0)); put(252, 244, 1, () => mite(0, 0, 1.5, '#3f7f8f', hit(now, 1.3)), 0, -1); poly([[186, 226], [198, 219], [186, 214]], CUT); } else for (const [x, w, d] of [[lerp(150, 92, ramp(s, 0, 2)), 'tyrian2', 0], [lerp(120, 54, ramp(s, 0, 2)), 'tyrian', 1]]) person(w, x, 246, { face: s < 1.8 ? -1 : 1, step: s < 1.9 ? now * 7 + d : null, h1: s > 1.9 ? [16, -82] : undefined, nod: s > 1.9 ? -0.2 : 0 }); }
      });
    },
    wall(q) { const v = cam(q.p, q.now), { now } = q; G.front(v, now, { time: 'day' }); lens(v, 1, () => { box(236, 96, 1500, 146, '#d9c197'); for (let r = 0; r < 6; r++) for (let n = 0; n < 20; n++) if (RN[r * 9 + n + 60] > 0.4) box(240 + n * 54 + (r % 2) * 22, 100 + r * 24, 46, 19, '#cbb084', 3); box(230, 88, 1510, 10, '#efddb6', 1); put(252, 212, 1, () => { limb([[-12, 0], [10, 0]], '#8a7250', 2); for (let n = 0; n < 7; n++) { const u = -14 + n * 4.6, w = Math.sin(now * 1.4 + n) * 1.4; limb([[0, 0], [u * 0.5, -9], [u + w, -21 + Math.abs(n - 3) * 2.4]], '#5f8a4a', 1.8); oval(u + w, -22 + Math.abs(n - 3) * 2.4, 2.4, 3.4, '#8a6fc0'); oval(u * 0.6, -11, 2.6, 1.7, '#79a45c', 0.4); } }); act(q); }); },
    beasts(q) {
      const v = cam(q.p, q.now), { now } = q; G.hills(v, now, { time: 'day', village: 1 });
      lens(v, 1, () => { box(290, 238, 1000, 700, '#5f9ab0'); for (let n = 0; n < 9; n++) limb([[304 + n * 22, 246 + (n % 3) * 6], [316 + n * 22, 246 + (n % 3) * 6]], 'rgba(235,246,246,.7)', 1.6); const u = cyc(now * 0.3); if (u < 0.55) { const a = u / 0.55; put(320 + a * 40, 244 - Math.sin(a * Math.PI) * 44, 1.1, () => { oval(0, 0, 11, 4.6, '#cfdde0'); poly([[-9, 0], [-17, -6], [-17, 6]], '#a9bcc2'); oval(7, -1, 1.2, 1.2, '#2a3a44'); }, lerp(-0.9, 0.9, a)); }
        for (let n = 0; n < 5; n++) { const x = 216 + n * 26 + Math.sin(now * 0.4 + n) * 14, y = 74 + (n % 3) * 17, f = Math.sin(now * 7 + n) * 7; limb([[x - 11, y - f], [x, y], [x + 11, y - f]], '#5a4a50', 3); }
        S.donkey(52, 244, 1, now, {}); S.sheep(92, 248, 0.9, now, '#f2ead9', -1); act(q); });
    },
    room(q) {
      const v = cam(q.p, q.now), { now } = q; G.chamber(v, now, { time: 'dusk', bed: 0, lamp: 1 });
      lens(v, 1, () => { G.outlook(K.g, 60, 64, 64, 68, 'dusk', () => { oval(76, 82, 7, 7, '#ffd9a0'); box(60, 116, 64, 20, '#8a6a5a'); const w = Math.sin(now * 3.2) * 3; poly([[66, 128], [72, 100], [94, 86], [114 + w * 0.4, 99], [121 + w, 128]], '#e9dcc0'); poly([[94, 86], [114 + w * 0.4, 99], [121 + w, 128], [102, 128]], '#c9b48c'); poly([[88, 128], [90, 104], [101, 104], [103 + w, 128]], '#f2b860'); limb([[94, 86], [94, 78]], '#6d3f27', 2); limb([[72, 100], [62, 128]], '#a8683f', 1); });
        [[312, 236, 10, 62, -0.1], [326, 237, 9, 50, -0.16], [336, 237, 12, 40, -0.24]].forEach(([x, y, w, h, r]) => put(x, y, 1, () => { box(-w / 2, -h, w, h, '#a8683f', 1); box(-w / 2, -h, 3, h, '#c98a5a', 1); }, -r)); box(278, 230, 34, 8, '#b8764a', 1); box(284, 223, 24, 7, '#9a5c38', 1); act(q); });
    },
    tyre(q) {
      const v = cam(q.p, q.now), { now } = q; S.sky('day', v, now, { sun: [80, 40, 15], hills: null });
      lens(v, 0.6, () => { for (let k = 0; k < 4; k++) S.sea(k, now, { base: 172 }); S.ship(96, 186, 0.42, { now }); S.ship(286, 196, 0.5, { now: now + 2 }); });
      lens(v, 1, () => { box(-1600, 206, 3600, 32, '#c98f6a'); box(-1600, 200, 3600, 8, '#efddb6', 1); box(-1600, 236, 3600, 1100, '#c9a57c'); limb([[-1600, 237], [2000, 237]], '#9a7650', 3); for (let n = -9; n < 14; n++) limb([[n * 70, 239], [(n * 70 - 200) * 1.8 + 200, 360]], '#b08d64', 1.4); box(-1600, -900, 3600, 922, '#5c2a3e'); box(-1600, 22, 3600, 8, GOLD); for (let n = -20; n < 34; n++) poly([[n * 26, 30], [n * 26 + 8, 38], [n * 26 + 16, 30]], '#a83f5f');
        for (const x of [-170, 34, 366, 560]) G.column(x, 238, 210, 17, (c) => c); box(236, 230, 150, 10, '#e6d6b4', 1); const x = 292; box(x + 13, 116, 12, 114, '#8f5634', 3); box(x - 20, 202, 42, 28, '#8f5634', 2); box(x - 22, 196, 46, 7, '#3f8f9a', 3); oval(x + 19, 112, 9, 9, GOLD); act(q); });
    },
    /** 木头从山上滑下来，下到海里，扎成筏 */
    shore({ s, now, p }) {
      const v = cam(p, now); coast(v, now);
      lens(v, 1, () => { for (let k = 0; k < 5; k++) S.sea(k, now, { base: 186 }); poly([[1900, 1000], [1900, -40], [420, 40], [330, 104], [252, 178], [208, 232], [170, 330], [120, 1000]], '#a89a68'); poly([[1900, 1000], [1900, 60], [430, 120], [330, 190], [262, 250], [220, 340], [200, 1000]], '#93885a'); limb([[430, 66], [330, 138], [246, 214]], '#d0bd86', 15); for (const [x, y, k] of [[404, 50, 0.4], [446, 48, 0.5], [366, 80, 0.32]]) cedar(x, y, k);
        for (let n = 0; n < 3; n++) { const u = cyc(now * 0.07 + n / 3), x = lerp(436, 226, u), y = lerp(62, 222, u); put(x, y, 0.9, () => log(-34, 5, 68, 11), -0.64); mite(x + 34, y - 10, 0.8, n % 2 ? '#c98a5a' : '#3f7f8f', 0.6 + 0.3 * Math.sin(now * 4 + n), 0); }
        raft(92, 238, 0.9, now); mite(196, 238, 1, '#c98a5a', 0.7, 0); mite(182, 244, 1, '#3f7f8f', 0.5 + 0.2 * Math.sin(now * 3), 0); });
    },
    /** 海上：船拖着木筏往南（左）去；grain 时近处的船载着麦子和油往北（右） */
    sea({ s, now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [330, 44, 15], hills: null }); lens(v, 0.4, () => { S.ridge(178, 22, '#a9b596', 0.013, 1); });
      lens(v, 1, () => { S.sea(0, now, { base: 176 }); S.sea(1, now, { base: 176 }); const d = Math.sin(now * 0.3) * 6 - s * 3 - (p.grain > 0.5 ? 70 : 0); const far = p.grain > 0.5 ? -34 : 0, k = p.grain > 0.5 ? 0.62 : 0.86, bx = p.grain > 0.5 ? 60 : 88; put(bx + d, 212 + far * 0.4, k, () => S.ship(0, 0, 0.9, { now, sail: 1 }), 0, -1); limb([[bx + 80 * k + d, 206 + far * 0.4], [bx + 146 * k + d, 212 + far * 0.4]], '#e6d6a8', 2); raft(bx + 206 * k + d, 212 + far * 0.4, k, now); raft(bx + 356 * k + d, 214 + far * 0.4, k, now + 1, 0); S.sea(2, now, { base: 192 });
        if (p.grain > 0.5) { put(320 + s * 4 + Math.sin(now * 0.4) * 5, 254, 0.94, () => S.ship(0, 0, 1, { now, sail: 1, deck: () => { for (let n = 0; n < 6; n++) sack(-62 + n * 17, -3 - (n % 2) * 3, 1); for (let n = 0; n < 4; n++) S.jar(44 + n * 11, 0, 0.7, '#c2713f'); person('tyrian', 14, -2, { k: 0.72, h1: [22, -56] }); } })); } S.sea(3, now, { base: 208 }); S.sea(4, now, { base: 214 }); });
    },
    street(q) { const v = cam(q.p, q.now); G.street(v, q.now, { time: q.B.p.dawn ? 'dawn' : 'day' }); lens(v, 1, () => act(q)); },
    /** 一批去，一批回：两条小人的队伍 */
    march({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 }); lens(v, 0.4, () => { poly([[20, 180], [90, 96], [150, 60], [206, 92], [300, 180]], 'rgba(142,166,186,.75)'); poly([[116, 80], [150, 60], [184, 80], [160, 76], [148, 88], [134, 76]], '#f4f4ee'); });
      lens(v, 1, () => { for (const [y, k, dir, m] of [[226, 0.85, -1, 24], [252, 1.25, 1, 32]]) { limb([[-1500, y], [1900, y]], '#d6c48c', 15 * k); for (let n = -16; n < 40; n++) { const x = n * m + cyc(now * 0.35) * m * dir, i = ((n - (dir > 0 ? Math.floor(now * 0.35) : -Math.floor(now * 0.35))) % 7 + 7) % 7, w = Math.sin(now * 6 + n) * 4 * k; limb([[x, y - 13 * k], [x + w, y]], '#8f5c3c', 3 * k); limb([[x, y - 13 * k], [x - w, y]], '#7a4d33', 3 * k); limb([[x, y - 13 * k], [x, y - 25 * k]], ['#a08a6e', '#5a8a94', '#c9b48a', '#a86a7a', '#8a9a8f', '#b8863f', '#7a6f9a'][i], 7 * k); oval(x, y - 32 * k, 4.2 * k, 4.6 * k, i % 3 ? '#33221c' : '#e0d2b0'); if (dir < 0) { limb([[x - 6 * k, y - 26 * k], [x + 8 * k, y - 30 * k]], '#8a6a4a', 5 * k); } } } S.dust(258, now, 0.16); });
    },
    /** 扛东西的人：两人抬一根木头，坡上还有 */
    haul({ now, p }) {
      const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 });
      lens(v, 1, () => { for (let n = 0; n < 5; n++) { const x = cyc((now * 9 + n * 90) / 450) * 450 - 60; mite(x, 222, 0.8, '#a08a6e', 0.8, 0); box(x - 8, 184, 18, 12, '#e6d6b4', 1); } for (let n = 0; n < 3; n++) { const x = cyc((now * 22 + n * 230) / 690) * 690 - 170; log(x - 34, 176, 176, 16); ['man2', 'servant'].forEach((w, i) => person(w, x + i * 104, 246, { step: now * 5 + i + n, h1: [14, -74], h2: [-12, -76] })); } person('kguard', 352, 226, { k: 0.86, face: -1 }); });
    },
    /** 采石场：一层层切开的白石山；近处石匠凿自己那一块 */
    quarry(q) {
      const { s, now, p, B } = q, v = cam(p, now), r = B.p.rest ?? 0; S.sky('day', v, now, { sun: [60, 30, 14], hills: ['#a9b596', '#97a884'], y: 170 });
      lens(v, 0.7, () => { [[60, 300, '#cdbb92'], [100, 230, '#d9c8a0'], [140, 150, '#e3d4ae'], [178, 90, '#d6c49a']].forEach(([y, x0, c], n) => { box(x0 - 700 * (n % 2 ? 1 : 0) - (n === 3 ? 900 : 0), y, 3000, 800, c); }); for (let r2 = 0; r2 < 4; r2++) for (let n = 0; n < 16; n++) { const y = [60, 100, 140, 178][r2], x = [300, -400, 150, -300][r2] + n * 44; box(x + 3, y + 6, 36, 15, r2 % 2 ? '#c7b58a' : '#efe3c4', 1); limb([[x, y + 2], [x, y + 34]], '#a8946a', 1.6); } for (let n = 0; n < 15; n++) { const r2 = n % 4, y = [60, 100, 140, 178][r2], x = [320, -20, 170, 10][r2] + Math.floor(n / 4) * 68 + RN[n] * 20; mite(x, y, 0.72, ['#a08a6e', '#5a8a94', '#c98a5a', '#8a9a8f'][n % 4], hit(now, n)); } });
      lens(v, 1, () => {
        box(-1600, 236, 3600, 1000, '#d0bd90'); for (let n = 0; n < 50; n++) poly([[-300 + RN[n] * 1000, 242 + RN[n + 60] * 40], [-294 + RN[n] * 1000, 238 + RN[n + 60] * 40], [-289 + RN[n] * 1000, 242 + RN[n + 60] * 40]], '#efe3c4');
        if (B.p.mix) { stone(-10, 214, 66, 34); stone(150, 212, 70, 36); stone(158, 177, 62, 34, '#dcc9a2'); for (let n = 0; n < 5; n++) log(346 + (n % 2) * 8, 248 - n * 12, 130, 12, n % 2 ? LOG : '#b8764a'); act(q); return; }
        for (const [x, n] of [[-60, 3], [30, 5], [372, 7], [450, 9]]) { stone(x + 14, 220, 40, 24, '#dcc9a2'); mite(x, 246, 1.5, ['#a08a6e', '#5a8a94', '#8a9a8f', '#c98a5a'][n % 4], hit(now, n)); }
        stone(206, 206, 92, 40); const w = hit(now, 2);
        if (r === 0) { person('mason', 180, 246, { lean: 0.3, nod: 0.1, h1: [lerp(33, 24, w), lerp(-50, -76, w)], h2: [32, -40] }); const hx = 180 + lerp(33, 24, w), hy = 246 + lerp(-50, -76, w); limb([[212, 206], [212, 194]], '#6a6f78', 3); limb([[hx, hy], [hx + 9, hy - 5]], '#6b4530', 3); box(hx + 5, hy - 12, 9, 14, '#6a6f78', 1.5); if (w < 0.15) for (let n = 0; n < 4; n++) limb([[216, 202], [222 + n * 5, 194 - n * 3]], '#fbf3de', 1.6); } else if (r === 1) { person('mason', 176, 246, { nod: 0.24, h1: [28, -46], h2: [8, -40] }); limb([[205, 200], [214, 188]], '#6b4530', 3); box(209, 180, 14, 8, '#6a6f78', 1.5); } else { const x = Math.sin(now * 1.1) * 13; person('mason', 192 + x * 0.3, 246, { lean: 0.5, nod: 0.3, h1: [44 + x * 0.7, -47], h2: [10, -34] }); }
      });
    },
    road({ s, now, p, B }) {
      const v = cam(p, now), x = 160 + Math.sin(now * 0.2) * 4; G.hills(v, now, { time: 'day', village: 0 }); if (B.p.far) lens(v, 0.55, () => { poly([[250, 190], [290, 150], [430, 144], [500, 190]], '#a89468'); for (let n = 0; n < 18; n++) G.block(276 + (n % 9) * 23, 138 + Math.floor(n / 9) * 18, 0.6, { c: ['#e0caa0', '#d3b98a'][n % 2] }); box(262, 158, 222, 26, '#dcc59a'); G.merlons(262, 484, 158, 0.6, '#dcc59a'); });
      lens(v, 1, () => { limb([[-1500, 246], [1900, 246]], '#d6c48c', 18); for (let n = -8; n < 14; n++) S.rock(n * 74 - cyc(now * 0.28) * 74, 262, 0.3); ox(x + 118, 246, 1.1, now); ox(x + 108, 250, 1.12, now + 1, 1, '#c08a5a'); limb([[x + 30, 224], [x + 104, 216]], '#6b4530', 4); limb([[x + 104, 206], [x + 112, 218]], '#6b4530', 5); box(x - 46, 216, 92, 8, '#7a5236', 2); stone(x - 38, 178, 74, 38); for (const u of [-28, 26]) { oval(x + u, 232, 16, 16, '#5a3d2c'); oval(x + u, 232, 12, 12, '#a87c50'); for (let n = 0; n < 2; n++) { const a = now * 1.6 + n * 1.57; limb([[x + u - Math.cos(a) * 12, 232 - Math.sin(a) * 12], [x + u + Math.cos(a) * 12, 232 + Math.sin(a) * 12]], '#5a3d2c', 3); } } person('mason', x - 78, 248, { step: now * 4, h1: B.p.far ? [16, -84] : [38, -58], nod: B.p.far ? -0.1 : 0.05 }); person('servant', x + 190, 250, { step: now * 4 + 1, h1: [-14, -44] }); S.dust(254, now, 0.12); });
    },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
