// 《撒母耳记上》第 2 章，「讲成故事」的写法：哈拿开口唱了；撒母耳留在帐幕里，一年一件外袍；以利的两个儿子抢祭肉，一个没留名字的人来说这一家的结局。
// 示罗的会幕在 shiloh-stage.js，人物长相在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';
import { SHILOH, SHILOH_FOLK, shilohStage } from './shiloh-stage.js';

const V = { cx: 200, cy: 155, z: 1.1 }, POT = { cx: 200, cy: 165, z: 1.2, come: 0, stab: 0, raw: 0, pull: 0, lose: 0, sam: 0 };
const TALK = { cx: 220, cy: 155, z: 1.2, stern: 0, plead: 0, go: 0, slump: 0 }, SEER = { cx: 220, cy: 155, z: 1.2, come: 1, point: 0, grip: 0, bow: 0, go: 0 };
const START = {
  song: { cx: 220, cy: 150, z: 1.2, sing: 0.3, turn: 0, stop: 0 }, songOn: { cx: 220, cy: 150, z: 1.4, sing: 1, turn: 1, stop: 0 }, songLow: { cx: 212, cy: 150, z: 2, sing: 0.5, turn: 1, stop: 1 },
  bows: V, bread: V, seven: V, sheol: V, rise: { ...V, up: 0 }, riseUp: { ...V, up: 0 }, king: { ...V, still: 0 },
  home: { cx: 200, cy: 150, z: 1.1 }, back: { cx: 200, cy: 150, z: 1.1 }, oil: { cx: 200, cy: 165, z: 1.2 },
  pots: POT, potsRaw: { ...POT, raw: 1, come: 1 },
  ephod: { cx: 200, cy: 170, z: 1.3 }, sew: { cx: 200, cy: 175, z: 1.3, hand: 0 }, gift: { cx: 200, cy: 170, z: 1.3 }, robes: { cx: 200, cy: 160, z: 1 }, bless: { cx: 220, cy: 155, z: 1.2 }, kids: { cx: 200, cy: 160, z: 1.1 }, water: { cx: 200, cy: 165, z: 1.2 },
  rumor: { cx: 260, cy: 160, z: 1.3 }, women: { cx: 220, cy: 150, z: 1 }, rebuke: TALK, rebukeEnd: { ...TALK, go: 1, slump: 1 }, grown: { cx: 200, cy: 160, z: 1.1 },
  seer: { ...SEER, come: 0 }, seerTalk: { ...SEER, point: 1 }, seerEnd: { ...SEER, bow: 1 }, egypt: V, empty: V, two: V, chosen: V, beg: V, alone: { cx: 260, cy: 165, z: 1.5 }, lamps: { cx: 200, cy: 160, z: 1.1 },
};
export const BEATS = chain(START, [
  ['哈拿的手刚刚空了', 'song', 6, { sing: 0.7, cx: 214, cy: 162, z: 1.6 }],
  ['我的心因耶和华欢喜', 'song', 6, { sing: 1, cx: 206, cy: 150, z: 2.3 }],
  ['院子里的人都转过头来', 'song', 6, { turn: 1, cx: 190, cy: 140, z: 0.85 }],
  ['勇士的弓都折断了', 'bows', 8, { cx: 214, cy: 168, z: 1.35 }],
  ['从前吃得饱饱的人', 'bread', 8, { z: 1, cy: 160 }],
  ['不能生育的女人，生了七个', 'seven', 8, { z: 1, cy: 162 }],
  ['唱到这一句，她停了停', 'songLow', 6, { sing: 0.12, cx: 208, cy: 164, z: 2.4 }],
  ['把荣耀的座位分给他们', 'riseUp', 7, { up: 1, cx: 214, cy: 158, z: 1.1 }],
  ['最后一句，她说到一个王', 'king', 7, { z: 1.45, cy: 168 }],
  ['可是那时候，以色列还没有王', 'king', 6, { still: 1, z: 0.8, cy: 145 }],
  ['唱完了，该回家了', 'home', 6, { z: 0.95, cy: 146 }],
  ['哈拿走到路口，回过头', 'back', 8, { z: 1.35, cx: 224, cy: 158 }],
  ['他学着往灯里添油', 'oil', 7, { cx: 210, cy: 172, z: 1.6 }],
  ['以利自己有两个儿子', 'pots', 6, { cx: 330, cy: 164, z: 1.6 }],
  ['有人来献祭，锅里正煮着肉', 'pots', 7, { come: 1, cx: 170, cy: 164, z: 1.35 }],
  ['他往锅里一插', 'pots', 6, { stab: 1, cx: 176, cy: 188, z: 2.3 }],
  ['到示罗来的人，个个都碰上过', 'pots', 6, { cx: 200, cy: 146, z: 0.85 }],
  ['后来，他们连肉煮熟也不等了', 'potsRaw', 6, { cx: 164, cy: 164, z: 1.7 }],
  ['献祭的人吓了一跳', 'potsRaw', 6, { cx: 96, cy: 172, z: 2.4 }],
  ['不行，现在就给，不然我就硬抢', 'potsRaw', 5, { pull: 1, cx: 146, cy: 174, z: 2.2 }],
  ['那人松开了手', 'potsRaw', 5, { pull: 1, lose: 1, cx: 170, cy: 158, z: 1.2 }],
  ['撒母耳抱着一捆柴，站在旁边', 'potsRaw', 6, { sam: 1, cx: 280, cy: 188, z: 2.2 }],
  ['撒母耳还是个孩子，身上却', 'ephod', 7, { cx: 212, cy: 186, z: 2 }],
  ['在拉玛，哈拿坐在灯下', 'sew', 7, { cx: 190, cy: 180, z: 1.6 }],
  ['她用手比了比', 'sew', 7, { hand: 1, cx: 212, cy: 186, z: 2.2 }],
  ['她把袍子带上山，给他穿上', 'gift', 7, { cx: 190, cy: 182, z: 1.9 }],
  ['一年一件。袍子一件比一件大', 'robes', 8, { z: 1.02, cy: 166 }],
  ['以利给他们夫妻祝福', 'bless', 6, { cx: 236, cy: 156, z: 1.45 }],
  ['耶和华眷顾了哈拿', 'kids', 7, { z: 1.2, cy: 172 }],
  ['家里热闹起来了。那个大儿子', 'water', 7, { cx: 196, cy: 176, z: 1.5 }],
  ['以利已经很老了', 'rumor', 6, { cx: 292, cy: 166, z: 1.9 }],
  ['抢祭肉，是一件。还有一件', 'women', 6, { z: 0.9, cx: 214 }],
  ['他把两个儿子叫到面前', 'rebuke', 6, { cx: 236, cy: 156, z: 1.25 }],
  ['老人的声音在发抖', 'rebuke', 6, { plead: 1, cx: 296, cy: 168, z: 2.3 }],
  ['人若得罪人，上帝可以为他断案', 'rebuke', 6, { cx: 190, cy: 158, z: 1.8 }],
  ['两个儿子听完，转身走了', 'rebuke', 7, { plead: 0.4, go: 1, cx: 190, cy: 148, z: 1 }],
  ['以利看着他们的背影', 'rebukeEnd', 6, { cx: 304, cy: 172, z: 2.1 }],
  ['就在同一个院子里', 'grown', 7, { cx: 190, cy: 168, z: 1.45 }],
  ['一个上帝的人来见以利', 'seer', 7, { come: 1, cx: 220, cy: 150, z: 1.05 }],
  ['以利的祖先还在埃及', 'egypt', 8, { z: 1.2, cy: 160 }],
  ['你们为什么用脚践踏', 'seerTalk', 6, { cx: 236, cy: 158, z: 1.7 }],
  ['以利的手抓紧了椅子', 'seerTalk', 6, { grip: 1, cx: 306, cy: 194, z: 3 }],
  ['使你家里不再有老人', 'empty', 7, { cx: 212, cy: 176, z: 1.7 }],
  ['他给了一个记号', 'two', 8, { cx: 200, cy: 170, z: 1.6 }],
  ['我要为自己立一个忠心的祭司', 'chosen', 7, { z: 1.3, cy: 160 }],
  ['以利家剩下的人要来', 'beg', 7, { cx: 222, cy: 172, z: 1.35 }],
  ['那个人说完就走了', 'alone', 8, { cx: 262, cy: 160, z: 1.2 }],
  ['帐幕里亮起了灯', 'lamps', 7, { cx: 196, cy: 174, z: 1.75 }],
  ['今天谁来过，说了什么', 'lamps', 7, { cx: 226, cy: 154, z: 1 }],
]);

const F = SHILOH_FOLK, MORE = {
  ...F, girl1: { ...F.peninnah, cloth: '#d98a5a', top: '#d98a5a', shade: '#b36c40', sash: '#8a3f4a', wrap: undefined }, boya: { ...F.elkanah, wrap: undefined, beard: undefined, cloth: '#8a9a5a', top: '#8a9a5a', shade: '#6c7a42' }, boyb: { ...F.elkanah, wrap: undefined, beard: undefined, cloth: '#5f8a94', top: '#5f8a94', shade: '#476c75' },
  samrobe: { ...F.elkanah, wrap: undefined, beard: undefined, skin: '#b57c55', hair: '#2a1a18', cloth: '#86a7c6', top: '#86a7c6', shade: '#64849f', sash: '#f1ead8' },
  faithful: { ...F.elkanah, cloth: '#f1ead8', top: '#f1ead8', shade: '#cfc6ae', sash: '#6f8fb0', wrap: undefined, turban: '#f7f2e6', edge: '#f4cf7d' },
  ancestor: { ...F.elkanah, cloth: '#f1ead8', top: '#f1ead8', shade: '#cfc6ae', sash: '#3f6f8f', wrap: undefined, turban: '#7fa0b8', edge: '#e8cf9a', beard: '#5a4636', hair: '#5a4636' },
  seer: { ...F.elkanah, cloth: '#7a6a5c', top: '#7a6a5c', shade: '#5d5046', sash: '#c9b48a', wrap: '#b8a88e', band: '#5d5046', beard: '#6a5a4c', hair: '#6a5a4c' },
  rich: { ...F.elkanah, cloth: '#7f4a7a', top: '#7f4a7a', shade: '#60365c', sash: '#f0c46a', wrap: undefined, turban: '#c98a3c', edge: '#f4cf7d' }, poor: { ...F.elkanah, cloth: '#a09080', top: '#a09080', shade: '#7f7164', sash: '#6a5a4c', wrap: undefined },
};
MORE.samshort = { ...MORE.samrobe, gown: 0 };

const sets = (K) => {
  const S = bibleStage(K, MORE), H = shilohStage(S), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, bush, jar, donkey, blaze, oil, dust, ridge, wash } = S;
  const Y = SHILOH.floor, cross = { sit: 1, seat: 11, legs: 'cross' };
  const eli = (o = {}) => person('eli', SHILOH.seat, Y - 1, { face: -1, sit: 1, seat: SHILOH.sitH, ...o });
  const sack = (x, y, k = 1) => put(x, y, k, () => { poly([[-15, 0], [-17, -24], [-8, -33], [8, -33], [17, -24], [15, 0]], '#e0cda2'); limb([[-9, -32], [9, -32]], '#8a6a44', 3); });
  const loaf = (x, y, k = 1) => { oval(x, y, 11 * k, 5 * k, '#c98f4a'); oval(x, y - 1.4 * k, 9 * k, 3.4 * k, '#e2b06a'); };
  /** 三个齿的叉子：手在 (x, y)，朝 a 方向（弧度）伸出去 */
  const fork = (x, y, a, meat = 0) => put(x, y, 1, () => { limb([[-24, 0], [44, 0]], '#8a5a34', 3.4); limb([[44, -8], [44, 8]], '#7d8694', 3); for (const u of [-8, 0, 8]) limb([[44, u], [60, u]], '#9aa3b0', 2.6); if (meat) { oval(57, 0, 9, 14, '#a8503a'); oval(55, -4, 5, 6, '#bb5d42'); } }, a);
  const slab = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 20, 5, '#8a5a3a'); poly([[-15, -2], [-12, -15], [6, -18], [15, -10], [13, -2]], '#c4574a'); poly([[-12, -15], [6, -18], [15, -10], [9, -13], [-6, -11]], '#f0dcc0'); });
  const room = (v, now, night) => { wash(night ? ['#2b2444', '#5a4256'] : ['#7d5648', '#b98560']); lens(v, 0.8, () => { box(262, 62, 56, 60, night ? '#27305e' : '#fae0a8', 4); if (night) { oval(296, 80, 6, 6, '#f1ecd8'); } limb([[290, 62], [290, 122]], '#6a4636', 3); limb([[258, 122], [322, 122]], '#6a4636', 5); for (const x of [28, 62]) { limb([[x - 15, 104], [x + 15, 104]], '#5d3d30', 3); jar(x, 103, 0.62); } for (let n = 0; n < 24; n++) box(-300 + RN[n] * 1000, 20 + RN[n + 30] * 170, 26, 3, 'rgba(50,28,36,.16)', 1); }); };
  /** 哈拿举着双手唱，a 举多高 */
  const singer = (x, now, a, o = {}) => person('hannah', x, 243, { nod: -0.32 * a, h1: [lerp(14, 28, a), lerp(-48, -80, a) + Math.sin(now * 1.4) * 2], h2: [lerp(10, 20, a), lerp(-44, -87, a) + Math.sin(now * 1.4 + 1) * 2], ...o });

  return {
    /** 会幕前，哈拿开口唱 */
    song({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'noon', sun: [70, 44, 17], fire: 22, lit: 0.45 });
      lens(v, 1, () => { S.above(200, 214, 0.5 * p.sing, now); eli({ nod: 0.1 }); person('samuelboy', 276, 244, { k: 0.42, face: -1, nod: -0.2 }); const f = p.turn > 0.5 ? 1 : -1;
        person('elkanah', 134, 243, { nod: 0.1 }); person('peninnah', 88, 245, { face: 1, nod: lerp(0, 0.3, p.turn) }); person('boya', 62, 246, { k: 0.76, face: f }); person('man2', -6, 243, { face: f, k: 0.97 }); person('woman2', -44, 244, { face: f, k: 0.95 }); person('man', 430, 244, { face: p.turn > 0.5 ? -1 : 1, k: 0.96 }); person('woman', 470, 245, { face: p.turn > 0.5 ? -1 : 1, k: 0.94 });
        if (p.stop > 0.5) person('hannah', 200, 243, { nod: 0.34, h1: [15, -58], h2: [12, -54] }); else singer(200, now, p.sing); });
    },
    get songOn() { return this.song; }, get songLow() { return this.song; },
    /** 折断的弓；跌倒的人站起来，束上腰带 */
    bows({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 1, 4.6); sky('dusk', v, now, { sun: [310, 132, 18], hills: ['#7f5a80', '#6b4a70'] });
      lens(v, 1, () => { flat(222, '#8a5f56'); const half = (x, y, r, k = 1) => put(x, y, k, () => { limb([[0, 0], [12, -9], [30, -11], [46, -4]], '#4a2320', 7); limb([[0, 0], [12, -9], [30, -11], [46, -4]], '#d99a4a', 3.8); poly([[-6, 2], [-3, -5], [2, -3], [5, 3]], '#f0c078'); limb([[46, -4], [58, 8]], '#fbf5e6', 1.2); }, r); half(236, 252, -0.1, 1.3); half(352, 268, 2.5, 1.3); half(70, 262, 0.2, 1.1); half(-10, 246, 2.4, 1.1); half(392, 240, 0.4); limb([[282, 260], [306, 250]], '#d8b777', 2.4); limb([[90, 244], [122, 250]], '#d8b777', 2.4); put(384, 256, 1, () => { oval(0, -8, 22, 10, '#8c6a30'); oval(0, -9, 15, 6, '#b08a44'); });
        person('poor', 166, 250, { sit: 1 - u, seat: 13, lean: lerp(0.6, 0, u), nod: lerp(0.3, -0.08, u), h1: [lerp(34, 13, u), lerp(-8, -48, u)], h2: [lerp(26, 10, u), lerp(-6, -47, u)] }); if (u > 0.9) limb([[156, 203], [178, 203]], '#f0c46a', 6); dust(258, now, 0.12, '240,190,150'); });
    },
    /** 从前吃饱的人扛麻袋换一个饼；从前饿着的孩子在吃 */
    bread({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [330, 40, 17], hills: ['#c9ab86', '#b8946c'] }); lens(v, 0.8, () => { for (const [x, k] of [[330, 0.9], [400, 1], [-90, 0.8]]) house(x, 216, k); });
      lens(v, 1, () => { flat(222, '#cfa86f'); const x = -10 + ((now * 17) % 150); person('rich', x, 244, { step: now * 5, lean: 0.42, nod: 0.1, h1: [20, -70] }); sack(x + 8, 172, 0.9); person('rich', 176, 246, { face: 1, lean: 0.22, nod: 0.2, h1: [32, -54 + Math.sin(now * 2) * 2], h2: [26, -48] }); loaf(222, 196, 0.8); person('man', 242, 244, { face: -1, h1: [22, -48] }); sack(150, 250, 0.9);
        poly([[286, 236], [420, 236], [440, 262], [276, 262]], '#8fa07a'); const eat = (n) => Math.max(0, Math.sin(now * 1.6 + n)); for (const [w, a, k, f, n] of [['poor', 304, 0.98, 1, 0], ['boyb', 344, 0.6, 1, 1], ['girl1', 398, 0.66, -1, 2]]) { const e = eat(n); person(w, a, 248, { ...cross, k, face: f, h1: [lerp(26, 17, e), lerp(-32, -62, e)] }); loaf(a + f * k * lerp(28, 20, e), 248 + k * lerp(-34, -64, e), 0.55); } loaf(362, 252); loaf(378, 254); loaf(370, 247); });
    },
    /** 七个孩子一个接一个跑到她身边；另一边，母亲一个人坐着 */
    seven({ s, now, p }) {
      const v = cam(p, now); wash(['#3b3566', '#8a6a92', '#e9b88c']); lens(v, 0.12, () => S.stars(0.4, now)); lens(v, 0.4, () => ridge(208, 22, '#6d5480', 0.012, 3));
      lens(v, 1, () => { flat(230, '#5b4668'); glow(150, 200, 170, 0.45, '255,226,170'); const ks = [['boya', 46, 0.8], ['girl1', 78, 0.7], ['boyb', 108, 0.62], ['boya', 186, 0.52], ['girl1', 210, 0.46], ['boyb', 234, 0.42], ['boya', 256, 0.36]]; person('woman2', 146, 246, { nod: 0.16, h1: [24, -46], h2: [-22, -46] }); ks.forEach(([w, x, k], i) => { const u = ramp(s, 0.4 + i * 0.6, 1.5 + i * 0.6), f = x < 146 ? 1 : -1, y = 248 + (i % 2) * 5; person(w, x - f * (1 - u) * 260, y, { k, face: f, step: u < 0.98 ? now * 8 + i : null, h1: [22, -78] }); });
        person('peninnah', 352, 248, { face: 1, sit: 1, seat: 15, lean: 0.34, nod: 0.36, h1: [22, -24] }); });
    },
    /** 往下的台阶和往上的台阶：下去的人，上来的人 */
    sheol({ s, now, p }) {
      const v = cam(p, now), u = cl(s / 7.4); wash(['#f0c890', '#b98a86', '#3b2f58'], -100, 230);
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 128], [92, 128], [92, 146], [116, 146], [116, 164], [140, 164], [140, 182], [164, 182], [164, 200], [188, 200], [188, 218], [226, 218], [226, 200], [250, 200], [250, 182], [274, 182], [274, 164], [298, 164], [298, 146], [322, 146], [322, 128], [1900, 128], [1900, 900]], '#4a3a5e'); poly([[-1500, 900], [-1500, 240], [1900, 240], [1900, 900]], '#2a2040'); glow(207, 214, 70, 0.6, '20,14,40'); glow(340, 70, 190, 0.7, '255,240,200');
        const st = (x) => (x < 92 || x > 322 ? 128 : 128 + 18 * (x < 207 ? Math.min(5, Math.floor((x - 92) / 24) + 1) : Math.min(5, Math.floor((322 - x) / 24) + 1))); const a = lerp(66, 176, u), b = lerp(236, 350, u); person('elder', a, st(a) + 1, { k: 0.86, step: now * 4, nod: 0.3 }); person('poor', b, st(b) + 1, { k: 0.86, step: now * 4 + 1, nod: -0.18, h1: [26, -66] }); });
    },
    /** 尘土里的穷人被扶起来，坐到显贵中间 */
    rise({ s, now, p }) {
      const v = cam(p, now), up = p.up > 0.02 || p.up === 1; if (!up) { sky('dusk', v, now, { sun: null, hills: ['#7f5a80', '#6b4a70'] }); lens(v, 1, () => { flat(222, '#8a6a5c'); S.above(168, 226, 0.8, now); const u = ramp(s, 1, 4); oval(150, 252, 60, 9, '#a88a74'); oval(122, 246, 30, 9, '#9a7c68'); person('poor', 150, 250, { sit: 1 - u * 0.75, seat: 9, lean: lerp(0.7, 0.2, u), nod: lerp(0.4, -0.2, u), h1: [lerp(30, 26, u), lerp(-6, -66, u)] }); dust(256, now, 0.16, '225,190,160'); }); return; }
      wash(['#4a2f58', '#8a5068', '#d99a6c']); lens(v, 0.7, () => { for (let n = -8; n < 14; n++) { box(n * 92, 20, 24, 210, '#a8748a'); box(n * 92 - 7, 14, 38, 12, '#e0b060', 2); } });
      lens(v, 1, () => { box(-1600, 226, 3600, 900, '#6d4058'); box(60, 214, 330, 14, '#a8604f', 2); box(60, 214, 330, 3, '#f0c46a'); const seat = (x) => { box(x - 24, 146, 8, 70, '#c98a3c', 2); box(x - 24, 186, 44, 9, '#e0a94c', 2); for (const q of [-20, 12]) box(x + q, 194, 7, 22, '#c98a3c', 1); box(x - 28, 140, 16, 9, '#f7d58a', 2); }; const u = ramp(s, 0.6, 4); for (const x of [112, 222, 332]) seat(x);
        for (const [w, x] of [['rich', 112], ['rich', 332]]) person(w, x, 216, { sit: 1, seat: 27, nod: 0.04 }); glow(222, 160, 110, 0.5 * u); const x = lerp(166, 222, ramp(u, 0, 0.6)), q = ramp(u, 0.6, 1); person('poor', x, lerp(244, 216, ramp(u, 0, 0.5)), { step: u < 0.58 ? now * 5 : null, sit: q, seat: 27, nod: -0.04 }); });
    },
    get riseUp() { return this.rise; },
    /** 山上一把空着的椅子，上面有光：油和冠冕都在，还没有人坐 */
    king({ now, p }) {
      const v = cam(p, now), st = p.still; sky('dusk', v, now, { sun: null, hills: ['#7f5a80', '#6b4a70'] });
      lens(v, 1, () => { poly([[-1500, 900], [-1500, 240], [40, 238], [120, 222], [168, 206], [238, 206], [290, 224], [380, 240], [1900, 242], [1900, 900]], '#5d4058'); S.above(204, 206, lerp(1, 0.35, st), now); box(168, 200, 72, 8, '#a87c58', 2); box(180, 112, 12, 90, '#e0a94c', 3); box(180, 164, 50, 11, '#f0c46a', 2); for (const x of [184, 220]) box(x, 174, 8, 27, '#c98a3c', 1); limb([[184, 142], [226, 144], [226, 164]], '#e0a94c', 5); oval(186, 108, 9, 9, '#f7d58a'); limb([[186, 122], [186, 158]], '#b8433a', 5);
        poly([[196, 163], [194, 150], [201, 156], [207, 146], [213, 156], [220, 150], [218, 163]], '#ffd97a'); oval(207, 159, 2.2, 2.2, '#c2413c'); put(252, 210, 0.9, () => { limb([[-16, -4], [-2, -3], [10, -10], [17, -22]], '#e9dcc0', 9); limb([[14, -16], [18, -25]], '#c9a878', 6); oval(-17, -4, 4, 6, '#d9a03c'); }); for (let n = 0; n < 7; n++) bush(-60 + n * 86, 246 + (n % 2) * 6, 0.5, '#4a4458'); });
    },
    /** 往拉玛走：一家人，少了一个 */
    home({ now, p }) {
      const v = cam(p, now), X = (x, d) => ((((x + now * 24 * d) % 1300) + 1300) % 1300) - 450, st = (n) => now * 5 + n; sky('dusk', v, now, { sun: [80, 130, 18], hills: ['#7f5a80', '#6b4a70'] }); lens(v, 0.7, () => { for (const [x, k] of [[60, 0.8], [430, 1], [840, 0.7]]) S.tree(X(x, 0.4), 218, k * 0.7, '#5a5a5e', '#4a4852'); });
      lens(v, 1, () => { flat(218, '#96705a'); box(-1600, 236, 3600, 34, '#c4977a'); for (let n = 0; n < 16; n++) oval(X(n * 80, 1), 278 + (n % 4) * 9, 13, 3, '#7d5a4a'); donkey(44, 247, 1, now, { face: -1, load: 1, go: 1 }); person('elkanah', 106, 248, { face: -1, step: st(0) }); person('boya', 158, 249, { k: 0.76, face: -1, step: st(1) }); person('peninnah', 196, 248, { face: -1, step: st(2) }); person('girl1', 230, 250, { k: 0.62, face: -1, step: st(3) }); person('hannah', 330, 249, { face: -1, step: st(4), nod: 0.2, h1: [14, -46] }); });
    },
    /** 她在路口回头：大帐幕，门口一个小小的人 */
    back({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 128, 17], hills: ['#7f5a80', '#6b4a70'] });
      lens(v, 0.8, () => { H.fence(150, 1900, 212); H.tabernacle(300, 214, 0.72, { now, lit: 0.9 }); person('samuelboy', 292, 219, { k: 0.3, face: -1, h1: [18, -92 + Math.sin(now * 3) * 5] }); });
      lens(v, 1, () => { flat(226, '#96705a'); poly([[-1600, 262], [120, 250], [276, 226], [300, 226], [220, 262], [60, 300], [-1600, 320]], '#c4977a'); person('hannah', 116, 256, { h1: [14, -50], nod: -0.04 }); person('elkanah', 34, 262, { face: -1, nod: 0.1 }); });
    },
    /** 帐幕里：撒母耳踮着脚往灯里添油，以利在旁边 */
    oil({ now, p }) {
      const v = cam(p, now); H.inside(v, now, { night: 0.45, lamp: 0.8, veil: 0.15 });
      lens(v, 1, () => { person('eli', 128, 243, { nod: 0.24, h1: [28, -58] }); box(176, 222, 34, 20, '#8a5a3a', 2); person('samuelboy', 192, 223, { k: 0.44, nod: -0.16, h1: [31, -112 + 6], h2: [22, -96] }); put(209, 171, 0.42, () => jar(0, 14, 1), 1.0 + Math.sin(now * 0.9) * 0.12); });
    },
    /** 院子里煮祭肉的地方：来献祭的人在左，仆人从右边走过来，两个祭司站在坛边等 */
    pots({ s, now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 36, 17], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.8, () => { H.fence(-1454, 1900, 212); H.tabernacle(520, 214, 0.8, { now }); });
      lens(v, 1, () => { flat(222, '#cda772'); H.bronze(410, 236, 0.9, now, 18); const raw = p.raw, stab = p.stab, c = p.come;
        person('hophni', 330, 243, { face: -1, h1: raw && p.lose > 0.5 ? [28, -50] : [13, -52], h2: [10, -48], nod: 0.02 }); person('phinehas', 370, 244, { face: -1, h1: [-10, -44], nod: -0.05 }); person('man2', -38, 244, { nod: 0.1 }); person('woman2', -76, 245, { nod: 0.14 });
        // 锅
        const px = raw > 0.5 ? 226 : 136; blaze(px, 252, 46, 22, now); for (const u of [-24, 24]) limb([[px + u, 252], [px + u * 0.7, 226]], '#4a3a3a', 4); put(px, 236, 1, () => { poly([[-32, -26], [32, -26], [26, 0], [12, 8], [-12, 8], [-26, 0]], '#5a4644'); oval(0, -26, 32, 7, '#3f302f'); oval(0, -26, 27, 5, '#a8643c'); for (let n = 0; n < 4; n++) { const q = (((now * 0.9 + n * 0.27) % 1) + 1) % 1; oval(-16 + n * 11, -26, 3 * q, 2 * q, '#e2b078'); } oval(-8, -28, 7, 3.4, '#8a4030'); oval(11, -27, 6, 3, '#8a4030'); }); for (let n = 0; n < 5; n++) { const q = (((now * 0.3 + n * 0.2) % 1) + 1) % 1; oval(px - 6 + Math.sin(now + n * 2) * 8, 204 - q * 52, 7 + q * 9, 4 + q * 5, `rgba(255,250,240,${0.3 * (1 - q)})`); }
        const pl = p.pull, ls = p.lose, tug = pl > 0.3 && ls < 0.5 ? Math.sin(now * 9) * 2 : 0;
        if (raw < 0.5) { person('man', 72, 244, { nod: 0.2, lean: 0.05 - 0.1 * stab, h1: [20, -44] }); person('woman', 34, 245, { nod: 0.15 }); const x = lerp(290, 200, c), q = stab > 0.02 ? ramp(s, 0.5, 1.4) : 0, up = stab > 0.02 ? ramp(s, 2, 3.4) : 0; const hx = x - 24, hy = lerp(lerp(188, 172, q), 162, up), a = Math.PI - lerp(lerp(-0.7, 0.72, q), -0.15, up); person('priestman', x, 244, { face: -1, step: c > 0.03 && c < 0.97 ? now * 6 : null, lean: 0.1 + 0.2 * q * (1 - up), h1: [24, hy - 244], h2: [14, hy - 238] }); fork(hx, hy, a, up > 0.05 ? 1 : 0); }
        else { const mx = lerp(110, 156, ls) + tug; person('man', 74 - ls * 8, 244, { lean: lerp(0, -0.1, pl), nod: ls * 0.4, h1: ls > 0.5 ? [16, -40] : [30 + tug, -54], h2: ls > 0.5 ? undefined : [26 + tug, -48] }); person('woman', 28, 245, { nod: 0.2 + 0.1 * pl }); if (ls < 0.5 || ls >= 0.5) slab(mx, 190, 0.9); const x = lerp(lerp(176, 146, pl), 184, ls); person('priestman', x, 245, { face: -1, lean: pl > 0.3 ? -0.12 : 0.1, h1: [ls > 0.5 ? 32 : pl > 0.3 ? 30 - tug : 36, pl > 0.3 ? -54 : -60 + Math.sin(now * 3) * 2], h2: pl > 0.3 ? [24 - tug, -48] : undefined }); 
          person('samuelboy', 286, 247, { k: 0.52, face: -1, nod: -0.08, h1: [17, -54], h2: [14, -48] }); for (let n = 0; n < 5; n++) limb([[262, 224 - n * 3.4], [292, 220 - n * 3.4 + (n % 2) * 2]], n % 2 ? '#8a5a38' : '#6d4530', 3.6); } });
    },
    get potsRaw() { return this.pots; },
    /** 撒母耳束着细麻布以弗得，在帐幕里做事 */
    ephod({ now, p }) {
      const v = cam(p, now); H.inside(v, now, { night: 0, lamp: 0.6, veil: 0.1 });
      lens(v, 1, () => { const x = 164 + Math.sin(now * 0.7) * 4, a = Math.sin(now * 2.6) * 7; person('samuelboy', x, 246, { k: 0.56, lean: 0.12, nod: 0.16, h1: [24 + a * 0.6, -56], h2: [18 + a * 0.6, -44] }); limb([[x + 11 + a * 0.3, 208], [x + 24 + a, 246]], '#8a5a34', 3); poly([[x + 20 + a, 240], [x + 28 + a, 240], [x + 34 + a * 1.4, 253], [x + 16 + a * 1.4, 253]], '#d8b060'); });
    },
    /** 哈拿在灯下缝袍子，用手比他有多高 */
    sew({ s, now, p }) {
      const v = cam(p, now); room(v, now, 1); lens(v, 1, () => { flat(220, '#4a3548'); poly([[60, 232], [330, 232], [354, 264], [36, 264]], '#4f5f8a'); glow(262, 214, 150, 0.7); box(250, 224, 30, 22, '#6a4636', 2); oil(264, 223, 1.2, now);
        const h = p.hand, t = Math.sin(now * 2.2) * 5, up = ramp(s, 2.4, 4) * h; person('hannah', 152, 248, { sit: 1, seat: 15, lean: 0.14, nod: lerp(0.3, 0.08, h), h1: h > 0.3 ? [40, lerp(-34, -47, up)] : [30 + t * 0.6, -42 + t], h2: h > 0.3 ? [18, -28] : [22, -34] });
        put(h > 0.3 ? 172 : 178, 224, 0.72, () => { poly([[-14, -18], [-5, -22], [6, -22], [15, -18], [25, -2], [17, 3], [13, -4], [15, 28], [-14, 28], [-12, -4], [-16, 3], [-24, -2]], '#86a7c6'); limb([[-14, 27], [15, 27]], '#f1ead8', 3); limb([[-4, -21], [1, -12], [5, -21]], '#f1ead8', 2.4); }, 0.3); if (h < 0.3) limb([[180, 204 + t], [170, 214]], '#f7efdc', 1.2);
        if (h > 0.3) { const y = lerp(214, 201, up) + 3; for (let q = y; q < 250; q += 7) limb([[196, q], [196, q + 3]], 'rgba(255,232,180,.65)', 1.6); limb([[188, y + 1], [204, y + 1]], 'rgba(255,232,180,.8)', 1.8); } });
    },
    /** 院子里：她蹲下来给他穿袍子 */
    gift({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'day', fire: 14, lit: 0.4 });
      lens(v, 1, () => { eli({ nod: 0.12 }); person('elkanah', 92, 243, { nod: 0.16 }); person('hannah', 160, 246, { sit: 1, seat: 19, lean: 0.12, nod: 0.02, h1: [32, -52 + Math.sin(now * 1.6) * 1.5], h2: [27, -38] }); person('samrobe', 204, 246, { k: 0.58, face: -1, nod: -0.02, h1: [15, -62], h2: [-12, -52] }); });
    },
    /** 一年一年，袍子越来越大，穿的人越来越高 */
    robes({ s, now, p }) {
      const v = cam(p, now); wash(['#2c3560', '#8a5f86', '#f0a878']); lens(v, 0.4, () => ridge(210, 20, '#6d5480', 0.012, 3));
      lens(v, 1, () => { flat(232, '#5b4668'); for (let i = 0; i < 4; i++) limb([[66 + i * 88 - 16 - i * 3, 86], [66 + i * 88 + 16 + i * 3, 86]], '#b98d5a', 4); [0.46, 0.56, 0.66, 0.77].forEach((k, i) => { const x = 66 + i * 88, u = ramp(s, 0.3 + i * 1.3, 1.5 + i * 1.3), w = Math.sin(now * 1.3 + i) * 0.04; fade(u, () => { put(x, 88, k * 1.1, () => { poly([[-14, 2], [-5, -2], [6, -2], [15, 2], [33, 24], [23, 34], [13, 20], [20, 78], [-19, 78], [-12, 20], [-22, 34], [-32, 24]], ['#86a7c6', '#7a9f8a', '#b98aa0', '#86a7c6'][i]); limb([[-19, 77], [20, 77]], '#f1ead8', 3.4); limb([[24, 33], [32, 24]], '#f1ead8', 2.6); limb([[-23, 33], [-31, 24]], '#f1ead8', 2.6); limb([[0, -1], [0, 40]], '#f1ead8', 2); }, w); }); person('samuelboy', x - (1 - u) * 70, 250, { k, step: u > 0.02 && u < 0.98 ? now * 7 : null, a: u > 0.02 ? 1 : 0, nod: -0.12 }); }); });
    },
    /** 以利给夫妻俩祝福 */
    bless({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'dawn', sun: [60, 120, 17], fire: 0, lit: 0.5 });
      lens(v, 1, () => { person('eli', 292, 242, { face: -1, nod: 0.14, lean: 0.06, h1: [34, -78], h2: [28, -72] }); person('hannah', 206, 243, { nod: 0.36, h1: [13, -52] }); person('elkanah', 158, 243, { nod: 0.34 }); person('samrobe', 346, 245, { k: 0.6, face: -1 }); });
    },
    /** 拉玛的家门口，五个孩子 */
    kids({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 40, 17], hills: ['#a9a58c', '#94906f'] }); lens(v, 0.8, () => { for (const [x, k] of [[-60, 0.8], [430, 0.8]]) house(x, 216, k); });
      lens(v, 1, () => { flat(220, '#c7a56c'); house(92, 236, 1.8); person('elkanah', 330, 243, { face: -1, nod: 0.2 }); person('hannah', 152, 245, { nod: 0.24, h1: [27, -58], h2: [10, -56] }); const q = Math.sin(now * 1.2) * 0.7; oval(166, 185 + q, 14, 7.4, '#f1e6cc', -0.35); oval(176, 179 + q, 6, 6, '#b57c55'); oval(177, 176 + q, 5, 3.2, '#2a1a18'); limb([[158, 192], [174, 187]], '#b07850', 6);
        const r = (n) => Math.sin(now * 0.9 + n), h = (n) => Math.abs(Math.sin(now * 4 + n)) * 4; person('boya', 228 + r(0) * 14, 250 - h(0), { k: 0.62, step: now * 7, face: Math.cos(now * 0.9) > 0 ? 1 : -1, h1: [20, -84] }); person('girl1', 266 + r(0.5) * 14, 254 - h(1), { k: 0.55, step: now * 7 + 1, face: Math.cos(now * 0.9 + 0.5) > 0 ? 1 : -1, h1: [22, -80] }); person('boyb', 302 + r(1) * 12, 250 - h(2), { k: 0.48, step: now * 7 + 2, face: Math.cos(now * 0.9 + 1) > 0 ? 1 : -1, h1: [22, -80] }); person('girl1', 198, 251, { k: 0.36, face: -1, h1: [22, -86] }); });
    },
    /** 示罗，清早：撒母耳一个人提着水罐走过院子 */
    water({ s, now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'dawn', sun: [60, 116, 17], fire: 8, lit: 0.6 });
      lens(v, 1, () => { eli({ nod: 0.4 }); S.above(210, 224, 0.3, now); const x = lerp(140, 212, cl(s / 6.4)), w = s < 6.4; person('samrobe', x, 247, { k: 0.66, step: w ? now * 5 : null, h1: [14, -38] }); jar(x + 12, 236, 0.6); });
    },
    /** 有人俯在以利耳边，一件一件说 */
    rumor({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'dusk', sun: [60, 124, 17], fire: 8, lit: 0.4 });
      lens(v, 1, () => { eli({ nod: 0.42, lean: 0.14 }); person('man2', 278, 243, { lean: 0.24, nod: 0.1, h1: [22, -80 + Math.sin(now * 3) * 2] }); person('elder', 366, 243, { face: -1, lean: 0.2, nod: 0.1, h1: [22, -52] }); person('woman', 224, 244, { nod: 0.24, h1: [13, -52] }); person('man', 184, 245, { nod: 0.2, h1: [24, -56] }); });
    },
    /** 圣所门口：女人们低着头走开；两个儿子站在门边。只画到这里 */
    women({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'night', sun: [60, 36, 12], fire: 0, lit: 0.7, open: 0.4, chair: false });
      lens(v, 1, () => { person('hophni', 292, 241, { face: -1, h1: [26, -52] }); person('phinehas', 332, 242, { face: -1, h1: [-10, -46] }); person('woman', 184, 244, { nod: 0.4, h1: [13, -50] }); person('woman2', 146, 245, { nod: 0.42, h1: [13, -50] }); jar(164, 250, 0.7); limb([[120, 252], [96, 208]], '#8a6a4a', 3); });
    },
    /** 父亲对两个儿子说话 */
    rebuke({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'dusk', sun: [60, 124, 17], fire: 8, lit: 0.5 });
      lens(v, 1, () => { const pl = p.plead, g0 = p.go, tr = Math.sin(now * 13) * 1.3 * pl, w = g0 > 0.02 && g0 < 0.98, f = g0 > 0.02 ? -1 : 1; eli({ lean: lerp(0.1 + 0.18 * pl, 0.2, p.slump), nod: lerp(0.04, 0.42, p.slump), h1: pl > 0.2 ? [36, -62 + tr] : p.slump > 0.5 ? undefined : [30, -50], h2: pl > 0.2 ? [30, -52 - tr] : undefined }); person('hophni', 212 - g0 * 172, 243, { face: f, step: w ? now * 5.4 : null, nod: -0.06, h1: w || g0 > 0.9 ? undefined : [13, -52], h2: w || g0 > 0.9 ? undefined : [9, -48] }); person('phinehas', 164 - g0 * 180, 244, { face: f, step: w ? now * 5.4 + 1.4 : null, nod: g0 > 0.02 ? 0 : 0.12, h1: w ? undefined : [-10, -44] }); });
    },
    get rebukeEnd() { return this.rebuke; },
    /** 院子里的人都喜欢这个长高的孩子 */
    grown({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'day', fire: 16, lit: 0.45 });
      lens(v, 1, () => { S.above(196, 220, 0.45, now); person('samrobe', 196, 245, { k: 0.72, face: -1, h1: [26, -62], h2: [22, -56] }); loaf(176, 199, 0.8); person('elder', 142, 244, { nod: 0.24, h1: [27, -46] }); person('woman2', 96, 245, { nod: 0.16 }); person('child', 252, 247, { k: 0.5, face: -1 }); eli({ nod: 0.06 }); });
    },
    /** 上帝的人来见以利 */
    seer({ now, p }) {
      const v = cam(p, now); H.court(v, now, { kind: 'storm', sun: null, hills: ['#4a5468', '#3d4658'], fire: 6, lit: 0.6 });
      lens(v, 1, () => { const c = p.come, x = lerp(20, 206, c), q = p.point; S.above(x + 6, 214, 0.45 * c, now); person('seer', x, 244, { step: c > 0.02 && c < 0.98 ? now * 5.2 : null, nod: 0.02, h1: q > 0.3 ? [38, -70] : [18, -48], h2: [-14, -50] }); limb([[x - 14, 176], [x - 14, 247]], '#7a5234', 3.4); const gr = p.grip; eli({ lean: 0.04 - 0.04 * q + 0.16 * p.bow, nod: 0.06 + 0.3 * p.bow + 0.12 * gr, h1: gr > 0.3 ? [16, -45 + Math.sin(now * 14) * 0.7] : undefined }); if (gr > 0.3) { limb([[298, 193], [331, 192]], '#8a5a3a', 4.6); limb([[300, 194], [300, 210]], '#8a5a3a', 4); for (let n = 0; n < 4; n++) oval(299.5 + n * 2.9, 191.6 + Math.sin(now * 14) * 0.5, 2, 3.2, '#a8714a'); } });
    },
    get seerTalk() { return this.seer; }, get seerEnd() { return this.seer; },
    /** 很久以前：埃及的方尖石山在远处，以利的祖先站在坛前烧香 */
    egypt({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: null, hills: null }); lens(v, 0.35, () => { flat(196, '#e0c184'); for (const [x, h] of [[70, 74], [150, 52], [318, 62]]) { poly([[x - h * 0.9, 198], [x, 198 - h], [x + h * 0.9, 198]], '#d3a96a'); poly([[x, 198 - h], [x + h * 0.9, 198], [x + h * 0.2, 198]], '#b98d54'); } });
      lens(v, 1, () => { flat(222, '#d8b274'); S.above(222, 216, 0.9, now); S.altar(248, 244, 1.25, now, 26); person('ancestor', 176, 246, { nod: -0.12, h1: [36, -66], h2: [28, -58] }); limb([[212, 180], [214, 196]], '#c08a34', 1.6); oval(214, 199, 7, 5, '#e0a94c'); for (let n = 0; n < 7; n++) { const q = (((now * 0.2 + n / 7) % 1) + 1) % 1; oval(214 + Math.sin(now + n) * 7, 194 - q * 90, 4 + q * 12, 3 + q * 7, `rgba(250,246,236,${0.4 * (1 - q)})`); } for (const [w, x] of [['brother', 112], ['brother2', 76], ['woman', 40]]) person(w, x, 247, { nod: 0.24, sit: 1, seat: 16, h1: [20, -48] }); person('priestman', 330, 246, { face: -1, nod: 0.2, h1: [26, -40] }); });
    },
    /** 没有老人的家：空椅子，倒在地上的手杖 */
    empty({ s, now, p }) {
      const v = cam(p, now); wash(['#12101f', '#2a2338', '#4a3c4c']); lens(v, 0.8, () => { box(110, 40, 120, 150, '#3a3148', 3); poly([[122, 50], [218, 50], [218, 190], [122, 190]], '#4d4666'); limb([[170, 50], [170, 190]], '#3a3148', 4); });
      lens(v, 1, () => { flat(222, '#2c2438'); glow(214, 200, 130, 0.4, '190,190,230'); poly([[150, 224], [250, 224], [330, 300], [150, 300]], 'rgba(180,180,220,.1)'); H.seat(224, 246, 1.25, { face: 1 }); const u = ramp(s, 0.6, 1.5), r = u * u * 1.5; put(272, 248, 1, () => { limb([[0, 0], [0, -84]], '#8a5a34', 3.6); limb([[0, -84], [-9, -84]], '#8a5a34', 3.6); }, r); oval(300, 252, 40, 4, 'rgba(0,0,0,.2)'); for (let n = 0; n < 9; n++) { const q = (((now * 0.08 + RN[n]) % 1) + 1) % 1; oval(140 + RN[n + 9] * 160, 90 + q * 140, 1.4, 1.4, `rgba(210,205,230,${0.4 * Math.sin(Math.PI * q)})`); } });
    },
    /** 两盏灯，同一刻熄掉 */
    two({ s, now, p }) {
      const v = cam(p, now), on = 1 - ramp(s, 3.2, 4.2); wash(['#0d0c1c', '#1d1830', '#332a44']);
      lens(v, 1, () => { flat(222, '#221c34'); box(116, 206, 170, 12, '#6d4a3a', 2); box(130, 218, 12, 40, '#573a2e'); box(260, 218, 12, 40, '#573a2e'); oil(162, 205, 1.7, now, on); oil(240, 205, 1.7, now + 2, on); if (on < 0.9) for (const x of [174, 252]) for (let n = 0; n < 5; n++) { const q = cl((s - 3.6) * 0.3 - n * 0.09); if (q > 0) oval(x + Math.sin(now * 1.4 + n) * (3 + q * 6), 186 - q * 70, 3 + q * 5, 3 + q * 4, `rgba(200,200,220,${0.28 * (1 - q)})`); } });
    },
    /** 一个看不清是谁的祭司，往光里走 */
    chosen({ s, now, p }) {
      const v = cam(p, now); wash(['#3a2f58', '#a87468', '#f7d9a0']); lens(v, 0.4, () => ridge(208, 18, '#7a5868', 0.011, 2)); lens(v, 0.8, () => H.tabernacle(300, 216, 0.6, { now, lit: 1 }));
      lens(v, 1, () => { flat(226, '#8a6058'); poly([[-1600, 262], [100, 250], [300, 226], [330, 226], [230, 262], [-1600, 310]], '#c99a7a'); S.above(200, 222, 1, now); const x = lerp(112, 206, cl(s / 6.6)); person('faithful', x, lerp(256, 246, cl(s / 6.6)), { k: lerp(0.98, 0.84, cl(s / 6.6)), step: s < 6.6 ? now * 5 : null, rim: 0.8, rimC: '255,236,190' }); });
    },
    /** 排着队的人，一个一个跪下来求一个饼 */
    beg({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [60, 126, 17], hills: ['#7f5a80', '#6b4a70'] }); lens(v, 0.8, () => { H.fence(-1454, 1900, 214); });
      lens(v, 1, () => { flat(222, '#96705a'); person('faithful', 306, 244, { face: -1, nod: 0.16, h1: [32, -46] }); loaf(272, 197, 0.9); box(328, 220, 46, 26, '#7a5038', 2); for (const [x, y] of [[340, 217], [360, 217], [350, 211]]) loaf(x, y, 0.9); person('hophni', 226, 247, { sit: 1, seat: 15, lean: 0.36, nod: -0.12, h1: [35, -44], h2: [30, -36] }); person('phinehas', 170, 247, { sit: 1, seat: 15, lean: 0.7, nod: 0.24, h1: [40, -10], h2: [34, -8] }); person('poor', 118, 246, { nod: 0.4, h1: [24, -46] }); person('boyb', 80, 247, { k: 0.8, nod: 0.36 }); person('poor', 42, 246, { nod: 0.42 }); });
    },
    /** 天黑了，以利一个人坐着 */
    alone({ s, now, p }) {
      const v = cam(p, now), n = ramp(s, 1.4, 5); H.court(v, now, { kind: n > 0.5 ? 'night' : 'dusk', sun: n > 0.5 ? [70, 34, 12] : [60, 140, 17], fire: 0, lit: 0.1, open: 0.5 }); lens(v, 1, () => { eli({ nod: 0.44, lean: 0.16 }); const x = lerp(150, -150, cl(s / 6)); person('seer', x, 245, { face: -1, step: now * 5.2 }); limb([[x - 16, 178], [x - 16, 248]], '#7a5234', 3.2); });
      const d = 1 - Math.abs(n - 0.5) * 2; if (d > 0.01) box(-1600, -900, 3800, 2400, `rgba(20,18,50,${0.75 * d})`);
    },
    /** 夜里的帐幕：撒母耳点灯，袍子短了一截 */
    lamps({ s, now, p }) {
      const v = cam(p, now), on = p.z < 1.3 ? 1 : lerp(0.25, 1, ramp(s, 0.8, 3)); H.inside(v, now, { night: 1, lamp: on, veil: 0.55, shine: 0.4 });
      lens(v, 1, () => { box(136, 246, 60, 5, '#c9a878', 2); person('samshort', 172, 244, { k: 0.74, nod: -0.06, h1: [31, -98 + Math.sin(now) * 1.5], h2: [15, -50] }); limb([[194, 171], [203, 141]], '#8a5a34', 2.4); glow(203, 138, 16, 0.8); oval(203, 138, 2.4, 3.6, '#ffe9ae'); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
