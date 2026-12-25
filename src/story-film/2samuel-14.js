// 《撒母耳记下》第 14 章，「讲成故事」的写法：提哥亚的女人讲一个寡妇的故事，王给了话；押沙龙回来却见不到父亲；着火的大麦地；亲了他。
// 王宫布景在 david-stage.js，人物长相在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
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
Object.assign(CREW, {
  tekoa: robe('woman', '#4a4453', '#363140', '#6b6272', { wrap: '#5f5768', band: '#363140', edge: '#7d7486', skin: '#a8714a', hair: '#6a6058' }), tekoaday: robe('woman', '#7a8a5a', '#5d6b42', '#d9b060', { wrap: '#d8d2b4', band: '#5d6b42', skin: '#a8714a', hair: '#6a6058' }),
  son1: robe('servant', '#8a9a5a', '#6a7842', '#5a3a2a', { gown: 0 }), son2: robe('servant', '#b0705a', '#8a5342', '#5a3a2a', { gown: 0 }),
  littletamar: robe('child', '#d9a24a', '#b37f30', '#4f8fae', { top: '#c2506a', edge: '#f4cf7d' }), boy1: robe('child', '#5f8fae', '#456f8c', '#f0b451'), boy2: robe('child', '#8fb27a', '#6e905a', '#7a3f5f'),
});
const COURT = { cx: 210, cy: 150, z: 1.1, come: 0, bow: 1, plead: 0, rise: 0, king: 0, joab: 1, jbow: 0, cup: 0 }, UPON = { ...COURT, come: 1, bow: 0, joab: 1 };
const FIELD = { cx: 200, cy: 150, z: 1.1, push: 0, down: 0 }, YARD = { cx: 200, cy: 150, z: 1.1, come: 0, near: 0 }, END = { cx: 200, cy: 150, z: 1.1, come: 0, bow: 0, down: 0, kiss: 0 };
const START = {
  roof: { cx: 220, cy: 150, z: 1.3 }, geshur: { cx: 200, cy: 150, z: 1.1 }, tekoa: { cx: 200, cy: 150, z: 1, man: 0 }, plan: { cx: 200, cy: 150, z: 1.2, dress: 0 }, dress: { cx: 200, cy: 160, z: 1.4, dress: 1 },
  court: COURT, courtOath: UPON, courtTurn: { ...UPON, cx: 180, z: 1.6 }, courtLast: { ...UPON, cx: 200, z: 1.6, bow: 0.6 }, courtJoab: { ...UPON, rise: 1, bow: 0 }, hand: { cx: 300, cy: 170, z: 2.2 },
  field: FIELD, brothers: { ...FIELD, z: 1.4 }, clan: { cx: 200, cy: 150, z: 1.1, come: 0 }, coal: { cx: 200, cy: 190, z: 1.7, ash: 0 }, water: { cx: 200, cy: 170, z: 1.3, pour: 0 }, hill: { cx: 200, cy: 150, z: 1.4 },
  ride: { cx: 170, cy: 150, z: 1.1 }, gate: { cx: 200, cy: 150, z: 1.1, come: 0 }, apart: { cx: 200, cy: 150, z: 1.1 }, road: { cx: 200, cy: 150, z: 1.1, go: 0 },
  street: { cx: 160, cy: 150, z: 1.1, go: 0 }, hair: { cx: 200, cy: 170, z: 1.3, tip: 0 }, seat: { cx: 240, cy: 150, z: 1.6 }, home: { cx: 200, cy: 160, z: 1.2 }, wait: { cx: 200, cy: 150, z: 1.1 },
  joab: { cx: 200, cy: 150, z: 1.1, back: 0 }, joabTwo: { cx: 200, cy: 150, z: 1.5, back: 0 }, over: { cx: 200, cy: 150, z: 1.1, point: 0 }, burn: { cx: 200, cy: 150, z: 1.1, fire: 0 }, burnBig: { cx: 200, cy: 150, z: 1.2, fire: 0.3 },
  yard: YARD, yardSay: { ...YARD, come: 1 }, tell: { cx: 200, cy: 150, z: 1.2, come: 0 }, end: END, last: { cx: 180, cy: 150, z: 1.3, go: 0 },
};
export const BEATS = chain(START, [
  ['看出来的人叫约押', 'roof', 8, { cx: 244, cy: 152, z: 1.5 }],
  ['逃在外国已经三年', 'geshur', 7, { cx: 200, cy: 150, z: 1.35 }],
  ['约押没有自己去劝', 'tekoa', 7, { man: 1, cx: 206, cy: 154, z: 1.2 }],
  ['请你装作在居丧', 'plan', 7, { cx: 214, cy: 156, z: 1.5 }],
  ['她换上丧服', 'dress', 7, { cx: 204, cy: 160, z: 1.8 }],
  ['王啊，救救我', 'court', 7, { come: 1, cx: 214, cy: 158, z: 1.15 }],
  ['我的丈夫死了', 'court', 7, { bow: 0, cx: 196, cy: 186, z: 1.9 }],
  ['她有两个儿子', 'field', 7, { push: 1, cx: 200, cy: 156, z: 1.4 }],
  ['一个打了另一个', 'field', 7, { down: 1, cx: 214, cy: 148, z: 1.05 }],
  ['大卫的手停在扶手上', 'hand', 6, { cx: 312, cy: 172, z: 3 }],
  ['全家的人都起来攻击我', 'clan', 8, { come: 1, cx: 206, cy: 150, z: 1.15 }],
  ['她合起两只手', 'courtOath', 6, { cup: 1, cx: 212, cy: 204, z: 2.6 }],
  ['夜里在灰里埋一块炭', 'coal', 8, { ash: 1, cx: 200, cy: 208, z: 2.4 }],
  ['我来为你下令', 'courtOath', 6, { cup: 0, king: 0.6, cx: 262, cy: 154, z: 1.4 }],
  ['她没有走。万一错了', 'courtOath', 6, { plead: 1, king: 0, cx: 206, cy: 180, z: 2 }],
  ['大卫举起手', 'courtOath', 8, { king: 1, plead: 0, cx: 304, cy: 140, z: 2 }],
  ['女人俯下身去', 'courtOath', 6, { king: 0.3, bow: 0.5, cx: 226, cy: 160, z: 1.25 }],
  ['王为什么对上帝的子民', 'courtTurn', 6, { plead: 1, cx: 210, cy: 180, z: 2.1 }],
  ['因为王没有把被赶走的人召回来', 'courtTurn', 7, { plead: 0.4, cx: 236, cy: 156, z: 1.3 }],
  ['忽然都有了名字', 'brothers', 8, { push: 1, cx: 200, cy: 158, z: 1.7 }],
  ['像水泼在地上', 'water', 7, { pour: 1, cx: 206, cy: 176, z: 1.6 }],
  ['渗进土里，一滴也捧不起来', 'water', 6, { pour: 1, cx: 226, cy: 206, z: 2.1 }],
  ['可是还有一个活着', 'hill', 7, { cx: 206, cy: 146, z: 1.1 }],
  ['说到这里，她又讲回', 'courtLast', 6, { bow: 1, cx: 214, cy: 164, z: 1.35 }],
  ['大卫听出了一点什么', 'courtLast', 6, { bow: 0.5, king: 0.4, cx: 296, cy: 146, z: 2.2 }],
  ['约押的手是不是和你在一起', 'courtLast', 6, { bow: 0, king: 0.6, cx: 200, cy: 152, z: 1.05 }],
  ['她没有瞒他', 'courtLast', 6, { plead: 1, king: 0, cx: 156, cy: 170, z: 1.8 }],
  ['大卫转过头，看着约押', 'courtJoab', 7, { king: 0.6, cx: 230, cy: 150, z: 1.2 }],
  ['他说的是「那年轻人」', 'courtJoab', 6, { king: 0, cx: 312, cy: 140, z: 2.5 }],
  ['约押脸伏在地上，为王祝福', 'courtJoab', 6, { jbow: 1, cx: 190, cy: 172, z: 1.5 }],
  ['约押去了基述', 'ride', 8, { cx: 214, cy: 150, z: 1.15 }],
  ['等着他的，是王的一句话', 'gate', 7, { come: 1, cx: 204, cy: 160, z: 1.4 }],
  ['大卫却不见他', 'apart', 7, { cx: 214, cy: 150, z: 1.4 }],
  ['押沙龙站在路口', 'road', 8, { go: 1, cx: 226, cy: 152, z: 0.98 }],
  ['他走在街上，人人回头', 'street', 8, { go: 0.8, cx: 204, cy: 156, z: 1.25 }],
  ['剪下来放在秤上', 'hair', 7, { tip: 1, cx: 216, cy: 164, z: 1.6 }],
  ['人人都看得见他的脸', 'seat', 6, { cx: 296, cy: 146, z: 1.9 }],
  ['他有三个儿子，一个女儿', 'home', 7, { cx: 206, cy: 168, z: 1.4 }],
  ['那是他妹妹的名字', 'home', 6, { cx: 240, cy: 202, z: 2.6 }],
  ['就这样过了整整两年', 'wait', 9, { cx: 206, cy: 148, z: 1.05 }],
  ['押沙龙派人去请约押', 'joab', 7, { back: 1, cx: 200, cy: 158, z: 1.3 }],
  ['他又派了一次', 'joabTwo', 6, { back: 1, cx: 230, cy: 160, z: 1.9 }],
  ['押沙龙走上屋顶', 'over', 8, { point: 1, cx: 216, cy: 154, z: 1.25 }],
  ['你们去，用火烧了它', 'burn', 6, { fire: 0.12, cx: 130, cy: 170, z: 1.7 }],
  ['火从地的这一头', 'burnBig', 8, { fire: 1, cx: 216, cy: 146, z: 1 }],
  ['这一回，约押来了', 'yard', 7, { come: 1, cx: 180, cy: 158, z: 1.35 }],
  ['我还留在那里更好', 'yardSay', 7, { cx: 222, cy: 158, z: 1.9 }],
  ['现在，让我见王的面', 'yardSay', 6, { near: 1, cx: 196, cy: 154, z: 2.4 }],
  ['外面的地还在冒烟', 'yardSay', 6, { near: 1, cx: 150, cy: 140, z: 1.15 }],
  ['约押去见了王', 'tell', 6, { come: 1, cx: 234, cy: 152, z: 1.35 }],
  ['从那场酒席算起，五年了', 'end', 9, { come: 1, bow: 1, cx: 204, cy: 172, z: 1.35 }],
  ['大卫从座位上下来', 'end', 8, { down: 1, kiss: 1, cx: 226, cy: 184, z: 2 }],
  ['书里只写了这一个吻', 'end', 8, { cx: 200, cy: 148, z: 1 }],
  ['这一次，他也看着他们', 'last', 10, { go: 1, cx: 200, cy: 152, z: 1.5 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...DAVID_FOLK, ...CREW }), D = davidStage(S), P = parts(S, D), { person, poly, limb, box, oval, glow, put, lens, cam, dust, blaze } = S, { absalom, ride, facade, street, plain } = P;

  const roof = ({ now, p }) => { const v = cam(p, now); D.roof(v, now, { time: 'dawn', couch: 1 }); lens(v, 1, () => { person('davidking', 196, 244, { lean: 0.04, h1: [28, -48], breath: Math.sin(now) * 0.5 }); person('joab', 306, 250, { face: -1, nod: 0.06, h1: [14, -50] }); }); };
  const geshur = ({ now, p }) => { const v = cam(p, now); S.sky('day', v, now, { sun: [96, 44, 15], hills: ['#8fa8a4', '#7a9a80'] }); lens(v, 0.7, () => { box(-1600, 196, 3600, 60, '#5f9fb8'); for (let n = 0; n < 24; n++) limb([[-300 + RN[n] * 1000, 200 + RN[n + 30] * 24], [-280 + RN[n] * 1000, 200 + RN[n + 30] * 24]], 'rgba(236,246,244,.5)', 1.6); }); lens(v, 1, () => { S.flat(230, '#cdb48a'); limb([[-1600, 232], [2000, 232]], '#e6d5b2', 4); for (const x of [40, 330]) D.column(x, 238, 210, 17, (c) => c); box(-1600, 8, 3600, 18, '#6d3f27'); box(300, 208, 70, 8, '#8f5634', 2); box(306, 214, 6, 28, '#6d3f27'); box(358, 214, 6, 28, '#6d3f27'); absalom(196, 250, { face: -1, nod: 0.24, h1: [9, -45], breath: Math.sin(now) * 0.6 }, 42); }); };

  // ── 提哥亚：山上的小城 ──
  const tekoa = ({ now, p }) => { const v = cam(p, now); S.sky('day', v, now, { sun: [80, 42, 15], hills: ['#b9a888', '#a39270'], y: 190 }); lens(v, 0.7, () => { poly([[-1600, 300], [-300, 220], [60, 176], [300, 156], [520, 184], [900, 230], [2000, 260], [2000, 900], [-1600, 900]], '#bfa673'); for (const [x, y, k] of [[180, 172, 0.7], [232, 166, 0.8], [286, 164, 0.75], [336, 168, 0.8], [386, 176, 0.65]]) S.house(x, y, k); S.tree(130, 182, 0.6, '#7f9466', '#667a50'); });
    lens(v, 1, () => { S.flat(230, '#c8ac74'); poly([[60, 420], [180, 420], [250, 232], [226, 230]], '#dcc594'); S.house(316, 240, 1.9); S.tree(20, 240, 1.3, '#7f9466', '#667a50'); S.jar(366, 246, 0.9); const q = p.man; S.donkey(lerp(-90, 86, q), 250, 1.4, now, { go: moving(q) ? 1 : 0 }); person('runner', lerp(-30, 172, q), 252, { step: moving(q) ? now * 6 : null, lean: 0.06, h1: q > 0.9 ? [28, -58 + Math.sin(now * 2.4) * 3] : undefined }); person('tekoaday', 254, 250, { face: -1, nod: 0.08, h1: [13, -48], h2: [11, -46] }); }); };
  const plan = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'dusk', bed: 0 }); lens(v, 1, () => { const w = p.dress > 0.5; box(286, 206, 62, 6, '#8f5634', 2); box(292, 212, 5, 28, '#6d3f27'); box(336, 212, 5, 28, '#6d3f27'); put(318, 206, 0.6, () => { S.jar(0, 0, 1, '#d9a24a'); box(-6, -36, 12, 6, '#6d3f27', 2); });
      person('joab', w ? 172 : 164, 250, { lean: 0.08, h1: w ? [30, -76 + Math.sin(now * 2.6) * 4] : [30, -60 + Math.sin(now * 2.2) * 3] }); person(w ? 'tekoa' : 'tekoaday', 238, 250, { face: -1, nod: w ? 0.34 : 0.06, h1: [13, -48], h2: [11, -46] }); }); };

  // ── 宝座厅：她在左边说，王在右边听，约押站在柱子旁边 ──
  const court = ({ now, p }) => { const v = cam(p, now); D.hall(v, now, { time: 'day' }); lens(v, 1, () => {
      const C = p.come, R = p.rise, J = p.jbow, jx = R > 0.5 ? 206 : 94; person('guard', 28, 242);
      if (J > 0.02) person('joab', jx, 252, mix({ ...KNEEL, h1: [14, -40] }, BOW, J)); else person('joab', jx, 246, { nod: p.plead > 0.5 || p.king > 0.3 ? 0.02 : 0.14, h1: [12, -50] });
      if (R > 0.5) person('tekoa', 132, 252, { nod: 0.3, h1: [13, -48], h2: [11, -46] });
      else if (C < 0.96) person('tekoa', lerp(-60, 206, C), 252, { step: now * 5, nod: 0.24, h1: [13, -48] });
      else { const o = mix({ ...KNEEL, nod: p.cup > 0.4 ? 0.34 : -0.08, h1: p.cup > 0.4 ? [27, -34] : p.plead > 0.3 ? [34, -50 + Math.sin(now * 2.2) * 2] : [18, -30], h2: p.cup > 0.4 ? [31, -30] : p.plead > 0.3 ? [28, -46] : [15, -28] }, BOW, p.bow); person('tekoa', 206, 252, o); if (p.cup > 0.3) { glow(236, 216, 30, 0.75 * p.cup * (0.85 + 0.15 * Math.sin(now * 3)), '255,150,80'); oval(236, 217, 4.4, 3, '#f59a3a'); oval(236, 217, 2.4, 1.6, '#ffe19a'); } }
      const q = p.king; person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.06 + 0.06 * (q < 0.1 ? 1 : 0), nod: q > 0.8 ? -0.12 : 0.16, h1: q > 0.8 ? [22, -112] : q > 0.5 ? [36, -66 + Math.sin(now * 2.4) * 2] : [26, -46] }); }); };
  const hand = ({ now, p }) => { const v = cam(p, now); D.hall(v, now, { time: 'day' }); lens(v, 1, () => { person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.12, nod: 0.36, h1: [24, -42] }); box(294, 174, 46, 6, '#a8693f', 2); box(298, 180, 5, 34, '#6d3f27'); oval(295, 177, 4.4, 4.4, '#f0b451'); oval(303, 172, 5, 3.8, '#b07850'); }); };

  // ── 田野里的两兄弟：先是她的两个儿子，后来有了名字 ──
  const field = ({ now, p, B }) => { const v = cam(p, now), named = B.set === 'brothers'; plain(v, now, 'dusk', 208, '#b08a4e'); lens(v, 1, () => { S.wheat(-300, 700, 224, 26, now); S.flat(232, '#a87c48'); for (let n = 0; n < 4; n++) limb([[-1600, 246 + n * 16], [2000, 242 + n * 18]], '#94693a', 2); const q = p.push, d = p.down, sh = Math.sin(now * 5) * 3 * q * (1 - d);
      const A = (x, o) => (named ? absalom(x, 252, o, 34) : person('son1', x, 252, o)), B2 = (x, o) => person(named ? 'amnon' : 'son2', x, 252, o);
      if (named) { A(156, { nod: 0.06, h1: [9, -45] }); B2(250, { face: -1, nod: 0.06, h1: [9, -45] }); return; }
      if (d < 0.5) { A(lerp(140, 172, q) + sh, { lean: 0.16 * q, h1: [34, -72] }); B2(lerp(262, 226, q) + sh, { face: -1, lean: 0.12 * q, h1: [32, -68] }); }
      else { A(150, { face: -1, nod: 0.5, h1: [12, -90] }); limb([[232, 254], [300, 250]], '#7a5238', 5); } }); };
  const clan = ({ now, p }) => { const v = cam(p, now); S.sky('night', v, now, { sun: [60, 40, 11], hills: ['#28305a', '#20274b'] }); lens(v, 1, () => { S.flat(222, '#3a3a58'); S.house(312, 240, 2, 0.8, '#6a6480', '#544f6c'); person('tekoa', 286, 250, { face: -1, lean: -0.04, h1: [26, -74], h2: [-18, -70] }); person('son1', 326, 246, { face: -1, nod: 0.3, k: 0.94 });
      const c = lerp(-170, 0, p.come), st = moving(p.come) ? now * 5 : null, W = ['man', 'elder', 'man2', 'brother', 'brother2', 'man', 'elder', 'man2', 'brother']; for (let n = 8; n >= 0; n--) { const r = Math.floor(n / 3), x = 186 - (n % 3) * 44 - r * 14 + c, y = 256 - r * 8, up = n % 3 !== 1, w = Math.sin(now * 3 + n) * 3; person(W[n], x, y, { k: 1 - r * 0.04, step: st === null ? null : st + n, lean: 0.1, h1: up ? [28, -90 + w] : [32, -64 + w] }); if (n % 3 === 0) { limb([[x + 28, y - 90 + w], [x + 30, y - 118 + w]], '#6d3f27', 4); blaze(x + 30, y - 116 + w, 10, 20, now + n); } } }); };
  const coal = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'night', bed: 0, lamp: 0 }); lens(v, 1, () => { g.fillStyle = 'rgba(12,9,24,.45)'; g.fillRect(-1600, -900, 3600, 2300); const b = 0.7 + 0.3 * Math.sin(now * 1.6); glow(200, 226, 120, 0.55 * b, '255,130,70'); oval(200, 240, 62, 13, '#4a3f42'); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU; oval(200 + Math.cos(t) * 60, 240 + Math.sin(t) * 12, 11, 8, n % 2 ? '#6f6260' : '#5f5452'); } poly([[158, 242], [176, 230], [196, 224], [218, 228], [242, 242], [200, 250]], '#8d8886'); oval(200, 228, 15, 8, '#5a2a24'); oval(200, 228, 12, 6, `rgb(${Math.round(190 + 60 * b)},${Math.round(70 + 50 * b)},50)`); oval(203, 226, 6, 2.6, `rgba(255,225,150,${0.6 + 0.4 * b})`); const q = p.ash; poly([[182, 238], [190, 232 - 1 * q], [204, 236 - 2 * q], [218, 231], [226, 240], [200, 247]], '#a5a09c'); }); };
  const water = ({ s, now, p, B }) => { const v = cam(p, now), late = B.at.startsWith('渗'); plain(v, now, 'noon', 212, '#c9a870'); lens(v, 1, () => { poly([[-1600, 236], [2000, 230], [2000, 900], [-1600, 900]], '#b8925a'); const q = late ? 1 : p.pour, soak = late ? ramp(s, 0.5, 5.5) : 0; oval(252, 250, 52 * q, 9 * q, '#9a7442'); oval(252, 249, 44 * q * (1 - soak), 6.6 * q * (1 - soak), '#6fa8bc'); oval(240, 247.5, 16 * q * (1 - soak), 1.6 * q * (1 - soak), '#cfe6ea');
      person('tekoa', 172, 252, { lean: 0.22, nod: 0.3, h1: [36, -64], h2: [30, -56] }); put(212, 194, 0.95, () => S.jar(0, 14, 1), lerp(0.2, 1.9, late ? 1 : q)); if (!late && q > 0.35 && s < 5.6) { g.beginPath(); g.moveTo(226, 194); g.quadraticCurveTo(248, 200, 252, 249); g.lineWidth = 7; g.lineCap = 'round'; g.strokeStyle = '#7fb8c8'; g.stroke(); g.lineWidth = 2; g.strokeStyle = '#dcf0f0'; g.stroke(); } }); };
  const hill = ({ now, p }) => { const v = cam(p, now); S.sky('dawn', v, now, { sun: [120, 120, 17], hills: ['#a8909a', '#8c7f7c'] }); lens(v, 1, () => { poly([[-1600, 300], [60, 246], [200, 234], [360, 244], [2000, 300], [2000, 900], [-1600, 900]], '#8a7a5a'); S.tree(330, 248, 1.3, '#6f8a56', '#587045'); absalom(206, 238, { face: -1, nod: 0.02, h1: [20, -44], breath: Math.sin(now) * 0.6 }, 42); }); };

  // ── 回来 ──
  const rideS = ({ s, now, p }) => { const v = cam(p, now); plain(v, now, 'dawn', 208, '#a8a070', [80, 120, 17]); lens(v, 0.6, () => { const x = 330 - s * 3; for (const [u, k] of [[0, 1], [34, 0.8], [64, 1.1], [98, 0.8]]) D.block(x + u, 196, k, { t: D.tone('dawn') }); box(x - 34, 178, 170, 24, '#d8b99a'); D.merlons(x - 34, x + 136, 180, 0.7, '#d8b99a'); }); lens(v, 1, () => { poly([[-1600, 238], [2000, 232], [2000, 262], [-1600, 272]], '#cfae82'); for (let n = -6; n < 14; n++) { const x = n * 110 - ((s * 20) % 110); S.bush(x, 232, 0.5 + RN[n + 40] * 0.4, '#7f9466'); } ride('joab', 278, 252, 0.95, now + 1, { c: '#6f6058' }); ride('absalom', 158, 260, 1, now, { hair: 42 }); dust(264, now, 0.16); }); };
  const gate = ({ now, p }) => { const v = cam(p, now); D.gate(v, now, { time: 'day' }); lens(v, 1, () => { const q = p.come; person('guard', 330, 246, { face: -1 }); person('runner', 246, 250, { face: -1, h1: q > 0.85 ? [30, -66] : [12, -48] }); absalom(lerp(-60, 168, q), 252, { step: moving(q) ? now * 5.4 : null, nod: q > 0.9 ? 0.16 : 0 }, 42); person('joab', lerp(-110, 112, q), 250, { step: moving(q) ? now * 5.4 + 1 : null }); }); };
  const apart = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'night' }); lens(v, 1, () => person('davidking', 238, 246, { nod: 0.46, lean: 0.06, h1: [13, -48], h2: [11, -46], breath: Math.sin(now) * 0.6 })); };
  const road = ({ now, p }) => { const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 124, 19], hills: ['#7f4d68', '#64405f'] }); const t = D.tone('dusk'); lens(v, 0.6, () => D.town(v, 212, { time: 'dusk' })); lens(v, 1, () => { S.flat(220, '#a8754e'); poly([[150, 420], [270, 420], [226, 262], [392, 226], [370, 222], [206, 246], [30, 226], [8, 232], [188, 262]], '#d3a070');
      // 右边高处是王宫，左边是他自己的家
      box(300, 96, 170, 128, t('#dcc7a0')); D.merlons(296, 470, 98, 1.1, t('#dcc7a0')); box(292, 104, 190, 6, t('#8f5634')); for (const x of [322, 426]) box(x, 126, 20, 28, '#ffcf82', 2); box(362, 164, 36, 60, t('#6d3f27'), 2); box(366, 168, 28, 56, t('#8f5634')); for (const x of [352, 408]) D.column(x, 224, 74, 9, t); S.house(4, 230, 1.7, 0, t('#dfc39c'), t('#b99b70'));
      const q = p.go; absalom(lerp(196, 120, Math.max(0, q * 2 - 1)), lerp(262, 254, q), { face: q > 0.5 ? -1 : 1, step: q > 0.52 && q < 0.985 ? now * 5 : null, nod: q > 0.5 ? 0.2 : -0.08 }, 42); }); };

  // ── 人人都看他 ──
  const crowdStreet = (v, now, time, x, step, look) => { street(v, now, time); lens(v, 1, () => { for (const [who, u, y, o] of [['woman', 64, 246], ['man2', 116, 243], ['woman2', 292, 244], ['man', 338, 248], ['elder', 384, 244], ['child', 260, 252, { k: 0.66 }]]) person(who, u, y, { face: u < x ? 1 : -1, nod: -0.02, h1: who === 'woman' || who === 'child' ? [26, -70] : undefined, ...o }); absalom(x, 260, { step, nod: look ? 0 : -0.06 }, 44); }); };
  const streetS = ({ now, p }) => { const v = cam(p, now); crowdStreet(v, now, 'day', lerp(20, 226, p.go), moving(p.go) ? now * 5 : null, 0); };
  const hair = ({ now, p }) => { const v = cam(p, now); D.chamber(v, now, { time: 'day', bed: 0 }); lens(v, 1, () => { D.stool(118, 246); absalom(118, 246, { sit: 1, seat: 24, nod: 0.04, h1: [18, -34] }, 6); person('maid', 78, 248, { h1: [26, -76], h2: [22, -74] });
      const a = lerp(-0.18, 0.02, p.tip) + Math.sin(now * 1.3) * 0.015, cx = 244, y = 158, w = 46, L1 = [cx - Math.cos(a) * w, y - Math.sin(a) * w], R1 = [cx + Math.cos(a) * w, y + Math.sin(a) * w]; box(190, 226, 108, 7, '#8f5634', 2); box(198, 232, 6, 18, '#6d3f27'); box(284, 232, 6, 18, '#6d3f27'); limb([[cx, 226], [cx, y - 4]], '#c9a04a', 4); limb([[cx - 12, 226], [cx + 12, 226]], '#c9a04a', 5); limb([L1, R1], '#c9a04a', 4); oval(cx, y, 4.4, 4.4, '#f0b451');
      for (const [[x, yy], hairy] of [[L1, 1], [R1, 0]]) { limb([[x, yy], [x - 16, yy + 38]], '#c9a04a', 1.2); limb([[x, yy], [x + 16, yy + 38]], '#c9a04a', 1.2); if (hairy) { oval(x, yy + 33, 15, 8, '#3a1f18'); oval(x - 6, yy + 29, 9, 6, '#4b2a1e'); oval(x + 7, yy + 30, 8, 6, '#5c3426'); limb([[x - 14, yy + 34], [x - 20, yy + 48], [x - 16, yy + 58]], '#3a1f18', 3.4); limb([[x + 12, yy + 35], [x + 18, yy + 50]], '#4b2a1e', 3); } else for (const [u, d, r] of [[-7, 33, 7], [7, 33, 7], [0, 26, 7]]) oval(x + u, yy + d, r, r * 0.8, '#8c8a88'); poly([[x - 19, yy + 37], [x + 19, yy + 37], [x + 11, yy + 45], [x - 11, yy + 45]], '#e0b060'); } person('absman2', 324, 250, { face: -1, nod: 0.2, h1: [26, -66] }); }); };
  const seat = ({ now, p }) => { const v = cam(p, now); D.hall(v, now, { time: 'dusk' }); lens(v, 1, () => { person('guard', 60, 242); person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.2, nod: 0.5, h1: [24, -50], h2: [20, -46], breath: Math.sin(now) * 0.5 }); }); };
  const home = ({ now, p }) => { const v = cam(p, now); facade(v, now, { time: 'day', open: 1, c: '#dfc39c', wood: '#4f6f8f', side: 2 }); lens(v, 1, () => { const r = now * 3.6, X = (n) => 118 + Math.sin(now * 0.7 + n) * 22; for (const [n, who] of [[0, 'boy1'], [2.1, 'boy2'], [4.2, 'child']]) person(who, X(n) - 26 + n * 14, 250 + n * 2, { k: 0.6 + n * 0.02, face: Math.cos(now * 0.7 + n) > 0 ? 1 : -1, step: r + n }); absalom(206, 250, { lean: 0.2, nod: 0.3, h1: [32, -52] }, 44); person('littletamar', 254, 254, { k: 0.62, face: -1, nod: -0.14, h1: [27, -80 + Math.sin(now * 2) * 2] }); for (const [u, c] of [[-24, '#c2506a'], [-17, '#4f8fae'], [-10, '#7a4f8f']]) limb([[247.6, 254 + u * 0.62 - 1], [259.4, 254 + u * 0.62 - 1]], c, 2.2); }); };
  const wait = ({ s, now, p }) => { const v = cam(p, now), time = ['dawn', 'dusk', 'night', 'dawn', 'dusk', 'night'][Math.min(5, Math.floor(s / 1.4))], t = D.tone(time); D.roof(v, now, { time }); lens(v, 0.8, () => { box(300, 110, 120, 86, t('#dcc7a0')); D.merlons(298, 420, 112, 0.9, t('#dcc7a0')); for (const x of [320, 354, 388]) box(x, 132, 13, 20, time === 'dawn' ? t('#5a4334') : '#ffcf82', 1); }); lens(v, 1, () => { box(-1600, ROOF.wall - 5, 3600, 7, t('#efddb6'), 1); box(-1600, ROOF.wall + 2, 3600, 36, t('#d9c197')); absalom(160, 244, { nod: 0.04, h1: [28, -46], h2: [24, -46], breath: Math.sin(now) * 0.6 }, 44); }); };

  // ── 请不来的约押，和他的大麦地 ──
  const joabS = ({ now, p, B }) => { const v = cam(p, now), two = B.set === 'joabTwo'; facade(v, now, { time: two ? 'dusk' : 'day', open: 1, c: '#c9b494', d: '#a9926e', wood: '#6a4a3a' }); lens(v, 1, () => { const q = Math.max(0, p.back * 2 - 1); person('joab', 214, 246, { face: -1, nod: -0.06, h1: [32, -72], h2: [12, -48] }); person(two ? 'absman2' : 'absman', lerp(150, two ? 120 : 84, q), 252, { face: q > 0.02 ? -1 : 1, step: moving(q) ? now * 5 : null, nod: q > 0.02 ? 0.24 : 0.06, h1: q > 0.02 ? undefined : [28, -54] }); if (two) { person('soldier', 280, 246, { face: -1 }); } }); };
  const barley = (now, x0, x1, y, h, burnt = -9999) => { for (let x = x0; x < x1; x += 10) { const i = Math.abs(Math.round(x / 10)) % 200, w = Math.sin(now * 1.4 + x * 0.03) * 4, yy = y + RN[i + 50] * 6; if (x < burnt) { limb([[x, yy], [x + 1, yy - h * 0.2]], '#3a2a2a', 3); continue; } limb([[x, yy], [x + w, yy - h * (0.8 + RN[i] * 0.3)]], i % 2 ? '#d8b04e' : '#e6c768', 3); oval(x + w, yy - h * (0.86 + RN[i] * 0.3), 2.8, 7, '#f0d684', 0.2); } };
  const over = ({ now, p }) => { const v = cam(p, now); S.sky('day', v, now, { sun: [80, 40, 15], hills: ['#a9b596', '#8c9f78'], y: 150 }); lens(v, 0.8, () => { S.flat(150, '#b9a468'); poly([[60, 158], [330, 152], [560, 176], [560, 230], [20, 230]], '#c9a044'); for (let r = 0; r < 5; r++) barley(now + r, 40 - r * 6, 470, 170 + r * 11, 15 + r * 2); limb([[40, 160], [10, 236]], '#8c7a6a', 6); S.house(420, 170, 0.9); }); lens(v, 1, () => { box(-1600, 200, 3600, 40, '#d9c197'); box(-1600, 195, 3600, 7, '#efddb6'); box(-1600, 238, 3600, 900, '#cdb48a'); limb([[-1600, 239], [2000, 239]], '#a58a60', 2); absalom(166, 250, { lean: 0.04, h1: p.point > 0.4 ? [38, -86] : [14, -48] }, 44); person('absman', 104, 252, { nod: 0.04 }); person('absman2', 62, 250); }); };
  /** 田里的一簇火。不用 blaze：它每簇带一团光，十几簇叠起来会把火苗盖白 */
  const flame = (x, y, w, h, t) => { for (const [k, c] of [[1, '#d9481f'], [0.7, '#f59a3a'], [0.38, '#ffe19a']]) { const a = Math.sin(t * 5 + x) * 5 * k, hh = h * k * (0.88 + 0.12 * Math.sin(t * 7 + x)); g.beginPath(); g.moveTo(x - (w / 2) * k, y); g.quadraticCurveTo(x - w * 0.55 * k, y - hh * 0.45, x + a, y - hh); g.quadraticCurveTo(x + w * 0.6 * k, y - hh * 0.4, x + (w / 2) * k, y); g.closePath(); g.fillStyle = c; g.fill(); } };
  const burn = ({ s, now, p }) => { const v = cam(p, now), f = p.fire, big = f > 0.2, x1 = lerp(100, 340, f); S.sky(big ? 'night' : 'dusk', v, now, { sun: big ? null : [330, 120, 17], hills: big ? ['#2c2a4c', '#241f3a'] : ['#7a4a52', '#5a3440'] }); lens(v, 1, () => { S.flat(210, big ? '#5a4034' : '#a8804a'); if (big) glow(x1 - 30, 200, 260, 0.42, '255,130,60'); for (let r = 0; r < 3; r++) barley(now + r, -260, 720, 228 + r * 11, 34, big ? x1 - 80 : -9999);
      if (big) { for (let n = 0; n < 12; n++) { const x = x1 - 120 + n * 16; flame(x, 254 - ((n * 2) % 3) * 9, 36, 56 + 46 * Math.sin(n * 1.7) ** 2, now + n); } for (let n = 0; n < 12; n++) { const u = (((now * 0.16 + n / 12) % 1) + 1) % 1; oval(x1 - 60 - u * 150 + RN[n] * 60, 200 - u * 170, 14 + u * 34, 10 + u * 22, `rgba(120,96,104,${0.34 * (1 - u)})`); } }
      if (!big || f < 0.45) for (const [who, x, e] of [['absman', 62, 0], ['absman2', 122, 1]]) { person(who, x, 262, { lean: 0.26, nod: 0.2, h1: [36, -44] }); limb([[x + 36, 218], [x + 56, 226]], '#6d3f27', 4); blaze(x + 58, 230, 12, 22, now + e); } }); };
  const yard = ({ now, p }) => { const v = cam(p, now), C = p.come; D.chamber(v, now, { time: 'day', bed: 0 }); lens(v, 1, () => { box(60, 64, 64, 68, '#c9a08a'); g.save(); g.beginPath(); g.rect(60, 64, 64, 68); g.clip(); box(60, 116, 64, 16, '#3f2e2c'); for (let n = 0; n < 7; n++) { const u = (((now * 0.12 + n / 7) % 1) + 1) % 1; oval(74 + RN[n] * 34 + u * 12, 118 - u * 60, 7 + u * 13, 6 + u * 9, `rgba(74,60,62,${0.6 * (1 - u)})`); } g.restore(); for (let q = 0; q < 6; q++) limb([[65.5 + q * 10.6, 116], [65.5 + q * 10.6, 132]], '#dcc7a0', 3); box(58, 112, 68, 4, '#dcc7a0', 1);
      D.stool(262, 246); absalom(lerp(262, 246, p.near), 246, { face: -1, sit: C > 0.94 || p.near > 0 ? 0 : 1, seat: 24, lean: 0.04 + 0.08 * p.near, nod: 0, h1: p.near > 0.4 ? [20, -70] : C > 0.94 ? [28, -56 + Math.sin(now * 2.2) * 2] : undefined }, 44); person('joab', lerp(-70, 178, C), 250, { step: moving(C) ? now * 7 : null, lean: p.near > 0.4 ? 0 : 0.1, nod: p.near > 0.4 ? 0.1 : 0, h1: C > 0.9 && p.near < 0.4 ? [-26, -84 + Math.sin(now * 3) * 3] : undefined }); }); };
  const tell = ({ now, p }) => { const v = cam(p, now), C = p.come; D.hall(v, now, { time: 'day' }); lens(v, 1, () => { person('guard', 50, 242); person('joab', lerp(-50, 214, C), 250, { step: moving(C) ? now * 5.6 : null, lean: 0.06, h1: C > 0.9 ? [-24, -70 + Math.sin(now * 2.2) * 3] : undefined }); person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.14, nod: 0.06, h1: C > 0.95 ? [36, -62] : [26, -46] }); }); };
  const end = ({ now, p }) => { const v = cam(p, now), C = p.come, Bw = p.bow, Q = p.down; D.hall(v, now, { time: 'dusk' }); lens(v, 1, () => { const walk = Math.min(1, C * 1.7), low = cl((Bw - 0.6) / 0.38), ax = lerp(-50, 176, walk);
      if (walk < 1) absalom(ax, 252, { step: now * 5 }, 44); else if (low < 0.04) absalom(ax, 252, { nod: 0.2 }, 44); else absalom(ax, 252, mix(KNEEL, p.kiss > 0.5 ? { ...KNEEL, lean: 0.2, nod: 0.05, h1: [22, -34], h2: [18, -32] } : BOW, low), 44);
      const u = Math.min(1, Q * 1.4), dx = lerp(300, 226, u), dy = lerp(HALL.dais, 252, cl((u - 0.2) * 2.4)), k = cl((Q - 0.72) / 0.26); if (Q < 0.02) person('davidking', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.1, nod: 0.2, h1: [26, -46] }); else person('davidking', dx, dy, { face: -1, step: moving(u) ? now * 4.6 : null, lean: 0.1 + 0.66 * k, nod: 0.1 + 0.16 * k, h1: k > 0.3 ? [46, -34] : undefined, h2: k > 0.3 ? [40, -30] : undefined }); }); };
  const last = ({ now, p }) => { const v = cam(p, now); crowdStreet(v, now, 'dusk', lerp(60, 200, p.go), moving(p.go) ? now * 4.6 : null, 1); };

  return { roof, geshur, tekoa, plan, dress: plan, court, courtOath: court, courtTurn: court, courtLast: court, courtJoab: court, hand, field, brothers: field, clan, coal, water, hill, ride: rideS, gate, apart, road, street: streetS, hair, seat, home, wait, joab: joabS, joabTwo: joabS, over, burn, burnBig: burn, yard, yardSay: yard, tell, end, last };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
