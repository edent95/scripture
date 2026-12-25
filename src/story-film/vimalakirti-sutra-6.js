// 《维摩诘所说经》第 6 章（不思议品），「讲成故事」：舍利弗心里嘀咕没有椅子，被维摩诘听见，先挨一顿教训，再给他三百二十万张爬不上去的大椅子；坐上去以后，听见一座山放进一颗芥子。
// 佛、文殊、菩萨是光；维摩诘、舍利弗、大迦叶是人。屋子、病床、大座椅在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { ROOM, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const START = {
  hall: { cx: 120, cy: 160, z: 1.2, up: 0.2, point: 0, turn: 0, stiff: 0, tired: 1, still: 0, joy: 0 },
  pond: { cx: 200, cy: 170, z: 1.2 },
  cabin: { cx: 200, cy: 160, z: 1.1 },
  after: { cx: 120, cy: 160, z: 1.2, up: 0.4, point: 0, turn: 1, stiff: 0.5, tired: 0, still: 0, joy: 0 },
  east: { cx: 120, cy: 120, z: 0.9 },
  count: { cx: 100, cy: 160, z: 1.6, up: 0.4, point: 0, turn: 0, stiff: 0, tired: 0, still: 0, joy: 0 },
  sky: { cx: 230, cy: 130, z: 1, near: 0 },
  grow: { cx: 200, cy: 150, z: 1, big: 0 },
  town: { cx: 220, cy: 160, z: 1.2 },
  seats: { cx: 200, cy: 60, z: 0.6, on: 0 },
  foot: { cx: 200, cy: 100, z: 0.9, reach: 0, ask: 0 },
  bow: { cx: 150, cy: 150, z: 1.1, low: 0 },
  high: { cx: 200, cy: 60, z: 1.3, grip: 0, far: 0, sad: 0, still: 0 },
  tell: { cx: 280, cy: 170, z: 1.7 },
  seed: { cx: 262, cy: 150, z: 2.2 },
  mount: { cx: 200, cy: 160, z: 1.6 },
  pore: { cx: 200, cy: 150, z: 1.1 },
  wheel: { cx: 200, cy: 160, z: 1.1 },
  time: { cx: 100, cy: 160, z: 1.3 },
  wind: { cx: 200, cy: 150, z: 1.05 },
  needle: { cx: 200, cy: 150, z: 1.1 },
  blind: { cx: 200, cy: 165, z: 1.2 },
  burnt: { cx: 200, cy: 175, z: 1.3 },
  mask: { cx: 110, cy: 160, z: 1.3, a: 0, b: 0 },
  donkey: { cx: 200, cy: 165, z: 1.2 },
  scent: { cx: 200, cy: 40, z: 0.6 },
};
export const BEATS = chain(START, [
  ['舍利弗的腿站酸了', 'hall', 7, { cx: 62, cy: 176, z: 2 }],
  ['他只放在心里', 'hall', 4, { cx: 52, cy: 150, z: 3 }],
  ['床上的人却转过头来', 'hall', 7, { point: 1, up: 0.5, cx: 262, cy: 168, z: 2.1 }],
  ['满屋子的人都朝舍利弗看过来', 'hall', 5, { turn: 1, point: 0, cx: 60, cy: 162, z: 1.4 }],
  ['他赶紧站直了', 'hall', 6, { stiff: 1, tired: 0, cx: 58, cy: 164, z: 2.4 }],
  ['腿还是酸的', 'hall', 4, { tired: 0.5, cx: 50, cy: 216, z: 3 }],
  ['维摩诘没有放过他', 'after', 7, { point: 1, up: 0.6, cx: 170, cy: 160, z: 1.35 }],
  ['扑过去抓了一把', 'pond', 9, { cx: 206, cy: 184, z: 1.8 }],
  ['把门守得牢牢的', 'cabin', 9, { cx: 204, cy: 172, z: 1.6 }],
  ['就应当对一切法都无所求', 'after', 6, { point: 1, up: 0.6, cx: 276, cy: 164, z: 2.5 }],
  ['天神里有五百位，听到这里', 'after', 6, { joy: 1, point: 0.3, cx: 130, cy: 96, z: 1.2 }],
  ['换来这么长的一顿教训', 'after', 6, { stiff: 0, cx: 60, cy: 164, z: 2.4 }],
  ['他问的，偏偏就是椅子', 'count', 7, { point: 0.8, up: 0.6, cx: 236, cy: 160, z: 1.8 }],
  ['往东走，走过数不清的世界', 'east', 10, { cx: 760, cy: 90, z: 0.75 }],
  ['舍利弗在心里算了算', 'count', 6, { point: 0, cx: 54, cy: 154, z: 2.8 }],
  ['静静地想了一想', 'count', 5, { still: 1, up: 0.8, cx: 288, cy: 160, z: 2.8 }],
  ['东边的天上，有东西飞过来了', 'sky', 9, { near: 1, cx: 200, cy: 120, z: 1.1 }],
  ['落进了维摩诘那间小屋', 'grow', 9, { big: 1, cx: 200, cy: 20, z: 0.52 }],
  ['卖芒果的人还在数他的钱', 'town', 8, { cx: 236, cy: 168, z: 1.7 }],
  ['把身体变得和椅子相称就行', 'seats', 6, { cx: 236, cy: 176, z: 1.5 }],
  ['有神通的菩萨一下子变得比山还高', 'seats', 8, { on: 1, cx: 200, cy: 20, z: 0.55 }],
  ['大德舍利弗，请坐上狮子座', 'foot', 6, { ask: 1, cx: 330, cy: 140, z: 1.25 }],
  ['他踮起脚伸手去够', 'foot', 8, { reach: 1, ask: 0, cx: 90, cy: 130, z: 1.3 }],
  ['这些狮子座太高太大了', 'foot', 6, { reach: 0, cx: 44, cy: 172, z: 2.2 }],
  ['现在椅子有三百二十万张', 'foot', 7, { cx: 180, cy: -10, z: 0.5 }],
  ['先向那位送椅子来的佛行个礼', 'foot', 6, { ask: 1, cx: 412, cy: 172, z: 1.9 }],
  ['朝着东方跪下去', 'bow', 7, { low: 1, cx: 170, cy: 176, z: 1.5 }],
  ['舍利弗的两只脚挂在半空', 'high', 7, { cx: 214, cy: 60, z: 2 }],
  ['他往下看，又往远处看', 'high', 8, { far: 1, cx: 330, cy: 70, z: 0.6 }],
  ['佛和菩萨有一种解脱', 'tell', 6, { cx: 230, cy: 120, z: 1.05 }],
  ['拿起一颗芥子', 'seed', 10, { cx: 218, cy: 146, z: 1.9 }],
  ['还在弹琴散步', 'mount', 7, { cx: 214, cy: 176, z: 2.2 }],
  ['全放进一个毛孔里', 'pore', 9, { cx: 200, cy: 166, z: 1.35 }],
  ['像陶工的转轮一样拿起来', 'wheel', 10, { cx: 200, cy: 166, z: 1.1 }],
  ['七天就像一劫那么长', 'time', 10, { cx: 300, cy: 162, z: 1.35 }],
  ['他一口吸进嘴里', 'wind', 8, { cx: 210, cy: 156, z: 1.25 }],
  ['他举起一个世界，搬到别处去', 'needle', 8, { cx: 206, cy: 140, z: 1.6 }],
  ['两只手抓紧了椅子边', 'high', 6, { grip: 1, cx: 204, cy: 40, z: 2.5 }],
  ['旁边那张椅子上，坐着大迦叶', 'high', 7, { grip: 1, cx: 500, cy: 44, z: 1.9 }],
  ['我们就像天生看不见的人', 'blind', 8, { cx: 206, cy: 172, z: 1.6 }],
  ['像被烧焦烂掉的种子一样', 'burnt', 8, { cx: 200, cy: 190, z: 1.8 }],
  ['都应当放声大哭', 'high', 7, { sad: 1, cx: 500, cy: 40, z: 2.3 }],
  ['舍利弗伸出手，想拍拍他的肩膀', 'high', 7, { sad: 1, grip: -1, cx: 350, cy: 50, z: 0.95 }],
  ['那些当魔王的，大多是有这种本领的菩萨', 'mask', 8, { a: 1, cx: 120, cy: 160, z: 1.8 }],
  ['怎么也不肯走的人', 'mask', 9, { b: 1, cx: 330, cy: 168, z: 1.5 }],
  ['比如大象的一踢', 'donkey', 7, { cx: 190, cy: 176, z: 1.6 }],
  ['大迦叶听完，把旧袈裟往身上拢了拢', 'high', 6, { still: 1, sad: 0.4, grip: 0, cx: 350, cy: 0, z: 0.62 }],
  ['飘来一点花香', 'scent', 8, { cx: 200, cy: 60, z: 0.9 }],
]);

const EXTRA = { warrior: { skin: '#a0653f', hair: '#1d1722', top: null, cloth: '#c2513f', shade: '#9c3b2d', sash: '#e0a040', edge: '#f4cf7d', beard: '#1d1722' }, thinman: { skin: '#94603d', hair: '#241b20', top: null, edge: '#94603d', cloth: '#cbb994', shade: '#a9976f', sash: '#8a6a4a' } };
const sets = (K) => {
  const { g } = K, S = vimalaStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, lens, person, cam, u1, curve, shape, flat, buddha, bodhi, mango, bowl, highseat } = S;
  const COL = [['#a8404a', '#842c38'], ['#2f7f8f', '#22616e'], ['#7a5aa0', '#5e4480']];
  /** 远处的大椅子：和 highseat 一样的样子，零件少，可以画很多张 */
  const chair = (x, y, k, i = 0, a = 1) => fade(a, () => put(x, y, k, () => { const [c, d] = COL[((i % 3) + 3) % 3]; shape('#d8a045', () => { g.moveTo(-44, -90); g.lineTo(-48, -186); g.quadraticCurveTo(-30, -232, 0, -240); g.quadraticCurveTo(30, -232, 48, -186); g.lineTo(44, -90); }); shape(c, () => { g.moveTo(-35, -92); g.lineTo(-38, -184); g.quadraticCurveTo(-24, -220, 0, -228); g.quadraticCurveTo(24, -220, 38, -184); g.lineTo(35, -92); }); box(-60, -98, 120, 14, '#f0c25c', 5); box(-52, -84, 104, 72, d); box(-47, -84, 10, 72, '#d8a045'); box(37, -84, 10, 72, '#d8a045'); box(-66, -13, 132, 13, '#c9873a', 3); }));
  /** 变大了的屋子：远处一排排椅子 */
  const vast = (v, now, { near = 1 } = {}) => { S.room(v, now, { empty: 1, bed: 0, big: 1 }); lens(v, 0.45, () => { for (let n = -9; n < 14; n++) chair(n * 62 + 30, 214, 0.42, n + 9, 0.75); }); lens(v, 0.62, () => { flat(216, '#c08a64'); for (let n = -7; n < 11; n++) chair(n * 116, 224, 0.8, n + 8, 0.95); }); if (near) lens(v, 1, () => flat(228, '#b9805a')); };
  const steps = (v) => lens(v, 1, () => { for (let r = 0; r < 5; r++) limb([[-1500, 236 + r * 10 + r * r * 5], [1900, 236 + r * 10 + r * r * 5]], '#c99068', 1.6); });
  const TEAM = [['kashyapa', 134], ['mulian', 100], ['subhuti', -18], ['shakra', -58], ['brahma', -98], ['purna', -136]];
  /** 空屋子里：和第 5 章同样的站位 */
  const hall = ({ now, p }) => {
    const v = cam(p, now); S.room(v, now, { empty: 1, bed: 0 });
    lens(v, 1, () => {
      [['rose', -112, 120], ['white', -70, 104], ['green', -28, 122], ['violet', 14, 102], ['jagat', 392, 124], ['white', 430, 106], ['rose', 470, 122]].forEach(([c, x, y]) => bodhi(x, y, now, { c, r: 7 }));
      S.devas(130, 60, 0.75, now, 9, 52); if (p.joy > 0.02) for (let n = 0; n < 9; n++) { const x = 130 + (n - 4) * 52, y = 60 + Math.abs(n - 4) * 7; glow(x, y, 34, 0.9 * p.joy, '255,226,150'); oval(x, y, 6, 8, `rgba(255,250,226,${p.joy})`); }
      const f = (x) => (p.turn > 0.5 ? (x > 42 ? -1 : 1) : 1);
      [-116, -77, -38, 82, 118].forEach((x, n) => person(['bhikkhu', 'bhikkhu2', 'bhikkhu3'][n % 3], x, 224, { k: 0.86, face: f(x), breath: Math.sin(now + n) * 0.5 }));
      S.sickbed(ROOM.bed, 230, 1, now, { up: p.up, point: p.point, nod: p.still * 0.16 }); if (p.still > 0.02) { glow(296, 130, 90, 0.6 * p.still, '255,240,190'); S.sickbed(ROOM.bed, 230, 1, now, { up: p.up, point: p.point, nod: p.still * 0.16 }); }
      for (const [w, x] of TEAM) person(w, x, 238, { face: f(x), nod: 0.05 + 0.03 * Math.sin(now * 0.9 + x), breath: Math.sin(now * 1.1 + x) * 0.6 });
      const t = p.tired, st = p.stiff, w = Math.sin(now * 2.4) * t; person('shariputra', 42 + w * 1.5, 240, { lean: 0.3 * t * (1 - st) - 0.05 * st, nod: lerp(0.05 + 0.22 * t, -0.08, st), h1: t > 0.5 && st < 0.5 ? [13, -26 + w * 3] : undefined, step: t > 0.05 && st > 0.5 ? 1.57 + w : null, breath: Math.sin(now * 1.2) * 0.6 });
      bodhi(176, 156, now, { c: 'manjushri', r: 13 });
    });
  };
  /** 小天宫、弹琴的天神；须弥山 */
  const meru = (now) => { for (const [w, y, c, d] of [[150, 236, '#7fa0b8', '#6a89a4'], [112, 200, '#8fb0a8', '#76998f'], [78, 166, '#c9a86a', '#b08d50'], [50, 134, '#d98f7a', '#bf735f']]) { poly([[200 - w, y], [200 - w * 0.8, y - 36], [200 + w * 0.8, y - 36], [200 + w, y]], c); poly([[200 + w * 0.2, y], [200 + w * 0.1, y - 36], [200 + w * 0.8, y - 36], [200 + w, y]], d); limb([[200 - w * 0.82, y - 36], [200 + w * 0.82, y - 36]], '#fdf3de', 2.4); } S.mansion(200, 98, 0.42, { floors: 2 }); };
  const own = {
    /** 水面上的光，一把抓下去只有水 */
    pond({ s, now, p }) {
      const v = cam(p, now), t = u1(s / 4.6), d = ramp(t, 0.15, 0.4) * (1 - ramp(t, 0.55, 0.8)); S.wild(v, now, { time: 'dusk', sun: [250, 70, 18] });
      lens(v, 1, () => { box(150, 232, 1700, 400, '#6a7fae'); limb([[150, 232], [1850, 232]], '#e8c8a8', 2); for (let n = 0; n < 9; n++) { const w = (26 - n * 1.6) * (1 + 0.2 * Math.sin(now * 3 + n)), q = Math.sin(now * 2 + n * 1.4) * 4 * (1 + d); oval(236 + q, 238 + n * 6, w, 2.2, `rgba(255,226,150,${0.95 - d * 0.6})`); } for (let n = 0; n < 3; n++) { const u = u1(now * 0.5 + n / 3); g.beginPath(); g.ellipse(214, 246, 6 + u * 36, 2 + u * 9, 0, 0, TAU); g.strokeStyle = `rgba(255,244,220,${0.7 * (1 - u) * d})`; g.lineWidth = 1.6; g.stroke(); }
        shape('#8a8a66', () => { g.moveTo(-900, 230); g.lineTo(150, 230); g.quadraticCurveTo(162, 244, 156, 290); g.lineTo(140, 700); g.lineTo(-900, 700); }); const up = ramp(t, 0.55, 0.85); person('licchavi3', 130, 240, { sit: 1, seat: 14, lean: lerp(lerp(0.3, 0.95, d), 0.2, up), nod: 0.3, h1: [lerp(lerp(40, 66, d), 34, up), lerp(lerp(-34, 0, d), -44, up)], h2: [lerp(lerp(34, 58, d), 28, up), lerp(lerp(-30, 2, d), -41, up)] }); if (up > 0.1) for (let n = 0; n < 5; n++) { const u = u1(now * 1.1 + n / 5); oval(160 + n * 2.4, 200 + u * 36, 1.5, 2.6, `rgba(190,226,244,${(1 - u) * up})`); } });
    },
    /** 小屋关着门守着，风在外面吹 */
    cabin({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [70, 28, 16] });
      lens(v, 1, () => { box(150, 128, 130, 108, '#c98a4e'); box(162, 140, 106, 96, '#5a3d30'); limb([[162, 212], [268, 212]], '#7a5640', 2); poly([[134, 132], [215, 84], [296, 132]], '#a8874e'); for (let n = 0; n < 7; n++) limb([[146 + n * 22, 130], [176 + n * 13, 100]], '#86693a', 2); box(266, 140, 9, 96, '#8a5a34'); person('thinman', 304, 242, { face: -1, lean: 0.1, h1: [30, -56], h2: [28, -30], breath: Math.sin(now * 2) }); for (let q = 0; q < 4; q++) curve(`rgba(255,255,255,${0.75 - q * 0.1})`, 2.6, () => { const x = -60 + u1(now * 0.13 + q * 0.27) * 480, y = 70 + q * 17 + Math.sin(now + q) * 5; g.moveTo(x - 46, y + 4); g.bezierCurveTo(x - 20, y - 9, x, y + 9, x + 24, y); g.arc(x + 24, y - 6, 6, 1.5, -1.8, true); }); for (let n = 0; n < 7; n++) { const x = -80 + u1(now * 0.13 + RN[n]) * 520; put(x, 66 + RN[n + 9] * 70 + Math.sin(now * 2 + n) * 8, 1, () => oval(0, 0, 5, 2.2, n % 2 ? '#6fae6a' : '#e0a040'), now * 2 + n); } });
    },
    /** 一路往东：一个个小世界，最远处是坐在大座上的佛光 */
    east({ now, p }) {
      const v = cam(p, now); S.sky('night', v, now, { hills: null });
      lens(v, 1, () => { for (let n = 0; n < 11; n++) { const x = 60 + n * 56, y = 130 + Math.sin(n * 1.7) * 62 + Math.sin(now * 0.7 + n) * 3, r = 13 + RN[n] * 10; oval(x, y, r, r, ['#4f8fa8', '#7a9a6a', '#a87a8a'][n % 3]); oval(x - r * 0.2, y + r * 0.1, r * 0.6, r * 0.36, ['#8fc08a', '#d9b86a', '#e0a8a0'][n % 3], 0.4); g.beginPath(); g.arc(x, y, r + 3, 0, TAU); g.strokeStyle = 'rgba(255,240,200,.35)'; g.lineWidth = 1.4; g.stroke(); }
        bodhi(lerp(30, 640, cl((v.cx - 120) / 640)), 96, now, { c: 'manjushri', r: 10 }); chair(840, 268, 1.5, 0); buddha(840, 60, now, { r: 34, bright: 1.3 }); for (const [x, i] of [[730, 1], [952, 2]]) chair(x, 268, 0.7, i); bodhi(730, 170, now, { c: 'rose', r: 12 }); bodhi(952, 170, now, { c: 'white', r: 12 }); for (let n = -3; n < 9; n++) { oval(660 + n * 62, 276, 52, 16, '#5a5f96'); oval(690 + n * 62, 286, 60, 20, '#4a4f86'); } });
    },
    /** 椅子从东边飞过来 */
    sky({ now, p }) {
      const v = cam(p, now); S.vaishali(v, now, { folk: 0 });
      lens(v, 1, () => { for (let n = 25; n >= 0; n--) { const u = u1(now * 0.07 + RN[n]), k = lerp(0.12, 0.34 + 0.2 * RN[n + 9], u) * p.near; if (k < 0.02) continue; const x = lerp(620, 60 + RN[n + 40] * 200, u), y = lerp(-90 + RN[n + 60] * 90, 40 + RN[n + 70] * 80, u) + Math.sin(now * 2 + n) * 3; put(x, y, 1, () => { limb([[26 * k * 2, -60 * k], [26 * k * 5, -80 * k]], 'rgba(255,240,190,.5)', 5 * k); chair(0, 0, k, n); }, -0.1 + Math.sin(now + n) * 0.05); } });
    },
    /** 椅子落进屋里，墙往后退 */
    grow({ s, now, p }) {
      const v = cam(p, now), q = p.big; S.room(v, now, { empty: 1, bed: 0, big: q }); const drop = (n) => ramp(s, 0.5 + n * 0.45, 1.6 + n * 0.45);
      lens(v, 0.45, () => { for (let n = -8; n < 13; n++) { const d = drop(Math.abs(n - 3) * 0.6 + 2); if (d > 0) chair(n * 62 + 30, 214 - (1 - d) * 500, 0.42, n + 9, 0.75); } }); lens(v, 0.62, () => { if (q > 0.3) fade(q, () => flat(216, '#c08a64')); for (let n = -6; n < 10; n++) { const d = drop(Math.abs(n - 2) + 1); if (d > 0) chair(n * 116, 224 - (1 - d) * 600, 0.8, n + 8, 0.95); } });
      lens(v, 1, () => { if (q > 0.3) fade(q, () => flat(228, '#b9805a')); S.sickbed(ROOM.bed, 238, 1, now, { up: 0.8 }); for (const [w, x] of [['subhuti', -18], ['shariputra', 42], ['mulian', 100], ['kashyapa', 134]]) person(w, x, 244, { nod: -0.26, lean: -0.05, h1: w === 'shariputra' ? [14, -86] : undefined }); bodhi(176, 160, now, { c: 'manjushri', r: 13 }); [-230, 520, -520, 800].forEach((x, n) => { const d = drop(n * 1.1 + 2); if (d > 0) highseat(x, 250 - (1 - d) * 900, 1.9, now, n); }); });
    },
    town({ now, p }) { const v = cam(p, now); S.market(v, now, { shift: 60, stalls: 0 }); lens(v, 1, () => { S.stall(236, 248, 1, 0); person('farmer', 176, 250, { nod: 0.3, h1: [22, -52], h2: [18, -46] }); const c = Math.floor(u1(now * 0.25) * 6); for (let n = 0; n < 6; n++) oval(n <= c ? 199 : 212 + (n % 3) * 3, n <= c ? 196 - n * 2.4 : 212 - (n % 2) * 2.4, 4.8, 2, n % 2 ? '#f0c25c' : '#d8a045'); person('child', 306, 252, { k: 0.66, face: -1, h1: [24, -66] }); person('woman2', 352, 246, { step: now * 4 }); person('oldman', 110, 246, { h1: [27, -52] }); limb([[136, 194], [140, 246]], '#8a5a34', 3); }); },
    /** 菩萨的光变大，坐上去；小的还在下面转 */
    seats({ now, p }) {
      const v = cam(p, now), q = p.on; vast(v, now);
      lens(v, 1, () => { [[-230, 'white', 1], [40, 'rose', 2], [310, 'manjushri', 0], [580, 'violet', 1], [850, 'green', 2]].forEach(([x, c, i], n) => { highseat(x, 246, 1.9, now, i); const u = ramp(q, n * 0.08, 0.6 + n * 0.08); bodhi(lerp(x - 60, x, u), lerp(196, -10, u), now, { c, r: lerp(9, 42, u), seat: u < 0.5 ? 1 : 0 }); }); for (let n = 0; n < 6; n++) { const c0 = [40, 310, 580][n % 3], t = now * 0.8 + n * 1.9; bodhi(c0 + Math.cos(t) * 155, 224 + Math.sin(t) * 22, now, { c: ['jagat', 'white', 'rose', 'green', 'violet', 'gold'][n], r: 6 }); } });
    },
    /** 椅子脚下的舍利弗 */
    foot({ now, p }) {
      const v = cam(p, now), r = p.reach, j = r > 0.6 ? Math.max(0, Math.sin(now * 4.2)) * 15 : 0; vast(v, now); 
      lens(v, 1, () => { highseat(-190, 246, 2.3, now, 1); highseat(176, 246, 2.3, now, 0); highseat(720, 246, 2.3, now, 2); S.sickbed(400, 250, 1, now, { up: 0.7, point: p.ask, nod: 0.02 }); [['mulian', -104], ['kashyapa', -62]].forEach(([w, x]) => person(w, x, 254, { nod: -0.3 })); person('shariputra', 58, 258 - j, { nod: lerp(-0.3, -0.42, r), lean: -0.04, step: j > 1 ? 0.6 : null, h1: r > 0.5 ? [16, -126] : undefined, h2: r > 0.5 ? [7, -122] : undefined, breath: Math.sin(now * 2) * 0.7 }); if (j > 1) oval(60, 260, 16 - j * 0.4, 2.6, 'rgba(90,50,40,.25)'); });
    },
    bow({ now, p }) {
      const v = cam(p, now), b = p.low; vast(v, now); steps(v);
      lens(v, 1, () => { glow(560, 60, 260, 0.75 * b, '255,226,150'); [[-30, 'rose'], [262, 'white'], [306, 'green']].forEach(([x, c]) => bodhi(x, lerp(196, 222, b), now, { c, r: 8 })); highseat(-250, 246, 2.3, now, 1); highseat(420, 240, 2.3, now, 0); [['purna', 10, 240], ['subhuti', 86, 240], ['kashyapa', 206, 240], ['mulian', 60, 258], ['shariputra', 154, 260]].forEach(([w, x, y], n) => { const q = ramp(b, n * 0.05, 0.75 + n * 0.05); person(w, x, y, { sit: ramp(q, 0, 0.5), seat: 15, lean: lerp(0, 1.12, ramp(q, 0.4, 1)), nod: 0.4 * ramp(q, 0.5, 1), h1: q > 0.55 ? [44, -14] : [18, -56], h2: q > 0.55 ? [40, -12] : [16, -54] }); }); });
    },
    /** 高高的椅子上：舍利弗 200，大迦叶 500。坐面在 y = 246 - 96 × 2 = 54 */
    high({ now, p }) {
      const v = cam(p, now), sw = Math.sin(now * 2.2) * (p.grip > 0.5 ? 0 : 1); vast(v, now);
      const on = (w, x, o) => person(w, x - 6, 74, { sit: 1, seat: 21, ...o });
      lens(v, 1, () => { [[-100, 0], [200, 2], [500, 1], [800, 0]].forEach(([x, n]) => highseat(x, 246, 2, now, n)); if (v.z < 1.2) { S.sickbed(350, 252, 0.95, now, { up: 0.8, point: 0.5 }); } on('subhuti', -100, { nod: 0.05 }); on('purna', 800, { face: -1, nod: 0.1 });
        const gr = p.grip > 0.5, rc = p.grip < -0.4, sad = p.sad; on('shariputra', 200, { lean: rc ? 0.5 : gr ? -0.08 : p.far > 0.5 ? 0.16 : 0.02, nod: gr ? 0.02 : p.far > 0.5 ? 0.3 : 0.05 + sw * 0.03, h1: rc ? [58, -50 + Math.sin(now * 3) * 2] : gr ? [8, -20 + Math.sin(now * 14) * 0.5] : [16, -30], h2: gr ? [-14, -20] : undefined, breath: Math.sin(now * (gr ? 3 : 1.2)) * 0.7 });
        on('kashyapa', 500, { face: -1, lean: 0.06 + 0.3 * sad, nod: 0.08 + 0.34 * sad + 0.04 * Math.sin(now * 2.6) * sad, h1: sad > 0.7 ? [21, -56 + Math.sin(now * 2.6)] : [15, -32], h2: sad > 0.7 ? [17, -53] : undefined, breath: Math.sin(now * (1 + sad * 2)) }); });
    },
    /** 坐定以后：左边高座上是舍利弗，右边病床上的人开口 */
    tell({ now, p }) {
      const v = cam(p, now); vast(v, now); steps(v);
      lens(v, 1, () => { [[-190, 0], [110, 2], [560, 1]].forEach(([x, n]) => highseat(x, 246, 1.5, now, n)); person('shariputra', 104, 118, { sit: 1, seat: 21, lean: 0.12, nod: 0.24, h1: [16, -30], breath: Math.sin(now * 1.2) * 0.7 }); person('kashyapa', -196, 118, { sit: 1, seat: 21, nod: 0.1 }); S.sickbed(300, 250, 1, now, { up: 0.8, point: 0.7 + 0.2 * Math.sin(now * 1.4), nod: -0.05 }); bodhi(206, 196, now, { c: 'manjushri', r: 12 }); });
    },
    /** 指尖上的芥子：镜头钻进去，里面是整座须弥山 */
seed({ s, now, p }) {
      const v = cam(p, now), q = ramp(s, 2.6, 5.8); vast(v, now); steps(v);
      lens(v, 1, () => S.sickbed(270, 230, 1, now, { up: 0.8, nod: 0.02, h1: [40, -58] }));
      const px = 200 + (lerp(253, 178, q) - v.cx) * v.z, py = 138 + (lerp(130, 128, q) - v.cy) * v.z, r = lerp(4, 60, q) * v.z; glow(px, py, r * 1.6 + 24, 0.7); g.save(); g.beginPath(); g.ellipse(px, py, r, r * 1.02, 0, 0, TAU); g.clip(); oval(px, py, r + 2, r + 2, '#d9b04a'); if (q > 0.05) { g.save(); g.globalAlpha = cl(q * 2); const sk = g.createLinearGradient(0, py - r, 0, py + r); sk.addColorStop(0, '#5aa3c4'); sk.addColorStop(1, '#f2e6bf'); g.fillStyle = sk; g.fillRect(px - r, py - r, r * 2, r * 2); g.translate(px, py + r * 0.16); g.scale(r / 150, r / 150); g.translate(-200, -160); box(0, 236, 400, 90, '#4fa3b2'); meru(now); g.restore(); } g.restore(); g.beginPath(); g.arc(px, py, r, 0, TAU); g.strokeStyle = '#a87a2a'; g.lineWidth = lerp(1.5, 5, q); g.stroke();
    },
    /** 山上：天神照样弹琴散步 */
    mount({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [330, 30, 16], hills: null });
      lens(v, 1, () => { box(-1600, 262, 3600, 600, '#4fa3b2'); poly([[-120, 280], [-20, 226], [440, 226], [540, 280]], '#c9a86a'); poly([[-20, 226], [440, 226], [440, 234], [-20, 234]], '#fdf3de'); S.mansion(110, 226, 0.7, { floors: 2 }); S.blossom(330, 228, 0.9, now); person('nymph', 206, 242, { sit: 1, seat: 12, h1: [27, -36 - Math.sin(now * 5) * 5], h2: [22, -30 + Math.sin(now * 5) * 4] }); S.harp(226, 232, 0.8); const w = u1(now * 0.05) * 2, x = w < 1 ? lerp(244, 330, w) : lerp(330, 244, w - 1); person('shakra', x, 246, { face: w < 1 ? 1 : -1, step: now * 3.4 }); person('nymph3', x + (w < 1 ? -30 : 30), 244, { k: 0.95, face: w < 1 ? 1 : -1, step: now * 3.4 + 1 }); for (let n = 0; n < 4; n++) { const u = u1(now * 0.3 + n / 4); oval(236 + Math.sin(u * 6 + n) * 8, 196 - u * 50, 2.4, 2.4, `rgba(255,244,190,${1 - u})`); } });
    },
    /** 一条手臂，四海的水流进一个毛孔；里面鱼照样游 */
    pore({ now, p }) {
      const v = cam(p, now); S.sky('pale', v, now, { hills: null });
      lens(v, 1, () => { shape('#a8714a', () => { g.moveTo(-900, 170); g.quadraticCurveTo(0, 150, 200, 164); g.quadraticCurveTo(420, 178, 1400, 150); g.lineTo(1400, 700); g.lineTo(-900, 700); }); for (let n = 0; n < 12; n++) { const x = -120 + n * 58; if (Math.abs(x - 200) > 40) curve('#6a4028', 1.8, () => { g.moveTo(x, 176); g.quadraticCurveTo(x + 5, 160, x + 13, 152); }); }
        for (const f of [-1, 1]) for (let q = 0; q < 2; q++) shape(q ? '#7cc4d0' : '#4fa3b2', () => { const o = q * 7; g.moveTo(200 + f * 900, 90 + o); for (let n = 0; n <= 20; n++) { const u = n / 20; g.lineTo(200 + f * (900 - u * 890), 90 + o + u * u * 60 + Math.sin(now * 3 * -f + u * 22) * 5 * (1 - u)); } g.lineTo(200 + f * 3, 168); for (let n = 20; n >= 0; n--) { const u = n / 20; g.lineTo(200 + f * (900 - u * 890), 140 + u * u * 26 - (1 - u) * 6 + Math.sin(now * 3 * -f + u * 22 + 1) * 4 * (1 - u)); } });
        oval(200, 168, 8, 3.4, '#5a3222'); shape('#3f8fa4', () => { g.moveTo(196, 168); g.quadraticCurveTo(190, 186, 110, 200); g.bezierCurveTo(60, 214, 60, 276, 110, 284); g.lineTo(290, 284); g.bezierCurveTo(340, 276, 340, 214, 290, 200); g.quadraticCurveTo(210, 186, 204, 168); }); for (let n = 0; n < 5; n++) { const x = 100 + u1(now * 0.06 + n / 5) * 200, y = 218 + (n % 3) * 17 + Math.sin(now * 2 + n) * 3; oval(x, y, 9, 4.6, ['#f0b03c', '#e8736a', '#fdf3de'][n % 3]); poly([[x - 8, y], [x - 15, y - 5], [x - 15, y + 5]], ['#f0b03c', '#e8736a', '#fdf3de'][n % 3]); oval(x + 5, y - 1, 1, 1, '#3a2a2a'); } put(156, 270, 1, () => { oval(0, -5, 17, 9, '#6f8a50'); oval(0, -7, 12, 5.4, '#8aa866'); oval(20, -2, 6, 4, '#a3b878'); limb([[-10, 1], [-15, 4]], '#a3b878', 4); limb([[9, 1], [13, 4]], '#a3b878', 4); }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.25 + n / 5); oval(180 + Math.sin(n + u * 7) * 5, 262 - u * 40, 1.6 + u, 1.6 + u, `rgba(240,252,255,${0.8 * (1 - u)})`); } limb([[262, 284], [258, 266 + Math.sin(now) * 2], [264, 252]], '#4f9a62', 3); });
    },
    /** 掌上转的世界，抛出去又回来 */
    wheel({ s, now, p }) {
      const v = cam(p, now), f = ramp(s, 3, 4.6), b = ramp(s, 5.6, 7.4), q = f * (1 - b), x = lerp(200, 430, q), y = lerp(176, -40, q) - Math.sin(f * Math.PI) * 10, k = lerp(1, 0.12, q); S.sky('night', v, now, { hills: null });
      lens(v, 1, () => { const sk = '#a8714a'; for (const q of [[[176, 300], [104, 256], [78, 184]], [[180, 300], [138, 250], [122, 200]], [[230, 300], [268, 250], [282, 200]], [[232, 310], [300, 264], [326, 186]]]) limb(q, sk, 21); shape(sk, () => { g.moveTo(152, 420); g.quadraticCurveTo(150, 330, 128, 262); g.lineTo(276, 262); g.quadraticCurveTo(256, 330, 252, 420); }); curve('#8f5c3c', 2.4, () => { g.moveTo(152, 286); g.quadraticCurveTo(200, 306, 250, 280); }); poly([[136, 350], [268, 350], [276, 460], [128, 460]], '#fbf7ee');
        const spin = now * 1.5; put(x, y, k, () => { glow(0, 0, 130, 0.5); oval(0, 26, 96, 26, '#6a4a3a'); oval(0, 14, 104, 28, '#3f8fa4'); oval(0, 9, 86, 22, '#8fb874'); for (let n = 0; n < 9; n++) { const t = spin + (n / 9) * TAU, dx = Math.cos(t) * 64, dy = 9 + Math.sin(t) * 14, kk = 0.36 + 0.1 * Math.sin(t); if (n % 3 === 0) S.hut(dx, dy, kk, 1); else if (n % 3 === 1) S.tree(dx, dy, kk, '#4f8f5a', '#3a7348'); else S.mini(dx, dy, 0.6 + kk * 0.5, n); } person('woman', 0, 16, { k: 0.5, h1: [24, -52], h2: [19, -50] }); bowl(11, -8, 0.36, 1); }); });
    },
    /** 左边：七个太阳，他从孩子变成老人；右边：树长大又枯了七回，他没有变 */
    time({ s, now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { hills: ['#a0688c', '#8a6a80'], y: 210 });
      lens(v, 1, () => { flat(228, '#8a8a66'); const u = cl(s / 5.2), d = Math.min(6, Math.floor(u * 7)); for (let n = 0; n < 7; n++) { const t = Math.PI * (0.1 + 0.8 * (n / 6)), x = 80 - Math.cos(t) * 92, y = 118 - Math.sin(t) * 62; oval(x, y, 8, 8, n <= d ? '#ffe7a0' : 'rgba(255,231,160,.25)'); if (n === d) glow(x, y, 36, 0.8); } const w = u < 0.3 ? 'child' : u < 0.68 ? 'man' : 'oldman'; person(w, 80, 240, { k: w === 'child' ? 0.68 : 1, h1: w === 'oldman' ? [25, -50] : undefined, nod: w === 'oldman' ? 0.2 : 0 }); if (w === 'oldman') limb([[105, 190], [108, 240]], '#8a5a34', 3);
        const c = u1(now * 0.36), h = Math.sin(Math.PI * cl(c * 1.1)); limb([[330, 234], [330, 234 - 12 * h]], '#6d4a3c', 6 * h + 1); if (h > 0.04) S.tree(336, 236, 1.5 * h, c > 0.6 ? '#c98a4e' : '#5d9a68', c > 0.6 ? '#a86a36' : '#457a52'); person('monk', 280, 240, { sit: 1, seat: 11, legs: 'cross', h1: [14, -14], h2: [11, -13], breath: Math.sin(now) * 0.6 }); for (let n = 0; n < 5; n++) { const q = u1(now * 0.6 + n / 5); if (c > 0.55) oval(320 + n * 9, 150 + q * 80, 3.6, 2, `rgba(217,140,70,${1 - q})`); } });
    },
    /** 八方的风被一团光吸进去，草木不动 */
    wind({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [60, 28, 15] });
      lens(v, 1, () => { for (let q = 0; q < 10; q++) { const u = u1(now * 0.42 + q / 10), t = q * 2.4, r0 = 210 * (1 - u) + 14, x = 214 + Math.cos(t + u * 2.6) * r0 * 1.15, y = 146 + Math.sin(t + u * 2.6) * r0 * 0.5; curve(`rgba(255,255,255,${0.9 * Math.sin(Math.PI * u)})`, 2.6, () => { for (let n = 0; n < 9; n++) { const uu = u - n * 0.022, rr = 210 * (1 - uu) + 14, a = t + uu * 2.6; const X = 214 + Math.cos(a) * rr * 1.15, Y = 146 + Math.sin(a) * rr * 0.5; n ? g.lineTo(X, Y) : g.moveTo(X, Y); } }); } bodhi(214, 146, now, { c: 'jagat', r: 19 }); S.tree(66, 238, 1, '#5d9a62', '#4a8252'); S.tree(366, 238, 1.1, '#5d9a62', '#4a8252'); for (let n = 0; n < 11; n++) S.lotus(106 + n * 21, 250 + (n % 2) * 8, 0.4, n % 2 ? '#f3b84a' : '#f09aac'); });
    },
    /** 针尖上一片枣叶，叶子上是一个世界 */
    needle({ now, p }) {
      const v = cam(p, now), y = Math.sin(now * 1.2) * 3; S.wild(v, now, { time: 'dawn' });
      lens(v, 1, () => { person('warrior', 160, 244, { k: 1.1, h1: [30, -88 + y], h2: [-14, -48], nod: -0.14 }); limb([[193, 147 + y * 1.1], [204, 106 + y]], '#eef2f4', 2.4); put(206, 100 + y, 1, () => { shape('#5d9a52', () => { g.moveTo(-34, 6); g.quadraticCurveTo(-6, -14, 36, 0); g.quadraticCurveTo(4, 16, -34, 6); }); limb([[-32, 6], [34, 0]], '#8fc07a', 1.6); glow(2, -16, 46, 0.6); oval(2, -4, 26, 6, '#4fa3b2'); oval(2, -6, 21, 4.6, '#8fb874'); S.hut(-8, -7, 0.24, 1); S.tree(9, -6, 0.22, '#4f8f5a', '#3a7348'); S.mini(1, -5, 0.34, 1); S.mini(17, -6, 0.3, 4); }, Math.sin(now * 1.2) * 0.05); });
    },
    /** 彩布摆在他面前，他看不见 */
    blind({ now, p }) {
      const v = cam(p, now); S.market(v, now, { shift: 20, stalls: 0 });
      lens(v, 1, () => { person('oldman', 142, 240, { sit: 1, seat: 16, nod: 0.12, h1: [27, -30], h2: undefined }); box(118, 226, 40, 14, '#8a5a34', 3); limb([[169, 214], [180, 240]], '#8a5a34', 3); oval(158, 153, 4, 3, '#a56d47'); limb([[140, 154], [161, 151]], '#fdf6e6', 5.4); person('merchant', 296, 242, { face: -1, h1: [36, -70], h2: [30, -72] }); const w = Math.sin(now * 1.6) * 3; ['#c94a68', '#f0b03c', '#3a979c', '#7a5aa0'].forEach((c, n) => shape(c, () => { const x = 200 + n * 15; g.moveTo(x, 170); g.lineTo(x + 15, 170); g.quadraticCurveTo(x + 17 + w, 200, x + 15 + w, 224); g.lineTo(x + w, 224); g.quadraticCurveTo(x + 2 + w, 200, x, 170); })); limb([[198, 170], [264, 170]], '#8a5a34', 3); });
    },
    /** 浇水：别的都发芽了，中间那颗没有 */
    burnt({ s, now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day', sun: [330, 28, 15] });
      lens(v, 1, () => { box(90, 236, 250, 40, '#7b5238'); for (let n = 0; n < 5; n++) { const x = 116 + n * 50, h = ramp(s, 0.8 + n * 0.3, 5) * 26; oval(x, 238, 19, 5.4, '#65412c'); if (n !== 2) { limb([[x, 237], [x + Math.sin(now + n) * 1.4, 237 - h]], '#4f9a4f', 3); if (h > 6) { oval(x + 7, 238 - h, 8 * h / 26, 3.6 * h / 26, '#6cb65f', -0.5); oval(x - 7, 240 - h, 8 * h / 26, 3.6 * h / 26, '#6cb65f', 0.5); } } else { oval(x, 234, 6, 4, '#2a1c1a'); limb([[x - 2, 232], [x + 3, 236]], '#5a4a42', 1); } } person('farmer', 150, 234, { k: 0.95, lean: 0.2, nod: 0.24, h1: [36, -50], h2: [28, -46] }); put(196, 190, 0.9, () => { poly([[-13, -12], [10, -12], [14, 0], [6, 12], [-9, 12], [-16, 0]], '#c2713f'); limb([[-13, -12], [10, -12]], '#f0b451', 2.4); }, 0.7); for (let n = 0; n < 9; n++) { const u = u1(now * 0.9 + n / 9); oval(208 + u * 10 + (n % 3) * 2, 196 + u * u * 36, 1.7, 2.6, 'rgba(190,230,245,.95)'); } });
    },
    /** 魔王和赖着不走的乞丐，身体里都有一点光 */
    mask({ now, p }) {
      const v = cam(p, now); S.manor(v, now, { time: 'dusk', open: 1 });
      lens(v, 1, () => { fade(1, () => person('mara', 116, 242, { h1: [28, -74], h2: [-18, -46] })); if (p.a > 0.02) { glow(118, 164, 60, 0.8 * p.a, '255,214,120'); bodhi(118, 168, now, { c: 'gold', r: 8, a: p.a }); } person('merchant', 356, 242, { face: -1, lean: -0.08, h1: [26, -48] }); const t = Math.sin(now * 3) * 3; person('poorman', 290, 244, { lean: 0.2, h1: [34 + t, -52], h2: [28, -44] }); limb([[326 + t, 192], [342, 200]], '#c98a4a', 7); S.cloth(256, 246, 0.8); bowl(228, 246, 0.8, 1); if (p.b > 0.02) { glow(292, 172, 60, 0.8 * p.b, '184,232,196'); bodhi(292, 176, now, { c: 'green', r: 8, a: p.b }); } });
    },
    /** 大象踢一脚，驴子躲得远远的 */
    donkey({ now, p }) {
      const v = cam(p, now), c = u1(now * 0.32), k = Math.sin(Math.PI * cl((c - 0.3) / 0.3)), h = Math.sin(Math.PI * cl((c - 0.42) / 0.3)); S.wild(v, now, { time: 'day', sun: [330, 28, 15] });
      lens(v, 1, () => { S.tusker(128, 246, 1.75, '#8a8a9a', -1); limb([[168, 206], [168 + k * 26, 236 - k * 12]], '#8a8a9a', 15); if (k > 0.3) for (let n = 0; n < 6; n++) oval(196 + n * 8, 242 - RN[n] * 16, 4 + RN[n + 5] * 4, 3 + RN[n + 5] * 3, `rgba(220,200,160,${0.7 * k})`); put(262 + h * 22, 246 - h * 16, 0.62, () => { S.steed(0, 0, 1, now, '#a39a92', '#857c76'); limb([[33, -84], [25, -108]], '#a39a92', 6); limb([[39, -84], [37, -110]], '#a39a92', 6); }, -h * 0.12); });
    },
    /** 大屋子安静下来，花瓣从看不见的地方飘下来 */
    scent({ now, p }) {
      const v = cam(p, now); vast(v, now); steps(v);
      lens(v, 1, () => { [-90, 480].forEach((x, n) => highseat(x, 246, 1.9, now, n)); S.sickbed(300, 250, 1, now, { up: 0.6, nod: -0.05 }); glow(170, -10, 120, 0.4 + 0.1 * Math.sin(now), '255,200,210'); for (let n = 0; n < 9; n++) { const u = u1(now * 0.06 + n / 9); put(120 + RN[n + 5] * 130 + Math.sin(now * 0.9 + n * 2) * 18, -60 + u * 300, 1.2, () => { oval(0, 0, 6, 3, '#f7b7c0'); oval(2, 0, 3, 1.6, '#fde6ea'); }, now * 0.8 + n); } });
    },
  };
  for (const k of ['hall', 'after', 'count']) own[k] = hall;
  return own;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
