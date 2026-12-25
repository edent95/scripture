// 《马太福音》第 24 章，「讲成故事」：安得烈想要一个日子，听到的是逃难、无花果树、挖墙的贼，和一个按时分粮食的仆人。耶稣只画光。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { mix } from './exodus-stage.js';
import { BOAT, GOSPEL_FOLK, HILL, HOUSE, JORDAN, LIGHT, PRAE, TOWN, gospelStage } from './gospel-stage.js';

/** 每次回到一个布景都另起一个名字：人和东西从上次离开的样子接着演，镜头从稍远处推过来。rows = [正文里的几个字, 布景, 演几秒, 变到的样子, 这一次从什么样子开始] */
const visits = (BASE, rows) => {
  const START = {}, BEATS = [], seen = {}; let last, id;
  rows.forEach(([at, set, dur, q, from], i) => {
    const was = { ...(seen[set] ?? BASE[set]), ...from }, p = { ...was, ...q };
    if (set !== last) { id = `${set}_${i}`; START[id] = { ...was, cx: lerp(p.cx, 200, 0.12), cy: lerp(p.cy, 150, 0.12), z: p.z * 0.86, ...from }; }
    seen[set] = p; last = set; BEATS.push({ at, set: id, dur, p });
  });
  return { START, BEATS };
};
const named = (START, S) => Object.fromEntries(Object.keys(START).map((id) => [id, S[id.replace(/_\d+$/, '')]]));
/** 还在走就迈步 */
const going = (p, B, key, now, w = 6) => (Math.abs(p[key] - B.p[key]) > 0.6 ? now * w : null);
const frac = (x) => ((x % 1) + 1) % 1;
const C0 = { cx: 200, cy: 150, z: 1 };
const robe = (from, cloth, shade, more = {}) => ({ ...from, top: cloth, cloth, shade, ...more });
const { START, BEATS: ROWS } = visits({
  wall: { ...C0, pt: 0, up: 0, jx: 250 }, valley: { ...C0, x: 60 }, mount: { ...C0, ask: 0, sun: 0, up: 0 }, rider: { ...C0, x: -90 }, quake: { ...C0, u: 0 }, brazier: { ...C0, u: 0 }, led: { ...C0, x: 60 }, roof: { ...C0, d: 0 }, field: { ...C0, x: 170 }, flee: { ...C0, x: 60 },
  knock: { ...C0, u: 0 }, bolt: C0, sky2: { ...C0, u: 0, cl: 0 }, fig: { ...C0, u: 0 }, feast: { ...C0, w: 0 }, mill: { ...C0, u: 0 }, thief: { ...C0, day: 0 }, store: { ...C0, open: 0 }, drunk: { ...C0, back: 0 },
}, [
  ['安得烈仰着头', 'wall', 7, { up: 1, cx: 150, cy: 176, z: 1.8 }],
  ['比他的渔船还长', 'wall', 8, { cx: 200, cy: 130, z: 0.9 }],
  ['指给他看', 'wall', 7, { pt: 1, up: 0.4, cx: 200, cy: 166, z: 1.4 }],
  ['将来这里没有一块石头', 'wall', 8, { cx: 246, cy: 160, z: 1.8 }],
  ['他们出了城，下到谷里', 'valley', 8, { x: 230, cx: 200, cy: 150, z: 1.1 }],
  ['圣殿就在对面', 'mount', 8, { cx: 180, cy: 146, z: 1 }],
  ['安得烈忍不住了', 'mount', 7, { ask: 1, cx: 216, cy: 186, z: 1.9 }],
  ['耶稣没有给他日子', 'mount', 7, { ask: 0.4, cx: 280, cy: 176, z: 1.7 }],
  ['一个骑马的人冲进村子', 'rider', 9, { x: 520, cx: 200, cy: 160, z: 1.15 }],
  ['国要攻打国', 'quake', 8, { u: 1, cx: 200, cy: 156, z: 1.15 }],
  ['他们会被人抓去', 'led', 7, { x: 190, cx: 200, cy: 160, z: 1.3 }],
  ['一盆火，没有人添柴', 'brazier', 8, { u: 1, cx: 200, cy: 176, z: 1.7 }],
  ['安得烈看看坐在身边的人', 'mount', 7, { ask: 0, cx: 130, cy: 196, z: 1.6 }],
  ['那个人从外面的石阶下来', 'roof', 9, { d: 1, cx: 210, cy: 152, z: 1.15 }],
  ['外衣搭在田边的石头上', 'field', 8, { x: 420, cx: 176, cy: 176, z: 1.5 }],
  ['有个女人落在队伍最后面', 'flee', 9, { x: 170, cx: 180, cy: 164, z: 1.35 }],
  ['有人会来敲门', 'knock', 8, { u: 1, cx: 200, cy: 166, z: 1.35 }],
  ['闪电从东边发出', 'bolt', 7, { cx: 200, cy: 130, z: 0.95 }],
  ['太阳要变黑，他说', 'sky2', 8, { u: 1, cx: 200, cy: 130, z: 1 }],
  ['驾着天上的云来', 'sky2', 9, { cl: 1, cx: 200, cy: 130, z: 1.05 }],
  ['他们旁边就有一棵', 'fig', 7, { cx: 190, cy: 150, z: 1 }],
  ['尖上冒出了两片小叶子', 'fig', 9, { u: 1, cx: 218, cy: 130, z: 2.2 }],
  ['安得烈又往对面看了看', 'mount', 7, { up: 1, cx: 90, cy: 140, z: 1.3 }],
  ['至于那日子、那时刻', 'mount', 7, { up: 0, cx: 290, cy: 176, z: 2 }],
  ['挪亚造大船的那些年', 'feast', 10, { w: 1, cx: 200, cy: 164, z: 1.2 }],
  ['两个女人面对面推着一盘磨', 'mill', 9, { u: 1, cx: 200, cy: 186, z: 1.7 }],
  ['对着墙上的洞发呆', 'thief', 9, { day: 1, cx: 200, cy: 166, z: 1.3 }],
  ['安得烈问的是哪一天', 'mount', 6, { ask: 0.5, cx: 236, cy: 180, z: 1.7 }],
  ['他就打开粮仓', 'store', 9, { cx: 190, cy: 170, z: 1.4 }],
  ['有一天，门忽然开了', 'store', 8, { open: 1, cx: 230, cy: 160, z: 1.2 }],
  ['另一个仆人心里说', 'drunk', 8, { cx: 170, cy: 170, z: 1.4 }],
  ['主人偏偏在他想不到的日子回来了', 'drunk', 7, { back: 1, cx: 230, cy: 160, z: 1.25 }],
  ['对面的城墙变成了金色', 'mount', 8, { ask: 0, sun: 1, cx: 170, cy: 144, z: 1 }],
  ['一缕烟升了起来', 'mount', 9, { up: 0.5, cx: 130, cy: 176, z: 1.8 }],
]);
export const BEATS = ROWS;

const MORE = { bearer: robe(FOLK.man2, '#a8784a', '#835a34', { wrap: undefined }), steward: robe(FOLK.brother, '#5f8a6a', '#476a50', { sash: '#e2d2ab' }), master: robe(FOLK.elder, '#7a4a6f', '#5c3553', { sash: '#e0b050', edge: '#e8cf9a' }), lazy: robe(FOLK.brother2, '#b0563f', '#8a3f2d', { sash: '#e0a85a' }), bride: robe(FOLK.woman, '#f1e6d2', '#d1c3a8', { wrap: '#f6d9df', band: '#d9a33f', sash: '#d9a33f' }), groom: robe(FOLK.brother, '#f3ead6', '#d2c6aa', { sash: '#a83f4f' }), kid2: robe(FOLK.child, '#5f9f8a', '#46806c'), rider: robe(FOLK.captain, '#a83f3a', '#7f2d2a') };
const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...MORE }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, put, fade, lens, cam, sky, flat, blaze } = S, { tone, crowd, block, little, holy, loaf } = X.A, RIM = (a) => ({ rim: a, rimC: LIGHT.rim });
  const br = (now, n = 0) => Math.sin(now * 1.3 + n) * 0.6, low = { sit: 1, seat: 12, legs: 'cross' };
  const streets = (v, now, time = 'day') => { sky(time, v, now, { sun: [80, 26, 15], hills: time === 'night' ? ['#262c58', '#1f2450'] : ['#a5a08c', '#94936a'], y: 176 }); lens(v, 0.6, () => { box(-1600, 198, 3600, 900, tone('#c9b084', time)); for (let n = -9; n < 16; n++) block(n * 74, 214, 70, 62 + RN[n + 20] * 34, { time, seed: n + 20, lit: time === 'night' ? 0.7 : 0 }); }); };
  /** 殿墙：一块石头比船还长 */
  function wall({ now, p }) {
    const v = cam(p, now); sky('day', v, now, { sun: [60, -60, 16], hills: ['#a5a08c', '#94936a'], y: 176 }); lens(v, 1, () => { flat(238, '#d9c9a2'); box(-1600, -90, 3600, 330, '#dcc9a0'); const C = ['#e6d6b2', '#dfcda6', '#ead9b6', '#d8c49a']; for (let r = 0; r < 6; r++) for (let n = -10; n < 14; n++) { const w = 168, x = n * w + (r % 2) * 84, y = 186 - r * 52; box(x + 2, y + 2, w - 4, 48, C[(n * 3 + r + 40) % 4], 2); limb([[x + 9, y + 9], [x + w - 9, y + 9]], 'rgba(255,250,232,.5)', 1.6); limb([[x + 9, y + 43], [x + w - 9, y + 43]], 'rgba(120,84,60,.2)', 1.6); } for (const x of [-190, 400]) { box(x, -90, 40, 330, '#efe2c2'); box(x - 5, 226, 50, 12, '#d3c096', 1); }
      box(-1600, 238, 3600, 4, '#bfa97c'); X.jesus(p.jx, 256, now, { h: LIGHT.stand, lean: -0.04 }); person('andrew', 150, 262, { face: 1, breath: br(now), nod: -0.42 * p.up, h1: p.pt > 0.3 ? [28, -104] : undefined, ...RIM(0.4) }); person('peter', 104, 258, { face: 1, breath: br(now, 1), nod: -0.2, ...RIM(0.3) }); person('james', 66, 262, { face: 1, breath: br(now, 2), nod: -0.24 }); person('john', 318, 260, { face: -1, breath: br(now, 3), nod: -0.1, ...RIM(0.4) }); person('philipg', 356, 258, { face: -1, breath: br(now, 4) }); });
  }
  const city = (v, now, T, gold) => lens(v, 0.34, () => { box(-1500, 160, 3400, 500, tone('#b99c74', T)); holy(96, 152, 0.8, T); box(-1500, 142, 3400, 22, mix(tone('#d2b88c', T), '#ffd070', 0.5 * gold)); for (let n = -30; n < 44; n++) box(n * 40, 135, 23, 9, mix(tone('#d2b88c', T), '#ffd070', 0.5 * gold)); for (let n = -9; n < 16; n++) block(n * 58, 150, 44, 18 + RN[n + 40] * 16, { time: T, lit: 0.2, seed: n + 30 }); if (gold) glow(110, 130, 170, 0.45 * gold); });
  function valley({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now, 5); sky('day', v, now, { sun: [330, 34, 16], hills: ['#b0a08a', '#9c8f70'], y: 164 }); city(v, now, 'day', 0); lens(v, 1, () => { poly([[-1500, 200], [-60, 214], [130, 262], [400, 206], [1900, 120], [1900, 900], [-1500, 900]], '#a0a05a'); poly([[-60, 220], [130, 268], [400, 214], [400, 230], [130, 286], [-60, 238]], '#d3bf90'); const y = (x) => (x < 130 ? lerp(222, 274, cl((x + 60) / 190)) : lerp(274, 220, cl((x - 130) / 270))); X.olive(340, 208, 1.1, now); X.olive(20, 214, 0.9, now); X.jesus(p.x + 40, y(p.x + 40), now, { h: LIGHT.stand * 0.8, lean: 0.1 }); ['andrew', 'peter', 'james', 'john', 'thomas'].forEach((w, i) => { const x = p.x - 6 - i * 30; person(w, x, y(x), { k: 0.8, face: 1, step: st && st + i, nod: 0.2, breath: br(now, i), ...RIM(0.4 - i * 0.07) }); }); });
  }
  /** 橄榄山坡，对面是圣殿 */
  function mount({ now, p }) {
    const v = cam(p, now), s = p.sun, T = s > 0.4 ? 'dusk' : 'day'; sky(T, v, now, { sun: s > 0.4 ? [30, 118, 18] : [250, 34, 16], hills: s > 0.4 ? ['#8a5a74', '#74496a'] : ['#b0a08a', '#9c8f70'], y: 164 }); city(v, now, T, s);
    lens(v, 0.64, () => { poly([[-1500, 196], [-200, 190], [120, 206], [420, 188], [1900, 200], [1900, 1100], [-1500, 1100]], tone('#7f8450', T)); for (const [x, k] of [[-190, 0.8], [420, 0.8], [560, 0.7]]) X.olive(x, 210, k, now, T); block(60, 214, 34, 22, { time: T, seed: 3, lit: s }); if (s > 0.3) for (let n = 0; n < 9; n++) { const u = frac(now * 0.07 + n / 9); oval(82 + Math.sin(now * 0.6 + u * 5) * 6 * u, 190 - u * 70, 3 + 7 * u, 3 + 6 * u, `rgba(236,220,216,${0.4 * (1 - u) * s})`); } });
    lens(v, 1, () => { poly([[-1500, 250], [-100, 250], [150, 240], [330, 226], [600, 210], [1900, 180], [1900, 1300], [-1500, 1300]], tone('#a0a05a', T)); for (let n = 0; n < 60; n++) { const x = -500 + RN[n] * 1400, y = 256 + RN[n + 90] * 50; limb([[x, y], [x + Math.sin(now + n), y - 7]], tone(n % 2 ? '#7f8a48' : '#c0bd74', T), 1.8); } X.olive(392, 236, 1.5, now, T); S.rock(300, 246, 0.9);
      X.jesus(298, 248, now, { h: LIGHT.sit, lean: -0.04 }); const a = p.ask, u = p.up; person('andrew', 226, 262, { ...low, face: u > 0.3 ? -1 : 1, breath: br(now), nod: 0.06 - 0.1 * u, lean: 0.14 * a, h1: a > 0.6 ? [26, -44] : [20, -28], ...RIM(0.5) }); person('peter', 190, 268, { ...low, face: 1, breath: br(now, 1), lean: 0.1 * a, ...RIM(0.4) }); person('james', 148, 264, { ...low, face: 1, breath: br(now, 2), ...RIM(0.3) }); person('john', 262, 274, { ...low, face: 1, breath: br(now, 3), lean: 0.08 * a, ...RIM(0.5) }); person('thomas', 108, 270, { ...low, face: 1, breath: br(now, 4), ...RIM(0.2) }); person('philipg', 68, 266, { ...low, face: 1, breath: br(now, 5) }); person('bartholomew', 344, 270, { ...low, face: -1, breath: br(now, 6), ...RIM(0.4) }); });
  }
  const horse = (x, y, st, c = '#6b4632', d = '#523425') => put(x, y, 1, () => { for (const [u, n, q] of [[-24, 0, d], [20, 1.6, d], [-18, 3.1, c], [27, 4.6, c]]) { const a = Math.sin(st + n) * 13; limb([[u, -34], [u + a * 0.5, -17], [u + a, 0]], q, 6.4); } g.beginPath(); g.moveTo(-32, -46); g.quadraticCurveTo(-54, -44, -62, -24); g.strokeStyle = '#2f1f1c'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(); oval(0, -44, 35, 15, c); limb([[24, -48], [44, -78]], c, 15); limb([[44, -80], [62, -70]], c, 11); poly([[40, -86], [43, -97], [49, -86]], c); limb([[20, -58], [38, -88]], '#2f1f1c', 5); oval(50, -80, 1.5, 1.5, '#1d1417'); });
  function rider({ now, p }) {
    const v = cam(p, now); streets(v, now); lens(v, 1, () => { flat(230, '#cdb283'); block(270, 240, 150, 120, { seed: 4 }); box(308, 158, 50, 82, '#4a3329', 1); ['elder', 'woman'].forEach((w, i) => person(w, 292 + i * 34, 252, { face: -1, breath: br(now, i), h1: [18, -50], h2: [15, -46] })); person('kid2', 362, 256, { k: 0.72, face: -1, h1: [17, -52], h2: [14, -48] }); for (const x of [274, 308]) { oval(x, 200, 7, 3, '#b8743f'); } const x = p.x, y = 270 - Math.abs(Math.sin(now * 9)) * 3; if (x > -80 && x < 510) { horse(x, y, now * 12); person('rider', x - 4, y - 24, { face: 1, sit: 1, seat: 24, lean: 0.16, h1: [22, -44], h2: [30, -78] }); } for (let n = 0; n < 7; n++) { const u = frac(now * 0.9 + n / 7); oval(x - 50 - u * 80, 270 - u * 14, 8 + 12 * u, 4 + 7 * u, `rgba(226,200,150,${0.45 * (1 - u)})`); } });
  }
  function quake({ now, p }) {
    const v = cam(p, now), u = p.u, j = Math.sin(now * 23) * 1.6 * cl(Math.sin(u * 3.1) * 2); streets(v, now, 'dusk'); lens(v, 1, () => { flat(230, tone('#cdb283', 'dusk')); put(j, 0, 1, () => { block(60, 240, 90, 96, { time: 'dusk', seed: 5 }); block(262, 240, 96, 84, { time: 'dusk', seed: 7 }); for (const [x, s] of [[100, 1], [306, -1]]) limb([[x, 150], [x + 8 * s, 176], [x - 4 * s, 200], [x + 6 * s, 238]], '#4a3040', 3.4 * u); }); poly([[180 - 8 * u, 300], [196, 262], [188, 240], [206, 230], [204, 244], [214, 264], [206 + 8 * u, 300]], `rgba(50,30,44,${u})`); for (const [w, x, f, h] of [['woman', 160, -1, 1], ['kid2', 184, -1, 0.7], ['man2', 240, 1, 1]]) person(w, x + j, 262, { k: h, face: f, lean: 0.2, nod: 0.2, h1: [14, -92], h2: [4, -90] }); for (let n = 0; n < 10; n++) { const q = frac(now * 0.6 + n / 10); box(70 + RN[n] * 270, 130 + q * 110, 6, 5, tone('#b99c74', 'dusk'), 1); } });
  }
  function led({ now, p, B }) { const v = cam(p, now), st = going(p, B, 'x', now, 5); streets(v, now, 'dusk'); lens(v, 1, () => { flat(230, tone('#cdb283', 'dusk')); person('gsoldier', p.x - 62, 256, { face: 1, step: st, h1: [24, -56] }); person('thomas', p.x, 260, { face: 1, step: st && st + 1, h1: [16, -42], h2: [14, -40], nod: 0.16 }); person('thaddaeus', p.x + 40, 258, { face: 1, step: st && st + 2, h1: [16, -42], h2: [14, -40] }); limb([[p.x + 14, 219], [p.x + 54, 217], [p.x + 92, 206]], '#c9a870', 2.6); person('gsoldier', p.x + 84, 256, { face: 1, step: st && st + 3, h1: [10, -50] }); ['elder', 'woman2'].forEach((w, i) => person(w, 340 + i * 30, 250, { face: 1, nod: 0.2, breath: br(now, i) })); }); }
  /** 火盆：没有人添柴 */
  function brazier({ now, p }) {
    const v = cam(p, now), k = 1 - p.u; S.wash(['#241f3a', '#3f3350']); lens(v, 1, () => { flat(236, '#30283e'); glow(200, 190, 150 * k + 30, 0.6 * k + 0.12); if (k > 0.06) blaze(200, 200, 34 * k, 62 * k, now, 1); for (let n = 0; n < 9; n++) oval(172 + n * 7, 202 - (n % 2) * 4, 6, 4, mix('#4a4248', '#ff9a4a', cl(k + 0.25 * Math.sin(now * 2 + n)) * 0.9)); poly([[152, 200], [248, 200], [232, 226], [168, 226]], '#6a5a52'); limb([[150, 200], [250, 200]], '#8a766a', 5); for (const x of [172, 228]) limb([[x, 226], [x + (x < 200 ? -8 : 8), 246]], '#6a5a52', 5); for (const [w, x, f] of [['man2', 92, 1], ['woman2', 308, -1]]) person(w, x, 256, { ...low, face: k > 0.4 ? f : -f, breath: br(now, x), h1: k > 0.4 ? [24, -40] : [12, -38], h2: k > 0.4 ? undefined : [9, -44], rim: 0.5 * k, rimC: '255,180,100' }); });
  }
  function roof({ now, p }) {
    const v = cam(p, now), d = p.d; streets(v, now, 'dusk'); lens(v, 1, () => { flat(236, tone('#cdb283', 'dusk')); block(90, 242, 170, 110, { time: 'dusk', seed: 5 }); box(120, 172, 40, 42, '#ffce7a', 2); limb([[140, 172], [140, 214]], '#5a3d2e', 2); glow(140, 194, 60, 0.6); box(82, 126, 186, 9, tone('#e2cda2', 'dusk'), 1); for (let n = 0; n < 7; n++) box(260 + n * 13, 242 - (7 - n) * 15.6, 16, (7 - n) * 15.6, tone('#c2a47a', 'dusk')); const a = cl(d / 0.25), b = cl((d - 0.25) / 0.35), c = cl((d - 0.6) / 0.4), x = d < 0.25 ? lerp(180, 262, a) : d < 0.6 ? lerp(262, 356, b) : lerp(356, 340, c), y = d < 0.25 ? 126 : d < 0.6 ? lerp(126, 246, b) : 252; person('bearer', x, y, { face: 1, step: d > 0.01 && d < 0.99 ? now * 9 : null, lean: 0.14, h1: [18, -58] }); });
  }
  function field({ now, p }) {
    const v = cam(p, now), w = Math.sin(now * 2.2) * 7; X.road(v, now, { time: 'day', wheat: 1, sunX: 300 }); lens(v, 1, () => { person('farmer', p.x, 262, { face: 1, step: p.x < 415 ? now * 9 : null, lean: 0.18 }); S.rock(134, 266, 1.4); poly([[104, 226], [166, 224], [172, 250], [150, 258], [112, 256], [98, 246]], '#b0563f'); poly([[136, 226], [166, 224], [172, 250], [150, 258]], '#8a3f2d'); poly([[164, 226], [178, 224], [206 + w, 232 + w * 0.6], [204 + w, 246 + w * 0.6], [170, 242]], '#c56a50'); limb([[104, 256], [148, 258]], '#e0b46a', 2.4); limb([[206, 272], [236, 266]], '#8a5f3a', 3.4); });
  }
  function flee({ now, p, B }) {
    const v = cam(p, now), st = going(p, B, 'x', now, 4.6), q = Math.sin(now * 0.9) > 0 ? 1 : 0; X.road(v, now, { time: 'dusk', sunX: 80 }); lens(v, 1, () => { for (let n = 0; n < 6; n++) person(['elder', 'man2', 'widowp', 'farmer', 'woman2', 'man'][n], p.x + 116 + n * 32, 252 + (n % 2) * 4, { face: 1, step: st && st * 1.2 + n, lean: 0.12, nod: 0.1 }); person('woman', p.x, 262, { face: 1, step: st, lean: 0.12, nod: 0.24, h1: q ? [18, -50] : [14, -60], h2: q ? [10, -56] : [20, -46], breath: br(now) }); put(p.x + 15, 262 - 54, 1, () => { oval(0, 0, 13, 8, '#f1e6d2'); oval(9, -4, 5.6, 5.4, '#b98058'); limb([[-9, 2], [6, 5]], '#d3c4a4', 1.8); }, -0.2); limb([[p.x + 6, 202], [p.x + 20, 214]], '#a56b45', 5); });
  }
  function knock({ now, p }) {
    const v = cam(p, now), u = p.u, h = Math.max(0, Math.sin(now * 6)) * 7; streets(v, now, 'night'); lens(v, 1, () => { flat(236, '#39436a'); box(210, 40, 240, 202, '#5a5470'); box(204, 34, 252, 11, '#6d6684', 1); box(262, 132, 58, 110, '#3a2a34', 2); for (let n = 0; n < 4; n++) limb([[270 + n * 14, 136], [270 + n * 14, 240]], '#4d3a42', 3); box(340, 130, 34, 34, '#ffc76f', 3); glow(357, 147, 60, 0.7); person('man2', 236, 258, { face: 1, h1: [30, -76 + h], breath: br(now) }); person('man', lerp(60, 184, u), 262, { face: 1, step: u < 0.98 ? now * 7 : null, h1: u > 0.9 ? [-24, -82] : [16, -60], breath: br(now, 1) }); });
  }
  function bolt({ now, p }) {
    const v = cam(p, now), t = frac(now * 0.34), f = t < 0.34 ? Math.sin((t / 0.34) * 3.14) : 0; sky('night', v, now, { sun: null, hills: ['#262c58', '#1f2450'], y: 190 }); lens(v, 0.4, () => { for (let n = 0; n < 12; n++) oval(-300 + n * 90, 30 + (n % 3) * 14, 90, 28, mix('#333a68', '#aab0e0', 0.7 * f)); }); lens(v, 1, () => { flat(218, mix('#2b3258', '#8f97c4', 0.6 * f)); for (let n = -6; n < 14; n++) block(n * 46, 232, 40, 26 + RN[n + 9] * 20, { time: 'night', seed: n + 9, lit: 0.4 }); if (f > 0.02) { const q = [[470, 40], [400, 66], [360, 50], [292, 84], [240, 66], [176, 100], [120, 82], [40, 112], [-60, 96]], m = q.slice(0, Math.max(2, Math.ceil(q.length * cl(t / 0.14)))); limb(m, `rgba(190,200,255,${0.6 * f})`, 12); limb(m, `rgba(255,253,240,${f})`, 4); if (m.length > 4) limb([q[4], [220, 120], [236, 150]], `rgba(255,253,240,${0.8 * f})`, 2.4); } });
  }
  /** 日月变暗、星星落下；cl 云上的光 */
  function sky2({ now, p }) {
    const v = cam(p, now), u = p.u, c = p.cl; sky('night', v, now, { sun: null, stars: 0, hills: ['#1c2044', '#171a3a'], y: 200 }); lens(v, 0.5, () => { const k = 1 - 0.92 * u; glow(110, 70, 90, 0.6 * k); oval(110, 70, 24, 24, mix('#2a2440', '#ffe9b0', k)); glow(300, 58, 60, 0.4 * k, '220,228,255'); oval(300, 58, 15, 15, mix('#2a2a48', '#f1f2ff', k)); }); lens(v, 1, () => { flat(226, '#20244a'); for (let n = 0; n < 14; n++) { const q = frac(now * 0.22 + RN[n]), x = 460 - n * 34 - q * 90, y = -10 + q * 230; if (u > 0.2 && c < 0.7) { limb([[x, y], [x + 16, y - 40]], `rgba(255,240,190,${0.5 * (1 - q) * (1 - c)})`, 2.4); oval(x, y, 3, 3, '#fff3c8'); } }
      if (c > 0.02) fade(c, () => { glow(200, 100, 320, 0.7); for (let n = 0; n < 6; n++) X.angel(20 + n * 72, 190 - (n > 1 && n < 4 ? 30 : 0) + Math.sin(now + n) * 3, now + n, { h: 60 }); for (let n = 0; n < 9; n++) oval(60 + n * 35, 150 + Math.abs(n - 4) * 6 + Math.sin(now * 0.7 + n) * 2, 38, 18, n % 2 ? '#fff1d6' : '#f3dcc0'); X.jesus(200, 148, now, { h: LIGHT.stand, bright: 1 }); }); crowd(-60, 460, 252, 22, now, { k: 1.5, seed: 12, spread: 16, time: c > 0.5 ? 'dusk' : 'night', face: 1, arms: 0.6 * c }); });
  }
  /** 无花果树：枝子软了，尖上两片叶子 */
  function fig({ now, p }) {
    const v = cam(p, now), u = p.u, w = Math.sin(now * 1.2) * 2; sky('day', v, now, { sun: [70, 40, 16], hills: ['#b0a08a', '#9c8f70'], y: 172 }); lens(v, 0.6, () => { flat(196, '#a5a763'); X.olive(-60, 214, 0.9, now); X.olive(470, 214, 0.9, now); }); lens(v, 1, () => { flat(232, '#a0a05a'); limb([[300, 262], [296, 200], [306, 150]], '#8a7a6c', 24); limb([[304, 160], [340, 110], [380, 70]], '#8a7a6c', 11); limb([[304, 158], [288, 96], [300, 40]], '#8a7a6c', 11); limb([[298, 170], [250, 134], [222, 122 + w * 0.4]], '#8a7a6c', 8); limb([[262, 142], [240, 100], [244, 66]], '#8a7a6c', 5); limb([[340, 110], [336, 66]], '#8a7a6c', 5); for (const [x, y] of [[380, 70], [300, 40], [244, 66], [336, 66]]) oval(x, y, 4, 5, '#a8b46a');
      const leaf = (x, y, r, k) => put(x, y, k, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-13, -6, -11, -18); g.quadraticCurveTo(-5, -15, -4, -26); g.quadraticCurveTo(3, -22, 6, -27); g.quadraticCurveTo(6, -17, 13, -17); g.quadraticCurveTo(13, -5, 0, 0); g.fillStyle = '#86b04a'; g.fill(); limb([[0, 0], [1, -19]], '#5f8636', 1.4); }, r); limb([[250, 134], [222, 122 + w * 0.4], [206, 116 + w]], '#93a060', 5); if (u > 0.02) { leaf(206, 116 + w, -0.9, 0.2 + 0.6 * u); leaf(208, 116 + w, 0.35, 0.2 + 0.7 * u); } person('andrew', 176, 262, { face: 1, breath: br(now), nod: -0.2, h1: [46, -139 + w * 0.6], h2: [18, -50], ...RIM(0.4) }); X.jesus(90, 262, now, { h: LIGHT.stand }); });
  }
  /** 挪亚的日子：喜宴还没有散，水漫过门槛 */
  function feast({ now, p }) {
    const v = cam(p, now), w = ramp(p.w, 0.45, 1), y = 262 - 26 * w; X.house(v, now, { time: 'dusk', lit: 0.9 }); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const x = 40 + n * 40; limb([[x, 92], [x + 20, 104], [x + 40, 92]], '#d9a33f', 2.4); poly([[x + 12, 102], [x + 28, 102], [x + 20, 118 + Math.sin(now * 2 + n) * 2]], n % 2 ? '#c8553f' : '#5f8fa0'); } person('groom', 176, 252, { face: 1, breath: br(now), h1: [22, -60] }); person('bride', 216, 252, { face: -1, breath: br(now, 1), h1: [20, -58] }); for (const [q, x, f] of [['elder', 104, 1], ['woman2', 284, -1], ['man2', 322, -1]]) person(q, x, 256, { face: f, breath: br(now, x), h1: [22, -80 + Math.sin(now * 5 + x) * 4] }); for (const x of [126, 262]) X.cup(x, 178 + Math.sin(now * 5 + x) * 4, 0.6); if (w > 0.01) { g.beginPath(); g.moveTo(-1500, 900); g.lineTo(-1500, y); for (let n = 0; n < 40; n++) g.lineTo(-200 + n * 20, y + Math.sin(n * 0.9 + now * 2.4) * 2.4); g.lineTo(1900, y); g.lineTo(1900, 900); g.closePath(); g.fillStyle = `rgba(70,120,150,${0.86 * cl(w * 4)})`; g.fill(); for (let n = 0; n < 8; n++) limb([[40 + n * 44, y + 8 + (n % 3) * 6], [60 + n * 44, y + 8 + (n % 3) * 6]], 'rgba(220,240,246,.5)', 1.8); } });
  }
  /** 一盘磨，两个女人；一个不见了，磨还在转 */
  function mill({ now, p }) {
    const v = cam(p, now), a = p.u < 0.5, r = now * 1.6, hx = Math.cos(r) * 13, hy = Math.sin(r) * 4; X.house(v, now, { time: 'dawn', lit: 0.4 }); lens(v, 1, () => { if (a) person('woman2', 252, 252, { ...low, face: -1, breath: br(now, 1), lean: 0.1, h1: [52 - hx, -46 + hy] }); else { oval(268, 256, 24, 5, '#b99a6c'); for (let n = 0; n < 6; n++) { const q = frac(now * 0.3 + n / 6); oval(256 + n * 5, 246 - q * 60, 1.8, 1.8, `rgba(255,240,190,${0.8 * (1 - q)})`); } } oval(200, 248, 44, 13, '#8f8580'); box(156, 238, 88, 11, '#8f8580'); oval(200, 237, 44, 13, '#a8a098'); oval(200, 226, 36, 10, '#7f7672'); box(164, 218, 72, 9, '#7f7672'); oval(200, 217, 36, 10, '#b8b0a6'); oval(200, 217, 6, 2.4, '#4a4040'); limb([[200 + hx, 216 + hy], [200 + hx, 200 + hy]], '#7a4a2a', 4.4); for (let n = 0; n < 9; n++) oval(158 + n * 10, 247 + (n % 2) * 3, 5, 2, '#f1e3c0'); person('woman', 148, 252, { ...low, face: 1, breath: br(now), lean: 0.1, nod: a ? 0.2 : -0.06, h1: [52 + hx, -50 + hy] }); });
  }
  function thief({ now, p }) {
    const v = cam(p, now), d = p.day > 0.5; X.house(v, now, { time: d ? 'dawn' : 'night', lit: d ? 0 : 0.2, door: 0 }); lens(v, 1, () => { const o = d ? 1 : 0.55, y = 206; poly([[262 - 24 * o, y + 36], [262 - 30 * o, y - 4], [262 - 14 * o, y - 32 * o], [262 + 12 * o, y - 36 * o], [262 + 30 * o, y - 6], [262 + 26 * o, y + 36]], d ? '#f6d3a4' : '#20264c'); if (d) { poly([[236, 242], [288, 242], [220, 300], [130, 300]], 'rgba(255,226,170,.35)'); glow(262, 200, 70, 0.4); } else { person('man', 266, 244, { k: 0.5, face: -1, sit: 1, seat: 8, h1: [30, -40 + Math.sin(now * 6) * 8] }); } for (let n = 0; n < 9; n++) box(226 + n * 9, 244 + (n % 3) * 6, 9, 7, n % 2 ? '#9c7f60' : '#b0936f', 2); if (!d) { box(70, 244, 100, 12, '#8a5a34', 3); X.lying('elder', 120, 244, {}); poly([[104, 232], [168, 236], [172, 250], [98, 250]], '#6a5a86'); } else { person('elder', 150, 262, { face: 1, breath: br(now), nod: 0.1, h1: [10, -84], h2: [6, -80] }); } });
  }
  /** 粮仓：一勺一勺地分 */
  function store({ now, p }) {
    const v = cam(p, now), t = Math.sin(now * 2.2), o = p.open; X.house(v, now, { time: 'dusk', lit: 0.8, door: 0, hole: 0 }); lens(v, 1, () => { if (o > 0.02) { box(318, 120, 56, 122, '#4a3329'); box(322, 124, 48 , 118, '#ffd08a'); glow(346, 190, 130, 0.7 * o); person('master', 346, 246, { face: -1, a: 1, breath: br(now, 6), h1: o > 0.6 ? [24, -66] : undefined, rim: 0.5, rimC: '255,220,150' }); box(370, 120, 8, 124, '#6b4630'); } for (let n = 0; n < 3; n++) { S.jar(238 + n * 28, 236, 1.1); } put(250, 262, 1, () => { poly([[-24, 0], [-28, -30], [-14, -40], [14, -40], [28, -30], [24, 0]], '#c9a870'); oval(0, -38, 20, 6, '#e8c878'); }); person('steward', 212, 260, { face: -1, breath: br(now), nod: o > 0.5 ? -0.04 : 0.1, h1: [32, -56 + t * 5] }); const x = 180, y = 204 + t * 5; limb([[x + 4, y], [x - 12, y + 4]], '#8a5a34', 3); oval(x - 17, y + 3, 8, 4.4, '#8a5a34'); oval(x - 17, y + 1, 6.4, 3, '#e8c878'); if (t > 0.2) for (let n = 0; n < 6; n++) oval(x - 20 + RN[n] * 6, y + 8 + frac(now * 2 + n / 6) * 18, 1.4, 1.8, '#e8c878'); ['woman', 'boy', 'elder', 'widowp'].forEach((w, i) => { const xx = 142 - i * 34, k = w === 'boy' ? 0.74 : 1; person(w, xx, 260 + (i % 2) * 3, { k, face: 1, breath: br(now, i), h1: [21, -40], h2: [14, -38] }); oval(xx + 22 * k, 260 - 42 * k, 9, 3.6, '#b8743f'); if (i) oval(xx + 22 * k, 260 - 43 * k, 7, 2, i < 1 ? '#e8c878' : '#8a5230'); }); });
  }
  function drunk({ now, p }) {
    const v = cam(p, now), b = p.back, t = Math.sin(now * 3); X.house(v, now, { time: 'night', lit: 0.9, door: 0, hole: 0 }); lens(v, 1, () => { if (b > 0.02) { box(318, 120, 56, 122, '#4a3329'); box(322, 124, 48, 118, '#26305e'); person('master', lerp(372, 338, b), 248, { face: -1, breath: br(now, 6), h1: b > 0.7 ? [32, -80] : undefined }); } person('boy', 76, 262, { ...low, face: -1, nod: 0.44, h1: [10, -58], h2: [14, -50] }); box(136, 226, 124, 8, '#a5764a', 1); for (const x of [146, 244]) box(x, 233, 7, 28, '#5a3a2a'); person('lazy', 128, 260, { face: 1, breath: br(now), lean: b > 0.5 ? -0.12 : 0.08 * t, h1: b > 0.5 ? [20, -52] : [24, -82 + t * 4], nod: b > 0.5 ? 0 : -0.14 }); if (b < 0.5) X.cup(152, 178 + t * 4, 0.9); else { put(180, 224, 0.9, () => X.cup(0, 0, 1), 1.5); oval(204, 226, 18, 2.4, '#7a2438'); } person('man2', 232, 262, { sit: 1, seat: 20, face: -1, nod: 0.4, breath: br(now, 2), h1: [28, -36] }); loaf(200, 226, 0.8, 1); S.jar(286, 258, 0.9); });
  }
  return named(START, { wall, valley, mount, rider, quake, led, brazier, roof, field, flee, knock, bolt, sky2, fig, feast, mill, thief, store, drunk });
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
