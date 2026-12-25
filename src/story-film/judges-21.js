// 《士师记》第 21 章，「讲成故事」的写法：以色列人起了誓，又不愿意少一个支派，于是想出了两个办法。
// 屠城只画河那边灭掉的灯；示罗的事只画跳舞、葡萄园里的人影、掉在草地上的手鼓。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { beards } from './samson-stage.js';
import { RN, chain } from './people.js';

const LOOKS = {
  ben: { skin: '#94603d', hair: '#1d1518', top: '#9a4a34', edge: '#d9b060', cloth: '#9a4a34', shade: '#763626', sash: '#e0b060', beard: '#1d1518' },
  ben2: { skin: '#a26a44', hair: '#3a2a22', top: '#b0633f', edge: '#d9b060', cloth: '#b0633f', shade: '#894a2c', sash: '#3f2a22', beard: '#3a2a22', turban: '#d8b080' },
  isr: { skin: '#a26a44', hair: '#2a1c1a', top: '#4f6f8f', edge: '#e8cf9a', cloth: '#4f6f8f', shade: '#3a546e', sash: '#e9dcc0', beard: '#2a1c1a' },
  isr2: { skin: '#94603d', hair: '#33241e', top: '#7f8f9a', edge: '#e8cf9a', cloth: '#7f8f9a', shade: '#606e78', sash: '#b8433a', beard: '#33241e', turban: '#d8d2c0' },
  old1: { skin: '#a8714a', hair: '#d9d2c4', top: '#7a5a6f', edge: '#e8cf9a', cloth: '#7a5a6f', shade: '#5f4456', sash: '#e0c07a', gown: 1, beard: '#d9d2c4', wrap: '#d9c9d2', band: '#7a5a6f' },
  old2: { skin: '#9a623f', hair: '#b8ab9a', top: '#6f7f5a', edge: '#e8cf9a', cloth: '#6f7f5a', shade: '#566345', sash: '#5a3a2a', gown: 1, beard: '#b8ab9a', wrap: '#dcdcc0', band: '#6f7f5a' },
  d1: { skin: '#b57c55', hair: '#2a1a18', top: '#d9824a', edge: '#f4dca0', cloth: '#d9824a', shade: '#b3642f', sash: '#f4dca0', gown: 1 },
  d2: { skin: '#a86f48', hair: '#241518', top: '#c9566a', edge: '#f4dca0', cloth: '#c9566a', shade: '#a13f52', sash: '#f0d9a0', gown: 1, wrap: '#efb9c0', band: '#c9566a' },
  d3: { skin: '#b07850', hair: '#33221c', top: '#e0b44c', edge: '#fbf0cc', cloth: '#e0b44c', shade: '#bd9133', sash: '#8f5a3a', gown: 1 },
  d4: { skin: '#a26a44', hair: '#1d1518', top: '#5a9a94', edge: '#f4dca0', cloth: '#5a9a94', shade: '#437a75', sash: '#f4dca0', gown: 1, wrap: '#c4e2dc', band: '#5a9a94' },
  dark: { skin: '#1f2430', hair: '#1f2430', top: '#1f2430', edge: '#1f2430', cloth: '#1f2430', shade: '#191d28', sash: '#1f2430', far: '#191d28' },
};
const un = (x) => ((x % 1) + 1) % 1;
const veil = (S, a, c = '16,18,52') => { if (a > 0.01) S.box(-1700, -1000, 3800, 2600, `rgba(${c},${a})`); };
const BLUE = ['#4f6f8f', '#6a88a4', '#3f5a78', '#8fa0a8', '#7a6a4a', '#8c5a4a'], RED = ['#9a4a34', '#b0633f', '#7f3a2a', '#a8583a'], GIRLS = ['#a8788a', '#6f9a8c', '#b89a5a', '#7f8fae'];

const TALK = { cx: 200, cy: 155, z: 1.1, t1: 0, t2: 0, low: 0 };
const START = {
  rock: { cx: 200, cy: 145, z: 1, down: 0 }, oath: { cx: 200, cy: 150, z: 1, up: 0 }, tentD: { cx: 200, cy: 150, z: 1.1 }, weep: { cx: 200, cy: 160, z: 1.2 }, altar: { cx: 200, cy: 150, z: 1.1, fire: 0 },
  talk: { ...TALK }, talk2: { ...TALK, cx: 240, low: 1 }, talk3: { ...TALK, cx: 160, low: 1 }, thin: { cx: 200, cy: 150, z: 1.1, gone: 0 }, count: { cx: 80, cy: 150, z: 1.3 },
  far: { cx: 200, cy: 145, z: 1.1, u: 0, lit: 1 }, march: { cx: 200, cy: 145, z: 1, u: 0, lit: 1 }, out: { cx: 250, cy: 140, z: 1.2, u: 1, lit: 1 },
  shiloh: { cx: 200, cy: 145, z: 1.1 }, peace: { cx: 200, cy: 150, z: 1.1, down: 0 }, back: { cx: 200, cy: 145, z: 1, u: 0 }, rest: { cx: 200, cy: 150, z: 1.1 },
  feast: { cx: 200, cy: 145, z: 1, still: 0 }, dance: { cx: 200, cy: 145, z: 1, still: 0 }, vines: { cx: 200, cy: 150, z: 1.1, up: 0 }, vines2: { cx: 200, cy: 150, z: 1.1, up: 0 }, claim: { cx: 200, cy: 150, z: 1.1 },
  drum: { cx: 200, cy: 170, z: 1.3 }, gone: { cx: 200, cy: 145, z: 1.1, u: 0 }, field: { cx: 200, cy: 150, z: 1.2 }, build: { cx: 200, cy: 150, z: 1.05 }, part: { cx: 200, cy: 145, z: 1.2 }, stone: { cx: 200, cy: 150, z: 1.5 }, empty: { cx: 200, cy: 150, z: 1.5 },
};
export const BEATS = chain(START, [
  ['便雅悯支派只剩下六百个男人', 'rock', 7, { z: 0.92 }],
  ['开战以前', 'oath', 8, { up: 1, cx: 200, cy: 158, z: 1.4 }],
  ['他们来到伯特利', 'tentD', 7, { z: 0.92, cy: 142 }],
  ['今天以色列里少了一个支派', 'weep', 7, { cx: 180, cy: 176, z: 1.7 }],
  ['他们筑了一座坛', 'altar', 7, { fire: 1, cx: 200, cy: 162, z: 1.4 }],
  ['他们为便雅悯难过', 'thin', 8, { gone: 1, cx: 200, z: 1.2 }],
  ['可是誓已经起了', 'talk', 7, { t1: 1, cx: 128, cy: 176, z: 1.8 }],
  ['他们还起过另一个誓', 'talk', 7, { t1: 0, t2: 1, cx: 280, cy: 176, z: 1.8 }],
  ['一个支派一个支派地点数', 'count', 8, { cx: 300, cy: 156, z: 1.3 }],
  ['只有一座城，一个人也没有来过', 'far', 7, { cx: 250, cy: 138, z: 1.35 }],
  ['会众派了一万二千个勇士过河去', 'march', 8, { u: 1, z: 1.1, cx: 210 }],
  ['那座城没有来，那座城的人就这样死了', 'out', 8, { lit: 0, cx: 288, cy: 124, z: 1.8 }],
  ['她们被带到示罗的营里', 'shiloh', 8, { z: 0.95, cx: 196 }],
  ['会众又派人到旷野的大磐石去', 'peace', 7, { cx: 150, cy: 164, z: 1.5 }],
  ['他们下来了，回来了', 'back', 8, { u: 1, z: 1.4, cx: 206, cy: 176 }],
  ['但还是不够', 'rest', 7, { cx: 206, cy: 164, z: 1.4 }],
  ['长老们又坐到一起', 'talk2', 6, { z: 1.0, low: 1, cx: 200 }],
  ['自己的女儿不能给', 'talk2', 7, { t2: 1, low: 1, cx: 300, cy: 172, z: 1.9 }],
  ['有人开口了', 'talk2', 7, { t2: 0, t1: 1, low: 1, cx: 104, cy: 172, z: 1.9 }],
  ['过节的时候', 'feast', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['长老们吩咐便雅悯人', 'vines', 7, { cx: 190, cy: 160, z: 1.3 }],
  ['每个人抢一个做自己的妻子', 'vines', 7, { cx: 206, cy: 184, z: 2.1 }],
  ['她们的父亲和兄弟来告状', 'claim', 7, { cx: 190, cy: 160, z: 1.35 }],
  ['要不要问一问那些女子', 'talk3', 7, { low: 1, cx: 204, cy: 206, z: 2.3 }],
  ['节日到了', 'dance', 8, { cx: 200, cy: 158, z: 1.35 }],
  ['葡萄园里，有人站了起来', 'vines2', 7, { up: 1, cx: 200, cy: 150, z: 1.2 }],
  ['鼓声停了', 'drum', 7, { cx: 204, cy: 214, z: 2.3 }],
  ['便雅悯人按着自己的人数', 'gone', 8, { u: 1, z: 1.0 }],
  ['还留在葡萄园边上', 'field', 7, { cx: 216, cy: 176, z: 1.5 }],
  ['便雅悯人回到自己的地方', 'build', 8, { z: 1.2, cy: 158, cx: 206 }],
  ['以色列人也散了', 'part', 8, { z: 0.88, cy: 142 }],
  ['《士师记》到这里就完了', 'stone', 6, { cx: 200, cy: 184, z: 1.9 }],
  ['那时候，以色列没有王，各人', 'empty', 9, { cx: 200, cy: 140, z: 0.82 }],
]);

const sets = (K) => {
  const { g } = K, S = { g, ...bibleStage(K, beards(K, LOOKS)) }, { person, poly, limb, box, oval, glow, put, lens, cam, sky, bush, rock, tent, jar, staff, flat, ridge, soldier, tree, blaze } = S;
  const DAY = ['#9aa088', '#86906f'], DUSK = ['#5a4470', '#4a3862'], NIGHT = ['#262b58', '#20244c'], GREY = ['#8d8fa6', '#74778f'];
  /** 不拿矛的小人影 */
  const folk = (x, y, k, c, { arms = 0, bow = 0 } = {}) => { if (bow) { put(x, y, k, () => { poly([[-7, 0], [-6, -8], [-1, -12], [5, -10], [8, 0]], c); oval(4, -13, 3.2, 3.4, '#5a3a28'); }); return; } poly([[x - 4.4 * k, y], [x - 2.8 * k, y - 15 * k], [x + 2.8 * k, y - 15 * k], [x + 4.6 * k, y]], c); oval(x, y - 18 * k, 3 * k, 3.4 * k, '#5a3a28'); if (arms) limb([[x + 2 * k, y - 13 * k], [x + 6 * k, y - 25 * k]], c, 2 * k); };
  const crag = (now, down = 0) => {
    poly([[34, 232], [58, 188], [66, 146], [104, 132], [118, 108], [170, 100], [186, 76], [246, 82], [262, 98], [304, 106], [318, 150], [348, 168], [384, 232]], '#a67c5c'); poly([[246, 82], [262, 98], [304, 106], [318, 150], [348, 168], [384, 232], [282, 232], [292, 176], [262, 150]], '#8a644b'); poly([[118, 108], [170, 100], [164, 118], [128, 124]], '#bd9470'); poly([[186, 76], [246, 82], [240, 94], [192, 92]], '#bd9470');
    for (const [x, y, w] of [[118, 168, 40], [180, 140, 46], [290, 170, 30], [150, 204, 50]]) limb([[x, y], [x + w, y + 5]], 'rgba(80,48,40,.35)', 3); poly([[200, 232], [212, 190], [208, 160], [222, 178], [238, 232]], '#4a3238');
    for (let i = 0; i < 26; i++) { const x = 72 + i * 9.6, y = x < 106 ? 142 : x < 178 ? 112 : x < 252 ? 88 : x < 304 ? 110 : 156, k = 0.78; box(x - 2.6 * k, y - 13 * k, 5.2 * k, 13 * k, RED[i % 4], 2 * k); oval(x, y - 15.6 * k, 2.5 * k, 2.7 * k, '#5a3a28'); }
  };
  /** 山坡上的小城，城门脚下在 (x, y) */
  const city = (x, y, k, { c = ['#d3b78c', '#bf9f74', '#96774f'], lit = 0 } = {}) => put(x, y, k, () => { for (let n = 0; n < 11; n++) { const u = -100 + n * 19, h = 48 + RN[n + 3] * 46; box(u, -h, 23, h, n % 2 ? c[0] : c[1]); box(u - 1.5, -h - 3, 26, 4, c[2]); const on = cl(lit * 11 - ((n * 4) % 11)); if (on > 0.02) { box(u + 8, -h + 9, 6, 8, `rgba(255,214,140,${on})`, 1); glow(u + 11, -h + 13, 22, 0.6 * on); } } box(-122, -40, 252, 40, c[0]); for (let n = 0; n < 18; n++) box(-122 + n * 14.4, -46, 8, 7, c[0]); box(-20, -56, 48, 56, c[1]); box(-9, -34, 26, 34, c[2]); });
  const shrine = (x, y, k, dusk) => put(x, y, k, () => { for (const f of [-1, 1]) limb([[f * 60, -56], [f * 92, 4]], '#b98d5a', 1.4); box(-60, -56, 120, 58, dusk ? '#8a6a5c' : '#c79a62'); poly([[-70, -50], [-44, -76], [44, -76], [70, -50]], dusk ? '#5a3444' : '#8c4238'); for (let n = -3; n < 4; n++) box(n * 17 - 2, -52, 4, 54, dusk ? '#a8845c' : '#e0b060'); box(-15, -48, 30, 50, dusk ? '#f0b566' : '#7a4a5c'); if (dusk) glow(0, -24, 60, 0.5); });
  /** 手鼓，中心 (x, y)，半径 r，压扁 q */
  const tabret = (x, y, r, q = 1, rot = 0) => put(x, y, 1, () => { oval(0, 0, r, r * q, '#8a4a2c'); oval(0, -r * 0.08, r * 0.86, r * 0.86 * q, '#f0dcb0'); for (let n = 0; n < 5; n++) { const t = 0.3 + n * 0.62; oval(Math.cos(t) * r * 0.95, Math.sin(t) * r * 0.95 * q, r * 0.1, r * 0.1, '#e0b060'); } }, rot);
  /** 一排葡萄架：(x, y) 是桩子脚下 */
  const vine = (x, y, k, now, c = ['#5f8a4a', '#4a7340', '#6b3f6f'], w = '#7a5236') => put(x, y, k, () => { limb([[0, 0], [0, -46]], w, 4); limb([[-34, -40], [34, -42]], w, 2.6); for (let n = 0; n < 7; n++) { const u = -33 + n * 11, h = -38 + RN[n + 9] * 14 + Math.sin(now * 0.9 + n + x) * 0.8; oval(u, h, 11, 8.6, n % 2 ? c[0] : c[1]); } for (const [u, h] of [[-22, -22], [4, -18], [24, -23]]) for (const [a, b] of [[-3, 0], [3, 0], [0, 4], [-2, 7], [2, 7], [0, 11]]) oval(u + a, h + b * 0.8, 2.7, 2.7, c[2]); });
  /** 跳舞：围成一圈，still 1 停下来看 */
  const ring = (x, y, k, now, still = 0) => { const D = ['d1', 'd2', 'd3', 'd4', 'd2', 'd1', 'd4']; D.map((w, i) => { const t = (i / 7) * TAU + now * 0.35 * (1 - still); return [w, x + Math.cos(t) * 118 * k, y + Math.sin(t) * 17 * k, Math.sin(t) > 0 ? 1 : -1, i, Math.sin(t)]; }).sort((a, b) => a[5] - b[5]).forEach(([w, X, Y, f, i]) => { const b = Math.sin(now * 5 + i); person(w, X, Y - Math.abs(b) * 4, { k: k * 0.86, face: f, step: now * 5 + i, lean: 0.06 * b, h1: [22 + b * 3, -88 + b * 4], h2: [-14 - b * 3, -84 - b * 4] }); if (i % 3 === 0) tabret(X + f * (22 + b * 3) * k * 0.86, Y - Math.abs(b) * 4 + (-92 + b * 4) * k * 0.86, 10 * k, 1); }); };
  const elders = (kind) => ({ now, p }) => {
    const v = cam(p, now); sky(p.low > 0.5 ? 'dusk' : 'day', v, now, { hills: p.low > 0.5 ? DUSK : DAY, sun: p.low > 0.5 ? null : [320, 24, 12] }); const e = p.low > 0.5;
    lens(v, 0.8, () => { flat(214, e ? '#5c4866' : '#a89c6c'); for (let n = 0; n < 9; n++) tent(-260 + n * 104, 216, 0.44, e ? 0.6 : 0, e ? '#4a3a4e' : '#6a5048', e ? '#33283c' : '#503a38'); });
    lens(v, 1, () => {
      flat(228, e ? '#4d3d58' : '#b8a468'); tree(380, 236, 1.5, e ? '#3f4a58' : '#6f8a5a', e ? '#343e4c' : '#587348');
      const q = Math.sin(now * 2.2) * 3, talk = (a) => (a > 0.02 ? [lerp(17, 34, a), lerp(-22, -48, a) + q * a] : undefined), sit = (w, x, y, f, a, i) => person(w, x, y, { face: f, sit: 1, seat: 11, legs: 'cross', nod: 0.08 + 0.03 * Math.sin(now * 1.1 + i) + (a ? -0.08 * a : 0), lean: 0.1 * a, h1: talk(a), breath: Math.sin(now * 1.3 + i) * 0.5 });
      sit('elder', 58, 246, 1, 0, 0); sit('old1', 112, 252, 1, p.t1, 1); sit('isr2', 160, 244, 1, 0, 2); sit('old2', 300, 252, -1, p.t2, 3); sit('man2', 248, 244, -1, 0, 4); sit('elder', 350, 246, -1, 0, 5);
      for (const u of [-9, 0, 9]) limb([[206 + u - 9, 262], [206 + u + 8, 257]], '#5d3d2c', 4); blaze(206, 259, 26, e ? 30 : 16, now);
    });
    if (e) veil(S, 0.08);
  };
  const jabesh = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { hills: NIGHT, sun: [80, 16, 10] });
    lens(v, 0.8, () => { poly([[-1500, 1100], [-1500, 212], [150, 206], [260, 178], [420, 176], [560, 200], [1900, 206], [1900, 1100]], '#2b2c50'); city(330, 182, 0.72, { c: ['#4a4766', '#3f3b5c', '#292644'], lit: p.lit }); });
    lens(v, 1, () => { flat(222, '#2c2947'); poly([[-1600, 232], [-200, 228], [200, 234], [600, 226], [1900, 232], [1900, 258], [600, 252], [200, 260], [-200, 254], [-1600, 258]], '#3a5a86'); for (let n = 0; n < 16; n++) { const x = -420 + n * 62 + Math.sin(now * 0.6 + n) * 8, y = 236 + (n % 3) * 6; limb([[x, y], [x + 22, y]], 'rgba(190,214,240,.3)', 1.6); }
      if (p.u < 0.99 || p.lit > 0.98) if (p.u > 0.01) for (let i = 0; i < 60; i++) { const x = lerp(-420, -110, p.u) + (i % 20) * 19 + RN[i] * 8, r = Math.floor(i / 20); soldier(x, 246 + r * 13 - Math.abs(Math.sin(now * 4 + i)) * 1.6, 0.9 + r * 0.16, ['#23284a', '#2a3054', '#1f2342'][i % 3], '#1a1c38'); } bush(30, 274, 1.3, '#23274a'); rock(350, 276, 1.3, '#3a3860', '#2c2a4c'); });
    veil(S, 0.1 + 0.16 * (1 - p.lit));
  };
  const roads = (c) => { const E = [[-420, 330], [-120, 360], [200, 400], [520, 360], [820, 330]]; for (const a of E) poly([[196, 212], [206, 212], [a[0] + 34, a[1]], [a[0] - 34, a[1]]], c); return E; };
  const meeting = (night) => (v, now) => { sky(night ? 'dusk' : 'day', v, now, { hills: night ? DUSK : DAY, sun: night ? [96, 96, 14] : [90, 26, 13] }); };
  const boulder = (x, y, k, e) => put(x, y, k, () => { poly([[-34, 0], [-26, -20], [24, -22], [36, 0]], e ? '#7a6474' : '#a08c74'); poly([[8, 0], [12, -21], [24, -22], [36, 0]], e ? '#64505f' : '#86735e'); });
  const dancing = ({ now, p }) => {
    const v = cam(p, now); sky('noon', v, now, { sun: [80, 26, 13], hills: DAY }); lens(v, 0.7, () => { ridge(206, 14, '#a3b070', 0.012, 2); shrine(318, 200, 0.5, 0); for (let n = 0; n < 8; n++) tent(130 + n * 20 - 200, 206, 0.24, 0, '#6a5048', '#503a38'); });
    lens(v, 1, () => { flat(216, '#b4b468'); for (let n = -4; n < 10; n++) vine(n * 66 - 20, 224, 0.62, now); poly([[-1600, 226], [1900, 226], [1900, 1100], [-1600, 1100]], '#c2bd74'); ring(200, 246, 0.94, now); for (let n = 0; n < 12; n++) { const x = -300 + n * 90 + RN[n] * 40; oval(x, 274 + (n % 3) * 5, 2.6, 2.2, n % 2 ? '#e07a5f' : '#f3e6a0'); } });
  };
  /** 葡萄架后面的人影；远处在跳舞 */
  const hidden = (late) => ({ now, p }) => {
    const v = cam(p, now); sky(late ? 'dusk' : 'day', v, now, { hills: late ? ['#7a5a78', '#66496a'] : DAY });
    lens(v, 0.7, () => { flat(210, late ? '#8a6a62' : '#b4b468'); if (late) for (let i = 0; i < 9; i++) { const t = (i / 9) * TAU + now * 0.4; folk(200 + Math.cos(t) * 62, 212 + Math.sin(t) * 9, 1.05, ['#d9824a', '#c9566a', '#e0b44c', '#5a9a94'][i % 4], { arms: 1 }); } });
    lens(v, 1, () => { flat(230, late ? '#5f4a50' : '#a3a45e'); const C = late ? ['#3f5a48', '#34493e', '#4a2c50'] : undefined;
      const M = [[34, 0.1], [98, 0], [168, 0.3], [236, 0.15], [306, 0.4]]; M.forEach(([x, d], i) => { const u = cl(p.up * 1.6 - d); if (late) person('dark', x, 246, { k: 0.94, face: 1, sit: 1 - u, seat: 10, lean: lerp(0.4, 0.04, u), nod: -0.08, h1: [16, lerp(-22, -44, u)] }); else if (i < 3) person(i % 2 ? 'ben2' : 'ben', x + 4, 246, { k: 0.94, sit: 1, seat: 10, lean: 0.36, nod: -0.2, h1: [22, -20], breath: Math.sin(now * 1.4 + i) * 0.5 }); });
      if (!late) { person('old1', 262, 248, { face: -1, k: 0.96, h1: [32, -58 + Math.sin(now * 2) * 3] }); person('old2', 312, 250, { face: -1, k: 0.96, h1: [12, -44] }); }
      for (let n = -6; n < 13; n++) { if (!late && n > 2 && n < 6) continue; vine(n * 68 + 4, 262 + (n % 2 ? 4 : 0), late ? 1.15 : 1.05, now, C, late ? '#4a3438' : undefined); } });
    if (late) veil(S, 0.1);
  };
  return {
    rock({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [90, 56, 12], hills: ['#a88a86', '#957872'] }); lens(v, 1, () => { flat(230, '#c4a27a'); crag(now); person('ben', 158, 246, { k: 0.6, face: -1, nod: 0.2 }); person('ben2', 288, 248, { k: 0.6, nod: 0.2, sit: 1, seat: 10 }); rock(30, 256, 1.2); rock(410, 254, 1.4); }); },
    /** 米斯巴那天，大家举手起誓 */
    oath({ now, p }) {
      const v = cam(p, now); meeting(0)(v, now); lens(v, 0.8, () => { flat(212, '#ab9c68'); for (let i = 0; i < 70; i++) folk(-240 + (i % 35) * 26 + RN[i] * 10, 216 + Math.floor(i / 35) * 9, 0.9, BLUE[i % 6], { arms: p.up > 0.4 + RN[i] * 0.4 }); });
      lens(v, 1, () => { flat(230, '#b8a468'); boulder(330, 238, 1.1); [['isr2', 24, 250], ['elder', 78, 256], ['isr', 132, 250], ['man2', 188, 258], ['isr2', 244, 250]].forEach(([w, x, y], i) => { const u = cl(p.up * 1.7 - i * 0.14); person(w, x, y, { h1: [lerp(8, 20, u), lerp(-40, -98, u)], nod: -0.06 }); }); });
    },
    tentD({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: DUSK }); lens(v, 1, () => { ridge(222, 9, '#5c4866', 0.01, 1.4); flat(232, '#4d3d58'); shrine(200, 222, 1, 1); for (let r = 0; r < 3; r++) for (let i = 0; i < 20; i++) { const j = r * 20 + i, q = 0.9 + r * 0.32, X = 200 + (i - 9.5) * 22 * q + (RN[j] - 0.5) * 9; if (Math.abs(X - 200) > 16) folk(X, 250 + r * 15, q, BLUE[(j * 5) % 6], { bow: 1 }); } }); veil(S, 0.12); },
    weep({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: DUSK }); lens(v, 1, () => { flat(228, '#4d3d58'); [['isr', 40, 248, 1], ['old2', 100, 256, 1], ['isr2', 160, 248, 1], ['old1', 222, 256, 1], ['man', 340, 250, -1]].forEach(([w, x, y, f], i) => person(w, x, y, { face: f, sit: 1, seat: 12, lean: 0.3, nod: 0.5 + 0.05 * Math.sin(now * 1.5 + i), h1: [21, -44], h2: [18, -42], breath: Math.sin(now * 2 + i) * 0.8 })); oval(284, 250, 26, 6, '#3f314a'); oval(284, 247, 23, 4.6, '#7a4a3c'); }); veil(S, 0.14); },
    altar({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [310, 60, 13], hills: ['#a08aa0', '#8a7a8c'] }); lens(v, 1, () => { flat(228, '#b09c6e'); for (let i = 0; i < 14; i++) folk(-60 + i * 40 + RN[i] * 12, 230, 0.9, BLUE[i % 6]); S.altar(206, 246, 1.5, now, 26 * p.fire); person('isr', 122, 250, { h1: [24, -48], h2: [20, -44], nod: 0.1 }); person('old1', 70, 254, { nod: 0.2 }); person('isr2', 296, 252, { face: -1, h1: [22, -46], h2: [18, -42], nod: 0.1 }); person('old2', 346, 254, { face: -1, nod: 0.2 }); rock(166, 262, 0.7); }); },
    /** 十二个支派站成一圈，一处慢慢空了 */
    thin({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: null, hills: DAY }); veil(S, 0.1, '90,90,120'); lens(v, 1, () => { flat(196, '#b8a468'); for (let t = 0; t < 12; t++) { const a = (t / 12) * TAU + 0.26 - Math.PI / 2, x = 200 + Math.cos(a) * 158, y = 232 + Math.sin(a) * 30, k = 0.86 + Math.sin(a) * 0.24, ben = t === 5; for (let i = 0; i < 9; i++) { if (ben && i > 0 && p.gone * 9.5 > 9 - i) continue; folk(x + ((i % 3) - 1) * 12 * k + (Math.floor(i / 3) % 2) * 4, y + (Math.floor(i / 3) - 1) * 8 * k, k, ben ? RED[i % 4] : BLUE[(t + i) % 6]); } } }); },
    talk: elders(0), talk2: elders(1), talk3: elders(2),
    count({ now, p }) { const v = cam(p, now); sky('day', v, now, { hills: DAY }); lens(v, 1, () => { flat(214, '#b8a468'); for (let t = -5; t < 9; t++) { const x = t * 92 - 10, gap = t === 3; limb([[x, 232], [x, 162]], '#8a5a34', 3); poly([[x, 164], [x + 26, 168 + Math.sin(now * 2 + t) * 2], [x, 182]], gap ? '#8f8a80' : ['#b8433a', '#3f6f8f', '#d9a24a', '#6f8a5a'][(t + 8) % 4]); if (!gap) for (let i = 0; i < 10; i++) folk(x - 28 + (i % 5) * 14, 238 + Math.floor(i / 5) * 12, 1, BLUE[(t + 7 + i) % 6]); else { for (let i = 0; i < 6; i++) limb([[x - 26 + i * 11, 246 + (i % 2) * 5], [x - 20 + i * 11, 246 + (i % 2) * 5]], '#9c8a54', 2); } } person('old2', 222, 262, { h1: [32, -60], k: 0.9 }); person('isr2', 186, 266, { k: 0.9 }); }); },
    far: jabesh, march: jabesh, out: jabesh,
    /** 示罗的营：远远的一群人 */
    shiloh({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { hills: GREY }); veil(S, 0.16, '80,80,110'); lens(v, 1, () => { ridge(214, 12, '#978f7a', 0.012, 2); flat(224, '#a3987a'); shrine(330, 222, 0.8, 0); for (let n = 0; n < 9; n++) tent(-250 + n * 58, 226 - (n % 2) * 4, 0.46, 0, '#6a5048', '#503a38'); for (let r = 0; r < 3; r++) for (let i = 0; i < 16; i++) { const j = r * 16 + i; folk(70 + i * 12 + RN[j] * 6, 246 + r * 8, 0.86, GIRLS[(j * 3) % 4]); } for (const x of [36, 288]) for (let i = 0; i < 3; i++) soldier(x + i * 9, 252 + i * 5, 1.05, '#4f6f8f', '#5a3a28'); }); },
    peace({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: ['#c9a88c', '#b89478'] }); lens(v, 0.9, () => { flat(228, '#cfae80'); put(110, 0, 1, () => crag(now)); }); lens(v, 1, () => { flat(236, '#c9a878'); person('isr', 96, 250, { h1: [32, -60], h2: [28, -44], lean: 0.05 }); person('isr2', 46, 252, { h1: [14, -44] }); person('ben', 206, 248, { face: -1, h1: [12, -44], nod: 0.06 }); person('ben2', 250, 252, { face: -1, k: 0.98 }); }); },
    /** 六百人从旷野回来；另一边，四百个人站着等 */
    back({ now, p }) { const v = cam(p, now), u = p.u; sky('dusk', v, now, { hills: ['#8a6a78', '#74586a'] }); lens(v, 1, () => { ridge(214, 10, '#8a7268', 0.012, 1); flat(224, '#8f7664'); for (let i = 0; i < 54; i++) folk(lerp(620, 250, u) + (i % 18) * 13 + RN[i] * 6, 238 + Math.floor(i / 18) * 10, 1, RED[i % 4]); for (let i = 0; i < 36; i++) folk(12 + (i % 12) * 12.4 + RN[i] * 5, 238 + Math.floor(i / 12) * 10, 0.94, GIRLS[(i * 3) % 4]); }); veil(S, 0.08); },
    /** 还剩两百个 */
    rest({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: ['#8a6a78', '#74586a'] }); lens(v, 0.8, () => { flat(214, '#8a7268'); for (let i = 0; i < 30; i++) folk(-120 + i * 20 + RN[i] * 9, 218 + (i % 2) * 6, 0.9, RED[i % 4]); }); lens(v, 1, () => { flat(230, '#8f7664'); [['ben2', 70, 1], ['ben', 134, -1], ['ben2', 206, 1], ['ben', 274, -1], ['ben2', 340, -1]].forEach(([w, x, f], i) => person(w, x, 248 + (i % 2) * 7, { face: f, nod: 0.18 + 0.03 * Math.sin(now + i), sit: i === 1 ? 1 : 0, seat: 11 })); }); veil(S, 0.1); },
    feast: dancing, dance: dancing, vines: hidden(0), vines2: hidden(1),
    /** 父亲们会来告状 */
    claim({ now, p }) { const v = cam(p, now); sky('noon', v, now, { hills: DAY }); lens(v, 1, () => { flat(228, '#bfab70'); tent(400, 232, 1.5, 0, '#6a5048', '#503a38'); const q = Math.sin(now * 3) * 4; person('man', 86, 250, { h1: [30, -72 + q], h2: [24, -50], lean: 0.12 }); person('man2', 34, 254, { h1: [26, -62 - q], lean: 0.1 }); person('servant', 136, 256, { h1: [28, -56 - q], lean: 0.1 }); person('old2', 252, 250, { face: -1, h1: [28, -52], h2: [24, -44] }); person('old1', 306, 254, { face: -1, h1: [12, -46] }); }); },
    /** 手鼓掉在草地上 */
    drum({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: null }); lens(v, 0.8, () => { flat(206, '#8a7a5a'); for (let n = -5; n < 12; n++) vine(n * 60, 216, 0.6, now, ['#4a6a4a', '#3d5a42', '#54345a'], '#5a4038'); }); lens(v, 1, () => { flat(218, '#8f8a58'); for (let n = 0; n < 60; n++) { const x = -300 + RN[n] * 1000, y = 228 + RN[n + 70] * 60; limb([[x, y], [x + Math.sin(now * 1.2 + n) * 1.5, y - 7]], '#757a48', 1.8); } oval(206, 249, 34, 8, 'rgba(50,40,30,.3)'); tabret(204, 240, 30, 0.42, -0.08); for (const [x, y, c] of [[150, 252, '#e07a5f'], [262, 246, '#f3e6a0'], [246, 262, '#e07a5f']]) { oval(x, y, 4, 2.8, c); oval(x + 5, y + 2, 3.4, 2.4, c); } }); veil(S, 0.12); },
    /** 远远的一队人往南走 */
    gone({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [330, 120, 15], hills: DUSK }); lens(v, 1, () => { ridge(218, 20, '#5c4866', 0.012, 1.2); flat(232, '#4d3d58'); poly([[-1600, 236], [1900, 230], [1900, 246], [-1600, 254]], '#6e5a70'); for (let i = 0; i < 26; i++) { const x = lerp(-120, 60, p.u) + i * 13 + RN[i] * 4, y = 243 - Math.abs(Math.sin(now * 3 + i)) * 1; folk(x, y, 0.8, '#2c2440'); } for (const [x, k] of [[30, 1.3], [380, 1.5]]) bush(x, 272, k, '#3f3850'); }); veil(S, 0.1); },
    /** 跳舞的地方空了 */
    field({ now, p }) { const v = cam(p, now); sky('night', v, now, { sun: [110, 24, 11], hills: NIGHT }); lens(v, 0.7, () => { ridge(206, 14, '#2f3558', 0.012, 2); shrine(318, 200, 0.5, 1); }); lens(v, 1, () => { flat(216, '#34385a'); for (let n = -8; n < 14; n++) vine(n * 66 - 20, 224, 0.62, now, ['#2f4a50', '#283f48', '#3c2c52'], '#3a2f48'); poly([[-1600, 226], [1900, 226], [1900, 1100], [-1600, 1100]], '#3a3f60'); for (let n = 0; n < 40; n++) { const x = 70 + RN[n] * 260, y = 238 + RN[n + 50] * 30; oval(x, y, 5, 1.9, 'rgba(18,20,46,.4)', RN[n + 90] - 0.5); oval(x + 8, y + 3, 5, 1.9, 'rgba(18,20,46,.4)', RN[n + 90] - 0.5); } tabret(236, 256, 11, 0.42, -0.08); }); },
    /** 在烧黑的墙基上重新砌 */
    build({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [320, 24, 12], hills: DAY }); lens(v, 0.7, () => { flat(208, '#b0a06c'); for (const [x, h] of [[40, 40], [110, 58], [300, 50], [370, 34]]) { box(x, 212 - h, 52, h, '#cdb084'); box(x - 3, 208 - h, 58, 6, '#a5865c'); } }); lens(v, 1, () => { flat(228, '#c2ab6c'); for (let r = 0; r < 5; r++) for (let n = 0; n < 7 - (r > 2 ? r - 1 : 0); n++) box(132 + n * 27 + (r % 2) * 9, 218 - r * 17, 26, 16, r < 2 ? (n % 2 ? '#5a4844' : '#66524c') : n % 2 ? '#d8bd92' : '#c9ab7e', 2); const q = (Math.sin(now * 1.6) + 1) / 2; person('ben', 296, 248, { face: -1, lean: 0.14, h1: [36, lerp(-46, -66, q)], h2: [32, lerp(-42, -62, q)] }); box(247, 248 - lerp(46, 66, q) - 15, 24, 14, '#d8bd92', 2); person('ben2', 74, 252, { lean: 0.32, h1: [28, -34], h2: [24, -32] }); box(96, 212, 24, 14, '#c9ab7e', 2); for (const [x, y] of [[20, 258], [44, 262], [30, 246], [350, 260]]) box(x, y - 14, 24, 14, '#cdb084', 2); }); },
    /** 从一个地方分头走开 */
    part({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [96, 96, 14], hills: DUSK }); lens(v, 0.8, () => { ridge(206, 16, '#6e566a', 0.012, 2); }); lens(v, 1, () => { flat(216, '#7a6260'); const E = roads('#9c8074'); boulder(201, 216, 0.4, 1); for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) { const u = un(n / 9 + now * 0.014 + r * 0.03), k = 0.4 + u * 1.5; if (u < 0.05) continue; folk(lerp(201, E[r][0], u) + (n % 2 ? 5 : -5) * k, lerp(214, E[r][1], u), k, BLUE[(n * 3 + r) % 6]); } }); veil(S, 0.06); },
    /** 米斯巴那块石头，上面没有人 */
    stone({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: DUSK }); lens(v, 1, () => { flat(222, '#6e5862'); boulder(200, 244, 2, 1); for (let n = 0; n < 34; n++) { const x = -200 + RN[n] * 800, y = 250 + RN[n + 40] * 34; oval(x, y, 5, 2, 'rgba(48,32,52,.35)'); oval(x + 9, y + 3, 5, 2, 'rgba(48,32,52,.35)'); } }); veil(S, 0.1); },
    empty({ now, p }) { const v = cam(p, now); sky('night', v, now, { hills: NIGHT }); lens(v, 0.8, () => { ridge(206, 16, '#2b2e56', 0.012, 2); [[20, 200], [92, 196], [150, 202], [262, 200], [330, 196], [396, 203], [-60, 200], [470, 198], [-150, 202], [560, 200]].forEach(([x, y], i) => { box(x - 4, y - 6, 8, 6, '#3f3b5c'); box(x - 1.5, y - 4, 3, 3, '#ffd488'); glow(x, y - 3, 13, 0.6 + 0.1 * Math.sin(now * 2 + i)); }); }); lens(v, 1, () => { flat(216, '#2c2c4e'); roads('#3f3e64'); boulder(201, 224, 0.8, 1); }); veil(S, 0.06); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
