// 《民数记》第 32 章，「讲成故事」的写法：迦得支派一个放牛的人看上了河东的草地，不想过河；摩西想起四十年前那一夜。最后他垒好墙，把孩子留在里面，自己拿起长矛走在最前头。
// 放牛的人没有名字，是加进来的旁观者。上帝只有从上面落下来的光。小帐篷与人群用 sinai-stage.js。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { sinaiStage } from './sinai-stage.js';
import { RN, chain } from './people.js';

const dress = (who, cloth, shade, sash, more = {}) => ({ ...FOLK[who], cloth, top: cloth, shade, sash, ...more });
const MORE = {
  herder: dress('man', '#5f8a9a', '#456b79', '#e0b060', { gown: 0, hair: '#3a231c', beard: '#3a231c', skin: '#a86f48' }), wife: dress('woman', '#c9704a', '#a35434', '#f0d9a0', { wrap: '#f0c9a0', band: '#c9704a' }), kid: dress('child', '#e0b060', '#bd8d3d', '#5f8a9a'),
  gad: dress('brother', '#8a6a3a', '#6b5029', '#e0c890', { gown: 0 }), reu: dress('reuben', '#6f7f3f', '#55632c', '#d8c79a'), reu2: dress('man2', '#8a5a6a', '#6b4350', '#e0c890', { wrap: '#e6d8c4', band: '#6b4350' }),
  calebm: { ...FOLK.caleb, hair: '#2a1c1a', beard: '#2a1c1a' },
};
const TALK = { cx: 200, cy: 150, z: 1, ask: 0, hot: 0, back: 0, near: 0, vow: 0, slow: 0 };
const START = {
  herd: { cx: 200, cy: 150, z: 1 }, dry: { cx: 200, cy: 150, z: 1 }, grass: { cx: 200, cy: 150, z: 0.95 }, bank: { cx: 200, cy: 140, z: 1 },
  talk: TALK, bankside: { cx: 200, cy: 150, z: 0.95, hot: 0.2 }, bankdusk: { cx: 200, cy: 150, z: 1.1, hot: 0 }, knoll: { cx: 200, cy: 140, z: 0.9, hot: 0.4, near: 0 }, vow: { cx: 200, cy: 150, z: 1.1, up: 0 }, talk4: { ...TALK, near: 1 }, grapes: { cx: 200, cy: 150, z: 1 }, cry: { cx: 200, cy: 150, z: 1, light: 0 }, oath: { cx: 200, cy: 150, z: 1, light: 0 }, two: { cx: 200, cy: 150, z: 1, light: 0.4 },
  road: { cx: 200, cy: 150, z: 1 }, grave: { cx: 200, cy: 150, z: 1.1 }, lost: { cx: 200, cy: 140, z: 1.3 }, plan: { cx: 200, cy: 150, z: 1 }, front: { cx: 200, cy: 150, z: 1 }, homes: { cx: 200, cy: 150, z: 1 }, calm: { cx: 200, cy: 150, z: 1 }, chill: { cx: 200, cy: 150, z: 1.2 },
  gone: { cx: 200, cy: 150, z: 1 }, wit: { cx: 200, cy: 150, z: 1, nod: 0 }, give: { cx: 200, cy: 150, z: 1 }, build: { cx: 200, cy: 150, z: 1 }, north: { cx: 200, cy: 150, z: 1 }, last: { cx: 200, cy: 150, z: 1 }, inside: { cx: 200, cy: 150, z: 1, take: 0 }, bye: { cx: 200, cy: 150, z: 1 }, go: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['迦得支派有个放牛的人', 'herd', 7, { cx: 180, cy: 166, z: 1.35 }],
  ['牲畜太多了。迦得和流便', 'herd', 7, { cx: 236, cy: 150, z: 0.85 }],
  ['走了四十年旷野，它们嚼的', 'dry', 7, { cx: 200, cy: 174, z: 1.35 }],
  ['现在眼前是雅谢和基列', 'grass', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['只看得见一个头顶', 'grass', 7, { cx: 176, cy: 186, z: 1.75 }],
  ['他想，还过什么河呢', 'bank', 7, { cx: 206, cy: 150, z: 1.25 }],
  ['两个支派的人去见摩西', 'talk', 7, { cx: 200, cy: 156, z: 1.08 }],
  ['不要让我们过约旦河', 'talk', 6, { cx: 134, cy: 166, z: 1.8, ask: 1 }],
  ['难道你们的兄弟去打仗', 'talk', 6, { cx: 262, cy: 164, z: 1.8, ask: 0, hot: 1 }],
  ['放牛的人往后退了一步', 'talk', 6, { cx: 160, cy: 168, z: 1.45, back: 1 }],
  ['那一年，他派十二个人', 'grapes', 8, { cx: 200, cy: 168, z: 1.3 }],
  ['那几句话从一顶帐篷传到', 'cry', 8, { cx: 200, cy: 166, z: 1.15 }],
  ['你们为什么要让以色列人泄气', 'bankside', 6, { cx: 206, cy: 160, z: 1.15, hot: 1 }],
  ['那时候，上帝起了誓', 'oath', 8, { cx: 200, cy: 142, z: 1, light: 1 }],
  ['只有迦勒和约书亚两个人除外', 'two', 7, { cx: 200, cy: 166, z: 1.6, light: 0.7 }],
  ['约书亚现在就站在摩西身后', 'bankside', 6, { cx: 78, cy: 146, z: 1.9, hot: 0.15 }],
  ['让他们在旷野里流浪', 'road', 8, { cx: 200, cy: 160, z: 1.15 }],
  ['放牛的人知道其中一堆', 'grave', 7, { cx: 200, cy: 186, z: 1.8 }],
  ['你们如今起来接替你们的父辈', 'knoll', 6, { cx: 196, cy: 138, z: 1.05, hot: 1 }],
  ['要是现在转身，上帝', 'lost', 8, { cx: 200, cy: 150, z: 0.9 }],
  ['他们没有走开。过了一会儿', 'knoll', 7, { cx: 214, cy: 146, z: 1.4, hot: 0, near: 1 }],
  ['「我们要在这里为我们的牲畜', 'plan', 7, { cx: 190, cy: 160, z: 1.1 }],
  ['摩西还在等', 'talk4', 5, { cx: 258, cy: 158, z: 2.3 }],
  ['「我们自己要备好武器', 'vow', 6, { cx: 200, cy: 160, z: 1.5, up: 1 }],
  ['拿武器的人要过河，还要', 'front', 8, { cx: 216, cy: 160, z: 1.15 }],
  ['「以色列人各自得到自己的产业', 'homes', 8, { cx: 200, cy: 160, z: 1.15 }],
  ['摩西看着他们，一个一个', 'talk4', 7, { cx: 206, cy: 160, z: 1.4, vow: 0 }],
  ['然后才可以回来', 'calm', 7, { cx: 200, cy: 164, z: 1.15 }],
  ['放牛的人觉得背上一凉', 'chill', 6, { cx: 186, cy: 168, z: 2.1 }],
  ['为自己的羊垒圈吧', 'bankdusk', 6, { cx: 120, cy: 156, z: 1.7, hot: 0.55 }],
  ['可是等他们过河的那一天', 'gone', 8, { cx: 200, cy: 156, z: 1.15 }],
  ['他把以利亚撒、约书亚和各支派', 'wit', 7, { cx: 200, cy: 156, z: 1.08 }],
  ['约书亚点了点头', 'wit', 6, { cx: 262, cy: 160, z: 2.2, nod: 1 }],
  ['两个支派的人也当着众人', 'wit', 6, { cx: 84, cy: 164, z: 1.7, nod: 0 }],
  ['摩西就把河东的地给了他们', 'give', 8, { cx: 200, cy: 150, z: 1.05 }],
  ['石头一块一块垒起来', 'build', 8, { cx: 200, cy: 166, z: 1.25 }],
  ['有些城换了新名字', 'north', 7, { cx: 206, cy: 150, z: 1.1 }],
  ['放牛的人放好最后一块石头', 'last', 7, { cx: 172, cy: 176, z: 1.4 }],
  ['他从墙上取下长矛', 'inside', 7, { cx: 206, cy: 154, z: 1.7, take: 1 }],
  ['儿子问他什么时候回来', 'bye', 7, { cx: 190, cy: 180, z: 1.8 }],
  ['太阳往河那边落下去', 'go', 7, { cx: 200, cy: 148, z: 1.3 }],
  ['他朝那边走去，走在最前头', 'go', 9, { cx: 206, cy: 142, z: 0.9 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), Z = sinaiStage(S), { poly, limb, box, oval, glow, put, lens, person, cam, flat, sky, above, staff, tent, sheep } = S;
  const br = (now, o = 0) => Math.sin(now * 1.3 + o) * 0.5;
  const man = (w, x, y, now, o = {}) => { oval(x, y + 2, 18 * (o.k ?? 1), 3.4, 'rgba(50,40,30,.22)'); person(w, x, y, { breath: br(now, x), ...o }); };
  const spear = (x, y, h = 104) => { limb([[x, y], [x, y - h]], '#7a4f30', 3); poly([[x - 4, y - h], [x, y - h - 16], [x + 4, y - h]], '#d6d9dc'); };
  /** 牛，头朝右；graze 低头吃草；thin 瘦 */
  const cow = (x, y, k, now, { c = '#a8623c', d = '#83482b', face = 1, graze = 0, go = 0, thin = 0 } = {}) => put(x, y, k, () => {
    [[-24, d], [18, d], [-18, c], [24, c]].forEach(([u, q], i) => { const w = go ? Math.sin(now * 4 + i * 1.6) * 5 : 0; limb([[u, -26], [u + w * 0.4, -13], [u + w, -1]], q, 6); });
    oval(0, -36, 33, thin ? 12 : 16, c); poly([[-32, -40], [-30, -49], [22, -50], [32, -40]], c); if (thin) for (const u of [-10, -3, 4]) limb([[u, -43], [u - 2, -30]], d, 1.8); else oval(-8, -38, 11, 7, 'rgba(250,236,210,.75)');
    limb([[-32, -44], [-39, -30], [-37 + Math.sin(now * 2 + x) * 3, -16]], d, 2.6); const hy = lerp(-50, -14, graze) + Math.sin(now * 1.7 + x) * 1.2, hx = lerp(46, 42, graze); limb([[26, -42], [hx - 6, hy]], c, 13); oval(hx + 2, hy + 2, 11, 7.4, c, 0.35 + graze * 0.4); oval(hx + 9, hy + 5, 5, 4.6, '#d9b094', 0.4); limb([[hx - 4, hy - 5], [hx - 7, hy - 14]], '#efe2c8', 2.8); limb([[hx + 1, hy - 5], [hx + 4, hy - 15]], '#efe2c8', 2.8); limb([[hx - 6, hy - 2], [hx - 14, hy]], d, 4);
  }, 0, face);
  const COATS = [{}, { c: '#d9c3a0', d: '#b39c78' }, { c: '#5a4038', d: '#432e28' }, { c: '#b8754a', d: '#935634' }];
  /** 草：x0 到 x1 一排，风从左往右 */
  const grass = (x0, x1, y, h, now, c = ['#7fa04a', '#93b358', '#6b8c40']) => { for (let x = x0; x < x1; x += 7) { const i = ((Math.round(x / 7) % 300) + 300) % 300, w = 5 + Math.sin(now * 1.8 - x * 0.03) * 6, k = 0.7 + RN[i] * 0.5; limb([[x, y + RN[i + 40] * 5], [x + w * 0.4, y - h * k * 0.55], [x + w, y - h * k]], c[i % 3], 2.6); } };
  const green = (v, now, kind = 'day', y = 214) => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [300, 100, 20] : [80, 26, 16], hills: d ? ['#8f7a78', '#7a7a50'] : ['#a3b58e', '#87a35e'], y: 190 }); lens(v, 0.7, () => S.ridge(206, 16, d ? '#7f8a4a' : '#93b058', 0.012, 2)); lens(v, 1, () => flat(y, d ? '#8a9450' : '#a3b862')); };
  /** 往西看：约旦河横在那里 */
  const west = (v, now, kind = 'day', near = '#a3b862') => { const d = kind === 'dusk'; sky(kind, v, now, { sun: d ? [236, 122, 22] : [84, 24, 15], hills: d ? ['#7f6a80', '#6a5a74'] : ['#b5b09a', '#a09c7c'], y: 176 }); lens(v, 0.5, () => { flat(182, d ? '#8a6a62' : '#bdb47c'); poly([[-1500, 193], [40, 190], [200, 195], [360, 190], [1900, 194], [1900, 210], [360, 207], [200, 211], [40, 206], [-1500, 209]], d ? '#e0a67c' : '#6fa6b8'); for (let q = 0; q < 22; q++) box(-420 + ((q * 61 + now * 5) % 1300), 197 + (q % 3) * 3, 16, 1.4, 'rgba(255,250,230,.45)', 1); flat(210, d ? '#7f7a4a' : '#98ab5a'); }); lens(v, 1, () => flat(224, near)); };
  const wild = (v, now, kind = 'noon') => { const n = kind === 'night', d = kind === 'dusk'; sky(kind, v, now, { sun: n ? [320, 18, 13] : d ? [90, 106, 19] : [80, 8, 16], hills: n ? ['#2c3160', '#232650'] : d ? ['#8f6a78', '#7a5668'] : ['#cbab88', '#ba9670'] }); lens(v, 1, () => flat(214, n ? '#343559' : d ? '#ad7a5c' : '#d8b27c')); };
  const heap = (x, y, k) => put(x, y, k, () => { for (const [u, w, r] of [[-18, 0, 11], [0, 1, 13], [18, 0, 10], [-9, -10, 10], [10, -10, 10], [0, -18, 9]]) { oval(u, w - 4, r, r * 0.72, '#8c7468'); oval(u - 2, w - 6, r * 0.66, r * 0.4, '#a58c7c'); } });
  /** 石墙：x0–x1，n 层，done 0–1 从下往上 */
  const wall = (x0, x1, y, rows, done, now, c = ['#b9a58c', '#a89278', '#c7b59c']) => { const cols = Math.ceil((x1 - x0) / 22), N = cols * rows * cl(done); for (let i = 0; i < N; i++) { const r = Math.floor(i / cols), q = i % cols; box(x0 + q * 22 + (r % 2) * 7, y - (r + 1) * 13, 20.5, 12, c[(q * 2 + r * 3) % 3], 3.4); } };
  const camp = (now, o = {}) => Z.camp(now, { x0: -900, x1: 1300, y: 240, rows: 2, k: 0.85, people: 0.4, ...o });
  const talk = ({ s, now, p, B }) => {
    const v = cam(p, now); green(v, now, B.set === 'talk4' ? 'dusk' : 'day'); lens(v, 1, () => {
      camp(now, { x0: 330, y: 234 }); tent(392, 246, 1.25, 0); COATS.forEach((c, n) => cow(-60 + n * 34 - (n % 2) * 20, 226 + (n % 2) * 6, 0.5, now, { ...c, graze: n % 2 }));
      const sh = B.at.startsWith('摩西看着'), look = sh ? Math.sin(cl(s / 5) * 3) * 0.1 : 0, h = p.hot; man('elder', 356, 244, now, { face: -1 }); man('joshua', 324, 248, now, { k: 1.05, face: -1, h1: [15, -56] }); man('eleazar', 292, 244, now, { face: -1 });
      man('mosesold', 256, 254, now, { face: -1, lean: 0.12 * h + 0.05 * p.slow, nod: look, h1: h > 0.02 ? [lerp(9, 34, h), lerp(-42, -76 - Math.sin(now * 5) * 3 * h, h)] : p.slow > 0.02 ? [lerp(9, 29, p.slow), lerp(-42, -60, p.slow)] : null, h2: [-16, -58] }); staff(272, 256, 94, 1);
      const b = p.back * 20, a = p.near * 30, X = a - b, m = Math.abs(p.near - B.p.near) > 0.02 || Math.abs(p.back - B.p.back) > 0.02, st = (n) => (m ? now * 4.6 + n : null);
      man('reu2', 38 + X * 0.8, 246, now, { step: st(2), nod: 0.24 * p.back }); man('reu', 74 + X, 250, now, { step: st(1), nod: 0.28 * p.back, h1: p.vow > 0.02 ? [11, -62] : null }); man('gad', 108 + X, 246, now, { step: st(3), nod: 0.24 * p.back, h1: p.ask > 0.02 ? [lerp(8, 32, p.ask), lerp(-42, -62, p.ask)] : p.vow > 0.02 ? [12, -60] : null, h2: p.ask > 0.02 ? [lerp(5, 28, p.ask), lerp(-42, -54, p.ask)] : null });
      const hx = 146 + X * 1.1; man('herder', hx, 256, now, { step: st(0), lean: -0.06 * p.back, nod: 0.3 * p.back, h1: p.vow > 0.02 ? [lerp(8, 12, p.vow), lerp(-42, -64, p.vow)] : p.ask > 0.02 ? [15, -52] : null });
    });
  };
  /** 换到河这一边看：摩西那几个人在近处，背后是约旦河，两个支派的人远远站着 */
  const bankside = ({ now, p, B }) => {
    const v = cam(p, now), d = B.set === 'bankdusk', h = p.hot; west(v, now, d ? 'dusk' : 'day', d ? '#7f8448' : undefined); lens(v, 1, () => {
      [['reu2', 372, 0], ['reu', 346, 1], ['gad', 318, 0], ['herder', 288, 1]].forEach(([w, x, q], n) => man(w, x, 236 + q * 4, now, { k: 0.72, face: -1, nod: d ? 0.1 : 0.26 + 0.04 * n }));
      man('elder', -34, 262, now, { k: 1.16 }); man('eleazar', 8, 256, now, { k: 1.16 }); man('joshua', 62, 266, now, { k: 1.24, h1: [15, -56], nod: 0.06 });
      man('mosesold', 142, 272, now, { k: 1.24, lean: 0.1 * h, h1: [lerp(9, 35, h), lerp(-42, -72 - Math.sin(now * 4) * 2.4, h)], h2: [-14, -56] }); staff(122, 275, 116, 1); grass(-420, 820, 292, 18, now, d ? ['#6b7440', '#7f8848', '#5a6438'] : undefined);
    });
  };
  /** 从两个支派的人这一头往上看：摩西站在坡上，他们慢慢走上去 */
  const knoll = ({ now, p, B }) => {
    const v = cam(p, now), n = p.near, m = Math.abs(n - B.p.near) > 0.02, h = p.hot, up = (x) => 262 - cl((x - 150) / 130) * 42; green(v, now, 'day'); lens(v, 1, () => {
      camp(now, { x0: 420, y: 226 }); poly([[-1500, 700], [-1500, 262], [120, 264], [176, 252], [230, 230], [290, 218], [420, 216], [560, 226], [1900, 234], [1900, 700]], '#8fa850');
      man('elder', 388, 220, now, { k: 0.84, face: -1 }); man('joshua', 356, 222, now, { k: 0.88, face: -1 }); man('eleazar', 326, 220, now, { k: 0.84, face: -1 }); man('mosesold', 290, 222, now, { k: 0.86, face: -1, lean: 0.14 * h, h1: [lerp(9, 34, h), lerp(-42, -82 - Math.sin(now * 5) * 3, h)], h2: [-15, -58] }); staff(304, 224, 82, 1);
      [['reu2', -26, 1.12], ['reu', 22, 1.16], ['gad', 68, 1.12], ['herder', 116, 1.18]].forEach(([w, x, k], i) => { const X = x + n * 74; man(w, X, up(X) + (i % 2) * 4, now, { k: k - cl((X - 150) / 130) * 0.2, step: m ? now * 4.6 + i : null, nod: lerp(0.3, -0.08, n) }); }); grass(-420, 820, 286, 18, now);
    });
  };
  /** 四个人并排站着，手按在胸前；矛立在身后，牛在坡上 */
  const vow = ({ now, p }) => {
    const v = cam(p, now), u = p.up; green(v, now, 'dusk'); lens(v, 1, () => {
      COATS.forEach((c, i) => cow([20, 118, 262, 372][i], 220 + (i % 2) * 5, 0.5, now, { ...c, graze: i % 2, face: i % 2 ? 1 : -1 }));
      [['reu2', 104, 248], ['gad', 168, 252], ['reu', 296, 250], ['herder', 232, 258]].forEach(([w, x, y], i) => { spear(x - 16, y - 4, 108); man(w, x, y, now, { nod: -0.05 * u, h1: [lerp(8, 12, u), lerp(-42, -64, u)] }); }); grass(-420, 820, 276, 16, now, ['#6b7440', '#7f8848', '#5a6438']);
    });
  };
  const all = {
    talk,
    herd({ s, now, p }) { const v = cam(p, now); green(v, now, 'day'); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) cow(190 + n * 62 - r * 18 + RN[n + r * 9] * 26, 220 + r * 15, 0.42 + r * 0.17, now, { ...COATS[(n + r * 2) % 4], graze: (n + r) % 3 ? 1 : 0, face: (n * 3 + r) % 4 ? 1 : -1 }); for (let n = 0; n < 7; n++) sheep(60 - n * 44, 232 + (n % 3) * 9, 0.7, now, n % 3 ? '#f2ead9' : '#6a5346', 1, n % 2); const e = Math.abs(Math.sin(now * 2)); man('herder', 142, 260, now, { h1: [32, -70 - e * 8], nod: 0.04 }); staff(130, 262, 90, 1); }); },
    dry({ s, now, p }) { const v = cam(p, now); wild(v, now); lens(v, 1, () => { for (const [x, y, k] of [[60, 246, 0.9], [196, 256, 1.1], [330, 248, 1]]) put(x + 60, y, k, () => { for (let n = 0; n < 9; n++) { const t = -2.6 + n * 0.26; limb([[0, 0], [Math.cos(t) * 12, Math.sin(t) * 13], [Math.cos(t - 0.2) * 24, Math.sin(t - 0.1) * 24]], '#8f7a4a', 1.8); } }); cow(72, 252, 1, now, { ...COATS[0], thin: 1, graze: 0.8 }); cow(206, 262, 1.08, now, { ...COATS[1], thin: 1, graze: 0.85 }); cow(342, 248, 0.9, now, { ...COATS[2], thin: 1, graze: 0.2 }); S.dust(262, now, 0.2); }); },
    grass({ s, now, p, B }) { const v = cam(p, now); green(v, now, 'day', 210); lens(v, 1, () => { cow(330, 226, 0.6, now, { ...COATS[1], graze: 0.7 }); cow(40, 230, 0.7, now, { ...COATS[3], graze: 0.8 }); grass(-420, 820, 232, 20, now); cow(258, 252, 1.05, now, { ...COATS[0], graze: 0.75 }); if (B.at.startsWith('只看')) { person('herder', 116, 256, { lean: 0.26, nod: 0.24, h1: [31, -42], h2: [26, -38], breath: br(now) }); person('kid', 176, 256, { k: 0.44, face: -1, h1: [10, -100 + Math.sin(now * 5) * 4], breath: br(now) }); } grass(-420, 820, 262, 36, now); grass(-424, 820, 278, 34, now); grass(134, 200, 268, 44, now); grass(137, 197, 272, 40, now); }); },
    /** 他抱着孩子，看着河那边 */
    bank({ now, p }) { const v = cam(p, now); west(v, now, 'day'); lens(v, 1, () => { cow(330, 246, 0.95, now, { ...COATS[1], graze: 0.9 }); cow(60, 242, 0.8, now, { ...COATS[0], graze: 0.9 }); man('herder', 176, 258, now, { nod: -0.03 }); person('kid', 208, 260, { k: 0.44, face: 1, h1: [14, -62], breath: br(now) }); limb([[185, 219], [205, 226]], '#a86f48', 6); grass(-420, 820, 272, 18, now); }); },
    /** 十二个人回来：两个人用一根杠子抬着葡萄 */
    grapes({ s, now, p }) { const v = cam(p, now), x = 150 + s * 7; wild(v, now, 'dusk'); lens(v, 1, () => { Z.camp(now, { x0: 300, x1: 1300, y: 234, rows: 2, k: 0.8, people: 0.5 }); for (let n = 0; n < 4; n++) man(['man', 'brother2', 'servant', 'man2'][n], x - 90 - n * 32, 248 - (n % 2) * 5, now, { step: now * 4.6 + n * 1.7 }); man('brother', x - 34, 258, now, { step: now * 4.6, h1: [6, -82] }); man('calebm', x + 58, 258, now, { step: now * 4.6 + 0.6, h1: [2, -82] }); limb([[x - 48, 181], [x + 72, 181]], '#8a5a34', 4); limb([[x + 12, 181], [x + 12, 192]], '#5a7a3a', 3); const w = Math.sin(now * 4.6) * 1.6; for (let r = 0; r < 6; r++) for (let n = 0; n < 5 - Math.abs(r - 1.5) * 0.9; n++) oval(x + 12 + w * (r / 5) + (n - (4 - Math.abs(r - 1.5) * 0.9) / 2) * 9, 194 + r * 8, 5.4, 5.4, (n + r) % 2 ? '#6a3a72' : '#7f4a88'); for (const u of [-14, 12]) oval(x + 12 + u, 188, 11, 6, '#6f9a4a', u * 0.03); }); },
    cry({ now, p }) { const v = cam(p, now); wild(v, now, 'night'); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 232, rows: 3, k: 0.8, people: 0.2, lit: 0.8, c: '#4a4668', d: '#35325a' }); tent(60, 250, 1.1, 0.9, '#4a4066', '#352f55'); tent(306, 250, 1.1, 0.8, '#4a4066', '#352f55'); [['woman', 118, 260, 1], ['man', 154, 256, -1], ['elder', 206, 264, 1], ['woman2', 246, 258, -1], ['brother', 364, 262, -1]].forEach(([w, x, y, f], n) => person(w, x, y, { face: f, sit: 1, seat: 12, legs: 'cross', lean: 0.26 + Math.sin(now * 2 + n) * 0.05, nod: 0.36, h1: [24, -55], h2: [21, -51], breath: br(now, n) })); }); },
    oath({ now, p }) { const v = cam(p, now); wild(v, now, 'night'); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 246, rows: 4, k: 0.9, people: 0.2, lit: 0.3, c: '#4a4668', d: '#35325a' }); above(200, 244, p.light, now); }); },
    two({ now, p }) { const v = cam(p, now); wild(v, now, 'night'); lens(v, 1, () => { Z.camp(now, { x0: -900, x1: 1300, y: 234, rows: 2, k: 0.8, people: 0, lit: 0.2, c: '#4a4668', d: '#35325a' }); above(200, 252, p.light, now); man('calebm', 180, 256, now, { nod: -0.12 }); man('joshua', 222, 256, now, { face: -1, nod: -0.12, k: 1.02 }); }); },
    /** 一年一年走过去，路边一堆一堆的石头 */
    road({ s, now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { poly([[-1500, 262], [200, 244], [1900, 232], [1900, 248], [200, 268], [-1500, 292]], '#c4906c'); for (const [x, y, k] of [[-90, 236, 0.7], [20, 234, 0.7], [96, 238, 0.8], [240, 232, 0.6], [330, 230, 0.6], [410, 230, 0.55]]) heap(x, y, k); const x = 100 + s * 11; ['mosesold', 'woman', 'man2', 'brother2', 'woman2', 'servant'].forEach((w, n) => man(w, x + 100 - n * 38, 260 + (n % 2) * 4, now, { step: now * 4 + n * 1.4, lean: 0.1, nod: 0.1 })); S.donkey(x - 140, 262, 1, now, { load: 1, go: 1 }); S.dust(270, now, 0.14); }); },
    grave({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { heap(240, 252, 1.2); heap(400, 236, 0.6); oval(172, 256, 26, 4, 'rgba(50,40,30,.22)'); person('herder', 172, 256, { sit: 1, seat: 14, legs: 'cross', lean: 0.24, nod: 0.24, h1: [38, -26], breath: br(now) }); Z.camp(now, { x0: 460, x1: 1300, y: 230, rows: 1, k: 0.6, people: 0 }); }); },
    /** 一大片旷野，营地很小 */
    lost({ now, p }) { const v = cam(p, now); wild(v, now, 'dusk'); lens(v, 1, () => { S.ridge(226, 12, '#a06e54', 0.013, 2); Z.camp(now, { x0: 110, x1: 300, y: 224, rows: 2, k: 0.4, people: 0.4 }); S.ridge(262, 16, '#8f604c', 0.011, 5); S.ridge(300, 18, '#7a5044', 0.009, 1); S.dust(236, now, 0.2); }); },
    /** 他们说的羊圈和城 */
    plan({ s, now, p }) { const v = cam(p, now), u = ramp(s, 0.4, 4.6); green(v, now, 'day'); lens(v, 1, () => { [[250, 206, 0.6], [290, 202, 0.55], [326, 206, 0.6]].forEach(([x, y, k], n) => { if (u > 0.3 + n * 0.2) S.house(x, y, k); }); wall(222, 356, 224, 3, u * 1.1, now, ['#d8c39c', '#c7b088', '#e2d0ac']); for (let n = 0; n < 6; n++) sheep(66 + (n % 3) * 34, 236 + Math.floor(n / 3) * 14, 0.72, now, '#f2ead9', n % 2 ? 1 : -1, n % 2); wall(30, 180, 264, 2, u * 1.1, now); for (const [x, k, m] of [[232, 0.46, 0], [262, 0.52, 1], [296, 0.42, 2]]) person('kid', x, 256 + m * 2, { k, face: m % 2 ? -1 : 1, step: now * 7 + m * 2, h1: [14, -70] }); }); },
    /** 拿武器的人先下水 */
    front({ s, now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [330, 80, 18], hills: ['#a89a7e', '#94906a'] }); lens(v, 1, () => { flat(208, '#b7a670'); poly([[150, 214], [420, 210], [1900, 212], [1900, 700], [90, 700], [120, 260]], '#6fa6b8'); for (let q = 0; q < 26; q++) box(150 + ((q * 47 + now * 9) % 700), 220 + (q % 7) * 11, 18, 1.6, 'rgba(240,250,250,.5)', 1); poly([[360, 212], [420, 204], [1900, 196], [1900, 216], [420, 216]], '#a3b862'); const x = 206 + s * 5; ['herder', 'gad', 'reu', 'servant'].forEach((w, n) => { const X = x + 62 - n * 38, y = 252 + (n % 2) * 6; person(w, X, y + 8, { step: now * 3 + n, h1: [14, -60] }); spear(X + 14, y + 2, 106); poly([[X - 20, y - 4], [X + 22, y - 4], [X + 28, y + 14], [X - 26, y + 14]], '#6fa6b8'); limb([[X - 16, y - 4], [X + 18, y - 4]], 'rgba(240,250,250,.8)', 2); }); Z.crowd(now, { x0: -300, x1: 110, y: 250, rows: 4, n: 26, k: 1.2 }); }); },
    /** 别人都进了家门，他们还站在外面 */
    homes({ s, now, p }) { const v = cam(p, now); green(v, now, 'dusk'); lens(v, 1, () => { [[210, 0.66, 214], [262, 0.72, 216], [318, 0.78, 218], [380, 0.84, 220]].forEach(([x, k, y], n) => { S.house(x, y, k, ramp(s, 1 + n * 0.9, 1.6 + n * 0.9)); const u = ramp(s, 0.2 + n * 0.9, 1.2 + n * 0.9); if (u < 0.98) person(['man2', 'woman', 'brother', 'woman2'][n], x - 30 + u * 28, y + 4, { k: 0.42 * (k / 0.7), step: now * 6 }); }); ['reu', 'gad', 'herder'].forEach((w, n) => { const x = 66 + n * 40; man(w, x, 256 + (n % 2) * 4, now, { h1: [14, -60] }); spear(x + 14, 258 + (n % 2) * 4); }); }); },
    /** 仗打完了：矛插在地上，草长回来 */
    calm({ s, now, p }) { const v = cam(p, now), x = 330 - s * 13; west(v, now, 'dawn'); lens(v, 1, () => { for (const [u, r] of [[56, -0.1], [78, 0.06], [100, -0.03]]) put(u, 254, 1, () => spear(0, 0, 80), r); grass(20, 130, 256, 16, now); ['herder', 'gad', 'reu'].forEach((w, n) => man(w, x + n * 36, 258, now, { face: -1, step: now * 4.4 + n, h1: [12, -62] })); }); },
    /** 放牛的人背上一凉：云影从草上盖过来 */
    chill({ s, now, p }) { const v = cam(p, now); green(v, now, 'dusk'); lens(v, 1, () => { cow(330, 232, 0.6, now, { ...COATS[0], graze: 0.8 }); man('herder', 186, 256, now, { nod: 0.26, h1: [6, -72], h2: [10, -68] }); grass(-420, 820, 270, 16, now); const x = lerp(-900, 120, ramp(s, 0.2, 2.6)); box(x - 900, -500, 1300, 1400, 'rgba(38,44,78,.34)'); }); },
    /** 过河的那一天：约书亚在，摩西不在 */
    gone({ now, p }) { const v = cam(p, now); west(v, now, 'dawn'); lens(v, 1, () => { camp(now, { x1: 90, y: 236 }); man('eleazar', 272, 254, now, {}); man('joshua', 230, 258, now, { k: 1.05, h1: [32, -74] }); limb([[160, 258], [160, 170]], '#8a5a34', 3.2); g.beginPath(); g.arc(166, 170, 6, Math.PI, Math.PI * 2 + 0.6); g.strokeStyle = '#8a5a34'; g.lineWidth = 3.2; g.stroke(); for (const [u, w] of [[-8, 9], [7, 10], [0, 8]]) oval(160 + u, 256, w, 6, '#a39078'); }); },
    /** 摩西当着证人再说一遍 */
    wit({ now, p, B }) { const v = cam(p, now), us = B.at.startsWith('两个支派'); green(v, now, 'dawn'); lens(v, 1, () => { camp(now, { y: 232 }); [['elder', 372, 246], ['man2', 340, 242], ['brother2', 404, 250]].forEach(([w, x, y]) => man(w, x, y, now, { face: -1 })); man('eleazar', 304, 248, now, { face: -1 }); man('joshua', 264, 254, now, { k: 1.05, face: -1, nod: p.nod * (0.2 + 0.18 * Math.sin(now * 3)) }); man('mosesold', 194, 256, now, { face: us ? -1 : 1, h1: us ? null : [32, -66 - Math.sin(now * 2.4) * 3] }); staff(us ? 210 : 180, 258, 94, 1); [['herder', 118, 258], ['gad', 84, 252], ['reu', 50, 258], ['reu2', 16, 250]].forEach(([w, x, y], n) => man(w, x, y, now, { h1: us ? [11 + (n % 2), -62] : null })); }); },
    give({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [70, 100, 20], hills: ['#8f7a78', '#7a7a50'] }); lens(v, 0.7, () => { S.ridge(206, 26, '#8f9a50', 0.012, 2); for (const [x, y, k] of [[250, 188, 0.4], [272, 186, 0.36], [330, 196, 0.42], [352, 194, 0.4], [150, 194, 0.34]]) S.house(x, y, k, 0.5); S.ridge(228, 18, '#a3a455', 0.015, 4); for (let n = 0; n < 14; n++) sheep(-60 + n * 40, 222 + RN[n] * 12, 0.3, now, '#f2ead9', n % 2 ? 1 : -1, 1); }); lens(v, 1, () => { poly([[-1500, 700], [-1500, 236], [120, 240], [250, 250], [330, 274], [400, 340], [420, 700]], '#7f6a48'); man('mosesold', 150, 254, now, { h1: [34, -80] }); staff(136, 256, 94, 1); man('herder', 104, 258, now, {}); man('reu', 68, 252, now, {}); man('gad', 34, 256, now, {}); }); },
    build({ s, now, p }) { const v = cam(p, now); green(v, now, 'day'); lens(v, 1, () => { S.house(300, 216, 0.8); S.house(364, 218, 0.7); wall(150, 420, 250, 5, 0.42 + s * 0.06, now); const q = 0.5 - 0.5 * Math.cos(now * 1.7), hy = lerp(-34, -66, q); man('herder', 122, 262, now, { lean: 0.26 - q * 0.18, h1: [32, hy], h2: [28, hy + 5] }); box(144, 262 + hy - 10, 20, 12, '#c7b59c', 3); man('gad', 246, 264, now, { face: 1, lean: 0.16, h1: [27, -56 + Math.sin(now * 3) * 4] }); man('wife', 60, 262, now, { nod: 0.1, h1: [22, -52], h2: [20, -48] }); box(74, 202, 18, 12, '#a89278', 3); for (const [x, y] of [[90, 268], [104, 270], [98, 260]]) box(x, y, 17, 11, '#a89278', 3); }); },
    /** 北边山上的城 */
    north({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { sun: [80, 60, 17], hills: ['#a89aa0', '#8f8a80'] }); lens(v, 1, () => { poly([[-1500, 700], [-1500, 236], [60, 232], [150, 190], [220, 164], [360, 158], [440, 186], [560, 226], [1900, 236], [1900, 700]], '#93935a'); [[246, 162, 0.62], [290, 158, 0.7], [334, 160, 0.6]].forEach(([x, y, k]) => S.house(x, y, k)); wall(214, 368, 186, 3, 1, now, ['#cbb794', '#b9a480', '#d8c6a4']); poly([[-1500, 700], [-1500, 246], [1900, 242], [1900, 700]], '#a3a862'); man('reu', 128, 260, now, { h1: [33, -84] }); spear(112, 262); man('servant', 86, 256, now, {}); man('man2', 52, 260, now, {}); S.banner(292, 116, 34, '#a8433a', now); }); },
    last({ s, now, p }) { const v = cam(p, now), u = ramp(s, 0.4, 2); green(v, now, 'dusk'); lens(v, 1, () => { S.house(316, 236, 1.2, 0.8); person('wife', 262, 238, { k: 0.92, face: -1, breath: br(now) }); person('kid', 236, 240, { k: 0.44, face: -1, h1: [14, -86 + Math.sin(now * 5) * 4], breath: br(now) }); COATS.forEach((c, n) => cow([46, 92, -16, -70][n], 238 + (n % 2) * 7, 0.72, now, { ...c, graze: n % 2 })); wall(-420, 78, 262, 2, 1, now); wall(166, 520, 264, 2, 1, now); man('herder', 142, 266, now, { lean: lerp(0.02, 0.22, u), nod: 0.14 * u, h1: [33, lerp(-62, -40, u)], h2: [29, lerp(-56, -36, u)] }); box(168, lerp(200, 225.5, u), 21, 12.5, '#e2d3ba', 3); }); },
    /** 屋里，长矛挂在墙上 */
    inside({ now, p }) { const v = cam(p, now), t = p.take; S.wash(['#4a3230', '#6b4638', '#7f5440']); lens(v, 1, () => { box(-1600, -900, 3600, 1130, '#a47c58'); for (let n = 0; n < 40; n++) box(-500 + RN[n] * 1400, -60 + RN[n + 50] * 270, 26, 3, 'rgba(80,50,34,.22)', 2); box(-1600, 228, 3600, 700, '#6f4a3a'); box(300, 120, 54, 110, '#f0a868', 2); glow(327, 175, 90, 0.4, '255,196,120'); limb([[300, 230], [300, 118], [354, 118], [354, 230]], '#6b4530', 5); S.jar(92, 240, 0.9); for (const x of [180, 246]) limb([[x, 152], [x, 160], [x + 6, 160]], '#5a3a28', 3.4); const y = lerp(154, 172, t), r = lerp(0, -0.12, t); person('herder', 206, 254, { face: 1, nod: lerp(-0.2, 0.05, t), h1: [30, y - 256], h2: [-10, y - 252], breath: br(now) }); put(212, y, 1, () => { limb([[-62, 0], [58, 0]], '#7a4f30', 3.4); poly([[58, -4.4], [76, 0], [58, 4.4]], '#d6d9dc'); }, r); oval(236, y - 3 * t, 4.2, 4.2, '#a86f48'); oval(196, y + 2 * t, 4.2, 4.2, '#8f5c3c'); }); },
    bye({ now, p }) { const v = cam(p, now); green(v, now, 'dusk'); lens(v, 1, () => { S.house(60, 236, 1.2, 0.8); wall(-420, 330, 238, 1, 1, now); man('wife', 116, 252, now, { h1: [15, -58] }); oval(214, 258, 24, 4, 'rgba(50,40,30,.22)'); person('herder', 220, 256, { face: -1, sit: 1, seat: 20, lean: 0.14, nod: 0.18, h1: [36, -44], breath: br(now) }); spear(240, 258); person('kid', 174, 258, { k: 0.5, face: 1, nod: -0.12, h1: [18, -66], breath: br(now) }); }); },
    go({ s, now, p, B }) { const v = cam(p, now), end = B.at.startsWith('他朝'); west(v, now, 'dusk', '#7f8448'); lens(v, 1, () => { const x = end ? 210 + s * 8 : 200; ['herder', 'gad', 'reu', 'reu2', 'servant'].forEach((w, n) => { const X = x + 12 - (n ? 26 + n * 36 : 0), y = 256 + (n % 2) * 5; if (!end && n) return; man(w, X, y, now, { step: end ? now * 4.4 + n * 1.3 : null, h1: [14, -60] }); spear(X + 14, y + 2); }); if (end) Z.crowd(now, { x0: -420, x1: 30, y: 246, rows: 3, n: 26, k: 1 }); S.bush(338, 252, 1.1, '#5f6a40'); grass(-420, 820, 274, 14, now, ['#6b7440', '#7f8848', '#5a6438']); }); },
  };
  return { ...all, talk4: talk, bankside, bankdusk: bankside, knoll, vow };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
