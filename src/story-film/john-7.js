// 《约翰福音》第 7 章，「讲成故事」的写法：住棚节里一个奉命去抓人的差役。他手里那卷绳子从头到尾没有解开。耶稣只画成光。
// 人物长相在 bible-stage.js / gospel-stage.js，院子、街、公会用那里的；树枝棚子、倒水的祭坛、干地上的水、橄榄山的夜写在这里。p 里的 cx、cy、z 是镜头；m 是这一刻演哪一段（直接换）。
import { cl, lerp, makeFilm } from './kit.js';
import { RN, chain } from './people.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { ACTS_FOLK } from './acts-stage.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

const START = {
  gal: { cx: 150, cy: 140, z: 0.8, m: 0, go: 0, L: 1 },
  tents: { cx: 210, cy: 150, z: 0.9 },
  road: { cx: 160, cy: 150, z: 0.95, x: 0 },
  huts: { cx: 200, cy: 120, z: 0.72, m: 0, ox: -90, hush: 0 },
  court: { cx: 200, cy: 130, z: 0.8, m: 0, ox: 40 },
  heal: { cx: 150, cy: 160, z: 1.1, u: 0 },
  baby: { cx: 200, cy: 160, z: 1.2 },
  talk: { cx: 170, cy: 150, z: 1.2, m: 3, ox: 40 },
  order: { cx: 240, cy: 140, z: 0.95, m: 0, give: 0 },
  bind: { cx: 160, cy: 160, z: 1.3, u: 0 },
  close: { cx: 60, cy: 150, z: 1.1, m: 6, ox: -60 },
  pour: { cx: 200, cy: 130, z: 0.95, u: 0 },
  last: { cx: 210, cy: 130, z: 0.9, up: 0, ox: 70, m: 0 },
  river: { cx: 200, cy: 150, z: 1, u: 0 },
  split: { cx: 190, cy: 150, z: 0.9, ox: 70, m: 0 },
  answer: { cx: 190, cy: 140, z: 0.85, m: 0, ox: 20, st: 0, gone: 0 },
  echo: { cx: 200, cy: 150, z: 1.1, m: 1, ox: 205, hush: 1 },
  answer2: { cx: 260, cy: 145, z: 1.2, m: 3, ox: 150, st: 0, gone: 0 },
  wall: { cx: 200, cy: 150, z: 1.1, u: 0 },
  down: { cx: 230, cy: 140, z: 0.95, m: 5, ox: 205, hush: 0 },
  hill: { cx: 200, cy: 130, z: 1, u: 0 },
};
export const BEATS = chain(START, [
  ['加利利的葡萄收完了', 'gal', 7, { cx: 170, cy: 150, z: 0.95 }],
  ['住棚节快到了', 'tents', 7, { cx: 190, cy: 160, z: 1.2 }],
  ['耶稣没有收拾行李', 'gal', 6, { m: 1, cx: 262, cy: 160, z: 1.5 }],
  ['把包袱捆上驴背', 'gal', 8, { m: 2, cx: 118, cy: 186, z: 1.75 }],
  ['就把自己显给世界看吧', 'gal', 7, { m: 3, cx: 200, cy: 158, z: 1.25 }],
  ['我的时候还没有到，」耶稣说', 'gal', 7, { m: 4, cx: 262, cy: 170, z: 1.9 }],
  ['我指证它做的事是恶的', 'gal', 7, { m: 4, L: 1.2, cx: 214, cy: 146, z: 1.1 }],
  ['驴走远了', 'gal', 8, { m: 5, go: 1, L: 1, cx: 130, cy: 128, z: 0.76 }],
  ['后来他也上路了', 'road', 8, { x: 1, cx: 220, cy: 156, z: 1.15 }],
  ['耶路撒冷到处是棚子', 'huts', 8, { ox: -60, cx: 200, cy: 112, z: 0.8 }],
  ['一个圣殿的差役在街上巡夜', 'huts', 7, { ox: 0, cx: 18, cy: 170, z: 1.6 }],
  ['里面有人小声说：「他是好人', 'huts', 7, { m: 1, ox: 4, cx: 88, cy: 196, z: 2.1 }],
  ['隔壁的棚子说', 'huts', 7, { m: 2, ox: 170, cx: 322, cy: 192, z: 1.9 }],
  ['差役再走近一步', 'huts', 7, { m: 2, ox: 206, hush: 1, cx: 206, cy: 170, z: 1.2 }],
  ['背后又响起来了', 'huts', 7, { m: 3, ox: 408, hush: 0, cx: 260, cy: 130, z: 0.85 }],
  ['这是个什么样的人', 'huts', 6, { m: 3, ox: 416, cx: 414, cy: 176, z: 2 }],
  ['节期过了一半，他看见了', 'court', 8, { ox: 50, cx: 190, cy: 138, z: 0.92 }],
  ['怎么懂得经书呢', 'court', 7, { cx: 190, cy: 170, z: 1.7 }],
  ['我的教导不是我自己的', 'court', 7, { cx: 280, cy: 160, z: 1.45 }],
  ['奉派是怎么回事', 'court', 6, { m: 8, cx: 58, cy: 172, z: 2.2 }],
  ['是求自己的荣耀', 'court', 8, { m: 0, cx: 250, cy: 110, z: 0.8 }],
  ['你们为什么想要杀我', 'court', 6, { cx: 288, cy: 172, z: 2 }],
  ['人群喊起来', 'court', 6, { m: 1, cx: 200, cy: 146, z: 1.1 }],
  ['这件事，他听说过', 'court', 6, { m: 9, cx: 66, cy: 176, z: 2.4 }],
  ['他叫一个病了三十八年的人', 'heal', 8, { u: 1, cx: 190, cy: 158, z: 1.2 }],
  ['人在安息日受割礼', 'baby', 8, { cx: 190, cy: 176, z: 1.8 }],
  ['一个老人点了点头', 'talk', 7, { m: 2, cx: 160, cy: 168, z: 2.1 }],
  ['本地人交头接耳', 'talk', 7, { m: 3, cx: 0, cy: 170, z: 1.8 }],
  ['耶稣大声说：「我不是凭着', 'talk', 7, { m: 0, cx: 280, cy: 132, z: 1.05 }],
  ['有人往前挤，想抓他', 'talk', 7, { m: 5, cx: 268, cy: 178, z: 2 }],
  ['也有许多人信了他', 'talk', 7, { m: 0, cx: 130, cy: 146, z: 1 }],
  ['这些话传到了法利赛人耳朵里', 'order', 7, { cx: 260, cy: 146, z: 1.05 }],
  ['一卷绳子放到差役手里', 'order', 7, { m: 1, give: 1, cx: 222, cy: 196, z: 2.7 }],
  ['这活他做过很多次', 'bind', 7, { u: 1, cx: 190, cy: 184, z: 2 }],
  ['他和同伴分开人群往前走', 'close', 8, { ox: 80, cx: 120, cy: 150, z: 1.1 }],
  ['我在的地方，你们不能去', 'close', 6, { ox: 120, cx: 270, cy: 160, z: 1.6 }],
  ['差役一步也没有动', 'close', 7, { m: 7, ox: 130, cx: 190, cy: 150, z: 1.25 }],
  ['那一天，差役没有动手', 'close', 6, { m: 7, ox: 130, cx: 134, cy: 206, z: 3 }],
  ['节期的最后一天', 'pour', 9, { u: 1, cx: 214, cy: 122, z: 1.35 }],
  ['耶稣站着，大声说', 'last', 8, { up: 1, cx: 250, cy: 128, z: 1 }],
  ['从他肚腹里要流出活水的江河', 'river', 8, { u: 0.7, cx: 200, cy: 164, z: 1.1 }],
  ['写这卷书的人在这里加了一句', 'river', 7, { u: 1, cx: 220, cy: 134, z: 0.78 }],
  ['自己的嘴是干的', 'last', 7, { m: 1, cx: 74, cy: 166, z: 2.3 }],
  ['人群炸开了', 'split', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['基督难道是从加利利出来的吗', 'split', 7, { m: 1, cx: 200, cy: 196, z: 1.35 }],
  ['一院子的人分成了两半', 'split', 8, { m: 1, ox: 110, cx: 200, cy: 140, z: 0.76 }],
  ['绳子在他手里攥得发热', 'split', 7, { m: 2, ox: 110, cx: 122, cy: 192, z: 2.8 }],
  ['他站了很久，然后转过身', 'split', 9, { m: 3, ox: -10, cx: 70, cy: 150, z: 1.15 }],
  ['祭司长和法利赛人坐成一排', 'answer', 8, { ox: 150, cx: 230, cy: 142, z: 0.95 }],
  ['从来没有人像他这样说话', 'answer', 7, { m: 2, ox: 150, cx: 170, cy: 158, z: 1.55 }],
  ['屋里静了一下', 'answer', 6, { m: 3, ox: 150, cx: 326, cy: 158, z: 1.8 }],
  ['这群不懂律法的百姓', 'answer2', 7, { m: 4, cx: 300, cy: 146, z: 1.25 }],
  ['那排座位的尽头，有个人动了一下', 'answer2', 7, { m: 3, st: 0.35, cx: 462, cy: 172, z: 2 }],
  ['不先听本人说，不知道他做了什么', 'answer2', 7, { m: 5, st: 1, cx: 420, cy: 156, z: 1.5 }],
  ['差役转过头去看他', 'answer2', 7, { m: 5, st: 1, cx: 290, cy: 140, z: 0.85 }],
  ['加利利不会出先知', 'answer2', 7, { m: 6, st: 1, cx: 400, cy: 156, z: 1.7 }],
  ['各人回自己的家去', 'answer2', 8, { m: 7, st: 1, gone: 1, cx: 300, cy: 136, z: 0.8 }],
  ['差役把绳子挂回墙上', 'wall', 8, { u: 1, cx: 226, cy: 146, z: 1.9 }],
  ['街上的棚子正在拆', 'down', 8, { cx: 200, cy: 146, z: 1.05 }],
  ['城东的橄榄山黑下来了', 'hill', 9, { u: 1, cx: 220, cy: 120, z: 1.1 }],
]);

const Q = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#e8cf9a', cloth, shade, sash, gown: 1, ...more });

const sets = (K) => {
  const { g } = K;
  const S = bibleStage(K, {
    ...ACTS_FOLK, ...GOSPEL_FOLK,
    officer: Q('#a26a44', '#2a1c1a', '#b85f38', '#90462a', '#3f5f7f', { gown: 0, turban: '#e8d8ae', beard: '#2a1c1a' }),
    town1: Q('#94603d', '#1d1518', '#6f8a4f', '#546b3a', '#d9b060', { beard: '#1d1518' }), town2: Q('#a56b45', '#3a2a22', '#8a5f86', '#6a4768', '#e9dcc0', { wrap: '#ddd0e0', band: '#6a4768', beard: '#3a2a22' }),
    grape: Q('#94603d', '#1d1518', '#b07fa0', '#89607c', '#e9dcc0', { wrap: '#e6cfdc', band: '#89607c' }),
    healed: { ...FOLK.man, top: '#8fa3ad', cloth: '#8fa3ad', shade: '#6c808a', sash: '#7a5a42', hair: '#8f857a', beard: '#8f857a', edge: '#b9c4c6' }, // 和第 5 章同一个人
  }), X = gospelStage(S, K), { A } = X, { tone, mix } = A;
  const { person, poly, limb, box, oval, glow, put, lens, cam, sky, flat, jar, fade } = S;
  const br = (now, n = 0) => Math.sin(now * 1.3 + n * 1.7) * 0.6;
  const P = (who, x, y, o = {}) => { oval(x + 2 * (o.face ?? 1), y + 1, 19 * (o.k ?? 1), 4 * (o.k ?? 1), 'rgba(40,24,30,.2)'); person(who, x, y, o); };
  /** 一卷绳子，中点 (x, y) */
  const coil = (x, y, k = 1) => put(x, y, k, () => { for (const [u, r] of [[-3, 9], [0, 10], [3, 9]]) { for (const [c, w] of [['#6b4a2c', 4], ['#c99f62', 2.4]]) { g.beginPath(); g.ellipse(u, 0, r * 0.72, r, 0.12 * u, 0, 6.283); g.strokeStyle = c; g.lineWidth = w; g.stroke(); } } limb([[-9, -2], [9, -1]], '#6b4a2c', 5); limb([[-9, -2], [9, -1]], '#d9b478', 3); limb([[6, 8], [11, 16]], '#6b4a2c', 3.4); limb([[6, 8], [11, 16]], '#c99f62', 2); });
  /** 差役和手里的绳子。hold 1 拿着；其余照 person */
  const officer = (x, y, o = {}, hold = 0) => { const f = o.face ?? 1, k = o.k ?? 1, h = o.h1 ?? [20, -52]; P('officer', x, y, hold ? { ...o, h1: h } : o); if (hold) coil(x + f * (h[0] + 1) * k, y + (h[1] + 9) * k, 0.8 * k); };
  const step = (p, B, key, now) => (Math.abs((B.p[key] ?? 0) - p[key]) > 2 ? now * 6 : null);
  const dir = (p, B, key, or = 1) => { const d = (B.p[key] ?? 0) - p[key]; return Math.abs(d) > 2 ? Math.sign(d) : or; };
  const talk = (now, n = 0) => [28, -66 + Math.sin(now * 2.1 + n) * 5];

  /** 加利利的街口。m 0 大家收拾、1 只有光站着、2 捆行李、3 比手势、4 站着、5 走了 */
  const gal = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, D = p.go * 420, w = p.go > 0.01 && p.go < 0.99, st = w ? now * 6 : null;
    X.town(v, now, { time: 'day', open: 1, crowd: 7 });
    lens(v, 1, () => {
      X.basket(352, 244, 1.1); for (let n = 0; n < 9; n++) oval(340 + (n % 5) * 6, 222 - Math.floor(n / 5) * 5, 4, 4, n % 2 ? '#6d3a6a' : '#87507f');
      if (m === 0) { P('grape', 392, 246, { face: -1, lean: 0.5, nod: 0.2, h1: [34, -26 + Math.sin(now * 2) * 3], h2: [28, -24] }); }
      X.jesus(268, 246, now, { h: LIGHT.stand, bright: p.L });
      S.donkey(86 - D, 248, 1.25, now, { face: -1, load: 1, go: w ? 1 : 0 });
      const bag = 86 - D; oval(bag + 2, 199, 17, 9, '#a8503f'); limb([[bag - 13, 199], [bag + 17, 199]], '#e0b060', 2); limb([[bag + 2, 191], [bag + 2, 224]], '#e0b060', 2);
      if (m === 5) { P('jbrother', 134 - D, 247, { face: -1, step: st, breath: br(now) }); P('jbrother2', 168 - D, 247, { face: -1, step: st, breath: br(now, 1) }); }
      else {
        const pull = Math.sin(now * 2.6) * 4;
        P('jbrother', 136, 247, m === 2 || m < 2 ? { face: -1, lean: 0.28, h1: [38, -52 + pull], h2: [30, -46 + pull], nod: 0.1 } : { face: 1, breath: br(now), h1: m === 3 ? talk(now) : undefined, nod: m === 4 ? 0.05 : 0 });
        P('jbrother2', 184, 247, m < 2 ? { face: -1, lean: 0.18, h1: [26, -40], breath: br(now, 2) } : { face: 1, breath: br(now, 2), h1: m === 3 ? [32, -74 + Math.sin(now * 2.6) * 5] : [18, -50], h2: m === 4 ? [14, -48] : undefined });
      }
    });
  };
  /** 从前在旷野里住帐棚 */
  const tents = ({ now, p }) => {
    const v = cam(p, now); X.desert(v, now, { time: 'dusk' });
    lens(v, 0.8, () => { for (const [x, k] of [[-160, 0.8], [20, 0.7], [430, 0.8], [600, 0.7]]) S.tent(x, 226, k, 0.8, '#7a5a4c', '#5c4238'); });
    lens(v, 1, () => { S.tent(300, 246, 1.05, 1, '#8a6650', '#6a4c3c'); S.blaze(172, 250, 26, 34, now); P('man2', 128, 250, { sit: 1, seat: 9, legs: 'cross', h1: [24, -26], breath: br(now) }); P('woman', 214, 252, { face: -1, sit: 1, seat: 9, legs: 'cross', breath: br(now, 1) }); P('child', 92, 252, { k: 0.62, sit: 1, seat: 9, legs: 'cross' }); });
  };
  /** 傍晚的路上，一团光自己走 */
  const road = ({ now, p }) => { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => X.jesus(lerp(20, 250, p.x), 258, now, { h: LIGHT.stand, lean: p.x < 0.97 ? 0.16 : 0.04, bright: 0.95 })); };

  // ── 树枝棚子 ──
  const FR = ['#5f8a4a', '#4a733a', '#7a9a52', '#3f6434'];
  /** 一间棚子：地面中点 (x, y)，里面坐的人由 who 画；fall 0 立着 → 1 拆了一半 */
  const hut = (x, y, k, time, now, { lit = 1, who = null, seed = 0, bare = 0 } = {}) => put(x, y, k, () => {
    const c = (q) => tone(q, time === 'night' ? 'dusk' : time);
    if (!bare) { box(-64, -96, 128, 96, mix(c('#4a5a36'), '#2a2030', 0.35)); for (let n = 0; n < 44; n++) { const u = -62 + RN[n + seed] * 124, w = -92 + RN[n + seed + 60] * 84; limb([[u, w], [u + 9 * (n % 2 ? 1 : -1), w + 12]], mix(c(FR[n % 4]), '#2a2030', 0.25), 3); } }
    if (lit) { glow(0, -52, 120, 0.75 * lit, '255,196,110'); }
    who?.();
    for (const u of [-64, 60]) box(u, -104, 6, 104, c('#7a5636'), 1); limb([[-72, -101], [72, -101]], c('#8a6440'), 5);
    if (bare) { for (let n = 0; n < 5; n++) limb([[-60 + n * 28, -103], [-52 + n * 28, -112 + (n % 2) * 5]], c(FR[n % 4]), 3); return; }
    for (let n = 0; n < 40; n++) { const u = -76 + (n / 39) * 152, h = 9 + RN[n + seed + 20] * 15, s = Math.sin(now * 1.1 + n) * 1.2; limb([[u, -104 - RN[n + seed + 5] * 12], [u + (n % 2 ? 5 : -5) + s, -104 + h]], c(FR[(n + seed) % 4]), 4.6); }
    for (const u of [-40, 6, 44]) { limb([[u, -100], [u, -82]], c('#5a4630'), 1.2); oval(u, -78 + Math.sin(now + u) * 0.6, 4.4, 4.6, c('#c2483a')); poly([[u - 2, -82], [u, -86], [u + 2, -82]], c('#c2483a')); }
  });
  const mat = (x, y) => { box(x - 26, y - 14, 52, 5, '#9a6d47', 2); for (const u of [-20, 16]) box(x + u, y - 10, 4, 10, '#6b4a32'); A.loaf(x - 10, y - 13, 0.62); X.cup(x + 14, y - 14, 0.62); };
  /** 街上两排棚子。m 0 1 左边的人在说、2 右边的人在说、3 都在说、5 白天在拆；hush 1 都低下头吃饭；ox 差役走到哪 */
  const huts = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, day = m === 5, time = day ? 'dusk' : 'night', lit = day ? 0 : 1, h = p.hush;
    sky(time, v, now, { sun: day ? [90, 150, 20] : [330, 14, 13], hills: day ? ['#8a5a78', '#6f4a68'] : ['#232a56', '#1c224a'], y: 178 });
    lens(v, 0.4, () => { box(-1500, 170, 3400, 500, tone('#bfa57c', time)); A.holy(150, 172, 0.8, time); });
    lens(v, 0.62, () => { box(-1500, 206, 3400, 900, tone('#c7a97c', time)); for (let n = -9; n < 14; n++) { const x = n * 96 + 10, hh = 66 + RN[n + 40] * 40; A.block(x, 214, 88, hh, { time, lit: lit * (n % 3 ? 0.9 : 0.3), door: 1, seed: n + 20, c: n % 2 ? '#d6bf97' : '#c9ad82' }); if (!day && n % 2 === 0) hut(x + 44, 214 - hh - 5, 0.36, time, now, { seed: 30 + (n + 9) * 5 }); } });
    lens(v, 1, () => {
      A.paving(230, '#cbb088', time);
      const eat = (n) => ({ sit: 1, seat: 9, legs: 'cross', k: 0.84, breath: br(now, n) }), low = { h1: [22, -24], h2: [17, -20] };
      const say = (n, on, f) => (h > 0.5 ? { ...eat(n), face: f, nod: 0.42 * h, lean: 0.12, h1: [24, -20 + Math.abs(Math.sin(now * 1.6 + n)) * -8], h2: low.h2 } : on ? { ...eat(n), face: f, lean: 0.2, nod: -0.04, h1: [26, -46 + Math.sin(now * 2.2 + n) * 4] } : { ...eat(n), face: f, ...low, nod: 0.05 });
      for (const [x, s] of [[-250, 60], [500, 85], [680, 110], [-420, 40]]) hut(x, 244, 1, time, now, { lit, seed: s, bare: day && s === 85, who: () => { if (!day) { person('woman2', -30, -3, { ...eat(s), ...low }); person('brother', 34, -3, { ...eat(s + 1), face: -1, ...low }); mat(0, 0); } } });
      hut(82, 246, 1.06, time, now, { lit, seed: 5, bare: day, who: () => { if (day) return; person('town1', -38, -3, say(1, m === 1 || m === 3 || m === 0, 1)); person('woman', 40, -3, say(2, 0, -1)); mat(2, 1); S.oil(2, -13, 0.6, now, 1); } });
      hut(328, 246, 1.06, time, now, { lit, seed: 140, who: () => { if (day) return; person('town2', -38, -3, say(3, 0, 1)); person('elder', 40, -3, say(4, m === 2 || m === 3 || m === 0, -1)); mat(2, 1); S.oil(2, -13, 0.6, now, 1); } });
      if (day) {
        for (const [x, s] of [[36, 7], [124, 90], [262, 33], [470, 60]]) { for (let n = 0; n < 26; n++) { const u = x - 34 + RN[n + s] * 68; limb([[u - 12, 258 - RN[n + s + 30] * 16], [u + 14, 254 - RN[n + s + 60] * 20]], tone(FR[n % 4], 'dusk'), 4); } }
        const q = Math.sin(now * 1.4) * 8; P('town1', 112, 250, { face: -1, lean: -0.05, nod: -0.25, h1: [24, -100 + q * 0.4], h2: [14, -98 + q * 0.4] }); P('child', 154, 254, { k: 0.64, face: -1, h1: [22, -40], h2: [18, -34] }); limb([[128, 226], [160, 230]], tone('#5f8a4a', 'dusk'), 6);
        P('woman', 384, 252, { face: -1, lean: 0.5, h1: [32, -28 + q * 0.4], h2: [26, -26] });
        officer(p.ox, 262, { breath: br(now), nod: 0.12, h1: [7, -90 + Math.sin(now) * 1.4] });
      } else {
        const st = step(p, B, 'ox', now), f = dir(p, B, 'ox', m === 1 ? 1 : m === 2 && h < 0.5 ? 1 : m === 2 ? 1 : -1);
        officer(p.ox, 264, { face: f, step: st, breath: br(now), h1: [26, -62], nod: st ? 0 : 0.06 }); A.torch(p.ox + 26 * f, 214, 0.8, now); glow(p.ox + 26 * f, 190, 100, 0.45, '255,190,110');
      }
      for (let n = 0; n < 40; n++) limb([[-700 + RN[n] * 1800, 272 + RN[n + 40] * 26], [-690 + RN[n] * 1800, 270 + RN[n + 40] * 26]], tone(FR[n % 4], time), 2.4);
    });
  };

  // ── 院子 ──
  /** 圣殿院子里听的人。m 0 听、1 喊、2 老人点头又往两边看、3 左边咬耳朵、4 右边摇头、5 往前挤要抓、6 差役和同伴走近、7 差役站住、8 差役抬头、9 差役低头听 */
  const court = ({ s, now, p, B }) => {
    const v = cam(p, now), m = B.p.m, sent = m === 6 || m === 7, Jx = 288;
    X.court(v, now, { time: 'day', crowd: 16 });
    lens(v, 1, () => {
      const yell = (n) => ({ lean: 0.1, h1: [24, -92 + Math.sin(now * 5 + n) * 7], h2: n % 2 ? [18, -84 + Math.sin(now * 4.4 + n) * 6] : undefined });
      const grab = (n, d) => ({ lean: 0.34, h1: [44, -66 + Math.sin(now * 2 + n) * 2], h2: [38, -56 + Math.sin(now * 1.7 + n) * 2], step: s < 1.4 ? now * 6 : null, dx: d });
      const o = (n) => (m === 1 ? yell(n) : { breath: br(now, n), nod: m === 0 ? -0.05 : 0 });
      // 后面一排
      P('woman2', 118, 232, { k: 0.94, ...o(1) }); P('brother', 176, 232, { k: 0.94, ...o(2) }); P('woman', 392, 232, { k: 0.94, face: -1, ...o(3) });
      if (!sent) { const wh = m === 3; P('town2', -22, 246, wh ? { lean: 0.14, h1: [22, -78], breath: br(now) } : { ...o(4) }); P('town1', 18, 247, wh ? { face: -1, lean: 0.1, nod: 0.12, breath: br(now, 1) } : { ...o(5) }); }
      if (!sent || m === 7 || m === 6) { const no = m === 4 ? Math.sin(now * 4) * 0.12 : 0; P('brother2', 402, 248, m === 4 ? { face: 1, h1: [28, -62 + Math.sin(now * 2) * 5], nod: no, breath: br(now, 6) } : m === 5 ? { face: -1, ...grab(1), } : { face: -1, ...o(6) }); P('scribe', 440, 248, m === 4 ? { face: -1, nod: 0.08, breath: br(now, 7), h1: [18, -54], h2: [14, -50] } : { face: -1, ...o(7) }); }
      if (m === 5) P('zebedee', 356, 250, { face: -1, ...grab(4) });
      X.jesus(Jx, 246, now, { bright: m === 5 ? 1.2 : 1.05 });
      // 左前
      const look = m === 2 ? (s < 2.8 ? 1 : Math.floor((s - 2.8) / 1.1) % 2 ? 1 : -1) : 1;
      if (sent) { const st = step(p, B, 'ox', now); P('man2', p.ox > 60 ? 196 : 176, 236, { k: 0.95, face: p.ox > 40 ? -1 : 1, lean: p.ox > 40 ? -0.12 : 0, breath: br(now, 8) }); P('tguard', p.ox - 74, 248, { step: st, breath: br(now, 2) }); P('tguard', p.ox - 36, 246, { step: st, breath: br(now, 3) }); officer(p.ox, 250, { step: st, breath: br(now), h1: [19, -51], nod: m === 7 ? -0.04 : 0 }, 1); }
      else {
        P('elder', 158, 248, m === 2 ? { face: look, nod: s < 2.8 ? 0.12 + Math.sin(now * 5) * 0.14 : 0.02, breath: br(now) } : m === 5 ? { breath: br(now) } : o(8));
        P('man', 206, 250, m === 5 ? grab(2) : m === 1 ? yell(9) : { breath: br(now, 9), h1: [20, -60 + Math.sin(now) * 2] });
        const up = m === 8 ? -0.24 : m === 9 ? 0.3 : 0; officer(p.ox, 252, { breath: br(now), nod: up, h1: [20, -56] }); S.staff(p.ox + 20, 252, 92);
      }
    });
  };
  /** 上一回：病了三十八年的人卷起褥子走了 */
  const heal = ({ now, p }) => {
    const v = cam(p, now), u = p.u; sky('day', v, now, { sun: [80, 10, 15], hills: null });
    lens(v, 0.7, () => { box(-1500, 170, 3400, 500, '#dcc9a0'); box(-1500, 44, 3400, 22, '#efe2c6'); box(-1500, 66, 3400, 7, '#cdbc98'); for (let n = -10; n < 16; n++) A.pillar(n * 74 + 20, 202, 128, 17, '#f1e6cc'); });
    lens(v, 1, () => { box(-1600, 200, 3600, 900, '#4f9aa6'); for (let n = 0; n < 22; n++) limb([[-300 + RN[n] * 1000 + Math.sin(now + n) * 4, 206 + RN[n + 30] * 12], [-280 + RN[n] * 1000 + Math.sin(now + n) * 4, 206 + RN[n + 30] * 12]], 'rgba(236,250,248,.7)', 1.5); A.paving(224, '#dcc8a0', 'day'); for (const x of [-120, 420]) P('blind', x, 248, { sit: 1, seat: 9, legs: 'cross', face: x < 0 ? 1 : -1, nod: 0.2 });
      X.jesus(116, 246, now, { h: LIGHT.stand, lean: 0.1 }); const x = lerp(176, 262, u), on = u > 0.02 && u < 0.97; person('healed', x, 248, { step: on ? now * 5.4 : null, h1: [15, -76], h2: [-4, -72], breath: br(now) }); oval(x + 3, 248, 19, 4, 'rgba(40,24,30,.2)'); put(x - 4, 166, 1, () => { box(-22, -7, 44, 14, '#c4a166', 5); oval(22, 0, 4, 7, '#9c7c49'); limb([[-8, -7], [-8, 7]], '#a8543a', 2); limb([[10, -7], [10, 7]], '#a8543a', 2); }, -0.12); });
  };
  /** 第八天的孩子抱在大人怀里 */
  const baby = ({ now, p }) => {
    const v = cam(p, now); X.house(v, now, { time: 'day', lit: 0.4 });
    lens(v, 1, () => { P('fatherb', 236, 244, { face: -1, lean: 0.12, nod: 0.18, h1: [22, -58], breath: br(now, 1) }); P('woman', 118, 244, { lean: 0.08, breath: br(now, 2), h1: [18, -52] });
      const y = 182 + Math.sin(now * 1.2) * 0.8; P('zechariah', 172, 246, { nod: 0.24, breath: br(now), h1: [26, -60], h2: [16, -56] }); put(190, y, 1, () => { oval(0, 4, 20, 9, '#f4ecd9', -0.12); oval(-1, 6, 16, 5, '#dccfb2', -0.12); limb([[-8, -3], [-4, 11]], '#8fb0c4', 2); limb([[4, -4], [7, 10]], '#8fb0c4', 2); oval(17, -3, 7, 6.6, '#fbf5e6'); oval(18.4, -3, 4.8, 5, '#b57c55'); }); });
  };
  /** 夜里的街：平常他是这样抓人的 */
  const bind = ({ now, p }) => {
    const v = cam(p, now), u = p.u; A.street(v, now, { time: 'night', lit: 0.5 });
    lens(v, 1, () => { const x = lerp(70, 172, u); P('brother', 216, 248, { face: -1, nod: 0.3, h1: [22, -54], h2: [20, -50], breath: br(now, 1) }); officer(x, 250, { step: u < 0.96 ? now * 6 : null, h1: [24, -54], h2: [30, -50] }); if (u > 0.7) { for (let n = 0; n < 3; n++) limb([[190, 194 + n * 4], [200, 195 + n * 4]], n % 2 ? '#c99f62' : '#d9b478', 3); limb([[192, 202], [186, 214], [178, 208]], '#c99f62', 2.2); } A.torch(150, 246, 1.2, now); });
  };

  // ── 公会 ──
  const order = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, e = p.give; A.council(v, now, { seated: 5 });
    lens(v, 1, () => { P('highpriest', 336, 218, { face: -1, sit: 1, seat: 27, breath: br(now), h1: m ? [22, -40] : [30, -62 + Math.sin(now * 2) * 4] }); P('tguard', 128, 246, { breath: br(now, 3) }); P('tguard', 94, 247, { breath: br(now, 4) });
      const hx = lerp(226, 214, e); officer(182, 246, { breath: br(now), h1: [lerp(8, 27, e), lerp(-40, -54, e)], h2: [lerp(-4, 22, e), lerp(-40, -48, e)], nod: 0.2 * e }); P('pharisee', 252, 246, { face: -1, breath: br(now, 1), h1: [lerp(20, 32, e), -58], lean: 0.1 * e, nod: 0.1 }); coil(hx, 196, 0.95); });
  };
  /** 差役回来交差。m 0 走进来、1 想怎么说、2 说了、3 都看着他、4 指着外面、5 尼哥底母说话、6 都转向尼哥底母、7 各人回家；st 尼哥底母站起来多少；gone 走了多少 */
  const answer = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, st = step(p, B, 'ox', now), q = p.gone, toN = m === 6 || m === 7, w = (n) => (m === 7 && q < 0.98 ? now * 5 + n : null);
    A.council(v, now, { night: 0.5, seated: 0, chair: m !== 99 });
    lens(v, 1, () => {
      // 尽头的长凳
      box(410, 220, 96, 7, '#8a6446', 2); for (const x of [416, 494]) box(x, 226, 6, 22, '#5c4030');
      const nx = 468 + (m === 7 ? q * 300 : 0); if (!(m === 7 && q > 0.97)) P('nicodemus', nx, 248, { face: m === 7 ? 1 : -1, sit: 1 - cl(p.st), seat: 27, lean: p.st > 0 && p.st < 0.9 ? 0.16 : 0, breath: br(now, 2), h1: m === 5 ? [26, -60 + Math.sin(now * 1.8) * 4] : undefined, step: w(1) });
      const hp = m === 7 && q > 0.05; if (!hp) P('highpriest', 336, 218, { face: toN ? 1 : -1, sit: 1, seat: 27, breath: br(now), h1: m === 4 ? [36, -70 + Math.sin(now * 2.4) * 5] : m === 6 ? [30, -58] : undefined, lean: m === 3 ? 0.14 : 0 }); else if (q < 0.96) P('highpriest', lerp(350, 640, q), 246, { step: w(0) });
      if (!(m === 7 && q > 0.96)) { P('pharisee', m === 7 ? lerp(286, 560, q) : 286, 248, { face: toN ? 1 : -1, breath: br(now, 3), step: w(2), h1: m === 3 ? [28, -66 + Math.sin(now * 2) * 3] : m === 4 ? [30, -88 + Math.sin(now * 3) * 4] : undefined }); P('scribe', m === 7 ? lerp(394, 700, q) : 394, 248, { face: toN || m === 5 ? 1 : -1, breath: br(now, 4), step: w(3), h1: m === 6 ? [32, -68 + Math.sin(now * 2.6) * 5] : [18, -52] }); }
      P('tguard', p.ox - 74, 247, { step: st, breath: br(now, 5) }); P('tguard', p.ox - 38, 246, { step: st, breath: br(now, 6), nod: m === 1 ? 0.2 : 0 });
      officer(p.ox, 249, { step: st, breath: br(now), h1: m === 2 ? [27, -60 + Math.sin(now * 1.4) * 2] : [19, -51], nod: m === 1 ? 0.32 : m === 2 ? -0.08 : 0 }, m === 2 ? 0 : 1); if (m === 2) coil(p.ox - 5, 214, 0.8);
    });
  };

  // ── 最后一天 ──
  /** 祭司在祭坛上把金罐里的水倒下去 */
  const pour = ({ now, p }) => {
    const v = cam(p, now), u = cl((p.u - 0.45) / 0.4); X.court(v, now, { time: 'day', crowd: 0 });
    lens(v, 1, () => {
      const c = '#c9b592', d = '#a8936f'; for (const [x, y, w, h] of [[176, 196, 260, 60], [192, 152, 228, 46]]) { box(x, y, w, h, c); box(x, y, w, 5, '#e9dabb'); for (let r = 0; r * 16 < h - 8; r++) for (let n = 0; n * 40 < w - 20; n++) box(x + 4 + n * 40 + (r % 2) * 10, y + 9 + r * 16, 34, 12, RN[n + r * 9 + 5] > 0.5 ? '#bba681' : '#d4c19d', 3); }
      poly([[-40, 256], [192, 152], [192, 256]], d); limb([[-40, 256], [192, 152]], '#e9dabb', 4); box(404, 138, 16, 16, c); box(192, 138, 14, 16, c); S.blaze(372, 152, 52, 40, now);
      A.crowd(-220, 640, 262, 26, now, { k: 1.15, seed: 14, spread: 20, arms: 0.35, time: 'day' });
      const w = p.u, px = lerp(90, 222, cl(w / 0.42)), py = px < 192 ? 256 - (px + 40) * (104 / 232) : 152; P('zechariah', px, py, { step: w < 0.41 ? now * 5 : null, breath: br(now), h1: [28, lerp(-60, -78, u)], h2: [22, lerp(-56, -72, u)], nod: 0.1 });
      const bx = 276; poly([[bx - 17, 126], [bx + 17, 126], [bx + 9, 142], [bx - 9, 142]], '#ccd3da'); box(bx - 5, 141, 10, 11, '#a9b2bb'); limb([[bx - 17, 126], [bx + 17, 126]], '#f3f6f8', 2.4);
      const jx = px + 34, jy = lerp(py - 56, 74, u); if (u > 0.55) { const a = cl((u - 0.55) / 0.3); g.beginPath(); g.moveTo(jx + 14, jy + 8); g.quadraticCurveTo(bx, jy + 10, bx, lerp(jy + 14, 128, a)); g.strokeStyle = '#8fd0de'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#eefafb'; g.lineWidth = 2; g.stroke(); if (a > 0.95) { limb([[bx + 13, 136], [bx + 17, 152], [bx + 18, 196], [bx + 26, 200], [bx + 27, 250]], '#8fd0de', 5); limb([[bx + 13, 136], [bx + 17, 152], [bx + 18, 196], [bx + 26, 200], [bx + 27, 250]], '#e6f7f9', 1.6); for (let n = 0; n < 5; n++) oval(bx - 8 + n * 5, 124 - Math.abs(Math.sin(now * 5 + n)) * 6, 1.7, 1.7, '#e6f7f9'); } }
      put(jx, jy, 1, () => { g.beginPath(); g.moveTo(-4, -16); g.lineTo(5, -16); g.quadraticCurveTo(15, -4, 7, 10); g.lineTo(-6, 10); g.quadraticCurveTo(-14, -4, -4, -16); g.fillStyle = '#e9b23f'; g.fill(); limb([[-5, -17], [7, -17], [11, -19]], '#fbe19a', 3); limb([[-9, -8], [-17, -4], [-8, 6]], '#c98f2a', 2.6); limb([[2, -10], [6, 0]], '#fbe6ae', 2); }, lerp(0, 1.25, u));
    });
  };
  /** 他站着大声说。m 1 近看差役的干嘴唇；up 光亮起来 */
  const last = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m; X.court(v, now, { time: 'day', crowd: 24 });
    lens(v, 1, () => {
      glow(290, 170, 260, 0.5 * p.up, '255,226,160'); for (let n = 0; n < 3; n++) box(230 - n * 10, 222 + n * 9, 120 + n * 20, 30, ['#f3e8ce', '#e6d6b2', '#d6c196'][n]);
      X.jesus(290, 224, now, { h: LIGHT.stand, bright: lerp(0.95, 1.2, p.up) });
      for (const [who, x, y, f] of [['woman2', 136, 236, 1], ['brother', 178, 238, 1], ['woman', 394, 238, -1], ['town1', 436, 242, -1]]) P(who, x, y, { k: 0.95, face: f, breath: br(now, x), nod: -0.16 });
      P('tguard', p.ox - 84, 250, { breath: br(now, 3), nod: -0.05 }); P('tguard', p.ox - 44, 248, { breath: br(now, 4), nod: -0.05 });
      officer(p.ox, 252, { breath: br(now), nod: m ? 0.1 : -0.12, h2: m ? [11, -91 + Math.sin(now * 1.1) * 1.6] : undefined, h1: [19, -51] }, 1);
    });
  };
  /** 裂开的干地，水流过来，两边长出绿的 */
  const river = ({ now, p }) => {
    const v = cam(p, now), u = p.u; sky('dawn', v, now, { sun: [250, 128, 20], hills: ['#b08a86', '#a07a66'], y: 172 });
    lens(v, 1, () => {
      flat(176, '#cda06c'); limb([[-1600, 177], [1900, 177]], '#e6c08a', 2.4);
      for (let n = 0; n < 70; n++) { const y = 182 + RN[n] ** 1.4 * 130, z = 0.35 + (y - 176) / 90, x = -700 + RN[n + 70] * 1800, a = RN[n + 140] * 6; limb([[x, y], [x + 14 * z * Math.cos(a), y + 5 * z * Math.sin(a)], [x + 26 * z * Math.cos(a + 0.7), y + 8 * z * Math.sin(a + 0.7)]], '#a87a4c', 1.8 * z); }
      const mid = (t) => 250 - Math.sin(t * 5.2) * 46 * (0.3 + t) - t * 36, wd = (t) => 5 + t * t * 86, Y = (t) => 178 + t * 140, L = [], R = [], L2 = [], R2 = []; const T = Math.max(0.02, u * 1.05);
      for (let i = 0; i <= 26; i++) { const t = (i / 26) * T, taper = Math.min(1, (T - t) * 7 + 0.08); L.push([mid(t) - wd(t) * taper, Y(t)]); R.push([mid(t) + wd(t) * taper, Y(t)]); L2.push([mid(t) - wd(t) * taper * 1.25 - 3, Y(t)]); R2.push([mid(t) + wd(t) * taper * 1.25 + 3, Y(t)]); }
      poly([...L2, ...R2.reverse()], '#8a6a48'); poly([...L, ...R.reverse()], '#4fa3b8');
      for (let n = 0; n < 30; n++) { const t = ((RN[n] + now * 0.09) % 1) * T, x = mid(t) + (RN[n + 30] - 0.5) * 1.3 * wd(t); limb([[x - 4 - t * 9, Y(t)], [x + 4 + t * 9, Y(t)]], `rgba(240,252,250,${0.75 * Math.sin((t / T) * 3.1)})`, 1 + t * 1.6); }
      for (let n = 0; n < 90; n++) { const t = RN[n + 200], gk = cl((u - t * 0.75 - 0.12) * 4); if (gk < 0.05) continue; const s = n % 2 ? 1 : -1, x = mid(t) + s * (wd(t) * 1.25 + 6 + RN[n + 300] * 70 * (0.3 + t)), y = Y(t), z = (0.35 + t) * gk; for (let q = -1; q < 2; q++) limb([[x + q * 3 * z, y], [x + q * 8 * z + Math.sin(now + n) * z, y - (13 + (n % 3) * 4) * z]], ['#6f9a4a', '#5a853e', '#8aae58'][(n + q + 1) % 3], 2.6 * z); if (n % 5 === 0) oval(x, y - 16 * z, 3.2 * z, 3.2 * z, n % 2 ? '#e06a52' : '#f6ecd0'); }
      const tr = cl((u - 0.55) * 2.6); if (tr > 0.03) { S.tree(74, 208, 0.75 * tr, '#6a9a50', '#54803f'); S.tree(356, 200, 0.62 * tr, '#6a9a50', '#54803f'); }
      glow(250, 176, 130, 0.5, '255,236,186');
    });
  };
  /** 人群裂成前后两半，中间空出一条路。m 1 后半喊回来、2 近看绳子、3 他转身走回去 */
  const split = ({ now, p, B }) => {
    const v = cam(p, now), m = B.p.m, st = step(p, B, 'ox', now), f = m === 3 ? -1 : 1; X.court(v, now, { time: 'dusk', crowd: 0 });
    lens(v, 1, () => {
      const cry = (n, on) => (on ? { h1: [26, -90 + Math.sin(now * 5 + n) * 7], lean: 0.12, h2: n % 3 ? undefined : [22, -80 + Math.sin(now * 4 + n) * 6] } : { breath: br(now, n), nod: 0.05 });
      ['town1', 'woman2', 'brother', 'scribe', 'elder', 'woman', 'town2', 'brother2'].forEach((w, n) => { const x = [-112, -62, 2, 152, 202, 250, 386, 438][n]; P(w, x, 218, { k: 0.88, face: n % 3 === 1 ? -1 : 1, ...cry(n, m === 1 || (m < 2 && n % 2)) }); });
      X.jesus(330, 246, now, { bright: 1.1 });
      P('tguard', p.ox - 116, 250, { face: f, step: st, breath: br(now, 3) }); P('tguard', p.ox - 156, 248, { face: f, step: st, breath: br(now, 4) });
      officer(p.ox, 252, { face: f, step: st, breath: br(now), h1: [19, -51], nod: m === 2 ? 0.16 : m === 3 ? 0.1 : 0 }, 1);
      if (m !== 2 && m !== 3) ['man2', 'woman', 'man', 'brother2', 'grape', 'town1', 'woman2'].forEach((w, n) => P(w, -60 + n * 82, 352, { k: 1.12, face: n % 2 ? -1 : 1, ...cry(n + 3, m === 0 || n % 2 === 0) }));
    });
  };
  /** 差役的值房：绳子挂回墙上的木钉 */
  const wall = ({ now, p }) => {
    const v = cam(p, now), u = p.u; lens(v, 1, () => { box(-1600, -900, 3600, 2200, '#5c4a52'); for (let r = 0; r < 12; r++) for (let n = -20; n < 30; n++) box(n * 56 + (r % 2) * 28, -50 + r * 24, 53, 21, ['#6d5860', '#64515a', '#755f64'][(n * 5 + r * 3 + 300) % 3], 3);
      box(-1600, 236, 3600, 900, '#4a3a42'); limb([[-1600, 237], [1900, 237]], '#7d6668', 2); box(196, 112, 130, 8, '#7a5236', 2); for (const x of [212, 246, 280, 312]) { limb([[x, 118], [x, 126], [x + 4, 128]], '#a87c50', 4); } S.staff(312, 236, 108); A.chainOf(280, 128, 286, 176, 0, '#9aa0aa'); glow(110, 130, 190, 0.7, '255,190,110'); A.torch(110, 170, 1.2, now);
      const hy = lerp(196, 138, cl(u * 1.5)); officer(212, 246, { breath: br(now), h1: u < 0.75 ? [32, hy - 254] : [lerp(32, 8, (u - 0.75) * 4), lerp(-104, -42, (u - 0.75) * 4)], nod: -0.12 }); coil(u < 0.75 ? 245 : 246, hy, 0.95); });
  };
  /** 夜里的橄榄山，隔着城墙看过去；半山腰一点光 */
  const hill = ({ now, p }) => {
    const v = cam(p, now); sky('night', v, now, { sun: [120, 10, 13], hills: null });
    lens(v, 0.5, () => { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 176 - 78 * Math.exp(-(((x - 250) / 190) ** 2)) - 26 * Math.exp(-(((x + 120) / 160) ** 2)) + Math.sin(x * 0.03) * 2]); q.push([1900, 900]); poly(q, '#151b3e'); for (let n = 0; n < 34; n++) { const x = 40 + RN[n + 9] * 430, y = 176 - 78 * Math.exp(-(((x - 250) / 190) ** 2)) + 10 + RN[n + 50] * 50; X.olive(x, y, 0.2 + (y - 90) * 0.0016, now, 'night'); } });
    lens(v, 0.5, () => { X.jesus(lerp(150, 214, p.u), lerp(180, 142, p.u), now, { h: 21, bright: 1.1 }); });
    lens(v, 1, () => { box(-1600, 206, 3600, 900, tone('#cbb692', 'night')); for (let n = -34; n < 44; n++) box(n * 42, 194, 24, 13, tone('#cbb692', 'night')); for (let r = 0; r < 4; r++) { limb([[-1500, 224 + r * 20], [1900, 224 + r * 20]], 'rgba(20,20,50,.35)', 1.3); for (let n = -28; n < 36; n++) limb([[n * 52 + (r % 2) * 26, 224 + r * 20], [n * 52 + (r % 2) * 26, 244 + r * 20]], 'rgba(20,20,50,.28)', 1.3); }
      box(-30, 120, 100, 180, tone('#d8c6a2', 'night')); box(-38, 110, 116, 12, tone('#efe2c6', 'night'), 2); for (let n = 0; n < 4; n++) box(-34 + n * 30, 98, 18, 13, tone('#d8c6a2', 'night')); box(-10, 156, 60, 150, tone('#b06f2a', 'night')); for (const u of [0, 24]) for (let r = 0; r < 4; r++) box(-6 + u + (u ? 4 : 0), 162 + r * 30, 24, 24, tone('#d99a38', 'night'), 2); limb([[20, 156], [20, 300]], '#2a2038', 2); });
  };
  return { gal, tents, road, huts, echo: huts, down: huts, court, talk: court, close: court, heal, baby, bind, order, answer, answer2: answer, pour, last, river, split, wall, hill };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
