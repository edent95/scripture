// 《撒母耳记下》第 12 章，「讲成故事」的写法：王替一只小羊羔判了案，判的是他自己；他在地上求了七天，孩子死了，他起来吃饭。
// 上帝不画，拿单只是一个讲故事的人；孩子只画门帘后面的一盏灯。拿单讲的事放进另外的布景：一面山坡、一间小屋、一只碗。
// 布景用 david-stage.js（宝座厅、卧房、王宫门口、城门口）。镜头：p 里的 cx、cy、z。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { DAVID_FOLK, HALL, davidStage } from './david-stage.js';

const MORE = { absalom: { ...FOLK.absalom, crown: 0 }, rich: { ...FOLK.elder, hair: '#3a2a22', beard: '#3a2a22', cloth: '#7a3f6a', top: '#7a3f6a', shade: '#5c2e50', sash: '#f0b451', wrap: '#e0a040', band: '#7a3f6a', edge: '#f4cf7d' }, poor: { ...FOLK.brother, cloth: '#a08a66', top: '#a08a66', shade: '#7f6b4c', sash: '#6b5036' }, guest: { ...FOLK.man2 }, girl: { ...FOLK.child, cloth: '#c98a7a', top: '#c98a7a', shade: '#a56c5f' }, prince: { ...FOLK.daniel, cloth: '#7f9f5a', top: '#7f9f5a', shade: '#617f42' }, prince2: { ...FOLK.brother2, cloth: '#a8624f', top: '#a8624f', shade: '#844a3b' } }, S_LOOK = { ...FOLK, ...DAVID_FOLK, ...MORE };
const HALLP = { cx: 200, cy: 150, z: 1, x: 200, up: 0, h: 0, nod: 0, talk: 0, point: 0, beam: 0 };
const SICK = { cx: 200, cy: 160, z: 1, ex: 60, help: 0, up: 0, lamp: 1 };
const MEAL = { cx: 210, cy: 150, z: 1, bread: 1, talk: 0, ask: 0 };
const PAIR = { cx: 240, cy: 150, z: 1, dx: 130, near: 0 };
const START = {
  come: { cx: 210, cy: 150, z: 0.9, x: 40, open: 0.8 }, hallA: { ...HALLP, x: -40 }, two: { cx: 200, cy: 140, z: 0.8 }, flock: { cx: 200, cy: 140, z: 1 }, poorOut: { cx: 200, cy: 150, z: 0.9 },
  meal0: { cx: 200, cy: 170, z: 1.1 }, sleep: { cx: 200, cy: 170, z: 1.2 }, boy: { cx: 200, cy: 150, z: 0.9 }, guest: { cx: 200, cy: 150, z: 0.95, x: 60 }, take: { cx: 240, cy: 150, z: 1, x: 236 }, bowl: { cx: 200, cy: 160, z: 1 },
  hallB: HALLP, hallC: { ...HALLP, up: 1, h: 1 }, hallC2: { ...HALLP, up: 1, h: 0.75 }, anoint: { cx: 200, cy: 150, z: 1 }, throne: { ...HALLP, z: 1.2 }, hallD: { ...HALLP, up: 1, h: 0.5 }, fallen: { cx: 130, cy: 180, z: 1.2 }, seal: { cx: 200, cy: 138, z: 1 }, hallE: { ...HALLP, up: 1, h: 0.2 },
  sword: { cx: 210, cy: 150, z: 1, open: 0.5 }, roof: { cx: 200, cy: 150, z: 1.1 }, hallF: { ...HALLP, up: 1, nod: 0.3, talk: 0.6 },
  guards: { ...HALLP, up: 1, h: 0.3, cx: 120 }, leave: { ...HALLP, x: 200 }, ill: { ...SICK, cx: 260, z: 1.2 },
  lie1: { ...SICK, ex: -60 }, food: { ...SICK, ex: -60 }, dawn: { ...SICK, cx: 260 }, lie2: SICK, lie3: { ...SICK, z: 1.4 },
  whisper: { ...SICK, lamp: 0.25 }, temple: { cx: 200, cy: 150, z: 0.9 }, eat: { ...MEAL }, talk: MEAL, memory: SICK, eatB: { ...MEAL, bread: 0 },
  comfort: PAIR, born: PAIR, name: { ...PAIR, dx: 40 },
  siege: { cx: 200, cy: 140, z: 0.8 }, news: { ...HALLP, x: -40 }, goes: { cx: 140, cy: 150, z: 0.9 }, crown: { cx: 200, cy: 130, z: 1, on: 0 }, tools: { cx: 200, cy: 150, z: 1 }, back: { cx: 170, cy: 150, z: 0.9, x: 40 }, sons: { cx: 220, cy: 150, z: 0.9, x: 20, open: 1 }, sonsB: { cx: 220, cy: 150, z: 1, x: 96, open: 1 },
};
export const BEATS = chain(START, [
  ['有个人走进了王宫', 'come', 6, { cx: 200, cy: 154, z: 1.2, x: 176 }],
  ['大卫坐在殿上', 'hallA', 7, { cx: 200, cy: 150, z: 1.05, x: 190 }],
  ['一个富有，一个贫穷', 'two', 7, { cx: 212, cy: 150, z: 1.05 }],
  ['富人有许许多多', 'flock', 7, { cx: 210, cy: 140, z: 0.72 }],
  ['只有一只小母羊羔', 'poorOut', 7, { cx: 232, cy: 176, z: 1.8 }],
  ['它把头伸到他碗里', 'meal0', 8, { cx: 214, cy: 196, z: 1.95 }],
  ['睡在他怀里', 'sleep', 8, { cx: 194, cy: 192, z: 2.1 }],
  ['他小时候放过羊', 'boy', 7, { cx: 206, cy: 168, z: 1.6 }],
  ['富人家里来了个过路的客人', 'guest', 7, { cx: 216, cy: 154, z: 1.2, x: 150 }],
  ['却把那个穷人的羊羔取了去', 'take', 8, { cx: 200, cy: 166, z: 1.3, x: 96 }],
  ['那只碗还放在地上', 'bowl', 7, { cx: 210, cy: 214, z: 2.6 }],
  ['大卫站了起来', 'hallB', 5, { cx: 270, cy: 142, z: 1.5, up: 1 }],
  ['做这事的人是该死的人', 'hallB', 6, { cx: 288, cy: 138, z: 2.0, h: 1 }],
  ['赔还四倍', 'hallB', 7, { cx: 252, cy: 144, z: 1.4, h: 0.75 }],
  ['等着拿单说出那个人', 'hallB', 5, { cx: 180, cy: 138, z: 0.84 }],
  ['拿单看着他', 'hallB', 5, { cx: 212, cy: 158, z: 2.3 }],
  ['你就是那个人', 'hallC', 6, { cx: 246, cy: 146, z: 1.6, point: 1 }],
  ['大卫的手还举在半空', 'hallC', 5, { cx: 296, cy: 130, z: 2.3, point: 1 }],
  ['我膏立你作以色列的王', 'anoint', 8, { cx: 204, cy: 156, z: 1.6 }],
  ['都交给了他', 'hallC2', 7, { cx: 286, cy: 146, z: 1.35 }],
  ['你为什么藐视耶和华的话', 'hallD', 6, { cx: 226, cy: 150, z: 1.55, talk: 1 }],
  ['是死了的那个人', 'fallen', 8, { cx: 118, cy: 206, z: 2.0 }],
  ['那封信是封了口的', 'seal', 6, { cx: 200, cy: 140, z: 1.4 }],
  ['你是用亚扪人的刀杀了他', 'hallE', 7, { cx: 292, cy: 138, z: 2.0, h: 0.1, nod: 0.2 }],
  ['刀剑必永远不离开', 'sword', 7, { cx: 214, cy: 176, z: 1.7 }],
  ['我要从你自己的家里兴起灾祸', 'roof', 7, { cx: 200, cy: 150, z: 0.85 }],
  ['窗外的日光', 'hallF', 7, { cx: 268, cy: 178, z: 1.6, beam: 1 }],
  ['卫兵就站在门边', 'guards', 6, { cx: -40, cy: 152, z: 1.35 }],
  ['大卫的手放了下来', 'guards', 7, { cx: 286, cy: 146, z: 1.95, h: 0, nod: 0.4 }],
  ['耶和华也已经把你的罪移走了', 'guards', 6, { cx: 244, cy: 150, z: 1.4, talk: 0.7, nod: 0.35 }],
  ['判那个人该死的', 'guards', 6, { cx: 296, cy: 134, z: 2.4, talk: 0, nod: -0.12 }],
  ['拿单还没有说完', 'guards', 7, { cx: 208, cy: 156, z: 2.1, talk: 0.4 }],
  ['拿单说完，回家去了', 'leave', 6, { cx: 160, cy: 140, z: 0.85, x: -140, nod: 0.4 }],
  ['孩子病了，病得很重', 'ill', 8, { cx: 316, cy: 156, z: 1.8 }],
  ['他进到屋里，躺在地上', 'lie1', 7, { cx: 190, cy: 180, z: 1.45, ex: -60 }],
  ['伸手要扶他', 'lie1', 7, { cx: 150, cy: 168, z: 1.45, ex: 66, help: 1 }],
  ['他们把饭端到他身边', 'food', 7, { cx: 200, cy: 196, z: 1.75 }],
  ['孩子那边的灯一直点着', 'dawn', 7, { cx: 330, cy: 160, z: 1.9 }],
  ['他还是躺在那里求', 'lie3', 7, { cx: 220, cy: 140, z: 0.82 }],
  ['到了第七天', 'whisper', 8, { cx: 330, cy: 160, z: 1.6, lamp: 0 }],
  ['没有人敢去告诉大卫', 'whisper', 6, { cx: 280, cy: 160, z: 1.5 }],
  ['大卫在地上看着他们', 'whisper', 6, { cx: 170, cy: 198, z: 2.1, up: 0.4 }],
  ['「孩子死了吗', 'whisper', 5, { cx: 220, cy: 180, z: 1.45, up: 0.4 }],
  ['大卫从地上起来了', 'whisper', 7, { cx: 200, cy: 156, z: 1.2, up: 1 }],
  ['到敬拜耶和华的帐篷里', 'temple', 9, { cx: 210, cy: 160, z: 1.35 }],
  ['然后他回到家里', 'eat', 6, { cx: 224, cy: 166, z: 1.5, bread: 1 }],
  ['臣仆们看不懂了', 'talk', 6, { cx: 130, cy: 156, z: 1.4, ask: 1 }],
  ['大卫把手里的饼放下', 'talk', 5, { cx: 262, cy: 178, z: 2.2, bread: 0, ask: 0 }],
  ['也许耶和华会恩待我', 'talk', 8, { cx: 250, cy: 160, z: 1.6, talk: 1 }],
  ['他在地上躺了七天', 'memory', 7, { cx: 230, cy: 176, z: 1.2 }],
  ['我能叫他再回来吗', 'eatB', 7, { cx: 262, cy: 158, z: 1.9, talk: 1 }],
  ['他却不会回到我这里来', 'eatB', 8, { cx: 274, cy: 160, z: 2.3, talk: 0 }],
  ['大卫到她那里去', 'comfort', 8, { cx: 246, cy: 160, z: 1.6, dx: 214, near: 1 }],
  ['给他起名叫所罗门', 'born', 8, { cx: 220, cy: 170, z: 1.5, dx: 160 }],
  ['拿单又来了', 'name', 7, { cx: 190, cy: 158, z: 1.25, dx: 116 }],
  ['约押打下了城里取水的地方', 'siege', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['攻取这城，免得我', 'news', 7, { cx: 240, cy: 152, z: 1.3, x: 212, talk: 1 }],
  ['这一次，王自己去了', 'goes', 7, { cx: 130, cy: 158, z: 1.2 }],
  ['戴到了大卫头上', 'crown', 8, { cx: 200, cy: 124, z: 1.35, on: 1 }],
  ['放在锯子、铁耙', 'tools', 8, { cx: 222, cy: 168, z: 1.22 }],
  ['他从城门底下骑过去', 'back', 7, { cx: 190, cy: 154, z: 1.1, x: 176 }],
  ['他的儿子们出来迎接他', 'sons', 7, { cx: 200, cy: 158, z: 1.3, x: 96 }],
  ['刀剑不会离开这个家', 'sonsB', 9, { cx: 190, cy: 160, z: 1.0 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...DAVID_FOLK, ...MORE }), D = davidStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, oil, cam, flat, sky, blaze, soldier } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5, moving = (a, b) => Math.abs(a - b) > 2.5, mod = (x) => ((x % 1) + 1) % 1;
  /** 走到哪就朝哪；到了就照 o 站着 */
  const go = (who, x, tx, y, now, o = {}, pace = 6) => { const w = moving(x, tx); person(who, x, y, { breath: w ? 0 : br(now, x), ...o, face: w ? (tx > x ? 1 : -1) : o.face ?? 1, step: w ? now * pace : null }); };
  /** 王坐在宝座上：h 手抬多少，nod 低头 */
  const seated = (now, { h = 0, nod = 0, lean = 0.04, h2 } = {}) => person('davidking', HALL.seat, HALL.dais, { sit: 1, seat: HALL.sitH, face: -1, breath: br(now), nod, lean, h1: h > 0.02 ? [lerp(17, 34, h), lerp(-43, -66 - Math.sin(now * 2) * 2, h)] : null, h2 });
  /** 背对着我们的大卫，脚底 (x, y)。lean 1 时两手扶在矮墙上 */
  const back = (x, y, k, now, { lean = 1, t = (c) => c } = {}) => put(x, y, k, () => { const b = br(now), c = FOLK.davidking, C = t(c.cloth), E = t('#e8b95a');
    poly([[-12, -80 - b], [12, -80 - b], [13, -46], [18, -4], [-18, -4], [-13, -46]], C); limb([[-11, -78 - b], [11, -78 - b]], C, 8); for (const [a, w] of [[-6, -9], [1, 2], [7, 11]]) limb([[a, -42], [w, -7]], t(c.shade), 2.6); limb([[-17, -5], [17, -5]], E, 2.4);
    for (const e of [-1, 1]) { const q = [[e * 13, -77 - b], [e * lerp(17, 21, lean), -59], [e * lerp(15, 24, lean), lerp(-41, -47, lean)]]; limb(q, C, 9); oval(q[2][0], q[2][1], 4, 4, t(c.skin)); }
    limb([[-12, -48], [12, -48]], t(c.sash), 6); poly([[2, -46], [9, -46], [12, -22], [6, -22]], t(c.sash));
    limb([[0, -80 - b], [0, -92 - b]], t(c.skin), 8); oval(0, -97 - b, 10.6, 11.6, t(c.hair)); poly([[-11, -100 - b], [-12.6, -86 - b], [-9, -76 - b], [-4, -79 - b], [0, -74 - b], [4, -79 - b], [9, -76 - b], [12.6, -86 - b], [11, -100 - b]], t(c.hair)); for (const u of [-6, 0, 6]) { g.beginPath(); g.moveTo(u * 0.5, -104 - b); g.quadraticCurveTo(u * 1.3, -94 - b, u, -80 - b); g.strokeStyle = t('#643827'); g.lineWidth = 1; g.stroke(); } poly([[-10.6, -101 - b], [-10.2, -106 - b], [10.2, -106 - b], [10.6, -101 - b]], E); poly([[-4, -105 - b], [0, -112 - b], [4, -105 - b]], E); });
  /** 躺在地上的人，头在右（face -1 时在左）。(x, y) 是身子正中的地面；cover 盖着外衣 */
  const lie = (who, x, y, now, { k = 1, face = 1, cover, t = (c) => c } = {}) => put(x, y, k, () => { const c = S_LOOK[who], b = Math.sin(now * 1.1 + x) * 0.7; oval(0, 1, 60, 4, 'rgba(20,16,30,.25)');
    limb([[-52, -4], [-30, -7]], t(c.skin), 6); poly([[-42, -1], [-40, -12], [-8, -18 - b], [22, -18 - b], [29, -8], [26, -1]], t(c.cloth)); limb([[-40, -6], [-8, -10], [22, -11 - b]], t(c.cloth), 11); poly([[-42, -1], [-20, -6], [24, -5], [26, -1]], t(c.shade)); limb([[-4, -16 - b], [-2, -3]], t(c.sash), 5);
    limb([[22, -8], [38, -3], [54, -3]], t(c.top ?? c.cloth), 7); oval(56, -3, 4, 3.4, t(c.skin)); oval(38, -13, 11.4, 10.4, t(c.hair)); oval(41, -11, 8.6, 8.6, t(c.skin)); if (c.beard) poly([[36, -6], [48, -8], [47, 0], [38, 0]], t(c.beard === 1 ? '#efe9dd' : c.beard)); poly([[30, -15], [36, -24], [47, -20], [40, -15], [36, -8]], t(c.hair));
    if (cover) { poly([[-46, 0], [-44, -13], [-10, -21 - b], [20, -21 - b], [31, -10], [29, 0]], t(cover)); limb([[-43, -11], [-10, -19 - b], [19, -19 - b]], 'rgba(255,240,210,.16)', 2.4); } }, 0, face);
  /** 卷着的信，中点 (x, y)；seal 封没封 */
  const scroll = (x, y, k, rot = 0, seal = 1) => put(x, y, k, () => { limb([[-13, 0], [13, 0]], '#e9d6a8', 8); limb([[-13, -2.4], [13, -2.4]], '#fbf0cf', 1.6); oval(13.6, 0, 2.6, 4.2, '#c7ab74'); limb([[0, -4], [0, 4]], '#7a4a2c', 1.6); if (seal) oval(0, 0.6, 3.4, 3.4, '#a83a34'); }, rot);
  /** 展开的信：只有看不出是什么的细横线。n 写了几行 */
  const sheet = (x, y, k, n = 7, rot = 0) => put(x, y, k, () => { box(-18, -22, 36, 44, '#efdfb4', 1); limb([[-19, -22], [19, -22]], '#d4b980', 4); limb([[-19, 22], [19, 22]], '#d4b980', 4); for (let q = 0; q < 7; q++) { const u = cl(n - q); if (u > 0) for (let m = 0; m < 5; m++) if ((m + 0.5) / 5 <= u) limb([[13 - m * 6, -15 + q * 5], [13 - m * 6 - 3 - RN[q * 5 + m] * 1.4, -15 + q * 5]], '#5a3d2c', 1.1); } }, rot);
  const spear = (x, y, len, rot = 0) => put(x, y, 1, () => { limb([[-len / 2, 0], [len / 2, 0]], '#7a5030', 3); poly([[len / 2 - 2, -4], [len / 2 + 15, 0], [len / 2 - 2, 4]], '#d5dadb'); }, rot);
  /** 圆盾，正面 */
  const shield = (x, y, r, c = '#8c3a34', squash = 1) => { oval(x, y, r, r * squash, '#5d3d2c'); oval(x, y, r * 0.88, r * 0.88 * squash, c); oval(x, y, r * 0.3, r * 0.3 * squash, '#c9a04a'); for (let n = 0; n < 8; n++) oval(x + Math.cos(n * 0.785) * r * 0.68, y + Math.sin(n * 0.785) * r * 0.68 * squash, r * 0.06, r * 0.06, '#c9a04a'); };
  const RAB = { c: '#c09277', d: '#a07560', inside: 0 };
  const dim = (hex, k) => (hex[0] === '#' ? `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).join(',')})` : hex);
  /** 宝座厅：拿单在左，大卫坐着或站在台上；门边两个卫兵 */
  const court = (who, o = {}) => ({ now, p, B }) => { const v = cam(p, now); D.hall(v, now, { time: 'day' }); lens(v, 1, () => {
    if (p.beam > 0.02) fade(p.beam, () => { poly([[166, 60], [206, 60], [336, 214], [268, 214]], 'rgba(255,240,180,.3)'); poly([[268, 214], [336, 214], [350, 240], [262, 240]], 'rgba(255,240,180,.55)'); });
    for (const x of [-114, -14]) { person('guard', x, 240, { face: 1, breath: br(now, x), h1: [14, -58] }); spear(x + 15, 178, 116, -1.57); }
    const u = p.up; person('davidking', lerp(HALL.seat, 300, u), HALL.dais, { sit: 1 - u, seat: HALL.sitH, face: -1, breath: br(now), nod: p.nod, lean: 0.04 + 0.1 * p.h, h1: p.h > 0.02 ? [lerp(lerp(17, 7, u), 30, p.h), lerp(-42, -86 - Math.sin(now * 3) * 2 * p.h, p.h)] : null });
    if (who) { const q = Math.max(p.talk * 0.8, p.point); go(who, p.x, B.p.x, 242, now, { face: 1, nod: o.bow ? 0.24 : -0.03, lean: o.bow ? 0.14 : 0, h1: q > 0.02 ? [lerp(7, p.point > 0.02 ? 36 : 28, q), lerp(-42, p.point > 0.02 ? -78 : -58 - Math.sin(now * 2) * 3, q)] : null }, 5); if (who === 'nathan') { const w = moving(p.x, B.p.x), f = w && B.p.x < p.x ? -1 : 1; S.staff(p.x - 13 * f, 243, 86); } } }); };
  /** 王宫门口 */
  const palace = (time, draw) => (o) => { const v = cam(o.p, o.now); D.front(v, o.now, { time, open: o.p.open ?? 0 }); lens(v, 1, () => draw(o, v)); };
  const cow = (x, y, k, c, now) => put(x, y, k, () => { for (const u of [-20, -14, 14, 20]) limb([[u, -18], [u, -1]], dim(c, 0.8), 5); oval(0, -28, 27, 13, c); oval(-8, -30, 9, 6, '#f0e2c8'); const h = Math.sin(now + x) * 1.4; oval(30, -32 + h, 9, 7, c, 0.4); limb([[26, -38 + h], [22, -45 + h]], '#e8d9b4', 2.4); limb([[32, -38 + h], [35, -45 + h]], '#e8d9b4', 2.4); limb([[-26, -32], [-31, -14]], c, 2.4); });
  const hill = (v, now, time = 'day') => { sky(time, v, now, { sun: [320, 44, 15], hills: ['#a9bd9a', '#93ab80'], y: 178 }); lens(v, 1, () => { S.ridge(186, 34, '#94ab6c', 0.009, 2.2); S.ridge(226, 14, '#83995d', 0.011, 0.6); for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1300, y = 226 + RN[n + 90] * 60; limb([[x, y], [x + Math.sin(now * 1.4 + x) * 2, y - 8]], n % 2 ? '#a7bd78' : '#6d8449', 1.8); } }); };
  /** 穷人的小屋里 */
  const hut = (v, now, night) => { S.wash(night ? ['#1c1a34', '#2c2844', '#3a3450'] : ['#7a5a44', '#a07a58', '#b88f68']); lens(v, 1, () => { const t = D.tone(night ? 'night' : 'day'); box(-1600, -900, 3600, 936, t('#5a4030')); box(-1600, 32, 3600, 9, t('#6b4c38')); for (let n = 0; n < 44; n++) box(-700 + RN[n] * 1700, 52 + RN[n + 40] * 160, 28, 5, t('#96704e'), 2); box(-1600, 236, 3600, 900, t('#80604a')); box(-1600, 236, 3600, 3, t('#5d4434'));
    box(294, 74, 50, 50, t('#6b4c38'), 3); box(300, 80, 38, 38, night ? '#1c2654' : '#a8d0dc', 2); if (night) oval(326, 92, 6, 6, '#f1ecd8'); else poly([[300, 118], [338, 118], [250, 262], [170, 262]], 'rgba(255,240,200,.16)'); box(64, 120, 62, 6, t('#5a4030'), 1); S.jar(80, 120, 0.55, t('#c2713f')); S.jar(106, 120, 0.42, t('#a8703c')); S.jar(48, 240, 0.9, t('#b8683c')); poly([[104, 244], [318, 244], [334, 264], [88, 264]], t('#b59a6a')); for (let n = 0; n < 11; n++) limb([[112 + n * 20, 246], [106 + n * 22, 262]], t('#9a8054'), 1.6); }); };
  const dish = (x, y, k = 1, full = 1) => put(x, y, k, () => { poly([[-15, -10], [15, -10], [9, 1], [-9, 1]], '#b8683c'); oval(0, -10, 15, 4, '#8f4a2a'); if (full) oval(0, -10, 12.4, 3, '#ecdcb0'); });
  const lamb = (x, y, k, now, face = 1, graze = 0) => S.sheep(x, y, k, now, '#fbf6ea', face, graze);
  /** 蜷着睡的羊羔 */
  const curled = (x, y, k, now) => put(x, y, k, () => { const b = Math.sin(now * 1.6) * 0.5; oval(0, -8, 17, 10 + b, '#fbf6ea'); oval(-8, -13, 8, 7, '#fbf6ea'); oval(8, -12, 9, 7 + b, '#fffaf0'); oval(15, -5, 6, 4.6, '#6a5346'); oval(11, -8, 3.4, 2, '#5a463c', 0.7); limb([[-10, 1], [4, 2]], '#5a463c', 3); });
  const hutOut = (x, y, k) => { S.house(x, y, k, 0, '#b89a72', '#97794f'); };
  /** 病着的孩子在门帘后面；大卫在外面的地上 */
  const curtain = (x, now, lamp, t) => { box(x - 8, 74, 100, 166, t('#5d3a2c'), 2); box(x, 82, 84, 158, lamp > 0.02 ? `rgb(${Math.round(lerp(30, 255, lamp))},${Math.round(lerp(30, 207, lamp))},${Math.round(lerp(52, 130, lamp))})` : '#1c1c34'); if (lamp > 0.05) { glow(x + 46, 160, 130, 0.5 * lamp); oil(x + 50, 190, 1, now, lamp); box(x + 34, 190, 32, 5, t('#6d3f27'), 1); box(x + 47, 194, 5, 46, t('#6d3f27')); } const w = Math.sin(now * 0.7) * 2; poly([[x - 3, 80], [x + 26, 80], [x + 20 + w, 160], [x + 27 + w, 239], [x - 3, 239]], t('#6f8fb0')); poly([[x + 87, 80], [x + 62, 80], [x + 68 + w, 160], [x + 61 + w, 239], [x + 87, 239]], t('#5f7f9f')); for (const u of [6, 14]) limb([[x + u, 84], [x + u + w * 0.6, 236]], t('#547091'), 2.2); for (const u of [72, 80]) limb([[x + u, 84], [x + u + w * 0.6, 236]], t('#47637f'), 2.2); limb([[x - 6, 80], [x + 90, 80]], '#c9a04a', 3.4); };
  const sick = (time, draw) => ({ now, p, B }) => { const v = cam(p, now), t = D.tone(time); D.chamber(v, now, { time, bed: 0, lamp: 0 }); lens(v, 1, () => { box(200, 28, 700, 165, t('#cfae8a')); box(200, 28, 700, 164, t('#d4b591')); box(430, 26, 22, 212, t('#8f5634')); curtain(296, now, p.lamp, t); if (p.lamp > 0.05) poly([[322, 240], [360, 240], [372, 268], [280, 268]], `rgba(255,214,140,${0.22 * p.lamp})`); draw({ now, p, B, t }); }); };
  const father = (now, t = (c) => dim(c, 0.86)) => lie('david', 152, 256, now, { t });
  /** 吃饭的那张桌子 */
  const dining = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'day', bed: 0 }); lens(v, 1, () => { box(200, 28, 700, 164, '#d4b591'); D.casement(286, 66, 60, 60, 'day'); box(430, 26, 22, 212, '#8f5634');
    for (const [w, x, o] of [['servant', 52, 0], ['man2', 104, 1]]) person(w, x, 244, { face: 1, breath: br(now, o), nod: 0.05, h1: o ? [lerp(7, 26, p.ask), lerp(-42, -58 - Math.sin(now * 2.2) * 3, p.ask)] : null });
    D.stool(292, 248); const b = p.bread, up = b * (0.5 + 0.5 * Math.sin(now * 0.8)); const hx = lerp(lerp(30, 22, up), 26, p.talk), hy = lerp(lerp(-42, -62, up), -60 - Math.sin(now * 2) * 2, p.talk); person('davidking', 292, 248, { sit: 1, seat: 26, face: -1, breath: br(now), nod: 0.08 + 0.08 * (1 - p.talk), lean: 0.08, h1: [hx, hy], h2: [28, -42] }); if (b > 0.5) oval(292 - hx - 5, 248 + hy - 3, 7, 4.6, '#c98a4a'); D.table(176, 248, 92, { cloth: 1, food: 0 }); oval(208, 209, 15, 3.4, '#f0e2c0'); for (const u of [-7, 1, 8]) oval(208 + u, 205, 5.4, 4, '#d99a4a'); D.cup(236, 210, 1); if (b <= 0.5) oval(254, 208, 8, 4.4, '#c98a4a'); }); };
  const cradle = (x, y, now, t = (c) => c) => put(x, y, 1, () => { limb([[-24, 0], [-14, 4], [14, 4], [24, 0]], t('#6d3f27'), 4); poly([[-24, -26], [24, -26], [18, -2], [-18, -2]], t('#8f5634')); poly([[-22, -30], [20, -30], [22, -22], [-23, -22]], t('#f0e2c0')); limb([[-24, -26], [24, -26]], '#f0b451', 2); poly([[-26, -26], [-26, -46], [-10, -40], [-8, -26]], t('#7a4a2c')); }, Math.sin(now * 1.2) * 0.06);
  const rabbah = (v, now, time, open = 0) => { D.gate(v, now, { time, ...RAB, open, inside: open ? 1 : 0 }); lens(v, 1, () => { const t = D.tone(time); for (const x of [-260, -110]) { box(x, 50, 54, 190, t(RAB.c)); D.merlons(x - 3, x + 60, 48, 1.05, t(RAB.c)); box(x - 4, 46, 62, 6, t(RAB.d)); } }); };
  /** 大卫骑着白马 */
  const mounted = (x, y, now, step) => { const b = step ? Math.abs(Math.sin(now * 4)) * 2 : 0; S.steed(x, y - b, 1.05, now); limb([[x - 14, y - 58 - b], [x + 12, y - 58 - b]], '#a83f4c', 7); person('davidking', x - 4, y - b - 30, { sit: 1, seat: 28, face: 1, breath: br(now), h1: [30, -38], h2: [26, -36] }); };
  const crowd = (x0, n, y, now, s = 9) => { for (let q = 0; q < n; q++) soldierless(x0 + q * s + RN[q + n] * 4, y + (q % 3) * 6, 2 + (q % 3) * 0.12, ['#a86a7a', '#5a8a94', '#c9b48a', '#8a9a8f', '#b98a4a'][q % 5], now, q); };
  /** 远处站着的百姓，不拿兵器，有的举手 */
  const soldierless = (x, y, k, c, now, q) => { box(x - 2.8 * k, y - 13 * k, 5.6 * k, 13 * k, c, 2 * k); oval(x, y - 15.6 * k, 2.5 * k, 2.7 * k, '#a26a44'); if (q % 2) limb([[x + 2 * k, y - 11 * k], [x + 4 * k, y - (18 + Math.sin(now * 4 + q)) * k]], '#a26a44', 1.2 * k); };
  const sonsAt = (now, y) => { for (const [w, x, k] of [['amnon', 196, 1], ['absalom', 234, 1], ['prince', 272, 0.95], ['prince2', 312, 0.95]]) person(w, x, y, { k, face: -1, breath: br(now, x), nod: 0.06 }); };

  return {
    sword: palace('dusk', ({ now }) => { put(210, 236, 1, () => { poly([[-4, -66], [4, -66], [5, -40], [7, -18], [0, 8], [-7, -18], [-5, -40]], '#d9b878'); limb([[0, -64], [0, 0]], '#a8803f', 1.8); poly([[-9, -64], [9, -64], [5, -72], [-5, -72]], '#a8783a'); limb([[0, -72], [0, -86]], '#5a3a2a', 6); limb([[-6, -90], [6, -90]], '#a8783a', 5); }); poly([[206, 240], [214, 240], [300, 300], [280, 304]], 'rgba(40,16,40,.45)'); glow(210, 190, 70, 0.25); }),
    roof({ now, p }) { const v = cam(p, now); D.roof(v, now, { time: 'dusk', couch: 1, lit: 0.12 }); lens(v, 1, () => { const w = Math.sin(now * 1.2) * 4; for (const x of [226, 370]) limb([[x, 240], [x, 120]], '#8f5634', 5); limb([[220, 122], [376, 122]], '#8f5634', 5); poly([[226, 124], [262, 124], [254 + w, 180], [262 + w * 1.6, 236], [230, 236]], '#a8506a'); poly([[370, 124], [334, 124], [342 + w, 180], [334 + w * 1.6, 236], [366, 236]], '#8f3f5a'); poly([[222, 112], [374, 112], [378, 132], [218, 132]], '#c96a6a'); }); },
    come: palace('day', ({ now, p, B }) => { go('nathan', p.x, B.p.x, 246, now, { face: 1 }, 4.6); S.staff(p.x + 14, 247, 88); person('guard', 128, 226, { face: -1, breath: br(now), h1: [14, -58] }); spear(114, 166, 116, -1.57); person('guard', 292, 226, { face: -1, breath: br(now, 2), h1: [14, -58] }); spear(278, 166, 116, -1.57); }),
    hallA: court('nathan'), hallB: court('nathan'), hallC: court('nathan'), hallC2: court('nathan'), hallD: court('nathan'), hallE: court('nathan'), hallF: court('nathan'), guards: court('nathan'), leave: court('nathan'), throne: court(null), news: court('runner', { bow: 1 }),
    two({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [90, 40, 14], hills: ['#b3b58c', '#9aa475'], y: 190 }); lens(v, 1, () => { flat(216, '#cdb585'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1100, 240 + RN[n + 30] * 60, 14, 2, '#a88f64', 1);
      box(40, 84, 190, 140, '#e6d2a6'); box(150, 50, 80, 176, '#dcc496'); box(32, 76, 206, 11, '#a8703c'); box(144, 42, 92, 11, '#a8703c'); D.merlons(34, 144, 74, 0.8, '#e6d2a6'); for (const x of [60, 92]) box(x, 108, 16, 26, '#5a4334', 2); for (const x of [166, 196]) box(x, 72, 16, 26, '#5a4334', 2); box(114, 160, 34, 64, '#7a4a2c', 3); D.column(104, 224, 86, 8, (c) => c); D.column(158, 224, 86, 8, (c) => c); S.palm(16, 226, 1.1, now); S.palm(252, 226, 0.8, now); person('rich', 132, 238, { face: 1, k: 0.62, breath: br(now), h1: [16, -48] });
      hutOut(332, 230, 0.72); person('poor', 368, 240, { k: 0.6, face: -1, breath: br(now, 1) }); S.bush(296, 232, 0.5); }); },
    flock({ now, p }) { const v = cam(p, now); hill(v, now); lens(v, 1, () => { for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) { const q = r * 9 + n, x = -90 + n * 62 + (r % 2) * 28 + RN[q] * 16, y = 176 + r * 22 + RN[q + 40] * 8, k = 0.5 + r * 0.13; if (q % 7 === 3) cow(x, y, k * 1.1, q % 2 ? '#8a5a3c' : '#6b4634', now); else S.sheep(x, y, k, now, q % 5 === 1 ? '#d8c3a0' : '#f2ead9', q % 3 ? 1 : -1, q % 2 ? 1 : 0); } person('rich', 40, 262, { face: 1, breath: br(now), h1: [30, -66] }); S.staff(24, 262, 92, 1); }); },
    poorOut({ now, p }) { const v = cam(p, now); sky('noon', v, now, { sun: [90, 40, 14], hills: ['#b3b58c', '#9aa475'], y: 190 }); lens(v, 1, () => { flat(218, '#cdb585'); hutOut(150, 232, 1.8); S.bush(76, 236, 0.8); S.jar(214, 238, 0.8); person('poor', 250, 246, { face: -1, breath: br(now), nod: 0.34, h1: [20, -50], h2: [6, -46] }); lamb(237, 206, 0.86, now, -1); limb([[256, 190], [240, 198], [226, 197]], MORE.poor.skin, 7); person('child', 196, 248, { k: 0.62, face: 1, breath: br(now, 1), h1: [22, -62] }); }); },
    meal0({ now, p }) { const v = cam(p, now); hut(v, now, 0); lens(v, 1, () => { person('poor', 164, 252, { sit: 1, seat: 9, face: 1, breath: br(now), nod: 0.26, h1: [30, -22], h2: [26, -18] }); person('child', 284, 254, { k: 0.66, sit: 1, seat: 10, face: -1, breath: br(now, 1), nod: 0.1, h1: [24, -34] }); person('girl', 318, 258, { k: 0.58, sit: 1, seat: 10, face: -1, breath: br(now, 2) }); lamb(250, 256, 0.95, now, -1, 0.62 + 0.12 * Math.sin(now * 2.6)); dish(216, 258, 1.05); D.cup(196, 260, 0.9); oval(262, 263, 9, 3, '#c98a4a'); }); },
    sleep({ now, p }) { const v = cam(p, now); hut(v, now, 1); lens(v, 1, () => { glow(196, 210, 120, 0.3, '255,190,120'); lie('girl', 296, 262, now, { k: 0.62, face: -1, cover: '#8a6a7a', t: (c) => dim(c, 0.8) }); lie('child', 88, 262, now, { k: 0.64, cover: '#8a7a54', t: (c) => dim(c, 0.8) }); box(120, 178, 14, 70, 'rgba(40,30,50,.5)', 5); person('poor', 162, 254, { sit: 1, seat: 9, face: 1, lean: -0.12, breath: Math.sin(now * 1.1) * 0.8, nod: 0.5, h1: [31, -20], h2: [8, -16] }); curled(182, 242, 1.05, now); limb([[166, 218], [178, 232], [194, 238]], MORE.poor.cloth, 8); oval(197, 238, 4, 3.6, MORE.poor.skin); oil(236, 256, 0.8, now, 0.6); }); },
    boy({ now, p }) { const v = cam(p, now); hill(v, now); lens(v, 1, () => { for (const [x, y, k, f] of [[90, 236, 0.8, 1], [40, 250, 0.9, -1], [300, 236, 0.8, -1], [344, 252, 0.95, 1], [130, 262, 1, 1]]) S.sheep(x, y, k, now, '#f2ead9', f, 1); person('davidboy', 204, 256, { k: 0.88, face: 1, breath: br(now), nod: 0.3, h1: [18, -56], h2: [8, -48] }); lamb(217, 218, 0.72, now); limb([[205, 196], [212, 208], [226, 210]], FOLK.davidboy.skin, 6); S.staff(186, 256, 84, 1); }); },
    guest({ now, p, B }) { const v = cam(p, now); sky('dusk', v, now, { sun: [70, 120, 18], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 1, () => { flat(218, '#a87a64'); box(230, 50, 300, 190, '#cf9a7c'); box(222, 42, 320, 12, '#8f5634'); D.merlons(224, 540, 40, 1, '#cf9a7c'); box(272, 122, 56, 118, '#6d3f27', 3); box(278, 128, 44, 112, '#ffcf82'); glow(300, 190, 90, 0.5); for (const x of [252, 348]) D.column(x, 240, 130, 11, D.tone('dusk')); box(380, 90, 34, 40, '#ffcf82', 2); glow(397, 110, 50, 0.4); person('rich', 262, 244, { face: -1, breath: br(now), h1: [28, -58] }); go('guest', p.x, B.p.x, 248, now, { face: 1, nod: 0.12 }, 4.6); S.staff(p.x + 15, 248, 90); oval(p.x - 13, 190, 9, 12, '#7a5a3a'); for (let n = 0; n < 7; n++) S.sheep(-60 + n * 26, 230 + (n % 3) * 7, 0.6, now, '#e0c0a4', n % 2 ? 1 : -1, n % 2); limb([[-90, 240], [104, 240]], '#6d3f27', 3); limb([[-90, 228], [104, 228]], '#6d3f27', 3); for (let n = 0; n < 8; n++) limb([[-90 + n * 27.6, 244], [-90 + n * 27.6, 220]], '#6d3f27', 4); }); },
    take({ now, p, B }) { const v = cam(p, now); sky('dusk', v, now, { sun: [214, 104, 16], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 1, () => { flat(218, '#a87a64'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1100, 246 + RN[n + 30] * 50, 14, 2, '#8a6050', 1); S.house(330, 238, 2, 0, '#b0805f', '#8f644a'); person('poor', 300, 246, { face: -1, breath: br(now), lean: 0.1, h1: [30, -56] }); person('child', 268, 250, { k: 0.62, face: -1, lean: 0.1, h1: [26, -64], breath: br(now, 1) }); const w = moving(p.x, B.p.x); go('servant', p.x, B.p.x, 250, now, { face: -1, h1: [14, -44], h2: [-24, -46] }, 5); limb([[p.x + 24, 204], [p.x + 46, 226]], '#e0c9a0', 1.8); put(p.x + 62, 252 - (w ? Math.abs(Math.sin(now * 6)) * 2 : 0), 1, () => lamb(0, 0, 0.92, now, w ? -1 : 1)); }); },
    bowl({ now, p }) { const v = cam(p, now); hut(v, now, 0); lens(v, 1, () => { dish(210, 256, 1.2, 0); oval(238, 261, 12, 3.4, 'rgba(251,246,234,.75)'); for (const [x, y, r] of [[186, 260, 0.3], [250, 256, -0.4], [226, 264, 1]]) oval(x, y, 5, 2, '#fbf6ea', r); limb([[262, 262], [282, 259], [276, 265]], '#c98a5a', 1.8); person('girl', 330, 254, { k: 0.62, sit: 1, seat: 10, face: -1, nod: 0.5, breath: br(now) }); }); },
    anoint({ now, p }) { const v = cam(p, now); hill(v, now, 'dawn'); lens(v, 1, () => { S.above(228, 200, 0.8, now); person('samuel', 176, 256, { face: 1, breath: br(now), nod: 0.2, h1: [36, -82], h2: [30, -78] }); person('davidboy', 226, 258, { k: 0.86, sit: 1, seat: 14, face: -1, nod: 0.42, breath: br(now, 1), h1: [18, -30], h2: [16, -28] }); put(214, 170, 1, () => { g.beginPath(); g.moveTo(-14, -12); g.quadraticCurveTo(-10, 6, 9, 4); g.lineTo(9, -3); g.quadraticCurveTo(-2, -4, -5, -14); g.closePath(); g.fillStyle = '#e8d4ac'; g.fill(); limb([[9, -4], [9, 5]], '#c9a04a', 3); }); for (let n = 0; n < 4; n++) { const u = mod(now * 0.8 + n / 4); oval(224, 176 + u * 14, 1.6, 2.6, '#ffd980'); } }); },
    fallen({ now, p }) { const v = cam(p, now); rabbah(v, now, 'dusk'); lens(v, 1, () => { shield(100, 252, 21, '#8c3a34', 0.46); spear(140, 260, 116, 0.05); spear(196, 226, 84, -1.3); for (let n = 0; n < 9; n++) { const x = 40 + RN[n + 5] * 150, y = 250 + RN[n + 15] * 24; limb([[x, y], [x + 6, y - 18]], '#e0c9a0', 1.8); } S.dust(280, now, 0.12, '230,160,120'); }); },
    seal({ now, p }) { const v = cam(p, now); S.wash(['#241a2e', '#3a2838', '#5a3a3c']); lens(v, 1, () => { glow(200, 120, 190, 0.45); box(-1600, 176, 3600, 900, '#5d3a2c'); box(-1600, 176, 3600, 5, '#7a4e38'); oval(200, 184, 92, 9, 'rgba(20,10,16,.4)'); scroll(200, 156, 5.4, 0.03 + Math.sin(now * 0.7) * 0.004); oil(330, 178, 1.9, now); }); },
    ill: sick('night', ({ now, p }) => { person('davidking', 268, 246, { face: 1, breath: br(now), nod: 0.3, h1: [30, -70] }); person('maid', 404, 246, { face: -1, breath: br(now, 1), nod: 0.35, h1: [14, -54] }); }),
    lie1: sick('night', ({ now, p, B }) => { father(now); for (const [w, d, o] of [['elder', 0, 0], ['hushai', -44, 1]]) go(w, p.ex + d, B.p.ex + d, 242 - o * 2, now, { face: 1, lean: 0.55 * p.help * (o ? 0.5 : 1), nod: 0.2, h1: [lerp(7, 40, p.help * (o ? 0.6 : 1)), lerp(-42, -30, p.help * (o ? 0.4 : 1))], h2: o ? null : [lerp(-5, 32, p.help), lerp(-40, -26, p.help)] }, 4.4); }),
    food: sick('night', ({ now }) => { father(now); box(214, 252, 44, 5, '#a8703c', 2); oval(228, 250, 11, 3, '#f0e2c0'); for (const u of [-4, 4]) oval(228 + u, 247, 5, 3.4, '#d99a4a'); D.cup(248, 253, 0.9); person('servant', 280, 246, { face: -1, breath: br(now), nod: 0.35, h1: [12, -50], h2: [14, -48] }); }),
    dawn: sick('dawn', ({ now }) => { father(now, (c) => dim(c, 0.95)); }), lie2: sick('night', ({ now }) => { father(now, (c) => dim(c, 0.92)); }), lie3: sick('dusk', ({ now }) => { father(now, (c) => dim(c, 0.92)); }), memory: sick('night', ({ now }) => { father(now, (c) => dim(c, 0.92)); }),
    whisper: sick('dawn', ({ now, p }) => { for (const [w, x, f, o] of [['servant', 256, 1, 0], ['maid', 292, -1, 1], ['man2', 404, -1, 2]]) person(w, x, 244, { face: f, breath: br(now, o), nod: 0.24 + Math.sin(now * 1.7 + o * 2) * 0.03, lean: o < 2 ? 0.08 : 0, h1: o === 0 ? [16, -74] : null }); const u = p.up; if (u < 0.12) father(now, (c) => dim(c, 0.96)); else { const q = cl((u - 0.4) / 0.6); person('david', lerp(140, 150, q), 254, { sit: 1 - q, seat: 9, face: 1, breath: br(now), nod: lerp(-0.06, 0.08, q), h1: q < 0.5 ? [22, -14] : null }); } }),
    temple({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 118, 16], hills: ['#a8909a', '#8c7f7c'], y: 188 }); lens(v, 0.6, () => D.town(v, 214, { time: 'dawn' })); lens(v, 1, () => { flat(226, '#cbb08a'); for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1100, 246 + RN[n + 30] * 50, 14, 2, '#a98e68', 1);
      poly([[196, 240], [204, 100], [262, 66], [376, 66], [424, 100], [432, 240]], '#e9dcc4'); poly([[204, 100], [262, 66], [376, 66], [424, 100]], '#7a3f4a'); limb([[204, 100], [424, 100]], '#c9a04a', 4); for (const x of [214, 346, 378, 410]) limb([[x, 104], [x - 3, 238]], '#cbbb9c', 2.4); for (const x of [204, 262, 330]) { limb([[x, 240], [x, 98]], '#a8783a', 5); } poly([[210, 104], [326, 104], [326, 240], [210, 240]], '#4a2f3c'); poly([[232, 104], [304, 104], [304, 240], [232, 240]], '#3f5f86'); for (let n = 0; n < 6; n++) limb([[238 + n * 12, 106], [238 + n * 12, 238]], '#335070', 2.6); limb([[232, 236], [304, 236]], '#c9a04a', 3); D.lampstand(268, 240, 70, now); glow(268, 180, 90, 0.5); poly([[208, 102], [232, 102], [222, 170], [208, 240]], '#4f6f9f'); poly([[328, 102], [306, 102], [316, 170], [328, 240]], '#8f3f5a');
      lie('david', 128, 254, now); poly([[74, 258], [184, 258], [190, 264], [68, 264]], 'rgba(90,60,40,.18)'); }); },
    eat: dining, talk: dining, eatB: dining,
    comfort({ now, p, B }) { const v = cam(p, now); D.chamber(v, now, { time: 'night' }); lens(v, 1, () => { person('bathsheba', 262, 238, { sit: 1, seat: 34, face: -1, nod: 0.5, lean: 0.1, breath: br(now), h1: [20, -44], h2: [16, -42] }); go('davidking', p.dx, B.p.dx, 244, now, { face: 1, nod: 0.24, h1: [lerp(7, 28, p.near), lerp(-42, -66, p.near)] }, 4); }); },
    born({ now, p, B }) { const v = cam(p, now); D.chamber(v, now, { time: 'dawn' }); lens(v, 1, () => { glow(210, 210, 90, 0.35); person('bathsheba', 264, 238, { sit: 1, seat: 34, face: -1, nod: 0.28, breath: br(now), h1: [34, -42] }); cradle(212, 248, now); go('davidking', p.dx, B.p.dx, 246, now, { face: 1, nod: 0.3, h1: [22, -50] }, 4); }); },
    name({ now, p, B }) { const v = cam(p, now); D.chamber(v, now, { time: 'day' }); lens(v, 1, () => { S.above(212, 200, 0.55, now); person('bathsheba', 268, 238, { sit: 1, seat: 34, face: -1, nod: 0.2, breath: br(now), h1: [34, -42] }); cradle(212, 248, now); go('nathan', p.dx, B.p.dx, 246, now, { face: 1, nod: 0.1, h1: [28, -58] }, 4.6); S.staff(p.dx - 13, 247, 88); person('davidking', 322, 244, { face: -1, breath: br(now, 1), nod: 0.12 }); }); },
    siege({ now, p }) { const v = cam(p, now); rabbah(v, now, 'day'); lens(v, 1, () => { box(-1600, 262, 3600, 40, '#7fb0bc'); for (let n = 0; n < 40; n++) { const x = -500 + ((n * 43 + now * 12) % 1500); limb([[x, 268 + (n % 4) * 8], [x + 16, 268 + (n % 4) * 8]], 'rgba(240,250,250,.5)', 1.8); } box(-1600, 256, 3600, 7, '#b0946a'); box(40, 188, 84, 72, '#b0846c'); D.merlons(36, 130, 186, 1, '#b0846c'); box(66, 218, 32, 44, '#3a5a68', 14); S.banner(84, 178, 56, '#3f6f9f', now); for (let n = 0; n < 16; n++) soldier(-110 + n * 9 + (n > 7 ? 180 : 0), 258 - (n % 2) * 6, 1.7, ['#4f6a86', '#8c5a44'][n % 2], '#a56b45'); person('joab', 146, 258, { face: 1, breath: br(now), h1: [20, -58] }); }); },
    goes({ now, p }) { const v = cam(p, now); rabbah(v, now, 'day', 0.7); lens(v, 1, () => { for (let n = 0; n < 30; n++) soldier(-190 + (n % 15) * 15 + RN[n] * 5, 250 + Math.floor(n / 15) * 16 - Math.abs(Math.sin(now * 5 + n)) * 1.4, 1.9, ['#4f6a86', '#8c5a44', '#6f6a4a'][n % 3], '#a56b45'); S.banner(56, 262, 126, '#3f6f9f', now); mounted(112, 268, now, 1); S.dust(284, now, 0.16); }); },
    crown({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [200, 110, 26], hills: ['#7f4d68', '#64405f'], y: 230 }); lens(v, 1, () => { person('david', 196, 344, { k: 2.2, face: 1, breath: br(now), nod: 0.1 }); const y = lerp(40, 105, p.on); for (const e of [-1, 1]) { limb([[204 + e * 190, y + 96], [204 + e * 120, y + 52]], '#8c5a44', 26); limb([[204 + e * 120, y + 52], [204 + e * 50, y + 6]], '#94603d', 15); limb([[204 + e * 118, y + 51], [204 + e * 108, y + 44]], '#e8cf9a', 19); oval(204 + e * 44, y + 2, 11, 9, '#94603d', e * 0.5); } put(204, y, 1, () => { poly([[-34, 0], [-38, -34], [-20, -18], [0, -46], [20, -18], [38, -34], [34, 0]], '#f0b451'); box(-35, -6, 70, 13, '#d9962f', 3); limb([[-34, -5], [34, -5]], '#ffe3a0', 2.4); oval(0, -14, 7, 8, '#c2413c'); oval(-2, -17, 2, 2.4, '#ffb0a0'); for (const u of [-24, -12, 12, 24]) oval(u, 1, 2.8, 2.8, '#7fb0bc'); }); glow(204, y - 14, 80, 0.12); }); },
    tools({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 120, 18], hills: ['#7f4d68', '#64405f'], y: 190 }); lens(v, 1, () => { flat(218, '#9a6f5c'); box(270, 130, 100, 110, '#8f5a48'); poly([[262, 132], [286, 100], [354, 100], [378, 132]], '#7a4a3c'); for (let r = 0; r < 5; r++) for (let n = 0; n < 5; n++) box(274 + n * 19 + (r % 2) * 5, 140 + r * 19, 14, 9, '#7d4c3d', 1); box(302, 190, 36, 50, '#2a1a20', 12); blaze(320, 238, 24, 26, now); for (let n = 0; n < 6; n++) { const u = mod(now * 0.12 + n / 6); oval(320 + u * 40, 96 - u * 110, 10 + u * 18, 7 + u * 10, `rgba(90,70,84,${0.4 * (1 - u)})`); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 5 - r; n++) box(384 + n * 20 + r * 10, 230 - r * 11, 18, 9, '#b8704f', 1);
      put(130, 246, 1.25, () => { poly([[-46, -8], [40, -14], [40, -2], [-46, 2]], '#c9cdd0'); for (let n = 0; n < 14; n++) poly([[-46 + n * 6.2, 2 - n * 0.3], [-43 + n * 6.2, 7 - n * 0.3], [-40 + n * 6.2, 2 - n * 0.3]], '#c9cdd0'); limb([[40, -17], [52, -8], [40, 0]], '#7a5030', 5); });
      put(226, 254, 1, () => { limb([[-30, -8], [30, -12]], '#7a5030', 5); for (let n = 0; n < 7; n++) limb([[-28 + n * 9, -8 - n * 0.6], [-28 + n * 9, 4 - n * 0.6]], '#5a5f6a', 3); limb([[0, -10], [16, -50]], '#7a5030', 4); });
      put(196, 222, 1.1, () => { limb([[0, 14], [10, -44]], '#7a5030', 4.4); poly([[4, -46], [26, -54], [27, -34], [7, -34]], '#8f969c'); }); for (let n = 0; n < 9; n++) { const x = -20 + n * 11; soldierless(x, 226 + (n % 2) * 4, 1.5, ['#8a6a5a', '#7a5f6a', '#94785a'][n % 3], now, 0); } }); },
    back({ now, p, B }) { const v = cam(p, now); D.gate(v, now, { time: 'day' }); lens(v, 1, () => { crowd(-80, 16, 246, now, 11); crowd(292, 14, 246, now, 11); for (let n = 0; n < 7; n++) soldier(p.x - 74 - n * 17, 262 + (n % 2) * 6, 2, '#4f6a86', '#a56b45'); mounted(p.x, 270, now, moving(p.x, B.p.x)); }); },
    sons: palace('day', ({ now, p, B }) => { sonsAt(now, 240); go('davidking', p.x, B.p.x, 254, now, { face: 1 }, 4.6); }),
    sonsB: palace('dusk', ({ s, now, p }) => { const u = ramp(s, 1, 6); const L = lerp(70, 330, u), dk = 'rgba(40,16,40,.55)'; oval(6, 266, 6, 5, dk); box(10, 263, 34, 6, dk, 2); box(44, 253, 7, 26, dk, 3); poly([[51, 260], [L - 22, 261], [L, 266], [L - 22, 271], [51, 272]], dk); sonsAt(now, 240); person('davidking', 96, 254, { face: 1, breath: br(now), nod: 0.1 }); }),
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
