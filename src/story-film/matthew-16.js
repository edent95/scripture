// 《马太福音》第 16 章，「讲成故事」：彼得刚刚被叫作磐石，转眼成了绊脚的石头，退到后面去。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { BOAT, GOSPEL_FOLK, LAKE, LIGHT, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 150, z: 1 };
const START = {
  sail: { ...C, look: 0 }, ask: { ...C, point: 0, itch: 0, turn: 0 }, morning: { ...C }, leave: { ...C, bx: 330 },
  sack: { ...C, shake: 0, huddle: 0, look: 0 }, five: { ...C, n: 0 }, seven: { ...C, n: 0 }, knead: { ...C, w: 0 }, risen: { ...C, up: 0 }, sackLate: { ...C, shake: 0, huddle: 0, look: 0 },
  cliff: { ...C, x: -60, eager: 0 }, whom: { ...C, x: 1, eager: 1, hush: 0 }, water: { ...C, hold: 0, storm: 0.6 }, rock: { ...C, say: 0, bless: 0, hands: 0, key: 0, look: 0 }, proud: { ...C, x: 60 },
  south: { ...C, dark: 0 }, aside: { ...C, near: 0, grab: 0, turn: 0, drop: 0, back: 0 }, teach: { ...C, up: 0 }, beam: { ...C, x: 60 }, cargo: { ...C, low: 0 }, glory: { ...C, on: 0 }, stand: { ...C, up: 1 }, behind: { ...C, x: 60 }, foot: { ...C, call: 0 },
};
export const BEATS = chain(START, [
  ['彼得一抬头', 'sail', 7, { look: 1, cx: 214, cy: 146, z: 1.1 }],
  ['在岸上等着的那些人', 'ask', 7, { cx: 150, cy: 150, z: 1 }],
  ['他们要耶稣显一个', 'ask', 6, { point: 1, cx: 116, cy: 146, z: 1.6 }],
  ['彼得差一点就开口了', 'ask', 6, { itch: 1, cx: 292, cy: 162, z: 2.1 }],
  ['耶稣却说起了天气', 'ask', 7, { point: 0, itch: 0, cx: 220, cy: 122, z: 0.82 }],
  ['早晨天色又红又暗', 'morning', 7, { cx: 190, cy: 130, z: 0.9 }],
  ['你们知道分辨天空的脸色', 'ask', 7, { cx: 190, cy: 154, z: 1.3 }],
  ['除了约拿的记号', 'ask', 7, { cx: 130, cy: 160, z: 1.8 }],
  ['他就离开他们走了', 'leave', 8, { bx: 420, cx: 216, cy: 140, z: 0.86 }],
  ['有人把袋子翻过来抖了抖', 'sack', 7, { shake: 1, cx: 176, cy: 166, z: 1.7 }],
  ['偏偏这时候', 'sack', 6, { cx: 236, cy: 150, z: 1 }],
  ['门徒落到后面', 'sack', 7, { huddle: 1, cx: 142, cy: 158, z: 1.8 }],
  ['他已经在看，最近的村子', 'sack', 6, { look: 1, cx: 24, cy: 152, z: 1.35 }],
  ['你们这些小信的人', 'sack', 6, { look: 0, cx: 240, cy: 154, z: 1.2 }],
  ['不记得那五个饼', 'five', 7, { n: 1, cx: 200, cy: 170, z: 1.25 }],
  ['也不记得那七个饼', 'seven', 7, { n: 1, cx: 210, cy: 176, z: 1.4 }],
  ['我对你们说的不是饼呢', 'sackLate', 6, { cx: 190, cy: 160, z: 1.5 }],
  ['一个女人掐了一小块酵', 'knead', 7, { w: 1, cx: 190, cy: 186, z: 2 }],
  ['那么小的一块', 'risen', 7, { up: 1, cx: 214, cy: 196, z: 2.3 }],
  ['他们往北走了很远', 'cliff', 8, { x: 1, cx: 210, cy: 122, z: 0.76 }],
  ['在那里，耶稣问他们', 'cliff', 6, { cx: 232, cy: 150, z: 1.15 }],
  ['这个好答', 'cliff', 7, { eager: 1, cx: 170, cy: 158, z: 1.6 }],
  ['你们呢？你们说我是谁', 'whom', 5, { cx: 284, cy: 152, z: 1.5 }],
  ['刚才抢着说话的人', 'whom', 6, { hush: 1, cx: 176, cy: 146, z: 1.05 }],
  ['彼得想起那天夜里的水', 'water', 7, { hold: 1, cx: 186, cy: 180, z: 1.7 }],
  ['是永活的上帝的儿子', 'rock', 7, { say: 1, cx: 236, cy: 160, z: 1.9 }],
  ['约拿的儿子西门', 'rock', 7, { bless: 1, cx: 262, cy: 154, z: 1.45 }],
  ['我要在这磐石上建立', 'rock', 7, { cx: 230, cy: 128, z: 0.8 }],
  ['这是一双拉网的手', 'rock', 6, { hands: 1, bless: 0, cx: 226, cy: 184, z: 3 }],
  ['我要把天国的钥匙给你', 'rock', 8, { hands: 0, key: 1, cx: 266, cy: 166, z: 1.9 }],
  ['从来没有人对彼得说过', 'rock', 6, { look: 1, key: 0, cx: 168, cy: 156, z: 1.4 }],
  ['那一天，他走路的步子', 'proud', 7, { x: 250, cx: 210, cy: 150, z: 1.05 }],
  ['他必须上耶路撒冷去', 'south', 7, { cx: 214, cy: 146, z: 0.95 }],
  ['第三天复活', 'south', 7, { dark: 1, cx: 262, cy: 150, z: 1.35 }],
  ['后面半句，彼得没有听进去', 'aside', 6, { cx: 150, cy: 160, z: 2 }],
  ['他把耶稣拉到一边', 'aside', 7, { near: 1, grab: 1, cx: 246, cy: 154, z: 1.4 }],
  ['耶稣转过身来', 'aside', 5, { turn: 1, cx: 276, cy: 150, z: 1.7 }],
  ['撒旦，退到我后面去', 'aside', 6, { cx: 230, cy: 142, z: 0.95 }],
  ['彼得还伸着手', 'aside', 6, { cx: 252, cy: 166, z: 2.7 }],
  ['你是绊我脚的', 'aside', 6, { drop: 1, cx: 246, cy: 156, z: 1.5 }],
  ['他是路当中绊人的那一块', 'aside', 6, { cx: 206, cy: 214, z: 2.3 }],
  ['他没有回嘴，也没有走', 'aside', 7, { back: 1, cx: 130, cy: 150, z: 0.98 }],
  ['谁想跟在我后面', 'teach', 6, { cx: 230, cy: 150, z: 1.15 }],
  ['后面。彼得抬起头来', 'teach', 6, { up: 1, cx: 88, cy: 156, z: 2.2 }],
  ['要他自己背着木头', 'beam', 8, { x: 230, cx: 200, cy: 148, z: 1 }],
  ['谁想保住自己的性命', 'stand', 6, { cx: 270, cy: 152, z: 1.4 }],
  ['把全天下的好东西', 'cargo', 9, { low: 1, cx: 200, cy: 158, z: 1.1 }],
  ['人就算赚得了整个世界', 'cargo', 7, { cx: 226, cy: 172, z: 2.2 }],
  ['人子将要在他父的荣耀里', 'glory', 8, { on: 1, cx: 200, cy: 130, z: 0.95 }],
  ['站在这里的人当中', 'stand', 7, { cx: 170, cy: 148, z: 1.05 }],
  ['彼得隔着几步', 'behind', 7, { x: 214, cx: 226, cy: 154, z: 1.2 }],
  ['这样走了六天', 'foot', 8, { call: 1, cx: 200, cy: 128, z: 0.82 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, sadducee: { ...GOSPEL_FOLK.scribe2, top: '#a8783f', cloth: '#a8783f', shade: '#83592c', turban: '#efe4c8', wrap: undefined, edge: '#f4cf7d' }, sadducee2: { ...GOSPEL_FOLK.scribe, top: '#8f3f4a', cloth: '#8f3f4a', shade: '#6d2e38', turban: '#e6d3a8', wrap: undefined, edge: '#f4cf7d' }, trader: { ...GOSPEL_FOLK.rich } }), X = gospelStage(S, K);
  const { poly, limb, box, oval, glow, put, lens, person, cam } = S, { tone, crowd, loaf } = X.A;
  const RIM = { rim: 0.55, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1, wr = (n, m) => ((n % m) + m) % m;
  const going = (p, B, key, r = 6.4) => (now, n = 0) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * r + n : null);
  const ground = (w, x, y, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', breath: br(now, x), ...o });

  // ── 湖边，看天 ──
  function sail({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { time: 'dusk', boat: 0, nets: 0, far: 2 });
    lens(v, 1, () => { X.boat(236, 210 + Math.sin(now) * 1.6, 0.9, { now, time: 'dusk', oars: 0.6, crew: () => { X.jesus(-66, BOAT.floor - 6, now, { h: 100 }); person('peter', -14, BOAT.floor, { face: -1, nod: -0.34 * p.look, h1: p.look > 0.5 ? [16, -88] : [24, -50], breath: br(now), ...RIM }); for (const [w, x] of [['andrew', 40], ['john', 86]]) person(w, x, BOAT.floor, { sit: 1, seat: 18, face: -1, lean: 0.1 + Math.sin(now * 2.2) * 0.12, h1: [30, -38], h2: [26, -36] }); } }); });
  }
  const PARTY = [['scribe2', 8, 0], ['sadducee2', 44, 4], ['pharisee', 82, 1], ['sadducee', 120, 5]];
  function ask({ now, p }) {
    const v = cam(p, now), f = LAKE.floor, q = p.point, i = p.itch; X.lake(v, now, { time: 'dusk', nets: 0, far: 2 });
    lens(v, 1, () => {
      PARTY.forEach(([w, x, y], n) => person(w, x, f + y, { face: 1, breath: br(now, n), nod: n === 1 || n === 3 ? -0.12 * q : 0.03, h1: n === 3 ? [lerp(18, 20, q), lerp(-52, -116, q)] : n === 1 && q > 0.5 ? [16, -80] : null }));
      X.jesus(224, f, now, { h: 106 }); person('andrew', 334, f, { face: -1, breath: br(now, 5) }); person('peter', 284, f + 4, { face: -1, breath: br(now, 1), lean: 0.14 * i, h1: i > 0.4 ? [32, -78] : [14, -46], h2: i > 0.4 ? [22, -60] : null, ...RIM });
      if (i > 0.4) person('john', 312, f + 2, { face: -1, breath: br(now, 2), h1: [18, -66] }); else person('john', 312, f + 2, { face: -1, breath: br(now, 2) });
    });
  }
  /** 早晨又红又暗：要起风雨的湖 */
  function morning({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { time: 'dawn', boat: 0, far: 0 }); X.dim(0.34, '46,14,34');
    lens(v, 0.2, () => { for (let n = 0; n < 11; n++) { const x = -340 + wr(n * 120 + now * 9, 1300), y = 4 + RN[n] * 74; oval(x, y, 92, 17, `rgba(62,34,58,${0.6 + RN[n + 5] * 0.3})`); oval(x + 40, y - 9, 52, 14, 'rgba(84,42,60,.6)'); oval(x, y + 12, 66, 3, 'rgba(226,96,70,.7)'); } });
    lens(v, 1, () => { X.boat(330, 224, 0.9, { now, time: 'dusk', rot: -0.03 }); person('zebedee', 150, 246, { face: 1, nod: -0.2, h1: [16, -92], breath: br(now) }); person('davidboy', 192, 248, { k: 0.72, face: 1, nod: -0.24, h1: [18, -100], breath: br(now, 2) }); for (let n = 0; n < 8; n++) { const u = W1(now * 0.5 + RN[n]); limb([[-120 + u * 640, 150 + n * 13], [-70 + u * 640, 147 + n * 13]], `rgba(240,214,206,${0.35 * Math.sin(Math.PI * u)})`, 1.8); } });
  }
  function leave({ now, p, B }) {
    const v = cam(p, now), f = LAKE.floor, on = going(p, B, 'bx')(now); X.lake(v, now, { time: 'dusk', boat: 0, nets: 0, far: 1 }); lens(v, 0.16, () => glow(300, 120, 260, 0.55, '255,96,60'));
    lens(v, 1, () => { X.boat(p.bx, 204 + Math.sin(now) * 1.6, 0.76, { now, time: 'dusk', oars: on !== null ? 1 : 0.4, crew: () => { X.jesus(20, BOAT.floor - 6, now, { h: 100 }); person('peter', -44, BOAT.floor, { face: -1, breath: br(now) }); person('john', 74, BOAT.floor, { sit: 1, seat: 18, face: -1, h1: [30, -38], h2: [26, -36], lean: 0.1 + Math.sin(now * 2.2) * 0.12 }); } }); PARTY.forEach(([w, x, y], n) => person(w, x + 14, f + y, { face: n < 2 ? 1 : -1, breath: br(now, n), h1: [22, -58], h2: n % 2 ? [18, -54] : null, nod: 0.08 })); });
  }
  // ── 忘了带饼 ──
  function sack({ now, p, B }) {
    const v = cam(p, now), k = p.shake, h = p.huddle, l = p.look, late = B.set === 'sackLate', f = 250; X.lake(v, now, { nets: 0, boat: 0, time: 'day', far: 1 });
    lens(v, 0.9, () => { for (const [x, q] of [[-190, 1], [-120, 0.8], [-150, 1.1]]) S.house(x, 224, q); });
    lens(v, 1, () => {
      X.jesus(330, f - 2, now, { h: 106, lean: h > 0.5 || late ? -0.12 : 0.1 });
      const hud = late ? 1 : h, w = hud > 0.02 && hud < 0.98 && !late ? now * 6 : null; person('philipg', lerp(190, 132, hud), f, { face: 1, step: w, breath: br(now, 1), lean: 0.12 * hud, h1: hud < 0.5 ? [26, -66 + Math.sin(now * 8) * 2.4 * k] : [18, -46], h2: hud < 0.5 ? [22, -70 + Math.sin(now * 8) * 2.4 * k] : [15, -42] });
      const sx = lerp(190, 132, hud) + 25, sy = hud < 0.5 ? f - 66 + Math.sin(now * 8) * 2.4 * k : f - 44; put(sx, sy, hud < 0.5 ? 1 : 0.8, () => { poly([[-8, 0], [8, 0], [15, 27], [-15, 27]], '#a5764a'); oval(0, 27, 15, 3.6, '#4f3022'); limb([[-8, 0], [8, 0]], '#6d3f28', 2.6); }); if (k > 0.4 && hud < 0.5) for (let n = 0; n < 5; n++) { const t = W1(now * 0.8 + n / 5); oval(sx - 9 + n * 4.5, sy + 30 + t * 30, 1.4, 1.1, `rgba(236,206,150,${1 - t})`); }
      person('andrew', lerp(240, 190, hud), f + 3, { face: -1, step: w, breath: br(now, 2), lean: 0.14 * hud, h1: hud > 0.5 ? [16, -80] : null }); person('james', lerp(152, 98, hud), f - 3, { face: 1, step: w, breath: br(now, 3), lean: 0.12 * hud, h1: hud > 0.5 ? [16, -56] : null });
      const ps = l > 0.02 && l < 0.98 && !late; person('peter', lerp(lerp(276, 164, hud), 46, late ? 0 : l), f + 9, { face: l > 0.4 && !late ? -1 : late ? 1 : -1, step: ps ? now * 6 : w, breath: br(now), nod: l > 0.4 ? -0.08 : 0.06, h1: l > 0.4 && !late ? [15, -92] : late ? [15, -64] : [16, -50], lean: 0.08 * hud * (1 - l) });
    });
  }
  /** 数筐：一排排满满的 */
  const heap = (now, total, per, k, n0, x0, y0, dx, dy) => { for (let n = 0; n < total; n++) { const u = cl(n0 * total * 1.15 - n * 1.02); if (u < 0.02) continue; const r = Math.floor(n / per); X.basket(x0 + (n % per) * dx + (r % 2) * dx * 0.45, y0 + r * dy - (1 - u) * 26, k, { loaf: 5 }); } };
  function five({ now, p }) {
    const v = cam(p, now); X.hillside(v, now, { time: 'dusk', crowd: 50, lake: 1 });
    lens(v, 1, () => { heap(now, 12, 6, 0.86, p.n, 70, 244, 38, 24); person('peter', 322, 250, { face: -1, breath: br(now), h1: [26, -56], nod: 0.12 }); person('andrew', 356, 246, { face: -1, breath: br(now, 2) }); });
  }
  function seven({ now, p }) {
    const v = cam(p, now); X.desert(v, now, { time: 'dusk' }); lens(v, 0.8, () => crowd(-420, 150, 220, 30, now, { k: 0.95, seed: 5, spread: 14, face: 1, sit: 1, time: 'dusk' }));
    lens(v, 1, () => { heap(now, 6, 3, 1.4, p.n, 214, 238, 64, 30); person('peter', 146, 256, { face: 1, breath: br(now), lean: -0.06, h1: [22, -70], h2: [14, -66], nod: 0.04 }); X.basket(163, 206, 1.3, { loaf: 5 }); oval(163 + 14, 192, 4.4, 4.4, '#b57c55'); });
  }
  const bowlAt = (x, y, up) => { const h = lerp(6, 34, up); g.beginPath(); g.moveTo(x - 33, y - 24); g.bezierCurveTo(x - 32, y - 26 - h * 1.25, x + 32, y - 26 - h * 1.25, x + 33, y - 24); g.closePath(); g.fillStyle = '#ecdcb4'; g.fill(); poly([[x - 38, y - 26], [x + 38, y - 26], [x + 24, y], [x - 24, y]], '#b0683a'); limb([[x - 38, y - 26], [x + 38, y - 26]], '#dca066', 3); };
  function knead({ now, p }) {
    const v = cam(p, now); X.house(v, now, { time: 'night', lit: 1 });
    lens(v, 1, () => { X.A.table(216, 246, 108, 'day'); bowlAt(216, 224, 0.05); const q = Math.sin(now * 2.6); person('woman', 158, 244, { face: 1, lean: 0.3 + q * 0.05, nod: 0.12, h1: [48, -46 + q * 4], h2: [40, -44 - q * 4], breath: br(now) }); oval(206, 192 + q * 2, 7, 4.4, '#f3e6c4'); put(258, 224, 1, () => { oval(0, -3, 9, 3.4, '#a8683c'); oval(0, -7, 4.6, 3.6, '#cdb083'); }); });
  }
  function risen({ now, p }) {
    const v = cam(p, now), u = p.up; X.house(v, now, { time: 'dawn', lit: 0 });
    lens(v, 1, () => { X.A.table(216, 246, 108, 'day'); bowlAt(216, 224, u); const h = lerp(6, 34, u), top = 224 - 26 - h * 0.94; const e = 206; g.beginPath(); g.moveTo(170, e + 3); g.quadraticCurveTo(178, top - 3, 216, top - 4); g.quadraticCurveTo(254, top - 3, 262, e + 3); g.quadraticCurveTo(251, e + 11, 240, e + 5); g.quadraticCurveTo(228, e + 13, 216, e + 6); g.quadraticCurveTo(204, e + 13, 192, e + 5); g.quadraticCurveTo(181, e + 11, 170, e + 3); g.closePath(); g.fillStyle = '#7f9fb4'; g.fill(); for (const [x, q] of [[192, 4], [216, 0], [240, -4]]) { g.beginPath(); g.moveTo(x, e + 5); g.quadraticCurveTo(x + q * 0.6, lerp(e, top, 0.4), x + q * 2, lerp(e, top, 0.72)); g.strokeStyle = '#5f8199'; g.lineWidth = 1.8; g.stroke(); } limb([[173, e + 1], [181, e + 6.6], [192, e + 2], [204, e + 8.6], [216, e + 3], [228, e + 8.6], [240, e + 2], [251, e + 6.6], [259, e + 1]], '#f0e2bd', 1.8); person('woman', 320, 246, { face: -1, breath: br(now), h1: [16, -80], h2: [13, -74], nod: 0.1 }); });
  }

  // ── 北边的石崖 ──
  function rockwall(v, now, { time = 'day' } = {}) {
    S.sky(time, v, now, { sun: [40, 6, 14], hills: [tone('#93a0a0', time), tone('#7f9080', time)], y: 184 });
    lens(v, 0.6, () => {
      const c = tone('#c99a70', time), d = tone('#a87a56', time), l = tone('#dfb88c', time); poly([[36, 230], [44, 120], [70, 60], [92, 40], [110, -30], [160, -64], [250, -84], [420, -92], [700, -80], [1500, -96], [1900, -90], [1900, 230]], c); poly([[36, 230], [44, 120], [70, 60], [92, 40], [110, -30], [118, 60], [104, 150], [110, 230]], d);
      for (const [x, a, b] of [[176, -30, 60], [236, -50, 90], [368, -60, 30], [440, -40, 110], [520, -60, 80], [640, -50, 100], [780, -60, 60], [900, -30, 120]]) { limb([[x, a], [x + 6, (a + b) / 2], [x - 3, b]], d, 3); limb([[x + 9, a + 14], [x + 13, (a + b) / 2]], l, 2.4); } for (let n = 0; n < 12; n++) S.bush(130 + n * 90, -58 - (n % 3) * 9, 0.7, tone(n % 2 ? '#6f8a5a' : '#83985e', time));
      // 大山洞，水从里面流出来；壁龛和石像、小庙
      g.beginPath(); g.moveTo(262, 214); g.quadraticCurveTo(258, 126, 306, 110); g.quadraticCurveTo(366, 104, 376, 214); g.closePath(); g.fillStyle = tone('#4a3638', time); g.fill(); g.beginPath(); g.moveTo(284, 214); g.quadraticCurveTo(288, 150, 318, 140); g.quadraticCurveTo(350, 144, 356, 214); g.closePath(); g.fillStyle = tone('#2c2228', time); g.fill();
      for (const [x, y] of [[414, 130], [462, 118], [512, 134], [212, 128]]) { g.beginPath(); g.moveTo(x - 13, y + 38); g.lineTo(x - 13, y); g.arc(x, y, 13, Math.PI, 0); g.lineTo(x + 13, y + 38); g.closePath(); g.fillStyle = d; g.fill(); box(x - 16, y + 38, 32, 5, l); poly([[x - 5, y + 38], [x - 6, y + 12], [x + 6, y + 12], [x + 5, y + 38]], tone('#efe2ca', time)); oval(x, y + 6, 4, 4.6, tone('#efe2ca', time)); }
      X.A.shrine(150, 214, 0.62, time); box(-1500, 206, 3400, 900, tone('#a3a868', time)); poly([[288, 206], [354, 206], [330, 226], [300, 250], [240, 250], [276, 224]], tone('#6fa9b4', time)); for (let n = 0; n < 5; n++) { const u = W1(now * 0.3 + n / 5); limb([[lerp(318, 262, u), 207 + u * 38], [lerp(330, 280, u), 207 + u * 38]], `rgba(240,250,248,${0.7 * Math.sin(Math.PI * u)})`, 1.6); }
    });
    lens(v, 0.86, () => { X.olive(-60, 224, 1, now, time); X.olive(470, 226, 1.1, now, time); S.palm(-140, 226, 1.1, now); });
    lens(v, 1, () => { S.flat(230, tone('#b9b56e', time)); box(-1600, 236, 3600, 36, tone('#dcc294', time)); limb([[-1600, 236], [1900, 236]], tone('#a89660', time), 2.2); for (let n = 0; n < 56; n++) { const x = -760 + RN[n] * 1900; oval(x, 241 + RN[n + 60] * 26, 4 + RN[n + 90] * 9, 1.5 + RN[n + 90], tone(n % 2 ? '#c4a878' : '#ecd9b2', time)); limb([[x + 20, 286 + (n % 4) * 6], [x + 21 + Math.sin(now + n) * 1.4, 275 + (n % 4) * 6]], tone('#8f9450', time), 2); } });
  }
  const BAND = [['andrew', 56], ['thomas', 92], ['philipg', 128], ['james', 162]];
  function cliff({ now, p, B }) {
    const v = cam(p, now), late = B.set === 'whom', u = late ? 1 : cl((p.x + 60) / 61), mv = !late && u < 0.97 ? now * 6 : null, e = p.eager * (1 - (p.hush ?? 0)), dx = -230 * (1 - u), hu = p.hush ?? 0; rockwall(v, now, {});
    lens(v, 1, () => {
      X.jesus(312 + dx, 252, now, { h: 106, lean: mv ? 0.16 : 0 }); person('john', 366 + dx, 252, { face: mv ? 1 : -1, step: mv && mv + 3, breath: br(now, 9), ...RIM });
      BAND.forEach(([w, x], n) => person(w, x + dx, 251 + (n % 2) * 6, { face: 1, step: mv && mv + n, breath: br(now, n), lean: 0.1 * e, nod: 0.3 * hu * (n % 2 ? 1 : 0.6), h1: e > 0.4 ? [24 + (n % 2) * 6, -78 - ((Math.sin(now * 3 + n * 1.7) + 1) * 9)] : hu > 0.5 && n === 2 ? [13, -76] : null, h2: e > 0.4 && n % 2 ? [18, -58] : null }));
      person('peter', 214 + dx, 255, { face: 1, step: mv && mv + 2, breath: br(now), h1: e > 0.4 ? [20, -60] : null, nod: 0.05, ...RIM });
    });
  }
  /** 那天夜里：他往下沉，有人拉住他 */
  function water({ now, p }) {
    const v = cam(p, now), h = p.hold, st = 0.6, top = (x) => S.seaY(x, 3, now, st * 0.8, 190) + 1; X.afloat(v, now, { time: 'night', storm: st, x: 470, crew: () => person('john', -90, BOAT.floor, { k: BOAT.k, face: -1, h1: [26, -70] }),
      walk: () => { const x = 214, y = top(x) + lerp(46, 26, h), jx = 134; X.jesus(jx, top(jx) + 3, now, { h: 108, lean: 0.3 * h, to: [x - 30, y - 76], grip: h }); person('peter', x, y, { face: -1, h1: h > 0.35 ? [30, -76] : [26, -104 + Math.sin(now * 8) * 4], h2: h > 0.35 ? [26, -72] : [-20, -98 - Math.sin(now * 8) * 4], breath: br(now), nod: -0.1, ...RIM }); for (let n = 0; n < 8; n++) { const u = W1(now * 0.9 + n / 8); oval(x - 28 + n * 8, top(x) + 4 - Math.sin(u * 3.14) * 12, 2.6 * (1 - u) + 0.6, 2.6 * (1 - u) + 0.6, `rgba(226,240,246,${1 - u})`); } } });
  }
  /** 木头钥匙，一头竖着几根齿，很大，古时候的样子 */
  const key = (x, y, k, rot, a) => { if (a < 0.02) return; glow(x, y, 52 * k, 0.8 * a, '255,240,196'); S.fade(a, () => put(x, y, k, () => { limb([[-30, 0], [20, 0], [27, -7]], '#8a5a24', 7.4); limb([[-30, 0], [20, 0], [27, -7]], '#f0bf5a', 4.4); for (const u of [-27, -19, -11]) { limb([[u, -1], [u, -12]], '#8a5a24', 5.4); limb([[u, -1], [u, -11]], '#f0bf5a', 3); } }, rot)); };
  function rock({ now, p }) {
    const v = cam(p, now), b = p.bless, h = p.hands, k = p.key, l = p.look; rockwall(v, now, {});
    lens(v, 1, () => {
      const kx = 268, ky = 184; X.jesus(322, 252, now, { h: 106, bright: 1 + 0.15 * b, to: k > 0.05 ? [kx + 10, ky] : [246, 174], grip: Math.max(b, k), lean: -0.12 }); person('john', 376, 252, { face: -1, breath: br(now, 9) });
      BAND.forEach(([w, x], n) => person(w, x - 10, 251 + (n % 2) * 6, { face: 1, breath: br(now, n), lean: 0.12 * l * (n % 2), h1: l > 0.4 && n === 3 ? [13, -78] : null, nod: 0.05 }));
      person('peter', 222, 256, { face: 1, breath: br(now), h1: k > 0.4 ? [36, -70] : h > 0.4 ? [26, -58] : p.say > 0.4 && b < 0.5 ? [30, -70] : [16, -54], h2: k > 0.4 ? [32, -64] : h > 0.4 ? [18, -54] : null, nod: h > 0.4 ? 0.3 : l > 0.5 ? 0.12 : -0.05, ...RIM }); key(kx - 2, ky - 4, 0.95, -0.06 + Math.sin(now) * 0.03, k);
    });
  }
  function walkers(p, B, now, list, y = 252) { const st = going(p, B, 'x')(now); list.forEach(([w, dx, o], n) => person(w, p.x + dx, y + (n % 3) * 3, { face: 1, step: st === null ? null : st + n * 1.3, breath: br(now, n), ...o })); }
  function proud({ now, p, B }) {
    const v = cam(p, now); X.road(v, now, { time: 'dusk' });
    lens(v, 1, () => { X.jesus(p.x + 74, 250, now, { h: 106, lean: 0.14 }); walkers(p, B, now, [['james', -122, {}], ['thomas', -86, { h1: [22, -66] }], ['andrew', -52, { nod: 0.05 }], ['peter', 20, { lean: -0.1, nod: -0.16, h1: [20, -56], h2: [-18, -52], ...RIM }]]); });
  }
  /** 往南望：耶路撒冷 */
  function south({ now, p }) {
    const v = cam(p, now), d = p.dark; X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 0.5, () => X.A.holy(300, 160, 0.42, 'dusk')); if (d > 0.01) X.dim(0.42 * d, '26,12,36');
    lens(v, 1, () => { X.jesus(196, 250, now, { h: 106, bright: 1 - 0.2 * d }); BAND.forEach(([w, x], n) => person(w, x - 62, 251 + (n % 2) * 6, { face: 1, breath: br(now, n), nod: 0.24 * d })); person('peter', 146, 256, { face: 1, breath: br(now), nod: 0.1, h1: d > 0.5 ? [12, -74] : null, ...RIM }); });
  }
  const stone = (x, y, k = 1) => put(x, y, k, () => { oval(2, 2, 30, 5, 'rgba(60,34,30,.28)'); poly([[-27, 0], [-24, -15], [-9, -24], [11, -22], [25, -10], [28, 1], [10, 4], [-14, 4]], '#a8927c'); poly([[4, 4], [8, -21], [11, -22], [25, -10], [28, 1], [10, 4]], '#85705e'); limb([[-20, -14], [-8, -21], [7, -20]], '#cbb69c', 2.4); });
  function aside({ now, p }) {
    const v = cam(p, now), n0 = p.near, gr = p.grab, t = p.turn, d = p.drop, b = p.back; X.road(v, now, { time: 'day' });
    lens(v, 1, () => {
      const jx = lerp(214, 312, n0 * 0.97), px = b > 0.02 ? lerp(232, -48, b) : lerp(150, 232, n0), st = (n0 > 0.02 && n0 < 0.97) || (b > 0.02 && b < 0.97) ? now * 5.6 : null; stone(182, 268, 0.95);
      X.jesus(jx, 250, now, { h: 106, lean: lerp(-0.06 * gr, -0.2, t), bright: 1 + 0.2 * t }); BAND.forEach(([w, x], n) => person(w, x - 62 + (n > 1 ? 4 : 0), 249 + (n % 2) * 4, { face: 1, breath: br(now, n), nod: b > 0.6 ? 0.1 : 0, h1: n === 3 && gr > 0.5 && b < 0.4 ? [13, -78] : null }));
      const y = lerp(254, 246, b > 0.02 ? Math.sin(Math.PI * cl(b)) * 1 : 0) + (b > 0.5 ? 14 * (b - 0.5) : 0), urgent = Math.sin(now * 5) * 4 * (1 - t); person('peter', px, y, { face: b > 0.02 && b < 0.96 ? -1 : 1, step: st, breath: br(now), lean: lerp(0.16 * gr, -0.06, t) * (1 - b), nod: 0.28 * d, h1: b > 0.05 ? null : d > 0.5 ? [14, -44] : gr > 0.3 ? [t > 0.4 ? 36 : 42, -76] : [13, -62], h2: b > 0.05 || d > 0.5 ? null : gr > 0.3 ? (t > 0.4 ? [16, -52] : [28, -62 + urgent]) : null, ...(b < 0.5 ? RIM : {}) });
    });
  }
  function teach({ now, p }) {
    const v = cam(p, now), u = p.up; X.road(v, now, { time: 'day' });
    lens(v, 1, () => { X.jesus(322, 250, now, { h: 106 }); [['james', 262, 0], ['andrew', 228, 5], ['john', 192, 1], ['thomas', 154, 6]].forEach(([w, x, y], n) => person(w, x, 250 + y, { face: 1, breath: br(now, n), nod: 0.04, ...(n === 0 ? RIM : {}) })); person('peter', 86, 256, { face: 1, breath: br(now), nod: lerp(0.4, -0.1, u), h1: u > 0.5 ? [16, -56] : null }); person('levi', 24, 250, { face: 1, breath: br(now, 6) }); });
  }
  /** 背着木头出城的人 */
  function beam({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', 4)(now), x = p.x; X.road(v, now, { time: 'dusk', city: 0 }); lens(v, 0.7, () => { const c = tone('#cdb086', 'dusk'); box(-1500, 96, 1420, 120, c); for (let n = 0; n < 34; n++) box(-1500 + n * 42, 84, 24, 14, c); box(-90, 60, 74, 156, tone('#b5966c', 'dusk')); for (let n = 0; n < 3; n++) box(-90 + n * 27, 48, 18, 14, tone('#b5966c', 'dusk')); g.beginPath(); g.moveTo(-74, 216); g.lineTo(-74, 140); g.arc(-53, 140, 21, Math.PI, 0); g.lineTo(-32, 216); g.closePath(); g.fillStyle = '#3a2430'; g.fill(); });
    lens(v, 0.9, () => { crowd(40, 420, 224, 13, now, { k: 1.3, seed: 18, spread: 5, time: 'dusk' }); });
    lens(v, 1, () => { person('gsoldier', x + 74, 250, { face: 1, step: st, breath: br(now, 1) }); S.staff(x + 90, 250, 118); person('gsoldier', x - 100, 254, { face: 1, step: st && st + 2, breath: br(now, 2) }); S.staff(x - 84, 254, 118); person('barabbas', x, 254, { face: 1, lean: 0.62, nod: 0.18, step: st, h1: [26, -86], h2: [12, -84] }); put(x + 6, 254 - 88, 1, () => { limb([[-62, 9], [58, -7]], '#4a2f22', 13); limb([[-62, 7], [58, -9]], '#7a5238', 9); }); person('peter', 352, 266, { face: -1, breath: br(now), nod: 0.16 }); });
  }
  /** 装满全天下好东西的船，越来越低 */
  function cargo({ now, p }) {
    const v = cam(p, now), l = p.low; X.A.voyage(v, now, { storm: 0.12, time: 'dusk' });
    lens(v, 1, () => { box(-1600, 158, 3600, 900, tone('#7a5a7c', 'dusk')); X.ripples(162, 206, now, 'dusk', 0.45, 26); });
    lens(v, 1, () => X.boat(200, 208 + l * 25 + Math.sin(now * 0.9) * 1.8, 1, { now, time: 'dusk', rot: 0.012 * Math.sin(now * 0.8) + 0.03 * l, crew: () => {
      for (const [x, y, w, h, c, d] of [[-112, -22, 38, 30, '#8a5a34', '#f0b451'], [-72, -20, 36, 38, '#a8503f', '#f0d9a0'], [-104, -52, 40, 26, '#4f7f86', '#e8cf9a'], [70, -22, 40, 34, '#7a4f7f', '#f0b451'], [106, -26, 26, 24, '#8a5a34', '#f0d9a0'], [76, -56, 34, 24, '#c08a3f', '#6d3f28'], [-66, -58, 30, 24, '#8a6442', '#f0b451']]) { box(x, y - h, w, h, c, 3); limb([[x + 2, y - h * 0.55], [x + w - 2, y - h * 0.55]], d, 2.6); limb([[x + w / 2, y - h], [x + w / 2, y]], d, 2); }
      S.jar(52, -20, 0.95, '#b8683c'); for (const [x, y] of [[-84, -82], [94, -82]]) { poly([[x - 12, y], [x + 12, y], [x + 7, y - 8], [x - 7, y - 8]], '#e3c069'); oval(x, y - 9, 8, 4, '#f4dc8f'); }
      person('trader', 14, BOAT.floor, { k: 0.9, face: 1, breath: br(now), h1: [24, -58], h2: [22, -46], lean: 0.05 + 0.08 * l, nod: 0.12 + 0.1 * l }); put(35, -52, 1, () => { box(-15, -13, 30, 25, '#6d3f28', 3); box(-15, -13, 30, 8, '#8a5a34', 3); limb([[-15, -4], [15, -4]], '#f0b451', 2.4); box(-3, -6, 6, 7, '#f0b451', 1); }); person('sailor', -22, BOAT.floor, { k: 0.86, face: 1, h1: [24, -82 + Math.sin(now * 4) * 3], h2: [20, -60], breath: br(now, 2) });
    } }));
    lens(v, 1, () => { X.A.swell(now, 0.1, 'dusk'); if (l > 0.4) for (let n = 0; n < 9; n++) { const u = W1(now * 0.5 + n / 9); limb([[92 + n * 24, 214 + u * 6], [108 + n * 24, 212 + u * 6]], `rgba(255,236,206,${0.8 * (1 - u)})`, 2.4); } });
  }
  function glory({ now, p }) {
    const v = cam(p, now), o = p.on; X.desert(v, now, { time: 'dawn' });
    lens(v, 0.5, () => { glow(200, 120, 330 * o + 1, 0.8 * o, '255,238,190'); for (const [x, k] of [[60, 0.8], [104, 0.94], [296, 0.94], [340, 0.8], [14, 0.66], [386, 0.66]]) X.angel(x, 178, now, { a: o * 0.9, h: 92 * k }); X.jesus(200, 184, now, { h: 118, bright: 0.6 + 0.8 * o, a: o }); });
    lens(v, 0.84, () => crowd(-160, 560, 228, 44, now, { k: 1.15, seed: 30, spread: 26, time: 'dawn', arms: 0 }));
  }
  function stand({ now, p }) { teach({ now, p }); }
  function behind({ now, p, B }) {
    const v = cam(p, now); X.road(v, now, { time: 'dusk' });
    lens(v, 1, () => { X.jesus(p.x + 96, 250, now, { h: 106, lean: 0.14 }); walkers(p, B, now, [['john', -110, {}], ['andrew', -72, {}], ['peter', 6, { nod: 0.05, ...RIM }]]); });
  }
  function foot({ now, p }) {
    const v = cam(p, now), c = p.call; S.sky('dawn', v, now, { sun: [70, 130, 18], hills: ['#a08aa0', '#8c7a94'], y: 190 });
    lens(v, 0.5, () => { poly([[70, 214], [150, 120], [196, 74], [240, 10], [276, -40], [300, -58], [330, -30], [372, 14], [420, 60], [500, 120], [640, 214]], '#8f86a8'); poly([[300, -58], [330, -30], [372, 14], [420, 60], [500, 120], [640, 214], [380, 214], [330, 100]], '#75709a'); poly([[276, -40], [300, -58], [330, -30], [316, -20], [302, -30], [288, -18]], '#f6efe6'); limb([[210, 214], [250, 170], [226, 134], [270, 96], [256, 62], [290, 24]], '#c9b8b0', 2.4); });
    lens(v, 1, () => { S.flat(232, '#a89c78'); box(-1600, 238, 3600, 34, '#d8bc98'); for (let n = 0; n < 40; n++) oval(-700 + RN[n] * 1800, 243 + RN[n + 60] * 24, 4 + RN[n + 90] * 8, 1.6 + RN[n + 90], n % 2 ? '#bfa27e' : '#ead4b2'); X.olive(-30, 238, 1.1, now, 'dawn');
      X.jesus(278, 250, now, { h: 106, lean: -0.1 * c }); const u = ramp(c, 0.4, 1); [['peter', 206, 238], ['james', 166, 204], ['john', 128, 170]].forEach(([w, a, b], n) => person(w, lerp(a, b, u), 252 + n * 2, { face: 1, step: u > 0.02 && u < 0.98 ? now * 5.4 + n : null, breath: br(now, n), ...(n === 0 ? RIM : {}) })); [['andrew', 76], ['thomas', 42], ['philipg', 8]].forEach(([w, x], n) => person(w, x, 254 + (n % 2) * 4, { face: 1, breath: br(now, n + 4) })); });
  }
  return { sail, ask, morning, leave, sack, sackLate: sack, five, seven, knead, risen, cliff, whom: cliff, water, rock, proud, south, aside, teach, beam, cargo, glory, stand, behind, foot };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
