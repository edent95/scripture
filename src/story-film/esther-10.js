// 《以斯帖记》第 10 章，「讲成故事」的写法：全书最后三节。税从海岛运来，名字写进王的史书，末底改回到王门口那块石凳上坐下，听人说话。
// 人是平涂的（people.js），长相在 bible-stage.js，王宫在 esther-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { FLOOR, GATE, HALL, PERSIA_FOLK, estherStage } from './esther-stage.js';

const MORE = {
  ...PERSIA_FOLK,
  estherhair: { ...PERSIA_FOLK.esthergirl, wrap: undefined },
  mother: { ...FOLK.woman, cloth: '#c98a4a', top: '#c98a4a', shade: '#a56c34', wrap: '#efd9b0', band: '#a56c34' },
  kid2: { ...FOLK.child, cloth: '#4f9a94', top: '#4f9a94', shade: '#3a7a75', sash: '#f4dca0' },
  girl: { ...FOLK.child, cloth: '#e07a4a', top: '#e07a4a', shade: '#b85c34', sash: '#f4dca0' },
};
const GT = { cx: 200, cy: 140, z: 0.9, mx: 262, wx: 420, sit: 0, crowd: 0, kids: 0 };
const START = {
  sea: { cx: 200, cy: 130, z: 0.8, near: 0 }, hall: { cx: 200, cy: 140, z: 0.8 },
  books: { cx: 200, cy: 60, z: 1.1 }, bed: { cx: 230, cy: 150, z: 1.0 }, line: { cx: 200, cy: 150, z: 1.2 }, write: { cx: 200, cy: 160, z: 1.1, done: 0 },
  night2: { ...GT, mx: 92, sit: 1, crowd: 1, wx: 160, kids: 1, ex: 236, ask: 1, bend: 0, cx: 216, cy: 176, z: 1.9 },
  gate: GT, past: { cx: 180, cy: 150, z: 1.0 }, night: { ...GT, mx: 92, sit: 1, crowd: 1, wx: 160, z: 1, ex: 266, ask: 0, bend: 0 }, mirror: { cx: 330, cy: 160, z: 1.5 },
};
export const BEATS = chain(START, [
  ['船一条接一条靠了岸', 'sea', 7, { cx: 160, cy: 135, z: 0.95, near: 1 }],
  ['扛着袋子走下跳板', 'sea', 7, { cx: 262, cy: 175, z: 1.45 }],
  ['向陆地和海岛都征收了税', 'sea', 6, { cx: 400, cy: 150, z: 0.9 }],
  ['堆在台阶下面', 'hall', 7, { cx: 205, cy: 158, z: 1.0 }],
  ['从前，离王最近的是哈曼', 'hall', 7, { cx: 356, cy: 146, z: 1.7 }],
  ['专门放书', 'books', 7, { cx: 200, cy: 128, z: 0.9 }],
  ['王睡不着', 'bed', 7, { cx: 246, cy: 160, z: 1.35 }],
  ['在书上只占一小行', 'line', 6, { cx: 214, cy: 158, z: 2.2 }],
  ['抄写的人又铺开了新的一卷', 'write', 8, { cx: 190, cy: 182, z: 1.6, done: 1 }],
  ['不都写在', 'books', 7, { cx: 250, cy: 120, z: 1.6 }],
  ['走到王的门口', 'gate', 6, { cx: 200, cy: 148, z: 1.0, mx: 160 }],
  ['从前他天天坐在这块石头上', 'past', 7, { cx: 140, cy: 160, z: 1.2 }],
  ['全国除了王，就数他最大', 'gate', 6, { cx: 150, cy: 160, z: 1.6, mx: 140 }],
  ['一个女人抱着孩子走过来', 'gate', 6, { cx: 160, cy: 172, z: 1.5, wx: 192 }],
  ['请她慢慢说', 'gate', 7, { cx: 112, cy: 184, z: 1.95, sit: 1, wx: 150 }],
  ['来的人越来越多', 'gate', 7, { cx: 150, cy: 150, z: 1.0, crowd: 1 }],
  ['以斯帖从宫里走出来', 'night', 7, { cx: 214, cy: 150, z: 1.25, ex: 236 }],
  ['孩子们也挤过来听', 'night', 7, { cx: 118, cy: 178, z: 1.6, kids: 1 }],
  ['问她是谁家的女儿', 'night', 6, { cx: 216, cy: 176, z: 1.9, ask: 1 }],
  ['以斯帖看着镜子，没有回答', 'mirror', 6, { cx: 352, cy: 174, z: 2.0 }],
  ['她弯下腰，告诉了她', 'night2', 7, { cx: 218, cy: 186, z: 2.4, bend: 1 }],
  ['王的门一直开着', 'night2', 8, { cx: 200, cy: 130, z: 0.72 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), E = estherStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, sky, oil, camel, jar, ship, sea, wash } = S;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const wrap = (x) => ((x % 1) + 1) % 1;
  const sack = (x, y, k = 1, c = '#c9a468') => put(x, y, k, () => { oval(0, -9, 13, 10, c); poly([[-4, -17], [-7, -24], [7, -24], [4, -17]], c); limb([[-5, -17], [5, -17]], '#7a4a34', 2.4); oval(4, -7, 6, 6, 'rgba(90,50,30,.14)'); });
  const chest = (x, y, k = 1) => put(x, y, k, () => { box(-22, -22, 44, 22, '#8a5436', 2); poly([[-24, -22], [-19, -33], [19, -33], [24, -22]], '#a0663f'); for (const u of [-15, 11]) box(u, -33, 4, 33, '#f0b451'); box(-4, -20, 8, 8, '#f0b451', 1); });
  const heap = (x, y) => { for (const [u, w, k] of [[-46, 0, 1], [-20, 2, 1.1], [8, 0, 1], [-34, -17, 0.95], [-6, -17, 1]]) sack(x + u, y + w, k, u % 4 ? '#c9a468' : '#b98f58'); };
  /** 摊在桌上的皮卷；n 行，hot 那一行亮着 */
  const page = (x0, y0, x1, y1, n, hot = -1, hw = 0.4) => { box(x0, y0, x1 - x0, y1 - y0, '#ecd9ae'); for (const x of [x0, x1]) { limb([[x, y0 - 6], [x, y1 + 6]], '#c9a870', 12); limb([[x, y0 - 13], [x, y0 - 8]], '#8a5a34', 6); limb([[x, y1 + 8], [x, y1 + 13]], '#8a5a34', 6); } for (let k = 0; k < n; k++) { const y = y0 + 16 + k * 11, w = k === hot ? hw : 0.82 + RN[k] * 0.14; if (k === hot) glow((x0 + x1) / 2 - 20, y, 46, 0.7, '240,160,50'); limb([[x0 + 16, y], [lerp(x0 + 16, x1 - 16, w), y]], k === hot ? '#b8433a' : 'rgba(90,56,40,.5)', k === hot ? 2.6 : 1.6); } };

  /** 王的门口，傍晚到夜里 */
  const gate = ({ now, p, B }) => {
    const night = B.set !== 'gate', v = cam(p, now); E.gate(v, now, { time: night ? 'night' : 'dusk' });
    lens(v, 1, () => {
      // 楼上的窗，亮着灯
      if (night) { box(396, 62, 60, 74, '#6f6892', 3); g.save(); g.beginPath(); g.rect(402, 68, 48, 62); g.clip(); box(402, 68, 48, 62, '#f0b86a'); g.restore(); box(392, 129, 68, 8, '#8079a2', 2); glow(426, 100, 60, 0.35); }
      E.guard(330, 236, { face: -1 });
      if (night) for (const [x, y] of [[24, 236], [300, 236]]) E.lamp(x, y, now, 1, 82);
      const s = ramp(p.sit, 0.62, 1), x = p.sit > 0 ? lerp(p.mx, GATE.bench, ramp(p.sit, 0, 0.6)) : p.mx, st = gait('mord', x);
      if (p.crowd > 0.01) { const c = p.crowd; for (const [w, a, b, y, k] of [['elder', -260, -34, 240, 0.96], ['man', -300, -72, 244, 1], ['woman2', 520, night ? 354 : 262, 244, 0.95], ['man2', 560, night ? 384 : 298, 240, 0.98]]) { const X = night ? b : lerp(a, b, c); person(w, X, y, { k, face: X < 92 ? 1 : -1, step: night ? null : gait(w, X), nod: 0.12, h1: [15, -54], h2: [11, -51], breath: Math.sin(now * 1.3 + b) * 0.6 }); } }
      person('mordlord', s > 0.5 ? 92 : x, s > 0.02 ? lerp(244, FLOOR, s) : 244, { sit: s, seat: GATE.sitH, face: s > 0.3 ? 1 : p.wx < 300 && p.sit < 0.02 ? 1 : -1, step: s > 0.02 ? null : st, lean: 0.16 * s, nod: 0.14 * s, h1: s > 0.6 ? (p.kids > 0.4 ? [32, -46 + Math.sin(now * 1.8) * 2] : [27, -30]) : null, breath: Math.sin(now * 1.3) * 0.7 });
      const wx = p.wx, f = wx > 92 ? -1 : 1; if (wx < 410) { person('mother', wx, 246, { k: 0.98, face: f, step: gait('mother', wx), nod: 0.16, h1: [17, -62], h2: [12, -54] }); put(wx + f * 14, 246 - 62, 1, () => { oval(0, 0, 8, 12, '#f1e6cc', f * 0.5); oval(f * 3, -11, 5.4, 5.6, '#b57c55'); poly([[-6 * f, -10], [-1 * f, -17], [6 * f, -15], [0, -11]], '#f1e6cc'); }, 0); limb([[wx + f * 6, 246 - 50], [wx + f * 20, 246 - 54]], '#c98a4a', 6); oval(wx + f * 22, 246 - 55, 4, 4, '#ad7449'); }
      // 以斯帖从宫门里出来，站在旁边听；孩子问她，她弯下腰
      if (night) person('estherqueen', p.ex, 248, { k: 1.0, face: -1, step: gait('es', p.ex), lean: 0.42 * p.bend, nod: 0.12 + 0.2 * p.bend, h1: [lerp(14, 26, p.bend), lerp(-54, -50, p.bend)], h2: [10, -51], breath: Math.sin(now * 1.4) * 0.6 });
      if (p.kids > 0.01) for (const [w, a, b, y, k] of [['girl', 330, 136, 264, 0.6], ['kid2', -160, 58, 264, 0.58], ['child', 380, 206, 266, 0.62]]) { const X = lerp(a, b, ramp(p.kids, 0, 0.95)), sees = night && w === 'child' && p.ask > 0.3, sit = w === 'kid2' ? ramp(p.kids, 0.95, 1) : 0; person(w, X, y, { k, face: X < 92 || sees ? 1 : -1, step: sit ? null : gait('k' + w, X), sit, seat: 10, legs: 'cross', nod: sees ? -0.24 : -0.14, h1: sit > 0.5 ? null : [16, -50] }); }
    });
  };

  const books = ({ now, p }) => {
    const v = cam(p, now); wash(['#2a1c2e', '#5a3a3c', '#7a5040']);
    lens(v, 1, () => { box(-1500, -900, 3400, 1130, '#5d3a34'); for (let r = -7; r < 6; r++) { const y = 26 + r * 38; for (let n = -12; n < 22; n++) { const i = ((n + 12) * 13 + (r + 7) * 29) % 500, x = n * 42; if (RN[i] > 0.08) for (let k = 0; k < 3; k++) { oval(x + 9 + k * 12, y - 7, 5.6, 5.6, ['#e6d2a4', '#d2b880', '#c9a870', '#eadcb8'][(i + k) % 4]); oval(x + 9 + k * 12, y - 7, 1.8, 1.8, '#8a5a34'); } if (RN[i + 40] > 0.4) for (let k = 0; k < 2; k++) { oval(x + 15 + k * 12, y - 17, 5.6, 5.6, ['#d2b880', '#e6d2a4'][k]); oval(x + 15 + k * 12, y - 17, 1.8, 1.8, '#8a5a34'); } } box(-1500, y, 3400, 5, '#8a5a3c'); } for (let n = -5; n < 9; n++) box(n * 105 - 4, -900, 8, 1130, '#8a5a3c');
      flat(228, '#4a2c2c'); limb([[286, 236], [262, 40]], '#c9965c', 5); limb([[318, 236], [294, 40]], '#c9965c', 5); for (let n = 0; n < 9; n++) limb([[284 - n * 2.5, 222 - n * 20], [316 - n * 2.5, 222 - n * 20]], '#c9965c', 4); person('scribe', 292, 162, { face: -1, k: 0.96, h1: [24, -84 + Math.sin(now) * 2], h2: [12, -62] }); E.scroll(292 - 26, 160 - 80, 0.8, 0, 1.3);
      person('eunuch', 120, 240, { h1: [22, -58], h2: [18, -54], nod: -0.12 }); for (let n = 0; n < 3; n++) E.scroll(142, 180 - n * 7, 0.8, 0, 1.45); E.lamp(196, 236, now, 1, 70); });
  };

  return {
    gate, night: gate, night2: gate, books,
    /** 海边：船来了，人扛着袋子下来；右边骆驼从陆路来 */
    sea({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 20, 14], hills: null });
      lens(v, 0.5, () => { poly([[-330, 196], [-280, 168], [-220, 158], [-150, 172], [-96, 196]], '#8fa8a8'); poly([[20, 196], [56, 178], [104, 172], [150, 186], [170, 196]], '#9fb4ae'); sea(0, now, { base: 184 }); for (const [x, k] of [[-120, 0.3], [60, 0.24]]) ship(x + now * 1.5 % 60, 194, k, { now, sail: 1 }); });
      lens(v, 1, () => {
        sea(1, now, { base: 184 }); ship(lerp(-120, 66, p.near), 214 + Math.sin(now * 1.2) * 1.5, 0.92, { now, sail: lerp(0.9, 0.12, p.near), rot: Math.sin(now * 0.9) * 0.012, deck: () => { person('sailor2', -44, 0, { k: 0.72, h1: [22, -60] }); person('captain', 36, 0, { k: 0.72, h1: [26, -70] }); } });
        sea(2, now, { base: 192 }); poly([[-1500, 1100], [-1500, 300], [110, 296], [180, 246], [230, 232], [1900, 226], [1900, 1100]], '#dcc08c'); poly([[110, 296], [180, 246], [230, 232], [236, 238], [190, 254], [124, 302]], '#c9a874'); if (p.near > 0.9) fade(ramp(p.near, 0.9, 1), () => limb([[146, 194], [226, 238]], '#8a5a34', 6));
        heap(340, 246); chest(402, 248); chest(300, 262, 0.9); sack(372, 262);
        if (p.near > 0.98) for (let n = 0; n < 3; n++) { const u = wrap(now * 0.09 + n / 3), x = lerp(150, 300, u), y = x < 226 ? lerp(196, 238, (x - 150) / 76) : 242, a = cl(u * 14) * cl((1 - u) * 14); if (a > 0.6) { person(['sailor', 'sailor2', 'servant'][n], x, y, { k: 0.94, step: now * 5 + n, lean: 0.26, nod: 0.1, h1: [2, -98], h2: [-10, -88] }); sack(x + 1, y - 84, 1); } }
        person('scribe', 428, 244, { face: -1, h1: [24, -58], h2: [20, -52], nod: 0.2 }); put(404, 184, 1, () => { box(-8, -11, 16, 22, '#a8744a', 2); });
        for (let n = 0; n < 3; n++) { const x = 560 + n * 112 - (now * 5) % 30; camel(x, 240, 1.06, now + n, { face: -1, load: 1, go: 1 }); } person('man2', 500 - (now * 5) % 30, 244, { face: -1, step: now * 3, h1: [22, -52] }); for (const x of [470, 820, 960]) S.palm(x + 40, 234, 1, now + x);
      });
    },
    /** 大殿：贡物堆在台阶下，末底改站在王旁边 */
    hall({ now, p }) {
      const v = cam(p, now); E.hall(v, now, { queen: 1 });
      lens(v, 1, () => { E.guard(-60, 236, {}); person('mordlord', 383, HALL.dais, { k: 1.0, face: -1, h1: [15, -56], h2: [11, -53], breath: Math.sin(now * 1.3) * 0.7 }); person('ahasuerus', HALL.seat, HALL.dais, { k: 1.04, face: -1, sit: 1, seat: HALL.sitH, h2: [21, -41], h1: [20, -38], breath: Math.sin(now * 1.2) * 0.6 }); E.scepter(HALL.seat - 20, HALL.dais - 40, 44, -0.42);
        heap(178, 244); chest(116, 246, 1.1); for (const [x, k] of [[214, 0.8], [230, 0.95]]) jar(x, 248, k, '#e0a040'); for (let n = 0; n < 3; n++) { const u = wrap(now * 0.05 + n / 3), x = lerp(-190, 60, u), a = u < 0.86; if (a || n === 9) { person(['sailor', 'servant', 'sailor2'][n], x, 248, { step: now * 4.6 + n, lean: 0.24, h1: [2, -98], h2: [-10, -88] }); sack(x + 1, 248 - 90, 1); } } });
    },
    /** 睡不着的那一夜 */
    bed({ now, p }) {
      const v = cam(p, now); E.bedroom(v, now, {}); lens(v, 1, () => { person('kingbed', 242, 236, { k: 1.04, face: -1, sit: 1, seat: 34, lean: 0.2, nod: 0.14, h1: [24, -44], h2: [18, -40], breath: Math.sin(now * 1.3) * 0.7 }); person('page', 108, 240, { nod: 0.2, h1: [30, -62], h2: [24, -52] }); E.scroll(144, 178, 0.95, 1, 0.12); });
    },
    /** 从前在女院：宫女替她梳头，问她家在哪里 */
    mirror({ now, p }) {
      const v = cam(p, now); E.chamber(v, now, { night: 0.9 });
      lens(v, 1, () => { box(328, 218, 34, 6, '#7a4a34', 2); for (const u of [333, 357]) limb([[u, 222], [u, 240]], '#5f3828', 4); person('estherhair', 340, 240, { sit: 1, seat: 21, nod: 0.08, breath: Math.sin(now * 1.4) * 0.6 }); person('maid', 300, 242, { lean: 0.08, h1: [22, -70 + Math.sin(now * 1.8) * 6], h2: [18, -64] }); put(324, 172 + Math.sin(now * 1.8) * 7, 1, () => { box(-2, -5, 5, 12, '#f0dfba', 1); for (let n = 0; n < 4; n++) limb([[3, -4 + n * 3], [8, -4 + n * 3]], '#f0dfba', 1.2); }, 0.2); });
    },
    /** 书上那一小行 */
    line({ now, p }) { const v = cam(p, now); wash(['#2a1c2c', '#5a3a38']); lens(v, 1, () => { box(-1500, -400, 3400, 1200, '#6b4232'); for (let n = 0; n < 16; n++) limb([[-1400, -100 + n * 28], [1900, -96 + n * 28]], 'rgba(40,20,20,.18)', 1.5); page(70, 66, 336, 244, 15, 8, 0.24 + 0.18); oil(358, 210, 1.3, now, 1); }); },
    /** 书记写新的一卷：一行一行多出来 */
    write({ s, now, p }) {
      const v = cam(p, now); wash(['#2a1c2e', '#5a3a3c', '#7a5040']); lens(v, 0.8, () => { box(-1500, -400, 3400, 700, '#5d3a34'); for (let r = 0; r < 4; r++) { box(-1500, 46 + r * 42, 3400, 5, '#8a5a3c'); for (let n = -30; n < 60; n++) if (RN[(n + 30) * 3 + r] > 0.15) oval(n * 14, 39 + r * 42, 5.6, 5.6, ['#e6d2a4', '#d2b880', '#c9a870'][(n + 60 + r) % 3]); } });
      lens(v, 1, () => { flat(234, '#4a2c2c'); glow(230, 190, 150, 0.55, '255,190,110'); const wx = wrap(now * 0.25) * 60; person('scribe', 112, 246, { sit: 1, seat: 12, legs: 'cross', lean: 0.3, nod: 0.3, h1: [44 + wx * 0.12, -42], h2: [36, -40] }); person('eunuch', 312, 244, { face: -1, nod: 0.24, h1: [20, -54], h2: [14, -50] });
        box(134, 208, 150, 8, '#8a5a3c', 2); for (const x of [146, 266]) box(x, 216, 8, 34, '#6b4430'); poly([[154, 208], [172, 188], [262, 188], [246, 208]], '#ecd9ae'); for (let k = 0; k < 6; k++) { const q = ramp(s, 0.6 + k * 1.0, 1.5 + k * 1.0), y = 191 + k * 3, x0 = 174 - k * 2.6; if (q > 0.02) limb([[x0, y], [x0 + 74 * q, y]], '#8a4a30', 1.3); } limb([[172, 187], [153, 209]], '#c9a870', 6); limb([[262, 187], [245, 209]], '#c9a870', 6); limb([[112 + 46 + wx * 0.12, 204], [112 + 52 + wx * 0.12, 184]], '#5a3a28', 2.2); oil(274, 206, 0.95, now, 1); });
    },
    /** 从前：哈曼走过，人人跪下，只有他坐着 */
    past({ s, now, p }) {
      const v = cam(p, now); E.gate(v, now, { time: 'day' });
      lens(v, 1, () => { E.guard(330, 236, { face: -1 }); person('mordecai', GATE.bench, FLOOR, { sit: 1, seat: GATE.sitH, h1: [24, -31], breath: Math.sin(now * 1.3) * 0.6 }); const x = lerp(290, 176, ramp(s, 0.2, 3.6)); oval(x, 246, 22, 4, 'rgba(70,40,40,.3)'); person('haman', x, 245, { k: 1.04, face: -1, step: gait('haman', x), lean: -0.05, h1: [16, -54] }); for (const [w, X, y, f] of [['noble', 6, 250, 1], ['noble2', -60, 246, 1], ['man', 236, 262, -1], ['servant', 40, 268, 1]]) E.bowing(w, X, y, ramp(s, 0.6, 2), { face: f, k: 0.96 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
