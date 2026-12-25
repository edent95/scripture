// 《创世记》第 50 章，全书最后一章，「讲成故事」的写法：约瑟把父亲送回迦南；哥哥们怕他报复；他老了，叫人起誓带他走；一口合上的棺材停在埃及。
// 去迦南往右走，来埃及往左走，全章一致。约瑟前半是 josephlord，后半白了胡子是 josephold。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { BROTHERS, EGYPT_FOLK } from './egypt-stage.js';
import { RN, chain } from './people.js';

const HALL = { cx: 200, cy: 150, z: 1.1, msg: 0, cry: 0, bow: 0, down: 0, lift: 0, open: 0 };
const BED = { cx: 170, cy: 155, z: 1.2, point: 0, look: 0, swear: 0 };
const START = {
  death: { cx: 110, cy: 165, z: 1.5, fall: 0 }, reunion: { cx: 200, cy: 160, z: 1.2 },
  doctors: { cx: 180, cy: 155, z: 1.2, shut: 0 }, weep: { cx: 200, cy: 155, z: 1.2, day: 0 },
  palace: { cx: 60, cy: 155, z: 1.3, msg: 0, ask: 0 }, home: { cx: 170, cy: 160, z: 1.3 }, camels: { cx: 170, cy: 160, z: 1.3 },
  caravan: { cx: 120, cy: 155, z: 1.3 }, atad: { cx: 160, cy: 160, z: 1.4 },
  field: { cx: 130, cy: 160, z: 1.3, go: 0 }, tomb: { cx: 170, cy: 160, z: 1.4, n: 0 }, mouth: { cx: 240, cy: 150, z: 1.8 }, leave: { cx: 230, cy: 150, z: 1.2 },
  table: { cx: 200, cy: 170, z: 1.3, go: 0 }, pit: { cx: 200, cy: 130, z: 1.3 }, hall: HALL, hallBow: { ...HALL, bow: 1 }, hallDown: { ...HALL, bow: 1, down: 1 }, embrace: { cx: 200, cy: 160, z: 1.3 },
  dream: { cx: 200, cy: 170, z: 1.4, bow: 0 }, barns: { cx: 90, cy: 160, z: 1.3 },
  river: { cx: 180, cy: 150, z: 1, up: 0 }, knees: { cx: 200, cy: 160, z: 1.2, baby: 0 }, east: { cx: 150, cy: 160, z: 1.5 },
  bed: BED, oath: { cx: 130, cy: 165, z: 1.6 }, exodus: { cx: 200, cy: 160, z: 1.2 }, coffin: { cx: 200, cy: 170, z: 1.5, lamp: 1 }, coffinEnd: { cx: 200, cy: -190, z: 0.9, lamp: 0 },
};
export const BEATS = chain(START, [
  ['约瑟扑在父亲脸上', 'death', 7, { fall: 1, cx: 66, cy: 176, z: 2.2 }],
  ['十一个兄弟站在后面', 'death', 6, { fall: 1, cx: 260, cy: 152, z: 0.85 }],
  ['他叫来手下的医生', 'doctors', 6, { cx: 128, cy: 154, z: 1.6 }],
  ['香料一罐一罐搬进去', 'doctors', 8, { shut: 1, cx: 236, cy: 156, z: 1.25 }],
  ['从外地来的老牧人', 'weep', 9, { day: 1, z: 0.9, cx: 215, cy: 142 }],
  ['约瑟没有自己去见法老', 'palace', 6, { cx: 70, cy: 150, z: 1.5 }],
  ['父亲的话他都记得', 'palace', 6, { cx: 58, cy: 148, z: 2.3, ask: 1 }],
  ['是约瑟的老家', 'home', 7, { cx: 205, cy: 148, z: 0.95 }],
  ['求你让我上去安葬我父亲', 'palace', 5, { cx: 76, cy: 154, z: 1.8, ask: 1 }],
  ['话一道门一道门传进去', 'palace', 8, { msg: 1, ask: 0, cx: 520, cy: 146, z: 1.05 }],
  ['法老的回话很短', 'palace', 6, { cx: 636, cy: 146, z: 1.9, msg: 1 }],
  ['城门打开了', 'caravan', 8, { cx: 60, cy: 146, z: 1 }],
  ['几个儿子抬着父亲', 'caravan', 7, { cx: 312, cy: 160, z: 1.55 }],
  ['前面的已经翻过沙丘', 'caravan', 8, { cx: 330, cy: 120, z: 0.55 }],
  ['跟在商人的骆驼后面', 'camels', 7, { cx: 236, cy: 164, z: 1.6 }],
  ['现在，他往回走', 'caravan', 6, { cx: 372, cy: 148, z: 2.3 }],
  ['在一块打谷的空地上停下', 'atad', 7, { cx: 200, cy: 146, z: 0.85 }],
  ['哭声起来了', 'atad', 7, { cx: 208, cy: 172, z: 1.8 }],
  ['当地的迦南人站在坡上看', 'atad', 7, { cx: 372, cy: 132, z: 1.8 }],
  ['有好些是在迦南长大的', 'atad', 6, { cx: 236, cy: 156, z: 1.1 }],
  ['也是儿子们抬着走的', 'field', 8, { go: 1, cx: 190, cy: 156, z: 1.15 }],
  ['里面已经葬着五个人', 'tomb', 8, { n: 1, cx: 240, z: 1.05, cy: 150 }],
  ['约瑟在洞口站了一会儿', 'mouth', 7, { cx: 206, cy: 146, z: 1.15 }],
  ['他说过要回去的', 'leave', 7, { cx: 180, cy: 140, z: 0.8 }],
  ['父亲的位子空着', 'table', 7, { cx: 204, cy: 160, z: 0.98 }],
  ['终于有人说了出来', 'table', 6, { cx: 100, cy: 172, z: 1.9 }],
  ['他们都记得那口坑', 'pit', 8, { cx: 200, cy: 176, z: 1.15 }],
  ['先托人带了一句话', 'table', 6, { go: 1, cx: 360, cy: 156, z: 1.15 }],
  ['带话的人说', 'hall', 6, { msg: 1, cx: 214, cy: 152, z: 1.35 }],
  ['经上没有写', 'hall', 5, { msg: 1, cx: 176, cy: 146, z: 2.2 }],
  ['约瑟听着，哭了', 'hall', 6, { msg: 1, cry: 1, cx: 296, cy: 140, z: 2.3 }],
  ['他就抱着他们一个一个哭过', 'embrace', 8, { cx: 206, cy: 154, z: 1.6 }],
  ['他们在他面前跪下去', 'hall', 7, { bow: 1, cx: 190, cy: 152, z: 0.95 }],
  ['约瑟看着地上那一排背', 'dream', 8, { bow: 1, z: 1.1, cy: 156 }],
  ['现在他只想叫他们起来', 'hallBow', 5, { cx: 278, cy: 150, z: 1.8 }],
  ['难道我是在上帝的位置上吗', 'hallBow', 7, { down: 1, cx: 228, cy: 160, z: 1.45 }],
  ['他没有说那件事不算什么', 'hallDown', 5, { cx: 232, cy: 146, z: 2.3, open: 0.5 }],
  ['一座一座打开的粮仓', 'barns', 9, { cx: 280, cy: 148, z: 0.95 }],
  ['这句不要怕，他说了两遍', 'hallDown', 6, { open: 1, cx: 180, cy: 156, z: 1.25 }],
  ['他弯下腰，把离他最近', 'hallDown', 7, { lift: 1, cx: 206, cy: 168, z: 2 }],
  ['尼罗河涨了又退', 'river', 8, { up: 1, cx: 210, cy: 146, z: 1.3 }],
  ['他见到了儿子的儿子', 'knees', 7, { z: 1, cx: 205, cy: 150 }],
  ['玛吉是他的孙子', 'knees', 6, { baby: 1, cx: 196, cy: 166, z: 1.7 }],
  ['孩子的小手抓住', 'knees', 6, { baby: 1, cx: 172, cy: 168, z: 3 }],
  ['他一百一十岁了', 'east', 8, { cx: 220, cy: 146, z: 0.95 }],
  ['约瑟把族里的人叫到床边', 'bed', 7, { cx: 226, cy: 150, z: 0.95 }],
  ['我快要死了。但上帝一定会眷顾', 'bed', 7, { cx: 112, cy: 168, z: 2, point: 1 }],
  ['哪一天，他没有说', 'bed', 5, { cx: 176, cy: 108, z: 1.6, look: 1, point: 0 }],
  ['父亲叫他起过一个誓', 'oath', 7, { cx: 128, cy: 172, z: 2.1 }],
  ['那时你们要把我的骸骨', 'bed', 8, { swear: 1, cx: 122, cy: 178, z: 2.1 }],
  ['约瑟死了，一百一十岁', 'coffin', 7, { cx: 200, cy: 190, z: 2.1 }],
  ['也没有长长的队伍', 'coffin', 7, { cy: 150, z: 1.05, lamp: 1 }],
  ['它停在那里', 'coffin', 7, { cy: 172, z: 1.7, lamp: 0.25, cx: 216 }],
  ['很多很多年以后', 'exodus', 8, { cx: 236, cy: 146, z: 0.95 }],
  ['从起初的天地讲起', 'coffinEnd', 9, { cy: 150, z: 1.15, lamp: 1 }],
]);

const F = FOLK, dress = (b, c, d, s, more = {}) => ({ ...b, cloth: c, top: c, shade: d, sash: s, ...more });
const MORE = {
  josephold: { ...F.josephlord, hair: '#c3c9cf', beard: '#c3c9cf' }, young1: dress(F.brother2, '#5f8fae', '#456f8c', '#e0b860'), young2: dress(F.brother, '#c98a4a', '#a56c34', '#5b3a2a', { beard: undefined }),
  ...BROTHERS,
  egyptman: { ...F.potiphar, top: '#e6dcc4' }, egyptelder: { ...F.josephlord, wrap: '#e8e0cc', band: '#b8433a', sash: '#b8433a', skin: '#96603c' }, boyjoseph: EGYPT_FOLK.josephp,
  kid2: dress(F.child, '#7fa6b8', '#5f8698', '#c25b3a'), kid3: dress(F.child, '#c9707a', '#a5525c', '#f0d9a0'), machir: dress(F.man, '#f1ead8', '#cfc6ae', '#3f8f8a', { top: '#f1ead8' }), machirwife: { ...F.woman2 },
};
const SONS = ['reuben', 'simeon', 'levi', 'judah', 'dan', 'naphtali', 'gad', 'asher', 'issachar', 'zebulun', 'josephlord', 'benjamin'], X = (i) => 206 + i * 27;

const sets = (K) => {
  const { g } = K, S = bibleStage(K, MORE), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, bush, rock, donkey, camel, blaze, oil, tent, sheep, dust, stars, palm, tree, steed, house, jar, wheat, ridge } = S;
  /** 雅各的屋子：土墙、一扇窗、床、门；low 灯快干了 */
  const shell = (v, now, low = 0) => {
    S.wash(['#6a4a42', '#8f6650', '#a87a5a']);
    lens(v, 0.8, () => {
      for (let n = 0; n < 46; n++) box(-500 + RN[n] * 1500, -40 + RN[n + 60] * 240, 28, 3, 'rgba(50,26,30,.13)', 1); for (let n = -4; n < 12; n++) box(-20 + n * 120, -60, 14, 34, '#5a3c34');
      box(262, 44, 66, 62, '#4a302c', 4); box(267, 49, 56, 52, low > 0.5 ? '#1c2350' : '#e08a5a', 2); if (low > 0.5) { oval(306, 66, 6, 6, '#f1ecd8'); oval(280, 80, 1, 1, '#f1ecd8'); oval(290, 60, 1, 1, '#f1ecd8'); } else { box(267, 76, 56, 25, '#f0b878', 2); glow(295, 76, 90, 0.35); } limb([[295, 49], [295, 101]], '#4a302c', 4);
      for (const [x, h] of [[-62, 46], [-34, 36], [-86, 34]]) S.jar(x, 202, h / 30, '#a8623e'); limb([[120, 40], [120, 96]], '#5a3c34', 3); poly([[100, 58], [140, 58], [136, 110], [104, 110]], '#b8533e'); for (let n = 0; n < 4; n++) limb([[103, 68 + n * 11], [137, 68 + n * 11]], n % 2 ? '#e8c27a' : '#3f6f8a', 3);
    });
    lens(v, 1, () => {
      flat(214, '#7a5442'); poly([[30, 224], [560, 224], [600, 262], [-10, 262]], '#9c4f42'); for (let n = 0; n < 15; n++) limb([[50 + n * 36, 226], [28 + n * 40, 260]], '#cf9a62', 2); limb([[14, 258], [584, 258]], '#e0b878', 2.4);
      // 门在最右边
      box(556, 70, 74, 146, '#4a302c', 4); box(564, 78, 60, 138, low > 0.5 ? '#20264e' : '#c97a58');
    });
  };
  const bedBack = () => { box(-16, 146, 12, 92, '#5d3a2c', 3); box(-10, 156, 30, 44, '#7a4c36', 4); box(-10, 200, 150, 12, '#7a4c36', 3); for (const x of [-6, 128]) box(x, 208, 9, 30, '#5d3a2c', 2); box(-4, 190, 142, 12, '#e6d6b4', 5); oval(12, 186, 19, 9, '#f3e9d2', -0.12); };
  const caveHill = (now) => { poly([[-1500, 900], [-1500, 236], [60, 232], [110, 180], [168, 134], [240, 120], [312, 138], [372, 188], [420, 232], [1900, 236], [1900, 900]], '#b0906a'); poly([[240, 120], [312, 138], [372, 188], [420, 232], [300, 232], [282, 170]], '#94744f'); poly([[110, 180], [168, 134], [196, 128], [176, 176], [150, 232], [60, 232]], '#c4a57c'); poly([[204, 234], [206, 204], [222, 186], [244, 184], [260, 200], [264, 234]], '#241a24'); for (const [x, y, k] of [[186, 238, 0.7], [284, 239, 0.9], [330, 236, 0.6]]) rock(x, y, k); };


  /** 盖着布的担架，四个人抬着走；(x, y) 是中间的地面 */
  const bier = (x, y, now, who = ['reuben', 'simeon', 'judah', 'levi'], go = 1) => {
    const st = (n) => (go ? now * 5.4 + n * 1.3 : null), up = go ? Math.abs(Math.sin(now * 5.4)) * 1.2 : 0;
    person(who[0], x - 56, y - 8, { step: st(0), h1: [12, -86], h2: [10, -86] }); person(who[1], x + 50, y - 8, { step: st(1), h1: [-8, -86], h2: [-10, -86] });
    limb([[x - 88, y - 92 - up], [x + 84, y - 92 - up]], '#6b4530', 5); box(x - 62, y - 106 - up, 122, 15, '#e9dcc0', 6); poly([[x - 66, y - 109 - up], [x + 64, y - 109 - up], [x + 60, y - 82 - up], [x - 62, y - 82 - up]], '#5f8fae'); for (let n = 0; n < 9; n++) limb([[x - 56 + n * 14, y - 82 - up], [x - 56 + n * 14, y - 77 - up]], '#e9dcc0', 2.4); limb([[x - 63, y - 88 - up], [x + 61, y - 88 - up]], '#e9dcc0', 2.6); limb([[x - 92, y - 84 - up], [x + 88, y - 84 - up]], '#7d5238', 5);
    person(who[2], x - 72, y + 4, { step: st(2), h1: [10, -86], h2: [8, -86] }); person(who[3], x + 66, y + 4, { step: st(3), h1: [-8, -86], h2: [-10, -86] });
  };
  /** 埃及的柱子，顶上像合着的花 */
  const pillar = (x, y0, y1, w = 22, c = '#d8bd8c', d = '#b8996a') => { box(x - w / 2, y0, w, y1 - y0, c); box(x + w * 0.16, y0, w * 0.34, y1 - y0, d); poly([[x - w * 0.5, y0 + 34], [x - w * 0.95, y0 + 6], [x + w * 0.95, y0 + 6], [x + w * 0.5, y0 + 34]], '#3f8f8a'); box(x - w * 1.05, y0 - 2, w * 2.1, 9, '#c2593c'); box(x - w * 0.8, y1 - 8, w * 1.6, 8, d); for (let n = 0; n < 3; n++) box(x - w / 2, y0 + 40 + n * 7, w, 3, ['#c2593c', '#2f7fa0', '#e0a040'][n]); };
  /** 合上的木棺，(x, y) 是底边中间 */
  const chest = (x, y, k) => put(x, y, k, () => { oval(0, 1, 74, 6, 'rgba(10,8,24,.35)'); box(-66, -8, 132, 8, '#4a2f24', 2); box(-62, -40, 124, 33, '#a8703f', 3); poly([[-66, -40], [-60, -52], [60, -52], [66, -40]], '#c08a4e'); limb([[-66, -40], [66, -40]], '#5a3826', 2.4); for (const u of [-44, -15, 14, 43]) box(u - 3, -39, 6, 31, '#e0b060'); for (const v of [-34, -14]) limb([[-60, v], [60, v]], '#2f7fa0', 2.6); limb([[-58, -50], [58, -50]], '#e8c88a', 2); });
  /** 贴着地跪拜 */
  const bowed = (w, x, y, face, u, extra = {}) => person(w, x, y, { face, sit: 1, seat: lerp(16, 10, u), legs: 'cross', lean: lerp(0.1, 1.28, u), nod: lerp(0.1, 0.55, u), h1: [lerp(18, 58, u), lerp(-30, -3, u)], h2: [lerp(14, 52, u), lerp(-26, -3, u)], ...extra });
  const hut2 = (x, y, k) => house(x, y, k, 0, '#e0c79a', '#c2a676');
  const pyramids = (c, d) => { for (const [x, w, h] of [[70, 74, 74], [150, 50, 48], [208, 34, 32]]) { poly([[x - w, 200], [x, 200 - h], [x + w, 200]], c); poly([[x + w * 0.2, 200], [x, 200 - h], [x + w, 200]], d); } };
  const egyptRoom = (v, now) => {
    S.wash(['#3a3352', '#5a4a62', '#7a5f62']);
    lens(v, 0.8, () => { box(150, 34, 84, 74, '#33273a', 3); box(156, 40, 72, 62, '#141a40'); for (let n = 0; n < 12; n++) oval(160 + RN[n] * 64, 44 + RN[n + 9] * 52, 0.9, 0.9, `rgba(244,238,220,${0.6 + 0.4 * Math.sin(now * 1.6 + n)})`); for (let n = -12; n < 26; n++) box(n * 34, 14, 17, 9, n % 2 ? '#a8543c' : '#2f6f86'); for (let n = -6; n < 14; n++) box(n * 62, 166, 34, 5, 'rgba(120,170,150,.25)'); });
    lens(v, 1, () => { for (const x of [-60, 330, 500]) pillar(x, 10, 218, 24, '#8d7a72', '#6f5e60'); flat(216, '#5c4650'); for (let n = -20; n < 40; n++) limb([[n * 44, 216], [n * 44 - 30, 330]], 'rgba(30,18,36,.22)', 2); });
  };
  const hall = ({ now, p }) => {
    const v = cam(p, now); S.wash(['#7a5a4a', '#b58a62', '#d9b684']);
    lens(v, 0.7, () => { for (let n = -5; n < 12; n++) { box(n * 74 - 16, 40, 40, 116, '#8fc0cc', 2); limb([[n * 74 + 4, 40], [n * 74 + 4, 156]], '#a8845c', 4); } box(-1500, 156, 3600, 90, '#c09a68'); });
    lens(v, 1, () => {
      for (const x of [-128, -24, 110, 390, 500]) pillar(x, 6, 218); box(-1500, -30, 3600, 30, '#a87848'); for (let n = -30; n < 50; n++) box(n * 26, -12, 13, 12, n % 2 ? '#c2593c' : '#2f7fa0'); flat(216, '#cfab74'); for (let n = -24; n < 44; n++) limb([[n * 40, 216], [n * 40 - 26, 330]], '#b8935e', 2);
      // 座位在右边
      box(284, 226, 112, 14, '#b8935e', 2); box(296, 214, 88, 14, '#c9a56e', 2); box(330, 136, 10, 80, '#7a4c30', 3); box(302, 176, 40, 10, '#7a4c30', 2); box(304, 184, 6, 32, '#7a4c30'); box(330, 184, 8, 32, '#7a4c30'); poly([[328, 140], [342, 140], [342, 174], [328, 174]], '#2f7fa0');
      const d = p.down, li = p.lift;
      const back = ['judah', 'levi', 'zebulun', 'asher', 'gad'], frontRow = ['simeon', 'dan', 'issachar', 'naphtali', 'benjamin'];
      if (p.bow > 0.02) { const b = ramp(p.bow, 0.35, 1), x0 = lerp(-190, 0, ramp(p.bow, 0, 0.35)), st = p.bow < 0.35 ? now * 6 : null; const one = (w, x, y) => (b > 0.02 ? bowed(w, x + x0, y, 1, b) : person(w, x + x0, y, { step: st })); back.forEach((w, i) => one(w, 116 - i * 44, 238)); frontRow.forEach((w, i) => one(w, 96 - i * 46, 256)); if (li < 0.02) one('reuben', 150, 250); }
      if (p.msg > 0.02) person('man2', lerp(-40, 168, ramp(p.msg, 0, 0.7)), 246, { step: p.msg < 0.7 ? now * 6 : null, h1: p.msg > 0.7 ? [26, -54 + Math.sin(now * 2.2) * 3] : undefined, nod: 0.1 });
      const cry = p.cry, sway = Math.sin(now * 2.4) * 0.03 * cry;
      if (d < 0.02) person('josephlord', 320, 214, { face: -1, sit: 1, seat: 30, lean: 0.06 + 0.3 * cry + sway, nod: 0.34 * cry, h1: cry > 0.02 ? [lerp(17, 23, cry), lerp(-41, -74, cry)] : undefined });
      else { const x = lerp(300, lerp(222, 206, li), d), st = d > 0.02 && d < 0.97 ? now * 5 : null; person('josephlord', x, lerp(222, 250, d), { face: -1, step: st, lean: lerp(0.06, lerp(0.55, 0.12, ramp(li, 0.35, 1)), ramp(li, 0, 0.3)), nod: lerp(0.22, 0.1, li), h1: li > 0.02 ? [lerp(30, 36, li), lerp(-24, -56, ramp(li, 0.3, 1))] : [lerp(9, 33, p.open), lerp(-40, -54, p.open)], h2: li > 0.02 ? [lerp(26, 31, li), lerp(-22, -52, ramp(li, 0.3, 1))] : [lerp(-5, 26, p.open), lerp(-40, -46, p.open)] }); }
      if (li >= 0.02) { const u = ramp(li, 0.3, 1); person('reuben', lerp(150, 160, u), 250, { sit: 1 - u, seat: lerp(10, 40, u), lean: lerp(1.28, 0.14, u), nod: lerp(0.55, 0.24, u), h1: [lerp(52, 24, u), lerp(-3, -52, u)] }); }
    });
  };
  const coffin = ({ now, p }) => {
    const v = cam(p, now); S.wash(['#070a24', '#141c48', '#343a70'], -500, 210); lens(v, 0.3, () => { for (let n = 0; n < 170; n++) oval(-280 + RN[n] * 960, -420 + RN[n + 170] * 600, 0.6 + RN[n + 340] * 1.1, 0.6 + RN[n + 340] * 1.1, `rgba(244,238,220,${0.5 + 0.4 * Math.sin(now * 1.3 + n)})`); }); lens(v, 0.45, () => ridge(204, 14, '#262c5a', 0.014, 2));
    lens(v, 1, () => { flat(214, '#3b3352'); box(-1500, 214, 3600, 8, '#51466a'); for (const x of [-190, -70, 50, 350, 470, 590]) pillar(x, 30, 216, 24, '#5f5674', '#4a4262'); box(-1500, 8, 3600, 24, '#4a4262'); for (let n = -30; n < 50; n++) box(n * 26, 14, 13, 11, n % 2 ? '#6e4650' : '#3a5470'); box(118, 236, 164, 14, '#51466a', 2); glow(292, 222, 130, 0.5 * p.lamp); chest(200, 238, 1); oil(298, 250, 1.1, now, p.lamp); });
  };

  return {
    /** 床边：约瑟扑到父亲脸上 */
    death({ now, p }) {
      const v = cam(p, now), f = p.fall; shell(v, now, 1);
      lens(v, 1, () => {
        glow(150, 190, 230, 0.34); bedBack(); SONS.forEach((w, i) => { if (w !== 'josephlord') person(w, X(i), i % 2 ? 232 : 239, { face: -1, nod: 0.3 + Math.sin(now + i) * 0.03, lean: 0.04 }); });
        box(136, 204, 42, 6, '#8a5c40', 2); limb([[143, 210], [140, 240]], '#6b4530', 5); limb([[171, 210], [175, 240]], '#6b4530', 5); oil(158, 204, 0.9, now, 0.7);
        person('jacobold', 66, 206, { sit: 1, seat: 13, lean: -1.36, nod: 0.05, h1: [-4, -23], h2: [-8, -19] }); poly([[58, 183], [92, 180], [128, 188], [137, 200], [137, 208], [52, 208], [52, 190]], '#b8704a'); limb([[60, 186], [92, 183], [127, 191]], '#e0b878', 2.4);
        const sob = Math.sin(now * 2.6) * 0.03 * f; person('josephlord', lerp(118, 74, f), 247, { face: -1, lean: lerp(0.47, 1.04, f) + sob, nod: lerp(0.3, 0.42, f), h1: [lerp(36, 58, f), lerp(-52, -50, f)], h2: [lerp(20, 50, f), lerp(-50, -40, f)] });
      });
      g.fillStyle = 'rgba(14,8,30,.24)'; g.fillRect(-1600, -900, 3600, 2200); lens(v, 1, () => glow(162, 192, 150, 0.34));
    },
    /** 十七年前，父子见面：车停在路上 */
    reunion({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [90, 24, 17], hills: ['#b9b488', '#a3a272'] });
      lens(v, 1, () => { flat(220, '#bfae6c'); palm(20, 226, 1, now); palm(-20, 230, 0.8, now); camel(330, 232, 0.9, now, { face: -1, load: 1 }); person('judah', 288, 236, { face: -1 }); for (const [x, y] of [[392, 236], [420, 240]]) person(x < 400 ? 'dan' : 'leah', x, y, { face: -1, k: 0.95 }); steed(74, 236, 0.86, now); box(108, 196, 40, 24, '#c2593c', 4); limb([[108, 196], [148, 196]], '#f0b451', 3); oval(128, 226, 15, 15, '#7a4c30'); oval(128, 226, 11, 11, '#bfae6c'); for (let n = 0; n < 3; n++) limb([[128 + Math.cos(n * 1.05) * 13, 226 + Math.sin(n * 1.05) * 13], [128 - Math.cos(n * 1.05) * 13, 226 - Math.sin(n * 1.05) * 13]], '#7a4c30', 2.6); const q = Math.sin(now * 2) * 0.02; person('jacobold', 216, 242, { face: -1, lean: 0.24 + q, nod: 0.2, h1: [30, -72] }); person('josephlord', 188, 243, { lean: 0.2 + q, nod: 0.36, h1: [33, -74], h2: [30, -62] }); });
    },
    /** 医生把香料罐搬进屋，门关上 */
    doctors({ s, now, p, B }) {
      const v = cam(p, now), c = ramp(p.shut, 0.75, 1), go = B.p.shut > 0.5; sky('day', v, now, { sun: [60, 24, 16], hills: ['#d0b888', '#bfa270'] }); lens(v, 0.3, () => pyramids('#d9bf8c', '#c0a26c'));
      lens(v, 1, () => {
        flat(218, '#d6b57c'); box(236, 70, 700, 158, '#e6d2a6'); box(228, 60, 716, 14, '#c9a870'); for (let n = 0; n < 24; n++) box(236 + n * 28, 78, 14, 8, n % 2 ? '#c2593c' : '#2f7fa0'); box(270, 126, 62, 102, '#33232e');
        if (go) person('josephlord', 226, 232, { nod: 0.22 }); const w4 = ['egyptman', 'egyptelder', 'egyptman']; g.save(); g.beginPath(); g.rect(-900, -400, 1201, 1300); g.clip(); w4.forEach((w, i) => { const x = go ? Math.min(330, 60 + i * -62 + s * 58) : 148 + i * 36; if (x >= 326) return; person(w, x, 238 + (i % 2) * 5, { face: go ? 1 : -1, step: go ? now * 6 + i : null, h1: go ? [22, -52] : [16, -44], nod: go ? 0 : 0.14 }); if (go) jar(x + 25, 238 + (i % 2) * 5 - 44, 0.8, i % 2 ? '#3f8f8a' : '#c2713f'); }); g.restore();
        if (c > 0.01) { box(270, 126, 62 * c, 102, '#8a5a3a'); if (c > 0.6) { limb([[301, 128], [301, 226]], '#5a3826', 2.4); for (const y of [146, 206]) limb([[274, y], [328, y]], '#e0b060', 3); } }
        for (const [x, y] of [[350, 238], [374, 242], [396, 238]]) jar(x, y, 1, x === 374 ? '#3f8f8a' : '#c2713f'); if (!go) { person('josephlord', 88, 242, { h1: [28, -56] }); }
      });
    },
    /** 太阳一遍一遍过去，埃及人低着头 */
    weep({ s, now, p }) {
      const v = cam(p, now), u = (s / 9) * 3 % 1, sx = lerp(-40, 440, u), sy = 120 - Math.sin(u * Math.PI) * 100; sky(u < 0.2 || u > 0.8 ? 'dusk' : 'day', v, now, { sun: [sx, sy, 16], hills: null }); lens(v, 0.3, () => pyramids('#cda874', '#b48c58'));
      lens(v, 1, () => { flat(200, '#c9a468'); box(-1500, 204, 3600, 20, '#4f8fa8'); for (let n = 0; n < 24; n++) limb([[-300 + n * 42 + Math.sin(now + n) * 5, 212], [-286 + n * 42 + Math.sin(now + n) * 5, 212]], '#a6d0d8', 1.8); palm(6, 226, 1, now); palm(400, 226, 1.1, now); const W = ['egyptman', 'egyptwoman', 'egyptelder', 'servant', 'egyptwoman', 'egyptman', 'egyptelder', 'egyptwoman', 'egyptman']; W.forEach((w, i) => { const q = Math.sin(now * 1.2 + i) * 0.04; person(w, 40 + i * 44, 238 + (i % 3) * 7, { nod: 0.4 + q, lean: 0.1 + q, h1: i % 3 === 1 ? [16, -74] : [14, -44], face: i < 5 ? 1 : -1 }); }); });
    },
    /** 王宫：约瑟在外面，话一道门一道门传进去，法老在最里面 */
    palace({ now, p }) {
      const v = cam(p, now), m = p.msg; S.wash(['#8a5f4a', '#c49a6a', '#e2c390']);
      lens(v, 0.8, () => { for (let n = -4; n < 16; n++) { box(n * 70, 60, 44, 100, n % 2 ? '#d2ab74' : '#c89f68'); } });
      lens(v, 1, () => {
        flat(218, '#d0ab72'); for (let n = -24; n < 60; n++) limb([[n * 40, 218], [n * 40 - 26, 330]], '#b8935e', 2); box(-1500, -30, 3600, 34, '#a87848'); for (let n = -30; n < 60; n++) box(n * 26, -10, 13, 12, n % 2 ? '#c2593c' : '#2f7fa0');
        for (const x of [-60, 20, 330, 560, 740]) pillar(x, 6, 220, 24); for (const x of [160, 420]) { box(x - 10, 40, 74, 180, '#b88a58'); box(x + 2, 58, 50, 162, '#f0dcb0', 2); person('soldier', x - 24, 232, { h1: [12, -48] }); limb([[x - 12, 232], [x - 12, 128]], '#7a4c30', 3); }
        // 法老
        box(618, 226, 120, 14, '#b8935e', 2); box(630, 214, 96, 14, '#c9a56e', 2); box(690, 118, 12, 98, '#e0a040', 3); box(658, 178, 42, 9, '#e0a040', 2); box(660, 186, 7, 28, '#c08430'); person('pharaoh', 674, 214, { face: -1, sit: 1, seat: 30, h1: m > 0.9 ? [30, -58 + Math.sin(now * 1.5) * 2] : [18, -42] });
        const x = lerp(112, 606, ramp(m, 0, 0.95)); person('egyptman', x, 244, { face: m > 0.01 ? 1 : -1, step: m > 0.01 && m < 0.94 ? now * 7 : null, nod: m > 0.94 ? 0.4 : 0.06, lean: m > 0.94 ? 0.3 : 0 });
        person('josephlord', 58, 244, { h1: p.ask > 0.02 ? [lerp(9, 27, p.ask), lerp(-42, -58, p.ask)] : undefined, nod: 0.08 });
      });
    },
    /** 迦南的老家：帐篷、羊，一个穿彩衣的少年 */
    home({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [310, 80, 18], hills: ['#a9a08a', '#8f9a72'] });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 226], [40, 222], [180, 230], [330, 218], [1900, 228], [1900, 900]], '#a3a262'); tent(70, 232, 1.15, 0.5); tent(-40, 226, 0.8, 0.3); tree(392, 230, 1.05); for (let n = 0; n < 7; n++) sheep(240 + n * 24, 238 + (n % 3) * 7, 0.95, now + n, '#f2ead9', n % 2 ? 1 : -1, n % 3 === 0 ? 1 : 0.2); person('jacob', 142, 240, { h1: [20, -46] }); person('boyjoseph', 196, 246, { step: now * 4, h1: [22, -56] }); S.staff(217, 246, 84, 1); });
    },
    /** 少年约瑟跟在骆驼后面，往左走去埃及 */
    camels({ s, now, p }) {
      const v = cam(p, now), x = 230 - s * 5; sky('noon', v, now, { sun: [120, 22, 19], hills: ['#d8b888', '#c8a470'] });
      lens(v, 1, () => { flat(220, '#dcb87e'); for (let n = 0; n < 8; n++) oval(-100 + n * 90, 262 + (n % 2) * 12, 50, 5, '#cfa86c'); camel(x - 96, 238, 1, now, { face: -1, load: 1, go: 1 }); camel(x - 10, 242, 1, now + 1, { face: -1, load: 1, go: 1 }); person('man2', x - 152, 244, { face: -1, step: now * 5 }); person('boyjoseph', x + 66, 246, { face: -1, step: now * 5 + 1, lean: 0.16, nod: 0.3, h1: [24, -46], h2: [22, -44] }); g.beginPath(); g.moveTo(x + 42, 200); g.quadraticCurveTo(x + 34, 212, x + 22, 190); g.strokeStyle = '#8a6442'; g.lineWidth = 2.4; g.stroke(); dust(250, now, 0.16); });
    },
    /** 送葬的队伍：城门在左，往右走 */
    caravan({ now, p }) {
      const v = cam(p, now), sc = now * 16; sky('dawn', v, now, { sun: [330, 104, 20], hills: ['#c08a78', '#a87464'] }); lens(v, 0.3, () => pyramids('#c99a78', '#ae7f62'));
      lens(v, 1, () => {
        poly([[-1500, 900], [-1500, 220], [430, 220], [620, 196], [800, 150], [940, 158], [1100, 214], [1900, 220], [1900, 900]], '#d8ab74'); poly([[-1500, 900], [-1500, 252], [1900, 252], [1900, 900]], '#c99a62');
        box(-420, 20, 340, 206, '#d9bd8a'); box(-94, 4, 40, 222, '#e6cc9a'); box(-14, 4, 40, 222, '#c9a870'); box(-100, -8, 132, 18, '#b8935e'); box(-54, 58, 40, 168, '#6b4a3a'); box(-426, 12, 340, 12, '#b8935e'); for (let n = 0; n < 12; n++) box(-420 + n * 28, 30, 14, 10, n % 2 ? '#c2593c' : '#2f7fa0');
        for (let n = 0; n < 12; n++) { const x = ((n * 92 - sc) % 1100 + 1100) % 1100 - 200; oval(x, 262 + (n % 3) * 9, 13, 3, 'rgba(120,76,46,.3)'); }
        // 翻过沙丘的那一头，很小
        for (let n = 0; n < 22; n++) { const x = 560 + n * 17, y = x < 620 ? 212 : x < 800 ? lerp(204, 156, (x - 620) / 180) : 158; S.soldier(x, y + 4, lerp(1.5, 0.9, n / 22), ['#f1ead8', '#c2593c', '#5f8fae', '#e8e0cc'][n % 4], '#7d5238'); }
        ['egyptelder', 'egyptman', 'egyptelder', 'egyptwoman'].forEach((w, i) => person(w, 452 + i * 28, 238 + (i % 2) * 6, { step: now * 5.4 + i * 2, nod: 0.16 }));
        bier(290, 246, now); person('josephlord', 384, 250, { step: now * 5.4 + 0.6, nod: 0.18, h1: [14, -42] }); person('benjamin', 414, 240, { step: now * 5.4 + 2, nod: 0.24 });
        [['zebulun', 192], ['dan', 168], ['woman', 144], ['naphtali', 120]].forEach(([w, x], i) => person(w, x, 240 + (i % 2) * 7, { step: now * 5.4 + i * 1.7, nod: 0.2 }));
        for (const [x, y] of [[40, 244], [-46, 248]]) { box(x - 44, y - 44, 34, 24, '#c2593c', 4); limb([[x - 44, y - 44], [x - 10, y - 44]], '#f0b451', 3); limb([[x - 14, y - 26], [x + 20, y - 34]], '#7a4c30', 4); person('soldier', x - 28, y - 18, { k: 0.86, h1: [28, -46] }); box(x - 44, y - 40, 34, 20, '#c2593c', 4); oval(x - 27, y - 13, 14, 14, '#7a4c30'); oval(x - 27, y - 13, 10, 10, '#d8ab74'); for (let n = 0; n < 3; n++) { const t = n * 1.05 + now * 3; limb([[x - 27 + Math.cos(t) * 12, y - 13 + Math.sin(t) * 12], [x - 27 - Math.cos(t) * 12, y - 13 - Math.sin(t) * 12]], '#7a4c30', 2.4); } put(x + 32, y - Math.abs(Math.sin(now * 5 + x)) * 2.4, 0.86, () => steed(0, 0, 1, now)); }
        dust(256, now, 0.16, '240,206,150');
      });
    },
    /** 亚达禾场：圆的打谷地，一片帐篷和低着头的人；坡上有人看 */
    atad({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [80, 122, 19], hills: ['#8a6480', '#6d4d6c'] });
      lens(v, 1, () => {
        flat(212, '#a8785a'); poly([[290, 214], [340, 186], [430, 172], [1900, 170], [1900, 400], [290, 240]], '#8f6450'); tent(-60, 220, 0.8, 0.8, '#e6dcc4', '#c9bc9c'); tent(40, 216, 0.6, 0.8, '#e6dcc4', '#c9bc9c'); tent(130, 214, 0.5, 0.8); 
        oval(190, 250, 190, 28, '#d8b070'); oval(190, 248, 178, 24, '#e6c486'); for (let n = 0; n < 40; n++) { const t = n * 2.4, r = Math.sqrt(RN[n]); oval(190 + Math.cos(t) * 168 * r, 249 + Math.sin(t) * 21 * r, 5, 1.4, '#c9984f', t); } poly([[36, 240], [58, 214], [82, 240]], '#e0b45a'); 
        const W = ['reuben', 'egyptelder', 'judah', 'egyptwoman', 'simeon', 'egyptman', 'zebulun', 'egyptelder']; W.forEach((w, i) => { const q = Math.sin(now * 1.7 + i) * 0.07, x = 98 + i * 27; if (i % 3 === 1) person(w, x, 242, { nod: 0.42 + q, lean: 0.12 + q, face: i < 4 ? 1 : -1, h1: [17, -78] }); else person(w, x, 240, { sit: 1, seat: 11, legs: 'cross', lean: 0.4 + q, nod: 0.4, face: i < 4 ? 1 : -1 }); });
        person('josephlord', 206, 260, { sit: 1, seat: 11, legs: 'cross', lean: 0.34 + Math.sin(now * 1.7) * 0.06, nod: 0.5, h1: [23, -48] }); person('benjamin', 262, 262, { face: -1, sit: 1, seat: 11, legs: 'cross', lean: 0.4, nod: 0.4 }); person('levi', 150, 262, { sit: 1, seat: 11, legs: 'cross', lean: 0.5, nod: 0.4 });
        // 坡上的迦南人
        [['man2', 352, 192], ['woman2', 380, 186], ['man', 408, 184], ['child', 396, 190]].forEach(([w, x, y], i) => person(w, x, y, { k: w === 'child' ? 0.5 : 0.82, face: -1, h1: i === 0 ? [30, -58] : undefined, h2: undefined })); bush(446, 184, 0.8, '#6f6a4a');
      });
    },
    /** 儿子们抬着父亲走到麦比拉的洞前 */
    field({ now, p }) { const v = cam(p, now); sky('day', v, now, { sun: [330, 20, 17], hills: ['#a9b498', '#92a07e'] }); lens(v, 1, () => { put(150, 0, 1, () => caveHill(now)); flat(236, '#b8a064'); for (let n = 0; n < 40; n++) limb([[-240 + n * 24, 262 + (n % 3) * 12], [-238 + n * 24 + Math.sin(now + n), 251 + (n % 3) * 12]], '#d8c07a', 2); tree(452, 244, 1.05); tree(-20, 240, 0.9); const x = lerp(30, 220, p.go), go = p.go > 0.01 && p.go < 0.99; person('josephlord', x + 112, 246, { step: go ? now * 5.4 : null, nod: 0.24 }); person('zebulun', x - 108, 246, { step: go ? now * 5.4 + 1 : null, nod: 0.24 }); bier(x, 250, now, undefined, go); }); },
    /** 洞里：五块石板，再加第六块 */
    tomb({ now, p }) {
      const v = cam(p, now); S.wash(['#1d1522', '#33262e', '#4a3738']);
      lens(v, 1, () => { flat(228, '#3a2a30'); for (let n = 0; n < 22; n++) poly([[-300 + n * 46, -60], [-262 + n * 46, -60], [-282 + n * 46, 20 + RN[n] * 40]], '#2a1e28'); [40, 88, 170, 218, 326, 374].forEach((x, i) => { const on = ramp(p.n, i * 0.13, i * 0.13 + 0.2), six = i === 5; glow(x, 190, 92, 0.55 * on); if (six && on < 0.02) return; const y = six ? (1 - on) * 30 : 0; box(x - 21, 142 + y, 42, 88 - y, six ? '#b8d0dc' : on > 0.4 ? '#a58c74' : '#5a4a48', 6); box(x - 16, 148 + y, 32, 76 - y, six ? '#7fa6bc' : on > 0.4 ? '#8f765f' : '#4c3e40', 4); oil(x - 2, 240, 0.72, now + i, on); }); });
    },
    /** 约瑟站在洞口，看着外面的田 */
    mouth({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [80, 120, 19], hills: ['#a08a80', '#8a7a68'] }); lens(v, 1, () => { caveHill(now); flat(236, '#a88a58'); for (let n = 0; n < 60; n++) limb([[-260 + n * 14, 262 + (n % 3) * 12], [-256 + n * 14 + Math.sin(now * 1.6 + n * 0.4) * 5, 244 + (n % 3) * 12]], '#e0bd72', 2.2); tree(40, 246, 1.1); person('josephlord', 206, 246, { face: -1, nod: -0.06, breath: Math.sin(now) * 0.8 }); for (let n = 0; n < 5; n++) { const u = (((now * 0.1 + n / 5) % 1) + 1) % 1; limb([[-60 + u * 460, 150 + n * 17], [-20 + u * 460, 147 + n * 17]], `rgba(255,236,200,${0.45 * Math.sin(u * Math.PI)})`, 1.6); } }); },
    /** 队伍离开迦南，往左走 */
    leave({ s, now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [60, 116, 20], hills: ['#8a6480', '#6d4d6c'] }); lens(v, 1, () => { put(380, 78, 0.66, () => caveHill(now)); poly([[-1500, 900], [-1500, 236], [100, 232], [300, 226], [1900, 224], [1900, 900]], '#9a7050'); poly([[-1500, 250], [420, 240], [470, 246], [-1500, 276]], '#c0926a'); const x = 330 - s * 9; person('josephlord', x - 190, 254, { k: 0.7, face: -1, step: now * 5 }); ['judah', 'benjamin', 'reuben', 'egyptelder', 'simeon', 'egyptman', 'zebulun', 'egyptelder', 'levi', 'egyptman', 'dan'].forEach((w, i) => person(w, x - 164 + i * 21, 253 - i * 0.5 + (i % 2) * 3, { k: 0.66 - i * 0.012, face: -1, step: now * 5 + i * 1.6 })); }); },
    /** 兄弟们围坐着，父亲的位子空着 */
    table({ now, p }) {
      const v = cam(p, now); shell(v, now, 1);
      lens(v, 1, () => {
        glow(200, 226, 230, 0.5); oval(204, 206, 27, 8, '#b8704a'); oval(204, 202, 25, 7, '#d08a5c'); limb([[186, 201], [222, 201]], '#e0b878', 2.4); limb([[178, 210], [170, 128]], '#8a5a34', 3); // 父亲的坐垫和靠着的手杖
        const N = (i) => 0.24 + Math.sin(now * 1.1 + i) * 0.03, seat = (w, x, y, f, o = {}) => person(w, x, y, { sit: 1, seat: 11, legs: 'cross', face: f, nod: N(x), ...o });
        seat('judah', 132, 226, 1); seat('levi', 276, 226, -1); seat('simeon', 92, 238, 1, { h1: [30, -40 + Math.sin(now * 2) * 3], nod: 0.04 }); seat('dan', 316, 238, -1); seat('naphtali', 356, 230, -1); seat('gad', 48, 230, 1); poly([[136, 246], [272, 246], [288, 262], [120, 262]], '#7a4c36'); for (const x of [158, 204, 250]) { poly([[x - 12, 246], [x + 12, 246], [x + 6, 254], [x - 6, 254]], '#b06a40'); limb([[x - 12, 246], [x + 12, 246]], '#e2b478', 2); } oil(182, 250, 1.1, now);
        seat('reuben', 26, 262, 1, { nod: 0.4 }); seat('zebulun', 392, 264, -1); const go = p.go; if (go > 0.01) person('man2', lerp(330, 452, go), 258, { step: go < 0.97 ? now * 6 : null }); else person('man2', 440, 244, { face: -1 });
      });
    },
    /** 坑边：他们坐着吃饭，坑底有人伸着手 */
    pit({ now, p }) {
      const v = cam(p, now); S.wash(['#8fb8cc', '#dcd0a8', '#e6c48a'], -140, 120);
      lens(v, 1, () => { [['simeon', 44, 1], ['levi', 102, -1], ['reuben', 306, 1], ['gad', 366, -1]].forEach(([w, x, f], i) => { person(w, x, 110, { k: 0.86, face: f, sit: 1, seat: 11, legs: 'cross', nod: 0.2, h1: [24, -34 - Math.max(0, Math.sin(now * 1.4 + i)) * 26] }); }); for (const x of [73, 336]) { poly([[x - 13, 100], [x + 13, 100], [x + 7, 109], [x - 7, 109]], '#b06a40'); oval(x, 99, 10, 4, '#e2b06a'); } poly([[-1500, 900], [-1500, 108], [132, 108], [142, 160], [136, 216], [146, 276], [254, 276], [264, 216], [258, 160], [268, 108], [1900, 108], [1900, 900]], '#6b4a38'); poly([[132, 108], [142, 160], [136, 216], [146, 276], [254, 276], [264, 216], [258, 160], [268, 108]], '#33232a'); poly([[150, 108], [230, 108], [238, 276], [168, 276]], 'rgba(255,226,160,.13)'); limb([[-1500, 109], [132, 109]], '#c9a26a', 5); limb([[268, 109], [1900, 109]], '#c9a26a', 5); for (let n = 0; n < 26; n++) { const x = n % 2 ? -60 + RN[n] * 170 : 290 + RN[n] * 170; oval(x, 126 + RN[n + 30] * 150, 8, 4, '#573a2e'); } person('boyjoseph', 198, 266, { k: 0.86, nod: -0.4, lean: -0.05, h1: [18, -112 + Math.sin(now * 2) * 4], h2: [6, -114 + Math.cos(now * 2) * 4] }); });
    },
    hall, hallBow: hall, hallDown: hall,
    /** 十七年前：约瑟抱着便雅悯，哥哥们围过来 */
    embrace({ now, p }) {
      const v = cam(p, now); S.wash(['#a87a4a', '#d9ab6a', '#f0d29a']); lens(v, 0.8, () => { for (let n = -4; n < 10; n++) box(n * 80, 40, 46, 130, '#e6bf80', 3); });
      lens(v, 1, () => { for (const x of [-70, 30, 372, 470]) pillar(x, 6, 220); flat(216, '#d9b274'); glow(204, 180, 170, 0.5, '255,236,190'); const q = Math.sin(now * 2.2) * 0.025; person('judah', 122, 236, { nod: 0.24 }); person('reuben', 96, 242, { nod: 0.3 }); person('simeon', 284, 236, { face: -1, nod: 0.28 }); person('levi', 312, 242, { face: -1, nod: 0.3, h1: [16, -74] }); person('zebulun', 258, 232, { face: -1, nod: 0.24, h1: [30, -62] }); person('benjamin', 220, 243, { face: -1, lean: 0.24 + q, nod: 0.3, h1: [30, -70] }); person('josephlord', 192, 244, { lean: 0.22 + q, nod: 0.4, h1: [33, -74], h2: [31, -60] }); });
    },
    /** 田里的麦捆围着一捆下拜 */
    dream({ now, p }) {
      const v = cam(p, now), b = p.bow; sky('dawn', v, now, { sun: [200, 96, 26], hills: ['#b08a80', '#a08468'] });
      const sheaf = (x, y, k, r, c = '#e0b04c') => put(x, y, k, () => { poly([[-11, 0], [-5, -30], [-22, -66], [22, -66], [5, -30], [11, 0]], c); for (let n = -4; n <= 4; n++) { limb([[n * 1.2, -30], [n * 5, -68]], n % 2 ? '#c9942f' : '#f0cc74', 2.2); oval(n * 5, -71, 2.8, 6, '#f4d888', n * 0.08); limb([[n * 1.2, -30], [n * 2.4, -1]], n % 2 ? '#c9942f' : '#f0cc74', 2); } limb([[-6, -31], [6, -31]], '#a8543c', 5); }, r);
      lens(v, 1, () => { flat(214, '#c99f52'); for (let n = 0; n < 60; n++) limb([[-300 + n * 17, 226 + RN[n] * 60], [-298 + n * 17, 218 + RN[n] * 60]], '#e6c274', 2); glow(200, 180, 130, 0.45, '255,232,170'); for (let i = 0; i < 11; i++) { const back = i < 5, x = back ? 90 + i * 55 : 48 + (i - 5) * 61, d = x < 200 ? 1 : -1; if (back && i === 2) continue; if (back) sheaf(x, 228, 0.74, d * b * 0.95 + Math.sin(now + i) * 0.03); } sheaf(200, 246, 1.35, Math.sin(now * 0.8) * 0.015, '#f0c45c'); for (let i = 0; i < 6; i++) { const x = [36, 84, 128, 272, 316, 364][i]; sheaf(x, 262, 0.9, (x < 200 ? 1 : -1) * b * 1 + Math.sin(now + i) * 0.03); } });
    },
    /** 粮仓一座一座打开，人排着队来装粮 */
    barns({ s, now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [320, 22, 18], hills: ['#d8b888', '#c8a470'] });
      lens(v, 1, () => { flat(218, '#d6b076'); for (let n = 0; n < 40; n++) { const x = -260 + n * 26, y = 234 + RN[n + 60] * 60; limb([[x, y], [x + 10, y + 4], [x + 17, y - 1]], '#b48a52', 1.6); } for (let i = 0; i < 5; i++) { const x = 20 + i * 110, o = ramp(s, 0.6 + i * 1.2, 1.6 + i * 1.2); g.beginPath(); g.moveTo(x - 42, 228); g.lineTo(x - 42, 158); g.quadraticCurveTo(x - 38, 96, x, 92); g.quadraticCurveTo(x + 38, 96, x + 42, 158); g.lineTo(x + 42, 228); g.closePath(); g.fillStyle = '#ead6a8'; g.fill(); poly([[x + 12, 96], [x + 34, 118], [x + 42, 158], [x + 42, 228], [x + 18, 228]], '#cfb47e'); box(x - 15, 178, 30, 50, '#5a3a2a', 2); if (o > 0.02) { box(x - 14, 180 + 47 * (1 - o), 28, 48 * o, '#e6b84e'); poly([[x - 15 - 18 * o, 236], [x - 10 * o, 236 - 26 * o], [x + 15 + 14 * o, 236]], '#f0c860'); for (let n = 0; n < 5; n++) oval(x - 14 + n * 8, 233, 2.4, 1.6, '#c9942f'); } } ['woman', 'man', 'child', 'egyptwoman', 'elder', 'servant', 'woman2', 'man2', 'kid2'].forEach((w, i) => { const kid = w === 'child' || w === 'kid2'; person(w, 30 + i * 54 + s * 3, 252 + (i % 2) * 8, { k: kid ? 0.58 : 0.92, step: now * 4 + i * 2, h1: [22, -50] }); if (!kid && i % 2 === 0) { const x = 30 + i * 54 + s * 3 + 22; oval(x, 252 - 48 + 0, 10, 12, '#c9a26a'); limb([[x - 4, 193], [x + 4, 193]], '#7a5a3a', 2.4); } }); });
    },
    /** 尼罗河涨了又退；岸上的约瑟白了头 */
    river({ s, now, p }) {
      const v = cam(p, now), w = 0.5 + 0.5 * Math.sin(s * 1.9 - 1.4); sky('day', v, now, { sun: [300, 40, 17], hills: null }); lens(v, 0.3, () => pyramids('#d9bf8c', '#c0a26c'));
      lens(v, 1, () => { flat(200, '#c9ad68'); const y = lerp(222, 206, w); poly([[-1500, y], [1900, y], [1900, 262], [-1500, 262]], '#3f86a8'); for (let n = 0; n < 40; n++) { const x = -300 + n * 25 + Math.sin(now + n) * 6, q = y + 6 + RN[n] * 40; limb([[x, q], [x + 15, q]], '#9cd0dc', 1.8); } S.ship(lerp(420, 290, s / 8), lerp(236, 226, w), 0.42, { now }); for (let n = 0; n < 24; n++) { const x = -160 + n * 27; if (n % 3 === 0) { limb([[x, 214], [x + Math.sin(now + n) * 2, 176]], '#6f8f4a', 2.6); oval(x + Math.sin(now + n) * 2, 172, 6, 4, '#8fab58'); } } poly([[-1500, 900], [-1500, 250], [120, 246], [260, 252], [420, 262], [1900, 262], [1900, 900]], '#dcbd7c'); palm(60, 254, 1.2, now); person(s < 2.6 ? 'josephlord' : 'josephold', 176, 262, { nod: s < 2.6 ? 0 : 0.12, lean: s < 2.6 ? 0 : 0.1, h1: s < 2.6 ? undefined : [24, -50] }); if (s >= 2.6) S.staff(200, 262, 62); });
    },
    /** 院子里：老约瑟坐着，膝上放一个刚生下来的孩子 */
    knees({ now, p }) {
      const v = cam(p, now), b = p.baby; sky('day', v, now, { sun: null, hills: null }); lens(v, 0.8, () => { box(-1500, 110, 3600, 120, '#e2caa0'); box(-1500, 102, 3600, 12, '#c9a870'); palm(40, 214, 1.1, now); palm(390, 214, 1.2, now); });
      lens(v, 1, () => { flat(216, '#d6b57c'); oval(200, 252, 190, 24, '#c2a064'); box(146, 208, 44, 9, '#7a4c30', 2); box(140, 146, 9, 64, '#7a4c30', 3); box(148, 216, 6, 30, '#7a4c30'); box(181, 216, 6, 30, '#7a4c30'); person('machirwife', 262, 240, { face: -1, k: 0.95, h1: b > 0.5 ? undefined : [24, -52] }); person('machir', lerp(236, 232, b), 246, { face: -1, lean: lerp(0.05, 0.3, b), h1: [lerp(24, 28, b), lerp(-52, -46, b)], h2: [lerp(22, 24, b), lerp(-48, -40, b)] });
        person('josephold', 162, 246, { sit: 1, seat: 30, lean: 0.12, nod: 0.3 * b + 0.05, h1: [lerp(19, 31, b), lerp(-42, -43, b)], h2: [16, -40] });
        const bx = lerp(209, 188, b), by = lerp(196, 201, b); put(bx, by, 1, () => { poly([[-15, -3], [-8, -9], [10, -6], [15, 1], [8, 7], [-9, 6]], '#f7f0dc'); limb([[-3, -8], [1, 6]], '#c2593c', 2); limb([[5, -7], [9, 5]], '#2f7fa0', 2); oval(-14, -5, 6, 6.2, '#b57c55'); poly([[-19, -7], [-14, -12], [-8, -8], [-13, -8]], '#2a1a18'); if (b > 0.9) { const r = Math.sin(now * 2.4) * 1.4; limb([[-9, -6], [-10, -13], [-13, -19 + r]], '#b57c55', 3.4); oval(-13, -20 + r, 2.4, 2.4, '#b57c55'); } }, -0.12);
        person('child', 96, 250, { k: 0.62, h1: [18, -56 + Math.sin(now * 3) * 4] }); person('kid2', 306, 254, { k: 0.7, face: -1 }); person('kid3', 66, 258, { k: 0.5, step: now * 5 }); person('egyptwoman', 110, 240, { k: 0.95, nod: 0.12 }); });
    },
    /** 傍晚，老人一个人站在高处，往东看 */
    east({ now, p }) { const v = cam(p, now); sky('dusk', v, now, { sun: [40, 126, 18], hills: ['#8a6480', '#6d4d6c'] }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 240], [60, 232], [150, 212], [230, 212], [300, 236], [430, 252], [1900, 252], [1900, 900]], '#7a5548'); poly([[286, 234], [330, 238], [470, 246], [900, 238], [900, 244], [470, 256], [320, 250]], '#c0926a'); for (const [x, y, k] of [[-40, 240, 0.6], [6, 238, 0.5], [-90, 242, 0.7]]) hut2(x, y, k); person('josephold', 196, 214, { lean: 0.1, nod: -0.02, h1: [24, -48] }); S.staff(220, 214, 62); for (let n = 0; n < 5; n++) { const x = 250 + ((now * 9 + n * 17) % 200), y = 84 + n * 7 + Math.sin(now + n) * 2, f = Math.sin(now * 5 + n) * 3; limb([[x - 6, y - f], [x, y], [x + 6, y - f]], '#4a3550', 1.8); } }); },
    /** 老约瑟的床边，族里的人围着；窗外有星 */
    bed({ now, p }) {
      const v = cam(p, now); egyptRoom(v, now);
      lens(v, 1, () => {
        glow(-6, 180, 230, 0.4); glow(150, 180, 200, 0.22); box(-22, 206, 26, 5, '#8a5a34', 1); limb([[-18, 210], [-20, 238]], '#6b4530', 4); limb([[0, 210], [2, 238]], '#6b4530', 4); oil(-10, 206, 1.1, now); box(8, 150, 10, 88, '#c08a4e', 3); box(10, 200, 136, 11, '#c08a4e', 3); for (const x of [14, 132]) box(x, 208, 9, 30, '#8a5a34', 2); box(14, 190, 130, 12, '#e9dfc4', 5); oval(30, 186, 18, 9, '#f7f0dc', -0.12);
        const W = ['machir', 'young1', 'egyptwoman', 'young2', 'woman', 'elder', 'kid3', 'man2', 'woman2']; W.forEach((w, i) => person(w, 206 + i * 30, i % 2 ? 234 : 241, { k: w === 'kid3' ? 0.6 : 1, face: -1, nod: 0.18 + Math.sin(now + i) * 0.03, h1: p.swear > 0.02 && i < 1 ? [lerp(9, 38, p.swear), lerp(-42, -56, p.swear)] : undefined }));
        person('josephold', 74, 206, { sit: 1, seat: 13, lean: -0.42 + 0.14 * p.swear, nod: 0.42 - 0.2 * p.look, h1: p.swear > 0.02 ? [lerp(18, 41, p.swear), lerp(-30, -34, p.swear)] : [lerp(16, 34, p.point), lerp(-26, -52, p.point) + Math.sin(now * 1.6) * 1.5 * p.point], breath: Math.sin(now * 1.6) * 0.8 });
        poly([[66, 184], [98, 180], [134, 188], [144, 200], [144, 208], [60, 208], [60, 191]], '#2f7fa0'); limb([[68, 187], [98, 183], [133, 191]], '#f0b451', 2.4);
        if (p.swear > 0.02) { person('machirwife', lerp(224, 162, p.swear), 250, { face: -1, k: 0.98, lean: 0.3 * p.swear, nod: 0.2, h1: [lerp(9, 40, p.swear), lerp(-42, -70, p.swear)] }); person('elder', lerp(250, 134, p.swear), 258, { face: -1, sit: p.swear, seat: 14, legs: p.swear > 0.5 ? 'cross' : 'front', h1: [lerp(9, 34, p.swear), lerp(-42, -72, p.swear)] }); } else { person('elder', 250, 254, { face: -1, nod: 0.2 }); }
        
      });
      g.fillStyle = 'rgba(12,8,32,.12)'; g.fillRect(-1600, -900, 3600, 2200);
    },
    /** 从前：父亲拉着约瑟的手，叫他起誓 */
    oath({ now, p }) { const v = cam(p, now); shell(v, now, 0); lens(v, 1, () => { glow(150, 190, 230, 0.4); bedBack(); person('jacobold', 104, 240, { sit: 1, seat: 44, lean: 0.22, nod: 0.12, h1: [40, -62] }); person('josephlord', 178, 246, { face: -1, sit: 1, seat: 16, legs: 'cross', lean: 0.2, nod: -0.05, h1: [36, -58], h2: [30, -52] }); box(200, 204, 40, 6, '#8a5c40', 2); limb([[207, 210], [204, 240]], '#6b4530', 5); limb([[233, 210], [237, 240]], '#6b4530', 5); oil(220, 204, 1, now); }); },
    /** 很多年以后，一大群人天亮前往右走，中间抬着那口棺材 */
    exodus({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [350, 128, 20], hills: ['#8a6a86', '#6f5470'] });
      lens(v, 1, () => { flat(220, '#a87a5c'); for (let n = 0; n < 60; n++) { const x = -260 + n * 17; S.soldier(x + Math.sin(now * 3 + n) * 0.8, 224 + (n % 3) * 3, 1.5, ['#5a4a6a', '#6f4a50', '#4a5a6a', '#7a5f4a'][n % 4], '#4a3038'); } const st = (n) => now * 5.2 + n * 1.4, up = Math.abs(Math.sin(now * 5.2)) * 1.2; person('man', 158, 242, { step: st(0), h1: [8, -84], h2: [6, -84] }); person('man2', 292, 242, { step: st(1), h1: [-8, -84], h2: [-10, -84] }); limb([[130, 156 - up], [322, 156 - up]], '#5a3826', 5); chest(226, 164 - up, 0.98); limb([[126, 166 - up], [326, 166 - up]], '#6b4530', 5); person('servant', 140, 256, { step: st(2), h1: [10, -86], h2: [8, -86] }); person('man', 310, 256, { step: st(3), h1: [-6, -86], h2: [-8, -86] }); [['elder', 372], ['woman', 402], ['child', 426], ['woman2', 88], ['kid2', 64], ['elder', 36]].forEach(([w, x], i) => person(w, x, 248 + (i % 2) * 7, { k: w === 'child' || w === 'kid2' ? 0.6 : 0.96, step: st(i) })); donkey(470, 252, 1, now, { load: 1, go: 1 }); sheep(18, 262, 1, now); sheep(-10, 256, 1, now); dust(258, now, 0.14); });
    },
    coffin, coffinEnd: coffin,
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
