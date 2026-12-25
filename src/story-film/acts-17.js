// 《使徒行传》第 17 章，「讲成故事」的写法：一座城接一座城被人赶出来，最后一个人站在满城神像的雅典；路边一座没有像的祭坛，和山上的一场讲话。
// 人物长相在 bible-stage.js 与 acts-stage.js。p 里的 cx、cy、z 是镜头；cast 是这一刻在场的人（位置、姿势），上一刻也在的人自己走过去。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK, actsStage, travels } from './acts-stage.js';

const MORE = {
  ...ACTS_FOLK,
  jason: { ...FOLK.man, top: '#5f8f8a', cloth: '#5f8f8a', shade: '#466f6b', sash: '#f0dca8', hair: '#5a4636', beard: '#5a4636' }, envy: { ...FOLK.man, top: '#6a4a5a', cloth: '#6a4a5a', shade: '#503645', sash: '#d9b060', wrap: '#e2d6bc', band: '#503645' }, envy2: { ...FOLK.elder, top: '#5a6048', cloth: '#5a6048', shade: '#434836', sash: '#d9c08a', beard: '#6a625c' },
  idler: { ...FOLK.servant, top: '#8a6a4a', cloth: '#8a6a4a', shade: '#684e35', sash: '#4a3a30', beard: '#2a1c1a' }, idler2: { ...FOLK.servant, skin: '#a86f48', top: '#a0523f', cloth: '#a0523f', shade: '#7c3d2f', sash: '#e0b060', turban: '#6a5a4a' }, off: { ...FOLK.governor, sash: '#5f7f9f', edge: '#5f7f9f' }, off2: { ...FOLK.governor, hair: '#8a8078', sash: '#5f7f9f', edge: '#5f7f9f' },
  lady: { ...FOLK.woman, wrap: undefined, bun: 1, top: '#e0b0a0', cloth: '#e0b0a0', shade: '#bb8a7c', sash: '#a83f5f', edge: '#f4cf7d' }, stoic: { ...FOLK.elder, wrap: undefined, top: '#6f86a0', cloth: '#6f86a0', shade: '#54687e', sash: '#e9dcc0', beard: '#8a8078', hair: '#8a8078' }, epicure: { ...FOLK.governor, top: '#c9a24a', cloth: '#c9a24a', shade: '#a07f35', sash: '#7a3f5a', edge: '#f4e2b4', hair: '#5a3a2a', beard: '#5a3a2a' },
  dionysius: { ...FOLK.governor, hair: '#6a6058', beard: '#6a6058', sash: '#4f6f9f', edge: '#4f6f9f' }, damaris: { ...FOLK.woman, wrap: undefined, bun: 1, hair: '#4a2a1c', top: '#4f9a8a', cloth: '#4f9a8a', shade: '#3a776a', sash: '#f4e2b4', edge: '#f4cf7d' }, athenian: { ...FOLK.governor, top: '#b86a5a', cloth: '#b86a5a', shade: '#935044', sash: '#f0dca8', edge: '#f0dca8', hair: '#2a1c1a' }, blind: { ...FOLK.man, top: '#a59a88', cloth: '#a59a88', shade: '#80766a', sash: '#5a4a40' },
};
const fl = (w, x, f = 1, o = {}) => ({ w, x, y: 246, f, on: 'floor', ...o });
const SYN = [fl('man', 96), fl('jason', 58), fl('citizen2', 20), fl('lady', 262, -1), fl('romanj', 300, -1), fl('man2', 338, -1), fl('envy', 384, -1), fl('envy2', 422, -1)];
const READ = { w: 'paul', x: 172, y: 242, h1: [34, -52], h2: [28, -50] };
const TRY = (o = {}) => [{ w: 'off', x: 316, y: 212, f: -1, on: 'stool', ...o.m }, { w: 'off2', x: 366, y: 212, f: -1, on: 'stool', ...o.m2 }, { w: 'cretan', x: 108, y: 242, nod: 0.2 }, { w: 'jason', x: 152, y: 242, ...o.j }, { w: 'idler', x: 62, y: 242, h1: [32, -66], h2: [28, -60] }, { w: 'envy', x: 216, y: 242, h1: [32, -82], talk: 1, ...o.e }];
const HILL = (o = {}) => [{ w: 'paul', x: 196, y: 238, ...o }];
/** 山上坐着听的人：左边一层，右边两层 */
const SEATS = [['athenian', 8, 226, 1], ['philosopher', 50, 232, 1], ['citizen', 92, 238, 1], ['dionysius', 292, 236, -1], ['damaris', 332, 230, -1], ['stoic', 372, 224, -1], ['epicure', 412, 218, -1], ['citizen2', -36, 220, 1], ['lady', 452, 212, -1]];
const seat = (o = {}, all = {}) => SEATS.map(([w, x, y, f]) => ({ w, x, y, f, sit: 1, seat: 24, h1: [18, -34], ...all, ...o[w] }));

const L0 = { cx: 200, cy: 138, z: 1 };
const START = {
  west: { ...L0 }, syn: { ...L0 }, market: { ...L0 }, jason: { ...L0, open: 0 }, court: { ...L0 }, night: { ...L0 }, berea: { ...L0 }, study: { ...L0, n: 0 }, chase: { ...L0 }, coast: { ...L0 }, arrive: { ...L0 }, gods: { ...L0 }, foot: { ...L0 }, altar: { ...L0, dusk: 0 }, agora: { ...L0 }, climb: { ...L0 },
  hill: { ...L0, dusk: 0 }, altarDay: { ...L0, dusk: 0 }, hill2: { ...L0, dusk: 0 }, gift: { ...L0 }, dark: { ...L0, near: 0, x: 0 }, hill3: { ...L0, dusk: 0 }, shop: { ...L0 }, hill4: { ...L0, dusk: 0 }, hill5: { ...L0, dusk: 1 }, stairs: { ...L0 }, altarLate: { ...L0, dusk: 1 }, on: { ...L0 }, tents: { ...L0 },
};
export const BEATS = chain(START, [
  ['从腓立比出来', 'west', 7, { cx: 196, cy: 148, z: 1.2, cast: [{ w: 'timothy', x: 92, walk: 2, v: 5.2, pack: 1 }, { w: 'silas', x: 140, walk: 1, v: 5.4, pack: 1, lean: 0.08 }, { w: 'paul', x: 192, walk: 0, v: 5.3, lean: 0.12, h1: [22, -50], hold: 'staff' }] }],
  ['先进会堂', 'syn', 7, { cx: 190, cy: 146, z: 1, cast: [...SYN, { w: 'silas', x: 128, y: 240, from: -80 }, { w: 'paul', x: 172, y: 242, from: -40 }] }],
  ['他打开经书讲', 'syn', 7, { cx: 196, cy: 154, z: 1.5, cast: [...SYN, fl('silas', 128, 1, { y: 242 }), READ] }],
  ['必须受害，又要从死里复活', 'syn', 7, { cx: 188, cy: 144, z: 2.2, cast: [...SYN, fl('silas', 128, 1, { y: 242 }), { ...READ, h1: [32, -78], talk: 1, nod: -0.05 }] }],
  ['有人听进去了', 'syn', 7, { cx: 196, cy: 146, z: 1.12, cast: [fl('envy', 384, -1), fl('envy2', 422, -1), fl('man2', 338, -1), { w: 'silas', x: 128, y: 240 }, { w: 'paul', x: 172, y: 242, h1: [28, -62] }, { w: 'man', x: 92, y: 242, h1: [22, -56] }, { w: 'jason', x: 54, y: 242, h1: [22, -60] }, { w: 'lady', x: 250, y: 242, f: -1, h1: [22, -58] }, { w: 'romanj', x: 292, y: 242, f: -1, h1: [22, -62] }] }],
  ['就嫉妒了', 'syn', 6, { cx: 372, cy: 152, z: 2, cast: [{ w: 'envy', x: 384, y: 242, f: -1, nod: 0.1, h1: [10, -58] }, { w: 'envy2', x: 424, y: 242, f: -1, lean: 0.14, h1: [18, -80] }, { w: 'lady', x: 250, y: 242, f: -1 }, { w: 'romanj', x: 292, y: 242, f: -1 }, { w: 'paul', x: 172, y: 242 }, { w: 'silas', x: 128, y: 240 }] }],
  ['找来几个游荡的人', 'market', 7, { cx: 206, cy: 148, z: 1.2, cast: [{ w: 'idler', x: 250, y: 240, f: -1, h1: [26, -56] }, { w: 'idler2', x: 292, y: 242, f: -1 }, { w: 'thug', x: 332, y: 240, f: -1 }, { w: 'envy2', x: 140, y: 240, from: 30 }, { w: 'envy', x: 188, y: 242, from: 76, h1: [32, -58], hold: 'purse', carry: 1 }] }],
  ['冲到耶孙家门口', 'jason', 7, { cx: 204, cy: 146, z: 1.05, mob: 1, cast: [{ w: 'envy', x: 96, y: 240, from: -20, h1: [34, -88], talk: 1 }, { w: 'thug', x: 142, y: 242, from: 20, h1: [30, -96] }, { w: 'idler2', x: 188, y: 242, from: 70, h1: [34, -76], h2: [30, -68], lean: 0.16 }, { w: 'idler', x: 232, y: 242, from: 110, h1: [34, -72], h2: [30, -62], lean: 0.24 }] }],
  ['门撞开了', 'jason', 6, { cx: 270, cy: 152, z: 1.75, open: 1, mob: 1, cast: [{ w: 'envy', x: 96, y: 240, h1: [16, -60] }, { w: 'thug', x: 142, y: 242 }, { w: 'idler2', x: 188, y: 242, nod: 0.05 }, { w: 'idler', x: 238, y: 242, lean: 0.24, h1: [22, -52] }] }],
  ['拖到地方官那里', 'court', 7, { cx: 200, cy: 146, z: 1.05, mob: 1, cast: TRY({ j: { from: 40, lean: 0.2 }, e: { from: 90 } }) }],
  ['后面还有一句更重的', 'court', 7, { cx: 262, cy: 142, z: 1.75, mob: 1, cast: TRY({ m: { lean: 0.16, nod: 0.05 }, m2: { f: -1, h1: [14, -62] } }) }],
  ['收了耶孙的保证金', 'court', 7, { cx: 244, cy: 150, z: 1.55, mob: 0, cast: [TRY({ m: { h1: [34, -40] } })[0], TRY()[1], TRY()[2], { w: 'jason', x: 246, y: 242, from: 152, h1: [32, -70], hold: 'purse', carry: 1 }, { w: 'envy', x: 80, y: 242, f: -1 }] }],
  ['天一黑', 'night', 7, { cx: 200, cy: 146, z: 1.1, cast: [{ w: 'cretan', x: 60, y: 242, h1: [20, -88] }, { w: 'man', x: 104, y: 240, h1: [28, -70], hold: 'lamp', carry: 1 }, { w: 'silas', x: 214, y: 242, from: 140, pack: 1 }, { w: 'paul', x: 262, y: 242, from: 184, pack: 1 }] }],
  ['保罗把包一放，又进了会堂', 'berea', 7, { cx: 200, cy: 146, z: 1.05, cast: [fl('man2', 262, -1), fl('citywoman', 300, -1), fl('elder', 338, -1), fl('citizen', 376, -1), { w: 'silas', x: 96, y: 240, from: -20 }, { w: 'paul', x: 146, y: 242, from: 26 }] }],
  ['可是他们不光是听', 'berea', 7, { cx: 250, cy: 156, z: 1.6, cast: [fl('silas', 96, 1), { w: 'paul', x: 146, y: 242, h1: [34, -74], talk: 1 }, fl('man2', 262, -1, { lean: 0.12, h1: [18, -46] }), fl('citywoman', 300, -1, { lean: 0.1 }), fl('elder', 338, -1, { h1: [24, -34], h2: [18, -32], hold: 'scroll', nod: 0.35 }), fl('citizen', 376, -1, { lean: 0.1 })] }],
  ['人散了，灯还亮着', 'study', 7, { cx: 200, cy: 158, z: 1.2, n: 1 }],
  ['天天都这样查', 'study', 7, { cx: 206, cy: 192, z: 2.6, n: 4 }],
  ['也追到这里来了', 'chase', 7, { cx: 200, cy: 144, z: 1.05, cast: [{ w: 'envy', x: 268, y: 242, from: 400, f: -1, h1: [34, -84], talk: 1 }, { w: 'idler', x: 312, y: 242, from: 444, f: -1, h1: [26, -92] }, { w: 'thug', x: 352, y: 240, from: 484, f: -1, h1: [24, -80] }, { w: 'paul', x: 112, y: 242, nod: 0.05 }, { w: 'man2', x: 160, y: 242, h1: [28, -62], h2: [-20, -58] }] }],
  ['立刻送他往海边去', 'coast', 7, { cx: 204, cy: 146, z: 1.05, cast: [{ w: 'timothy', x: 34, y: 238, h1: [18, -92], talk: 1 }, { w: 'silas', x: 76, y: 240, h1: [20, -90] }, { w: 'man2', x: 186, y: 242, from: 120, pack: 1 }, { w: 'paul', x: 238, y: 242, from: 166, pack: 1 }, { w: 'citizen', x: 288, y: 240, from: 214 }] }],
  ['叫西拉和提摩太尽快来找他', 'arrive', 7, { cx: 196, cy: 150, z: 1.45, cast: [{ w: 'paul', x: 226, y: 242, f: -1, pack: 1, h1: [32, -62], talk: 1 }, { w: 'man2', x: 164, y: 242, h1: [24, -54] }, { w: 'citizen', x: 118, y: 240 }] }],
  ['保罗一个人站在', 'arrive', 8, { cx: 206, cy: 128, z: 0.78, cast: [{ w: 'citizen', x: -150, y: 240, t: 6 }, { w: 'man2', x: -106, y: 242, t: 6 }, { w: 'paul', x: 226, y: 242, f: 1, pack: 1, nod: -0.1 }] }],
  ['雅典是希腊最有名的城', 'gods', 7, { cx: 130, cy: 142, z: 1.02, cast: [{ w: 'paul', x: 120, y: 244, from: 20 }] }],
  ['街口立着一位神', 'gods', 8, { cx: 262, cy: 132, z: 1.18, cast: [{ w: 'paul', x: 232, y: 244, nod: -0.2, t: 4 }] }],
  ['有人把花放在石像脚下', 'foot', 7, { cx: 214, cy: 122, z: 0.92 }],
  ['他越走，心里越激愤', 'gods', 7, { cx: 356, cy: 144, z: 1.95, cast: [{ w: 'paul', x: 350, y: 244, from: 262, nod: 0.12, lean: 0.06 }] }],
  ['他在路边看见一座祭坛', 'altar', 7, { cx: 200, cy: 146, z: 1.08, cast: [{ w: 'paul', x: 118, y: 242, from: 20 }] }],
  ['石头上刻着一行字', 'altar', 7, { cx: 236, cy: 196, z: 2.7, cast: [{ w: 'paul', x: 118, y: 242 }] }],
  ['保罗在它前面停住了', 'altarLate', 8, { cx: 190, cy: 150, z: 1.35, dusk: 1, cast: [{ w: 'paul', x: 160, y: 242, nod: 0.24, h1: [34, -46] }] }],
  ['天天到集市上去', 'agora', 7, { cx: 200, cy: 146, z: 1.05, cast: [{ w: 'paul', x: 186, y: 242, h1: [32, -70], talk: 1 }, { w: 'citywoman', x: 246, y: 240, f: -1, h1: [20, -48] }, { w: 'servant', x: 288, y: 242, f: -1 }, { w: 'citizen2', x: 128, y: 240 }] }],
  ['两派哲学家也来跟他争论', 'agora', 7, { cx: 246, cy: 146, z: 1.6, cast: [{ w: 'paul', x: 186, y: 242, h1: [26, -58] }, { w: 'epicure', x: 252, y: 242, from: 380, f: -1, h1: [24, -82], h2: [8, -44], talk: 1 }, { w: 'stoic', x: 298, y: 240, from: 430, f: -1 }, { w: 'philosopher', x: 342, y: 240, from: 470, f: -1 }] }],
  ['他像是在宣传外国的神', 'agora', 6, { cx: 292, cy: 140, z: 2.1, cast: [{ w: 'paul', x: 186, y: 242 }, { w: 'epicure', x: 252, y: 242, f: 1, h1: [16, -52] }, { w: 'stoic', x: 304, y: 240, f: -1, h1: [28, -74], h2: [8, -46], talk: 1 }, { w: 'philosopher', x: 346, y: 240, f: -1 }] }],
  ['上了一座小石山', 'climb', 7, { cx: 200, cy: 142, z: 1.02 }],
  ['你讲的这新教导是什么', 'hill', 7, { cx: 246, cy: 150, z: 1.6, cast: [...seat(), ...HILL({ x: 196 }), { w: 'philosopher', id: 'ask', x: 256, y: 240, f: -1, h1: [30, -60], talk: 1 }] }],
  ['石阶上很快坐满了人', 'hill', 8, { cx: 200, cy: 128, z: 0.84, cast: [...seat(), ...HILL({ x: 130, f: -1 })] }],
  ['保罗一个人站到当中', 'hill', 6, { cx: 200, cy: 142, z: 1.35, cast: [...seat(), ...HILL()] }],
  ['我看你们在各方面都很敬畏神明', 'hill', 6, { cx: 200, cy: 140, z: 2.3, cast: [...seat(), ...HILL({ h1: [32, -64], h2: [-24, -58], talk: 1 })] }],
  ['他说起了路边那座祭坛', 'altarDay', 7, { cx: 232, cy: 150, z: 1.55, dusk: 0.0, cast: [] }],
  ['你们不认识却敬拜的', 'hill2', 7, { cx: 206, cy: 142, z: 1.7, cast: [...seat({}, { lean: 0.1 }), ...HILL({ h1: [36, -76] })] }],
  ['对面那座山顶上，正立着', 'hill2', 9, { cx: 236, cy: 82, z: 1.35, cast: [...seat({}, { nod: 0 }), ...HILL({ h1: [32, -102], nod: -0.14 })] }],
  ['把生命、气息和一切都赐给', 'gift', 8, { cx: 200, cy: 146, z: 1.12 }],
  ['在黑屋子里伸着手', 'dark', 8, { cx: 170, cy: 146, z: 1.25, x: 1 }],
  ['其实他离我们每一个人都不远', 'dark', 8, { cx: 216, cy: 146, z: 1.2, x: 1.25, near: 1 }],
  ['石阶上的人都认得', 'hill3', 7, { cx: 322, cy: 146, z: 2, cast: [...seat({ dionysius: { nod: -0.14 }, damaris: { nod: -0.1, h1: [14, -52] } }, { nod: 0.24 }), ...HILL({ h1: [32, -66], talk: 1 })] }],
  ['像人凭手艺和心思雕刻出来的东西', 'shop', 7, { cx: 200, cy: 146, z: 1.25 }],
  ['从前人不认识，上帝不追究', 'hill4', 7, { cx: 200, cy: 134, z: 1.1, dusk: 0, cast: [...seat(), ...HILL({ h1: [34, -80], h2: [-28, -72], talk: 1 })] }],
  ['日子已经定了', 'hill4', 7, { cx: 196, cy: 126, z: 1.9, dusk: 0, cast: [...seat(), ...HILL({ h1: [22, -104], nod: -0.2 })] }],
  ['有人笑出声来', 'hill4', 6, { cx: 58, cy: 150, z: 1.85, dusk: 0, cast: [...seat({ athenian: { lean: -0.24, nod: -0.24, h1: [14, -40], talk: 1 }, philosopher: { h1: [28, -56], talk: 1 }, citizen2: { nod: -0.2 }, citizen: { f: -1, nod: 0.1, h1: [12, -60] } }), ...HILL()] }],
  ['有人站起来，拍拍衣服上的灰', 'hill5', 7, { cx: 340, cy: 142, z: 1.4, dusk: 1, cast: [...seat({ epicure: { sit: 0, y: 240, x: 420, f: 1, h1: [14, -40], talk: 1 }, stoic: { sit: 0, y: 240, x: 372, f: -1, h1: [22, -66] }, lady: { sit: 0, y: 240, x: 540, t: 5 } }), ...HILL()] }],
  ['从他们当中走了出去', 'hill5', 7, { cx: 180, cy: 136, z: 0.95, dusk: 1, cast: [...seat({ dionysius: { sit: 0, y: 240, nod: 0.05 }, damaris: { sit: 0, y: 238 }, epicure: { x: 620, y: 240, sit: 0 }, stoic: { x: 580, y: 240, sit: 0 }, athenian: { x: -190, sit: 0, y: 240 }, lady: { x: 640, y: 240, sit: 0 } }), ...HILL({ x: 66, y: 246, t: 5.4, nod: 0.16 })] }],
  ['石阶很长，他一个人往下走', 'stairs', 8, { cx: 190, cy: 134, z: 0.95, m: 0 }],
  ['后面有脚步声', 'stairs', 6, { cx: 190, cy: 140, z: 1.7, m: 1 }],
  ['一个是丢尼修', 'stairs', 8, { cx: 214, cy: 136, z: 1.2, m: 2 }],
  ['那座没有像的祭坛还在那里', 'altarLate', 8, { cx: 200, cy: 146, z: 1.05, cast: [{ w: 'citizen2', x: -4, y: 240, from: -110 }, { w: 'damaris', x: 42, y: 240, from: -70 }, { w: 'dionysius', x: 88, y: 242, from: -30 }, { w: 'paul', x: 140, y: 242, from: 20, h1: [30, -58] }] }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), A = actsStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, rock, jar, tree } = S, { mix, tone } = A;
  const T = travels(S, A, K, BEATS, { ...FOLK, ...MORE }), { play, room, board, road, wrapN } = T;
  const walk = (o) => (X) => { const { now, p } = X, v = cam(p, now); road(v, now, o); lens(v, 1, () => play(X)); };
  const cypress = (x, y, k, c) => put(x, y, k, () => { g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-14, -40, 0, -92); g.quadraticCurveTo(14, -40, 9, 0); g.fillStyle = c; g.fill(); });
  /** 希腊神像，立在石座上：kind 0 举手的，1 拿矛和盾的，2 垂着衣褶的；没有五官 */
  const idol = (x, y, k, kind, c = '#efe9dc', d = '#c4bcac', base = 1) => put(x, y, k, () => {
    if (base) { box(-30, -44, 60, 44, '#c9bba0'); box(12, -44, 18, 44, '#ab9d84'); box(-35, -50, 70, 8, '#e6dac0', 1); box(-35, -6, 70, 8, '#b0a184', 1); } g.save(); if (base) g.translate(0, -50);
    if (kind === 2) { poly([[-17, 0], [-12, -50], [-15, -82], [15, -82], [12, -50], [19, 0]], c); for (const u of [-9, -2, 5, 11]) limb([[u * 0.8, -48], [u * 1.2, -3]], d, 2.4); limb([[-14, -78], [-20, -54], [-7, -46]], c, 7); limb([[14, -78], [24, -58], [32, -66]], c, 7); poly([[26, -64], [40, -64], [36, -56], [30, -56]], d); } else { limb([[-7, -44], [-9, -22], [-10, -2]], d, 11); limb([[7, -44], [12, -22], [10, -2]], c, 11); poly([[-13, -46], [-15, -82], [15, -82], [12, -46]], c); poly([[-14, -48], [13, -48], [17, -28], [-16, -26]], d); if (kind === 0) { limb([[13, -78], [28, -92], [36, -112]], c, 7.4); limb([[-13, -78], [-24, -62], [-20, -46]], d, 7.4); limb([[31, -122], [42, -102]], '#d9b050', 4); } else { limb([[13, -78], [25, -66], [32, -76]], c, 7.4); limb([[32, -2], [32, -132]], '#c98f3a', 3); poly([[28, -130], [32, -146], [36, -130]], '#c98f3a'); limb([[-13, -78], [-20, -58]], d, 7.4); oval(-22, -44, 15, 20, '#c98f3a'); oval(-22, -44, 10, 14, '#dba94e'); } }
    limb([[0, -82], [0, -92]], c, 8); oval(1, -98, 9.6, 11, c); oval(-1.4, -101, 10.4, 9, d); if (kind === 1) { poly([[-10, -102], [11, -104], [8, -114], [-7, -113]], '#c98f3a'); limb([[-10, -108], [-2, -121], [10, -116]], '#a83f3a', 5); } g.restore();
  });
  const syn = (X, warm) => { const { now, p } = X, v = cam(p, now); room(v, now, { time: 'day', wall: warm ? '#c9a98a' : '#d0b48c', base: warm ? '#7a6a5a' : '#8f6a4a', door: -110, wins: warm ? [60, 200, 340] : [130, 290], shelf: null, rug: warm ? '#5f7f8a' : '#9a4a3c' }); lens(v, 1, () => { if (!warm) for (const x of [30, 390]) A.pillar(x, 230, 232, 20, '#ecdcc0'); box(214, 128, 62, 6, '#7a5236', 1); for (let n = 0; n < 4; n++) { oval(222 + n * 15, 121, 6.6, 6.6, '#ecdcb4'); oval(222 + n * 15, 121, 2.6, 2.6, '#a5764a'); } const st = warm ? 190 : 214; const up = X.B.p.cast.filter((a) => a.on !== 'floor'), fl0 = X.B.p.cast.filter((a) => a.on === 'floor'); play(X, fl0); box(st - 28, 194, 56, 7, '#8a5f40', 2); box(st - 5, 200, 10, 42, '#6b4a32'); A.scroll(st, 187, 1.05, 1); play(X, up); }); };
  const court = (X) => { const { now, p, B } = X, v = cam(p, now); A.city(v, now, { time: 'day', temple: 0, folk: 0 }); lens(v, 0.9, () => A.crowd(-120, 260, 224, B.p.mob ? 20 : 7, now, { k: 1.6, seed: 31, spread: 6, face: 1, arms: B.p.mob ? 0.9 : 0 })); lens(v, 1, () => { box(268, 226, 260, 14, '#b9a888', 1); box(280, 212, 250, 14, '#e6dac0', 1); poly([[290, 96], [404, 96], [412, 212], [282, 212]], '#3f6f8a'); for (let n = 1; n < 6; n++) limb([[292 + n * 18, 98], [288 + n * 20, 210]], '#315970', 2.4); limb([[284, 96], [410, 96]], '#a5702c', 5); play(X); }); };
  /** 路边的祭坛：上面什么也没有 */
  const altarSet = (X) => {
    const { now, p, B } = X, v = cam(p, now), d = p.dusk > 0.4, t = d ? 'dusk' : 'day'; sky(t, v, now, { sun: d ? [90, 124, 18] : [320, 22, 15], hills: null }); lens(v, 0.4, () => { poly([[-300, 214], [-120, 176], [40, 168], [180, 178], [300, 160], [520, 172], [1900, 190], [1900, 400], [-1500, 400], [-1500, 200]], tone('#a8a584', t)); A.shrine(60, 172, 0.42, t); for (let n = 0; n < 9; n++) A.block(190 + n * 40, 206, 34, 16 + RN[n] * 14, { time: t, seed: n + 12 }); });
    lens(v, 0.75, () => { flat(206, tone('#b3b078', t)); for (const [x, k] of [[-80, 0.9], [-30, 1.05], [360, 1], [420, 1.2], [480, 0.9]]) cypress(x, 214, k, tone('#4a6b4a', t)); });
    lens(v, 1, () => { flat(222, tone('#c9bd8c', t)); poly([[-1500, 250], [120, 240], [420, 246], [1900, 244], [1900, 300], [-1500, 306]], tone('#e6d7ae', t)); for (let n = 0; n < 24; n++) { const x = -260 + n * 30; limb([[x, 236], [x + 3, 226 - RN[n] * 5]], tone('#8a9458', t), 2); }
      const c = tone('#ddd2bb', t), e = tone('#b3a68d', t), l = tone('#f0e7d2', t); box(196, 226, 92, 12, e, 1); box(204, 158, 76, 70, c); box(258, 158, 22, 70, e); box(196, 148, 92, 12, l, 2); box(202, 143, 80, 6, e, 1); for (const [x, y] of [[212, 228], [272, 230]]) bush(x, y + 6, 0.5, tone('#8a9458', t)); limb([[282, 226], [276, 204], [283, 186], [277, 170]], tone('#6f8a50', t), 2.4); for (let n = 0; n < 5; n++) oval(277 + (n % 2) * 6, 172 + n * 12, 4, 3, tone('#6f8a50', t));
      for (let r = 0; r < 3; r++) for (let n = 0, x = 212; x < 248 - (r === 2 ? 10 : 0); n++) { const w = 3 + RN[n + r * 9] * 5; limb([[x, 180 + r * 11], [x + w * 0.5, 176 + r * 11 + (n % 2) * 3], [x + w, 181 + r * 11]], tone('#8a7a64', t), 1.7); x += w + 3.4; }
      play(X); });
  };
  /** 亚略巴古：小石山，一圈石阶，对面山顶是全城最大的殿 */
  const hill = (X) => {
    const { now, p, B } = X, v = cam(p, now), d = p.dusk, t = d > 0.7 ? 'dusk' : 'day'; sky(t, v, now, { sun: d > 0.7 ? [40, 110, 18] : [70, 6, 15], hills: null });
    lens(v, 0.5, () => { const T0 = (c) => tone(c, t); S.ridge(196, 16, T0('#a3a5b4'), 0.012, 2); poly([[70, 230], [120, 150], [166, 106], [300, 98], [372, 104], [420, 160], [470, 230]], T0('#b5a37c')); poly([[300, 98], [372, 104], [420, 160], [470, 230], [330, 230]], T0('#94845f')); for (const [x, y, h] of [[150, 140, 24], [196, 150, 30], [250, 140, 26], [352, 150, 34]]) limb([[x, y], [x + 5, y + h]], T0('#94845f'), 2.6); box(160, 96, 212, 12, T0('#d8c8a4')); A.shrine(262, 98, 0.86, t); for (let n = 0; n < 12; n++) { const x = -140 + n * 58; A.block(x, 226, 46, 18 + RN[n + 12] * 14, { time: t, lit: d > 0.7 ? 0.5 : 0, c: '#eadcc0', seed: n + 30 }); poly([[x - 4, 206 - RN[n + 12] * 14], [x + 23, 194 - RN[n + 12] * 14], [x + 50, 206 - RN[n + 12] * 14]], T0('#c06a48')); } });
    lens(v, 1, () => {
      const R = tone('#c4b8a2', t), Q = tone('#a3967f', t), P = tone('#ddd2bb', t); poly([[-1500, 216], [-80, 200], [120, 214], [150, 226], [250, 226], [276, 212], [470, 192], [1900, 204], [1900, 900], [-1500, 900]], R);
      for (const [x, y, w] of [[-62, 200, 46], [-18, 206, 48], [26, 212, 48], [70, 218, 48], [270, 214, 46], [310, 208, 46], [350, 202, 46], [390, 196, 46], [432, 190, 44]]) { box(x, y, w, 9, P, 2); box(x, y + 8, w, 30, Q, 1); }
      poly([[-1500, 238], [120, 232], [280, 232], [1900, 236], [1900, 900], [-1500, 900]], tone('#d3c7ae', t)); for (let n = 0; n < 22; n++) limb([[-300 + n * 42, 246 + RN[n] * 50], [-284 + n * 42, 244 + RN[n] * 50]], 'rgba(90,70,60,.2)', 2);
      const pa = B.p.cast.filter((a) => a.w === 'paul' || a.id), rest = B.p.cast.filter((a) => !pa.includes(a)); play(X, rest); play(X, pa);
    });
  };

  return {
    west: walk({ time: 'dawn', coast: 1, hills: ['#a89ab0', '#98a080'] }), on: walk({ time: 'dawn', coast: 1, town: 0, hills: ['#a89ab0', '#98a080'] }),
    syn: (X) => syn(X, 0), berea: (X) => syn(X, 1),
    market(X) { const { now, p } = X, v = cam(p, now); A.city(v, now, { time: 'day', temple: 0, stalls: 1 }); lens(v, 1, () => play(X)); },
    /** 耶孙家：门关着；撞开以后，屋里没有那两个人 */
    jason(X) {
      const { now, p } = X, v = cam(p, now), o = p.open; sky('day', v, now, { sun: [60, 20, 15], hills: ['#9aa6b8', '#8f9c7c'] }); lens(v, 0.6, () => { flat(196, '#cbb992'); for (let n = -8; n < 14; n++) { const x = n * 70, h = 34 + RN[n + 40] * 26; A.block(x, 210, 58, h, { seed: n + 90, c: '#eadcc0' }); poly([[x - 5, 208 - h], [x + 29, 190 - h], [x + 63, 208 - h]], '#c06a48'); } });
      lens(v, 1, () => { flat(228, '#d6c39c'); A.crowd(-160, 90, 230, 12, now, { k: 1.7, seed: 17, face: 1, arms: 0.7, spread: 6 }); const c = '#ecd9b8'; box(236, 66, 190, 166, c); box(392, 66, 34, 166, '#cdb68e'); poly([[222, 68], [331, 30], [440, 68]], '#b8603f'); box(378, 104, 0, 0, c); box(368, 112, 26, 28, '#4a352e', 2); for (let n = 0; n < 7; n++) box(246 + RN[n] * 150, 80 + RN[n + 9] * 130, 14, 3, 'rgba(110,80,50,.2)'); box(266, 124, 70, 110, '#b99a6e', 3); box(273, 131, 56, 103, '#3a2a2c', 2);
        if (o > 0.02) { g.save(); g.beginPath(); g.rect(273, 131, 56, 103); g.clip(); box(273, 131, 56, 103, '#a5805f'); box(273, 214, 56, 20, '#7f5d44'); glow(304, 170, 60, 0.5); box(290, 196, 34, 5, '#6b4a32'); box(294, 200, 4, 18, '#6b4a32'); box(316, 200, 4, 18, '#6b4a32'); jar(300, 197, 0.36); oval(314, 195, 5, 2.4, '#d9a35c'); box(278, 218, 12, 4, '#8a5f40'); g.restore(); }
        g.save(); g.translate(273, 0); g.transform(lerp(1, 0.16, o), lerp(0, -0.1, o), 0, 1, 0, 0); box(0, 131, 56, 103, '#7a5236'); for (const y of [150, 212]) limb([[2, y], [54, y]], '#5a3d2c', 5); for (const u of [18, 37]) limb([[u, 133], [u, 232]], '#5f402b', 2); g.restore(); play(X); });
    },
    court,
    /** 夜里，城门口 */
    night(X) { const { now, p } = X, v = cam(p, now); sky('night', v, now, { sun: [320, 28, 13], hills: ['#2c3160', '#232650'] }); lens(v, 0.6, () => { for (let n = -8; n < 4; n++) A.block(n * 62, 214, 56, 36 + RN[n + 40] * 30, { time: 'night', lit: n % 3 ? 0 : 0.8, seed: n + 90 }); }); lens(v, 1, () => { flat(228, '#3f3c60'); poly([[60, 240], [1900, 232], [1900, 250], [40, 262]], '#545078'); const c = '#565070', d = '#454060'; box(-900, 110, 910, 122, c); for (let n = -30; n < 1; n++) box(n * 30, 98, 18, 13, c); for (const x of [-14, 146]) { box(x, 62, 40, 172, c); box(x + 28, 62, 12, 172, d); for (let n = 0; n < 2; n++) box(x + n * 24, 50, 15, 13, c); } box(26, 74, 120, 24, d); play(X); }); },
    /** 夜里，一张桌子，摊开的经书，几个人一行一行地查 */
    study({ now, p }) {
      const v = cam(p, now); room(v, now, { time: 'night', lit: 0.5, wall: '#c9a98a', base: '#7a6a5a', door: -110, wins: [70, 330], shelf: null, rug: null }); lens(v, 1, () => {
        glow(206, 180, 170, 0.5, '255,206,130'); [['man2', 96, 1], ['elder', 138, 1], ['citywoman', 268, -1], ['citizen', 312, -1]].forEach(([w, x, f], n) => { box(x - 14, 218, 26, 5, '#7a5236', 2); person(w, x, 244, { face: f, sit: 1, seat: 27, lean: 0.24, nod: 0.2 + Math.sin(now * 0.9 + n) * 0.05, h1: [36, -52], h2: [28, -50] }); });
        box(100, 200, 212, 9, '#9a6d47', 2); box(112, 208, 9, 42, '#6b4a32'); box(292, 208, 9, 42, '#6b4a32'); box(140, 186, 132, 15, '#f3e6c4', 1); poly([[140, 201], [272, 201], [282, 212], [130, 212]], '#ead9ae'); for (const x of [136, 276]) { box(x - 6, 180, 12, 34, '#dcc694', 4); limb([[x, 176], [x, 218]], '#8a5a34', 3); }
        for (let r = 0; r < 4; r++) for (let n = 0, x = 146; x < 262; n++) { const w = 5 + RN[n + r * 13] * 9; limb([[x, 189 + r * 5.4], [x + w, 189 + r * 5.4]], 'rgba(90,62,48,.6)', 1.4); x += w + 4; }
        const u = wrapN(now * 0.16, 1), r = Math.floor(now * 0.16) % 4; if (p.n > 1.5) { const x = lerp(150, 252, u), y = 190 + r * 5.4; limb([[146, y + 2.4], [x, y + 2.4]], 'rgba(200,110,50,.6)', 1.6); limb([[x + 40, y + 44], [x + 16, y + 15]], '#a8714a', 9); limb([[x + 16, y + 15], [x + 3, y + 4]], '#a8714a', 5); } S.oil(206, 180, 1, now);
      });
    },
    chase(X) { const { now, p } = X, v = cam(p, now); A.city(v, now, { time: 'dusk', temple: 0, folk: 0 }); lens(v, 0.92, () => A.crowd(260, 560, 224, 16, now, { k: 1.7, seed: 53, face: -1, arms: 0.8, spread: 8, time: 'dusk' })); lens(v, 1, () => play(X)); },
    /** 往海边去的路，两个人留下来挥手 */
    coast(X) { const { now, p } = X, v = cam(p, now); sky('dawn', v, now, { sun: [330, 124, 18], hills: null }); lens(v, 0.5, () => { box(-1500, 170, 3400, 90, '#6f98b0'); for (let n = 0; n < 30; n++) limb([[-460 + n * 50, 178 + (n % 4) * 8], [-442 + n * 50, 178 + (n % 4) * 8]], 'rgba(255,236,214,.55)', 1.5); poly([[-1500, 260], [-1500, 130], [-120, 140], [20, 176], [90, 214]], '#98a07c'); put(352, 190, 0.42, () => S.ship(0, 0, 1, { now, sail: 0.4 })); }); lens(v, 1, () => { poly([[-1500, 220], [100, 222], [320, 236], [460, 262], [1900, 280], [1900, 900], [-1500, 900]], '#cbb98a'); poly([[-1500, 244], [120, 238], [330, 246], [420, 262], [300, 262], [120, 254], [-1500, 266]], '#ecdcb2'); bush(-20, 226, 1.1); bush(330, 270, 1.2); play(X); }); },
    /** 雅典 */
    arrive(X) { const { now, p } = X, v = cam(p, now); A.city(v, now, { time: 'day', temple: 1 }); lens(v, 1, () => { idol(-40, 238, 0.95, 1); idol(366, 238, 0.95, 0); play(X); }); },
    /** 一条街的神像 */
    gods(X) { const { now, p } = X, v = cam(p, now); A.city(v, now, { time: 'day', temple: 1, folk: 1 }); lens(v, 1, () => { idol(-110, 236, 1.15, 1); idol(40, 236, 1.15, 2); idol(188, 236, 1.2, 0); idol(302, 236, 1.2, 1, '#c98a4a', '#9a632f'); idol(410, 236, 1.2, 2, '#f0c860', '#c4963a'); idol(540, 236, 1.15, 0); play(X); }); },
    /** 石像脚下：一个人抬着头放花 */
    foot({ now, p, s }) { const v = cam(p, now); A.city(v, now, { time: 'day', temple: 0, folk: 0 }); lens(v, 1, () => { box(214, 150, 170, 90, '#c9bba0'); box(340, 150, 44, 90, '#ab9d84'); box(204, 138, 190, 14, '#e6dac0', 2); put(292, 140, 1.5, () => idol(0, 0, 1, 2, '#efe9dc', '#c4bcac', 0)); for (const [x, c] of [[226, '#e8736a'], [240, '#f0c46a'], [256, '#d98aa6']]) { oval(x, 135, 5, 4, c); oval(x + 5, 133, 4, 3, c); } const u = ramp(s, 0.6, 2.2); person('damaris', 164, 242, { nod: -0.3, h1: [lerp(20, 38, u), lerp(-58, -96, u)], h2: [lerp(16, 34, u), lerp(-54, -90, u)] }); if (u < 1) T.HOLD.flowers(164 + lerp(20, 38, u), 242 + lerp(-58, -96, u)); else T.HOLD.flowers(203, 142); }); },
    altar: altarSet, altarDay: altarSet, altarLate: altarSet,
    agora(X) { const { now, p } = X, v = cam(p, now); A.city(v, now, { time: 'day', temple: 1, stalls: 1 }); lens(v, 1, () => { idol(-40, 236, 0.9, 0); play(X); }); },
    /** 上山 */
    climb({ now, p, s }) { const v = cam(p, now), u = ramp(s, 0, 7); sky('day', v, now, { sun: [60, 20, 15], hills: ['#a3a5b4', '#98a07c'] }); lens(v, 0.55, () => { for (let n = -8; n < 14; n++) { const x = n * 60; A.block(x, 222, 48, 24 + RN[n + 12] * 18, { c: '#eadcc0', seed: n + 30 }); } }); lens(v, 1, () => { flat(236, '#c9bd98'); poly([[60, 240], [150, 214], [230, 186], [300, 152], [380, 130], [620, 126], [900, 240]], '#b5a993'); poly([[300, 152], [380, 130], [620, 126], [900, 240], [420, 240]], '#998c76'); for (let n = 0; n < 12; n++) { const x = 96 + n * 24, y = 232 - n * 8.6; box(x, y, 40, 9, '#e2d8c2', 1); box(x, y + 8, 40, 22, '#b5a993'); } const at = (x) => 234 - Math.max(0, x - 96) * 0.358; [['epicure', 74], ['paul', 34], ['stoic', -8], ['philosopher', -48]].forEach(([w, o], n) => { const x = lerp(90, 262, u) + o; person(w, x, Math.min(240, at(x + 6)), { k: 0.86, step: u < 0.99 ? now * 5 + n : null, lean: 0.12, h1: n === 0 ? [-24, -62] : n === 2 ? [32, -66] : null }); }); }); },
    hill, hill2: hill, hill3: hill, hill4: hill, hill5: hill,
    /** 气息：早晨的田边，一家人，树和鸟 */
    gift({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [200, 118, 20], hills: ['#a88aa0', '#93a07c'] }); S.above(200, 250, 0.6, now, '255,240,200'); lens(v, 1, () => { flat(222, '#a9b078'); S.wheat(-300, 60, 236, 40, now); S.wheat(330, 720, 236, 40, now); tree(330, 230, 1.3); for (let n = 0; n < 6; n++) { const x = wrapN(n * 90 + now * 16, 620) - 100, y = 60 + n * 9 + Math.sin(now * 2 + n) * 5, w = Math.sin(now * 7 + n) * 5; limb([[x - 9, y - w], [x, y], [x + 9, y - w]], '#5a4458', 2.4); } const b = Math.sin(now * 1.4) * 1.4; person('woman', 170, 242, { breath: b, h1: [18, -58], h2: [22, -50], nod: 0.35 }); oval(190, 186, 11, 8, '#f1ead8', 0.3); oval(196, 181, 5, 5, '#b57c55'); person('man', 218, 242, { face: -1, breath: b, h1: [26, -58], nod: 0.2 }); person('child', 258, 244, { k: 0.7, breath: b, nod: -0.3, h1: [18, -104 + b] }); person('elder', 120, 242, { breath: b }); S.sheep(66, 250, 1, now, undefined, 1, 0.8); S.sheep(296, 252, 1, now, undefined, -1, 0.6); });
    },
    /** 黑屋子里伸着手摸墙；光其实就在旁边 */
    dark({ now, p, s }) {
      const v = cam(p, now), n1 = p.near; S.wash(['#0d0b18', '#171326']); lens(v, 1, () => { for (let r = 0; r < 12; r++) for (let n = -14; n < 22; n++) box(n * 60 + (r % 2) * 30, -50 + r * 24, 57, 21, ['#221d33', '#1f1a2e', '#272138'][wrapN(n * 5 + r * 3, 3)], 2); flat(230, '#15111f'); const x = lerp(76, 196, p.x); glow(x + 30, 180, 90, 0.2, '150,170,240'); if (n1 > 0.02) { const X1 = 296; glow(X1, 170, 190, 0.75 * n1, '255,222,150'); glow(X1, 170, 80, 0.8 * n1, '255,244,214'); poly([[X1 - 30, 240], [X1 + 30, 240], [X1 + 90, 330], [X1 - 130, 330]], `rgba(255,226,160,${0.14 * n1})`); for (let n = 0; n < 12; n++) { const u = wrapN(now * 0.12 + n / 12, 1); oval(X1 + (RN[n] - 0.5) * 110, 236 - u * 150, 1.6, 1.6, `rgba(255,240,200,${n1 * Math.sin(Math.PI * u)})`); } } const q = Math.sin(now * 1.8), go = s < 3; person('blind', x, 242, { step: go ? now * 2.6 : null, lean: 0.12, nod: 0.05, h1: [36, -76 + q * 5], h2: [33, -58 - q * 5], rim: 0.25 + n1 * 0.5, rimC: n1 > 0.4 ? '255,220,150' : '150,170,240' }); });
    },
    /** 石匠的铺子 */
    shop({ now, p }) { const v = cam(p, now); room(v, now, { time: 'day', wall: '#cbb59a', base: '#8f7a66', door: -30, wins: [120, 380], shelf: null, rug: null }); lens(v, 1, () => { for (const [x, c, d, k] of [[330, '#f0c860', '#c4963a', 0], [376, '#d5dbe2', '#a3abb6', 2]]) { box(x - 20, 196, 40, 44, '#7a5236', 2); put(x, 197, 0.62, () => idol(0, 0, 1, k, c, d, 0)); } box(196, 210, 74, 32, '#a89880', 2); put(234, 212, 1.05, () => { idol(0, 0, 1, 2, '#efe9dc', '#c4bcac', 0); poly([[-22, 2], [-20, -40], [-4, -34], [4, -42], [22, -36], [24, 2]], '#d8cfbd'); }); for (let n = 0; n < 9; n++) poly([[170 + n * 13, 246 + (n % 3) * 4], [176 + n * 13, 240 + (n % 3) * 4], [181 + n * 13, 246 + (n % 3) * 4]], '#e2d9c6'); const h = Math.max(0, Math.sin(now * 4)); person('man', 166, 242, { h1: [38, -78], h2: [lerp(30, 14, h), lerp(-82, -108, h)], lean: 0.08 }); limb([[204, 164], [218, 162]], '#8d939c', 4); const mx = 166 + lerp(30, 14, h), my = 242 + lerp(-82, -108, h); limb([[mx, my], [mx + 2, my - 14]], '#8a5a34', 3.4); box(mx - 7, my - 22, 18, 10, '#7d828c', 2); if (h < 0.1) for (let n = 0; n < 4; n++) oval(222 + n * 3, 160 - n * 4, 1.8, 1.8, '#f3ecdc'); person('servant', 296, 246, { face: -1, on: 0, sit: 1, seat: 12, legs: 'cross', h1: [22, -34 + Math.sin(now * 3) * 3], nod: 0.3 }); }); },
    /** 下山的石阶。m 0 他一个人；1 后面有脚；2 几个人跟上来 */
    stairs({ now, p, s, B }) {
      const v = cam(p, now), m = B.p.m; sky('dusk', v, now, { sun: [70, 112, 20], hills: ['#8a6a86', '#7a6a72'] }); lens(v, 0.5, () => { for (let n = -10; n < 14; n++) A.block(n * 58, 236, 46, 24 + RN[n + 12] * 22, { time: 'dusk', lit: 0.6, c: '#eadcc0', seed: n + 30 }); });
      lens(v, 1, () => { const Y = (x) => 262 - (x + 20) * 0.32; poly([[-1500, 268], [-20, 268], [440, 112], [700, 96], [1900, 90], [1900, 900], [-1500, 900]], '#8f7a78'); for (let n = 0; n < 20; n++) { const x = -20 + n * 26, y = Y(x + 13); box(x, y, 40, 8, '#d0b3a0', 1); box(x, y + 7, 40, 24, '#a08884'); } cypress(400, 128, 1.1, '#4a4a56'); cypress(446, 114, 1.2, '#4a4a56');
        const go = (w, x, o, e = {}) => person(w, x, Y(x) + 3, { face: -1, k: 0.92, step: now * 4.6 + o, ...e }); const u = ramp(s, 0, 8);
        if (m === 0) go('paul', lerp(290, 190, u), 0, { nod: 0.3 }); else if (m === 1) { const st = s > 2; person('paul', lerp(186, 160, ramp(s, 0, 2)), Y(lerp(186, 160, ramp(s, 0, 2))) + 3, { face: s > 3 ? 1 : -1, k: 0.92, step: st ? null : now * 4.6, nod: st ? -0.05 : 0.2 }); go('dionysius', lerp(330, 262, ramp(s, 1.6, 6)), 1, {}); } else { person('paul', 130, Y(130) + 3, { face: 1, k: 0.92, h1: [32, -66], nod: -0.1 }); const a = u; [['dionysius', 262, 184], ['damaris', 310, 230], ['citizen2', 356, 276], ['athenian', 400, 318]].forEach(([w, x0, x1], n) => { const x = lerp(x0, x1, a); person(w, x, Y(x) + 3, { face: -1, k: 0.92, step: a < 0.98 ? now * 4.6 + n : null, h1: n === 0 ? [28, -60] : null }); }); } });
    },
    /** 哥林多：一对夫妻在缝帐篷 */
    tents({ now, p }) { const v = cam(p, now); room(v, now, { time: 'day', wall: '#d6ae84', door: -10, wins: [120], shelf: null, rug: '#5f7f8a' }); lens(v, 1, () => { limb([[196, 60], [440, 60]], '#6b4a32', 5); const q = Math.sin(now) * 2; poly([[206, 60], [430, 60], [440 + q, 196], [300, 206], [214 + q, 190]], '#8f5a3c'); for (const x of [262, 318, 374]) limb([[x, 62], [x + 3 + q * 0.5, 198]], '#6f432c', 2.6); const w = Math.sin(now * 2.4); person('aquila', 150, 246, { sit: 1, seat: 12, legs: 'cross', nod: 0.34, h1: [34 + w * 3, -42 - w * 8], h2: [24, -28] }); person('priscilla', 262, 246, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.34, h1: [34, -40 + w * 8], h2: [24, -28] }); poly([[150, 236], [172, 218], [206, 212], [240, 218], [262, 236], [250, 256], [164, 256]], '#a87048'); for (let n = 0; n < 8; n++) limb([[176 + n * 8, 226], [180 + n * 8, 226]], '#f0dca8', 1.8); limb([[184 + w * 3, 204 - w * 8], [196, 222]], '#f0dca8', 1.2); for (let n = 0; n < 3; n++) box(330 + (n % 2) * 4, 238 - n * 11, 56, 11, ['#8f5a3c', '#5f7f8a', '#c9a970'][n], 4); }); },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
