// 《佛所行赞》第 5 章，「讲成故事」：王子在翻开的土边和蒲桃树下看清了一件事，父亲担保不了那四样，于是半夜叫醒车匿，骑上犍陟，从自己打开的城门走了。
// 王子只画一团光。睡着的人端正带过。人物、王宫、城、白马在 buddhacarita-stage.js。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const VISIT = { cx: 200, cy: 150, z: 1.2, mx: 430, talk: 0, fly: 0, calm: 1, near: 0 };
const START = {
  start: { cx: 200, cy: 150, z: 1, dim: 0 },
  leave: { cx: 200, cy: 150, z: 1, x: 0 },
  road: { cx: 200, cy: 160, z: 1.2, dusk: 0 }, home: { cx: 200, cy: 150, z: 1, dusk: 1 },
  field: { cx: 200, cy: 150, z: 0.9, hx: 20, ox: 210, ride: 1, lx: 20 },
  soil: { cx: 200, cy: 150, z: 1, look: 0 },
  tree: { ...VISIT, cx: 160, z: 0.9, calm: 0 }, calm: { ...VISIT, z: 1.6 }, visit: { ...VISIT }, flying: { ...VISIT, mx: 262 },
  threads: { cx: 200, cy: 140, z: 1.1, free: 0 },
  shun: { cx: 200, cy: 150, z: 1.1, shade: 0 },
  near: { cx: 160, cy: 150, z: 1.2, lx: 20 },
  wander: { cx: 200, cy: 150, z: 1.1, x: 60 },
  street: { cx: 200, cy: 150, z: 1, x: -10 },
  flame: { cx: 200, cy: 140, z: 1.3, on: 1 },
  into: { cx: 200, cy: 150, z: 1.2, x: 0 },
  court: { cx: 200, cy: 150, z: 1.05, up: 0, kx: 100, lx: 300, bow: 0, shake: 0, hold: 0, turn: 0, ask: 0, men: 0 },
  plea: { cx: 200, cy: 150, z: 1.1, up: 1, kx: 150, lx: 230, bow: 0, shake: 0, hold: 1, turn: 0, ask: 0, men: 0 },
  four: { cx: 200, cy: 150, z: 1, out: 0 },
  house: { cx: 200, cy: 150, z: 1, burn: 0.7 },
  guards: { cx: 200, cy: 150, z: 1, n: 0 },
  tower: { cx: 200, cy: 150, z: 1, play: 1, sleep: 0, dim: 0, lx: 200, down: 0 },
  passing: { cx: 200, cy: 150, z: 1.2, play: 0, sleep: 1, dim: 0.5, lx: 214, down: 1 },
  window: { cx: 200, cy: 140, z: 1.2 },
  floor: { cx: 60, cy: 190, z: 1.7 },
  door: { cx: 200, cy: 150, z: 1, open: 0, lx: 90 },
  yard: { cx: 200, cy: 150, z: 1, lx: 380, wake: 0, kx: 214, talk: 0 },
  mount: { cx: 200, cy: 150, z: 1.1, hx: -110, lx: 292, hug: 0, up: 0 },
  battle: { cx: 200, cy: 150, z: 1.05, x: 40 },
  lane: { cx: 200, cy: 150, z: 1.1 },
  hooves: { cx: 200, cy: 150, z: 1, a: 0 },
  gate: { cx: 200, cy: 150, z: 1.1, open: 0, out: 0, stop: 0 },
  gateOut: { cx: 200, cy: 150, z: 1.2, open: 1, out: 0, stop: 1 },
  bed: { cx: 200, cy: 160, z: 1.2 },
  outside: { cx: 200, cy: 150, z: 0.9, vow: 0 },
  above: { cx: 200, cy: 130, z: 1, a: 0 },
  gallop: { cx: 200, cy: 150, z: 1.1, light: 0, dawn: 0, fast: 0.4 },
  wood: { cx: 200, cy: 150, z: 1.05, x: 20 },
};
export const BEATS = chain(START, [
  ['国王把最好的享乐', 'start', 7, { dim: 1, cx: 190, cy: 152, z: 1.35 }],
  ['他求父亲让他出城', 'leave', 7, { x: 1, cx: 220, cy: 176, z: 1.35 }],
  ['他骑的马叫犍陟', 'road', 7, { cx: 226, cy: 170, z: 1.9 }],
  ['走到了田边', 'field', 8, { hx: 78, ox: 300, cx: 210, cy: 152, z: 0.95 }],
  ['细小的虫子死了一地', 'soil', 7, { look: 1, cx: 190, cy: 160, z: 1.35 }],
  ['拉犁的牛', 'field', 7, { hx: 78, ox: 330, cx: 318, cy: 158, z: 1.4 }],
  ['在地上慢慢地走', 'field', 7, { ride: 0, lx: 176, ox: 360, cx: 160, cy: 164, z: 1.4 }],
  ['他走到一棵蒲桃树下', 'tree', 8, { calm: 0.4, cx: 150, cy: 142, z: 1 }],
  ['他的心慢慢静了下来', 'threads', 9, { free: 1, cx: 200, cy: 142, z: 1.2 }],
  ['静下来以后', 'shun', 9, { shade: 1, cx: 196, cy: 148, z: 1.35 }],
  ['他想起路上那个老人', 'near', 7, { lx: 196, cx: 200, cy: 166, z: 1.6 }],
  ['藏在他心里的那点骄傲', 'calm', 6, { near: 1, cx: 176, cy: 176, z: 2.5 }],
  ['有个人走到他跟前', 'visit', 7, { mx: 262, cx: 206, cy: 154, z: 1.15 }],
  ['告诉我，你是谁', 'visit', 5, { talk: 0.3, cx: 222, cy: 156, z: 1.9 }],
  ['世界会毁灭', 'visit', 6, { talk: 1, cx: 262, cy: 146, z: 2.5 }],
  ['讨到什么，就吃什么', 'wander', 8, { x: 214, cx: 226, cy: 154, z: 1.3 }],
  ['他像鸟一样飞上天', 'flying', 7, { fly: 1, cx: 230, cy: 104, z: 1.1 }],
  ['有这样一条路', 'flying', 6, { fly: 2, cx: 190, cy: 140, z: 1.5 }],
  ['他打定了主意', 'home', 7, { cx: 200, cy: 154, z: 1.15 }],
  ['路边有一个王族少女', 'street', 8, { x: 128, cx: 220, cy: 158, z: 1.35 }],
  ['只听见了其中一个词', 'flame', 9, { on: 0, cx: 204, cy: 138, z: 1.5 }],
  ['他一路想着这个词', 'into', 7, { x: 1, cx: 204, cy: 186, z: 1.7 }],
  ['他直接去见父亲', 'court', 7, { lx: 226, bow: 1, cx: 180, cy: 154, z: 1.3 }],
  ['像一棵被大象撞到的树', 'court', 6, { shake: 1, cx: 106, cy: 146, z: 2.1 }],
  ['他握住儿子的手', 'court', 7, { up: 1, kx: 176, shake: 0.3, hold: 1, bow: 0.3, cx: 200, cy: 152, z: 1.9 }],
  ['在四件事上给我担保', 'court', 6, { hold: 0, shake: 0, bow: 0, ask: 1, cx: 214, cy: 156, z: 1.5 }],
  ['不死。不病。', 'four', 9, { out: 4, cx: 200, cy: 158, z: 1.2 }],
  ['国王一件也答应不了', 'court', 6, { up: 1, kx: 150, lx: 226, turn: 1, cx: 176, cy: 148, z: 1.8 }],
  ['一个人要从着火的屋子', 'house', 8, { burn: 1, cx: 214, cy: 156, z: 1.35 }],
  ['他加派了看守', 'guards', 7, { n: 1, cx: 204, cy: 172, z: 1.4 }],
  ['大臣们来劝', 'plea', 7, { men: 1, lx: 290, cx: 216, cy: 154, z: 1.4 }],
  ['天黑了。他登上楼阁', 'tower', 7, { cx: 200, cy: 146, z: 1.1 }],
  ['一点也不快乐', 'tower', 7, { dim: 0.3, cx: 200, cy: 142, z: 2 }],
  ['一下子全睡着了', 'tower', 8, { play: 0, sleep: 1, dim: 0.5, cx: 200, cy: 154, z: 1 }],
  ['琵琶滑到怀里', 'tower', 7, { cx: 118, cy: 178, z: 1.9 }],
  ['有人靠在窗边', 'window', 7, { cx: 204, cy: 142, z: 1.5 }],
  ['首饰散在地上', 'floor', 8, { cx: 300, cy: 196, z: 1.6 }],
  ['醒着的只有他一个', 'passing', 7, { down: 0, lx: 200, dim: 0.8, cx: 200, cy: 146, z: 1.25 }],
  ['天神们替他开了宫殿的门', 'door', 7, { open: 1, lx: 110, cx: 194, cy: 146, z: 1.15 }],
  ['他从睡着的人中间走过去', 'passing', 7, { down: 1, lx: 372, cx: 310, cy: 162, z: 1.4 }],
  ['院子里睡着一个人', 'yard', 7, { lx: 296, cx: 246, cy: 172, z: 1.7 }],
  ['快把犍陟牵来', 'yard', 6, { wake: 1, talk: 0.4, cx: 244, cy: 156, z: 1.8 }],
  ['车匿愣住了', 'yard', 5, { talk: 1, cx: 220, cy: 142, z: 2.8 }],
  ['转身往马房走去', 'yard', 7, { talk: 0, kx: 20, cx: 130, cy: 156, z: 1.25 }],
  ['犍陟来了，嘴里', 'mount', 8, { hx: 170, cx: 200, cy: 154, z: 1.25 }],
  ['王子抱住马的脖子', 'mount', 7, { lx: 236, hug: 1, cx: 214, cy: 160, z: 2.3 }],
  ['在战场上多次', 'battle', 7, { x: 230, cx: 216, cy: 152, z: 1.2 }],
  ['今夜，他的帮手', 'mount', 6, { hx: 170, lx: 252, hug: 0.3, cx: 180, cy: 152, z: 1.05 }],
  ['他跨上白马', 'mount', 8, { hx: 170, up: 1, hug: 0, cx: 180, cy: 142, z: 1.55 }],
  ['犍陟听懂了', 'lane', 7, { cx: 214, cy: 164, z: 1.45 }],
  ['伸出许多戴着金镯的手', 'hooves', 9, { a: 1, cx: 200, cy: 158, z: 1.15 }],
  ['街两边的窗都黑着', 'lane', 7, { cx: 200, cy: 142, z: 0.88 }],
  ['城门到了。门闩', 'gate', 6, { cx: 204, cy: 146, z: 0.98 }],
  ['车匿停住了脚', 'gate', 5, { stop: 1, cx: 112, cy: 172, z: 2 }],
  ['城门自己开了', 'gate', 9, { open: 1, cx: 212, cy: 148, z: 1.05 }],
  ['有还很小的儿子', 'bed', 7, { cx: 186, cy: 178, z: 2.1 }],
  ['骑着马走了出去', 'gateOut', 8, { out: 1, cx: 224, cy: 158, z: 1.35 }],
  ['回过头，看着这座城', 'outside', 7, { cx: 196, cy: 154, z: 1.05 }],
  ['绝不再进迦毘罗城', 'outside', 8, { vow: 1, cx: 150, cy: 176, z: 1.9 }],
  ['天上有许多看不见的神', 'above', 7, { a: 1, cx: 200, cy: 112, z: 1.1 }],
  ['夜路又冷又黑', 'gallop', 7, { light: 1, fast: 0.4, cx: 206, cy: 142, z: 1.05 }],
  ['犍陟跑了起来', 'gallop', 7, { fast: 1, cx: 220, cy: 160, z: 1.7 }],
  ['星星还亮着', 'gallop', 8, { dawn: 1, light: 0.2, cx: 200, cy: 144, z: 0.92 }],
  ['前面有一片林子', 'wood', 9, { x: 130, cx: 210, cy: 150, z: 1.25 }],
]);

const DARK = '#b08f70';
/** 本章的配角 */
const CAST = {
  friend: { skin: '#a8714a', hair: '#241b20', top: '#3a979c', edge: '#f4cf7d', cloth: '#e8dcc2', shade: '#c6b694', sash: '#e9a53f', turban: '#f3ead9', gown: 0 },
  friend2: { skin: '#94603d', hair: '#241b20', top: '#e9a53f', edge: '#f4cf7d', cloth: '#e8dcc2', shade: '#c6b694', sash: '#a8402f', turban: '#a8402f', gown: 0 },
  wanderer: { skin: '#a56c45', hair: '#3a2a26', top: null, edge: '#e8c07a', cloth: '#dd7a35', shade: '#b95f26', sash: '#dd7a35', bun: 1, robe: 1, gown: 1 },
  maiden: { skin: '#b57c55', hair: '#1f1820', top: '#7a5ab0', edge: '#f4cf7d', cloth: '#f0d9a0', shade: '#d4b878', sash: '#7a5ab0', veil: '#d9c6ee', crown: 1, bun: 1, gown: 1 },
  shadow: { skin: DARK, hair: DARK, top: DARK, edge: DARK, cloth: DARK, shade: DARK, sash: DARK, beard: DARK, far: DARK, gown: 0 },
};

const sets = (K) => {
  const { g } = K, S = bcStage(K, CAST), { poly, limb, box, oval, glow, fade, put, lens, person, blaze, oil, tree, banner, soldier, cam, u1, curve, shape, flat, ridge, siddhartha, devas, arch, lampstand, throne, couch, curtain, mansion, harp, drum, sleeper, jewels, kanthaka, leafhut, crowd, dusky, townhouse } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const him = (x, now, o = {}, y = 172, floor = 238) => { oval(x, floor, 26, 5, 'rgba(255,226,150,.38)'); siddhartha(x, y, now, o); };
  const rider = (now, o = {}) => () => siddhartha(0, -15, now, { r: 13, ...o });
  const veil = (c) => { g.fillStyle = c; g.fillRect(-1600, -900, 3600, 2200); };
  const wreath = (x, y, k) => put(x, y, k, () => { for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU; oval(Math.cos(t) * 17, Math.sin(t) * 5, 3.2, 2.8, ['#fff4e6', '#f3b84a', '#e8736a'][n % 3]); } });
  /** 一缕烟，从 (x, y) 往上 h 高 */
  const smoke = (x, y, h, now, a = 0.3, w = 5) => { const q = g.createLinearGradient(0, y, 0, y - h); q.addColorStop(0, `rgba(232,228,246,${cl(a)})`); q.addColorStop(1, 'rgba(232,228,246,0)'); for (const [o, m] of [[0, 1], [0.7, 0.5]]) { g.beginPath(); for (let n = 0; n <= 18; n++) { const u = n / 18; g.lineTo(x + Math.sin(u * 7 - now * 0.8 + o) * (2 + 13 * u) + o * 9 * u, y - h * u); } g.strokeStyle = q; g.lineWidth = w * m; g.lineCap = g.lineJoin = 'round'; g.stroke(); } };
  /** 琵琶一样的长颈琴 */
  const lute = (x, y, k, r = 0) => put(x, y, k, () => { limb([[0, 0], [46, -30]], '#8a4a2a', 5); oval(-6, 4, 16, 11, '#c9803a', -0.55); oval(-6, 4, 5, 4, '#6d3a24', -0.55); limb([[-12, 8], [44, -29]], '#fdf3de', 1.2); limb([[42, -33], [50, -28]], '#f0b451', 4); }, r);
  /** 拉犁的牛，头朝右 */
  const ox = (x, y, k, now, go, c = '#e9d9bd', d = '#c9b694') => put(x, y, k, () => { const t = now * 2.6; [[-20, d, 0], [16, d, 2], [-14, c, 3], [22, c, 5]].forEach(([u, q, o]) => { const w = Math.sin(t + o) * 6 * go; limb([[u, -26], [u + w * 0.5, -13], [u + w, -2]], q, 6.6); limb([[u + w, -1], [u + w + 2, -1]], '#6a5a52', 4.6); }); oval(0, -35, 31, 15, c); oval(12, -50, 11, 8, c); limb([[-30, -40], [-36, -16 + Math.sin(t) * 2]], d, 3); const h = 9 + Math.sin(now * 1.3) * 1.5; poly([[14, -44], [32, -54 + h], [38, -38 + h], [24, -26]], c); oval(38, -42 + h, 11, 8, c); oval(46, -38 + h, 5, 4.6, '#d9ab98'); curve('#8a7a6a', 3.4, () => { g.moveTo(33, -48 + h); g.quadraticCurveTo(28, -62 + h, 36, -66 + h); }); limb([[29, -46 + h], [22, -46 + h]], d, 4); });
  /** 蒲桃树：大树冠，一串串紫果子 */
  const jambu = (x, y, now) => { const w = Math.sin(now * 0.7) * 2; shape('#7d5a44', () => { g.moveTo(x - 24, y + 2); g.quadraticCurveTo(x - 10, y - 20, x - 12, y - 110); g.lineTo(x + 12, y - 110); g.quadraticCurveTo(x + 10, y - 20, x + 28, y + 2); }); limb([[x - 4, y - 84], [x - 54, y - 130]], '#7d5a44', 11); limb([[x + 4, y - 88], [x + 56, y - 132]], '#7d5a44', 11); for (const [u, v, r, c] of [[-84, -128, 40, '#3f7d52'], [86, -130, 42, '#3f7d52'], [-40, -168, 46, '#3f7d52'], [46, -170, 46, '#3f7d52'], [-60, -138, 34, '#57996a'], [62, -140, 34, '#57996a'], [0, -160, 50, '#57996a'], [-22, -186, 34, '#6db07c'], [30, -184, 32, '#6db07c']]) oval(x + u + w, y + v, r * 1.2, r, c); for (let n = 0; n < 20; n++) { const u = -100 + RN[n + 4] * 200, v = -196 + RN[n + 34] * 82; for (const [a, b] of [[0, 0], [4, 5], [-3, 5]]) oval(x + u + a + w, y + v + b, 3.2, 3.8, '#6a3f7d'); } for (let n = 0; n < 5; n++) { const q = u1(RN[n + 9] + now * 0.07); put(x - 90 + RN[n + 19] * 190 + Math.sin(now + n) * 12, y - 100 + q * 104, 1, () => oval(0, 0, 5, 2.2, '#8cc282'), now + n); } };
  /** 朋友骑的棕马 */
  const pal = (who, x, y, k, now, go, face = 1) => kanthaka(x, y, k, now + x, { face, go, pace: 5, c: '#b98458', d: '#96683f', rider: () => person(who, 0, 14, { k: 0.86, sit: 1, seat: 18, h1: [20, -34], h2: [16, -30] }) });
  /** 一屋子的乐手：醒着 → 睡着。第 i 个人倒下去的早晚不一样 */
  const doze = (sleep, i) => ramp(sleep, i * 0.08, 0.5 + i * 0.08);
  function towerRoom({ now, p, B }) {
    const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 1 - 0.3 * p.dim });
    lens(v, 1, () => {
      for (const x of [146, 262]) lampstand(x, 226, 1.12, now, 1); throne(204, 232, 1.12); const u1x = p.play;
      for (const x of [20, 384]) { const y = 224; put(x, y, 1, () => { box(-9, -14, 18, 14, '#c98a3c', 3); }); smoke(x, y - 14, 130, now + x, 0.26); }
      if (p.down < 0.5) siddhartha(200, 148, now, { r: 13, bright: 1 - 0.25 * p.dim });
      const girl = (who, x, y, i, seated, h1, h2, more = {}) => { const d = doze(p.sleep, i); person(who, x, y, { sit: seated ? 1 : d, seat: seated ? 14 : 12, lean: lerp(0.06 + Math.sin(now * 2 + i) * 0.03 * u1x, more.to ?? 0.46, d), nod: 0.62 * d, face: more.face ?? 1, breath: Math.sin(now * 1.1 + i) * 0.7, h1: [lerp(h1[0], 30, d), lerp(h1[1], -12, d)], h2: [lerp(h2[0], 24, d), lerp(h2[1], -10, d)] }); return d; };
      const d0 = girl('lady4', 84, 240, 0, 1, [30, -34], [22, -28]); lute(106, 212 + 10 * d0, 0.95, 0.1 + 0.5 * d0);
      const d1 = girl('lady3', 40, 238, 1, 0, [18, -82], [22, -78]); if (d1 < 0.4) limb([[50, 158], [82, 160]], '#e0c48a', 3.4); else limb([[72, 228], [102, 236]], '#e0c48a', 3.4);
      drum(158, 246, 0.9); girl('lady2', 132, 246, 2, 1, [28, -34 + Math.sin(now * 7) * 5 * u1x], [22, -34 - Math.sin(now * 7) * 5 * u1x], { to: 0.3 });
      girl('lady5', 340, 242, 3, 1, [28, -34], [22, -28], { face: -1 }); harp(318, 240, 0.95, -1);
      const d4 = p.sleep > 0.02 ? 1 : 0; girl('lady', 290, 246, 4, 0, [16, -96 + Math.sin(now * 2.4) * 6], [-18, -84 - Math.sin(now * 2.4) * 6], { face: -1, to: 0.55 }); void d4;
      girl('lady3', 392, 240, 5, 0, [14, -58 + Math.sin(now * 5) * 4], [12, -54], { face: -1 });
      if (p.sleep > 0.6) fade(ramp(p.sleep, 0.6, 0.9), () => { jewels(236, 258, 0.7); wreath(72, 262, 1); wreath(330, 264, 0.9); });
      if (p.down > 0.5) him(p.lx, now, {}, 176, 250); });
    dusky(0.75 * p.dim);
  }
  /** 蒲桃树下 */
  function underTree({ now, p, B }) {
    const v = cam(p, now); S.wild(v, now, { time: 'day' });
    lens(v, 1, () => { pal('friend', -122, 232, 0.72, now, 0); pal('friend2', -176, 234, 0.72, now, 0); kanthaka(-60, 234, 0.74, now, { nod: 0.9 });
      oval(170, 240, 130, 15, `rgba(96,190,170,${0.35 + 0.4 * p.calm})`); for (let n = 0; n < 26; n++) { const x = 52 + RN[n + 3] * 236, y = 232 + RN[n + 23] * 18; limb([[x, y], [x + 2, y - 8]], n % 2 ? '#3fa08c' : '#6cc4a8', 2.2); }
      jambu(128, 236, now); him(178, now, { bright: lerp(0.75, 1.15, p.calm), r: 13 }, 200, 238);
      if (p.near > 0.02) for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.1); oval(178 + Math.sin(n * 2.4 + now * 0.4) * 16, 192 - u * 62, 2 * (1 - u), 2 * (1 - u), `rgba(244,196,90,${p.near * (1 - u)})`); }
      const f = cl(p.fly); if (p.mx < 420) { const go = moving(p, B, 'mx', 2), y = 238 - ramp(f, 0.05, 1) * 124 - Math.max(0, p.fly - 1) * 260, x = p.mx + 34 * f; if (f > 0.02) { glow(x, y - 60, 92, 0.75 * f, '255,240,200'); for (let n = 0; n < 12; n++) { const u = u1(n / 12 + now * 0.4); oval(x + Math.sin(n * 2 + now) * 16, y + u * 90, 2, 2.6, `rgba(255,244,210,${(1 - u) * f})`); } }
        person('wanderer', x, y, { face: -1, step: go ? now * 5 : null, lean: 0.04 - 0.12 * f, nod: -0.02 - 0.2 * f, h1: f > 0.05 ? [lerp(22, 14, f), lerp(-56, -96, f)] : [lerp(16, 31, p.talk), lerp(-50, -62 + Math.sin(now * 2) * 4, p.talk)], h2: f > 0.05 ? [lerp(12, -18, f), lerp(-48, -72, f)] : [15, -46] }); if (f < 0.05) S.bowl(x - 16, 196, 0.72, 0); } });
  }
  /** 国王和儿子 */
  function audience({ now, p, B }) {
    const v = cam(p, now), up = B.p.up, go = moving(p, B, 'kx', 2) && up; S.palace(v, now, { time: 'dusk', lamps: 0.5 });
    lens(v, 1, () => { throne(100, 230, 1); const sh = p.shake * Math.sin(now * 9) * 0.09, t = p.turn;
      if (!up) person('king', 94, 208, { sit: 1, seat: 24, lean: 0.05 + sh, nod: 0.05 + 0.25 * p.shake, h1: p.shake > 0.3 ? [26, -44 + Math.sin(now * 13) * 1.5] : undefined, breath: Math.sin(now * (1.2 + p.shake)) * 0.7 });
      else person('king', p.kx, 236, { face: t > 0.5 ? -1 : 1, step: go ? now * 7 : null, lean: 0.06 + 0.16 * p.hold + sh * 0.5, nod: 0.12 + 0.3 * t + 0.14 * p.hold, h1: t > 0.5 ? [13, -78] : [lerp(9, 38, p.hold), lerp(-42, -62, p.hold)], h2: t > 0.5 ? [8, -44] : [lerp(-4, 33, p.hold), lerp(-41, -52, p.hold)], breath: Math.sin(now * 1.5) * 0.8 });
      him(p.lx, now, { bright: lerp(1, 1.3, p.ask) * (1 - 0.2 * p.bow) }, 170 + 16 * p.bow);
      [['minister', 330, 1], ['priest', 366, 1], ['minister', 402, 0.98]].forEach(([w, x, k], i) => person(w, x - p.men * (i === 2 ? 4 : 0), 237, { k, face: -1, nod: 0.12 + 0.12 * p.men, lean: 0.1 * p.men, h1: p.men > 0.3 ? [26, -58 + Math.sin(now * 2.2 + i) * 5] : [13, -50], h2: [10, -47] }));
      if (p.men > 0.5) { const u = u1(now * 0.35); oval(p.kx + 26, 146 + u * u * 34, 1.7, 2.5, `rgba(196,234,255,${1 - u})`); } });
  }
  /** 从城里看城门；门外有月光和路 */
  function cityGate({ now, p }) {
    const v = cam(p, now), o = p.open, q = p.out; S.sky('late', v, now, { hills: null, sun: null });
    lens(v, 0.8, () => { S.wall(-1500, 1900, 232, 96, 1); for (const x of [-140, 470, 640]) townhouse(x, 236, 104, 118, 3, { night: 1 }); });
    lens(v, 1, () => { flat(228, '#3a3462'); if (o > 0.02) { glow(224, 180, 180, 0.5 * o, '190,210,255'); poly([[224 - 44 * o, 238], [224 + 44 * o, 238], [224 + 170 * o, 460], [224 - 170 * o, 460]], `rgba(196,212,255,${0.34 * o})`); }
      const horse = () => { const k = lerp(1.05, 0.46, q), x = lerp(112, 238, ramp(q, 0, 0.75)), y = lerp(262, 236, ramp(q, 0, 0.8)); kanthaka(x, y, k, now, { go: q > 0.02 && q < 0.98 ? 0.5 : 0, pace: 4, nod: 0.25, night: 1, rider: rider(now) }); };
      S.gate(224, 238, 1.34, { open: ramp(o, 0, 1), night: 1, inside: () => { S.wash(['#141c4c', '#2a3a78', '#5a6aa8'], -110, -20); for (let n = 0; n < 12; n++) oval(-34 + RN[n] * 68, -106 + RN[n + 20] * 60, 0.8, 0.8, '#f0ecff'); oval(14, -84, 8, 8, '#f3eedb'); glow(14, -84, 40, 0.6, '200,215,255'); poly([[-40, -30], [-10, -44], [16, -34], [40, -42], [40, 2], [-40, 2]], '#2c3a6e'); poly([[-6, -26], [4, -26], [26, 2], [-28, 2]], '#8a94c8'); } });
      if (o < 0.6) { const b = ramp(o, 0, 0.35); put(224, 176 - 44 * b, 1.34, () => fade(1 - ramp(o, 0.3, 0.55), () => { box(-42, -6, 84, 11, '#7a5a4a', 2); limb([[-42, -5], [42, -5]], '#a8804a', 2); for (const u of [-26, 26]) box(u - 4, -10, 8, 19, '#a8804a', 2); })); }
      const cx = lerp(24, 194, ramp(q, 0.12, 0.9)), ck = lerp(1, 0.52, q); const man = () => person('chandaka', cx, lerp(262, 238, q), { k: ck, step: q > 0.1 && q < 0.9 ? now * 6 : p.stop < 0.5 ? now * 0 : null, nod: -0.16 * p.stop, lean: -0.05 * p.stop * (1 - q), h1: p.stop > 0.3 && q < 0.1 ? [17, -52] : [14, -46] });
      if (q > 0.02) { man(); horse(); } else { horse(); man(); } });
    dusky(0.5 * (1 - 0.5 * o));
  }
  /** 院子：马房在左 */
  function court2(v, now) {
    S.sky('night', v, now, { sun: [214, 26, 14], hills: null }); lens(v, 0.6, () => { flat(206, '#2a2a56'); mansion(330, 214, 1.25, { night: 1, lit: 0.5 }); mansion(120, 214, 0.9, { night: 1, lit: 0 }); });
    lens(v, 1, () => { S.wall(-1500, 1900, 230, 40, 1); flat(228, '#3f3a68'); for (let r = 0; r < 4; r++) limb([[-1500, 236 + r * r * 8 + r * 9], [1900, 236 + r * r * 8 + r * 9]], '#4b4678', 2); box(-112, 118, 150, 114, '#5a4a72'); for (const x of [-74, 0]) arch(x, 231, 27, 88, '#1f1a3e'); S.vault(-116, 42, 120, 24, '#4b355e', '#3a294a', '#a8804a'); });
  }

  return {
    /** 宫里：美人、果盘，他坐不住 */
    start({ now, p }) {
      const v = cam(p, now); S.palace(v, now); lens(v, 1, () => { throne(204, 230, 1.05); siddhartha(200, 153, now, { bright: 1 - 0.35 * p.dim, shake: 0.7 * p.dim }); person('lady', 104, 238, { h1: [26, -58], h2: [22, -54] }); S.bowl(132, 178, 0.9, 0); for (const [u, c] of [[-6, '#e8736a'], [3, '#f3b84a'], [-1, '#6fae72']]) oval(132 + u, 164 - (c === '#6fae72' ? 5 : 0), 5, 5, c); person('lady3', 56, 240, { sit: 1, seat: 14, h1: [28, -34 + Math.sin(now * 6) * 3], h2: [22, -28] }); harp(76, 238, 1); person('lady2', 296, 238, { face: -1, h1: [18, -92 + Math.sin(now * 2.2) * 6], h2: [-16, -82], lean: Math.sin(now * 2.2) * 0.06 }); person('lady4', 344, 238, { face: -1, h1: [18, -76], h2: [14, -70] }); limb([[326, 164], [318, 130]], '#8a5a34', 3); oval(314, 120, 15, 19, '#fdf6e6', -0.2 + Math.sin(now * 2) * 0.1); }); dusky(0.35 * p.dim);
    },
    /** 出城 */
    leave({ now, p, B }) {
      const v = cam(p, now), x = p.x, go = x > 0.02 && x < 0.98 ? 0.7 : 0; S.city(v, now, { time: 'day', gateOpen: 1 });
      lens(v, 1, () => { pal('friend2', lerp(206, 174, x), lerp(240, 254, x), lerp(0.4, 0.6, x), now, go); pal('friend', lerp(206, 224, x), lerp(240, 262, x), lerp(0.4, 0.62, x), now, go); const k = lerp(0.42, 0.74, x); kanthaka(lerp(210, 282, x), lerp(241, 266, x), k, now, { go, pace: 6, rider: rider(now) }); });
    },
    road: riding, home: riding,
    /** 犁地 */
    field({ now, p, B }) {
      const v = cam(p, now), w = moving(p, B, 'ox', 1) ? 1 : 0; S.wild(v, now, { time: 'day' });
      lens(v, 1, () => { shape('#9a6b48', () => { g.moveTo(128, 224); g.lineTo(1900, 224); g.lineTo(1900, 900); g.lineTo(-160, 900); }); for (let r = 0; r < 8; r++) { const y = 230 + r * 7 + r * r * 1.7, x0 = 122 - (y - 224) * 0.42; curve(r % 2 ? '#7d5338' : '#b5825a', 3 + r * 0.6, () => { g.moveTo(x0, y); for (let x = x0; x < 1300; x += 30) g.quadraticCurveTo(x + 8, y - 5 - r * 0.4, x + 15, y), g.quadraticCurveTo(x + 22, y + 3, x + 30, y); }); }
        const X = p.ox; ox(X + 40, 243, 1.12, now + 1, w, '#d9c4a0', '#b9a37c'); person('farmer', X - 84, 252, { step: w ? now * 3 : null, lean: 0.36, nod: 0.12, h1: [30, -42], h2: [26, -38] }); limb([[X - 54, 210], [X - 46, 250], [X - 26, 252]], '#6d4a34', 6); limb([[X - 44, 244], [X + 52, 214]], '#8a5a34', 5); ox(X + 46, 254, 1.2, now, w); limb([[X + 62, 186], [X + 69, 208]], '#8a5a34', 7); for (let n = 0; n < 6; n++) oval(X - 34 - n * 7, 251 - RN[n] * 6, 5, 3.4, '#6d4a34');
        const hx = p.hx, go = moving(p, B, 'hx', 2) ? 0.6 : 0; kanthaka(hx, 246, 1, now, { go, pace: 5, nod: go ? 0.1 : 0.35, rider: p.ride > 0.5 ? rider(now, { bright: 0.9 }) : undefined, hand: p.ride > 0.5 ? undefined : [34, -30] }); if (p.ride <= 0.5) him(Math.max(hx + 44, p.lx), now, { bright: 0.72 }, 180, 250); pal('friend', hx - 104, 240, 0.94, now, go); pal('friend2', hx - 180, 238, 0.92, now, go); });
    },
    /** 近看翻开的土 */
    soil({ now, p }) {
      const v = cam(p, now); S.wash(['#8a5a3c', '#74482f', '#5d3826']);
      lens(v, 1, () => { box(-1600, -700, 3600, 780, '#8fb274'); for (let n = 0; n < 60; n++) { const x = -500 + n * 24, h = 14 + RN[n] * 18; limb([[x, 84], [x + 4, 84 - h]], n % 2 ? '#6fa35e' : '#5d8f52', 3); } for (let r = 0; r < 4; r++) shape(['#a8734c', '#96623f', '#855436', '#74472d'][r], () => { const y = 82 + r * 50; g.moveTo(-1500, y + 14); for (let x = -900; x < 1300; x += 60) g.quadraticCurveTo(x + 14, y - 13 + RN[(((x / 60 + 15 + r * 7) | 0) % 200)] * 14, x + 60, y + 8); g.lineTo(1900, 900); g.lineTo(-1500, 900); });
        for (let n = 0; n < 20; n++) { const x = -60 + RN[n + 6] * 540, y = 108 + RN[n + 36] * 140; put(x, y, 1, () => { limb([[-14, 0], [4, -3]], '#7fae62', 3); limb([[4, -3], [13, 5]], '#6a9a50', 3); limb([[-14, 0], [-20, -4]], '#e9dcc0', 1.6); }, RN[n + 66] * 2.4 - 1.2); }
        [[96, 150], [150, 196], [214, 142], [268, 186], [318, 150], [180, 246], [60, 212], [342, 226]].forEach(([x, y], n) => put(x, y, 1.25, () => { if (n % 2) curve('#d99a86', 5, () => { g.moveTo(-15, 1); g.quadraticCurveTo(-6, -8, 1, 0); g.quadraticCurveTo(7, 7, 15, -2); }); else { oval(0, 0, 9, 6, '#33283a'); oval(8, 0, 3.6, 3.6, '#33283a'); limb([[-6, -1], [6, -1]], '#6a5a7a', 1.4); for (const u of [-5, 0, 5]) limb([[u, -5], [u + 1, -11], [u + 4, -12]], '#33283a', 1.5); } }, RN[n + 80] - 0.5));
        poly([[420, -40], [470, -40], [380, 130], [330, 158], [348, 112]], '#8a5a34'); poly([[352, 112], [384, 126], [326, 168], [312, 160]], '#6a6a72'); glow(120, -10, 250, 0.7 * p.look, '255,224,150'); siddhartha(96, 34, now, { r: 15, bright: 0.8, a: p.look }); });
    },
    tree: underTree, calm: underTree, visit: underTree, flying: underTree,
    /** 拉着他的东西，一样样松开 */
    threads({ now, p }) {
      const v = cam(p, now), f = p.free; S.wash(['#1f4a50', '#3a7a70', '#86b48c']); lens(v, 1, () => { oval(200, 420, 700, 180, '#2f6a60'); glow(200, 150, 190, 0.35 + 0.35 * f);
        const T = [[96, 92, () => harp(0, 12, 1.1)], [92, 194, () => jewels(-10, 8, 1)], [304, 90, () => { oval(0, 0, 17, 20, '#fdf6e6'); limb([[0, 18], [0, 40]], '#8a5a34', 4); }], [308, 196, () => S.bowl(0, 12, 1.4, 1)], [200, 38, () => { poly([[-22, 8], [-22, -10], [-11, 0], [0, -15], [11, 0], [22, -10], [22, 8]], '#f0b451'); oval(0, 2, 3, 3, '#c2413c'); }]];
        T.forEach(([x, y, f2], i) => { const a = ramp(f, i * 0.13, 0.42 + i * 0.13), wob = Math.sin(now * 2 + i) * 6 * (1 - a), px = x + (x - 200) * 0.1 * a, py = y + 6 * a, ex = lerp(200, px, a * 0.94), ey = lerp(148, py + 44, a), c = ['#e8736a', '#f3b84a', '#e58f8a', '#d9803a', '#f0c46a'][i]; curve(c, 3.4, () => { g.moveTo(px, py); g.quadraticCurveTo((px + ex) / 2 + wob + Math.sin(now * 1.2 + i) * 5 * a, (py + ey) / 2 + 8, ex, ey); }); put(px, py, 1 - 0.14 * a, () => fade(1 - 0.3 * a, f2)); }); siddhartha(200, 148, now, { r: 15, bright: lerp(0.7, 1.25, f), shake: 1.2 * (1 - f) }); });
    },
    /** 他嫌弃老人，不知道自己的影子也老了 */
    shun({ now, p }) {
      const v = cam(p, now), a = p.shade; S.sky('day', v, now, { hills: null }); lens(v, 1, () => { box(-1600, 40, 3600, 190, '#f0d9a8'); box(-1600, 30, 3600, 12, '#c4633f'); for (let x = -900; x < 1300; x += 52) for (let r = 0; r < 5; r++) limb([[x + (r % 2) * 26, 66 + r * 34], [x + 18 + (r % 2) * 26, 66 + r * 34]], '#e0c48c', 2.4); flat(228, '#e6c491');
        if (a > 0.03) { const k = 1.22 * ramp(a, 0, 0.9), l = lerp(0, 0.46, ramp(a, 0.3, 1)); person('shadow', 284, 228, { k, lean: l, nod: l * 0.4, h1: [30, -46] }); limb([[284 + 31 * k, 228], [284 + 31 * k, 228 - 60 * k]], DARK, 5); }
        person('oldman', 116, 240, { lean: 0.38, nod: 0.02, h1: [38, -52 + Math.sin(now * 2) * 2], h2: [22, -44] }); limb([[138, 240], [138, 184]], '#8a5a34', 3.4); person('friend2', 226, 242, { lean: -0.06, nod: -0.14, h1: [12, -50], h2: [-24, -64 + Math.sin(now * 3) * 3] }); });
    },
    /** 他坐到老人和病人旁边去 */
    near({ now, p, B }) {
      const v = cam(p, now); S.street(v, now, { deck: 0.2 }); lens(v, 1, () => { person('sickman', 146, 244, { sit: 1, seat: 10, lean: 0.24, nod: 0.24, h1: [24, -16], breath: Math.sin(now * 1.6) * 1.2 }); box(226, 226, 56, 14, '#c9a877', 3); person('oldman', 252, 228, { face: -1, sit: 1, seat: 18, lean: 0.3, nod: 0.02, h1: [20, -32] }); limb([[230, 242], [230, 176]], '#8a5a34', 3.4); him(p.lx, now, { bright: 1.05 }, 196, 246); });
    },
    /** 走到哪住到哪，讨到什么吃什么 */
    wander({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2); S.forest(v, now, { deep: 0.5 }); lens(v, 1, () => { leafhut(336, 234, 1.5); person('milkmaid', 262, 240, { face: -1, h1: [27, -56], h2: [22, -50], nod: 0.1 }); person('wanderer', p.x, 240, { step: go ? now * 5 : null, h1: [21, -50], h2: [17, -46], nod: 0.06 }); S.bowl(p.x + 23, 194, 0.95, go ? 0 : 1); if (!go) for (let n = 0; n < 4; n++) { const u = u1(now * 0.9 + n / 4); oval(237 - u * 1, 182 + u * 5, 1.6, 1.4, '#fffaf0'); } S.deer(60, 240, 1, now, 1, 1); });
    },
    /** 进城；路边的少女合掌 */
    street({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2) ? 0.55 : 0; S.street(v, now, { time: 'dusk', deck: 0.7, far: () => crowd(-300, 700, 232, 30, 0.62, now, { rows: 1, cheer: 0.3 }) }); lens(v, 1, () => { pal('friend', p.x - 134, 246, 0.92, now, go); kanthaka(p.x, 252, 1.05, now, { go, pace: 5, rider: rider(now) }); person('maiden', 278, 254, { face: -1, h1: [17, -66], h2: [15, -64], nod: -0.1 }); person('lady4', 316, 250, { face: -1, k: 0.96, h1: [12, -50], h2: [9, -48] }); });
    },
    /** 一盏灯灭了，夜就凉下来 */
    flame({ now, p }) {
      const v = cam(p, now), o = p.on; S.wash(['#101845', '#1f2d68', '#3d4f8f']); lens(v, 0.3, () => { S.stars(1 - 0.7 * o, now); glow(300, 58, 120, 0.3 + 0.5 * (1 - o), '205,218,255'); oval(300, 58, 19, 19, '#f3eedb'); }); lens(v, 0.6, () => ridge(196, 26, '#26356e'));
      lens(v, 1, () => { for (const d of [-1, 1]) box(200 + d * 210 - 40, -300, 80, 620, '#4b355e'); box(-1600, 216, 3600, 400, '#5a4676'); box(-1600, 210, 3600, 10, '#8a6a9a'); veil(`rgba(255,120,50,${0.2 * o})`); oil(196, 210, 3.5, now, o); if (o < 0.5) smoke(222, 184, 150, now, 0.5 * (1 - o * 2), 5); });
    },
    /** 骑进城门，往王宫去 */
    into({ now, p }) {
      const v = cam(p, now), x = p.x; S.city(v, now, { time: 'dusk', gateOpen: 1 }); lens(v, 1, () => { kanthaka(lerp(96, 200, x), lerp(268, 244, x), lerp(0.8, 0.44, x), now, { go: x < 0.98 && x > 0.02 ? 0.6 : 0, pace: 6, rider: rider(now) }); for (const u of [160, 248]) { person('guard', u, 246, { k: 0.5, face: u < 200 ? 1 : -1, h1: [14, -50] }); limb([[u + (u < 200 ? 7 : -7), 246], [u + (u < 200 ? 7 : -7), 190]], '#d8b777', 1.8); } });
    },
    court: audience, plea: audience,
    /** 四盏灯，一盏盏灭 */
    four({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0 }); lens(v, 1, () => { [74, 158, 242, 326].forEach((x, i) => { const on = 1 - cl((p.out - i) * 1.6); lampstand(x, 238, 1.35, now, on); if (on < 0.4) smoke(x + 9, 144, 76, now + i, 0.34 * (1 - on), 3.4); }); siddhartha(366, 176, now, { a: ramp(p.out, 3, 4) }); }); dusky(0.25 + 0.14 * p.out);
    },
    /** 着火的屋子，有人被拉住 */
    house({ now, p }) {
      const v = cam(p, now), b = p.burn, q = Math.sin(now * 2.2) * 4; S.sky('dusk', v, now, {}); lens(v, 1, () => { flat(228, '#7a5a4a'); townhouse(26, 236, 156, 132, 1, { night: 1, lit: b }); glow(100, 130, 170, 0.3 * b, '255,140,60'); for (const [x, y, w, h] of [[64, 150, 40, 60], [122, 148, 44, 68], [88, 106, 60, 74], [140, 104, 44, 60], [46, 106, 40, 50], [100, 236, 34, 50]]) blaze(x, y, w, h * b, now + x, b); person('man', 236 + q, 244, { lean: 0.32, h1: [38, -66], h2: [-32, -58], nod: -0.05, step: now * 5 }); person('merchant', 176 + q * 0.4, 244, { lean: -0.16, h1: [31, -60], h2: [27, -54] }); for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.3); oval(40 + RN[n + 20] * 150 + u * 34, 130 - u * 170, 2, 2, `rgba(255,210,120,${1 - u})`); } });
    },
    /** 宫门关上，看守一个个站好 */
    guards({ now, p }) {
      const v = cam(p, now); S.city(v, now, { time: 'night', gateOpen: 0 }); lens(v, 1, () => { [148, 260, 112, 296, 76, 332, 40, 368].forEach((x, i) => { const a = ramp(p.n, i * 0.08, 0.44 + i * 0.08), f = i % 2 ? -1 : 1, X = x - f * (1 - a) * 260; person('guard', X, 252 + (i >> 1) * 3, { k: 0.72, face: f, step: a > 0.02 && a < 0.97 ? now * 7 + i : null, h1: [16, -54] }); limb([[X + f * 12, 252 + (i >> 1) * 3], [X + f * 12, 166]], '#d8b777', 2.4); poly([[X + f * 12 - 4, 168], [X + f * 12, 154], [X + f * 12 + 4, 168]], '#dfe6ea'); }); for (const x of [166, 242]) { limb([[x, 240], [x, 204]], '#8a5a34', 3); blaze(x, 206, 10, 17, now); } });
    },
    tower: towerRoom, passing: towerRoom,
    /** 靠着窗睡着的人 */
    window({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0, drapes: 0 }); lens(v, 1, () => { box(-1600, -300, 3600, 526, '#33264f'); arch(206, 222, 104, 220, '#6a5590'); g.save(); g.beginPath(); g.rect(116, 0, 180, 216); g.clip(); arch(206, 216, 92, 204, '#1a2458'); for (let n = 0; n < 24; n++) oval(124 + RN[n + 5] * 166, 24 + RN[n + 45] * 140, 1, 1, '#f0ecff'); glow(166, 72, 80, 0.7, '205,218,255'); oval(166, 72, 15, 15, '#f3eedb'); for (let n = 0; n < 6; n++) townhouse(112 + n * 34, 222, 30, 26 + RN[n] * 22, n, { night: 1 }); g.restore(); box(106, 210, 202, 12, '#8a72ae', 2); box(-1600, 226, 3600, 500, '#33234a'); limb([[-1500, 227], [1900, 227]], '#a8693c', 3);
        person('lady5', 254, 238, { face: -1, k: 1.12, sit: 1, seat: 24, lean: 0.36, nod: 0.62, h1: [28, -34], h2: [20, -22], breath: Math.sin(now * 1.1) * 1 }); const q = Math.sin(now * 0.8) * 0.8; curve('#f4cf7d', 2.4, () => { g.moveTo(240, 172); g.quadraticCurveTo(226 + q, 200, 231 + q, 202); g.quadraticCurveTo(238 + q, 196, 248, 178); }); oval(231 + q, 205, 3.4, 3.8, '#c2413c'); curtain(296, 10, 44, 214, now, { open: 0.6, c: '#6e2a4c', d: '#552040' }); lute(134, 236, 1, 0.3); glow(20, 150, 170, 0.5); });
    },
    /** 地上：睡着的人、首饰、花环 */
    floor({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0.7 }); lens(v, 1, () => { sleeper('lady3', 60, 232, 1.02, now); sleeper('lady4', 196, 234, 1, now + 1, -1); sleeper('lady', 330, 232, 1.04, now + 2); sleeper('lady2', 440, 236, 1, now + 3, -1); jewels(118, 252, 0.85); wreath(196, 254, 1.05); lute(258, 246, 0.95, 0.42); jewels(352, 256, 0.75); wreath(20, 256, 1); limb([[380, 250], [414, 244]], '#e0c48a', 3.6); drum(130, 236, 0.7); glow(200, 90, 240, 0.4); }); dusky(0.4);
    },
    /** 宫殿的大门开了，外面是月光 */
    door({ now, p }) {
      const v = cam(p, now), o = p.open; S.wash(['#16122f', '#2c2050', '#4d3260'], -60, 230); lens(v, 1, () => { for (const x of [-250, -60, 420, 610]) { box(x, -300, 34, 530, '#5d4880'); box(x + 23, -300, 11, 530, '#443363'); box(x - 5, 208, 44, 16, '#a8693c', 2); } flat(224, '#33234a'); if (o > 0.02) { glow(204, 130, 200, 0.6 * o, '196,212,255'); poly([[204 - 60 * o, 226], [204 + 60 * o, 226], [204 + 190 * o, 460], [204 - 190 * o, 460]], `rgba(200,214,255,${0.32 * o})`); } box(130, 10, 148, 220, '#a8693c', 4); box(140, 20, 128, 208, '#8a5a34'); g.save(); g.beginPath(); g.rect(144, 24, 120, 204); g.clip(); S.wash(['#141c4c', '#26367a', '#4a5c9c'], 0, 200); for (let n = 0; n < 18; n++) oval(146 + RN[n] * 116, 28 + RN[n + 20] * 110, 1, 1, '#f0ecff'); oval(226, 62, 12, 12, '#f3eedb'); glow(226, 62, 60, 0.6, '205,218,255'); for (const x of [160, 214, 256]) tree(x, 204, 0.8, '#26485a', '#1f3a4c'); box(100, 200, 220, 40, '#3f4c80'); g.restore(); for (const d of [-1, 1]) { const x = 204 + d * 60, i = x - d * 60 * (1 - 0.86 * o); poly([[x, 24], [i, 24 - o * 9], [i, 228 + o * 10], [x, 228]], '#6a3f3a'); for (let n = 0; n < 5; n++) limb([[x, 44 + n * 40], [i, 44 + n * 40]], '#d8a045', 3); if (o < 0.3) oval(204 + d * 8, 130, 4, 4, '#f0b451'); }
        him(p.lx, now, {}, 176, 242); sleeper('lady4', 326, 246, 0.95, now, -1); });
    },
    /** 院子里叫醒车匿 */
    yard({ now, p, B }) {
      const v = cam(p, now); court2(v, now); lens(v, 1, () => { const w = B.p.wake, go = moving(p, B, 'kx', 2); if (!w) { oval(214, 241, 66, 5, '#5a4a72'); sleeper('chandaka', 214, 240, 1, now, -1); } else { const s = ramp(p.wake, 0.1, 0.9), f = go || p.kx < 100 ? -1 : 1; person('chandaka', p.kx, 242, { face: f, sit: 1 - s, seat: 8, step: go ? now * 6 : null, nod: 0.04 + 0.26 * p.talk, lean: 0.05 - 0.08 * p.talk, h1: p.talk > 0.6 ? [13, -80] : [13, -52], h2: p.talk > 0.6 ? [9, -50] : undefined, breath: Math.sin(now * 1.8) * 0.7 }); } him(p.lx, now, {}, 172, 242); });
    },
    /** 院子里：马牵来，告诉它，上马 */
    mount({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'hx', 2) ? 0.6 : 0, u = p.up; court2(v, now); lens(v, 1, () => { const X = p.hx; person('chandaka', X - 42, 238, { step: go ? now * 5 : null, h1: [26, -66], nod: 0.06 });
        kanthaka(X, 246, 1.08, now, { go, pace: 5, nod: 0.12 + 0.3 * p.hug, night: 1, rein: 1, hand: go ? [-30, -70] : undefined, rider: u > 0.97 ? rider(now, { bright: 1.25 }) : undefined });
        if (u <= 0.97) { const x = lerp(p.lx, X, ramp(u, 0.15, 1)), y = lerp(172, 146, ramp(u, 0, 0.9)) - Math.sin(Math.PI * cl(u)) * 26; oval(p.lx, 246, 26, 5, `rgba(255,226,150,${0.38 * (1 - u)})`); siddhartha(x, y, now, { bright: 1 + 0.25 * u }); }
        if (u > 0.5) glow(X, 150, 150, 0.4 * u, '255,214,140'); });
    },
    /** 从前国王骑着它打仗 */
    battle({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 1) ? 1 : 0; S.sky('dusk', v, now, { sun: [330, 128, 22] }); lens(v, 0.7, () => { flat(210, '#a87a58'); for (let n = 0; n < 40; n++) soldier(-300 + n * 24 + RN[n] * 10, 214 + (n % 3) * 4, 1.4, '#5a3a4a', '#3a2432'); }); lens(v, 1, () => { flat(226, '#b98458'); for (let n = 0; n < 9; n++) { const x = p.x + 130 + n * 24 + RN[n] * 12; soldier(x, 240 + (n % 3) * 6, 2.1, '#6a4a6a', '#4a3048'); } for (let n = 0; n < 5; n++) banner(p.x - 150 - n * 44, 240, 96, n % 2 ? '#c2413c' : '#e9a53f', now); for (let n = 0; n < 12; n++) soldier(p.x - 330 + n * 21, 244 + (n % 2) * 7, 2.2, '#a8402f', '#5a2a24'); kanthaka(p.x, 250, 1.1, now, { go: 1, pace: 9, hand: [14, -84], rider: () => { person('king', 0, 14, { k: 0.9, sit: 1, seat: 18, lean: 0.12, h1: [24, -84], h2: [18, -32] }); S.sword(22, -62, 44, 0.3); } }); for (let n = 0; n < 8; n++) { const u = u1(now * 0.8 + n / 8); oval(p.x - 40 - u * 70, 250 - u * 12, 5 + u * 13, 3 + u * 7, `rgba(240,214,176,${0.45 * (1 - u)})`); } void go; });
    },
    /** 半夜的街 */
    lane({ now, p }) {
      const v = cam(p, now); S.street(v, now, { time: 'late', deck: 0.6, lit: 0, shift: now * 20 }); lens(v, 1, () => { kanthaka(180, 254, 1.05, now, { go: 0.42, pace: 3.6, nod: 0.34, night: 1, hand: [88, -58], rider: rider(now) }); person('chandaka', 290, 256, { step: now * 3.6, nod: 0.06, h2: [-18, -54], h1: [15, -46], lean: 0.06 }); for (let n = 0; n < 4; n++) { const x = 180 + [-24, -12, 24, 34][n]; oval(x, 255, 13, 4, 'rgba(120,196,190,.55)'); } }); dusky(0.45);
    },
    /** 夜叉的手托着马蹄 */
    hooves({ now, p }) {
      const v = cam(p, now); S.wash(['#0b1034', '#171d50', '#2c2f66']); lens(v, 1, () => { glow(200, 0, 330, 0.55, '255,214,140'); const k = 2.5, X = 188, Y = 192, pace = 1.7, go = 0.55, t = now * pace; oval(200, 330, 520, 96, '#26295c');
        kanthaka(X, Y, k, now, { go, pace, nod: 0.3, night: 1, rider: rider(now) });
        const hand = (hx, hy, c, d, dir) => { limb([[hx + dir * 46, 400], [hx + dir * 24, hy + 62], [hx + dir * 3, hy + 20]], d, 14); limb([[hx + dir * 24, hy + 34], [hx + dir * 6, hy + 44]], '#f4cf7d', 6); shape(d, () => { g.moveTo(hx - 21, hy + 1); g.quadraticCurveTo(hx - 17, hy + 23, hx, hy + 24); g.quadraticCurveTo(hx + 17, hy + 23, hx + 21, hy + 1); }); for (let f = 0; f < 4; f++) limb([[hx - 13 + f * 8.6, hy + 15], [hx - 17 + f * 9.4, hy + 1 - (f === 1 || f === 2 ? 3 : 0)]], c, 7); limb([[hx + dir * 15, hy + 13], [hx + dir * 24, hy - 5]], c, 7); };
        [[-25, 2.4, 1], [24, 0.6, 0], [-19, 0, 1], [29, 3.6, 0]].forEach(([ux, ph, back], i) => { const q = Math.sin(t + ph) * go, lift = Math.max(0, Math.cos(t + ph)) * go, hx = X + k * (ux + q * 25 - (back ? -1 : 0) + 2), hy = Y - k * lift * 13 + 5 + (1 - p.a) * 110; hand(hx, hy, ['#5a80ae', '#4a9090', '#6f98c8', '#5fb0a8'][i], ['#476a98', '#3a7a80', '#5a82b2', '#4a9696'][i], i < 2 ? -1 : 1); });
        for (const [x, d, c] of [[56, 1, '#5fb0a8'], [352, -1, '#6f98c8']]) hand(x, 236 + Math.sin(now * 1.3 + x) * 4 + (1 - p.a) * 110, c, '#476a98', -d); }); dusky(0.35);
    },
    gate: cityGate, gateOut: cityGate,
    /** 他留在身后的：睡着的耶输陀罗和小儿子 */
    bed({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'night', lamps: 0.35 }); lens(v, 1, () => { curtain(96, 70, 224, 160, now, { open: 1, c: '#7a3552', d: '#5c2540' }); couch(206, 236, 1.35, '#c97a86', '#8f3b58'); sleeper('yasodhara', 188, 189, 1.06, now); put(190, 176, 1.05, () => S.baby(0, 0, 1, now), 0, -1); limb([[160, 172], [174, 182], [196, 181]], '#b57c55', 5.6); oil(322, 232, 1.1, now); }); dusky(0.55);
    },
    /** 城外回头 */
    outside({ now, p }) {
      const v = cam(p, now), w = p.vow; S.city(v, now, { time: 'late', lit: 0, gateOpen: 1 }); lens(v, 1, () => { kanthaka(152, 270, 1, now, { face: -1, nod: 0.05, night: 1, rider: rider(now, { r: 13 + 2 * w, bright: 1 + 0.6 * w }) }); person('chandaka', 246, 272, { face: -1, nod: 0.2, h1: [14, -48], h2: [10, -44] }); if (w > 0.02) for (let n = 0; n < 14; n++) { const u = u1(n / 14 + now * 0.16), t = RN[n] * TAU; oval(152 + Math.cos(t) * (18 + u * 96), 178 + Math.sin(t) * (12 + u * 62) - u * 20, 2, 2, `rgba(255,236,180,${w * (1 - u)})`); } });
    },
    /** 天神在上面高兴 */
    above({ now, p }) {
      const v = cam(p, now); S.sky('late', v, now, { hills: ['#232c60', '#20264f'], y: 236 }); lens(v, 1, () => { devas(200, 62, p.a, now, 7, 62); devas(200, 112, p.a * 0.8, now + 3, 4, 88); for (let n = 0; n < 26; n++) { const u = u1(RN[n] + now * 0.09); put(-120 + RN[n + 40] * 640 + Math.sin(now + n) * 10, 90 + u * 170, 1, () => oval(0, 0, 4, 2.2, `rgba(${n % 2 ? '255,236,226' : '250,206,214'},${p.a * Math.sin(Math.PI * u)})`), now + n); } flat(250, '#26305c'); kanthaka(200, 256, 0.42, now, { go: 0.5, pace: 6, night: 1, rider: rider(now) }); });
    },
    /** 夜路 → 天边红 */
    gallop({ now, p }) {
      const v = cam(p, now), d = p.dawn, f = p.fast, sh = now * lerp(60, 230, f); S.sky('late', v, now, { hills: null }); fade(d, () => S.sky('dawn', v, now, { hills: null })); if (d > 0.02) lens(v, 0.12, () => S.stars(0.8, now));
      lens(v, 0.25, () => ridge(204, 34, d > 0.5 ? '#6a5a8a' : '#232c60', 0.011, sh * 0.0006)); lens(v, 0.6, () => { flat(206, d > 0.5 ? '#5a4f74' : '#222c56'); for (let n = 0; n < 20; n++) { const x = u1((n * 74 + RN[n] * 40 - sh * 0.4) / 1480) * 1480 - 540; tree(x, 212, 0.6 + RN[n + 9] * 0.3, d > 0.5 ? '#4a4f70' : '#1f3a54', d > 0.5 ? '#3f4464' : '#1a3048'); } });
      lens(v, 1, () => { flat(224, d > 0.5 ? '#7a6a80' : '#2c3a66'); box(-1600, 240, 3600, 26, d > 0.5 ? '#a08a90' : '#5a6a9c'); for (let n = 0; n < 40; n++) { const x = u1((n * 41 - sh) / 1640) * 1640 - 620, y = 230 + RN[n + 7] * 52; limb([[x, y], [x + 16 + 26 * f, y]], `rgba(226,236,255,${0.5 - 0.2 * d})`, 2); }
        if (p.light > 0.02) { for (const [x, w] of [[96, 34], [214, 46], [330, 34]]) { poly([[x - w * 0.3, -60], [x + w * 0.3, -60], [x + w * 1.5, 268], [x - w * 1.5, 268]], `rgba(206,220,255,${0.17 * p.light})`); } devas(214, 18, p.light, now, 5, 66); }
        const b = 0.35 + 0.65 * f; person('chandaka', 76, 258, { step: now * lerp(5, 11, f), lean: 0.16 + 0.12 * f, h1: [24, -54], h2: [-10, -50] }); kanthaka(206, 256, 1.08, now, { go: b, pace: lerp(5, 11, f), nod: 0.05, night: d < 0.5 ? 1 : 0, rider: rider(now, { bright: 1.15 }) }); if (f > 0.3) for (let n = 0; n < 8; n++) { const u = u1(now * 0.9 + n / 8); oval(160 - u * 90, 256 - u * 12, 4 + u * 13, 3 + u * 6, `rgba(226,232,255,${0.32 * (1 - u) * f})`); } });
    },
    /** 天亮时，前面是修行人的林子 */
    wood({ now, p, B }) {
      const v = cam(p, now), go = moving(p, B, 'x', 2) ? 0.45 : 0; S.forest(v, now, { time: 'dawn', deep: 0.3 }); lens(v, 0.6, () => { leafhut(330, 218, 0.9, 0.6); leafhut(396, 220, 0.75); smoke(332, 158, 130, now, 0.6, 7); }); lens(v, 1, () => { kanthaka(p.x, 250, 1.02, now, { go, pace: 4, nod: 0.24, hand: [86, -58], rider: rider(now) }); person('chandaka', p.x + 108, 252, { step: go ? now * 4 : null, h2: [-19, -56], nod: 0.04 }); });
    },
  };
  /** 骑马走在田野边上，后面跟着朋友；dusk 1 是回城 */
  function riding({ now, p }) {
    const v = cam(p, now), sh = now * 46, t = p.dusk > 0.5 ? 'dusk' : 'day'; S.sky(t, v, now, { snow: 1, sun: [320, t === 'day' ? 30 : 130, 18], hills: t === 'day' ? ['#9ab4bc', '#7fa892'] : ['#8a5580', '#6f4872'] });
    lens(v, 0.6, () => { flat(206, t === 'day' ? '#a3bf86' : '#8f7a6a'); for (let n = 0; n < 18; n++) tree(u1((n * 82 + RN[n] * 40 - sh * 0.5) / 1476) * 1476 - 540, 214, 0.55 + RN[n + 9] * 0.3, t === 'day' ? '#5d9a62' : '#6f7a5c', t === 'day' ? '#4a8252' : '#5d684e'); });
    lens(v, 1, () => { flat(224, t === 'day' ? '#8fb274' : '#7f7a56'); box(-1600, 240, 3600, 24, t === 'day' ? '#e0c490' : '#b98f6c'); for (let n = 0; n < 40; n++) { const x = u1((n * 41 - sh) / 1640) * 1640 - 620, y = 230 + RN[n + 7] * 54; limb([[x, y], [x + 3, y - 8]], t === 'day' ? '#6f9a58' : '#6a6a48', 2); } pal('friend2', 6, 250, 0.96, now, 0.6); pal('friend', 96, 254, 0.98, now, 0.6); kanthaka(222, 254, 1.06, now, { go: 0.6, pace: 5, rider: rider(now) }); });
  }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
