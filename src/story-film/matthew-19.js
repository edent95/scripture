// 《马太福音》第 19 章，「讲成故事」：两手空空的小女孩跑了过去；什么都有的年轻人难过地走了；彼得开始算一条船的一百倍。耶稣只画成一团光。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, LAKE, LIGHT, TOWN, gospelStage } from './gospel-stage.js';
import { RN, chain } from './people.js';

const C = { cx: 200, cy: 150, z: 1 };
const START = {
  cross: { ...C, x: 40 }, test: { ...C, ask: 0, hear: 0, scroll: 0 }, shut: { ...C, go: 0 }, garden: { ...C, near: 0 }, leaving: { ...C, x: 150, join: 0 }, testLate: { ...C, ask: 0, hear: 1, scroll: 0 }, hard: { ...C, out: 0 },
  resting: { ...C, talk: 0 }, lone: { ...C, x: 60 }, kids: { ...C, x: 0, stop: 0, peek: 0, part: 0, run: 0, bless: 0 },
  rich: { ...C, x: -120, ask: 0, ease: 0 }, night: { ...C, sit: 0 }, sell: { ...C, give: 0 }, estate: { ...C, pan: 0 }, silent: { ...C, mouth: 0, turn: 0, go: 0 },
  after: { ...C, far: 0, shock: 0 }, needle: { ...C, low: 0 }, afterLate: { ...C, far: 1, shock: 1 }, speck: { ...C, far: 1, shock: 1 }, peter: { ...C, open: 0 }, nets: { ...C, x: 176 }, thrones: { ...C, on: 0 }, gain: { ...C, on: 0 }, fleet: { ...C, n: 0 }, line: { ...C, turn: 0 }, vineyard: { ...C, x: 330 },
};
export const BEATS = chain(START, [
  ['耶稣离开加利利', 'cross', 8, { x: 210, cx: 200, cy: 146, z: 0.9 }],
  ['法利赛人又来试探他', 'test', 7, { ask: 1, cx: 190, cy: 154, z: 1.25 }],
  ['一个女人站在门外', 'shut', 8, { go: 1, cx: 170, cy: 156, z: 1.35 }],
  ['人群后面有几个女人', 'test', 7, { ask: 0, hear: 1, cx: 20, cy: 156, z: 1.6 }],
  ['你们没有念过吗', 'garden', 7, { near: 1, cx: 200, cy: 150, z: 1.05 }],
  ['经上接着说', 'leaving', 8, { x: 262, join: 1, cx: 226, cy: 156, z: 1.3 }],
  ['他们就不再是两个', 'testLate', 6, { cx: 240, cy: 154, z: 1.3 }],
  ['法利赛人马上搬出了摩西', 'testLate', 7, { scroll: 1, cx: 130, cy: 160, z: 1.9 }],
  ['摩西是因为你们心硬', 'hard', 7, { out: 1, cx: 214, cy: 164, z: 1.5 }],
  ['谁休掉妻子另娶别人', 'testLate', 7, { scroll: 0, cx: 190, cy: 146, z: 0.95 }],
  ['这样严？门徒私下', 'resting', 7, { talk: 1, cx: 170, cy: 160, z: 1.35 }],
  ['这话不是人人都能接受的', 'resting', 6, { talk: 0, cx: 250, cy: 164, z: 1.5 }],
  ['有的人生来就不能生育', 'lone', 8, { x: 250, cx: 220, cy: 146, z: 0.95 }],
  ['来了几个抱孩子的人', 'kids', 7, { x: 1, cx: 110, cy: 156, z: 1.15 }],
  ['门徒张开手臂拦住了他们', 'kids', 7, { stop: 1, cx: 150, cy: 160, z: 1.5 }],
  ['一个小女孩蹲下来', 'kids', 6, { peek: 1, cx: 148, cy: 210, z: 2.7 }],
  ['让小孩子来，不要拦阻', 'kids', 7, { cx: 230, cy: 150, z: 1.15 }],
  ['门徒让开了', 'kids', 7, { part: 1, peek: 0, run: 1, cx: 230, cy: 180, z: 1.9 }],
  ['耶稣给孩子们按了手', 'kids', 7, { bless: 1, cx: 220, cy: 164, z: 1.4 }],
  ['一个年轻人追了上来', 'rich', 7, { x: 186, cx: 190, cy: 150, z: 1.05 }],
  ['老师，我该做什么善事', 'rich', 6, { ask: 1, cx: 212, cy: 158, z: 1.8 }],
  ['你为什么问我什么是善', 'rich', 7, { cx: 256, cy: 152, z: 1.35 }],
  ['不可杀人，不可偷盗', 'rich', 7, { ask: 0, cx: 230, cy: 142, z: 0.9 }],
  ['年轻人早就会背了', 'rich', 6, { ease: 1, cx: 190, cy: 162, z: 2 }],
  ['他是真的想知道', 'night', 7, { sit: 1, cx: 210, cy: 164, z: 1.5 }],
  ['你要是想做到完全', 'sell', 8, { give: 1, cx: 200, cy: 152, z: 1.1 }],
  ['年轻人眼前是他家的橄榄园', 'estate', 8, { pan: 1, cx: 200, cy: 134, z: 0.85 }],
  ['他没有回答', 'silent', 5, { mouth: 1, cx: 184, cy: 156, z: 2.4 }],
  ['他站了很久', 'silent', 8, { turn: 1, go: 0.5, cx: 160, cy: 158, z: 1.35 }],
  ['没有人去拦他', 'silent', 8, { go: 1, cx: 170, cy: 140, z: 0.86 }],
  ['有钱的人要进天国是难的', 'after', 6, { cx: 256, cy: 154, z: 1.3 }],
  ['骆驼穿过针眼', 'needle', 7, { cx: 206, cy: 146, z: 1 }],
  ['一头骆驼，背上驮得满满的', 'needle', 7, { low: 1, cx: 232, cy: 164, z: 1.8 }],
  ['门徒非常吃惊', 'after', 7, { shock: 1, cx: 300, cy: 158, z: 1.6 }],
  ['耶稣看着他们', 'afterLate', 6, { cx: 240, cy: 148, z: 1.05 }],
  ['路的那一头', 'speck', 6, { cx: -40, cy: 172, z: 1.7 }],
  ['彼得忍不住开口了', 'peter', 7, { open: 1, cx: 226, cy: 158, z: 1.8 }],
  ['他想起那天早上的湖边', 'nets', 8, { x: 104, cx: 190, cy: 154, z: 1.05 }],
  ['到万物更新的时候', 'thrones', 8, { on: 1, cx: 200, cy: 150, z: 0.74 }],
  ['凡是为他撇下房屋', 'gain', 7, { on: 1, cx: 200, cy: 150, z: 1 }],
  ['彼得只有过一条船', 'fleet', 8, { n: 1, cx: 200, cy: 140, z: 0.8 }],
  ['许多在前的要落到最后', 'line', 8, { turn: 1, cx: 190, cy: 154, z: 1 }],
  ['彼得不数船了', 'peter', 6, { open: 0, cx: 214, cy: 162, z: 2.3 }],
  ['耶稣就给他们讲了一个葡萄园', 'vineyard', 9, { x: 180, cx: 200, cy: 148, z: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, wife: { ...GOSPEL_FOLK.jairuswife, top: '#c08a4f', cloth: '#c08a4f', shade: '#986a38', wrap: '#ecd6ae', band: '#986a38' }, groom: { ...FOLK.john, top: '#5f8f7a', cloth: '#5f8f7a', shade: '#46705e', sash: '#e9dcc0' }, bride: { ...FOLK.ruth }, plain: { ...GOSPEL_FOLK.jbrother2 }, owner: { ...GOSPEL_FOLK.zebedee, top: '#6f4f8f', cloth: '#6f4f8f', shade: '#553a70', sash: '#f0b451' } }), X = gospelStage(S, K);
  const { poly, limb, box, oval, glow, put, lens, person, cam } = S, { tone, crowd, loaf } = X.A;
  const RIM = { rim: 0.55, rimC: LIGHT.rim }, br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, W1 = (n) => ((n % 1) + 1) % 1;
  const mover = (p, B, key, eps = 1.2, r = 6.2) => (now, n = 0) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > eps ? now * r + n : null);
  const ground = (w, x, y, now, o = {}) => person(w, x, y, { sit: 1, seat: 12, legs: 'cross', breath: br(now, x), ...o });
  const paper = (x, y, k = 1, rot = 0) => put(x, y, k, () => { box(-9, -12, 18, 24, '#f2e6c6', 1); for (let n = 0; n < 4; n++) limb([[-6, -7 + n * 4.6], [6 - (n % 2) * 4, -7 + n * 4.6]], 'rgba(110,80,54,.55)', 1.1); }, rot);

  /** 犹太的村子：和 X.town 同一扇门(x 236)，但这里不靠湖，后面是旱山和人家 */
  function village(v, now, { time = 'day', open = 0, lit = 0 } = {}) {
    const low = time === 'dusk'; S.sky(time, v, now, { sun: [90, low ? 146 : 12, low ? 20 : 15], hills: [tone('#b7a386', time), tone('#a8926c', time)], y: 178 });
    lens(v, 0.5, () => { box(-1600, 196, 3600, 900, tone('#c2aa7c', time)); for (const [x, k, l] of [[-250, 0.8, 0], [-170, 1, 1], [-96, 0.8, 0], [30, 0.9, 1], [96, 0.75, 0], [520, 0.9, 1]]) S.house(x, 208, k, l * (low ? 0.8 : 0)); });
    lens(v, 0.8, () => { box(-1600, 216, 3600, 900, tone('#b8a07c', time)); X.olive(24, 226, 0.7, now, time); X.olive(-120, 226, 0.85, now, time); });
    lens(v, 1, () => { box(-1600, 230, 3600, 1000, tone('#c2a983', time)); for (let n = 0; n < 60; n++) oval(-800 + RN[n] * 2000, 236 + RN[n + 60] * 70, 9 + RN[n + 90] * 12, 2 + RN[n + 90] * 1.4, tone(n % 2 ? '#ab9270' : '#a08f80', time));
      X.stones(118, 66, 330, 170, time, 5); box(110, 54, 346, 14, tone('#b9a68a', time), 2); for (let n = 0; n < 12; n++) limb([[126 + n * 29, 60], [126 + n * 29, 72]], tone('#6b4a32', time), 5);
      box(196, 112, 80, 124, tone('#6d6462', time), 2); box(190, 104, 92, 13, tone('#a89c92', time), 2); box(207, 120, 58, 116, tone('#3a2f2c', time)); const dw = 58 * (1 - open) + 5; box(207, 120, dw, 116, tone('#8a6040', time)); for (let n = 1; n < 4; n++) if (dw > 20) limb([[207 + (dw * n) / 4, 122], [207 + (dw * n) / 4, 234]], tone('#64432c', time), 1.6); box(188, 234, 96, 7, tone('#8f8480', time), 1);
      for (const x of [150, 330]) { box(x - 3, 107, 26, 28, tone('#6d6462', time), 1); box(x, 110, 20, 22, lit ? '#ffc874' : tone('#3a2f2c', time)); if (lit) glow(x + 10, 121, 40, 0.5 * lit); } });
  }
  function cross({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x')(now); X.jordan(v, now, { time: 'day', crowd: 0 });
    lens(v, 0.6, () => crowd(-20, 360, 206, 20, now, { k: 0.95, seed: 7, spread: 8, face: 1 })); lens(v, 1, () => { const c = '#d3b484'; poly([[-1600, 232], [1900, 232], [1900, 1300], [-1600, 1300]], c); limb([[-1600, 232], [1900, 232]], '#a88a5e', 2.4); for (let n = 0; n < 50; n++) oval(-640 + RN[n] * 1700, 240 + RN[n + 40] * 50, 5 + RN[n + 80] * 9, 2.2, n % 2 ? '#b8966a' : '#e3caa0');
      X.jesus(p.x + 76, 250, now, { h: 106, lean: 0.14 }); [['peter', 22, 0], ['john', -20, 4], ['andrew', -58, 1], ['james', -96, 5], ['levi', -136, 2]].forEach(([w, d, y], n) => person(w, p.x + d, 250 + y, { face: 1, step: st === null ? null : st + n * 1.3, breath: br(now, n), ...(n === 0 ? RIM : {}) })); });
  }
  // ── 问休妻的事 ──
  function test({ now, p }) {
    const v = cam(p, now), a = p.ask, h = p.hear, sc = p.scroll; X.road(v, now, { time: 'noon' });
    lens(v, 0.88, () => { crowd(-300, -110, 228, 9, now, { k: 1.3, seed: 12, spread: 5, face: 1, time: 'noon' }); crowd(400, 640, 228, 9, now, { k: 1.3, seed: 40, spread: 5, face: -1, time: 'noon' }); });
    lens(v, 1, () => { X.olive(-96, 238, 1.15, now, 'noon'); [['widowp', -36, 0], ['wife', 4, 4], ['woman2', 40, 1]].forEach(([w, x, y], n) => person(w, x, 249 + y, { face: 1, breath: br(now, n), lean: 0.08 * h, nod: h > 0.5 ? -0.02 : 0.1, h1: n === 1 && h > 0.5 ? [15, -56] : n === 0 ? [20, -48] : null, h2: n === 1 && h > 0.5 ? [11, -52] : null })); S.jar(-36 + 21, 249 - 32, 0.6, '#b8683c');
      [['scribe2', 98, 0], ['scribe', 136, 5], ['pharisee', 176, 1]].forEach(([w, x, y], n) => person(w, x, 250 + y, { face: 1, breath: br(now, n + 3), lean: n === 2 ? 0.08 * a : 0, h1: n === 2 && a > 0.4 ? [36, -76] : n === 1 && sc > 0.4 ? [28, -64] : [18, -50], h2: n === 1 && sc > 0.4 ? [20, -58] : null, nod: n === 1 ? 0.2 * sc : 0.04 })); if (sc > 0.2) X.A.scroll(136 + 27, 188, 0.95, ramp(sc, 0.2, 1), -0.1);
      X.jesus(268, 250, now, { h: 106, lean: -0.1 }); person('peter', 316, 252, { face: -1, breath: br(now, 7), ...RIM }); person('thomas', 350, 249, { face: -1, breath: br(now, 8) }); });
  }
  /** 门外的女人和休书 */
  function shut({ now, p }) {
    const v = cam(p, now), q = p.go; village(v, now, { time: 'dusk', open: 0, lit: 0.6 });
    lens(v, 1, () => { const x = lerp(196, 146, ramp(q, 0, 0.7)), on = q > 0.02 && q < 0.7; person('wife', x, 248, { face: q > 0.72 ? 1 : -1, step: on ? now * 3.6 : null, nod: 0.3, lean: 0.06, breath: br(now), h1: [22, -52], h2: [-14, -44] }); const f = q > 0.72 ? 1 : -1; paper(x + f * 26, 248 - 54, 0.62, 0.1 * f); put(118, 252, 1, () => { oval(0, -9, 17, 11, '#a87a8a'); limb([[-8, -17], [0, -24], [8, -17]], '#7d5564', 3); limb([[-14, -10], [14, -8]], '#c9a0ae', 2); }); });
  }
  /** 起初：一个男人，一个女人 */
  function garden({ now, p }) {
    const v = cam(p, now), n0 = p.near; X.hillside(v, now, { time: 'dawn', crowd: 0, lake: 0 });
    lens(v, 1, () => { S.palm(20, 262, 1.2, now); X.olive(384, 212, 1.2, now, 'dawn'); for (let n = 0; n < 16; n++) S.bush(-80 + n * 34, 262 + (n % 2) * 8, 0.5 + RN[n] * 0.3, n % 2 ? '#7f9a58' : '#93a765'); const w = n0 > 0.02 && n0 < 0.97 ? now * 4 : null, a = lerp(110, 178, n0), b = lerp(320, 238, n0); S.above(208, 210, 0.5, now); person('adam', a, 250, { face: 1, step: w, h1: n0 > 0.85 ? [30, -56] : null, breath: br(now) }); person('eve', b, 246, { face: -1, step: w && w + 1, h1: n0 > 0.85 ? [30, -52] : null, breath: br(now, 2) }); });
  }
  /** 离开父母，两个人走成一路 */
  function leaving({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 1.2, 5)(now), j = p.join; X.road(v, now, { time: 'dawn' });
    lens(v, 1, () => { S.house(34, 240, 1.9, 0.7); S.house(-90, 238, 1.5, 0); X.olive(400, 238, 1.1, now, 'dawn'); person('zebedee', 74, 250, { face: 1, breath: br(now, 1), h1: [20, -88] }); person('motherlaw', 104, 253, { face: 1, breath: br(now, 2), h1: [13, -76] }); const d = lerp(46, 27, j); person('bride', p.x + d, 251, { face: 1, step: st === null ? null : st + 0.4, breath: br(now, 3), h2: [-12, -44] }); person('groom', p.x, 253, { face: 1, step: st, breath: br(now), h1: [d - 13, -46] }); });
  }
  /** 心硬：他把她推到门外 */
  function hard({ now, p }) {
    const v = cam(p, now), o = p.out; X.bethany(v, now, { time: 'dusk', lit: 0.7, fire: 0.2 });
    lens(v, 1, () => { X.A.table(258, 244, 76, 'dusk'); X.basin(258, 221, 0.6, now); person('plain', 214, 248, { face: 1, breath: br(now), h1: [16, -58], h2: [12, -52], nod: -0.12, lean: -0.06 }); person('wife', lerp(306, 312, o), 250, { face: -1, breath: br(now, 2), nod: 0.24 * o, h1: [30, -52], h2: [26, -46] }); paper(lerp(238, 279, o), 250 - 56, 0.66, -0.1); });
  }
  function resting({ now, p }) {
    const v = cam(p, now), t = p.talk; X.road(v, now, { time: 'dusk' });
    lens(v, 1, () => { X.olive(20, 240, 1.35, now, 'dusk'); X.jesus(290, 250, now, { h: LIGHT.sit + 4 }); const q = (n) => Math.max(0, Math.sin(now * 2.2 + n * 2)) * 5 * t; ground('andrew', 92, 252, now, { face: 1, h1: [26, -48 - q(0)] }); ground('thomas', 134, 258, now, { face: t > 0.4 ? -1 : 1, h1: t > 0.4 ? [24, -50 - q(1)] : null }); ground('peter', 186, 256, now, { face: t > 0.5 ? -1 : 1, h1: t > 0.5 ? [16, -58] : [22, -34], nod: 0.08, ...RIM }); ground('james', 346, 254, now, { face: -1, ...RIM }); });
  }
  /** 一个人走的路 */
  function lone({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 1.2, 4.6)(now); X.desert(v, now, { time: 'dawn' });
    lens(v, 0.62, () => { S.house(10, 214, 1, 0.8); S.house(-60, 214, 0.9, 0.8); S.house(-120, 214, 1.1, 0.8); });
    lens(v, 1, () => { person('nathan', p.x, 250, { face: 1, step: st, breath: br(now), h1: [24, -58], lean: 0.05 }); S.staff(p.x + 25, 250, 78); put(p.x - 13, 250 - 66, 1, () => { oval(0, 4, 9, 12, '#8a6442'); }); });
  }

  // ── 小孩子 ──
  function kids({ now, p }) {
    const v = cam(p, now), u = p.x, s = p.stop, k = p.peek, pt = p.part, rn = p.run, b = p.bless, mv = u > 0.02 && u < 0.97 ? now * 6 : null, at = (x) => lerp(x - 260, x, u), f = TOWN.floor; village(v, now, { time: 'day', open: 0 });
    lens(v, 1, () => {
      X.jesus(304, f + 4, now, { h: lerp(106, LIGHT.sit + 8, ramp(pt, 0, 0.5)), lean: -0.24 * b, to: [262, 194], grip: b }); person('john', 372, f + 2, { face: -1, breath: br(now, 9) });
      const go = ramp(b, 0, 0.6); [['ruth', 40, 0, 0], ['bearer1', 0, 5, 1], ['woman2', -42, 1, 2]].forEach(([w, x, y, n]) => { const X1 = at(x) + go * 60; person(w, X1, f + y, { face: 1, step: mv ? mv + n : go > 0.03 && go < 0.97 ? now * 5 + n : null, breath: br(now, n), h1: [18, -58], h2: [14, -52] }); oval(X1 + 17, f + y - 64, 7, 10, ['#e9b357', '#d98f9a', '#8fae9f'][n], 0.3); oval(X1 + 19, f + y - 74, 5.4, 5.6, '#b57c55'); oval(X1 + 17, f + y - 76.5, 5, 3.8, '#2a1c1a'); });
      if (b > 0.02) { const g0 = ramp(b, 0.2, 0.9); person('boy', lerp(96, 232, g0), f + 14, { k: 0.66, face: 1, step: g0 > 0.02 && g0 < 0.98 ? now * 8 : null, breath: br(now, 4), h1: [16, -60] }); } else person('boy', at(96) + (u > 0.97 ? Math.sin(now) * 1.4 : 0), f + 14, { k: 0.66, face: 1, step: mv ? now * 8 : null, breath: br(now, 4) });
      const st = pt > 0.03 && pt < 0.9 ? now * 5 : null, a = s * (1 - pt); person('james', lerp(158, 196, pt), f - 6, { face: -1, step: st, breath: br(now, 5), h1: a > 0.3 ? [38, -72] : null, h2: a > 0.3 ? [-34, -64] : null, lean: 0.08 * a }); person('peter', lerp(210, 352, pt), f + 6, { face: pt > 0.05 && pt < 0.9 ? 1 : -1, step: st && st + 1, breath: br(now, 6), h1: a > 0.3 ? [38, -70] : null, h2: a > 0.3 ? [-34, -60] : null, lean: 0.06 * a });
      const gx = lerp(at(126), 262, ramp(rn, 0.25, 0.85)), run = rn > 0.25 && rn < 0.85; if (k > 0.35 && rn < 0.2) person('girl', 128, f + 14, { k: 0.68, face: 1, sit: 1, seat: 24, lean: 0.34, nod: 0.1, h1: [26, -14], h2: [22, -10], breath: br(now, 7) }); else person('girl', gx, f + 14, { k: 0.68, face: 1, step: run ? now * 10 : mv ? now * 8 : null, breath: br(now, 7), h1: rn > 0.25 ? [30, -78] : null, h2: rn > 0.25 ? (run ? [-20, -66] : [27, -70]) : null, nod: rn > 0.8 ? -0.18 : 0, ...(rn > 0.5 ? RIM : {}) });
    });
  }

  // ── 有钱的年轻人 ──
  function richRoad(v, now, time = 'day') { X.road(v, now, { time }); lens(v, 1, () => { X.olive(-150, 238, 1.1, now, time); X.olive(470, 238, 1.2, now, time); }); }
  const men = (now, sh = 0) => [['john', 340, 0], ['andrew', 378, 5], ['thomas', 412, 0]].forEach(([w, x, y], n) => person(w, x, 249 + y, { face: -1, breath: br(now, n), lean: -0.06 * sh, h1: sh > 0.4 && n < 2 ? (n ? [13, -84] : [30, -70]) : null, h2: sh > 0.4 && n === 0 ? [-16, -62] : null, ...(n === 0 ? RIM : {}) }));
  function rich({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 1.5, 9)(now), a = p.ask, e = p.ease; richRoad(v, now);
    lens(v, 1, () => { X.jesus(258, 250, now, { h: 106, lean: -0.06 }); person('peter', 304, 253, { face: -1, breath: br(now, 5), ...RIM }); men(now); person('rich', p.x, 252, { face: 1, step: st, lean: st !== null ? 0.2 : 0.1 * a * (1 - e), h1: st !== null ? [26, -62] : a > 0.4 ? [32, -70] : e > 0.5 ? [16, -58] : [18, -46], h2: st !== null ? [-18, -54] : a > 0.4 ? [26, -60] : null, nod: e > 0.4 ? -0.1 : 0.04, breath: br(now) * (e > 0.4 || p.x < 180 ? 2.4 : 1), ...RIM }); if (st !== null) for (let n = 0; n < 6; n++) { const t = W1(now + n / 6); oval(p.x - 14 - t * 44, 250 - t * 9, 4 + t * 8, 2 + t * 3, `rgba(240,218,172,${0.55 * (1 - t)})`); } });
  }
  /** 夜里坐在床边 */
  function night({ now, p }) {
    const v = cam(p, now), s = p.sit; X.bethany(v, now, { time: 'night', lit: 0.35 });
    lens(v, 1, () => { poly([[40, 242], [366, 242], [388, 262], [18, 262]], '#6d2f55'); limb([[36, 246], [370, 246]], '#d9ab5a', 1.8); X.couch(236, 246, 170, 'night', '#7a4fa0'); for (const x of [146, 330]) { limb([[x, 246], [x, 130]], '#8a6a3c', 5); oval(x, 128, 6, 6, '#c99a4a'); } poly([[140, 128], [336, 128], [330, 146], [238, 140], [146, 146]], '#5f3f7f'); limb([[146, 146], [238, 140], [330, 146]], '#d9ab5a', 2); X.A.table(98, 246, 40, 'night'); X.cup(92, 223, 0.8); for (const [x, y] of [[104, 221], [110, 220]]) oval(x, y, 5, 4.4, '#8f3f3a');
      if (s < 0.4) X.lying('rich', 232, 212, { breath: br(now) }); else person('rich', 226, 246, { face: 1, sit: 1, seat: 24, lean: 0.24, nod: 0.24, h1: [27, -36], h2: [22, -32], breath: br(now) * 1.4 }); });
  }
  const sackAt = (x, y, k = 1, c = '#b98f58') => put(x, y, k, () => { poly([[-9, -26], [9, -26], [15, 0], [-15, 0]], c); limb([[-9, -26], [9, -26]], '#6d4a30', 3); oval(0, -28, 8, 3.4, '#e3c069'); });
  /** 卖掉、分给穷人：想出来的样子 */
  function sell({ now, p }) {
    const v = cam(p, now), q = p.give; village(v, now, { time: 'day', open: 1 });
    lens(v, 1, () => { for (const [x, k] of [[268, 1], [292, 1.1], [316, 0.95]]) sackAt(x, 250, k); X.basket(346, 252, 1, { loaf: 5 }); person('rich', 226, 250, { face: -1, breath: br(now), h1: [36, -54], h2: [26, -46], lean: 0.08 }); loaf(190, 197, 0.8); [['widowp', 160, 0], ['leper', 118, 5], ['shepherd', 78, 0], ['deaf', 40, 4]].forEach(([w, x, y], n) => person(w, lerp(x - 60, x, ramp(q, 0, 0.6)), 250 + y, { face: 1, step: q > 0.02 && q < 0.6 ? now * 5 + n : null, breath: br(now, n), h1: n === 0 ? [28, -54] : [20, -48], h2: n === 0 ? [24, -50] : null })); person('girl', lerp(76, 134, ramp(q, 0, 0.6)), 262, { k: 0.68, face: 1, breath: br(now, 6), h1: [22, -56] }); });
  }
  /** 他的产业 */
  function estate({ now, p }) {
    const v = cam({ ...p, cx: p.cx + lerp(-50, 40, p.pan) }, now); S.sky('dusk', v, now, { sun: [70, 128, 20], hills: ['#8f7a8f', '#7f6f70'], y: 176 });
    lens(v, 0.45, () => { const q = [[-1500, 1100]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 182 - 24 * Math.sin(x * 0.008 + 1)]); q.push([1900, 1100]); poly(q, tone('#a3a660', 'dusk')); for (let n = 0; n < 26; n++) { const x = -560 + (n % 13) * 104 + (n > 12 ? 50 : 0), y = 182 - 24 * Math.sin(x * 0.008 + 1) + 8 + (n > 12 ? 16 : 0); X.olive(x, y, 0.3, now, 'dusk'); } });
    lens(v, 0.72, () => { box(-1600, 214, 3600, 900, tone('#b9a95e', 'dusk')); for (let n = 0; n < 15; n++) S.sheep(-170 + (n % 8) * 30 + (n > 7 ? 14 : 0), 226 + (n > 7 ? 12 : 0), 0.62, now + n, tone('#f2ead9', 'dusk'), n % 3 ? 1 : -1, n % 2);
      const c = tone('#e6cfa4', 'dusk'), d = tone('#c2a679', 'dusk'); box(236, 104, 190, 124, c); box(384, 104, 42, 124, d); box(268, 62, 96, 46, c); box(340, 62, 24, 46, d); for (const [x, y, w] of [[230, 98, 202], [262, 56, 108]]) box(x, y, w, 9, tone('#a87c50', 'dusk'), 1); for (let n = 0; n < 4; n++) { X.A.pillar(254 + n * 34, 228, 62, 9, '#f4e8cf', 'dusk'); } box(246, 160, 122, 8, tone('#c96a4c', 'dusk')); for (const [x, y] of [[258, 118], [292, 118], [326, 118], [396, 120], [284, 74], [318, 74]]) { box(x, y, 14, 20, '#ffcf86', 6); glow(x + 7, y + 10, 24, 0.3); } S.palm(452, 230, 1.1, now); S.palm(216, 230, 0.9, now);
      for (const x of [500, 566]) { g.beginPath(); g.moveTo(x - 28, 228); g.lineTo(x - 28, 174); g.quadraticCurveTo(x, 142, x + 28, 174); g.lineTo(x + 28, 228); g.closePath(); g.fillStyle = c; g.fill(); box(x - 9, 196, 18, 32, '#6d4a38', 2); } });
    lens(v, 1, () => { S.flat(246, tone('#a8904a', 'dusk')); S.wheat(-520, 60, 290, 46, now); S.wheat(330, 960, 290, 46, now); person('rich', 176, 266, { face: 1, breath: br(now), h1: [18, -54], nod: -0.04 }); person('hired2', 122, 262, { face: 1, breath: br(now, 2), lean: 0.1, h1: [16, -80] }); sackAt(118 + 14, 262 - 74, 0.8); });
  }
  /** 他说不出话，转身走了 */
  function silent({ now, p }) {
    const v = cam(p, now), t = p.turn, q = p.go, m = p.mouth; richRoad(v, now, 'dusk');
    lens(v, 1, () => { X.jesus(258, 250, now, { h: 106, lean: -0.08 }); person('peter', 304, 253, { face: -1, breath: br(now, 5), nod: 0.04, ...RIM }); men(now); const u = ramp(q, 0.02, 0.98), k = lerp(1, 0.5, ramp(q, 0.5, 1)), x = lerp(188, -14, u), y = lerp(252, 239, ramp(q, 0.5, 1)); person('rich', x, y, { k, face: t > 0.2 ? -1 : 1, step: u > 0.01 && u < 0.985 ? now * 3.6 : null, breath: br(now) * (m > 0.4 && t < 0.2 ? 0.4 : 1), nod: lerp(0.16 * m, 0.46, t), lean: 0.12 * t, h1: t > 0.2 ? null : m > 0.4 ? [20, -62] : [16, -46] }); });
  }
  function after({ now, p }) {
    const v = cam(p, now), sh = p.shock; richRoad(v, now, 'dusk'); lens(v, 1, () => { person('rich', -96, 236.5, { k: 0.34, face: -1, step: now * 3.4, nod: 0.4 }); X.jesus(258, 250, now, { h: 106 }); person('peter', 304, 253, { face: -1, breath: br(now, 5), h1: sh > 0.4 ? [14, -80] : null, lean: -0.05 * sh, ...RIM }); men(now, sh); });
  }
  function speck({ now, p }) {
    const v = cam(p, now); richRoad(v, now, 'dusk'); lens(v, 1, () => { person('rich', -62, 238, { k: 0.3, face: -1, step: now * 3.4, nod: 0.4 }); person('peter', 44, 253, { face: -1, breath: br(now), nod: 0.02, ...RIM }); });
  }
  /** 骆驼和一根针：针画得和骆驼一样高 */
  function needle({ now, p }) {
    const v = cam(p, now), l = p.low; X.desert(v, now, { time: 'dawn' });
    lens(v, 1, () => { const nx = 292; oval(nx, 251, 20, 4, 'rgba(80,50,40,.3)'); poly([[nx - 4.4, 96], [nx + 4.4, 96], [nx + 3.6, 200], [nx, 254], [nx - 3.6, 200]], '#aab3ba'); poly([[nx + 0.6, 96], [nx + 4.4, 96], [nx + 3.6, 200], [nx, 254]], '#7f8a92'); g.beginPath(); g.ellipse(nx, 88, 8.4, 24, 0, 0, 6.283); g.moveTo(nx + 3.6, 88); g.ellipse(nx, 88, 3.6, 17, 0, 0, 6.283); g.closePath(); g.fillStyle = '#b9c2c8'; g.fill('evenodd'); limb([[nx - 6, 78], [nx - 6, 98]], '#eef2f4', 1.8);
      // 骆驼：脖子能低下去、抬起来
      const x = 184, y = 252, c = '#c99a62', d = '#a87c48', q = l * (0.5 + 0.5 * Math.sin(now * 1.3)), hx = x + lerp(76, 88, q), hy = y + lerp(-134, -84, q); for (const [u, s] of [[-36, d], [32, d], [-26, c], [42, c]]) { limb([[x + u, y - 76], [x + u + 1.5, y - 38], [x + u, y - 1]], s, 9); limb([[x + u, y - 1], [x + u + 6, y - 1]], '#6d4a30', 5); } limb([[x - 48, y - 92], [x - 57, y - 58 + Math.sin(now * 2) * 3]], d, 4); oval(x, y - 86, 50, 22, c); limb([[x + 42, y - 88], [x + 62, lerp(y - 90, y - 68, q)], [hx, hy]], c, 14); limb([[hx - 2, hy - 2], [hx + 18, hy + 4]], c, 14); limb([[hx - 6, hy - 8], [hx - 9, hy - 16]], d, 4); oval(hx + 4, hy - 5, 1.8, 2, '#3a2826'); limb([[hx + 14, hy + 8], [hx + 23, hy + 8]], d, 2);
      poly([[x - 40, y - 104], [x + 34, y - 104], [x + 44, y - 64], [x - 50, y - 64]], '#b8433a'); limb([[x - 50, y - 64], [x + 44, y - 64]], '#f0c46a', 3.4); for (const [a, b, w, h, s, r] of [[-46, -88, 32, 34, '#7a5a3a', '#e0b060'], [10, -88, 34, 34, '#4f7f86', '#e8cf9a'], [-30, -118, 28, 26, '#7a4f7f', '#f0b451'], [0, -118, 28, 26, '#8a6a44', '#f0d9a0'], [-28, -140, 26, 22, '#c08a3f', '#7a3f2c']]) { box(x + a, y + b, w, h, s, 4); limb([[x + a + 2, y + b + h * 0.45], [x + a + w - 2, y + b + h * 0.45]], r, 2.6); limb([[x + a + w / 2, y + b + 1], [x + a + w / 2, y + b + h - 1]], r, 2); } S.jar(x + 14, y - 118, 0.6, '#b8683c'); });
  }
  function peter({ now, p }) {
    const v = cam(p, now), o = p.open; X.road(v, now, { time: 'dusk' });
    lens(v, 1, () => { X.olive(-60, 238, 1.1, now, 'dusk'); X.jesus(272, 250, now, { h: 106 }); [['james', 158, 0], ['andrew', 122, 5], ['levi', 84, 1]].forEach(([w, x, y], n) => person(w, x, 249 + y, { face: 1, breath: br(now, n), nod: 0.05 })); person('peter', 204, 254, { face: 1, breath: br(now) * (1 + o), lean: 0.14 * o, h1: o > 0.4 ? [34, -66 + Math.sin(now * 3) * 3] : [15, -72], h2: o > 0.4 ? [22, -54] : null, nod: o > 0.4 ? 0 : 0.12, ...RIM }); });
  }
  /** 那天早上放下的网和船 */
  function nets({ now, p, B }) {
    const v = cam(p, now), f = LAKE.floor, st = mover(p, B, 'x', 1.4, 6)(now); X.lake(v, now, { time: 'dawn', nets: 0, far: 1 });
    lens(v, 1, () => { X.netHeap(252, f + 16, 1.25, 'dawn'); for (let n = 0; n < 6; n++) { const u = W1(now * 0.5 + n / 6); oval(216 + n * 13, f + 10 + u * 9, 1.4, 2, `rgba(220,236,246,${1 - u})`); } X.jesus(p.x - 62, f + 2, now, { h: 106, lean: -0.12 }); person('peter', p.x, f + 6, { face: -1, step: st, breath: br(now), ...RIM }); person('andrew', p.x + 40, f + 3, { face: -1, step: st && st + 1.2, breath: br(now, 1) }); });
  }
  /** 十二个座位，还空着 */
  function thrones({ now, p }) {
    const v = cam(p, now), o = p.on; S.wash(['#6f86b8', '#c9b9c8', '#f6dcae', '#fff3d2'], -120, 230); lens(v, 0.3, () => { for (let n = 0; n < 14; n++) { const x = -560 + n * 100 + Math.sin(now * 0.1 + n) * 14; oval(x, 196 + (n % 3) * 12, 84, 20, 'rgba(255,250,236,.72)'); oval(x + 30, 182 + (n % 3) * 12, 46, 16, 'rgba(255,250,236,.7)'); } });
    lens(v, 1, () => { glow(200, 130, 240 * o + 1, 0.75 * o, '255,240,196'); box(-1600, 236, 3600, 900, '#e6d2a8'); for (let n = 0; n < 3; n++) box(-1600, 236 + n * 12, 3600, 2.4, 'rgba(255,252,240,.8)');
      box(166, 214, 68, 22, '#f4e6c4', 2); X.jesus(200, 216, now, { h: 108, bright: 0.7 + 0.7 * o }); const seat = (x, y, k, a) => S.fade(a, () => put(x, y, k, () => { box(-15, -62, 30, 46, '#efe2c4', 5); box(-11, -57, 22, 34, '#a8503f', 3); box(-18, -24, 36, 8, '#fff6e0', 2); box(-15, -16, 30, 16, '#dcc9a0'); limb([[-15, -62], [0, -70], [15, -62]], '#e5b04c', 3.4); for (const u of [-17, 17]) limb([[u, -38], [u, -24]], '#e5b04c', 4); })); for (let n = 0; n < 6; n++) { const a = ramp(o, 0.1 + n * 0.1, 0.4 + n * 0.1); seat(142 - n * 36, 238 + n * 5, 0.84 + n * 0.05, a); seat(258 + n * 36, 238 + n * 5, 0.84 + n * 0.05, a); } });
  }
  /** 撇下的，又得着的：一大家子人 */
  function gain({ now, p }) {
    const v = cam(p, now), o = p.on; X.road(v, now, { time: 'dawn', wheat: 1 }); lens(v, 0.8, () => { for (const [x, k] of [[-160, 1.3], [-60, 1], [20, 1.4], [330, 1.3], [420, 1], [510, 1.4]]) S.house(x, 222, k, 0.7); });
    lens(v, 0.9, () => crowd(-120, 520, 228, Math.round(6 + 26 * o), now, { k: 1.3, seed: 22, spread: 5, time: 'dawn', arms: 0.4 }));
    lens(v, 1, () => { for (const [w, x, k, d] of [['widowp', 76, 1, 1], ['girl', 108, 0.68, 1], ['elder', 140, 1, 1], ['ruth', 266, 1, -1], ['boy', 296, 0.68, -1], ['bearer1', 330, 1, -1]]) person(w, lerp(x - d * 60, x, ramp(o, 0, 0.7)), 252, { k, face: d, step: o > 0.02 && o < 0.7 ? now * 5 + x : null, breath: br(now, x), h1: [30, -66], h2: [24, -58] }); person('peter', 204, 256, { face: 1, breath: br(now), h1: [28, -66], h2: [-26, -64] }); });
  }
  /** 一百条船 */
  function fleet({ now, p }) {
    const v = cam(p, now), q = p.n; S.sky('day', v, now, { sun: [320, 0, 15], hills: null }); lens(v, 0.26, () => S.ridge(120, 20, '#a0909a', 0.009, 2)); lens(v, 0.5, () => { box(-1600, 118, 3600, 900, '#4f9ab4'); X.ripples(122, 220, now, 'day', 0.4, 40); });
    lens(v, 0.8, () => { let i = 0; for (let r = 0; r < 6; r++) { const k = 0.13 + r * 0.033, y = 128 + r * r * 1.9 + r * 6, gap = 300 * k + 8, m = 17; for (let n = 0; n < m; n++, i++) { if (ramp(q, RN[i + 30] * 0.7, RN[i + 30] * 0.7 + 0.16) < 0.5 && i !== 77) continue; put(200 + (n - 8) * gap + (r % 2) * gap * 0.5, y + Math.sin(now + i) * 0.7, k, () => X.boat(0, 0, 1, { sail: 1, now: now + i })); } } });
    lens(v, 1, () => { const s = []; for (let x = -1500; x <= 1900; x += 25) s.push([x, 234 + Math.sin(x * 0.02) * 3]); poly([...s, [1900, 1300], [-1500, 1300]], '#d9bd8c'); limb(s, 'rgba(255,250,236,.85)', 2.6); person('peter', 200, 262, { face: 1, breath: br(now), nod: -0.04, h1: [30, -78 + Math.sin(now * 3) * 4], h2: [-14, -46] }); });
  }
  /** 在前的，在后的：队伍掉了头 */
  function line({ now, p }) {
    const v = cam(p, now), t = p.turn, f = t > 0.5 ? -1 : 1; X.road(v, now, { time: 'day' });
    lens(v, 1, () => { S.house(430, 238, 1.7, 0); const L = [['girl', 20, 0.68], ['shepherd', 58, 1], ['widowp', 98, 1], ['levi', 138, 1], ['jairus', 180, 1], ['pharisee', 222, 1], ['herodian', 264, 1], ['rich', 306, 1]]; L.forEach(([w, x, k], n) => person(w, x, 251 + (n % 2) * 3, { k, face: f, step: t > 0.55 && t < 0.98 ? now * 5 + n : null, breath: br(now, n), nod: t > 0.5 && n > 4 ? 0.14 : 0 })); glow(-70, 190, 150, 0.7 * ramp(t, 0.4, 1), '255,240,196'); if (t > 0.3) { S.fade(ramp(t, 0.3, 0.7), () => { for (const x of [-96, -44]) box(x - 6, 128, 12, 112, '#e6d2a8', 2); box(-108, 116, 76, 13, '#f4e6c4', 2); poly([[-90, 130], [-50, 130], [-50, 240], [-90, 240]], '#fff3d0'); }); } });
  }
  /** 天没亮，主人出门找工人 */
  function vineyard({ now, p, B }) {
    const v = cam(p, now), st = mover(p, B, 'x', 1.4, 5)(now); S.sky('night', v, now, { sun: null, hills: ['#3a3f6a', '#2f3560'], y: 184 }); lens(v, 0.2, () => glow(40, 190, 260, 0.6, '240,150,110'));
    lens(v, 0.6, () => { box(-1600, 200, 3600, 900, '#39446a'); for (let r = 0; r < 3; r++) for (let n = 0; n < 22; n++) { const x = -420 + n * 54 + r * 20, y = 208 + r * 9; limb([[x, y], [x, y - 20]], '#4a3a4a', 2); oval(x, y - 19, 15, 7, r % 2 ? '#3f6458' : '#345548'); } });
    lens(v, 1, () => { box(-1600, 236, 3600, 900, '#4a4664'); box(-1600, 240, 3600, 28, '#5f5870'); X.stones(330, 160, 200, 80, 'night', 9); X.stones(-420, 196, 390, 42, 'night', 30); box(296, 128, 9, 112, '#5d4a52'); box(258, 128, 9, 112, '#5d4a52'); box(250, 120, 64, 10, '#7a6268', 2); for (let n = 0; n < 7; n++) oval(256 + n * 9, 116 - (n % 2) * 4, 9, 6, n % 2 ? '#3f6458' : '#345548'); for (const [x, y] of [[270, 134], [290, 136]]) for (let n = 0; n < 5; n++) oval(x + ((n % 3) - 1) * 3.4, y + Math.floor(n / 3) * 4, 2.6, 2.6, '#7a4f8f');
      person('owner', p.x, 256, { face: -1, step: st, breath: br(now), h1: [30, -58], lean: 0.05 }); limb([[p.x - 31, 256 - 58], [p.x - 31, 256 - 46]], '#8a6a3c', 1.6); box(p.x - 37, 211, 12, 14, '#c99a4a', 2); box(p.x - 35, 213, 8, 10, '#ffe3a0', 1); glow(p.x - 31, 218, 62, 0.85, '255,206,130'); for (const [w, x, n] of [['bearer4', 34, 1], ['bearer2', 6, 2], ['hired', -26, 3]]) person(w, x, 254, { face: 1, breath: br(now, n), h1: n === 1 ? [15, -58] : null }); });
  }
  return { cross, test, testLate: test, shut, garden, leaving, hard, resting, lone, kids, rich, night, sell, estate, silent, after, afterLate: after, needle, speck, peter, nets, thrones, gain, fleet, line, vineyard };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
