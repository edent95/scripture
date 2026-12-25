// 《佛所行赞》第 14 章（梵文留下来的最后一章），「讲成故事」：打退魔军的那一夜，他先看见自己从前的一生又一生，再看见众生的苦。
// 王子只是一团光，越来越亮。地狱、饿鬼只画影子、火、剑一样的叶子，不画伤口。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { bcStage } from './buddhacarita-stage.js';
import { RN, chain } from './people.js';

const START = {
  tree: { cx: 200, cy: 150, z: 1, deep: 0, bright: 1.7, moon: 0, dawn: 0 },
  treeLate: { cx: 200, cy: 150, z: 1, deep: 0, bright: 2, moon: 0.75, dawn: 0 },
  doors: { cx: 0, cy: 150, z: 1.1, x: -65 },
  part: { cx: 200, cy: 150, z: 1, go: 0 },
  wheel: { cx: 200, cy: 150, z: 1 },
  plantain: { cx: 200, cy: 150, z: 1, peel: 0 },
  mirror: { cx: 200, cy: 150, z: 1, show: 0 },
  ways: { cx: 200, cy: 150, z: 1 },
  hell: { cx: 200, cy: 150, z: 1 },
  swords: { cx: 200, cy: 150, z: 1, x: -40, edge: 0, still: 0 },
  past: { cx: 200, cy: 150, z: 1, now2: 0 },
  beasts: { cx: 200, cy: 150, z: 1 },
  ox: { cx: 200, cy: 160, z: 1, x: 60 },
  tusk: { cx: 200, cy: 150, z: 1, x: 120 },
  kin: { cx: 200, cy: 150, z: 1, x: 200 },
  prey: { cx: 200, cy: 150, z: 1 },
  hungry: { cx: 200, cy: 160, z: 1, crawl: 0, lift: 0 },
  shibi: { cx: 200, cy: 150, z: 1 },
  born: { cx: 200, cy: 150, z: 1, lit: 0 },
  womb: { cx: 200, cy: 150, z: 1 },
  road: { cx: 200, cy: 150, z: 1 },
  leaf: { cx: 200, cy: 150, z: 1 },
};
export const BEATS = chain(START, [
  ['魔罗的军队走了', 'tree', 6, { cx: 200, cy: 140, z: 1.05 }],
  ['他的心沉下去', 'tree', 7, { deep: 0.6, cx: 200, cy: 184, z: 2.4 }],
  ['这还是夜里的第一更', 'tree', 7, { deep: 0.2, moon: 0.2, cx: 178, cy: 96, z: 1.3 }],
  ['再往前，还有一生', 'doors', 7, { x: 65, cx: 72, cy: 150, z: 1.4 }],
  ['一扇门接着一扇门', 'doors', 8, { x: 455, cx: 462, cy: 148, z: 1.15 }],
  ['成千上万扇门', 'doors', 8, { x: 975, cx: 975, cy: 120, z: 0.72 }],
  ['走到后来，他心里', 'doors', 6, { x: 975, cx: 985, cy: 172, z: 2.3 }],
  ['每一生，都有亲人', 'part', 8, { go: 1, cx: 200, cy: 156, z: 1.3 }],
  ['这世间实在无依无靠', 'wheel', 9, { cx: 200, cy: 140, z: 1.05 }],
  ['他想到一棵芭蕉', 'plantain', 7, { peel: 0.6, cx: 200, cy: 158, z: 1.4 }],
  ['剥到芯里', 'plantain', 6, { peel: 1, cx: 200, cy: 172, z: 2.5 }],
  ['夜更深了', 'treeLate', 6, { bright: 2.1, moon: 0.5, cx: 200, cy: 172, z: 1.6 }],
  ['整个世界都在他眼前', 'mirror', 7, { show: 1, cx: 200, cy: 142, z: 1.12 }],
  ['他看见众生死去，又投生', 'ways', 8, { cx: 200, cy: 142, z: 0.95 }],
  ['他一直看着', 'treeLate', 6, { bright: 2.3, moon: 0.6, cx: 200, cy: 196, z: 2.9 }],
  ['他看见最下面的地方', 'hell', 7, { cx: 200, cy: 150, z: 1.1 }],
  ['远远看见一片青黑色的林子', 'swords', 7, { x: 60, cx: 160, cy: 160, z: 1.1 }],
  ['每一片叶子都是一把剑', 'swords', 7, { x: 150, edge: 1, cx: 208, cy: 118, z: 1.7 }],
  ['他们受了这样的苦', 'swords', 6, { still: 1, cx: 160, cy: 186, z: 1.55 }],
  ['他也看见了从前', 'past', 7, { cx: 200, cy: 158, z: 1.2 }],
  ['他们作恶，本来是为了快乐', 'past', 7, { now2: 1, cx: 200, cy: 172, z: 1.32 }],
  ['有的投生成了各种各样的动物', 'beasts', 7, { cx: 200, cy: 150, z: 1 }],
  ['一头牛拉着车', 'ox', 7, { x: 170, cx: 178, cy: 168, z: 1.15 }],
  ['一头大象，力气比谁都大', 'tusk', 7, { x: 210, cx: 226, cy: 146, z: 1.25 }],
  ['还有的，为了一对牙', 'kin', 8, { x: 330, cx: 206, cy: 162, z: 1.08 }],
  ['天上飞的追天上飞的', 'prey', 8, { cx: 200, cy: 142, z: 0.98 }],
  ['有一个地方没有光', 'hungry', 6, { cx: 200, cy: 150, z: 0.95 }],
  ['嘴小得像针眼', 'hungry', 6, { cx: 128, cy: 172, z: 2.1 }],
  ['像尸毗王那样', 'shibi', 7, { cx: 200, cy: 152, z: 1.4 }],
  ['他看见了投生做人的', 'born', 6, { lit: 1, cx: 200, cy: 150, z: 1.1 }],
  ['一个孩子还没有出生', 'womb', 8, { cx: 200, cy: 150, z: 1.35 }],
  ['很多年前，他头几次出城', 'road', 8, { cx: 200, cy: 152, z: 1.05 }],
  ['他没有转开眼睛', 'treeLate', 7, { bright: 2.4, moon: 0.9, cx: 200, cy: 150, z: 1.15 }],
  ['梵文原本到这里残缺', 'leaf', 7, { cx: 196, cy: 160, z: 1.12 }],
  ['抓住不放，就又有下一次出生', 'treeLate', 7, { bright: 2.5, moon: 0.95, cx: 200, cy: 186, z: 2.2 }],
  ['天快亮的时候，他看清楚了', 'treeLate', 9, { bright: 2.8, moon: 1, dawn: 1, cx: 200, cy: 130, z: 0.85 }],
]);

const FOLK = {
  shibi: { skin: '#a56b45', hair: '#5a4a44', top: '#c9a24a', edge: '#fff0c0', cloth: '#f3ead9', shade: '#d3c8b0', sash: '#a8404a', crown: 1, beard: '#5a4a44' },
  soul: { skin: '#4a2c38', hair: '#26141f', top: null, edge: '#7a4438', cloth: '#5c3040', shade: '#40202e', sash: '#6e3a3a' },
  soul2: { skin: '#573242', hair: '#26141f', top: '#5a3040', edge: '#7a4438', cloth: '#6a3a48', shade: '#4a2634', sash: '#7a4438', gown: 1, bun: 1 },
  pret: { skin: '#5a5f78', hair: '#2a2c40', top: null, edge: '#6a6f88', cloth: '#454a62', shade: '#363a50', sash: '#3d4258' },
  rich: { skin: '#a26a44', hair: '#241b20', top: '#8a3a4c', edge: '#f0b451', cloth: '#a8485a', shade: '#823443', sash: '#f0b451', turban: '#e9b44c', beard: '#241b20' },
  rich2: { skin: '#94603d', hair: '#241b20', top: '#3f6f7a', edge: '#f0b451', cloth: '#4f8a90', shade: '#3a6a70', sash: '#f0b451', turban: '#c25b3a' },
};

const sets = (K) => {
  const S = bcStage(K, FOLK), { g } = K;
  const { poly, limb, box, oval, glow, fade, put, lens, person, blaze, wash, tree, cam, u1, curve, shape, sky, flat, siddhartha, bodhi, grass, dusky, arch, mini, townhouse } = S;
  const moving = (p, B, k, e = 1) => Math.abs((B.p[k] ?? 0) - p[k]) > e;
  const mix = (a, b, t) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], t))).join(',')})`;
  const COL = ['#e8606a', '#f08c94', '#ffd6dc'];
  /** 大象；c d 颜色，tusks 有没有牙 */
  const ele = (x, y, k, now, { face = 1, go = 0, c = '#7d7890', d = '#66617a', tusks = 1, low = 0, over } = {}) => put(x, y, k, () => { const w = Math.sin(now * 4) * go * 5; for (const [u, q, e] of [[-14, w, d], [22, -w, d], [-22, -w, c], [12, w, c]]) limb([[u, -26], [u + q, -4]], e, 11); oval(0, -42, 36, 24, c); const hy = -52 + low * 12; oval(36, hy, 17, 17, c); limb([[48, hy + 4], [56, hy + 20], [54, hy + 36 + Math.sin(now * 1.4) * 2], [60, hy + 42]], c, 8); shape(d, () => { g.moveTo(24, hy - 12); g.quadraticCurveTo(10, hy - 14, 12, hy + 8); g.quadraticCurveTo(18, hy + 22, 30, hy + 10); }); if (tusks) limb([[46, hy + 11], [58, hy + 14], [64, hy + 8]], '#fff6e0', 4); oval(42, hy - 4, 1.6, 1.8, '#241b20'); limb([[-35, -46], [-42, -30 + Math.sin(now * 2) * 3]], d, 3.4); over?.(); }, 0, face);
  /** 牛 */
  const ox = (x, y, k, now, { face = 1, go = 0, low = 0, c = '#efe4ce', d = '#cdbd9e' } = {}) => put(x, y, k, () => { const w = Math.sin(now * 3) * go * 6; for (const [u, q, e] of [[-22, -w, d], [18, w, d], [-28, w, c], [24, -w, c]]) limb([[u, -28], [u + q * 0.4, -14], [u + q, 0]], e, 7); box(-36, -58, 68, 32, c, 13); oval(18, -58, 13, 10, c); const hx = 50, hy = -52 + low * 24; limb([[26, -48], [hx - 4, hy]], c, 17); oval(hx + 5, hy + 4, 15, 9, c, 0.6); curve('#8a6a4a', 4, () => { g.moveTo(hx - 4, hy - 8); g.quadraticCurveTo(hx - 6, hy - 24, hx + 7, hy - 26); }); limb([[hx - 7, hy - 4], [hx - 17, hy]], d, 5); oval(hx + 3, hy, 1.7, 1.8, '#241b20'); limb([[-36, -52], [-43, -26]], d, 3); });

  return {
    /** 那一夜的树下。moon 月亮走到哪；deep 四周沉下去；dawn 天快亮 */
    tree({ now, p }) {
      const v = cam(p, now), m = p.moon, w = p.dawn; S.wild(v, now, { time: 'night', sun: [lerp(70, 372, m), 44 - Math.sin(m * Math.PI) * 44 + m * 20, 16 * (1 - w * 0.4)] });
      if (w > 0.01) { const q = g.createLinearGradient(0, -80, 0, 230); q.addColorStop(0, `rgba(58,63,112,${0.8 * w})`); q.addColorStop(0.6, `rgba(190,110,140,${0.75 * w})`); q.addColorStop(1, `rgba(255,200,140,${0.8 * w})`); g.fillStyle = q; g.fillRect(-1600, -900, 3600, 2200); lens(v, 0.3, () => glow(200, 206, 260, 0.8 * w, '255,220,150')); lens(v, 0.7, () => { flat(208, mix([38, 54, 92], [128, 120, 110], w)); for (let n = -5; n < 11; n++) tree(n * 104 + RN[n + 12] * 50, 214, 0.44, '#4f7a72', '#3d6660'); }); lens(v, 1, () => flat(224, mix([44, 63, 98], [122, 138, 104], w))); }
      lens(v, 1, () => { oval(200, 240, 150, 12, w > 0.5 ? '#7a9a66' : '#4a6a5c'); bodhi(200, 236, 1.02, now, { night: 1, a: 0.3 + 0.5 * w }); grass(200, 244, 1.25, '#a9c46a', '#86a34e'); for (let n = 0; n < 26; n++) put(70 + RN[n + 210] * 260, 240 + RN[n + 280] * 22, 0.8, () => shape(COL[n % 3], () => { g.moveTo(-6, 0); g.quadraticCurveTo(0, -6, 7, 0); g.quadraticCurveTo(0, 5, -6, 0); }), RN[n] * 6); });
      dusky(p.deep, '8,8,34');
      lens(v, 1, () => siddhartha(200, 204, now, { r: lerp(16.5, 20, w), cool: 1, bright: p.bright }));
    },
    /** 一扇门接着一扇门 */
    doors({ now, p }) {
      const v = cam(p, now); wash(['#0a0d2a', '#1a1c4c', '#3a3570'], -120, 220); lens(v, 0.12, () => S.stars(0.9, now));
      lens(v, 0.6, () => { for (let n = -6; n < 28; n++) { const x = n * 74; box(x - 30, 96, 62, 116, '#262659', 4); arch(x, 206, 15, 76, n % 3 ? '#6a5a7a' : '#8a6a6e'); } });
      const W = ['man', 'merchant', 'woman', 'farmer', 'guard', 'oldman', 'king', 'woman2', 'child', 'ascetic3', 'page', 'lady3'], B0 = [['#f0c79a', '#c97a5a'], ['#a8d0c4', '#5f9a86'], ['#f3d48a', '#c9923c'], ['#c4b0e0', '#7a62a8'], ['#f2b0a8', '#b85a60'], ['#b8d0ea', '#5f86b0']];
      lens(v, 1, () => { flat(222, '#2f2b60'); limb([[-1500, 222], [2600, 222]], '#5f56a0', 3); for (let r = 0; r < 3; r++) limb([[-1500, 236 + r * 16], [2600, 236 + r * 16]], '#3d3874', 2); box(-1500, 26, 4100, 12, '#4a4488');
        const c0 = Math.round(p.cx / 130); for (let n = c0 - 5; n <= c0 + 5; n++) { const x = n * 130, i = ((n % 12) + 12) % 12, [a, b] = B0[i % 6], near = cl(1 - Math.abs(p.x - x) / 120), who = W[i]; box(x - 58, 38, 116, 184, '#3d3874'); box(x - 50, 38, 5, 184, '#544d92'); arch(x, 222, 42, 166, '#8a7fc0');
          g.save(); g.beginPath(); g.moveTo(x - 31, 222); g.lineTo(x - 31, 150); g.bezierCurveTo(x - 45, 98, x - 18, 82, x, 70); g.bezierCurveTo(x + 18, 82, x + 45, 98, x + 31, 150); g.lineTo(x + 31, 222); g.closePath(); g.clip(); box(x - 46, 60, 92, 164, a); oval(x + 14, 118, 12, 12, '#fff4d8'); if (i % 3 === 0) { S.ridge(196, 24, b, 0.03, n); } else if (i % 3 === 1) townhouse(x - 38, 214, 54, 66, i); else { tree(x - 22, 216, 0.8, b, b); } box(x - 46, 210, 92, 20, b); person(who, x + 3, 222, { k: 0.86, face: i % 2 ? -1 : 1, h1: [14, -50 - (i % 3) * 8], breath: Math.sin(now * 1.3 + n) * 0.6 }); if (i % 4 === 1) mini(x - 20, 222, 1.3, i); g.restore(); box(x - 44, 222, 88, 5, '#a89adc'); if (near > 0.05) glow(x, 160, 90, 0.35 * near, '255,230,170'); }
        siddhartha(p.x, 196, now, { r: 14, cool: 1, bright: 1.7 }); });
    },
    /** 离开了亲人 */
    part({ now, p, B }) {
      const v = cam(p, now), u = p.go, st = moving(p, B, 'go', 0.03); S.wild(v, now, { time: 'dusk' });
      lens(v, 1, () => { poly([[-300, 262], [120, 236], [420, 228], [1900, 226], [1900, 240], [430, 244], [150, 262]], '#c9a878'); S.hut(40, 236, 1.5, 0.8); person('woman', 104, 246, { h1: [26, -62 - Math.sin(now * 2) * 4], nod: 0.05 }); person('child', 132, 250, { k: 0.66, h1: [22, -80 + Math.sin(now * 3) * 6] }); person('oldman', 74, 248, { nod: 0.2, lean: 0.12 }); person('man', lerp(170, 290, u), 246, { face: 1, step: st ? now * 4.4 : null, nod: 0.18, h1: [18, -56] }); limb([[lerp(170, 290, u) + 18, 248], [lerp(170, 290, u) + 18, 178]], '#8a5a34', 3); const x = lerp(170, 290, u) - 12; oval(x, 186, 12, 14, '#c94a68');
        // 路那头又是一户人家
        S.hut(388, 232, 0.8, 0.3 + 0.7 * u); mini(362, 236, 1.2, 1); mini(374, 238, 0.8, 5); });
    },
    /** 车轮转个不停 */
    wheel({ now, p }) {
      const v = cam(p, now); wash(['#1a1c4c', '#4a3a78', '#b0708c', '#eab08a'], -120, 230); lens(v, 0.12, () => S.stars(0.5, now)); lens(v, 0.4, () => S.ridge(226, 24, '#6a4a78', 0.013, 2));
      lens(v, 1, () => { flat(250, '#5a4468'); limb([[-1500, 250], [1900, 250]], '#8a6a8a', 3); const X = 200, Y = 146, R = 92, t = now * 0.24; oval(X, 254, 90, 7, 'rgba(30,20,50,.4)');
        curve('#6d4030', 17, () => g.arc(X, Y, R, 0, TAU)); curve('#c98a4a', 9, () => g.arc(X, Y, R, 0, TAU)); for (let n = 0; n < 12; n++) { const a = t + (n / 12) * TAU; limb([[X + Math.cos(a) * 16, Y + Math.sin(a) * 16], [X + Math.cos(a) * (R - 6), Y + Math.sin(a) * (R - 6)]], n % 2 ? '#a86f3c' : '#8a5632', 7); oval(X + Math.cos(a) * R, Y + Math.sin(a) * R, 3.4, 3.4, '#f0c868'); }
        poly([[X - 20, Y - 12], [X, Y - 22], [X + 20, Y - 12], [X + 20, Y + 12], [X, Y + 22], [X - 20, Y + 12]], '#6d4030'); poly([[X - 11, Y - 7], [X, Y - 13], [X + 11, Y - 7], [X + 11, Y + 7], [X, Y + 13], [X - 11, Y + 7]], '#e0a855');
        // 一圈人：上来，转过去，又下去
        for (let n = 0; n < 12; n++) { const a = t + ((n + 0.5) / 12) * TAU, s = Math.sin(a); mini(X + Math.cos(a) * R, Y + s * R + 13, 1.12, n, s < -0.6 ? 0.8 : 0); } });
    },
    /** 芭蕉一层一层剥开 */
    plantain({ now, p }) {
      const v = cam(p, now), q = p.peel; S.forest(v, now, { time: 'night', deep: 0.3 }); lens(v, 1, () => glow(200, 150, 190, 0.5, '190,230,170'));
      lens(v, 1, () => { for (const [x, k] of [[60, 0.8], [352, 0.9]]) { limb([[x, 236], [x, 120]], '#6f9a5a', 18 * k); for (let n = 0; n < 5; n++) curve('#5a9a62', 15 * k, () => { const d = (n - 2) * 26 * k; g.moveTo(x, 122); g.quadraticCurveTo(x + d * 0.6, 60, x + d * 1.7, 92 + Math.abs(n - 2) * 8 + Math.sin(now + n) * 2); }); }
        // 中间这一棵，切开来看：一层层的鞘往两边倒
        const C = ['#6f9a5a', '#86b06a', '#a4c784', '#c2dba0', '#dcebc0', '#eff5da'], L = 6; const core = ramp(q, 0.7, 1); if (core > 0) { glow(200, 160, 50 * core, 0.5 * core, '240,255,220'); } for (let n = 0; n < 5; n++) if (q < 0.1) curve('#5a9a62', 18, () => { const d = (n - 2) * 34; g.moveTo(200, 90); g.quadraticCurveTo(200 + d * 0.6, 14, 200 + d * 1.8, 54 + Math.abs(n - 2) * 9); });
        for (let n = 0; n < L; n++) { const o = ramp(q, n * 0.13, n * 0.13 + 0.3), w = 30 - n * 4.4; for (const d of [-1, 1]) shape(C[n], () => { const b = 200 + d * (w + 4), tx = 200 + d * lerp(w, w + 92 - n * 11, o), ty = lerp(84, 150 + n * 9, o * o); g.moveTo(200 + d * (1 - o) * 0, 240); g.lineTo(b, 240); g.quadraticCurveTo(200 + d * lerp(w + 2, w + 26, o), lerp(160, 108 + n * 10, o), tx, ty); g.quadraticCurveTo(200 + d * lerp(w * 0.5, w + 12, o), lerp(120, 126 + n * 9, o), 200 + d * lerp(0, w * 0.55, o), 240); }); if (o < 0.6) { box(200 - w, 84 + n, w * 2, 156 - n, C[n], 3); for (let m = -2; m <= 2; m++) limb([[200 + m * w * 0.36, 92], [200 + m * w * 0.36, 234]], 'rgba(60,96,60,.28)', 1.4); } }
        oval(200, 240, 52, 7, '#4a5a4c'); if (core > 0.3) for (let n = 0; n < 7; n++) { const u = u1(now * 0.12 + n / 7); oval(200 + Math.sin(u * 7 + n) * 8, 232 - u * 100, 1.4, 1.4, `rgba(244,255,226,${0.7 * core * Math.sin(Math.PI * u)})`); } });
    },
    /** 一面干净的镜子里，整个世界 */
    mirror({ now, p }) {
      const v = cam(p, now), q = p.show; wash(['#0a0d2a', '#1a1c4c', '#34306a'], -120, 230); lens(v, 0.12, () => S.stars(0.9, now));
      lens(v, 1, () => { flat(244, '#26265a'); glow(200, 136, 230, 0.6 * q, '255,232,180'); for (const [w, y, h, c] of [[13, 226, 90, '#8a5a30'], [9, 226, 90, '#c98a3c']]) box(200 - w, y, w * 2, h, c, 6); for (let n = 0; n < 3; n++) oval(200, 254 + n * 14, 15, 5, '#f0c868'); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; oval(200 + Math.cos(a) * 110, 130 + Math.sin(a) * 110, 6, 6, n % 2 ? '#c98a3c' : '#e8b85a'); } oval(200, 130, 110, 110, '#8a5a30'); oval(200, 130, 105, 105, '#f0c868'); oval(200, 130, 98, 98, '#1a2a5c');
        g.save(); g.beginPath(); g.ellipse(200, 130, 98, 98, 0, 0, TAU); g.clip(); fade(q, () => { const G = g.createLinearGradient(0, 30, 0, 150); G.addColorStop(0, '#6fb0cc'); G.addColorStop(1, '#f3e6bf'); g.fillStyle = G; g.fillRect(70, 20, 270, 220); oval(268, 82, 13, 13, '#fff4d0');
            for (let n = 0; n < 6; n++) poly([[70 + n * 46, 140], [100 + n * 46, 96 - RN[n] * 24], [134 + n * 46, 140]], n % 2 ? '#a9bccb' : '#93a9b8'), poly([[92 + n * 46, 108 - RN[n] * 17], [100 + n * 46, 96 - RN[n] * 24], [109 + n * 46, 108 - RN[n] * 17]], '#fbf8ee');
            box(70, 136, 270, 100, '#94b886'); shape('#5aa6b4', () => { g.moveTo(230, 138); g.quadraticCurveTo(196, 158, 240, 176); g.quadraticCurveTo(270, 190, 230, 226); g.lineTo(330, 226); g.lineTo(330, 138); }); for (let n = 0; n < 5; n++) townhouse(112 + n * 20, 164 + (n % 2) * 4, 18, 20 + RN[n + 9] * 12, n); for (let n = 0; n < 5; n++) tree(122 + n * 28, 184 + (n % 2) * 10, 0.3, '#5d9a62', '#4a8252'); for (let n = 0; n < 13; n++) mini(112 + u1(RN[n] + now * 0.012) * 100, 186 + RN[n + 20] * 26, 0.55, n); put(280, 172, 0.5, () => { shape('#8a5a34', () => { g.moveTo(-26, 0); g.quadraticCurveTo(0, 16, 26, 0); }); limb([[0, 0], [0, -34]], '#6d4a3c', 3); poly([[2, -34], [22, -8], [2, -6]], '#fff4e0'); }); ele(160, 214, 0.34, now); for (let n = 0; n < 3; n++) { const x = 120 + n * 24 + Math.sin(now * 0.4) * 8, y = 74 + n * 5; limb([[x - 6, y - 3], [x, y], [x + 6, y - 3]], '#4a5a7a', 1.8); } }); poly([[126, 20], [166, 20], [106, 180], [66, 180]], 'rgba(255,255,255,.14)'); poly([[178, 20], [188, 20], [126, 200], [116, 200]], 'rgba(255,255,255,.12)'); g.restore(); });
    },
    /** 善往上，恶往下 */
    ways({ now, p }) {
      const v = cam(p, now); wash(['#e8c8a0', '#8a86c0', '#2a2a5c', '#1a0f24'], -90, 290);
      lens(v, 1, () => { glow(80, -10, 240, 0.9, '255,240,200'); glow(330, 290, 220, 0.8, '230,80,40'); for (const [x, y, w] of [[40, 24, 70], [118, 12, 60], [-40, 34, 80], [80, 40, 60]]) { oval(x, y, w, 15, '#fff4e0'); oval(x + 12, y - 11, w * 0.5, 13, '#fffaf0'); } S.mansion(76, 18, 0.42, { lit: 1 });
        // 中间一片地
        shape('#4a4678', () => { g.moveTo(110, 158); g.quadraticCurveTo(200, 140, 292, 158); g.quadraticCurveTo(260, 190, 206, 196); g.quadraticCurveTo(140, 190, 110, 158); }); oval(200, 156, 92, 12, '#6f7aa8');
        curve('rgba(255,238,196,.55)', 12, () => { g.moveTo(150, 152); g.bezierCurveTo(90, 136, 160, 80, 90, 40); }); curve('rgba(150,50,44,.6)', 14, () => { g.moveTo(250, 156); g.bezierCurveTo(330, 170, 260, 220, 330, 286); });
        const bz = (a, b, c, d, t) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d; for (let n = 0; n < 8; n++) { const u = u1(now * 0.05 + n / 8), x = bz(150, 90, 160, 90, u), y = bz(152, 136, 80, 40, u); glow(x, y - 14, 22, 0.6, '255,240,190'); fade(Math.min(1, (1 - u) * 5, u * 8), () => mini(x, y, lerp(1.05, 0.6, u), n * 3 + 1)); const X = bz(250, 330, 260, 330, u), Y = bz(156, 170, 220, 286, u); fade(Math.min(1, (1 - u) * 4, u * 8), () => { box(X - 5, Y - 23, 10, 23, '#5a3040', 4); oval(X, Y - 28, 4.4, 5, '#3a1c2a'); }); }
        for (let n = 0; n < 7; n++) mini(158 + n * 14, 160 + (n % 2) * 4, 0.8, n); });
    },
    /** 地狱：火、烧红的铁，只有影子 */
    hell({ now, p }) {
      const v = cam(p, now); wash(['#140812', '#3a0f1c', '#8a2a20'], -120, 230);
      lens(v, 0.4, () => { glow(200, 220, 360, 0.7, '255,90,40'); for (let n = -6; n < 14; n++) { const x = n * 62, h = 70 + RN[n + 20] * 80; poly([[x - 40, 236], [x - 8, 226 - h], [x + 6, 232 - h], [x + 44, 236]], '#2a0d18'); } });
      lens(v, 0.75, () => { for (const x of [-80, 60, 350, 500]) { box(x - 10, 70, 20, 160, '#d9502a', 4); box(x - 4, 70, 6, 160, '#ff9a4a', 3); glow(x, 150, 70, 0.5, '255,110,50'); } });
      lens(v, 1, () => { flat(222, '#2a0e18'); shape('#e8602c', () => { g.moveTo(-1500, 262); for (let x = -1500; x < 1900; x += 50) g.quadraticCurveTo(x + 25, 254 + Math.sin(now * 1.6 + x) * 5, x + 50, 262); g.lineTo(1900, 900); g.lineTo(-1500, 900); }); for (let n = 0; n < 16; n++) { const x = -260 + u1(RN[n] + now * 0.01) * 900; limb([[x, 272 + RN[n + 20] * 26], [x + 26, 272 + RN[n + 20] * 26]], '#ffb45a', 3.4); }
        [[70, 1, 0.5], [112, 1, 0.35], [160, -1, 0.5], [232, 1, 0.45], [282, -1, 0.3], [330, -1, 0.5], [20, 1, 0.4], [384, -1, 0.4]].forEach(([x, f, nd], n) => person(n % 3 === 1 ? 'soul2' : 'soul', x, 240 + (n % 2) * 8, { k: 0.86, face: f, nod: nd, lean: 0.24, step: now * 1.6 + n, h1: n % 2 ? [18, -84] : [22, -50], h2: n % 2 ? [8, -88] : undefined })); for (const [x, h] of [[-20, 60], [136, 34], [204, 44], [306, 38], [420, 64]]) blaze(x, 266, h * 0.6, h, now); for (let n = 0; n < 34; n++) { const u = u1(now * 0.16 + RN[n]); oval(-100 + RN[n + 30] * 600 + Math.sin(u * 9 + n) * 8, 262 - u * 270, 1.8, 1.8, `rgba(255,190,100,${1 - u})`); } });
    },
    /** 剑叶林 */
    swords({ now, p, B }) {
      const v = cam(p, now), e = p.edge, go = moving(p, B, 'x', 3); wash(['#160a1c', '#3a1626', '#7a2f2a'], -120, 230); lens(v, 0.4, () => glow(-60, 220, 260, 0.8, '255,100,50')); lens(v, 0.6, () => { for (let n = 0; n < 9; n++) { const x = 190 + n * 48; box(x, -80, 10, 310, '#14283a'); oval(x, 10 + RN[n] * 30, 40, 34, '#14283a'); } });
      lens(v, 1, () => { flat(228, '#1f1a2c'); poly([[-1500, 228], [120, 228], [60, 900], [-1500, 900]], '#3a1a22'); for (const [x, h] of [[-70, 60], [-130, 80], [-10, 34]]) blaze(x, 240, h * 0.6, h, now);
        for (const [x, k, i] of [[244, 1, 0], [300, 1.2, 1], [350, 1.05, 2], [416, 1.3, 3], [490, 1.1, 4]]) { limb([[x, 236], [x - 4, 150], [x + 3, 40]], '#1f3344', 12 * k); for (let n = 0; n < 4; n++) limb([[x, 130 - n * 24], [x + (n % 2 ? 40 : -40) * k, 96 - n * 22]], '#1f3344', 5);
          for (let n = 0; n < 26; n++) { const px = x + (RN[n + i * 31] - 0.5) * 118 * k, py = 24 + RN[n + i * 17 + 60] * 104 * k, a = (RN[n + i * 7] - 0.5) * 1.1 + Math.sin(now * 1.1 + n) * 0.06; put(px, py, 1, () => { const gl = e > 0.4 && u1(now * 0.3 + RN[n + 90]) < 0.12; if (e < 0.98) fade(1 - e, () => shape(n % 2 ? '#2f5f70' : '#24505f', () => { g.moveTo(0, -4); g.quadraticCurveTo(9, 8, 0, 26); g.quadraticCurveTo(-9, 8, 0, -4); })); if (e > 0.02) fade(e, () => { poly([[-3, 0], [3, 0], [2.4, 26], [0, 33], [-2.4, 26]], gl ? '#ffffff' : n % 2 ? '#a8bccb' : '#8098ac'); limb([[0, 3], [0, 27]], '#5f7688', 0.9); limb([[-6, 0], [6, 0]], '#c98a3c', 2.6); limb([[0, 0], [0, -7]], '#6d3a34', 3); }); }, a); } }
        [[0, 'soul', 1], [-34, 'soul2', 0.96], [-66, 'soul', 0.98]].forEach(([d, w, k], n) => person(w, p.x + d, 246 + (n % 2) * 6, { k, face: 1, step: go ? now * 4.4 + n : null, lean: p.still > 0.4 ? 0.2 : go ? 0.2 : 0.04, nod: p.still > 0.4 ? 0.5 : e > 0.5 ? -0.42 : 0.05, h1: go && e < 0.5 ? [30, -62] : [14, -44] })); });
      dusky(0.4 * p.still);
    },
    /** 从前笑着，后来哭着：同一群人 */
    past({ now, p }) {
      const v = cam(p, now), q = p.now2; wash([mix([42, 26, 64], [20, 8, 18], q), mix([122, 60, 80], [58, 15, 28], q), mix([220, 130, 90], [130, 40, 32], q)], -120, 230);
      lens(v, 0.6, () => { flat(200, mix([90, 60, 70], [50, 18, 28], q)); for (let n = 0; n < 7; n++) S.hut(-30 + n * 76, 214, 0.7, 0); for (const x of [122, 274]) blaze(x, 202, 34, 54, now + x, 1); for (let n = 0; n < 6; n++) { const u = u1(now * 0.12 + n / 6); oval(n % 2 ? 122 : 274, 170 - u * 130, 10 + u * 26, 8 + u * 16, `rgba(40,24,44,${0.5 * (1 - u)})`); } });
      lens(v, 1, () => { flat(226, mix([120, 78, 70], [42, 14, 24], q)); fade(1 - q, () => { for (const x of [22, 378]) { limb([[x, 240], [x, 130]], '#6d4a3c', 5); blaze(x, 132, 18, 28, now); } box(138, 216, 124, 9, '#a8693c', 3); for (const u of [148, 252]) limb([[u, 222], [u, 246]], '#8a5632', 6); for (const [x, c] of [[160, '#f0c868'], [186, '#d9713f'], [214, '#f0c868'], [240, '#8a62a8']]) { oval(x, 212, 9, 5, c); } poly([[196, 215], [190, 198], [204, 192], [214, 200], [210, 215]], '#d8a045'); });
        if (q > 0.3) for (const [x, h] of [[-30, 60], [430, 64], [200, 30]]) blaze(x, 262, h * 0.6, h * ramp(q, 0.3, 1), now);
        const t = Math.abs(Math.sin(now * 4)), dark = q > 0.5; [['rich', 100, 1], ['rich2', 300, -1], ['rich2', 62, 1], ['rich', 342, -1]].forEach(([w, x, f], n) => { const b = Math.abs(Math.sin(now * 4 + n)); person(dark ? (n % 2 ? 'soul2' : 'soul') : w, x, 246 + (n > 1 ? 6 : 0), { face: f, k: n > 1 ? 0.94 : 1, nod: lerp(-0.34 - b * 0.1, 0.62, q), lean: lerp(-0.1 - b * 0.04, 0.34, q), h1: q > 0.5 ? [15, -88 + 26 * q] : [30, -76 - b * 6], h2: q > 0.5 ? [11, -84 + 24 * q] : undefined, breath: b }); if (!dark && n < 2) put(x + f * 32, 246 - 82 - b * 6, 1, () => { poly([[-6, -8], [6, -8], [3, 2], [-3, 2]], '#f0c868'); limb([[0, 2], [0, 7]], '#f0c868', 2); }); }); });
      if (q > 0.02) dusky(0.45 * q);
    },
    /** 各种各样的动物 */
    beasts({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'pale', water: 1, sun: [320, 30, 16] });
      lens(v, 1, () => { ele(74, 232, 0.92, now); ox(172, 238, 0.76, now, { low: 0.9 }); S.kanthaka(262, 236, 0.74, now, { saddle: 0, rein: 0, c: '#a8734a', d: '#85572f', nod: 0.9 }); S.deer(338, 236, 0.9, now, -1); S.deer(372, 240, 0.8, now + 2, -1, 1); for (let n = 0; n < 4; n++) { const u = now * 0.4 + n * 1.6, x = 90 + n * 74 + Math.sin(u) * 12, y = 274 + (n % 2) * 8; oval(x, y, 11, 4.6, ['#e8a23c', '#c9d6e0', '#d9713f', '#e8dcc2'][n]); poly([[x - 9, y], [x - 18, y - 5], [x - 17, y + 5]], ['#e8a23c', '#c9d6e0', '#d9713f', '#e8dcc2'][n]); } for (let n = 0; n < 5; n++) { const x = 120 + n * 44 + Math.sin(now * 0.7 + n) * 16, y = 70 + (n % 3) * 18, w = Math.sin(now * 8 + n) * 6; limb([[x - 11, y - w], [x - 4, y + 1], [x, y]], '#4a4a66', 3); limb([[x + 11, y - w], [x + 4, y + 1], [x, y]], '#4a4a66', 3); } S.rock(-30, 240, 1.4); });
    },
    ox({ now, p, B }) {
      const v = cam(p, now), x = p.x; S.wild(v, now, { time: 'day', sun: [300, 20, 22], ground: '#d9b888' });
      lens(v, 1, () => { glow(300, 20, 260, 0.5, '255,240,190'); for (let n = 0; n < 12; n++) limb([[-200 + n * 70, 262 + (n % 3) * 9], [-160 + n * 70, 262 + (n % 3) * 9]], '#c09a66', 3); const cx = x - 104; for (const d of [26, -30]) { oval(cx + d, 224, 23, 23, '#6d4a3c'); oval(cx + d, 224, 17, 17, '#d9b888'); for (let n = 0; n < 7; n++) { const a = (n / 7) * TAU + (x + d) / 23; limb([[cx + d, 224], [cx + d + Math.cos(a) * 19, 224 + Math.sin(a) * 19]], '#8a5a34', 3.4); } oval(cx + d, 224, 4.6, 4.6, '#6d4a3c'); } box(cx - 62, 196, 122, 12, '#a8703c', 3); for (const [u, w, r] of [[-44, 176, 0], [-14, 172, 1], [16, 176, 2], [-28, 152, 1], [2, 150, 0]]) { oval(cx + u, w + 6, 20, 15, ['#d9c49a', '#c9b080', '#e6d6b0'][r]); limb([[cx + u - 5, w - 6], [cx + u + 5, w - 6]], '#a8804a', 3); } limb([[cx + 56, 200], [x + 50, 196]], '#8a5a34', 6); ox(x + 26, 246, 1.05, now, { go: moving(p, B, 'x', 2) ? 1 : 0.15, low: 0.95 + Math.sin(now * 1.5) * 0.05 }); limb([[x + 44, 176], [x + 58, 206]], '#8a5a34', 7); for (let n = 0; n < 3; n++) { const u = u1(now * 0.5 + n / 3); oval(x + 88 + n * 2, 226 + u * 20, 1.6, 2.4, `rgba(220,240,250,${1 - u})`); }
        person('driver2', x - 34, 250, { step: moving(p, B, 'x', 2) ? now * 5 : null, h1: [30, -66], lean: 0.1 }); limb([[x - 14, 178], [x + 2 + Math.sin(now * 3) * 2, 190]], '#6d4a3c', 3); });
    },
    tusk({ now, p, B }) {
      const v = cam(p, now), x = p.x, go = moving(p, B, 'x', 2) ? 1 : 0.2; S.forest(v, now, { time: 'dusk', deep: 0.4 });
      lens(v, 1, () => { ele(x, 250, 2, now, { go, low: 0.3, over: () => { limb([[-10, -66], [14, -66]], '#a8404a', 6); person('driver', 16, -64, { k: 0.4, sit: 1, seat: 8, h1: [30, -34 + Math.sin(now * 2) * 3], lean: 0.12 }); limb([[27, -80], [34, -70]], '#6d4a3c', 1.6); curve('#e6ecf0', 1.8, () => { g.moveTo(34, -70); g.quadraticCurveTo(38, -66, 34, -64); }); } }); limb([[x - 44, 236], [x - 90, 246], [x - 150, 246]], '#5d5468', 4); for (let n = 0; n < 5; n++) oval(x - 60 - n * 20, 245, 6, 3, '#8a8098'); });
    },
    /** 猎人走了，亲族站着看 */
    kin({ now, p, B }) {
      const v = cam(p, now); S.wild(v, now, { time: 'dusk' });
      lens(v, 1, () => { ele(66, 240, 1.15, now, { low: 0.9, c: '#77728a', d: '#605b74' }); ele(-20, 236, 1.2, now, { low: 0.6 }); ele(132, 246, 0.6, now, { tusks: 0, low: 0.7, c: '#8a859c', d: '#706b84' });
        // 空出来的一块地
        oval(212, 248, 46, 8, '#a8986a'); for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU; limb([[212 + Math.cos(a) * 44, 248 + Math.sin(a) * 8], [212 + Math.cos(a) * 52, 246 + Math.sin(a) * 9]], '#7f8a5c', 2.6); }
        const go = moving(p, B, 'x', 3); for (const [d, w] of [[0, 'hunter'], [-44, 'man2']]) { const x = p.x + d; person(w, x, 246 - d * 0.05, { step: go ? now * 5 + d : null, h1: [6, -72], h2: [-8, -70] }); if (!d) curve('#fff6e0', 7, () => { g.moveTo(x - 30, 178); g.quadraticCurveTo(x, 152, x + 36, 168); }); else { limb([[x - 26, 172], [x + 24, 172]], '#8a5a34', 4); shape('#c98a4e', () => { g.moveTo(x - 22, 172); g.lineTo(x + 18, 172); g.quadraticCurveTo(x + 22, 196, x + 8, 204); g.quadraticCurveTo(x - 4, 192, x - 16, 204); g.quadraticCurveTo(x - 26, 190, x - 22, 172); }); } } });
    },
    /** 天上、水里、地上，一个追一个 */
    prey({ now, p }) {
      const v = cam(p, now), t = now; sky('dusk', v, now, { sun: [330, 116, 20], hills: ['#8a6a94', '#6f6480'], y: 160 });
      lens(v, 1, () => { flat(162, '#7f7a5c'); for (let n = 0; n < 18; n++) limb([[-200 + n * 48, 170 + (n % 3) * 9], [-197 + n * 48, 160 + (n % 3) * 9]], '#6a6a48', 2.4);
        const X = 200 + Math.sin(t * 0.5) * 16; put(X + 66, 74, 1, () => { const w = Math.sin(t * 14) * 9; oval(0, 0, 10, 5, '#f3ead9'); oval(10, -3, 4.6, 4.4, '#f3ead9'); poly([[14, -4], [19, -2], [14, -1]], '#e8a23c'); poly([[-8, 0], [-19, -3], [-18, 4]], '#d3c8b0'); poly([[-4, 0], [-2, -16 - w], [5, 0]], '#d3c8b0'); }); put(X - 34, 54, 1.25, () => { const w = Math.sin(t * 6) * 8; poly([[-5, 2], [-40, -16 - w], [-30, 2], [-8, 8]], '#5a3a34'); poly([[4, 0], [16, -34 - w], [26, -20 - w], [12, 6]], '#7a5040'); oval(2, 3, 17, 7, '#8a5a44', 0.2); poly([[-12, 3], [-30, 9], [-26, -1]], '#5a3a34'); oval(18, 5, 7, 6, '#a87054'); shape('#e8a23c', () => { g.moveTo(23, 2); g.quadraticCurveTo(33, 5, 27, 12); g.lineTo(22, 8); }); oval(19, 4, 1.4, 1.4, '#1f1424'); limb([[6, 9], [16, 17]], '#e8a23c', 3); });
        // 地上：老虎追鹿
        const run = (f) => Math.sin(t * 9 + f) * 12; put(X + 74, 208 - Math.abs(Math.sin(t * 5)) * 6, 1, () => { for (const [u, q] of [[-12, run(0)], [-8, run(1)], [10, run(3)], [14, run(4)]]) limb([[u, -20], [u + q, -2]], '#a8703c', 3.4); oval(0, -27, 19, 8.4, '#c98a4e'); limb([[14, -30], [28, -48]], '#c98a4e', 6.4); limb([[28, -50], [38, -46]], '#c98a4e', 6); limb([[26, -52], [18, -66]], '#8a5a34', 2); limb([[-18, -30], [-23, -26]], '#fbe9cc', 3); for (let n = 0; n < 4; n++) oval(-8 + n * 5, -29, 1.4, 1.4, '#fbe9cc'); }); put(X - 52, 212 - Math.abs(Math.sin(t * 4.6 + 1)) * 6, 1.12, () => { for (const [u, q] of [[-24, run(0.5)], [-17, run(1.4)], [17, run(3.4)], [24, run(4.2)]]) limb([[u, -20], [u + q, -2]], '#c97a34', 8); curve('#d98a3a', 6, () => { g.moveTo(-30, -30); g.quadraticCurveTo(-50, -32, -52, -46 + Math.sin(t * 5) * 4); }); oval(0, -28, 34, 12.6, '#d98a3a'); for (let n = 0; n < 6; n++) limb([[-22 + n * 8, -39], [-20 + n * 8, -29]], '#2a1822', 3); oval(37, -34, 13, 12, '#d98a3a'); oval(31, -45, 4, 4, '#d98a3a'); oval(46, -30, 7, 5, '#f3dcb8'); oval(40, -37, 1.7, 1.7, '#1f1424'); shape('#3a0f1e', () => { g.moveTo(42, -28); g.lineTo(52, -29); g.lineTo(46, -23); }); });
        // 水里：大鱼追小鱼
        box(-1600, 222, 3600, 900, '#2f6480'); limb([[-1500, 222], [1900, 222]], '#a8d0d8', 3); for (let n = 0; n < 12; n++) limb([[-200 + u1(RN[n] + now * 0.02) * 800, 232 + RN[n + 9] * 50], [-180 + u1(RN[n] + now * 0.02) * 800, 232 + RN[n + 9] * 50]], 'rgba(200,230,236,.35)', 2); const w = Math.sin(t * 7) * 4; for (let n = 0; n < 4; n++) { const fx = X + 70 + (n % 2) * 22, fy = 242 + n * 8 + Math.sin(t * 3 + n) * 2; oval(fx, fy, 8, 3.6, '#ffc46a'); poly([[fx - 7, fy], [fx - 14, fy - 4 + w * 0.4], [fx - 14, fy + 4 + w * 0.4]], '#e8a23c'); } put(X - 20, 254, 1, () => { shape('#5a7a94', () => { g.moveTo(-40, 0); g.quadraticCurveTo(-6, -24, 36, -7); g.lineTo(24, 1); g.lineTo(36, 9); g.quadraticCurveTo(-6, 20, -40, 0); }); poly([[-36, 0], [-56, -13 + w], [-54, 13 + w]], '#46647c'); poly([[-8, -13], [2, -25], [10, -13]], '#46647c'); oval(18, -7, 2.8, 2.8, '#fff0c0'); oval(18.6, -7, 1.3, 1.3, '#1f1424'); for (let n = 0; n < 3; n++) { fangs(25 + n * 4, -4); } }); });
      function fangs(x, y) { poly([[x, y], [x + 3, y - 0.6], [x + 1.6, y + 4]], '#fff3dc'); }
    },
    /** 没有光的地方 */
    hungry({ now, p }) {
      const v = cam(p, now), c = p.crawl, l = ramp(p.lift, 0.55, 1); wash(['#0a0c18', '#171a2c', '#2a2e44'], -120, 230); lens(v, 0.5, () => { S.ridge(206, 40, '#12152a', 0.017, 1); for (let n = 0; n < 6; n++) { const x = -40 + n * 96; limb([[x, 214], [x - 4, 150], [x + 12, 118]], '#0f1222', 6); limb([[x - 3, 160], [x - 22, 134]], '#0f1222', 4); limb([[x + 1, 142], [x + 24, 128]], '#0f1222', 3); } });
      const ghost = (x, y, k, f, o = {}) => put(x, y, k, () => { const b = Math.sin(now * 1.2 + x) * 1; limb([[-8, -10], [16, -26], [22, 0]], '#434860', 6); shape('#5a5f78', () => { g.moveTo(-12, -44); g.quadraticCurveTo(-26, -18, -14, -3); g.quadraticCurveTo(6, 6, 24 + b, -8); g.quadraticCurveTo(32 + b, -30, 12, -46); }); for (let n = 0; n < 3; n++) limb([[-8 + n, -46 - n * 6], [8 + n, -47 - n * 6]], '#434860', 1.8); poly([[-10, -42], [-8, -68], [10, -68], [13, -42]], '#5a5f78'); limb([[2, -66], [6, -82]], '#5a5f78', 4); oval(8, -92, 12, 13, '#5a5f78'); poly([[-4, -98], [0, -107], [12, -107], [19, -98], [6, -100], [0, -86]], '#33374c'); oval(17.5, -86, 1.1, 1.1, '#14182a'); limb([[-4, -10], [22, -14], [30, 0]], '#4e536b', 6.4); limb([[8, -62], ...(o.arm ?? [[24, -46], [16, -28]])], '#4e536b', 5); const h = (o.arm ?? [[24, -46], [16, -28]])[1]; oval(h[0], h[1], 4, 4, '#5a5f78'); }, o.rot ?? 0, f);
      lens(v, 1, () => { flat(226, '#1f2338'); for (let n = 0; n < 20; n++) oval(-300 + RN[n] * 1000, 236 + RN[n + 30] * 44, 22, 3, '#282c44'); for (const [x, y, k, f] of [[10, 236, 0.86, 1], [330, 236, 0.9, -1], [386, 246, 1, -1], [-60, 248, 1, 1]]) ghost(x, y, k, f); glow(126, 190, 90, 0.18, '180,190,230'); ghost(126, 250, 1.12, 1);
        const x = lerp(176, 232, ramp(c, 0, 0.6)), sc = [262, 250]; glow(sc[0], lerp(248, 172, l), 34, 0.4, '255,206,130'); const hand = l > 0.02 ? [lerp(34, 24, l), lerp(-6, -76, l)] : [34, -5 + Math.abs(Math.sin(now * 3)) * (c < 0.6 ? -8 : 0)]; ghost(x, 256, 1, 1, { arm: [[32, lerp(-34, -56, l)], hand], rot: lerp(0.32, 0.02, l) }); const fx = l > 0.02 ? x + hand[0] + 3 : sc[0], fy = l > 0.02 ? 256 + hand[1] - 4 : sc[1]; poly([[fx - 9, fy + 2], [fx - 6, fy - 6], [fx + 3, fy - 8], [fx + 9, fy - 2], [fx + 6, fy + 4]], '#c98a4e'); oval(fx - 1, fy - 3, 2, 1.6, '#e8b87a'); if (l > 0.7) for (let n = 0; n < 4; n++) { const u = u1(now * 0.5 + n / 4); oval(fx + Math.sin(n * 2) * 5, fy + 5 + u * 60, 1.8, 1.8, `rgba(201,138,78,${1 - u})`); } });
      dusky(0.4, '4,6,16');
    },
    /** 尸毗王和鸽子 */
    shibi({ now, p }) {
      const v = cam(p, now); S.palace(v, now, { time: 'day' });
      lens(v, 1, () => { glow(196, 150, 120, 0.6, '255,240,200'); person('shibi', 150, 238, { nod: 0.22, h1: [38, -62], h2: [33, -58] }); put(192, 172, 1.1, () => { oval(0, 0, 13, 8, '#fffaf0', -0.12); oval(-12, -8, 6, 5.6, '#fffaf0'); poly([[-17, -9], [-23, -7], [-17, -5]], '#e8a23c'); poly([[10, -2], [27, 1], [25, 7], [8, 5]], '#e2dac8'); shape('#ece4d2', () => { g.moveTo(-6, -3); g.quadraticCurveTo(6, -12, 18, 0); g.quadraticCurveTo(6, 8, -6, -3); }); oval(-13.4, -9, 1.1, 1.1, '#241b20'); }, 0, -1);
        // 天平，另一头空着；鹰停在架子上
        limb([[292, 240], [292, 120]], '#c98a3c', 6); box(268, 234, 48, 8, '#a8693c', 3); const a = Math.sin(now * 0.8) * 0.03; put(292, 124, 1, () => { limb([[-44, 0], [44, 0]], '#d8a045', 5); for (const d of [-44, 44]) { limb([[d, 0], [d - 15, 52]], '#d8a045', 1.6); limb([[d, 0], [d + 15, 52]], '#d8a045', 1.6); shape('#f0b451', () => { g.moveTo(d - 20, 52); g.quadraticCurveTo(d, 70, d + 20, 52); }); } }, a); put(292, 118, 0.95, () => { shape('#7a5040', () => { g.moveTo(8, 0); g.quadraticCurveTo(22, -20, 6, -42); g.quadraticCurveTo(-16, -40, -12, -14); g.quadraticCurveTo(-8, 0, 8, 0); }); poly([[4, -6], [26, 14], [14, 14], [-2, 0]], '#5a3a34'); oval(-3, -46, 9, 8.6, '#a87054'); shape('#e8a23c', () => { g.moveTo(-10, -50); g.quadraticCurveTo(-21, -46, -16, -38); g.lineTo(-10, -43); }); oval(-6, -48, 1.6, 1.6, '#1f1424'); limb([[-10, -52], [-2, -50]], '#5a3a34', 2); }); });
    },
    /** 夜里的村子，一盏灯 */
    born({ now, p }) {
      const v = cam(p, now); S.wild(v, now, { time: 'night', sun: [96, 30, 14] });
      lens(v, 1, () => { for (const [x, y, k, l] of [[40, 236, 1.1, 0], [330, 234, 1.05, 0], [410, 240, 1.2, 0.1], [-60, 242, 1.2, 0]]) S.hut(x, y, k, l); S.hut(196, 244, 2, p.lit); const f = 0.7 + 0.3 * Math.sin(now * 3); glow(196, 216, 150, 0.5 * p.lit * f, '255,200,120'); person('woman2', 254, 252, { face: -1, k: 0.96, step: null, h1: [16, -50], nod: 0.1 }); S.oil(238, 206, 1, now); person('man', 120, 252, { k: 0.98, face: 1, nod: 0.25, h1: [20, -58], h2: [16, -56] }); });
    },
    /** 还没有出生的孩子 */
    womb({ now, p }) {
      const v = cam(p, now), b = 1 + 0.02 * Math.max(0, Math.sin(now * 5)) ; wash(['#14060f', '#2a0d19', '#3b141f'], -120, 260);
      lens(v, 1, () => { for (let n = 0; n < 9; n++) curve(`rgba(110,42,50,${0.35})`, 5, () => { const y = -20 + n * 40; g.moveTo(-300, y); g.bezierCurveTo(40, y + 30 + Math.sin(now * 0.6 + n) * 8, 340, y - 40, 720, y + 14); }); put(200, 150, b, () => { shape('#571f2a', () => { g.moveTo(-10, -118); g.bezierCurveTo(96, -122, 130, -20, 96, 56); g.bezierCurveTo(60, 116, -70, 118, -104, 48); g.bezierCurveTo(-138, -30, -90, -112, -10, -118); }); shape('#74303a', () => { g.moveTo(-8, -100); g.bezierCurveTo(78, -104, 108, -16, 80, 46); g.bezierCurveTo(48, 96, -58, 98, -86, 40); g.bezierCurveTo(-116, -24, -76, -94, -8, -100); }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.1 + n / 5); oval(-50 + n * 26, 60 - u * 110, 2.4, 2.4, `rgba(255,200,190,${0.4 * Math.sin(Math.PI * u)})`); }
        // 只是一个蜷着的暗影：头低着，背弯着，看不清手脚
        const s = '#54202c', r = Math.sin(now * 1.3) * 1.4; put(2, 2 + r, 1.1, () => { shape(s, () => { g.moveTo(-4, -44); g.bezierCurveTo(-52, -34, -64, 18, -34, 44); g.bezierCurveTo(-10, 62, 30, 52, 32, 40); g.bezierCurveTo(33, 33, 22, 32, 14, 33); g.bezierCurveTo(26, 26, 44, 10, 36, 3); g.bezierCurveTo(28, -2, 12, 8, 6, 12); g.bezierCurveTo(8, 2, 14, -6, 20, -12); }); oval(14, -30, 24, 22, s, 0.3); }); }); });
      dusky(0.8, '16,4,12');
    },
    /** 很多年前，城外见过的那三样 */
    road({ now, p }) {
      const v = cam(p, now); S.city(v, now, { time: 'day', gateOpen: 1 }); g.fillStyle = 'rgba(242,222,186,.34)'; g.fillRect(-1600, -900, 3600, 2200);
      lens(v, 1, () => { person('oldman', 118, 254, { lean: 0.34, nod: 0.2, h1: [26, -48] }); limb([[144, 256], [144, 192]], '#8a5a34', 3.4); person('sickman', 40, 262, { sit: 1, seat: 12, lean: 0.24, nod: 0.4 }); const x = 318, w = now * 2.4; for (const [d, i] of [[-70, 0], [78, 2]]) person('mourner', x + d, 252, { face: -1, step: w + i, h1: [3, -66], h2: [-3, -66], nod: 0.2 }); S.bier(x, 258, 0.86, 74); for (const [d, i] of [[106, 3]]) person('mourner2', x + d, 262, { face: -1, step: w + i, h1: [3, -66], nod: 0.2 }); siddhartha(204, 208, now, { r: 12, bright: 1.1, a: 0.95 }); });
    },
    /** 贝叶抄本，到这里断了 */
    leaf({ now, p }) {
      const v = cam(p, now); wash(['#2a1c22', '#4a3230', '#6d4a3c'], -100, 260);
      lens(v, 1, () => { box(-1600, 176, 3600, 900, '#5a3a2e'); for (let n = 0; n < 9; n++) limb([[-300, 190 + n * 16], [900, 188 + n * 16]], '#4d3026', 2); glow(330, 60, 240, 0.8, '255,206,130'); S.oil(338, 118, 2, now); limb([[338, 176], [338, 118]], '#a8693c', 5);
        const leaf = (x, y, w, r, c, cut) => put(x, y, 1, () => { const R = w / 2, pts = [[-R, -17], [cut ? R - 40 : R, -17]]; if (cut) pts.push([R - 52, -9], [R - 36, -4], [R - 56, 3], [R - 44, 9], [R - 58, 17]); else pts.push([R + 5, 0], [R, 17]); pts.push([-R, 17], [-R - 5, 0]); poly(pts.map(([a, b]) => [a + 3, b + 5]), 'rgba(30,16,16,.4)'); poly(pts, c); const e = cut ? R - 62 : R - 14; for (let q = 0; q < 4; q++) { const Y = -10 + q * 6.6; limb([[-R + 12, Y], [-R * 0.36 - 9, Y]], '#8a6238', 1.5); limb([[-R * 0.36 + 9, Y], [e - (cut ? (q % 2) * 6 : 0), Y]], '#8a6238', 1.5); } oval(-R * 0.36, 0, 4, 4, '#4a2f26'); limb([[-R + 5, -14], [-R + 5, 14]], '#c9a05c', 1.4); }, r);
        leaf(176, 240, 300, -0.03, '#d3b274', 0); leaf(170, 216, 300, 0.025, '#dfc186', 0); leaf(176, 186, 310, -0.02, '#ecd29c', 1); curve('#a8404a', 2.4, () => { g.moveTo(74, 188); g.bezierCurveTo(60, 216, 82, 240, 58, 268); }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.07 + n / 5); put(300 + n * 12 + u * 22, 176 + u * 60, 1, () => poly([[-4, -2], [3, -3], [5, 2], [-2, 3]], '#dfc186'), now * 0.5 + n); } });
    },
  };
};
const twin = (K) => { const a = sets(K); return { ...a, treeLate: a.tree }; }; // 同一棵树，再回来时从自己的样子开始

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: twin }, opt);
