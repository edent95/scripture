// 《启示录》第 7 章，「讲成故事」的写法：风被拉住，先盖印；约翰听见一个数目，转过身看见的是数不过来的人。长老反过来问他，他答「你是知道的」，听到最后一句，摸了摸自己的脸。
// 上帝、羔羊、使者只画光。布景在 patmos-stage.js；穿白袍的一大群人、拉住风的四个角、走夜路的人写在这里。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ISLE, PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const W = { top: '#fbf7ec', cloth: '#fbf7ec', shade: '#dcd4c4', sash: '#efe6d0', edge: '#f4e3b8', armour: undefined, turban: undefined, gown: 1 };
const SEVEN = ['man', 'woman', 'sheba', 'servant', 'elder', 'woman2', 'child', 'man2'];
const FOLKS = {
  ...PATMOS_FOLK, fisher: { ...FOLK.sailor2, gown: 0 },
  // 同一批人：r 开头是走夜路时的样子，w 开头是换上白袍以后
  ...Object.fromEntries(SEVEN.flatMap((n, i) => { const f = { ...FOLK[n], crown: undefined, skin: ['#8f5a38', '#c58a62', '#5f3a28', '#a26a44', '#b57c55', '#7a4a30', '#c99470', '#94603d'][i] }; return [[`r${i}`, f], [`w${i}`, { ...f, ...W, ...(f.wrap ? { wrap: '#fffaf0', band: '#e6d3a0' } : {}) }]]; })),
};
const START = {
  wait: { cx: 110, cy: 210, z: 1.9, up: 0 },
  becalm: { cx: 200, cy: 150, z: 0.8, sail: 1, finger: 0 },
  corners: { cx: 200, cy: 150, z: 0.95, hold: 0, pull: 0, seal: 0 },
  sun: { cx: 200, cy: 170, z: 0.9, rise: 0, call: 0 },
  stamp: { cx: 200, cy: 150, z: 0.9, press: 0 },
  page: { cx: 120, cy: 130, z: 1.2, lines: 0, hand: 1 },
  tribes: { cx: 60, cy: 150, z: 1.3, show: 0 },
  beach: { cx: 300, cy: 160, z: 1.2 },
  turn: { cx: 110, cy: 210, z: 1.8, up: 0 },
  many: { cx: -60, cy: 240, z: 1.5, arms: 0, kneel: 0, shout: 0 },
  faces: { cx: 40, cy: 160, z: 1.15, look: 0 },
  talk: { cx: 200, cy: 190, z: 1.1, come: 0, ask: 0, down: 0 },
  road: { cx: 120, cy: 170, z: 1, white: 0, x: -60 },
  cloth: { cx: 200, cy: 180, z: 1, up: 0 },
  spring: { cx: 200, cy: 170, z: 0.85, lead: 0, drink: 0 },
  tear: { cx: 200, cy: 150, z: 1.6, hand: 0 },
  last: { cx: 90, cy: 120, z: 1.2, lines: 0.62, hand: 1 },
};
export const BEATS = chain(START, [
  ['约翰攥着芦秆笔', 'wait', 6, { cx: 116, cy: 236, z: 2.1 }],
  ['印没有揭开。天和海又在原处了', 'becalm', 6, { cx: 200, cy: 150, z: 0.9, sail: 0.14 }],
  ['海上有一条渔船', 'becalm', 8, { cx: 214, cy: 172, z: 1.9, sail: 0.14, finger: 1 }],
  ['约翰往远处看，才看见', 'corners', 8, { cx: 200, cy: 150, z: 0.72, hold: 1, pull: 0.5 }],
  ['四股风像四匹烈马', 'corners', 7, { cx: 356, cy: 190, z: 1.7, hold: 1, pull: 1 }],
  ['就在这时候，东边亮了', 'sun', 8, { cx: 200, cy: 150, z: 1.05, rise: 1 }],
  ['不可伤害地、海和树木', 'sun', 7, { cx: 200, cy: 140, z: 1.7, rise: 1, call: 1 }],
  ['那时候的人用印认主', 'stamp', 8, { cx: 200, cy: 156, z: 1.4, press: 1 }],
  ['四位天使没有松手', 'corners', 7, { cx: 40, cy: 180, z: 1.6, hold: 1, pull: 0.8, seal: 1 }],
  ['约翰没有看见那些人', 'page', 7, { cx: 90, cy: 96, z: 1.6, lines: 0.06 }],
  ['以色列人从祖上起就分成十二族', 'tribes', 8, { cx: 330, cy: 150, z: 1.2, show: 0.6 }],
  ['约翰跟着往下记', 'page', 7, { cx: 120, cy: 112, z: 1.5, lines: 0.45 }],
  ['末了是约瑟和便雅悯', 'tribes', 8, { cx: 200, cy: 150, z: 0.62, show: 1 }],
  ['约翰想不出十四万四千人', 'beach', 8, { cx: 250, cy: 170, z: 0.85 }],
  ['他搁下笔，转过身去找', 'turn', 6, { cx: 130, cy: 190, z: 1.5, up: 1 }],
  ['他从左边数起', 'many', 7, { cx: 40, cy: 246, z: 1.7 }],
  ['前面是人，后面还是人', 'many', 9, { cx: 200, cy: 176, z: 0.66 }],
  ['有的脸让沙漠晒得黝黑', 'faces', 9, { cx: 330, cy: 160, z: 1.5 }],
  ['他们都站着。洞里的人问', 'faces', 8, { cx: 220, cy: 130, z: 0.8 }],
  ['那么多人，喊的是同一句', 'many', 8, { cx: 200, cy: 190, z: 0.95, arms: 1, shout: 1 }],
  ['宝座周围的天使听了', 'many', 8, { cx: 200, cy: 150, z: 1.5, arms: 0.5, shout: 0, kneel: 1 }],
  ['只有约翰还在那些脸里找', 'faces', 8, { cx: 130, cy: 208, z: 1.7, look: 1 }],
  ['有人走到他旁边', 'talk', 7, { cx: 210, cy: 190, z: 1.25, come: 1 }],
  ['这些穿白袍的是谁', 'talk', 7, { cx: 214, cy: 200, z: 1.9, come: 1, ask: 1 }],
  ['他心里有几个名字', 'talk', 7, { cx: 176, cy: 196, z: 2.3, come: 1, down: 1 }],
  ['约翰好像看见他们来的时候', 'road', 9, { cx: 230, cy: 170, z: 1.1, x: 60 }],
  ['一点痕迹也没有留在袍子上', 'road', 8, { cx: 230, cy: 160, z: 0.9, x: 90, white: 1 }],
  ['血怎么会把衣服洗白', 'talk', 7, { cx: 200, cy: 204, z: 1.5, come: 1 }],
  ['在旷野赶过路的人', 'cloth', 8, { cx: 200, cy: 186, z: 1.4, up: 1 }],
  ['因为有人走在前面带路', 'spring', 8, { cx: 220, cy: 180, z: 1.1, lead: 0.6 }],
  ['带路的是一只羔羊', 'spring', 9, { cx: 200, cy: 210, z: 1.35, lead: 1, drink: 1 }],
  ['长老还有最后一句', 'tear', 7, { cx: 240, cy: 186, z: 1.9, hand: 0 }],
  ['约翰摸了摸自己的脸', 'tear', 8, { cx: 206, cy: 186, z: 3, hand: 1 }],
  ['他把这一句写了下来', 'last', 9, { cx: 150, cy: 122, z: 1.7, lines: 0.77 }],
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
  const frond = (x, y, l, rot, now) => put(x, y, l / 40, () => { limb([[0, 0], [2, -22], [8, -42]], '#5f8a4a', 2.4); for (let n = 0; n < 7; n++) { const u = n / 6, py = -12 - u * 30, px = 1 + u * u * 7; for (const s of [-1, 1]) limb([[px, py], [px + s * (13 - u * 7), py - 5 + (1 - u) * 5]], n % 2 ? '#7fae5e' : '#6a9a50', 2.6); } }, rot + Math.sin(now * 1.6 + x) * 0.07);
  /** 一大群穿白袍的人：前排大、后排小，再往后只剩白点 */
  const SK = ['#8f5a38', '#c58a62', '#5f3a28', '#a26a44', '#b57c55', '#7a4a30', '#d3a07c'], HD = [null, '#fffaf0', null, '#efe6d4', null, null];
  const host = (now, { arms = 0, y0 = 246, rows = 7, x0 = -520, x1 = 920 } = {}) => { for (let r = 0; r < rows; r++) { const u = r / (rows - 1), y = lerp(y0, 330, u * u), k = lerp(0.42, 1.25, u * u), step = 21 * k + 3, n = Math.floor((x1 - x0) / step); for (let q = 0; q < n; q++) { const i = (q * 7 + r * 31) % 580, x = x0 + (q + (r % 2) * 0.5 + RN[i] * 0.4) * step, up = RN[i + 11] < 0.25 + arms * 0.75 ? 1 : 0; if (r < 3) { box(x - 3.2 * k, y - 22 * k, 6.4 * k, 22 * k, q % 3 ? '#fbf7ec' : '#e4dccc', 2 * k); oval(x, y - 26 * k, 3.2 * k, 3.6 * k, SK[(q * 3 + r) % 7]); if (up) limb([[x + 4 * k, y - 20 * k], [x + 7 * k, y - 38 * k - arms * 5 * k]], '#6a9a50', 1.8 * k); continue; } A.little(x, y, k, q % 3 ? '#fbf7ec' : '#ece4d4', { face: q % 2 ? 1 : -1, wrap: HD[(q + r) % 6], skin: SK[(q * 3 + r) % 7], arm: up * lerp(0.5, 1, arms) }); if (up) frond(x + (q % 2 ? 1 : -1) * 6 * k, y - lerp(23, 31, arms) * k, 17 * k, (q % 2 ? 1 : -1) * 0.2, now); } } };
  /** 一股被拉住的风，从手里 (x, y) 往 (tx, ty) 那边挣：几道绷直的线，前头卷起来像马的脖子 */
  const gust = (x, y, tx, ty, now, a, pull) => { const d = Math.hypot(tx - x, ty - y), t = Math.atan2(ty - y, tx - x); put(x, y, 1, () => { for (let n = 0; n < 6; n++) { const L = d * (0.66 + RN[n + 3] * 0.34) * lerp(0.5, 1, pull), w = (n - 2.5) * 11, e = Math.sin(now * (9 + n) + n) * 1.8 * pull, r = 11 + n * 1.6; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * 0.3, w * 0.3 + e, L * 0.6, w * 1.3 - e, L, w); g.bezierCurveTo(L + r * 1.6, w - 2, L + r * 1.5, w - r * 1.7, L + r * 0.4, w - r * 1.5); g.bezierCurveTo(L - r * 0.4, w - r * 1.3, L - 1, w - r * 0.5, L + r * 0.5, w - r * 0.7); g.strokeStyle = `rgba(${n % 2 ? '255,255,255' : '214,232,244'},${a * (0.9 - n * 0.07)})`; g.lineWidth = 3.4 - n * 0.3; g.lineCap = 'round'; g.stroke(); } }, t); };
  const land = (v, now, { time = 'day', still = 1 } = {}) => { const T = (c) => R.tone(c, time); S.sky(time, v, now * 0, { sun: null, hills: [T('#8fa2ae'), T('#7d93a0')], y: 168 }); lens(v, 0.7, () => { const c = R.waters[time]; for (let k = 0; k < 4; k++) { box(-1700, 176 + k * 11, 3800, 900, c[k]); S.sea(k, now * (1 - still), { base: 164, c: c[k] }); } }); lens(v, 1, () => { poly([[-1600, 226], [-80, 220], [60, 232], [170, 246], [260, 242], [380, 226], [1900, 220], [1900, 1200], [-1600, 1200]], T('#a9ad6c')); for (const [x, y, k] of [[-330, 226, 0.9], [-230, 232, 1.1], [-120, 224, 0.8], [-30, 240, 1.05], [420, 226, 0.8], [505, 236, 1.1], [620, 228, 0.9], [740, 236, 1.1]]) S.tree(x, y, k * 0.8, T('#5f8a52'), T('#4a7044')); }); };
  const seal = (x, y, k, rot = 0) => put(x, y, k, () => { g.beginPath(); g.ellipse(0, 12, 12, 13, 0, 0, 6.283); g.strokeStyle = '#e6bd62'; g.lineWidth = 5; g.stroke(); box(-13, -12, 26, 14, '#e6bd62', 3); box(-13, -12, 26, 4, '#fbe9b8', 2); }, rot);
  const TR = ['#a8543a', '#5f8fae', '#7a8f5a', '#d9a24a', '#7a5a8a', '#4f8f8a', '#b8433a', '#6f7f3f', '#c97f5a', '#4f7ab0', '#a86a7a', '#8a7a3e'];

  const seat = (v, now, u, look) => { back(v, now); lens(v, 1, () => { floor(222); shine(now); glow(420, 90, 260, 0.6, '255,240,214'); if (u < 0.5) writer(90, 268, now, { pen: 0, up: u * 2 }); else { john(98, 268, { face: look ? -1 : 1, lean: 0, nod: -0.05, h1: [14, -40] }); A.scroll(142, 266, 0.9, 0.8); limb([[118, 270], [132, 266]], '#e8c07a', 2.2); } }); };
  return {
    wait({ now, p }) { seat(cam(p, now), now, 0); },
    turn({ now, p }) { seat(cam(p, now), now, p.up, 1); },
    becalm({ now, p }) {
      const v = cam(p, now), w = p.sail; S.sky('day', v, now * w, { sun: [320, 20, 13], hills: ['#a9b9c4', '#8fa6b0'], y: 162 });
      lens(v, 0.8, () => { const c = R.waters.day; for (let k = 0; k < 5; k++) { box(-1700, 176 + k * 13, 3800, 900, c[k]); S.sea(k, now * 0.12, { base: 162, c: c[k] }); if (k === 1) X.boat(214, 208, 1, { sail: Math.max(0.55, w), oars: 0, now: now * 0.1, crew: () => { person('fisher', 22, -2, { k: 0.72, face: -1, nod: -0.14, h1: p.finger > 0.5 ? [10, -112] : [22, -56], h2: [16, -44] }); person('man2', -40, -2, { k: 0.72, sit: 1, seat: 14, nod: 0.05 }); } }); } });
      lens(v, 1.15, () => { poly([[-1600, 250], [-120, 244], [10, 268], [60, 300], [40, 1200], [-1600, 1200]], '#a9ad6c'); for (const [x, y, k] of [[-190, 262, 1.3], [-96, 256, 1.05], [-300, 260, 1.2], [-6, 272, 0.9]]) S.tree(x, y, k, '#5f8a52', '#4a7044'); });
    },
    corners({ now, p }) {
      const v = cam(p, now); land(v, now); lens(v, 1, () => { if (p.seal > 0.02) glow(-260, 120, 300, 0.7 * p.seal, '255,226,150');
        for (const [x, y, h, tx, ty, f] of [[10, 176, 74, 120, 118, 1], [390, 176, 74, 280, 118, -1], [-34, 288, 128, 122, 206, 1], [434, 288, 128, 278, 206, -1]]) { const hy = y - h * 0.62; X.angel(x, y, now, { h, a: p.hold }); gust(x + f * 9, hy, tx, ty, now, p.hold, p.pull); glow(x + f * 9, hy, 13, p.hold, '255,250,226'); } });
    },
    sun({ now, p }) {
      const v = cam(p, now), y = lerp(206, 176, p.rise); S.sky('dawn', v, now * 0, { sun: null, hills: null }); lens(v, 0.7, () => { glow(200, 176, 260, 0.5 + 0.5 * p.rise, '255,226,150'); oval(200, y, 46, 46, '#fff0c0'); const c = R.waters.dawn; for (let k = 0; k < 4; k++) { box(-1700, 190 + k * 13, 3800, 900, c[k]); S.sea(k, now * 0.1, { base: 178, c: c[k] }); } for (let n = 0; n < 9; n++) limb([[200 - 34 + n * 2, 200 + n * 8], [200 + 34 - n * 2, 200 + n * 8]], 'rgba(255,240,196,.5)', 2.4); });
      lens(v, 1, () => { const ay = lerp(230, 190, p.rise); X.angel(200, ay, now, { h: 118, bright: 1.25, a: cl(p.rise * 2) }); X.light(200, ay, now, { h: 110, a: 0.5 * p.rise, to: [250, ay - 96], grip: p.rise, w: 0.12 }); if (p.rise > 0.3) { glow(252, ay - 100, 34, 0.9, '255,226,140'); seal(252, ay - 100, 0.9, 0.1); }
        if (p.call > 0.02) for (let n = 0; n < 6; n++) { const u = m1(now * 0.24 + n / 6), s = n % 2 ? 1 : -1; for (const w of [0, 1, 2]) limb([[200 + s * (50 + u * 180), 108 + (w - 1) * (16 + u * 30)], [200 + s * (72 + u * 196), 107 + (w - 1) * (18 + u * 32)]], `rgba(255,252,236,${0.8 * p.call * Math.sin(Math.PI * u)})`, 3); } });
    },
    stamp({ s, now, p }) {
      const v = cam(p, now), d = lerp(-46, 0, ramp(s, 1.4, 2.6)), done = s > 2.5; wash(['#5a4038', '#7d5a48']); lens(v, 1, () => { box(-1600, 212, 3600, 1200, '#8a6446'); box(-1600, 212, 3600, 5, '#a87c58'); glow(330, 70, 260, 0.5); for (let n = 0; n < 7; n++) box(-500 + n * 170, 232 + (n % 2) * 14, 120, 2.4, 'rgba(60,36,28,.25)');
        // 羊毛捆、信、酒坛，坛口的泥封等着按
        put(60, 216, 1.5, () => { box(-36, -44, 72, 46, '#e9e0cc', 10); for (let n = 0; n < 9; n++) oval(-28 + n * 7, -30 + (n % 3) * 9, 8, 5, n % 2 ? '#dcd0b6' : '#f4ecda'); for (const x of [-14, 14]) limb([[x, -45], [x, 2]], '#8a5a34', 3); oval(14, -22, 7, 6, '#a8402e'); }); A.scroll(330, 208, 1.6, 0); oval(330, 204, 7, 6.4, '#a8402e'); S.jar(200, 218, 2.2, '#b8704a'); oval(200, 152, 24, 10, '#c98a5c'); oval(200, 149, 20, 8, done ? '#b5774c' : '#d59a6a'); if (done) { box(190, 145, 20, 8, '#8f5836', 2); limb([[194, 149], [206, 149]], '#c98a5c', 1.4); }
        const y = 132 + d - (done ? ramp(s, 3.4, 4.6) * 34 : 0); limb([[330, y - 110], [262, y - 46], [226, y - 14]], '#7f9fb8', 40); limb([[262, y - 46], [228, y - 16]], '#a56d47', 19); oval(216, y - 8, 18, 14, '#a56d47', -0.5); seal(200, y + 2, 1.15, Math.PI); for (const n of [0, 1, 2]) limb([[222, y - 10 + n * 6], [204, y - 6 + n * 5]], n ? '#94603d' : '#a56d47', 7); });
    },
    page({ now, p }) { const v = cam(p, now); R.page(v, now, { lines: p.lines, hand: p.hand, light: 0.7, time: 'dawn' }); },
    last({ now, p }) { const v = cam(p, now); R.page(v, now, { lines: p.lines, hand: p.hand, light: 1, time: 'dawn' }); },
    /** 十二族：十二面不同颜色的旗，每面底下一样长的一列小光点，前额亮着 */
    tribes({ now, p }) {
      const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#6a4a6e', '#573d62'], y: 176 }); lens(v, 1, () => { S.flat(184, '#7a5a5e'); for (let r = 0; r < 12; r++) { const x = -196 + r * 72, on = cl(p.show * 14 - r); for (let q = 0; q < 9; q++) { const u = q / 8, y = 196 + u * u * 112, k = lerp(0.55, 1.35, u); for (const s of [-1, 1]) { const px = x + s * lerp(6, 13, u) + (r - 5.5) * u * 16; A.little(px, y, k * 0.95, R.tone(q % 2 ? TR[r] : '#d8c9a8', 'dusk'), { wrap: q % 3 ? null : R.tone(TR[r], 'dusk'), skin: '#7f4f38', face: r % 2 ? 1 : -1 }); if (on > 0.02) oval(px + (r % 2 ? 1 : -1) * 1.4 * k, y - 26.8 * k, 1.1 * k, 0.9 * k, `rgba(255,240,180,${on})`); } } S.banner(x, 196, 62, TR[r], now, 0.1); if (on > 0.02) glow(x, 180, 40, 0.5 * on, '255,226,150'); } });
    },
    beach({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'day' }); lens(v, 1, () => { A.crowd(146, 250, 246, 9, now, { k: 1.05, spread: 26 }); john(330, 262, { k: 0.55, face: -1, h1: [22, -46] }); limb([[317, 262], [317, 232]], '#7a5232', 2.4); }); },
    many({ now, p }) {
      const v = cam(p, now); R.heaven(v, now, { host: 1, kneel: p.kneel, seats: 1, fires: 1, living: 1 }); lens(v, 1, () => {
        if (p.shout > 0.02) for (let n = 0; n < 14; n++) { const u = m1(now * 0.3 + n / 14), x = -80 + n * 43; limb([[x, 226 - u * 70], [x + (200 - x) * 0.06, 212 - u * 74]], `rgba(255,250,214,${0.8 * p.shout * Math.sin(Math.PI * u)})`, 3); }
        if (p.kneel > 0.02) for (let n = 0; n < 11; n++) { const x = 60 + n * 28; g.save(); g.translate(x, 236 + (n % 2) * 5); g.scale(1, lerp(1, 0.42, p.kneel)); X.angel(0, 0, now + n, { h: 46, a: 0.9 * p.kneel }); g.restore(); }
        g.save(); g.translate(200, 158); g.scale(0.9, 1); R.lamb(0, 40, now, { k: 0.8 }); g.restore(); host(now, { arms: p.arms, y0: p.kneel > 0.5 ? 262 : 250 }); });
    },
    faces({ now, p }) {
      const v = cam(p, now); back(v, now); lens(v, 0.8, () => { floor(214); glow(200, 60, 280, 0.8, '255,240,214'); }); lens(v, 0.86, () => { for (let r = 0; r < 3; r++) for (let q = 0; q < 34; q++) { const x = -470 + q * 40 + r * 14, y = 226 + r * 9; A.little(x, y, 1.15 + r * 0.32, q % 3 ? '#f4efe2' : '#e2dac8', { face: q % 2 ? 1 : -1, wrap: HD[(q + r) % 6], skin: SK[(q * 3 + r) % 7], arm: q % 4 === 0 ? 0.7 : 0 }); } });
      lens(v, 1, () => { for (let n = 0; n < 15; n++) { const i = (n * 3) % 8, x = -190 + n * 54, y = 262 + (n % 2) * 12, up = n % 3 === 0; person(`w${i}`, x, y, { k: i === 6 ? 0.72 : 1, face: n % 2 ? -1 : 1, nod: -0.06, breath: Math.sin(now * 1.3 + n), h1: up ? [20, -82] : [14, -52], h2: up ? null : [12, -50] }); const f = n % 2 ? -1 : 1, k = i === 6 ? 0.72 : 1; if (up) frond(x + f * 20 * k, y - 80 * k, 46 * k, f * 0.12, now); } if (p.look > 0.02) john(lerp(-60, 107, p.look), 292, { face: 1, step: p.look < 0.97 ? now * 4 : null, lean: 0.14, nod: 0.04, h1: [26, -62] }); });
    },
    talk({ now, p }) {
      const v = cam(p, now); back(v, now); lens(v, 0.8, () => { floor(214); glow(430, 50, 260, 0.7, '255,240,214'); }); lens(v, 0.9, () => { for (let r = 0; r < 3; r++) for (let q = 0; q < 34; q++) A.little(-470 + q * 40 + r * 14, 222 + r * 8, 0.8 + r * 0.16, q % 3 ? '#f4efe2' : '#e2dac8', { wrap: HD[(q + r) % 6], skin: SK[(q * 3 + r) % 7], arm: q % 4 === 0 ? 0.7 : 0 }); });
      lens(v, 1, () => { shine(now, 262); const x = lerp(420, 244, p.come), on = p.come < 0.97; person('elder24', x, 264, { face: -1, step: on ? now * 4.4 : null, nod: 0.08, lean: 0.04, h1: p.ask > 0.05 ? [lerp(14, 34, p.ask), lerp(-48, -72, p.ask)] : [12, -50], rim: 0.3, rimC: '255,244,214' }); john(158, 266, { face: on && p.come < 0.5 ? -1 : 1, nod: lerp(-0.04, 0.34, p.down), lean: 0.05 * p.down, h1: p.down > 0.1 ? [17, lerp(-44, -66, p.down)] : null, h2: p.down > 0.1 ? [14, lerp(-44, -62, p.down)] : null }); });
    },
    /** 走夜路来的人；white 1 同一批人换上白袍、天亮了 */
    road({ now, p }) {
      const w = p.white, v = cam(p, now); S.sky('night', v, now, { sun: [70, 10, 12], hills: ['#232a56', '#1c224a'], y: 190 }); lens(v, 0.6, () => { for (const [x, k] of [[-120, 0.8], [40, 0.6], [330, 0.7], [520, 0.9]]) S.house(x, 214, k, 0, '#3a3a66', '#2c2c54'); }); lens(v, 1, () => S.flat(222, '#2c2f55')); if (w > 0.01) fade(w, () => { back(v, now); lens(v, 1, () => { floor(222); glow(520, 60, 340, 0.8, '255,240,214'); shine(now, 280); }); });
      lens(v, 1, () => { if (w < 0.5) limb([[-1600, 262], [1900, 262]], 'rgba(120,120,170,.35)', 30); const X0 = p.x, cr = (n, x, o) => person(`${w > 0.5 ? 'w' : 'r'}${n}`, x, 262, { step: now * 3.4 + n * 1.3, lean: w > 0.5 ? 0.02 : 0.16, nod: w > 0.5 ? -0.04 : 0.16, ...o });
        const pack = (x, k = 1) => { if (w < 0.5) { oval(x - 15, 262 - 74 * k, 13 * k, 15 * k, '#8a6a48'); limb([[x - 14, 262 - 88 * k], [x + 4, 262 - 78 * k]], '#5a3f2a', 2.4); } };
        cr(4, X0 + 30, { lean: w > 0.5 ? 0.04 : 0.24, h1: [22, -50] }); cr(3, X0 + 2, { h1: [27, -62] }); if (w < 0.5) limb([[X0 + 53, 262], [X0 + 52, 208]], '#7a5232', 3); cr(1, X0 + 96, { h1: [20, -58], h2: [18, -56] }); if (w < 0.5) oval(X0 + 115, 204, 11, 8, '#d8c9a8', -0.3); cr(6, X0 + 130, { k: 0.72 }); pack(X0 + 178); cr(0, X0 + 178); pack(X0 + 236); cr(2, X0 + 236, { h1: [22, -46] }); cr(5, X0 - 52, {}); pack(X0 - 104); cr(7, X0 - 104, {});
        if (w < 0.5) { const lx = X0 + 262, ly = 214; limb([[lx, ly - 12], [lx, ly]], '#5a3f2a', 2); S.oil(lx, ly + 6, 0.9, now, 1); } else for (const [d, k] of [[240, 1], [180, 1], [-46, 1], [102, 1]]) frond(X0 + d + 18, 206, 34 * k, 0.2, now); });
    },
    cloth({ now, p }) {
      const v = cam(p, now), u = p.up; X.desert(v, now, { time: 'noon' }); 
      lens(v, 1, () => { if (u > 0.05) fade(u * 0.4, () => poly([[112, 268], [292, 268], [270, 250], [130, 250]], '#6a4636')); person('r0', 196, 258, { sit: 1, seat: 10, legs: 'cross', lean: lerp(0.5, 0.05, u), nod: lerp(0.4, 0, u) }); person('r6', 162, 260, { k: 0.72, sit: 1, seat: 10, legs: 'cross', nod: lerp(0.4, 0, u) }); glow(292, 196, 50, 0.6 * u, '255,244,214'); const top = lerp(232, 148, u); for (const [x, y] of [[118, 262], [288, 262]]) limb([[x, y], [x, top + 6]], '#7a5232', 4); g.beginPath(); g.moveTo(96, top + 12); g.quadraticCurveTo(200, top - 34 * u - 4, 310, top + 12); g.quadraticCurveTo(200, top + 20 - 14 * u, 96, top + 12); g.closePath(); g.fillStyle = '#efe4cc'; g.fill(); limb([[96, top + 12], [70, 266]], '#a98a5c', 1.8); limb([[310, top + 12], [336, 266]], '#a98a5c', 1.8); });
    },
    spring({ now, p }) {
      const v = cam(p, now); back(v, now); lens(v, 0.6, () => { glow(420, 90, 300, 0.8, '255,240,214'); S.ridge(190, 22, '#8fb08a', 0.01, 2); }); lens(v, 1, () => { S.flat(204, '#9cc08a'); poly([[300, 204], [330, 204], [420, 250], [900, 300], [1900, 330], [1900, 1200], [-1600, 1200], [-1600, 330], [-300, 300], [60, 276], [240, 250]], '#6fb0cc'); for (let n = 0; n < 16; n++) { const x = -200 + RN[n] * 820, y = 278 + RN[n + 20] * 60; limb([[x, y], [x + 34, y + Math.sin(now + n)]], 'rgba(255,255,255,.4)', 2); } glow(314, 206, 60, 0.8, '255,255,240'); for (const [x, y, k] of [[-120, 214, 0.9], [66, 210, 0.7], [420, 212, 0.8], [540, 216, 1]]) S.tree(x, y, k, '#7fb06a', '#659656');
        const lx = lerp(120, 292, p.lead); g.save(); g.translate(lx, 236); g.scale(1, 0.25); glow(0, 0, 60, 0.7, '255,226,150'); g.restore(); R.lamb(lx, 218, now, { k: 1 });
        for (let n = 0; n < 34; n++) { const x = lx - 44 - n * 19 - (n % 3) * 5; A.little(x, 236 + (n % 4) * 7, 1 + (n % 4) * 0.08, n % 3 ? '#fbf7ec' : '#ece4d4', { wrap: HD[n % 6], skin: SK[n % 7] }); }
        const d = p.drink; if (d > 0.02) fade(cl(d * 3), () => { for (const [i, x, y, f] of [[1, 96, 282, 1], [6, 142, 280, 1], [2, 262, 272, -1], [4, 204, 274, 1]]) person(`w${i}`, x, y, { k: i === 6 ? 0.6 : 0.82, face: f, sit: 1, seat: 14, legs: 'cross', lean: lerp(0.2, 0.62, d), nod: 0.3, h1: [30, lerp(-20, -8, d)], h2: [26, lerp(-18, -8, d)] }); }); });
    },
    tear({ now, p }) { const v = cam(p, now); back(v, now); lens(v, 1, () => { floor(230); glow(330, 90, 220, 0.8, '255,240,214'); person('elder24', 286, 262, { face: -1, nod: 0.16, lean: 0.06, h1: [18, -52], h2: [14, -50] }); const h = p.hand; john(196, 264, { nod: lerp(0.06, -0.04, h), h1: [lerp(12, 11, h), lerp(-46, -91, h)], rim: 0.5 }); if (h > 0.6) { const u = m1(now * 0.35); oval(208, lerp(178, 188, u), 1.3, 1.8, `rgba(224,244,255,${0.9 * (1 - u)})`); } }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
