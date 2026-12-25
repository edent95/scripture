// 《转法轮经》，「讲成故事」：五个从前的同伴约好不起身迎接他，结果一个个都站了起来；憍陈如盯着一盆水，第一个听懂。
// 佛只画光（siddhartha）。五个人的长相照《佛所行赞》第 12 章；穿紫褐短裙、黑胡子、坐得离光最近的是憍陈如。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  deer: { cx: 200, cy: 170, z: 1, ear: 0 },
  grove: { cx: 170, cy: 150, z: 1, lx: 640, up: 0, act: 0, sit: 0, whisper: 0 },
  fast: { cx: 200, cy: 150, z: 1, bowl: 0, go: 0 },
  thin: { cx: 200, cy: 170, z: 1.2, bowl: 0, go: 0 },
  talk: { cx: 200, cy: 150, z: 1, bright: 1, low: 0 },
  feast: { cx: 200, cy: 150, z: 1 },
  roads: { cx: 200, cy: 150, z: 0.95, mid: 0, steps: 0 },
  house: { cx: 110, cy: 160, z: 1.3, go: 0 },
  town: { cx: 160, cy: 150, z: 1.1 },
  thirst: { cx: 200, cy: 150, z: 1 },
  want: { cx: 200, cy: 160, z: 1.1, x: 110 },
  hand: { cx: 200, cy: 150, z: 1, open: 0 },
  road: { cx: 200, cy: 150, z: 1, lx: 470 },
  room: { cx: 200, cy: 150, z: 1.1, lit: 0 },
  lamps: { cx: 200, cy: 150, z: 1, n: 0 },
  late: { cx: 200, cy: 150, z: 1, bright: 1.2, low: 0 },
  basin: { cx: 200, cy: 150, z: 1, drop: 0, eye: 0 },
  basin2: { cx: 200, cy: 150, z: 1.25, drop: 1, eye: 0 },
  wheel: { cx: 160, cy: 150, z: 1, x: 40 },
  heaven: { cx: 200, cy: 170, z: 1.1, up: 0 },
  worlds: { cx: 200, cy: 150, z: 1.3, on: 0 },
  eve: { cx: 200, cy: 130, z: 0.8, x: 214, carry: 0, turn: 0, night: 0 },
};
export const BEATS = chain(START, [
  ['鹿先看见的', 'deer', 7, { ear: 1, cx: 214, cy: 176, z: 1.35 }],
  ['树下住着五个修行的人', 'grove', 7, { cx: 142, cy: 168, z: 1.25 }],
  ['憍陈如眯起眼睛', 'grove', 7, { lx: 452, cx: 312, cy: 160, z: 1.15 }],
  ['乔达摩本来是个王子', 'fast', 8, { cx: 200, cy: 172, z: 1.3 }],
  ['他又吃起了米饭和粥', 'fast', 7, { bowl: 1, go: 1, cx: 170, cy: 158, z: 1 }],
  ['现在他来了', 'grove', 8, { lx: 450, whisper: 1, cx: 132, cy: 184, z: 1.75 }],
  ['第一个站起来的是谁', 'grove', 7, { lx: 372, up: 1, whisper: 0, cx: 210, cy: 156, z: 1.05 }],
  ['一个人接过了钵', 'grove', 8, { lx: 330, act: 1, cx: 252, cy: 178, z: 1.35 }],
  ['布都拿在手里了', 'grove', 7, { cx: 266, cy: 182, z: 2.3 }],
  ['那个人坐了下来', 'grove', 6, { sit: 1, up: 0, cx: 200, cy: 152, z: 1.02 }],
  ['第一个，「是沉溺在欲乐里」', 'feast', 8, { cx: 214, cy: 154, z: 1.2 }],
  ['憍陈如捏着那条布', 'thin', 8, { cx: 232, cy: 212, z: 2.6 }],
  ['说这话的人，吃过的苦', 'talk', 7, { cx: 262, cy: 180, z: 1.6 }],
  ['两条走不通的路中间', 'roads', 7, { mid: 1, cx: 200, cy: 142, z: 1.02 }],
  ['这条路分成八样', 'roads', 8, { steps: 8, cx: 200, cy: 172, z: 1.55 }],
  ['没有一样是挨饿', 'talk', 6, { cx: 208, cy: 184, z: 2.5 }],
  ['随便推开城里哪一家的门', 'house', 9, { cx: 142, cy: 164, z: 1.3 }],
  ['门口，儿子要出远门了', 'house', 8, { go: 1, cx: 352, cy: 170, z: 1.7 }],
  ['原来不用饿六年', 'town', 7, { cx: 250, cy: 146, z: 0.9 }],
  ['苦从哪里来', 'thirst', 8, { cx: 200, cy: 142, z: 1.12 }],
  ['憍陈如想到自己', 'want', 8, { x: 196, cx: 236, cy: 152, z: 1.25 }],
  ['舍弃它，放下它', 'hand', 8, { open: 1, cx: 212, cy: 138, z: 1.1 }],
  ['佛来的路上就有人拦住', 'road', 7, { lx: 282, cx: 220, cy: 166, z: 1.3 }],
  ['像一间黑屋子', 'room', 8, { lit: 1, cx: 200, cy: 148, z: 1 }],
  ['苦，要看透', 'lamps', 8, { n: 4, cx: 200, cy: 184, z: 1.5 }],
  ['四件，三遍', 'lamps', 8, { n: 12, cx: 200, cy: 142, z: 0.98 }],
  ['现在他说了', 'late', 7, { bright: 1.8, cx: 300, cy: 178, z: 1.9 }],
  ['佛还问过他们一句', 'late', 7, { bright: 1.4, cx: 118, cy: 186, z: 1.65 }],
  ['太阳斜了', 'basin', 7, { drop: 1, cx: 200, cy: 158, z: 1.2 }],
  ['只有憍陈如盯着那盆水', 'late', 7, { low: 1, cx: 232, cy: 200, z: 2.1 }],
  ['这句话没有人塞给他', 'basin2', 9, { eye: 1, cx: 200, cy: 166, z: 1.75 }],
  ['他跟这个人赌了那么久的气', 'late', 7, { low: 0, cx: 262, cy: 170, z: 1.5 }],
  ['法轮转动了', 'wheel', 8, { x: 250, cx: 226, cy: 146, z: 1.02 }],
  ['住在地上的天神', 'heaven', 7, { up: 0.12, cx: 200, cy: 150, z: 1.1 }],
  ['上面一层天听见了', 'heaven', 9, { up: 1, cx: 200, cy: -190, z: 0.95 }],
  ['这一万个世界', 'worlds', 8, { on: 1, cx: 200, cy: 140, z: 0.85 }],
  ['树底下，还是六个人', 'eve', 7, { cx: 190, cy: 150, z: 0.98 }],
  ['佛看着憍陈如', 'eve', 7, { cx: 262, cy: 180, z: 1.75 }],
  ['从这天起，大家叫他', 'eve', 7, { turn: 1, cx: 140, cy: 182, z: 1.55 }],
  ['天快黑了', 'eve', 8, { turn: 0, carry: 1, x: -20, cx: 96, cy: 166, z: 1.25 }],
  ['另外四个人没有走开', 'eve', 8, { night: 1, x: -260, cx: 210, cy: 146, z: 1.02 }],
]);

const LK = (skin, hair, cloth, shade, sash, more) => ({ skin, hair, top: null, edge: '#e0c48a', cloth, shade, sash, ...more });
const FOLK = {
  kon: LK('#96603c', '#4a3a36', '#7f4a63', '#613549', '#e0c48a', { beard: '#4a3a36', bun: 1 }),
  asc4: LK('#a56b45', '#4a3a34', '#a8643c', '#854c2c', '#d9b27a', { bun: 1, robe: 1 }),
  asc5: LK('#a26a44', '#8f8478', '#c08a4a', '#9a6c36', '#e8d3a0', { beard: '#8f8478', bun: 1 }),
};
const FIVE = ['kon', 'ascetic2', 'asc4', 'ascetic3', 'asc5'], AT = [[216, 246], [170, 254], [128, 243], [84, 253], [42, 245]];

const sets = (K) => {
  const S = bcStage(K, FOLK), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, tree, cam, u1, curve, shape, flat, siddhartha, blaze, oil } = S;
  const moving = (p, B, k, e = 3) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const SKIN = '#96603c', DARK = '#7d4d2f';
  /** 鹿野苑：大树、鹿 */
  const park = (v, now, time, { ear = 0, far = 1 } = {}) => {
    S.wild(v, now, { time, sun: time === 'day' ? [330, 22, 17] : time === 'dusk' ? [90, 142, 20] : [90, 34, 15] });
    const n0 = time === 'night'; lens(v, 0.8, () => { for (const [x, k] of [[-120, 1.2], [-20, 0.95], [470, 1.15], [590, 1.3]]) tree(x, 222, k, n0 ? '#26485a' : time === 'dusk' ? '#6a8562' : '#5d9a62', n0 ? '#1f3a4c' : time === 'dusk' ? '#546f54' : '#4a8252'); });
    if (far) lens(v, 0.9, () => { for (const [x, f, gz] of [[262, -1, 1], [6, 1, 0], [424, -1, 0]]) S.deer(x, 226, 0.62, now + x, f, ear ? 0 : gz); });
    lens(v, 1, () => { oval(330, 240, 150, 10, n0 ? '#24375a' : time === 'dusk' ? '#767a58' : '#7ea466'); tree(352, 240, 1.95, n0 ? '#2f5a5e' : time === 'dusk' ? '#6f8f62' : '#5f9f63', n0 ? '#26494f' : time === 'dusk' ? '#587650' : '#4a8553'); });
  };
  const towel = (x, y, k = 1) => put(x, y, k, () => { shape('#fbf3e0', () => { g.moveTo(-6, -2); g.quadraticCurveTo(2, -6, 9, -1); g.lineTo(11, 20); g.lineTo(2, 23); g.quadraticCurveTo(-1, 10, -7, 19); }); limb([[3, 18], [10, 16]], '#d9713f', 1.6); });
  const basin = (x, y, k, lit = 0) => put(x, y, k, () => { shape('#a86a3e', () => { g.moveTo(-22, -12); g.quadraticCurveTo(-18, 1, 0, 1); g.quadraticCurveTo(18, 1, 22, -12); }); oval(0, -12, 22, 5.6, '#c98a56'); oval(0, -12, 19, 4.2, '#7fb8c4'); oval(-4, -13, 9, 1.4, `rgba(255,250,225,${0.5 + 0.4 * lit})`); });
  const sitter = (who, x, y, now, o = {}) => person(who, x, y, { sit: 1, seat: 11, legs: 'cross', h1: [20, -25], h2: [15, -21], breath: Math.sin(now * 1.2 + x) * 0.5, ...o });
  /** 五个人围坐听讲 */
  const talk = (v, now, p, time) => { park(v, now, time); lens(v, 1, () => { S.grass(322, 250, 1.05); siddhartha(322, 202, now, { r: 16, bright: p.bright, cool: 1 }); for (let n = 4; n >= 0; n--) { const [x, y] = AT[n]; sitter(FIVE[n], x, y, now, n ? { nod: 0.04 * Math.sin(now * 0.7 + n * 2) } : { nod: 0.62 * p.low, lean: 0.22 * p.low, h1: [22, -27], h2: [16, -23] }); } towel(238, 218); basin(272, 256, 0.95, p.low); }); };

  return {
    /** 鹿都竖起耳朵 */
    deer({ now, p }) { const v = cam(p, now); park(v, now, 'day', { far: 0 }); lens(v, 1, () => { for (const [x, y, k, d] of [[88, 244, 1.05, 0], [176, 254, 1.3, 0.12], [262, 246, 1.15, 0.24], [338, 258, 1.2, 0.36]]) S.deer(x, y, k, now + x, 1, 1 - ramp(p.ear, d, d + 0.5)); for (let n = 0; n < 16; n++) limb([[40 + n * 22, 266], [43 + n * 22, 256]], '#5d8f52', 2); }); },
    /** 五个人与走来的光。lx 光走到哪；up 站起来；act 拿钵、铺座、端水；sit 佛坐下 */
    grove({ now, p, B }) {
      const v = cam(p, now); park(v, now, 'day', { ear: p.lx < 600 });
      lens(v, 1, () => {
        const w = p.whisper, u = p.up, a = p.act * (1 - p.sit), on = p.act;
        poly([[262, 262], [420, 248], [1900, 238], [1900, 276], [420, 268]], '#dcc394'); if (on > 0.02) fade(on, () => S.grass(322, 250, 1.05));
        siddhartha(p.lx + (322 - p.lx) * p.sit, lerp(178 - (moving(p, B, 'lx') ? Math.abs(Math.sin(now * 3)) * 3 : 0), 202, p.sit), now, { r: 16, cool: 1, bright: 1.15 });
        // 站起来以后各人走到哪、手里做什么
        const T = [[262, 250], [186, 256], [292, 238], [222, 240], [128, 250]], st = u > 0.25 && (moving(p, B, 'act', 0.05) || moving(p, B, 'sit', 0.05));
        [4, 3, 1, 2, 0].forEach((n) => { const [x0, y0] = AT[n], q = ramp(p.act, 0.05 * n, 0.6 + 0.08 * n) * (1 - p.sit), x = lerp(x0, T[n][0], q), y = lerp(y0, T[n][1], q), d = cl(u * 1.7 - n * 0.14), sit = 1 - d, away = moving(p, B, 'sit', 0.05) && x > x0 + 3;
          const f = w > 0.3 ? (n < 2 ? -1 : 1) : away ? -1 : 1, o = { face: f, sit, seat: 11, legs: 'cross', breath: Math.sin(now * 1.2 + n) * 0.5, nod: w > 0.3 ? 0.14 : 0, lean: w > 0.3 ? 0.2 * w : 0, step: st && Math.abs(x - x0) > 2 && q < 0.97 ? now * 5 + n : null };
          if (sit > 0.5) { o.h1 = w > 0.3 ? [24, -34 - Math.sin(now * 2.4 + n * 2) * 6] : [20, -25]; o.h2 = [15, -21]; } else if (a > 0.3) { if (n === 0) o.h1 = [24, -56]; if (n === 2) { o.h1 = [22, -62]; o.h2 = [18, -60]; } if (n === 3) { o.h1 = [24, -42]; o.h2 = [20, -40]; } if (n === 1) o.h1 = [20, -48]; }
          person(FIVE[n], x, y, o); if (a > 0.3 && n === 2) S.bowl(x + 24, y - 60, 0.8, 0); if (a > 0.3 && n === 3) basin(x + 26, y - 34, 0.8); });
        const k0 = ramp(p.act, 0, 0.6) * (1 - p.sit); if (on > 0.3) { if (p.sit > 0.5) { towel(238, 218); basin(272, 256, 0.95); } else towel(lerp(216, 262, k0) + 25, 194); }
      });
    },
    /** 六年：河边饿着的那团光，五个人守着。bowl 面前摆上米饭和粥；go 五个人走了 */
    fast({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'go', 0.03); S.wild(v, now, { time: 'dawn', water: 1, sun: [70, 128, 18] });
      lens(v, 1, () => { oval(226, 240, 210, 9, '#cdb98a'); tree(300, 236, 1.5, '#7a8f68', '#647a58'); S.grass(236, 246, 0.95, '#b8a868', '#94854c'); siddhartha(236, 212, now, { r: lerp(8, 13, p.bowl), bright: lerp(0.45, 1.1, p.bowl), cool: 1 });
        if (p.bowl > 0.03) fade(p.bowl, () => { S.bowl(218, 247, 1.1, 1); S.bowl(256, 248, 1.1, 1); for (let n = 0; n < 6; n++) { const u = u1(now * 0.2 + n / 6); oval((n % 2 ? 256 : 218) + Math.sin(n * 2 + u * 5) * 5, 232 - u * 26, 2.4 + u * 4, 2 + u * 3, `rgba(255,250,236,${0.5 * (1 - u)})`); } });
        [[190, 248], [152, 240], [112, 250], [74, 242], [38, 250]].forEach(([x, y], n) => { const q = p.go; if (q < 0.12) sitter(FIVE[n], x, y, now, { nod: 0.08 }); else person(FIVE[n], x - q * (190 + n * 10), y, { face: -1, step: st ? now * 5 + n : null, nod: 0.16 }); });
      });
    },
    /** 一天一颗枣子 */
    thin({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dawn', water: 1, sun: [70, 128, 18] });
      lens(v, 1, () => { oval(226, 240, 210, 9, '#cdb98a'); tree(300, 236, 1.5, '#7a8f68', '#647a58'); S.grass(262, 238, 0.95, '#b8a868', '#94854c'); siddhartha(262, 204, now, { r: 8, bright: 0.45, cool: 1 }); sitter('kon', 190, 244, now, { nod: 0.2, h1: [24, -20] }); sitter('asc4', 146, 238, now);
        put(232, 236, 1, () => { shape('#5f9a5a', () => { g.moveTo(-22, 1); g.quadraticCurveTo(-4, -9, 22, 0); g.quadraticCurveTo(0, 10, -22, 1); }); limb([[-20, 1], [19, 0]], '#8cc282', 1); oval(1, -4, 6.4, 4.8, '#9a3a2a'); oval(-1, -5.4, 2.2, 1.2, '#d98a6a'); limb([[7, -5], [11, -8]], '#6d4a3c', 1.2); }); });
    },
    talk({ now, p }) { talk(cam(p, now), now, p, 'day'); },
    late({ now, p }) { talk(cam(p, now), now, p, 'dusk'); },
    /** 王宫的夜 */
    feast({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night' });
      lens(v, 1, () => { S.couch(290, 246, 1.05); person('udayin', 272, 222, { face: -1, sit: 1, seat: 16, lean: -0.2, h1: [26, -44 - Math.sin(now * 1.6) * 3] }); put(246, 178 - Math.sin(now * 1.6) * 3, 1, () => { poly([[-6, -8], [6, -8], [3, 1], [-3, 1]], '#f0c868'); limb([[0, 1], [0, 6]], '#f0c868', 2); });
        person('lady2', 78, 250, { sit: 1, seat: 12, legs: 'cross', h1: [24, -38 + Math.sin(now * 5) * 4], h2: [20, -26] }); S.harp(98, 236, 0.95); const t = now * 2; person('lady', 168, 246, { face: Math.sin(t * 0.25) > 0 ? 1 : -1, step: t, h1: [16, -92 + Math.sin(t) * 5], h2: [-18, -78 - Math.sin(t) * 5] }); person('lady3', 346, 250, { face: -1, nod: 0.12, h1: [24, -56], h2: [22, -52] }); put(320, 192, 1, () => { oval(0, 0, 15, 4, '#f0c868'); for (const [a, c] of [[-7, '#d9713f'], [1, '#8a62a8'], [8, '#e9b357']]) oval(a, -5, 5, 5, c); }); });
    },
    /** 三条路。mid 中间那条亮起来；steps 走到第几块石头 */
    roads({ now, p }) {
      const v = cam(p, now), m = p.mid; wash(['#3a3f70', '#a0688c', '#f3a884', '#fbdca6'], -140, 170);
      lens(v, 0.3, () => { glow(200, 130, 170, 0.9 * m, '255,240,190'); oval(200, 132, 20, 20, `rgba(255,244,208,${m})`); S.ridge(150, 14, '#8a6a94', 0.014, 2); });
      lens(v, 1, () => { flat(148, '#8f9a6c'); poly([[-1500, 148], [130, 148], [90, 900], [-1500, 900]], '#5a4470'); poly([[272, 148], [1900, 148], [1900, 900], [312, 900]], '#9a8468');
        poly([[60, 158], [80, 158], [186, 300], [120, 300]], '#c98a7a'); poly([[322, 158], [340, 158], [282, 300], [216, 300]], '#c4ab86'); poly([[194, 148], [206, 148], [238, 330], [162, 330]], m > 0.02 ? `rgb(${Math.round(lerp(150, 250, m))},${Math.round(lerp(150, 226, m))},${Math.round(lerp(110, 168, m))})` : '#96966e');
        // 左边：灯火通明，走到头是一堵墙；右边：枯树、干裂的地
        S.mansion(56, 164, 0.62, { night: 1, lit: 1 }); for (let n = 0; n < 5; n++) oil(4 + n * 30, 190 + (n % 2) * 12, 0.55, now); S.mini(98, 196, 0.8, 0); S.mini(76, 200, 0.8, 4);
        for (const [x, y, k] of [[336, 176, 1], [376, 206, 1.3], [300, 214, 0.7]]) put(x, y, k, () => { limb([[0, 0], [-2, -30], [3, -54]], '#5d4a42', 5); limb([[-1, -28], [-16, -46]], '#5d4a42', 3); limb([[1, -38], [17, -52]], '#5d4a42', 3); limb([[-9, -37], [-11, -50]], '#5d4a42', 1.8); }); for (let n = 0; n < 9; n++) { const x = 318 + RN[n] * 120, y = 178 + RN[n + 9] * 70; limb([[x, y], [x + 9, y + 4], [x + 15, y - 1]], '#77634e', 1.6); }
        for (let n = 0; n < 8; n++) { const y = 246 - n * 12.4, k = 1 - n * 0.095, on = cl(p.steps - n); if (m > 0.3) { oval(200, y, 17 * k, 4.8 * k, on > 0.05 ? '#fff6d8' : '#cdbb88'); if (on > 0.05) glow(200, y - 3, 30 * k, 0.75 * on, '255,232,150'); } } });
    },
    /** 一户人家：左边生孩子，中间咳嗽，右边老人扶着门；门外送儿子 */
    house({ now, p, B }) {
      const v = cam(p, now), q = p.go; wash(['#5aa3c4', '#a3d2d0', '#f2e6bf']); lens(v, 0.5, () => { S.ridge(206, 18, '#9ab49a', 0.015, 2); flat(210, '#a9bf86'); for (let n = 0; n < 9; n++) S.townhouse(300 + n * 52, 216, 44, 44 + RN[n] * 24, n); });
      lens(v, 1, () => { flat(240, '#d9bd8c'); limb([[-1500, 240], [1900, 240]], '#b8966a', 3);
        box(-20, 70, 308, 172, '#f0d3a2'); box(-20, 70, 308, 9, '#a8543a'); S.vault(-30, 298, 70, 34, '#c4633f', '#9f4a30'); box(-20, 232, 308, 10, '#b98558'); box(288, 79, 8, 163, '#c9a273'); box(92, 79, 6, 74, '#d9b884');
        // 床上生孩子
        S.couch(38, 236, 0.86, '#e8c0a0', '#b8735a'); S.sleeper('woman', 40, 208, 0.84, now); person('nurse', 92, 240, { face: -1, k: 0.92, lean: 0.3, nod: 0.2, h1: [30, -50], h2: [26, -46] }); S.baby(66, 194, 0.72, now); oil(4, 150, 0.8, now); box(-6, 150, 20, 4, '#a8693c');
        // 墙边咳嗽的人
        const c = Math.max(0, Math.sin(now * 2.2)) ** 6; person('sickman', 156, 238, { sit: 1, seat: 12, legs: 'cross', lean: 0.3 + c * 0.16, nod: 0.3 + c * 0.2, h1: [15, -52], h2: [18, -24] }); box(138, 236, 44, 5, '#a88a5a', 2);
        // 门：老人扶着
        box(236, 118, 52, 124, '#7fb0a4'); box(232, 112, 8, 130, '#8a5632'); box(284, 112, 8, 130, '#8a5632'); box(232, 108, 60, 8, '#8a5632'); box(240, 234, 46, 8, '#8a5632'); person('oldman', 214, 240, { lean: 0.24, nod: 0.26, h1: [22, -62 + Math.sin(now * 3) * 1], h2: [8, -44] });
        // 门外：母亲递包袱，手没松
        person('woman2', 332, 246, { nod: 0.16, lean: 0.06, h1: [26, -58] }); const x = 384 + q * 4; person('page', x, 246, { face: q > 0.05 ? -1 : 1, nod: 0.18, h1: [24, -60] }); put(359, 190, 1, () => { oval(0, 0, 13, 11, '#c25b3a'); limb([[-4, -9], [0, -15], [5, -9]], '#c25b3a', 4); }); });
    },
    town({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'dusk', deck: 0, lit: 1 }); lens(v, 1, () => { person('merchant', 120, 246, { k: 0.86, face: 1, nod: 0.2, lean: 0.1 }); person('woman2', 262, 250, { k: 0.86, face: -1, nod: 0.24 }); person('oldman', 338, 246, { k: 0.84, face: -1, lean: 0.26, nod: 0.3 }); person('child', 288, 252, { k: 0.56, face: -1 }); S.crowd(20, 90, 240, 4, 0.9, now, { rows: 1 }); }); },
    /** 渴爱：三个人追着三样东西 */
    thirst({ now, p }) {
      const v = cam(p, now); wash(['#2b1f4a', '#7a3f5e', '#d9774e', '#f3b06a'], -140, 220); lens(v, 0.3, () => { glow(300, 150, 200, 0.8, '255,190,110'); oval(300, 150, 26, 26, '#ffd79a'); S.ridge(206, 20, '#7a4a5e', 0.012, 1); });
      lens(v, 1, () => { flat(222, '#a8694a'); for (let n = 0; n < 26; n++) { const x = -120 + n * 26, y = 232 + RN[n] * 52; limb([[x, y], [x + 12, y + 5], [x + 22, y - 2]], '#824a38', 2); }
        const r = now * 5, bob = (n) => Math.sin(now * 1.8 + n) * 6;
        person('merchant', 76, 250, { lean: 0.34, step: r, h1: [40, -72], h2: [34, -62] }); put(134, 158 + bob(0), 1, () => { glow(0, 0, 34, 0.7); poly([[-9, -11], [9, -11], [5, 2], [-5, 2]], '#f0c868'); limb([[0, 2], [0, 10]], '#f0c868', 3); limb([[-6, 11], [6, 11]], '#f0c868', 3); });
        person('oldman', 200, 254, { lean: 0.38, step: r + 2, h1: [40, -68], h2: [34, -60] }); put(258, 164 + bob(2), 1, () => { glow(0, 0, 34, 0.7, '190,255,200'); shape('#6fae72', () => { g.moveTo(0, 12); g.quadraticCurveTo(-16, -4, 0, -18); g.quadraticCurveTo(16, -4, 0, 12); }); limb([[0, 12], [0, -10]], '#c4e6a8', 1.4); });
        person('mourner', 316, 250, { lean: 0.34, step: r + 4, h1: [38, -66], h2: [32, -58] }); const sm = 162 + bob(4); for (let n = 0; n < 6; n++) oval(372 + Math.sin(now + n) * 6, sm + 12 - n * 7, 11 - n * 1.1, 8 - n * 0.7, `rgba(34,20,52,${0.75 - n * 0.09})`); });
    },
    /** 什么都不要了，只要山顶那一点光 */
    want({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'x'); S.wild(v, now, { time: 'night', sun: [40, 30, 12] });
      lens(v, 1, () => { poly([[210, 250], [292, 178], [330, 140], [356, 108], [388, 130], [470, 212], [560, 250]], '#33406e'); poly([[356, 108], [388, 130], [470, 212], [560, 250], [380, 250]], '#283360'); glow(356, 96, 60, 0.9, '255,232,170'); oval(356, 98, 4.4, 4.4, '#fff4cc'); limb([[190, 256], [250, 232], [300, 190], [340, 136]], 'rgba(220,214,190,.4)', 3);
        [[20, 'cloth'], [66, 'bowl'], [104, 'cloth']].forEach(([x, w], n) => (w === 'bowl' ? S.bowl(x, 258, 0.9, 0) : S.cloth(x, 258, 0.8, n ? '#b8a07a' : '#d9c49a', '#9a845e'))); person('kon', p.x, 254, { lean: 0.3, step: st ? now * 5 : null, h1: [40, -80], h2: [36, -70], nod: -0.3 }); });
    },
    /** 手松开，那点火飞走 */
    hand({ now, p }) {
      const v = cam(p, now), o = p.open; wash(['#2a3a6a', '#7a86a8', '#f0cfa8'], -100, 260); lens(v, 0.4, () => { S.ridge(240, 22, '#6a7698', 0.012, 2); glow(300, 200, 200, 0.6 * o, '255,240,200'); });
      lens(v, 1, () => { const fy = 142 - ramp(o, 0.3, 1) * 84, fx = 226 + ramp(o, 0.3, 1) * 46; const back = () => limb([[60, 214], [170, 172]], DARK, 34);
        back(); limb([[40, 214], [160, 172]], SKIN, 34); oval(182, 166, 36, 24, SKIN, -0.18);
        glow(fx, fy, lerp(70, 34, o), 0.9 * (1 - o * 0.4), '255,150,80'); shape('#f59a3a', () => { const h = lerp(26, 12, o); g.moveTo(fx - h * 0.4, fy + 8); g.quadraticCurveTo(fx - h * 0.5, fy - h * 0.4, fx + Math.sin(now * 7) * 2, fy - h); g.quadraticCurveTo(fx + h * 0.5, fy - h * 0.4, fx + h * 0.4, fy + 8); });
        for (let n = 3; n >= 0; n--) { let x = 206 - n * 2, y = 158 + n * 7, a = -0.16 + n * 0.05; const q = [[x, y]]; for (const l of [26, 20, 14]) { a -= (1 - o) * 1.02 + 0.03; x += Math.cos(a) * l; y += Math.sin(a) * l; q.push([x, y]); } limb(q, n % 2 ? DARK : SKIN, 12.5); }
        limb([[176, 156], [198, lerp(134, 142, o)], [lerp(220, 206, o), lerp(128, 122, o)]], SKIN, 13); });
    },
    /** 路上有人拦住他 */
    road({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'pale', sun: [80, 34, 16] }); lens(v, 1, () => { poly([[-1500, 262], [-1500, 246], [1900, 240], [1900, 262]], '#dcc394'); S.rock(60, 238, 1.1); tree(390, 238, 1.3); siddhartha(p.lx, 186, now, { r: 16, cool: 1, bright: 1.2 }); person('priest', 196, 254, { h1: [32, -76 + Math.sin(now * 2.2) * 5], h2: [20, -46], lean: 0.05 }); limb([[182, 254], [182, 170]], '#8a5a34', 3.4); }); },
    /** 黑屋子从里面亮起来 */
    room({ now, p }) {
      const v = cam(p, now), l = p.lit; wash(['#0b0a1c', '#141228'], -100, 260);
      lens(v, 1, () => { const c = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], l))).join(',')})`; box(-1500, -400, 3400, 642, c([16, 14, 32], [196, 136, 92])); for (let n = -8; n < 12; n++) box(n * 96 + 20, -400, 12, 642, c([13, 11, 27], [172, 114, 76])); box(-1500, 236, 3400, 700, c([12, 10, 24], [150, 96, 66])); for (let r = 0; r < 4; r++) limb([[-1500, 246 + r * 14], [1900, 246 + r * 14]], c([18, 15, 34], [172, 114, 80]), 2);
        S.arch(330, 206, 24, 100, c([20, 22, 48], [52, 64, 118])); box(54, 132, 76, 6, c([22, 18, 36], [120, 74, 48])); for (const [x, h] of [[66, 22], [88, 30], [112, 18]]) { oval(x, 132 - h * 0.45, h * 0.42, h * 0.5, c([24, 20, 40], [196, 110, 70])); box(x - h * 0.2, 132 - h, h * 0.4, h * 0.3, c([24, 20, 40], [196, 110, 70])); } box(272, 214, 84, 8, c([24, 20, 38], [138, 88, 56])); for (const x of [282, 346]) limb([[x, 220], [x, 242]], c([24, 20, 38], [138, 88, 56]), 6); S.fade(cl(l * 1.2), () => S.bowl(312, 214, 0.9, 0));
        siddhartha(200, 188, now, { r: lerp(3, 19, l), bright: lerp(0.4, 1.9, l), cool: 1 }); glow(200, 188, 300 * l, 0.45 * l, '255,226,160'); });
    },
    /** 四件事三遍：四座三层的灯台 */
    lamps({ now, p }) {
      const v = cam(p, now); wash(['#14133a', '#2f2a5e', '#5a4478'], -100, 240); lens(v, 0.2, () => S.stars(0.7, now));
      lens(v, 1, () => { flat(246, '#33285a'); limb([[-1500, 246], [1900, 246]], '#5d4a86', 3); for (let c = 0; c < 4; c++) { const x = 68 + c * 88; limb([[x - 16, 246], [x + 16, 246]], '#8a5632', 7); limb([[x, 246], [x, 92]], '#c98a3c', 5); for (let r = 0; r < 3; r++) { const y = 216 - r * 56; limb([[x - 25, y], [x + 25, y]], '#e0a855', 4); limb([[x - 25, y], [x, y + 13], [x + 25, y]], '#a86a2c', 2.4); oil(x, y - 3, 1.35, now + c + r, cl(p.n - (r * 4 + c))); } } });
    },
    /** 盆里的水。drop 叶子落下、波纹散开；eye 水面映出光 */
    basin({ s, now, p }) {
      const v = cam(p, now); wash(['#8f8a5e', '#a39a66']);
      lens(v, 1, () => { flat(-300, '#9a9468'); for (let n = 0; n < 70; n++) { const x = -260 + RN[n] * 920, y = -60 + RN[n + 80] * 420; limb([[x, y], [x + 4, y - 11]], n % 2 ? '#7f8a52' : '#b3ab74', 2.4); } oval(206, 176, 152, 86, 'rgba(50,40,40,.35)'); oval(200, 160, 150, 88, '#8a5230'); oval(200, 154, 148, 84, '#c98a56'); oval(200, 158, 132, 72, '#5f3f34'); g.save(); g.beginPath(); g.ellipse(200, 162, 129, 68, 0, 0, TAU); g.clip(); const q = g.createLinearGradient(0, 90, 0, 232); q.addColorStop(0, '#f0b27c'); q.addColorStop(0.5, '#8fb0a8'); q.addColorStop(1, '#4f8a94'); g.fillStyle = q; g.fillRect(60, 80, 280, 170); for (const [x, y, r] of [[96, 110, 40], [150, 96, 34], [300, 108, 42]]) oval(x, y, r, r * 0.5, 'rgba(70,104,72,.55)'); if (p.eye > 0.02) { glow(262, 128, 120, 0.95 * p.eye, '255,232,160'); for (let n = 0; n < 8; n++) { const w = (30 - Math.abs(n - 2) * 4) * p.eye * (0.75 + 0.25 * Math.sin(now * 2 + n * 1.7)); limb([[262 + Math.sin(now + n) * 3 - w, 108 + n * 9], [262 + Math.sin(now + n) * 3 + w, 108 + n * 9]], `rgba(255,246,206,${0.95 * p.eye})`, 4); } }
        // 一圈波纹起来、荡开、没有了
        const t = u1((now - 0) / 5.2), a = Math.min(1, t * 8) * (1 - ramp(t, 0.55, 0.95)); if (p.drop > 0.25) { for (const [b0, b1] of [[-0.9, 0.5], [0.8, 2.3], [2.6, 3.9]]) curve(`rgba(255,250,228,${0.9 * a})`, 3.4, () => g.ellipse(128, 188, 6 + t * 176, 3 + t * 92, 0, b0, b1)); } g.restore();
        put(128 + (1 - p.drop) * 70 + ramp(p.drop, 0.8, 1) * 14 + Math.sin(now * 0.9) * 3, lerp(-60, 190, ramp(p.drop, 0, 0.8)) + ramp(p.drop, 0.8, 1) * 12, 1.2, () => { shape('#d9a03f', () => { g.moveTo(-17, 0); g.quadraticCurveTo(-2, -10, 17, -1); g.quadraticCurveTo(0, 9, -17, 0); }); limb([[-22, 1], [14, -1]], '#9a6a2a', 1.4); }, (1 - p.drop) * 2 + Math.sin(now * 0.6) * 0.1); });
    },
    /** 法轮往前滚 */
    wheel({ now, p }) {
      const v = cam(p, now); wash(['#3a3f70', '#a0688c', '#f3a884', '#fbdca6']); lens(v, 0.3, () => { glow(320, 150, 220, 0.9, '255,236,180'); S.ridge(206, 26, '#8a6a94', 0.012, 1); }); lens(v, 0.6, () => { flat(208, '#8f8f74'); for (let n = -4; n < 12; n++) tree(n * 92 + RN[n + 9] * 40, 216, 0.5, '#6f8a68', '#5a7458'); });
      lens(v, 1, () => { flat(236, '#a89a68'); poly([[-1500, 262], [-1500, 246], [1900, 244], [1900, 264]], '#dcc394'); const x = p.x, y = 170, R = 78, t = x / R; glow(x, y, 190, 0.6, '255,222,140'); for (let n = 0; n < 7; n++) limb([[x - 90 - n * 26, 254 - (n % 3) * 4], [x - 74 - n * 26, 254 - (n % 3) * 4]], `rgba(255,244,206,${0.9 - n * 0.12})`, 3);
        curve('#b8762c', 17, () => g.arc(x, y, R, 0, TAU)); curve('#f0c868', 8, () => g.arc(x, y, R, 0, TAU)); for (let n = 0; n < 8; n++) { const a = t + (n / 8) * TAU, c = Math.cos(a), q = Math.sin(a); limb([[x + c * 14, y + q * 14], [x + c * (R - 6), y + q * (R - 6)]], '#d99a3c', 7); limb([[x + c * (R - 26) - q * 7, y + q * (R - 26) + c * 7], [x + c * (R - 26) + q * 7, y + q * (R - 26) - c * 7]], '#fff0c0', 3); limb([[x + c * (R + 6), y + q * (R + 6)], [x + c * (R + 14), y + q * (R + 14)]], '#f0c868', 7); }
        for (let n = 0; n < 6; n++) { const a = t + (n / 6) * TAU; oval(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, 7, '#e0a040'); } });
    },
    /** 喊声一层层往上 */
    heaven({ now, p }) {
      const v = cam(p, now); wash(['#120f38', '#2f2f72', '#7a62a0', '#f0b49a', '#fbdca6'], -360, 230); lens(v, 0.3, () => { for (let n = 0; n < 50; n++) oval(-260 + RN[n] * 920, -330 + RN[n + 60] * 260, 1.1, 1.1, 'rgba(255,248,230,.8)'); });
      lens(v, 1, () => { flat(236, '#7d8a62'); for (const x of [-60, 20, 372, 460]) tree(x, 240, 1.1, '#5f8a62', '#4c7454'); siddhartha(226, 214, now, { r: 9, cool: 1 }); for (let n = 0; n < 5; n++) S.mini(196 - n * 13, 240 + (n % 2) * 4, 0.72, 2);
        for (let r = 0; r < 7; r++) { const y = 150 - r * 74, on = ramp(p.up, r * 0.14, r * 0.14 + 0.14), w = 270 - r * 14; if (r) { for (let n = 0; n < 5; n++) { const x = 200 + (n - 2) * w * 0.3 + Math.sin(now * 0.2 + r) * 6; oval(x, y + 24 + (n % 2) * 4, w * 0.2, 10, `rgba(255,244,236,${0.5 + 0.3 * on})`); } } if (on > 0.02) { S.devas(200, y, on, now + r * 2, 5, w * 0.23); glow(200, y + 6, w * 0.7, 0.35 * on, '255,232,180'); for (let n = 0; n < 3; n++) { const u = u1(now * 0.35 + n / 3 + r * 0.2), x = 130 + n * 70; limb([[x, y - 14 - u * 34], [x, y - 24 - u * 34]], `rgba(255,240,190,${on * Math.sin(Math.PI * u)})`, 2.6); } } } });
    },
    /** 一万个世界摇动，光照出来 */
    worlds({ now, p }) {
      const v = cam(p, now), o = p.on; wash(['#0b0a2a', '#1f1c52', '#3f3478'], -140, 300); lens(v, 0.2, () => S.stars(0.9, now)); lens(v, 0.5, () => glow(200, 150, 420, 0.75 * o, '255,226,150'));
      lens(v, 1, () => { const L = []; for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) L.push([200 + (n - 4 + (r % 2) * 0.5) * (62 + r * 22), 34 + r * 52, 0.36 + r * 0.13, r * 9 + n]); for (const [x, y, k, i] of L) { const q = 0.5 + 0.5 * Math.sin(now * 0.6); put(x + Math.sin(now * 19 + i * 2) * 1.8 * o * q, y + Math.sin(now * 1.1 + i) * 3, k, () => { if (o > 0.05 && i % 3 === 0) glow(0, -10, 60, 0.6 * o, '255,232,160'); shape('#6a5a8c', () => { g.moveTo(-42, 0); g.quadraticCurveTo(-18, 40, 0, 46); g.quadraticCurveTo(20, 38, 42, 0); }); oval(0, 0, 43, 10, i % 2 ? '#8fb27c' : '#7fa88c'); poly([[-26, 0], [-8, -34], [10, 0]], '#a9bccb'); poly([[-14, -23], [-8, -34], [-2, -23]], '#fbf8ee'); if (i % 2) tree(22, 2, 0.24); else S.townhouse(12, 3, 16, 14, i % 4); }, Math.sin(now * 14 + i) * 0.05 * o * q); } });
    },
    /** 傍晚的树下。x 憍陈如走到哪；carry 端着盆；turn 四个人转头看他；night 天黑了 */
    eve({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'x', 4), n1 = p.night; park(v, now, 'dusk'); if (n1 > 0.02) { g.fillStyle = `rgba(20,22,66,${0.6 * n1})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 0.12, () => S.stars(0.9 * n1, now)); }
      lens(v, 1, () => { S.grass(322, 250, 1.05); siddhartha(322, 202, now, { r: 17, bright: 1.5, cool: 1 }); for (let n = 4; n > 0; n--) { const [x, y] = AT[n]; sitter(FIVE[n], x, y, now, { nod: p.turn > 0.5 ? -0.04 : 0.02 * Math.sin(now + n), h1: p.turn > 0.5 && n % 2 ? [31, -46 + Math.sin(now * 2 + n) * 3] : [20, -25] }); }
        const go = p.carry; if (go < 0.06) { sitter('kon', p.x, 246, now, { h1: [22, -27] }); towel(238, 218); basin(272, 256, 0.95); } else if (p.x > -240) { person('kon', p.x, 262, { face: -1, k: 1.02, step: st ? now * 4.6 : null, h1: [25, -45], h2: [21, -43] }); basin(p.x - 28, 262 - 37, 0.9); towel(p.x + 4, 200, 0.8); } });
    },
  };
};
const twin = (K) => { const a = sets(K); return { ...a, basin2: a.basin }; };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: twin }, opt);
