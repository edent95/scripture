// 《马太福音》第 22 章，「讲成故事」的写法：跟着一个法利赛人的学生走，他是被派来记话的。没有人来的婚宴、大路口的客人、从他自己钱袋里掏出来的银币、七个兄弟、两个木钉、没敢问出口的那个问题。耶稣只画光。p 里的 cx、cy、z 是镜头。
import { cl, lerp, ramp, makeFilm } from './kit.js';
import { FOLK, bibleStage } from './bible-stage.js';
import { RN } from './people.js';
import { mix } from './exodus-stage.js';
import { GOSPEL_FOLK, LIGHT, HILL, gospelStage } from './gospel-stage.js';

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
/** 院子里坐满、站满的人：back 远处，front 镜头前面 */
const throng = (X, now, n = 14, time = 'day', arms = 0) => { X.A.crowd(-190, 118, 236, n, now, { k: 1.25, seed: 23, spread: 8, time, face: 1, arms }); X.A.crowd(420, 720, 236, n, now, { k: 1.25, seed: 71, spread: 8, time, face: -1, arms }); };
/** 从上往下摊开的一座城墙和门；门在 (x, y) */
const cityWall = (S, x, y, c = '#cbb088') => { const { box, g } = S; box(-1500, y - 150, 3400, 150, c); for (let n = -22; n < 30; n++) box(n * 60 + 10, y - 166, 34, 18, c); for (let n = 0; n < 120; n++) box(-900 + (n % 40) * 58 + (Math.floor(n / 40) % 2) * 24, y - 138 + Math.floor(n / 40) * 46, 46, 32, 'rgba(110,74,60,.12)', 3); for (const u of [x - 82, x + 46]) box(u, y - 200, 36, 200, '#bfa27a'); for (const u of [x - 88, x + 40]) box(u, y - 212, 48, 14, '#d6bd94', 1); };
const arch = (g, x, y, w, h, c) => { g.beginPath(); g.moveTo(x - w, y); g.lineTo(x - w, y - h * 0.6); g.quadraticCurveTo(x, y - h * 1.35, x + w, y - h * 0.6); g.lineTo(x + w, y); g.closePath(); g.fillStyle = c; g.fill(); };
const { START, BEATS: ROWS } = visits({
  back: { ...C0, wr: 1, sun: 0, nod: 0 }, hall: { ...C0, lit: 0, full: 0, kx: 330, set: 0, man: 0, stare: 0 }, call: { ...C0, x: 40, door: 1 }, away: { ...C0, u: 0 }, seize: { ...C0, u: 0 }, burn: { ...C0, u: 0 }, cross: { ...C0, u: 0 }, sill: { ...C0, robe: 0, x: 90 }, outer: { ...C0, shut: 0 },
  plot: { ...C0, door: 1, up: 0 }, ask: { ...C0, g: 1, px: 150, gx: 0, arm: 0, coin: 0, bow: 0, late: 0, turn: 0 }, trap: { ...C0, side: 0 }, coin: { ...C0, tilt: 0 }, seven: { ...C0, n: 0 }, heaven: { ...C0, u: 0 }, fathers: { ...C0, u: 0 }, school: C0, pegs: { ...C0, off: 0 }, david: { ...C0, u: 0 },
}, [
  ['圣殿院子的最后面', 'back', 7, { cx: 180, cy: 156, z: 1.15 }],
  ['天国好比一个王', 'back', 6, { cx: 116, cy: 176, z: 2.2 }],
  ['宫里忙了好几天', 'hall', 8, { set: 1, lit: 0.5, cx: 200, cy: 156, z: 1.05 }],
  ['他们却不肯来', 'call', 6, { x: 150, door: 0, cx: 200, cy: 160, z: 1.4 }],
  ['王又派了一批仆人去说', 'hall', 7, { kx: 268, cx: 236, cy: 166, z: 1.6 }],
  ['一个客人看了看天', 'away', 8, { u: 1, cx: 200, cy: 160, z: 1.2 }],
  ['剩下的几个抓住来请客的仆人', 'seize', 7, { u: 1, cx: 190, cy: 180, z: 1.4 }],
  ['学生写不下去了', 'back', 6, { wr: 0, nod: 0.1, cx: 112, cy: 170, z: 2.7 }],
  ['王发怒了。他派兵', 'burn', 7, { u: 1, cx: 200, cy: 146, z: 1.05 }],
  ['菜还热着', 'hall', 7, { lit: 0.7, set: 1, kx: 296, cx: 206, cy: 170, z: 1.3 }],
  ['所以你们到大路口去', 'cross', 6, { u: 0.4, cx: 200, cy: 150, z: 1 }],
  ['挑水的，赶羊的', 'cross', 8, { u: 1, cx: 190, cy: 170, z: 1.35 }],
  ['一个赶羊的走到门口', 'sill', 8, { x: 168, robe: 1, cx: 200, cy: 176, z: 1.8 }],
  ['灯全点着了', 'hall', 7, { lit: 1, full: 1, cx: 200, cy: 156, z: 1.05 }],
  ['他一桌一桌地走', 'hall', 7, { kx: 196, man: 1, cx: 180, cy: 170, z: 1.7 }],
  ['那个人没有话说', 'hall', 6, { stare: 1, cx: 150, cy: 160, z: 2.5 }],
  ['扔到外面的黑暗里', 'outer', 8, { shut: 1, cx: 200, cy: 160, z: 1.25 }],
  ['学生把这一句记了下来', 'back', 6, { wr: 1, nod: 0.2, cx: 116, cy: 176, z: 2.8 }],
  ['学生跑回去，把写的给老师们看', 'plot', 8, { door: 0, up: 1, cx: 200, cy: 170, z: 1.4 }],
  ['还叫上了希律党的人', 'ask', 7, { px: 176, gx: 1, cx: 170, cy: 160, z: 1.35 }],
  ['这几句他在路上练了好几遍', 'ask', 6, { arm: 1, cx: 200, cy: 168, z: 2 }],
  ['交人头税，可以不可以', 'ask', 6, { cx: 150, cy: 166, z: 1.7 }],
  ['说可以，满院子的人都会恨他', 'trap', 8, { side: 1, cx: 200, cy: 156, z: 1.1 }],
  ['把交税用的钱拿给我看', 'ask', 5, { arm: 0, cx: 236, cy: 160, z: 1.6 }],
  ['在自己的钱袋里摸了摸', 'ask', 6, { coin: 1, bow: 1, cx: 186, cy: 176, z: 2.8 }],
  ['银币上压着一个男人的侧脸', 'coin', 8, { tilt: 1, cx: 200, cy: 150, z: 1.15 }],
  ['凯撒的。」他说', 'ask', 5, { bow: 0, cx: 196, cy: 166, z: 2.2 }],
  ['凯撒的东西还给凯撒', 'ask', 7, { cx: 240, cy: 160, z: 1.5 }],
  ['不知道该收回去', 'ask', 6, { bow: 1, cx: 200, cy: 156, z: 1 }],
  ['上帝的像在哪里', 'coin', 7, { tilt: 0.3, cx: 200, cy: 130, z: 1.7 }],
  ['他走到门口，又回来了', 'ask', 9, { px: 40, turn: 1, cx: 130, cy: 160, z: 1.35 }, { coin: 1, bow: 1 }],
  ['又来了一批人，是撒都该人', 'ask', 6, { cx: 170, cy: 160, z: 1.45 }, { g: 2, px: 60, turn: 0, bow: 0, gx: 1 }],
  ['有兄弟七个', 'seven', 7, { n: 1, cx: 200, cy: 156, z: 1.15 }],
  ['门口的喜灯挂了一次', 'seven', 8, { n: 6, cx: 150, cy: 156, z: 1.1 }],
  ['最后，那女人也死了', 'seven', 7, { n: 8, cx: 206, cy: 156, z: 1.02 }],
  ['自己先笑了', 'ask', 6, { arm: 1, cx: 150, cy: 168, z: 2 }],
  ['学生没有笑', 'ask', 5, { arm: 0, cx: 70, cy: 172, z: 2.7 }],
  ['人不娶也不嫁', 'heaven', 7, { u: 1, cx: 200, cy: 140, z: 1.05 }],
  ['我是亚伯拉罕的上帝', 'fathers', 8, { u: 1, cx: 200, cy: 150, z: 1.2 }],
  ['从六岁背到现在', 'school', 7, { cx: 200, cy: 176, z: 1.9 }],
  ['问的人不笑了', 'ask', 5, { bow: 1, cx: 180, cy: 160, z: 1.2 }],
  ['这一回，来的是一个律法专家', 'ask', 7, { cx: 180, cy: 162, z: 1.6 }, { g: 3, bow: 0, px: 60 }],
  ['为了这个，老师们争了一辈子', 'plot', 7, { up: 0, cx: 236, cy: 176, z: 1.8 }, { up: 0, door: 0 }],
  ['你要用全部的心', 'ask', 6, { cx: 250, cy: 156, z: 1.7 }],
  ['第二条也和它相仿', 'ask', 6, { cx: 190, cy: 156, z: 1.1 }],
  ['学生想起家里墙上的那根横木', 'pegs', 9, { off: 1, cx: 200, cy: 146, z: 1.25 }],
  ['摸着自己的白胡子', 'ask', 6, { bow: 1, late: 0, cx: 160, cy: 170, z: 2.4 }],
  ['轮到耶稣问他们了', 'ask', 6, { bow: 0, cx: 236, cy: 156, z: 1.4 }, { g: 4 }],
  ['耶稣念了大卫的一首诗', 'david', 8, { u: 1, cx: 200, cy: 150, z: 1.2 }],
  ['法利赛人答不上来', 'ask', 6, { turn: 1, cx: 150, cy: 168, z: 1.8 }],
  ['太阳斜了，柱子的影子', 'back', 8, { nod: 0.3, cx: 170, cy: 160, z: 1.3 }, { sun: 1, wr: 0 }],
  ['这一个，不是老师教他的', 'back', 6, { wr: 0.5, nod: -0.05, cx: 118, cy: 172, z: 2.7 }],
  ['他还没有开口', 'back', 9, { cx: 220, cy: 150, z: 1.05 }],
]);
export const BEATS = ROWS;

const CAST = {
  stu: robe(FOLK.john, '#4f8f8a', '#3a6d69', { hair: '#241a1a', sash: '#e9dcc0', edge: '#e8cf9a' }), stukid: robe(FOLK.child, '#4f8f8a', '#3a6d69'), rabbi: robe(FOLK.elder, '#5a4a6f', '#433654', { wrap: '#f1ead8', band: '#433654' }), rab2: robe(FOLK.pharisee, '#3f4f6f', '#2e3b55'), rab3: robe(FOLK.pharisee, '#6a5240', '#503d2f', { band: '#503d2f', beard: '#cfc6b4', hair: '#cfc6b4' }),
  sad1: robe(FOLK.nicodemus, '#8f3f5a', '#6d2e44', { wrap: '#f4e2c0', band: '#d9a33f' }), sad2: robe(FOLK.rich ?? FOLK.john, '#b07a2f', '#8a5d22', { sash: '#8f3f5a', turban: '#f1ead8', beard: '#5a4636' }), king: robe(FOLK.ahasuerus, '#6d3f8f', '#522d6e'), bride: robe(FOLK.woman, '#f1e6d2', '#d1c3a8', { wrap: '#f6d9df', band: '#d9a33f', sash: '#d9a33f' }),
  guest1: robe(FOLK.man, '#b8763f', '#925a2c', { gown: 0 }), guest2: robe(FOLK.captain, '#5f7f9a', '#47627a', { turban: '#e0c07a' }), brute1: robe(FOLK.brother2, '#7a4a3f', '#5c372f', { gown: 0 }), brute2: robe(FOLK.man, '#5f5a4a', '#474337', { gown: 0 }), hs1: robe(FOLK.servant, '#e6c98a', '#c0a266', { top: '#a83f4f' }), hs2: robe(FOLK.servant, '#e6c98a', '#c0a266', { top: '#a83f4f', hair: '#4a3024' }),
  herder: robe(FOLK.man, '#a88a5a', '#846a42', { gown: 0, wrap: '#d9cba6', band: '#6b4a30' }), herderfine: robe(FOLK.man, '#f3ead6', '#d2c6aa', { wrap: '#d9cba6', band: '#6b4a30', sash: '#d9a33f' }), poor: robe(FOLK.elder, '#8a7a68', '#6b5e50'), plain: robe(FOLK.brother, '#6f6a5a', '#545043', { gown: 0 }),
  f1: robe(FOLK.woman2 ?? FOLK.woman, '#f3ead6', '#d2c6aa'), f2: robe(FOLK.man2, '#f3ead6', '#d2c6aa', { sash: '#d9a33f' }), f3: robe(FOLK.brother2, '#f3ead6', '#d2c6aa', { sash: '#a83f4f' }), f4: robe(FOLK.elder, '#f3ead6', '#d2c6aa', { sash: '#d9a33f' }), f5: robe(FOLK.brother, '#f3ead6', '#d2c6aa', { sash: '#5f8fa0', beard: undefined }),
};
const BRO = ['#a86a4a', '#5f7fa0', '#8a9a55', '#9a5a6a', '#c08a3f', '#5a8a80', '#7a6a9a']; BRO.forEach((c, i) => { CAST[`b${i}`] = robe(i % 2 ? FOLK.brother2 : FOLK.brother, c, mix(c, '#2a1c2a', 0.28), { beard: i > 3 ? undefined : i % 2 ? '#241a1a' : '#2f211c', gown: i % 2 }); });

const sets = (K) => {
  const { g } = K, S = bibleStage(K, { ...GOSPEL_FOLK, ...CAST }), X = gospelStage(S, K), { person, poly, limb, box, oval, glow, fade, put, lens, cam, sky, flat, blaze, jar } = S, { crowd, little, pillar, scroll, loaf } = X.A, R = LIGHT.rim;
  /** 学生手里的写字板；字只是几道刻痕，mark 旁边的记号 */
  const slate = (x, y, k = 1, mark = 0, r = -0.15) => put(x, y, k, () => { box(-15, -11, 30, 22, '#7a5236', 2); box(-12, -8, 24, 16, '#3a2c34', 1); for (let n = 0; n < 4; n++) limb([[-9, -5 + n * 3.4], [7 - (n % 2) * 4, -5 + n * 3.4]], '#d9c9a0', 0.9); if (mark) limb([[-10, 5], [-7, 7.4], [-3, 3]], '#f0b451', 1.5); }, r);
  const coinAt = (x, y, k = 1) => { glow(x, y, 18 * k, 0.6, '255,250,230'); oval(x, y, 4.6 * k, 4.6 * k, '#9aa0a6'); oval(x, y, 3.6 * k, 3.6 * k, '#e2e6e8'); };
  const flame = (x, y, now, on) => { if (on < 0.02) return; glow(x, y - 6, 46, 0.5 * on); g.beginPath(); g.moveTo(x, y - 13 * on - Math.sin(now * 8 + x)); g.quadraticCurveTo(x + 5, y - 3, x, y); g.quadraticCurveTo(x - 5, y - 3, x, y - 13 * on - Math.sin(now * 8 + x)); g.fillStyle = '#ffd98a'; g.fill(); };
  const board = (x, w, set, front = 1) => { poly([[x, 206], [x + w, 206], [x + w + 6, 250], [x - 6, 250]], '#f0e3c8'); limb([[x - 5, 246], [x + w + 5, 246]], '#a83f4f', 4); box(x - 4, 200, w + 8, 8, '#fbf3e0', 2); for (let n = 0; n < Math.floor(w / 30); n++) { const u = ramp(set, n * 0.12, n * 0.12 + 0.3); if (u > 0.02) { const a = x + 16 + n * 30; if (n % 3 === 0) { oval(a, 199, 13 * u, 3.4 * u, '#c9964f'); for (const [m, h, c] of [[-6, -4, '#7a3f6a'], [0, -5, '#d9803f'], [6, -4, '#8a9a45'], [0, -11, '#c2413c']]) oval(a + m * u, 199 + h * u, 5 * u, 5 * u, c); } else if (n % 3 === 1) loaf(a, 201, 0.8 * u); else X.cup(a, 201, 0.9 * u); } } };
  const steam = (x, y, now) => { for (let n = 0; n < 3; n++) { const u = frac(now * 0.35 + n / 3); limb([[x + n * 6 - 6, y - u * 26], [x + n * 6 - 6 + Math.sin(now * 2 + n) * 4, y - 9 - u * 26]], `rgba(255,248,230,${0.5 * Math.sin(Math.PI * u)})`, 2.4); } };
  return named(START, {
    /** 人群最后面，柱子旁边 */
    back({ now, p }) {
      const v = cam(p, now), time = p.sun > 0.5 ? 'dusk' : 'day', wr = p.wr > 0.7 ? Math.sin(now * 9) * 2.4 : 0; X.court(v, now, { time, crowd: 18 }); lens(v, 0.86, () => { X.jesus(318, 240, now, { h: 84, lean: -0.12 }); ['peter', 'john', 'levi'].forEach((w, i) => person(w, 368 + i * 28, 240, { k: 0.8, face: -1, rim: 0.4, rimC: R })); });
      lens(v, 1, () => { if (p.sun > 0.5) for (const x of [-60, 60, 250, 420]) poly([[x - 12, 250], [x + 12, 250], [x + 150, 310], [x + 104, 310]], 'rgba(60,36,70,.28)'); crowd(150, 330, 250, 11, now, { k: 1.5, seed: 33, spread: 12, time, face: 1 }); person('woman2', 176, 262, { nod: 0.02 }); person('farmer', 212, 266, {}); pillar(40, 262, 230, 34, '#e9dfcb', time);
        person('stu', 104, 264, { nod: p.nod + 0.05 * p.wr, h1: p.sun > 0.5 ? (p.wr > 0.3 ? [28, -78] : [22, -62]) : [27 + wr, -62 + wr * 0.4], h2: p.sun > 0.5 ? undefined : [18, -54], rim: 0.35, rimC: R }); if (p.sun > 0.5) coinAt(104 + (p.wr > 0.3 ? 29 : 23), 264 - (p.wr > 0.3 ? 81 : 65)); else { slate(128, 200, 1, p.nod > 0.15); limb([[131 + wr, 200 + wr * 0.4], [138 + wr, 184 + wr * 0.4]], '#efe2c0', 2); } });
    },
    /** 王宫里的婚宴：set 摆桌子，lit 灯，full 坐满，man 没穿礼服的人 */
    hall({ now, p, B }) {
      const v = cam(p, now), L = p.lit, st = going(p, B, 'kx', now, 4.6); S.wash([mix('#33203f', '#7a4668', L), mix('#4a2f4a', '#c98a5a', L)]); lens(v, 0.8, () => { flat(214, mix('#4a3040', '#8a4f4a', L)); for (let n = -6; n < 14; n++) pillar(n * 74 + 14, 216, 210, 20, mix('#8a7088', '#ecd9b2', L)); for (let n = -6; n < 13; n++) { const x = n * 74 + 24; g.beginPath(); g.moveTo(x, 14); g.quadraticCurveTo(x + 27, 58, x + 54, 14); g.lineTo(x + 54, 4); g.lineTo(x, 4); g.closePath(); g.fillStyle = n % 2 ? '#a83f4f' : '#c98a3a'; g.fill(); } });
      lens(v, 1, () => { flat(238, mix('#5a3a48', '#a5604e', L)); for (let n = -8; n < 16; n++) { const x = n * 52; limb([[x, -120], [x, 66]], '#d9a33f', 1.4); poly([[x - 9, 66], [x + 9, 66], [x + 5, 74], [x - 5, 74]], '#d9a33f'); flame(x, 66, now + n, ramp(L * 1.2, RN[n + 20] * 0.8, RN[n + 20] * 0.8 + 0.2)); }
        const F = ['f1', 'f2', 'herderfine', 'f3', 'f4', 'f5']; if (p.full > 0.02) fade(cl(p.full * 1.6), () => { for (let n = 0; n < 9; n++) { const x = -92 + n * 46; if (p.man > 0.02 && n === 5) continue; person(F[n % 6], x, 226, { face: n % 2 ? 1 : -1, sit: 1, seat: 24, h1: n % 3 === 0 ? [20, -62 - 5 * Math.sin(now * 2 + n)] : undefined, nod: 0.05 * Math.sin(now * 2 + n * 2) }); } }); 
        if (p.man > 0.02) person('plain', 138, 228, { sit: p.stare > 0.4 ? 0 : 1, seat: 24, nod: p.stare > 0.4 ? 0.2 : 0.05 }); board(-120, 200, p.set); board(92, 200, p.set); if (p.set > 0.8 && p.full < 0.5) for (const x of [-60, 110, 200]) steam(x, 186, now);
        if (p.set < 0.99 && p.full < 0.1) { person('hs1', 24, 262, { h1: [34, -62 + 3 * Math.sin(now * 3)], step: p.set > 0.02 ? now * 5 : null }); person('hs2', 300, 264, { face: -1, h1: [20, -96] }); } person('king', p.kx, 262, { face: -1, step: st, h1: p.full > 0.4 ? undefined : [30, -72], nod: p.man > 0.4 ? 0.02 : 0 }); if (p.full < 0.5 && p.set > 0.9) { person('hs1', 186, 264, { nod: 0.24 }); person('hs2', 152, 266, { nod: 0.24 }); } });
    },
    /** 客人的家门口：仆人来请，门关上 */
    call({ now, p, B }) { const v = cam(p, now); X.road(v, now, { sunX: 90 }); lens(v, 1, () => { box(236, 96, 200, 152, '#d8bd92'); box(228, 88, 216, 12, '#b99b70', 1); box(378, 100, 58, 148, '#bc9f76'); box(258, 142, 56, 106, '#4a352c', 3); if (p.door > 0.1) person('guest2', 286, 248, { face: -1, h1: [18, -74], a: cl(p.door * 1.6) }); box(258, 142, lerp(56, 6, p.door), 106, '#8a5e40', 3); limb([[262, 164], [258 + lerp(52, 5, p.door), 164]], '#6b4630', 3); box(334, 146, 24, 26, '#4a352c', 2); const st = going(p, B, 'x', now); person('hs1', p.x, 256, { step: st, h1: [32, -70] }); person('hs2', p.x - 44, 260, { step: st, h1: [16, -58] }); scroll(p.x + 36, 184, 0.6, 0.7); }); },
    /** 一个下田，一个去做买卖 */
    away({ now, p }) { const v = cam(p, now), u = p.u; X.road(v, now, { wheat: 1, sunX: 300 }); lens(v, 1, () => { S.house(200, 236, 1.7); person('hs1', 190, 258, { face: 1, h1: [32, -76] }); person('hs2', 152, 260, { face: -1, h1: [30, -72] }); const a = lerp(128, 26, u); person('guest1', a, 262, { face: -1, step: now * 5, h1: [12, -74] }); put(a + 2, 184, 1, () => { limb([[-30, 0], [40, 0]], '#8a5a34', 3.4); poly([[-38, -2], [-26, -2], [-28, 13], [-36, 13]], '#8d959c'); }, -0.36); const b = lerp(258, 372, u); S.donkey(b, 264, 1.3, now, { load: 1, go: 1 }); jar(b - 20, 216, 0.6); person('guest2', b - 62, 268, { step: now * 5, h1: [26, -56] }); }); },
    /** 抓住来请客的人；灯笼掉在地上，灭了 */
    seize({ now, p }) { const v = cam(p, now), u = p.u; sky('dusk', v, now, { sun: [330, 146, 18], hills: ['#6a4a5a', '#553c4c'], y: 190 }); lens(v, 1, () => { flat(232, '#8a6a58'); box(210, 84, 300, 156, '#7a5a5c'); box(202, 76, 316, 12, '#5f454a', 1); box(270, 134, 66, 106, '#2a1c28', 3); const t = Math.sin(now * 9) * 1.4 * u; person('hs1', lerp(130, 176, u), 256, { lean: -0.18 * u + t * 0.01, nod: -0.1, h1: [26 + t, -70] }); person('brute1', lerp(300, 214, u), 256, { face: -1, step: u > 0.02 && u < 0.97 ? now * 6 : null, lean: 0.16 * u, h1: [34 + t, -72], h2: [30 + t, -60] }); person('hs2', lerp(86, 104, u), 260, { face: u > 0.5 ? -1 : 1, lean: -0.1 * u, h1: [22, -84] }); person('brute2', lerp(-60, 62, u), 260, { step: u > 0.02 && u < 0.97 ? now * 6 : null, h1: [34, -78], h2: [30, -60], lean: 0.12 * u }); person('brute1', lerp(340, 262, u), 262, { face: -1, h1: [12, -106], step: u > 0.02 && u < 0.97 ? now * 6 : null }); limb([[lerp(340, 262, u) - 12, 156], [lerp(340, 262, u) - 34, 118]], '#4a3428', 5); const f = ramp(u, 0.3, 0.8); scroll(lerp(160, 146, f), lerp(188, 270, f), 0.7, 0.8, 1.4 * f); }); },
    burn({ now, p }) { const v = cam(p, now), u = p.u; sky('night', v, now, { sun: null, hills: ['#2a2444', '#221d3a'], y: 190 }); lens(v, 0.6, () => { glow(300, 150, 240 * u + 1, 0.8 * u, '255,130,60'); for (let n = 0; n < 8; n++) { const x = 200 + n * 26; box(x, 178 - 18 - RN[n] * 22, 24, 50, mix('#4a3a50', '#5a2c30', u)); if (u > 0.1) blaze(x + 12, 162 - RN[n] * 20, 22, (20 + RN[n + 9] * 26) * u, now + n, u); } for (let n = 0; n < 6; n++) { const q = frac(now * 0.1 + n / 6); oval(260 + n * 20 + q * 40, 120 - q * 130, 26 + q * 34, 16 + q * 18, `rgba(60,46,66,${0.6 * u * (1 - q)})`); } }); lens(v, 1, () => { flat(222, '#2f2840'); for (let n = 0; n < 9; n++) { const x = lerp(-240, -60, u) + n * 30; person('gsoldier', x, 256 + (n % 2) * 6, { step: u < 0.97 ? now * 5 + n : null }); if (n % 3 === 0) X.A.torch(x + 16, 200, 0.8, now + n); limb([[x + 12, 250], [x + 12, 146]], '#5a4236', 2.4); } }); },
    /** 大路口：见一个请一个 */
    cross({ now, p }) {
      const v = cam(p, now), u = p.u, t = Math.sin(now * 2.2), w = u > 0.45 && u < 0.98 ? now * 5 : null; sky('dusk', v, now, { sun: [200, 146, 20], hills: ['#8a6a7a', '#75586a'], y: 184 }); lens(v, 1, () => { flat(208, '#a89860'); poly([[-900, 232], [1300, 232], [1300, 290], [-900, 290]], '#dcc294'); poly([[176, 208], [224, 208], [330, 420], [70, 420]], '#dcc294'); box(388, 150, 7, 90, '#7a5236', 1); poly([[360, 160], [420, 156], [430, 166], [420, 176], [360, 172]], '#a8794f');
        person('hs1', 232, 252, { face: -1, h1: [34, -78 + 4 * t] }); person('hs2', 270, 258, { h1: [34, -76 - 4 * t] }); const x0 = lerp(0, 34, ramp(u, 0.4, 1)); person('widowp', 186 + x0 * 0.2, 256, { h1: [2, -100], step: w }); jar(188 + x0 * 0.2, 162, 0.9); person('herder', 136 + x0, 260, { step: w, h1: [24, -60] }); S.sheep(100 + x0, 264, 1, now, '#f2ead9', 1, 0); S.sheep(70 + x0, 268, 0.9, now + 2, '#e2d3ba', 1, 0); person('poor', 40 + x0, 262, { step: w, lean: 0.2, h1: [28, -46] }); limb([[68 + x0, 262], [66 + x0, 206]], '#8a5a34', 3.4); const f = u < 0.5 ? Math.sin(now * 8) * 5 : 0; person('brute1', 316, 262, { h1: u < 0.5 ? [36, -82 + f] : [18, -40], nod: u > 0.6 ? 0.2 : 0 }); person('brute2', 362, 264, { face: -1, h1: u < 0.5 ? [34, -80 - f] : [18, -40], nod: u > 0.6 ? 0.2 : 0 }); });
    },
    /** 门槛上：脚上的泥，肩上的礼服 */
    sill({ now, p, B }) { const v = cam(p, now), r = p.robe, st = going(p, B, 'x', now, 5); sky('dusk', v, now, { sun: null, hills: ['#5a4060', '#4a3452'], y: 190 }); lens(v, 1, () => { flat(238, '#8a6e62'); box(206, -200, 1400, 440, '#a88470'); box(236, 70, 110, 176, '#d9a33f', 4); box(246, 80, 90, 166, '#ffe0a0', 3); glow(290, 160, 170, 0.8); for (const x of [262, 300]) { person(x < 280 ? 'f2' : 'f1', x + 24, 232, { k: 0.7, face: -1, nod: 0.05 * Math.sin(now * 2 + x) }); } poly([[246, 246], [336, 246], [300, 300], [110, 300]], 'rgba(255,220,150,.35)'); const on = r > 0.55; for (let n = 0; n < 4; n++) oval(60 + n * 26, 262 + (n % 2) * 3, 7, 2, '#5a4034'); person(on ? 'herderfine' : 'herder', p.x, 258, { step: st, nod: st || on ? 0 : 0.44 }); for (const [a, b] of [[8, -3], [-2, -3], [14, -1]]) oval(p.x + a, 258 + b, 4.4, 2.6, '#5a4034'); person('hs1', 226, 260, { face: -1, h1: [lerp(24, 34, r), -84], h2: [22, -76], nod: 0.06 }); if (!on) put(lerp(206, 184, r * 1.6), 182, 1, () => { poly([[-14, 0], [14, 0], [18, 54], [-18, 54]], '#f3ead6'); poly([[4, 0], [14, 0], [18, 54], [6, 54]], '#d2c6aa'); limb([[-17, 52], [17, 52]], '#d9a33f', 3); }); }); },
    outer({ now, p }) { const v = cam(p, now), q = p.shut, w = lerp(80, 0, q); S.wash(['#070713', '#12101f']); lens(v, 1, () => { flat(244, '#0c0b17'); box(180, 30, 1400, 216, '#191526'); box(214, 74, 92, 172, '#2a2030', 3); if (w > 1) { glow(260, 170, 170 * (1 - q) + 1, 0.8 * (1 - q)); box(220, 80, w, 166, '#ffdf9c'); poly([[220, 246], [220 + w, 246], [180 + w, 320], [90, 320]], `rgba(255,220,150,${0.4 * (1 - q)})`); } box(220 + w, 80, 80 - w, 166, '#3a2a34', 1); if (q > 0.95) limb([[220, 246], [300, 246]], 'rgba(255,214,140,.75)', 1.8); person('plain', 116, 262, { face: -1, sit: 1, seat: 14, nod: 0.44, h1: [16, -48], h2: [12, -46], rim: 0.6 * (1 - q) + 0.12 }); }); },
    /** 老师们的屋子，关上门 */
    plot({ now, p }) { const v = cam(p, now), d = p.door, t = Math.sin(now * 2); S.wash(['#4a3a4a', '#6a4f50']); lens(v, 1, () => { box(-1500, -200, 3400, 440, '#7a5f5a'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1500, 10 + RN[n + 60] * 200, 36, 11, 'rgba(40,20,40,.16)', 2); flat(238, '#5f4644'); box(30, 98, 70, 142, '#c9b89a', 2); box(30, 98, lerp(70, 10, d), 142, '#6b4630', 2); for (const y of [122, 200]) box(30, y, lerp(70, 10, d), 6, '#4f3324'); box(280, 78, 130, 6, '#5a3d2e'); for (let n = 0; n < 7; n++) { box(286 + n * 17, 62, 13, 16, '#e6d6ae', 4); limb([[286 + n * 17, 70], [299 + n * 17, 70]], '#a83f4f', 2); } person('rab2', 208, 236, { sit: 1, seat: 26, h1: [30, -56 + 4 * t], nod: 0.08 }); person('rabbi', 336, 236, { face: -1, sit: 1, seat: 26, h1: [28, -58 - 4 * t], nod: 0.08 }); person('rab3', 262, 234, { sit: 1, seat: 30, nod: 0.05 * t }); X.A.table(272, 254, 150); scroll(286, 224, 1, 1); S.oil(236, 230, 1.1, now, 1); if (p.up > 0.02) { person('stu', 154, 256, { h1: [34, -76], nod: 0.05 }); slate(190, 178, 1.05, 1); } }); },
    /** 院子里：光在右，来问的人在左。g 1 法利赛人与希律党 · 2 撒都该人 · 3 律法专家 · 4 法利赛人聚着 */
    ask({ now, p, B }) {
      const v = cam(p, now), G = Math.round(B.p.g), st = going(p, B, 'px', now, 5), t = Math.sin(now * 3) * 3, back = G === 1 && p.turn > 0.02, tk = p.arm > 0.5 ? [34, -76 + t] : undefined; X.court(v, now, { crowd: 20 }); lens(v, 1, () => { throng(X, now, 12); pillar(-70, 248, 190, 30); pillar(440, 248, 190, 30); box(236, 240, 190, 10, '#e6d6b2', 2); X.jesus(266, 244, now, { lean: -0.05 }); ['peter', 'john', 'levi'].forEach((w, i) => person(w, 326 + i * 36, 243, { face: -1, rim: 0.55 - i * 0.12, rimC: R }));
        const C = G === 1 ? ['rab2', 'herodian', 'rab3'] : G === 2 ? ['sad1', 'sad2', 'elder'] : ['rabbi', 'rab2', 'rab3'], out = back ? 230 * ramp(p.turn, 0, 0.7) : 0; C.forEach((w, i) => { const lead = G === 1 ? 0 : 44, x = 128 + lead - i * 42 - out, tw = G === 4 && p.turn > 0.3; person(w, x, 252 + (i % 2) * 4, { face: back ? -1 : tw && i === 0 ? -1 : 1, step: back && p.turn < 0.7 ? now * 5 + i : null, h1: G === 2 && i === 0 ? tk : G === 3 && i === 0 && p.bow > 0.5 ? [13, -80 + t * 0.6] : tw ? [18, -66 - 3 * Math.sin(now * 2 + i)] : undefined, nod: G === 2 && p.bow > 0.5 ? 0.3 : G === 2 && p.arm > 0.4 && i ? 0.08 * Math.sin(now * 8 + i) : G === 1 && i === 1 ? 0.03 : 0.02, rim: i === 0 ? 0.2 : 0, rimC: R }); });
        let sx = p.px, sf = 1; if (back) { const u = p.turn; sx = u < 0.5 ? lerp(176, 20, u * 2) : lerp(20, 84, u * 2 - 1); sf = u < 0.5 ? -1 : 1; } if (G > 1) sx = 20; const n = p.bow > 0.5 && G === 1; person('stu', sx, 258, { face: sf, step: back ? (p.turn < 0.98 ? now * 6 : null) : G === 1 ? st : null, nod: n ? 0.4 : 0, h1: p.coin > 0.3 && G === 1 ? [25, n ? -62 : -70] : G === 1 ? tk : [26, -60], h2: G > 1 ? [18, -54] : undefined, rim: 0.3, rimC: R }); if (p.coin > 0.3 && G === 1) coinAt(sx + sf * 27, 258 - (n ? 66 : 74)); if (G > 1) slate(sx + 24, 196, 0.95, 0);
        if (v.z < 1.25) { person('mourner', 200, 306, { sit: 1, seat: 9, legs: 'cross' }); person('child', 236, 300, { k: 0.66 }); person('farmer', 132, 304, { sit: 1, seat: 9, legs: 'cross' }); } });
    },
    /** 两头都堵：左边满院子的人，右边罗马兵 */
    trap({ now, p }) { const v = cam(p, now), s = p.side; S.wash(['#3a2f56', '#8a5f6a']); lens(v, 1, () => { flat(238, '#6a4f5c'); X.jesus(200, 248, now); crowd(-160, 126, 236, 20, now, { k: 1.6, seed: 9, spread: 16, face: 1, arms: s }); person('hothead' in GOSPEL_FOLK ? 'hothead' : 'man', 128, 258, { h1: [30, -84 - 6 * Math.sin(now * 6) * s] }); person('man2', 92, 262, { h1: [28, -92 + 6 * Math.sin(now * 5) * s] }); for (let n = 0; n < 5; n++) { const x = lerp(420, 288, s) + n * 32; person('gsoldier', x, 258 + (n % 2) * 5, { face: -1, step: s > 0.02 && s < 0.97 ? now * 5 + n : null }); limb([[x - 14, 262], [x - 14, 138]], '#5a4236', 3); poly([[x - 18, 140], [x - 10, 140], [x - 14, 124]], '#c9ced2'); } person('herodian', lerp(330, 262, s), 264, { h1: [34, -80] }); }); },
    /** 那个银币 */
    coin({ now, p }) {
      const v = cam(p, now), q = 1 - 0.1 * Math.sin(now * 0.9), gl = frac(now * 0.18); S.wash(['#2a2744', '#5a4860']); lens(v, 1, () => { glow(200, 130, 220, 0.5, '230,236,250'); poly([[60, 420], [96, 262], [150, 228], [250, 232], [300, 268], [330, 420]], '#a56b45'); limb([[132, 262], [158, 218], [172, 204]], '#a56b45', 30); limb([[270, 262], [244, 218], [232, 206]], '#96603c', 26); put(200, 130, 1, () => { g.save(); g.scale(q, 1); oval(3, 3, 87, 87, '#6f757c'); oval(0, 0, 86, 86, '#c3c9cd'); for (let n = 0; n < 44; n++) { const a = (n / 44) * 6.283; oval(Math.cos(a) * 80, Math.sin(a) * 80, 2.2, 2.2, '#8f969c'); }
          poly([[-26, 58], [-30, 34], [-22, 20], [-30, 2], [-30, -22], [-18, -42], [4, -50], [26, -42], [36, -24], [35, -12], [47, 6], [38, 11], [39, 19], [34, 23], [35, 32], [27, 40], [12, 38], [14, 50], [26, 60], [6, 66], [-14, 65]], '#eef1f2'); poly([[-26, 58], [-30, 34], [-22, 20], [-30, 2], [-30, -22], [-18, -42], [-12, -20], [-14, 10], [-6, 30], [-8, 62]], '#a7aeb4'); limb([[20, -10], [30, -11]], '#7f868c', 2.6); limb([[22, -4], [29, -4]], '#7f868c', 2.2); limb([[29, 22], [37, 21]], '#7f868c', 2); limb([[-6, 2], [-2, 10], [-7, 14]], '#7f868c', 2.4); for (let n = 0; n < 9; n++) { const a = lerp(-2.95, -0.55, n / 8); put(2 + Math.cos(a) * 36, -10 + Math.sin(a) * 36, 1, () => { oval(0, -4, 10, 4.4, '#8f969c'); oval(1, 3, 9, 3.6, '#b3babf'); }, a + 1.9); } limb([[-32, -6], [-42, 6], [-38, 16]], '#8f969c', 3); g.beginPath(); g.arc(0, 0, 84, 0, 6.3); g.clip(); poly([[-160 + gl * 340, -90], [-130 + gl * 340, -90], [-170 + gl * 340, 90], [-200 + gl * 340, 90]], 'rgba(255,255,255,.3)'); g.restore(); }, 0.06 * Math.sin(now * 0.7) - 0.1 * (1 - p.tilt)); oval(170, 208, 15, 11, '#b57c55'); oval(234, 209, 13, 10, '#a56b45'); });
    },
    /** 七个兄弟：n 走了几个；门口的喜灯挂了又挂 */
    seven({ now, p }) { const v = cam(p, now), N = p.n; S.wash(['#3a2f56', '#8a5f6a', '#c98a6a']); lens(v, 1, () => { flat(236, '#7a5a5a'); box(-40, 70, 110, 170, '#c9a884'); box(-48, 62, 126, 12, '#a88866', 1); box(-8, 130, 46, 110, '#4a352c', 3); const L = 0.5 + 0.5 * Math.cos(N * 6.283); limb([[15, 74], [15, 92]], '#5a3d2e', 2); if (N < 7.3) { box(5, 92, 20, 26, mix('#5a3a3a', '#e8604a', L), 5); if (L > 0.1) { glow(15, 105, 60, 0.7 * L, '255,150,90'); box(9, 97, 12, 16, `rgba(255,220,140,${L})`, 3); } } for (let i = 0; i < 7; i++) { const a = cl(1 - (N - i) * 1.4), x = 122 + i * 42; if (a > 0.03) person(`b${i}`, x, 256 - (i % 2) * 4, { face: -1, a, nod: 0.05 }); else { limb([[x - 9, 250], [x + 9, 250]], '#e6d2a4', 3); S.oil(x, 248, 0.6, now, 0.8); } } const ba = cl(1 - (N - 7) * 1.3); if (ba > 0.03) person('bride', 74, 258, { a: ba, nod: 0.05 + 0.05 * Math.min(6, N), h1: [20, -58] }); }); },
    heaven({ now, p }) { const v = cam(p, now), u = p.u; S.wash(['#1c2456', '#5a6aa0', '#f0cfa0']); lens(v, 0.2, () => S.stars(0.7, now)); lens(v, 1, () => { glow(200, 40, 260, 0.7, '255,246,220'); for (let n = 0; n < 12; n++) oval(-120 + n * 60, 250 + (n % 3) * 9, 70, 26, 'rgba(255,240,226,.55)'); for (let n = 0; n < 7; n++) { const x = 40 + n * 54, y = 236 - 40 * Math.sin((n / 6) * Math.PI) + 5 * Math.sin(now * 0.9 + n); X.angel(x, y, now + n, { a: ramp(u, n * 0.08, n * 0.08 + 0.4), h: 92 }); } }); },
    /** 三个祖先，都活着 */
    fathers({ now, p }) { const v = cam(p, now), u = p.u; sky('dawn', v, now, { sun: null, hills: ['#7a6078', '#66506a'], y: 196 }); lens(v, 1, () => { S.above(200, 90, 0.9, now); flat(236, '#8a7a58'); for (let n = 0; n < 40; n++) { const x = -200 + RN[n] * 800; limb([[x, 268 + (n % 3) * 6], [x + 2 * Math.sin(now + n), 256 + (n % 3) * 6]], '#a39a5f', 2); } S.tent(20, 236, 1); ['abraham', 'isaacold', 'jacobold'].forEach((w, i) => { const q = ramp(u, i * 0.25, i * 0.25 + 0.4); glow(130 + i * 70, 200, 70 * q + 1, 0.7 * q); person(w, 130 + i * 70, 256, { nod: -0.16 * q, h1: [18 + 6 * q, -50 - 30 * q], rim: q, rimC: '255,226,160', breath: Math.sin(now * 1.4 + i) }); }); S.staff(116, 258, 88, 1); }); },
    school({ now, p }) { const v = cam(p, now), t = Math.sin(now * 2.6); S.wash(['#b58f66', '#a57f58']); lens(v, 1, () => { box(-1500, -200, 3400, 440, '#c4a076'); for (let n = 0; n < 50; n++) box(-600 + RN[n] * 1500, 10 + RN[n + 60] * 200, 34, 10, 'rgba(110,70,50,.14)', 2); flat(238, '#8a6448'); box(110, 84, 54, 62, '#8a6448', 3); box(116, 90, 42, 50, '#a9d0d8'); poly([[116, 140], [158, 140], [250, 262], [170, 262]], 'rgba(255,240,190,.28)'); person('rabbi', 268, 256, { face: -1, sit: 1, seat: 18, h1: [30, -44], nod: 0.16 }); scroll(230, 218, 1, 1); person('stukid', 178, 258, { k: 0.72, sit: 1, seat: 9, legs: 'cross', lean: 0.08 * t, nod: -0.05 }); person('boy', 136, 262, { k: 0.72, sit: 1, seat: 9, legs: 'cross', lean: 0.08 * Math.sin(now * 2.6 + 1) }); }); },
    /** 横木和两个木钉：off 少了一个，什么都滑下来 */
    pegs({ now, p }) { const v = cam(p, now), o = ramp(p.off, 0.55, 1), r = 0.62 * o * o, sway = Math.sin(now * 1.3) * 0.02; S.wash(['#a57f58', '#96704c']); lens(v, 1, () => { box(-1500, -200, 3400, 446, '#bd976c'); for (let n = 0; n < 60; n++) box(-600 + RN[n] * 1500, 10 + RN[n + 60] * 200, 36, 11, 'rgba(110,70,50,.14)', 2); flat(246, '#8a6448'); put(80, 86, 1, () => { limb([[0, 0], [244, 0]], '#7a5236', 8); limb([[0, -2], [244, -2]], '#a8794f', 2); const T = [[34, () => { poly([[-20, 0], [20, 0], [26, 84], [-26, 84]], '#5f8fa0'); poly([[4, 0], [20, 0], [26, 84], [8, 84]], '#47707f'); limb([[-25, 82], [25, 82]], '#e8cf9a', 3); }], [92, () => { limb([[-10, 0], [0, 18], [10, 0]], '#5a3d2e', 2.4); oval(0, 38, 17, 23, '#7a4a30'); box(-5, 12, 10, 8, '#d9b060', 2); }], [142, () => { for (const x of [-9, 0, 9]) { limb([[x, 0], [x, 18]], '#5a3d2e', 1.6); box(x - 4, 18, 8, 40, '#e6d6ae', 3); limb([[x - 4, 38], [x + 4, 38]], '#a83f4f', 2); } }], [194, () => { poly([[-18, 0], [18, 0], [22, 66], [-22, 66]], '#a83f4f'); poly([[4, 0], [18, 0], [22, 66], [7, 66]], '#823041'); limb([[-21, 64], [21, 64]], '#e8cf9a', 3); }], [226, () => { limb([[0, 0], [0, 26]], '#5a3d2e', 2); oval(0, 38, 14, 12, '#b98a4e'); }]]; for (const [x, f] of T) put(x + 40 * o * o, 3, 1, f, -r + sway * (1 + x / 100)); }, r); for (const x of [88, 316]) { if (x > 200 && o > 0.02) { put(x + 30 * o, 84 + 150 * o * o, 1, () => { box(-5, -5, 22, 9, '#5a3a28', 2); }, 3 * o); oval(x, 84, 4, 4, '#5a4436'); } else { box(x - 5, 77, 10, 14, '#5a3a28', 3); oval(x, 84, 4.4, 4.4, '#8a5e40'); } } }); },
    david({ now, p }) { const v = cam(p, now), u = p.u, t = Math.sin(now * 3); sky('night', v, now, { sun: [60, 50, 13], hills: ['#2c3364', '#232950'], y: 190 }); lens(v, 1, () => { flat(230, '#3a3a58'); box(30, 236, 400, 16, '#5a5270', 2); for (let n = 0; n < 9; n++) box(30 + n * 46, 222, 30, 16, '#5a5270', 2); S.above(250, 110, 0.4 + 0.6 * u, now); person('david', 180, 262, { sit: 1, seat: 22, nod: -0.22 * u, h1: [38 + t * 2, -48 + t * 4], h2: [30 - t * 2, -58 - t * 3], rim: 0.6 * u, rimC: '255,226,160' }); box(156, 242, 44, 20, '#6b4a48', 2); g.beginPath(); g.moveTo(206, 238); g.quadraticCurveTo(196, 200, 204, 176); g.moveTo(206, 238); g.quadraticCurveTo(240, 232, 244, 184); g.moveTo(202, 178); g.lineTo(247, 184); g.strokeStyle = '#d9a33f'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(); for (let n = 0; n < 6; n++) limb([[209 + n * 6, 180 + n * 0.7], [210 + n * 4.4, 236 - n * 1.4]], '#f6e6b8', 1); for (let n = 0; n < 6; n++) { const q = frac(now * 0.25 + n / 6); oval(240 + Math.sin(q * 6 + n) * 14, 176 - q * 130, 2.4, 2.4, `rgba(255,230,160,${Math.sin(Math.PI * q)})`); } }); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
