// 《启示录》第 8 章，「讲成故事」的写法：最后一个印揭开，天上静了约半小时，约翰头一次没有东西可写；祷告和香一起升上去，火倒下来；四支号，从地上一个打水的女人眼里看。
// 使者、羔羊只画光。灾难只画天色、烧过的坡、苦了的泉水，不画死伤。布景在 patmos-stage.js，草坡、泉、海边写在这里。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const FOLKS = {
  ...PATMOS_FOLK,
  carrier: { ...FOLK.woman2, top: '#c97a4a', cloth: '#c97a4a', shade: '#a05c34', sash: '#f0dcae', wrap: '#f0cfa6', band: '#c97a4a' },
  girl: { ...FOLK.child, hair: '#2a1a18', top: '#e8c45a', cloth: '#e8c45a', shade: '#c49e3e', sash: '#a8543a', gown: 1 },
  mother: { ...FOLK.woman, top: '#6f7fa8', cloth: '#6f7fa8', shade: '#546288', wrap: '#c5cfe4', band: '#6f7fa8' },
};
const START = {
  seal: { cx: 200, cy: 130, z: 1, open: 0 },
  hall: { cx: 200, cy: 150, z: 1, hush: 0 },
  six: { cx: 200, cy: 150, z: 1, run: 0 },
  hush: { cx: 90, cy: 180, z: 1.7, hush: 0 },
  blot: { cx: 150, cy: 100, z: 1.4, blot: 0 },
  row: { cx: 200, cy: 170, z: 0.9, lift: 0, done: 0 },
  altar: { cx: 200, cy: 160, z: 1, come: 0, smoke: 0, fire: 0 },
  nights: { cx: 90, cy: 170, z: 1.3 },
  rise: { cx: 200, cy: 190, z: 1.3, a: 0 },
  arrive: { cx: 200, cy: 160, z: 1.1, a: 0 },
  pour: { cx: 200, cy: 110, z: 1.1, tip: 0, fall: 0 },
  storm: { cx: 200, cy: 150, z: 1, a: 0 },
  slope: { cx: 160, cy: 170, z: 0.9, x: 40, hail: 0, down: 0, burn: 0 },
  nile: { cx: 200, cy: 150, z: 1, red: 0, dark: 0 },
  sea: { cx: 200, cy: 130, z: 0.85, fall: 0, red: 0 },
  like: { cx: 90, cy: 200, z: 1.7, up: 0 },
  shore: { cx: 200, cy: 170, z: 0.9, red: 1 },
  tally: { cx: 120, cy: 120, z: 1.3, lines: 0.2, hand: 1 },
  night: { cx: 200, cy: 130, z: 0.9, fall: 0 },
  spring: { cx: 200, cy: 170, z: 1, drink: 0, spit: 0, taste: 0 },
  plant: { cx: 200, cy: 160, z: 1, star: 0 },
  jars: { cx: 200, cy: 180, z: 1 },
  path: { cx: 120, cy: 170, z: 1, x: 60, dark: 0, sit: 0, horn: 0 },
  lights: { cx: 200, cy: 130, z: 0.9, dim: 0 },
  dark: { cx: 200, cy: 190, z: 1.4, x: 186, dark: 1, sit: 0, horn: 0 },
  row2: { cx: 80, cy: 170, z: 1.1, lift: 0, done: 4 },
  eagle: { cx: 200, cy: 120, z: 0.8, x: 420, call: 0 },
  end: { cx: 200, cy: 180, z: 1.5, x: 186, dark: 0.75, sit: 1, horn: 0 },
};
export const BEATS = chain(START, [
  ['羔羊揭开了最后一个印', 'seal', 7, { cx: 190, cy: 132, z: 1.35, open: 1 }],
  ['天上静了约有半小时', 'hall', 8, { cx: 200, cy: 150, z: 0.78, hush: 1 }],
  ['前面六个印', 'six', 8, { cx: 200, cy: 150, z: 0.85, run: 1 }],
  ['四个活物从他上来的时候起', 'hush', 8, { cx: 150, cy: 200, z: 2.4, hush: 1 }],
  ['墨在笔尖聚成一滴', 'blot', 8, { cx: 90, cy: 72, z: 2.6, blot: 1 }],
  ['七位天使站在上帝面前', 'row', 7, { cx: 200, cy: 170, z: 1.15 }],
  ['另有一位天使拿着金香炉', 'altar', 8, { cx: 180, cy: 164, z: 1.25, come: 1, smoke: 0.4 }],
  ['约翰想起对岸的人', 'nights', 10, { cx: 330, cy: 170, z: 1.35 }],
  ['那香的烟和圣徒的祷告', 'rise', 9, { cx: 200, cy: 20, z: 1.1, a: 1 }],
  ['他们的话到了这里', 'arrive', 8, { cx: 200, cy: 130, z: 1.5, a: 1 }],
  ['烟升完了', 'pour', 7, { cx: 200, cy: 160, z: 0.95, tip: 1, fall: 1 }],
  ['于是有雷鸣', 'storm', 7, { cx: 200, cy: 140, z: 0.85, a: 1 }],
  ['七位天使把号角举到嘴边', 'row', 7, { cx: 60, cy: 150, z: 1.7, lift: 1 }],
  ['约翰往下看，看见一片草坡', 'slope', 7, { cx: 180, cy: 190, z: 1.4, x: 170 }],
  ['天上落下来的是', 'slope', 7, { cx: 250, cy: 200, z: 1.7, x: 256, hail: 1, down: 1 }],
  ['等她们能站起来', 'slope', 8, { cx: 200, cy: 160, z: 0.8, x: 256, hail: 0, down: 0, burn: 1 }],
  ['很久以前，埃及的法老', 'nile', 8, { cx: 200, cy: 150, z: 0.85, red: 1, dark: 0.7 }],
  ['第二位吹号。这一次是海', 'sea', 8, { cx: 200, cy: 150, z: 1.05, fall: 1, red: 0.3 }],
  ['约翰只能写「像」', 'like', 7, { cx: 110, cy: 226, z: 2.4, up: 1 }],
  ['剩下的船在天黑以前靠了岸', 'shore', 8, { cx: 200, cy: 186, z: 1.25 }],
  ['三分之一，又是三分之一', 'tally', 7, { cx: 120, cy: 96, z: 1.7, lines: 0.34 }],
  ['第三位吹号的时候是夜里', 'night', 9, { cx: 200, cy: 140, z: 1.1, fall: 1 }],
  ['第二天早上，她照旧去打水', 'spring', 7, { cx: 190, cy: 176, z: 1.15 }],
  ['小女儿渴坏了', 'spring', 8, { cx: 216, cy: 210, z: 1.9, drink: 1 }],
  ['女人用指头蘸了一点', 'spring', 7, { cx: 180, cy: 190, z: 2, drink: 0, spit: 1, taste: 1 }],
  ['这颗星的名字叫苦艾', 'plant', 8, { cx: 200, cy: 150, z: 1.25, star: 1 }],
  ['有人渴得受不了', 'jars', 8, { cx: 210, cy: 196, z: 1.4 }],
  ['可是变苦的是三分之一', 'path', 9, { cx: 170, cy: 180, z: 1.15, x: 190 }],
  ['第四位吹了号', 'lights', 9, { cx: 200, cy: 130, z: 1.05, dim: 1 }],
  ['女人看不见脚下的路', 'dark', 7, { cx: 196, cy: 206, z: 2, sit: 1 }],
  ['四支号吹过了', 'row2', 7, { cx: 300, cy: 170, z: 1.25 }],
  ['这时候有翅膀从他头上过去', 'eagle', 8, { cx: 200, cy: 120, z: 1, x: 200 }],
  ['有祸了！有祸了！', 'eagle', 7, { cx: 200, cy: 100, z: 1.6, x: 200, call: 1 }],
  ['光回来了一点', 'end', 10, { cx: 250, cy: 150, z: 0.85, x: 262, dark: 0.3, sit: 0, horn: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S;
  const m1 = (x) => ((x % 1) + 1) % 1, john = (x, y, o) => person('johnold', x, y, { rim: 0.3, rimC: '255,244,214', ...o });
  /** 天上的底色、玻璃海和海面的反光（离宝座远的地方用） */
  const back = (v, now) => { wash(['#141a4c', '#40408a', '#9a7fb8', '#e6bcc0']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.3, () => { for (let n = 0; n < 14; n++) oval(-520 + n * 110, 180 + (n % 3) * 14, 110, 26, ['rgba(214,196,232,.5)', 'rgba(236,208,222,.45)', 'rgba(170,158,214,.5)'][n % 3]); }); };
  const floor = (y) => { const q = g.createLinearGradient(0, y, 0, y + 220); q.addColorStop(0, '#cfe6ec'); q.addColorStop(0.25, '#8fc0d2'); q.addColorStop(1, '#3f6fa0'); box(-1600, y, 3600, 1300, q); };
  const shine = (now, y0 = 250) => { for (let n = 0; n < 12; n++) { const x = -300 + RN[n + 4] * 1000; limb([[x, y0 + n * 9], [x + 50 + RN[n] * 90, y0 + n * 9]], 'rgba(255,255,255,.28)', 1.4); } };
  /** 坐在玻璃海上写字的约翰：书卷摊在膝上。pen 0 停着 1 在写 */
  const writer = (x, y, now, { pen = 1, up = 0, nod = 0.24, k = 1, face = 1 } = {}) => { john(x, y, { k, face, sit: 1, seat: 12, legs: 'cross', lean: lerp(0.16, 0, up), nod: lerp(nod, -0.1, up), h1: [30 + Math.sin(now * 6) * 2.4 * pen, -27 - up * 3 + Math.cos(now * 8) * pen], h2: [22, -20] }); put(x, y, k, () => { A.scroll(31, -15, 0.95, 0.9, 0.06); const hx = 30 + Math.sin(now * 6) * 2.4 * pen, hy = -27 - up * 3 + Math.cos(now * 8) * pen; limb([[hx - 1, hy + 8], [hx + 7, hy - 9]], '#e8c07a', 2.2); }, 0, face); };
  const mix = R.mix;
  /** 一支长号角，吹口在 (x, y)，往右伸 */
  const horn = (x, y, k, rot, a = 1) => fade(a, () => put(x, y, k, () => { poly([[0, -1.8], [44, -3], [58, -11], [60, 0], [58, 11], [44, 3], [0, 1.8]], '#e6bd62'); poly([[0, -1.8], [44, -3], [58, -11], [59, -6], [44, -1.4], [0, -0.6]], '#fbe9b8'); limb([[12, -3], [12, 3]], '#b98a3a', 2.6); limb([[40, -4], [40, 4]], '#b98a3a', 2.6); }, rot));
  const angels = (now, lift, done) => { for (let n = 0; n < 7; n++) { const x = -10 + n * 70, y = 250 + (n % 2) * 6, u = lift > 1 ? 1 : lift, l = n < done ? 0 : u; X.angel(x, y, now + n, { h: 104, a: n < done ? 0.3 : 1 }); horn(lerp(x + 15, x + 7, l), lerp(y - 26, y - 86, l), 0.95, lerp(-Math.PI / 2, -0.5, l) + Math.sin(now + n) * 0.01, n < done ? 0.5 : 1); } };
  const censer = (x, y, k, now, fire, rot = 0) => put(x, y, k, () => { glow(0, 0, 40, 0.6, '255,200,120'); for (const s of [-1, 1]) limb([[s * 13, -4], [s * 5, -30], [0, -40]], '#b98a3a', 1.6); limb([[0, -4], [0, -40]], '#b98a3a', 1.4); R.curve([[-16, -4], [-15, 14, 0, 14], [15, 14, 16, -4]], '#e6bd62'); limb([[-16, -4], [16, -4]], '#fbe9b8', 3.4); poly([[-7, 16], [7, 16], [4, 11], [-4, 11]], '#b98a3a'); if (fire > 0.02) S.blaze(0, -4, 24, 26 * fire, now); else for (let n = 0; n < 5; n++) oval(-9 + n * 4.5, -5, 3, 2.4, n % 2 ? '#f0a24a' : '#a8543a'); }, rot);
  const fume = (x, y, h, now, a, c = '244,238,246', n = 13, w = 1) => { for (let i = 0; i < n; i++) { const u = m1(now * 0.07 + i / n); glow(x + Math.sin(now * 0.6 + i * 0.7 + u * 7) * (4 + u * 26) * w, y - u * h, (12 + u * 34) * w, 0.5 * a * Math.sin(Math.PI * Math.min(1, u * 1.1)), c); } };
  const hail = (now, a, n = 60) => { for (let i = 0; i < n; i++) { const u = m1(now * 1.1 + RN[i]), x = -260 + RN[i + 90] * 920 - u * 60, y = -120 + u * 400; if (i % 3) { oval(x, y, 2.6, 2.6, `rgba(236,244,255,${a})`); limb([[x + 3, y - 16], [x + 1, y - 5]], `rgba(220,234,250,${0.4 * a})`, 1.6); } else { limb([[x + 5, y - 26], [x, y]], `rgba(255,150,70,${0.8 * a})`, 3); oval(x, y, 3, 3.6, `rgba(255,214,130,${a})`); } } };
  const burnt = (x, y, k) => put(x, y, k, () => { poly([[-6, 0], [-3, -50], [3, -50], [7, 0]], '#1c1618'); for (const [a, b, c, d] of [[0, -40, -20, -66], [1, -44, 18, -72], [-14, -58, -26, -60], [12, -62, 25, -62], [0, -50, 2, -80]]) limb([[a, b], [c, d]], '#1c1618', 3.6); });
  const wall = (x0, x1, y, c, h = 3) => { for (let r = 0; r < h; r++) for (let n = 0; n * 21 + x0 < x1; n++) { const w = 19 + RN[n + r * 9] * 4; box(x0 + n * 21 + (r % 2) * 9, y - 15 - r * 14, w, 14, mix(c, '#2a2028', RN[n * 3 + r] * 0.3), 4); } };
  /** 草坡：burn 0 青 → 1 烧黑；石墙在 x 250–340 */
  const hill = (v, now, { burn = 0, storm = 0, night = 0, haze = burn } = {}) => {
    const sk = (a, b, c) => mix(mix(a, b, cl(haze + storm)), c, night); wash([sk('#4f8fc0', '#3a2c38', '#0b0f2c'), sk('#8fc0d4', '#7a4a40', '#1a2350'), sk('#e6e6c8', '#c98a5a', '#3a3f70')]); if (night > 0.3) lens(v, 0.12, () => S.stars(night, now));
    lens(v, 0.3, () => { S.ridge(170, 40, mix(mix('#93aab0', '#5a4448', Math.max(haze, burn * 0.4)), '#20264e', night), 0.009, 1); }); const gr = (c, d) => mix(mix(c, d, burn), '#12142c', night * 0.55);
    lens(v, 0.6, () => { S.ridge(208, 26, gr('#a5b878', '#4a3834'), 0.012, 3); for (const [x, k, b] of [[-190, 0.6, 1], [-60, 0.5, 0], [60, 0.55, 1], [400, 0.6, 0], [520, 0.5, 1]]) if (b && burn > 0.5) burnt(x, 206, k); else S.tree(x, 206, k, gr('#6f9a58', '#5a5a3e'), gr('#5a8248', '#48482f')); });
    lens(v, 1, () => { poly([[-1600, 262], [-200, 250], [60, 240], [250, 238], [480, 226], [1900, 200], [1900, 1200], [-1600, 1200]], gr('#9ab564', '#2c2426')); for (let n = 0; n < 60; n++) { const x = -420 + RN[n] * 1240, y = 262 + RN[n + 70] * 70; if (burn < 0.5) limb([[x, y], [x + 2 + Math.sin(now + n) * 1.4, y - 8]], gr('#7f9a4c', '#000000'), 2); else { oval(x, y, 9, 2, '#1c1618'); if (n % 5 === 0) glow(x, y - 2, 13, 0.5 + 0.3 * Math.sin(now * 3 + n), '255,120,50'); } } if (burn > 0.5) { burnt(96, 246, 0.95); fume(-60, 240, 120, now, 0.35 * burn, '90,76,84', 7); fume(430, 230, 130, now + 3, 0.35 * burn, '90,76,84', 7); } else S.tree(96, 246, 0.95, gr('#6f9a58', '#000000'), gr('#5a8248', '#000000')); wall(256, 396, 262, gr('#b9a68c', '#5a4a48')); });
  };
  const duo = (x, y, now, { walk = 0, jar = 1, down = 0, face = 1, carry = 0, sit = 0, look = 0 } = {}) => {
    if (sit > 0.5) { person('carrier', x, y, { sit: 1, seat: 12, legs: 'cross', nod: 0.24, lean: 0.12, h1: [26, -30], h2: [22, -24] }); person('girl', x + 20, y + 2, { k: 0.58, face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.2 }); poly([[x - 12, y - 42], [x + 6, y - 50], [x + 34, y - 26], [x + 38, y + 1], [x + 10, y - 4]], 'rgba(160,92,52,.92)'); return; }
    if (down > 0.5) { person('girl', x + 25, y + 1, { k: 0.56, sit: 1, seat: 12, legs: 'cross', lean: 0.5, nod: 0.4 }); person('carrier', x, y, { sit: 1, seat: 16, legs: 'cross', lean: 0.86, nod: 0.3, h1: [48, -14], h2: [42, -8] }); return; }
    const st = walk ? now * 5 : null; if (!carry) person('girl', x - face * 25, y + 2, { k: 0.6, face, step: walk ? now * 6.4 : null, nod: look ? -0.2 : 0, h1: [21, -74] }); if (carry) person('girl', x - face * 12, y - 34, { k: 0.56, face, sit: 1, seat: 16, nod: 0.24, h1: [22, -46], h2: [20, -44] });
    person('carrier', x, y, { face, step: st, lean: carry ? 0.2 : 0, h1: jar === 1 ? [9, -112] : carry ? [10, -50] : [15, -50], h2: carry ? null : [-14, -46], nod: look ? -0.16 : 0 }); if (jar === 1) S.jar(x + 1, y - 107, 0.9, '#b8704a'); if (jar === 2) S.jar(x + face * 17, y - 30, 0.72, '#b8704a'); };
  const boatOn = (x, y, k) => put(x, y, k, () => { poly([[-46, -14], [-36, 4], [34, 4], [50, -18], [38, -8], [-34, -8]], '#7a4a30'); limb([[-46, -14], [-34, -8], [38, -8], [50, -18]], '#c99a62', 3); });
  const scene = (v, now, dim) => { S.sky('night', v, now, { sun: null, hills: ['#20264e', '#191d44'], y: 200 }); };

  return {
    seal({ now, p }) { const v = cam(p, now); wash(['#4a2f66', '#a86a8a', '#f0bca8']); lens(v, 1, () => { glow(200, 130, 260, 0.5, '255,240,220'); R.book(214, 126, 2, { broken: 6 + p.open }); R.lamb(116, 144, now, { k: 1.25 }); }); },
    hall({ now, p }) { const v = cam(p, now); R.heaven(v, now * 0.12, { host: 1 }); lens(v, 1, () => { oval(40, 292, 26, 4, 'rgba(40,70,120,.25)'); john(40, 291, { nod: -0.04 }); }); },
    hush({ now, p }) { const v = cam(p, now); R.heaven(v, now * 0.3, { host: 0.4 }); },
    six({ s, now, p }) {
      const v = cam(p, now); wash(['#2f2352', '#7d4672', '#e0a080']); lens(v, 0.4, () => { for (let n = 0; n < 12; n++) oval(-500 + n * 110, 190 + (n % 3) * 14, 110, 26, 'rgba(236,208,222,.3)'); }); lens(v, 1, () => { const u = s * 165; S.flat(248, '#6a4a6e'); for (const [n, c] of ['pale', 'black', 'red', 'white'].entries()) { const x = -330 + n * 130 + u; if (x < 900) { R.trail(x, 256, now, '220,190,190', 0.3); R.rider(c, x, 256, 0.85, now + n * 0.4, {}); } } const e = ramp(s, 4, 6); if (e > 0.02) { R.book(200, 138, 1.8, { broken: 7, open: e, a: e }); } });
    },
    blot({ s, now, p }) { const v = cam(p, now), b = p.blot, f = ramp(s, 1.6, 2.4), sp = ramp(s, 2.4, 6); R.page(v, 0, { lines: 0, hand: 0, light: 0.8, time: 'dawn' }); lens(v, 1, () => { if (sp > 0.01) { for (const [u, w, r] of [[0, 0, 10], [6, 3, 6], [-7, 2, 5], [2, -5, 5], [-3, 6, 4]]) oval(78 + u * sp, 88 + w * sp, r * (0.4 + 0.6 * sp), r * 0.86 * (0.4 + 0.6 * sp), '#3a2630'); } else if (f > 0) oval(78, lerp(60, 88, f), 3, 4.4, '#2a1c1a'); const hx = 78, hy = 56; if (f <= 0) oval(hx, hy + 2, 2 + ramp(s, 0, 1.6) * 1.4, 2 + ramp(s, 0, 1.6) * 2.4, '#2a1c1a'); limb([[hx, hy], [hx + 34, hy - 40]], '#b98d5a', 3.4); limb([[hx, hy], [hx + 4, hy - 5]], '#2a1c1a', 2.4); const sk = '#a8714a'; limb([[hx + 150, hy + 150], [hx + 62, hy + 40]], '#7fa06a', 40); limb([[hx + 66, hy + 44], [hx + 44, hy + 16]], sk, 19); oval(hx + 32, hy + 4, 18, 14, sk, 0.7); limb([[hx + 24, hy - 4], [hx + 13, hy - 13]], sk, 7); limb([[hx + 30, hy - 10], [hx + 17, hy - 19]], sk, 7); limb([[hx + 20, hy + 9], [hx + 9, hy - 6]], '#94603d', 7); limb([[hx + 78, hy + 74], [hx + 56, hy + 44]], '#e8cf9a', 4); }); },
    row({ now, p }) { const v = cam(p, now); back(v, now * 0.3); lens(v, 1, () => { floor(222); glow(200, 40, 300, 0.6, '255,240,214'); shine(now * 0.3, 270); angels(now, p.lift, p.done); }); },
    row2({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); glow(420, 40, 260, 0.6, '255,240,214'); shine(now, 270); angels(now, 0, p.done); }); },
    altar({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(226); R.altar(250, 256, 1, now, { fire: 0.8 }); const x = lerp(-60, 118, p.come); X.light(x, 262, now, { h: 118, w: 0.15, c: ['206,216,255', '226,232,255', '244,248,255', '255,252,244', '255,255,255'], to: [x + 34, 168], grip: 1 }); fume(x + 36, 190, 150, now, p.smoke, '255,246,232', 9, 0.7); censer(x + 36, 204, 0.9, now, 0); }); },
    nights({ s, now, p }) {
      const v = { ...cam(p, now), cx: lerp(64, 344, ramp(s, 4.2, 7)) }; scene(v, now); lens(v, 1, () => { S.flat(236, '#2a2a52'); box(-60, 88, 260, 156, '#5a4a62', 3); box(-46, 100, 232, 140, '#7a5a58'); glow(40, 190, 150, 0.7); box(-60, 238, 270, 14, '#4a3a52'); // 屋里：母亲守着发烧的孩子
        box(66, 214, 96, 24, '#6b4a32', 3); box(70, 204, 90, 14, '#d8c9a8', 5); oval(146, 200, 7, 7.6, '#a87048'); oval(148, 197, 7.4, 5.6, '#2a1a18'); R.curve([[72, 214], [74, 194, 110, 196], [136, 198, 138, 214]], '#b98a6a'); person('mother', 40, 240, { sit: 1, seat: 22, lean: 0.22, nod: 0.26, h1: [30, -54], h2: [28, -50] }); S.oil(-20, 212, 1, now, 1); box(-34, 212, 26, 28, '#6b4a32', 2);
        box(262, 70, 190, 176, '#474360'); for (let r = 0; r < 9; r++) for (let n = 0; n < 4; n++) box(266 + n * 47 + (r % 2) * 14, 74 + r * 19, 42, 15, 'rgba(0,0,0,.13)', 2); box(296, 116, 120, 126, '#1c1a33', 4); person('servant', 352, 238, { sit: 1, seat: 12, legs: 'cross', nod: 0.12, h1: [20, -46], h2: [16, -44] }); glow(352, 180, 60, 0.35, '200,215,255'); for (let n = 0; n < 7; n++) limb([[302 + n * 18, 114], [302 + n * 18, 242]], '#7d7a92', 4); });
    },
    rise({ now, p }) { const v = cam(p, now); wash(['#c9a8c8', '#6a5a9e', '#232a56']); lens(v, 1, () => { glow(200, -190, 340, 0.9, '255,244,220'); fume(200, 230, 420, now, 1, '255,246,236', 22, 1.3); for (let i = 0; i < 34; i++) { const u = m1(now * 0.06 + RN[i]), x = 200 + (RN[i + 40] - 0.5) * lerp(620, 90, Math.min(1, u * 1.5)), y = 260 - u * 420, a = Math.sin(Math.PI * u) * p.a; if (i < 16) glow(x, y, 15, 0.8 * a, '255,226,160'); oval(x, y, 2.4, 2.8, `rgba(255,246,206,${a})`); } censer(200, 250, 1.4, now, 0); }); },
    arrive({ now, p }) { const v = cam(p, now); R.heaven(v, now * 0.4, { living: 1, seats: 1 }); lens(v, 1, () => { fume(200, 270, 190, now, 0.7, '255,248,238', 12, 0.9); for (let i = 0; i < 24; i++) { const u = m1(now * 0.09 + RN[i]), x = 200 + (RN[i + 40] - 0.5) * lerp(170, 60, u), y = 272 - u * 160; oval(x, y, 1.8, 2.2, `rgba(255,250,214,${Math.sin(Math.PI * u)})`); } }); },
    pour({ s, now, p }) {
      const v = cam(p, now); wash(['#40408a', '#7a5a8a', '#3a2c4a', '#1c1a30'], -100, 330); lens(v, 1, () => { glow(200, 0, 260, 0.6, '255,240,214'); S.ridge(322, 16, '#17162a', 0.01, 1); X.light(150, 122, now, { h: 112, w: 0.15, c: ['206,216,255', '226,232,255', '244,248,255', '255,252,244', '255,255,255'], to: [196, 58], grip: 1 }); const f = ramp(s, 2, 3.2); for (let i = 0; i < 30; i++) { const u = m1(now * 0.8 + RN[i]); if (f > 0.02 && u < f) { const x = 222 + (RN[i + 30] - 0.5) * (12 + u * 130), y = 80 + u * u * 250; glow(x, y, 15, 0.7 * f, '255,140,60'); oval(x, y, 3.6, 5.6, i % 2 ? '#ffcf82' : '#f59a3a'); } } if (f > 0.5) glow(226, 316, 150, 0.7 * f, '255,130,60'); censer(204, 74, 1.1, now, f > 0.6 ? 0.2 : 0.9, lerp(0, 1.9, ramp(s, 1.2, 2.2))); });
    },
    storm({ now, p }) { const v = cam(p, now), q = Math.max(0, Math.sin(now * 5.2)) * Math.max(0, Math.sin(now * 1.7)), j = Math.sin(now * 31) * 1.6; wash(['#1c1a30', '#3a3450', '#6a5a70']); lens(v, 0.5, () => { for (let n = 0; n < 12; n++) oval(-360 + n * 96, 30 + (n % 3) * 18, 90, 26, n % 2 ? '#2f2b46' : '#3f3a58'); }); lens(v, 1, () => { if (q > 0.2) { glow(120, 90, 260, q, '235,240,255'); for (const [x, d] of [[110, 1], [300, -1]]) limb([[x, 46], [x + 16 * d, 92], [x - 4 * d, 108], [x + 22 * d, 168], [x + 6 * d, 180], [x + 24 * d, 232]], `rgba(255,252,226,${q})`, 3.4); } put(j, 0, 1, () => { S.ridge(236, 22, '#2c283e', 0.013, 2); for (const [x, k] of [[-60, 0.9], [60, 1.1], [180, 0.8], [330, 1.2], [430, 0.9]]) S.house(x, 244, k, 0.8, '#5a5068', '#443c54'); S.flat(244, '#221f33'); }); }); },
    slope({ now, p }) { const v = cam(p, now), w = p.x < 168 && !p.hail; hill(v, now, { burn: p.burn, storm: p.hail * 0.7 }); lens(v, 1, () => { const run = p.x > 171 && p.x < 254; if (p.down > 0.7) { if (p.hail > 0.3) S.jar(200, 272, 0.8, '#b8704a'); duo(p.x, 266, now, { down: 1 }); } else duo(p.x, 266, now, { walk: w || run, jar: p.x < 175 ? 1 : p.burn > 0.1 ? 2 : 0, look: p.burn > 0.4 }); wall(330, 420, 284, mix('#b9a68c', '#5a4a48', p.burn)); if (p.hail > 0.02) { hail(now, p.hail); for (const [x, y] of [[60, 264], [150, 278], [420, 256]]) S.blaze(x, y, 26, 22 * p.hail, now + x); } }); },
    nile({ now, p }) { const v = cam(p, now), d = p.dark; wash([mix('#5a9ac8', '#120f20', d), mix('#b5d3d0', '#2a2438', d), mix('#f3e3b8', '#5a4048', d)]); lens(v, 0.5, () => { for (const [x, w] of [[90, 120], [300, 90], [-90, 90]]) { poly([[x - w, 206], [x, 206 - w * 0.86], [x + w, 206]], mix('#d9b87a', '#3a2e3e', d)); poly([[x, 206 - w * 0.86], [x + w, 206], [x + w * 0.24, 206]], mix('#b9965a', '#2c2434', d)); } S.flat(204, mix('#d8b482', '#3a3038', d)); }); lens(v, 1, () => { box(-1600, 226, 3600, 44, mix(mix('#3f86a8', '#9c3322', p.red), '#1c1620', d * 0.4)); for (let n = 0; n < 16; n++) { const x = -260 + n * 58 + Math.sin(now + n) * 5; limb([[x, 236 + (n % 3) * 11], [x + 26, 236 + (n % 3) * 11]], 'rgba(255,230,210,.28)', 2); } S.flat(268, mix('#a9a564', '#2c2630', d)); for (const [x, k] of [[30, 1], [350, 1.1], [-120, 0.9], [500, 1]]) S.palm(x, 276, k, now); hail(now, 0.8 * cl(p.red * 1.5), 34); }); },
    sea({ now, p }) {
      const v = cam(p, now), f = p.fall, y = lerp(-60, 168, f * f), x = lerp(330, 250, f), r = p.red; S.sky('dusk', v, now, { sun: null, hills: null }); lens(v, 1, () => { const hit = ramp(f, 0.85, 1); if (f < 0.995) { for (let i = 0; i < 12; i++) glow(x + i * 7, y - i * 17, 44 - i * 2.6, 0.5, i < 4 ? '255,190,100' : '255,110,50'); } put(x, y, 1, () => { poly([[-54, 26], [-38, -8], [-16, -34], [2, -46], [22, -28], [44, -2], [58, 26], [20, 38], [-24, 38]], '#4a2a2a'); poly([[2, -46], [22, -28], [44, -2], [58, 26], [22, 20], [10, -10]], '#2f1c22'); for (const [a, b, w, h] of [[-34, -8, 26, 34], [-8, -34, 30, 46], [24, -22, 28, 40], [44, 4, 22, 30]]) S.blaze(a, b, w, h, now + a); }, 0.1);
        const c = (k) => mix(['#77587f', '#5f4d7a', '#4d4570', '#3b3a62'][k], '#8f2a2a', r * 1.6); for (let k = 0; k < 4; k++) { if (k === 2) for (const [sx, sk] of [[60, 0.3], [-60, 0.26], [430, 0.28]]) S.ship(sx, 214, sk, { sail: 0.8, now, rot: Math.sin(now * 2 + sx) * 0.1 * hit }); box(-1700, 200 + k * 15, 3800, 900, c(k)); S.sea(k, now, { base: 186, c: c(k), storm: 0.3 * hit }); if (k === 0 && hit > 0.1) for (let n = 0; n < 14; n++) { const u = m1(now * 0.7 + n / 14), t = (n - 6.5) * 0.2; oval(250 + Math.sin(t) * 150 * u, 190 - Math.sin(Math.PI * u) * 70 * Math.cos(t), 5 - u * 3, 7 - u * 4, 'rgba(244,226,226,.8)'); } } if (hit > 0.1) glow(250, 180, 170, 0.6 * hit, '255,120,60'); });
    },
    like({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(222); shine(now); glow(260, 330, 200, 0.4, '255,120,70'); writer(86, 268, now, { pen: 0, up: p.up }); }); },
    shore({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 130, 15], hills: null }); lens(v, 0.8, () => { for (let k = 0; k < 4; k++) { const c = mix(['#77587f', '#5f4d7a', '#4d4570', '#3b3a62'][k], '#8f2a2a', 0.45); box(-1700, 178 + k * 13, 3800, 900, c); S.sea(k, now, { base: 164, c }); } }); lens(v, 1, () => { poly([[-1600, 240], [-60, 238], [200, 230], [420, 236], [1900, 228], [1900, 1200], [-1600, 1200]], '#a9825f'); for (const [x, y, k] of [[-90, 246, 1.1], [80, 240, 1], [330, 244, 1.15], [480, 240, 1]]) boatOn(x, y, k); X.netHeap(180, 268, 2); X.netHeap(292, 276, 1.7); person('sailor2', 130, 268, { sit: 1, seat: 10, legs: 'cross', nod: 0.28 }); person('sailor', 226, 266, { sit: 1, seat: 10, legs: 'cross', face: -1, nod: 0.2 }); person('man', 384, 262, { face: -1, nod: 0.06, h1: [14, -50] }); }); },
    tally({ now, p }) { const v = cam(p, now); R.page(v, now, { lines: p.lines, hand: p.hand, light: 0.6, time: 'dusk' }); },
    night({ now, p }) { const v = cam(p, now), f = p.fall; hill(v, now, { burn: 1, night: 1 }); lens(v, 0.5, () => { const x = lerp(-60, 300, f), y = lerp(-60, 150, f); if (f < 0.97) { for (let i = 0; i < 12; i++) glow(x - i * 15, y - i * 9, 30 - i * 2, 0.55, i < 4 ? '255,240,190' : '255,150,70'); S.blaze(x, y + 8, 22, 28, now); R.star(x, y, 7, 1, now); } else glow(300, 160, 130, 0.8, '190,230,130'); }); lens(v, 1, () => { person('girl', 288, 270, { k: 0.58, sit: 1, seat: 10, legs: 'cross', nod: 0.4, lean: 0.2 }); person('carrier', 262, 268, { sit: 1, seat: 12, legs: 'cross', nod: -0.24, lean: -0.1, h1: [20, -30], face: 1, rim: 0.4 * f, rimC: '255,220,150' }); }); },
    spring({ now, p }) {
      const v = cam(p, now), t = p.taste; hill(v, now, { burn: 0.95, haze: 0.12 }); lens(v, 1, () => { oval(258, 280, 74, 17, '#7a6a64'); for (let n = 0; n < 13; n++) { const a = n * 0.483; oval(258 + Math.cos(a) * 70, 280 + Math.sin(a) * 16, 12, 8, n % 2 ? '#9a8a80' : '#857468'); } oval(258, 280, 58, 12, '#8fd0cc'); for (let n = 0; n < 9; n++) oval(216 + n * 10, 280 + (n % 3) * 3 - 3, 3.4, 1.7, n % 2 ? '#5f8f8c' : '#d8e6d8'); for (let n = 0; n < 2; n++) { const u = m1(now * 0.3 + n / 2); g.beginPath(); g.ellipse(250, 280, 8 + u * 44, 2 + u * 9, 0, 0, 6.283); g.strokeStyle = `rgba(255,255,255,${0.5 * (1 - u)})`; g.lineWidth = 1.4; g.stroke(); }
        S.jar(150, 280, 1, '#b8704a'); const d = p.drink; person('girl', 196, 280, { k: 0.62, sit: 1, seat: 14, legs: 'cross', lean: lerp(0.3, 0.12, p.spit), nod: lerp(0.2, d > 0.5 ? 0 : 0.3, Math.max(d, p.spit)), h1: d > 0.5 ? [20, -58] : p.spit > 0.5 ? [15, -58] : [26, -22], h2: d > 0.5 ? [18, -56] : p.spit > 0.5 ? [13, -57] : [24, -20] }); if (p.spit > 0.3) for (let n = 0; n < 2; n++) { const u = m1(now * 0.6 + n / 2); oval(206 + n * 3, 240 + u * 34, 1.6, 2.4, 'rgba(210,240,250,.9)'); } person('carrier', 172, 270, { sit: t > 0.02 ? cl(t * 2) : 0, seat: 22, legs: t > 0.5 ? 'cross' : 'front', lean: lerp(0.04, 0.18, t), nod: 0.14, h1: t > 0.5 ? [15, -68] : [16, -50] }); });
    },
    plant({ now, p }) { const v = cam(p, now); wash(['#2c3a4a', '#4a5f5e', '#7a8a6a']); lens(v, 0.6, () => { glow(300, 70, 150, 0.8 * p.star, '214,240,160'); R.star(300, 70, 10, p.star, now); for (let n = 0; n < 5; n++) glow(300 - 0 * n, 210 + n * 8, 40, 0.3 * p.star, '214,240,160'); box(-1600, 206, 3600, 900, '#4a7a78'); for (let n = 0; n < 18; n++) limb([[-200 + n * 48, 216 + (n % 4) * 12], [-170 + n * 48, 216 + (n % 4) * 12]], 'rgba(230,250,220,.3)', 2); R.star(300, 238, 7, 0.5 * p.star, now); }); lens(v, 1, () => { S.flat(258, '#5a4a3e'); for (const [x, h, o] of [[150, 170, -0.1], [188, 196, 0.03], [226, 160, 0.14], [110, 120, -0.2], [262, 118, 0.24]]) put(x, 262, 1, () => { limb([[0, 0], [3, -h * 0.5], [0, -h]], '#8fa08a', 3.4); for (let n = 0; n < 9; n++) { const y = -h * (0.14 + n * 0.095), w = 34 - n * 2.8; for (const s of [-1, 1]) { for (const e of [-0.35, 0, 0.35]) limb([[1, y], [s * w * 0.5, y - 9 + e * 6], [s * w, y - 11 + e * 24]], n % 2 ? '#b9c7ae' : '#a3b59a', 3); } } for (let n = 0; n < 7; n++) oval((n % 2 ? 5 : -4), -h - 6 + n * 7, 3.4, 3.2, '#d9cf7a'); }, o + Math.sin(now * 0.9 + x) * 0.03); }); },
    /** 井边：几只丢下的空罐子，水面上一道绿光 */
    jars({ now, p }) { const v = cam(p, now); hill(v, now, { burn: 0.95, haze: 0.55 }); lens(v, 1, () => { S.well(210, 268, 1.5); glow(210, 232, 60, 0.5, '200,230,130'); for (const [x, y, r] of [[120, 280, 1.5], [292, 284, -1.45], [328, 270, 0], [80, 266, 0]]) put(x, y - (r ? 8 : 0), 1, () => S.jar(0, r ? 14 : 0, 0.95, '#b8704a'), r); limb([[258, 268], [300, 272]], '#7a5232', 3); }); },
    path({ now, p }) { const v = cam(p, now); hill(v, now, { burn: 1, haze: 0.3 }); lens(v, 1, () => duo(p.x, 274, now, { walk: p.x < 187, jar: 2 })); },
    lights({ now, p }) { // 日、月、星辰，各暗下去三分之一
      const v = cam(p, now), d = p.dim, part = (x, y, r, c, q) => { glow(x, y, r * 4.4, lerp(0.8, 0.4, d), q); oval(x, y, r, r, c); g.save(); g.beginPath(); g.arc(x, y, r + 0.6, 0, 6.283); g.clip(); fade(d, () => box(x + r * 0.33, y - r - 2, r, r * 2 + 4, '#241f3c')); g.restore(); }; const q = g.createLinearGradient(-60, 0, 460, 0); q.addColorStop(0, mix('#8fc0d4', '#5a6a86', d)); q.addColorStop(0.45, mix('#a88ab0', '#4a4268', d)); q.addColorStop(1, '#141a44'); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 0.6, () => { part(92, 96, 38, '#ffeebd', '255,226,160'); part(296, 90, 27, '#f1ecd8', '200,215,255'); for (let n = 0; n < 36; n++) { const x = 226 + RN[n] * 330, y = -40 + RN[n + 40] * 220, a = n % 3 === 0 ? 1 - d * 0.96 : 1; if (Math.hypot(x - 296, y - 90) > 40) { oval(x, y, 1.9, 1.9, `rgba(255,250,226,${a})`); if (n < 9) glow(x, y, 9, 0.5 * a, '255,250,226'); } } }); lens(v, 1, () => { S.ridge(236, 20, '#241f34', 0.012, 2); S.flat(250, '#1a1728'); });
    },
    dark({ now, p }) { const v = cam(p, now); hill(v, now, { burn: 1, night: 0.95 }); lens(v, 1, () => { duo(p.x, 276, now, { sit: p.sit, jar: 2 }); if (p.sit > 0.5) S.jar(150, 280, 0.72, '#6a4a48'); }); },
    end({ now, p }) { const v = cam(p, now); hill(v, now, { burn: 1, night: p.dark }); lens(v, 0.6, () => { X.angel(392, 120, now, { h: 92, a: p.horn }); horn(386, lerp(92, 48, p.horn), 0.8, Math.PI + lerp(1.4, 0.5, p.horn), p.horn); }); lens(v, 1, () => duo(p.x, 276, now, p.sit > 0.6 ? { sit: 1 } : { carry: 1, jar: 2, walk: p.x < 259 })); },
    eagle({ now, p }) {
      const v = cam(p, now), f = Math.sin(now * 3.1); wash(['#2a2e58', '#5a5478', '#a8848a']); lens(v, 0.3, () => { for (let n = 0; n < 9; n++) oval(-360 + ((n * 137 + now * 9) % 1100), 60 + (n % 4) * 40, 80, 14, 'rgba(255,236,226,.14)'); S.ridge(280, 18, '#3a3048', 0.01, 1); });
      lens(v, 1, () => { put(p.x, 120 + f * 5, 1.15, () => { for (const s of [1, -1]) { const c = s > 0 ? '#5d3f2c' : '#7a5538', e = s > 0 ? '#48301f' : '#5d3f2c', wy = -66 - f * 30; for (let n = 7; n >= 0; n--) { const u = n / 7, bx = lerp(-4, s > 0 ? 70 : -20, 0) + s * 0; const tipx = (s > 0 ? 66 : -46) + (u - 0.5) * 82 * s * -1 * (s > 0 ? 1 : 1), tipy = wy + u * 52 + 8; R.curve([[-6 + u * 14, -4], [tipx * 0.5 - 8, tipy * 0.62 - 6, tipx, tipy], [tipx * 0.5 + 12, tipy * 0.5 + 12, 12 - u * 10, 8]], n % 2 ? c : e); } }
        R.curve([[-52, 0], [-20, -16, 24, -9], [40, -6, 44, 0], [22, 14, -18, 12]], '#6d4a32'); poly([[-46, -3], [-88, -12], [-94, 0], [-88, 13], [-44, 7]], '#57392a'); for (let n = 0; n < 3; n++) limb([[-60, -3 + n * 4], [-88, -7 + n * 7]], '#7a5538', 1.6); oval(46, -5, 14, 10.4, '#8f6644'); limb([[36, -11], [50, -14]], '#a87c54', 2.6); R.curve([[56, -11], [74, -10, 71, 5], [66, -1, 56, 1]], '#e6a838'); limb([[50, -8], [55, -7]], '#2a1c1a', 2.4); limb([[4, 11], [10, 20]], '#e6a838', 3); });
        if (p.call > 0.02) for (let n = 0; n < 5; n++) { const u = m1(now * 0.34 + n / 5); for (const w of [-1, 0, 1]) limb([[286 + u * 120, 116 + w * (8 + u * 40)], [304 + u * 124, 116 + w * (9 + u * 42)]], `rgba(255,250,226,${0.85 * p.call * Math.sin(Math.PI * u)})`, 3); } });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
