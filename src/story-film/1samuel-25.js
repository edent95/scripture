// 《撒母耳记上》第 25 章，「讲成故事」的写法：拿八骂走了大卫的人，四百把刀正往山上来；他的妻子亚比该一个人骑驴下山，把他们拦在路上。
// 院子在山上，大卫从右边来，亚比该从左边来，全章一致。演员与布景在 bible-stage.js；p 里的 cx、cy、z 是镜头。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN, chain } from './people.js';

const ROAD = { cx: 200, cy: 150, z: 1.1, ab: 1, bow: 1, up: 0, gift: 0, loose: 0, look: 0, stand: 0, give: 0, turn: 0, hand: 0 };
const YARD = { cx: 200, cy: 150, z: 1.1, go: 0, talk: 0, grey: 0, bow: 0, ride: 0 };
const START = {
  flock: { cx: 230, cy: 140, z: 1 }, anoint: { cx: 200, cy: 160, z: 1.2, pour: 0 }, hide: { cx: 220, cy: 150, z: 1 },
  yard: YARD, yardTen: { ...YARD, cx: 230 }, yardTell: YARD, feast: { ...YARD, cx: 230 }, yardDawn: YARD, stone: YARD, empty: YARD, yardAsk: YARD,
  camp: { cx: 200, cy: 156, z: 1.2, talk: 0 }, campBack: { cx: 200, cy: 156, z: 1.2, gird: 0 }, march: { cx: 200, cy: 140, z: 1.1 },
  graze: { cx: 200, cy: 160, z: 1.1 }, guard: { cx: 200, cy: 160, z: 1.2 }, store: { cx: 160, cy: 160, z: 1.3, load: 0 },
  hill: { cx: 60, cy: 130, z: 1.8, u: 0 }, oath: { cx: 220, cy: 160, z: 1.4 },
  road: { ...ROAD, ab: 0, bow: 0 }, roadTalk: ROAD, roadUp: { ...ROAD, up: 1 }, roadStand: { ...ROAD, up: 1, gift: 1, loose: 1 },
  bundle: { cx: 200, cy: 160, z: 1.2 }, sling: { cx: 200, cy: 140, z: 1.1 }, valley: { cx: 180, cy: 150, z: 1.2 }, leader: { cx: 200, cy: 150, z: 1.1 },
  news: { cx: 200, cy: 156, z: 1.3 }, away: { cx: 160, cy: 150, z: 1.2, u: 0 }, michal: { cx: 200, cy: 156, z: 1.2 }, throne: { cx: 220, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['三千只羊，一千只山羊', 'flock', 7, { cx: 190, cy: 130, z: 0.8 }],
  ['这些羊都是拿八的', 'flock', 6, { cx: 300, cy: 176, z: 1.7 }],
  ['他的妻子叫亚比该', 'yard', 7, { cx: 110, cy: 158, z: 1.5 }],
  ['家里上上下下都学会了一件事', 'yard', 6, { cx: 214, cy: 156, z: 1.25, talk: 1 }],
  ['老先知撒母耳死了', 'anoint', 8, { pour: 1, cx: 196, cy: 152, z: 1.55 }],
  ['大卫现在躲在南边的旷野里', 'hide', 7, { cx: 196, cy: 146, z: 0.82 }],
  ['他一句一句教他们怎么开口', 'camp', 8, { talk: 1, cx: 226, cy: 152, z: 1.3 }],
  ['拿八的羊在旷野吃草的时候', 'graze', 7, { cx: 216, cy: 150, z: 0.95 }],
  ['十个人走到拿八面前', 'yardTen', 6, { cx: 214, cy: 150, z: 1 }],
  ['拿八看了看他们脚上的土', 'yardTen', 6, { cx: 214, cy: 208, z: 2.3 }],
  ['各自离开主人逃走的仆人多得很', 'yardTen', 6, { talk: 1, cx: 116, cy: 154, z: 1.25 }],
  ['我怎能把我的饼、我的水', 'yardTen', 7, { cx: 98, cy: 190, z: 2.2 }],
  ['十个人转过身', 'yardTen', 7, { go: 1, talk: 0, cx: 296, cy: 150, z: 1 }],
  ['大卫听完，只下了一道命令', 'campBack', 7, { gird: 1, cx: 250, cy: 162, z: 1.7 }],
  ['两百个人留下看行李', 'march', 7, { cx: 214, cy: 136, z: 0.85 }],
  ['有一个年轻的仆人什么都听见了', 'yardTell', 6, { cx: 132, cy: 158, z: 1.5 }],
  ['他们夜里白天都是我们四围的墙', 'yardTell', 5, { talk: 1, cx: 140, cy: 154, z: 2.2 }],
  ['她想得出那些夜晚', 'guard', 8, { cx: 204, cy: 156, z: 0.95 }],
  ['灾祸已经定在我们的主人', 'yardTell', 6, { talk: 1, cx: 118, cy: 150, z: 2.7 }],
  ['亚比该朝院子里看', 'yardTell', 7, { talk: 0, cx: 262, cy: 176, z: 1.6 }],
  ['去跟丈夫说吗', 'yardTell', 6, { cx: 420, cy: 160, z: 1.7 }],
  ['她转身进了仓房', 'store', 7, { cx: 130, cy: 170, z: 1.5 }],
  ['一样一样，都驮上了驴背', 'store', 7, { load: 1, cx: 268, cy: 160, z: 1.2 }],
  ['她骑着驴，顺着山的背面', 'hill', 7, { u: 0.45, cx: 70, cy: 130, z: 1.5 }],
  ['山也遮住了另外一些人', 'hill', 7, { u: 0.7, cx: 216, cy: 132, z: 0.84 }],
  ['这实在是白费了', 'oath', 6, { cx: 216, cy: 156, z: 1.7 }],
  ['他起了誓。到早晨', 'oath', 6, { cx: 200, cy: 180, z: 2.6 }],
  ['亚比该一路都在想', 'road', 7, { ab: 1, cx: 214, cy: 146, z: 0.95 }],
  ['她赶紧下驴，在大卫面前伏下去', 'road', 7, { bow: 1, cx: 212, cy: 168, z: 1.3 }],
  ['我主啊，罪在我身上', 'roadTalk', 6, { cx: 200, cy: 212, z: 2.5 }],
  ['大卫没有回答', 'roadTalk', 5, { cx: 252, cy: 158, z: 2.2 }],
  ['她先说拿八', 'roadTalk', 7, { up: 1, cx: 206, cy: 180, z: 1.7 }],
  ['不让你陷进流血的罪里', 'roadUp', 6, { cx: 180, cy: 206, z: 2.8 }],
  ['先出发的那几头驴', 'roadUp', 7, { gift: 1, cx: 120, cy: 166, z: 1.15 }],
  ['站在前排的几个人', 'roadUp', 6, { gift: 1, loose: 1, cx: 346, cy: 180, z: 2.1 }],
  ['大卫低头看了看自己腰上的刀', 'roadUp', 6, { look: 1, cx: 260, cy: 186, z: 3 }],
  ['包在生命的包袱里', 'roadStand', 6, { cx: 190, cy: 190, z: 2.1 }],
  ['像出远门的人', 'bundle', 7, { cx: 200, cy: 196, z: 1.45 }],
  ['那仇敌的性命呢', 'sling', 7, { cx: 214, cy: 134, z: 0.95 }],
  ['大卫的手动了一下', 'valley', 8, { cx: 204, cy: 148, z: 0.95 }],
  ['那一天，他身上没有刀', 'valley', 6, { cx: 96, cy: 188, z: 2.4 }],
  ['亚比该还在说。有一天', 'leader', 8, { cx: 200, cy: 152, z: 1 }],
  ['她说完了。路上很静', 'roadStand', 6, { look: 1, cx: 206, cy: 142, z: 0.8 }],
  ['你的见识也该称颂', 'roadStand', 6, { hand: 1, stand: 1, cx: 216, cy: 158, z: 1.6 }],
  ['他从她手里接过东西', 'roadStand', 6, { hand: 0, give: 1, cx: 216, cy: 174, z: 2.6 }],
  ['四百个人转过身', 'roadStand', 7, { give: 0, turn: 1, cx: 262, cy: 146, z: 0.9 }],
  ['亚比该到家，院子里灯火通明', 'feast', 7, { cx: 196, cy: 146, z: 0.92 }],
  ['先前，他连一个饼也舍不得', 'feast', 6, { cx: 262, cy: 172, z: 2 }],
  ['她站在门边', 'feast', 6, { cx: 84, cy: 158, z: 2.2 }],
  ['天亮了。这就是大卫起誓时说的', 'yardDawn', 8, { cx: 236, cy: 152, z: 1.05 }],
  ['拿八的酒醒了', 'stone', 7, { talk: 1, cx: 200, cy: 176, z: 1.7 }],
  ['他的心就在他里面死了', 'stone', 6, { talk: 0, grey: 1, cx: 236, cy: 174, z: 2.7 }],
  ['过了大约十天', 'empty', 6, { cx: 226, cy: 186, z: 1.9 }],
  ['消息传到旷野', 'news', 6, { cx: 206, cy: 156, z: 1.5 }],
  ['又站着大卫的人', 'yardAsk', 6, { cx: 196, cy: 152, z: 1.2 }],
  ['亚比该脸伏在地上', 'yardAsk', 6, { bow: 1, cx: 186, cy: 190, z: 1.9 }],
  ['然后她赶紧起来，骑上驴', 'away', 7, { u: 0.35, cx: 130, cy: 158, z: 1.3 }],
  ['羊群，院子，那张长长的桌子', 'away', 8, { u: 1, cx: 262, cy: 124, z: 0.66 }],
  ['他早先的妻子米甲', 'michal', 7, { cx: 206, cy: 156, z: 1.35 }],
  ['扫罗还没有放手', 'throne', 8, { cx: 210, cy: 158, z: 1.6 }],
]);

/** 扫罗比别人高一头：身量统一是常人的 1.2 倍；手和座位留在原来的地方，拿着的矛才对得上。远景里另给 big */
const tall = (S) => { const { person } = S; S.person = (who, x, y, { big, ...o } = {}) => { const k = o.k ?? 1, K = big ?? (k >= 1 && k < 1.2 ? 1.2 : k); if (!/^saul/.test(who) || K === k) return person(who, x, y, o); const r = k / K, q = (h) => h && [h[0] * r, h[1] * r]; person(who, x, y, { ...o, k: K, h1: q(o.h1), h2: q(o.h2), seat: (o.seat ?? 14) * r }); }; return S; };

const F = FOLK, MORE = {
  lad: { ...F.servant, gown: 1, cloth: '#c98a4a', top: '#c98a4a', shade: '#a56c34', sash: '#5a3a2a' },
  maid: { ...F.woman, cloth: '#c9a05a', top: '#c9a05a', shade: '#a67f3e', wrap: '#efdcb0', band: '#a67f3e' },
  maid2: { ...F.woman2, cloth: '#8a7aa6', top: '#8a7aa6', shade: '#6b5d86', wrap: '#d3cae2', band: '#6b5d86' },
  girl: { ...F.child, cloth: '#c9707a', top: '#c9707a', shade: '#a5525d' },
  // 大卫的人：短袍，佩刀
  m1: { ...F.man, gown: 0, cloth: '#8c6f4a', top: '#8c6f4a', shade: '#6c5436', sash: '#c9a26a' }, m2: { ...F.man2, gown: 0, cloth: '#5f7466', top: '#5f7466', shade: '#48594e', beard: '#3a2a22' },
  m3: { ...F.simeon, gown: 0, cloth: '#7d4a42', top: '#7d4a42', shade: '#5f3630' }, m4: { ...F.brother2, gown: 0, cloth: '#9a8558', top: '#9a8558', shade: '#786642', wrap: '#d9c49a', band: '#6b4a30' },
  nabalstone: { ...F.nabal, skin: '#8d8983', hair: '#75716c', top: '#9a958d', cloth: '#9a958d', shade: '#7f7b75', sash: '#75716c', edge: '#aaa59c', beard: '#75716c', far: '#7f7b75' },
  palti: { ...F.brother, cloth: '#6f8a5a', top: '#6f8a5a', shade: '#556c44' },
};

const sets = (K) => {
  const { g } = K, S = tall(bibleStage(K, MORE)), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, rock, jar, sheep, donkey, tent, bush, tree, blaze, oil, dust, ridge } = S;
  const TEN = ['m1', 'm2', 'm3', 'm4', 'm2', 'm1', 'm4', 'm3', 'm1', 'm2'];
  /** 腰上的刀，收在鞘里；(x, y) 是那个人的脚底 */
  /** 歌利亚的铜盔，和第 17 章同一顶：参数照他身上的 k、nod、lean */
  const helm = (x, y, k, nod = 0, lean = 0) => { const q = lean * 0.55 + nod, hx = Math.sin(lean) * 35 + Math.sin(q) * 15, hy = -47 - Math.cos(lean) * 35 - Math.cos(q) * 15; put(x, y, k, () => put(hx, hy, 1, () => { g.beginPath(); g.moveTo(-12, 1); g.quadraticCurveTo(-13, -15, 1, -15.5); g.quadraticCurveTo(11, -14, 11.4, -6.4); g.lineTo(-3, -5); g.lineTo(-5, 9); g.lineTo(-12, 9); g.closePath(); g.fillStyle = '#c8923f'; g.fill(); limb([[-4, -5], [11, -6.6]], '#f3cf7e', 2); limb([[-13, -9], [-9, -18], [2, -20.5], [9, -16]], '#8c2f2f', 4.6); }, q), 0, -1); };
  const sword = (x, y, f, k = 1) => put(x, y, k, () => { limb([[2, -44], [-18, -22]], '#3d2822', 5); limb([[0, -42], [-16, -24]], '#7a5238', 1.8); limb([[-1, -47], [6, -41]], '#c9a26a', 2.4); limb([[3, -45], [9, -51]], '#e8cf9a', 3.4); }, 0, f);
  /** 远处一个佩刀的人 */
  const mini = (x, y, k, n) => { const c = ['#8c6f4a', '#5f7466', '#7d4a42', '#9a8558'][n % 4]; box(x - 3 * k, y - 14 * k, 6 * k, 14 * k, c, 2 * k); oval(x, y - 17 * k, 2.8 * k, 3 * k, '#8a5638'); oval(x, y - 18.6 * k, 3 * k, 2.2 * k, n % 3 ? '#2a1c1a' : '#d8d2c0'); limb([[x - 4 * k, y - 8 * k], [x + 5 * k, y - 3 * k]], '#3d2822', 1.4 * k); };
  const bread = (x, y, k = 1) => { oval(x, y, 9 * k, 4 * k, '#b97b38'); oval(x, y - 1.3 * k, 7.4 * k, 2.8 * k, '#e2b06a'); };
  const roast = (x, y, k = 1) => put(x, y, k, () => { oval(0, 0, 25, 5, '#c9b48a'); oval(-1, -8, 17, 9, '#9a5230'); oval(-4, -11, 10, 4, '#c07a48'); limb([[13, -9], [24, -14]], '#f1e6cf', 3.6); oval(25, -14, 3, 3, '#f1e6cf'); });
  /** 长桌：从 x0 到 x1，桌面在 y */
  const table = (x0, x1, y, full = 1) => { for (const x of [x0 + 10, x1 - 10]) box(x - 4, y, 8, 34, '#5f3d2b'); box(x0, y - 3, x1 - x0, 9, '#8a5a3a', 2); box(x0, y - 3, x1 - x0, 3, '#b07a50', 1); if (!full) return; const w = x1 - x0; for (let n = 0; n * 52 < w - 40; n++) { const x = x0 + 26 + n * 52; if (n % 2) { bread(x - 9, y - 7); bread(x + 9, y - 7); bread(x, y - 12); } else roast(x, y - 7, 0.9); } for (let n = 0; n * 104 < w - 70; n++) jar(x0 + 54 + n * 104, y - 3, 0.72, '#a8543a'); };
  const wool = (x, y, k = 1) => put(x, y, k, () => { for (const [u, v, r] of [[-34, -8, 16], [-12, -10, 20], [14, -9, 19], [36, -7, 15], [-20, -24, 17], [6, -28, 19], [24, -20, 15]]) { oval(u, v + 2, r * 1.15, r * 0.9, '#d9cfba'); oval(u, v, r * 1.1, r * 0.84, '#f4eddd'); } });
  const shear = (x, y, now, who, o = 0) => { const q = Math.sin(now * 3 + o); put(x + 34, y + 2, 1.25, () => sheep(0, 0, 1, now, '#f4eddd', -1)); person(who, x, y, { lean: 0.55, nod: 0.12, h1: [28 + q * 4, -30], h2: [36, -36] }); limb([[x + 28 + q * 4, y - 30], [x + 36 + q * 4, y - 26]], '#c9ced2', 2.6); };
  const rider = (x, y, now, go, face = 1, k = 1) => put(x, y, k, () => { donkey(0, 0, 1.3, now, { go }); person('abigail', -4, -26, { sit: 1, seat: 29, h1: [28, -36], h2: [24, -34] }); limb([[24, -62], [34, -64], [44, -62]], '#7a5238', 2); }, 0, face);
  const pile = (x, y, k = 1) => put(x, y, k, () => { for (const [u, v] of [[-14, 0], [2, 0], [17, 0], [-6, -6], [10, -6], [2, -12]]) bread(u, v); });
  const guardUp = (n, loose) => [n % 2 ? 13 : 12, lerp(-54, -40, loose)];

  /** 拿八的院子。左边是房子，右边开着门，看得见满山的羊 */
  const yardBg = (v, now, t) => {
    if (t === 'night') sky('night', v, now, { sun: [306, 44, 13], hills: ['#2c3158', '#232748'] }); else if (t === 'dawn') sky('dawn', v, now, { sun: [300, 128, 20], hills: ['#a0788a', '#8c6a72'] }); else sky('day', v, now, { sun: [262, 34, 17], hills: ['#b4ad84', '#a39a6c'] });
    const N = t === 'night'; if (!N) lens(v, 0.45, () => { for (let n = 0; n < 34; n++) oval(130 + RN[n] * 620, 186 + RN[n + 40] * 14, 3.6, 2.4, '#f6efdf'); });
    lens(v, 1, () => {
      flat(214, N ? '#4a3a4a' : t === 'dawn' ? '#c99a6e' : '#d3b07c'); box(150, 190, 1400, 28, N ? '#3c3044' : '#b3946a'); box(150, 186, 1400, 6, N ? '#4d3f55' : '#cdb084'); for (let n = 0; n < 40; n++) box(156 + n * 34, 196 + (n % 2) * 9, 22, 3, 'rgba(70,46,34,.22)', 1);
      box(-1500, 40, 1590, 178, N ? '#5a4650' : '#d8bd92'); box(-1500, 34, 1600, 10, N ? '#4a3944' : '#b99b70'); for (let n = 0; n < 26; n++) box(-420 + RN[n] * 480, 56 + RN[n + 30] * 140, 24, 3.4, 'rgba(90,64,40,.2)', 1);
      box(24, 100, 52, 118, N ? '#ffcf82' : '#4a352c', 3); box(18, 94, 64, 8, '#7a5238', 2); for (const x of [-60, -130]) box(x, 88, 30, 30, N ? '#e8b468' : '#4a352c', 2); if (N) { glow(50, 160, 120, 0.4); poly([[24, 218], [76, 218], [120, 262], [10, 262]], 'rgba(255,206,130,.25)'); }
      poly([[-1600, 262], [2000, 258], [2000, 900], [-1600, 900]], N ? 'rgba(20,14,34,.25)' : 'rgba(150,104,60,.2)');
    });
  };
  const yard = (mode) => ({ s, now, p }) => {
    const v = cam(p, now), b = Math.sin(now * 1.5) * 0.02, tk = Math.sin(now * 3) * 4 * p.talk; yardBg(v, now, mode === 'feast' ? 'night' : mode === 'dawn' || mode === 'stone' ? 'dawn' : 'day');
    lens(v, 1, () => {
      if (mode === 'day') {
        table(250, 420, 206); shear(440, 236, now, 'man2', 1); wool(500, 246, 0.9);
        const w = lerp(150, 196, ramp(s, 1, 3) * p.talk); person('abigail', 98, 246, { nod: 0.05 + b, h1: [15, -50], h2: [11, -47] });
        person('nabal', 236, 248, { k: 1.1, face: -1, lean: -0.04 + 0.12 * p.talk, h1: [lerp(12, 32, p.talk), lerp(-46, -76, p.talk) + tk] }); if (p.talk > 0.02) { person('lad', w - 6, 250, { nod: 0.36 * p.talk, lean: 0.1 * p.talk, step: w < 194 && p.talk > 0.1 ? now * 5 : null }); }
      }
      if (mode === 'ten') {
        table(-4, 122, 210); shear(-70, 238, now * (1 - p.talk), 'man2', 1); person('lad', 76, 238, { nod: 0.1, h1: [14, -50] });
        const G = p.go; person('nabal', 150, 250, { k: 1.12, lean: -0.05, nod: p.z > 2.2 && p.cy > 190 ? 0.3 : 0.02 + b, h1: p.talk > 0.4 ? [-18, -58 + tk] : G > 0.3 ? [28, -66] : [15, -50], h2: [-8, -44] });
        TEN.map((q, n) => [q, n]).sort((a, c) => (c[1] % 2) - (a[1] % 2)).forEach(([q, n]) => { const x = 236 + n * 24 + G * (180 + n * 10), y = 250 - (n % 2) * 13, go = G > 0.04 && G < 0.98; person(q, x, y, { face: G > 0.04 ? 1 : -1, step: go ? now * 6 + n : null, nod: G > 0.04 ? 0.2 : 0.04 + b, h1: G < 0.04 && !n ? [18, -52] : undefined }); }); if (p.z > 1.6 || G > 0.04) dust(260, now, 0.12);
      }
      if (mode === 'tell') {
        // 揉面的、玩羊毛的孩子；远一点，拿八在桌边笑
        const kd = Math.sin(now * 2.6); person('maid', 214, 240, { lean: 0.42 + kd * 0.06, h1: [30, -34 + kd * 2], h2: [26, -34 + kd * 2] }); box(228, 210, 44, 5, '#8a5a3a', 1); for (const x of [232, 266]) limb([[x, 214], [x, 240]], '#6b4530', 4); oval(247, 207, 14, 6, '#f1dfb8');
        wool(320, 244, 1.05); person('child', 306, 222, { k: 0.56, h1: [20, -84 + kd * 8], h2: [-14, -80 - kd * 8], lean: 0.2 * kd }); person('girl', 336, 232 - Math.abs(kd) * 5, { k: 0.52, face: -1, h1: [18, -86], h2: [-12, -84], lean: -0.15 * kd }); person('child', 368, 248, { k: 0.5, face: -1, step: now * 6, h1: [22, -64] });
        table(410, 560, 208); const la = Math.sin(now * 5) * 0.05; person('nabal', 440, 240, { k: 1.05, lean: -0.16 + la, nod: -0.2, h1: [26, -72], h2: [8, -44] }); jar(470, 178, 0.45, '#c9a26a'); person('man2', 496, 240, { face: -1, lean: 0.05 - la, h1: [20, -58] }); person('man', 532, 242, { face: -1, h1: [18, -54] });
        const x = lerp(210, 164, ramp(s, 0, 1.6)); const run = p.talk < 0.1 && p.cx < 160; person('abigail', 112, 248, { nod: p.talk > 0.4 ? 0.1 : 0 + b, h1: p.talk > 0.4 ? [12, -64] : [15, -48] }); person('lad', run ? x : 164, 250, { face: -1, lean: 0.12, step: run && x > 165 ? now * 8 : null, h1: [lerp(12, 26, p.talk), lerp(-46, -62, p.talk) + tk] });
      }
      if (mode === 'feast') {
        const la = Math.sin(now * 2.4) * 0.06; for (const x of [150, 420]) { limb([[x, 216], [x, 122]], '#5f3d2b', 5); oil(x, 121, 1.5, now); }
        person('man', 214, 232, { nod: 0.05, h1: [18, -60 + la * 60] }); person('nabal', 268, 236, { k: 1.16, lean: -0.1 + la, nod: 0.16 + la, h1: [26, -80 - la * 40], h2: [-22, -56] }); jar(298, 236 - 86 - la * 46, 0.5, '#d9a94a'); person('man2', 322, 232, { face: -1, h1: [18, -76] }); person('brother2', 366, 234, { face: -1, lean: 0.1, h1: [14, -46] });
        table(186, 400, 210); oil(236, 206, 1, now); oil(340, 206, 1, now); person('lad', 440, 246, { face: -1, h1: [22, -54], h2: [18, -52] }); bread(418, 190); bread(418, 185);
        person('abigail', 84, 248, { h1: [15, -48], h2: [11, -46], nod: 0.04 + b }); 
      }
      if (mode === 'dawn') {
        S.well(300, 240, 1.1); const q = Math.sin(now * 1.4); person('man', 262, 246, { lean: 0.2 + q * 0.06, h1: [32, -44 + q * 8], h2: [28, -50 + q * 8] }); limb([[294, 202 + q * 8], [296, 216]], '#8a6a44', 1.8); person('man2', 350, 246, { face: -1, h1: [10, -86], lean: -0.05 }); person('lad', 392, 250, { step: now * 5, h1: [8, -44] });
        wool(190, 248, 0.95); person('child', 178, 226, { k: 0.56, h1: [20, -84 + q * 8], h2: [-14, -80] }); person('girl', 206, 234 - Math.abs(q) * 5, { k: 0.52, face: -1, h1: [18, -86], h2: [-12, -84] }); person('abigail', 92, 248, { nod: b, h1: [14, -50] });
      }
      if (mode === 'stone' || mode === 'empty') {
        table(286, 420, 212, 0); if (mode === 'stone') { jar(330, 210, 0.7, '#a8543a'); put(376, 206, 0.6, () => jar(0, 12, 1, '#c9a26a'), 1.5); bread(306, 206); } box(232, 228, 44, 7, '#7a5238', 2); for (const x of [238, 270]) limb([[x, 234], [x, 252]], '#5f3d2b', 4); box(132, 228, 44, 7, '#7a5238', 2); for (const x of [138, 170]) limb([[x, 234], [x, 252]], '#5f3d2b', 4);
        if (mode === 'stone') { person('abigail', 156, 252, { sit: 1, seat: 26, lean: 0.06, h1: p.talk > 0.3 ? [28, -56 + tk] : [20, -40], h2: [18, -38] }); const o = { k: 1.08, face: -1, sit: 1, seat: 24, lean: 0.1, nod: 0.18 + (1 - p.grey) * b, h1: [21, -38], h2: [18, -34] }; person('nabal', 254, 252, o); if (p.grey > 0.01) person('nabalstone', 254, 252, { ...o, a: p.grey }); }
        else { jar(248, 254, 0.01); put(262, 250, 0.7, () => { limb([[0, 0], [22, 2]], '#c9a26a', 9); oval(24, 2, 4, 6, '#7a5238'); }); person('abigail', 96, 248, { nod: 0.22 + b, h1: [15, -48], h2: [11, -46] }); }
      }
      if (mode === 'ask') {
        const d = p.bow, sB = ramp(d, 0.05, 0.5), q = ramp(d, 0.4, 1); wool(20, 250, 0.7); person('m1', 252, 250, { face: -1, h1: [22, -52] }); sword(252, 250, -1); person('m2', 292, 246, { face: -1 }); sword(292, 246, -1); person('m3', 330, 250, { face: -1 }); sword(330, 250, -1);
        person('maid', 74, 244, { nod: 0.05 }); person('maid2', 40, 246, {}); person('abigail', 150, 250, { sit: sB, seat: 15, lean: 1.5 * q, nod: 0.05 + 0.55 * q, h1: q > 0.3 ? [lerp(20, 44, q), lerp(-30, -5, q)] : [15, -50], h2: q > 0.3 ? [lerp(18, 38, q), lerp(-26, -5, q)] : [11, -47] });
      }
    });
  };

  /** 山路：亚比该在左，大卫和四百个人在右 */
  const road = ({ s, now, p }) => {
    const v = cam(p, now), b = Math.sin(now * 1.5) * 0.02; sky('dusk', v, now, { sun: [118, 118, 20], hills: ['#8a5f80', '#75506f'] });
    lens(v, 0.7, () => { poly([[-1600, 226], [-420, 60], [-160, 40], [40, 170], [110, 226]], '#7d5a62'); poly([[300, 226], [420, 130], [620, 30], [900, 60], [1700, 226]], '#7d5a62'); });
    lens(v, 1, () => {
      flat(214, '#a87456'); poly([[270, 216], [360, 196], [620, 96], [900, 60], [2000, 40], [2000, 240], [270, 230]], '#9a6850'); poly([[-1600, 228], [300, 226], [620, 120], [640, 150], [420, 268], [-1600, 274]], '#d3a07a'); for (const [x, y, k] of [[-120, 226, 1.3], [60, 222, 0.8]]) rock(x, y, k, '#94705e', '#785848'); bush(156, 224, 0.8, '#7d7a52');
      const T = p.turn, tw = T > 0.04 && T < 0.98, sh = T * 60, mf = T > 0.04 ? 1 : -1;
      for (let n = 0; n < 90; n++) mini(388 + (n % 30) * 8 + RN[n] * 4 + sh * 0.6, 198 + Math.floor(n / 30) * 9 - (n % 30) * 2.9 + (tw ? Math.abs(Math.sin(now * 6 + n)) * 1.6 : 0), 1.15 + Math.floor(n / 30) * 0.12, n);
      // 驴和仆人
      const a = p.ab, gx = lerp(-150, 0, p.gift), walk = a > 0.03 && a < 0.97, led = p.gift > 0.03 && p.gift < 0.97;
      for (let n = 0; n < 3; n++) { const x = 60 - n * 78 + gx; donkey(x, 248 - (n % 2) * 6, 1.2, now + n, { load: 1, go: led }); pile(x - 2, 196 - (n % 2) * 6, 0.8); person(n % 2 ? 'lad' : 'servant', x + 42, 250 - (n % 2) * 6, { step: led ? now * 6 + n : null, h1: [-10, -56], nod: 0.1 }); }
      const down = ramp(p.bow, 0.06, 0.3);
      // 前排
      TEN.slice(0, 5).forEach((q, n) => { const x = 318 + n * 35 + sh * 1.6, y = 246 + (n % 2) * 8; person(q, x, y, { face: mf, step: tw ? now * 6 + n : null, nod: 0.03 + b * (n % 2 ? 1 : -1), h1: guardUp(n, Math.max(p.loose, T)) }); sword(x, y, mf); });
      const kd = p.look * 0.42, dx = 262 + T * 100; person('david', dx, 252, { k: 1.07, face: mf, step: tw ? now * 6 : null, lean: 0.08 * p.look + 0.1 * p.give, nod: kd + 0.12 * p.bow * (1 - T) + b, h1: p.give > 0.3 ? [30, -56] : p.hand > 0.3 ? [28, -62 + Math.sin(now * 2) * 2] : p.look > 0.4 ? [17, -44] : [13, lerp(-54, -40, T)], h2: p.give > 0.3 ? [27, -52] : [-4, -41] }); sword(dx, 252, mf, 1.07);
      // 亚比该：骑着来，下驴，伏下，抬头，站起
      const sx = 172; if (down < 0.5) { rider(lerp(-60, 128, a), 250, now, walk); } else {
        donkey(82, 238, 1.3, now, {}); const lo = ramp(p.bow, 0.3, 0.95) * (1 - p.up), st = p.stand, B = ramp(lo, 0.25, 1); person('abigail', sx + 18 * st, 252, { sit: (1 - st) * Math.max(ramp(p.bow, 0.25, 0.6), 0), seat: 15, lean: 1.5 * B + 0.04, nod: 0.55 * B - 0.16 * p.up * (1 - st) + b, h1: B > 0.3 ? [lerp(22, 44, B), lerp(-30, -5, B)] : p.give > 0.3 ? [31, -52] : st > 0.5 ? [15, -50] : [24, -46 + Math.sin(now * 2) * 2], h2: B > 0.3 ? [lerp(18, 38, B), lerp(-26, -5, B)] : p.give > 0.3 ? [27, -50] : st > 0.5 ? [11, -47] : [19, -38] });
        if (p.give > 0.3) { oval(226, 196, 15, 6, '#8a6442'); bread(221, 192); bread(231, 192); bread(226, 187); }
      }
      dust(264, now, 0.1);
    });
  };
  const campBg = (v, now, t = 'day') => { sky(t, v, now, { sun: t === 'dusk' ? [90, 126, 20] : [80, 38, 17], hills: t === 'dusk' ? ['#8a5f80', '#75506f'] : ['#b89a7a', '#a5845f'] }); lens(v, 0.75, () => { poly([[230, 226], [280, 90], [350, 60], [470, 40], [700, 70], [1700, 226]], '#a07c5c'); poly([[330, 226], [350, 150], [390, 130], [430, 150], [446, 226]], '#3d2b2c'); poly([[-1600, 226], [-500, 90], [-260, 110], [-120, 226]], '#a07c5c'); }); lens(v, 1, () => { flat(214, t === 'dusk' ? '#a87850' : '#cfa676'); tent(-30, 230, 1.1); tent(-190, 228, 1.2); for (const [x, y, k] of [[430, 236, 1.2], [510, 230, 0.9]]) rock(x, y, k); }); };

  return {
    yard: yard('day'), yardTen: yard('ten'), yardTell: yard('tell'), feast: yard('feast'), yardDawn: yard('dawn'), stone: yard('stone'), empty: yard('empty'), yardAsk: yard('ask'),
    road, roadTalk: road, roadUp: road, roadStand: road,
    /** 满山的羊，剪羊毛的人 */
    flock({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [96, 120, 21], hills: ['#a0889a', '#8f8a72'] }); lens(v, 0.6, () => { ridge(190, 62, '#9aa06c', 0.009, 2); for (let n = 0; n < 200; n++) { const x = -300 + RN[n] * 1040, top = 190 - 62 * (0.6 + 0.4 * Math.sin(x * 0.009 + 2) + 0.22 * Math.sin(x * 0.0243 + 4)); oval(x, lerp(top + 5, 214, RN[n + 100]), 4, 2.8, n % 4 ? '#f6efdf' : '#8a6a52'); } });
      lens(v, 1, () => { flat(212, '#b9b06e'); for (let n = 0; n < 15; n++) sheep(-190 + n * 27 + RN[n] * 14, 224 + (n % 3) * 13, 0.85 + (n % 3) * 0.12, now + n, n % 5 === 2 ? '#8a6a52' : '#f4eddd', n % 2 ? 1 : -1, n % 3 ? 1 : 0); shear(256, 246, now, 'man', 0); shear(334, 242, now, 'man2', 2); wool(430, 250, 1); for (let n = 0; n < 5; n++) sheep(490 + n * 34, 236 + (n % 2) * 12, 0.95, now + n, '#f4eddd', -1, n % 2); });
    },
    /** 多年以前：老先知把油倒在少年头上 */
    anoint({ s, now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [310, 116, 20], hills: ['#8f6a78', '#7a5a62'] }); lens(v, 1, () => { flat(216, '#a88a5c'); house(20, 226, 1.8); person('brother2', 300, 240, { face: -1, nod: 0.05 }); person('reuben', 334, 242, { face: -1 }); person('elder', 368, 240, { face: -1 });
        const u = ramp(s, 1, 2.6); person('davidboy', 214, 250, { k: 0.86, face: -1, sit: 1, seat: 15, nod: 0.3, h1: [18, -22], h2: [14, -20] }); person('samuel', 156, 250, { k: 1.04, lean: 0.12, h1: [46, -92 + u * 4], h2: [14, -48] }); put(206, 158, 1, () => { g.beginPath(); g.moveTo(-14, -8); g.quadraticCurveTo(4, -12, 12, 4); g.lineTo(5, 7); g.quadraticCurveTo(0, -1, -14, 1); g.closePath(); g.fillStyle = '#e6d6b0'; g.fill(); limb([[5, 7], [12, 4]], '#a56a2a', 2.6); }, -0.1);
        if (u > 0.3) { limb([[215, 165], [214, 183]], '#f7d271', 3); glow(214, 192, 50, 0.7 * u); for (let n = 0; n < 4; n++) { const q = (now * 0.9 + n / 4) % 1; oval(210 + n * 3, 170 + q * 24, 1.6, 2.8, '#ffe9a8'); } } sheep(268, 252, 0.9, now, '#f4eddd', -1, 1); });
    },
    /** 旷野里的岩洞，六百个人 */
    hide({ now, p }) {
      const v = cam(p, now); campBg(v, now, 'dusk'); lens(v, 1, () => { for (let n = 0; n < 60; n++) mini(-150 + (n % 20) * 34 + RN[n] * 16, 228 + Math.floor(n / 20) * 6, 1.5, n); blaze(228, 252, 20, 20, now); limb([[196, 252], [208, 222], [248, 222], [260, 252]], '#5f3d2b', 3); poly([[214, 224], [242, 224], [237, 238], [219, 238]], '#3a2c30'); person('m1', 184, 254, { sit: 1, seat: 12, legs: 'cross', nod: 0.3, h1: [20, -22] }); person('m4', 276, 254, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.3, h1: [20, -22] }); person('m3', 312, 252, { face: -1, sit: 1, seat: 12, nod: 0.24 }); person('david', 128, 250, { k: 1.06, nod: 0.06, h1: [14, -48] }); sword(128, 250, 1, 1.06); person('m2', 78, 248, { nod: 0.1 }); });
    },
    camp({ now, p }) {
      const v = cam(p, now), tk = Math.sin(now * 2.2) * 3 * p.talk; campBg(v, now); lens(v, 1, () => { TEN.map((q, n) => [q, n]).sort((a, c) => (c[1] % 2) - (a[1] % 2)).forEach(([q, n]) => person(q, 226 - n * 23, 250 - (n % 2) * 13, { nod: 0.02 + Math.sin(now * 1.2 + n) * 0.02 })); person('david', 284, 252, { k: 1.07, face: -1, lean: 0.06, h1: [lerp(16, 32, p.talk), lerp(-48, -62, p.talk) + tk], h2: [12, -46] }); person('m4', 350, 246, { face: -1, sit: 1, seat: 12, legs: 'cross' }); });
    },
    /** 空着手回来；佩刀 */
    campBack({ s, now, p }) {
      const v = cam(p, now), G = p.gird, up = ramp(s, 3.2, 4.8) * (G > 0.4 ? 1 : 0); campBg(v, now); lens(v, 1, () => { TEN.slice(0, 4).forEach((q, n) => { const x = 190 - n * 38, y = 250 - (n % 2) * 8; person(q, x, y, { nod: 0.12 * (1 - up), h1: up > 0.5 ? [14, -54] : [24, -44], h2: up > 0.5 ? undefined : [18, -40] }); if (up > 0.5) sword(x, y, 1); });
        person('david', 268, 252, { k: 1.07, face: -1, nod: 0.04, h1: [14, lerp(-46, -56, G)] }); if (G > 0.5) sword(268, 252, -1, 1.07); for (let n = 0; n < 3; n++) { person(['m3', 'm1', 'm4'][n], 322 + n * 36, 248 + (n % 2) * 6, { face: -1, h1: [14, up > 0.5 ? -54 : -44] }); if (up > 0.5) sword(322 + n * 36, 248 + (n % 2) * 6, -1); } });
    },
    /** 四百个人上山 */
    march({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 34, 17], hills: ['#b89a7a', '#a5845f'] }); lens(v, 0.7, () => poly([[-1600, 226], [-100, 226], [190, 90], [420, 30], [800, 10], [1800, 60], [1800, 400], [-1600, 400]], '#a5845f'));
      lens(v, 1, () => { poly([[-1600, 262], [-60, 250], [180, 226], [420, 170], [800, 110], [2000, 60], [2000, 1200], [-1600, 1200]], '#cfa676'); const Y = (x) => (x < 180 ? lerp(250, 226, (x + 60) / 240) : x < 420 ? lerp(226, 170, (x - 180) / 240) : lerp(170, 110, (x - 420) / 380));
        for (let n = 0; n < 72; n++) { const x = -330 + ((n * 14 + now * 9) % 620); mini(x, Y(x) + 6 + (n % 3) * 8 - Math.abs(Math.sin(now * 6 + n)) * 1.6, 2.2, n); }
        TEN.slice(0, 4).forEach((q, n) => { const x = 286 - n * 36, y = Y(x) + 26; person(q, x, y, { k: 0.92, lean: 0.12, step: now * 6 + n, h1: [14, -52] }); sword(x, y, 1, 0.92); }); person('david', 334, Y(334) + 26, { lean: 0.14, step: now * 6, h1: [14, -54] }); sword(334, Y(334) + 26, 1); dust(262, now, 0.18); });
    },
    /** 放羊的季节：大卫的人就住在旁边 */
    graze({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [300, 34, 18], hills: ['#b4ad84', '#a39a6c'] }); lens(v, 1, () => { flat(212, '#c0ae6e'); tent(330, 226, 0.9); for (let n = 0; n < 13; n++) sheep(20 + n * 19 + RN[n] * 8, 226 + (n % 3) * 13, 0.9, now + n, n % 5 === 3 ? '#8a6a52' : '#f4eddd', n % 2 ? 1 : -1, n % 3 ? 1 : 0); person('lad', 134, 248, { h1: [18, -58] }); S.staff(152, 248, 88, 1); person('m2', 300, 252, { h1: [14, -50] }); sword(300, 252, 1); person('m1', 30, 246, { face: -1, h1: [14, -52] }); sword(30, 246, -1); person('m3', 372, 248, {}); sword(372, 248, 1); bush(420, 226, 1.1); });
    },
    /** 夜里：羊睡了，他们的脸朝着外面 */
    guard({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [86, 40, 13], hills: ['#2c3158', '#232748'] }); lens(v, 1, () => { flat(212, '#3f3a4c'); glow(200, 236, 190, 0.5, '255,170,90'); for (let n = 0; n < 12; n++) { const x = 116 + (n % 6) * 34, y = 230 + Math.floor(n / 6) * 26; if (Math.abs(x - 201) < 20 && n > 5) continue; put(x, y, 1, () => { oval(0, -7, 15, 8, '#d6c8b4'); oval(-5, -10, 8, 6, '#e6dac6'); oval(14, -5, 5, 4, '#6a5346'); }, 0, n % 2 ? 1 : -1); } blaze(200, 246, 24, 28, now);
        for (const [q, x, y, f] of [['m3', 62, 254, -1], ['m1', 24, 244, -1], ['m2', 336, 254, 1], ['m4', 378, 244, 1]]) { person(q, x, y, { face: f, sit: 1, seat: 14, nod: Math.sin(now * 0.7 + x) * 0.05, h1: [18, -40], h2: [14, -34], rim: 0.35, rimC: '255,180,100' }); limb([[x + f * 8, y - 40], [x + f * 40, y - 22]], '#c9ced2', 3); limb([[x + f * 6, y - 44], [x + f * 12, y - 34]], '#c9a26a', 3); } });
    },
    /** 仓房；门外的驴 */
    store({ now, p }) {
      const v = cam(p, now), L1 = p.load; S.wash(['#8a6648', '#a98258']); lens(v, 1, () => { for (let i = 0; i < 24; i++) box(-420 + RN[i] * 640, 10 + RN[i + 30] * 190, 28, 3.4, 'rgba(50,30,30,.15)', 1); flat(220, '#8f6a4a'); box(222, 40, 1400, 180, '#a9cdd4'); box(222, 150, 1400, 70, '#c3b67c'); box(222, 214, 1400, 900, '#d3b07c'); box(212, 30, 14, 190, '#6b4a34'); box(-1500, -400, 3400, 442, '#6b4a34'); box(222, 40, 1400, 4, '#4f3527');
        for (const y of [104, 152]) { box(-40, y, 176, 6, '#6b4530', 1); for (let n = 0; n < 5; n++) if (y < 120) jar(-20 + n * 34, y, 0.8, n % 2 ? '#c2713f' : '#a8543a'); else if (n % 2) pile(-20 + n * 34, y - 4, 0.75); else for (let q = 0; q < 6; q++) oval(-28 + n * 34 + (q % 3) * 7, y - 4 - Math.floor(q / 3) * 6, 4, 4, '#6d3f5a'); }
        for (let n = 0; n < 3; n++) { const x = 306 + n * 92; donkey(x, 246 - (n % 2) * 6, 1.25, now + n, { load: L1 > 0.3 || n > 0 }); if (L1 > 0.3 || n > 0) { pile(x - 2, 192 - (n % 2) * 6, 0.85); oval(x - 20, 212 - (n % 2) * 6, 11, 14, '#7d4636'); } }
        const q = Math.sin(now * 1.6) * 2; person('lad', L1 > 0.3 ? 262 : 196, 250, { face: L1 > 0.3 ? 1 : -1, h1: L1 > 0.3 ? [34, -58 + q] : [26, -50], h2: [22, -46] }); person('abigail', lerp(122, 186, L1), 250, { step: L1 > 0.04 && L1 < 0.96 ? now * 6 : null, h1: [30, -54 + q], h2: [26, -48 + q] }); if (L1 < 0.05) { oval(159, 197, 17, 6, '#8a6442'); pile(159, 191, 0.8); }
        if (L1 < 0.6) { for (const x of [50, 78]) { oval(x, 238, 15, 18, '#7d4636'); limb([[x - 4, 220], [x + 5, 214]], '#5f3428', 6); } oval(12, 242, 20, 13, '#d9c08c'); oval(12, 232, 13, 4, '#e6bd58'); } });
    },
    /** 两面山坡：中间的山嘴把两边遮住 */
    hill({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [204, 90, 20], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => { poly([[-1600, 40], [-260, 40], [-60, 78], [150, 250], [250, 250], [470, 70], [660, 30], [2000, 20], [2000, 1200], [-1600, 1200]], '#a87456'); const l = (t) => [lerp(-60, 150, t), lerp(78, 250, t)], r = (t) => [lerp(250, 470, t), lerp(250, 70, t)]; limb([[-260, 42], l(0), l(1), [200, 258], r(0), r(1), [660, 32]], '#d3a07a', 12);
        for (let n = 0; n < 60; n++) { const t = 1.32 - u * 1.2 + (n % 30) * 0.026, q = t < 1 ? r(t) : [lerp(470, 660, (t - 1) * 1.16), lerp(70, 30, cl((t - 1) * 1.16))]; mini(q[0] + (n > 29 ? 5 : 0), q[1] - 1 + (n > 29 ? 5 : 0) - Math.abs(Math.sin(now * 6 + n)), 1.2, n); }
        poly([[120, 262], [176, 150], [206, 128], [236, 156], [286, 262]], '#8f5f4c'); poly([[206, 128], [236, 156], [286, 262], [214, 262]], '#7a5042');
        for (let n = 0; n < 4; n++) { const t = Math.max(-0.2, u * 1.2 - (n ? n * 0.13 - 0.13 : 0.46)), q = t >= 0 ? l(t) : [lerp(-60, -260, -t * 2), lerp(78, 42, -t * 2)]; if (n) { donkey(q[0], q[1] + 2, 0.4, now + n, { load: 1, go: 1 }); } else rider(q[0], q[1] + 2, now, 1, 1, 0.4); } });
    },
    /** 大卫走在前头，咬着牙说的话 */
    oath({ now, p }) {
      const v = cam(p, now), X = (x) => ((((x + now * 22) % 900) + 900) % 900) - 300; sky('dusk', v, now, { sun: [330, 100, 18], hills: ['#8a5f80', '#75506f'] }); lens(v, 1, () => { flat(214, '#a87456'); poly([[-1600, 232], [2000, 226], [2000, 272], [-1600, 276]], '#d3a07a'); for (let n = 0; n < 6; n++) rock(X(n * 150), 224, 0.6 + RN[n] * 0.7, '#94705e', '#785848'); for (let n = 0; n < 36; n++) mini(430 + (n % 12) * 24, 232 + Math.floor(n / 12) * 8 - Math.abs(Math.sin(now * 6 + n)) * 1.6, 2.4, n);
        TEN.slice(0, 5).forEach((q, n) => { const x = 262 + n * 38, y = 250 - (n % 2) * 8; person(q, x, y, { face: -1, step: now * 6 + n * 1.3, lean: 0.08, h1: [14, -53] }); sword(x, y, -1); }); person('david', 200, 252, { k: 1.07, face: -1, step: now * 6, lean: 0.12, h1: [13, -54], h2: [30, -58 + Math.sin(now * 3) * 3] }); sword(200, 252, -1, 1.07); dust(262, now, 0.2); });
    },
    /** 把最要紧的东西一层一层包好 */
    bundle({ s, now, p }) {
      const v = cam(p, now); S.wash(['#4a3140', '#7a4f4a']); lens(v, 1, () => { flat(206, '#8a5a3a'); box(-1500, 206, 3400, 5, '#b07a50'); glow(200, 200, 170, 0.45); const f = [1.2, 2, 2.8, 3.6].map((t) => ramp(s, t, t + 1)), C = ['#4f8f6f', '#5fa381', '#458063', '#6cb18e'];
        poly([[200, 196], [320, 226], [200, 262], [80, 226]], '#3a6f55'); const it = 1 - f[3]; if (it > 0.02) { glow(200, 222, 70, 0.8 * it); box(182, 212, 36, 20, '#c98a3c', 4); box(182, 212, 36, 7, '#f0c46a', 3); limb([[200, 212], [200, 232]], '#f0c46a', 3); }
        const fl = [[[80, 226], [142, 204], [146, 248], [232, 224]], [[320, 226], [256, 204], [254, 248], [168, 222]], [[200, 196], [140, 210], [260, 210], [200, 244]], [[200, 262], [146, 246], [254, 246], [200, 204]]]; fl.forEach(([o, a, b, to], n) => { const t = f[n]; if (t > 0.01) poly([a, [lerp(o[0], to[0], t), lerp(o[1], to[1], t) - Math.sin(Math.PI * t) * 34], b], C[n]); });
        if (f[3] > 0.6) { oval(200, 226, 56, 24, '#4f8f6f'); poly([[146, 224], [200, 200], [254, 224], [200, 236]], '#6cb18e'); limb([[146, 228], [200, 238], [254, 228]], '#f0c46a', 4); limb([[200, 238], [186, 216]], '#f0c46a', 4); limb([[200, 238], [214, 216]], '#f0c46a', 4); }
        const q = Math.sin(now * 2.4) * 6 * (1 - f[3]); for (const d of [-1, 1]) { limb([[200 + d * 190, 300], [200 + d * 128, 252]], '#4f8f6f', 30); limb([[200 + d * 132, 255], [200 + d * (74 + q * d), 232]], '#ad7449', 15); oval(200 + d * (70 + q * d), 230, 11, 8, '#ad7449'); limb([[200 + d * 134, 256], [200 + d * 126, 251]], '#e8cf9a', 18); } });
    },
    /** 皮兜抡起来，石头飞出去 */
    sling({ s, now, p }) {
      const v = cam(p, now), out = ramp(s, 3.6, 5.2), t = s < 3.6 ? s * 6.5 : 3.6 * 6.5 + (s - 3.6) * 1.5; sky('dawn', v, now, { sun: [90, 150, 20], hills: ['#a0788a', '#8c6a72'], y: 236 }); lens(v, 1, () => { flat(250, '#8c6a52'); limb([[120, 330], [146, 232]], '#c9a46a', 34); limb([[146, 236], [172, 154]], '#b57c55', 18); limb([[142, 246], [150, 222]], '#e8cf9a', 26); oval(173, 148, 13, 12, '#b57c55'); const R = 74, ex = 174 + Math.cos(t) * R, ey = 142 + Math.sin(t) * R * 0.62; if (s < 3.8) for (let n = 1; n < 9; n++) { const q = t - n * 0.13; oval(174 + Math.cos(q) * R, 142 + Math.sin(q) * R * 0.62, 7 - n * 0.6, 7 - n * 0.6, `rgba(255,236,200,${0.26 - n * 0.028})`); } const px = out > 0 ? 174 + 60 : ex, py = out > 0 ? 180 : ey; limb([[174, 146], [px, py]], '#5f3d2b', 3); limb([[176, 150], [px + 5, py + 5]], '#5f3d2b', 2); oval(px, py, 11, 8, '#7a4f34', t); if (out <= 0) oval(px, py - 2, 7, 6, '#d8d0c4'); else if (out < 0.99) { const x = lerp(210, 560, out), y = lerp(110, 20, out); limb([[x - 60, y + 15], [x - 12, y + 3]], 'rgba(255,240,210,.5)', 4); oval(x, y, 8 * (1 - out * 0.4), 7 * (1 - out * 0.4), '#d8d0c4'); } });
    },
    /** 山谷里：少年和巨人 */
    valley({ now, p }) {
      const v = cam(p, now); sky('noon', v, now, { sun: [204, 30, 17], hills: ['#a9a47c', '#98906a'] }); lens(v, 0.7, () => { poly([[-1600, 226], [-500, 96], [-60, 130], [90, 226]], '#8f9464'); poly([[300, 226], [420, 130], [700, 90], [1800, 226]], '#8f9464'); for (let n = 0; n < 26; n++) { mini(-190 + n * 9, 160 + RN[n] * 10 + (n > 12 ? (n - 12) * 3.4 : 0), 1, n); S.soldier(430 + n * 11, 176 - n * 1.6 + RN[n] * 8, 0.95, '#8c3a34', '#a0653f'); } });
      lens(v, 1, () => { flat(218, '#c0b074'); limb([[-1600, 262], [120, 258], [300, 262], [2000, 256]], '#7fb0b8', 9); for (let n = 0; n < 9; n++) oval(66 + n * 15, 260 + (n % 3) * 4, 5, 3, '#d8d0c4'); const t = now * 5; person('davidboy', 96, 248, { k: 0.84, h1: [15, -84], h2: [16, -48] }); limb([[108, 176], [108 + Math.cos(t) * 26, 168 + Math.sin(t) * 13]], '#5f3d2b', 2.4); oval(108 + Math.cos(t) * 26, 168 + Math.sin(t) * 13, 5, 4, '#7a4f34'); person('goliath', 316, 250, { k: 1.62, face: -1, h1: [24, -56], h2: [-6, -42], nod: 0.18 }); helm(316, 250, 1.62, 0.18); limb([[277, 250], [277, 20]], '#6b4530', 6); poly([[269, 24], [277, -8], [285, 24]], '#c9ced2'); });
    },
    /** 有一天，他坐在百姓面前；身后的路上什么也没有躺着 */
    leader({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [200, 92, 24], hills: ['#a0788a', '#8c6a72'] }); lens(v, 1, () => { flat(216, '#d3b07c'); glow(200, 150, 200, 0.5); poly([[120, 246], [280, 246], [300, 262], [100, 262]], '#b99b70'); poly([[136, 232], [264, 232], [280, 246], [120, 246]], '#d8bd92'); box(176, 150, 48, 84, '#8a4a3a', 5); box(170, 144, 60, 8, '#e0b060', 3); person('davidking', 196, 236, { k: 1.12, sit: 1, seat: 24, h1: [22, -40], h2: [18, -36], nod: 0.05 }); for (let n = 0; n < 7; n++) { const d = n % 2 ? 1 : -1, x = 200 + d * (100 + Math.floor(n / 2) * 42); person(['man', 'woman', 'elder', 'man2', 'woman2', 'brother', 'child'][n], x, 254 - (n % 3) * 5, { k: n === 6 ? 0.6 : 1, face: -d, nod: 0.14, h1: n < 3 ? [20, -70] : undefined }); } });
    },
    /** 消息传到旷野 */
    news({ now, p }) {
      const v = cam(p, now); campBg(v, now, 'dusk'); lens(v, 1, () => { person('man2', 150, 250, { h1: [28, -58 + Math.sin(now * 2) * 3] }); person('david', 254, 252, { k: 1.07, face: -1, nod: -0.16, h1: [18, -72], h2: [14, -68] }); for (const [q, x, f] of [['m1', 308, -1], ['m2', 344, -1], ['m3', 96, 1]]) person(q, x, 248, { face: f }); });
    },
    /** 离开：院子在后面，旷野在前面 */
    away({ now, p }) {
      const v = cam(p, now), u = p.u, x = lerp(100, 290, u); sky('dawn', v, now, { sun: [330, 122, 22], hills: ['#a0788a', '#8c6a72'] }); lens(v, 0.8, () => { house(20, 222, 1.5); house(-60, 224, 1.8); for (let n = 0; n < 22; n++) oval(-160 + RN[n] * 300, 214 + RN[n + 9] * 12, 4, 2.8, '#f6efdf'); tent(560, 220, 0.5); tent(610, 222, 0.42); });
      lens(v, 1, () => { flat(214, '#cfa676'); poly([[-1600, 236], [2000, 230], [2000, 268], [-1600, 276]], '#e2c090'); for (const [q, w, k] of [[420, 226, 1], [500, 222, 0.7]]) rock(q, w, k); bush(360, 226, 0.7); rider(x, 252, now, 1); ['maid', 'maid2', 'woman', 'woman2', 'maid'].forEach((q, n) => person(q, x - 62 - n * 32, 252 - (n % 2) * 7, { k: 0.96, step: now * 5.6 + n * 1.2, h1: n % 2 ? [16, -46] : undefined })); person('m1', x + 78, 250, { step: now * 5.6 }); person('m2', x + 112, 246, { step: now * 5.6 + 1 }); dust(264, now, 0.14); });
    },
    /** 扫罗把女儿给了别人 */
    michal({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 1.4, 5.4); S.wash(['#4a3040', '#7a4f4c']); lens(v, 1, () => { for (let i = 0; i < 20; i++) box(-420 + RN[i] * 1240, 20 + RN[i + 30] * 170, 28, 3.4, 'rgba(30,16,24,.18)', 1); flat(220, '#5f3d42'); box(296, 84, 70, 138, '#f0c890', 3); glow(331, 160, 110, 0.45); for (const x of [40, 250]) { box(x, 30, 16, 192, '#8f6a5a'); box(x - 5, 26, 26, 8, '#b58a6a', 2); } person('saul', 110, 250, { k: 1.1, h1: [38, -66] }); const x = lerp(176, 258, u); person('michal', x, 250, { step: u > 0.03 && u < 0.97 ? now * 5 : null, nod: 0.34, h1: [14, -46], h2: [10, -44] }); person('palti', x + 46, 250, { face: u > 0.03 ? 1 : -1, step: u > 0.03 && u < 0.97 ? now * 5 : null }); });
    },
    /** 夜里，有人跑来告诉扫罗 */
    throne({ s, now, p }) {
      const v = cam(p, now), u = ramp(s, 1.4, 4.2); S.wash(['#1c1a34', '#3a2f4a']); lens(v, 1, () => { flat(220, '#2f2639'); box(290, 80, 76, 142, '#101534', 3); for (let i = 0; i < 9; i++) oval(296 + RN[i] * 64, 90 + RN[i + 9] * 90, 1, 1, '#e6e8ff'); box(94, 128, 50, 100, '#5c2137', 5); box(88, 122, 62, 8, '#c9a04a', 3); poly([[76, 228], [180, 228], [196, 250], [60, 250]], '#463850'); oil(196, 176, 1.3, now); box(189, 178, 10, 58, '#5f3d2b', 1); person('saul', 112, 244, { k: 1.1, sit: 1, seat: 26, lean: 0.06 + 0.2 * u, h1: [26, -60], h2: [18, -40] }); limb([[142, 244], [142, 118]], '#6b4530', 3.6); limb([[142, 193], [142, 179]], '#c9a04a', 4.6); poly([[137, 122], [142, 100], [147, 122]], '#c9ced2'); const x = lerp(350, 244, u); person('brother', x, 250, { face: -1, step: u < 0.97 ? now * 8 : null, lean: 0.12 + 0.1 * u, h1: u > 0.9 ? [30, -56 + Math.sin(now * 3) * 3] : [18, -50] }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
