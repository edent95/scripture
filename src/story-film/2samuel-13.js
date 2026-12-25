// 《撒母耳记下》第 13 章，「讲成故事」的写法：他玛、那扇关上的门、撕开的彩衣；王生气却没有下令，押沙龙不说话；两年后的酒席；逃到基述。
// 受害那一段只画关着的门。王宫布景在 david-stage.js，人物长相在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { lerp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { DAVID_FOLK, HALL, ROOF, davidStage } from './david-stage.js';
import { RN, chain } from './people.js';

const F = FOLK, robe = (b, c, sh, sash, more = {}) => ({ ...F[b], cloth: c, top: c, shade: sh, sash, ...more });
const CREW = {
  absalom: { ...F.absalom, crown: 0 }, // 不戴冠：和大卫同框时只有一个王
  jonadab: robe('man', '#6a5a8f', '#50436f', '#d9b060', { hair: '#3a2a22', beard: '#3a2a22', edge: '#f4cf7d' }),
  prince1: robe('brother', '#8a5a6a', '#6a424f', '#f0b451', { edge: '#f4cf7d' }), prince2: robe('brother2', '#4f7f98', '#3a6078', '#f0b451', { edge: '#f4cf7d' }), prince3: robe('benjamin', '#c98a4a', '#a06a34', '#5a3f6a', { edge: '#f4cf7d' }), prince4: robe('brother', '#7a8a4a', '#5c6a36', '#d8c79a', { hair: '#4a3024', beard: '#4a3024', edge: '#f4cf7d' }),
  absman: robe('servant', '#a8794a', '#835c36', '#5a2f2a', { beard: '#1d1518' }), absman2: robe('servant', '#8a8f7a', '#6a6f5c', '#5a2f2a'),
};
const mod = (x) => ((x % 1) + 1) % 1, moving = (q) => q > 0.015 && q < 0.985;
/** 跪下去，脸伏在地上；和抬起身跪着 */
const BOW = { sit: 1, seat: 9, legs: 'cross', lean: 1.12, nod: 0.45, h1: [54, -3], h2: [48, -3] }, KNEEL = { sit: 1, seat: 9, legs: 'cross', lean: 0.12 };
const mix = (A, B, q) => ({ ...B, lean: lerp(A.lean ?? 0, B.lean ?? 0, q), nod: lerp(A.nod ?? 0, B.nod ?? 0, q), seat: lerp(A.seat ?? 9, B.seat ?? 9, q), h1: q > 0.5 ? B.h1 : A.h1, h2: q > 0.5 ? B.h2 : A.h2 });

/** 这一章自己的零件：押沙龙的长发、他玛的彩衣（撕开的、撒了灰的）、躺着的人、骑骡子的人、街和房子 */
const parts = (S, D) => {
  const { person, poly, limb, box, oval, glow, put, lens, sky, flat, donkey, jar, house } = S;
  /** 照 person 的算法找到肩和头在哪 */
  const bones = ({ sit = 0, seat = 14, lean = 0, nod = 0, step = null } = {}) => { const bob = step === null ? 0 : Math.abs(Math.cos(step)) * 1.6, hip = [lerp(0, -4, sit), lerp(-47, -seat, sit) - bob], sh = [hip[0] + Math.sin(lean) * 35, hip[1] - Math.cos(lean) * 35], n = lean * 0.55 + nod; return { hip, sh, hd: [sh[0] + Math.sin(n) * 15, sh[1] - Math.cos(n) * 15] }; };
  /** 押沙龙：头发又密又长；cut 0 长到腰，1 刚剪过 */
  const absalom = (x, y, o = {}, len = 40) => {
    person('absalom', x, y, o); const { sh, hd } = bones(o), H = '#3a1f18', H2 = '#5c3426';
    put(x, y, o.k ?? 1, () => {
      if ((o.lean ?? 0) > 0.8) { const y1 = -1, [a, b] = hd; poly([[a - 13, b - 6], [a - 4, b - 12], [a + 7, b - 4], [a + 22, y1], [a - 20, y1], [a - 15, b + 4]], H); for (const u of [-12, -3, 7]) limb([[a + u * 0.5 - 2, b - 3], [a + u + 1, y1 - 1]], H2, 1.6); return; }
      const [a, b] = hd, w = Math.sin((o.step ?? 0) * 1) * 2, e = sh[1] + len; poly([[a - 12, b - 5], [a - 5, b - 4], [a - 5, b + 9], [sh[0] - 5, sh[1] + 8], [sh[0] - 7 + w, e], [sh[0] - 12 + w, e + 4], [sh[0] - 18 + w, e - 2], [sh[0] - 17, sh[1] + 8]], H); for (const u of [0, 1]) limb([[a - 9 + u * 3, b], [sh[0] - 14 + u * 5, sh[1] + 10], [sh[0] - 14 + u * 4 + w, e - 4]], H2, 1.5);
    }, 0, o.face ?? 1);
  };
  /** 他玛的彩衣：下摆几道颜色。torn 撕开多少，ash 头上的灰 */
  const tamar = (x, y, o = {}, { torn = 0, ash = 0 } = {}) => {
    person('tamar', x, y, o); const { hip, sh, hd } = bones(o), st = o.step ?? null;
    put(x, y, o.k ?? 1, () => {
      if (!(o.sit > 0.5)) { const w = st === null ? 0 : Math.sin(st) * 13, lo = Math.min(4 + w, -4 - w) - 5, hi = Math.max(4 + w, -4 - w) + 7, X = (u, v) => [lerp(lerp(-10, lo, u), lerp(10, hi, u), v), lerp(hip[1], -6, u)];
        for (const [u, c, t] of [[0.5, '#c2506a', 3.6], [0.62, '#4f8fae', 3], [0.74, '#f7ecd0', 2.4], [0.87, '#7a4f8f', 3.4]]) limb([X(u, 0.03), X(u, 0.97)], c, t);
        if (torn > 0.05) { poly([X(0.16, 0.6), X(0.36, 0.5), X(0.5, 0.58), X(0.72, 0.4), X(0.84, 0.5), X(1, 0.32), X(1, 0.78), X(0.8, 0.7), X(0.62, 0.84), X(0.44, 0.7), X(0.32, 0.76)], '#efe6d4'); for (const [v, c] of [[0.4, '#c2506a'], [0.76, '#d9a24a']]) limb([X(0.94, v), [X(1, v)[0] + 2, 0]], c, 3); } }
      if (torn > 0.05) { const m = (u, w) => [lerp(sh[0], hip[0], u) + w, lerp(sh[1], hip[1], u)]; const o1 = (u, a, b) => m(u, a + b * torn); poly([m(-0.04, 3), o1(-0.02, 4, 7), o1(0.16, 1, 5), o1(0.26, 1, 10), o1(0.42, -2, 6), o1(0.52, -3, 9), o1(0.7, -5, 4), m(0.94, -8), o1(0.66, -5, -4), o1(0.54, -3, -2), o1(0.4, -2, -5), o1(0.24, 1, -2), o1(0.12, 1, -5)], '#efe6d4'); poly([m(0.18, 9), m(0.5, 10), m(0.62, 16), m(0.34, 14)], '#a13f56'); }
      if (ash > 0.05) for (let n = 0; n < 13; n++) { const [a, b] = n < 9 ? [hd[0] - 10 + RN[n] * 17, hd[1] - 13 + RN[n + 9] * 8] : [sh[0] - 9 + RN[n] * 15, sh[1] + RN[n + 9] * 6]; oval(a, b, (1.6 + RN[n + 20] * 1.8) * ash, 1.5 * ash, n % 2 ? '#8d8a88' : '#b5b1ac'); }
    }, 0, o.face ?? 1);
  };
  /** 躺着的人，头朝右。up 1 脸朝上，0 脸朝下。(x, y) 是脚跟、身子中线 */
  const lying = (who, x, y, k, up, o = {}) => put(x, y, k, () => person(who, 0, 0, { ...o, face: up ? -1 : 1 }), Math.PI / 2);
  /** 骑骡子。(x, y) 是蹄子 */
  const ride = (who, x, y, k, now, { face = 1, go = 1, c = '#8a7264', hair = 40, lean = 0.14 } = {}) => put(x, y - (go ? Math.abs(Math.sin(now * 5)) * 2 * k : 0), k, () => { donkey(0, 0, 1.45, now * 1.5, { go, c }); limb([[-14, -60], [10, -60]], '#8c3a34', 6); const o = { sit: 1, seat: 30, lean, h1: [30, -44], h2: [28, -42], k: 0.94 }; if (who === 'absalom') absalom(-6, -34, o, hair); else person(who, -6, -34, o); limb([[24, -74], [44, -70]], '#5a3a2a', 1.6); }, 0, face);
  /** 一户人家的正面：木门在 x = 176–244，门槛 y = 236。open 门开多少 */
  const facade = (v, now, { time = 'day', open = 0, c = '#d9c094', d = '#bfa67c', wood = '#8f5634', lit = 0, side = 0 } = {}) => {
    const t = D.tone(time); sky(time, v, now, { sun: time === 'day' ? [80, 40, 15] : [340, 118, 17], hills: time === 'day' ? ['#a9b596', '#8c9f78'] : ['#7f4d68', '#64405f'] }); lens(v, 0.6, () => D.town(v, 224, { time }));
    lens(v, 1, () => {
      box(50, 44, 330, 194, t(c)); for (let r = 0; r < 7; r++) for (let n = 0; n < 5; n++) if (RN[r * 7 + n + 60] > 0.5) box(56 + n * 64 + (r % 2) * 22, 60 + r * 25, 40, 7, t(d), 2); box(42, 36, 346, 11, t(d), 1); for (const x of [92, 300]) { box(x, 84, 30, 36, t('#5a4334'), 2); for (const q of [8, 15, 22]) limb([[x + q, 85], [x + q, 119]], t(wood), 2); if (lit) { box(x, 84, 30, 36, '#ffcf82', 2); glow(x + 15, 102, 50, 0.4 * lit); } }
      box(166, 98, 88, 140, t('#6d3f27'), 2); box(176, 108, 68, 130, lit ? '#f4c27a' : t('#3d2a26')); const w = 68 * (1 - open * 0.82); box(176, 108, w, 130, t(wood)); for (let q = 1; q < 5; q++) limb([[176 + (w * q) / 5, 110], [176 + (w * q) / 5, 236]], t('#6d3f27'), 1.6); for (const q of [126, 170, 214]) box(176, q, w, 5, t('#a8843f')); if (open < 0.1) oval(234, 180, 3.4, 3.4, t('#f0b451'));
      box(-1600, 236, 3600, 1100, t('#c8ac7c')); box(150, 234, 120, 7, t(d), 1); poly([[166, 241], [254, 241], [340, 420], [80, 420]], t('#dcc594')); for (let n = 0; n < 22; n++) box(-300 + RN[n] * 1100, 252 + RN[n + 30] * 60, 12, 2, t('#ab8f62'), 1);
      if (side === 1) { box(300, 214, 46, 24, t('#a98d63'), 6); oval(323, 214, 23, 7, t('#8c7658')); oval(323, 214, 15, 4, '#3a2a2a'); poly([[270, 246], [282, 236], [298, 232], [314, 238], [326, 246]], '#9d9994'); oval(298, 240, 14, 4, '#b8b4ae'); } // 墙角的灶，和倒出来的一堆灰
      if (side === 2) { S.tree(20, 240, 1.35, '#6f8a56', '#587045'); jar(280, 242, 1); jar(306, 244, 0.8, '#a85f3a'); }
    });
  };
  /** 街：两边是房子 */
  const street = (v, now, time = 'day') => { const t = D.tone(time); sky(time, v, now, { sun: time === 'day' ? [300, 40, 15] : [320, 120, 17], hills: time === 'day' ? ['#a9b596', '#8c9f78'] : ['#7f4d68', '#64405f'] }); lens(v, 0.6, () => D.town(v, 212, { time })); lens(v, 1, () => { flat(214, t('#c8ac7c')); for (let n = -5; n < 12; n++) house(n * 118 + 10, 232 - (((n % 2) + 2) % 2) * 5, 1.75 + RN[n + 50] * 0.35, 0, t(['#d9c094', '#d0b487', '#e0caa0'][((n % 3) + 3) % 3]), t('#b99b70')); poly([[-1600, 236], [2000, 236], [2000, 1200], [-1600, 1200]], t('#d6bb88')); for (let n = 0; n < 34; n++) box(-500 + RN[n] * 1500, 246 + RN[n + 30] * 60, 14, 2, t('#b3976a'), 1); }); };
  /** 平的草坡 */
  const plain = (v, now, time, y = 214, c = '#b9a468', sun) => { sky(time, v, now, { sun: sun ?? { day: [320, 42, 16], dawn: [330, 128, 17], dusk: [80, 124, 19], noon: [300, 34, 16], night: [320, 30, 11] }[time], hills: { day: ['#a9b596', '#8c9f78'], noon: ['#b7ac86', '#9d9468'], dawn: ['#a8909a', '#8c7f7c'], dusk: ['#7f4d68', '#64405f'], night: ['#28305a', '#20274b'] }[time] }); lens(v, 1, () => { flat(y, D.tone(time)(c)); }); };
  return { absalom, tamar, lying, ride, facade, street, plain };
};
const ROOMA = { cx: 210, cy: 150, z: 1.1, jon: 0, talk: 0, close: 0, king: 0, bend: 0, hand: 0 }, OUTER = { cx: 200, cy: 160, z: 1.1, serve: 0, out: 0, go: 0, inn: 0 }, DOOR = { cx: 200, cy: 150, z: 1, bar: 0, man: 0, lamp: 1 };
const HALLP = { cx: 220, cy: 150, z: 1.1, up: 0, turn: 0 }, ASK = { cx: 220, cy: 150, z: 1.1, come: 0, up: 0, urge: 0, leave: 0 }, FEAST = { cx: 210, cy: 150, z: 1.1, cup: 0, hand: 0, roll: 0 };
const START = {
  room: ROOMA, roomWin: { ...ROOMA, cx: 150, z: 1.5 }, roomTalk: ROOMA, sick: ROOMA, sickMem: { ...ROOMA, king: 1, bend: 1, cx: 280, z: 1.6 },
  court: { cx: 230, cy: 160, z: 1.2, go: 0 }, sent: { cx: 200, cy: 160, z: 1.3, go: 0 },
  outer: OUTER, outerEmpty: { ...OUTER, cx: 230, cy: 180, z: 1.6 }, door: DOOR, doorLate: { ...DOOR, z: 1.4, lamp: 0.5 }, bolt: { ...DOOR, cx: 200, cy: 160, z: 1.9, lamp: 0.6 },
  out: { cx: 210, cy: 150, z: 1.1, bend: 0, ash: 0, torn: 0 }, tornMem: { cx: 250, cy: 160, z: 2, bend: 0, ash: 1, torn: 1 }, street: { cx: 100, cy: 160, z: 1.2, go: 0 }, crowd: { cx: 160, cy: 150, z: 1, go: 0 },
  brother: { cx: 180, cy: 160, z: 1.2, come: 0, near: 0 }, alone: { cx: 200, cy: 150, z: 1.4 },
  hall: HALLP, hallStill: { ...HALLP, cx: 260, z: 1.5 }, pass: { cx: 180, cy: 150, z: 1.1, go: 0 },
  years: { cx: 200, cy: 140, z: 1 }, shear: { cx: 200, cy: 160, z: 1 }, ask: ASK,
  aside: { cx: 180, cy: 160, z: 1.2, near: 0 }, feast: FEAST, feastEnd: { ...FEAST, cx: 220, cy: 180, z: 1.6 },
  flee: { cx: 180, cy: 150, z: 1 }, grief: { cx: 230, cy: 150, z: 1.1, down: 0, jon: 0 }, griefLate: { cx: 230, cy: 160, z: 1.3, down: 1, jon: 0 },
  watch: { cx: 180, cy: 140, z: 1.1, near: 0 }, weep: { cx: 200, cy: 150, z: 1, king: 0 },
  north: { cx: 200, cy: 150, z: 1.1 }, geshur: { cx: 200, cy: 150, z: 1.1 }, roof: { cx: 200, cy: 150, z: 1.1, stand: 0, joab: 0 },
};
export const BEATS = chain(START, [
  ['暗嫩坐在床沿', 'room', 7, { cx: 236, cy: 156, z: 1.45 }],
  ['窗外走过一个女孩子', 'court', 8, { go: 0.6, cx: 214, cy: 164, z: 1.35 }],
  ['她穿着一件彩色的长袍', 'court', 6, { go: 0.8, cx: 156, cy: 186, z: 2.2 }],
  ['暗嫩看着她走过去', 'roomWin', 6, { cx: 140, cy: 146, z: 2 }],
  ['有一个朋友叫约拿达', 'roomTalk', 6, { jon: 1, cx: 200, cy: 152, z: 1.15 }],
  ['约拿达凑近了一点', 'roomTalk', 7, { close: 1, talk: 1, cx: 214, cy: 160, z: 2.3 }],
  ['暗嫩就躺下了', 'sick', 7, { king: 1, bend: 0.4, cx: 240, cy: 154, z: 1.2 }],
  ['在我眼前做两块饼', 'sick', 6, { bend: 1, hand: 1, cx: 292, cy: 170, z: 2 }],
  ['大卫派人去告诉他玛', 'sent', 7, { cx: 204, cy: 166, z: 1.5 }],
  ['是父亲叫她去的', 'sent', 5, { go: 1, cx: 250, cy: 160, z: 1.3 }],
  ['他玛拿了面团', 'outer', 7, { cx: 158, cy: 184, z: 1.9 }],
  ['饼熟了，冒着热气', 'outer', 7, { serve: 1, cx: 224, cy: 176, z: 1.7 }],
  ['叫所有的人都离开我出去', 'outer', 7, { out: 1, cx: 170, cy: 152, z: 1 }],
  ['把吃的拿到内室来', 'outer', 6, { go: 1, cx: 270, cy: 160, z: 1.4 }],
  ['他玛端起来，走了进去', 'outer', 7, { inn: 1, cx: 300, cy: 164, z: 1.7 }],
  ['他抓住了她', 'door', 5, { cx: 200, cy: 146, z: 1.05 }],
  ['因为在以色列不该这样做', 'door', 7, { cx: 200, cy: 156, z: 1.45 }],
  ['他比她有力气', 'door', 6, { lamp: 0.35, cx: 226, cy: 160, z: 1.15 }],
  ['外屋的锅还在原处', 'outerEmpty', 7, { cx: 132, cy: 214, z: 2.4 }],
  ['他叫来仆人', 'doorLate', 7, { man: 1, cx: 226, cy: 156, z: 1.3 }],
  ['门闩落下来', 'bolt', 5, { bar: 1, cx: 206, cy: 162, z: 2.5 }],
  ['他玛站在门外', 'out', 7, { cx: 214, cy: 150, z: 1.05 }],
  ['抓起一把灰', 'out', 6, { bend: 1, ash: 1, cx: 260, cy: 186, z: 1.9 }],
  ['把它撕裂了', 'out', 6, { bend: 0, torn: 1, cx: 246, cy: 172, z: 2.3 }],
  ['一面走一面哭喊', 'street', 9, { go: 0.75, cx: 196, cy: 160, z: 1.35 }],
  ['织布的停了手', 'crowd', 8, { go: 0.7, cx: 206, cy: 150, z: 1.02 }],
  ['看见了那件撕开的衣服', 'brother', 7, { come: 1, cx: 186, cy: 160, z: 1.35 }],
  ['你先不要作声', 'brother', 7, { near: 1, cx: 196, cy: 160, z: 2.1 }],
  ['孤孤单单地住在', 'alone', 9, { cx: 176, cy: 154, z: 1.05 }],
  ['事情传到了王那里', 'hall', 7, { cx: 230, cy: 152, z: 1.15 }],
  ['臣仆们都低下头', 'hall', 6, { up: 1, cx: 262, cy: 150, z: 1.4 }],
  ['正是他自己', 'hall', 6, { turn: 1, cx: 304, cy: 140, z: 2.4 }],
  ['没有命令。', 'hallStill', 8, { cx: 200, cy: 146, z: 1 }],
  ['好话坏话一句也没有说', 'pass', 7, { go: 0.45, cx: 176, cy: 156, z: 1.3 }],
  ['没有动。他恨暗嫩', 'pass', 7, { go: 1, cx: 128, cy: 152, z: 2.2 }],
  ['一年过去了。', 'years', 9, { cx: 200, cy: 146, z: 1.1 }],
  ['剪羊毛的时候到了', 'shear', 8, { cx: 206, cy: 162, z: 1.2 }],
  ['他先来请父亲', 'ask', 7, { come: 1, cx: 230, cy: 152, z: 1.2 }],
  ['为什么要他同你去呢', 'ask', 6, { up: 1, cx: 300, cy: 142, z: 2.2 }],
  ['押沙龙再三催他', 'ask', 7, { urge: 1, up: 0, cx: 250, cy: 152, z: 1.3 }],
  ['他也答应了', 'sickMem', 6, { hand: 1, cx: 262, cy: 160, z: 1.3 }],
  ['把仆人叫到一边', 'aside', 7, { cx: 190, cy: 158, z: 1.35 }],
  ['羊毛堆得像小山', 'feast', 9, { cup: 1, cx: 216, cy: 152, z: 1.12 }],
  ['押沙龙开口了', 'feast', 6, { hand: 1, cx: 74, cy: 152, z: 2 }],
  ['杯子滚到了桌子底下', 'feastEnd', 7, { roll: 1, cx: 214, cy: 224, z: 2.3 }],
  ['坏消息先进了王宫', 'flee', 8, { cx: 224, cy: 152, z: 1.05 }],
  ['大卫站起来，撕裂了衣服', 'grief', 7, { down: 1, cx: 240, cy: 180, z: 1.3 }],
  ['他玛也撕裂过她的衣服', 'tornMem', 6, { cx: 250, cy: 158, z: 1.5 }],
  ['当年教暗嫩装病的那个朋友', 'griefLate', 7, { jon: 1, cx: 196, cy: 178, z: 1.35 }],
  ['大卫躺在地上，听着', 'griefLate', 6, { jon: 1, cx: 236, cy: 222, z: 1.9 }],
  ['守望的少年抬起眼睛', 'watch', 8, { cx: 186, cy: 140, z: 1.05 }],
  ['看，王的儿子们来了', 'watch', 6, { near: 1, cx: 330, cy: 182, z: 2.6 }],
  ['他们下了骡子', 'weep', 7, { cx: 190, cy: 152, z: 1.05 }],
  ['大卫也哭', 'weep', 7, { king: 1, cx: 226, cy: 162, z: 1.7 }],
  ['押沙龙一直往北逃', 'north', 8, { cx: 210, cy: 152, z: 1.2 }],
  ['他在那里住了三年', 'geshur', 7, { cx: 196, cy: 150, z: 1.2 }],
  ['大卫天天为他的儿子悲哀', 'roof', 7, { cx: 140, cy: 160, z: 1.5 }],
  ['放不下的是另一个', 'roof', 6, { stand: 1, cx: 190, cy: 150, z: 1.9 }],
  ['有一个人看出来了', 'roof', 8, { stand: 1, joab: 1, cx: 226, cy: 150, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...DAVID_FOLK, ...CREW }), D = davidStage(S), P = parts(S, D), { person, poly, limb, box, oval, glow, put, lens, cam, sheep, tent, steed, ridge, dust } = S, { absalom, tamar, lying, ride, facade, street, plain } = P;
  const dish = (x, y, n = 2, hot = 0, now = 0) => { oval(x, y, 17, 4, '#f0e2c0'); if (n) { oval(x - 6, y - 4, 8, 4, '#d99a4a'); oval(x + 6, y - 5, 8, 4, '#c9853a'); } for (let q = 0; q < 3 * hot; q++) { const u = mod(now * 0.4 + q / 3); oval(x - 6 + q * 6 + Math.sin(now * 2 + q) * 2, y - 9 - u * 20, 2.4 + u * 3, 3 + u * 4, `rgba(255,250,240,${0.4 * (1 - u)})`); } };
  const quilt = () => { poly([[212, 200], [326, 200], [322, 224], [214, 224]], '#5f8a6a'); limb([[214, 223], [322, 223]], '#f0b451', 2.4); };

  // ── 暗嫩的卧房：床在右，窗在左 ──
  const room = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'day' }); lens(v, 1, () => { quilt(); const J = p.jon, b = Math.sin(now * 1.1) * 0.5;
    if (J > 0.02) person('jonadab', lerp(-60, lerp(168, 196, p.close), J), 246, { step: moving(J) ? now * 6 : null, lean: 0.04 + 0.26 * p.close, h1: p.close > 0.4 ? [30, -62 + b * 3] : p.talk > 0.4 ? [26, -58 + Math.sin(now * 2.4) * 3] : undefined });
    person('amnon', 252, 240, { face: -1, sit: 1, seat: 34, lean: 0.2, nod: 0.42 - 0.3 * p.talk + 0.1 * p.close, breath: b, h1: p.close > 0.4 ? undefined : [20, -46] }); }); };
  const roomWin = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'day' }); lens(v, 1, () => { quilt(); person('amnon', 156, 242, { face: -1, nod: 0.06, h1: [28, -84], breath: Math.sin(now * 1.2) * 0.6 }); }); };
  const sick = ({ now, p }) => { const v = cam(p, now), q = p.king; D.chamber(v, now, { time: 'day' }); lens(v, 1, () => { lying('amnon', 252, 189, 0.98, 1, { nod: -0.08, h1: p.hand > 0.3 ? [lerp(8, 26, p.hand), lerp(-44, -62, p.hand)] : undefined }); poly([[226, 184], [262, 178], [316, 181], [322, 224], [214, 224], [214, 192]], '#5f8a6a'); limb([[214, 223], [322, 223]], '#f0b451', 2.4); limb([[312, 181], [319, 222]], '#ead9b4', 4);
    person('davidking', lerp(-70, 236, q), 252, { step: moving(q) ? now * 6 : null, lean: 0.42 * p.bend, nod: 0.18 * p.bend, h1: p.bend > 0.6 ? [42, -52] : undefined }); }); };

  // ── 王宫门前，他玛走过 ──
  const court = ({ now, p }) => { const v = cam(p, now); D.front(v, now, { time: 'day' }); lens(v, 1, () => { person('maid', 356, 246, { face: -1, h1: [12, -52], h2: [10, -50] }); S.jar(342, 206, 0.6); const x = lerp(340, 116, p.go); tamar(x, 254, { face: -1, step: moving(p.go) && p.go !== 0.6 ? now * 5.4 : null, h1: [14, -50] }); }); };
  const sent = ({ now, p }) => { const v = cam(p, now); facade(v, now, { time: 'day', open: 1, c: '#e0cda6', wood: '#7a4a6a', side: 2 }); lens(v, 1, () => { const q = p.go; person('runner', 158, 252, { h1: q > 0.3 ? undefined : [28, -58 + Math.sin(now * 2.4) * 3], lean: 0.05 }); tamar(lerp(222, 420, q), 250, { face: q > 0.03 ? 1 : -1, step: moving(q) ? now * 5.6 : null, nod: 0.08 }); }); };

  // ── 暗嫩家的外屋：灶在左，榻在中，内室的门在右 ──
  const outerBack = (v, now, fire, open) => { D.chamber(v, now, { time: 'day', bed: 0 }); lens(v, 1, () => {
    box(322, 92, 84, 146, '#6d3f27', 3); box(330, 100, 68, 138, '#2e2028'); if (open > 0.05) glow(364, 200, 50, 0.4 * open); box(330, 100, 68 - 56 * open, 138, '#8f5634'); for (const q of [122, 166, 212]) box(330, q, 68 - 56 * open, 5, '#a8843f');
    box(236, 212, 74, 9, '#6d3f27', 2); for (const q of [240, 300]) box(q, 220, 6, 20, '#54301f'); box(234, 203, 78, 11, '#5f8a6a', 5); box(290, 188, 22, 17, '#ead9b4', 7);
    for (const [u, w] of [[-20, 22], [0, 24], [20, 20]]) box(52 + u, 224, w, 16, '#8c7a6a', 4); if (fire) S.blaze(66, 226, 30, 20, now); else { oval(66, 225, 20, 4, '#5a5350'); oval(60, 224, 6, 2, '#8d8a88'); } }); };
  const outer = ({ now, p }) => { const v = cam(p, now), G = p.go, I = p.inn, V = p.serve; outerBack(v, now, 1, G > 0.4 || I > 0 ? 1 : 0); lens(v, 1, () => {
    if (p.out < 0.98) for (const [who, x, y, o] of [['servant', 24, 244, 0], ['maid', -10, 248, 1.2], ['absman2', 116, 240, 2]]) person(who, x - p.out * 260, y, { face: p.out > 0.02 ? -1 : 1, step: moving(p.out) ? now * 6 + o : null, h1: p.out > 0.02 ? undefined : [13, -46] });
    if (G < 0.02) person('amnon', 274, 242, { face: -1, sit: 1, seat: 29, lean: V > 0.6 && p.out < 0.02 ? -0.05 : 0.1, nod: p.out > 0.02 ? 0 : 0.2, h1: p.out > 0.02 ? [32, -62] : undefined }); else if (G < 0.985) person('amnon', lerp(274, 372, G), 242, { step: now * 5 });
    if (V < 0.02) { box(150, 226, 52, 6, '#a8703c', 2); box(156, 232, 5, 12, '#6d3f27'); box(190, 232, 5, 12, '#6d3f27'); const k = Math.sin(now * 3.4) * 3; oval(178, 222, 13 + k * 0.6, 5.4 - k * 0.3, '#f0e2c0'); oval(162, 224, 5, 2.6, '#f7efdc'); person('tamar', 138, 248, { sit: 1, seat: 12, legs: 'cross', lean: 0.3, nod: 0.24, h1: [36 + k, -28], h2: [30 - k, -28] }); limb([[52, 214], [80, 214]], '#4a3a36', 5); }
    else { const x = lerp(lerp(120, 206, V), 366, I); if (I < 0.985) { tamar(x, 248, { step: moving(V) || moving(I) ? now * 5 : null, nod: 0.12, h1: [26, -56], h2: [24, -55] }); if (V < 0.96) { limb([[x + 24, 191], [x + 48, 189]], '#4a3a36', 6); } else if (G > 0.3) dish(x + 32, 191, 1); else limb([[x + 22, 196], [x + 36, 214]], '#4a3a36', 5); } }
    if (V > 0.9 && !(G > 0.3)) { box(226, 226, 26, 4, '#a8703c', 1); limb([[239, 229], [239, 244]], '#6d3f27', 4); dish(239, 224, 1, 1, now); } }); };
  const outerEmpty = ({ now, p }) => { const v = cam(p, now); outerBack(v, now, 0, 0); lens(v, 1, () => { box(150, 226, 52, 6, '#a8703c', 2); box(156, 232, 5, 12, '#6d3f27'); box(190, 232, 5, 12, '#6d3f27'); oval(164, 224, 7, 2.6, '#f7efdc'); oval(108, 245, 20, 5, '#4a3a36'); oval(108, 243, 15, 3.4, '#2e2422'); limb([[126, 245], [148, 247]], '#4a3a36', 4.4); }); };

  // ── 门：关着的门，别的什么也不画 ──
  const door = ({ now, p }) => { const v = cam(p, now); lens(v, 1, () => { box(-1600, -900, 3600, 1140, '#7a6354'); for (let r = -3; r < 7; r++) for (let n = -9; n < 14; n++) if (RN[((r * 31 + n * 7) % 500 + 500) % 500] > 0.4) box(n * 74 + (r & 1) * 34, r * 34, 66, 29, '#846c5b', 3); box(-1600, 236, 3600, 1100, '#5d483e'); for (const q of [258, 288]) limb([[-1600, q], [2000, q]], '#4f3c34', 1.6);
      box(132, 34, 136, 204, '#4a2c20', 3); box(144, 46, 112, 192, '#7f4b2e'); for (let n = 1; n < 5; n++) limb([[144 + n * 22.4, 48], [144 + n * 22.4, 236]], '#643a24', 2); for (const q of [70, 200]) { box(144, q, 112, 9, '#9a7a3c'); for (let n = 0; n < 5; n++) oval(155 + n * 22.4, q + 4.5, 2.4, 2.4, '#d9b060'); }
      const f = 0.86 + 0.14 * Math.sin(now * 5) * Math.sin(now * 2.3); D.lampstand(318, 240, 96, now, p.lamp * f + 0.04); glow(318, 132, 190, 0.34 * p.lamp * f, '255,190,110');
      if (p.man > 0.02) person('servant', lerp(470, 292, p.man), 250, { face: -1, step: moving(p.man) ? now * 6 : null, nod: 0.24 });
      g.fillStyle = `rgba(16,10,22,${0.34 * (1 - p.lamp)})`; g.fillRect(-1600, -900, 3600, 2300); }); };
  const bolt = ({ s, now, p }) => { door({ now, p: { ...p, bar: 0 } }); const v = cam(p, now), q = p.bar, hit = q > 0.97 ? Math.exp(-Math.max(0, s - 2.6) * 6) * 1.6 : 0; lens(v, 1, () => { for (const x of [126, 252]) { box(x, 142, 22, 34, '#8a6a34', 2); box(x + 5, 142, 12, 22, '#3a2620', 1); } put(262, 155 - hit, 1, () => { box(-140, -8, 150, 16, '#b98a54', 3); limb([[-136, -3], [6, -3]], '#d9ae74', 2); }, (1 - q) * 0.62); for (const x of [126, 252]) box(x, 160, 22, 16, '#a8843f', 2); }); };

  // ── 门外：撒灰、撕衣 ──
  const out = ({ now, p, B }) => { const v = cam(p, now), mem = B.set === 'tornMem'; facade(v, now, { time: 'dusk', side: 1 }); lens(v, 1, () => { const q = p.bend, x = 246;
      const tear = B.at.startsWith('把它撕'); tamar(x, 250, { lean: 0.62 * q, nod: 0.2 + 0.2 * q, breath: Math.sin(now * 2.6) * 0.9, h1: q > 0.4 ? [40, -34] : mem ? [6, -108] : tear ? [16 + 5 * p.torn, -70 + 6 * p.torn] : p.ash > 0.5 ? [5, -106] : [12, -46], h2: tear ? [2 - 3 * p.torn, -66] : undefined }, { torn: p.torn, ash: q > 0.5 ? 0 : p.ash });
      if (q > 0.4) { oval(x + 40, 214, 5, 3, '#b8b4ae'); for (let n = 0; n < 8; n++) { const u = mod(now * 0.9 + n / 8); oval(x + 36 + RN[n] * 9, 216 + u * 24, 1.3, 1.3, `rgba(190,186,180,${0.9 * (1 - u)})`); } } else if (p.ash > 0.4 && !mem) for (let n = 0; n < 9; n++) { const u = mod(now * 0.5 + n / 9); oval(x - 10 + RN[n] * 22, 146 + u * 60, 1.3, 1.3, `rgba(190,186,180,${0.7 * (1 - u)})`); } }); };
  const cry = (x, y, now, o = {}) => tamar(x, y, { step: now * 4.6, nod: -0.16 + Math.sin(now * 1.7) * 0.08, h1: [4, -108], h2: [22, -70 + Math.sin(now * 2) * 3], ...o }, { torn: 1, ash: 1 });
  const streetS = ({ s, now, p }) => { const v = cam({ ...p, cx: p.cx + s * 5 }, now); street(v, now, 'dusk'); lens(v, 1, () => { person('woman2', 330, 244, { face: -1, nod: 0.1, h1: [8, -72] }); cry(lerp(20, 200, p.go) + s * 5, 254, now); dust(262, now, 0.08); }); };
  const crowd = ({ s, now, p }) => { const v = cam(p, now); street(v, now, 'dusk'); lens(v, 1, () => {
      // 左边织布的，右边挑水的，都停住了
      for (const x of [36, 92]) limb([[x, 246], [x, 164]], '#6d3f27', 4); limb([[34, 166], [94, 166]], '#6d3f27', 4); for (let n = 0; n < 9; n++) limb([[42 + n * 5.6, 168], [42 + n * 5.6, 240]], '#efe2c4', 1.2); poly([[41, 204], [89, 204], [89, 240], [41, 240]], '#a8506a'); limb([[41, 216], [89, 216]], '#e0b060', 3);
      person('woman', 14, 250, { sit: 1, seat: 22, h1: [26, -44] }); box(-2, 228, 26, 5, '#6d3f27'); limb([[2, 232], [2, 250]], '#6d3f27', 3); limb([[20, 232], [20, 250]], '#6d3f27', 3);
      person('man2', 352, 252, { face: -1, h1: [18, -74], h2: [-16, -74] }); limb([[316, 172], [388, 170]], '#6d3f27', 4); for (const x of [320, 384]) { limb([[x, 172], [x, 204]], '#a98240', 1.2); S.jar(x, 226, 0.72); }
      person('child', 300, 244, { k: 0.66, face: -1 }); person('elder', 262, 240, { face: -1, nod: 0.18 }); cry(lerp(110, 210, p.go) + s * 3, 260, now); }); };

  // ── 押沙龙家门口 ──
  const brother = ({ now, p }) => { const v = cam(p, now), C = p.come; facade(v, now, { time: 'dusk', open: 1, c: '#dfc39c', wood: '#4f6f8f', lit: 1, side: 2 }); lens(v, 1, () => { tamar(lerp(-10, lerp(150, 172, p.near), C), 252, { step: moving(C) ? now * 5 : null, nod: lerp(0.1, 0.42, p.near), h1: p.near > 0.5 ? [8, -58] : [5, -106] }, { torn: 1, ash: 1 }); absalom(218, 250, { face: -1, lean: 0.06 + 0.06 * p.near, nod: 0.12, h1: p.near > 0.3 ? [36, -76] : [16, -50] }, 34); }); };
  const alone = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'dusk', bed: 0, lamp: 0 }); lens(v, 1, () => { poly([[60, 132], [124, 132], [236, 262], [120, 262]], 'rgba(255,190,130,.2)'); D.stool(300, 240, D.tone('dusk')); tamar(196, 250, { face: -1, sit: 1, seat: 9, legs: 'cross', lean: 0.16, nod: 0.5, breath: Math.sin(now * 0.9) * 0.6, h1: [22, -14], h2: [18, -13] }, { torn: 1 }); }); };

  // ── 宝座厅：听见了，没有下令 ──
  const hall = ({ now, p, B }) => { const v = cam(p, now), still = B.set === 'hallStill', U = p.up; D.hall(v, now, { time: still ? 'dusk' : 'day' }); lens(v, 1, () => {
      const nd = still ? 0.36 : 0.1 + 0.34 * U; person('hushai', 206, 244, { nod: nd, h1: [13, -46], h2: [11, -44] }); person('guard', 60, 242, { nod: nd * 0.7 }); if (!still) person('runner', 150, 252, { nod: 0.1 + 0.3 * U, lean: 0.1, h1: U > 0.3 ? [10, -44] : [28, -58 + Math.sin(now * 2.6) * 3] }); else person('ziba', 128, 246, { nod: 0.34, h1: [12, -45] });
      if (still) person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.34, nod: 0.5, breath: Math.sin(now) * 0.5, h1: [24, -56] }); else person('davidking', lerp(HALL.seat, 300, U), HALL.dais, { face: -1, sit: 1 - U, seat: HALL.sitH, lean: 0.05 + 0.08 * p.turn, nod: 0.1 + 0.3 * p.turn, breath: Math.sin(now * 3) * (0.5 + U), h1: U > 0.5 && p.turn < 0.5 ? [16, -56] : undefined }); }); };
  const pass = ({ now, p }) => { const v = cam(p, now); D.hall(v, now, { time: 'day', seat: 0, rug: 1 }); lens(v, 1, () => { absalom(116, 246, { nod: 0.04, h1: [9, -45], breath: Math.sin(now * 1.4) * 0.8 }, 34); person('amnon', lerp(380, -120, p.go), 256, { face: -1, step: moving(p.go) ? now * 6 : null, nod: -0.04 }); }); };

  // ── 两年：同一个屋顶，天亮了又黑 ──
  const years = ({ s, now, p }) => { const v = cam(p, now), time = ['dawn', 'dusk', 'night', 'dawn', 'dusk', 'night'][Math.min(5, Math.floor(s / 1.5))]; D.roof(v, now, { time }); lens(v, 1, () => absalom(206, 244, { nod: 0.06, h1: [28, -46], h2: [24, -46], breath: Math.sin(now) * 0.6 }, 34)); };
  const fleece = (x, y, k) => put(x, y, k, () => { for (const [u, w, r] of [[-20, -8, 13], [0, -9, 15], [20, -8, 13], [-10, -22, 13], [11, -22, 13], [0, -34, 11]]) oval(u, w, r, r * 0.8, '#f4ecdb'); for (const [u, w] of [[-14, -10], [8, -12], [-4, -26], [12, -24]]) limb([[u - 5, w], [u, w - 3], [u + 5, w]], '#d9cdb4', 1.6); });
  const shear = ({ now, p }) => { const v = cam(p, now); plain(v, now, 'day', 210, '#a9ab6c'); lens(v, 1, () => { S.tree(-30, 226, 1.4, '#6f8a56', '#587045'); tent(330, 226, 1.1); fleece(64, 240, 1.25); fleece(20, 246, 1); for (let n = 0; n < 6; n++) sheep(210 + n * 24, 226 + (n % 2) * 5, 0.8, now + n, '#f2ead9', n % 3 ? 1 : -1, n % 2);
      for (const [x, who, o] of [[150, 'servant', 0], [262, 'absman', 1.4]]) { oval(x + 38, 250, 20, 10, '#f4ecdb'); limb([[x + 54, 246], [x + 62, 242]], '#6a5346', 8); person(who, x, 256, { sit: 1, seat: 12, legs: 'cross', lean: 0.4, nod: 0.25, h1: [34 + Math.sin(now * 4 + o) * 4, -18], h2: [26, -14] }); } absalom(100, 254, { nod: 0.05, h1: [28, -56] }, 34); }); };
  const ask = ({ now, p }) => { const v = cam(p, now), C = p.come; D.hall(v, now, { time: 'day' }); lens(v, 1, () => { person('guard', 50, 242); absalom(lerp(-50, lerp(192, 222, p.urge), C), 250, { step: moving(C) ? now * 5.6 : null, lean: 0.04 + 0.12 * p.urge, nod: 0.08, h1: p.urge > 0.2 ? [30, -62 + Math.sin(now * 2.6) * 3] : C > 0.9 ? [24, -54] : undefined }, 34); person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.08, nod: 0.26 - 0.3 * p.up - 0.02 * p.urge, h1: p.up > 0.4 ? [30, -66] : [26, -48] }); }); };

  // ── 巴力夏琐的酒席 ──
  const camp = (v, now) => { plain(v, now, 'dusk', 208, '#b9a468'); lens(v, 1, () => { tent(-60, 224, 1.3, 0.8); tent(420, 220, 1.2, 0.6); fleece(12, 232, 1.1); fleece(388, 236, 1.3); fleece(352, 244, 0.9); }); };
  const aside = ({ now, p }) => { const v = cam(p, now); plain(v, now, 'dusk', 208, '#b9a468'); lens(v, 1, () => { tent(340, 226, 1.35, 0.7); fleece(40, 238, 1.3); fleece(-6, 246, 1); const n = p.near; absalom(140, 252, { lean: 0.1 + 0.06 * n, h1: [lerp(30, 38, n), lerp(-56, -74, n) + Math.sin(now * 2.2) * 2] }, 34); person('absman', 196, 252, { face: -1, nod: 0.24 }); person('absman2', 234, 248, { face: -1, nod: 0.3 }); }); };
  const feast = ({ s, now, p, B }) => { const v = cam(p, now), end = B.set === 'feastEnd'; camp(v, now); lens(v, 1, () => {
      const t = D.tone('dusk'), R = [['prince1', 128], ['prince2', 170], ['amnon', 216], ['prince3', 262], ['prince4', 306]];
      for (const [who, x] of R) if (!end) { const A = who === 'amnon', w = Math.sin(now * 1.8 + x) * 2, c = p.cup; person(who, x, 238, { face: x < 200 ? 1 : -1, sit: 1, seat: 28, nod: A ? -0.12 * c : 0.06, h1: A ? [24, lerp(-48, -86, c) + w] : [22, -46 + w * 0.6] }); if (A) D.cup(x - 26, lerp(190, 152, c) + w, 1.1); }
      if (end) for (const x of [130, 172, 262, 304]) box(x - 14, 206, 28, 5, t('#8f5634'), 2);
      D.table(100, 246, 234, { t: (c) => c }); for (const x of [140, 296]) S.oil(x, 208, 0.8, now); if (!end) person('maid', 356, 254, { face: -1, h1: [26, -56], h2: [22, -50] });
      if (!end) { if (p.hand > 0.02) person('absman', 24, 254, { nod: 0.16 }); absalom(66, 254, { nod: 0.02, h1: p.hand > 0.3 ? [lerp(14, 26, p.hand), lerp(-46, -98, p.hand)] : [10, -46] }, 34); }
      else { const q = p.roll, x = lerp(150, 214, q); if (q < 0.99) { put(x, 258, 1.3, () => { D.cup(0, 6, 1); }, 1.4 + q * 9); } else put(x, 258, 1.3, () => D.cup(0, 6, 1), 1.4 + 9); for (const [a, k] of [[-20, 0], [410, 1]]) ride(k ? 'prince4' : 'prince1', a + (k ? 1 : -1) * s * 34, 236, 0.86, now, { face: k ? 1 : -1 }); } }); };

  const flee = ({ s, now, p }) => { const v = cam(p, now), D2 = Math.min(s, 8); plain(v, now, 'dusk', 206, '#b08c5c'); lens(v, 0.6, () => D.town(v, 214, { time: 'dusk', lit: 0.4 })); lens(v, 1, () => { S.flat(222, '#a8804f'); poly([[-1600, 236], [2000, 232], [2000, 262], [-1600, 270]], '#caa26c');
      const x = 262 + D2 * 7; steed(x, 252, 0.98, now * 9); person('runner', x - 4, 224, { sit: 1, seat: 30, lean: 0.4, h1: [30, -46], k: 0.92 });
      for (const [i, who] of ['prince1', 'prince2', 'prince3', 'prince4'].entries()) ride(who, 120 - i * 66 + D2 * 3, 254 + (i % 2) * 7, 0.86, now + i, { c: i % 2 ? '#8a7264' : '#6f6058' }); dust(262, now, 0.2); }); };

  // ── 王躺在地上 ──
  const grief = ({ now, p }) => { const v = cam(p, now), W = p.down; D.hall(v, now, { time: 'dusk' }); lens(v, 1, () => { const rag = (x, y, f = 1) => { for (const u of [-3, 2, 6]) limb([[x + u * f, y - 72 + u], [x + (u + 3) * f, y - 54 + u]], '#efe6d4', 2.4); };
      person('hushai', 344, 246, { face: -1, nod: 0.4 }); rag(344, 246, -1); person('guard', 34, 242, { nod: 0.36 }); rag(34, 242); person('ziba', 66, 246, { nod: 0.4 }); rag(66, 246);
      if (W < 0.5) { person('davidking', 236, 250, { face: -1, lean: 0.2 + W, nod: 0.3, h1: [14, -70], h2: [4, -64] }); rag(236, 250, -1); } else { lying('davidking', 200, 250, 1, 0, { nod: 0.1, h1: [9, -112], h2: [6, -108], breath: Math.sin(now * 1.6) }); for (const u of [0, 9, 18]) limb([[252 + u, 241], [257 + u, 249]], '#efe6d4', 2.4); }
      if (p.jon > 0.02) person('jonadab', lerp(60, 148, p.jon), 252, { step: moving(p.jon) ? now * 5 : null, lean: 0.24, nod: 0.18, h1: [30, -52 + Math.sin(now * 2.2) * 3] }); }); };

  const watch = ({ s, now, p }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: [86, 104, 17], hills: ['#8a5670', '#70485f'] }); lens(v, 0.7, () => { poly([[120, 240], [214, 96], [262, 122], [330, 62], [420, 130], [560, 90], [900, 240]], '#6a4458'); poly([[330, 62], [420, 130], [560, 90], [900, 240], [380, 240]], '#5a394c'); }); lens(v, 1, () => { S.flat(206, '#a67a52'); poly([[420, 178], [388, 184], [300, 200], [330, 220], [180, 300], [60, 300], [270, 218], [240, 200], [366, 180]], '#d3a872');
      for (let n = 0; n < 6; n++) { const u = n * 25 - s * 3; ride(['prince1', 'prince2', 'servant', 'prince3', 'servant', 'prince4'][n], 296 + u, 206 - u * 0.12, 0.34, now + n, { face: -1 }); } for (let n = 0; n < 6; n++) oval(310 + n * 26, 204 - n * 4, 20, 5, 'rgba(240,206,160,.3)');
      box(-1600, 232, 1770, 900, '#b5885f'); D.merlons(-1600, 170, 234, 1.4, '#b5885f'); box(-1600, 230, 1770, 6, '#d9a878'); person('runner', 112, 234, { nod: -0.04, lean: 0.08, h1: [15, -98] }); limb([[88, 232], [88, 128]], '#d8b777', 3); }); };
  const weep = ({ now, p }) => { const v = cam(p, now); D.gate(v, now, { time: 'dusk' }); lens(v, 1, () => { for (const [x, f] of [[-30, 1], [30, 1], [402, -1]]) S.donkey(x, 244, 1.35, now, { face: f, c: '#8a7264' }); const w = (n) => Math.sin(now * 2.6 + n) * 0.05;
      person('prince1', 84, 252, { nod: 0.42 + w(0), lean: 0.12, h1: [13, -92] });  person('prince2', 330, 252, { face: -1, nod: 0.4 + w(2), lean: 0.12, h1: [13, -91] }); person('prince4', 372, 256, { ...KNEEL, face: -1, lean: 0.5, nod: 0.4 + w(3), h1: [26, -44] });
      const K2 = p.king; person('davidking', 238 - 4 * K2, 256, { face: -1, step: null, lean: 0.12 + 0.12 * K2, nod: 0.3 + w(4), h1: K2 > 0.4 ? [lerp(16, 30, K2), -74] : [13, -90] }); person('prince3', 126 + 64 * K2, 256, { step: moving(K2) ? now * 4.6 : null, nod: 0.38 + w(1), lean: 0.1 + 0.14 * K2, h1: K2 > 0.4 ? [22, -76] : [13, -91] }); person('hushai', 292, 250, { face: -1, nod: 0.42 }); }); };

  const north = ({ s, now, p }) => { const v = cam(p, now); plain(v, now, 'night', 208, '#7d7a5a'); lens(v, 1, () => { poly([[-1600, 238], [2000, 234], [2000, 262], [-1600, 270]], '#4a4c62'); for (let n = -6; n < 14; n++) { const x = n * 90 - ((s * 26) % 90); S.rock(x, 232, 0.6 + RN[n + 40] * 0.5, '#4a4a66', '#3a3a54'); } ride('absalom', 206, 258, 1.05, now, { hair: 30, lean: 0.34, c: '#6f6058' }); dust(262, now, 0.1, '190,190,220'); }); };
  const geshur = ({ now, p }) => { const v = cam(p, now); S.sky('day', v, now, { sun: [96, 44, 15], hills: ['#8fa8a4', '#7a9a80'] }); lens(v, 0.7, () => { box(-1600, 196, 3600, 60, '#5f9fb8'); for (let n = 0; n < 24; n++) limb([[-300 + RN[n] * 1000, 200 + RN[n + 30] * 24], [-280 + RN[n] * 1000, 200 + RN[n + 30] * 24]], 'rgba(236,246,244,.5)', 1.6); }); lens(v, 1, () => { S.flat(230, '#cdb48a'); limb([[-1600, 232], [2000, 232]], '#e6d5b2', 4); for (const x of [40, 330]) D.column(x, 238, 210, 17, (c) => c); box(-1600, 8, 3600, 18, '#6d3f27'); box(300, 208, 70, 8, '#8f5634', 2); box(306, 214, 6, 28, '#6d3f27'); box(358, 214, 6, 28, '#6d3f27'); absalom(196, 250, { face: -1, nod: 0.1, h1: [9, -45], breath: Math.sin(now) * 0.6 }, 42); }); };
  const roof = ({ now, p }) => { const v = cam(p, now), U = p.stand; D.roof(v, now, { time: 'dusk', couch: 1 }); lens(v, 1, () => { if (U < 0.5) person('davidking', ROOF.bed, 242, { sit: 1, seat: ROOF.sitH, lean: 0.4, nod: 0.5, h1: [24, -56], h2: [20, -50], breath: Math.sin(now) * 0.5 }); else person('davidking', lerp(100, 196, U), 244, { step: moving(U) ? now * 4 : null, nod: 0, lean: 0.04, h1: [28, -48] }); if (p.joab > 0.02) person('joab', lerp(470, 330, p.joab), 250, { face: -1, step: moving(p.joab) ? now * 4.6 : null, nod: 0.04 }); }); };

  return { room, roomTalk: room, roomWin, sick, sickMem: sick, court, sent, outer, outerEmpty, door, doorLate: door, bolt, out, tornMem: out, street: streetS, crowd, brother, alone, hall, hallStill: hall, pass, years, shear, ask, aside, feast, feastEnd: feast, flee, grief, griefLate: grief, watch, weep, north, geshur, roof };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
