// 《维摩诘所说经》第 12 章（见阿閦佛品），「讲成故事」：舍利弗问维摩诘从哪里来；维摩诘坐着不动，把东方的妙喜世界整个切下来，托在右手上搬过来给大家看，再放回去。
// 佛和菩萨只画光。人物、芒果园都在 vimala-stage.js，妙喜世界写在这里。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { AMRA, vimalaStage } from './vimala-stage.js';
import { RN, chain } from './people.js';

const G = { cx: 200, cy: 146, z: 1, bright: 1, sn: 0.03, sl: 0.03, sh: 0, sf: 1, vn: 0.03, vh: 0, vf: 1, crowd: 0, world: 0 };
const START = {
  grove: G, ask: G, turn: { ...G, sf: 1 }, eager: G, sit: { ...G, crowd: 1 }, arrive: { ...G, crowd: 1, world: 0 }, late: G, end: G,
  void: { cx: 200, cy: 130, z: 1, gone: 0 }, shore: { cx: 200, cy: 150, z: 1.05 }, down: { cx: 200, cy: 170, z: 1.5 }, conjure: { cx: 160, cy: 160, z: 1.2 }, puff: { cx: 200, cy: 160, z: 1.6 }, road: { cx: 90, cy: 160, z: 1.2 }, east: { cx: 200, cy: 130, z: 0.9 },
  sun: { cx: 200, cy: 130, z: 1.05, up: 0 }, tavern: { cx: 160, cy: 160, z: 1.2 }, world: { cx: 200, cy: 130, z: 1 }, village: { cx: 130, cy: 160, z: 1.2 }, stairs: { cx: 200, cy: 170, z: 1.3 },
  potter: { cx: 200, cy: 180, z: 1.5 }, cut: { cx: 200, cy: 130, z: 1.05, c: 0 }, take: { cx: 200, cy: 150, z: 0.95, h: 0 }, panic: { cx: 200, cy: 150, z: 1.1 }, calm: { cx: 200, cy: 150, z: 1.1 }, well: { cx: 160, cy: 160, z: 1.2, go: 0 }, palm: { cx: 208, cy: 118, z: 2.8 },
  wave: { cx: 140, cy: 160, z: 1.2 }, steps: { cx: 120, cy: 160, z: 1.3 }, vow: { cx: 200, cy: 160, z: 1.05 }, back: { cx: 200, cy: 140, z: 1.2, h: 0 }, home: { cx: 200, cy: 160, z: 1.3 }, told: { cx: 160, cy: 170, z: 1.3 }, shakra: { cx: 150, cy: 150, z: 1.2 },
};
export const BEATS = chain(START, [
  ['你是怎样看如来的', 'grove', 7, { cx: 258, cy: 150, z: 1.6 }],
  ['舍利弗竖起了耳朵', 'grove', 6, { sn: -0.1, cx: 124, cy: 160, z: 2.4 }],
  ['用『不看』的方式去看如来', 'grove', 7, { vn: 0.16, sn: 0.02, cx: 214, cy: 152, z: 2.3 }],
  ['找不到佛从哪一天开始', 'void', 9, { gone: 1, cx: 200, cy: 130, z: 1.25 }],
  ['不在这岸，不在彼岸', 'shore', 8, { cx: 200, cy: 176, z: 1.3 }],
  ['一样一样地放下', 'down', 8, { cx: 190, cy: 182, z: 1.75 }],
  ['这样看的人，看得正确', 'ask', 6, { bright: 1.5, cx: 280, cy: 146, z: 1.7 }],
  ['存了好久了', 'ask', 6, { bright: 1, sn: 0.24, sh: 0.5, cx: 128, cy: 160, z: 2.5 }],
  ['他只好转过身', 'turn', 6, { sn: 0.02, sh: 1, cx: 166, cy: 158, z: 2.1 }],
  ['变戏法的人变出一个人来', 'conjure', 9, { cx: 220, cy: 164, z: 1.55 }],
  ['他就知道又掉进坑里了', 'turn', 6, { sh: 0, sn: 0.46, cx: 126, cy: 162, z: 2.7 }],
  ['没有真的来过，也没有真的走掉', 'puff', 8, { cx: 206, cy: 154, z: 1.9 }],
  ['那里的佛叫阿閦', 'east', 9, { cx: 262, cy: 120, z: 1.2 }],
  ['跟酒鬼、赌徒、病人做邻居', 'road', 9, { cx: 246, cy: 166, z: 1.4 }],
  ['太阳的光线会和黑暗一起作乐吗', 'turn', 6, { sn: 0.05, vh: 1, cx: 200, cy: 154, z: 2 }],
  ['太阳一升起，所有黑暗就都消失了', 'sun', 9, { up: 1, cx: 200, cy: 130, z: 1.15 }],
  ['舍利弗答完，自己愣住了', 'turn', 6, { vh: 0, sn: -0.16, sl: -0.05, cx: 124, cy: 158, z: 2.8 }],
  ['原来那是太阳走进了黑屋子', 'tavern', 9, { cx: 214, cy: 166, z: 1.5 }],
  ['满园子的人都坐不住了', 'eager', 7, { crowd: 1, sn: -0.08, cx: 40, cy: 160, z: 1.4 }],
  ['大家都想看', 'eager', 6, { bright: 1.5, cx: 262, cy: 150, z: 1.7 }],
  ['他连座位都不离开', 'eager', 6, { bright: 1, vn: 0.1, cx: 214, cy: 160, z: 2.4 }],
  ['围在边上的铁山', 'world', 9, { cx: 200, cy: 128, z: 1.3 }],
  ['正在煮饭的人家', 'village', 9, { cx: 256, cy: 158, z: 1.4 }],
  ['三道宝石做的阶梯', 'stairs', 9, { cx: 214, cy: 96, z: 1.15 }],
  ['闭上了眼睛', 'sit', 6, { vn: 0.26, cx: 214, cy: 154, z: 2.7 }],
  ['陶匠做碗', 'potter', 7, { cx: 206, cy: 186, z: 2 }],
  ['整个切了下来', 'cut', 7, { c: 1, cx: 200, cy: 150, z: 1.35 }],
  ['轻得像拿一串花', 'take', 9, { h: 1, cx: 200, cy: 150, z: 1.05 }],
  ['脚底下空了', 'panic', 7, { cx: 230, cy: 170, z: 1.5 }],
  ['他们抱住树', 'panic', 7, { cx: 130, cy: 162, z: 1.7 }],
  ['阿閦佛坐得稳稳的', 'calm', 7, { cx: 212, cy: 146, z: 1.6 }],
  ['一个农夫正在井边打水', 'well', 8, { cx: 176, cy: 172, z: 1.8 }],
  ['他挑起水，回家去了', 'well', 7, { go: 1, cx: 230, cy: 166, z: 1.4 }],
  ['正在一个人的手心里赶路', 'palm', 9, { cx: 200, cy: 146, z: 1.02 }],
  ['那个世界到了', 'arrive', 7, { world: 0.6, cx: 110, cy: 150, z: 1.4 }],
  ['这边没有变挤，那边也没有变小', 'arrive', 9, { world: 1, bright: 1.2, cx: 200, cy: 130, z: 0.95 }],
  ['朝那道宝石阶梯挥手', 'wave', 9, { cx: 216, cy: 150, z: 1.45 }],
  ['一步一步走出来的', 'steps', 9, { cx: 250, cy: 136, z: 1.3 }],
  ['十四万人和天神当场立了心愿', 'vow', 8, { cx: 190, cy: 150, z: 1.25 }],
  ['像把一只碗放回架子上', 'back', 9, { h: 1, cx: 200, cy: 140, z: 1.05 }],
  ['又只剩下芒果树的影子', 'late', 6, { cx: 220, cy: 146, z: 1.2 }],
  ['声音有一点哑', 'late', 6, { sn: 0.12, sl: 0.1, sh: 0.4, cx: 128, cy: 160, z: 2.6 }],
  ['愿一切众生都具有', 'late', 7, { sh: 1, sn: 0.24, sl: 0.2, vn: 0.12, cx: 166, cy: 158, z: 2.1 }],
  ['以后的人见不到维摩诘', 'told', 8, { cx: 216, cy: 176, z: 1.6 }],
  ['好好抄下来，收在家里', 'home', 9, { cx: 206, cy: 168, z: 1.7 }],
  ['天神当中，有一位站了起来', 'shakra', 8, { cx: 226, cy: 146, z: 1.7 }],
]);

const sets = (K) => {
  const { g } = K, S = vimalaStage(K), { poly, limb, box, oval, glow, fade, put, wash, lens, person, cam, u1, curve, shape, flat, bodhi, buddha } = S;
  const AK = '186,214,255', GEM = [['#e2647c', '#f7a9b6'], ['#f0c25c', '#fbe6a4'], ['#5fb8c9', '#b6e6ea']];
  /** 阿閦佛：偏蓝白的一团光 */
  const aksho = (x, y, now, r = 17) => bodhi(x, y, now, { c: AK, r });
  /** 三道宝石阶梯：从 (x, y) 斜着往上 h 高 */
  const stair = (x, y, h, w, now, dx = 0) => { for (let q = 0; q < 3; q++) { const [c, d] = GEM[q], x0 = x + (q - 1) * w * 1.35, m = Math.max(6, Math.round(h / 9)); for (let n = 0; n < m; n++) { const u = n / m, k = 1 - u * 0.5, xx = lerp(x0, x + (q - 1) * w * 0.8 + dx, u), yy = y - u * h; box(xx - (w / 2) * k, yy - (h / m) * 1.02, w * k, h / m + 0.5, c); box(xx - (w / 2) * k, yy - (h / m) * 1.02, w * k, (h / m) * 0.42, d); } } for (let n = 0; n < 5; n++) { const u = u1(now * 0.2 + n / 5); oval(x + (n % 3 - 1) * w * 1.2 * (1 - u * 0.4) + dx * u, y - u * h, 1.6, 1.6, `rgba(255,255,240,${Math.sin(Math.PI * u)})`); } };
  /** 缩小的房子 */
  const cot = (x, y, w, i) => put(x + w / 2, y, w / 48, () => S.townhouse(-24, 0, 48, 50 + RN[i + 3] * 22, i));
  /** 整个妙喜世界，像一只浮着的浅碗。地面圆盘中心 (0,0)，半径 100 */
  const world = (x, y, k, now, o = {}) => put(x, y, k, () => {
    glow(0, -30, 190, 0.55, '214,236,255');
    shape('#2f6f98', () => { g.moveTo(-100, 0); g.quadraticCurveTo(-84, 34, -46, 44); g.lineTo(46, 44); g.quadraticCurveTo(84, 34, 100, 0); }); shape('#5aa7c2', () => { g.moveTo(-100, 0); g.quadraticCurveTo(-90, 18, -60, 25); g.lineTo(60, 25); g.quadraticCurveTo(90, 18, 100, 0); }); for (let n = 0; n < 4; n++) limb([[-50 + n * 28, 33], [-34 + n * 28, 33]], 'rgba(220,244,250,.5)', 1.6);
    for (let n = -5; n <= 5; n++) { const u = n * 17.4, v = -13 * Math.sqrt(Math.max(0, 1 - (u / 102) ** 2)); poly([[u - 11, v + 2], [u - 2, v - 19 - RN[n + 9] * 6], [u + 10, v + 2]], n % 2 ? '#7d87a6' : '#6b7594'); }
    oval(0, 0, 100, 17, '#66b7c8'); oval(0, 0.6, 84, 12.6, '#9bd08a'); oval(-46, 4, 20, 3.4, '#5fb5cc');
    poly([[-27, -4], [-13, -62], [13, -62], [27, -4]], '#c9a0d6'); poly([[0, -4], [4, -62], [13, -62], [27, -4]], '#ac82be'); oval(0, -62, 15, 3.4, '#f3dff2'); S.mansion(0, -63, 0.17);
    if (!o.nostair) stair(50, 2, 74, 5, now, -22); for (const [u, v, r] of [[-30, -78, 15], [-8, -83, 18], [18, -79, 16], [38, -75, 11]]) oval(u + Math.sin(now * 0.4 + u) * 1.5, v, r, 5, 'rgba(255,253,248,.92)');
    for (let n = 0; n < 4; n++) cot(-78 + n * 13, 5 + (n % 2) * 2, 12, n); S.tree(-28, 8, 0.17); S.tree(74, 5, 0.17, '#5d9a68', '#4a8252'); S.tree(16, 10, 0.24, '#4a9a6e', '#3a805a'); oval(16, 5, 4.4, 4.4, '#fffdf0'); glow(16, 5, 16, 0.9, AK); for (let n = 0; n < 7; n++) oval(1 + n * 5, 11 + (n % 2) * 1.6, 1.5, 1.9, ['#d9647a', '#f0c25c', '#5b86c4'][n % 3]);
    const a = now * 0.35; oval(Math.cos(a) * 74, -52 - Math.sin(a) * 26, 6, 6, '#ffe9a6'); glow(Math.cos(a) * 74, -52 - Math.sin(a) * 26, 22, 0.8, '255,230,150'); oval(-Math.cos(a) * 74, -52 + Math.sin(a) * 26, 4.6, 4.6, '#eef2ff'); for (let n = 0; n < 9; n++) oval(-80 + n * 20, -94 - RN[n + 5] * 16, 1.2, 1.2, '#fffbe4');
  });
  /** 维摩诘的右手，掌心在 (x, y)；从左边伸进来 */
  const hand = (x, y, k = 1) => put(x, y, k, () => { shape('#fbf7ee', () => { g.moveTo(-460, 160); g.lineTo(-190, 0); g.lineTo(-136, 14); g.lineTo(-120, 68); g.lineTo(-320, 300); }); curve('#e0b050', 7, () => { g.moveTo(-136, 14); g.quadraticCurveTo(-120, 44, -122, 68); }); for (const [v, l] of [[8, 162], [22, 176], [36, 168], [49, 144]]) limb([[40, v + 4], [l - 18, v - 6], [l, v - 16]], '#a8714a', 18); shape('#a8714a', () => { g.moveTo(-138, 16); g.quadraticCurveTo(-90, -12, -50, -2); g.lineTo(70, -2); g.quadraticCurveTo(96, 30, 70, 58); g.quadraticCurveTo(-40, 78, -124, 66); }); shape('#c08a60', () => { g.moveTo(-90, 10); g.quadraticCurveTo(-10, -4, 74, 4); g.quadraticCurveTo(74, 20, -14, 24); g.quadraticCurveTo(-60, 24, -90, 10); }); limb([[-82, 18], [-104, -14], [-96, -36]], '#a8714a', 19); curve('#8f5c3c', 2.2, () => { g.moveTo(-40, 36); g.quadraticCurveTo(20, 52, 60, 34); }); });
  const space = (v, now, drift = 0) => { wash(['#141a44', '#2d2f6c', '#5a4a8e'], -60, 270); lens(v, 0.5, () => { for (let n = 0; n < 70; n++) { const x = u1(RN[n] + drift * now * 0.12) * 900 - 250, y = -90 + RN[n + 90] * 420; if (drift) limb([[x, y], [x + 16 * drift, y]], 'rgba(230,236,255,.6)', 1.5); else oval(x, y, 1.2 + RN[n + 9], 1.2 + RN[n + 9], `rgba(255,250,232,${0.45 + 0.4 * Math.sin(now + n)})`); } }); };
  const grove = ({ now, p }) => {
    const v = cam(p, now); S.amra(v, now, { bright: p.bright, bodhis: 0, folk: p.crowd > 0.5 ? 0 : 1 });
    lens(v, 1, () => {
      for (const [x, i, c] of [[-190, 0, 'violet'], [-130, 1, 'rose'], [-70, 2, 'white'], [-10, 0, 'green']]) { S.highseat(x, 226, 0.5, now, i); bodhi(x, 164, now, { c, r: 8, seat: 0 }); }
      if (p.world > 0.01) fade(0.85 * p.world, () => world(40, 186, 1.5, now));
      const br = Math.sin(now * 1.2) * 0.5, h = p.sh; S.highseat(214, 234, 0.52, now, 1);
      person('vimala', 214, 184, { k: 0.84, face: p.vf, sit: 1, seat: 8, legs: 'cross', nod: p.vn, breath: br, h1: [lerp(16, 30, p.vh), lerp(-16, -44, p.vh)], h2: [14, -14] });
      person('shariputra', 128, 242, { nod: p.sn, lean: p.sl, breath: br, h1: [lerp(13, 19, h), lerp(-42, -62, h)], h2: [lerp(11, 17, h), lerp(-42, -60, h)] }); person('ananda', 384, 242, { face: -1, nod: 0.05 });
      if (p.crowd > 0.02) { ['farmer', 'woman2', 'licchavi2', 'child', 'merchant', 'poorwoman', 'man2'].forEach((w, n) => person(w, -150 + n * 38, 252, { k: w === 'child' ? 0.7 : 0.96, lean: 0.12 * p.crowd, nod: -0.1 + 0.05 * Math.sin(now * 2 + n), h1: n % 3 === 0 ? [18, -60] : undefined })); }
    });
    return v;
  };
  const home = (v, now) => { S.sky('day', v, now, { sun: [330, 20, 14], hills: ['#a9c6d8', '#8fb0c4'], y: 176 }); lens(v, 1, () => { flat(216, '#9fd08c'); }); };
  return {
    grove, ask: grove, eager: grove, sit: grove, arrive: grove, late: grove, end: grove,
    turn({ now, p }) { grove({ now, p: { ...p, vf: -1 } }); },
    /** 佛的光慢慢化开，到处都是，也就没有哪一处是 */
    void({ now, p }) { const v = cam(p, now), q = p.gone; space(v, now); lens(v, 1, () => { for (let n = 0; n < 5; n++) { const w = 1500 * q * (1 - n * 0.12) + 20; limb([[200 - w, 130 + (n - 2) * 5], [200 + w, 130 + (n - 2) * 5]], `rgba(255,226,150,${0.3 * q})`, 3); } glow(200, 130, 110 + 380 * q, 0.9, '255,214,130'); fade(1 - 0.9 * q, () => buddha(200, 130, now, { r: 22 })); for (let n = 0; n < 40; n++) { const a = RN[n] * TAU, d = (30 + RN[n + 40] * 260) * q; oval(200 + Math.cos(a) * d * 1.3, 130 + Math.sin(a) * d * 0.7, 2.4, 2.4, `rgba(255,240,196,${0.9 * q})`); } }); },
    /** 这岸、彼岸、河中间都没有人，光在水面上 */
    shore({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { box(-1600, 206, 3600, 22, '#8fa86e'); box(-1600, 222, 3600, 60, '#6fa9c0'); for (let n = 0; n < 26; n++) { const x = u1(RN[n] + now * 0.02) * 1000 - 300, y = 228 + RN[n + 30] * 48; limb([[x, y], [x + 24, y]], 'rgba(255,240,206,.6)', 1.8); } poly([[-1500, 262], [1900, 262], [1900, 700], [-1500, 700]], '#7f9a62'); S.tree(60, 210, 0.7, '#6f9a68', '#5a8456'); S.tree(332, 210, 0.8, '#6f9a68', '#5a8456'); shape('#8a5a34', () => { g.moveTo(164, 240); g.quadraticCurveTo(200, 262, 240, 238); g.quadraticCurveTo(200, 248, 164, 240); }); glow(200, 190, 170, 0.6, '255,232,170'); person('shariputra', 122, 278, { nod: -0.08 }); }); },
    /** 舍利弗把手里的东西一样一样放到地上 */
    down({ s, now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'day' });
      lens(v, 1, () => { const n = Math.min(3, Math.floor(s / 1.8)), d = n < 3 ? Math.sin(Math.PI * cl((s - n * 1.8) / 1.8)) : 0, it = [() => { S.bowl(0, 0, 1, 0); }, () => { oval(0, -11, 14, 12, '#b98a4e'); poly([[-6, -20], [6, -20], [10, -30], [-10, -30]], '#a0733c'); }, () => { box(-15, -13, 30, 13, '#e9d3a0', 2); limb([[0, -13], [0, 0]], '#b5453c', 3); }]; it.forEach((f, q) => { const got = s > q * 1.8 + 0.95; if (got) put(196 + q * 40, 246, 1, f); else if (q === n) put(lerp(170, 196 + q * 40, 0) + 26 + d * 8, 200 + d * 40, 1, f); }); const e = ramp(s, 5.4, 6.8); glow(158, 188, 80 * e, 0.8, '255,236,170'); person('shariputra', 150, 244, { lean: 0.66 * d, nod: 0.14 * d - 0.12 * e, h1: e > 0.02 ? [lerp(20, 24, e), lerp(-42, -36, e)] : [lerp(24, 42, d), lerp(-46, -10, d)], h2: e > 0.02 ? [lerp(16, -14, e), -40] : [lerp(20, 34, d), lerp(-44, -12, d)] }); });
    },
    conjure({ s, now, p }) { const v = cam(p, now), t = ramp(s, 1.2, 3.6); S.market(v, now, { shift: 60, stalls: 0 }); lens(v, 1, () => { person('householder2', 142, 244, { h1: [lerp(20, 36, t), lerp(-46, -76, t)], h2: [22, -44], nod: 0.04 }); glow(222, 196, 70, 0.7 * t, '220,200,255'); fade(0.62 * t, () => person('lady2', 222, 244, { k: 0.96, nod: 0.05, face: 1 })); for (let n = 0; n < 12; n++) { const u = u1(RN[n] + now * 0.2); oval(206 + RN[n + 9] * 34, 246 - u * 110, 8 + u * 8, 6 + u * 6, `rgba(214,196,246,${0.45 * (1 - u) * (1.3 - t * 0.6)})`); } person('shariputra', 300, 246, { face: -1, lean: 0.12, h1: [26, -58], nod: 0.04 }); person('child', 344, 246, { k: 0.7, face: -1, nod: -0.1 }); }); },
    /** 伸手去握，人像烟一样散了 */
    puff({ s, now, p }) { const v = cam(p, now), t = ramp(s, 1, 5); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { fade(0.7 * (1 - t), () => person('lady2', 236, 244, { face: -1 })); for (let n = 0; n < 34; n++) { const u = cl(t * 1.5 - RN[n] * 0.5); oval(224 + RN[n + 9] * 26 + u * (30 + RN[n + 50] * 90), 160 + RN[n + 70] * 78 - u * 60, 5 + u * 9, 4 + u * 6, `rgba(236,214,248,${0.6 * Math.sin(Math.PI * cl(u + 0.03))})`); } person('shariputra', 158, 244, { lean: 0.16, h1: [44, -68], h2: [12, -42], nod: -0.05 }); }); },
    east({ now, p }) { const v = cam(p, now); space(v, now); lens(v, 1, () => { world(290, 130, 0.72, now); for (let n = 0; n < 10; n++) { const u = n / 9; oval(lerp(20, 200, u), lerp(236, 156, u) - Math.sin(Math.PI * u) * 22, 2.4, 2.4, `rgba(255,232,170,${0.35 + 0.5 * Math.sin(now * 3 - n)})`); } S.crowd(-60, 60, 262, 5, 0.6, now, { rows: 1 }); }); },
    road({ s, now, p }) { const v = cam(p, now), t = cl(s / 7), st = s < 7 ? now * 4.6 : null; S.market(v, now, { shift: 30, stalls: 0, time: 'dusk' }); lens(v, 1, () => { person('man2', 262, 238, { sit: 1, seat: 12, lean: -0.2, nod: 0.4 + 0.08 * Math.sin(now * 1.6), h1: [22, -22] }); oval(292, 234, 8, 9, '#a85a34'); box(288, 221, 8, 6, '#8a4526', 1); person('merchant', 330, 238, { sit: 1, seat: 10, lean: 0.24, nod: 0.24, h1: [30, -14 + 5 * Math.abs(Math.sin(now * 4))] }); for (const [x, y] of [[366, 236], [376, 238]]) box(x, y - 6, 7, 7, '#fff8e6', 1.5); person('sickman', 414, 238, { face: -1, sit: 1, seat: 12, lean: 0.36, nod: 0.36, h1: [20, -22] }); const x = lerp(60, 206, t); glow(x, 200, 70, 0.6, '255,246,214'); person('vimala', x, 254, { step: st, h1: [16, -44] }); }); },
    /** 太阳升起来，黑暗往后退 */
    sun({ now, p }) { const v = cam(p, now), t = p.up; S.wild(v, now, { time: 'dawn', sun: null }); fade(1 - t, () => { wash(['#0c1030', '#1b1f4c', '#2c2a58'], -80, 300); }); lens(v, 1, () => { const y = lerp(262, 92, t); glow(200, y, 60 + 230 * t, 0.9 * t + 0.1, '255,222,140'); oval(200, y, 26, 26, '#fff0be'); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + now * 0.08; limb([[200 + Math.cos(a) * 36, y + Math.sin(a) * 36], [200 + Math.cos(a) * 50, y + Math.sin(a) * 50]], `rgba(255,232,160,${t})`, 4); } }); lens(v, 1, () => { flat(222, t > 0.5 ? '#8fb268' : '#3c4a58'); for (let n = 0; n < 5; n++) S.townhouse(60 + n * 58, 232, 44, 40 + RN[n] * 22, n, { lit: t < 0.4 ? 1 : 0 }); S.tree(30, 236, 0.8, t > 0.4 ? '#5d9a58' : '#2b4050', t > 0.4 ? '#4a8246' : '#223444'); S.tree(366, 238, 0.9, t > 0.4 ? '#5d9a58' : '#2b4050', t > 0.4 ? '#4a8246' : '#223444'); for (const x of [-20, 420]) for (let n = 0; n < 5; n++) oval(x + (x < 100 ? -1 : 1) * t * 330 + (n - 2) * 34, 150 + (n % 2) * 60, 70, 56, 'rgba(18,20,56,.55)'); }); },
    /** 黑酒馆的门开了，白衣人走进来 */
    tavern({ s, now, p }) { const v = cam(p, now), t = ramp(s, 0.6, 4.6), st = s > 0.6 && s < 4.6 ? now * 4.6 : null; wash(['#241a30', '#3c2836'], -80, 260); lens(v, 1, () => { flat(236, '#4a3034'); for (let n = -4; n < 12; n++) box(n * 80 - 40, -90, 5, 326, '#33222e'); S.arch(110, 236, 38, 138, '#ffe9ae'); glow(110, 170, 130, 0.9, '255,226,150'); poly([[74, 236], [146, 236], [lerp(180, 420, t), 330], [30, 330]], 'rgba(255,226,150,.42)'); glow(lerp(110, 196, t), 180, 130, 0.7, '255,240,200'); box(246, 214, 110, 7, '#8a5a34', 2); limb([[258, 220], [256, 246]], '#6f4428', 5); limb([[344, 220], [348, 246]], '#6f4428', 5); person('merchant', 236, 246, { sit: 1, seat: 18, face: 1, lean: 0.1, nod: 0.05 }); person('man2', 366, 246, { sit: 1, seat: 18, face: -1, nod: lerp(0.5, -0.1, t), lean: lerp(0.3, 0, t), h1: [26, -36] }); for (const x of [284, 312]) S.bowl(x, 214, 0.5, 0); oval(330, 203, 8, 10, '#a85a34'); box(326, 190, 8, 6, '#8a4526', 1); person('vimala', lerp(104, 186, t), 250, { step: st, h1: [22, -46], nod: 0.05 }); }); },
    world({ now, p }) { const v = cam(p, now); space(v, now); lens(v, 1, () => world(200, 158, 1.35, now)); },
    village({ now, p }) { const v = cam(p, now); home(v, now); lens(v, 1, () => { for (let n = 0; n < 3; n++) { const x = 30 + n * 56; S.townhouse(x, 230, 46, 46 + RN[n] * 14, n); for (let q = 0; q < 5; q++) { const u = u1(now * 0.16 + q / 5 + n * 0.3); oval(x + 32 + Math.sin(u * 5 + n) * 7, 166 - u * 78, 4 + u * 9, 4 + u * 7, `rgba(255,252,246,${0.75 * (1 - u)})`); } } person('woman2', 120, 248, { sit: 1, seat: 12, lean: 0.24, nod: 0.2, h1: [32, -24 + 3 * Math.sin(now * 3)] }); S.blaze(162, 250, 26, 18, now); S.bowl(162, 236, 1.1, 1); S.tree(322, 240, 1.7, '#4a9a6e', '#3a805a'); aksho(322, 176, now, 18); for (let n = 0; n < 24; n++) S.mini(226 + (n % 12) * 17, 246 + ((n / 12) | 0) * 15, 0.8, n); }); },
    stairs({ now, p }) { const v = cam(p, now); home(v, now); lens(v, 1, () => { stair(210, 244, 260, 38, now, 0); for (let n = -4; n <= 6; n++) oval(200 + n * 56, -18 + (n % 2) * 8, 52, 18, 'rgba(255,253,248,.96)'); S.mansion(210, -26, 0.6); const u = u1(now * 0.09), w = u1(now * 0.08 + 0.4); person('nymph', 172, lerp(10, 226, u), { k: lerp(0.4, 0.86, u), face: -1, step: now * 4, h1: [14, -44] }); person('brahma', 212, lerp(10, 226, u1(u + 0.45)), { k: lerp(0.4, 0.86, u1(u + 0.45)), step: now * 4 }); person('farmer', 252, lerp(236, 14, w), { k: lerp(0.88, 0.4, w), step: now * 4.4 }); person('child', 126, 250, { k: 0.72, nod: -0.5, h1: [20, -70] }); person('woman', 100, 250, { nod: -0.4 }); }); },
    potter({ s, now, p }) { const v = cam(p, now), t = ramp(s, 2.4, 5); S.market(v, now, { shift: 90, stalls: 0, poor: 1 }); lens(v, 1, () => { limb([[222, 246], [222, 216]], '#7a5238', 8); oval(222, 214, 38, 7, '#8a5f42'); oval(222, 211, 38, 7, '#b0805a'); for (let n = 0; n < 5; n++) { const a = now * 7 + (n / 5) * TAU; oval(222 + Math.cos(a) * 30, 211 + Math.sin(a) * 5, 2, 1, '#7a5238'); } const y = 209 - 26 * ramp(s, 4.8, 6.6); shape('#c9774a', () => { g.moveTo(208, y); g.quadraticCurveTo(196, y - 16, 200, y - 26); g.lineTo(244, y - 26); g.quadraticCurveTo(248, y - 16, 236, y); }); oval(222, y - 26, 22, 4.6, '#a85a34'); limb([[lerp(186, 252, t), 208], [lerp(182, 214, t), 208]], '#fff4d8', 2.2); person('oldman', 168, 246, { sit: 1, seat: 16, lean: 0.24, nod: 0.24, h1: [lerp(34, 46, t), lerp(-38, y - 246 + 20, ramp(s, 4.8, 6.6))], h2: [32, -36] }); person('child', 296, 248, { k: 0.72, face: -1, lean: 0.1 }); }); },
    /** 一道光从底下绕过去，世界就松开了 */
    cut({ s, now, p }) { const v = cam(p, now), t = p.c, up = ramp(s, 4, 6.8) * 22; space(v, now); lens(v, 1, () => { shape('#23406c', () => { g.moveTo(-1500, 224); g.quadraticCurveTo(200, 214, 1900, 224); g.lineTo(1900, 800); g.lineTo(-1500, 800); }); oval(200, 226, 74, 9, '#17305a'); world(200, 172 - up, 1.2, now); const x = lerp(96, 304, t); if (t > 0.01) { limb([[100, 226 - up * 0.3], [x, 226 - up * 0.3]], '#fff6cc', 3); glow(x, 226, 44, 1, '255,246,200'); oval(x, 226 - up * 0.3, 5, 5, '#fff'); for (let n = 0; n < 9; n++) { const u = u1(RN[n] + now * 1.1); oval(x - u * 30 * RN[n + 5], 226 - u * 26 + u * u * 40, 1.8, 1.8, `rgba(255,240,180,${1 - u})`); } } }); },
    take({ now, p }) { const v = cam(p, now), t = p.h; space(v, now); lens(v, 1, () => { const x = lerp(-150, 200, t), y = lerp(290, 206, t); hand(x, y, 1); world(200, lerp(172, 164, t), 1.02, now); for (let n = 0; n < 13; n++) { const a = lerp(2.75, 0.4, n / 12), c = ['#f7b7c4', '#fdf3de', '#f3c25a'][n % 3]; put(200 + Math.cos(a) * 118, 176 + Math.sin(a) * 40, 0.9 * ramp(t, 0.6, 1), () => { for (let q = 0; q < 5; q++) { const b = (q / 5) * TAU; oval(Math.cos(b) * 4, Math.sin(b) * 4, 3.8, 3.8, c); } oval(0, 0, 2.4, 2.4, '#e8a63c'); }); } }); },
    /** 世界的边上：底下是一整片星空 */
    panic({ now, p }) { const v = cam(p, now), j = Math.sin(now * 5) * 0.04; space(v, now, 1); lens(v, 1, () => { put(0, Math.sin(now * 1.6) * 3, 1, () => { box(-1500, 226, 1810, 14, '#8cc47a', 0); shape('#5c7f8f', () => { g.moveTo(-1500, 238); g.lineTo(310, 238); g.quadraticCurveTo(270, 290, 160, 300); g.lineTo(-1500, 330); }); for (let n = 0; n < 5; n++) poly([[290 - n * 90, 238], [250 - n * 90, 238], [262 - n * 90, 276]], '#4b6b7c'); S.tree(92, 228, 1.4, '#4a9a6e', '#3a805a'); person('elder', 72, 230, { h1: [23, -56], h2: [25, -40], lean: 0.14, nod: 0.05 + j }); person('merchant', 116, 230, { face: -1, h1: [24, -60], h2: [25, -42], lean: 0.14, nod: j }); box(176, 100, 14, 128, '#e9d3a0'); box(168, 92, 30, 10, '#d8a045', 2); box(170, 220, 26, 8, '#d8a045', 2); person('woman2', 206, 230, { face: -1, h1: [21, -62], h2: [20, -44], lean: 0.12, nod: j }); person('bhikkhu', 272, 230, { lean: 0.42, nod: 0.5 + j, h1: [-20, -46], h2: [-16, -40] }); person('shakra', 20, 230, { h1: [18, -84], h2: [8, -86], nod: -0.3 }); }); }); },
    calm({ now, p }) { const v = cam(p, now); space(v, now, 1); lens(v, 1, () => { flat(226, '#8cc47a'); S.tree(214, 234, 2.1, '#4a9a6e', '#3a805a'); S.lotus(214, 226, 2.4); aksho(214, 172, now, 23); S.crowd(30, 160, 252, 7, 0.95, now, { rows: 2 }); S.crowd(280, 400, 252, 7, 0.95, now, { rows: 2, o: 25 }); }); },
    well({ s, now, p, B }) {
      const v = cam(p, now), go = B.p.go ? 1 : 0; home(v, now);
      lens(v, 1, () => { for (let n = 0; n < 3; n++) S.townhouse(292 + n * 60, 232, 50, 46 + RN[n] * 16, n); S.tree(60, 234, 1.2, '#5d9a58', '#4a8246'); const t = go ? 1 : ramp(s, 1, 5.6), y = lerp(232, 188, t); limb([[136, 236], [136, 142]], '#8a5a34', 6); limb([[196, 236], [196, 142]], '#8a5a34', 6); limb([[128, 144], [204, 144]], '#8a5a34', 7); if (!go) { limb([[166, 146], [166, y - 14]], '#d9c08a', 2); box(155, y - 14, 22, 20, '#a8693c', 2); oval(166, y - 14, 11, 3, '#8fd0dc'); } oval(166, 222, 38, 7, '#4a5f6c'); box(128, 222, 76, 24, '#c9b8a0', 3); for (let n = 0; n < 5; n++) limb([[130 + n * 16, 234], [142 + n * 16, 234]], '#a8967e', 2);
        if (!go) person('farmer', 224, 248, { face: -1, lean: 0.06, h1: [34, -88 + 14 * Math.sin(now * 3) * (t < 1 ? 1 : 0)], h2: [32, -70 - 14 * Math.sin(now * 3) * (t < 1 ? 1 : 0)], nod: 0.08 }); else { const x = lerp(206, 268, cl(s / 6.6)), st = s < 6.6 ? now * 4.6 : null; for (const d of [-32, 32]) { limb([[x + d, 176], [x + d, 214]], '#d9c08a', 1.8); box(x + d - 10, 214, 20, 18, '#a8693c', 2); oval(x + d, 214, 10, 2.8, '#8fd0dc'); } person('farmer', x, 250, { step: st, h1: [20, -72] }); limb([[x - 36, 178], [x + 36, 178]], '#8a5a34', 4); } });
    },
    palm({ now, p }) { const v = cam(p, now); space(v, now, 1.6); lens(v, 1, () => { const b = Math.sin(now * 0.9) * 3; hand(200, 206 + b, 1); world(200, 164 + b, 1.02, now); }); },
    wave({ now, p }) { const v = cam(p, now); S.amra(v, now, { bodhis: 0, folk: 0, seat: 0 }); lens(v, 1, () => { glow(270, 120, 170, 0.6, '224,238,255'); stair(280, 240, 210, 30, now, 10); for (let n = -1; n < 5; n++) oval(220 + n * 40, 26 + (n % 2) * 6, 38, 13, 'rgba(255,253,248,.95)'); person('nymph', 268, 158, { k: 0.8, face: -1, h1: [26 + 5 * Math.sin(now * 5), -88], nod: 0.2 }); person('child', 176, 250, { k: 0.8, nod: -0.34, h1: [18 + 6 * Math.sin(now * 6), -92], lean: -0.04 }); person('woman', 138, 250, { nod: -0.2, h1: [13, -72], h2: [10, -44] }); person('oldman', 96, 250, { nod: 0.2, h1: [10, -70], h2: [8, -46] }); S.mango(20, 246, 1.2, now); }); },
    /** 一级一级的石阶，走着走着亮起来 */
    steps({ s, now, p }) { const v = cam(p, now), t = cl(s / 8), at = t * 7; S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const x = 60 + n * 38, y = 244 - n * 16; box(x, y, 1900, 400, n < at + 0.6 ? '#f0d79a' : '#b9a58c', 0); box(x, y, 1900, 5, n < at + 0.6 ? '#fff0c4' : '#cbb89c', 0); } glow(380, 60, 120, 0.8, AK); aksho(390, 62, now, 15); const i = Math.min(7, Math.floor(at)), f = ramp(at - i, 0.2, 0.9), x = 74 + (i + f) * 38, y = 244 - (i + f) * 16 - Math.sin(Math.PI * f) * 4; person('licchavi4', x, y, { step: s < 8 ? now * 4.4 : null, nod: -0.1 }); }); },
    vow({ now, p }) { const v = cam(p, now); S.amra(v, now, { bodhis: 0, folk: 0 }); lens(v, 1, () => { fade(0.45, () => world(120, 120, 0.9, now)); const Q = ['farmer', 'woman', 'merchant', 'brahma', 'lady', 'man2', 'nymph']; Q.forEach((w, n) => { const x = -20 + n * 36; person(w, x, 250, { nod: -0.14, h1: [14, -62], h2: [11, -60] }); const y = 182 - 5 * Math.sin(now + n) ; glow(x + 16, y, 16, 0.8, '255,232,160'); oval(x + 16, y, 3.6, 3.6, '#fffbe6'); }); for (let n = 0; n < 24; n++) oval(-260 + n * 11, 222 - (n % 3) * 8, 2, 2, '#fff6d0'); }); },
    back({ now, p }) { const v = cam(p, now), t = p.h; space(v, now); lens(v, 1, () => { shape('#23406c', () => { g.moveTo(-1500, 230); g.quadraticCurveTo(200, 220, 1900, 230); g.lineTo(1900, 800); g.lineTo(-1500, 800); }); oval(200, 230, 66, 8, '#17305a'); const q = ramp(t, 0.55, 1), y = lerp(128, 182, ramp(t, 0, 0.55)); hand(200 - q * 420, y + 40 + q * 30, 1); world(200, y, 1.02, now); if (q > 0) for (let n = 0; n < 3; n++) { const u = u1(now * 0.25 + n / 3); g.save(); g.globalAlpha *= (1 - u) * 0.6 * q; curve('#9cc6ea', 2, () => g.ellipse(200, 230, 70 + u * 130, 9 + u * 14, 0, 0, TAU)); g.restore(); } }); },
    /** 很久以后，油灯下，有人讲，孩子们听 */
    told({ now, p }) { const v = cam(p, now); S.room(v, now, { time: 'night', empty: 1, bed: 0 }); lens(v, 1, () => { S.lampstand(218, 236, 0.9, now, 1); person('oldman', 162, 242, { sit: 1, seat: 18, h1: [32, -56 + 5 * Math.sin(now * 1.6)], h2: [22, -30], nod: 0.06 }); [['child', 262, 0.74], ['woman2', 302, 0.96], ['licchavi4', 344, 0.96]].forEach(([w, x, k], n) => person(w, x, 244, { k, face: -1, sit: 1, seat: 12, nod: -0.1 + 0.04 * Math.sin(now + n), h1: [20, -22] })); }); },
    /** 灯下抄写，屋里有一团佛的光 */
    home({ now, p }) { const v = cam(p, now); S.room(v, now, { time: 'night', empty: 1, bed: 0 }); lens(v, 1, () => { glow(268, 136, 130, 0.8, '255,220,140'); buddha(268, 136, now, { r: 15 }); person('lady', 150, 244, { sit: 1, seat: 14, lean: 0.24, nod: 0.3, h1: [40 + 4 * Math.sin(now * 2.2), -30], h2: [28, -28] }); box(176, 218, 84, 6, '#a8693c', 2); limb([[184, 224], [182, 246]], '#8a5a34', 5); limb([[252, 224], [254, 246]], '#8a5a34', 5); poly([[182, 217], [236, 217], [240, 210], [186, 210]], '#f3e2b8'); for (let n = 0; n < 3; n++) limb([[190, 215 - n * 1.9], [190 + 10 * Math.min(4, 1 + ((now * 0.5 + n) % 4)), 215 - n * 1.9]], '#6b4a34', 0.9); limb([[194 + 4 * Math.sin(now * 2.2), 212], [200 + 4 * Math.sin(now * 2.2), 196]], '#7a5238', 2); S.lampstand(312, 240, 0.9, now, 1); }); },
    /** 天神里站起来一位 */
    shakra({ s, now, p }) { const v = cam(p, now), t = ramp(s, 1.2, 3.8); S.amra(v, now, { bodhis: 0, folk: 0 }); lens(v, 1, () => { for (const [w, x] of [['brahma', 96], ['nymph', 58], ['nymph2', 20]]) person(w, x, 246, { sit: 1, seat: 14, nod: -0.05, h1: [20, -22] }); glow(168, 180, 90 * t, 0.6, '255,236,170'); if (t < 0.45) person('shakra', 160, 246 - t * 14, { sit: 1, seat: 14 + t * 14, lean: t * 0.4, h1: [20, -22] }); else person('shakra', 162, 246, { lean: 0.3 * (1 - t), nod: 0.06, h1: [lerp(16, 19, t), lerp(-42, -62, t)], h2: [lerp(13, 17, t), lerp(-42, -60, t)] }); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
