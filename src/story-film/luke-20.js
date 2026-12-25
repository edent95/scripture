// 路加福音第 20 章「讲成故事」：一个学着做文士的年轻人，被派去套耶稣一句话。他听了一整天，一句也带不回去。耶稣只画成一团光
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { GOSPEL_FOLK, JORDAN, gospelStage } from './gospel-stage.js';

const F = (from, cloth, shade, more = {}) => ({ ...FOLK[from], top: cloth, cloth, shade, ...more });
const EXTRA = {
  ...GOSPEL_FOLK,
  novice: F('stephen', '#aeb79c', '#8b947a', { beard: undefined, hair: '#2a1c1a', sash: '#6b5a44', edge: '#8b947a' }),
  novicer: F('stephen', '#34558f', '#26406f', { beard: undefined, hair: '#2a1c1a', sash: '#f0b451', edge: '#f4cf7d' }),
  spy2: F('man', '#7a5a86', '#5c4266', { sash: '#e9c27a', edge: '#f4cf7d' }), spy3: F('elder', '#5f7f6a', '#476150', { beard: '#6a5a4c', wrap: '#efe4c8', band: '#476150', sash: '#e9c27a' }),
  sad1: F('man', '#b0583f', '#87402c', { beard: '#6a5a4c', turban: '#f0dcae', sash: '#f0b451', edge: '#f4cf7d' }), sad2: F('man', '#c79a3f', '#9c762b', { beard: '#1d1518', turban: '#7a3f5f', sash: '#7a3f5f', edge: '#f4cf7d' }), sad3: F('elder', '#8f3f55', '#6d2d40', { wrap: '#ecd2bb', band: '#6d2d40', sash: '#f0b451' }),
  owner: F('elder', '#3f7f6f', '#2e6155', { beard: '#8a8078', wrap: '#f0dfb8', band: '#2e6155', sash: '#e9c27a' }), heir: F('john', '#e0a83f', '#b9862a', { sash: '#b8433a', edge: '#fff0c0' }),
  tenant1: F('farmer', '#8a6a4a', '#694e35', { turban: '#b98a5a' }), tenant2: F('brother2', '#6a7050', '#4f543a', { gown: 0 }), tenant3: F('man', '#9a5a40', '#75412d', { gown: 0, turban: '#d9c49a' }),
  run1: F('servant', '#d8c9a8', '#b5a582'), run2: F('servant', '#b9c4b0', '#94a08a', { hair: '#4a3024' }), run3: F('servant', '#d0a884', '#a98360', { wrap: '#f1ead8', band: '#c9bfa8' }),
  bride: F('woman', '#c98a9a', '#a36a7a', { wrap: '#f1dbe0', band: '#a36a7a' }), brideold: F('widow', '#7a7486', '#5c5768', { hair: '#cfc6ba' }),
};
const YARD = { cx: 200, cy: 150, z: 1, L: 0, pt: 0, yx: 342, look: 0, back: 0, arm: 0, lean: 0, br: 1, ask: 0, turn: 0, hem: 1, coin: 0, up: 0, grab: 0 };
const ROOM = { cx: 200, cy: 150, z: 0.9, yx: 86, robe: 0, turn: 0 };
const START = {
  court: { ...YARD, L: 420 }, courtB: { ...YARD, L: 70 }, courtC: YARD, courtD: YARD, whisper: { cx: 200, cy: 150, z: 1, who: 0 }, john: { cx: 200, cy: 150, z: 0.9 }, mob: { cx: 200, cy: 150, z: 1 },
  vine: { cx: 200, cy: 150, z: 0.85, go: 0 }, home: { cx: 200, cy: 150, z: 0.95, sx: 560, n: 0, w: 1 }, homeB: { cx: 200, cy: 150, z: 1, sx: 520, n: 1, w: 2 }, homeN: { cx: 200, cy: 160, z: 1.2 }, homeD: { cx: 180, cy: 150, z: 1, go: 0 }, gate: { cx: 200, cy: 150, z: 0.95, go: 0 }, out: { cx: 200, cy: 150, z: 1 },
  stone: { cx: 200, cy: 150, z: 1, set: 0 }, smash: { cx: 200, cy: 170, z: 1.5, d: 0 }, room: ROOM, roomB: { ...ROOM, cx: 130, z: 1.5, yx: 136, robe: 1 }, walk: { cx: 200, cy: 150, z: 1, go: 0 },
  spy: { ...YARD, yx: 330 }, spyB: { ...YARD, yx: 226 }, spyC: { ...YARD, yx: 226, coin: 1 }, tower: { cx: 200, cy: 150, z: 0.9 }, coin: { cx: 200, cy: 150, z: 1, turn: 0 }, coinB: { cx: 200, cy: 150, z: 1.1, turn: 1 },
  sad: { ...YARD, L: 330, yx: 236 }, sadB: { ...YARD, yx: 350 }, sadC: { ...YARD, yx: 350 }, seven: { cx: 200, cy: 150, z: 0.9, n: 0, gone: 0 }, sevenB: { cx: 200, cy: 150, z: 1, n: 7, gone: 0 }, bush: { cx: 200, cy: 150, z: 0.9 }, fathers: { cx: 200, cy: 150, z: 0.9, lit: 0 }, fathersB: { cx: 200, cy: 150, z: 1.1, lit: 0 },
  end: { ...YARD, yx: 300 }, endB: { ...YARD, yx: 300 }, david: { cx: 200, cy: 150, z: 1 }, market: { cx: 200, cy: 150, z: 1, go: 0 }, seats: { cx: 200, cy: 150, z: 1 }, house: { cx: 200, cy: 150, z: 1, go: 0 }, door: { cx: 200, cy: 150, z: 0.9, off: 0 }, boxes: { cx: 160, cy: 150, z: 1, go: 0 },
};
export const BEATS = chain(START, [
  ['圣殿的院子里，一大群人围着', 'court', 8, { cx: 170, cy: 140, z: 0.82 }],
  ['人群忽然让开一条路', 'court', 7, { cx: 236, cy: 152, z: 1.15, L: 0 }],
  ['走在最后面的是一个年轻人', 'court', 7, { cx: 336, cy: 168, z: 1.95 }],
  ['「告诉我们，你凭什么权柄', 'court', 7, { cx: 196, cy: 160, z: 1.55, pt: 1 }],
  ['耶稣没有马上回答', 'john', 8, { cx: 190, cy: 156, z: 1.2 }],
  ['那几位大人物退到柱子旁边', 'whisper', 7, { cx: 210, cy: 152, z: 1.05 }],
  ['「要是我们说『从天上来的』，」', 'whisper', 6, { cx: 172, cy: 156, z: 2, who: 1 }],
  ['「要是我们说『从人来的』，百姓', 'mob', 6, { cx: 200, cy: 156, z: 1.25 }],
  ['年轻人等着听他们说', 'whisper', 6, { cx: 316, cy: 158, z: 2.2, who: 2 }],
  ['他们走回来，说不知道', 'courtB', 5, { cx: 236, cy: 156, z: 1.25, L: 0 }],
  ['「那我也不告诉你们，」', 'courtB', 6, { cx: 146, cy: 162, z: 1.8, L: 0 }],
  ['他转过身，对百姓讲起了故事', 'vine', 8, { cx: 190, cy: 154, z: 1, go: 1 }],
  ['葡萄熟了，园主派一个仆人', 'home', 8, { cx: 220, cy: 158, z: 1.15, sx: 250 }],
  ['园主又派了一个', 'homeB', 8, { cx: 220, cy: 160, z: 1.05, sx: 262 }],
  ['门边放着三个空篮子', 'homeN', 7, { cx: 74, cy: 176, z: 1.55 }],
  ['「我要派我亲爱的儿子去', 'homeD', 7, { cx: 200, cy: 152, z: 1.25, go: 1 }],
  ['儿子走到园子门口', 'gate', 8, { cx: 190, cy: 156, z: 1.2, go: 1 }],
  ['他们把他扔到葡萄园外面', 'out', 6, { cx: 226, cy: 168, z: 1.3 }],
  ['葡萄园的主人会怎样对付他们', 'courtC', 7, { cx: 96, cy: 160, z: 1.35 }],
  ['「千万不要这样！」', 'courtC', 5, { cx: 60, cy: 152, z: 1.8, up: 1 }],
  ['耶稣看着他们。那么经上', 'stone', 8, { cx: 200, cy: 156, z: 1.15, set: 1 }],
  ['「凡是摔在那块石头上的', 'smash', 6, { cx: 200, cy: 176, z: 1.8, d: 1 }],
  ['年轻人偷偷看了看', 'courtD', 7, { cx: 292, cy: 162, z: 1.7, look: 1 }],
  ['他们当时就想动手抓人', 'courtD', 7, { cx: 190, cy: 152, z: 1.05, grab: 1, up: 0.5 }],
  ['门关上以后，他们换了一个办法', 'room', 7, { cx: 230, cy: 152, z: 1.1 }],
  ['去问话的人，要「装成正派人」', 'room', 7, { cx: 130, cy: 158, z: 1.55, turn: 1 }],
  ['有人给他披上一件好长袍', 'roomB', 7, { cx: 146, cy: 186, z: 1.9 }],
  ['他想，我只要带一句话回来', 'walk', 7, { cx: 200, cy: 156, z: 1.35, go: 1 }],
  ['他和另外几个人挤到耶稣面前', 'spy', 8, { cx: 206, cy: 154, z: 1.2, yx: 226 }],
  ['然后才是那一句', 'spyB', 6, { cx: 214, cy: 158, z: 2, ask: 1 }],
  ['说可以，百姓会寒心', 'tower', 7, { cx: 214, cy: 142, z: 1.1 }],
  ['「拿一个银币给我看。」', 'spyC', 6, { cx: 206, cy: 176, z: 2.4 }],
  ['「这上面的像和字是谁的？」', 'coin', 7, { cx: 200, cy: 142, z: 1.2, turn: 1 }],
  ['「那么，凯撒的东西还给凯撒', 'spyC', 7, { cx: 160, cy: 158, z: 1.55 }],
  ['年轻人把这句话翻过来想', 'coinB', 7, { cx: 200, cy: 134, z: 1.45, turn: 4 }],
  ['又来了一批人，是撒都该人', 'sad', 7, { cx: 250, cy: 152, z: 1.05, L: 0, yx: 350 }],
  ['「从前有兄弟七个，」', 'seven', 7, { cx: 190, cy: 150, z: 0.98 }],
  ['老二娶了她，死了', 'seven', 9, { cx: 214, cy: 150, z: 1.1, n: 7 }],
  ['「最后，那女人也死了。」', 'sevenB', 6, { cx: 350, cy: 160, z: 1.35, gone: 1 }],
  ['他们说得很起劲', 'sadB', 7, { cx: 316, cy: 156, z: 1.75, ask: 1 }],
  ['「那么，到复活的时候', 'sadB', 6, { cx: 214, cy: 156, z: 1.7, ask: 1 }],
  ['「今世的人有娶有嫁', 'sadB', 8, { cx: 170, cy: 154, z: 1.3, ask: 0, br: 1.2 }],
  ['他又说起摩西在旷野', 'bush', 7, { cx: 206, cy: 158, z: 1.2 }],
  ['在那里，摩西「称主是', 'fathers', 7, { cx: 200, cy: 146, z: 1.05, lit: 0.15 }],
  ['「他不是死人的上帝', 'fathersB', 7, { cx: 200, cy: 156, z: 1.35, lit: 1 }],
  ['「老师，你说得好。」', 'sadC', 7, { cx: 372, cy: 154, z: 1.45, turn: 1 }],
  ['没有人问，耶稣就问他们', 'end', 7, { cx: 200, cy: 150, z: 1 }],
  ['大卫自己在《诗篇》里写过', 'david', 7, { cx: 200, cy: 158, z: 1.4 }],
  ['「大卫既然称他为主', 'end', 7, { cx: 296, cy: 152, z: 2 }],
  ['大家都在听。耶稣对门徒说', 'endB', 6, { cx: 100, cy: 158, z: 1.4, back: 1 }],
  ['「他们喜欢穿着长袍走来走去', 'market', 7, { cx: 200, cy: 160, z: 1.25, go: 1 }],
  ['年轻人低下头。他身上', 'endB', 6, { cx: 304, cy: 200, z: 2.3, look: 1 }],
  ['会堂里的上座', 'seats', 7, { cx: 210, cy: 154, z: 1.2 }],
  ['「他们吞掉寡妇的家产', 'house', 8, { cx: 214, cy: 156, z: 1.2, go: 1 }],
  ['那扇门后面，还有人在等他', 'door', 7, { cx: 200, cy: 152, z: 1.05 }],
  ['他把长袍脱下来，搭在胳膊上', 'door', 6, { cx: 176, cy: 178, z: 1.9, off: 1 }],
  ['院子那一头是奉献箱', 'boxes', 9, { cx: 262, cy: 158, z: 1.15, go: 1 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, EXTRA), X = gospelStage(S, K), A = X.A, { tone, mix } = X, { poly, limb, box, oval, glow, fade, put, wash, lens, person, sky, flat, cam, blaze } = S;
  const going = (p, B, key, now, w = 7) => (Math.abs((B.p[key] ?? p[key]) - p[key]) > 1.2 ? now * w : null), br = (now, n = 0) => Math.sin(now * 1.25 + n) * 0.55;
  /** 抱在怀里的几卷书 */
  const rolls = (x, y, f = 1) => { for (const [u, w] of [[-3, 0], [3, 1], [9, -1]]) { limb([[x + u * f, y + 12], [x + (u + 5) * f, y - 16 + w * 3]], '#e6d5a8', 7); limb([[x + (u + 5) * f, y - 16 + w * 3], [x + (u + 5.6) * f, y - 19 + w * 3]], '#8a5a34', 3); } };
  /** 学做文士的年轻人：旧袍抱着书卷 / 借来的长袍拖在地上，提着下摆 */
  const youth = (x, y, now, { face = -1, robe = 0, books = 0, step = null, nod = 0, h1, h2, lean = 0, hem = 1, k = 1 } = {}) => {
    if (robe) { const f = face, up = hem * 5; poly([[x - 12 * f, y - 40], [x + 6 * f, y - 40], [x + 11 * f, y - 2 - up], [x + 17 * f, y + 2 - up * 1.6], [x - 34 * f, y + 4], [x - 22 * f, y - 8]], '#26406f'); limb([[x - 34 * f, y + 4], [x + 17 * f, y + 2 - up * 1.6]], '#f4cf7d', 2); }
    person(robe ? 'novicer' : 'novice', x, y, { k, face, step, nod, lean, breath: br(now, 4), h1: h1 ?? (books ? [15, -56] : robe && hem ? [13, -30] : undefined), h2: h2 ?? (books ? [10, -50] : undefined) });
    if (books) rolls(x + 6 * face, y - 58, face); if (robe && hem && !h1) poly([[x + 8 * face, y - 32], [x + 18 * face, y - 30], [x + 15 * face, y - 5], [x + 4 * face, y - 4]], '#34558f');
  };
  const coinAt = (x, y, r) => { oval(x, y + r * 0.2, r, r, '#8f959c'); oval(x, y, r, r, '#dfe4e8'); glow(x, y, r * 5, 0.4, '255,255,240'); };

  // ── 院子 ──
  const LISTEN = [['woman2', -52, 248, 1], ['farmer', -14, 244, 1], ['widowp', 92, 238, 1], ['brother', 28, 250, 1], ['mourner', 62, 246, 1]];
  const yard = (g0) => ({ now, p, B }) => {
    const v = cam(p, now), l = going(p, B, 'L', now), y = going(p, B, 'yx', now); if (g0 === 1 || g0 === 3) A.portico(v, now, { time: 'day' }); else X.court(v, now, { time: 'day', crowd: 12 });
    lens(v, 0.86, () => { A.crowd(-330, 60, 226, 14, now, { k: 1.55, seed: 21, spread: 10, face: 1, arms: p.up > 0.3 ? 1 : 0 }); A.crowd(390, 640, 226, 9, now, { k: 1.55, seed: 77, spread: 10, face: -1, arms: p.up > 0.7 ? 1 : 0 }); });
    lens(v, 1, () => {
      X.jesus(146, 246, now, { bright: p.br, lean: 0.06 + 0.16 * p.lean });
      if (p.back < 0.5) LISTEN.forEach(([w, x, yy, f], n) => { if (w === 'widowp') return; const u = p.up * (0.8 + 0.2 * Math.sin(now * 5 + n * 2)); person(w, x, yy, { face: f, breath: br(now, n), h1: u > 0.05 ? [lerp(8, 24, u), lerp(-40, -96, u)] : undefined, h2: u > 0.05 && n % 2 ? [lerp(0, 14, u), lerp(-40, -98, u)] : undefined, lean: 0.03 + 0.05 * u }); });
      else [['peter', 92, 248], ['john', 54, 244], ['andrew', 14, 250], ['levi', -28, 245]].forEach(([w, x, yy], n) => person(w, x, yy, { face: 1, breath: br(now, n), nod: 0.04 }));
      if (g0 === 0) {
        const L = p.L, hold = p.grab;
        person('elder', 306 + L, 244, { face: -1, step: l, breath: br(now, 2), h1: hold > 0.05 ? [lerp(8, 42, hold), -58] : undefined });
        person('scribe', 266 + L, 248, { face: -1, step: l === null ? null : l + 1, breath: br(now, 3), nod: 0.1 * p.look, lean: 0.12 * hold, h1: hold > 0.05 ? [lerp(8, 36, hold), lerp(-40, -66, hold)] : p.look > 0.05 ? [lerp(8, 15, p.look), lerp(-40, -74, p.look)] : undefined });
        person('highpriest', 222 + L, 246, { face: -1, k: 1.03, step: l === null ? null : l + 2, breath: br(now, 1), h1: p.pt > 0.05 ? [lerp(8, 34, p.pt), lerp(-40, -70, p.pt)] : p.look > 0.05 ? [lerp(8, 12, p.look), lerp(-40, -56, p.look)] : undefined });
        youth(346 + L * 1.15, 250, now, { books: 1, step: l === null ? null : l + 3, nod: p.look ? -0.02 : 0.08, lean: 0.06 * p.look });
      } else if (g0 === 1) {
        person('spy3', p.yx + 78, 244, { face: -1, step: y, breath: br(now, 2) }); person('spy2', p.yx + 42, 249, { face: -1, step: y === null ? null : y + 1, breath: br(now, 5), h1: [14, -52], h2: [10, -48] });
        const c = p.coin, a = p.ask; youth(p.yx, 247, now, { robe: 1, step: y === null ? null : y + 2, nod: 0.05 + 0.3 * p.look, hem: c || a ? 0 : 1, lean: 0.08 * a, h1: c ? [lerp(27, 13, p.look), lerp(-62, -46, p.look)] : a > 0.1 ? [lerp(12, 26, a), -58 + Math.sin(now * 2.4) * 2] : undefined, h2: c || a ? [6, -34] : undefined });
        if (c) coinAt(p.yx - lerp(28, 14, p.look), 247 - lerp(67, 50, p.look), 4);
      } else if (g0 === 2) {
        const L = p.L, a = p.ask, t = Math.sin(now * 2.6) * 4;
        if (p.turn > 0.05) { person('scribe2', 414, 246, { face: -1, breath: br(now), h1: [24, -66 + t * 0.6] }); person('pharisee', 452, 250, { face: -1, breath: br(now, 2), h1: [13, -58] }); person('scribe', 490, 246, { face: -1, breath: br(now, 3) }); }
        else person('sad3', 296 + L, 244, { face: -1, step: l, breath: br(now, 2), h1: [lerp(10, 24, a), lerp(-44, -60, a) - t * a] });
        person('sad2', 258 + L, 250, { face: -1, step: l === null ? null : l + 1, breath: br(now, 3), h1: [lerp(8, 28, a), lerp(-42, -70, a) + t * a], h2: a > 0.1 ? [16, -58 - t] : undefined });
        person('sad1', 216 + L, 246, { face: -1, step: l === null ? null : l + 2, breath: br(now, 1), nod: -0.06 * a, h1: [lerp(8, 30, a), lerp(-42, -74, a) + t * a] });
        const r = p.turn > 0.5; youth(p.yx, 249, now, { robe: 1, face: r ? 1 : -1, step: y, nod: r ? 0 : 0.12, hem: 0, h1: r ? undefined : [12, -52], h2: [6, -48] });
      } else {
        person('spy2', 350, 244, { face: -1, breath: br(now, 5) }); person('scribe', 400, 248, { face: -1, breath: br(now, 2), h1: [13, -56] }); person('sad3', 440, 244, { face: -1, breath: br(now, 3) });
        youth(p.yx, 249, now, { robe: 1, nod: 0.06 + 0.42 * p.look, hem: 1 });
      }
    });
  };
  // ── 葡萄 ──
  const leaves = (x, y, w, h, n, now, seed = 0, time = 'day') => { for (let q = 0; q < n; q++) { const u = x + RN[q + seed] * w, m = y + RN[q + seed + 99] * h, r = 7 + RN[q + 40] * 5; oval(u + Math.sin(now * 0.9 + q) * 0.8, m, r * 1.15, r, tone(['#5f8a3f', '#76a04c', '#4c7338', '#8cb05a'][q % 4], time), RN[q] * 2); } };
  const grapes = (x, y, k = 1, time = 'day') => put(x, y, k, () => { for (const [u, m] of [[-6, 0], [0, 0], [6, 0], [-3, 6], [3, 6], [0, 12]]) { oval(u, m, 4.2, 4.2, tone('#5f3568', time)); oval(u - 1.2, m - 1.4, 1.3, 1.3, tone('#a87fb0', time)); } });
  const row = (x0, x1, y, h, now, seed, time = 'day', bunch = 1) => { for (let x = x0; x <= x1; x += 62) limb([[x, y], [x, y - h]], tone('#7a5638', time), 4); limb([[x0 - 8, y - h + 4], [x1 + 8, y - h + 4]], tone('#8f6a48', time), 3); for (let x = x0; x < x1; x += 62) { leaves(x - 6, y - h - 4, 66, h * 0.42, 11, now, (seed + Math.abs(x)) % 120, time); if (bunch) for (const u of [16, 44]) grapes(x + u, y - h * 0.48 + (u % 3) * 3, 0.8, time); } };
  const wallRow = (x0, x1, y, h, time) => { box(x0, y - h, x1 - x0, h, tone('#b89c78', time)); for (let r = 0; r < Math.floor(h / 13); r++) for (let x = x0 + (r % 2) * 13; x < x1 - 20; x += 27) box(x + 2, y - h + 3 + r * 13, 23, 10, tone(RN[Math.abs(Math.round(x + r * 31)) % 500] > 0.5 ? '#c9ae88' : '#a88c6a', time), 3); };
  const farm = (time, v, now) => { sky(time, v, now, { sun: time === 'night' ? [300, 14, 12] : time === 'day' ? [320, 14, 15] : [300, 150, 19], hills: [tone('#8f9a78', time), tone('#76845f', time)], y: 178 }); lens(v, 0.72, () => flat(206, tone('#a9ae68', time))); lens(v, 1, () => { flat(228, tone('#cdb07e', time)); for (let n = 0; n < 46; n++) oval(-760 + RN[n] * 1900, 236 + RN[n + 60] * 40, 4 + RN[n + 90] * 8, 1.6, tone(n % 2 ? '#bb9c6a' : '#dcc495', time)); }); };
  const basketE = (x, y, k, time) => X.basket(x, y, k, { time });
  /** 园主的家：左边的房子，门 x = 96 */
  const home = (time, now, lit = 0) => { A.block(-190, 236, 340, 168, { time, seed: 12, c: '#e0c79c' }); const d = tone('#8a5f42', time); box(62, 124, 70, 112, d, 2); box(70, 132, 54, 104, lit ? '#f0bd78' : tone('#4a352e', time)); if (lit) glow(97, 190, 120, 0.5 * lit, '255,196,110'); box(52, 232, 92, 8, tone('#c9b088', time), 2); limb([[152, 236], [152, 96]], tone('#7a5638', time), 5); limb([[60, 98], [230, 98]], tone('#8f6a48', time), 4); limb([[226, 236], [226, 96]], tone('#7a5638', time), 5); leaves(70, 82, 166, 24, 26, now, 60, time); };
  // ── 屋子 ──
  const room = ({ now, p }) => {
    const v = cam(p, now); A.council(v, now, { night: 0.5, lamps: 1, seated: 0, chair: false }); const t = p.turn;
    lens(v, 1, () => {
      box(-52, 92, 78, 140, '#3a2c40', 2); box(-45, 99, 64, 133, '#6b4a3a'); for (const x of [-30, -14, 2]) limb([[x, 100], [x, 231]], '#523729', 2); oval(12, 170, 3, 3, '#e5b04c');
      const f = t > 0.5 ? -1 : 1; person('elder', 356, 222, { face: -1, breath: br(now, 1), h1: [12, -52] }); person('highpriest', 308, 224, { face: -1, k: 1.03, breath: br(now), h1: [lerp(16, 36, t), lerp(-52, -70, t)] }); person('pharisee', 214, 242, { face: p.robe ? -1 : f, breath: br(now, 3), h1: [18, -56 + Math.sin(now * 2) * 3] });
      if (!p.robe) person('scribe', 260, 238, { face: -1, breath: br(now, 2), h1: [lerp(20, 36, t), lerp(-58, -68, t)] }); else person('scribe', 176, 240, { face: -1, lean: 0.12, breath: br(now, 2), h1: [34, -82], h2: [30, -62] });
      youth(p.yx, 244, now, { face: 1, robe: p.robe, books: p.robe ? 0 : 1, hem: 0, nod: p.robe ? 0.42 : 0.05, h1: p.robe ? [22, -52] : undefined, h2: p.robe ? [16, -42] : undefined });
    });
  };
  // ── 银币近景 ──
  const bigCoin = (flips) => ({ now, p }) => {
    const v = cam(p, now); wash(['#b7a27e', '#d9c59c', '#e9dab6']); lens(v, 0.4, () => { for (let n = -6; n < 10; n++) box(n * 96, -60, 34, 420, 'rgba(255,248,226,.32)'); glow(40, 130, 200, 0.75, '255,226,150'); });
    lens(v, 1, () => {
      const sk = '#b07850', dk = '#94613f'; limb([[420, 420], [330, 306]], '#26406f', 92); limb([[404, 410], [322, 300]], '#34558f', 70); limb([[318, 296], [300, 274]], '#f4cf7d', 74); limb([[306, 282], [262, 236]], sk, 54);
      for (const [a, b, c, d] of [[262, 214, 236, 150], [246, 226, 206, 176]]) { limb([[a, b], [c, d]], dk, 19); } // 后面的手指托着
      const t = p.turn * Math.PI + Math.sin(now * 0.8) * 0.05, w = Math.abs(Math.cos(t)), head = Math.cos(t) < 0, R = 66, cx = 200, cy = 122;
      glow(cx, cy, 130, 0.35, '255,255,240'); put(cx, cy, 1, () => { g.scale(Math.max(0.07, w), 1); oval(3, 4, R, R, '#7f868e'); oval(0, 0, R, R, '#d4dadf'); for (let n = 0; n < 34; n++) { const q = (n / 34) * 6.283; oval(Math.cos(q) * 59, Math.sin(q) * 59, 2.2, 2.2, '#a3abb3'); }
        const c = '#98a1aa', hi = '#eef2f4', lo = '#737c86';
        if (head) { g.beginPath(); g.moveTo(-26, 47); g.quadraticCurveTo(-14, 34, -17, 18); g.quadraticCurveTo(-34, 6, -29, -16); g.quadraticCurveTo(-20, -42, 6, -38); g.quadraticCurveTo(25, -33, 25, -14); g.lineTo(35, 3); g.lineTo(26, 6); g.lineTo(27, 13); g.lineTo(23, 17); g.quadraticCurveTo(25, 28, 9, 26); g.quadraticCurveTo(8, 38, 20, 47); g.closePath(); g.fillStyle = c; g.fill(); limb([[25, -14], [35, 3], [26, 6]], hi, 2); for (let n = 0; n < 7; n++) { const q = -2.95 + n * 0.36, x = -2 + Math.cos(q) * 29, y = -8 + Math.sin(q) * 27; oval(x, y, 8.4, 3.6, lo, q + 1.2); oval(x + 1, y + 6, 6.6, 3, hi, q + 1.9); } limb([[-28, -2], [-42, 10]], lo, 3); limb([[-28, -2], [-37, 16]], lo, 3); }
        else { box(-24, 8, 40, 32, c, 2); poly([[-12, 10], [-8, -22], [8, -22], [14, 8], [28, 12], [30, 40], [16, 40], [12, 24]], lo); oval(1, -31, 8, 9, lo); limb([[8, -14], [26, -20]], lo, 5); limb([[27, 42], [27, -40]], hi, 3); limb([[-24, 44], [36, 44]], c, 3); }
      });
      limb([[292, 262], [246, 232], [216, 186]], sk, 25); oval(214, 182, 9, 12, '#d79c74', -0.5); // 拇指压在前面
    });
  };
  const chest = (x, y, k = 1) => put(x, y, k, () => { box(-26, -30, 52, 30, '#8a5a34', 3); box(-28, -38, 56, 12, '#a5763f', 4); for (const u of [-14, 12]) box(u, -38, 5, 38, '#5d3d28'); box(-4, -28, 8, 9, '#e5b04c', 1); });
  /** 奉献箱：木箱上一只铜的喇叭口 */
  const offering = (x, y, k = 1) => put(x, y, k, () => { box(-20, -34, 40, 34, '#8a5f3c', 2); box(-23, -38, 46, 7, '#a87c50', 2); for (const u of [-12, 8]) box(u, -31, 4, 31, '#6b4730'); poly([[-6, -38], [6, -38], [9, -52], [19, -64], [-19, -64], [-9, -52]], '#d9a546'); oval(0, -64, 19, 5, '#f2cd7c'); oval(0, -63.4, 14, 3, '#6b4320'); });
  const longRobe = (who, x, y, now, o = {}) => { const f = o.face ?? 1, c = EXTRA[who] ?? FOLK[who]; poly([[x - 11 * f, y - 46], [x + 8 * f, y - 46], [x + 14 * f, y + 2], [x - 40 * f, y + 4], [x - 26 * f, y - 9]], c.shade); limb([[x - 40 * f, y + 4], [x + 14 * f, y + 2]], '#f4cf7d', 2); for (let n = 0; n < 5; n++) limb([[x + (-32 + n * 9) * f, y + 4], [x + (-33 + n * 9) * f, y + 10]], '#f1ead8', 1.6); person(who, x, y, o); };

  const homeWalk = (time) => ({ now, p, B }) => {
    const v = cam(p, now); farm(time, v, now); const st = going(p, B, 'sx', now, 4.4);
    lens(v, 1, () => {
      home(time, now); for (let n = 0; n < p.n; n++) basketE(-14 - n * 40, 244, 1, time); person('owner', 184, 242, { face: 1, breath: br(now), h1: [15, -50], h2: [10, -46] });
      if (p.w === 2) { box(-10, 226, 56, 8, '#8a6040', 2); for (const u of [-6, 38]) box(u, 232, 5, 12, '#6b4a32'); person('run1', 24, 244, { face: 1, sit: 1, seat: 18, nod: 0.28, breath: br(now, 2) }); limb([[p.sx + 60, 246], [p.sx + 52, 190]], '#8a5a34', 3); person('run3', p.sx + 78, 247, { face: -1, step: st === null ? null : st + 1.5, lean: 0.24, nod: 0.24, h1: [26, -54], breath: br(now, 3) }); }
      const limp = st === null ? 0 : Math.sin(st) * 0.07; person(p.w === 2 ? 'run2' : 'run1', p.sx, 246, { face: -1, step: st, lean: 0.16 + limp, nod: 0.32, breath: br(now, 1), h1: p.w === 2 ? [10, -74] : [16, -34], h2: p.w === 2 ? undefined : [2, -58] }); if (p.w !== 2) put(p.sx - 24, 238 + limp * 30, 0.8, () => basketE(0, 0, 0.9, time), 0.35); else basketE(p.sx + 14, 247, 0.72, time);
    });
  };
  const court0 = yard(0), court1 = yard(1), court2 = yard(2), court3 = yard(3);
  const seven = ({ now, p }) => {
    const v = cam(p, now), n = p.n; wash(['#33263f', '#5a4050', '#7a5a5a']);
    lens(v, 0.9, () => { for (let r = 0; r < 10; r++) for (let q = -20; q < 28; q++) if ((q * 5 + r * 3) % 7 === 0) box(q * 44, -90 + r * 32, 26, 3, 'rgba(255,220,180,.1)'); box(-1600, -110, 3600, 14, '#2a1e30'); });
    lens(v, 1, () => {
      flat(232, '#6b4c46'); box(-1600, 232, 3600, 3, '#4a3438'); box(26, 214, 352, 9, '#8a6248', 2); for (let q = 0; q < 8; q++) box(30 + q * 48, 222, 6, 18, '#5d4034');
      const M = ['brother', 'man', 'tenant2', 'jbrother2', 'bearer3', 'jbrother', 'bearer1'];
      for (let q = 0; q < 7; q++) { const x = 48 + q * 48, a = cl((q + 0.75 - n) * 3.4), y = 64 + (q % 2) * 10; limb([[x, -96], [x, y - 8]], '#2a1e30', 1.6); S.oil(x, y, 0.8, now, a); if (a > 0.02) person(M[q], x, 240, { face: -1, sit: 1, seat: 22, a, breath: br(now, q), k: 0.96 }); else { poly([[x - 13, 214], [x - 10, 207], [x + 11, 206], [x + 14, 214]], EXTRA[M[q]]?.cloth ?? FOLK[M[q]].cloth); limb([[x - 12, 211], [x + 13, 211]], 'rgba(30,20,40,.35)', 1.4); } }
      const wx = 6 + cl(n / 7) * 330 + p.gone * 130, st = (n > 0.05 && n < 6.95) || (p.gone > 0.02 && p.gone < 0.98) ? now * 5 : null; if (p.gone > 0.02) { box(424, 104, 66, 130, '#2a1e30', 2); box(431, 111, 52, 122, '#cfd8e6'); glow(457, 170, 110, 0.45 * p.gone, '220,232,255'); }
      if (wx < 462) person(n > 3.4 ? (n > 6 ? 'brideold' : 'widowp') : 'bride', wx, 252, { face: 1, step: st, nod: 0.06 + 0.2 * cl(n / 7), lean: 0.12 * cl(n / 7), breath: br(now, 3), h1: [14, -52], h2: [10, -48] });
    });
  };
  const fathers = ({ now, p }) => {
    const v = cam(p, now), q = p.lit; sky('night', v, now, { sun: null, hills: ['#262d58', '#1e2550'], y: 190 }); lens(v, 0.7, () => { S.ridge(222, 26, '#2a2f55', 0.009, 2); });
    lens(v, 1, () => { if (q > 0.02) S.above(200, 200, q, now); flat(234, mix('#2c2f52', '#6a5a5a', q)); [['isaacold', 140, 246, 1, 0], ['abraham', 200, 242, 1, 1], ['jacobold', 262, 247, -1, 2]].forEach(([w, x, y, f, n]) => { person(w, x, y, { face: f, breath: br(now, n), nod: 0.2 - 0.36 * q, rim: 0.7 * q, rimC: '255,226,160', h1: n === 1 ? [20, -58] : [12, -50], h2: n === 1 ? undefined : [9, -46] }); if (n === 1) S.staff(x + 20, y, 92, 1); }); });
    if (q < 0.99) X.dim(0.18 * (1 - q), '12,14,44');
  };

  return {
    court: court0, courtB: court0, courtC: court0, courtD: court0, spy: court1, spyB: court1, spyC: court1, sad: court2, sadB: court2, sadC: court2, end: court3, endB: court3,
    whisper: ({ now, p }) => {
      const v = cam(p, now); A.portico(v, now, { time: 'day' }); const t = Math.sin(now * 2.2) * 2.4, a = p.who > 0.5 && p.who < 1.5;
      lens(v, 1, () => { person('elder', 152, 244, { face: 1, lean: 0.13, nod: 0.12, breath: br(now, 1), h1: [14, -52] }); person('highpriest', 236, 246, { face: -1, k: 1.02, lean: 0.12, nod: 0.12, breath: br(now), h1: [16, -56] }); person('scribe', 190, 250, { face: 1, lean: 0.08, nod: 0.12, breath: br(now, 2), h1: [a ? 24 : 18, a ? -68 + t : -60 + t], h2: [12, -50] }); youth(314, 248, now, { books: 1, nod: 0.02, lean: p.who > 1.5 ? 0.1 : 0 }); });
    },
    john: ({ now, p }) => {
      const v = cam(p, now); X.jordan(v, now, { time: 'day', crowd: 14, wade: () => { person('baptist', 196, JORDAN.bed, { face: 1, breath: br(now), h1: [34, -70 + Math.sin(now * 1.1) * 3], h2: [24, -54] }); person('brother', 246, JORDAN.bed + 3, { face: -1, lean: 0.2, nod: 0.3 + 0.08 * Math.sin(now * 1.1), breath: br(now, 1), h1: [10, -52], h2: [6, -50] }); } });
      lens(v, 1, () => { person('woman2', 62, JORDAN.bank, { breath: br(now, 2) }); person('man2', 22, JORDAN.bank + 2, { breath: br(now, 3) }); });
    },
    mob: ({ now, p }) => {
      const v = cam(p, now); A.portico(v, now, { time: 'dusk' });
      lens(v, 1, () => { [['brother', 40, 240, 0], ['farmer', 108, 238, 1], ['man2', 176, 240, 2], ['bearer2', 246, 238, 3], ['woman', 316, 240, 4], ['fatherb', 74, 254, 5], ['bearer4', 146, 256, 6], ['deaf', 214, 255, 7], ['shepherd', 286, 256, 8]].forEach(([w, x, y, n]) => { const u = Math.sin(now * 2 + n * 1.4) * 3, h = [18, -100 + u]; person(w, x, y, { face: 1, breath: br(now, n), lean: 0.08, h1: h }); poly([[x + 11, y - 101 + u], [x + 13, y - 113 + u], [x + 23, y - 115 + u], [x + 28, y - 105 + u], [x + 22, y - 99 + u]], '#8f8274'); limb([[x + 14, y - 112 + u], [x + 23, y - 114 + u]], '#c9bba6', 1.6); }); });
      X.dim(0.12, '80,20,30');
    },
    vine: ({ s, now, p }) => {
      const v = cam(p, now); farm('day', v, now); lens(v, 0.72, () => { for (const y of [204, 220]) row(-420, 760, y, 40, now, y); });
      lens(v, 1, () => { row(-560, 60, 252, 74, now, 9); person('tenant1', 88, 246, { face: 1, breath: br(now), h1: [18, -92 + Math.sin(now * 2.4) * 4] }); person('tenant2', 124, 250, { face: 1, breath: br(now, 2), h1: [14, -50], h2: [10, -46] }); const st = p.go < 0.985, x = 210 + p.go * 90; S.donkey(x, 252, 1.15, now, { go: st ? 1 : 0, load: 0 }); person('owner', x - 2, 236, { face: 1, sit: 1, seat: 18, breath: br(now, 1), h1: [30, -30], h2: [24, -28] }); });
    },
    home: homeWalk('day'), homeB: homeWalk('dusk'),
    homeN: ({ now, p }) => { const v = cam(p, now); farm('night', v, now); lens(v, 1, () => { home('night', now, 1); for (let n = 0; n < 3; n++) basketE(32 - n * 40, 244, 0.9, 'dusk'); box(136, 226, 46, 8, '#8a6040', 2); for (const u of [140, 172]) box(u, 232, 5, 12, '#6b4a32'); person('owner', 158, 246, { face: -1, sit: 1, seat: 18, nod: 0.26 + 0.03 * Math.sin(now * 0.8), breath: br(now), h1: [20, -52], h2: [16, -26], rim: 0.4, rimC: '255,190,110' }); S.oil(196, 244, 0.95, now, 1); }); },
    homeD: ({ now, p }) => { const v = cam(p, now); farm('dawn', v, now); lens(v, 1, () => { home('dawn', now, 0.35); person('owner', 184, 243, { face: 1, breath: br(now), h1: [lerp(34, 20, p.go), lerp(-72, -94, p.go) + Math.sin(now * 2) * 2 * p.go] }); X.go('heir', 226, 318, p.go, 246, now, { h1: [16, -46] }); }); },
    gate: ({ now, p }) => {
      const v = cam(p, now); farm('day', v, now); lens(v, 0.72, () => row(-420, 760, 216, 40, now, 30));
      lens(v, 1, () => {
        wallRow(-600, 246, 240, 56, 'day'); wallRow(330, 1300, 240, 56, 'day'); for (const x of [240, 326]) { box(x, 150, 12, 92, '#8f7354', 1); box(x - 3, 144, 18, 8, '#b89c78', 1); } box(240, 132, 98, 9, '#7a5638', 2);
        X.go('heir', 470, 290, p.go, 244, now, { h1: [14, -50] });
        const t = Math.sin(now * 2.4) * 2; person('tenant1', 58, 252, { face: 1, lean: 0.14, nod: 0.1, breath: br(now), h1: [18, -62 + t] }); person('tenant2', 134, 254, { face: -1, lean: 0.14, nod: 0.1, breath: br(now, 1), h1: [18, -58 - t] }); person('tenant3', 98, 258, { face: 1, lean: 0.08, nod: 0.08, breath: br(now, 2), h1: [38, -66 + t] });
        limb([[-20, 290], [-20, 128]], '#7a5638', 6); limb([[178, 290], [178, 128]], '#7a5638', 6); limb([[-60, 132], [186, 132]], '#8f6a48', 5); leaves(-70, 112, 262, 26, 34, now, 10); for (const [x, y] of [[-34, 146], [20, 144], [160, 146], [186, 142]]) grapes(x, y, 1.05); leaves(-70, 250, 60, 40, 9, now, 70); leaves(162, 262, 50, 40, 8, now, 85);
      });
    },
    out: ({ now, p }) => {
      const v = cam(p, now); farm('dusk', v, now); lens(v, 1, () => { wallRow(-900, 60, 240, 70, 'dusk'); wallRow(160, 236, 240, 70, 'dusk'); leaves(-300, 150, 530, 26, 60, now, 20, 'dusk'); box(60, 134, 12, 108, tone('#6b4a36', 'dusk'), 1); box(150, 134, 12, 108, tone('#6b4a36', 'dusk'), 1); box(72, 146, 78, 94, tone('#7a5638', 'dusk')); for (const x of [90, 110, 130]) limb([[x, 148], [x, 239]], tone('#543a2a', 'dusk'), 2); limb([[74, 192], [148, 192]], tone('#543a2a', 'dusk'), 5);
        X.cloak(286, 256, 1.1, '#e0a83f', '#b9862a'); limb([[236, 268], [342, 262]], '#6b4530', 4); for (let n = 0; n < 9; n++) { const u = (((now * 0.09 + n / 9) % 1) + 1) % 1; oval(120 + u * 330, 236 + Math.sin(u * 7 + n) * 14, 4.5, 2.6, tone(n % 2 ? '#8f9a4c' : '#a8743c', 'dusk'), u * 9 + n); } });
    },
    stone: ({ now, p }) => {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 14, 15], hills: ['#a89a8c', '#96826e'], y: 184 });
      const u = p.set, blk = (x, y, w, h, c = '#e2cca4', d = '#c4a87e') => { box(x, y - h, w, h, c, 2); box(x, y - 5, w, 5, d); limb([[x + 3, y - h + 2], [x + w - 3, y - h + 2]], '#f3e4c4', 1.6); };
      lens(v, 1, () => {
        flat(232, '#c9ae80'); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { if (n === 0 && r === 0) continue; blk(236 + n * 62 - (r % 2) * 18 * (n ? 1 : 0), 244 - r * 38, 59, 36); }
        limb([[214, 244], [214, 74]], '#7a5638', 5); limb([[206, 84], [420, 84]], '#7a5638', 4); for (const x of [320, 420]) limb([[x, 130], [x, 74]], '#7a5638', 4);
        const x = lerp(20, 236, ramp(u, 0.1, 0.95)), st = u > 0.1 && u < 0.94 ? now * 4 : null; if (u < 0.12) for (let n = 0; n < 10; n++) limb([[12 + n * 8, 250], [14 + n * 8, 238 - (n % 3) * 3]], '#8f9450', 2);
        put(x, 244, 1, () => { box(0, -36, 59, 36, '#d3b27c', 3); poly([[0, -36], [16, -36], [0, -20]], '#bd9862'); box(0, -5, 59, 5, '#a98552'); limb([[20, -24], [30, -18], [28, -10]], '#a98552', 1.6); });
        if (u > 0.9) glow(266, 224, 80, 0.55, '255,226,150'); person('bearer1', x - 26, 250, { face: 1, step: st, lean: 0.36, h1: [30, -30], h2: [28, -22], breath: br(now) }); person('farmer', -24, 246, { face: 1, breath: br(now, 1), h1: [15, -52] });
      });
    },
    smash: ({ s, now, p }) => {
      const v = cam(p, now); wash(['#8fb7bd', '#d9d2ae', '#d8bd8a']); const d = cl(p.d * 1.15), y = 60 + 122 * Math.min(1, (d / 0.6) ** 2), hit = cl((d - 0.6) / 0.4);
      lens(v, 1, () => { flat(236, '#c9ae80'); box(130, 186, 140, 60, '#d3b27c', 4); box(130, 236, 140, 10, '#a98552', 2); poly([[130, 190], [156, 186], [130, 210]], '#bd9862'); limb([[136, 188], [264, 188]], '#efdcb0', 2.4); if (hit <= 0) S.jar(200, y + 2, 1.5, '#b8683c'); else { for (let n = 0; n < 13; n++) { const a = -2.9 + n * 0.22, r = 74 * hit * (0.5 + RN[n] * 0.8), x = 200 + Math.cos(a) * r * 1.25, gy = Math.abs(x - 200) < 68 ? 184 : 246, yy = Math.min(gy, 170 + Math.sin(a) * r * 0.9 + hit * hit * 130); put(x, yy, 1, () => poly([[-8, 0], [-4, -9], [6, -8], [10, 0]], n % 2 ? '#b8683c' : '#8f4a2a'), n + hit * 3 * (yy < gy ? 1 : 0.4)); } fade(1 - hit, () => glow(200, 180, 60, 0.8, '255,236,190')); } });
    },
    room, roomB: room,
    walk: ({ now, p }) => { const v = cam(p, now); A.portico(v, now, { time: 'day' }); const st = p.go < 0.985 ? now * 6 : null, d = lerp(110, 0, p.go); lens(v, 1, () => { person('spy3', 304 + d, 246, { face: -1, step: st, breath: br(now, 2) }); person('spy2', 262 + d, 250, { face: -1, step: st === null ? null : st + 1, breath: br(now, 3) }); youth(196 + d, 248, now, { robe: 1, step: st === null ? null : st + 2, hem: 1 }); }); },
    tower: ({ now, p }) => {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 14, 15], hills: ['#a89a8c', '#96826e'], y: 180 }); lens(v, 0.5, () => A.holy(20, 196, 0.9, 'day'));
      lens(v, 1, () => { box(-1600, 176, 3600, 200, '#cdb288'); for (let r = 0; r < 4; r++) for (let n = -20; n < 30; n++) limb([[n * 58 + (r % 2) * 29, 178 + r * 16], [n * 58 + (r % 2) * 29, 192 + r * 16]], 'rgba(90,60,40,.18)', 1.6); box(-1600, 170, 3600, 8, '#e6d3aa');
        box(150, 96, 170, 160, '#a8957c'); box(278, 96, 42, 160, '#8d7b66'); for (let r = 0; r < 7; r++) for (let n = 0; n < 6; n++) box(154 + n * 28 + (r % 2) * 8, 102 + r * 21, 21, 3, 'rgba(60,44,40,.2)'); for (const x of [186, 236]) box(x, 130, 9, 26, '#3a2e34', 2);
        [[178, 1], [222, 1], [266, -1], [300, -1]].forEach(([x, f], n) => { limb([[x + 13 * f, 98], [x + 13 * f, 6]], '#8a5a34', 2.4); poly([[x + 13 * f - 3, 8], [x + 13 * f, -5], [x + 13 * f + 3, 8]], '#d7dee4'); person('gsoldier', x, 100, { k: 0.82, face: f, breath: br(now, n), h1: [16, -58] }); });
        box(142, 88, 186, 14, '#bfab8e', 1); for (let n = 0; n < 7; n++) box(144 + n * 28, 78, 16, 12, '#bfab8e', 1); S.banner(150, 80, 66, '#b8433a', now, 1);
        flat(238, '#dfcca4'); A.crowd(-200, 620, 248, 26, now, { k: 1.25, seed: 33, spread: 22 }); });
    },
    coin: bigCoin(1), coinB: bigCoin(2), seven, sevenB: seven,
    bush: ({ now, p }) => {
      const v = cam(p, now); X.desert(v, now, { time: 'night' }); lens(v, 1, () => { g.save(); g.translate(266, 246); g.scale(1, 0.18); glow(0, 0, 190, 0.7, '255,196,110'); g.restore(); glow(266, 196, 150, 0.35, '255,220,140'); for (const [x, w, h] of [[236, 40, 92], [268, 54, 138], [298, 40, 98]]) blaze(x, 244, w, h, now + x, 0.95); limb([[266, 250], [262, 210], [244, 188]], '#5d4a34', 5); limb([[264, 226], [284, 192]], '#5d4a34', 4); for (let n = 0; n < 15; n++) oval(236 + RN[n] * 62, 172 + RN[n + 30] * 50, 5.4, 3.6, n % 2 ? '#7f9a4c' : '#5f7f3f', RN[n] * 3); for (const [x, y] of [[238, 248], [292, 250], [268, 252]]) oval(x, y, 10, 4, '#8a7a5a');
        person('moses', 134, 248, { face: 1, breath: br(now), lean: -0.06, h1: [20, -92], h2: [12, -50], rim: 0.6, rimC: '255,190,110' }); for (const [x, f] of [[46, 1], [84, 1], [16, -1]]) S.sheep(x, 250, 0.95, now, '#e6d2bc', f, 1); });
    },
    fathers, fathersB: fathers,
    david: ({ now, p }) => {
      const v = cam(p, now); wash(['#3a2c48', '#5c4256', '#7f5c58']); lens(v, 0.86, () => { box(92, 30, 96, 110, '#2c2036', 3); box(100, 38, 80, 102, '#1a2350'); for (let n = 0; n < 14; n++) oval(104 + RN[n] * 72, 44 + RN[n + 20] * 70, 1.1, 1.1, '#f1ecd8'); g.save(); g.beginPath(); g.rect(100, 38, 80, 102); g.clip(); S.ridge(136, 16, '#262d58', 0.03, 1); g.restore(); limb([[88, 142], [192, 142]], '#a8785a', 6); for (const f of [0, 1]) poly([[f ? 196 : 84, 24], [f ? 172 : 108, 24], [f ? 186 : 94, 138], [f ? 200 : 80, 138]], '#8f3f55'); });
      lens(v, 1, () => { flat(236, '#5d3f3c'); poly([[60, 244], [340, 244], [370, 268], [30, 268]], '#7a3f4a'); X.lampstand(296, 246, 84, now, 1); box(150, 218, 42, 26, '#8a5f3c', 3); person('davidking', 172, 246, { face: 1, sit: 1, seat: 28, nod: 0.26, breath: br(now), h1: [37 + Math.sin(now * 3) * 2, -45], h2: [22, -42], rim: 0.35, rimC: '255,190,110' }); box(192, 208, 62, 6, '#a5764a', 2); for (const x of [196, 244]) box(x, 213, 5, 32, '#6b4a32'); A.scroll(222, 200, 0.95, 1); limb([[210 + Math.sin(now * 3) * 2, 200], [220 + Math.sin(now * 3) * 2, 184]], '#f1ead8', 2);
        put(104, 246, 1, () => { g.beginPath(); g.moveTo(-14, -6); g.quadraticCurveTo(-34, -40, -20, -70); g.moveTo(14, -6); g.quadraticCurveTo(34, -40, 20, -70); g.strokeStyle = '#c99a4c'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); limb([[-24, -66], [24, -66]], '#a5763f', 4); for (let n = -2; n < 3; n++) limb([[n * 6, -64], [n * 4, -8]], '#f3e6c0', 1.1); box(-18, -12, 36, 12, '#a5763f', 4); }); });
    },
    market: ({ now, p }) => {
      const v = cam(p, now); A.city(v, now, { time: 'day', temple: 0, stalls: 1, folk: 1 }); const st = p.go < 0.985 ? now * 4.4 : null, x = lerp(110, 206, p.go);
      lens(v, 1, () => { [['farmer', 292, 244, -1], ['woman', 334, 248, -1], ['bearer2', 62, 246, 1]].forEach(([w, a, y, f], n) => person(w, a, y, { face: f, lean: 0.5 + 0.05 * Math.sin(now + n), nod: 0.3, breath: br(now, n), h1: [22, -40], h2: [16, -38] })); longRobe('scribe', x - 62, 246, now, { step: st === null ? null : st + 1, nod: -0.1, breath: br(now, 2), h1: [14, -54] }); longRobe('pharisee', x, 250, now, { step: st, nod: -0.16, breath: br(now), h1: [28, -76], h2: [12, -50] }); });
    },
    seats: ({ now, p }) => { const v = cam(p, now); X.synagogue(v, now, { time: 'day', seated: 5, lit: 0.4 }); lens(v, 1, () => { box(180, 226, 92, 18, '#a5764a', 2); box(172, 240, 108, 8, '#8a5f3c', 2); box(186, 156, 9, 72, '#8a5f3c', 2); box(262, 156, 9, 72, '#8a5f3c', 2); box(184, 150, 88, 12, '#c99a4c', 3); box(196, 164, 66, 60, '#8f3f55'); longRobe('pharisee', 226, 244, now, { sit: 1, seat: 24, face: 1, nod: -0.14, breath: br(now), h1: [22, -40] }); youth(96, 250, now, { face: 1, books: 1, nod: 0 }); }); },
    house: ({ now, p }) => {
      const v = cam(p, now); A.street(v, now, { time: 'dusk', lit: 0, open: 1 }); const st = p.go < 0.985 ? now * 5 : null, x = lerp(290, 60, p.go);
      lens(v, 1, () => { person('widowp', 346, 216, { face: -1, k: 0.98, nod: 0.24, breath: br(now, 1), h1: [12, -52], h2: [9, -47] }); person('servant', x - 36, 250, { face: -1, step: st, breath: br(now, 2), h1: [-14, -44], h2: [-18, -44] }); person('hired2', x + 44, 250, { face: -1, step: st === null ? null : st + 2, h1: [18, -42], h2: [14, -42] }); chest(x + 4, 222, 1.05); longRobe('pharisee', 214, 252, now, { face: 1, nod: -0.34, breath: br(now), h1: [26, -98 + Math.sin(now) * 2], h2: [16, -100 - Math.sin(now) * 2] }); });
    },
    door: ({ now, p }) => {
      const v = cam(p, now), c = (a) => tone(a, 'dusk'); wash([c('#8a6f68'), c('#b08f7a'), c('#c9a88a')]);
      lens(v, 1, () => { for (let r = 0; r < 12; r++) { limb([[-1600, -60 + r * 26], [1900, -60 + r * 26]], 'rgba(50,30,44,.16)', 1.4); for (let n = -24; n < 30; n++) limb([[n * 62 + (r % 2) * 31, -60 + r * 26], [n * 62 + (r % 2) * 31, -34 + r * 26]], 'rgba(50,30,44,.12)', 1.4); } A.paving(236, '#b99b7c', 'dusk'); for (const x of [-90, 420]) A.pillar(x, 240, 250, 30, '#e8dabb', 'dusk');
        glow(290, 150, 150, 0.35, '255,190,100'); box(232, 76, 116, 164, '#5a4038', 3); box(242, 86, 96, 154, '#ffca78'); box(245, 89, 90, 147, '#6b4632'); for (const x of [262, 290, 318]) limb([[x, 92], [x, 234]], '#4f3326', 2.4); for (const y of [116, 200]) box(245, y, 90, 7, '#3d2a24'); oval(256, 164, 5, 5, '#e5b04c'); g.save(); g.translate(290, 242); g.scale(1, 0.16); glow(0, 0, 120, 0.8, '255,196,110'); g.restore();
        const o = p.off > 0.5; if (o) { youth(168, 248, now, { face: 1, robe: 0, nod: 0.3, h1: [20, -58], h2: [16, -40] }); poly([[172, 206], [192, 202], [196, 210], [193, 250], [176, 252]], '#34558f'); poly([[172, 206], [180, 204], [184, 252], [176, 252]], '#26406f'); limb([[176, 252], [193, 250]], '#f4cf7d', 2.2); coinAt(191, 186, 3.8); } else youth(168, 248, now, { face: 1, robe: 1, nod: 0.12, hem: 1 }); });
    },
    boxes: ({ now, p }) => {
      const v = cam(p, now); X.court(v, now, { time: 'day', crowd: 10 }); const st = p.go < 0.985 ? now * 4 : null, d = lerp(40, 0, p.go);
      lens(v, 1, () => { for (let n = 0; n < 4; n++) offering(-24 + n * 58, 238, 0.98); [['rich', 188, 246], ['sad1', 230, 250], ['josephn', 268, 246], ['spy3', 306, 250]].forEach(([w, x, y], n) => { if (w === 'josephn') w = 'magus3'; person(w, x + d, y, { face: -1, step: st === null ? null : st + n, breath: br(now, n), h1: n ? [15, -50] : [24, -66], nod: 0.04 }); if (n === 0) { oval(x + d - 25, y - 70, 8, 7, '#8f3f55'); X.coins(x + d - 27, 180 + ((now * 60) % 16), 4, 0.8, 14, 3); } }); person('widowp', 376 + d * 1.6, 251, { face: -1, k: 0.94, step: st, nod: 0.2, breath: br(now, 3), h1: [12, -50], h2: [9, -46] }); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
