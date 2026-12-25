// 《燃烧经》，「讲成故事」：一千个从前拜火的人坐在伽耶山上，听佛说一切都在燃烧；老人迦叶守了一辈子火，到了添柴的时候手没有再动。
// 佛只画光（siddhartha）。迦叶：从前是盘着灰白长发的拜火人（kold），现在剃了头、穿赭红袈裟（kassapa）。一千个人用小人影。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  hill: { cx: 200, cy: 150, z: 0.85, look: 0, twitch: 0, bright: 1.2 },
  hill2: { cx: 200, cy: 150, z: 1.1, look: 0, twitch: 0, bright: 1.3 },
  hill3: { cx: 200, cy: 150, z: 1.1, look: 0, twitch: 0, bright: 1.5, eve: 0.7 },
  night: { cx: 200, cy: 140, z: 0.95, look: 0, twitch: 0, bright: 1.6, calm: 0 },
  hut: { cx: 200, cy: 150, z: 1, add: 0, folk: 0, guest: 0 },
  hutMind: { cx: 200, cy: 150, z: 1.2, add: 0, folk: 1, guest: 0 },
  hutGuest: { cx: 230, cy: 160, z: 1.2, add: 0, folk: 0, guest: 1 },
  give: { cx: 180, cy: 160, z: 1.15, x: 214 },
  bros: { cx: 200, cy: 150, z: 1, x: 330, run: 0, who: 0 },
  bros2: { cx: 220, cy: 150, z: 1, x: 340, run: 0, who: 1 },
  plain: { cx: 200, cy: 130, z: 1.2, lit: 0, dark: 0 },
  plainOff: { cx: 200, cy: 150, z: 1, lit: 1, dark: 0.5 },
  market: { cx: 200, cy: 150, z: 1.05, x: 60, burn: 0, back: 0 },
  marketCalm: { cx: 200, cy: 150, z: 1.05, x: 60, burn: 0, back: 0 },
  three: { cx: 200, cy: 150, z: 1.1, out: 0 },
  wall: { cx: 250, cy: 150, z: 1.1, burn: 0 },
  sweet: { cx: 200, cy: 150, z: 1, r: 0 },
  ash: { cx: 200, cy: 150, z: 1, up: 0 },
  mat: { cx: 200, cy: 170, z: 1.2 },
  bust: { cx: 200, cy: 150, z: 0.95, on: 0 },
  sink: { cx: 200, cy: 160, z: 1.15, low: 0 },
  cycle: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['伽耶山上坐着一千个人', 'hill', 7, { cx: 186, cy: 150, z: 1.02 }],
  ['坐在最前面的老人叫迦叶', 'hill', 7, { cx: 226, cy: 176, z: 2.05 }],
  ['那时迦叶还留着盘在头顶的长发', 'hut', 9, { add: 1, cx: 190, cy: 162, z: 1.35 }],
  ['有一天，迦叶和他的五百个弟子', 'give', 8, { x: 330, cx: 176, cy: 166, z: 1.12 }],
  ['下游的弟弟看见漂来的头发', 'bros', 9, { x: 176, run: 1, cx: 176, cy: 154, z: 1.12 }],
  ['再下游的小弟弟', 'bros2', 7, { x: 176, run: 1, cx: 170, cy: 158, z: 1.2 }],
  ['勺子早就漂远了', 'hill', 7, { twitch: 1, cx: 250, cy: 198, z: 3 }],
  ['现在就是傍晚', 'plain', 9, { lit: 1, cx: 200, cy: 150, z: 0.95 }],
  ['一切都在燃烧。」佛说', 'hill2', 7, { bright: 1.8, cx: 306, cy: 166, z: 1.6 }],
  ['迦叶马上去找是哪里着了火', 'hill2', 7, { look: 1, cx: 214, cy: 172, z: 1.9 }],
  ['好比有人走过市集', 'market', 10, { x: 300, burn: 1, back: 1, cx: 236, cy: 164, z: 1.35 }],
  ['「是被什么烧着？」', 'three', 7, { cx: 232, cy: 156, z: 1.25 }],
  ['迦叶守过的火，一天不添', 'three', 8, { out: 1, cx: 190, cy: 150, z: 0.95 }],
  ['有人隔着墙听见一句', 'wall', 9, { burn: 1, cx: 136, cy: 176, z: 1.7 }],
  ['一口甜的还没有咽下去', 'sweet', 7, { r: 1, cx: 212, cy: 156, z: 1.12 }],
  ['舒服的在烧，难受的也在烧', 'ash', 9, { up: 1, cx: 200, cy: 168, z: 1.14 }],
  ['身体也是这样', 'mat', 7, { cx: 200, cy: 196, z: 1.7 }],
  ['六样里还剩最后一样', 'hill3', 6, { eve: 0.75, cx: 262, cy: 160, z: 1.35 }],
  ['迦叶闭上眼睛', 'hutMind', 8, { cx: 200, cy: 152, z: 1.05 }],
  ['律藏里说，佛住在他那里', 'hutGuest', 8, { cx: 236, cy: 172, z: 1.45 }],
  ['外面那堆火，他守了一辈子', 'bust', 9, { on: 1, cx: 200, cy: 150, z: 1.12 }],
  ['看清了一切都在烧的人', 'hill3', 6, { eve: 0.85, bright: 1.5, cx: 180, cy: 156, z: 1.05 }],
  ['同一个市集，同一只金镯子', 'marketCalm', 9, { x: 330, cx: 226, cy: 158, z: 1.2 }],
  ['这个道理，守过火的人一听就懂', 'sink', 9, { low: 1, cx: 200, cy: 190, z: 1.8 }],
  ['佛说，那个人自己会知道', 'hill3', 7, { eve: 1, bright: 1.7, cx: 298, cy: 172, z: 2 }],
  ['迦叶把这两个字听了进去', 'cycle', 10, { cx: 200, cy: 146, z: 1.12 }],
  ['山下的灶火一处接一处熄了', 'plainOff', 8, { lit: 0, dark: 1, cx: 200, cy: 142, z: 1.12 }],
  ['就在他讲这番话的时候', 'night', 8, { calm: 1, cx: 150, cy: 186, z: 1.6 }],
  ['从前拜火的一千个人', 'night', 8, { cx: 200, cy: 138, z: 0.85 }],
  ['过了该添柴的时候', 'night', 9, { cx: 250, cy: 198, z: 2.8 }],
]);

const dim = (c, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
/** 光头比丘 */
const monk = (skin, cloth, shade, more = {}) => ({ skin, top: cloth, edge: dim(skin, 0.86), cloth, shade, sash: cloth, gown: 1, robe: 1, far: dim(skin, 0.84), bald: 2, ...more });
const long = (skin, hair, cloth, shade) => ({ skin, hair, top: null, edge: '#f0b451', cloth, shade, sash: '#f0b451', beard: hair, bun: 1, robe: 1, far: dim(skin, 0.84) });
const FOLK = {
  kassapa: monk('#a06a45', '#b8502e', '#933c20'), bro1: monk('#96603c', '#d08a3c', '#ac6c28'), bro2: monk('#a56b45', '#c26f4a', '#9e5534'),
  pupa: { ...long('#a86f48', '#33262a', '#d08a3c', '#a86a28'), beard: 0 }, pupb: { ...long('#ab7349', '#5a4640', '#c9713a', '#a35428'), beard: 0 },
  kold: long('#a06a45', '#d3cabd', '#e07a34', '#b85c20'), nadi: long('#96603c', '#8d8278', '#d9984a', '#b27630'), gaya: long('#a56b45', '#4a3a34', '#c96a4a', '#a35034'),
};

const sets = (K) => {
  const S = bcStage(K, FOLK), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, tree, cam, u1, curve, shape, flat, siddhartha, blaze } = S;
  const moving = (p, B, k, e = 3) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const SKIN = '#a06a45', DARK = '#865838', ROBE = ['#d08a3c', '#c26f4a', '#b8602e', '#dba04e'];
  /** 坐着的小比丘 */
  const mm = (x, y, k, i, dark = 0) => { const c = dark ? ['#5a4668', '#54405e', '#604a62'][i % 3] : ROBE[i % 4], s = dark ? '#6d5468' : ['#a26a44', '#b07850', '#8f5a3a'][i % 3]; oval(x, y - 3 * k, 11 * k, 5 * k, c); shape(c, () => { g.moveTo(x - 8 * k, y - 3 * k); g.quadraticCurveTo(x - 7 * k, y - 21 * k, x, y - 21 * k); g.quadraticCurveTo(x + 7 * k, y - 21 * k, x + 8 * k, y - 3 * k); }); oval(x + k, y - 26 * k, 4.6 * k, 5.4 * k, s); };
  const ladle = (x, y, k, r = 0) => put(x, y, k, () => { limb([[-30, 0], [10, 0]], '#8a5632', 4); shape('#a86f3c', () => { g.moveTo(6, -4); g.quadraticCurveTo(26, -8, 28, 0); g.quadraticCurveTo(24, 10, 10, 5); }); }, r);
  const lock = (x, y, k) => put(x, y, k, () => { for (let n = 0; n < 6; n++) curve(n % 2 ? '#d3cabd' : '#aaa094', 3.4, () => { g.moveTo(-24 + n * 3, n - 3); g.bezierCurveTo(-8, -10 + n * 3, 6, 10 - n * 2, 24 - n * 2, -3 + n); }); });
  /** 三块石头垒的火坛，火高 h */
  const altar = (x, y, k, h, now) => put(x, y, k, () => { box(-34, -16, 68, 16, '#8a6a58', 3); box(-28, -26, 56, 11, '#a5826a', 3); for (const u of [-16, 2, 18]) limb([[u - 9, -27], [u + 7, -31]], '#5d3d2c', 5); blaze(0, -29, 46 * Math.min(1, h / 40), h, now); });
  /** 伽耶山上。dark 天黑；look 迦叶四处看；twitch 手动一下 */
  const hill = (v, now, p, dark) => {
    if (dark) S.sky('night', v, now, { sun: [92, 40, 15], hills: ['#2a3166', '#262a58'], y: 170 }); else S.sky('dusk', v, now, { sun: [70, 142, 20], hills: ['#8a5580', '#6f4872'], y: 170 });
    lens(v, 0.55, () => { flat(172, dark ? '#20264c' : '#6a4a68'); if (!dark) for (let n = 0; n < 16; n++) { const x = -190 + n * 46 + RN[n] * 20, y = 180 + RN[n + 20] * 16; box(x, y - 5, 8, 6, '#4f3656'); poly([[x - 3, y - 5], [x + 4, y - 11], [x + 11, y - 5]], '#432c4c'); glow(x + 4, y - 1, 11, 0.9, '255,170,80'); oval(x + 4, y - 1, 1.7, 1.9, '#ffe0a0'); } });
    if (p.eve > 0.02) { g.fillStyle = `rgba(28,24,74,${0.62 * p.eve})`; g.fillRect(-1600, -900, 3600, 2200); lens(v, 0.12, () => S.stars(0.8 * p.eve, now)); }
    lens(v, 1, () => { const [a, b] = dark ? ['#33406a', '#2b3660'] : ['#a07a58', '#8a6650']; shape(b, () => { g.moveTo(-1500, 900); g.lineTo(-1500, 236); g.quadraticCurveTo(-60, 230, 120, 206); g.quadraticCurveTo(260, 184, 420, 214); g.quadraticCurveTo(600, 236, 1900, 236); g.lineTo(1900, 900); });
      for (let r = 0; r < 6; r++) for (let n = 0; n < 11 - (r > 3 ? 3 : 0); n++) { const x = -150 + n * 33 + (r % 2) * 16 - r * 6, y = 214 + r * 11 - (x > 0 ? x * 0.03 : 0); if (x < 186 - r * 5) mm(x, y, 0.62 + r * 0.075, n + r * 3, dark); }
      shape(a, () => { g.moveTo(-1500, 900); g.lineTo(-1500, 296); g.quadraticCurveTo(40, 286, 150, 256); g.quadraticCurveTo(260, 230, 420, 244); g.quadraticCurveTo(620, 262, 1900, 290); g.lineTo(1900, 900); }); S.rock(372, 246, 1.5, dark ? '#56608e' : '#b5917a', dark ? '#414b78' : '#96745f'); S.rock(120, 272, 0.7, dark ? '#56608e' : '#b5917a', dark ? '#414b78' : '#96745f');
      S.grass(326, 244, 0.95, dark ? '#8a9468' : '#c9b862', dark ? '#6a7452' : '#a5964a'); siddhartha(326, 194, now, { r: 17, bright: p.bright, cool: 1 });
      if (p.calm) for (const [x, y] of [[234, 206], [186, 214], [146, 220], [96, 232], [50, 236], [4, 240]]) glow(x, y, 46, 0.42 * p.calm, '255,232,170');
      const tw = p.twitch * Math.max(0, Math.sin(now * 1.5)) ** 4, face = p.look > 0.3 && Math.sin(now * 1.1) > 0 ? -1 : 1; for (const [w, x, y] of [['bro2', 146, 262], ['bro1', 186, 256]]) person(w, x, y, { sit: 1, seat: 11, legs: 'cross', h1: [20, -25], h2: [15, -21], k: 0.92, breath: Math.sin(now * 1.1 + x) * 0.5 }); person('kassapa', 234, 250, { face, sit: 1, seat: 11, legs: 'cross', lean: 0.13, nod: p.look > 0.3 ? 0.1 * Math.sin(now * 1.7) : 0.08, h1: [24 + tw * 9, -24 - tw * 10], h2: [14, -20], breath: Math.sin(now * 1.1) * 0.5 });
      });
  };
  const market = (v, now, p, B) => {
    S.street(v, now, { deck: 0 }); const x = p.x, st = moving(p, B, 'x', 5), b = p.burn * ramp(x, 150, 240), back = p.back && !st;
    lens(v, 1, () => { S.crowd(-90, 10, 238, 4, 0.9, now, { rows: 1 }); person('woman', 184, 238, { k: 0.92, h1: [20, -46] }); box(120, 196, 116, 42, '#a86f3c'); poly([[112, 198], [244, 198], [236, 188], [120, 188]], '#d9b27a'); for (const u of [116, 238]) limb([[u, 238], [u, 118]], '#8a5632', 4); for (let n = 0; n < 6; n++) poly([[110 + n * 23, 118], [133 + n * 23, 118], [136 + n * 23, 136], [108 + n * 23, 136]], n % 2 ? '#fdf3de' : '#c4633f');
      box(152, 180, 40, 9, '#8c3340', 3); glow(172, 172, 30, 0.8 + 0.2 * Math.sin(now * 2)); curve('#f0c868', 4.4, () => g.ellipse(172, 172, 12, 9, 0, 0, TAU)); for (const [a, c] of [[-9, -5], [0, -9], [9, -5]]) oval(172 + a, 172 + c, 2.2, 2.2, '#c2413c'); S.jewels(204, 188, 0.6);
      if (b > 0.05) { glow(x, 190, 90, 0.5 * b, '255,120,60'); blaze(x - 5, 252, 34, 108 * b, now, 0.7); } person('man', x, 252, { face: back ? -1 : 1, step: st ? now * 5 : null, nod: back ? 0.06 : 0, h1: back ? [30, -62] : undefined }); if (b > 0.05) { blaze(x, 214, 18, 34 * b, now + 2, 0.95); for (let n = 0; n < 9; n++) { const u = u1(now * 0.5 + n / 9); oval(x + Math.sin(n * 2.4 + u * 4) * 20, 214 - u * 90, 1.9, 1.9, `rgba(255,190,100,${b * (1 - u)})`); } } });
  };

  return {
    hill({ now, p }) { hill(cam(p, now), now, p, 0); },
    night({ now, p }) { hill(cam(p, now), now, p, 1); },
    /** 火房。add 添柴；folk 弟子低头；guest 佛坐在一旁 */
    hut({ now, p }) {
      const v = cam(p, now), t = p.add * (0.5 + 0.5 * Math.sin(now * 1.2)); wash(['#2a1620', '#54291f', '#8a4a2c'], -80, 240);
      lens(v, 1, () => { box(-1500, -300, 3400, 540, '#4a2a26'); for (let n = -9; n < 14; n++) limb([[n * 42, -200], [n * 42, 238]], '#3d211f', 5); poly([[-1500, -300], [1900, -300], [1900, 34], [200, 10], [-1500, 34]], '#33191b'); for (const x of [30, 370]) box(x - 7, 0, 14, 240, '#6a3f2c'); S.arch(334, 226, 24, 96, '#26305e'); flat(238, '#5d3a2c'); glow(226, 190, 260, 0.75, '255,150,70'); limb([[70, 238], [128, 238]], '#6d4a34', 8); for (let n = 0; n < 5; n++) limb([[72 + n * 10, 232 - (n % 2) * 7], [112 + n * 6, 230 - (n % 2) * 7]], '#7d5638', 7);
        if (p.folk) for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) person(['nadi', 'gaya'][(n + r) % 2], 268 + n * 32 + r * 14, 240 + r * 14, { face: -1, k: 0.72, lean: 0.62, nod: 0.5, h1: [24, -52], h2: [20, -50] }); if (p.guest) { S.grass(326, 246, 0.9); siddhartha(326, 204, now, { r: 13, cool: 1 }); }
        altar(226, 244, 1.05, 62 + 14 * t, now); if (p.guest) person('kold', 142, 246, { lean: -0.12, nod: -0.16, h1: [14, -66], h2: [18, -60] }); else { person('kold', 150, 246, { lean: 0.12 + 0.14 * t, nod: 0.14, h1: [lerp(28, 44, t), -62 + 6 * t], h2: [20, -46] }); ladle(lerp(196, 214, t), 187 + 5 * t, 0.86, 0.12); } });
    },
    /** 把长发和火勺放进河里 */
    give({ now, p }) {
      const v = cam(p, now), x = p.x, w = Math.sin(now * 1.4) * 2.4; S.wild(v, now, { time: 'dawn', sun: [320, 126, 19] });
      lens(v, 1, () => { box(-1600, 236, 3600, 900, '#6f93a8'); limb([[-1500, 236], [1900, 236]], '#f3dcb8', 2.4); for (let n = 0; n < 36; n++) { const X = -400 + u1(RN[n] + now * 0.03) * 1200, y = 243 + RN[n + 50] * 56; limb([[X, y], [X + 22, y]], 'rgba(244,238,214,.55)', 2); } lock(x - 24, 254 + w, 1.2); ladle(x + 26, 266 - w, 1.05, 0.06 * Math.sin(now)); for (const [a, b, k] of [[286, 278, 0.8], [330, 258, 0.9], [392, 272, 0.75], [430, 256, 0.7]]) lock(a + (x - 214) * 0.25, b + w * 0.7, k); shape('#8f8a5e', () => { g.moveTo(-1500, 900); g.lineTo(-1500, 228); g.lineTo(120, 228); g.quadraticCurveTo(166, 232, 186, 262); g.lineTo(230, 900); }); siddhartha(20, 184, now, { r: 14, cool: 1 }); for (const [w0, a, b, q] of [['bro1', 58, 238, 0.1], ['bro2', 84, 245, 0.34], ['bro1', 112, 238, 0.14]]) person(w0, a, b, { k: 0.94, lean: q, nod: q * 0.7, h1: [30, -44], h2: [24, -40] }); person('kassapa', 150, 243, { lean: 0.42, nod: 0.3, h1: [40, -34], h2: [36, -30] }); });
    },
    /** 两个弟弟先后带着弟子赶来（往左）；who 0 二弟，1 小弟弟 */
    bros({ now, p, B }) {
      const v = cam(p, now), st = moving(p, B, 'x'); S.wild(v, now, { time: 'pale', sun: [80, 34, 16] });
      lens(v, 1, () => { flat(228, '#a3a870'); box(-1600, 254, 3600, 900, '#6fa3b4'); limb([[-1500, 254], [1900, 254]], '#eef0d8', 2.4); for (let n = 0; n < 30; n++) { const X = -400 + u1(RN[n] + now * 0.03) * 1200, y = 260 + RN[n + 50] * 40; limb([[X, y], [X + 22, y]], 'rgba(244,246,230,.55)', 2); } altar(378, 246, 0.6, 26, now); S.leafhut(420, 236, 1.1); const f = u1(now * 0.05) * 60; lock(188 + f, 266, 1.05); ladle(236 + f, 274, 0.95, 0.08 * Math.sin(now)); const o = { face: -1, step: st ? now * 8 : null, lean: st ? 0.32 : 0.1 }; const w1 = p.who > 0.5; for (const [a, i] of [[146, 3], [114, 2], [82, 1], [48, 0]]) person(i % 2 ? 'pupb' : 'pupa', p.x + a, 246 - (i % 2) * 6, { ...o, k: 0.9, step: st ? now * 8 + i * 1.7 : null, h1: [26, -52] }); person(w1 ? 'gaya' : 'nadi', p.x, 250, { ...o, h1: st ? [34, -70 + Math.sin(now * 5) * 4] : [30, -62] }); if (w1) person('bro1', 74, 246, { nod: 0.06 }); person('kassapa', 116, 250, { nod: 0.1, h1: [26, -58 + Math.sin(now * 1.6) * 3] }); });
    },
    /** 山下的平野：一处一处灶火 */
    plain({ now, p }) {
      const v = cam(p, now), d = p.dark; S.sky(d > 0.55 ? 'night' : 'dusk', v, now, { sun: d > 0.55 ? [300, 34, 14] : [300, 128, 20], hills: d > 0.55 ? ['#2a3166', '#262a58'] : ['#8a5580', '#6f4872'], y: 140 });
      lens(v, 1, () => { flat(142, d > 0.55 ? '#1f264c' : '#6f4c66'); curve(d > 0.55 ? '#3a4a86' : '#c98a86', 9, () => { g.moveTo(-500, 190); g.bezierCurveTo(60, 160, 170, 250, 330, 200); g.bezierCurveTo(440, 170, 560, 220, 900, 190); }); for (let n = 0; n < 48; n++) { const r = RN[n + 40], y = 154 + r * 104, k = 0.5 + r * 0.9, x = -180 + u1(n * 0.618) * 760, on = cl(p.lit * 1.5 - RN[n + 100] * 0.5) * (p.dark > 0 && p.lit < RN[n + 100] ? 0 : 1); box(x - 9 * k, y - 11 * k, 18 * k, 12 * k, d > 0.55 ? '#2c3562' : '#573a58'); poly([[x - 13 * k, y - 10 * k], [x, y - 23 * k], [x + 13 * k, y - 10 * k]], d > 0.55 ? '#232b56' : '#46304c'); if (on > 0.05) { if (n % 2) glow(x, y - 3 * k, 26 * k, 0.9 * on, '255,170,80'); box(x - 3 * k, y - 8 * k, 6 * k, 8 * k, `rgba(255,214,130,${on})`); if (n % 5 === 0) for (let m = 0; m < 3; m++) { const u = u1(now * 0.12 + m / 3 + r); oval(x + 6 * k + u * 8, y - 24 * k - u * 26, 3 + u * 5, 2.4 + u * 3, `rgba(240,200,190,${0.3 * (1 - u) * on})`); } } } });
    },
    market({ now, p, B }) { market(cam(p, now), now, p, B); },
    marketCalm({ now, p, B }) { market(cam(p, now), now, p, B); },
    /** 三把没人守的火；左边那堆他守过的，一天不添就灭 */
    three({ now, p }) {
      const v = cam(p, now), o = p.out; wash(['#1a1030', '#3f1f3a', '#7a3530'], -120, 230); lens(v, 0.12, () => S.stars(0.6, now));
      lens(v, 1, () => { flat(232, '#3a2030'); for (const [x, c] of [[200, ['#c4304a', '#f0608a', '#ffd0d8']], [286, ['#8a2f1f', '#e8602c', '#ffc46a']], [372, ['#3f3a7a', '#7a6ac0', '#cfc4f4']]]) { glow(x, 170, 120, 0.7, '255,130,80'); for (const [q, k] of [[1, 0], [0.7, 1], [0.4, 2]]) shape(c[k], () => { const h = 122 * q * (0.94 + 0.06 * Math.sin(now * 5 + x)), w = 34 * q; g.moveTo(x - w, 238); g.bezierCurveTo(x - w * 1.3, 238 - h * 0.45, x - w * 0.2, 238 - h * 0.5, x + Math.sin(now * 4 + x) * 5, 238 - h); g.bezierCurveTo(x + w * 0.2, 238 - h * 0.6, x + w * 1.4, 238 - h * 0.4, x + w, 238); }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.4 + n / 5); oval(x + Math.sin(n * 3 + u * 5) * 18, 150 - u * 100, 1.9, 1.9, `rgba(255,214,160,${1 - u})`); } }
        altar(70, 246, 0.95, lerp(52, 0, ramp(o, 0.15, 0.8)), now); if (o > 0.7) for (let n = 0; n < 4; n++) { const u = u1(now * 0.16 + n / 4); oval(70 + Math.sin(u * 6) * 7, 212 - u * 80, 4 + u * 8, 3 + u * 6, `rgba(190,170,190,${0.4 * (1 - u)})`); } });
    },
    /** 隔着墙听见一句话 */
    wall({ now, p }) {
      const v = cam(p, now), b = p.burn; wash(['#0e1236', '#1f2552', '#33366e'], -80, 230); lens(v, 0.12, () => S.stars(0.8, now));
      lens(v, 1, () => { flat(240, '#2b2a4e'); box(-20, 70, 250, 172, '#3f3764'); S.vault(-30, 240, 70, 30, '#4b355e', '#3a294a', '#a8804a'); box(222, 70, 12, 172, '#6a5a90'); S.couch(110, 236, 0.95, '#6a5a8a', '#544672'); if (b > 0.05) { glow(100, 200, 110, 0.75 * b, '255,110,60'); blaze(96, 206, 50, 46 * b, now, 0.75); } S.sleeper('man', 116, 206, 0.95, now * 1.5); if (b > 0.05) { blaze(76, 192, 16, 22 * b, now + 3, 0.95); oval(80, 196, 1.3, 1.5, '#fff4d8'); }
        const talk = Math.sin(now * 3) * 4; glow(300, 180, 90, 0.7); S.lampstand(362, 242, 0.9, now); person('merchant', 268, 246, { face: 1, nod: 0.08, h1: [24, -60 + talk] }); person('woman2', 318, 246, { face: -1, nod: 0.1, h1: [16, -82] }); if (b < 0.5) for (let n = 0; n < 3; n++) { const u = u1(now * 0.5 + n / 3); limb([[250 - u * 70, 158 + n * 6], [240 - u * 70, 158 + n * 6]], `rgba(255,226,170,${1 - u})`, 2.6); } });
    },
    /** 盘子里的甜食，手又伸过去 */
    sweet({ now, p }) {
      const v = cam(p, now), r = p.r; wash(['#8c3340', '#b8543f', '#e08a4a'], -80, 280);
      lens(v, 1, () => { box(-1500, 176, 3400, 900, '#7d3a2c'); limb([[-1500, 176], [1900, 176]], '#a8543a', 5); for (let r1 = 0; r1 < 3; r1++) limb([[-1500, 204 + r1 * 26], [1900, 204 + r1 * 26]], '#6d3026', 2); oval(236, 214, 130, 34, 'rgba(40,14,14,.35)'); oval(236, 204, 128, 34, '#c98a3c'); oval(236, 200, 118, 28, '#f0c868'); for (const [x, y, c] of [[172, 198, '#f7e7c8'], [204, 206, '#e98a4a'], [240, 198, '#f7e7c8'], [274, 206, '#e98a4a'], [306, 196, '#f7e7c8'], [222, 186, '#e98a4a'], [260, 184, '#f7e7c8']]) { if (x === 204 && r > 0.8) continue; oval(x, y - 3, 17, 13, dim(c, 0.82)); oval(x - 1, y - 6, 15.6, 11.4, c); oval(x - 3, y - 13, 4, 2.4, '#8fb06a'); }
        // 嘴边那一块还没咽下去：一张侧脸在左上
        oval(66, 74, 58, 62, '#241b20'); oval(82, 84, 48, 54, SKIN); poly([[118, 70], [144, 98], [120, 106]], SKIN); oval(104, 118 + Math.sin(now * 5) * 2, 23, 17, SKIN); limb([[112, 116], [134, 114]], '#7a3f34', 4); glow(118, 116, 40, 0.6, '255,170,90'); limb([[72, 146], [52, 200]], SKIN, 44); shape('#e8dcc2', () => { g.moveTo(-90, 400); g.lineTo(-70, 226); g.quadraticCurveTo(-20, 186, 44, 190); g.quadraticCurveTo(92, 194, 100, 240); g.lineTo(106, 400); }); curve('#c9ba98', 3, () => { g.moveTo(20, 194); g.quadraticCurveTo(46, 212, 78, 200); });
        const hx = lerp(70, 196, r), hy = lerp(236, 182, r); limb([[-40, 290], [hx - 34, hy + 18]], DARK, 28); limb([[hx - 40, hy + 20], [hx - 12, hy + 4]], SKIN, 26); for (let n = 0; n < 3; n++) limb([[hx - 14, hy - 4 + n * 7], [hx + 6, hy - 4 + n * 6], [hx + 14, hy + 8 + n * 3]], n % 2 ? DARK : SKIN, 9); limb([[hx - 22, hy + 12], [hx - 6, hy + 24], [hx + 6, hy + 22]], SKIN, 9); if (r > 0.3) glow(hx, hy, 56, 0.55 * r, '255,120,50'); });
    },
    /** 出生、衰老、死亡、哭号：每一样后面都有火在烧。up 火起来 */
    ash({ now, p }) {
      const v = cam(p, now), u = p.up; wash(['#231626', '#4a2c38', '#a0604a'], -120, 230); lens(v, 0.12, () => S.stars(0.5, now)); lens(v, 0.5, () => S.ridge(200, 20, '#3a2432', 0.013, 1));
      lens(v, 1, () => { flat(222, '#574450'); [92, 168, 252, 340].forEach((x, n) => { const h = ramp(u, n * 0.17, n * 0.17 + 0.4); glow(x, 206, 84, 0.7 * h, '255,130,60'); blaze(x, 238, 38, (74 + 8 * Math.sin(now * 2 + n)) * h, now + n * 1.7); });
        person('woman2', 80, 254, { sit: 1, seat: 12, legs: 'cross', nod: 0.34, lean: 0.08, h1: [20, -32], h2: [14, -28] }); put(97, 224 + Math.sin(now * 1.3) * 0.8, 1, () => { oval(0, 0, 13, 6.4, '#fbf0dc', -0.2); oval(10, -4, 5, 5, '#b07850'); });
        person('elder', 158, 254, { lean: 0.42, nod: 0.2, h1: [30, -46], h2: [6, -40] }); limb([[189, 209], [192, 254]], '#8a5a34', 3.4);
        box(222, 246, 72, 5, '#8a6242', 2); shape('#f2ead8', () => { g.moveTo(224, 246); g.quadraticCurveTo(226, 230, 238, 233); g.quadraticCurveTo(262, 226, 284, 238); g.quadraticCurveTo(293, 238, 292, 246); }); curve('#d3c8b0', 1.8, () => { g.moveTo(240, 236); g.quadraticCurveTo(262, 234, 282, 242); });
        person('mourner', 340, 254, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.6, lean: 0.34, h1: [19, -44 + Math.sin(now * 4)], h2: [15, -40] });
        for (let n = 0; n < 18; n++) { const q = u1(now * 0.14 + RN[n]); oval(40 + RN[n + 50] * 340 + Math.sin(now + n) * 8, 220 - q * 190, 1.8, 1.8, `rgba(255,190,110,${u * (1 - q)})`); } });
    },
    /** 席子上翻来翻去 */
    mat({ now, p }) {
      const v = cam(p, now), c = Math.sin(now * 0.9), f = c > 0 ? 1 : -1, hop = Math.max(0, 0.2 - Math.abs(c)) * 5; wash(['#12163c', '#262c5e', '#3f4078'], -80, 230);
      lens(v, 1, () => { box(-1500, 40, 3400, 200, '#4a4274'); S.arch(300, 180, 34, 110, '#1f2a66'); oval(306, 104, 9, 9, '#f3eedb'); flat(236, '#3a3260'); box(110, 236, 190, 9, '#c9b478', 3); for (let n = 0; n < 12; n++) limb([[118 + n * 15, 238], [118 + n * 15, 243]], '#a5905a', 2); glow(200, 220, 100, 0.5 * (c > 0 ? 1 : 0.2), '255,120,60'); if (c < 0) glow(200, 220, 100, 0.4, '150,190,255'); S.sleeper('man', 204, 236 - hop * 7, 1.2, now, f); put(204 + f * -92, 250, 1, () => { S.bowl(0, 0, 0.8, 0); }); S.cloth(324, 246, 0.9, '#d9c49a', '#a8906a'); });
    },
    /** 心里那堆火：侧影里烧着，不知谁的手在添 */
    bust({ now, p }) {
      const v = cam(p, now), o = p.on, t = 0.5 + 0.5 * Math.sin(now * 1.3); wash(['#1a1434', '#3a2448', '#7a4448'], -120, 280); lens(v, 0.12, () => S.stars(0.5, now));
      lens(v, 1, () => { glow(200, 200, 260, 0.5, '255,140,70'); shape('#2a1828', () => { g.moveTo(40, 420); g.bezierCurveTo(44, 250, 96, 212, 158, 196); g.lineTo(160, 160); g.bezierCurveTo(110, 130, 112, 30, 190, 22); g.bezierCurveTo(244, 18, 262, 56, 258, 84); g.lineTo(276, 112); g.lineTo(259, 119); g.bezierCurveTo(262, 142, 250, 156, 222, 156); g.lineTo(224, 194); g.bezierCurveTo(300, 208, 350, 256, 356, 420); }); curve('#b8502e', 9, () => { g.moveTo(98, 226); g.bezierCurveTo(170, 262, 230, 290, 262, 400); }); glow(196, 236, 96, 0.9 * o, '255,150,70'); blaze(196, 272, 66, 74 * o + 6, now); for (const u of [-18, 2, 20]) limb([[196 + u - 16, 274], [196 + u + 14, 268]], '#5d3423', 6);
        const hx = lerp(330, 262, t), hy = lerp(222, 244, t); fade(o * 0.92, () => { limb([[420, 170], [hx + 18, hy - 6]], '#4a3148', 17); oval(hx + 10, hy, 13, 10, '#4a3148'); limb([[hx + 16, hy - 4], [hx - 34, hy + 14]], '#8a5a3a', 6); }); });
    },
    /** 不去添，火自己小下去 */
    sink({ now, p }) {
      const v = cam(p, now), l = p.low; S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { S.leafhut(330, 236, 1.3); for (let n = 0; n < 9; n++) limb([[66 + (n % 5) * 11, 250 - Math.floor(n / 5) * 8], [108 + (n % 5) * 7, 247 - Math.floor(n / 5) * 8]], n % 2 ? '#8a6242' : '#74503a', 7); altar(200, 258, 1.15, lerp(66, 11, l), now); if (l > 0.5) for (const u of [-14, 0, 12]) oval(200 + u, 224, 5, 2.6, `rgba(255,130,60,${0.7 + 0.3 * Math.sin(now * 2 + u)})`); for (let n = 0; n < 4; n++) { const u = u1(now * 0.13 + n / 4); oval(200 + Math.sin(u * 6) * 8, 206 - u * 90, 3 + u * 8, 2.6 + u * 5, `rgba(240,214,206,${0.35 * l * (1 - u)})`); } });
    },
    /** 早上晚上、今天明天：太阳月亮轮着过，火总要添 */
    cycle({ now, p }) {
      const v = cam(p, now), t = now * 0.42, d = 0.5 + 0.5 * Math.sin(t), c = (a, b) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], d))).join(',')})`; wash([c([12, 16, 50], [90, 163, 196]), c([34, 40, 90], [170, 210, 206]), c([74, 66, 120], [244, 228, 190])], -120, 220); lens(v, 0.12, () => S.stars(1 - d, now));
      lens(v, 0.3, () => { const a = t - Math.PI / 2; for (const [o, c1, w] of [[0, '#fff0c4', 18], [Math.PI, '#eef0ff', 13]]) { const x = 200 + Math.cos(a + o - Math.PI / 2) * -170, y = 190 + Math.cos(a + o) * -150; if (y < 220) { glow(x, y, w * 5, 0.5); oval(x, y, w, w, c1); } } S.ridge(206, 22, c([40, 44, 92], [150, 180, 170]), 0.012, 1); });
      lens(v, 1, () => { flat(228, c([48, 46, 82], [168, 176, 118])); S.leafhut(64, 236, 1.3, 1 - d); const q = 0.5 + 0.5 * Math.sin(now * 1.7); altar(262, 250, 1.05, 54 + q * 10, now); person('kold', 186, 254, { lean: 0.14 + 0.16 * q, nod: 0.18, h1: [lerp(28, 44, q), -58], h2: [22, -44] }); limb([[lerp(208, 224, q), 199], [lerp(240, 258, q), 206]], '#7d5638', 6); for (let n = 0; n < 6; n++) limb([[116 + (n % 3) * 9, 256 - (n > 2 ? 8 : 0)], [150 + (n % 3) * 7, 254 - (n > 2 ? 8 : 0)]], '#7d5638', 7); });
    },
  };
};
const twin = (K) => { const a = sets(K); return { ...a, bros2: a.bros, hill2: a.hill, hill3: a.hill, hutMind: a.hut, hutGuest: a.hut, plainOff: a.plain }; };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: twin }, opt);
