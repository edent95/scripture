// 《创世记》第 7 章，「讲成故事」的写法：还有七天，动物自己来了，门从外面关上，水把方舟托起来，最后只剩水上一点光。
// 人物长相与布景在 bible-stage.js，方舟、挪亚一家、动物在 ark-stage.js。p 里的 cx、cy、z 是镜头；m 是这个布景里正在演哪一段（直接换，不慢慢变）。
import { TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RN, chain } from './people.js';
import { bibleStage } from './bible-stage.js';
import { ARK_FOLK, arkStage } from './ark-stage.js';

const START = {
  straw: { cx: 200, cy: 150, z: 1.05, m: 0, light: 0 },
  count: { cx: 80, cy: 160, z: 1.1 },
  gate: { cx: 200, cy: 150, z: 1, m: 0, x: 0 },
  hills: { cx: 200, cy: 150, z: 1.1, m: 0, come: 0 },
  lions: { cx: 200, cy: 170, z: 1.4, m: 0, shake: 1 },
  crowd: { cx: 20, cy: 160, z: 1.1 },
  shut: { cx: 200, cy: 150, z: 1, m: 0, open: 1 },
  burst: { cx: 200, cy: 160, z: 1.2, b: 0, sky: 0 },
  hear: { cx: 200, cy: 150, z: 1.1, m: 0 },
  lap: { cx: 200, cy: 170, z: 1.3, w: 262 },
  wall: { cx: 120, cy: 160, z: 1.4, x: 40 },
  lift: { cx: 200, cy: 170, z: 1.1, w: 268, storm: 0.25 },
  roof: { cx: 200, cy: 170, z: 1.4, w: 214 },
  sea: { cx: 200, cy: 150, z: 1, far: 0, sink: 0, storm: 0.4, rain: 1, x: 200 },
  still: { cx: 200, cy: 170, z: 1.5, d: 0 },
  quiet: { cx: 200, cy: 170, z: 1.3, m: 0, lamp: 0.7 },
  post: { cx: 200, cy: 150, z: 1.7, n: 0 },
  chores: { cx: 100, cy: 160, z: 1.2 },
  slit: { cx: 200, cy: 170, z: 1.6 },
  night: { cx: 200, cy: 160, z: 1.6 },
  lamp: { cx: 210, cy: 150, z: 1.5, m: 0, wind: 0 },
};
export const BEATS = chain(START, [
  ['那句话来的时候', 'straw', 7, { m: 0, light: 0.2, cx: 210, cy: 164, z: 1.35 }],
  ['耶和华说，「因为我看见', 'straw', 7, { m: 1, light: 1, cx: 200, cy: 128, z: 1 }],
  ['这一次说得更细', 'count', 9, { cx: 330, cy: 150, z: 0.95 }],
  ['因为再过七天', 'straw', 7, { m: 1, light: 0.8, cx: 236, cy: 166, z: 2 }],
  ['走到门口看天', 'gate', 6, { m: 0, cx: 260, cy: 160, z: 1.7 }],
  ['造了那么多年，现在只剩七天', 'gate', 8, { m: 1, cx: 170, cy: 164, z: 1.02 }],
  ['闪扛着麻袋，忽然站住了', 'hills', 8, { m: 0, come: 1, cx: 210, cy: 156, z: 1.2 }],
  ['先走过来的是两头牛', 'hills', 7, { m: 1, cx: 190, cy: 190, z: 1.5 }],
  ['都是一对一对，有公有母', 'gate', 9, { m: 2, x: 250, cx: 150, cy: 160, z: 0.95 }],
  ['没有人去赶，也没有人去叫', 'gate', 7, { m: 2, x: 330, cx: 252, cy: 178, z: 1.8 }],
  ['象走上来的时候', 'gate', 8, { m: 3, x: 200, cx: 190, cy: 170, z: 1.35 }],
  ['鸟从头顶上一对一对飞进门去', 'gate', 7, { m: 4, x: 200, cx: 220, cy: 134, z: 1.25 }],
  ['乌龟走在最后面', 'gate', 8, { m: 5, x: 110, cx: 150, cy: 192, z: 1.8 }],
  ['含给狮子端水，手一直在抖', 'lions', 7, { m: 0, shake: 1, cx: 200, cy: 190, z: 1.9 }],
  ['那一年，挪亚六百岁', 'crowd', 9, { cx: 330, cy: 150, z: 0.95 }],
  ['第七天，天亮得很晚', 'hills', 7, { m: 2, cx: 200, cy: 120, z: 0.85 }],
  ['三个儿子带着妻子', 'gate', 8, { m: 6, x: 230, cx: 150, cy: 160, z: 1.15 }],
  ['挪亚的妻子走到一半', 'gate', 6, { m: 7, x: 60, cx: 70, cy: 178, z: 2 }],
  ['挪亚走在最后', 'hills', 7, { m: 3, cx: 130, cy: 168, z: 1.2 }],
  ['他走了进去。门很重', 'shut', 6, { m: 0, open: 1, cx: 214, cy: 160, z: 1.25 }],
  ['门自己动了', 'shut', 7, { m: 1, open: 0.28, cx: 200, cy: 146, z: 1 }],
  ['外面的光变成一条线', 'shut', 7, { m: 1, open: 0, cx: 186, cy: 156, z: 1.45 }],
  ['就在那一天，「大深渊的泉源', 'burst', 8, { b: 1, sky: 0.3, cx: 200, cy: 180, z: 1.05 }],
  ['水从田里冲上来', 'burst', 8, { b: 1, sky: 1, cx: 200, cy: 120, z: 0.75 }],
  ['方舟里的人只听见声音', 'hear', 7, { m: 0, cx: 214, cy: 164, z: 1.95 }],
  ['大雨下在地上', 'lift', 7, { w: 246, storm: 0.3, cx: 200, cy: 150, z: 0.8 }],
  ['一开始，方舟一动也不动', 'lap', 7, { w: 226, cx: 210, cy: 190, z: 1.6 }],
  ['会漏吗', 'wall', 8, { x: 250, cx: 250, cy: 170, z: 1.7 }],
  ['然后，地板轻轻晃了一下', 'hear', 7, { m: 1, cx: 200, cy: 158, z: 1 }],
  ['水越涨越多，把方舟托起来', 'lift', 9, { w: 176, storm: 0.35, cx: 200, cy: 158, z: 0.95 }],
  ['他们的家在水里露着一角屋顶', 'roof', 8, { w: 146, cx: 200, cy: 160, z: 1.15 }],
  ['方舟没有帆，也没有舵', 'sea', 8, { storm: 0.55, rain: 1, x: 240, cx: 230, cy: 168, z: 1.5 }],
  ['山一座一座矮下去', 'sea', 9, { sink: 0.85, far: 0.4, x: 200, cx: 200, cy: 146, z: 0.95 }],
  ['水往上涨了十五肘', 'sea', 7, { sink: 1.15, far: 0.75, x: 200, cx: 200, cy: 120, z: 0.75 }],
  ['讲到这里，故事慢了下来', 'still', 8, { d: 0, cx: 200, cy: 140, z: 0.8 }],
  ['水面上漂着一只木桶', 'still', 8, { d: 1, cx: 200, cy: 196, z: 1.9 }],
  ['挪亚的妻子坐在墙边', 'quiet', 7, { m: 0, lamp: 0.7, cx: 158, cy: 188, z: 1.75 }],
  ['挪亚想起那个追小羊的孩子', 'quiet', 8, { m: 0, lamp: 0.22, cx: 220, cy: 160, z: 1.2 }],
  ['只留下挪亚和跟他一起在方舟里的', 'sea', 8, { sink: 1.4, far: 1, rain: 1, storm: 0.3, cx: 200, cy: 140, z: 0.95 }],
  ['挪亚在柱子上刻道道', 'post', 8, { n: 40, cx: 218, cy: 160, z: 2.1 }],
  ['每一天都一样', 'chores', 9, { cx: 330, cy: 158, z: 1.1 }],
  ['含再去给狮子端水', 'lions', 6, { m: 1, shake: 0, cx: 210, cy: 180, z: 1.45 }],
  ['有一道窄窄的透光的口', 'slit', 8, { cx: 200, cy: 130, z: 0.95 }],
  ['从前的夜里，地上的灯火连成一片', 'night', 9, { cx: 200, cy: 130, z: 0.8 }],
  ['从门关上到现在', 'lamp', 7, { m: 0, cx: 200, cy: 150, z: 1.05 }],
  ['柱子上的道道', 'post', 6, { n: 150, cx: 204, cy: 156, z: 1.55 }],
  ['火苗忽然自己歪了一下', 'lamp', 7, { m: 1, wind: 1, cx: 232, cy: 178, z: 3 }],
  ['是风。', 'lamp', 8, { m: 2, wind: 1, cx: 200, cy: 128, z: 1.15 }],
]);

const sets = (K) => {
  const S = bibleStage(K, ARK_FOLK), A = arkStage(S), { g } = K, { poly, limb, box, oval, glow, fade, put, lens, person, oil, cam, ridge, flat, sky, above, house, bush, sea, rain } = S;
  /** 洪水的颜色：比平常的海暗 */
  const FLOOD = ['#3b5c70', '#325064', '#294456', '#213848', '#1a2d3b'], flood = (k, now, o) => sea(k, now, { c: FLOOD[Math.min(4, Math.floor(k))], ...o });
  const mod1 = (x) => ((x % 1) + 1) % 1;
  const sack = (x, y, k = 1) => put(x, y, k, () => { oval(0, -12, 13, 14, '#b89464'); oval(4, -10, 8, 11, '#9c7b4e'); limb([[-5, -25], [5, -25]], '#7a5a34', 4); });
  /** 整个屋子跟着水晃 */
  const rock = (now, a, f) => { g.save(); g.translate(200, 300); g.rotate(Math.sin(now * 0.9) * a); g.translate(-200, -300); f(); g.restore(); };
  const clouds = (now, c = ['#1a202c', '#222b39', '#2b3646']) => { for (let n = 0; n < 12; n++) oval(-380 + n * 110 + Math.sin(now * 0.3 + n) * 14, -10 + (n % 3) * 24, 108, 32, c[n % 3]); };
  const stormSky = (v, now, a = 1) => { S.wash(['#10141f', '#26303f', '#55656f']); lens(v, 0.2, () => clouds(now)); if (a < 1) return; };
  /** 端着东西的人：碗在两手中间 */
  const bowl = (x, y, k = 1) => put(x, y, k, () => { poly([[-13, -5], [13, -5], [8, 4], [-8, 4]], '#a8693f'); oval(0, -5, 13, 3.4, '#8ec0d0'); });

  /** 漂着的方舟，后面有山。far 0 近 → 1 很远；sink 山沉下去多少 */
  const drift = ({ now, p }) => {
    const v = cam(p, now), base = 190, k = lerp(0.62, 0.1, p.far), dark = p.sink > 1.3; S.wash(dark ? ['#151c2a', '#2c3b4b', '#6d8088'] : ['#10141f', '#26303f', '#55656f']); lens(v, 0.2, () => clouds(now));
    lens(v, 0.7, () => { for (const [x, h, w, c, d] of [[-140, 120, 170, '#3a4656', '#323d4c'], [60, 92, 130, '#414e5e', '#384452'], [330, 132, 180, '#3a4656', '#323d4c'], [540, 100, 150, '#414e5e', '#384452'], [-420, 90, 150, '#414e5e', '#384452'], [800, 110, 160, '#3a4656', '#323d4c']]) { const y = base + 10 - h + p.sink * 122; if (y > base + 40) continue; poly([[x - w * 0.6, y + h], [x - w * 0.2, y + h * 0.36], [x, y], [x + w * 0.22, y + h * 0.4], [x + w * 0.6, y + h], [x + w * 0.6, y + h + 80], [x - w * 0.6, y + h + 80]], c); poly([[x, y], [x + w * 0.22, y + h * 0.4], [x + w * 0.6, y + h], [x + w * 0.6, y + h + 80], [x + w * 0.1, y + h * 0.7]], d); } });
    lens(v, 1, () => { flood(0, now, { storm: p.storm, base }); const bob = Math.sin(now * 0.8) * (2 + 5 * p.storm) * (1 - p.far * 0.6), y = base + 9 + 14 * (1 - p.far) + bob; A.ark(p.x, y, k, { rot: Math.sin(now * 0.7 + 1) * 0.05 * (0.4 + p.storm), lit: 0.9 }); if (p.far > 0.4) glow(p.x, y - 5, 40, 0.35); for (const n of [1, 2, 3, 4]) flood(n, now + n * 0.7, { storm: p.storm * 0.6, base: base + 4 }); }); if (p.rain > 0.02) rain(now, 0.3 * p.rain);
  };

  return {
    /** 铺干草。0 在铺；1 光从顶下的口进来，他停住听 */
    straw({ now, p, B }) {
      const m = B.p.m, v = cam(p, now); S.wash(['#1a1214', '#20161a']); lens(v, 1, () => { A.hold(240, { now, lamp: 0.75, sway: 0, slit: '#8fc4dc' }); A.rails(-70, 90, 240, 42); A.hay(330, 246, 1.2); A.hay(392, 248, 1); above(214, 236, p.light, now); for (let n = 0; n < 9; n++) limb([[120 + n * 20, 252], [130 + n * 20, 248]], '#d9b65e', 2.4);
        if (!m) { const a = Math.sin(now * 1.8); person('noah', 214, 252, { lean: 0.34 + a * 0.08, h1: [34 + a * 5, -40 - a * 8], h2: [20, -52], nod: 0.1 }); const hx = 214 + 34 + a * 5, hy = 252 - 40 - a * 8; limb([[hx - 34, hy - 28], [hx + 34, hy + 26]], '#8a5a34', 3); for (const o of [-6, 0, 6]) limb([[hx + 33 + o * 0.5, hy + 24 - o * 0.6], [hx + 44 + o * 0.7, hy + 34 - o]], '#8a5a34', 2); for (let n = 0; n < 5; n++) limb([[hx + 34 + n * 4, hy + 30 - n], [hx + 42 + n * 4, hy + 26 + n]], '#e6c878', 2); }
        else { person('noah', 214, 252, { nod: -0.36, h1: [20, -58], h2: [6, -46] }); limb([[234, 252 - 98], [238, 254]], '#8a5a34', 3); for (const o of [-7, 0, 7]) limb([[234, 156], [234 + o, 142]], '#8a5a34', 2); } });
    },
    /** 七对羊、七对鸟，一对别的 */
    count({ now, p }) {
      const v = cam(p, now); S.wash(['#4a3a5c', '#a8746a', '#eab27c', '#f8dca4']); lens(v, 0.2, () => glow(300, 150, 280, 0.7, '255,236,190')); lens(v, 0.6, () => ridge(204, 10, '#b98468', 0.012, 2)); lens(v, 1, () => { flat(224, '#c79a70'); for (let n = 0; n < 7; n++) { const x = -20 + n * 62; S.sheep(x + 6, 238, 1.15, now + n, '#e6dcc6'); S.sheep(x, 256, 1.25, now + n * 2); A.bird(x + 10, 120 + (n % 2) * 26 + Math.sin(now + n) * 4, 1, now + n * 0.3, { kind: 'dove' }); A.bird(x + 34, 132 + (n % 2) * 26 + Math.sin(now + n + 1) * 4, 1, now + n * 0.3 + 0.5, { kind: 'dove' }); } A.beast('camel', 470, 250, 0.95, now); A.beast('camel', 556, 254, 0.95, now + 1); });
    },
    /** 方舟的门口。0 看天；1 搬粮食；2 动物一对对上来；3 象；4 鸟；5 乌龟；6 儿子们上来；7 妻子回头 */
    gate({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now), late = m >= 6, X = 280, Y = 240, gr = late ? '#8f8478' : '#cbb080', R = (u) => A.rampY(u, X, Y); S.wash(['#4f8fc0', '#b5d3d0']);
      lens(v, 1, () => {
        A.arkWall(X, Y, { door: 1, lit: 1 }); box(232, 68, 96, 138, '#5a3222'); g.save(); g.beginPath(); g.rect(232, 68, 96, 138); g.clip(); poly([[232, 206], [250, 178], [310, 178], [328, 206]], '#7d4c30'); glow(280, 120, 105, 1, '255,190,104'); g.restore(); flat(246, gr); if (late) box(-1500, -400, 3400, 1300, 'rgba(24,32,52,.42)');
        if (m === 0) { person('noah', 262, 206, { k: 0.66, face: -1, nod: -0.4, h1: [10, -92], h2: [-8, -40] }); poly([[150, 246], [262, 212], [240, 246]], 'rgba(255,240,200,.18)'); }
        if (m === 1) { ['shem', 'ham', 'japheth', 'shemwife', 'hamwife', 'japhethwife'].forEach((w, n) => { const u = mod1(now * 0.035 + n / 6), x = lerp(-110, 300, u); fade(cl((300 - x) / 14), () => { person(w, x, R(x), { k: 0.62, step: now * 5 + n, lean: 0.16, h1: [6, -90], h2: [-6, -86] }); sack(x - 3, R(x) - 50, 0.72); }); }); for (const [x, y] of [[-60, 262], [-36, 266], [-48, 246], [-14, 264]]) sack(x, y, 0.9); person('noah', 58, 270, { k: 0.66, h1: [24, -70], nod: -0.05 }); person('noahwife', 26, 272, { k: 0.62, h1: [20, -48] }); }
        if (m === 2) { const x = p.x + 40 + s * 7; A.pairs(['ox', 'lion', 'deer', 'bear', 'goat', 'wolf', 'camel'], x, R, 0.56, now, { far: 318 }); person('noah', 262, 270, { k: 0.72, face: -1, nod: -0.06, h1: [14, -56] }); person('noahwife', 298, 270, { k: 0.68, face: -1 }); }
        if (m === 3) { const u = 60 + s * 12, bend = 3 * Math.abs(Math.sin(now * 2.5)); for (const o of [-112, 0]) A.beast('elephant', u + o, R(u + o) + bend, 0.7, now + o, { go: 1 }); poly([[X - 334, Y + 2], [X - 54, Y - 34], [X - 54, Y - 26], [X - 330, Y + 9]], '#a87c52'); person('noah', 306, 206, { k: 0.64, face: -1, nod: 0.05, h1: [18, -60] }); ['shem', 'ham', 'japheth'].forEach((w, n) => person(w, 262 + n * 34, 272, { k: 0.72, face: -1, h1: [16, -58], h2: [8, -56], nod: -0.05 })); }
        if (m === 4) { for (let n = 0; n < 14; n++) { const u = mod1(now * 0.13 + Math.floor(n / 2) / 7), q = n % 2, x = lerp(-90, 290, u), y = lerp(30 + (n % 4) * 12, 128, u * u) + q * 15 + Math.sin(now * 2 + n) * 4; fade(cl((290 - x) / 26), () => A.bird(x - q * 14, y, lerp(1.15, 0.62, u), now + n * 0.21, { kind: ['dove', 'swift', 'red', 'gold', 'raven', 'dove', 'swift'][Math.floor(n / 2)] })); } person('noah', 262, 270, { k: 0.72, nod: -0.4, face: -1, h1: [14, -88] }); person('japhethwife', 300, 272, { k: 0.68, nod: -0.4, face: -1 }); person('japheth', 330, 272, { k: 0.72, nod: -0.4, face: -1 }); }
        if (m === 5) { const x = 40 + s * 6; A.beast('tortoise', x + 34, R(x + 34), 0.86, now, { go: 1 }); A.beast('tortoise', x, R(x), 0.86, now + 1, { go: 1 }); ['noah', 'noahwife', 'shem', 'shemwife'].forEach((w, n) => person(w, 236 + n * 21, 206, { k: 0.6, face: -1, nod: 0.18 })); ['ham', 'hamwife', 'japheth', 'japhethwife'].forEach((w, n) => person(w, 190 + n * 24, 268, { k: 0.66, face: -1, nod: 0.16, h1: n === 2 ? [18, -34] : null })); }
        if (m === 6) A.family(150 + s * 14, R, { k: 0.62, gap: 52, go: 1, now, who: ['shem', 'shemwife', 'ham', 'hamwife', 'japheth', 'japhethwife'] });
        if (m === 7) { person('noahwife', 78, R(78), { k: 0.66, face: -1, nod: 0, h1: [12, -58], h2: [8, -56] }); person('japhethwife', 190, R(190), { k: 0.62, step: now * 4 }); person('noah', 20, R(20) + 2, { k: 0.66, h1: [20, -50] }); }
        A.arkDoor(X, Y, { door: 0.9 }); if (late) lens(v, 0, () => {});
      });
    },
    /** 从方舟这边往外看。0 山脚下的尘土；1 牛和狮子走近；2 第七天的云；3 村子的炊烟，挪亚回头 */
    hills({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now), dull = m >= 2; if (dull) { S.wash(['#2a3240', '#4a5662', '#8d958e']); } else sky('day', v, now, { hills: null, sun: null });
      lens(v, 0.4, () => { ridge(170, 60, dull ? '#4a535c' : '#8e9a9a', 0.009, 1); }); if (dull) lens(v, 0.3, () => clouds(now, ['#353e4a', '#414b56', '#4b555e'].map((c) => c))); if (m === 2) lens(v, 0.4, () => { for (let n = 0; n < 9; n++) oval(-240 + n * 110 + Math.sin(now * 0.25 + n) * 10, 98 + (n % 2) * 14, 92, 24, n % 2 ? '#3b444f' : '#46505a'); });
      lens(v, 0.6, () => ridge(200, 14, dull ? '#5b6156' : '#93a072', 0.012, 3));
      lens(v, 1, () => { flat(210, dull ? '#7d7a62' : '#bfae78'); poly([[250, 208], [262, 208], [330, 300], [330, 900], [60, 900], [120, 300]], dull ? '#948a72' : '#d9c594');
        if (m !== 1) for (const [x, k] of [[-120, 0.62], [-78, 0.7], [-34, 0.6], [6, 0.7], [44, 0.6]]) { house(x, 218, k, 0, ...(dull ? ['#9a8f80', '#7f7568'] : [])); if (dull) for (let n = 0; n < 4; n++) { const u = mod1(now * 0.08 + n / 4 + x * 0.01); oval(x + 6 + Math.sin(u * 5) * 4 + u * 12, 218 - 60 * k - u * 60, 3 + u * 9, 3 + u * 7, `rgba(206,206,200,${0.4 * (1 - u)})`); } }
        if (m === 0) { const c = p.come; for (let n = 0; n < 22; n++) { const x = lerp(470, 236, c * (1 - n * 0.02)) + n * 13, y = 204 + (n % 3) * 2; oval(x, y - 9 - (n % 4) * 3, 17, 9, 'rgba(232,206,160,.5)'); oval(x, y, 3.4, 2.4, ['#7a4a2d', '#8f8b93', '#aa7734', '#54433a'][n % 4]); limb([[x - 2, y + 1], [x - 2, y + 4]], '#54433a', 1); limb([[x + 2, y + 1], [x + 2, y + 4]], '#54433a', 1); } person('shem', 128, 268, { h1: [38, -80], h2: [-6, -88], nod: -0.04 }); sack(119, 268 - 84, 1.05); person('noah', 66, 272, { nod: -0.05, h1: [12, -52] }); }
        if (m === 1) { const x = 250 - s * 9; A.beast('lioness', x + 236, 236, 0.9, now + 1, { face: -1, go: 1 }); A.beast('lion', x + 128, 240, 0.95, now, { face: -1, go: 1 }); A.beast('cow', x + 10, 246, 0.95, now + 2, { face: -1, go: 1 }); A.beast('ox', x - 96, 252, 1, now, { face: -1, go: 1 }); S.dust(250, now, 0.2); }
        if (m === 3) { person('noah', 262, 268, { face: -1, nod: 0.03, h1: [12, -50] }); box(330, -300, 1500, 1200, '#33292a'); poly([[300, 300], [330, 226], [330, 300]], '#6b4f3a'); limb([[330, -300], [330, 300]], '#80604a', 8); } });
      if (m === 2) lens(v, 1, () => A.ark(232, 262, 0.62, { door: 1, lit: 0.8, ramp: 1 }));
    },
    /** 给狮子端水。0 手抖；1 不抖了 */
    lions({ now, p, B }) {
      const m = B.p.m, v = cam(p, now); S.wash(['#1a1214', '#20161a']); const sh = Math.sin(now * 22) * 1.7 * p.shake; lens(v, 1, () => rock(now, m ? 0.012 : 0, () => { A.hold(240, { now, lamp: 0.85, sway: m, slit: m ? '#6d8290' : '#8fc4dc' }); A.hay(350, 243, 1.1); A.beast('lioness', 356, 240, 0.92, now, { face: -1, rest: 1 }); const dip = 0.5 + 0.5 * Math.sin(now * 1.6); put(266, 246, 0.95, () => put(0, 0, 1, () => A.beast('lion', 0, 0, 1, now, { face: -1 }), -0.1 - dip * 0.02)); A.rails(228, 480, 252, 30); person('ham', 164, 252, { lean: 0.32, h1: [37 + sh * 0.4, -48 + sh], h2: [31, -46 + sh], nod: m ? 0.1 : -0.12 }); bowl(164 + 40, 252 - 49 + sh, 1); if (p.shake > 0.4) for (let n = 0; n < 3; n++) { const u = mod1(now * 1.3 + n / 3); oval(204 + (n - 1) * 9, 206 + u * 44, 1.6, 2.4, `rgba(150,200,220,${1 - u})`); } if (m) { person('hamwife', 104, 254, { k: 0.94, h1: [24, -50], h2: [20, -46] }); A.hay(140, 256, 0.6); } }));
    },
    /** 满船舱的动物，镜头走过去 */
    crowd({ now, p }) {
      const v = cam(p, now), br = 1 + 0.02 * Math.sin(now * 1.3); S.wash(['#1a1214', '#20161a']); lens(v, 1, () => { A.hold(240, { now, lamp: 0.8, sway: 0, slit: '#7fa8c0' }); for (const [q, x, k, f, r] of [['giraffe', -110, 0.9, 1, 0], ['ox', -24, 0.9, 1, 1], ['cow', 70, 0.9, -1, 1], ['elephant', 214, 0.98, 1, 0], ['bear', 366, 0.95, -1, 1], ['deer', 430, 0.9, 1, 0], ['doe', 490, 0.9, -1, 1], ['camel', 590, 0.9, -1, 0]]) A.beast(q, x, 240, k * br, now + x, { face: f, rest: r }); for (let n = 0; n < 7; n++) A.bird(100 + n * 34 + (n > 3 ? 90 : 0), 66, 0.85, now, { kind: ['dove', 'dove', 'swift', 'swift', 'red', 'red', 'raven'][n], fly: 0, face: n % 2 ? -1 : 1 }); A.rails(-150, 150, 244, 34); A.rails(330, 630, 244, 34); A.beast('goat', 286, 256, 0.95, now); person('noah', 330, 262, { k: 0.95, h1: [26, -66], nod: -0.1, face: 1 }); oil(355, 200, 1.1, now); });
    },
    /** 从里面看门。open 门缝多宽 */
    shut({ now, p, B }) {
      const m = B.p.m, o = cl(p.open), v = cam(p, now); S.wash(['#0d090c', '#130d10']); lens(v, 1, () => { const lum = 0.12 + 0.5 * o; box(-1500, -400, 3400, 646, A.mix('#171013', '#5a3e30', lum)); for (let r = 0; r < 24; r++) limb([[-1500, -390 + r * 27], [1900, -390 + r * 27]], 'rgba(14,8,10,.5)', 2); flat(240, A.mix('#120c0e', '#4a3228', lum)); const L = 178, W = 130, T = 36, w = W * o;
        if (w > 0.4) { box(L, T, w, 204, '#a9b1ac'); box(L, T, w, 60, '#7d8890'); g.save(); g.beginPath(); g.rect(L, T, w, 204); g.clip(); ridge(190, 26, '#7f877c', 0.016, 1); box(L, 206, W, 40, '#8f8a72'); for (const [x, k] of [[196, 0.3], [216, 0.34], [238, 0.3]]) { house(x, 210, k, 0, '#a39888', '#857a6c'); limb([[x, 188], [x + 3, 170], [x + 1, 154]], 'rgba(220,220,214,.4)', 3); } poly([[L + 20, 206], [L + 40, 206], [L + 90, 260], [L - 10, 260]], '#a87c52'); g.restore(); glow(L + w / 2, 140, 60 + 150 * o, 0.25 + 0.4 * o, '214,224,222'); poly([[L, 240], [L + w, 240], [L + w * 1.7 - 60 * o, 420], [L - 90 * o - 6, 420]], `rgba(206,214,206,${0.3})`); }
        if (o < 0.995) { box(L + w, T, W - w, 204, '#3b2a24'); for (let n = 1; n < 6; n++) limb([[L + w + ((W - w) * n) / 6, T], [L + w + ((W - w) * n) / 6, 240]], '#231816', 2); for (const y of [76, 196]) limb([[L + w, y], [L + W, y]], '#1d1412', 8); limb([[L + w, T], [L + w, 240]], o > 0.01 ? '#cfd6d0' : '#2a1d1a', 2); }
        for (const q of [[L - 12, T - 12, 12, 216], [L + W, T - 12, 12, 216], [L - 12, T - 12, W + 24, 12]]) box(...q, A.mix('#241918', '#7a5a45', lum));
        const back = lerp(118, 98, 1 - o); person('noah', m ? back : 142, 256, { k: 1.02, face: m ? 1 : -1, nod: m ? -0.08 : 0, h1: m ? [18, -74] : [30, -82], h2: m ? [8, -50] : null, rim: 0.4 * o, rimC: '214,224,222' }); if (!m) { person('shem', 62, 258, { k: 0.98, step: null, h1: [16, -56] }); person('ham', 22, 260, { k: 0.98 }); } else { person('noahwife', 40, 258, { k: 0.95, h1: [14, -60], h2: [10, -56] }); } if (o < 0.3) { oil(8, 236, 1.3, now, 1 - o * 3); } });
    },
    /** 泉源裂开，水闸打开 */
    burst({ s, now, p }) {
      const v = cam(p, now), b = p.b; S.wash(['#0e121c', '#232c3a', '#5a6870']); lens(v, 0.3, () => { if (p.sky > 0.03) for (const [x, w] of [[-300, 90], [-120, 70], [40, 110], [230, 80], [390, 120], [580, 90]]) { const h = 250, al = p.sky; for (let q = 0; q < 4; q++) box(x - w / 2 + q * w * 0.1, 10, w - q * w * 0.2, h, `rgba(150,184,202,${0.13 * al})`); for (let n = 0; n < 11; n++) { const u = mod1(now * 1.5 + RN[n + 4] + x * 0.01), xx = x + (RN[n + 14] - 0.5) * w * 0.94; limb([[xx, 20 + u * (h - 40)], [xx, 56 + u * (h - 40)]], `rgba(214,230,238,${0.42 * al})`, 2.4); } } clouds(now); });
      lens(v, 0.6, () => ridge(196, 20, '#3f4a4c', 0.012, 2));
      lens(v, 1, () => { flat(214, '#5d5a48'); for (const [x, k] of [[-190, 1], [-120, 0.9], [420, 0.9], [500, 1]]) house(x, 220, k, 0, '#7f766c', '#645c54');
        const J = [[40, 246, 1.1], [150, 232, 0.8], [262, 254, 1.25], [350, 236, 0.85], [-70, 256, 1], [470, 258, 1.1]];
        for (const [x, y, k] of J) limb([[x - 40 * k, y + 5], [x - 18 * k, y - 3], [x, y + 3], [x + 20 * k, y - 4], [x + 44 * k, y + 4]], '#241f22', 5 * k);
        J.forEach(([x, y, k], n) => { const h = b * (120 + 26 * Math.sin(now * 3 + n * 2)) * k * ramp(s + (b > 0.98 ? 3 : 0), n * 0.25, 1.6 + n * 0.25); if (h < 3) return; poly([[x - 11 * k, y], [x - 8 * k, y - h * 0.6], [x - 16 * k, y - h], [x, y - h * 1.12], [x + 16 * k, y - h], [x + 8 * k, y - h * 0.6], [x + 11 * k, y]], '#7fa6b8'); poly([[x - 4 * k, y], [x - 3 * k, y - h * 0.7], [x, y - h * 1.02], [x + 4 * k, y - h * 0.7], [x + 5 * k, y]], '#cfe2e8'); for (let i = 0; i < 12; i++) { const u = mod1(now * 0.8 + i / 12 + n * 0.3), d = (i % 2 ? 1 : -1) * (14 + RN[i + n * 7] * 34) * k; oval(x + d * u, y - h + u * u * h * 1.05 - Math.sin(u * Math.PI) * 26 * k, 3.2 * k, 3.8 * k, `rgba(200,222,230,${0.9 - u * 0.6})`); } oval(x, y + 2, 46 * k * b, 8 * k * b, 'rgba(140,176,192,.8)'); }); if (b > 0.5) for (let n = 0; n < 9; n++) oval(-220 + n * 100 + Math.sin(now + n) * 6, 278 + (n % 2) * 14, 84, 8, 'rgba(120,156,172,.5)'); });
      rain(now, 0.4 * p.sky);
    },
    /** 船舱里，一家人。0 抬头听雨；1 地板晃了一下，你看我我看你 */
    hear({ s, now, p, B }) {
      const m = B.p.m, v = cam(p, now); S.wash(['#1a1214', '#20161a']); const tip = m ? Math.sin(cl(s / 2.6) * Math.PI * 2) * 0.05 * (s < 2.6 ? 1 : 0) + Math.sin(now * 0.9) * 0.012 : 0;
      lens(v, 1, () => { g.save(); g.translate(200, 300); g.rotate(tip); g.translate(-200, -300); A.hold(240, { now, lamp: 0.8, sway: m ? 1.6 : 0.1, slit: '#43535f' }); for (let n = 0; n < 24; n++) { const u = mod1(now * 1.9 + RN[n]); limb([[-330 + n * 46, 66 + u * 8], [-332 + n * 46, 71 + u * 8]], `rgba(190,214,226,${0.7 * (1 - u)})`, 1.6); }
        A.beast('elephant', -90, 240, 0.9, now); A.beast('ox', 470, 240, 0.9, now, { face: -1 }); A.rails(-170, -10, 244, 34); A.rails(410, 560, 244, 34); const Q = [['ham', 46, 1], ['hamwife', 84, 1], ['shem', 122, 1], ['shemwife', 158, m ? -1 : 1], ['noah', 206, 1], ['noahwife', 246, -1], ['japheth', 296, -1], ['japhethwife', 334, -1]]; Q.forEach(([w, x, f], n) => person(w, x, 250 + (n % 2) * 16, { k: 0.92, face: m && s > 3 && n % 3 === 0 ? -f : f, nod: m ? 0 : -0.42, h1: m ? [16, -44 - (n % 2) * 14] : n === 4 ? [14, -78] : null, h2: m ? [-14, -46] : null })); g.restore(); });
    },
    /** 水在外面拍着木板 */
    lap({ now, p }) {
      const v = cam(p, now); S.wash(['#10141f', '#26303f']); lens(v, 1, () => { A.arkWall(520, 250, { door: 0, ramp: 0 }); A.arkDoor(520, 250, { door: 0 }); box(-1500, -400, 3400, 1300, 'rgba(20,28,44,.34)'); for (let n = 0; n < 20; n++) { const u = mod1(now * 0.7 + RN[n]); limb([[-240 + n * 44, -40 + u * 260], [-240 + n * 44, -10 + u * 260]], 'rgba(170,196,210,.28)', 2); } for (let k = 0; k < 4; k++) flood(k, now + k * 0.6, { storm: 0.18, base: p.w }); for (let n = 0; n < 9; n++) { const u = mod1(now * 0.6 + RN[n + 3]), x = -60 + n * 66; for (const d of [-1, 0, 1]) oval(x + d * 16 * u, p.w - Math.sin(u * Math.PI) * 26, 3 * (1 - u), 3.6 * (1 - u), 'rgba(214,230,236,.85)'); } }); rain(now, 0.32);
    },
    /** 挪亚提灯照墙 */
    wall({ now, p, B }) {
      const v = cam(p, now), go = Math.abs(p.x - B.p.x) > 2; S.wash(['#0d090c', '#130d10']); lens(v, 1, () => { box(-1500, -400, 3400, 646, '#1f1617'); for (let r = 0; r < 24; r++) { if (r % 2) box(-1500, -391 + r * 27, 3400, 27, '#1a1214'); limb([[-1500, -391 + r * 27], [1900, -391 + r * 27]], '#0f0a0c', 2.4); for (let n = 0; n < 6; n++) { const u = -400 + n * 230 + (r % 3) * 74; limb([[u, -389 + r * 27], [u, -366 + r * 27]], '#0f0a0c', 2.4); } } flat(240, '#2a1d1b'); const x = p.x + 36; glow(x, 158, 190, 0.85, '255,186,100'); for (let r = 0; r < 5; r++) limb([[x - 70, 95 + r * 27], [x + 76, 95 + r * 27]], 'rgba(255,214,150,.16)', 1.6); person('noah', p.x, 254, { k: 1, step: go ? now * 2.6 : null, h1: [35, -86], h2: [30, -58], lean: 0.12, nod: 0 }); oil(x, 254 - 84, 1.2, now); });
    },
    /** 水涨起来，方舟离了地 */
    lift({ now, p }) {
      const v = cam(p, now), y0 = 238, y = Math.min(y0, p.w + 24 + Math.sin(now * 0.8) * 2), up = y < y0 - 1; stormSky(v, now); lens(v, 0.6, () => ridge(196, 26, '#3f4a55', 0.012, 2)); lens(v, 1, () => { flat(216, '#4d4c42'); for (const [x, k] of [[-190, 0.5], [-150, 0.55], [430, 0.5], [470, 0.55]]) house(x, 226, k, 0, '#6b645e', '#544e4a'); flood(0, now, { storm: p.storm, base: p.w }); A.ark(196, y, 0.6, { rot: up ? Math.sin(now * 0.7) * 0.022 : 0, lit: 0.9 }); for (const k of [1, 2, 3, 4]) flood(k, now + k * 0.7, { storm: p.storm * 0.6, base: p.w + 4 }); }); rain(now, 0.36);
    },
    /** 自己家的屋顶 */
    roof({ now, p }) {
      const v = cam(p, now); stormSky(v, now); lens(v, 0.6, () => { ridge(188, 36, '#3a4552', 0.012, 2); }); lens(v, 0.72, () => { flood(0, now, { storm: 0.3, base: p.w - 4 }); A.ark(410, p.w + 6, 0.2, { rot: Math.sin(now * 0.7) * 0.03, lit: 0.9 }); }); lens(v, 1, () => { flood(0, now + 1, { storm: 0.3, base: p.w }); put(0, 0, 1, () => { box(90, 150, 200, 140, '#7a7068'); box(252, 150, 38, 140, '#5f5751'); box(80, 140, 220, 14, '#5f5751', 2); box(116, 186, 28, 26, '#241d20', 2); limb([[236, 142], [236, 112]], '#5a4636', 3); limb([[262, 142], [262, 112]], '#5a4636', 3); for (let n = 0; n < 3; n++) limb([[235, 136 - n * 9], [263, 136 - n * 9]], '#5a4636', 2.6); }); for (const k of [1, 2, 3, 4]) flood(k, now + k * 0.8, { storm: 0.3, base: p.w - 6 }); }); rain(now, 0.36);
    },
    sea: drift,
    /** 空空的水面；一只木桶，沉下去 */
    still({ s, now, p, B }) {
      const v = cam(p, now); S.wash(['#1a222e', '#38485a', '#7c8c90']); lens(v, 0.2, () => clouds(now, ['#26303c', '#2f3a47', '#394653'])); lens(v, 1, () => { flood(0, now * 0.6, { storm: 0.06, base: 176 }); flood(1, now * 0.6, { storm: 0.06, base: 178 }); for (const [x, y, q] of B.p.d ? [[70, 196, 0], [318, 194, 2]] : [[84, 206, 0], [178, 196, 1], [262, 212, 2], [336, 198, 0]]) put(x + Math.sin(now * 0.3 + x) * 5, y + Math.sin(now * 0.9 + x) * 1.6, 1, () => { if (q === 0) { poly([[-24, -5], [18, -9], [24, 1], [-18, 6]], '#8a6242'); limb([[-10, -6], [-5, 4]], '#4a3428', 2); limb([[8, -8], [13, 2]], '#4a3428', 2); } else if (q === 1) { limb([[-26, 2], [0, -5], [26, -2]], '#5a4634', 4); for (let n = 0; n < 6; n++) oval(-18 + n * 8, -6 - (n % 2) * 6, 6, 3, '#5f7a52', n); } else { poly([[-13, -8], [13, -8], [9, 6], [-9, 6]], '#b08a58'); limb([[-13, -8], [13, -8]], '#7a5a34', 3); } }, Math.sin(now * 0.7 + x) * 0.08); if (B.p.d) { const u = ramp(s, 3, 6.4), y = 208 + Math.sin(now * 1.2) * 2 + u * 44; put(200, y, 1, () => { poly([[-15, -20], [15, -20], [11, 10], [-11, 10]], '#8a6242'); poly([[4, -20], [15, -20], [11, 10], [3, 10]], '#6b4a32'); oval(0, -20, 15, 4.4, '#3a2820'); limb([[-13, -10], [13, -10]], '#4a3428', 2.4); g.beginPath(); g.arc(0, -20, 14, Math.PI, TAU); g.strokeStyle = '#5a4030'; g.lineWidth = 2; g.stroke(); }, 0.32 + Math.sin(now) * 0.08); } flood(2, now * 0.6, { storm: 0.06, base: 184 }); flood(3, now * 0.6, { storm: 0.06, base: 190 }); flood(4, now * 0.6, { storm: 0.06, base: 200 }); if (B.p.d) { const w = mod1(now * 0.3); limb([[200 - 26 - w * 30, 214], [200 - 14 - w * 26, 216]], `rgba(220,232,236,${0.5 * (1 - w)})`, 2); limb([[200 + 14 + w * 26, 216], [200 + 26 + w * 30, 214]], `rgba(220,232,236,${0.5 * (1 - w)})`, 2); } }); rain(now, 0.16);
    },
    /** 没有人说话 */
    quiet({ now, p }) {
      const v = cam(p, now); S.wash(['#120c0e', '#181014']); lens(v, 1, () => rock(now, 0.014, () => { A.hold(240, { now, lamp: 0.16 + p.lamp * 0.3, sway: 1, slit: '#3a4853' }); glow(250, 180, 60 + 230 * p.lamp, 0.3 + 0.6 * p.lamp, '255,186,100'); person('noahwife', 116, 254, { k: 1, sit: 1, seat: 10, nod: 0.34, lean: 0.1, h1: [27, -34], h2: [20, -26] }); limb([[142, 219], [158, 206]], '#c99a62', 3); oval(161, 203, 5, 3.6, '#c99a62', -0.7); person('shemwife', 60, 252, { k: 0.95, sit: 1, seat: 10, nod: 0.4 }); person('japhethwife', 326, 254, { k: 0.95, face: -1, sit: 1, seat: 10, nod: 0.4, lean: 0.14 }); person('japheth', 366, 252, { k: 1, face: -1, sit: 1, seat: 10, nod: 0.3, h1: [30, -52] }); box(236, 226, 34, 20, '#4a3228', 3); oil(252, 226, 1.2, now, 0.25 + 0.75 * p.lamp); person('noah', 212, 252, { k: 1, lean: 0.24, nod: 0.24, h1: [36, -34], h2: [10, -44] }); }));
    },
    /** 柱子上的刻痕。n 刻了几道 */
    post({ s, now, p }) {
      const v = cam(p, now); S.wash(['#120c0e', '#181014']); lens(v, 1, () => rock(now, 0.012, () => { A.hold(240, { now, lamp: 0.5, sway: 1, slit: '#54666f' }); glow(230, 150, 170, 0.7, '255,190,110'); box(168, -60, 64, 306, '#6b4a36'); box(214, -60, 18, 306, '#543a2b'); const N = Math.round(p.n); for (let i = 0; i < N; i++) { const c = i % 5, r = Math.floor(i / 5), y = 112 + r * 3.4; if (c < 4) limb([[174 + c * 8, y], [178 + c * 8, y - 0.2]], '#e2bd8a', 1.8); else limb([[207, y], [211, y]], '#e2bd8a', 1.8); }
        const y = clampY(112 + Math.floor(N / 5) * 3.4) + Math.sin(now * 6) * 1.4, X = 250; person('noah', X, 256, { face: -1, h1: [X - 222, y - 256], h2: [16, -46], nod: 0.04, lean: 0.06 }); limb([[219, y], [208, y - 1.5]], '#b9bcc0', 3); limb([[225, y + 0.6], [218, y]], '#3a2418', 4.6); }));
    },
    /** 每天的活：喂牛、喂羊、换草、点灯 */
    chores({ now, p }) {
      const v = cam(p, now); S.wash(['#1a1214', '#20161a']); lens(v, 1, () => rock(now, 0.013, () => { A.hold(240, { now, lamp: 0.8, sway: 1, slit: '#7f939c' }); const a = Math.sin(now * 1.8); A.beast('ox', -6, 240, 0.95, now); A.hay(80, 246, 0.9); A.rails(-60, 60, 246, 34); person('shem', 122, 256, { face: -1, lean: 0.3, h1: [36, -44 + a * 8], h2: [28, -40 + a * 6], nod: 0.1 }); for (let n = 0; n < 4; n++) limb([[86 + n * 4, 212 - a * 6 + n], [78 + n * 5, 204 - a * 6 + n * 2]], '#e6c878', 2.2); for (const [x, f] of [[236, -1], [272, 1], [308, -1]]) S.sheep(x, 250, 1.35, now, undefined, f, 0.5 + 0.5 * Math.sin(now * 0.9 + x)); person('shemwife', 196, 256, { k: 0.95, h1: [28, -42], h2: [22, -38], nod: 0.2 }); bowl(223, 218, 0.8); person('japheth', 380, 256, { lean: 0.34 + a * 0.06, h1: [33, -38 - a * 6], h2: [18, -52] }); limb([[382, 192 - a * 5], [440, 244 - a * 3]], '#8a5a34', 3); A.hay(446, 250, 0.9); person('japhethwife', 496, 254, { k: 0.95, h1: [24, -96], h2: [8, -48], nod: -0.24 }); oil(520, 160, 1, now); }));
    },
    /** 从透光的口往外看：只有一线天 */
    slit({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 0.8) * 5; S.wash(['#1a1416', '#1a1416']); lens(v, 1, () => { box(-1500, 40, 3400, 130, '#a9bac0'); box(-1500, 40, 3400, 40, '#93a6b0'); for (let n = 0; n < 6; n++) oval(-160 + n * 150 + Math.sin(now * 0.2 + n) * 10, 66 + (n % 2) * 12, 80, 8, 'rgba(206,218,222,.5)'); glow(200, 128, 200, 0.4, '226,236,238');
        box(-1500, -500, 3400, 626, '#2c1f1c'); for (let r = 0; r < 12; r++) limb([[-1500, 118 - r * 26], [1900, 118 - r * 26]], '#1c1312', 2); box(-1500, 160, 3400, 900, '#332421'); for (let r = 0; r < 10; r++) limb([[-1500, 186 + r * 26], [1900, 186 + r * 26]], '#1f1614', 2); box(-1500, 156, 3400, 9, '#6b4d3c'); box(-1500, 122, 3400, 6, '#1c1312'); for (let n = -6; n < 9; n++) if (n !== 0) box(80 + n * 190, 40, 18, 124, '#2c1f1c');
        for (const x of [168, 222]) limb([[x, 420], [x, 150]], '#6b4a34', 6); for (let n = 0; n < 9; n++) limb([[168, 176 + n * 26], [222, 176 + n * 26]], '#6b4a34', 5); person('noah', 190, 228, { k: 1.06, nod: -0.02, h1: [30, -66], h2: [22, -64], rim: 0.5, rimC: '206,222,228' }); });
    },
    /** 夜里，水上一点光 */
    night({ now, p }) {
      const v = cam(p, now); S.wash(['#070a18', '#10162e', '#232c4a']); lens(v, 0.2, () => clouds(now, ['#0d1222', '#121830', '#172038'])); lens(v, 1, () => { const C = ['#1a2540', '#162038', '#121b30', '#0f1729', '#0c1322'], y = 194 + Math.sin(now * 0.8) * 2; flood(0, now, { storm: 0.1, base: 180, c: C[0] }); A.ark(200, y, 0.15, { rot: Math.sin(now * 0.7) * 0.02, lit: 1 }); glow(200, y - 8, 80, 0.75, '255,196,110'); for (let k = 1; k < 5; k++) flood(k, now + k * 0.7, { storm: 0.1, base: 182, c: C[k] }); for (let n = 0; n < 12; n++) { const w = (22 - n * 1.3) * (0.7 + 0.3 * Math.sin(now * 2 + n * 1.7)); limb([[200 - w, 200 + n * 7], [200 + w, 200 + n * 7]], `rgba(255,206,130,${0.42 * (1 - n / 13)})`, 2); } });
    },
    /** 灯。0 静静坐着；1 火苗歪了；2 他抬起头 */
    lamp({ s, now, p, B }) {
      const m = B.p.m, w = p.wind * ramp(s, 1.2, 2) * (m === 1 ? 1 : 0.8) + (m === 2 ? 0.2 : 0), v = cam(p, now); S.wash(['#0d090c', '#130d10']); lens(v, 1, () => rock(now, 0.008, () => { A.hold(240, { now, lamp: 0.08, sway: 0.5 + w, slit: '#1d2848' }); glow(240 + w * 8, 182, 190, 0.8, '255,186,100'); box(216, 212, 54, 34, '#5a3e2e', 3); box(212, 206, 62, 8, '#7a5640', 2);
        // 灯：火苗被风吹歪
        poly([[230, 200], [252, 199], [247, 207], [236, 207]], '#c07a45'); limb([[230, 200], [252, 199]], '#f0b451', 1.4); const f = Math.sin(now * 8) * 0.8 * (1 + w * 2), tx = 248 + f + w * 15, ty = 199 - 17 + w * 8; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(254 + w * 5, 195, 248, 200); g.quadraticCurveTo(241 + w * 3, 194, tx, ty); g.fillStyle = '#ffe3a0'; g.fill();
        if (m === 2) person('noah', 178, 254, { k: 1.02, nod: -0.4, h1: [22, -52] }); else person('noah', 176, 254, { k: 1.02, sit: 1, seat: 20, nod: m ? 0.02 : 0.3, lean: m ? 0.3 : 0.1, h1: m ? [40, -50] : [27, -28] }); if (m !== 1) { person('noahwife', 66, 256, { k: 0.95, sit: 1, seat: 8, nod: 0.5 }); S.sheep(336, 250, 1.3, now, '#cfc4b0', -1, 0.9); A.beast('deer', 400, 246, 0.9, now, { face: -1, rest: 1 }); }
        if (w > 0.1) for (let n = 0; n < 10; n++) { const u = mod1(now * 0.5 + RN[n]), x = 60 + u * 330, y = 84 + RN[n + 20] * 130 + Math.sin(u * 6 + n) * 7; limb(Array.from({ length: 12 }, (_, i) => [x + i * 5, y + Math.sin(i * 0.5 + n) * 3]), `rgba(244,224,172,${0.42 * Math.sin(u * Math.PI) * w})`, 1.3); } }));
    },
  };
};
const clampY = (y) => cl(y, 146, 203);
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
