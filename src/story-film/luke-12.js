// 《路加福音》第 12 章，「讲成故事」的写法：一个揣着单子来争家产的人，听了盖更大仓房的故事、点着灯等主人的仆人，最后站在岔路口。
// 耶稣只画光。布景在 gospel-stage.js，仓房、夜里等门的屋子和比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? BASE[set], p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步；朝要去的那一边 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap1 = (n) => ((n % 1) + 1) % 1;
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const C0 = { cx: 200, cy: 150, z: 1 };

const { START, BEATS: ROWS } = visits({
  crowd: { ...C0, x: 20, list: 0, talk: 0, look: 0, arm: 0, hide: 0, west: 0, up: 0, turn: 0, more: 0 }, dough: { ...C0, u: 0 }, birds: { ...C0, u: 0 },
  barn: { ...C0, u: 0, plan: 0 }, count: { ...C0, u: 0, out: 0 }, yard: { ...C0, u: 0 },
  ravens: { ...C0, u: 0 }, night: { ...C0, u: 0 }, lily: { ...C0, u: 0 },
  hall: { ...C0, w: 0, open: 0, serve: 0 }, thief: { ...C0, u: 0 }, house: { ...C0, u: 0, bad: 0, back: 0 },
  fire: { ...C0, u: 0 }, family: { ...C0, u: 0 }, brothers: { ...C0 }, court: { ...C0, u: 0 }, fork: { ...C0 }, crossing: { ...C0, u: 0, fold: 0 },
}, [
  ['人聚了成千上万', 'crowd', 7, { x: 120, cx: 190, cy: 146, z: 0.95 }],
  ['单子上写的是父亲留下的田和羊', 'crowd', 6, { list: 1, cx: 126, cy: 168, z: 2.5 }],
  ['耶稣却先对门徒说话', 'crowd', 6, { list: 0, talk: 1, cx: 290, cy: 152, z: 1.45 }],
  ['一小块酵揉进一大盆面里', 'dough', 8, { u: 1, cx: 204, cy: 172, z: 1.7 }],
  ['他又说到害怕', 'crowd', 6, { cx: 332, cy: 158, z: 2 }],
  ['接着，他说的是麻雀', 'birds', 6, { cx: 200, cy: 156, z: 1.3 }],
  ['「可是在上帝面前，一只也没有被忘记', 'birds', 7, { u: 1, cx: 214, cy: 186, z: 2.7 }],
  ['往后，他们会因为他被带到官长面前', 'court', 7, { cx: 200, cy: 150, z: 1.15 }],
  ['怀里揣着单子的那个人，一句也没有', 'crowd', 5, { talk: 0.3, x: 168, cx: 176, cy: 160, z: 2.1 }, { x: 150 }],
  ['机会来了', 'crowd', 6, { arm: 1, list: 1, talk: 0, cx: 218, cy: 152, z: 1.5 }],
  ['周围的人都转过头来看他', 'crowd', 6, { look: 1, cx: 160, cy: 158, z: 1.75 }],
  ['耶稣讲了一个故事。「有一个富人', 'barn', 7, { u: 0.5, cx: 200, cy: 148, z: 0.95 }],
  ['麦子一车一车拉回来', 'barn', 7, { u: 1, cx: 240, cy: 160, z: 1.35 }],
  ['墙外站着几个拾麦穗的人', 'barn', 6, { cx: 20, cy: 160, z: 1.6 }],
  ['「我要这样办：把我的仓房拆了', 'barn', 7, { plan: 1, cx: 220, cy: 122, z: 0.86 }],
  ['那天晚上，他一个人坐在灯下', 'count', 8, { cx: 206, cy: 160, z: 1.6 }],
  ['灯火晃了一下', 'count', 4, { u: 0.5, cx: 232, cy: 176, z: 2.5 }],
  ['上帝对他说：「无知的人', 'count', 7, { u: 1, cx: 200, cy: 140, z: 1.1 }],
  ['天亮了，工人来到院子里', 'yard', 7, { u: 1, cx: 200, cy: 150, z: 1.12 }],
  ['拿单子的那个人低头不语', 'crowd', 6, { look: 0, arm: 0, cx: 168, cy: 172, z: 2.8 }],
  ['一群乌鸦从头顶飞过', 'ravens', 7, { u: 1, cx: 200, cy: 124, z: 1 }],
  ['半夜睡不着的人都知道', 'night', 7, { u: 1, cx: 190, cy: 176, z: 1.6 }],
  ['路边开着百合花', 'lily', 7, { cx: 186, cy: 186, z: 1.6 }],
  ['草今天还绿着，明天就拿去', 'lily', 6, { u: 1, cx: 296, cy: 176, z: 1.4 }],
  ['「你们这小小的一群，不要怕', 'crowd', 7, { list: 0, talk: 1, hide: 1, cx: 312, cy: 148, z: 1.3 }],
  ['主人赴婚宴去了', 'hall', 7, { cx: 200, cy: 150, z: 1.05 }],
  ['二更天了。有一个直打瞌睡', 'hall', 7, { w: 1, cx: 190, cy: 178, z: 2.1 }],
  ['三更天了，街上连狗都不叫', 'hall', 5, { w: 0.5, cx: 110, cy: 146, z: 1.3 }],
  ['有人敲门。只敲了一下', 'hall', 5, { open: 1, w: 0, cx: 76, cy: 158, z: 1.9 }],
  ['主人站在门口，看见满屋子的灯', 'hall', 6, { cx: 170, cy: 150, z: 1.12 }],
  ['仆人坐在主人的位子上', 'hall', 8, { serve: 1, cx: 226, cy: 166, z: 1.5 }],
  ['还有一种人来，是不敲门的', 'thief', 7, { u: 1, cx: 200, cy: 164, z: 1.4 }],
  ['彼得问：「主啊，你这个比喻', 'crowd', 5, { hide: 0, talk: 0.2, cx: 320, cy: 154, z: 2 }],
  ['耶稣没有说是谁，他讲了两个管家', 'house', 7, { u: 1, cx: 200, cy: 156, z: 1.25 }],
  ['另一个心里想', 'house', 7, { bad: 1, cx: 246, cy: 158, z: 1.6 }],
  ['杯子还在他手里，主人已经站在', 'house', 6, { back: 1, cx: 150, cy: 154, z: 1.2 }],
  ['「给谁的多，向谁要的也多', 'crowd', 6, { cx: 296, cy: 150, z: 1.6 }],
  ['「我来是要把火扔在地上', 'fire', 8, { u: 1, cx: 200, cy: 146, z: 1.05 }],
  ['「你们以为我来是要给地上带来和平吗', 'crowd', 6, { talk: 1, cx: 238, cy: 148, z: 1.15 }],
  ['一张饭桌，一家五个人', 'family', 8, { u: 1, cx: 190, cy: 152, z: 1.12 }],
  ['那个人想起了自己家里的饭桌', 'brothers', 6, { cx: 200, cy: 168, z: 1.5 }],
  ['耶稣又对众人说：「你们看见西边', 'crowd', 7, { west: 1, up: 1, talk: 0.5, cx: 170, cy: 116, z: 0.9 }],
  ['「你们知道分辨天地的脸色', 'crowd', 6, { west: 1, up: 0, talk: 1, cx: 220, cy: 152, z: 1.5 }],
  ['最后他说到打官司', 'fork', 6, { cx: 220, cy: 156, z: 1.25 }],
  ['要是一路僵到底，法官就把你', 'court', 7, { u: 1, cx: 190, cy: 152, z: 1.08 }],
  ['那个人听到了这一句', 'crowd', 5, { talk: 0, turn: 0.2, cx: 170, cy: 154, z: 2.6 }],
  ['人群的后面，路分成两条', 'crossing', 7, { cx: 200, cy: 142, z: 0.95 }],
  ['他把单子折了起来', 'crossing', 6, { fold: 1, cx: 150, cy: 172, z: 2.5 }],
  ['这时候，又有几个人从他身边', 'crossing', 7, { u: 1, cx: 190, cy: 152, z: 1.15 }],
]);
export const BEATS = ROWS;

const MORE = {
  heir: robe(FOLK.brother, '#5f8f9a', '#466f78', { sash: '#e0b860', hair: '#3a241c', beard: '#3a241c' }), bro: robe(FOLK.brother, '#a8703f', '#83542c', { sash: '#8fa07a', hair: '#3a241c', beard: '#3a241c' }),
  barnman: robe(FOLK.nabal, '#8f3f6a', '#6d2e50', { sash: '#f0b451', edge: '#f4cf7d', turban: '#e6c77a' }), work1: robe(FOLK.brother2, '#a89a6a', '#847850', { gown: 0 }), work2: robe(FOLK.man, '#7f8f9a', '#616f78', { gown: 0 }),
  lord: robe(FOLK.boaz, '#4f6f9f', '#3a547c', { sash: '#f0b451', edge: '#f4cf7d', wrap: undefined, turban: '#f0e2c0' }), s1: robe(FOLK.servant, '#d9c08c', '#b59c69', { sash: '#a8483f' }), s2: robe(FOLK.servant, '#a9b98a', '#87966a', { sash: '#6b4a30' }), s3: robe(FOLK.woman2, '#c98a6a', '#a36a4c', { wrap: '#f0dcc0', band: '#a36a4c' }), s4: robe(FOLK.elder, '#b0a08a', '#8c7d68', {}),
  good: robe(FOLK.man, '#5f8a6a', '#466a50', { sash: '#e9dcc0', beard: undefined }), bad: robe(FOLK.man, '#8f4f3a', '#6d392a', { sash: '#f0b451' }), judge: robe(FOLK.governor, '#d9cdb0', '#b5a98a', { sash: '#8c2f3a' }), sparrowman: robe(FOLK.elder, '#7f8f6a', '#62704f', {}), solo: robe(FOLK.solomon, '#6f3f9f', '#532e7a', {}),
  trav: robe(FOLK.man2, '#8a7a6a', '#695b4e', {}),
  dad: robe(FOLK.elder, '#7a6a9a', '#5c4f78', {}), mum: robe(FOLK.woman, '#4f8f8a', '#3a6f6b', { wrap: '#a9d0c8', band: '#3a6f6b' }), lad: robe(FOLK.isaac, '#d9a24a', '#b07f33', {}), lass: robe(FOLK.woman, '#d98f9a', '#b36d79', { wrap: undefined }), wife: robe(FOLK.woman2, '#a86a4a', '#83502f', { wrap: '#ecd0a8', band: '#83502f' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), A = X.A, { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, jar, oil } = S, { tone, mix } = X;
  const rim = { rim: 0.6, rimC: LIGHT.rim };
  const room = (v, lit, { x0 = -1600, x1 = 2000, c = '#c9a27a' } = {}) => { const dm = (q) => mix(q, '#1c1838', lerp(0.72, 0.1, cl(lit))); lens(v, 1, () => { box(x0, -700, x1 - x0, 942, dm(c)); box(x0, 200, x1 - x0, 42, dm('#a87c58')); box(x0, -40, x1 - x0, 44, dm('#7a5238')); for (let n = Math.ceil(x0 / 78); n < x1 / 78; n++) oval(n * 78 + 20, 8, 7, 7, dm('#6b452f')); for (let n = 0; n < 40; n++) box(-640 + RN[n] * 1700, 26 + RN[n + 40] * 160, 18, 2.6, 'rgba(80,46,34,.16)', 1); box(x0, 240, x1 - x0, 900, dm('#9a7350')); limb([[x0, 240], [x1, 240]], dm('#c9a070'), 2); }); return dm; };
  /** 那张单子：open 1 摊开、0 折成一小块 */
  const list = (x, y, k = 1, open = 1) => put(x, y, k, () => { const w = lerp(4, 11, open), h = lerp(4, 15, open); poly([[-w, -h], [w, -h + 1], [w - 1, h], [-w + 1, h - 1]], '#f2e6c4'); if (open > 0.5) for (let n = 0; n < 5; n++) limb([[-w + 3, -h + 5 + n * 5], [w - 4 - (n % 2) * 4, -h + 5.4 + n * 5]], '#9a7c56', 1.1); else limb([[-w, 0], [w, 0]], '#c9b48a', 1); });
  const sparrow = (x, y, k, now, f = 1, fly = 0) => put(x, y, k, () => { const w = Math.sin(now * 14 + x) * 6 * fly; limb([[-2, 0], [-2, 5]], '#8a5a34', 1); limb([[2, 0], [2, 5]], '#8a5a34', 1); poly([[-7, -5], [-17, -8], [-16, -3], [-6, -1]], '#6b4a34'); oval(0, -4, 9, 6, '#a5764a'); oval(1, -2, 6.6, 3.8, '#e6d3b0'); oval(8, -9, 4.8, 4.6, '#8a5a3a'); oval(9.4, -7.4, 2.8, 2.6, '#e6d3b0'); poly([[12, -9.6], [17, -8.2], [12, -7]], '#4a3324'); oval(9.6, -10, 0.9, 0.9, '#1d1518'); poly([[-6, -7], [4, -8], [-2, -1 - w], [-11, -3 - w]], '#7a5238'); }, 0, f);
  const raven = (x, y, k, now, o) => put(x, y, k, () => { const f = Math.sin(now * 5 + o) * 9; poly([[-13, 1], [-27, -3], [-27, 5]], '#2a2838'); oval(0, 0, 15, 5.4, '#2a2838'); oval(14, -3, 5.6, 4.6, '#2a2838'); poly([[18, -5], [27, -2], [18, 0]], '#4a4650'); poly([[-6, -2], [8, -3], [-2, -18 - f], [-18, -26 - f]], '#3a384a'); poly([[-4, -2], [8, -3], [12, -14 - f * 0.8], [2, -24 - f]], '#1f1d2c'); });
  const wheatSheaf = (x, y, k) => put(x, y, k, () => { for (let n = -4; n <= 4; n++) { limb([[n * 1.4, 0], [n * 1, -14], [n * 4.4, -30]], n % 2 ? '#d8a83e' : '#e6bd58', 2.6); oval(n * 4.6, -34, 2.4, 6, '#f0cf74', n * 0.12); } limb([[-6, -14], [6, -14]], '#a5702c', 3); });
  /** 仓房：full 0–1 麦子冒出来，scaf 1 搭着架子 */
  const barnhouse = (x, y, k, full = 0) => put(x, y, k, () => { box(-58, -76, 116, 76, '#c9a070'); poly([[-70, -74], [0, -116], [70, -74]], '#8a4f3a'); for (let n = 0; n < 9; n++) box(-50 + RN[n] * 84, -68 + RN[n + 9] * 56, 16, 4, 'rgba(110,70,44,.22)'); box(-24, -56, 48, 56, '#4a332c', 2); if (full > 0.02) { poly([[-24, 0], [-24, -56 * full], [0, -62 * full], [24, -56 * full], [24, 0]], '#e6b84e'); poly([[-24, 0], [-24, -10], [-38 * full - 4, 0]], '#e6b84e'); poly([[24, 0], [24, -14], [44 * full + 4, 0]], '#d9a83e'); for (let n = 0; n < 12; n++) oval(-20 + RN[n] * 42, -6 - RN[n + 12] * 42 * full, 2, 1.4, '#f6d684'); } for (const f of [-1, 1]) poly([[f * 24, -56], [f * 40, -60], [f * 40, 4], [f * 24, 0]], '#7a5238'); });

  /** 兄弟俩：在田里还是在饭桌两头 */
  const courtSet = ({ now, p }) => {
    const v = cam(p, now), u = p.u, tk = ramp(u, 0.1, 0.5), sh = ramp(u, 0.6, 0.95), t = Math.sin(now * 2); A.audience(v, now, { night: 0.3 }); lens(v, 1, () => { person('judge', 330, 214, { face: -1, sit: 1, seat: 27, h1: u > 0.02 ? [34, -58] : [22, -44] });
      if (u < 0.02) { person('peter', 196, 250, { h1: [30, -66 + t * 2], ...rim }); person('john', 158, 254, { ...rim }); glow(190, 190, 120, 0.35, LIGHT.rim); person('tguard', 96, 252, {}); person('gsoldier', 264, 248, { face: -1 }); limb([[246, 250], [246, 130]], '#5a3d2c', 3); }
      else { const x = lerp(206, 96, tk), w = tk > 0.01 && tk < 0.99 ? now * 5 : null; person('trav', x, 252, { face: -1, step: w, nod: 0.45, h1: [10, -42], h2: [6, -42] }); person('gsoldier', x + 36, 254, { face: -1, step: w, h1: [28, -66] }); box(8, 92, 74, 146, '#4a3a44', 3); box(16, 100, 58, 138, '#17131f'); const d = lerp(-58, 0, sh); g.save(); g.beginPath(); g.rect(16, 100, 58, 138); g.clip(); for (let n = 0; n < 6; n++) limb([[21 + n * 10 + d, 100], [21 + n * 10 + d, 238]], '#9a95a0', 4); for (const y of [126, 176, 222]) limb([[16 + d, y], [74 + d, y]], '#7d7884', 4.4); g.restore(); person('bro', 258, 250, { face: -1, h1: [14, -46] }); }
    });
  };
  const forkSet = ({ now, p }) => {
    const v = cam(p, now), t = Math.sin(now * 1.4); sky('dusk', v, now, { sun: [96, 140, 21], hills: ['#9a6a72', '#7f5560'] });
    lens(v, 0.7, () => { flat(204, '#a89a58'); for (let n = 0; n < 6; n++) A.block(330 + n * 40, 208, 34, 34 + RN[n] * 28, { time: 'dusk', seed: n * 3, lit: 0.7 }); for (let r = 0; r < 4; r++) limb([[-260, 210 + r * 5], [96, 208 + r * 5]], r % 2 ? '#d8a83e' : '#c2943a', 4); S.house(-20, 208, 0.7, 1); person('bro', 60, 222, { k: 0.42, lean: 0.4, h1: [28, -24 + t * 2] }); });
    lens(v, 1, () => { flat(232, '#a5985a'); poly([[120, 300], [262, 300], [214, 262], [250, 246], [420, 231], [340, 231], [196, 242], [60, 231], [-20, 231], [150, 252]], '#dcc090'); for (let n = 0; n < 40; n++) { const x = -500 + RN[n] * 1300; if (x < 40 || x > 330) limb([[x, 268 + RN[n + 9] * 20], [x + t, 258 + RN[n + 9] * 20]], '#7f8a48', 2); } S.rock(196, 246, 0.7);
      const f = ramp(p.fold, 0.1, 0.6); person('heir', 146, 262, { face: p.u > 0.4 ? -1 : 1, nod: 0.4 * (p.fold > 0.05 ? 1 : 0), h1: [22, -60 + (f < 1 && f > 0 ? t : 0)], h2: [18, -56] }); if (p.u < 0.3) list(170, 200, 0.8, 1 - f);
      if (p.u > 0.02) for (const [w, x, y] of [['man2', 0, 266], ['man', -44, 270], ['brother2', -84, 264]]) { const q = lerp(x - 150, x + 330, p.u); person(w, q, y, { step: p.u < 0.98 ? now * 7 : null, lean: 0.14, h1: [30, -78] }); } });
  };

  return named({ ...START }, {
    court: courtSet, crossing: forkSet,
    /** 去见官的路上，两个人一前一后走着 */
    fork({ now, p }) { const v = cam(p, now); X.road(v, now, { time: 'dusk', city: 1 }); lens(v, 1, () => { const q = Math.sin(now * 0.4) * 6; person('heir', 176 + q, 256, { step: now * 4.4, h1: [20, -56] }); list(197 + q, 199, 0.7); person('bro', 262 + q, 252, { step: now * 4.4 + 1, nod: 0.05 }); }); },
    crowd({ now, p, B }) {
      const v = cam(p, now), t = Math.sin(now * 1.5), w = going(p, B, 'x', now, 4), lk = p.look > 0.5, up = p.up > 0.5 ? -0.3 : 0; sky(p.west > 0.5 ? 'dusk' : 'day', v, now, { sun: p.west > 0.5 ? null : [330, 28, 16], hills: p.west > 0.5 ? ['#8a6a80', '#75586c'] : ['#a5a08c', '#94936a'] });
      if (p.west > 0.5) lens(v, 0.3, () => { for (let n = 0; n < 12; n++) { const x = -170 + n * 28 + Math.sin(now * 0.3) * 6, y = 96 - RN[n] * 44; oval(x, y, 58, 21, n % 2 ? '#3f3a56' : '#544a66'); } for (let n = 0; n < 12; n++) limb([[-160 + n * 22, 112], [-170 + n * 22, 150]], 'rgba(160,170,205,.4)', 1.4); });
      const c = p.west > 0.5 ? 'dusk' : 'day'; lens(v, 0.6, () => { flat(196, tone('#b9b078', c)); A.crowd(-500, 700, 202, 60, now, { k: 0.66, time: c, spread: 10, seed: 4 }); }); lens(v, 0.84, () => { flat(216, tone('#c2b57a', c)); A.crowd(-420, 620, 224, 44, now, { k: 1.15, time: c, spread: 14, seed: 90 }); });
      lens(v, 1, () => { flat(240, tone('#cbb684', c)); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1400, 250 + RN[n + 30] * 44, 8, 2, 'rgba(110,80,50,.18)');
        for (const [q, x, y] of [['peter', 316, 250], ['john', 350, 256], ['james', 386, 250], ['levi', 420, 256]]) person(q, x, y, { face: -1, nod: up, h1: q === 'peter' && p.talk < 0.3 && p.talk > 0.1 ? [28, -66 + t * 2] : [14, -44], ...(x < 340 ? rim : {}) });
        X.jesus(252, 254, now, { bright: 1 + 0.2 * p.talk, lean: p.talk > 0.5 && p.up < 0.5 ? 0.14 : lk ? -0.12 : 0 });
        for (const [q, x, y, f] of [['woman2', 96, 252, 1], ['elder', 58, 256, 1], ['man', 16, 250, 1], ['woman', -26, 256, 1], ['man2', -70, 250, 1]]) { const xx = x - (p.x > 140 ? 0 : (x > p.x - 40 && x < p.x + 40 ? 18 : 0)) + Math.sin(now * 2.3 + x) * 1.6 * (p.x < 140 ? 1 : 0); person(q, xx, y, { face: f, nod: up + 0.03 * Math.sin(now + x), h1: up && x === 58 ? [30, -92] : lk && x > 50 ? [24, -56] : undefined }); }
        const hx = p.x, hd = p.hide > 0.5 || (p.list < 0.5 && p.arm < 0.5); person('heir', hx, 258, { step: w, lean: w ? 0.18 : 0, nod: up || (lk ? 0.12 : p.list > 0.5 && p.arm < 0.5 ? 0.3 : p.turn > 0.1 ? -0.1 : 0.06), h1: p.arm > 0.5 ? [30, -90 + (lk ? 0 : t * 2)] : p.list > 0.5 ? [22, -58] : [13, -66], h2: p.list > 0.5 && p.arm < 0.5 ? [16, -52] : undefined, ...rim }); if (p.arm > 0.5) list(hx + 31, 156 + (lk ? 0 : t * 2), 0.9); else if (p.list > 0.5) list(hx + 23, 193, 0.8); else if (hd) { poly([[hx + 3, 184], [hx + 12, 184], [hx + 12, 194], [hx + 4, 195]], '#f2e6c4'); }
      });
    },
    /** 一小块酵，揉进一大盆面里 */
    dough({ now, p }) {
      const v = cam(p, now), k = ramp(p.u, 0.05, 0.3), r = ramp(p.u, 0.4, 1); const dm = room(v, lerp(1, 0.75, r)); lens(v, 1, () => { box(80, 214, 250, 10, dm('#8a5f3c'), 2); for (const x of [92, 308]) box(x, 224, 9, 40, dm('#6b452f')); jar(110, 214, 0.8, dm('#c2713f')); A.loaf(306, 214, 0.9);
        person('s3', 146, 256, { lean: 0.2, nod: 0.25, h1: [lerp(40, 28, r), lerp(-70 - 8 * (1 - k), -44, r)], h2: [22, -44] }); if (k < 0.95) { oval(188, lerp(176, 192, k), 5, 4, '#c9a878'); } g.beginPath(); g.ellipse(224, 192, 40, 6 + r * 34, 0, Math.PI, 0); g.fillStyle = '#f2e4c4'; g.fill(); if (r > 0.1) for (let n = 0; n < 6; n++) oval(200 + RN[n] * 46, 190 - RN[n + 6] * 24 * r, 2.4, 1.8, '#dcc79c');
        poly([[178, 190], [270, 190], [252, 214], [196, 214]], '#b8743f'); limb([[178, 190], [270, 190]], '#8a4f2a', 4); if (r > 0.02) put(224 + r * 26, 188 - 36 * r, 1, () => { oval(0, 0, 40, 6, '#a5764a'); oval(0, -5, 6, 4, '#7a5238'); }, 0.34 * r); });
    },
    /** 五只麻雀，两个小铜钱 */
    birds({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [330, 30, 16], hills: null }); lens(v, 0.8, () => { for (let n = 0; n < 10; n++) A.block(-460 + n * 100, 222, 88, 60 + RN[n] * 40, { seed: n * 3, door: 1 }); }); lens(v, 1, () => { flat(228, '#d3b88a'); box(130, 206, 170, 8, '#8a5f3c', 2); for (const x of [140, 282]) box(x, 214, 8, 44, '#6b452f'); person('sparrowman', 104, 254, { h1: [36, -60], nod: 0.1 }); person('woman2', 334, 256, { face: -1, h1: [36, -56] }); X.coins(292, 204, 2, 1.2, 14, 3);
        for (let n = 0; n < 5; n++) { const h = Math.max(0, Math.sin(now * 3 + n * 1.7)) * 2; sparrow(156 + n * 28, 201 - h, 1, now, n % 2 ? -1 : 1); if (n < 4) limb([[156 + n * 28, 206], [184 + n * 28, 206]], '#c9a26a', 1.4); } S.above(268, 206, p.u * 0.9, now); });
    },
    barn({ now, p }) {
      const v = cam(p, now), u = p.u, full = ramp(u, 0.3, 1), pw = Math.sin(now * 0.7) * 26; sky('dusk', v, now, { sun: [60, 140, 20], hills: ['#a8785a', '#8a6048'] }); lens(v, 0.75, () => { flat(208, '#c9a04a'); S.wheat(-520, 760, 222, 26, now); }); lens(v, 1, () => { flat(230, '#c09a62');
        if (p.plan > 0.02) fade(p.plan * 0.75, () => { g.setLineDash?.([7, 6]); g.strokeStyle = '#ffe9b0'; g.lineWidth = 2.6; g.strokeRect(150, 60, 220, 172); g.beginPath(); g.moveTo(134, 62); g.lineTo(260, -22); g.lineTo(386, 62); g.closePath(); g.stroke(); g.strokeRect(224, 142, 72, 90); g.setLineDash?.([]); });
        barnhouse(280, 236, 1.05, full); const cx = lerp(-60, 156, u); put(cx, 256, 1, () => { box(-40, -28, 74, 9, '#8a5f3c', 1); for (let n = 0; n < 6; n++) wheatSheaf(-30 + n * 11, -26 - (n % 2) * 6, 0.8); for (const x of [-26, 22]) { oval(x, -10, 12, 12, '#6b452f'); oval(x, -10, 8, 8, '#a87c50'); limb([[x - 9, -10], [x + 9, -10]], '#6b452f', 2); limb([[x, -19], [x, -1]], '#6b452f', 2); } limb([[34, -22], [56, -30]], '#6b4a32', 3); }); S.donkey(cx + 72, 256, 1.05, now, { go: u < 0.98 ? 1 : 0 }); person('work1', cx - 58, 258, { step: u < 0.98 ? now * 5 : null, h1: [20, -40] });
        person('barnman', 330 + pw * (p.plan > 0.5 ? 0 : 1), 262, { face: p.plan > 0.5 ? -1 : Math.cos(now * 0.7) > 0 ? 1 : -1, step: p.plan > 0.5 ? null : now * 3, h1: p.plan > 0.5 ? [30, -92] : [14, -72], h2: [-10, -44] });
        // 院墙和墙外拾麦穗的人
        box(-1500, 196, 1560, 0.01, '#000'); person('widowp', 6, 262, { nod: 0.2, h1: [16, -46] }); X.basket(28, 236, 0.55); person('boy', -34, 264, { k: 0.72, nod: -0.05 }); person('s4', -74, 262, { nod: 0.15 }); for (let r = 0; r < 4; r++) for (let n = 0; n < 2; n++) box(52 + n * 16 + (r % 2) * 5, 262 - (r + 1) * 13, 15, 12, ['#b99a72', '#c9ab80'][(n + r) % 2], 2); });
    },
    /** 夜里算账；灯火一晃 */
    count({ now, p }) {
      const v = cam(p, now), u = p.u, fl = u > 0.05 && u < 0.75 ? 0.55 + 0.45 * Math.sin(now * 13) : 1, out = ramp(u, 0.78, 1), lit = (1 - out) * fl; const dm = room(v, 0.12 + 0.62 * lit, { c: '#b88a7a' }); lens(v, 1, () => { box(104, 60, 60, 66, dm('#5a3a28'), 2); box(110, 66, 48, 54, '#141a3c'); for (let n = 0; n < 5; n++) oval(114 + RN[n] * 40, 70 + RN[n + 5] * 40, 1, 1, '#e8ecff'); poly([[330, 40], [480, 40], [480, 236], [340, 236]], dm('#7a3f5a')); for (const x of [30, 66, 344]) { poly([[x - 17, 204], [x + 17, 204], [x + 22, 242], [x - 22, 242]], dm('#c2a878')); limb([[x - 10, 204], [x + 10, 204]], dm('#8a5a34'), 4); }
        S.above(196, 240, out, now, '255,244,214'); box(212, 206, 96, 8, dm('#8a5f3c'), 2); for (const x of [220, 292]) box(x, 214, 7, 34, dm('#6b452f')); oil(286, 206, 1.15, now, Math.max(0, lit)); glow(280, 190, 170, 0.35 * lit); X.coins(246, 201, 14, 1, 40, 8); for (let n = 0; n < 3; n++) for (let q = 0; q < 5 - n; q++) oval(226 + n * 11, 204 - q * 2.6, 4.4, 1.7, dm('#e3c069')); X.cup(262, 206, 0.8);
        person('barnman', 184, 250, { sit: 1, seat: 22, nod: out > 0.4 ? -0.24 : 0.25, lean: out > 0.4 ? -0.08 : 0.14, h1: out > 0.4 ? [26, -68] : [40, -46 + Math.sin(now * 2.2) * 2 * (1 - u)], h2: out > 0.4 ? [-4, -34] : [32, -42] }); });
    },
    /** 早上，工人等着；屋里没有人出来 */
    yard({ now, p }) {
      const v = cam(p, now); sky('dawn', v, now, { sun: [60, 134, 18], hills: ['#a8787a', '#8a6060'] }); lens(v, 1, () => { flat(230, '#c0a070'); barnhouse(112, 236, 1.05, 1); S.house(356, 238, 2.1, 0); for (let n = 0; n < 5; n++) limb([[196, 252 - n * 5], [278, 250 - n * 5]], n % 2 ? '#a87c50' : '#8a5f3c', 5); for (const [w, x, y, tl] of [['work1', 236, 262, 1], ['work2', 196, 266, 0], ['s2', 156, 262, 0]]) { person(w, x, y, { h1: tl ? [12, -44] : [18, -40], nod: 0.05 * Math.sin(now + x) }); if (tl) { limb([[x + 14, y - 78], [x + 14, y]], '#8a5a34', 3.4); poly([[x + 8, y - 82], [x + 26, y - 80], [x + 26, y - 70], [x + 8, y - 70]], '#aab2b8'); } } });
    },
    ravens({ now, p }) {
      const v = cam(p, now), m = lerp(-170, 60, p.u); X.road(v, now, { time: 'day', wheat: 1 }); lens(v, 0.85, () => { for (let n = 0; n < 9; n++) raven(m + 40 + (n % 5) * 54 + (n > 4 ? 26 : 0), 60 + Math.floor(n / 5) * 38 + RN[n] * 30 + Math.sin(now * 1.4 + n) * 4, 0.95 + RN[n + 4] * 0.4, now, n * 1.3); }); lens(v, 1, () => { X.jesus(282, 256, now, {}); person('peter', 218, 256, { nod: -0.3, h1: [24, -92] }); person('john', 178, 260, { nod: -0.3 }); person('james', 138, 256, { nod: -0.28 }); });
    },
    /** 半夜睡不着 */
    night({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 0.9), dm = room(v, 0.28, { c: '#8f8aa8' }); lens(v, 1, () => { box(256, 74, 64, 70, dm('#5a3a28'), 2); box(262, 80, 52, 58, '#1a2454'); oval(290, 102, 10, 10, '#f1ecd8'); glow(290, 102, 60, 0.4, '200,215,255'); poly([[262, 138], [314, 138], [250, 246], [120, 246]], 'rgba(170,190,255,.12)'); X.couch(180, 252, 150, 'night', '#5f6f9a'); person('trav', 164, 238, { sit: 1, seat: 6, legs: 'cross', lean: 0.3 + t * 0.03, nod: 0.35, h1: [22, -46], h2: [18, -44] }); poly([[140, 232], [214, 226], [250, 232], [252, 242], [136, 242]], dm('#7f8fb8')); jar(292, 250, 0.8, dm('#c2713f')); });
    },
    /** 百合花；草明天就进了炉子 */
    lily({ now, p }) {
      const v = cam(p, now), u = p.u; sky('day', v, now, { sun: [70, 34, 16], hills: ['#a9b082', '#939c6c'] }); lens(v, 1, () => { flat(222, '#a5ad5f'); for (let n = 0; n < 70; n++) { const x = -500 + n * 17, w = Math.sin(now * 1.2 + n) * 2.4; limb([[x, 262 + RN[n] * 20], [x + w, 232 + RN[n] * 20]], n % 2 ? '#7f9a48' : '#8fa856', 2.6); }
        for (const [x, y, k, c] of [[92, 258, 1, '#fffaf0'], [134, 264, 1.25, '#f4b8c0'], [176, 256, 1.05, '#fffaf0'], [214, 266, 1.35, '#d9566a'], [58, 268, 1.15, '#d9566a'], [250, 258, 0.95, '#fffaf0']]) { const w = Math.sin(now * 1.1 + x) * 3; limb([[x, y], [x + w * 0.4, y - 26 * k], [x + w, y - 48 * k]], '#5a8a45', 2.8); poly([[x, y - 8], [x - 13 * k, y - 30 * k], [x - 3, y - 18]], '#6f9a50'); put(x + w, y - 50 * k, k, () => { const d = mix(c, '#a8485f', 0.22); for (const [a, b, q] of [[-15, -16, d], [15, -16, d], [-8, -23, c], [8, -23, c], [0, -21, c]]) { g.beginPath(); g.moveTo(0, 5); g.quadraticCurveTo(a * 1.3 - 5, b * 0.45, a, b); g.quadraticCurveTo(a * 0.3 + 5, b * 0.4, 0, 5); g.fillStyle = q; g.fill(); } for (const a of [-3, 0, 3]) { limb([[0, 0], [a * 1.4, -13]], '#e0a53a', 1); oval(a * 1.5, -14, 1.4, 1.4, '#e0a53a'); } }); }
        g.beginPath(); g.moveTo(318, 262); g.quadraticCurveTo(316, 190, 364, 188); g.quadraticCurveTo(412, 190, 410, 262); g.closePath(); g.fillStyle = '#b8805a'; g.fill(); g.beginPath(); g.moveTo(342, 262); g.lineTo(342, 238); g.arc(364, 238, 22, Math.PI, 0); g.lineTo(386, 262); g.closePath(); g.fillStyle = '#3a2420'; g.fill(); if (u > 0.02) S.blaze(364, 262, 32, 34 * u, now, u); if (u > 0.3) { person('s3', 288, 266, { lean: 0.25, h1: [40, -34], h2: [34, -32], nod: 0.2 }); for (let n = 0; n < 7; n++) limb([[318 + n, 236 - n], [338 + (n % 3) * 4, 226 + n * 3]], n % 2 ? '#a5a862' : '#8f9a50', 2); } });
    },
    /** 夜里点着灯等主人；主人回来，反过来伺候他们 */
    hall({ now, p }) {
      const v = cam(p, now), op = p.open, sv = p.serve, k = ramp(sv, 0.05, 0.35), t = Math.sin(now * 1.2), w = p.w, dm = room(v, 0.85, { c: '#b9927a' }); lens(v, 1, () => { box(10, 96, 88, 146, dm('#5a3a28'), 3); box(18, 104, 72, 138, '#151a40'); for (let n = 0; n < 7; n++) oval(24 + RN[n] * 60, 112 + RN[n + 9] * 60, 1, 1, '#e8ecff'); if (op < 0.99) box(18, 104, 72 * (1 - op) + 4, 138, '#7a5238', 1); if (op < 0.5) for (const y of [128, 208]) limb([[20, y], [86 - 60 * op, y]], '#4a3024', 4); if (op > 0.5) box(90, 104, 6, 138, '#7a5238');
        for (const x of [140, 236, 344]) { limb([[x, 4], [x, 44]], '#4a332c', 1.6); oil(x, 54, 1, now, 1); glow(x, 60, 90, 0.18); } X.lampstand(404, 250, 66, now); poly([[112, 250], [396, 250], [420, 280], [90, 280]], dm('#8f4f4a')); limb([[110, 254], [398, 254]], '#e0b060', 2);
        const Q = [['s1', 172], ['s2', 224], ['s3', 280], ['s4', 336]];
        if (sv < 0.05) Q.forEach(([q, x], i) => { const st = op > 0.4; if (st) person(q, x - 6 + i * 4, 256, { face: -1, nod: 0.12, h1: i === 0 ? [30, -52] : [14, -46] }); else person(q, x, 256, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: i === 1 ? 0.12 + w * (0.42 + 0.12 * Math.sin(now * 1.7)) : 0.02, lean: i === 1 ? 0.16 * w : i === 2 ? 0.16 * w : 0, h1: i === 2 && w > 0.4 ? [40, -46 + Math.sin(now * 5) * 2] : [18, -26] }); });
        else { for (const [, x] of Q) { box(x - 24, 222, 48, 24, dm('#5f6f9a'), 4); box(x - 24, 215, 48, 10, '#ecd9b0', 4); } Q.forEach(([q, x], i) => { const has = k > 0.9 && ramp(sv, 0.35, 1) * 4.2 > i; person(q, x, 246, { face: i < 2 ? 1 : -1, sit: 1, seat: 18, nod: 0.18, h1: has ? [20, -38] : [16, -30], h2: has ? [16, -36] : undefined }); if (has) A.loaf(x + (i < 2 ? 21 : -21), 208, 0.62); }); }
        if (op > 0.5) { const go2 = ramp(sv, 0.35, 1), x = sv > 0.05 ? lerp(66, 252, go2) : 54, tied = sv > 0.05; if (sv < 0.05) limb([[x + 22, 142], [x + 22, 254]], '#8a5a34', 3); person('lord', x, tied ? 266 : 254, { k: 1.05, step: sv > 0.36 && sv < 0.97 ? now * 4 : null, nod: tied ? 0.2 : 0, h1: tied ? [28, -52] : [22, -56], h2: tied ? [22, -48] : undefined }); if (tied) { poly([[x + 12, 212], [x + 48, 212], [x + 42, 220], [x + 18, 220]], '#b98a4e'); for (let n = 0; n < 3; n++) A.loaf(x + 20 + n * 10, 212, 0.55); limb([[x - 11, 222], [x + 11, 220]], '#f4ecd9', 7); } } void t; });
    },
    /** 贼在土墙上挖洞 */
    thief({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * 4); sky('night', v, now, { sun: [70, 30, 12], hills: null }); lens(v, 1, () => { flat(238, '#2f2b50'); box(210, 40, 900, 200, '#6a5a78'); box(200, 32, 900, 12, '#7d6b88'); for (let r = 0; r < 8; r++) for (let n = 0; n < 14; n++) box(212 + n * 42 + (r % 2) * 20, 46 + r * 24, 39, 21, (n + r) % 3 ? '#74638a' : '#655478', 1);
        const q = ramp(u, 0.05, 0.9); g.beginPath(); for (let n = 0; n <= 12; n++) { const a = (n / 12) * 6.283, r = 1 + RN[n % 12] * 0.3; g.lineTo(240 + Math.cos(a) * 26 * q * r, 212 + Math.sin(a) * 28 * q * r); } g.closePath(); g.fillStyle = '#1a1530'; g.fill(); if (q > 0.6) glow(246, 212, 26, 0.5 * (q - 0.5)); person('unclean', 174, 256, { sit: 1, seat: 14, legs: 'cross', lean: 0.42, nod: 0.05, h1: [46, -34 + t * 3], h2: [30, -26] }); limb([[212, 224 + t * 3], [234, 214 + t * 3]], '#aab2b8', 3.4); for (let n = 0; n < 9; n++) box(192 + RN[n] * 40, 250 + RN[n + 9] * 10, 12 * q, 7 * q, '#74638a', 1); box(330, 90, 46, 46, '#4a3d5c', 2); poly([[312, 256], [340, 232], [384, 256]], 'rgba(0,0,0,0)'); });
    },
    /** 管家：分口粮的，和喝醉的 */
    house({ now, p }) {
      const v = cam(p, now), b = p.bad, t = Math.sin(now * 2), dm = room(v, b > 0.5 ? 0.62 : 0.95, { c: b > 0.5 ? '#b08a86' : '#c9a888' }); lens(v, 1, () => { box(20, 98, 82, 144, dm('#5a3a28'), 3); box(28, 106, 66, 136, b > 0.5 ? '#1a2048' : '#bcd8dc');
        if (b < 0.5) { box(268, 214, 96, 8, '#8a5f3c', 2); for (const x of [276, 350]) box(x, 222, 7, 36, '#6b452f'); for (let n = 0; n < 9; n++) A.loaf(282 + (n % 5) * 17, 214 - Math.floor(n / 5) * 8, 0.72); jar(392, 246, 1.2); person('good', 252, 254, { face: -1, h1: [34, -52 + t * 2], h2: [24, -48], nod: 0.12 }); A.loaf(216, 204 + t * 2, 0.66); [['s1', 186], ['s3', 148], ['boy', 116], ['s4', 80]].forEach(([w, x], i) => person(w, x, 256 + (i % 2) * 4, { k: w === 'boy' ? 0.74 : 1, h1: i === 0 ? [26, -50] : [16, -44] })); }
        else { oil(330, 120, 1, now, 1); box(316, 120, 40, 5, dm('#6b452f'), 1); box(214, 220, 132, 8, dm('#8a5f3c'), 2); for (const x of [222, 328]) box(x, 228, 7, 30, dm('#6b452f')); for (const [x, r] of [[320, 0], [298, 1.4]]) put(x, 220, 0.62, () => jar(0, 0, 1, '#a8553a'), r); A.loaf(236, 220, 0.8, 1); poly([[250, 220], [292, 220], [286, 212], [256, 212]], '#7a4a34'); const bk = p.back > 0.4; person('bad', 268, 252, { face: -1, sit: 1, seat: 20, lean: bk ? -0.02 : -0.12, nod: bk ? 0.05 : -0.22 + t * 0.05, h1: bk ? [24, -60] : [17, -80 + t * 2], h2: [22, -36] }); X.cup(bk ? 243 : 250, bk ? 198 : 176, 0.85); person('s2', 158, 264, { sit: 1, seat: 12, legs: 'cross', nod: 0.5, lean: 0.25, h1: [14, -62], h2: [18, -60] }); person('s3', 378, 258, { face: -1, nod: 0.4, h1: [10, -62] }); jar(196, 262, 0.7, '#8a5a4a');
          if (p.back > 0.02) { fade(p.back * 1.4, () => { limb([[80, 142], [80, 254]], '#8a5a34', 3); person('lord', 58, 254, { k: 1.05, h1: [21, -58] }); }); poly([[28, 242], [94, 242], [190, 300], [90, 300]], `rgba(20,14,40,${0.35 * p.back})`); } } });
    },
    /** 夜里的山地上，一点一点烧起来 */
    fire({ now, p }) {
      const v = cam(p, now), u = p.u; sky('night', v, now, { sun: null, hills: ['#262a52', '#1f2246'] }); lens(v, 0.5, () => { S.ridge(206, 16, '#1c1f40', 0.015, 2); for (let n = 0; n < 11; n++) { const q = ramp(u, 0.35 + n * 0.05, 0.6 + n * 0.05), x = 210 + (n % 2 ? -1 : 1) * (24 + n * 24); if (q > 0) S.blaze(x, 206, 14, 22 * q, now + n, q); } glow(200, 210, 260 * u, 0.4 * u, '255,140,70'); }); lens(v, 1, () => { flat(236, '#242448'); for (let n = 0; n < 60; n++) { const x = -500 + RN[n] * 1400; limb([[x, 262 + RN[n + 60] * 22], [x + 2, 250 + RN[n + 60] * 22]], '#3a3a5f', 2); } for (let n = 0; n < 6; n++) { const q = ramp(u, 0.08 + n * 0.11, 0.3 + n * 0.11), x = 252 + (n % 2 ? 1 : -0.6) * (18 + n * 21); if (q > 0) S.blaze(x, 262 + (n % 3) * 5, 20, 34 * q, now + n * 2, q); } X.jesus(170, 256, now, { bright: 1.15, lean: 0.12, to: [230, 252], grip: ramp(u, 0, 0.2) * (1 - ramp(u, 0.6, 0.9)) }); });
    },
    /** 一家五个人，三个对两个 */
    family({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.1, 0.7), g0 = 26 * u, dm = room(v, 0.75); lens(v, 1, () => { limb([[200, 4], [200, 60]], '#4a332c', 1.6); oil(200, 70, 1.1, now, 1 - 0.45 * u); poly([[90, 252], [312, 252], [330, 276], [72, 276]], dm('#7a4a5a'));
        const back = u > 0.6; for (const [w, x, f, s] of [['dad', 116, 1, -1], ['mum', 78, 1, -1], ['wife', 150, 1, -1], ['lad', 268, -1, 1], ['lass', 308, -1, 1]]) person(w, x + s * g0, 254, { face: back && w !== 'wife' ? -f : f, sit: 1, seat: 12, legs: 'cross', nod: back ? 0.3 : 0.08, h1: back ? [12, -30] : [24, -36] });
        for (const f of [-1, 1]) put(209 + f * u * 5, 0, 1, () => { box(f < 0 ? -48 : 0, 236, 48, 7, dm('#a5764a'), 1); box(f * 38 - 3, 243, 6, 20, dm('#6b452f')); }); if (u > 0.2) poly([[204, 270], [207, 236], [211, 236], [214, 270]], dm('#4a2f2a')); A.loaf(186 - u * 5, 236, 0.8, 0); X.cup(236 + u * 5, 236, 0.75); });
    },
    /** 只坐着一个人的饭桌 */
    brothers({ now, p }) {
      const v = cam(p, now), dm = room(v, 0.55); lens(v, 1, () => { oil(120, 128, 1, now, 1); box(104, 128, 44, 5, dm('#6b452f'), 1); glow(130, 150, 150, 0.25); box(262, 74, 60, 62, dm('#5a3a28'), 2); box(268, 80, 48, 50, '#1a2454'); A.matt(134, 262, 1, 0, 'dusk'); A.matt(276, 262, 1, 0, 'dusk'); person('heir', 134, 258, { sit: 1, seat: 12, legs: 'cross', nod: 0.35, h1: [22, -32] }); A.table(206, 262, 104, 'dusk'); A.loaf(182, 240, 0.8); X.cup(172, 240, 0.7); X.cup(240, 240, 0.7, 0); poly([[222, 234], [252, 234], [246, 240], [228, 240]], '#7a4a34'); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
