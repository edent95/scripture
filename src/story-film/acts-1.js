// 《使徒行传》第 1 章，「讲成故事」的写法：彼得要一个日子，得到的是「等」；空出来的一个位置补上了，人还在等。
// 人是平涂的（people.js），长相在 bible-stage.js 和 acts-stage.js，楼上的屋子也在 acts-stage.js。耶稣只画一道光；两个穿白衣的也只画两道冷一点的光。犹大的死不画，只画一块空地。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ACTS_FOLK, UPPER, actsStage } from './acts-stage.js';
import { GOSPEL_FOLK } from './gospel-stage.js';

const MORE = {
  bart: GOSPEL_FOLK.bartholomew,
  james2: GOSPEL_FOLK.jamesalph,
  zealot: GOSPEL_FOLK.simonz,
  judasj: GOSPEL_FOLK.thaddaeus,
  maid: { ...ACTS_FOLK.rhoda, top: '#8a6f9a', cloth: '#8a6f9a', shade: '#6a5378', sash: '#e2c88f', wrap: '#d8cbe0', band: '#6a5378' },
  judas: GOSPEL_FOLK.judas,
  baptist: { ...ACTS_FOLK.lame, top: '#8a6444', cloth: '#8a6444', shade: '#6a4b32', sash: '#3f2c24', hair: '#2a1c1a', beard: '#2a1c1a' },
  writer: { ...ACTS_FOLK.citizen, skin: '#a56b45', hair: '#5a4a40', beard: '#5a4a40', top: '#cfd3cc', cloth: '#cfd3cc', shade: '#a6aba4', sash: '#5f7f6f', edge: '#e8cf9a' },
};
const START = {
  desk: { cx: 200, cy: 150, z: 1.2, roll: 0.1 },
  lake: { cx: 200, cy: 140, z: 0.85, leave: 0 },
  hide: { cx: 200, cy: 150, z: 1.1, light: 0, up: 0 },
  meal: { cx: 200, cy: 150, z: 1, give: 0 },
  mealLate: { cx: 170, cy: 176, z: 1.6, give: 1 },
  river: { cx: 200, cy: 150, z: 0.9, dip: 0 },
  hill: { cx: 200, cy: 130, z: 0.8, step: 0, rise: 0, cloud: 0, up: 0, men: 0, go: 0, shade: 0, still: 0 },
  hillLate: { cx: 200, cy: 130, z: 0.8, step: 1, rise: 1, cloud: 1, up: 1, men: 0, go: 0, shade: 0, still: 1 },
  wall: { cx: 200, cy: 130, z: 1 },
  far: { cx: 200, cy: 150, z: 1.3 },
  road: { cx: 260, cy: 140, z: 0.9, x: 300 },
  room: { cx: 160, cy: 150, z: 1, x: -130, count: 0, sit: 0, n: 0, head: 0 },
  rise: { cx: 200, cy: 140, z: 0.8, up: 0, bow: 0, turn: 0 },
  talk: { cx: 200, cy: 150, z: 1.05, up: 1, bow: 0, turn: 0 },
  grove: { cx: 220, cy: 140, z: 0.9, x: 430 },
  yard: { cx: 200, cy: 150, z: 1.1, turn: 0 },
  field: { cx: 200, cy: 140, z: 1 },
  pick: { cx: 200, cy: 140, z: 0.85, two: 0, look: 0, pray: 0, sit: 0 },
  pickLate: { cx: 200, cy: 150, z: 1.05, two: 1, look: 0, pray: 0, sit: 0 },
  jar: { cx: 200, cy: 190, z: 1.9, shake: 0, fall: 0 },
  twelve: { cx: 200, cy: 150, z: 1, count: 0 },
};
export const BEATS = chain(START, [
  ['铺开了一卷新的', 'desk', 7, { cx: 206, cy: 176, z: 1.7, roll: 1 }],
  ['他原来在湖上打鱼', 'lake', 8, { cx: 190, cy: 150, z: 1.15, leave: 1 }],
  ['他们躲在屋里', 'hide', 7, { cx: 180, cy: 170, z: 1.45 }],
  ['耶稣活着回来见他们', 'hide', 8, { cx: 210, cy: 150, z: 1, light: 1, up: 1 }],
  ['有一天他们一同吃饭', 'meal', 7, { cx: 190, cy: 164, z: 1.35, give: 1 }],
  ['不要离开耶路撒冷', 'meal', 7, { cx: 236, cy: 150, z: 1.05 }],
  ['约翰是用水施洗', 'river', 8, { cx: 200, cy: 160, z: 1.25, dip: 1 }],
  ['手里的饼没有动', 'mealLate', 7, { cx: 146, cy: 196, z: 2.5 }],
  ['耶路撒冷就在对面', 'hill', 8, { cx: 200, cy: 112, z: 0.72 }],
  ['城墙上站着罗马兵', 'wall', 7, { cx: 214, cy: 112, z: 1.35 }],
  ['终于有人问出来了', 'hill', 6, { cx: 120, cy: 160, z: 1.35 }],
  ['往前站了半步', 'hill', 6, { cx: 172, cy: 158, z: 2, step: 1 }],
  ['父凭自己的权柄', 'hill', 7, { cx: 224, cy: 148, z: 1.35 }],
  ['然后呢', 'far', 8, { cx: 200, cy: 120, z: 0.75 }],
  ['看了看身边的人', 'hill', 6, { cx: 90, cy: 160, z: 1.6 }],
  ['话刚说完', 'hill', 6, { cx: 220, cy: 110, z: 1, rise: 0.4, up: 0.6 }],
  ['高过了橄榄树', 'hill', 7, { cx: 230, cy: 20, z: 0.95, rise: 0.85, up: 1, cloud: 0.4 }],
  ['把他接走', 'hill', 7, { cx: 236, cy: -44, z: 1.25, rise: 1, cloud: 1 }],
  ['草地上空了', 'hillLate', 6, { cx: 232, cy: 214, z: 1.9 }],
  ['十一个人仰着头', 'hillLate', 7, { cx: 180, cy: 146, z: 1.45, shade: 1 }],
  ['为什么站着望天呢', 'hillLate', 6, { cx: 252, cy: 140, z: 1.05, men: 1 }],
  ['彼得回过头', 'hillLate', 6, { cx: 226, cy: 150, z: 1.6, shade: 0, up: 0, men: 1 }],
  ['又看了一眼那片草地', 'hillLate', 7, { cx: 120, cy: 130, z: 0.8, go: 1, men: 0 }],
  ['这一公里', 'road', 8, { cx: 160, cy: 150, z: 1.1, x: 130 }],
  ['把门关上', 'room', 7, { cx: -60, cy: 160, z: 1.35, x: -104 }],
  ['他数了数人', 'room', 8, { cx: 240, cy: 164, z: 1.05, x: 60, count: 1 }],
  ['从前是十二个', 'room', 6, { cx: 246, cy: 212, z: 2, count: 0 }],
  ['耶稣的母亲马利亚', 'room', 7, { cx: 380, cy: 168, z: 1.35, sit: 1 }],
  ['一天过去了', 'room', 8, { cx: 200, cy: 130, z: 0.85, n: 1 }],
  ['那个空着的位置，彼得每天', 'room', 7, { cx: 154, cy: 186, z: 1.95, head: 1 }],
  ['在他们中间站了起来', 'rise', 7, { cx: 200, cy: 150, z: 1.05, up: 1 }],
  ['他要讲一个人', 'talk', 6, { cx: 200, cy: 150, z: 1.9 }],
  ['人从树中间过来', 'grove', 8, { cx: 170, cy: 160, z: 1.2, x: 230 }],
  ['他本来算在我们当中', 'talk', 6, { cx: 226, cy: 150, z: 1.35 }],
  ['买了一块地', 'field', 7, { cx: 200, cy: 170, z: 1.35 }],
  ['念出两句古诗', 'talk', 6, { cx: 190, cy: 160, z: 2.2, bow: 1 }],
  ['屋里的人都转过头', 'talk', 7, { cx: 280, cy: 180, z: 1.45, turn: 1, bow: 0 }],
  ['大家低声商量', 'pick', 6, { cx: 150, cy: 180, z: 1.45 }],
  ['推出来两个', 'pick', 7, { cx: 240, cy: 150, z: 1.1, two: 1 }],
  ['又看看那个', 'pick', 6, { cx: 230, cy: 142, z: 1.7, look: 1 }],
  ['他们低下头祷告', 'pick', 7, { cx: 210, cy: 156, z: 1.15, pray: 1, look: 0.5 }],
  ['罐子摇了几下', 'jar', 8, { cx: 214, cy: 208, z: 2.3, shake: 1, fall: 1 }],
  ['在那个空位置上坐下来', 'pickLate', 7, { cx: 246, cy: 172, z: 1.4, pray: 0, sit: 1 }],
  ['彼得数了一遍', 'twelve', 7, { cx: 200, cy: 160, z: 1.1, count: 1 }],
  ['窗帘一动也不动', 'twelve', 6, { cx: 290, cy: 110, z: 2, count: 0 }],
  ['他们接着等', 'twelve', 8, { cx: 200, cy: 130, z: 0.75 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...ACTS_FOLK, ...MORE }), A = actsStage(S, K), { poly, limb, box, oval, glow, lens, person, blaze, cam, flat, sky, tree, rock, oil, put } = S;
  const last = {}, gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.14 : null; };
  const br = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.7;
  const SITF = { sit: 1, seat: 14, legs: 'cross' }, F = UPPER.floor;
  /** 盘腿坐在地上，q 0 站着 → 1 坐下 */
  const settle = (who, x, y, q, o = {}) => person(who, x, y, { sit: q, seat: lerp(24, 14, q), legs: q > 0.5 ? 'cross' : 'front', lean: 0.3 * Math.sin(Math.PI * q), ...o });
  const cushion = (x, y, k = 1, night = 0) => put(x, y, k, () => { oval(0, 0, 25, 6.5, 'rgba(40,20,30,.28)'); oval(0, -4, 23, 7, night ? '#3f5872' : '#4f7899'); oval(0, -6.4, 19, 4.6, night ? '#577490' : '#7199b8'); });
  /** 围坐的一圈，空位置在 GAP。[名字, x, y, 朝向] */
  const GAP = [252, 250], RING = [['james', -22, 246, 1], ['andrew', 24, 243, 1], ['john', 104, 242, 1], ['thomas', 304, 242, -1], ['matthew', 350, 243, -1], ['philipA', 396, 246, -1], ['bart', -4, 272, 1], ['james2', 58, 274, 1], ['zealot', 332, 274, -1], ['judasj', 380, 272, -1]];
  const ring = (now, { nod = 0.12, night = 0 } = {}) => { for (const [w, x, y, f] of RING) { if (y > 260) continue; person(w, x, y, { face: f, ...SITF, nod: nod + (RN[Math.abs(x)] - 0.5) * 0.12, breath: br(now, x) }); } };
  const ringFront = (now, { nod = 0.12 } = {}) => { for (const [w, x, y, f] of RING) if (y > 260) person(w, x, y, { face: f, ...SITF, nod: nod + (RN[Math.abs(x)] - 0.5) * 0.12, breath: br(now, x) }); };
  const others = (now, nod = 0.16) => { for (const [w, x, y, f] of [['mary', 452, 244, -1], ['woman', 494, 246, -1], ['woman2', 536, 244, -1], ['jbrother', -72, 246, 1]]) person(w, x, y, { face: f, ...SITF, nod, h1: [22, -36], h2: [20, -33], breath: br(now, x) }); };

  // ── 山上 ──
  const olive = (x, y, k) => tree(x, y, k, '#7f9468', '#64794f');
  function mount(p, now) {
    const v = cam(p, now); sky('day', v, now, { sun: [60, -10, 15], hills: ['#a9a08e', '#968a72'], y: 172 });
    lens(v, 0.34, () => { box(-1500, 172, 3400, 400, '#b59c74'); A.holy(236, 172, 0.92); for (let n = -14; n < 20; n++) A.block(n * 58, 192, 54, 20 + RN[n + 40] * 22, { c: n % 2 ? '#d6bf97' : '#c9ad82', dome: n % 4 === 0, seed: n + 20 }); box(-1500, 188, 3400, 12, '#dcc597'); for (let n = -50; n < 60; n++) box(n * 30, 183, 16, 7, '#dcc597'); });
    lens(v, 0.6, () => { poly([[-1500, 222], [-300, 206], [120, 214], [420, 204], [900, 212], [1900, 200], [1900, 900], [-1500, 900]], '#8f9560'); for (const [x, k] of [[-210, 0.6], [-90, 0.5], [20, 0.44], [420, 0.5], [520, 0.62], [680, 0.6]]) olive(x, 214, k); });
    lens(v, 1, () => { flat(226, '#a3a567'); box(-1600, 226, 3600, 3, 'rgba(80,90,50,.35)'); for (let n = 0; n < 60; n++) { const x = -500 + RN[n] * 1400, y = 236 + RN[n + 70] * 60; limb([[x, y], [x + 3, y - 6]], '#8a9150', 1.6); limb([[x + 4, y], [x + 4, y - 7]], '#bcbd7c', 1.6); } for (const [x, k] of [[-150, 1.25], [430, 1.15], [560, 1.3], [-300, 1.1]]) olive(x, 236, k); });
    return v;
  }
  const BACK = [['thomas', 20, 236], ['bart', -36, 238], ['philipA', 62, 235], ['matthew', 330, 236], ['james2', 372, 238], ['judasj', -78, 242]], FRONT = [['andrew', -4, 250], ['james', 44, 252], ['john', 94, 249], ['zealot', 352, 252]];
  function hill({ now, p }) {
    const v = mount(p, now), u = p.up, f = p.go, ly = 236 - p.rise * 330, st = p.rise;
    lens(v, 1, () => {
      const who = (w, x, y) => { const gx = x - 330 * f, r = gait('h' + w, gx), left = f > 0.03 ? -1 : x < 236 ? 1 : -1; person(w, gx, y, { face: left, step: r, nod: f > 0.03 ? 0.2 : -0.5 * u, lean: -0.07 * u * (1 - f), breath: br(now, x) }); };
      for (const q of BACK) who(...q);
      if (p.still < 0.5) { if (st > 0.02) glow(236, 240, 46, 0.4 * (1 - st), '255,240,200'); A.risen(236, ly, 1 - 0.85 * ramp(p.cloud, 0.75, 1), now, lerp(108, 96, st), cl(1 - st * 6)); }
      const c = p.cloud; if (c > 0.02) { const cx = 236 + (p.still > 0.5 ? 10 : lerp(170, 0, c)), a = 0.96 * cl(c * 1.6); g.save(); g.globalAlpha *= a; for (const [dx, dy, rx, ry, q] of [[-54, 12, 50, 18, '#e9e4da'], [52, 14, 56, 18, '#e9e4da'], [0, 8, 66, 24, '#f3efe6'], [-24, -6, 36, 22, '#fbf8f0'], [24, -10, 32, 20, '#fbf8f0'], [2, 22, 70, 13, '#d9d6d2']]) oval(cx + dx + Math.sin(now * 0.3) * 4, -132 + dy, rx, ry, q); g.restore(); glow(cx, -126, 120, 0.3 * c, '255,246,214'); }
      const m = p.men; if (m > 0.02) for (const x of [292, 322]) { glow(x, 180, 70, 0.4 * m, '226,238,255'); g.save(); g.translate(x, 184); g.scale(0.2, 1); glow(0, 0, 74, 0.95 * m, '248,252,255'); glow(0, 0, 60, 0.8 * m, '255,255,255'); g.restore(); }
      for (const q of FRONT) who(...q);
      // 彼得
      const px = lerp(142, 160, p.step) - 330 * f * 0.86, sh = p.shade, r = gait('hp', px), back = p.men > 0.5 && p.up < 0.5;
      person('peter', px, 252, { face: f > 0.03 ? -1 : 1, step: r, nod: f > 0.03 ? 0.22 : lerp(back ? 0 : 0.02, -0.52, u), lean: f > 0.03 ? 0 : -0.07 * u + 0.05 * p.step * (1 - u), h1: sh > 0.05 ? [lerp(8, 17, sh), lerp(-42, -99, sh)] : null, breath: br(now) });
    });
  }

  function room({ now, p }) {
    const v = cam(p, now), n = p.n, nt = n > 0.5, dark = n > 0.02 && n < 0.98 ? 1 - Math.abs(n - 0.5) * 2 : 0; A.upper(v, now, { time: nt ? 'night' : 'day', lit: nt ? cl((n - 0.55) * 3) : 0 });
    lens(v, 1, () => {
      ring(now, { nod: 0.14 + 0.12 * n }); cushion(...GAP, 1, nt); if (p.sit > 0.02 || n > 0) others(now); else others(now, 0.1);
      const s = p.x > 30 ? 1 : 0, st = gait('room', p.x), c = p.count; // 彼得：关门 → 走进来 → 坐下
      if (p.sit > 0.02 || n > 0.02) settle('peter', lerp(60, 158, p.sit), lerp(248, 250, p.sit), p.sit, { nod: lerp(0.24, -0.04, p.head), breath: br(now) }); else person('peter', p.x, 246, { face: s || p.x > -100 ? 1 : -1, step: st, h1: p.x < 0 ? [24, -62] : c > 0.05 ? [lerp(8, 34, c), lerp(-42, -66 + Math.sin(now * 3) * 2, c)] : null, breath: br(now) });
      if (p.x < 0) { box(UPPER.door - 29, 104, 58 * ramp(p.x, -132, -108), 126, '#8a5c3c'); limb([[UPPER.door - 29, 140], [UPPER.door - 29 + 58 * ramp(p.x, -132, -108), 140]], '#6b452f', 3); }
      ringFront(now, { nod: 0.14 + 0.12 * n });
    });
    if (dark) A.dim(0.55 * dark);
  }

  // ── 一百二十个人 ──
  const BK = [['man', -96], ['woman2', -58], ['andrew', -20], ['elder', 18], ['woman', 56], ['man2', 94], ['philipA', 302], ['mary', 340], ['jbrother', 378], ['woman2', 416], ['man', 454], ['elder', 492]];
  const packed = (now, turn = 0, nod = 0.02) => {
    // 最后一排只看得见肩膀和头
    for (let q = 0; q < 24; q++) { const x = -330 + q * 46 + (q % 2) * 6, c = ['#b9a47c', '#8a7a9a', '#a5653f', '#7a8f5a', '#5a8a94', '#c9a26a'][q % 6], w = [null, '#e0d4ba', null, '#c9d2d8', '#d9b0a0'][q % 5], f = x < 200 ? 1 : -1; if (Math.abs(x - 200) > 26) put(x, 236, 0.92, () => { g.beginPath(); g.moveTo(-15, 0); g.quadraticCurveTo(-15, -44, -4, -47); g.lineTo(5, -47); g.quadraticCurveTo(14, -44, 14, 0); g.closePath(); g.fillStyle = c; g.fill(); const hy = -58 - br(now, q) * 0.6; limb([[0, -47], [1, hy]], '#8a563a', 7); oval(-2, hy - 1, 10.6, 11.2, w ?? '#2a1c1a'); poly([[-12, hy], [-3, hy + 6], [-5, hy + 17], [-14, hy + 13]], w ?? '#2a1c1a'); oval(2.4, hy + 1, 8.4, 9.6, q % 3 ? '#a26a44' : '#8a563a'); poly([[-9, hy - 3], [-4, hy - 10], [5, hy - 11.4], [11, hy - 5], [2, hy - 5.6], [-3, hy]], w ?? '#2a1c1a'); }, 0, f); }
    BK.forEach(([w, x], q) => { const f = turn > 0.5 ? (x < GAP[0] + 40 ? 1 : -1) : x < 200 ? 1 : -1; person(w, x, 246 + (q % 2) * 4, { k: 0.94, ...SITF, face: f, nod: nod + 0.1 * turn, breath: br(now, x) }); });
  };
  const sevenFront = (now, nod = 0) => { for (const [w, x, f] of [['james', -30, 1], ['john', 32, 1], ['thomas', 92, 1], ['matthew', 330, -1], ['bart', 384, -1], ['zealot', 440, -1]]) person(w, x, 274, { ...SITF, face: f, nod, breath: br(now, x) }); };

  function talk({ now, p }) {
      const v = cam(p, now); A.upper(v, now, { time: 'day' });
      lens(v, 1, () => { packed(now, p.turn); cushion(278, 258, 1.05); const u = p.up; settle('peter', 200, 252, 1 - u, { nod: 0.3 * p.bow, h1: u > 0.6 ? (p.bow > 0.05 ? [22, -58] : [26, -62 + Math.sin(now * 1.8) * 2]) : null, h2: p.bow > 0.05 ? [16, -56] : null, breath: br(now) }); if (p.bow > 0.4) A.scroll(222, 191, 0.7, 0.7); sevenFront(now, p.turn > 0.4 ? -0.02 : -0.12); });
    }
  function meal({ now, p }) {
    const v = cam(p, now); A.upper(v, now, { time: 'dusk', lit: 1 });
    lens(v, 1, () => { for (const [w, x, f] of [['james', 14, 1], ['john', 62, 1], ['andrew', 336, -1], ['thomas', 382, -1], ['philipA', 428, -1]]) person(w, x, 244, { ...SITF, face: f, breath: br(now, x) });
      A.risen(246, 246, 0.95, now, 112); const q = p.give; person('peter', 124, 250, { ...SITF, nod: 0.14, h1: [lerp(24, 33, q), lerp(-34, -46, q)], h2: [lerp(20, 27, q), lerp(-28, -44, q)], breath: br(now) });
      A.table(214, 270, 210, 'dusk'); for (const [x, k] of [[150, 1], [262, 1.1], [300, 0.9]]) A.loaf(x, 247, k); S.jar(206, 248, 0.62, '#b8683c'); for (const x of [178, 230]) { box(x - 5, 238, 10, 9, '#c98a4a', 2); limb([[x - 5, 239], [x + 5, 239]], '#e9b478', 1.4); }
      A.loaf(lerp(240, 157, ramp(q, 0, 0.9)), lerp(214, 207, ramp(q, 0, 0.9)), 0.62); });
  }
  function pick({ now, p }) {
    const v = cam(p, now), t = p.two, y = p.pray, s = p.sit; A.upper(v, now, { time: 'day' });
    lens(v, 1, () => { packed(now, 0, 0.02 + 0.34 * y); if (s < 0.6) cushion(278, 258, 1.05); const lo = p.look;
      person('peter', 156, 252, { nod: 0.38 * y + 0.05 * lo, face: 1, h1: y > 0.05 ? [lerp(8, 20, y), lerp(-42, -60, y)] : null, h2: y > 0.05 ? [lerp(4, 18, y), lerp(-42, -57, y)] : null, breath: br(now) });
      const jx = lerp(420, 238, t) + 0, mx = lerp(470, 286, t) - 8 * s; if (t > 0.03) { person('justus', jx, 252, { face: s > 0.4 ? 1 : -1, step: gait('just', jx), nod: 0.3 * y + 0.12 * s, breath: br(now, 1) }); settle('matthias', mx, lerp(252, 254, s), s, { face: -1, step: s < 0.05 ? gait('matt', mx) : null, nod: 0.3 * y, breath: br(now, 2) }); }
      sevenFront(now, 0.3 * y - 0.06 + (t < 0.03 ? 0.05 * Math.sin(now * 1.6) : 0)); });
  }
  function yard({ now, p }) {
    // 大祭司家的院子，夜里：炭火，使女，彼得转过脸去
    const v = cam(p, now); sky('night', v, now, { hills: null, sun: [60, 10, 12] });
    lens(v, 0.7, () => { box(-1500, 60, 3400, 160, '#3a3452'); box(-1500, 52, 3400, 10, '#4b4366'); for (let n = -9; n < 14; n++) { box(n * 130 - 18, 110, 44, 110, '#241f3a'); box(n * 130 - 24, 102, 56, 9, '#4b4366'); } box(-1500, 214, 3400, 300, '#2a2542'); });
    lens(v, 1, () => { flat(228, '#352d48'); for (const x of [-60, 330]) A.pillar(x, 236, 260, 26, '#6a5f7c'); glow(236, 226, 150, 0.4, '255,160,90');
      person('tguard', 330, 240, { face: -1, h1: [24, -52], h2: [22, -46], breath: br(now) }); person('servant', 368, 242, { face: -1, breath: br(now, 2) });
      poly([[212, 232], [262, 232], [254, 246], [220, 246]], '#4a3a38'); blaze(237, 234, 38, 32, now);
      const t = p.turn; person('maid', 196, 244, { face: -1, h1: [lerp(16, 36, t), lerp(-46, -70, t)], breath: br(now, 1) });
      person('peter', lerp(132, 116, t), 246, { face: t > 0.5 ? -1 : 1, nod: 0.3 * t, h2: t < 0.5 ? null : [-20, -64], breath: br(now), step: gait('yard', lerp(132, 116, t)) }); });
  }

  return {
    desk({ now, p }) {
      const v = cam(p, now); S.wash(['#241c38', '#3a2a44', '#5a3f48'], -120, 230);
      lens(v, 0.7, () => { for (let n = -9; n < 14; n++) { box(n * 120 - 20, 40, 80, 76, '#4a3646', 2); for (let q = 0; q < 6; q++) oval(n * 120 - 8 + (q % 3) * 24, 66 + Math.floor(q / 3) * 26, 10, 10, q % 2 ? '#8a6a50' : '#9c7a58'); for (let q = 0; q < 6; q++) { const x = n * 120 - 8 + (q % 3) * 24, y = 66 + Math.floor(q / 3) * 26; limb([[x - 6, y + 2], [x - 1, y - 5], [x + 5, y - 1], [x + 2, y + 5], [x - 2, y + 1]], '#5a4038', 1.6); } } });
      lens(v, 1, () => {
        flat(236, '#4a3238'); person('writer', 140, 244, { sit: 1, seat: 26, lean: 0.24, nod: 0.24, h1: [54 + Math.sin(now * 1.6) * 5, -54], h2: [40, -50], breath: br(now) }); box(120, 216, 34, 28, '#6b452f', 2);
        for (const x of [178, 292]) box(x, 192, 7, 54, '#5a3a2a'); box(166, 186, 144, 8, '#8a5d3f', 2); limb([[168, 187], [308, 187]], '#b07f54', 1.6);
        const w = lerp(12, 66, p.roll); poly([[176, 186], [182, 178], [182 + w, 178], [180 + w, 186]], '#f0e2bd'); for (let n = 0; n < 5 * p.roll; n++) limb([[188 + n * 11, 180.5], [195 + n * 11, 180.5]], 'rgba(110,80,56,.5)', 1); for (let n = 0; n < 4 * p.roll; n++) limb([[187 + n * 11, 183.5], [193 + n * 11, 183.5]], 'rgba(110,80,56,.5)', 1);
        oval(179, 180, 5, 8, '#dcc694'); oval(180 + w, 180, 6, 9, '#dcc694'); limb([[194 + Math.sin(now * 1.6) * 5, 189], [204 + Math.sin(now * 1.6) * 5, 170]], '#e9dcc0', 2); oil(286, 186, 1.2, now); A.scroll(270, 181, 0.7, 0, 1.57);
      });
    },
    lake({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [90, 150, 18], hills: ['#8a7590', '#75648a'], y: 178 });
      lens(v, 0.6, () => { S.sea(0, now, { base: 182, c: '#7fa6b4' }); box(-1500, 210, 3400, 800, '#6b98aa'); });
      lens(v, 1, () => { S.sea(2, now, { base: 196, c: '#5a8a9e' }); box(-1600, 240, 3600, 800, '#5a8a9e');
        put(110 + Math.sin(now * 0.7) * 2, 232, 1, () => { poly([[-86, -26], [-66, -4], [58, -4], [84, -30], [62, 16], [-62, 16]], '#8a5436'); limb([[-86, -26], [-66, -4], [58, -4], [84, -30]], '#e0b060', 3.4); limb([[-68, 4], [66, 4]], '#6d3f28', 2.2); for (let n = 0; n < 7; n++) { limb([[-54 + n * 9, -16], [-60 + n * 11, 2]], '#d9c9a0', 1.3); limb([[-58, -14 + n * 2.6], [4, -14 + n * 2.6]], '#d9c9a0', 1.1); } oval(-58, -10, 6, 4, '#b8c4c8'); oval(-34, -14, 6, 3, '#b8c4c8'); }, Math.sin(now * 0.9) * 0.02);
        poly([[190, 240], [330, 226], [1900, 222], [1900, 900], [120, 900], [150, 262]], '#cfae7c'); poly([[190, 240], [330, 226], [1900, 222], [1900, 228], [330, 233], [196, 246]], '#e4cb9c');
        const x = lerp(216, 300, p.leave); person('peter', x, 246, { step: gait('lake', x), h1: [20, -56], breath: br(now) }); A.risen(364, 244, 1, now); });
    },
    hide({ now, p }) {
      const v = cam(p, now), a = p.light; A.upper(v, now, { time: 'night', lit: 0.12 + 0.5 * a, shut: 1 });
      lens(v, 1, () => { ring(now, { nod: lerp(0.36, -0.06, p.up) }); A.risen(246, 246, a, now, 116); person('peter', 160, 250, { ...SITF, lean: lerp(0.3, 0, p.up), nod: lerp(0.5, -0.14, p.up), h1: [lerp(24, 26, p.up), lerp(-50, -40, p.up)], breath: br(now) }); }); A.dim(0.32 * (1 - a));
    },
    meal, mealLate: meal,
    river({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 6, 15], hills: ['#c4ac88', '#b39a72'], y: 182 });
      lens(v, 0.6, () => { box(-1500, 190, 3400, 300, '#b9ab6e'); for (let n = -9; n < 14; n++) S.bush(n * 110 + 30, 200, 1.3, n % 2 ? '#6f8a55' : '#5d7a49'); });
      lens(v, 1, () => { flat(204, '#5f9aa6'); for (let n = 0; n < 24; n++) { const x = -300 + n * 44 + Math.sin(now + n) * 6, y = 210 + (n % 4) * 8; limb([[x, y], [x + 18, y]], 'rgba(232,246,246,.45)', 1.8); }
        for (const [w, x] of [['man2', 372], ['woman', 410], ['elder', 448]]) person(w, x, 212, { face: -1, breath: br(now, x) }); poly([[330, 212], [1900, 206], [1900, 240], [350, 226]], '#cdb27c');
        const q = p.dip, d = Math.sin(Math.PI * ramp(q, 0.15, 1)) * 26; person('baptist', 170, 268, { h1: [40, -58 + d * 0.8], h2: [34, -64 + d * 0.8], breath: br(now) }); person('man', 222, 268 + d, { face: -1, nod: 0.3, h1: [12, -58], h2: [9, -56] });
        flat(236, '#4f8b9a'); for (const x of [172, 220]) { g.beginPath(); g.ellipse(x, 237, 30 + Math.sin(now * 2) * 2, 4, 0, 0, 6.283); g.strokeStyle = 'rgba(236,248,248,.7)'; g.lineWidth = 1.8; g.stroke(); } for (let n = 0; n < 18; n++) { const x = -260 + n * 52 + Math.sin(now * 1.2 + n) * 7, y = 246 + (n % 4) * 9; limb([[x, y], [x + 22, y]], 'rgba(232,246,246,.4)', 2); }
        for (const x of [-20, 6, 420, 446]) for (let n = 0; n < 5; n++) limb([[x + n * 5, 262], [x + n * 6 + Math.sin(now + n) * 2, 214 - n * 4]], n % 2 ? '#5d8a55' : '#48734a', 2.6); });
    },
    hill, hillLate: hill,
    wall({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 6, 15], hills: null }); lens(v, 0.4, () => { box(-1500, 160, 3400, 400, '#d6bf97'); A.holy(140, 162, 1.2); });
      lens(v, 1, () => { box(-1600, 168, 3600, 900, '#d9c39a'); box(-1600, 160, 3600, 10, '#bda477'); for (let r = 0; r < 7; r++) { limb([[-1600, 192 + r * 22], [1900, 192 + r * 22]], 'rgba(110,80,56,.25)', 1.5); for (let n = -30; n < 38; n++) limb([[n * 54 + (r % 2) * 27, 170 + r * 22], [n * 54 + (r % 2) * 27, 192 + r * 22]], 'rgba(110,80,56,.2)', 1.5); }
        for (const [x, f] of [[-120, 1], [84, 1], [214, 1], [344, -1], [520, -1]]) { limb([[x + f * 17, 162], [x + f * 17, 30]], '#8a6444', 3.4); poly([[x + f * 17 - 4, 32], [x + f * 17, 16], [x + f * 17 + 4, 32]], '#c9ced4'); person('roman', x, 162, { face: f, h1: [17, -58], breath: br(now, x) }); g.beginPath(); g.roundRect(x - 26 * f - 9, 104, 18, 44, 4); g.fillStyle = '#a83f3a'; g.fill(); limb([[x - 26 * f, 110], [x - 26 * f, 142]], '#e0b060', 2); }
        for (let n = -26; n < 34; n++) box(n * 60, 146, 34, 22, '#e6d3ab'); });
    },
    far({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [262, 138, 18], hills: null });
      lens(v, 0.22, () => S.ridge(158, 20, '#a5788e', 0.012, 1)); lens(v, 0.4, () => { S.ridge(174, 18, '#b0806a', 0.015, 3); A.shrine(96, 170, 0.26, 'dawn'); for (let n = 0; n < 5; n++) A.block(300 + n * 17, 170, 14, 9 + RN[n] * 8, { time: 'dawn' }); }); lens(v, 0.62, () => { S.ridge(196, 14, '#a88a58', 0.017, 5); for (let n = 0; n < 8; n++) A.block(80 + n * 24, 202, 21, 14 + RN[n + 9] * 12, { time: 'dawn', seed: n }); });
      lens(v, 1, () => { flat(218, '#9a9458'); poly([[120, 420], [330, 420], [262, 262], [318, 240], [246, 219], [240, 219], [292, 240], [212, 262]], '#e2c894'); for (const [x, k] of [[60, 0.8], [386, 0.9], [-80, 1.1]]) olive(x, 240, k); A.little(262, 251, 0.8, '#4f7fa0', { wrap: '#8a8078' }); A.little(276, 247, 0.72, '#7fa06a', {}); });
    },
    road({ now, p }) {
      const v = cam(p, now); A.skyline(v, now, 'dusk', 0.3, 10); lens(v, 0.7, () => { box(-1500, 206, 3400, 900, '#8f7a5a'); for (const [x, k] of [[-130, 0.8], [180, 0.7], [330, 0.8], [520, 0.9]]) olive(x, 212, k); });
      lens(v, 1, () => { flat(228, '#a58658'); poly([[-1600, 238], [1900, 232], [1900, 268], [-1600, 276]], '#c9a878'); for (const [x, k] of [[60, 0.6], [330, 0.8], [-160, 0.9]]) rock(x, 236, k, '#8f7a68', '#75624f'); const st = gait('road', p.x);
        [['judasj', 'james2', 'philipA', 'zealot'], ['matthew', 'thomas', 'andrew', 'james', 'bart', 'john']].forEach((row, r) => row.forEach((w, n) => person(w, p.x - 116 + n * 47 + r * 14 - (w === 'john' ? 0 : 6), 250 + r * 9, { face: -1, step: st === null ? null : st + n * 1.3 + r, nod: 0.2 }))); person('peter', p.x + 178, 262, { face: -1, step: st, nod: 0.34 }); });
    },
    room,
    rise: talk, talk,
    grove({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { hills: ['#232a56', '#1c224a'], sun: [80, 14, 13] });
      lens(v, 0.6, () => { box(-1500, 206, 3400, 900, '#1f2648'); for (const [x, k] of [[-120, 0.9], [20, 0.8], [130, 0.9], [270, 0.8], [400, 1], [540, 0.9]]) tree(x, 214, k, '#2b4152', '#22344a'); });
      lens(v, 1, () => { flat(228, '#272a4a'); const st = gait('grove', p.x); for (const [w, d, y] of [['tguard', 176, 240], ['roman', 132, 238], ['tguard', 88, 240]]) { A.torch(p.x + d - 17, y - 58, 1, now); person(w, p.x + d, y, { face: -1, step: st === null ? null : st + d, h1: [17, -58] }); }
        person('judas', p.x + 28, 244, { face: -1, step: st, nod: 0.24 }); for (const [x, k] of [[-110, 1.5], [470, 1.5]]) tree(x, 246, k, '#1c2c40', '#162438'); person('peter', 62, 250, { lean: -0.06, breath: br(now), h1: [20, -58] }); });
    },
    yard,
    field({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 156, 18], hills: ['#8a4f62', '#6f4058'], y: 196 });
      lens(v, 0.5, () => { box(-1500, 200, 3400, 900, '#7d4c4a'); for (let n = -6; n < 16; n++) A.block(n * 34 - 60, 202, 30, 12 + RN[n + 20] * 12, { time: 'dusk', lit: n % 3 ? 0 : 0.8 }); });
      lens(v, 1, () => { flat(224, '#8f4f3c'); for (let n = 0; n < 7; n++) limb([[-900, 236 + n * n * 2.6], [1300, 233 + n * n * 2.6]], 'rgba(70,30,36,.3)', 2); for (const [x, y, k] of [[60, 240, 0.7], [342, 240, 0.7], [104, 262, 0.8], [300, 262, 0.8]]) rock(x, y, k, '#b09a88', '#8d7868'); limb([[250, 238], [246, 196], [232, 172]], '#4a2c30', 5); limb([[246, 200], [264, 178], [270, 160]], '#4a2c30', 3.4); limb([[238, 184], [220, 176]], '#4a2c30', 2.6);
        put(176, 252, 1, () => { poly([[-14, 0], [-16, -9], [-8, -17], [6, -17], [15, -8], [12, 0]], '#5a3a2c'); limb([[-8, -15], [6, -15]], '#c9a26a', 2); for (const [x, y] of [[20, -1], [27, 2], [18, 4], [35, 0]]) oval(x, y, 4, 2.2, '#c9ced4'); }); });
    },
    pick, pickLate: pick,
    jar({ now, p, s: sec }) {
      const v = cam(p, now); A.upper(v, now, { time: 'day' });
      lens(v, 1, () => { const f = p.fall, q = f < 0.62 ? Math.sin(sec * 13) * 0.2 * Math.sin(Math.PI * cl(f / 0.62)) : 0.55 * ramp(f, 0.62, 0.72); person('peter', 156, 250, { lean: 0.2, nod: 0.32, h1: [44, -52], h2: [38, -40], breath: br(now) });
        put(208, 196, 1, () => { S.jar(0, 16, 0.95, '#b8683c'); }, q); const u = ramp(f, 0.66, 0.95), x = lerp(216, 246, u), y = lerp(180, 253, u * u); if (u > 0.01) { oval(246, 255, 9 * u, 2, 'rgba(40,20,30,.35)'); put(x, y, 1, () => { poly([[-6, 1], [-5, -4], [5, -5], [7, 0], [3, 3]], '#f1e6cc'); limb([[-2, -2], [3, -1.4]], '#8c3f3a', 1.6); }, u < 0.98 ? u * 9 : 9.3); } });
    },
    twelve({ now, p }) {
      const v = cam(p, now); A.upper(v, now, { time: 'night', lit: 1 });
      lens(v, 1, () => { ring(now, { nod: 0.1 }); person('matthias', GAP[0], GAP[1], { ...SITF, face: -1, nod: 0.14, breath: br(now, 5) }); others(now); const c = p.count; person('peter', 158, 250, { ...SITF, nod: 0.02, h1: c > 0.05 ? [lerp(17, 35, c), lerp(-25, -56 + Math.sin(now * 3) * 3, c)] : null, breath: br(now) }); ringFront(now); });
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
