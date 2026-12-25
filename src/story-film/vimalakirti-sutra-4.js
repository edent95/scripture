// 《维摩诘所说经》第 4 章（弟子品、菩萨品），「讲成故事」：佛叫人去探病，一个个都说不敢去，每人讲一回自己怎样被维摩诘问住。阿难站在佛旁边，听着听着，叫到他了。
// 佛和菩萨（弥勒、持世、文殊）只画光。人物、芒果园、宅子、屋子都在 vimala-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';
import { BC_FOLK } from './buddhacarita-stage.js';

const WHO = ['shariputra', 'mulian', 'kashyapa', 'subhuti', 'purna', 'katyayana', 'aniruddha', 'upali', 'rahula', 'ananda', 'maitreya', 'guangyan', 'jagat', 'sudatta'];
// 芒果林：who 是这一回被叫到的人；rise 站起来；shake 摇头；back 阿难往后挪；heads 大家低头；bright 佛光
const G = { cx: 200, cy: 150, z: 1.1, who: 0, rise: 0, shake: 0, back: 0, heads: 0, bright: 1, dusk: 0, manju: 0, red: 0 };
const TREE = { cx: 200, cy: 160, z: 1.2, x: 400, mute: 0 };
const BOWL = { cx: 200, cy: 165, z: 1.3, fill: 0, ifs: 0, dark: 0, go: 0, hand: 0 };
const MILK = { cx: 200, cy: 160, z: 1.2, v: 420, ask: 0, low: 0, sky: 0, milk: 0 };
const JAG = { cx: 200, cy: 150, z: 1.1, gods: 0, offer: 0, v: 440, mask: 1, panic: 0, cross: 0, call: 0 };
const START = {
  bed: { cx: 250, cy: 160, z: 1.3 },
  grove: G,
  g1: { ...G, who: 1 }, g2: { ...G, who: 2 }, g3: { ...G, who: 3 }, g4: { ...G, who: 4 }, g5: { ...G, who: 5, rise: 1 }, g9: { ...G, who: 9 }, g10: { ...G, who: 10 }, g13: { ...G, who: 13, rise: 1, fall: 1 }, gEnd: { ...G, who: 13, heads: 1, cx: 60, cy: 170, z: 1.6 },
  gRed: { ...G, who: 9, rise: 1, red: 1 },
  tree: TREE,
  ways: { cx: 60, cy: 172, z: 1.5 },
  mute: { ...TREE, x: 268, mute: 1, cx: 150, cy: 180, z: 1.6 },
  lecture: { cx: 200, cy: 160, z: 1.2, v: 440, done: 0 },
  ghosts: { cx: 200, cy: 160, z: 1.2, go: 0 },
  eight: { cx: 200, cy: 160, z: 1.2, v: 300, done: 0 },
  poor: { cx: 200, cy: 160, z: 1.2, x: 60, v: 440, bow: 0 },
  visit: { cx: 200, cy: 155, z: 1.1, x: 90 },
  bowl: BOWL,
  bowlIf: { ...BOWL, fill: 1 }, bowlGo: { ...BOWL, fill: 1, dark: 0.6 },
  woods: { cx: 200, cy: 160, z: 1.15, v: 440, turn: 0 },
  vessel: { cx: 200, cy: 170, z: 1.5, near: 0 },
  hoof: { cx: 130, cy: 160, z: 1.1 },
  woodsTurn: { cx: 200, cy: 160, z: 1.2, v: 318, turn: 0 },
  gods: { cx: 200, cy: 140, z: 1, v: 440, come: 0, mute: 0 },
  palm: { cx: 200, cy: 150, z: 1.2 },
  godsAsk: { cx: 200, cy: 140, z: 1.2, v: 330, come: 1, mute: 0 },
  two: { cx: 200, cy: 165, z: 1.2, v: 440, head: 0 },
  moon: { cx: 200, cy: 160, z: 1.2, reach: 0 },
  twoUp: { cx: 200, cy: 165, z: 1.3, v: 300, head: 0.5 },
  boys: { cx: 200, cy: 165, z: 1.2, v: 440, up: 0 },
  milk: MILK,
  heaven: { cx: 200, cy: 150, z: 1.1 },
  stream: { cx: 200, cy: 165, z: 1.3 },
  gate: { cx: 200, cy: 155, z: 1.1, v: 330, look: 0 },
  steps: { cx: 120, cy: 165, z: 1.3, x: 40 },
  jag: JAG,
  joy: { cx: 200, cy: 165, z: 1.2 },
  jagCall: { ...JAG, gods: 1, mask: 0, v: 304, cross: 1 },
  beg: { cx: 200, cy: 165, z: 1.3, bow: 0 },
  lamps: { cx: 200, cy: 165, z: 1.3 },
  dark: { cx: 200, cy: 150, z: 1, x: 0 },
  feast: { cx: 200, cy: 160, z: 1.1 },
  heart: { cx: 200, cy: 160, z: 1.3, spread: 0 },
  pearl: { cx: 200, cy: 165, z: 1.4, off: 0 },
  half: { cx: 200, cy: 165, z: 1.3, give: 0 },
  tower: { cx: 200, cy: 150, z: 1.1 },
  same: { cx: 200, cy: 150, z: 1.1 },
  alone: { cx: 270, cy: 170, z: 1.6, m: 0 },
};
export const BEATS = chain(START, [
  ['维摩诘躺在床上，心里想着', 'bed', 7, { cx: 262, cy: 170, z: 1.7 }],
  ['其实佛一直记着他', 'grove', 8, { cx: 214, cy: 150, z: 1.05 }],
  ['舍利弗，你去离车人', 'grove', 6, { rise: 1, bright: 1.3, cx: 180, cy: 158, z: 1.5 }],
  ['阿难吃了一惊', 'grove', 6, { shake: 1, bright: 1, cx: 222, cy: 158, z: 2.2 }],
  ['腰背挺得笔直', 'tree', 8, { x: 268, cx: 206, cy: 172, z: 1.6 }],
  ['走路的时候、躺着的时候', 'ways', 9, { cx: 330, cy: 176, z: 1.6 }],
  ['再也回不了他一句', 'mute', 5, { cx: 146, cy: 186, z: 2.5 }],
  ['佛又叫目犍连', 'g1', 5, { rise: 1, shake: 1, cx: 170, cy: 156, z: 1.9 }],
  ['讲得正起劲', 'lecture', 8, { v: 300, cx: 206, cy: 168, z: 1.4 }],
  ['像天空一样', 'ghosts', 9, { go: 1, cx: 200, cy: 156, z: 1.35 }],
  ['听的人里有八百个', 'eight', 7, { done: 1, cx: 176, cy: 172, z: 1.55 }],
  ['第三个是大迦叶', 'poor', 7, { x: 128, cx: 156, cy: 172, z: 1.55 }],
  ['维摩诘在街上拦住了他', 'poor', 7, { v: 226, cx: 184, cy: 164, z: 1.9 }],
  ['大迦叶没有生气', 'poor', 6, { bow: 1, cx: 150, cy: 176, z: 2.4 }],
  ['走进了维摩诘的家', 'visit', 6, { x: 214, cx: 220, cy: 160, z: 1.4 }],
  ['维摩诘接过他的钵', 'bowl', 7, { fill: 1, cx: 214, cy: 176, z: 2 }],
  ['所有的魔都是你的同伙', 'bowlIf', 8, { ifs: 1, dark: 0.5, cx: 200, cy: 150, z: 1.2 }],
  ['须菩提眼前一片漆黑', 'bowlIf', 6, { ifs: 0, dark: 1, cx: 172, cy: 160, z: 2.1 }],
  ['转身就想走', 'bowlGo', 5, { go: 1, cx: 150, cy: 168, z: 1.4 }],
  ['别被这些字句吓到', 'bowlGo', 8, { go: 0.3, dark: 0, hand: 1, cx: 190, cy: 172, z: 2 }],
  ['富楼那最会讲法', 'woods', 6, { cx: 170, cy: 170, z: 1.45 }],
  ['别把粗劣的饭食', 'vessel', 7, { near: 1, cx: 200, cy: 176, z: 2 }],
  ['别把大海灌进牛蹄印里', 'hoof', 9, { cx: 252, cy: 184, z: 1.6 }],
  ['那些比丘忽然想起', 'woodsTurn', 8, { turn: 1, cx: 214, cy: 172, z: 1.55 }],
  ['六个人了', 'g5', 5, { back: 1, cx: 246, cy: 162, z: 2.1 }],
  ['一万个天神带着光', 'gods', 8, { come: 1, cx: 200, cy: 130, z: 1.05 }],
  ['他看这整个世界', 'palm', 8, { cx: 200, cy: 150, z: 1.6 }],
  ['先恭恭敬敬行了礼', 'godsAsk', 7, { v: 236, cx: 196, cy: 170, z: 1.7 }],
  ['那就什么也看不见', 'godsAsk', 6, { mute: 1, cx: 150, cy: 160, z: 2.5 }],
  ['优波离是最懂戒律的', 'two', 7, { cx: 170, cy: 176, z: 1.6 }],
  ['别搅乱他们的心', 'two', 6, { v: 290, cx: 226, cy: 170, z: 1.6 }],
  ['一切都像水里的月亮', 'moon', 8, { reach: 1, cx: 210, cy: 180, z: 1.6 }],
  ['优波离后来对他们说', 'twoUp', 6, { head: 1, cx: 180, cy: 174, z: 1.7 }],
  ['下一个是罗睺罗', 'boys', 7, { cx: 180, cy: 174, z: 1.5 }],
  ['正扳着手指头', 'boys', 8, { v: 318, cx: 216, cy: 172, z: 1.6 }],
  ['少年们说，父母不答应', 'boys', 7, { up: 1, cx: 240, cy: 170, z: 1.4 }],
  ['到底还是叫到他了', 'g9', 6, { rise: 1, bright: 1.3, cx: 240, cy: 156, z: 2.1 }],
  ['天刚亮，他就拿着钵', 'milk', 7, { cx: 186, cy: 160, z: 1.35 }],
  ['维摩诘正从街上走过来', 'milk', 6, { v: 246, cx: 214, cy: 166, z: 1.7 }],
  ['够了，尊者阿难', 'milk', 6, { ask: 1, cx: 216, cy: 156, z: 2.1 }],
  ['悄悄地、快点走吧', 'milk', 5, { low: 1, cx: 226, cy: 150, z: 2.7 }],
  ['阿难抱着空钵', 'milk', 6, { v: 440, ask: 0, low: 0, cx: 176, cy: 162, z: 2.5 }],
  ['空中有一个声音说', 'milk', 9, { sky: 1, milk: 1, cx: 170, cy: 140, z: 1.15 }],
  ['耳朵还是红的', 'gRed', 7, { heads: 1, rise: 1, cx: 170, cy: 164, z: 1.35 }],
  ['佛转向菩萨们', 'g10', 7, { rise: 1, bright: 1.2, cx: 262, cy: 160, z: 1.4 }],
  ['弥勒也不敢去', 'heaven', 7, { cx: 206, cy: 158, z: 1.35 }],
  ['现在的一刻也留不住', 'stream', 8, { cx: 206, cy: 178, z: 1.8 }],
  ['两个人在城门口碰上', 'gate', 7, { v: 246, cx: 208, cy: 170, z: 1.6 }],
  ['光严往他身后看', 'gate', 7, { look: 1, cx: 330, cy: 170, z: 1.4 }],
  ['布施是道场', 'steps', 9, { x: 290, cx: 236, cy: 172, z: 1.35 }],
  ['忽然满天都是音乐', 'jag', 7, { gods: 1, cx: 200, cy: 156, z: 1.15 }],
  ['请从我这里收下', 'jag', 6, { offer: 1, cx: 156, cy: 166, z: 1.8 }],
  ['这时候维摩诘走了过来', 'jag', 7, { v: 304, offer: 0, mask: 0, cx: 214, cy: 164, z: 1.5 }],
  ['魔王慌了', 'jag', 7, { panic: 1, cx: 190, cy: 166, z: 2.1 }],
  ['维摩诘教她们另一种快乐', 'joy', 7, { cx: 200, cy: 174, z: 1.5 }],
  ['魔王来叫她们', 'jagCall', 6, { call: 1, cx: 236, cy: 166, z: 1.45 }],
  ['魔王只好去求维摩诘', 'beg', 6, { bow: 1, cx: 200, cy: 172, z: 1.8 }],
  ['从一盏油灯点燃', 'lamps', 9, { cx: 200, cy: 168, z: 1.5 }],
  ['每个人心里都点着一盏灯', 'dark', 8, { x: 120, cx: 200, cy: 156, z: 1.15 }],
  ['摆开了大布施', 'feast', 7, { cx: 210, cy: 170, z: 1.4 }],
  ['你这财物的祭祀有什么用', 'heart', 8, { spread: 1, cx: 200, cy: 158, z: 1.2 }],
  ['摘下脖子上值十万', 'pearl', 7, { off: 1, cx: 200, cy: 172, z: 2 }],
  ['把项链分成两半', 'half', 8, { give: 1, cx: 190, cy: 176, z: 1.8 }],
  ['变成了一座楼阁', 'tower', 8, { cx: 200, cy: 124, z: 1.2 }],
  ['给佛，给乞丐', 'same', 7, { cx: 200, cy: 160, z: 1.35 }],
  ['一颗熟透的果子掉在草地上', 'g13', 6, { rise: 0, heads: 1, cx: 200, cy: 150, z: 0.98 }],
  ['阿难看看左边', 'gEnd', 7, { cx: 214, cy: 164, z: 1.9 }],
  ['那个病人还在城里躺着', 'alone', 9, { m: 1, cx: 200, cy: 150, z: 1.05 }],
]);

const EXTRA = {
  mara: { ...BC_FOLK.mara, far: '#5d4460' },
  ghost: { skin: '#c9cdf0', far: '#b4b9e6', hair: '#a9aee0', top: '#dfe2fa', cloth: '#dfe2fa', shade: '#bcc1ea', sash: '#f4f2ff', edge: '#f4f2ff', gown: 1 },
  cook: { skin: '#a26a44', hair: '#241b20', top: null, cloth: '#e8dcc2', shade: '#c9ba98', sash: '#c25b3a', edge: '#e8d3a0', turban: '#fdf3de' },
};
const sets = (K) => {
  const { g } = K, S = vimalaStage(K, EXTRA), { poly, limb, box, oval, glow, fade, put, lens, person, cam, u1, curve, shape, flat, sky, buddha, bodhi, seated, mango, bowl } = S;
  const moving = (p, B, k, e = 1.5) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  /** 维摩诘：走过来，停下说话 */
  const vim = (x, now, walk, o = {}) => person('vimala', x, 238, { face: -1, step: walk ? now * 5.4 : null, h1: walk ? undefined : [27, -58 - Math.sin(now * 1.9) * 3], breath: Math.sin(now) * 0.5, ...o });
  const cloud = (x, y, k, a = 0.95, c = '255,252,244') => put(x, y, k, () => { const q = `rgba(${c},${a})`; oval(0, 0, 46, 11, q); oval(-15, -8, 21, 13, q); oval(11, -12, 24, 17, q); oval(29, -3, 17, 9, q); });
  const beads = (pts, r = 2.6) => pts.forEach(([x, y], n) => { oval(x, y, r, r, '#fffdf4'); oval(x + r * 0.25, y + r * 0.25, r * 0.6, r * 0.6, n % 4 ? '#eadfc8' : '#f0c25c'); });
  /** 垂下来的一串珍珠：两端 a、b，垂多深 */
  const string = (a, b, sag, m = 11, r) => beads(Array.from({ length: m }, (_, i) => { const u = i / (m - 1); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 4 * u * (1 - u) * sag]; }), r);
  const food = (x, y, k) => put(x, y, k, () => { for (const [u, v, r, c] of [[-6, -12, 6, '#fffdf4'], [5, -12, 6, '#f2c25a'], [0, -16, 6, '#fffaf0'], [8, -15, 3.6, '#e8873c'], [-7, -16, 3.4, '#7fae5c']]) oval(u, v, r, r * 0.8, c); });

  // ── 芒果林：叫到谁，谁站起来 ──
  const grove = ({ s, now, p }) => {
    const v = cam(p, now), w = WHO[Math.round(p.who)], H = p.heads; S.amra(v, now, { bright: p.bright, time: p.dusk > 0.5 ? 'dusk' : 'day' });
    lens(v, 1, () => {
      const row = ['shariputra', 'mulian', 'kashyapa', 'subhuti', 'purna', 'katyayana', 'aniruddha', 'upali', 'rahula'].filter((q) => q !== w);
      row.slice(0, 7).forEach((q, i) => seated(q, [-128, -82, -36, 10, 56, 102, 186][i], 240 + (i % 2) * 5, { face: 1, nod: 0.02 + 0.42 * H + 0.03 * Math.sin(now + i), h1: [15, -15], breath: Math.sin(now + i) * 0.5 }));
      const up = p.rise, sh = p.shake * Math.sin(now * 4.2) * 0.13;
      if (w === 'maitreya' || w === 'jagat') bodhi(146, lerp(196, 164, up), now, { c: w, r: 12 });
      else if (w !== 'ananda') person(w, 146, 240, { sit: 1 - up, seat: 9, legs: up < 0.5 ? 'cross' : 'front', lean: 0.12 * up, nod: 0.14 * up + sh + 0.4 * H * (1 - up), h1: up > 0.4 ? [20, -64] : [15, -15], h2: up > 0.4 ? [19, -62] : undefined });
      const me = w === 'ananda', ax = lerp(238, 222, p.back); person('ananda', ax, 238, { face: me || p.back > 0.02 || H < 0.5 ? (me ? 1 : p.back > 0.02 ? 1 : -1) : Math.sin(now * 1.2) > 0 ? 1 : -1, step: p.back > 0.04 && p.back < 0.96 ? -now * 4 : null, lean: me ? 0.14 : -0.02, nod: me ? 0.2 : H > 0.5 ? 0.1 : 0, h1: me ? [20, -64] : p.shake > 0.5 ? [11, -80] : undefined, h2: me ? [19, -62] : undefined, breath: Math.sin(now * 1.4) * 0.6 }); if (p.red > 0.5) oval(ax + 2, 238 - 88, 3.4, 3.4, 'rgba(226,96,76,.6)');
      // 静下来的时候，一颗熟透的芒果掉在草地上
      if (p.fall) { const u = cl((s - 1.4) / 0.7), b = s > 2.1 ? Math.abs(Math.sin((s - 2.1) * 6)) * 9 * Math.exp(-(s - 2.1) * 2.6) : 0; oval(204, lerp(118, 247, u * u) - b, 6.4, 8.4, '#f0b03c', 0.3 + u * 1.2); oval(202, lerp(118, 247, u * u) - b - 2, 2.4, 3.2, '#fbd98a', 0.3 + u * 1.2); }
    });
  };
  // ── 床 ──
  const own = {
    bed({ now, p }) { const v = cam(p, now); S.room(v, now, { bedO: { nod: 0.1 } }); },
    /** 舍利弗树下静坐 */
    tree({ now, p, B }) { const v = cam(p, now), m = moving(p, B, 'x'); S.forest(v, now, { deep: 0.4 }); lens(v, 1, () => { mango(140, 234, 1.7, now); seated('shariputra', 146, 240, { lean: -0.03, nod: p.mute > 0.5 ? 0.34 : m ? 0 : -0.05, h1: [14, -14], h2: [11, -13] }); vim(p.x, now, m); }); },
    /** 行、住、坐、卧，心口都是同一点安稳的光 */
    ways({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { person('bhikkhu', 60, 238, { step: now * 4.6 }); person('bhikkhu2', 150, 238, { h1: [15, -44], h2: [13, -42] }); seated('bhikkhu3', 236, 240, { h1: [14, -14] }); oval(336, 240, 66, 6, '#c9b862'); S.sleeper('bhikkhu', 334, 238, 1, now, 1); for (const [x, y] of [[66, 172], [155, 172], [242, 200], [318, 226]]) { glow(x, y, 30, 0.85, '255,240,190'); oval(x, y, 3.4, 3.4, '#fffbe8'); } }); },
    /** 目犍连在街口讲法 */
    lecture({ now, p, B }) {
      const v = cam(p, now), m = moving(p, B, 'v'), d = p.done; S.market(v, now, { shift: 230, stalls: 0 });
      lens(v, 1, () => { const xs = d > 0.02 ? [150, 186, 222, 116] : [168, 204, 240, 132]; ['householder', 'woman', 'householder2', 'man'].forEach((w, i) => person(w, xs[i], 240 + (i % 2) * 4, { face: d > 0.4 ? 1 : -1, sit: 1, seat: 10, legs: 'cross', nod: -0.08, h1: d > 0.4 ? [20, -36] : undefined, h2: d > 0.4 ? [19, -34] : undefined })); person('mulian', 74, 238, { h1: d > 0.4 ? [12, -44] : [30, -62 - Math.sin(now * 3) * 9], h2: d > 0.4 ? undefined : [24, -46 + Math.sin(now * 3) * 6], nod: d > 0.4 ? 0.3 : -0.04 }); vim(p.v, now, m); });
    },
    /** 变出来的人给变出来的人讲法，风一来就散 */
    ghosts({ s, now, p }) {
      const v = cam(p, now), q = 0.6 * ramp(s, 4.2, 8); sky('pale', v, now, { hills: null }); lens(v, 1, () => { for (let n = 0; n < 9; n++) cloud(-160 + n * 92, 250 + (n % 2) * 9, 1.4); const A = [[84, 1, 0], [186, -1, 1], [226, -1, 1], [266, -1, 1], [306, -1, 1]]; fade(1 - q, () => { glow(200, 180, 190, 0.3, '190,196,250'); }); A.forEach(([x, f, sit], n) => { const a = 1 - 0.82 * ramp(q, n * 0.1, 0.2 + n * 0.1); fade(a, () => { person('ghost', x, 240, { face: f, sit, seat: 10, legs: sit ? 'cross' : 'front', h1: sit ? undefined : [30, -60 - Math.sin(now * 3) * 6] }); }); if (a < 0.98) for (let k = 0; k < 9; k++) { const u = u1(now * 0.32 + RN[k + n * 9]); oval(x - 18 + RN[k + n * 7] * 36 + u * 24, 232 - RN[k + n * 5] * 80 - u * 54, 2.6, 2.6, `rgba(200,206,246,${(1 - u) * (1 - q * 0.6)})`); } }); });
    },
    poor({ now, p, B }) { const v = cam(p, now), m = moving(p, B, 'x'), mv = moving(p, B, 'v'), b = p.bow; S.market(v, now, { poor: 1 }); lens(v, 1, () => { person('kashyapa', p.x, 238, { step: m ? now * 4.4 : null, lean: 0.1 + b * 0.26, nod: b * 0.24, h1: b > 0.4 ? [22, -60] : [22, -48], h2: b > 0.4 ? [21, -58] : [17, -45] }); if (b < 0.4) bowl(p.x + 23, 193, 0.75, 0); if (p.v > 380) person('poorwoman', 188, 238, { face: -1, h1: [22, -48], h2: [18, -46] }); else vim(p.v, now, mv); }); },
    visit({ now, p, B }) { const v = cam(p, now), m = moving(p, B, 'x'); S.manor(v, now); lens(v, 1, () => { person('subhuti', p.x, 238, { step: m ? now * 5 : null, h1: [21, -48], h2: [16, -46] }); bowl(p.x + 22, 194, 0.75, 0); }); },
    /** 那碗饭：端着不给，说「如果」 */
    bowl({ now, p }) {
      const v = cam(p, now), f = p.fill, q = p.go; S.room(v, now, { bed: 0, time: 'day' });
      lens(v, 1, () => { box(296, 200, 70, 7, '#a8693c', 2); for (const x of [304, 358]) limb([[x, 206], [x, 236]], '#8a5a34', 5); for (const [x, c] of [[312, '#fffdf4'], [332, '#f2c25a'], [352, '#e8873c']]) { bowl(x, 200, 0.62, 1); oval(x, 191, 7, 4, c); } if (p.dark > 0.02) { g.fillStyle = `rgba(14,8,34,${0.8 * p.dark})`; g.fillRect(-1600, -900, 3600, 2200); }
        if (p.ifs > 0.02) for (let n = 0; n < 6; n++) fade(p.ifs * 0.85, () => put(200 + (n - 2.5) * 50, 116 - Math.sin((n / 5) * Math.PI) * 30 + Math.sin(now + n) * 4, 0.9, () => { shape(n % 2 ? '#5f3a6e' : '#4a2f62', () => { g.moveTo(-15, 26); g.quadraticCurveTo(-21, -12, 0, -16); g.quadraticCurveTo(21, -12, 15, 26); g.quadraticCurveTo(8, 18, 4, 28); g.quadraticCurveTo(0, 18, -5, 28); g.quadraticCurveTo(-9, 18, -15, 26); }); oval(-5, -2, 2.4, 1.6, '#f2a0a8'); oval(6, -2, 2.4, 1.6, '#f2a0a8'); limb([[-9, -13], [-13, -23]], '#5f3a6e', 3); limb([[9, -13], [13, -23]], '#5f3a6e', 3); }));
        const sx = lerp(146, 78, q); person('subhuti', sx, 238, { face: q > 0.5 ? -1 : 1, step: q > 0.03 && q < 0.97 && p.hand < 0.02 ? now * 5 : null, lean: p.dark > 0.5 ? -0.12 : 0.02, nod: p.dark > 0.7 ? 0.24 : 0, h1: p.dark > 0.7 ? [11, -74] : p.hand > 0.5 ? [38, -52] : [20, -46], h2: p.dark > 0.7 ? [8, -70] : p.hand > 0.5 ? [33, -50] : undefined }); const vx = lerp(236, 200, p.hand); person('vimala', vx, 238, { face: -1, lean: 0.06 + 0.08 * p.hand, h1: [30, -54], h2: [25, -51], nod: 0.04 }); bowl(vx - 28, 190, 0.95, 1); if (f > 0.05) food(vx - 28, 190, 0.95 * f); });
    },
    /** 林子里的课 */
    woods({ now, p, B }) {
      const v = cam(p, now), m = moving(p, B, 'v'), t = p.turn; S.forest(v, now, { deep: 0.6 });
      lens(v, 1, () => { person('purna', 82, 238, { h1: t > 0.4 ? undefined : [30, -58 - Math.sin(now * 2.6) * 7], nod: t > 0.4 ? 0.16 : 0 }); [['bhikkhu', 158], ['bhikkhu2', 200], ['bhikkhu3', 242]].forEach(([w, x], i) => { if (t > 0.3) glow(x, 206, 40, 0.8 * t); seated(w, x, 241 + (i % 2) * 4, { face: t > 0.45 ? 1 : -1, nod: t > 0.45 ? 0.16 : -0.05, h1: t > 0.45 ? [20, -36] : [14, -14], h2: t > 0.45 ? [19, -34] : undefined }); }); if (p.v < 430) vim(p.v, now, m); });
    },
    /** 宝器：一只手正要把馊了的饭倒进去 */
    vessel({ s, now, p }) {
      const v = cam(p, now), d = ramp(s, 1, 2.6) - 0.5 * ramp(s, 4, 5.4); S.room(v, now, { bed: 0, empty: 1, time: 'dusk' }); lens(v, 1, () => { box(140, 214, 120, 8, '#8a5a34', 2); for (const x of [150, 250]) limb([[x, 221], [x, 242]], '#6d452a', 6); glow(200, 184, 100, 0.8); put(200, 214, 1.3, () => { shape('#e8b84a', () => { g.moveTo(-32, -38); g.bezierCurveTo(-32, -10, -16, -7, -8, -5); g.lineTo(-13, 0); g.lineTo(13, 0); g.lineTo(8, -5); g.bezierCurveTo(16, -7, 32, -10, 32, -38); }); oval(0, -38, 32, 6.4, '#fff2c4'); oval(0, -37.4, 27, 4.4, '#a8702c'); for (let n = -2; n <= 2; n++) put(n * 11, -23 + Math.abs(n) * -1.5, 1, () => poly([[-4, 0], [0, -6], [4, 0], [0, 6]], ['#7fd6e0', '#c2413c', '#8a62a8', '#c2413c', '#7fd6e0'][n + 2])); limb([[-24, -12], [24, -12]], '#fbe09a', 1.6); }); const y = lerp(96, 124, d); put(258, y, 1.15, () => { limb([[70, -16], [24, -4]], '#c46a3a', 17); limb([[34, -7], [8, 2]], '#9a633f', 10); put(-6, 6, 1, () => { shape('#8a6a4a', () => { g.moveTo(-20, -8); g.quadraticCurveTo(-16, 8, 0, 8); g.quadraticCurveTo(16, 8, 20, -8); }); for (const [x, y2, c] of [[-11, -9, '#8f8a5a'], [-2, -12, '#7a7048'], [8, -9, '#9a8f64'], [13, -8, '#6f6a48']]) oval(x, y2, 7, 4.6, c); }, -0.3 - 0.2 * d); }); for (let n = 0; n < 3; n++) { const t = now * 3 + n * 2; oval(250 + Math.cos(t) * 24, y - 14 + Math.sin(t * 1.3) * 10, 1.6, 1.2, '#3a2f2a'); } });
    },
    /** 大海要灌进一个牛蹄印；天上有太阳，草里有几只萤火虫 */
    hoof({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { hills: null, sun: [70, 96, 22] }); lens(v, 1, () => { flat(206, '#8a7458'); const w = Math.sin(now * 1.1) * 7; shape('#2f7f9a', () => { g.moveTo(-1600, 150); for (let x = -1600; x < 90; x += 40) g.quadraticCurveTo(x + 20, 140 + Math.sin(now + x) * 5, x + 40, 150); g.bezierCurveTo(130, 96, 204 + w, 88, 222 + w, 140); g.bezierCurveTo(200 + w, 120, 172, 134, 178, 186); g.quadraticCurveTo(180, 226, 196, 246); g.lineTo(140, 500); g.lineTo(-1600, 500); }); shape('#58aebf', () => { g.moveTo(96, 168); g.bezierCurveTo(130, 116, 190 + w, 100, 214 + w, 130); g.bezierCurveTo(186 + w, 116, 150, 130, 150, 190); g.quadraticCurveTo(130, 190, 96, 168); }); oval(206 + w, 132, 17, 9, '#f4fbf6'); for (let n = 0; n < 9; n++) oval(206 + w + Math.cos(n * 0.8) * 16, 132 + Math.sin(n * 0.8) * 9, 6, 5, '#f4fbf6'); for (let n = 0; n < 6; n++) curve('rgba(226,246,246,.6)', 2, () => { const x = -140 + n * 44, y = 172 + (n % 3) * 18; g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 6, x + 30, y); }); put(268, 238, 1, () => { oval(0, 0, 27, 12, '#6d5640'); for (const d of [-1, 1]) shape('#33261f', () => { g.moveTo(d * 2, -8); g.quadraticCurveTo(d * 21, -9, d * 19, 2); g.quadraticCurveTo(d * 13, 10, d * 3, 7); }); oval(0, 6, 15, 2, 'rgba(120,190,205,.7)'); }); for (let n = 0; n < 8; n++) { const x = 326 + n * 13; limb([[x, 246], [x + 4, 212 - RN[n] * 16]], '#5f7a4e', 2.6); } for (let n = 0; n < 4; n++) { const x = 330 + n * 24 + Math.sin(now * 0.9 + n) * 9, y = 196 - n % 2 * 18 + Math.sin(now * 1.3 + n * 2) * 7, a = 0.5 + 0.5 * Math.sin(now * 2 + n * 1.7); glow(x, y, 13, a, '214,250,140'); oval(x, y, 1.8, 1.8, `rgba(240,255,190,${0.4 + a * 0.6})`); } });
    },
    /** 阿那律和一万个天神 */
    gods({ now, p, B }) { const v = cam(p, now), c = p.come, m = moving(p, B, 'v'); S.wild(v, now, { time: 'night' }); lens(v, 1, () => { S.devas(200, lerp(-40, 52, c), c, now, 9, 44); if (c > 0.02) { const y = lerp(80, 232, c); glow(248, y - 50, 110, 0.7 * c, '255,240,206'); if (p.v > 420) { for (const [u, w] of [[-20, 22], [16, 24], [0, 30]]) oval(262 + u, y + 5, w, 7, 'rgba(255,252,244,.94)'); person('brahma', 262, y, { face: -1, h1: [20, -62], h2: [19, -60], nod: 0.12 }); } else { for (const [u, w] of [[-20, 22], [16, 24], [0, 30]]) oval(316 + u, y + 5, w, 7, 'rgba(255,252,244,.94)'); person('brahma', 316, y, { face: -1 }); } } person('aniruddha', 130, 238, { nod: p.mute ? 0.3 * p.mute : p.v > 420 ? -0.14 : 0, h1: p.mute > 0.4 ? [11, -72] : undefined }); if (p.v < 420) vim(p.v, now, m, m ? {} : p.mute < 0.3 ? { lean: 0.34, nod: 0.24, h1: [22, -56], h2: [21, -54] } : {}); }); },
    /** 掌心里一颗小圆果，果子上有山有海 */
    palm({ now, p }) { const v = cam(p, now); sky('late', v, now, { hills: null }); lens(v, 1, () => { glow(200, 132, 110, 0.7, '200,226,255'); put(200, 206, 1.15, () => { limb([[-120, 66], [-66, 26]], '#cf9a5c', 40); limb([[-84, 40], [-46, 14]], '#b57c55', 26); shape('#b57c55', () => { g.moveTo(-60, 4); g.quadraticCurveTo(-30, -20, 14, -18); g.lineTo(70, -26); g.quadraticCurveTo(82, -24, 74, -15); g.lineTo(40, -6); g.lineTo(84, -10); g.quadraticCurveTo(94, -6, 84, 1); g.lineTo(42, 7); g.lineTo(76, 8); g.quadraticCurveTo(84, 13, 74, 18); g.lineTo(34, 22); g.quadraticCurveTo(-14, 36, -56, 32); }); shape('#c98f66', () => { g.moveTo(-34, 0); g.quadraticCurveTo(-28, -34, -10, -42); g.quadraticCurveTo(-2, -42, -4, -34); g.quadraticCurveTo(-10, -20, -4, -8); }); }); const b = Math.sin(now) * 1.4; g.save(); g.beginPath(); g.arc(216, 142 + b, 34, 0, TAU); g.clip(); box(170, 100, 100, 90, '#8fd0d6'); box(170, 146 + b, 100, 50, '#3f93ac'); for (const [x, h] of [[196, 22], [214, 32], [234, 24]]) { poly([[x - 17, 148 + b], [x, 148 + b - h], [x + 17, 148 + b]], '#7b95b8'); poly([[x - 6, 148 + b - h * 0.64], [x, 148 + b - h], [x + 6, 148 + b - h * 0.64]], '#fbfaf2'); } oval(206, 153 + b, 32, 7, '#86b574'); for (let n = 0; n < 5; n++) box(194 + n * 7, 143 + b - (n % 2) * 3, 5, 8, n % 2 ? '#f0cfa0' : '#fbf0d6'); oval(236, 122 + b, 4.4, 4.4, '#fff3c8'); g.restore(); g.beginPath(); g.arc(216, 142 + b, 34, 0, TAU); g.strokeStyle = 'rgba(224,250,214,.9)'; g.lineWidth = 3; g.stroke(); limb([[216, 108 + b], [218, 99 + b]], '#6fae5c', 3); shape('#8cc27a', () => { g.moveTo(218, 100 + b); g.quadraticCurveTo(230, 88 + b, 242, 94 + b); g.quadraticCurveTo(232, 104 + b, 218, 100 + b); }); }); },
    /** 两个犯了戒的比丘 */
    two({ now, p, B }) { const v = cam(p, now), m = moving(p, B, 'v'), h = p.head; S.garden(v, now, { pondAt: null, hall: 0 }); lens(v, 1, () => { person('upali', 92, 238, { h1: h > 0.4 ? [26, -54] : [28, -60 - Math.sin(now * 2.4) * 6], nod: 0.1 }); [['bhikkhu2', 158], ['bhikkhu3', 204]].forEach(([w, x], i) => person(w, x, 240, { face: h > 0.6 ? -1 : h > 0.02 ? 1 : -1, sit: 1, seat: 15, lean: lerp(0.62, 0.06, h), nod: lerp(0.6, -0.12, h), h1: [lerp(24, 21, h), lerp(-14, -44, h)], h2: [lerp(20, 20, h), lerp(-12, -42, h)], breath: Math.sin(now + i) * 0.5 })); if (p.v < 430) vim(p.v, now, m); }); },
    /** 水里的月亮，一只手伸进去 */
    moon({ s, now, p }) { const v = cam(p, now), r = ramp(s, 1.2, 3.4); S.sky('night', v, now, { sun: [214, 34, 17], hills: ['#2a3a66', '#27385a'], y: 170 }); lens(v, 1, () => { box(-1600, 172, 3600, 700, '#1f3568'); limb([[-1600, 172], [1900, 172]], '#5f78b8', 2); for (let n = 0; n < 18; n++) { const x = -200 + RN[n] * 820, y = 182 + RN[n + 20] * 76; limb([[x, y], [x + 22, y]], 'rgba(140,166,226,.4)', 1.6); } glow(222, 214, 70, 0.6, '230,236,255'); for (let n = 0; n < 7; n++) { const y = 200 + n * 4.4, w = Math.sqrt(Math.max(0, 1 - ((n - 3) / 3.7) ** 2)) * 21, q = Math.sin(now * 2.6 + n * 1.2) * lerp(1, 10, r); oval(222 + q, y, w, 2.5, '#f3eedb'); } person('bhikkhu2', 120, 246, { sit: 1, seat: 14, lean: 0.44, nod: 0.3, h1: [lerp(34, 60, r), lerp(-20, -22, r) + r * 4], h2: [28, -14] }); S.rock(96, 250, 1.2, '#46507e', '#39426c'); if (r > 0.6) for (let n = 0; n < 3; n++) { const u = u1(now * 0.7 + n / 3); oval(184 + n * 4, 232 + u * 14, 1.6, 2.4, `rgba(214,228,255,${1 - u})`); } }); },
    /** 罗睺罗和一群少年 */
    boys({ now, p, B }) { const v = cam(p, now), m = moving(p, B, 'v'), u = p.up; S.garden(v, now, { pondAt: 470 }); lens(v, 1, () => { person('rahula', 98, 238, { h1: u > 0.4 ? [14, -44] : [24, -60], h2: u > 0.4 ? undefined : [22 + Math.sin(now * 4) * 2, -57], nod: 0.14 }); [['licchavi', 158], ['licchavi2', 196], ['licchavi3', 232], ['licchavi4', 268]].forEach(([w, x], i) => person(w, x, 238 + (i % 2) * 5, { k: 0.86, face: p.v < 400 && (u > 0.3 || i > 1) ? 1 : -1, h1: u > 0.4 ? [20, -64] : i === 1 ? [26, -60] : undefined, h2: u > 0.4 ? [19, -62] : undefined, breath: Math.sin(now + i) * 0.6 })); if (p.v < 430) vim(p.v, now, m); }); },
    /** 求牛奶的早晨 */
    milk({ now, p, B }) {
      const v = cam(p, now), m = moving(p, B, 'v'), q = p.sky; S.market(v, now, { time: 'dawn', stalls: 0, shift: 300 });
      lens(v, 1, () => { box(16, 82, 132, 148, '#fbeed2'); box(122, 82, 26, 148, '#dcc49a'); S.vault(8, 156, 82, 24, '#a8404a', '#842c38'); S.arch(78, 230, 26, 92, '#6d3f3a'); if (p.milk > 0.4) S.arch(78, 230, 24, 88, '#ffdc9a'); limb([[34, 230], [122, 230]], '#c9873a', 5); for (const x of [28, 128]) box(x - 4, 104, 8, 126, '#f0c25c'); if (q > 0.02) { poly([[140, -300], [240, -300], [226, 520], [120, 520]], `rgba(255,240,196,${0.42 * q})`); glow(186, 20, 130, 0.7 * q, '255,240,200'); } const ax = 176; if (p.milk > 0.4) { person('servant', 118, 238, { lean: 0.12, h1: [36, -66], h2: [30, -58] }); put(154, 172, 1, () => { oval(0, 0, 9, 11, '#b8652f'); box(-4, -15, 8, 7, '#92481c', 1); }, 1.1); limb([[165, 174], [166, 186]], '#ffffff', 3); }
        const f = p.milk > 0.4 ? -1 : p.v < 400 && !m ? 1 : p.v < 330 ? 1 : -1, sad = p.v > 300 && B.p.v > 400 && q < 0.5; person('ananda', ax, 238, { face: sad ? 1 : f, nod: q > 0.4 ? -0.2 : sad ? 0.42 : p.ask * 0.1, lean: sad ? 0.1 : 0, h1: [sad ? 14 : 20, -52], h2: [sad ? 11 : 16, -50], breath: Math.sin(now * 1.4) * 0.7 }); const bx = ax + (sad ? 14 : 20) * (sad ? 1 : f); bowl(bx, 190, 0.8, p.milk); if (sad) oval(ax + 11, 144, 4.4, 3.4, 'rgba(226,96,76,.32)');
        if (p.v < 430) vim(p.v, now, m, m ? { face: B.p.v > 400 ? 1 : -1 } : p.low > 0.3 ? { lean: 0.24, h1: [11, -80], h2: [30, -62] } : p.ask > 0.3 ? { h1: [34, -74 + Math.sin(now * 5) * 4] } : {}); });
    },
    /** 兜率天：弥勒的光给天神们讲课 */
    heaven({ now, p }) { const v = cam(p, now); sky('dawn', v, now, { hills: null }); lens(v, 0.5, () => { S.mansion(90, 214, 0.9, { floors: 2 }); S.mansion(320, 214, 1, { floors: 3 }); for (let n = 0; n < 8; n++) cloud(-200 + n * 110, 218 + (n % 2) * 9, 1.3, 0.9); }); lens(v, 1, () => { for (let n = 0; n < 9; n++) cloud(-160 + n * 92, 252 + (n % 2) * 8, 1.5); bodhi(120, 150, now, { c: 'maitreya', r: 15 }); [['nymph', 178], ['nymph4', 214], ['nymph3', 248]].forEach(([w, x], i) => person(w, x, 244, { face: -1, sit: 1, seat: 10, legs: 'cross', nod: -0.06, h1: [18, -34], h2: [17, -32], breath: Math.sin(now + i) * 0.5 })); person('vimala', 306, 242, { face: -1, h1: [30, -62 - Math.sin(now * 1.8) * 4] }); }); },
    /** 溪水：过去的漂走了，未来的还没到，捧起来的漏掉了 */
    stream({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'day' }); lens(v, 1, () => { S.river(226, 70, now); for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.06), x = 460 - u * 520; put(x, 240 + (n % 3) * 9 + Math.sin(now * 2 + n) * 1.4, 1, () => { oval(0, 0, 8, 3.6, n % 2 ? '#f2a7b0' : '#fdf3de'); oval(3, -1, 3, 1.4, '#f3b84a'); }, Math.sin(now + n) * 0.3); } S.rock(168, 236, 1.3); person('man', 176, 226, { sit: 1, seat: 14, lean: 0.36, nod: 0.3, h1: [44, -34], h2: [38, -31] }); oval(219, 191, 9, 3, '#a5dfe8'); for (let n = 0; n < 5; n++) { const u = u1(now * 0.9 + n / 5); oval(214 + (n % 3) * 5, 194 + u * u * 36, 1.7, 2.8, `rgba(196,238,246,${1 - u * 0.6})`); } }); },
    gate({ now, p, B }) { const v = cam(p, now), m = moving(p, B, 'v'); S.vaishali(v, now, { folk: 0 }); lens(v, 1, () => { poly([[-1500, 244], [1900, 244], [1900, 270], [-1500, 270]], '#ecd2a0'); for (let n = 0; n < 14; n++) oval(270 + n * 26, 250 + (n % 2) * 9, 5, 2, '#cfae78'); person('guangyan', 168, 252, { lean: 0.24 * p.look, h1: p.look > 0.4 ? [16, -84] : [20, -62], h2: p.look > 0.4 ? undefined : [19, -60] }); person('vimala', p.v, 252, { face: -1, step: m ? now * 5 : null, h1: m ? undefined : [22, -54], breath: Math.sin(now) * 0.5 }); }); },
    /** 每一步落下的地方都亮起来 */
    steps({ now, p, B }) { const v = cam(p, now), m = moving(p, B, 'x'); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { glow(330, 170, 100, 0.8, '255,232,160'); S.tree(330, 236, 1.5); S.grass(330, 238, 0.9); for (let x = 40; x < p.x - 4; x += 30) { glow(x, 240, 17, 0.9); put(x, 243, 0.7, () => S.lotus(0, 0, 0.8)); } person('vimala', p.x, 238, { step: m ? now * 5 : null }); person('poorman', 132, 226, { k: 0.9, face: 1, h1: [18, -58], h2: [17, -56], nod: 0.1 }); }); },
    /** 持世的住处：假帝释带来一万二千天女 */
    jag({ now, p, B }) {
      const v = cam(p, now), m = moving(p, B, 'v'), gd = p.gods, k = p.panic, mk = p.mask > 0.5; S.garden(v, now, { pondAt: null, hall: 0, time: 'day' });
      lens(v, 1, () => { S.leafhut(44, 234, 1.5); bodhi(96, 178, now, { c: 'jagat', r: 13 }); for (let n = 0; n < 12; n++) { const x = 250 + n * 22 + lerp(300, 0, gd), y = 116 - (n % 3) * 15 + Math.sin(now + n) * 3; oval(x, y + 13, 14, 4, 'rgba(255,252,246,.85)'); S.mini(x, y + 12, 0.52, [4, 1, 2, 1][n % 4]); }
        const cr = p.cross; [['nymph', 234, 350], ['nymph2', 266, 382], ['nymph3', 346, 414], ['nymph4', 378, 446]].forEach(([w, x, x2], i) => { const X = lerp(x + lerp(320, 0, gd), x2, cr); person(w, X, 234 + (i % 2) * 5, { k: 0.95, face: cr > 0.5 ? (i % 2 ? 1 : -1) : -1, nod: cr > 0.5 ? 0.04 : 0, h1: i === 0 && !cr ? [20, -58] : cr > 0.5 ? [18, -56] : undefined, h2: cr > 0.5 ? [17, -54] : undefined, step: gd < 0.97 ? now * 5 + i : null, breath: Math.sin(now + i) * 0.6 }); }); if (gd > 0.5 && mk) put(249, 180, 0.62, () => S.harp(0, 0, 1, -1));
        const x = lerp(190, 200, p.call) + lerp(320, 0, gd) + k * Math.sin(now * 19) * 2, a = k > 0.4 ? 0.5 + 0.5 * Math.abs(Math.sin(now * 2.4)) : 1; if (!mk) glow(x, 180, 80, 0.6, '150,70,150'); if (a < 0.98) for (let n = 0; n < 8; n++) { const u = u1(now * 0.8 + RN[n]); oval(x - 18 + RN[n + 9] * 36, 236 - u * 104, 3.4, 3.4, `rgba(150,90,170,${0.7 * (1 - u)})`); } person(mk ? 'shakra' : 'mara', x, 238, { face: p.call > 0.3 || k > 0.3 ? 1 : -1, step: gd < 0.97 ? now * 5 : null, lean: k > 0.3 ? -0.14 : p.offer * 0.12, h1: k > 0.3 ? [16, -84] : p.call > 0.3 ? [36, -72 - Math.sin(now * 5) * 6] : p.offer > 0.4 ? [32, -58] : [18, -60], h2: k > 0.3 ? [24, -76] : p.offer > 0.4 ? [-24, -62] : p.call > 0.3 ? undefined : [17, -58] }); if (p.v < 430) person('vimala', p.v, 242, { face: -1, step: m ? now * 5 : null, h1: m ? undefined : p.call > 0.3 ? undefined : [36, -60] }); });
    },
    joy({ now, p }) { const v = cam(p, now); S.garden(v, now, { pondAt: 340, hall: 0 }); lens(v, 1, () => { person('vimala', 200, 238, { sit: 1, seat: 11, legs: 'cross', face: Math.sin(now * 0.7) > 0 ? 1 : -1, h1: [25, -36 - Math.sin(now * 1.8) * 5] }); [['nymph', 92, 1], ['nymph2', 134, 1], ['nymph3', 262, -1], ['nymph4', 304, -1]].forEach(([w, x, f], i) => person(w, x, 241 + (i % 2) * 4, { face: f, sit: 1, seat: 10, legs: 'cross', nod: 0.05 * Math.sin(now * 1.4 + i), h1: i % 2 ? [22, -40 + Math.sin(now * 2 + i) * 3] : [18, -34], h2: [17, -32] })); for (const [x, y] of [[92, 170], [134, 172], [262, 170], [304, 172]]) glow(x, y + 24, 30, 0.45); }); },
    beg({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'day', pondAt: null, hall: 0 }); lens(v, 1, () => { glow(140, 200, 80, 0.5, '150,70,150'); person('mara', 140, 240, { sit: p.bow, seat: 17, lean: 0.36 * p.bow, nod: 0.24 * p.bow, h1: [26, lerp(-60, -44, p.bow)], h2: [25, lerp(-58, -42, p.bow)] }); person('vimala', 234, 238, { face: -1, h1: [30, -52 - Math.sin(now * 1.4) * 2] }); [['nymph', 290], ['nymph2', 322], ['nymph3', 354]].forEach(([w, x], i) => person(w, x, 236 + (i % 2) * 4, { k: 0.95, face: -1, nod: 0.1 })); }); },
    /** 一盏灯点着许多盏 */
    lamps({ s, now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'night', pondAt: null, hall: 0, fall: 0 }); lens(v, 1, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 16; n++) { const on = ramp(s, 4.4 + r * 0.7 + RN[n + r * 16] * 0.8, 5.4 + r * 0.7 + RN[n + r * 16] * 0.8), x = -170 + n * 50 + r * 17, y = 212 - r * 13; if (on < 0.03) continue; oval(x, y, 1.7 - r * 0.2, 2.8 - r * 0.3, `rgba(255,232,170,${on})`); if (n % 3 === r) glow(x, y, 20, 0.6 * on); } const L = [['vimala', 200, 1], ['nymph', 152, -1], ['nymph2', 248, 1], ['nymph3', 108, -1], ['nymph4', 292, 1]]; L.forEach(([w, x, f], i) => { const on = i ? ramp(s, 0.6 + i * 0.9, 1.4 + i * 0.9) : 1, lx = x + f * 21, ly = 186; if (on > 0.05) glow(x, 180, 70, 0.4 * on); person(w, x, 238, { face: f, h1: [21, -50], h2: [17, -48], nod: 0.14 }); S.oil(lx, ly + 2, 0.95, now, on); });  }); },
    /** 魔宫：暗紫色的大殿，她们带着光走进去 */
    dark({ now, p }) { const v = cam(p, now); sky('dark', v, now, { hills: null }); lens(v, 0.6, () => { for (let n = -6; n < 11; n++) { const x = n * 92; box(x, -200, 24, 430, '#3a2450'); box(x + 17, -200, 7, 430, '#2c1a40'); S.arch(x + 58, 214, 28, 130, '#1c1030'); } box(-1500, 30, 3400, 10, '#5f2f63'); }); lens(v, 1, () => { flat(224, '#2a1a3c'); limb([[-1500, 224], [1900, 224]], '#5f2f63', 3); const X = p.x; person('mara', 270 + X * 0.55, 238, { step: now * 4.6, nod: 0.24 }); [['nymph', 0], ['nymph2', 44], ['nymph3', 88], ['nymph4', 132]].forEach(([w, d], i) => { const x = 200 + X * 0.55 - d; glow(x, 190, 90, 0.5); person(w, x, 238, { step: now * 4.6 + i * 1.5 }); glow(x + 4, 178, 24, 1, '255,236,176'); oval(x + 4, 178, 4, 5.4, '#fff6d2'); }); }); },
    /** 七天的大布施 */
    feast({ now, p }) { const v = cam(p, now); S.manor(v, now); lens(v, 1, () => { box(176, 196, 104, 8, '#a8693c', 2); box(180, 204, 96, 34, '#c2513f'); for (const [x, c] of [[192, '#fffdf4'], [214, '#f2c25a'], [236, '#e8873c'], [260, '#c9a26a']]) { oval(x, 192, 12, 8, c); oval(x, 186, 7, 6, c); } person('sudatta', 302, 238, { face: -1, h1: [30, -58], h2: [22, -50] }); person('cook', 344, 236, { face: -1, h1: [26, -50], h2: [20, -48] }); bowl(320, 188, 0.7, 1); for (let n = 0; n < 24; n++) S.mini(-30 - n * 17, 234 + (n % 3) * 3, 0.86, [3, 10, 5, 13][n % 4]); [['poorman', 146], ['poorwoman', 108], ['oldman', 70], ['child', 38], ['farmer', 4]].forEach(([w, x], i) => person(w, x, 242, { k: w === 'child' ? 0.66 : 1, h1: i === 0 ? [28, -52] : [18, -44], h2: i === 0 ? [22, -50] : undefined, breath: Math.sin(now + i) * 0.6 })); }); },
    /** 一颗慈悲的心，一次就到了所有人那里 */
    heart({ s, now, p }) { const v = cam(p, now), q = ramp(s, 3, 6); S.manor(v, now, { time: 'dusk' }); lens(v, 1, () => { const F = [['poorman', 40], ['poorwoman', 78], ['oldman', 112], ['child', 324], ['farmer', 356], ['woman2', -2], ['man2', 396]]; if (q > 0.01) { glow(222, 180, 60 + 220 * q, 0.75); F.forEach(([, x]) => glow(x, 190, 34, q)); } F.forEach(([w, x], i) => person(w, x, 238 + (i % 2) * 5, { k: w === 'child' ? 0.66 : 0.96, face: x < 200 ? 1 : -1, nod: -0.1 * q })); person('sudatta', 168, 240, { h1: [22, -46] }); person('vimala', 222, 240, { face: -1, h1: [18, -58], h2: [15, -56] }); glow(210, 186, 24, 0.9); oval(207, 183, 4.4, 4.4, '#fffbe8'); }); },
    /** 摘下珍珠项链 */
    pearl({ now, p }) { const v = cam(p, now), o = p.off; S.manor(v, now); lens(v, 1, () => { person('sudatta', 158, 240, { lean: 0.14 * o, nod: 0.12 * o, h1: [lerp(8, 40, o), lerp(-78, -58, o)], h2: [lerp(4, 34, o), lerp(-76, -56, o)] }); const x = 158 + lerp(8, 40, o), y = 240 + lerp(-76, -57, o); glow(x, y + 8, 34, 0.8 * o, '255,250,232'); string([x - 9, y], [x + 9, y], lerp(10, 22, o), 13, 2.5); person('vimala', 254, 240, { face: -1, lean: -0.05, h1: [20, -70 + Math.sin(now * 3) * 2], h2: undefined }); }); },
    half({ now, p }) { const v = cam(p, now), q = p.give; S.manor(v, now); lens(v, 1, () => { person('sudatta', 330, 238, { face: -1, nod: 0.08 }); person('woman2', 48, 236, { k: 0.95, nod: -0.02 }); person('merchant', 12, 236, { k: 0.95, face: 1, h1: [10, -78] }); person('poorman', 124, 242, { sit: 1, seat: 15, lean: 0.14, nod: -0.16, h1: [38, -44], h2: [32, -41] }); person('vimala', 226, 240, { face: -1, lean: 0.22 * q, h1: [lerp(24, 56, q), lerp(-60, -54, q)], h2: [-22, -54] }); const x = 226 - lerp(24, 56, q), y = 240 + lerp(-59, -53, q); glow(x, y + 6, 32, 0.8, '255,250,232'); string([x - 7, y], [x + 7, y + 1], 14, 8, 2.5); string([243, 187], [254, 187], 14, 8, 2.5); }); },
    /** 远方的佛，头顶上一座珍珠楼阁 */
    tower({ s, now, p }) { const v = cam(p, now), q = ramp(s, 0.6, 4.4); sky('dawn', v, now, { hills: null }); lens(v, 0.4, () => { for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; poly([[200, 150], [200 + Math.cos(t) * 700, 150 + Math.sin(t) * 700], [200 + Math.cos(t + 0.1) * 700, 150 + Math.sin(t + 0.1) * 700]], 'rgba(255,246,214,.16)'); } }); lens(v, 1, () => { for (let n = 0; n < 9; n++) cloud(-160 + n * 92, 250 + (n % 2) * 9, 1.5); buddha(200, 186, now, { r: 20, bright: 1.3 }); fade(q, () => put(200, 134, 1, () => { const h = 62; box(-66, -6, 132, 8, '#fdf6e6', 2); box(-72, 2, 144, 5, '#f0c25c', 2); for (const x of [-54, -20, 20, 54]) { box(x - 4, -h, 8, h - 6, '#fffaf0'); beads(Array.from({ length: 7 }, (_, i) => [x, -h + 6 + i * 8]), 2.6); } shape('#f9dfe2', () => { g.moveTo(-76, -h); g.quadraticCurveTo(-42, -h - 14, -30, -h - 32); g.lineTo(30, -h - 32); g.quadraticCurveTo(42, -h - 14, 76, -h); }); shape('#d9ecf2', () => { g.moveTo(-34, -h - 32); g.quadraticCurveTo(-14, -h - 42, 0, -h - 62); g.quadraticCurveTo(14, -h - 42, 34, -h - 32); }); string([-76, -h], [-26, -h], 12, 9, 2.6); string([-25, -h], [25, -h], 12, 9, 2.6); string([26, -h], [76, -h], 12, 9, 2.6); oval(0, -h - 65, 5, 6, '#fff6d2'); })); for (let n = 0; n < 16; n++) { const u = cl(q * 1.5 - RN[n] * 0.4); if (u < 0.98) oval(lerp(60 + RN[n + 8] * 280, 200 + (RN[n + 30] - 0.5) * 120, u), lerp(250, 90 + RN[n + 40] * 40, u), 2.8, 2.8, '#fffdf4'); } }); },
    /** 两边一样亮：一边是佛，一边是那个乞丐 */
    same({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { hills: ['#8a5580', '#6f4872'], y: 214 }); lens(v, 1, () => { flat(236, '#6a4a5e'); for (const x of [110, 290]) { glow(x, 186, 110, 0.75, '255,224,150'); oval(x, 242, 46, 7, 'rgba(255,232,180,.5)'); } buddha(110, 184, now, { r: 19 }); person('poorman', 290, 240, { face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.02, h1: [15, -34], h2: [13, -32] }); string([91, 218], [129, 218], 12, 11, 2.6); string([272, 206], [290, 204], 12, 8, 2.6); person('vimala', 200, 240, { k: 0.94, h1: [30, -48], h2: [-30, -48], breath: Math.sin(now) * 0.6 }); }); },
    /** 病人还躺着；夜里的芒果林那头，有一点金橙色的光 */
    alone({ s, now, p }) { const v = cam(p, now), q = ramp(s, 3.6, 6.5); S.room(v, now, { time: 'day', bedO: { nod: 0.16 } }); lens(v, 1, () => { fade(q, () => { glow(128, 122, 60, 0.7, '255,176,92'); bodhi(134, 124, now, { c: 'manjushri', r: 6, seat: 0 }); }); }); },
  };
  for (const k of Object.keys(START)) if (START[k].who !== undefined) own[k] = grove;
  Object.assign(own, { mute: own.tree, eight: own.lecture, bowlIf: own.bowl, bowlGo: own.bowl, woodsTurn: own.woods, godsAsk: own.gods, twoUp: own.two, jagCall: own.jag });
  return own;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
