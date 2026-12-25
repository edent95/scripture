// 《列王纪下》第 6 章，「讲成故事」的写法：借来的斧头浮起来；亚兰王派大军来抓一个人，少年仆人看见满山的火马火车；瞎了眼的军队被领进撒玛利亚，吃饱了放回去；后来的饥荒，王站在以利沙门外。
// 上帝不画。火马火车是这一章最大的画面。饥荒里两个妇人的事不画。布景多用 kings-stage.js，河边、多坍、城里的院子、城墙是这一章自己的。
import { cl, ease, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { KINGS_FOLK, kingsStage, storyboard } from './kings-stage.js';

const MORE = {
  ...KINGS_FOLK,
  lad: { ...FOLK.gehazi, skin: '#b57c55', hair: '#2a1a18', top: '#d9a24e', cloth: '#d9a24e', shade: '#b07f34', sash: '#5f7f8f' }, // 以利沙的少年仆人
  king: { ...FOLK.man, hair: '#2a1a18', beard: '#2a1a18', top: '#7c4a8c', cloth: '#7c4a8c', shade: '#5e376b', sash: '#f0b451', edge: '#f4cf7d', crown: 1 }, // 以色列王约兰
  aram: { ...FOLK.soldier, top: '#b0692f', cloth: '#b0692f', shade: '#8a4f1e', sash: '#3f8f8a', turban: '#d8c9a4', beard: '#1d1518' },
  aram2: { ...FOLK.soldier, top: '#a5583a', cloth: '#a5583a', shade: '#7f4029', sash: '#d9b060', turban: '#7f9a94', beard: '#1d1518' },
  lord1: { ...FOLK.man, top: '#3f7f7a', cloth: '#3f7f7a', shade: '#2f615d', sash: '#e0b060', turban: '#d8c9a4' }, lord2: { ...FOLK.elder, top: '#8a5a3a', cloth: '#8a5a3a', shade: '#6a432a', wrap: '#e0cfa4', band: '#3f7f7a' },
  thin: { ...FOLK.woman, top: '#8a7a78', cloth: '#8a7a78', shade: '#6c5e5c', sash: '#5a4a4a', wrap: '#b8aaa4', band: '#6c5e5c' },
};
const BASE = {
  house: {}, river: { fall: 0, fly: 0, stick: 0, up: 0, held: 0 }, bank: { fall: 1, fly: 1, stick: 0, up: 0, held: 0 }, aram: { shut: 1 }, road: { dusk: 0 }, send: {},
  camp: { go: 0 }, dothan: { fire: 0, close: 0, dawn: 1 }, blind: {}, file: { go: 0 }, yard: { gate: 0, feast: 0, see: 1 }, home: {},
  siege: {}, market: {}, ramp: { tear: 0 }, eve: { door: 0 }, lane: {},
};
const W4 = [22, -70], REST = null;
const { BEATS, START, paint } = storyboard(BASE, [
  ['屋子又挤满了', 'house', 6, { cx: 176, cy: 168, z: 1.05, cast: { a: { w: 'man', x: 34, y: 238, sit: 1, seat: 12, f: 1, h1: [22, -26], h2: [18, -24] }, b: { w: 'prophet', x: 78, y: 250, sit: 1, seat: 12, f: 1, h1: [22, -26] }, c: { w: 'servant', x: 150, y: 246, f: 1 }, d: { w: 'man2', x: 176, y: 252, f: -1 }, e: { w: 'prophet', x: 210, y: 244, f: 1, h1: [16, -56] }, h: { w: 'man', x: 238, y: 254, sit: 1, seat: 12, f: 1 }, elisha: { x: 318, y: 246, f: -1, sit: 1, seat: 26 }, lad: { x: 362, y: 244, f: -1 }, i: { w: 'man2', x: 4, y: 250, f: 1 } } }],
  ['对我们太窄了', 'house', 6, { cx: 262, cy: 160, z: 1.6, cast: { e: { x: 234, f: 1, h1: [26, -62] } } }],
  ['我去。」他拿起手杖就走', 'house', 5, { cx: 268, cy: 158, z: 1.35, cast: { elisha: { sit: 0, x: 292, h1: [20, -58], staff: 1 }, e: { h1: REST } } }],
  ['河边响起了斧头声', 'river', 7, { cx: 180, cy: 150, z: 0.85, fall: 1, cast: { chop: { w: 'man', x: 190, y: 244, f: 1, chop: 1 }, c2: { w: 'servant', x: 24, y: 236, f: -1, chop: 1 }, c3: { w: 'prophet', x: -80, y: 240, f: 1, chop: 1 }, elisha: { x: 96, y: 250, f: 1, h1: [20, -58], staff: 1 }, lad: { x: 60, y: 252, f: 1 } } }],
  ['铁斧头飞出去，掉进了水里', 'river', 5, { cx: 262, cy: 180, z: 1.5, fly: 1 }],
  ['他手里只剩一根木柄', 'river', 6, { cx: 196, cy: 168, z: 2.2, cast: { chop: { chop: 0, h1: [18, -56], h2: [10, -50], nod: 0.35, stub: 1 } } }],
  ['掉在哪里了？', 'river', 6, { cx: 232, cy: 172, z: 1.4, cast: { elisha: { x: 146, y: 248 }, lad: { x: 108, y: 252 }, chop: { x: 200, nod: 0, h1: [34, -52], h2: [6, -40] } } }],
  ['扔到那个地方', 'river', 6, { cx: 250, cy: 190, z: 1.55, stick: 1, cast: { elisha: { x: 166, h1: [34, -66], staff: 0, lean: 0.15 } } }],
  ['铁斧头浮起来了', 'river', 7, { cx: 304, cy: 234, z: 2.7, up: 1 }],
  ['「拿起来吧。」那人伸出手', 'river', 6, { cx: 256, cy: 200, z: 1.9, held: 1, cast: { chop: { x: 236, y: 248, stub: 0, sit: 0.6, seat: 26, lean: 0.75, h1: [44, -18], h2: [10, -24] }, elisha: { x: 160, h1: REST, lean: 0, staff: 1, h1: [20, -58] } } }],
  ['大家都回去砍树了，他还看着', 'bank', 7, { cx: 226, cy: 176, z: 1.5, cast: { lad: { x: 214, y: 246, f: 1, nod: 0.2 }, elisha: { x: 60, y: 250, f: -1, h1: [20, -58], staff: 1 }, c2: { w: 'servant', x: -20, y: 240, f: -1, chop: 1 } } }],

  ['我要在某某地方扎营', 'aram', 7, { cx: 190, cy: 160, z: 1.15, cast: { benhadad: { x: 186, y: 242, f: -1, h1: [30, -36], lean: 0.2 }, lord1: { x: 110, y: 244, f: 1, h1: [24, -40] }, lord2: { x: 70, y: 248, f: 1 }, aram: { x: 262, y: 246, f: -1 } } }],
  ['兵埋伏好了', 'road', 7, { cx: 200, cy: 170, z: 1.1 }],
  ['以利沙早就派人去对王说', 'send', 6, { cx: 206, cy: 160, z: 1.3, cast: { king: { x: 316, y: 222, f: -1, sit: 1, seat: 30, lean: 0.12 }, msg: { w: 'servant', from: 60, x: 226, y: 244, f: 1, h1: [32, -58] }, g1: { w: 'northguard', x: 120, y: 242, f: 1 } } }],
  ['亚兰王换一个地方，再等', 'road', 7, { cx: 250, cy: 150, z: 0.85, dusk: 1 }, true],
  ['我们这边是谁向着以色列王', 'aram', 7, { cx: 190, cy: 150, z: 1.4, cast: { benhadad: { from: 250, x: 214, y: 246, f: -1, h1: [34, -66] }, lord1: { x: 140, y: 244, f: 1, nod: 0.3 }, lord2: { x: 102, y: 248, f: 1, nod: 0.35 }, aram: { x: 66, y: 246, f: 1, nod: 0.25 } } }, true],
  ['不是的，我主我王！', 'aram', 7, { cx: 178, cy: 152, z: 1.9, cast: { lord1: { nod: 0, h1: [24, -62] }, benhadad: { h1: REST } } }],
  ['王回头看了看卧房的门', 'aram', 6, { cx: 252, cy: 168, z: 1.05, cast: { benhadad: { f: 1, x: 236, nod: -0.05 }, lord1: { h1: REST } } }],

  ['我好派人去抓他', 'aram', 5, { cx: 190, cy: 150, z: 1.6, cast: { benhadad: { x: 216, y: 246, f: -1, h1: [34, -62] }, lord1: { x: 112, y: 244, f: 1 }, aram: { x: 144, y: 248, f: 1 } } }, true],
  ['为了抓一个人，王派出了马', 'camp', 8, { cx: 210, cy: 170, z: 0.9, go: 1 }],
  ['提着水罐出门', 'dothan', 6, { cx: 112, cy: 180, z: 1.7, dawn: 0, cast: { lad: { from: 40, x: 104, y: 246, f: 1, h1: [16, -34], jar: 1 } } }],
  ['山底下全是兵', 'dothan', 8, { cx: 220, cy: 176, z: 0.85, dawn: 1 }],
  ['他跑回去找以利沙', 'dothan', 6, { cx: 110, cy: 168, z: 1.75, cast: { lad: { x: 118, f: -1, h1: [30, -62] , jar: 0 }, elisha: { from: 20, x: 70, y: 246, f: 1, h1: [20, -58], staff: 1 } } }],
  ['跟我们在一起的，比跟他们在一起的更多', 'dothan', 6, { cx: 124, cy: 158, z: 2.1, cast: { elisha: { x: 96, h2: [16, -52] }, lad: { x: 140, h1: REST } } }],
  ['更多？少年人看看以利沙', 'dothan', 6, { cx: 172, cy: 186, z: 1.15, cast: { lad: { f: 1, nod: 0.25 } } }],
  ['以利沙没有跟他争。他祷告说', 'dothan', 7, { cx: 100, cy: 150, z: 2.3, cast: { elisha: { nod: -0.3, h1: [26, -88], h2: [14, -92], staff: 0 }, lad: { f: -1, nod: 0 } } }],
  ['他又抬头看了一眼那座山', 'dothan', 5, { cx: 172, cy: 150, z: 1.5, fire: 0.12, cast: { lad: { f: 1, nod: -0.3 } } }],
  ['满山都是火的马和战车', 'dothan', 10, { cx: 210, cy: 128, z: 0.76, fire: 1 }],
  ['忘了手里还提着水罐', 'dothan', 7, { cx: 152, cy: 172, z: 1.8, cast: { lad: { nod: -0.24, h1: [16, -34], jar: 1 }, elisha: { nod: 0, h1: [20, -58], h2: REST, staff: 1 } } }],

  ['亚兰的兵上来了', 'dothan', 7, { cx: 190, cy: 172, z: 1.05, fire: 0, close: 1, cast: { lad: { y: 246, f: 1, x: 60 }, elisha: { x: 110, nod: -0.25, h1: [26, -88], h2: [14, -92], staff: 0, y: 246, f: 1 } } }, true],
  ['停下来，揉眼睛', 'blind', 6, { cx: 220, cy: 164, z: 1.45, cast: { s1: { w: 'aram', x: 172, y: 244, f: -1, h1: [14, -92], h2: [10, -90], nod: 0.25 }, s2: { w: 'aram2', from: 262, x: 212, y: 246, f: -1, h1: [22, -66], t: 2 }, s3: { w: 'aram', x: 268, y: 242, f: -1, h1: [13, -92], nod: 0.2 }, s4: { w: 'aram2', x: 318, y: 248, f: -1, h1: [28, -58], h2: [24, -50] }, s5: { w: 'aram', x: 366, y: 242, f: 1, h1: [13, -92] } } }],
  ['以利沙一个人朝他们走过去', 'blind', 7, { cx: 150, cy: 164, z: 1.35, cast: { elisha: { from: 10, x: 112, y: 246, f: 1, h1: [20, -58], staff: 1 } } }],
  ['他们认不出来', 'blind', 5, { cx: 142, cy: 150, z: 2.2, cast: { s1: { h1: REST, h2: REST, nod: 0 }, s2: { h1: REST } } }],
  ['后面的搭着前面的肩', 'file', 9, { cx: 200, cy: 158, z: 0.95, go: 1 }],
  ['门在背后关上了', 'yard', 6, { cx: 214, cy: 150, z: 1.0, gate: 1, see: 0, cast: { s1: { w: 'aram', from: 200, x: 156, y: 250, f: -1, d: 0 }, s2: { w: 'aram2', from: 210, x: 190, y: 246, f: -1 }, s3: { w: 'aram', from: 214, x: 226, y: 252, f: -1 }, s4: { w: 'aram2', from: 220, x: 258, y: 246, f: 1 }, elisha: { from: 160, x: 92, y: 250, f: 1, h1: [20, -58], staff: 1 } } }],
  ['求你睁开这些人的眼睛', 'yard', 6, { cx: 130, cy: 160, z: 1.8, cast: { elisha: { nod: -0.25, h1: [26, -88], h2: [14, -92], staff: 0 } } }],
  ['四面都是墙，墙上站满了以色列的兵', 'yard', 8, { cx: 206, cy: 128, z: 0.95, see: 1, cast: { s1: { nod: -0.2, h1: [16, -60] }, s2: { f: 1, nod: -0.25 }, s3: { nod: -0.2 }, s4: { nod: -0.25, h1: [18, -56] }, elisha: { nod: 0, h1: [20, -58], h2: REST, staff: 1 } } }],

  ['以色列王从台阶上跑下来', 'yard', 6, { cx: 60, cy: 150, z: 1.15, gate: 1, cast: { king: { from: -74, fromY: 172, x: 40, y: 248, f: 1, t: 2.4 } } }],
  ['我要不要击杀他们', 'yard', 7, { cx: 78, cy: 160, z: 1.8, cast: { king: { h1: [32, -70], x: 48 }, elisha: { f: -1 } } }],
  ['「不可击杀。」以利沙说', 'yard', 7, { cx: 104, cy: 158, z: 1.55, cast: { elisha: { h1: [30, -62], staff: 0 }, king: { h1: REST } } }],
  ['给他们吃', 'yard', 5, { cx: 60, cy: 142, z: 2.4, cast: { elisha: { h1: REST }, king: { nod: 0.1 } } }],
  ['一桌丰盛的筵席', 'yard', 8, { cx: 212, cy: 170, z: 0.95, gate: 1, feast: 1, cast: { s1: { w: 'aram', x: 148, y: 236, f: 1, sit: 1, seat: 26 }, s2: { w: 'aram2', x: 196, y: 236, f: 1, sit: 1, seat: 26 }, s3: { w: 'aram', x: 252, y: 236, f: -1, sit: 1, seat: 26 }, s4: { w: 'aram2', x: 300, y: 236, f: -1, sit: 1, seat: 26 }, sv: { w: 'servant', from: 20, x: 96, y: 250, f: 1, h1: [26, -56], h2: [22, -54], tray: 1 }, king: { x: 24, y: 246, f: 1 }, elisha: { x: -16, y: 248, f: 1, h1: [20, -58], staff: 1 } } }, true],
  ['拿起一块饼，掰开，递给旁边的人', 'yard', 7, { cx: 226, cy: 184, z: 2.3, cast: { s2: { h1: [28, -46], loaf: 1 }, s3: { h1: [26, -44] } } }],
  ['吃饱了，回家去了', 'home', 8, { cx: 210, cy: 160, z: 0.95 }],

  ['把撒玛利亚围了起来', 'siege', 7, { cx: 200, cy: 150, z: 0.8 }],
  ['要价八十舍客勒银子', 'market', 7, { cx: 180, cy: 186, z: 1.6, cast: { sell: { w: 'man2', x: 116, y: 244, f: 1, sit: 1, seat: 12, h1: [26, -24] }, buy: { w: 'thin', x: 246, y: 246, f: -1, nod: 0.3, h1: [10, -52] } } }],
  ['有一天，王在城墙上走', 'ramp', 7, { cx: 230, cy: 120, z: 0.95, cast: { king: { from: 380, x: 250, y: 150, f: -1, t: 5 }, g1: { w: 'northguard', x: 60, y: 150, f: 1 }, p1: { w: 'man', x: 40, y: 250, sit: 1, seat: 12, f: 1, nod: 0.4 }, p2: { w: 'elder', x: 320, y: 250, f: -1, sit: 1, seat: 12, nod: 0.4 } } }],
  ['底下有个女人朝他喊', 'ramp', 6, { cx: 200, cy: 176, z: 1.3, cast: { thin: { from: 90, x: 150, y: 250, f: 1, nod: -0.4, h1: [28, -92], h2: [18, -88] }, king: { x: 232, f: -1, nod: 0.25 } } }],
  ['我从哪里拯救你', 'ramp', 6, { cx: 226, cy: 104, z: 2.1, cast: { king: { h1: [26, -48] } } }],
  ['王问她怎么了', 'ramp', 7, { cx: 164, cy: 196, z: 1.9, cast: { thin: { h1: REST, h2: REST, nod: 0.45 }, king: { h1: REST } } }],
  ['王抓住自己的衣服，撕开了', 'ramp', 6, { cx: 230, cy: 102, z: 2.3, tear: 1, cast: { king: { h1: [19, -66], h2: [15, -58], nod: 0.3 } } }],
  ['贴着身子，是一层粗麻布', 'ramp', 7, { cx: 214, cy: 140, z: 1.25, cast: { king: { f: -1, h1: REST, h2: REST, nod: 0.3 }, p1: { sit: 0, nod: -0.35, x: 60 }, p2: { sit: 0, nod: -0.3, x: 306 }, w2: { w: 'woman2', from: 420, x: 356, y: 248, f: -1, nod: -0.3 }, m2: { w: 'servant', from: -40, x: 100, y: 246, f: 1, nod: -0.3 } } }],

  ['王把这一切都算在以利沙头上', 'ramp', 6, { cx: 220, cy: 104, z: 1.9, tear: 1, cast: { king: { x: 250, y: 150, f: 1, h1: [34, -68] }, g1: { w: 'northguard', x: 296, y: 150, f: -1 } } }, true],
  ['以利沙坐在自己屋里，长老们', 'eve', 6, { cx: 200, cy: 166, z: 1.05, cast: { elisha: { x: 270, y: 246, f: -1, sit: 1, seat: 26 }, e1: { w: 'elder', x: 150, y: 250, f: 1, sit: 1, seat: 14, legs: 'cross' }, e2: { w: 'man', x: 200, y: 254, f: 1, sit: 1, seat: 14, legs: 'cross' }, e3: { w: 'courtier2', x: 336, y: 250, f: -1, sit: 1, seat: 14, legs: 'cross' } } }],
  ['他忽然抬起头', 'eve', 6, { cx: 262, cy: 160, z: 2, cast: { elisha: { nod: -0.12, h1: [30, -66] } } }],
  ['用肩膀顶住门', 'eve', 6, { cx: 92, cy: 168, z: 1.45, cast: { e1: { x: 82, y: 244, f: -1, sit: 0, lean: 0.35, h1: [32, -66], h2: [30, -54] }, e2: { x: 122, y: 248, f: -1, sit: 0, lean: 0.3, h1: [32, -60], h2: [28, -50] }, e3: { x: 330 } } }],
  ['一个快，一个沉', 'lane', 7, { cx: 190, cy: 164, z: 1.2, cast: { m: { w: 'northguard', from: 10, x: 236, y: 242, f: 1, t: 4.5 }, king: { from: -110, x: 130, y: 248, f: 1, t: 6, nod: 0.15 } } }],
  ['我为什么还要等候耶和华呢', 'eve', 8, { cx: 150, cy: 158, z: 1.35, door: 1, cast: { king: { from: 30, x: 88, y: 248, f: 1, h1: [28, -76], t: 1.4 }, m: { w: 'northguard', x: 34, y: 240, f: 1 }, elisha: { x: 270, y: 246, f: -1, sit: 1, seat: 26 }, e1: { w: 'elder', x: 206, y: 240, f: -1 }, e3: { w: 'courtier2', x: 336, y: 250, f: -1, sit: 1, seat: 14, legs: 'cross' } } }, { door: 0 }],
  ['他只说了一句关于明天的话', 'eve', 7, { cx: 262, cy: 162, z: 1.95, cast: { elisha: { h1: [24, -50], nod: -0.05 }, king: { h1: REST } } }],
]);
export { BEATS };

/** 以利沙从第 2 章起披着以利亚留下的那件外衣：站着、走着就披上，坐下就放在一边。getG 晚一步才拿得到 kings-stage，所以传函数 */
const cloaked = (S, getG) => { const bare = S.person; let on = 0; S.person = (w, x, y, o = {}) => { if (w !== 'elisha' || on || (o.sit ?? 0) > 0.1) return bare(w, x, y, o); on = 1; getG().elijah(x, y, { ...o, who: 'elisha' }); on = 0; }; return S; };
const sets = (K) => {
  const { g } = K, S = cloaked(bibleStage(K, MORE), () => G), G = kingsStage(S), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, cam, soldier, tent, rock, bush, staff, jar } = S, { tone, blend } = G;
  const frac = (x) => ((x % 1) + 1) % 1;
  const span = (x0, x1, st, f) => { for (let x = x0, n = 0; x <= x1; x += st, n++) f(x, n); };
  /** 斧头：手握处在原点，柄朝上；head 0 = 只剩木柄 */
  const axe = (x, y, rot, face, head = 1, k = 1) => put(x, y, k, () => { limb([[0, 10], [0, -34]], '#8a5a34', 4); if (head) { poly([[-4, -36], [6, -36], [19, -42], [21, -22], [6, -28], [-4, -28]], '#8f9aa6'); limb([[19, -42], [21, -22]], '#dbe4ea', 2); } }, rot, face);
  const iron = (x, y, k, rot = 0, a = 1) => fade(a, () => put(x, y, k, () => { poly([[-13, -6], [-2, -5], [13, -12], [15, 10], [-2, 4], [-13, 5]], '#7f8a96'); limb([[13, -12], [15, 10]], '#e6eef2', 2.4); oval(-7, -0.5, 2.6, 3.4, '#3d4650'); }, rot));
  const swing = (now, o) => { const u = frac(now * 0.62 + o); return u < 0.6 ? ease(u / 0.6) : 1 - ease((u - 0.6) / 0.16); }; // 1 举起 → 0 砍下
  const props = (now, p) => (id, x, y, f, k, c) => {
    if (c.staff) staff(x, y + 58, 92, 0); if (c.jar) jar(x, y + 28, 0.72); if (c.stub) axe(x, y, 0.5, f, 0);
    if (c.tray) { oval(x + f * 4, y - 4, 17, 4, '#b58a56'); for (const u of [-8, 0, 8]) oval(x + f * 4 + u, y - 8, 6, 3.6, '#dca45c'); } if (c.loaf) { oval(x - 3, y - 4, 7, 4, '#dca45c'); oval(x + 9, y - 5, 7, 4, '#dca45c'); }
  };
  /** 正在砍树的人（自己动，不走演员表的手） */
  const chopper = (c, now, o, head = 1) => { const u = swing(now, o), h = [lerp(30, 4, u), lerp(-46, -96, u)]; person(c.w, c.x, c.y, { face: c.f, lean: lerp(0.32, -0.08, u), h1: h, h2: [h[0] - 5, h[1] + 7] }); axe(c.x + c.f * h[0], c.y + h[1], lerp(1.5, -0.7, u) * c.f, c.f, head); };

  const house = ({ s, now, p, B }) => { const v = cam(p, now); G.cottage(v, now, { time: 'day', fire: 0 }); lens(v, 1, () => { G.players(B.p, s, now, { after: props(now) }); for (const [x, y] of [[62, 222], [112, 234]]) oval(x, y, 7, 3.4, '#b5663a'); }); };

  const river = ({ s, now, p, B }) => {
    const v = cam(p, now); S.sky('day', v, now, { sun: [70, 30, 14], hills: ['#a3b596', '#879c74'], y: 172 });
    lens(v, 0.75, () => { box(-1600, 178, 3600, 60, '#93a765'); span(-620, 1000, 34, (x, n) => bush(x + RN[n] * 20, 186, 0.5 + RN[n + 20] * 0.5, n % 3 ? '#6b8a54' : '#7f9c5e')); });
    lens(v, 1, () => {
      box(-1600, 190, 3600, 1100, '#4b8ba0'); for (let n = 0; n < 34; n++) { const y = 196 + (n % 12) * 9, x = -60 + frac(RN[n] + now * 0.03) * 760; limb([[x, y], [x + 26 + n % 4 * 8, y + Math.sin(now * 1.5 + n) * 1.2]], 'rgba(226,242,242,.4)', 1.8); }
      poly([[-1600, 226], [180, 226], [236, 234], [268, 250], [262, 300], [310, 1200], [-1600, 1200]], '#b9a36a'); poly([[-1600, 236], [150, 236], [222, 246], [244, 260], [240, 1200], [-1600, 1200]], '#a99258'); limb([[180, 226], [236, 234], [268, 250], [262, 300]], '#8f7c4a', 3);
      for (let n = 0; n < 22; n++) { const x = 232 + RN[n] * 34, y = 246 + RN[n + 9] * 40; if (n < 9) { limb([[x + 22, y + 6], [x + 24 + Math.sin(now + n) * 2, y - 24]], '#7f9150', 2.4); } }
      S.tree(-140, 232, 1.15, '#6f925a', '#587a48'); S.tree(-30, 226, 1.0, '#7a9a5e', '#5f804c'); S.tree(420, 200, 0.7, '#6f925a', '#587a48'); for (const x of [40, 74]) { box(x, 226, 13, 9, '#7a5236', 2); oval(x + 6.5, 226, 6.5, 2.4, '#e0c08a'); }
      const f = ease(p.fall); put(222, 236, 1, () => S.tree(0, 0, 1.05, '#7fa063', '#64854f'), f < 0.02 ? 0 : 0); // 他正在砍的那棵
      if (f > 0.02) { put(-6, 232, 1, () => S.tree(0, 0, 0.9, '#7a9a5e', '#5f804c'), -1.45 * f); } else S.tree(-6, 232, 0.9, '#7a9a5e', '#5f804c');
      const HX = 312, HY = 240, up = p.up, held = B.p.held ? ramp(s, 1.2, 2.2) : p.held;
      // 斧头飞出去
      if (B.p.fly && p.fly < 1 && s < 1.6 && !p.stick) { const u = cl(s / 1.0); if (u < 1) iron(lerp(222, HX, u), 190 - Math.sin(u * Math.PI) * 60 + u * 50, 0.9, u * 9); else for (let n = 0; n < 5; n++) limb([[HX, HY], [HX - 16 + n * 8, HY - 26 * Math.sin((s - 1) * 5)]], 'rgba(236,248,248,.8)', 2.4); }
      if (p.fly > 0.5) { for (let n = 0; n < 2; n++) { const u = frac(now * 0.35 + n / 2); g.beginPath(); g.ellipse(HX, HY, 8 + u * 30, 2 + u * 8, 0, 0, 6.283); g.strokeStyle = `rgba(230,244,244,${0.5 * (1 - u)})`; g.lineWidth = 1.6; g.stroke(); } }
      if (p.stick > 0.02) { const u = cl(B.p.stick && p.stick < 1 ? s / 1.6 : 1), bob = Math.sin(now * 1.4) * 1; put(lerp(200, HX + 16, u), lerp(182, HY + 4, u) - Math.sin(u * Math.PI) * 50 + bob, 1, () => { limb([[-24, 0], [22, -2]], '#7a5236', 5); limb([[4, -2], [12, -10]], '#7a5236', 3); }, (1 - u) * 5 + 0.06); }
      if (up > 0.02 && held < 0.98) { const d = 1 - up; if (d > 0.05) oval(HX - 10, HY + 6, 16 * up + 4, 5 * up + 1.5, `rgba(26,52,66,${0.6 * up})`); iron(HX - 10, HY + d * 12 + Math.sin(now * 1.7) * 1.2, lerp(0.7, 1, up), -0.08, (up - 0.35) * 1.6 * (held > 0.02 ? 0.999 - held : 1)); if (up > 0.7) { limb([[HX - 26, HY + 6], [HX + 8, HY + 6]], 'rgba(235,248,248,.85)', 2.2); oval(HX - 10, HY + 8, 17, 3, 'rgba(75,139,160,.85)'); } }
      const cast = B.p.cast, pl = { cast: Object.fromEntries(Object.entries(cast).filter(([, c]) => !c.chop)), was: B.p.was };
      for (const [id, c] of Object.entries(cast)) if (c.chop && id !== 'chop') chopper(c, now, RN[id.charCodeAt(1)]);
      G.players(pl, s, now, { after: props(now) }); if (cast.chop?.chop) { if (B.p.fly) chopper(cast.chop, 0.96 / 0.62, 0, 0); else chopper(cast.chop, now, 0.2, 1); }
      if (held > 0.02 && B.p.held) iron(236 + 44, 248 - 18, 1, -0.1, held);
    });
  };

  /** 亚兰王的卧房：左边一扇关着的门 */
  const door = (x, y, h, w) => { box(x - w / 2 - 6, y - h - 6, w + 12, h + 6, '#3a2430', 2); box(x - w / 2, y - h, w, h, '#6d3f27'); for (const q of [0.2, 0.5, 0.8]) limb([[x - w / 2, y - h * q], [x + w / 2, y - h * q]], '#a8843f', 3); limb([[x, y - h], [x, y]], '#3f241a', 2); box(x - w / 2 - 4, y - h * 0.42, w + 8, 7, '#8a5a34', 2); };
  const aram = ({ s, now, p, B }) => { const v = cam(p, now); G.chamber(v, now, { time: 'dusk' }); lens(v, 1, () => { box(290, -40, 130, 280, '#8f5a4c'); box(290, 196, 130, 40, '#6f4238'); box(290, 193, 130, 4, '#c08a44'); door(346, 238, 124, 62); const m = Object.keys(B.p.cast).includes('lord2') && !B.p.cast.benhadad.from && B.p.cast.benhadad.x === 186; if (m) { box(122, 208, 48, 6, '#7a4a30', 2); for (const q of [126, 160]) box(q, 212, 5, 30, '#5a3524'); poly([[126, 207], [166, 207], [163, 202], [129, 202]], '#e8d6a8'); limb([[134, 205], [146, 203], [158, 206]], '#a8543a', 1.6); } G.players(B.p, s, now); }); };

  const road = ({ s, now, p }) => {
    const d = B0(p.dusk), v = cam(p, now); G.hills(v, now, { time: d ? 'dusk' : 'day', village: 0, dry: d ? 0.7 : 0.2 }); const t = tone(d ? 'dusk' : 'day');
    lens(v, 1, () => {
      poly([[-1600, 226], [2000, 222], [2000, 236], [-1600, 244]], t('#dcc393')); limb([[-1600, 229], [2000, 225]], t('#c0a572'), 1.6);
      const R = d ? [[30, 214, 1.5], [150, 212, 1.2], [350, 210, 1.7]] : [[70, 214, 1.4], [330, 212, 1.6], [470, 212, 1.2]];
      for (const [x, y, k] of R) { for (let n = 0; n < 5; n++) { const q = 6 + (n - 2) * 8; soldier(x + q * k, y + 1, 0.9 * k, t('#8a4f1e'), t('#8f5c3c')); } rock(x, y + 5, k * 1.1, t('#a8927a'), t('#86715a')); }
      const f = Math.sin(now * 0.8) * 0.02; person('aram', d ? 292 : 120, 290, { face: d ? -1 : 1, sit: 1, seat: 26, lean: 0.35 + f, nod: -0.25, h1: [26, -56] }); person('aram2', d ? 334 : 66, 294, { face: d ? -1 : 1, sit: 1, seat: 26, lean: 0.3, nod: -0.2, h1: [24, -50] }); for (const [x, k] of d ? [[262, 1.6], [322, 1.9]] : [[150, 1.7], [92, 1.9]]) rock(x, 300, k * 1.35, t('#9a846c'), t('#7a6650'));
      if (frac(now * 0.05) < 0.9) for (let n = 0; n < 4; n++) oval(-100 + frac(n / 4 + now * 0.03) * 700, 230 + n * 2, 22, 3, 'rgba(240,220,180,.22)');
    });
  };
  const B0 = (x) => (x > 0.5 ? 1 : 0);
  const send = ({ s, now, p, B }) => { const v = cam(p, now); G.ivory(v, now, { time: 'day' }); lens(v, 1, () => G.players(B.p, s, now)); };

  /** 夜里行军：从右边的山路下来 */
  const camp = ({ s, now, p }) => {
    const v = cam(p, now); G.hills(v, now, { time: 'night', village: 0 }); const t = tone('night'), go = p.go * 60 + now * 9;
    lens(v, 0.7, () => { for (let n = 0; n < 90; n++) { const u = frac(n / 90 + now * 0.006), x = lerp(620, -260, u), y = 196 + Math.sin(u * 9) * 8; soldier(x, y, 0.62, t(n % 2 ? '#c98a4a' : '#b8733a'), '#4a3440'); } });
    lens(v, 1, () => { poly([[-1600, 232], [2000, 226], [2000, 262], [-1600, 268]], t('#c9ae7c')); for (let n = 0; n < 34; n++) { const x = 560 - frac(n / 34 + go * 0.0022) * 1100, y = 236 + (n % 3) * 7; soldier(x, y, 1.25, n % 2 ? '#7d5a62' : '#8a6a5c', '#6a4a50'); } for (let n = 0; n < 3; n++) { const x = 520 - frac(n / 3 + go * 0.0022) * 1100; put(x, 262, 1, () => { G.chariot(0, 0, 0.72, now * 0.7, { face: -1, c: t('#a8443a'), d: t('#e0b060'), horse: '#5d5468', rider: () => person('aram', 0, 0, { k: 0.95, h1: [24, -42] }) }); }); } g.fillStyle = 'rgba(12,16,48,.08)'; g.fillRect(-1700, -900, 4000, 2600); });
  };

  /** 火的马和车，一辆 (x, y)，朝 f；很多辆，画得省 */
  const fiery = (x, y, k, now, f, a) => fade(a, () => put(x, y, k, () => {
    const w = Math.sin(now * 6 + x) * 5, h = Math.sin(now * 9 + x) * 4; poly([[-40, -4], [-54, -22 - h], [-42, -28], [-46, -46 + h], [-26, -38], [-20, -56 - h], [-10, -36], [12, -30], [12, -4]], '#e8602c'); poly([[-32, -6], [-36, -22], [-24, -30 - h * 0.6], [-14, -24], [8, -24], [8, -6]], '#ffc766'); oval(-12, -9, 10, 10, '#a83c1e'); oval(-12, -9, 6.6, 6.6, '#ffe19a');
    for (const [u, q] of [[24, w], [30, -w], [50, -w], [56, w]]) limb([[u, -20], [u + q * 0.5, -10], [u + q, -1]], '#ff9a3c', 4); oval(40, -26, 21, 9, '#ffb347'); poly([[48, -32], [60, -52], [70, -48], [60, -20]], '#ffb347'); limb([[63, -50], [75, -42]], '#ffb347', 7.4); poly([[46, -33], [56, -54], [50, -62 - h], [40, -48], [34, -52 - h], [32, -34]], '#fff0b8'); limb([[20, -30], [6, -44 + h * 0.5], [-2, -40]], '#fff0b8', 3); limb([[6, -14], [22, -22]], '#ffe19a', 2.4);
  }, 0, f));
  const HOST = []; for (let r = 0; r < 6; r++) for (let n = 0; n < 13; n++) { const w = 90 + r * 78, x = 236 + ((n - 6) / 6) * w + (RN[r * 13 + n] - 0.5) * 16; if (Math.abs(((n - 6) / 6) * w) < 20 * (r === 0)) { /* 山顶 */ } if (n % 2 === r % 2) HOST.push([x, 0, 0.3 + r * 0.055, r, RN[r * 13 + n + 100] > 0.5 ? 1 : -1, RN[r * 13 + n + 200]]); }
  const hillY = (x) => 178 - 150 * Math.exp(-(((x - 236) / 230) ** 2)) - 34 * Math.exp(-(((x + 190) / 170) ** 2)) - 44 * Math.exp(-(((x - 640) / 190) ** 2)) + Math.sin(x * 0.05) * 3;
  const dothan = ({ s, now, p, B }) => {
    const v = cam(p, now), f = p.fire, dw = p.dawn, c1 = tone('dawn'), c = (x) => blend(blend(tone('night')('#8c9a62').startsWith('rgb') ? x : x, x, 0), '#4a2a3a', 0); S.sky('dawn', v, now, { sun: null, hills: ['#8f7a92', '#7d6a80'], y: 190 }); if (dw < 0.99) { g.fillStyle = `rgba(14,18,54,${0.62 * (1 - dw)})`; g.fillRect(-1700, -900, 4000, 2600); } if (f > 0.01) { g.fillStyle = `rgba(48,14,30,${0.5 * f})`; g.fillRect(-1700, -900, 4000, 2600); }
    const mix = (a, b) => blend(blend(a, '#2b2f58', 0.62 * (1 - dw)), b, f);
    lens(v, 0.62, () => {
      if (f > 0.02) { glow(236, 80, 330, 0.75 * f, '255,140,60'); glow(236, 40, 180, 0.6 * f, '255,214,130'); }
      const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, hillY(x)]); q.push([1900, 1100]); poly(q, mix('#8f8258', '#7a3322')); const q2 = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q2.push([x, hillY(x) * 0.62 + 78 + Math.sin(x * 0.03 + 2) * 4]); q2.push([1900, 1100]); poly(q2, mix('#a29566', '#8f4026'));
      for (let n = 0; n < 46; n++) { const x = -420 + n * 28 + RN[n] * 14, y = lerp(hillY(x) + 6, 196, RN[n + 60]); if (f < 0.6) fade(1 - f * 1.6, () => { oval(x, y - 3, 6, 4.6, mix('#6c7a4c', '#7a3322')); }); }
      if (f > 0.02) for (const [x0, , k, r, d, o] of HOST) { const on = ramp(f, 0.1 + o * 0.55, 0.35 + o * 0.6), x = x0 + Math.sin(now * 0.5 + o * 9) * 5, y = lerp(hillY(x) + 4, 196, r / 6.2); fiery(x, y + Math.sin(now * 2.4 + o * 20) * 1.5, k * 1.12, now + o * 9, d, on); }
      if (f > 0.02) for (let n = 0; n < 40; n++) { const u = frac(RN[n] + now * (0.05 + RN[n + 40] * 0.05)); oval(-160 + RN[n + 80] * 800 + Math.sin(now + n) * 8, 190 - u * 260, 1.6, 1.9, `rgba(255,220,140,${f * Math.sin(u * Math.PI)})`); }
    });
    lens(v, 0.85, () => { // 平地上围城的军队
      box(-1600, 196, 3600, 1100, mix('#b8a672', '#6f3a2e')); const cl0 = p.close;
      for (let r = 0; r < 5; r++) for (let n = 0; n < 60; n++) { const i = n + r * 60, x = -520 + n * 24 + (r % 2) * 12 + RN[i] * 7, y = 200 + r * 7 + cl0 * r * 3; if (RN[i + 90] > 0.93) continue; soldier(x, y, 0.62 + r * 0.08 + cl0 * 0.12, mix(['#a8623a', '#b8803c', '#8f4a34'][i % 3], '#4a2028'), mix('#6e4a36', '#3a1820')); }
      for (const [x, y, d] of [[232, 214, -1], [370, 220, -1], [-60, 218, 1], [530, 212, -1]]) G.chariot(x, y, 0.36, now, { face: d, go: 0, c: mix('#a8443a', '#4a2028'), d: mix('#e0b060', '#8a4a30'), horse: mix('#7a5240', '#3a1c22') });
      for (const x of [20, 150, 300, 450]) S.banner(x, 226, 34, mix('#b8433a', '#5a2028'), now, 1);
    });
    lens(v, 1, () => { // 城头的平台，人站在上面
      if (f > 0.02) glow(110, 170, 190, 0.5 * f, '255,170,90'); const w = (x) => mix(x, blend(x, '#d9683a', 0.45));
      box(-1600, 240, 1808, 1000, w('#cdb287')); for (let r = 0; r < 5; r++) for (let n = 0; n < 16; n++) if (RN[r * 16 + n + 30] > 0.4) box(-420 + n * 40 + (r % 2) * 16, 250 + r * 22, 32, 16, w('#bb9e72'), 3); box(-1600, 238, 1812, 6, w('#e6cfa2'), 1);
      G.block(-60, 240, 1.7, { t: w, w: 60, h: 46, c: '#d2b182' }); poly([[-94, 160], [-94, 158], [-20, 158], [-20, 160]], w('#8f5634')); for (let n = 0; n < 3; n++) { box(160 + n * 17, 228, 11, 13, w('#dcc299'), 1); } box(156, 236, 56, 6, w('#e6cfa2'), 1);
      G.players(B.p, s, now, { after: props(now) });
      if (f > 0.3) for (const [x, y, k] of [[250, 268, 0.62], [-30, 284, 0.7]]) fiery(x, y + Math.sin(now * 2) * 2, k * 1.4, now, x > 100 ? -1 : 1, (f - 0.3) * 1.4);
    });
  };

  const blind = ({ s, now, p, B }) => { const v = cam(p, now); G.hills(v, now, { time: 'day', village: 0 }); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 22; n++) soldier(330 + n * 17 + RN[n + r * 22] * 8 - r * 30, 214 + r * 7, 0.95 + r * 0.12, ['#a8623a', '#b8803c', '#8f4a34'][(n + r) % 3], '#8f5c3c'); G.players(B.p, s, now, { after: props(now) }); }); };

  /** 一长队人跟着一根手杖，走过山谷 */
  const file = ({ s, now, p }) => {
    const e = s / 9, v = cam({ ...p, cx: p.cx + 60 - e * 120 }, now); S.sky('noon', v, now, { sun: [300, 20, 15], hills: ['#a9b596', '#93a47c'], y: 176 }); const X = 250 - e * 130, wy = (x) => 206 + Math.sin(x * 0.017) * 12;
    lens(v, 0.7, () => { S.ridge(196, 26, '#9caa6c', 0.01, 2); for (let n = 0; n < 60; n++) { const x = 470 - n * 9 - e * 40 + 200; soldier(x, 192 - 20 * Math.sin(x * 0.012 + 1), 0.5, '#9a5a34', '#7a4a34'); } });
    lens(v, 1, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, wy(x) + 8]); q.push([1900, 1100]); poly(q, '#b8a868'); const q3 = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 20) q3.push([x, wy(x) + 30]); q3.push([1900, 1100]); poly(q3, '#a4945a'); for (let n = 0; n < 16; n++) bush(-560 + n * 78, wy(-560 + n * 78) + 34, 0.7, '#7f9150');
      for (let n = 9; n >= 0; n--) { const x = X + 62 + n * 36, far = n / 9; person(n % 2 ? 'aram' : 'aram2', x, wy(x) + 22, { k: 0.72, face: -1, step: now * 5 + n * 0.9, h1: [40, -78], nod: 0.16 }); }
      person('lad', X - 44, wy(X - 44) + 24, { k: 0.72, face: -1, step: now * 5 + 2, nod: 0 }); person('elisha', X, wy(X) + 22, { k: 0.76, face: -1, step: now * 5, h1: [22, -58] }); staff(X - 17, wy(X) + 24, 74); });
  };

  /** 撒玛利亚城里，城门背后的院子 */
  const yard = ({ s, now, p, B }) => {
    const v = cam(p, now); S.sky('day', v, now, { sun: [330, 10, 14], hills: null }); const ST = '#dcc7a0', SD = '#bfa67c';
    lens(v, 1, () => {
      const up = p.see; for (let n = -9; n < 17; n++) { const x = n * 44 + 10; if (up > 0.02) person(n % 3 ? 'northguard' : 'kguard', x, 78 + (1 - up) * 40, { k: 0.6, face: x < 210 ? 1 : -1, h1: [24, -62], h2: [6, -58], nod: 0.3 }); if (up > 0.5) S.heldBow(x + (x < 210 ? 14 : -14), 78 - 37 + (1 - up) * 40, 40, x < 210 ? 0 : 1); }
      box(-1600, 62, 3600, 180, ST); for (let y = 72, r = 0; y < 236; y += 24, r++) for (let n = 0; n < 28; n++) if (RN[r * 28 + n] > 0.42) box(-620 + n * 54 + (r % 2) * 24, y, 46, 18, SD, 3); G.merlons(-1600, 1900, 62, 1.1, ST); box(-1600, 62, 3600, 4, SD);
      // 城门
      box(150, 104, 108, 136, '#a88f66', 2); box(158, 112, 92, 128, '#cfe0d8'); box(158, 206, 92, 34, '#b8a872'); const w = 46 * p.gate; for (const e of [-1, 1]) { const x = e < 0 ? 158 : 250 - w; box(x, 112, w, 128, '#8f5634'); for (const q of [130, 170, 212]) box(x, q, w, 5, '#a8843f'); } if (p.gate > 0.9) box(166, 176, 76, 8, '#6d3f27', 2);
      box(-1600, 236, 3600, 1100, '#c8ac7c'); for (let n = 0; n < 30; n++) box(-460 + RN[n] * 1300, 246 + RN[n + 30] * 50, 16, 2, '#ab8f62', 1);
      // 左边王宫的台阶
      for (let n = 0; n < 6; n++) box(-1600, 172 + n * 12, 1600 - 60 + n * 16, 14, n % 2 ? '#e6d5b2' : '#d2ba8e'); box(-190, 40, 84, 134, '#6d3f27', 2); box(-182, 48, 68, 126, '#4a3040'); for (const x of [-206, -92]) box(x - 8, 30, 16, 144, '#e6d5b2'); box(-240, 18, 190, 14, '#8f5634', 1);
      if (p.feast > 0.02) { G.players(B.p, s, now, { only: ['s1', 's2', 's3', 's4'] }); G.table(128, 246, 196, {}); const a = B.p.cast.s2; if (a?.loaf && s > 0.8) { const u = ease(cl((s - 1) / 1.6)); oval(224 - 5, 190, 7, 4, '#dca45c'); oval(lerp(226, 233, u), 189, 7, 4, '#e8b870'); } G.players(B.p, s, now, { skip: ['s1', 's2', 's3', 's4'], after: props(now) }); for (let n = 0; n < 4; n++) person(n % 2 ? 'aram' : 'aram2', 360 + n * 34, 252 + (n % 2) * 6, { sit: 1, seat: 14, legs: 'cross', face: n % 2 ? -1 : 1, h1: [20, -46] }); }
      else { for (let n = 0; n < 9; n++) person(n % 2 ? 'aram' : 'aram2', 290 + n * 25, 240 + (n % 3) * 5, { face: n % 2 ? -1 : 1, nod: lerp(0.15, -0.2, p.see), breath: Math.sin(now + n) * 0.5 }); G.players(B.p, s, now, { after: props(now) }); }
    });
  };
  const home = ({ s, now, p }) => {
    const v = cam(p, now); G.hills(v, now, { time: 'dusk', village: 1 }); const t = tone('dusk'), e = s / 8;
    lens(v, 1, () => { poly([[-1600, 230], [2000, 230], [2000, 262], [-1600, 262]], t('#dcc393')); for (let n = 0; n < 9; n++) { const x = 330 - n * 46 - e * 60 + 30; person(n % 2 ? 'aram' : 'aram2', x, 246 + (n % 2) * 6, { face: -1, k: 0.92, step: now * 4.6 + n, h1: n % 4 === 1 ? [20, -52] : null }); if (n % 4 === 1) oval(x - 19, 246 - 50, 7, 4, '#dca45c'); } });
  };

  const tents = (x0, x1, y0, rows, t, now, lit = 0) => { for (let r = 0; r < rows; r++) span(x0 + (r % 2) * 16, x1, 30 + r * 7, (x, n) => { const i = (n * 7 + r * 31) % 500; if (RN[i] > 0.88) return; const k = 0.16 + r * 0.045, y = y0 + r * 8, w = 74 * k; poly([[x - w, y], [x - w * 0.5, y - 42 * k], [x + w * 0.4, y - 48 * k], [x + w, y]], t(['#6e4a4c', '#5b4450', '#7a5a4c'][i % 3])); if (RN[i + 40] < 0.2) { const u = frac(now * 0.12 + RN[i]); oval(x + w, y - 6 - u * 26, 3 + u * 5, 3 + u * 4, `rgba(230,220,210,${0.35 * (1 - u)})`); } if (lit && RN[i + 40] < 0.24) oval(x + w * 1.2, y - 2, 1.8, 2.2, '#ffb45c'); }); };
  /** 从外面看被围的城 */
  const siege = ({ now, p }) => {
    const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 120, 17], y: 178 }); const t = tone('dusk');
    lens(v, 0.6, () => { S.ridge(198, 10, t('#a89868'), 0.01, 1); poly([[20, 214], [90, 130], [330, 126], [420, 214]], t('#b8a268')); box(92, 92, 236, 44, t('#dcc7a0')); G.merlons(90, 330, 92, 0.7, t('#dcc7a0')); for (const x of [92, 196, 304]) { box(x - 6, 78, 30, 58, t('#e6d5b2')); G.merlons(x - 7, x + 26, 78, 0.6, t('#e6d5b2')); } for (let n = 0; n < 9; n++) G.block(112 + n * 25, 94 - (n % 2) * 5, 0.5, { t, lit: n === 4 ? 1 : 0 }); box(200, 108, 20, 28, t('#5a3524')); });
    lens(v, 0.85, () => { box(-1600, 206, 3600, 1100, t('#b89c68')); tents(-620, 1060, 212, 5, t, now, 1); });
    lens(v, 1, () => { box(-1600, 256, 3600, 900, t('#a88a5a')); for (let n = 0; n < 16; n++) soldier(-160 + n * 46 + RN[n] * 16, 262 + RN[n + 9] * 8, 1.2, t('#a8623a'), t('#8f5c3c')); tent(70, 282, 0.9, 1); tent(330, 286, 1, 1); });
  };
  const market = ({ s, now, p, B }) => {
    const v = cam(p, now); G.street(v, now, { time: 'day', dry: 1 });
    lens(v, 1, () => { G.players(B.p, s, now, { only: ['sell'] }); poly([[128, 250], [220, 250], [232, 264], [120, 264]], '#a8543a'); for (const [x, y] of [[150, 252], [208, 256]]) { oval(x, y - 9, 14, 4, '#5a4030'); poly([[x - 14, y - 9], [x + 14, y - 9], [x + 10, y + 2], [x - 10, y + 2]], '#b58a56'); }
      // 天平：一边是盖着布的一样东西，一边是一堆银子
      limb([[180, 256], [180, 206]], '#8a6a3a', 3); limb([[156, 214], [204, 204]], '#a8843f', 3); for (const [x, y] of [[156, 214], [204, 204]]) { limb([[x - 9, y + 20], [x, y], [x + 9, y + 20]], '#a8843f', 1.2); oval(x, y + 21, 11, 3, '#a8843f'); } for (let n = 0; n < 7; n++) oval(149 + (n % 4) * 5, 231 - Math.floor(n / 4) * 4, 3.4, 2.4, '#dfe6ea'); poly([[195, 224], [198, 214], [205, 211], [212, 217], [213, 225]], '#8a7a68'); limb([[196, 221], [210, 219]], '#6f6050', 1.4);
      G.players(B.p, s, now, { only: ['buy'] }); });
  };
  const ramp1 = ({ s, now, p, B }) => {
    const v = cam(p, now); S.sky('noon', v, now, { sun: [80, 20, 16], hills: ['#c0a888', '#a8906c'], y: 120 }); const T = (x) => x;
    lens(v, 0.6, () => { box(-1600, 114, 3600, 900, '#c9ab74'); tents(-620, 1060, 118, 4, T, now); });
    lens(v, 1, () => {
      box(-1600, 134, 3600, 20, '#dcc7a0'); G.merlons(-1600, 1900, 135, 1.2, '#dcc7a0');
      const K0 = Object.keys(B.p.cast), hi = K0.filter((k) => k === 'king' || k === 'g1');
      G.players(B.p, s, now, { only: hi, after: (id, hx, hy, f, k, c, X, Y) => { if (id !== 'king' || p.tear < 0.03) return; const q = p.tear; put(X, Y, 1, () => { poly([[1 - 5 * q, -80], [3 + 6 * q, -80], [3 + 5 * q, -54], [2, -36], [1 - 4 * q, -54]], '#8f7a56'); for (let n = 0; n < 5; n++) limb([[-2 * q, -76 + n * 7], [5 * q, -75 + n * 7]], '#6f5c3e', 1); limb([[1 - 6 * q, -81], [1 - 5 * q, -54], [2, -34]], '#5e376b', 2.4); limb([[3 + 7 * q, -80], [3 + 6 * q, -54], [2, -34]], '#5e376b', 2.4); }, 0, f); const h = B.p.cast.king; if (h.h1 && h.h1[0] < 25) { const w = '#a26a44'; limb([[X + f * 6, Y - 76], [X + f * 22, Y - 60], [X + f * 11, Y - 66]], '#7c4a8c', 8); oval(X + f * 11, Y - 66, 4, 4, w); } } });
      box(-1600, 150, 3600, 92, '#c9b084'); for (let y = 158, r = 0; y < 236; y += 20, r++) for (let n = 0; n < 32; n++) if (RN[r * 32 + n + 200] > 0.4) box(-620 + n * 48 + (r % 2) * 20, y, 40, 15, '#b89d70', 3); box(-1600, 148, 3600, 5, '#e6d5b2');
      box(-1600, 238, 3600, 1100, '#b89a6c'); for (let n = 0; n < 11; n++) box(392 + n * 13, 150 + n * 8.4, 300, 9, n % 2 ? '#d2ba8e' : '#c2a878');
      G.players(B.p, s, now, { skip: hi });
    });
  };
  const eve = ({ s, now, p, B }) => { const v = cam(p, now); G.cottage(v, now, { time: 'dusk', fire: 0, lamp: 0.85 + 0.12 * Math.sin(now * 5), door: p.door }); lens(v, 1, () => { limb([[268, 246], [268, 226]], '#6d3f27', 5); box(252, 218, 36, 6, '#8a6040', 2); if (p.door < 0.5 && B.p.cast.e1?.lean) box(6, 178 + Math.sin(now * 14) * (s > 4 ? 1.4 : 0.3), 56, 7, '#6d3f27', 2); G.players(B.p, s, now); }); };
  const lane = ({ s, now, p, B }) => { const v = cam(p, now); G.street(v, now, { time: 'dusk' }); lens(v, 1, () => { box(299, 148, 34, 88, '#7a5236'); limb([[299, 192], [333, 192]], '#a8843f', 3); glow(316, 236, 40, 0.4); limb([[300, 236], [332, 236]], '#ffcf82', 2.4); G.players(B.p, s, now, { after: (id, x, y, f, k, c) => { if (id === 'm') { limb([[x, y], [x + f * 30, y - 18]], '#d8dfe4', 3.4); limb([[x - f * 2, y - 5], [x + f * 4, y + 5]], '#c9a04a', 3); } } }); g.fillStyle = 'rgba(12,16,48,.04)'; g.fillRect(-1700, -900, 4000, 2600); }); };

  return paint({ house, river, bank: river, aram, road, send, camp, dothan, blind, file, yard, home, siege, market, ramp: ramp1, eve, lane });
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
