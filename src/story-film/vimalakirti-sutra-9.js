// 《维摩诘所说经》第 9 章（入不二法门品），「讲成故事」：三十一位菩萨一人一个答案，文殊说都还是二；轮到维摩诘，他一句话不说。舍利弗坐在大椅子上，从头听到尾。
// 佛和菩萨只画光。人物、屋子都在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { ROOM, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const G = { cx: 200, cy: 140, z: 1, up: 0.1, point: 0, vnod: 0, mj: 0.3, nod: 0.04, lean: 0.03, sleeve: 0, belly: 0, think: 0, hush: 0 };
const START = {
  open: { ...G, cx: 250, cy: 150, z: 1.4 }, house: G, turn: { ...G, up: 0.5 }, still: { ...G, up: 1, hush: 1 }, end: { ...G, up: 1, hush: 1 },
  row: { cx: 60, cy: 120, z: 1.3, on: 0 }, sea: { cx: 200, cy: 130, z: 1.05 }, rope: { cx: 200, cy: 150, z: 1.1, off: 0 }, river: { cx: 200, cy: 140, z: 1.1 }, potter: { cx: 200, cy: 170, z: 1.3, look: 0 },
  gem: { cx: 160, cy: 160, z: 1.2 }, tusk: { cx: 200, cy: 160, z: 1.1, day: 0 }, bird: { cx: 200, cy: 130, z: 1.3 }, petal: { cx: 130, cy: 150, z: 1.8 }, ox: { cx: 160, cy: 160, z: 1.2 },
  pass: { cx: 120, cy: 128, z: 1.1, hush: 0 }, door: { cx: 160, cy: 160, z: 1 },
};
export const BEATS = chain(START, [
  ['给满屋子的菩萨出了一道题', 'open', 8, { up: 0.5, point: 1, cx: 262, cy: 146, z: 1.9 }],
  ['坐在那张大得过分的椅子上', 'open', 7, { up: 0.3, point: 0, lean: -0.1, nod: 0.12, cx: 104, cy: 146, z: 2.2 }],
  ['第一个开口的菩萨叫法自在', 'row', 6, { on: 1, cx: 118, cy: 128, z: 1.75 }],
  ['想一想海上的浪', 'sea', 8, { cx: 168, cy: 164, z: 1.35 }],
  ['第二位菩萨接着说', 'row', 5, { on: 2, cx: 214, cy: 128, z: 1.75 }],
  ['在一棵芒果树下划了一条线', 'rope', 9, { off: 1, cx: 200, cy: 172, z: 1.45 }],
  ['第三位说起了脏', 'row', 5, { on: 3, cx: 310, cy: 128, z: 1.75 }],
  ['低头看了看自己的袖子', 'house', 7, { sleeve: 1, nod: 0.36, cx: 110, cy: 148, z: 2.8 }],
  ['像在屋子里传一盏灯', 'pass', 8, { cx: 320, cy: 130, z: 1.25 }],
  ['生死轮回与涅槃', 'river', 6, { cx: 150, cy: 156, z: 1.4 }],
  ['人人都想从这边的岸', 'river', 8, { cx: 218, cy: 164, z: 1.7 }],
  ['轮到一位名叫喜见的菩萨', 'potter', 7, { cx: 190, cy: 176, z: 1.6 }],
  ['用不着打碎，里面本来就是空的', 'potter', 7, { look: 1, cx: 214, cy: 196, z: 2.5 }],
  ['又有一位说起了眼睛', 'gem', 6, { cx: 236, cy: 186, z: 2.2 }],
  ['有人停下来看了看', 'gem', 7, { cx: 222, cy: 168, z: 1.45 }],
  ['还去求什么解脱', 'tusk', 6, { cx: 180, cy: 168, z: 1.5 }],
  ['绳子的另一头，根本没有系在桩上', 'tusk', 8, { day: 1, cx: 256, cy: 180, z: 1.6 }],
  ['最后一位说的是真和假', 'row', 6, { on: 5, cx: 406, cy: 128, z: 1.7 }],
  ['把这句话在心里念了三遍', 'turn', 6, { think: 1, nod: 0.2, cx: 108, cy: 146, z: 2.6 }],
  ['三十一位菩萨，三十一个答案', 'pass', 8, { cx: 200, cy: 126, z: 0.95 }],
  ['大家都转过来，看着文殊', 'turn', 6, { think: 0, nod: 0.05, mj: 1.2, cx: 164, cy: 150, z: 1.9 }],
  ['但是你们所说的一切', 'turn', 5, { mj: 1.7, cx: 168, cy: 164, z: 2.8 }],
  ['三十一盏灯都不晃了', 'pass', 5, { hush: 1, cx: 200, cy: 124, z: 1.15 }],
  ['连一种说法也放下', 'turn', 6, { mj: 1, cx: 190, cy: 154, z: 1.7 }],
  ['冒出一个小小的疑问', 'turn', 6, { mj: 0.4, nod: -0.12, think: 1, cx: 126, cy: 148, z: 2.2 }],
  ['文殊转向了病床', 'turn', 6, { think: 0, nod: 0.04, mj: 1.2, up: 0.8, cx: 226, cy: 150, z: 1.9 }],
  ['把佛的弟子一个个都说倒过', 'turn', 7, { mj: 0.3, up: 1, cx: 190, cy: 134, z: 1.05 }],
  ['往前挪了挪', 'turn', 5, { lean: 0.3, nod: -0.1, cx: 116, cy: 148, z: 2.4 }],
  ['维摩诘看着大家', 'still', 5, { cx: 284, cy: 150, z: 2.1 }],
  ['他没有开口', 'still', 7, { cx: 296, cy: 146, z: 3 }],
  ['院子里有只鸟', 'bird', 7, { cx: 212, cy: 122, z: 1.7 }],
  ['一片花瓣从椅背上滑下来', 'petal', 7, { cx: 142, cy: 206, z: 2.3 }],
  ['街上有人赶着牛走过', 'ox', 8, { cx: 224, cy: 166, z: 1.3 }],
  ['他还是没有说话', 'still', 7, { cx: 200, cy: 132, z: 0.95 }],
  ['他自己也闭过嘴', 'still', 7, { nod: 0.24, cx: 106, cy: 146, z: 2.6 }],
  ['床上的人坐得安安稳稳', 'still', 7, { nod: 0, cx: 280, cy: 154, z: 1.7 }],
  ['到底哪里不一样', 'still', 6, { lean: 0.2, nod: -0.06, cx: 200, cy: 146, z: 1.5 }],
  ['第一个出声的，是文殊', 'end', 5, { mj: 1.7, cx: 172, cy: 160, z: 2.4 }],
  ['这正是菩萨进入不二法门', 'end', 7, { mj: 1, cx: 224, cy: 150, z: 1.8 }],
  ['才转过弯来', 'end', 6, { mj: 0.4, nod: -0.16, lean: -0.08, cx: 112, cy: 146, z: 2.3 }],
  ['那天有五千位菩萨', 'door', 8, { cx: 220, cy: 150, z: 1.3 }],
  ['屋子里谁也舍不得先动一动', 'end', 6, { nod: 0.04, lean: 0.03, cx: 236, cy: 152, z: 1.45 }],
  ['只有一个声音不听话', 'end', 7, { belly: 1, nod: 0.44, cx: 108, cy: 156, z: 2.9 }],
]);

const sets = (K) => {
  const { g } = K, S = vimalaStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, u1, curve, shape, flat, bodhi } = S;
  // ── 维摩诘那间变大了的屋子：右边病床，文殊的光在床前，大座椅上坐着弟子和菩萨 ──
  const mote = (x, y, r, c = '255,236,190', a = 1) => { glow(x, y, r * 5, 0.7 * a, c); oval(x, y, r, r, `rgba(255,252,238,${a})`); };
  /** 坐在大座椅上的人：座椅底边中点 (x, 230) */
  const chair = (who, x, now, i = 0, o = {}, k = 0.6) => { S.highseat(x, 230, k, now, i); if (who) person(who, x + 2, 230 - 97 * k, { k: 0.84, sit: 1, seat: 8, legs: 'cross', breath: Math.sin(now * 1.1 + x) * 0.5, ...o }); };
  /** 屋里的大座椅连人一起架高 LIFT；镜头凑近左边那两张椅子时跟着抬上去 */
  const LIFT = 40, near = (p) => cl((150 - p.cx) / 40) * cl((p.z - 1) / 0.6), hcam = (p, now) => cam({ ...p, cy: p.cy - LIFT * near(p) }, now);
  const seats = (list, f) => { for (const [x, i] of list) S.plinth(x, 230, 0.6, i, LIFT); put(0, -LIFT, 1, f); };
  const house = (now, p, { back = 1, front } = {}) => {
    const v = hcam(p, now); S.room(v, now, { empty: 1, big: 0.85, bed: 0, time: p.dusk > 0.5 ? 'dusk' : 'day' });
    lens(v, 0.82, () => { if (back) [[-262, 1, 'rose'], [-176, 2, 'green'], [-92, 0, 'violet'], [410, 1, 'white'], [492, 2, 'rose'], [574, 0, 'green']].forEach(([x, i, c]) => { S.plinth(x, 222, 0.62, i, LIFT); S.highseat(x, 222 - LIFT, 0.62, now, i); bodhi(x, 222 - LIFT - 84, now, { c, r: 7.4, seat: 0 }); }); });
    lens(v, 1, () => { front?.(); S.sickbed(ROOM.bed, 230, 1, now, { up: p.up ?? 0, point: p.point ?? 0, nod: p.vnod ?? 0 }); if (p.mj > 0.01) bodhi(168, 168, now, { c: 'manjushri', r: 11 + 3 * p.mj, a: 1 }); });
    return v;
  };
  const flower = (x, y, k, r = 0, c = '#fbd3da') => put(x, y, k, () => { for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU; oval(Math.cos(t) * 3.4, Math.sin(t) * 3.4, 3, 3, c); } oval(0, 0, 2, 2, '#f3c25a'); }, r);
  const scatter = () => { for (let n = 0; n < 12; n++) flower(-120 + n * 46 + RN[n] * 20, 240 + RN[n + 20] * 34, 0.62, n, n % 2 ? '#fbd3da' : '#fff3e6'); };
  const listeners = (now, p) => {
    chair('kashyapa', 40, now, 1, { nod: 0.12 }); S.bowl(66, 173, 0.62, 0); const w = p.sleeve, b = p.belly, t = cl(p.think ?? 0), q = b * Math.sin(now * 9) * 0.6;
    S.highseat(108, 230, 0.6, now, 2); person('shariputra', 110 + p.lean * 14, 172, { k: 0.84, sit: 1, seat: 8, legs: 'cross', nod: p.nod, lean: p.lean, breath: Math.sin(now * 1.2) * 0.5 + q, h1: b > 0.02 ? [lerp(16, 9, b), lerp(-16, -21, b)] : w > 0.02 ? [lerp(16, 33, w), lerp(-16, -34, w)] : t > 0.02 ? [lerp(16, 14, t), lerp(-16, -50, t)] : [16, -16], h2: b > 0.02 ? [lerp(12, 7, b), lerp(-14, -17, b)] : w > 0.02 ? [lerp(12, 24, w), lerp(-14, -30, w)] : undefined });
    if (b > 0.3) for (let n = 0; n < 3; n++) { const u = u1(now * 0.7 + n / 3); curve(`rgba(255,248,226,${0.9 * b * (1 - u)})`, 1.6, () => { const x = 126 + u * 16, y = 158 - n * 2; g.moveTo(x, y - 5 - u * 4); g.quadraticCurveTo(x + 4 + u * 3, y, x, y + 5 + u * 4); }); }
  };
  const inHouse = ({ now, p }) => house(p.hush ? now * 0.35 : now, p, { front: () => { seats([[40, 1], [108, 2]], () => listeners(p.hush ? now * 0.5 : now, p)); scatter(); } });
  const COL = ['rose', 'white', 'green', 'violet', 'gold', 'jagat'];
  const hall = (v, now) => S.room(v, now, { empty: 1, big: 0.85, bed: 0 });
  return {
    open: inHouse, house: inHouse, turn: inHouse, still: inHouse, end: inHouse,
    /** 一排大座椅，说话的那一盏亮起来 */
    row({ now, p }) { const v = cam(p, now); hall(v, now); lens(v, 1, () => { for (let n = 0; n < 6; n++) { const x = 22 + n * 96, on = cl(1 - Math.abs(p.on - n)); S.highseat(x, 236, 0.8, now, n); bodhi(x, 236 - 78 - 26, now, { c: COL[n], r: 9 + 6 * on, seat: 0, a: 0.75 + 0.25 * on }); if (on > 0.5) for (let m = 0; m < 5; m++) { const t = u1(m / 5 + now * 0.14); oval(x + Math.sin(t * 6 + m * 2) * 20, 130 - t * 56, 2, 2, `rgba(255,248,226,${Math.sin(Math.PI * t)})`); } } }); },
    /** 围成弯弯的一圈，光一盏接一盏亮过去；hush 全都静下来 */
    pass({ s, now, p }) {
      const v = cam(p, now); hall(v, now);
      lens(v, 1, () => { const at = p.hush > 0.5 ? -9 : ((s * 1.9) % 15); for (let n = 0; n < 15; n++) { const f = (n - 7) / 7, x = 200 + f * 330, y = 214 + (1 - Math.abs(f)) * -26, k = 0.44 + Math.abs(f) * 0.16, on = cl(1.4 - Math.abs(at - n)); S.highseat(x, y, k, now, n); const ly = y - 97 * k - 13; if (on > 0.05) bodhi(x, ly, now, { c: COL[n % 6], r: 7 + 6 * on, seat: 0 }); else { oval(x, ly, 9, 9, 'rgba(255,236,200,.6)'); oval(x, ly, 6, 6, '#fffaf0'); } } for (let r = 0; r < 2; r++) for (let n = 0; n < 8; n++) { const x = 44 + n * 45 + r * 20, y = 248 + r * 15; oval(x, y - 12, 7, 7, 'rgba(255,230,190,.5)'); oval(x, y - 12, 4.4, 4.4, '#fffaf0'); } });
    },
    sea({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [310, 40, 18], hills: null });
      lens(v, 1, () => { for (let k = 0; k < 6; k++) { const y0 = 158 + k * 16, a = 7 + k * 2.6; g.beginPath(); g.moveTo(-1500, 700); for (let x = -1500; x <= 1900; x += 12) g.lineTo(x, y0 - a * Math.pow(0.5 + 0.5 * Math.sin(x * 0.026 + now * (0.8 + k * 0.05) + k * 1.7), 1.6)); g.lineTo(1900, 700); g.closePath(); g.fillStyle = ['#8fc9cf', '#6fb6c2', '#54a2b4', '#3f8da4', '#2f7892', '#24647f'][k]; g.fill(); if (k > 1) for (let n = -6; n < 14; n++) { const t = (n * TAU - now * (0.8 + k * 0.05) - k * 1.7 + 1.57) / 0.026, x = ((t % 3400) + 3400) % 3400 - 1500; curve('rgba(244,252,248,.75)', 2.2, () => { g.moveTo(x - 26, y0 - a + 4); g.quadraticCurveTo(x, y0 - a - 4, x + 26, y0 - a + 4); }); } } poly([[-1500, 236], [60, 236], [96, 250], [112, 280], [112, 700], [-1500, 700]], '#8a7a68'); poly([[60, 236], [96, 250], [112, 280], [112, 700], [80, 700]], '#6f6152'); S.seated('servant', 60, 238, { nod: 0.04, h1: [34 + 3 * Math.sin(now * 3), -44], h2: [14, -14] }); });
    },
    /** 绳子把一棵树分成两边 */
    rope({ s, now, p, B }) {
      const v = cam(p, now), t = B.p.off ? ramp(s, 4.4, 6) : 0, c = 1 - t, j = Math.sin(now * 8) * c; S.wild(v, now, { time: 'day', sun: [50, 34, 16] });
      lens(v, 1, () => { S.mango(200, 232, 1.35, now); if (c > 0.02) { fade(c, () => curve('#fff6dc', 5, () => { g.moveTo(203, 236); g.quadraticCurveTo(190, 262, 206, 330); })); } if (t > 0.01 && t < 0.99) for (let n = 0; n < 60; n++) { const x = -60 + RN[n] * 520, y = -20 + u1(RN[n + 60] + now * 1.4) * 270; limb([[x, y], [x - 3, y + 12]], `rgba(214,236,250,${0.8 * Math.sin(Math.PI * t)})`, 1.8); } person('man', 124, 244, { lean: 0.12 * c, h1: [lerp(16, 36, c), lerp(-44, -64 + j * 5, c)], h2: [12, -42], nod: -0.2 * t }); person('farmer', 276, 244, { face: -1, lean: 0.12 * c, h1: [lerp(16, 36, c), lerp(-44, -62 - j * 5, c)], h2: [12, -42], nod: -0.2 * t }); });
    },
    river({ s, now, p }) {
      const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, 96, 19], hills: ['#8a6a94', '#6f7480'], y: 176 });
      lens(v, 1, () => { box(-1600, 176, 3600, 600, '#5a97a8'); limb([[-1600, 176], [1900, 176]], '#f0d8c0', 2); for (let n = 0; n < 26; n++) { const x = -400 + u1(RN[n] + now * 0.02) * 1300, y = 186 + RN[n + 20] * 90; limb([[x, y], [x + 26, y]], 'rgba(255,240,226,.45)', 1.8); } poly([[-1500, 172], [20, 184], [64, 214], [40, 262], [-60, 330], [-1500, 700]], '#7a6a52'); poly([[1900, 170], [386, 180], [344, 206], [372, 246], [470, 330], [1900, 700]], '#7f9a62'); S.townhouse(-70, 192, 50, 54, 1); S.tree(420, 192, 0.8, '#5d9a68', '#4a8252'); S.crowd(-40, 30, 216, 4, 1, now, { rows: 1, o: 3 }); const x = 204 + Math.sin(now * 0.5) * 6, y = 226 + Math.sin(now * 1.1) * 1.4; person('man', x - 16, y - 2, { k: 0.8, sit: 1, seat: 14, nod: -0.05, h1: [22, -22], h2: [18, -18] }); shape('#8a5a34', () => { g.moveTo(x - 62, y - 14); g.quadraticCurveTo(x - 46, y + 12, x, y + 12); g.quadraticCurveTo(x + 46, y + 12, x + 62, y - 14); g.quadraticCurveTo(x, y - 2, x - 62, y - 14); }); curve('#d8a45c', 3, () => { g.moveTo(x - 62, y - 14); g.quadraticCurveTo(x, y - 2, x + 62, y - 14); }); limb([[x + 26, y - 22], [x + 62, y + 14]], '#a8693c', 3); bodhi(x + 28, y - 36, now, { c: 'white', r: 9, seat: 0 }); });
    },
    /** 陶匠的罐子：做的时候，里面就是空的 */
    potter({ now, p }) {
      const v = cam(p, now); S.market(v, now, { stalls: 0 });
      lens(v, 1, () => { for (const [x, k] of [[60, 1.2], [92, 0.9], [330, 1.3], [366, 1]]) { oval(x, 238 - 15 * k, 13 * k, 16 * k, '#b8652f'); box(x - 6 * k, 238 - 38 * k, 12 * k, 10 * k, '#92481c', 2); oval(x, 238 - 38 * k, 7 * k, 2 * k, '#5a2c14'); } oval(230, 236, 44, 7, '#7a5a3c'); oval(230, 231, 40, 7, '#a8794c'); for (let n = 0; n < 5; n++) { const t = now * 3 + (n / 5) * TAU; limb([[230 + Math.cos(t) * 30, 231 + Math.sin(t) * 5], [230 + Math.cos(t) * 38, 231 + Math.sin(t) * 6.4]], '#7a5a3c', 2); } shape('#c97a45', () => { g.moveTo(212, 228); g.bezierCurveTo(196, 214, 200, 192, 217, 186); g.lineTo(243, 186); g.bezierCurveTo(260, 192, 264, 214, 248, 228); }); curve('#a85f30', 2, () => { g.moveTo(204, 208); g.quadraticCurveTo(230, 214, 256, 208); }); oval(230, 186, 17, 5, '#e0a06a'); oval(230, 186, 13.4, 3.6, '#4a2412'); if (p.look > 0.02) { glow(230, 184, 36 * p.look, 0.8, '255,244,214'); oval(230, 186, 13.4, 3.6, '#4a2412'); } const q = Math.sin(now * 3) * 1.2; person('oldman', 176, 240, { sit: 1, seat: 16, lean: 0.24, nod: 0.24, h1: [28 + q, -40], h2: [34 - q, -36] }); person('child', 290, 242, { k: 0.72, face: -1, lean: 0.3 * p.look, nod: 0.34 * p.look }); });
    },
    gem({ s, now, p }) {
      const v = cam(p, now); S.market(v, now, { stalls: 0 });
      lens(v, 1, () => { person('merchant', 268, 232, { face: -1, nod: 0.12, h1: [22, -52], h2: [18, -48] }); box(196, 196, 88, 8, '#a8693c', 2); box(200, 204, 80, 34, '#7a5aa0'); limb([[200, 210], [280, 210]], '#f0c25c', 2); oval(240, 194, 18, 4, '#fdf3de'); glow(240, 184, 46, 0.7 + 0.2 * Math.sin(now * 2), '255,120,110'); poly([[228, 184], [233, 176], [247, 176], [252, 184], [240, 196]], '#c2283a'); poly([[233, 176], [240, 184], [247, 176]], '#f2808a'); poly([[228, 184], [240, 184], [240, 196]], '#e0485a'); const at = p.cy < 176, a = B1(s), x = at ? lerp(120, 330, a) : 60; if (at) person('man', x > 170 && x < 176 ? 173 : x, 250, { step: a > 0.001 && a < 0.999 && !(s > 2 && s < 4.4) ? now * 5 : null, nod: s > 1.8 && s < 4.4 ? 0.26 : 0, h1: [15, -42] }); });
    },
    /** 老象和没有系上的绳子 */
    tusk({ now, p }) {
      const v = cam(p, now), d = p.day; S.wild(v, now, { time: 'late', sun: [70, 44, 14] }); if (d > 0.01) fade(d, () => S.wild(v, now, { time: 'dawn' }));
      lens(v, 1, () => { const c = '#8d8a9c', e = '#6f6c80', w = Math.sin(now * 1.2) * 3; box(286, 180, 11, 62, '#7a5232', 3); oval(291.5, 180, 6, 3, '#a8794c'); put(140, 240, 1.35, () => { for (const [x, q] of [[-26, e], [22, e], [-36, c], [34, c]]) { box(x - 8, -40, 16, 40, q, 6); limb([[x - 5, -2], [x + 5, -2]], '#cfc8bc', 3); } oval(0, -58, 48, 31, c); limb([[-46, -64], [-55, -42 + w]], e, 3.6); oval(48, -74, 25, 23, c); limb([[66, -70], [76, -44], [70 + w * 0.6, -18], [76 + w, -12]], c, 11); curve('#f6eeda', 5, () => { g.moveTo(63, -60); g.quadraticCurveTo(70, -44, 88, -47); }); shape(e, () => { g.moveTo(36, -90); g.quadraticCurveTo(12, -88 + w, 18, -58); g.quadraticCurveTo(34, -46, 44, -66); }); oval(59, -78, 2, 2.2, '#2a2430'); limb([[-38, -2], [-32, -2]], '#cfc8bc', 2); box(25, -13, 18, 5, '#d8b777', 2); });
        curve('#d8b777', 3.6, () => { g.moveTo(186, 228); g.quadraticCurveTo(214, 252, 240, 244); g.quadraticCurveTo(262, 238, 274, 248); g.quadraticCurveTo(282, 254, 290, 249); }); limb([[288, 246], [294, 250]], '#f3e2b4', 2.4); if (d > 0.3) { glow(284, 246, 40, 0.6 * d); person('farmer', lerp(420, 336, ramp(d, 0.3, 1)), 242, { face: -1, step: d < 0.98 ? now * 5 : null, lean: 0.2 * ramp(d, 0.8, 1), nod: 0.36, h1: [lerp(14, 32, ramp(d, 0.8, 1)), lerp(-40, -34, ramp(d, 0.8, 1))] }); } });
    },
    /** 从窗里看院子：鸟飞走了 */
    bird({ s, now, p }) {
      const v = cam(p, now), f = ramp(s, 2.6, 5.4); wash(['#f0cd9a', '#fae7c4'], -80, 260);
      lens(v, 1, () => { S.arch(200, 236, 96, 226, '#fdf6e6'); g.save(); g.beginPath(); g.rect(100, -40, 200, 266); g.clip(); S.arch(200, 226, 82, 206, '#8fcad2'); oval(200, 236, 78, 48, '#a5c98a'); oval(160, 58, 24, 5, 'rgba(255,252,240,.8)'); g.restore(); limb([[284, 126], [236, 134], [184, 128], [160, 134]], '#7a5640', 5); limb([[236, 134], [216, 146]], '#7a5640', 3); for (let n = 0; n < 11; n++) oval(172 + n * 11, 124 + (n % 3) * 9, 10, 5, n % 2 ? '#4f8f5a' : '#6fae6a', (n % 5) * 0.5 - 1 + Math.sin(now + n) * 0.06); box(92, 224, 216, 9, '#c4633f', 2); box(84, 233, 232, 8, '#a8543a', 2);
        const x = lerp(198, 60, f), y = lerp(116, -20, f), w = f > 0.01 ? Math.sin(now * 16) : 0; put(x, y, 1.2, () => { poly([[10, 0], [24, 3], [23, 8], [8, 6]], '#2f7f8f'); oval(0, 0, 12, 7.4, '#3f9aa8', 0.14); oval(-2, 3, 8, 4.4, '#f3c25a', 0.14); oval(-11, -6, 6, 5.6, '#2f7f8f'); poly([[-16, -6], [-23, s < 2.4 && Math.sin(now * 7) > 0 ? -7 : -5], [-16, -3]], '#e8873c'); oval(-12.6, -7, 1.2, 1.2, '#1d1722'); if (f > 0.01) poly([[-4, -2], [8, -2], [6, -20 * w - 4]], '#22616e'); else { oval(3, -1, 8, 4, '#22616e', 0.2); limb([[-1, 7], [-1, 11]], '#8a5a34', 1.6); limb([[3, 7], [3, 11]], '#8a5a34', 1.6); } }); });
    },
    petal({ s, now, p }) {
      const v = cam(p, now), t = cl((s - 0.6) / 4.6); hall(v, now);
      lens(v, 1, () => { S.highseat(100, 236, 0.85, now, 0); scatter(); const x = lerp(134, 158, t) + Math.sin(t * 9) * 14 * (1 - t), y = lerp(92, 246, t * t); if (t > 0.98) oval(x, 248, 9, 2, 'rgba(90,50,40,.25)'); put(x, y, 1.5, () => { shape('#f7b7c4', () => { g.moveTo(-7, 0); g.quadraticCurveTo(-3, -7, 6, -4); g.quadraticCurveTo(9, 2, 1, 4); }); }, Math.sin(t * 8) * 0.8 * (1 - t)); });
    },
    ox({ s, now, p }) {
      const v = cam(p, now), x = lerp(90, 330, cl(s / 8)), st = s < 7.95 ? now * 3.6 : 0; S.market(v, now, { shift: 20 });
      lens(v, 1, () => { put(x, 246, 1.05, () => { const q = Math.sin(st), c = '#f1e8d8', d = '#cdbfa6'; for (const [u, h, k] of [[-26, d, -1], [22, d, 1], [-19, c, 1], [29, c, -1]]) { limb([[u, -34], [u + q * k * 5, -15], [u + q * k * 9, -2]], h, 7); limb([[u + q * k * 9 - 2, -1], [u + q * k * 9 + 4, -1]], '#5a4a42', 4); } oval(0, -44, 36, 17, c); oval(18, -60, 11, 9, c); limb([[-34, -48], [-42, -22 + q * 2]], d, 3); limb([[32, -50], [48, -56]], c, 15); oval(56, -54, 13, 8.4, c, 0.5); curve('#8a7a68', 3.4, () => { g.moveTo(48, -62); g.quadraticCurveTo(46, -78, 58, -80); }); curve('#8a7a68', 3.4, () => { g.moveTo(53, -62); g.quadraticCurveTo(56, -74, 66, -76); }); oval(57, -57, 1.6, 1.8, '#2a2430'); limb([[34, -62], [40, -42]], '#c2413c', 3); put(41, -38, 1, () => { poly([[-4, -4], [4, -4], [6, 6], [-6, 6]], '#e0b050'); oval(0, 7, 2, 2, '#8a5a34'); }, Math.sin(st * 2) * 0.4); }); person('farmer', x - 66, 250, { step: st || null, h1: [24, -56], h2: [10, -42] }); limb([[x - 66 + 24, 194], [x - 24, 188]], '#8a5a34', 2.4); });
    },
    /** 一道开着的门，光一团团走进去 */
    door({ now, p }) {
      const v = cam(p, now); wash(['#6a4a80', '#c98a94', '#f6cf9a'], -80, 240);
      lens(v, 1, () => { flat(232, '#a8705c'); poly([[250, 232], [310, 232], [420, 420], [20, 420]], '#e9bf8a'); glow(280, 160, 200, 0.8, '255,244,214'); S.gate(280, 234, 0.95, { open: 1, inside: () => { box(-40, -120, 80, 124, '#fff3d0'); glow(0, -50, 80, 0.9, '255,255,246'); } }); for (let n = 0; n < 34; n++) { const u = u1(RN[n] + now * 0.075), x = lerp(-150 + RN[n + 40] * 260, 280, Math.pow(u, 0.8)), y = lerp(262 - RN[n + 80] * 70, 196, u), r = lerp(7.4, 2.6, u), a = Math.min(1, u * 6, (1 - u) * 8); oval(x, y, r * 2.1, r * 2.1, `rgba(255,236,196,${0.3 * a})`); oval(x, y, r, r, `rgba(255,252,240,${a})`); } });
    },
  };
};
/** 走过来、停一停、走过去 */
const B1 = (s) => 0.29 * ramp(s, 0, 1.8) + 0.71 * ramp(s, 4.4, 7);
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
