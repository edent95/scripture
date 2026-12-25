// 《但以理书》第 1 章，「讲成故事」的写法：一个少年，城没了，家没了，连名字也换了；他在王的饭桌前守住一件自己能作主的事，三年后站在王面前。
// 人是平涂的（people.js），长相在 bible-stage.js，巴比伦王宫在 babylon-stage.js；上帝不画。
import { cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { BABYLON_FOLK, BED, HALL, babylonStage } from './babylon-stage.js';

const START = {
  roof: { cx: 200, cy: 120, z: 0.8, fall: 0 },
  temple: { cx: 200, cy: 130, z: 0.8 },
  road: { cx: 200, cy: 150, z: 0.85 },
  vault: { cx: 200, cy: 140, z: 0.9, shut: 0 },
  gate: { cx: 200, cy: 140, z: 0.75 },
  hall: { cx: 230, cy: 140, z: 0.8, order: 0 },
  line: { cx: 200, cy: 150, z: 0.95, ax: -110, look: 0 },
  study: { cx: 180, cy: 160, z: 1.2, know: 0 },
  room: { cx: 180, cy: 150, z: 1, ax: 420, turn: 0 },
  mats: { cx: 200, cy: 180, z: 1.2, up: 0 },
  table: { cx: 230, cy: 150, z: 0.85, veg: 0, hot: 1, back: 0 },
  deck: { cx: 190, cy: 150, z: 1, near: 0, neck: 0 },
  door: { cx: 200, cy: 150, z: 1.05, ask: 0, yes: 0 },
  water: { cx: 200, cy: 138, z: 0.9 },
  sun: { cx: 230, cy: 150, z: 0.8, sx: 60 },
  stars: { cx: 200, cy: 130, z: 1 },
  court: { cx: 200, cy: 140, z: 0.8, turn: 0, lean: 0, stay: 0 },
  years: { cx: 60, cy: 150, z: 1.2, x: 40 },
  night: { cx: 200, cy: 120, z: 0.8, lit: 0 },
  bed: { cx: 200, cy: 160, z: 1.3, up: 0 },
};
export const BEATS = chain(START, [
  ['城墙外面全是火把', 'roof', 7, { cx: 200, cy: 108, z: 0.95 }],
  ['来到耶路撒冷，把城围住', 'roof', 6, { cx: 352, cy: 112, z: 2.1 }],
  ['他站在屋顶上看那一圈火', 'roof', 6, { cx: 156, cy: 168, z: 2 }],
  ['城守不住了', 'roof', 7, { cx: 240, cy: 140, z: 1.15, fall: 1 }],
  ['兵从里面出来', 'temple', 8, { cx: 215, cy: 150, z: 1.1 }],
  ['车走了很远很远', 'road', 7, { cx: 270, cy: 170, z: 1.25 }],
  ['库房的门关上了', 'vault', 7, { cx: 190, cy: 150, z: 1.25, shut: 1 }],
  ['跟在车后面走的', 'road', 7, { cx: 90, cy: 178, z: 1.7 }],
  ['仰起头', 'gate', 8, { cx: 200, cy: 116, z: 1.05 }],
  ['王叫来了亚施毗拿', 'hall', 7, { cx: 250, cy: 146, z: 1.2 }],
  ['条件很多', 'hall', 6, { cx: 300, cy: 150, z: 2, order: 1 }],
  ['一张脸一张脸地看', 'line', 8, { cx: 190, cy: 158, z: 1.3, ax: 186, look: 1 }],
  ['泥板上全是小小的刻痕', 'study', 7, { cx: 196, cy: 176, z: 2.3 }],
  ['吃的也由王来管', 'table', 6, { cx: 150, cy: 186, z: 2.4 }],
  ['这样养三年', 'hall', 6, { cx: 200, cy: 130, z: 0.8, order: 0 }],
  ['没有人问过他们愿不愿意', 'line', 6, { cx: 236, cy: 150, z: 2.1, ax: 520 }],
  ['从犹大来的，有四个人', 'room', 6, { cx: 150, cy: 166, z: 1.45 }],
  ['给他们一人一个新名字', 'room', 7, { cx: 200, cy: 152, z: 1.05, ax: 282 }],
  ['从今天起叫伯提沙撒', 'room', 5, { cx: 236, cy: 156, z: 2, ax: 282 }],
  ['等脚步声走远了', 'mats', 7, { cx: 200, cy: 188, z: 1.3 }],
  ['睁着眼睛躺在黑暗里', 'mats', 7, { cx: 92, cy: 206, z: 2.4 }],
  ['烤肉冒着热气', 'table', 6, { cx: 245, cy: 158, z: 0.95 }],
  ['别的少年都伸出了手', 'table', 6, { cx: 330, cy: 172, z: 1.7 }],
  ['不用王的美食和王喝的酒', 'table', 6, { cx: 76, cy: 180, z: 2.3 }],
  ['也把手收了回来', 'table', 8, { cx: 150, cy: 176, z: 1.6, hot: 0, back: 1 }],
  ['但以理去找亚施毗拿', 'deck', 6, { cx: 190, cy: 150, z: 1.15 }],
  ['他左右看了看', 'deck', 6, { cx: 206, cy: 162, z: 2, near: 1 }],
  ['他摸了摸自己的脖子', 'deck', 6, { cx: 226, cy: 158, z: 2.5, near: 1, neck: 1 }],
  ['但以理去敲另一扇', 'door', 6, { cx: 190, cy: 150, z: 1.15 }],
  ['给我们蔬菜吃，给我们水喝', 'door', 6, { cx: 184, cy: 166, z: 1.9, ask: 1 }],
  ['站了好一会儿', 'door', 6, { cx: 226, cy: 172, z: 2.6, ask: 0 }],
  ['他点了点头', 'door', 5, { cx: 212, cy: 156, z: 1.6, yes: 1 }],
  ['四碗蔬菜，四杯水', 'table', 7, { cx: 190, cy: 174, z: 1.35, veg: 1 }],
  ['但以理低头喝水', 'water', 7, { cx: 200, cy: 140, z: 1.15 }],
  ['他没有睡着', 'mats', 7, { cx: 130, cy: 176, z: 1.5, up: 1 }],
  ['都站到太阳底下', 'sun', 6, { cx: 240, cy: 150, z: 0.85 }],
  ['又从头看了一遍', 'sun', 8, { cx: 300, cy: 156, z: 1.3, sx: 388 }],
  ['吃蔬菜的四个', 'sun', 7, { cx: 108, cy: 156, z: 1.65, sx: 206 }],
  ['泥板读完一块又一块', 'study', 8, { cx: 180, cy: 150, z: 1.15, know: 1 }],
  ['他能明白梦', 'stars', 7, { cx: 200, cy: 142, z: 1.35 }],
  ['走进王宫的大殿', 'court', 7, { cx: 130, cy: 140, z: 0.9 }],
  ['尼布甲尼撒坐在高处', 'court', 7, { cx: 270, cy: 142, z: 1.4 }],
  ['轮到但以理', 'court', 6, { cx: 250, cy: 154, z: 1.75, turn: 1, lean: 1 }],
  ['没有一个比得上', 'court', 6, { cx: 190, cy: 156, z: 1.5, stay: 1 }],
  ['全国替他占卜念咒的人', 'court', 7, { cx: 60, cy: 152, z: 1.25 }],
  ['一直是一碗蔬菜', 'table', 6, { cx: 74, cy: 190, z: 2.7, veg: 1, hot: 0, back: 1 }],
  ['他在这座宫里做事', 'years', 9, { cx: 300, cy: 154, z: 1.45, x: 320 }],
  ['王宫里有人半夜叫了起来', 'night', 7, { cx: 292, cy: 108, z: 1.7, lit: 1 }],
  ['王做了一个梦', 'bed', 7, { cx: 190, cy: 168, z: 1.7, up: 1 }],
]);

const FOUR = ['daniel', 'friend1', 'friend2', 'friend3'], YOUTH = ['youth1', 'youth2', 'youth3'];

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...BABYLON_FOLK, scribe2: { ...BABYLON_FOLK.steward, top: '#d8c9a8', cloth: '#d8c9a8', shade: '#b5a582', turban: '#8fa8a0', beard: 0 } }), Y = babylonStage(S, K), { poly, limb, box, oval, glow, fade, put, lens, person, cam, flat, ridge, sky, house, palm, donkey, wash } = S, mix = Y.mix;
  /** 走路的脚步跟着走过的距离，停下就站好 */
  const last = {}; const gait = (id, x) => { const go = Math.abs(x - (last[id] ?? x)) > 0.04; last[id] = x; return go ? x * 0.13 : null; };
  const br = (now, n = 0) => Math.sin(now * 1.4 + n) * 0.6;
  const cycle = (x, m) => ((x % m) + m) % m;
  /** 一小束火把：只有几个有光晕 */
  const torch = (x, y, now, big = 0) => { if (big) glow(x, y, 15, 0.55, '255,160,80'); const f = 1 + 0.2 * Math.sin(now * 9 + x * 3); oval(x, y - 1, 1.7, 3 * f, '#ffb04a'); oval(x, y, 0.9, 1.6, '#fff0b8'); limb([[x, y + 2], [x, y + 8]], '#3a2430', 1); };
  /** 四碗蔬菜 */
  const greens = (x, y, k = 1) => put(x, y, k, () => { for (const [u, w, c] of [[-8, -11, '#6f9a4a'], [-2, -14, '#8fb85a'], [5, -13, '#5f8a40'], [9, -10, '#a5c46a'], [1, -10, '#7fae50']]) oval(u, w, 5.4, 4, c); for (const [u, w] of [[-5, -13], [3, -15], [7, -11]]) oval(u, w, 1.8, 1.8, '#e6cf7a'); poly([[-15, -10], [15, -10], [9, 0], [-9, 0]], '#b8703f'); limb([[-15, -10], [15, -10]], '#d99560', 2.4); });
  const cup = (x, y, c = '#b8703f', fillC = '#8fc4d4') => { poly([[x - 5, y - 13], [x + 5, y - 13], [x + 4, y], [x - 4, y]], c); oval(x, y - 13, 5, 1.6, fillC); };
  /** 太阳底下的院子：蓝砖矮墙，棕榈 */
  const yard = (v, now) => { sky('day', v, now, { sun: [330, 20, 14], hills: null }); lens(v, 0.45, () => { Y.ziggurat(40, 196, 0.72); Y.roofs(-900, 1300, 200, 36); for (let i = -6; i < 10; i++) palm(i * 151 + 80, 204, 0.6, now); }); lens(v, 0.85, () => { box(-1500, 116, 3400, 116, '#dbb482'); Y.teeth(-1500, 1900, 116, '#dbb482', 13); Y.glaze(-1500, 160, 3400, 56, 0, 11); Y.rosettes(-1500, 1900, 152, 4.4, 22); for (let i = -9; i < 13; i++) Y.bull(i * 122 + 60, 212, 0.84, 1); limb([[-1500, 217], [1900, 217]], '#e8b44a', 3); }); lens(v, 1, () => { flat(228, '#dcb684'); for (let n = -14; n < 20; n++) limb([[n * 90, 231], [(n * 90 - 200) * 1.7 + 200, 340]], 'rgba(120,80,50,.2)', 1.6); for (const y of [252, 286]) limb([[-1600, y], [1900, y]], 'rgba(120,80,50,.18)', 1.6); }); };

  const SETS = {
    /** 耶路撒冷的夜，城外一圈火把；后来城门破了，火把流进来 */
    roof({ now, p }) {
      const v = cam(p, now), f = p.fall; sky('night', v, now, { hills: null }); fade(0.7 * f, () => sky('fire', v, now, { hills: null }));
      lens(v, 0.55, () => { ridge(150, 34, '#1f2247', 0.012, 1); for (let n = 0; n < 90; n++) { const x = -420 + n * 14, y = 134 + RN[n] * 44 - 12 * Math.sin(x * 0.012 + 1); torch(x, y, now, n % 9 === 4); } });
      lens(v, 0.8, () => {
        // 城外坡上的王，骑着马
        poly([[250, 176], [320, 146], [420, 146], [520, 176]], '#2a2850'); S.steed(352, 147, 0.42, now, '#cfc6d8', '#a59cb4'); person('nebuchadnezzar', 350, 126, { k: 0.4, face: -1, sit: 1, seat: 4, h1: [22, -32] }); for (const x of [312, 324, 388, 402, 416]) { person('guard', x, 148, { k: 0.36, face: -1, h1: [14, -62] }); torch(x - 5, 124, now, x % 3 === 0); }
        const w = mix('#3a3860', '#6a4a56', f), d = mix('#2c2a4e', '#54384a', f); box(-1500, 160, 3400, 100, w); Y.teeth(-1500, 1900, 160, w, 11); for (let n = -7; n < 12; n++) { box(n * 124 - 16, 142, 34, 118, d); Y.teeth(n * 124 - 16, n * 124 + 18, 142, d, 9); }
        box(232, 176, 40, 84, '#14122a'); if (f < 0.5) { box(234, 178, 36, 82, '#5a4038'); limb([[252, 178], [252, 260]], '#33221f', 2); } else glow(252, 208, 70, 0.7 * f, '255,150,70');
      });
      lens(v, 0.92, () => { for (let n = -9; n < 16; n++) if (Math.abs(n * 66 - 252) > 24) house(n * 66, 262 + RN[n + 12] * 10, 0.86, RN[n + 30] > 0.6 ? 0.8 * (1 - f) : 0, mix('#46446c', '#7a5458', f), mix('#38365c', '#5f4048', f)); if (f > 0.05) for (let n = 0; n < 26; n++) { const u = cycle(now * 0.09 + n / 26, 1); if (u > f * 1.2) continue; torch(252 + Math.sin(n * 2.4) * (6 + u * 56), 214 + u * 52, now, n % 6 === 0); } });
      lens(v, 1, () => { box(60, 240, 210, 700, '#54507c'); box(230, 240, 40, 700, '#413e66'); box(54, 234, 222, 9, '#6a668f', 2); person('daniel', 150, 235, { h1: f > 0.3 ? null : [22, -62 + br(now)], nod: lerp(-0.08, 0.3, f), breath: br(now) }); S.jar(92, 235, 0.7, '#6a4a5a'); });
    },
    /** 上帝的殿：兵把器皿搬出来，装上车 */
    temple({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [40, 96, 15], y: 210 });
      lens(v, 0.85, () => {
        box(60, 6, 210, 216, '#e6cfa4'); box(224, 6, 46, 216, '#c8ad80'); box(50, -4, 230, 14, '#f0dcb4', 2); for (let n = 0; n < 11; n++) poly([[60 + n * 20, 22], [69 + n * 20, 32], [78 + n * 20, 22]], '#e0a840'); box(-1500, 116, 1560, 108, '#d3b98e'); box(270, 116, 1700, 108, '#d3b98e'); Y.teeth(-1500, 56, 116, '#d3b98e', 12); Y.teeth(276, 1900, 116, '#d3b98e', 12);
        box(128, 72, 74, 150, '#3a2430'); glow(165, 160, 70, 0.55, '255,190,100'); for (const e of [-1, 1]) { const x = 165 + e * 66; box(x - 9, 52, 18, 170, '#a8683f'); box(x + 3, 52, 6, 170, '#824d2c'); oval(x, 46, 14, 11, '#c98a4a'); for (let n = 0; n < 5; n++) oval(x - 10 + n * 5, 55, 2.4, 2.4, '#e8b44a'); } for (let n = 0; n < 4; n++) box(104 - n * 12, 206 + n * 7, 122 + n * 24, 8, n % 2 ? '#e6cfa4' : '#d3b98e');
      });
      lens(v, 1, () => {
        flat(232, '#c49a68'); const K4 = ['jug', 'bowl', 'basin', 'cup', 'jug'];
        for (let n = 0; n < 4; n++) { const u = cycle(now * 0.065 + n / 4, 1), x = lerp(152, 322, u), y = 214 + 26 * ramp(u, 0, 0.3); person('guard', x, y, { k: lerp(0.86, 1, ramp(u, 0, 0.3)), step: x * 0.13, h1: [23, -54], h2: [18, -52], lean: 0.05 }); Y.vessel(K4[n], x + 24, y - 50, 0.95, n % 2, 0.5); }
        // 车
        put(372, 242, 1, () => { for (const [a, k, q, s] of [['basin', 1, -28, 0], ['jug', 1.1, -4, 1], ['bowl', 1, 20, 0], ['jug', 1, 40, 0]]) Y.vessel(a, q, -36, k, s, 0.6); box(-52, -38, 108, 20, '#8a5a34', 2); for (let n = 0; n < 6; n++) limb([[-46 + n * 19, -37], [-46 + n * 19, -20]], '#6b4326', 1.6); for (const u of [-30, 34]) { oval(u, -14, 15, 15, '#5a3823'); oval(u, -14, 11, 11, '#a8744a'); limb([[u - 11, -14], [u + 11, -14]], '#5a3823', 3); limb([[u, -25], [u, -3]], '#5a3823', 3); } });
        donkey(470, 242, 1.5, now, { face: 1 }); person('arioch', 100, 246, { h1: [26, -64], breath: br(now) });
      });
    },
    /** 往巴比伦的长路：车在前面，被带走的人跟在后面 */
    road({ now, p }) {
      const v = cam(p, now), m = now * 34; sky('dusk', v, now, { sun: [60, 128, 18], hills: null }); lens(v, 0.4, () => { ridge(196, 24, '#8a5a6a', 0.011, 1 + now * 0.02); ridge(214, 12, '#a06c58', 0.016, 2 + now * 0.05); });
      lens(v, 1, () => {
        flat(228, '#c08a5c'); box(-1600, 238, 3600, 36, '#d3a272'); for (let n = 0; n < 34; n++) { const x = cycle(n * 53 - m, 1700) - 650; if (n % 7 === 0) S.bush(x, 232, 0.6, '#8a7a50'); else oval(x, 246 + (n % 4) * 16, 5 + RN[n] * 6, 2.2, n % 2 ? '#a2704a' : '#e2b98a'); }
        const st = now * 4.6; donkey(404, 254, 1.5, now, { go: 1 }); limb([[318, 226], [380, 216]], '#6b4326', 4);
        put(290, 256 + Math.sin(now * 6) * 0.8, 1, () => { for (const [a, q, s] of [['jug', -30, 0], ['basin', 0, 1], ['jug', 26, 0]]) Y.vessel(a, q, -36, 1, s, 0.6); box(-48, -38, 96, 18, '#8a5a34', 2); for (const u of [-26, 28]) put(u, -14, 1, () => { oval(0, 0, 15, 15, '#5a3823'); oval(0, 0, 11, 11, '#a8744a'); limb([[-11, 0], [11, 0]], '#5a3823', 3); limb([[0, -11], [0, 11]], '#5a3823', 3); }, now * 2.2); });
        person('guard', 214, 254, { step: st, h1: [16, -62] }); Y.spear(230, 254);
        ['daniel', 'friend1', 'friend2', 'friend3', 'woman', 'elder', 'man', 'woman2'].forEach((w, n) => { const x = 150 - n * 40; oval(x, 257, 18, 3.6, 'rgba(90,50,40,.3)'); person(w, x, 256, { k: 0.98, step: st + n * 1.3, lean: 0.12, nod: 0.24 + (n % 3) * 0.05 }); }); person('guard', -196, 254, { step: st }); limb([[150 - 12, 196], [150 - 7 * 40, 200]], 'rgba(230,206,160,.0)', 1); S.dust(262, now, 0.13);
      });
    },
    /** 巴比伦神庙的库房：架子上摆着搬来的器皿，门慢慢关上，光只剩一条 */
    vault({ now, p }) {
      const v = cam(p, now), o = 1 - ramp(p.shut, 0.15, 1); wash(['#120f20', '#241c30']);
      lens(v, 1, () => {
        const W = mix('#241d34', '#7a5a4c', o), D = mix('#1a1528', '#5c4238', o); box(-1500, -700, 3400, 940, W); for (let i = 0; i < 40; i++) box(-560 + (i % 10) * 130 + (Math.floor(i / 10) % 2) * 60, 10 + Math.floor(i / 10) * 52, 70, 3, 'rgba(10,6,14,.25)', 1); flat(230, D);
        for (const y of [104, 158, 212]) { box(20, y, 260, 7, mix('#33263a', '#9a6a48', o), 1); } for (const x of [22, 148, 272]) box(x, 60, 7, 172, mix('#2c2032', '#83583c', o));
        [['basin', 60, 104, 0], ['jug', 102, 104, 1], ['bowl', 184, 104, 0], ['cup', 222, 104, 0], ['cup', 244, 104, 1], ['jug', 56, 158, 0], ['bowl', 98, 158, 1], ['basin', 196, 158, 0], ['jug', 246, 158, 0], ['bowl', 62, 212, 0], ['cup', 98, 212, 0], ['cup', 120, 212, 0], ['basin', 194, 212, 1], ['jug', 244, 212, 0]].forEach(([a, x, y, s], n) => Y.vessel(a, x, y, 1.1, s, n % 2 ? 0.7 * o : 0)); if (o < 0.98) box(-1500, -700, 1830, 932, `rgba(14,10,30,${0.62 * (1 - o)})`);
        // 门
        box(330, 50, 104, 182, D); box(340, 60, 84, 172, '#f4d79a'); glow(382, 150, 130, 0.5 * o, '255,226,160'); if (o > 0.02) { poly([[340, 232], [340 + 84 * o, 232], [160 + 150 * o, 340], [40, 340]], `rgba(255,226,160,${0.28 * o})`); poly([[340, 70], [340, 226], [20, 222], [20, 90]], `rgba(255,226,160,${0.1 * o})`); }
        fade(cl(o * 3), () => person('guard', 372, 234, { face: 1, h1: [30, -56], step: null })); const w = 84 * (1 - o); if (w > 1) { box(340 + (84 - w), 60, w, 172, mix('#3a2a34', '#8a5a3c', o)); for (const y of [92, 146, 200]) box(340 + (84 - w), y, w, 7, mix('#5a4438', '#c9963c', o)); }
        if (o < 0.03) limb([[340, 62], [340, 230]], 'rgba(255,226,160,.55)', 1.6);
      });
    },
    /** 但以理第一次看见巴比伦的城门 */
    gate({ now, p }) {
      const v = cam(p, now); Y.city(v, now, { kind: 'day' });
      lens(v, 1, () => { for (const [w, x, y, k, f] of [['man2', 60, 240, 0.52, 1], ['woman', 84, 242, 0.5, 1], ['guard', 154, 236, 0.52, 1], ['guard', 246, 236, 0.52, -1], ['lady', 330, 242, 0.5, -1], ['elder', 360, 244, 0.5, -1]]) person(w, x, y, { k, face: f, breath: br(now, x) }); Y.spear(163, 236, 62); Y.spear(237, 236, 62); FOUR.forEach((w, n) => person(w, [186, 162, 214, 240][n], [262, 258, 259, 263][n], { k: 0.6, face: n > 1 ? -1 : 1, nod: -0.5, breath: br(now, n) })); });
    },
    /** 大殿：王交代亚施毗拿 */
    hall({ now, p }) {
      const v = cam(p, now); Y.hall(v, now);
      lens(v, 1, () => { const o = p.order; person('guard', 442, 214, { face: -1, h1: [14, -62] }); Y.spear(429, 214); person('nebuchadnezzar', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, h1: [lerp(20, 36, o), lerp(-48, -62 + Math.sin(now * 2) * 3, o)], breath: br(now) }); person('ashpenaz', 206, 240, { nod: 0.26 + Math.sin(now * 1.6) * 0.05 * o, lean: 0.12, h1: [15, -54], h2: [11, -50], breath: br(now, 1) }); person('wise1', 96, 240, { breath: br(now, 2) }); person('wise2', 62, 242, { breath: br(now, 3) }); person('guard', -96, 242, { h1: [14, -62] }); Y.spear(-83, 242); person('cupbearer', 148, 238, { h1: [20, -56] }); Y.vessel('jug', 168, 186, 0.7, 0, 0.5); });
    },
    /** 亚施毗拿沿着一排少年走过去 */
    line({ now, p }) {
      const v = cam(p, now); yard(v, now);
      lens(v, 1, () => { const x = p.ax, near = cl(1 - Math.abs(x - 186) / 30); [['youth1', 12], ['friend1', 70], ['youth2', 128], ['daniel', 236], ['friend2', 296], ['youth3', 352], ['friend3', 408]].forEach(([w, u], n) => { oval(u, 243, 20, 4, 'rgba(110,70,44,.3)'); person(w, u, 242, { face: x > u + 6 && x < 480 ? 1 : -1, nod: w === 'daniel' ? lerp(0.3, -0.05, near) : 0.2, breath: br(now, n) }); }); oval(x, 253, 22, 4, 'rgba(110,70,44,.3)'); person('ashpenaz', x, 252, { k: 1.06, step: gait('ash', x), h1: near > 0.6 ? [26, -80] : [15, -52], h2: [10, -50], nod: 0.06 }); if (x < 480) person('scribe2', x - 40, 254, { step: gait('scr', x - 40), h1: [17, -56], h2: [14, -52] }); if (x < 480) Y.tablet(x - 40 + 20, 206, 0.8); });
    },
    /** 学堂：泥板。know 0 刚来，一个字也不认得 → 1 读完一摞又一摞 */
    study({ s, now, p }) {
      const v = cam(p, now), k = p.know; Y.chamber(v, now, { win: [296, 66, 66, 66], lamp: 0 });
      lens(v, 1, () => {
        person('wise1', 292, 240, { face: -1, h1: [30, -52 + Math.sin(now * 2) * 3 * (1 - k)], breath: br(now, 1), nod: 0.15 });
        person('daniel', 168, 240, { sit: 1, seat: 22, h1: [30, -54], h2: [26, -46], nod: lerp(0.3, 0.12, k), breath: br(now) }); box(150, 218, 32, 22, '#8a5f42', 2); put(204, 196, 1, () => Y.tablet(0, 0, 1.15, 1, 0.12));
        box(212, 206, 62, 6, '#8a5f42', 1); box(218, 212, 5, 28, '#6d4832'); box(263, 212, 5, 28, '#6d4832'); limb([[226, 204], [240, 199]], '#e6dcc0', 2.2); for (let n = 0; n < 1; n++) Y.tablet(256, 206, 0.8);
        ['friend1', 'friend2', 'friend3'].forEach((w, n) => { const x = 108 - n * 46; person(w, x, 246, { sit: 1, seat: 12, legs: 'cross', h1: [20, -34], h2: [16, -30], nod: 0.3, breath: br(now, n) }); Y.tablet(x + 21, 222, 0.8); });
        // 读完的泥板，一块一块摞起来
        const n0 = Math.floor(k * ramp(s, 0.3, 6) * 27); for (let n = 0; n < n0; n++) { const c = n % 3, r = Math.floor(n / 3); box(336 + c * 27, 234 - r * 10, 24, 9, ['#cf9a68', '#c08a58', '#dba878'][(n * 2) % 3], 3); for (let q = 0; q < 4; q++) box(340 + c * 27 + q * 5, 237.6 - r * 10, 2.4, 1.6, '#8a5c38'); }
      });
    },
    /** 四个人的住处：新名字 */
    room({ now, p }) {
      const v = cam(p, now); Y.chamber(v, now, { mats: 4 });
      lens(v, 1, () => { const near = cl((400 - p.ax) / 110); FOUR.forEach((w, n) => person(w, 214 - n * 48, 240 + (n % 2) * 3, { k: 0.98, face: near > 0.3 || n % 2 === 0 ? 1 : -1, nod: 0.12 + 0.18 * near, breath: br(now, n) })); person('ashpenaz', p.ax, 242, { k: 1.05, face: -1, step: gait('ashr', p.ax), h1: near > 0.95 ? [30, -66 + Math.sin(now * 1.7) * 2] : null, breath: br(now, 4) }); if (p.ax < 400) person('scribe2', p.ax + 48, 242, { face: -1, step: gait('scr2', p.ax), h1: [18, -56], h2: [15, -52] }); if (p.ax < 400) Y.tablet(p.ax + 29, 204, 0.8); });
    },
    /** 夜里，四张席子 */
    mats({ now, p }) {
      const v = cam(p, now), u = p.up; Y.chamber(v, now, { night: 1, lamp: 0.12, win: [150, 64, 66, 62], shelf: 0 });
      lens(v, 1, () => { poly([[150, 126], [216, 126], [170, 262], [40, 262]], 'rgba(190,205,255,.10)'); FOUR.map((w, n) => [w, n]).reverse().forEach(([w, n]) => { const x = [116, 206, 306, 404][n], y = n % 2 ? 239 : 262; poly([[x - 74, y + 2], [x + 82, y + 2], [x + 90, y + 10], [x - 80, y + 10]], '#8a7450'); oval(x - 58, y - 3, 17, 6, '#6a6480'); Y.sleeper(w, x, y, { up: n === 0 ? u : 0, now: now + n, light: 0.18, turn: Math.sin(now * 0.4 + n) * 0.6, nod: -0.24, h1: n === 0 && u > 0.5 ? [26, -26] : undefined }); }); });
      Y.dim(0.16);
    },
    /** 吃饭的地方：左桌是他们四个，右桌是别国来的少年 */
    table({ s, now, p }) {
      const v = cam(p, now), vg = p.veg > 0.5; Y.chamber(v, now, { win: [250, 60, 70, 60], shelf: 0 });
      lens(v, 1, () => {
        person('cupbearer', 500, 240, { face: -1, h1: [20, -58] }); Y.vessel('jug', 480, 188, 0.8);
        FOUR.forEach((w, n) => { const x = 60 + n * 50, back = n === 0 ? 1 : ramp(p.back * 4.2 - n * 0.9, 0.2, 1), t = vg ? 0.5 + 0.5 * Math.sin(now * 0.9 + n * 1.7) : 1 - back; person(w, x, 240, { sit: 1, seat: 24, h1: vg ? [lerp(22, 14, t), lerp(-44, -66, t)] : [lerp(20, 34, t), lerp(-40, -46, t)], h2: [16, -40], nod: vg ? 0.14 : lerp(n ? 0.1 : 0.2, 0.05, t), face: 1, breath: br(now, n) }); });
        YOUTH.forEach((w, n) => { const x = 316 + n * 48, t = 0.5 + 0.5 * Math.sin(now * 1.3 + n * 2); person(w, x, 240, { sit: 1, seat: 24, h1: [lerp(30, 14, t), lerp(-44, -68, t)], h2: [18, -44], nod: 0.16 * t, breath: br(now, n) }); if (t > 0.5) oval(x + lerp(30, 14, t) + 2, 240 + lerp(-44, -68, t), 5, 3.6, '#a8562f'); });
        for (const [x0, x1] of [[36, 268], [292, 462]]) { box(x0, 202, x1 - x0, 9, '#a8744a', 2); box(x0 + 6, 211, x1 - x0 - 12, 5, '#7d5236'); box(x0 + 12, 214, 10, 30, '#7d5236'); box(x1 - 22, 214, 10, 30, '#7d5236'); }
        if (vg) FOUR.forEach((w, n) => { greens(94 + n * 50, 203, 0.9); cup(75 + n * 50, 203); }); else { Y.platter(150, 204, 1.05, now, p.hot); for (const x of [92, 200, 232]) Y.vessel('cup', x, 203, 0.8, 0, 0.4); for (const x of [92, 200, 232]) oval(x, 187, 5.4, 1.6, '#7a2236'); }
        Y.platter(372, 204, 1.05, now, 1); for (const x of [316, 424, 446]) { Y.vessel('cup', x, 203, 0.8, 0, 0.3); oval(x, 187, 5.4, 1.6, '#7a2236'); }
        if (vg && p.hot > 0.5) for (let n = 0; n < 3; n++) { const q = []; for (let k = 0; k <= 10; k++) q.push([352 - k * 15, 172 - n * 9 - k * 3 + Math.sin(k * 0.9 - now * 1.6 + n) * 5]); limb(q, 'rgba(250,240,226,.22)', 5); }
      });
    },
    /** 平台上，傍晚：但以理求亚施毗拿 */
    deck({ now, p }) {
      const v = cam(p, now); Y.terrace(v, now, { kind: 'dusk' }); const near = p.near, look = near > 0.4 && p.neck < 0.3 ? Math.sin(now * 1.6) : 0;
      lens(v, 1, () => { person('daniel', 176, 242, { h1: [20, -54], h2: [16, -50], nod: 0.12, breath: br(now) }); person('ashpenaz', lerp(262, 236, near), 242, { k: 1.05, face: look > 0.55 ? 1 : -1, lean: 0.16 * near, nod: 0.1 * near + 0.16 * p.neck, h1: p.neck > 0.05 ? [lerp(8, 14, p.neck), lerp(-42, -83, p.neck)] : near > 0.5 ? [22, -62] : null, breath: br(now, 1) }); });
    },
    /** 门边：管事的端着肉 */
    door({ now, p }) {
      const v = cam(p, now), y = p.yes; Y.chamber(v, now, { win: [60, 66, 60, 60], shelf: 0 });
      lens(v, 1, () => { box(292, 84, 84, 148, '#b88f66', 2); box(301, 93, 66, 139, '#6a4632', 1); poly([[301, 93], [318, 100], [318, 238], [301, 232]], '#8f6242'); const nd = y > 0.5 ? 0.14 + 0.16 * Math.sin(now * 5) * cl(1 - (y - 0.5) * 0.4) : 0.3; person('daniel', 160, 242, { h1: [lerp(16, 30, p.ask), lerp(-50, -62 + Math.sin(now * 1.8) * 2, p.ask)], h2: [14, -48], nod: 0.04, breath: br(now) }); person('steward', 244, 242, { face: -1, h1: [27, -52], h2: [18, -51], nod: p.ask > 0.5 ? 0.02 : nd, breath: br(now, 1) }); Y.platter(220, 193, 0.82, now, 0.8); ['friend1', 'friend2', 'friend3'].forEach((w, n) => person(w, 104 - n * 36, 240, { k: 0.97, nod: 0.06, breath: br(now, n + 2) })); });
    },
    /** 低头看碗里的水：水面上一张没有五官的脸 */
    water({ now, p }) {
      const v = cam(p, now); wash(['#8a5f42', '#a8744a', '#b8845a']);
      lens(v, 1, () => { for (let n = -9; n < 14; n++) limb([[n * 74, -400], [n * 74 + 20, 700]], 'rgba(80,46,30,.22)', 3); oval(206, 156, 152, 122, 'rgba(60,32,24,.35)'); oval(200, 142, 148, 120, '#b8703f'); oval(200, 140, 134, 107, '#8a4e2c'); g.save(); g.beginPath(); g.ellipse(200, 142, 124, 97, 0, 0, Math.PI * 2); g.clip(); box(60, 30, 280, 230, '#6fa8bc'); oval(200, 112, 130, 62, '#a9d2da'); const w = Math.sin(now * 1.1) * 2.4; put(200 + w, 152, 1, () => { limb([[0, 40], [0, 86]], '#b07850', 38); poly([[-62, 120], [-46, 74], [46, 74], [62, 120]], '#4f7fa8'); oval(0, -2, 49, 57, '#2a1c1a'); poly([[-48, 0], [-52, 62], [-30, 58], [-30, 10]], '#2a1c1a'); poly([[48, 0], [52, 62], [30, 58], [30, 10]], '#2a1c1a'); oval(0, 10, 36, 45, '#b07850'); poly([[-39, 6], [-34, -26], [0, -44], [34, -26], [39, 6], [20, -13], [-8, -17]], '#2a1c1a'); }); for (let n = 0; n < 6; n++) { const y = 66 + n * 30, x = 200 + Math.sin(now * 0.7 + n * 2) * 14; limb([[x - 70 + n * 6, y], [x - 20, y + Math.sin(now * 1.6 + n) * 3], [x + 60 - n * 5, y]], 'rgba(236,250,252,.34)', 3); } box(60, 30, 280, 230, 'rgba(120,186,200,.2)'); g.restore(); for (const e of [-1, 1]) { limb([[200 + e * 220, 330], [200 + e * 170, 196]], '#4f7fa8', 54); limb([[200 + e * 178, 214], [200 + e * 148, 168]], '#b07850', 36); for (let n = 0; n < 4; n++) limb([[200 + e * (152 - n * 2), 150 + n * 14], [200 + e * (122 - n * 3), 146 + n * 16]], '#b07850', 13); } });
    },
    /** 第十天早上：太阳底下比脸色 */
    sun({ now, p }) {
      const v = cam(p, now); yard(v, now);
      lens(v, 1, () => { FOUR.forEach((w, n) => { const x = 46 + n * 42; oval(x, 243, 21, 4, 'rgba(110,70,44,.3)'); if (p.sx < 230 && p.cx < 150) glow(x + 2, 160, 36, 0.4, '255,240,190'); person(w, x, 242, { k: 1.06, nod: -0.06, breath: br(now, n) }); }); ['youth1', 'youth2', 'youth3', 'youth1', 'youth2'].forEach((w, n) => { const x = 300 + n * 42; oval(x, 243, 19, 4, 'rgba(110,70,44,.3)'); person(w, x, 242, { k: 0.97 + (n % 2) * 0.02, face: -1, lean: 0.1, nod: 0.3 - (n % 3) * 0.05, breath: br(now, n + 4) }); }); const x = p.sx + 20, st = gait('stw', x); oval(x, 257, 21, 4, 'rgba(110,70,44,.3)'); person('steward', x, 256, { k: 1.04, face: st !== null ? (p.cx > 200 ? 1 : -1) : x > 240 && p.cx > 200 ? 1 : -1, step: st, lean: st === null ? 0.14 : 0.03, h1: st === null ? [14, -76] : null, breath: br(now, 9) }); });
    },
    /** 夜里的平台：满天的星 */
    stars({ now, p }) {
      const v = cam(p, now); Y.terrace(v, now, { kind: 'night', lit: 0.8 }); lens(v, 0.12, () => { for (let n = 0; n < 50; n++) oval(-60 + RN[n + 200] * 520, -60 + RN[n + 260] * 190, 1 + RN[n], 1 + RN[n], `rgba(255,244,214,${0.5 + 0.4 * Math.sin(now * 1.2 + n)})`); });
      lens(v, 1, () => person('daniel', 190, 242, { nod: -0.42, h1: [15, -54], h2: [11, -50], breath: br(now) })); Y.dim(0.08);
    },
    /** 三年期满，大殿问话 */
    court({ now, p }) {
      const v = cam(p, now), t = p.turn, st = p.stay; Y.hall(v, now);
      lens(v, 1, () => {
        person('guard', 446, 214, { face: -1, h1: [14, -62] }); Y.spear(433, 214); person('nebuchadnezzar', HALL.seat, HALL.dais, { face: -1, sit: 1, seat: HALL.sitH, lean: 0.24 * p.lean, h1: [lerp(20, 25, p.lean), lerp(-48, -50, p.lean)], breath: br(now) });
        { const x = lerp(246, 128, t); person('ashpenaz', x, 236, { face: t > 0.97 ? 1 : -1, step: gait('ashc', x), nod: 0.1, h1: [16, -54], breath: br(now, 1) }); }
        [['wise1', -76], ['wise2', -44], ['wise3', -108], ['wiseman', -12]].forEach(([w, x], n) => person(w, x, 238, { face: n === 1 && st > 0.5 ? -1 : 1, nod: st > 0.5 ? 0.2 : 0, h1: st > 0.5 && n % 2 ? [16, -74] : [14, -52], breath: br(now, n) }));
        // 答完的少年退到后面
        YOUTH.forEach((w, n) => { const x = lerp(n === 0 ? 196 : 176 - n * 34, 40 - n * 30, n === 0 ? t : 0.0 + t); person(w, x, 244, { face: t > 0.1 && t < 0.95 ? -1 : 1, step: gait('y' + n, x), nod: 0.24, breath: br(now, n) }); });
        [3, 2, 1, 0].forEach((n) => { const x = lerp(74 - n * 34, n ? 178 - n * 34 : 200, t); person(FOUR[n], n ? x : x + 12 * t, 254, { k: 1.03, step: gait('f' + n, x), nod: 0.04, h1: n === 0 && t > 0.9 && st < 0.5 ? [24, -60 + Math.sin(now * 2) * 3] : [14, -54], h2: [11, -50], breath: br(now, n + 5) }); });
      });
    },
    /** 他从柱子后面走过去，走出来时已经老了 */
    years({ now, p }) {
      const v = cam(p, now), old = p.x > 190; Y.hall(v, now, { seat: false, night: 0.25 });
      lens(v, 1, () => { person(old ? 'danielold' : 'daniel', p.x, 252, { k: 1.05, step: gait('yr', p.x), nod: old ? 0.12 : 0, lean: old ? 0.06 : 0, breath: br(now), h1: [15, -52] }); box(152, -300, 76, 570, '#2b63a6'); box(204, -300, 24, 570, '#1f4c84'); for (let y = -60; y < 250; y += 14) limb([[152, y], [228, y]], '#1f4c84', 1); Y.rosettes(152, 228, 60, 5, 19); Y.lion(188, 142, 0.98); Y.rosettes(152, 228, 200, 5, 19); box(144, 246, 92, 24, '#e8b44a', 2); });
    },
    /** 半夜的巴比伦，王宫里亮起一盏灯 */
    night({ now, p }) {
      const v = cam(p, now); sky('night', v, now, { sun: [70, 20, 12], hills: null }); lens(v, 0.35, () => { Y.ziggurat(60, 212, 0.95, 0.95); Y.roofs(-900, 1300, 214, 40, 1, 0, 10); });
      lens(v, 0.8, () => { const c = '#33386c', d = '#282c5a'; box(210, 70, 170, 200, c); box(336, 70, 44, 200, d); Y.teeth(210, 380, 70, c, 12); box(190, 130, 230, 140, '#2c3164'); Y.teeth(190, 420, 130, '#2c3164', 12); Y.rosettes(210, 380, 82, 4, 17, 0.9); for (let n = 0; n < 5; n++) if (n !== 2) box(222 + n * 32, 98, 13, 20, '#171a40', 6); for (let n = 0; n < 6; n++) box(204 + n * 36, 156, 13, 20, '#171a40', 6); const l = p.lit; box(286, 98, 13, 20, `rgb(${Math.round(lerp(23, 255, l))},${Math.round(lerp(26, 212, l))},${Math.round(lerp(64, 130, l))})`, 6); glow(292, 108, 54, 0.75 * l); });
      lens(v, 1, () => { Y.roofs(-900, 1300, 262, 34, 1, 0.0, 44); for (let i = -4; i < 9; i++) palm(i * 143 + 20, 268, 0.8, now); }); Y.dim(0.12);
    },
    /** 王从梦里坐起来 */
    bed({ now, p }) {
      const v = cam(p, now), u = p.up; Y.bedroom(v, now, { night: 1, lamp: lerp(0.2, 0.75, u) });
      lens(v, 1, () => Y.sleeper('nebnight', BED.x, BED.top, { up: u, now, light: lerp(0.3, 0.65, u), turn: Math.sin(now * 3) * (1 - u), nod: 0.14, h1: u > 0.6 ? [14, -56] : undefined }));
    },
  };
  return SETS;
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
