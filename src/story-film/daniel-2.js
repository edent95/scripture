// 《但以理书》第 2 章，「讲成故事」的写法：王要人说出他自己忘了的梦，说不出就死；但以理求时间，夜里得了答案，说出那座大像和那块石头。
// 人是平涂的（people.js），长相在 bible-stage.js，巴比伦王宫在 babylon-stage.js；上帝不画，只有上面来的光。大像照经文的字面画，没有五官；后面几个国是谁，经文没说，画面也不说。
import { cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, BED, HALL, babylonStage } from './babylon-stage.js';

const START = {
  bed: { cx: 190, cy: 160, z: 1.2, up: 0, dream: 0 },
  ask: { cx: 200, cy: 140, z: 0.8, x: 0, stand: 0, point: 0, plead: 0, kneel: 0, rage: 0 },
  street: { cx: 200, cy: 150, z: 1.05 },
  home: { cx: 200, cy: 150, z: 1.05, open: 0, ar: 1, tell: 0 },
  time: { cx: 210, cy: 145, z: 1, near: 0 },
  arcade: { cx: 60, cy: 150, z: 1.2, x: 20 },
  pray: { cx: 200, cy: 170, z: 1.15, kneel: 1, oil: 1, lit: 0, look: 0, up: 0, dawn: 0 },
  meet: { cx: 200, cy: 150, z: 1.1, run: 0 },
  king: { cx: 220, cy: 142, z: 0.9, in: 1, lean: 0, grip: 0, say: 0, crown: 0, hush: 0 },
  dream: { cx: 200, cy: 132, z: 0.85, stone: 0, brk: 0, wind: 0, grow: 0 },
  nations: { cx: 200, cy: 110, z: 1.4 },
  clay: { cx: 200, cy: 150, z: 1.4, apart: 0 },
  mount: { cx: 200, cy: 150, z: 1.1 },
  down: { cx: 240, cy: 145, z: 1, step: 0, bow: 0, smoke: 0 },
  raise: { cx: 200, cy: 150, z: 1, ask: 0 },
  gate: { cx: 200, cy: 140, z: 0.8 },
  alone: { cx: 250, cy: 130, z: 0.9 },
  gold: { cx: 200, cy: 130, z: 0.9, up: 0 },
};
export const BEATS = chain(START, [
  ['王从床上坐了起来', 'bed', 6, { cx: 190, cy: 160, z: 1.25, up: 1 }],
  ['现在他只想睡觉', 'bed', 6, { cx: 182, cy: 164, z: 2.1, dream: 1 }],
  ['他叫人把替他占卜的', 'ask', 7, { cx: 140, cy: 142, z: 0.95, x: 1 }],
  ['「我做了一个梦，」王说', 'ask', 6, { cx: 300, cy: 146, z: 1.9 }],
  ['智者们松了口气', 'ask', 6, { cx: 140, cy: 162, z: 1.7, plead: 1 }],
  ['这件事我已经记不起来了', 'ask', 6, { cx: 312, cy: 140, z: 2.4, plead: 0 }],
  ['说不出，就是死', 'ask', 6, { cx: 220, cy: 142, z: 1.1, point: 1 }],
  ['智者们愣住了', 'ask', 7, { cx: 110, cy: 160, z: 1.45, point: 0, plead: 1 }],
  ['你们是在拖延时间', 'ask', 6, { cx: 300, cy: 128, z: 1.6, stand: 1, point: 1, plead: 0 }],
  ['领头的跪了下来', 'ask', 6, { cx: 176, cy: 184, z: 2, kneel: 1, point: 0 }],
  ['可是神明并不和人住在一起', 'ask', 6, { cx: 200, cy: 128, z: 0.85 }],
  ['王大怒，下令', 'ask', 6, { cx: 292, cy: 132, z: 1.8, rage: 1, point: 1 }],
  ['一家一家去敲门', 'street', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['从头到尾都不知道', 'home', 6, { cx: 150, cy: 160, z: 1.5 }],
  ['手按在刀上', 'home', 6, { cx: 292, cy: 152, z: 1.6, open: 1, tell: 0 }],
  ['但以理没有喊，也没有跑', 'home', 6, { cx: 254, cy: 154, z: 2, open: 1, tell: 1 }],
  ['听完，但以理自己走进王宫', 'arcade', 7, { cx: 270, cy: 148, z: 1.05, x: 290 }],
  ['他只求一样东西：时间', 'time', 6, { cx: 236, cy: 146, z: 1.35, near: 1 }],
  ['他的手心全是汗', 'arcade', 6, { cx: 420, cy: 160, z: 2.1, x: 420 }],
  ['把门关上，把事情告诉', 'pray', 6, { cx: 200, cy: 158, z: 1.25, kneel: 0 }],
  ['四个人一起跪下', 'pray', 7, { cx: 190, cy: 178, z: 1.5, kneel: 1, oil: 0.8 }],
  ['夜越来越深', 'pray', 6, { cx: 104, cy: 112, z: 3, oil: 0.25 }],
  ['在夜里的异象中', 'pray', 8, { cx: 196, cy: 140, z: 1.1, oil: 0.12, lit: 1 }],
  ['三个同伴都在看着他', 'pray', 6, { cx: 176, cy: 188, z: 2, lit: 0.25, look: 1 }],
  ['他先称颂天上的上帝', 'pray', 6, { cx: 226, cy: 160, z: 1.7, lit: 0.6, up: 1 }],
  ['他知道黑暗里有什么', 'pray', 6, { cx: 200, cy: 140, z: 0.95, lit: 1, up: 1 }],
  ['窗外的星星一颗一颗淡了', 'pray', 7, { cx: 266, cy: 158, z: 1.45, lit: 0.2, dawn: 1, oil: 0 }],
  ['但以理去找亚略', 'meet', 6, { cx: 206, cy: 154, z: 1.5 }],
  ['亚略急急忙忙把他带进大殿', 'king', 7, { cx: 190, cy: 142, z: 1.1, in: 1 }],
  ['王往前探出身子', 'king', 6, { cx: 304, cy: 146, z: 2, lean: 1 }],
  ['只要说一声能', 'king', 6, { cx: 206, cy: 156, z: 2.4 }],
  ['只有天上有一位上帝', 'king', 6, { cx: 220, cy: 134, z: 1.15, say: 1 }],
  ['然后他说起那天夜里', 'bed', 6, { cx: 200, cy: 140, z: 0.95, up: 0, dream: 1 }],
  ['王的手抓紧了扶手', 'king', 5, { cx: 302, cy: 172, z: 3, lean: 1, grip: 1 }],
  ['王看见的是一座大像', 'dream', 7, { cx: 200, cy: 116, z: 0.92 }],
  ['头是金的', 'dream', 6, { cx: 200, cy: 54, z: 2.2 }],
  ['肚子和腰是铜的', 'dream', 6, { cx: 200, cy: 146, z: 2.1 }],
  ['一部分铁，一部分泥', 'dream', 6, { cx: 200, cy: 212, z: 2.9 }],
  ['有一块石头被凿下来', 'dream', 6, { cx: 330, cy: 92, z: 1.5, stone: 0.3 }],
  ['石头正打在脚上', 'dream', 5, { cx: 212, cy: 196, z: 1.9, stone: 1, brk: 0.16 }],
  ['一层一层全塌下来', 'dream', 9, { cx: 210, cy: 140, z: 0.95, brk: 1, wind: 1 }],
  ['那块石头却越长越大', 'dream', 8, { cx: 200, cy: 124, z: 0.75, grow: 1 }],
  ['这就是他的梦，一点也不差', 'king', 6, { cx: 236, cy: 146, z: 1.4, lean: 0, hush: 1 }],
  ['你就是那个金头', 'king', 6, { cx: 216, cy: 150, z: 1.9, say: 1, hush: 1 }],
  ['摸到了自己头上的金冠', 'king', 6, { cx: 312, cy: 134, z: 2.7, say: 0, crown: 1 }],
  ['会有另一个国兴起', 'nations', 9, { cx: 200, cy: 184, z: 1.5 }],
  ['铁和泥捏在一起', 'clay', 7, { cx: 200, cy: 150, z: 1.7, apart: 1 }],
  ['天上的上帝要立一个国', 'mount', 8, { cx: 200, cy: 130, z: 0.85 }],
  ['这个梦是确实的', 'king', 6, { cx: 200, cy: 152, z: 2.1, hush: 1, crown: 0 }],
  ['走下一级台阶', 'down', 7, { cx: 262, cy: 150, z: 1.35, step: 1 }],
  ['巴比伦的王俯伏在地', 'down', 7, { cx: 214, cy: 178, z: 1.6, step: 1, bow: 1 }],
  ['献上供物和香', 'down', 7, { cx: 170, cy: 146, z: 1, smoke: 1 }],
  ['现在管着巴比伦全省', 'raise', 7, { cx: 200, cy: 146, z: 1.15 }],
  ['但以理没有忘记', 'raise', 7, { cx: 150, cy: 154, z: 1.55, ask: 1 }],
  ['留在王的朝门', 'gate', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['大殿空了', 'alone', 7, { cx: 290, cy: 138, z: 1.35 }],
  ['他也造了一座像', 'gold', 8, { cx: 200, cy: 112, z: 0.75, up: 1 }],
]);

const FRIENDS = ['friend1', 'friend2', 'friend3'], WISE = ['wiseman', 'wise1', 'wise2', 'wise3', 'wise1', 'wise2'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, BABYLON_FOLK), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, above, wash, blaze } = S, mix = Y.mix;
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const br = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.6;
  const cycle = (x, m) => ((x % m) + m) % m;
  /** 坐着或站着的王 */
  const king = (now, o = {}) => person('nebuchadnezzar', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: [20, -48], breath: br(now), ...o });
  const sentry = (x, y, f) => { person('guard', x, y, { face: f, h1: [14, -62] }); Y.spear(x + 13 * f, y); };

  // —— 大像 ——
  const M = { gold: ['#f0b83e', '#c2862a', '#ffe08c'], silver: ['#c9d4e0', '#94a4b8', '#f3f8fc'], bronze: ['#a8722e', '#7b4f1c', '#dcaa5c'], iron: ['#5f6a7c', '#434c5e', '#8f9cb0'], clay: ['#b9553c', '#8f3d2a', '#dd8468'] };
  /** 一块一块的零件：[颜色, 多边形, 倒下时先后]；中心 (200, 236)，高约 212 */
  const PARTS = [
    ['iron', [[166, 236], [168, 222], [190, 216], [193, 236]], 0], ['iron', [[207, 236], [210, 216], [232, 222], [234, 236]], 0],
    ['clay', [[166, 236], [167, 229], [176, 225], [181, 229], [180, 236]], 0], ['clay', [[186, 218], [192, 216], [193, 227], [187, 229]], 0], ['clay', [[218, 236], [219, 227], [226, 223], [230, 228], [234, 231], [234, 236]], 0], ['clay', [[208, 224], [213, 220], [216, 226], [210, 231]], 0],
    ['iron', [[172, 220], [170, 186], [173, 152], [196, 152], [195, 186], [191, 220]], 1], ['iron', [[209, 220], [205, 186], [204, 152], [227, 152], [230, 186], [228, 220]], 1],
    ['bronze', [[168, 156], [169, 128], [177, 104], [223, 104], [231, 128], [232, 156], [203, 160], [200, 150], [197, 160]], 2],
    ['silver', [[176, 108], [166, 74], [170, 60], [190, 54], [210, 54], [230, 60], [234, 74], [224, 108]], 3], ['silver', [[169, 61], [157, 70], [152, 100], [157, 132], [167, 131], [165, 102], [172, 80]], 3], ['silver', [[231, 61], [243, 70], [248, 100], [243, 132], [233, 131], [235, 102], [228, 80]], 3],
    ['gold', [[191, 58], [191, 50], [184, 42], [184, 28], [191, 20], [209, 20], [216, 28], [216, 42], [209, 50], [209, 58]], 4],
  ];
  const statue = (now, brk = 0, { only = null, a = 1 } = {}) => {
    if (brk < 0.02) for (const [y, r, c] of only ? [] : [[40, 120, '255,220,130'], [90, 120, '210,226,255'], [140, 90, '255,190,130']]) glow(200, y, r, 0.34 * a, c);
    for (const [m, pts, o] of PARTS) {
      if (only && !only.includes(o)) continue;
      const [c, d, h] = M[m], t = cl((brk - 0.06 - o * 0.05) / 0.5), cx = pts.reduce((q, p) => q + p[0], 0) / pts.length, cy = pts.reduce((q, p) => q + p[1], 0) / pts.length, k = 1 - ramp(brk, 0.42 + o * 0.03, 0.72 + o * 0.03); if (k < 0.03) continue;
      const fall = t * t, side = (cx < 200 ? -1 : 1) * (o % 2 ? 1 : -1);
      put(cx + side * fall * (10 + o * 9), lerp(cy, 228 - (o % 3) * 6, fall), k, () => { const q = pts.map(([x, y]) => [x - cx, y - cy]); poly(q, c); const w = Math.max(...q.map((p) => p[0])); g.save(); g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip(); box(w * 0.42, -80, 80, 160, d); limb([[-w * 0.62, -70], [-w * 0.62, 70]], h, 2.4);
        if (m === 'gold') { box(-20, -23, 40, 60, d); oval(0, -3, 11.5, 13, h); oval(0, -3, 9.6, 12, c); poly([[-11.5, 2], [11.5, 2], [10, 21], [-10, 21]], d); for (let n = 0; n < 3; n++) for (let q = 0; q < 4; q++) oval(-7.2 + q * 4.8, 6.4 + n * 5, 1.9, 1.9, c); box(-20, -23, 40, 9, h); for (let n = -2; n <= 2; n++) poly([[n * 7 - 3, -14.6], [n * 7, -21.6], [n * 7 + 3, -14.6]], d); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) limb([[e * 13.4 - 2, -9 + n * 5], [e * 13.4 + 2, -9 + n * 5]], c, 1.6); }
        if (o === 3 && cx === 200) { limb([[-24, -22], [0, -6], [24, -22]], d, 2.6); limb([[0, -6], [0, 24]], d, 2); limb([[-30, 14], [30, 14]], h, 1.4); } if (o === 2) { box(-40, -26, 80, 7, h); for (let n = -4; n <= 4; n++) limb([[n * 7.4, -14], [n * 8.4, 40]], d, 1.8); } if (o === 1) { limb([[-14, -4], [0, 2], [14, -4]], h, 2); limb([[-20, 26], [20, 26]], d, 3); }
        g.restore(); if (brk > 0.03 && t < 0.4 && (o === 1 || o === 2)) limb([[-6, -10], [1, -2], [-3, 6], [5, 13]], '#1c1830', 1.8);
      }, side * fall * (0.5 + o * 0.22));
    }
  };
  /** 一地碎屑，风一来往右边飞走 */
  const chaff = (now, brk, wind) => { const a = ramp(brk, 0.5, 0.8); if (a < 0.02) return; const C = ['#f0b83e', '#c9d4e0', '#a8722e', '#7d899c', '#b9553c']; for (let n = 0; n < 130; n++) { const w = cl(wind * 1.7 - RN[n] * 0.7), u = w * w; if (u > 0.98) continue; const x = 120 + RN[n + 130] * 170 + u * 620 + Math.sin(now * 3 + n) * 4 * w, y = 236 - RN[n + 260] * 22 * (1 - Math.abs(RN[n + 130] - 0.5) * 1.6) - u * (30 + RN[n + 40] * 150) - Math.sin(u * 7 + n) * 12 * u; oval(x, y, 3.4 * a, 1.7 * a, C[n % 5], n + now * w * 4); } };
  const boulder = (x, y, r, rot) => put(x, y, r / 20, () => { poly([[-20, 4], [-15, -12], [-3, -20], [11, -16], [20, -3], [16, 13], [3, 20], [-13, 16]], '#8f8a94'); poly([[3, 20], [16, 13], [20, -3], [11, -16], [5, -2]], '#6d6876'); limb([[-15, -11], [-3, -18], [9, -14]], '#b8b2ba', 2.4); }, rot);
  const night = () => wash(['#120d2c', '#2b1c50', '#5a3568', '#8a5470'], -140, 236);
  /** 大山，(x, y) 山脚；k 长到多大 */
  const mountain = (x, y, k) => { put(x, y, k, () => { poly([[-330, 0], [-230, -70], [-150, -108], [-84, -170], [-30, -214], [10, -196], [66, -150], [130, -112], [216, -60], [330, 0]], '#8f8a94'); poly([[-30, -214], [10, -196], [66, -150], [130, -112], [216, -60], [330, 0], [60, 0], [30, -80], [-8, -130]], '#6d6876'); poly([[-84, -170], [-30, -214], [10, -196], [34, -176], [8, -178], [-16, -160], [-44, -172], [-66, -152]], '#e6e2ec'); for (const [a, b, c, d] of [[-150, -96, -190, -30], [-90, -130, -110, -50], [80, -118, 116, -40], [150, -84, 200, -20]]) limb([[a, b], [(a + c) / 2 + 8, (b + d) / 2], [c, d]], 'rgba(60,54,74,.35)', 3); }); };

  return {
    /** 寝宫：王醒了；dream 1 时墙上有那座像的影子 */
    bed({ now, p }) {
      const v = cam(p, now), u = p.up; Y.bedroom(v, now, { night: 1, lamp: lerp(0.25, 0.7, u) });
      if (p.dream > 0.02) lens(v, 0.8, () => { const a = p.dream * (0.2 + 0.04 * Math.sin(now * 1.7)); g.save(); g.translate(176 + Math.sin(now * 0.8) * 3, 206); g.scale(0.92, 0.92); g.translate(-200, -236); for (const [, pts] of PARTS) poly(pts, `rgba(14,8,30,${a * 1.5})`); g.restore(); });
      if (p.dream > 0.02) lens(v, 1, () => Y.bedframe(cl(lerp(0.25, 0.7, u))));
      lens(v, 1, () => Y.sleeper('nebnight', BED.x, BED.top, { up: u, now, light: lerp(0.3, 0.6, u), turn: Math.sin(now * 2.4) * (1 - u), nod: 0.24, h1: u > 0.6 ? [15, -52] : undefined, h2: u > 0.6 ? [11, -48] : undefined }));
    },
    /** 夜里的大殿：王问智者 */
    ask({ now, p }) {
      const v = cam(p, now); Y.hall(v, now, { night: 1 });
      lens(v, 1, () => {
        sentry(446, 214, -1); const st = p.stand, r = p.rage, shake = r * Math.sin(now * 9) * 2; king(now, { sit: 1 - st, h1: p.point > 0.05 ? [lerp(20, 38, p.point), lerp(-48, -70 - 14 * r + shake, p.point)] : [20, -48], lean: 0.1 * st + 0.08 * r, breath: br(now) * (1 + r * 2) });
        WISE.forEach((w, n) => { if (!n) return; const x = lerp(-150 - n * 34, 138 - n * 33, p.x), back = 0.12 * ramp(p.point, 0.4, 1) + 0.1 * r; person(w, x, 240 + (n % 2) * 5, { step: gait('w' + n, x), lean: -back + 0.1 * p.plead, nod: p.kneel > 0.5 ? 0.3 : 0.06, h1: p.plead > 0.3 && n % 2 ? [20, -60 + Math.sin(now * 2 + n) * 3] : back > 0.1 ? [18, -72] : [14, -52], breath: br(now, n) }); });
        const x = lerp(-130, 184, p.x), k = p.kneel; Y.kneel('wiseman', x, 246, k, { step: k < 0.1 ? gait('w0', x) : null, lean: 0.14 * p.plead - 0.1 * r, nod: 0.05, h1: k > 0.3 ? [26, -46 + Math.sin(now * 2) * 2] : p.plead > 0.05 ? [lerp(14, 27, p.plead), lerp(-52, -62, p.plead)] : [14, -52], h2: k > 0.3 ? [20, -42] : null, breath: br(now, 5) });
        if (r > 0.3) { person('arioch', 232, 240, { face: 1, nod: 0.24, h1: [14, -56], breath: br(now, 2) }); }
      });
      Y.dim(0.16);
    },
    /** 兵挨家敲门 */
    street({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [60, 20, 11], hills: null }); lens(v, 0.4, () => { Y.ziggurat(330, 210, 0.8, 0.95); Y.roofs(-900, 1300, 206, 50, 1, 0.8, 30); });
      lens(v, 1, () => {
        for (let n = -8; n < 14; n++) { const x = n * 124, h = 128 + RN[n + 20] * 40, lit = n === 1 || n === 2 ? 1 : 0; box(x, 230 - h, 121, h, ['#4a4470', '#433d68', '#514a78'][((n % 3) + 3) % 3]); box(x + 88, 230 - h, 33, h, 'rgba(20,16,50,.25)'); box(x - 2, 226 - h, 125, 7, '#383260'); box(x + 40, 148, 40, 82, '#2a2448', 2); box(x + 44, 152, 32, 78, lit ? '#5a4038' : '#33294a'); box(x + 12, 150, 15, 18, lit ? '#ffcf82' : '#221d3e', 1); if (lit) glow(x + 20, 158, 34, 0.5); } flat(230, '#3a3258'); for (let n = 0; n < 24; n++) box(-300 + n * 46, 240 + (n % 4) * 13, 26, 3, 'rgba(18,14,44,.4)', 1);
        // 打开的门里的人
        box(292, 152, 32, 78, '#ffcf82'); glow(308, 196, 60, 0.6); person('wise2', 312, 236, { k: 0.86, face: -1, lean: -0.1, h1: [16, -66] });
        const tor = (x, y) => { limb([[x, y + 20], [x, y]], '#6b4326', 3); blaze(x, y + 1, 9, 17, now + x); };
        const knock = Math.max(0, Math.sin(now * 6)) * 5; person('guard', 150, 242, { h1: [24 + knock, -72], h2: [-2, -74], breath: br(now) }); tor(148, 158); person('guard', 262, 244, { h1: [27, -60], h2: [16, -52] }); person('arioch', 216, 250, { k: 1.03, h1: [18, -84], breath: br(now, 1) }); tor(235, 152);
        for (let n = 0; n < 2; n++) { const x = cycle(now * 38 + n * 52, 900) - 560; person('guard', x, 262, { step: x * 0.13, h1: [16, -64], lean: 0.08 }); if (n % 2 === 0) tor(x + 18, 190); }
      });
    },
    /** 但以理的家：门开了，亚略站在外面 */
    home({ now, p }) {
      const v = cam(p, now), o = ramp(p.open, 0.05, 0.6); Y.chamber(v, now, { night: 1, lamp: 1, win: [186, 66, 52, 56] });
      lens(v, 1, () => {
        box(304, 88, 82, 146, '#5c4238', 2); box(312, 96, 66, 138, '#141232'); if (o > 0.05) { glow(352, 150, 70, 0.5 * o, '255,170,90'); person('guard', 372, 238, { k: 0.95, face: -1, h1: [18, -76] }); limb([[355, 176], [355, 156]], '#6b4326', 3); blaze(355, 158, 9, 17, now); person('arioch', 334, 242, { face: -1, h1: [12, -44], h2: [6, -42], nod: 0.06 * Math.sin(now * 1.6) * p.tell, breath: br(now, 1) }); limb([[330, 200], [352, 214]], '#c9ccd4', 4); limb([[326, 197], [334, 203]], '#e8b44a', 6); }
        const w = 66 * (1 - o); if (w > 1) { box(312 + 66 - w, 96, w, 138, '#8f6242'); for (const y of [120, 170, 214]) box(312 + 66 - w, y, w, 5, '#6d4832'); } else poly([[378, 96], [396, 90], [396, 244], [378, 234]], '#8f6242');
        const x = lerp(196, 262, o); person('daniel', x, 242, { step: gait('dh', x), h1: p.tell > 0.4 ? [25, -58 + Math.sin(now * 1.8) * 2] : [14, -52], breath: br(now) });
        FRIENDS.forEach((w, n) => person(w, [66, 112, 156][n], 246, { sit: 1, seat: 12, legs: 'cross', face: n === 2 && o < 0.4 ? 1 : 1, h1: [20, -34], h2: [16, -30], nod: o > 0.4 ? -0.1 : 0.28, breath: br(now, n) })); if (o < 0.9) Y.tablet(178, 224, 0.8, 0.9); Y.tablet(134, 224, 0.8, 0.9);
      });
    },
    /** 求时间 */
    time({ now, p }) {
      const v = cam(p, now); Y.hall(v, now, { night: 0.85 });
      lens(v, 1, () => { sentry(446, 214, -1); sentry(70, 240, 1); sentry(20, 240, 1); king(now, { h1: [24, -50], lean: 0.08, nod: 0.06 }); person('daniel', lerp(40, 196, p.near), 246, { step: gait('dt', p.near * 156), h1: p.near > 0.96 ? [24, -58 + Math.sin(now * 1.8) * 2] : [14, -52], h2: [18, -54], breath: br(now, 1) }); }); Y.dim(0.08);
    },
    /** 王宫的长廊 */
    arcade({ now, p }) {
      const v = cam(p, now); Y.terrace(v, now, { kind: 'night', lit: 0.8, garden: 0 });
      lens(v, 1, () => { for (let n = -4; n < 9; n++) { const x = n * 170 + 34; box(x - 17, -300, 34, 530, '#2f3a78'); box(x + 6, -300, 11, 530, '#232c60'); Y.rosettes(x - 17, x + 17, 92, 4, 17, 0.4); box(x - 22, 222, 44, 14, '#8a6a3a', 1); if (n % 2 === 0) { limb([[x + 17, 128], [x + 28, 128]], '#a8742c', 3); blaze(x + 28, 126, 10, 18, now + n); } } const x = p.x, st = gait('arc', x), sweat = x > 400; oval(x, 250, 22, 4, 'rgba(14,12,40,.4)'); person('daniel', x, 249, { k: 1.03, step: st, lean: st === null ? 0.06 : 0.1, nod: sweat ? 0.4 : 0.02, h1: sweat ? [23, -60] : null, h2: sweat ? [19, -56] : null, breath: Math.sin(now * (sweat ? 3 : 1.5)) }); });
    },
    /** 夜里的祷告：四个人跪着；光从上面落下来 */
    pray({ now, p }) {
      const v = cam(p, now), l = p.lit, d = p.dawn, k = p.kneel, dark = cl(0.42 * p.oil + 0.14); Y.chamber(v, now, { night: 1 - 0.65 * d, lamp: p.oil * 0.9 + 0.2 * l, win: [270, 62, 64, 64] });
      lens(v, 1, () => {
        if (d > 0.02) fade(d, () => { box(270, 62, 64, 64, '#8fa8cc'); box(270, 100, 64, 26, '#f0b890'); put(294, 128, 0.2, () => Y.ziggurat(0, 0, 1, 0.5)); for (let n = 0; n < 6; n++) oval(276 + RN[n] * 52, 68 + RN[n + 40] * 26, 1.2, 1.2, `rgba(255,250,236,${cl(1.1 - d + 0.2 * Math.sin(now * 2 + n))})`); box(258, 130, 88, 7, '#8a6a5a', 2); poly([[270, 128], [334, 128], [250, 280], [120, 280]], 'rgba(255,206,170,.13)'); });
        box(372, 90, 66, 142, mix('#33294a', '#8f6242', dark)); for (const y of [116, 166, 212]) box(372, y, 66, 5, mix('#241c38', '#6d4832', dark));
        if (l > 0.02) above(236, 236, l, now);
        FRIENDS.forEach((w, n) => { const x = [166, 122, 78][n], y = 244 + (n % 2) * 5; Y.kneel(w, x, y, k, { face: 1, lean: 0.3 * k * (1 - p.look), nod: (0.34 - 0.36 * p.look) * k + 0.06, h1: k > 0.5 ? [24, lerp(-42, -36, p.look)] : [14, -54], h2: k > 0.5 ? [21, lerp(-40, -33, p.look)] : null, breath: br(now, n) }); });
        Y.kneel('daniel', k < 0.5 ? 222 : 236, 246, k, { face: k < 0.5 ? -1 : 1, lean: 0.26 * k * (1 - p.look) * (1 - p.up), nod: lerp(0.3 * k + 0.04, -0.46, p.up) * (p.up > 0 ? 1 : 1 - p.look), h1: k < 0.5 ? [24, -60 + Math.sin(now * 1.9) * 3] : p.up > 0.3 ? [24, -58] : [24, -42], h2: k < 0.5 ? null : p.up > 0.3 ? [17, -58] : [21, -40], breath: br(now, 4) });
      });
    },
    /** 天亮，在王宫的平台上找到亚略 */
    meet({ now, p }) {
      const v = cam(p, now); Y.terrace(v, now, { kind: 'dawn', night: 0.12, sun: [330, 116, 15] });
      lens(v, 1, () => { sentry(330, 240, -1); person('arioch', 246, 244, { face: -1, h1: [14, -46], breath: br(now, 1) }); person('daniel', 172, 244, { h1: [27, -64 + Math.sin(now * 2) * 3], h2: [16, -52], lean: 0.06, breath: br(now) }); });
    },
    /** 但以理站在王面前 */
    king({ s, now, p, B }) {
      const v = cam(p, now); Y.hall(v, now); const first = B.at.startsWith('亚略'), a = first ? ramp(s, 0, 2.6) : 1;
      lens(v, 1, () => {
        sentry(446, 214, -1); ['wise1', 'wise2', 'wise3'].forEach((w, n) => person(w, 26 - n * 38, 240 + (n % 2) * 5, { nod: p.hush > 0.4 ? -0.04 : 0.14, h1: p.hush > 0.4 && n % 2 === 0 ? [16, -76] : [14, -52], breath: br(now, n) }));
        const gr = p.grip, c = p.crown; king(now, { lean: 0.24 * p.lean, nod: -0.1 * p.lean, h1: c > 0.05 ? [lerp(20, 13, c), lerp(-48, -92, c)] : gr > 0.3 ? [21 + Math.sin(now * 14) * 0.5, -45] : [lerp(20, 24, p.lean), lerp(-48, -50, p.lean)], breath: br(now) * (1 + gr) }); if (gr > 0.3) for (let n = 0; n < 4; n++) limb([[HALL.seat - 25 + n * 2.8, HALL.dais - 49], [HALL.seat - 25.4 + n * 2.8, HALL.dais - 43]], '#a86f48', 2.5);
        const ax = lerp(-60, 150, a); person('arioch', ax, 239, { step: gait('ak', ax), h1: first && a > 0.95 ? [27, -68 + Math.sin(now * 2.4) * 3] : [14, -50], breath: br(now, 2) });
        const x = lerp(-110, 206, a), say = p.say; person('daniel', x, 250, { k: 1.03, step: gait('dk', x), nod: say * -0.12, h1: say > 0.3 ? [lerp(14, 33, say), lerp(-52, -88 + Math.sin(now * 1.7) * 2, say)] : [14, -52], h2: [11, -49], breath: br(now, 3) });
      });
    },
    /** 王的梦：大像、石头、大山 */
    dream({ s, now, p: q0, B }) {
      const p = B.at.startsWith('一层') ? { ...q0, brk: lerp(0.16, 1, cl(s / 5.2)), wind: cl((s - 4) / 4.6) } : q0;
      const v = cam(p, now); night(); const gr = ease(p.grow);
      lens(v, 0.15, () => S.stars(0.8, now)); lens(v, 0.4, () => { ridge(210, 20, '#4a2f60', 0.011, 1); }); if (gr < 0.98) lens(v, 0.8, () => { poly([[300, 236], [340, 130], [372, 72], [404, 58], [440, 84], [520, 150], [640, 236]], '#5f4a72'); poly([[404, 58], [440, 84], [520, 150], [640, 236], [470, 236], [440, 140]], '#4a3860'); limb([[372, 72], [404, 58], [440, 84]], '#8f7aa2', 3); if (p.stone > 0.03) poly([[352, 116], [366, 96], [384, 98], [390, 114], [376, 126], [360, 126]], '#2c1f42'); });
      lens(v, 1, () => {
        flat(234, '#3f2a4e'); for (let n = 0; n < 18; n++) oval(-260 + n * 54, 246 + RN[n] * 40, 20, 3, 'rgba(255,220,190,.07)');
        oval(200, 237, 54 * (1 - p.brk * 0.6), 6, 'rgba(16,10,34,.45)'); statue(now, p.brk);
        const t = p.stone, fly = cl((t - 0.3) / 0.7), mx = 350, my = 104, x = t < 0.3 ? mx + Math.sin(now * 16) * 1.4 * cl(t * 5) : lerp(mx, 226, fly), y = t < 0.3 ? my : lerp(my, 222, fly * fly); const r0 = 15;
        if (gr < 0.02) { if (t > 0.03) { glow(x, y, 46, 0.4, '255,244,214'); boulder(x, y, r0, -fly * 7); } if (p.brk > 0.03 && p.brk < 0.6) for (let n = 0; n < 12; n++) { const u = cl(p.brk * 3 - RN[n] * 0.3), q = (n / 12) * Math.PI; oval(212 + Math.cos(q) * u * (40 + RN[n] * 40), 232 - Math.sin(q) * u * (20 + RN[n + 9] * 30), 6 + 12 * u, 5 + 8 * u, `rgba(226,206,214,${0.4 * (1 - u)})`); } }
        chaff(now, p.brk, p.wind);
        if (gr >= 0.02) { glow(200, lerp(200, 60, gr), 240 * gr + 20, 0.5, '255,240,206'); if (gr < 0.12) boulder(226, 222 - gr * 40, r0 + gr * 120, 0); else mountain(lerp(224, 200, gr), 250, lerp(0.14, 1.32, (gr - 0.12) / 0.88)); }
        // 看着这一切的王，很小
        person('nebnight', 66, 246, { k: 0.5, nod: -0.4, lean: lerp(-0.06, -0.2, p.brk), h1: p.brk > 0.1 ? [16, -88] : null, breath: br(now) }); oval(66, 247, 12, 2.4, 'rgba(16,10,34,.4)');
      });
    },
    /** 一个国接一个国：从胸膛往下看，银，铜，铁 */
    nations({ s, now, p }) {
      const v = cam(p, now); night(); lens(v, 0.15, () => S.stars(0.8, now)); lens(v, 0.4, () => ridge(210, 20, '#4a2f60', 0.011, 1));
      lens(v, 1, () => {
        flat(234, '#3f2a4e'); const on = [ramp(s, 0.4, 1.4), ramp(s, 2.6, 3.6), ramp(s, 4.8, 5.8)]; statue(now, 0);
        // 三排远远的城和旗，跟着那一段亮起来
        [[84, '#c9d4e0', '#94a4b8'], [138, '#a8722e', '#dcaa5c'], [196, '#5f6a7c', '#9fb0c4']].forEach(([y, c, d], n) => { const a = on[n]; if (a < 0.02) return; fade(a, () => { for (const e of [-1, 1]) { const x0 = 200 + e * (64 + n * 2); limb([[200 + e * 44, y], [x0 + e * 6, y]], c, 2); for (let q = 0; q < 5; q++) S.soldier(x0 + e * (18 + q * 15), y + 16, 1.5, c, '#8f5c3c'); S.banner(x0 + e * 12, y + 16, 44, d, now, 1); } }); });
      });
    },
    /** 铁和泥捏不到一起 */
    clay({ now, p }) {
      const v = cam(p, now), a = ease(p.apart); wash(['#4a3040', '#7a4f4a', '#a8744f']);
      lens(v, 1, () => {
        box(-1500, -600, 3400, 800, '#8a5f4c'); for (let n = 0; n < 24; n++) box(-500 + (n % 8) * 170 + (Math.floor(n / 8) % 2) * 80, 20 + Math.floor(n / 8) * 50, 90, 3, 'rgba(60,34,30,.22)', 1); glow(200, 130, 190, 0.35); box(-1500, 196, 3400, 14, '#c08a58'); box(-1500, 210, 3400, 600, '#8f5f3e');
        const o = a * 26; // 左边是铁，右边是泥
        put(178 - o * 0.4, 196, 1, () => { poly([[-52, 0], [-50, -52], [10, -54], [14, -38], [6, -26], [15, -12], [10, 0]], '#5f6a7c'); poly([[-52, 0], [-51, -16], [12, -16], [10, 0]], '#434c5e'); limb([[-46, -47], [6, -49]], '#9fb0c4', 3); }, -0.03 * a);
        put(190 + o, 196, 1, () => { poly([[2, 0], [7, -12], [-2, -26], [6, -38], [3, -54], [44, -50], [58, -30], [56, 0]], '#c9764a'); poly([[2, 0], [6, -12], [57, -14], [56, 0]], '#a05a34'); limb([[12, -47], [40, -44]], '#e8a074', 4); if (a > 0.3) limb([[30, -48], [26, -34], [34, -22], [28, -8]], '#7d4226', 1.8 * a); }, 0.13 * a);
        for (let n = 0; n < 9; n++) { const u = cl(a * 1.5 - RN[n] * 0.4); if (u > 0.02) oval(192 + o * 0.4 + (RN[n + 20] - 0.5) * 34 * u, lerp(150, 194, u * u), 3.4, 2.6, n % 3 ? '#c9764a' : '#a05a34'); }
        // 两只手从两边往中间捏
        const h = (e, x) => { limb([[200 + e * 230, 120], [x + e * 44, 156]], e < 0 ? '#e9dcc0' : '#e9dcc0', 40); limb([[x + e * 46, 156], [x + e * 18, 166]], '#a26a44', 26); for (let n = 0; n < 4; n++) limb([[x + e * 14, 154 + n * 8], [x - e * 8, 152 + n * 9]], '#a26a44', 8.4); limb([[x + e * 16, 152], [x - e * 2, 140]], '#a26a44', 9); }; h(-1, 132 - o * 0.5 + Math.sin(now * 2)); h(1, 246 + o * 1.1 - Math.sin(now * 2));
      });
    },
    /** 那座山，和山下的全地 */
    mount({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: null, hills: null }); lens(v, 0.4, () => { glow(200, 40, 280, 0.75, '255,246,214'); mountain(200, 226, 1.02); });
      lens(v, 0.7, () => { ridge(222, 14, '#8a9a6a', 0.012, 2); limb([[-600, 236], [60, 232], [170, 240], [330, 234], [1100, 238]], '#8fc4d4', 7); });
      lens(v, 1, () => { flat(238, '#a9b56e'); for (let n = -7; n < 12; n++) { S.bush(n * 74 + 20, 246 + (((n % 3) + 3) % 3) * 9, 0.7, '#7f9a56'); } for (const [x, y] of [[90, 252], [126, 260], [290, 256], [330, 264], [-60, 258], [470, 256]]) S.sheep(x, y, 0.8, now + x, '#f2ead9', x > 200 ? -1 : 1, 0.8); S.wheat(-460, 860, 292, 26, now); });
    },
    /** 王走下宝座，俯伏在地 */
    down({ now, p }) {
      const v = cam(p, now); Y.hall(v, now); const x = lerp(312, 244, p.step), y = Y.stepY(x), b = p.bow;
      lens(v, 1, () => {
        sentry(446, 214, -1); ['wise1', 'wise2', 'wise3'].forEach((w, n) => person(w, 0 - n * 36, 240 + (n % 2) * 5, { lean: 0.1 * b, nod: 0.1 + 0.2 * b, h1: n === 1 ? [16, -74] : [14, -52], breath: br(now, n) })); person('arioch', 70, 240, { nod: 0.26 * b, lean: 0.08 * b, breath: br(now, 2) });
        person('daniel', 146, 248, { nod: 0.2 * b, h1: b > 0.4 ? [20, -56] : [14, -52], h2: [12, -50], breath: br(now, 3) });
        Y.bowing('nebuchadnezzar', b > 0.05 ? lerp(244, 236, b) : x, lerp(y, 250, b), b, { face: -1, step: gait('kd', x), breath: br(now) });
        if (p.smoke > 0.02) { const q = p.smoke, u = lerp(-150, 82, q); person('cupbearer', u, 254, { step: gait('cb', u), h1: [23, -56], h2: [18, -54] }); Y.vessel('bowl', u + 24, 202, 1); for (let n = 0; n < 9; n++) { const e = cycle(now * 0.13 + n / 9, 1); oval(u + 24 + Math.sin(e * 6 + n * 0.4) * 9, 184 - e * 110, 3 + e * 9, 4 + e * 8, `rgba(240,232,236,${0.42 * q * (1 - e)})`); } glow(u + 24, 186, 24, 0.5 * q, '255,150,70'); person('servant', u - 46, 254, { step: gait('cb2', u), h1: [23, -54], h2: [18, -52] }); S.jar(u - 23, 204, 0.6); }
      });
    },
    /** 赏赐：白天，但以理带着那三个同伴 */
    raise({ now, p }) {
      const v = cam(p, now), a = p.ask; Y.hall(v, now);
      lens(v, 1, () => {
        sentry(446, 214, -1); king(now, { h1: [30, -62 + Math.sin(now * 1.6) * 2] }); person('daniel', 204, 248, { k: 1.03, face: a > 0.5 ? -1 : 1, h1: a > 0.5 ? [26, -64 + Math.sin(now * 1.8) * 2] : [14, -52], breath: br(now, 1) }); limb([[197, 166], [205, 176], [212, 166]], '#d8892e', 4); limb([[197, 166], [205, 176], [212, 166]], '#ffd277', 2.4);
        FRIENDS.forEach((w, n) => { const x = lerp(-110, 154, a) - n * 40; person(w, x, 246 + (n % 2) * 4, { step: gait('fr' + n, x), nod: 0.12, h1: [14, -52], breath: br(now, n + 2) }); }); ['wise1', 'wise2', 'wise3', 'wiseman'].forEach((w, n) => { const x = lerp(132, -6, a) - n * 36; Y.kneel(w, x, 242 + (n % 2) * 5, 0, { step: gait('wr' + n, x), face: a > 0.02 && a < 0.98 ? -1 : 1, lean: 0.24, nod: 0.26, h1: [18, -50], breath: br(now, n) }); });
        Y.vessel('jug', 238, 246, 0.9); Y.vessel('basin', 262, 250, 0.8, 1);
      });
    },
    /** 王的朝门 */
    gate({ now, p }) {
      const v = cam(p, now); Y.city(v, now, { kind: 'dusk', night: 0.22, lit: 0.8, sun: [60, 110, 17] });
      lens(v, 1, () => { for (const [x, f] of [[142, 1], [258, -1]]) { person('guard', x, 238, { k: 0.54, face: f, h1: [14, -62] }); Y.spear(x + 7 * f, 238, 64); } person('daniel', 200, 246, { k: 0.66, breath: br(now) }); [['man2', 236, 0.62, -1], ['woman', 254, 0.6, -1], ['elder', 170, 0.61, 1]].forEach(([w, x, k, f], n) => person(w, x, 250 + n * 2, { k, face: f, lean: 0.08, nod: 0.1, h1: n === 0 ? [20, -58] : null, breath: br(now, n) })); });
    },
    /** 空了的大殿，王一个人 */
    alone({ now, p }) {
      const v = cam(p, now); Y.hall(v, now, { night: 0.9, lamps: 0.7 }); lens(v, 1, () => king(now, { nod: 0.2, h1: [10, -74], lean: 0.06 })); Y.dim(0.2);
    },
    /** 平原上，架子围着一座金像 */
    gold({ s, now, p }) {
      const v = cam(p, now), up = p.up; sky('dawn', v, now, { sun: [70, 96, 15], y: 212 });
      lens(v, 1, () => {
        flat(234, '#c99f6c'); for (let n = 0; n < 22; n++) oval(-280 + n * 44, 246 + RN[n] * 44, 14, 2.4, 'rgba(120,80,50,.22)'); box(160, 220, 80, 16, '#a8744a'); box(168, 208, 64, 13, '#c08a58');
        const h = 190 * ramp(up, 0.05, 1); g.save(); g.beginPath(); g.rect(100, 208 - h, 200, h); g.clip(); glow(200, 90, 130, 0.5); box(180, 60, 40, 150, '#f0b83e'); box(206, 60, 14, 150, '#c2862a'); limb([[186, 64], [186, 206]], '#ffe08c', 2.6); poly([[176, 62], [184, 54], [216, 54], [224, 62], [222, 116], [178, 116]], '#f0b83e'); poly([[208, 54], [216, 54], [224, 62], [222, 116], [208, 116]], '#c2862a'); box(187, 22, 26, 34, '#f0b83e', 6); box(204, 24, 9, 30, '#c2862a', 3); box(184, 18, 32, 9, '#ffe08c', 2); for (let n = 0; n < 6; n++) limb([[184, 132 + n * 13], [216, 132 + n * 13]], '#c2862a', 1.6); g.restore();
        for (const x of [146, 254]) limb([[x, 236], [x, 14]], '#7a5236', 4); for (let n = 0; n < 5; n++) { const y = 196 - n * 42; limb([[138, y], [262, y]], '#8f6242', 3.4); if (n < 4) limb([[146, y], [254, y - 42]], 'rgba(122,82,54,.55)', 2); }
        for (const [x, y, f] of [[158, 196, 1], [242, 154, -1], [160, 112, 1], [240, 70, -1]]) person('servant', x, y - 1, { k: 0.3, face: f, h1: [26, -70 + Math.sin(now * 5 + x) * 12] }); for (let n = 0; n < 6; n++) { const x = cycle(now * 14 + n * 78, 470) - 330; person('servant', x, 246, { k: 0.34, step: now * 6 + n, lean: 0.2, h1: [18, -56] }); if (n % 2) box(x + 4, 224, 10, 6, '#f0b83e', 1); }
        person('nebuchadnezzar', 330, 250, { k: 0.62, face: -1, nod: -0.3, h1: [22, -76], breath: br(now) }); person('guard', 362, 250, { k: 0.6, face: -1, h1: [14, -62] }); Y.spear(354, 250, 72);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
