// 《路加福音》第 17 章，「讲成故事」的写法：村外坡上的十个病人里，有一个看见自己好了，转过身往回跑；前后是门徒求的信心和「那一天」。
// 耶稣只画光。布景在 gospel-stage.js，方舟在 ark-stage.js，比方里的小场面写在这里；p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { arkStage } from './ark-stage.js';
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
  mill: { x: 90, turn: 0, no: 0 }, sink: { u: 0 }, yard: { u: 0 }, mul: { ask: 0, near: 0 }, seatree: { u: 0 }, plow: { u: 0 }, home: { x: 20, bring: 0, rest: 0 }, late: { x: 0, bring: 0, rest: 1 }, walk: { x: 60 }, night: { up: 0 },
  camp: { un: 0, see: 0 }, hands: { clean: 0, turn: 0, off: 0 }, call: { x: -260, up: 0, go: 0 }, trek: { x: 60, joy: 0, far: 0, back: 0 }, face: { x: -140, bow: 0, rise: 0 }, lane: { x: 40 },
  ask: { look: 0, near: 0, gone: 0 }, point: { u: 0 }, storm: { u: 0 }, dusk: { up: 0 }, noah: { u: 0 }, flood: { u: 0 }, lot: { u: 0 }, burn: { u: 0 }, roof: { u: 0 }, salt: {}, bed: { u: 0 }, grind: { u: 0 }, sky: { u: 0 },
}, [
  ['耶稣走在往耶路撒冷去的路上', 'mill', 6, { x: 170, cx: 200, cy: 148, z: 1 }],
  ['路边有一盘磨', 'mill', 7, { turn: 1, cx: 292, cy: 180, z: 2 }],
  ['门徒们看着那块石头', 'sink', 6, { u: 1, cx: 200, cy: 150, z: 1.1 }],
  ['饶恕一次，还可以', 'yard', 7, { u: 0.45, cx: 210, cy: 160, z: 1.4 }],
  ['就算他一天七次得罪你', 'yard', 7, { u: 1, cx: 222, cy: 154, z: 1.15 }],
  ['七次！门徒们互相看了看', 'mul', 6, { ask: 1, cx: 130, cy: 164, z: 1.6 }],
  ['路边有一棵桑树', 'mul', 6, { ask: 0, cx: 250, cy: 132, z: 0.95 }],
  ['你们要是有信心像一粒', 'seatree', 8, { u: 1, cx: 200, cy: 142, z: 1.05 }],
  ['他们求的是多一点', 'mul', 5, { near: 1, cx: 170, cy: 168, z: 1.9 }],
  ['他又问他们，要是谁家有一个仆人', 'plow', 7, { u: 1, cx: 200, cy: 154, z: 1.1 }],
  ['快过来坐下吃饭', 'home', 6, { x: 74, cx: 170, cy: 160, z: 1.35 }],
  ['仆人洗掉手上的泥', 'home', 7, { x: 196, bring: 1, cx: 228, cy: 172, z: 1.8 }],
  ['主人吃完了，灯还亮着', 'late', 7, { cx: 268, cy: 186, z: 2 }],
  ['村子外面的坡上，住着十个人', 'camp', 7, { cx: 200, cy: 150, z: 1 }],
  ['其中一个是撒玛利亚人', 'camp', 7, { cx: 264, cy: 184, z: 2 }],
  ['他每天早上把手上的布解开', 'hands', 7, { off: 0.5, cx: 200, cy: 150, z: 1.35 }],
  ['这一天，路上来了一群人', 'camp', 6, { see: 1, cx: 150, cy: 140, z: 1.3 }],
  ['十个人都跑了下去', 'call', 7, { x: 0, cx: 190, cy: 150, z: 1 }],
  ['可怜我们吧', 'call', 6, { up: 1, cx: 74, cy: 164, z: 1.6 }],
  ['把身体给祭司检查', 'call', 6, { up: 0.3, cx: 290, cy: 156, z: 1.6 }],
  ['撒玛利亚人低头看自己的手。布还缠着', 'hands', 5, { off: 0, cx: 206, cy: 140, z: 1.7 }, { off: 0 }],
  ['有一个人先转身走了', 'call', 7, { up: 0, go: 1, cx: 120, cy: 156, z: 1.25 }],
  ['走着走着，前面的人忽然叫了起来', 'trek', 7, { x: 110, joy: 1, cx: 230, cy: 156, z: 1.3 }],
  ['撒玛利亚人扯开手上的布', 'hands', 7, { off: 1, clean: 1, cx: 200, cy: 146, z: 1.4 }, { off: 0, clean: 0 }],
  ['两只手都是光滑的', 'hands', 6, { turn: 1, cx: 204, cy: 140, z: 1.75 }],
  ['另外九个人已经跑远了', 'trek', 6, { far: 1, x: 150, cx: 220, cy: 150, z: 1 }],
  ['他站在路中间，停住了', 'trek', 7, { back: 1, x: -70, cx: -40, cy: 156, z: 1.4 }],
  ['他一路跑一路喊', 'face', 6, { x: 60, cx: 130, cy: 154, z: 1.2 }],
  ['这一次，他不站在远处了', 'face', 7, { x: 170, bow: 1, cx: 210, cy: 178, z: 1.8 }],
  ['路上只有他一个人的脚印', 'face', 6, { cx: 100, cy: 178, z: 1.35 }],
  ['洁净了的不是十个人吗', 'face', 6, { cx: 260, cy: 152, z: 1.25 }],
  ['没有人回答。撒玛利亚人', 'face', 5, { cx: 200, cy: 206, z: 2.5 }],
  ['起来，去吧', 'face', 6, { rise: 1, cx: 214, cy: 164, z: 1.8 }],
  ['他站起来，走进了村子', 'lane', 7, { x: 190, cx: 210, cy: 158, z: 1.35 }],
  ['几个法利赛人来问', 'ask', 6, { cx: 200, cy: 150, z: 1.05 }],
  ['他们朝路的两头看', 'ask', 7, { look: 1, cx: 200, cy: 164, z: 1.7 }],
  ['他们走了以后，耶稣又对门徒说', 'walk', 6, { x: 200, cx: 200, cy: 152, z: 1.15 }],
  ['那时会有人指着说', 'point', 7, { u: 1, cx: 200, cy: 150, z: 1 }],
  ['用不着谁来指', 'storm', 7, { u: 1, cx: 200, cy: 130, z: 0.95 }],
  ['但是他必须先受许多苦', 'walk', 6, { x: 330, cx: 290, cy: 160, z: 1.6 }],
  ['那天和平常一样。有人吃喝', 'noah', 8, { u: 1, cx: 200, cy: 148, z: 1.05 }],
  ['然后「洪水来了', 'flood', 7, { u: 1, cx: 200, cy: 150, z: 1 }],
  ['罗得的时候也是这样', 'lot', 8, { u: 1, cx: 214, cy: 152, z: 1.1 }],
  ['火从天上降下来', 'burn', 6, { u: 1, cx: 200, cy: 140, z: 1 }],
  ['到了那一天，人要是在屋顶上', 'roof', 7, { u: 1, cx: 200, cy: 132, z: 1 }],
  ['你们要记住罗得的妻子', 'salt', 6, { cx: 216, cy: 164, z: 1.5 }],
  ['谁想要保全自己的性命', 'dusk', 6, { cx: 214, cy: 150, z: 1.05 }],
  ['那一夜，两个人睡在', 'bed', 7, { u: 1, cx: 200, cy: 170, z: 1.5 }],
  ['两个女人在推磨', 'grind', 8, { u: 1, cx: 200, cy: 176, z: 1.6 }],
  ['主啊，在哪里呢', 'dusk', 5, { cx: 300, cy: 160, z: 1.7 }],
  ['天上有几只鹰在转圈', 'sky', 7, { u: 1, cx: 200, cy: 120, z: 1 }],
  ['那一天是哪一天，谁也不知道', 'night', 7, { up: 1, cx: 200, cy: 164, z: 1.2 }],
]);
export const BEATS = ROWS;

const SICK = [['#8f8472', '#6d6456'], ['#7f8a84', '#5f6964'], ['#9a8a6a', '#75684e'], ['#857a86', '#645b66'], ['#a39a84', '#7f7764'], ['#6f7a7f', '#545d62'], ['#94806a', '#70604e'], ['#8a8f74', '#686c56'], ['#7a6f66', '#5b524b']];
const MORE = {
  ...Object.fromEntries(SICK.flatMap(([a, b], i) => [[`ill${i}`, robe(G.leper, a, b)], [`well${i}`, robe(G.leperwell, a, b, { hair: i % 3 ? '#2a1c1a' : '#6a5a4a', beard: i % 3 ? '#2a1c1a' : '#6a5a4a' })]])),
  samill: robe(G.leper, '#b0583a', '#88412a', { wrap: '#d9b48f', band: '#88412a', sash: '#4f7f8f' }), sam: robe(G.leperwell, '#b0583a', '#88412a', { sash: '#4f7f8f', beard: '#2a1c1a', hair: '#2a1c1a' }),
  master: robe(FOLK.boaz, '#5f4f8f', '#483b6d', { sash: '#f0b451', wrap: '#e6dff0', band: '#5f4f8f' }), hand: robe(FOLK.servant, '#c9a868', '#a5864c', { sash: '#7a3f2f' }), bro: robe(FOLK.brother, '#5f8f9a', '#477079', { sash: '#e9c27a' }), bro2: robe(FOLK.jacob, '#c0703f', '#96532c', { sash: '#5a3a2a' }),
};

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...G, ...MORE }), X = gospelStage(S, K), A = arkStage(S), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, house, jar, oil, rock, bush, blaze } = S, { tone } = X, { crowd, little, block, loaf } = X.A;
  /** 一双手，手心朝上；wrap 0–1 布还缠着多少，clean 0–1 皮肤好了多少，back 0–1 翻过来 */
  const palm = (x, y, f, { wrap = 1, clean = 0, back = 0 } = {}) => put(x, y, 1, () => {
    const c = X.mix('#b08d79', '#b57c55', clean), d = X.mix('#8f6c5c', '#94623f', clean), n0 = '#dccdb0', n1 = '#b8a684', flat1 = lerp(1, 0.86, Math.sin(Math.PI * back));
    g.save(); g.scale(1, flat1); limb([[-120, 66], [-52, 30]], '#b0583a', 50); limb([[-74, 18], [-56, 60]], '#e0c08a', 5); limb([[-60, 34], [-20, 20]], d, 34); limb([[-60, 32], [-20, 18]], c, 31);
    for (const [u, w, l, a] of [[16, -6, 50, -0.34], [26, 6, 56, -0.12], [24, 19, 52, 0.08], [16, 31, 42, 0.26]]) { const e = [u + l * Math.cos(a), w + l * Math.sin(a)]; limb([[u, w], e], d, 15.5); limb([[u, w - 1], [e[0], e[1] - 1]], c, 13); if (back > 0.5) oval(e[0] + 2, e[1] - 2, 4.4, 3.6, X.mix(c, '#f0d3b4', 0.6), a); else limb([[u + l * 0.45 * Math.cos(a), w + l * 0.45 * Math.sin(a) - 5], [u + l * 0.45 * Math.cos(a) + 1, w + l * 0.45 * Math.sin(a) + 4]], d, 1.4); }
    oval(0, 14, 36, 28, d); oval(0, 12, 35, 27, c); limb([[-14, -6], [6, -26], [26, -32]], d, 16); limb([[-14, -7], [6, -28], [25, -34]], c, 13.6);
    if (back < 0.5) { g.beginPath(); g.ellipse(2, 12, 22, 12, 0.1, 0.4, 2.6); g.strokeStyle = d; g.lineWidth = 1.8; g.stroke(); } else for (const [u, w] of [[18, -3], [27, 8], [25, 20]]) limb([[u, w - 3], [u + 1, w + 3]], d, 1.8);
    if (clean < 0.98) fade(1 - clean, () => { for (const [u, w, r] of [[-8, 4, 6], [10, 22, 7.5], [38, -10, 4], [50, 4, 4.4], [-28, 22, 5], [44, 22, 4]]) oval(u, w, r, r * 0.75, '#e3cfc0'); });
    const T = [[[-54, 12], [-40, 50]], [[-42, 6], [-26, 46]], [[-30, -2], [-10, 44]], [[-18, -8], [6, 42]], [[-4, -12], [20, 38]], [[12, -16], [32, 30]], [[30, -20], [44, 26]]], m = wrap * T.length; T.forEach(([a, b], i) => { if (m > i) { limb([a, b], n1, 13); limb([[a[0] + 1, a[1]], [b[0] + 1, b[1]]], n0, 10.6); } });
    if (m > 0.05 && m < 6.9) { const i = Math.min(6, Math.floor(m)), [q, w] = T[i][1], s = Math.sin(K.now ?? 0); g.beginPath(); g.moveTo(q, w); g.quadraticCurveTo(q + 4 + s, w + 34, q - 12, w + 70); g.strokeStyle = n0; g.lineWidth = 9; g.stroke(); }
    g.restore();
  }, 0, f);
  const nine = (now, at, o = () => ({}), well = 0) => { for (let i = 8; i >= 0; i--) { const [x, y] = at(i); if (x > -170 && x < 640) person((well ? 'well' : 'ill') + i, x, y, { breath: Math.sin(now * 1.3 + i) * 0.5, ...o(i) }); } };
  const fam = (x, y, now, no, st) => { person('peter', x, y, { nod: 0.4 * no, step: st }); person('john', x - 42, y - 3, { nod: 0.4 * no, step: st && st + 1 }); person('james', x - 82, y + 2, { nod: 0.35 * no, step: st && st + 2 }); person('andrew', x - 122, y - 2, { nod: 0.3 * no, step: st && st + 3 }); };
  /** 大磨：底下一块圆锥，上面一块大石头 */
  const mill = (x, y, now, t) => { const q = t ? now * 0.6 : 0; oval(x, y + 2, 62, 11, 'rgba(60,40,40,.2)'); poly([[x - 56, y], [x - 48, y - 26], [x + 48, y - 26], [x + 56, y]], '#8f857c'); oval(x, y - 26, 48, 10, '#a89d92'); poly([[x - 38, y - 30], [x - 30, y - 76], [x + 30, y - 76], [x + 38, y - 30]], '#6f6762'); oval(x, y - 30, 38, 8, '#6f6762'); oval(x, y - 76, 30, 7, '#8f8781'); oval(x, y - 76, 11, 3, '#3a3232'); for (let n = 0; n < 5; n++) { const a = q + n * 1.257; if (Math.sin(a) > 0) limb([[x + Math.cos(a) * 29, y - 74 + Math.sin(a) * 6], [x + Math.cos(a) * 36, y - 32 + Math.sin(a) * 7]], '#57504d', 2.4); } limb([[x - 34, y - 56], [x + 92, y - 48]], '#7a5030', 6); };
  /** 躺在路边的坡和远处的村子 */
  const vill = (x, y, lit = 0) => { for (const [u, k] of [[0, 1.2], [66, 1], [128, 1.3], [-62, 0.9]]) house(x + u, y - (k > 1.1 ? 3 : 0), k, lit); };
  const eagle = (x, y, k, now) => put(x, y, k, () => { const f = Math.sin(now * 1.3 + x) * 3; poly([[0, -3], [-22, -12 - f], [-46, -6 - f * 1.6], [-26, -2], [-4, 5]], '#4a3530'); poly([[0, -3], [22, -12 - f], [46, -6 - f * 1.6], [26, -2], [4, 5]], '#5d443c'); oval(0, 0, 9, 4.4, '#3f2d2a'); oval(8, -2, 3.6, 3, '#e6d8c0'); poly([[-6, -2], [-17, 3], [-15, 6], [-5, 3]], '#3f2d2a'); });

  const PAINT = {
    /** 路边的大磨 */
    mill({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 5); X.road(v, now, { time: 'day' }); lens(v, 0.8, () => vill(-60, 222)); lens(v, 1, () => { mill(318, 250, now, p.turn); S.donkey(408, 256, 1.2, now, { face: -1, go: p.turn > 0.5 }); person('fatherb', 250, 262, { step: null, h1: [22, -58] }); X.jesus(p.x, 254, now, { lean: st ? 0.16 : 0.1 }); fam(p.x - 56, 254, now, p.no, st); });
    },
    /** 水底：一块拴着绳子的大石头沉下去 */
    sink({ now, p }) {
      const v = cam(p, now), y = lerp(60, 246, p.u); S.wash(['#6fb4c4', '#2f7a96', '#174a68'], -40, 260); lens(v, 1, () => {
        for (let n = 0; n < 5; n++) poly([[60 + n * 70, -60], [90 + n * 70, -60], [60 + n * 90 + Math.sin(now * 0.6 + n) * 10, 280], [0 + n * 84, 280]], 'rgba(214,244,240,.09)'); limb(Array.from({ length: 60 }, (_, i) => [-700 + i * 32, 18 + Math.sin(i + now) * 3]), 'rgba(236,250,248,.7)', 3); poly([[-1500, 262], [60, 254], [240, 262], [420, 252], [1900, 262], [1900, 900], [-1500, 900]], '#33586a'); for (let n = 0; n < 9; n++) { const x = -20 + n * 54; for (let m = 0; m < 3; m++) limb([[x + m * 6, 262], [x + m * 6 + Math.sin(now + n + m) * 6, 232 - RN[n + m] * 16]], '#3f8a72', 3); }
        put(204, y, 1, () => { oval(0, 0, 44, 24, '#5a5654'); oval(0, -8, 44, 22, '#857d78'); oval(0, -8, 13, 6, '#3a3636'); g.beginPath(); g.moveTo(0, -10); g.bezierCurveTo(-20, -50, 30, -70, 6 + Math.sin(now) * 8, -112); g.strokeStyle = '#d9c49a'; g.lineWidth = 4; g.stroke(); }, 0.08 * Math.sin(now * 0.9) * (1 - p.u)); for (let n = 0; n < 14; n++) { const u = wrap1(now * 0.35 + RN[n]); oval(180 + RN[n + 20] * 50 + Math.sin(now * 2 + n) * 4, y - 20 - u * 170, 2 + RN[n + 9] * 3, 2 + RN[n + 9] * 3, `rgba(226,246,248,${0.7 * (1 - u)})`); } for (let n = 0; n < 4; n++) X.fish(wrap1(0.2 + n * 0.27 + now * 0.02) * 460 - 30, 90 + n * 34, 1, 0, '#8fb8c4');
      });
    },
    /** 从早到晚，弟弟一次又一次走到门前 */
    yard({ now, p }) {
      const v = cam(p, now), u = p.u, t = u > 0.72 ? 'dusk' : 'day'; sky(t, v, now, { sun: [lerp(-10, 400, u), lerp(110, 30, Math.sin(Math.PI * u)), 17] }); lens(v, 0.8, () => vill(-80, 220)); lens(v, 1, () => { flat(230, tone('#c9ab7c', t)); block(262, 244, 190, 158, { time: t, seed: 8 }); box(286, 156, 48, 88, tone('#5a4030', t), 2); box(276, 242, 68, 7, tone('#a88a66', t), 1); jar(362, 248, 1, tone('#b8683c', t));
        const q = wrap1(now * 0.16), go = q < 0.42 ? q / 0.42 : q > 0.72 ? 1 - (q - 0.72) / 0.28 : 1, back = q > 0.72, x = lerp(30, 214, go); person('bro', 288, 246, { face: -1, h1: q > 0.5 && q < 0.74 ? [44, -66] : [16, -46], nod: 0.06, lean: 0.06 }); person('bro2', x, 254, { face: back ? -1 : 1, step: q < 0.42 || back ? now * 6.5 : null, nod: back ? 0 : 0.5, lean: !back && q > 0.4 ? 0.3 : 0.06, h1: !back && q > 0.4 ? [20, -46] : undefined }); for (let n = 0; n < 7 * u; n++) for (let m = 0; m < 5; m++) oval(50 + m * 34 + n * 4, 262 + n * 4, 5, 1.8, tone('#a88a5e', t)); });
    },
    /** 桑树底下 */
    mul({ now, p }) {
      const v = cam(p, now), w = Math.sin(now * 0.8) * 1.6; X.road(v, now, { time: 'day' }); lens(v, 1, () => {
        poly([[300, 262], [318, 230], [314, 170], [296, 130], [312, 124], [330, 156], [344, 112], [362, 116], [356, 168], [362, 232], [386, 262]], '#6f5240'); for (const [a, b] of [[[304, 256], [262, 268]], [[372, 256], [420, 268]], [[330, 258], [322, 276]]]) limb([a, b], '#6f5240', 10); for (const y of [150, 190, 220]) limb([[326, y], [330, y + 22]], '#54392c', 2.4);
        for (let n = 0; n < 56; n++) { const a = RN[n + 3] * 6.283, d = Math.sqrt(RN[n + 63]); oval(334 + Math.cos(a) * d * 128 + w, 74 + Math.sin(a) * d * 62, 21, 16, ['#3f6f42', '#55874d', '#336038', '#6a9a58'][n % 4]); } for (let n = 0; n < 26; n++) oval(222 + RN[n + 30] * 226 + w, 36 + RN[n + 90] * 90, 2.8, 4, '#6a2442');
        X.jesus(232, 254, now, { lean: -0.06, bright: 1.05 }); const a = p.ask, r = p.near; person('peter', 172, 254, { h1: a > 0.4 ? [32, -66] : r > 0.5 ? [24, -58] : undefined, h2: a > 0.4 ? [28, -58] : undefined, nod: 0.45 * r }); person('john', 126, 252, { face: a > 0.5 ? -1 : 1, h1: a > 0.5 ? [16, -60] : undefined, nod: 0.1 }); person('james', 84, 254, { nod: 0.05 }); person('andrew', 42, 252, {});
        if (r > 0.4) { glow(197, 194, 24 * r, 0.8, '255,240,190'); oval(197, 195, 1.7, 1.7, '#4a2a1c'); }
      });
    },
    /** 想象里的一刻：树栽在海里 */
    seatree({ now, p }) {
      const v = cam(p, now), u = p.u, y = lerp(150, 214, ramp(u, 0.5, 1)), x = lerp(60, 210, u); sky('dawn', v, now, { sun: [320, 120, 19], hills: null }); lens(v, 0.5, () => { S.sea(0, now, { base: 172, c: '#7fa8b4' }); }); lens(v, 1, () => { S.sea(1, now, { base: 186, c: '#4f8ea6' });
        put(x, y, 0.9, () => { for (const [a, b, c] of [[-30, 34, -10], [-12, 44, -4], [8, 48, 4], [28, 36, 12], [44, 20, 16]]) limb([[c, 0], [c + (a - c) * 0.5, b * 0.6], [a + Math.sin(now + a) * 3, b]], '#6f5240', 5); poly([[-24, 4], [-14, -40], [-30, -80], [-18, -84], [-4, -56], [6, -92], [18, -88], [14, -44], [26, 4]], '#6f5240'); for (let n = 0; n < 40; n++) { const a = RN[n + 3] * 6.283, d = Math.sqrt(RN[n + 63]); oval(-4 + Math.cos(a) * d * 82 + Math.sin(now * 0.8 + n) * 1.4, -112 + Math.sin(a) * d * 44, 17, 13, ['#3f6f42', '#55874d', '#336038', '#6a9a58'][n % 4]); } for (let n = 0; n < 12; n++) { const q = wrap1(now * 0.6 + RN[n]); if (u < 0.95) oval(-30 + RN[n + 9] * 60, 40 + q * 60, 3 * (1 - q) + 0.5, 3 * (1 - q) + 0.5, '#7a5638'); } }, 0.1 * (1 - u));
        S.sea(2, now, { base: 192, c: '#3f7f9a' }); S.sea(4, now, { base: 200, c: '#2f6b88' }); });
    },
    /** 黄昏，犁了一天的地 */
    plow({ now, p }) {
      const v = cam(p, now), x = lerp(120, 210, p.u); sky('dusk', v, now, { sun: [330, 146, 21] }); lens(v, 1, () => { flat(212, '#8a6248'); for (let n = 0; n < 9; n++) limb([[-900, 220 + n * 11], [1300, 220 + n * 11]], n % 2 ? '#6b4838' : '#9c7254', 3 + n * 0.4);
        const q = (u) => Math.sin(now * 4 + u) * 5; for (const [dx, dy, c, d] of [[74, -6, '#7a5444', '#5f3f34'], [62, 2, '#a8714a', '#865636']]) put(x + dx, 250 + dy, 1.05, () => { for (const [u, w] of [[-24, d], [18, d], [-17, c], [25, c]]) limb([[u, -26], [u + q(u), -2]], w, 7); oval(0, -36, 34, 15, c); oval(18, -44, 14, 11, c); poly([[24, -50], [40, -50], [54, -34], [48, -26], [30, -30]], c); oval(50, -30, 6, 5, '#d8b08c'); limb([[36, -50], [38, -60], [46, -63]], '#efe3c8', 3); });
        limb([[x + 84, 200], [x + 100, 214]], '#5a3a2a', 6); limb([[x + 90, 208], [x - 10, 240]], '#6b4630', 4); limb([[x - 30, 204], [x - 12, 254], [x + 10, 258]], '#6b4630', 5); person('hand', x - 62, 262, { step: now * 4, lean: 0.22, h1: [33, -58], h2: [30, -54] }); });
    },
    /** 夜里的家：主人坐在桌边，仆人从门口进来 */
    home({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 5), r = p.rest > 0.5; X.house(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => {
        box(252, 224, 36, 18, '#6b4a32', 2); if (!r) person('master', 316, 244, { face: -1, sit: 1, seat: 20, h1: p.bring > 0.6 ? [26, -44 + Math.sin(now * 3) * 3] : [30, -62], nod: 0.05 }); else { person('hand', 316, 244, { face: -1, sit: 1, seat: 20, nod: 0.2, h1: [27, -46 + Math.sin(now * 1.4) * 4], h2: [22, -42] }); loaf(290, lerp(200, 200, 1), 0.6, 1); }
        box(226, 214, 74, 6, '#9a6d47', 2); box(232, 220, 5, 26, '#6b4a32'); box(290, 220, 5, 26, '#6b4a32'); if (!r) { if (p.bring > 0.8) loaf(244, 214, 0.8); X.cup(282, 214, 0.8); } else { X.cup(284, 214, 0.8); limb([[240, 213], [252, 213]], '#e0c08a', 2); } oil(262, 213, 0.9, now, 1);
        if (!r) { person('hand', p.x, 250, { step: st, lean: p.bring > 0.5 ? 0.12 : 0.04, nod: p.bring < 0.5 ? 0.25 : 0.1, h1: p.bring > 0.3 ? [30, -52] : undefined, h2: p.bring > 0.3 ? [26, -48] : undefined }); if (p.bring > 0.3 && p.bring < 0.97) loaf(p.x + 32, 196, 0.8); else if (p.bring < 0.1) for (const u of [-4, 8]) oval(p.x + u, 248, 6, 2.6, '#5f4030'); }
      });
    },
    /** 村外的坡：几块破布搭的棚 */
    camp({ now, p }) {
      const v = cam(p, now), h = p.see; sky('dawn', v, now, { sun: [60, 128, 17] }); lens(v, 0.55, () => { flat(204, '#b5a06a'); vill(-10, 206); if (h > 0.02) { for (let n = 0; n < 6; n++) little(lerp(190, 110, h) + n * 12, 216, 0.8, ['#4f7fa0', '#7fa06a', '#a8683f', '#6f8f5a', '#54402a', '#7a5f8f'][n], { face: -1 }); glow(lerp(178, 98, h), 205, 26, 1, '255,226,150'); oval(lerp(178, 98, h), 205, 3, 10, '#fff6da'); } }); lens(v, 1, () => {
        poly([[-1500, 262], [40, 254], [180, 236], [330, 226], [1900, 216], [1900, 1100], [-1500, 1100]], '#a8905c'); for (const [x, y, c] of [[330, 230, '#7a6a5a'], [420, 226, '#8a7a60']]) { limb([[x - 44, y + 10], [x - 40, y - 48]], '#6b4a32', 4); limb([[x + 40, y + 10], [x + 36, y - 40]], '#6b4a32', 4); poly([[x - 52, y - 44], [x + 48, y - 38], [x + 62, y - 6], [x - 30, y - 14]], c); limb([[x - 52, y - 44], [x + 48, y - 38]], '#a89a80', 2); }
        const P = [[70, 252], [112, 247], [150, 242], [188, 238], [330, 240], [366, 236], [224, 256], [134, 264], [390, 240]]; nine(now, (i) => P[i], (i) => (h > 0.3 ? { face: -1, h1: i % 3 === 0 ? [36, -76] : undefined } : { sit: i % 2 ? 0 : 1, seat: 10, legs: 'cross', nod: 0.3, face: i % 3 ? 1 : -1 })); blaze(250, 258, 16, h > 0.5 ? 6 : 15, now); person('samill', 284, 254, { face: -1, sit: 1 - ramp(h, 0.2, 0.7), seat: 10, legs: 'cross', nod: 0.35 * (1 - h), h1: h > 0.3 ? [16, -46] : [20, -34], h2: h > 0.3 ? undefined : [16, -30 + Math.sin(now * 1.5) * 3] });
      });
    },
    /** 手的近景 */
    hands({ now, p }) {
      const v = cam(p, now); K.now = now; sky('day', v, now, { sun: null, hills: ['#b9ac84', '#a89a6a'], y: 150 }); lens(v, 1, () => { flat(190, '#c9ac78'); if (p.clean > 0.1) glow(200, 160, 190 * p.clean, 0.6, '255,236,176'); const q = Math.sin(now * 1.1) * 1.4; palm(112, 176 + q, 1, { wrap: 1 - p.off, clean: p.clean, back: p.turn }); palm(300, 180 - q, -1, { wrap: 1 - ramp(p.off, 0.3, 1), clean: p.clean, back: p.turn }); if (p.off > 0.95) { g.beginPath(); g.moveTo(150, 262); g.bezierCurveTo(190, 246, 210, 280, 262, 258); g.strokeStyle = '#dccdb0'; g.lineWidth = 9; g.stroke(); } });
    },
    /** 村口：十个人在左边，光在右边，中间空着 */
    call({ now, p, B }) {
      const v = cam(p, now), gone = p.go, st = Math.abs(p.x - B.p.x) > 2 ? now * 7 : null, w = Math.abs(p.go - B.p.go) > 0.01 ? now * 5 : null, t = Math.sin(now * 5); X.road(v, now, { time: 'day' }); lens(v, 0.8, () => vill(330, 224)); lens(v, 1, () => {
        const P = [[110, 252], [82, 262], [62, 250], [36, 260], [14, 250], [-14, 262], [-38, 250], [-60, 262], [-88, 252]]; nine(now, (i) => [P[i][0] + p.x - gone * (i === 2 ? 190 : Math.max(0, 170 - i * 4)), P[i][1]], (i) => ({ face: gone > 0.02 ? -1 : 1, step: st ? st + i : w && w + i, h1: p.up > 0.5 ? [i % 2 ? 24 : 12, -104 + t * 3 * (i % 2 ? 1 : -1)] : undefined, lean: st ? 0.12 : 0.03 })); const sx = 138 + p.x - 60 * ramp(gone, 0.5, 1); person('samill', sx, 262, { step: st ?? (gone > 0.5 && w ? w : null), face: gone > 0.5 ? -1 : 1, nod: gone > 0.02 && gone < 0.5 ? 0.4 : 0, h1: p.up > 0.5 ? [26, -100 - t * 3] : [14, -44], h2: p.up > 0.5 ? [14, -106 + t * 3] : undefined });
        X.jesus(300, 254, now, { bright: 1.05, lean: -0.08 }); person('peter', 346, 252, { face: -1 }); person('john', 382, 254, { face: -1 }); person('james', 418, 252, { face: -1 });
      });
    },
    /** 路上：九个往前跑，一个站住，转身 */
    trek({ now, p, B }) {
      g.save(); g.translate(400, 0); g.scale(-1, 1); const v = cam(p, now), st = going(p, B, 'x', now, p.back > 0.02 ? 8 : 4.6), j = p.joy, f = p.far, t = Math.sin(now * 6); X.road(v, now, { time: 'noon' }); lens(v, 1, () => {
        const X0 = [176, 206, 236, 262, 292, 318, 348, 374, 404]; if (f < 0.98) nine(now, (i) => [X0[i] + p.x - 110 + f * (420 + i * 10), 250 + (i % 2) * 12], (i) => { const h = ramp(j, 0.1 + i * 0.05, 0.5 + i * 0.05); return { step: f > 0.02 ? now * 8 + i : st ? st + i : null, face: f > 0.02 || h < 0.5 || i % 3 ? 1 : -1, h1: h > 0.4 ? [i % 2 ? 22 : 10, -114 + t * 4 * (i % 2 ? 1 : -1)] : undefined, h2: h > 0.4 && i % 3 === 0 ? [-2, -112 - t * 3] : undefined }; }, j > 0.35 ? 1 : 0);
        if (f > 0.4) for (let n = 0; n < 9; n++) little(470 + n * 16 + 60 * f, 236, 1.3, SICK[n][0], { arm: n % 2 });
        const nb = f > 0.3 || p.back > 0.02; person(nb ? 'sam' : 'samill', p.x, 262, { face: p.back > 0.12 ? -1 : 1, step: p.back > 0.02 && p.back < 0.12 ? null : st, lean: p.back > 0.12 ? 0.16 : 0.04, nod: j > 0.3 && !nb ? 0.45 : 0, h1: p.back > 0.12 ? [24, -114 + t * 4] : nb ? [22, -56] : j > 0.3 ? [22, -58] : undefined, ...(nb ? { rim: 0.35, rimC: LIGHT.rim } : {}) }); if (nb) { g.beginPath(); g.moveTo(150, 266); g.bezierCurveTo(166, 258, 176, 274, 200, 266); g.strokeStyle = '#dccdb0'; g.lineWidth = 4; g.stroke(); } if (p.back > 0.1) for (let n = 0; n < 12; n++) { const x = 150 - n * 18; if (x > p.x + 8) oval(x, 266 + (n % 2) * 4, 4, 1.7, '#a88a5a'); }
      }); g.restore();
    },
    /** 回到光跟前，伏在地上 */
    face({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 8), b = ramp(p.bow, 0.55, 1) * (1 - p.rise); X.road(v, now, { time: 'noon' }); lens(v, 0.8, () => vill(330, 224)); lens(v, 1, () => {
        for (let n = 0; n < 26; n++) { const x = p.x - 14 - n * 17; oval(x, 262 + (n % 2) * 5, 4.6, 1.9, '#a5865a'); oval(x + 3, 261 + (n % 2) * 5, 1.4, 0.8, '#a5865a'); }
        X.jesus(254, 252, now, { lean: -0.12 * p.bow, bright: 1.08 }); person('peter', 314, 250, { face: -1, nod: 0.12 * b }); person('john', 350, 252, { face: -1, nod: 0.12 * b }); person('james', 388, 250, { face: -1 }); person('woman2', 426, 252, { face: -1 });
        if (b > 0.04) X.bowing('sam', p.x, 262, b, RIM); else person('sam', p.x, 262, { step: st, lean: st ? 0.16 : 0, h1: st ? [26, -114 + Math.sin(now * 6) * 5] : [18, -56], ...RIM });
      });
    },
    /** 村子里，从人家门口走过 */
    lane({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4.4); X.town(v, now, { time: 'day', open: 1 }); lens(v, 1, () => { person('woman', 292, 246, { face: -1, h1: [18, -56] }); person('child', 250, 256, { k: 0.66, face: -1, nod: -0.28 }); person('sam', p.x, 258, { step: st, nod: 0.18 * (st ? 0 : 1), h1: st ? undefined : [20, -48], rim: 0.3, rimC: LIGHT.rim }); person('elder', 392, 250, { face: -1, sit: 1, seat: 18 }); box(378, 232, 40, 18, '#8a6a4a', 2); });
    },
    /** 法利赛人围着那团光，却朝两头看 */
    ask({ now, p }) {
      const v = cam(p, now), l = p.look; X.road(v, now, { time: 'day' }); lens(v, 1, () => { X.jesus(204, 250, now, { bright: 1 + 0.25 * l }); person('pharisee', 146, 254, { face: l > 0.5 ? -1 : 1, h1: l > 0.5 ? [22, -92] : [32, -64], ...RIM }); person('scribe', 108, 252, { face: l > 0.5 ? -1 : 1, nod: -0.05, ...RIM }); person('scribe2', 262, 254, { face: l > 0.5 ? 1 : -1, h1: l > 0.5 ? [20, -92] : undefined, ...RIM }); person('elder', 300, 252, { face: l > 0.5 ? 1 : -1, ...RIM }); person('peter', 366, 250, { face: -1 }); person('john', 30, 250, {}); });
    },
    /** 有人喊「在那里」，有人喊「在这里」，人群跟着跑 */
    point({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 5) * 3; sky('dusk', v, now, { sun: null }); lens(v, 1, () => { flat(206, '#94745c'); poly([[30, 262], [60, 214], [130, 204], [170, 262]], '#7d5f50'); poly([[240, 262], [280, 212], [350, 204], [390, 262]], '#7d5f50'); for (const [x, f, s] of [[96, -1, 1], [318, 1, 2]]) person(s > 1 ? 'proud' in G ? 'proud' : 'nabal' : 'captain', x, 212, { k: 0.9, face: f, h1: [38, -98 + t], h2: [-30, -90 - t] });
        const n1 = 15; for (let n = 0; n < n1; n++) { const q = wrap1(now * 0.07 + RN[n]), d = Math.sin(now * 0.35) > 0 ? 1 : -1; little(d > 0 ? lerp(-60, 460, q) : lerp(460, -60, q), 258 + (n % 4) * 6 - Math.abs(Math.sin(now * 8 + n)) * 2, 1.9, ['#c9b48a', '#8a9a8f', '#a86a7a', '#5a8a94', '#b98a4a'][n % 5], { face: d, wrap: n % 2 ? '#e6dcc4' : null, arm: n % 3 ? 0 : 1 }); } });
    },
    /** 闪电从天这边直照到天那边 */
    storm({ now, p }) {
      const v = cam(p, now), q = wrap1(now * 0.14), a = Math.sin(Math.PI * cl(q * 1.6)) ** 2; sky('storm', v, now, { sun: null, hills: ['#2a3444', '#1f2836'] }); X.dim(0.36 * a * 0, '0,0,0'); lens(v, 0.3, () => { for (let n = 0; n < 12; n++) oval(-300 + n * 90 + Math.sin(now * 0.2 + n) * 10, 6 + RN[n] * 44, 90, 24, X.mix('#2c3646', '#8fa4c4', a * 0.6)); });
      fade(a, () => { box(-1600, -300, 3600, 1300, 'rgba(210,226,255,.2)'); lens(v, 0.5, () => { const L = [[-760, -10], [-420, 34], [-300, 14], [-120, 56], [-30, 34], [60, 78], [140, 48], [220, 92], [300, 62], [380, 100], [520, 70], [700, 112], [1100, 80]]; limb(L, 'rgba(180,206,255,.4)', 13); limb(L, '#f6f9ff', 4); for (const [i, dx, dy] of [[3, -30, 60], [5, 34, 70], [7, -26, 56], [9, 40, 64]]) limb([L[i], [L[i][0] + dx * 0.4, L[i][1] + dy * 0.5], [L[i][0] + dx, L[i][1] + dy]], '#dbe6ff', 2); }); });
      lens(v, 1, () => { flat(224, X.mix('#26303c', '#6f8094', a * 0.6)); for (let n = -3; n < 9; n++) block(n * 64 + 10, 232, 50, 24 + RN[n + 9] * 20, { c: X.mix('#3a4452', '#a8b6c8', a * 0.7).startsWith('#') ? '#3a4452' : '#4a5464', time: 'night', seed: n + 5, lit: 0.5 }); person('peter', 170, 262, { nod: -0.25, h1: [22, -92], rim: 0.5 * a, rimC: '200,220,255' }); person('john', 214, 264, { nod: -0.25, rim: 0.5 * a, rimC: '200,220,255' }); person('andrew', 128, 262, { nod: -0.2 }); });
    },
    /** 黄昏的路边，光和门徒 */
    dusk({ now, p }) {
      const v = cam(p, now), up = p.up; X.road(v, now, { time: 'dusk' }); lens(v, 1, () => { X.jesus(190, 252, now, { bright: 1.1 }); person('andrew', 92, 252, { nod: 0.12 }); person('thomas', 132, 254, { nod: 0.08, ...RIM }); person('peter', 250, 254, { face: -1, h1: up > 0.4 ? [14, -48] : [26, -58], ...RIM }); person('john', 292, 252, { face: -1, nod: 0.12, ...RIM }); person('james', 334, 254, { face: -1, nod: 0.18 }); person('levi', 372, 252, { face: -1, nod: 0.05 }); });
    },
    /** 走在路上，门徒跟在两边 */
    walk({ now, p, B }) {
      const v = cam(p, now), st = going(p, B, 'x', now, 4.4); X.road(v, now, { time: 'day' }); lens(v, 1, () => { const x = p.x; for (const [n, u, k] of [[0, 300, 1], [1, 470, 0.8], [2, -60, 0.9]]) rock(u, 246 - n, k, '#b0a08a', '#8f806c'); X.jesus(x, 252, now, { lean: st ? 0.16 : 0 }); person('peter', x - 52, 254, { step: st, nod: st ? 0 : 0.12 }); person('john', x - 94, 251, { step: st && st + 1, nod: st ? 0 : 0.2 }); person('james', x - 136, 254, { step: st && st + 2, nod: st ? 0 : 0.15 }); person('levi', x + 56, 251, { step: st && st + 3, face: st ? 1 : -1, nod: 0.05 }); person('thomas', x + 98, 254, { step: st && st + 4, face: st ? 1 : -1, nod: st ? 0 : 0.2 }); });
    },
    /** 夜里围着火坐着，听一个新的故事 */
    night({ now, p }) {
      const v = cam(p, now); X.desert(v, now, { time: 'night' }); lens(v, 1, () => { X.jesus(258, 250, now, { h: LIGHT.sit, bright: 1.1 }); for (const [w, x, f] of [['andrew', 96, 1], ['peter', 140, 1], ['john', 294, -1], ['thomas', 328, -1]]) person(w, x, 254, { face: f, sit: 1, seat: 12, legs: 'cross', nod: 0.06, h1: [20, -32], ...RIM }); for (const u of [-1, 1]) limb([[204 - u * 14, 262], [204 + u * 14, 256]], '#4a3028', 5); blaze(204, 258, 24, 24, now); });
    },
    /** 平地上的喜事，坡上的方舟 */
    noah({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * 5); sky('day', v, now, { sun: [60, 30, 16], hills: ['#a9a582', '#97926c'] }); lens(v, 0.62, () => { for (let n = 0; n < 6; n++) oval(320 + n * 60 - 60 * u, 14 + RN[n] * 20, 74, 22, '#6f7888'); poly([[-1500, 900], [-1500, 196], [120, 190], [230, 150], [430, 146], [620, 190], [1900, 196], [1900, 900]], '#93945f'); A.ark(330, 154, 0.42, { door: 1, ramp: 1 }); little(lerp(236, 296, ramp(u, 0.2, 1)), 158, 0.62, '#c9a878', { wrap: '#efe9dd' }); });
      lens(v, 1, () => { flat(218, '#b8a862'); for (const [x, y] of [[-20, 232], [420, 234]]) S.tent(x, y, 1.1, 0, '#a8604a', '#8a4c3a'); limb([[60, 150], [340, 150]], '#8a6442', 2); for (let n = 0; n < 9; n++) poly([[72 + n * 30, 150], [90 + n * 30, 150], [81 + n * 30, 166 + Math.sin(now * 2 + n) * 2]], ['#d9566a', '#f0c46a', '#4f8f9a'][n % 3]); limb([[60, 246], [60, 148]], '#7a5a3c', 4); limb([[340, 246], [340, 148]], '#7a5a3c', 4);
        person('rachel', 176, 256, { h1: [32, -78 + t * 3], step: now * 4 }); person('isaac', 228, 256, { face: -1, h1: [32, -78 - t * 3], step: now * 4 + 1 }); person('servant', 112, 254, { h1: [24, -56 + t * 4], h2: [20, -50 - t * 4] }); oval(136, 204, 13, 15, '#a8543a'); oval(138, 204, 9, 13, '#f0dcb4'); person('woman', 284, 254, { face: -1, h1: [22, -110 + t * 4], h2: [2, -112 - t * 4] }); box(302, 228, 70, 7, '#9a6d47', 2); box(308, 234, 5, 24, '#6b4a32'); box(360, 234, 5, 24, '#6b4a32'); loaf(322, 228, 0.8); X.cup(350, 228, 0.9); });
    },
    flood({ now, p }) {
      const v = cam(p, now), b = Math.sin(now * 0.9) * 4; sky('storm', v, now, { sun: null, hills: null }); lens(v, 0.4, () => { S.ridge(lerp(170, 206, p.u), 40, '#2f3c48', 0.014, 2); }); lens(v, 0.8, () => { S.sea(0, now, { storm: 0.45, base: lerp(230, 178, p.u) }); A.ark(200, lerp(214, 192, p.u) + b, 0.62, { rot: Math.sin(now * 0.7) * 0.03, lit: 1 }); }); lens(v, 1, () => { for (let k = 1; k < 5; k++) S.sea(k, now, { storm: 0.5, base: lerp(236, 186, p.u) }); limb([[96, 252 + b], [150, 246 + b]], '#7a5a3c', 5); }); S.rain(now, 0.45);
    },
    /** 城里的早市，罗得一家往城外走 */
    lot({ now, p }) {
      const v = cam(p, now), t = Math.sin(now * 4), x = lerp(170, -40, p.u); sky('dawn', v, now, { sun: [60, 118, 17] }); lens(v, 0.8, () => { for (let n = -5; n < 11; n++) if (n !== 1) block(n * 74, 228, 70, 74 + RN[n + 8] * 50, { time: 'dawn', seed: n + 8, dome: n % 3 === 0 }); }); lens(v, 1, () => { flat(230, '#c2a27c'); block(300, 240, 80, 40, { time: 'dawn', seed: 3 }); for (let r = 0; r < 2; r++) for (let n = 0; n < 4 - r; n++) box(304 + n * 18 + r * 8, 186 - r * 12, 16, 10, '#cda878', 1); person('smithy' in G ? 'smithy' : 'servant', 344, 196, { k: 0.8, face: -1, lean: 0.3, h1: [26, -26 + t * 6] });
        for (const [x0, c] of [[196, '#c25b4a'], [402, '#4f8f8a']]) { limb([[x0 - 36, 248], [x0 - 36, 174]], '#7a5a3c', 4); limb([[x0 + 36, 248], [x0 + 36, 174]], '#7a5a3c', 4); poly([[x0 - 46, 184], [x0 - 34, 164], [x0 + 34, 164], [x0 + 46, 184]], c); box(x0 - 40, 218, 80, 7, '#9a6d47', 2); for (let n = 0; n < 5; n++) oval(x0 - 28 + n * 14, 213, 6, 5.4, n % 2 ? '#d98a3c' : '#a83f4a'); } person('woman2', 196, 248, { face: 1, h1: [22, -46] }); box(156, 220, 80, 7, '#9a6d47', 2); person('nabal', 258, 256, { face: -1, h1: [32, -56 + t] });
        for (const [w, d, k] of [['lot', 0, 1], ['woman', 40, 1], ['orpah', 74, 0.92]]) person(w, x + d, 262, { k, face: -1, step: p.u < 0.98 ? now * 5.4 + d : null, lean: 0.08, nod: 0.05 }); });
    },
    burn({ now, p }) {
      const v = cam(p, now); sky('fire', v, now, { sun: null, hills: ['#4a1c26', '#38141f'] }); lens(v, 0.6, () => { glow(230, 190, 190 * p.u, 0.7, '255,170,80'); for (let n = 0; n < 9; n++) box(110 + n * 28, 190 - 20 - RN[n + 3] * 28, 24, 60, '#2a1220'); for (let n = 0; n < 26; n++) { const u = wrap1(now * 0.5 + RN[n]), x = 40 + RN[n + 40] * 380 + u * 40, y = -120 + u * 300; limb([[x - 7, y - 40], [x, y]], `rgba(255,190,96,${0.75 * p.u * (1 - u * 0.4)})`, 2.6); oval(x, y, 3, 4, '#ffe0a0'); } }); lens(v, 1, () => { poly([[-1500, 236], [0, 232], [200, 222], [420, 232], [1900, 230], [1900, 1000], [-1500, 1000]], '#2c1622'); for (const [w, x] of [['lot', 60], ['orpah', 100]]) person(w, x, 258, { face: -1, step: now * 5, lean: 0.12, rim: 0.5, rimC: '255,170,90' }); });
    },
    /** 屋顶上的人，和田里的人 */
    roof({ now, p }) {
      const v = cam(p, now); sky('day', v, now, { sun: [60, 30, 17], hills: ['#a9a582', '#97926c'] }); lens(v, 1, () => { flat(222, '#b89a62'); for (let n = 0; n < 8; n++) limb([[230, 232 + n * 8], [1300, 226 + n * 10]], '#94743f', 3); box(20, 128, 190, 116, '#d8bd92'); box(158, 128, 52, 116, '#b99b70'); box(12, 120, 206, 11, '#b99b70', 1); box(56, 160, 56, 84, '#4a352c', 2); box(60, 164, 48, 80, '#6f5040'); jar(76, 242, 0.9, '#c2713f'); box(86, 226, 22, 16, '#8a5a34', 2); limb([[86, 232], [108, 232]], '#e0b060', 2); for (let n = 0; n < 9; n++) limb([[212 + n * 0, 0], [212, 0]], '#000', 0.01); for (let n = 0; n < 7; n++) box(210 + n * 8, 134 + n * 16, 10, 112 - n * 16, n % 2 ? '#b99b70' : '#c9ab7e');
        person('man', 126, 122, { nod: -0.24, h1: [20, -92], rim: 0.4 * p.u, rimC: LIGHT.rim }); person('farmer', 330, 256, { nod: -0.24, h1: [16, -48], rim: 0.4 * p.u, rimC: LIGHT.rim }); limb([[300, 206], [312, 262]], '#7a5030', 4); poly([[304, 256], [320, 254], [314, 268]], '#8f959c'); glow(230, -60, 260 * p.u, 0.7, '255,240,200'); });
    },
    /** 平原上的一根盐柱 */
    salt({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: null, hills: ['#6f4a60', '#573a50'] }); lens(v, 0.5, () => { for (let n = 0; n < 9; n++) { const u = wrap1(now * 0.04 + n / 9); oval(326 + u * 60 + Math.sin(n * 2.4 + u * 5) * 12, 182 - u * 130, 10 + u * 44, 9 + u * 26, `rgba(60,40,58,${0.26 * (1 - u)})`); } glow(326, 184, 60, 0.6, '255,150,80'); }); lens(v, 1, () => { flat(216, '#b59a94'); for (let n = 0; n < 40; n++) oval(-400 + RN[n] * 1200, 226 + RN[n + 40] * 60, 16 + RN[n + 9] * 20, 2.4, 'rgba(250,240,236,.4)'); oval(206, 250, 44, 7, '#e9dcd8'); poly([[172, 250], [180, 214], [176, 186], [186, 160], [190, 142], [204, 132], [218, 140], [222, 160], [230, 184], [226, 216], [240, 250]], '#efe6e2'); poly([[206, 132], [218, 140], [222, 160], [230, 184], [226, 216], [240, 250], [212, 250], [214, 200]], '#cdbdbd'); for (let n = 0; n < 16; n++) limb([[190 + RN[n] * 24, 156 + RN[n + 20] * 80], [193 + RN[n] * 24, 162 + RN[n + 20] * 80]], '#d9cac8', 2); for (let n = 0; n < 6; n++) limb([[60 + n * 16 - 70, 256 + (n % 2) * 5], [66 + n * 16 - 70, 256 + (n % 2) * 5]], '#94787a', 3); });
    },
    /** 夜里一张床，两个人；后来一边空了 */
    bed({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.55, 0.75), gone = p.u > 0.66; S.wash(['#2a2850', '#413c68']); lens(v, 1, () => { box(-1500, 210, 3400, 60, '#332f58'); flat(236, '#2c294c'); box(262, 60, 64, 66, '#1c1b3c', 2); box(268, 66, 52, 54, '#4f5a9a'); oval(304, 84, 8, 8, '#f1ecd8'); limb([[294, 66], [294, 120]], '#1c1b3c', 3); poly([[268, 120], [320, 120], [250, 262], [120, 262]], 'rgba(190,206,255,.12)');
        box(66, 222, 270, 14, '#5a4240', 3); for (const x of [74, 318]) box(x, 232, 9, 26, '#4a3436'); box(70, 208, 262, 16, '#7a6f9a', 5); box(74, 196, 52, 16, '#d6d2e6', 6); if (!gone) X.lying('bro2', 146, 200, { breath: Math.sin(now * 1.2) }); else { box(74, 196, 52, 16, '#d6d2e6', 6); oval(100, 199, 16, 4, '#aeaaca'); poly([[140, 210], [170, 198], [230, 204], [300, 200], [326, 212]], '#5f5688'); } X.lying('bro', 146, 214, { breath: Math.sin(now * 1.1) }); poly([[132, 206], [328, 206], [338, 232], [132, 232]], '#8a5a78'); limb([[132, 207], [328, 207]], '#c99ab4', 3); glow(180, 190, 110, Math.sin(Math.PI * u) * 0.95, '255,244,214'); });
    },
    /** 两个人推一盘磨；后来只剩一个 */
    grind({ now, p }) {
      const v = cam(p, now), u = ramp(p.u, 0.55, 0.75), gone = p.u > 0.66, a = now * 2.2 * (gone ? 0 : 1) + 0.6, hx = Math.cos(a) * 20, hy = Math.sin(a) * 4; X.house(v, now, { time: 'night', lit: 1 }); lens(v, 1, () => { if (!gone) person('woman', 264, 256, { face: -1, sit: 1, seat: 14, legs: 'cross', lean: 0.24, h1: [264 - 200 - hx, -32 - hy], h2: [56 - hx, -28] }); else { poly([[246, 258], [286, 258], [280, 250], [254, 250]], '#a86a7a'); }
        poly([[166, 262], [174, 244], [228, 244], [236, 262]], '#8f857c'); oval(200, 244, 28, 7, '#a89d92'); poly([[174, 242], [176, 230], [224, 230], [226, 242]], '#6f6762'); oval(200, 230, 24, 6, '#8f8781'); oval(200, 230, 6, 2, '#3a3232'); limb([[200 + hx * 0.9, 230 + hy], [200 + hx * 0.9, 212 + hy]], '#7a5030', 4.4); for (let n = 0; n < 9; n++) oval(160 + RN[n] * 80, 262 + RN[n + 9] * 4, 5, 2, '#efe2c4');
        person('woman2', 136, 256, { sit: 1, seat: 14, legs: 'cross', lean: gone ? 0.02 : 0.24, nod: gone ? -0.1 : 0.1, h1: gone ? [44, -34] : [64 + hx, -32 - hy + 4], h2: [54, -28] }); glow(262, 214, 110, Math.sin(Math.PI * u) * 0.95, '255,244,214'); });
    },
    /** 天上转圈的鹰 */
    sky({ now, p }) {
      const v = cam(p, now); sky('dusk', v, now, { sun: [330, 150, 20] }); lens(v, 0.8, () => { for (let n = 0; n < 6; n++) { const a = now * 0.32 + n * 1.05; eagle(210 + Math.cos(a) * (70 + n * 12), 66 + Math.sin(a) * (22 + n * 4), 0.62 + 0.12 * Math.sin(a), now + n); } }); lens(v, 1, () => { flat(228, '#8a6a58'); person('peter', 150, 262, { nod: -0.34, h1: [20, -90] }); person('john', 196, 264, { nod: -0.34 }); person('thomas', 104, 262, { nod: -0.3 }); person('james', 244, 262, { face: -1, nod: -0.34 }); });
    },
  };
  PAINT.late = PAINT.home;
  return named(START, PAINT);
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
