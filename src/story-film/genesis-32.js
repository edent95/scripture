// 《创世记》第 32 章，「讲成故事」的写法：雅各要回家，哥哥带着四百人迎来；他把礼物、家人一样一样送到前面，最后河边只剩他一个，和一个看不清的人摔跤到天亮。
// 往前走（去见以扫）一律朝右。那个人只画成暗影，天亮后只剩光。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const ROAD = { cx: 200, cy: 160, z: 1.1, sent: 0, back: 0, wait: 0, bow: 0, dusk: 0 };
const BANK = { cx: 200, cy: 160, z: 1.1, come: 0, grip: 0, low: 0, touch: 0, dawn: 0, light: 0, gone: 0, moon: 90, up: 0, x: 0 };
const START = {
  part: { cx: 200, cy: 160, z: 1.1, go: 0 },
  trick: { cx: 200, cy: 170, z: 1.3, ask: 0 }, trickAgain: { cx: 210, cy: 170, z: 1.4, ask: 1 },
  angels: { cx: 200, cy: 150, z: 1.2, lit: 0, walk: 0 },
  road: ROAD, roadBack: { ...ROAD, sent: 1, wait: 1 },
  host: { cx: 200, cy: 150, z: 1.1, near: 0 },
  camps: { cx: 200, cy: 160, z: 1.4, gap: 0 },
  pray: { cx: 200, cy: 165, z: 1.2, up: 0 },
  young: { x: 0 }, tent: { cx: 200, cy: 185, z: 1.3 }, sand: { z: 1.5, cx: 200, cy: 190 },
  pick: { cx: 200, cy: 170, z: 1.2, give: 0 },
  ask: { cx: 200, cy: 160, z: 1.2, n: 0 },
  droves: { cx: 900, cy: 150, z: 1.15 },
  wake: { cx: 200, cy: 180, z: 1.3 },
  ford: { cx: 200, cy: 165, z: 1.2, u: 0 },
  bank: BANK, bankLate: { ...BANK, come: 1, grip: 1, low: 1, touch: 1, dawn: 0.35, moon: 380 },
  bankAlone: { ...BANK, come: 1, dawn: 1, gone: 1, low: 1 },
  rise: { cx: 160, cy: 160, z: 1.4, x: 60, dust: 0 },
};
export const BEATS = chain(START, [
  ['天刚亮，拉班亲了他的孙儿', 'part', 6, { cx: 175, cy: 162, z: 1.35 }],
  ['雅各等到舅舅的人翻过了山头', 'part', 7, { go: 1, cx: 150, cy: 146, z: 0.82 }],
  ['他在胳膊上裹着山羊皮', 'trick', 7, { cx: 214, cy: 176, z: 1.75 }],
  ['要回家，就得见以扫', 'part', 5, { go: 1, cx: 238, cy: 148, z: 2.1 }],
  ['路上，上帝的使者们遇见', 'angels', 7, { lit: 1, cx: 215, cy: 134, z: 0.85 }],
  ['雅各看了很久，然后牵起骆驼', 'angels', 7, { lit: 0.35, walk: 1, cx: 170, cy: 158, z: 1.5 }],
  ['他先派了几个人，到南边的山地', 'road', 6, { cx: 190, cy: 150, z: 0.95 }],
  ['该怎么说，雅各一句一句教', 'road', 6, { cx: 196, cy: 164, z: 1.8 }],
  ['他出生的时候，一只手抓着', 'road', 6, { bow: 1, cx: 150, cy: 160, z: 2.5 }],
  ['人走了。雅各天天往南边的路上看', 'road', 8, { sent: 1, wait: 1, bow: 0, dusk: 1, cx: 205, cy: 146, z: 0.9 }],
  ['他们回来了，满头是汗', 'roadBack', 6, { back: 1, cx: 190, cy: 164, z: 1.6 }],
  ['四百个人。', 'host', 6, { near: 0.4, cx: 230, cy: 142, z: 0.8 }],
  ['以扫是高兴，还是生气', 'host', 6, { near: 1, cx: 172, cy: 150, z: 1.9 }],
  ['他把人、羊群、牛群和骆驼分成', 'camps', 8, { gap: 1, z: 0.72, cy: 142 }],
  ['说完，他看看这一边', 'camps', 6, { gap: 1, cx: 200, cy: 166, z: 1.22 }],
  ['雅各走到营外，一个人跪下来', 'pray', 6, { cx: 190, cy: 148, z: 0.95 }],
  ['这话是上帝对他说的', 'pray', 6, { cx: 172, cy: 176, z: 2.1, up: 1 }],
  ['那一年他一个人逃出来', 'young', 7, { x: 1 }],
  ['他才把最怕的事说出口', 'pray', 6, { cx: 176, cy: 190, z: 2.9, up: 0 }],
  ['帐篷里，孩子们已经睡着了', 'tent', 7, { cx: 214, cy: 196, z: 1.6 }],
  ['使你的后代像海边的沙', 'sand', 7, { z: 0.95, cy: 150 }],
  ['他说完了，跪在那里等', 'pray', 7, { cx: 225, cy: 128, z: 0.78, up: 1 }],
  ['走进羊群，开始挑', 'pick', 6, { cx: 196, cy: 178, z: 1.7 }],
  ['五百多头，全是送给以扫的', 'pick', 6, { cx: 230, cy: 150, z: 0.85 }],
  ['他把它们一群一群分开', 'pick', 6, { give: 1, cx: 226, cy: 164, z: 1.9 }],
  ['走在最前面的那个仆人要记住', 'ask', 7, { cx: 206, cy: 162, z: 1.4 }],
  ['雅各在心里算', 'pick', 6, { give: 1, cx: 172, cy: 146, z: 2.6 }],
  ['牲畜一群接一群，走进黑暗里', 'droves', 9, { cx: 60, cy: 142, z: 0.8 }],
  ['可是他躺不住。当夜', 'wake', 6, { cx: 190, cy: 178, z: 1.5 }],
  ['水又黑又凉。雅各走在最前面', 'ford', 8, { u: 0.55, cx: 230, cy: 152, z: 0.95 }],
  ['约瑟还小，坐在骆驼上', 'ford', 6, { u: 0.75, cx: 226, cy: 132, z: 1.9 }],
  ['对岸点起了火', 'bank', 6, { cx: 210, cy: 150, z: 0.9 }],
  ['他身边再也没有什么可以挡', 'bank', 6, { cx: 172, cy: 162, z: 1.9 }],
  ['黑暗里，有一个人朝他走过来', 'bank', 6, { come: 0.6, cx: 250, cy: 156, z: 1.3 }],
  ['雅各看不清他的脸', 'bank', 6, { come: 1, grip: 1, cx: 204, cy: 160, z: 1.8 }],
  ['只有喘气', 'bank', 6, { x: -24, moon: 150, cx: 186, cy: 240, z: 3.1 }],
  ['月亮从这边的山头', 'bank', 8, { x: 20, moon: 330, cx: 214, cy: 134, z: 0.82 }],
  ['这一夜，他没有办法，也没有跑', 'bank', 6, { x: 0, moon: 350, cx: 200, cy: 146, z: 2.3 }],
  ['伸手碰了一下他的大腿窝', 'bank', 6, { touch: 1, cx: 196, cy: 190, z: 2.5 }],
  ['雅各站不住了。可是他的两只胳膊', 'bank', 6, { low: 1, moon: 375, cx: 206, cy: 172, z: 1.9 }],
  ['东边的山慢慢发白', 'bank', 7, { dawn: 0.45, moon: 390, cx: 225, cy: 144, z: 1 }],
  ['你不给我祝福，我就不放你走', 'bank', 6, { dawn: 0.5, cx: 194, cy: 178, z: 2.4 }],
  ['二十年前，父亲也这样问过他', 'trickAgain', 7, { ask: 1, cx: 236, cy: 164, z: 2.1 }],
  ['这一次，他说：「雅各。」', 'bankLate', 6, { dawn: 0.6, light: 0.3, cx: 180, cy: 172, z: 2.6 }],
  ['你的名字不要再叫雅各', 'bankLate', 7, { dawn: 0.75, light: 0.6, cx: 212, cy: 146, z: 1.4 }],
  ['光在那人的背后', 'bankLate', 6, { dawn: 0.85, light: 0.85, up: 1, cx: 222, cy: 140, z: 2 }],
  ['那人没有说自己是谁', 'bankLate', 7, { dawn: 1, light: 1, gone: 1, up: 1, cx: 210, cy: 142, z: 1.15 }],
  ['河边只剩下雅各，和一地踩乱', 'bankAlone', 6, { cx: 200, cy: 212, z: 2 }],
  ['我面对面见了上帝', 'bankAlone', 6, { up: 1, cx: 196, cy: 146, z: 0.85 }],
  ['他撑着手杖站起来', 'rise', 7, { x: 150, cx: 180, cy: 154, z: 1.25 }],
  ['他瘸了。走一步', 'rise', 8, { x: 218, cx: 200, cy: 184, z: 2 }],
  ['孩子们看见父亲走路的样子', 'rise', 6, { x: 236, cx: 300, cy: 160, z: 1.3 }],
  ['雅各抬起头，往远处看', 'rise', 8, { x: 240, dust: 1, cx: 350, cy: 146, z: 0.95 }],
]);

const F = FOLK, dye = (f, cloth, shade, more = {}) => ({ ...f, cloth, top: cloth, shade, ...more });
const DARK = '#10132c', MORE = {
  shade: { skin: DARK, hair: DARK, top: DARK, edge: DARK, cloth: DARK, shade: DARK, sash: DARK, far: DARK, gown: 1 },
  bilhah: { ...F.woman, cloth: '#a07a5a', top: '#a07a5a', shade: '#7d5c42', sash: '#e6cfa0', wrap: '#dcc4a4', band: '#7d5c42' }, zilpah: { ...F.woman2, cloth: '#8a8f9a', top: '#8a8f9a', shade: '#6a6f7c', sash: '#d8c79a', wrap: '#cfd2d8', band: '#6a6f7c' },
  kid1: dye(F.child, '#7a8f5a', '#5d7042'), kid2: dye(F.child, '#b0605a', '#8c4844'), kid3: dye(F.child, '#7f86b8', '#626898'), kid4: F.child,
  joe: dye(F.child, '#3f8f8a', '#2f706c', { sash: '#c2413c' }),
};
const KID = ['kid1', 'kid2', 'kid3', 'kid4'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, wash, lens, cam, sky, flat, bush, rock, sheep, camel, donkey, tent, staff, dust, ridge, stars, blaze, oil, soldier, jar, above } = S;
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, k) => { const p = hex(a), q = hex(b); return `rgb(${p.map((v, i) => Math.round(lerp(v, q[i], cl(k)))).join(',')})`; };
  const goat = (x, y, k, now, c = '#6a4a3a', face = 1) => { sheep(x, y, k, now, c, face); put(x, y, k, () => { limb([[16, -25], [11, -33]], '#d8c79a', 2); limb([[19, -25], [16, -34]], '#d8c79a', 2); }, 0, face); };
  const cow = (x, y, k, now, { face = 1, go = 0, c = '#a8683f', d = '#84502f' } = {}) => put(x, y, k, () => { [[-19, d], [15, d], [-14, c], [20, c]].forEach(([u, q], i) => { const w = go ? Math.sin(now * 5 + i * 1.7) * 6 : 0; limb([[u, -22], [u + w * 0.4, -11], [u + w, -1]], q, 6); }); oval(0, -33, 27, 14, c); oval(-6, -36, 9, 6, '#ead9bd'); limb([[24, -40], [33, -44]], c, 12); limb([[34, -44], [42, -36]], c, 10); limb([[30, -51], [25, -61]], '#e8dcc0', 2.6); limb([[36, -51], [41, -61]], '#e8dcc0', 2.6); limb([[-26, -36], [-31, -16]], d, 2.6); }, 0, face);
  /** 夜里盖一层蓝，天亮时没有 */
  const veil = (c, a) => { if (a > 0.01) { g.fillStyle = `rgba(${c},${a})`; g.fillRect(-1700, -1000, 4000, 2600); } };
  /** 胳膊上裹的山羊皮：手在 (x, y)，往回一截 */
  const fur = (x, y, rot) => put(x, y, 1, () => { for (let n = 0; n < 9; n++) limb([[-7 + n * 1.8, n % 2 ? -3.4 : 3.4], [-6 + n * 1.8, n % 2 ? -5.6 : 6.2]], '#5d4030', 1.5); oval(0, 0, 8.6, 4.8, '#6f4d38'); }, rot);
  const herd = (list, now, go = 0) => list.forEach(([w, x, y, k, f = 1], i) => (w === 's' ? sheep(x, y, k, now, i % 3 ? '#f2ead9' : '#e2d5bd', f) : w === 'g' ? goat(x, y, k, now, i % 2 ? '#6a4a3a' : '#8a6a50', f) : w === 'c' ? camel(x, y, k, now + i, { face: f, go }) : w === 'd' ? donkey(x, y, k, now + i, { face: f, go }) : cow(x, y, k, now + i, { face: f, go, c: i % 2 ? '#a8683f' : '#7a5240', d: i % 2 ? '#84502f' : '#5d3d30' })));
  /** 一大队人：近处几排，往后越来越小 */
  const troop = (x0, y0, now, rows = 7, col = 20) => { for (let r = 0; r < rows; r++) for (let n = 0; n < col; n++) { const k = 0.75 + r * 0.16; soldier(x0 + n * 25 + (r % 2) * 12 + RN[r * 20 + n] * 7 - r * 12, y0 + r * 7 + Math.abs(Math.sin(now * 4 + n + r)) * 1.4, k, ['#7a4a38', '#8a5a3c', '#6a4038'][(n + r) % 3], '#4a2a20'); } };
const cloud = (x, y, w, a, now, c = '226,186,132') => { for (let n = 0; n < 8; n++) { const u = (n / 7 - 0.5) * 2, r = w * (0.34 + 0.14 * RN[n + 5]); g.save(); g.translate(x + u * w * 0.75 + Math.sin(now * 0.5 + n) * 5, y - r * 0.22 - RN[n + 60] * w * 0.08); g.scale(1, 0.55); glow(0, 0, r, a, c); g.restore(); } };

  const bank = ({ s, now, p }) => {
    const v = cam(p, now), d = p.dawn, N = (a, b) => mix(a, b, d);
    sky('night', v, now, { sun: null, hills: null });
    fade(d, () => wash(['#3a4578', '#a87f98', '#f3b98a', '#fbe2b0']));
    lens(v, 0.14, () => { const m = 1 - ramp(d, 0.3, 0.9), my = 62 - Math.sin(cl((p.moon - 60) / 360) * Math.PI) * 44; glow(p.moon, my, 100, 0.5 * m, '200,215,255'); oval(p.moon, my, 13, 13, `rgba(241,236,216,${m})`); glow(330, 170, 260, 0.75 * ramp(d, 0.2, 0.8), '255,214,150'); });
    lens(v, 0.28, () => ridge(182, 40, N('#232a56', '#a98196'), 0.011, 1)); lens(v, 0.5, () => ridge(196, 24, N('#1b2148', '#86667f'), 0.016, 3));
    lens(v, 0.8, () => { box(-1600, 194, 3600, 90, N('#161b3c', '#8f7468')); tent(330, 198, 0.34, 0.8 * (1 - d)); tent(384, 199, 0.4, 0.8 * (1 - d)); tent(44, 198, 0.3, 0.6 * (1 - d)); blaze(292, 199, 8, 11 * (1 - d * 0.8), now); });
    lens(v, 1, () => {
      box(-1600, 204, 3600, 60, N('#1c2b5a', '#c99c8c')); for (let n = 0; n < 34; n++) { const x = ((RN[n] * 1100 + now * 14) % 1100) - 340, y = 208 + RN[n + 40] * 16; limb([[x, y], [x + 18 + RN[n + 9] * 16, y]], N('#4a62a0', '#ffe3bb'), 1.5); }
      poly([[-1500, 900], [-1500, 226], [-60, 228], [80, 225], [230, 228], [420, 225], [1900, 227], [1900, 900]], N('#262b4c', '#a07d62')); for (let n = 0; n < 8; n++) rock(-180 + n * 104 + RN[n] * 40, 231, 0.3 + RN[n + 8] * 0.28, N('#363c62', '#b8977a'), N('#2b3054', '#927257'));
      // 踩乱的泥
      const mud = ramp(p.grip + p.gone + p.touch, 0, 1); for (let n = 0; n < 26; n++) oval(140 + RN[n + 100] * 130, 242 + RN[n + 130] * 20, 7, 2.6, N('#181c38', '#7d5d48').replace('rgb', 'rgba').replace(')', `,${0.8 * mud})`), RN[n] - 0.5);
      const heave = p.grip * (1 - p.low * 0.7), X = p.x * p.grip + Math.sin(now * 0.9) * 6 * heave, push = Math.sin(now * 1.7) * 0.07 * heave, gr = p.grip * (1 - p.gone), low = p.low;
      const jx = 176 + X, sx = lerp(430, 230, p.come) + X, going = p.come > 0.02 && p.come < 0.98 && s < 5.4;
      if (p.light > 0) { glow(sx - 2, 172, 150, 0.95 * p.light, '255,240,205'); above(sx - 6, 216, p.light * 0.8, now); }
      if (p.come > 0.02 && p.gone < 0.6) { const t = p.touch * (1 - low); person('shade', sx, 247, { k: 1.06, face: -1, step: going ? now * 4.6 : gr > 0.3 ? 1.57 : null, lean: lerp(0.02, 0.34, gr) * (1 - low * 0.5) - push, nod: 0.1 * gr + 0.16 * low, h1: gr > 0.2 ? [lerp(lerp(34, 44, t), 31, low), lerp(lerp(-72, -50, t), -58, low)] : undefined, h2: gr > 0.2 ? [lerp(36, 32, low), lerp(-62, -66, low)] : undefined, rim: 0.9 * (1 - d), rimC: '120,150,235' }); }
      person('jacob', jx, 247, { sit: low, seat: 19, step: gr > 0.3 && low < 0.1 ? 1.57 : null, lean: low > 0.05 ? lerp(0.32, lerp(0.24, 0.02, p.up), low) * (p.gone > 0.5 ? 0.5 : 1) : 0.34 * gr + push, nod: lerp(gr * 0.16, lerp(0.22, -0.42, p.up), low) + (gr < 0.1 && low < 0.1 ? 0.12 : 0), h1: gr > 0.2 ? [lerp(35, 38, low), lerp(-66, -44, low)] : low > 0.5 ? [22, -24] : undefined, h2: gr > 0.2 ? [lerp(34, 37, low), lerp(-74, -38, low)] : undefined, rim: 0.5 * (1 - d), rimC: '150,170,235' });
      if (p.touch > 0 && low < 0.9) { const f = p.touch * (1 - low) * (0.7 + 0.3 * Math.sin(now * 5)); glow(jx + 7, 202, 34, 0.9 * f, '255,236,190'); }
      if (p.touch > 0 && low < 0.9) { const t = p.touch * (1 - low), hx = lerp(sx - 22, jx + 9, t), hy = lerp(186, 203, t); const ex = lerp(sx - 20, sx - 14, t), ey = lerp(188, 204, t), Q = []; for (let i = 0; i <= 12; i++) { const q = i / 12; Q.push([(1 - q) ** 2 * (sx - 6) + 2 * q * (1 - q) * ex + q * q * hx, (1 - q) ** 2 * 180 + 2 * q * (1 - q) * ey + q * q * hy]); } limb(Q, '#1a1f3f', 7.5); oval(hx, hy, 4.8, 4.2, '#1a1f3f'); }
      if (p.light > 0) { const a = p.light; glow(sx - 4, 180, 60 + 26 * ramp(p.gone, 0, 0.6), cl(a * a * (0.5 + p.gone)), '255,250,232'); if (p.gone > 0.2) { glow(sx - 6, 196, 74, p.gone * a, '255,250,232'); glow(sx - 6, 160, 70, p.gone * a, '255,250,232'); } }
      if (p.gone > 0.5 || p.come < 0.5) { limb([[118, 262], [166, 256]], N('#7a5a4a', '#8a5a34'), 3); }
    });
  };
  const road = ({ s, now, p, B }) => {
    const v = cam(p, now), k = p.dusk; sky('day', v, now, { sun: [300, 40, 17], hills: ['#a99a94', '#93806f'] }); if (k > 0) fade(k, () => sky('dusk', v, now, { sun: [330, 138, 19], hills: ['#8a6480', '#6d4d6c'] }));
    lens(v, 1, () => {
      const N = (a, b) => mix(a, b, k); flat(218, N('#c8a06c', '#9a6f5a')); poly([[90, 262], [330, 236], [520, 220], [640, 214], [650, 217], [560, 228], [400, 250], [230, 290]], N('#e2c08c', '#c98f68'));
      tent(-6, 230, 0.95, k * 0.8); bush(300, 226, 0.6); bush(452, 262, 0.8); rock(90, 262, 0.6); for (const [x, y] of [[-70, 246], [-104, 250], [-40, 256]]) sheep(x, y, 0.8, now);
      const go = p.sent, bk = p.back, gx = bk > 0 ? lerp(430, 0, bk) : go * 420, mv = bk > 0 ? bk < 0.98 : go > 0.02 && go < 0.99, f = bk > 0 || go < 0.05 ? -1 : 1, y = lerp(246, 218, cl(gx / 420)), z = lerp(1, 0.34, cl(gx / 420));
      if (gx < 418 || go < 0.99) { person('man2', 262 + gx * 0.98, y + 1, { k: z, face: f, step: mv ? now * 8 : null, nod: bk > 0.9 ? 0.3 : 0.12, lean: bk > 0 ? 0.24 : 0, h1: bk > 0.9 ? [10, -46] : undefined }); person('servant', 222 + gx * 1.05, y + 3, { k: z, face: f, step: mv ? now * 8 + 1.4 : null, nod: 0.08, lean: bk > 0 ? 0.2 : 0, h1: bk > 0.9 ? [-16, -88 + Math.sin(now * 3) * 2] : undefined }); }
      const teach = go < 0.1 && bk === 0 && p.bow < 0.4; person('jacob', 152, 248, { lean: 0.42 * p.bow, nod: 0.36 * p.bow + (bk > 0.9 ? -0.02 : 0), h1: p.bow > 0.4 ? [16, -46] : teach ? [30, -58 + Math.sin(now * 2.2) * 5] : go > 0.5 && bk < 0.5 ? [12, -88] : undefined, h2: p.bow > 0.4 ? [12, -42] : undefined }); if (go > 0.5 && bk < 0.5) staff(142, 248, 86);
      if (mv) dust(252, now, 0.14);
    });
  };

  return {
    /** 早晨的山上：拉班一家回去，雅各望着 */
    part({ now, p }) {
      const v = cam(p, now), u = p.go; sky('dawn', v, now, { sun: [300, 130, 18], hills: ['#8f7490', '#75607a'] });
      lens(v, 1, () => {
        flat(220, '#b08c62'); poly([[-900, 214], [-300, 212], [120, 240], [420, 250], [900, 236], [900, 250], [420, 268], [100, 258], [-300, 222], [-900, 222]], '#d3ae7c'); bush(20, 224, 0.6); bush(420, 226, 0.9);
        put(120, 228, 1, () => { for (const [a, b, c] of [[-18, 0, 0.7], [6, 0, 0.8], [26, 0, 0.6], [-5, -12, 0.6], [12, -13, 0.5]]) rock(a, b, c); }); // 昨天立约的石堆
        const x = lerp(158, -170, u), k = lerp(1, 0.4, u), y = lerp(248, 220, u), b = u > 0.02 && u < 0.99; camel(x - 90 * k, y - 4, 0.8 * k, now, { face: -1, load: 1, go: b }); person('man', x - 34 * k, y, { k, face: -1, step: b ? now * 6 : null }); person('laban', x, y, { k, face: u > 0.05 ? -1 : 1, step: b ? now * 6 + 1 : null, lean: u > 0.05 ? 0 : 0.34, nod: u > 0.05 ? 0 : 0.2, h1: u > 0.05 ? undefined : [30, -52], h2: u > 0.05 ? undefined : [26, -46] });
        camel(410, 246, 1.05, now, { face: 1, load: 1 }); person('leah', 320, 248, { face: -1, nod: 0.06 }); person('rachel', 292, 249, { face: -1, nod: 0.1, h1: [12, -46] });
        person('kid1', 196, 249, { k: 0.62, face: -1, nod: -0.1 }); person('kid2', 340, 252, { k: 0.56, face: -1 }); person('joe', 274, 252, { k: 0.46, face: -1 });
        person('jacob', 238, 249, { face: u > 0.6 && p.cx > 200 ? 1 : -1, nod: 0.04, h1: [14, -56] }); staff(p.cx > 200 && u > 0.6 ? 252 : 224, 250, 88);
      });
    },
    /** 二十年前的帐篷：雅各穿着哥哥的衣服，胳膊上是山羊皮 */
    trick({ now, p }) {
      const v = cam(p, now); wash(['#2a1c2e', '#4a3040', '#6a4448']);
      lens(v, 0.8, () => { for (let n = -6; n < 16; n++) poly([[n * 60, -120], [n * 60 + 30, -120], [n * 60 + 44, 230], [n * 60 + 8, 230]], n % 2 ? 'rgba(20,10,24,.22)' : 'rgba(255,200,150,.04)'); limb([[60, -100], [60, 226]], '#6f4a38', 6); limb([[372, -100], [372, 226]], '#6f4a38', 6); });
      lens(v, 1, () => {
        flat(222, '#5a3a3a'); poly([[60, 232], [400, 232], [440, 270], [20, 270]], '#8a4640'); for (let n = 0; n < 9; n++) limb([[76 + n * 38, 233], [44 + n * 46, 269]], '#b87858', 1.8);
        oil(344, 226, 1.5, now); glow(320, 180, 200, 0.35); box(96, 214, 92, 26, '#7a5a48', 5); box(96, 208, 92, 12, '#c9b48a', 6); box(92, 196, 26, 18, '#a8806a', 7);
        person('isaacold', 160, 240, { sit: 1, seat: 28, lean: 0.14, nod: 0.02, h1: [lerp(38, 42, p.ask), -50 + Math.sin(now * 1.6) * 1.5], h2: p.ask > 0.5 ? [30, -30] : undefined });
        const hx = 204, hy = 200; person('robed', 244, 246, { face: -1, sit: 1, seat: 18, lean: 0.24, nod: lerp(0.2, 0.42, p.ask), h1: [38, -45], h2: [32, -36] }); fur(hx + 13, hy + 3, 0.3); fur(hx + 19, hy + 12, 0.35);
      });
    },
    get trickAgain() { return this.trick; },
    /** 上帝的营：地平线上一座一座光 */
    angels({ now, p }) {
      const v = cam(p, now), a = p.lit; sky('dusk', v, now, { sun: null, hills: ['#6a4c74', '#553c62'] });
      lens(v, 0.6, () => { for (let n = 0; n < 9; n++) { const x = 196 + n * 38 + RN[n] * 14, y = 192 - Math.sin(n * 0.9) * 8, h = 60 + RN[n + 9] * 44, q = a * (0.7 + 0.3 * Math.sin(now * 1.1 + n * 1.7)); g.save(); g.translate(x, y - h * 0.45); g.scale(0.3, 1); glow(0, 0, h, 0.95 * q, '255,240,200'); g.restore(); glow(x, y - 6, 34, 0.7 * q, '255,226,160'); } });
      lens(v, 1, () => { flat(216, '#6d4c5c'); poly([[-900, 246], [900, 240], [900, 262], [-900, 270]], '#93687a'); bush(26, 230, 0.7, '#5a5a5a'); const x = lerp(120, 156, p.walk), st = p.walk > 0.02 && p.walk < 0.98 ? now * 5 : null; if (a > 0.05) glow(230, 214, 190, 0.35 * a, '255,226,170'); camel(x - 92, 250, 1, now, { load: 1, go: st !== null }); limb([[x - 36, 170], [x - 16, 196], [x - 8, 206]], '#c9a26a', 1.6); person('jacob', x, 252, { step: st, nod: -0.1 * a, h1: p.walk > 0.05 ? undefined : [16, -60], h2: [-10, -46] }); });
    },
    road, roadBack: road,
    /** 雅各心里看见的：以扫带着四百人 */
    host({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: [200, 120, 30], hills: ['#6a2a26', '#54201f'] }); lens(v, 0.55, () => { cloud(320, 186, 330, 0.22, now, '250,180,110'); });
      lens(v, 1, () => { flat(206, '#4a2220'); troop(150, 206, now, 7, 22); cloud(330, 262, 320, 0.13, now, '250,180,110'); const x = lerp(196, 168, p.near); person('esau', x, 264, { k: 1.14, face: -1, step: now * 3.4, nod: 0.06 }); limb([[x - 24, 266], [x - 24, 138]], '#c99a62', 3); poly([[x - 28, 140], [x - 24, 122], [x - 20, 140]], '#e8d3a0'); });
    },
    /** 一个营分成两个 */
    camps({ now, p }) {
      const v = cam(p, now), G = p.gap * 78; sky('dusk', v, now, { sun: [200, 150, 18], hills: ['#8a6480', '#6d4d6c'] });
      lens(v, 1, () => {
        flat(214, '#9a7058'); if (p.gap > 0) glow(200, 240, 100, 0.18 * p.gap, '255,220,170'); const mv = p.gap > 0.02 && p.gap < 0.98;
        for (const e of [-1, 1]) { const O = (x) => 200 + e * (x + G); tent(O(118), 222, 0.62, 0.7); tent(O(210), 224, 0.74, 0.7); camel(O(160), 240, 0.72, now, { face: e, go: mv }); cow(O(70), 246, 0.72, now, { face: e, go: mv }); cow(O(104), 254, 0.72, now + 2, { face: e, go: mv }); for (let n = 0; n < 9; n++) sheep(O(44 + (n % 5) * 24 + (n > 4 ? 10 : 0)), n > 4 ? 270 : 260, 0.6, now, n % 3 ? '#f2ead9' : '#8a6a50', e); person(e < 0 ? 'leah' : 'rachel', O(38), 250, { k: 0.72, face: -e }); person(e < 0 ? 'kid1' : 'joe', O(56), 251, { k: 0.42, face: -e }); person(e < 0 ? 'bilhah' : 'zilpah', O(140), 252, { k: 0.72, face: -e }); person(e < 0 ? 'kid2' : 'kid3', O(156), 254, { k: 0.4, face: -e }); }
        const t = p.z > 1.5 ? Math.sin(now * 0.9) : -1; person('jacob', 200, 256, { k: 0.84, face: t > 0 ? 1 : -1, nod: 0.06, h1: p.gap > 0.9 ? [8, -58] : [34, -70] });
      });
    },
    /** 营外的坡上，跪着祷告 */
    pray({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [310, 44, 13], hills: ['#2c3160', '#232650'] });
      lens(v, 0.8, () => { box(-1600, 206, 3600, 60, '#1d2246'); tent(320, 212, 0.44, 0.9); tent(372, 214, 0.5, 0.9); tent(436, 213, 0.44, 0.9); for (let n = 0; n < 9; n++) sheep(270 + n * 22, 222 + (n % 2) * 4, 0.34, now, '#8a8cae'); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 216], [-60, 220], [90, 232], [250, 246], [420, 262], [1900, 300], [1900, 900]], '#33385c'); rock(76, 234, 0.7, '#4a4f78', '#3a3f66'); glow(170, 190, 110, 0.22, '200,215,255'); person('jacob', 166, 246, { sit: 1, seat: 18, lean: lerp(0.32, 0.04, p.up), nod: lerp(0.5, -0.34, p.up), h1: p.up > 0.5 ? [27, -48] : [23, -34], h2: p.up > 0.5 ? [24, -44] : [20, -31] }); limb([[lerp(191, 195, p.up), 200 + 8 * (1 - p.up) - 40], [lerp(186, 190, p.up), 254]], '#a06c40', 3.4); });
    },
    /** 那一年：一个人，一根手杖，过约旦河 */
    young({ s, now }) {
      const u = cl(s / 6.6), x = lerp(330, 96, u), v = { cx: lerp(270, 176, u), cy: 146, z: 0.95 }; sky('dusk', v, now, { sun: [90, 140, 20], hills: ['#8a6480', '#6d4d6c'] });
      lens(v, 1, () => { flat(216, '#8a6456'); box(-1600, 236, 3600, 34, '#7a6f9a'); for (let n = 0; n < 26; n++) { const w = ((RN[n] * 1000 + now * 16) % 1000) - 300, y = 240 + RN[n + 30] * 26; limb([[w, y], [w + 22, y]], '#e8a98a', 1.6); } for (let n = 0; n < 12; n++) limb([[-160 + n * 66, 236], [-157 + n * 66 + Math.sin(now + n) * 2, 214 - RN[n] * 10]], '#5a5a48', 2.4); const X = 400 - x; person('jacob', X, 254, { k: 0.86, step: now * 4.4, lean: 0.12, h1: [20, -46] }); limb([[X + 18, 186], [X + 20, 262]], '#8a5a34', 3); box(-1600, 248, 3600, 26, '#6d6490'); for (let n = 0; n < 5; n++) limb([[X - 24 + n * 10, 250 + (n % 2) * 3], [X - 16 + n * 10, 250 + (n % 2) * 3]], '#f3c9a8', 1.6); flat(272, '#6f4e4c'); });
    },
    /** 睡着的孩子 */
    tent({ now, p }) {
      const v = cam(p, now); wash(['#231a30', '#3c2a3e', '#5a3c44']); lens(v, 0.8, () => { for (let n = -6; n < 16; n++) poly([[n * 60, -120], [n * 60 + 30, -120], [n * 60 + 44, 230], [n * 60 + 8, 230]], 'rgba(20,10,24,.2)'); limb([[70, -100], [70, 226]], '#6f4a38', 6); });
      lens(v, 1, () => { flat(212, '#4c3238'); oil(70, 226, 1.3, now); person('rachel', 108, 246, { sit: 1, seat: 12, legs: 'cross', nod: 0.36, lean: 0.16, h1: [32, -20] });
        const cs = ['#3f8f8a', '#c9a04a', '#b0605a', '#7f86b8', '#7a8f5a', '#a9705a'], one = (x, y, c, i) => { const b = Math.sin(now * 1.2 + i) * 0.9; oval(x - 1, y - 1, 15, 5, '#d9c49a'); oval(x, y - 9, 9.6, 8.6, '#2a1a18'); oval(x + 2.4, y - 7.8, 7.4, 7, '#b57c55'); limb([[x + 3, y - 10.4], [x + 6.4, y - 9.6]], '#5a3524', 1.3); const T = [[x + 9, y + 1], [x + 9, y - 9], [x + 15, y - 14 - b], [x + 28, y - 15.5 - b], [x + 42, y - 13], [x + 58, y - 11], [x + 68, y - 11.5], [x + 74, y - 7], [x + 75, y + 1]]; poly(T, c); limb([[x + 12, y - 0.5], [x + 11, y - 9], [x + 16, y - 13 - b]], '#f0dcb0', 2.6); limb([[x + 30, y - 9], [x + 52, y - 6]], 'rgba(30,16,30,.22)', 1.6); };
        poly([[134, 226], [424, 226], [446, 286], [122, 286]], '#7a4640'); for (let i = 0; i < 6; i++) one((i % 2 ? 248 : 158) - (i >> 1) * 5, 239 + (i >> 1) * 15 + (i % 2) * 3, cs[i], i); });
    },
    /** 海边的沙，数不过来 */
    sand({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [290, 50, 14], hills: null }); lens(v, 1, () => { box(-1600, 168, 3600, 400, '#24386a'); for (let n = 0; n < 40; n++) { const x = -260 + RN[n] * 920, y = 172 + RN[n + 50] * 32; limb([[x, y], [x + 20 + Math.sin(now + n) * 5, y]], n % 4 ? '#3f5a94' : '#a8bfe6', 1.4); } const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 208 + Math.sin(x * 0.012) * 9 + Math.sin(now * 0.8 + x * 0.004) * 4]); limb(q.slice(1), '#dce6f6', 4); q.push([1900, 900]); poly(q, '#b59a78'); for (let n = 0; n < 340; n++) { const y = 218 + RN[n] * RN[n] * 110, x = -280 + ((n * 137.5) % 960); oval(x, y, 1 + (y - 210) * 0.012, 0.9 + (y - 210) * 0.01, n % 3 ? '#e8d2a8' : `rgba(255,248,220,${0.55 + 0.45 * Math.sin(now * 2 + n)})`); } });
    },
    /** 夜里提着灯挑牲畜，交给仆人 */
    pick({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [80, 40, 12], hills: ['#2c3160', '#232650'] });
      lens(v, 1, () => {
        flat(214, '#3a3a58'); tent(-40, 224, 0.8, 0.5); herd([['c', 350, 228, 0.7, -1], ['c', 410, 230, 0.76], ['o', 300, 228, 0.7], ['o', 462, 240, 0.8, -1], ['d', 380, 246, 0.8], ['g', 66, 232, 0.8], ['g', 100, 234, 0.8, -1], ['s', 250, 232, 0.8], ['s', 330, 244, 0.85], ['s', 46, 248, 0.9]], now);
        glow(188, 200, 150, 0.6, '255,196,110'); person('jacob', 160, 250, { nod: p.give > 0.5 ? 0.02 : 0.28, lean: p.give > 0.5 ? 0 : 0.16, h1: [28, -58], h2: p.give > 0.5 ? undefined : [32, -30] }); limb([[188, 193], [188, 199]], '#c9a26a', 1.4); oil(188, 209, 0.95, now);
        if (p.give > 0.02) { const x = lerp(330, 262, ramp(p.give, 0, 0.9)); person('servant', x, 250, { face: -1, step: p.give < 0.95 ? now * 6 : null, nod: 0.24, h1: [16, -48] }); limb([[x - 16, 252], [x - 16, 172]], '#8a5a34', 3); }
        herd([['g', 104, 262, 1], ['s', 214, 266, 1, -1], ['g', 252, 270, 1.05, -1], ['s', 296, 268, 1.05], ['s', 144, 274, 1.05], ['g', 60, 272, 1.05], ['s', 344, 274, 1.1, -1], ['g', 388, 270, 1.05]], now);
      });
      lens(v, 1, () => glow(188, 200, 120, 0.22, '255,196,110'));
    },
    /** 他想象的那一刻：仆人对以扫说话 */
    ask({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 40, 18], hills: ['#b89a80', '#a88868'] });
      lens(v, 1, () => { flat(214, '#c79f6a'); troop(330, 208, now * 0.2, 5, 9); herd([['g', 60, 236, 0.9], ['g', 24, 242, 0.95], ['g', 92, 248, 0.95], ['g', -14, 238, 0.9], ['g', 48, 258, 1], ['g', 6, 262, 1], ['g', -40, 256, 1]], now); person('servant', 166, 250, { lean: 0.42, nod: 0.24, h1: [-6, -34], h2: [14, -40] }); person('esau', 246, 250, { k: 1.08, face: -1, nod: 0.04, h1: [30, -56 + Math.sin(now * 2) * 3] }); dust(256, now, 0.12); });
    },
    /** 一群一群走进夜里 */
    droves({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [300, 44, 13], hills: ['#2c3160', '#232650'] }); const w = Math.sin(now * 0.3) * 4 + now * 3;
      lens(v, 1, () => {
        flat(216, '#34385a'); poly([[-1500, 236], [1900, 236], [1900, 268], [-1500, 268]], '#474b72'); const st = now * 5.4, sv = (x) => { person('servant', x, 254, { step: st + x, k: 0.95, h1: [20, -50] }); limb([[x + 20, 200], [x + 21, 256]], '#8a5a34', 3); };
        const seen = (x) => Math.abs(x - v.cx) < 760; const row = (k, x0, n, step) => { for (let i = 0; i < n; i++) { const x = x0 + i * step + w; if (seen(x)) herd([[k, x, 246 + (i % 3) * 8 + Math.abs(Math.sin(now * 5 + i)) * 1.4, k === 's' || k === 'g' ? 0.95 : 0.85]], now + i, 1); } };
        row('g', 1010, 9, 26); sv(976 + w); row('s', 740, 9, 26); sv(706 + w); row('c', 470, 3, 76); sv(420 + w); row('o', 230, 4, 50); sv(186 + w); row('d', 40, 3, 46); sv(0 + w);
        tent(-200, 232, 0.9, 0.7); person('jacob', -106, 254, { nod: 0.04, h1: [14, -60] }); oil(-92, 196, 0.8, now);
      });
      veil('14,18,50', 0.18);
    },
    /** 半夜叫醒一家人 */
    wake({ s, now, p }) {
      const v = cam(p, now); wash(['#231a30', '#3c2a3e', '#5a3c44']); lens(v, 0.8, () => { for (let n = -6; n < 16; n++) poly([[n * 60, -120], [n * 60 + 30, -120], [n * 60 + 44, 230], [n * 60 + 8, 230]], 'rgba(20,10,24,.2)'); poly([[-20, 226], [-6, 70], [64, 62], [84, 226]], '#1a2350'); oval(40, 96, 1.4, 1.4, '#eef'); oval(16, 124, 1.2, 1.2, '#eef'); oval(54, 140, 1.2, 1.2, '#eef'); });
      lens(v, 1, () => { flat(216, '#4c3238'); glow(166, 196, 190, 0.55, '255,196,110'); const u = ramp(s, 0.8, 3); person('jacob', 128, 246, { lean: 0.3, nod: 0.2, h1: [36, -48], h2: [26, -66] }); oil(156, 184, 0.9, now); person('rachel', 194, 248, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: lerp(0.5, -0.1, u) }); person('joe', 224, 250, { k: 0.5, face: -1, sit: 1, seat: 14, legs: 'cross', nod: lerp(0.6, 0, u), h1: [10, lerp(-20, -64, u)] }); person('leah', 288, 248, { face: -1, nod: 0.06, h1: [14, -50] }); person('kid1', 256, 252, { k: 0.64, face: -1 }); person('kid2', 318, 252, { k: 0.6, face: -1 }); person('kid3', 340, 254, { k: 0.52, face: -1 }); });
    },
    /** 雅博河的渡口：雅各在前面探路 */
    ford({ now, p }) {
      const v = cam(p, now), X = p.u * 190; sky('night', v, now, { sun: [320, 40, 13], hills: ['#262c5a', '#1e2450'] });
      lens(v, 0.5, () => { poly([[-1500, 500], [-1500, 60], [-120, 90], [40, 190], [40, 500]], '#1c2148'); poly([[1900, 500], [1900, 50], [560, 80], [400, 190], [400, 500]], '#1c2148'); });
      lens(v, 1, () => {
        flat(212, '#22305e'); poly([[-1500, 900], [-1500, 214], [-60, 218], [20, 250], [30, 900]], '#33385c'); poly([[1900, 900], [1900, 212], [520, 216], [440, 250], [430, 900]], '#33385c');
        const st = now * 4, y = 250, rope = (a, b) => limb([[a, 176], [b, 192]], '#c9a26a', 1.5);
        const cx = 60 + X; person('bilhah', cx - 120, y + 2, { k: 0.95, step: st + 3 }); person('kid2', cx - 146, y - 2, { k: 0.66, step: st }); person('kid3', cx - 94, y - 2, { k: 0.62, step: st + 2 });
        camel(cx - 10, y, 1.1, now, { go: 1 }); poly([[cx - 34, 188], [cx + 12, 188], [cx + 16, 214], [cx - 38, 214]], '#b8433a'); limb([[cx - 38, 214], [cx + 16, 214]], '#f0c46a', 2); person('rachel', cx - 14, 196, { sit: 1, seat: 13, k: 0.92, lean: 0.06, nod: 0.12, h1: [22, -26], h2: [24, -22] }); person('joe', cx + 3, 193, { sit: 1, seat: 10, k: 0.5, lean: -0.1, nod: -0.05 });
        rope(cx + 52, cx + 92); person('leah', cx - 60, y + 6, { k: 0.95, step: st + 1 }); person('kid1', cx + 66, y + 4, { k: 0.68, step: st + 2 });
        person('jacob', cx + 104, y + 4, { step: st, lean: 0.12, h1: [26, -50], h2: [-8, -54] }); limb([[cx + 130, 178], [cx + 138, 262]], '#a06c40', 3);
        for (let r = 0; r < 4; r++) { const q = []; for (let x = 10; x <= 450; x += 12) q.push([x, 232 + r * 14 + Math.sin(x * 0.05 + now * 2 + r * 2) * 2.4]); poly([...q, [450, 900], [10, 900]], ['rgba(38,56,108,.72)', 'rgba(34,50,100,.8)', '#22315f', '#1c2852'][r]); for (let n = 0; n < 7; n++) { const x = 30 + ((n * 61 + now * 20 + r * 25) % 390); limb([[x, 236 + r * 14], [x + 20, 236 + r * 14]], '#7f9ad8', 1.4); } }
        poly([[-1500, 900], [-1500, 262], [-20, 264], [34, 300], [30, 900]], '#2a2f52'); poly([[1900, 900], [1900, 262], [480, 264], [428, 300], [430, 900]], '#2a2f52');
      });
    },
    bank, bankLate: bank, bankAlone: bank,
    /** 太阳出来：他瘸着走，家人在前面，远处起了尘土 */
    rise({ now, p, s }) {
      const v = cam(p, now), D = p.dust; sky('dawn', v, now, { sun: [250, 118, 24], hills: ['#a5809a', '#8a6a80'] });
      lens(v, 0.55, () => { if (D > 0) { cloud(410, 186, 190, 0.8 * D, now, '150,98,78'); fade(D, () => { for (let n = 0; n < 60; n++) soldier(330 + RN[n] * 180, 197 + RN[n + 60] * 9, 0.62, '#6a3c30', '#3f231c'); }); cloud(410, 206, 170, 0.55 * D, now + 4, '214,166,120'); } });
      lens(v, 1, () => {
        flat(216, '#b58e66'); poly([[-900, 250], [900, 236], [900, 256], [-900, 274]], '#dab683'); bush(30, 226, 0.7); rock(110, 230, 0.6); glow(p.x, 190, 120, 0.35, '255,232,180');
        tent(110, 226, 0.7); camel(60, 240, 0.8, now, { load: 1, face: -1 }); const look = D > 0.3 ? 1 : -1; person('leah', 352, 250, { face: look, nod: 0.05 }); person('rachel', 318, 251, { face: look, h1: [12, -52] }); person('kid1', 336, 254, { k: 0.64, face: look }); person('joe', 298, 254, { k: 0.48, face: look }); person('kid2', 372, 254, { k: 0.6, face: look }); person('kid3', 388, 256, { k: 0.52, face: look });
        const mv = s < 6.6 && D < 0.1 && p.x < 235, t = now * 3.4, dip = mv ? Math.max(0, Math.sin(t)) : 0.4; person('jacob', p.x, 253 + dip * 2.5, { step: mv ? t : null, lean: 0.06 + 0.2 * dip, nod: D > 0.3 ? -0.08 : 0.04, h1: [24, -46], h2: [-3, -42] }); limb([[p.x + 24, 204 + dip * 3], [p.x + 27, 256]], '#8a5a34', 3.4);
      });
    },
  };
};
MORE.robed = { ...F.jacob, cloth: F.esau.cloth, top: F.esau.top, shade: F.esau.shade, sash: F.esau.sash };

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
