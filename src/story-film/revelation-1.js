// 《启示录》第 1 章，「讲成故事」的写法：约翰的信送到以弗所，有人站起来念；倒回去讲，海中间一座小岛上的老人听见背后的声音，转身，仆倒，被扶起来，开始写。
// 像人子的那一位只画成一团立着的白光。布景在 patmos-stage.js（岛、灯台、写字）与 acts-stage.js（街、屋子）。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { STREET, UPPER } from './acts-stage.js';
import { ISLE, LAMPS, PATMOS_FOLK, patmosStage } from './patmos-stage.js';

const FOLKS = {
  ...PATMOS_FOLK,
  reader: { ...FOLK.john, top: '#c9703f', cloth: '#c9703f', shade: '#a35530', sash: '#e9dcc0', hair: '#2a1c1a' },
  courier: { ...FOLK.man2, gown: 0 }, grandma: { ...FOLK.woman, hair: '#cfc6ba', top: '#6f6a8f', cloth: '#6f6a8f', shade: '#565270', wrap: '#c9c4dc', band: '#565270' },
};
const START = {
  street: { cx: 150, cy: 150, z: 1, x: 40, knock: 0 },
  room: { cx: 200, cy: 150, z: 0.9, up: 0, old: 0, pull: 0, start: 0 },
  roll: { cx: 200, cy: 130, z: 1.2, down: 0 },
  sky: { cx: 200, cy: 130, z: 1, come: 0 },
  first: { cx: 200, cy: 130, z: 1, a: 0 },
  strait: { cx: 60, cy: 190, z: 1.5, lit: 0, boat: 0 },
  isle: { cx: 200, cy: 150, z: 0.8, x: 300 },
  sunday: { cx: 170, cy: 150, z: 1, still: 0, call: 0, turn: 0 },
  names: { cx: 200, cy: 150, z: 0.95, lit: 0, boat: 0 },
  lamps: { cx: 60, cy: 150, z: 1.1, one: 0, stars: 0, fall: 0, blaze: 0 },
  down: { cx: 120, cy: 210, z: 1.9, hand: 0, keys: 0, up: 0, stars: 0 },
  after: { cx: 150, cy: 170, z: 1.2, up: 0, warm: 0 },
  write: { cx: 260, cy: 170, z: 1.2, dip: 0 },
  page: { cx: 120, cy: 130, z: 1.25, lines: 0, hand: 0 },
};
export const BEATS = chain(START, [
  ['船靠岸的时候天快黑了', 'street', 8, { cx: 250, cy: 156, z: 1.1, x: 306, knock: 1 }],
  ['屋里坐满了人', 'room', 7, { cx: 190, cy: 160, z: 1.05 }],
  ['把灯挪近，站起来念', 'room', 7, { cx: 236, cy: 150, z: 1.5, up: 1 }],
  ['朗读这预言的话的人', 'roll', 7, { cx: 190, cy: 126, z: 1.45 }],
  ['年轻人愣了一下', 'room', 6, { cx: 250, cy: 138, z: 2.2, up: 1, start: 1 }],
  ['这封信是给七个教会的', 'names', 8, { cx: 210, cy: 146, z: 1.05, lit: 7 }],
  ['老人的笔就停不下来', 'page', 7, { cx: 116, cy: 132, z: 1.3, lines: 0.62, hand: 1 }],
  ['看哪，他驾着云来了', 'sky', 8, { cx: 200, cy: 142, z: 0.95, come: 1 }],
  ['我是阿拉法', 'first', 8, { cx: 200, cy: 128, z: 0.85, a: 1 }],
  ['后排有个老妇人问', 'room', 7, { cx: 96, cy: 150, z: 1.5, up: 1, old: 1 }],
  ['我约翰是你们的弟兄', 'strait', 8, { cx: 90, cy: 170, z: 0.85 }],
  ['天晴的早晨', 'isle', 8, { cx: 120, cy: 146, z: 1.15, x: 176 }],
  ['他听说他们也在受苦', 'isle', 7, { cx: 168, cy: 160, z: 1.9, x: 168 }],
  ['他有话要对他们说', 'isle', 7, { cx: 110, cy: 176, z: 1.3, x: 132 }],
  ['有一天，他又站在那里', 'sunday', 7, { cx: 150, cy: 156, z: 1.25 }],
  ['我在灵里', 'sunday', 7, { cx: 90, cy: 190, z: 1.7, still: 1 }],
  ['他背后有人说话', 'sunday', 6, { cx: 226, cy: 140, z: 1, still: 1, call: 0.7 }],
  ['他背后只有一面岩壁', 'sunday', 7, { cx: 330, cy: 130, z: 1.15, still: 1, call: 1 }],
  ['接着是七个名字', 'names', 8, { cx: 200, cy: 144, z: 1.5, lit: 7 }],
  ['约翰攥紧手杖', 'sunday', 6, { cx: 190, cy: 160, z: 1.8, still: 1, call: 1, turn: 1 }],
  ['岩壁不见了', 'lamps', 7, { cx: 150, cy: 150, z: 0.72 }],
  ['有一位好像人子的', 'lamps', 7, { cx: 190, cy: 160, z: 0.95, one: 1 }],
  ['长袍垂到脚', 'lamps', 7, { cx: 206, cy: 176, z: 1.7, one: 1 }],
  ['他的眼睛像火焰', 'lamps', 7, { cx: 206, cy: 140, z: 1.35, one: 1.1, blaze: 0.4 }],
  ['他右手拿着七颗星', 'lamps', 7, { cx: 250, cy: 156, z: 1.9, one: 1.1, stars: 1, blaze: 0.4 }],
  ['像太阳尽力照耀时那样发光', 'lamps', 7, { cx: 170, cy: 150, z: 0.95, one: 1.5, stars: 1, blaze: 1 }],
  ['手杖先倒下去', 'lamps', 7, { cx: 130, cy: 186, z: 1.25, one: 1.2, stars: 1, blaze: 0.6, fall: 1 }],
  ['他的脸贴着地', 'down', 6, { cx: 116, cy: 218, z: 2.4 }],
  ['有一只手放在他身上', 'down', 7, { cx: 140, cy: 200, z: 1.7, hand: 1 }],
  ['不要怕。」', 'down', 6, { cx: 114, cy: 214, z: 2.6, hand: 1 }],
  ['直到永永远远', 'down', 8, { cx: 170, cy: 180, z: 1.3, hand: 1, keys: 1 }],
  ['所以，把你看见的', 'down', 7, { cx: 180, cy: 180, z: 1.15, hand: 0.6, keys: 0, up: 0.2, stars: 1 }],
  ['老人撑着地', 'after', 7, { cx: 130, cy: 180, z: 1.6, up: 1 }],
  ['七颗星是七个教会的使者', 'after', 7, { cx: 250, cy: 150, z: 1.25, up: 1, warm: 0.5 }],
  ['七个灯台，就是对岸的那七处', 'after', 9, { cx: 190, cy: 150, z: 0.72, up: 1, warm: 1 }],
  ['约翰在石板前坐下', 'write', 7, { cx: 262, cy: 180, z: 1.7, dip: 1 }],
  ['要写给谁', 'page', 8, { cx: 130, cy: 112, z: 1.6, lines: 0.05, hand: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, FOLKS), R = patmosStage(S, K), { X, A } = R, { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, oil } = S;
  const john = (x, y, o) => person('johnold', x, y, o);
  const stick = (x, y, h) => limb([[x, y], [x + 1, y - h]], '#7a5232', 3.2);
  const cloud = (x, y, k, a, now) => { for (const [u, w, r] of [[-60, 6, 34], [-24, -10, 42], [22, -4, 46], [62, 8, 32], [0, 14, 60]]) oval(x + u * k + Math.sin(now * 0.4 + u) * 2, y + w * k, r * k * 1.3, r * k * 0.52, `rgba(255,250,240,${a})`); };
  /** 躺倒的一位与光：仆倒以后的近景用 */
  const stage = (v, now, o = {}) => { R.lamps(v, now, o); };
  const floorStick = () => limb([[38, 262], [104, 268]], '#7a5232', 3.4);

  return {
    street({ s, now, p }) {
      const v = cam(p, now); A.street(v, now, { time: 'dusk', lit: 1, temple: 0, open: ramp(s, 5.6, 7.4) });
      lens(v, 1, () => { const go = p.x < 300 && p.x > 44, y = STREET.floor - cl((p.x - 236) / 60) * 28; person('courier', p.x, y, { step: go ? now * 6 : null, h1: p.knock > 0.95 ? [24, -76 + Math.max(0, Math.sin(now * 9)) * 4] : [15, -56], h2: [13, -52] }); box(p.x - 2, y - 66, 19, 15, '#a8895a', 5); limb([[p.x - 1, y - 59], [p.x + 16, y - 58]], '#6b4a30', 1.8); });
    },
    room({ now, p }) {
      const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 1, temple: 0 });
      lens(v, 1, () => {
        const F = UPPER.floor, sit = (w, x, f, o = {}) => person(w, x, F + 4, { face: f, sit: 1, seat: 10, legs: 'cross', k: 0.94, ...o });
        sit('man2', -30, 1); sit('woman2', 8, 1, { nod: 0.05 }); if (p.old < 0.04) sit('grandma', 50, 1); else person('grandma', 50, F + 4, { sit: 1 - p.old, seat: lerp(24, 10, 1 - p.old), h1: [lerp(16, 24, p.old), lerp(-40, -74, p.old) + Math.sin(now * 3) * 2 * p.old] }); sit('man', 92, 1); sit('child', 128, 1, { k: 0.7 }); sit('elder', 330, -1, { nod: 0.08 }); sit('woman', 372, -1); sit('servant', 414, -1); sit('man', 458, -1);
        box(278, F - 34, 34, 34, '#7a5236', 3); oil(295, F - 34, 1.4, now, 1); glow(276, F - 70, 110, 0.4);
        const u = p.up, h = p.start; person('reader', 246, F + 4, { face: -1, sit: 1 - u, seat: lerp(24, 10, 1 - u), nod: lerp(0.24, -0.02, h), h1: [24, lerp(-30, -62, u)], h2: [20, lerp(-28, -58, u)], breath: h * 1.5 });
        A.scroll(222, F + 4 - lerp(30, 63, u), 0.74, 0.7);
      });
    },
    /** 念的人手里的书卷，灯在旁边 */
    roll({ now, p }) { const v = cam(p, now); wash(['#3a2836', '#5d3f3c', '#7a5240']); lens(v, 1, () => { glow(360, 60, 240, 0.6); R.A.scroll(190, 128, 5.4, 0.85, Math.sin(now * 0.8) * 0.012); const sk = '#b57c55'; for (const s of [-1, 1]) { limb([[190 + s * 170, 330], [190 + s * 132, 184]], '#c9703f', 40); limb([[190 + s * 134, 190], [190 + s * 122, 158]], sk, 19); oval(190 + s * 118, 148, 16, 19, sk); for (let n = 0; n < 4; n++) limb([[190 + s * 122, 136 + n * 8], [190 + s * 98, 134 + n * 8]], sk, 7.4); } oil(362, 116, 2.2, now, 1); }); },
    sky({ now, p }) {
      const v = cam(p, now), q = p.come; S.sky('dawn', v, now, { sun: null, hills: ['#8a7a96', '#6f6484'], y: 236 });
      lens(v, 0.7, () => { const y = lerp(-40, 92, q); glow(200, y, 230, 0.8, '255,244,214'); for (let n = 0; n < 14; n++) { const t = n * 0.449 + now * 0.02; poly([[200, y], [200 + Math.cos(t) * 420, y + Math.sin(t) * 420], [200 + Math.cos(t + 0.09) * 420, y + Math.sin(t + 0.09) * 420]], 'rgba(255,244,214,.13)'); } cloud(200, y + 48, 1.1, 0.22, now); R.the(200, y + 44, now, { h: 92 }); cloud(112, y + 56, 0.62, 0.42, now + 1); cloud(292, y + 58, 0.66, 0.42, now + 2); cloud(204, y + 64, 0.6, 0.6, now); });
      lens(v, 0.3, () => cloud(-60, 60, 1.1, 0.3, now)); lens(v, 1, () => { S.flat(226, '#54496a'); A.crowd(-420, 820, 236, 46, now, { k: 1, time: 'dusk', arms: 0.35, face: 0, spread: 20 }); });
    },
    /** 首先的与末后的：一片天从夜到日出，横着铺开 */
    first({ now, p }) { const v = cam(p, now); const q = g.createLinearGradient(-300, 0, 700, 0); for (const [o, c] of [[0, '#0d1236'], [0.35, '#40408a'], [0.55, '#c98a9a'], [0.75, '#f6c890'], [1, '#fff0c8']]) q.addColorStop(o, c); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); lens(v, 0.3, () => { g.save(); g.beginPath(); g.rect(-1600, -400, 1800, 900); g.clip(); S.stars(1, now); g.restore(); }); lens(v, 0.6, () => { glow(356, 196, 260, p.a, '255,246,214'); oval(356, 208, 44, 44, '#fff3cc'); R.star(64, 40, 8, p.a, now); }); lens(v, 0.8, () => { for (let k = 0; k < 4; k++) { const c = ['rgba(80,84,140,.75)', 'rgba(66,70,126,.8)', 'rgba(52,56,108,.85)', 'rgba(40,44,90,.92)'][k]; box(-1700, 216 + k * 13, 3800, 900, c); S.sea(k, now, { base: 206, c }); } }); },
    names({ s, now, p }) { const v = cam(p, now); R.strait(v, now, { time: 'dusk', lit: p.lit }); },
    strait({ now, p }) { const v = cam(p, now); R.strait(v, now, { time: 'day', lit: 0 }); lens(v, 1, () => { john(24, 244, { k: 0.3, face: 1 }); }); },
    isle({ now, p }) { const v = cam(p, now), go = p.x > 180 || (p.x < 164 && p.x > 134); R.isle(v, now, { time: 'day' }); lens(v, 1, () => { const x = p.x; john(x, ISLE.floor + 2, { face: -1, step: go ? now * 3.4 : null, lean: 0.12, nod: go ? 0.12 : 0, h1: [22, -46] }); stick(x - 23, ISLE.floor + 3, 58); }); },
    sunday({ now, p }) {
      const v = cam(p, now), c = p.call; R.isle(v, now, { time: 'dawn', still: p.still }); lens(v, 1, () => {
        if (c > 0.01) { glow(400, 130, 260, 0.75 * c, '255,240,200'); for (let n = 0; n < 9; n++) { const y = 60 + n * 19, u = (((now * 0.5 + n * 0.31) % 1) + 1) % 1; limb([[380 - u * 170, y + Math.sin(n) * 9], [346 - u * 200, y + Math.sin(n) * 9 + 1]], `rgba(255,248,220,${0.8 * c * Math.sin(Math.PI * u)})`, 2.6); } }
        const t = p.turn > 0.5 ? 1 : -1; john(150, ISLE.floor + 2, { face: t, lean: 0.08, nod: p.still && !p.turn ? -0.02 : 0, h1: [22, -46], h2: p.turn > 0.5 ? [16, -58] : null, rim: c * 0.5, rimC: '255,236,190' }); stick(150 + t * 23, ISLE.floor + 3, 58);
      });
    },
    lamps({ now, p }) {
      const v = cam(p, now), f = p.fall; stage(v, now); lens(v, 1, () => {
        if (p.blaze > 0.02) glow(LAMPS.mid, 170, 420, 0.75 * p.blaze, '255,246,216'); R.the(LAMPS.mid, LAMPS.floor, now, { a: cl(p.one), bright: 1.2 * p.one, h: 128, ...(p.stars > 0.02 ? { to: [262, 160], grip: p.stars } : {}) });
        if (p.one > 0.4) { const u = cl(p.one * 1.4 - 0.4); glow(LAMPS.mid, 172, 20, 0.4 * u, '255,206,110'); glow(LAMPS.mid, 246, 26, 0.6 * u, '255,160,80'); }
        if (p.stars > 0.02) R.seven(264, 150, now, p.stars);
        if (f < 0.02) { john(56, 256, { lean: -0.05 - 0.12 * p.blaze, nod: -0.05, h1: [22, -48], h2: p.blaze > 0.3 ? [18, lerp(-60, -90, p.blaze)] : null, rim: 0.4 * cl(p.one), rimC: '255,246,220' }); stick(79, 257, 58); } else { A.bowing('johnold', 56, 256, cl(f * 1.15)); const r = cl(f * 1.6); put(79, 258, 1, () => limb([[0, 0], [0, -58]], '#7a5232', 3.2), r * 1.5); }
      });
    },
    down({ now, p }) {
      const v = cam(p, now); stage(v, now); lens(v, 1, () => { glow(220, 180, 260, 0.4, '255,246,216'); R.the(220, 250, now, { h: 118, lean: -0.2 * p.hand, to: [104, 234], grip: p.hand }); if (p.stars > 0.02) R.seven(276, 168, now, p.stars);
        if (p.keys > 0.02) fade(p.keys, () => { glow(276, 170, 50, 0.7); for (const [x, y, r] of [[270, 176, 0.25], [286, 172, -0.2]]) put(x, y, 1, () => { g.beginPath(); g.ellipse(0, -10, 6, 7, 0, 0, 6.283); g.strokeStyle = '#f0c04a'; g.lineWidth = 3.4; g.stroke(); limb([[0, -3], [0, 21]], '#f0c04a', 3.4); limb([[0, 20], [7, 20]], '#f0c04a', 3.2); limb([[0, 13], [6, 13]], '#f0c04a', 3.2); }, r); });
        A.bowing('johnold', 60, 256, 1 - 0.25 * p.up, { rim: 0.35, rimC: '255,246,220' }); limb([[24, 270], [92, 276]], '#7a5232', 3.4);
      });
    },
    after({ now, p }) {
      const v = cam(p, now); R.lamps(v, now, { warm: 1 }); lens(v, 1, () => { if (p.warm > 0.02) for (const [x, y, h] of R.SPOTS) { glow(x, y - 20, 50, 0.35 * p.warm, '255,214,140'); for (let n = 0; n < 4; n++) fade(p.warm, () => A.little(x - 21 + n * 14, y + 10 + (n % 2) * 4, 0.72, ['#c9b48a', '#8f9fae', '#b87a5a', '#8a9f70'][n], { face: n > 1 ? -1 : 1, wrap: n % 2 ? '#e2d6bb' : null })); }
        R.the(206, 246, now, { h: 124, to: [262, 160], grip: 1 }); R.seven(264, 150, now, 1); const u = p.up; if (u < 0.97) A.bowing('johnold', 40, 258, 0.75 * (1 - u)); else X.kneel('johnold', 40, 258, { nod: -0.08, rim: 0.35, rimC: '255,246,220' }); limb([[-26, 270], [42, 276]], '#7a5232', 3.4); });
    },
    write({ now, p }) { const v = cam(p, now); R.isle(v, now, { time: 'dawn', still: 0.6 }); lens(v, 1, () => { glow(180, 140, 220, 0.3, '255,246,216'); john(ISLE.seat, 246, { sit: 1, seat: 18, lean: 0.2, nod: 0.2, h1: p.dip > 0.5 ? [54 + Math.sin(now * 1.4) * 3, -42] : [40, -36], h2: [34, -34] }); R.desk(now, { open: cl(p.dip * 1.6), time: 'dawn' }); limb([[ISLE.seat + 54, 200], [ISLE.seat + 64, 188]], '#c99a5a', 2.4); limb([[206, 246], [212, 190]], '#7a5232', 3.2); }); },
    page({ now, p }) { const v = cam(p, now); R.page(v, now, { lines: p.lines, hand: p.hand, light: 0.7, time: 'dawn' }); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
