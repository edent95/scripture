// 《马可福音》第 5 章，「讲成故事」：坟地里的人能坐下来了；一个女人从人缝里摸到衣角；睚鲁等到的消息和后来的事。耶稣只画成一团光，邪灵不画。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BETHANY, GOSPEL_FOLK, HILL, HOUSE, LAKE, LIGHT, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 146, z: 1 }, G = GOSPEL_FOLK;
/** 本章自己的：gravewell 坟地里那个人好了以后，穿着别人给的衣服；swine 放猪的 */
const MORE = { gravewell: { ...G.graveman, top: '#d8c9a4', cloth: '#d8c9a4', shade: '#b3a37d', sash: '#7a5a3a', gown: 1, edge: '#e8cf9a' }, swine: { ...FOLK.servant, cloth: '#a58a5a', shade: '#836b42', sash: '#5a4030', turban: '#c9b48a' }, swine2: { ...FOLK.servant, cloth: '#7f7a5a', shade: '#625e44', beard: '#3a2a22' }, nurse: { ...G.mourner, top: '#6a5a62', cloth: '#6a5a62', shade: '#4f434a', wrap: '#a89aa0', band: '#4f434a' } };
const START = {
  arrive: { ...C, x: 60 }, tombs: { ...C, x: 330, cry: 0, sit: 0 }, spot: { ...C, x: 330 },
  land: { ...C, x: -150, kneel: 0, cry: 0, back: 0, calm: 0 }, pigs: { ...C, up: 0, run: 0, flat: 0 },
  sit: { ...C, folk: 0, fear: 0, beg: 0 }, depart: { ...C, x: 90, off: 0, hold: 0, turn: 0 }, home: { ...C, x: 40, tell: 0 },
  shore: { ...C, x: 440, down: 0, part: 0 }, street: { ...C, x: 0, jx: 0 },
  press: { ...C, wx: -20, bend: 0, turn: 0, out: 0, tell: 0, jump: 0 }, pay: { ...C, coins: 9, doc: 0 }, touch: { ...C, reach: 0, lit: 0 },
  after: { ...C, turn: 0, out: 0, jw: 0, down: 1 }, news: { ...C, come: 0, bow: 0, hush: 0 }, path: { ...C, x: 20 },
  wail: { ...C, inn: 0, laugh: 0, out: 0 }, room: { ...C, hold: 0, rise: 0, walk: 0, eat: 0, near: 0 }, handy: { ...C, close: 0, touch: 0 }, roomUp: { ...C, hold: 1, rise: 1, walk: 0, eat: 0, near: 1 },
};
export const BEATS = chain(START, [
  ['天亮的时候，船靠了岸', 'arrive', 7, { x: 190, cx: 210, cy: 140, z: 0.92 }],
  ['夜里在山上喊的那个人', 'tombs', 7, { cx: 300, cy: 130, z: 0.95 }],
  ['人们用铁链锁过他', 'tombs', 7, { x: 300, cx: 306, cy: 158, z: 1.7 }],
  ['后来就没有人来了', 'tombs', 7, { cry: 1, cx: 296, cy: 124, z: 1.15 }],
  ['断了的那截铁链', 'tombs', 6, { cry: 0, sit: 1, cx: 312, cy: 176, z: 2.6 }],
  ['他站在高处，远远看见', 'spot', 6, { x: 300, cx: 220, cy: 150, z: 1.05 }],
  ['他跑了起来', 'land', 6, { x: 120, back: 1, cx: 200, cy: 158, z: 1.1 }],
  ['可是跑到耶稣跟前', 'land', 6, { x: 196, kneel: 1, cx: 212, cy: 176, z: 1.6 }],
  ['我跟你有什么相干', 'land', 6, { cry: 1, cx: 200, cy: 186, z: 2.3 }],
  ['昨天夜里门徒在船上问', 'land', 6, { cry: 0.3, cx: 344, cy: 160, z: 1.9 }],
  ['他这样喊，是因为', 'land', 6, { cry: 0.8, cx: 236, cy: 168, z: 1.4 }],
  ['一个人的嘴里', 'land', 7, { cry: 1, cx: 190, cy: 190, z: 2.9 }],
  ['有一大群猪正在吃食', 'pigs', 7, { cx: 90, cy: 140, z: 1.25 }],
  ['坡上的猪忽然全抬起了头', 'pigs', 9, { up: 1, run: 1, cx: 220, cy: 150, z: 0.95 }],
  ['湖面上的水花', 'pigs', 6, { flat: 1, cx: 360, cy: 180, z: 1.3 }],
  ['放猪的人丢下棍子就跑', 'home', 6, { x: 330, cx: 220, cy: 156, z: 1.1 }],
  ['他们看见了那个人', 'sit', 7, { cx: 224, cy: 182, z: 2.1 }],
  ['他们从前怕他喊叫', 'sit', 6, { folk: 1, fear: 1, cx: 130, cy: 160, z: 1.3 }],
  ['亲眼看见的人又讲了一遍', 'sit', 7, { beg: 1, cx: 170, cy: 146, z: 0.95 }],
  ['耶稣就往船上走', 'depart', 7, { x: 168, hold: 1, cx: 210, cy: 164, z: 1.45 }],
  ['只有这个人求他', 'depart', 6, { cx: 196, cy: 160, z: 2.2 }],
  ['回家去，到你的亲人那里', 'depart', 6, { hold: 0.5, cx: 230, cy: 152, z: 1.5 }],
  ['船走远了', 'depart', 8, { off: 1, hold: 0, x: 150, turn: 1, cx: 200, cy: 140, z: 0.95 }],
  ['他就在低加波利', 'home', 7, { x: 214, tell: 1, cx: 226, cy: 150, z: 1.2 }],
  ['船回到这一边', 'shore', 6, { cx: 200, cy: 146, z: 0.9 }],
  ['人群忽然让出一条路', 'shore', 6, { x: 268, part: 1, cx: 250, cy: 156, z: 1.3 }],
  ['这么体面的一个人', 'shore', 6, { x: 232, down: 1, cx: 200, cy: 176, z: 1.7 }],
  ['我的小女儿快要死了', 'shore', 7, { cx: 214, cy: 200, z: 2.4 }],
  ['耶稣就跟他去了', 'street', 8, { x: 60, jx: 50, cx: 220, cy: 150, z: 1 }],
  ['人群里还有一个女人', 'press', 6, { wx: 8, cx: 90, cy: 160, z: 1.5 }],
  ['她看过许多医生', 'pay', 8, { coins: 0, doc: 1, cx: 196, cy: 178, z: 1.6 }],
  ['她听说了耶稣的事', 'press', 6, { wx: 30, cx: 60, cy: 152, z: 2.1 }],
  ['她把头巾拉低', 'press', 7, { wx: 92, bend: 1, cx: 128, cy: 180, z: 1.8 }],
  ['碰到了。', 'touch', 6, { reach: 1, z: 1.05 }],
  ['只是轻轻一下', 'touch', 7, { lit: 1, cx: 214, cy: 150, z: 1.25 }],
  ['她把手收回来', 'after', 6, { cx: 90, cy: 160, z: 1.7 }],
  ['耶稣站住了', 'after', 6, { turn: 1, cx: 190, cy: 150, z: 1.15 }],
  ['门徒都觉得奇怪', 'after', 6, { cx: 236, cy: 152, z: 1.7 }],
  ['耶稣还在向四周看', 'after', 6, { jw: 1, cx: 316, cy: 152, z: 2.3 }],
  ['那女人知道自己身上', 'after', 8, { jw: 0, out: 1, cx: 150, cy: 176, z: 1.5 }],
  ['你的信救了你', 'after', 7, { down: 0.35, cx: 140, cy: 184, z: 2.3 }],
  ['话还没有说完', 'news', 5, { come: 1, cx: 290, cy: 154, z: 1.3 }],
  ['何必还麻烦老师呢', 'news', 6, { cx: 316, cy: 152, z: 1.9 }],
  ['睚鲁站在那里，一动不动', 'news', 6, { bow: 1, hush: 1, cx: 258, cy: 150, z: 2.6 }],
  ['不要怕，只要信', 'news', 7, { bow: 0.4, cx: 224, cy: 156, z: 1.7 }],
  ['他不让别人跟着', 'path', 7, { x: 150, cx: 200, cy: 148, z: 1 }],
  ['还没进门就听见哭声了', 'wail', 7, { cx: 210, cy: 150, z: 1 }],
  ['你们为什么吵嚷哭泣', 'wail', 6, { inn: 1, cx: 120, cy: 160, z: 1.4 }],
  ['哭的人笑起来了', 'wail', 6, { laugh: 1, cx: 268, cy: 164, z: 1.6 }],
  ['他把他们都赶了出去', 'wail', 7, { out: 1, laugh: 0, cx: 200, cy: 150, z: 1.05 }],
  ['屋里只点着一盏灯', 'room', 7, { near: 0.2, cx: 212, cy: 176, z: 1.5 }],
  ['大利大，古米', 'handy', 7, { touch: 1, z: 1.1 }],
  ['睚鲁先看见的是手指', 'handy', 6, { close: 1, z: 1.3 }],
  ['小姑娘坐起来，下了地', 'roomUp', 8, { walk: 1, cx: 200, cy: 158, z: 1.15 }],
  ['她母亲捂着嘴', 'roomUp', 6, { cx: 326, cy: 158, z: 1.8 }],
  ['给她拿点东西吃', 'roomUp', 6, { walk: 0.5, cx: 160, cy: 160, z: 1.4 }],
  ['睚鲁把一块饼掰开', 'roomUp', 9, { walk: 0, eat: 1, cx: 224, cy: 180, z: 2.1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...G, ...MORE }), X = gospelStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, sky, flat, bush, rock } = S, { tone, crowd, little, loaf, chainOf } = X.A, mix = X.mix;
  const RIM = { rim: 0.5, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1, LOOK = { ...FOLK, ...G, ...MORE };
  const go = (p, B, key, now) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.4 ? now * 7 : null);
  const veil = (a, c = '14,16,52') => X.dim(a, c);
  /** 跪着：小腿贴地，裁掉膝盖以下 */
  const kneel = (who, x, y, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1; limb([[x - 3 * f * k, y - 4 * k], [x - 21 * f * k, y - 3 * k]], LOOK[who].shade, 8 * k); g.save(); g.beginPath(); g.rect(x - 400, y - 600, 800, 600); g.clip(); person(who, x, y + 25 * k, o); g.restore(); };
  const handAt = (x, y, h, { k = 1, face = 1, lean = 0, o = 5 } = {}) => { const sx = Math.sin(lean) * 35 + o, sy = -47 - Math.cos(lean) * 35 + 5, d = Math.hypot(h[0] - sx, h[1] - sy), q = d > 39.8 ? 39.8 / d : 1; return [x + face * k * (sx + (h[0] - sx) * q), y + k * (sy + (h[1] - sy) * q)]; };
  /** 挂在手腕上的一截断链 */
  const link = (x, y, n, now, sway = 1) => { for (let q = 0; q < n; q++) { const a = Math.sin(now * 2.2 + q * 0.5) * q * 0.7 * sway; g.beginPath(); g.ellipse(x + a, y + 4 + q * 6, q % 2 ? 1.6 : 3, 4, 0, 0, 6.283); g.strokeStyle = q % 2 ? '#8f939c' : '#6a6e78'; g.lineWidth = 1.8; g.stroke(); } };
  const mess = (x, y, now) => { for (let n = 0; n < 7; n++) limb([[x + (n - 3) * 2.4, y - 3], [x + (n - 3) * 5 + Math.sin(now * 3 + n) * 1.6, y - 13 + Math.abs(n - 3) * 3]], '#1d1518', 2.4); };
  /** 坟地里的人：乱发、手腕上的断链 */
  const wild = (x, y, now, o = {}) => { const h1 = o.h1 ?? [16, -44]; person('graveman', x, y, { ...o, h1 }); const f = o.face ?? 1, l = o.lean ?? 0, n = l * 0.55 + (o.nod ?? 0), hx = Math.sin(l) * 35 + Math.sin(n) * 15, hy = -47 - Math.cos(l) * 35 - Math.cos(n) * 15; mess(x + f * (hx - 3), y + hy - 4, now); const [a, b] = handAt(x, y, h1, o); oval(a - f * 3, b + 1, 4.6, 3.4, '#6a6e78'); link(a - f * 3, b + 2, 5, now); };

  /** 石壁上凿出来的坟 */
  function tombsBack(v, now, time = 'dawn') {
    X.hillside(v, now, { time, crowd: 0, flowers: 0 });
    lens(v, 1, () => { const a = tone('#b5a38c', time), d = tone('#8f7d6a', time); poly([[214, 236], [236, 150], [276, 96], [350, 62], [440, 40], [560, 48], [700, 30], [1900, 20], [1900, 260], [214, 240]], a); poly([[440, 40], [560, 48], [700, 30], [1900, 20], [1900, 260], [470, 230], [430, 120]], d); for (let n = 0; n < 16; n++) limb([[260 + RN[n] * 380, 90 + RN[n + 20] * 90], [284 + RN[n] * 380, 96 + RN[n + 20] * 90]], 'rgba(80,58,48,.3)', 2);
      for (const [x, y, w] of [[352, 200, 24], [440, 198, 22], [536, 196, 24], [404, 128, 15], [500, 124, 15]]) { box(x - w - 6, y - w * 2.5 - 6, w * 2 + 12, w * 2.5 + 8, tone('#9c8a76', time), 4); g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w, y - w * 1.5); g.arc(x, y - w * 1.5, w, Math.PI, 0); g.lineTo(x + w, y); g.closePath(); g.fillStyle = '#231b26'; g.fill(); }
      flat(HILL.y(330) + 2, tone('#b9b768', time)); poly([[-1500, 400], [-1500, 252], [90, 252], [200, 226], [300, 200], [1900, 200], [1900, 400]], tone('#b3a878', time)); for (let n = 0; n < 26; n++) { const x = -200 + RN[n] * 800, y = HILL.y(x) + 6 + RN[n + 60] * 50; oval(x, y, 4 + RN[n + 9] * 7, 2, tone('#8f8272', time)); } rock(468, 206, 1, tone('#a3937e', time), tone('#7f6f5e', time)); rock(236, 226, 0.8, tone('#a3937e', time), tone('#7f6f5e', time)); });
  }
  function arrive({ now, p }) {
    const v = cam(p, now); X.lake(v, now, { time: 'dawn', boat: 0, nets: 0, far: 0 }); lens(v, 0.6, () => { poly([[420, 206], [500, 120], [620, 70], [900, 50], [1500, 60], [1500, 300], [420, 300]], '#8f7a78'); for (const [x, y] of [[560, 170], [620, 150], [690, 166]]) { box(x - 8, y - 18, 16, 20, '#2a1f2a', 7); } });
    lens(v, 1, () => { X.boat(p.x, 210 + Math.sin(now) * 1.4, 0.9, { now, time: 'dawn', oars: 1, crew: () => { X.jesus(96, -16, now, { h: 90 }); person('john', -96, -8, { k: 0.86, breath: br(now, 1) }); person('james', -56, -4, { k: 0.86, sit: 1, seat: 18, face: -1, lean: 0.12, h1: [30, -36], h2: [26, -34] }); person('peter', -6, -4, { k: 0.86, sit: 1, seat: 18, face: -1, lean: 0.12, h1: [30, -36], h2: [26, -34] }); person('andrew', 46, -4, { k: 0.86, h1: [18, -84], ...RIM }); } }); });
  }
  function tombs({ now, p, B }) {
    const v = cam(p, now); tombsBack(v, now); const y = 212, c = p.cry; lens(v, 1, () => {
      if (p.sit > 0.05) { const q = p.sit; person('graveman', p.x, y + 4, { sit: q, seat: 14, face: -1, lean: 0.35 * q, nod: 0.35 * q, h1: [28, -30], h2: [20, -26], breath: br(now) }); const l = 0.35 * q, n = l * 0.55 + 0.35 * q, sx = -4 * q + Math.sin(l) * 35, sy = lerp(-47, -14, q) - Math.cos(l) * 35; mess(p.x - (sx + Math.sin(n) * 15 - 3), y + 4 + sy - Math.cos(n) * 15 - 4, now); oval(p.x - 27, y - 25, 4.8, 3.6, '#6a6e78'); link(p.x - 27, y - 24, 5, now, 0.5); }
      else wild(p.x, y, now, { face: -1, step: go(p, B, 'x', now), lean: lerp(0.18, -0.14, c), nod: -0.3 * c, h1: [lerp(16, 20, c), lerp(-44, -104, c)], h2: [lerp(10, -16, c), lerp(-42, -100, c)], breath: br(now) + c * Math.sin(now * 6) });
      for (const [a, b] of [[262, 224], [372, 216], [392, 218]]) link(a, b - 8, 1, 0, 0), limb([[a, b], [a + 14, b + 2]], '#6a6e78', 3); });
  }
  function spot({ now, p }) { const v = cam(p, now); tombsBack(v, now); lens(v, 0.9, () => { X.boat(-6, 214, 0.5, { now, time: 'dawn' }); X.jesus(74, 234, now, { h: 52 }); little(54, 236, 1.9, '#5f7f9a', {}); little(42, 234, 1.9, '#9a6a4a', {}); }); lens(v, 1, () => wild(p.x, 214, now, { face: -1, lean: 0.2, h1: [22, -78], h2: [14, -40], breath: br(now) })); }
  /** 湖边：他跑下来，跪倒 */
  function land({ now, p, B }) {
    const v = cam(p, now), c = p.cry, k = p.kneel, sh = c * Math.sin(now * 17) * 1.1; X.lake(v, now, { time: 'day', nets: 0, far: 0 });
    lens(v, 1, () => {
      for (const [w, x, d] of [['andrew', 398, 2], ['john', 364, 0], ['james', 332, 1]]) person(w, x + p.back * 6, 240, { face: -1, k: 0.96, lean: -0.12 * p.back, h1: d === 1 ? [26, -66] : [16, -58], h2: d === 1 ? [20, -52] : null, breath: br(now, x), ...RIM });
      X.jesus(272, 250, now, { h: LIGHT.stand + 4, lean: -0.1 }); person('peter', 304, 252, { face: -1, lean: -0.14 * p.back, h1: [24, -62], h2: [18, -50], breath: br(now), ...RIM });
      if (k < 0.05) wild(p.x, 252, now, { step: now * 11, lean: 0.35, h1: [30, -70], h2: [-10, -58] });
      else { const o = { face: 1, lean: 0.34 + 0.12 * Math.sin(now * 2) * c, nod: 0.1 - 0.3 * c, h1: [28, lerp(-40, -72, c) + sh], h2: [18, lerp(-38, -66, c) - sh], breath: br(now), rim: 0.6, rimC: LIGHT.rim }; kneel('graveman', p.x + sh, 252, o); const n = o.lean * 0.55 + o.nod; mess(p.x + sh + Math.sin(o.lean) * 35 + Math.sin(n) * 15 - 3, 277 - 47 - Math.cos(o.lean) * 35 - Math.cos(n) * 15 - 4, now); const [a, b] = handAt(p.x + sh, 277, o.h1, o); oval(a - 3, b + 1, 4.8, 3.6, '#6a6e78'); link(a - 3, b + 2, 5, now * (1 + c * 3)); }
      if (c > 0.5) for (let n = 0; n < 9; n++) { const u = W1(now * 0.9 + n / 9); limb([[60 + u * 300, 150 + n * 11], [84 + u * 300, 148 + n * 11]], `rgba(250,236,206,${0.4 * (c - 0.4) * Math.sin(Math.PI * u)})`, 2); }
    });
  }
  /** 猪，头朝右 */
  const pig = (x, y, k, now, { head = 0, run = 0, c = '#d9a08f', rot = 0 } = {}) => put(x, y, k, () => { for (const [i, u] of [-9, -5, 7, 11].entries()) { const q = run * Math.sin(now * 15 + i * 1.6 + x * 0.1) * 5; limb([[u, -8], [u + q, 0]], mix(c, '#5a3438', 0.3), 3); } oval(0, -13, 15, 8.4, c); const hy = lerp(-5, -17, head); oval(15, hy, 6.8, 5.8, c); box(19, hy - 2, 5, 5, mix(c, '#7a3f42', 0.35), 2); poly([[10, hy - 4], [13, hy - 11], [17, hy - 5]], mix(c, '#5a3438', 0.2)); limb([[-15, -15], [-19, -18], [-17, -21]], c, 1.8); }, rot);
  function pigs({ now, p, s }) {
    const v = cam(p, now), edge = 236, t = p.run * 9 * cl(s / 9); sky('day', v, now, { sun: [330, 16, 15], hills: ['#a0909a', '#8c8272'], y: 184 }); lens(v, 0.4, () => { box(-1600, 182, 3600, 900, '#4f9ab4'); X.ripples(186, 230, now, 'day', 0.4, 24); });
    lens(v, 1, () => {
      box(-1600, 246, 3600, 900, '#3f86a2'); X.ripples(250, 300, now, 'day', 0.5, 36);
      const top = (x) => 150 + Math.max(0, (x - 20) * 0.06) - Math.max(0, -x * 0.12); poly([[-1600, -20], [-300, 108], [-100, 138], [20, 150], [edge, 163], [edge + 8, 182], [edge - 6, 216], [edge + 16, 240], [edge + 6, 262], [-1600, 262]], '#a89a6a'); poly([[edge - 60, 164], [edge, 163], [edge + 8, 182], [edge - 6, 216], [edge + 16, 240], [edge + 6, 262], [edge - 74, 262], [edge - 40, 210]], '#8a7458'); limb([[-300, 108], [-100, 138], [20, 150], [edge, 163]], '#c5c27a', 6); for (let n = 0; n < 40; n++) { const x = -420 + n * 16; limb([[x, top(x) + 2], [x + Math.sin(now + n) * 1.4, top(x) - 6]], '#8f9a4c', 1.8); }
      const N = 62; for (let n = 0; n < N; n++) { const x0 = 206 - n * 8.6 - RN[n] * 9, row = n % 4, start = 0.8 + (n % 9) * 0.09, d = Math.max(0, t - start), run = p.run > 0.02 && d > 0 ? 1 : 0, x = x0 + d * 116 + d * d * 5, c = ['#d9a08f', '#c98a7a', '#8a6a5e', '#e3b3a0'][n % 4]; if (p.flat > 0.02) break;
        if (x < edge + 4) pig(x, top(x) + 4 + row * 7, 1, now + n, { head: Math.max(p.up, 0), run, c }); else { const f = (x - edge - 4) / 130, y = 168 + row * 4 + f * 40 + f * f * 60; if (y < 250) pig(edge + 6 + f * 76, y, 1, now + n, { head: 1, run: 1, c, rot: Math.min(1.2, f * 1.6) }); else if (f < 2.2) { const u = cl((f - 0.85) / 1.3), sx = edge + 72 + row * 16 + RN[n] * 14; for (let m = 0; m < 5; m++) oval(sx + (m - 2) * 11 * (0.4 + u), 250 - Math.sin(Math.PI * u) * (26 + m % 2 * 16), 4.6 * (1 - u) + 0.6, 6 * (1 - u) + 0.6, `rgba(236,248,250,${0.9 * (1 - u)})`); } } }
      const w = p.flat, fl = p.run > 0.5 ? 1 - 0.85 * w : 0; if (fl > 0.02) for (let n = 0; n < 7; n++) { const u = W1(now * 0.3 + n / 7); g.beginPath(); g.ellipse(edge + 104, 262, 20 + u * 120, 4 + u * 13, 0, 0, 6.283); g.strokeStyle = `rgba(236,248,250,${0.7 * fl * (1 - u)})`; g.lineWidth = 2; g.stroke(); }
      if (w > 0.02) for (let n = 0; n < 8; n++) oval(edge + 60 + RN[n] * 110, 262 + RN[n + 9] * 18, 3, 1.6, `rgba(240,250,250,${0.8 * (1 - w * 0.6)})`);
      const hu = cl(p.run * 2); for (const [q, x] of [['swine', 26], ['swine2', -46]]) { const y = top(x) + 30; if (hu < 0.5) S.staff(x + 24, y + 2, 74); else limb([[x + 10, y + 3], [x + 70, y + 6]], '#8a5a34', 3); person(q, x, y, { k: 0.86, h1: hu > 0.5 ? [16, -98] : [26, -50], h2: hu > 0.5 ? [-12, -98] : null, lean: -0.1 * hu, breath: br(now, x) }); }
    });
  }
  /** 他穿着衣服坐在耶稣旁边；城里的人来看 */
  function sit({ now, p }) {
    const v = cam(p, now), F = p.folk, f = p.fear; X.lake(v, now, { nets: 0, far: 1 });
    lens(v, 0.92, () => { if (F > 0.02) crowd(-360, 60 - 0, 236, Math.round(18 * F), now, { k: 1.5, seed: 9, spread: 6, face: 1 }); });
    lens(v, 1, () => {
      person('james', 330, 246, { face: -1, breath: br(now, 1), ...RIM }); person('john', 362, 250, { face: -1, breath: br(now, 2), ...RIM }); X.jesus(272, 256, now, { h: LIGHT.sit + 12 });
      person('gravewell', 216, 262, { sit: 1, seat: 12, legs: 'cross', face: 1, h1: [25, -30 + Math.sin(now * 0.9) * 2], h2: [19, -25], nod: 0.32, lean: 0.08, breath: br(now), ...RIM }); for (const [a, b] of [[176, 262], [186, 266]]) link(a, b - 6, 1, 0, 0); limb([[164, 266], [184, 268]], '#6a6e78', 3);
      const x0 = lerp(-130, 0, F), st = F > 0.02 && F < 0.98 ? now * 7 : null; for (const [w, x, n] of [['citizen', 96, 0], ['woman2', 62, 1], ['swine', 28, 2], ['man2', -8, 3], ['elder', -44, 4], ['woman', -80, 5]]) person(LOOK[w] ? w : 'man', x + x0 - f * 6, 252 + (n % 2) * 6, { face: n === 2 && p.beg > 0.4 ? -1 : 1, step: st, lean: -0.1 * f + 0.2 * p.beg * (n === 0 || n === 4 ? 1 : 0), h1: p.beg > 0.4 && (n === 0 || n === 4) ? [27, -54 + Math.sin(now * 2 + n) * 3] : n === 2 && p.beg > 0.4 ? [30, -76] : f > 0.4 && n % 2 ? [12, -70] : null, h2: p.beg > 0.4 && (n === 0 || n === 4) ? [22, -50] : null, breath: br(now, n) });
    });
  }
  /** 他拉住船边，船走了 */
  function depart({ now, p, B }) {
    const v = cam(p, now), o = p.off, bx = lerp(300, 262, o), k = lerp(0.92, 0.26, ramp(o, 0, 1)), by = lerp(212, 188, ramp(o, 0, 1)); X.lake(v, now, { boat: 0, nets: 0, far: 0 });
    const boat = () => X.boat(bx, by + Math.sin(now) * 1.2, k, { now, sail: cl(o * 2), oars: o, crew: () => { X.jesus(-70, -16, now, { h: 100, lean: p.hold > 0.3 ? -0.14 : 0, to: [-128, -44], grip: p.hold > 0.3 && p.hold < 0.8 ? 1 : 0 }); person('john', 60, -4, { k: 0.86, face: -1, breath: br(now, 1) }); person('peter', 10, -4, { k: 0.86, face: -1, breath: br(now), ...RIM }); person('andrew', 100, -4, { k: 0.86, sit: 1, seat: 18, face: -1 }); } });
    boat(); lens(v, 0, () => {});
    lens(v, 1, () => { const t = p.turn, st = go(p, B, 'x', now), face = 1; person('gravewell', p.x, 251, { face, step: st, lean: 0.22 * p.hold, h1: p.hold > 0.1 ? [lerp(10, 34, p.hold), -48] : [6, -40], h2: p.hold > 0.1 ? [lerp(6, 30, p.hold), -54] : null, nod: -0.06, breath: br(now), rim: 0.5 * (1 - t), rimC: LIGHT.rim }); });
  }
  function home({ now, p, B }) {
    const v = cam(p, now), t = p.tell; X.road(v, now, { city: 1, time: t > 0.01 || B.p.tell ? 'day' : 'day' });
    lens(v, 1, () => { if (B.p.tell) { const st = go(p, B, 'x', now); for (const [w, x, f] of [['woman2', 288, -1], ['man', 322, -1], ['boy', 262, -1], ['elder', 356, -1], ['woman', 130, 1], ['bearer1', 96, 1]]) person(w, x, 254 + (x % 3) * 3, { face: f, k: w === 'boy' ? 0.7 : 1, h1: x % 4 === 0 ? [14, -74] : null, nod: -0.04, breath: br(now, x) }); person('gravewell', p.x, 262, { step: st, face: 1, h1: st ? null : [26, -84 + Math.sin(now * 2) * 4], h2: st ? null : [14, -62], breath: br(now) }); }
      else { person('swine', p.x, 256, { step: now * 11, lean: 0.28, h1: [28, -72], h2: [-8, -56] }); person('swine2', p.x - 62, 262, { step: now * 11 + 1, lean: 0.24, h1: [26, -66], h2: [-10, -54] }); for (const [w, x] of [['woman', 372], ['man2', 410], ['bearer3', 446]]) person(w, x, 254, { face: -1, h1: [18, -60], breath: br(now, x) }); } });
  }
  /** 船回来了：人群让开，睚鲁俯伏下来 */
  function shore({ now, p, B }) {
    const v = cam(p, now), q = p.part, d = p.down; X.lake(v, now, { nets: 0, boat: 1 });
    lens(v, 0.9, () => { crowd(-340, 90, 234, 16, now, { k: 1.45, seed: 5, spread: 8, face: 1 }); crowd(330 + 40 * q, 760, 234, 18, now, { k: 1.45, seed: 40, spread: 8, face: -1 }); });
    lens(v, 1, () => {
      person('peter', 104, 250, { breath: br(now), ...RIM }); person('john', 72, 254, { breath: br(now, 1) }); X.jesus(158, 254, now, { h: 108, lean: 0.25 * d }); const st = go(p, B, 'x', now);
      for (const [w, x, n] of [['man2', 292, 0], ['woman', 322, 1], ['bearer4', 352, 2]]) person(w, x + q * (n === 0 ? 34 : 26), 248 - n, { face: -1, lean: -0.05 * q, breath: br(now, x) });
      if (d < 0.05) person('jairus', p.x, 258, { face: -1, step: st, lean: 0.08, h1: [20, -52] }); else X.bowing('jairus', p.x + 14 * d, 260, d * (0.9 + 0.08 * Math.sin(now * 1.5)), { face: -1, breath: br(now), ...RIM });
      for (const [w, x, n] of [['elder', 356, 0], ['woman2', 392, 1]]) person(w, x + q * 20, 262 + n * 3, { face: -1, breath: br(now, n) });
    });
  }
  // 街上：人挤着人往前挪
  const FOLKS = ['man2', 'woman', 'bearer1', 'elder', 'woman2', 'bearer3', 'man', 'hired2', 'bearer4', 'taxman'];
  const jam = (list, now, move = 1) => { for (const [w, x, y, f = 1, o = {}] of list) person(w, x + Math.sin(now * 1.7 + x) * 1.6 * move, y, { face: f, step: move > 0.5 ? now * 3.2 + x : null, breath: br(now, x), lean: 0.05 * move, ...o }); };
  function street({ now, p }) {
    const v = cam(p, now), x = p.x; X.town(v, now, { crowd: 12 });
    lens(v, 1, () => { jam([['man2', x - 6, 250], ['woman2', x + 30, 248], ['bearer3', x + 124, 249], ['elder', x + 226, 248], ['bearer1', x + 260, 250, -1]], now); X.jesus(x + 96, 258, now, { h: 108, lean: 0.12 }); person('peter', x + 62, 256, { step: now * 3.2, ...RIM }); person('james', x + 132, 258, { step: now * 3.2 + 1, face: 1, h1: [28, -58], h2: [-20, -52], ...RIM }); person('jairus', x + 170 + p.jx * 0.3, 262, { face: Math.sin(now * 0.9) > 0.3 ? -1 : 1, step: now * 5, h1: [30, -62], lean: 0.12 }); jam([['bearer4', x - 34, 270], ['woman', x + 14, 272], ['hired2', x + 108, 274], ['taxman', x + 214, 272, -1]], now); });
  }
  /** 人缝里：她从后面挤进来 */
  const pressBase = (v, now, move) => { X.town(v, now, { crowd: 12 }); lens(v, 1, () => { jam([['elder', 20, 247], ['bearer3', 74, 246], ['man2', 128, 247], ['bearer1', 246, 246, -1], ['woman2', 292, 248, -1]], now, move); }); };
  function press({ now, p, B }) {
    const v = cam(p, now), b = p.bend; pressBase(v, now, 1); const st = go(p, B, 'wx', now);
    lens(v, 1, () => { X.jesus(196, 258, now, { h: 108, lean: 0.1 }); person('peter', 230, 256, { step: now * 3, ...RIM }); person('jairus', 330, 258, { step: now * 5, h1: [30, -60] });
      person('bleeder', p.wx, 262, { step: st, lean: 0.1 + 0.5 * b, nod: 0.12, h1: [lerp(9, 38, b), lerp(-66, -46, b)], h2: [lerp(5, 8, b), lerp(-60, -64, b)], breath: br(now) });
      jam([['hired2', -30, 268], ['bearer4', lerp(84, 44, b), 276], ['woman', 152, 278]], now); });
  }
  function pay({ now, p }) {
    const v = cam(p, now); X.bethany(v, now, { time: 'dusk', lit: 0.6, open: 0 }); const n = Math.round(p.coins);
    lens(v, 1, () => { X.A.table?.(230, 250, 90); box(176, 214, 108, 7, '#a5764a', 2); for (const u of [182, 272]) box(u, 220, 7, 34, '#6b4a32'); for (let q = 0; q < 6; q++) S.jar(258 + (q % 3) * 14 - (q > 2 ? 8 : 0), 214 - (q > 2 ? 0 : 1), 0.5, ['#7f8f5a', '#b8683c', '#5f7f8a'][q % 3]); for (let q = 0; q < n; q++) { oval(196 + (q % 5) * 10, 211 - Math.floor(q / 5) * 3, 5, 2.4, '#8a6a34'); oval(196 + (q % 5) * 10, 210 - Math.floor(q / 5) * 3, 5, 2.2, '#e3c069'); }
      const w = p.doc; person('scribe2', lerp(322, 344, w), 256, { face: -1, h1: [lerp(44, 24, w), lerp(-50, -60, w)], nod: 0.1, breath: br(now, 2) }); if (w > 0.5) oval(lerp(300, 318, w), 197, 4.6, 3.4, '#e3c069');
      person('bleeder', 138, 256, { sit: 1, seat: 24, face: 1, h1: [lerp(44, 34, w), -44], h2: [16, -34], nod: 0.18 + 0.2 * w, lean: 0.14 + 0.12 * w, breath: br(now) }); box(118, 232, 34, 6, '#7d5a3e', 2); for (const u of [122, 145]) box(u, 238, 5, 18, '#6b4a32'); poly([[160, 214], [163, 206], [176, 205], [180, 214]], '#8a5a3a'); });
  }
  /** 近看：一只手从人缝里伸过来，碰到衣边 */
  function touch({ now, p }) {
    const v = cam(p, now), r = p.reach, q = p.lit; S.wash(['#6f665f', '#8a7a68', '#a8906f'], -120, 260);
    lens(v, 1, () => {
      box(-1600, 236, 3600, 900, '#b39a74'); for (let n = 0; n < 24; n++) oval(-300 + RN[n] * 1000, 244 + RN[n + 30] * 40, 10 + RN[n + 9] * 14, 2.6, '#a08860');
      // 人的衣摆和腿，挡在两边
      const robe = (x, w, c, d, k = 1) => { poly([[x - w * 0.8, -400], [x + w * 0.8, -400], [x + w, 236], [x - w, 236]], c); poly([[x, -400], [x + w * 0.8, -400], [x + w, 236], [x + w * 0.3, 236]], d); limb([[x - w + 2, 232], [x + w - 2, 232]], '#e8cf9a', 4); for (const u of [-0.45, 0.4]) oval(x + u * w, 244, 17, 7, '#8f5c3c'); };
      robe(-60, 70, '#7a7f6a', '#5f6452'); robe(454, 74, '#8a5a4a', '#6a4236');
      // 光的衣边：一道光的帘子，底下垂着光的穗子
      glow(312, 110, 210, 0.75, '255,214,130'); for (const [w, a, c] of [[86, 0.3, '255,204,112'], [70, 0.45, '255,226,152'], [50, 0.7, '255,244,206'], [28, 0.95, '255,253,242']]) { const L = [], R = []; for (let m = 0; m <= 12; m++) { const y = -400 + m * 51, s = 1 + 0.03 * Math.sin(now * 1.3 + m); L.push([312 - w * s * lerp(0.7, 1, m / 12) + Math.sin(now * 0.8 + m * 0.7) * 3, y]); R.push([312 + w * s * lerp(0.7, 1, m / 12), y]); } poly([...L, ...R.reverse()], `rgba(${c},${a})`); }
      for (let n = 0; n < 9; n++) { const x = 232 + n * 20, w = Math.sin(now * 1.4 + n) * 3; limb([[x, 206], [x + w, 232]], 'rgba(255,240,196,.85)', 3); oval(x + w, 234, 3, 3, '#fff6dc'); }
      // 手：从左边低处伸来
      const tip = lerp(120, 248, r), y = lerp(206, 192, r) + Math.sin(now * 5) * 0.8 * (1 - q), s = '#ad7449', d = '#8a5636'; limb([[-120, 262], [tip - 128, y + 26]], '#69535d', 58); limb([[-120, 256], [tip - 124, y + 22]], '#8a6f7a', 48); limb([[tip - 136, y + 24], [tip - 66, y + 6]], s, 27); oval(tip - 50, y + 3, 26, 16, s, -0.16);
      for (const [a, b, e, f, w] of [[-44, 14, -14, 17, 9.4], [-40, 9, -6, 10, 10], [-38, 2, -1, 3, 10.4]]) { limb([[tip + a, y + b], [tip + e, y + f]], d, w + 1.6); limb([[tip + a, y + b - 0.8], [tip + e, y + f - 0.8]], s, w); } limb([[tip - 40, y - 4], [tip - 20, y - 7], [tip + 1, y - 3]], s, 10); limb([[tip - 58, y - 7], [tip - 42, y - 20], [tip - 26, y - 20]], s, 10); limb([[tip - 134, y + 13], [tip - 132, y + 36]], '#a89098', 5);
      if (r > 0.9) { glow(tip + 2, y, 46 + 5 * Math.sin(now * 2), 0.9, '255,244,206'); } if (q > 0.02) { const u = ramp(q, 0, 1); for (let n = 0; n < 16; n++) { const t = n / 15; if (t > u) break; const x = lerp(tip, tip - 230, t), yy = lerp(y, y + 44, t); glow(x, yy, 26 + 4 * Math.sin(now * 3 - n), 0.42, '255,226,150'); } for (let n = 0; n < 14; n++) { const t = W1(now * 0.3 + n / 14); oval(tip - t * 230 * u + RN[n] * 8, y + 44 * t - 16 * Math.sin(Math.PI * t) - RN[n + 9] * 12, 2, 2, `rgba(255,246,214,${0.9 * Math.sin(Math.PI * t)})`); } }
    });
  }
  /** 他转过身来问：谁摸了我的衣服。out 她走出来，down 1 俯伏 → 抬起头 */
  function after({ now, p, B }) {
    const v = cam(p, now), t = p.turn, o = p.out; X.town(v, now, { crowd: 12 }); const ap = 26 * o;
    lens(v, 1, () => {
      jam([['elder', 8 - ap, 247, 1], ['bearer3', 52 - ap, 246, 1], ['man2', 116 - ap * 1.6, 247, 1], ['bearer1', 296 + ap * 0.4, 246, -1], ['woman2', 392, 248, -1]], now, 1 - t);
      X.jesus(204, 258, now, { h: 108, lean: -0.24 * t * (0.6 + 0.4 * (o > 0.5 ? 1 : Math.sin(now * 0.6))), to: [120, 194], grip: o > 0.9 ? 1 - p.down : 0 });
      person('peter', 244, 256, { face: -1, h1: t > 0.5 ? [30, -58] : null, h2: t > 0.5 ? [-24, -56] : null, breath: br(now), ...RIM }); person('john', 276, 260, { face: -1, breath: br(now, 1), ...RIM });
      const w = p.jw; person('jairus', 332, 260, { face: -1, h1: [16 + Math.sin(now * 3) * 2 * w, lerp(-44, -56, w)], h2: [12 - Math.sin(now * 3) * 2 * w, lerp(-42, -55, w)], nod: 0.05 + 0.1 * w, lean: 0.05 * w, breath: br(now, 2) * (1 + w) });
      if (o < 0.02) person('bleeder', lerp(118, 74, t), 264, { face: -1, step: t < 0.9 ? now * 5 : null, nod: 0.3, lean: 0.12, h1: [10, -62], h2: [6, -58], breath: br(now) }); else { const q = cl(o * 1.6 - 0.6); if (q < 0.05) person('bleeder', lerp(74, 112, cl(o * 1.7)), 264, { step: now * 5, nod: 0.3, lean: 0.12, h1: [14, -60] }); else if (p.down > 0.8) X.bowing('bleeder', 112 + Math.sin(now * 13) * 0.5, 264, q, { ...RIM }); else kneel('bleeder', 112, 264, { lean: 0.12, nod: -0.12, h1: [26, -56], h2: [20, -50], breath: br(now), ...RIM }); }
      jam([['hired2', -36 - ap, 272, 1], ['bearer4', 34 - ap * 1.4, 276, 1], ['taxman', 420, 272, -1]], now, 1 - t);
    });
  }
  function news({ now, p }) {
    const v = cam(p, now), c = p.come, b = p.bow; X.town(v, now, { crowd: 10 }); lens(v, 1, () => { jam([['elder', 40, 247], ['bearer3', 84, 246], ['man2', 128, 248]], now, 0); X.jesus(188, 258, now, { h: 108, lean: 0.2, to: [236, 196], grip: b > 0.1 && b < 0.9 ? 1 : 0 }); person('john', 152, 258, { breath: br(now, 1), ...RIM });
      person('jairus', 262, 260, { face: c > 0.4 && b < 0.45 && B0(b) ? 1 : b > 0.02 ? -1 : 1, nod: 0.45 * b, lean: 0.12 * b, h1: b > 0.5 ? [7, -40] : [14, -50], breath: br(now, 2) * 0.4 }); const st = c < 0.97 ? now * 7 : null; for (const [w, x, n] of [['servant', 318, 0], ['hired2', 356, 1]]) person(w, lerp(x + 170, x, c), 258 + n * 5, { face: -1, step: st, nod: 0.16, h1: n ? [12, -70] : [26, -54], lean: 0.08, breath: br(now, n) }); });
    if (p.hush) veil(0.26 * p.bow, '20,20,56');
  }
  const B0 = (b) => b < 0.02;
  function path({ now, p, B }) {
    const v = cam(p, now), st = go(p, B, 'x', now) ?? now * 4.4, x = p.x; X.town(v, now, { time: 'dusk', open: 0.3, lit: 0.5 }); lens(v, 1, () => { X.jesus(x + 64, 256, now, { h: 108, lean: 0.12 }); person('jairus', x + 104, 260, { step: st, nod: 0.24, lean: 0.06, ...RIM }); person('peter', x + 20, 258, { step: st + 1, ...RIM }); person('james', x - 16, 262, { step: st + 2.1 }); person('john', x - 48, 258, { step: st + 3 }); });
  }
  /** 哭丧的人满屋子 */
  function wail({ now, p }) {
    const v = cam(p, now), L = p.laugh, o = p.out, sob = Math.sin(now * 3); X.house(v, now, { time: 'dusk', lit: 0.8, crowd: 0.6 });
    lens(v, 1, () => {
      person('jairuswife', 392, 250, { sit: 1, seat: 12, legs: 'cross', face: -1, nod: 0.5, lean: 0.2, h1: [13, -52], h2: [10, -50], breath: br(now) }); if (p.inn > 0.02) { const x = lerp(20, 104, p.inn); X.jesus(x, 254, now, { h: 108, a: cl(p.inn * 2) }); if (p.inn > 0.4) person('jairus', x - 42, 256, { nod: 0.2, a: 1, breath: br(now), ...RIM }); }
      const ws = [['mourner', 176, 0], ['man2', 222, 1], ['woman2', 262, 2], ['mourner', 302, 3], ['elder', 340, 4]]; ws.forEach(([w, x, n]) => { const u = cl(o * 1.5 - n * 0.1), X2 = lerp(x, -20 - n * 14, u); if (u > 0.98) return; const wv = L > 0.4 ? 1 : 0; g.save(); g.beginPath(); g.rect(HOUSE.door - 28, -400, 1500, 900); g.clip(); person(w, X2, 258 + (n % 2) * 8, { face: u > 0.02 ? -1 : n > 2 || wv ? -1 : 1, step: u > 0.02 ? now * 7 : null, lean: wv ? (n % 2 ? 0.2 : -0.26) + 0.07 * Math.sin(now * 8 + n) : 0.12 + 0.1 * sob * (n % 2 ? 1 : -1), nod: wv ? (n % 2 ? 0.1 : -0.34) : 0.2, h1: wv ? (n % 2 ? [38, -72 + 3 * Math.sin(now * 8 + n)] : [14, -46]) : n % 2 ? [14, -98 + sob * 4] : [12, -78], h2: wv ? (n % 2 ? [15, -44] : [10, -42]) : n % 2 ? [-8, -96 - sob * 4] : [8, -76] }); g.restore(); });
    });
  }
  // 孩子的屋子
  const BED = { x: 200, y: 246 };
  const girlLying = (now) => { put(BED.x + 26, BED.y - 36, 0.78, () => person('girl', 0, 0, { h1: [12, -34] }), -Math.PI / 2); poly([[BED.x - 22, BED.y - 24], [BED.x - 20, BED.y - 44], [BED.x + 4, BED.y - 48], [BED.x + 48, BED.y - 41], [BED.x + 52, BED.y - 22]], '#7f9fb0'); limb([[BED.x - 21, BED.y - 26], [BED.x - 19, BED.y - 43]], '#dfe8ea', 4); };
  function room({ now, p, B }) {
    const v = cam(p, now), up = p.rise > 0.5; X.bethany(v, now, { time: 'night', lit: 0.8 });
    lens(v, 1, () => {
      const dk = up ? 0 : 0.12; person('peter', -4 + 40, 248, { breath: br(now), ...RIM }); person('james', 4, 252, { breath: br(now, 1) }); person('john', 66, 252, { breath: br(now, 2), h1: up ? [13, -72] : null, ...RIM });
      X.couch(BED.x, BED.y, 124, 'day', '#a86a5a');
      X.jesus(122, 252, now, { h: 104, lean: up ? 0 : 0.34, to: [184, BED.y - 34], grip: up ? 0 : p.near });
      if (!up) { girlLying(now); limb([[190, BED.y - 38], [180, BED.y - 26]], '#b57c55', 5); oval(179, BED.y - 24, 3.4, 3.4, '#b57c55'); person('jairus', 292, 254, { face: -1, nod: 0.3, lean: 0.12, h1: [17, -50], h2: [13, -48], breath: br(now), ...RIM }); person('jairuswife', 330, 256, { face: -1, nod: 0.35, h1: [11, -72], h2: [8, -66], breath: br(now, 3) }); }
      else { const w = p.walk, e = p.eat, gx = lerp(212, 206, e) + Math.sin(now * 0.8) * 44 * w, dir = Math.cos(now * 0.8) > 0 ? 1 : -1; poly([[222, BED.y - 24], [230, BED.y - 36], [252, BED.y - 38], [262, BED.y - 23]], '#7f9fb0');
        if (e > 0.02 || (w < 0.05 && B.p.eat)) { person('girl', 206, BED.y + 10, { k: 0.74, sit: 1, seat: 42, face: 1, h1: [13, lerp(-52, -74, 0.5 + 0.5 * Math.sin(now * 1.8)) - 14], h2: [16, -56], breath: br(now) }); const yy = BED.y + 10 + 0.74 * (lerp(-52, -74, 0.5 + 0.5 * Math.sin(now * 1.8)) - 14); loaf(206 + 0.74 * 14 + 3, yy + 3, 0.5); } else person('girl', gx, 260, { k: 0.74, face: dir, step: w > 0.3 ? now * 5.5 : null, h1: [18, -56], h2: [-12, -54], breath: br(now), ...RIM });
        if (e > 0.02) { kneel('jairus', 262, 258, { face: -1, lean: 0.1, h1: [32, -52], h2: [24, -48], breath: br(now), ...RIM }); loaf(230, 230 + 1, 0.8, 1); } else person('jairus', 292, 254, { face: -1, lean: 0.1, h1: [32, -58], h2: [26, -52], breath: br(now), ...RIM }); person('jairuswife', 334, 256, { face: -1, h1: [12, -73], h2: [9, -70], lean: 0.05 * Math.sin(now * 2.4), nod: 0.06, breath: br(now, 3) * 2, ...RIM }); }
    });
  }
  /** 近看：一只小手放在光里，手指握起来 */
  function handy({ now, p }) {
    const v = cam(p, now), t = p.touch, q = p.close; S.wash(['#2a2140', '#4a3548', '#6a4a4c'], -120, 260);
    lens(v, 1, () => {
      poly([[-1600, 208], [90, 206], [200, 214], [330, 204], [1900, 210], [1900, 900], [-1600, 900]], '#7f9fb0'); poly([[-1600, 226], [120, 230], [300, 224], [1900, 230], [1900, 900], [-1600, 900]], '#6a8a9c'); for (let n = 0; n < 9; n++) limb([[-60 + n * 70, 216], [-80 + n * 74, 300]], 'rgba(40,60,84,.22)', 4); limb([[-1500, 207], [90, 205], [200, 213], [330, 203], [1900, 209]], '#dfe8ea', 5);
      const s = '#b57c55', d = '#8f5c3c', lx = lerp(-60, lerp(150, 184, q), t);
      // 光从左边伸过来，托在手底下
      glow(lx, 190, 190, 0.8 * t, '255,214,130'); for (const [w, a, c] of [[56, 0.26, '255,204,112'], [40, 0.42, '255,226,152'], [24, 0.72, '255,246,214'], [11, 0.95, '255,253,244']]) limb([[-260, 96], [lerp(-200, 20, t), lerp(110, 176, t)], [lx + 16, 202]], `rgba(${c},${a})`, w * 1.5);
      // 小手：手背朝上，手指朝左
      limb([[430, 190], [262, 190]], '#d98f9a', 46); limb([[300, 190], [236, 190]], s, 27); limb([[288, 176], [288, 204]], '#f0d9a0', 4); oval(222, 189, 27, 19, s);
      const curl = (ax, ay, len, w, o) => { const a = lerp(0.12, 0.7, q) + o, b = lerp(0.2, 2.1, q) + o * 0.5, mx = ax - Math.cos(a) * len, my = ay + Math.sin(a) * len * 0.9, ex = mx - Math.cos(b) * len * 0.85, ey = my + Math.sin(b) * len * 0.75; limb([[ax, ay], [mx, my], [ex, ey]], d, w + 2); limb([[ax, ay - 1], [mx, my - 1], [ex, ey - 1]], s, w); };
      curl(208, 176, 22, 9, -0.12); curl(204, 184, 25, 9.6, -0.04); curl(204, 192, 24, 9.6, 0.04); curl(208, 200, 20, 8.6, 0.1); limb([[230, 176], [212, lerp(162, 170, q)], [lerp(192, 184, q), lerp(158, 178, q)]], s, 10);
      if (t > 0.5) { glow(186, 196, 70 + 6 * Math.sin(now * 1.4), 0.55 * t, '255,236,184'); for (let n = 0; n < 12; n++) { const u = W1(now * 0.16 + n / 12); oval(130 + RN[n] * 160, 214 - u * 130, 1.9, 1.9, `rgba(255,242,206,${0.8 * t * Math.sin(Math.PI * u)})`); } }
    });
  }
  return { arrive, tombs, spot, land, pigs, sit, depart, home, shore, street, press, pay, touch, after, news, path, wail, room, handy, roomUp: room };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
