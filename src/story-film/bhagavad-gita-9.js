// 《薄伽梵歌》第 9 章，「讲成故事」的写法：黑天压低声音讲一个秘密；阿周那一直在想要拿什么去换，最后他不想换了，只想给他一点什么，可是手里是空的。
// 人是平涂的（people.js），镜头连着走：p 里的 cx、cy、z 是镜头对准哪里、放多大，同一个布景里前后两刻会自己推过去。规矩在 docs/told-story.md。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { FIELD, gitaStage } from './gita-stage.js';
import { RN, chain } from './people.js';

const START = {
  field: FIELD,
  valley: { cx: 200, cy: 160, z: 1.2, fill: 0, gone: 0, wind: 0.15 },
  world: { cx: 200, cy: 150, z: 0.8, gather: 0, turn: 0 },
  camp: { cx: 330, cy: 158, z: 1.3, walk: 0 },
  rite: { cx: -170, cy: 160, z: 1.5, lit: 0 },
  home: { cx: 150, cy: 160, z: 1.15, heat: 0, rain: 0 },
  heaven: { cx: 200, cy: 160, z: 1.3, up: 0, merit: 1, many: 0 },
  shrines: { cx: 60, cy: 160, z: 1.35 },
  stone: { cx: 190, cy: 160, z: 1.05, four: 0, walk: 0, laid: 0, take: 0, guest: 0 },
  door: { cx: 130, cy: 162, z: 1.2, four: 0, walk: 0, laid: 0, take: 0, guest: 1 },
  daily: { cx: 40, cy: 160, z: 1.5 },
  road: { cx: 120, cy: 160, z: 1.2, x: 40, drop: 0, day: 0, home: 0 },
  fence: { cx: 150, cy: 165, z: 1.2, go: 0 },
};
export const BEATS = chain(START, [
  ['黑天忽然压低了声音', 'field', 5, { cx: 262, cy: 150, z: 2.1, dusk: 0.35 }],
  ['旗在头顶上响', 'field', 7, { cx: 200, cy: 142, z: 0.74, dusk: 0 }],
  ['讲出这最深的秘密', 'field', 6, { cx: 222, cy: 156, z: 1.85, tell: 1, aura: 0.4, lean: 0.4, nod: -0.1 }],
  ['那要怎样才到得了他那里', 'field', 7, { cx: 184, cy: 178, z: 3, tell: 0, aura: 0, palm: 1, nod: 0.45, lean: 0.18 }],
  ['黑天没有说要带什么', 'valley', 7, { cx: 200, cy: 150, z: 0.95, fill: 0.5 }],
  ['井边打水的人', 'valley', 8, { cx: 118, cy: 172, z: 1.75, fill: 1 }],
  ['阿周那还没想明白', 'valley', 7, { cx: 215, cy: 150, z: 1.1, gone: 1 }],
  ['黑天说起了风', 'valley', 8, { cx: 330, cy: 160, z: 1.35, fill: 0, gone: 0, wind: 1 }],
  ['就像流遍各处的大风', 'valley', 8, { cx: 220, cy: 38, z: 0.66 }],
  ['车上的旗，也正被一阵风吹着', 'field', 5, { cx: 172, cy: 104, z: 1.55, nod: -0.5, lean: -0.05 }],
  ['黑天说得更远了', 'world', 6, { cx: 200, cy: 150, z: 0.82 }],
  ['像天黑时赶回家的羊群', 'world', 8, { cx: 200, cy: 158, z: 1.05, gather: 1 }],
  ['劫初时，我再把它们放出来', 'world', 8, { cx: 200, cy: 142, z: 0.74, gather: 0 }],
  ['这些行动并不束缚我', 'world', 6, { cx: 200, cy: 166, z: 1.9 }],
  ['太阳升起又落下', 'world', 9, { cx: 200, cy: 128, z: 0.95, turn: 1 }],
  ['他坐得这么近', 'field', 6, { cx: 244, cy: 184, z: 3.1 }],
  ['对面有人朝这边指指点点', 'camp', 7, { cx: 205, cy: 156, z: 0.98 }],
  ['因为我取了人的身体', 'camp', 6, { cx: 104, cy: 184, z: 2.5 }],
  ['像提着一只漏了的罐子', 'camp', 8, { cx: 650, cy: 176, z: 1.6, walk: 1 }],
  ['也有人认得他', 'rite', 6, { cx: -262, cy: 162, z: 1.65 }],
  ['有人唱着歌称颂他', 'rite', 8, { cx: -150, cy: 156, z: 1.05 }],
  ['他自己算哪一种', 'field', 6, { cx: 180, cy: 156, z: 1.95, nod: 0.5, lean: 0.24 }],
  ['黑天数起自己的名字来', 'rite', 8, { cx: 268, cy: 172, z: 1.75, lit: 1 }],
  ['草，油，火，嘴里念的那一句', 'rite', 6, { cx: 292, cy: 178, z: 2.15, lit: 1 }],
  ['我是这世界的父亲', 'home', 6, { cx: 160, cy: 160, z: 1.15 }],
  ['一户人家门口', 'home', 6, { cx: 160, cy: 180, z: 1.75 }],
  ['归宿，主宰，见证者', 'field', 7, { cx: 258, cy: 146, z: 1.9, aura: 1, tell: 1 }],
  ['这一个，他认得', 'field', 5, { cx: 212, cy: 156, z: 1.7, aura: 0.2, tell: 0, nod: -0.05 }],
  ['太阳把地晒裂了', 'home', 9, { cx: 520, cy: 158, z: 1.15, heat: 1, rain: 1 }],
  ['死亡离这片空地很近', 'field', 6, { cx: 335, cy: 160, z: 1.15, dusk: 0.8, wind: 0.4, tell: 0, aura: 0 }],
  ['那些办过许多大祭的人呢', 'heaven', 6, { cx: 190, cy: 166, z: 1.35 }],
  ['祈求升入天界', 'heaven', 9, { cx: 230, cy: -330, z: 1, up: 1 }],
  ['用一点，少一点', 'heaven', 7, { cx: 200, cy: -324, z: 1.65, merit: 0.3 }],
  ['功德耗尽，又重新进入', 'heaven', 8, { cx: 200, cy: 150, z: 1.1, up: 0, merit: 0 }],
  ['上去，下来，再上去', 'heaven', 7, { cx: 200, cy: -100, z: 0.47, many: 1 }],
  ['但那些心无旁骛', 'field', 7, { cx: 222, cy: 158, z: 1.55, tell: 1, aura: 0.5 }],
  ['那么，拜别的神的人呢', 'shrines', 8, { cx: 126, cy: 88, z: 0.78 }],
  ['只是他们不认得他', 'shrines', 7, { cx: 455, cy: 164, z: 1.6 }],
  ['这一次，黑天回答了', 'stone', 8, { cx: 330, cy: 196, z: 2.7, four: 1 }],
  ['阿周那以为自己听错了', 'field', 5, { cx: 200, cy: 154, z: 1.85, nod: -0.12, lean: -0.1 }],
  ['河边住着一个女人', 'stone', 7, { cx: 66, cy: 166, z: 1.6 }],
  ['她在树下捡了一片叶子', 'stone', 8, { cx: 290, cy: 170, z: 1.45, walk: 1, laid: 1 }],
  ['那心地纯洁之人以虔爱献上的', 'stone', 7, { cx: 318, cy: 186, z: 2.4, take: 1 }],
  ['他说的是吃下', 'door', 7, { cx: 80, cy: 176, z: 1.75 }],
  ['也不用等到特别的日子', 'daily', 7, { cx: 62, cy: 164, z: 1.55 }],
  ['锄地的时候', 'daily', 8, { cx: 590, cy: 168, z: 1.5 }],
  ['可是，要是做过很坏的事呢', 'field', 6, { cx: 176, cy: 160, z: 2.2, nod: 0.5, lean: 0.3, tell: 0 }],
  ['我对一切众生都一样', 'field', 8, { cx: 200, cy: 146, z: 0.78, souls: 1, tell: 1, nod: 0, lean: 0.1 }],
  ['他拿着棍子，专在夜里', 'road', 7, { cx: 150, cy: 158, z: 1.3, x: 130 }],
  ['有一天夜里，他走到半路', 'road', 8, { cx: 310, cy: 172, z: 1.6, x: 300, drop: 1 }],
  ['即使是一个行为极恶的人', 'road', 7, { cx: 330, cy: 204, z: 2.15 }],
  ['他空着手往村里走', 'road', 8, { cx: 520, cy: 158, z: 1.2, day: 1, home: 1 }],
  ['黑天的声音高了起来', 'field', 6, { cx: 240, cy: 142, z: 1.6, kstand: 1, tell: 1, aura: 0.8 }],
  ['办祭祀的围栏外面', 'fence', 7, { cx: 140, cy: 164, z: 1.04 }],
  ['围栏外面的人，', 'fence', 8, { cx: 276, cy: 152, z: 0.84, go: 1 }],
  ['无常，就是什么都留不住', 'field', 7, { cx: 320, cy: 156, z: 1.1, tell: 0, dusk: 0.35 }],
  ['黑天的声音又轻了下来', 'field', 7, { cx: 224, cy: 156, z: 1.7, dusk: 0.15, tell: 0.6, aura: 0.6 }],
  ['这时候他不想换了', 'field', 6, { cx: 172, cy: 150, z: 2.4, tell: 0, aura: 0.2, nod: -0.08 }],
  ['他四下看了看', 'field', 6, { cx: 214, cy: 200, z: 2.9, nod: 0.5, lean: 0.25, dusk: 0 }],
  ['他把两只空手合在一起', 'field', 6, { cx: 184, cy: 164, z: 2.6, join: 1, nod: 0.25, lean: 0.12 }],
  ['可是，要往哪里献呢', 'field', 8, { cx: 208, cy: 142, z: 1.05, join: 0, palm: 1, nod: -0.2 }],
]);

const BLUE = '130,185,255';
const sets = (K) => {
  const S = gitaStage(K, {
    guard: { skin: '#9a623f', hair: '#1a151c', top: '#7d3340', edge: '#e0a25a', cloth: '#9a4a44', shade: '#743533', sash: '#2a2030', turban: '#b8433a' },
    deva: { skin: '#e8b978', hair: '#6a4a2a', top: '#e8a23c', edge: '#fff1c0', cloth: '#d9785a', shade: '#b85f48', sash: '#fff1c0', crown: 1 },
    poor: { skin: '#94603d', hair: '#1f1820', top: '#8a7a5c', edge: '#b9a77e', cloth: '#a8936a', shade: '#8a7752', sash: '#6f5f45', veil: '#c2ad82', bun: 1 },
  });
  const { g } = K, { poly, limb, box, oval, glow, fade, put, wash, lens, person, blaze, oil, tree, hut, soldier, banner, cam, stars, ridge, flat } = S;
  const mod = (x) => ((x % 1) + 1) % 1;
  const cow = (x, y, k, f = 1) => put(x, y, k, () => { for (const u of [-18, -11, 13, 20]) limb([[u, -20], [u, -2]], '#cdbba3', 6); limb([[-27, -36], [-34, -18]], '#cdbba3', 2.6); oval(0, -31, 28, 14, '#efe3cf'); oval(31, -40, 9, 8, '#efe3cf'); oval(37, -37, 5, 4.4, '#d9b9a0'); limb([[27, -47], [23, -58]], '#8a6a4a', 2.6); limb([[33, -47], [37, -58]], '#8a6a4a', 2.6); }, 0, f);
  const ele = (x, y, k, f = 1) => put(x, y, k, () => { for (const u of [-18, -7, 10, 19]) limb([[u, -20], [u, -3]], '#67708c', 9); oval(0, -32, 28, 18, '#7a84a2'); oval(27, -38, 13, 13, '#7a84a2'); limb([[36, -36], [42, -20], [39, -8]], '#7a84a2', 6); oval(20, -38, 8, 11, '#67708c'); limb([[36, -28], [46, -25]], '#f6eeda', 2.6); }, 0, f);
  const goat = (x, y, k, f = 1) => put(x, y, k, () => { for (const u of [-10, -6, 7, 11]) limb([[u, -11], [u, -1]], '#c9bca6', 3); oval(0, -16, 15, 8, '#f4ecdc'); oval(16, -21, 5.6, 5, '#d8c6ab'); limb([[14, -25], [11, -31]], '#8a6a4a', 1.8); }, 0, f);
  const bird = (x, y, k, now) => { const w = Math.sin(now * 5 + x) * 4; limb([[x - 8 * k, y - w * k], [x, y], [x + 8 * k, y - w * k]], '#fbf5ea', 2.2 * k); };
  const leaf = (x, y, k, rot = 0, c = '#5fae5a') => put(x, y, k, () => { g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(-3, -10, 13, 0); g.quadraticCurveTo(-3, 10, -12, 0); g.fillStyle = c; g.fill(); limb([[-16, 0], [10, 0]], '#3c7a42', 1.4); for (const u of [-5, 0, 5]) { limb([[u, 0], [u + 3, -4]], '#3c7a42', 0.8); limb([[u, 0], [u + 3, 4]], '#3c7a42', 0.8); } }, rot);
  const bloom = (x, y, k) => put(x, y, k, () => { for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; oval(Math.cos(t) * 6, Math.sin(t) * 5, 5, 4, n % 2 ? '#f08aa0' : '#f7a9b8'); } oval(0, 0, 3.2, 3, '#ffd36a'); });
  const fruit = (x, y, k) => put(x, y, k, () => { oval(0, 0, 8, 9, '#f0983a'); oval(-2.4, -2.6, 3, 3.6, '#f9bd66'); leaf(4, -11, 0.5, -0.4); });
  const altar = (x, y, k, h, now) => { for (let n = 0; n < 3; n++) box(x - (22 + n * 6) * k, y - (26 - n * 9) * k, (44 + n * 12) * k, 9 * k, ['#a55a42', '#8a4838', '#6f3a30'][n]); blaze(x, y - 26 * k, 34 * k, h, now); };
  /** 装水的罐子，罐口在 (x, y) */
  const pot = (x, y, k, rot = 0, c = '#b8683c') => put(x, y, k, () => { oval(0, 14, 13, 12, c); box(-6, -1, 12, 6, c); oval(0, -1, 8.4, 2.6, '#7a4128'); limb([[-10, 10], [10, 10]], '#e0a45e', 1.6); }, rot);
  const clouds = (now, y, c, list) => { for (const [x, d, w] of list) { const u = x + Math.sin(now * 0.06 + x) * 14; oval(u, y + d, w, w * 0.2, c); oval(u + w * 0.3, y + d - w * 0.11, w * 0.5, w * 0.2, c); oval(u - w * 0.28, y + d - w * 0.07, w * 0.4, w * 0.15, c); } };
  const puffs = (x, y, k, c) => { for (const [u, v, r] of [[-70, 4, 34], [-32, -6, 36], [14, -8, 40], [58, 0, 34], [92, 8, 24], [-100, 10, 22]]) oval(x + u * k, y + v * k, r * k, r * k * 0.62, c); };

  const all = {
    field: (o) => S.field(o),
    /** 一个村子：看不见的那一位遍布一切（浅蓝的光），然后是风 */
    valley({ now, p }) {
      const v = cam(p, now), W = p.wind, a = 1 - 0.8 * p.gone, night = Math.max(p.fill, p.gone) * 0.5;
      wash(['#3f77b4', '#86b8d6', '#f1dfb4']); if (night > 0.01) fade(night, () => wash(['#1c2f66', '#3f62a6', '#9db8dc']));
      lens(v, 0.2, () => { clouds(now * (1 + W * 2), 20, 'rgba(255,255,255,.75)', [[-160, 20, 70], [60, -60, 60], [250, 10, 84], [470, -40, 70], [720, 30, 90], [-420, -20, 90]]); });
      lens(v, 0.4, () => { ridge(196, 44, '#7aa3b8', 0.01, 1); ridge(204, 26, '#5f9088', 0.015, 3); });
      lens(v, 1, () => {
        flat(218, '#6da063'); box(-1600, 226, 3600, 9, '#5fa4c4'); flat(235, '#5b8e55');
        if (p.fill > 0.01) { for (const [x, y, r] of [[-20, 190, 130], [110, 200, 120], [235, 180, 140], [370, 200, 130]]) glow(x, y, r, 0.55 * p.fill, BLUE); }
        fade(a, () => {
          hut(-8, 226, 1.3); tree(262, 234, 1.5, '#3f8a5c', '#317049'); cow(228, 244, 0.95);
          // 井和打水的人
          box(108, 222, 42, 24, '#a08a78', 4); oval(129, 222, 21, 6, '#4a5a6a'); limb([[112, 222], [112, 176]], '#7a5238', 3.4); limb([[146, 222], [146, 176]], '#7a5238', 3.4); limb([[108, 176], [150, 176]], '#7a5238', 4); const d = 9 + Math.sin(now * 1.2) * 6; limb([[129, 176], [129, 196 + d]], '#e8d3a0', 1.6); pot(129, 197 + d, 0.6);
          person('woman', 88, 246, { k: 0.92, h1: [40, -56 + Math.sin(now * 1.2) * 5], h2: [38, -46 + Math.sin(now * 1.2) * 5], lean: 0.12 });
          // 晾着的布
          limb([[330, 240], [330, 168]], '#7a5238', 4); limb([[462, 240], [462, 168]], '#7a5238', 4); limb([[330, 170], [396, 175], [462, 170]], '#e8d3a0', 1.4);
          [['#d9583b', 344], ['#f0b451', 382], ['#3a979c', 420]].forEach(([c, x], i) => { const q = (n) => Math.sin(now * 4 + i + n) * 6 * W, sw = 22 * W; g.beginPath(); g.moveTo(x, 172); g.lineTo(x + 30, 172); g.quadraticCurveTo(x + 32 + sw * 0.5, 194 + q(0), x + 30 + sw, 214 - sw * 0.5 + q(1)); g.lineTo(x + sw, 216 - sw * 0.5 + q(2)); g.quadraticCurveTo(x + sw * 0.4, 196 + q(0), x, 172); g.fillStyle = c; g.fill(); });
          person('child', 300, 248, { k: 0.62, h1: [18, -72], lean: -0.05 });
        });
        for (let n = 0; n < 70; n++) { const x = -420 + n * 18 + RN[n] * 9, h = 9 + RN[n + 60] * 9, q = (Math.sin(now * 3 + x * 0.03) * 0.3 + 0.7) * W * 11; limb([[x, 262 + RN[n + 20] * 22], [x + q, 262 + RN[n + 20] * 22 - h]], n % 2 ? '#86bd68' : '#4a7c48', 2.2); }
        if (p.fill > 0.01) for (let n = 0; n < 34; n++) { const u = mod(RN[n] + now * 0.05); oval(-60 + RN[n + 40] * 540, 250 - u * 150, 1.8, 1.8, `rgba(226,240,255,${0.85 * p.fill * Math.sin(Math.PI * u)})`); }
        if (W > 0.4) {
          for (let n = 0; n < 9; n++) { const u = mod(now * 0.16 + n / 9), x0 = -260 + u * 900, y0 = 60 + ((n * 53) % 170); fade(Math.sin(Math.PI * u) * (W - 0.4) * 1.5, () => { g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0 + 34, y0 - 12, x0 + 62, y0 + 12, x0 + 104, y0 - 2); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.lineCap = 'round'; g.stroke(); }); }
          for (let n = 0; n < 16; n++) { const u = mod(now * 0.14 + RN[n]); leaf(-200 + u * 820, 70 + RN[n + 30] * 140 + Math.sin(now * 2 + n) * 14 - u * 26, 0.42, now * 2 + n, n % 3 ? '#9cc65e' : '#e8b04c'); }
        }
        for (let n = 0; n < 5; n++) bird(120 + n * 26 + Math.sin(now * 0.3) * 40, -30 + (n % 3) * 14 + Math.sin(now + n) * 3, 1, now + n);
      });
    },
    /** 世界收回去、再放出来，他坐在中间不动 */
    world({ s, now, p }) {
      const v = cam(p, now), G = p.gather, D = ramp(G, 0.2, 0.9), T = p.turn, th = now * 0.9, day = T > 0.01 ? lerp(0.6, cl(0.55 + 0.6 * Math.sin(th)), T) : 0.6, yel = T * ramp(s, 2, 6.5);
      wash(['#3a3576', '#c0748a', '#f6c98c']); fade(cl(1 - day) * 0.9, () => wash(['#0d1030', '#232a5c', '#4a4a80'])); fade(D, () => wash(['#05050f', '#0a0a1e', '#10102a']));
      lens(v, 0.2, () => { fade(1 - D, () => { stars(cl(0.8 - day), now); if (T > 0.01) fade(T, () => { for (const [q, c] of [[0, '#ffe3a0'], [Math.PI, '#dfe6f6']]) { const x = 200 - Math.cos(th + q) * 210, y = 190 - Math.sin(th + q) * 170; glow(x, y, 90, 0.7); oval(x, y, 17, 17, c); } }); fade(1 - T, () => { glow(310, 96, 110, 0.6); oval(310, 96, 19, 19, '#ffe3a0'); }); }); });
      const mix = (a, b, k) => `rgb(${a.map((q, i) => Math.round(lerp(q, b[i], k))).join(',')})`;
      fade(1 - ramp(G, 0.35, 0.95), () => { lens(v, 0.45, () => { ridge(196, 46, mix([106, 88, 134], [130, 92, 120], yel), 0.011, 2); ridge(206, 24, mix([72, 104, 112], [128, 104, 90], yel), 0.017, 5); }); lens(v, 1, () => { poly([[-1500, 900], [-1500, 232], [40, 230], [120, 214], [280, 214], [360, 230], [1900, 232], [1900, 900]], mix([88, 138, 82], [196, 154, 74], yel)); }); });
      lens(v, 1, () => {
        const things = [
          [-150, 246, () => tree(0, 0, 1.3, mix([63, 138, 92], [214, 142, 58], yel), mix([49, 112, 73], [176, 106, 44], yel))], [-62, 256, () => ele(0, 0, 1)], [12, 250, () => person('farmer', 0, 0, { k: 0.78, step: T > 0.01 ? now * 3 : null })],
          [52, 262, () => goat(0, 0, 0.95)], [92, 256, () => goat(0, 0, 0.9)], [334, 252, () => person('woman2', 0, 0, { k: 0.8, face: -1, h1: [18, -34], step: now * 3 })], [306, 252, () => person('child', 0, 0, { k: 0.56, face: -1, h2: [-14, -58], step: now * 4 })],
          [430, 250, () => tree(0, 0, 1.4, mix([63, 138, 92], [214, 142, 58], yel), mix([49, 112, 73], [176, 106, 44], yel))], [488, 258, () => cow(0, 0, 0.9, -1)], [92, 74, () => bird(0, 0, 1.2, now)], [130, 54, () => bird(0, 0, 1, now + 1)], [274, 60, () => bird(0, 0, 1.1, now + 2)], [560, 250, () => hut(0, 0, 1.1)], [-232, 250, () => hut(0, 0, 1.1)],
        ];
        things.forEach(([x, y, f], i) => { const t = cl(G * 1.7 - ((i * 5) % 14) / 14 * 0.7), gone = ramp(t, 0, 0.35), fly = ramp(t, 0.2, 1), hx = 200, hy = 172; fade(1 - gone, () => put(x, y, 1, f)); if (gone > 0.02 && fly < 0.99) { const px = lerp(x, hx, fly), py = lerp(y - 34, hy, fly) - Math.sin(Math.PI * fly) * 46, a = gone * (1 - ramp(fly, 0.85, 1)); glow(px, py, 26, 0.9 * a, '255,220,150'); oval(px, py, 3.6, 3.6, `rgba(255,244,214,${a})`); } });
        if (D > 0.02) glow(200, 176, 150, 0.65 * D, BLUE);
        poly([[150, 220], [160, 210], [240, 210], [250, 220]], D > 0.5 ? '#2a2a52' : '#8a7a6a'); person('krishna', 200, 211, { sit: 1, seat: 11, legs: 'cross', k: 1.12, h1: [20, -18], h2: [-12, -18], breath: Math.sin(now * 0.9) * 0.6, rim: 0.4 + 0.6 * D });
      });
    },
    /** 对面的军营：他们只看见一个赶车的；一个提着漏罐子的人 */
    camp({ now, p }) {
      const v = cam(p, now); wash(['#5a3350', '#b8604e', '#f0b070']); lens(v, 0.35, () => { ridge(190, 26, '#7a4558', 0.012, 3); });
      lens(v, 0.8, () => { flat(206, '#a4664c'); for (let n = 0; n < 16; n++) banner(300 + n * 58, 210, 60 + RN[n] * 22, '#c9483c', now); for (const [x, k] of [[470, 1], [640, 1.2], [860, 1]]) { poly([[x - 60 * k, 212], [x, 212 - 78 * k], [x + 60 * k, 212]], '#d8b890'); poly([[x - 60 * k, 212], [x, 212 - 78 * k], [x - 22 * k, 212]], '#b8936c'); poly([[x - 11 * k, 212], [x, 212 - 40 * k], [x + 11 * k, 212]], '#5a3438'); } });
      lens(v, 1, () => {
        flat(228, '#8a5444'); for (let n = 0; n < 40; n++) limb([[-300 + n * 32, 238 + RN[n] * 70], [-288 + n * 32, 238 + RN[n] * 70]], '#74433c', 2);
        // 远处空地上那辆车
        put(8, 152, 0.36, () => S.chariot(now, 1, () => { person('krishna', 256, 214, { k: 0.95, sit: 1, seat: 21, h1: [24, -36] }); limb([[280, 178], [345, 172]], '#c2413c', 2); person('arjuna', 178, 214, { k: 0.95, sit: 1, seat: 13, lean: 0.25, nod: 0.3 }); }));
        const j = Math.sin(now * 3) * 1.6; person('duryodhana', 300, 246, { k: 1.12, face: -1, h1: [40, -66 + j], lean: -0.04, nod: -0.06 }); person('guard', 352, 248, { k: 1.05, face: -1, h1: [12, -52], h2: [8, -48], lean: -0.14 + Math.sin(now * 6) * 0.03, nod: -0.1 }); person('guard', 402, 246, { k: 1.02, face: -1, h1: [34, -58 - j], lean: 0.05 }); limb([[424, 246], [424, 136]], '#d8b777', 2.4);
        // 漏了的罐子：走一路，漏一路
        const w = ramp(p.walk, 0, 0.8), x = lerp(500, 650, w), tip = ramp(p.walk, 0.82, 1), hx = lerp(22, 32, tip), hy = lerp(-36, -52, tip); for (let n = 0; n < 11; n++) { const u = 514 + n * 15; if (u < x + 14) oval(u, 253 + (n % 2) * 2, 6, 2.2, '#5a3a40'); }
        person('guard', x, 248, { k: 1.02, step: w > 0.02 && w < 0.98 ? now * 6 : null, h1: [hx, hy], h2: [hx - 6, hy + 2], nod: 0.35 * tip }); pot(x + (hx + lerp(0, 8, tip)) * 1.02, 248 + hy * 1.02, 0.95, tip * 1.9);
        if (tip < 0.1) for (let n = 0; n < 5; n++) { const u = mod(now * 1.6 + n / 5); oval(x + 26, 236 - 2 + u * 14, 1.7, 3, `rgba(196,230,245,${1 - w * 0.75})`); }
        box(690, 226, 60, 24, '#6f4a3c', 3); oval(720, 226, 30, 7, '#3f2a2a');
      });
    },
    /** 认得他的人：唱的、拜的、坐着想的；右边是祭坛，每一样东西轮流亮起来 */
    rite({ now, p, s }) {
      const v = cam(p, now); wash(['#1c2a4a', '#4a5a7c', '#d9a27a']); lens(v, 0.2, () => stars(0.4, now)); lens(v, 0.4, () => { ridge(200, 30, '#3c4a6a', 0.012, 2); });
      lens(v, 1, () => {
        flat(228, '#4f5a58'); tree(-330, 232, 1.5, '#35665a', '#2a5248'); tree(20, 230, 1.35, '#35665a', '#2a5248');
        // 唱
        const c = Math.abs(Math.sin(now * 3)) * 7; oil(-196, 240, 1, now); person('woman', -300, 236, { k: 0.95, h1: [19, -104 - c], h2: [6 + c, -108 - c], nod: -0.2, lean: Math.sin(now * 1.5) * 0.06 });
        person('monk', -246, 238, { h1: [35, -50 - c], h2: [6, -47 - (7 - c)], nod: -0.12, lean: Math.sin(now * 1.5 + 0.4) * 0.05 }); put(-226, 194, 1, () => { box(-15, -10, 32, 20, '#b8533a', 8); oval(17, 0, 4, 10.4, '#f3e2c0'); oval(-15, 0, 4, 10.4, '#d8bf94'); for (const u of [-7, 0, 7]) limb([[u, -9], [u + 4, 9]], '#f0c878', 1.4); }, 0.08); limb([[-240, 188], [-250, 168]], '#f0c878', 2);
        // 拜
        oil(-92, 238, 1.1, now); person('king2', -148, 238, { sit: 1, seat: 15, lean: 1.0, nod: 0.35, h1: [42, -14], h2: [38, -12] });
        // 坐着想：一点光，变成许多点
        person('elder', -30, 238, { face: -1, sit: 1, seat: 11, legs: 'cross', h1: [15, -20], h2: [-10, -20] }); { const m = 0.5 + 0.5 * Math.sin(now * 0.9); glow(-32, 128, 40, 0.8, BLUE); oval(-32, 128, 6 - 3 * m, 6 - 3 * m, '#eef6ff'); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + now * 0.2; oval(-32 + Math.cos(t) * 34 * m, 128 + Math.sin(t) * 20 * m, 2.6, 2.6, `rgba(226,240,255,${m})`); } }
        // 祭坛
        const L4 = (n) => { const u = now * 0.55 - n; return p.lit * Math.max(0.25, cl(1.4 - Math.abs(mod(u / 4) * 4 - 0.7) * 1.6)); };
        glow(262, 212, 44, L4(0), BLUE); glow(300, 176, 44, L4(1), BLUE); glow(360, 190, 60, L4(2), BLUE); glow(226, 156, 44, L4(3), BLUE);
        altar(360, 236, 1.05, 48 + Math.sin(now * 1.8) * 8, now);
        person('priest', 214, 238, { sit: 1, seat: 12, k: 1.08, lean: 0.12, h1: [40, -44], h2: [30, -36] }); limb([[248, 190], [334, 178]], '#c9975a', 4); oval(337, 179, 8, 4.4, '#e0b060'); limb([[340, 182], [348, 200]], '#ffe08a', 2.6);
        box(246, 226, 60, 12, '#7a4f3a', 3); for (let n = 0; n < 6; n++) { limb([[254 + n * 3.4, 226], [250 + n * 4.8, 206 + (n % 2) * 3]], '#5fae5a', 2.4); oval(250 + n * 4.8, 206 + (n % 2) * 3, 3, 4, '#86c46a'); } pot(292, 210, 0.62, 0, '#c9843f');
        for (let n = 0; n < 4; n++) { const u = mod(now * 0.25 + n / 4); oval(236 + u * 70, 158 - u * 26 + Math.sin(now * 2 + n) * 3, 2.2, 2.2, `rgba(226,240,255,${Math.sin(Math.PI * u) * p.lit})`); }
      });
    },
    /** 一户人家；旁边裂开的地，云来了，雨下来了 */
    home({ s, now, p }) {
      const v = cam(p, now), h = p.heat, wet = h > 0.01 ? ramp(s, 3.6, 5.6) * p.rain : 0;
      wash(['#33406e', '#a8688a', '#f5bf8a']); fade(h, () => wash(['#e0a24a', '#f2c574', '#fbe6ac'])); fade(wet, () => wash(['#2f3c56', '#566a84', '#8a9cab']));
      lens(v, 0.2, () => { fade(h * (1 - wet), () => { glow(260, 60, 170, 0.95, '255,248,214'); oval(260, 60, 27, 27, '#fffbe6'); }); });
      lens(v, 0.4, () => ridge(200, 28, wet > 0.5 ? '#4a6070' : '#8a5f78', 0.012, 4));
      lens(v, 1, () => {
        flat(228, '#7a6a58');
        // 门口
        box(60, 116, 150, 114, '#a8704c'); poly([[40, 122], [135, 66], [230, 122]], '#6a4038'); box(112, 156, 40, 74, '#ffd58c'); glow(132, 196, 74, 0.6); box(76, 146, 22, 22, '#ffd58c', 2); box(26, 216, 62, 6, '#6f4a35', 2); limb([[32, 222], [32, 236]], '#6f4a35', 4); limb([[82, 222], [82, 236]], '#6f4a35', 4);
        person('elder', 50, 236, { sit: 1, seat: 20, h1: [30, -44], h2: [26, -32], breath: Math.sin(now) * 0.6 }); limb([[80, 236], [81, 186]], '#8a5a34', 3);
        const b = Math.sin(now * 2) * 2; person('man', 186, 240, { sit: 0.35, seat: 30, lean: 0.35, h1: [36, -42 + b], h2: [32, -38 + b] }); person('child', 244, 240, { k: 0.62, face: -1, step: now * 3, h1: [24, -66], h2: [20, -70] }); person('woman', 126, 236, { k: 0.98, h1: [15, -34], h2: [11, -34], nod: 0.1 });
        // 裂开的地
        const mix = (a, b2, k) => `rgb(${a.map((q, i) => Math.round(lerp(q, b2[i], k))).join(',')})`;
        fade(h, () => { const c = mix([190, 142, 84], [104, 78, 58], wet), q = g.createLinearGradient(290, 0, 400, 0); q.addColorStop(0, c.replace(')', ',0)').replace('rgb(', 'rgba(')); q.addColorStop(1, c); g.fillStyle = q; g.fillRect(290, 228, 1610, 700); for (let r = 0; r < 4; r++) for (let n = 0; n < 16; n++) { const x = 380 + n * 34 + r * 13, y = 240 + r * 18; limb([[x, y], [x + 14, y + 6 - RN[n + r * 9] * 9], [x + 30, y + 2], [x + 24, y + 17]], mix([122, 80, 50], [80, 58, 46], wet), 2.4); } });
        if (h > 0.01) for (let n = 0; n < 11; n++) { const x = 380 + n * 28, q = ramp(wet, 0.3, 1) * 16 + 3; limb([[x, 246], [x + (1 - wet) * 6, 246 - q]], mix([150, 120, 60], [96, 176, 86], wet), 2.8); if (wet > 0.4) { limb([[x, 246 - q * 0.6], [x + 6, 246 - q]], '#7cc46a', 2.6); limb([[x, 246 - q * 0.5], [x - 6, 246 - q * 0.9]], '#7cc46a', 2.6); } }
        person('farmer', 520, 244, { k: 1.04, h1: [lerp(8, 30, wet), lerp(-40, -84, wet)], h2: [lerp(-5, -22, wet), lerp(-40, -84, wet)], nod: lerp(0.3, -0.4, wet) });
        if (h > 0.3) { const o = ramp(s, 1.8, 4.6) * h; fade(o, () => { puffs(lerp(260, 420, o), 46, 1.5, '#5f6f86'); puffs(lerp(780, 610, o), 40, 1.6, '#54647c'); puffs(520, lerp(-60, 28, o), 1.4, '#6d7e94'); }); }
        if (wet > 0.02) for (let n = 0; n < 60; n++) { const y = mod(RN[n] + now * 0.95) * 200 + 60; limb([[330 + RN[n + 60] * 400, y], [327 + RN[n + 60] * 400, y + 13]], `rgba(214,234,246,${0.6 * wet})`, 1.7); }
      });
    },
    /** 办祭祀的人升到天上，灯一盏盏灭了，又回到地上 */
    heaven({ now, p }) {
      const v = cam(p, now), hi = cl((180 - p.cy) / 420), U = p.up, y = lerp(238, -274, U), x = 200;
      wash(['#2a2458', '#5a4a8c', '#d9907c']); fade(hi, () => wash(['#5a86c8', '#a8c6e6', '#fbe9c4']));
      lens(v, 0.12, () => stars(0.7 * (1 - hi), now)); lens(v, 0.4, () => ridge(204, 30, '#4a3c6c', 0.012, 2));
      lens(v, 1, () => {
        flat(230, '#5a4a52'); altar(96, 240, 1.2, 46, now); altar(306, 240, 1.2, 44, now + 2);
        for (let n = 0; n < 6; n++) { const u = mod(now * 0.1 + n / 6); for (const q of [96, 306]) oval(q + Math.sin(u * 6 + n) * 9, 180 - u * 190, 5 + u * 13, 5 + u * 13, `rgba(226,214,236,${0.24 * (1 - u)})`); }
        // 天上的亭子
        glow(200, -330, 300, 0.7, '255,240,196'); for (const u of [56, 344]) { box(u - 7, -410, 14, 130, '#f0cf8a'); box(u - 11, -414, 22, 8, '#fff0c4'); } poly([[28, -412], [372, -412], [318, -446], [82, -446]], '#e8a25a'); poly([[136, -446], [264, -446], [200, -496]], '#f0b86a'); limb([[28, -412], [372, -412]], '#fff0c4', 4); oval(200, -500, 5, 7, '#fff0c4');
        puffs(200, -262, 1.9, '#fdf4e2'); puffs(20, -244, 1.3, '#efe4e0'); puffs(384, -246, 1.3, '#efe4e0'); person('deva', 86, -276, { k: 1, h1: [28, -56], h2: [24, -46] }); person('deva', 316, -276, { k: 1, face: -1, h1: [28, -56], h2: [24, -46] }); person('deva', 376, -270, { k: 0.95, face: -1, h1: [20, -66], h2: [14, -60] });
        for (let n = 0; n < 12; n++) { const u = mod(now * 0.1 + RN[n]); bloom(70 + RN[n + 20] * 270, -430 + u * 150, 0.4); }
        // 上上下下的人
        fade(p.many, () => { for (let n = 0; n < 6; n++) { const t = mod(now * 0.07 + n / 6), up = n % 2 === 0, yy = up ? lerp(200, -230, t) : lerp(-230, 200, t), xx = [-90, 20, 480, 370, 90, 300][n]; fade(Math.sin(Math.PI * t) * 1.6, () => { if (up) glow(xx, yy, 60, 0.9, '255,220,140'); limb([[xx, yy + (up ? 14 : -110)], [xx, yy + (up ? 84 : -170)]], up ? 'rgba(255,230,170,.5)' : 'rgba(190,190,220,.4)', 6); person(['king', 'priest', 'man', 'king2', 'elder', 'priest'][n], xx, yy, { k: 1.25, face: xx < 200 ? 1 : -1, nod: up ? -0.2 : 0.4 }); }); } });
        // 他，和他攒下来的那几盏灯
        const land = U < 0.05, m = p.merit; if (!land || m > 0.5) glow(x, y - 10, 90, 0.8 * m, '255,222,140'); if (U > 0.03 && U < 0.97 && m > 0.3) limb([[x, y + 8], [x, y + 130]], 'rgba(255,230,170,.5)', 14);
        person('king', x, y, { k: 1.08, h1: land && m > 0.5 ? [18, -58] : [22, -46], h2: land && m > 0.5 ? [16, -56] : null, nod: lerp(0.5, m > 0.5 ? -0.1 : 0.12, m) });
        for (let n = 0; n < 7; n++) { const on = cl(m * 7 - n), t = Math.PI * (1.12 + (n / 6) * 0.76); fade(U > 0.03 || m > 0.5 ? 1 : 0.7, () => oil(x + Math.cos(t) * 80, y - 58 + Math.sin(t) * 76, 0.8, now, on)); }
      });
    },
    /** 一处一处的祭坛，烟进了同一片天；最右边那个人认得他 */
    shrines({ now, p }) {
      const v = cam(p, now); wash(['#2b2f6c', '#6a5a9a', '#e0a08c']); lens(v, 0.15, () => { stars(0.6, now); }); lens(v, 0.4, () => ridge(204, 34, '#4c4478', 0.011, 2));
      lens(v, 1, () => {
        const X = [-90, 40, 170, 300]; glow(200, -10, 210, 0.75, BLUE); glow(200, -10, 110, 0.7, '230,240,255');
        flat(230, '#4a4668');
        X.forEach((x, i) => { for (let n = 0; n < 46; n++) { const u = mod(n / 46 + now * 0.05), sx = lerp(x, 200, u * u) + Math.sin(u * 9 + now + i) * 6 * (1 - u); oval(sx, lerp(186, 0, u), 3 + u * 8, 3 + u * 8, `rgba(232,226,246,${0.17 * (1 - u * 0.8)})`); } });
        const T = ['#d9583b', '#e0a040', '#3a979c', '#8a5aa0'];
        X.forEach((x, i) => { box(x - 26, 222, 52, 10, '#7a5a68', 2); box(x - 20, 212, 40, 11, '#94707a', 2); if (i === 1) { for (const d of [-9, 0, 9]) oval(x + d, 208, 5, 4, '#f3e6c0'); oil(x + 17, 211, 0.6, now); } else { blaze(x, 212, 17, 20 + i * 2, now + i); } banner(x + 32, 230, 74, T[i], now, 0.8); person(['smith', 'woman2', 'farmer', 'thug'][i], x - 48, 238, { k: 0.95, h1: [24, -56], h2: [22, -52], nod: 0.25, lean: 0.12 }); });
        // 认得他的那一个：没有祭坛，只是朝着光
        glow(560, 150, 150, 0.95, BLUE); glow(560, 150, 50, 0.9, '240,248,255'); person('man', 452, 238, { k: 1.02, h1: [20, -60], h2: [18, -58], nod: -0.1, rim: 0.4 }); for (let n = 0; n < 9; n++) { const u = mod(now * 0.12 + n / 9); oval(480 + u * 76, 190 - u * 38 + Math.sin(now * 2 + n) * 4, 2, 2, `rgba(230,242,255,${Math.sin(Math.PI * u)})`); }
      });
    },
    /** 河边的女人和一片叶子；four 石头上摆着四样；guest 他坐在她家门口 */
    stone({ s, now, p }) {
      const v = cam(p, now); wash(['#4f86a8', '#a5cbc4', '#fbe7b8']); lens(v, 0.35, () => { ridge(188, 34, '#86b0ac', 0.012, 1); ridge(198, 18, '#6c9c86', 0.019, 3); });
      lens(v, 1, () => {
        flat(206, '#79b2c4'); for (let n = 0; n < 16; n++) limb([[-300 + n * 62 + Math.sin(now + n) * 8, 212 + (n % 3) * 4], [-274 + n * 62 + Math.sin(now + n) * 8, 212 + (n % 3) * 4]], '#c3e2e4', 1.8); flat(224, '#7fa565'); for (let n = 0; n < 50; n++) limb([[-300 + n * 19, 256 + RN[n] * 30], [-298 + n * 19 + Math.sin(now + n), 248 + RN[n] * 30]], '#96bd72', 2);
        hut(16, 238, 1.75, 0); tree(398, 238, 1.8, '#4b935c', '#3a7749'); limb([[356, 120], [322, 96]], '#5d3d33', 5); for (const [x, y, r] of [[322, 90, 23], [298, 100, 17], [340, 78, 19]]) oval(x, y, r * 1.15, r, '#4b935c');
        for (let n = 0; n < 5; n++) { const u = mod(now * 0.07 + RN[n]); leaf(270 + RN[n + 9] * 150 + Math.sin(now + n) * 12, 110 + u * 130, 0.4, now + n, '#9cc65e'); }
        // 空的米缸
        pot(-18, 232, 1.5, -1.3, '#c07a48');
        // 石头
        poly([[290, 246], [296, 222], [372, 220], [380, 246]], '#8d8f98'); poly([[292, 224], [300, 214], [366, 213], [374, 222]], '#b7b9bf');
        if (p.four > 0.02) fade(p.four, () => { glow(334, 206, 70, 0.5, BLUE); leaf(306, 211, 0.72, -0.15); bloom(325, 209, 0.92); fruit(344, 207, 0.86); put(362, 212, 1, () => { oval(0, 0, 9, 4.4, '#a8643c'); oval(0, -1.6, 8, 2.8, '#bfe6f0'); }); });
        const G = p.guest, w = p.walk, wx = lerp(66, 262, ramp(w, 0, 0.55)), walking = w > 0.02 && w < 0.55, dn = ramp(w, 0.6, 0.8), jn = ramp(w, 0.86, 1);
        if (G > 0.02) { box(98, 226, 50, 12, '#a08a78', 3); person('krishna', 114, 238, { a: G, sit: 1, seat: 18, face: -1, h1: [36, -44], h2: [32, -40], nod: 0.12, rim: 0.7 }); }
        person('poor', lerp(wx, 40, G), 246, { k: 1.02, face: w < 0.03 && G < 0.3 ? -1 : 1, step: walking ? now * 6 : null, lean: 0.1 + 0.42 * dn * (1 - jn * 0.6), nod: G > 0.5 ? 0.2 : w < 0.05 ? 0.4 : 0.15 + 0.15 * jn, h1: G > 0.02 ? [32, -50] : [lerp(lerp(20, 39, dn), 22, jn), lerp(lerp(-48, -37, dn), -56, jn)], h2: G > 0.02 ? [28, -46] : jn > 0 ? [lerp(8, 20, jn), lerp(-38, -54, jn)] : null });
        if (G > 0.02) fade(G, () => { oval(75, 196, 11, 4, '#a8643c'); poly([[64, 196], [86, 196], [81, 205], [69, 205]], '#a8643c'); oval(75, 194.6, 9, 4, '#fbf5e6'); });
        // 叶子：手里 → 石头上 → 光把它接起来
        if (w > 0.02 || p.laid > 0.5) { const t = p.take, k = ramp(w, 0.78, 0.84), hx = wx + lerp(20, 39, dn) * 1.02 + 6, hy = 246 + lerp(-48, -37, dn) * 1.02, up = ramp(t, 0.15, 1); if (t > 0.02) { glow(332, 196 - up * 14, 80, 0.95 * t, BLUE); glow(332, 196 - up * 14, 30, 0.7 * t, '240,248,255'); } if (t > 0.02 || p.laid > 0.02) leaf(lerp(hx, 332, k), lerp(hy, 210, k) - up * 20, 1, lerp(-0.5, -0.1, k) + Math.sin(now) * 0.08 * up); for (let n = 0; n < 10; n++) { const u = mod(now * 0.2 + n / 10); oval(332 + (RN[n] - 0.5) * 60, 206 - u * 60, 1.4, 1.4, `rgba(232,243,255,${t * Math.sin(Math.PI * u)})`); } }
      });
    },
    /** 平常的三件事：锄地、吃饭、分一把米。每一处都有一点蓝光 */
    daily({ now, p }) {
      const v = cam(p, now); wash(['#5a7ab0', '#d9a88c', '#fbe0a8']); lens(v, 0.35, () => { ridge(198, 32, '#a08a94', 0.012, 2); }); lens(v, 0.6, () => ridge(212, 16, '#8a9a6c', 0.018, 1));
      lens(v, 1, () => {
        flat(228, '#a8895a'); const dot = (x, y) => { glow(x, y, 72, 0.75 + 0.12 * Math.sin(now * 2 + x), BLUE); for (let n = 0; n < 8; n++) { const u = mod(now * 0.16 + n / 8); oval(x + (RN[n + 11] - 0.5) * 74, y - u * 84, 1.8, 1.8, `rgba(236,245,255,${Math.sin(Math.PI * u)})`); } };
        poly([[-140, 236], [150, 236], [200, 900], [-240, 900]], '#7a4f38'); for (let n = 0; n < 6; n++) limb([[-120 + n * 50, 238], [-150 + n * 62, 330]], '#643f2d', 5);
        const h = 0.5 + 0.5 * Math.sin(now * 2.2), hx = lerp(20, 36, h), hy = lerp(-82, -34, h); dot(90, 226); person('farmer', 40, 244, { lean: 0.1 + 0.3 * h, nod: 0.1, h1: [hx, hy], h2: [hx - 8, hy + 6] }); limb([[40 + hx - 12, 244 + hy + 10 * (1 - h)], [40 + hx + lerp(16, 34, h), 244 + hy + lerp(-30, 32, h)]], '#8a5a34', 3.6); { const ex = 40 + hx + lerp(16, 34, h), ey = 244 + hy + lerp(-30, 32, h); limb([[ex, ey], [ex - lerp(12, 12, h), ey + lerp(-6, 6, h)]], '#5a5f6c', 6); }
        // 吃饭
        hut(300, 236, 1.7, 0.8); dot(374, 214); box(334, 230, 74, 6, '#c9a06a', 3); person('man', 322, 246, { sit: 1, seat: 12, legs: 'cross', h1: [lerp(24, 12, h), lerp(-20, -56, h)], h2: [18, -24], k: 0.96 }); person('woman', 424, 246, { k: 0.94, face: -1, sit: 1, seat: 12, legs: 'cross', h1: [28, -26], h2: [22, -24] }); person('child', 374, 236, { k: 0.56, sit: 1, seat: 12, legs: 'cross', h1: [16, -40] }); for (const x of [350, 398]) { oval(x, 228, 9, 3.4, '#a8643c'); oval(x, 226.6, 7, 2.4, '#fbf5e6'); }
        // 分米
        dot(610, 190); person('woman2', 566, 244, { h1: [36, -58], h2: [26, -46], lean: 0.06 }); put(590, 196, 1, () => { poly([[-13, -8], [12, -8], [8, 5], [-9, 5]], '#c9843f'); oval(-0.5, -8, 12.5, 3.6, '#fbf5e6'); }); person('monk', 652, 244, { face: -1, h1: [32, -44], h2: [28, -42], nod: 0.2 }); oval(618, 200, 11, 4, '#5a4038'); poly([[607, 200], [629, 200], [624, 210], [612, 210]], '#5a4038'); for (let n = 0; n < 9; n++) { const u = mod(now * 1.4 + n / 9); oval(602 + u * 14, 190 + u * u * 9, 1.5, 1.5, '#fffaf0'); }
      });
    },
    /** 夜里拦路的人：站住，放下棍子，跪下来；天亮了往村里走 */
    road({ now, p }) {
      const v = cam(p, now), D = p.day, W = p.home, dr = ramp(p.drop, 0.45, 0.7), kn = ramp(p.drop, 0.68, 1);
      wash(['#0c1230', '#1f2a56', '#3f4a78']); fade(D, () => wash(['#5a78b4', '#eaa88c', '#fde0a4'])); lens(v, 0.18, () => { stars(1 - D, now); fade(1 - D, () => { glow(310, 50, 70, 0.6, '220,230,255'); oval(310, 50, 17, 17, '#eef2fb'); }); fade(D, () => { glow(330, 150, 170, 0.9); oval(330, 150, 24, 24, '#fff0c0'); }); }); lens(v, 0.4, () => { ridge(200, 34, '#1c2546', 0.012, 3); fade(D, () => ridge(200, 34, '#a8788c', 0.012, 3)); });
      lens(v, 1, () => {
        flat(226, '#28324a'); fade(D, () => flat(226, '#8a9a64')); poly([[-1500, 240], [1900, 240], [1900, 262], [-1500, 262]], '#46506e'); fade(D, () => poly([[-1500, 240], [1900, 240], [1900, 262], [-1500, 262]], '#d0ab7c'));
        hut(-20, 232, 1.35, 0.7 * (1 - D)); hut(70, 230, 1.1, 0.7 * (1 - D)); for (const x of [470, 580, 690]) { hut(x, 234, 1.5, 0); box(x - 11, 202, 22, 32, '#6f4a35'); limb([[x - 9, 212], [x + 9, 212]], '#4a2f26', 2); limb([[x - 9, 224], [x + 9, 224]], '#4a2f26', 2); } tree(236, 236, 1.35, D > 0.5 ? '#5a9a5c' : '#24405a', D > 0.5 ? '#478048' : '#1c3348'); tree(392, 234, 1.1, D > 0.5 ? '#5a9a5c' : '#24405a', D > 0.5 ? '#478048' : '#1c3348');
        // 躲进屋的孩子
        fade((1 - cl((p.x - 90) / 60)) * (1 - D), () => person('child', lerp(120, 78, cl((p.x - 40) / 70)), 240, { k: 0.6, face: -1, step: now * 9, lean: 0.25 }));
        const X = lerp(p.x, 520, W), step = (p.x < 299 && p.drop < 0.6) || (W > 0.02 && W < 0.98) ? now * 5 : null, stand = Math.max(1 - kn, ramp(W, 0, 0.12));
        if (kn > 0.05) glow(X + 8, 200, 90, 0.75 * kn * (1 - D), BLUE);
        // 棍子：扛在手里，后来在地上
        const kx = X + 30, ky = 252 - 44; if (dr < 0.02) limb([[X - 6, 254 - 24], [X + 44, 254 - 104]], '#a0703f', 6);
        else { const u = dr, q = (a, b) => lerp(a, b, u); limb([[q(X - 6, 326), q(230, 257)], [q(X + 44, 394), q(150, 259)]], '#a0703f', 6); }
        person('thug', X, 254, { k: 1.06, sit: 1 - stand, seat: 17, lean: lerp(0.62, dr * 0.2 * (1 - W), stand), nod: lerp(0.4, 0.1 + 0.15 * W, stand), step, h1: stand < 0.5 ? [28, -38] : W > 0.05 ? null : dr < 0.5 ? [18, -58] : [24, -36], h2: stand < 0.5 ? [26, -36] : null });
      });
    },
    /** 祭祀的围栏：里面的人和外面的人，朝同一处光走 */
    fence({ now, p }) {
      const v = cam(p, now), q = p.go, mv = q > 0.02; wash(['#3a3568', '#a8688c', '#f6c08c']); lens(v, 0.35, () => ridge(196, 32, '#6e5080', 0.012, 3));
      lens(v, 1, () => {
        flat(206, '#8a6a5c'); glow(470, 150, 60 + 190 * q, 0.95 * q, BLUE); glow(470, 150, 60, 0.95 * q, '240,248,255');
        // 围栏里面
        for (const x of [60, 236]) limb([[x, 212], [x, 112]], '#d8a045', 4); poly([[48, 114], [248, 114], [226, 90], [70, 90]], '#d9583b'); limb([[48, 114], [248, 114]], '#f4cf7d', 3); altar(150, 214, 0.8, 30, now);
        const d = q * 70, st = mv && q < 0.98 ? now * 5 : null; person('priest', 104 + d, 212, { k: 0.8, step: st, h1: [26, -50] }); person('king', 196 + d, 212, { k: 0.82, face: q > 0.05 ? 1 : -1, step: st, h1: [24, -50] }); person('priest', 72 + d, 212, { k: 0.78, step: st, h1: [20, -56] });
        flat(228, '#6a5058'); poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], '#7c6064');
        for (let n = -14; n < 13; n++) { const x = n * 26; limb([[x, 234], [x, 192]], '#b98a5a', 5); } limb([[-1500, 204], [320, 204]], '#c99a66', 3.4); limb([[-1500, 222], [320, 222]], '#c99a66', 3.4);
        // 外面
        const e = q * 90; for (const [w, x, k, o] of [['woman', 18, 0.98, 0], ['child', 50, 0.6, 1], ['farmer', 262, 1, 2], ['smith', 306, 1, 3], ['woman2', -28, 0.96, 4]]) person(w, x + e, 256, { k, step: mv && q < 0.98 ? now * 5 + o : null, nod: lerp(0.18, -0.05, q), rim: q * 0.35, h1: q > 0.5 ? [18, -50] : null });
      });
    },
  };
  return { ...all, door: all.stone }; // 她家门口和河边是同一处，分成两个布景是为了切过去、不让人倒着走
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
