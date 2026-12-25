// 《使徒行传》第 16 章，「讲成故事」的写法：两条路都不通，海那边有人喊；河边一颗打开的心，和半夜一座门全开了、却没有一个人走的监牢。
// 人物长相在 bible-stage.js 与 acts-stage.js。p 里的 cx、cy、z 是镜头；cast 是这一刻在场的人（位置、姿势），上一刻也在的人自己走过去。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, PRISON, actsStage, travels } from './acts-stage.js';

const MORE = {
  ...ACTS_FOLK,
  jailer: { ...ACTS_FOLK.jailer, top: '#4f6f7c', cloth: '#4f6f7c', shade: '#3a545f', sash: '#d9a24a', gown: 1 },
  mother: { ...FOLK.woman, top: '#8a6aa0', cloth: '#8a6aa0', shade: '#6a4f7e', sash: '#f0d9a0', wrap: '#d9c8e4', band: '#8a6aa0' },
  macedon: { ...FOLK.man, skin: '#b57c55', hair: '#7a4a2a', beard: '#7a4a2a', top: '#d9b45a', cloth: '#d9b45a', shade: '#b08d3e', sash: '#a83f3a', edge: '#fff1c0' },
  girl: { ...FOLK.woman, hair: '#3a2018', top: '#c98f7a', cloth: '#c98f7a', shade: '#a06a58', gown: 1, sash: '#6a4a3a', wrap: '#ecd2bd', band: '#a06a58' }, owner: { ...FOLK.man, top: '#8f3f5a', cloth: '#8f3f5a', shade: '#6d2d43', sash: '#f0b451', edge: '#f4cf7d', hair: '#1d1518', beard: '#1d1518' }, owner2: { ...FOLK.man, top: '#4f7a5a', cloth: '#4f7a5a', shade: '#3a5d44', sash: '#e0a040', edge: '#f4cf7d', turban: '#e0a040' },
  mag: { ...FOLK.governor, hair: '#8a8078' }, mag2: { ...FOLK.governor, skin: '#a56b45', hair: '#2a1c1a', sash: '#a83f3a', edge: '#a83f3a' }, paulbare: { ...FOLK.paul, top: null }, silasbare: { ...FOLK.silas, top: null },
  con1: { ...FOLK.servant, top: '#7a7088', cloth: '#7a7088', shade: '#5c546a', sash: '#4a4456', beard: '#1d1518' }, con2: { ...FOLK.servant, skin: '#9a623f', top: '#8a7a5c', cloth: '#8a7a5c', shade: '#6a5c44', sash: '#4a3a30' }, con3: { ...FOLK.elder, wrap: undefined, top: '#6a7a78', cloth: '#6a7a78', shade: '#4f5d5b', sash: '#3a3a44' },
  jwife: { ...FOLK.woman2, top: '#c98a4a', cloth: '#c98a4a', shade: '#a36c36', wrap: '#f0d9b0', band: '#a36c36' }, jgran: { ...FOLK.elder, wrap: undefined, top: '#8f8a6a', cloth: '#8f8a6a', shade: '#6f6b50' }, jgirl: { ...FOLK.child, bun: 1, top: '#d98a8a', cloth: '#d98a8a', shade: '#b56c6c' },
};
const fl = (w, x, f = 1, o = {}) => ({ w, x, y: 246, f, on: 'floor', ...o });
const trio = (x, o = {}) => [{ w: 'timothy', x: x - 88, pack: 1, ...o }, { w: 'silas', x: x - 44, pack: 1, ...o }, { w: 'paul', x, pack: 1, ...o }];
const SHORE = [{ w: 'timothy', x: 40, y: 240, pack: 1 }, { w: 'silas', x: 82, y: 240, pack: 1 }, { w: 'paul', x: 134, y: 242, pack: 1 }];
const SLEEP = [fl('timothy', 28, 1, { y: 244, nod: 0.6 }), fl('silas', 74, 1, { y: 244, nod: 0.55 })];
const RIVER = [fl('mother', 236, -1, { y: 236 }), fl('woman2', 270, -1, { y: 240 }), fl('lydia', 306, -1, { y: 240, h1: [20, -40] }), fl('jwife', 344, -1, { y: 238 })];
const MEN = [fl('timothy', 78, 1, { y: 238 }), fl('silas', 118, 1, { y: 240 }), fl('paul', 164, 1, { y: 242, h1: [32, -52], talk: 1 })];
const TRY = (o = {}) => [{ w: 'luke', x: 18, y: 234, k: 0.94 }, { w: 'timothy', x: 52, y: 236, k: 0.94 }, { w: 'mag', x: 316, y: 212, f: -1, on: 'stool', ...o.m }, { w: 'mag2', x: 366, y: 212, f: -1, on: 'stool', ...o.m }, { w: 'silas', x: 136, y: 242, ...o.s }, { w: 'paul', x: 182, y: 242, ...o.p }, { w: 'owner2', x: 92, y: 242, h1: [34, -66], h2: [30, -62], ...o.o2 }, { w: 'owner', x: 236, y: 242, f: 1, h1: [32, -80], talk: 1, ...o.o }];
const STOCK = (w, x, f, o = {}) => ({ w, x, y: 240, f, sit: 1, seat: 10, h1: [14, -16], h2: [-10, -8], ...o });
const SING = [STOCK('paulbare', 96, 1, { nod: -0.24, h1: [22, -52], h2: [16, -46], talk: 1 }), STOCK('silasbare', 190, -1, { nod: -0.2, h1: [22, -48], h2: [15, -42], talk: 1 })];
const DAYCELL = [fl('paul', 96, 1, { y: 244 }), fl('silas', 150, 1, { y: 244 })];

const L0 = { cx: 200, cy: 138, z: 1 };
const START = {
  gate: { ...L0 }, shoreNight: { ...L0, night: 1, vis: 0 }, home: { ...L0 }, read: { ...L0 }, ways: { ...L0, l: 0, r: 0, u: 0 }, shore: { ...L0, night: 0, vis: 0 }, dock: { ...L0 }, sail: { ...L0 }, city: { ...L0 },
  river: { ...L0, light: 0, wade: 0 }, street: { ...L0, go: 0 }, court: { ...L0 }, ground: { ...L0 }, front: { ...L0, night: 0, day: 0 }, cell: { ...L0, day: 0, shut: 0, sing: 0 }, cells: { ...L0, open: 0, shake: 0, lamp: 0 }, hall: { ...L0, drop: 0, voice: 0 }, cellLate: { ...L0, day: 0, shut: 0, sing: 0 },
  yard: { ...L0 }, wash: { ...L0, pour: 0 }, meal: { ...L0 }, cellDay: { ...L0, day: 1, shut: 0, sing: 0 }, courtDay: { ...L0 }, frontDay: { ...L0, night: 0, day: 1 }, lydia: { ...L0 }, west: { ...L0 },
};
export const BEATS = chain(START, [
  ['保罗又走进了路司得的城门', 'gate', 7, { cx: 200, cy: 146, z: 1.15, cast: [{ w: 'silas', x: 126, from: 30, pack: 1 }, { w: 'paul', x: 184, from: 90, pack: 1 }] }],
  ['这一回，他遇见了一个年轻人', 'home', 7, { cx: 190, cy: 156, z: 1.4, cast: [{ w: 'silas', x: 92, y: 240 }, { w: 'paul', x: 138, y: 242, h1: [24, -58] }, { w: 'timothy', x: 212, y: 242, f: -1 }, { w: 'mother', x: 262, y: 240, f: -1, h1: [22, -58] }] }],
  ['信里不是没有这一条吗', 'home', 6, { cx: 138, cy: 154, z: 2.3, cast: [{ w: 'silas', x: 92, y: 240, nod: 0.2 }, { w: 'paul', x: 138, y: 242, h1: [26, -58], h2: [20, -54], hold: 'roll', nod: 0.4 }, { w: 'timothy', x: 212, y: 242, f: -1 }, { w: 'mother', x: 262, y: 240, f: -1 }] }],
  ['跟母亲道了别', 'home', 6, { cx: 236, cy: 156, z: 2, cast: [{ w: 'silas', x: 112, y: 240, f: -1, pack: 1 }, { w: 'paul', x: 158, y: 242, f: -1, pack: 1 }, { w: 'timothy', x: 226, y: 242, f: 1, pack: 1, h1: [32, -66], h2: [28, -60] }, { w: 'mother', x: 268, y: 240, f: -1, h1: [34, -70], h2: [30, -62], nod: 0.2 }] }],
  ['把耶路撒冷定下的那几条念给大家听', 'read', 7, { cx: 190, cy: 146, z: 1.1, cast: [{ w: 'timothy', x: 94, y: 238 }, { w: 'paul', x: 138, y: 240, h1: [34, -76], talk: 1 }, { w: 'silas', x: 182, y: 242, h1: [24, -66], h2: [18, -62], hold: 'scroll' }] }],
  ['保罗想去亚西亚省讲道', 'ways', 7, { cx: 170, cy: 146, z: 1.15, l: 1, look: -1 }],
  ['去庇推尼', 'ways', 7, { cx: 240, cy: 146, z: 1.15, l: 1, r: 1, look: 1 }],
  ['只剩下中间一条路', 'ways', 8, { cx: 200, cy: 128, z: 1.3, l: 1, r: 1, u: 1 }],
  ['到了这里，路没有了', 'shore', 7, { cx: 190, cy: 144, z: 0.95, night: 0.35, cast: SHORE.map((a) => ({ ...a, from: a.x - 110 })) }],
  ['那到底要他去哪里', 'shore', 6, { cx: 158, cy: 158, z: 2, night: 0.55, cast: [{ w: 'timothy', x: 40, y: 240, pack: 1 }, { w: 'silas', x: 82, y: 240, pack: 1 }, { w: 'paul', x: 150, y: 242, nod: -0.05 }] }],
  ['看见一个马其顿人', 'shoreNight', 8, { cx: 220, cy: 138, z: 1.02, night: 1, vis: 1, cast: [...SLEEP, { w: 'paul', x: 150, y: 242, h1: [18, -50] }] }],
  ['请过到马其顿来帮助我们', 'shoreNight', 6, { cx: 316, cy: 134, z: 1.9, night: 1, vis: 1, cast: [...SLEEP, { w: 'paul', x: 150, y: 242, h1: [18, -50] }] }],
  ['立刻去找船', 'dock', 8, { cx: 200, cy: 142, z: 1, cast: [{ w: 'luke', x: 72, y: 240, from: -30, pack: 1 }, { w: 'timothy', x: 118, y: 240, from: 16, pack: 1 }, { w: 'silas', x: 164, y: 240, from: 62, pack: 1 }, { w: 'paul', x: 212, y: 240, from: 110, pack: 1, h1: [36, -80] }] }],
  ['当天就到了海中间', 'sail', 8, { cx: 200, cy: 136, z: 1.05 }],
  ['街上走着罗马兵', 'city', 7, { cx: 196, cy: 142, z: 0.95, cast: [{ w: 'roman', x: 330, from: 170, y: 234 }, { w: 'roman', id: 'r2', x: 372, from: 212, y: 234 }, { w: 'luke', x: 46, y: 242, pack: 1 }, { w: 'timothy', x: 88, y: 242, pack: 1 }, { w: 'silas', x: 130, y: 242, pack: 1 }, { w: 'paul', x: 176, y: 242, pack: 1 }] }],
  ['住了几天。那个喊着', 'city', 6, { cx: 172, cy: 150, z: 2.1, cast: [{ w: 'luke', x: 46, y: 242 }, { w: 'timothy', x: 88, y: 242 }, { w: 'silas', x: 130, y: 242 }, { w: 'paul', x: 176, y: 242, f: 1, nod: -0.1, h1: [18, -58] }] }],
  ['水边坐着几个妇女', 'river', 7, { cx: 206, cy: 146, z: 0.95, cast: [...RIVER, { w: 'timothy', x: 40, y: 236, from: -60 }, { w: 'silas', x: 84, y: 238, from: -16 }, { w: 'paul', x: 132, y: 240, from: 30 }] }],
  ['有一个妇女一直在听', 'river', 7, { cx: 306, cy: 186, z: 2.4, cast: [...RIVER, ...MEN] }],
  ['路上两处都不许保罗他们进', 'river', 7, { cx: 288, cy: 160, z: 1.5, light: 1, cast: [...RIVER.map((a) => (a.w === 'lydia' ? { ...a, nod: -0.16, h1: [10, -50], h2: [8, -46] } : a)), ...MEN] }],
  ['都下到水里', 'river', 8, { cx: 196, cy: 172, z: 1.35, light: 0.5, wade: 1, cast: [{ w: 'timothy', x: 40, y: 232 }, { w: 'mother', x: 330, y: 232, f: -1 }, { w: 'woman2', x: 366, y: 232, f: -1 }] }],
  ['上了岸，她说', 'river', 7, { cx: 214, cy: 156, z: 1.45, light: 0, wade: 0, cast: [{ w: 'timothy', x: 60, y: 236 }, { w: 'silas', x: 104, y: 238 }, { w: 'paul', x: 158, y: 240 }, { w: 'lydia', x: 240, y: 240, f: -1, h1: [34, -64], h2: [26, -52], talk: 1 }, { w: 'jwife', x: 292, y: 238, f: -1 }, { w: 'child', x: 322, y: 240, f: -1, k: 0.7 }] }],
  ['一个使女迎面走来', 'street', 7, { cx: 200, cy: 148, z: 1.1, cast: [{ w: 'paul', x: 206, from: 96 }, { w: 'silas', x: 162, from: 52 }, { w: 'luke', x: 120, from: 10 }, { w: 'girl', x: 268, from: 370, f: -1 }] }],
  ['靠她算命，赚了很多钱', 'street', 7, { cx: 222, cy: 156, z: 1.5, cast: [{ w: 'citizen', x: 150, y: 242, h1: [34, -56] }, { w: 'girl', x: 206, y: 242, f: -1, h1: [22, -62], h2: [8, -76] }, { w: 'owner', x: 256, y: 240, f: -1, h1: [22, -52], hold: 'purse', carry: 1 }, { w: 'owner2', x: 300, y: 240, f: -1 }] }],
  ['这些人是至高上帝的奴仆', 'street', 6, { cx: 142, cy: 146, z: 1.8, cast: [{ w: 'girl', x: 116, y: 242, h1: [36, -84], talk: 1, lean: 0.12, h2: [10, -92] }, { w: 'luke', x: 172, y: 242 }, { w: 'silas', x: 214, y: 242 }, { w: 'paul', x: 260, y: 242 }] }],
  ['保罗走快，她也走快', 'street', 7, { cx: 200, cy: 146, z: 1.05, go: 1, cast: [{ w: 'girl', x: 96, y: 242, h1: [36, -84], walk: 0, v: 7, lean: 0.1 }, { w: 'luke', x: 172, y: 242, walk: 1, v: 7 }, { w: 'silas', x: 214, y: 242, walk: 2, v: 7 }, { w: 'paul', x: 262, y: 242, walk: 0, v: 7, lean: 0.1 }] }],
  ['他停下来，转过身', 'street', 6, { cx: 226, cy: 146, z: 1.8, go: 1, cast: [{ w: 'girl', x: 120, y: 242, h1: [30, -80] }, { w: 'luke', x: 176, y: 234, f: -1 }, { w: 'silas', x: 292, y: 238, f: -1 }, { w: 'paul', x: 246, y: 242, f: -1, lean: 0.06 }] }],
  ['我奉耶稣基督的名吩咐你', 'street', 7, { cx: 178, cy: 148, z: 1.85, go: 1, cast: [{ w: 'girl', x: 130, y: 242, h1: [16, -58], h2: [8, -56] }, { w: 'luke', x: 176, y: 232, f: -1 }, { w: 'silas', x: 292, y: 238, f: -1 }, { w: 'paul', x: 224, y: 242, f: -1, h1: [36, -72] }] }],
  ['街上忽然安静了', 'street', 7, { cx: 180, cy: 142, z: 1.02, go: 1, calm: 1, cast: [{ w: 'girl', x: 130, y: 242 }, { w: 'luke', x: 176, y: 232, f: -1 }, { w: 'silas', x: 292, y: 238, f: -1 }, { w: 'paul', x: 224, y: 242, f: -1 }, { w: 'owner', x: 46, y: 240, h1: [20, -50], hold: 'purse', carry: 1 }, { w: 'owner2', x: 6, y: 240 }] }],
  ['捏了捏手里的钱袋', 'street', 6, { cx: 54, cy: 164, z: 2.4, go: 1, calm: 1, cast: [{ w: 'girl', x: 130, y: 242 }, { w: 'owner', x: 46, y: 240, h1: [22, -54], hold: 'purse', carry: 1, nod: 0.4 }, { w: 'owner2', x: 6, y: 240, h1: [26, -66], nod: 0.2 }] }],
  ['一路拖到集市', 'court', 7, { cx: 206, cy: 146, z: 1.05, cast: TRY({ s: { from: 20, lean: 0.2 }, p: { from: 66, lean: 0.2 }, o2: { from: -24 }, o: { from: 120 } }) }],
  ['钱的事，他们没有提', 'court', 7, { cx: 262, cy: 144, z: 1.75, cast: TRY() }],
  ['这两个人到底是谁', 'court', 7, { cx: 180, cy: 142, z: 0.9, mob: 1, cast: TRY({ p: { nod: 0.1 }, s: { nod: 0.2 } }) }],
  ['官长下令剥掉他们的衣服', 'ground', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['被交给一个狱卒', 'front', 7, { cx: 206, cy: 148, z: 1.15, night: 0.5, cast: [{ w: 'roman', x: 66, y: 240 }, { w: 'silasbare', x: 118, y: 242, from: 60, lean: 0.3, nod: 0.2 }, { w: 'paulbare', x: 164, y: 242, from: 106, lean: 0.3, nod: 0.2 }, { w: 'jailer', x: 232, y: 242, f: -1, h1: [26, -60], hold: 'lamp', carry: 1 }] }],
  ['夹进木枷', 'cell', 7, { cx: 146, cy: 176, z: 1.5, cast: [STOCK('paulbare', 96, 1, { nod: 0.2 }), STOCK('silasbare', 190, -1, { nod: 0.2 }), { w: 'jailer', x: 244, y: 242, f: -1, lean: 0.7, h1: [30, -14], h2: [24, -12], nod: 0.2 }] }],
  ['走之前，他推了推门', 'cell', 6, { cx: 286, cy: 150, z: 1.5, cast: [STOCK('paulbare', 96, 1, { nod: 0.2 }), STOCK('silasbare', 190, -1, { nod: 0.2 })], jout: 1 }],
  ['有人唱起歌来', 'cell', 7, { cx: 190, cy: 146, z: 1, sing: 1, jout: 0, cast: SING }],
  ['背上有伤，靠不了墙', 'cell', 8, { cx: 142, cy: 188, z: 2.1, sing: 1, cast: SING }],
  ['锁链都不响了', 'cells', 8, { cx: 196, cy: 146, z: 0.95 }],
  ['忽然，地动了', 'cells', 5, { cx: 200, cy: 150, z: 1.25, shake: 1 }],
  ['所有的门一下子全开了', 'cells', 7, { cx: 200, cy: 150, z: 0.98, shake: 0.35, open: 1 }],
  ['狱卒惊醒，跑了出来', 'hall', 7, { cx: 206, cy: 146, z: 1.05, cast: [{ w: 'jailer', x: 190, y: 242, from: 40, h1: [26, -72], h2: [-14, -70], lean: 0.08 }] }],
  ['他拔出刀来', 'hall', 6, { cx: 182, cy: 152, z: 1.6, cast: [{ w: 'jailer', x: 190, y: 242, nod: 0.5, lean: 0.14, h1: [16, -42], hold: 'sword' }] }],
  ['我们都在这里', 'hall', 7, { cx: 240, cy: 150, z: 1.35, drop: 1, voice: 1, cast: [{ w: 'jailer', x: 190, y: 242, nod: -0.05, h1: [22, -64], h2: [-12, -58], lean: -0.08 }] }],
  ['没有一个人走', 'cells', 7, { cx: 200, cy: 148, z: 0.98, open: 1, shake: 0, lamp: 1, late: 1 }],
  ['俯伏在保罗和西拉面前', 'cellLate', 7, { cx: 178, cy: 168, z: 1.45, cast: [{ w: 'silasbare', x: 74, y: 240 }, { w: 'paulbare', x: 122, y: 242, h1: [24, -54] }, { w: 'jailer', x: 226, y: 244, f: -1, bow: 1 }, { w: 'servant', x: 292, y: 240, f: -1, h1: [22, -72], hold: 'lamp', carry: 1 }] }],
  ['他把两个人领到外面', 'yard', 7, { cx: 200, cy: 148, z: 1.15, cast: [{ w: 'silasbare', x: 98, y: 240 }, { w: 'paulbare', x: 146, y: 242 }, { w: 'jailer', x: 240, y: 242, f: -1, h1: [34, -66], h2: [30, -58] }] }],
  ['也朝他伸着两只手', 'yard', 7, { cx: 232, cy: 140, z: 2.05, cast: [{ w: 'silasbare', x: 98, y: 240 }, { w: 'paulbare', x: 146, y: 242 }, { w: 'jailer', x: 240, y: 242, f: -1, h1: [36, -74], h2: [34, -66] }] }],
  ['你和你一家就会得救', 'yard', 7, { cx: 190, cy: 150, z: 1.5, cast: [{ w: 'silasbare', x: 98, y: 240, h1: [22, -62] }, { w: 'paulbare', x: 150, y: 242, h1: [36, -78] }, { w: 'jailer', x: 230, y: 242, f: -1, on: 'knee', h1: [22, -66], h2: [18, -60], nod: -0.14 }] }],
  ['也讲给他家里所有的人听', 'yard', 7, { cx: 218, cy: 152, z: 1.12, cast: [{ w: 'silasbare', x: 92, y: 240 }, { w: 'paulbare', x: 144, y: 242, h1: [32, -74], talk: 1 }, fl('jailer', 224, -1), fl('jwife', 266, -1, { y: 242, from: 340 }), fl('jgirl', 300, -1, { k: 0.76, from: 374 }), fl('jgran', 336, -1, { y: 242, from: 410 })] }],
  ['洗他们背上的伤', 'wash', 8, { cx: 190, cy: 176, z: 1.75, cast: [fl('paulbare', 168, 1, { lean: 0.35, nod: 0.3 }), { w: 'jailer', x: 122, y: 246, on: 'knee', h1: [36, -48], h2: [28, -44], hold: 'clothw', talk: 1 }, fl('silasbare', 262, -1)] }],
  ['换他低下头来', 'wash', 7, { cx: 196, cy: 152, z: 1.4, pour: 1, cast: [{ w: 'paulbare', x: 150, y: 242, h1: [36, -74], h2: [30, -68] }, { w: 'jailer', x: 206, y: 246, on: 'knee', f: 1, nod: 0.5, lean: 0.24 }, { w: 'jwife', x: 262, y: 242, f: -1, nod: 0.24 }, { w: 'jgirl', x: 296, y: 244, k: 0.76, f: -1 }, { w: 'jgran', x: 330, y: 242, f: -1 }, { w: 'silasbare', x: 104, y: 240 }] }],
  ['高兴得谁也不想去睡', 'meal', 8, { cx: 190, cy: 168, z: 1.2 }],
  ['官长派差役来', 'cellDay', 7, { cx: 236, cy: 150, z: 1.15, cast: [...DAYCELL, { w: 'jailer', x: 262, y: 242, f: 1, h1: [18, -56] }], jout: 2 }],
  ['我们是罗马公民', 'cellDay', 8, { jout: 0, cx: 178, cy: 158, z: 1.5, cast: [fl('paul', 96, 1, { y: 244, h1: [34, -52], talk: 1, nod: -0.1 }), DAYCELL[1], { w: 'jailer', x: 244, y: 242, f: -1, h1: [12, -52], h2: [6, -52] }] }],
  ['现在官长知道了', 'courtDay', 7, { cx: 292, cy: 142, z: 1.6, cast: [{ w: 'mag', x: 316, y: 212, f: -1, h1: [20, -84], lean: -0.1 }, { w: 'mag2', x: 366, y: 212, f: -1, h1: [12, -76] }, { w: 'roman', x: 232, y: 242, h1: [32, -66], talk: 1 }] }],
  ['领两个人走出大门', 'frontDay', 7, { cx: 186, cy: 146, z: 1.08, cast: [{ w: 'mag', x: 132, y: 242, f: 1, lean: 0.3, h1: [32, -40], h2: [28, -38] }, { w: 'mag2', x: 84, y: 242, f: 1, lean: 0.24, h1: [28, -44] }, { w: 'paul', x: 204, y: 242, from: 300, f: -1 }, { w: 'silas', x: 252, y: 240, from: 330, f: -1 }] }],
  ['他们先去了吕底亚家', 'lydia', 7, { cx: 196, cy: 150, z: 1.2, cast: [{ w: 'silas', x: 88, y: 242, from: 6 }, { w: 'paul', x: 138, y: 242, from: 50, h1: [32, -70], talk: 1 }, { w: 'lydia', x: 208, y: 242, f: -1, h1: [22, -60] }, { w: 'timothy', x: 252, y: 240, f: -1 }, { w: 'luke', x: 292, y: 240, f: -1 }, { w: 'jwife', x: 332, y: 242, f: -1 }] }],
  ['保罗、西拉和提摩太往西走', 'west', 8, { cx: 206, cy: 144, z: 1, cast: [{ w: 'timothy', x: 88, walk: 2, v: 5.4, pack: 1 }, { w: 'silas', x: 134, walk: 1, v: 5.6, pack: 1 }, { w: 'paul', x: 184, walk: 0, v: 5.5, lean: 0.1 }] }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), A = actsStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, tree } = S, { mix, tone } = A;
  const T = travels(S, A, K, BEATS, { ...FOLK, ...MORE }), { play, room, board, road, wrapN } = T;
  const cityGate = (x, y, time = 'day') => { const c = tone('#d9c096', time), d = tone('#b89c72', time); for (const u of [-94, 54]) { box(x + u, y - 142, 40, 142, c); box(x + u + 28, y - 142, 12, 142, d); } box(x - 104, y - 162, 208, 26, c); box(x - 104, y - 162, 208, 6, tone('#eadab4', time)); for (let n = 0; n < 7; n++) box(x - 100 + n * 30, y - 174, 19, 13, c); for (let n = 0; n < 9; n++) box(x - 90 + (n % 2) * 148, y - 130 + n * 14, 16, 3, 'rgba(110,80,50,.25)'); };
  /** 长官坐的台子 */
  const court = (v, now, time, mob) => { A.city(v, now, { time, temple: 1, stalls: 0, folk: 0 }); lens(v, 0.9, () => A.crowd(-120, 260, 224, mob ? 20 : 12, now, { k: 1.6, seed: 31, spread: 6, face: 1, arms: mob ? 0.9 : 0.35, time })); lens(v, 1, () => { box(268, 226, 260, 14, tone('#b9a888', time), 1); box(280, 212, 250, 14, tone('#e6dac0', time), 1); limb([[282, 213], [530, 213]], tone('#f0b451', time), 2); poly([[290, 96], [404, 96], [412, 212], [282, 212]], tone('#8c2f3a', time)); for (let n = 1; n < 6; n++) limb([[292 + n * 18, 98], [288 + n * 20, 210]], tone('#6d222c', time), 2.4); limb([[284, 96], [410, 96]], tone('#a5702c', time), 5); }); };
  /** 牢房：两个人的脚夹在一副木枷里；jout 1 狱卒在门外推门，2 门外站着差役 */
  const cell = (X, open) => {
    const { now, p, B, s } = X, v = cam(p, now), D = p.day; A.prison(v, now, { torch: D > 0.5 ? 0 : 0.8, open, crack: open > 0.5 ? 1 : 0, day: D });
    lens(v, 1, () => {
      const j = B.p.jout; if (j) { g.save(); g.beginPath(); g.rect(PRISON.door - 37, 86, 74, 144); g.clip(); if (D > 0.5) { box(PRISON.door - 37, 86, 74, 144, '#a9c4c8'); person('roman', PRISON.door + 6, 238, { face: -1, h1: [20, -62 + Math.sin(now * 2.4) * 3] }); } else { const q = s > 1.4 && s < 2.4 ? 1 : s > 4 && s < 5 ? 1 : 0, back = s > 2.6 && s < 3.8 ? 1 : 0; person('jailer', PRISON.door + 14 + back * 26 * ramp(s, 2.6, 3.4), 238, { face: back ? 1 : -1, step: back ? now * 5 : null, h1: back ? null : [30, -58], h2: back ? null : [24, -64], lean: q * (0.1 + 0.03 * Math.sin(now * 16)) }); } g.restore(); if (open < 0.5) { for (let n = 0; n < 8; n++) limb([[PRISON.door - 34 + n * 9.7, 88], [PRISON.door - 34 + n * 9.7, 230]], '#8a8590', 3); for (const y of [94, 158, 222]) limb([[PRISON.door - 37, y], [PRISON.door + 37, y]], '#6c6876', 5); box(PRISON.door + 21, 150, 14, 17, '#b08a4a', 2); } }
      const st = B.p.cast.filter((a) => a.seat === 10), up = B.p.cast.filter((a) => a.seat !== 10);
      if (p.sing > 0.02) { glow(142, 200, 150, 0.4 * p.sing, '255,206,130'); for (let n = 0; n < 9; n++) { const u = wrapN(now * 0.11 + n / 9, 1), x = 143 + (RN[n + 5] - 0.5) * 60 + Math.sin(now + n) * 6, y = 186 - u * 150; oval(x, y, 2.4, 2.4, `rgba(255,224,160,${0.8 * p.sing * Math.sin(Math.PI * u)})`); } }
      play(X, st);
      if (st.length) { const c = (st[0].x + (st[0].f || 1) * 25 + st[1].x + (st[1].f || 1) * 25) / 2, w = Math.abs(st[1].x + st[1].f * 25 - st[0].x - st[0].f * 25) + 46; box(c - w / 2, 226, w, 16, '#6b4a32', 2); box(c - w / 2, 226, w, 6, '#8f6844', 2); for (const a of st) for (const o of [20, 27]) oval(a.x + a.f * o, 229, 4.2, 4, '#2a1e1a'); for (const u of [-w / 2, w / 2 - 6]) box(c + u, 216, 6, 28, '#54382a', 1); box(c - 5, 224, 10, 11, '#b08a4a', 2); }
      play(X, up);
    });
  };
  const CON = [['con1', 26, 1], ['con3', 62, -1], ['con2', 342, 1], ['con1', 380, -1]];

  return {
    gate(X) { const { now, p } = X, v = cam(p, now); road(v, 0, { time: 'dusk', ground: '#d6bd90' }); lens(v, 0.8, () => { for (const [x, w, h] of [[250, 56, 60], [312, 60, 76], [380, 60, 54], [446, 60, 70]]) A.block(x, 222, w, h, { time: 'dusk', lit: 0.6, seed: x % 40 }); }); lens(v, 1, () => { cityGate(250, 236, 'dusk'); play(X); }); },
    /** 路司得，提摩太的家门口 */
    home(X) { const { now, p } = X, v = cam(p, now); sky('day', v, now, { sun: [60, 22, 15], hills: ['#a89aa8', '#8f9a7c'] }); lens(v, 0.7, () => { flat(208, '#c4ac80'); for (const [x, w, h] of [[-120, 60, 44], [-40, 54, 58], [40, 60, 40], [120, 58, 56], [400, 66, 52], [470, 60, 66]]) A.block(x, 214, w, h, { seed: 60 + x % 20 }); }); lens(v, 1, () => { flat(226, '#d3b787'); box(214, 88, 172, 144, '#e0c196'); box(208, 80, 184, 12, '#b8946a', 1); box(276, 146, 44, 86, '#4a332c', 3); box(232, 116, 22, 26, '#4a332c', 2); jar(366, 234, 1.1); for (let n = 0; n < 7; n++) box(222 + RN[n] * 130, 100 + RN[n + 9] * 110, 14, 3, 'rgba(110,80,50,.2)'); play(X); }); },
    /** 一座城又一座城：念给大家听 */
    read(X) { const { now, p } = X, v = cam(p, now); sky('day', v, now, { sun: [330, 24, 15], hills: ['#a89aa8', '#8f9a7c'] }); lens(v, 0.7, () => { flat(206, '#c4ac80'); for (let n = -6; n < 13; n++) A.block(n * 68 - 10, 212, 62, 40 + RN[n + 70] * 40, { seed: n + 30, door: n % 2, c: n % 2 ? '#e2cda4' : '#cfb488' }); }); lens(v, 1, () => { flat(222, '#d3b787'); const m = cl(now * 0.02) * 0; A.crowd(230 + m, 470, 226, 14, now, { k: 1.9, seed: 5, face: -1, spread: 20 }); A.crowd(-110, 50, 226, 8, now, { k: 1.9, seed: 44, face: 1, spread: 16 }); play(X); A.crowd(-60, 460, 288, 8, now, { k: 2.4, seed: 81, spread: 6 }); }); },
    /** 三条路：左边起雾，右边起雾，中间一条下到海边 */
    ways({ now, p, s, B }) {
      const v = cam(p, now); sky('day', v, now, { sun: null, hills: null }); lens(v, 0.4, () => { box(-1500, 142, 3400, 60, '#5f9ab4'); for (let n = 0; n < 26; n++) limb([[-500 + n * 50, 150 + (n % 4) * 8], [-484 + n * 50, 150 + (n % 4) * 8]], 'rgba(236,246,246,.55)', 1.4); });
      lens(v, 0.6, () => { poly([[-1500, 190], [-300, 130], [-120, 96], [20, 150], [130, 176], [130, 300], [-1500, 300]], '#8f8aa0'); poly([[1900, 190], [700, 120], [520, 92], [380, 150], [270, 176], [270, 300], [1900, 300]], '#8f8aa0'); });
      lens(v, 1, () => {
        poly([[-1500, 196], [60, 190], [200, 184], [340, 190], [1900, 196], [1900, 900], [-1500, 900]], '#b9ad78'); const R = '#ecdcb2'; poly([[176, 330], [184, 250], [80, 222], [-60, 204], [-300, 196], [-300, 206], [-70, 220], [60, 246], [140, 286], [130, 330]], R); poly([[224, 330], [216, 250], [320, 222], [460, 204], [700, 196], [700, 206], [470, 220], [340, 246], [260, 286], [270, 330]], R); poly([[172, 330], [186, 250], [194, 200], [197, 184], [203, 184], [206, 200], [214, 250], [228, 330]], R);
        for (const [x, y, k] of [[110, 212, 0.7], [290, 212, 0.7], [140, 238, 0.9], [262, 236, 0.9], [20, 262, 1.2], [390, 262, 1.2]]) bush(x, y, k, '#7d8f5a');
        const u = p.u, k = lerp(0.62, 0.3, u), y = lerp(264, 206, u), look = B.p.look ?? 0; [['timothy', -30], ['silas', 0], ['paul', 30]].forEach(([w, o], n) => person(w, 200 + o * k * 1.6, y + (n === 1 ? 3 : 0), { k, face: u > 0.02 ? (n === 2 ? -1 : 1) : look || 1, step: u > 0.02 && u < 0.98 ? now * 5 + n : null, h1: u < 0.02 && n === 2 ? [30, -66] : null }));
        // 拦住的那两条路：雾
        for (const [a, sx] of [[p.l, -1], [p.r, 1]]) for (let n = 0; n < 9; n++) { const x = 200 + sx * (92 + n * 38) + Math.sin(now * 0.5 + n) * 7, yy = 214 - n * 4 + (n % 3) * 11; oval(x, yy, 46, 17, `rgba(236,234,240,${0.62 * a})`); oval(x + 14, yy - 14, 32, 14, `rgba(246,244,248,${0.5 * a})`); }
      });
    },
    /** 特罗亚的海边：夜里，海那一边亮起来，有一个人站着 */
    shore: (X) => shore(X), shoreNight: (X) => shore(X),
    dock(X) { const { now, p } = X, v = cam(p, now); sky('dawn', v, now, { sun: [330, 130, 18], hills: null }); lens(v, 0.6, () => { box(-1500, 176, 3400, 600, '#5f8aa8'); for (let n = 0; n < 46; n++) { const x = -420 + RN[n] * 1300, y = 182 + RN[n + 50] * 60; limb([[x, y], [x + 16, y]], 'rgba(255,230,200,.5)', 1.5); } }); lens(v, 1, () => { S.ship(352, 226 + Math.sin(now * 1.1) * 1.6, 1, { now, sail: 0.35, deck: () => person('sailor2', -40, 0, { k: 0.8, face: -1, h1: [26, -90 + Math.sin(now * 3) * 4] }) }); box(-1600, 236, 1846, 900, '#a88460'); box(-1600, 236, 1846, 5, '#cda67a'); for (let n = -12; n < 6; n++) box(n * 40 + 30, 244, 3, 60, '#86664a'); for (const x of [238, 160]) box(x, 224, 9, 40, '#6b4a32', 2); limb([[242, 230], [270, 214]], '#d9b878', 2.4); play(X); }); },
    sail({ now, p, s }) { const v = cam(p, now); A.voyage(v, now, { time: 'day' }); lens(v, 0.45, () => { const x = lerp(330, 210, ramp(s, 0, 8)); poly([[x - 70, 200], [x - 34, 150], [x, 104], [x + 28, 142], [x + 66, 170], [x + 96, 200]], '#8f8a9a'); poly([[x, 104], [x + 28, 142], [x + 66, 170], [x + 96, 200], [x + 10, 200]], '#757084'); }); lens(v, 1, () => { S.ship(lerp(140, 196, ramp(s, 0, 8)), 200 + Math.sin(now * 1.2) * 2, 1, { now, rot: Math.sin(now) * 0.02, deck: () => { [['luke', -62], ['timothy', -30], ['silas', 28], ['paul', 62]].forEach(([w, x], n) => person(w, x, 0, { k: 0.7, h1: n === 3 ? [30, -76] : null })); } }); A.swell(now, 0, 'day'); }); },
    city(X) { const { now, p } = X, v = cam(p, now); A.city(v, now, { time: 'day', stalls: 1 }); lens(v, 1, () => play(X)); },
    /** 城外的河 */
    river(X) {
      const { now, p, B, s } = X, v = cam(p, now); sky('day', v, now, { sun: [330, 20, 15], hills: ['#9aa6b0', '#8a9c78'], y: 178 }); lens(v, 0.5, () => { box(-60, 150, 140, 40, '#d8c39a'); for (let n = 0; n < 8; n++) box(-60 + n * 18, 143, 11, 9, '#d8c39a'); box(0, 162, 22, 28, '#6a5448', 2); }); lens(v, 0.8, () => { flat(196, '#8fa468'); for (const [x, k] of [[-160, 1], [-90, 0.8], [430, 1.1], [500, 0.9]]) tree(x, 206, k, '#5f8f52', '#4a7543'); });
      lens(v, 1, () => {
        flat(212, '#a3b574'); tree(392, 226, 1.35, '#6f9a58', '#578046'); for (let n = 0; n < 6; n++) limb([[340 + n * 22, 90 + (n % 3) * 14], [334 + n * 22 + Math.sin(now + n) * 3, 128 + (n % 3) * 12]], '#6f9a58', 3);
        const W = '#5fa3ba', w = B.p.wade; poly([[-1500, 254], [60, 250], [220, 253], [380, 249], [1900, 255], [1900, 900], [-1500, 900]], '#e3d3a4'); poly([[-1500, 262], [80, 257], [220, 261], [390, 256], [1900, 263], [1900, 900], [-1500, 900]], W); for (let n = 0; n < 34; n++) { const x = wrapN(RN[n] * 1500 + now * 16, 1500) - 560, y = 268 + RN[n + 40] * 50; limb([[x, y], [x + 18, y]], 'rgba(236,248,248,.55)', 1.6); }
        if (p.light > 0.02) S.above(306, 232, 0.9 * p.light, now, '255,238,190');
        if (w) { play(X); const d = ramp(s, 1.6, 3), up = ramp(s, 4, 5.2), k = d * (1 - up); person('paul', 150, 288, { h1: [38, lerp(-62, -40, k)], h2: [32, lerp(-56, -38, k)] }); person('lydia', lerp(206, 200, k), lerp(290, 316, k), { face: -1, lean: -0.2 * k, nod: 0.1, h1: [12, -58], h2: [8, -56] }); person('child', 256, 292, { k: 0.74, face: -1 }); person('jwife', 292, 290, { face: -1 }); poly([[-1500, 270], [100, 267], [220, 270], [390, 266], [1900, 271], [1900, 900], [-1500, 900]], 'rgba(95,163,186,.93)'); for (const x of [154, 203, 256, 294]) { g.beginPath(); g.ellipse(x, 271, 24 + Math.sin(now * 2 + x) * 3, 4.4, 0, 0, 6.283); g.strokeStyle = 'rgba(240,250,250,.8)'; g.lineWidth = 1.8; g.stroke(); } for (let n = 0; n < 24; n++) { const x = wrapN(RN[n] * 1500 + now * 16, 1500) - 560, y = 280 + RN[n + 40] * 50; limb([[x, y], [x + 18, y]], 'rgba(236,248,248,.5)', 1.6); } } else { play(X); if (B.p.cast.some((a) => a.w === 'lydia' && a.on)) { for (let n = 0; n < 3; n++) box(318 + (n % 2) * 3, 232 - n * 8, 26, 8, ['#7a2f86', '#a04a9a', '#5e2168'][n], 3); } }
      });
    },
    /** 腓立比的街：使女跟在后面 */
    street(X) { const { now, p, B } = X, v = cam(p, now), run = B.p.go && B.p.cast[0].walk !== undefined; A.city({ ...v, cx: v.cx + (run ? now * 18 % 40 * 0 : 0) }, now, { time: 'day', temple: 0, folk: B.p.calm ? 0 : 1 }); lens(v, 1, () => { if (run) for (let n = 0; n < 16; n++) { const x = wrapN(n * 90 - now * 46, 1400) - 520; oval(x, 250 + (n % 4) * 12, 12, 2, 'rgba(110,80,60,.24)'); } play(X); if (run) S.dust(252, -now * 3, 0.12, '236,216,180'); }); },
    court(X) { const v = cam(X.p, X.now); court(v, X.now, 'day', X.B.p.mob); lens(v, 1, () => play(X)); }, courtDay(X) { const v = cam(X.p, X.now); court(v, X.now, 'dawn', 0); lens(v, 1, () => play(X)); },
    /** 地上：两件扯下来的衣服，几根棍子，围着的脚 */
    ground({ now, p }) {
      const v = cam(p, now); S.wash(['#8f7a66', '#c2ab8a']); lens(v, 1, () => { flat(60, '#cdb896'); for (let n = -10; n < 16; n++) limb([[n * 74, 60], [(n * 74 - 200) * 2.2 + 200, 330]], 'rgba(90,64,50,.2)', 2); for (const y of [86, 128, 186, 262]) limb([[-1600, y], [1900, y]], 'rgba(90,64,50,.18)', 2);
        for (let n = 0; n < 17; n++) { const x = -330 + n * 66, c = ['#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a', '#8a7a9a'][n % 5]; poly([[x - 20, -120], [x + 20, -120], [x + 22, 56], [x - 22, 56]], c); poly([[x + 4, -120], [x + 20, -120], [x + 22, 56], [x + 6, 56]], mix(c, '#3a2a3a', 0.25)); for (const u of [-9, 9]) { limb([[x + u, 56], [x + u, 74]], '#94603d', 7); oval(x + u + 3, 77, 9, 4.6, '#94603d'); } }
        const cloth = (x, y, c, d, sash, r) => put(x, y, 1, () => { poly([[-66, 8], [-50, -16], [-18, -10], [4, -24], [36, -14], [70, -4], [58, 18], [20, 14], [-10, 24], [-44, 20]], c); poly([[-18, -10], [4, -24], [10, 4], [-10, 24], [-22, 8]], d); limb([[36, -14], [28, 2], [44, 14]], d, 4); limb([[-54, 12], [-20, 20], [16, 10], [50, 16]], sash, 7); }, r); cloth(136, 170, '#8f6a3f', '#6d4f2d', '#e9dcc0', -0.08); cloth(262, 208, '#7a6fa0', '#5d547d', '#e9dcc0', 0.12);
        for (const [x, y, r] of [[196, 142, 0.3], [214, 150, -0.16], [300, 140, 0.7]]) put(x, y, 1, () => { limb([[-70, 3], [70, 3]], 'rgba(60,40,40,.25)', 7); limb([[-70, 0], [70, 0]], '#8a5a34', 7); limb([[-68, -2], [66, -2]], '#b08050', 2); }, r); });
    },
    /** 监牢门口。day 1 是第二天早上 */
    front: (X) => frontSet(X), frontDay: (X) => frontSet(X),
    cell: (X) => cell(X, 0), cellLate: (X) => cell(X, 1), cellDay: (X) => cell(X, 0.02),
    /** 一排牢房 */
    cells({ now, p, s, B }) {
      const q = p.shake * (s < B.dur ? 1 : 0.4), j = [Math.sin(now * 41) * 5 * q, Math.sin(now * 53 + 1) * 4 * q], c0 = cam(p, now), v = { ...c0, cx: c0.cx + j[0], cy: c0.cy + j[1] }, o = B.p.late ? 1 : p.open, L = p.lamp; S.wash(['#1f1a2e', '#2c263c']);
      lens(v, 1, () => {
        for (let r = 0; r < 13; r++) for (let n = -14; n < 22; n++) box(n * 58 + (r % 2) * 29, -60 + r * 24, 55, 21, ['#4a4258', '#433b50', '#524a60'][wrapN(n * 5 + r * 3, 3)], 2);
        box(-1600, 236, 3600, 900, '#3a3148'); box(-1600, 236, 3600, 4, '#5a5068'); for (let n = 0; n < 26; n++) limb([[-400 + n * 48, 246 + RN[n] * 40], [-386 + n * 48, 244 + RN[n] * 40]], '#8a7850', 1.6);
        [[-90, 'x'], [60, 'a'], [200, 'mid'], [340, 'b'], [490, 'x']].forEach(([x, id], i) => {
          const mid = id === 'mid'; box(x - 66, 84, 132, 154, '#6a6076', 4); box(x - 56, 94, 112, 144, '#171224', 2); g.save(); g.beginPath(); g.rect(x - 56, 94, 112, 144); g.clip(); if (mid) glow(x, 190, 120, 0.55 + 0.2 * L, '255,206,130'); else { glow(x, 190, 90, 0.2 + 0.4 * L, L > 0.3 ? '255,206,130' : '150,170,240'); }
          if (mid) { person('paulbare', x - 30, 236, { sit: 1, seat: 10, nod: -0.24, h1: [20, -50 + Math.sin(now * 2) * 2], h2: [14, -44] }); person('silasbare', x + 32, 238, { face: -1, sit: 1, seat: 10, nod: -0.2, h1: [20, -46], h2: [14, -42] }); if (o < 0.5) { box(x - 26, 224, 52, 14, '#6b4a32', 2); box(x - 26, 224, 52, 5, '#8f6844', 2); } else { box(x - 40, 236, 52, 6, '#8f6844', 2); box(x + 6, 238, 50, 6, '#6b4a32', 2); } }
          else { const P = id === 'a' ? [['con1', -22, 1], ['con3', 22, 1]] : id === 'b' ? [['con2', -16, -1], ['con1', 28, -1]] : [['con3', 0, i ? -1 : 1]]; P.forEach(([w, u, f], n) => { const st = n === 0 && o > 0.5; person(w, x + u, 238, { face: f, sit: st ? 0 : 1, seat: 11, legs: 'cross', nod: st ? 0 : -0.12, h1: st ? [16, -58] : [12, -34], h2: st ? [10, -54] : null }); const wx = x + u + f * 12, wy = 206; if (o < 0.4) A.chainOf(x + u - f * 14, 150, wx, wy, 8); else A.chainOf(x + u - 14, 238, x + u + 18, 240, 2); }); }
          g.restore();
          // 铁栅门：开了就转到一边
          g.save(); g.translate(x - 56, 0); g.transform(lerp(1, 0.2, o), lerp(0, 0.12, o), 0, 1, 0, 0); for (let n = 0; n < 9; n++) limb([[4 + n * 13, 96], [4 + n * 13, 236]], '#8a8590', 3.8); for (const y of [100, 164, 230]) limb([[0, y], [112, y]], '#6c6876', 5); box(94, 156, 15, 18, '#b08a4a', 2); g.restore();
        });
        if (q > 0.02 || (o > 0.5 && !B.p.late)) { for (let n = 0; n < 40; n++) { const u = wrapN(now * 0.7 + RN[n], 1); oval(-100 + RN[n + 40] * 600, -20 + u * 260, 1.6 + RN[n + 80] * 2.6, 1.6 + RN[n + 80] * 2, `rgba(206,190,180,${0.75 * (1 - u)})`); } const C = [[130, -20], [124, 20], [136, 48], [126, 82]]; limb(C, '#120e1c', 5); limb([[272, 0], [264, 34], [274, 60], [268, 84]], '#120e1c', 4); }
        if (L > 0.02) { person('jailer', 128, 262, { h1: [30, -78], lean: 0.06, nod: 0.05 }); S.oil(160, 186, 1.1, now, L); person('servant', 272, 262, { face: -1, h1: [28, -74] }); S.oil(242, 190, 1.1, now, L); }
      });
    },
    /** 牢房外的过道：门一扇一扇开着，里面漆黑 */
    hall(X) {
      const { now, p, s } = X, v = cam(p, now); S.wash(['#1a1628', '#2a2438']); lens(v, 1, () => {
        for (let r = 0; r < 13; r++) for (let n = -14; n < 22; n++) box(n * 58 + (r % 2) * 29, -60 + r * 24, 55, 21, ['#3e374c', '#383145', '#453e52'][wrapN(n * 5 + r * 3, 3)], 2); box(-1600, 232, 3600, 900, '#2c2539'); box(-1600, 232, 3600, 3, '#4d455c');
        for (const x of [-120, 84, 296, 500]) { box(x - 42, 92, 84, 142, '#5a5166', 3); box(x - 33, 101, 66, 133, '#07060d'); g.save(); g.translate(x + 33, 0); g.transform(0.42, -0.16, 0, 1, 0, 0); for (let n = 0; n < 7; n++) limb([[3 + n * 10, 104], [3 + n * 10, 234]], '#8a8590', 3.6); for (const y of [108, 168, 228]) limb([[0, y], [66, y]], '#6c6876', 5); g.restore(); }
        glow(190, 70, 170, 0.3, '150,170,240'); if (p.voice > 0.02) for (let n = 0; n < 14; n++) { const u = wrapN(now * 0.35 + n / 14, 1); oval(296 - u * 90, 176 + (RN[n] - 0.5) * 70 * (0.3 + u), 2.2, 2.2, `rgba(255,220,150,${p.voice * Math.sin(Math.PI * u)})`); } if (p.voice > 0.02) glow(296, 178, 70, 0.5 * p.voice, '255,206,130');
        play(X); if (p.drop > 0.02) { limb([[226, 252], [264, 247]], '#dfe4ea', 4); limb([[230, 246], [234, 257]], '#d9a24a', 3.4); }
      });
    },
    /** 监牢外的院子，夜里 */
    yard(X) { const { now, p } = X, v = cam(p, now); sky('night', v, now, { sun: [90, 26, 13], hills: ['#2c3160', '#232650'] }); lens(v, 0.6, () => { for (let n = -8; n < 14; n++) A.block(n * 70, 212, 62, 36 + RN[n + 40] * 30, { time: 'night', lit: n % 4 ? 0 : 0.7, seed: n + 90 }); }); lens(v, 1, () => { flat(228, '#454064'); for (let n = -14; n < 22; n++) limb([[n * 70, 230], [(n * 70 - 200) * 1.8 + 200, 340]], 'rgba(20,14,40,.25)', 1.4); box(380, 60, 400, 172, '#5a5068'); box(374, 52, 420, 12, '#48405a'); box(410, 128, 60, 104, '#17131f', 3); for (const x of [366]) A.torch(x, 170, 1.1, now); glow(330, 170, 170, 0.3); A.torch(20, 238, 1.6, now); box(10, 230, 20, 12, '#5a4a4a', 2); play(X); }); },
    /** 井边：洗伤口；后来受洗 */
    wash(X) {
      const { now, p, s, B } = X, v = cam(p, now); sky('night', v, now, { sun: [310, 26, 12], hills: ['#2c3160', '#232650'] }); lens(v, 1, () => { box(-200, 70, 260, 160, '#6b5a68'); box(-206, 62, 272, 12, '#574858'); box(-10, 132, 44, 98, '#ffcf82', 3); glow(12, 180, 130, 0.5, '255,190,100'); flat(228, '#4a4568'); poly([[-10, 230], [34, 230], [130, 330], [-20, 330]], 'rgba(255,196,110,.16)'); S.well(330, 236, 1.05); S.oil(226, 246, 1.1, now); glow(210, 210, 150, 0.32);
        const po = p.pour > 0.02; if (!po) { play(X); T.HOLD.basin(116, 252); } else { play(X); T.HOLD.basin(206, 254); put(188, 150, 0.7, () => jar(0, 0, 1.1), 1.9); for (let n = 0; n < 12; n++) { const u = wrapN(now * 1.4 + n / 12, 1); oval(212 + Math.sin(n) * 3, 156 + u * 34, 2.2, 3.4, `rgba(190,226,240,${0.9 - u * 0.4})`); } } });
    },
    /** 狱卒家：一家人围着桌子 */
    meal({ now, p }) { const v = cam(p, now); room(v, now, { time: 'night', lit: 1, wall: '#d6a070', door: 430, wins: [90, 290], rug: null }); lens(v, 1, () => { [['jgran', 34, 1], ['silas', 78, 1], ['paul', 124, 1], ['jailer', 180, -1], ['jwife', 228, -1], ['jgirl', 268, -1], ['child', 304, -1]].forEach(([w, x, f], n) => { const kid = n > 4; box(x - 14, 218, 26, 5, '#7a5236', 2); person(w, x, kid ? 238 : 244, { face: f, k: kid ? 0.82 : 1, sit: 1, seat: kid ? 33 : 27, h1: n === 3 ? [34, -58 + Math.sin(now * 2) * 3] : [20, -52 + Math.sin(now * 2 + n) * 3], h2: [16, -50], nod: Math.sin(now * 1.6 + n * 1.3) * 0.07 }); }); board(-4, 336, now, { dk: 0.12 }); A.loaf(152, 191, 1.1); S.oil(200, 200, 1.1, now); glow(180, 180, 170, 0.3); }); },
    /** 吕底亚家：架子上都是紫布 */
    lydia(X) { const { now, p } = X, v = cam(p, now); room(v, now, { time: 'day', wall: '#d9b490', base: '#8a5a7a', door: -10, wins: [170], shelf: 'purple', rug: '#7a4f8a' }); lens(v, 1, () => { limb([[270, 84], [420, 84]], '#7a5236', 4); for (const [x, c] of [[300, '#7a2f86'], [346, '#a04a9a'], [392, '#5e2168']]) poly([[x - 19, 84], [x + 19, 84], [x + 20 + Math.sin(now + x) * 2, 150], [x - 18, 152]], c); play(X); }); },
    west(X) { const { now, p } = X, v = cam(p, now); road(v, now, { time: 'dusk', town: 0, coast: 1, hills: ['#8a7090', '#8a8068'], sun: [320, 130, 18] }); lens(v, 1, () => play(X)); },
  };
  function shore(X) {
      const { now, p, s, B } = X, v = cam(p, now), nt = p.night, V = p.vis; sky(nt > 0.75 ? 'night' : 'dusk', v, now, { sun: nt > 0.75 ? [90, 30, 12] : [300, 150, 19], hills: null }); const t = nt > 0.75 ? 'night' : 'dusk';
      lens(v, 0.6, () => { const c = t === 'night' ? '#223060' : '#7d5a7a'; box(-1500, 176, 3400, 600, c); for (let n = 0; n < 46; n++) { const x = -420 + RN[n] * 1300, y = 182 + RN[n + 50] * 60; limb([[x, y], [x + 16 + Math.sin(now + n) * 4, y]], t === 'night' ? 'rgba(170,190,240,.4)' : 'rgba(255,196,150,.5)', 1.5); } });
      lens(v, 1, () => {
        if (V > 0.02) { fade(V, () => { poly([[252, 224], [276, 204], [330, 198], [400, 200], [440, 224]], '#6f6a78'); poly([[262, 224], [290, 210], [380, 208], [426, 224]], '#c9b48a'); }); S.above(336, 214, 0.8 * V, now); glow(336, 164, 110, 0.6 * V, '255,232,176'); fade(V, () => person('macedon', 338, 212, { face: -1, h1: [36, -68 + Math.sin(now * 2) * 4], h2: [33, -56 + Math.sin(now * 2 + 1) * 4], lean: 0.14 })); for (let n = 0; n < 9; n++) limb([[300 - n * 13, 226 + n * 2.6], [320 - n * 10, 226 + n * 2.6]], `rgba(255,226,160,${0.5 * V})`, 2); }
        const G = t === 'night' ? '#4a4a6e' : '#b08a74'; poly([[-1500, 224], [120, 226], [186, 234], [236, 250], [262, 290], [280, 900], [-1500, 900]], G); limb([[120, 226], [186, 234], [236, 250], [262, 290]], t === 'night' ? '#aab4dc' : '#f4dcc0', 3 + Math.sin(now * 1.3)); for (let n = 0; n < 20; n++) oval(-300 + RN[n] * 480, 240 + RN[n + 20] * 60, 8, 2, 'rgba(30,20,50,.18)'); if (t === 'night') { S.blaze(4, 246, 16, 22, now); } play(X);
      });
    }
  function frontSet(X) {
    const { now, p, B } = X, v = cam(p, now), day = B.p.day > 0.5, t = day ? 'day' : 'dusk'; sky(t, v, now, { sun: day ? [60, 24, 15] : [60, 122, 17], hills: ['#9a86a0', '#7f7a72'].map((c) => tone(c, t)) }); lens(v, 0.6, () => { flat(196, tone('#b9a586', t)); for (let n = -8; n < 14; n++) A.block(n * 70, 208, 62, 36 + RN[n + 40] * 30, { time: t, lit: day ? 0 : 0.5, seed: n + 90 }); });
    lens(v, 1, () => { const c = tone('#a5978c', t), d = tone('#877a74', t); box(226, 30, 460, 204, c); for (let r = 0; r < 8; r++) for (let n = 0; n < 9; n++) box(228 + n * 52 + (r % 2) * 26, 34 + r * 25, 49, 22, (n + r) % 3 ? c : d, 2); box(218, 22, 480, 14, d); flat(230, tone('#c9b392', t)); for (let n = -14; n < 22; n++) limb([[n * 70, 232], [(n * 70 - 200) * 1.8 + 200, 340]], 'rgba(80,50,50,.18)', 1.4); box(268, 112, 82, 122, d, 3); box(276, 120, 66, 114, '#17131f', 2); if (day) { g.save(); g.translate(342, 0); g.transform(0.6, 0.1, 0, 1, 0, 0); box(0, 120, 60, 114, '#6b4a32'); for (const y of [146, 206]) limb([[2, y], [58, y]], '#8a8590', 4); g.restore(); } else { box(276, 120, 30, 114, '#5a3d2c'); for (const y of [146, 206]) limb([[278, y], [304, y]], '#8a8590', 4); A.torch(364, 160, 1.1, now); } for (const x of [410, 470]) { box(x, 84, 30, 26, '#1d1826', 2); for (const u of [8, 15, 22]) limb([[x + u, 84], [x + u, 110]], '#8a8590', 2.4); } play(X); });
  }
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
