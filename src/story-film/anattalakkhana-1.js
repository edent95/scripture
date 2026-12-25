// 《无我相经》，「讲成故事」：最后才听懂的阿说示，带着一只坏膝盖，在一问一答里发现身体和心都不听他的，最后自己松了手。
// 佛只画光（siddhartha）。五个人已经剃了头、穿上袈裟：穿亮黄袈裟、坐得离光最近的是阿说示；紫褐的是憍陈如。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  morning: { cx: 200, cy: 160, z: 1.1, go: 0 },
  count: { cx: 200, cy: 150, z: 1, lit: 0, all: 0 },
  countAll: { cx: 200, cy: 150, z: 1, lit: 3, all: 0 },
  gait: { cx: 150, cy: 160, z: 1.3, x: 90 },
  talk: { cx: 200, cy: 150, z: 1, hold: 1, bright: 1.2 },
  talkB: { cx: 200, cy: 150, z: 1, hold: 1, bright: 1.4 },
  talkC: { cx: 200, cy: 150, z: 1, hold: 0, bright: 1.4 },
  river: { cx: 200, cy: 150, z: 1, shake: 0 },
  spoon: { cx: 200, cy: 150, z: 1.1, eat: 0 },
  snake: { cx: 200, cy: 160, z: 1.1, know: 0 },
  home: { cx: 160, cy: 160, z: 1.2, come: 0 },
  doors: { cx: 20, cy: 150, z: 1.2, x: -30, open: 0 },
  hill: { cx: 140, cy: 180, z: 1.2, x: 0 },
  view: { cx: 200, cy: 140, z: 1.25 },
  shelf: { cx: 200, cy: 150, z: 1.05, x: 120, n: 0 },
  hand: { cx: 200, cy: 150, z: 1, open: 0 },
  drift: { cx: 170, cy: 180, z: 1.2, x: 90 },
  six: { cx: 200, cy: 170, z: 1.3, on: 0 },
  up: { cx: 200, cy: 170, z: 1.3, up: 0 },
  city: { cx: 200, cy: 150, z: 1, x: 120 },
};
export const BEATS = chain(START, [
  ['三个人托着钵进城去', 'morning', 8, { go: 1, cx: 226, cy: 156, z: 1.1 }],
  ['头一个听懂的', 'count', 7, { lit: 1, cx: 116, cy: 172, z: 1.5 }],
  ['接着又有两个懂了', 'count', 8, { lit: 3, cx: 236, cy: 168, z: 1.25 }],
  ['阿说示走路很稳', 'gait', 7, { x: 210, cx: 214, cy: 184, z: 1.6 }],
  ['这天，佛又把五个人叫到一起', 'talk', 7, { cx: 196, cy: 146, z: 1.05 }],
  ['佛开口第一句就是', 'talk', 6, { cx: 300, cy: 176, z: 1.8 }],
  ['阿说示的手正按在膝盖上', 'talk', 7, { cx: 222, cy: 216, z: 2.9 }],
  ['这样的命令，阿说示', 'river', 7, { cx: 200, cy: 146, z: 1.05 }],
  ['冬天夜里，他站在河水里', 'river', 8, { shake: 1, cx: 200, cy: 172, z: 2.1 }],
  ['阿说示低头看着那只膝盖', 'talk', 7, { cx: 190, cy: 188, z: 1.9 }],
  ['有人给了他一勺甜粥', 'spoon', 9, { eat: 1, cx: 208, cy: 168, z: 1.55 }],
  ['有天傍晚，他一脚跳开', 'snake', 9, { know: 1, cx: 218, cy: 188, z: 1.55 }],
  ['夜里打坐，他决定不想家', 'home', 9, { come: 1, cx: 226, cy: 146, z: 1.1 }],
  ['还剩最后一样', 'doors', 7, { x: 330, cx: 344, cy: 158, z: 1.35 }],
  ['「意识不是我。」佛说', 'talkB', 6, { bright: 1.5, cx: 262, cy: 172, z: 1.45 }],
  ['人平常说我，指来指去', 'doors', 9, { x: 290, open: 1, cx: 200, cy: 150, z: 0.98 }],
  ['佛不往下讲了', 'talkB', 6, { hold: 0, cx: 236, cy: 156, z: 1.2 }],
  ['这个不用想', 'hill', 8, { x: 1, cx: 250, cy: 118, z: 1.05 }],
  ['「会变的东西，是苦', 'talkB', 7, { cx: 110, cy: 186, z: 1.7 }],
  ['第三个问题', 'talkB', 6, { bright: 1.7, cx: 322, cy: 184, z: 2.3 }],
  ['阿说示听见自己的声音', 'talkB', 7, { cx: 208, cy: 178, z: 2.2 }],
  ['五个声音，一回比一回齐', 'talkB', 7, { cx: 180, cy: 160, z: 1.2 }],
  ['从前的，以后的，眼前的', 'view', 8, { cx: 200, cy: 142, z: 0.95 }],
  ['他像走进一间堆满东西的屋子', 'shelf', 7, { x: 170, cx: 200, cy: 146, z: 1.1 }],
  ['年轻时跑上山的那双腿', 'shelf', 9, { x: 206, n: 3, cx: 232, cy: 140, z: 1.5 }],
  ['最后是那只膝盖', 'talkC', 8, { hold: 0, bright: 1.3, cx: 220, cy: 212, z: 2.7 }],
  ['佛说，这样看清的人', 'talkC', 6, { cx: 200, cy: 128, z: 0.86 }],
  ['一个人攥着一根绳子', 'hand', 9, { open: 1, cx: 214, cy: 146, z: 1.12 }],
  ['「贪爱褪去，心就解脱了。」', 'drift', 8, { x: 380, cx: 262, cy: 160, z: 1 }],
  ['就在佛讲这番话的时候', 'countAll', 8, { lit: 5, all: 1, cx: 200, cy: 158, z: 1.12 }],
  ['律藏在这里数了数人', 'six', 8, { on: 1, cx: 200, cy: 140, z: 0.92 }],
  ['阿说示站起来', 'up', 7, { up: 1, cx: 206, cy: 176, z: 1.6 }],
  ['律藏里还记着后来的一件事', 'city', 10, { x: 250, cx: 214, cy: 152, z: 1.15 }],
]);

const dim = (c, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
/** 光头比丘 */
const monk = (skin, cloth, shade) => ({ skin, top: cloth, edge: dim(skin, 0.86), cloth, shade, sash: cloth, gown: 1, robe: 1, far: dim(skin, 0.84), bald: 2 });
const FOLK = {
  assaji: monk('#a8714a', '#eeb042', '#cf8f2c'), kon: monk('#96603c', '#a8566a', '#863f52'), vappa: monk('#a26a44', '#c9713a', '#a65828'), bhaddiya: monk('#a56b45', '#d08c5a', '#ae6e40'), mahanama: monk('#9a623f', '#b06a30', '#8e5222'),
  young: { skin: '#a8714a', hair: '#1f1820', top: null, edge: '#f4cf7d', cloth: '#eee6d4', shade: '#cfc4ac', sash: '#3f86ab', bun: 1, thread: 1 },
  boy: { skin: '#a8714a', hair: '#1f1820', top: null, edge: '#e8d3a0', cloth: '#f0dcae', shade: '#cdb884', sash: '#4f8f86' },
  thin: { skin: '#a8714a', hair: '#2f2422', top: null, edge: '#d9c49a', cloth: '#b8a07a', shade: '#96805c', sash: '#96805c', bun: 1, far: '#8f5d3b' },
};
const FIVE = ['assaji', 'kon', 'mahanama', 'vappa', 'bhaddiya'], AT = [[216, 247], [170, 254], [128, 243], [84, 253], [42, 245]];

const sets = (K) => {
  const S = bcStage(K, FOLK), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, tree, cam, u1, curve, shape, flat, siddhartha, oil } = S;
  const moving = (p, B, k, e = 3) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const SKIN = '#a8714a', DARK = '#8d5c3a';
  const park = (v, now, time, big = 1) => {
    S.wild(v, now, { time, sun: time === 'pale' ? [70, 60, 17] : time === 'dusk' ? [90, 142, 20] : [60, 24, 16] }); const n0 = time === 'night', [c, d] = n0 ? ['#2f5a5e', '#26494f'] : time === 'dusk' ? ['#6f8f62', '#587650'] : ['#5f9f63', '#4a8553'];
    lens(v, 0.8, () => { for (const [x, k] of [[-120, 1.2], [-20, 0.95], [470, 1.15], [590, 1.3]]) tree(x, 222, k, c, d); }); lens(v, 0.9, () => { S.deer(262, 226, 0.6, now, -1, 1); S.deer(4, 226, 0.62, now + 3, 1); });
    if (big) lens(v, 1, () => { oval(330, 240, 150, 10, n0 ? '#24375a' : time === 'dusk' ? '#767a58' : '#7ea466'); tree(352, 240, 1.95, c, d); });
  };
  const sitter = (who, x, y, now, o = {}) => person(who, x, y, { sit: 1, seat: 11, legs: 'cross', h1: [20, -25], h2: [15, -21], breath: Math.sin(now * 1.2 + x) * 0.5, ...o });
  /** 一排五个人，前面各一盏灯；lit 亮到第几盏；all 光照满 */
  const count = (v, now, p, time) => { park(v, now, time, 0); lens(v, 1, () => { ['kon', 'vappa', 'bhaddiya', 'mahanama', 'assaji'].forEach((w, n) => { const x = 60 + n * 68, on = cl(p.lit - n); if (on > 0.05) glow(x + 6, 206, 70, (0.35 + 0.35 * p.all) * on, '255,232,160'); sitter(w, x, 244, now, { nod: on > 0.5 ? -0.04 : 0.22 }); oil(x + 28, 256, 0.9, now + n, on); }); }); };

  return {
    /** 早上：三个进城，三个留下 */
    morning({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'go', 0.02); park(v, now, 'pale');
      lens(v, 1, () => { poly([[-60, 268], [150, 256], [1900, 238], [1900, 264], [150, 272]], '#dcc394'); S.grass(322, 246, 0.9); siddhartha(322, 202, now, { r: 15, cool: 1 }); sitter('assaji', 96, 246, now); sitter('mahanama', 48, 252, now); [['kon', 0], ['bhaddiya', 38], ['vappa', 76]].forEach(([w, d], n) => { const x = 150 + d + p.go * 38; person(w, x, 262 - (x - 150) * 0.05, { step: st ? now * 4.6 + n * 1.7 : null, h1: [22, -56], h2: [18, -54] }); S.bowl(x + 24, 262 - (x - 150) * 0.05 - 54, 0.72, 0); }); });
    },
    count({ now, p }) { count(cam(p, now), now, p, 'day'); },
    countAll({ now, p }) { const v = cam(p, now); count(v, now, p, 'dusk'); lens(v, 1, () => glow(200, 190, 300, 0.35 * p.all, '255,226,150')); },
    /** 走得很稳；到了地方坐下去，膝盖才疼 */
    gait({ now, p, B }) {
      const v = cam(p, now), d = ramp(p.x, 196, 208), st = moving(p, B, 'x') && d < 0.02, t = now * 4.2, ache = d * (0.6 + 0.4 * Math.sin(now * 3)); park(v, now, 'day', 0);
      lens(v, 1, () => { poly([[-1500, 264], [-1500, 246], [1900, 246], [1900, 264]], '#dcc394'); S.rock(p.x > 150 ? 206 : 206, 258, 0.8); person('assaji', p.x, 256, { step: st ? t : null, sit: d, seat: 22, lean: 0.3 * Math.sin(Math.PI * d) + 0.16 * d, nod: 0.24 * d, h1: d > 0.05 ? [lerp(8, 20, d), lerp(-44, -30, d)] : undefined, h2: d > 0.05 ? [lerp(-4, 16, d), lerp(-44, -27, d)] : undefined }); glow(p.x + 22, 229, 26, 0.75 * ache, '255,110,80'); });
    },
    /** 五个人围坐。hold 阿说示按着膝盖 */
    talk({ now, p }, time = 'day') {
      const v = cam(p, now); park(v, now, time);
      lens(v, 1, () => { S.grass(322, 250, 1.05); siddhartha(322, 202, now, { r: 16, bright: p.bright, cool: 1 }); for (let n = 4; n > 0; n--) sitter(FIVE[n], AT[n][0], AT[n][1], now, { nod: 0.04 * Math.sin(now * 0.7 + n * 2) });
        // 阿说示：伤腿曲着立起来，盘不下去
        const [x, y] = AT[0], h = p.hold, b = Math.sin(now * 1.1) * 0.5; person('assaji', x, y, { sit: 1, seat: 11, legs: 'cross', nod: lerp(0.02, 0.42, h), lean: lerp(0.02, 0.2, h), breath: b, h1: [lerp(16, 27, h), lerp(-24, -33, h)], h2: [lerp(12, 24, h), lerp(-20, -29, h)] });
        limb([[x + 2, y - 8], [x + 27, y - 27], [x + 32, y - 2]], '#eeb042', 12); limb([[x + 32, y - 5], [x + 33, y - 1], [x + 41, y - 1]], SKIN, 6); curve('#cf8f2c', 1.8, () => { g.moveTo(x + 20, y - 27); g.quadraticCurveTo(x + 28, y - 34, x + 33, y - 23); }); if (h > 0.04) { oval(x + 27, y - 33, 6.6, 4.4, SKIN, 0.35); limb([[x + 14, y - 40], [x + 25, y - 34]], SKIN, 6.4); } });
    },
    /** 冬夜站在河里 */
    river({ now, p }) {
      const v = cam(p, now), q = p.shake; S.wild(v, now, { time: 'late', water: 0, sun: [310, 34, 15] });
      lens(v, 1, () => { poly([[-1500, 232], [1900, 232], [1900, 900], [-1500, 900]], '#22356e'); limb([[-1500, 232], [1900, 232]], '#8fa4dc', 2.4); person('thin', 200 + Math.sin(now * 34) * 1.3 * q, 278, { k: 1.06, lean: 0.12, nod: 0.24, h1: [-4, -72], h2: [10, -68] }); poly([[-1500, 244], [1900, 244], [1900, 900], [-1500, 900]], 'rgba(30,48,104,.93)'); for (let n = 0; n < 3; n++) curve(`rgba(170,190,240,${0.7 - n * 0.2})`, 1.8, () => g.ellipse(200, 246 + n * 2, 22 + n * 15 + Math.sin(now * 2 + n) * 3, 4 + n * 2.4, 0, 0, TAU)); for (let n = 0; n < 24; n++) { const x = -260 + u1(RN[n] + now * 0.02) * 920, y = 254 + RN[n + 30] * 44; limb([[x, y], [x + 20, y]], 'rgba(150,176,240,.4)', 1.6); }
        for (let n = 0; n < 34; n++) { const u = u1(now * 0.09 + RN[n + 40]); oval(-120 + RN[n + 80] * 640 + Math.sin(now + n) * 9, -20 + u * 250, 1.8, 1.8, 'rgba(235,242,255,.85)'); } if (q > 0.2) { const u = u1(now * 0.6); oval(224 + u * 20, 176 - u * 8, 4 + u * 9, 3 + u * 6, `rgba(230,238,255,${0.45 * (1 - u) * q})`); } });
    },
    /** 一勺甜粥。eat 高兴亮起来又散了 */
    spoon({ s, now, p }) {
      const v = cam(p, now), joy = Math.sin(Math.PI * cl(s / 7.5)); S.street(v, now, { deck: 0 });
      lens(v, 1, () => { glow(172, 160, 90, 0.85 * joy, '255,214,120'); person('assaji', 172, 248, { h1: [24, -54], h2: [20, -52], nod: lerp(0, -0.14, joy) + 0.12 * (1 - joy) }); S.bowl(196, 196, 0.8, 1); person('woman', 268, 248, { face: -1, lean: 0.1, nod: 0.1, h1: [40, -58 + Math.sin(now * 1.4)], h2: [22, -46] }); limb([[229, 190], [208, 182]], '#8a5a34', 2.8); oval(206, 182, 6, 3.4, '#fffaf0'); S.bowl(246, 204, 0.95, 1);
        for (let n = 0; n < 9; n++) { const u = u1(now * 0.22 + n / 9); oval(180 + Math.sin(n * 2.3) * 26, 170 - u * 60, 2.4, 2.4, `rgba(255,236,170,${joy * Math.sin(Math.PI * u)})`); } });
    },
    /** 绳子当成蛇。know 看清楚了 */
    snake({ now, p }) {
      const v = cam(p, now), k = p.know, jump = Math.sin(Math.PI * cl(k * 1.6)); S.forest(v, now, { time: 'dusk', deep: 0.3, ground: '#8a7a5a' });
      lens(v, 1, () => { const x = lerp(196, 156, cl(k * 1.6)); person('assaji', x, 250 - jump * 24, { lean: lerp(0.05, -0.16, cl(k * 2)) + 0.16 * ramp(k, 0.8, 1), nod: 0.3, h1: k > 0.8 ? [8, -66] : [28, -76], h2: k > 0.8 ? [-6, -40] : [-20, -74] }); if (k > 0.8) { const b = Math.max(0, Math.sin(now * 7)) ** 3; glow(x + 4, 186, 22 + b * 12, 0.55 + 0.3 * b, '255,120,90'); }
        const real = ramp(k, 0.55, 0.95), P = () => { g.moveTo(222, 252); g.bezierCurveTo(240, 238, 250, 264, 268, 251); g.bezierCurveTo(282, 240, 290, 262, 306, 250); }; curve(real > 0.5 ? '#6d4a30' : '#1f2a24', 9, P); curve(real > 0.5 ? '#d9b27a' : '#3f5a3c', 6, P); if (real > 0.5) for (let n = 0; n < 17; n++) { const u = n / 16, X = lerp(224, 304, u), Y = 251 + Math.sin(u * 12.2 + 3.4) * 5; limb([[X - 1.6, Y - 3], [X + 1.6, Y + 3]], '#9a7444', 1.4); } if (real < 0.5) { oval(220, 249, 8, 5, '#3f5a3c', -0.4); limb([[213, 247], [205, 245 + Math.sin(now * 12)]], '#d9502a', 1.4); } else for (const d of [-3, 0, 3]) limb([[222, 252], [213, 251 + d]], '#d9b27a', 1.6); });
    },
    /** 决定不想家，家门口那棵树就来了 */
    home({ now, p }) {
      const v = cam(p, now), q = ramp(p.come, 0.25, 1); park(v, now, 'night', 0);
      lens(v, 1, () => { sitter('assaji', 126, 248, now, { nod: 0.1 }); if (q > 0.02) fade(q, () => { glow(282, 130, 150, 0.8, '255,214,140'); for (const [x, y, w, h] of [[282, 178, 112, 20], [230, 168, 40, 16], [334, 170, 44, 17], [172, 184, 11, 6], [154, 190, 6, 4]]) oval(x, y, w, h, '#fbe3b4'); S.hut(318, 170, 0.92, 1); tree(250, 172, 1.02, '#e08a5a', '#c96f48'); person('woman2', 292, 172, { k: 0.5, face: -1, h1: [22, -80 + Math.sin(now * 3) * 6] }); }); });
    },
    /** 五道帘子，后面都是空凳子。x 阿说示走到哪；open 全拉开 */
    doors({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'x'), IN = ['#c97a5a', '#d9a23f', '#5f9a86', '#5f86b0', '#7a62a8']; wash(['#2c2050', '#4d3260', '#7a4a68'], -120, 230);
      lens(v, 1, () => { flat(240, '#4a3358'); box(-1500, 40, 3400, 10, '#a8693c'); for (let n = 0; n < 5; n++) { const x = 20 + n * 90, o = Math.max(p.open, n < 4 ? cl((p.x - x + 40) / 60) * 0.86 : 0); box(x - 36, 50, 72, 190, '#1c1434'); if (o > 0.1) { glow(x, 190, 52, 0.5 * o, '255,220,160'); box(x - 14, 204, 28, 6, '#d8a045', 2); for (const u of [-10, 10]) limb([[x + u, 210], [x + u * 1.2, 238]], '#a8693c', 4); } S.curtain(x - 36, 50, 72, 190, now + n, { open: o, c: IN[n], d: dim(IN[n], 0.78) }); }
        for (let n = 0; n < 6; n++) box(-25 + n * 90 - 5, 40, 10, 202, '#6d4a86'); person('assaji', p.x, 254, { step: st ? now * 3.6 : null, face: p.open > 0.5 ? -1 : 1, lean: 0.12, nod: 0.05, h1: p.open > 0.5 ? [22, -48] : [28, -62] }); });
    },
    /** 年轻时跑上山 */
    hill({ now, p }) {
      const v = cam(p, now), u = p.x, x = lerp(60, 306, u), y = lerp(244, 104, u); S.wild(v, now, { time: 'day', sun: [70, 26, 17] });
      lens(v, 1, () => { shape('#7fa86a', () => { g.moveTo(-120, 260); g.quadraticCurveTo(60, 250, 180, 178); g.quadraticCurveTo(262, 122, 316, 104); g.quadraticCurveTo(390, 98, 460, 178); g.quadraticCurveTo(530, 250, 700, 260); }); limb([[60, 246], [180, 178], [306, 107]], '#e6d2a0', 6); for (const [a, b, k] of [[120, 236, 0.7], [392, 150, 0.6], [446, 206, 0.8], [230, 200, 0.6]]) tree(a, b, k); for (let n = 0; n < 4; n++) limb([[x - 26 - n * 13, y - 44 + n * 9], [x - 40 - n * 13, y - 36 + n * 9]], 'rgba(255,255,255,.6)', 2);
        const yy = u < 0.5 ? lerp(246, 178, (x - 60) / 120) : lerp(178, 107, (x - 180) / 126), on = u > 0.97; person('boy', x, Math.min(246, yy), { k: 0.72, lean: on ? 0 : 0.3, step: on ? null : now * 9, h1: on ? [22, -108] : [26, -62], h2: on ? [-18, -106] : [-16, -58] }); });
    },
    /** 远近都看见：河、城、牛、船 */
    view({ now, p }) {
      const v = cam(p, now); S.sky('day', v, now, { sun: [320, 26, 16], snow: 1, y: 150 });
      lens(v, 0.7, () => { flat(152, '#a3bf86'); for (let n = 0; n < 9; n++) S.townhouse(16 + n * 27, 172 + (n % 2) * 3, 24, 26 + RN[n + 5] * 20, n); S.mansion(116, 170, 0.4); }); lens(v, 0.85, () => { shape('#5aa6b4', () => { g.moveTo(-1500, 190); g.bezierCurveTo(60, 176, 240, 206, 1900, 176); g.lineTo(1900, 206); g.bezierCurveTo(300, 236, 100, 206, -1500, 224); }); for (const [x, y] of [[96, 200], [270, 206]]) put(x + Math.sin(now * 0.2) * 12, y, 0.7, () => { shape('#8a5a34', () => { g.moveTo(-26, -4); g.quadraticCurveTo(0, 12, 28, -6); g.lineTo(22, 6); g.lineTo(-20, 6); }); limb([[0, 0], [0, -34]], '#6d4a3c', 2.6); poly([[2, -34], [24, -10], [2, -8]], '#fff4e0'); }); });
      lens(v, 1, () => { flat(236, '#8fb274'); for (const [x, y, f] of [[250, 250, 1], [312, 258, -1]]) put(x, y, 0.62, () => { for (const u of [-22, -14, 16, 24]) limb([[u, -22], [u, 0]], '#cdbd9e', 6); box(-32, -48, 60, 28, '#efe4ce', 12); limb([[26, -40], [42, -20]], '#efe4ce', 13); oval(46, -16, 12, 7, '#efe4ce', 0.5); limb([[40, -26], [42, -38], [50, -40]], '#8a6a4a', 3); }, 0, f); person('oldman', 106, 256, { k: 0.8, nod: 0.2, lean: 0.14, h1: [20, -46] }); limb([[122, 256], [122, 214]], '#8a5a34', 3); person('child', 142, 258, { k: 0.6, h1: [20, -80] }); tree(20, 246, 1.3); tree(400, 246, 1.2); });
    },
    /** 堆满东西的屋子。n 放回第几样 */
    shelf({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'x', 4); wash(['#d9a877', '#f0cf9c', '#f7dfb4'], -60, 230);
      lens(v, 1, () => { box(-1500, -300, 3400, 540, '#dcae7c'); flat(238, '#a8704a'); for (let r = 0; r < 4; r++) limb([[-1500, 248 + r * 13], [1900, 248 + r * 13]], '#96603e', 2); for (let c = -3; c < 6; c++) { const x0 = -60 + c * 170; box(x0, 40, 156, 198, '#8a5632'); box(x0 + 7, 46, 142, 186, '#6a4028'); for (let r = 0; r < 3; r++) box(x0 + 2, 98 + r * 52, 152, 7, '#a86f3c'); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const i = (((c * 9 + r * 3 + k) % 7) + 7) % 7, x = x0 + 32 + k * 46, y = 98 + r * 52; if (c === 1 && r === 1) continue; if (i === 0) S.bowl(x, y, 0.8, 0); else if (i === 1) S.cloth(x, y, 0.72, '#e98a7a', '#c4633f'); else if (i === 2) { oval(x, y - 13, 12, 13, '#c9803a'); box(x - 5, y - 32, 10, 8, '#c9803a'); } else if (i === 3) S.toys(x - 14, y, 0.42); else if (i === 4) S.jewels(x - 8, y, 0.62); else if (i === 5) S.drum(x, y, 0.92); else oil(x, y, 1, now, 0.6); } }
        // 正中那一格：放回去的三样
        const Y = 150, D = [0, 1, 2].map((n) => ramp(p.n, n + 0.2, n + 0.95)), hx = p.x + 30, hy = 180, at = (n, x) => [lerp(hx, x, D[n]), lerp(hy, Y, D[n]) - Math.sin(D[n] * Math.PI) * 14]; const show = (n) => p.n > n - 0.02 && (p.n > 0.02 || n === 0);
        if (show(0)) { const [x, y] = at(0, 142); for (const d of [-6, 6]) { shape('#b5793f', () => { g.moveTo(x + d - 4, y - 2); g.lineTo(x + d + 6, y - 2); g.lineTo(x + d + 10, y); g.lineTo(x + d - 4, y); }); limb([[x + d - 1, y - 3], [x + d + 1, y - 17]], '#f0dcae', 6); } }
        if (show(1)) { const [x, y] = at(1, 188); S.bowl(x, y, 0.82, 1); limb([[x + 4, y - 11], [x + 18, y - 21]], '#8a5a34', 2.6); }
        if (show(2)) { const [x, y] = at(2, 234); tree(x, y, 0.36, '#e08a5a', '#c96f48'); }
        const busy = p.n > 0.02 && p.n < 2.95, fr = u1(p.n); person('assaji', p.x, 254, { step: st && p.n < 0.02 ? now * 3.6 : null, h1: busy ? [lerp(28, 24, fr), lerp(-68, -100, ramp(fr, 0.2, 0.9))] : [24, -62], h2: [18, -50], nod: -0.12 }); });
    },
    /** 攥着绳子的手松开 */
    hand({ now, p }) {
      const v = cam(p, now), o = ramp(p.open, 0.25, 1); wash(['#4a5a7a', '#a8a8a0', '#f3d8a8'], -100, 260); lens(v, 0.4, () => { S.ridge(236, 20, '#7f8a86', 0.012, 2); glow(300, 190, 220, 0.4 + 0.5 * o, '255,240,200'); });
      lens(v, 1, () => { limb([[-60, 250], [160, 172]], '#cf8f2c', 52); limb([[60, 208], [160, 172]], SKIN, 34); oval(182, 166, 36, 24, SKIN, -0.18); const ry = o * o * 430, rope = (c, w) => curve(c, w, () => { g.moveTo(226 + o * 14, -160 + ry); g.bezierCurveTo(228 + o * 14, 60 + ry, 222, 90 + ry, 226 + o * 6, 142 + ry); g.bezierCurveTo(232, 200 + ry, 212 + Math.sin(now) * 6, 240 + ry, 236, 420 + ry); }); rope('#6d4a30', 17); rope('#d9b27a', 13); for (let n = 0; n < 24; n++) { const y = -146 + n * 20 + ry; limb([[221, y], [231, y + 9]], '#a8804c', 2); }
        for (let n = 3; n >= 0; n--) { let x = 206 - n * 2, y = 156 + n * 7, a = -0.2 + n * 0.06; const q = [[x, y]]; for (const l of [28, 21, 15]) { a -= (1 - o) * 1.05 + 0.03; x += Math.cos(a) * l; y += Math.sin(a) * l; q.push([x, y]); } limb(q, n % 2 ? DARK : SKIN, 12.5); }
        limb([[174, 154], [lerp(204, 194, o), 136], [lerp(232, 206, o), lerp(134, 118, o)]], SKIN, 13); });
    },
    /** 绳子顺水漂走 */
    drift({ now, p }) {
      const v = cam(p, now), x = p.x; S.wild(v, now, { time: 'dusk', sun: [300, 140, 20] });
      lens(v, 1, () => { box(-1600, 228, 3600, 900, '#6a7a9a'); limb([[-1500, 228], [1900, 228]], '#f7cfa0', 2.4); for (let n = 0; n < 40; n++) { const X = -400 + u1(RN[n] + now * 0.016) * 1200, y = 236 + RN[n + 50] * 60; limb([[X, y], [X + 18 + RN[n + 9] * 20, y]], n % 3 ? 'rgba(255,214,170,.5)' : 'rgba(60,70,110,.4)', 2); } for (let n = 0; n < 8; n++) limb([[284 + Math.sin(now + n) * 5, 236 + n * 7], [318 + Math.sin(now + n) * 7, 236 + n * 7]], 'rgba(255,236,190,.7)', 2.4); const f = (c, w) => curve(c, w, () => { g.moveTo(x - 46, 250); g.bezierCurveTo(x - 26, 240 + Math.sin(now) * 3, x - 14, 262, x + 6, 250); g.bezierCurveTo(x + 20, 242, x + 30, 258 + Math.sin(now * 1.3) * 3, x + 48, 248); }); f('#5a3f30', 8); f('#e6c48c', 5.4); shape('#5f7a5a', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 262); g.quadraticCurveTo(20, 252, 96, 300); g.lineTo(140, 900); }); });
    },
    /** 天下六点光 */
    six({ now, p }) {
      const v = cam(p, now), o = p.on; wash(['#0a0e2c', '#182052', '#3a3c74'], -140, 150); lens(v, 0.12, () => S.stars(1, now)); lens(v, 0.4, () => S.ridge(150, 22, '#2a3166', 0.012, 2));
      lens(v, 1, () => { flat(150, '#1f2a52'); for (let r = 0; r < 4; r++) S.ridge(178 + r * 30, 8, ['#243060', '#202b58', '#1c264e', '#182044'][r], 0.012 + r * 0.003, r * 2); curve('#3f5a9a', 7, () => { g.moveTo(-300, 210); g.bezierCurveTo(40, 176, 160, 262, 330, 214); g.bezierCurveTo(420, 190, 520, 220, 700, 200); }); for (let n = 0; n < 26; n++) { const x = -160 + RN[n + 3] * 720, y = 168 + RN[n + 33] * 84; box(x, y - 5, 8, 5, '#33407a'); poly([[x - 2, y - 5], [x + 4, y - 10], [x + 10, y - 5]], '#28336a'); } siddhartha(200, 196, now, { r: 12 * o, bright: 1.5, cool: 1, a: o }); [[150, 212], [174, 226], [206, 230], [236, 222], [256, 206]].forEach(([x, y], n) => { const q = ramp(o, 0.2 + n * 0.12, 0.5 + n * 0.12); glow(x, y, 26, 0.95 * q, '255,226,150'); oval(x, y, 3.6 * q, 3.6 * q, '#fff2c8'); }); });
    },
    /** 站起来，换一只脚，笑了 */
    up({ now, p }) {
      const v = cam(p, now), u = p.up; park(v, now, 'dusk');
      lens(v, 1, () => { S.grass(322, 250, 1.05); siddhartha(322, 202, now, { r: 16, bright: 1.4, cool: 1 }); for (let n = 4; n > 0; n--) sitter(FIVE[n], AT[n][0], AT[n][1], now, { nod: 0.04 }); person('assaji', 216, 250, { sit: 1 - ramp(u, 0, 0.6), seat: 11, legs: u < 0.3 ? 'cross' : 'front', lean: lerp(0.3, -0.12, ramp(u, 0.3, 1)) + Math.sin(now * 5) * 0.02 * u, nod: -0.2 * u, h1: u > 0.6 ? [14, -44] : [24, -28], h2: u > 0.6 ? [-14, -52] : [16, -22] }); });
    },
    /** 大城里，一个年轻人远远跟着 */
    city({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'x'); S.street(v, now, { deck: 0 });
      lens(v, 1, () => { S.crowd(330, 420, 236, 4, 0.8, now, { rows: 1 }); S.crowd(-60, 30, 236, 4, 0.8, now, { rows: 1, o: 5 }); person('assaji', p.x + 30, 252, { step: st ? now * 3.4 : null, h1: [23, -55], h2: [19, -53], lean: 0.05 }); S.bowl(p.x + 54, 199, 0.8, 1); person('young', p.x - 92, 254, { step: st ? now * 3.4 + 1 : null, nod: 0.04, h1: [24, -58] }); });
    },
  };
};
// 听讲那一幕从上午坐到傍晚：同一个布景，天色往下走
const twin = (K) => { const a = sets(K); return { ...a, talk: (q) => a.talk(q), talkB: (q) => a.talk(q, 'pale'), talkC: (q) => a.talk(q, 'dusk') }; };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: twin }, opt);
