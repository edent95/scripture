// 《无量寿经》，「讲成故事」：阿难看见佛的脸在发光，问了一句；佛讲起很久以前放下王冠的法藏，他看遍所有的世界，许下一个个愿，走了数不清的年月。阿难问他成了没有，最后转过身，看见了西边的那个世界。
// 佛、菩萨只画光；法藏成佛以前画成人（国王 → 酒红袈裟的比丘），成了以后是极乐世界里的一团光。西边一律在画面左边。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 200, cy: 146, z: 0.8, stand: 0, kneel: 0, palm: 0, warm: 0.3, turn: 0, lit: 0, toss: 0, fall: 0, sway: 0, late: 0 };
const COURT = { cx: 200, cy: 146, z: 0.85, stand: 0, dim: 0, sing: 0, up: 0, fall: 0, sway: 0, nod: 0, x: 196, far: 0 };
const BLISS = { cx: 200, cy: 146, z: 0.9, rain: 0.25, two: 0, gather: 0, canopy: 0, amit: 1, x: 40 };
const START = {
  hill: HILL, count: { cx: 200, cy: 140, z: 1, go: 0 }, throne: { cx: 200, cy: 150, z: 0.95, off: 0 }, leave: { cx: 200, cy: 160, z: 1.3, x: 204 }, court: COURT, avici: { cx: 200, cy: 150, z: 0.9 },
  worlds: { cx: 200, cy: 146, z: 1, go: 0 }, eons: { cx: 200, cy: 150, z: 0.95, grow: 0 }, cliff: { cx: 200, cy: 190, z: 1, up: 0 }, equal: { cx: 200, cy: 150, z: 1, down: 0 }, ball: { cx: 200, cy: 180, z: 1.4 },
  hut: { cx: 260, cy: 160, z: 0.95, come: 0 }, lamps: { cx: -60, cy: 160, z: 1.1, x: -90 }, meal: { cx: 200, cy: 150, z: 0.95 }, mirror: { cx: 160, cy: 150, z: 1.4, on: 0 }, bliss: BLISS, wash: { cx: 240, cy: 180, z: 1.1, fresh: 0 },
  road: { cx: 200, cy: 150, z: 0.8, t: 0 }, town: { cx: 200, cy: 160, z: 1 }, lives: { cx: 60, cy: 150, z: 1, go: 0 }, give: { cx: 200, cy: 160, z: 1.5, on: 0 }, west: { cx: 420, cy: 140, z: 1, flow: 0 },
  stars: { cx: 200, cy: 170, z: 1.2, n: 0 }, drop: { cx: 200, cy: 150, z: 1, lift: 0 }, meru: { cx: 200, cy: 170, z: 0.9 }, grove: { cx: 200, cy: 90, z: 1.5 }, bank: { cx: 200, cy: 170, z: 1, deep: 0 }, tread: { cx: 200, cy: 200, z: 1.6 },
  dream: { cx: 200, cy: 160, z: 1, on: 0 }, fly: { cx: 200, cy: 140, z: 1, go: 0 }, glory: { cx: 200, cy: 170, z: 1.3, show: 0 }, both: { cx: 330, cy: 150, z: 1.3, on: 0 }, buds: { cx: 200, cy: 150, z: 0.9, open: 0 }, jail: { cx: 200, cy: 150, z: 0.95, dish: 0 }, milk: { cx: 200, cy: 165, z: 1 },
};
Object.assign(START, {
  hillAsk: { ...HILL, warm: 0.7, cx: 260, cy: 160, z: 1.2 }, hillWest: { ...HILL, warm: 0.7, late: 1, stand: 1, cx: 260, cy: 160, z: 1.3 }, hillEnd: { ...HILL, warm: 0.7, late: 1, stand: 1, turn: 1, cx: 240, cy: 160, z: 1.2 },
  courtAsk: { ...COURT, cx: 230, z: 1.3 }, courtBack: { ...COURT, x: 60, stand: 1, cx: 150, z: 1.1 }, courtVow: { ...COURT, up: 1, cx: 190, z: 1.2 }, courtSky: { ...COURT, up: 1, cx: 200, cy: 170, z: 1.8 },
  hutLate: { cx: 260, cy: 176, z: 1.6, come: 0 }, blissNear: { ...BLISS, cx: 250, cy: 150, z: 1.5 }, blissTwo: { ...BLISS, cx: 300, cy: 140, z: 1.6 }, blissWalk: { ...BLISS, cx: 60, cy: 180, z: 1.3 }, flow: { cx: 260, cy: 140, z: 0.9, flow: 0 },
});
export const BEATS = chain(START, [
  ['灵鹫山上坐满了人', 'hill', 7, { z: 0.72, cx: 170, cy: 142 }],
  ['只有一个人还没有，那就是阿难', 'hill', 6, { cx: 226, cy: 190, z: 1.9 }],
  ['他看着看着，愣住了', 'hill', 6, { cx: 262, cy: 168, z: 1.5, stand: 0 }],
  ['「就像秋天的云」', 'hill', 7, { warm: 1, cx: 316, cy: 136, z: 2.1 }],
  ['他站起来，又跪下', 'hill', 7, { stand: 1, palm: 1, kneel: 1, cx: 256, cy: 176, z: 1.7 }],
  ['世上能有佛', 'hill', 7, { cx: 230, cy: 150, z: 1 }],
  ['佛开始往回数', 'count', 9, { go: 9, z: 1.1 }],
  ['那位国王去听佛说法', 'throne', 7, { cx: 212, cy: 166, z: 1.6 }],
  ['他把王冠放下', 'leave', 9, { x: 96, cx: 140, cy: 190, z: 1.7 }],
  ['法藏来到世自在王佛面前', 'court', 8, { sing: 1, dim: 1, cx: 200, cy: 140, z: 0.95 }],
  ['唱到后来', 'court', 7, { cx: 214, cy: 184, z: 2.1 }],
  ['他要一个国土', 'avici', 7, { cx: 200, cy: 172, z: 1.8 }],
  ['可是那样的国土', 'courtAsk', 7, { cx: 262, cy: 156, z: 1.35 }],
  ['法藏跪在那里', 'courtAsk', 6, { nod: 0.5, cx: 196, cy: 196, z: 2.6 }],
  ['他没有起身走开', 'courtAsk', 6, { nod: -0.2, cx: 292, cy: 158, z: 1.75 }],
  ['佛就一个一个显给他看', 'worlds', 8, { go: 1, cx: 210, cy: 140, z: 0.95 }],
  ['数不清的世界从他眼前过去', 'worlds', 8, { go: 3, cx: 130, cy: 176, z: 1.6 }],
  ['他一个人又想了五劫', 'eons', 9, { grow: 1, cx: 200, cy: 146, z: 1.15 }],
  ['五劫以后，他回来了', 'courtBack', 8, { x: 196, stand: 0, cx: 214, cy: 160, z: 1.2 }],
  ['满场的人都看着他', 'courtVow', 7, { cx: 150, cy: 150, z: 0.85 }],
  ['第一个愿：', 'cliff', 8, { up: 1, cx: 220, cy: 150, z: 1 }],
  ['刚从悬崖边爬上来的人', 'cliff', 6, { cx: 236, cy: 180, z: 2.2 }],
  ['第四个愿：', 'equal', 8, { down: 1, cx: 200, cy: 170, z: 1.5 }],
  ['第十个愿：', 'ball', 8, { cx: 200, cy: 196, z: 2.2 }],
  ['他一个接一个地说下去', 'courtVow', 6, { cx: 206, cy: 186, z: 2 }],
  ['他说到了快要死的人', 'hut', 7, { cx: 232, cy: 186, z: 1.5 }],
  ['法藏说，到了那一刻', 'hut', 8, { come: 1, cx: 170, cy: 166, z: 1.05 }],
  ['十次。一个赶夜路的人', 'lamps', 9, { x: 520, cx: 440, cy: 170, z: 1.2 }],
  ['第二十二个愿：', 'meal', 10, { cx: 200, cy: 166, z: 1.35 }],
  ['第三十个愿：', 'mirror', 8, { on: 1, cx: 200, cy: 146, z: 1.15 }],
  ['第三十二个愿：', 'bliss', 7, { rain: 1, amit: 0, cx: 150, cy: 120, z: 1.1 }],
  ['袈裟脏了要洗', 'wash', 7, { cx: 196, cy: 206, z: 1.9 }],
  ['心里一想，新衣服就已经穿在身上了', 'wash', 7, { fresh: 1, cx: 230, cy: 176, z: 1.4 }],
  ['最后一个愿也说完了', 'courtSky', 7, { nod: -0.6, cx: 206, cy: 176, z: 2 }],
  ['地动了。', 'courtSky', 6, { sway: 1, cx: 200, cy: 150, z: 0.9 }],
  ['落在他的肩上、手上', 'courtSky', 8, { sway: 0, fall: 1, cx: 204, cy: 172, z: 1.7 }],
  ['后来花停了，人也散了', 'courtSky', 7, { fall: 0, stand: 1, nod: 0, far: 1, up: 0, cx: 190, cy: 150, z: 1 }],
  ['他开始走。走了多久', 'road', 8, { t: 0.4, cx: 210, cy: 140, z: 0.75 }],
  ['这么长的日子', 'road', 7, { t: 2, cx: 200, cy: 186, z: 1.9 }],
  ['他走过村子', 'town', 7, { cx: 200, cy: 170, z: 1.35 }],
  ['一生完了，他又生下来', 'lives', 9, { go: 6, cx: 330, cy: 160, z: 1.15 }],
  ['他的手一摊开', 'give', 7, { on: 1, cx: 200, cy: 170, z: 1.25 }],
  ['阿难听到这里', 'hillAsk', 7, { palm: 1, cx: 250, cy: 182, z: 2.1 }],
  ['隔着数不清的国土', 'west', 10, { cx: -420, cy: 140, z: 1.05 }],
  ['找来无数个像目犍连那样的人', 'stars', 8, { n: 1, cx: 200, cy: 120, z: 0.95 }],
  ['像用一根头发尖', 'drop', 8, { lift: 1, cx: 210, cy: 140, z: 1.3 }],
  ['佛讲起极乐世界的样子', 'bliss', 7, { cx: 160, cy: 150, z: 0.8 }],
  ['那些住在山上的神怎么办', 'meru', 7, { cx: 200, cy: 130, z: 0.95 }],
  ['佛反问他', 'meru', 7, { cx: 200, cy: -110, z: 1.15 }],
  ['阿难答，从前做的事', 'hillAsk', 6, { palm: 0.6, cx: 272, cy: 160, z: 1.6 }],
  ['那里的树，根是金的', 'grove', 7, { cx: 196, cy: 130, z: 1.25 }],
  ['那里有河', 'bank', 8, { deep: 1, cx: 200, cy: 186, z: 1.4 }],
  ['法藏的第一个愿，成了', 'blissNear', 6, { cx: 220, cy: 150, z: 1.15 }],
  ['那里一天起好几次风', 'tread', 7, { cx: 206, cy: 226, z: 2.9 }],
  ['那条小船的船头，亮了', 'hutLate', 8, { come: 1, cx: 150, cy: 172, z: 1.3 }],
  ['有人听了很深的道理', 'dream', 7, { on: 1, cx: 212, cy: 160, z: 1.25 }],
  ['十方的菩萨都来看他', 'blissNear', 9, { gather: 1, canopy: 1, cx: 250, cy: 120, z: 0.95 }],
  ['阿弥陀佛说，这是他从前发的愿', 'blissNear', 6, { cx: 298, cy: 140, z: 2 }],
  ['那里有两位菩萨', 'blissTwo', 7, { two: 1, cx: 300, cy: 146, z: 1.45 }],
  ['早饭以前，那里的菩萨', 'fly', 9, { go: 1, cx: 150, cy: 140, z: 0.95 }],
  ['他们走到哪里都自在', 'blissWalk', 8, { x: 130, cx: 110, cy: 186, z: 1.6 }],
  ['讲到这里，佛对他说', 'hillWest', 7, { toss: 1, palm: 1, cx: 268, cy: 164, z: 1.5 }],
  ['阿难站起来，转过身去', 'hillWest', 6, { toss: 0, palm: 0, turn: 1, cx: 150, cy: 150, z: 1.1 }],
  ['他心里只剩下一句话', 'hillWest', 6, { palm: 1, cx: 226, cy: 176, z: 2.4 }],
  ['他刚说完，西边亮了', 'hillWest', 8, { lit: 1, cx: 100, cy: 140, z: 0.85 }],
  ['山不见了，树也不见了', 'glory', 9, { show: 1, cx: 200, cy: 140, z: 0.9 }],
  ['那边的人也正看着这边', 'both', 9, { on: 1, cx: 200, cy: 145, z: 0.86 }],
  ['有些大莲花是合着的', 'buds', 7, { cx: 230, cy: 160, z: 1.15 }],
  ['为什么有的人一到', 'buds', 7, { cx: 206, cy: 176, z: 1.9 }],
  ['佛打了个比方', 'jail', 7, { cx: 190, cy: 166, z: 1.3 }],
  ['好吃的一盘一盘送进来', 'jail', 8, { dish: 1, cx: 216, cy: 186, z: 1.8 }],
  ['等到怀疑的过失消尽', 'buds', 8, { open: 1, cx: 204, cy: 160, z: 1.4 }],
  ['弥勒问，会有多少菩萨', 'flow', 8, { flow: 1, cx: 0, cy: 140, z: 0.85 }],
  ['为了听到这番话', 'milk', 8, { cx: 212, cy: 180, z: 1.25 }],
  ['「凡是如来该做的事', 'hillEnd', 7, { cx: 310, cy: 150, z: 1.7 }],
  ['「为了不让它失传', 'hillEnd', 6, { palm: 1, turn: 0, cx: 170, cy: 170, z: 1.1 }],
  ['地又动了', 'hillEnd', 7, { fall: 1, sway: 1, cx: 200, cy: 146, z: 0.9 }],
  ['阿难朝着西边，又看了一会儿', 'hillEnd', 9, { sway: 0, turn: 1, palm: 0, lit: 0.12, cx: 190, cy: 166, z: 1.7 }],
]);

const M = (skin, stubble, cloth, shade) => ({ skin, hair: 'rgba(0,0,0,0)', stubble, top: cloth, edge: '#e9b45e', cloth, shade, sash: shade, gown: 1, robe: 1, bun: 0, shaved: 1 });
const G = (cloth, shade, top, more = {}) => ({ skin: '#e3a94e', hair: '#6d4a2a', top, edge: '#fff3cc', cloth, shade, sash: '#f7d98c', gown: 1, bun: 1, far: '#c98f3c', ...more });
const CAST = {
  dharma: M('#a9714a', '#8a5a3a', '#a83f4d', '#842c3c'), dharmaNew: M('#a9714a', '#8a5a3a', '#dc5a6c', '#b43f56'),
  dharmaking: { skin: '#a9714a', hair: '#241a1e', top: '#3f8f7f', edge: '#f4cf7d', cloth: '#a83f4d', shade: '#842c3c', sash: '#f0b451', gown: 1 },
  godfolk: { skin: '#d9a878', hair: '#2a2440', top: '#8fb8e0', edge: '#fff3cc', cloth: '#f3e6fa', shade: '#cdbbe0', sash: '#f4cf7d', gown: 1, crown: 1 },
  gold1: G('#fdf3de', '#e3cfa2', '#8fd0c4'), gold2: G('#f6c3c8', '#d99aa6', '#fdf3de'), gold3: G('#bfe0ea', '#92bccb', '#f7d98c'), goldgod: G('#fdf3de', '#e3cfa2', '#f7d98c', { crown: 1 }), wader: G('#fdf3de', '#e3cfa2', '#f6c3c8', { gown: 0 }),
};
const GEM = [['#46aea8', '#7fd6c8', '#2f8c8c'], ['#e07a94', '#f7b6c0', '#bb5673'], ['#6d8fdc', '#a9c2f4', '#4b6cb8'], ['#f0b451', '#ffe2a0', '#cf8f30']];

const sets = (K) => {
  const { g } = K, S = lotusStage(K, CAST), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, sitter, walker, lights, beam, flowers, seat, cam, stars, ridge, flat, curve, shape, u1, tree, lotus } = S;
  const shaky = (v, a, now) => ({ ...v, cx: v.cx + Math.sin(now * 6) * 5 * a, cy: v.cy + Math.sin(now * 4.7 + 1) * 3 * a });
  const walks = (B, p, k = 'x') => Math.abs((B.p[k] ?? 0) - p[k]) > 3;
  const crown = (x, y, k) => put(x, y, k, () => { poly([[-13, 0], [-15, -13], [-7, -6], [0, -17], [7, -6], [15, -13], [13, 0]], '#f4cf7d'); limb([[-12, -1], [12, -1]], '#d8a045', 3); oval(0, -5, 2.4, 2.4, '#c2413c'); });

  // ── 零件 ──
  /** 宝树：金的根、银的干、宝石叶子，挂着金铃；i 换颜色 */
  const jtree = (x, y, k, now, i = 0) => put(x, y, k, () => {
    const [c, hi, d] = GEM[((i % 4) + 4) % 4], w = Math.sin(now * 1.1 + i) * 2.4; for (const s of [-1, 1]) curve('#e0a040', 5, () => { g.moveTo(0, -12); g.quadraticCurveTo(s * 5, -2, s * 19, 1); });
    shape('#e9eef4', () => { g.moveTo(-7, 0); g.quadraticCurveTo(-3, -40, -5, -84); g.lineTo(5, -84); g.quadraticCurveTo(4, -40, 8, 0); }); limb([[3, -4], [2, -82]], '#b9c4d6', 2.4); for (const s of [-1, 1]) { curve('#5f86c4', 4, () => { g.moveTo(0, -58); g.quadraticCurveTo(s * 14, -78, s * 36, -88); }); curve('#5f86c4', 3.4, () => { g.moveTo(0, -76); g.quadraticCurveTo(s * 10, -98, s * 22, -118); }); }
    for (const [u, v, r] of [[-38, -92, 22], [38, -94, 22], [-20, -120, 24], [21, -122, 24], [0, -144, 23], [0, -100, 22]]) { const q = w * (1 + -v / 180); oval(u + q, v, r * 1.16, r, d); oval(u + q - 2, v - 3, r, r * 0.84, c); for (let n = 0; n < 5; n++) { const t = n * 1.3 + u, a = u + q + Math.cos(t) * r * 0.62, b = v - 2 + Math.sin(t) * r * 0.5; poly([[a, b - 5], [a + 3.6, b], [a, b + 5], [a - 3.6, b]], n % 2 ? hi : '#fff6dc'); } }
    for (let n = 0; n < 6; n++) { const a = -46 + n * 18.4, b = -76 + Math.abs(n - 2.5) * -3, s = Math.sin(now * 3 + n + i) * 2; limb([[a + w, b], [a + w + s, b + 9]], '#e0a040', 1.2); poly([[a + w + s - 3, b + 15], [a + w + s, b + 8], [a + w + s + 3, b + 15]], '#f4cf7d'); }
  });
  /** 极乐世界的天和地：没有山，没有太阳，地是平的宝石地，拉着金绳 */
  const land = (v, now, { trees = 1 } = {}) => {
    wash(['#4fb0c0', '#aedccf', '#fbf0c8', '#ffe0a0'], -140, 215);
    lens(v, 0.22, () => { for (const [x, y, k, i] of [[-330, 96, 0.42, 0], [-60, 70, 0.36, 1], [96, 112, 0.3, 2], [470, 74, 0.4, 3], [700, 104, 0.42, 4]]) { const q = y + Math.sin(now * 0.5 + i) * 3; for (const [u, w, r] of [[-26, 32, 8], [6, 44, 11], [36, 28, 8]]) oval(x + u, q + 4, w, r, 'rgba(255,252,240,.85)'); S.mansion(x, q, k); } });
    if (trees) lens(v, 0.5, () => { for (let n = -9; n < 17; n++) jtree(n * 58 + RN[n + 20] * 12, 212, 0.42 + RN[n + 50] * 0.1, now, n + 12); });
    lens(v, 1, () => { flat(208, '#79c4bb'); poly([[-1600, 208], [1900, 208], [1900, 216], [-1600, 216]], '#a9ddd0'); for (let n = -20; n < 29; n++) limb([[200 + (n - 4) * 40, 209], [200 + (n - 4) * 104, 420]], '#f4d88c', 1.6); for (const y of [218, 231, 251, 282, 326]) limb([[-1500, y], [1900, y]], '#f4d88c', 1.6); for (let n = 0; n < 40; n++) { const x = -500 + RN[n + 40] * 1400, y = 214 + RN[n + 80] * 76, q = 1 + (y - 214) / 50; poly([[x, y - 2.4 * q], [x + 3.4 * q, y], [x, y + 2.4 * q], [x - 3.4 * q, y]], GEM[n % 4][1]); } });
  };
  /** 他坐的地方：大莲花座上的光 */
  const amitabha = (x, y, now, r = 25, a = 1) => { seat(x, y, r / 21); buddha(x, y - r * 4, now, { r, a, bright: 1.1 }); };
  /** 漂在空中的一个世界。i 换样子；bliss 1 是极乐，2 是灵鹫山 */
  const isle = (x, y, k, i, now, bliss = 0) => put(x, y + Math.sin(now * 0.6 + i) * 2.5, k, () => {
    const j = ((i % 6) + 6) % 6; glow(0, -16, bliss ? 170 : 86, bliss ? 0.85 : 0.4, '255,230,160'); poly([[-48, 0], [48, 0], [30, 16], [8, 32], [-12, 25], [-34, 13]], bliss === 1 ? '#e0a040' : '#8f6a68'); oval(0, 0, 49, 8, bliss === 1 ? '#8fd8c8' : bliss === 2 ? '#d0b487' : ['#a9c47c', '#e0bd84', '#8fc0a4', '#cfa8c0', '#9fc4dc', '#d8cc8c'][j]);
    if (bliss === 1) { for (const [u, q, n] of [[-36, 0.26, 0], [-20, 0.34, 1], [22, 0.34, 2], [38, 0.26, 3]]) jtree(u, 1, q, now, n); buddha(0, -30, now, { r: 10, still: 1 }); return; }
    if (bliss === 2) { poly([[-40, 1], [-30, -20], [-16, -30], [-6, -22], [2, 1]], '#a98f70'); S.figtree(22, 1, 0.24, now, { leaves: 0 }); buddha(20, -14, now, { r: 6, still: 1, halo: 0 }); for (let n = 0; n < 5; n++) sitter(-30 + n * 9, 3, 0.26, n); return; }
    if (j === 0) for (const [u, q] of [[-22, 0.4], [4, 0.56], [26, 0.36]]) tree(u, 0, q, '#5d9a62', '#47804e'); if (j === 1) { S.mansion(0, 0, 0.4); } if (j === 2) { oval(4, 1, 30, 4.4, '#4fa3ae'); lotus(-8, 1, 0.8); lotus(16, 2, 0.6); S.palm(-30, 0, 0.42, now); } if (j === 3) { S.blossom(-14, 0, 0.5, now); S.blossom(20, 0, 0.4, now, '#f9dc9a', '#e9bf70'); } if (j === 4) { S.stupa(2, 0, 0.24, now, { shine: 0 }); } if (j === 5) { jtree(-18, 0, 0.36, now, 1); jtree(16, 0, 0.42, now, 3); }
    buddha(j === 1 ? 30 : 0, -9, now, { r: 4, halo: 0, still: 1 });
  });

  // ── 灵鹫山：阿难和佛 ──
  const hill = ({ now, p }) => {
    const v = shaky(cam(p, now), p.sway, now), f = p.turn > 0.5 ? -1 : 1, west = f < 0; S.peak(v, now, { time: p.late > 0.5 ? 'dusk' : 'day' });
    if (p.lit > 0.02) { lens(v, 0.5, () => { glow(-150, 170, 420, 0.95 * p.lit, '255,240,190'); glow(-150, 176, 170, p.lit, '255,252,232'); }); lens(v, 1, () => beam(-560, 150, -0.03, 1300 * cl(p.lit * 1.6), 420, cl(p.lit * 1.4), '255,244,204', 0.75 * p.lit)); }
    lens(v, 1, () => {
      const look = west && p.lit > 0.05 ? -1 : 1; listeners(-620, 200, 203, 28, 3, 0.5, now, { face: look }); listeners(420, 1000, 203, 20, 3, 0.5, now, { face: -1, o: 90 });
      bodhisattva('maitreya', 424, 150, now, { r: 9 }); seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now, { r: 21, bright: 0.75 + p.warm * 0.55 });
      if (p.warm > 0.4) for (let n = 0; n < 4; n++) { const a = (p.warm - 0.4) * 0.8, x = PEAK.seat + Math.sin(now * 0.3 + n * 1.7) * 30 + (n - 1.5) * 24, y = PEAK.light + 24 - n * 15; oval(x, y, 25, 4.4, `rgba(255,250,236,${a * 0.55})`); }
      monk('kashyapa', 40, 242, { now, face: look }); monk('maudgalyayana', 94, 248, { now, face: look }); monk('shariputra', 146, 242, { now, face: look }); monk('subhuti', 488, 244, { now, face: -1 }); monk('monk2', 540, 250, { now, face: -1 });
      const kn = p.kneel > 0.5; monk('ananda', 228, 250, { now, face: f, stand: kn ? 0 : p.stand, kneel: kn ? 1 : 0, palm: p.palm, nod: kn || p.stand > 0.5 ? -0.12 : -0.2 });
      if (p.toss > 0.02) for (let n = 0; n < 12; n++) { const u = u1(n / 12 + now * 0.3); oval(228 + f * (22 + u * 66 + RN[n] * 14), 172 - Math.sin(u * 2.6) * 34 + u * 62, 3, 2.2, `rgba(${n % 2 ? '251,211,218' : '255,246,236'},${p.toss * Math.sin(Math.PI * u)})`); }
      if (p.fall > 0.02) for (let n = 0; n < 150; n++) { const x = -260 + RN[n + 30] * 900, y = 238 + RN[n + 230] * 40; put(x, y, p.fall * 1.25, () => { for (let q = 0; q < 4; q++) oval(Math.cos(q * 1.57) * 3.4, Math.sin(q * 1.57) * 2.2, 3.2, 2.2, ['#fff6ec', '#fbd3da', '#ffe2a6'][n % 3]); }); }
    });
    if (p.fall > 0.02) lens(v, 1, () => flowers(now, p.fall));
  };

  // ── 很久以前：世自在王佛的法会 ──
  const court = ({ now, p, B }) => {
    const v = shaky(cam(p, now), p.sway, now); wash(['#2f3f78', '#7a78ae', '#e6a8a8', '#fbdcae'], -140, 205);
    lens(v, 0.14, () => { const a = 1 - 0.62 * p.dim; glow(60, 40, 90, 0.7 * a, '255,232,176'); oval(60, 40, 16, 16, p.dim > 0.5 ? '#cfa9a8' : '#fff0c4'); oval(142, 24, 10, 10, p.dim > 0.5 ? '#a79bc0' : '#f3eedb'); oval(147, 21, 8.6, 8.6, '#6a70a6'); });
    lens(v, 0.25, () => ridge(196, 40, '#a98ab0', 0.01, 2)); lens(v, 0.4, () => ridge(208, 22, '#8a76a2', 0.017, 5)); if (p.up > 0.02) lens(v, 0.8, () => S.devas(200, lerp(-60, 34, p.up), p.up, now, 8, 62));
    lens(v, 0.6, () => { for (const [x, k, c] of [[-300, 0.9, 0], [-150, 0.7, 1], [-20, 0.62, 0], [96, 0.5, 1], [500, 0.8, 0], [640, 0.95, 1]]) S.blossom(x, 224, k, now, c ? '#f7d0b8' : '#f2a7b0', c ? '#dfae98' : '#d98090'); });
    lens(v, 1, () => {
      flat(214, '#d9b7a6'); for (const [y, c] of [[214, '#efd6c2'], [226, '#c9a294'], [262, '#c9a294']]) limb([[-1500, y], [1900, y]], c, 2.4); for (let n = -14; n < 22; n++) limb([[200 + (n - 4) * 52, 216], [200 + (n - 4) * 92, 420]], '#c9a294', 1.6);
      S.blossom(324, 216, 1.9, now, '#fbe3d6', '#e9b9b0'); if (p.far < 0.98) { listeners(-620, 150 - p.far * 700, 203, 24, 3, 0.5, now, { lay: 0.5, o: 200 }); listeners(410 + p.far * 700, 1000 + p.far * 700, 203, 20, 3, 0.5, now, { face: -1, lay: 0.5, o: 260 }); }
      seat(PEAK.seat, 232, 1); buddha(PEAK.seat, PEAK.light, now, { r: 22, bright: 1 + 0.3 * p.dim });
      const go = walks(B, p), up = p.stand > 0.5; if (p.sing > 0.02) for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.14); oval(lerp(p.x + 20, 296, u), 180 - Math.sin(u * 3) * 32 - u * 20, 2.6, 2.6, `rgba(255,246,214,${p.sing * Math.sin(Math.PI * u)})`); }
      monk('dharma', p.x, 250, { now, stand: up ? 1 : 0, kneel: up ? 0 : 1, palm: up ? 0 : 1, nod: p.nod * 0.7, step: go && up ? p.x / 7 : null });
      if (p.fall > 0.02) for (const [u, w] of [[-11, -76], [8, -78], [21, -66], [-4, -80], [16, -60]]) { const x = p.x + u, y = 250 + w + 4; if (!up) for (let q = 0; q < 4; q++) oval(x + Math.cos(q * 1.57) * 2 * p.fall, y + Math.sin(q * 1.57) * 1.5, 2, 1.5, q % 2 ? '#fff6ec' : '#fbd3da'); }
    });
    if (p.fall > 0.02) { lens(v, 1, () => flowers(now, p.fall)); lens(v, 0.8, () => { for (const [x, y, i] of [[30, 34, 0], [118, 14, 1], [286, 16, 2], [372, 40, 0]]) fade(p.fall, () => { const q = y + Math.sin(now + x) * 3; for (const [a, r] of [[-15, 11], [2, 15], [18, 11]]) oval(x + a, q + 9, r * 1.5, r * 0.6, 'rgba(255,248,240,.8)'); if (i === 0) S.drum(x, q + 4, 0.7); else if (i === 1) S.harp(x, q + 4, 0.7); else S.drum(x, q + 4, 0.6, '#3a979c'); }); }); }
  };

  // ── 夜里的小船：老人和船头的光 ──
  /** 夜里水上的一条小船：老人躺在船篷下，光从西边（左边）的水面上过来，停在船头 */
  const hut = ({ now, p }) => {
    const v = cam(p, now), c = p.come, b = Math.sin(now * 0.9) * 1.6; wash(['#0a0e2c', '#182052', '#3a3c74']); lens(v, 0.12, () => stars(1, now)); lens(v, 0.4, () => { ridge(206, 26, '#1f2856', 0.014, 2); });
    lens(v, 1, () => {
      S.river(208, 500, now, 1); if (c > 0.02) { glow(70, 190, 260, 0.7 * c); for (let n = 0; n < 12; n++) { const y = 214 + n * 6, w = (18 + n * 7) * c; box(64 - w + Math.sin(now * 1.6 + n) * 5, y, w * 2, 2.6, 'rgba(255,226,150,.7)', 1); } for (let n = 0; n < 5; n++) walker(-46 + n * 17, 214, 0.86 * cl(c * 2), n, {}); buddha(lerp(-60, 92, c), 150, now, { r: 18 * c, bright: 1 }); }
      put(236, 226 + b, 1, () => {
        limb([[96, -14], [100, -74]], '#7a5a42', 4); limb([[100, -73], [84, -70]], '#7a5a42', 3); limb([[84, -70], [84, -62]], '#c9b27c', 1.6); glow(84, -54, lerp(34, 50, c), 0.7); box(79, -62, 10, 14, '#c98a4a', 2); oval(84, -55, 2.4, 4, '#ffe7a6');
        S.sleeper('oldman', 4, -10, 0.92, now, -1);
        shape('#7a5236', () => { g.moveTo(-132, -34); g.quadraticCurveTo(-96, -10, -60, -8); g.lineTo(84, -8); g.quadraticCurveTo(108, -12, 126, -28); g.quadraticCurveTo(116, 16, 76, 20); g.lineTo(-66, 20); g.quadraticCurveTo(-112, 14, -132, -34); }); curve('#a8744a', 5, () => { g.moveTo(-132, -34); g.quadraticCurveTo(-96, -10, -60, -8); g.lineTo(84, -8); g.quadraticCurveTo(108, -12, 126, -28); }); curve('#5f3f2c', 2.4, () => { g.moveTo(-108, 0); g.quadraticCurveTo(0, 12, 104, 2); });
        for (const x of [-38, 62]) limb([[x, -10], [x, -62]], '#8a6648', 4); shape('#9a7a52', () => { g.moveTo(-54, -58); g.quadraticCurveTo(12, -98, 78, -58); g.lineTo(72, -52); g.quadraticCurveTo(12, -84, -48, -52); }); for (let n = 0; n < 7; n++) limb([[-40 + n * 17, -63 - Math.sin((n + 1) / 8 * Math.PI) * 13], [-38 + n * 17, -56 - Math.sin((n + 1) / 8 * Math.PI) * 13]], '#7a5f42', 2);
      }, b * 0.006); for (let n = 0; n < 5; n++) limb([[130 + n * 44, 250 + (n % 2) * 6 + b], [156 + n * 44, 250 + (n % 2) * 6 + b]], '#5a74b8', 2);
    });
  };

  // ── 极乐世界 ──
  const bliss = ({ s, now, p, B }) => {
    const v = cam(p, now), go = walks(B, p); land(v, now);
    if (p.rain > 0.5) lens(v, 0.6, () => { for (const [x, y, i] of [[0, 44, 0], [110, 22, 1], [226, 50, 2], [-130, 26, 1], [350, 24, 0]]) { const q = y + Math.sin(now * 0.8 + x) * 3; for (const [a, r] of [[-24, 13], [0, 19], [25, 13]]) oval(x + a, q + 12, r * 1.7, r * 0.7, 'rgba(255,250,240,.92)'); if (i === 1) S.harp(x, q + 5, 0.95); else S.drum(x, q + 6, 0.9, i ? '#3a979c' : '#b8433a'); } });
    lens(v, 1, () => {
      jtree(-150, 226, 1.2, now, 0); jtree(20, 222, 0.92, now, 1); jtree(486, 226, 1.25, now, 2); jtree(640, 224, 1.1, now, 3); if (p.amit < 0.5) { jtree(170, 222, 0.8, now, 3); jtree(300, 224, 1, now, 2); }
      if (p.gather > 0.02) { lights(lerp(-900, -80, p.gather), lerp(-500, 220, p.gather), 200, 12, 3, now, { k: 1.4 }); lights(lerp(1300, 390, p.gather), lerp(1700, 700, p.gather), 200, 10, 3, now, { k: 1.4, o: 60, c: '214,206,255' }); }
      if (p.amit > 0.5) amitabha(300, 232, now, 25);
      if (p.two > 0.02) { bodhisattva('avalokiteshvara', 214, 152, now, { r: 15 * p.two, bright: 1.4 }); bodhisattva('178,236,206', 386, 152, now, { r: 15 * p.two, bright: 1.4 }); }
      const st = go ? p.x / 7 : null; person('gold1', p.x, 244, { step: st, h1: go ? undefined : [14, -58], h2: go ? undefined : [13, -56] }); person('gold2', p.x + 46, 250, { step: go ? p.x / 7 + 1.4 : null }); person('gold3', p.x + 98, 243, { step: go ? p.x / 7 + 2.6 : null, h1: go ? undefined : [14, -58], h2: go ? undefined : [13, -56] });
      if (p.canopy > 0.02) { const c = ramp(s, 2, 5.5) * p.canopy, y = 46; for (let n = 0; n < 26; n++) { const u = cl(c * 1.5 - RN[n] * 0.5), a = RN[n + 60] * TAU, x0 = 300 + (n % 2 ? 1 : -1) * (110 + RN[n + 20] * 150), t = (n / 25 - 0.5) * 2; put(lerp(x0, 300 + t * 104, u), lerp(196, y - (1 - t * t) * 34, u), 1.2, () => { for (let q = 0; q < 5; q++) oval(Math.cos(q * 1.26) * 4.4, Math.sin(q * 1.26) * 4.4, 4, 3, ['#fff6ec', '#fbb8c4', '#ffe2a6'][n % 3], q * 1.26); oval(0, 0, 2.4, 2.4, '#f0b451'); }, a); }
        if (c > 0.6) fade((c - 0.6) * 2.5, () => { shape('rgba(251,200,208,.75)', () => { g.moveTo(190, y + 4); g.quadraticCurveTo(214, y - 40, 300, y - 44); g.quadraticCurveTo(386, y - 40, 410, y + 4); g.quadraticCurveTo(300, y - 12, 190, y + 4); }); for (let n = 0; n < 12; n++) { const a = 194 + n * 19.4; limb([[a, y + 1 - Math.sin((n / 11) * Math.PI) * 7], [a, y + 13]], '#f4cf7d', 1.6); oval(a, y + 14, 3, 3, n % 2 ? '#e8736a' : '#fff0c0'); } }); }
    });
    lens(v, 1, () => flowers(now, cl(p.rain + 0.15), p.rain > 0.5 ? 26 : 12));
  };
  /** 大莲花：open 0 合着 → 1 开了；inside 画里面的人（原点在花心） */
  const big = (x, y, k, open, now, inside, i = 0) => put(x, y, k, () => {
    const petal = (a, len, w, c, e) => put(0, 0, 1, () => { shape(c, () => { g.moveTo(0, 0); g.bezierCurveTo(-w, -len * 0.3, -w * 0.9, -len * 0.75, 0, -len); g.bezierCurveTo(w * 0.9, -len * 0.75, w, -len * 0.3, 0, 0); }); curve(e, 1.4, () => { g.moveTo(0, -len * 0.12); g.lineTo(0, -len * 0.84); }); }, a), sway = Math.sin(now * 0.9 + i) * 0.015, L = lerp(112, 78, open);
    oval(0, 4, 62, 9, '#3f8f7c'); if (open < 0.95) glow(0, -46, 96, 0.7 * (1 - open)); for (const n of [-3, -2, -1, 0, 1, 2, 3]) petal(n * lerp(0.13, 0.44, open) + sway, L, lerp(26, 20, open), n % 2 ? '#e58a9c' : '#ee9dac', '#d4788c');
    put(0, lerp(-16, -20, open), 1, inside); for (const n of [-2.5, 2.5, -1.5, 1.5, -0.5, 0.5]) fade(lerp(0.5, 1, open), () => petal(n * lerp(0.12, 0.62, open) + sway, L * lerp(0.96, 0.46, open), lerp(24, 17, open), Math.abs(n) > 2 ? '#f4aeb8' : '#fbcdd2', '#ee9dac'));
    if (open < 0.9) { glow(0, -44, 56, 0.6 * (1 - open)); fade(0.62 * (1 - open), () => shape('#8f3f5c', () => { g.moveTo(-23, -14); g.quadraticCurveTo(-19, -40, -7, -52); g.arc(4, -61, 11, Math.PI * 0.8, Math.PI * 2.45); g.quadraticCurveTo(16, -36, 24, -14); g.quadraticCurveTo(0, -4, -23, -14); })); }
  });
  const river = (y, now) => { box(-1600, y, 3600, 500, '#4fb0c0'); limb([[-1600, y], [1900, y]], '#e6fbf2', 3); for (let n = 0; n < 40; n++) { const x = -500 + u1(RN[n] + now * (0.012 + RN[n + 9] * 0.012)) * 1400, q = y + 6 + RN[n + 30] * 62; limb([[x, q], [x + 20 + RN[n] * 16, q]], n % 3 ? '#8fd8d8' : '#f7e0a0', 2); } };
  const robe = (x, y, c, d, now) => { const q = Math.sin(now * 1.7 + x) * 4; shape(c, () => { g.moveTo(x - 24, y); g.lineTo(x + 24, y); g.quadraticCurveTo(x + 27 + q, y + 34, x + 22 + q, y + 60); g.lineTo(x - 22 + q, y + 60); g.quadraticCurveTo(x - 26 + q, y + 30, x - 24, y); }); for (const u of [-10, 6]) limb([[x + u, y + 3], [x + u + q, y + 57]], d, 2); limb([[x - 22 + q, y + 57], [x + 22 + q, y + 57]], '#e9b45e', 2.4); };
  /** 走长路的法藏：背上一个小包袱 */
  const pilgrim = (x, y, now, k = 1, go = 1) => { put(x - 15 * k, y - 72 * k, k, () => { oval(0, 0, 10, 13, '#8a6a4a'); limb([[4, -12], [14, -16]], '#6d5038', 3); limb([[-9, 0], [9, 0]], '#6d5038', 2); }); monk('dharma', x, y, { now, k, stand: 1, step: go ? now * 4.2 : null, h1: [19, -50] }); limb([[x + 20 * k, y - 84 * k], [x + 21 * k, y]], '#8a6648', 3); };
  const spaceIsles = (v, now, shift, m = 14) => { lens(v, 0.5, () => { for (let n = 0; n < m; n++) { const x = ((((n * 118 - shift * 0.6) % (m * 118)) + m * 118) % (m * 118)) - m * 50; isle(x, 60 + (n % 3) * 46, 0.36, n + 2, now); } }); };
  /** 往西去的长长的夜空，尽头是极乐 */
  const west = ({ now, p }) => { const v = cam(p, now); S.space(v, now, { cs: ['#0a0e2c', '#2a2360', '#6a4a7c'], clouds: 0 }); lens(v, 0.6, () => { glow(-420, 130, 460, 0.8, '255,226,150'); for (let n = 0; n < 11; n++) isle(-300 + n * 104, [44, 196, 112][n % 3] + RN[n] * 22, 0.42, n + 3, now); }); lens(v, 1, () => { for (let n = 0; n < 8; n++) isle(-190 + n * 128, [206, 62, 150][n % 3] + RN[n + 9] * 20, 0.82, n, now); isle(-440, 176, 2, 0, now, 1);
    if (p.flow > 0.02) for (let n = 0; n < 64; n++) { const u = u1(RN[n] + now * 0.07), x0 = -60 + (n % 8) * 116, y0 = [206, 62, 150][(n % 8) % 3] - 20, x = lerp(x0, -430, u), y = lerp(y0, 116, u) - Math.sin(u * 3.1) * (24 + RN[n + 7] * 34); oval(x, y, 5.4, 6, `rgba(255,226,150,${0.35 * p.flow * Math.sin(3.1 * u)})`); oval(x, y, 2.4, 2.8, `rgba(255,250,228,${p.flow * Math.sin(3.1 * u)})`); } }); };

  return {
    hill, hillAsk: hill, hillWest: hill, hillEnd: hill, court, courtAsk: court, courtBack: court, courtVow: court, courtSky: court, hut, hutLate: hut, bliss, blissNear: bliss, blissTwo: bliss, blissWalk: bliss, west, flow: west,
    /** 一位佛、再早一位：沿着弯弯的光路往后退 */
    count({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#0c0f30', '#2a2660', '#7a5684'], clouds: 1 }); lens(v, 1, () => { for (let n = 24; n >= 0; n--) { const d = n - p.go; if (d < -0.7 || d > 14) continue; const k = 1.5 / (1 + (d + 0.7) * 0.42), x = 200 + Math.sin(n * 0.85) * 330 * k * 0.5, y = 92 + 128 * k, a = cl((d + 0.7) * 2.4) * cl((14 - d) / 4); fade(a, () => seat(x, y, 0.56 * k, 1)); buddha(x, y - 52 * k, now + n, { r: 13 * k, a, halo: k > 0.4 ? 1 : 0, still: 1 }); } }); },
    throne({ s, now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'dusk', lamps: 0.7 }); lens(v, 1, () => { S.throne(88, 230, 1); limb([[272, 230], [272, 190]], '#d8a045', 7); box(256, 224, 32, 7, '#a8693c', 2); box(246, 180, 52, 11, '#a8404a', 5); glow(272, 168, 50, 0.6); crown(272, 180, 1.25); const h = ramp(s, 2.5, 4.5); person('dharmaking', 206, 238, { nod: 0.16, h1: [lerp(8, 38, h), lerp(-42, -52, h)] }); person('steward', 404, 240, { face: -1, k: 0.95, nod: 0.3 }); }); },
    leave({ now, p, B }) { const v = cam(p, now); S.city(v, now, { time: 'dawn', gateOpen: 1 }); lens(v, 1, () => { const go = walks(B, p); put(204, 236, 0.8, () => crown(0, 0, 0.6)); monk('dharma', p.x, lerp(262, 238, cl((p.x - 96) / 108)), { now, face: -1, k: lerp(0.92, 0.5, cl((p.x - 96) / 108)), stand: 1, step: go ? p.x / 6 : null }); }); },
    avici({ now, p }) { const v = cam(p, now); wash(['#160a18', '#4a1a24', '#9a3a28']); lens(v, 0.5, () => { ridge(150, 60, '#2a121c', 0.02, 1); for (let n = 0; n < 12; n++) S.flames(-420 + n * 110, 236, 80, 70 + RN[n] * 50, now + n); }); lens(v, 1, () => { flat(236, '#2a121c'); glow(200, 190, 110, 0.6, '255,214,150'); monk('dharma', 200, 246, { now, palm: 1 }); for (const [x, h] of [[-120, 60], [-40, 46], [60, 34], [336, 36], [440, 56], [560, 64]]) S.flames(x, 262, 64, h, now + x); limb([[-1500, 262], [1900, 262]], '#1c0c14', 12); box(-1500, 262, 3400, 400, '#1c0c14'); }); },
    worlds({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#0c1034', '#2c2a68', '#8a5f86'], clouds: 1 }); spaceIsles(v, now, now * 26 + p.go * 150); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const w = 9 * 150, x = ((((n * 150 - now * 34 - p.go * 130) % w) + w) % w) - 420; isle(x, 116 + (n % 2) * 46, 0.92, n, now); } for (const [u, w, r] of [[-60, 60, 15], [0, 90, 20], [70, 60, 15]]) oval(110 + u, 262, w, r, 'rgba(216,206,240,.9)'); monk('dharma', 104, 250, { now, palm: 1, nod: -0.16 }); seat(20, 252, 0.8, 1); buddha(20, 184, now, { r: 17 }); }); },
    /** 五劫：日月一圈圈转，树长了又没了，他一直坐着 */
    eons({ now, p }) { const v = cam(p, now), t = now * 0.9, night = cl(0.5 - Math.sin(t) * 0.9); wash(night > 0.5 ? ['#0e1238', '#2a2c66', '#5a4c84'] : ['#4f86a4', '#b9d2c0', '#f6dcae']); if (night > 0.4) lens(v, 0.12, () => stars(night, now)); lens(v, 0.2, () => { const a = [200 - Math.cos(t) * 230, 190 - Math.sin(t) * 170], b = [200 + Math.cos(t) * 230, 190 + Math.sin(t) * 170]; glow(a[0], a[1], 80, 0.6); oval(a[0], a[1], 17, 17, '#fff0c4'); oval(b[0], b[1], 13, 13, '#e9e6f4'); }); lens(v, 0.4, () => ridge(214, 74, night > 0.5 ? '#2c3264' : '#8fa8a0', 0.011, 2));
      lens(v, 1, () => { flat(226, night > 0.5 ? '#3a3a68' : '#a9ac7c'); for (const [x, o] of [[64, 0], [338, 0.5], [-70, 0.3], [470, 0.75]]) { const u = u1(now * 0.16 + o), k = Math.sin(Math.PI * u) * 1.15; if (k > 0.03) u < 0.62 ? tree(x, 230, k, '#5d9a62', '#47804e') : S.thorn(x, 230, k * 1.3, 0); } S.rock(200, 256, 1.9, '#a59483', '#857465'); monk('dharma', 200, 224, { now, nod: 0.12, k: 1.05 }); const q = p.grow; if (q > 0.02) { fade(q, () => { for (let n = 0; n < 3; n++) oval(214 + n * 9, 104 - n * 10, 3 + n * 1.6, 3 + n * 1.6, 'rgba(255,246,220,.9)'); }); isle(246, 58, 0.95 * q, 0, now, 1); } }); },
    cliff({ now, p }) { const v = cam(p, now); wash(['#5fa9b8', '#bfe0cc', '#fbeec0']); lens(v, 0.3, () => ridge(196, 24, '#a9ccb0', 0.012, 1)); lens(v, 1, () => { box(-1600, 206, 3600, 900, '#24182e'); const q = g.createLinearGradient(0, 206, 0, 420); q.addColorStop(0, '#4a3350'); q.addColorStop(1, '#160d1e'); g.fillStyle = q; g.fillRect(-1600, 206, 3600, 700); for (let n = 0; n < 6; n++) S.flames(-130 + n * 52, 400, 44, 40 + RN[n] * 26, now + n); poly([[206, 206], [1900, 202], [1900, 900], [250, 900], [238, 380], [216, 300], [226, 250]], '#8a6656'); poly([[206, 206], [226, 250], [216, 300], [238, 380], [262, 380], [246, 290], [250, 240], [240, 206]], '#a57f68'); poly([[200, 206], [1900, 200], [1900, 218], [228, 220]], '#8fbf72'); jtree(420, 210, 1, now, 0); jtree(326, 208, 0.7, now, 3); tree(560, 212, 1.2, '#5d9a62', '#47804e');
      const u = p.up, a = cl(u * 1.5), top = u > 0.72; if (!top) { const y = lerp(400, 284, a); person('man', 198, y, { lean: 0.1, h1: [18, -92 + Math.sin(now * 5) * 6], h2: [16, -84 - Math.sin(now * 5) * 6], step: now * 3 }); } else person('man', lerp(226, 250, cl((u - 0.72) * 3.6)), 208, { face: -1, nod: 0.34, lean: 0.06 }); person('gold1', 296, 210, { face: -1, k: 0.96, h1: [26, -62], h2: [14, -56] }); }); },
    equal({ now, p }) { const v = cam(p, now); land(v, now); lens(v, 1, () => { const d = p.down, y = lerp(60, 244, cl(d * 1.25)), same = ramp(d, 0.86, 1), on = same > 0.5; jtree(20, 224, 1, now, 1); jtree(384, 224, 1, now, 0); if (d < 0.98) for (const [u, w, r] of [[-22, 26, 9], [4, 36, 13], [28, 24, 9]]) oval(236 + u, y + 3, w * (1.1 - d * 0.6), r * (1.1 - d * 0.6), 'rgba(255,252,244,.95)'); glow(200, 190, 150, 0.8 * Math.sin(Math.PI * cl(same)) + 0.35 * same); person(on ? 'goldgod' : 'godfolk', 236, y, { face: -1, h1: [16, -56], h2: [15, -54] }); person(on ? 'gold1' : 'farmer', 164, 244, { nod: -0.15 * (1 - d), h1: [16, -56], h2: [15, -54] }); }); },
    ball({ s, now, p }) { const v = cam(p, now); S.street(v, now, { deck: 0 }); lens(v, 1, () => { const l = ramp(s, 4, 5.6), t = Math.sin(now * 5) * 4 * (1 - l), bx = 200 + t, by = lerp(198, 236, l); person('boy', 166 + t * 0.6, 246, { k: 0.66, lean: lerp(-0.22, 0.04, l), h1: [lerp(46, 18, l), lerp(-64, -44, l)], h2: [lerp(42, 14, l), lerp(-58, -42, l)], nod: l * 0.3 }); person('boy2', 234 + t * 0.6, 246, { k: 0.66, face: -1, lean: lerp(-0.22, 0.04, l), h1: [lerp(46, 18, l), lerp(-64, -44, l)], h2: [lerp(42, 14, l), lerp(-58, -42, l)], nod: l * 0.3 }); put(bx, by, 1, () => { oval(0, 0, 10.5, 10.5, '#c2413c'); curve('#fdf3de', 2.6, () => { g.moveTo(-9, -4); g.quadraticCurveTo(0, 3, 9, -4); }); curve('#f4cf7d', 2.2, () => { g.moveTo(-8, 5); g.quadraticCurveTo(0, 10, 8, 5); }); }, t * 0.05); }); },
    /** 十盏路灯，走过一盏亮一盏 */
    lamps({ now, p, B }) { const v = cam(p, now); S.wild(v, now, { time: 'night', ground: '#2c3a62' }); lens(v, 1, () => { poly([[-1500, 236], [1900, 236], [1900, 262], [-1500, 262]], '#4a4672'); for (let n = 0; n < 10; n++) S.lampstand(-60 + n * 60, 238, 0.86, now + n, ramp(p.x, -78 + n * 60, -58 + n * 60)); const go = walks(B, p); person('farmer', p.x, 254, { step: go ? p.x / 7.5 : null, h1: [16, -62], h2: [15, -60] }); }); },
    /** 早饭：粥冒着热气，三团光出门一趟又回来 */
    meal({ s, now, p }) { const v = cam(p, now); land(v, now); lens(v, 0.6, () => { for (const [x, y, i] of [[-30, 60, 0], [110, 30, 2], [250, 44, 4], [380, 66, 3]]) isle(x, y, 0.5, i, now); }); lens(v, 1, () => { jtree(-40, 224, 1.1, now, 1); jtree(440, 224, 1.1, now, 2); const u = ramp(s, 1, 8), o = Math.sin(Math.PI * u); for (let n = 0; n < 3; n++) { const x0 = [120, 200, 282][n], y0 = [178, 156, 178][n], q = cl(o * 1.2), a = u * TAU * 0.9 + n * 2; bodhisattva(['200,226,255', '255,214,130', '178,236,206'][n], lerp(x0, 200 + Math.cos(a) * 190, q), lerp(y0, 44 + Math.sin(a) * 22, q), now, { r: lerp(12, 6, q), seat: q < 0.1 ? 1 : 0 }); } }); },
    mirror({ now, p }) { const v = cam(p, now); wash(['#3a3568', '#8a5f86', '#e0a486']); lens(v, 1, () => { flat(236, '#6a4a6c'); limb([[-1500, 236], [1900, 236]], '#8f688a', 3); const R0 = 84, x = 244, y = 132; glow(x, y, 190, 0.5 * p.on); poly([[x - 34, 246], [x - 8, 210], [x + 8, 210], [x + 34, 246]], '#a8693c'); oval(x, y, R0 + 9, R0 + 9, '#c98a3c'); oval(x, y, R0 + 4, R0 + 4, '#f4cf7d'); g.save(); g.beginPath(); g.arc(x, y, R0, 0, TAU); g.clip(); const q = g.createLinearGradient(x, y - R0, x, y + R0); q.addColorStop(0, p.on > 0.5 ? '#a5dcd8' : '#8aa0c4'); q.addColorStop(1, p.on > 0.5 ? '#fff0c8' : '#d9c4c8'); g.fillStyle = q; g.fillRect(x - R0, y - R0, R0 * 2, R0 * 2);
      if (p.on > 0.02) for (const [a, b, i, o] of [[-44, -30, 0, 0], [20, -48, 2, 0.1], [56, -8, 3, 0.2], [48, 44, 4, 0.3], [2, 56, 5, 0.35], [-6, 0, 1, 0.15]]) { const t = cl(p.on * 1.6 - o); isle(x + a, y + b, 0.5 * t, i, now); } person('laywoman', x - 60, y + 104, { k: 0.92, face: 1, a: 1 }); poly([[x - 90, y + 60], [x - 40, y - 100], [x - 20, y - 100], [x - 74, y + 60]], 'rgba(255,255,255,.16)'); g.restore(); person('laywoman', 112, 250, { h1: [26, -64], h2: [10, -44] }); limb([[137, 186], [150, 182]], '#f3ead9', 7); }); },
    /** 河边洗袈裟 */
    wash({ now, p }) { const v = cam(p, now), n1 = p.fresh > 0.5; S.wild(v, now, { time: 'day', water: 1 }); lens(v, 1, () => { limb([[262, 248], [262, 140]], '#8a6648', 5); limb([[430, 248], [430, 140]], '#8a6648', 5); curve('#cdb98a', 2, () => { g.moveTo(262, 146); g.quadraticCurveTo(346, 156, 430, 146); }); const a = 1 - cl(p.fresh * 1.6); if (a > 0.02) fade(a, () => { robe(304, 150, '#a83f4d', '#842c3c', now); robe(374, 151, '#c46a34', '#9c5024', now); }); S.rock(214, 262, 1.1); if (!n1) { const q = Math.sin(now * 3) * 5; monk('dharma', 168, 252, { now, kneel: 1, bow: 0.55, h1: [44 + q, -24], h2: [40 + q, -20] }); shape('#a83f4d', () => { g.moveTo(196 + q, 224); g.quadraticCurveTo(216 + q, 220, 226 + q, 236); g.lineTo(232 + q, 262); g.lineTo(206 + q, 264); g.quadraticCurveTo(208, 240, 196 + q, 224); }); for (let n = 0; n < 5; n++) { const u = u1(now * 0.7 + n / 5); oval(218 + (n - 2) * 9 * u, 262 - Math.sin(u * 3.1) * 12, 2, 2, `rgba(240,252,246,${1 - u})`); } } else { glow(178, 190, 100, 0.7); monk('dharmaNew', 178, 250, { now, stand: 1, nod: 0.2, h1: [22, -46], h2: [-2, -42] }); } if (p.fresh > 0.2 && p.fresh < 0.98) glow(178, 200, 120, Math.sin(Math.PI * p.fresh)); }); },
    road({ now, p }) { const v = cam(p, now), t = ['day', 'dusk', 'night'][Math.min(2, Math.round(p.t))]; S.wildroad(v, now, { time: t, shift: now * 26, harsh: p.t > 1.5 ? 0 : 1 }); lens(v, 1, () => pilgrim(200, 250, now)); },
    town({ now, p }) { const v = cam(p, now); S.street(v, now, { shift: now * 26, deck: 1 }); lens(v, 1, () => { const w = 7 * 92, F = ['merchant', 'woman', 'lady3', 'man2', 'woman2', 'lady4', 'udayin']; for (let n = 0; n < 7; n++) { const x = ((((n * 92 - now * 40) % w) + w) % w) - 130; person(F[n], x, 238 + (n % 2) * 3, { k: 0.9, face: n % 2 ? 1 : -1, h1: n % 3 ? undefined : [22, -66] }); } pilgrim(200, 256, now); }); },
    /** 一生接一生：同一点光，从这个人走进下一个人 */
    lives({ now, p }) { const v = cam(p, now); wash(['#2f2a62', '#9a5580', '#f0a078', '#fbd9a0'], -140, 210); lens(v, 0.14, () => { glow(300, 150, 110, 0.7); oval(300, 150, 24, 24, '#fff0c4'); }); lens(v, 0.4, () => ridge(218, 40, '#8a5078', 0.012, 1)); lens(v, 1, () => { flat(238, '#5a3a5c'); limb([[-1500, 238], [1900, 238]], '#8a5a70', 3); const W = [['child', 0.6], ['farmer', 0.96], ['lady2', 0.95], ['merchant', 0.98], ['oldman', 0.94], ['prince', 0.96], ['dharma', 1]]; W.forEach(([w, k], n) => { const x = 30 + n * 76, st = now * 4 + n; w === 'dharma' ? monk(w, x, 248, { now, k, stand: 1, step: st }) : person(w, x, 248, { k, step: st }); }); const u = p.go, f = u - Math.floor(u), x = 30 + u * 76, y = 176 - Math.sin(Math.PI * f) * 46; glow(x, y, 58, 0.9); oval(x, y, 5.4, 5.4, '#fffbe6'); }); },
    give({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'dusk', pondAt: null, hall: 0 }); lens(v, 1, () => { glow(200, 186, 120, 0.5 * p.on); person('oldman', 78, 246, { h1: [28, -58], h2: [24, -54], lean: 0.12 }); person('woman', 34, 250, { h1: [24, -60], h2: [20, -56] }); person('child', 118, 250, { k: 0.62, h1: [24, -78], h2: [18, -74] }); person('man2', 326, 246, { face: -1, h1: [28, -58], h2: [24, -54] }); person('lady', 370, 250, { face: -1, h1: [24, -60], h2: [20, -56] }); person('boy2', 286, 250, { k: 0.62, face: -1, h1: [24, -78], h2: [18, -74] }); monk('dharma', 200, 248, { now, stand: 1, h1: [31, -66], h2: [-31, -66] });
      if (p.on > 0.02) for (let n = 0; n < 16; n++) { const u = u1(n / 16 + now * 0.16), s = n % 2 ? 1 : -1, x = 200 + s * (32 + u * 116), y = 178 - Math.sin(u * 2.7) * 58 + u * 22; fade(p.on * cl(Math.sin(Math.PI * u) * 2.4), () => { const j = (n >> 1) % 4; if (j === 0) put(x, y, 1.1, () => { for (let q = 0; q < 5; q++) oval(Math.cos(q * 1.26) * 4, Math.sin(q * 1.26) * 4, 3.6, 3, '#fbb8c4'); oval(0, 0, 2.4, 2.4, '#f0b451'); }, now + n); else if (j === 1) S.cloth(x, y + 6, 0.52, '#8fd0c4', '#5fa8a0'); else if (j === 2) S.bowl(x, y + 6, 0.8, 1); else S.cloth(x, y + 6, 0.52, '#f3c25a', '#d39c38'); }); } }); },
    /** 目犍连数星星：数到的变成金色 */
    stars({ now, p }) { const v = cam(p, now); wash(['#070a24', '#141b4c', '#38386e']); lens(v, 0.3, () => { stars(1, now); for (let n = 0; n < 90; n++) { const x = -340 + RN[n + 200] * 1080, y = -110 + RN[n + 300] * 280, on = cl(p.n * 1.5 - RN[n] * 0.9) > 0.4; oval(x, y, on ? 2.6 : 1.6, on ? 2.6 : 1.6, on ? '#ffdf94' : '#dfe2fa'); if (on && n < 14) glow(x, y, 16, 0.7); } }); lens(v, 0.6, () => ridge(224, 22, '#1c2450', 0.014, 3)); lens(v, 1, () => { flat(226, '#2a2f5a'); listeners(-620, 1000, 222, 34, 3, 0.62, now, { lay: 0, o: 20 }); monk('maudgalyayana', 196, 268, { now, stand: 1, nod: -0.4, h1: [24 + Math.sin(now * 1.6) * 3, -106] }); }); },
    drop({ now, p }) { const v = cam(p, now); S.ocean(v, now, { time: 'day' }); lens(v, 1, () => { const u = p.lift, x = 196, y = lerp(214, 118, u); curve('#5a3f36', 1.8, () => { g.moveTo(330, y - 62); g.quadraticCurveTo(250, y - 46, x, y - 11); }); limb([[560, y - 78], [430, y - 72], [342, y - 63]], '#a26a44', 17); limb([[352, y - 66], [326, y - 63]], '#a26a44', 8); limb([[352, y - 56], [328, y - 60]], '#8f5c3c', 7); limb([[560, y - 78], [470, y - 74]], '#d9833a', 30); glow(x, y, 46, 0.7, '255,255,240'); shape('#dff6f2', () => { g.moveTo(x, y - 13); g.bezierCurveTo(x + 4, y - 4, x + 9, y, x + 9, y + 5); g.arc(x, y + 5, 9, 0, Math.PI); g.bezierCurveTo(x - 9, y, x - 4, y - 4, x, y - 13); }); oval(x - 3, y + 4, 2.4, 3.6, '#ffffff'); }); },
    /** 须弥山：山腰和山顶住着神，更高的地方也有 */
    meru({ now, p }) { const v = cam(p, now); wash(['#141a4c', '#4a5296', '#c49ab0', '#f7d6a8'], -160, 240); lens(v, 0.14, () => stars(0.5, now)); lens(v, 1, () => { flat(236, '#4a86a8'); for (let n = 0; n < 18; n++) limb([[-500 + n * 84, 246 + (n % 4) * 9], [-470 + n * 84, 246 + (n % 4) * 9]], '#8fc0d4', 2.4); glow(200, 90, 240, 0.4); for (const [y0, y1, w0, w1, c, d] of [[238, 184, 132, 104, '#5f7fb4', '#4a6798'], [184, 134, 92, 72, '#b9c4d6', '#98a5bd'], [134, 88, 62, 50, '#d98a94', '#b96a78'], [88, 48, 42, 56, '#f0c060', '#d09a3c']]) { poly([[200 - w0, y0], [200 - w1, y1], [200 + w1, y1], [200 + w0, y0]], c); poly([[200 + w0 * 0.3, y0], [200 + w1 * 0.3, y1], [200 + w1, y1], [200 + w0, y0]], d); limb([[200 - w1 - 5, y1], [200 + w1 + 5, y1]], '#fff0c4', 3.4); } for (const [x, y, k] of [[118, 184, 0.24], [282, 184, 0.24], [144, 134, 0.2], [256, 134, 0.2], [200, 46, 0.5]]) S.mansion(x, y, k); person('godfolk', 168, 47, { k: 0.34 }); person('godfolk', 234, 47, { k: 0.34, face: -1 }); person('godfolk', 136, 184, { k: 0.3 });
      for (const [x, y] of [[104, -66], [206, -92], [300, -62], [150, -160], [256, -172]]) { const q = y + Math.sin(now * 0.8 + x) * 4; glow(x, q - 26, 54, 0.6); person('godfolk', x, q, { k: 0.56, face: x > 200 ? -1 : 1, h1: [14, -56], h2: [13, -54] }); for (let n = 0; n < 4; n++) oval(x + Math.sin(now + n * 2 + x) * 13, q + 10 + n * 5, 1.6, 1.6, 'rgba(255,246,220,.8)'); } }); },
    grove({ now, p }) { const v = cam(p, now); land(v, now); lens(v, 1, () => { jtree(70, 226, 1.3, now, 2); jtree(330, 226, 1.35, now, 1); jtree(-120, 226, 1.3, now, 3); jtree(520, 226, 1.3, now, 0); jtree(200, 246, 1.75, now, 0); person('gold2', 276, 254, { face: -1, nod: -0.3 }); person('gold3', 112, 256, { nod: -0.3, h1: [14, -58], h2: [13, -56] }); for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.13); curve(`rgba(255,250,226,${0.75 * Math.sin(Math.PI * u)})`, 2.4, () => { const x = -60 + u * 460, y = 70 + (n % 4) * 34; g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 9, x + 40, y); g.quadraticCurveTo(x + 54, y + 6, x + 68, y - 2); }); } }); },
    /** 河里：每个人的水停在自己想要的地方 */
    bank({ now, p }) { const v = cam(p, now), d = p.deep; land(v, now); lens(v, 1, () => { jtree(-60, 220, 1.1, now, 1); jtree(460, 220, 1.1, now, 3); poly([[-1600, 226], [1900, 226], [1900, 240], [-1600, 240]], '#f4d88c'); [['wader', 92, 9, 1], ['gold1', 164, 30, -1], ['gold2', 236, 55, 1], ['gold3', 308, 84, -1]].forEach(([w, x, q, f]) => person(w, x, lerp(232, 238 + q, d), { face: f, h1: q < 60 ? [20, -52] : [22, -80], h2: q < 60 ? [16, -44] : [-20, -80] })); river(238, now); for (const [x, q] of [[92, 1], [164, 1.2], [236, 1.5], [308, 1.6]]) for (let n = 0; n < 2; n++) { const u = u1(now * 0.4 + n / 2); curve(`rgba(240,255,250,${0.9 * (1 - u) * d})`, 2, () => { g.ellipse(x, 241, (10 + u * 20) * q, 2.4 + u * 3, 0, 0, TAU); }); } for (let n = 0; n < 6; n++) { const x = -120 + u1(n / 6 + now * 0.02) * 640; lotus(x, 268 + (n % 2) * 12, 1.1, ['#f09aac', '#8fb8e8', '#f3c25a'][n % 3], ['#fbd3da', '#cfe0f8', '#ffe9b0'][n % 3]); } }); },
    /** 脚踩下去，花陷四指；抬起来，花又弹回来 */
    tread({ now, p }) { const v = cam(p, now); land(v, now); lens(v, 1, () => { const t = now * 1.7, x = 200, a = Math.sin(t), f1 = x + 4 + a * 13, f2 = x - 4 - a * 13, d1 = 1 - cl(Math.cos(t) * 1.6), d2 = 1 - cl(-Math.cos(t) * 1.6); box(-1600, 240, 3600, 400, '#e58aa0'); const row = (r, m) => { for (let n = 0; n < m; n++) { const q = x + (n - m / 2) * 11 + (r % 2) * 5.5, s = Math.max(cl(1 - Math.abs(q - f1 - 3) / 17) * d1, cl(1 - Math.abs(q - f2 - 3) / 17) * d2) * 8, y = 232 + r * 9 + s, c = ['#fbd3da', '#fff6ec', '#f6a9b8', '#ffe2a6'][(n + r * 3) % 4]; for (let e = 0; e < 5; e++) oval(q + Math.cos(e * 1.26) * 4.2, y + Math.sin(e * 1.26) * 3.2, 3.8, 3, c); oval(q, y, 2, 1.7, '#f0b451'); } }; row(0, 74); person('wader', x, 236, { step: t }); row(1, 74); row(2, 74); row(3, 74); }); lens(v, 1, () => flowers(now, 0.9)); },
    dream({ now, p }) { const v = cam(p, now); wash(['#0c1034', '#262a60', '#4a4478']); lens(v, 0.12, () => stars(1, now)); lens(v, 0.5, () => { for (const x of [-220, -60, 420, 600]) S.hut(x, 226, 1, 0.8); }); lens(v, 1, () => { flat(228, '#353a68'); box(60, 226, 220, 9, '#a8874e', 3); S.sleeper('farmer', 160, 226, 1.25, now, -1); const q = p.on; if (q > 0.02) fade(q, () => { for (let n = 0; n < 3; n++) oval(142 + n * 13, 192 - n * 13, 3.4 + n * 2, 3 + n * 1.8, 'rgba(255,248,226,.92)'); for (const [u, w, r] of [[-66, 56, 34], [0, 78, 50], [70, 58, 36], [-30, 60, 40], [36, 60, 42]]) oval(236 + u, 98, w, r, '#fbeecb'); jtree(170, 134, 0.46, now, 0); jtree(302, 134, 0.46, now, 1); }); if (q > 0.02) { seat(236, 138, 0.62); buddha(236, 94, now, { r: 14 * q, a: q }); } }); },
    /** 早饭以前：带着花出门，花在天上张开成伞 */
    fly({ s, now, p }) { const v = cam(p, now); wash(['#3f86b4', '#9fd0d8', '#fbeac4']); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) { const x = u1((n * 150 - now * 10) / 1350) * 1350 - 480; for (const [u, w, r] of [[-30, 36, 11], [0, 50, 16], [34, 36, 12]]) oval(x + u, 60 + RN[n] * 150, w, r, 'rgba(255,252,244,.75)'); } }); lens(v, 0.6, () => { isle(330, 74, 0.7, 4, now); isle(60, 56, 0.55, 2, now); }); lens(v, 1, () => { isle(-60, 236, 1.6, 0, now, 1); isle(420, 210, 1, 3, now); for (let n = 0; n < 4; n++) { const t = ramp(s, 1 + n * 0.8, 3.4 + n * 0.8), x = 120 + n * 62, y = 96 + (n % 2) * 34, w = 30 * t; if (t > 0.03) { shape(['#fbb8c4', '#ffe2a6', '#fff6ec', '#c9e0f8'][n], () => { g.moveTo(x - w, y + 6 * t); g.quadraticCurveTo(x - w * 0.7, y - 22 * t, x, y - 25 * t); g.quadraticCurveTo(x + w * 0.7, y - 22 * t, x + w, y + 6 * t); g.quadraticCurveTo(x, y - 5 * t, x - w, y + 6 * t); }); for (let q = 0; q <= 6; q++) oval(x - w + (q / 6) * w * 2, y + 5 * t - Math.sin((q / 6) * Math.PI) * 6 * t, 3.4 * t, 3 * t, q % 2 ? '#e8736a' : '#f3b84a'); limb([[x, y - 24 * t], [x, y + 24 * t]], '#e0a040', 2); } const b = ramp(s, 6, 8.6), bx = lerp(x, -40 + n * 14, b), by = lerp(y + 50, 176, b); bodhisattva(['200,226,255', '255,214,130', '178,236,206', '214,186,255'][n], lerp(-40, bx, ramp(s, 0, 1.6)), lerp(176, by, ramp(s, 0, 1.6)), now, { r: 8, seat: 0 }); } }); },
    /** 整个大地像沉进光的海里，只看得见他 */
    glory({ now, p }) { const v = cam(p, now); wash(['#e8b765', '#fbdf9a', '#fff6da', '#ffe9b4'], -120, 230); lens(v, 0.4, () => glow(200, 110, 420, 0.9, '255,252,230')); lens(v, 0.6, () => { for (let r = 0; r < 4; r++) { const q = [[-1500, 900]]; for (let x = -1500; x <= 1900; x += 18) q.push([x, 186 + r * 13 + Math.sin(x * 0.02 + now * 0.8 + r * 1.6) * 4]); q.push([1900, 900]); poly(q, ['#fbe2a4', '#f7d68e', '#f0c878', '#e9ba66'][r]); } }); lens(v, 0.8, () => { const t = p.show; lights(-260, 120, lerp(230, 172, t), 9, 3, now, { k: 1.5, a: t }); lights(280, 660, lerp(230, 172, t), 9, 3, now, { k: 1.5, a: t, o: 50, c: '214,206,255' }); fade(t, () => { poly([[70, 214], [120, 172], [160, 150], [240, 150], [280, 172], [330, 214]], '#f3c868'); poly([[160, 150], [240, 150], [262, 214], [138, 214]], '#fbdc94'); seat(200, 152, 1.3); }); buddha(200, lerp(170, 48, t), now, { r: 36, bright: 1.2 }); bodhisattva('avalokiteshvara', 104, lerp(190, 118, t), now, { r: 14 * t, seat: 0 }); bodhisattva('178,236,206', 296, lerp(190, 118, t), now, { r: 14 * t, seat: 0 }); }); lens(v, 1, () => { poly([[-1500, 252], [-300, 246], [200, 250], [700, 246], [1900, 252], [1900, 900], [-1500, 900]], '#b98a52'); monk('ananda', 166, 262, { now, stand: 1, palm: 1, nod: -0.28 }); monk('shariputra', 92, 266, { now, palm: 1, nod: -0.25 }); monk('maudgalyayana', 34, 262, { now, palm: 1, nod: -0.25 }); monk('subhuti', 262, 266, { now, face: -1, palm: 1, nod: -0.25 }); monk('nun', 320, 262, { now, face: -1, palm: 1, nod: -0.25 }); }); },
    both({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#141542', '#4a3a7c', '#c98a86'], clouds: 1 }); lens(v, 1, () => { const q = p.on; isle(70, 170, 1.75, 0, now, 1); isle(340, 170, 1.75, 0, now, 2); if (q > 0.02) { poly([[84, 104], [330, 134], [330, 158], [84, 122]], `rgba(255,240,196,${0.4 * q})`); for (let n = 0; n < 22; n++) { const u = u1(n / 22 + now * 0.09), f = n % 2, x = f ? lerp(88, 336, u) : lerp(336, 88, u), y = lerp(112, 146, (x - 88) / 248) + (RN[n] - 0.5) * 16; oval(x, y, 2.3, 2.3, `rgba(255,250,226,${q * Math.sin(Math.PI * u)})`); } } }); },
    buds({ now, p }) { const v = cam(p, now); land(v, now); lens(v, 1, () => { amitabha(450, 222, now, 20); box(-1600, 232, 3600, 500, '#4fb0c0'); limb([[-1600, 232], [1900, 232]], '#e6fbf2', 3); for (let n = 0; n < 26; n++) { const x = -500 + RN[n + 9] * 1300, y = 240 + RN[n + 39] * 50; limb([[x, y], [x + 22, y]], '#8fd8d8', 2); } const who = (w) => () => person(w, 0, 0, { k: 0.72, sit: 1, seat: 9, legs: 'cross', h1: [15, -30], h2: [13, -28] }), sad = (w, o = 0) => () => person(w, 0, 0, { k: 0.72, sit: 1, seat: 9, legs: 'cross', nod: 0.34 * (1 - o), h1: [15, -20], h2: [13, -18] }); big(-70, 250, 1, 0, now, sad('gold3'), 3); big(338, 250, 0.92, 1, now, who('gold2'), 1); big(58, 256, 1, 1, now, who('gold1'), 2); big(200, 262, 1.2, p.open, now, sad('gold3', p.open), 4); big(520, 256, 1, 0, now, sad('gold1'), 5); }); },
    /** 金子做的牢房：王子望着高处的小窗 */
    jail({ now, p }) { const v = cam(p, now); wash(['#a8722c', '#e0a848', '#f3cd78'], -60, 230); lens(v, 1, () => { for (let n = -14; n < 26; n++) for (let r = 0; r < 4; r++) { const x = n * 44 + (r % 2) * 22, y = 40 + r * 44; poly([[x, y - 11], [x + 9, y], [x, y + 11], [x - 9, y]], r % 2 ? '#4fa8a0' : '#5f86c4'); } for (let n = -4; n < 8; n++) { const x = n * 150 - 14; box(x, -300, 24, 526, '#f7dc94'); box(x + 16, -300, 8, 526, '#d9a848'); box(x - 5, 212, 34, 12, '#c98a3c', 2); } for (let n = -4; n < 8; n++) shape('#c2506a', () => { g.moveTo(n * 150 + 10, 6); g.quadraticCurveTo(n * 150 + 73, 60 + Math.sin(now * 0.8 + n) * 2, n * 150 + 136, 6); g.quadraticCurveTo(n * 150 + 73, 34, n * 150 + 10, 6); }); limb([[-1500, 6], [1900, 6]], '#f4e2a8', 5);
      box(302, 74, 44, 48, '#bfe0ea'); oval(330, 90, 13, 4, '#ffffff'); for (let n = 0; n < 5; n++) limb([[304 + n * 10, 72], [304 + n * 10, 124]], '#8a5a24', 4); limb([[298, 72], [350, 72]], '#8a5a24', 5); limb([[298, 124], [350, 124]], '#8a5a24', 5); poly([[304, 122], [344, 122], [270, 228], [196, 228]], 'rgba(255,250,226,.22)');
      flat(226, '#b87c34'); for (const y of [226, 244, 270]) limb([[-1500, y], [1900, y]], '#d9a848', 2); S.couch(134, 236, 1.15, '#e9d9c0', '#c9a98a'); for (const s of [-1, 1]) oval(134 + s * 58, 190, 15, 9, '#c2413c'); person('prince', 150, 238, { sit: 1, seat: 42, lean: 0.12, nod: -0.26, h1: [20, -46], h2: [18, -44] }); curve('#fff0b4', 3.4, () => { g.moveTo(178, 236); g.quadraticCurveTo(214, 258, 262, 246); }); for (let n = 0; n < 8; n++) oval(182 + n * 11, 239 + Math.sin((n / 7) * 3) * 10, 4, 2.8, n % 2 ? '#f4cf7d' : '#d8a045'); oval(176, 234, 7, 4, '#f4cf7d'); limb([[264, 246], [264, 238]], '#8a5a24', 6);
      for (let n = 0; n < 3; n++) { const t = cl(p.dish * 1.8 - n * 0.4); if (t < 0.02) continue; const x = lerp(520, 214 + n * 44, t), y = 262 + (n % 2) * 6; oval(x, y, 21, 5.4, '#f4cf7d'); oval(x, y - 1.4, 17, 4, '#d8a045'); if (n === 0) for (const [a, b] of [[-7, 0], [4, 0], [-1, -6]]) oval(x + a, y - 6 + b, 5.6, 5.6, '#e8736a'); else if (n === 1) S.bowl(x, y - 1, 0.95, 1); else for (const a of [-8, 0, 8]) oval(x + a, y - 6, 5, 7, '#fdf3de'); } }); },
    /** 挤一次牛奶的工夫，旁边的人在抄经 */
    milk({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dawn' }); lens(v, 1, () => { S.leafhut(20, 234, 1.3, 1); tree(400, 236, 1.3, '#5d9a62', '#47804e'); S.ox(274, 244, 1.25, now, { c: '#c98a5a', d: '#a56c42' }); const q = Math.sin(now * 5); shape('#e0a890', () => { g.moveTo(248, 212); g.quadraticCurveTo(256, 228, 266, 212); }); limb([[256, 222], [255, 234]], 'rgba(255,255,255,.9)', 1.8); put(255, 248, 1, () => { poly([[-11, -15], [11, -15], [8, 0], [-8, 0]], '#8a6648'); oval(0, -15, 11, 3, '#fffaf0'); }); person('milkmaid', 208, 250, { sit: 1, seat: 18, lean: 0.24, nod: 0.12, h1: [46, -34 + q * 2], h2: [42, -32 - q * 2] });
      person('layman', 110, 252, { sit: 1, seat: 9, legs: 'cross', lean: 0.2, nod: 0.4, h1: [30 + Math.sin(now * 3) * 5, -22], h2: [20, -16] }); poly([[116, 238], [156, 232], [158, 238], [118, 244]], '#ecd9a4'); limb([[118, 241], [157, 235]], '#c9a862', 1.4); limb([[140 + Math.sin(now * 3) * 5, 231], [144 + Math.sin(now * 3) * 5, 220]], '#5a3a2a', 2); for (let n = 0; n < 4; n++) box(66 - n, 246 - n * 4, 32, 3.4, n % 2 ? '#ecd9a4' : '#d9c084', 1); }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
