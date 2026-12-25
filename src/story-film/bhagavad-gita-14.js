// 《薄伽梵歌》第 14 章，「讲成故事」的写法：是什么把人绑住？三根绳子（金、红、黑）用同一个陶匠、同一间屋子的三个早晨来讲；阿周那认出自己腰上那一根；最后他端出一碗水，给对面跑来的小兵。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  // rg rr rd：阿周那身上金、红、黑三根绳子各有多紧
  field: { ...FIELD, rg: 0, rr: 0, rd: 0, bowl: 0 },
  morning: { ...FIELD, cx: 200, cy: 150, z: 1.1, sit: 0, hold: 1, lean: 0, nod: -0.05, turn: 0, rg: 0, rr: 1, rd: 0, fog: 0 },
  seeds: { cx: 200, cy: 150, z: 1.2, sow: 0, grow: 0, beam: 0 },
  // day 1 清明 2 躁动 3 昏沉；rope 绳子绕上来多少
  room: { cx: 200, cy: 158, z: 1.05, day: 1, rope: 0 },
  watch: { cx: 270, cy: 160, z: 1.2, loose: 0 },
  tug: { cx: 200, cy: 150, z: 0.95 },
  night: { cx: 200, cy: 160, z: 0.85, m: 1 },
  slope: { cx: 200, cy: 176, z: 0.62, me: 0 },
  door: { cx: 205, cy: 166, z: 1.2, cyc: 0, pair: 0 },
  // run 小兵追到车边；pour 倒水；give 递下去；drink 喝；back 牵着马回去
  lad: { ...FIELD, cx: 330, cy: 170, z: 1.1, run: 0, pour: 0, give: 0, drink: 0, back: 0 },
};
export const BEATS = chain(START, [
  ['阿周那的手稳了', 'field', 6, { cx: 184, cy: 176, z: 2.9, palm: 1, nod: 0.42, lean: 0.16 }],
  ['那是什么把他捆成了那样', 'field', 6, { cx: 200, cy: 146, z: 0.8, palm: 0, nod: 0.3 }],
  ['我再讲一讲至高的知识', 'field', 7, { cx: 214, cy: 156, z: 1.65, tell: 1, nod: 0 }],
  ['黑天先讲，人是从哪里来的', 'seeds', 8, { sow: 0.45, beam: 1, cy: 128, z: 1.05 }],
  ['像一片黑沉沉的地', 'seeds', 7, { sow: 1, beam: 0.35, cy: 196, z: 1.7 }],
  ['我是播下种子的父亲', 'seeds', 10, { grow: 1, beam: 0.8, cy: 146, z: 0.95 }],
  ['有人在磨刀', 'field', 8, { cx: 200, cy: 146, z: 0.7, nod: -0.04, lean: 0.04, souls: 1 }],
  ['这三种德都从原质产生', 'field', 6, { cx: 226, cy: 154, z: 1.7, tell: 1, souls: 0 }],
  ['把住在身体里的那一位', 'field', 7, { cx: 164, cy: 172, z: 2.3, tell: 0, rg: 0.7, rr: 0.7, rd: 0.7, nod: 0.3, lean: 0.14 }],
  ['城里有个陶匠', 'room', 7, { cx: 200, cy: 150, z: 0.88 }],
  ['第一个早晨，窗开着', 'room', 8, { cx: 172, cy: 178, z: 1.9 }],
  ['一根绳子就在这时候绕上来', 'room', 7, { cx: 158, cy: 168, z: 1.7, rope: 1 }],
  ['清明也会绑人', 'field', 5, { cx: 172, cy: 150, z: 2.2, nod: -0.02, lean: 0.06, rg: 0, rr: 0, rd: 0 }],
  ['第二个早晨，还是这间屋子', 'room', 8, { day: 2, rope: 0, cx: 215, cy: 154, z: 1 }],
  ['这根绳子是红的', 'room', 6, { rope: 1, cx: 188, cy: 182, z: 2.2 }],
  ['第三个早晨，窗没有打开', 'room', 8, { day: 3, rope: 0, cx: 222, cy: 166, z: 1.15 }],
  ['第三根绳子是黑的', 'room', 7, { rope: 1, cx: 262, cy: 200, z: 1.95 }],
  ['三根都想赢', 'tug', 10, { z: 1.2, cy: 156 }],
  ['怎么知道现在是哪一根', 'night', 6, { m: 0, z: 0.72, cy: 150 }],
  ['窗亮着，门缝也亮着', 'night', 7, { m: 1, z: 1.05, cy: 170 }],
  ['有一晚，灯火在窗子后面跑来跑去', 'night', 7, { m: 2, z: 1.2, cx: 206, cy: 168 }],
  ['有一晚，整间屋子是黑的', 'night', 6, { m: 3, z: 0.95, cx: 200, cy: 160 }],
  ['阿周那想起号角', 'morning', 8, { cx: 190, cy: 142, z: 1.45 }],
  ['然后他看清了，都是亲人', 'morning', 7, { cx: 184, cy: 170, z: 1.9, sit: 1, hold: 0, lean: 0.34, nod: 0.5, rr: 0, rd: 1, fog: 1 }],
  ['黑的那一根到现在还没有松', 'field', 6, { cx: 164, cy: 182, z: 2.7, rd: 0.75, nod: 0.5, lean: 0.24 }],
  ['这里是战场', 'field', 6, { cx: 290, cy: 160, z: 1.05, rd: 0, nod: 0.1, lean: 0.1 }],
  ['清明占上风的时候死去', 'slope', 7, { cx: 408, cy: 82, z: 1.5 }],
  ['在忙碌的人群里再活一次', 'slope', 7, { cx: 216, cy: 184, z: 1.5 }],
  ['就生在愚痴者的胎里', 'slope', 7, { cx: -10, cy: 252, z: 1.45 }],
  ['像同一面山坡上的三个人', 'slope', 8, { cx: 200, cy: 166, z: 0.62 }],
  ['山坡最下面有雾', 'slope', 7, { cx: -10, cy: 246, z: 1.12, me: 1 }],
  ['黑天又讲起了看着的那一位', 'field', 5, { cx: 246, cy: 152, z: 1.8, dusk: 0, tell: 1, nod: 0, lean: 0.1, rd: 0 }],
  ['他站在自己家门口往里看', 'watch', 7, { cx: 244, cy: 160, z: 1.12 }],
  ['金绳一拉，屋里的他就笑', 'watch', 9, { cx: 180, cy: 168, z: 1.5 }],
  ['门口的人看明白了', 'watch', 6, { cx: 306, cy: 158, z: 1.9 }],
  ['绳子松开，掉在地上', 'watch', 8, { cx: 236, cy: 172, z: 1.2, loose: 1 }],
  ['世上真有这样的人吗', 'field', 5, { cx: 192, cy: 156, z: 2, lean: 0.34, nod: -0.1 }],
  ['超越了这三德的人有什么标志', 'field', 6, { cx: 208, cy: 152, z: 1.5, palm: 0.7, lean: 0.16, nod: -0.04 }],
  ['陶匠坐在自己家门口', 'door', 10, { cyc: 1, z: 0.95, cy: 156 }],
  ['他像旁观者那样坐着', 'door', 6, { cyc: 0, z: 2, cx: 214, cy: 180 }],
  ['天黑以前，来了两个人', 'door', 8, { blame: 0, pair: 1, cx: 216, cy: 176, z: 1.35 }],
  ['这样的一碗水，他端不出来', 'field', 8, { cx: 262, cy: 146, z: 0.9, palm: 0, lean: 0.06, nod: 0 }],
  ['跟腰上那根黑的扯了很久', 'field', 7, { cx: 162, cy: 180, z: 2.3, palm: 0, rd: 1, nod: 0.4, lean: 0.3 }],
  ['谁以毫不动摇的虔爱瑜伽侍奉我', 'field', 7, { cx: 216, cy: 158, z: 1.6, rd: 0.7, tell: 1, nod: 0, lean: 0.12 }],
  ['没有一样是他自己的', 'field', 6, { cx: 196, cy: 188, z: 2.6, tell: 0, palm: 1, nod: 0.42, lean: 0.18 }],
  ['因为我是梵的根基', 'field', 7, { cx: 252, cy: 146, z: 2.1, tell: 0, aura: 1 }],
  ['一匹没有人骑的小马', 'lad', 8, { run: 0.45, cx: 392, cy: 180, z: 1.05, nod: -0.05 }],
  ['他追到战车旁边才抓住缰绳', 'lad', 7, { run: 1, cx: 262, cy: 206, z: 1.9, nod: 0.1 }],
  ['看清了车上坐的是谁', 'lad', 7, { cx: 214, cy: 178, z: 1.75, nod: 0.3, lean: 0.2 }],
  ['阿周那也没有动', 'lad', 7, { cx: 200, cy: 150, z: 0.85 }],
  ['倒了满满一碗', 'lad', 8, { cx: 204, cy: 190, z: 2.7, pour: 1, give: 0.6, palm: 1, lean: 0.36, nod: 0.36 }],
  ['两只手捧过去', 'lad', 7, { cx: 222, cy: 206, z: 2.5, pour: 0, give: 1, drink: 1 }],
  ['牵着小马往回走', 'lad', 9, { cx: 330, cy: 184, z: 0.95, back: 1, give: 0, palm: 1, drink: 0, lean: 0.2, nod: -0.02 }],
  ['连名字也不知道', 'lad', 7, { cx: 496, cy: 190, z: 1.8 }],
  ['碗底还剩一点水', 'field', 9, { cx: 184, cy: 178, z: 2.6, bowl: 1, palm: 1, nod: 0.4, lean: 0.16, aura: 0 }],
]);

const G3 = ['#ffd95e', '#b5822a'], R3 = ['#e5472f', '#8a1f1c'], D3 = ['#4a3a6e', '#130c22'];
const hex = (c) => c[0] === 'r' ? c.match(/\d+/g).map(Number) : [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], cl(k)))).join(',')})`; };
/** 三天的颜色之间过渡 */
const tone = (d, a, b, c) => (d <= 2 ? mix(a, b, d - 1) : mix(b, c, d - 2));

const sets = (K) => {
  const { g } = K, MORE = {
    lad: { skin: '#a87048', hair: '#241b20', top: '#7d3340', edge: '#e8d3a0', cloth: '#d9c6a2', shade: '#b8a47e', sash: '#4a2a34' },
    potter: { skin: '#9c6540', hair: '#241b20', top: '#2f8088', edge: '#f0d08a', cloth: '#ead9b4', shade: '#c9b78e', sash: '#c25b3a', turban: '#f1e3c2' },
    foe: { skin: '#a0653f', hair: '#1a151c', top: '#6a2a38', edge: '#d8a86a', cloth: '#54384a', shade: '#40293a', sash: '#a03a34', beard: '#1a151c' },
    friend: { skin: '#a87048', hair: '#241b20', top: '#6f8f4a', edge: '#f0d08a', cloth: '#efe2c4', shade: '#cdbf9c', sash: '#d9913f' },
  };
  const S = gitaStage(K, MORE, 0.8), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, hut, cam, stars, ridge, flat } = S;

  /** 一根绞着的绳子，穿过这些点；tight 0 软 1 绷紧（绷紧时会颤） */
  const rope = (pts, [c, d], w, now = 0, tight = 0) => {
    const go = () => { g.beginPath(); const t = tight * Math.sin(now * 34) * 0.7; g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const [x, y] = pts[i], [u, v] = pts[i + 1], e = i === pts.length - 2; g.quadraticCurveTo(x, y + t, e ? u : (x + u) / 2, e ? v : (y + v) / 2 + t); } if (pts.length === 2) g.lineTo(pts[1][0], pts[1][1]); };
    g.lineCap = g.lineJoin = 'round'; go(); g.strokeStyle = d; g.lineWidth = w; g.stroke(); go(); g.strokeStyle = c; g.lineWidth = w * 0.62; g.stroke();
    g.setLineDash([w * 0.4, w * 0.75]); g.lineCap = 'butt'; go(); g.strokeStyle = d; g.lineWidth = w * 0.62; g.stroke(); g.setLineDash([]);
  };
  /** 绕在身上的几圈，中间 (x, y)，半宽 r */
  const wrap = (x, y, r, col, w, n = 2, a = 1, now = 0, tight = 0) => fade(a, () => { for (let i = 0; i < n; i++) { const v = y + (i - (n - 1) / 2) * w * 1.15; rope([[x - r, v + 2], [x, v + 5], [x + r, v - 2]], col, w, now, tight * 0.4); } });
  /** 阿周那身上的三根绳子：从腰间往后，越过车尾，一直拖到看不见的地方 */
  const bound = (p, now, dx = 0) => {
    if (p.rg + p.rr + p.rd < 0.02) return;
    const st = 1 - p.sit, x0 = 166 + st * 8 - 4 * p.sit + dx, y0 = 214 - lerp(13, 47, st) * 0.92, at = (u) => [x0 + Math.sin(p.lean) * 32 * u, y0 - Math.cos(p.lean) * 32 * u];
    for (const [a, col, u, w, far] of [[p.rg, G3, 0.84, 3.6, 152], [p.rr, R3, 0.52, 4, 178], [p.rd, D3, 0.18, 6.4, 206]]) if (a > 0.02) { const [x, y] = at(u), k = cl(a * 1.4); fade(k, () => { const sag = (1 - a) * 26; rope([[x - 9, y + 1], [132, lerp(y, far, 0.5) + sag * 0.4], [96, far + sag + 6], [40, far + 18 + sag + Math.sin(now * 1.2 + u * 5) * 3], [-120, far + 34], [-520, far + 30]], col, w, now, a > 0.9 ? 0.6 : 0); wrap(x, y, 10.5, col, w, u < 0.3 ? 3 : 2, 1, now); }); }
  };
  /** 一团边上化开的雾 */
  const mist = (x, y, rx, ry, a, c = '206,196,222') => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(1, ry / rx); glow(0, 0, rx, a, c); g.restore(); };
  /** 手里的一碗水，碗口中心 (x, y)；w 水多满 */
  const cup = (x, y, w) => { g.beginPath(); g.moveTo(x - 9, y); g.quadraticCurveTo(x - 7, y + 10, x - 2, y + 10); g.lineTo(x + 2, y + 10); g.quadraticCurveTo(x + 7, y + 10, x + 9, y); g.closePath(); g.fillStyle = '#c2713f'; g.fill(); oval(x, y, 9, 2.6, '#7c4326'); if (w > 0.02) oval(x, y + 0.6 * (1 - w), 8 * lerp(0.5, 1, w), 2.1 * lerp(0.6, 1, w), '#9fd4ea'); };

  /** 碗：底在 (x, y)，h 高；wet 还没烧的泥 */
  const bowl = (x, y, h, c = '#c8743f', d = '#e6a062', rot = 0) => put(x, y, h / 14, () => { g.beginPath(); g.moveTo(-12, -14); g.quadraticCurveTo(-11, -2, -5, 0); g.lineTo(5, 0); g.quadraticCurveTo(11, -2, 12, -14); g.closePath(); g.fillStyle = c; g.fill(); oval(0, -14, 12, 3, d); oval(0, -13.6, 9.6, 2, '#7c4326'); }, rot);
  const clay = (x, y, k, c = '#a9683f') => put(x, y, k, () => { poly([[-15, 0], [-13, -9], [-4, -15], [6, -13], [14, -6], [16, 0]], c); limb([[-7, -8], [1, -11]], 'rgba(255,220,180,.35)', 2); });
  /** 转盘，盘面中心 (190, 206) */
  const wheel = (now, sp) => { poly([[180, 208], [200, 208], [205, 231], [175, 231]], '#5e4236'); oval(190, 210, 35, 7.6, '#4d3429'); oval(190, 206.5, 35, 7.6, '#8f684c'); oval(190, 206, 28, 5.6, '#a47a58'); for (let n = 0; n < 3; n++) { const t = now * sp + (n * TAU) / 3; limb([[190 + Math.cos(t) * 13, 206 + Math.sin(t) * 2.6], [190 + Math.cos(t) * 26, 206 + Math.sin(t) * 5.2]], '#75503a', 1.8); } };

  /** 陶匠的屋子，里面。d：1 清明 2 躁动 3 昏沉（中间的数是过渡）；man 屋里那个人的样子由外面画 */
  function inside(d, now, v) {
    const w1 = cl(1 - Math.abs(d - 1)), w2 = cl(1 - Math.abs(d - 2)), w3 = cl(d - 2);
    wash([tone(d, '#d9a877', '#c4764f', '#2b2440'), tone(d, '#ecc797', '#dc9560', '#3b3150')], -60, 230);
    lens(v, 1, () => {
      for (let n = -9; n < 14; n++) box(n * 70 - 6, -300, 9, 528, tone(d, '#c99463', '#b0643f', '#251e38')); box(-1600, 28, 3600, 12, tone(d, '#8f5f42', '#7d4430', '#1c162c')); box(-1600, -900, 3600, 928, tone(d, '#6e4735', '#603328', '#151022')); for (let n = -9; n < 14; n++) oval(n * 70 + 30, 28, 9, 6, tone(d, '#7a5039', '#6a3829', '#19132a'));
      box(-1600, 228, 3600, 900, tone(d, '#b07a52', '#93543a', '#231b34')); for (let n = 0; n < 26; n++) limb([[-500 + RN[n] * 1400, 240 + RN[n + 30] * 70], [-486 + RN[n] * 1400, 240 + RN[n + 30] * 70]], tone(d, '#a06b46', '#824731', '#1d162c'), 2);
      // 窗
      box(52, 84, 74, 78, tone(d, '#7d4f38', '#6a3728', '#17112a'), 5); { const q = g.createLinearGradient(0, 90, 0, 156); q.addColorStop(0, tone(d, '#8ecbe6', '#e06a3c', '#1b1430')); q.addColorStop(1, tone(d, '#fbeec2', '#ffc163', '#1b1430')); g.fillStyle = q; g.fillRect(58, 90, 62, 66); }
      if (w1 > 0.02) fade(w1, () => { oval(102, 112, 9, 9, '#fff6cf'); poly([[58, 156], [58, 142], [76, 136], [96, 143], [120, 138], [120, 156]], '#6fa568'); });
      if (w2 > 0.02) fade(w2, () => { for (let n = 0; n < 4; n++) { const u = (now * 0.5 + n / 4) % 1; box(58 + u * 54, 134 + (n % 2) * 6, 7, 20, '#8f3b2c', 3); } });
      const sh = w3 * 31; if (sh > 0.5) { box(58, 90, sh, 66, '#4a3a55'); box(120 - sh, 90, sh, 66, '#4a3a55'); for (let n = 1; n < 6; n++) { limb([[58, 90 + n * 11], [58 + sh, 90 + n * 11]], '#372a44', 1.6); limb([[120 - sh, 90 + n * 11], [120, 90 + n * 11]], '#372a44', 1.6); } if (w3 > 0.9) limb([[89, 91], [89, 155]], 'rgba(255,226,150,.85)', 1.4); }
      // 太阳照进来：清明的一片，昏沉时只剩门缝里的一条
      if (w1 > 0.02) { poly([[58, 156], [120, 90], [330, 300], [150, 300]], `rgba(255,244,196,${0.26 * w1})`); poly([[128, 232], [236, 232], [280, 262], [140, 262]], `rgba(255,240,190,${0.5 * w1})`); }
      // 架子
      for (const y of [104, 142]) { box(160, y, 132, 6, tone(d, '#80533a', '#6b3a28', '#1b1530')); for (const x of [170, 280]) poly([[x - 3, y + 6], [x + 3, y + 6], [x, y + 16]], tone(d, '#6d4530', '#5a2f20', '#161026')); }
      const c1 = tone(d, '#c8743f', '#b8582f', '#41314a'), c2 = tone(d, '#eab077', '#e8935a', '#5b4663');
      for (const [x, y] of [[180, 142], [206, 142], [272, 104]]) bowl(x, y, 15, c1, c2);
      if (w2 > 0.02 || w3 > 0.02) fade(Math.max(w2, w3), () => { for (let n = 0; n < 5; n++) { if (n < 4) bowl(168 + n * 26, 104, 15, c1, c2); if (n > 1) bowl(180 + n * 26, 142, 15, c1, c2); if (n !== 2) bowl(168 + n * 26, 92, 13, c1, c2); } });
      // 门
      box(318, 116, 52, 114, tone(d, '#7d4f38', '#6a3728', '#17112a'), 3); { const q = g.createLinearGradient(0, 122, 0, 230); q.addColorStop(0, tone(d, '#a8d6e4', '#ef8a4c', '#2f2647')); q.addColorStop(1, tone(d, '#f6e6b4', '#ffc877', '#3a2f52')); g.fillStyle = q; g.fillRect(323, 122, 42, 108); } if (w3 > 0.02) { box(323, 122, 42 * w3, 108, '#46364f'); for (const y of [146, 200]) limb([[325, y], [323 + 40 * w3, y]], '#33273f', 3); }
      // 泥堆
      clay(92, 232, 1.9, tone(d, '#a9683f', '#94512f', '#4a3c4e')); if (w3 > 0.3) fade(w3, () => { for (const q of [[[76, 228], [84, 216], [82, 208]], [[84, 216], [96, 219], [103, 228]], [[96, 219], [100, 209]]]) limb(q, '#1a1226', 1.8); });
      if (w2 > 0.02) fade(w2, () => { for (const [x, y, r] of [[236, 231, 0], [262, 231, 0], [249, 217, 0], [288, 232, 0.3], [136, 233, 0]]) bowl(x, y, 15, '#b8582f', '#e8935a', r); // 地上也是碗；门口一份凉了的饭
        oval(336, 229, 17, 4.4, '#e9dcc0'); oval(336, 226.5, 11, 4, '#f7f1e2'); oval(342, 226, 4, 2.6, '#7d9a4a'); });
    });
    return { w1, w2, w3 };
  }
  /** 转盘前面坐着的陶匠。fast 手多快，nod 头垂多少，pot 碗多高；返回手腕的位置 */
  function throwing(now, { fast = 1, nod = 0.16, pot = 1, a = 1, lean = 0.2, slump = 0 }) {
    const j = Math.sin(now * fast * 2.4), up = 5 * pot, hx = 34, hy = -31 - up + j * 1.6 * fast + slump * 13;
    fade(a, () => { box(140, 219, 28, 11, '#6b4634', 2); });
    person('potter', 156, 231, { sit: 1, seat: 13, lean, nod, a, h2: [hx - 13 + slump * 3, hy + 2], h1: [hx + 9 - slump * 8 + (fast > 2 ? j * 3 : 0), hy - (fast > 2 ? j * 3 : 0)], breath: Math.sin(now * 1.4) * 0.6 });
    return [156 + hx + 6 - slump * 8, 231 + hy + 1];
  }
  /** 屋里的三根绳子，都从看不见的地方来 */
  const gold = (k, now, t = 0) => fade(k, () => { rope([[152, 206], [132, 190], [118, 150], [104, 60], [96, -240]], G3, 4, now, t); wrap(156, 204, 11, G3, 4, 3, 1, now); });
  const red = (k, now, [x, y], t = 1) => fade(k, () => { rope([[x, y], [x + 40, y - 6], [x + 120, y - 26], [x + 420, y - 84]], R3, 4.6, now, t); wrap(x - 2, y, 4.6, R3, 3.4, 2, 1, now); });
  const dark = (k, now, t = 0) => fade(k, () => { rope([[150, 214], [128, 226], [96, 250], [30, 262], [-400, 300]], D3, 8, now, t); wrap(155, 210, 12, D3, 7, 3, 1, now); });

  function room({ now, p }) {
    const v = cam(p, now), { w1, w2, w3 } = inside(p.day, now, v), k = p.rope;
    lens(v, 1, () => {
      wheel(now, w3 > 0.5 ? 0 : lerp(5, 11, w2));
      if (w3 < 0.98) { const grow = 0.55 + 0.45 * Math.sin(now * 0.7) ** 2; bowl(190, 205, lerp(10 + 9 * grow, 11, w2), '#b06c42', '#cf8f62'); fade(1 - w3, () => { const h = throwing(now, { fast: lerp(0.7, 4.2, w2), nod: lerp(0.12, 0.3, w2), lean: lerp(0.18, 0.32, w2), pot: lerp(grow, 0.5, w2) }); if (w1 > 0.02) { glow(166, 158, 60, 0.45 * w1, '255,240,180'); gold(k * w1, now); } if (w2 > 0.02) { clay(116, 216, 0.6, '#94512f'); red(k * w2, now, h); } }); }
      if (w3 > 0.02) fade(w3, () => {
        bowl(196, 204, 13, '#5c4257', '#7a5a70', 0.5);
        box(226, 226, 124, 6, '#5a4668', 3); box(228, 218, 26, 9, '#77608a', 4); put(338, 219, 1, () => person('potter', 0, 0, { nod: -0.1, breath: Math.sin(now * 0.8) * 1.2, h1: [9, -44], h2: [6, -46] }), -Math.PI / 2);
        const b = Math.sin(now * 0.8) * 1.2;
        // 黑绳子：一圈一圈，像被子
        fade(Math.max(0, k), () => { rope([[256, 222], [236, 234], [190, 246], [110, 244], [40, 262], [-420, 290]], D3, 11, now); for (let n = 0; n < 4; n++) { const x = 262 + n * 19; rope([[x - 5, 231], [x - 4, 208 - b], [x + 6, 205 - b], [x + 10, 231]], D3, 8, now); } });
        for (let n = 0; n < 8; n++) { const u = (now * 0.06 + RN[n]) % 1; oval(150 + RN[n + 10] * 190, 100 + u * 110, 1.2, 1.2, `rgba(210,196,230,${0.35 * Math.sin(Math.PI * u)})`); }
      });
    });
  }

  /** 陶匠家临街的一面。lit(n) 返回第 n 个窗（0 是门）有多亮 */
  // 一间矮矮的泥屋：一扇门，一扇窗
  const WIN = [[122, 154, 38, 76], [222, 152, 52, 40]];
  function front(lit, wall, trim, glowC = '255,214,130') {
    box(84, 128, 232, 102, wall); box(84, 220, 232, 10, trim); for (let n = 0; n < 6; n++) limb([[96 + n * 38, 212 - (n % 3) * 16], [108 + n * 38, 212 - (n % 3) * 16]], trim, 1.4);
    poly([[62, 136], [104, 88], [296, 88], [338, 136]], trim); poly([[62, 136], [338, 136], [334, 144], [66, 144]], '#b08a52'); for (let n = 0; n < 15; n++) limb([[112 + n * 12.6, 92], [76 + n * 17.8, 138]], '#b08a52', 1.6);
    WIN.forEach(([x, y, w, h], n) => { const a = cl(lit(n)); box(x - 4, y - 4, w + 8, h + (n ? 8 : 4), trim, 2); box(x, y, w, h, '#17122a'); if (a > 0.01) { fade(a, () => box(x, y, w, h, '#ffdf94')); glow(x + w / 2, y + h / 2, 62, 0.5 * a, glowC); } if (n) limb([[x + w / 2, y], [x + w / 2, y + h]], trim, 2); });
  }

  return {
    field: (o) => S.field(o, { on: () => { bound(o.p, o.now); if (o.B.p.bowl) cup(197, 184, 0.35); } }),
    /** 从对面追着马跑来的小兵，到车边喝了一碗水，又牵着马回去 */
    lad(o) {
      const { p, now, s, B } = o, going = B.p.back > 0, bk = p.back, gone = B.at.startsWith('连名字');
      S.field(o, { on: () => {
        const run = p.run, moving = (going && !gone) || (run > 0.02 && run < 0.98), x = going ? lerp(238, 520, bk) : lerp(640, 238, run), px = going ? x + 34 : lerp(470, 296, cl(run * 1.25)), f = going ? 1 : -1, y = going ? lerp(270, 256, bk) : lerp(256, 270, run), k = going ? lerp(0.76, 0.6, bk) : lerp(0.6, 0.76, run);
        const hop = moving ? Math.abs(Math.sin(now * (going ? 3 : 9))) * (going ? 1 : 5) : 0;
        put(px, y + 2 - hop, k * 1.02, () => { S.steed(0, 0, 1, now, '#a8683f', '#80492c'); const t = Math.sin(now * 0.8) * 1.4; for (let n = 0; n < 5; n++) limb([[14 + n * 4.4, -55 - n * 5.6 + t * n * 0.2], [7 + n * 4.4, -47 - n * 5.6 + t * n * 0.2]], '#3a2430', 4.4); }, 0, f);
        if (run > 0.95 || going) limb([[x + f * 14, y - 40 * k * 1.1], [px + f * 30 * (going ? 1 : 1) , y - 58 * k]], '#e8d3a0', 1.6);
        const look = gone ? -1 : f, dk = p.drink, g1 = going ? [14, -52] : dk > 0.05 ? [lerp(34, 16, ramp(dk, 0.35, 0.8)), lerp(-94, -84, ramp(dk, 0.35, 0.8))] : p.give > 0.3 ? [34, -94] : [10, -46];
        person('lad', x, y, { k, face: look, step: moving && !gone ? now * (going ? 5 : 12) : null, lean: run > 0.9 && B.at.startsWith('他追到') ? 0.45 : moving && !going ? 0.24 : 0, nod: going ? 0.05 : dk > 0.5 ? -0.25 : -0.12, h1: g1, h2: going ? [10, -46] : [g1[0] - 6, g1[1] + 6], breath: Math.sin(now * 5) * (run > 0.9 && !going ? 1.3 : 0.4) });
        // 碗：先在阿周那手里，再到小兵手里
        if (p.pour > 0.05 || p.give > 0.05) { const u = B.p.drink ? ramp(s, 0.4, 1.6) : 0, [a, b] = [lerp(198, x + f * g1[0] * k - 2, u), lerp(186, y + g1[1] * k - 2, u)]; cup(a, b, p.pour > 0.05 ? ramp(s, 1.4, 4) : 1 - 0.8 * ramp(p.drink, 0.5, 1)); if (B.p.pour) { const h = ramp(s, 0.5, 1.3) * (1 - ramp(s, 4.3, 5.2)); fade(h, () => { limb([[177, 170], [194, 176], [209, 161]], '#b67a50', 6.4); }); if (h > 0.02) fade(h, () => put(212, 158, 1, () => { oval(0, 0, 12, 8, '#8a5a3c', 0.7); limb([[-7, 7], [-11, 12]], '#6a4030', 4); oval(-2, 4, 4, 3.6, '#a86e47'); })); if (s > 1.2 && s < 4.2) limb([[201, 170], [199, 184]], '#bfe6f2', 2.4); } }
        if (going) cup(196, 185, 0.2);
      } });
    },
    /** 今天早上（回想）：站着，握着弓；看清对面的脸，坐倒了 */
    morning(o) {
      const { p, now } = o; S.field(o, { on: () => bound(p, now) });
      const v = cam(p, now); lens(v, 1, () => { if (p.sit < 0.5) for (const x of [-10, 402]) for (let n = 0; n < 3; n++) { const u = (now * 0.45 + n / 3) % 1; limb([[x + (x < 200 ? 1 : -1) * (10 + u * 60), 150 - u * 8], [x + (x < 200 ? 1 : -1) * (20 + u * 66), 146 - u * 10]], `rgba(255,232,180,${0.6 * (1 - u)})`, 3); }
        for (let n = 0; n < 9; n++) { const t = now * 0.25 + n * 1.7; mist(184 + Math.cos(t) * 46, 160 + Math.sin(t * 1.3) * 26, 74, 24, 0.42 * p.fog); } });
      const q = g.createRadialGradient(200, 140, 90, 200, 140, 300); q.addColorStop(0, 'rgba(255,236,200,.1)'); q.addColorStop(1, 'rgba(255,232,196,.62)'); g.fillStyle = q; g.fillRect(-1300, -800, 3000, 2000);
    },
    /** 黑沉沉的地：光的种子落进去，长出各样的生命 */
    seeds({ now, p }) {
      const v = cam(p, now); wash(['#0a0d2a', '#18205a', '#3b3c82']); lens(v, 0.2, () => stars(0.9, now)); lens(v, 0.4, () => ridge(186, 26, '#1f2456', 0.012, 2));
      const AT = [[64, 26], [132, 40], [196, 24], [262, 42], [334, 30], [404, 34], [0, 36], [-70, 30], [470, 28], [98, 62], [232, 66], [300, 62]];
      lens(v, 1, () => {
        glow(200, -40, 250, 0.75 * p.beam, '130,186,255'); glow(200, -40, 90, 0.8 * p.beam, '236,246,255'); poly([[176, -60], [224, -60], [430, 176], [-30, 176]], `rgba(180,214,255,${0.1 * p.beam})`);
        const top = (x) => 172 + Math.sin(x * 0.021) * 5; const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 24) q.push([x, top(x)]); q.push([1900, 900]); poly(q, '#1d1630'); for (let n = 0; n < 60; n++) oval(-420 + RN[n] * 1240, 186 + RN[n + 70] * 120, 2 + RN[n + 9] * 3, 1.6, '#2a2040');
        const G = p.grow, col = mix('#2a2145', '#3f7a58', G), rim = []; for (let x = -1500; x <= 1900; x += 24) rim.push([x, top(x)]); limb(rim, col, 4 + 5 * G);
        AT.forEach(([x, d], n) => { const u = cl(p.sow * 1.7 - RN[n + 33] * 0.7), y = lerp(-40, top(x) + d, u * u), sx = lerp(200, x, u); if (u <= 0.01) return; const a = 1 - 0.55 * G; if (u < 0.99) limb([[lerp(200, x, cl(u - 0.07)), y - 24], [sx, y]], 'rgba(255,232,170,.5)', 2); glow(sx, y, 24, 0.85 * a); oval(sx, y, 3.4, 5, `rgba(255,240,190,${a})`); if (G > 0.02 && n < 9) { const h = d * cl(G * 2.4); limb([[x, y - 4], [x + Math.sin(now + n) * 2, y - h * 0.5], [x, y - h]], '#8fce9a', 2.4); } });
        const up = (x, f, o = 0) => { const k = ramp(G, 0.3 + o, 0.62 + o); if (k > 0.01) { g.save(); g.beginPath(); g.rect(x - 90, -300, 180, 300 + top(x) + 1); g.clip(); put(x, top(x) + 1 + (1 - k) * 84, 1, f); g.restore(); } };
        up(132, () => { const c = '#8c86a6'; for (const u of [-18, -7, 10, 19]) limb([[u, -20], [u, -3]], u === -7 || u === 10 ? '#746e90' : c, 9); oval(0, -32, 28, 18, c); oval(27, -38, 13, 13, c); limb([[36, -36], [43, -22], [40, -8 + Math.sin(now * 1.6) * 2]], c, 6); oval(20, -38, 8, 11, '#746e90'); limb([[36, -28], [46, -25]], '#f6eeda', 2.6); });
        up(204, () => person('woman', 0, 0, { k: 0.72, h1: [18, -42] }), 0.1); up(232, () => person('child', 0, 0, { k: 0.5, face: -1, h1: [16, -56] }), 0.14); up(64, () => tree(0, 0, 0.75), 0); up(404, () => person('farmer', 0, 0, { k: 0.74, face: -1 }), 0.16); up(0, () => person('man', 0, 0, { k: 0.74 }), 0.12); up(470, () => tree(0, 0, 0.95), 0.04); up(-70, () => tree(0, 0, 1.05), 0.06);
        const w = ramp(G, 0.35, 0.6); if (w > 0.01) { oval(314, 176, 46 * w, 8 * w, '#3f78b0'); oval(314, 175, 38 * w, 5.4 * w, '#69a2d2'); const u = (now * 0.42) % 1; if (u < 0.6 && w > 0.9) { const t = u / 0.6, x = 290 + t * 48, y = 176 - Math.sin(Math.PI * t) * 38; put(x, y, 1, () => { oval(0, 0, 10, 4.6, '#f0a45a'); poly([[-8, 0], [-17, -6], [-17, 6]], '#e07f3e'); }, -0.9 + t * 1.8); } }
        const f = ramp(G, 0.45, 0.8); if (f > 0.01) for (let n = 0; n < 5; n++) { const x = 60 + n * 42 + f * 60 + Math.sin(now * 0.4 + n) * 8, y = lerp(150, 44 + (n % 2) * 14, f), b = Math.sin(now * 7 + n) * 6; fade(f, () => { limb([[x - 10, y - b], [x, y], [x + 10, y - b]], '#f4ead6', 2.8); oval(x + 1, y + 1, 5, 2.4, '#f4ead6'); }); }
      });
    },
    room,
    /** 站在自己家门口，看着屋里的自己被三根绳子拉来拉去 */
    watch({ s, now, p, B }) {
      const v = cam(p, now); inside(1, now, v);
      const run = B.at.startsWith('金绳'), T = run ? s : 0, k1 = run ? 1 - ramp(T, 2.6, 3.2) : 0.5, k2 = run ? ramp(T, 2.6, 3.2) * (1 - ramp(T, 5.4, 6)) : 0.4, k3 = run ? ramp(T, 5.4, 6.2) : 0.4, L0 = p.loose, on = 1 - ramp(L0, 0, 0.35);
      lens(v, 1, () => {
        wheel(now, L0 > 0.3 ? 1 : lerp(4, 11, k2)); bowl(190, 205, 15, '#b06c42', '#cf8f62');
        const busy = run && k2 > 0.5, h = throwing(now, { fast: busy ? 4.4 : 0.7, nod: run ? 0.1 - 0.34 * k1 + 0.2 * k2 + 0.75 * k3 : 0.2, lean: run ? 0.1 + 0.16 * k2 + 0.3 * k3 : 0.2, slump: run ? k3 : 0, a: 1 - 0.75 * ramp(L0, 0.5, 1) });
        if (on > 0.01) { if (run && k1 > 0.02) glow(160, 156, 70, 0.5 * k1, '255,240,180'); dark(on * (0.5 + 0.5 * k3), now, k3); gold(on * (0.5 + 0.5 * k1), now, k1); red(on * (0.5 + 0.5 * k2), now, h, k2); }
        const dn = ramp(L0, 0.2, 0.7); if (dn > 0.01) { const y = (t) => lerp(t, 0, dn); fade(dn, () => { rope([[96, 238 - y(120)], [128, 246 - y(60)], [160, 238 - y(40)], [196, 246 - y(30)], [214, 240]], G3, 4.4, now); rope([[178, 250 - y(60)], [214, 240 - y(40)], [252, 252 - y(40)], [292, 244 - y(80)]], R3, 5, now); rope([[80, 256 - y(50)], [130, 264 - y(20)], [186, 256 - y(20)], [236, 266]], D3, 8, now); }); }
        glow(342, 172, 80, 0.45 + 0.45 * L0, '255,246,214'); person('potter', 340, 231, { k: 1.02, face: -1, h1: [18, -58], h2: [-4, -40], nod: 0.04, breath: Math.sin(now * 1.1) * 0.5 }); limb([[321, 116], [321, 230]], '#6d4430', 6);
      });
    },
    /** 三根绳子抢一个人 */
    tug({ s, now, p }) {
      const v = cam(p, now), t = s / 10 * 3, w = (n) => ramp(t, n, n + 0.22) * (n === 2 ? 1 : 1 - ramp(t, n + 1, n + 1.22)), a = Math.max(w(0), 0), b = w(1), c = w(2);
      wash([mix(mix('#3a3358', '#8a6a3a', a), '#6a2a2a', b * 0.9), mix(mix('#5a4a6a', '#e0b368', a), '#b0503a', b * 0.9)]); if (c > 0) { g.fillStyle = `rgba(16,10,30,${0.5 * c})`; g.fillRect(-1600, -900, 3600, 2200); }
      lens(v, 1, () => {
        flat(230, '#4a3646'); oval(200, 232, 70, 7, 'rgba(20,10,24,.35)');
        const x = 200 - 16 * a + 24 * b - 10 * c, lean = -0.12 * a + 0.34 * b + 0.5 * c, sit = c * 0.85, hy = 231 - lerp(47, 14, sit) - 6, sy = hy - Math.cos(lean) * 26, sx = x + Math.sin(lean) * 26;
        const h = [x + lerp(26, 38, b), sy + lerp(14, -2, b) + c * 10];
        rope([[x - 6, hy + 5], [x - 50, lerp(262, 244, c)], [x - 130, lerp(272, 262, c)], [-300, 292]], D3, 9, now, c);
        glow(sx, sy, 80, 0.6 * a, '255,236,170');
        person('potter', x, 231, { k: 1.05, sit, seat: 14, lean, nod: -0.16 * a + 0.1 * b + 0.6 * c, h1: [(h[0] - x) / 1.05, (h[1] - 231) / 1.05], h2: c > 0.5 ? [14, -22] : [-8, -42], step: b > 0.5 && c < 0.1 ? now * 7 : null });
        rope([[sx - 6, sy + 6], [sx - 44, lerp(170, 116, a)], [sx - 80, lerp(150, 40, a)], [sx - 130, -160]], G3, 4.6, now, a); wrap(sx, sy + 7, 11.5, G3, 4.4, 2, 1, now);
        rope([[h[0], h[1]], [h[0] + 60, lerp(226, h[1] - 6, b)], [h[0] + 130, lerp(222, h[1] - 14, b)], [700, 90]], R3, 5, now, b); wrap(h[0] - 2, h[1], 4.8, R3, 3.8, 2, 1, now); wrap(x + Math.sin(lean) * 5, hy, 12, D3, 7.4, 2, 1, now);
      });
    },
    /** 夜里的街，陶匠的屋子：全亮、灯火乱跑、全黑 */
    night({ now, p }) {
      const v = cam(p, now), m = p.m, w = (n) => cl(1 - Math.abs(m - n)), run = (now * 1.7) % 2;
      wash(['#0d0f2c', '#1e2050', '#40396e']); lens(v, 0.15, () => { stars(0.9 - 0.5 * w(3), now); }); lens(v, 0.45, () => { ridge(214, 40, '#1f1c42', 0.012, 3); });
      lens(v, 1, () => {
        flat(228, '#2c2442'); for (const [x, k] of [[-150, 1.5], [-40, 1.2], [470, 1.3], [590, 1.6]]) hut(x, 230, k, 0.35 + 0.1 * Math.sin(x));
        const lit = (n) => 0.14 * w(0) + w(1) + w(2) * (0.3 + 0.95 * cl(1.15 - Math.min(Math.abs(run - n), 2 - Math.abs(run - n)) * 1.1));
        if (w(1) > 0.02) glow(208, 160, 230, 0.55 * w(1), '255,220,150');
        front(lit, mix('#5a4468', '#a8744f', w(1) * 0.8 + w(2) * 0.4), mix('#3a2c4c', '#6e4636', w(1) * 0.8 + w(2) * 0.4));
        if (w(1) > 0.02) { poly([[122, 230], [160, 230], [194, 290], [76, 290]], `rgba(255,222,140,${0.4 * w(1)})`); for (const [x, y, ww, h] of WIN.slice(1)) poly([[x, y + h], [x + ww, y + h], [x + ww + 16, y + h + 40], [x - 16, y + h + 40]], `rgba(255,226,150,${0.16 * w(1)})`); fade(w(1), () => put(141, 230, 0.7, () => person('potter', 0, 0, { h1: [14, -40] }))); }
        // 窗后面跑来跑去的人影
        if (w(2) > 0.05) fade(w(2), () => { for (const n of [1]) { const [x, y, ww, h] = WIN[n]; g.save(); g.beginPath(); g.rect(x, y, ww, h); g.clip(); const u = ((now * 1.5 + n * 0.37) % 1) * (ww + 30) - 15; oval(x + u, y + 12, 6, 7, '#3b1f22'); box(x + u - 8, y + 18, 16, 24, '#3b1f22', 5); limb([[x + u + 4, y + 22], [x + u + 14, y + 12]], '#3b1f22', 4); g.restore(); } });
        if (w(3) > 0.02) for (let n = 0; n < 7; n++) mist(-60 + ((n * 97 + now * 9) % 560), 204 + (n % 4) * 14, 130, 24, 0.34 * w(3), '120,112,160');
      });
    },
    /** 一面山坡：往上，停在中间，往下 */
    slope({ now, p }) {
      const v = cam(p, now); wash(['#3c3f7c', '#8a6a98', '#f0b48a']); lens(v, 0.15, () => { stars(0.25, now); }); lens(v, 0.35, () => ridge(230, 40, '#7a5a8a', 0.01, 2));
      lens(v, 1, () => {
        const P = [[-260, 330], [-120, 306], [-30, 286], [40, 266], [110, 232], [150, 212], [290, 206], [330, 176], [370, 140], [420, 112], [560, 104]], y = (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0]) return lerp(P[i - 1][1], P[i][1], cl((x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]))); return 104; };
        glow(470, 60, 210, 0.95, '255,248,214'); poly([[-1600, 420], ...P, [1900, 96], [1900, 1200], [-1600, 1200]], '#4d6a5c'); { const q = g.createLinearGradient(0, 200, 0, 340); q.addColorStop(0, 'rgba(34,26,58,0)'); q.addColorStop(1, 'rgba(34,26,58,.92)'); g.fillStyle = q; g.beginPath(); g.moveTo(-1600, 420); for (const [a, b] of P) g.lineTo(a, b); g.lineTo(1900, 96); g.lineTo(1900, 1200); g.lineTo(-1600, 1200); g.fill(); }
        limb(P.map(([a, b]) => [a, b + 3]), '#e8c890', 7);
        // 山顶：干净、亮
        glow(500, 84, 80, 0.9, '255,252,230'); for (const [w, x, f] of [['elder', 474, 1], ['priest', 512, -1], ['monk', 548, -1]]) person(w, x, y(x) + 2, { k: 0.56, face: f, sit: 1, seat: 9, legs: 'cross', breath: Math.sin(now + x) * 0.4 }); for (let n = 0; n < 6; n++) { const x = 396 + n * 13; limb([[x, y(x) + 14], [x, y(x) + 8]], '#5f9a6a', 1.6); oval(x, y(x) + 6, 3.4, 2.4, '#fff'); }
        // 中间：赶集一样的人
        hut(170, 208, 0.62, 0.7); hut(272, 206, 0.7, 0.7); for (let n = 0; n < 6; n++) { const u = (now * 0.11 + n / 6) % 1, d = n % 2 ? 1 : -1, x = d > 0 ? lerp(156, 286, u) : lerp(286, 156, u), a = cl(Math.min(u, 1 - u) * 8), k = 0.4; person(['farmer', 'woman2', 'smith', 'man', 'friend', 'woman'][n], x, y(x) + 5 + (n % 3) * 3, { k, face: d, step: now * 7 + n, h1: [18, -56], h2: [12, -54], a }); fade(a, () => box(x + d * 7 - 5, y(x) - 25 + (n % 3) * 3, 10, 7, ['#c25b3a', '#e0b060', '#7a9ac0'][n % 3], 2)); }
        // 三个陶匠，各拖着自己的绳子
        const one = (x, d, k, col, w, o) => { const yy = y(x) + 5; rope([[x - d * 4, yy - 30 * k * 1.7], [x - d * 22, yy - 26 * k], [x - d * 46, y(x - d * 46) + 2], [x - d * 84, y(x - d * 84) + 6]], col, w, now); person('potter', x, yy, { k, face: d, step: now * 3.4, ...o }); wrap(x, yy - 52 * k, 10.5 * k, col, w, 2, 1, now); };
        const ux = 392 + 26 * Math.sin(now * 0.22) ** 2; one(ux, 1, 0.56, G3, 2.6, { nod: -0.18, lean: 0.06, rim: 0.7, rimC: '255,240,190' });
        const mx = 218 + Math.sin(now * 0.5) * 26; one(mx, Math.cos(now * 0.5) > 0 ? 1 : -1, 0.56, R3, 2.8, { lean: 0.22, step: now * 8, h1: [30, -50] });
        const dx = 34 - 30 * Math.sin(now * 0.14) ** 2; one(dx, -1, 0.56, D3, 4.6, { lean: 0.3, nod: 0.5 });
        if (p.me > 0.02) person('arjuna', 96, y(96) + 6, { k: 0.6, face: -1, a: p.me, nod: 0.1, h1: [8, -40] });
        for (const [x, k] of [[-74, 0.62], [-128, 0.74], [-190, 0.7]]) { put(x, y(x) + 6, k, () => { box(-28, -32, 56, 32, '#3a2f50'); poly([[-38, -30], [0, -58], [38, -30]], '#2a2140'); box(-8, -22, 16, 22, '#17112a'); }); }
        for (let n = 0; n < 12; n++) mist(-330 + ((n * 97 + now * 6) % 400), 262 + (n % 4) * 22, 110, 26, 0.5, '150,140,184');
      });
    },
    /** 坐在门口的人。一天的天气、别人放下的东西、夸他骂他的人、两碗水，都从他面前过 */
    door({ s, now, p, B }) {
      const v = cam(p, now), c = p.cyc, T = B.p.cyc ? s : 99, noon = ramp(T, 3, 4.2) * (1 - ramp(T, 6.2, 7.4)) * c, fog = ramp(T, 6.4, 8.2) * c, morn = (1 - ramp(T, 3, 4.2)) * c;
      const eve = p.pair; wash([mix(mix('#6fa6cc', '#d9a05a', noon), '#6a4a80', eve), mix(mix('#f7e2b0', '#e8bd80', noon), '#f0a070', eve)]);
      lens(v, 0.3, () => { if (morn > 0.01) { glow(300, 60, 200, morn, '255,250,220'); } oval(330 - 40 * noon, lerp(74, 30, noon), 20, 20, `rgba(255,248,214,${1 - fog})`); ridge(200, 26, mix('#9ab09a', '#8a6a90', eve), 0.012, 2); });
      lens(v, 1, () => {
        flat(228, mix('#c79a68', '#8f6060', eve)); for (const [x, k] of [[-110, 1.5], [470, 1.4], [600, 1.7]]) hut(x, 230, k, eve * 0.8); tree(400, 232, 1.2, '#5a8f5c', '#477a4c');
        front((n) => 0.1 + 0.6 * eve * (n % 2), mix('#d29c6a', '#a8705a', eve), mix('#8f5d40', '#6e4440', eve));
        if (morn > 0.01) poly([[420, -60], [600, -60], [250, 300], [-60, 300]], `rgba(255,250,216,${0.36 * morn})`);
        // 中午的街：来来往往，灰尘
        if (noon > 0.01) fade(noon, () => { for (let n = 0; n < 5; n++) { const u = (now * 0.16 + n / 5) % 1, d = n % 2 ? 1 : -1, x = d > 0 ? lerp(-70, 480, u) : lerp(480, -70, u); person(['farmer', 'woman2', 'smith', 'man', 'woman'][n], x, 252 + (n % 2) * 8, { k: 0.96, face: d, step: now * 6 + n, h1: [20, -54] }); } });
        // 他坐的石台，脚边松开的绳子
        box(184, 214, 62, 16, '#a58a78', 3); box(184, 214, 62, 4, '#c4aa94', 2);
        rope([[166, 236], [182, 243], [204, 235], [224, 243], [238, 237]], G3, 3.6, now); rope([[190, 247], [214, 239], [240, 248], [262, 241]], R3, 4, now); rope([[150, 246], [172, 252], [196, 247], [218, 254]], D3, 6, now);
        const pr = p.pair, gv = ramp(pr, 0.35, 0.95); glow(214, 176, 62, 0.35, '255,248,220');
        person('potter', 214, 214, { sit: 1, seat: 10, legs: 'cross', nod: 0.02, breath: Math.sin(now * 0.9) * 0.4, h1: pr > 0.05 ? [lerp(17, 37, gv), lerp(-21, -40, gv)] : [16, -18], h2: pr > 0.05 ? [lerp(12, -34, gv), lerp(-18, -40, gv)] : [-8, -17] });
        if (pr > 0.02) { person('friend', 146, 233, { a: ramp(pr, 0, 0.35), face: 1, h1: [lerp(16, 30, gv), -56], h2: [lerp(14, 26, gv), -52], lean: 0.08 }); person('foe', 284, 233, { a: ramp(pr, 0, 0.35), face: -1, h1: [lerp(8, 30, gv), lerp(-40, -56, gv)], h2: [-10, -46], lean: 0.02 }); for (const x of [180, 252]) { fade(ramp(pr, 0.1, 0.4), () => { bowl(lerp(x < 200 ? 208 : 226, x, gv), lerp(196, 180, gv), 10, '#c8743f', '#e6a062'); oval(lerp(x < 200 ? 208 : 226, x, gv), lerp(196, 180, gv) - 9.8, 6.6, 1.5, '#9fd4ea'); }); } }
        if (noon > 0.01) for (let n = 0; n < 10; n++) { const u = (RN[n] + now * 0.09) % 1; mist(-120 + u * 660, 240 - RN[n + 20] * 80, 74 + RN[n + 40] * 40, 24 + RN[n + 5] * 14, 0.7 * noon * Math.sin(Math.PI * u), '226,184,128'); }
        if (fog > 0.01) { for (let n = 0; n < 20; n++) mist(-240 + ((n * 83 + now * 10) % 880), 92 + (n % 6) * 30, 170, 46, 0.5 * fog, '208,206,222'); }
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
