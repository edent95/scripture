// 《路加福音》第 13 章，「讲成故事」的写法：弯了十八年的女人只认得别人的鞋；再留一年的树、窄门、翅膀底下的小鸡，都在说门还开着。
// 耶稣只画光。会堂、街、院子的布景在 gospel-stage.js，比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { GOSPEL_FOLK, LIGHT, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = seen[set] ?? { ...C0, ...BASE[set] }, p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步；朝哪边走就朝哪边看 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const wrap1 = (n) => ((n % 1) + 1) % 1;
const C0 = { cx: 200, cy: 150, z: 1 };
const G = GOSPEL_FOLK, robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const RIM = { rim: 0.5, rimC: LIGHT.rim };

const { START, BEATS: ROWS } = visits({
  tell: { come: 0, down: 0, talk: 0 }, court: { u: 0 }, tower: { fall: 0 }, fig: { part: 0, mad: 0, low: 0, soil: 0, own: 1 },
  syn: { x: -150, bend: 1, grip: 0, up: 0, chief: 0, shame: 0, joy: 0, look: 0 }, feet: {}, puddle: { u: 0 }, ox: { u: 0 },
  palm: { u: 0 }, grow: { u: 0 }, dough: { u: 0, day: 0 }, nest: { u: 0 }, way: { jx: 150, ax: -90, near: 0 }, door: { shut: 0, come: 0, knock: 0, off: 0 }, seat: {}, four: { u: 0 },
  fox: { jx: 236, px: -120, look: 0 }, hen: { hawk: 0, u: 0 }, meal: { x: 60 },
}, [
  ['几个人挤进人群', 'tell', 6, { come: 1, cx: 210, cy: 154, z: 1.05 }],
  ['彼拉多却', 'court', 7, { u: 1, cx: 200, cy: 158, z: 1.15 }],
  ['说完，他们看着耶稣', 'tell', 5, { cx: 200, cy: 172, z: 1.7 }],
  ['你们以为这些加利利人', 'tell', 6, { talk: 1, cx: 250, cy: 162, z: 1.35 }],
  ['他又提起一件大家都知道的事', 'tower', 8, { fall: 1, cx: 210, cy: 146, z: 1.05 }],
  ['带消息来的人低下了头', 'tell', 6, { talk: 0, down: 1, cx: 150, cy: 168, z: 2 }],
  ['耶稣讲了一个故事', 'fig', 7, { part: 1, cx: 200, cy: 146, z: 1.1 }],
  ['去年没有，前年也没有', 'fig', 7, { part: 0, mad: 1, cx: 166, cy: 160, z: 1.7 }],
  ['管园的人手里有斧子', 'fig', 7, { mad: 0, low: 1, cx: 268, cy: 200, z: 2.2 }],
  ['今年再留它一年', 'fig', 6, { low: 0.4, cx: 230, cy: 166, z: 1.4 }],
  ['故事停在这里。树还站着', 'fig', 7, { low: 0, soil: 1, own: 0, cx: 226, cy: 150, z: 1 }],
  ['安息日到了，会堂里坐满了人', 'syn', 6, { cx: 230, cy: 146, z: 0.95 }],
  ['门口进来一个女人', 'syn', 7, { x: -20, cx: 50, cy: 172, z: 1.6 }],
  ['已经十八年了。她认得', 'feet', 7, { cx: 170, cy: 238, z: 3 }, { cx: 100, cy: 238, z: 3 }],
  ['想看一眼天，要等下过雨', 'puddle', 7, { u: 1, cx: 214, cy: 206, z: 1.8 }],
  ['她在最后面靠着柱子站住', 'syn', 6, { x: 54, cx: 110, cy: 160, z: 1.25 }],
  ['前面的声音忽然停了', 'syn', 5, { look: 1, cx: 226, cy: 160, z: 1.55 }],
  ['叫我？她数着地上的石板缝', 'syn', 7, { x: 206, cx: 190, cy: 176, z: 1.7 }],
  ['他把双手按在她身上', 'syn', 6, { grip: 1, cx: 222, cy: 184, z: 2.4 }],
  ['她立刻直起腰来', 'feet', 7, { cx: 160, cy: 164, z: 2.5 }, { cx: 200, cy: 232, z: 2.5 }],
  ['那边坐着一个老邻居', 'feet', 6, { cx: 280, cy: 162, z: 3.3 }],
  ['她举起两只手', 'syn', 6, { bend: 0, grip: 0, up: 1, cx: 214, cy: 150, z: 1.35 }, { bend: 0, grip: 0 }],
  ['说话的是管会堂的人', 'syn', 7, { chief: 1, cx: 372, cy: 164, z: 1.8 }],
  ['女人的手慢慢放了下来', 'syn', 5, { up: 0, cx: 214, cy: 162, z: 1.9 }],
  ['这件事，今天早上他们家家', 'ox', 8, { u: 1, cx: 216, cy: 164, z: 1.25 }],
  ['这个女人是亚伯拉罕的女儿', 'syn', 7, { grip: 0.6, cx: 238, cy: 160, z: 1.6 }],
  ['反对他的人都低着头看地', 'syn', 6, { grip: 0, shame: 1, cx: 410, cy: 170, z: 1.9 }],
  ['屋子里别的人都高兴起来', 'syn', 6, { joy: 1, up: 1, cx: 170, cy: 148, z: 1 }],
  ['它好像一粒芥菜种子', 'palm', 6, { u: 1, cx: 200, cy: 150, z: 1.5 }],
  ['有人把它种在自己的园子里', 'grow', 6, { u: 0.06, cx: 190, cy: 190, z: 1.9 }],
  ['后来它冒了芽，高过了篱笆', 'grow', 8, { u: 1, cx: 204, cy: 132, z: 0.98 }],
  ['有一个女人拿来，藏在三斗面', 'dough', 7, { u: 0.2, cx: 200, cy: 170, z: 1.6 }],
  ['她揉好了，盖上布', 'dough', 8, { u: 1, day: 1, cx: 212, cy: 186, z: 2 }],
  ['散会了，那个女人走到门外', 'nest', 7, { u: 1, cx: 214, cy: 126, z: 1.25 }],
  ['耶稣又上路了', 'way', 6, { jx: 250, cx: 220, cy: 146, z: 0.95 }],
  ['路上有一个人追上来问', 'way', 6, { jx: 290, ax: 228, cx: 256, cy: 160, z: 1.5 }],
  ['那扇门窄得', 'door', 6, { cx: 214, cy: 156, z: 1.3 }],
  ['家主起来把门关上', 'door', 5, { shut: 1, cx: 212, cy: 168, z: 2 }],
  ['外面的人这才跑到', 'door', 6, { come: 1, knock: 1, cx: 180, cy: 160, z: 1.3 }],
  ['门里的声音说', 'door', 5, { cx: 200, cy: 172, z: 2.3 }],
  ['我们在你面前吃过喝过', 'door', 6, { cx: 150, cy: 164, z: 1.6 }],
  ['隔着窗，他们看得见里面', 'seat', 8, { cx: 200, cy: 156, z: 1.3 }],
  ['可是别的路上，远远地', 'four', 8, { u: 1, cx: 200, cy: 146, z: 0.95 }],
  ['有些在后的要成为在前的', 'four', 6, { cx: 206, cy: 138, z: 1.5 }],
  ['问话的人不再问有多少人了', 'way', 6, { near: 1, jx: 336, ax: 300, cx: 306, cy: 158, z: 1.3 }],
  ['就在那时，几个法利赛人赶来', 'fox', 7, { px: 166, cx: 190, cy: 156, z: 1.25 }],
  ['门徒们不说话了', 'fox', 5, { look: 1, cx: 300, cy: 158, z: 1.6 }],
  ['他照旧往前走', 'fox', 7, { jx: 288, cx: 270, cy: 146, z: 1.05 }],
  ['路边的院子里，一只母鸡', 'hen', 7, { hawk: 1, cx: 200, cy: 200, z: 1.5 }],
  ['它张开翅膀，小鸡从四面', 'hen', 7, { u: 1, cx: 206, cy: 218, z: 2.3 }],
  ['说完，他还是朝那座城走去', 'fox', 7, { look: 0, jx: 344, px: 90, cx: 300, cy: 140, z: 1 }],
  ['又到了一个安息日', 'meal', 7, { x: 196, cx: 226, cy: 156, z: 1.1 }],
]);
export const BEATS = ROWS;

const MORE = {
  bent: robe(FOLK.woman, '#7a6f9a', '#5c5378', { wrap: '#cdbfe0', band: '#7a6f9a', sash: '#d9b06a' }), chief: robe(FOLK.nicodemus, '#8f3f4a', '#6d2e38', { wrap: '#f1e6cc', band: '#8f3f4a', beard: '#5a4a40', hair: '#5a4a40', sash: '#e9c27a' }),
  news1: robe(FOLK.man, '#b8703f', '#925530', { gown: 0 }), news2: robe(FOLK.brother2, '#5f8a6f', '#486b55', { gown: 0 }), owner: robe(FOLK.boaz, '#a8483f', '#83342d', { sash: '#f0c46a', wrap: '#f0dfb8', band: '#a8483f' }), keeper: robe(G.farmer, '#8f9a5a', '#6c7642', { gown: 0 }),
  asker: robe(FOLK.jacob, '#4f8f9a', '#3a6d77', { sash: '#e9c27a' }), baker: robe(FOLK.woman2, '#c07a4a', '#985c34', { wrap: '#f0dcb4', band: '#985c34' }), old: robe(FOLK.elder, '#6f8f6a', '#547050', { wrap: undefined }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...G, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, jar, oil, rock, bush } = S, { tone } = X, { crowd, little, block, loaf } = X.A;
  const shade = (x, y, w = 22) => oval(x, y, w, 4, 'rgba(60,40,40,.16)');
  const ox = (x, y, k, now, f = 1, go = 0, c = '#a8714a', d = '#865636') => put(x, y, k, () => { const q = go ? Math.sin(now * 5) * 5 : 0; for (const [u, w] of [[-24, d], [18, d], [-17, c], [25, c]]) limb([[u, -26], [u + (w === c ? q : -q), -2]], w, 7); oval(0, -36, 34, 15, c); oval(18, -44, 14, 11, c); poly([[24, -52], [40, -54], [54, -40], [48, -31], [30, -32]], c); oval(50, -36, 6, 5, '#d8b08c'); limb([[36, -54], [38, -64], [46, -67]], '#efe3c8', 3); limb([[31, -53], [29, -64], [35, -69]], '#efe3c8', 3); limb([[-33, -40], [-40, -20]], d, 3); }, 0, f);
  const bird = (x, y, k, now, c = '#5f7fa8') => put(x, y, k, () => { const f = Math.sin(now * 9 + x) * 5; oval(0, 0, 7, 4.2, c); oval(6, -3, 3.4, 3.2, c); poly([[9, -3], [13, -2], [9, -1.4]], '#e0a040'); poly([[-6, -1], [-14, -3], [-13, 2]], c); poly([[-3, -1], [2, -10 - f], [4, 0]], '#8fb0cc'); });
  /** 弯着腰的女人：bend 1 上身几乎和地面平 */
  const bent = (x, y, b, now, o = {}) => { const st = o.step, w = Math.sin(now * 1.2) * 0.02; person('bent', x, y, { lean: 1.32 * b + w * b, nod: 0.55 * b, h1: b > 0.3 ? [38, -34] : undefined, h2: b > 0.3 ? [24, -26] : undefined, ...o }); if (b > 0.3) { const f = o.face ?? 1; limb([[x + 38 * f, y - 36], [x + 41 * f, y]], '#8a5a34', 3.4); } void st; };
  const patriarchs = [['abraham', 0], ['isaacold', 1], ['jacobold', 2], ['mosesold', 3], ['isaiah', 4]];

  /** 走在路上的一行人；time 不同 */
  const lane = (v, now, time, city) => { X.road(v, now, { time, city }); };

  return named(START, {
    /** 路边，人群围着听；带消息的人从左边挤进来 */
    tell({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'come', now, 1), wk = Math.abs(p.come - B.p.come) > 0.02 ? now * 7 : null, t = Math.sin(now * 2); void st; X.hillside(v, now, { crowd: 0 });
      lens(v, 0.9, () => crowd(20, 420, 232, 16, now, { k: 1.5, seed: 31, spread: 6, face: 0 }));
      lens(v, 1, () => {
        X.jesus(280, 246, now, { bright: 1 + 0.2 * p.talk, lean: -0.1 * p.talk }); person('peter', 338, 240, { face: -1 }); person('john', 372, 236, { face: -1 }); person('woman2', 28, 250, { nod: 0.1 }); person('elder', 66, 252, { nod: 0.1 + 0.2 * p.down });
        person('news2', lerp(-130, 136, p.come), 252, { step: wk && wk + 1, nod: 0.5 * p.down, h1: p.down < 0.5 ? [20, -50] : [6, -40], ...RIM }); person('news1', lerp(-90, 186, p.come), 254, { step: wk, lean: 0.06, nod: 0.55 * p.down, h1: p.down > 0.5 ? [10, -40] : [36, -70 + t * 2], ...RIM });
      });
    },
    /** 圣殿院子空了，只剩丢下的东西和走开的兵 */
    court({ now, p }) {
      const v = cam(p, now); X.court(v, now, { time: 'dusk', crowd: 0 }); lens(v, 1, () => {
        S.altar(300, 236, 1.2); for (let n = 0; n < 7; n++) { const u = wrap1(now * 0.12 + n / 7); oval(300 + Math.sin(u * 6 + n) * 10 * u, 190 - u * 130, 6 + u * 16, 5 + u * 10, `rgba(90,70,90,${0.32 * (1 - u)})`); }
        X.basket(150, 256, 0.9, { time: 'dusk' }); X.cloak(208, 262, 0.8, '#8a5a5a', '#6b4346'); limb([[92, 262], [136, 254]], '#6b4a3a', 3.4); S.sheep(96, 246, 1, now, '#d9c4b4', -1); X.basket(246, 250, 0.7, { time: 'dusk' });
        for (const [n, x] of [[0, 40], [1, 4], [2, -32]]) { const xx = x - 60 * p.u; person('gsoldier', xx, 250 + n * 2, { face: -1, step: now * 4 + n }); limb([[xx - 13, 250], [xx - 13, 134]], '#4a3038', 3); }
      });
    },
    /** 塔倒下来：只有石头和尘土 */
    tower({ now, p }) {
      const v = cam(p, now), u = ramp(p.fall, 0.35, 1); sky('day', v, now, { sun: [80, 34, 16] }); lens(v, 0.7, () => { box(-1500, 196, 3400, 60, '#cdb48a'); for (let n = -9; n < 16; n++) block(n * 74, 214, 66, 40 + RN[n + 20] * 36, { seed: n + 20, dome: n % 4 === 0 }); });
      lens(v, 1, () => { flat(222, '#cdae80'); for (let r = 0; r < 11; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + c, k = ramp(u, 0.02 * (10 - r), 0.55 + 0.04 * (10 - r)), side = (RN[i] - 0.35) * 200, x = lerp(200 + c * 22, 220 + side + c * 9, k), y = lerp(232 - r * 17, 246 - RN[i + 60] * 34 * (1 - Math.min(1, Math.abs(side) / 130)), k * k); put(x, y, 1, () => { box(-11, -16, 22, 16, ['#d8bd92', '#c4a578', '#e0c9a0'][i % 3], 2); box(4, -16, 7, 16, 'rgba(90,60,46,.16)', 1); }, k * (RN[i + 9] - 0.5) * 4); }
        if (u < 0.12) box(192, 40, 92, 10, '#b99b70', 1); const d = Math.sin(Math.PI * cl(u * 0.9)); for (let n = 0; n < 12; n++) oval(90 + n * 26 + Math.sin(now + n) * 6, 244 - RN[n] * 60 * u, 40 + 24 * d, 16 + 16 * d, `rgba(226,200,160,${0.12 + 0.34 * d})`);
        person('man2', 44, 256, { lean: -0.14, h1: [26, -94], h2: [14, -92] }); person('woman', 6, 256, { h1: [14, -78], nod: 0.1 }); });
    },
    /** 葡萄园里的无花果树 */
    fig({ now, p }) {
      const v = cam(p, now), lift = p.part; sky('day', v, now, { sun: [330, 30, 17], hills: ['#a9b08a', '#94a070'] });
      lens(v, 0.8, () => { flat(208, '#b3a566'); for (let r = 0; r < 2; r++) for (let n = -8; n < 16; n++) { const x = n * 62 + r * 30, y = 216 + r * 14; limb([[x, y], [x, y - 34]], '#7a5a3c', 4); limb([[x, y - 32], [x + 62, y - 32]], '#8a6a48', 1.8); for (let m = 0; m < 4; m++) oval(x + m * 16, y - 32 + (m % 2) * 7, 11, 8, m % 2 ? '#5f8a4a' : '#749a55'); if (n % 2) for (let m = 0; m < 4; m++) oval(x + 24 + (m % 2) * 5, y - 20 + m * 3, 3.2, 3.2, '#6a3a6a'); } });
      lens(v, 1, () => { flat(238, '#b8955f'); const w = Math.sin(now * 0.9) * 1.4;
        limb([[222, 246], [224, 200], [214, 160], [186, 132]], '#8a7a6a', 12); limb([[224, 196], [240, 158], [272, 128]], '#8a7a6a', 9); limb([[222, 176], [228, 130], [226, 96]], '#7a6a5c', 8);
        const leaf = (x, y, r, k, c) => put(x, y, k, () => { for (const [a, m] of [[-1.5, 0.8], [-0.75, 1], [0, 1.15], [0.75, 1], [1.5, 0.8]]) limb([[0, 0], [Math.sin(a) * 9 * m, 9 * m * Math.cos(a) * 1]], c, 6.4); }, r);
        for (let n = 0; n < 74; n++) { const a = RN[n] * 6.283, d = Math.sqrt(RN[n + 80]), x = 228 + Math.cos(a) * d * 92 + w, y = 116 + Math.sin(a) * d * 54, near = x < 190 && y > 100 ? lift : 0; leaf(x + near * 10, y - near * 30, (RN[n + 160] - 0.5) * 1.8, 1.05, ['#4f7a42', '#648f4c', '#3f6838', '#7aa257'][n % 4]); }
        const so = p.soil; poly([[164, 250], [282, 250], [296, 260], [150, 260]], so > 0.1 ? `rgba(94,60,40,${so})` : 'rgba(150,120,80,.5)'); if (so > 0.1) for (let n = 0; n < 24; n++) oval(158 + RN[n] * 130, 250 + RN[n + 30] * 9, 6 * so, 3.6 * so, n % 2 ? '#6b4630' : '#4f3426'); else for (let n = 0; n < 6; n++) limb([[170 + n * 20, 251], [178 + n * 18, 258]], 'rgba(96,66,44,.6)', 1.4);
        const ow = lerp(-150, 142, p.own); person('owner', ow, 254, { face: p.own < 0.95 ? -1 : 1, step: p.own < 0.97 && p.own > 0.03 ? now * 6 : null, h1: p.mad > 0.4 ? [38, -58 + Math.sin(now * 5) * 3] : lift > 0.1 ? [34, lerp(-74, -96, lift)] : undefined, h2: lift > 0.4 ? [40, -78] : undefined, lean: 0.08 * p.mad, nod: 0.1 });
        const lo = p.low; person('keeper', 306, 256, { face: -1, sit: lo * 0.95, seat: 20, legs: 'front', lean: 0.55 * lo, nod: 0.3 * lo, h1: lo > 0.3 ? [lerp(20, 50, lo), lerp(-50, -5, lo)] : so > 0.5 ? [22, -58] : [18, -46] });
        if (so > 0.5) { limb([[284, 200], [272, 258]], '#7a5030', 4); poly([[262, 254], [280, 252], [276, 264], [264, 264]], '#8f959c'); jar(336, 258, 0.8, '#8a6a48'); } else { limb([[lerp(288, 330, lo), lerp(208, 254, lo)], [lerp(282, 372, lo), lerp(252, 256, lo)]], '#7a5030', 4.4); put(lerp(282, 370, lo), lerp(246, 252, lo), 1, () => poly([[-3, -6], [-14, -10], [-15, 8], [-3, 4]], '#a8aeb4')); }
      });
    },
    /** 会堂里面；弯腰的女人从左边进来 */
    syn({ now, p, B }) {
      const v = cam(p, now), t = Math.sin(now * 1.3), st = going(p, B, 'x', now, 3), j = p.joy; X.synagogue(v, now, { seated: 5 }); lens(v, 1, () => {
        X.jesus(262, 244, now, { to: [p.x + 14, lerp(178, 208, p.bend)], grip: p.grip, lean: -0.3 * p.grip - 0.1 * p.look, bright: 1.05 });
        person('chief', 388, 246, { face: -1, sit: 1 - p.chief, seat: 22, nod: 0.6 * p.shame, h1: p.shame > 0.4 ? [8, -40] : p.chief > 0.5 ? [34, -76 + Math.sin(now * 5) * 3] : undefined }); person('pharisee', 426, 246, { face: -1, nod: 0.62 * p.shame, h1: p.shame > 0.4 ? undefined : [14, -52] }); person('scribe', 462, 248, { face: -1, nod: 0.55 * p.shame });
        bent(p.x, 248, p.bend, now, { step: st, ...(p.grip > 0.2 || p.bend < 0.5 ? RIM : {}), ...(p.bend < 0.3 ? { nod: -0.18 * p.up, h1: p.up > 0.05 ? [lerp(8, 16, p.up), lerp(-42, -120, p.up) + t * 2 * p.up] : undefined, h2: p.up > 0.05 ? [lerp(0, -4, p.up), lerp(-42, -120, p.up) - t * 2 * p.up] : undefined } : {}) });
        [['man2', 96, 0], ['woman2', 132, 1], ['brother', 164, 2]].forEach(([w, x, i]) => person(w, x - (j > 0.3 ? 20 : 0), 268, { sit: 1 - j, seat: 10, legs: 'cross', nod: -0.06, h1: j > 0.4 ? [16, -116 + Math.sin(now * 4 + i) * 5] : [18, -20], h2: j > 0.4 ? [2, -114 - Math.sin(now * 4 + i) * 5] : undefined }));
      });
    },
    /** 她看见的：先是脚，再往上是腰带，最后是脸。坐着的老邻居在右边 */
    feet({ now, p }) {
      const v = cam(p, now); X.synagogue(v, now, { seated: 0 }); lens(v, 1, () => {
        for (const [w, x, f] of [['man2', 70, 1], ['magdalene', 112, 1], ['brother', 156, 1], ['martha', 198, -1], ['fatherb', 240, -1]]) { shade(x, 248); person(w, x, 248, { face: f, breath: Math.sin(now * 1.3 + x) * 0.6, nod: 0.03 }); for (const u of [-7, 6]) limb([[x + u * f, 245], [x + (u + 6) * f, 244]], '#4a3028', 1.8); }
        box(256, 226, 50, 22, '#8a6442', 2); person('old', 278, 248, { face: -1, sit: 1, seat: 22, nod: -0.05, h1: [24, -50] });
      });
    },
    /** 雨后的水洼里有一块天 */
    puddle({ now, p }) {
      const v = cam(p, now), x = lerp(120, 150, p.u); sky('day', v, now, { sun: [60, 30, 15] }); lens(v, 0.8, () => { for (let n = -4; n < 10; n++) block(-40 + n * 92, 228, 82, 70 + RN[n + 6] * 40, { seed: n + 6, door: n % 2 }); }); lens(v, 1, () => { flat(224, '#a88860'); for (let n = 0; n < 40; n++) oval(-500 + RN[n] * 1400, 232 + RN[n + 40] * 60, 9, 2, 'rgba(90,60,40,.2)');
        oval(250, 254, 78, 17, '#8a6a4a'); g.save(); g.beginPath(); g.ellipse(250, 254, 72, 14, 0, 0, 6.283); g.clip(); box(170, 236, 160, 40, '#6fb0d8'); oval(222, 252, 26, 4, 'rgba(255,255,255,.85)'); oval(240, 249, 16, 4, 'rgba(255,255,255,.85)'); oval(292, 258, 24, 3.4, 'rgba(255,255,255,.7)'); limb([[270, 247], [276, 250], [282, 247]], '#2f4a6a', 1.6); limb([[204 + Math.sin(now) * 2, 262], [236 + Math.sin(now) * 2, 262]], 'rgba(255,255,255,.5)', 1.2); g.restore();
        bent(x, 250, 1, now, { step: p.u < 0.95 ? now * 3 : null }); });
    },
    /** 早上：解开牛，牵去喝水 */
    ox({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.15, 1), go = u > 0.02 && u < 0.97; sky('dawn', v, now, { sun: [330, 140, 18] }); lens(v, 1, () => {
        flat(226, '#b8925f'); box(-60, 96, 150, 144, '#c4a274'); box(-70, 86, 170, 14, '#8a6a4a', 2); box(4, 130, 72, 110, '#5a4030', 2); for (let n = 0; n < 8; n++) limb([[10 + n * 8, 238], [8 + n * 9, 228 - RN[n] * 8]], '#e0b95c', 2); box(20, 214, 46, 16, '#7d5a3e', 2);
        box(256, 224, 92, 34, '#a89482', 3); box(262, 222, 80, 8, '#5f9ab4', 2); limb([[288 + Math.sin(now * 2) * 4, 225], [306 + Math.sin(now * 2) * 4, 225]], 'rgba(255,255,255,.7)', 1.2);
        const x = lerp(70, 206, u), dr = ramp(u, 0.86, 1); person('chief', x + 14, 246, { step: go ? now * 5 : null, h1: [34, -52] }); ox(x, 256, 1.15, now, 1, go); limb([[x + 46, 204], [x + 48, 196]], '#e6d2a0', 2.4); for (let n = 0; n < 3; n++) { const q = wrap1(now * 0.7 + n / 3); if (dr > 0.5) { g.beginPath(); g.ellipse(272 + n * 5, 225, 3 + q * 12, 1 + q * 2.4, 0, 0, 6.283); g.strokeStyle = `rgba(255,255,255,${0.6 * (1 - q)})`; g.lineWidth = 1; g.stroke(); } }
      });
    },
    /** 手心里一粒种子 */
    palm({ now, p }) {
      const v = cam(p, now); S.wash(['#8fae7a', '#c9cf98', '#e9dcae']); lens(v, 0.6, () => { for (let n = 0; n < 12; n++) bush(-60 + n * 52, 262, 2.4, n % 2 ? '#7f9f62' : '#93ae70'); });
      lens(v, 1, () => put(200, 172 - 6 * p.u, 1, () => { const c = '#b57c55', d = '#9a6644'; poly([[-150, 80], [-96, 26], [-58, 14], [-40, 44], [-90, 110], [-150, 130]], '#5f8a6a'); limb([[-94, 28], [-54, 58]], '#e8cf9a', 5); oval(0, 26, 66, 30, d); oval(-2, 20, 64, 28, c); limb([[-58, 28], [-90, 58]], c, 40); for (const [x, y, w, a] of [[52, 4, 18, -0.2], [60, 18, 18, 0], [56, 33, 17, 0.2], [44, 44, 15, 0.42]]) { limb([[x - 16, y], [x + 46 * Math.cos(a), y + 46 * Math.sin(a)]], d, w); limb([[x - 16, y - 2], [x + 45 * Math.cos(a), y - 2 + 45 * Math.sin(a)]], c, w - 3); } limb([[-22, 0], [8, -24], [30, -28]], d, 19); limb([[-22, -1], [8, -26], [30, -30]], c, 16); g.beginPath(); g.ellipse(-4, 20, 40, 14, 0.05, 0.2, 2.6); g.strokeStyle = d; g.lineWidth = 2; g.stroke(); glow(4, 16, 26, 0.8, '255,240,190'); oval(4, 17.4, 3.2, 2, 'rgba(70,40,30,.4)'); oval(4, 15.4, 2.7, 2.6, '#4a2a1c'); oval(3.2, 14.6, 0.9, 0.9, '#c98a5a'); void now; }));
    },
    /** 种下去 → 一棵树 */
    grow({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.08, 1); sky('day', v, now, { sun: [330, 30, 16], hills: ['#a9b08a', '#94a070'] }); lens(v, 1, () => {
        flat(230, '#8f7a4c'); for (let n = -14; n < 24; n++) { limb([[n * 28, 238], [n * 28, 200]], '#8a6a48', 4); } for (const y of [208, 224]) limb([[-500, y], [800, y]], '#9c7a54', 3); for (let n = 0; n < 5; n++) for (let m = 0; m < 9; m++) oval(-60 + m * 62 + n * 12, 246 + n * 9, 5, 2.4, '#6f5a36'); oval(210, 254, 26 + 6 * u, 6, '#5f442c');
        if (u > 0.01) { const h = 176 * u, w = Math.sin(now * 0.9) * 1.6; limb([[210, 254], [208, 254 - h * 0.5], [212 + w, 254 - h * 0.86]], '#7a6a48', 2 + 10 * u); for (const [a, b, c] of [[-60, 0.72, 0.4], [62, 0.76, 0.44], [-34, 0.95, 0.55], [40, 0.98, 0.6]]) limb([[209, 254 - h * c], [210 + a * u + w, 254 - h * b]], '#7a6a48', 1.4 + 5 * u); for (let n = 0; n < 40; n++) { const a = RN[n + 7] * 6.283, d = Math.sqrt(RN[n + 107]); oval(212 + Math.cos(a) * d * 88 * u + w, 254 - h * 0.86 + Math.sin(a) * d * 48 * u, 4 + 17 * u, 3 + 12 * u, ['#6f9a4c', '#86ad58', '#5b8542'][n % 3]); } for (let n = 0; n < 26; n++) oval(130 + RN[n + 40] * 164, 254 - h * (0.6 + RN[n + 70] * 0.5), 3.2 * u, 3 * u, '#f0d04a'); }
        const b = ramp(p.u, 0.7, 1); if (b > 0.02) { for (const [x, y, d, c] of [[158, 122, -140, '#5f7fa8'], [262, 108, 150, '#a8603f'], [216, 72, 60, '#5f7fa8'], [286, 140, 190, '#7a6a5c']]) bird(x + d * (1 - b), y - 60 * (1 - b), 1.05, now, c); poly([[196, 104], [228, 104], [222, 116], [202, 116]], '#7a5a34'); for (let n = 0; n < 3; n++) oval(204 + n * 8, 103, 4, 3.6, '#e9d9b4'); }
        if (p.u < 0.5) { const q = 1 - ramp(p.u, 0.08, 0.3); person('farmer', lerp(60, 168, q), 262, { sit: 0.95 * q, seat: 20, legs: 'front', lean: 0.55 * q, nod: 0.3 * q, h1: q > 0.4 ? [42, -8 + Math.sin(now * 3) * 2] : undefined, face: q > 0.9 ? 1 : -1, step: q > 0.03 && q < 0.6 ? now * 6 : null }); } else person('farmer', 62, 262, { nod: -0.3, h1: [20, -86] });
      });
    },
    /** 三斗面，一块布，一夜 */
    dough({ now, p }) {
      const v = cam(p, now), up = ramp(p.u, 0.45, 1), cov = ramp(p.u, 0.22, 0.42), d = p.day, k = 1 - cov, t = Math.sin(now * 3.4); S.wash([S.poly && '#8f7058', '#a5836a']); lens(v, 1, () => {
        box(-1500, 200, 3400, 60, '#7f5f4a'); flat(240, '#8a6a50'); box(288, 70, 60, 62, '#5f4232', 2); box(294, 76, 48, 50, d > 0.5 ? '#f6cf94' : '#26305c'); if (d < 0.5) { oval(326, 90, 6, 6, '#f1ecd8'); } else { glow(318, 100, 150, 0.5, '255,226,170'); poly([[294, 126], [342, 126], [270, 262], [170, 262]], 'rgba(255,226,170,.2)'); } limb([[318, 76], [318, 126]], '#5f4232', 3); for (let n = 0; n < 3; n++) jar(40 + n * 26, 240, 1 - n * 0.12, ['#b8683c', '#c98a4a', '#a85c34'][n]); oil(120, 150, 1, now, 1 - d); box(104, 152, 34, 5, '#5f4232', 1);
        box(140, 220, 168, 8, '#9a6d47', 2); for (const x of [150, 290]) box(x, 226, 8, 34, '#6b4a32'); const h = 14 + 27 * up; poly([[160, 200], [288, 200], [276, 222], [172, 222]], '#a87c50'); g.beginPath(); g.moveTo(164, 206); g.bezierCurveTo(170, 206 - h * 1.25, 278, 206 - h * 1.25, 284, 206); g.closePath(); g.fillStyle = '#f0dfba'; g.fill(); if (cov > 0.05) fade(cov, () => { g.beginPath(); g.moveTo(156, 212); g.bezierCurveTo(168, 200 - h * 1.32, 280, 200 - h * 1.32, 292, 212); g.closePath(); g.fillStyle = '#c9d6d8'; g.fill(); for (const o of [0.2, 0.5, 0.8]) limb([[lerp(166, 282, o), 208 - h * 0.6 * Math.sin(o * 3.1)], [lerp(160, 288, o), 211]], '#7f9aa8', 2); }); poly([[160, 208], [288, 208], [276, 222], [172, 222]], '#a87c50'); limb([[160, 208], [288, 208]], '#d3a069', 3);
        const away = ramp(p.u, 0.42, 0.56) * (1 - ramp(p.u, 0.84, 1)); person('baker', 136 - 170 * away, 258, { lean: 0.24 * k + 0.06, nod: 0.25, face: away > 0.05 && p.u < 0.6 ? -1 : 1, step: away > 0.03 && away < 0.97 ? now * 6 : null, h1: k > 0.4 ? [58, -58 + t * 4] : [30, -64], h2: k > 0.4 ? [50, -58 - t * 4] : undefined });
      });
    },
    /** 会堂门外，她抬头看树 */
    nest({ now, p }) {
      const v = cam(p, now), x = lerp(60, 146, p.u); sky('day', v, now, { sun: [320, 26, 16] }); lens(v, 1, () => { flat(228, '#cdb084'); block(-190, 240, 236, 170, { c: '#d9c8ac', seed: 4 }); box(-20, 150, 48, 90, '#5a4236', 2); box(-28, 142, 64, 9, '#efe2c6', 1);
        limb([[262, 250], [258, 170], [246, 110]], '#7a5a40', 15); limb([[258, 176], [212, 124], [176, 104]], '#7a5a40', 8); limb([[256, 150], [300, 98]], '#7a5a40', 8); for (let n = 0; n < 34; n++) { const a = RN[n + 17] * 6.283, d = Math.sqrt(RN[n + 67]); const lx = 256 + Math.cos(a) * d * 106 + Math.sin(now * 0.8 + n) * 1.4, ly = 62 + Math.sin(a) * d * 42; oval(lx, ly, 20, 14, ['#5f8a4a', '#77a05a', '#4f7840'][n % 3]); }
        poly([[172, 94], [212, 94], [204, 108], [180, 108]], '#7a5a34'); for (let n = 0; n < 6; n++) limb([[172 + n * 6, 96], [178 + n * 6, 106]], '#a8834c', 1.6); for (let n = 0; n < 3; n++) { const q = Math.max(0, Math.sin(now * 3 + n * 1.7)) * 3; oval(182 + n * 10, 90 - q, 4.6, 4.8, '#8a7a5c'); poly([[179 + n * 10, 87 - q], [182 + n * 10, 81 - q], [185 + n * 10, 87 - q]], '#f0b040'); } bird(lerp(120, 166, ramp(p.u, 0.3, 0.9)), lerp(40, 84, ramp(p.u, 0.3, 0.9)), 1.2, now);
        bent(x, 254, 0, now, { step: p.u < 0.96 ? now * 5 : null, nod: -0.42 * ramp(p.u, 0.6, 1), h1: [18, -44] }); person('old', 14, 252, { h1: [18, -56] }); });
    },
    /** 往耶路撒冷的路上，问话的人追上来 */
    way({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'jx', now, 5), a = going(p, B, 'ax', now, 8); lane(v, now, 'day', 0); lens(v, 0.86, () => { house(20, 222, 1.1); house(96, 224, 0.9); crowd(-180, 160, 232, 14, now, { k: 1.2, seed: 5, face: 1, spread: 8 }); });
      lens(v, 1, () => { X.jesus(p.jx, 252, now, { lean: st ? 0.16 : -0.08 }); person('peter', p.jx + 52, 250, { step: st, face: st ? 1 : -1 }); person('john', p.jx + 88, 252, { step: st && st + 1, face: st ? 1 : -1 }); person('andrew', p.jx - 118, 250, { step: st && st + 2 }); person('james', p.jx - 154, 252, { step: st && st + 3 }); if (p.ax > -88) person('asker', p.ax, 258, { step: a, lean: a ? 0.14 : 0.04, h1: a ? undefined : [30, -68], ...RIM }); });
    },
    /** 夜里的一道长墙，一扇窄门 */
    door({ now, p, B }) {
      const v = cam(p, now), sh = p.shut, c = p.come, st = Math.abs(p.come - B.p.come) > 0.02 ? now * 8 : null, kn = p.knock * (Math.sin(now * 9) > 0 ? 5 : 0); sky('night', v, now, { sun: [70, 14, 12] }); lens(v, 1, () => {
        box(-1500, 56, 3400, 190, '#5c5274'); for (let n = 0; n < 90; n++) box(-900 + RN[n] * 2200, 66 + RN[n + 90] * 160, 34, 12, 'rgba(24,18,50,.2)', 2); box(-1500, 48, 3400, 12, '#776b8f'); flat(242, '#3a3658');
        box(214, 128, 46, 116, '#3f3552', 2); box(219, 133, 36, 111, '#ffd28a'); if (sh < 0.98) { glow(237, 190, 130, 0.55 * (1 - sh)); poly([[219, 244], [255, 244], [310, 330], [150, 330]], `rgba(255,210,138,${0.34 * (1 - sh)})`); } box(219 + 36 * (1 - sh), 133, 36 * sh, 111, '#7a5036'); if (sh > 0.3) { for (const y of [152, 220]) limb([[255 - 34 * sh, y], [254, y]], '#4a3038', 3.4); }
        box(292, 116, 60, 46, '#3f3552', 2); box(297, 121, 50, 36, '#ffd28a'); glow(322, 140, 80, 0.45); for (const [x, q] of [[308, 0], [322, 1], [337, 2]]) { oval(x, 144 + (q % 2) * 2, 4.4, 5, '#8a5a44'); box(x - 6, 149 + (q % 2) * 2, 12, 8, ['#5f8fae', '#a8543a', '#e9dcc0'][q], 2); } limb([[322, 121], [322, 157]], '#3f3552', 2.6);
        if (c > 0.01) [['man', 198, 0], ['rich', 160, 1], ['woman', 124, 2], ['brother2', 86, 3], ['proudman', 48, 4]].forEach(([w, x, i]) => { const q = lerp(x - 330 - i * 20, x, c); person(w === 'proudman' ? 'nabal' : w, q, 254 + (i % 2) * 4, { step: st && st + i, lean: i === 0 && p.knock ? 0.1 : 0.03, h1: i === 0 && !st ? [30 + kn * 0.4, -72] : i === 1 && !st ? [32, -80 + Math.sin(now * 4) * 4] : i === 3 ? [28, -66 + Math.sin(now * 3) * 4] : undefined }); });
        else if (sh < 0.5) { const q = wrap1(now * 0.1); person('widowp', lerp(120, 226, q), 254, { step: now * 5, k: 0.98 }); }
      });
    },
    /** 从窗外看进去：席上坐着的人；外面的人贴着窗 */
    seat({ now, p }) {
      const v = cam(p, now); S.wash(['#c08a5a', '#dba86c']); lens(v, 1, () => {
        box(-1500, 196, 3400, 60, '#a8703f'); for (const x of [96, 200, 304]) { limb([[x, -20], [x, 74]], '#6b452f', 1.6); oil(x, 84, 1.1, now, 1); } patriarchs.forEach(([w, i]) => person(w, 76 + i * 60, 232, { sit: 1, seat: 18, face: i > 2 ? -1 : 1, nod: 0.04, h1: [24, -46 + Math.sin(now * 1.6 + i) * 3] }));
        box(40, 214, 330, 9, '#9a6a44', 2); box(40, 223, 330, 40, '#efe2c6'); limb([[40, 252], [370, 252]], '#a8483f', 3); for (let n = 0; n < 6; n++) n % 2 ? X.cup(70 + n * 52, 214, 0.9) : loaf(70 + n * 52, 214, 1);
        const W = '#2a2444'; box(-1500, -400, 1510, 1300, W); box(390, -400, 1510, 1300, W); box(-20, -400, 440, 440, W); box(-20, 256, 440, 700, W); for (const x of [10, 383]) box(x, 34, 8, 226, '#4a3f66'); box(10, 34, 381, 8, '#4a3f66'); box(4, 252, 392, 10, '#5c5274', 2);
        for (const [w, x, f, i] of [['man', 84, 1, 0], ['rich', 330, -1, 1]]) person(w, x, 330, { k: 1.25, face: f, nod: 0.5, h1: [16, -92 + Math.sin(now * 5 + i) * 1.4], h2: [12, -90] });
      });
    },
    /** 四面的路上都有人来 */
    four({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#7a5670', '#64465e'], y: 176 }); lens(v, 1, () => {
        poly([[-1500, 1000], [-1500, 196], [60, 184], [200, 158], [340, 184], [1900, 196], [1900, 1000]], '#7f5f5c'); const P = [[[-160, 206], [60, 204], [176, 168]], [[560, 206], [340, 204], [226, 168]], [[20, 330], [120, 246], [190, 176]], [[400, 330], [290, 246], [212, 176]]];
        for (const q of P) limb(q, '#b08f78', 11); put(200, 166, 1.15, () => { box(-52, -56, 104, 56, '#c9a27a'); box(-58, -64, 116, 10, '#a07a5a', 1); for (const x of [-38, 26]) box(x, -44, 14, 18, '#ffd28a', 1); box(-8, -40, 17, 40, '#ffd28a', 6); glow(0, -22, 120, 0.7); });
        const C = ['#c98a4a', '#5a8a94', '#a86a7a', '#d8c9a8', '#7a8f5a', '#8a5a9a', '#e0b060', '#4f7ab0']; P.forEach(([a, b, c], r) => { for (let n = 0; n < 6; n++) { const u = wrap1(n / 6 * 0.8 + now * 0.03 + p.u * 0.12 + r * 0.07), m = 1 - u, x = m * m * a[0] + 2 * u * m * b[0] + u * u * c[0], y = m * m * a[1] + 2 * u * m * b[1] + u * u * c[1]; little(x, y + Math.abs(Math.sin(now * 5 + n)) * -1, lerp(r > 1 ? 1.9 : 1.2, 0.7, u), C[(n * 3 + r) % 8], { face: r % 2 ? -1 : 1, wrap: ['#f1ead8', null, '#d9a24a'][(n + r) % 3], skin: ['#5a3622', '#a26a44', '#b57c55'][(n + r) % 3] }); } });
      });
    },
    /** 黄昏的路，前面是那座城；法利赛人从后面赶来报信 */
    fox({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'jx', now, 4), f = going(p, B, 'px', now, 8), back = p.look > 0.5; lane(v, now, 'dusk', 1); lens(v, 1, () => {
        X.jesus(p.jx, 252, now, { lean: st ? 0.18 : -0.08, bright: 1.1 }); person('peter', p.jx + 50, 250, { face: st && !back ? 1 : -1, step: st }); person('john', p.jx + 84, 252, { face: st && !back ? 1 : -1, step: st && st + 1, h1: back ? [20, -84] : undefined }); person('andrew', p.jx + 116, 250, { face: st && !back ? 1 : -1, step: st && st + 2 });
        const fc = f && B.p.px < p.px ? -1 : 1; if (p.px > -118) { person('pharisee', p.px, 254, { face: fc, step: f, lean: 0.1, h1: f ? undefined : [36, -72 + Math.sin(now * 4) * 3] }); person('scribe', p.px - 40, 256, { face: fc, step: f && f + 1, lean: 0.06, h1: [14, -52] }); person('scribe2', p.px - 78, 254, { face: fc, step: f && f + 2 }); }
      });
    },
    /** 院子里的母鸡和小鸡，鹰的影子掠过去 */
    hen({ now, p }) {
      const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: null }); lens(v, 1, () => {
        flat(206, '#b08a62'); house(40, 214, 1.9); for (let n = 0; n < 12; n++) { limb([[150 + n * 26, 214], [150 + n * 26, 180]], '#7d5a44', 4); } limb([[140, 190], [700, 190]], '#8a664c', 3); for (let n = 0; n < 22; n++) limb([[60 + RN[n] * 300, 236 + RN[n + 20] * 40], [68 + RN[n] * 300, 234 + RN[n + 20] * 40]], '#e0bc74', 1.6);
        const hx = lerp(-120, 520, p.hawk); g.save(); g.translate(hx, 256); g.scale(1, 0.34); poly([[34, 0], [14, -8], [2, -58], [-14, -64], [-10, -8], [-34, -12], [-34, 12], [-10, 8], [-14, 64], [2, 58], [14, 8]], 'rgba(50,26,44,.42)'); g.restore();
        const chick = (x, y, f, r) => put(x, y, 1, () => { const q = r ? Math.sin(now * 16 + x) * 2.4 : 0; limb([[-1, -4], [-1 - q, 0]], '#d9883c', 1.6); limb([[2, -4], [2 + q, 0]], '#d9883c', 1.6); oval(0, -8, 6, 5, '#f4cf5a'); oval(5, -13, 3.7, 3.6, '#f8dc78'); poly([[8, -13.6], [11.6, -12.4], [8, -11.6]], '#e08a34'); oval(6, -13.6, 0.7, 0.7, '#3a2a22'); }, 0, f);
        const T = [[94, 250], [126, 268], [290, 262], [316, 246], [256, 276], [150, 240], [338, 270]]; T.forEach(([x, y], i) => { const k = ramp(u, 0.05 + i * 0.06, 0.45 + i * 0.06), ex = 208 + (i - 3) * 9; if (k < 0.97) chick(lerp(x + Math.sin(now + i) * 3, ex, k), lerp(y, 258, k), x < 208 ? 1 : -1, k > 0.02 || p.hawk > 0.1); });
        put(208, 260, 1.5, () => { const w = ramp(u, 0, 0.35), f = Math.sin(now * 3) * 1.4; for (const x of [-4, 5]) limb([[x, -8], [x, 0], [x + 4, 0]], '#d9883c', 2); poly([[-14, -20], [-30, -32 + f], [-32, -20], [-18, -10]], '#7a3f26'); oval(-1, -17, 17, 12, '#a85c34'); poly([[6, -22], [13, -38], [21, -36], [17, -14]], '#a85c34'); oval(17, -37, 5.6, 5.4, '#b8683c'); for (const x of [14, 17, 20]) oval(x, -43, 2.2, 2.8, '#d0382f'); poly([[22, -38], [28, -36], [22, -34.6]], '#e8b04a'); oval(22, -31, 1.8, 3, '#d0382f'); oval(18.6, -38, 0.9, 0.9, '#2a1a18');
          for (const s of [-1, 1]) { const ex = s * lerp(11, 36, w), ey = lerp(-13, -3, w); g.beginPath(); g.moveTo(s * 3, -26); g.quadraticCurveTo(s * lerp(14, 28, w), lerp(-26, -30, w), ex, ey); g.quadraticCurveTo(s * lerp(6, 18, w), lerp(-8, 1, w), s * 1, -7); g.closePath(); g.fillStyle = s > 0 ? '#c07844' : '#93502c'; g.fill(); for (let n = 1; n < 4; n++) limb([[s * lerp(4, 10, w), -20 + n * 3], [lerp(s * 6, ex, 0.4 + n * 0.16), lerp(-10, ey - 1, 0.5 + n * 0.12)]], '#7a3f26', 1.4); }
        });
      });
    },
    /** 又一个安息日：门开着，屋里的人在等 */
    meal({ now, p, B }) {
      const v = cam(p, now); X.town(v, now, { time: 'day', open: 1, lit: 0.6 }); lens(v, 1, () => { for (const [x, w] of [[161, '#3f4f6f'], [341, '#5a4a6f'], [403, '#4a6058']]) { oval(x, 119, 5, 5.6, '#a56d47'); oval(x - 0.5, 116, 5.8, 4, '#f1ead8'); box(x - 7, 124, 14, 3, w); } person('pharisee', 268, 246, { face: -1, h1: [22, -56] }); person('scribe2', 304, 250, { face: -1, nod: 0.05 }); X.jesus(p.x, 254, now, { lean: going(p, B, 'x', now) ? 0.16 : 0 }); person('peter', p.x - 56, 254, { step: going(p, B, 'x', now, 5) }); });
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
