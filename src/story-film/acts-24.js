// 使徒行传第 24 章「讲成故事」：十二天的案子，总督拖了两年
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { AUDIENCE, caesarea } from './acts-stage.js';

const HX = 15, HY = -45;
const HALL = { cx: 180, cy: 146, z: 0.9, px: 150, pf: 1, hx: HX, hy: HY, gx: 4, gy: -42, ax: 0, tx: 214, tf: 1, tb: 0, tp: 0, topen: 0, back: 0, nod: 0, low: 0, fn: 0, fh: 0, go: 0, turn: 0 };
const START = {
  cell: { cx: 210, cy: 146, z: 0.85, night: 0, open: 0, face: -1, vx: 520, nod: 0, sit: 1, px: 214, gx: 520, run: 0, off: 0 },
  port: { cx: 230, cy: 140, z: 0.95, t: 0, ship: 70 }, portLate: { cx: 200, cy: 130, z: 1, t: 2, ship: -500 }, portNew: { cx: 170, cy: 140, z: 1, t: 1, ship: -160 },
  ride: { cx: 200, cy: 150, z: 0.9, go: 0 }, hall: { ...HALL, ax: -230 }, hall2: HALL, hall3: { ...HALL, tx: 84 },
  riot: { cx: 200, cy: 150, z: 0.9, wild: 0 }, temple: { cx: 200, cy: 130, z: 0.8 }, days: { cx: 110, cy: 146, z: 1.4, lit: 0 }, way: { cx: 200, cy: 150, z: 1.2, dawn: 0 },
  court: { cx: 200, cy: 150, z: 1, px: 60, shout: 0, busy: 0 }, council: { cx: 200, cy: 150, z: 0.85, cry: 0 },
  salon: { cx: 220, cy: 146, z: 0.85, px: 122, pf: 1, hx: HX, hy: HY, cup: 0, scale: 0, fear: 0, wave: 0, dim: 0 }, judge: { cx: 200, cy: 130, z: 0.8 },
  talk: { cx: 200, cy: 150, z: 0.9, palm: 0, up: 0 }, yard: { cx: 210, cy: 140, z: 0.85, go: 0, look: 0 },
};
export const BEATS = chain(START, [
  ['保罗在等人来告他', 'cell', 7, { cx: 190, cy: 150, z: 1.15 }],
  ['他关在海边的王府里', 'port', 8, { cx: 262, cy: 134, z: 1.05, ship: 168 }],
  ['第五天，人到了', 'hall', 8, { cx: -40, cy: 150, z: 1.05, ax: 0 }],
  ['坐在上面的是总督腓力斯', 'hall', 7, { cx: 322, cy: 132, z: 1.7 }],
  ['帖土罗先开口', 'hall', 7, { cx: 256, cy: 148, z: 1.35, tb: 0.62, topen: 0.6 }],
  ['他夸总督有远见', 'hall', 6, { cx: 226, cy: 144, z: 0.98, tb: 0.1, topen: 1, fn: 1 }],
  ['保罗站着等', 'hall', 6, { cx: 142, cy: 160, z: 1.9, topen: 0.5, tb: 0.3, fn: 0 }],
  ['帖土罗转过身来', 'hall', 6, { cx: 184, cy: 158, z: 1.5, tf: -1, tb: 0.05, topen: 0, tp: 1 }],
  ['我们发现这个人像瘟疫', 'riot', 7, { cx: 200, cy: 158, z: 1.2, wild: 1 }],
  ['旁边的人往后退了半步', 'hall2', 6, { cx: 100, cy: 156, z: 1.25, tf: -1, tp: 1, back: 1 }],
  ['第二条，他说保罗是', 'hall2', 7, { cx: 196, cy: 152, z: 1.75, tp: 0.75, back: 1 }],
  ['第三条最重', 'temple', 7, { cx: 215, cy: 130, z: 1.05 }],
  ['你亲自审问他', 'hall2', 6, { cx: 266, cy: 146, z: 1.3, pf: 1, tf: 1, tp: 0, topen: 1, back: 0 }],
  ['后面的人跟着点头', 'hall2', 6, { cx: 0, cy: 158, z: 1.55, nod: 1, topen: 0 }],
  ['腓力斯朝保罗点了一下头', 'hall3', 6, { cx: 322, cy: 128, z: 2, fn: 1 }],
  ['他只提了一件实在的事', 'hall3', 7, { cx: 160, cy: 152, z: 1.8, hx: 30, hy: -74, fn: 0 }],
  ['然后他数日子给总督听', 'days', 6, { cx: 120, cy: 150, z: 1.45, lit: 5 }],
  ['进城，上圣殿，被抓', 'days', 7, { cx: 200, cy: 146, z: 0.92, lit: 12 }],
  ['圣殿里，会堂里，街上', 'hall3', 7, { cx: 236, cy: 144, z: 1.05, hx: 31, hy: -52, gx: 18, gy: -46 }],
  ['说到这里，他本来可以停了', 'hall3', 6, { cx: 196, cy: 154, z: 1.6, px: 178, hx: HX, hy: HY, gx: 4, gy: -42 }],
  ['帖土罗不翻他的稿子了', 'hall3', 5, { cx: 70, cy: 156, z: 1.9, px: 178, turn: 1 }],
  ['他们说的那一派，他就在里面', 'way', 8, { cx: 210, cy: 140, z: 0.9, dawn: 1 }],
  ['那几个长老也在等', 'hall3', 7, { cx: 80, cy: 152, z: 1.12, px: 178, pf: -1, hx: 26, hy: -54 }],
  ['所以他尽力守着一样东西', 'hall3', 6, { cx: 182, cy: 168, z: 2.5, px: 178, pf: 1, hx: 13, hy: -62, gx: 10, gy: -58 }],
  ['他离开了好几年', 'court', 7, { cx: 190, cy: 154, z: 1.2, px: 196 }],
  ['他照规矩行过了洁净的礼', 'court', 6, { cx: 240, cy: 140, z: 0.8, px: 196 }],
  ['喊起来的是几个从亚西亚来的人', 'court', 7, { cx: 120, cy: 154, z: 1.2, shout: 1 }],
  ['大家都往门口看', 'hall3', 7, { cx: -150, cy: 146, z: 1.25, px: 178, pf: -1, turn: -1 }],
  ['那就问在场的人吧', 'council', 7, { cx: 230, cy: 148, z: 0.98 }],
  ['他等着他们说', 'hall3', 5, { cx: 14, cy: 160, z: 1.7, px: 178, pf: -1, low: 1 }],
  ['要是非说有', 'council', 7, { cx: 156, cy: 148, z: 1.7, cry: 1 }],
  ['他说完了。大厅里的人', 'hall3', 6, { cx: 200, cy: 142, z: 0.76, px: 178, low: 0 }],
  ['腓力斯心里是有数的', 'hall3', 7, { cx: 324, cy: 126, z: 2.3, px: 178 }],
  ['一边是大祭司', 'hall3', 7, { cx: 130, cy: 152, z: 1.1, px: 178 }],
  ['等千夫长吕西亚下来', 'hall3', 7, { cx: 276, cy: 142, z: 1.4, px: 178, fh: 1 }],
  ['他站起来，走了', 'hall3', 7, { cx: 330, cy: 138, z: 1, px: 178, fh: 0, go: 1 }],
  ['保罗被带回那间屋子', 'cell', 7, { cx: 224, cy: 156, z: 1.6, nod: 0.35, face: 1 }],
  ['不过腓力斯吩咐过', 'cell', 8, { cx: 260, cy: 152, z: 1.3, night: 1, open: 0.7, vx: 288, face: 1, nod: 0 }],
  ['吕西亚后来有没有下来', 'portLate', 6, { cx: 250, cy: 136, z: 1.1 }],
  ['过了几天，兵又来开门', 'cell', 6, { cx: 280, cy: 150, z: 1.2, open: 1, face: 1, gx: 322, sit: 0 }],
  ['屋里只有腓力斯和他的妻子', 'salon', 8, { cx: 300, cy: 146, z: 1.25 }],
  ['一个囚犯，站在', 'salon', 7, { cx: 150, cy: 152, z: 1.35 }],
  ['保罗讲的是公义', 'salon', 6, { cx: 160, cy: 132, z: 1.05, scale: 1, hx: 27, hy: -66 }],
  ['他讲节制', 'salon', 7, { cx: 272, cy: 172, z: 2.3, cup: 1 }],
  ['他讲「将来的审判」', 'judge', 8, { cx: 200, cy: 146, z: 1.1 }],
  ['腓力斯的手抖了一下', 'salon', 6, { cx: 296, cy: 158, z: 2.1, cup: 1, scale: 0, fear: 1 }],
  ['你现在先回去吧', 'salon', 6, { cx: 224, cy: 148, z: 1.15, cup: 1, fear: 0.6, wave: 1, hx: HX, hy: HY }],
  ['保罗走到门口', 'salon', 7, { cx: 170, cy: 148, z: 0.85, px: -40, wave: 0, fear: 1, dim: 1 }],
  ['后来他真的有空了', 'talk', 7, { cx: 208, cy: 152, z: 1.15 }],
  ['每次谈完，他都要等一等', 'talk', 7, { cx: 258, cy: 176, z: 2.2, palm: 1 }],
  ['保罗每次来，两只手都是空的', 'talk', 6, { cx: 140, cy: 172, z: 2.2, palm: 1, up: 1 }],
  ['谈完了，就送他回去', 'cell', 6, { cx: 270, cy: 150, z: 1.05, face: 1, open: 0 }],
  ['窗外的船走了一批', 'cell', 9, { cx: 112, cy: 116, z: 2.2, run: 1 }],
  ['「满了两年。」', 'cell', 5, { cx: 200, cy: 164, z: 2, run: 0, nod: 0.15, face: -1 }],
  ['有一天，院子里在搬箱子', 'yard', 8, { cx: 170, cy: 156, z: 1.1 }],
  ['走之前只要吩咐一声', 'yard', 7, { cx: 326, cy: 146, z: 1.15, look: 1 }],
  ['车轮声出了院子', 'yard', 8, { cx: 216, cy: 130, z: 0.95, go: 1, look: 0 }],
  ['新来的那一位', 'portNew', 7, { cx: 200, cy: 140, z: 1.15, ship: 60 }],
]);

const TIMES = ['day', 'dawn', 'dusk', 'night'];
const sets = (K) => {
  const { g } = K, C = caesarea(K), { A, mix, going, paul, soldier, seaView, doorway, poly, limb, box, oval, glow, put, wash, lens, person, sky, flat, cam } = C, F = AUDIENCE.floor;
  const bag = (x, y, k = 1) => put(x, y, k, () => { oval(0, -9, 10, 10, '#a5763f'); poly([[-5, -17], [5, -17], [8, -24], [-8, -24]], '#a5763f'); limb([[-6, -17], [6, -17]], '#f0d9a0', 2.4); });
  const goblet = (x, y, k = 1) => put(x, y, k, () => { poly([[-6, -15], [6, -15], [3, -6], [1, -4], [1, -1.6], [5, 0], [-5, 0], [-1, -1.6], [-1, -4], [-3, -6]], '#f0b451'); limb([[-6, -15], [6, -15]], '#ffdf95', 1.8); });
  const couch = (x, y) => put(x, y, 1, () => { for (const u of [-44, 44]) limb([[u, -16], [u, -1]], '#c4822c', 5); box(-52, -22, 104, 9, '#a5702c', 2); box(-50, -28, 100, 9, '#7a2f4a', 4); poly([[44, -24], [56, -58], [64, -58], [54, -18]], '#c4822c'); });
  const table = (x, y) => { for (const u of [-20, 18]) limb([[x + u, y - 22], [x + u * 1.2, y]], '#6d4a30', 3.6); box(x - 28, y - 26, 56, 5, '#a5764a', 2); limb([[x - 27, y - 25], [x + 27, y - 25]], '#e0b060', 1.4); };

  const hall = ({ s, now, p, B }) => {
    const v = cam(p, now); A.audience(v, now);
    lens(v, 1, () => {
      doorway(now); const F2 = AUDIENCE.dais, st = going(p, B, 'ax', now), gone = p.go > 0 ? ramp(s, 1.2, 5) : 0, up = p.go > 0 ? ramp(s, 0, 1.2) : 0;
      soldier(452, 236, { face: -1 });
      if (gone < 1) person('felix', AUDIENCE.seat + gone * 190, F2 + 20 * ramp(gone, 0.4, 0.8), { k: 1.03, face: up > 0.6 ? 1 : -1, sit: 1 - up, seat: 29, step: up > 0.9 ? now * 7 : null, nod: 0.05 + 0.16 * p.fn * (0.5 + 0.5 * Math.sin(now * 3.4)), breath: Math.sin(now * 1.3) * 0.5, h1: p.fh > 0.05 ? [lerp(17, 36, p.fh), lerp(-40, -66, p.fh)] : null });
      const nod = (i) => p.nod * 0.2 * (0.5 + 0.5 * Math.sin(now * 3.6 + i)) + 0.36 * p.low, look = p.turn < -0.5 ? -1 : 1;
      [['elder', -96, 236], ['councillor2', -62, 240], ['councillor', -28, 236], ['highpriest', 12, 242]].forEach(([w, x, y], i) => person(w, x + p.ax - 14 * p.back, y, { k: i === 3 ? 1.05 : 0.98, face: look, step: st === null ? null : st + i, nod: nod(i * 1.4), breath: Math.sin(now * 1.2 + i) * 0.5, h1: i === 3 ? [15, -52] : null }));
      soldier(p.px - 48 - 10 * p.back, 238, { k: 0.98 });
      paul(p.px, F, { face: p.pf < 0 ? -1 : 1, h1: [p.hx, p.hy], h2: [p.gx, p.gy], sag: p.hy < -60 && p.gy > -50 ? 6 : 9, breath: Math.sin(now * 1.3) * 0.6, step: going(p, B, 'px', now) });
      const o = p.topen, tp = p.tp, tx = p.tx + (p.tx > 150 ? p.ax * 1.25 : 0);
      person('tertullus', tx, F + 3, { k: 1.03, face: p.tf < 0 ? -1 : look < 0 && p.tx < 150 ? -1 : 1, step: st, lean: p.tb, nod: p.tx < 150 ? 0.3 * (1 - p.turn) * (1 - Math.abs(Math.min(0, p.turn))) : 0, breath: Math.sin(now * 1.5) * 0.5, h1: tp > 0.05 ? [lerp(8, 39, tp), lerp(-40, -72 + Math.sin(now * 3) * 1.5, tp)] : o > 0.05 ? [lerp(8, 33, o), lerp(-40, -60 + Math.sin(now * 2) * 3, o)] : null, h2: o > 0.05 ? [lerp(-5, 22, o), lerp(-40, -50 - Math.sin(now * 2) * 3, o)] : null });
    });
  };
  const talkRoom = (v, now, night) => {
    const N = (a, b) => mix(a, b, night); wash([N('#9a5a4a', '#33182c'), N('#b87a5c', '#4f2436')]);
    lens(v, 0.9, () => {
      box(-1600, -900, 3600, 912, N('#7a4a3c', '#22142a')); box(-1600, 8, 3600, 6, '#d99a3c');
      for (let n = -7; n < 12; n++) { const x = n * 124 - 20; box(x, 34, 106, 130, N('#a8483f', '#5e2433'), 1); g.strokeStyle = N('#f0cf8a', '#a8763c'); g.lineWidth = 2; g.strokeRect(x + 7, 41, 92, 116); if (n !== 1) put(x + 53, 108, 0.8, () => { const c = N('#f3dfae', '#b8854a'); limb([[0, 26], [0, -26]], c, 2); for (let q = 0; q < 4; q++) for (const e of [-1, 1]) oval(e * 9, 16 - q * 13, 8, 3.4, c, -e * 0.6); oval(0, -30, 4, 5, c); }); }
      box(-1600, 176, 3600, 52, N('#6d3038', '#38182c')); box(-1600, 174, 3600, 4, N('#f0b451', '#a8763c'));
    });
    lens(v, 1, () => { flat(228, N('#c9a888', '#4a2c40')); limb([[-1600, 229], [1900, 229]], 'rgba(40,16,24,.4)', 2.4); for (let n = -14; n < 22; n++) limb([[n * 60, 231], [(n * 60 - 200) * 1.7 + 200, 330]], 'rgba(40,16,24,.22)', 1.4); box(236, 238, 190, 26, N('#a83f4a', '#6a2438'), 3); limb([[238, 261], [424, 261]], '#e0a040', 2); });
  };
  const salon = ({ now, p, B }) => {
    const v = cam(p, now); talkRoom(v, now, 1);
    lens(v, 1, () => {
      // 门在左边
      box(-104, 92, 70, 138, '#1c1024'); box(-110, 86, 82, 7, '#a8763c'); 
      if (p.scale > 0.02) { const t = Math.sin(now * 0.7) * 0.09; C.fade(p.scale, () => put(168, 78, 1, () => { limb([[0, -34], [0, 44]], '#2c1220', 6); put(0, -26, 1, () => { limb([[-48, 0], [48, 0]], '#2c1220', 5); }, t); for (const e of [-1, 1]) { const x = e * 48 * Math.cos(t), y = -26 + e * 48 * Math.sin(t); limb([[x, y], [x - 15, y + 36]], '#2c1220', 1.8); limb([[x, y], [x + 15, y + 36]], '#2c1220', 1.8); g.beginPath(); g.moveTo(x - 19, y + 36); g.quadraticCurveTo(x, y + 54, x + 19, y + 36); g.closePath(); g.fillStyle = '#2c1220'; g.fill(); } })); }
      glow(204, 138, 190, 0.62 - 0.2 * p.dim); limb([[204, 238], [204, 140]], '#c98a2c', 4); for (const e of [-1, 1]) limb([[204, 232], [204 + e * 13, 241]], '#c98a2c', 4); C.oil(203, 139, 1.4, now, 1 - 0.25 * p.dim);
      couch(326, 240); const f = p.fear, sh = Math.sin(now * 21) * 1.1 * f;
      person('drusilla', 350, 240, { k: 0.98, face: -1, sit: 1, seat: 29, breath: Math.sin(now * 1.1) * 0.5, nod: 0.1 });
      const h = p.wave > 0.05 ? [lerp(22, 35, p.wave), lerp(-34, -76, p.wave)] : p.cup < 0.96 ? [lerp(23, 34, p.cup), lerp(-52, -31, p.cup)] : [lerp(33, 20, f) + sh, lerp(-30, -40, f) + sh * 0.7];
      person('felix', 304, 242, { k: 1.03, face: -1, sit: 1, seat: 28, lean: -0.14 * f, nod: 0.1 + 0.12 * f * (1 - p.dim), breath: Math.sin(now * (1.3 + 2 * f)) * (0.5 + 0.7 * f), h1: h, h2: [14 + sh, -38] });
      table(258, 248); goblet(p.cup < 0.96 ? 304 - h[0] * 1.03 : 266, p.cup < 0.96 ? 242 + h[1] * 1.03 + 6 : 222, 1); oval(248, 221, 9, 2.6, '#e0b060'); for (const u of [-4, 1, 5]) oval(248 + u, 218, 3, 3, '#7a2f5a');
      const st = going(p, B, 'px', now); paul(p.px, 244, { face: st !== null && p.px > (B.p.px ?? 0) ? -1 : 1, step: st, h1: [p.hx, p.hy], breath: Math.sin(now * 1.3) * 0.6 });
    });
    if (p.dim > 0.01) A.dim(0.16 * p.dim);
  };
  const talk = ({ now, p }) => {
    const v = cam(p, now); talkRoom(v, now, 0.25);
    lens(v, 1, () => {
      const w = p.palm, u = p.up; table(204, 248); box(100, 220, 46, 6, '#8a5c3c', 2); for (const q of [104, 138]) box(q, 226, 5, 18, '#6b4530');
      paul(122, 244, { sit: 1, seat: 27, h1: [lerp(22, 30, u), lerp(-36, -56, u)], h2: [lerp(14, 15, u), lerp(-34, -53, u)], sag: 10, breath: Math.sin(now * 1.2) * 0.6 });
      couch(312, 240); goblet(222, 222, 0.9);
      person('felix', 288, 242, { k: 1.03, face: -1, sit: 1, seat: 28, lean: 0.2 * w, h1: w > 0.05 ? [lerp(24, 42, w), lerp(-38, -36, w)] : [27 + Math.sin(now * 1.8) * 3, -58 + Math.sin(now * 2.3) * 3], breath: Math.sin(now * 1.2) * 0.5 });
    });
  };
  return {
    hall, hall2: hall, hall3: hall, salon, talk,
    port: ({ now, p }) => C.port(cam(p, now), now, { time: TIMES[Math.round(p.t)], ship: p.ship }),
    portLate: ({ now, p }) => C.port(cam(p, now), now, { time: 'dusk', ship: p.ship }), portNew: ({ now, p }) => C.port(cam(p, now), now, { time: 'dawn', ship: p.ship }),
    cell: ({ s, now, p, B }) => {
      const v = cam(p, now), run = p.run > 0.5 || B.p.run ? 1 : 0; C.cell(v, now, { night: p.night, open: p.open, year: run ? cl(s / 8.4) * 4 : 0, off: run ? s * 0.34 : 0, ships: run ? 3 : 2 });
      lens(v, 1, () => { if (p.gx < 500) soldier(p.gx, 244, { face: -1 }); paul(p.px + 26 * (1 - p.sit), 244, { face: p.face < 0 ? -1 : 1, sit: p.sit, seat: 25, nod: p.nod, h1: p.sit > 0.5 ? [22, -36] : [HX, HY], h2: p.sit > 0.5 ? [13, -34] : [4, -42], breath: Math.sin(now * 1.2) * 0.6 }); if (p.vx < 500) { const st = going(p, B, 'vx', now); person('friend', p.vx, 246, { face: -1, step: st, h1: [26, -48], h2: [20, -44] }); put(p.vx - 28, 208, 1, () => { limb([[-13, -3], [-8, -20], [8, -20], [13, -3]], '#8a5a34', 2.6); for (const u of [-7, 1, 8]) oval(u, -5, 7, 4.6, '#d9a35c'); poly([[-16, -4], [16, -4], [11, 11], [-11, 11]], '#b98a4a'); limb([[-14, 2], [14, 2]], '#8a5a34', 1.6); if (st === null) for (let n = 0; n < 3; n++) limb([[-7 + n * 7, -14], [-9 + n * 7 + Math.sin(now * 2 + n) * 3, -23], [-6 + n * 7, -31]], 'rgba(255,244,224,.45)', 2); }); } });
    },
    ride: ({ now, p }) => {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 26, 13], hills: ['#262c58', '#1b204a'], y: 190 });
      lens(v, 1, () => {
        flat(214, '#1a1c40'); poly([[-1500, 232], [1900, 232], [1900, 262], [-1500, 262]], '#2b2c56'); const sc = (now * 46) % 90; for (let n = -10; n < 16; n++) limb([[n * 90 - sc, 246 + (n % 3) * 5], [n * 90 - sc + 20, 246 + (n % 3) * 5]], '#454a7c', 2);
        for (let n = 0; n < 12; n++) S2(n); C.steed(190, 240, 0.98, now * 3, '#8a7f98', '#645a78'); paul(192, 212, { k: 0.86, sit: 1, seat: 14, h1: [24, -34], h2: [18, -32] });
        for (const x of [60, 318]) { C.steed(x, 244, 0.94, now * 3 + x, '#6e6484', '#4e4668'); person('roman', x + 2, 218, { k: 0.84, sit: 1, seat: 14, h1: [26, -34] }); }
      });
      function S2(n) { C.soldier(-120 + n * 52, 230 + Math.sin(now * 7 + n * 2) * 1.2, 1.5, '#4c4270', '#7a6a88'); }
    },
    riot: ({ now, p }) => { const v = cam(p, now); A.city(v, now, { time: 'dusk', temple: 1, folk: 0 }); lens(v, 0.9, () => A.crowd(-220, 620, 222, 26, now, { k: 1.35, time: 'dusk', arms: p.wild, seed: 12, spread: 20 })); lens(v, 1, () => { for (const [x, w, f] of [[84, 'citizen2', 1], [146, 'man', 1], [262, 'man2', -1], [326, 'councillor2', -1]]) { const t = Math.sin(now * 5 + x) * 6; person(w, x, 250, { k: 0.92, face: f, lean: 0.12, h1: [lerp(8, 24, p.wild), lerp(-40, -108 + t, p.wild)], h2: [lerp(-5, 26, p.wild), lerp(-40, -72 - t, p.wild)] }); } }); },
    temple: ({ now, p }) => { const v = cam(p, now); A.gate(v, now, { time: 'day', open: 0 }); },
    days: ({ now, p }) => {
      const v = cam(p, now); wash(['#1a1630', '#2f2444', '#4a3450']);
      lens(v, 1, () => { box(-1600, 190, 3600, 12, '#8a6a58', 1); box(-1600, 202, 3600, 900, '#3a2a44'); for (let n = -20; n < 30; n++) limb([[n * 66 + 20, 204], [n * 66 + 20, 330]], 'rgba(10,6,20,.3)', 2); glow(40 + p.lit * 14, 176, 60 + p.lit * 16, 0.3); for (let n = 0; n < 12; n++) { const on = cl(p.lit - n); C.oil(24 + n * 32, 189, 1.25, now + n * 0.7, on); if (on > 0.4) limb([[31 + n * 32, 168], [31 + n * 32 + Math.sin(now * 2 + n) * 2, 158]], 'rgba(255,226,160,.25)', 2); } });
    },
    way: ({ now, p }) => {
      const v = cam(p, now); A.skyline; sky('night', v, now, { hills: ['#2a2f60', '#20244e'], y: 176 }); if (p.dawn > 0.02) C.fade(p.dawn * 0.85, () => sky('dawn', v, now, { sun: [262, 150, 18], hills: ['#8a6a86', '#6a5074'], y: 176 }));
      lens(v, 1, () => { flat(182, mix('#1d2046', '#8a6f5c', p.dawn)); poly([[252, 182], [270, 182], [262, 196], [322, 212], [308, 232], [160, 262], [150, 340], [-120, 340], [20, 262], [214, 226], [222, 212], [238, 198]], mix('#4b4a78', '#f0d9a6', p.dawn));
        const P = [[262, 183], [254, 196], [276, 212], [240, 230], [120, 256], [40, 300]]; for (let n = 0; n < 22; n++) { const u = ((((n / 22 + now * 0.012) % 1) + 1) % 1) * 5, i = Math.min(4, Math.floor(u)), f = u - i, q = 5 - i, x = lerp(P[q][0], P[q - 1][0], f) + (RN[n] - 0.5) * lerp(8, 60, (q - f) / 5), y = lerp(P[q][1], P[q - 1][1], f), k = lerp(0.3, 1.9, (y - 183) / 117); A.little(x, y, k, mix(['#7a6a9a', '#5a7a8a', '#9a7a5a'][n % 3], ['#c9a46a', '#7fa08a', '#b8705a'][n % 3], p.dawn), { face: 1, wrap: n % 3 ? null : '#d9c9a8' }); if (n % 3 === 0) glow(x + 6 * k, y - 14 * k, 18 * k, 0.8 * (1 - p.dawn * 0.7)); } });
    },
    court: ({ now, p, B }) => {
      const v = cam(p, now); A.portico(v, now); const q = p.shout;
      lens(v, 1, () => { const st = going(p, B, 'px', now); paul(p.px, 244, { free: 1, step: st, h1: [16, -40], h2: null, face: q > 0.5 ? -1 : 1 }); bag(p.px + 17, 220, 0.9); if (q < 0.3) { person('elder', 330, 238, { face: -1, k: 0.96 }); } 
        [['citizen2', -20, 1], ['parthian', 26, 1], ['cretan', 74, 1]].forEach(([w, x, f], i) => { const t = Math.sin(now * 5 + i) * 3; if (q > 0.02 || p.cx < 100) person(w, x - (1 - q) * 330, 246 - (i % 2) * 4, { face: f, step: q < 0.98 ? now * 9 + i : null, lean: 0.14, h1: [lerp(8, 38, q), lerp(-40, -70 + t, q)], h2: i === 1 ? [18, lerp(-40, -108 - t, q)] : null }); }); });
    },
    council: ({ now, p }) => { const v = cam(p, now), c = p.cry; A.council(v, now, { seated: 8 }); lens(v, 1, () => { person('highpriest', 336, 218, { face: -1, sit: 1, seat: 29, k: 1.03, breath: Math.sin(now * 1.2) * 0.5 }); paul(156, 244, { free: 1, h1: [lerp(16, 25, c), lerp(-44, -108, c)], h2: [lerp(5, -14, c), lerp(-42, -50, c)], breath: Math.sin(now * 2) * 0.7 }); person('tguard', 104, 242, { h1: [15, -58] }); }); },
    judge: ({ now, p }) => {
      const v = cam(p, now); wash(['#0c0a1c', '#191430', '#2a2042']);
      lens(v, 1, () => { flat(236, '#211a38'); C.above(214, 212, 1, now); put(214, 214, 1, () => { for (let n = 0; n < 4; n++) box(-96 + n * 14, 8 - n * 10 + 12, 192 - n * 28, 11, mix('#5a4a66', '#d9c6a0', n / 3), 1); put(0, -8, 1.7, () => { box(-21, -30, 42, 7, '#f3e6c6', 2); for (const u of [-1, 1]) limb([[u * 15, -24], [-u * 15, -2]], '#cbb68c', 4.4); for (const u of [-20, 20]) { limb([[u, -28], [u, -45]], '#e8d6ac', 4); } limb([[-20, -45], [-20, -45]], '#f0b451', 5); limb([[20, -45], [20, -45]], '#f0b451', 5); }); }); person('felix', 92, 262, { k: 0.74, face: 1, nod: -0.16, breath: Math.sin(now * 2) * 0.8 }); poly([[80, 264], [104, 264], [30, 288], [-14, 288]], 'rgba(6,4,18,.5)'); });
    },
    yard: ({ s, now, p, B }) => {
      const v = cam(p, now), G = B.p.go ? 1 : 0, m = G * ramp(s, 0, 1) * s * 46, st = G && s < 7.9 ? now * 7 : null; sky('day', v, now, { hills: null, sun: [40, 10, 14] });
      lens(v, 0.9, () => { box(-1600, 26, 3600, 230, '#dcc49c'); for (let r = 0; r < 9; r++) limb([[-1600, 48 + r * 22], [1900, 48 + r * 22]], 'rgba(120,86,56,.14)', 1.4); box(-1600, 16, 3600, 12, '#c06a48'); });
      lens(v, 1, () => {
        box(-150, 72, 116, 164, '#b99c72'); box(-134, 88, 84, 148, '#a9cdd4'); seaView(-134, 88, 84, 140, now, { ships: 1 }); 
        box(300, 40, 74, 70, '#8d7052', 2); box(307, 47, 60, 56, '#4a3a3c'); g.save(); g.beginPath(); g.rect(307, 47, 60, 56); g.clip(); paul(338, 158, { face: -1, k: 1, h1: [18, -62], h2: [8, -60] }); g.restore(); limb([[322, 47], [322, 103]], '#5f4a3a', 3); limb([[352, 47], [352, 103]], '#5f4a3a', 3); box(294, 104, 86, 8, '#eed9b0', 1);
        box(408, 120, 66, 114, '#8d7052'); box(415, 128, 52, 106, '#6d4a2c'); for (const y of [146, 180, 214]) limb([[415, y], [467, y]], '#3f3a40', 4); soldier(398, 238, { face: -1 });
        flat(234, '#d3b98e'); for (let n = -10; n < 16; n++) limb([[n * 70, 238], [(n * 70 - 200) * 1.6 + 200, 320]], 'rgba(110,76,50,.18)', 1.4);
        const X = 128 - m * 1.25, roll = -m * 0.05; C.donkey(X - 74, 252, 1.15, now, { face: -1, go: st === null ? 0 : 1 }); limb([[X - 92, 214], [X - 20, 222]], '#6b4530', 4); box(X - 40, 216, 96, 9, '#8a5c3c', 1); for (const [u, w, h, c] of [[-34, 34, 24, '#7a4a34'], [4, 40, 28, '#8f5f3a'], [-16, 34, 20, '#a5764a']]) { const y = u === -16 ? 216 - 24 - 20 : 216 - h; box(X + u, y, w, h, c, 2); limb([[X + u, y + 7], [X + u + w, y + 7]], '#e0b060', 2); } put(X + 14, 236, 1, () => { oval(0, 0, 19, 19, '#5f3f28'); oval(0, 0, 14, 14, '#b98a5a'); for (let n = 0; n < 6; n++) limb([[0, 0], [Math.cos(n * 1.047) * 15, Math.sin(n * 1.047) * 15]], '#5f3f28', 2.6); oval(0, 0, 4, 4, '#5f3f28'); }, roll);
        const lk = p.look > 0.5; if (G < 0.02) { const u = 0.5 + 0.5 * Math.sin(now * 1.1); person('servant', 206, 250, { face: -1, h1: [26, -50 - u * 6], h2: [18, -46 - u * 6] }); box(172, 178 - u * 6, 28, 20, '#8f5f3a', 2); limb([[172, 184 - u * 6], [200, 184 - u * 6]], '#e0b060', 2); }
        person('felix', 258 - m * 1.1, 254, { face: lk ? 1 : -1, step: st, nod: lk ? -0.1 : 0.06, h1: lk ? [14, -48] : null }); person('drusilla', 300 - m * 1.1, 256, { face: -1, step: st === null ? null : st + 1, k: 0.98 });
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
