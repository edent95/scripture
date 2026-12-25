// 《路加福音》第 14 章，「讲成故事」的写法：安息日的饭桌上，一个抢了首位的客人听见了大宴席的故事；路上，耶稣转过身来，叫人先算一算。
// 耶稣只画光。布景在 gospel-stage.js，宴席的屋子和比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);

const C0 = { cx: 200, cy: 150, z: 1 };
const { START, BEATS: ROWS } = visits({
  street: { ...C0, x: -60, well: 0, night: 0 }, hall: { ...C0, sick: -80, swell: 1, heal: 0, gx: 20, seat: 0, nod: 0, sit: 0, talk: 0, stare: 1, fid: 0 }, pull: { ...C0, u: 0 },
  wed: { ...C0, vip: -80, me: 300, up: 0 }, wedlow: { ...C0, me: 22, host: 330 }, wall: { ...C0, warm: 0 },
  feast: { ...C0, run: 190, fill: 0, last: 0, mad: 0, ask: 0 }, one: { ...C0, u: 0 }, two: { ...C0, u: 0 }, three: { ...C0, u: 0 }, row: { ...C0, x: 0 }, back: { ...C0, x: 40 },
  lane: { ...C0, u: 0 }, hedge: { ...C0, u: 0 }, road: { ...C0, turn: 0, hold: 0, purse: 0, come: 0 }, beam: { ...C0, u: 0 }, tower: { ...C0 }, king: { ...C0, sit: 0, send: 0 }, salt: { ...C0, u: 0, pour: 0 },
}, [
  ['有一个人的腿肿得像两根柱子', 'street', 8, { x: 118, cx: 140, cy: 160, z: 1.15 }],
  ['这天是安息日，屋里正要吃饭', 'hall', 7, { cx: 200, cy: 150, z: 0.86 }],
  ['那人进了门，才发觉桌上', 'hall', 6, { sick: 112, cx: 110, cy: 152, z: 1.25 }],
  ['他们盯的是耶稣', 'hall', 6, { cx: 216, cy: 158, z: 1.7 }],
  ['在安息日治病，可以不可以', 'hall', 5, { talk: 1, cx: 330, cy: 160, z: 1.9 }],
  ['没有人作声。那个病人站在', 'hall', 6, { talk: 0, cx: 160, cy: 150, z: 1 }],
  ['耶稣扶住他', 'hall', 6, { heal: 1, cx: 150, cy: 176, z: 2.1 }],
  ['他低头看自己的脚', 'hall', 6, { swell: 0, cx: 116, cy: 218, z: 3 }],
  ['耶稣让他走了', 'street', 7, { x: -70, cx: 90, cy: 158, z: 1.05, well: 1 }, { x: 236 }],
  ['门里，耶稣接着说下去', 'pull', 7, { u: 1, cy: 160, z: 1.3 }],
  ['在座的人，家里有儿子', 'hall', 6, { sick: -90, heal: 0, nod: 1, cx: 60, cy: 160, z: 1.7 }, { sick: -90 }],
  ['要入席了', 'hall', 6, { nod: 0, stare: 0, sit: 1, gx: 296, seat: 0, cx: 220, cy: 154, z: 1.05 }],
  ['主人旁边的那张榻，他早就看好', 'hall', 6, { seat: 1, cx: 312, cy: 168, z: 2 }],
  ['耶稣把这些都看在眼里', 'hall', 6, { talk: 0.6, cx: 246, cy: 158, z: 1.4 }],
  ['有个人坐在首位上', 'wed', 7, { vip: 180, cx: 212, cy: 150, z: 1.05 }],
  ['把位子让给这一位吧', 'wed', 5, { vip: 236, cx: 268, cy: 160, z: 1.9 }],
  ['中间早就坐满了', 'wed', 8, { me: 14, up: 1, cx: 90, cy: 158, z: 1.15 }],
  ['要是他一来就坐在门边呢', 'wedlow', 6, { host: 82, cx: 64, cy: 160, z: 1.7 }],
  ['凡是抬高自己的，会被降低', 'wedlow', 7, { me: 240, host: 296, cx: 220, cy: 152, z: 1.1 }],
  ['主人旁边的那个客人，忽然不知道', 'hall', 6, { fid: 1, cx: 296, cy: 192, z: 2.9 }],
  ['耶稣又转向主人', 'hall', 6, { fid: 0.3, talk: 1, cx: 284, cy: 160, z: 1.6 }],
  ['主人看了看自己的席面', 'hall', 6, { talk: 0, cx: 60, cy: 166, z: 1.5 }],
  ['你摆宴席，倒要请贫穷的', 'wall', 6, { cx: 200, cy: 150, z: 0.95 }],
  ['这样的人，墙外就有', 'wall', 6, { cx: 206, cy: 194, z: 2.1 }],
  ['到义人复活的时候', 'wall', 7, { warm: 1, cx: 200, cy: 146, z: 1.2 }],
  ['谁也没有伸手去拿饼', 'hall', 5, { cx: 330, cy: 210, z: 2.6 }],
  ['首位上的那个客人受不了这么静', 'hall', 5, { fid: 0, talk: 0.5, cx: 306, cy: 160, z: 1.8 }],
  ['这话谁都会点头', 'hall', 6, { nod: 1, talk: 0, cx: 200, cy: 146, z: 0.92 }],
  ['灯点上了，菜一盘一盘摆开', 'feast', 7, { run: -120, cx: 190, cy: 154, z: 1 }],
  ['头一家，那人已经走到门外', 'one', 7, { u: 1, cx: 220, cy: 160, z: 1.35 }],
  ['第二家的院子里挤着十头牛', 'two', 7, { u: 1, cx: 200, cy: 164, z: 1.15 }],
  ['第三家只开了一条门缝', 'three', 6, { u: 1, cx: 226, cy: 160, z: 1.9 }],
  ['仆人再敲一家，又敲一家', 'row', 7, { x: 330, cx: 230, cy: 150, z: 0.9 }],
  ['他一个人往回走', 'back', 7, { x: 150, cx: 210, cy: 150, z: 1.05 }],
  ['家主站在空桌子旁边', 'feast', 6, { run: 150, mad: 1, cx: 260, cy: 160, z: 1.6 }, { run: 150 }],
  ['快出去，到城里的大街小巷', 'feast', 5, { run: -120, cx: 190, cy: 150, z: 0.95 }],
  ['仆人又跑了出去。巷口坐着', 'lane', 8, { u: 1, cx: 190, cy: 168, z: 1.5 }],
  ['他们一个扶着一个进了门', 'feast', 8, { fill: 0.72, mad: 0, cx: 130, cy: 156, z: 1.15 }],
  ['你吩咐的已经办了，还有空位', 'feast', 6, { run: 226, ask: 1, cx: 258, cy: 168, z: 1.7 }, { run: 160 }],
  ['城外的篱笆底下', 'hedge', 8, { u: 1, cx: 200, cy: 170, z: 1.4 }],
  ['席位一张一张坐满了', 'feast', 7, { run: 226, ask: 0, fill: 1, last: 1, cx: 200, cy: 148, z: 0.86 }],
  ['先前被请的那些人', 'feast', 6, { cx: 296, cy: 158, z: 2 }],
  ['故事讲完了。首位上的客人', 'hall', 6, { nod: 0, fid: 1, cx: 294, cy: 196, z: 3 }],
  ['耶稣又上了路', 'road', 6, { cx: 220, cy: 150, z: 0.92 }],
  ['路上热闹得像过节', 'road', 6, { turn: 1, cx: 262, cy: 156, z: 1.5 }],
  ['一个女人把怀里的孩子', 'road', 7, { hold: 1, cx: 150, cy: 168, z: 2.2 }],
  ['那时候，犯人要自己背着这副木架', 'beam', 8, { u: 1, cx: 220, cy: 160, z: 1.2 }],
  ['有个人忘了算。地基', 'tower', 7, { cx: 210, cy: 170, z: 1.35 }],
  ['过路的人都停下来，指给孩子看', 'tower', 6, { cx: 200, cy: 150, z: 0.95 }],
  ['还有一个王，带着一万人', 'king', 7, { cx: 230, cy: 142, z: 1 }],
  ['他也得先坐下来斟酌', 'king', 7, { sit: 1, send: 1, cx: 140, cy: 160, z: 1.45 }],
  ['你们当中无论是谁，不舍弃自己一切', 'road', 6, { cx: 230, cy: 150, z: 1.05 }],
  ['路边有个女人在门口烧饭', 'salt', 6, { cx: 200, cy: 158, z: 1.2 }],
  ['盐本来是好的', 'salt', 6, { u: 1, cx: 214, cy: 186, z: 2.4 }],
  ['女人把罐底那点白土倒在路上', 'salt', 7, { u: 0, pour: 1, cx: 250, cy: 184, z: 1.6 }],
  ['人群没有散，也没有人先迈步', 'road', 6, { cx: 150, cy: 158, z: 1.5 }],
  ['这时候，有几个人从最外面挤了进来', 'road', 8, { come: 1, cx: 90, cy: 156, z: 1.15 }],
]);
export const BEATS = ROWS;

const G = GOSPEL_FOLK, robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const MORE = {
  sick: robe(FOLK.man, '#7f9a86', '#62796a', { sash: '#c98a4a', wrap: undefined, gown: 0 }),
  guest: robe(FOLK.pharisee, '#a8483f', '#83342d', { sash: '#f0c46a', wrap: '#f3e6c8', band: '#a8483f', beard: '#3a2a22', hair: '#3a2a22', edge: '#f4cf7d' }),
  host: robe(FOLK.nicodemus, '#4f5f8f', '#3b486f', { sash: '#f0b451', wrap: '#e9e2d0', band: '#4f5f8f' }),
  master: robe(FOLK.boaz, '#3f7a5f', '#2e5c47', { sash: '#f0b451', edge: '#f4cf7d', wrap: undefined, turban: '#f0d9a0' }), vip: robe(FOLK.solomon, '#6f4f9f', '#543a7a', { crown: 0, turban: '#f0e2c0' }), proud: robe(FOLK.lot, '#c98a3c', '#a06c2a', { sash: '#7a2f3a' }),
  runner: robe(FOLK.servant, '#d9c08c', '#b59c69', { sash: '#a8483f', band: '#a8483f' }), buyer: robe(FOLK.brother, '#8a9a5a', '#6a7842', { turban: '#e6d8b4' }), oxman: robe(FOLK.nabal, '#a8683f', '#82502f'), groom: robe(FOLK.isaac, '#f1e6cc', '#cfc09c', { sash: '#c2566a', wrap: '#f0c9a0', band: '#c2566a' }),
  lame: robe(FOLK.brother2, '#9a8f6a', '#776e4f', { sash: '#6b4a30' }), maimed: robe(FOLK.man, '#8a7f94', '#6a6174'), tramp: robe(FOLK.brother, '#8f7a5f', '#6e5c45', { beard: '#3a2a22', wrap: '#b8a888', band: '#6e5c45' }), cook: robe(FOLK.woman2, '#b8763f', '#925a2c', { wrap: '#ecd6a8', band: '#925a2c' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...G, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, jar, oil, tree } = S, { tone } = X, { little, crowd, loaf, block } = X.A;
  const rim = { rim: 0.5, rimC: LIGHT.rim }, sit = { sit: 1, seat: 18 };

  /** 宴席的大屋子，剖开看：门在左 x = -40，地 y = 240 */
  const banquet = (v, now, { wall = '#c9a883', low = '#a8805c', drape = '#7a4a5a', out = '#a9d0d4', lit = 0, rug = '#8f3f3a' } = {}) => {
    S.wash([wall, wall]); lens(v, 0.92, () => {
      box(-1500, 172, 3400, 80, low); limb([[-1500, 172], [1900, 172]], 'rgba(255,240,210,.35)', 2); for (let n = 0; n < 40; n++) box(-700 + RN[n] * 1800, 20 + RN[n + 40] * 140, 24, 3, 'rgba(70,40,30,.12)', 1);
      box(-1500, -200, 3400, 190, '#5f4032'); for (let n = -14; n < 24; n++) box(n * 62 - 20, -12, 18, 16, '#4a3028', 2);
      for (const x of [104, 236, 368, 620, -260]) { g.beginPath(); g.moveTo(x - 24, 126); g.lineTo(x - 24, 66); g.arc(x, 66, 24, Math.PI, 0); g.lineTo(x + 24, 126); g.closePath(); g.fillStyle = out; g.fill(); box(x - 30, 126, 60, 6, '#e6d3ac', 1); for (const f of [-1, 1]) poly([[x + f * 34, 36], [x + f * 16, 38], [x + f * 24, 92], [x + f * 34, 128]], drape); limb([[x - 40, 36], [x + 40, 36]], '#4a3028', 3); }
      box(-92, 84, 76, 160, '#6b4630', 3); box(-84, 92, 60, 152, out);
    });
    lens(v, 1, () => { flat(238, '#a88460'); for (let n = -12; n < 22; n++) limb([[n * 70, 238], [(n * 70 - 200) * 1.5 + 200, 330]], 'rgba(70,40,30,.16)', 1.6); poly([[-30, 250], [430, 250], [480, 292], [-80, 292]], rug); limb([[-34, 255], [434, 255]], '#e0b060', 2); limb([[-72, 286], [472, 286]], '#e0b060', 2); for (const x of [40, 200, 360]) { limb([[x, 0], [x, 34]], '#4a3028', 1.6); oil(x, 42, 0.9, now, lit ? 1 : 0.02); } });
  };
  /** 客人侧着靠的榻，和前面的矮桌；人画在两者之间 */
  const couches = (xs, c = '#b8683f') => { for (const x of xs) { box(x - 27, 214, 54, 24, c, 5); box(x - 27, 206, 54, 12, '#ecd9b0', 5); } };
  const board = (x, w, food = 1, now = 0) => { box(x - w / 2 + 8, 240, 7, 26, '#5f3f2c'); box(x + w / 2 - 15, 240, 7, 26, '#5f3f2c'); box(x - w / 2, 232, w, 9, '#9a6a44', 3); limb([[x - w / 2 + 3, 233], [x + w / 2 - 3, 233]], '#d3a069', 2); if (!food) return; const m = Math.floor(w / 34); for (let n = 0; n < m; n++) { const u = x - w / 2 + 20 + n * 34; if (n % 3 === 0) loaf(u, 232, 0.72); else if (n % 3 === 1) { poly([[u - 11, 225], [u + 11, 225], [u + 6, 232], [u - 6, 232]], '#7a4a34'); for (let q = 0; q < 5; q++) oval(u - 7 + q * 3.5, 223 - (q % 2) * 2, 2.8, 2.6, q % 2 ? '#7a8f4a' : '#8f3f5a'); if (food > 1) for (let q = 0; q < 2; q++) { const t = (((now * 0.4 + q * 0.5 + n * 0.2) % 1) + 1) % 1; oval(u + Math.sin(now * 2 + q) * 3, 218 - t * 26, 3, 5, `rgba(255,250,240,${0.3 * (1 - t)})`); } } else X.cup(u, 232, 0.72); } };
  const ox = (x, y, k, now, c = '#a8714a', d = '#865636', f = 1, go = 0) => put(x, y, k, () => { const q = go ? Math.sin(now * 5) * 5 : 0; for (const [u, w] of [[-24, d], [18, d], [-17, c], [25, c]]) limb([[u, -26], [u + (w === c ? q : -q), -2]], w, 7); oval(0, -36, 34, 15, c); oval(18, -44, 14, 11, c); poly([[24, -52], [40, -54], [54, -40], [48, -31], [30, -32]], c); oval(50, -36, 6, 5, '#d8b08c'); limb([[36, -54], [38, -64], [46, -67]], '#efe3c8', 3); limb([[31, -53], [29, -64], [35, -69]], '#efe3c8', 3); limb([[-33, -40], [-40, -20]], d, 3); }, 0, f);
  const fatlegs = (x, y, k, a, st) => { if (a > 0.03) for (const u of [-5, 7]) oval(x + (u + Math.sin(st ?? 0) * (u < 0 ? -6 : 6)) * k, y - 13 * k, lerp(3, 9, a) * k, 14 * k, u < 0 ? '#8f5c3c' : '#a26a44'); };
  const crutch = (x, y, h) => { limb([[x, y], [x + 3, y - h]], '#8a5a34', 3.4); limb([[x - 4, y - h], [x + 11, y - h - 1]], '#8a5a34', 4); };

  const hall = ({ now, p, B }) => {
    const v = cam(p, now), t = Math.sin(now * 1.3); banquet(v, now); lens(v, 1, () => {
      couches([12, 68, 296, 352, 408]); const face = p.stare > 0.5, L = { ...sit, face: 1, nod: 0.3 * p.nod, lean: 0.05 + 0.08 * p.stare }, R = { ...sit, face: -1, nod: 0.3 * p.nod, lean: 0.05 + 0.08 * p.stare };
      person('scribe', 0, 238, L); person('pharisee', 58, 238, { ...L, nod: L.nod + t * 0.02, h1: face ? undefined : [27, -36] });
      person('scribe2', 416, 238, { ...R, nod: R.nod - t * 0.02 }); person('host', 360, 238, { ...R, h1: p.stare > 0.5 ? undefined : [22, -46 + t * 2] });
      const wk = going(p, B, 'gx', now, 7), gs = p.seat; if (p.sit > 0.02 || p.gx > 100) person('guest', lerp(p.gx, 304, gs), lerp(250, 238, gs), { face: gs > 0.4 ? -1 : 1, sit: gs, seat: 18, step: gs < 0.1 ? wk : null, nod: 0.3 * p.fid + 0.12 * p.nod, h1: p.fid > 0.5 ? [21 + t, -34] : gs > 0.6 && p.talk > 0.4 && p.stare < 0.5 ? [24, -58 + t * 3] : undefined });
      board(40, 130, 1); board(354, 156, 1); if (p.fid > 0.5) loaf(280, 206, 0.6);
      X.jesus(206, 250, now, { h: lerp(LIGHT.stand, 82, p.sit), to: [128, 206], grip: p.heal, bright: 1 + 0.2 * p.talk, lean: -0.25 * p.heal });
      if (p.sick > -78) { const st = going(p, B, 'sick', now, 3.4); person('sick', p.sick, 254, { step: st, lean: 0.12 * p.swell, nod: p.swell < 0.6 ? 0.5 : 0.1, ...(p.heal > 0.3 ? rim : {}), h1: p.heal > 0.3 ? [18, -46] : undefined }); fatlegs(p.sick, 254, 1, p.swell, st); for (const u of [-7, 6]) limb([[p.sick + u, 251], [p.sick + u + 8, 249]], '#5a3a28', 1.8); }
    });
  };
  /** 比方里的婚宴：别人家的屋子，颜色不一样，夜里 */
  const WED = { wall: '#8a5f6a', low: '#6d4754', drape: '#d9a24a', out: '#232a58', lit: 1, rug: '#4f3a6f' };
  const wedding = (now, mid) => { couches([26, 92, 158, 300, 360], '#6f4a6a'); mid.forEach(([w, x, f], i) => person(w, x, 238, { ...sit, face: f, nod: 0.05 + Math.sin(now * 1.4 + i * 2) * 0.03, h1: i % 2 ? [24, -42] : undefined })); };
  const lamps = (x, y, k, now) => { glow(x, y, 60 * k, 0.4); };

  /** 街上：右边是主人家的大门 */
  const street = ({ now, p, B }) => {
    const v = cam(p, now), st = going(p, B, 'x', now, p.well > 0.5 ? 6.5 : 3); sky('day', v, now, { sun: [70, 34, 17], hills: ['#b7a894', '#a5917a'] });
    lens(v, 0.8, () => { for (let n = 0; n < 9; n++) block(-460 + n * 96, 226, 82, 60 + RN[n] * 34, { seed: n * 3, door: n % 2, dome: n % 4 === 1 }); });
    lens(v, 1, () => { flat(222, '#d3b68c'); for (let n = 0; n < 40; n++) oval(-600 + RN[n] * 1500, 236 + RN[n + 40] * 60, 8, 2, 'rgba(120,86,56,.18)'); block(216, 238, 220, 190, { c: '#e2cda2', seed: 7 }); box(246, 128, 70, 112, '#6b4630', 3); box(253, 135, 56, 105, '#f2c98a'); glow(281, 190, 90, 0.4); box(236, 236, 92, 8, '#bfa37a', 1); for (const x of [30, 64]) box(x, 228, 34, 16, '#b89a72', 2); jar(202, 244, 1); person('sick', p.x, 252, { face: p.well > 0.5 ? -1 : 1, step: st, lean: 0.16 * (1 - p.well), nod: p.well > 0.5 ? -0.05 : 0.15, h1: p.well < 0.5 ? [22, -44] : undefined }); if (p.well < 0.5) { limb([[p.x + 23, 208], [p.x + 27, 254]], '#8a5a34', 3); fatlegs(p.x, 252, 1, 1, st); } });
  };

  return named(START, {
    hall, street,
    /** 儿子掉进井里，牛在旁边：安息日也一把拉上来 */
    pull({ now, p }) {
      const v = cam(p, now), u = p.u; sky('noon', v, now, { sun: [320, 30, 18], hills: ['#b0ac84', '#a09c70'] }); lens(v, 1, () => {
        flat(216, '#cfae74'); tree(20, 236, 1.5); house(396, 230, 1.5); ox(330, 250, 1, now, '#a8714a', '#865636', -1);
        const y = lerp(268, 236, u); g.save(); g.beginPath(); g.rect(140, 60, 160, 178); g.clip(); person('child', 226, y + 30, { k: 0.86, face: -1, h1: [30, -76], h2: [28, -72] }); g.restore();
        S.well(222, 262, 1.25); person('farmer', 152, 258, { lean: lerp(0.75, 0.22, u), h1: [44, lerp(-34, -52, u)], h2: [42, lerp(-30, -48, u)], nod: 0.1 });
      });
    },
    wed({ now, p, B }) {
      const v = cam(p, now); banquet(v, now, WED); lens(v, 1, () => {
        wedding(now, [['man2', 82, 1], ['jamesalph', 148, 1], ['elder', 366, -1]]); const mv = going(p, B, 'me', now, 5), up = p.up;
        if (up < 0.03) person('proud', 300, 238, { ...sit, face: -1, nod: -0.12 }); board(118, 120, 1); board(336, 140, 1);
        const w = going(p, B, 'vip', now, 5); if (p.vip > -76) { if (up > 0.6) person('vip', 300, 238, { ...sit, face: -1 }); else person('vip', p.vip, 256, { k: 1.05, step: w, h1: [14, -50] }); person('master', lerp(p.vip + 44, 236, up), 262, { step: up < 0.05 ? w : null, h1: p.vip > 220 && up < 0.3 ? [38, -58] : [22, -52], face: up > 0.5 ? -1 : 1 }); }
        if (up >= 0.03) { person('proud', p.me, 262, { face: -1, step: mv, nod: 0.45, lean: 0.12, h1: [14, -40] }); limb([[p.me - 12, 224], [p.me - 22, 228]], '#6b4530', 5); }
      });
    },
    wedlow({ now, p, B }) {
      const v = cam(p, now); banquet(v, now, WED); lens(v, 1, () => {
        wedding(now, [['man2', 82, 1], ['jamesalph', 148, 1], ['elder', 366, -1]]); board(118, 120, 1); board(336, 140, 1); const mv = going(p, B, 'me', now, 5), up = p.me > 30, h = going(p, B, 'host', now, 5);
        person('proud', p.me, up ? 262 : 252, { sit: up ? 0 : 1, seat: 12, legs: up ? 'front' : 'cross', step: mv }); person('master', p.host, 262, { face: up ? 1 : -1, step: h, h1: up ? [36, -64] : [32, -74 + Math.sin(now * 3) * 5] });
      });
    },
    /** 墙外：瞎子靠着墙根坐着，头上的窗亮着 */
    wall({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null }); lens(v, 1, () => {
        box(-1500, 60, 3400, 180, '#c0a07c'); for (let n = 0; n < 70; n++) box(-900 + RN[n] * 2200, 72 + RN[n + 70] * 150, 34, 12, 'rgba(110,76,60,.14)', 2); box(-1500, 52, 3400, 10, '#9a7a5c'); flat(238, '#a3825f');
        for (const x of [70, 300]) { box(x - 26, 92, 52, 58, '#6b4630', 2); box(x - 20, 98, 40, 52, '#ffce82'); glow(x, 124, 90, 0.5); limb([[x, 98], [x, 150]], '#6b4630', 3); } if (p.warm < 0.5) { const q = ((now * 14) % 40) - 20; person('host', 300 + q * 0.2, 190, { k: 0.8, face: -1 }); box(272, 150, 56, 44, '#c0a07c'); }
        for (let n = 0; n < 5; n++) { const u = (((now * 0.22 + n / 5) % 1) + 1) % 1; oval(lerp(290, 226, u), lerp(134, 176, u) + Math.sin(u * 7) * 5, 9 + u * 6, 3, `rgba(255,236,200,${0.34 * Math.sin(Math.PI * u)})`); }
        S.above(206, 236, p.warm, now); person('blind', 206, 246, { sit: 1, seat: 10, legs: 'cross', nod: -0.18, h1: [26, -24], ...(p.warm > 0.3 ? rim : {}) }); poly([[234, 244], [254, 244], [249, 251], [239, 251]], '#8a5a34'); limb([[180, 248], [172, 176]], '#8a5a34', 3);
        person('lame', 96, 248, { sit: 1, seat: 10, legs: 'cross', nod: 0.2, ...(p.warm > 0.3 ? rim : {}) }); crutch(122, 252, 56); person('widowp', 344, 248, { face: -1, sit: 1, seat: 10, legs: 'cross', nod: 0.25, ...(p.warm > 0.3 ? rim : {}) });
      });
    },
    /** 故事里的大宴席 */
    feast({ now, p, B }) {
      const v = cam(p, now); banquet(v, now, { wall: '#7f8a6f', low: '#636b52', drape: '#c2703f', out: '#2a2f5c', lit: 1, rug: '#a34f45' }); lens(v, 1, () => {
        couches([26, 86, 146, 206, 300, 360, 420], '#8a6a44'); const f = p.fill, WHO = [['blind', 78, 1], ['lame', 138, 1], ['maimed', 198, 1], ['widowp', 368, -1], ['woman2', 428, -1]];
        WHO.forEach(([w, x, fc], i) => { const u = ramp(f, i * 0.1, i * 0.1 + 0.3); if (u <= 0.02) return; const sx = -90 - i * 20, X1 = lerp(sx, x, u), sd = u > 0.98; person(w, X1, sd ? 238 : 258, { face: sd ? fc : 1, step: sd ? null : now * 4.5, ...(sd ? sit : {}), h1: sd ? [25, -38 + Math.sin(now * 2 + i) * 3] : [24, -58] }); });
        if (p.last > 0.5) { person('tramp', 18, 238, { ...sit, h1: [22, -42] }); person('leperwell', 306, 238, { ...sit, face: -1 }); }
        board(110, 220, 2, now); board(362, 170, 2, now); if (f > 0.9) crutch(170, 262, 60);
        const r = going(p, B, 'run', now, 8), fc = Math.abs(p.run - B.p.run) > 0.6 ? Math.sign(B.p.run - p.run) : 1; if (p.last < 0.5 || f < 1) person('runner', p.run, 262, { face: fc, step: r, h1: p.ask > 0.5 ? [30, -34] : undefined, lean: r ? 0.12 : 0 });
        person('master', 284, 262, { face: -1, k: 1.04, lean: 0.08 * p.mad, h1: p.mad > 0.5 ? [36, -70 + Math.sin(now * 6) * 2] : [16, -50], h2: p.mad > 0.5 ? [16, -44] : undefined });
      });
    },
    /** 头一家：急着去看地 */
    one({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [330, 140, 20] }); lens(v, 0.8, () => { flat(206, '#a88a50'); for (let n = 0; n < 9; n++) limb([[260 + n * 30, 206], [300 + n * 60, 330]], '#8a6c3a', 3); }); lens(v, 1, () => { flat(234, '#b08a5e'); house(90, 238, 2.1, 1); person('runner', 176, 250, { h1: [30, -62] }); person('buyer', lerp(196, 262, u), 252, { step: u < 0.97 ? now * 6 : null, h1: [40, -66], face: 1 }); limb([[lerp(196, 262, u) - 8, 206], [lerp(196, 262, u) - 12, 254]], '#8a5a34', 3); for (let n = 0; n < 4; n++) S.rock(330 + n * 38, 244, 0.5); });
    },
    /** 第二家：五对牛 */
    two({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null }); lens(v, 1, () => { flat(220, '#a88058'); house(430, 230, 2.2, 1); for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) ox(-30 + n * 74 + r * 16, 228 + r * 14, 0.82, now + n, ['#a8714a', '#c9a878', '#7a5444'][(n + r) % 3], '#7a5038'); for (let n = 0; n < 5; n++) limb([[-4 + n * 74, 186], [18 + n * 74, 202]], '#6b4530', 5); person('runner', 306, 262, { face: -1, h1: [20, -58] }); person('oxman', 226, 262, { face: 1, h1: [24, -70 + Math.sin(now * 2.4) * 4], h2: [-24, -54] }); limb([[202, 208], [178, 216]], '#e0c890', 1.8); S.dust(256, now, 0.12); });
    },
    /** 第三家：一条门缝 */
    three({ now, p }) {
      const v = cam(p, now), o = p.u; S.wash(['#3a2c55', '#6a4468']); lens(v, 1, () => { box(-1500, 30, 3400, 212, '#8f7480'); for (let n = 0; n < 50; n++) box(-700 + RN[n] * 1800, 44 + RN[n + 50] * 170, 30, 11, 'rgba(50,30,50,.14)', 2); flat(240, '#6d5560'); box(206, 100, 88, 142, '#4a3038', 3); box(214, 108, 72, 134, '#ffce82'); glow(250, 176, 110, 0.4 * o); person('groom', 256, 240, { face: -1, h1: [26, -66] }); box(214 + 0, 108, lerp(70, 34, o), 134, '#7a5038'); for (let n = 0; n < 2; n++) limb([[218, 134 + n * 70], [214 + lerp(66, 30, o), 134 + n * 70]], '#4a3038', 4); g.save(); g.translate(250, 98); for (let n = -4; n <= 4; n++) { oval(n * 13, 8 + (16 - n * n) * 0.5 - 6, 7, 5, '#5f8a5a'); oval(n * 13 + 3, 8 + (16 - n * n) * 0.5 - 6, 4, 4, n % 2 ? '#f0c9a0' : '#d9566a'); } g.restore(); person('runner', 178, 250, { h1: [28, -62] }); oil(330, 160, 1, now); });
    },
    /** 一条街的门，一扇一扇敲过去 */
    row({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null }); lens(v, 1, () => { flat(228, '#8f6f5a'); for (let n = -4; n < 9; n++) { const x = -20 + n * 96; block(x, 238, 88, 104 + RN[n + 6] * 36, { time: 'dusk', seed: n + 9, lit: 0.8 }); box(x + 30, 178, 30, 60, '#4a3038', 2); } const at = Math.min(3, Math.floor(p.x / 84)), u = cl((p.x - at * 84) / 40), x = lerp(-60, 36, Math.min(1, p.x / 40)) + (at ? (at - 1 + u) * 96 : 0); person('runner', x, 256, { step: u < 0.95 && p.x < 328 ? now * 8 : null, h1: [22, -62 + Math.sin(now * 12) * 4] }); });
    },
    /** 走回去：远处那座房子亮着，空的 */
    back({ now, p, B }) {
      const v = cam(p, now); sky('night', v, now, { sun: [90, 30, 13] }); lens(v, 0.9, () => { flat(214, '#2c3050'); poly([[-200, 330], [40, 330], [330, 224], [310, 224]], '#4a4a68'); put(330, 224, 1, () => { box(-90, -96, 190, 96, '#5a5070'); box(-98, -104, 206, 10, '#463e5c'); for (const x of [-72, -34, 34, 72]) { box(x - 11, -76, 24, 30, '#ffce82', 2); glow(x, -60, 52, 0.42); } box(-14, -56, 30, 56, '#ffce82', 2); glow(0, -26, 80, 0.4); }); }); lens(v, 1, () => { S.bush(40, 262, 1.4, '#2f4048'); person('runner', p.x, 262, { step: going(p, B, 'x', now, 4), nod: 0.3 }); });
    },
    lane({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.15, 0.5), w = ramp(p.u, 0.55, 1), x = lerp(150, 96, w); S.wash(['#2a2148', '#5c4262']); lens(v, 1, () => { flat(236, '#6a5262'); for (const [a, h, s] of [[-420, 190, 1], [-240, 210, 2], [-60, 180, 3], [270, 200, 4], [420, 220, 5], [600, 190, 6]]) block(a, 240, 170, h, { time: 'dusk', seed: s, lit: 0.9, door: 1 }); box(110, 60, 160, 180, '#3a2c4c'); block(150, 240, 80, 90, { time: 'night', seed: 9, lit: 0.8 }); glow(100, 150, 120, 0.3);
        const st = w > 0.02 && w < 0.97; person('blind', lerp(230, 148, w), 256, { face: -1, sit: 1 - u, seat: 10, step: st ? now * 4.5 : null, nod: -0.1, h1: u > 0.5 ? [36, -80] : [24, -24] }); if (u < 0.3) poly([[214, 252], [232, 252], [228, 259], [218, 259]], '#8a5a34'); person('runner', x + 12, 256, { face: w > 0.02 ? -1 : 1, step: st ? now * 4.5 : null, lean: 0.3 * (1 - u), h1: w > 0.02 ? [24, -56] : [44, lerp(-34, -66, u)] }); });
    },
    hedge({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * 3) * 3; sky('night', v, now, { sun: [70, 26, 13] }); lens(v, 1, () => { flat(228, '#3c4460'); poly([[-1500, 254], [1900, 250], [1900, 290], [-1500, 296]], '#5a587a'); for (let n = -9; n < 18; n++) { S.bush(n * 52, 236, 1.7, n % 2 ? '#2f4a4a' : '#263e44'); limb([[n * 52, 240], [n * 52 + 4, 190]], '#4a3c4a', 4); } limb([[-600, 206], [1000, 206]], '#4a3c4a', 3); person('tramp', lerp(240, 256, u), 262, { face: -1, sit: 1 - ramp(u, 0.1, 0.5), seat: 10, lean: -0.18 * u, h1: u > 0.5 ? [30, -72 + t] : [20, -34], h2: u > 0.5 ? [32, -46] : undefined }); person('runner', 168, 262, { lean: lerp(0.3, -0.08, u), h1: [54, -46], h2: [46, -50] }); glow(140, 214, 80, 0.55); oil(140, 214, 0.9, now); limb([[158, 214], [140, 214]], '#94603d', 5); });
    },
    /** 路上：光在前，人群在后；最后从左边挤进来几个收税的 */
    road({ now, p }) {
      const v = cam(p, now), wk = p.turn < 0.5 ? now * 5 : null, t = Math.sin(now * 1.4); X.road(v, now, { time: 'day' }); lens(v, 0.86, () => crowd(-420, 230, 232, 34, now, { k: 1.15, seed: 5, face: 1, spread: 8 })); lens(v, 1, () => {
        X.jesus(306, 252, now, { lean: p.turn > 0.5 ? -0.08 : 0.16, bright: 1.1 }); person('peter', 372, 250, { face: p.turn > 0.5 ? -1 : 1, step: wk }); person('john', 408, 252, { face: p.turn > 0.5 ? -1 : 1, step: wk && wk + 1 });
        const c = p.come, sx = -34 * c; person('fatherb', 214, 250, { step: wk && wk + 2, ...rim }); person('woman', 158 + sx * 0.2, 256, { step: wk, lean: 0.06 * p.hold, nod: 0.3 * p.hold, h1: [18, lerp(-52, -58, p.hold)], h2: [12, -46], ...rim }); put(168 + sx * 0.2, 206, 0.52, () => person('child', 0, 34, { sit: 1, seat: 12, face: -1 })); limb([[162 + sx * 0.2, 212], [178 + sx * 0.2, lerp(206, 200, p.hold)]], '#ad7449', 6);
        person('man2', 30 - 30 * c, 252, { step: wk, face: c > 0.5 ? 1 : 1, lean: -0.14 * c }); if (c > 0.01) { const m = c < 0.97 ? now * 5 : null; person('taxman', lerp(-190, 54, c), 262, { step: m }); person('magdalene', lerp(-250, 6, c), 262, { step: m && m + 1 }); person('taxman2', lerp(-300, -44, c), 260, { step: m && m + 2 }); } S.dust(262, now, 0.1 * (1 - p.turn));
      });
    },
    /** 远远看见的一条街：背着横木的人 */
    beam({ now, p }) {
      const v = cam(p, now), x = lerp(120, 236, p.u); sky('dusk', v, now, { sun: null, hills: ['#7a5670', '#64465e'] }); lens(v, 1, () => { flat(222, '#8f6a58'); for (const [a, h, s] of [[-320, 150, 1], [-190, 170, 2], [-60, 130, 3], [440, 170, 5], [570, 140, 6]]) block(a, 230, 124, h, { time: 'dusk', seed: s, door: 1 }); crowd(-40, 90, 238, 6, now, { k: 1.4, face: 1, time: 'dusk', seed: 8 }); person('gsoldier', x - 74, 250, { k: 0.86, step: now * 2.6, h1: [18, -56] }); limb([[x - 58, 252], [x - 58, 150]], '#4a3038', 3); person('unclean', x, 252, { k: 0.88, step: now * 2.6, lean: 0.62, nod: 0.3, h1: [22, -68], h2: [-14, -70] }); limb([[x - 34, 166], [x + 62, 206]], '#5a3c2c', 11); limb([[x - 33, 163], [x + 62, 203]], '#7d5840', 3); person('gsoldier', x + 92, 250, { k: 0.86, step: now * 2.6 + 1 }); S.dust(258, now, 0.12); });
    },
    /** 盖到一半的塔楼 */
    tower({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [70, 36, 17], hills: ['#a9a582', '#97926c'] }); lens(v, 1, () => {
        flat(218, '#b9ae72'); poly([[120, 246], [320, 246], [336, 260], [104, 260]], '#8f7a62'); box(130, 192, 180, 56, '#6a584a'); const st = (x, y, w, h, n) => { for (let r = 0; r * 11 < h; r++) for (let c = 0; c * 20 < w; c++) box(x + c * 20 + (r % 2) * 6, y - (r + 1) * 11, 18, 10, ['#d8bd92', '#c9ab7e', '#e0c9a0'][(r + c + n) % 3], 2); }; st(124, 250, 52, 66, 0); st(262, 250, 56, 44, 1); st(176, 250, 28, 30, 2); st(204, 250, 60, 11, 1);
        for (const [x, k, f] of [[222, 0.9, 1], [246, 0.8, -1]]) S.sheep(x, 248, k * 1.15, now, x > 230 ? '#8a7a6a' : '#5f5048', f, 1); S.sheep(284, 206, 0.95, now, '#a8988a', -1); S.rock(346, 262, 0.8); limb([[96, 262], [112, 180]], '#8a5a34', 4); limb([[108, 262], [124, 180]], '#8a5a34', 4); for (let n = 0; n < 5; n++) limb([[98 + n * 3.4, 248 - n * 15], [110 + n * 3.4, 248 - n * 15]], '#8a5a34', 3); for (let n = 0; n < 14; n++) limb([[126 + n * 14, 262], [124 + n * 14 + Math.sin(now + n) * 2, 252 - RN[n] * 8]], '#7f8f4a', 2);
        person('man', 24, 266, { h1: [40, -72 + Math.sin(now * 2) * 2] }); person('boy', 58, 268, { k: 0.72, h1: [32, -74] }); person('woman2', -14, 264, { h1: [14, -74] }); person('buyer', 378, 266, { face: -1, nod: 0.45 });
      });
    },
    king({ now, p }) {
      const v = cam(p, now), st = p.sit; sky('dawn', v, now, { sun: [380, 118, 18], hills: ['#9a7a84', '#84687a'] }); lens(v, 0.7, () => { flat(200, '#a88a68'); for (let r = 0; r < 5; r++) for (let n = 0; n < 34; n++) S.soldier(250 + n * 11 + (r % 2) * 5, 214 - r * 6 + 14, 0.62, '#7a3a3a', '#5a3a30'); for (let n = 0; n < 5; n++) S.banner(270 + n * 62, 206, 34, '#8c2f3a', now); S.dust(218, now, 0.3); }); lens(v, 1, () => {
        const q = [[-1500, 1100], [-1500, 200], [40, 206], [180, 214], [240, 250], [280, 1100]]; poly(q, '#8f7a50'); for (let r = 0; r < 3; r++) for (let n = 0; n < 15; n++) S.soldier(-140 + n * 13 + (r % 2) * 6, 212 + r * 8, 0.95, '#3f5f8f', '#5a3a30'); S.banner(-60, 206, 52, '#4f7ab0', now); S.banner(30, 208, 52, '#4f7ab0', now);
        if (st > 0.3) box(118, 236, 34, 18, '#6b4a34', 3); person('solomon', 132, 254, { sit: st, seat: 18, nod: 0.2 * st, h1: st > 0.5 ? [14, -62] : [34, -76] }); person('joab', 84, 252, {}); if (p.send > 0.02) { const x = lerp(186, 236, p.send); person('elder', x, lerp(254, 268, p.send), { k: 0.9, step: now * 5, h1: [28, -66] }); limb([[x + 25, 212], [x + 25, 172]], '#8a5a34', 3); for (let n = 0; n < 6; n++) for (const f of [-1, 1]) oval(x + 25 + f * 5, 176 + n * 5, 5.4, 1.9, '#8fa65c', f * -0.6); } });
    },
    /** 门口烧饭的女人和一罐盐 */
    salt({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 2), u = p.u, w = p.pour; X.road(v, now, { time: 'day' }); lens(v, 1, () => {
        house(70, 246, 2.5); S.blaze(206, 258, 40, 18, now); for (const x of [184, 228]) S.rock(x, 262, 0.55); g.beginPath(); g.moveTo(178, 218); g.lineTo(234, 218); g.quadraticCurveTo(244, 246, 222, 250); g.lineTo(190, 250); g.quadraticCurveTo(168, 246, 178, 218); g.fillStyle = '#5a4038'; g.fill(); oval(206, 218, 29, 7, '#3a2a28'); oval(206, 218, 24, 5, '#c98a4a'); for (let n = 0; n < 3; n++) { const q = (((now * 0.4 + n / 3) % 1) + 1) % 1; oval(200 + n * 7 + t, 206 - q * 40, 5, 8, `rgba(255,252,244,${0.32 * (1 - q)})`); }
        person('cook', 262, 258, { face: w > 0.4 ? 1 : -1, lean: 0.14, nod: 0.2, h1: w > 0.4 ? [32, -52] : u > 0.4 ? [42, -58 + t] : [36, -50], h2: w > 0.4 ? [26, -44] : [14, -42] });
        if (w > 0.4) { put(300, 214, 0.8, () => jar(0, 14, 1, '#c9a27a'), 1.95); for (let n = 0; n < 26; n++) { const q = (((now * 0.6 + RN[n]) % 1) + 1) % 1; oval(312 + q * (30 + 60 * q) + RN[n + 9] * 6, 218 + Math.min(44, q * 70), 2, 1.4, `rgba(250,246,236,${0.95 * (1 - q * 0.6)})`); } oval(330, 262, 26, 4, '#efe8da'); } else { jar(250, 214, 0.55, '#c9a27a'); if (u > 0.3) for (let n = 0; n < 12; n++) { const q = (((now * 0.9 + RN[n]) % 1) + 1) % 1; oval(218 + RN[n + 9] * 6 - q * 6, 202 + q * 14, 1.5, 1.5, '#fffdf6'); } }
        void lamps;
      });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
