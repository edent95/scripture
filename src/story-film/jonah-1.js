// 《约拿书》第 1 章，「讲成故事」的写法：约拿买了一张往反方向的船票，风暴追上来，他要水手把他扔进海里。
// 人物长相与布景在 bible-stage.js。p 里的 cx、cy、z 是镜头；m 是甲板上正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';

const START = {
  home: { cx: 200, cy: 140, z: 1.05, light: 0, up: 0, nod: 0.5 },
  city: { cx: 60, cy: 150, z: 1.5 },
  fork: { cx: 210, cy: 150, z: 1.15, x: 262 },
  port: { cx: 170, cy: 130, z: 0.8, x: 470, pay: 0 },
  sail: { cx: 210, cy: 140, z: 1.15, storm: 0, dark: 0, far: 0, wind: 0 },
  calm: { cx: 200, cy: 150, z: 1.15, storm: 1, dark: 1, far: 1, wind: 0 },
  deck: { cx: 200, cy: 150, z: 0.9, m: 0, act: 0 },
  hold: { cx: 400, cy: 150, z: 0.95, m: 0, come: 0 },
  lots: { cx: 200, cy: 170, z: 1.2, out: 0 },
  fall: { cx: 170, cy: 100, z: 1.1, f: 0 },
  under: { cx: 200, cy: 90, z: 1.1, d: 0, fish: 0 },
};
export const BEATS = chain(START, [
  ['天快亮的时候，有话传给了约拿', 'home', 7, { cx: 236, cy: 172, z: 1.45, light: 0.35 }],
  ['说话的是耶和华', 'home', 6, { cx: 236, cy: 140, z: 1.2, light: 1, nod: -0.4 }],
  ['你起来，到尼尼微那座大城去', 'home', 6, { cx: 226, cy: 158, z: 1.9, up: 1, nod: -0.25 }],
  ['尼尼微是亚述的大城', 'city', 9, { cx: 330, cy: 140, z: 0.95 }],
  ['约拿起来了', 'fork', 7, { cx: 250, cy: 158, z: 1.4 }],
  ['他往西走', 'fork', 7, { x: 40, cx: 50, cy: 170, z: 1.7 }],
  ['除了耶和华，没有人听见', 'fork', 8, { x: -150, cx: -60, cy: 136, z: 0.8 }],
  ['路一直往下，下到约帕港', 'port', 7, { x: 330, cx: 190, cy: 142, z: 0.95 }],
  ['约拿把银子倒进船长手里', 'port', 6, { x: 284, cx: 262, cy: 176, z: 2.6, pay: 1 }],
  ['有个水手问他', 'port', 7, { cx: 222, cy: 158, z: 1.6, pay: 2 }],
  ['岸越来越小', 'sail', 8, { far: 1, cx: 200, cy: 136, z: 0.95 }],
  ['船走到看不见岸的地方', 'sail', 6, { dark: 0.75, storm: 0.25, z: 0.8, cx: 215, cy: 130 }],
  ['耶和华向海上扔下一阵大风', 'sail', 7, { dark: 1, storm: 0.7, wind: 1, z: 0.9, cx: 230, cy: 96 }],
  ['浪比桅杆还高', 'sail', 7, { storm: 1.25, wind: 0.3, z: 1.35, cx: 200, cy: 158 }],
  ['水手一辈子都在海上', 'deck', 7, { m: 0, cx: 190, cy: 160, z: 1.15 }],
  ['他们就动手把货扔进海里', 'deck', 8, { m: 1, cx: 330, cy: 170, z: 1.45 }],
  ['船轻了。风暴还在', 'deck', 6, { m: 2, cx: 210, cy: 110, z: 0.66 }],
  ['约拿呢', 'hold', 5, { cx: 345, cy: 150, z: 1.05 }],
  ['他在船舱的最里面', 'hold', 7, { cx: 118, cy: 196, z: 2.1 }],
  ['船长数了数甲板上的人', 'hold', 7, { m: 1, come: 1, cx: 290, cy: 146, z: 1.3 }],
  ['他摇约拿的肩膀', 'hold', 6, { m: 2, cx: 130, cy: 180, z: 1.95 }],
  ['约拿听见的也是这两个字', 'hold', 6, { m: 3, cx: 100, cy: 176, z: 2.7 }],
  ['船长等着他开口', 'hold', 6, { m: 3, cx: 140, cy: 168, z: 1.5 }],
  ['甲板上，水手们已经围成一圈', 'deck', 6, { m: 3, cx: 215, cy: 176, z: 1.1 }],
  ['一人一块小石头', 'lots', 7, { cx: 200, cy: 178, z: 1.7 }],
  ['约拿盯着罐口', 'deck', 6, { m: 3, cx: 300, cy: 188, z: 2.3 }],
  ['签抽中了约拿', 'lots', 7, { out: 1, cx: 250, cy: 200, z: 1.6 }],
  ['一盏灯举到他脸前', 'deck', 6, { m: 4, cx: 236, cy: 158, z: 1.9 }],
  ['你做什么工作', 'deck', 6, { m: 4, cx: 220, cy: 160, z: 1.2 }],
  ['他逃了这么远', 'deck', 5, { m: 4, cx: 252, cy: 152, z: 2.8 }],
  ['我是希伯来人', 'deck', 7, { m: 4, act: 1, cx: 236, cy: 152, z: 1.7 }],
  ['水手们转过头', 'deck', 6, { m: 4, act: 2, cx: 200, cy: 112, z: 0.62 }],
  ['你做的是什么事啊', 'deck', 6, { m: 4, act: 3, cx: 226, cy: 162, z: 1.45 }],
  ['约拿扶着桅杆，站了起来', 'deck', 6, { m: 5, act: 0, cx: 216, cy: 150, z: 1.5 }],
  ['把我抬起来，扔进海里', 'deck', 6, { m: 5, act: 1, cx: 236, cy: 152, z: 2.1 }],
  ['没有一个人动手', 'deck', 6, { m: 5, act: 2, cx: 190, cy: 140, z: 0.95 }],
  ['他们转身去拿桨', 'deck', 7, { m: 6, cx: 130, cy: 180, z: 1.35 }],
  ['他们划到手都抬不起来', 'deck', 7, { m: 6, cx: 210, cy: 120, z: 0.66 }],
  ['桨放下了', 'deck', 7, { m: 7, act: 0, cx: 200, cy: 160, z: 1.15 }],
  ['他们把约拿抬起来', 'deck', 7, { m: 8, act: 1, cx: 350, cy: 140, z: 1.4 }],
  ['他们把他扔进了海里', 'fall', 6, { f: 1, cx: 262, cy: 172, z: 1.2 }],
  ['海停了', 'calm', 8, { storm: 0, dark: 0.15, cx: 200, cy: 130, z: 0.8 }],
  ['船静静地漂着', 'deck', 6, { m: 9, act: 0, cx: 330, cy: 160, z: 1.5 }],
  ['那些人大大地敬畏耶和华', 'deck', 8, { m: 9, act: 1, cx: 190, cy: 146, z: 1 }],
  ['水面下，约拿还在往下沉', 'under', 8, { d: 0.55, cx: 200, cy: 130, z: 1.25 }],
  ['有一个很大的影子', 'under', 8, { d: 0.8, fish: 1, cx: 215, cy: 170, z: 0.85 }],
]);

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    sailor3: { skin: '#7d4d34', hair: '#1d1518', top: '#a8643e', edge: '#e8cf9a', cloth: '#5a4a3e', shade: '#463a30', sash: '#e0a85a' },
    sailor4: { skin: '#a8714a', hair: '#8a7a6a', top: '#c9bfa0', edge: '#e8cf9a', cloth: '#6a7a5a', shade: '#525f46', sash: '#8c3f3a', beard: '#8a7a6a' },
  });
  const { poly, limb, box, oval, glow, fade, put, wash, lens, person, oil, cam, ridge, flat, sky, above, house, palm, bush, jar, sea, seaY, ship, rain } = S;
  const about = (x, y, r, f) => { g.save(); g.translate(x, y); g.rotate(r); g.translate(-x, -y); f(); g.restore(); };
  /** 背着小包袱的约拿 */
  const bagged = (x, y, o = {}) => { person('jonah', x, y, o); const f = o.face ?? 1; put(x, y, o.k ?? 1, () => { limb([[7, -80], [-9, -50]], '#8a5a34', 2.4); oval(-12, -46, 9, 11, '#a8743f', 0.2); limb([[-18, -53], [-6, -52]], '#6b4a30', 2.4); }, 0, f); };
  const spray = (x, y, r, u, n0 = 0) => { for (let n = 0; n < 18; n++) { const t = -Math.PI * (0.12 + 0.76 * RN[n + n0]), d = r * (0.4 + RN[n + n0 + 30]) * u; oval(x + Math.cos(t) * d, y + Math.sin(t) * d * 1.3 + 70 * u * u, 1.6 + RN[n + 9] * 2.2, 1.6 + RN[n + 9] * 2.6, `rgba(232,244,246,${0.75 * Math.sin(Math.PI * cl(u))})`); } };
  const plank = (x0, x1, y, h, c, d) => { box(x0, y, x1 - x0, h, c); for (let n = 1; n < h / 9; n++) limb([[x0, y + n * 9], [x1, y + n * 9]], d, 1.2); for (let n = 0; n < 16; n++) { const x = x0 + RN[n + 60] * (x1 - x0), k = Math.floor(RN[n + 80] * (h / 9 - 0.2)); limb([[x, y + k * 9 + 1], [x, y + k * 9 + 8]], d, 1.2); } };

  /** 海上远看那条船：天晴 → 风暴 */
  const voyage = ({ now, p, B }) => {
    const v = cam(p, now), st = p.storm; sky('day', v, now, { hills: null, sun: [300, 70, 15] });
    fade(p.dark, () => { wash(['#10141f', '#26303f', '#465460']); lens(v, 0.2, () => { for (let n = 0; n < 11; n++) oval(-320 + n * 110 + Math.sin(now * 0.3 + n) * 14, 4 + (n % 3) * 24, 104, 30, n % 2 ? '#1a202c' : '#222b39'); }); });
    lens(v, 0.6, () => { const k = lerp(1, 0.34, p.far); if (B.set === 'sail') fade(1 - p.dark * 1.3, () => put(420 - 20 * p.far, 196, k, () => { poly([[-190, 0], [-120, -34], [-20, -58], [90, -44], [420, -76], [420, 20], [-190, 20]], '#a89a78'); for (let n = 0; n < 6; n++) house(-90 + n * 48, -26 - (n % 2) * 12, 0.62); palm(-130, -18, 0.6, now); })); });
    lens(v, 1, () => {
      sea(0, now, { storm: st, base: 192 }); const x = 190, y = seaY(x, 1.2, now, st, 192), r = cl((seaY(x + 50, 1.2, now, st, 192) - seaY(x - 50, 1.2, now, st, 192)) / 120, -0.42, 0.42);
      ship(x, y, 0.62, { sail: B.set === 'calm' ? 0.02 : lerp(1, 0.02, cl(p.dark * 1.4)), rot: r, now, deck: () => { if (B.set === 'sail') fade(1 - p.dark * 1.5, () => person('jonah', 34, 0, { k: 0.5, face: 1, h1: [16, -48] })); else person('captain', 40, 0, { k: 0.5 }); person('sailor', -40, 0, { k: 0.5, face: -1, h1: [18, -58] }); person('sailor2', -10, 0, { k: 0.5 }); } });
      for (let k = 2; k < 5; k++) sea(k, now, { storm: st, base: 192 + (k - 2) * 10 });
    });
    if (p.wind > 0.02) lens(v, 0.7, () => { for (let n = 0; n < 30; n++) { const t = (((now * 0.7 + RN[n]) % 1) + 1) % 1, x0 = 520 - RN[n + 40] * 520, q = []; for (let j = 0; j <= 9; j++) { const u = cl(t * 1.5 - 0.5 + j * 0.05); q.push([x0 - 190 * u + Math.sin(u * 6 + n) * 12, -120 + 330 * u * (0.6 + 0.4 * u)]); } limb(q, `rgba(220,232,240,${0.6 * p.wind * Math.sin(Math.PI * t)})`, 1.6 + RN[n + 80] * 3); } });
    if (st > 0.4) rain(now, 0.36 * cl(st));
  };

  /** 甲板：大船的侧面，人站在 y=236 */
  function hull(now, st, over) {
    limb([[-62, 192], [-40, 206], [440, 206], [476, 184]], '#7a4a30', 7); for (let n = 0; n < 13; n++) limb([[-30 + n * 38, 206], [-30 + n * 38, 190]], '#6b4530', 4); limb([[-46, 189], [452, 189]], '#8f5b3a', 4);
    limb([[200, 240], [200, -90]], '#5d3d2b', 13); limb([[196, 240], [196, -90]], '#7a5238', 4); limb([[60, -34], [340, -34]], '#5d3d2b', 8); for (let n = 0; n < 9; n++) { oval(78 + n * 30.5, -26, 17, 8, '#d9c8a2'); limb([[92 + n * 30.5, -35], [92 + n * 30.5, -17]], '#8a5a34', 2.4); }
    for (const [x, w] of [[-60, 1.8], [20, 1.4], [380, 1.4], [462, 1.8]]) limb([[x, 192], [200, -84]], '#4a3427', w);
    for (const q of [[[-88, 176], [-60, 196], [-50, 206], [-50, 250], [-60, 246]], [[498, 166], [474, 190], [450, 206], [450, 250], [462, 246]]]) poly(q, '#6b4530');
    plank(-56, 456, 208, 42, '#a87850', '#855a3a');
    over();
    poly([[-88, 176], [-58, 246], [460, 246], [498, 166], [470, 310], [420, 350], [-20, 350], [-64, 310]], '#7a4730'); limb([[-88, 176], [-58, 246], [460, 246], [498, 166]], '#e0b060', 5); for (let n = 0; n < 3; n++) limb([[-60 + n * 7, 262 + n * 16], [464 - n * 7, 262 + n * 16]], '#5d3523', 2.4);
  }
  const DECK = {
    // 各人向自己的神呼求
    0({ now }) { const w = (n) => Math.sin(now * 1.6 + n) * 4; person('sailor', 66, 236, { face: -1, h1: [16, -118 + w(0)], h2: [2, -120 + w(1)], nod: -0.4 }); person('sailor3', 130, 238, { sit: 0.62, seat: 22, lean: 0.75, nod: 0.3, h1: [40, -10], h2: [36, -8] }); person('sailor2', 226, 236, { h1: [24, -112 + w(2)], h2: [14, -116 + w(3)], nod: -0.45 }); person('sailor4', 304, 236, { face: -1, h1: [17, -72], h2: [15, -70], nod: 0.35, lean: 0.12 }); person('captain', 380, 236, { h1: [26, -108 + w(5)], nod: -0.3 }); },
    // 扔货
    1({ now }) {
      for (const [x, k] of [[100, 1], [124, 0.9], [262, 1]]) jar(x, 238, k * 1.1); box(150, 212, 30, 26, '#9a7a52', 5); limb([[150, 225], [180, 225]], '#5a3d2c', 2.4);
      const t = (((now * 0.42) % 1) + 1) % 1, c = ramp(t, 0, 0.45), fly = ramp(t, 0.45, 1);
      person('sailor', 200, 236, { h1: [34, -52], h2: [30, -46], lean: 0.2 }); jar(238, 200, 0.9, '#b5693a');
      person('sailor3', 288, 236, { h1: [30, -56], h2: [27, -48], lean: 0.12 }); box(306, 172, 26, 22, '#a8864f', 5); limb([[306, 183], [332, 183]], '#5a3d2c', 2.2);
      person('sailor2', 380, 236, { lean: lerp(-0.18, 0.42, c), h1: [lerp(16, 38, c), lerp(-76, -88, c)], h2: [lerp(12, 34, c), lerp(-70, -82, c)] });
      put(lerp(lerp(400, 424, c), 560, fly), lerp(lerp(156, 146, c), 330, fly * fly), 1, () => jar(0, 14, 0.95), fly * 2.2);
      person('sailor4', 60, 236, { h1: [30, -30], h2: [26, -26], lean: 0.4 });
    },
    // 货扔完了，人也没力气了
    2({ now }) { const w = Math.sin(now * 1.1) * 0.05; person('sailor4', 40, 236, { sit: 1, seat: 11, lean: 0.3 + w, nod: 0.4 }); person('sailor', 112, 236, { lean: 0.3 + w, nod: 0.3 }); person('captain', 222, 236, { face: -1, h1: [18, -72], nod: 0.1 }); person('sailor3', 300, 236, { sit: 1, seat: 11, lean: 0.35 + w, nod: 0.4 }); person('sailor2', 398, 236, { lean: 0.25 + w, h1: [30, -48] }); },
    // 围成一圈抽签
    3({ now }) { oil(150, 214, 1.1, now); person('sailor2', 128, 226, { sit: 1, legs: 'cross', seat: 11, lean: 0.2, nod: 0.2 }); person('sailor4', 262, 222, { face: -1, sit: 1, legs: 'cross', seat: 11, lean: 0.12, nod: 0.25 }); const q = Math.sin(now * 9) * 2.4; person('captain', 172, 230, { sit: 1, legs: 'cross', seat: 11, lean: 0.25, h1: [34 + q, -30], h2: [30 + q, -26] }); jar(212 + q, 232, 0.86, '#c98a5a'); person('jonah', 318, 238, { face: -1, sit: 1, seat: 11, lean: 0.18, nod: 0.32, h1: [24, -22], h2: [20, -20] }); person('sailor', 96, 240, { sit: 1, legs: 'cross', seat: 11, lean: 0.24 }); person('sailor3', 382, 236, { face: -1, lean: 0.24, nod: 0.3, h1: [14, -48] }); },
    // 举着灯问他
    4({ now, q }) {
      const a = q.act, f = a === 2 ? -1 : 1, up = a >= 1 ? 1 : 0; person('sailor4', 60, 236, { face: f, lean: 0.14, nod: a === 2 ? 0 : 0.1, h1: a === 3 ? [18, -100] : null }); person('sailor3', 112, 236, { face: f, lean: a === 3 ? -0.18 : 0.2, h1: a === 3 ? [16, -92] : a === 2 ? null : [36, -76], h2: a === 3 ? [8, -96] : null });
      person('captain', 170, 236, { face: a === 2 ? -1 : 1, lean: a === 3 ? -0.2 : 0.16, h1: a === 2 ? [20, -84] : [36, -92], h2: a === 3 ? [12, -98] : null });
      if (a === 2) oil(150, 150, 1, now); else oil(210, 140, 1.1, now);
      person('sailor', 340, 236, { face: a === 2 ? 1 : -1, lean: a === 3 ? -0.14 : 0.2, h1: a === 3 ? [14, -96] : a === 2 ? null : [34, -72], h2: a === 3 ? [8, -98] : null }); person('sailor2', 392, 236, { face: a === 2 ? 1 : -1, lean: 0.1 });
      person('jonah', 266, 238, { face: -1, lean: up ? 0.02 : 0.14, nod: a === 3 ? 0.4 : up ? 0 : 0.42, h1: a === 1 ? [14, -72] : null });
    },
    // 约拿说：把我抬起来
    5({ s, q }) {
      const a = q.act, u = a ? 1 : ramp(s, 0.6, 3.2); person('sailor4', 66, 236, { lean: a === 2 ? 0.1 : 0, nod: a === 2 ? 0.45 : 0.05 }); person('sailor3', 118, 236, { nod: a === 2 ? 0.4 : 0, lean: 0.05, face: a === 2 ? -1 : 1 });
      person('captain', 160, 236, { nod: a === 2 ? 0.42 : 0, h2: a === 2 ? [2, -50] : null }); person('sailor', 330, 236, { face: a === 2 ? 1 : -1, nod: a === 2 ? 0.4 : 0 }); person('sailor2', 384, 236, { face: -1, nod: a === 2 ? 0.45 : 0 });
      person('jonah', a ? 250 : 236, 238, { face: a ? -1 : -1, sit: 1 - u, seat: 12, lean: lerp(0.4, 0, u), nod: lerp(0.3, -0.05, u), h1: a === 1 ? [16, -66] : a === 2 ? [10, -46] : [28, lerp(-44, -86, u)], h2: a === 1 ? [36, -52] : a === 2 ? null : [24, lerp(-34, -64, u)] });
    },
    // 划桨
    6({ now }) {
      const o = Math.sin(now * 2.3), W = ['sailor', 'sailor3', 'captain', 'sailor2', 'sailor4'];
      person('jonah', 266, 228, { sit: 1, seat: 12, face: -1, nod: 0.35, lean: 0.2 });
      W.forEach((w, n) => { const x = -2 + n * 62 + (n > 3 ? 70 : 0) + (n === 3 ? 16 : 0); box(x - 16, 228, 26, 10, '#6d4630', 2); person(w, x, 240, { sit: 1, seat: 12, lean: 0.16 + o * 0.3, nod: 0.1, h1: [33 + o * 8, -34 + o * 3], h2: [28 + o * 8, -31 + o * 3] }); });
    },
    // 一起向耶和华喊
    7({ now }) { ['sailor4', 'sailor', 'captain', 'sailor3', 'sailor2'].forEach((w, n) => { const x = 40 + n * 48 + (n > 2 ? 60 : 0), f = n > 2 ? -1 : 1, k = Math.sin(now * 1.3 + n) * 3; person(w, x, 238, { face: f, sit: 0.7, seat: 20, lean: -0.05, nod: -0.35, h1: [24, -86 + k], h2: [14, -90 + k] }); }); limb([[60, 244], [150, 238]], '#b98a58', 4); limb([[250, 240], [350, 244]], '#b98a58', 4); person('jonah', 400, 236, { face: -1, nod: 0.4 }); },
    // 抬起来
    8({ p }) { const y = lerp(-46, -106, p.act); person('sailor4', 190, 236, { nod: 0.4 }); person('sailor3', 296, 236, { h1: [26, y + 4], h2: [18, y + 6], nod: -0.1 }); person('sailor2', 420, 236, { face: -1, h1: [26, y + 4], h2: [18, y + 6], nod: -0.1 }); put(411, 236 + y - 10, 1, () => person('jonah', 0, 0, { h1: [10, -46], h2: [8, -44], nod: -0.05 }), -Math.PI / 2 + 0.04); person('captain', 338, 238, { h1: [18, y + 4], h2: [10, y + 6] }); person('sailor', 384, 238, { face: -1, h1: [16, y + 4], h2: [8, y + 6] }); },
    // 海停了以后
    9({ now, q }) {
      if (!q.act) { person('sailor', 392, 236, { h1: [26, -48], nod: 0.35, lean: 0.24 }); person('captain', 336, 236, { h1: [16, -44], nod: 0.2 }); person('sailor3', 284, 236, { nod: 0.1 }); person('sailor2', 130, 236, { face: 1 }); person('sailor4', 80, 236, { nod: 0.3 }); return; }
      box(180, 222, 52, 16, '#8c7a6a', 4); box(188, 210, 36, 13, '#a08c78', 4); S.blaze(206, 212, 26, 30, now); for (let n = 0; n < 9; n++) { const u = (((now * 0.09 + n / 9) % 1) + 1) % 1; oval(206 + Math.sin(u * 5 + n) * 10 + u * 26, 176 - u * 200, 7 + u * 16, 6 + u * 10, `rgba(236,232,224,${0.3 * (1 - u)})`); }
      [['sailor4', 20, 1], ['sailor3', 76, 1], ['captain', 132, 1], ['sailor', 284, -1], ['sailor2', 344, -1]].forEach(([w, x, f], n) => person(w, x, 240, { face: f, sit: 0.75, seat: 18, lean: n % 2 ? 0.85 : 0.3, nod: 0.35, h1: n % 2 ? [42, -10] : [26, -50], h2: n % 2 ? [38, -8] : [24, -48] }));
    },
  };
  function oars(now) { const o = Math.sin(now * 2.3), l = Math.max(0, Math.cos(now * 2.3)); for (let n = 0; n < 5; n++) { const x = 32 + n * 62 + (n > 3 ? 70 : 0) + (n === 3 ? 16 : 0); limb([[x + o * 8, 204 + o * 3], [x + 26 - o * 40, 308 - l * 14]], '#d0a06a', 4.6); limb([[x + 22 - o * 34, 296 - l * 13], [x + 27 - o * 42, 314 - l * 14]], '#d0a06a', 9); } }

  /** 水里的约拿：头朝上，衣服和手往上漂 */
  const sinking = (x, y, k, now, r = 0.3) => put(x, y, k, () => { person('jonah', 0, 52, { step: 0.5 + Math.sin(now * 0.7) * 0.3, h1: [24, -66 + Math.sin(now) * 4], h2: [-20, -72 + Math.cos(now * 0.8) * 4], nod: -0.3, lean: -0.1 }); limb([[-8, -34], [-20 + Math.sin(now) * 3, -52], [-18, -70]], '#d8c79a', 4); }, r + Math.sin(now * 0.5) * 0.08);
  const fishy = (x, y, k, now, c, d, f = 1) => put(x, y, k, () => {
    const t = Math.sin(now * 1.1) * 9; poly([[-150, 0], [-206, -44 + t], [-190, 0 + t * 0.5], [-208, 40 + t], [-146, 14]], d);
    g.beginPath(); g.moveTo(-164, 4 + t * 0.3); g.bezierCurveTo(-90, -62, 60, -88, 142, -34); g.bezierCurveTo(168, -14, 166, 12, 146, 26); g.bezierCurveTo(70, 72, -80, 48, -164, 4 + t * 0.3); g.fillStyle = c; g.fill();
    g.beginPath(); g.moveTo(158, 6); g.bezierCurveTo(120, 14, 96, 18, 74, 14); g.bezierCurveTo(110, 44, 40, 56, -60, 40); g.bezierCurveTo(40, 66, 110, 50, 146, 26); g.closePath(); g.fillStyle = d; g.fill();
    poly([[20, 30], [-10, 74 - t * 0.6], [48, 38]], d); poly([[-20, -58], [-54, -84], [-60, -48]], d); oval(112, -16, 4.4, 4.4, '#dfe9e6');
  }, 0, f);

  return {
    /** 天快亮，约拿靠着家门口的墙 */
    home({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { hills: ['#6d6288', '#554c70'] }); fade(1 - p.light * 0.7, () => wash(['rgba(14,16,48,.55)', 'rgba(40,32,70,.35)']));
      lens(v, 0.7, () => { ridge(212, 14, '#6f6550', 0.01, 2); for (const [x, y, k] of [[-20, 214, 0.8], [44, 210, 0.7], [366, 212, 0.8], [440, 216, 0.9]]) house(x, y, k); });
      lens(v, 1, () => { flat(228, '#a98a5f'); bush(60, 236, 1.1); bush(420, 240, 1.3); house(286, 232, 2.1); palm(112, 234, 1.2, now); above(214, 226, p.light, now); box(196, 226, 44, 11, '#8a6f4e', 3); person('jonah', lerp(214, 196, p.up), 237, { face: -1, sit: 1 - p.up, seat: 13, nod: p.nod, lean: -0.05, h1: p.up > 0.5 ? [18, -60] : null }); });
    },
    /** 尼尼微：很高的墙，很多灯 */
    city({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: ['#6a4a70', '#523a5c'], sun: null });
      lens(v, 0.6, () => { for (let r = 0; r < 4; r++) box(250 + r * 26, 88 - r * 24, 190 - r * 52, 26, r % 2 ? '#7a5560' : '#8a6268'); box(330, 0, 30, 18, '#9a7070'); for (let n = 0; n < 26; n++) { const x = -40 + n * 27, h = 34 + RN[n] * 46; box(x, 176 - h, 25, h + 20, n % 2 ? '#7d5a62' : '#6e4e5a'); for (let m = 0; m < 3; m++) if (RN[n * 3 + m] > 0.35) box(x + 5 + (m % 2) * 9, 182 - h + m * 13, 4, 6, '#ffd08a'); } glow(330, 150, 260, 0.35, '255,170,100'); });
      lens(v, 1, () => { flat(222, '#6a5148'); const wall = '#a9826c', d = '#8a6757'; box(-320, 150, 1260, 80, wall); for (let n = 0; n < 63; n++) box(-318 + n * 20, 141, 11, 11, wall); for (let n = 0; n < 9; n++) { const x = -250 + n * 140; if (n === 4) continue; box(x, 116, 44, 114, d); for (let m = 0; m < 3; m++) box(x - 2 + m * 17, 106, 12, 12, d); box(x + 19, 134, 6, 13, '#ffcf82'); }
        for (const x of [262, 372]) { box(x, 92, 46, 138, '#97715f'); for (let m = 0; m < 3; m++) box(x - 1 + m * 17, 82, 13, 12, '#97715f'); box(x + 19, 116, 7, 14, '#ffcf82'); } box(308, 126, 64, 104, '#7a5a4c'); g.beginPath(); g.arc(340, 178, 24, Math.PI, TAU); g.lineTo(364, 230); g.lineTo(316, 230); g.closePath(); g.fillStyle = '#ffcf82'; g.fill(); glow(340, 204, 80, 0.6);
        for (let y = 160; y < 225; y += 14) limb([[-320, y], [262, y]], 'rgba(70,46,40,.22)', 1); poly([[316, 230], [364, 230], [450, 420], [180, 420]], '#8a6c56'); for (let n = 0; n < 12; n++) S.soldier(-60 + n * 72 + (n > 4 ? 40 : 0), 140, 0.9, '#4a3040', '#5a3c34'); for (let n = 0; n < 6; n++) S.soldier(300 + n * 15, 236 + (n % 2) * 5, 1.3, '#5c2e3a', '#5a3c34'); });
    },
    /** 岔路口：右边是东，太阳刚出来 */
    fork({ s, now, p, B }) {
      const v = cam(p, now), q = B.p, go = q.x < 200 && s < B.dur - 0.05 && Math.abs(p.x - q.x) > 2; sky('dawn', v, now, { sun: null, hills: ['#8a7090', '#6a5a78'] }); lens(v, 0.18, () => { glow(430, 150, 200, 0.7, '255,220,150'); oval(430, 158, 20, 20, '#ffeebd'); });
      lens(v, 0.75, () => { ridge(214, 14, '#87805a', 0.012, 1); for (const [x, k] of [[330, 0.7], [372, 0.8], [420, 0.7]]) house(x, 208, k); });
      lens(v, 1, () => { flat(220, '#b39a68'); poly([[214, 300], [330, 300], [288, 246], [560, 224], [900, 216], [900, 224], [560, 238], [310, 262]], '#dcc394'); poly([[214, 300], [330, 300], [276, 246], [60, 238], [-200, 230], [-700, 226], [-700, 238], [-200, 246], [60, 256], [226, 264]], '#e4cd9e'); for (const [x, y, k] of [[356, 262, 1], [150, 276, 0.8], [-60, 268, 1], [-240, 222, 0.8], [90, 226, 0.7]]) bush(x, y, k); S.rock(258, 240, 1.1); bagged(p.x, 246, { face: q.x < 200 ? -1 : 1, step: go ? now * 6 : null, h1: q.x < 200 ? null : [16, -70], nod: q.x < 200 ? 0.12 : 0 }); });
    },
    /** 约帕港：码头在右边，船在左边 */
    port({ s, now, p, B }) {
      const v = cam(p, now), q = B.p; sky('day', v, now, { hills: null, sun: [60, 60, 14] });
      lens(v, 0.5, () => poly([[420, 196], [470, 150], [560, 120], [1500, 90], [1500, 260], [420, 260]], '#b7a47c')); lens(v, 1, () => {
        sea(0, now, { base: 200 }); ship(42, 232, 1.5, { now, sail: 0.06, rot: Math.sin(now * 0.9) * 0.015, deck: () => { person('sailor3', -30, 0, { k: 0.62, h1: [18, -92], nod: -0.2 }); person('sailor4', 30, 0, { k: 0.62, face: -1, h1: [24, -40] }); } }); sea(2, now, { base: 208 });
        for (const [x, y, k] of [[430, 206, 1.1], [512, 196, 1.2], [600, 190, 1.3], [700, 184, 1.3]]) house(x, y, k); poly([[196, 236], [440, 236], [520, 214], [1500, 170], [1500, 700], [196, 700]], '#c9b083'); box(196, 236, 1400, 9, '#a68c64'); for (let n = 0; n < 8; n++) limb([[200 + n * 52, 248], [200 + n * 52, 290]], '#a68c64', 2); poly([[430, 244], [560, 214], [900, 196], [900, 206], [570, 226], [480, 246]], '#e0cb9c');
        for (const [x, k] of [[352, 1], [374, 0.85], [394, 1]]) jar(x, 238, k); limb([[208, 238], [208, 214]], '#6b4530', 8); limb([[208, 220], [160, 214], [150, 206]], '#e0cfa0', 2.6);
        const two = q.pay === 2; person('captain', 238, 238, { h1: [27, -56], h2: two ? null : [22, -53], nod: two ? 0 : 0.3 }); const step = Math.abs(p.x - q.x) > 2 ? now * 6 : null; bagged(p.x, 238, { face: -1, step, nod: two ? 0.1 : 0.25, h1: q.pay === 1 ? [22, -68] : null });
        if (q.pay === 1) { for (let n = 0; n < 5; n++) { const u = ramp(s, 1.6 + n * 0.32, 2.3 + n * 0.32); if (s > 1.6) oval(lerp(262, 264 + (n % 3) * 2, u), lerp(171, 180 - n * 0.6, u), 2.1, 1.5, '#eef2f4'); } oval(265, 183, 5, 2.4, '#96603c'); } else if (two) oval(266, 180, 4.4, 3, '#eef2f4');
        if (two) person('sailor', 192, 240, { face: 1, h1: [18, -58 - 6 * Math.max(0, Math.sin(now * 2))], h2: [22, -26], lean: 0.1, nod: 0.12 });
      });
    },
    sail: voyage, calm: voyage,
    deck({ s, now, p, B }) {
      const q = B.p, st = q.m === 9 ? 0 : 0.85, v = cam(p, now), r = Math.sin(now * 1.15) * 0.055 * st + Math.sin(now * 0.7) * 0.006;
      if (st) { wash(['#10141f', '#26303f', '#4c5c69']); lens(v, 0.2, () => { for (let n = 0; n < 11; n++) oval(-320 + n * 110 + Math.sin(now * 0.3 + n) * 14, -6 + (n % 3) * 24, 104, 30, n % 2 ? '#1a202c' : '#222b39'); }); } else sky('noon', v, now, { hills: null, sun: [120, 96, 15] });
      lens(v, 0.8, () => { sea(0, now, { storm: st, base: st ? 176 : 190 }); if (st) sea(1, now + 2, { storm: st * 0.9, base: 184 }); });
      lens(v, 1, () => { about(200, 280, r, () => { hull(now, st, () => DECK[q.m]({ s, now, p, q })); if (q.m === 6) oars(now); }); sea(3, now, { storm: st * 0.55, base: 262 }); sea(4.4, now + 1, { storm: st * 0.6, base: 268 }); if (st) { const u = (((now * 0.36) % 1) + 1) % 1; spray(-112, 262, 70, u); spray(524, 258, 70, (u + 0.5) % 1, 60); } });
      if (st) rain(now, 0.3);
    },
    /** 舱底：弯的船肋，一把梯子 */
    hold({ s, now, p, B }) {
      const q = B.p, v = cam(p, now); wash(['#17110f', '#241813', '#2c1d16']); const L0 = q.m ? 1 : 0, lx = q.m === 1 ? lerp(352, 300, ramp(s, 0.4, 4)) : q.m ? 176 : 0;
      lens(v, 1, () => about(200, 100, Math.sin(now * 1.1) * 0.035, () => {
        box(-900, -40, 2200, 290, '#3a271d'); for (let n = 0; n < 9; n++) limb([[-900, -20 + n * 30], [1300, -20 + n * 30]], '#2b1c15', 1.6); for (let n = 0; n < 17; n++) { const x = -420 + n * 74; g.beginPath(); g.moveTo(x, -50); g.quadraticCurveTo(x - 16, 130, x + 12, 246); g.strokeStyle = '#52382a'; g.lineWidth = 11; g.lineCap = 'round'; g.stroke(); } box(-900, -60, 2200, 34, '#4a3225'); plank(-900, 1300, 238, 90, '#5a3f2e', '#3f2b20');
        box(330, -34, 70, 12, '#6c86a0'); glow(364, -10, 130, 0.4, '150,180,215'); for (const x of [340, 386]) limb([[x, -30], [x - 6, 240]], '#7a5a3f', 5); for (let n = 0; n < 9; n++) limb([[340 - n * 0.7, -6 + n * 28], [386 - n * 0.7, -6 + n * 28]], '#7a5a3f', 4);
        limb([[236, 236], [262, 224], [270, 236]], '#8a7450', 4); jar(454, 240, 1); box(476, 214, 34, 26, '#6a5236', 5); if (L0) glow(q.m === 1 ? lx - 30 : 150, 168, 200, 0.85, '255,190,110'); else glow(112, 190, 130, 0.28, '150,180,215');
        for (const [x, w] of [[30, 58], [84, 62], [142, 54]]) oval(x, 238, w * 0.62, 13, '#86704e'); for (const x of [16, 70, 128]) limb([[x, 230], [x + 26, 233]], '#6b5638', 1.8);
        if (q.m < 3) { put(158, 222, 1, () => person('jonah', 0, 0, { breath: Math.sin(now * 1.1) * 1.6 + 1.6, h1: [12, -52], h2: [6, -48], nod: 0.06 }), -Math.PI / 2 + (q.m === 2 ? Math.sin(now * 7) * 0.02 : 0)); } else { person('jonah', 92, 232, { sit: 1, seat: 12, nod: 0.42, lean: 0.12, h1: [24, -14] }); }
        if (q.m === 1) { const c = ramp(s, 0.4, 4); person('captain', lerp(364, 306, c), lerp(120, 240, c), { face: -1, step: c < 1 ? now * 5 : null, h1: [26, -74], nod: 0.2 }); oil(lerp(364, 306, c) - 28, lerp(120, 240, c) - 66, 1.1, now); }
        if (q.m === 2) { person('captain', 128, 246, { face: -1, sit: 0.7, seat: 24, lean: 0.55, nod: 0.25, h1: [36 + Math.sin(now * 7) * 1.5, -24], h2: [-12, -40] }); oil(172, 240, 1.2, now); }
        if (q.m === 3) { person('captain', 178, 242, { face: -1, lean: 0.2, nod: 0.25, h1: [28, -72] }); oil(148, 178, 1.1, now); }
      }));
    },
    /** 抽签近景：罐子、手、小石头 */
    lots({ s, now, p, B }) {
      const v = cam(p, now), o = B.p.out, t = o ? ramp(s, 0.4, 1.8) : 0, q = o ? 0 : Math.sin(now * 13) * 4 * (0.5 + 0.5 * Math.sin(now * 1.4)); wash(['#3a2a22', '#4a3428']); lens(v, 1, () => {
        plank(-900, 1300, -60, 420, '#7a5539', '#5f412c'); glow(170, 150, 230, 0.6, '255,196,120'); for (const [x, y, r, c, w] of [[30, 90, 0.4, '#94603d', '#d8c9a8'], [20, 210, -0.2, '#7d4d34', '#a8643e'], [330, 84, 2.6, '#a8714a', '#c9bfa0']]) put(x, y, 1, () => { limb([[-120, 0], [-34, 0]], w, 30); limb([[-34, 0], [6, 0]], c, 17); oval(12, 0, 13, 10, c); }, r);
        put(180 + q, 214, 1, () => { jar(0, 0, 3, '#c2713f'); oval(0, -92, 21, 6, '#4a2a1c'); }, t * 1.35 + q * 0.02); if (!o) for (const f of [-1, 1]) { limb([[180 + f * 150, 250], [180 + f * 84, 196], [180 + q + f * 44, 172]], f < 0 ? '#8c3f3a' : '#8c3f3a', 26); limb([[180 + q + f * 66, 186], [180 + q + f * 42, 166]], '#8f5a3a', 17); oval(180 + q + f * 38, 160, 11, 15, '#8f5a3a', f * 0.3); }
        if (o) { poly([[330, 262], [360, 206], [430, 190], [700, 190], [700, 330], [350, 330]], '#4f8a8f'); limb([[332, 262], [362, 207], [430, 191]], '#e8cf9a', 4); poly([[400, 330], [430, 210], [470, 200], [470, 330]], '#386a70'); const u = ramp(s, 1.6, 4.4), x = lerp(282, 326, u); glow(x, 226, 34, 0.5 * u); put(x, 228, 1, () => { poly([[-10, 5], [-8, -5], [1, -8], [10, -3], [9, 5]], '#e6ddcc'); limb([[-4, -3], [4, 1]], '#a8432f', 2.4); }, u * 6.3); }
      });
    },
    /** 从船舷落进海里 */
    fall({ s, now, p }) {
      const v = cam(p, now), f = ramp(s, 0.5, 3.1), st = 0.8; wash(['#10141f', '#26303f', '#4c5c69']); lens(v, 0.2, () => { for (let n = 0; n < 11; n++) oval(-320 + n * 110, -6 + (n % 3) * 24, 104, 30, n % 2 ? '#1a202c' : '#222b39'); }); lens(v, 0.8, () => sea(0, now, { storm: st, base: 176 }));
      lens(v, 1, () => { put(-190, 6, 1, () => about(200, 280, 0.03 + Math.sin(now * 1.1) * 0.02, () => hull(now, st, () => { person('sailor4', 240, 236, { nod: 0.3 }); person('captain', 330, 236, { lean: 0.3, h1: [36, -80], h2: [30, -76] }); person('sailor', 392, 236, { lean: 0.42, h1: [38, -84], h2: [32, -80] }); }))); sea(2, now, { storm: st * 0.6, base: 236 }); if (f < 0.98) put(lerp(236, 322, f), lerp(120, 262, f * f) - Math.sin(Math.PI * f) * 26, 1, () => person('jonah', 0, 48, { h1: [30, -88], h2: [-26, -90], step: 1 }), -1.35 + f * 1.1); else spray(322, 252, 110, cl((s - 3.05) / 1.6)); if (s > 3) for (let n = 0; n < 2; n++) { const u = cl((s - 3.1 - n * 0.6) / 2.6); if (u > 0 && u < 1) { g.beginPath(); g.ellipse(322, 254, 14 + u * 70, 4 + u * 13, 0, 0, TAU); g.strokeStyle = `rgba(230,242,246,${0.7 * (1 - u)})`; g.lineWidth = 2.4; g.stroke(); } } sea(4, now, { storm: st * 0.5, base: 250 }); }); rain(now, 0.32);
    },
    /** 水面下 */
    under({ now, p }) {
      const v = cam(p, now); wash(['#7fc0cc', '#2f7f9c', '#14456a', '#0a2140', '#050d20'], -80, 330);
      lens(v, 0.7, () => { for (let n = 0; n < 6; n++) { const x = 60 + n * 52, w = Math.sin(now * 0.4 + n) * 12; poly([[x, -120], [x + 22, -120], [x + 70 + w + (n - 2) * 30, 260], [x + 6 + w + (n - 2) * 30, 260]], `rgba(210,240,240,${0.07 * (1 - p.d * 0.5)})`); } });
      lens(v, 1, () => { const u = 1 - p.d * 0.62; glow(200, -40, 200 * u + 60, 0.7 * u, '225,248,246'); put(214, -30 + p.d * 14, lerp(0.9, 0.34, p.d), () => { poly([[-100, -14], [100, -18], [78, 14], [40, 24], [-50, 24], [-82, 10]], '#1d3a50'); });
        const y = lerp(40, 150, p.d); if (p.fish > 0.01) fishy(lerp(-260, 60, p.fish) - 30, 246, 1.35, now, '#1c3d5a', '#142c45'); sinking(lerp(200, 236, p.d), y, 0.86, now, lerp(0.2, 0.5, p.d)); for (let n = 0; n < 16; n++) { const t = (((now * 0.16 + RN[n]) % 1) + 1) % 1; oval(222 + (RN[n + 20] - 0.5) * 50 + Math.sin(now * 2 + n) * 4, y - 20 - t * 170, 1.4 + RN[n + 40] * 3, 1.4 + RN[n + 40] * 3, `rgba(220,244,246,${0.55 * (1 - t)})`); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
