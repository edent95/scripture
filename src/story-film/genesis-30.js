// 《创世记》第 30 章，「讲成故事」的写法：一个院子，两座帐篷，两姐妹各缺一样；几个风茄换一个晚上；约瑟出生以后，雅各用带斑点的羊给自己攒下一份家业。
// 利亚的帐篷总在左边、灰绿色，拉结的在右边、赭红色（同第 29 章）。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const YARD = { cx: 200, cy: 150, z: 1, out: 0, arm: 0 };
const BUMP = { cx: 220, cy: 170, z: 1.3, near: 0, away: 0, reach: 0 };
const DOOR = { cx: 170, cy: 165, z: 1.3, tip: 0, shade: 0, clutch: 0, up: 0, rise: 0, give: 0 };
const RIN = { cx: 200, cy: 170, z: 1.2, beg: 0, mad: 0, go: 0 };
const LIN = { cx: 160, cy: 180, z: 1.6, look: 0 };
const JO = { cx: 210, cy: 175, z: 1.5, sis: 0, bowl: 0, up: 0 };
const ROD = { cx: 200, cy: 170, z: 1.2, peel: 0, set: 0 };
const START = {
  yard: YARD, nightyard: YARD, bump: BUMP,
  quarrel: RIN, listen: { cx: 150, cy: 180, z: 1.5, look: 1 },
  lead: { cx: 200, cy: 155, z: 1.2, go: 0 }, knee: { cx: 200, cy: 180, z: 1.5, pass: 0, lift: 0 },
  boast: { ...YARD, cx: 230 }, zil: { cx: 180, cy: 175, z: 1.4, turn: 0 }, zil1: { cx: 180, cy: 175, z: 1.4, turn: 1 }, zil2: { cx: 180, cy: 175, z: 1.3, turn: 1 },
  wells: { cx: 200, cy: 155, z: 1.3, go: 0 },
  field: { cx: 200, cy: 150, z: 1, find: 0 }, fruit: { cx: 200, cy: 190, z: 1.6, hand: 0 },
  door: DOOR, path: { cx: 200, cy: 155, z: 1.2, meet: 0, go: 0 }, alone: { cx: 210, cy: 175, z: 1.4, low: 0 },
  lin5: LIN, lin6: LIN, linlook: LIN, dinah: LIN,
  dry: { cx: 230, cy: 195, z: 1.8 }, wait: { cx: 210, cy: 165, z: 1.2, up: 0, hand: 0 }, jo: JO,
  deal: { cx: 200, cy: 155, z: 1.2, ask: 0, sign: 0, show: 0, nod: 0 }, tentmem: { cx: 210, cy: 170, z: 1.3 },
  sort: { cx: 200, cy: 155, z: 1.1, go: 0 }, left: { cx: 200, cy: 155, z: 1.4 },
  rods: ROD, trough: { ...ROD, peel: 1, set: 0 }, birth: { cx: 200, cy: 190, z: 1.8, stand: 0 }, many: { cx: 200, cy: 170, z: 1.3 },
  pick: { cx: 200, cy: 160, z: 1.2, weak: 0 }, rich: { cx: 200, cy: 150, z: 1.2 },
  supper: { cx: 200, cy: 165, z: 1.3 }, hill: { cx: 200, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['利亚的四个男孩在院子里追着跑', 'yard', 7, { z: 0.86, cy: 146 }],
  ['撞在拉结腿上', 'bump', 6, { near: 1, reach: 1, cx: 262, cy: 184, z: 2 }],
  ['转身又跑回母亲那边去了', 'bump', 6, { away: 1, cx: 190, cy: 160, z: 1.1 }],
  ['拉结的手还伸在那里', 'bump', 6, { cx: 280, cy: 178, z: 2.4 }],
  ['夜里，雅各进来了', 'quarrel', 6, { beg: 1, cx: 206, cy: 172, z: 1.6 }],
  ['难道我能代替上帝吗', 'quarrel', 6, { beg: 0.5, mad: 1, cx: 166, cy: 158, z: 2.1 }],
  ['他掀开帐帘，走了出去', 'quarrel', 6, { beg: 0, mad: 0, go: 1, cx: 170, cy: 160, z: 1 }],
  ['隔着院子，利亚也听见了', 'listen', 8, { cx: 200, cy: 170, z: 1.25 }],
  ['拉结拉着婢女辟拉的手', 'lead', 7, { go: 1, cx: 206, cy: 160, z: 1.5 }],
  ['没有人问辟拉愿不愿意', 'lead', 7, { cx: 282, cy: 152, z: 2.5 }],
  ['拉结伸出双手，把孩子接过来', 'knee', 7, { pass: 1, cx: 214, cy: 192, z: 2 }],
  ['上帝替我伸了冤', 'knee', 7, { pass: 1, lift: 1, cx: 226, cy: 170, z: 1.5 }],
  ['拉结抱着孩子走到院子中间', 'boast', 7, { out: 1, cx: 200, cy: 150, z: 1 }],
  ['我和姐姐拼命较量', 'boast', 7, { out: 1, arm: 1, cx: 232, cy: 166, z: 1.9 }],
  ['利亚站在门里，没有出来', 'boast', 5, { out: 1, cx: 50, cy: 166, z: 1.8 }],
  ['自己的婢女悉帕', 'zil', 6, { turn: 1, cx: 200, cy: 172, z: 1.5 }],
  ['好运来了', 'zil1', 6, { cx: 162, cy: 186, z: 2.2 }],
  ['女人们都要说我有福', 'zil2', 6, { cx: 182, cy: 172, z: 1.2 }],
  ['两姐妹还是在同一口井打水', 'wells', 8, { go: 1, cy: 150, z: 1.05 }],
  ['流便在田边找到一丛矮草', 'field', 7, { find: 1, cx: 176, cy: 176, z: 1.7 }],
  ['那是风茄', 'fruit', 7, { hand: 1, cx: 200, cy: 206, z: 2 }],
  ['一个影子落在果子上', 'door', 7, { tip: 1, shade: 1, cx: 156, cy: 194, z: 1.95 }],
  ['利亚把果子拢到怀里', 'door', 6, { clutch: 1, cx: 112, cy: 184, z: 2.6 }],
  ['你抢走了我的丈夫还嫌不够吗', 'door', 7, { rise: 1, cx: 160, cy: 160, z: 1.7 }],
  ['院子里静了', 'door', 6, { cx: 190, cy: 154, z: 1 }],
  ['拉结的眼睛没有离开那些果子', 'door', 7, { up: 1, cx: 200, cy: 158, z: 2.2 }],
  ['几个果子，换一个晚上', 'door', 7, { up: 0, give: 1, clutch: 0, cx: 160, cy: 186, z: 3 }],
  ['利亚已经站在路上等他', 'path', 7, { meet: 1, cy: 150, z: 0.95 }],
  ['用我儿子的风茄把你雇下了', 'path', 7, { cx: 190, cy: 160, z: 1.9 }],
  ['拉结守着几个果子', 'alone', 9, { low: 1, cx: 222, cy: 192, z: 2 }],
  ['生了第五个儿子', 'lin5', 6, { cx: 160, cy: 184, z: 1.9 }],
  ['然后是第六个', 'lin6', 7, { cx: 172, cy: 176, z: 1.35 }],
  ['大儿子出生的时候，她说', 'linlook', 8, { look: 1, cx: 200, cy: 168, z: 1.6 }],
  ['后来她还生了一个女儿', 'dinah', 7, { cx: 150, cy: 192, z: 2.5 }],
  ['拉结的风茄早就干了', 'dry', 6, { cx: 226, cy: 222, z: 3 }],
  ['然后，上帝记起了拉结', 'wait', 7, { up: 1, cy: 158, z: 1.1 }],
  ['把手放在肚子上', 'wait', 7, { up: 0.35, hand: 1, cx: 232, cy: 190, z: 2.3 }],
  ['孩子生下来了，是个儿子', 'jo', 7, { cx: 232, cy: 186, z: 2.3 }],
  ['利亚站在门口，端着一碗热汤', 'jo', 6, { sis: 0.3, cx: 170, cy: 160, z: 1.2 }],
  ['她把碗放下，低头看了看孩子', 'jo', 8, { sis: 1, bowl: 1, cx: 198, cy: 192, z: 1.8 }],
  ['拉结给孩子起名叫约瑟', 'jo', 8, { sis: 1, bowl: 1, up: 1, cx: 214, cy: 164, z: 1.35 }],
  ['雅各去找岳父拉班', 'deal', 6, { ask: 1, cy: 150, z: 1 }],
  ['我占卜得知', 'deal', 7, { ask: 0, sign: 1, cx: 262, cy: 164, z: 2.1 }],
  ['雅各听过这句话', 'tentmem', 7, { cx: 190, cy: 176, z: 1.8 }],
  ['我来以前你只有那么一点', 'deal', 6, { sign: 0, ask: 1, cx: 156, cy: 160, z: 1.9 }],
  ['雅各指着羊群', 'deal', 7, { ask: 0, show: 1, cx: 116, cy: 176, z: 1.5 }],
  ['拉班一口答应', 'deal', 5, { show: 0, nod: 1, cx: 226, cy: 158, z: 1.7 }],
  ['当天，拉班没有等雅各', 'sort', 8, { go: 1, cx: 262, cy: 156, z: 1.05 }],
  ['雅各站在剩下的羊中间', 'left', 7, { z: 0.92, cy: 150 }],
  ['他没有去吵', 'rods', 8, { peel: 1, cx: 156, cy: 196, z: 2.3 }],
  ['他把树枝插在水槽里', 'trough', 8, { set: 1, cx: 216, cy: 176, z: 1.4 }],
  ['第一只小羊落了地', 'birth', 7, { stand: 1, cx: 204, cy: 208, z: 2.4 }],
  ['接着又是一只，又是一只', 'many', 7, { cx: 200, cy: 176, z: 1.05 }],
  ['他也学会挑了', 'pick', 8, { weak: 1, cx: 200, cy: 164, z: 1.25 }],
  ['两手空空', 'rich', 8, { cx: 196, cy: 146, z: 0.86 }],
  ['两座帐篷前面都点了灯', 'supper', 8, { cx: 200, cy: 160, z: 1 }],
  ['拉班的儿子们站着', 'hill', 9, { cx: 204, cy: 150, z: 1.25 }],
]);

const F = FOLK, MORE = {
  zilpah: { ...F.woman2, cloth: '#8a8f9a', top: '#8a8f9a', shade: '#6a6f7c', sash: '#d8c79a', wrap: '#cfd2d8', band: '#6a6f7c' }, bilhah: { ...F.woman, cloth: '#a07a5a', top: '#a07a5a', shade: '#7d5c42', sash: '#e6cfa0', wrap: '#dcc4a4', band: '#7d5c42' },
  bride: { ...F.leah, skin: '#e6d9b8', hair: '#e6d9b8', wrap: '#f1e7cc', band: '#c9a04a', far: '#d0c29c' }, jacobesau: { ...F.jacob, cloth: '#a8542f', top: '#a8542f', shade: '#823e22', sash: '#4a2a1c', edge: '#5a3a26' },
  b1: { ...F.child, cloth: '#8a9a4f', top: '#8a9a4f', shade: '#6b7a38', sash: '#e6d3a0' }, b2: { ...F.child, cloth: '#a8504a', top: '#a8504a', shade: '#853a36', sash: '#e6d3a0' }, b3: { ...F.child, cloth: '#5d8a88', top: '#5d8a88', shade: '#456c6a', sash: '#e6d3a0' }, b4: { ...F.child, cloth: '#8f5f86', top: '#8f5f86', shade: '#704868', sash: '#e6d3a0' },
};
/** 孩子的襁褓颜色：流便、西缅、利未、犹大 */
const KID = ['#a9b86a', '#c46a60', '#7aa8a4', '#ab7aa0'];
const mixc = (a, b, k) => `rgb(${a.map((x, i) => Math.round(lerp(x, b[i], cl(k)))).join(',')})`;

/** 这一家的东西：襁褓、抱孩子、两座帐篷、帐篷里面。30 章同一套 */
const family = (S) => {
  const { person, poly, limb, box, oval, glow, fade, put, wash, lens, tent, oil, flat } = S;
  const baby = (x, y, k, c, face = 1, rot = 0) => put(x, y, k, () => { oval(-3, 1, 16, 8.6, c); poly([[6, -7], [15, -9], [16, 5], [6, 9]], c); oval(13, -3, 7.6, 7.6, c); oval(14.4, -3.4, 5.4, 5.6, '#b57c55'); limb([[-14, -3], [-6, 7]], 'rgba(255,246,220,.5)', 1.8); limb([[-7, -6], [1, 8]], 'rgba(255,246,220,.5)', 1.8); }, rot, face);
  /** 抱着孩子的人；坐着的时候孩子在膝上 */
  const hold = (w, x, y, c, o = {}) => { const k = o.k ?? 1, f = o.face ?? 1, sit = (o.sit ?? 0) > 0.5; person(w, x, y, { h1: sit ? [30, -31] : [27, -60], h2: sit ? [10, -26] : [6, -57], nod: 0.36, ...o }); const by = sit ? -35 : -65; baby(x + f * 15 * k, y + by * k, 0.95 * k, c, f); oval(x + f * 25 * k, y + (by + 6) * k, 4 * k, 3.6 * k, '#ad7449'); };
  /** 利亚的帐篷在左，门朝右；拉结的在右，门朝左 */
  const tentL = (x, y, k, lit) => { tent(x, y, k, lit, '#56604a', '#3f4836'); put(x, y, k, () => limb([[-66, -18], [-30, -26]], '#8fa06a', 2.6)); };
  const tentR = (x, y, k, lit) => { put(x, y, k, () => { tent(0, 0, 1, lit, '#6e4a3e', '#53362e'); limb([[-66, -18], [-30, -26]], '#d9824a', 2.6); }, 0, -1); };
  /** 帐篷里面：垂下来的羊毛布、撑杆、毯子。side 门在哪边 */
  const inside = (v, now, { c = ['#3a2c30', '#6b4a40'], band = '#8fa06a', door = 1, sky = '#2a3158', rug = '#8c3f38', lamp = 1 } = {}) => {
    wash(c); lens(v, 0.85, () => { for (let n = -9; n < 14; n++) { const x = n * 62; limb([[x, -60], [x + 6, 214]], 'rgba(255,220,170,.06)', 9); } const q = [[-1600, -900], [-1600, 40]]; for (let x = -1500; x <= 1900; x += 20) q.push([x, 18 + Math.abs(Math.sin((x - 200) * 0.0105)) * -26 + 26]); q.push([1900, -900]); poly(q, c[0]); limb(q.slice(2, -1).map(([x, y]) => [x, y + 7]), band, 3); 
      const dx = door > 0 ? 356 : 44; poly([[dx - 34, 222], [dx - 24, 72], [dx + 22, 68], [dx + 34, 222]], sky); limb([[dx - 36, 222], [dx - 25, 70], [dx + 23, 66], [dx + 36, 222]], c[0], 6); });
    lens(v, 1, () => { flat(216, '#6a4838'); poly([[-10, 226], [410, 226], [470, 276], [-70, 276]], rug); for (let n = 0; n < 12; n++) limb([[6 + n * 36, 229], [-38 + n * 44, 273]], n % 2 ? '#d9a05a' : band, 2); limb([[200, -200], [200, 222]], '#7a5638', 5); if (lamp > 0.02) { glow(200, 150, 190, 0.32 * lamp); limb([[200, 118], [218, 124]], '#7a5638', 3); oil(222, 122, 1, now, lamp); } });
  };
  /** 趴着的羊 */
  const lying = (x, y, k, c = '#efe6d2', face = 1) => put(x, y, k, () => { oval(0, 0, 21, 4, 'rgba(60,40,30,.16)'); for (const [u, w, r] of [[-10, -7, 9], [1, -9, 10], [10, -7, 8]]) oval(u, w, r, r * 0.8, c); oval(19, -13, 5.4, 4.4, '#6a5346'); oval(15, -16, 3, 1.8, '#5a463c', 0.5); }, 0, face);
  return { baby, hold, tentL, tentR, inside, lying };
};
Object.assign(MORE, {
  reub: { ...F.child, cloth: '#8a9a4f', top: '#8a9a4f', shade: '#6b7a38', sash: '#e6d3a0' }, lson1: { ...F.man, cloth: '#9a6a3a', top: '#9a6a3a', shade: '#7a5028', sash: '#c9a04a' }, lson2: { ...F.man2, cloth: '#7a7f4a', top: '#7a7f4a', shade: '#5e6236', sash: '#c9a04a', beard: '#5a4636' },
  k5: { ...F.child, cloth: '#d8a04a', top: '#d8a04a', shade: '#b07f34', sash: '#6b4a30' }, k6: { ...F.child, cloth: '#7f9fb8', top: '#7f9fb8', shade: '#5f7f98', sash: '#e6d3a0' },
});

const sets = (K) => {
  const S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, bush, rock, jar, sheep, well, oil, dust, wheat, camel, donkey, blaze } = S;
  const { baby, hold, tentL, tentR, inside, lying } = family(S);
  const stick = (x, y, h = 100) => limb([[x, y - h], [x, y]], '#7a4f34', 3);
  const N = (now, i) => Math.sin(now * 1.3 + i) * 0.04;
  const JOE = '#e9b44c';
  /** 山羊：黑的；spot 1 带斑点，2 带条纹。头朝右 */
  const goat = (x, y, k, now, { c = '#4a3f42', face = 1, spot = 0, graze = 0, thin = 0 } = {}) => put(x, y, k, () => {
    for (const [u, q] of [[-13, 0], [9, 0], [-9, 1], [13, 1]]) limb([[u, -14], [u, 0]], q ? c : '#352c30', 3.2); oval(0, -21, 18, 9.4 - thin * 3, c); limb([[-17, -24], [-22, -30]], c, 3); const hy = lerp(-36, -8, graze) + Math.sin(now * 1.2 + x) * 0.7; limb([[14, -24], [21, hy + 3]], c, 7 - thin); oval(25, hy, 6.6, 4.4, c, 0.25); limb([[21, hy - 3], [16, hy - 12]], '#d8c79a', 2.4); limb([[24, hy + 4], [25, hy + 10]], '#c9b79f', 2.2); limb([[20, hy - 1], [15, hy + 2]], c, 3);
    if (spot === 1) for (const [u, w, r] of [[-11, -23, 3], [-4, -18, 2.4], [2, -25, 3], [9, -20, 2.6], [-8, -16, 1.8], [17, -29 + graze * 8, 1.8]]) oval(u, w, r, r * 0.9, '#f2ead9'); if (spot === 2) for (const u of [-11, -4, 3, 10]) limb([[u, -28 + Math.abs(u) * 0.2], [u + 1, -14]], '#f2ead9', 2.6);
  }, 0, face);
  const mandrake = (x, y, k = 1) => { oval(x, y, 5.4 * k, 5.8 * k, '#e2a832'); oval(x - 1.6 * k, y - 1.8 * k, 1.8 * k, 1.8 * k, '#f8dc86'); limb([[x, y - 5 * k], [x + 1.4 * k, y - 8 * k]], '#6f8a45', 1.8 * k); };
  const pile = (x, y, k) => { for (const [u, w] of [[-10, 0], [0, 1], [10, 0], [-5, -8], [6, -8]]) mandrake(x + u * k, y + w * k, k); };
  const runners = (now, cx, y, r) => { for (let i = 0; i < 4; i++) { const t = now * 0.75 + i * 1.5, c = Math.cos(t); person('b' + (i + 1), cx + Math.sin(t) * r, y + c * 9, { k: 0.68 - i * 0.07, face: c > 0 ? 1 : -1, step: now * 9 + i, h1: [20, -62], lean: 0.14 }); } };
  /** 院子的底：天色、地、两座帐篷 */
  const court = (v, now, kind, litL = 0, litR = 0) => {
    const nt = kind === 'night', dk = kind === 'dusk'; sky(kind, v, now, { sun: nt ? [130, 36, 13] : dk ? [200, 128, 20] : [210, 34, 18], hills: nt ? ['#2c3160', '#232650'] : dk ? ['#8a6480', '#6d4d6c'] : ['#a9a08a', '#948a70'] });
    lens(v, 1, () => { flat(214, nt ? '#383a5a' : dk ? '#a97a5e' : '#c49a6c'); poly([[60, 250], [340, 250], [420, 300], [-20, 300]], nt ? '#42446a' : dk ? '#bd8f6c' : '#d3ad7e'); tentL(-20, 236, 2.2, litL); tentR(420, 236, 2.2, litR); });
  };
  const ground = (c, tufts = '#a9925a') => { flat(214, c); for (let n = 0; n < 40; n++) { const x = -280 + RN[n] * 1000, y = 222 + RN[n + 60] * 90; limb([[x, y], [x + 2, y - 6], [x + 5, y]], tufts, 1.6); } };
  const rod = (x, y, h, c, bare = 1, rot = 0) => put(x, y, 1, () => { limb([[0, 0], [0, -h]], c, 5); for (let n = 0; n < 5; n++) if (n / 5 < bare) limb([[0, -h * 0.14 - n * h * 0.17], [0, -h * 0.14 - n * h * 0.17 - h * 0.08]], '#f7efd8', 5); limb([[0, -h], [5, -h - 6]], c, 2); oval(8, -h - 8, 5, 2.6, '#7fa35a', -0.6); }, rot);
  const troughBox = (x0, x1, y) => { poly([[x0, y], [x1, y], [x1 - 8, y + 18], [x0 + 8, y + 18]], '#8a6a4e'); poly([[x0 + 5, y + 1], [x1 - 5, y + 1], [x1 - 9, y + 6], [x0 + 9, y + 6]], '#8fc4d2'); };

  return {
    /** 院子，孩子们在跑 */
    yard({ now, p }) { const v = cam(p, now); court(v, now, 'day'); lens(v, 1, () => { person('leah', 74, 248, { k: 0.97, h1: [16, -48], nod: 0.1 }); person('rachel', 340, 246, { k: 0.97, face: -1, sit: 1, seat: 14, nod: 0.18, h1: [22, -26] }); runners(now, 204, 260, 92); }); },
    /** 一个孩子撞在拉结腿上，又跑回去了 */
    bump({ now, p }) {
      const v = cam(p, now); court(v, now, 'day'); const a = p.away, n = p.near, x = lerp(lerp(150, 284, n), 104, a), run = (n < 0.96 || (a > 0.02 && a < 0.97)) ? now * 10 : null;
      lens(v, 1, () => { person('leah', 70, 248, { k: 0.97, h1: a > 0.5 ? [28, -44] : [14, -46], nod: 0.16, lean: 0.12 * a }); person('rachel', 318, 248, { face: -1, sit: 1, seat: 16, lean: 0.14 * p.reach, nod: lerp(0.1, 0.2, p.reach), h1: [lerp(20, 34, p.reach), lerp(-28, -36, p.reach)] }); person('b3', x, 249, { k: 0.56, face: a > 0.04 ? -1 : 1, step: run, nod: n > 0.9 && a < 0.05 ? -0.3 : 0, h1: [18, -56] }); });
    },
    /** 夜里，拉结的帐篷：她求他，他发怒，他走了 */
    quarrel({ now, p }) {
      const v = cam(p, now), g1 = p.go; inside(v, now, { c: ['#3a2426', '#7a4a3a'], band: '#e8a060', door: -1, sky: '#1f2650', rug: '#8c3f38', lamp: 1 });
      lens(v, 1, () => { const x = lerp(162, 8, g1); if (g1 < 0.98) person('jacob', x, 251, { face: g1 > 0.05 ? -1 : 1, step: g1 > 0.05 ? now * 6 : null, h1: p.mad > 0.3 ? [lerp(10, 30, p.mad), lerp(-42, -78 + Math.sin(now * 5) * 3, p.mad)] : g1 > 0.05 ? [26, -58] : [12, -44], h2: p.mad > 0.3 ? [24, -60] : undefined, lean: 0.12 * p.mad });
        person('rachel', 246, 252, { face: -1, lean: lerp(0, 0.16, p.beg), nod: lerp(0.4, -0.06, Math.max(p.beg, p.mad)), h1: [lerp(12, 38, p.beg), lerp(-42, -64, p.beg)], h2: [lerp(8, 34, p.beg), lerp(-42, -56, p.beg)] }); });
    },
    /** 利亚的帐篷：四个睡着的孩子，门外是对面的灯 */
    listen({ now, p }) {
      const v = cam(p, now); inside(v, now, { c: ['#262a2c', '#4f4e40'], band: '#a9b86a', door: 1, sky: '#1f2650', rug: '#4f5f42', lamp: 0.45 });
      lens(v, 0.85, () => put(356, 200, 0.75, () => { poly([[-28, 16], [-22, -14], [0, -26], [24, -12], [30, 16]], '#4a3034'); box(-8, -10, 15, 26, '#ffc476', 2); glow(0, 2, 44, 0.8); }));
      lens(v, 1, () => { [[70, 244, 2], [92, 262, 0], [250, 262, 1], [236, 244, 3]].forEach(([x, y, i]) => { const f = x < 160 ? 1 : -1; put(x, y, 0.9, () => { oval(0, 3, 44, 7, 'rgba(20,16,30,.25)'); poly([[-26, 2], [-20, -11 - Math.sin(now * 1.4 + i)], [10, -13 - Math.sin(now * 1.4 + i)], [40, -4], [42, 3]], KID[i]); oval(-31, -5, 9, 8, '#2a1a18'); oval(-29, -3.4, 6.4, 6, '#b57c55'); }, 0, f); }); person('leah', 166, 254, { sit: 1, seat: 13, legs: 'cross', nod: -0.02, h1: [18, -25], h2: [13, -23] }); });
    },
    /** 拉结拉着辟拉的手走到雅各面前 */
    lead({ now, p }) {
      const v = cam(p, now), u = p.go, x = lerp(300, 226, u), w = u > 0.02 && u < 0.97 ? now * 5 : null; court(v, now, 'day'); lens(v, 1, () => { person('jacob', 146, 249, { nod: 0.06 }); stick(128, 250, 94); person('bilhah', x + 52, 250, { k: 0.97, face: -1, step: w, nod: 0.36, h1: [20, -46] }); person('rachel', x, 249, { face: -1, step: w, h1: [30, -54], h2: [-28, -46] }); });
    },
    /** 辟拉把刚生下来的孩子递过去，拉结接到膝上 */
    knee({ now, p }) {
      const v = cam(p, now), u = p.pass, l = p.lift; inside(v, now, { c: ['#4a2f2c', '#8f5a42'], band: '#e8a060', door: -1, sky: '#e9b487', rug: '#8c3f38', lamp: 0.7 });
      const bx = lerp(186, 226, u), by = lerp(216, lerp(217, 200, l), u) - Math.sin(u * Math.PI) * 8;
      lens(v, 1, () => { const bh = 1 - ramp(u, 0.5, 0.95); person('bilhah', 144, 254, { sit: 1, seat: 12, legs: 'cross', nod: 0.38, lean: 0.12 * bh, h1: [lerp(16, 40, bh), lerp(-22, -32, bh)], h2: [lerp(12, 34, bh), lerp(-20, -28, bh)] });
        person('rachel', 248, 254, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: lerp(0.34, 0.2, l), h1: [lerp(38, 30, u), lerp(-30, lerp(-28, -44, l), u)], h2: [lerp(32, 12, u), lerp(-28, lerp(-24, -38, l), u)] }); baby(bx, by, 1, '#d99a6a', -1); oval(lerp(210, 220, u), by + 6, 4, 3.6, '#b57c55'); });
    },
    /** 拉结抱着第二个孩子站在院子中间 */
    boast({ now, p }) {
      const v = cam(p, now), x = lerp(330, 236, p.out), w = p.out > 0.02 && p.out < 0.97 ? now * 5 : null; court(v, now, 'day'); lens(v, 1, () => {
        person('bilhah', 350, 246, { k: 0.95, face: -1, nod: 0.3 }); person('leah', 20, 238, { k: 0.86, h1: [14, -48], nod: 0.06 });
        hold('rachel', x, 252, '#c9875a', { face: -1, step: w, nod: lerp(0.24, -0.08, p.arm) }); });
    },
    /** 利亚的帐篷：她看着悉帕；后来，悉帕的孩子也在她怀里 */
    zil({ now, p, B }) {
      const v = cam(p, now), id = B.set, t = p.turn; inside(v, now, { c: ['#33362f', '#7a745a'], band: '#a9b86a', door: 1, sky: '#cfe0dc', rug: '#5f6f4a', lamp: 0.4 });
      lens(v, 1, () => {
        if (id === 'zil') { person('leah', 150, 252, { face: t > 0.4 ? 1 : -1, h1: [lerp(10, 24, t), lerp(-44, -54, t)], nod: 0.05 }); person('zilpah', 262, 254, { face: -1, sit: 1, seat: 14, nod: lerp(0.4, 0.06, t), h1: [26, -24], h2: [22, -20] }); put(228, 258, 1, () => { oval(0, -4, 17, 6, '#8a5f3c'); oval(0, -6, 14, 4, '#e6d8ba'); }); }
        else { hold('leah', 146, 253, id === 'zil1' ? '#9fb7a0' : '#d6c08a', { sit: 1, seat: 13, legs: 'cross', nod: 0.3 + Math.sin(now * 2) * 0.03 }); person('zilpah', 236, 252, { k: 0.97, face: -1, nod: 0.32, h1: [12, -44] }); if (id === 'zil2') { person('woman', 292, 250, { k: 0.97, face: -1, h1: [24, -60 + Math.sin(now * 3) * 4], nod: 0.14 }); person('woman2', 66, 250, { k: 0.97, h1: [24, -58 + Math.sin(now * 3 + 1) * 4], nod: 0.2 }); } }
      });
    },
    get zil1() { return this.zil; }, get zil2() { return this.zil; },
    /** 井边：两姐妹顶着水罐，背对背走开 */
    wells({ now, p }) {
      const v = cam(p, now), u = ramp(p.go, 0.15, 1), w = u > 0.02 && u < 0.98 ? now * 4.6 : null, lx = lerp(150, 104, u), rx = lerp(250, 296, u); sky('dawn', v, now, { sun: [200, 116, 19], hills: ['#a07890', '#8a6078'] });
      lens(v, 1, () => { ground('#b98f66', '#9a7a50'); well(200, 242, 1.25); for (const [who, x, f, c] of [['leah', lx, -1, '#8a9a5a'], ['rachel', rx, 1, '#c2713f']]) { person(who, x, 250, { face: f, step: w, h1: [9, -112], nod: 0.02 }); jar(x + f * 1, 250 - 105, 0.86, c); } });
    },
    /** 割麦子的时候，流便在田边蹲下来 */
    field({ now, p }) {
      const v = cam(p, now), f = p.find; sky('noon', v, now, { sun: [310, 40, 18], hills: ['#c0ab7c', '#ab9560'] }); lens(v, 0.85, () => { wheat(-400, 900, 214, 34, now); });
      lens(v, 1, () => { flat(216, '#d1a860'); wheat(236, 900, 236, 46, now); for (const [w, x, o] of [['man', 268, 0], ['servant', 330, 2]]) { const b = 0.5 + 0.16 * Math.sin(now * 2 + o); person(w, x, 246, { lean: b, nod: 0.2, h1: [36, -26 + Math.sin(now * 2 + o) * 4] }); }
        const x = lerp(60, 146, f), dn = ramp(f, 0.75, 1); for (const [a, l] of [[-1.25, 30], [-0.75, 32], [-0.2, 28], [0.35, 30], [0.85, 32], [1.3, 28]]) put(196, 252, 1, () => { poly([[0, 0], [-6, -l * 0.5], [0, -l], [6, -l * 0.5]], '#6f9a4f'); limb([[0, 0], [0, -l * 0.9]], '#557f3c', 1.4); }, a); for (const [u, q] of [[-10, -4], [4, -6], [14, -2]]) mandrake(196 + u, 252 + q, 0.95); person('reub', x, 253, { k: 0.72, step: f < 0.75 ? now * 9 : null, sit: dn, seat: 16, lean: 0.34 * dn, nod: 0.2 * dn, h1: [lerp(16, 48, dn), lerp(-46, -14, dn)] }); });
    },
    /** 近看：衣襟里兜着的风茄 */
    fruit({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [310, 40, 18], hills: ['#c0ab7c', '#ab9560'] }); lens(v, 0.8, () => wheat(-400, 900, 218, 40, now)); lens(v, 1, () => { flat(222, '#d1a860'); const b = Math.abs(Math.sin(now * 5)) * 3; person('reub', 176, 262, { k: 1.15, step: now * 9, lean: 0.08, nod: 0.26, h1: [28, -50], h2: [10, -48] }); poly([[178, 199 - b], [222, 199 - b], [214, 224 - b], [186, 224 - b]], '#9aac5c'); pile(200, 203 - b, 0.95); poly([[178, 203 - b], [222, 203 - b], [214, 226 - b], [186, 226 - b]], '#8a9a4f'); limb([[178, 203 - b], [222, 203 - b]], '#e6d3a0', 2.4); oval(214, 206 - b, 4.6, 4.4, '#b57c55'); oval(182, 206 - b, 4.6, 4.4, '#a06a45'); dust(262, now, 0.2, '250,230,180'); });
    },
    /** 利亚帐篷门口：果子，影子，两姐妹面对面 */
    door({ now, p }) {
      const v = cam(p, now); court(v, now, 'dusk'); const r = p.rise, gv = p.give, up = r > 0.5;
      lens(v, 1, () => {
        fade(p.shade * (1 - r * 0.6), () => poly([[208, 250], [222, 256], [150, 268], [84, 262], [92, 250], [140, 248]], 'rgba(60,30,50,.42)'));
        const lx = lerp(104, 124, r), sit = 1 - ramp(r, 0.05, 0.9), rx = lerp(320, 212, p.shade), st = p.shade > 0.03 && p.shade < 0.97 ? now * 5 : null;
        person('b2', 30, 256, { k: 0.6, sit: 1, seat: 12, legs: 'cross' });
        person('reub', lerp(lerp(150, 168, r), 84, gv), 246 - 4 * r, { k: 0.66, step: gv > 0.03 && gv < 0.97 ? now * 7 : null, face: gv > 0.03 ? (gv < 0.97 ? -1 : 1) : r > 0.5 ? (Math.sin(now * 0.9) > 0 ? 1 : -1) : -1, nod: r > 0.5 ? -0.24 : 0.16, h1: p.tip < 0.6 ? [26, -46] : undefined });
        const c = Math.max(p.clutch, r * (1 - gv)), hx = lerp(26, 13, c), hy = lerp(lerp(-26, -54, r), lerp(-34, -58, r), c), gx = lerp(hx, 40, gv), gy = lerp(hy, -56, gv);
        person('leah', lx, 251, { sit, seat: 14, legs: sit > 0.6 ? 'cross' : 'front', nod: p.shade > 0.5 ? -0.04 + 0.2 * gv : 0.3, lean: lerp(0, 0.1, r), h1: [gx, gy], h2: [gx - 6, gy + 3] });
        person('rachel', rx, 251, { face: -1, step: st, h1: p.up > 0.3 || gv > 0.2 ? [lerp(24, 38, Math.max(p.up, gv)), lerp(-48, -50, gv)] : p.shade > 0.7 && r < 0.4 ? [26, -46] : [12, -44], h2: gv > 0.2 ? [35, -48] : undefined, nod: 0.18, lean: 0.06 * p.up });
        if (p.tip > 0.15) pile(lerp(lx + gx - 2, 171, ramp(gv, 0.4, 1)), lerp(251 + gy - 8, 191, ramp(gv, 0.4, 1)), 0.8);
        if (c > 0.3) limb([[lx + 4, 251 + gy + 6], [lx + gx + 6, 251 + gy + 2]], '#7a8f5a', 9);
      });
    },
    /** 傍晚的路上：利亚等着从田里回来的雅各 */
    path({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [318, 136, 21], hills: ['#8a6480', '#6d4d6c'] }); lens(v, 0.7, () => { wheat(230, 900, 212, 24, now, 0); put(40, 214, 0.62, () => tentL(0, 0, 1.4, 0.7)); put(118, 212, 0.5, () => tentR(0, 0, 1.4, 1)); });
      lens(v, 1, () => { flat(216, '#a5745a'); poly([[-300, 262], [-300, 246], [120, 240], [420, 226], [900, 224], [900, 236], [430, 244], [160, 268]], '#c69a74'); const x = lerp(400, 232, p.meet); person('jacob', x, 249, { face: -1, step: p.meet < 0.97 ? now * 5 : null, h1: [22, -52], nod: 0.06 }); stick(x - 22, 250, 92); for (let n = 0; n < 6; n++) { limb([[x + 10 + n * 2, 206 - n], [x + 9 + n * 5, 166 + Math.abs(n - 2.5) * 3]], n % 2 ? '#d8a83e' : '#e6bd58', 3); oval(x + 9 + n * 5.4, 162 + Math.abs(n - 2.5) * 3, 2.6, 6, '#f0cf74', 0.3); } limb([[x + 8, 190], [x + 26, 187]], '#8a5a34', 3); person('leah', 160, 249, { h1: [30, -56], nod: -0.03 }); });
    },
    /** 那一夜，拉结和几个果子 */
    alone({ now, p }) {
      const v = cam(p, now), q = lerp(1, 0.5, p.low); inside(v, now, { c: ['#2a1c26', '#5a3834'], band: '#a86a48', door: -1, sky: '#1c2248', rug: '#6a3034', lamp: q });
      lens(v, 1, () => { glow(196, 246, 70, 0.4 * q); person('rachel', 252, 254, { face: -1, sit: 1, seat: 14, lean: 0.1, nod: 0.34, h1: [30, -30], h2: [27, -26] }); poly([[176, 252], [214, 252], [220, 262], [170, 262]], '#c9a878'); pile(195, 251, 1); });
      const { g } = K; g.fillStyle = `rgba(14,10,34,${0.4 * p.low})`; g.fillRect(-1600, -900, 3600, 2200);
    },
    /** 利亚又生孩子了 */
    lins({ now, p, B }) {
      const v = cam(p, now), id = B.set, day = id === 'lin6' || id === 'dinah'; inside(v, now, { c: day ? ['#3a3d33', '#8a8262'] : ['#2f3230', '#66604a'], band: '#a9b86a', door: 1, sky: id === 'linlook' ? '#f0b070' : day ? '#cfe0dc' : '#262c58', rug: '#5f6f4a', lamp: day ? 0.3 : 0.9 });
      lens(v, 1, () => {
        const c = { lin5: '#d8a04a', lin6: '#7f9fb8', linlook: '#7f9fb8', dinah: '#e39ab0' }[id];
        if (id === 'lin6') { person('k5', 206, 256, { k: 0.46, face: -1, h1: [22, -62], nod: 0.1 }); person('b3', 250, 252, { k: 0.72, face: -1, nod: 0.2 }); person('b4', 284, 254, { k: 0.64, face: -1, nod: 0.2, h1: [18, -50] }); person('zilpah', 60, 252, { k: 0.95, h1: [20, -46], nod: 0.24 }); }
        if (id === 'linlook') { person('b1', 250, 250, { k: 0.88, face: 1, nod: -0.02 }); hold('leah', 170, 252, c, { k: 1, nod: lerp(0.3, -0.04, p.look) }); }
        else hold('leah', 140, 252, c, { sit: 1, seat: 13, legs: 'cross', nod: 0.48, k: 1.05 });
        if (id === 'dinah') person('k6', 74, 256, { k: 0.5, sit: 1, seat: 12, legs: 'cross', nod: 0.1 });
      });
    },
    get lin5() { return this.lins; }, get lin6() { return this.lins; }, get linlook() { return this.lins; }, get dinah() { return this.lins; },
    /** 干掉的果子 */
    dry({ now, p }) { const v = cam(p, now); inside(v, now, { c: ['#4a2f2c', '#8f5a42'], band: '#e8a060', door: -1, sky: '#e9b487', rug: '#8c3f38', lamp: 0 }); lens(v, 1, () => { person('rachel', 290, 254, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: 0.4, h1: [22, -20], h2: [16, -18] }); poly([[186, 236], [246, 236], [254, 250], [178, 250]], '#c9a878'); for (const [x, y] of [[202, 239], [216, 241], [230, 238], [209, 245], [224, 246]]) { oval(x, y, 4.6, 3.6, '#7a5430'); limb([[x - 3, y - 1], [x + 2, y + 1]], '#5a3a20', 1); limb([[x, y - 3], [x + 2, y - 6]], '#6b5a3a', 1.4); } }); },
    /** 她一个人坐着，光从上面来 */
    wait({ now, p }) { const v = cam(p, now); inside(v, now, { c: ['#33222c', '#7a4c3e'], band: '#e8a060', door: -1, sky: '#262c58', rug: '#8c3f38', lamp: 0.5 }); lens(v, 1, () => { S.above(238, 226, p.up, now); person('rachel', 242, 254, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: lerp(0.3, 0.42, p.hand), h1: [lerp(22, 13, p.hand), lerp(-20, -27, p.hand)], h2: [lerp(16, 10, p.hand), lerp(-18, -22, p.hand)] }); }); },
    /** 约瑟；利亚端着一碗汤进来 */
    jo({ now, p }) {
      const v = cam(p, now), t = p.sis, x = lerp(20, 152, ramp(t, 0, 1)), w = t > 0.02 && t < 0.98 && Math.abs(t - 0.3) > 0.01 ? now * 4 : null, b = ramp(p.bowl, 0.6, 1); inside(v, now, { c: ['#4a2f2c', '#a0664a'], band: '#e8a060', door: -1, sky: '#f0c48a', rug: '#8c3f38', lamp: 0.7 });
      const bowl = (bx, by) => { poly([[bx - 12, by - 5], [bx + 12, by - 5], [bx + 7, by + 4], [bx - 7, by + 4]], '#b06a40'); limb([[bx - 12, by - 5], [bx + 12, by - 5]], '#e2b478', 2); for (let n = 0; n < 2; n++) { const u = (((now * 0.4 + n * 0.5) % 1) + 1) % 1; oval(bx - 4 + n * 7 + Math.sin(now * 2 + n) * 2, by - 12 - u * 18, 3 + u * 3, 3 + u * 2, `rgba(255,244,226,${0.35 * (1 - u)})`); } };
      lens(v, 1, () => { S.above(236, 226, p.up * 0.7, now); if (t > 0.01) { person('leah', x, 251, { step: w, lean: 0.22 * b, nod: lerp(0.05, 0.3, b), h1: b > 0.5 ? [14, -46] : [28, -54], h2: b > 0.5 ? undefined : [24, -52] }); bowl(lerp(x + 30, 196, b), lerp(192, 249, b)); } hold('rachel', 248, 254, JOE, { face: -1, sit: 1, seat: 13, legs: 'cross', nod: p.up > 0.5 ? 0.12 : 0.46 }); });
    },
    /** 雅各和拉班在羊群旁边谈工钱 */
    deal({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 17], hills: ['#9fae94', '#86987a'] }); lens(v, 0.85, () => S.house(386, 212, 1.2));
      lens(v, 1, () => { ground('#b5ad72', '#93924f'); for (let n = 0; n < 5; n++) sheep(-40 + n * 34, 226 + (n % 2) * 5, 0.8, now + n, '#f2ead9', n % 2 ? 1 : -1, n % 2); goat(30, 256, 1, now, { spot: 1 }); goat(84, 262, 1.05, now + 2, { graze: 1 }); sheep(-20, 260, 1, now, '#6a5a52', 1); goat(-70, 256, 1, now + 1, { spot: 2 });
        person('jacob', 164, 249, { face: p.show > 0.5 ? -1 : 1, h1: p.show > 0.5 ? [36, -56] : [lerp(12, 32, p.ask), lerp(-44, -58, p.ask)] }); if (p.show < 0.5) stick(146, 250, 92); person('laban', 256, 249, { face: -1, h1: p.sign > 0.3 ? [28, -50] : p.nod > 0.3 ? [32, -56] : [14, -46], h2: p.nod > 0.3 || p.sign > 0.3 ? [24, -46] : undefined, nod: p.sign * 0.2 + p.nod * (0.1 + 0.1 * Math.sin(now * 4)) });
        if (p.sign > 0.05) fade(p.sign, () => { oval(226, 198, 13, 5, '#8a5436'); oval(226, 196, 10.6, 3.4, '#4f86a0'); limb([[221, 196], [226, 195 + Math.sin(now * 2)], [231, 196]], '#f0d68c', 1.6); }); });
    },
    /** 他想起那个早晨：帐篷里坐着的是另一个人 */
    tentmem({ now, p }) { const v = cam(p, now); inside(v, now, { c: ['#33283a', '#6a5048'], band: '#9a7a5a', sky: '#fadca0', rug: '#74404a', lamp: 0 }); lens(v, 1, () => { poly([[352, 224], [376, 224], [156, 270], [76, 270]], 'rgba(255,226,160,.5)'); poly([[78, 244], [196, 240], [214, 262], [70, 264]], '#c9ab86'); limb([[78, 244], [196, 240]], '#e6d3a8', 3); person('leah', 132, 252, { sit: 1, seat: 13, legs: 'cross', nod: 0.4, h1: [19, -26], h2: [14, -24], rim: 0.5, rimC: '255,220,150' }); person('jacob', 252, 251, { face: -1, lean: -0.14, h1: [16, -66], h2: [-16, -44] }); }); },
    /** 拉班的儿子们把带斑点的全赶走 */
    sort({ now, p }) {
      const v = cam(p, now), u = p.go * 0.62 + 0.02 * Math.sin(now * 0.4), dx = u * 190; sky('dusk', v, now, { sun: [330, 136, 20], hills: ['#8a6480', '#6d4d6c'] });
      lens(v, 1, () => { ground('#a88a5a', '#8a7048'); for (let n = 0; n < 5; n++) sheep(-60 + n * 32, 230 + (n % 2) * 8, 0.82, now + n, '#f2ead9', 1, n % 2); goat(10, 264, 1, now, {}); goat(62, 268, 1, now + 2, {});
        person('jacob', 88, 246, { nod: 0.12, h1: [18, -50] }); stick(107, 248, 92); person('laban', 160, 248, { h1: [36, -72 + Math.sin(now * 3) * 4], h2: [-8, -44] }); person('lson1', 204 + dx * 0.5, 247, { step: now * 5, h1: [28, -58] }); limb([[204 + dx * 0.5 + 28, 190], [204 + dx * 0.5 + 44, 152]], '#8a5a34', 3);
        for (let n = 0; n < 8; n++) { const x = 226 + (n % 4) * 36 + dx * 0.7 + (n > 3 ? 16 : 0), y = 254 + (n > 3 ? 16 : 0) + Math.abs(Math.sin(now * 6 + n)) * -1.6; if (n % 3 === 2) sheep(x, y, 0.95, now + n, '#6a5a52'); else goat(x, y, 0.95, now + n, { spot: 1 + (n % 2) }); } person('lson2', 392 + dx * 0.7, 249, { step: now * 5 + 1, h1: [26, -56] }); dust(268, now, 0.24, '250,214,160'); });
    },
    /** 剩下的羊：白的白，黑的黑 */
    left({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [90, 112, 18], hills: ['#a07890', '#8a6078'] }); lens(v, 1, () => { ground('#a99a62', '#8a8048'); for (let n = 0; n < 9; n++) { if (n === 4) continue; if (n % 2) goat(20 + n * 44, 232, 0.86, now + n, { graze: n % 3 ? 0 : 1, face: n > 4 ? -1 : 1 }); else sheep(20 + n * 44, 232, 0.9, now + n, '#f4ecdc', n > 4 ? -1 : 1, n % 4 ? 1 : 0); } person('jacob', 200, 250, { nod: 0.16 }); stick(222, 252, 92); for (let n = 0; n < 6; n++) if (n % 2) sheep(40 + n * 62, 270, 1.05, now + n, '#f4ecdc', n % 4 ? 1 : -1); else goat(40 + n * 62, 270, 1.05, now + n, { face: n % 4 ? -1 : 1 }); });
    },
    /** 他坐在水槽边剥树皮；羊来喝水，树枝插在水槽里 */
    rods({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [320, 38, 17], hills: ['#9fae94', '#86987a'] }); const set = p.set;
      lens(v, 0.85, () => { S.tree(20, 216, 0.9, '#7fa35a', '#658a45'); S.tree(384, 216, 0.8, '#6d9a5a', '#557f46'); });
      lens(v, 1, () => {
        ground('#b5ad72', '#93924f'); const C3 = ['#7a5a40', '#8f6a48', '#6b5444'];
        if (set > 0.02) for (let n = 0; n < 5; n++) { const x = lerp(430, 186, set) + n * 38; if (n % 2) goat(x, 240, 1, now + n, { face: -1, graze: 0.55 * set }); else sheep(x, 240, 1.05, now + n, '#f4ecdc', -1, 0.6 * set); }
        troughBox(set > 0.01 || p.peel < 0 ? 150 : 196, 372, 250);
        if (set > 0.02) { for (let n = 0; n < 6; n++) rod(170 + n * 34, 256, 54 * ramp(set, 0.05 + n * 0.08, 0.3 + n * 0.08) + 1, C3[n % 3], 1, (n % 2 ? 0.08 : -0.07)); person('jacob', 112, 251, { h1: [34, -52], nod: 0.14, lean: 0.1 }); }
        else { const cut = Math.sin(now * 2.6) * 9; person('jacob', 132, 254, { sit: 1, seat: 18, lean: 0.12, nod: 0.36, h1: [38 + cut * 0.6, -38 - cut * 0.3], h2: [28, -28] }); put(150, 230, 1, () => { limb([[-18, 9], [54, -22]], '#7a5a40', 6); for (let n = 0; n < 6; n++) if (n / 6 < p.peel) limb([[-10 + n * 10, 5.6 - n * 4.3], [-5 + n * 10, 3.4 - n * 4.3]], '#f7efd8', 6); }); limb([[172 + cut * 0.6, 214 - cut * 0.3], [182 + cut * 0.6, 207 - cut * 0.3]], '#cfd4d6', 3); for (let n = 0; n < 7; n++) { limb([[150 + n * 9, 262 + (n % 3) * 3], [156 + n * 9, 259 + (n % 3) * 3]], '#8f6a48', 2.6); } for (let n = 0; n < 3; n++) put(88 - n * 7, 260 + n * 2, 1, () => rod(0, 0, 56, C3[n], n ? 0 : 1), 1.35); }
      });
    },
    get trough() { return this.rods; },
    /** 第一只带斑点的小羊 */
    birth({ now, p }) {
      const v = cam(p, now), u = ramp(p.stand, 0.2, 1); sky('dawn', v, now, { sun: [300, 116, 18], hills: ['#a07890', '#8a6078'] }); lens(v, 1, () => { ground('#a99a62', '#8a8048'); for (let n = 0; n < 12; n++) limb([[160 + n * 9, 252 + (n % 3) * 3], [172 + n * 9, 249 + (n % 4) * 2]], '#d8b860', 2); goat(160, 250, 1.5, now, { graze: 0.55 }); const sh = Math.sin(now * 16) * 0.9 * (1 - 0.6 * u); goat(224 + sh, 254 + (1 - u) * 9, 0.86, now, { spot: 1, face: -1, graze: 0.2 }); person('jacob', 284, 253, { face: -1, sit: 1, seat: 16, lean: 0.24, nod: 0.24, h1: [34, -30], h2: [18, -30] }); });
    },
    /** 一只又一只 */
    many({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [100, 36, 17], hills: ['#9fae94', '#86987a'] }); lens(v, 1, () => { ground('#b5ad72', '#93924f'); person('jacob', 200, 238, { k: 0.9, h1: [22, -50] }); stick(220, 240, 84); for (let n = 0; n < 14; n++) { const r = n % 2, x = 10 + Math.floor(n / 2) * 62 + r * 26, h = Math.max(0, Math.sin(now * 3.4 + n * 1.7)) * 7; goat(x, 250 + r * 20 - h, 0.6 + r * 0.12, now + n, { spot: 1 + (n % 3 === 1 ? 1 : 0), face: n % 4 < 2 ? 1 : -1, c: ['#4a3f42', '#7a5a44', '#5a4a4c'][n % 3] }); } }); },
    /** 壮的到右边的树枝前，瘦的在左边没有树枝 */
    pick({ now, p }) {
      const v = cam(p, now), w = p.weak; sky('day', v, now, { sun: [320, 38, 17], hills: ['#9fae94', '#86987a'] });
      lens(v, 1, () => { ground('#b5ad72', '#93924f'); for (let n = 0; n < 3; n++) goat(268 + n * 44, 240, 1.18, now + n, { face: -1, graze: 0.45, c: '#4a3f42' }); for (let n = 0; n < 3; n++) goat(lerp(-60, 32, w) + n * 38, 242, 0.78, now + n * 2, { face: 1, graze: 0.55, c: '#8a7a72', thin: 1 }); troughBox(236, 392, 250); troughBox(10, 150, 250); for (let n = 0; n < 4; n++) rod(256 + n * 34, 256, 50, ['#7a5a40', '#8f6a48', '#6b5444'][n % 3], 1, n % 2 ? 0.08 : -0.07);
        person('jacob', 194, 252, { face: w > 0.5 ? -1 : 1, h1: w > 0.5 ? [9, -54] : [30, -54], h2: w > 0.5 ? [6, -50] : undefined, nod: 0.12 }); if (w > 0.5) for (let n = 0; n < 3; n++) rod(196 - n * 3, 226 + n * 2, 48, ['#7a5a40', '#8f6a48', '#6b5444'][n], 1, -0.75 + n * 0.12); });
    },
    /** 他现在有的 */
    rich({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [80, 34, 18], hills: ['#9fae94', '#86987a'] }); lens(v, 0.8, () => { for (let n = 0; n < 22; n++) { const x = -160 + RN[n + 5] * 720, y = 204 + RN[n + 25] * 14; oval(x, y, 7, 4.4, n % 3 ? '#efe6d2' : '#5a4a4c'); oval(x + 7, y - 2, 2.4, 2.2, '#5a463c'); } S.tent(-10, 214, 0.8, 0); S.tent(420, 214, 0.8, 0); });
      lens(v, 1, () => { ground('#b5ad72', '#93924f'); camel(84, 246, 1, now, { load: 1 }); camel(20, 242, 0.92, now + 2, {}); donkey(362, 248, 1, now, { face: -1, load: 1 }); donkey(424, 246, 0.95, now + 1, { face: -1 }); person('servant', 264, 246, { k: 0.95, face: -1, h1: [22, -46] }); jar(243, 214, 0.7); person('woman2', 310, 250, { k: 0.95, face: -1, nod: 0.14 }); person('man2', 136, 246, { k: 0.95, h1: [-20, -54] }); person('jacob', 200, 252, { h1: [21, -54] }); stick(221, 254, 100); for (let n = 0; n < 7; n++) goat(20 + n * 62, 274, 0.95, now + n, { spot: 1 + (n % 2), face: n % 3 ? 1 : -1 }); });
    },
    /** 晚饭：两座帐篷前面都有灯，孩子挤在一起 */
    supper({ now, p }) {
      const v = cam(p, now); court(v, now, 'night', 0.9, 0.9); lens(v, 1, () => { glow(200, 246, 150, 0.6, '255,180,100'); person('leah', 70, 249, { k: 0.97, nod: 0.12, h1: [28, -46] }); oval(98, 201, 11, 4, '#c98f4a'); hold('rachel', 334, 249, JOE, { k: 0.97, face: -1, nod: 0.2 }); blaze(200, 250, 28, 24, now);
        [['b1', 118, 250, 0.72], ['b2', 146, 246, 0.66], ['k5', 168, 240, 0.52], ['b3', 232, 240, 0.62], ['b4', 256, 246, 0.6], ['k6', 284, 250, 0.5]].forEach(([w, x, y, k], i) => person(w, x, y, { k, face: x < 200 ? 1 : -1, sit: 1, seat: 12, legs: 'cross', nod: N(now * 2, i), h1: [24, -34 + Math.sin(now * 2 + i) * 6] })); [['b2', 150, 276, 0.5], ['k5', 182, 280, 0.46], ['b4', 218, 280, 0.48], ['b1', 250, 276, 0.52]].forEach(([w, x, y, k], i) => person(w, x, y, { k, face: x < 200 ? 1 : -1, sit: 1, seat: 12, legs: 'cross', nod: 0.1 + N(now * 2, i), h1: [22, -26] })); });
    },
    /** 山坡上，拉班的儿子们望着他的羊 */
    hill({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [318, 128, 22], hills: ['#8a6480', '#6d4d6c'] }); lens(v, 0.7, () => { flat(206, '#8f7a56'); for (let n = 0; n < 34; n++) { const x = 170 + RN[n + 5] * 300, y = 210 + RN[n + 45] * 34; oval(x, y, 6.4, 4, n % 3 ? '#e8dcc2' : '#4f4046'); if (n % 3) { oval(x - 2, y - 1, 1.4, 1.2, '#5a4a4c'); oval(x + 2, y + 1, 1.2, 1, '#5a4a4c'); } oval(x + 6.4, y - 2, 2.2, 2, '#5a463c'); } S.tent(300, 208, 0.42, 1, '#56604a', '#3f4836'); S.tent(346, 208, 0.42, 1, '#6e4a3e', '#53362e'); });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 170], [-100, 184], [120, 206], [230, 232], [300, 262], [420, 400], [500, 900]], '#5f4450'); person('lson1', 120, 214, { h1: [12, -50], h2: [14, -46] }); person('lson2', 168, 224, { h1: [30, -62], lean: 0.05 }); person('man', 66, 208, { k: 0.95, nod: 0.05 }); stick(84, 210, 96); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
