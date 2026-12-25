// 《启示录》第 4 章，「讲成故事」的写法：写完七封信的老人往上一看，天上有一扇门开着。宝座、没有浪的海、四个活物，二十四顶摘下来的冠冕。
// 坐在宝座上的那一位只有光。布景在 patmos-stage.js。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ISLE, PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const H0 = { light: 1, bow: 1, seats: 1, kneel: 0, cast: 0, fires: 1, living: 0, flash: 0, book: 0, me: 1, mx: 86, nod: 0 };
const START = {
  isle: { cx: 262, cy: 170, z: 1.5, door: 0, up: 0, rise: 0, pen: 1 },
  gaze: { cx: 170, cy: 130, z: 0.9, door: 1, up: 1, rise: 0, pen: 0 },
  heaven: { ...H0, cx: 200, cy: 150, z: 0.8, bow: 0, seats: 0, fires: 0 },
  gems: { cx: 200, cy: 130, z: 1, bow: 0 },
  near: { cx: 200, cy: 150, z: 1, lift: 0, down: 0 },
  mirror: { cx: 200, cy: 160, z: 1, look: 0 },
  waves: { cx: 130, cy: 160, z: 1 },
  praise: { ...H0, cx: 200, cy: 150, z: 0.8, living: 1, mx: 20, me: 0 },
  four: { cx: 200, cy: 140, z: 0.8, n: 0, open: 0, ray: 0 },
  crowns: { cx: 200, cy: 150, z: 1, n: 0 },
  world: { cx: 200, cy: 150, z: 1, grab: 0 },
  made: { cx: 40, cy: 180, z: 1, lit: 0 },
  hand: { cx: 200, cy: 130, z: 1.4, book: 0 },
};
export const BEATS = chain(START, [
  ['约翰的手指全是墨', 'isle', 7, { cx: 266, cy: 182, z: 1.9, pen: 0 }],
  ['有人站在门外敲门', 'isle', 7, { cx: 200, cy: 134, z: 1, door: 0.12, up: 0.6 }],
  ['天上有一扇门开着', 'isle', 7, { cx: 150, cy: 104, z: 1.25, door: 1, up: 1 }],
  ['上到这里来', 'isle', 7, { cx: 176, cy: 112, z: 1.55, door: 1, up: 1 }],
  ['一个连这座岛都走不出去的老人', 'gaze', 7, { cx: 190, cy: 176, z: 1.45 }],
  ['他还没有想出办法', 'gaze', 7, { cx: 150, cy: 116, z: 1.15, rise: 1 }],
  ['他最先看见的是一个宝座', 'heaven', 8, { cx: 190, cy: 146, z: 0.95, light: 1 }],
  ['他只写了颜色', 'gems', 7, { cx: 200, cy: 124, z: 1.2 }],
  ['有一道虹围着宝座', 'gems', 8, { cx: 200, cy: 132, z: 0.95, bow: 1 }],
  ['还有二十四个宝座', 'heaven', 9, { cx: 200, cy: 164, z: 0.68, bow: 1, seats: 1 }],
  ['像个走错了门的孩子', 'heaven', 7, { cx: 78, cy: 206, z: 1.55, bow: 1, seats: 1, nod: 0.12 }],
  ['从宝座里发出闪电', 'heaven', 7, { cx: 200, cy: 110, z: 1, bow: 1, seats: 1, flash: 1 }],
  ['七盏火灯安安静静地烧着', 'heaven', 8, { cx: 200, cy: 200, z: 1.9, bow: 1, seats: 1, fires: 1, flash: 0 }],
  ['他在拔摩天天看海', 'waves', 8, { cx: 100, cy: 176, z: 1.25 }],
  ['一道浪也没有', 'mirror', 8, { cx: 220, cy: 156, z: 0.85 }],
  ['穿绿袍的老头子', 'mirror', 7, { cx: 104, cy: 214, z: 1.6, look: 1 }],
  ['离宝座最近的地方，还有四个', 'praise', 7, { cx: 200, cy: 176, z: 1.15 }],
  ['第一个活物像狮子', 'four', 10, { cx: 200, cy: 134, z: 0.76, n: 4 }],
  ['先知以西结', 'four', 7, { cx: 118, cy: 122, z: 1.5, n: 4 }],
  ['他们各有六个翅膀', 'four', 7, { cx: 266, cy: 122, z: 1.4, n: 4, open: 1 }],
  ['他们看着宝座', 'praise', 7, { cx: 260, cy: 160, z: 1.3 }],
  ['圣哉，圣哉，圣哉', 'four', 8, { cx: 200, cy: 130, z: 0.82, n: 4, open: 1, ray: 1 }],
  ['主上帝，全能者', 'praise', 8, { cx: 200, cy: 150, z: 0.72, flash: 0.4, me: 1 }],
  ['长老们就从宝座上起来', 'praise', 8, { cx: 120, cy: 196, z: 1.05, kneel: 1, me: 1 }],
  ['用两只手把头上的冠冕摘了下来', 'near', 8, { cx: 200, cy: 172, z: 1.5, lift: 1 }],
  ['金子碰到玻璃', 'crowns', 8, { cx: 200, cy: 170, z: 1.05, n: 24 }],
  ['在他长大的那个世界里', 'world', 8, { cx: 200, cy: 150, z: 1.1, grab: 1 }],
  ['你配得荣耀、尊贵和权能', 'praise', 9, { cx: 200, cy: 164, z: 0.76, kneel: 1, cast: 1, me: 1 }],
  ['约翰想起了他的岛', 'made', 9, { cx: 130, cy: 160, z: 0.75, lit: 7 }],
  ['约翰这才敢再看一眼宝座', 'praise', 7, { cx: 86, cy: 186, z: 1.35, kneel: 1, cast: 1, me: 1 }],
  ['那一位的右手里', 'hand', 9, { cx: 226, cy: 132, z: 1.75, book: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, PATMOS_FOLK), R = patmosStage(S, K), { A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam } = S;
  const john = (x, y, o) => person('johnold', x, y, { rim: 0.3, rimC: '255,244,214', ...o });
  const glass = (now, x, a = 1) => { for (let n = 0; n < 7; n++) limb([[x - 30 + (n % 3) * 8, 270 + n * 9], [x + 22 - (n % 2) * 9, 270 + n * 9]], `rgba(255,255,255,${0.2 * a})`, 1.6); };
  const back = (v, now) => { wash(['#141a4c', '#40408a', '#9a7fb8', '#e6bcc0']); lens(v, 0.12, () => S.stars(0.8, now)); lens(v, 0.3, () => { for (let n = 0; n < 14; n++) oval(-520 + n * 110, 180 + (n % 3) * 14, 110, 26, ['rgba(214,196,232,.5)', 'rgba(236,208,222,.45)', 'rgba(170,158,214,.5)'][n % 3]); }); };
  const floor = (y, c0 = '#cfe6ec', c1 = '#8fc0d2', c2 = '#3f6fa0') => { const q = g.createLinearGradient(0, y, 0, y + 220); q.addColorStop(0, c0); q.addColorStop(0.25, c1); q.addColorStop(1, c2); box(-1600, y, 3600, 1300, q); };
  const isle = ({ now, p }) => { const v = cam(p, now); R.isle(v, now, { time: 'dusk', door: p.door, still: p.door * 0.8 }); lens(v, 1, () => {
    if (p.rise > 0.02) { const u = p.rise; for (let n = 0; n < 4; n++) glow(lerp(200, 128, n / 3), lerp(210, 90, n / 3), 60, 0.6 * u, '255,246,214'); }
    const u = p.rise, x = lerp(ISLE.seat, 158, u), y = 246 - 120 * u; if (p.up > 0.5) { if (u < 0.96) fade(1 - ramp(u, 0.55, 0.96), () => john(x - 6, y, { k: 1 - 0.45 * u, face: -1, nod: -0.24, lean: -0.05, h1: [12, -52] })); } else john(ISLE.seat, 246, { sit: 1, seat: 18, lean: 0.16, nod: 0.18, face: 1, h1: [34, -40], h2: [27 + Math.sin(now * 3) * 3, -40] });
    R.desk(now, { time: 'dusk' }); limb([[272, 212], [290, 209]], '#c99a5a', 2.4); limb([[210, 246], [214, 190]], '#5d3f2c', 3.2); }); };
  const heaven = ({ now, p }) => { const v = cam(p, now); R.heaven(v, now, p); lens(v, 1, () => { if (p.me > 0.001) { oval(p.mx, 281, 26, 4, 'rgba(40,70,120,.25)'); john(p.mx, 280, { nod: p.nod, lean: -0.03, h2: [14, -58], h1: [18, -56] }); glass(now, p.mx); } }); };
  /** 近看的一位长老 */
  const seat = (x, y, k) => put(x, y, k, () => { box(-30, -92, 9, 92, '#c79a40', 3); box(-30, -34, 58, 10, '#e6bd62', 3); box(16, -30, 9, 30, '#c79a40', 3); box(-28, -88, 4, 80, '#fbe9b8', 2); oval(-26, -96, 7, 7, '#e6bd62'); box(-21, -86, 5, 52, '#a8433f', 2); });

  return {
    isle, gaze: isle, heaven, praise: heaven,
    /** 宝石的颜色：碧玉、红玉髓，和一整道绿的虹 */
    gems({ now, p }) {
      const v = cam(p, now); wash(['#3a2352', '#8f4660', '#e8a48a']); lens(v, 0.8, () => { glow(200, 130, 380, 0.7, '255,150,120'); glow(120, 90, 240, 0.4, '150,226,190'); glow(290, 170, 260, 0.5, '255,110,80'); });
      lens(v, 1, () => { for (let n = 0; n < 26; n++) { const t = n * 2.4 + now * 0.06, r = 74 + (n % 6) * 34, x = 200 + Math.cos(t) * r * 1.25, y = 130 + Math.sin(t) * r * 0.8, k = 5 + (n % 4) * 3, c = ['#e0563f', '#8fd3b0', '#ffb48a', '#fff0dc'][n % 4]; fade(0.5 + 0.3 * Math.sin(now * 1.6 + n), () => poly([[x, y - k * 1.5], [x + k, y - k * 0.3], [x + k * 0.5, y + k * 1.2], [x - k * 0.5, y + k * 1.2], [x - k, y - k * 0.3]], c)); }
        for (const [r, c, w] of [[150, '38,158,98', 13], [138, '64,196,128', 12], [127, '132,232,172', 10]]) if (p.bow > 0.02) { g.beginPath(); g.arc(200, 216, r, Math.PI, Math.PI * (1 + cl(p.bow))); g.strokeStyle = `rgba(${c},.9)`; g.lineWidth = w; g.lineCap = 'butt'; g.stroke(); }
        g.save(); g.translate(200, 140); g.scale(0.8, 1); glow(0, 0, 150, 0.8, '255,190,160'); glow(0, 0, 110, 1, '255,240,222'); glow(0, 0, 76, 1, '255,255,255'); g.restore(); });
    },
    waves({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'night' }); lens(v, 1, () => { person('johnold', 150, ISLE.floor + 2, { face: -1, lean: 0.12, h1: [22, -46] }); limb([[127, 245], [128, 187]], '#5d3f2c', 3.2); }); },
    /** 玻璃海：上面的灯和长老，下面一模一样的倒影 */
    mirror({ now, p }) {
      const v = cam(p, now), y0 = 216; back(v, now); lens(v, 1, () => { floor(y0, '#dcecf0', '#a9cfdc', '#5f90b8');
        const lamps = () => { for (let n = 0; n < 7; n++) R.stand(236 + n * 30, y0 - 1, 58, now + n, 1); for (let n = 0; n < 5; n++) R.elder(-60 - n * 40, y0 - 2, 1.1, { dir: 1 }); for (let n = 0; n < 6; n++) R.elder(476 + n * 40, y0 - 2, 1.1, { dir: -1 }); };
        glow(326, y0 - 40, 180, 0.4, '255,236,190'); lamps(); fade(0.42, () => { g.save(); g.translate(0, 2 * y0); g.scale(1, -1); lamps(); g.restore(); });
        fade(0.5, () => { g.save(); g.translate(0, 2 * 236); g.scale(1, -1); person('johnold', 104, 236, { nod: 0.42 * p.look, lean: 0.12 * p.look, h1: [16, -48], h2: [12, -46] }); g.restore(); });
        john(104, 236, { nod: 0.42 * p.look, lean: 0.12 * p.look, h1: [16, -48], h2: [12, -46], rim: 0.2 }); for (let n = 0; n < 16; n++) { const y = 244 + n * 8, x = -300 + RN[n + 4] * 1000; limb([[x, y], [x + 60 + RN[n] * 90, y]], 'rgba(255,255,255,.3)', 1.4); } });
    },
    four({ now, p }) {
      const v = cam(p, now); back(v, now); lens(v, 1, () => { glow(200, -40, 330, 0.9, '255,240,214'); floor(256); if (p.ray > 0.02) for (let n = 0; n < 3; n++) { const u = (((now * 0.24 + n / 3) % 1) + 1) % 1; for (const x of [32, 144, 256, 368]) limb([[lerp(x, 200, u * 0.7), 92 - u * 120], [lerp(x, 200, u * 0.7 + 0.12), 74 - u * 122]], `rgba(255,248,214,${0.9 * p.ray * Math.sin(Math.PI * u)})`, 4); }
        ['lion', 'calf', 'man', 'eagle'].forEach((c, n) => { const a = cl(p.n - n), y = 244 + (n === 1 || n === 2 ? -8 : 0) - (c === 'eagle' ? 16 + Math.sin(now * 1.3) * 5 : 0); R.creature(c, 26 + n * 116, lerp(y + 26, y, a), 1.06, now, { a, spread: p.open }); }); });
    },
    near({ now, p }) {
      const v = cam(p, now), u = p.lift; back(v, now); lens(v, 1, () => { glow(420, 90, 300, 0.7, '255,240,214'); floor(214); for (const [x, k] of [[-10, 1.15], [60, 1.2]]) R.elder(x, 236, k * 1.3, { crown: 1 }); seat(196, 250, 1.12); person(u > 0.35 ? 'elderbare' : 'elder24', 206, 250, { k: 1.1, sit: 1, seat: 30, lean: 0.1, nod: 0.12 * u, h1: [lerp(24, 30, u), lerp(-40, -74, u)], h2: [lerp(20, 25, u), lerp(-38, -72, u)], rim: 0.3, rimC: '255,244,214' }); if (u > 0.35) { glow(240, 160, 34, 0.6); R.crown(238, 172, 1.25); } });
    },
    /** 玻璃上，冠冕一顶一顶落下来 */
    crowns({ now, p }) {
      const v = cam(p, now); wash(['#e6bcc0', '#cfe6ec', '#a9cfdc']); lens(v, 1, () => { floor(96, '#e2f0f2', '#a9cfdc', '#4f80ac'); g.save(); g.translate(200, 96); g.scale(1, 0.4); glow(0, 0, 330, 1, '255,248,226'); g.restore(); for (let n = 0; n < 7; n++) R.stand(92 + n * 36, 104, 44, now + n, 1);
        for (let n = 0; n < 24; n++) { const r = Math.floor(n / 6), x = 200 + ((n % 6) - 2.5) * (52 + r * 9) + (r % 2) * 14, y = 138 + r * 28, k = 1 + r * 0.22, u = ramp(p.n, n * 0.9, n * 0.9 + 2.4); if (u <= 0.01) continue; const dy = (1 - u) * -80; fade(cl(u * 3), () => { fade(0.35 * u, () => { g.save(); g.translate(0, 2 * y + 2); g.scale(1, -1); R.crown(x, y, k); g.restore(); }); R.crown(x, y + dy, k, (1 - u) * 0.8); }); if (u > 0.8 && u < 1) glow(x, y, 26, 0.7); } });
    },
    /** 地上的冠冕：许多只手往上抢 */
    world({ now, p }) {
      const v = cam(p, now); wash(['#2a1626', '#6d2b30', '#c4603c']); lens(v, 0.4, () => { S.ridge(210, 26, '#4a2030', 0.013, 1); for (let n = 0; n < 7; n++) S.banner(-240 + n * 130, 214, 60, n % 2 ? '#7a2f3a' : '#3a2438', now); }); lens(v, 1, () => { glow(200, 84, 120, 0.7, '255,210,130'); R.crown(200 + Math.sin(now * 1.3) * 5, 96 + Math.sin(now * 2) * 2, 2.5, Math.sin(now * 0.9) * 0.14);
        for (let n = 0; n < 9; n++) { const x = 28 + n * 43, h = lerp(230, 112 + Math.abs(n - 4) * 15 + (n % 2) * 9, p.grab) + Math.sin(now * 2.4 + n * 1.9) * 4, tx = lerp(x, 200, 0.42), c = ['#7a4a3a', '#a26a44', '#8f5c3c'][n % 3], q = ['#5a2f3a', '#3f4a5c', '#6a5230', '#4a2f52'][n % 4]; limb([[x, 340], [lerp(x, tx, 0.6), lerp(340, h, 0.6)]], q, 21); limb([[lerp(x, tx, 0.56), lerp(340, h, 0.56)], [tx, h]], c, 12); const a = Math.atan2(h - 340, tx - x); for (let m = -1; m < 3; m++) { const t = a + (m - 0.5) * 0.3; limb([[tx, h], [tx + Math.cos(t) * 17, h + Math.sin(t) * 17]], c, 5); } } });
    },
    made({ now, p }) { const v = cam(p, now); R.strait(v, now, { time: 'dawn', lit: p.lit }); },
    hand({ now, p }) {
      const v = cam(p, now); wash(['#4a2f66', '#b0708a', '#f3c8b0']); lens(v, 1, () => { for (const [r, c, w] of [[176, '38,158,98', 13], [164, '64,196,128', 12], [153, '132,232,172', 10]]) { g.beginPath(); g.arc(200, 220, r, Math.PI, Math.PI * 2); g.strokeStyle = `rgba(${c},.6)`; g.lineWidth = w; g.stroke(); } g.save(); g.translate(180, 130); g.scale(0.8, 1); glow(0, 0, 220, 0.8, '255,190,160'); glow(0, 0, 150, 1, '255,244,226'); glow(0, 0, 100, 1, '255,255,255'); g.restore(); R.X.light(196, 214, now, { h: 150, bright: 1, a: 0.5, to: [262, 146], grip: p.book, c: ['255,206,180', '255,226,204', '255,246,232', '255,252,246', '255,255,255'] }); R.book(268, 140, 1, { a: p.book }); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
