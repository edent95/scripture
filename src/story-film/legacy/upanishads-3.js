// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《奥义书》第 3 章（羯陀奥义书上半）故事版的画面：少年那支凯多去见死神。前半是故事，后半是死神的教导。
// 谁是哪种光：那支凯多 = 稍大的蓝白光；父亲 = 淡紫；死神阎摩（他是老师）= 橙光外面绕一圈细绳，手边一条绳套；祭司 = 米白；天神 = 白；天上的女子 = 淡粉；
// 自我 / 梵 = 第 1 章的金光；看不清（无明）= 灰紫的雾。katha(K) 里的死神的家、马车、绳套，第 4 章接着用。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from '../kit.js';
import { BODHI, FIRE, JADE, PINK, RED, RND } from './lotus-sutra-2.js';
import { CLAY, DEVA, GURU, upa } from '../upanishads-1.js';

export const FATHER = '190,158,232', FOG = '66,62,92';
export const BEATS = [
  { at: '看着牛被牵走', set: 'cows', dur: 7, p: { on: 1 } },
  { at: '再也生不了小牛', set: 'oldcow', dur: 6.5, p: { on: 1 } },
  { at: '又问第二次、第三次', set: 'ask', dur: 7, p: { on: 1 } },
  { at: '「我把你送给死神！」', set: 'give', dur: 6, p: { on: 1 } },
  { at: '我走在最前面', set: 'line', dur: 7, p: { on: 1 } },
  { at: '又像庄稼一样再长出来', set: 'grain', dur: 7.5, p: { on: 1 } },
  { at: '他在那里住了三夜', set: 'wait', dur: 8, p: { on: 1 } },
  { at: '就像火走进来一样', set: 'guest', dur: 7, p: { on: 1 } },
  { at: '你可以选三个愿望来补偿', set: 'three', dur: 6.5, p: { on: 1 } },
  { at: '他夜里会睡得安稳', set: 'home', dur: 7, p: { on: 1 } },
  { at: '一点恐惧也没有', set: 'heaven', dur: 7, p: { on: 1 } },
  { at: '用什么砖，用多少块', set: 'bricks', dur: 8, p: { on: 1 } },
  { at: '一条五颜六色的链子', set: 'chain', dur: 6.5, p: { on: 1 } },
  { at: '死亡的绳索甩开', set: 'noose', dur: 7, p: { on: 1 } },
  { at: '有人说『他还在』', set: 'doubt', dur: 7, p: { on: 1 } },
  { at: '把这个放过我吧', set: 'press', dur: 6.5, p: { on: 1 } },
  { at: '大象、黄金和马', set: 'offers', dur: 8, p: { on: 1 } },
  { at: '带着乐器', set: 'music', dur: 7, p: { on: 1 } },
  { at: '都只到明天为止', set: 'fade', dur: 7, p: { on: 1 } },
  { at: '人不会因为财富而满足', set: 'refuse', dur: 6.5, p: { on: 1 } },
  { at: '好的是一回事', set: 'paths', dur: 7, p: { on: 1 } },
  { at: '许多人都沉没在里面', set: 'sink', dur: 7, p: { on: 1 } },
  { at: '就像瞎子被瞎子领着走', set: 'blind', dur: 8, p: { on: 1 } },
  { at: '一次又一次落到我手里', set: 'again', dur: 8, p: { on: 1 } },
  { at: '很多人连听都听不到它', set: 'few', dur: 7, p: { on: 1 } },
  { at: '所谓的宝藏是不长久的', set: 'dust', dur: 7, p: { on: 1 } },
  { at: '安放在洞穴里', set: 'cave', dur: 7.5, p: { on: 1 } },
  { at: '你看见的那个，请说出来', set: 'beyond', dur: 7, p: { on: 1 } },
  { at: '那就是唵', set: 'om', dur: 7, p: { on: 1 } },
  { at: '身体被杀，他不被杀', set: 'slain', dur: 6.5, p: { on: 1 } },
  { at: '比微小的还微小', set: 'small', dur: 8, p: { on: 1 } },
  { at: '坐着，却走到远方', set: 'sit', dur: 7, p: { on: 1 } },
  { at: '他选中谁', set: 'chosen', dur: 7, p: { on: 1 } },
  { at: '死亡是浇在饭上的汤汁', set: 'rice', dur: 7.5, p: { on: 1 } },
  { at: '他们是影子和阳光', set: 'shade', dur: 7, p: { on: 1 } },
  { at: '自我是坐车的人', set: 'car', dur: 8, p: { on: 1 } },
  { at: '就像车夫手下的劣马', set: 'wild', dur: 7, p: { on: 1 } },
  { at: '能走到路的尽头', set: 'steady', dur: 8, p: { on: 1 } },
  { at: '比原人更高的', set: 'higher', dur: 8, p: { on: 1 } },
  { at: '收进宁静的自我里', set: 'inward', dur: 7.5, p: { on: 1 } },
  { at: '磨得锋利的剃刀刃', set: 'razor', dur: 7.5, p: { on: 1 } },
  { at: '人就能从死神的嘴里脱身', set: 'free', dur: 7, p: { on: 1 } },
  { at: '由死神讲述，自古相传', set: 'told', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 羯陀两章共用 */
export const katha = (K) => {
  const { g, at, ell, fill, horse, ink, light, path, seg, sky, spokes } = K;
  const U = upa(K), { along, flame, glow, ground, guru, hills, me, murk, rope, sh, stu, veil } = U;
  const naci = (x, y, r = 8.5, a = 1, core = 0.12) => stu(x, y, r, a, core);
  const father = (x, y, r = 8, a = 1) => light(x, y, r, FATHER, a);
  const yama = (x, y, r = 11, a = 1) => { if (a <= 0.01) return; glow(x, y, r * 6, GURU, 0.35 * a); guru(x, y, r, a); for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU, q = r * 1.75; seg(x + Math.cos(t) * q, y + Math.sin(t) * q, x + Math.cos(t + 0.2) * (q + 1.8), y + Math.sin(t + 0.2) * (q + 1.8), CLAY, a, 1.5); } };
  /** 死神的大屋：木柱、茅草顶、一个黑门洞 */
  const darkHall = (x, y, k, a = 1) => { if (a <= 0.01) return; veil(a, () => at(x, y, 0, () => { g.scale(k, k); sh('M-42 0 L-42 -30 L42 -30 L42 0 Z'); fill('#1c1422'); ink(CLAY, 0.7, 1.1 / k); for (let n = 0; n < 8; n++) { const u = -40 + n * 11.43; if (Math.abs(u) < 9) continue; path([[u - 1.6, 0], [u - 1.6, -30], [u + 1.6, -30], [u + 1.6, 0]]); g.closePath(); fill('#4a3030'); ink(CLAY, 0.6, 0.8 / k); } sh('M-52 -26 C-50 -46 -38 -60 -20 -62 L20 -62 C38 -60 50 -46 52 -26 C30 -32 -30 -32 -52 -26 Z'); fill('#2e2430'); ink(CLAY, 0.8, 1.3 / k); for (let n = 0; n < 17; n++) { const u = -48 + n * 6; g.beginPath(); g.moveTo(u, -28); g.quadraticCurveTo(u * 0.8, -48, u * 0.46, -61); ink(CLAY, 0.3, 0.9 / k); } path([[-9, 0], [-9, -25], [9, -25], [9, 0]]); g.closePath(); fill('#050308'); ink(CLAY, 0.9, 1.2 / k); })); };
  /** 死神的地方：暗红褐的地，一座黑沉沉的茅顶大木屋。open 门开多少 */
  const realm = (x = 200, y = 200, k = 2, open = 0, a = 1) => { sky(0.45); hills(y - 14, 0.6); ground(y - 8, '#241c2a', 0.1); murk(x, y - 60, 200 * (k / 2), 130, 0.55); darkHall(x, y, k, a); if (open > 0.01) { glow(x, y - 8 * k, 36 * k, FIRE, 0.45 * open * a); } };
  /** 死神的绳套：一头握在手里，一头是活套 */
  const noose = (x0, y0, x, y, r, a = 1) => { rope(x0, y0, x, y - r * 0.4, 10, a, 3.4); const P = []; for (let n = 0; n <= 30; n++) { const t = (n / 30) * TAU - Math.PI / 2; P.push([x + Math.cos(t) * r, y + Math.sin(t) * r * 0.42]); } veil(a, () => { path(P); ink('96,74,52', 1, 3.6); for (let n = 0; n < 30; n += 2) seg(P[n][0] - 1.6, P[n][1] + 1.4, P[n][0] + 1.6, P[n][1] - 1.4, '214,178,120', 0.95, 0.9); }); };
  /** 马：把头饰藏起来（颜色和背景一样），不画羽毛 */
  const steed = (x, y, k, t, a = 1, coat = '#aab8dc') => horse(x, y, k, t, a, [coat, DEVA, '40,40,64']);
  /** 两轮的轻马车。lit 数组：[坐车的人, 车, 车夫, 缰绳, 马] 各亮多少；loose 缰绳松、马往两边扯 */
  const chariot = (x, y, k, t, { lit = [1, 1, 1, 1, 1], loose = 0, tilt = 0 } = {}) => at(x, y, tilt, () => {
    g.scale(k, k); const H = [[88, -8, -0.1 - 0.42 * loose], [96, 5, 0.42 * loose]]; seg(10, -22, 92, -26, CLAY, 1, 3);
    const sx = (n) => H[n][0] + 42, sy = (n) => H[n][1] - 48 + (n ? 30 : -26) * loose; veil(0.25 + 0.75 * lit[4], () => H.forEach(([hx, hy, r], n) => at(hx, hy, r, () => steed(0, 0, 0.94, t + n * 0.8 + loose * n * 2, 1, n ? '#c0cbe6' : '#8896c0')))); if (lit[4] > 0.05 && lit[4] < 0.99) glow(100, -30, 70, LAMP, 0.4 * Math.sin(Math.PI * lit[4]));
    veil(0.3 + 0.7 * lit[1], () => { sh('M-52 -18 L18 -18 C24 -30 24 -40 30 -52 C22 -50 14 -46 12 -38 L-46 -38 C-52 -36 -58 -40 -62 -48 C-62 -34 -60 -26 -52 -18 Z'); fill('#5a3a44'); ink(GOLD, 1, 1.5); for (let n = 0; n < 7; n++) seg(-44 + n * 9, -37, -42 + n * 9, -19, GOLD, 0.6, 1); seg(-50, -30, 14, -30, GOLD, 0.7, 1); spokes(-16, -15, 17, t * 0.5); });
    if (lit[3] > 0.01) for (const n of [0, 1]) { const x0 = 12, y0 = -50, x1 = sx(n), y1 = sy(n); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 34 * loose - 2, x1, y1); ink('255,214,140', lit[3], 2.2); }
    if (lit[2] > 0.01) { glow(8, -52, 30, DEVA, 0.5 * lit[2]); light(8, -52, 6, DEVA, lit[2] * (1 - 0.45 * loose)); } me(-26, -56, 0.72, lit[0]);
  });
  const gold = (x, y, k = 1, a = 1) => veil(a, () => { glow(x, y - 12 * k, 40 * k, GOLD, 0.4); for (let n = 0; n < 24; n++) { const r = n < 11 ? 0 : n < 18 ? 1 : n < 22 ? 2 : 3, m = [0, 11, 18, 22][r], c = [11, 7, 4, 2][r], u = (n - m - (c - 1) / 2) * 7.4 * k; at(x + u + RND[n] * 3, y - 3 * k - r * 6.4 * k, RND[n + 9] * 1.2 - 0.6, () => { path([[-5.4 * k, 1.5 * k], [-(3 + RND[n + 40] * 2) * k, -3.6 * k], [(RND[n + 50] * 3 - 1) * k, -(3.6 + RND[n + 60] * 2) * k], [(4 + RND[n + 70] * 2.5) * k, -2 * k], [4.6 * k, 3 * k], [-1.5 * k, 3.8 * k]]); g.closePath(); fill(['#d8a848', '#b8862e', '#e6bc60'][n % 3]); ink('255,232,176', 0.9, 0.8); }); } });
  /** 大象，头朝左，脚在 y=0 */
  const elephant = (x, y, k, t = 0, a = 1) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); for (const [u, p, far] of [[-16, 0, 1], [28, 2, 1], [-24, 3, 0], [20, 5, 0]]) { const w = Math.sin(t + p) * 4; sh2(u + w * 0.3, w, far); } sh('M-38 -40 C-36 -66 -12 -74 8 -72 C34 -72 46 -56 45 -34 C44 -22 38 -20 30 -20 L-24 -20 C-34 -22 -38 -30 -38 -40 Z'); fill('#5a5a78'); ink(PALE, 1, 1.5); g.beginPath(); g.moveTo(45, -44); g.quadraticCurveTo(52, -32, 49, -18); ink(PALE, 1, 1.6); sh('M-22 -58 C-28 -76 -48 -78 -56 -66 C-62 -56 -60 -44 -62 -32 C-63 -22 -66 -14 -72 -10 C-66 -4 -58 -8 -55 -18 C-52 -30 -50 -36 -44 -38 C-34 -38 -24 -46 -22 -58 Z'); fill('#66668a'); ink(PALE, 1, 1.5); g.beginPath(); g.moveTo(-50, -38); g.quadraticCurveTo(-58, -26, -70, -28); ink(BODHI, 1, 3); sh('M-32 -66 C-18 -74 -10 -60 -14 -46 C-20 -36 -32 -42 -36 -52 Z'); fill('#50506e'); ink(PALE, 1, 1.2); ell(-48, -58, 1.5, 1.5); fill('#12101a'); for (let n = 0; n < 4; n++) { const v = -30 + n * 6; seg(-61 + n * 0.6, v, -56 + n * 0.4, v + 1, PALE, 0.5, 0.8); } sh('M-6 -73 L28 -71 L32 -42 C20 -36 6 -36 -6 -42 Z'); fill('#7a5a40'); ink(CLAY, 1, 1.3); seg(14, -72, 16, -22, CLAY, 0.9, 1.6); }));
  const sh2 = (u, w, far) => { path([[u, -26], [u + w * 0.3, -2], [u + 11 + w * 0.3, -2], [u + 12, -26]]); g.closePath(); fill(far ? '#42425c' : '#5a5a78'); ink(PALE, far ? 0.6 : 1, 1.3); };
  /** 古印度的弓形琴（维那）：船形的琴身，一根弯上去的琴颈，几根弦 */
  const veena = (x, y, k, a = 1) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(22, 2); g.quadraticCurveTo(46, -10, 40, -44); ink('138,90,52', 1, 5); ink(CLAY, 0.4, 1); sh('M-30 -4 C-28 14 14 16 28 0 C20 -6 -10 -8 -30 -4 Z'); fill('#8a4a34'); ink(GOLD, 1, 1.5); for (let n = 0; n < 6; n++) { const w = Math.sin(U.now * 14 + n) * 0.5; seg(-20 + n * 6, -4, 44 - n * 0.4 + w, -14 - n * 5.6, DEVA, 0.95, 0.8); } }));
  /** 五颜六色的链子：沿着一串点挂的珠子 */
  const beads = (P, k = 1, a = 1, n = 26) => { path(Array.from({ length: 30 }, (_, i) => along(P, i / 29))); ink('150,110,70', a, 1.2); for (let i = 0; i < n; i++) { const [x, y] = along(P, i / (n - 1)); ell(x, y, 3.9 * k, 3.9 * k); fill(`rgba(${['196,92,70', '222,172,88', '92,150,128', '96,130,184', '226,220,204', '150,104,150'][i % 6]},${a})`); ink('255,240,205', 0.8 * a, 0.7); } };
  return Object.assign(U, { darkHall, naci, father, yama, realm, noose, steed, chariot, gold, elephant, veena, beads });
};

const sets = (K) => {
  const { g, at, clouds, dawn, ell, fill, ink, light, moon, path, seg, sky } = K;
  const U = katha(K), { darkHall, along, altar, beads, blossom, chariot, cow, crag, elephant, father, flame, flowerRain, glow, gold, grass, ground, guru, hills, hut, mat, me, murk, naci, night, noose, pot, realm, road, rope, sh, spark, steps, stu, sun, tree, veena, veil, words, yama } = U;
  const go = (now) => { U.now = now; };
  const PRIEST = '244,226,176';
  /** 烧剩的灰堆 */
  const ashes = (x, y, k) => { path([[x - 46 * k, y], [x - 28 * k, y - 13 * k], [x - 4 * k, y - 22 * k], [x + 22 * k, y - 14 * k], [x + 46 * k, y]]); g.closePath(); fill('#686874'); ink(DEVA, 0.8, 1.1); for (let n = 0; n < 16; n++) { ell(x + (RND[n] - 0.5) * 60 * k, y - 3 - RND[n + 30] * 9 * k, 1.3, 1); fill('#b0b2c0'); } };
  /** 往上走的石阶山：一步一步 */
  return {
    // 祭祀完了，几头老牛被牵走，孩子看着
    cows({ s, now }) {
      go(now); night(178, '#26343a'); hut(24, 194, 1.2, 1, 0.6); altar(78, 212, 0.95, 0.6, 2); father(122, 226, 9); naci(152, 240, 8); const d = s * 9; for (const [x, y, n] of [[180, 214, 0], [252, 238, 1], [318, 210, 2]]) { rope(x + d + 38, y - 34, x + d + 66, y - 14, 5, 1, 2.6); cow(x + d, y, 0.86, { thin: 1, walk: now * 2 + n, down: 0.35, body: '#5c5458' }); light(x + d + 70, y - 15, 6, PRIEST, 1); }
    },
    // 近看：瘦得见骨，水槽干了，奶罐空了；孩子走过来，心里亮起一点
    oldcow({ s, now }) {
      go(now); night(186, '#2c3034'); const k = ramp(s, 0.6, 4.6); cow(168, 244, 2.05, { thin: 1, down: 0.42 + 0.05 * Math.sin(now), body: '#5c5458' }); at(306, 262, 0, () => { sh('M-44 -16 L44 -16 L36 0 L-36 0 Z'); fill('#5a4238'); ink(CLAY, 1, 1.3); ell(0, -16, 44, 5); fill('#1c1214'); ink(CLAY, 1, 1.1); seg(-14, -14, -4, -18, CLAY, 0.7, 0.9); }); pot(68, 262, 32, { tilt: -1.25 }); for (let n = 0; n < 9; n++) { const x = 230 + n * 19; seg(x, 280 - (n % 2) * 6, x + 2, 276 - (n % 2) * 6, '150,130,90', 0.9, 1.3); }
      naci(lerp(384, 336, k), 214, 11, 1, 0.1 + 0.8 * ramp(s, 3, 6));
    },
    // 孩子绕着父亲问了三次
    ask({ s, now }) {
      go(now); night(184, '#26343a'); hut(330, 200, 1.5, 1, 0.5); altar(236, 206, 1.1, 0.5, 2); const i = Math.min(2, Math.floor(s / 2.2)), u = cl(s / 2.2 - i), P = [[52, 244], [104, 258], [128, 218]], nx = lerp(P[Math.max(0, i - 1)][0], P[i][0], i ? ramp(u, 0, 0.35) : 1), ny = lerp(P[Math.max(0, i - 1)][1], P[i][1], i ? ramp(u, 0, 0.35) : 1), fx = 180 + i * 9 + 6 * ramp(u, 0.5, 1); for (let n = 0; n <= i; n++) if (n < i) for (let m = 0; m < 4; m++) { ell(lerp(P[n][0], P[n + 1][0], (m + 0.5) / 4), lerp(P[n][1], P[n + 1][1], (m + 0.5) / 4) + 9, 2.4, 1.2); fill(`rgba(${PALE},0.6)`); }
      for (let n = 0; n < 11; n++) { const t = cl((s >= 6.6 ? 0.9 : u) * 1.7 - 0.45 - n * 0.045); if (t <= 0 || t >= 1) continue; ell(lerp(nx + 10, fx - 10, t), lerp(ny, 224, t) - Math.sin(Math.PI * t) * (18 + (n % 3) * 7), 1.9, 1.9); fill(`rgba(${LAMP},1)`); } father(fx, 226, 10); naci(nx, ny, 9);
    },
    // 父亲一句气话，孩子脚下的路就通到黑里去了
    give({ s, now }) {
      go(now); sky(0.7); hills(176, 0.7); ground(182, '#26303a'); const k = ramp(s, 0.4, 2), r = ramp(s, 1.8, 5.4); hut(30, 200, 1.2, 1, 0.4); road([[128, 236], [190, 226], [256, 214], [300, 194], [340, 180]], 28, 6, '#3c3440', r); murk(352, 130, 150, 120, 0.95 * r); darkHall(350, 184, 1.1, r); glow(76, 224, 70, RED, 0.75 * k); father(76, 226, 10, 1 - 0.5 * k); light(76, 226, 10, RED, 0.75 * k);
      for (let n = 0; n < 16; n++) { const t = cl(ramp(s, 0.5, 2.6) * 1.6 - n * 0.04); if (t > 0 && t < 1) { ell(lerp(88, 146, t), lerp(224, 226, t) - Math.sin(Math.PI * t) * (10 + (n % 4) * 8), 2, 2); fill(`rgba(${RED},1)`); } } const [x, y] = along([[150, 226], [190, 222], [250, 210]], r); naci(x, y - 2, lerp(9, 7, r));
    },
    // 长长一条路，人人都在走；他有时在前，有时在中间
    line({ s, now }) {
      go(now); sky(0.8); hills(136, 0.9); ground(142, '#20283a'); const P = [[-60, 268], [70, 250], [190, 256], [320, 232], [300, 200], [170, 190], [120, 166], [220, 146]]; road(P, 34, 4, '#4a4048'); murk(236, 118, 130, 50, 0.9); const d = s * 0.022; for (let n = 0; n < 24; n++) { const t = n / 25 + d; if (t > 1) continue; const [x, y] = along(P, t); light(x + Math.sin(n * 9) * 3, y - 4, lerp(6, 1.8, t), LAMP, (n === 9 ? 0 : 0.8) * cl((1 - t) * 6) * (n < 9 ? ramp(s, 0.3 + (8 - n) * 0.32, 1 + (8 - n) * 0.32) : ramp(s, 3.2 + (n - 9) * 0.2, 3.9 + (n - 9) * 0.2))); } const [x, y] = along(P, 9 / 25 + d); glow(x, y - 6, 40, LAMP, 0.5); naci(x, y - 6, 9);
    },
    // 庄稼熟了、割了，又从地里长出来
    grain({ s, now }) {
      go(now); night(172, '#33302a'); sun(330, 60, 13); const cut = ramp(s, 0.8, 3.2), up = ramp(s, 3.6, 7); for (let r = 0; r < 5; r++) for (let n = 0; n < 66; n++) { const x = L + n * 19 + r * 7, y = 196 + r * 17, c = cl(cut * 1.6 - ((x + 100) / 900) * 0.6), w = Math.sin(now * 1.2 + x * 0.1) * 2; if (Math.abs(x - 200) < 46 && r === 4) continue; if (c < 1) at(x, y, c * 1.5, () => { g.globalAlpha *= 1 - c * c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(0, -18, w, -28); ink('210,170,90', 1, 1.3); for (let m = 0; m < 4; m++) { ell(w + (m % 2 ? 1.8 : -1.8), -28 + m * 3.6, 1.6, 2.6); fill(`rgb(${GOLD})`); } }); if (c > 0.5) seg(x, y, x + 1, y - 4, '190,150,80', 0.9, 1.4); const h = 15 * cl(up * 1.7 - RND[n + r * 66] * 0.7); if (h > 0.6) { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x + 5, y); g.quadraticCurveTo(x + 5 + e, y - h * 0.7, x + 5 + e * h * 0.4, y - h); ink(JADE, 1, 1.4); } } }
      father(182, 262, 8.5); naci(216, 262, 8);
    },
    // 门口坐了三夜：每一夜烧完一盏灯，碗一直是空的
    wait({ s, now }) {
      go(now); realm(200, 196, 1.75); const i = Math.min(2, Math.floor(s / 2.6)), u = s >= 7.8 ? 0.75 : cl(s / 2.6 - i); moon(lerp(30, 370, u), 66 - Math.sin(u * Math.PI) * 52, Math.min(1, u * 8, (1 - u) * 8));
      for (let n = 0; n < 3; n++) { const x = 262 + n * 30, on = n === i ? 1 - u * 0.7 : n < i ? 0 : 0; veil(n <= i ? 1 : 0.18, () => { g.beginPath(); g.ellipse(x, 246, 10, 6, 0, 0, Math.PI); g.closePath(); fill('#8a5640'); ink(CLAY, 1, 1.1); }); flame(x, 246, 20 * on); if (n < i) for (let q = 0; q < 6; q++) { const t = (now * 0.2 + q / 6) % 1; ell(x + Math.sin(t * 6) * 3, 240 - t * 26, 1.2, 1.2); fill(`rgba(${PALE},${0.6 * (1 - t)})`); } }
      mat(186, 254, 24); naci(186, 240, 10, 1); at(130, 256, 0, () => { g.beginPath(); g.moveTo(-17, -10); g.bezierCurveTo(-15, 3, 15, 3, 17, -10); g.closePath(); fill('#7a4a36'); ink(CLAY, 1, 1.3); ell(0, -10, 17, 4.4); fill('#1c1012'); ink(CLAY, 1, 1.1); });
    },
    // 客人进门像火进门；端水来，火才安静
    guest({ s, now }) {
      go(now); realm(306, 196, 2.3, 0.6); const f = ramp(s, 0.2, 1.8), w = ramp(s, 3, 6), x = 184, y = 228; glow(x, y - 10, 120, FIRE, 0.65 * f * (1 - w * 0.8)); for (let n = 0; n < 9; n++) flame(x - 44 + n * 11, y + 22, (74 - Math.abs(n - 4) * 11) * f * (1 - w)); naci(x, y, 11);
      const px = lerp(20, 116, ramp(s, 1.4, 3.2)), t = ramp(s, 2.8, 3.6); light(px - 30, 232, 7, GURU, 0.8); pot(px, lerp(250, 226, t), 40, { tilt: 1.05 * t }); if (t > 0.8) { for (let n = 0; n < 40; n++) { const q = (now * 1.1 + RND[n]) % 1; ell(px + 30 + q * 28 + RND[n + 40] * 6, 214 + q * q * 40, 1.7, 2.8); fill(`rgba(150,200,250,0.95)`); } ell(x - 14, 258, 66 * w, 8 * w); fill('rgba(60,110,170,0.6)'); ink('150,196,240', 0.8 * w, 1.1); }
    },
    // 死神低下身来，在孩子面前点起三盏灯
    three({ s, now }) {
      go(now); realm(306, 190, 2, 0.7); const b = ramp(s, 0.2, 1.8); yama(lerp(286, 268, b), lerp(196, 232, b), 13); mat(108, 252, 26); naci(108, 236, 11); for (let n = 0; n < 3; n++) { const t = ramp(s, 1.6 + n * 1.2, 2.6 + n * 1.2); glow(158 + n * 30, 216, 40, GOLD, 0.45 * t); { const x = 158 + n * 30; g.beginPath(); g.moveTo(x - 11, 246); g.quadraticCurveTo(x, 262, x + 11, 246); g.closePath(); fill('#8a5640'); ink(CLAY, 1, 1.1); ell(x, 246, 11, 3); fill('#24141a'); ink(CLAY, 1, 1); flame(x + 6, 246, 24 * t); } }
    },
    // 孩子回家；父亲身上的火气退了，安稳睡着
    home({ s, now }) {
      go(now); sky(0.9); hills(170, 0.8); ground(176, '#1e2c34'); moon(66, 50, 1); const P = [[-60, 262], [40, 252], [130, 258], [190, 244]], k = ramp(s, 0.2, 4.6), q = ramp(s, 3.2, 6); road(P, 24, 18, '#4a4048'); hut(296, 236, 2.9, 1, 0.3 + 0.7 * k); mat(236, 254, 34); for (let n = 0; n < 9; n++) { const a = now * 1.4 + n * 0.7, d = 12 + ((n * 7 + now * 14) % 18); seg(236 + Math.cos(a) * d, 238 + Math.sin(a) * d * 0.8, 236 + Math.cos(a) * (d + 7), 238 + Math.sin(a) * (d + 7) * 0.8, RED, 0.85 * (1 - q), 1.6); } glow(236, 240, 56, RED, 0.5 * (1 - q)); glow(236, 240, 70, FATHER, 0.45 * q); father(236, lerp(236, 246, q), 9, 1); const [x, y] = along(P, k); steps(P, 0, k, 0.5); naci(x, y - 9, 9);
    },
    // 没有害怕、没有饥渴的天界，一道祭火通上去
    heaven({ s, now }) {
      go(now); sky(1); const k = ramp(s, 0.2, 3.6), c = ramp(s, 1.8, 5.6); hills(218, 0.8); ground(224, '#1e2c34'); glow(200, 60, 240, GOLD, 0.5 * c); altar(200, 250, 1, 0.5 + 0.5 * k, 2); for (let n = 0; n < 44; n++) { const t = (now * 0.12 + n / 44) % 1; if (t > k) continue; ell(200 + Math.sin(t * 9 + n * 2) * (10 + t * 34), 206 - t * 120, 2, 2); fill(`rgba(${GOLD},${0.95 * Math.sin(Math.PI * t)})`); }
      veil(c, () => { for (const [x, y, w] of [[-90, 96, 70], [30, 108, 62], [200, 92, 92], [372, 108, 62], [500, 94, 74]]) for (const [dx, dy, z] of [[-0.8, 6, 0.6], [0.8, 7, 0.6], [0, 0, 1]]) { ell(x + dx * w, y + dy, w * z, w * z * 0.26); fill('#4c5c8e'); ink(DEVA, 0.8, 1.1); } for (const [x, k2] of [[40, 0.62], [360, 0.62], [-90, 0.6], [500, 0.66]]) tree(x, 98, k2, { bloom: 0.75 }); for (const [x, y] of [[104, 74], [148, 60], [200, 50], [252, 60], [298, 74]]) stu(x + Math.sin(now + x) * 4, y + Math.sin(now * 1.4 + x) * 3, 6.5, 1, 0.6); }); naci(120, 250, 9); yama(290, 246, 10);
    },
    // 死神砌一座，孩子照样砌一座，一块也不差
    bricks({ s, now }) {
      go(now); night(180, '#241f2c'); const a = cl(s / 3), b = cl((s - 3.2) / 3.2); altar(106, 236, 1.05, ramp(s, 2.8, 3.8), 3, a); altar(294, 236, 1.05, ramp(s, 6.4, 7.6), 3, b); yama(32, 214, 12); naci(lerp(200, 214, b), 248, 10); for (let n = 0; n < 7; n++) { if (n / 7 > 1 - a) continue; } for (const [x, n0] of [[34, 1 - a], [368, 1 - b]]) for (let n = 0; n < Math.ceil(n0 * 8); n++) { g.beginPath(); g.rect(x - 20 + (n % 3) * 15, 264 - Math.floor(n / 3) * 8, 14, 7.4); fill(n % 2 ? '#7a4a38' : '#8a5640'); ink(CLAY, 0.9, 0.9); } if (s > 0.2 && s < 3) words(44, 206, 200, 238, 1, GURU, 40);
    },
    // 五色链子从死神手里到孩子手里
    chain({ s, now }) {
      go(now); realm(306, 178, 1.7, 0.5); altar(200, 250, 1, 1, 2); const t = ramp(s, 0.6, 4.4), x = lerp(296, 96, t), y = 186 - Math.sin(Math.PI * t) * 60; yama(312, 222, 13); naci(84, 230, 11, 1, 0.3 * t); glow(x, y + 10, 60, BODHI, 0.35); beads([[x - 36, y - 8], [x - 28, y + 26], [x, y + 42], [x + 28, y + 26], [x + 36, y - 8]], 1.15);
    },
    // 绳套套下来，被甩开，人升到云上
    noose({ s, now }) {
      go(now); sky(0.8); hills(204, 0.8); ground(210, '#241f2c'); murk(420, 200, 180, 150, 0.9); yama(352, 218, 12); for (let n = 0; n < 3; n++) altar(60 + n * 74, 256 - (n === 1 ? 6 : 0), 0.52, ramp(s, 0.1 + n * 0.5, 0.8 + n * 0.5), 2); const c = ramp(s, 0.6, 1.9), o = ramp(s, 2.4, 3.8), up = ramp(s, 3.2, 6.6), x = lerp(168, 150, up), y = lerp(206, 62, up); if (o < 1 || s < 7.2) noose(342, 220, lerp(lerp(300, 168, c), 264, o), lerp(lerp(120, 206, c), 246, o), lerp(20, 27, o));
      veil(up, () => { for (const [u, w] of [[96, 50], [200, 46], [148, 66]]) { ell(u, 92, w, w * 0.26); fill('#4c5c8e'); ink(DEVA, 0.8, 1.1); } }); glow(x, y, 90 * up + 4, GOLD, 0.6 * up); naci(x, y, 11, 1, 0.3 + 0.7 * up);
    },
    // 一堆灰：这边的人说他还在，那边的人说不在了
    doubt({ s, now }) {
      go(now); night(190, '#20242e'); ashes(200, 232, 1.2); const a = s < 1.8 ? 0 : 0.5 - 0.5 * Math.cos((s - 1.8) * 1.6), hold = s > 5.6 ? 0.98 - 0.2 * ramp(s, 5.6, 7) : a; for (let q = 0; q < 12; q++) { const t = (now * 0.13 + q / 12) % 1; ell(200 + Math.sin(t * 7 + q) * 7, 204 - t * 70, 1.6 + t * 2, 1.6 + t * 2); fill(`rgba(${PALE},${0.45 * (1 - t)})`); } glow(200, 116, 56, LAMP, 0.6 * hold); light(200, 116, 9, LAMP, 0.75 * hold);
      for (const [x, y] of [[40, 214], [66, 232], [30, 244], [92, 216], [84, 250]]) { stu(x, y, 6, 1, 0); if (hold > 0.05) for (let q = 0; q < 7; q++) { const t = (q + 1) / 8; ell(lerp(x, 194, t), lerp(y, 118, t) - Math.sin(Math.PI * t) * 14, 1.1, 1.1); fill(`rgba(${LAMP},${0.55 * hold})`); } } for (const [x, y] of [[310, 214], [336, 232], [368, 218], [322, 250], [360, 246]]) { stu(x, y, 6, 0.55); murk(x, y - 34, 26, 12, 0.5 * (1 - hold), FOG); } naci(200, 262, 9);
    },
    // 死神一步步退回门里，孩子一步步跟上去；天上的神也绕来绕去
    press({ s, now }) {
      go(now); realm(290, 206, 2.7, 0.7); const k = ramp(s, 0.4, 3), f = ramp(s, 2.4, 5.6); for (let n = 0; n < 5; n++) { const a = now * 0.5 + n * 1.3; light(90 + Math.cos(a) * (34 + n * 9), 52 + Math.sin(a * 1.4) * 18, 4.4, DEVA, 0.85); murk(90 + n * 12 - 24, 56, 50, 20, 0.35, FOG); } yama(lerp(196, 286, k), lerp(236, 206, k), lerp(13, 10, k)); naci(lerp(70, 216, f), lerp(248, 232, f), 11); steps([[70, 256], [140, 252], [216, 242]], 0, f, 0.7); if (s > 3.4) words(222, 222, 280, 200, 1, LAMP, 26);
    },
    // 大象、马、牛、黄金，一样样送上来
    offers({ s, now }) {
      go(now); realm(-60, 190, 1.6, 0.4); const t = (n) => ramp(s, 0.1 + n * 1.25, 1.7 + n * 1.25), w = (n) => (1 - t(n)) * 260; ground(178, '#2c2832', 0.1); yama(28, 220, 12); elephant(306 + w(0), 226, 1.15, now * 2 * (1 - t(0))); for (const [x, y, n] of [[172, 210, 1], [212, 222, 1]]) at(x + w(1), y, 0, () => { g.scale(-1, 1); U.steed(0, 0, 0.7, now * 7 * (1 - t(1)), 1, n && x > 190 ? '#c0cbe6' : '#8896c0'); }); for (const [x, y] of [[352, 262], [296, 268]]) cow(x + w(2), y, 0.72, { flip: -1, walk: now * 3 * (1 - t(2)) + 0.01 }); gold(206, 262, 1.35, t(3)); for (const [x, y] of [[126, 234], [142, 246], [158, 236], [150, 260]]) stu(x + w(4) * 0.5, y, 4, t(4), 0); naci(84, 250, 11);
    },
    // 天上的女子带着车、带着琴，花落下来；孩子一动不动
    music({ s, now }) {
      go(now); sky(0.8); hills(180, 0.8); ground(186, '#2a2436'); const k = ramp(s, 0.2, 2.4), m = ramp(s, 2, 4.4); glow(280, 160, 150, PINK, 0.4 * k); chariot(258 + 200 * (1 - k), 226, 0.72, now * 3 * (1 - k), { lit: [0, 1, 0, 0, 1] }); veena(150, 176 + 40 * (1 - m), 1.05, m); veena(216, 262, 0.9, m); for (const [x, y] of [[126, 166], [186, 164], [184, 254], [246, 252], [226, 170], [280, 254], [318, 262], [352, 250]]) { const d = Math.sin(now * 1.6 + x) * 5; light(x + (1 - k) * 160 + d, y - Math.abs(Math.sin(now * 2.2 + x)) * 4, 6, PINK, k); } for (let n = 0; n < 18; n++) { const t = (now * 0.2 + n / 18) % 1; ell(158 + Math.sin(n * 3) * 26 + t * 60, 160 - t * 80, 1.7, 1.7); fill(`rgba(${BODHI},${m * Math.sin(Math.PI * t)})`); } flowerRain(0.4 * k, 60); naci(56, 244, 11);
    },
    // 天一亮，象、车、琴、黄金都像灰一样散了
    fade({ s, now }) {
      go(now); const d = ramp(s, 0.6, 5.4); sky(1 - 0.6 * d); dawn(0.85 * d); hills(182, 0.7); sun(200, lerp(214, 118, d), 17, d); hills(186, 0.3); ground(190, '#2c2832'); const items = [[() => elephant(320, 232, 1), 320, 190, 0], [() => chariot(150, 232, 0.6, 0, { lit: [0, 1, 0, 0, 1] }), 180, 204, 0.12], [() => gold(268, 262, 1.2), 268, 246, 0.24], [() => veena(108, 256, 0.9), 116, 240, 0.34]]; for (const [f, x, y, z] of items) { const a = 1 - cl((d - z) * 2.1); veil(a, f); for (let n = 0; n < 30; n++) { const q = cl((d - z) * 1.6 - RND[n] * 0.3); if (q <= 0 || q >= 1) continue; ell(x + (RND[n + 30] - 0.5) * 90 + q * 50, y + (RND[n + 60] - 0.5) * 50 - q * 40, 1.8, 1.8); fill(`rgba(255,226,180,${1 - q})`); } } naci(40, 250, 11, 1, 0.4);
    },
    // 从黄金旁边走过去，坐到死神面前
    refuse({ s, now }) {
      go(now); realm(312, 196, 2.2, 0.5 + 0.5 * ramp(s, 3, 6)); const P = [[24, 264], [96, 256], [170, 262], [216, 246]], k = ramp(s, 0.2, 4.6); road(P, 22, 12, '#443a48'); gold(98, 232, 1.3); beads([[30, 206], [44, 226], [62, 230], [78, 222]], 0.9); gold(170, 288, 0.9); steps(P, 0, k, 0.8); yama(300, 226, 13); const [x, y] = along(P, k); mat(218, 252, 24 * cl(k * 1)); naci(x, y - 10, 11, 1, 0.12 + 0.5 * k); if (s > 4.6) words(226, 232, 290, 220, 1, LAMP, 26);
    },
    // 一条石头路往高处去，一条花路往低处去
    paths({ s, now }) {
      go(now); sky(0.9); hills(160, 0.8); ground(166, '#1e2c34'); crag(78, 186, 190, 124, '#34365a'); const A = [[196, 266], [150, 236], [92, 214], [118, 176], [70, 146], [82, 76]], B = [[204, 266], [260, 244], [320, 246], [372, 220], [430, 214]]; road(B, 34, 20, '#6e5058'); murk(430, 190, 110, 80, 0.95); for (const [x, y, r] of [[250, 226, 5], [286, 262, 6], [312, 228, 5], [342, 258, 6], [230, 262, 5], [366, 236, 4]]) blossom(x, y, r, x, PINK, 1); tree(306, 212, 0.8, { bloom: 0.8 }); mat(352, 232, 15); road(A, 22, 5, '#5a5a68', 1, PALE); for (let n = 0; n < 12; n++) { const [x, y] = along(A, (n + 0.5) / 12); seg(x - 7 + n * 0.4, y, x + 7 - n * 0.4, y - 1, PALE, 0.8, 1.3); }
      const k = ramp(s, 1.4, 6.6), [x, y] = along(A, k * 0.9); me(82, 58, 0.8, 0.5 + 0.5 * k); for (let n = 0; n < 5; n++) { const t = cl(0.05 + s * 0.09 + n * 0.11), [u, v] = along(B, t); light(u, v - 5, 6, LAMP, 0.85 * cl((1.05 - t) * 4)); } naci(x, y - 6, lerp(10, 6, k), 1, 0.3 + 0.6 * k);
    },
    // 抱着金链子的人沉到水里；孩子站在岸上，没有伸手
    sink({ s, now }) {
      go(now); sky(0.8); hills(150, 0.8); ground(156, '#12203c', 0.05); const k = ramp(s, 0.4, 6); beads([[112, 170], [170, 188 + 30 * k], [230, 184 + 44 * k], [300, 190 + 40 * k], [420, 170]], 1.5, 1, 40); for (const [x, y, n] of [[168, 176, 0], [214, 180, 1], [258, 176, 2], [306, 180, 3], [350, 172, 4]]) { const d = ramp(s, 0.4 + n * 0.6, 3.6 + n * 0.6); stu(x, y + 58 * d, 8, 1 - 0.45 * d); for (let q = 0; q < 4; q++) { const t = (now * 0.4 + q / 4 + n * 0.2) % 1; K.ring(x + Math.sin(q * 5) * 5, y + 50 * d - t * 46 * d, 2 + q * 0.4, LAMP, 0.7 * d * (1 - t), 1); } } for (let n = 0; n < 5; n++) { const y = 174 + n * 22, P = []; for (let x = L; x <= R; x += 12) P.push([x, y + Math.sin(x * 0.05 + now * 1.2 + n) * 2.4]); path(P); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill('rgba(34,68,120,0.24)'); path(P); ink('150,196,240', 0.65 - n * 0.09, 1.1); }
      path([[-720, 176], [60, 178], [108, 200], [92, 240], [70, 300], [-720, 300]]); g.closePath(); fill('#2e3a3c'); ink(CLAY, 0.8, 1.3); naci(54, 200, 11, 1, 0.5); beads([[76, 214], [90, 206], [112, 170]], 1.5, 1, 6);
    },
    // 雾里一串人拉着一条绳，一圈圈走，走不出去
    blind({ s, now }) {
      go(now); night(170, '#20222e'); for (let q = 0; q < 3; q++) { for (let m = 0; m < 46; m++) { const a = (m / 46) * TAU + q * 0.05; ell(200 + Math.cos(a) * (126 - q * 9), 226 + Math.sin(a) * (42 - q * 3), 2.6, 1.3, a + 1.57); fill(`rgba(${CLAY},${0.7 * cl(s * 1.4 - (((m / 46) * 6 + 6 - 0) % 6) * 0.9 - q * 0.8 + 0.6)})`); } } const N = 7, a0 = s * 0.62, pt = (n) => { const a = a0 - n * 0.42; return [200 + Math.cos(a) * 120 + Math.sin(now * 2.4 + n * 2) * 4, 220 + Math.sin(a) * 38 + Math.sin(now * 1.9 + n) * 2]; }; for (const [x, y] of [[120, 205], [288, 232], [230, 192]]) crag(x, y + 6, 30, 16, '#3a3c50'); for (let n = 0; n < N - 1; n++) { const [x, y] = pt(n), [u, v] = pt(n + 1); rope(x, y, u, v, 6, 1, 2.4); } for (let n = 0; n < N; n++) { const [x, y] = pt(n); stu(x, y, 7, 0.8); } for (let n = 0; n < 12; n++) { const x = 200 + Math.cos(n * 2.4 + now * 0.08) * (40 + n * 18), y = 206 + Math.sin(n * 1.7) * 44; murk(x, y - 40, 84, 22, 0.42, FOG); } road([[352, 178], [366, 150], [360, 118], [362, 78]], 12, 3, '#5a5a68', 0.9); me(362, 62, 0.75, 1);
    },
    // 围着财富的人，被绳套一个个拖走，又一个个回来
    again({ s, now }) {
      go(now); sky(0.6); hills(150, 0.7); ground(156, '#2a2832'); gold(92, 214, 1.5); path([[214, 300], [230, 232], [262, 204], [330, 196], [560, 198], [1120, 196], [1120, 300]]); g.closePath(); fill('#0a0810'); ink(CLAY, 0.7, 1.2); darkHall(352, 262, 1.3); yama(286, 246, 11); const i = Math.min(2, Math.floor(s / 2.6)), u = s >= 7.8 ? 0.7 : cl(s / 2.6 - i), X = [140, 118, 160], Y = [222, 238, 246], c = ramp(u, 0, 0.35), d = ramp(u, 0.45, 0.95); const x = lerp(X[i], 262, d), y = lerp(Y[i], 250, d); for (let n = 0; n < 3; n++) if (n !== i) stu(X[n], Y[n], 7.5, 0.9); for (const [a, b] of [[40, 222], [58, 242], [88, 250]]) stu(a, b, 6, 0.8); stu(x, y, 7.5, 0.9 - 0.4 * d); noose(280, 246, lerp(lerp(250, X[i], c), x, cl(d * 9)), lerp(lerp(150, Y[i], c), y, cl(d * 9)), 15);
      { const t = cl((u - 0.3) * 1.6), P = [[300, 270], [190, 282], [60, 272], [24, 250]]; if (i > 0 || t > 0) { steps(P, 0, 1, 0.5, CLAY); const [a, b] = along(P, t); stu(a, b, 5.5, 0.7 * Math.sin(Math.PI * cl(t))); } }
    },
    // 很多人离得远听不到，听到的也多半不懂，只有一个亮了
    few({ s, now }) {
      go(now); night(172, '#1a3034'); tree(200, 196, 1.5); mat(200, 218, 22); guru(200, 204, 10); const f = ramp(s, 0.2, 4); for (let n = 0; n < 130; n++) { const t = RND[n] * TAU, v = (RND[n + 130] + now * 0.12) % 1, d = 16 + v * 96 * f; ell(200 + Math.cos(t) * d, 206 + Math.sin(t) * d * 0.42, 1.5, 1.5); fill(`rgba(${GURU},${0.9 * Math.sin(Math.PI * v)})`); }
      for (let n = 0; n < 46; n++) { const a = n * 2.4, d = 1 + Math.sqrt(n / 46) * 3.4, x = 200 + Math.cos(a) * d * 62, y = 218 + Math.sin(a) * d * 17; if (y < 190 || y > 276 || Math.hypot(x - 200, (y - 206) * 2) < 40) continue; const near = Math.hypot(x - 200, (y - 206) * 2.3) < 110; stu(x, y, near ? 5.4 : 4, near ? 0.8 : 0.35); if (near) murk(x, y - 9, 13, 6, 0.55 * f, FOG); } const k = ramp(s, 3.4, 6); glow(232, 250, 70 * k + 3, GOLD, 0.6 * k); naci(232, 250, 10, 1, 0.12 + 0.88 * k);
    },
    // 金子变成沙被风吹走；他把它放下了，手里什么也没留
    dust({ s, now }) {
      go(now); night(192, '#26222c'); const k = ramp(s, 0.6, 5.6); gold(200, 240, 2.6, 1 - k); veil(k * 0.8, () => { path([[130, 244], [168, 234], [206, 230], [240, 236], [274, 244]]); g.closePath(); fill('#5c5240'); ink(CLAY, 0.7, 1); }); for (let n = 0; n < 120; n++) { const t = (now * 0.24 + RND[n]) % 1, b = Math.sin(Math.PI * cl(k * 1.1)); ell(150 + RND[n + 120] * 100 + t * 230, 236 - RND[n + 240] * 60 - t * 50 + Math.sin(t * 8 + n) * 5, 1.7, 1.2); fill(`rgba(${GOLD},${0.95 * b * (1 - t)})`); } beads([[290, 214], [304, 244], [340, 250], [366, 232]], 1.2, 1 - k); naci(lerp(150, 76, k), 226, 11, 1, 0.3 + 0.5 * k); yama(350, 214, 12);
    },
    // 山剖开：洞穴最深处的一点金光，门是开着的
    cave({ s, now }) {
      go(now); sky(0.9); hills(196, 0.8); ground(202, '#1e2830'); path([[-60, 230], [40, 120], [104, 66], [176, 26], [236, 10], [300, 40], [372, 96], [470, 230]]); g.closePath(); fill('#2e3050'); ink(PALE, 0.8, 1.4); const k = ramp(s, 1, 6), P = [[56, 244], [110, 232], [168, 212], [214, 176], [262, 148]]; const C = () => { path([[10, 262], [22, 214], [44, 196], [58, 208], [76, 180], [104, 190], [122, 174], [136, 186], [158, 150], [176, 158], [196, 112], [216, 122], [232, 88], [262, 78], [276, 92], [304, 86], [326, 114], [322, 142], [340, 168], [318, 188], [286, 184], [264, 202], [232, 200], [210, 226], [176, 232], [158, 262]]); g.closePath(); }; C(); fill('#090b16'); ink(CLAY, 0.9, 1.5); g.save(); C(); g.clip(); glow(266, 144, 70 + 150 * k, GOLD, 0.45 + 0.4 * k); g.restore(); for (let n = 0; n < 26; n++) { const u = 30 + RND[n] * 320, v = 60 + RND[n + 30] * 150; if (u > 40 && u < 345 && v > 74) continue; if (v < 236 - Math.abs(u - 220) * 0.9 - 40) continue; seg(u, v, u - 5, v + 10, PALE, 0.3, 0.9); } me(268, 142, 0.85); const [x, y] = along(P, k * 0.86); naci(x, y, lerp(11, 7, k), 1, 0.2 + 0.8 * k); ground(262, '#1e2830');
    },
    // 一边亮、一边黑，过去和将来，都退开；中间剩下那一个
    beyond({ s, now }) {
      go(now); sky(0.9); const k = ramp(s, 1.2, 5.8), d = 260 * k; { const q = g.createLinearGradient(-60 - d, 0, 200 - d, 0); q.addColorStop(0, 'rgba(232,184,120,0.9)'); q.addColorStop(0.7, 'rgba(170,140,120,0.55)'); q.addColorStop(1, 'rgba(120,110,130,0)'); g.fillStyle = q; g.fillRect(L, -400, 620 - d, 1100); } murk(420 + d, 120, 260, 300, 1); sun(76 - d, 64, 14); moon(326 + d, 64, 1); glow(200, 96, 200, GOLD, 0.5 * k); me(200, 96, 1.2, k); hills(204, 0.7); ground(210, '#241f2c'); mat(148, 256, 22); naci(148, 242, 11, 1, 0.3); yama(262, 236, 13); if (s < 3) words(158, 232, 252, 226, 1, LAMP, 30);
    },
    // 那个音一念出来，铺成一片金色，把孩子托起来
    om({ s, now }) {
      go(now); realm(320, 186, 1.7, 0.6); const f = ramp(s, 0.2, 3), up = ramp(s, 2.6, 6.2); yama(292, 236, 13); for (let n = 0; n < 260; n++) { const v = (RND[n] + now * 0.08) % 1, a = Math.PI * (0.94 + RND[n + 260] * 1.12), d = 16 + v * 330 * f; ell(292 + Math.cos(a) * d, 230 + Math.sin(a) * d * 0.6, 1.4 + RND[n + 90], 1.4 + RND[n + 90]); fill(`rgba(${GOLD},${0.95 * Math.sin(Math.PI * v)})`); } const y = lerp(238, 140, up); veil(up, () => { glow(120, y + 20, 90, GOLD, 0.6); for (let n = 0; n < 90; n++) { const a = n * 2.4, d = Math.sqrt(n / 90); ell(120 + Math.cos(a) * d * 60, y + 22 + Math.sin(a) * d * 11 + Math.sin(now + n) * 1.5, 1.9, 1.9); fill(`rgba(255,226,158,0.95)`); } }); if (up < 0.1) mat(120, 254, 22); naci(120, y, 11, 1, 0.2 + 0.8 * up);
    },
    // 兵器砍下来，罐子碎了一地；里面的光还是原样
    slain({ s, now }) {
      go(now); night(214, '#26222c'); const h = ramp(s, 1.9, 2.3), f = ramp(s, 2.2, 4), P = () => sh('M178 92 L222 92 L217 106 C268 122 262 206 218 222 L182 222 C138 206 132 122 183 106 Z'); if (h < 0.95) { P(); fill('#7a4a36'); g.save(); P(); g.clip(); glow(200, 164, 60, GOLD, 0.9); g.restore(); P(); ink(CLAY, 1, 2.2); ell(200, 92, 23, 5); fill('#24141a'); ink(CLAY, 1, 1.6); } else for (let n = 0; n < 15; n++) { const a = (n / 15) * TAU, x0 = 200 + Math.cos(a) * 48, y0 = 162 + Math.sin(a) * 58; at(lerp(x0, x0 + Math.cos(a) * 60, f), lerp(y0, 232 + (n % 4) * 8, f * f), a + f * (n % 2 ? 2 : -3), () => { path([[-13, -6], [2, -11], [14, 1], [4, 10], [-9, 7]]); g.closePath(); fill(n % 2 ? '#7a4a36' : '#8a5640'); ink(CLAY, 1, 1.2); }); }
      me(200, 162, 1.1 + 0.4 * f); at(lerp(330, 238, h) + 50 * ramp(s, 2.5, 4), lerp(60, 130, h) + 98 * ramp(s, 2.5, 4) ** 2, lerp(0.5, -0.75, h) - 0.7 * ramp(s, 2.5, 4), () => { path([[-6, 0], [-9, -56], [0, -74], [9, -56], [6, 0]]); g.closePath(); fill('#a87a4a'); ink('255,226,170', 1, 1.4); seg(0, -2, 0, -66, '110,72,40', 0.8, 1.2); g.beginPath(); g.roundRect(-5, 0, 10, 20, 3); fill('#4a3026'); ink(CLAY, 1, 1.2); });
    },
    // 先是一粒谷子里的一点光，再大到群山都在它里面
    small({ s, now }) {
      go(now); const k = ramp(s, 2.8, 7); sky(1); glow(200, 130, 60 + 380 * k, GOLD, 0.75 * k); for (const [x, y, w, h] of [[-90, 214, 210, 120], [70, 214, 200, 110], [340, 214, 210, 124], [500, 214, 190, 100], [206, 214, 170, 76]]) crag(x, y, w, h, '#30335a'); ground(212, '#1e2c34'); at(200, 250, -0.08, () => { sh('M-96 12 C-54 -16 52 -18 98 0 C54 18 -44 22 -96 12 Z'); fill('#2c5a48'); ink(JADE, 1, 1.4); g.beginPath(); g.moveTo(-96, 12); g.quadraticCurveTo(0, -4, 98, 0); ink(JADE, 0.8, 1); ell(6, -6, 13, 8, 0.2); fill('#c89a48'); ink(BODHI, 1, 1.3); seg(-6, -8, 17, -3, '110,72,40', 0.7, 0.9); }); spark(206, 243, 1, 3); if (k > 0) { me(200, lerp(243, 120, k), 0.4 + 2.2 * k, k); for (const [x, y] of [[70, 130], [340, 112], [206, 154]]) spark(x, y - 10, k, 3); }
    },
    // 坐着没动，脚印却走向四面八方
    sit({ s, now }) {
      go(now); sky(0.9); hills(160, 0.9); ground(166, '#1e3034'); crag(60, 176, 120, 74, '#34365a'); crag(346, 176, 130, 90, '#30335a'); U.river([[300, 300], [330, 250], [420, 236], [820, 230]], 40, 16); const k = ramp(s, 0.6, 6), W = [[[200, 214], [150, 200], [96, 178], [62, 120]], [[200, 214], [250, 196], [310, 172], [342, 104]], [[200, 230], [270, 244], [330, 244], [400, 236]], [[200, 230], [140, 252], [60, 250], [0, 262]]]; W.forEach((P, n) => { steps(P, 0.12, k, 0.95, GOLD); const [x, y] = P[3]; me(x, y - 12, 0.42, ramp(k, 0.75, 1)); void n; }); tree(200, 204, 1.05); mat(200, 238, 26); glow(200, 222, 80, GOLD, 0.4); stu(200, 222, 12, 1, 1);
    },
    // 许多人在争着讲；那点金光落到安静的那一个身上
    chosen({ s, now }) {
      go(now); night(178, '#1e2c34'); const k = ramp(s, 0.8, 4.6); for (const [x, y] of [[40, 212], [72, 236], [34, 254], [108, 212], [98, 258], [150, 232]]) { stu(x, y, 7, 0.85); for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n / 5 + x) % 1; ell(x + Math.sin(n * 4 + x) * 14, y - 10 - t * 26, 1.4, 1.4); fill(`rgba(${LAMP},${0.9 * (1 - t)})`); } } const x = lerp(220, 316, k), y = lerp(54, 236, k * k); me(x, y, 1.2 - 0.3 * k, 1); mat(316, 252, 24); stu(316, 236, 11, 1, k); glow(316, 236, 130 * ramp(s, 4, 6.6) + 2, GOLD, 0.55 * ramp(s, 4, 6.6));
    },
    // 一碗饭：祭司和武士是饭粒，死亡是浇上去的黑汤
    rice({ s, now }) {
      go(now); night(206, '#26222c'); const p = ramp(s, 2.8, 6.8); me(200, 40, 1.1); at(200, 258, 0, () => { ell(0, 0, 112, 17); fill('#2c5a48'); ink(JADE, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 12, -14 + Math.abs(n) * 0.6, n * 16, 13 - Math.abs(n) * 0.8, JADE, 0.5, 0.9); }); const M = () => { g.beginPath(); g.moveTo(112, 214); g.bezierCurveTo(130, 184, 168, 172, 200, 172); g.bezierCurveTo(234, 172, 272, 186, 288, 214); g.quadraticCurveTo(200, 236, 112, 214); g.closePath(); }; M(); fill('#cfc6b0'); ink(BODHI, 1, 1.4); for (let n = 0; n < 150; n++) { const u = RND[n] * 2 - 1, v = RND[n + 130] * (1 - Math.abs(u) ** 1.6); ell(200 + u * 82, 216 - v * 40, 3.6, 1.8, RND[n + 260] * 3); fill(n % 3 ? '#efe8d6' : '#b8ae98'); }
      if (p > 0) { g.save(); M(); g.clip(); ell(206, 180, 12 + 84 * p, 6 + 30 * p); fill('rgba(38,16,40,0.95)'); ink('140,96,156', 1, 1.4); for (let n = 0; n < 6; n++) { ell(170 + n * 15, 180 + (n % 3) * 9, 7, 2, -0.2); if (p > 0.6) ink('150,110,170', 0.7 * p, 1); } g.restore(); } sh('M104 212 C112 252 152 264 200 264 C250 264 290 252 296 212 C250 236 150 236 104 212 Z'); fill('#7a4a36'); ink(CLAY, 1, 1.6); g.beginPath(); g.moveTo(112, 230); g.quadraticCurveTo(200, 262, 288, 230); ink(CLAY, 0.6, 1.1);
      for (let n = 0; n < 10; n++) { const t = ramp(s, 0.1 + n * 0.18, 1.6 + n * 0.18), e = n % 2, x0 = e ? 330 + n * 6 : 30 + n * 7, y0 = 190 + (n % 4) * 14; if (t < 1) light(lerp(x0, 168 + n * 7, t), lerp(y0, 210, t) - Math.sin(Math.PI * t) * 60, lerp(7, 2, t), e ? RED : PRIEST, 1 - t * 0.4); } const pt = ramp(s, 2, 3); at(lerp(330, 262, pt), lerp(90, 118, pt), -1 * pt, () => { g.scale(1.1, 1.1); sh('M-10 -34 L10 -34 L8 -28 C24 -20 20 2 8 6 L-8 6 C-20 2 -24 -20 -8 -28 Z'); fill('#3a2434'); ink(CLAY, 1, 1.5); }); { const e = ramp(s, 5, 6.6); for (let n = 0; n < 34; n++) { const t = (now * 0.3 + RND[n]) % 1; ell(lerp(150 + RND[n + 30] * 100, 200, t), lerp(186, 48, t), 3 * (1 - t * 0.5), 1.6, n); fill(n % 3 ? `rgba(244,236,214,${e * Math.sin(Math.PI * t)})` : `rgba(130,80,140,${e})`); } } if (pt > 0.95 && s < 5) for (let n = 0; n < 26; n++) { const q = (now * 1.3 + RND[n]) % 1; ell(lerp(230, 204, q) + RND[n + 40] * 5, lerp(100, 178, q * q), 2.4, 4); fill('#4a2850'); }
    },
    // 洞穴里两个光挨着：一个像影子，一个像阳光
    shade({ s, now }) {
      go(now); sky(0.6); g.fillStyle = '#26284a'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 90; n++) { const u = L + RND[n] * (R - L), v = -80 + RND[n + 90] * 370; seg(u, v, u - 5, v + 11, PALE, 0.25, 1); } const C = () => sh('M-20 300 L10 232 L-4 178 L38 128 L62 92 L104 74 L132 40 L186 46 L226 22 L286 34 L318 70 L356 88 L372 142 L402 188 L390 240 L424 300 Z'); C(); fill('#0a0c18'); g.save(); C(); g.clip(); const k = ramp(s, 0.6, 4.6); glow(274, 150, 190, GOLD, 0.3 + 0.5 * k); { const q = g.createLinearGradient(150, 0, 230, 0); q.addColorStop(0, 'rgba(6,8,20,0.9)'); q.addColorStop(1, 'rgba(6,8,20,0)'); g.fillStyle = q; g.fillRect(0, 0, 400, 300); } path([[-20, 300], [10, 244], [90, 236], [170, 246], [260, 226], [330, 214], [420, 230], [424, 300]]); g.closePath(); fill('#2c2a38'); ink(CLAY, 0.5, 1); { const q = lerp(96, 176, k); ell(q - 34, 244, 40, 7, 0.06); fill('rgba(4,6,14,0.75)'); } g.restore(); C(); ink(CLAY, 1, 2); me(286, 116, 1.5, 0.3 + 0.7 * k); const x = lerp(96, 176, k); light(x, 214, 10, '112,132,188', 0.95); glow(x, 214, 44, '90,110,170', 0.5);
    },
    // 马车一样样亮起来：坐车的、车、车夫、缰绳、马
    car({ s, now }) {
      go(now); sky(0.9); hills(196, 0.8); ground(202, '#26303a'); road([[-420, 252], [0, 250], [200, 250], [820, 250]], 46, 46, '#4a4048'); const t = (n) => ramp(s, 0.2 + n * 1.35, 1.4 + n * 1.35); glow(150, 150, 110, GOLD, 0.3 * t(0)); chariot(134, 244, 1.42, 0.6 + Math.sin(now) * 0.1, { lit: [0, 1, 2, 3, 4].map(t) });
    },
    // 缰绳垂着，两匹马往两边扯，车歪到沟边
    wild({ s, now }) {
      go(now); sky(0.6); hills(176, 0.8); ground(182, '#2a2630'); const k = ramp(s, 0.2, 5); road([[-420, 268], [40, 262], [160, 246], [230, 220], [330, 196], [460, 188]], 40, 18, '#4a4048'); path([[232, 300], [262, 262], [312, 244], [430, 240], [1120, 236], [1120, 300]]); g.closePath(); fill('#06050a'); ink(CLAY, 0.9, 1.5); chariot(lerp(40, 118, k) + Math.sin(s * 9) * 2 * (1 - k), lerp(246, 254, k), 1.18, s < 6.6 ? s * 9 : 59.4, { lit: [0.7, 1, 1, 1, 1], loose: 0.35 + 0.65 * k, tilt: 0.05 + 0.13 * k + Math.sin(s * 11) * 0.03 * (s < 6.5 ? 1 : 0) }); for (let n = 0; n < 14; n++) { const t = (Math.min(s, 6.8) * 0.9 + RND[n]) % 1; ell(lerp(40, 118, k) - 40 - t * 60, 250 - RND[n + 14] * 20 - t * 16, 4 + t * 7, 3 + t * 4); fill(`rgba(150,132,124,${0.4 * (1 - t)})`); }
    },
    // 缰绳拉直，马跑得齐，一路上到最高处
    steady({ s, now }) {
      go(now); sky(1); hills(170, 0.8); ground(176, '#1e3034'); const k = ramp(s, 0.1, 7), P = [[-40, 262], [80, 254], [190, 230], [262, 186], [322, 122]]; path([[120, 300], [200, 226], [262, 172], [318, 110], [352, 96], [430, 104], [600, 180], [1120, 210], [1120, 300]]); g.closePath(); fill('#2e3a4a'); ink(PALE, 0.7, 1.3); road(P, 44, 12, '#5a4e54'); me(344, 66, 0.9 + 0.5 * k); const [x, y] = along(P, 0.18 + k * 0.6), [u, v] = along(P, 0.2 + k * 0.6); chariot(x - 40, y - 2, lerp(1.05, 0.5, k), s < 7 ? s * 8 : 56, { tilt: Math.atan2(v - y, u - x) * 0.85 });
    },
    // 一层一层往上：花果、缰绳、车夫、大光、雾，最上面是金光
    higher({ s, now }) {
      go(now); sky(1); hills(226, 0.7); const S = [[60, 250, 130], [112, 214, 130], [160, 178, 130], [208, 142, 130], [256, 106, 130], [310, 70, 150]], k = cl(s / 7) * 5, i = Math.min(4, Math.floor(k)), u = k - i; path([[0, 300], [0, 250], ...S.slice(1).flatMap(([x, y], n) => [[x - 44, S[n][1] + 3], [x - 36 + (n % 2) * 5, S[n][1] - 9], [x - 32, y + 14 - (n % 3) * 4], [x - 22, y + 2], [x - 6, y - 2]]), [350, 66], [400, 76], [470, 120], [560, 190], [1120, 230], [1120, 300]]); g.closePath(); fill('#30335a'); ink(PALE, 0.9, 1.5); ground(262, '#1e2c34'); for (let n = 0; n < 40; n++) { const x = 60 + RND[n] * 420, y = 262 - RND[n + 40] * (x * 0.55 - 20); if (y > 262 - (x - 60) * 0.62 && y < 256) seg(x, y, x - 5, y + 10, PALE, 0.25, 0.9); }
      const on = (n) => 0.35 + 0.65 * cl(k - n + 0.6); veil(on(0), () => { for (const [x, y] of [[26, 244], [38, 242], [32, 236]]) { ell(x, y, 5, 6); fill('#d8903c'); ink(GOLD, 1, 1); } blossom(12, 238, 8, 0, PINK, 1); }); veil(on(1), () => { rope(92, 208, 124, 208, 3); rope(96, 201, 126, 203, 4); }); veil(on(2), () => light(150, 166, 6, DEVA, 1)); veil(on(3), () => { glow(200, 124, 40, BODHI, 0.7); light(200, 124, 10, BODHI, 0.9); }); veil(on(4), () => { for (let n = 0; n < 6; n++) murk(252 + Math.cos(n * 2.1) * 16, 92 + Math.sin(n * 1.7) * 6, 26, 13, 0.6, '150,156,196'); }); me(330, 44, 0.9 + 0.5 * cl(k - 4), on(4)); const X = [56, 124, 170, 218, 268, 312], Y = [240, 204, 168, 132, 96, 60]; naci(lerp(X[i], X[i + 1], ramp(u, 0.2, 0.9)), lerp(Y[i], Y[i + 1], ramp(u, 0.2, 0.7)) - Math.sin(Math.PI * ramp(u, 0.2, 0.9)) * 10, 8, 1, 0.2 + 0.16 * k);
    },
    // 话、念头、看见的东西，一层层往里收，收到最里面，静了
    inward({ s, now }) {
      go(now); const k = ramp(s, 0.4, 6.6); night(196, '#1e2830'); glow(200, 190, 60 + 130 * k, GOLD, 0.55 * k); mat(200, 238, 40); const pull = (x, y, d) => { const t = cl(k * 1.6 - d); return [lerp(x, 200, t), lerp(y, 200, t), 1 - t]; }; [[() => tree(0, 30, 0.6), 60, 104, 0.3], [() => cow(0, 14, 0.7), 338, 110, 0.4], [() => gold(0, 10, 0.8), 330, 190, 0.2], [() => blossom(0, 0, 12, 0.3, PINK), 70, 206, 0.1], [() => veena(0, 8, 0.7), 200, 40, 0.5]].forEach(([f, x, y, d]) => { const [u, v, a] = pull(x, y, d); if (a > 0.02) at(u, v, 0, () => { g.scale(0.25 + 0.75 * a, 0.25 + 0.75 * a); veil(cl(a * 1.6), f); }); }); for (let n = 0; n < 60; n++) { const a = n * 2.4 + now * 0.2 * (1 - k), d = 60 + RND[n] * 150, [u, v, q] = pull(200 + Math.cos(a) * d, 150 + Math.sin(a) * d * 0.6, RND[n + 60] * 0.5); if (q > 0.01) { ell(u, v, 1.8, 1.8); fill(`rgba(${n % 2 ? LAMP : GURU},${0.9 * cl(q * 3)})`); } } stu(200, 204, 14, 1, k); me(200, 204, 0.8 * k, 0.6 * k);
    },
    // 路像剃刀的刃那么窄，下面是黑的；醒来的人踩着它走
    razor({ s, now }) {
      go(now); sky(0.6); murk(200, 292, 460, 90, 0.95); const e = (x) => 176 - (x - 40) * 0.1, E = []; for (let x = 40; x <= 372; x += 6) E.push([x, e(x)]); me(384, 92, 1.1);
      path([...E, [376, e(372) + 24], [366, e(366) + 29], [200, e(200) + 27], [60, e(60) + 24], [40, e(40) + 17]]); g.closePath(); { const q = g.createLinearGradient(200, 154, 204, 190); q.addColorStop(0, '#a9b2c2'); q.addColorStop(0.35, '#66707f'); q.addColorStop(1, '#2c323e'); g.fillStyle = q; g.fill(); } ink('150,160,178', 0.7, 1); path(E.map(([x, y]) => [x, y + 8])); ink('30,36,48', 0.6, 1);
      sh('M44 175 L44 194 C28 202 6 206 -8 202 C-18 198 -16 186 -6 183 C10 180 28 180 44 175 Z'); fill('#5a3a2c'); ink(CLAY, 1, 1.4); seg(-2, 192, 34, 187, '40,24,18', 0.8, 1);
      path(E); ink(DEVA, 0.28, 7); path(E); ink('255,255,255', 1, 1.7); { const x = 60 + ((now * 46) % 300); seg(x - 14, e(x - 14), x + 14, e(x + 14), '255,255,255', 0.9, 3.4); }
      const N = 7, u = cl((s - 0.5) / 6.6) * N, i = Math.min(N - 1, Math.floor(u)), k = (i + ramp(u - i, 0, 0.45)) / N, x = lerp(56, 352, k), hop = Math.sin(Math.PI * ramp(u - i, 0, 0.45)) * 5; for (let n = 0; n <= i; n++) { const v = lerp(56, 352, n / N); if (v < x - 6) { ell(v, e(v), 2.6, 1.4); fill(`rgba(${GOLD},0.95)`); } } naci(x, e(x) - 7 - hop, 6.5, 1, 0.2 + 0.6 * k);
    },
    // 从黑沉沉的岩口走出来，外面是金光
    free({ s, now }) {
      go(now); const k = ramp(s, 0.4, 6); sky(1); glow(330, 110, 300, GOLD, 0.35 + 0.35 * k); hills(196, 0.8); ground(202, '#22343a'); me(344, 84, 1.3); path([[-420, -400], [150, -400], [196, 20], [170, 58], [184, 92], [150, 78], [140, 116], [112, 84], [96, 128], [66, 92], [40, 122], [-420, 130]]); g.closePath(); fill('#151222'); ink(CLAY, 0.9, 1.6); path([[-420, 300], [-420, 212], [30, 214], [58, 184], [82, 218], [112, 190], [132, 226], [160, 206], [176, 240], [196, 262], [206, 300]]); g.closePath(); fill('#151222'); ink(CLAY, 0.9, 1.6); yama(34, 160, 13, 1 - 0.4 * k); noose(40, 166, 84, 172, 14, 1); const P = [[96, 166], [150, 170], [210, 196], [282, 206]], [x, y] = along(P, k); naci(x, y - (k > 0.5 ? 6 : 0), 11, 1, 0.2 + 0.8 * k);
    },
    // 火边一圈人听着，祖先也在天上听着；故事一直讲下去
    told({ s, now }) {
      go(now); night(180, '#22303a'); const t = ramp(s, 0.4, 5); altar(200, 226, 1, 1, 2); guru(116, 224, 10); mat(116, 238, 22); for (const [x, y, n] of [[270, 214, 0], [304, 228, 1], [286, 248, 2], [330, 250, 3], [240, 256, 4], [160, 258, 5], [92, 256, 6], [356, 222, 7]]) { mat(x, y + 9, 13); stu(x, y, 6.4, 1, ramp(s, 1 + n * 0.5, 2.4 + n * 0.5)); } for (let n = 0; n < 9; n++) light(40 + n * 40, 76 + Math.sin(n * 2.2) * 14 + Math.sin(now + n) * 3, 4.6, DEVA, 0.75 * t); for (let n = 0; n < 60; n++) { const v = (RND[n] + now * 0.09) % 1; ell(116 + (RND[n + 60] * 300 - 40) * v, 216 - Math.sin(v * 2) * (40 + RND[n + 120] * 90), 1.6, 1.6); fill(`rgba(${GURU},${0.9 * t * Math.sin(Math.PI * v)})`); }
      veil(t * 0.9, () => { darkHall(240, 130, 0.62); naci(176, 122, 6); yama(202, 121, 5.4); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
