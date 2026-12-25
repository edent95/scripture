// 《薄伽梵歌》第 15 章，「讲成故事」的写法：阿周那闭上眼，走进一棵倒着长的树，在枝条里迷路，拿起斧头才发现自己一只手还抓着嫩枝；最后剩一根，那一头是他的老师，他松不开。
// 树是这一章的主角：根在天上（y -330 以上），树干垂下来，枝叶一直伸到地面（y 232）。镜头沿着树走。
import { TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD,
  tree: { cx: 200, cy: -430, z: 0.9, walk: 0, big: 0, bare: 0, axe: 0 },
  shoot: { cx: 200, cy: 130, z: 1, hold: 0, sap: 0 },
  maze: { u: 0.02, cx: 520, cy: 110, z: 1.35, free: 0, back: 0, shut: 0 },
  cut: { cx: 200, cy: 150, z: 1.1, let: 0, grip: 0, swing: 0, crack: 0, peek: 0, flow: 0 },
  beyond: { cx: 120, cy: 150, z: 1.3, touch: 0, step: 0 },
  village: { cx: 125, cy: 168, z: 1.25, gone: 0, w: 0, trail: 0 },
  seers: { cx: 110, cy: 160, z: 1.5 },
  farm: { cx: 130, cy: 170, z: 1.1, grow: 0.25, warm: 0, root: 0 },
  memory: { cx: 210, cy: 150, z: 1.1, mist: 0.15 },
  forge: { cx: 190, cy: 160, z: 1.15 },
  worlds: { cx: 200, cy: 170, z: 1.05, all: 0 },
  last: { cx: 90, cy: 165, z: 1.4, pull: 0 },
};
export const BEATS = chain(START, [
  ['两支军队还在等', 'field', 6, { z: 0.74, cx: 200, cy: 146, lean: 0.2, nod: 0.3 }],
  ['绳子的另一头，拴在哪里', 'field', 5, { cx: 180, cy: 162, z: 2.1, nod: 0.3 }],
  ['黑天抬起手，往上指了指', 'field', 6, { cx: 232, cy: 120, z: 1.5, tell: 1, nod: -0.25, lean: 0 }],
  ['没有一棵是倒着长的', 'field', 6, { cx: 172, cy: 146, z: 3, tell: 0, nod: 0.22, lean: 0.06 }],
  ['他看见了。根在天上', 'tree', 9, { cy: 40, z: 0.9 }],
  ['他朝树下走过去', 'tree', 8, { cy: -118, z: 0.4, walk: 1 }],
  ['风一吹，满树的叶子都响了', 'tree', 8, { cy: 30, cx: 150, z: 1.25, big: 1 }],
  ['有些根又垂下来', 'tree', 7, { cx: 440, cy: 196, z: 1.5, big: 0 }],
  ['阿周那手边就有一枝', 'shoot', 7, { cx: 200, cy: 130, z: 1.05 }],
  ['他伸手抓住了它', 'shoot', 7, { cx: 206, cy: 118, z: 2, hold: 1, sap: 1 }],
  ['他拉着那一枝，往树里面走', 'maze', 7, { u: 0.2, z: 1.35 }],
  ['他往上爬，枝条往上长', 'maze', 8, { u: 0.66, z: 1.1 }],
  ['走了多久', 'maze', 6, { u: 0.7, back: 1, shut: 1, z: 1.7 }],
  ['看不到它的终点、起点', 'maze', 8, { free: 1, cx: 560, cy: 110, z: 0.46 }],
  ['阿周那停下来', 'maze', 6, { free: 0, back: 0, z: 2.1 }],
  ['用不执着这把锋利的斧头', 'cut', 6, { cx: 214, cy: 190, z: 2.2 }],
  ['一把斧头就靠在树干上', 'cut', 6, { cx: 186, cy: 168, z: 1.5, grip: 1 }],
  ['斧头很重，要用两只手', 'cut', 6, { cx: 122, cy: 126, z: 3 }],
  ['他松开了手', 'cut', 5, { cx: 128, cy: 118, z: 2.1, let: 1 }],
  ['他握紧斧柄', 'cut', 8, { cx: 190, cy: 140, z: 1.2, swing: 1 }],
  ['树干上裂开了一道口子', 'cut', 6, { cx: 236, cy: 156, z: 1.9, crack: 1 }],
  ['然后去寻找那个地方', 'cut', 8, { cx: 230, cy: 62, z: 0.74, flow: 1 }],
  ['阿周那弯下腰', 'cut', 6, { cx: 226, cy: 158, z: 2.1, flow: 0.3, peek: 1 }],
  ['地上连一个影子也没有', 'beyond', 7, { cx: 300, cy: 150, z: 0.8 }],
  ['他把头上的冠摘下来', 'beyond', 8, { cx: 208, cy: 172, z: 1.6 }],
  ['一个笑得直不起腰', 'beyond', 8, { cx: 455, cy: 168, z: 1.45 }],
  ['阿周那摸了摸自己头上的冠', 'beyond', 6, { cx: 48, cy: 142, z: 2.4, touch: 1 }],
  ['他往前迈了一步', 'beyond', 7, { cx: 215, cy: 140, z: 0.72, touch: 0, step: 1 }],
  ['他睁开眼，旗还在头顶上响', 'field', 5, { cx: 176, cy: 108, z: 1.45, nod: -0.1 }],
  ['成为个体生命的', 'field', 6, { cx: 256, cy: 150, z: 2.1, nod: 0, tell: 1, aura: 0.7 }],
  ['每一个活着的人身上', 'field', 7, { cx: 200, cy: 148, z: 0.86, tell: 0, aura: 0, souls: 1 }],
  ['傍晚，一个老人坐在家门口', 'village', 7, { cx: 135, cy: 168, z: 1.4 }],
  ['起风了。花还在枝上', 'village', 7, { cx: 188, cy: 172, z: 1.6, gone: 1, w: 0.2 }],
  ['就像风把香气从花丛中带走', 'village', 7, { cx: 450, cy: 130, z: 1.6, w: 0.5 }],
  ['一个孩子哭出了第一声', 'village', 7, { cx: 775, cy: 172, z: 1.75, w: 1 }],
  ['这一家低着头哭', 'village', 7, { cx: 455, cy: 84, z: 0.5, trail: 1 }],
  ['努力修行的人静静坐着', 'seers', 10, { cx: 390, z: 1.4 }],
  ['阿周那把手按在胸口', 'field', 6, { cx: 172, cy: 160, z: 2.6, chest: 1, nod: 0.42, lean: 0.2 }],
  ['太阳已经升高了', 'field', 7, { cx: 292, cy: 122, z: 1.05, chest: 0, near: 1, tell: 1, nod: -0.05, lean: 0.05 }],
  ['我进入大地，用我的力量', 'farm', 7, { cx: 130, cy: 262, z: 1.3, root: 1 }],
  ['夜里，月亮照着田', 'farm', 8, { cx: 130, cy: 128, z: 0.95, grow: 1 }],
  ['一家人正在吃饭', 'farm', 7, { cx: 545, cy: 178, z: 1.55, warm: 1 }],
  ['太阳那么远，一口饭这么近', 'farm', 6, { cx: 504, cy: 196, z: 3 }],
  ['我住在每个人的心中', 'field', 6, { cx: 184, cy: 158, z: 2.3, tell: 1, spark: 1 }],
  ['阿周那想起一个早晨', 'memory', 8, { cx: 190, cy: 160, z: 1.7, mist: 0.2 }],
  ['只有一片白', 'memory', 6, { cx: 200, cy: 140, z: 0.8, mist: 1 }],
  ['那位老师，现在就站在', 'field', 7, { cx: 452, cy: 168, z: 2.3 }],
  ['世上有两种原人', 'field', 5, { cx: 258, cy: 156, z: 1.9, tell: 1, nod: 0.05 }],
  ['铁锤落下来，火星飞得满屋都是', 'forge', 6, { cx: 190, cy: 150, z: 1.3 }],
  ['一锤，又一锤', 'forge', 6, { cx: 226, cy: 194, z: 2.5 }],
  ['但还有另一位最高的原人', 'field', 6, { cx: 262, cy: 136, z: 2.5, aura: 1, tell: 0 }],
  ['他都进去了，把它们都撑着', 'worlds', 9, { cy: -560 }],
  ['我超越了可灭者', 'worlds', 7, { cy: -195, z: 0.32, all: 1 }],
  ['那只手边上，还放着赶马的缰绳', 'field', 6, { cx: 256, cy: 192, z: 3.3, aura: 0.2 }],
  ['这就是我讲的最深秘的教导', 'field', 6, { cx: 214, cy: 156, z: 1.35, tell: 1, lean: 0.24, aura: 0.4 }],
  ['阿周那又闭上眼睛', 'tree', 7, { cx: 200, cy: -90, z: 0.46, walk: 1, bare: 1, axe: 1 }],
  ['斧头还在，砍下来的枝条', 'last', 6, { cx: 100, cy: 170, z: 1.7 }],
  ['他顺着那根枝条看过去', 'last', 8, { cx: 436, cy: 158, z: 1.55 }],
  ['他试着松手', 'last', 6, { cx: 106, cy: 158, z: 3.1, pull: 1 }],
  ['他睁开眼，看着黑天', 'field', 7, { cx: 206, cy: 156, z: 1.7, nod: -0.12, lean: 0.1 }],
]);

// ── 树的骨架：只算一次 ──
const DEEP = 5;
const grow = (seed, limbs, depth, floor, bias) => {
  const r = seeded(seed), segs = [], tips = [];
  const go = (x, y, a, len, w, d, i) => {
    let x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; if (y2 > floor) y2 = floor - r() * 74;
    const m = (r() - 0.5) * len * 0.4; segs.push([x, y, (x + x2) / 2 - Math.sin(a) * m, (y + y2) / 2 + Math.cos(a) * m, x2, y2, w, d, i]);
    if (d >= depth - 4 && depth === DEEP) for (let n = 0; n < (d > depth - 2 ? 5 : 7); n++) { const k = 0.3 + r() * 0.75; tips.push([lerp(x, x2, k) + (r() - 0.5) * 20, lerp(y, y2, k) + r() * 11, 7 + r() * 7, (r() - 0.5) * 1.1, Math.floor(r() * 3), i]); }
    if (d < depth) for (const e of [-1, 1]) go(x2, y2, a + e * (0.2 + r() * 0.42) + bias(x2, a) * 0.1, len * (0.7 + r() * 0.18), w * 0.62, d + 1, i);
  };
  limbs.forEach(([x, y, a, len, w], i) => go(x, y, a, len, w, 0, i));
  return { segs, tips };
};
const CROWN = grow(151, [[196, -112, Math.PI * 0.96, 130, 32], [190, -80, Math.PI * 0.82, 105, 27], [194, -66, Math.PI * 0.66, 84, 24], [202, -62, Math.PI * 0.5, 74, 22], [208, -66, Math.PI * 0.34, 84, 24], [212, -80, Math.PI * 0.18, 105, 27], [206, -112, Math.PI * 0.04, 130, 32], [192, -150, Math.PI * 1.1, 92, 20], [210, -150, -Math.PI * 0.1, 92, 20]], DEEP, 168, (x, a) => (x < 200 ? 1 : -1) * (Math.sin(a) < 0.2 ? -0.5 : 0.6));
const ROOTS = grow(83, [[186, -330, Math.PI * 1.06, 120, 32], [190, -340, Math.PI * 1.2, 110, 30], [196, -346, Math.PI * 1.36, 96, 28], [204, -346, Math.PI * 1.62, 96, 28], [210, -340, Math.PI * 1.8, 110, 30], [214, -330, Math.PI * 1.94, 120, 32]], 4, 9999, () => 0);

// 枝条迷宫里他走的那条路
const WAY = [[-60, 226], [90, 214], [230, 224], [350, 172], [440, 92], [550, 34], [690, 50], [810, 128], [930, 206], [1080, 200], [1240, 214]];
const way = (u) => { const t = cl(u) * (WAY.length - 1), i = Math.min(WAY.length - 2, Math.floor(t)), k = t - i, P = (j) => WAY[Math.max(0, Math.min(WAY.length - 1, j))], f = (q) => { const [a, b, c, d] = [P(i - 1)[q], P(i)[q], P(i + 1)[q], P(i + 2)[q]]; return 0.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); }; return [f(0), f(1)]; };
const TANGLE = (() => { const r = seeded(47); return [0, 1, 2].map((d) => Array.from({ length: 34 }, () => { const x = -900 + r() * 2900, y = -420 + r() * 900, a = r() * TAU, l = 160 + r() * 260; return [x, y, x + Math.cos(a) * l * 0.5 + (r() - 0.5) * 190, y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 190, x + Math.cos(a) * l, y + Math.sin(a) * l, 4 + r() * 13 * (d + 1) * 0.5]; })); })();

const LOOKS = {
  boy: { skin: '#b67a50', hair: '#1d1722', top: null, edge: '#f4cf7d', cloth: '#f3ead9', shade: '#d9c9ac', sash: '#b8433a' },
  kingbare: { skin: '#a56b45', hair: '#241a22', top: '#7d3f63', edge: '#f4cf7d', cloth: '#c96a4c', shade: '#a55039', sash: '#f0b451' },
};

const sets = (K) => {
  const { g } = K, S = gitaStage(K, LOOKS), { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, hut, heldBow, cam, stars, ridge, flat } = S;
  const mod = (x) => ((x % 1) + 1) % 1;
  const curve = (pts, c, w) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let n = 1; n < pts.length - 1; n++) g.quadraticCurveTo(pts[n][0], pts[n][1], (pts[n][0] + pts[n + 1][0]) / 2, (pts[n][1] + pts[n + 1][1]) / 2); g.lineTo(pts.at(-1)[0], pts.at(-1)[1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
  /** 天色跟着树的高低走：顶上是光，越往下越暗 */
  const sky = (stops, y0, y1) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => q.addColorStop(i / (stops.length - 1), c)); g.fillStyle = q; g.fillRect(-2600, -2400, 5600, 4400); };
  /** 一片菩提树叶（心形，尖上拖一条长尾），叶柄在 (0,0)，叶尖朝下，长 h */
  const pipal = (x, y, h, rot, c, vein) => put(x, y, h / 60, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-12, -11, -30, 2, -25, 18); g.bezierCurveTo(-20, 32, -6, 38, 0, 62); g.bezierCurveTo(6, 38, 20, 32, 25, 18); g.bezierCurveTo(30, 2, 12, -11, 0, 0); g.fillStyle = c; g.fill(); if (vein) { limb([[0, -14], [0, 48]], vein, 1.6); for (const n of [0, 1, 2]) for (const d of [-1, 1]) limb([[0, 9 + n * 9], [d * (17 - n * 4), 5 + n * 9]], vein, 1); } }, rot);
  const LEAF = ['#3f8f6a', '#2c7360', '#6fb272'];
  /** 骨架画出来。a(i) 是第 i 根大枝还剩多少 */
  const bones = ({ segs, tips }, C, now, a, leaf = 1) => {
    const N = 1 + segs.reduce((m, q) => Math.max(m, q[8]), 0);
    for (let i = 0; i < N; i++) fade(a(i), () => { g.save(); g.translate(Math.sin(now * 0.7 + i) * 1.4, 0);
      for (let d = 0; d <= DEEP; d++) { let w = 0; g.beginPath(); for (const q of segs) if (q[8] === i && q[7] === d) { w = q[6]; g.moveTo(q[0], q[1]); g.quadraticCurveTo(q[2], q[3], q[4], q[5]); } if (!w) continue; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = C[0]; g.lineWidth = Math.max(1.6, w); g.stroke(); if (w > 5) { g.strokeStyle = C[1]; g.lineWidth = w * 0.3; g.stroke(); } }
      if (leaf) for (const c of [1, 0, 2]) { g.beginPath(); for (const [x, y, r, t, k, j] of tips) if (j === i && k === c) { const q = t + Math.sin(now * 1.6 + x * 0.05) * 0.16, sx = Math.sin(q), cy = Math.cos(q); g.moveTo(x, y); g.quadraticCurveTo(x - cy * r - sx * r * 0.4, y + cy * r * 0.4 - sx * r, x - sx * r * 1.9, y + cy * r * 1.9); g.quadraticCurveTo(x + cy * r - sx * r * 0.4, y + cy * r * 0.4 + sx * r, x, y); } g.fillStyle = LEAF[c]; g.fill(); }
      g.restore(); });
  };
  /** 斧头：手握的那一头在 (x, y)，rot 0 时斧头朝上、刃朝右 */
  const axe = (x, y, k, rot, shine = 0) => put(x, y, k, () => { if (shine) glow(4, -70, 46, shine, '200,226,255'); limb([[0, 8], [0, -80]], '#5a3426', 7); limb([[0, 8], [0, -80]], '#b9793f', 4.4); g.beginPath(); g.moveTo(-7, -78); g.lineTo(8, -79); g.quadraticCurveTo(20, -84, 27, -94); g.quadraticCurveTo(36, -70, 27, -46); g.quadraticCurveTo(20, -58, 8, -62); g.lineTo(-7, -62); g.closePath(); g.fillStyle = '#8fa3bd'; g.fill(); g.beginPath(); g.moveTo(27, -94); g.quadraticCurveTo(36, -70, 27, -46); g.quadraticCurveTo(28, -70, 27, -94); g.fillStyle = '#f3f8ff'; g.fill(); g.strokeStyle = '#f3f8ff'; g.lineWidth = 2; g.stroke(); limb([[-4, -78], [-4, -62]], '#f4cf7d', 2.4); }, rot);
  /** 掉在地上的一枝 */
  const fallen = (x, y, k, f) => put(x, y, k, () => { limb([[-34, 0], [0, -4], [32, 1]], '#5d3d33', 5); limb([[-6, -4], [10, -14]], '#5d3d33', 3); for (const [u, v, r] of [[-26, 0, 1.3], [-12, -3, -1.2], [8, -12, -2], [18, -3, 1], [30, 0, -1.3], [4, -4, 0.7]]) pipal(u, v, 19, r, LEAF[(u + 40) % 3 | 0]); }, 0, f);
  const crownAt = (x, y, k = 1) => put(x, y, k, () => { poly([[-11, 0], [11, 0], [12, -6], [-12, -6]], '#e0a83f'); poly([[-12, -5], [-7, -10], [-3, -5], [1, -16], [5, -5], [8, -10], [12, -5]], '#e0a83f'); oval(1, -3, 1.8, 1.8, '#c2413c'); });
  /** 沿一串点的光点流动 */
  const drift = (f, m, now, sp, c, r = 1.8) => { for (let n = 0; n < m; n++) { const u = mod(now * sp + n / m), [x, y] = f(u, n); oval(x, y, r, r, `rgba(${c},${0.9 * Math.sin(Math.PI * u)})`); } };

  return {
    field: (o) => S.field(o, { far: o.B.at.startsWith('那位老师') ? () => { glow(372, 176, 60, 0.5, '255,226,180'); person('drona', 368, 214, { k: 0.66, face: -1, breath: Math.sin(o.now * 1.3) * 0.5 }); heldBow(352, 186, 60, 1); } : undefined }),
    /** 倒着长的树：第一次从天上的根一路看到地面 */
    tree({ s, now, p, B }) {
      const pan = B.at.startsWith('他看见了'), v = cam(p, now); if (pan) v.cy = lerp(-430, 40, ramp(s, 1, 8.2));
      const wind = B.at.startsWith('风一吹') ? 1 : 0.35;
      lens(v, 1, () => {
        sky(['#fff3cf', '#ffd58c', '#d98a72', '#6b4a86', '#2f3f74', '#1f4a62'], -640, 250);
        glow(200, -470, 420, 0.85, '255,244,206');
        for (let n = 0; n < 26; n++) { const x = -640 + RN[n] * 1680, y = -560 + RN[n + 30] * 210, w = 60 + RN[n + 60] * 100; oval(x + Math.sin(now * 0.06 + n) * 14, y, w, w * 0.13, 'rgba(255,238,204,.34)'); }
        for (let n = 0; n < 50; n++) oval(-700 + RN[n + 100] * 1800, -190 + RN[n + 160] * 330, 1.2, 1.2, `rgba(240,236,255,${0.3 + 0.25 * Math.sin(now * 1.3 + n)})`);
        bones(ROOTS, ['#7a4a35', '#c98a55'], now * 0.4, () => 1, 0);
        for (const [y, h, c] of [[214, 40, '#2a4a62'], [226, 24, '#24435a']]) { const q = [[-2400, 900]]; for (let x = -2400; x <= 2800; x += 40) q.push([x, y - h * (0.6 + 0.4 * Math.sin(x * 0.009 + h))]); q.push([2800, 900]); poly(q, c); }
        box(-2600, 232, 5600, 1400, '#2c3b40'); box(-2600, 232, 5600, 5, '#46605a');
        // 树干：两头张开
        g.beginPath(); g.moveTo(150, -352); g.bezierCurveTo(176, -300, 172, -200, 170, -100); g.quadraticCurveTo(176, -56, 202, -44); g.quadraticCurveTo(228, -56, 232, -100); g.bezierCurveTo(230, -200, 226, -300, 252, -352); g.closePath(); g.fillStyle = '#6a4133'; g.fill();
        for (let n = 0; n < 6; n++) curve([[166 + n * 14, -346], [180 + n * 8, -270], [178 + n * 9, -180], [186 + n * 6, -80]], n % 2 ? '#8a5a40' : '#543127', 3);
        // 又垂下来扎进地里的根
        for (const [x, y, w] of [[-190, 60, 5], [-96, 40, 4], [330, 50, 6], [402, 30, 5], [474, 66, 7], [560, 70, 4]]) { curve([[x, y - 40], [x + 5, (y + 232) / 2], [x - 3, 210], [x, 244]], '#6a4133', w); for (const d of [-1, 1]) curve([[x, 224], [x + d * 7, 236], [x + d * 26, 246], [x + d * 44, 262]], '#7d5340', w * 0.55); }
        // 地上做事的人，根从脚边长过去
        curve([[330, 236], [390, 246], [430, 234], [470, 242], [530, 236]], '#7d5340', 4);
        person('farmer', 432, 236, { k: 0.5, lean: 0.35, h1: [32, -38], h2: [28, -36], step: now * 2.2 }); limb([[447, 217], [462, 238]], '#c9975a', 2.4); poly([[458, 234], [470, 239], [460, 242]], '#8fa3bd');
        person('woman', 506, 237, { k: 0.5, face: -1, h1: [6, -112], step: now * 2.4 }); put(505, 181, 0.55, () => { oval(0, -6, 11, 10, '#c2713f'); box(-6, -19, 12, 5, '#d98a52', 2); });
        const keep = (i) => (i === 5 ? 1 : 1 - ramp(p.bare, (i % 7) * 0.09, (i % 7) * 0.09 + 0.35)); bones(CROWN, ['#5d3a30', '#8a5a40'], now, keep);
        if (p.bare > 0.02) fade(p.bare, () => { for (let n = 0; n < 11; n++) fallen(-150 + n * 66 + RN[n] * 24, 240 + (n % 3) * 7, 0.7 + RN[n + 9] * 0.5, n % 2 ? 1 : -1); poly([[194, -200], [204, -150], [198, -90], [212, -150], [206, -190]], '#fff1c4'); glow(203, -148, 90, 0.8, '255,236,180'); });
        const walking = B.at.startsWith('他朝树下') && s < 3.2, x = lerp(20, 168, p.walk); glow(x, 206, 52, 0.45, '255,226,170');
        person('arjuna', x, 238, { k: 0.52, step: walking ? s * 6 : null, nod: p.bare > 0.5 ? 0.1 : -0.35 }); if (p.axe > 0.5) axe(x + 26, 216, 0.5, 2.8);
        for (let n = 0; n < 22; n++) { const u = mod(now * (0.03 + 0.06 * wind) + RN[n + 200]), q = -240 + RN[n + 230] * 820; pipal(q + u * 110 * wind + Math.sin(now + n) * 9, -90 + u * 320, 9, now * 0.8 + n, LEAF[n % 3]); }
      });
      // 近处的叶子，风一来就翻
      if (p.big > 0.02) fade(p.big, () => { for (const [x, y, h, t, c] of [[-60, -20, 150, 0.3, 1], [44, -40, 128, -0.1, 0], [340, -56, 140, 0.15, 1], [396, 26, 118, -0.35, 0], [14, 118, 96, 0.55, 2], [262, -64, 92, 0.05, 2], [500, -30, 150, -0.2, 1], [-190, 10, 150, 0.2, 0], [610, 60, 140, 0.2, 2]]) pipal(x, y, h, t + Math.sin(now * 2.3 + x * 0.03) * 0.24, LEAF[c], 'rgba(214,240,196,.4)'); });
    },
    /** 手边那一枝：嫩芽，和里面三股汁液 */
    shoot({ now, p }) {
      const v = cam(p, now), h = p.hold; wash(['#6b4a86', '#2f3f74', '#1f4a62']);
      lens(v, 0.35, () => { glow(300, 20, 210, 0.6, '255,214,150'); for (let n = 0; n < 26; n++) pipal(-420 + RN[n] * 1240, -130 + RN[n + 40] * 300, 60 + RN[n + 80] * 50, (RN[n + 120] - 0.5) * 1.4 + Math.sin(now + n) * 0.06, n % 2 ? '#24566a' : '#2a6468'); });
      lens(v, 1, () => {
        const q = Math.sin(now * 1.1) * 2, X = 214 + q * 0.4, Y = 132, tw = [[420, -190], [330, -70], [262, 20], [232, 84], [X, Y], [196, 178], [204, 226]];
        person('arjuna', 124, 344, { k: 2.1, nod: -0.05, lean: 0.06, h1: [lerp(34, 43, h), lerp(-94, -101, h)], breath: Math.sin(now * 1.5) * 0.5 });
        curve(tw, '#4a2f2a', 13); curve(tw, '#8a6a45', 9);
        if (p.sap > 0.02) fade(p.sap, () => { for (const [d, c] of [[-3, '#fff3cf'], [0, '#ee6f45'], [3, '#5b3f8a']]) { curve(tw.map(([x, y]) => [x + d, y + d * 0.4]), c, 2.3); for (let n = 0; n < 9; n++) { const t = mod(now * 0.16 + n / 9 + d * 0.05) * 5, i = Math.floor(t), k = t - i; oval(lerp(tw[i][0], tw[i + 1][0], k) + d, lerp(tw[i][1], tw[i + 1][1], k) + d * 0.4, 2, 2, c); } } });
        for (const [x, y, t] of [[330, -70, 0.9], [292, -22, -0.7], [204, 214, 0.1]]) pipal(x, y, 50, t + q * 0.03, '#7cc07c', '#5a9c62');
        // 发亮的、发香的、软的
        limb([[250, 48], [282, 62]], '#8a6a45', 5); glow(290, 64, 46, 0.95, '255,232,150'); put(290, 64, 1, () => { for (const a of [-0.5, 0.5, 0]) { g.save(); g.rotate(a + 1.7); poly([[-6, 0], [0, -19], [6, 0]], '#ffe9a0'); g.restore(); } });
        limb([[236, 82], [212, 62]], '#8a6a45', 5); put(206, 55, 1, () => { for (let n = 0; n < 6; n++) { const a = (n / 6) * TAU; oval(Math.cos(a) * 8, Math.sin(a) * 8, 7, 5, n % 2 ? '#f2a8bc' : '#e8889f', a); } oval(0, 0, 4.4, 4.4, '#ffe19a'); }); for (let n = 0; n < 3; n++) curve([0, 1, 2, 3, 4].map((m) => [200 + n * 7 + Math.sin(m * 1.7 + now * 1.6 + n) * 5, 42 - m * 11]), 'rgba(255,214,226,.5)', 1.6);
        limb([[230, 96], [262, 116]], '#8a6a45', 5); for (const [x, y, q, c] of [[264, 117, 8, '#c9dcb4'], [271, 126, 9, '#c9dcb4'], [272, 116, 9, '#dfeccb'], [280, 122, 9, '#dfeccb'], [281, 131, 8, '#dfeccb'], [289, 129, 7, '#eef6df'], [277, 119, 5, '#f8fcee'], [287, 126, 4, '#f8fcee']]) oval(x, y, q, q * 0.86, c, 0.5);
        if (h > 0.6) fade((h - 0.6) * 2.5, () => { for (let n = 0; n < 4; n++) limb([[X - 9, Y - 9 + n * 6], [X + 6, Y - 10 + n * 6]], '#b67a50', 6); });
      });
    },
    /** 枝条的迷宫：他沿着一根走，走到哪都是枝条 */
    maze({ s, now, p, B }) {
      const [px, py] = way(p.u), v = cam({ cx: lerp(px + 22, p.cx, p.free), cy: lerp(py - 46, p.cy, p.free), z: p.z }, now);
      wash(['#3a6a72', '#24506a', '#23345e']);
      const net = (d, c, c2) => { for (const [x, y, a, b, x2, y2, w] of TANGLE[d]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(a, b, x2, y2); g.lineCap = 'round'; g.strokeStyle = c; g.lineWidth = w; g.stroke(); if (c2) { g.strokeStyle = c2; g.lineWidth = w * 0.28; g.stroke(); } } };
      const tufts = (d, m, size, cs) => cs.forEach((c, j) => { g.beginPath(); for (let n = j; n < m; n += cs.length) { const [x, y, , , x2, y2] = TANGLE[d][n % 34], k = RN[(n * 7) % 600], X = lerp(x, x2, k) + (RN[(n * 3 + 11) % 600] - 0.5) * 60, Y = lerp(y, y2, k) + (RN[(n * 5 + 3) % 600] - 0.5) * 60, r = size * (0.7 + RN[(n + 90) % 600] * 0.6), t = RN[(n + 40) % 600] * 6 + Math.sin(now * 1.2 + n) * 0.08, sx = Math.sin(t), cy = Math.cos(t); g.moveTo(X, Y); g.quadraticCurveTo(X - cy * r - sx * r * 0.4, Y + cy * r * 0.4 - sx * r, X - sx * r * 2, Y + cy * r * 2); g.quadraticCurveTo(X + cy * r - sx * r * 0.4, Y + cy * r * 0.4 + sx * r, X, Y); } g.fillStyle = c; g.fill(); });
      lens(v, 0.4, () => { glow(520, 20, 330, 0.5, '180,230,200'); net(0, '#2f5f70'); tufts(0, 170, 17, ['#2f6a74', '#356f74']); });
      lens(v, 0.7, () => { net(1, '#33435a'); tufts(1, 200, 15, ['#2b6660', '#37796a']); });
      lens(v, 1, () => {
        net(2, '#4d3532', '#6f4c40'); tufts(2, 260, 13, LEAF);
        const pts = Array.from({ length: 61 }, (_, n) => { const [x, y] = way(n / 60); return [x, y + 9]; }); curve([[-900, 270], ...pts, [2000, 250]], '#4a2f2a', 26); curve([[-900, 266], ...pts.map(([x, y]) => [x, y - 5]), [2000, 246]], '#8a5f45', 9);
        for (let n = 0; n < 40; n++) { const [x, y] = way(n / 40), h = 26 + RN[n] * 34, e = n % 2 ? 1 : -1; if (e > 0) { limb([[x, y + 14], [x + 8, y + 14 + h]], '#5d3a30', 4); pipal(x + 8, y + 12 + h, 22, Math.sin(now + n) * 0.1, LEAF[n % 3]); } }
        // 前面总有一根更亮的
        const [bx, by] = way(p.u + 0.115), lure = (1 - p.back) * (1 - p.free); limb([[bx + 34, by - 170], [bx + 14, by - 96], [bx, by - 62]], '#8a6a45', 5); glow(bx, by - 56, 64, 0.95 * lure, '255,232,150'); pipal(bx, by - 64, 26, 0.1, '#ffe39a'); pipal(bx + 12, by - 90, 24, -0.6, '#cfe08a');
        const walking = s < 3.1 && !B.at.startsWith('看不到') && !B.at.startsWith('阿周那停'), [nx, ny] = way(p.u + 0.01), rise = cl((py - ny) / 9, -1, 1), f = p.back > 0.5 ? -1 : 1;
        glow(px, py - 50, 80, 0.45, '255,226,170');
        // 身后还拖着那根嫩枝
        const hx = px - 24 * 0.86 * f, hy = py - 62 * 0.86; curve([[hx - f * 150, hy - 120], [hx - f * 70, hy - 50], [hx - f * 20, hy - 6], [hx, hy], [hx + f * 4, hy + 20]], '#8a6a45', 4); pipal(hx - f * 30, hy - 14, 18, f, '#7cc07c'); pipal(hx + f * 4, hy + 16, 17, 0, '#9ad08a');
        person('arjuna', px, py, { k: 0.86, face: f, step: walking ? p.u * 150 : null, lean: 0.1 + 0.22 * rise * f, nod: p.free > 0.5 ? -0.2 : 0.05, h1: f > 0 ? [30, -62] : [22, -56], h2: [-24, -62] });
        // 来的路被叶子盖住
        if (p.shut > 0.02) for (let n = 0; n < 46; n++) { const k = ramp(p.shut, RN[n] * 0.5, RN[n] * 0.5 + 0.5); if (k > 0) pipal(px - 74 - RN[n + 50] * 190, py - 170 + RN[n + 100] * 190, 46 * k, (RN[n + 150] - 0.5) * 2, LEAF[n % 3], n % 3 ? null : 'rgba(214,240,196,.35)'); }
      });
      if (p.z > 1) lens(v, 1.5, () => { for (let n = 0; n < 16; n++) pipal(-300 + n * 130, py + 120 + (n % 3) * 22, 120, (RN[n] - 0.5) * 1.6 + 3.1, n % 2 ? '#173f46' : '#1b4a4c'); });
    },
    /** 树干跟前：斧头、松手、砍下去、裂开的口子 */
    cut({ s, now, p, B }) {
      const hit = B.at.startsWith('他握紧'), t = hit ? s : 9, up = ramp(t, 0.3, 1.7), down = ramp(t, 2, 2.22), jolt = hit && t > 2.2 && t < 3.2 ? Math.sin(t * 60) * 3.4 * (3.2 - t) : 0, v = cam(p, now); v.cx += jolt; v.cy += jolt * 0.5;
      const crack = hit ? 0.12 * down : p.crack;
      lens(v, 0.5, () => { sky(['#ffd58c', '#b0708a', '#4b4a86', '#23486a', '#1f4a5e'], -560, 240); for (const [x, w] of [[-240, 26], [-90, 16], [40, 12], [420, 20], [540, 30]]) curve([[x + 40, -500], [x + 10, -200], [x - 12, 20], [x, 280]], '#2c4a66', w); for (let n = 0; n < 90; n++) pipal(-560 + RN[n] * 1480, -330 + RN[n + 70] * (n % 3 ? 330 : 520), 34 + RN[n + 140] * 22, (RN[n + 200] - 0.5) * 1.6, n % 2 ? '#24566a' : '#2f6a6c'); });
      lens(v, 1, () => {
        box(-2600, 232, 5600, 1400, '#2c3b40'); box(-2600, 232, 5600, 4, '#4a6a60');
        const T = [[190, -620], [232, -330], [244, -60], [240, 120], [226, 214], [196, 238], [430, 238], [404, 214], [388, 120], [386, -60], [400, -330], [450, -620]]; g.beginPath(); g.moveTo(...T[0]); g.bezierCurveTo(...T[1], ...T[2], ...T[3]); g.quadraticCurveTo(...T[4], ...T[5]); g.lineTo(...T[6]); g.quadraticCurveTo(...T[7], ...T[8]); g.bezierCurveTo(...T[9], ...T[10], ...T[11]); g.closePath(); g.fillStyle = '#6a4133'; g.fill();
        for (let n = 0; n < 9; n++) curve([[214 + n * 26, -600], [246 + n * 17, -260], [254 + n * 15, 0], [250 + n * 15, 150], [236 + n * 21, 234]], n % 2 ? '#8a5a40' : '#543127', 3.4);
        for (const [y, e, l] of [[-130, -1, 190], [-250, 1, 230], [-60, 1, 170], [-330, -1, 230]]) { const x = e < 0 ? 250 : 386; curve([[x, y], [x + e * l * 0.4, y + 6], [x + e * l * 0.8, y + 46], [x + e * l, y + 96]], '#5d3a30', 20); for (let n = 0; n < 15; n++) pipal(x + e * l * (0.3 + RN[n] * 0.8), y + 10 + RN[n + 20] * 90, 32, (RN[n + 40] - 0.5) * 1.2 + Math.sin(now + n) * 0.08, LEAF[n % 3]); }
        // 从最上面流下来的光
        if (p.flow > 0.02) fade(p.flow, () => { glow(318, -560, 330, 0.9, '255,244,206'); for (let n = 0; n < 5; n++) curve([[270 + n * 26, -600], [296 + n * 10, -260], [300 + n * 7, 0], [276 + n * 5, 104]], 'rgba(255,240,196,.45)', 5); drift((u, n) => [lerp(270 + (n % 5) * 26, 284 + (n % 5) * 5, ramp(u, 0, 0.9)), -600 + u * 700], 40, now, 0.13, '255,250,226', 3.4); });
        if (crack > 0.01) { const w = 26 * crack, j = (y, q) => 276 + q * w * (1 - Math.abs((y - 162) / 68) ** 2) + Math.sin(y * 0.35) * 3; glow(276, 162, 40 + 130 * crack, 0.9, '255,240,196'); const a = [], b = []; for (let y = 96; y <= 228; y += 11) { a.push([j(y, -1), y]); b.unshift([j(y, 1), y]); } poly([...a, ...b], '#fff6da'); if (crack > 0.5) { const ray = g.createLinearGradient(270, 0, -40, 0); ray.addColorStop(0, `rgba(255,240,196,${0.24 * crack})`); ray.addColorStop(1, 'rgba(255,240,196,0)'); for (let n = 0; n < 4; n++) poly([[270, 128 + n * 20], [-40, 60 + n * 66], [-40, 92 + n * 66], [270, 134 + n * 20]], ray); } }
        // 他：一只手抓着身后的嫩枝，一只手去提斧头
        const X = lerp(150, 200, p.peek), held = 1 - p.let, A = [33, -62], go = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
        const sw = p.swing > 0.01 ? 1 : 0, gripH = go([12, -42], A, p.grip), W1 = go(go(A, [8, -112], up), [32, -74], down), W2 = go(go([28, -54], [2, -110], up), [26, -66], down);
        const h1 = p.peek > 0.5 ? [38, -64] : sw ? W1 : gripH, h2 = p.peek > 0.5 ? null : sw ? W2 : go([-8, -42], [-24, -110], held);
        const hx = X - 24, hy = 122, spr = ramp(p.let, 0, 0.7), end = [lerp(hx, 74, spr), lerp(hy, 40, spr) + Math.sin(now * 5) * 2.4 * p.let]; curve([[-60, -190], [10, -90], [lerp(70, 40, spr), lerp(40, -20, spr)], [end[0] - 12, end[1] - 20], end, [end[0] + 3, end[1] + 26], [end[0] - 4, end[1] + 44]], '#8a6a45', 5.4); for (const [a, b, r] of [[-14, -26, 1.1], [2, 24, -0.9], [-4, 42, 0.1], [-34, -66, -0.4], [-56, -98, 0.9]]) pipal(end[0] + a, end[1] + b, 25, r + Math.sin(now * 2) * 0.05, '#7cc07c', '#5a9c62'); glow(end[0] - 4, end[1] + 40, 26, 0.7 * held, '255,232,150');
        const rest = 2.64, rot = sw ? lerp(lerp(rest, -0.75, up), 1.12, down) : rest + p.grip * (1 - p.let) * Math.sin(now * 7) * 0.018 * (Math.sin(now * 1.3) > 0 ? 1 : 0);
        const lift = p.peek > 0.3, a0 = lift ? [146, 236] : sw ? [X + W1[0], 232 + W1[1]] : [183, 170], show = B.at.startsWith('用不执着') ? 0.75 : 0;
        if (!sw || lift) axe(a0[0], a0[1], 1, lift ? 1.5 : rot, show);
        if (p.peek > 0.02) glow(X + 20, 160, 90, 0.5 * p.peek, '255,240,196');
        person('arjuna', X, 232, { lean: p.peek > 0.02 ? 0.66 * p.peek : sw ? lerp(-0.12, 0.26, down) * up : 0.16 * p.grip * (1 - p.let), nod: B.at.startsWith('斧头很重') ? -0.1 : p.peek ? -0.35 : B.at.startsWith('然后去') ? -0.45 : 0.08, h1, h2 });
        if (sw && !lift) axe(a0[0], a0[1], 1, rot, 0.2);
        if (p.let < 0.04) oval(hx, hy, 5, 5.4, '#8f5c3c');
        // 叶子落下来
        const rain = hit ? ramp(t, 2.2, 2.7) : p.crack; if (rain > 0.02) for (let n = 0; n < 40; n++) { const u = hit ? (t - 2.2) * (0.24 + RN[n] * 0.22) - RN[n + 60] * 0.35 : mod(now * 0.07 + RN[n]); if (u < 0 || u > 1 || (!hit && n > 12)) continue; pipal(-60 + RN[n + 90] * 520 + Math.sin(u * 9 + n) * 16, -110 + u * 350, 22, u * 7 + n, LEAF[n % 3]); }
        if (hit && t > 2.2 && t < 3.4) for (let n = 0; n < 12; n++) { const u = (t - 2.2) / 1.2, a = -2.6 + RN[n] * 2; box(256 + Math.cos(a) * u * 90, 128 + Math.sin(a) * u * 60 + u * u * 110, 5, 3, '#d8a46c'); }
      });
    },
    /** 口子那边：到处都亮，没有影子 */
    beyond({ s, now, p, B }) {
      const v = cam(p, now); wash(['#fff6e4', '#ffe9b8', '#ffd08e']); lens(v, 0.2, () => { ridge(176, 60, '#fbd9a6', 0.008, 1); ridge(190, 34, '#f7cb98', 0.013, 3); });
      lens(v, 0.4, () => { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 30) q.push([x, 182 - 13 * Math.sin(x * 0.012)]); q.push([1900, 900]); poly(q, '#f6dc94'); for (const [x, k] of [[60, 0.8], [250, 0.62], [470, 0.75], [640, 0.95], [860, 0.8], [-300, 1], [1060, 1]]) { tree(x, 194, k, '#fff4ea', '#fbdcd2'); } for (let n = 0; n < 9; n++) { const x = 150 + n * 52; person(['man', 'woman', 'monk', 'farmer', 'woman2'][n % 5], x + ((now * 3) % 52), 196 - n * 0.8, { k: 0.24 - n * 0.013, step: now * 3 + n, a: 0.75 }); } });
      lens(v, 1, () => {
        flat(222, '#f3d98c'); for (const x of [330, 640, -330, 900]) tree(x, 232, 1.5, '#fff8f0', '#fbdfd6'); poly([[-1500, 236], [1900, 230], [1900, 262], [-1500, 276]], '#fff6da');
        for (let n = 0; n < 90; n++) { const x = -700 + RN[n] * 1900, y = 224 + RN[n + 100] * 90; if (y > 228 && y < 276) continue; limb([[x, y], [x + Math.sin(now + n) * 1.2, y - 8]], '#b9b26a', 1.8); if (n % 3 === 0) { for (const d of [-2.6, 2.6]) oval(x + d, y - 9, 2.6, 2, '#ffffff'); oval(x, y - 11, 2.4, 2.6, '#fffdf4'); } }
        // 门槛：裂开的树皮
        poly([[-1700, -900], [-46, -900], [-30, -260], [-52, -60], [-22, 60], [-40, 150], [-14, 236], [-60, 900], [-1700, 900]], '#543127'); for (let n = 0; n < 5; n++) curve([[-70 - n * 22, -800], [-60 - n * 24, -200], [-66 - n * 20, 60], [-44 - n * 24, 300]], '#6a4133', 5); curve([[-30, -260], [-52, -60], [-22, 60], [-40, 150], [-14, 236]], '#f7cf82', 3);
        // 摘下冠的国王
        const t = B.at.startsWith('他把头上的冠') ? s : B.at.startsWith('地上连') ? 0 : 99, take = ramp(t, 0.8, 1.6), low = ramp(t, 1.8, 3.4), rise = ramp(t, 3.8, 4.8), x = 196 + cl(t - 4.8, 0, 5) * 27, lean = 0.95 * low * (1 - rise), done = t > 3.8;
        const hh = done ? null : [lerp(lerp(8, 10, take), 48, low), lerp(lerp(-42, -106, take), -22, low)];
        if (t > 1.6 && !done) crownAt(196 + hh[0], 238 + hh[1] + 2, 0.95); if (done) crownAt(244, 243, 0.95);
        person(t > 1.6 ? 'kingbare' : 'king', x, 240, { h1: hh, lean, step: t > 4.8 && x < 330 ? now * 5 : null });
        // 一个笑，一个哭，后来都静了
        const c = B.at.startsWith('一个笑') ? ramp(s, 2.6, 4.6) : B.at.startsWith('地上连') || B.at.startsWith('他把') ? 0 : 1, w = B.at.startsWith('一个笑') ? cl(s - 2.6, 0, 6) * 9 : c * 48, st = c > 0.4 ? now * 4.4 : now * 2;
        person('smith', 408 + w, 242, { lean: lerp(-0.3 + Math.sin(now * 11) * 0.05, 0.03, c), nod: lerp(-0.4, 0, c), h1: [lerp(18, 7, c), lerp(-56, -40, c)], h2: [lerp(12, -5, c), lerp(-52, -40, c)], step: st });
        person('woman', 470 + w, 240, { k: 0.96, lean: lerp(0.42, 0.03, c), nod: lerp(0.5, 0, c), h1: [lerp(30, 7, c), lerp(-84, -40, c)], h2: [lerp(27, -5, c), lerp(-82, -40, c)], step: st + 1 }); if (c < 0.9) for (let n = 0; n < 3; n++) { const u = mod(now * 0.7 + n / 3); oval(502 + w, 172 + u * 44, 1.8, 2.8, `rgba(110,170,214,${(1 - c) * (1 - u)})`); }
        // 阿周那站在门口
        const ax = lerp(38, 70, p.step); person('arjuna', ax, 242, { h1: [lerp(7, 14, p.touch), lerp(-41, -104, p.touch)], nod: 0.04, step: B.at.startsWith('他往前') && s < 3 ? s * 3 : null, breath: Math.sin(now * 1.4) * 0.5 });
        for (let n = 0; n < 24; n++) { const u = mod(now * 0.03 + RN[n]); oval(-10 + RN[n + 40] * 720, 230 - u * 260, 1.7, 1.7, `rgba(255,255,255,${Math.sin(Math.PI * u)})`); }
      });
    },
    /** 傍晚的村子：这一头一个老人走了，那一头一个孩子来了，风从中间过去 */
    village({ s, now, p, B }) {
      const v = cam(p, now); wash(['#2a2558', '#74507e', '#e08e6c', '#f6c48a']); lens(v, 0.15, () => stars(0.4, now)); lens(v, 0.35, () => ridge(192, 28, '#5f4672', 0.012, 2)); lens(v, 0.6, () => ridge(212, 18, '#4a4a5e', 0.016, 1));
      lens(v, 1, () => {
        flat(226, '#54503f'); poly([[-1500, 240], [1900, 240], [1900, 262], [-1500, 262]], '#8a6a50');
        const home = (x, lit) => { box(x - 72, 122, 144, 108, '#a5714e'); poly([[x - 92, 128], [x, 66], [x + 92, 128]], '#5a3d38'); for (let n = -4; n < 5; n++) limb([[x + n * 7, 74 + Math.abs(n) * 5], [x + n * 20, 126]], '#6e4c43', 2.4); box(x - 24, 156, 46, 74, lit); glow(x, 196, 70, 0.5); };
        home(76, '#ffce86'); home(800, '#ffce86'); tree(330, 234, 1.25, '#3f6a55', '#335848'); tree(560, 232, 1, '#46705a', '#38604c'); hut(446, 230, 0.8, 0.8); tree(-60, 236, 1.5, '#3f6a55', '#335848'); tree(930, 236, 1.6, '#3f6a55', '#335848');
        const gy = 244, sad = 0.42;
        person('man', 62, gy, { k: 0.96, nod: sad, lean: 0.12, h1: [18, -46] }); person('woman', 88, gy + 1, { k: 0.92, nod: sad, lean: 0.16, h1: [24, -78], h2: [20, -76] });
        box(112, 226, 52, 7, '#6e4a38', 2); limb([[118, 232], [118, 245]], '#6e4a38', 5); limb([[158, 232], [158, 245]], '#6e4a38', 5);
        fade(1 - p.gone, () => person('elder', 134, 246, { sit: 1, seat: 21, k: 0.95, lean: 0.12, nod: 0.2, h1: [31, -34], breath: Math.sin(now * 0.9) * 0.4 }));
        fade(p.gone, () => { poly([[118, 226], [122, 219], [148, 218], [156, 226]], '#efe0bf'); limb([[128, 221], [146, 222]], '#d3bf95', 2); });
        { const f = ramp(p.gone, 0.1, 0.55), a = f * 1.5; limb([[165, 246], [165 + Math.sin(a) * 52, 246 - Math.cos(a) * 52]], '#8a5a34', 4); }
        person('child', 188, gy + 2, { k: 0.6, face: -1, nod: 0.3 });
        // 茉莉
        put(244, 246, 1, () => { limb([[0, 0], [-3, -36], [4, -70]], '#4a6a44', 4); for (let n = 0; n < 30; n++) { const a = RN[n] * TAU, r = 26 * Math.sqrt(RN[n + 30]); oval(Math.cos(a) * r + Math.sin(now * 2 + n) * p.gone, -50 + Math.sin(a) * r * 1.25, 8, 5.4, n % 2 ? '#3f7a58' : '#33684c', a); } for (let n = 0; n < 12; n++) { const a = RN[n + 70] * TAU, r = 25 * Math.sqrt(RN[n + 90]); const x = Math.cos(a) * r, y = -52 + Math.sin(a) * r * 1.2; for (let m = 0; m < 5; m++) oval(x + Math.cos(m * 1.257) * 3, y + Math.sin(m * 1.257) * 3, 2.3, 2.3, '#fffaf0'); oval(x, y, 1.3, 1.3, '#f4d27a'); } });
        // 另一头：刚来的孩子
        person('farmer', 730, gy, { k: 0.95, nod: 0.26, h1: [28, -56], lean: 0.08 }); box(764, 224, 46, 8, '#6e4a38', 2); limb([[770, 230], [770, 245]], '#6e4a38', 5); limb([[804, 230], [804, 245]], '#6e4a38', 5); person('woman2', 792, 246, { k: 0.95, face: -1, sit: 1, seat: 22, nod: 0.3, h1: [28, -36], h2: [22, -31] }); fade(ramp(p.w, 0.55, 0.9), () => { glow(770, 212, 44, 0.7); put(769, 212, 1, () => { oval(0, 0, 14, 7.6, '#fff3dc', -0.25); limb([[-6, 5], [4, -6]], '#e8a23c', 2); oval(-11, 0, 5.6, 5.4, '#b9825a'); }); }); person('woman', 838, gy, { k: 0.92, face: -1, nod: 0.2, h1: [26, -66], h2: [20, -66] }); person('child', 862, gy + 2, { k: 0.62, face: -1, h1: [18, -92], h2: [-14, -92] });
        // 风：香气和那一点光一起走
        const path = (u) => [lerp(150, 772, u), 200 - Math.sin(Math.PI * cl(u)) * 98 + Math.sin(u * 11) * 8], on = ramp(p.w, 0.01, 0.1), a = on * (p.w < 0.98 ? 1 : 0);
        const tail = Math.max(p.trail, a); if (tail > 0.02) { for (let n = 0; n < 5; n++) { const a0 = p.trail > 0.02 ? 0 : Math.max(0, p.w - 0.3), a1 = p.trail > 0.02 ? 1 : p.w, q = []; for (let m = 0; m <= 26; m++) { const u = lerp(a0, a1, m / 26), [x, y] = path(u); q.push([x, y + (n - 2) * 7 * (0.4 + 0.6 * Math.sin(Math.PI * m / 26)) + Math.sin(u * 26 - now * 2.4 + n) * 4]); } if (q[26][0] - q[0][0] > 4) curve(q, `rgba(255,246,226,${0.42 * tail})`, 2.2); }
          for (let n = 0; n < 22; n++) { const u = p.trail > 0.02 ? mod(now * 0.07 + n / 22) : p.w - RN[n] * 0.24; if (u < 0) continue; const [x, y] = path(u); oval(x, y + (RN[n + 30] - 0.5) * 34 + Math.sin(now * 2 + n) * 3, 2.6, 1.7, '#fffaf0', now + n); } }
        const [lx, ly] = path(p.trail > 0.02 ? mod(now * 0.11 + 0.35) : p.w), la = Math.max(a, p.trail); if (la > 0.02) { glow(lx, ly, 58, 0.95 * la, '255,240,196'); fade(la, () => { oval(lx, ly, 5, 7, '#fff6da'); ['#7fc4e8', '#f2b04a', '#e8889f', '#8fd08a', '#c79be0', '#ffe39a'].forEach((c, n) => oval(lx - 11 - n * 8, ly + Math.sin(now * 3 - n * 0.8) * 6, 2.8, 2.8, c)); }); }
      });
    },
    /** 一个静静坐着，在自己里面看见；一个提着灯到处找 */
    seers({ s, now }) {
      const k = ramp(s, 3.6, 6.8), v = cam({ cx: lerp(110, 400, k), cy: 162, z: 1.5 }, now); wash(['#0f1030', '#20244e', '#3b3560']); lens(v, 0.2, () => stars(0.8, now)); lens(v, 0.45, () => ridge(206, 26, '#262850', 0.012, 2));
      lens(v, 1, () => {
        flat(230, '#2f2f48'); tree(58, 234, 1.5, '#2f5a5a', '#274c50'); box(96, 226, 62, 9, '#5a4a5e', 4);
        glow(122, 186, 92, 0.75, '255,232,170'); person('monk', 124, 227, { sit: 1, seat: 10, legs: 'cross', breath: Math.sin(now * 0.9) * 0.8 }); glow(121, 194, 34, 0.95, '255,244,206'); put(121, 199, 1, () => { g.beginPath(); g.moveTo(0, -13); g.quadraticCurveTo(7, -2, 0, 4); g.quadraticCurveTo(-7, -2, 0, -13); g.fillStyle = '#fff6da'; g.fill(); });
        // 另一个人的屋子：罐子、箱子、墙角
        box(300, 96, 220, 138, '#3a3250'); box(292, 88, 236, 10, '#5a4a62'); box(300, 96, 8, 138, '#4b4060'); box(512, 96, 8, 138, '#4b4060'); for (const [x, h] of [[326, 30], [350, 22]]) put(x, 234, h / 30, () => { oval(0, -13, 13, 13, '#7a4a3a'); box(-7, -31, 14, 8, '#8f5a44', 2); }); box(456, 206, 46, 28, '#6a4a3a', 2); box(454, 198, 50, 9, '#7d5a44', 2); box(330, 140, 60, 5, '#5a4a62'); for (const x of [338, 354, 374]) oval(x, 133, 6, 7, '#7a4a3a');
        const x = 404 + Math.sin(now * 0.55) * 26, f = Math.cos(now * 0.55) > 0 ? 1 : -1; person('man', x, 235, { face: f, lean: 0.42, nod: 0.24, h1: [42, -46], h2: [6, -34], step: now * 2.6 }); oil(x + 42 * f, 188, 1.1, now);
      });
    },
    /** 地底下的力、月亮的汁液、屋里的一顿饭 */
    farm({ now, p }) {
      const v = cam(p, now), G = p.grow; wash(['#101a40', '#2a3a6c', '#5a5a86']); lens(v, 0.12, () => { stars(0.7, now); glow(150, 22, 120, 0.8, '214,226,255'); oval(150, 22, 23, 23, '#f4efd8'); oval(143, 17, 5, 4, '#ddd6bd'); oval(158, 29, 4, 3, '#ddd6bd'); }); lens(v, 0.35, () => ridge(200, 26, '#26325c', 0.012, 2));
      lens(v, 1, () => {
        flat(228, '#4a3a3a'); flat(268, '#3d2f36'); flat(318, '#31262f'); flat(376, '#261d29'); box(-1600, 226, 3600, 6, '#5f7a56');
        for (let n = 0; n < 40; n++) oval(-300 + RN[n] * 900, 244 + RN[n + 40] * 150, 4 + RN[n + 80] * 6, 3 + RN[n + 80] * 4, n % 2 ? '#5a4848' : '#2c222c');
        if (p.root > 0.02) fade(p.root, () => { glow(130, 372, 230, 0.85, '110,180,255'); for (let n = 0; n < 11; n++) { const x = -40 + n * 34; curve([[130 + (x - 130) * 0.3, 390], [x * 0.7 + 39, 330], [x + Math.sin(n * 2) * 9, 282], [x, 240]], 'rgba(160,210,255,.6)', 3.4); drift((u) => [lerp(130 + (x - 130) * 0.4, x, u), 380 - u * 142], 3, now + n, 0.22, '230,244,255', 2.4); } });
        tree(262, 230, 1.3, '#3f7a62', '#316450'); curve([[262, 232], [250, 256], [236, 270], [228, 296]], '#5d3d33', 5); curve([[264, 232], [272, 258], [290, 276], [296, 300]], '#5d3d33', 5);
        for (let r = 0; r < 2; r++) for (let n = 0; n < 13; n++) { const x = -56 + n * 22 + r * 11, y = 230 + r * 10, h = (14 + 44 * G) * (0.85 + RN[n + r * 20] * 0.3), q = Math.sin(now * 1.2 + n) * 2.4; curve([[x, y], [x + q * 0.3, y - h * 0.5], [x + q, y - h]], '#5fa06a', 2.8); for (const [k, d] of [[0.35, 1], [0.5, -1], [0.66, 1]]) if (G > k - 0.2) limb([[x + q * k, y - h * k], [x + d * 9 + q * k, y - h * k - 7]], '#7cc07c', 2.6); if (G > 0.6) for (let m = 0; m < 4; m++) oval(x + q + (m % 2 ? 2.4 : -2.4), y - h - 2 + m * 4, 2.6, 3.4, '#f0cf7a'); if (!r && n % 2 && p.root > 0.1) { oval(x, 250, 4.4, 3, '#e8d3a0'); curve([[x, 252], [x + 2, 260], [x - 3, 270]], '#e8d3a0', 1.4); } }
        if (p.warm < 0.5 && G > 0.3) for (let n = 0; n < 34; n++) { const u = mod(now * 0.12 + RN[n + 300]); oval(-60 + RN[n + 340] * 300, 20 + u * 200, 1.6, 3, `rgba(224,238,255,${0.9 * Math.sin(Math.PI * u)})`); }
        // 屋里
        box(416, 118, 254, 114, '#4f332f'); poly([[392, 124], [543, 44], [694, 124]], '#4a3238'); for (let n = -6; n < 7; n++) limb([[543 + n * 6, 50 + Math.abs(n) * 4], [543 + n * 23, 122]], '#5d4046', 2.4); box(416, 118, 10, 114, '#8a5a42'); box(660, 118, 10, 114, '#8a5a42'); box(416, 226, 254, 8, '#8a6248'); glow(560, 206, 120, 0.4, '255,180,100');
        box(438, 160, 50, 4, '#8a5a42'); for (const x of [446, 460, 476]) oval(x, 153, 6, 7, '#b0683f');
        blaze(558, 228, 28, 26, now); for (const x of [540, 576]) oval(x, 227, 7, 5, '#4a3a3a');
        const bite = 0.5 + 0.5 * Math.sin(now * 1.1); person('farmer', 496, 231, { sit: 1, seat: 10, legs: 'cross', k: 0.95, nod: 0.12, h1: [lerp(30, 24, bite), lerp(-34, -56, bite)] }); oval(496 + 0.95 * lerp(33, 27, bite), 231 - 0.95 * lerp(37, 59, bite), 9, 3.6, '#e9bd72', -0.3); person('child', 532, 233, { sit: 1, seat: 9, legs: 'cross', k: 0.6, h1: [24, -46] }); oval(547, 205, 6, 2.6, '#e9bd72'); person('woman', 620, 231, { sit: 1, seat: 10, legs: 'cross', k: 0.92, face: -1, h1: [34, -30], nod: 0.1 }); oval(588, 204, 11, 3.6, '#e9bd72'); oval(588, 201, 11, 3.6, '#f3cd86');
        if (p.warm > 0.02) for (const [x, y, k] of [[494, 211, 1], [531, 221, 0.6], [622, 212, 0.95]]) { glow(x, y, 24 * k, p.warm * (0.5 + 0.15 * Math.sin(now * 2 + x)), '255,170,80'); fade(p.warm, () => put(x, y + 4, 0.75 * k, () => { const f = Math.sin(now * 6 + x); g.beginPath(); g.moveTo(f, -15); g.quadraticCurveTo(8, -4, 0, 4); g.quadraticCurveTo(-8, -4, f, -15); g.fillStyle = '#ffe19a'; g.fill(); })); }
      });
    },
    /** 小时候的一个早晨；再往前是一片白 */
    memory({ now, p }) {
      const v = cam(p, now); wash(['#fbe9c4', '#f6cf98', '#e8a878']); lens(v, 0.35, () => ridge(196, 30, '#dfa27c', 0.012, 3));
      lens(v, 1, () => {
        flat(228, '#b98a5e'); tree(330, 232, 1.7, '#8aa06a', '#768c5c'); limb([[322, 150], [276, 138]], '#5d3d33', 4); put(284, 131, 1, () => { oval(0, 0, 9, 5.6, '#b8433a', -0.2); oval(-8, -5, 4.4, 4.2, '#b8433a'); poly([[-12, -6], [-17, -4], [-12, -3]], '#f0b451'); poly([[7, 0], [19, 5], [8, 4]], '#8f322d'); });
        hut(20, 230, 1.4); const b = Math.sin(now * 1.2) * 0.4;
        person('drona', 138, 238, { lean: 0.3, nod: 0.16, h1: [40, -58], h2: [34, -50], breath: b }); person('boy', 164, 238, { k: 0.66, nod: -0.1, h1: [37, -84], h2: [10, -80], breath: b }); heldBow(189, 182, 52); limb([[172, 183], [204, 180]], '#7d4a34', 1.8); limb([[204, 180], [208, 179.6]], '#8fa3bd', 2.6);
      });
      const m = p.mist, q = g.createRadialGradient(200, 150, lerp(120, 0, ramp(m, 0.2, 1)), 200, 150, lerp(300, 170, m)); q.addColorStop(0, `rgba(255,252,244,${0.9 * ramp(m, 0.4, 1)})`); q.addColorStop(1, `rgba(255,252,244,${lerp(0.7, 1, m)})`); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200);
    },
    /** 打铁：火星亮一下就灭，铁砧不动 */
    forge({ now, p }) {
      const v = cam(p, now), c = mod(now * 0.62), dn = c < 0.62 ? 1 - ramp(c, 0.08, 0.5) : ramp(c, 0.62, 0.72), age = c > 0.72 ? (c - 0.72) / 0.62 : (c + 0.28) / 0.62; wash(['#140d1c', '#2c1824', '#4a2424']);
      lens(v, 0.5, () => { for (let n = -14; n < 18; n++) for (let r = 0; r < 8; r++) box(n * 62 + (r % 2) * 31, -110 + r * 44, 58, 40, (n + r) % 3 ? '#34202c' : '#3a2530', 2); });
      lens(v, 1, () => {
        flat(230, '#2a1a22'); box(322, 150, 110, 82, '#5a3a38', 4); box(336, 164, 82, 42, '#1d1016', 4); blaze(377, 206, 66, 42, now); poly([[318, 150], [350, 60], [404, 60], [436, 150]], '#4a3032'); limb([[40, 110], [118, 110]], '#6a4a3a', 5); for (const x of [54, 78, 102]) { limb([[x, 112], [x, 146]], '#8a94a4', 3); box(x - 6, 146, 12, 8, '#6a7484', 2); }
        box(196, 208, 62, 26, '#5d3d33', 3); for (let n = 0; n < 4; n++) limb([[204 + n * 15, 212], [204 + n * 15, 232]], '#4a2f28', 2);
        poly([[208, 208], [246, 208], [238, 196], [242, 186], [272, 182], [286, 174], [196, 174], [196, 184], [214, 188], [216, 196]], '#6f7c90'); poly([[196, 174], [286, 174], [278, 178.6], [196, 178.6]], '#b4c2d6');
        glow(234, 168, 46, 0.8, '255,150,70'); box(216, 167, 44, 7, '#ff9a4a', 3); box(224, 168, 24, 4, '#ffe19a', 2);
        const hx = lerp(26, 41, dn), hy = lerp(-106, -66, dn); person('smith', 162, 233, { lean: lerp(-0.05, 0.24, dn), nod: 0.14, h1: [hx, hy], h2: [38, -58] }); put(162 + hx, 233 + hy, 1, () => { limb([[-6, 0], [34, 0]], '#a0703f', 5); box(26, -11, 15, 22, '#8a94a4', 3); }, lerp(-1.1, 0.02, dn));
        if (age < 1) for (let n = 0; n < 42; n++) { const a = -Math.PI * (0.04 + RN[n] * 0.92), sp = 60 + RN[n + 50] * 130, u = age, x = 236 + Math.cos(a) * sp * u, y = 168 + Math.sin(a) * sp * u + 90 * u * u, life = 1 - u / (0.45 + RN[n + 100] * 0.55); if (life <= 0) continue; limb([[x, y], [x - Math.cos(a) * 7 * life, y - Math.sin(a) * 7 * life]], `rgba(255,${Math.round(150 + 90 * life)},100,${life})`, 2.2); }
      });
    },
    /** 地上、空中、天上，一口气看上去 */
    worlds({ s, now, p, B }) {
      const v = cam(p, now); if (B.at.startsWith('他都进去了')) v.cy = lerp(170, -560, ramp(s, 1, 8.2));
      lens(v, 1, () => {
        sky(['#0c0c30', '#1c2058', '#4a4a90', '#7fa6cc', '#f3d6a4'], -760, 232);
        for (let n = 0; n < 110; n++) oval(-1100 + RN[n] * 2600, -960 + RN[n + 110] * 640, 1 + RN[n + 220] * 1.6, 1 + RN[n + 220] * 1.6, `rgba(244,240,255,${0.55 + 0.4 * Math.sin(now * 1.3 + n)})`);
        // 撑着三层的光
        const q = g.createLinearGradient(20, 0, 380, 0); q.addColorStop(0, 'rgba(120,180,255,0)'); q.addColorStop(0.5, 'rgba(170,212,255,.5)'); q.addColorStop(1, 'rgba(120,180,255,0)'); g.fillStyle = q; g.fillRect(20, -1000, 360, 1300);
        // 天上
        const cloud = (x, y, k, c) => { for (const [a, b, r] of [[-44, 4, 26], [0, -6, 36], [42, 3, 28], [78, 9, 18], [-78, 10, 17]]) oval(x + a * k, y + b * k, r * k * 1.2, r * k * 0.62, c); };
        for (const [x, y, k] of [[60, -556, 1], [348, -604, 1.1], [-260, -580, 1.3], [640, -560, 1.3]]) { put(x, y - 12 * k, k, () => { box(-34, -44, 68, 44, '#f0c878'); poly([[-42, -44], [-20, -68], [0, -92], [20, -68], [42, -44]], '#e0a040'); limb([[0, -92], [0, -106]], '#f7dc9a', 3); for (const u of [-24, -8, 8, 24]) box(u - 3, -40, 6, 40, '#c98a3c'); }); cloud(x, y, k, '#b8b4e4'); cloud(x + 10, y + 10, k * 0.8, '#d6d2f4'); }
        // 空中
        for (const [x, y, k] of [[-60, -190, 1.1], [380, -140, 1], [150, -260, 0.8], [-420, -160, 1.4], [700, -210, 1.4]]) cloud(x + Math.sin(now * 0.1 + x) * 16, y, k, 'rgba(255,255,255,.62)');
        for (let n = 0; n < 11; n++) { const x = 60 + n * 26 + ((now * 9) % 60), y = -90 - Math.abs(n - 5) * 13 + Math.sin(now + n) * 3, f = Math.sin(now * 5 + n) * 6; curve([[x - 13, y - f], [x - 5, y - 5], [x, y], [x + 5, y - 5], [x + 13, y - f]], '#f6f2ff', 3.4); }
        // 地上
        const hill = (y, h, c) => { const a = [[-2600, 1400]]; for (let x = -2600; x <= 3000; x += 40) a.push([x, y - h * (0.6 + 0.4 * Math.sin(x * 0.01 + h))]); a.push([3000, 1400]); poly(a, c); }; hill(216, 46, '#7f9a96'); hill(234, 22, '#5c8a72'); box(-2600, 232, 5600, 1400, '#4f7a58');
        hut(110, 240, 1, 0.4); tree(50, 242, 1.1); tree(322, 242, 1.2); tree(-190, 244, 1.3); tree(560, 246, 1.4); person('farmer', 176, 246, { k: 0.55, h1: [26, -44] }); person('woman', 214, 246, { k: 0.52, face: -1 }); person('child', 238, 247, { k: 0.34, face: -1 }); put(272, 246, 0.6, () => { for (const u of [-18, -11, 13, 20]) limb([[u, -20], [u, -2]], '#cdbba3', 6); oval(0, -31, 28, 14, '#efe3cf'); oval(31, -40, 9, 8, '#efe3cf'); });
        drift((u, n) => [70 + RN[n] * 260 + Math.sin(u * 8 + n) * 10, 250 - u * 1080], 60, now, 0.035, '226,240,255', 2.4 + p.all * 3);
      });
    },
    /** 最后一根枝条：这一头是他的手，那一头是老师和叔祖 */
    last({ s, now, p, B }) {
      const v = cam(p, now); lens(v, 0.4, () => { sky(['#d98a72', '#6b4a86', '#2f3f74', '#1f4a62'], -330, 230); glow(470, 120, 210, 0.75, '255,214,150'); for (const [x, w] of [[-120, 26], [250, 14], [640, 24]]) curve([[x, -400], [x - 16, -100], [x + 4, 280]], '#2c4a66', w); });
      lens(v, 1, () => {
        box(-2600, 234, 5600, 1400, '#2c3b40'); box(-2600, 234, 5600, 4, '#4a6a60'); for (let n = 0; n < 13; n++) fallen(-190 + n * 66 + RN[n] * 22, 246 + (n % 3) * 9, 0.75 + RN[n + 9] * 0.4, n % 2 ? 1 : -1);
        axe(118, 250, 0.95, 1.52, 0.15);
        const tug = p.pull * Math.sin(now * 9) * 0.7 * (Math.sin(now * 1.4) > 0 ? 1 : 0.1), hx = 110 + tug, hy = 168, br = [[hx - 18, hy + 20], [hx - 8, hy + 8], [hx, hy], [170, 118], [250, 96], [330, 84], [400, 80], [446, 96], [466, 140], [466, 190]];
        person('bhishma', 494, 240, { k: 1.08, face: -1, h1: [25, -68], breath: Math.sin(now) * 0.4 }); person('drona', 432, 240, { h1: [32, -62], breath: Math.sin(now + 1) * 0.4 });
        person('arjuna', 72, 238, { h1: [38, -70], h2: p.pull > 0.5 ? [30, -64] : null, nod: p.pull ? 0.2 : 0.02, lean: 0.06 });
        curve(br, '#4a2f2a', 9); curve(br, '#8a6a45', 6); for (const [x, y, r] of [[146, 134, 0.5], [180, 113, -2.6], [206, 107, 0.2], [240, 98, 2.9], [268, 97, -0.2], [304, 98, 0.3], [336, 85, -2.9], [372, 82, 0.1], [410, 84, 2.8], [458, 118, -1], [466, 186, 0.1]]) pipal(x, y, 27, r + Math.sin(now * 1.3 + x) * 0.07, LEAF[x % 3], 'rgba(214,240,196,.4)'); pipal(hx - 18, hy + 18, 20, 0.5, '#7cc07c');
        for (let n = 0; n < 4; n++) limb([[hx - 5 + n * 1.6, hy + 7 - n * 4.4], [hx + 5 + n * 1.6, hy + 9 - n * 4.4]], n % 2 ? '#b67a50' : '#a86e47', 4.4);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
