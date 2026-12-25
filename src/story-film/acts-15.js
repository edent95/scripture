// 《使徒行传》第 15 章，「讲成故事」的写法：桌边忽然多出来的一个条件，一场争到耶路撒冷的大争论，一封信；然后，一直站在同一边的两个朋友分开了。
// 人物长相在 bible-stage.js 与 acts-stage.js。p 里的 cx、cy、z 是镜头；cast 是这一刻在场的人（位置、姿势），上一刻也在的人自己走过去。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage, travels } from './acts-stage.js';

const MORE = {
  ...ACTS_FOLK,
  judean: { ...FOLK.elder, top: '#4f5a70', cloth: '#4f5a70', shade: '#3a4356', sash: '#d9c08a', wrap: '#efe6d2', band: '#4f5a70', beard: '#6a625c' }, judean2: { ...FOLK.man, top: '#6f4a4a', cloth: '#6f4a4a', shade: '#553636', sash: '#d9c08a', wrap: '#e2d6bc', band: '#553636', beard: '#2a1c1a' }, judean3: { ...FOLK.man, top: '#7a7458', cloth: '#7a7458', shade: '#5c5742', sash: '#efe6d2', wrap: '#d8ccb0', band: '#5c5742', beard: '#4a3a30' },
  judas: { ...FOLK.man, top: '#5f7a4a', cloth: '#5f7a4a', shade: '#475d36', sash: '#e6d3a0', hair: '#5a4a40', beard: '#5a4a40' },
  woman3: { ...FOLK.woman, wrap: '#ecd9b0', band: '#957038', top: '#b98a4a', cloth: '#b98a4a', shade: '#957038' },
};
/** 桌边的座位：人坐在桌子后面 */
const at = (w, x, o = {}) => ({ w, x, y: 244, on: 'stool', h1: [22, -52], h2: [16, -50], ...o });
const TABLE = [at('romanj', 14), at('man', 58, { f: -1 }), at('cretan', 100), at('paul', 150), at('barnabas', 194, { f: -1 }), at('parthian', 240), at('elder', 284, { f: -1 }), at('citywoman', 326, { f: -1 })];
const swap = (list, o) => list.map((a) => ({ ...a, ...(o[a.w] ?? o.all) }));
const JUDEANS = (x, talk) => [{ w: 'judean', x, y: 240, f: -1, h1: [26, -72], talk }, { w: 'judean2', x: x + 38, y: 240, f: -1 }, { w: 'judean3', x: x + 72, y: 240, f: -1, h1: [12, -58] }];
const ARGUE = [...swap(TABLE.filter((a) => a.w !== 'paul' && a.w !== 'barnabas'), { all: { nod: 0.2 } }), { w: 'paul', x: 150, y: 240, h1: [34, -74], talk: 1, lean: 0.12 }, { w: 'barnabas', x: 194, y: 240, h1: [30, -58], talk: 1 }];
/** 耶路撒冷楼上：围着坐的人 */
const fl = (w, x, f = 1, o = {}) => ({ w, x, y: 246, f, on: 'floor', ...o });
const RING = [fl('james', 6), fl('john', 44), fl('andrew', -32), fl('jbrother', 286, -1), fl('gent', 0), fl('elder', 326, -1), fl('silas', 364, -1), fl('judas', 402, -1)].filter((a) => a.w !== 'gent');
const PHARISEES = [{ w: 'judean', x: 252, y: 238, f: -1, h1: [28, -70] }, { w: 'judean2', x: 214, y: 236, f: -1 }].reverse();
const seatPh = [fl('judean', 250, -1, { y: 240 }), fl('judean2', 214, -1, { y: 238 })];
const ringNo = (...no) => RING.filter((a) => !no.includes(a.w));
const PB = [fl('paul', 116, 1, { y: 248 }), fl('barnabas', 150, 1, { y: 250 })];

const L0 = { cx: 200, cy: 138, z: 1 };
const START = {
  table: { ...L0, z: 0.9, night: 0, loaf: 0, hold: 0 }, tableGlad: { ...L0, night: 1, loaf: 0, hold: 0 }, tell: { ...L0 }, feet: { ...L0 }, feetOff: { ...L0 }, coast: { ...L0 },
  tableNight: { ...L0, night: 1, loaf: 0, hold: 0 }, upperDusk: { ...L0, sun: 0, dusk: 0.5 }, upperNight: { ...L0, sun: 0, dusk: 1 },
  jeru: { ...L0 }, arrive: { ...L0 }, four: { ...L0 }, upper: { ...L0, sun: 0, dusk: 0 }, corn: { ...L0, light: 0 }, ox: { ...L0, go: 0 }, yokeGate: { ...L0, down: 0 }, tent: { ...L0, up: 0, day: 0 }, syn: { ...L0 },
  letter: { ...L0, n: 0, mark: 0, names: 0, roll: 0 }, yard: { ...L0, arms: 0 }, sandal: { ...L0, stop: 0 }, two: { ...L0, night: 0 }, memory: { ...L0 }, out: { ...L0, loud: 0 }, sea: { ...L0 }, fork: { ...L0, go: 0 }, two2: { ...L0 }, lystra: { ...L0 },
};
export const BEATS = chain(START, [
  ['长桌边坐得满满的', 'table', 7, { cx: 168, cy: 168, z: 1.08, loaf: 0.5, cast: TABLE }],
  ['保罗和巴拿巴挨着坐', 'table', 7, { cx: 174, cy: 172, z: 2, loaf: 1, cast: TABLE }],
  ['是从犹太来的', 'table', 7, { cx: 262, cy: 152, z: 1.1, loaf: 1.4, cast: [...TABLE, ...JUDEANS(382).map((a) => ({ ...a, from: a.x + 190, h1: undefined }))] }],
  ['照摩西的规矩受割礼', 'table', 8, { cx: 356, cy: 156, z: 1.65, cast: [...swap(TABLE, { all: {}, elder: { f: 1 }, citywoman: { f: 1 } }), ...JUDEANS(382, 1)] }],
  ['传饼的手停住了', 'table', 5, { cx: 118, cy: 188, z: 2.9, hold: 1, cast: [...swap(TABLE, { all: { f: 1 }, cretan: { h1: [34, -56] } }), ...JUDEANS(382)] }],
  ['低头看着桌面', 'table', 6, { cx: 60, cy: 168, z: 1.75, cast: [...swap(TABLE, { all: { nod: 0.42 }, paul: { f: 1 }, barnabas: { f: 1 } }), ...JUDEANS(382)] }],
  ['灯油都添了两回', 'tableNight', 8, { cx: 226, cy: 158, z: 1.2, night: 1, hold: 0, cast: [...ARGUE, ...JUDEANS(372, 1)] }],
  ['谁也说服不了谁', 'jeru', 8, { cx: 170, cy: 150, z: 0.95, far: 1, cast: [{ w: 'paul', x: 150, pack: 1, walk: 0 }, { w: 'barnabas', x: 196, pack: 1, walk: 1 }, { w: 'cretan', x: 100, pack: 1, walk: 2 }, { w: 'man', x: 56, walk: 3 }] }],
  ['路上经过腓尼基', 'tell', 8, { cx: 200, cy: 156, z: 1.25, cast: [{ w: 'paul', x: 176, y: 238, talk: 1, h1: [34, -76] }, { w: 'barnabas', x: 134, y: 238, h1: [14, -50] }, fl('woman', 238, -1), fl('man2', 272, -1, { h1: [22, -48] }), fl('woman3', 306, -1), { w: 'child', x: 336, y: 244, f: -1, k: 0.7, h1: [14, -96], h2: [6, -92] }, { w: 'elder', x: 366, y: 240, f: -1 }] }],
  ['步子早就一样大了', 'feet', 7, { cx: 200, cy: 168, z: 1.15 }],
  ['耶路撒冷到了', 'arrive', 7, { cx: 196, cy: 146, z: 1.02 }],
  ['一件一件讲出来', 'upper', 7, { cx: 180, cy: 156, z: 1.2, cast: [...ringNo('jbrother'), fl('jbrother', 292, -1), ...seatPh, { w: 'paul', x: 126, y: 246, talk: 1, h1: [32, -72] }, { w: 'barnabas', x: 164, y: 248, h1: [16, -52] }].filter((a) => a.w !== 'silas' || 1) }],
  ['从前是法利赛人', 'upper', 7, { cx: 226, cy: 152, z: 1.5, cast: [...RING, ...PHARISEES, { w: 'paul', x: 126, y: 246 }, { w: 'barnabas', x: 164, y: 248 }] }],
  ['必须给外族人行割礼', 'upper', 7, { cx: 242, cy: 152, z: 2.1, cast: [...RING, { ...PHARISEES[0], h1: [16, -56] }, { ...PHARISEES[1], talk: 1, h1: [34, -76], lean: 0.08 }, { w: 'paul', x: 126, y: 246 }, { w: 'barnabas', x: 164, y: 248 }] }],
  ['又是那句话', 'upper', 6, { cx: 142, cy: 148, z: 2.35, cast: [...RING, ...PHARISEES, { w: 'paul', x: 126, y: 246, nod: 0.3 }, { w: 'barnabas', x: 164, y: 248, f: -1, h1: [26, -66] }] }],
  ['使徒和长老就关上门', 'upper', 7, { cx: 190, cy: 140, z: 0.86, cast: [...RING, fl('peter', 78, 1, { y: 240 }), ...seatPh, ...PB] }],
  ['辩论了很久', 'upper', 8, { cx: 200, cy: 138, z: 1, sun: 1, cast: [...RING, { ...PHARISEES[0], on: 'floor', h1: undefined }, { ...PHARISEES[1], talk: 1 }, { w: 'peter', x: 78, y: 240, on: 'floor', nod: 0.2 }, { ...PB[0], talk: 1, h1: [30, -56] }, PB[1]] }],
  ['后来彼得站了起来', 'upperDusk', 7, { cx: 130, cy: 150, z: 1.55, sun: 1, cast: [...RING, ...seatPh, { w: 'peter', x: 78, y: 240, h1: [12, -50] }, ...PB] }],
  ['很早以前上帝就在你们当中', 'upperDusk', 7, { cx: 92, cy: 140, z: 2.2, cast: [...RING, ...seatPh, { w: 'peter', x: 78, y: 240, h1: [26, -74], talk: 1 }, ...PB] }],
  ['跟给自己人一样', 'corn', 8, { cx: 206, cy: 146, z: 1.15, light: 1, cast: [{ w: 'peter', x: 88, y: 240, lean: -0.08, h1: [28, -72] }, { w: 'cornelius', x: 200, y: 244, on: 'knee', f: -1, h1: [20, -78], h2: [16, -74], nod: -0.2 }, { w: 'citywoman', x: 246, y: 242, on: 'knee', f: -1, h1: [18, -74], nod: -0.15 }, { w: 'roman', x: 290, y: 240, f: -1, h1: [22, -92], h2: [8, -96], nod: -0.2 }, { w: 'child', x: 322, y: 242, k: 0.7, f: -1, h1: [20, -98], h2: [10, -100], nod: -0.2 }, { w: 'servant', x: 356, y: 240, f: -1, h1: [18, -88] }] }],
  ['你们现在为什么试探上帝', 'upperDusk', 7, { cx: 196, cy: 146, z: 1.62, cast: [...ringNo(), { w: 'peter', x: 150, y: 238, from: 78, h1: [36, -70], talk: 1, lean: 0.1 }, ...seatPh.map((a) => ({ ...a, nod: 0.25 })), ...PB.map((a) => ({ ...a, x: a.x - 14 }))] }],
  ['想想一头老牛', 'ox', 8, { cx: 196, cy: 170, z: 1.12, go: 1 }],
  ['把那副木架从牛身上卸下来', 'yokeGate', 7, { cx: 214, cy: 168, z: 1.75, cast: [{ w: 'judean2', x: 170, y: 242, from: 96, h1: [32, -72], h2: [30, -72], hold: 'yoke', carry: 1 }, { w: 'cretan', x: 246, y: 242, f: -1, pack: 1, h1: [10, -56] }] }],
  ['我们是靠主耶稣的恩典得救', 'yokeGate', 7, { cx: 214, cy: 150, z: 1.05, down: 1, cast: [{ w: 'peter', x: 118, y: 242, h1: [28, -76] }, { w: 'cretan', x: 176, y: 242, f: -1, pack: 1, h1: [22, -62] }] }],
  ['这一个刚停，那一个就接上', 'upperDusk', 7, { cx: 150, cy: 148, z: 1.85, cast: [...RING, fl('peter', 78, 1, { y: 240 }), ...seatPh, { w: 'paul', x: 128, y: 246, f: 1, talk: 1, h1: [30, -76] }, { w: 'barnabas', x: 168, y: 246, talk: 1, h1: [30, -66] }] }],
  ['耶路撒冷教会带头的人', 'upperNight', 7, { cx: 268, cy: 146, z: 1.6, cast: [...ringNo('jbrother'), { w: 'jbrother', x: 290, y: 242, f: -1, talk: 1, h1: [24, -68] }, fl('peter', 78, 1, { y: 240 }), ...seatPh, ...PB] }],
  ['又一根柱子一根柱子立起来', 'tent', 9, { cx: 200, cy: 146, z: 0.88, up: 1, day: 1 }],
  ['不要为难那些归向上帝的外族人', 'upperNight', 7, { cx: 276, cy: 138, z: 2.2, cast: [...ringNo('jbrother'), { w: 'jbrother', x: 290, y: 242, f: -1, h1: [34, -62], h2: [28, -58] }, fl('peter', 78, 1, { y: 240 }), ...seatPh, ...PB] }],
  ['吩咐他们远离四样', 'four', 8, { cx: 212, cy: 172, z: 1.16 }],
  ['割礼不在里面', 'upperNight', 7, { cx: 132, cy: 176, z: 2.3, cast: [...ringNo('jbrother'), { w: 'jbrother', x: 290, y: 242, f: -1 }, fl('peter', 78, 1, { y: 240 }), ...seatPh, { ...PB[0], nod: -0.12 }, { ...PB[1], f: -1, h1: [26, -42] }] }],
  ['每个安息日在会堂里', 'syn', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['跟保罗、巴拿巴一起去送信', 'upperNight', 7, { cx: 196, cy: 146, z: 1.3, cast: [...ringNo('jbrother', 'silas', 'judas'), { w: 'jbrother', x: 306, y: 242, f: -1, h1: [30, -58] }, fl('peter', 78, 1, { y: 240 }), { w: 'judas', x: 262, y: 244, f: -1 }, { w: 'silas', x: 222, y: 244, f: -1, h1: [22, -56] }, { w: 'paul', x: 126, y: 246 }, { w: 'barnabas', x: 164, y: 248, h1: [30, -58] }] }],
  ['有人铺开一张纸', 'letter', 6, { cx: 200, cy: 150, z: 1.05, n: 0.6 }],
  ['第一句是问好', 'letter', 7, { cx: 190, cy: 132, z: 1.35, n: 2 }],
  ['开头用的是「弟兄」', 'letter', 6, { cx: 236, cy: 112, z: 2.6, n: 2, mark: 1 }],
  ['两个名字挨在一起', 'letter', 7, { cx: 190, cy: 166, z: 2.5, n: 5, mark: 0, names: 1 }],
  ['下面写的，就是那四样', 'letter', 7, { cx: 200, cy: 176, z: 1.5, n: 9, names: 0 }],
  ['信卷起来，系上一根绳子', 'letter', 7, { cx: 200, cy: 150, z: 1.15, n: 9, roll: 1 }],
  ['屋里站不下', 'yard', 7, { cx: 200, cy: 146, z: 0.9, cast: [{ w: 'judas', x: 222, y: 238, from: 480, f: -1 }, { w: 'silas', x: 186, y: 238, from: 440, f: -1, hold: 'roll', h1: [22, -54], carry: 1 }, { w: 'paul', x: 270, y: 238, from: 520, f: -1 }, { w: 'barnabas', x: 306, y: 238, from: 556, f: -1 }] }],
  ['一个人念，所有的人听', 'yard', 7, { cx: 186, cy: 150, z: 1.7, cast: [{ w: 'silas', x: 186, y: 238, f: -1 }, { w: 'judas', x: 222, y: 238, f: -1 }, { w: 'paul', x: 270, y: 238, f: -1 }, { w: 'barnabas', x: 306, y: 238, f: -1 }, { w: 'cretan', x: 140, y: 240, h1: [24, -66], h2: [18, -62], hold: 'scroll', nod: 0.25 }, { w: 'romanj', x: 96, y: 242, lean: 0.12 }, { w: 'citywoman', x: 62, y: 244 }] }],
  ['大家都欢喜起来', 'yard', 7, { cx: 190, cy: 142, z: 1.08, arms: 1, cast: [{ w: 'silas', x: 186, y: 238, f: -1, h1: [20, -92], talk: 1 }, { w: 'judas', x: 222, y: 238, f: -1, h1: [20, -80] }, { w: 'paul', x: 268, y: 238, f: 1, h1: [32, -72] }, { w: 'barnabas', x: 306, y: 238, f: -1, h1: [32, -74], h2: [20, -96] }, { w: 'cretan', x: 140, y: 240, h1: [12, -112], h2: [4, -108], talk: 1 }, { w: 'romanj', x: 96, y: 242, h1: [32, -74], h2: [26, -70] }, { w: 'citywoman', x: 62, y: 244, h1: [30, -72], h2: [10, -102] }] }],
  ['没有一只手停下来', 'tableGlad', 7, { cx: 180, cy: 160, z: 1.2, loaf: 1.9, cast: swap(TABLE, { all: { talk: 1 } }) }],
  ['弟兄们才送他们平平安安地回去', 'yard', 7, { cx: 260, cy: 150, z: 1.2, arms: 0, cast: [{ w: 'judas', x: 356, y: 240, from: 262, pack: 1 }, { w: 'silas', x: 316, y: 240, from: 222, pack: 1 }, { w: 'paul', x: 176, y: 238, h1: [22, -96], talk: 1 }, { w: 'barnabas', x: 212, y: 240, h1: [20, -90] }, { w: 'cretan', x: 136, y: 240, h1: [16, -92] }, { w: 'romanj', x: 98, y: 242 }] }],
  ['又把那双旧鞋拿了出来', 'sandal', 6, { cx: 206, cy: 168, z: 1.25 }],
  ['去从前走过的每一座城', 'two', 7, { cx: 200, cy: 150, z: 1.35, cast: [{ w: 'paul', x: 150, y: 244, on: 'stool', hold: 'sandal', h1: [26, -62], h2: [22, -54] }, { w: 'barnabas', x: 246, y: 242, f: -1, h1: [14, -52] }] }],
  ['巴拿巴想再带上一个人', 'two', 7, { cx: 160, cy: 148, z: 1.25, cast: [{ w: 'mark', x: 28, y: 238, from: -60, pack: 1 }, { w: 'paul', x: 150, y: 244, on: 'stool', hold: 'sandal', h1: [26, -62], h2: [22, -54] }, { w: 'barnabas', x: 238, y: 242, f: -1, h1: [34, -72] }] }],
  ['走到旁非利亚', 'memory', 9, { cx: 200, cy: 142, z: 0.95 }],
  ['保罗说，不该带他', 'two', 7, { cx: 200, cy: 148, z: 1.55, night: 0.5, cast: [{ w: 'paul', x: 150, y: 242, h1: [30, -56], talk: 1 }, { w: 'barnabas', x: 250, y: 242, f: -1, h1: [32, -66], talk: 1 }] }],
  ['马可站在门外', 'out', 7, { cx: 190, cy: 152, z: 1.3, loud: 1 }],
  ['只剩他们两个', 'two', 7, { cx: 200, cy: 142, z: 0.88, night: 1, tb: 1, cast: [{ w: 'paul', x: 122, y: 242, lean: 0.16, h1: [30, -46], h2: [26, -46] }, { w: 'barnabas', x: 284, y: 242, f: -1, lean: 0.16, h1: [30, -46], h2: [26, -46] }] }],
  ['以致彼此分开', 'two', 7, { cx: 200, cy: 148, z: 1.25, night: 1, tb: 1, cast: [{ w: 'paul', x: 122, y: 242, f: -1, nod: 0.3 }, { w: 'barnabas', x: 284, y: 242, f: 1, nod: 0.3 }] }],
  ['坐船往塞浦路斯去', 'sea', 8, { cx: 200, cy: 138, z: 1.1 }],
  ['保罗选了西拉', 'yard', 7, { cx: 206, cy: 148, z: 1.55, arms: 0, bare: 1, cast: [{ w: 'paul', x: 190, y: 238, pack: 1, nod: 0.3 }, { w: 'silas', x: 236, y: 238, f: -1, pack: 1, nod: 0.3 }, { w: 'cretan', x: 146, y: 240, h1: [36, -76], h2: [30, -72] }, { w: 'romanj', x: 280, y: 240, f: -1, h1: [36, -76], h2: [30, -72] }, { w: 'citywoman', x: 108, y: 242, h1: [16, -56], h2: [14, -54], nod: 0.25 }] }],
  ['现在四个人，走两条路', 'fork', 9, { cx: 200, cy: 140, z: 0.95, go: 1 }],
  ['旁边换了人', 'two2', 7, { cx: 200, cy: 148, z: 1.6, m: 0, cast: [{ w: 'paul', x: 176, y: 242, walk: 0, v: 5.6, nod: 0.05, pack: 1 }, { w: 'silas', x: 232, y: 240, walk: 1.9, v: 6.7, pack: 1 }] }],
  ['步子慢慢对上了', 'two2', 7, { cx: 220, cy: 150, z: 1.05, m: 1, cast: [{ w: 'paul', x: 150, y: 242, walk: 0, v: 5.8, pack: 1 }, { w: 'silas', x: 202, y: 240, walk: 1, v: 6.1, pack: 1 }] }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), A = actsStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, tent, tree } = S, { mix, tone } = A;
  const T = travels(S, A, K, BEATS, { ...FOLK, ...MORE }), { play, room, board, road, foot, yoke, wrapN } = T;
  /** 桌上那张饼：u 0 → 2 从左边传到右边 */
  const passing = (u, now) => { const x = lerp(36, 352, cl(u / 2)); A.loaf(x, 189 + Math.sin(now * 2) * 0.8 - Math.abs(Math.sin(u * 9)) * 3, 1.15); };
  const tableSet = (X, night) => { const { now, p } = X, v = cam(p, now); room(v, now, { time: night > 0.5 ? 'night' : 'day', lit: 1, wall: '#d6a878', door: 440, wins: [70, 270], shelf: null, rug: null }); lens(v, 1, () => { const l = X.B.p.cast, seated = l.filter((a) => a.on === 'stool'), up = l.filter((a) => a.on !== 'stool'); const was = BEATS[BEATS.indexOf(X.B) - 1]; play(X, seated, was?.set === X.B.set ? was.p.cast : null); const far = up.filter((a) => a.w === 'paul' || a.w === 'barnabas'); play(X, far); board(-20, 352, now, { dk: night > 0.5 ? 0.22 : 0 }); if (night > 0.5) S.oil(216, 200, 1.1, now); else if (p.hold < 0.02) passing(p.loaf, now); play(X, up.filter((a) => !far.includes(a))); if (p.hold > 0.02) A.loaf(137, 184, 1.1); }); };
  const letterLine = (y, seed, w, col = 'rgba(74,48,40,.82)', lw = 1.7) => { for (let x = 112, n = 0; x < 112 + w; n++) { const l = 9 + RN[(n * 3 + seed * 17) % 590] * 16; g.beginPath(); g.moveTo(x, y); for (let q = 0; q <= l; q += 3) g.lineTo(x + q, y + Math.sin(q * 1.4 + n * 2 + seed) * 2.4 * (0.5 + RN[(n + q) % 300])); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(); x += l + 6; } };
  const cypress = (x, y, k, c) => put(x, y, k, () => { g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-14, -40, 0, -92); g.quadraticCurveTo(14, -40, 9, 0); g.fillStyle = c; g.fill(); });

  return {
    /** 安提阿：长桌，犹太人和外族人坐在一起 */
    table: (X) => tableSet(X, 0), tableNight: (X) => tableSet(X, 1), tableGlad: (X) => tableSet(X, 1),
    /** 出城上路 */
    jeru(X) { const { now, p } = X, v = cam(p, now); road(v, now, { time: 'dawn', town: 0 }); lens(v, 1, () => play(X)); },
    /** 路边的树底下，讲给人听 */
    tell(X) { const { now, p } = X, v = cam(p, now); sky('day', v, now, { sun: [60, 20, 15], hills: null }); lens(v, 0.35, () => { box(-1500, 168, 3400, 60, '#4f93b0'); for (let n = 0; n < 24; n++) limb([[-460 + n * 60, 176 + (n % 3) * 7], [-440 + n * 60, 176 + (n % 3) * 7]], 'rgba(230,244,246,.55)', 1.5); put(300 + ((now * 3) % 60), 178, 0.2, () => S.ship(0, 0, 1, { now })); }); lens(v, 0.7, () => { S.ridge(206, 10, '#a9b07a', 0.012, 2); for (const [x, k] of [[-120, 0.9], [-60, 0.8], [440, 0.9], [510, 0.8]]) house(x, 208, k); }); lens(v, 1, () => { flat(222, '#d3b987'); tree(400, 232, 1.5); poly([[210, 236], [480, 232], [520, 262], [190, 262]], 'rgba(60,50,60,.16)'); for (let n = 0; n < 18; n++) oval(-200 + RN[n] * 800, 246 + RN[n + 20] * 60, 8, 2, 'rgba(110,80,50,.2)'); play(X); }); },
    /** 两双脚，一样大的步子 */
    feet({ now, p }) { const v = cam(p, now); road(v, now * 1.5, { time: 'day', ground: '#d3b987' }); lens(v, 1, () => { S.dust(256, now, 0.2, '236,210,164'); foot(262, 240, 0, now, '#ad7449', '#5f8f7a', '#7d5236'); foot(142, 252, 0, now, '#a26a44', '#8f6a3f', '#744a30'); }); },
    /** 耶路撒冷：门前有人迎出来 */
    arrive(X) { const { now, p, s } = X, v = cam(p, now); A.street(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { person('john', 318, 214, { face: -1, k: 0.94, h1: [30, -72 + Math.sin(now * 2) * 3] }); person('elder', 372, 214, { face: -1, k: 0.94 }); play({ ...X, B: { p: { cast: [] } } }, [{ w: 'cretan', x: 34, from: -60, pack: 1 }, { w: 'barnabas', x: 92, from: -10, pack: 1 }, { w: 'paul', x: 156, from: 40, pack: 1, h1: [30, -66] }, { w: 'peter', x: 224, from: 280, f: -1, h1: [32, -70], h2: [26, -62] }, { w: 'jbrother', x: 268, from: 330, f: -1, h1: [24, -60] }]); }); },
    /** 耶路撒冷楼上的屋子：围坐着商议。sun 太阳光走过地面；dusk 天慢慢黑 */
    upper: (X) => upper(X), upperDusk: (X) => upper(X), upperNight: (X) => upper(X),
    /** 从前，罗马军官的家：光落在外族人身上 */
    corn(X) { const { now, p, s } = X, v = cam(p, now); room(v, now, { time: 'day', wall: '#c9a08c', base: '#8f4a44', wins: [160, 330], shelf: null, rug: '#5f7f9f' }); lens(v, 1, () => { for (const x of [250, 430]) A.pillar(x, 230, 230, 20); S.above(268, 236, p.light, now, '255,236,180'); play(X); fade(ramp(s, 1, 2.4), () => { for (const [x, y] of [[196, 150], [242, 150], [286, 122], [320, 156], [352, 122]]) glow(x, y, 34, 0.55 + 0.12 * Math.sin(now * 2 + x), '255,232,170'); }); }); },
    /** 老牛拉犁：脖子上磨掉一圈毛 */
    ox({ now, p }) {
      const v = cam(p, now), t = now * 14; sky('dusk', v, now, { sun: [80, 120, 18], hills: ['#8f6a80', '#7a6a62'], y: 190 }); lens(v, 0.75, () => { flat(206, '#a5805a'); for (let n = 0; n < 9; n++) S.bush(wrapN(n * 200 - t * 0.7, 1800) - 760, 214, 1, '#6f7a52'); });
      lens(v, 1, () => {
        flat(220, '#8a5f42'); for (let r = 0; r < 5; r++) limb([[-1600, 262 + r * 13], [1900, 262 + r * 13]], '#74492f', 4); for (let n = 0; n < 40; n++) oval(wrapN(n * 46 - t, 1800) - 760, 246 + (n % 5) * 14, 8, 3, n % 2 ? '#9c7050' : '#6b4430');
        limb([[60, 214], [118, 246], [206, 200]], '#6b4a32', 6); poly([[108, 236], [140, 250], [112, 262]], '#8a8f98');
        put(248, 244, 1.5, () => { const w = (o) => Math.sin(now * 2.6 + o) * 7, C = '#b08a62', D = '#8f6c4a'; for (const [u, o] of [[-26, 0], [20, 2.2]]) limb([[u, -28], [u + w(o) * 0.4, -14], [u + w(o), -1]], D, 7); oval(0, -38, 38, 17, C); oval(26, -46, 17, 14, C); for (const [u, o] of [[-20, 3.1], [27, 5.2]]) limb([[u, -28], [u + w(o) * 0.4, -14], [u + w(o), -1]], C, 7.4); limb([[-37, -44], [-45, -30], [-44, -12]], D, 3); const q = Math.sin(now * 2.6) * 1.6; limb([[34, -46], [52, -36 + q]], C, 17); oval(60, -30 + q, 11, 8, C); oval(68, -27 + q, 5.6, 5.4, '#d9bd98'); limb([[52, -42 + q], [50, -54 + q], [58, -60 + q]], '#efe6d2', 3.6); oval(45, -37 + q, 7, 3.4, D, 0.5); oval(60, -34 + q, 1.8, 1.8, '#2a1a1a'); oval(71, -28 + q, 1.2, 1.2, '#7a5a44'); limb([[37, -57], [44, -30]], '#dca58c', 7); limb([[33, -56], [40, -29]], '#e8bfa4', 2.4); put(36, -58, 0.56, () => { limb([[-18, 2], [0, -6], [18, 2]], '#5d3823', 13); limb([[-18, 0], [0, -8], [18, 0]], '#8a5a34', 9); }); limb([[30, -54], [-32, -30]], '#d9b878', 2); });
        limb([[206, 200], [298, 160]], '#d9b878', 2); person('man', 40, 246, { step: now * 3.4, h1: [28, -44], h2: [24, -40], lean: 0.16 });
      });
    },
    /** 门口：有人把那副木架抬到刚进门的人面前；后来木架放在地上 */
    yokeGate(X) { const { now, p } = X, v = cam(p, now); road(v, 0, { time: 'day', ground: '#d6bd90' }); lens(v, 1, () => { const c = '#d9c096', d = '#b89c72'; for (const x of [292, 420]) { box(x, 92, 40, 142, c); box(x + 28, 92, 12, 142, d); } box(282, 74, 188, 24, c); box(282, 74, 188, 6, '#eadab4'); for (let n = 0; n < 6; n++) box(286 + n * 32, 62, 20, 13, c); for (let n = 0; n < 9; n++) box(296 + (n % 2) * 128, 104 + n * 14, 16, 3, 'rgba(110,80,50,.25)'); if (p.down > 0.02) { glow(376, 170, 120, 0.4 * p.down, '255,236,180'); fade(ramp(p.down, 0, 0.2), () => yoke(238, 246, 0.9, 0.06)); } play(X); }); },
    /** 倒在地上的帐篷，一根柱子一根柱子立起来 */
    tent({ now, p, s }) {
      const v = cam(p, now), u = p.up; sky(p.day > 0.45 ? 'dawn' : 'dusk', v, now, { sun: p.day > 0.45 ? [310, 130, 18] : null, hills: ['#8a6a84', '#75607a'] }); const m = ramp(u, 0.35, 0.95);
      lens(v, 1, () => {
        flat(218, '#b08a68'); for (let n = 0; n < 26; n++) oval(-300 + RN[n] * 1000, 230 + RN[n + 30] * 70, 9, 2.2, 'rgba(70,40,50,.2)'); if (m > 0.02) glow(212, 200, 190, 0.6 * m, '255,210,130');
        for (const [x, r] of [[96, -1.25], [150, 1.3], [262, -1.4], [318, 1.2]]) { const h = lerp(20, 116, m); put(x, 236, 1, () => limb([[0, 0], [0, -h]], '#8a5a34', 6), r * (1 - m)); }
        const Y = (h) => 236 - h * lerp(0.13, 1, m), C = '#8f4a3c', D = '#6f362e', q = Math.sin(now * 1.2) * 2; poly([[46, 238], [96, Y(116) + q], [150, Y(128)], [206, Y(150) + q], [262, Y(128)], [318, Y(116)], [368, 238]], C); poly([[46, 238], [96, Y(116) + q], [150, Y(128)], [128, 238]], D); for (const x of [96, 206, 318]) limb([[x, Y(x === 206 ? 150 : 116) + q], [x + (x - 206) * 0.16, 238]], '#e0b060', 2); if (m < 0.5) for (const [x, y] of [[80, 228], [180, 224], [290, 230]]) limb([[x, y], [x + 26, y - 6], [x + 44, y + 2]], D, 4);
        if (m > 0.3) poly([[172, 238], [186, Y(lerp(20, 92, m))], [230, Y(lerp(20, 92, m))], [246, 238]], mix('#3a2430', '#ffd78e', m));
        if (m > 0.5) { const a = ramp(s, 2.6, 4); fade(a, () => { A.crowd(-60 + s * 6, 140, 244, 9, now, { k: 1.5, face: 1, seed: 11, time: 'day' }); A.crowd(276, 480 - s * 6, 244, 9, now, { k: 1.5, face: -1, seed: 47, time: 'day' }); }); } else { rock(20, 242, 0.8); rock(392, 246, 1); }
      });
    },
    /** 四样东西，摆在一张桌子上：供过偶像的肉、一副花环、勒过牲畜的绳子、一只碗 */
    four({ now, p }) {
      const v = cam(p, now); S.wash(['#4a3444', '#7a5450']); lens(v, 1, () => { glow(200, 130, 260, 0.45); box(-1600, 206, 3600, 900, '#7a4f38'); box(-1600, 206, 3600, 4, '#a5764a'); for (const y of [228, 252]) limb([[-1600, y], [1900, y]], '#69412e', 2);
        put(72, 212, 1, () => { box(-22, -18, 44, 18, '#b9ad98', 2); poly([[-9, -18], [-7, -56], [7, -56], [9, -18]], '#d9b050'); oval(0, -64, 8, 9, '#d9b050'); limb([[-7, -52], [-16, -34], [-8, -28]], '#d9b050', 5); limb([[7, -52], [17, -62]], '#d9b050', 5); }); put(118, 218, 1, () => { oval(0, 0, 21, 5, '#c9b8a0'); oval(0, -7, 15, 8, '#a5553f'); limb([[11, -10], [22, -16]], '#efe6d2', 4); });
        g.beginPath(); g.ellipse(186, 210, 26, 8, 0, 0, 6.283); g.strokeStyle = '#6f8f5a'; g.lineWidth = 6; g.stroke(); for (let n = 0; n < 10; n++) { const a = n * 0.628; oval(186 + Math.cos(a) * 26, 210 + Math.sin(a) * 8, 4, 4, n % 2 ? '#d9708a' : '#f0c46a'); }
        g.strokeStyle = '#c4a468'; g.lineWidth = 5; for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(262, 214 - n * 5, 21 - n, 6, 0, 0, 6.283); g.stroke(); } limb([[282, 212], [296, 224], [306, 218]], '#c4a468', 5);
        poly([[320, 192], [368, 192], [356, 218], [332, 218]], '#b8683c'); oval(344, 192, 24, 6, '#8f4a2a'); oval(344, 193, 19, 4, '#5a1f26');
      });
    },
    /** 会堂里，每个安息日读书 */
    syn({ now, p }) {
      const v = cam(p, now); A.council(v, now, { seated: 0, chair: false, lamps: 0 }); lens(v, 1, () => { box(196, 196, 70, 8, '#8a5f40', 2); box(224, 204, 12, 38, '#6b4a32'); A.scroll(230, 188, 1.25, 1); person('elder', 176, 242, { h1: [38, -52], h2: [32, -50], nod: 0.35 }); for (const [w, x, k] of [['man', 60, 1], ['man2', 20, 1], ['judean3', 100, 1], ['judean', 306, -1], ['man', 344, -1], ['councillor2', 384, -1]]) person(w, x, 246, { face: k, sit: 1, seat: 11, legs: 'cross', nod: 0.1 + Math.sin(now + x) * 0.04 }); });
    },
    /** 灯下写信：n 写到第几行；mark 那个词；names 挨着的两个名字；roll 卷起来 */
    letter({ now, p, s, B }) {
      const v = cam(p, now); S.wash(['#241a2c', '#4a3038']); lens(v, 1, () => {
        box(-1600, 60, 3600, 1100, '#8a5b3c'); for (let n = 0; n < 9; n++) limb([[-1600, 74 + n * 27], [1900, 70 + n * 28]], '#784c31', 2); glow(60, 70, 330, 0.75, '255,204,120'); S.oil(52, 84, 1.9, now);
        const R = p.roll, x1 = lerp(302, 128, ease2(R)); if (R < 0.97) { poly([[94, 62], [x1 + 4, 62], [x1 + 8, 250], [90, 250]], 'rgba(40,22,26,.3)'); box(92, 56, x1 - 92, 190, '#f3e6c4', 2); box(92, 56, x1 - 92, 7, '#e2d0a2'); g.save(); g.beginPath(); g.rect(92, 56, Math.max(0, x1 - 96), 190); g.clip();
          for (let n = 0; n < 9; n++) { const y = 80 + n * 18.5, w = [150, 172, 168, 176, 160, 118, 132, 104, 126][n], q = cl(p.n - n); if (q <= 0) continue; g.save(); g.beginPath(); g.rect(100, y - 9, w * q + 4, 18); g.clip(); letterLine(y, n + 2, w - (n === 4 ? 78 : 0)); if (n === 4) { for (const [x, sd] of [[206, 31], [246, 44]]) { g.save(); g.beginPath(); g.rect(x - 4, y - 9, 30, 18); g.clip(); g.translate(x - 112, 0); letterLine(y, sd, 24, '#5a3326', 2.2); g.restore(); } } g.restore(); if (n > 4) oval(105, y, 2.4, 2.4, '#a8432f'); }
          if (p.mark > 0.02) { glow(232, 98, 44, 0.6 * p.mark, '255,196,90'); limb([[214, 107], [250, 106]], `rgba(184,86,63,${p.mark})`, 2); } if (p.names > 0.02) { glow(232, 154, 46, 0.6 * p.names, '255,196,90'); for (const [a, b] of [[204, 232], [242, 268]]) limb([[a, 163], [b, 162]], `rgba(184,86,63,${p.names})`, 1.6); } g.restore(); }
        if (R > 0.02) { box(x1 - 10, 50, lerp(8, 26, R), 202, '#dcc694', 6); limb([[x1 - 4, 54], [x1 - 4, 248]], '#c4ab74', 2); if (R > 0.9) { limb([[x1 - 12, 148], [x1 + 18, 152]], '#a8432f', 4); limb([[x1 + 4, 150], [x1 + 24, 172]], '#a8432f', 3); limb([[x1 + 4, 150], [x1 - 8, 176]], '#a8432f', 3); } }
        const nn = Math.min(8, Math.floor(p.n)), wr = p.mark < 0.3 && p.names < 0.3 && R < 0.02 && s < B.dur - 0.4; const hx = wr ? 118 + (p.n - nn) * 150 : 330, hy = wr ? 80 + nn * 18.5 : 176, w = wr ? Math.sin(now * 9) * 2.4 : 0; if (R < 0.02) { limb([[hx + 2, hy + w], [hx + 26, hy - 34 + w]], '#5a3d2c', 3.4); limb([[hx + 120, hy + 96], [hx + 52, hy + 34 + w * 0.5]], '#5a4a40', 38); limb([[hx + 66, hy + 46], [hx + 38, hy + 12 + w]], '#a56b45', 19); oval(hx + 26, hy + 2 + w, 15, 11, '#a56b45', 0.7); limb([[hx + 24, hy - 4 + w], [hx + 12, hy - 14 + w]], '#a56b45', 7); }
        put(350, 92, 1, () => { oval(0, 0, 17, 7, '#4a3a3a'); oval(0, -4, 14, 5, '#1a1420'); });
      });
    },
    /** 安提阿的院子：站满了人 */
    yard(X) {
      const { now, p, B } = X, v = cam(p, now), t = B.p.bare ? 'dawn' : 'day'; sky(t, v, now, { sun: B.p.bare ? [330, 118, 16] : [70, 16, 14], hills: ['#9a93a6', '#8c9a7c'], y: 170 }); lens(v, 0.6, () => { flat(196, tone('#c9b088', t)); for (let n = -8; n < 14; n++) A.block(n * 66, 204, 60, 30 + RN[n + 40] * 28, { time: t, seed: n + 90, c: n % 2 ? '#e2cda4' : '#cfb488' }); });
      lens(v, 0.9, () => { box(-60, 84, 130, 146, tone('#dcc198', t)); box(-66, 78, 142, 10, tone('#b99a6e', t), 1); box(-20, 146, 44, 84, '#4a332c', 3); box(36, 112, 20, 24, '#4a332c', 2); limb([[110, 224], [116, 120], [180, 104], [330, 106]], '#6b4a32', 5); for (let n = 0; n < 16; n++) oval(118 + n * 14.5, 108 + Math.sin(n * 1.7) * 6, 13, 8, tone(n % 2 ? '#6f8f52' : '#5a7a45', t)); for (const x of [150, 214, 290]) for (let q = 0; q < 6; q++) oval(x + (q % 3) * 5 - 5, 122 + Math.floor(q / 3) * 6, 3.2, 3.2, '#7a3f70'); limb([[330, 106], [334, 226]], '#6b4a32', 5); });
      lens(v, 1, () => { flat(222, tone('#d6be96', t)); for (let n = -14; n < 22; n++) limb([[n * 70, 226], [(n * 70 - 200) * 1.8 + 200, 340]], 'rgba(100,70,50,.16)', 1.4); if (!B.p.bare) { A.crowd(-150, 520, 226, 22, now, { k: 1.75, arms: p.arms * 0.8, seed: 21, spread: 6, time: t }); } play(X); if (!B.p.bare) A.crowd(-120, 500, 286, 9, now, { k: 2.3, arms: p.arms * 0.6, seed: 63, spread: 8, time: t }); });
    },
    /** 一双磨薄了的旧鞋 */
    sandal({ now, p, s }) { const v = cam(p, now); S.wash(['#7a5640', '#a87a54']); lens(v, 1, () => { glow(150, 90, 260, 0.5, '255,226,160'); box(-1600, 196, 3600, 900, '#8a5b3c'); limb([[-1600, 197], [1900, 197]], '#b98a5a', 3); const shoe = (x, y, k, r) => put(x, y, k, () => { g.beginPath(); g.moveTo(-60, 2); g.quadraticCurveTo(-62, -9, -46, -8); g.quadraticCurveTo(-4, 0, 34, -8); g.quadraticCurveTo(62, -10, 62, 0); g.quadraticCurveTo(60, 7, 40, 6); g.lineTo(-50, 8); g.closePath(); g.fillStyle = '#6b3f26'; g.fill(); limb([[-50, -7], [-4, -2], [40, -8]], '#a8764a', 3); oval(26, -7, 10, 2, '#5a3322'); g.strokeStyle = '#8a4f2c'; g.lineWidth = 8; g.beginPath(); g.moveTo(14, -3); g.quadraticCurveTo(30, -34, 48, -5); g.stroke(); g.beginPath(); g.moveTo(-48, -5); g.quadraticCurveTo(-52, -34, -34, -36); g.quadraticCurveTo(-14, -36, -12, -2); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(-18, -30); g.quadraticCurveTo(8, -30, 28, -18); g.stroke(); limb([[-40, -36], [-58, -30 + Math.sin(now * 2) * 2]], '#8a4f2c', 4); }, r); shoe(150, 210, 1.25, 0); const y = 168 - ramp(s, 0.4, 2) * 14; for (const [a, b] of [[1, 0], [0, 1]]) if (b) { shoe(262, y, 1.25, -0.16); } else { limb([[420, 250], [330, y + 8]], '#8f6a3f', 40); limb([[338, y + 14], [306, y - 2]], '#a26a44', 20); } oval(300, y - 6, 15, 12, '#a26a44', -0.4); for (let n = 0; n < 3; n++) limb([[298 + n * 6, y - 12 + n * 5], [280 + n * 5, y - 14 + n * 6]], '#a26a44', 7); for (let n = 0; n < 7; n++) { const u = wrapN(now * 0.3 + n / 7, 1); oval(236 + n * 9, y + 14 + u * 40, 1.4, 1.4, `rgba(236,210,164,${0.7 * (1 - u)})`); } }); },
    /** 两个朋友，一间屋子；后来中间隔着一张桌子。门口站着马可 */
    two(X) { const { now, p, B } = X, v = cam(p, now), nt = B.p.night > 0.7 ? 'night' : B.p.night > 0.3 ? 'dusk' : 'day'; room(v, now, { time: nt, lit: 0.9, wall: '#d6a878', door: 24, wins: [200, 350], shelf: null, rug: '#8f4a3c' }); lens(v, 1, () => { if (B.p.tb) { board(152, 254, now, { top: 196, dk: 0.25, food: 0 }); S.oil(200, 196, 1.1, now); play(X); } else play(X); }); },
    /** 上一回：山脚下，一个人往回走，两个人往山里去 */
    memory({ now, p, s }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [40, 126, 18], hills: null }); lens(v, 0.4, () => { poly([[60, 210], [170, 70], [230, 120], [310, 20], [400, 110], [470, 60], [640, 210]], '#6a5272'); poly([[310, 20], [400, 110], [470, 60], [640, 210], [330, 210]], '#5a4464'); for (const [x, y] of [[170, 70], [310, 20], [470, 60]]) poly([[x - 14, y + 18], [x, y], [x + 16, y + 16], [x + 4, y + 12]], '#e8d8dc'); box(-1500, 184, 1590, 60, '#a4707a'); for (let n = 0; n < 14; n++) limb([[-400 + n * 34, 192 + (n % 3) * 6], [-388 + n * 34, 192 + (n % 3) * 6]], '#e8a88c', 1.6); });
      lens(v, 1, () => { flat(214, '#9a7060'); poly([[-1500, 262], [120, 236], [330, 224], [400, 214], [420, 214], [360, 232], [150, 252], [-1500, 300]], '#c09078'); const u = ramp(s, 0.4, 7); person('paul', lerp(262, 318, u), lerp(236, 229, u), { k: lerp(0.8, 0.66, u), step: now * 5 }); person('barnabas', lerp(228, 288, u), lerp(238, 231, u), { k: lerp(0.8, 0.68, u), step: s < 2.6 ? now * 5 + 1 : now * 5 + 1 }); const x = lerp(176, 66, u), k = lerp(0.9, 1.05, u); T.pack(x, lerp(244, 250, u), k, -1); person('mark', x, lerp(244, 250, u), { k, face: -1, step: now * 5, nod: 0.3 }); });
    },
    /** 门外：马可提着包；窗里两个人影在争 */
    out({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [40, 26, 12], hills: ['#2c3160', '#232650'] }); lens(v, 0.6, () => { for (let n = -8; n < 14; n++) A.block(n * 70, 216, 62, 40 + RN[n + 40] * 30, { time: 'night', lit: n % 3 ? 0.3 : 0.9, seed: n + 90 }); });
      lens(v, 1, () => {
        box(170, 40, 420, 192, '#6b5a68'); box(164, 34, 432, 12, '#574858', 1); for (let n = 0; n < 16; n++) box(180 + RN[n] * 380, 54 + RN[n + 20] * 160, 18, 4, 'rgba(30,20,50,.22)'); flat(230, '#3f3a58'); box(178, 126, 58, 106, '#4a3240', 3); box(184, 132, 46, 100, '#33222e', 2); for (const y of [152, 206]) limb([[186, y], [228, y]], '#5f4450', 3); glow(312, 142, 130, 0.55, '255,190,100'); box(262, 92, 104, 86, '#ffcf82', 3);
        g.save(); g.beginPath(); g.rect(262, 92, 104, 86); g.clip(); const q = Math.sin(now * 3.4), w = Math.sin(now * 2.7 + 1), sh = '#5a3038'; for (const [x, f, a] of [[288, 1, q], [340, -1, w]]) { poly([[x - 13, 190], [x - 11, 140], [x + 11, 140], [x + 13, 190]], sh); oval(x + f, 127, 9, 11, sh); limb([[x + f * 6, 146], [x + f * 15, 154], [x + f * (22 + a * 2), 140 - a * 5]], sh, 6); } g.restore(); limb([[314, 92], [314, 178]], '#4a3240', 3); box(256, 176, 116, 6, '#574858');
        poly([[262, 232], [366, 232], [330, 330], [190, 330]], 'rgba(255,196,110,.16)'); person('mark', 140, 244, { face: 1, nod: 0.42, h1: [5, -38] }); T.HOLD.bag(146, 206); 
      });
    },
    /** 往塞浦路斯的船 */
    sea({ now, p, s }) { const v = cam(p, now); A.voyage(v, now, { time: 'dusk', coast: 0 }); lens(v, 0.4, () => { poly([[250, 192], [300, 172], [350, 164], [400, 176], [450, 192]], '#7a5470'); }); lens(v, 1, () => { S.ship(lerp(120, 200, ramp(s, 0, 8)), 200 + Math.sin(now) * 2, 0.95, { now, rot: Math.sin(now * 0.9) * 0.02, deck: () => { person('barnabas', 34, 0, { k: 0.72 }); person('mark', -28, 0, { k: 0.72, face: -1, nod: 0.12 }); } }); A.swell(now, 0, 'dusk'); }); },
    /** 从高处看：一条路分成两条，一条下海，一条进山 */
    fork({ now, p, s }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [250, 116, 17], hills: null }); lens(v, 0.5, () => { box(-1500, 150, 3400, 90, '#5f93ac'); for (let n = 0; n < 24; n++) limb([[-500 + n * 28, 160 + (n % 5) * 9], [-486 + n * 28, 160 + (n % 5) * 9]], 'rgba(255,236,214,.5)', 1.5); poly([[90, 240], [190, 158], [240, 130], [300, 96], [360, 126], [430, 80], [540, 140], [1900, 120], [1900, 260]], '#8a7a92'); poly([[70, 240], [170, 186], [270, 160], [350, 140], [450, 158], [1900, 160], [1900, 260]], '#8f9270'); });
      lens(v, 1, () => { const u = ramp(s, 0.6, 8); poly([[-1500, 236], [-60, 222], [60, 200], [190, 188], [1900, 176], [1900, 900], [-1500, 900]], '#c7ad7c'); poly([[182, 300], [186, 262], [120, 232], [30, 214], [22, 218], [100, 240], [150, 268], [150, 300]], '#ecd9ae'); poly([[176, 300], [182, 262], [262, 226], [336, 202], [372, 184], [382, 184], [352, 208], [286, 238], [226, 270], [222, 300]], '#ecd9ae'); for (const [x, y, k] of [[70, 262, 1], [250, 280, 1.1], [330, 250, 0.9], [420, 230, 0.8]]) bush(x, y, k, '#7d8f5a'); cypress(300, 208, 0.6, '#4f6f4a'); cypress(410, 206, 0.7, '#4f6f4a');
        S.ship(-18, 204, 0.5, { now, sail: 0.7 }); const a = [lerp(148, 40, u), lerp(256, 218, u)], b = [lerp(216, 340, u), lerp(258, 206, u)], ka = lerp(0.5, 0.34, u); person('barnabas', a[0], a[1], { k: ka, face: -1, step: now * 6 }); person('mark', a[0] + 24 * ka * 1.6, a[1] + 3, { k: ka, face: -1, step: now * 6 + 1 }); person('paul', b[0], b[1], { k: ka, step: now * 6 }); person('silas', b[0] - 24 * ka * 1.6, b[1] + 4, { k: ka, step: now * 6 + 1 }); });
    },
    /** 保罗和西拉走在路上；m 1 时前面山坡上有一座城 */
    two2(X) { const { now, p, B } = X, v = cam(p, now); road(v, now, { time: B.p.m ? 'dusk' : 'day', town: B.p.m, hills: ['#8a80a0', '#96906c'] }); lens(v, 1, () => play(X)); },
    /** 路司得：一个年轻人在家门口补网袋，抬起头 */
    lystra({ now, p, s }) { const v = cam(p, now), u = ramp(s, 2.4, 3.4); sky('dusk', v, now, { sun: [60, 122, 17], hills: ['#8f6a80', '#7f6a62'] }); lens(v, 0.7, () => { flat(208, '#a5805f'); for (const [x, w, h] of [[-120, 60, 44], [-40, 54, 58], [40, 60, 40], [360, 66, 52], [440, 60, 66]]) A.block(x, 214, w, h, { time: 'dusk', lit: 0.6, seed: 40 + x % 20 + 20 }); }); lens(v, 1, () => { flat(226, '#b58a66'); box(230, 88, 150, 146, '#d0a07c'); box(224, 80, 162, 12, '#a87858', 1); box(284, 146, 44, 88, '#ffcb78', 3); glow(306, 190, 90, 0.5); box(246, 116, 22, 26, '#ffcb78', 2); jar(356, 236, 1.1); box(182, 214, 48, 6, '#8a5f40', 2); for (const x of [188, 220]) box(x, 220, 5, 22, '#6b4a32'); person('timothy', 204, 242, { face: -1, sit: 1, seat: 27, nod: lerp(0.5, -0.04, u), h1: [24, lerp(-50, -46, u)], h2: [20, -44] }); A.scroll(180, lerp(192, 196, u), 0.7, 1, -0.1); person('woman', 306, 236, { face: -1, k: 0.96, nod: 0.1 }); }); },
  };
  function upper(X) {
      const { now, p, B } = X, v = cam(p, now), d = B.p.dusk ?? 0; A.upper(v, now, { time: d > 0.8 ? 'night' : d > 0.2 ? 'dusk' : 'day', lit: 1, wind: 0.05 });
      lens(v, 1, () => { if (p.sun > 0.01 && d < 0.2) { const x = lerp(40, 330, p.sun); poly([[x - 22, 232], [x + 26, 232], [x + 60, 330], [x - 40, 330]], 'rgba(255,232,170,.22)'); } const up = B.p.cast.filter((a) => a.on === 'floor'), st = B.p.cast.filter((a) => a.on !== 'floor'); play(X, up); play(X, st); });
    }
};
const ease2 = (x) => { const k = cl(x); return k * k * (3 - 2 * k); };
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
