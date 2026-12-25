// 使徒行传第 25 章「讲成故事」：山路上的埋伏，和一句收不回的话
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { AUDIENCE, caesarea } from './acts-stage.js';

const HX = 15, HY = -45;
const COURT = { cx: 170, cy: 146, z: 0.85, px: 150, pf: 1, hx: HX, hy: HY, gx: 4, gy: -42, pn: 0, guard: 1, fx: 262, ff: -1, fs: 0, fp: 0, sh: 0, al: 0, ah: 0, as: 0, an: 0, hush: 0, drag: 0, eyes: 0, stand: 0, lone: 0, leave: 0 };
const RING = { cx: 170, cy: 148, z: 0.9, ax: 0, rage: 0, quiet: 0, hx: HX, hy: HY, gx: 4, gy: -42, pf: 1, turn: 0, fh: 0, tired: 0, up: 0, hud: 0 };
const TALK = { cx: 200, cy: 148, z: 0.9, sit: 1, gx: 0, fh: 0, open: 0, cup: 1, muse: 0 };
const ROAD = { cx: 200, cy: 146, z: 0.9, show: 0, px: -400 };
const START = {
  climb: { cx: 190, cy: 150, z: 1 }, cell: { cx: 200, cy: 150, z: 1, nod: 0 }, jeru: { cx: 200, cy: 150, z: 0.95, ask: 0, tell: 0 }, road: ROAD, roadLate: { ...ROAD, show: 1 }, roadPaul: { ...ROAD, px: -40, show: 0 },
  ring: { ...RING, ax: -260 }, ring2: RING, forty: { cx: 200, cy: 150, z: 0.9 }, voyage: { cx: 200, cy: 140, z: 0.85, ship: 60 }, gaze: { cx: 200, cy: 140, z: 0.85 },
  desk: { cx: 200, cy: 150, z: 1.1 }, meet: { ...TALK, sit: 0, gx: 190 }, dine: TALK, dineLate: TALK, tomb: { cx: 200, cy: 150, z: 0.9, lit: 0 }, parade: { cx: 200, cy: 146, z: 0.9, go: 0 }, full: { ...COURT, px: -190 },
};
export const BEATS = chain(START, [
  ['新总督名叫非斯都', 'climb', 7, { cx: 215, cy: 156, z: 1.2 }],
  ['海边的那间屋子里', 'cell', 7, { cx: 268, cy: 154, z: 1.4 }],
  ['耶路撒冷的祭司长和首领们', 'jeru', 8, { cx: 190, cy: 152, z: 1.12 }],
  ['他们求他给个情面', 'jeru', 7, { cx: 206, cy: 154, z: 1.8, ask: 1 }],
  ['有一件事他们没有告诉他', 'road', 8, { cx: 290, cy: 172, z: 1.45, show: 0.28 }],
  ['「他们打算埋伏在', 'road', 7, { cx: 306, cy: 176, z: 1.75, show: 1 }],
  ['非斯都没有答应', 'jeru', 7, { cx: 250, cy: 146, z: 2, ask: 0 }],
  ['你们当中有权位的人', 'jeru', 7, { cx: 180, cy: 150, z: 1.25, tell: 1 }],
  ['山路上的石头后面', 'roadLate', 7, { cx: 280, cy: 158, z: 1.3 }],
  ['不到十天，非斯都就回到', 'ring', 7, { cx: 300, cy: 142, z: 1.3 }],
  ['门开了。两年没见', 'ring', 7, { cx: -60, cy: 148, z: 1.05, ax: -110 }],
  ['这一回，他们「站在他周围」', 'ring', 7, { cx: 146, cy: 150, z: 1.05, ax: 0 }],
  ['左边说一条，右边又说一条', 'ring', 7, { cx: 146, cy: 156, z: 1.6, rage: 1, turn: 1 }],
  ['说了这么多，', 'ring', 6, { cx: 322, cy: 130, z: 1.95, tired: 1 }],
  ['轮到保罗，他只数了三样', 'ring', 8, { cx: 152, cy: 150, z: 1.8, rage: 0, turn: 0, hx: 27, hy: -82 }],
  ['非斯都刚上任', 'ring', 7, { cx: 290, cy: 146, z: 1.5, tired: 0, hx: HX, hy: HY }],
  ['上一个总督，就是为了这个', 'cell', 6, { cx: 214, cy: 164, z: 1.9, nod: 0.3 }],
  ['你愿意上耶路撒冷去', 'ring2', 7, { cx: 246, cy: 146, z: 1.25, fh: 1 }],
  ['围着的人忽然都不出声', 'ring2', 6, { cx: 74, cy: 156, z: 1.65, quiet: 1, fh: 0 }],
  ['两年前也有人说', 'forty', 8, { cx: 200, cy: 162, z: 1.25 }],
  ['说愿意，就要走上那条山路', 'roadPaul', 8, { cx: 214, cy: 160, z: 1.15, px: 150, show: 0.62 }],
  ['还有第三条路', 'voyage', 8, { cx: 205, cy: 140, z: 1, ship: 190 }],
  ['我现在站在凯撒的审判席前', 'ring2', 7, { cx: 196, cy: 146, z: 1.4, quiet: 1, pf: 1 }],
  ['要是真犯了该死的罪', 'ring2', 7, { cx: 152, cy: 160, z: 2, hx: 31, hy: -52, gx: 20, gy: -48 }],
  ['然后他说了一句很短的话', 'ring2', 6, { cx: 156, cy: 146, z: 2.7, hx: 13, hy: -58, gx: 9, gy: -55 }],
  ['大厅里一下子乱了', 'ring2', 7, { cx: 160, cy: 146, z: 0.88, rage: 1, quiet: 0, hx: HX, hy: HY, gx: 4, gy: -42 }],
  ['非斯都和顾问们凑在一起', 'ring2', 7, { cx: 344, cy: 142, z: 1.75, rage: 0, hud: 1, up: 1 }],
  ['你既然向凯撒上诉', 'ring2', 7, { cx: 246, cy: 142, z: 1.2, hud: 0, up: 1, fh: 1 }],
  ['柱子外面是海', 'gaze', 8, { cx: 190, cy: 150, z: 1.15 }],
  ['人可以送去，信怎么写', 'desk', 8, { cx: 212, cy: 166, z: 1.8 }],
  ['正好来了两位客人', 'meet', 8, { cx: 208, cy: 150, z: 1.12, gx: 0 }],
  ['客人住了好些日子', 'dine', 7, { cx: 196, cy: 152, z: 1.15, fh: 0.6 }],
  ['长老要他直接定保罗的罪', 'dine', 7, { cx: 112, cy: 160, z: 1.85, fh: 1 }],
  ['亚基帕往前坐了坐', 'dine', 6, { cx: 244, cy: 164, z: 2.1, cup: 0, fh: 0 }],
  ['自己宗教上的争论', 'tomb', 8, { cx: 216, cy: 158, z: 1.35, lit: 1 }],
  ['他两手一摊', 'dineLate', 6, { cx: 118, cy: 158, z: 1.8, open: 1, cup: 0 }],
  ['亚基帕没有笑', 'dineLate', 8, { cx: 252, cy: 152, z: 2.1, open: 0, muse: 1 }],
  ['我自己也想听听', 'dineLate', 6, { cx: 222, cy: 156, z: 1.45, muse: 0 }],
  ['明天你就可以听', 'dineLate', 6, { cx: 200, cy: 138, z: 0.82, fh: 0.6 }],
  ['第二天，号角响了', 'parade', 7, { cx: 330, cy: 150, z: 1.3, go: 0.3 }],
  ['紫袍，金冠，大羽扇', 'parade', 8, { cx: 196, cy: 148, z: 1.08, go: 1 }],
  ['非斯都一下令，门又开', 'full', 7, { cx: -110, cy: 146, z: 1.15, px: -150, drag: 1 }],
  ['他走过石头地', 'full', 7, { cx: 110, cy: 180, z: 2, px: 130, drag: 1 }],
  ['你们看这个人', 'full', 7, { cx: 214, cy: 146, z: 1.15, px: 150, fp: 1, drag: 1 }],
  ['但我查明他没有', 'full', 6, { cx: 172, cy: 142, z: 0.78, px: 150, fp: 0.4 }],
  ['他拿起要送去罗马', 'full', 8, { cx: 240, cy: 154, z: 2.3, px: 150, fp: 0, sh: 1 }],
  ['他转向亚基帕王', 'full', 7, { cx: 316, cy: 146, z: 1.6, px: 150, sh: 0.6, ff: 1, al: 0.6 }],
  ['一边是金冠，一边是锁链', 'full', 7, { cx: 236, cy: 144, z: 1, px: 130, sh: 0, al: 0.3, fx: 0, eyes: 1 }],
  ['保罗看着王。', 'full', 7, { cx: 138, cy: 144, z: 2.4, px: 130, fx: 0, pn: -0.12 }],
]);

const sets = (K) => {
  const { g } = K, C = caesarea(K), { A, mix, going, paul, soldier, doorway, terrace, sheet, fan, poly, limb, box, oval, glow, put, wash, lens, person, sky, flat, cam } = C, F = AUDIENCE.floor, D = AUDIENCE.dais;
  const goblet = (x, y, k = 1) => put(x, y, k, () => { poly([[-6, -15], [6, -15], [3, -6], [1, -4], [1, -1.6], [5, 0], [-5, 0], [-1, -1.6], [-1, -4], [-3, -6]], '#f0b451'); limb([[-6, -15], [6, -15]], '#ffdf95', 1.8); });
  const stool = (x, y, c = '#a83f3a') => { for (const u of [-1, 1]) limb([[x + u * 14, y - 22], [x - u * 14, y - 1]], '#c4822c', 4); box(x - 19, y - 28, 38, 7, c, 3); };
  /** 山路：两边是坡，右边几块大石头；show 石头后面的人探出来多少，late 天黑下来 */
  const road = ({ now, p, B }, late = 0) => {
    const v = cam(p, now); sky(late ? 'dusk' : 'day', v, now, { hills: late ? ['#6a4a66', '#553c58'] : ['#a89a8c', '#978a74'], y: 176, sun: late ? [80, 140, 18] : [80, 22, 13] }); const T = (c) => A.tone(c, late ? 'dusk' : 'day');
    lens(v, 0.7, () => { poly([[-1500, 220], [-300, 150], [-40, 176], [110, 214], [300, 180], [470, 104], [800, 130], [1900, 90], [1900, 900], [-1500, 900]], T('#b39a72')); for (let n = 0; n < 14; n++) C.bush(-260 + n * 62, 212 - (n % 3) * 7, 0.5, T('#7f8f5a')); });
    lens(v, 1, () => {
      flat(214, T('#c4a878')); poly([[-1500, 236], [-60, 236], [120, 228], [230, 216], [262, 204], [280, 204], [262, 218], [190, 240], [60, 264], [-1500, 272]], T('#e6d0a0')); for (let n = 0; n < 16; n++) oval(-380 + n * 40, 244 + (n % 4) * 6, 5, 1.8, T('#cbb080'));
      if (p.px > -300) { const st = going(p, B, 'px', now) ?? now * 5; soldier(p.px + 42, 250, { k: 0.8, step: st + 1 }); paul(p.px, 254, { k: 0.8, step: st }); soldier(p.px - 42, 254, { k: 0.8, step: st + 2 }); }
      const q = p.show, sway = Math.sin(now * 0.8) * 1.5; if (q > 0.03) { g.save(); g.beginPath(); g.rect(-400, -400, 1400, 656); g.clip(); [['man', 302, 236, -1], ['brother', 338, 232, -1], ['man2', 378, 238, -1]].forEach(([w, x, y, f], i) => person(w, x + (1 - q) * 12, y + lerp(72, 8, q), { k: 0.86, face: f, sit: 0.6, seat: 30, lean: 0.3, nod: Math.sin(now * 0.7 + i) * 0.06, h1: [24, -52 + sway], breath: 0 })); g.restore(); }
      C.rock(300, 262, 1.9, T('#a08a6c'), T('#7f6b54')); C.rock(352, 266, 2.3, T('#978063'), T('#76634d')); C.rock(408, 262, 1.8, T('#a08a6c'), T('#7f6b54')); C.bush(262, 262, 0.9, T('#7a8a52')); C.bush(388, 270, 1, T('#6f8050'));
      if (late) C.dust(236, now, 0.14);
    });
  };
  const ring = ({ s, now, p, B }) => {
    const v = cam(p, now); A.audience(v, now); const st = going(p, B, 'ax', now), R = p.rage, Q = p.quiet;
    lens(v, 1, () => {
      doorway(now); soldier(456, 236, { face: -1 }); const tq = p.tired;
      if (p.hud > 0.02) person('romanj', lerp(440, 386, p.hud), 216, { face: -1, k: 1, lean: 0.16 * p.hud, h1: [24, -66] });
      person('festus', AUDIENCE.seat - 6 * p.up, D, { k: 1.03, face: p.hud > 0.5 ? 1 : -1, sit: 1 - p.up, seat: 29, lean: 0.12 * p.hud, nod: 0.05 + 0.24 * tq, h1: p.fh > 0.05 ? [lerp(17, 38, p.fh), lerp(-40, -66, p.fh)] : tq > 0.05 ? [lerp(17, 13, tq), lerp(-40, -74, tq)] : null, breath: Math.sin(now * 1.3) * 0.5 });
      if (p.hud > 0.02) person('citizen', lerp(210, 288, p.hud), 236, { face: 1, k: 1, h1: [22, -64], lean: 0.1 });
      const one = (w, x, y, f, k, i) => { const a = R * (0.55 + 0.45 * Math.sin(now * 3.2 + i * 2)), up = i % 2; person(w, x + p.ax, y, { k, face: st !== null ? 1 : Q > 0.5 && i !== 2 ? f : f, step: st === null ? null : st + i, lean: 0.12 * R, nod: 0.02, breath: Math.sin(now * 1.3 + i) * 0.5, h1: R > 0.03 ? [lerp(8, up ? 26 : 38, a), lerp(-40, up ? -104 : -70, a)] : [10, -44], h2: R > 0.03 && up ? [lerp(-5, 24, a), lerp(-40, -60, a)] : null }); };
      one('councillor2', 92, 232, 1, 0.96, 0); one('councillor', 208, 232, -1, 0.96, 1); one('elder', 48, 240, 1, 1, 2);
      paul(150, F, { face: p.turn > 0.5 ? (Math.sin(now * 1.5) > 0 ? 1 : -1) : p.pf, h1: [p.hx, p.hy], h2: [p.gx, p.gy], breath: Math.sin(now * 1.3) * 0.6 });
      one('highpriest', 252, 252, -1, 1.06, 3); one('man', 6, 250, 1, 1.02, 4); one('man2', -36, 244, 1, 1, 5);
    });
  };
  const dine = ({ now, p, B }, time) => {
    const v = cam(p, now); terrace(v, now, { time, lamps: time !== 'day' }); const S1 = p.sit, st = going(p, B, 'gx', now), f = p.fh, o = p.open;
    lens(v, 1, () => {
      if (S1 > 0.5) { stool(106, 246); stool(250, 246, '#6f3f8f'); stool(312, 246, '#2f8a8f'); }
      person('bernice', 312 + p.gx, 246, { face: -1, sit: S1, seat: 32, step: st === null ? null : st + 1, breath: Math.sin(now * 1.1) * 0.5, k: 0.98 });
      const c = p.cup * S1, hx = lerp(30, 24, c), hy = lerp(-30, -62, c);
      person('agrippa', 250 + p.gx, 246, { k: 1.05, face: p.muse > 0.5 ? 1 : -1, sit: S1, seat: 32, step: st, nod: p.muse * -0.08, h1: S1 > 0.5 ? [hx, hy] : [22, -58], breath: Math.sin(now * 1.2) * 0.5 });
      if (S1 > 0.5) { for (const u of [-24, 22]) limb([[178 + u, 226], [178 + u * 1.1, 250]], '#6d4a30', 3.6); box(144, 221, 68, 6, '#a5764a', 2); limb([[145, 222], [211, 222]], '#e0b060', 1.6); oval(172, 219, 13, 3, '#e0b060'); for (const [u, w, q] of [[-6, 216, '#7a2f5a'], [1, 215, '#8f3f6a'], [7, 216, '#c2713f']]) oval(172 + u, w, 4, 4, q); goblet(154, 221, 0.9); if (p.muse < 0.5) goblet(c > 0.03 ? 250 - hx * 1.05 : 205, c > 0.03 ? 246 + hy * 1.05 + 7 : 221, 1); else goblet(205, 221, 1); }
      const t = Math.sin(now * 2) * 4; person('festus', 106, 246, { k: 1.03, face: 1, sit: S1, seat: 32, lean: S1 > 0.5 ? 0.04 : 0.14, h1: o > 0.05 ? [lerp(20, 36, o), lerp(-42, -58, o)] : f > 0.05 ? [lerp(20, 34, f), lerp(-42, -62 + t, f)] : S1 > 0.5 ? null : [26, -56], h2: o > 0.05 ? [lerp(14, -26, o), lerp(-38, -58, o)] : f > 0.4 ? [22, -48 - t] : null, breath: Math.sin(now * 1.3) * 0.5 });
    });
  };
  return {
    road: (o) => road(o), roadLate: (o) => road(o, 1), roadPaul: (o) => road(o), ring, ring2: ring,
    meet: (o) => dine(o, 'day'), dine: (o) => dine(o, 'dusk'), dineLate: (o) => dine(o, 'night'), full: (o) => C.full(cam(o.p, o.now), o),
    climb: ({ now, p }) => { const v = cam(p, now); A.skyline(v, now, 'day', 0, 230); lens(v, 1, () => { flat(222, '#cdb184'); poly([[-1500, 238], [1900, 238], [1900, 268], [-1500, 268]], '#e2caa0'); const sc = (now * 34) % 84; for (let n = -12; n < 20; n++) limb([[n * 84 - sc, 246 + (n % 3) * 7], [n * 84 - sc + 16, 246 + (n % 3) * 7]], '#c9ac7c', 2); for (const x of [96, 326]) { C.steed(x, 250, 0.96, now * 3 + x, '#9a7a5c', '#7a5e46'); person('roman', x + 2, 223, { k: 0.86, sit: 1, seat: 14, h1: [26, -34] }); limb([[x + 24, 200], [x + 24, 100]], '#8a5a34', 2.6); poly([[x + 24, 104], [x + 62, 108 + Math.sin(now * 4) * 3], [x + 24, 128]], '#a83f3a'); } C.steed(212, 250, 1.06, now * 3); person('festus', 214, 221, { k: 0.94, sit: 1, seat: 14, h1: [26, -34] }); }); },
    cell: ({ now, p }) => { const v = cam(p, now); C.cell(v, now, { night: 0 }); lens(v, 1, () => paul(214, 244, { sit: 1, seat: 25, face: 1, nod: p.nod, h1: [22, -36], h2: [13, -34], breath: Math.sin(now * 1.2) * 0.6 })); },
    jeru: ({ now, p }) => { const v = cam(p, now), a = p.ask, t = p.tell; A.portico(v, now); lens(v, 1, () => { soldier(316, 238, { face: -1 }); person('councillor2', 48, 238, { face: 1 }); person('elder', 92, 242, { face: 1, lean: 0.12 * a, h1: [18, -50] }); person('councillor', 138, 238, { face: 1, nod: 0.1 * a }); person('festus', 252, 244, { k: 1.03, face: -1, h1: t > 0.05 ? [lerp(8, 36, t), lerp(-40, -64, t)] : [10, -44], breath: Math.sin(now * 1.3) * 0.5 }); person('highpriest', 186, 246, { k: 1.05, face: 1, lean: 0.12 + 0.12 * a, h1: [lerp(24, 42, a), lerp(-56, -58, a)], h2: [lerp(14, 34, a), lerp(-48, -50, a)], nod: 0.08 * a, breath: Math.sin(now * 1.5) * 0.5 }); }); },
    forty: ({ now, p }) => { const v = cam(p, now); A.street(v, now, { time: 'night' }); lens(v, 0.9, () => A.crowd(-120, 420, 226, 26, now, { k: 1.25, time: 'night', arms: 0.7, seed: 21, spread: 18 })); lens(v, 1, () => { glow(200, 200, 150, 0.4, '255,170,90'); for (const [w, x, f] of [['brother', 126, 1], ['man', 172, 1], ['man2', 236, -1], ['brother2', 284, -1]]) person(w, x, 252, { k: 0.96, face: f, h1: [25, -96 + Math.sin(now * 2 + x) * 2], lean: 0.06 }); put(204, 254, 1, () => { for (const u of [-1, 1]) limb([[u * 12, 0], [-u * 5, -26]], '#4a3a38', 3.4); poly([[-13, -34], [13, -34], [8, -23], [-8, -23]], '#8a6a44'); }); C.blaze(204, 221, 17, 24, now); }); A.dim(0.12); },
    voyage: ({ now, p }) => { const v = cam(p, now); A.voyage(v, now, { time: 'day' }); lens(v, 1, () => { A.bigship(p.ship, 210, 0.9, { now, rot: Math.sin(now * 0.8) * 0.015 }); A.swell(now, 0, 'day'); }); },
    gaze: ({ now, p }) => { const v = cam(p, now); terrace(v, now, { time: 'day' }); lens(v, 1, () => { paul(166, 246, { face: 1, h1: [24, -56], h2: [18, -54], nod: -0.05, breath: Math.sin(now * 1.2) * 0.6 }); soldier(96, 242); }); },
    desk: ({ now, p }) => {
      const v = cam(p, now); wash(['#241a38', '#3d2844', '#54384e']); lens(v, 0.9, () => { box(-1600, 30, 3600, 6, '#a8763c'); for (let n = -7; n < 10; n++) { box(n * 150 + 20, 56, 100, 110, '#5e2a38', 1); g.strokeStyle = '#a8763c'; g.lineWidth = 2; g.strokeRect(n * 150 + 26, 62, 88, 98); } C.seaView(182, 60, 78, 92, now, { night: 1, ships: 1 }); box(176, 150, 90, 7, '#8a6a66', 1); });
      lens(v, 1, () => { flat(230, '#3a2840'); glow(276, 190, 150, 0.6); stool(166, 248); const t = Math.sin(now * 1.3); person('festus', 166, 248, { k: 1.03, sit: 1, seat: 32, face: 1, lean: 0.2, nod: 0.3, h1: [38, -46 - 2 * Math.max(0, t)], h2: [28, -44], breath: Math.sin(now * 1.2) * 0.5 }); const hx = 166 + 38 * 1.03, hy = 248 - (46 + 2 * Math.max(0, t)) * 1.03; box(178, 210, 130, 7, '#a5764a', 2); limb([[179, 211], [307, 211]], '#e0b060', 1.6); for (const u of [186, 296]) box(u, 217, 6, 34, '#6d4a30'); poly([[204, 209], [252, 209], [260, 204], [214, 204]], '#f8edd0'); limb([[hx, hy + 2], [hx + 11, hy - 20]], '#e6dcc4', 2.4); oval(268, 207, 6, 4, '#2a1c2a'); C.oil(288, 209, 1.3, now, 1); });
    },
    tomb: ({ now, p }) => { const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: ['#7a6488', '#66547a'], y: 184 }); lens(v, 1, () => { flat(226, '#8f7a74'); poly([[-1500, 240], [-60, 226], [40, 150], [120, 92], [240, 78], [340, 104], [420, 170], [560, 226], [1900, 240], [1900, 420], [-1500, 420]], '#8a7480'); poly([[240, 78], [340, 104], [420, 170], [560, 226], [330, 232], [290, 130]], '#735f70'); g.beginPath(); g.ellipse(212, 194, 36, 46, 0, Math.PI, 0); g.lineTo(248, 234); g.lineTo(176, 234); g.closePath(); g.fillStyle = mix('#241a2c', '#ffe9b4', p.lit * 0.85); g.fill(); glow(212, 200, 130, 0.75 * p.lit, '255,236,186'); poly([[180, 234], [244, 234], [290, 300], [120, 300]], `rgba(255,236,186,${0.35 * p.lit})`); put(292, 200, 1, () => { oval(3, 3, 38, 38, '#5f4e5e'); oval(0, 0, 37, 37, '#a08c94'); for (const [u, w] of [[-12, -10], [10, 8], [-6, 16], [14, -14]]) limb([[u, w], [u + 9, w + 3]], '#87747e', 2); }); C.bush(112, 240, 1, '#6f7a5a'); C.bush(372, 242, 1.2, '#647052'); }); },
    parade: ({ now, p, B }) => {
      const v = cam(p, now), m = -150 + p.go * 210, st = now * 6; A.city(v, now, { time: 'day', temple: 0, sea: 1, folk: 1 });
      lens(v, 1, () => { box(-1600, 238, 3600, 26, '#a83f4a'); limb([[-1600, 239], [1900, 239]], '#f0b451', 2); for (const x of [300, 340, 380]) { person('roman', x, 236, { face: -1, k: 0.98, h1: [24, -84], h2: [16, -80] }); limb([[x - 14, 153], [x - 68, 122]], '#e0a53c', 4.4); poly([[x - 64, 126], [x - 74, 106], [x - 84, 124], [x - 68, 121]], '#f0c45c'); }
        for (const [w, x, q] of [['romanj', -168, 1], ['citizen2', -124, 1], ['centurion', -76, 1], ['centurion', -34, 1], ['fanner', 14, 0], ['bernice', 62, 1], ['fanner', 112, 0], ['agrippa', 170, 1]]) { const X = x + m; if (!q) fan(X + 14, 206, Math.sin(now * 1.5 + x) * 0.1, 1); person(w, X, w === 'agrippa' ? 254 : 252, { step: st + x, k: w === 'agrippa' ? 1.06 : 1, h1: q ? null : [14, -48], h2: q ? null : [12, -58] }); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
