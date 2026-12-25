// 《创世记》第 26 章，「讲成故事」的写法：以撒一口井一口井地让，最后赶走他的人自己来求和，那天井里也出了水。
// 演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。以撒这边一直在左，基拉耳的人一直从右边来。父亲的手杖（弯头、蓝布）跟第 25 章同一根。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const dress = (f, cloth, shade, more = {}) => ({ ...f, cloth, top: cloth, shade, ...more });
const MORE = {
  abimelech: dress(FOLK.ninevehking, '#5a4a8a', '#43366c', { sash: '#e0a040', beard: '#3a2a22', skin: '#a26a44' }), phicol: dress(FOLK.soldier, '#4f6f7a', '#3a555f', { turban: '#c9a26a', sash: '#b8433a', beard: '#1d1518' }),
  adviser: dress(FOLK.elder, '#a8743f', '#855a2e', { sash: '#5a4a8a', wrap: '#e8d3a0', band: '#5a4a8a' }),
  phil: dress(FOLK.man, '#8a5a7a', '#6b4460', { sash: '#d9b060', turban: '#c9a4b8' }), phil2: dress(FOLK.man, '#6f5a8f', '#55456f', { sash: '#d9b060', hair: '#3a2a22', beard: '#3a2a22' }),
  muddy: dress(FOLK.servant, '#8a6846', '#6d5036', { skin: '#7d5638', sash: '#5d4430' }), muddy2: dress(FOLK.servant, '#94704c', '#75573a', { skin: '#85603f', sash: '#5d4430' }),
  wife1: dress(FOLK.woman, '#3f8f7a', '#2f6f5e', { sash: '#e0a040', wrap: '#f0c46a', band: '#b8433a' }), wife2: dress(FOLK.woman, '#c98a2c', '#a36e20', { sash: '#7a3f6a', wrap: '#b98ac0', band: '#7a3f6a' }),
};
const WELL = { cx: 200, cy: 160, z: 1.1, isaac: 0, foe: 0, row: 0, away: 0, sit: 0, look: 0, name: 0 };
const DIG = { cx: 200, cy: 170, z: 1, down: 0, water: 0 };
const BEER = { cx: 200, cy: 150, z: 1.1, light: 0, altar: 0, come: 0, meet: 0, hand: 0, run: 0, fear: 0 };
const START = {
  dry: { cx: 200, cy: 160, z: 1 }, south: { cx: 200, cy: 150, z: 1 }, trek: { cx: 200, cy: 150, z: 1.2 },
  gerar: { cx: 200, cy: 150, z: 1, pitch: 0 }, gerarNight: { cx: 170, cy: 150, z: 1.2, light: 0, up: 0, pitch: 0 },
  crowd: { cx: 200, cy: 160, z: 1.2, near: 0, say: 0 }, years: { cx: 200, cy: 160, z: 1.2, apart: 0 },
  window: { cx: 200, cy: 150, z: 1, near: 0 }, hall: { cx: 200, cy: 160, z: 1.1, point: 0, bow: 0, turn: 0 },
  field: { cx: 200, cy: 160, z: 1.1, grow: 0, sow: 1, foes: 0, king: 0 }, ripe: { cx: 200, cy: 160, z: 1.1, grow: 1, sow: 0, foes: 0, king: 0 },
  wealth: { cx: 200, cy: 150, z: 1.2 }, fill: { cx: 200, cy: 170, z: 1.3, heap: 0 }, valley: { cx: 200, cy: 150, z: 1.2, go: 0 },
  redig: { ...DIG }, dig: { ...DIG }, dig3: { ...DIG, down: 0.8 }, name: { cx: 200, cy: 180, z: 1.6 },
  esek: WELL, sitnah: WELL, sitnahLate: { ...WELL, sit: 1, isaac: 1 }, reho: WELL,
  beerNight: BEER, beer: { ...BEER, altar: 0 }, beerKing: { ...BEER, altar: 1 }, feast: { cx: 200, cy: 170, z: 1.2 }, oath: { ...BEER, altar: 1, come: 1, meet: 1 }, found: { ...BEER, altar: 1 },
  pool: { cx: 200, cy: 180, z: 1.2 }, wives: { cx: 200, cy: 160, z: 1.2 }, dim: { cx: 200, cy: 170, z: 1.2, blur: 0 },
};
export const BEATS = chain(START, [
  ['天不下雨', 'dry', 6, { cx: 246, cy: 206, z: 1.9 }],
  ['也闹过一次饥荒', 'south', 6, { z: 1.25, cy: 158 }],
  ['现在轮到以撒了', 'trek', 6, { z: 1.45, cy: 162 }],
  ['他走到基拉耳', 'gerar', 7, { z: 0.8, cx: 230, cy: 136 }],
  ['耶和华向他显现', 'gerarNight', 8, { light: 1, z: 1.3, cy: 146 }],
  ['我要使你的后代多得像天上的星', 'gerarNight', 8, { light: 0.25, up: 1, cy: 50, z: 1.05 }],
  ['脚下的地还是干的', 'gerarNight', 6, { light: 0, up: 0, cy: 204, cx: 196, z: 2.2 }],
  ['以撒把手杖插在地上', 'gerar', 7, { pitch: 1, cx: 150, cy: 168, z: 1.6 }],
  ['城里没有一个人认识他', 'crowd', 6, { near: 1, z: 1.25 }],
  ['以撒的手心出汗了', 'crowd', 6, { cx: 184, cy: 176, z: 2.8 }],
  ['「她是我妹妹。」他说', 'crowd', 6, { say: 1, cx: 170, cy: 152, z: 2 }],
  ['话说出口，就收不回来了', 'years', 7, { apart: 1, z: 1.35 }],
  ['有一天，王亚比米勒走到窗边', 'window', 6, { cx: 230, cy: 150, z: 1.1 }],
  ['正靠在一起亲热', 'window', 7, { near: 1, cx: 178, cy: 170, z: 2.3 }],
  ['王把以撒叫来', 'hall', 6, { point: 1, cx: 200, cy: 158, z: 1.4 }],
  ['以撒只好说实话', 'hall', 6, { bow: 0.5, point: 0, cx: 142, cy: 150, z: 2.2 }],
  ['你对我们做的这是什么事', 'hall', 6, { point: 1, cx: 262, cy: 150, z: 2 }],
  ['以撒低着头，等着受罚', 'hall', 5, { bow: 1, point: 0, cx: 140, cy: 158, z: 2.5 }],
  ['王转过身，对所有的人', 'hall', 7, { turn: 1, cx: 262, cy: 156, z: 1.05 }],
  ['以撒在那地撒了种', 'field', 6, { cx: 176, cy: 176, z: 1.7 }],
  ['收割的时候，麦子长到他的胸口', 'field', 8, { grow: 1, sow: 0, cx: 196, cy: 156, z: 1.25 }],
  ['他的羊一群接一群', 'wealth', 7, { z: 0.85 }],
  ['非利士人站在田边看', 'ripe', 6, { foes: 1, cx: 306, cy: 156, z: 1.6 }],
  ['从前亚伯拉罕的仆人', 'fill', 7, { heap: 1, cy: 184, z: 1.8 }],
  ['后来王亲自来了', 'ripe', 6, { king: 1, foes: 1, cx: 250, cy: 152, z: 1.5 }],
  ['以撒看了看那片麦田', 'ripe', 6, { cx: 176, cy: 152, z: 2.2 }],
  ['他搬到基拉耳的河谷里去', 'valley', 7, { go: 1, z: 0.9, cy: 140 }],
  ['河谷里也有父亲留下的井', 'redig', 6, { cx: 200, cy: 130, z: 1.6 }],
  ['以撒叫人把它们重新挖开', 'redig', 8, { down: 1, water: 0.5, cy: 212, z: 0.98 }],
  ['仍旧用他父亲起的名字', 'name', 6, { cx: 214, cy: 186, z: 1.9 }],
  ['他的仆人又挖了一口新的', 'dig', 8, { down: 1, water: 1, cy: 230, z: 1.2 }],
  ['基拉耳的牧人就赶到了', 'esek', 7, { foe: 1, cx: 214, cy: 156, z: 1.15 }],
  ['两边吵了起来', 'esek', 6, { row: 1, foe: 1, cx: 204, cy: 142, z: 1.9 }],
  ['给这口井起名叫埃色', 'esek', 8, { row: 0, isaac: 1, away: 1, cx: 112, cy: 150, z: 0.8 }],
  ['他们换了一个地方，再挖', 'sitnah', 8, { foe: 1, row: 1, z: 1.2, cx: 206, cy: 152 }],
  ['仆人们坐在土堆上', 'sitnahLate', 6, { cx: 128, cy: 190, z: 2.2 }],
  ['以撒又往前走', 'dig3', 7, { down: 1, cy: 220, z: 1.05 }],
  ['水出来了。没有人欢呼', 'reho', 7, { look: 1, isaac: 1, cx: 150, cy: 158, z: 1.7 }],
  ['山坡上什么也没有', 'reho', 6, { cx: 400, cy: 130, z: 1.15 }],
  ['给了我们宽阔的地方', 'reho', 8, { name: 1, look: 0, cx: 210, cy: 132, z: 0.75 }],
  ['以撒从那里上别是巴去', 'beer', 6, { z: 1.35, cx: 170, cy: 158 }],
  ['当天夜里，耶和华又向他显现', 'beerNight', 8, { light: 1, z: 1.2, cx: 190, cy: 140 }],
  ['以撒想起在基拉耳', 'beerNight', 6, { light: 0.5, fear: 1, cx: 180, cy: 186, z: 2.2 }],
  ['天亮以后，他搬来石头', 'beer', 7, { altar: 1, cx: 214, cy: 174, z: 1.8 }],
  ['帐篷就搭在坛旁边', 'beerKing', 6, { cx: -64, cy: 160, z: 1.05 }],
  ['路上先扬起了灰尘', 'beerKing', 6, { come: 0.35, cx: 330, cy: 150, z: 1.3 }],
  ['来的是王亚比米勒', 'beerKing', 6, { come: 1, cx: 318, cy: 160, z: 1.6 }],
  ['以撒从帐篷里走出来', 'beerKing', 6, { meet: 1, cx: 236, cy: 154, z: 1.2 }],
  ['现在为什么又来找我', 'beerKing', 6, { hand: 1, cx: 196, cy: 146, z: 2.1 }],
  ['清清楚楚看见耶和华与你同在', 'beerKing', 6, { hand: 2, cx: 300, cy: 148, z: 1.9 }],
  ['以撒想起那些填满了土的井', 'fill', 6, { heap: 1, cx: 200, cy: 196, z: 2.6 }],
  ['他没有把这些说出来', 'feast', 7, { z: 1.25, cy: 166 }],
  ['第二天清早，两边的人都起来', 'oath', 8, { hand: 3, cx: 246, cy: 150, z: 1.7 }],
  ['几个仆人跑了过来', 'found', 7, { run: 1, cx: 156, cy: 160, z: 1.6 }],
  ['以撒往他们身后看了一眼', 'found', 5, { cx: 40, cy: 140, z: 0.95 }],
  ['他给这口井起名叫示巴', 'pool', 8, { z: 1.7, cy: 192 }],
  ['大儿子以扫四十岁了', 'wives', 7, { cx: 250, cy: 160, z: 1.6 }],
  ['她们成了以撒和利百加', 'wives', 6, { cx: 128, cy: 158, z: 1.7 }],
  ['以撒也老了。灯就在面前', 'dim', 7, { blur: 1, cx: 214, cy: 190, z: 2.1 }],
  ['有一件事，他还没有做', 'dim', 7, { blur: 1, cx: 190, cy: 160, z: 1.15 }],
]);

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, cam, stars, ridge, flat, sky, above, tent, house, bush, rock, sheep, camel, donkey, well, jar, wheat, dust } = S;
  const shade = (a, c = '10,14,46') => { if (a > 0.01) box(-1600, -900, 3600, 2400, `rgba(${c},${a})`); };
  const mod = (x, m = 1) => ((x % m) + m) % m;
  const ground = (y, c, d, e) => { flat(y, c); for (let n = 0; n < 60; n++) { const x = -700 + n * 34 + RN[n] * 24, v = y + 8 + RN[n + 70] * 60; if (n % 3 || !e) oval(x, v, 5 + RN[n + 9] * 5, 1.8, d); else for (const u of [-3, 0, 3]) limb([[x + u * 0.4, v], [x + u, v - 6]], e, 1.6); } };
  const rod = (x, y, h, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], '#5f3a20', 4.6); g.beginPath(); g.arc(6, -h, 6, Math.PI, TAU + 0.7); g.strokeStyle = '#5f3a20'; g.lineWidth = 4.6; g.lineCap = 'round'; g.stroke(); limb([[-0.8, -4], [-0.8, -h]], '#93633a', 1.4); box(-3.2, -h * 0.76, 6.4, 9, '#3f6f8f', 2); }, rot);
  /** 以撒拄着父亲的手杖 */
  const isaac = (x, y, o = {}) => { const f = o.face ?? 1, w = o.step != null ? Math.sin(o.step) * 3 : 0; person('isaac', x, y, { ...o, h1: [27, -60] }); rod(x + (28 + w) * f, y + 2, 80, 0.03 * f + w * 0.012 * f); };
  const ox = (x, y, k, now, c, f = 1) => put(x, y, k, () => { for (const [u, q] of [[-17, '#5d4030'], [15, '#5d4030'], [-22, c], [20, c]]) limb([[u, -20], [u, -2]], q, 6); oval(0, -32, 29, 14, c); const h = Math.sin(now * 0.9 + x) * 2; oval(32, -36 + h, 10, 8, c); limb([[29, -43 + h], [26, -53 + h]], '#efe3cf', 2.8); limb([[34, -43 + h], [40, -52 + h]], '#efe3cf', 2.8); limb([[-28, -36], [-33, -16]], c, 2.6); }, 0, f);
  /** 基拉耳城：城墙、门、里面的房子 */
  const city = (x, y, k, lit = 0) => put(x, y, k, () => { for (const [u, v, q] of [[-70, -44, 0.8], [-20, -54, 0.95], [34, -46, 0.85], [80, -40, 0.75]]) house(u, v, q, lit, '#cdb08a', '#ab8d68'); const c = lit ? '#5d5470' : '#b8966c', d = lit ? '#4a4360' : '#9a7a54'; box(-130, -56, 260, 58, c); for (let n = 0; n < 14; n++) box(-130 + n * 19.4, -66, 11, 12, c); for (const u of [-30, 30]) { box(u - 13, -78, 26, 80, d); for (const q of [-13, -3, 7]) box(u + q, -86, 6, 9, d); } g.beginPath(); g.moveTo(-14, 2); g.lineTo(-14, -30); g.quadraticCurveTo(0, -48, 14, -30); g.lineTo(14, 2); g.closePath(); g.fillStyle = lit ? '#f0b866' : '#3d2b28'; g.fill(); for (let n = 0; n < 16; n++) box(-122 + RN[n] * 232, -50 + RN[n + 20] * 42, 13, 2, 'rgba(70,48,36,.22)', 1); });
  const room = (v, now, low = 0) => {
    wash(['#241722', '#4a2f34', '#6a4438']);
    lens(v, 0.8, () => { for (let n = -8; n < 14; n++) poly([[n * 62 + 200 - (n - 2) * 14, -160], [n * 62 + 230 - (n - 2) * 14, -160], [n * 62 + 32, 226], [n * 62, 226]], n % 2 ? '#543740' : '#4c313a'); for (const x of [28, 372]) limb([[x, -160], [x, 230]], '#7a5436', 7); for (const [x, y] of [[64, 84], [330, 96]]) { limb([[x, 20], [x, y]], '#3a2630', 2); poly([[x - 15, y], [x + 15, y], [x + 10, y + 19], [x - 10, y + 19]], '#a87a48'); limb([[x - 15, y], [x + 15, y]], '#d9b070', 2.4); } });
    lens(v, 1, () => { flat(222, '#4a3034'); poly([[-130, 232], [530, 232], [640, 330], [-240, 330]], '#93403a'); for (let n = 0; n < 24; n++) limb([[-126 + n * 28.4, 232], [-128 + n * 28.4, 226]], '#e0b878', 1.8); limb([[-150, 250], [552, 250]], '#e0b878', 2); limb([[-160, 256], [560, 256]], '#5f8f8a', 3); });
    if (low) shade(0.42 * low, '14,10,36');
  };
  const stick = (x, y, f, up, now) => { const hx = x + f * lerp(24, 26, up), hy = y + lerp(-46, -92, up), t = up * Math.sin(now * 4 + x) * 5; limb([[hx - f * 3, hy + lerp(40, 16, up)], [hx + f * lerp(3, 18, up), hy - lerp(28, 30, up) + t]], '#8a5a34', 4.4); };
  /** 两群牧人在一口井边。kind 0 岩壁脚下，1 孤零零一棵树，2 敞开的平地 */
  const quarrel = (kind) => ({ now, p, B }) => {
    const v = cam(p, now), row = p.row, mv = (k) => B.p[k] !== undefined && Math.abs(B.p[k] - p[k]) > 0.02;
    sky(kind === 2 ? 'day' : kind ? 'dusk' : 'noon', v, now, { sun: [kind === 1 ? 96 : 300, kind === 1 ? 132 : 48, 15], hills: kind === 2 ? ['#a8b890', '#8fa274'] : kind ? ['#8a5a70', '#6c4660'] : ['#c09a80', '#a87f66'] });
    if (!kind) lens(v, 0.7, () => { poly([[-900, 230], [-900, -40], [-420, -20], [-210, 30], [-120, 96], [-30, 120], [10, 230]], '#b58a68'); poly([[420, 230], [450, 130], [520, 90], [640, 60], [1700, 20], [1700, 230]], '#a87e5e'); });
    lens(v, 1, () => {
      ground(224, ['#cfa672', '#b07c50', '#b8ab66'][kind], ['#b8905e', '#986840', '#a09552'][kind], ['#9a9050', '#7f7444', '#6f8f4a'][kind]);
      if (kind === 1) { put(330, 232, 1.5, () => { limb([[0, 0], [-4, -46], [-18, -70]], '#5d3d33', 7); limb([[-4, -46], [16, -72]], '#5d3d33', 5); oval(-18, -78, 34, 9, '#5f6f42'); oval(16, -80, 32, 9, '#6b7d4a'); oval(0, -88, 30, 8, '#5f6f42'); }); } if (!kind) { rock(20, 230, 1.6, '#a88262', '#8f6c50'); rock(330, 226, 1.1, '#a88262', '#8f6c50'); }
      if (kind === 2) { bush(-60, 230, 1); bush(470, 226, 1.1); poly([[300, 226], [420, 196], [560, 180], [760, 188], [1000, 226]], '#a7a45e'); for (let n = 0; n < 7; n++) limb([[380 + n * 60, 210 - (n % 3) * 6], [390 + n * 60 + Math.sin(now * 2 + n) * 5, 199 - (n % 3) * 6]], '#7f8a48', 2.4); }
      poly([[82, 232], [104, 212], [128, 206], [150, 216], [166, 232]], '#8f6540'); poly([[128, 206], [150, 216], [166, 232], [134, 232]], '#7a5434');
      put(212, 236, 0.95, () => { oval(0, -2, 34, 11, '#7a5434'); oval(0, -4, 29, 8.4, '#3f7fa0'); oval(-6 + Math.sin(now) * 3, -5, 12, 2.6, '#9fd3e0'); for (let n = 0; n < 9; n++) { const t = Math.PI * (0.02 + n * 0.12); oval(Math.cos(t) * 32, -1 + Math.sin(t) * 10, 6, 4, n % 2 ? '#a08468' : '#8c7258'); } });
      if (p.name) for (let n = 0; n < 9; n++) sheep(250 + n * 44, 244 + (n % 3) * 10, 0.8, now, n % 4 ? '#f2ead9' : '#8a6a52', n % 2 ? 1 : -1, 1);
      const aw = p.away * -230, st = p.away > 0.02 && p.away < 0.98 ? now * 6 : null, tired = p.sit > 0.5, lk = p.look, back = p.away > 0.02 ? -1 : 1;
      const ours = [['servant', 150, 238], ['man2', 116, 242], ['muddy', 78, 240]];
      if (!tired) ours.forEach(([w, x, y], n) => { const X = x + aw; person(w, X, y, { face: back, step: st === null ? null : st + n, h1: row > 0.02 ? [lerp(24, 26, row), lerp(-46, -92, row)] : [24, -46], lean: 0.12 * row, nod: lk ? -0.12 : 0 }); if (kind < 2 && n < 2) stick(X, y, back, row, now + n); });
      else ours.forEach(([w, x, y], n) => { person(w, x + [-2, -8, -18][n], y - [8, 16, 2][n], { sit: 1, seat: 13, nod: 0.42, lean: 0.25, h1: [22, -22], h2: [18, -20], face: n === 2 ? 1 : -1 }); });
      if (p.isaac > 0.02) isaac(lerp(20, kind === 2 ? 188 : p.sit > 0.5 ? 194 : 176, p.isaac) + aw, 244, { face: back, step: mv('isaac') || st !== null ? now * 6 : null, nod: lk ? -0.1 : 0 });
      if (p.foe > 0.02) [['phil', 272, 238], ['phil2', 306, 242], ['brother2', 340, 239], ['phil', 372, 243]].forEach(([w, x, y], n) => { const X = lerp(x + 260, x, p.foe), m = mv('foe') ? now * 7 + n : null; person(w, X, y, { face: -1, step: m, h1: [lerp(24, 26, row), lerp(-46, -92, row)], lean: 0.12 * row }); stick(X, y, -1, row, now + n * 2); });
    });
  };
  /** 井的剖面：人在下面挖，筐往上提，水从底下涌上来 */
  const shaft = (old) => ({ now, p }) => {
    const v = cam(p, now), d = lerp(old ? 40 : 14, old ? 140 : 150, p.down), top = 196, wl = 60 * p.water; sky('noon', v, now, { sun: [300, 40, 14], hills: ['#c09a80', '#a87f66'], y: 176 });
    lens(v, 1, () => {
      flat(top, '#b98a5a'); box(-1600, top + 46, 3600, 60, '#a07048'); box(-1600, top + 106, 3600, 70, '#8a5c3c'); box(-1600, top + 176, 3600, 900, '#6d4834'); for (let n = 0; n < 46; n++) { const x = -420 + RN[n] * 1240, y = top + 14 + RN[n + 60] * 260; if (Math.abs(x - 200) > 62) oval(x, y, 6 + RN[n + 90] * 9, 4 + RN[n + 90] * 5, 'rgba(60,38,28,.28)'); }
      const X0 = 160, X1 = 240, bot = top + d; box(X0, top - 1, X1 - X0, d + 1, '#3a2822'); if (old) for (let r = 0; r < 14; r++) { const y = top + r * 15; if (y > bot - 6 && y > top + 34) break; box(X0 - 13, y, 14, 13, r % 2 ? '#a89078' : '#97806a', 3); box(X1 - 1, y, 14, 13, r % 2 ? '#97806a' : '#a89078', 3); }
      if (p.down < 0.97) { oval(200, bot, 40, 9, '#8a6040'); oval(192, bot - 5, 22, 7, '#9c7048'); }
      const by = top + d - 14, u = mod(now * 0.28), load = u < 0.55 ? u / 0.55 : 1 - (u - 0.55) / 0.45, yb = lerp(by - 26, top - 8, load);
      person('muddy', 186, bot - 1 - 4 * p.water, { k: 0.72, lean: 0.4 + 0.2 * Math.sin(now * 4), h1: [30, -34 + Math.sin(now * 4) * 9], h2: [26, -30 + Math.sin(now * 4) * 9] }); { const q = Math.sin(now * 4) * 7; if (p.down < 0.97) limb([[200, bot - 30 + q], [218, bot - 6 + q * 0.5]], '#7a4e30', 3); }
      if (wl > 1) { const y = bot - wl; g.save(); g.beginPath(); g.rect(X0, y, X1 - X0, wl + 1); g.clip(); box(X0, y, X1 - X0, wl + 2, 'rgba(70,146,184,.82)'); for (let n = 0; n < 9; n++) { const q = mod(now * (0.3 + RN[n + 5] * 0.3) + RN[n + 40]); oval(168 + n * 8, bot - q * wl, 2.2, 2.2, 'rgba(220,244,250,.7)'); } g.restore(); limb([[X0 + 2, y], [200, y + Math.sin(now * 2) * 1.6], [X1 - 2, y]], '#bfe6ee', 2.4); glow(200, y, 46, 0.35 * p.water, '180,230,250'); }
      limb([[224, top - 74], [224, yb - 14]], '#d8b777', 1.8); poly([[214, yb - 10], [234, yb - 10], [230, yb + 3], [218, yb + 3]], '#a87a48'); limb([[214, yb - 10], [224, yb - 20], [234, yb - 10]], '#7a5436', 1.6); if (u < 0.55) oval(224, yb - 11, 9, 4, p.water > 0.7 ? '#5fa8c4' : '#8a6040');
      for (const x of [152, 256]) limb([[x, top + 2], [x, top - 78]], '#7a5436', 5); limb([[146, top - 76], [262, top - 76]], '#7a5436', 5);
      poly([[36, top + 2], [60, top - 22], [92, top - 30], [118, top - 12], [130, top + 2]], '#8f6540'); person('servant', 278, top + 2, { face: -1, lean: -0.1 + 0.1 * Math.sin(now * 3.5), h1: [30, -72 + Math.sin(now * 3.5) * 8], h2: [32, -58 - Math.sin(now * 3.5) * 8] }); limb([[224, top - 74], [248, top - 72]], '#d8b777', 1.8);
      isaac(old ? 70 : 118, top + (old ? -20 : 3), { nod: 0.3 });
    });
  };
  const gerar = (night) => ({ now, p }) => {
    const v = cam(p, now); if (night) sky('night', v, now, { hills: ['#2c3260', '#232850'] }); else sky('noon', v, now, { sun: [90, 60, 16], hills: ['#c09a80', '#a87f66'] }); if (night && p.up) lens(v, 0.2, () => stars(p.up, now + 3));
    lens(v, 0.7, () => { city(-20, 222, 0.85, night ? 1 : 0); });
    lens(v, 1, () => {
      ground(224, night ? '#3a3c5c' : '#c79f68', night ? '#30324f' : '#b0895a', night ? '' : '#a08a50'); poly([[60, 300], [150, 300], [330, 232], [560, 216], [540, 213], [310, 224], [180, 244]], night ? '#4c4a68' : '#dcbc88'); poly([[520, 214], [760, 206], [1200, 206], [1200, 214], [700, 220]], night ? '#4a6f9a' : '#5fa3b8'); S.palm(600, 218, 0.45, now); S.palm(650, 216, 0.38, now);
      for (let n = 0; n < 9; n++) { const x = 90 + n * 34, y = 246 + (n % 3) * 9; limb([[x, y], [x + 12, y + 5], [x + 9, y + 13]], night ? '#262842' : '#94703f', 1.8); limb([[x + 12, y + 5], [x + 25, y + 2]], night ? '#262842' : '#94703f', 1.8); }
      if (night) above(166, 224, p.light, now);
      if (p.pitch > 0.02) { const u = p.pitch; put(70, 232, 1, () => { g.scale(1, Math.max(0.05, u)); tent(0, 0, 1.25); }); }
      const planted = p.pitch > 0.4; if (planted) { person('isaac', 190, 238, { face: -1, h1: [32, -74], h2: [26, -60], lean: 0.12 }); limb([[158, 164], [130, 172]], '#d8b777', 1.6); rod(222, 242, 80, 0.02); } else isaac(166, 238, { nod: night ? lerp(0.05, -0.4, Math.max(p.up, p.light * 0.6)) + 0.35 * cl((p.cy - 170) / 34) : 0 });
      person('rebekah', planted ? 256 : 118, 240, { face: planted ? -1 : 1, h1: planted ? [22, -52] : undefined }); if (!night) { camel(planted ? 330 : 40, 242, 0.95, now, { load: 1, face: planted ? -1 : 1 }); sheep(planted ? 390 : -24, 248, 0.85, now); sheep(planted ? 424 : -62, 244, 0.85, now, '#8a6a52'); }
    });
    if (night) shade(0.1);
  };
  const fieldOf = ({ now, p, s, B }) => {
    const v = cam(p, now), G = p.grow; sky('day', v, now, { sun: [300, 54, 16], hills: ['#a8b48c', '#8f9c70'] });
    lens(v, 0.72, () => city(520, 222, 0.6));
    lens(v, 1, () => {
      ground(222, '#a87a4c', '#94683e'); for (let n = -9; n < 22; n++) limb([[n * 44 + 40, 228], [n * 74 - 80, 340]], '#8a5e38', 4);
      const h = 66 * G; if (G > 0.05) wheat(-220, 262, 232, h, now);
      const st = p.sow > 0.5 ? now * 3 : null, x = 160 + (p.sow > 0.5 ? Math.sin(now * 0.4) * 16 : 0); if (p.sow > 0.5) { const q = Math.sin(now * 3); person('isaac', x, 240, { step: st, h1: [32, -62 + q * 12], h2: [10, -56] }); poly([[x - 12, 184], [x + 8, 184], [x + 6, 206], [x - 9, 206]], '#c9a26a'); limb([[x - 10, 184], [x + 2, 162]], '#c9a26a', 2.6); for (let n = 0; n < 16; n++) { const u = mod(now * 1.1 + n / 16); oval(x + 34 + u * 44 + (n % 4) * 5, 178 + u * u * 66 - Math.sin(u * 3) * 8 + (n % 3) * 3, 2, 1.6, '#f0cf74'); } } else person('isaac', 160, 240, { h1: B.set === 'ripe' ? undefined : [30, -66], nod: 0.06, face: B.at.startsWith('以撒看了看') && s < 2.6 ? -1 : 1 });
      if (G > 0.05) wheat(-224, 250, 262, h * 1.02, now + 1);
      if (p.foes > 0.02) [['phil', 330, 238], ['phil2', 364, 240], ['brother2', 398, 238], ['phil', 432, 241]].forEach(([w, X, y], n) => person(w, X + 160 * (1 - p.foes), y, { face: -1, step: p.foes < 0.97 ? now * 6 + n : null, lean: 0.06, h1: n === 1 ? [16, -70] : n === 0 ? [30, -62] : [16, -52], h2: [18, -54] }));
      if (p.king > 0.02) { const X = lerp(480, 288, p.king); person('abimelech', X, 243, { face: -1, step: p.king < 0.97 ? now * 6 : null, h1: p.king > 0.9 ? [37, -72] : [20, -52] }); }
    });
  };
  const beer = (kind) => ({ now, p, B }) => {
    const v = cam(p, now), night = kind === 'night', mv = (k) => B.p[k] !== undefined && Math.abs(B.p[k] - p[k]) > 0.015;
    if (night) sky('night', v, now, { sun: [330, 48, 12], hills: ['#2c3260', '#232850'] }); else sky(kind === 'dawn' ? 'dawn' : 'day', v, now, { sun: [320, kind === 'dawn' ? 130 : 54, 15], hills: kind === 'dawn' ? ['#a07a8a', '#7f6474'] : ['#b8a888', '#a08f6c'] });
    lens(v, 1, () => {
      ground(224, night ? '#3a3c5c' : '#c9a870', night ? '#30324f' : '#b39260', night ? '' : '#8f9450'); tree(-30, 230, 1.5, night ? '#34506a' : '#6f8f5a', night ? '#2a4258' : '#5a7a4a');
      if (B.set !== 'beer' && !night) { tent(60, 230, 1.35); poly([[-150, 240], [-128, 220], [-104, 216], [-86, 240]], '#8f6540'); oval(-190, 240, 32, 8, '#4a3428'); if (kind !== 'found') person('servant', -190, 246, { k: 0.95, lean: 0.4, h1: [34, -30 + Math.sin(now * 4) * 8], h2: [30, -26] }); }
      if (p.altar > 0.02) { const N = [[-28, -12, 20, 12], [-7, -13, 18, 13], [12, -12, 18, 12], [-22, -25, 22, 13], [1, -25, 23, 13], [-15, -35, 30, 10]], big = B.set === 'beer'; put(big ? 262 : 128, 238, big ? 1.15 : 0.8, () => N.forEach(([a, b, w, h], n) => { const u = big ? ramp(p.altar, n / 7, (n + 1) / 7) : 1; if (u > 0.01) box(a - (1 - u) * 60, b - (1 - u) * 30, w, h, ['#8c7a6a', '#a08c78'][n % 2], 4); })); if (!big) for (let n = 0; n < 5; n++) { const u = mod(now * 0.12 + n / 5); oval(128 + Math.sin(u * 5) * 6, 206 - u * 60, 3 + u * 7, 3 + u * 6, `rgba(240,234,224,${0.22 * (1 - u)})`); } }
      if (night) { above(196, 226, p.light, now); person('isaac', 190, 238, { sit: 1, seat: 13, legs: 'cross', nod: lerp(-0.3, 0.3, p.fear), h1: p.fear > 0.5 ? [14, -44] : [28, -52], h2: p.fear > 0.5 ? [16, -36] : [24, -48] }); rod(158, 242, 80, -0.1); return; }
      if (B.set === 'beer') { if (B.p.altar) { person('isaac', 208, 240, { lean: 0.34, nod: 0.15, h1: [36, -52 - 8 * Math.sin(now * 2)], h2: [32, -46 - 8 * Math.sin(now * 2)] }); rod(150, 242, 80, -0.06); } else { isaac(190, 240, { step: now * 5 }); person('rebekah', 142, 242, { step: now * 5 + 1 }); donkey(76, 244, 1, now, { load: 1, go: 1 }); sheep(20, 246, 0.85, now); } return; }
      if (p.come > 0.005) {
        const st = mv('come') ? now * 6 : null, far = lerp(0.35, 1, p.come), X = lerp(430, 292, p.come), y = lerp(226, 242, p.come); if (p.come < 0.97) for (let n = 0; n < 9; n++) oval(X + n * 16 * far, y - 8 - (n % 3) * 9, 26 * far + 8, 12 * far + 4, 'rgba(238,212,166,.42)');
        const hd = p.hand; person('phicol', X + 92 * far, y + 1, { k: far, face: -1, step: st, h1: [20, -58] }); limb([[X + 72 * far, y + 2], [X + 72 * far, y - 118 * far]], '#d8b777', 2.6 * far); poly([[X + 68 * far, y - 116 * far], [X + 72 * far, y - 134 * far], [X + 76 * far, y - 116 * far]], '#c9ced2');
        person('adviser', X + 46 * far, y - 1, { k: far, face: -1, step: st, h1: [22, -50], h2: [18, -50] }); person('abimelech', X, y, { k: far, face: -1, step: st, h1: hd > 2.02 ? [12, lerp(-52, -114, cl(hd - 2))] : hd > 1.02 ? [34, lerp(-48, -62, cl(hd - 1))] : undefined, h2: hd > 1.02 && hd < 2.5 ? [28, -48] : undefined });
      }
      const m = p.meet, hd = p.hand;
      if (kind === 'found') { isaac(236, 242, { face: -1 }); const r = p.run; [['muddy', 160, 240], ['muddy2', 118, 244], ['muddy', 78, 241]].forEach(([w, x, y], n) => { const X = lerp(x - 330, x, r); person(w, X, y, { step: r < 0.98 ? now * 9 + n * 1.4 : null, lean: r < 0.98 ? 0.24 : 0.05, h1: n === 0 ? [34, -58] : [22 + n * 4, -88 + Math.sin(now * 6 + n) * 5] }); if (!n) { const hx = X + 34; poly([[hx - 8, 176], [hx + 9, 176], [hx + 6, 188], [hx - 5, 188]], '#b9744a'); oval(hx + 0.5, 176, 8.4, 2.6, '#5fa8c4'); for (let e = 0; e < 5; e++) { const u = mod(now * 0.9 + e / 5); oval(hx - 6 + e * 3, 188 + u * 46, 1.6, 2.4, `rgba(120,190,214,${1 - u})`); } } }); }
      else if (m > 0.01) { const X = lerp(92, 206, m); if (hd > 2.02) { person('isaac', X, 242, { h1: [12, lerp(-60, -114, cl(hd - 2))] }); rod(X - 26, 244, 80, -0.04); } else if (hd > 0.02 && hd <= 1.02) { person('isaac', X, 242, { h1: [36, lerp(-52, -68, hd)], h2: [-14, -52] }); rod(X - 14, 244, 80, -0.03); } else isaac(X, 242, { step: mv('meet') ? now * 5 : null }); }
      if (!night && p.come > 0.02 && p.come < 0.9) dust(236, now, 0.14);
    });
  };
  return {
    dry({ now, p }) {
      const v = cam(p, now); wash(['#c98f5a', '#e6b97a', '#f6e0a8']); lens(v, 0.14, () => { glow(300, 44, 170, 0.8, '255,248,214'); oval(300, 44, 18, 18, '#fffbe6'); }); lens(v, 0.4, () => ridge(204, 18, '#cf9f68', 0.012, 2));
      lens(v, 1, () => { flat(224, '#c9985f'); for (let n = 0; n < 34; n++) { const x = -300 + n * 30, y = 236 + ((n * 7) % 4) * 14; limb([[x, y], [x + 13, y + 6], [x + 9, y + 15]], '#94683c', 2); limb([[x + 13, y + 6], [x + 27, y + 3]], '#94683c', 2); } for (let n = 0; n < 30; n++) { const x = -200 + n * 27, y = 232 + (n % 3) * 7; limb([[x, y], [x + 2, y - 15], [x + 11, y - 19 + Math.sin(now * 1.4 + n)]], '#a88a4a', 2.2); limb([[x + 1, y - 8], [x - 6, y - 5]], '#a88a4a', 1.8); } oval(312, 246, 34, 8, '#8f6238'); oval(316, 246, 22, 5, '#7a5230'); sheep(276, 246, 1.15, now, '#efe3cb', 1, 1); sheep(350, 252, 1.1, now, '#e3d4b8', -1, 1); sheep(222, 254, 1.05, now, '#8a6a52', 1, 1); isaac(150, 240, { nod: 0.3 }); });
    },
    /** 从前：亚伯拉罕往南走，远处是埃及 */
    south({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 128, 18], hills: null }); lens(v, 0.3, () => { poly([[250, 196], [300, 142], [350, 196]], '#a0607a'); poly([[330, 196], [366, 156], [402, 196]], '#94587a'); ridge(200, 10, '#a0607a', 0.012, 1); }); lens(v, 0.5, () => box(-1600, 206, 3600, 12, '#5f8fae'));
      lens(v, 1, () => { ridge(236, 14, '#8a5648', 0.01, 0.6 - now * 0.12); const st = now * 4.6; for (let n = 0; n < 2; n++) camel(70 - n * 92, 244, 0.95, now + n, { load: 1, go: 1 }); person('sarah', 142, 244, { step: st + 1 }); person('abraham', 192, 244, { step: st, lean: 0.08, h1: [27, -60] }); rod(220 + Math.sin(st) * 3, 246, 80, 0.03 + Math.sin(st) * 0.03); });
      shade(0.16, '60,20,50');
    },
    trek({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [96, 46, 16], hills: null }); lens(v, 0.3, () => ridge(198, 24, '#cfa27e', 0.012, now * 0.04)); lens(v, 0.55, () => ridge(212, 16, '#bd8c64', 0.014, 2 + now * 0.12));
      lens(v, 1, () => { flat(228, '#c99a62'); for (let n = 0; n < 14; n++) { const x = mod(n * 97 - now * 34, 1300) - 420; oval(x, 240 + (n % 4) * 9, 9, 2.4, '#b08250'); } dust(236, now, 0.13); const st = now * 4.6; sheep(-30, 246, 0.95, now); sheep(-74, 250, 0.95, now, '#8a6a52'); camel(66, 244, 1, now, { load: 1, go: 1 }); limb([[112, 160], [142, 192]], '#e8cf9a', 1.6); person('rebekah', 160, 244, { step: st + 1, nod: 0.1 }); isaac(222, 244, { step: st, lean: 0.08 }); });
    },
    gerar: gerar(0), gerarNight: gerar(1),
    crowd({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 15], hills: null }); lens(v, 0.8, () => { for (let n = -5; n < 9; n++) house(n * 104 + 10, 226, 1.7 - Math.abs(n % 2) * 0.25, 0, n % 2 ? '#cdb08a' : '#d8bd92', '#ab8d68'); });
      lens(v, 1, () => { ground(224, '#c9a878', '#b39264'); const u = p.near; person('rebekah', 126, 238, { face: 1, nod: 0.2 }); [['phil', 266, 238, 60], ['phil2', 300, 242, 90], ['man', 334, 238, 120]].forEach(([w, x, y, d], n) => person(w, x + d * (1 - u), y, { face: -1, step: u < 0.97 ? now * 5 + n : null, lean: 0.12, h1: n === 0 ? [36, -66] : [18, -52] })); person('phil', lerp(20, 74, u), 243, { face: 1, step: u < 0.97 ? now * 5 : null, lean: 0.14, h1: [20, -56] }); const t = Math.sin(now * 17) * 0.8 * (1 - p.say); person('isaac', 176, 242, { face: 1, nod: 0.14, h1: p.say > 0.02 ? [lerp(20, 24, p.say), lerp(-46, -58, p.say)] : [20 + t, -46], h2: p.say > 0.02 ? [lerp(16, -30, p.say), lerp(-42, -62, p.say)] : [16 - t, -42] }); if (p.say < 0.5) for (let n = 0; n < 3; n++) { const q = mod(now * 0.6 + n / 3); oval(194 + n * 3, 202 + q * 14, 1.1, 1.7, `rgba(214,238,246,${1 - q})`); } });
    },
    years({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [200, 120, 17], hills: null }); lens(v, 0.8, () => { for (let n = -5; n < 9; n++) house(n * 104 + 10, 226, 1.7 - Math.abs(n % 2) * 0.25, n % 3 ? 0 : 1, '#a8866a', '#8a6a56'); });
      lens(v, 1, () => { ground(224, '#9a7460', '#86624e'); const a = p.apart, m = a < 0.97 ? now * 4 : null; person('isaac', lerp(180, 128, a), 242, { face: a > 0.9 ? 1 : -1, step: m, nod: 0.18 }); person('rebekah', lerp(222, 276, a), 242, { face: a > 0.9 ? -1 : 1, step: m, nod: 0.2, h1: [20, -52] }); jar(300, 246, 0.8); person('phil2', 402, 240, { face: -1 }); person('man', 4, 240, { face: 1 }); });
    },
    /** 从王宫的窗里往外看：院子里两个人靠在一起 */
    window({ now, p }) {
      const v = cam(p, now); wash(['#8fc0d4', '#cfe0c8', '#f3e6b8']);
      lens(v, 0.86, () => { for (const x of [60, 160, 270]) house(x, 214, 1, 0); flat(212, '#c9b070'); tree(252, 222, 1.05, '#6f9a58', '#5a8248'); box(140, 214, 84, 8, '#a89078', 3); const q = p.near, b = Math.sin(now * 1.3) * 0.6; person('rebekah', lerp(198, 189, q), 230, { k: 0.72, face: -1, h1: [30, -72], h2: [26, -58], nod: 0.24 * q, lean: 0.1 * q, breath: b }); person('isaac', lerp(158, 169, q), 230, { k: 0.72, face: 1, h1: [32, -70], h2: [30, -56], nod: 0.2 * q, lean: 0.1 * q, breath: -b }); });
      lens(v, 1, () => { const c = '#54405c', d = '#6d5674'; box(-1600, -900, 1702, 2400, c); box(270, -900, 1700, 2400, c); box(100, -900, 172, 978, c); box(100, 240, 172, 1300, c); for (const [a, b, w, h] of [[92, 68, 188, 11], [92, 236, 188, 13], [92, 70, 11, 170], [269, 70, 11, 170]]) box(a, b, w, h, d, 2); for (let n = 0; n < 12; n++) box(-240 + RN[n] * 300, 10 + RN[n + 9] * 220, 24, 3, 'rgba(30,20,40,.25)', 1); for (let n = 0; n < 12; n++) box(300 + RN[n + 30] * 300, 10 + RN[n + 39] * 220, 24, 3, 'rgba(30,20,40,.25)', 1); poly([[-1600, 262], [1900, 262], [1900, 1200], [-1600, 1200]], '#3c2c44'); person('abimelech', 314, 268, { k: 1.25, face: -1, lean: 0.12, h1: [34, -66], nod: 0.05 }); box(24, 250, 40, 5, '#8a5a34', 2); jar(44, 251, 1); });
    },
    hall({ now, p }) {
      const v = cam(p, now); wash(['#3a2a48', '#5f4664', '#8a6470']); lens(v, 0.6, () => { for (let n = -6; n < 11; n++) { const x = n * 96 + 12; box(x, -200, 26, 430, '#75587a'); box(x - 7, 22, 40, 11, '#c9a05a', 2); box(x - 7, 206, 40, 20, '#604866'); } });
      lens(v, 1, () => { flat(226, '#6a4c5c'); poly([[-60, 240], [460, 240], [560, 330], [-160, 330]], '#93403a'); limb([[-66, 246], [466, 246]], '#e0b878', 2.4); box(296, 214, 1300, 24, '#7f6284'); box(286, 226, 1300, 14, '#937497'); poly([[372, 214], [372, 130], [384, 118], [420, 118], [432, 130], [432, 214]], '#c9923c'); box(366, 184, 72, 10, '#e0b050', 3);
        const T = p.turn, f = T > 0.5 ? 1 : -1; [['phil', 450], ['phil2', 482], ['man', 514]].forEach(([w, x]) => person(w, x, 216, { face: -1, nod: 0.35 * T, k: 0.95 })); person('phicol', 340, 214, { face: -1, h1: [16, -58], k: 0.95 }); limb([[326, 216], [326, 104]], '#d8b777', 2.8); poly([[322, 106], [326, 88], [330, 106]], '#c9ced2');
        isaac(138, 244, { nod: 0.5 * p.bow, lean: 0.16 * p.bow });
        person('abimelech', 258, 244, { face: f, h1: T > 0.5 ? [30, lerp(-50, -96, ramp(T, 0.5, 1))] : p.point > 0.02 ? [lerp(14, 38, p.point), lerp(-46, -72, p.point)] : undefined, lean: 0.06 * p.point }); });
    },
    field: fieldOf, ripe: fieldOf,
    wealth({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [96, 54, 16], hills: ['#a8b48c', '#8f9c70'] });
      lens(v, 1, () => { poly([[-1500, 900], [-500, 236], [-100, 190], [200, 172], [480, 186], [900, 232], [1900, 900]], '#a3a763'); poly([[-1500, 900], [-500, 256], [-60, 226], [240, 214], [600, 226], [1900, 900]], '#b5b06a'); const M = []; for (let n = 0; n < 34; n++) M.push([-150 + mod(n * 83, 720), 200 + (n % 5) * 17, n]); M.sort((a, b) => a[1] - b[1]).forEach(([x, y, n]) => { const k = 0.45 + (y - 196) * 0.0062; if (n % 6 === 0) ox(x, y, k, now, n % 4 ? '#8a5638' : '#c9a27a', n % 2 ? 1 : -1); else sheep(x, y, k * 1.1, now, n % 5 ? '#f2ead9' : '#8a6a52', n % 2 ? 1 : -1, n % 3 ? 1 : 0); }); person('servant', 80, 232, { k: 0.72 }); S.staff(97, 232, 74, 1); person('man2', 330, 236, { k: 0.74, face: -1 }); S.staff(312, 236, 76, 1); isaac(206, 262, { k: 1 }); });
    },
    fill({ now, p }) {
      const v = cam(p, now), h = p.heap; sky('dusk', v, now, { sun: [80, 150, 17], hills: ['#7a4a60', '#5c3a50'] });
      lens(v, 1, () => { ground(224, '#96684a', '#80563c', '#6d6440'); [[-70, 232, 0.8], [430, 230, 0.75]].forEach(([x, y, k]) => { well(x, y, k); oval(x, y - 26 * k, 24 * k, 9 * k, '#7d5434'); }); well(200, 246, 1.35); if (h > 0.03) { g.beginPath(); g.moveTo(164, 214); g.quadraticCurveTo(182, 214 - 30 * h, 202, 212 - 34 * h); g.quadraticCurveTo(222, 214 - 28 * h, 236, 214); g.closePath(); g.fillStyle = '#7d5434'; g.fill(); oval(196, 210 - 14 * h, 14, 5, '#8f6340'); } for (const [f, x, w, o] of [[1, 128, 'phil', 0], [-1, 274, 'phil2', 0.5]]) { const q = mod(now * 0.45 + o), up = q < 0.5 ? 0 : Math.sin(((q - 0.5) / 0.5) * Math.PI); person(w, x, 246, { face: f, lean: 0.12 + 0.12 * up, h1: [34, -52 - 24 * up], h2: [30, -50 - 22 * up] }); const bx = x + f * 38, by = 240 - 52 - 24 * up; put(bx, by, 1, () => { poly([[-13, -8], [13, -8], [9, 7], [-9, 7]], '#a87a48'); if (up < 0.5) oval(0, -8, 12, 4.6, '#7d5434'); }, f * 0.9 * up); if (up > 0.35) for (let n = 0; n < 10; n++) { const z = mod(now * 1.6 + n / 10); oval(bx + f * (12 + (n % 4) * 3), by + z * 34, 2.6, 2.2, '#8f6340'); } } });
    },
    valley({ now, p }) {
      const v = cam(p, now), st = p.go < 0.97 ? now * 5 : null, X = lerp(-70, 60, p.go); sky('noon', v, now, { sun: [220, 34, 15], hills: ['#d0ad8c', '#c09874'] });
      lens(v, 0.7, () => { poly([[-1500, 240], [-1500, -20], [-300, 10], [-90, 50], [30, 120], [90, 240]], '#b58a68'); poly([[320, 240], [370, 120], [470, 60], [700, 20], [1900, -10], [1900, 240]], '#a87e5e'); for (let n = 0; n < 5; n++) { limb([[-420, 60 + n * 34], [-40 + n * 16, 84 + n * 30]], '#a47a5a', 3); limb([[400 - n * 10, 100 + n * 28], [800, 76 + n * 34]], '#966e50', 3); } });
      lens(v, 1, () => { flat(222, '#cfa672'); poly([[190, 222], [220, 222], [330, 340], [40, 340]], '#e0c394'); for (let n = 0; n < 18; n++) oval(150 + (RN[n] - 0.5) * 220, 240 + RN[n + 20] * 60, 8, 4, n % 2 ? '#a89078' : '#b8a088'); rock(360, 236, 1.2, '#a88262', '#8f6c50'); bush(-30, 236, 0.9, '#8f9458'); for (let n = 0; n < 4; n++) sheep(X - 66 - n * 34, 252 + (n % 2) * 6, 0.85, now, n % 3 ? '#f2ead9' : '#8a6a52'); camel(X, 244, 0.95, now, { load: 1, go: st === null ? 0 : 1 }); person('rebekah', X + 78, 244, { step: st }); person('servant', X + 116, 240, { step: st }); isaac(X + 162, 246, { step: st }); });
    },
    redig: shaft(1), dig: shaft(0), dig3: shaft(0),
    /** 父亲的井重新有了水：以撒把手杖靠在井边，用手捧水 */
    name({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [96, 54, 15], hills: ['#c09a80', '#a87f66'] });
      lens(v, 1, () => { ground(224, '#cfa672', '#b8905e', '#9a9050'); person('man2', 316, 240, { face: -1, nod: 0.2 }); person('servant', 352, 242, { face: -1 }); person('isaac', 172, 242, { lean: 0.34, nod: 0.25, h1: [38, -50], h2: [36, -46] }); well(240, 246, 1.3); oval(240, 215, 28, 6.4, '#3f7fa0'); oval(236 + Math.sin(now) * 4, 214, 13, 2.2, '#a9dbe6'); rod(278, 248, 80, -0.14); const y = 194; oval(212, y - 2, 6.4, 2.6, '#8fd0e0'); for (let n = 0; n < 5; n++) { const u = mod(now * 0.9 + n / 5); oval(209 + n * 2, y + 2 + u * 18, 1.4, 2.2, `rgba(150,214,230,${1 - u})`); } });
    },
    esek: quarrel(0), sitnah: quarrel(1), sitnahLate: quarrel(1), reho: quarrel(2),
    beer: beer('day'), beerNight: beer('night'), beerKing: beer('day'), oath: beer('dawn'), found: beer('found'),
    feast({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#5a3a62', '#432c50'] }); shade(0.3, '20,14,54');
      lens(v, 1, () => { ground(224, '#6a4c50', '#5a4046', '#6a6048'); tent(-40, 228, 1.3, 0.8); blaze(200, 226, 40, 40, now); poly([[40, 250], [360, 250], [392, 272], [8, 272]], '#93403a'); limb([[38, 252], [362, 252]], '#e0b878', 2); const q = { sit: 1, seat: 13, legs: 'cross' }, b = Math.sin(now * 1.7) * 3; person('servant', 40, 246, { ...q, h1: [28, -34] }); person('rebekah', 84, 248, { ...q, h1: [28, -34 + b] }); person('isaac', 136, 250, { ...q, h1: [33, -46 + b], h2: [26, -30] }); person('abimelech', 268, 250, { ...q, face: -1, h1: [33, -46 - b], h2: [26, -30] }); person('adviser', 320, 248, { ...q, face: -1, h1: [26, -52 + b] }); person('phicol', 366, 246, { ...q, face: -1, h1: [28, -34 - b] }); for (const [x, c] of [[172, '#e3b878'], [200, '#8a4a2c'], [230, '#e3b878'], [110, '#7f8a48'], [294, '#8a4a2c']]) { oval(x, 262, 17, 5.4, '#b9744a'); oval(x, 258, 12, 5, c); } jar(200, 252, 0.55); });
    },
    /** 示巴井：水满了，两边的人都走了，只剩他们自己 */
    pool({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [300, 134, 17], hills: ['#a0607a', '#7d4a66'] });
      lens(v, 1, () => { ground(224, '#b98a58', '#a2764a', '#7f7a44'); tree(-20, 230, 1.5, '#6a7a4c', '#586840'); tent(56, 228, 1.1, 0.4); person('servant', 292, 242, { face: -1, nod: 0.3, h1: [30, -54] }); person('muddy', 330, 244, { face: -1, nod: 0.2 }); well(228, 250, 1.4); oval(228, 217, 31, 7, '#3f7fa0'); oval(224 + Math.sin(now * 1.2) * 5, 216, 16, 2.6, '#ffd9a0'); glow(228, 210, 60, 0.4, '255,214,150'); isaac(158, 246, { nod: 0.28 }); person('rebekah', 118, 246, { nod: 0.2 }); for (let n = 0; n < 4; n++) sheep(374 + n * 36, 250 + (n % 2) * 6, 0.9, now, n % 3 ? '#f2ead9' : '#8a6a52', -1, 1); });
    },
    wives({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 16], hills: ['#8a5a70', '#6c4660'] });
      lens(v, 1, () => { ground(224, '#b98a58', '#a2764a', '#7f7a44'); tent(30, 228, 1.35); tent(400, 226, 1.15, 0.5, '#6a3f4a', '#4f2f3a'); person('wife2', 306, 242, { face: -1, h1: [24, -70 + Math.sin(now * 3) * 5], h2: [16, -52] }); person('esau', 262, 244, { face: 1, h1: [14, -44] }); person('wife1', 222, 242, { face: 1, h1: [26, -66 - Math.sin(now * 2.6) * 5], h2: [14, -50] }); person('rebekah', 142, 246, { face: 1, nod: 0.34, h1: [16, -62], h2: [12, -46] }); person('isaacold', 104, 246, { face: 1, nod: 0.38, h1: [27, -60] }); rod(132, 248, 78, 0.04); });
    },
    /** 灯在他眼里只是一团光 */
    dim({ now, p }) {
      const v = cam(p, now), b = p.blur; room(v, now, 0.7);
      lens(v, 1, () => { rod(70, 246, 80, 0.12); person('isaacold', 160, 246, { k: 1.1, sit: 1, seat: 13, legs: 'cross', nod: 0.12, h1: [36, -38 + Math.sin(now) * 1.5], h2: [16, -26] }); fade(1 - 0.75 * b, () => oil(236, 250, 1.4, now)); for (let n = 0; n < 5; n++) glow(238 + Math.cos(n * 1.4 + now * 0.3) * 9 * b, 232 + Math.sin(n * 2.1 + now * 0.4) * 7 * b, 34 + n * 9, 0.3 * b, '255,206,130'); poly([[318, 232], [318, 116], [334, 104], [372, 104], [388, 116], [388, 232]], '#2b3260'); for (let n = 0; n < 9; n++) oval(326 + RN[n] * 54, 118 + RN[n + 9] * 70, 1.2, 1.2, '#e8e6ff'); limb([[318, 232], [318, 116], [334, 104], [372, 104], [388, 116], [388, 232]], '#7a5436', 4); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
